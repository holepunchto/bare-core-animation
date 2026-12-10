# Conventions

Each API maps to one Core Animation API, under the same name, and does not combine calls or invent names. This document describes how this module turns Core Animation's API into JavaScript.

## Classes

A class keeps its name without the `CA` prefix, so `CAShapeLayer` is `ShapeLayer` and `CADisplayLink` is `DisplayLink`.

```js
const { Layer, ShapeLayer, DisplayLink } = require('bare-core-animation')
```

You never retain, release or autorelease an object. An object stays alive while its wrapper does, or while Core Animation or another addon holds it.

An object has one wrapper, so reading the same object twice gives the same wrapper. A layer that Core Animation hands back, such as the mask of a layer, is wrapped as the most specific class the module binds, so a `CAShapeLayer` is a `ShapeLayer`. Every wrapper can be passed to any addon that uses `bare-foundation-registry`.

## Initializers

The constructor of a class is its `init`, and takes no arguments.

```js
const layer = new Layer()
const shape = new ShapeLayer()
```

A class that Core Animation does not make with `init`, such as `CADisplayLink`, throws a `TypeError` when constructed. A display link is made with `displayLinkWithTarget:selector:`. Instead of calling a target, the link emits `tick`. On iOS, `displayLinkWithTarget` is a static method of `DisplayLink`. On macOS, it is a method of the view, window or screen that the link follows, from `bare-app-kit`, and `DisplayLink.displayLinkWithTarget` is `undefined`.

```js
// +[CADisplayLink displayLinkWithTarget:selector:], on iOS
const link = DisplayLink.displayLinkWithTarget()

// -[NSView displayLinkWithTarget:selector:], on macOS
const other = view.displayLinkWithTarget()
```

To make a link for their own classes, the toolkits pass `Symbol.for('bare.core-animation.display-link')` and the target to the constructor. That is for toolkits only. Where UIKit makes no link for the target, the constructor throws an `Error`.

## Properties

A property keeps its name and is a JavaScript property. A property whose getter Core Animation names with `is`, such as `isPaused`, keeps the name of the property, not of the getter.

```js
link.paused = true
```

A property that Core Animation only reads has only a getter. Assigning to it does nothing, or throws in strict mode, as for any getter.

```js
link.timestamp
```

A property that holds a struct, such as a `CGRect`, takes and returns a plain object with the same field names. Every field must be given, as Core Animation has no partial struct. The object you read is a copy, so changing it does not change the layer.

```js
const { x, y, width, height } = layer.frame

layer.frame = { x: 0, y: 0, width: 100, height: 100 }
```

## Methods

A method is named after the first part of its selector, and its arguments keep their order. The labels of the other parts are dropped.

```js
// addSublayer:
layer.addSublayer(shape)
```

Some selectors share a first part. They then share its name only while each is the one before it with more arguments added at the end. Where two of them differ before that, each adds the label at which it differs.

```js
// insertSublayer:atIndex:, insertSublayer:below: and insertSublayer:above:
layer.insertSublayerAtIndex(shape, 0)

// convertPoint:toLayer: and convertPoint:fromLayer:
layer.convertPointToLayer(10, 10, other)
layer.convertPointFromLayer(10, 10, other)
```

Selectors count across the class, its superclasses and its subclasses, so a binding added later never renames a method. Selectors that Core Animation has deprecated do not count. Nor do the accessors of a property, as a property is not a method.

A struct argument is flattened into its fields. Flattening changes the arguments and never the name, so a selector that names the struct keeps that name. A struct that a method returns is a plain object, as for a property.

```js
// convertRect:toLayer:
layer.convertRectToLayer(0, 0, 100, 100, other)
```

An argument can be left out only where Core Animation has a method without it. Core Animation has no `convertPoint:` without its layer, so `convertPointToLayer` always takes it, though it may be `null`.

An instance method that returns nothing in Core Animation returns the object it was called on, so calls can be chained.

```js
layer.addSublayer(shape).setNeedsDisplay()
```

## Errors

An argument of the wrong type throws a `TypeError` before Core Animation is called. That includes:

- An object of the wrong class, such as a color where a layer goes.
- A number that is not a whole number in range where Core Animation takes an unsigned integer, such as `maskedCorners` or the index of `insertSublayerAtIndex`.
- `null` where Core Animation does not take `nil`, which is where the header does not mark it `nullable`.
- `undefined`, which never stands for `nil`.

```js
shape.lineWidth = '2' // throws
```

A call throws when Core Animation raises an exception for a reason that correct code can meet. Any other exception that Core Animation raises, such as for a frame that holds `NaN`, is a bug, as in Core Animation, and ends the process.

A method that needs a newer system than the one the app runs on throws an `Error`. A display link needs macOS 14, so `displayLinkWithTarget` throws on older versions of macOS.

## Events

A display link emits `tick`, with no arguments, each time Core Animation calls its action. It only ticks once it has been added to a run loop. A link can only be on one run loop, though it can be added in several modes. While it is scheduled, it keeps its wrapper and so its listeners alive. That lasts until it is removed from every mode it was added in, or invalidated. A link that is invalidated never ticks again, even if it is added to a run loop.

A listener that throws is reported as an uncaught exception, which Bare's `uncaughtException` event can catch.

```js
const { RunLoop } = require('bare-foundation')

link.on('tick', () => link.targetTimestamp)

link.addToRunLoop(RunLoop.mainRunLoop, RunLoop.Mode.Common)
```

## Values

A number is a JavaScript number, a `BOOL` is a boolean, and an `NSArray` of numbers is an array.

Other values cross like this:

- `nil` is `null`, as an argument and as a return value.
- A `CGColorRef` is a `Color` and a `CGPathRef` is a `Path` of `bare-core-graphics`.
- A `CATransform3D` is a plain object with its fields, `m11` to `m44`, as any struct is.
- A run loop is a `RunLoop` of `bare-foundation`, and a run loop mode is a string, such as a value of `RunLoop.Mode`.

A layer may keep a copy of a color or a path rather than the object you set, as a shape layer does with its path. So the wrapper you read back may differ from the one you set. Compare them by their values, not with `===`.

The layer of a view is its `layer`, from `bare-app-kit` or `bare-ui-kit`.

```js
const { Color } = require('bare-core-graphics')

layer.backgroundColor = Color.createSRGB(0.2, 0.4, 1, 1)
```

A name keeps Core Animation's casing, acronyms included: `zPosition`.

## Constants

The values of an enum or a set of flags are grouped under the class that Swift nests it in. The group is named after the enum without its prefix and the class name. A value is named as Swift imports it, with its first letter in upper case. For most enums, that is the Objective-C name of the value without the name of the enum.

An enum that Swift does not nest in a class is exported by the module under its name. So `CACornerMask` is `CornerMask`, and `kCALayerMinXMinYCorner`, which Swift names `layerMinXMinYCorner`, is `CornerMask.LayerMinXMinYCorner`.

```js
const { CornerMask } = require('bare-core-animation')

layer.maskedCorners = CornerMask.LayerMinXMinYCorner | CornerMask.LayerMaxXMinYCorner
```
