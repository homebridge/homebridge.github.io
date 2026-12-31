# Platform Methods (Matter)

These are the methods a [platform plugin](api/platform-plugins) uses to publish and manage accessories over Matter. They are the Matter counterparts to the [HAP platform methods](api/hap-platform-methods).

## Registering accessories

### API.matter.registerPlatformAccessories

> API.matter.registerPlatformAccessories(pluginIdentifier: string, platformName: string, accessories: MatterAccessory[]): Promise&lt;void&gt;

Publish one or more Matter accessories. This is the Matter counterpart to `api.registerPlatformAccessories()`, with the same arguments — it is async because an accessory is not usable until its endpoint is fully built, and awaiting it guarantees the accessory is ready for state updates.

An accessory is a single object describing what it is, what it can do, and what should happen when a controller asks it to do something:

```js
api.on('didFinishLaunching', async () => {
  const matter = api.matter
  if (!matter) {
    return
  }

  const uuid = matter.uuid.generate('my-light-unique-id')

  await matter.registerPlatformAccessories('homebridge-example', 'ExamplePlatform', [
    {
      UUID: uuid,
      displayName: 'Living Room Light',
      deviceType: matter.deviceTypes.OnOffLight,
      serialNumber: 'my-light-unique-id',
      manufacturer: 'Example Co',
      model: 'Light v1',

      // the state to start from, when nothing is stored yet
      // (see State (Matter) - a stored value wins on later runs)
      clusters: {
        onOff: { onOff: false },
      },

      // what to do when the controller sends a command
      handlers: {
        onOff: {
          on: async () => {
            await myLightApi.turnOn()
          },
          off: async () => {
            await myLightApi.turnOff()
          },
        },
      },
    }
  ])
})
```

A handler only needs to drive the real device. Homebridge updates the cluster state for you once the handler resolves, so there is no need to write the new value back yourself.

