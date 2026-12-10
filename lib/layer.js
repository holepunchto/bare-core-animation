const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const wrap = require('./wrap')
const { WRAP } = wrap
const CoreGraphicsColor = require('bare-core-graphics/color')

module.exports = exports = class CoreAnimationLayer {
  constructor(...args) {
    const tag = args[0] === WRAP ? args[1] : null

    this._tag = tag === null ? this._init(...args) : tag

    this._token = binding.claim(this._tag, this)
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  _init() {
    return binding.layerInit()
  }

  static [registry.from](handle) {
    return wrapLayer(binding.adopt(handle))
  }

  get cornerRadius() {
    return binding.layerCornerRadius(this._tag)
  }

  set cornerRadius(cornerRadius) {
    binding.layerCornerRadius(this._tag, cornerRadius)
  }

  get borderWidth() {
    return binding.layerBorderWidth(this._tag)
  }

  set borderWidth(borderWidth) {
    binding.layerBorderWidth(this._tag, borderWidth)
  }

  get opacity() {
    return binding.layerOpacity(this._tag)
  }

  set opacity(opacity) {
    binding.layerOpacity(this._tag, opacity)
  }

  get zPosition() {
    return binding.layerZPosition(this._tag)
  }

  set zPosition(zPosition) {
    binding.layerZPosition(this._tag, zPosition)
  }

  get contentsScale() {
    return binding.layerContentsScale(this._tag)
  }

  set contentsScale(contentsScale) {
    binding.layerContentsScale(this._tag, contentsScale)
  }

  get shadowOpacity() {
    return binding.layerShadowOpacity(this._tag)
  }

  set shadowOpacity(shadowOpacity) {
    binding.layerShadowOpacity(this._tag, shadowOpacity)
  }

  get shadowRadius() {
    return binding.layerShadowRadius(this._tag)
  }

  set shadowRadius(shadowRadius) {
    binding.layerShadowRadius(this._tag, shadowRadius)
  }

  get masksToBounds() {
    return binding.layerMasksToBounds(this._tag)
  }

  set masksToBounds(masksToBounds) {
    binding.layerMasksToBounds(this._tag, masksToBounds)
  }

  get maskedCorners() {
    return binding.layerMaskedCorners(this._tag)
  }

  set maskedCorners(maskedCorners) {
    binding.layerMaskedCorners(this._tag, maskedCorners)
  }

  get backgroundColor() {
    return registry.wrap(binding, binding.layerBackgroundColor(this._tag), CoreGraphicsColor)
  }

  set backgroundColor(color) {
    binding.layerBackgroundColor(this._tag, adopt(color, 'backgroundColor'))
  }

  get borderColor() {
    return registry.wrap(binding, binding.layerBorderColor(this._tag), CoreGraphicsColor)
  }

  set borderColor(color) {
    binding.layerBorderColor(this._tag, adopt(color, 'borderColor'))
  }

  get shadowColor() {
    return registry.wrap(binding, binding.layerShadowColor(this._tag), CoreGraphicsColor)
  }

  set shadowColor(color) {
    binding.layerShadowColor(this._tag, adopt(color, 'shadowColor'))
  }

  get frame() {
    return binding.layerFrame(this._tag)
  }

  set frame(frame) {
    binding.layerFrame(this._tag, frame.x, frame.y, frame.width, frame.height)
  }

  get bounds() {
    return binding.layerBounds(this._tag)
  }

  set bounds(bounds) {
    binding.layerBounds(this._tag, bounds.x, bounds.y, bounds.width, bounds.height)
  }

  get position() {
    return binding.layerPosition(this._tag)
  }

  set position(position) {
    binding.layerPosition(this._tag, position.x, position.y)
  }

  get anchorPoint() {
    return binding.layerAnchorPoint(this._tag)
  }

  set anchorPoint(anchorPoint) {
    binding.layerAnchorPoint(this._tag, anchorPoint.x, anchorPoint.y)
  }

  get transform() {
    return binding.layerTransform(this._tag)
  }

  set transform(transform) {
    const { m11, m12, m13, m14, m21, m22, m23, m24, m31, m32, m33, m34, m41, m42, m43, m44 } =
      transform

    binding.layerTransform(
      this._tag,
      m11,
      m12,
      m13,
      m14,
      m21,
      m22,
      m23,
      m24,
      m31,
      m32,
      m33,
      m34,
      m41,
      m42,
      m43,
      m44
    )
  }

  get shadowOffset() {
    return binding.layerShadowOffset(this._tag)
  }

  set shadowOffset(shadowOffset) {
    binding.layerShadowOffset(this._tag, shadowOffset.width, shadowOffset.height)
  }

  get mask() {
    return wrapLayer(binding.layerMask(this._tag))
  }

  set mask(layer) {
    binding.layerMask(this._tag, adopt(layer, 'mask'))
  }

  // `convertPoint:toLayer:`.
  convertPointToLayer(x, y, layer) {
    return binding.layerConvertPointToLayer(this._tag, x, y, adopt(layer, 'layer'))
  }

  // `convertPoint:fromLayer:`.
  convertPointFromLayer(x, y, layer) {
    return binding.layerConvertPointFromLayer(this._tag, x, y, adopt(layer, 'layer'))
  }

  // `convertRect:toLayer:`.
  convertRectToLayer(x, y, width, height, layer) {
    return binding.layerConvertRectToLayer(this._tag, x, y, width, height, adopt(layer, 'layer'))
  }

  // `convertRect:fromLayer:`.
  convertRectFromLayer(x, y, width, height, layer) {
    return binding.layerConvertRectFromLayer(this._tag, x, y, width, height, adopt(layer, 'layer'))
  }

  addSublayer(layer) {
    binding.layerAddSublayer(this._tag, adopt(layer, 'layer'))
    return this
  }

  // `insertSublayer:atIndex:`.
  insertSublayerAtIndex(layer, index) {
    binding.layerInsertSublayerAtIndex(this._tag, adopt(layer, 'layer'), index)
    return this
  }

  removeFromSuperlayer() {
    binding.layerRemoveFromSuperlayer(this._tag)
    return this
  }

  setNeedsDisplay() {
    binding.layerSetNeedsDisplay(this._tag)
    return this
  }

  [Symbol.for('bare.inspect')]() {
    return {
      __proto__: { constructor: CoreAnimationLayer }
    }
  }
}

// Wraps a layer that Core Animation hands back as the most specific class the
// module binds.
function wrapLayer(tag) {
  if (tag === null) return null

  const classes = {
    CAShapeLayer: require('./shape-layer'),
    CALayer: exports
  }

  return wrap(classes[binding.layerWrappedClass(tag)], tag)
}
