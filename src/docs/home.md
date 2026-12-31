# Homebridge Plugin Development

[Homebridge](https://github.com/homebridge/homebridge) is a lightweight Node.js server you can run on your home network that emulates the iOS HomeKit API, and — from Homebridge 2.0 — can expose accessories over [Matter](/#/api/matter) as well. It supports Plugins, which are community-contributed modules that provide a basic bridge from HomeKit or Matter to various 3rd-party APIs provided by manufacturers of "smart home" devices.

This site contains resources to help Homebridge plugin developers.

## Where to start

- **[Getting Started](/#/getting-started)** — the plugin templates, how a plugin is laid out, and the discovery pattern nearly every plugin uses
- **[HAP vs Matter](/#/hap-vs-matter)** — how the two protocols compare, and which your plugin should support
- **[API Reference](/#/api/reference)** — the API object your plugin is handed, and the platform lifecycle
- **[External Links](/#/external-links)** — templates, wikis, source repositories and the community

---

## Declaring Supported Transports

Your plugin should say which transports it publishes accessories over, using `package.json` keywords alongside the `homebridge-plugin` keyword you already have:

- `supports-hap` — the plugin publishes accessories over HAP (HomeKit)
- `supports-matter` — the plugin registers Matter accessories itself

```json
{
  "keywords": [
    "homebridge-plugin",
    "supports-hap"
  ]
}
```

Most plugins are HAP-only and want `supports-hap` on its own. Declare both if your plugin does both.

**If you declare one transport keyword, declare every transport you support** — the Homebridge UI treats a declaration as complete. In particular, `supports-matter` on its own means Matter-only, and the UI will set new child bridges up with HAP disabled. A plugin with no transport keyword still works as before, but a new plugin needs one before it can be [Certified by Homebridge](#certified-by-homebridge).

The plugin templates already include `supports-hap`, so new plugins get this for free.

For the full table of what each combination does, see [Matter Plugins](https://github.com/homebridge/homebridge/wiki/Matter-Plugins#declaring-supported-transports) in the Homebridge wiki.

---

## Certified by Homebridge

<img align="right" src="https://raw.githubusercontent.com/homebridge/branding/latest/logos/homebridge-certified.svg" width="96" alt="">

A plugin that passes two steps is **Certified by Homebridge**: first the automatic checks, and then [a friendly look at its code](certification/get-certified#a-friendly-look-at-your-code). From v5.31.1, the Homebridge UI shows this to users as a green shield, and lists certified plugins first in its search results. First plugins are very welcome, and nobody expects them to be perfect.

It is good to keep to these checks from the start, also if you never ask for them. They help your plugin to work well on all kinds of Homebridge setups.

- [Get Certified](certification/get-certified) — how it works, and how to ask for it
- [Automatic Checks](certification/checks) — the full list of what a plugin has to do
- [Common Mistakes](certification/common-mistakes) — what we find most often when we read the code

---

## Co-maintained with Homebridge

<img align="right" src="https://raw.githubusercontent.com/homebridge/branding/latest/logos/homebridge-co-maintained.svg" width="96" alt="">

You can also look after your plugin together with the Homebridge team. It then moves to the `@homebridge-plugins/` name on npm. You stay the maintainer, and if you have no more time one day, the team can find someone to continue.

- [Co-maintained with Homebridge](https://github.com/homebridge/plugins/wiki/Co-maintained-with-Homebridge) — how it works, how to ask, and which plugins have moved
