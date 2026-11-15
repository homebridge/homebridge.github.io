A dedicated power and energy meter, for a device whose whole purpose is measuring — a clamp meter or a whole-home energy monitor.

For a plug that happens to measure its own consumption, you do not need this device type: declare the electrical clusters on the outlet instead and Homebridge composes the sensor for you. See [OnOffOutlet](matter-device-type/OnOffOutlet).

All values use raw Matter units — millivolts, milliamps, milliwatts and milliwatt-hours:

```js
await api.matter.updateAccessoryState(uuid, api.matter.clusterNames.ElectricalPowerMeasurement, {
  activePower: 1_200_000, // 1.2 kW
  voltage: 230_000, // 230 V
})
```

`powerMode`, `numberOfMeasurementTypes` and `accuracy` are mandatory in the Matter specification, but Homebridge synthesises sensible defaults from the attributes you declare, so they can be left out.

#### How Apple Home shows the energy device types

From a user's test on Homebridge v2.5.0 with iOS 27.2, on a child bridge:

- A bridged `ElectricalSensor` gets no room tile, but its readings still show in Home's Energy section.
- `ElectricalMeter` works. Home uses it as the whole-home meter, and the "All Home" energy figure follows it, signed for import and export.
- `SolarPower` and `BatteryStorage` both show as "Not Supported". For Apple Home today, publish solar panels and batteries as plain `ElectricalSensor`s.
- A device that changes type needs a new `UUID`. Home drops a device whose old `UUID` comes back as another type. After any device type change, remove the bridge from Home and pair it again.

Other controllers may differ, and Home may change. Test before swapping out an `ElectricalSensor` or outlet that already works.
