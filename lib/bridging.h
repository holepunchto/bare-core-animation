#pragma once

#import <assert.h>
#import <stdlib.h>
#import <js.h>
#import <math.h>

#import <CoreGraphics/CoreGraphics.h>

#import "registry.h"
#import "values.h"

static bool
bare_core_animation__read_number(js_env_t *env, js_value_t *value, const char *name) {
  int err;

  js_value_type_t type;
  err = js_typeof(env, value, &type);
  assert(err == 0);

  if (type == js_number) return true;

  err = js_throw_type_errorf(env, NULL, "Expected a number for '%s'", name);
  assert(err == 0);

  return false;
}

// Autoreleased, so it is read inside the pool that it is used in.
static NSString *
bare_core_animation__read_string(js_env_t *env, js_value_t *value, const char *name) {
  int err;

  js_value_type_t type;
  err = js_typeof(env, value, &type);
  assert(err == 0);

  if (type != js_string) {
    err = js_throw_type_errorf(env, NULL, "Expected a string for '%s'", name);
    assert(err == 0);

    return nil;
  }

  return bare_foundation_to_string(env, value);
}

static bool
bare_core_animation__read_bool(js_env_t *env, js_value_t *value, const char *name, bool *result) {
  int err;

  js_value_type_t type;
  err = js_typeof(env, value, &type);
  assert(err == 0);

  if (type != js_boolean) {
    err = js_throw_type_errorf(env, NULL, "Expected a boolean for '%s'", name);
    assert(err == 0);

    return false;
  }

  err = js_get_value_bool(env, value, result);
  assert(err == 0);

  return true;
}

static bool
bare_core_animation__read_uint32(js_env_t *env, js_value_t *value, const char *name, uint32_t *result) {
  if (!bare_core_animation__read_number(env, value, name)) return false;

  double number;
  int err = js_get_value_double(env, value, &number);
  assert(err == 0);

  if (number != trunc(number) || number < 0 || number > UINT32_MAX) {
    err = js_throw_type_errorf(env, NULL, "Expected an integer from 0 to %u for '%s'", UINT32_MAX, name);
    assert(err == 0);

    return false;
  }

  *result = (uint32_t) number;

  return true;
}

static bool
bare_core_animation__read_double(js_env_t *env, js_value_t *value, const char *name, double *result) {
  if (!bare_core_animation__read_number(env, value, name)) return false;

  int err = js_get_value_double(env, value, result);
  assert(err == 0);

  return true;
}

static js_value_t *
bare_core_animation__from_size(js_env_t *env, CGSize size) {
  int err;

  js_value_t *result;
  err = js_create_object(env, &result);
  assert(err == 0);

#define V(name, n) \
  { \
    js_value_t *val; \
    err = js_create_double(env, n, &val); \
    assert(err == 0); \
    err = js_set_named_property(env, result, name, val); \
    assert(err == 0); \
  }

  V("width", size.width)
  V("height", size.height)
#undef V

  return result;
}

static js_value_t *
bare_core_animation__from_rect(js_env_t *env, CGRect rect) {
  int err;

  js_value_t *result;
  err = js_create_object(env, &result);
  assert(err == 0);

#define V(name, n) \
  { \
    js_value_t *val; \
    err = js_create_double(env, n, &val); \
    assert(err == 0); \
    err = js_set_named_property(env, result, name, val); \
    assert(err == 0); \
  }

  V("x", rect.origin.x)
  V("y", rect.origin.y)
  V("width", rect.size.width)
  V("height", rect.size.height)
#undef V

  return result;
}

static js_value_t *
bare_core_animation__from_point(js_env_t *env, CGPoint point) {
  int err;

  js_value_t *result;
  err = js_create_object(env, &result);
  assert(err == 0);

#define V(name, n) \
  { \
    js_value_t *val; \
    err = js_create_double(env, n, &val); \
    assert(err == 0); \
    err = js_set_named_property(env, result, name, val); \
    assert(err == 0); \
  }

  V("x", point.x)
  V("y", point.y)
#undef V

  return result;
}

// Read `null` as `NULL`, or else an object of a Core Foundation type, such as a
// `CGColorRef` from `bare-core-graphics`.
static bool
bare_core_animation__read_nullable_cf_type(js_env_t *env, bare_foundation_registry_t *registry, js_value_t *value, const char *name, CFTypeID type, const char *description, CFTypeRef *result) {
  int err;

  js_value_type_t value_type;
  err = js_typeof(env, value, &value_type);
  assert(err == 0);

  if (value_type == js_null) {
    *result = NULL;

    return true;
  }

  void *object;
  if (bare_foundation_read_tag(env, registry, value, name, &object) < 0) return false;

  if (CFGetTypeID((CFTypeRef) object) != type) {
    err = js_throw_type_errorf(env, NULL, "Expected '%s' to be a %s", name, description);
    assert(err == 0);

    return false;
  }

  *result = (CFTypeRef) object;

  return true;
}

// A property that holds a `CGColorRef` or a `CGPathRef`, which crosses as a
// tag for `bare-core-graphics` to wrap.
#define BARE_CORE_ANIMATION_CF_PROPERTY(fn, type, property, cf_type, description) \
  static js_value_t * \
  fn(js_env_t *env, js_callback_info_t *info) { \
    int err; \
    size_t argc = 2; \
    js_value_t *argv[2]; \
    bare_foundation_registry_t *registry; \
    err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry); \
    assert(err == 0); \
    assert(argc == 1 || argc == 2); \
    void *handle; \
    if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL; \
    type *layer = (__bridge type *) handle; \
    if (argc == 1) return bare_foundation_bridge(env, registry, (__bridge id) layer.property); \
    CFTypeRef value; \
    if (!bare_core_animation__read_nullable_cf_type(env, registry, argv[1], #property, cf_type, description, &value)) return NULL; \
    layer.property = (__typeof__(layer.property)) value; \
    return NULL; \
  }
