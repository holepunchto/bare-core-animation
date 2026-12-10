import EventEmitter from 'bare-events'
import { tag, handle, Handle, Wrapper } from 'bare-foundation-registry'

/**
 * A timer that fires with the refresh of a display, as a `CADisplayLink`. It emits `tick` once it
 * has been added to a run loop.
 */
interface CoreAnimationDisplayLink extends EventEmitter<CoreAnimationDisplayLink.Events> {
  readonly [tag]: number

  readonly [handle]: Handle

  /** Whether ticks are held back. */
  paused: boolean

  /** When the last frame was displayed, in seconds. */
  readonly timestamp: number

  /** When the next frame will be displayed, in seconds. */
  readonly targetTimestamp: number

  /** The time between frames, in seconds. */
  readonly duration: number

  /** Start ticking on `runLoop` in `mode`, a `RunLoop.Mode` value from `bare-foundation`. */
  addToRunLoop(runLoop: Wrapper, mode: string): this

  /** Stop ticking on `runLoop` in `mode`. */
  removeFromRunLoop(runLoop: Wrapper, mode: string): this

  /** Stop ticking for good, and let go of every run loop. */
  invalidate(): this
}

declare class CoreAnimationDisplayLink {
  protected constructor()

  /**
   * `displayLinkWithTarget:selector:` of `CADisplayLink`, on iOS, where a display link follows the
   * main display. Its target and selector are the `tick` event. On macOS, a display link comes
   * from `displayLinkWithTarget()` of a view, a window or a screen of `bare-app-kit`, and this is
   * `undefined`.
   */
  static displayLinkWithTarget?: () => CoreAnimationDisplayLink
}

declare namespace CoreAnimationDisplayLink {
  export interface Events {
    tick: []
  }
}

export = CoreAnimationDisplayLink
