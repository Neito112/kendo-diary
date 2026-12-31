#include "kendo/Match.h"

namespace kendo {

namespace {

constexpr float kStartGap = 2.80f;
constexpr float kMinGap = 0.62f;
constexpr float kPartGap = 2.70f;   // wakare: cách nhau chừng này thì không ai đánh ngay được
constexpr float kPartTime = 0.95f;
constexpr float kFumiLead = 0.42f;     // chân phải bắt đầu đi trước lúc chạm
constexpr float kZanshinCheck = 0.50f; // phải giữ zanshin tới mốc này
constexpr float kZanshinOji = 0.25f;   // sau đòn đáp trả thì zanshin chỉ thoáng qua cũng được
constexpr float kStepTime = 0.24f;
constexpr float kPassTime = 1.30f;     // lướt qua bằng okuri-ashi rồi mới quay lại
constexpr float kPassTurn = 0.72f;
constexpr float kPassWide = 0.62f;     // hai thân lệch nhau chừng này thì đi ngang qua mà không chạm vai
constexpr float kMaxStride = 0.98f;    // hai chân xa nhau nhất

// Chỗ đứng của hai bàn chân: song song, cách nhau một bàn chân, mũi chân trái ngang gót chân phải.
constexpr float kFootSide = 0.10f, kFootFwdR = 0.14f, kFootFwdL = -0.135f;

// Vị trí tsuba lúc chạm, theo thân người đánh. Tay trái luôn ở giữa thân:
// men ngang ức, kote ngang rốn, dou ngang hông, tsuki không nhấc cao.
struct Reach {
  float x, y, z;
  float ideal;  // cự ly hai thân lúc chạm đẹp nhất
  float width;  // nửa bề rộng vùng trúng
};
Reach ReachFor(Line line) {
  switch (line) {
    case Line::KoteMigi:
    case Line::KoteHidari: return {0.0f, 1.13f, 0.70f, 1.76f, 0.14f};
    case Line::DouMigi: return {-0.03f, 1.12f, 0.66f, 1.36f, 0.21f};
    case Line::DouHidari: return {0.03f, 1.12f, 0.66f, 1.36f, 0.21f};
    case Line::Tsuki: return {0.0f, 1.23f, 0.74f, 1.66f, 0.10f};
    default: return {0.0f, 1.37f, 0.71f, 1.42f, 0.18f};
  }
}

V3 Local(const Fighter& f, float x, float y, float z) {
  return BodyOrigin(f) + Right(f.yaw) * x + V3{0.0f, y, 0.0f} + Forward(f.yaw) * z;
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

PoseParam Pose(float x, float y, float z, float el, float az, float lean, float roll) {
  PoseParam p;
  p.butt = {x, y, z};
  p.el = el * kDeg;
  p.az = az * kDeg;
  p.lean = lean;
  p.roll = roll;
  return p;
}

// Tiến độ của một bước có đà vào v0 và đà ra v1. Bằng 0 cả hai thì là bước đứng, dừng.
float Ease(float t, float v0, float v1) {
  t = ClampF(t, 0.0f, 1.0f);
  const float t2 = t * t, t3 = t2 * t;
  return (t3 - 2.0f * t2 + t) * v0 + 3.0f * t2 - 2.0f * t3 + (t3 - t2) * v1;
}

// Hông đang hạ bao nhiêu so với lúc đứng.
float HipDrop(const Fighter& f) {
  V3 j[kJointCount];
  SolveSkeleton(f, j);
  return MaxF(0.0f, kHipHeight - j[jPelvis].y);
}

// Thế kiếm đúng lúc chạm: tsuba ở tầm với, lưỡi kiếm tới chỗ mà người đánh NGHĨ là đích.
// Đối thủ đang đỡ đúng hướng thì kiếm dừng ở chỗ hai kiếm bắt chéo, không xuyên qua.
PoseParam ContactPose(const Fighter& me, const Fighter& opp) {
  const Line line = me.strike.line;
  Reach r = ReachFor(line);
  V3 aim = TargetPoint(opp, line);
  // Men chéo: lưỡi xuống bên thái dương chứ không giữa đỉnh đầu.
  aim = aim + Right(opp.yaw) * (-0.075f * me.strike.tilt) + V3{0.0f, -0.035f * Abs(me.strike.tilt), 0.0f};
  const bool met = (opp.act == Act::Guard || opp.act == Act::Choice) && opp.guard == line;
  if (met) {
    V3 j[kJointCount];
    SolveSkeleton(opp, j);
    if (line == Line::Tsuki) {
      aim = aim + Right(opp.yaw) * 0.30f + V3{0.0f, 0.16f, 0.0f};  // mũi kiếm bị gạt chếch lên, trượt qua vai
    } else {
      aim = LerpV(j[jTsuba], j[jTip], line == Line::Men ? 0.40f : 0.14f);
    }
  }
  // Đích ở quá gần thì co tay lại chứ không vươn hết.
  r.z = ClampF(Dot(aim - BodyOrigin(me), Forward(me.yaw)) - 0.50f, met && line == Line::Men ? 0.58f : 0.46f, r.z);
  const V3 tsuba = Local(me, r.x, r.y - HipDrop(me), r.z);
  const V3 v = aim - tsuba;
  const float flat = MaxF(0.15f, Sqrt(v.x * v.x + v.z * v.z));
  const float err = WrapAngle(Bearing(me.pos, opp.pos) - me.swordYaw);
  PoseParam p;
  p.el = ClampF(Atan2(v.y, flat), -0.5f, met ? 52.0f * kDeg : 1.0f);  // hai kiếm bắt chéo chữ X trước mặt
  p.az = ClampF(WrapAngle(Atan2(v.x, -v.z) - me.yaw - err), met && line == Line::Men ? -0.22f : -0.95f, met && line == Line::Men ? 0.22f : 0.95f);
  p.butt = V3{r.x - Sin(p.az) * Cos(p.el) * kTsubaAt, r.y - Sin(p.el) * kTsubaAt, r.z - Cos(p.az) * Cos(p.el) * kTsubaAt};
  p.butt.y = MaxF(p.butt.y, 1.03f);  // nắm tay trái không tụt xuống dưới rốn
  p.lean = line == Line::Men || line == Line::Tsuki ? 0.09f : 0.07f;
  p.roll = line == Line::DouMigi ? 0.8f : (line == Line::DouHidari ? -0.8f : -0.65f * me.strike.tilt);
  return p;
}

// Đỉnh của đường giơ kiếm. Men: hai tay lên trên trán, nhìn thấy men đối thủ qua giữa hai tay.
// Kote: chỉ giơ tới khi thấy kote. Dou: giơ như men rồi lật cổ tay trên đầu, chém chéo 45 độ.
PoseParam RaisePose(Line line) {
  switch (line) {
    case Line::KoteMigi: return Pose(0.0f, 1.46f, 0.27f, 104.0f, 0.0f, 0.03f, 0.0f);
    case Line::KoteHidari: return Pose(0.0f, 1.46f, 0.27f, 104.0f, 0.0f, 0.03f, 0.0f);
    case Line::DouMigi: return Pose(0.0f, 1.62f, 0.20f, 122.0f, 0.0f, 0.03f, 0.25f);
    case Line::DouHidari: return Pose(0.0f, 1.62f, 0.20f, 122.0f, 0.0f, 0.03f, -0.25f);
    case Line::Tsuki: return Pose(0.0f, 0.985f, 0.20f, 17.0f, 0.0f, 0.03f, 0.0f);
    default: return Pose(0.0f, 1.74f, 0.20f, 156.0f, 0.0f, 0.03f, 0.0f);
  }
}

// Đòn đáp trả giơ nhỏ, vì đường đi đã có sẵn từ thế đỡ.
PoseParam OjiPose(const CounterDef& c) {
  const float from = c.right ? -1.0f : 1.0f;
  switch (c.line) {
    case Line::KoteMigi:
    case Line::KoteHidari: return Pose(0.0f, 1.36f, 0.30f, 88.0f, 10.0f * from, 0.03f, 0.0f);
    case Line::DouMigi: return Pose(0.0f, 1.50f, 0.25f, 96.0f, 0.0f, 0.03f, 0.3f);
    case Line::DouHidari: return Pose(0.0f, 1.50f, 0.25f, 96.0f, 0.0f, 0.03f, -0.3f);
    default: return Pose(0.0f, 1.52f, 0.26f, 100.0f, 0.0f, 0.03f, 0.0f);
  }
}

// Thế đỡ: nắm tay trái và mũi kiếm giữ gần đường giữa thân, đưa hai tay ra trước để đỡ xa người.
PoseParam GuardPose(Line line) {
  switch (line) {
    case Line::Men: return Pose(-0.02f, 1.29f, 0.42f, 50.0f, 16.0f, 0.02f, 0.0f);
    case Line::KoteMigi: return Pose(0.03f, 1.08f, 0.35f, 27.0f, 15.0f, 0.02f, 0.0f);
    case Line::KoteHidari: return Pose(-0.03f, 1.08f, 0.35f, 27.0f, -15.0f, 0.02f, 0.0f);
    case Line::DouMigi: return Pose(0.0f, 1.09f, 0.29f, 3.0f, 30.0f, 0.03f, 0.0f);
    case Line::DouHidari: return Pose(0.0f, 1.09f, 0.29f, 3.0f, -30.0f, 0.03f, 0.0f);
    default: return Pose(0.0f, 1.07f, 0.33f, 36.0f, 11.0f, 0.02f, 0.0f);
  }
}

// Áp sát: tsubazeriai, hai nắm tay hạ ngang bụng, kiếm dựng chếch sang phải mình, tsuba chạm tsuba.
PoseParam CloseKamae() { return Pose(0.02f, 0.99f, 0.27f, 68.0f, 9.0f, 0.02f, 0.0f); }

// Kiếm không xuyên người: thân đối thủ đứng trên đường kiếm thì mũi kiếm bị gạt sang bên trống.
void AvoidBody(PoseParam& p, const Fighter& me, const Fighter& op, float sgn) {
  constexpr float R = 0.23f;
  const V3 butt = Local(me, p.butt.x, 0.0f, p.butt.z);
  V3 v = BodyOrigin(op) - butt;
  v.y = 0.0f;
  const float r = Len(v), run = Cos(p.el) * kShinaiLen;
  if (r > run + R || p.butt.y + r * Sin(p.el) / MaxF(0.05f, Cos(p.el)) > 1.90f) return;
  const float at = Atan2(Dot(v, Right(me.yaw)), Dot(v, Forward(me.yaw)));
  if (Abs(at) > 2.0f) return;
  const float open = r > R ? Atan2(R, Sqrt(r * r - R * R)) : kPi * 0.5f;
  const float edge = at + sgn * open;
  if ((p.az - edge) * sgn < 0.0f) p.az = Lerp(p.az, ClampF(edge, -1.25f, 1.25f), Smooth((run + R - r) / 0.18f));
}

// Men, kote, dou đánh tới thì đi thẳng qua. Tsuki thì rút về chudan rồi lùi giữ khoảng cách.
bool Passes(const Fighter& f) { return (f.zanshinMove == Move::Fwd || f.strike.counter) && f.strike.line != Line::Tsuki; }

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

float Match::ZanshinNeed(bool counter) { return counter ? kZanshinOji : kZanshinCheck; }

void Match::Push(Ev type, int who, int a, int b) {
  if (evCount_ == kMaxEvents) {
    evHead_ = (evHead_ + 1) % kMaxEvents;
    --evCount_;
  }
  events_[(evHead_ + evCount_) % kMaxEvents] = {type, who, a, b};
  ++evCount_;
  ++evTotal_;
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
  clinch = parting = 0.0f;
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
    me.footR = me.pos + rg * kFootSide + fw * kFootFwdR;
    me.footL = me.pos - rg * kFootSide + fw * kFootFwdL;
  }
}

void Match::SetGap(float gap) {
  for (int i = 0; i < 2; ++i) {
    const V3 to{0.0f, 0.0f, (i == 0 ? 0.5f : -0.5f) * gap};
    const V3 d = to - f[i].pos;
    f[i].pos = to;
    f[i].footL = f[i].footL + d;
    f[i].footR = f[i].footR + d;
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
  me.leadRight = Abs(rg) > Abs(fw) ? rg > 0.0f : fw >= 0.0f;
  // Giữ đà đang có theo hướng bước mới, để thân không khựng lại rồi lại đi.
  const float len = Len(delta);
  if (len > 0.05f) me.step.v0 = ClampF(Dot(me.vel, delta) * dur / (len * len), 0.0f, 2.6f);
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
  s.startGap = DistXZ(me.pos, f[1 - i].pos);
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
  me.strike.startGap = DistXZ(me.pos, f[1 - i].pos);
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
          s.planned = false;  // đổi đòn thì chân cũng tính lại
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
    float ahead = gap - want + 0.05f;
    if (c.guard == Line::Tsuki) ahead = MaxF(ahead, 0.05f);  // tsuki-suriage-men: chếch lên trước
    if ((c.guard == Line::DouMigi && !c.right) || (c.guard == Line::DouHidari && c.right)) ahead -= 0.15f;  // dou-uchiotoshi-men: hơi lùi chếch
    delta = rg * side + fw * ClampF(ahead, -0.75f, 0.70f);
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
  // Thân lao qua lúc chạm, không dừng ở đích.
  if (s.move == Move::Fwd && s.line != Line::Tsuki) me.step.v1 = ClampF(2.6f * left / MaxF(0.1f, Len(delta)), 0.0f, 2.2f);
}

void Match::ResolveContact(int i) {
  Fighter& me = f[i];
  Fighter& op = f[1 - i];
  StrikeInfo& s = me.strike;
  last[i].special = 0;
  last[i].against = Line::None;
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
  rep.against = Line::None;
  if (s.technique > 0) {
    // phản đòn không mang tiền tố
  } else if (op.act == Act::Strike && !op.strike.resolved && !op.strike.counter &&
             op.actT <= 0.35f * op.strike.contact) {
    rep.special = 1;
  } else if (me.sinceDodge < 1.0f && op.strike.result == Result::Whiff && op.sinceContact < 1.0f) {
    rep.special = 3;
    rep.against = op.strike.line;
  } else if (s.move == Move::Back && s.startGap <= 1.35f) {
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
  rep.side = me.strike.tilt < -0.5f ? 1 : (me.strike.tilt > 0.5f ? 2 : 0);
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
      // Đánh men khi bước chếch thì kiếm vào men bên đó, lật cổ tay trên đầu, tay trái vẫn ở giữa thân.
      const float lean = s.line != Line::Men || s.counter ? 0.0f : (s.move == Move::Left ? -1.0f : (s.move == Move::Right ? 1.0f : 0.0f));
      s.tilt = Approach(s.tilt, lean, 8.0f * kDt);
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
      if ((me.step.kind == StepKind::None || me.step.t > me.step.dur * 0.97f) && me.actT < 0.10f && me.sinceContact < 0.10f) {
        // Thân đi tiếp theo đúng hướng đã bấm.
        const V3 fw = Forward(me.swordYaw), rg = Right(me.swordYaw);
        V3 go = fw * 0.12f, side;
        float dur = 0.35f;
        if (s.line == Line::Tsuki) {
          go = fw * -0.75f, dur = 0.60f;
        } else if (Passes(me)) {
          go = fw * 3.75f, dur = kPassTime;
          side = rg * (s.line == Line::DouHidari || me.zanshinMove == Move::Left ? -0.66f : 0.66f);
        } else if (me.zanshinMove == Move::Left || me.zanshinMove == Move::Right) {
          go = rg * (me.zanshinMove == Move::Left ? -0.70f : 0.70f) + fw * 0.45f, dur = 0.50f;
        } else if (me.zanshinMove == Move::Back) {
          go = fw * -0.95f, dur = 0.50f;
        }
        StartStep(i, StepKind::Fumikomi, go, dur, 0.0f);
        me.step.side = side;
        // Người bị đánh nhường nửa bước sang bên kia để người đánh đi qua.
        Fighter& foe = f[1 - i];
        if (Passes(me) && foe.act == Act::Stun && foe.step.kind == StepKind::None) {
          StartStep(1 - i, StepKind::Small, side * (-0.30f / kPassWide), 0.26f, 0.0f);
        }
      }
      const float need = ZanshinNeed(s.counter);
      if (me.sinceContact < need) {
        const Move opp = Opposite(me.zanshinMove);
        const bool turnBack = opp != Move::None && (in.pressed & MoveKey(opp)) != 0u;
        if (((in.pressed & (kLmb | kRmb)) != 0u || turnBack) && !me.zanshinBroken) {
          me.zanshinBroken = true;
          me.brokeAt = me.sinceContact;
        }
      }
      if (!me.judged && me.sinceContact >= need) Judge(i);
      if (me.act == Act::Zanshin && me.actT >= (Passes(me) ? kPassTime + 0.02f : 0.85f)) SetAct(i, Act::Kamae);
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
    // Sát lúc chạm thì khó đổi hướng. Phản đòn là chính mình bước chéo ra, nên người vẫn xoay theo đối thủ:
    // không thì men-kaeshi-dou luôn lệch 6 độ và không bao giờ được tính.
    const float slow = me.strike.counter ? 0.6f : 0.12f;
    swordRate *= slow;
    bodyRate *= slow;
  }
  if (me.act == Act::Zanshin) {
    const bool past = me.sinceContact > (Passes(me) ? kPassTurn : 0.42f);
    swordRate = bodyRate = past ? 430.0f * kDeg : 0.0f;
  }
  me.yaw = WrapAngle(me.yaw + ClampF(WrapAngle(goal - me.yaw), -bodyRate * kDt, bodyRate * kDt));
  me.swordYaw = WrapAngle(me.swordYaw + ClampF(WrapAngle(goal - me.swordYaw), -swordRate * kDt, swordRate * kDt));
  const float off = WrapAngle(me.swordYaw - me.yaw);
  me.swordYaw = WrapAngle(me.yaw + ClampF(off, -0.6f, 0.6f));

  // Bước chân
  Step& st = me.step;
  const V3 fw = Forward(me.yaw), rg = Right(me.yaw);
  const V3 was = me.pos;
  if (st.kind != StepKind::None) {
    st.t += kDt;
    const float s = Ease(st.t / st.dur, st.v0, st.v1);
    const float d = Smooth((st.t / st.dur - 0.01f) / 0.30f);
    me.pos = me.pos + st.delta * (s - st.done) + st.side * (d - st.doneSide);
    st.done = s;
    st.doneSide = d;
    if (st.t >= st.dur + st.rest) st = Step();
  }
  if (me.act == Act::Zanshin) {
    const float lim = tune.courtHalf - 0.35f;
    me.pos.x = ClampF(me.pos.x, -lim, lim);
    me.pos.z = ClampF(me.pos.z, -lim, lim);
  }
  // Hết bước thì đà còn lại một thoáng, để bước nối ngay sau đó không bị khựng.
  me.vel = st.kind == StepKind::None ? me.vel * 0.85f : (me.pos - was) * (1.0f / kDt);

  // Chân. Luôn là okuri-ashi: chân cùng phía hướng đi bước trước, chân kia rút theo ngay,
  // không chân nào vượt chân nào, bàn chân trượt sát sàn.
  const V3 homeR = me.pos + rg * kFootSide + fw * kFootFwdR;
  const V3 homeL = me.pos - rg * kFootSide + fw * kFootFwdL;
  me.footLiftL = me.footLiftR = 0.0f;
  const bool landing = me.act == Act::Zanshin && !me.strike.stamped;
  if (st.kind == StepKind::Fumikomi && me.act == Act::Zanshin && st.t < st.dur && Len(st.delta) > 2.0f) {
    // Đánh xong đi thẳng qua bằng những bước okuri-ashi ngắn, chậm dần.
    constexpr int n = 6;
    const float q = st.done * static_cast<float>(n);
    constexpr float kSideAt[n + 1] = {0.0f, 0.38f, 0.82f, 1.0f, 1.0f, 1.0f, 1.0f};  // phải bước ra trước, trái theo sau
    V3 r = me.footFromR, l = me.footFromL;
    float lr = 0.0f, ll = 0.0f;
    for (int k = 0; k <= n; ++k) {
      const V3 to = st.delta * (static_cast<float>(k) / static_cast<float>(n) - st.done) + st.side * (kSideAt[k] - st.doneSide);
      if (k > 0) {
        const float w = Smooth((q - static_cast<float>(k) + 0.74f) / 0.48f);
        r = LerpV(r, homeR + to, w);
        lr += Sin(kPi * w);
      }
      const float w = k == 0 ? Smooth(q / 0.34f) : Smooth((q - static_cast<float>(k) + 0.48f) / 0.48f);
      l = LerpV(l, homeL + to, w);
      ll += Sin(kPi * w);
    }
    me.footR = r;
    me.footL = l;
    me.footLiftR = 0.022f * lr;
    me.footLiftL = 0.022f * ll;
  } else if (st.kind != StepKind::None && st.t < st.dur) {
    const V3 rest = st.delta * (1.0f - st.done);
    const float p = st.t / st.dur;
    if (st.kind == StepKind::Fumikomi && me.act == Act::Strike) {
      // Fumikomi: chân trái đạp, chân phải lướt thấp tới trước rồi giậm cả bàn chân.
      const float ahead = 0.06f + 0.14f * ClampF(Dot(st.delta, fw), 0.0f, 1.0f);
      const bool back = Dot(st.delta, fw) < -0.05f || !me.leadRight;  // lùi hay sang trái thì chân trái đi trước
      me.footR = LerpV(me.footFromR, homeR + rest + fw * (back ? 0.0f : ahead), Smooth(back ? (p - 0.25f) / 0.75f : p));
      me.footL = back ? LerpV(me.footFromL, homeL + rest, Smooth(p / 0.7f)) : LerpV(me.footFromL, homeL + rest, 0.55f * Smooth((p - 0.55f) / 0.45f));
      me.footLiftR = 0.075f * Sin(kPi * ClampF(p * 0.90f, 0.0f, 1.0f));
      me.footLiftL = back ? 0.015f * Sin(kPi * Smooth(p / 0.7f)) : 0.0f;
    } else {
      const float a = Smooth(p / 0.62f), b = Smooth((p - 0.38f) / 0.62f);
      const float pr = me.leadRight ? a : b, pl = me.leadRight ? b : a;
      me.footR = LerpV(me.footFromR, homeR + rest, pr);
      me.footL = LerpV(me.footFromL, homeL + rest, pl);
      const float h = st.kind == StepKind::Small ? 0.010f : 0.022f;
      me.footLiftR = Sin(kPi * pr) * h;
      me.footLiftL = Sin(kPi * pl) * h;
    }
  } else {
    const float k = MinF(1.0f, 9.0f * kDt);
    me.footR = LerpV(me.footR, homeR, k);
    me.footL = LerpV(me.footL, homeL, k);
  }
  if (landing) {
    // Kiếm chạm trước, bàn chân phải xuống sàn sau đó vài phần trăm giây.
    me.footLiftR = MaxF(me.footLiftR, 0.023f * ClampF(1.0f - me.sinceContact / MaxF(0.01f, me.strike.footOff), 0.0f, 1.0f));
  }
  // Chân sau không bị bỏ lại quá xa: rời sàn và lướt theo.
  V3 gap = me.footL - me.footR;
  gap.y = 0.0f;
  const float apart = Len(gap);
  const float most = me.act == Act::Zanshin ? Lerp(kMaxStride, 0.74f, Smooth(me.sinceContact / 0.18f)) : kMaxStride;
  if (apart > most) {
    const V3 pull = gap * ((apart - most) / apart);
    if (Dot(gap, fw) < 0.0f) me.footL = me.footL - pull; else me.footR = me.footR + pull;
  }
  me.footR.y = me.footL.y = 0.0f;
  me.breath += kDt * (1.6f + (100.0f - me.sta) * 0.03f);
}

void Match::Separate() {
  Fighter& a = f[0];
  Fighter& b = f[1];
  // Đang đi qua nhau: càng gần thì hai thân càng phải lệch ngang, để đi cạnh chứ không đi xuyên.
  for (int i = 0; i < 2; ++i) {
    Fighter& me = f[i];
    Fighter& op = f[1 - i];
    if (me.act != Act::Zanshin || !Passes(me) || me.step.kind != StepKind::Fumikomi || Len(me.step.side) < 0.1f) continue;
    const V3 out = me.step.side * (1.0f / Len(me.step.side));
    V3 go = me.step.delta;
    go = go * (1.0f / MaxF(0.01f, Len(go)));
    V3 v = me.pos - op.pos;
    v.y = 0.0f;
    const float along = Abs(Dot(v, go)), lat = Dot(v, out);
    const float lack = kPassWide * Smooth((1.05f - along) / 0.70f) - lat;
    if (lack <= 0.0f) continue;
    const float move = MinF(lack, 3.2f * kDt);
    const float share = op.act == Act::Zanshin ? 0.5f : 0.65f;
    me.pos = me.pos + out * (move * share);
    op.pos = op.pos - out * (move * (1.0f - share));
  }
  const bool passing = a.act == Act::Zanshin || b.act == Act::Zanshin;
  const float need = passing ? 0.56f : kMinGap;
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

// Tsubazeriai: phải đánh hoặc tách ra. Quá một hơi thở thì trọng tài hô wakare, hai bên lùi tới chỗ
// không đánh ngay được rồi đấu tiếp, đồng hồ vẫn chạy. Nguồn: sổ tay trọng tài FIK 2025, tr. 9, 11, 31.
void Match::CheckClinch() {
  if (parting > 0.0f) {
    parting -= kDt;
    if (parting <= 0.0f) Push(Ev::Hajime, 0, 1);
    return;
  }
  const auto busy = [](const Fighter& x) { return x.act == Act::Strike || x.act == Act::Zanshin || x.act == Act::Choice || x.act == Act::Stun; };
  if (practice || Distance() > 1.0f || busy(f[0]) || busy(f[1])) {
    clinch = 0.0f;
    return;
  }
  clinch += kDt;
  if (clinch < tune.tClinch) return;
  clinch = 0.0f;
  parting = kPartTime + 0.15f;
  // Ai sát vạch thì lùi được bao nhiêu hay bấy nhiêu, người kia lùi phần còn lại.
  const float lim = tune.courtHalf - 0.75f, need = kPartGap - Distance();
  float room[2];
  for (int i = 0; i < 2; ++i) {
    const V3 back = Norm(f[i].pos - f[1 - i].pos);
    room[i] = 9.0f;
    if (Abs(back.x) > 0.01f) room[i] = MinF(room[i], (lim - f[i].pos.x * (back.x > 0.0f ? 1.0f : -1.0f)) / Abs(back.x));
    if (Abs(back.z) > 0.01f) room[i] = MinF(room[i], (lim - f[i].pos.z * (back.z > 0.0f ? 1.0f : -1.0f)) / Abs(back.z));
    room[i] = MaxF(0.0f, room[i]);
  }
  float go[2] = {MinF(need * 0.5f, room[0]), MinF(need * 0.5f, room[1])};
  go[0] = MinF(room[0], need - go[1]);
  go[1] = MinF(room[1], need - go[0]);
  for (int i = 0; i < 2; ++i) {
    f[i].lungeQueued = f[i].rmbArmed = false;
    SetAct(i, Act::Kamae);
    StartStep(i, StepKind::DeepBack, Norm(f[i].pos - f[1 - i].pos) * go[i], kPartTime, 0.0f);
  }
  Push(Ev::Wakare, 0);
}

void Match::CheckCourt() {
  for (int i = 0; i < 2; ++i) {
    Fighter& me = f[i];
    // Jogai: một bàn chân ra hẳn ngoài vạch, vạch vẫn tính là trong sân.
    const V3 fw = Forward(me.yaw);
    bool out = false;
    const V3 feet[2] = {me.footL + fw * 0.06f, me.footR + fw * 0.06f};
    for (const V3& foot : feet) {
      const float lx = 0.05f + 0.08f * Abs(fw.x), lz = 0.05f + 0.08f * Abs(fw.z);
      out |= Abs(foot.x) - lx > tune.courtHalf || Abs(foot.z) - lz > tune.courtHalf;
    }
    if (!out) continue;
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
  // Mũi kiếm luôn kéo dài vào mắt đối thủ: gần thì ngẩng hơn, xa thì hạ hơn một chút.
  const float eye = 1.63f - kamae.butt.y;
  kamae.el = ClampF(Atan2(eye, MaxF(0.8f, DistXZ(me.pos, op.pos) - kamae.butt.z)), 18.0f * kDeg, 23.0f * kDeg);
  kamae.az = swordOff;
  if (me.act != Act::Zanshin && op.act != Act::Zanshin) {
    kamae = Mix(kamae, CloseKamae(), Smooth((1.12f - DistXZ(me.pos, op.pos)) / 0.26f));
  }
  kamae.butt.y += 0.004f * Sin(me.breath + 0.6f);
  if (me.exhausted) kamae.el -= 6.0f * kDeg;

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
      // Giơ và chém là một nhịp liền, không dừng ở trên cao.
      const PoseParam up = s.counter ? OjiPose(CounterFor(me.guard, ((s.technique - 1) & 1) != 0)) : RaisePose(s.line);
      const float top = s.line == Line::Tsuki ? 0.45f : (s.counter ? 0.48f : 0.62f);
      if (u < top) {
        me.pose = Mix(me.poseFrom, up, Smooth(u / top * 0.80f) / Smooth(0.80f));
      } else {
        const float w = (u - top) / (1.0f - top);
        const float cut = w * w * (1.7f - 0.7f * w);
        me.pose = Mix(up, goal, cut);
        // Dou: lật cổ tay trên đầu rồi chém chéo xuống từ bên vào.
        const float arc = Sin(kPi * Sqrt(cut)) * 44.0f * kDeg;
        if (s.line == Line::DouMigi) me.pose.az -= arc;
        if (s.line == Line::DouHidari) me.pose.az += arc;
        me.pose.az += arc * 0.62f * s.tilt;  // men chéo xuống theo góc chừng 45 độ
      }
      break;
    }
    case Act::Zanshin: {
      // Kiếm dừng ở đích một thoáng, rồi mũi kiếm dựng lên trước mặt khi đi qua,
      // quay lại thì hạ về chudan. Tsuki thì rút tay về chudan ngay.
      const bool pass = Passes(me);
      const float hold = me.strike.line == Line::Tsuki ? 0.05f : 0.09f;
      if (me.actT < hold) break;
      PoseParam p = kamae;
      if (me.strike.line != Line::Tsuki) {
        p = me.strike.line == Line::DouMigi || me.strike.line == Line::DouHidari ? Pose(0.0f, 1.12f, 0.36f, 46.0f, 0.0f, 0.04f, 0.0f)
                                                                                : Pose(0.0f, 1.20f, 0.34f, 60.0f, 0.0f, 0.04f, 0.0f);
        if (!pass && me.zanshinMove != Move::Back) p = Mix(p, kamae, 0.45f);  // đánh lùi thì mũi kiếm cũng dựng lên khi rút
      }
      p.az = 0.0f;
      const float t = me.actT - hold;
      const float down = pass ? kPassTurn + 0.05f : 0.40f;
      me.pose = me.actT < down ? Mix(me.poseFrom, p, Smooth(t / 0.24f)) : Mix(p, kamae, Smooth((me.actT - down) / 0.34f));
      break;
    }
    case Act::Guard: me.pose = Mix(me.poseFrom, GuardPose(me.guard), Smooth(me.actT / MaxF(0.04f, me.guardRise))); break;
    case Act::Choice: me.pose = Mix(me.poseFrom, GuardPose(me.guard), Smooth(me.actT / 0.06f)); break;
    case Act::Recover: me.pose = Mix(me.poseFrom, kamae, Smooth(me.actT / 0.20f)); break;
    case Act::Stun: {
      // Bị đỡ bật kiếm thì mũi kiếm nảy lên. Bị đánh trúng thì chỉ khựng và mũi kiếm chệch xuống.
      const bool parried = me.strike.result == Result::Blocked || me.strike.result == Result::Perfect;
      const PoseParam p = parried ? Pose(0.02f, 1.20f, 0.30f, 66.0f, 16.0f, 0.0f, 0.0f) : Pose(0.0f, 0.97f, 0.21f, 9.0f, 12.0f, -0.01f, 0.0f);
      const float t = me.actT / MaxF(0.1f, me.stunDur);
      me.pose = t < 0.45f ? Mix(me.poseFrom, p, Smooth(t / 0.45f)) : Mix(p, kamae, Smooth((t - 0.45f) / 0.55f));
      break;
    }
    default: break;
  }
  // Lúc áp sát hoặc đi ngang qua nhau, kiếm của cả hai bị gạt sang phía không có người.
  if (me.act != Act::Strike && me.act != Act::Guard && me.act != Act::Choice && (me.act != Act::Zanshin || me.sinceContact > 0.05f)) {
    const Fighter* goer = me.act == Act::Zanshin && Passes(me) ? &me : (op.act == Act::Zanshin && Passes(op) ? &op : nullptr);
    float sgn = 1.0f;
    if (goer != nullptr && Len(goer->step.side) > 0.1f && Dot(goer->step.side, Right(goer->yaw)) < 0.0f) sgn = -1.0f;
    if (goer == nullptr && op.act == Act::Strike && (op.strike.line == Line::DouHidari || op.strike.move == Move::Left)) sgn = -1.0f;
    AvoidBody(me.pose, me, op, sgn);
  }
  // Cổ tay người không thể giật tức thì, kể cả khi đối thủ lướt qua sau lưng.
  const float turn = 24.0f * kDt;
  me.pose.az = Approach(before.az, me.pose.az, turn);
  me.pose.el = Approach(before.el, me.pose.el, turn);
  me.pose.roll = Approach(before.roll, me.pose.roll, turn);
}

void Match::Tick(const Input& a, const Input& b) {
  phaseT += kDt;
  last[0].age += kDt;
  last[1].age += kDt;

  static const Input kNone;
  const bool live = Live() && parting <= 0.0f;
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
    if (Live()) CheckClinch();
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
    const bool fresh = !cam.started || !cam.firstOn || (m.phase == Phase::Ready && m.phaseT < 2.5f * Match::kDt);
    if (fresh) {
      cam.yawFirst = me.yaw;
    } else {
      const float d = WrapAngle(me.yaw - cam.yawFirst);
      const float step = ClampF(d * (dt / (0.10f + dt)), -200.0f * kDeg * dt, 200.0f * kDeg * dt);
      cam.yawFirst = WrapAngle(cam.yawFirst + step);
    }
    V3 eye = j[jHead] + Forward(cam.yawFirst) * 0.02f - Right(cam.yawFirst) * 0.05f;
    eye.y = 1.64f + (j[jHead].y - 1.64f) * 0.20f;
    if (fresh) cam.eyeFirst = eye;
    else cam.eyeFirst = LerpV(cam.eyeFirst, eye, dt / (0.05f + dt));
    pos = cam.eyeFirst;
    const float pitchGoal = Atan2(1.22f - pos.y, MaxF(1.2f, gap));
    cam.pitchFirst = fresh ? pitchGoal : cam.pitchFirst + (pitchGoal - cam.pitchFirst) * (dt / (0.16f + dt));
    look = pos + Forward(cam.yawFirst) * Cos(cam.pitchFirst) + V3{0.0f, Sin(cam.pitchFirst), 0.0f};
    cam.fov = ClampF(cam.fovFirst, 65.0f, 90.0f);
    cam.firstOn = true;
  } else {
    cam.firstOn = false;
    const float z = ClampF(cam.zoom, 0.90f, 1.45f) * (1.0f + 0.10f * ClampF(gap - 2.2f, 0.0f, 3.0f));
    const float near = ClampF((2.10f - gap) / 0.60f, 0.0f, 1.0f);
    pos = me.pos - fw * (Lerp(1.50f, 1.45f, near) * z) + rg * (Lerp(1.85f, 1.75f, near) * z * cam.side) +
          V3{0.0f, 1.25f + 1.35f * z + 0.70f * near, 0.0f};
    look = me.pos + fw * (gap * Lerp(0.52f, 0.60f, near)) + V3{0.0f, Lerp(1.28f, 1.20f, near), 0.0f};
    cam.fov = 45.0f;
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
