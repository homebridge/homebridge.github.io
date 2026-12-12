A room air conditioning unit — a thermostat plus fan control in one device type.

Homebridge enables **both heating and cooling** on this device type, so a reverse-cycle unit that also heats works, and a cooling-only unit simply leaves the heating attributes at their defaults.

Temperatures are in hundredths of a degree Celsius, and the setpoint and system-mode handlers work exactly as they do on [Thermostat](matter-device-type/Thermostat).

#### Auto mode

_Requires Homebridge v2.5.0 or later._

Auto mode is not on by default, unlike on [Thermostat](matter-device-type/Thermostat), where declaring both setpoints enables it. Homebridge adds it when the accessory asks for it, by doing either of these:

- starting in Auto, with `systemMode: 1`
- declaring `minSetpointDeadBand`, which only exists with Auto mode

With Auto mode on, the deadband rules on the setpoint limits described on [Thermostat](matter-device-type/Thermostat) apply here too. An air conditioner that asks for neither keeps heating and cooling only. On earlier versions, a room air conditioner that starts in Auto, or declares `minSetpointDeadBand`, fails to register.

⚠️ Apple Home has been reported not to offer Auto for this device type, even with the feature on, so test it there before relying on it.

The fan side uses the `FanControl` cluster — see [Fan](matter-device-type/Fan) for how `percentSetting` and `fanMode` behave.
