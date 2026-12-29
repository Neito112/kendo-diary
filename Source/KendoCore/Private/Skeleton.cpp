#include "kendo/Fighter.h"

namespace kendo {

static V3 ToWorld(const Fighter& f, V3 local) {
  return f.pos + Right(f.yaw) * local.x + V3{0.0f, local.y, 0.0f} + Forward(f.yaw) * local.z;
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

void SolveSkeleton(const Fighter& f, V3 out[kJointCount]) {
  const V3 fwd = Forward(f.yaw);
  const V3 rgt = Right(f.yaw);
  const V3 up{0.0f, 1.0f, 0.0f};
  const float spread = DistXZ(f.footL, f.footR);
  const float hip = 0.925f - 0.10f * ClampF(spread - 0.40f, 0.0f, 0.9f) + 0.004f * Sin(f.breath);
  const V3 mid = (f.footL + f.footR) * 0.5f;
  V3 pelvis = LerpV(f.pos, V3{mid.x, 0.0f, mid.z}, 0.35f);
  pelvis.y = hip;
  const float lean = f.pose.lean;
  const V3 chest = pelvis + up * (0.485f - 0.35f * lean * lean) + fwd * lean;
  const V3 neck = chest + up * 0.075f + fwd * (0.012f + lean * 0.15f);
  const V3 head = neck + up * 0.150f + fwd * 0.030f;
  const float twist = ClampF(f.pose.butt.z - 0.24f, 0.0f, 0.3f) * 0.22f;
  const V3 shR = chest + rgt * 0.180f - up * 0.015f + fwd * (0.035f + twist);
  const V3 shL = chest - rgt * 0.180f - up * 0.015f + fwd * (0.010f + twist * 0.7f);

  const V3 butt = ToWorld(f, f.pose.butt);
  const float ce = Cos(f.pose.el), se = Sin(f.pose.el);
  const V3 flat = Forward(f.yaw + f.pose.az);
  const V3 dir = flat * ce + up * se;
  const V3 haL = butt + dir * 0.045f;
  const V3 haR = butt + dir * 0.240f;
  const V3 poleL = rgt * -0.55f - up * 0.8f - fwd * 0.15f;
  const V3 poleR = rgt * 0.55f - up * 0.8f - fwd * 0.15f;
  out[jPelvis] = pelvis;
  out[jChest] = chest;
  out[jNeck] = neck;
  out[jHead] = head;
  out[jShL] = shL;
  out[jShR] = shR;
  out[jHaL] = haL;
  out[jHaR] = haR;
  out[jElL] = Elbow(shL, haL, 0.30f, 0.29f, poleL);
  out[jElR] = Elbow(shR, haR, 0.30f, 0.29f, poleR);

  const V3 hipL = pelvis - rgt * 0.095f - up * 0.02f;
  const V3 hipR = pelvis + rgt * 0.095f - up * 0.02f;
  const V3 anL = f.footL + up * (0.125f + f.footLiftL);  // gót trái nhấc
  const V3 anR = f.footR + up * (0.085f + f.footLiftR);
  out[jHipL] = hipL;
  out[jHipR] = hipR;
  out[jAnL] = anL;
  out[jAnR] = anR;
  out[jKnL] = Elbow(hipL, anL, 0.43f, 0.42f, fwd);
  out[jKnR] = Elbow(hipR, anR, 0.43f, 0.42f, fwd);
  out[jToL] = f.footL + fwd * 0.17f + up * (0.03f + f.footLiftL);
  out[jToR] = f.footR + fwd * 0.18f + up * (0.03f + f.footLiftR * 1.15f);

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
