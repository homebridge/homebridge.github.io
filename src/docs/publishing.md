# Publishing Your Plugin

A Homebridge plugin is an ordinary npm package, so publishing is `npm publish`. What follows covers the parts that are specific to Homebridge: getting listed, getting certified, and letting users support your work.

## Getting listed

The Homebridge UI finds plugins through npm's search index, looking for the `homebridge-plugin` keyword. A newly published plugin appears once npm has indexed it, not instantly.

Two things to check before the first release:

- **What ends up in the tarball.** Set the `files` field in `package.json` (or use `.npmignore`) so tests, sources and maps are not shipped to users. `npm pack --dry-run` lists exactly what would be published.
- **A [config schema](/#/config-screen/schema).** Without one, users have to edit `config.json` by hand; with one, the UI generates a settings form.

Also declare your [transport keywords](/#/#declaring-supported-transports) so the UI knows whether your plugin publishes over HAP, Matter or both.

## Certified by Homebridge

<img align="right" src="https://raw.githubusercontent.com/homebridge/branding/latest/logos/homebridge-certified.svg" width="96" alt="">

When your plugin is on npm, you can ask for it to be **Certified by Homebridge**. There are two steps: automatic checks, and a friendly look at your code. From v5.31.1, the Homebridge UI shows certified plugins with a green shield, and lists them first in its search results. They also become eligible for [donation links](#donation-links).

- [Get Certified](certification/get-certified): how it works, how to ask for it, and what you get
- [Automatic Checks](certification/checks): the full list of what a plugin has to do
- [Common Mistakes](certification/common-mistakes): what we find most often when we read the code

It is worth building to these points whether or not you ask, because they help your plugin to work well on other people's systems.

## Co-maintained with Homebridge

<img align="right" src="https://raw.githubusercontent.com/homebridge/branding/latest/logos/homebridge-co-maintained.svg" width="96" alt="">

Some plugins are published under the `@homebridge-plugins/` npm scope — for example `@homebridge-plugins/homebridge-example` rather than `homebridge-example`.

This exists to solve a real problem: when a maintainer disappears, a plugin gets forked several times over and users cannot tell which fork to install. A co-maintained plugin lives in the Homebridge Plugins GitHub organisation, and while its original maintainer continues to run it, the Homebridge team can hand maintenance on if they become unavailable. We used to call these scoped plugins. They go through the same two steps as all others to be certified.

Only a Homebridge collaborator can publish the first release under the scope, so this is not something to set up yourself — it is arranged with the Homebridge team. See [Co-maintained with Homebridge](https://github.com/homebridge/plugins/wiki/Co-maintained-with-Homebridge) for the full explanation and the list of plugins that have moved.

## Donation links

A certified plugin can show a **Donate** button on its tile in the Homebridge UI. This matters because users increasingly install plugins from the UI and never see the GitHub page where support links usually live.

It uses npm's standard `funding` field in `package.json`:

```json
{
  "funding": {
    "type": "github",
    "url": "https://github.com/sponsors/my-account"
  }
}
```

Several options can be offered at once:

```json
{
  "funding": [
    {
      "type": "github",
      "url": "https://github.com/sponsors/my-account"
    },
    {
      "type": "patreon",
      "url": "https://www.patreon.com/my-account"
    }
  ]
}
```

The `type` picks the icon shown: `github` for GitHub Sponsors, `paypal`, `patreon`, and `kofi` or `ko-fi` for Ko-fi. Anything else gets a generic link icon.

The button only appears for plugins that are published to npm and [certified](#certified-by-homebridge), or were verified before. Homebridge UI versions before v5.31.1 only show it for verified plugins.
