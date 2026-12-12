// Example WaterHeater Matter plugin
//
// A hot water tank: a heating-only thermostat for the water temperature, an
// operating mode and a boost. Requires Homebridge v2.5.0 or later.
// Temperatures are hundredths of a degree Celsius.

module.exports = (api) => {
  api.registerPlatform('ExampleWaterHeaterPlatform', ExampleWaterHeaterPlatform)
}

class ExampleWaterHeaterPlatform {
  constructor(log, config, api) {
    this.log = log
    this.config = config
    this.api = api

    api.on('didFinishLaunching', async () => {
      if (!api.isMatterEnabled()) {
        log.info('Matter is not enabled on this bridge')
        return
      }

      const uuid = api.matter.uuid.generate('example-water-heater')
      this.uuid = uuid

      await api.matter.registerPlatformAccessories('homebridge-example', 'ExampleWaterHeaterPlatform', [
        {
          UUID: uuid,
          displayName: 'Example Water Heater',
          deviceType: api.matter.deviceTypes.WaterHeater,
          serialNumber: 'example-water-heater',
          manufacturer: 'Example Co',
          model: 'Tank v1',

          clusters: {
            thermostat: {
              externalMeasuredIndoorTemperature: 4500, // the water is at 45.00 degrees
              occupiedHeatingSetpoint: 5500, // heat it to 55.00 degrees
              minHeatSetpointLimit: 3000,
              maxHeatSetpointLimit: 6500,
              absMinHeatSetpointLimit: 3000,
              absMaxHeatSetpointLimit: 6500,
              controlSequenceOfOperation: 2, // heating only
              systemMode: 4, // heat
            },
            waterHeaterMode: {
              supportedModes: [
                {
                  label: 'Off',
                  mode: 0,
                  modeTags: [
                    { value: 0x4000 },
                  ],
                },
                {
                  label: 'Manual',
                  mode: 1,
                  modeTags: [
                    { value: 0x4001 },
                  ],
                },
                {
                  label: 'Timed',
                  mode: 2,
                  modeTags: [
                    { value: 0x4002 },
                  ],
                },
              ],
              currentMode: 1,
            },
            waterHeaterManagement: {
              heaterTypes: { immersionElement1: true },
              heatDemand: {},
              boostState: 0, // inactive
            },
          },

          handlers: {
            thermostat: {
              occupiedHeatingSetpointChange: async ({ occupiedHeatingSetpoint }) => {
                await myTankApi.setTarget(occupiedHeatingSetpoint / 100)
              },
            },
            waterHeaterMode: {
              changeToMode: async ({ newMode }) => {
                await myTankApi.setMode(newMode)
              },
            },
            waterHeaterManagement: {
              boost: async ({ boostInfo }) => {
                await myTankApi.boost(boostInfo.duration)
              },
              cancelBoost: async () => {
                await myTankApi.cancelBoost()
              },
            },
          },
        },
      ])
    })
  }

  /**
   * Call this whenever the tank reports a new water temperature.
   */
  async updateTemperature(celsius) {
    await this.api.matter.updateAccessoryState(this.uuid, this.api.matter.clusterNames.Thermostat, {
      externalMeasuredIndoorTemperature: Math.round(celsius * 100),
    })
  }

  /**
   * REQUIRED - called once for every cached Matter accessory at startup
   */
  configureMatterAccessory(accessory) {
    this.log.info('Restoring cached accessory:', accessory.displayName)
  }
}
