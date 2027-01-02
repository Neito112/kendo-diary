// Cửa nối lõi trận đấu với trình duyệt. Không chứa luật chơi nào.
#include "kendo/Ai.h"
#include "kendo/Demo.h"
#include "kendo/Match.h"
#include "kendo/Replay.h"

using namespace kendo;

#define KD_EXPORT(name) extern "C" __attribute__((export_name(#name))) auto name

extern "C" void* memcpy(void* d, const void* s, unsigned long n) {
  auto* a = static_cast<unsigned char*>(d);
  const auto* b = static_cast<const unsigned char*>(s);
  while (n--) *a++ = *b++;
  return d;
}
extern "C" void* memset(void* d, int v, unsigned long n) {
  auto* a = static_cast<unsigned char*>(d);
  while (n--) *a++ = static_cast<unsigned char>(v);
  return d;
}

static Match gMatch;
static Demo gDemo;
static bool gShowing = false;  // đang trình diễn từng động tác
static Ai gAi[2];
static Recorder gRec;
static Player gPlay;
static bool gReel = false;
static bool gRecord = false;  // ghi lại cả khi tập, để quay chậm lượt hỏng (kd_record)
static int gShot = 0;
static const Match& Seen() { return gReel ? gPlay.m : gMatch; }
static Camera gCam;
static bool gAuto = false;
static Input gIn;
static unsigned int gHeld = 0;
static float gAcc = 0.0f;
static Input gShow;  // phím và chuột của kiếm thủ đỏ kể từ lần đọc trước, để vẽ lên màn hình
static V3 gPrev[2][kJointCount], gNow[2][kJointCount];
static float gPose[2 * kJointCount * 3];
static float gState[80];
static int gEvent[4];

static void Snap() {
  for (int i = 0; i < 2; ++i) SolveSkeleton(Seen().f[i], gNow[i]);
}

