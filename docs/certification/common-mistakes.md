# Common Mistakes

Before we certify a plugin, we [read its code](certification/get-certified#a-friendly-look-at-your-code). These are the mistakes that we find most often, in many different plugins. The first ones are the most common.

Please look at them before you ask for the certification. It saves you a round of changes. A script does not find most of these, so they are not in the list of [automatic checks](certification/checks). For some of them, the result has a question about your code.

### A command that failed looks as if it worked

- **What goes wrong:** the plugin catches the error, or never waits for the answer. The Home app then shows the new state, but nothing happened.
- **Example:** a user turns a heater off. The request fails. The Home app shows "Off", and the heater stays on.
- **Do this:** throw an error in `onSet` when the command failed, or when there is no connection yet. Only save the new state after the device accepted it. See [Throw from handlers when the device call fails](api/best-practices#throw-from-handlers-when-the-device-call-fails).
- **Also:** do not keep a failed command to send it later. A garage door must not open 10 minutes after the tap.

```js
service.getCharacteristic(this.api.hap.Characteristic.On).onSet(async (value) => {
  try {
    await device.setPower(value)
    this.isOn = value
  } catch (error) {
    this.log.error(`${device.name}: could not change the power (${error.code ?? error.name})`)
    throw new this.api.hap.HapStatusError(this.api.hap.HAPStatus.SERVICE_COMMUNICATION_FAILURE)
  }
})
```

### The Home app shows a value that nobody measured

- **What goes wrong:** the plugin starts with a value such as `0`, `false` or "closed", or uses it when a value is missing. That looks like a real answer.
- **Example:** after a restart, a smoke sensor says "no smoke" before the plugin has asked the sensor.
- **Do this:** keep the value `undefined` until you know it, and throw an error in `onGet` until then. The Home app then shows "No Response". Also do this for a state that your plugin does not know.

```js
service.getCharacteristic(this.api.hap.Characteristic.SmokeDetected).onGet(() => {
  if (this.smoke === undefined) {
    throw new this.api.hap.HapStatusError(this.api.hap.HAPStatus.SERVICE_COMMUNICATION_FAILURE)
  }
  return this.smoke
})
```

### Accessories are removed because of one bad answer

- **What goes wrong:** the plugin removes each accessory that is not in the newest list of devices. But that list can be empty or too short because of an error. Users then lose their rooms, scenes and automations.
- **Example:** the cloud answers with an empty list for one minute. All lights are gone from the Home app.
- **Do this:** remove nothing when a request failed, or when the list is empty. Only remove a device when it is missing from several good answers, over a longer time.

### A small change in the settings makes a new accessory

- **What goes wrong:** the ID of the accessory (its UUID) is made from something that can change, such as the name or the IP address. After a change, the old accessory is removed and a new one is added.
- **Example:** a user corrects a typing mistake in the name of a lamp. The lamp loses its room and its automations.
- **Do this:** make the ID from something that stays the same, such as the serial number or the MAC address. Is there nothing like that? Then save an ID of your own in the settings.
- **Also:** when an entry in the settings has a mistake, write that to the log, and keep its accessory.
- **Is your plugin already in use?** Then keep the old IDs for accessories that are already there.

```js
// Wrong, as it changes when the user changes the name: generate(device.name)
const uuid = this.api.hap.uuid.generate(device.serialNumber)
```

### The plugin does not try again

- **What goes wrong:** the first connection or login fails, and the plugin stops until someone restarts Homebridge.
- **Example:** after a power cut, Homebridge starts faster than the router. The plugin tries once, without internet, and does nothing for the rest of the day.
- **Do this:** try again by yourself, and wait longer after each try, such as 10 seconds, 30 seconds, and then every few minutes. Also do this when a connection stops later.

### Old values look like current values

- **What goes wrong:** the device or its cloud does not answer any more, and the Home app keeps showing the last value.
- **Example:** a door sensor has been offline since yesterday. It still says "closed".
- **Do this:** remember when you got the last good answer. Is it too old? Then throw an error in `onGet`. One missed answer is no reason for this, a few in a row are. See [Show unavailability honestly](api/best-practices#show-unavailability-honestly).

### One error stops Homebridge

- **What goes wrong:** nothing catches an error, so Node.js stops the whole process. All other plugins in it stop too.
- **Example:** the device sends half a message, and `JSON.parse()` throws an error in an event handler.
- **Do this:**
  - Put `try` and `catch` around the code in timers and event handlers.
  - Add an `error` listener to each socket, server and child process.
  - Add `.catch()` to each promise that you do not wait for.
  - Check each setting before you use it. It can be missing, have the wrong type, or have a typing mistake, such as port `99999`.
- **Also:** the log lines in these examples do not use `error.message`, as it [can have a password in it](#a-password-or-key-is-still-in-the-log).

```js
socket.on('error', error => this.log.warn(`Connection lost (${error.code})`))
socket.on('message', (text) => {
  try {
    this.update(JSON.parse(text))
  } catch {
    this.log.warn('Could not read a message from the device')
  }
})
```

### The plugin asks too often

- **What goes wrong:** the plugin tries again without a pause, or sends a wrong password again and again. The service can then block the account of the user.
- **Example:** a user changes their password. The plugin tries the old one every 30 seconds, all night.
- **Do this:** stop after a refused password, and say in the log what the user has to do. For other errors, wait longer after each try. Set a lowest value for the time between two requests, also for a setting that is `0`, negative or not a number.

### A password or key is still in the log

- **What goes wrong:** the plugin leaves the password out of its own messages, but it is still in something else that is logged. Our automatic check cannot find all of these places.
- **Example:** a request fails, and the plugin logs the whole error. The web address in it has `?token=...` at the end.
- **Do this:** do not log a whole error, answer, address or settings object. Only log the parts that you need, such as the status code and the host name. This also counts for debug lines.
- **Also:** be careful with `error.message`. When `fetch` gets a wrong address, the full address is in it. When `JSON.parse()` cannot read an answer, a part of that answer can be in it. Log `error.code` or a short text of your own, or take passwords and keys out of it first.

### Others in the home network can use it too

- **What goes wrong:** the plugin starts a small web server, for a dashboard or for messages from a device, and everyone in the network can use it. Or it sends a password without encryption, or does not check the certificate.
- **Example:** any device in the home can open the web address that says "the door is closed".
- **Do this:** ask for a password or a secret key in each request, or only listen on `127.0.0.1`. Use `https`, and leave the check of the certificate on. If a device in the home cannot do that, say so in the readme.

### One switch changes more than it should

- **What goes wrong:** turning an extra switch off sends a command that also turns the device on. Or two commands that come together get in each other's way.
- **Example:** a scene turns the "Sleep mode" switch off. The air purifier was off, and now it starts.
- **Do this:** do nothing when a mode is turned off that was not on. A scene can send several changes at the same moment, such as a mode and a temperature, so send them one after the other, or put them together in one command.
