#import <QuartzCore/QuartzCore.h>

#import "bridging.h"

static js_value_t *
bare_core_animation_layer_wrapped_class(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  const char *name = [(__bridge id) handle isKindOfClass:[CAShapeLayer class]] ? "CAShapeLayer" : "CALayer";

  js_value_t *result;
  err = js_create_string_utf8(env, (const utf8_t *) name, -1, &result);
  assert(err == 0);

  return result;
}

static js_value_t *
bare_core_animation_layer_init(js_env_t *env, js_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, NULL, NULL, NULL, (void **) &registry);
  assert(err == 0);

  js_value_t *result;

  @autoreleasepool {
    result = bare_foundation_bridge(env, registry, [[[CALayer alloc] init] autorelease]);
  }

  return result;
}

#define SLOW(name, expr, type, ctype, read) \
  static js_value_t * \
  bare_core_animation_layer_##name(js_env_t *env, js_callback_info_t *info) { \
    int err; \
    size_t argc = 2; \
    js_value_t *argv[2]; \
    bare_foundation_registry_t *registry; \
    err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry); \
    assert(err == 0); \
    assert(argc == 1 || argc == 2); \
    void *handle; \
    if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL; \
    js_value_t *result = NULL; \
    @autoreleasepool { \
      CALayer *layer = (__bridge CALayer *) handle; \
      if (argc == 1) { \
        err = js_create_##type(env, layer.expr, &result); \
        assert(err == 0); \
      } else { \
        ctype value; \
        if (!bare_core_animation__read_##read(env, argv[1], #expr, &value)) return NULL; \
        layer.expr = value; \
      } \
    } \
    return result; \
  }

#define V(name, expr, type, ctype, read) \
  SLOW(name, expr, type, ctype, read) \
\
  static void \
  bare_core_animation_layer_##name##_typed(js_value_t *receiver, int32_t bare_tag, ctype value, js_typed_callback_info_t *info) { \
    int err; \
    bare_foundation_registry_t *registry; \
    err = js_get_typed_callback_info(info, NULL, (void **) &registry); \
    assert(err == 0); \
    id bare_object = bare_foundation_object(registry, bare_tag); \
    if (bare_object == nil) return; \
    @autoreleasepool { \
      ((CALayer *) bare_object).expr = value; \
    } \
  }

V(corner_radius, cornerRadius, double, double, double)
V(border_width, borderWidth, double, double, double)
V(opacity, opacity, double, double, double)
V(z_position, zPosition, double, double, double)
V(contents_scale, contentsScale, double, double, double)
V(shadow_opacity, shadowOpacity, double, double, double)
V(shadow_radius, shadowRadius, double, double, double)

// A typed call converts any number to an integer without a check, so an
// integer property only has the checked path.
SLOW(masked_corners, maskedCorners, uint32, uint32_t, uint32)
#undef V
#undef SLOW

static js_value_t *
bare_core_animation_layer_masks_to_bounds(js_env_t *env, js_callback_info_t *info) {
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
    CALayer *layer = (__bridge CALayer *) handle;

    if (argc == 1) {
      err = js_get_boolean(env, layer.masksToBounds, &result);
      assert(err == 0);
    } else {
      bool value;
      if (!bare_core_animation__read_bool(env, argv[1], "masksToBounds", &value)) return NULL;

      layer.masksToBounds = value;
    }
  }

  return result;
}

static void
bare_core_animation_layer_masks_to_bounds_typed(js_value_t *receiver, int32_t bare_tag, bool value, js_typed_callback_info_t *info) {
  int err;

  bare_foundation_registry_t *registry;
  err = js_get_typed_callback_info(info, NULL, (void **) &registry);
  assert(err == 0);

  id bare_object = bare_foundation_object(registry, bare_tag);

  if (bare_object == nil) return;

  @autoreleasepool {
    ((CALayer *) bare_object).masksToBounds = value;
  }
}

BARE_CORE_ANIMATION_CF_PROPERTY(bare_core_animation_layer_background_color, CALayer, backgroundColor, CGColorGetTypeID(), "color")
BARE_CORE_ANIMATION_CF_PROPERTY(bare_core_animation_layer_border_color, CALayer, borderColor, CGColorGetTypeID(), "color")
BARE_CORE_ANIMATION_CF_PROPERTY(bare_core_animation_layer_shadow_color, CALayer, shadowColor, CGColorGetTypeID(), "color")