// mode: 0 đấu, 1 tập đỡ, 2 tập đòn, 3 xem máy đấu máy
KD_EXPORT(kd_start)(int mode, int rank, int rank2, int seed, int nitou) -> void {
  gAuto = mode == 3;
  gReel = false;
  gShowing = false;
  gAi[1].mode = mode == 1 ? AiMode::Feeder : (mode == 2 ? AiMode::Dummy : AiMode::Duel);
  gAi[1].rank = rank;
  gAi[0].mode = AiMode::Duel;
  gAi[0].rank = rank2;
  gAi[0].Reset(static_cast<unsigned int>(seed));
  gAi[1].Reset(static_cast<unsigned int>(seed) * 7u + 3u);
  gMatch.f[0].footEarly = gAuto ? gAi[0].FootEarly() : 0.0f;
  gMatch.f[1].footEarly = gAi[1].FootEarly();
  gMatch.f[1].stance = nitou != 0 ? Stance::Nitou : Stance::Chudan;
  gMatch.Reset(mode == 1 || mode == 2);
  gRec.Start();
  gIn = Input();
  gHeld = 0;
  gShow = Input();
  gAcc = 0.0f;
  gCam.started = false;
  Snap();
  for (int i = 0; i < 2; ++i)
    for (int k = 0; k < kJointCount; ++k) gPrev[i][k] = gNow[i][k];
}
// Trình diễn động tác thứ i. Trả về số giây ở tốc độ thật.
KD_EXPORT(kd_demo)(int i) -> float {
  kd_start(2, 0, 0, 1, 0);
  gShowing = true;
  gDemo.Start(gMatch, i);
  gMatch.f[1].footEarly = 0.0f;
  UpdateCamera(gCam, gMatch, 0, Match::kDt);
  Snap();
  for (int f = 0; f < 2; ++f)
    for (int k = 0; k < kJointCount; ++k) gPrev[f][k] = gNow[f][k];
  return DemoAt(i).length;
}
KD_EXPORT(kd_demo_t)() -> float { return gDemo.t; }
KD_EXPORT(kd_demo_count)() -> int { return DemoCount(); }
KD_EXPORT(kd_demo_name)(int i) -> const char* { return DemoAt(i).name; }
KD_EXPORT(kd_demo_note)(int i) -> const char* { return DemoAt(i).note; }
KD_EXPORT(kd_call_name)(int l) -> const char* { return CallName(static_cast<Line>(l)); }
KD_EXPORT(kd_key)(int key, int down) -> void {
  const unsigned int k = static_cast<unsigned int>(key);
  if (down != 0) {
    if ((gHeld & k) == 0u) gIn.pressed |= k;
    gHeld |= k;
  } else {
    if ((gHeld & k) != 0u) gIn.released |= k;
    gHeld &= ~k;
  }
}
KD_EXPORT(kd_mouse)(float dx, float dy) -> void {
  gIn.dx += dx;
  gIn.dy += dy;
}
KD_EXPORT(kd_step)(float dt) -> void {
  gAcc += MinF(dt, 0.1f);
  while (gAcc >= Match::kDt) {
    gAcc -= Match::kDt;
    gIn.held = gHeld;
    Input a, b;
    if (gShowing) {
      gDemo.Think(gMatch, a, b);
    } else {
      b = gAi[1].Think(gMatch, 1);
      a = gAuto ? gAi[0].Think(gMatch, 0) : gIn;
    }
    gShow.held = a.held;
    gShow.pressed |= a.pressed;
    gShow.dx += a.dx;
    gShow.dy += a.dy;
    const bool rec = !gMatch.practice || gRecord;
    if (rec) gRec.Before(gMatch);
    gMatch.Tick(a, b);
    if (rec) gRec.After(gMatch, a, b);
    // Ghi khi tập thì thỉnh thoảng bắt đầu lại lúc hai bên đang chudan, kẻo gói tua phình vô hạn.
    if (gRecord && gMatch.practice && gMatch.f[0].act == Act::Kamae && gMatch.f[1].act == Act::Kamae &&
        (gRec.Ticks() > 300 * 120 || gRec.Count() > 30)) gRec.Start();
    gIn = Input();
    for (int i = 0; i < 2; ++i)
      for (int k = 0; k < kJointCount; ++k) gPrev[i][k] = gNow[i][k];
    Snap();
    UpdateCamera(gCam, gMatch, 0, Match::kDt);
  }
}
// Tín hiệu bấm mà lõi thật sự nhận: đang giữ, vừa ấn, chuột đi bao nhiêu. Đọc xong thì xóa phần cộng dồn.
KD_EXPORT(kd_input)() -> float* {
  static float r[4];
  r[0] = static_cast<float>(gShow.held);
  r[1] = static_cast<float>(gShow.pressed);
  r[2] = gShow.dx;
  r[3] = gShow.dy;
  gShow.pressed = 0;
  gShow.dx = gShow.dy = 0.0f;
  return r;
}
KD_EXPORT(kd_pose)() -> float* {
  const float a = gAcc / Match::kDt;
  float* o = gPose;
  for (int i = 0; i < 2; ++i) {
    for (int k = 0; k < kJointCount; ++k) {
      const bool jump = Len(gNow[i][k] - gPrev[i][k]) > 0.6f;
      const V3 p = jump ? gNow[i][k] : LerpV(gPrev[i][k], gNow[i][k], a);
      *o++ = p.x;
      *o++ = p.y;
      *o++ = p.z;
    }
  }
  return gPose;
}
KD_EXPORT(kd_state)() -> float* {
  float* o = gState;
  const auto put = [&o](float v) { *o++ = v; };
  put(static_cast<float>(gMatch.phase));
  put(gMatch.phaseT);
  put(gMatch.clock);
  put(static_cast<float>(gMatch.winner));
  put(gMatch.Distance());
  put(gCam.pos.x); put(gCam.pos.y); put(gCam.pos.z);
  put(gCam.look.x); put(gCam.look.y); put(gCam.look.z);
  put(gCam.fov);
  for (int i = 0; i < 2; ++i) {
    o = gState + 12 + i * 24;
    const Fighter& f = Seen().f[i];
    put(static_cast<float>(f.act));
    put(f.actT);
    put(f.sta);
    put(f.exhausted ? 1.0f : 0.0f);
    put(f.ring.x); put(f.ring.y);
    put(static_cast<float>(f.strike.line));
    put(f.strike.contact);
    put(f.strike.dir.x); put(f.strike.dir.y);
    put(static_cast<float>(f.guard));
    put(f.guardRise);
    put(f.lockFlash);
    put(static_cast<float>(f.ippon));
    put(static_cast<float>(f.hansoku));
    put(static_cast<float>(f.step.kind));
    put(f.strike.counter ? 1.0f : 0.0f);
    put(f.strike.resolved ? 1.0f : 0.0f);
    put(f.pos.x); put(f.pos.z);
  }
  return gState;
}
KD_EXPORT(kd_event)() -> int* {
  Event e;
  if (!(gReel ? gPlay.m : gMatch).PollEvent(e)) return nullptr;
  gEvent[0] = static_cast<int>(e.type);
  gEvent[1] = e.who;
  gEvent[2] = e.a;
  gEvent[3] = e.b;
  return gEvent;
}
// Bản chấm của đòn gần nhất: đường kiếm, kỹ thuật, cờ, kết quả, chạm ở đâu, đặc biệt
KD_EXPORT(kd_judge)(int who) -> float* {
  static float r[9];
  const JudgeReport& j = gMatch.last[who];
  r[0] = static_cast<float>(j.line);
  r[1] = static_cast<float>(j.technique);
  r[2] = static_cast<float>(j.flags);
  r[3] = static_cast<float>(j.result);
  r[4] = j.bladeAt;
  r[5] = static_cast<float>(j.special);
  r[6] = j.age;
  r[7] = static_cast<float>(j.side);
  r[8] = static_cast<float>(j.against);
  return r;
}
// Tua lại đòn hay. kd_reel_pick chọn các đòn, kd_reel_open mở một đòn với một góc máy, kd_reel_step chạy tới.
static int gPick[Recorder::kMaxMoments];
KD_EXPORT(kd_reel_pick)(int max) -> int { return gRec.Pick(gPick, max > 8 ? 8 : max); }
KD_EXPORT(kd_reel_all)() -> int {
  for (int i = 0; i < gRec.Count(); ++i) gPick[i] = i;
  return gRec.Count();
}
KD_EXPORT(kd_reel_what)(int i) -> float* {
  static float r[19];
  const Moment& w = gRec.At(gPick[i]);
  const auto rel = [&w](int tick) { return static_cast<float>(tick - w.hit) * Match::kDt; };
  r[0] = static_cast<float>(w.kind);
  r[1] = static_cast<float>(w.who);
  r[2] = static_cast<float>(w.line);
  r[3] = static_cast<float>(w.technique);
  r[4] = static_cast<float>(w.special);
  r[5] = static_cast<float>(w.flags);
  r[6] = static_cast<float>(w.count);
  r[7] = w.clock;
  r[8] = w.bladeAt;
  r[9] = w.aimErr / kDeg;
  r[10] = w.footOff;
  r[11] = w.brokeAt;
  r[12] = w.need;
  r[13] = rel(w.from);
  r[14] = rel(w.ready);
  r[15] = rel(w.began);
  r[16] = rel(w.to < gRec.Ticks() ? w.to : gRec.Ticks());
  r[17] = static_cast<float>(w.side);
  r[18] = static_cast<float>(w.against);
  return r;
}
static void ReelSnap(float dt) {
  Snap();
  gPlay.View(gCam, gShot, dt);
}
KD_EXPORT(kd_reel_open)(int i, int shot, float lead) -> void {
  gReel = true;
  gShot = shot;
  gAcc = 0.0f;
  gPlay.Open(gRec, gPick[i], lead);
  ReelSnap(0.0f);
  for (int f = 0; f < 2; ++f)
    for (int k = 0; k < kJointCount; ++k) gPrev[f][k] = gNow[f][k];
}
// dt là thời gian ngoài đời. Trả về giây so với lúc chạm, hoặc 99 khi hết.
KD_EXPORT(kd_reel_step)(float dt, int slowPass) -> float {
  gAcc += MinF(dt, 0.1f) * ReplaySpeed(gPlay.Rel(), slowPass != 0);
  while (gAcc >= Match::kDt) {
    gAcc -= Match::kDt;
    for (int i = 0; i < 2; ++i)
      for (int k = 0; k < kJointCount; ++k) gPrev[i][k] = gNow[i][k];
    if (!gPlay.Tick()) {
      gAcc = 0.0f;
      return 99.0f;
    }
    Snap();
  }
  gPlay.View(gCam, gShot, dt);
  return gPlay.Rel();
}
// Đứng ở đúng một thời điểm so với lúc chạm, tới hay lùi đều được.
KD_EXPORT(kd_reel_seek)(float rel, int shot) -> void {
  gShot = shot;
  const float at = static_cast<float>(gPlay.What().hit) + rel / Match::kDt;
  const int tick = static_cast<int>(at);
  const auto keep = [] {
    for (int f = 0; f < 2; ++f)
      for (int k = 0; k < kJointCount; ++k) gPrev[f][k] = gNow[f][k];
  };
  if (gPlay.At() != tick + 1) {
    if (gPlay.At() > tick + 1 || gPlay.At() < tick - 60) gPlay.Seek(tick - 1);
    while (gPlay.At() <= tick) {
      Snap();
      keep();
      if (!gPlay.Tick()) break;
    }
    Snap();
  }
  gAcc = (at - static_cast<float>(tick)) * Match::kDt;
  gPlay.Steady();
  gPlay.View(gCam, shot, 0.0f);
}
static unsigned char gReelBuf[40000];
KD_EXPORT(kd_reel_buffer)() -> unsigned char* { return gReelBuf; }
KD_EXPORT(kd_reel_export)(int i) -> int { return gRec.Save(gPick[i], gReelBuf, 40000); }
KD_EXPORT(kd_reel_import)(int n) -> int {
  if (n < 0 || n > 40000) return 0;
  if (!gRec.Load(gReelBuf, n)) return 0;
  gPick[0] = 0;
  return 1;
}
KD_EXPORT(kd_reel_close)() -> void {
  gReel = false;
  gCam.started = false;
  gAcc = 0.0f;
  Snap();
  for (int f = 0; f < 2; ++f)
    for (int k = 0; k < kJointCount; ++k) gPrev[f][k] = gNow[f][k];
  UpdateCamera(gCam, gMatch, 0, Match::kDt);
}
KD_EXPORT(kd_camera)(float side, float zoom, int first, float fovFirst) -> void {
  gCam.sideGoal = side;
  gCam.zoom = zoom;
  gCam.first = first != 0;
  gCam.fovFirst = fovFirst;
}
KD_EXPORT(kd_tune_count)() -> int {
  int n = 0;
  TuningTable(n);
  return n;
}
KD_EXPORT(kd_tune_key)(int i) -> const char* { int n; return TuningTable(n)[i].key; }
KD_EXPORT(kd_tune_label)(int i) -> const char* { int n; return TuningTable(n)[i].label; }
KD_EXPORT(kd_tune_lo)(int i) -> float { int n; return TuningTable(n)[i].lo; }
KD_EXPORT(kd_tune_hi)(int i) -> float { int n; return TuningTable(n)[i].hi; }
KD_EXPORT(kd_tune_get)(int i) -> float { int n; return gMatch.tune.*(TuningTable(n)[i].field); }
KD_EXPORT(kd_tune_set)(int i, float v) -> void { int n; gMatch.tune.*(TuningTable(n)[i].field) = v; }
KD_EXPORT(kd_match_seconds)(float s) -> void { gMatch.tune.matchSeconds = s; }
KD_EXPORT(kd_line_name)(int l) -> const char* { return LineName(static_cast<Line>(l), gMatch.tune.swapDou > 0.5f); }
KD_EXPORT(kd_stroke_name)(int l, int tech, int special, int side, int against) -> const char* {
  return StrokeName(static_cast<Line>(l), tech, special, side, static_cast<Line>(against));
}
KD_EXPORT(kd_counter_name)(int i) -> const char* { return CounterName(i); }
KD_EXPORT(kd_counter_index)(int guard, int right) -> int { return CounterIndex(static_cast<Line>(guard), right != 0); }
KD_EXPORT(kd_rank_name)(int r) -> const char* { return RankName(r); }
KD_EXPORT(kd_drag_x)(int l) -> float { return DragFromLine(static_cast<Line>(l), gMatch.tune.swapDou > 0.5f).x; }
KD_EXPORT(kd_drag_y)(int l) -> float { return DragFromLine(static_cast<Line>(l), gMatch.tune.swapDou > 0.5f).y; }

// Phòng tập: đặt đường kiếm người máy sẽ đánh (0 là trộn), cự ly bắt đầu, và ghi lại khi tập.
KD_EXPORT(kd_feed)(int line) -> void { gAi[1].feed = static_cast<Line>(line); }
KD_EXPORT(kd_gap)(float gap) -> void { gMatch.SetGap(gap); Snap(); }
KD_EXPORT(kd_record)(int on) -> void { gRecord = on != 0; if (gRecord) gRec.Start(); }
