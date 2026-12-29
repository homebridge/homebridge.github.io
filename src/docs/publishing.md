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

A plugin that passes two steps is **Certified by Homebridge**:

1. **Automatic checks**, which test if your plugin installs, starts and follows the rules below.
2. **[A friendly look at your code](https://github.com/homebridge/plugins/wiki/Certified-by-Homebridge#a-friendly-look-at-your-code)**, where we read the code for things that a script cannot see.

From v5.31.1, the Homebridge UI shows this as a shield, and lists certified plugins first in its search results. They also become eligible for [donation links](#donation-links).

Is your plugin on npm? Then open a [Get Certified](https://github.com/homebridge/plugins/issues/new?template=5_check-request.yml) request. The checks start by themselves, and you have the result after a few minutes. When they pass, we read your code, which can take a few days. Then we certify the plugin, or tell you what we would like to see changed first. You only ask once: after that, each new stable version is checked by itself.

Is this your first plugin? You are very welcome, and nobody expects it to be perfect. If something is not clear, ask on your request or on the [Homebridge Discord](https://discord.gg/A7nCjbz).

### What a plugin has to do

It is worth building to these criteria whether or not you ask, because they encode what makes a plugin behave well on other people's systems. In summary, a plugin must:

- Be a [platform plugin](api/platform-plugins)
- Be published to npm as a normal version and not a beta, with a licence, a `homepage`, a `bugs.url` and more keywords than only `homebridge-plugin`
- Declare its [transport keywords](/#/#declaring-supported-transports)
- Be free to use, with no licence key, trial or paid version
- Have its source and releases on GitHub, with issues enabled, and with a version that is not older than the one on npm
- Run on all supported LTS versions of Node.js, and support the current version of Homebridge
- Install successfully, without install scripts of its own
- Have a valid [config schema](/#/config-screen/schema), with a `name` setting and a `pluginAlias` that matches the code
- Not stop Homebridge from starting, both with and without settings
- Not crash when there is no network or internet, or when a setting is wrong, and stop in time when Homebridge stops
- Not write passwords or keys from its settings to the log, also not with debug on
- Use a different `pluginAlias` from the original plugin, if it is a fork

A new plugin has to do all of this before it is certified. After that, small points, such as a missing licence, `homepage` or `name` setting, only make its shield orange. The bigger ones, such as a crash or a password in the log, make it red. See [Should be fixed](https://github.com/homebridge/plugins/wiki/Certified-by-Homebridge#should-be-fixed) for the list of small points.

Some things need a look from the Homebridge team first, such as writing files outside the Homebridge storage directory — see [API.user.storagePath](api/reference#apiuserstoragepath). A plugin must also not track its users.

See [Certified by Homebridge](https://github.com/homebridge/plugins/wiki/Certified-by-Homebridge) for the full list and for how to ask for the checks.

This replaces the **Verified By Homebridge** program, where a person reviewed a plugin once, and normally only one plugin for each brand was accepted. Now every plugin can be certified, also a fork, and each new version is checked again. See [Why we changed](https://github.com/homebridge/plugins/wiki/Certified-by-Homebridge#why-we-changed).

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
