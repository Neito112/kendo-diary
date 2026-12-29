#include "kendo/Match.h"

namespace kendo {

namespace {

constexpr float kStartGap = 2.80f;
constexpr float kMinGap = 0.62f;
constexpr float kFumiLead = 0.34f;     // chân bắt đầu dậm trước lúc chạm
constexpr float kZanshinCheck = 0.50f; // phải giữ zanshin tới mốc này
constexpr float kStepTime = 0.24f;

// Vị trí tsuba lúc chạm, theo thân người đánh.
struct Reach {
  float x, y, z;
  float ideal;  // cự ly hai thân lúc chạm đẹp nhất
  float width;  // nửa bề rộng vùng trúng
};
Reach ReachFor(Line line) {
  switch (line) {
    case Line::KoteMigi:
    case Line::KoteHidari: return {0.0f, 1.14f, 0.62f, 1.78f, 0.14f};
    case Line::DouMigi: return {0.10f, 1.16f, 0.56f, 1.32f, 0.21f};
    case Line::DouHidari: return {-0.10f, 1.16f, 0.56f, 1.32f, 0.21f};
    case Line::Tsuki: return {0.0f, 1.25f, 0.70f, 1.62f, 0.10f};
    default: return {0.0f, 1.42f, 0.70f, 1.48f, 0.18f};
  }
}

V3 Local(const Fighter& f, float x, float y, float z) {
  return f.pos + Right(f.yaw) * x + V3{0.0f, y, 0.0f} + Forward(f.yaw) * z;
}

PoseParam Mix(const PoseParam& a, const PoseParam& b, float t) {
  PoseParam r;
  r.butt = LerpV(a.butt, b.butt, t);
  r.el = Lerp(a.el, b.el, t);
  r.az = Lerp(a.az, b.az, t);
  r.lean = Lerp(a.lean, b.lean, t);
  r.roll = Lerp(a.roll, b.roll, t);
  return r;
}

// Thế kiếm đúng lúc chạm: tsuba ở tầm với, mũi kiếm chỉ vào chỗ mà người đánh NGHĨ là đích.
PoseParam ContactPose(const Fighter& me, const Fighter& opp) {
  const Line line = me.strike.line;
  const Reach r = ReachFor(line);
  const V3 tsuba = Local(me, r.x, r.y, r.z);
  const V3 v = TargetPoint(opp, line) - tsuba;
  const float flat = MaxF(0.15f, Sqrt(v.x * v.x + v.z * v.z));
  const float err = WrapAngle(Bearing(me.pos, opp.pos) - me.swordYaw);
  PoseParam p;
  p.el = ClampF(Atan2(v.y, flat), -0.5f, 0.9f);
  p.az = ClampF(WrapAngle(Atan2(v.x, -v.z) - me.yaw - err), -1.2f, 1.2f);
  p.butt = V3{r.x - Sin(p.az) * Cos(p.el) * kTsubaAt, r.y - Sin(p.el) * kTsubaAt, r.z - Cos(p.az) * Cos(p.el) * kTsubaAt};
  p.lean = line == Line::Men || line == Line::Tsuki ? 0.10f : 0.07f;
  p.roll = line == Line::DouMigi ? 1.1f : (line == Line::DouHidari ? -1.1f : 0.0f);
  return p;
}

PoseParam RaisePose(Line line) {
  PoseParam p;
  p.lean = 0.02f;
  switch (line) {
    case Line::KoteMigi:
    case Line::KoteHidari:
      p.butt = {0.0f, 1.27f, 0.27f};
      p.el = 86.0f * kDeg;
      p.az = line == Line::KoteMigi ? 0.10f : -0.10f;
      break;
    case Line::DouMigi:
      p.butt = {-0.02f, 1.46f, 0.24f};
      p.el = 108.0f * kDeg;
      p.az = 0.15f;
      break;
    case Line::DouHidari:
      p.butt = {0.02f, 1.46f, 0.24f};
      p.el = 108.0f * kDeg;
      p.az = -0.15f;
      break;
    case Line::Tsuki:
      p.butt = {0.0f, 0.97f, 0.19f};
      p.el = 14.0f * kDeg;
      break;
    default:
      p.butt = {0.0f, 1.50f, 0.22f};
      p.el = 128.0f * kDeg;
      break;
  }
  return p;
}

PoseParam GuardPose(Line line) {
  PoseParam p;
  p.lean = 0.0f;
  switch (line) {
    case Line::Men:
      p.butt = {-0.15f, 1.40f, 0.34f};
      p.el = 38.0f * kDeg;
      p.az = 58.0f * kDeg;
      break;
    case Line::KoteMigi:
      p.butt = {-0.10f, 1.03f, 0.36f};
      p.el = 52.0f * kDeg;
      p.az = 42.0f * kDeg;
      break;
    case Line::KoteHidari:
      p.butt = {0.10f, 1.03f, 0.36f};
      p.el = 52.0f * kDeg;
      p.az = -42.0f * kDeg;
      break;
    case Line::DouMigi:
      p.butt = {-0.02f, 1.30f, 0.32f};
      p.el = -32.0f * kDeg;
      p.az = 38.0f * kDeg;
      break;
    case Line::DouHidari:
      p.butt = {0.02f, 1.30f, 0.32f};
      p.el = -32.0f * kDeg;
      p.az = -38.0f * kDeg;
      break;
    default:
      p.butt = {-0.12f, 0.98f, 0.30f};
      p.el = 34.0f * kDeg;
      p.az = 16.0f * kDeg;
      break;
  }
  return p;
}

float StaminaScale(const Fighter& f, const Tuning& t) { return Lerp(t.slowMin, 1.0f, f.sta / 100.0f); }

Move KeyMove(int k) {
  constexpr Move kMoves[4] = {Move::Fwd, Move::Left, Move::Back, Move::Right};
  return kMoves[k];
}
unsigned int MoveKey(Move m) {
  switch (m) {
    case Move::Fwd: return kW;
    case Move::Left: return kA;
    case Move::Back: return kS;
    case Move::Right: return kD;
    default: return 0u;
  }
}
Move Opposite(Move m) {
  switch (m) {
    case Move::Fwd: return Move::Back;
    case Move::Back: return Move::Fwd;
    case Move::Left: return Move::Right;
    case Move::Right: return Move::Left;
    default: return Move::None;
  }
}

}  // namespace

void Match::Push(Ev type, int who, int a, int b) {
  if (evCount_ == kMaxEvents) {
    evHead_ = (evHead_ + 1) % kMaxEvents;
    --evCount_;
  }
  events_[(evHead_ + evCount_) % kMaxEvents] = {type, who, a, b};
  ++evCount_;
}

bool Match::PollEvent(Event& out) {
  if (evCount_ == 0) return false;
  out = events_[evHead_];
  evHead_ = (evHead_ + 1) % kMaxEvents;
  --evCount_;
  return true;
}

void Match::Reset(bool practiceMode) {
  practice = practiceMode;
  const float early[2] = {f[0].footEarly, f[1].footEarly};
  const Stance st[2] = {f[0].stance, f[1].stance};
  for (int i = 0; i < 2; ++i) {
    f[i] = Fighter();
    f[i].footEarly = early[i];
    f[i].stance = st[i];
    last[i] = JudgeReport();
  }
  evHead_ = evCount_ = 0;
  clock = tune.matchSeconds;
  winner = -1;
  Place();
  phase = Phase::Ready;
  phaseT = 0.0f;
}

void Match::Place() {
  for (int i = 0; i < 2; ++i) {
    Fighter& me = f[i];
    Fighter n;
    n.ippon = me.ippon;
    n.hansoku = me.hansoku;
    n.footEarly = me.footEarly;
    n.stance = me.stance;
    me = n;
    me.pos = {0.0f, 0.0f, i == 0 ? kStartGap * 0.5f : -kStartGap * 0.5f};
    me.yaw = me.swordYaw = i == 0 ? 0.0f : kPi;
    me.breath = static_cast<float>(i) * 1.7f;
    const V3 fw = Forward(me.yaw), rg = Right(me.yaw);
    me.footR = me.pos + rg * 0.09f + fw * 0.16f;
    me.footL = me.pos - rg * 0.09f - fw * 0.22f;
  }
}

void Match::SetAct(int i, Act act) {
  Fighter& me = f[i];
  me.act = act;
  me.actT = 0.0f;
  me.poseFrom = me.pose;
}

V3 Match::MoveVector(const Fighter& me, Move m) const {
  const V3 fw = Forward(me.yaw), rg = Right(me.yaw);
  switch (m) {
    case Move::Fwd: return fw;
    case Move::Back: return fw * -1.0f;
    case Move::Left: return rg * -1.0f;
    case Move::Right: return rg;
    default: return {};
  }
}

Move Match::HeldMove(int i, const Input& in) const {
  const Fighter& me = f[i];
  const unsigned int down = in.held | in.pressed;
  if (me.lastMove != Move::None && (down & MoveKey(me.lastMove)) != 0u) return me.lastMove;
  for (int k = 0; k < 4; ++k) {
    if ((down & (1u << k)) != 0u) return KeyMove(k);
  }
  return me.lastMoveAge < 0.12f ? me.lastMove : Move::None;
}

void Match::StartStep(int i, StepKind kind, V3 delta, float dur, float rest) {
  Fighter& me = f[i];
  me.step = Step();
  me.step.kind = kind;
  me.step.delta = delta;
  me.step.dur = dur;
  me.step.rest = rest;
  me.footFromL = me.footL;
  me.footFromR = me.footR;
  const float fw = Dot(delta, Forward(me.yaw));
  const float rg = Dot(delta, Right(me.yaw));
  me.leadRight = kind == StepKind::Fumikomi || (Abs(rg) > Abs(fw) ? rg > 0.0f : fw >= 0.0f);
}

void Match::HandleFeet(int i, const Input& in) {
  Fighter& me = f[i];
  for (int k = 0; k < 4; ++k) me.tapAge[k] += kDt;
  me.sinceDeepBack += kDt;
  me.sinceDodge += kDt;
  me.lastMoveAge += kDt;

  const unsigned int down = in.held | in.pressed;
  const bool canWalk = me.act == Act::Kamae || me.act == Act::Seme || me.act == Act::Guard || me.act == Act::Recover;

  for (int k = 0; k < 4; ++k) {
    if ((in.pressed & (1u << k)) == 0u) continue;
    const Move m = KeyMove(k);
    const bool twice = me.lastMove == m && me.tapAge[k] <= tune.tDoubleTap;
    me.tapAge[k] = 0.0f;
    // Đúp S rồi W ngay: lao lên. Trễ hơn thì W chỉ là bước nhỏ.
    if (m == Move::Fwd && canWalk && me.sinceDeepBack <= tune.tLungeAfterBack) {
      me.lungeQueued = true;
    }
    me.lastMove = m;
    if (!twice || !canWalk) continue;
    me.tapAge[k] = 9.0f;  // ba lần ấn không thành hai lần đúp
    if (m == Move::Left || m == Move::Right) {
      const V3 d = MoveVector(me, m) * tune.hiraki;
      StartStep(i, StepKind::Hiraki, d, 0.26f, 0.14f);
      me.sinceDodge = 0.0f;
      f[1 - i].lost = tune.tLost;
      Push(Ev::Dodge, i, static_cast<int>(m));
    } else if (m == Move::Back) {
      StartStep(i, StepKind::DeepBack, MoveVector(me, m) * tune.deepBack, 0.34f, 0.12f);
      me.sinceDeepBack = 0.0f;
      Push(Ev::Dodge, i, static_cast<int>(m));
    }
  }
  if (me.lastMove != Move::None && (down & MoveKey(me.lastMove)) != 0u) me.lastMoveAge = 0.0f;

  if (me.lungeQueued && canWalk && me.step.kind != StepKind::Hiraki &&
      (me.step.kind != StepKind::DeepBack || me.step.t >= me.step.dur * 0.85f)) {
    me.lungeQueued = false;
    StartStep(i, StepKind::Lunge, Forward(me.yaw) * tune.lunge, 0.30f, 0.10f);
    Push(Ev::Dodge, i, static_cast<int>(Move::Fwd));
  }

  // Ấn hay giữ đều chỉ đi từng bước nhỏ.
  if (me.step.kind == StepKind::None && canWalk) {
    V3 dir;
    for (int k = 0; k < 4; ++k) {
      if ((down & (1u << k)) != 0u) dir = dir + MoveVector(me, KeyMove(k));
    }
    if (Len(dir) > 0.1f) {
      const float scale = me.act == Act::Seme ? 0.85f : 1.0f;
      StartStep(i, StepKind::Small, Norm(dir) * (tune.smallStep * scale), kStepTime, 0.08f);
      Push(Ev::StepSmall, i);
    }
  }
}

void Match::StartStrike(int i, Line line, V2 dir, Move move) {
  Fighter& me = f[i];
  const Step& st = me.step;
  const float late = st.kind == StepKind::Hiraki || st.kind == StepKind::DeepBack ? MaxF(0.0f, st.dur - st.t) * 0.5f : 0.0f;
  me.strike = StrikeInfo();
  StrikeInfo& s = me.strike;
  s.line = line;
  s.dir = dir;
  s.move = move;
  s.fromLunge = st.kind == StepKind::Lunge;
  switch (line) {
    case Line::Men: s.contact = tune.tMen; break;
    case Line::KoteMigi:
    case Line::KoteHidari: s.contact = tune.tKote; break;
    case Line::Tsuki: s.contact = tune.tTsuki; break;
    default: s.contact = tune.tDou; break;
  }
  s.footOff = 0.03f + late - me.footEarly * rng_.Next();
  if (me.exhausted) {
    s.contact += tune.tExhaust;
    s.footOff += 0.09f;
  }
  me.sta = MaxF(0.0f, me.sta - tune.costStrike);
  SetAct(i, Act::Strike);
  Push(Ev::Strike, i, static_cast<int>(line), static_cast<int>(move));
}

void Match::StartCounter(int i, bool right) {
  Fighter& me = f[i];
  const int idx = CounterIndex(me.guard, right);
  const CounterDef& c = CounterFor(me.guard, right);
  me.strike = StrikeInfo();
  me.strike.line = c.line;
  me.strike.move = c.side;
  me.strike.counter = true;
  me.strike.technique = idx + 1;
  me.strike.contact = tune.tCounter;
  me.sinceDodge = 9.0f;
  SetAct(i, Act::Strike);
  Push(Ev::CounterGo, i, idx, static_cast<int>(c.line));
}

void Match::StartGuard(int i, Line line) {
  Fighter& me = f[i];
  me.guard = line;
  me.guardRise = tune.tGuardRise * (1.0f + tune.guardSlow * (1.0f - me.sta / 100.0f));
  me.rmbArmed = false;
  me.guardAge = 0.0f;
  SetAct(i, Act::Guard);
  Push(Ev::GuardUp, i, static_cast<int>(line));
}

void Match::HandleMouse(int i, const Input& in) {
  Fighter& me = f[i];
  Fighter& op = f[1 - i];
  const float R = tune.ringRadius;
  const V2 d{in.dx * tune.mouseGain, in.dy * tune.mouseGain};
  const bool lmb = ((in.held | in.pressed) & kLmb) != 0u;
  const bool rmb = ((in.held | in.pressed) & kRmb) != 0u;
  const bool swap = tune.swapDou > 0.5f;

  me.lmbAge = (in.pressed & kLmb) != 0u ? 0.0f : me.lmbAge + kDt;
  me.lockFlash = MaxF(0.0f, me.lockFlash - kDt);
  me.haraiCool = MaxF(0.0f, me.haraiCool - kDt);

  // Vào seme: ấn chuột trái. Ấn sớm một chút khi đang về thế vẫn nhận.
  if (me.act == Act::Kamae && lmb && me.lmbAge < 0.20f) {
    me.ring = {};
    me.sweepN = 0;
    me.mouseIdle = 0.0f;
    me.lmbAge = 9.0f;
    SetAct(i, Act::Seme);
    Push(Ev::SemeOn, i);
  }

  if (me.act == Act::Seme) {
    if (!lmb) {
      me.ring = {};
      SetAct(i, Act::Kamae);
    } else {
      // Giữ càng lâu mũi kiếm càng chậm, nên phải kéo dài tay hơn mới ra khỏi vòng.
      me.ring = me.ring + d * StaminaScale(me, tune);
      me.mouseIdle = Len(d) > 0.0004f ? 0.0f : me.mouseIdle + kDt;
      if (me.mouseIdle > 0.12f) me.ring = me.ring * (1.0f - 3.0f * kDt);

      // Harai: quét ngang nhanh từ mép này sang mép kia mà không ra khỏi vòng.
      constexpr int kSweep = 14;
      me.sweepX[me.sweepN % kSweep] = me.ring.x;
      ++me.sweepN;
      if (me.sweepN >= kSweep && me.haraiCool <= 0.0f && Len(me.ring) < R && Distance() < 2.95f &&
          (op.act == Act::Kamae || op.act == Act::Seme)) {
        float lo = me.sweepX[0], hi = me.sweepX[0];
        for (int k = 1; k < kSweep; ++k) {
          lo = MinF(lo, me.sweepX[k]);
          hi = MaxF(hi, me.sweepX[k]);
        }
        if (hi - lo > 1.15f * R) {
          const float sgn = me.ring.x > 0.0f ? 1.0f : -1.0f;
          op.lost = 0.28f;
          op.swordYaw += -sgn * 15.0f * kDeg;
          me.sta = MaxF(0.0f, me.sta - 8.0f);
          me.haraiCool = 0.6f;
          Push(Ev::Harai, i);
        }
      }

      if (Len(me.ring) >= R) {
        StartStrike(i, LineFromDrag(me.ring, WideKote(i), swap), me.ring * (1.0f / Len(me.ring)), HeldMove(i, in));
      }
    }
  } else if (me.act == Act::Strike) {
    StrikeInfo& s = me.strike;
    s.settle += kDt;
    if (lmb && !s.counter && !s.resolved && me.actT < tune.tChange && s.settle >= 0.09f) {
      s.anchor = s.anchor + d;
      if (Len(s.anchor) >= 0.9f * R) {
        const V2 u = s.anchor * (1.0f / Len(s.anchor));
        s.anchor = {};
        if (Dot(u, s.dir) < -0.5f) {
          // Kéo ngược vào vòng: đòn giả.
          me.sta = MaxF(0.0f, me.sta - tune.costFeint);
          me.ring = {};
          me.sweepN = 0;
          SetAct(i, Act::Seme);
          Push(Ev::Feint, i);
          return;
        }
        const Line nl = LineFromDrag(u, WideKote(i), swap);
        if (nl != s.line) {
          float full = tune.tDou;
          if (nl == Line::Men) full = tune.tMen;
          if (nl == Line::KoteMigi || nl == Line::KoteHidari) full = tune.tKote;
          if (nl == Line::Tsuki) full = tune.tTsuki;
          if (me.exhausted) full += tune.tExhaust;
          s.line = nl;
          s.dir = u;
          s.contact = MaxF(full, me.actT + tune.tAfterChange);
          s.t0 = me.actT;
          s.settle = 0.0f;
          ++s.changes;
          me.poseFrom = me.pose;
          me.sta = MaxF(0.0f, me.sta - tune.costFeint);
          Push(Ev::Change, i, static_cast<int>(nl));
        }
      }
    }
  } else if (me.act == Act::Choice) {
    me.choiceDrag += d.x;
    const bool q = (in.pressed & kQ) != 0u || me.choiceDrag <= -0.8f * R;
    const bool e = (in.pressed & kE) != 0u || me.choiceDrag >= 0.8f * R;
    if (q || e) StartCounter(i, !q);
  }

  // Chuột phải: mỗi lần ấn cho đúng một lần đỡ. Cạn thể lực thì khóa.
  if ((in.pressed & kRmb) != 0u) {
    if (me.exhausted) {
      me.lockFlash = 0.5f;
      Push(Ev::Locked, i);
    } else {
      me.rmbArmed = true;
      me.rmbT = 0.0f;
      me.rmbDrag = {};
    }
  }
  if (me.rmbArmed) {
    if (!rmb || me.exhausted) {
      me.rmbArmed = false;
    } else if (me.act == Act::Kamae || (me.act == Act::Recover && me.actT > 0.10f)) {
      me.rmbT += kDt;
      me.rmbDrag = me.rmbDrag + d;
      if (Len(me.rmbDrag) >= 0.55f * R) {
        StartGuard(i, LineFromDrag(me.rmbDrag, me.stance != Stance::Chudan, swap));
      } else if (me.rmbT > tune.tDragLimit) {
        me.rmbArmed = false;
      }
    }
  }
}

void Match::PlanFumikomi(int i) {
  Fighter& me = f[i];
  const Fighter& op = f[1 - i];
  StrikeInfo& s = me.strike;
  s.planned = true;
  const float want = ReachFor(s.line).ideal;
  // Đoán đối thủ còn đi thêm bao xa trong bước đang dở.
  V3 opEnd = op.pos;
  if (op.step.kind != StepKind::None && op.step.kind != StepKind::Small) opEnd = opEnd + op.step.delta * (1.0f - op.step.done) * 0.5f;
  V3 to = opEnd - me.pos;
  to.y = 0.0f;
  const V3 fw = Forward(me.swordYaw), rg = Right(me.swordYaw);
  const float gap = Dot(to, fw);
  V3 delta;
  if (s.counter) {
    const CounterDef& c = CounterFor(me.guard, ((s.technique - 1) & 1) != 0);
    const float side = c.side == Move::Left ? -c.lateral : (c.side == Move::Right ? c.lateral : 0.0f);
    delta = rg * side + fw * ClampF(gap - want + 0.05f, -0.75f, 0.70f);
  } else {
    switch (s.move) {
      case Move::Fwd: delta = fw * ClampF(gap - want, 0.10f, 1.30f); break;
      case Move::Back: delta = fw * -ClampF(want - gap, 0.15f, 0.85f); break;
      case Move::Left:
      case Move::Right: {
        const float side = s.move == Move::Left ? -0.55f : 0.55f;
        delta = rg * side + fw * ClampF(gap - want + 0.08f, 0.0f, 0.85f);
        break;
      }
      default: delta = fw * ClampF(gap - want, 0.0f, 0.42f); break;
    }
  }
  const float left = MaxF(0.08f, s.contact - me.actT);
  StartStep(i, StepKind::Fumikomi, delta, left, 0.0f);
}

void Match::ResolveContact(int i) {
  Fighter& me = f[i];
  Fighter& op = f[1 - i];
  StrikeInfo& s = me.strike;
  s.resolved = true;
  me.sinceContact = 0.0f;
  me.judged = false;
  me.zanshinBroken = false;
  me.zanshinMove = s.move;

  const Reach r = ReachFor(s.line);
  const V3 v = TargetPoint(op, s.line) - Local(me, r.x, r.y, r.z);
  s.aimErr = WrapAngle(Bearing(me.pos, op.pos) - me.swordYaw);
  s.bladeAt = Len(v) / kBladeLen;
  const bool wide = Abs(Sin(s.aimErr)) * DistXZ(me.pos, op.pos) > r.width || Abs(s.aimErr) > 1.2f;
  const bool tooFar = s.bladeAt > 1.045f;
  const bool behind = Abs(WrapAngle(Bearing(op.pos, me.pos) - op.yaw)) > 1.9f;

  if (wide || tooFar || behind) {
    s.result = Result::Whiff;
    s.flags = tooFar ? 0u : static_cast<unsigned int>(kBlade);
    Push(Ev::Whiff, i, static_cast<int>(s.line));
    SetAct(i, Act::Zanshin);
    Report(i);
    me.judged = true;
    return;
  }

  if (op.act == Act::Guard && op.guard == s.line) {
    const float g = op.actT - op.guardRise;
    if (g >= 0.0f && g <= tune.tGuardHold) {
      const bool perfect = g <= tune.tPerfect;
      s.result = perfect ? Result::Perfect : Result::Blocked;
      s.flags = kPlace | kBlade;
      SetAct(i, Act::Stun);
      me.stunDur = perfect ? 0.75f : 0.28f;
      me.judged = true;
      Report(i);
      if (perfect) {
        op.sta = MinF(100.0f, op.sta + tune.gainPerfect);
        op.choiceDrag = 0.0f;
        SetAct(1 - i, Act::Choice);
        Push(Ev::Perfect, 1 - i, static_cast<int>(op.guard));
      } else {
        op.sta = MaxF(0.0f, op.sta - tune.costGuard);
        SetAct(1 - i, Act::Recover);
        Push(Ev::Clash, 1 - i, static_cast<int>(op.guard));
      }
      return;
    }
    Push(Ev::GuardMiss, 1 - i, g < 0.0f ? 1 : 0);  // 1 là muộn, 0 là sớm
  } else if (op.guard == s.line && op.guardAge < s.contact) {
    Push(Ev::GuardMiss, 1 - i, 0);  // đỡ hụt: thế đỡ đã hạ trước khi kiếm tới
  }

  s.result = Result::Landed;
  s.flags = kPlace;
  const bool thrust = s.line == Line::Tsuki;
  if (s.bladeAt >= (thrust ? 0.90f : 0.62f)) s.flags |= kBlade;
  if (Abs(s.aimErr) < 5.0f * kDeg) s.flags |= kHasuji;
  if (s.footOff > -0.006f && s.footOff < 0.075f) s.flags |= kKiKenTai;

  JudgeReport& rep = last[i];
  rep.special = 0;
  if (op.act == Act::Strike && !op.strike.resolved) {
    rep.special = 1;
  } else if (op.step.kind == StepKind::DeepBack || (op.step.kind == StepKind::Small && Dot(op.step.delta, Forward(op.yaw)) < -0.1f)) {
    rep.special = 2;
  } else if (me.sinceDodge < 1.0f && op.strike.result == Result::Whiff && op.sinceContact < 1.0f) {
    rep.special = 3;
  } else if (s.move == Move::Back) {
    rep.special = 4;
  }

  Push(Ev::Hit, i, static_cast<int>(s.line), static_cast<int>(s.flags));
  SetAct(i, Act::Zanshin);

  // Người bị đánh trúng chắc thì khựng. Nếu kiếm họ sắp chạm thì vẫn chạm: hai bên cùng trúng.
  if ((s.flags & (kBlade | kHasuji)) == static_cast<unsigned int>(kBlade | kHasuji)) {
    const bool almost = op.act == Act::Strike && !op.strike.resolved && op.strike.contact - op.actT < 0.045f;
    if (!almost && op.act != Act::Zanshin) {
      SetAct(1 - i, Act::Stun);
      op.stunDur = 0.35f;
      op.rmbArmed = false;
    }
  }
}

void Match::Report(int i) {
  const Fighter& me = f[i];
  JudgeReport& rep = last[i];
  rep.valid = true;
  rep.who = i;
  rep.line = me.strike.line;
  rep.technique = me.strike.technique;
  rep.flags = me.strike.flags;
  rep.result = me.strike.result;
  rep.bladeAt = me.strike.bladeAt;
  rep.footOff = me.strike.footOff;
  rep.age = 0.0f;
  Push(Ev::Judge, i, static_cast<int>(rep.flags), static_cast<int>(rep.result));
}

void Match::Judge(int i) {
  Fighter& me = f[i];
  Fighter& op = f[1 - i];
  me.judged = true;
  if (!me.zanshinBroken) me.strike.flags |= kZanshin;
  constexpr unsigned int kFour = kPlace | kBlade | kHasuji | kKiKenTai;
  const bool good = (me.strike.flags & kFour) == kFour;
  const bool both = good && op.strike.result == Result::Landed && (op.strike.flags & kFour) == kFour &&
                    Abs(op.sinceContact - me.sinceContact) < 0.05f;
  if (both) {
    me.strike.flags |= kAiuchi;
    op.strike.flags |= kAiuchi;
    op.judged = true;
    if (!op.zanshinBroken) op.strike.flags |= kZanshin;
    Report(1 - i);
  }
  Report(i);
  if (!both && (me.strike.flags & kAllFive) == kAllFive) GiveIppon(i);
}

void Match::GiveIppon(int i) {
  Fighter& me = f[i];
  ++me.ippon;
  Push(Ev::Ippon, i, static_cast<int>(me.strike.line), me.strike.technique);
  if (practice) return;
  if (me.ippon >= 2 || phase == Phase::Encho) {
    EndMatch(i);
    return;
  }
  phase = Phase::Yame;
  phaseT = 0.0f;
  Push(Ev::Yame, i);
}

void Match::EndMatch(int who) {
  winner = who;
  phase = Phase::Over;
  phaseT = 0.0f;
  Push(Ev::Over, who);
}

void Match::UpdateAct(int i, const Input& in) {
  Fighter& me = f[i];
  me.actT += kDt;
  me.sinceContact += kDt;
  me.guardAge += kDt;
  switch (me.act) {
    case Act::Strike: {
      StrikeInfo& s = me.strike;
      if (!s.planned && !s.counter) {
        const Move held = HeldMove(i, in);
        if (held != Move::None) s.move = held;
      }
      if (!s.planned && s.contact - me.actT <= kFumiLead) PlanFumikomi(i);
      if (!s.resolved && !s.stamped && me.actT >= s.contact + s.footOff) {
        s.stamped = true;
        Push(Ev::Stamp, i);
      }
      break;
    }
    case Act::Zanshin: {
      StrikeInfo& s = me.strike;
      if (!s.stamped && me.sinceContact >= s.footOff) {
        s.stamped = true;
        Push(Ev::Stamp, i);
      }
      if (me.step.kind == StepKind::None && me.actT < 0.10f) {
        // Thân đi tiếp theo đúng hướng đã bấm.
        const V3 fw = Forward(me.swordYaw), rg = Right(me.swordYaw);
        V3 go = fw * 0.12f;
        float dur = 0.35f;
        if (me.zanshinMove == Move::Fwd) go = fw * 3.30f + rg * 0.62f, dur = 0.95f;
        if (me.zanshinMove == Move::Left) go = rg * -0.70f + fw * 0.45f, dur = 0.50f;
        if (me.zanshinMove == Move::Right) go = rg * 0.70f + fw * 0.45f, dur = 0.50f;
        if (me.zanshinMove == Move::Back) go = fw * -0.95f, dur = 0.50f;
        StartStep(i, StepKind::Fumikomi, go, dur, 0.0f);
      }
      if (me.sinceContact < kZanshinCheck) {
        const Move opp = Opposite(me.zanshinMove);
        const bool turnBack = opp != Move::None && (in.pressed & MoveKey(opp)) != 0u;
        if ((in.pressed & (kLmb | kRmb)) != 0u || turnBack) me.zanshinBroken = true;
      }
      if (!me.judged && me.sinceContact >= kZanshinCheck) Judge(i);
      if (me.act == Act::Zanshin && me.actT >= (me.zanshinMove == Move::Fwd ? 1.05f : 0.85f)) SetAct(i, Act::Kamae);
      break;
    }
    case Act::Guard:
      if (me.actT > me.guardRise + tune.tGuardHold) SetAct(i, Act::Recover);
      break;
    case Act::Recover:
      if (me.actT > 0.20f) SetAct(i, Act::Kamae);
      break;
    case Act::Choice:
      if (me.actT > tune.tChoice) SetAct(i, Act::Recover);
      break;
    case Act::Stun:
      if (me.actT > me.stunDur) SetAct(i, Act::Kamae);
      break;
    default: break;
  }

  // Thể lực seme
  if (me.act == Act::Seme) {
    me.staIdle = 0.0f;
    me.sta = MaxF(0.0f, me.sta - tune.staDrain * kDt);
  } else {
    me.staIdle += kDt;
    if (me.staIdle > tune.staRegenDelay) me.sta = MinF(100.0f, me.sta + tune.staRegen * kDt);
  }
  if (!me.exhausted && me.sta <= 0.0f) {
    me.exhausted = true;
    me.rmbArmed = false;
    Push(Ev::Exhausted, i);
  } else if (me.exhausted && me.sta >= tune.staUnlock) {
    me.exhausted = false;
  }
}

void Match::UpdateBody(int i) {
  Fighter& me = f[i];
  const Fighter& op = f[1 - i];

  // Tự hướng kiếm về đối thủ. Thể lực càng ít càng chậm. Mất dấu thì gần như đứng im.
  const float goal = Bearing(me.pos, op.pos);
  const float sta = StaminaScale(me, tune);
  float swordRate = 260.0f * kDeg * sta;
  float bodyRate = 280.0f * kDeg * Lerp(0.6f, 1.0f, sta);
  if (me.lost > 0.0f) {
    me.lost -= kDt;
    swordRate *= 0.05f;
    bodyRate *= 0.05f;
  }
  if (me.act == Act::Strike && me.strike.contact - me.actT < 0.16f) {
    swordRate *= 0.12f;
    bodyRate *= 0.12f;
  }
  if (me.act == Act::Zanshin) {
    const bool past = me.sinceContact > (me.zanshinMove == Move::Fwd ? 0.62f : 0.42f);
    swordRate = bodyRate = past ? 620.0f * kDeg : 0.0f;
  }
  me.yaw = WrapAngle(me.yaw + ClampF(WrapAngle(goal - me.yaw), -bodyRate * kDt, bodyRate * kDt));
  me.swordYaw = WrapAngle(me.swordYaw + ClampF(WrapAngle(goal - me.swordYaw), -swordRate * kDt, swordRate * kDt));
  const float off = WrapAngle(me.swordYaw - me.yaw);
  me.swordYaw = WrapAngle(me.yaw + ClampF(off, -0.6f, 0.6f));

  // Bước chân
  Step& st = me.step;
  const V3 fw = Forward(me.yaw), rg = Right(me.yaw);
  if (st.kind != StepKind::None) {
    st.t += kDt;
    const float s = Smooth(st.t / st.dur);
    me.pos = me.pos + st.delta * (s - st.done);
    st.done = s;
    if (st.t >= st.dur + st.rest) st = Step();
  }
  if (me.act == Act::Zanshin) {
    const float lim = tune.courtHalf - 0.20f;
    me.pos.x = ClampF(me.pos.x, -lim, lim);
    me.pos.z = ClampF(me.pos.z, -lim, lim);
  }

  const V3 homeR = me.pos + rg * 0.09f + fw * 0.16f;
  const V3 homeL = me.pos - rg * 0.09f - fw * 0.22f;
  me.footLiftL = me.footLiftR = 0.0f;
  if (st.kind == StepKind::Fumikomi && me.act == Act::Zanshin && st.t < st.dur && Len(st.delta) > 0.5f) {
    // Đánh xong chạy lướt qua: chân trái, phải thay nhau, không phải một bước dài.
    const int n = 1 + static_cast<int>(Len(st.delta) / 0.62f);
    const float q = st.done * static_cast<float>(n);
    const auto run = [&](bool left, V3 from, V3 home, float& lift) {
      V3 p = from;
      for (int k = 1; k <= n; ++k) {
        if (((k & 1) != 0) != left) continue;
        const float w = Smooth(q - static_cast<float>(k - 1));
        const float to = k >= n - 1 ? 1.0f : (static_cast<float>(k) + 0.55f) / static_cast<float>(n);
        p = LerpV(p, home + st.delta * (to - st.done), w);
        lift += 0.04f * Sin(kPi * w);
      }
      return p;
    };
    me.footL = run(true, me.footFromL, homeL, me.footLiftL);
    me.footR = run(false, me.footFromR, homeR, me.footLiftR);
  } else if (st.kind != StepKind::None && st.t < st.dur) {
    const V3 rest = st.delta * (1.0f - st.done);
    const float p = st.t / st.dur;
    const float a = Smooth(p / 0.62f), b = Smooth((p - 0.38f) / 0.62f);
    const float pr = me.leadRight ? a : b, pl = me.leadRight ? b : a;
    const bool stomp = st.kind == StepKind::Fumikomi && me.act == Act::Strike;
    const float prs = stomp ? Smooth(p) : pr;
    me.footR = LerpV(me.footFromR, homeR + rest, prs);
    me.footL = LerpV(me.footFromL, homeL + rest, pl);
    const float h = st.kind == StepKind::Small ? 0.012f : 0.03f;
    me.footLiftR = Sin(kPi * prs) * (stomp ? 0.13f : h);
    me.footLiftL = Sin(kPi * pl) * h;
  } else {
    const float k = MinF(1.0f, 9.0f * kDt);
    me.footR = LerpV(me.footR, homeR, k);
    me.footL = LerpV(me.footL, homeL, k);
  }
  me.footR.y = me.footL.y = 0.0f;
  me.breath += kDt * (1.6f + (100.0f - me.sta) * 0.03f);
}

void Match::Separate() {
  Fighter& a = f[0];
  Fighter& b = f[1];
  const bool passing = a.act == Act::Zanshin || b.act == Act::Zanshin;
  const float need = passing ? 0.44f : kMinGap;
  V3 d = a.pos - b.pos;
  d.y = 0.0f;
  const float dist = Len(d);
  if (dist >= need) return;
  const V3 n = dist > 0.01f ? d * (1.0f / dist) : V3{1.0f, 0.0f, 0.0f};
  const float push = need - dist;
  float wa = 0.5f;
  if (a.act == Act::Zanshin && b.act != Act::Zanshin) wa = 1.0f;
  if (b.act == Act::Zanshin && a.act != Act::Zanshin) wa = 0.0f;
  a.pos = a.pos + n * (push * wa);
  b.pos = b.pos - n * (push * (1.0f - wa));
}

void Match::CheckCourt() {
  for (int i = 0; i < 2; ++i) {
    Fighter& me = f[i];
    if (Abs(me.pos.x) <= tune.courtHalf && Abs(me.pos.z) <= tune.courtHalf) continue;
    ++me.hansoku;
    Push(Ev::Hansoku, i, me.hansoku);
    if (practice) {
      me.hansoku = 0;
      Place();
      return;
    }
    if (me.hansoku >= 2) {
      me.hansoku = 0;
      Fighter& op = f[1 - i];
      op.strike.line = Line::None;
      op.strike.technique = 0;
      GiveIppon(1 - i);
      if (phase == Phase::Over) return;
    }
    phase = Phase::Yame;
    phaseT = 0.0f;
    return;
  }
}

void Match::UpdatePose(int i) {
  Fighter& me = f[i];
  const Fighter& op = f[1 - i];
  const float R = tune.ringRadius;
  const float swordOff = WrapAngle(me.swordYaw - me.yaw);
  const PoseParam before = me.pose;

  PoseParam kamae;
  kamae.az = swordOff;
  kamae.butt.y += 0.004f * Sin(me.breath + 0.6f);
  if (me.exhausted) kamae.el -= 5.0f * kDeg;

  switch (me.act) {
    case Act::Kamae: me.pose = Mix(me.poseFrom, kamae, Smooth(me.actT / 0.24f)); break;
    case Act::Seme: {
      PoseParam p = kamae;
      const V2 k = me.ring * (1.0f / R);
      p.butt.z += 0.045f;
      p.butt.x += 0.02f * k.x;
      p.butt.y += 0.02f * k.y;
      p.az += 11.0f * kDeg * k.x;
      p.el += 10.0f * kDeg * k.y - 2.0f * kDeg;
      p.lean = 0.05f;
      me.pose = Mix(me.poseFrom, p, Smooth(me.actT / 0.12f));
      break;
    }
    case Act::Strike: {
      const StrikeInfo& s = me.strike;
      const PoseParam goal = ContactPose(me, op);
      const float span = MaxF(0.05f, s.contact - s.t0);
      const float u = ClampF((me.actT - s.t0) / span, 0.0f, 1.0f);
      const float top = s.line == Line::Tsuki ? 0.45f : 0.60f;
      if (s.counter && s.line != Line::Men) {
        // Phản đòn ngang: lật cổ tay từ thế đỡ rồi chém thẳng tới.
        me.pose = Mix(me.poseFrom, goal, Smooth(u));
      } else if (u < top) {
        me.pose = Mix(me.poseFrom, RaisePose(s.line), Smooth(u / top));
      } else {
        const float w = (u - top) / (1.0f - top);
        const float cut = w * w * (1.6f - 0.6f * w);
        me.pose = Mix(RaisePose(s.line), goal, cut);
        // Dou đi vòng từ bên vào.
        const float arc = Sin(kPi * cut) * 42.0f * kDeg;
        if (s.line == Line::DouMigi) me.pose.az -= arc;
        if (s.line == Line::DouHidari) me.pose.az += arc;
      }
      break;
    }
    case Act::Zanshin: {
      if (me.actT < 0.12f) {
        break;  // giữ nguyên thế lúc chạm
      }
      PoseParam p = kamae;
      p.butt = {0.0f, 1.10f, 0.36f};
      p.el = 24.0f * kDeg;
      p.lean = 0.06f;
      p.az = 0.0f;
      const float t = me.actT - 0.12f;
      me.pose = t < 0.42f ? Mix(me.poseFrom, p, Smooth(t / 0.30f)) : Mix(p, kamae, Smooth((t - 0.42f) / 0.28f));
      break;
    }
    case Act::Guard: me.pose = Mix(me.poseFrom, GuardPose(me.guard), Smooth(me.actT / MaxF(0.04f, me.guardRise))); break;
    case Act::Choice: me.pose = Mix(me.poseFrom, GuardPose(me.guard), Smooth(me.actT / 0.06f)); break;
    case Act::Recover: me.pose = Mix(me.poseFrom, kamae, Smooth(me.actT / 0.20f)); break;
    case Act::Stun: {
      PoseParam p;
      p.butt = {0.03f, 1.12f, 0.24f};
      p.el = 62.0f * kDeg;
      p.az = 0.35f;
      p.lean = -0.05f;
      const float t = me.actT / MaxF(0.1f, me.stunDur);
      me.pose = t < 0.45f ? Mix(me.poseFrom, p, Smooth(t / 0.45f)) : Mix(p, kamae, Smooth((t - 0.45f) / 0.55f));
      break;
    }
    default: break;
  }
  // Cổ tay người không thể giật tức thì, kể cả khi đối thủ lướt qua sau lưng.
  const float turn = 30.0f * kDt;
  me.pose.az = Approach(before.az, me.pose.az, turn);
  me.pose.el = Approach(before.el, me.pose.el, turn);
  me.pose.roll = Approach(before.roll, me.pose.roll, turn);
}

void Match::Tick(const Input& a, const Input& b) {
  phaseT += kDt;
  last[0].age += kDt;
  last[1].age += kDt;

  static const Input kNone;
  const bool live = Live();
  const Input* in[2] = {live ? &a : &kNone, live ? &b : &kNone};

  if (phase == Phase::Ready && phaseT >= 1.0f) {
    phase = clock > 0.0f || practice ? Phase::Fight : Phase::Encho;
    phaseT = 0.0f;
    Push(Ev::Hajime, 0);
  } else if (phase == Phase::Yame && phaseT >= 2.2f) {
    Place();
    phase = Phase::Ready;
    phaseT = 0.0f;
  } else if (phase == Phase::Fight && !practice) {
    clock -= kDt;
    if (clock <= 0.0f) {
      clock = 0.0f;
      if (f[0].ippon != f[1].ippon) {
        EndMatch(f[0].ippon > f[1].ippon ? 0 : 1);
      } else {
        Push(Ev::Encho, 0);
        phase = Phase::Yame;
        phaseT = 0.0f;
      }
    }
  }

  for (int i = 0; i < 2; ++i) {
    if (!live && f[i].act == Act::Seme) SetAct(i, Act::Kamae);
    HandleFeet(i, *in[i]);
    HandleMouse(i, *in[i]);
    UpdateAct(i, *in[i]);
  }
  for (int i = 0; i < 2; ++i) UpdateBody(i);
  Separate();
  for (int i = 0; i < 2; ++i) UpdatePose(i);

  if (Live()) {
    bool hit[2];
    for (int i = 0; i < 2; ++i) hit[i] = f[i].act == Act::Strike && !f[i].strike.resolved && f[i].actT >= f[i].strike.contact;
    for (int i = 0; i < 2; ++i) {
      if (hit[i] && f[i].act == Act::Strike) ResolveContact(i);
    }
    CheckCourt();
  }
}

void UpdateCamera(Camera& cam, const Match& m, int viewer, float dt) {
  const Fighter& me = m.f[viewer];
  const Fighter& op = m.f[1 - viewer];
  const float want = Bearing(me.pos, op.pos);
  // Hai bên về lại vạch thì máy quay nhảy theo, không quét ngang cả dojo.
  if (m.phase == Phase::Ready && m.phaseT < 2.5f * Match::kDt) cam.started = false;
  if (!cam.started) {
    cam.yaw = want;
    cam.side = cam.sideGoal;
  }
  cam.yaw = WrapAngle(cam.yaw + WrapAngle(want - cam.yaw) * MinF(1.0f, dt * 4.5f));
  cam.side = Lerp(cam.side, cam.sideGoal, MinF(1.0f, dt * 6.0f));
  const V3 fw = Forward(cam.yaw), rg = Right(cam.yaw);
  const float gap = DistXZ(me.pos, op.pos);
  V3 pos, look;
  if (cam.first) {
    V3 j[kJointCount];
    SolveSkeleton(me, j);
    pos = j[jHead] + Forward(me.yaw) * 0.10f + V3{0.0f, 0.02f, 0.0f};
    look = me.pos + Forward(me.yaw) * MaxF(1.2f, gap) + V3{0.0f, 1.32f, 0.0f};
    cam.fov = 75.0f;
  } else {
    const float z = ClampF(cam.zoom, 0.90f, 1.45f) * (1.0f + 0.10f * ClampF(gap - 2.2f, 0.0f, 3.0f));
    pos = me.pos - fw * (1.2f * z) + rg * (1.8f * z * cam.side) + V3{0.0f, 1.25f + 1.20f * z, 0.0f};
    look = me.pos + fw * (gap * 0.60f) + V3{0.0f, 1.18f, 0.0f};
    cam.fov = 58.0f;
    const float lim = m.tune.courtHalf + 2.6f;
    pos.x = ClampF(pos.x, -lim, lim);
    pos.z = ClampF(pos.z, -lim, lim);
  }
  const float k = !cam.started || cam.first ? 1.0f : MinF(1.0f, dt * 9.0f);
  cam.pos = LerpV(cam.pos, pos, k);
  cam.look = LerpV(cam.look, look, k);
  cam.started = true;
}

}  // namespace kendo
