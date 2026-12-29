// Toán tối thiểu cho lõi trận đấu. Không phụ thuộc Unreal hay thư viện chuẩn C++,
// để cùng một mã chạy được trong Unreal, trong kiểm thử và trong trình duyệt.
#pragma once

#ifdef KENDO_FREESTANDING
extern "C" {
float kd_sinf(float);
float kd_cosf(float);
float kd_atan2f(float, float);
float kd_acosf(float);
}
namespace kendo {
inline float Sqrt(float v) { return __builtin_sqrtf(v); }
inline float Sin(float v) { return kd_sinf(v); }
inline float Cos(float v) { return kd_cosf(v); }
inline float Atan2(float y, float x) { return kd_atan2f(y, x); }
inline float Acos(float v) { return kd_acosf(v); }
inline float Floor(float v) { return __builtin_floorf(v); }
}
#else
#include <math.h>
namespace kendo {
inline float Sqrt(float v) { return ::sqrtf(v); }
inline float Sin(float v) { return ::sinf(v); }
inline float Cos(float v) { return ::cosf(v); }
inline float Atan2(float y, float x) { return ::atan2f(y, x); }
inline float Acos(float v) { return ::acosf(v); }
inline float Floor(float v) { return ::floorf(v); }
}
#endif

namespace kendo {

constexpr float kPi = 3.14159265358979f;
constexpr float kDeg = kPi / 180.0f;

inline float Abs(float v) { return v < 0.0f ? -v : v; }
inline float MinF(float a, float b) { return a < b ? a : b; }
inline float MaxF(float a, float b) { return a > b ? a : b; }
inline float ClampF(float v, float lo, float hi) { return v < lo ? lo : (v > hi ? hi : v); }
inline float Lerp(float a, float b, float t) { return a + (b - a) * t; }
inline float Smooth(float t) { t = ClampF(t, 0.0f, 1.0f); return t * t * (3.0f - 2.0f * t); }
inline float WrapAngle(float a) { return a - 2.0f * kPi * Floor((a + kPi) / (2.0f * kPi)); }
inline float Approach(float cur, float goal, float step) {
  if (cur < goal) return MinF(cur + step, goal);
  return MaxF(cur - step, goal);
}

struct V2 {
  float x = 0.0f, y = 0.0f;
};
inline V2 operator+(V2 a, V2 b) { return {a.x + b.x, a.y + b.y}; }
inline V2 operator-(V2 a, V2 b) { return {a.x - b.x, a.y - b.y}; }
inline V2 operator*(V2 a, float s) { return {a.x * s, a.y * s}; }
inline float Dot(V2 a, V2 b) { return a.x * b.x + a.y * b.y; }
inline float Len(V2 a) { return Sqrt(Dot(a, a)); }

// Hệ trục: x sang phải, y lên trên, z về phía người xem (tay phải), đơn vị mét.
struct V3 {
  float x = 0.0f, y = 0.0f, z = 0.0f;
};
inline V3 operator+(V3 a, V3 b) { return {a.x + b.x, a.y + b.y, a.z + b.z}; }
inline V3 operator-(V3 a, V3 b) { return {a.x - b.x, a.y - b.y, a.z - b.z}; }
inline V3 operator*(V3 a, float s) { return {a.x * s, a.y * s, a.z * s}; }
inline float Dot(V3 a, V3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
inline V3 Cross(V3 a, V3 b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }
inline float Len(V3 a) { return Sqrt(Dot(a, a)); }
inline V3 Norm(V3 a) {
  const float l = Len(a);
  return l > 1e-6f ? a * (1.0f / l) : V3{0.0f, 0.0f, -1.0f};
}
inline V3 LerpV(V3 a, V3 b, float t) { return a + (b - a) * t; }
inline float DistXZ(V3 a, V3 b) { return Sqrt((a.x - b.x) * (a.x - b.x) + (a.z - b.z) * (a.z - b.z)); }

// Góc quay thân: 0 nhìn về -z. Dương là quay sang phải.
inline V3 Forward(float yaw) { return {Sin(yaw), 0.0f, -Cos(yaw)}; }
inline V3 Right(float yaw) { return {Cos(yaw), 0.0f, Sin(yaw)}; }
inline float Bearing(V3 from, V3 to) { return Atan2(to.x - from.x, -(to.z - from.z)); }

struct Rng {
  unsigned int s = 0x9E3779B9u;
  float Next() {
    s ^= s << 13;
    s ^= s >> 17;
    s ^= s << 5;
    return static_cast<float>(s & 0xFFFFFFu) / 16777216.0f;
  }
  float Range(float a, float b) { return a + (b - a) * Next(); }
  float Bell() { return (Next() + Next() + Next() + Next() - 2.0f) * 1.73f; }
};

}  // namespace kendo
