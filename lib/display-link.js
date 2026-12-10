const EventEmitter = require('bare-events')
const binding = require('../binding')
const registry = require('bare-foundation-registry')
const { adopt } = require('./handle')
const { WRAP } = require('./wrap')

// Passed to the constructor with the view, window or screen that a display
// link follows, or `null` for the main display. The toolkits pass it for
// `displayLinkWithTarget:selector:` of their own classes.
const LINK = Symbol.for('bare.core-animation.display-link')

// A run loop keeps a link it schedules, and the link only reaches its wrapper
// weakly, so the wrapper is kept for as long as the link is scheduled.
const scheduled = new Set()

module.exports = exports = class CoreAnimationDisplayLink extends EventEmitter {
  constructor(...args) {
    super()

    if (args[0] === WRAP) this._tag = args[1]
    else if (args[0] === LINK) this._tag = this._link(args[1])
    else this._tag = this._init(...args)

    this._token = binding.claim(this._tag, this)

    this._modes = new Set()
    this._invalidated = false
  }

  get [registry.tag]() {
    return this._tag
  }

  get [registry.handle]() {
    return binding.handle(this._tag)
  }

  _init() {
    throw new TypeError('DisplayLink cannot be constructed')
  }

  _link(source) {
    return source === null
      ? binding.displayLinkInit(this)
      : binding.displayLinkOf(adopt(source, 'target'), this)
  }

  get paused() {
    return binding.displayLinkPaused(this._tag)
  }

  set paused(paused) {
    binding.displayLinkPaused(this._tag, paused)
  }

  get timestamp() {
    return binding.displayLinkTimestamp(this._tag)
  }

  get targetTimestamp() {
    return binding.displayLinkTargetTimestamp(this._tag)
  }

  get duration() {
    return binding.displayLinkDuration(this._tag)
  }

  addToRunLoop(runLoop, mode) {
    binding.displayLinkAddToRunLoop(this._tag, adopt(runLoop, 'runLoop'), mode)

    // An invalidated link never ticks again, so it need not keep its wrapper.
    if (this._invalidated) return this

    // A link is only ever on one run loop, which it leaves once it is removed
    // from every mode it was added in.
    this._modes.add(mode)

    scheduled.add(this)

    return this
  }

  removeFromRunLoop(runLoop, mode) {
    binding.displayLinkRemoveFromRunLoop(this._tag, adopt(runLoop, 'runLoop'), mode)

    this._modes.delete(mode)

    if (this._modes.size === 0) scheduled.delete(this)

    return this
  }

  invalidate() {
    binding.displayLinkInvalidate(this._tag)

    this._invalidated = true
    this._modes.clear()

    scheduled.delete(this)

    return this
  }

  _ontick() {
    this.emit('tick')
  }
}

// `displayLinkWithTarget:selector:`, whose target and selector are the `tick`
// event. On macOS, the view, window or screen that a link follows makes it.
if (Bare.platform !== 'darwin') {
  exports.displayLinkWithTarget = function displayLinkWithTarget() {
    return new exports(LINK, null)
  }
}
