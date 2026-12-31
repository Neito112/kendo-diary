// Kiểm thử lõi trận đấu. Tên mỗi bài theo số mục trong danh sách nghiệm thu (docs/nghiem-thu.md).
// Các bài này chỉ chứng minh luật chạy đúng trong mã, không thay cho việc cầm chuột chơi thử.
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <functional>
#include <vector>

#include "kendo/Ai.h"
#include "kendo/Demo.h"
#include "kendo/Replay.h"
#include "kendo/Match.h"

using namespace kendo;

static int gFail = 0, gCheck = 0;
static const char* gName = "";
#define CHECK(c)                                                        \
  do {                                                                  \
    ++gCheck;                                                           \
    if (!(c)) {                                                         \
      ++gFail;                                                          \
      std::printf("  HONG %s: %s (dong %d)\n", gName, #c, __LINE__);    \
    }                                                                   \
  } while (0)

struct Rig {
  Match m;
  unsigned held[2] = {0, 0};
  unsigned press[2] = {0, 0}, rel[2] = {0, 0};
  float dx[2] = {0, 0}, dy[2] = {0, 0};
  std::vector<Event> log;
  std::function<void()> each;

  explicit Rig(float gap = 2.5f, bool practice = true) {
    m.Reset(practice);
    Run(1.1f);
    Gap(gap);
    log.clear();
  }
  void Gap(float gap) {
    for (int i = 0; i < 2; ++i) {
      const V3 to{0, 0, (i == 0 ? 0.5f : -0.5f) * gap};
      const V3 d = to - m.f[i].pos;
      m.f[i].pos = to;
      m.f[i].footL = m.f[i].footL + d;
      m.f[i].footR = m.f[i].footR + d;
    }
  }
  void Tick() {
    Input in[2];
    for (int i = 0; i < 2; ++i) {
      in[i].held = held[i];
      in[i].pressed = press[i];
      in[i].released = rel[i];
      in[i].dx = dx[i];
      in[i].dy = dy[i];
      press[i] = rel[i] = 0;
      dx[i] = dy[i] = 0;
    }
    m.Tick(in[0], in[1]);
    Event e;
    while (m.PollEvent(e)) log.push_back(e);
    if (each) each();
  }
  void Run(float s) {
    for (int n = static_cast<int>(s / Match::kDt + 0.5f); n > 0; --n) Tick();
  }
  void Down(int i, unsigned k) { held[i] |= k; press[i] |= k; }
  void Up(int i, unsigned k) { held[i] &= ~k; rel[i] |= k; }
  void Tap(int i, unsigned k, float s = 0.05f) { Down(i, k); Run(s); Up(i, k); Tick(); }
  void Drag(int i, V2 dir, float len, int ticks = 5) {
    for (int t = 0; t < ticks; ++t) {
      dx[i] = dir.x * len / static_cast<float>(ticks);
      dy[i] = dir.y * len / static_cast<float>(ticks);
      Tick();
    }
  }
  // Seme rồi kéo ra khỏi vòng.
  void Strike(int i, V2 dir, unsigned move = 0) {
    Down(i, kLmb);
    Run(0.1f);
    if (move) Down(i, move);
    Drag(i, dir, 0.075f);
  }
  void Guard(int i, V2 dir) {
    Down(i, kRmb);
    Drag(i, dir, 0.05f, 2);
  }
  int Count(Ev t, int who = -1) const {
    int n = 0;
    for (const Event& e : log) n += e.type == t && (who < 0 || e.who == who);
    return n;
  }
};

static const float R = Tuning().ringRadius;
static const V2 kUp{0, 1}, kDown{0, -1}, kLeft{-1, 0}, kRight{1, 0}, kUL{-0.7071f, 0.7071f}, kUR{0.7071f, 0.7071f};

static void T01_SemeRingShows() {
  Rig r;
  CHECK(r.m.f[0].act == Act::Kamae);
  r.Down(0, kLmb);
  r.Tick();
  CHECK(r.m.f[0].act == Act::Seme);
  r.Run(0.5f);
  CHECK(r.m.f[0].act == Act::Seme);
  r.Up(0, kLmb);
  r.Tick();
  CHECK(r.m.f[0].act == Act::Kamae);
}

static void T02_OnlyLeavingRingStrikes() {
  Rig r;
  r.Down(0, kLmb);
  r.Tick();
  r.Drag(0, kUp, R * 0.95f, 8);
  r.Run(0.05f);
  CHECK(r.m.f[0].act == Act::Seme);
  CHECK(r.Count(Ev::Strike) == 0);
  r.Drag(0, kUp, R * 0.3f, 3);
  CHECK(r.m.f[0].act == Act::Strike);
  CHECK(r.Count(Ev::Strike, 0) == 1);
}

static void T03_Directions() {
  struct C { V2 d; Line l; bool nitou; };
  const C cases[] = {{kUp, Line::Men, false}, {kUL, Line::KoteMigi, false}, {kUR, Line::KoteHidari, true},
                     {kLeft, Line::DouMigi, false}, {kRight, Line::DouHidari, false}, {kDown, Line::Tsuki, false}};
  for (const C& c : cases) {
    Rig r;
    if (c.nitou) r.m.f[1].stance = Stance::Nitou;
    r.Strike(0, c.d);
    CHECK(r.m.f[0].act == Act::Strike);
    CHECK(r.m.f[0].strike.line == c.l);
  }
  // Đối thủ chudan thì chéo phải không thành kote bên kia.
  CHECK(LineFromDrag(kUR, false, false) != Line::KoteHidari);
  // Mọi hướng kéo đều ra một đòn.
  for (int a = 0; a < 360; ++a) {
    const float t = static_cast<float>(a) * kDeg;
    CHECK(LineFromDrag({Cos(t), Sin(t)}, false, false) != Line::None);
  }
}

static float DragNeeded(Rig& r) {
  float used = 0;
  while (r.m.f[0].act == Act::Seme && used < 1.0f) {
    r.dy[0] = 0.002f;
    r.Tick();
    used += 0.002f;
  }
  return used;
}
static void T04_LongSemeSlowsThenDelays() {
  Rig a, b, c;
  a.Down(0, kLmb); a.Run(0.1f);
  b.Down(0, kLmb); b.Run(4.0f);
  c.Down(0, kLmb); c.Run(6.5f);
  CHECK(b.m.f[0].act == Act::Seme);
  CHECK(!b.m.f[0].exhausted);
  CHECK(c.m.f[0].act == Act::Seme);  // hết giờ không bị văng khỏi seme
  CHECK(c.m.f[0].exhausted);
  const float da = DragNeeded(a), db = DragNeeded(b), dc = DragNeeded(c);
  CHECK(db > da * 1.4f);
  CHECK(dc > db * 1.2f);
  CHECK(Abs(a.m.f[0].strike.contact - 0.70f) < 0.001f);
  CHECK(Abs(c.m.f[0].strike.contact - 0.95f) < 0.001f);  // trễ thêm 250 ms
}

static void T05_GuardCannotBeHeld() {
  Rig r;
  r.Guard(0, kUp);
  CHECK(r.m.f[0].act == Act::Guard);
  CHECK(r.m.f[0].guard == Line::Men);
  r.Run(0.6f);  // vẫn giữ chuột phải
  CHECK((r.held[0] & kRmb) != 0u);
  CHECK(r.m.f[0].act == Act::Kamae);
  r.Drag(0, kUp, 0.1f);  // kéo tiếp khi chưa nhả: không có thế đỡ mới
  CHECK(r.m.f[0].act == Act::Kamae);
  CHECK(r.Count(Ev::GuardUp) == 1);
  // Ấn chờ sẵn quá lâu rồi mới kéo cũng không được.
  r.Up(0, kRmb); r.Tick();
  r.Down(0, kRmb); r.Run(0.5f); r.Drag(0, kLeft, 0.1f);
  CHECK(r.Count(Ev::GuardUp) == 1);
  const struct { V2 d; Line l; } cs[] = {{kUp, Line::Men}, {kUL, Line::KoteMigi}, {kLeft, Line::DouMigi}, {kRight, Line::DouHidari}, {kDown, Line::Tsuki}};
  for (const auto& c : cs) {
    Rig g;
    g.Guard(0, c.d);
    CHECK(g.m.f[0].act == Act::Guard && g.m.f[0].guard == c.l);
  }
}

static void T06_SemeIntoGuard() {
  Rig r;
  r.Down(0, kLmb); r.Run(0.3f);
  r.Drag(0, kRight, R * 0.4f);
  r.Down(0, kRmb); r.Drag(0, kUp, R * 0.55f);
  CHECK(r.m.f[0].act == Act::Seme);  // chưa nhả chuột trái thì chưa đỡ
  r.Up(0, kRmb); r.Up(0, kLmb); r.Tick();
  r.Guard(0, kUp);
  CHECK(r.m.f[0].act == Act::Guard);
  const float fresh = r.m.f[0].guardRise;

  Rig s;
  s.Down(0, kLmb); s.Run(4.5f); s.Up(0, kLmb); s.Tick();
  s.Guard(0, kUp);
  CHECK(s.m.f[0].act == Act::Guard);
  CHECK(s.m.f[0].guardRise > fresh * 1.7f);

  Rig t;
  t.Down(0, kLmb); t.Run(6.5f); t.Up(0, kLmb); t.Tick();
  t.Guard(0, kUp);
  CHECK(t.m.f[0].act == Act::Kamae);
  CHECK(t.Count(Ev::Locked, 0) == 1);
  t.Up(0, kRmb);
  t.Run(2.4f);  // hồi rồi thì mở khóa
  CHECK(!t.m.f[0].exhausted);
  t.Guard(0, kUp);
  CHECK(t.m.f[0].act == Act::Guard);
}

// Người 1 đánh, người 0 ấn đỡ sau khi kiếm vượt vòng `at` giây.
static Rig GuardAt(float at, V2 atk = kUp, V2 def = kUp, unsigned move = kW) {
  Rig r;
  r.Strike(1, atk, move);
  const float now = r.m.f[1].actT;
  r.Run(MaxF(0.0f, at - now));
  r.Guard(0, def);
  r.Up(0, kRmb);
  return r;
}
static void T07a_GuardTiming() {
  Rig perfect = GuardAt(0.54f);
  perfect.Run(0.25f);
  CHECK(perfect.Count(Ev::Perfect, 0) == 1);
  Rig normal = GuardAt(0.38f);
  normal.Run(0.4f);
  CHECK(normal.Count(Ev::Clash, 0) == 1);
  CHECK(normal.Count(Ev::Hit) == 0);
  Rig early = GuardAt(0.10f);
  early.Run(0.7f);
  CHECK(early.Count(Ev::Hit, 1) == 1);
  CHECK(early.Count(Ev::GuardMiss, 0) == 1);
  Rig late = GuardAt(0.67f);
  late.Run(0.3f);
  CHECK(late.Count(Ev::Hit, 1) == 1);
  Rig wrong = GuardAt(0.50f, kUp, kLeft);
  wrong.Run(0.3f);
  CHECK(wrong.Count(Ev::Hit, 1) == 1);
}
static void T07b_AttackerChangesOnEarlyGuard() {
  Rig r;
  r.Strike(1, kUp, kW);
  r.Run(0.12f);
  r.Guard(0, kUp);
  r.Drag(1, kLeft, R * 1.1f);
  CHECK(r.m.f[1].strike.line == Line::DouMigi);
  CHECK(r.Count(Ev::Change, 1) == 1);
  r.Run(0.9f);
  CHECK(r.Count(Ev::Hit, 1) == 1);
  Rig late;
  late.Strike(1, kUp, kW);
  late.Run(0.36f);
  late.Drag(1, kLeft, R * 1.1f);
  CHECK(late.m.f[1].strike.line == Line::Men);  // quá điểm đổi đòn cuối
  Rig feint;
  feint.Strike(1, kUp);
  feint.Run(0.12f);
  feint.Drag(1, kDown, R * 1.1f);
  CHECK(feint.Count(Ev::Feint, 1) == 1);
  CHECK(feint.m.f[1].act == Act::Seme);
}
static void T07c_CountersDifferByGuard() {
  const V2 dirs[] = {kUp, kUL, kLeft, kRight, kDown};
  std::vector<int> seen;
  for (const V2& d : dirs) {
    for (int side = 0; side < 4; ++side) {  // Q, E, kéo trái, kéo phải
      const float T = d.y < 0 || d.x * d.y < -0.1f ? 0.60f : (d.y > 0.5f ? 0.70f : 0.72f);
      Rig r = GuardAt(T - 0.16f, d, d);
      r.Run(0.22f);
      CHECK(r.m.f[0].act == Act::Choice);
      if (side == 0) r.Down(0, kQ);
      if (side == 1) r.Down(0, kE);
      if (side == 2) r.Drag(0, kLeft, R);
      if (side == 3) r.Drag(0, kRight, R);
      r.Tick();
      CHECK(r.Count(Ev::CounterGo, 0) == 1);
      CHECK(r.m.f[0].strike.technique == CounterIndex(r.m.f[0].guard, (side & 1) != 0) + 1);
      if (side < 2) seen.push_back(r.m.f[0].strike.technique);
      r.Run(1.0f);
      CHECK(r.Count(Ev::Hit, 0) == 1);
      if (r.Count(Ev::Hit, 0) != 1) std::printf("    phan don %s khong trung, luoi %.2f\n", CounterName(r.m.f[0].strike.technique - 1), static_cast<double>(r.m.f[0].strike.bladeAt));
    }
  }
  for (size_t i = 0; i < seen.size(); ++i)
    for (size_t j = i + 1; j < seen.size(); ++j) CHECK(seen[i] != seen[j]);
  Rig none = GuardAt(0.54f);
  none.Run(1.0f);
  CHECK(none.Count(Ev::CounterGo) == 0);
  CHECK(none.m.f[0].act == Act::Kamae);
}

static void T08_Footwork() {
  const V3 s0 = Rig().m.f[0].pos;
  { Rig r; r.Tap(0, kW); r.Run(0.5f); CHECK(Abs(DistXZ(r.m.f[0].pos, s0) - 0.28f) < 0.02f); }
  { Rig r(4.0f); const V3 a = r.m.f[0].pos; r.Down(0, kW); r.Run(1.0f);
    CHECK(r.Count(Ev::StepSmall, 0) >= 3); CHECK(DistXZ(r.m.f[0].pos, a) < 1.0f); }
  { Rig r; r.Tap(0, kA); r.Tap(0, kA); r.Run(0.5f); CHECK(r.m.f[0].pos.x < -0.85f); }
  { Rig r; r.Tap(0, kD); r.Tap(0, kD); r.Run(0.5f); CHECK(r.m.f[0].pos.x > 0.85f); }
  { Rig r; r.Tap(0, kA); r.Run(0.35f); r.Tap(0, kA); r.Run(0.5f); CHECK(r.m.f[0].pos.x > -0.65f); }
  { Rig r; r.Tap(0, kS); r.Tap(0, kS); r.Run(0.6f); CHECK(r.m.f[0].pos.z - s0.z > 1.0f); }
  { Rig r; r.Tap(0, kS); r.Tap(0, kS); r.Run(0.1f); r.Tap(0, kW); r.Run(0.8f);
    CHECK(r.m.f[0].pos.z - s0.z < 0.1f); }
  { Rig r; r.Tap(0, kS); r.Tap(0, kS); r.Run(0.5f); const float z = r.m.f[0].pos.z; r.Tap(0, kW); r.Run(0.6f);
    CHECK(Abs(z - r.m.f[0].pos.z - 0.28f) < 0.03f); }
}

static void T09_FumikomiFollowsKey() {
  const struct { unsigned k; V3 axis; } cs[] = {{kW, {0, 0, -1}}, {kA, {-1, 0, 0}}, {kD, {1, 0, 0}}, {kS, {0, 0, 1}}};
  for (const auto& c : cs) {
    Rig r(c.k == kS ? 0.8f : 2.4f);
    const V3 a = r.m.f[0].pos;
    r.Strike(0, kUp, c.k);
    CHECK(r.m.f[0].strike.move != Move::None);
    r.Run(0.74f);
    const float at = Dot(r.m.f[0].pos - a, c.axis);
    CHECK(at > 0.15f);
    CHECK(r.Count(Ev::Stamp, 0) == 1);
    r.Run(0.55f);
    CHECK(Dot(r.m.f[0].pos - a, c.axis) > at + 0.3f);  // zanshin đi tiếp đúng hướng
    r.Up(0, c.k);
    r.Run(0.5f);
    CHECK(Abs(WrapAngle(Bearing(r.m.f[0].pos, r.m.f[1].pos) - r.m.f[0].yaw)) < 0.15f);  // xoay lại đối mặt
  }
}

static float TrackTime(float sta) {
  Rig r;
  r.m.f[1].sta = sta;
  r.m.f[1].staIdle = 0;
  r.Tap(0, kD); r.Tap(0, kD);
  float t = 0;
  for (; t < 3.0f; t += Match::kDt) {
    r.Tick();
    if (t > 0.12f && Abs(WrapAngle(Bearing(r.m.f[1].pos, r.m.f[0].pos) - r.m.f[1].swordYaw)) < 0.01f) break;
  }
  return t;
}
static void T10_SwordTracksAndLosesDodger() {
  Rig r;
  r.Run(1.0f);
  for (int i = 0; i < 2; ++i) CHECK(Abs(WrapAngle(Bearing(r.m.f[i].pos, r.m.f[1 - i].pos) - r.m.f[i].swordYaw)) < 0.01f);
  r.Tap(0, kD); r.Tap(0, kD); r.Run(0.18f);
  CHECK(Abs(WrapAngle(Bearing(r.m.f[1].pos, r.m.f[0].pos) - r.m.f[1].swordYaw)) > 8.0f * kDeg);
  CHECK(TrackTime(0.0f) > TrackTime(100.0f) + 0.1f);
  // Né đúng lúc thì đòn men hụt. Né quá sớm thì đối thủ bám lại kịp.
  Rig dodge;
  dodge.Strike(1, kUp, kW);
  dodge.Run(0.33f);
  dodge.Tap(0, kD, 0.03f); dodge.Tap(0, kD, 0.03f);
  dodge.Run(0.5f);
  CHECK(dodge.Count(Ev::Whiff, 1) == 1);
  CHECK(dodge.Count(Ev::Hit, 1) == 0);
}

static void T11_IpponNeedsAllFive() {
  Rig r(2.5f, false);
  r.Strike(0, kUp, kW);
  r.Run(1.4f);
  CHECK(r.Count(Ev::Ippon, 0) == 1);
  CHECK((r.m.last[0].flags & kAllFive) == kAllFive);
  CHECK(r.m.f[0].ippon == 1);
  CHECK(r.m.phase == Phase::Yame);

  Rig z(2.5f, false);  // trúng nhưng bỏ zanshin
  z.Strike(0, kUp, kW);
  z.Run(0.75f);
  z.Up(0, kLmb); z.Up(0, kW); z.Tick();
  z.Down(0, kLmb);
  z.Run(0.8f);
  CHECK(z.Count(Ev::Hit, 0) == 1);
  CHECK(z.Count(Ev::Ippon) == 0);
  CHECK((z.m.last[0].flags & kZanshin) == 0u);

  Rig n(1.05f, false);  // quá gần: trúng gốc kiếm
  n.Strike(0, kUp);
  n.Run(1.4f);
  CHECK(n.Count(Ev::Ippon) == 0);
  CHECK((n.m.last[0].flags & kBlade) == 0u);

  Rig far(3.4f, false);
  far.Strike(0, kUp);
  far.Run(1.4f);
  CHECK(far.Count(Ev::Whiff, 0) == 1);

  Rig tired(2.5f, false);  // cạn thể lực: chân và kiếm không cùng lúc
  tired.Down(0, kLmb); tired.Run(6.5f); tired.Down(0, kW); tired.Drag(0, kUp, 0.25f);
  tired.Run(1.6f);
  CHECK(tired.Count(Ev::Ippon) == 0);
  CHECK((tired.m.last[0].flags & kKiKenTai) == 0u);

  Rig both(2.5f, false);
  for (int k = 0; k < 2; ++k) both.Down(k, kLmb);
  both.Run(0.1f);
  for (int t = 0; t < 5; ++t) { both.dy[0] = both.dy[1] = 0.015f; both.Tick(); }
  both.Run(1.4f);
  CHECK(both.Count(Ev::Hit) == 2);
  CHECK(both.Count(Ev::Ippon) == 0);
}

static void T11b_EveryLineScores() {
  const V2 dirs[] = {kUp, kUL, kLeft, kRight, kDown};
  for (const V2& d : dirs) {
    Rig r(2.5f, false);
    r.Strike(0, d, kW);
    r.Run(1.5f);
    CHECK(r.Count(Ev::Ippon, 0) == 1);
    if (r.Count(Ev::Ippon, 0) != 1) std::printf("    %s: co %u, luoi %.2f\n", LineName(r.m.last[0].line, false), r.m.last[0].flags, static_cast<double>(r.m.last[0].bladeAt));
  }
  Rig h(0.75f, false);  // hiki-men từ thế tì chuôi
  h.Strike(0, kUp, kS);
  h.Run(1.5f);
  CHECK(h.Count(Ev::Ippon, 0) == 1);
  CHECK(h.m.last[0].special == 4);
}

static void T12_MatchRules() {
  Rig r(2.5f, false);
  for (int k = 0; k < 2; ++k) {
    r.Strike(0, kUp, kW);
    r.Run(1.4f);
    r.Up(0, kLmb); r.Up(0, kW);
    if (k == 0) { r.Run(3.4f); CHECK(r.m.phase == Phase::Fight); r.Gap(2.5f); }
  }
  CHECK(r.m.phase == Phase::Over);
  CHECK(r.m.winner == 0);

  Rig h(2.5f, false);  // hai lần ra khỏi sân là một ippon cho đối thủ
  for (int k = 0; k < 2; ++k) {
    h.m.f[0].pos.x = 5.2f;
    h.Tick();
    h.Run(3.4f);
  }
  CHECK(h.Count(Ev::Hansoku, 0) == 2);
  CHECK(h.m.f[1].ippon == 1);

  Rig e(2.5f, false);  // hết giờ mà hòa: encho, ai ghi trước thắng
  e.m.clock = 0.05f;
  e.Run(0.1f);
  CHECK(e.Count(Ev::Encho) == 1);
  e.Run(3.4f);
  CHECK(e.m.phase == Phase::Encho);
  e.Gap(2.5f);
  e.Strike(0, kUp, kW);
  e.Run(1.4f);
  CHECK(e.m.phase == Phase::Over && e.m.winner == 0);
}

static void T13_HaraiInsideRing() {
  Rig r;
  r.Down(0, kLmb); r.Run(0.1f);
  r.Drag(0, kLeft, R * 0.8f, 6);
  CHECK(r.Count(Ev::Harai) == 0);
  r.Drag(0, kRight, R * 1.6f, 6);
  CHECK(r.m.f[0].act == Act::Seme);
  CHECK(r.Count(Ev::Harai, 0) == 1);
  CHECK(r.m.f[1].lost > 0.0f);
}

// Tia từ mắt máy tới một điểm có bị thân người che không.
static bool Blocked(V3 eye, V3 p, V3 a, V3 b, float rad) {
  for (int k = 1; k < 40; ++k) {
    const V3 q = LerpV(eye, p, static_cast<float>(k) / 40.0f * 0.98f);
    const V3 ab = b - a;
    const float t = ClampF(Dot(q - a, ab) / MaxF(1e-5f, Dot(ab, ab)), 0, 1);
    if (Len(q - (a + ab * t)) < rad) return true;
  }
  return false;
}
static float Visible(const Camera& c, const Match& m, int who) {
  const V3 f = Norm(c.look - c.pos), r = Norm(Cross(f, V3{0, 1, 0})), u = Cross(r, f);
  const float ty = Sin(c.fov * 0.5f * kDeg) / Cos(c.fov * 0.5f * kDeg), tx = ty * 16.0f / 9.0f;
  V3 j[2][kJointCount];
  for (int i = 0; i < 2; ++i) SolveSkeleton(m.f[i], j[i]);
  int ok = 0;
  const int n = 16;
  for (int k = 0; k < n; ++k) {
    const V3 p = LerpV(j[who][jTsuba], j[who][jTip], (static_cast<float>(k) + 0.5f) / static_cast<float>(n));
    const V3 d = p - c.pos;
    const float z = Dot(d, f);
    bool see = z > 0.05f && Abs(Dot(d, r)) < z * tx * 0.98f && Abs(Dot(d, u)) < z * ty * 0.98f;
    for (int i = 0; i < 2 && see; ++i) {
      see = !Blocked(c.pos, p, j[i][jPelvis], j[i][jChest], 0.17f) && !Blocked(c.pos, p, j[i][jNeck], j[i][jHead], 0.13f) &&
            !Blocked(c.pos, p, j[i][jShL], j[i][jShR], 0.07f);
    }
    ok += see;
  }
  return static_cast<float>(ok) / static_cast<float>(n);
}
static void T14_CameraSeesBothSwords() {
  float worst = 1, sum = 0;
  int n = 0, low = 0;
  const V2 dirs[] = {kUp, kUL, kLeft, kRight, kDown};
  for (int side = 0; side < 2; ++side) {
    for (const V2& d : dirs) {
      for (int who = 0; who < 2; ++who) {
        for (int guard = 0; guard < 2; ++guard) {
          Rig r;
          Camera c;
          c.sideGoal = side == 0 ? 1.0f : -1.0f;
          r.each = [&] {
            UpdateCamera(c, r.m, 0, Match::kDt);
            for (int i = 0; i < 2; ++i) {
              const float v = Visible(c, r.m, i);
              worst = MinF(worst, v);
              sum += v;
              ++n;
              low += v < 0.75f;
              if (v < 0.5f && getenv("KENDO_VERBOSE")) std::printf("   side %d line %d striker %d guard %d sword %d act %d/%d t %.2f v %.2f gap %.2f\n", side, int(&d - dirs), who, guard, i, int(r.m.f[0].act), int(r.m.f[1].act), double(r.m.f[who].actT), double(v), double(r.m.Distance()));
            }
          };
          r.Run(0.2f);
          r.Strike(who, d, kW);
          if (guard) { r.Run(0.30f); r.Guard(1 - who, d); }
          r.Run(who == 0 ? 0.75f : 0.75f);
        }
      }
    }
  }
  std::printf("  may quay: thay trung binh %.1f%% hai luoi kiem, thap nhat %.0f%%, khung hinh duoi 75%%: %.1f%%\n",
              static_cast<double>(sum / static_cast<float>(n) * 100), static_cast<double>(worst * 100), 100.0 * low / n);
  CHECK(sum / static_cast<float>(n) > 0.95f);
  CHECK(100.0f * static_cast<float>(low) / static_cast<float>(n) < 6.0f);
}

static void T15_PoseIsSound() {
  // Tay luôn nắm được chuôi, kiếm không nhảy, số không hỏng, trong 3 phút máy đấu máy.
  Match m;
  Ai a, b;
  a.rank = 9; b.rank = 11;
  a.Reset(7); b.Reset(99);
  m.Reset(false);
  V3 prev[2][kJointCount];
  float grip = 0, jump = 0;
  bool first = true;
  for (int t = 0; t < 120 * 180; ++t) {
    m.Tick(a.Think(m, 0), b.Think(m, 1));
    Event e;
    bool cut = false;
    while (m.PollEvent(e)) cut |= e.type == Ev::Yame || e.type == Ev::Hajime;
    cut |= m.phase == Phase::Ready && m.phaseT < 0.02f;
    if (m.phase == Phase::Over) { m.Reset(false); cut = true; }
    for (int i = 0; i < 2; ++i) {
      V3 j[kJointCount];
      SolveSkeleton(m.f[i], j);
      for (int k = 0; k < jEdge; ++k) CHECK(j[k].x == j[k].x && Abs(j[k].x) < 20 && j[k].y > -0.02f && j[k].y < 3.2f);
      grip = MaxF(grip, MaxF(Len(j[jHaL] - j[jElL]), Len(j[jHaR] - j[jElR])) - 0.29f);
      if (!first && !cut) jump = MaxF(jump, Len(j[jTip] - prev[i][jTip]));
      for (int k = 0; k < kJointCount; ++k) prev[i][k] = j[k];
    }
    first = false;
    if (gFail > 50) break;
  }
  std::printf("  tay hut chuoi nhieu nhat %.1f cm, mui kiem di nhanh nhat %.1f m/s\n", static_cast<double>(grip * 100), static_cast<double>(jump * 120));
  CHECK(grip < 0.05f);
  CHECK(jump * 120 < 45.0f);
}

static void T16_SwordTouchesWhereScored() {
  // Đòn được tính trúng thì trên hình lưỡi kiếm phải chạm đúng chỗ đó.
  const V2 dirs[] = {kUp, kUL, kLeft, kRight, kDown};
  for (const V2& d : dirs) {
    Rig r;
    r.Strike(0, d, kW);
    float best = 9;
    r.each = [&] {
      if (r.Count(Ev::Hit, 0) && best > 8) {
        V3 j[kJointCount];
        SolveSkeleton(r.m.f[0], j);
        const V3 t = TargetPoint(r.m.f[1], r.m.f[0].strike.line), ab = j[jTip] - j[jTsuba];
        const float k = ClampF(Dot(t - j[jTsuba], ab) / Dot(ab, ab), 0, 1);
        best = Len(t - (j[jTsuba] + ab * k));
      }
    };
    r.Run(0.9f);
    CHECK(best < 0.09f);
    if (best >= 0.09f) std::printf("    lech %.2f m\n", static_cast<double>(best));
  }
}

// Hình thể theo giáo trình: số đo lấy ở docs/dong-tac-kendo.md.
static void T19_ChudanForm() {
  Rig r(2.4f);
  r.Run(0.6f);
  V3 a[kJointCount], b[kJointCount];
  SolveSkeleton(r.m.f[0], a);
  SolveSkeleton(r.m.f[1], b);
  CHECK(Abs(a[jHaL].x) < 0.02f && Abs(a[jHaR].x) < 0.02f && Abs(a[jTip].x) < 0.02f);  // hai tay và mũi kiếm trên đường giữa thân
  CHECK(a[jHaL].y > 0.95f && a[jHaL].y < 1.06f);                                       // nắm tay trái ngang rốn
  CHECK(a[jPelvis].z - a[jHaL].z > 0.20f && a[jPelvis].z - a[jHaL].z < 0.34f);         // trước bụng khoảng một nắm tay
  CHECK(a[jTip].y > 1.28f && a[jTip].y < a[jNeck].y + 0.05f);                          // mũi kiếm từ ngực tới họng
  const V3 d = Norm(a[jTip] - a[jButt]);
  const float at = a[jButt].y + d.y * (Abs(b[jHead].z - a[jButt].z) / Abs(d.z));
  CHECK(Abs(at - b[jHead].y) < 0.16f);                                                 // kéo dài vào mắt đối thủ
  const Fighter& f = r.m.f[0];
  CHECK(Abs((f.footR.x - f.footL.x) - 0.20f) < 0.03f);                                 // hai bàn chân cách nhau một bàn chân
  CHECK(a[jAnL].y > a[jAnR].y + 0.02f);                                                // gót trái hơi nhấc
  CHECK(Abs((a[jToL].z) - (f.footR.z + 0.06f)) < 0.09f);                               // mũi chân trái ngang gót chân phải
}

static void T20_StrikeForm() {
  const struct { V2 d; float lo, hi; } cs[] = {{kUp, 1.08f, 1.30f}, {kUL, 0.95f, 1.15f}, {kLeft, 0.95f, 1.15f}, {kDown, 0.95f, 1.18f}};
  for (const auto& c : cs) {
    Rig r;
    r.Strike(0, c.d, kW);
    float top = 0, hand = 0, stamp = 0, still = 9, apart = 0, cross = 0;
    int hit = -1, t = 0;
    r.each = [&] {
      ++t;
      V3 j[kJointCount];
      SolveSkeleton(r.m.f[0], j);
      const Fighter& f = r.m.f[0];
      const V3 fw = Forward(f.yaw);
      top = MaxF(top, j[jHaL].y);
      if (hit < 0 && r.Count(Ev::Hit, 0)) { hit = t; hand = j[jHaL].y; CHECK(Abs(j[jHaL].x - f.pos.x) < 0.09f); }
      if (stamp == 0 && r.Count(Ev::Stamp, 0)) stamp = static_cast<float>(t - hit) / 120.0f;
      if (hit >= 0 && t - hit < 60) still = MinF(still, Len(f.vel));
      if (hit >= 0 && t - hit < 80) cross = MaxF(cross, Dot(f.footL - f.footR, fw));
      if (t - hit == 170 && hit >= 0) apart = r.m.Distance();
    };
    r.Run(2.6f);
    CHECK(hit > 0);
    CHECK(hand > c.lo && hand < c.hi);
    CHECK(stamp > 0.0f && stamp < 0.075f);   // kiếm chạm trước, chân xuống sau vài phần trăm giây
    if (c.d.y > -0.9f) CHECK(still > 1.0f);  // không khựng lại sau khi đánh; tsuki thì rút về
    CHECK(cross < 0.06f);                    // okuri-ashi: chân trái không vượt chân phải
    if (apart <= 1.8f) std::printf("    con %.2f m\n", static_cast<double>(apart));
    CHECK(apart > 1.8f);                     // quay lại ở cự ly an toàn
    if (c.d.y > 0.9f) CHECK(top > 1.62f);    // men: hai tay lên trên trán
    if (c.d.y < -0.9f) CHECK(top < 1.20f);   // tsuki: không giơ kiếm
  }
}

static void T21_DemoPlaysEveryMove() {
  for (int k = 0; k < DemoCount(); ++k) {
    Match m;
    Demo d;
    d.Start(m, k);
    int hit = 0, perfect = 0, steps = 0;
    while (!d.Done()) {
      Input a, b;
      d.Think(m, a, b);
      m.Tick(a, b);
      Event e;
      while (m.PollEvent(e)) {
        hit += e.type == Ev::Hit && e.who == 0;
        perfect += e.type == Ev::Perfect && e.who == 0;
        steps += e.type == Ev::StepSmall;
      }
    }
    const DemoItem& it = DemoAt(k);
    if (it.walk != 0) CHECK(steps >= (it.walk == 2 ? 8 : 2)); else CHECK(hit == 1);
    if (it.counter >= 0) {
      CHECK(perfect == 1);
      CHECK(std::strncmp(CounterName(CounterIndex(it.line, it.counter == 1)), it.name, std::strlen(it.name)) == 0);
    }
    if (it.walk == 0 && hit != 1) std::printf("    %s: trung %d, do hoan hao %d\n", it.name, hit, perfect);
  }
}

// Hai người không bao giờ chồng lên nhau: đo khoảng cách hai trục thân, từ hông tới ngực.
static float TrunkGap(const Match& m) {
  V3 j[2][kJointCount];
  for (int i = 0; i < 2; ++i) SolveSkeleton(m.f[i], j[i]);
  float best = 9.0f;
  for (int p = 0; p <= 8; ++p) {
    for (int q = 0; q <= 8; ++q) {
      const V3 a = LerpV(j[0][jPelvis], j[0][jChest], p / 8.0f), b = LerpV(j[1][jPelvis], j[1][jChest], q / 8.0f);
      best = std::fmin(best, Len(a - b));
    }
  }
  return best;
}

static void T23_BodiesNeverMerge() {
  float demo = 9.0f, fight = 9.0f;
  for (int k = 2; k < DemoCount(); ++k) {
    Match m;
    Demo d;
    d.Start(m, k);
    while (!d.Done()) {
      Input a, b;
      d.Think(m, a, b);
      m.Tick(a, b);
      demo = std::fmin(demo, TrunkGap(m));
    }
  }
  for (unsigned int seed = 1; seed <= 8; ++seed) {
    Match m;
    Ai a, b;
    a.rank = 4 + static_cast<int>(seed % 5); b.rank = 8;
    a.Reset(seed * 7u); b.Reset(seed * 13u);
    m.Reset(false);
    for (int t = 0; t < 120 * 60 && m.phase != Phase::Over; ++t) {
      m.Tick(a.Think(m, 0), b.Think(m, 1));
      fight = std::fmin(fight, TrunkGap(m));
    }
  }
  std::printf("  hai than gan nhau nhat: tung dong tac %.0f cm, may dau may %.0f cm\n", demo * 100.0f, fight * 100.0f);
  CHECK(demo > 0.45f);
  CHECK(fight > 0.40f);
}

// Xem lại phải ra đúng y như lúc đấu, tới từng tư thế.
static void T24_ReplayIsExact() {
  static Recorder rec;
  static V3 seen[120 * 420][2];
  int ippons = 0, extras = 0, frames = 0;
  for (unsigned int seed = 1; seed <= 6; ++seed) {
    Match m;
    Ai a, b;
    a.rank = 5 + static_cast<int>(seed % 4); b.rank = 7;
    a.Reset(seed * 31u); b.Reset(seed * 17u);
    m.Reset(false);
    rec.Start();
    int n = 0, points = 0;
    for (int after = 0; n < 120 * 400 && after < 180; ++n) {
      const Input x = a.Think(m, 0), y = b.Think(m, 1);
      rec.Before(m);
      m.Tick(x, y);
      rec.After(m, x, y);
      for (int i = 0; i < 2; ++i) seen[n][i] = {m.f[i].pos.x, m.f[i].pose.el, m.f[i].pos.z};
      Event e;
      while (m.PollEvent(e)) points += e.type == Ev::Ippon && e.a != 0;
      after += m.phase == Phase::Over;
    }
    int pick[6];
    const int k = rec.Pick(pick, 5);
    CHECK(k >= points);
    for (int i = 0; i < k; ++i) {
      static Player p;
      p.Open(rec, pick[i], 1.0f);
      const Moment& w = p.What();
      ippons += w.kind == MomentKind::Ippon;
      extras += w.kind != MomentKind::Ippon;
      int at = w.hit - 120;
      if (at < w.from) at = w.from;
      bool same = true, landed = false;
      while (p.Tick()) {
        for (int f = 0; f < 2; ++f) same &= p.m.f[f].pos.x == seen[at][f].x && p.m.f[f].pose.el == seen[at][f].y && p.m.f[f].pos.z == seen[at][f].z;
        ++at;
        ++frames;
        if (at == w.hit) landed = p.m.f[w.who].act == Act::Zanshin && p.m.f[w.who].sinceContact < 0.02f;
      }
      CHECK(same);
      CHECK(landed);
      CHECK(at >= w.hit + 60);
      // Tua lùi rồi tua tới, từng khung phải y nguyên
      for (const int to : {w.hit, w.from + 5, w.hit + 30, w.hit - 1}) {
        CHECK(p.Seek(to));
        CHECK(p.m.f[0].pose.el == seen[to - 1][0].y && p.m.f[1].pos.z == seen[to - 1][1].z);
      }
      CHECK(w.from <= w.ready && w.ready <= w.began && w.began < w.hit && w.hit < w.to);
      CHECK(w.bladeAt > 0.0f && w.bladeAt < 1.05f);
      if (w.technique > 0) CHECK(Abs(w.aimErr) < 4.0f * kDeg);  // phản đòn đúng thì lưỡi phải đúng hướng
    }
  }
  std::printf("  tua lai %d ippon va %d don khac, %d khung khop het, may ghi nang %d KB\n", ippons, extras, frames, static_cast<int>(sizeof(Recorder) / 1024));
  CHECK(ippons >= 6);
}

// Men chéo: bước chếch bên nào thì kiếm vào men bên đó, chém chừng 45 độ, tay trái vẫn ở giữa thân, vẫn đủ năm điều.
static void T25_SayuMen() {
  for (const float gap : {1.7f, 2.0f, 2.3f}) {
    for (int k = 0; k < 2; ++k) {
      const float own = k == 0 ? -1.0f : 1.0f;  // -1 là bên trái mình, tức men phải của đối thủ
      Rig r(gap);
      bool seen = false;
      r.each = [&] {
        if (seen || !r.Count(Ev::Hit, 0)) return;
        seen = true;
        const Fighter& me = r.m.f[0];
        const Fighter& op = r.m.f[1];
        V3 j[kJointCount];
        SolveSkeleton(me, j);
        const V3 right = Right(me.yaw);
        const V3 off = LerpV(j[jTsuba], j[jTip], me.strike.bladeAt) - TargetPoint(op, Line::Men);
        const float side = -Dot(off, Right(op.yaw)) * own;
        CHECK(side > 0.03f && side < 0.16f);                              // chạm bên thái dương
        const float across = -Dot(j[jEdge], right) * own, down = -j[jEdge].y;
        CHECK(across > 0.45f && down > 0.45f);                            // lưỡi đi chéo xuống, từ ngoài vào
        CHECK(Abs(Dot(j[jHaL] - me.pos, right)) < 0.09f);                 // tay trái ở giữa thân
      };
      r.Strike(0, kUp, k == 0 ? kA : kD);
      r.Run(1.6f);
      CHECK(seen);
      CHECK(r.Count(Ev::Ippon, 0) == 1);
      CHECK(r.m.last[0].side == (k == 0 ? 1 : 2));
    }
  }
  Rig r;
  r.Strike(0, kUp, kW);
  r.Run(1.6f);
  CHECK(r.m.last[0].side == 0);
}

// Áp sát quá ba giây mà không ai đánh: wakare, lùi ra chỗ không đánh ngay được, rồi đấu tiếp. Không ai bị phạt.
static void T26_Wakare() {
  const auto together = [](Rig& r, V3 mid) {
    for (int i = 0; i < 2; ++i) {
      const V3 d = mid + V3{0, 0, i == 0 ? 0.36f : -0.36f} - r.m.f[i].pos;
      r.m.f[i].pos = r.m.f[i].pos + d;
      r.m.f[i].footL = r.m.f[i].footL + d;
      r.m.f[i].footR = r.m.f[i].footR + d;
    }
  };
  for (const V3 mid : {V3{0, 0, 0}, V3{0, 0, 3.9f}, V3{0, 0, -3.9f}, V3{4.2f, 0, 0}}) {
    Rig r(2.5f, false);
    together(r, mid);
    r.Run(2.8f);
    CHECK(r.Count(Ev::Wakare, 0) == 0);
    r.Run(0.4f);
    CHECK(r.Count(Ev::Wakare, 0) == 1);
    r.Down(0, kW);
    r.Down(1, kLmb);
    r.Run(0.6f);
    CHECK(r.m.f[1].act == Act::Kamae);  // đang tách thì chưa ai được làm gì
    r.Up(0, kW);
    r.Up(1, kLmb);
    r.Run(0.5f);
    CHECK(r.Count(Ev::Hajime, 0) == 1);
    CHECK(r.m.Distance() > 2.5f && r.m.Distance() < 2.9f);
    CHECK(r.Count(Ev::Hansoku, 0) + r.Count(Ev::Hansoku, 1) == 0);
    CHECK(r.m.Live());
  }
  Rig r(2.5f, false);  // có người đánh thì tính lại từ đầu
  together(r, {0, 0, 0});
  r.Run(2.0f);
  r.Strike(0, kUp, kS);
  r.Run(1.2f);
  CHECK(r.Count(Ev::Wakare, 0) == 0);
}

static void T22_JogaiNeedsWholeFoot() {
  Rig r(2.4f);
  const float half = r.m.tune.courtHalf;
  const auto stand = [&](float x) {
    const V3 d{x - r.m.f[0].pos.x, 0, 0};
    r.m.f[0].pos = r.m.f[0].pos + d;
    r.m.f[0].footL = r.m.f[0].footL + d;
    r.m.f[0].footR = r.m.f[0].footR + d;
    r.Tick();
  };
  stand(half - 0.08f);   // bàn chân phải đè lên vạch
  CHECK(r.Count(Ev::Hansoku) == 0);
  stand(half + 0.05f);   // bàn chân phải ra hẳn ngoài
  CHECK(r.Count(Ev::Hansoku, 0) == 1);
}

static void T17_AiLadder() {
  int win[3] = {0, 0, 0};
  const int games = 24;
  float secs = 0;
  int pts = 0;
  for (int g = 0; g < games; ++g) {
    Match m;
    Ai lo, hi;
    lo.rank = 2; hi.rank = 10;
    lo.Reset(100u + static_cast<unsigned>(g)); hi.Reset(900u + static_cast<unsigned>(g));
    m.f[0].footEarly = lo.FootEarly();
    m.f[1].footEarly = hi.FootEarly();
    m.Reset(false);
    int t = 0;
    for (; t < 120 * 400 && m.phase != Phase::Over; ++t) m.Tick(lo.Think(m, 0), hi.Think(m, 1));
    secs += static_cast<float>(t) / 120.0f;
    pts += m.f[0].ippon + m.f[1].ippon;
    ++win[m.winner < 0 ? 2 : m.winner];
  }
  std::printf("  %s gap %s, %d tran: thua %d thang %d, chua xong %d, trung binh %.0f giay, %.1f ippon\n", RankName(2), RankName(10), games, win[1], win[0], win[2], static_cast<double>(secs / games), static_cast<double>(pts) / games);
  CHECK(win[1] > win[0] * 2);
  CHECK(win[2] <= 2);
}

static void T18_Deterministic() {
  float x[2] = {0, 0};
  for (int k = 0; k < 2; ++k) {
    Match m;
    Ai a, b;
    a.Reset(5); b.Reset(6);
    m.Reset(false);
    for (int t = 0; t < 120 * 30; ++t) m.Tick(a.Think(m, 0), b.Think(m, 1));
    x[k] = m.f[0].pos.x + 3 * m.f[1].pos.z + m.f[0].sta;
  }
  CHECK(x[0] == x[1]);
}

// Mục L: lưu một đòn thành gói, nạp lại tua trùng từng khớp; gói hỏng/cụt đều bị từ chối.
static void T27_SaveLoadMove() {
  static Recorder rec, back;
  static unsigned char pack[40000];
  int moves = 0;
  for (unsigned int seed = 1; seed <= 3; ++seed) {
    Match m; Ai a, b;
    a.rank = 5 + static_cast<int>(seed); b.rank = 7;
    a.Reset(seed * 31u); b.Reset(seed * 17u);
    m.Reset(false); rec.Start();
    for (int n = 0, after = 0; n < 120 * 400 && after < 180; ++n) {
      const Input x = a.Think(m, 0), y = b.Think(m, 1);
      rec.Before(m); m.Tick(x, y); rec.After(m, x, y);
      Event e; while (m.PollEvent(e)) {}
      after += m.phase == Phase::Over;
    }
    for (int i = 0; i < rec.Count(); ++i) {
      const int n = rec.Save(i, pack, 40000);
      CHECK(n > 1000 && n <= 40000);
      if (!n) continue;
      ++moves;
      CHECK(back.Load(pack, n));
      CHECK(back.Count() == 1);
      static Player p0, p1;
      p0.Open(rec, i, 10.0f); p1.Open(back, 0, 10.0f);
      bool same = true;
      while (true) {
        const bool t0 = p0.Tick(), t1 = p1.Tick();
        if (t0 != t1) { same = false; break; }
        if (!t0) break;
        for (int f = 0; f < 2; ++f)
          same &= p0.m.f[f].pos.x == p1.m.f[f].pos.x && p0.m.f[f].pos.z == p1.m.f[f].pos.z &&
                  p0.m.f[f].pose.el == p1.m.f[f].pose.el && p0.m.f[f].yaw == p1.m.f[f].yaw;
      }
      CHECK(same);
      // Đổi một byte bất kỳ (mẫu theo bước) hoặc cắt cụt: Load phải false và không đụng dữ liệu cũ.
      for (int at = 0; at < n; at += 97) {
        pack[at] ^= 0x5a;
        CHECK(!back.Load(pack, n));
        pack[at] ^= 0x5a;
      }
      for (int cut = 0; cut < n; cut += 131) CHECK(!back.Load(pack, cut));
      CHECK(back.Count() == 1);
    }
  }
  std::printf("  luu-nap %d don cua ba tran\n", moves);
  CHECK(moves >= 3);
}

int main() {
  const struct { const char* n; void (*f)(); } all[] = {
      {"01 giữ chuột trái hiện vòng seme", T01_SemeRingShows},
      {"02 chỉ ra khỏi vòng mới đánh", T02_OnlyLeavingRingStrikes},
      {"03 hướng kéo ra đúng đòn", T03_Directions},
      {"04 seme lâu thì chậm, hết thì trễ", T04_LongSemeSlowsThenDelays},
      {"05 chuột phải không giữ được", T05_GuardCannotBeHeld},
      {"06 từ seme sang đỡ, chậm và khóa", T06_SemeIntoGuard},
      {"07a đỡ sớm, muộn, hoàn hảo", T07a_GuardTiming},
      {"07b đỡ sớm thì bị đổi đòn, đòn giả", T07b_AttackerChangesOnEarlyGuard},
      {"07c phản đòn theo từng thế đỡ", T07c_CountersDifferByGuard},
      {"08 bộ pháp và đúp phím", T08_Footwork},
      {"09 fumikomi và zanshin đúng hướng", T09_FumikomiFollowsKey},
      {"10 tự hướng kiếm, mất dấu khi né", T10_SwordTracksAndLosesDodger},
      {"ippon đủ năm điều", T11_IpponNeedsAllFive},
      {"mọi đòn đều ghi được điểm", T11b_EveryLineScores},
      {"luật trận", T12_MatchRules},
      {"harai trong vòng", T13_HaraiInsideRing},
      {"12 máy quay thấy hai kiếm", T14_CameraSeesBothSwords},
      {"khung xương lành lặn", T15_PoseIsSound},
      {"kiếm chạm đúng chỗ trên hình", T16_SwordTouchesWhereScored},
      {"máy hạng cao thắng hạng thấp", T17_AiLadder},
      {"chạy lại ra y hệt", T18_Deterministic},
      {"hình thể: chudan đúng giáo trình", T19_ChudanForm},
      {"hình thể: đòn, chân và zanshin đúng giáo trình", T20_StrikeForm},
      {"trình diễn đủ mọi động tác", T21_DemoPlaysEveryMove},
      {"jogai khi cả bàn chân ra ngoài", T22_JogaiNeedsWholeFoot},
      {"đi qua nhau không chồng lên nhau", T23_BodiesNeverMerge},
      {"xem lại đúng y như lúc đấu", T24_ReplayIsExact},
      {"men trái và men phải", T25_SayuMen},
      {"áp sát quá lâu thì wakare", T26_Wakare},
      {"lưu một đòn rồi nạp lại", T27_SaveLoadMove},
  };
  int bad = 0;
  for (const auto& t : all) {
    const int before = gFail;
    gName = t.n;
    t.f();
    const bool ok = gFail == before;
    bad += !ok;
    std::printf("%s %s\n", ok ? "DAT " : "HONG", t.n);
  }
  std::printf("\n%d bai, %d hong, %d phep kiem\n", static_cast<int>(sizeof(all) / sizeof(all[0])), bad, gCheck);
  return bad == 0 ? 0 : 1;
}
