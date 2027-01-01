# Get Certified

<img align="right" src="https://raw.githubusercontent.com/homebridge/branding/latest/logos/homebridge-certified.svg" width="96" alt="">

A plugin that meets all our requirements is **Certified by Homebridge**. From v5.31.1, the Homebridge UI shows this to users as a green shield.

Is this your first plugin? You are very welcome, and nobody expects it to be perfect. If something is not clear, ask on your request, or in `#plugin-development` on the [Homebridge Discord](https://discord.gg/A7nCjbz). We are happy to help.

## How it works

You only do this once, and only the developer of a plugin can do it. Your plugin has to be on npm.

1. Open a [Get Certified](https://github.com/homebridge/plugins/issues/new?template=1_check-request.yml) request.
2. The [automatic checks](certification/checks) start by themselves. The result is posted on your request after a few minutes.
3. If something must be fixed, the result says what. All points count, also the small ones. Publish a new version to npm, and then comment `/check` on a line by itself on your request. The result can also have a question about your code. That does not stop the certification.
4. When the plugin passes the checks, we take [a friendly look at your code](#a-friendly-look-at-your-code), and answer on your request. This can take a few days. If all is well, the plugin is certified and the request is closed. If not, we tell you what we would like to see changed first. Publish a new version, and comment `/check` again.

From your request on, your plugin has an orange shield in the Homebridge UI. It becomes green when the plugin is certified.

Do you want to save a round of changes? Look at the [common mistakes](certification/common-mistakes) first, and [test your plugin](https://github.com/homebridge/plugins#test-your-plugin-before-you-publish) with the same checks before you publish it.

### After that

Each new stable version is checked automatically. You do not need to do anything. A certified plugin stays green, until we find something that has to change. Then it is orange until that is solved. For the details, comment `/check` on your request, also when it is closed.

A plugin can also become orange without a new version:

- It had no new version for a year.
- One of the packages that it uses has a serious security problem.
- It is deprecated on npm, or its GitHub repository is archived.
- "Private vulnerability reporting" is not enabled in its GitHub repository.
- We added a new check. Then we test all plugins in the program again. The [program updates](https://github.com/homebridge/plugins/wiki/Certified-Program-Updates) list all new checks, and what you have to do.

Did you change your mind? Then close your request. Your plugin leaves the program. To come back later, open the same request again.

## What you get

- A green shield in the Homebridge UI, and a higher place in its search results.
- The **Donate** heart, if your plugin has [donation links](publishing#donation-links).
- [Bundles](https://github.com/homebridge/plugins#plugin-bundles), which make installing your plugin faster on many systems.
- Your own [icon](https://github.com/homebridge/plugins/issues/new?template=2_icon-request.yml) in the Homebridge UI.
- A [badge](#badges) for your README.

You keep full control of your GitHub repository and npm package.

Do you want the Homebridge team to help to look after your plugin? Then you can also ask to [co-maintain it with Homebridge](https://github.com/homebridge/plugins/wiki/Co-maintained-with-Homebridge). This is separate from the checks.

## A friendly look at your code

The automatic checks cannot see everything, so we also read the code. This is not an exam, and your code does not have to be perfect or have a certain style. We only look for things that would be a problem for users, such as:

- Accessories are removed when a device or the internet is away for a moment. Users then lose their rooms and automations.
- The Home app shows something that is not true, for example "locked" when the command failed.
- Homebridge stops because of an error in the plugin.
- Passwords or keys are not safe.
- The plugin tracks its users.
- The plugin needs special start options for Homebridge.

[Common Mistakes](certification/common-mistakes) has more, with an example and a solution for each point.

We tell you where in the code we saw it, and what would help. Do you think that we are wrong, or do you have a question? Just write it on your request. Most plugins need a change or two first, so do not worry when we ask for one.

An AI tool reads the code. When it finds no serious problem, the plugin is certified. A person looks when something is not clear, or when you think that we are wrong.

We also read new versions of certified plugins. When we find a serious problem in a version, its shield becomes orange until a newer version solves it.

## The rules in more detail

A plugin needs all points of [the list](certification/checks) to be certified, also the small ones, such as a licence or a `homepage`.

### Free to use

All functions of a certified plugin are free. It has no licence key, trial or paid version.

This is fine:

- You ask for donations.
- The maker of the device asks money for its own service, such as a camera brand that sells video storage.
- The plugin does not create accessories, but brings your Homebridge accessories to another system, such as Google Home or Alexa. The online service that this needs can cost money.

### Forks

Forks are welcome, also when the original plugin is certified. They go through the same two steps as any other plugin.

- Follow the licence of the original plugin, and name that plugin near the top of your README.
- Use your own npm name, and your own `pluginAlias`. If you change the `pluginAlias` of a plugin that people already use, they have to change it in their config too, so tell them.
- Say in your request which plugin yours is based on, and what is different. Users see this in the Homebridge UI.

### Something that we look at first

Some checks are not always about something wrong. The list says so: "If the script finds this, we look at it first." We look at a point like this once, and new versions that do the same thing do not have to wait again.

Some plugins need Bluetooth or macOS, for example. Our computer cannot start those. That is not a problem with the plugin, and it can still be certified.

### When a rule does not fit

Sometimes a rule does not fit one plugin. Then the Homebridge team can give that plugin a **pass** for this rule. All other rules still count. Everyone can read who decided this and why, in [`accepted-findings.json`](https://github.com/homebridge/plugins/blob/latest/accepted-findings.json). Is this so for your plugin? Tell us in your request.

The Homebridge team can put a plugin **on hold** when it finds a serious problem. The shield is then orange, and users see the reason. The hold ends when the problem is fixed.

## Badges

You can add the badge as soon as you have asked for the certification. It changes by itself, so you only add it once: it is orange until everything is done, and then turns green. It has the same colour as the shield in the Homebridge UI.

| Badge                                                                                            | Meaning                                                   |
| ------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| ![certified plugin](https://img.shields.io/badge/homebridge-certified_plugin-4caf50)             | The plugin meets all our requirements                     |
| ![awaiting certification](https://img.shields.io/badge/homebridge-awaiting_certification-e67e00) | The plugin is in the program, but something is still open |

There are three styles. The pictures show the badge of `@homebridge-plugins/homebridge-matter`. To use one, copy the text under it, and change `homebridge-example` to the full npm name of your plugin, such as `@author/homebridge-example`. The badge works a few minutes after you open your request. You also get it ready to copy in the result of the checks.

![Small badge with the logo](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/homebridge/plugins/latest/assets/badges/@homebridge-plugins/homebridge-matter.json&style=flat&logo=homebridge&logoColor=white&label=)

```
[![certified-by-homebridge](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/homebridge/plugins/latest/assets/badges/homebridge-example.json&style=flat&logo=homebridge&logoColor=white&label=)](https://github.com/homebridge/plugins/wiki/Certified-by-Homebridge)
```

![Small badge with the name](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/homebridge/plugins/latest/assets/badges/@homebridge-plugins/homebridge-matter.json&style=flat)

```
[![certified-by-homebridge](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/homebridge/plugins/latest/assets/badges/homebridge-example.json&style=flat)](https://github.com/homebridge/plugins/wiki/Certified-by-Homebridge)
```

![Large badge](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/homebridge/plugins/latest/assets/badges/@homebridge-plugins/homebridge-matter.json&style=for-the-badge&logo=homebridge&logoColor=white)

```
[![certified-by-homebridge](https://img.shields.io/endpoint?url=https://raw.githubusercontent.com/homebridge/plugins/latest/assets/badges/homebridge-example.json&style=for-the-badge&logo=homebridge&logoColor=white)](https://github.com/homebridge/plugins/wiki/Certified-by-Homebridge)
```