#define V(name, expr, make, count, ...) \
  static js_value_t * \
  bare_core_animation_layer_##name(js_env_t *env, js_callback_info_t *info) { \
    int err; \
    size_t argc = 1 + count; \
    js_value_t *argv[1 + count]; \
    bare_foundation_registry_t *registry; \
    err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry); \
    assert(err == 0); \
    assert(argc == 1 || argc == 1 + count); \
    void *handle; \
    if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL; \
    js_value_t *result = NULL; \
    @autoreleasepool { \
      CALayer *layer = (__bridge CALayer *) handle; \
      if (argc == 1) { \
        result = bare_core_animation__from_##make(env, layer.expr); \
      } else { \
        double v[count]; \
        static const char *names[] = {__VA_ARGS__}; \
        for (size_t i = 0; i < count; i++) { \
          if (!bare_core_animation__read_double(env, argv[i + 1], names[i], &v[i])) return NULL; \
        } \
        layer.expr = bare_core_animation__make_##make(v); \
      } \
    } \
    return result; \
  }

static CGRect
bare_core_animation__make_rect(const double *v) {
  return CGRectMake(v[0], v[1], v[2], v[3]);
}

static CGPoint
bare_core_animation__make_point(const double *v) {
  return CGPointMake(v[0], v[1]);
}

static CGSize
bare_core_animation__make_size(const double *v) {
  return CGSizeMake(v[0], v[1]);
}

V(frame, frame, rect, 4, "x", "y", "width", "height")
V(bounds, bounds, rect, 4, "x", "y", "width", "height")
V(position, position, point, 2, "x", "y")
V(anchor_point, anchorPoint, point, 2, "x", "y")
V(shadow_offset, shadowOffset, size, 2, "width", "height")
#undef V

#define BARE_CORE_ANIMATION_TRANSFORM(V) \
  V(m11) V(m12) V(m13) V(m14) \
  V(m21) V(m22) V(m23) V(m24) \
  V(m31) V(m32) V(m33) V(m34) \
  V(m41) V(m42) V(m43) V(m44)

static js_value_t *
bare_core_animation_layer_transform(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 17;
  js_value_t *argv[17];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1 || argc == 17);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  js_value_t *result = NULL;

  @autoreleasepool {
    CALayer *layer = (__bridge CALayer *) handle;

    if (argc == 1) {
      CATransform3D transform = layer.transform;

      err = js_create_object(env, &result);
      assert(err == 0);

#define V(field) \
  { \
    js_value_t *value; \
    err = js_create_double(env, transform.field, &value); \
    assert(err == 0); \
    err = js_set_named_property(env, result, #field, value); \
    assert(err == 0); \
  }
      BARE_CORE_ANIMATION_TRANSFORM(V)
#undef V
    } else {
      CATransform3D transform;

      size_t i = 1;

#define V(field) \
  { \
    double component; \
    if (!bare_core_animation__read_double(env, argv[i++], #field, &component)) return NULL; \
    transform.field = component; \
  }
      BARE_CORE_ANIMATION_TRANSFORM(V)
#undef V

      layer.transform = transform;
    }
  }

  return result;
}

static js_value_t *
bare_core_animation_layer_mask(js_env_t *env, js_callback_info_t *info) {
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
    CALayer *layer = (__bridge CALayer *) handle;

    if (argc == 1) {
      result = bare_foundation_bridge(env, registry, layer.mask);
    } else {
      js_value_type_t type;
      err = js_typeof(env, argv[1], &type);
      assert(err == 0);

      if (type == js_null) {
        layer.mask = nil;
      } else {
        void *mask;
        if (bare_foundation_read_type(env, registry, argv[1], "mask", [CALayer class], &mask) < 0) return NULL;

        layer.mask = (__bridge CALayer *) mask;
      }
    }
  }

  return result;
}

static js_value_t *
bare_core_animation_layer_convert_point_to_layer(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 4;
  js_value_t *argv[4];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 4);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  double x, y;
  if (!bare_core_animation__read_double(env, argv[1], "x", &x)) return NULL;
  if (!bare_core_animation__read_double(env, argv[2], "y", &y)) return NULL;

  js_value_type_t type;
  err = js_typeof(env, argv[3], &type);
  assert(err == 0);

  void *other = NULL;

  if (type != js_null) {
    if (bare_foundation_read_type(env, registry, argv[3], "layer", [CALayer class], &other) < 0) return NULL;
  }

  js_value_t *result;

  @autoreleasepool {
    CGPoint point = [(__bridge CALayer *) handle convertPoint:CGPointMake(x, y) toLayer:(__bridge CALayer *) other];

    result = bare_core_animation__from_point(env, point);
  }

  return result;
}

