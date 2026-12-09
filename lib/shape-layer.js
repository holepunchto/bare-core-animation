const binding = require('../binding')
const { adopt } = require('./handle')
const CoreAnimationLayer = require('./layer')

module.exports = exports = class CoreAnimationShapeLayer extends CoreAnimationLayer {
  _init() {
    return binding.shapeLayerInit()
  }

  set path(path) {
    binding.shapeLayerPath(this._tag, adopt(path))
  }

  get fillColor() {
    return binding.shapeLayerFillColor(this._tag)
  }

  set fillColor(color) {
    if (color === null) return binding.shapeLayerFillColor(this._tag, null)

    const { red = 0, green = 0, blue = 0, alpha = 1 } = color

    binding.shapeLayerFillColor(this._tag, red, green, blue, alpha)
  }

  get strokeColor() {
    return binding.shapeLayerStrokeColor(this._tag)
  }

  set strokeColor(color) {
    if (color === null) return binding.shapeLayerStrokeColor(this._tag, null)

    const { red = 0, green = 0, blue = 0, alpha = 1 } = color

    binding.shapeLayerStrokeColor(this._tag, red, green, blue, alpha)
  }

  get lineWidth() {
    return binding.shapeLayerLineWidth(this._tag)
  }

  set lineWidth(lineWidth) {
    binding.shapeLayerLineWidth(this._tag, lineWidth)
  }

  get lineDashPattern() {
    return binding.shapeLayerLineDashPattern(this._tag)
  }

  set lineDashPattern(lineDashPattern) {
    binding.shapeLayerLineDashPattern(this._tag, lineDashPattern)
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: CoreAnimationShapeLayer }
    }
  }
}