That automatic update only applies to handlers whose command targets an attribute — `on`, `off`, `moveToLevelWithOnOff` and the like. Two cases still need a manual [`updateAccessoryState()`](api/matter-state#apimatterupdateaccessorystate):

- **Action commands with no single attribute**, such as a vacuum's `pause` or `resume` — nothing can be inferred, so update the operational state yourself.
- **Side effects on other attributes** — if turning a light on also resets its brightness to 100%, update the `levelControl` cluster too; only the attribute behind the command is updated automatically.

If the handler throws, the command is reported as failed to the controller. To return a specific Matter status code instead of a generic failure, throw one of the errors on `api.matter.status` — see [Errors](api/matter-errors).

From Homebridge v2.5.1:

- **Every handler gets a second argument**, `{ uuid, partId }`. `uuid` is the accessory's `UUID`. `partId` is the `id` of the [part](api/matter-platform-methods#composed-accessories) the command arrived on, and is `undefined` for the accessory itself. One handler can then serve several parts:

  ```js
  async function turnOn(args, { partId }) {
    await myPowerStripApi.turnOn(partId)
  }
  ```

- **Some handlers can answer with a status of their own** — a mode change, a vacuum's `pause` / `resume` / `goHome`, room selection, media playback and key presses. Return the answer to say why the device cannot do it right now. Returning nothing means the command worked. See [Errors](api/matter-errors#answering-with-a-status).
- **Every handler is optional.** A command with no handler changes the state in Matter, and your plugin is not called — like a HAP characteristic with no `onSet`. The exception is a door lock's `lockDoor` and `unlockDoor`, and a valve's `open` and `close`: with no handler these fail, and the state stays as it was. Where another of your handlers can do the job, that one is called instead: a level `move` or `step` command with no handler of its own reaches `moveToLevel` with the target level, and a blind's open or close reaches `goToLiftPercentage` / `goToTiltPercentage`. A key press with no `sendKey` handler is answered as an unsupported key.
- **An accessory the bridge refuses is logged and skipped**, such as one whose `UUID` is already registered. The other accessories in the call are still registered and the promise still resolves, as it already did for an accessory that fails the checks (`UUID`, `displayName`, `deviceType`, `manufacturer`, `model` and `serialNumber` are all required). The promise only rejects when nothing can be registered at all: when it is called before `didFinishLaunching`, or when the bridge's Matter server did not start or has stopped.

### API.matter.deviceTypes

The device types Homebridge supports, by friendly name — `OnOffLight`, `DimmableLight`, `ColorTemperatureLight`, `Thermostat`, `ContactSensor`, `WaterValve` and more. One of these goes in an accessory's `deviceType`.

See [Matter Device Types](matter-device-type) for the full list - every device type has its own page, with the clusters each one supports.

Matter defines many more device types than Homebridge currently exposes. The list is deliberately limited to those the Home app understands, since a device type a controller does not recognise produces an accessory that never appears.

### API.matter.deviceRequirements

_Requires Homebridge v2.4.0 or later._

The matter.js "requirements" behind the feature-gated device types, keyed to match `deviceTypes`. Homebridge normally chooses a cluster's features from the state an accessory declares, which is right for almost every device. When the right combination cannot be inferred — a thermostat that heats and cools but has no auto mode is the classic case — compose the cluster yourself, and Homebridge uses your feature choices as given:

```typescript
deviceType: api.matter.deviceTypes.Thermostat.with(
  api.matter.deviceRequirements.Thermostat.ThermostatServer.with('Heating', 'Cooling'),
)
```

Once you compose a cluster yourself, you own all of its feature choices for that cluster — Homebridge adds none for you, so declared state must match the features you picked. The full guide, with the possibilities per device type: [Customising Features](https://github.com/homebridge-plugins/homebridge-matter/wiki/Customising-Features) in the homebridge-matter wiki.

### Platform.configureMatterAccessory

> configureMatterAccessory(accessory: MatterAccessory): void

The Matter equivalent of `configureAccessory`, and required for the same reason. Homebridge calls it once for every Matter accessory restored from its cache at startup, before `didFinishLaunching` fires. Track what you are given, so you can tell which accessories to re-register and which to remove because they no longer exist upstream.

```js
class ExamplePlatform {
  constructor(log, config, api) {
    this.accessories = []
  }

  configureMatterAccessory(accessory) {
    this.accessories.push(accessory)
  }
}
```

Without it, cached accessories are restored but your plugin has no record of them, and it will try to register duplicates.

The object you are given is a **copy of the cached data**, not a live accessory:

- Its `deviceType` is only the cached name, not a real device type, and its `parts` have no handlers.
- Read `UUID`, `displayName`, `context` and the device information from it, then build a new accessory object to register. Do not pass this object to `registerPlatformAccessories()`.
- It is fine to pass it to `unregisterPlatformAccessories()`, and from Homebridge v2.5.1 to `updatePlatformAccessories()`.
- It is not called for an accessory that [gets its own bridge](api/matter-platform-methods#accessories-that-get-their-own-bridge), such as a robot vacuum, unless your platform opts in. From Homebridge v2.5.1, set `restoreExternalMatterAccessories: true` on your platform to get those too. Their device type is rebuilt, but handlers are not stored, so give them your live handlers, on that object or by registering a new one. Unregister any you no longer manage, or they stay online with no handlers.

Changing the object later does nothing either. Homebridge keeps its own copy of every Matter accessory, so send state with `updateAccessoryState()`, and a new name or `context` with `updatePlatformAccessories()`.

### Storing your own data

An accessory has a `context` object, persisted across restarts, for anything your plugin needs to remember about it — an upstream device id, a last-seen timestamp, whatever. It is the Matter equivalent of `PlatformAccessory.context`, and it comes back to you in `configureMatterAccessory()`.

```js
const accessory = {
  UUID: uuid,
  displayName: 'Living Room Light',
  // ...
  context: { deviceId: 'abc123', room: 'living-room' },
}
```

### There is no read handler

Unlike HAP's `onGet`, Homebridge's Matter API has no hook for a controller reading an attribute. The controller is answered from the state the bridge holds, so push every change from the device with [`updateAccessoryState()`](api/matter-state#apimatterupdateaccessorystate).

The `getState` callback on `MatterAccessory` has never been called, and is deprecated. Remove it from your accessories.

### Accessories that get their own bridge

Some device types are too complex for a controller to accept inside a bridge and have to be published on a Matter server of their own. Homebridge does this for you — you register them exactly like any other accessory — but the result is visible to the user, so it is worth knowing.

Currently this applies to **`RoboticVacuumCleaner`**.

An accessory published this way gets its own port and its own commissioning QR code and manual pairing code, printed in the Homebridge log at startup. Users pair it **separately** from the bridge: adding the bridge to their home does not add the vacuum. If someone reports that everything appeared except the vacuum, this is almost always why.

### Composed accessories

An accessory can have `parts` — several endpoints under one accessory, for something like a power strip where each socket is switched independently.

```js
const accessory = {
  UUID: uuid,
  displayName: 'Power Strip',
  deviceType: api.matter.deviceTypes.OnOffOutlet,
  // ...
  parts: [
    { id: 'outlet-1', displayName: 'Outlet 1', deviceType: api.matter.deviceTypes.OnOffOutlet, /* ... */ },
    { id: 'outlet-2', displayName: 'Outlet 2', deviceType: api.matter.deviceTypes.OnOffOutlet, /* ... */ },
  ],
}
```

A part's `id` is what you pass as the optional last argument to `updateAccessoryState()` and `getAccessoryState()` to address that part rather than the accessory as a whole.

### API.matter.unregisterPlatformAccessories

> API.matter.unregisterPlatformAccessories(pluginIdentifier: string, platformName: string, accessories: MatterAccessory[]): Promise&lt;void&gt;

Remove accessories that no longer exist. Pass the objects you were given in `configureMatterAccessory()`. From Homebridge v2.5.1, an object with only its `UUID` is enough. An accessory that is not registered is ignored without an error.

```js
await api.matter.unregisterPlatformAccessories('homebridge-example', 'ExamplePlatform', [
  { UUID: uuid },
])
```

**Only unregister an accessory that is gone for good.** Unregistering erases what the bridge stored for it. From Homebridge v2.5.1, that includes its Matter identity. If you register the same `UUID` again later, a controller sees a brand new device, and it may lose its room, name and automations.

- To change the name or device information of an accessory that stays, use [`updatePlatformAccessories()`](api/matter-platform-methods#apimatterupdateplatformaccessories).
- To change its structure (device type, parts, features, or a new cluster with handlers), register it with the new structure at the next start, **without** unregistering it. Homebridge rebuilds it and keeps its identity. While Homebridge is running, registering the same `UUID` a second time is refused.
- To add a cluster that only has state, such as `powerSource`, do the same, but it takes **two** starts to appear. At the first start Homebridge keeps the accessory as it was in the cache, and logs `the device type has no powerSource cluster, so its state was left out`. The new cluster is saved, and is there from the second start. The accessory keeps its identity.
- For an accessory that [gets its own bridge](api/matter-platform-methods#accessories-that-get-their-own-bridge), such as a robot vacuum, unregistering also stops its Matter server and **deletes its pairing**. Registering it again later makes a new device that the user has to pair again.

### API.matter.updatePlatformAccessories

> API.matter.updatePlatformAccessories(accessories: MatterAccessory[]): Promise&lt;void&gt;

Refresh an accessory's details — display name, model, firmware revision and so on — without removing and re-adding it. Useful when the device is renamed in its own app, or reports a firmware update.

```js
accessory.displayName = 'New Name From The API'
await api.matter.updatePlatformAccessories([accessory])
```