static js_value_t *
bare_core_animation_layer_convert_point_from_layer(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 4;
  js_value_t *argv[4];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 4);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  double x, y;
  if (!bare_core_animation__read_double(env, argv[1], "x", &x)) return NULL;
  if (!bare_core_animation__read_double(env, argv[2], "y", &y)) return NULL;

  js_value_type_t type;
  err = js_typeof(env, argv[3], &type);
  assert(err == 0);

  void *other = NULL;

  if (type != js_null) {
    if (bare_foundation_read_type(env, registry, argv[3], "layer", [CALayer class], &other) < 0) return NULL;
  }

  js_value_t *result;

  @autoreleasepool {
    CGPoint point = [(__bridge CALayer *) handle convertPoint:CGPointMake(x, y) fromLayer:(__bridge CALayer *) other];

    result = bare_core_animation__from_point(env, point);
  }

  return result;
}

static js_value_t *
bare_core_animation_layer_convert_rect_to_layer(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 6;
  js_value_t *argv[6];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 6);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  double v[4];
  static const char *names[] = {"x", "y", "width", "height"};

  for (size_t i = 0; i < 4; i++) {
    if (!bare_core_animation__read_double(env, argv[i + 1], names[i], &v[i])) return NULL;
  }

  js_value_type_t type;
  err = js_typeof(env, argv[5], &type);
  assert(err == 0);

  void *other = NULL;

  if (type != js_null) {
    if (bare_foundation_read_type(env, registry, argv[5], "layer", [CALayer class], &other) < 0) return NULL;
  }

  js_value_t *result;

  @autoreleasepool {
    CGRect rect = [(__bridge CALayer *) handle convertRect:bare_core_animation__make_rect(v) toLayer:(__bridge CALayer *) other];

    result = bare_core_animation__from_rect(env, rect);
  }

  return result;
}

static js_value_t *
bare_core_animation_layer_convert_rect_from_layer(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 6;
  js_value_t *argv[6];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 6);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  double v[4];
  static const char *names[] = {"x", "y", "width", "height"};

  for (size_t i = 0; i < 4; i++) {
    if (!bare_core_animation__read_double(env, argv[i + 1], names[i], &v[i])) return NULL;
  }

  js_value_type_t type;
  err = js_typeof(env, argv[5], &type);
  assert(err == 0);

  void *other = NULL;

  if (type != js_null) {
    if (bare_foundation_read_type(env, registry, argv[5], "layer", [CALayer class], &other) < 0) return NULL;
  }

  js_value_t *result;

  @autoreleasepool {
    CGRect rect = [(__bridge CALayer *) handle convertRect:bare_core_animation__make_rect(v) fromLayer:(__bridge CALayer *) other];

    result = bare_core_animation__from_rect(env, rect);
  }

  return result;
}

static js_value_t *
bare_core_animation_layer_add_sublayer(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 2;
  js_value_t *argv[2];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 2);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  void *sublayer;
  if (bare_foundation_read_type(env, registry, argv[1], "sublayer", [CALayer class], &sublayer) < 0) return NULL;

  @autoreleasepool {
    [(__bridge CALayer *) handle addSublayer:(__bridge CALayer *) sublayer];
  }

  return NULL;
}

static js_value_t *
bare_core_animation_layer_insert_sublayer_at_index(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 3;
  js_value_t *argv[3];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 3);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  void *sublayer;
  if (bare_foundation_read_type(env, registry, argv[1], "sublayer", [CALayer class], &sublayer) < 0) return NULL;

  uint32_t index;
  if (!bare_core_animation__read_uint32(env, argv[2], "index", &index)) return NULL;

  @autoreleasepool {
    [(__bridge CALayer *) handle insertSublayer:(__bridge CALayer *) sublayer atIndex:index];
  }

  return NULL;
}

static js_value_t *
bare_core_animation_layer_remove_from_superlayer(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    [(__bridge CALayer *) handle removeFromSuperlayer];
  }

  return NULL;
}

static js_value_t *
bare_core_animation_layer_set_needs_display(js_env_t *env, js_callback_info_t *info) {
  int err;

  size_t argc = 1;
  js_value_t *argv[1];

  bare_foundation_registry_t *registry;
  err = js_get_callback_info(env, info, &argc, argv, NULL, (void **) &registry);
  assert(err == 0);

  assert(argc == 1);

  void *handle;
  if (bare_foundation_read_tag(env, registry, argv[0], "handle", &handle) < 0) return NULL;

  @autoreleasepool {
    [(__bridge CALayer *) handle setNeedsDisplay];
  }

  return NULL;
}
