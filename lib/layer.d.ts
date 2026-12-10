import { tag, handle, from, Handle } from 'bare-foundation-registry'
import CoreGraphicsColor = require('bare-core-graphics/color')

/** A Core Animation layer: a rectangle that draws content and can hold other layers. */
interface CoreAnimationLayer {
  /** How round the corners are, in points. */
  cornerRadius: number

  /** The width of the border, in points. */
  borderWidth: number

  /** How opaque the layer is, from 0 to 1. */
  opacity: number

  /** The position of the layer on the z axis. */
  zPosition: number

  /** How many pixels the content has per point. */
  contentsScale: number

  /** How opaque the shadow is, from 0 to 1. */
  shadowOpacity: number

  /** How blurred the shadow is, in points. */
  shadowRadius: number

  /** Whether sublayers are clipped to the bounds of the layer. */
  masksToBounds: boolean

  /** Which corners `cornerRadius` applies to, as `CornerMask` flags combined with `|`. */
  maskedCorners: number

  /** The background color, or `null` for none. */
  get backgroundColor(): CoreGraphicsColor | null
  set backgroundColor(color: CoreGraphicsColor | null)

  /** The border color, or `null` for none. */
  get borderColor(): CoreGraphicsColor | null
  set borderColor(color: CoreGraphicsColor | null)

  /** The shadow color, or `null` for none. */
  get shadowColor(): CoreGraphicsColor | null
  set shadowColor(color: CoreGraphicsColor | null)

  /** The position and size of the layer in its superlayer. */
  get frame(): CoreAnimationLayer.Rect
  set frame(frame: CoreAnimationLayer.Rect)

  /** The position and size of the layer in its own coordinates. */
  get bounds(): CoreAnimationLayer.Rect
  set bounds(bounds: CoreAnimationLayer.Rect)

  /** The position of the anchor point in the superlayer. */
  get position(): CoreAnimationLayer.Point
  set position(position: CoreAnimationLayer.Point)

  /**
   * The point the layer is positioned and transformed around, in units of its bounds, so 0 to 1
   * spans the layer on each axis.
   */
  get anchorPoint(): CoreAnimationLayer.Point
  set anchorPoint(anchorPoint: CoreAnimationLayer.Point)

  /** The 3D transform. */
  transform: CoreAnimationLayer.Transform3D

  /** How far the shadow is moved from the layer, in points. */
  get shadowOffset(): CoreAnimationLayer.Size
  set shadowOffset(shadowOffset: CoreAnimationLayer.Size)

  /** A layer whose opaque parts decide which parts of this layer are shown, or `null`. */
  get mask(): CoreAnimationLayer | null
  set mask(layer: CoreAnimationLayer | null)

  /**
   * `convertPoint:toLayer:`. Convert a point from the layer's coordinate space to that of
   * `layer`, including the transforms between them.
   */
  convertPointToLayer(
    x: number,
    y: number,
    layer: CoreAnimationLayer | null
  ): CoreAnimationLayer.Point

  /** `convertPoint:fromLayer:`. Convert a point from the coordinate space of `layer`. */
  convertPointFromLayer(
    x: number,
    y: number,
    layer: CoreAnimationLayer | null
  ): CoreAnimationLayer.Point

  /**
   * `convertRect:toLayer:`. Convert a rectangle from the layer's coordinate space to that of
   * `layer`. Under a transform that is not a translation, the result is the smallest rectangle
   * containing the converted one.
   */
  convertRectToLayer(
    x: number,
    y: number,
    width: number,
    height: number,
    layer: CoreAnimationLayer | null
  ): CoreAnimationLayer.Rect

  /** `convertRect:fromLayer:`. Convert a rectangle from the coordinate space of `layer`. */
  convertRectFromLayer(
    x: number,
    y: number,
    width: number,
    height: number,
    layer: CoreAnimationLayer | null
  ): CoreAnimationLayer.Rect

  /** Add `layer` on top of the other sublayers. */
  addSublayer(layer: CoreAnimationLayer): this

  /** `insertSublayer:atIndex:`. Add `layer` at `index` among the other sublayers. */
  insertSublayerAtIndex(layer: CoreAnimationLayer, index: number): this

  /** Remove the layer from its superlayer. */
  removeFromSuperlayer(): this

  /** Ask the layer to draw its content again. */
  setNeedsDisplay(): this

  readonly [tag]: number

  readonly [handle]: Handle
}

declare class CoreAnimationLayer {
  /** Create a new, empty layer. */
  constructor()

  /** Wrap a layer from another addon as the most specific class this module binds. */
  static [from](handle: Handle): CoreAnimationLayer
}

declare namespace CoreAnimationLayer {
  /** A `CATransform3D`. */
  export interface Transform3D {
    m11: number
    m12: number
    m13: number
    m14: number
    m21: number
    m22: number
    m23: number
    m24: number
    m31: number
    m32: number
    m33: number
    m34: number
    m41: number
    m42: number
    m43: number
    m44: number
  }

  export interface Point {
    x: number
    y: number
  }

  export interface Size {
    width: number
    height: number
  }

  export interface Rect extends Point, Size {}
}

export = CoreAnimationLayer
