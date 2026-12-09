# Conventions

Each API maps to one Core Animation API, under the same name, and does not combine calls or invent names. This document describes how Core Animation's API is translated to JavaScript, and where it diverges.

## Classes

A class keeps its name without the `CA` prefix, so `CAShapeLayer` is `ShapeLayer` and `CADisplayLink` is `DisplayLink`.

```js
const { Layer, ShapeLayer, DisplayLink } = require('bare-core-animation')
```

An object lives as long as its wrapper, or as long as Core Animation holds it, so nothing that manages memory is exposed.

A layer that Core Animation hands back, such as the mask of a layer, is wrapped as `Layer`, unless it already has a wrapper. Its wrapper can be passed to any addon that uses `bare-foundation-registry`.

## Initializers

The constructor of a class is its `init`, and takes no arguments.

```js
const layer = new Layer()
const shape = new ShapeLayer()
```

## Properties

A property keeps its name and is a JavaScript property. A property whose getter Core Animation names with `is`, such as `isPaused`, keeps the name of the property, not of the getter. A property that Core Animation only reads is only read.

```js
link.paused = true
link.timestamp
```

A property that holds a struct, such as a `CGRect`, takes and returns a plain object with the same field names. A field that is left out is 0.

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

Selectors that share a first part share its name only where each extends the one before it, so the shorter ones are the longer ones with trailing arguments left out. Where they branch, each branch adds the label at which it leaves the others, and the selectors along a branch share that name in the same way. Selectors count across the class, its superclasses and its subclasses, so a binding added later never renames a method. Selectors Core Animation has deprecated do not count, and nor do the accessors of a property, as a property is not a method.

```js
// insertSublayer:atIndex:, insertSublayer:below: and insertSublayer:above:
layer.insertSublayerAtIndex(shape, 0)

// convertPoint:toLayer: and convertPoint:fromLayer:
layer.convertPointToLayer(10, 10, other)
layer.convertPointFromLayer(10, 10, other)
```

A struct argument is flattened into its fields. Flattening changes the arguments and never the name, so a selector that names the struct keeps that name.

```js
// convertRect:toLayer:
layer.convertRectToLayer(0, 0, 100, 100, other)
```

An argument can be left out only where Core Animation has a method without it. Core Animation has no `convertPoint:` without its layer, so `convertPointToLayer` always takes it, though it may be `null`.

An instance method that returns nothing in Core Animation returns the object it was called on, so calls can be chained.

```js
layer.addSublayer(shape).setNeedsDisplay()
```

An argument of the wrong type throws a `TypeError` before Core Animation is called. That includes an object of the wrong class, and `null` where Core Animation does not take `nil`, which is wherever Swift's type for it is not optional.

```js
shape.lineWidth = '2' // throws
```

## Events

The action of a display link is its `tick` event. A display link only ticks once it has been added to a run loop.

```js
const { RunLoop } = require('bare-foundation')

link.on('tick', () => link.targetTimestamp)

link.addToRunLoop(RunLoop.mainRunLoop, RunLoop.Mode.Common)
```

## Values

A number is a JavaScript number, a `BOOL` is a boolean, and an `NSArray` of numbers is an array.

Other values cross like this:

- `nil` is `null`, both ways.
- A `CGColorRef` is a `{ red, green, blue, alpha }` object in the sRGB color space. A component that is left out is 0, except `alpha`, which is 1.
- A `CATransform3D` is an array of sixteen numbers, in the order that CSS uses for `matrix3d()`.
- A run loop mode is a string, such as a value of `RunLoop.Mode` from `bare-foundation`.

A method that takes an object also takes the wrapper of the same object from another addon that uses `bare-foundation-registry`, such as a run loop from `bare-foundation` or a view from `bare-app-kit` or `bare-ui-kit`.

```js
layer.backgroundColor = { red: 0.2, green: 0.4, blue: 1 }
layer.transform = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 10, 20, 0, 1]
```

A name keeps Core Animation's casing, acronyms included: `zPosition`.

## Constants

The values of an enum or a set of flags are grouped under the class that Swift nests it in. The group is named after the enum without its prefix and the class name, cased as Core Animation cases it. A value is named as Swift imports it, with its first letter in upper case. For most enums, that is the Objective-C name of the value without the name of the enum.

An enum that Swift does not nest in a class is exported by the module under its name. So `CACornerMask` is `CornerMask`, and `kCALayerMinXMinYCorner`, which Swift names `layerMinXMinYCorner`, is `CornerMask.LayerMinXMinYCorner`.

```js
const { CornerMask } = require('bare-core-animation')

layer.maskedCorners = CornerMask.LayerMinXMinYCorner | CornerMask.LayerMaxXMinYCorner
```

## Divergences

Some parts of Core Animation are bound differently:

- The layer of a view is `Layer.of(view)`, for a view from another addon, as the toolkits do not bind the `layer` property of a view. It returns `null` for a view that has no layer yet, and throws a `TypeError` for an object that is not a view.
- A display link is made with its constructor, which stands for `displayLinkWithTarget:selector:`, and its target and selector are its `tick` event. On iOS it follows the main display and takes no arguments. On macOS it follows the display of the view, window or screen that it is given, and throws without one.
- A `CGPathRef` is not wrapped, so `path` of a shape layer takes a bezier path from another addon, such as `BezierPath` of `bare-app-kit` or `bare-ui-kit`, and uses its `CGPath`. It can be set, but not read.
