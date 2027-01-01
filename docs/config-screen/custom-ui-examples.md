# Custom UI Examples

Working examples and real plugins to learn from when building a [custom user interface](/#/config-screen/custom-ui).

## Official Examples

- [Basic Example](https://github.com/homebridge/plugin-ui-utils/blob/master/examples/basic-ui-server) - demos a minimal custom user interface, interacting with server side scripts, updating the plugin config, and using toast notifications.
- [Push Events](https://github.com/homebridge/plugin-ui-utils/blob/master/examples/push-events) - demos how to send push events from the server, and listen for them in the custom user interface.

A full list of plugins that have implemented the custom user interface can be found [here](https://www.npmjs.com/package/@homebridge/plugin-ui-utils?activeTab=dependents).

## Notable Plugins

### homebridge-ring

[homebridge-ring](https://github.com/dgreif/ring) is a good one to read first, because its custom UI is small. It makes its own login form with `homebridge.createForm`. Ring then sends a code to the user, and the custom UI asks for this code. After the login, it shows the normal settings form.

- [See the code of its custom UI](https://github.com/dgreif/ring/tree/main/packages/homebridge-ring/homebridge-ui)

<p align="center">
<img src="/assets/images/custom-ui/ring.webp" width="600" alt="Custom UI of homebridge-ring, with the title Link Ring Account, fields for the email and the password, and a Log In button">
</p>

### homebridge-midea-platform

[homebridge-midea-platform](https://github.com/kovapatrik/homebridge-midea-platform) finds the devices on the network. The user sees them in a table, and adds one to the settings with a button. While it searches, the server sends messages to the screen with `pushEvent`.

- [See the code of its custom UI](https://github.com/kovapatrik/homebridge-midea-platform/tree/main/src/homebridge-ui)

<p align="center">
<img src="/assets/images/custom-ui/midea.webp" width="600" alt="Custom UI of homebridge-midea-platform, with an explanation, fields for the login and the IP addresses, and a Discover All Devices button">
</p>

### homebridge-unifi-protect

[homebridge-unifi-protect](https://github.com/hjdhjd/homebridge-unifi-protect) welcomes a new user with the steps for the first setup, and checks the login before it goes on. After that, the user can choose options for each device.

- [See the code of its custom UI](https://github.com/hjdhjd/homebridge-unifi-protect/tree/main/homebridge-ui)

<p align="center">
<img src="/assets/images/custom-ui/unifi-protect.webp" width="600" alt="Custom UI of homebridge-unifi-protect, with two steps to get started, fields for the address and the login of the controller, and a Validate Login button">
</p>

### homebridge-homeconnect

[homebridge-homeconnect](https://github.com/thoukydides/homebridge-homeconnect) is a large example in TypeScript. It shows a card for the general settings and one for each appliance, and each card has its own form. The server makes these forms, so they only have the options that the appliance supports.

- [See the code of its custom UI](https://github.com/thoukydides/homebridge-homeconnect/tree/master/src/homebridge-ui)

<p align="center">
<img src="/assets/images/custom-ui/homeconnect.webp" width="600" alt="Custom UI of homebridge-homeconnect, with a card for the general settings, and the start of the form that belongs to it">
</p>

### homebridge-govee

[homebridge-govee](https://github.com/homebridge-plugins/homebridge-govee) is [Certified by Homebridge](/#/certification/get-certified). It shows a welcome page to new users, and then the normal settings form with `homebridge.showSchemaForm`. It also shows information about each device, which it reads with `homebridge.getCachedAccessories`.

- [See the code of its custom UI](https://github.com/homebridge-plugins/homebridge-govee/tree/latest/lib/homebridge-ui)

<p align="center">
<img src="/assets/images/custom-ui/govee.webp" width="600" alt="Custom UI of homebridge-govee, with the text Thank you for installing homebridge-govee, what the user needs for the login, and a Continue button">
</p>

## Development

For hints and tips on how to develop your custom user interface, see [DEVELOPMENT.md](https://github.com/homebridge/plugin-ui-utils/blob/master/DEVELOPMENT.md).
