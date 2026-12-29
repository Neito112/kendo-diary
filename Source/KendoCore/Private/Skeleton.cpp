#include "kendo/Fighter.h"

namespace kendo {

// Gốc thân: nằm giữa điểm đứng và khoảng giữa hai chân, nên chân bước tới đâu thân theo tới đó.
V3 BodyOrigin(const Fighter& f) {
  const V3 mid = (f.footL + f.footR) * 0.5f;
  return LerpV(f.pos, V3{mid.x, 0.0f, mid.z}, 0.35f);
}

static V3 ToWorld(const Fighter& f, V3 local) {
  return BodyOrigin(f) + Right(f.yaw) * local.x + V3{0.0f, local.y, 0.0f} + Forward(f.yaw) * local.z;
}

// Hai đoạn xương từ gốc a tới ngọn b, khuỷu nghiêng về phía pole.
static V3 Elbow(V3 a, V3 b, float l1, float l2, V3 pole) {
  V3 d = b - a;
  const float dist = ClampF(Len(d), 0.05f, l1 + l2 - 0.001f);
  d = Norm(d);
  const float along = (l1 * l1 - l2 * l2 + dist * dist) / (2.0f * dist);
  const float up = Sqrt(MaxF(0.0f, l1 * l1 - along * along));
  const V3 side = Norm(pole - d * Dot(pole, d));
  return a + d * along + side * up;
}

// Bàn chân quay quanh mũi: góc nhấc gót tính bằng radian. Trả về cổ chân.
static constexpr float kAnkleUp = 0.085f;
static constexpr float kToeAt = 0.19f;
static constexpr float kThigh = 0.43f, kShin = 0.42f;

static V3 Ankle(V3 foot, V3 fwd, float heel, float lift) {
  const float c = Cos(heel), s = Sin(heel);
  return foot + fwd * (kToeAt - kToeAt * c + kAnkleUp * s) + V3{0.0f, kToeAt * s + kAnkleUp * c + lift, 0.0f};
}

// Hông cao nhất mà chân này còn với tới đất.
static float HipLimit(V3 hip, V3 ankle) {
  const float dx = hip.x - ankle.x, dz = hip.z - ankle.z;
  const float l = (kThigh + kShin) * 0.992f;
  return ankle.y + Sqrt(MaxF(0.04f, l * l - dx * dx - dz * dz));
}

// Chân ở phía sau thì gót nhấc dần cho tới khi chân duỗi vừa đủ, như lúc đạp chân trái.
static float HeelFor(V3 hip, V3 foot, V3 fwd, float lift, float base) {
  const float behind = ClampF(-Dot(foot - hip, fwd) / 0.20f, 0.0f, 1.0f);
  float lo = base, hi = base + (0.95f - base) * behind;
  if (HipLimit(hip, Ankle(foot, fwd, lo, lift)) >= hip.y) return lo;
  for (int k = 0; k < 9; ++k) {
    const float m = 0.5f * (lo + hi);
    if (HipLimit(hip, Ankle(foot, fwd, m, lift)) >= hip.y) hi = m; else lo = m;
  }
  return hi;
}

void SolveSkeleton(const Fighter& f, V3 out[kJointCount]) {
  const V3 fwd = Forward(f.yaw);
  const V3 rgt = Right(f.yaw);
  const V3 up{0.0f, 1.0f, 0.0f};
  V3 pelvis = BodyOrigin(f);
  pelvis.y = kHipHeight + 0.004f * Sin(f.breath);

  // Chân: gót trái luôn hơi nhấc, chân phải đặt cả bàn. Bước dài thì hông hạ vừa đủ cho chân với tới.
  V3 hipL = pelvis - rgt * 0.095f - up * 0.02f;
  V3 hipR = pelvis + rgt * 0.095f - up * 0.02f;
  float heelL = 0.0f, heelR = 0.0f, drop = 0.0f;
  V3 anL, anR;
  for (int pass = 0; pass < 2; ++pass) {  // lượt hai: hông đã hạ thì gót sau hạ theo cho chân duỗi
    heelL = HeelFor(hipL, f.footL, fwd, f.footLiftL, 0.20f);
    heelR = HeelFor(hipR, f.footR, fwd, f.footLiftR, 0.02f);
    anL = Ankle(f.footL, fwd, heelL, f.footLiftL);
    anR = Ankle(f.footR, fwd, heelR, f.footLiftR);
    const float more = MaxF(0.0f, hipL.y - MinF(HipLimit(hipL, anL), HipLimit(hipR, anR)));
    drop += more;
    hipL.y -= more;
    hipR.y -= more;
  }
  pelvis.y -= drop;

  // Thân thẳng, chỉ hơi ngả khi đánh. Hai vai vuông với đối thủ.
  const float lean = f.pose.lean;
  const V3 chest = pelvis + up * (0.485f - 0.35f * lean * lean) + fwd * lean;
  const V3 neck = chest + up * 0.075f + fwd * (0.012f + lean * 0.15f);
  const V3 head = neck + up * 0.150f + fwd * 0.030f;

  // Tay cầm bám vào thân, nên hông hạ bao nhiêu thì kiếm hạ bấy nhiêu.
  const V3 butt = ToWorld(f, f.pose.butt) - up * drop;
  const float ce = Cos(f.pose.el), se = Sin(f.pose.el);
  const V3 flat = Forward(f.yaw + f.pose.az);
  const V3 dir = flat * ce + up * se;
  const V3 haL = butt + dir * 0.045f;  // ngón út trái trùm hết đầu chuôi
  const V3 haR = butt + dir * 0.240f;  // tay phải cách tsuba một chút
  const float raise = Smooth((f.pose.butt.y - 1.20f) / 0.45f);
  const float reach = ClampF((f.pose.butt.z - 0.24f) / 0.30f, 0.0f, 1.0f);
  const V3 shUp = up * (0.045f * raise - 0.015f);
  const V3 shR = chest + rgt * 0.180f + shUp + fwd * (0.030f + 0.060f * reach);
  const V3 shL = chest - rgt * 0.180f + shUp + fwd * (0.015f + 0.050f * reach);
  // Khuỷu thả tự nhiên khi thủ thế; khi giơ kiếm thì mở ra hai bên để nhìn qua giữa hai tay.
  const V3 low = up * -0.85f - fwd * 0.10f, high = up * -0.20f + fwd * 0.45f;
  const V3 pole = LerpV(low, high, raise);
  const float out1 = Lerp(0.42f, 0.95f, raise);
  out[jPelvis] = pelvis;
  out[jChest] = chest;
  out[jNeck] = neck;
  out[jHead] = head;
  out[jShL] = shL;
  out[jShR] = shR;
  out[jHaL] = haL;
  out[jHaR] = haR;
  out[jElL] = Elbow(shL, haL, 0.30f, 0.29f, pole - rgt * out1);
  out[jElR] = Elbow(shR, haR, 0.30f, 0.29f, pole + rgt * out1);

  out[jHipL] = hipL;
  out[jHipR] = hipR;
  out[jAnL] = anL;
  out[jAnR] = anR;
  out[jKnL] = Elbow(hipL, anL, kThigh, kShin, fwd - rgt * 0.10f);
  out[jKnR] = Elbow(hipR, anR, kThigh, kShin, fwd + rgt * 0.10f);
  const auto toe = [&](V3 ankle, float heel) {
    const float c = Cos(heel), s = Sin(heel);
    return ankle + fwd * (0.18f * c - 0.055f * s) - up * (0.18f * s + 0.055f * c);
  };
  out[jToL] = toe(anL, heelL);
  out[jToR] = toe(anR, heelR);

  out[jButt] = butt;
  out[jTsuba] = butt + dir * kTsubaAt;
  out[jTip] = butt + dir * kShinaiLen;
  const V3 sideAxis = Right(f.yaw + f.pose.az);
  const V3 down = Norm(Cross(dir, sideAxis)) * -1.0f;
  const V3 downOk = down.y > 0.0f && Abs(f.pose.el) < 1.3f ? down * -1.0f : down;
  out[jEdge] = Norm(downOk * Cos(f.pose.roll) + sideAxis * Sin(f.pose.roll));
  out[jFwd] = fwd;
}

V3 TargetPoint(const Fighter& victim, Line line) {
  V3 j[kJointCount];
  SolveSkeleton(victim, j);
  const V3 fwd = j[jFwd];
  const V3 rgt = Right(victim.yaw);
  const V3 up{0.0f, 1.0f, 0.0f};
  switch (line) {
    case Line::KoteMigi: return LerpV(j[jHaR], j[jElR], 0.30f) + up * 0.05f;
    case Line::KoteHidari: return LerpV(j[jHaL], j[jElL], 0.30f) + up * 0.05f;
    case Line::DouMigi: return LerpV(j[jPelvis], j[jChest], 0.42f) + rgt * 0.155f + fwd * 0.07f;
    case Line::DouHidari: return LerpV(j[jPelvis], j[jChest], 0.42f) - rgt * 0.155f + fwd * 0.07f;
    case Line::Tsuki: return j[jNeck] + fwd * 0.075f + up * 0.01f;
    default: return j[jHead] + fwd * 0.055f + up * 0.115f;
  }
}

}  // namespace kendo
