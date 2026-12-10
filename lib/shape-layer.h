#import <assert.h>
#import <bare.h>
#import <js.h>

#import <QuartzCore/QuartzCore.h>

#import "bridging.h"

static js_value_t *
bare_core_animation_shape_layer_init(js_env_t *env, js_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, NULL, NULL, NULL, (void **) &registry);
  assert(err == 0);

  js_value_t *result;

  @autoreleasepool {
    result = bare_foundation_bridge(env, registry, [[[CAShapeLayer alloc] init] autorelease]);
  }

  return result;
}

BARE_CORE_ANIMATION_CF_PROPERTY(bare_core_animation_shape_layer_path, CAShapeLayer, path, CGPathGetTypeID(), "path")
BARE_CORE_ANIMATION_CF_PROPERTY(bare_core_animation_shape_layer_fill_color, CAShapeLayer, fillColor, CGColorGetTypeID(), "color")
BARE_CORE_ANIMATION_CF_PROPERTY(bare_core_animation_shape_layer_stroke_color, CAShapeLayer, strokeColor, CGColorGetTypeID(), "color")

static js_value_t *
bare_core_animation_shape_layer_line_width(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  CAShapeLayer *layer = (__bridge CAShapeLayer *) handle;

  js_value_t *result = NULL;

  if (argc == 1) {
    err = js_create_double(env, layer.lineWidth, &result);
    assert(err == 0);
  } else {
    double width;
    if (!bare_core_animation__read_double(env, argv[1], "lineWidth", &width)) return NULL;

    layer.lineWidth = width;
  }

  return result;
}

static js_value_t *
bare_core_animation_shape_layer_line_dash_pattern(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    CAShapeLayer *layer = (__bridge CAShapeLayer *) handle;

    if (argc == 1) {
      NSArray<NSNumber *> *pattern = layer.lineDashPattern;

      if (pattern == nil) {
        err = js_get_null(env, &result);
        assert(err == 0);
      } else {
        err = js_create_array_with_length(env, pattern.count, &result);
        assert(err == 0);

        for (NSUInteger i = 0; i < pattern.count; i++) {
          js_value_t *value;
          err = js_create_double(env, pattern[i].doubleValue, &value);
          assert(err == 0);

          err = js_set_element(env, result, (uint32_t) i, value);
          assert(err == 0);
        }
      }

      return result;
    }

    js_value_type_t type;
    err = js_typeof(env, argv[1], &type);
    assert(err == 0);

    if (type == js_null) {
      layer.lineDashPattern = nil;

      return NULL;
    }

    bool is_array;
    err = js_is_array(env, argv[1], &is_array);
    assert(err == 0);

    if (!is_array) {
      err = js_throw_type_error(env, NULL, "Expected an array or null for 'lineDashPattern'");
      assert(err == 0);

      return NULL;
    }

    uint32_t len;
    err = js_get_array_length(env, argv[1], &len);
    assert(err == 0);

    NSMutableArray<NSNumber *> *pattern = [NSMutableArray arrayWithCapacity:len];

    for (uint32_t i = 0; i < len; i++) {
      js_value_t *element;
      err = js_get_element(env, argv[1], i, &element);
      if (err < 0) return NULL;

      double value;
      if (!bare_core_animation__read_double(env, element, "lineDashPattern", &value)) return NULL;

      [pattern addObject:@(value)];
    }

    layer.lineDashPattern = pattern;
  }

  return NULL;
}
