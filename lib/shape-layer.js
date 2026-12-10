const binding = require('../binding')
const { adopt } = require('./handle')
const registry = require('bare-foundation-registry')
const CoreGraphicsColor = require('bare-core-graphics/color')
const CoreGraphicsPath = require('bare-core-graphics/path')
const CoreAnimationLayer = require('./layer')

module.exports = exports = class CoreAnimationShapeLayer extends CoreAnimationLayer {
  _init() {
    return binding.shapeLayerInit()
  }

  get path() {
    return registry.wrap(binding, binding.shapeLayerPath(this._tag), CoreGraphicsPath)
  }

  set path(path) {
    binding.shapeLayerPath(this._tag, adopt(path, 'path'))
  }

  get fillColor() {
    return registry.wrap(binding, binding.shapeLayerFillColor(this._tag), CoreGraphicsColor)
  }

  set fillColor(color) {
    binding.shapeLayerFillColor(this._tag, adopt(color, 'fillColor'))
  }

  get strokeColor() {
    return registry.wrap(binding, binding.shapeLayerStrokeColor(this._tag), CoreGraphicsColor)
  }

  set strokeColor(color) {
    binding.shapeLayerStrokeColor(this._tag, adopt(color, 'strokeColor'))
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
