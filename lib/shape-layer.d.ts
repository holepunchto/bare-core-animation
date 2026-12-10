import { from, Handle } from 'bare-foundation-registry'
import CoreGraphicsColor = require('bare-core-graphics/color')
import CoreGraphicsPath = require('bare-core-graphics/path')
import CoreAnimationLayer = require('./layer')

/** A layer that draws a path. */
interface CoreAnimationShapeLayer extends CoreAnimationLayer {
  /** The path to draw, or `null` to draw nothing. */
  get path(): CoreGraphicsPath | null
  set path(path: CoreGraphicsPath | null)

  /** The color the path is filled with, or `null` for no fill. */
  get fillColor(): CoreGraphicsColor | null
  set fillColor(color: CoreGraphicsColor | null)

  /** The color the path is stroked with, or `null` for no stroke. */
  get strokeColor(): CoreGraphicsColor | null
  set strokeColor(color: CoreGraphicsColor | null)

  /** The width of the stroke, in points. */
  lineWidth: number

  /**
   * The lengths of the dashes and gaps in the stroke. `null` or an empty list draws a solid line.
   */
  lineDashPattern: number[] | null
}

declare class CoreAnimationShapeLayer {
  /** Create a new shape layer with no path. */
  constructor()

  /** Wrap a layer from another addon as the most specific class this module binds. */
  static [from](handle: Handle): CoreAnimationLayer
}

export = CoreAnimationShapeLayer
