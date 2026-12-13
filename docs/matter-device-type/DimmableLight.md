On/off plus a brightness level.

Brightness arrives as a `levelControl.moveToLevelWithOnOff` handler, whose request carries `level` and `transitionTime`.

**The level runs from 1 to 254, not 0 to 100.** Convert on the way in and out:

```js
const percent = Math.round((level / 254) * 100)
const level = Math.max(1, Math.round((percent / 100) * 254))
```

Zero is reserved, which is why the conversion clamps to a minimum of 1. A light at 0% is off — switch it with the `OnOff` cluster rather than setting a brightness of zero.

#### A brightness change that turns the light on or off

A `moveToLevelWithOnOff` can also turn the light on (from off) or off (at the minimum level). Who switches the power depends on your handlers:

- **With a `moveToLevelWithOnOff` handler**, your handler switches the power itself. Your `onOff` handlers are not called for it. For example, when the Home app sets a light that is off to 50%, your plugin gets only the level, and should turn the light on at that level.
- **With only a `moveToLevel` handler** (since Homebridge v2.6.0), that handler gets the level, and then your `onOff.on` or `onOff.off` handler is called to switch the power.
