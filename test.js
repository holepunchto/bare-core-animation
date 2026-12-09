const test = require('brittle')
const { Layer, ShapeLayer } = require('.')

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

test('a shape layer reads back its colors and stroke', (t) => {
  const layer = new ShapeLayer()

  t.is(layer.backgroundColor, null, 'no background by default')

  layer.backgroundColor = { blue: 1, alpha: 0.5 }

  t.alike(layer.backgroundColor, { red: 0, green: 0, blue: 1, alpha: 0.5 })

  layer.backgroundColor = null

  t.is(layer.backgroundColor, null)

  t.alike(layer.fillColor, { red: 0, green: 0, blue: 0, alpha: 1 }, 'filled black by default')
  t.is(layer.strokeColor, null, 'not stroked by default')
  t.is(layer.lineDashPattern, null)

  layer.fillColor = null
  layer.strokeColor = { red: 1 }
  layer.lineWidth = 3
  layer.lineDashPattern = [4, 2]

  t.is(layer.fillColor, null)
  t.alike(layer.strokeColor, { red: 1, green: 0, blue: 0, alpha: 1 })
  t.is(layer.lineWidth, 3)
  t.alike(layer.lineDashPattern, [4, 2])

  layer.lineDashPattern = null

  t.is(layer.lineDashPattern, null)
})

test('values of the wrong type throw', (t) => {
  const layer = new ShapeLayer()

  t.exception.all(() => Layer.of(layer), TypeError)
  t.exception.all(() => {
    layer.lineWidth = '3'
  }, TypeError)
  t.exception.all(() => {
    layer.lineDashPattern = ['4']
  }, TypeError)
  t.exception.all(() => {
    layer.lineDashPattern = 4
  }, TypeError)
  t.exception.all(() => {
    layer.fillColor = { red: '1' }
  }, TypeError)
})
