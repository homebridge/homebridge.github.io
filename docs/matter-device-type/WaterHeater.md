A hot water tank or boiler: a heating-only thermostat for the water temperature, plus an operating mode and a boost.

_Requires Homebridge v2.5.0 or later._

⚠️ **How Apple Home presents this device type is not yet known.** A controller that does not support it shows the accessory as unsupported. Test it in the Home app before you replace a heating-only [Thermostat](matter-device-type/Thermostat) that already works for your users.

#### What you must declare

Declare all of these. matter.js refuses the accessory without `controlSequenceOfOperation`, `systemMode`, `supportedModes` or `boostState`. The rest have defaults, but not useful ones: no water temperature, a 20 °C target, mode `0` and no heater types.

- `thermostat`: the water temperature as `externalMeasuredIndoorTemperature`, and the target as `occupiedHeatingSetpoint`, both in hundredths of a degree Celsius. The thermostat only heats, so `controlSequenceOfOperation` is `2` and `systemMode` is `0` (off) or `4` (heat).
- `waterHeaterMode`: `supportedModes`, a list of `{ label, mode, modeTags }`, and `currentMode`.
- `waterHeaterManagement`: `heaterTypes` and `heatDemand`, flags for `immersionElement1`, `immersionElement2`, `heatPump`, `boiler` and `other`, and `boostState` (`0` inactive, `1` active).

The water heater tags are `0x4000` Off, `0x4001` Manual and `0x4002` Timed. Each mode needs at least one tag, and the list must have one mode tagged Off and one tagged Manual. A mode with the Off, Manual or Timed tag must have no other tag. The tags shared by every mode cluster (`0` Auto, `4` LowEnergy, `5` Vacation and so on) work too, on a mode of their own.

#### Handlers

- `thermostat.systemModeChange` and `thermostat.occupiedHeatingSetpointChange`, exactly as on [Thermostat](matter-device-type/Thermostat).
- `waterHeaterMode.changeToMode`, with the requested mode as `newMode`.
- `waterHeaterManagement.boost`, with the boost details as `boostInfo`: `duration` in seconds, plus the optional `oneShot`, `emergencyBoost`, and `temporarySetpoint`, and `waterHeaterManagement.cancelBoost`.

matter.js leaves boost unimplemented, so Homebridge supplies a default that records the boost in `boostState`. A water heater without boost handlers still answers the commands, but you need handlers to drive the real hardware. Throwing from `changeToMode`, `boost` or `cancelBoost` refuses the command, and the state is left unchanged. Throwing from a thermostat handler puts the old value back from Homebridge v2.5.1; on v2.5.0 the new value stays.
