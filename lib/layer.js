const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const wrap = require('./wrap')
const { WRAP } = wrap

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

  static of(view) {
    return wrap(CoreAnimationLayer, binding.layerOf(adopt(view)))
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
    return binding.layerBackgroundColor(this._tag)
  }

  set backgroundColor(color) {
    if (color === null) return binding.layerBackgroundColor(this._tag, null)

    const { red = 0, green = 0, blue = 0, alpha = 1 } = color

    binding.layerBackgroundColor(this._tag, red, green, blue, alpha)
  }

  get borderColor() {
    return binding.layerBorderColor(this._tag)
  }

  set borderColor(color) {
    if (color === null) return binding.layerBorderColor(this._tag, null)

    const { red = 0, green = 0, blue = 0, alpha = 1 } = color

    binding.layerBorderColor(this._tag, red, green, blue, alpha)
  }

  get shadowColor() {
    return binding.layerShadowColor(this._tag)
  }

  set shadowColor(color) {
    if (color === null) return binding.layerShadowColor(this._tag, null)

    const { red = 0, green = 0, blue = 0, alpha = 1 } = color

    binding.layerShadowColor(this._tag, red, green, blue, alpha)
  }

  get frame() {
    return binding.layerFrame(this._tag)
  }

  set frame(frame) {
    const { x = 0, y = 0, width = 0, height = 0 } = frame

    binding.layerFrame(this._tag, x, y, width, height)
  }

  get bounds() {
    return binding.layerBounds(this._tag)
  }

  set bounds(bounds) {
    const { x = 0, y = 0, width = 0, height = 0 } = bounds

    binding.layerBounds(this._tag, x, y, width, height)
  }

  get position() {
    return binding.layerPosition(this._tag)
  }

  set position(position) {
    const { x = 0, y = 0 } = position

    binding.layerPosition(this._tag, x, y)
  }

  get anchorPoint() {
    return binding.layerAnchorPoint(this._tag)
  }

  set anchorPoint(anchorPoint) {
    const { x = 0, y = 0 } = anchorPoint

    binding.layerAnchorPoint(this._tag, x, y)
  }

  get transform() {
    return binding.layerTransform(this._tag)
  }

  set transform(transform) {
    binding.layerTransform(this._tag, transform)
  }

  get shadowOffset() {
    return binding.layerShadowOffset(this._tag)
  }

  set shadowOffset(shadowOffset) {
    const { width = 0, height = 0 } = shadowOffset

    binding.layerShadowOffset(this._tag, width, height)
  }

  get mask() {
    return wrap(CoreAnimationLayer, binding.layerMask(this._tag))
  }

  set mask(layer) {
    binding.layerMask(this._tag, adopt(layer))
  }

  // `convertPoint:toLayer:`.
  convertPointToLayer(x, y, layer) {
    return binding.layerConvertPointToLayer(this._tag, x, y, adopt(layer))
  }

  // `convertPoint:fromLayer:`.
  convertPointFromLayer(x, y, layer) {
    return binding.layerConvertPointFromLayer(this._tag, x, y, adopt(layer))
  }

  // `convertRect:toLayer:`.
  convertRectToLayer(x, y, width, height, layer) {
    return binding.layerConvertRectToLayer(this._tag, x, y, width, height, adopt(layer))
  }

  // `convertRect:fromLayer:`.
  convertRectFromLayer(x, y, width, height, layer) {
    return binding.layerConvertRectFromLayer(this._tag, x, y, width, height, adopt(layer))
  }

  addSublayer(layer) {
    binding.layerAddSublayer(this._tag, adopt(layer))
    return this
  }

  // `insertSublayer:atIndex:`.
  insertSublayerAtIndex(layer, index) {
    binding.layerInsertSublayerAtIndex(this._tag, adopt(layer), index)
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
