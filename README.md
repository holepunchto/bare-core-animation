# bare-core-animation

Core Animation for Bare. Use it to style the layer behind a view, with rounded corners, borders, shadows and transforms, or to draw shapes with a shape layer. It runs on macOS and iOS.

It works with views from other addons, such as `bare-app-kit` on macOS and `bare-ui-kit` on iOS, whose `layer` is a layer of this module. Colors and paths are the Core Graphics objects of `bare-core-graphics`.

Each API maps to one Core Animation API under the same name, as [`docs/conventions.md`](docs/conventions.md) describes.

```
npm i bare-core-animation
```

## Usage

```js
const { View } = require('bare-app-kit')
const { ShapeLayer, CornerMask } = require('bare-core-animation')
const { Color, Path } = require('bare-core-graphics')

const view = new View(0, 0, 200, 200)

// On macOS, a view only has a layer once it asks for one.
view.wantsLayer = true

const layer = view.layer

layer.cornerRadius = 12
layer.maskedCorners = CornerMask.LayerMinXMinYCorner | CornerMask.LayerMaxXMinYCorner
layer.backgroundColor = Color.createSRGB(0.2, 0.4, 1, 1)
layer.shadowOpacity = 0.3

const circle = new ShapeLayer()

circle.frame = { x: 50, y: 50, width: 100, height: 100 }
circle.path = Path.createWithEllipseInRect(0, 0, 100, 100, null)
circle.fillColor = Color.createSRGB(1, 1, 1, 1)

layer.addSublayer(circle)
```

A display link calls you back once per frame. On macOS, the view, window or screen it follows makes it. On iOS, `DisplayLink.displayLinkWithTarget()` does.

```js
const { RunLoop } = require('bare-foundation')

const link = view.displayLinkWithTarget()

link.on('tick', () => {
  // Draw the next frame.
})

link.addToRunLoop(RunLoop.mainRunLoop, RunLoop.Mode.Common)
```

## License

Apache-2.0
