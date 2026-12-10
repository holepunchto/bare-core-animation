const test = require('brittle')
const { handle, from } = require('bare-foundation-registry')
const { Color, Path } = require('bare-core-graphics')
const { DisplayLink, Layer, ShapeLayer } = require('.')

test('a point and a rectangle convert between sublayers', (t) => {
  const parent = new Layer()
  const child = new Layer()

  parent.frame = { x: 0, y: 0, width: 200, height: 200 }
  child.frame = { x: 10, y: 20, width: 50, height: 50 }

  parent.addSublayer(child)

  t.alike(child.convertPointToLayer(5, 5, parent), { x: 15, y: 25 })
  t.alike(child.convertPointFromLayer(15, 25, parent), { x: 5, y: 5 })
  t.alike(child.convertRectToLayer(0, 0, 50, 50, parent), { x: 10, y: 20, width: 50, height: 50 })
  t.alike(child.convertRectFromLayer(10, 20, 50, 50, parent), { x: 0, y: 0, width: 50, height: 50 })
})

test('a transform moves a layer within its superlayer', (t) => {
  const parent = new Layer()
  const child = new Layer()

  child.frame = { x: 0, y: 0, width: 10, height: 10 }

  parent.addSublayer(child)

  const transform = {
    m11: 1,
    m12: 0,
    m13: 0,
    m14: 0,
    m21: 0,
    m22: 1,
    m23: 0,
    m24: 0,
    m31: 0,
    m32: 0,
    m33: 1,
    m34: 0,
    m41: 30,
    m42: 40,
    m43: 0,
    m44: 1
  }

  child.transform = transform

  t.alike(child.transform, transform)
  t.alike(child.convertPointToLayer(0, 0, parent), { x: 30, y: 40 })
})

test('colors and paths cross as Core Graphics objects', (t) => {
  const layer = new ShapeLayer()

  t.is(layer.backgroundColor, null, 'no background by default')
  t.is(layer.strokeColor, null, 'not stroked by default')
  t.is(layer.path, null)

  const color = Color.createSRGB(0, 0, 1, 0.5)
  const path = Path.createWithRect(0, 0, 10, 20, null)

  layer.backgroundColor = color
  layer.fillColor = null
  layer.path = path

  t.alike(layer.backgroundColor.getComponents(), [0, 0, 1, 0.5], 'the color it was given')
  t.is(layer.fillColor, null)
  t.alike(layer.path.getBoundingBox(), { x: 0, y: 0, width: 10, height: 20 }, 'a copy of the path')

  layer.backgroundColor = null

  t.is(layer.backgroundColor, null)
})

test('a shape layer reads back its stroke', (t) => {
  const layer = new ShapeLayer()

  t.is(layer.lineDashPattern, null)

  layer.lineWidth = 3
  layer.lineDashPattern = [4, 2]

  t.is(layer.lineWidth, 3)
  t.alike(layer.lineDashPattern, [4, 2])

  layer.lineDashPattern = null

  t.is(layer.lineDashPattern, null)
})

test('a layer keeps its wrapper', (t) => {
  const layer = new Layer()
  const shape = new ShapeLayer()

  layer.mask = shape

  t.is(layer.mask, shape)
  t.is(Layer[from](shape[handle]), shape)
})

test('a display link is not constructed', (t) => {
  t.exception.all(() => new DisplayLink(), TypeError)
})

test('values of the wrong type throw', (t) => {
  const layer = new ShapeLayer()

  t.exception.all(() => {
    layer.frame = { x: 0, y: 0, width: 10 }
  }, TypeError)
  t.exception.all(() => {
    layer.transform = { m11: 1 }
  }, TypeError)
  t.exception.all(() => {
    layer.fillColor = Path.createWithRect(0, 0, 1, 1, null)
  }, TypeError)
  t.exception.all(() => {
    layer.path = Color.createSRGB(0, 0, 0, 1)
  }, TypeError)
  t.exception.all(() => {
    layer.lineWidth = '3'
  }, TypeError)
  t.exception.all(() => {
    layer.lineDashPattern = ['4']
  }, TypeError)
  t.exception.all(() => layer.addSublayer(Color.createSRGB(0, 0, 0, 1)), TypeError)
  t.exception.all(() => {
    layer.mask = Path.createWithRect(0, 0, 1, 1, null)
  }, TypeError)
  t.exception.all(() => layer.insertSublayerAtIndex(new Layer(), -1), TypeError)
  t.exception.all(() => {
    layer.maskedCorners = 1.5
  }, TypeError)
})

test('only null stands for nil', (t) => {
  const layer = new ShapeLayer()

  t.exception.all(() => layer.convertPointToLayer(0, 0), TypeError)
  t.exception.all(() => {
    layer.fillColor = undefined
  }, TypeError)
  t.exception.all(() => {
    layer.mask = undefined
  }, TypeError)
})

test('an error thrown while a struct or an array is read is thrown on', (t) => {
  const layer = new ShapeLayer()
  const error = new Error('read')

  t.is(
    thrown(() => {
      layer.transform = {
        get m11() {
          throw error
        }
      }
    }),
    error
  )

  const pattern = [1, 2]

  Object.defineProperty(pattern, 1, {
    get() {
      throw error
    }
  })

  t.is(
    thrown(() => {
      layer.lineDashPattern = pattern
    }),
    error
  )
})

function thrown(fn) {
  try {
    fn()
  } catch (err) {
    return err
  }

  return null
}
