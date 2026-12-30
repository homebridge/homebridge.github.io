A smoke alarm, a carbon monoxide alarm, or one unit that does both.

**Which alarms it advertises is derived from the state you declare.** Declare `smokeState` for a smoke alarm, `coState` for a CO alarm, or both for a combined unit — do not declare an alarm the hardware does not have.

```js
await api.matter.updateAccessoryState(uuid, api.matter.clusterNames.SmokeCoAlarm, {
  smokeState: 1, // normal is 0, warning is 1, critical is 2
})
```

The alarm states are on `api.matter.types.SmokeCoAlarm`. `expressedState` reports what the unit is currently signalling overall, and `batteryAlert` covers the low-battery warning that these devices are required to give.

**Declare a `powerSource` as well**, as the example does. The Matter smoke alarm device type requires a power source. A battery-powered alarm also needs it for its battery level to show in the Home app.

From Homebridge v2.5.0, an alarm without a power source still registers, but logs this warning at every start:

```
[Matter/DeviceTypeConformance] Endpoint … violates device type requirements:
  instanceCount SmokeCoAlarm device:PowerSource: Component device type PowerSource requires min 1 endpoint(s) in the composition; found 0
```

- Put `powerSource` in the accessory's own `clusters`, next to `smokeCoAlarm`. Do not make it one of the accessory's `parts`: Homebridge gives an accessory with parts a mains power source of its own, so a battery alarm would also say it runs on mains power.
- If your users already have the alarm, the warning shows once more at the first start after your update, and is gone from the second. The alarm keeps its identity. See [changing an accessory that stays](api/matter-platform-methods#apimatterunregisterplatformaccessories).
