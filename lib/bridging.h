#pragma once

#import <assert.h>
#import <stdlib.h>
#import <js.h>

#import <CoreGraphics/CoreGraphics.h>

#import "registry.h"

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

  size_t len;
  err = js_get_value_string_utf8(env, value, NULL, 0, &len);
  assert(err == 0);

  utf8_t *bytes = malloc(len + 1);

  err = js_get_value_string_utf8(env, value, bytes, len + 1, NULL);
  assert(err == 0);

  NSString *result = [[[NSString alloc] initWithBytes:bytes length:len encoding:NSUTF8StringEncoding] autorelease];

  free(bytes);

  return result;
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

  int err = js_get_value_uint32(env, value, result);
  assert(err == 0);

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

// Colours cross as plain components, so there is no wrapper to own.
static js_value_t *
bare_core_animation__from_color(js_env_t *env, CGColorRef color) {
  int err;

  js_value_t *result;
  err = js_create_object(env, &result);
  assert(err == 0);

  const CGFloat *components = color == NULL ? NULL : CGColorGetComponents(color);
  size_t count = color == NULL ? 0 : CGColorGetNumberOfComponents(color);

#define V(name, value) \
  { \
    js_value_t *val; \
    err = js_create_double(env, value, &val); \
    assert(err == 0); \
    err = js_set_named_property(env, result, name, val); \
    assert(err == 0); \
  }

  // A grey has one component plus alpha. Anything else reads as opaque black.
  if (count >= 4) {
    V("red", components[0])
    V("green", components[1])
    V("blue", components[2])
    V("alpha", components[3])
  } else if (count == 2) {
    V("red", components[0])
    V("green", components[0])
    V("blue", components[0])
    V("alpha", components[1])
  } else {
    V("red", 0)
    V("green", 0)
    V("blue", 0)
    V("alpha", 0)
  }
#undef V

  return result;
}
