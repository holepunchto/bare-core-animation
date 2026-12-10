const binding = require('../binding')
const registry = require('bare-foundation-registry')

exports.adopt = function adopt(object, name) {
  return registry.adopt(binding, object, name)
}
