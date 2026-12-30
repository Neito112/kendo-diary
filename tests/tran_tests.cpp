// Bài chấm việc "góc nhìn, tên đòn" của lõi. Người nhận việc không sửa tệp này. Mô tả: docs/giao-viec/tran.md
// Chạy: cmake -S tests -B build && cmake --build build --target tran_goc tran_ten, rồi chạy từng tệp.
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstring>
#include <string>
#include <vector>
#include "kendo/Ai.h"
#include "kendo/Demo.h"
#include "kendo/Match.h"
using namespace kendo;
static int bad = 0, all = 0;
static void Check(bool ok, const char* name, const char* got) {
  ++all;
  bad += !ok;
  std::printf("%s [%s] %s%s%s\n", ok ? "DAT " : "HONG", TRAN_TEN ? "ten" : "goc", name, *got ? ": " : "", got);
}
static std::string F(const char* f, double a, double b = 0, double c = 0) { char s[200]; std::snprintf(s, sizeof s, f, a, b, c); return s; }

#if !TRAN_TEN
// ---------- Góc máy: bắn tia từ mắt máy tới cổ tay phải đối thủ và tới hai lưỡi kiếm, đếm phần không bị che
struct Cap { V3 a, b; float r; int own; };
static bool Hit(V3 o, V3 e, const Cap& c) {
  const V3 d1 = e - o, d2 = c.b - c.a, r = o - c.a;
  const float a = Dot(d1, d1), ee = Dot(d2, d2), f = Dot(d2, r), cc = Dot(d1, r);
  float s, t;
  if (ee < 1e-8f) { t = 0; s = ClampF(-cc / a, 0, 1); }
  else {
    const float b = Dot(d1, d2), den = a * ee - b * b;
    s = den > 1e-9f ? ClampF((b * f - cc * ee) / den, 0, 1) : 0;
    t = (b * s + f) / ee;
    if (t < 0) { t = 0; s = ClampF(-cc / a, 0, 1); } else if (t > 1) { t = 1; s = ClampF((b - cc) / a, 0, 1); }
  }
  const V3 q = (o + d1 * s) - (c.a + d2 * t);
  return Dot(q, q) < c.r * c.r && s < 0.985f;
}
struct Tally { double n = 0, kote = 0, px = 0, mine = 0, theirs = 0, men = 0, koteLow = 0, mineLow = 0, theirsLow = 0; };
struct View { Tally far, near, strike; std::vector<float> yaw, pitch; double x = 0, mx = 0, frames = 0, cut = 0; float lo = 9, hi = 0; };
static void Look(const Camera& c, const V3 j[2][kJointCount], bool first, Tally* const* out, int outs, View& v) {
  Cap k[26]; int n = 0;
  for (int i = 0; i < 2; ++i) {
    const auto A = [&](int a, int b, float r, int own) { k[n++] = {j[i][a], j[i][b], r, own + i * 10}; };
    if (!(first && i == 0)) { A(jPelvis, jChest, .15f, 1); A(jShL, jShR, .075f, 1); A(jNeck, jHead, .11f, 1); }
    A(jShL, jElL, .047f, 2); A(jElL, jHaL, .046f, 2); A(jHaL, jHaL, .052f, 2);
    A(jShR, jElR, .047f, 3); A(jElR, jHaR, .046f, 4); A(jHaR, jHaR, .052f, 4);
    A(jHipL, jKnL, .07f, 5); A(jHipR, jKnR, .07f, 5); A(jButt, jTip, .013f, 6); A(jTsuba, jTsuba, .035f, 6);
  }
  const V3 f = Norm(c.look - c.pos), r = Norm(Cross(f, V3{0, 1, 0})), u = Cross(r, f);
  const float ty = std::tan(c.fov * .5f * kDeg), tx = ty * 16 / 9;
  const auto seen = [&](V3 p, int skip) {
    const V3 d = p - c.pos; const float z = Dot(d, f);
    if (z < .05f || std::fabs(Dot(d, r)) > z * tx * .97f || std::fabs(Dot(d, u)) > z * ty * .97f) return 0.0;
    for (int i = 0; i < n; ++i) if (k[i].own != skip && Hit(c.pos, p, k[i])) return 0.0;
    return 1.0;
  };
  const V3 *o = j[1], ax = Norm(o[jHaR] - o[jElR]), side = Norm(Cross(ax, Norm(o[jHaR] - c.pos)));
  double kote = 0, mine = 0, theirs = 0;
  for (float t : {.55f, .7f, .85f, 1.f}) for (float w : {-.7f, 0.f, .7f}) kote += seen(LerpV(o[jElR], o[jHaR], t) + side * (w * .046f), 14) / 12;
  for (int i = 0; i < 16; ++i) { mine += seen(LerpV(j[0][jTsuba], j[0][jTip], (i + .5f) / 16), 6) / 16; theirs += seen(LerpV(o[jTsuba], o[jTip], (i + .5f) / 16), 16) / 16; }
  const auto P = [&](V3 p, float& x, float& y) { const V3 d = p - c.pos; const float z = MaxF(.05f, Dot(d, f)); x = Dot(d, r) / z / ty * 360; y = Dot(d, u) / z / ty * 360; };
  float x, y, x2, y2; P(o[jHaR], x, y); P(LerpV(o[jElR], o[jHaR], .45f), x2, y2);
  const double px = std::hypot(x - x2, y - y2) * kote, men = seen(o[jHead], 11);
  for (int i = 0; i < outs; ++i) { Tally& t = *out[i]; t.n++; t.kote += kote; t.px += px; t.mine += mine; t.theirs += theirs; t.men += men; t.koteLow += kote < .5; t.mineLow += mine < .75; t.theirsLow += theirs < .75; }
  P(o[jHead] + V3{0, .14f, 0}, x, y); P(j[0][jHead] + V3{0, .14f, 0}, x2, y2);
  v.x += 50 + x / 12.8; v.mx += 50 + x2 / 12.8; v.frames++; v.cut += y > 335 || std::fabs(x) > 600 || (!first && (y2 > 353 || std::fabs(x2) > 600));
}
static View Watch(float side, bool first) {
  View v;
  for (const auto& rk : {std::pair<int, int>{5, 5}, {8, 8}, {10, 9}}) {
    Match m; Ai a, b; Camera c;
    if (side != 0) c.sideGoal = side; // 0: để đúng mặc định của lõi
    c.first = first;
    a.rank = rk.first; b.rank = rk.second; a.Reset(7 + rk.first); b.Reset(31 + rk.second); m.Reset(false);
    V3 was; bool on = false;
    for (int t = 0; t < 120 * 150; ++t) {
      m.Tick(a.Think(m, 0), b.Think(m, 1));
      Event e; while (m.PollEvent(e)) {}
      if (m.phase == Phase::Over) m.Reset(false);
      UpdateCamera(c, m, 0, Match::kDt);
      if (!(m.phase == Phase::Fight || m.phase == Phase::Encho)) { on = false; continue; }
      const V3 f = Norm(c.look - c.pos);
      if (on) { v.pitch.push_back(std::fabs(std::asin(f.y) - std::asin(was.y)) / kDeg * 120); v.yaw.push_back(std::fabs(WrapAngle(std::atan2(f.x, -f.z) - std::atan2(was.x, -was.z))) / kDeg * 120); }
      was = f; on = true; v.lo = MinF(v.lo, c.pos.y); v.hi = MaxF(v.hi, c.pos.y);
      if (t % 9) continue;
      V3 j[2][kJointCount];
      for (int i = 0; i < 2; ++i) SolveSkeleton(m.f[i], j[i]);
      const bool close = DistXZ(m.f[0].pos, m.f[1].pos) < 1.35f;
      Tally* out[2] = {close ? &v.near : &v.far, &v.strike};
      Look(c, j, first, out, m.f[0].act == Act::Strike && !close ? 2 : 1, v);
    }
  }
  return v;
}
static double P(std::vector<float>& v, double q) { std::sort(v.begin(), v.end()); return v[static_cast<size_t>((v.size() - 1) * q)]; }
int main() {
  View l = Watch(0, false), o = Watch(1, false), s = Watch(0, true);
  const auto pc = [](double a, const Tally& t) { return 100 * a / t.n; };
  Check(Camera().sideGoal < 0, "mặc định máy đứng bên trái người chơi, phía tay phải đối thủ", "");
  Check(pc(l.far.kote, l.far) >= 95 && l.far.px / l.far.n >= 28, "sau vai: thấy kote phải đối thủ và đủ to", F("thấy %.0f%% (cần 95), dài %.0f điểm ảnh ở 720p (cần 28)", pc(l.far.kote, l.far), l.far.px / l.far.n).c_str());
  Check(pc(l.far.mine, l.far) >= 97.5 && pc(l.far.theirs, l.far) >= 97.5, "sau vai: thấy trọn hai lưỡi kiếm", F("mình %.1f%%, đối thủ %.1f%% (cần 97,5)", pc(l.far.mine, l.far), pc(l.far.theirs, l.far)).c_str());
  Check(pc(l.near.mine, l.near) >= 80 && pc(l.near.theirs, l.near) >= 90 && pc(l.near.kote, l.near) >= 80, "áp sát: máy nhấc lên để không bị che", F("mình %.0f%% (80), đối thủ %.0f%% (90), kote %.0f%% (80)", pc(l.near.mine, l.near), pc(l.near.theirs, l.near), pc(l.near.kote, l.near)).c_str());
  Check(l.x / l.frames > 36 && l.x / l.frames < 50 && l.mx / l.frames > 55 && l.cut / l.frames < .02, "sau vai: đối thủ gần giữa khung, không ai bị cắt đầu", F("đối thủ ở %.0f%%, mình ở %.0f%% chiều ngang, cắt %.1f%%", l.x / l.frames, l.mx / l.frames, 100 * l.cut / l.frames).c_str());
  Check(pc(o.far.mine, o.far) >= 97.5 && pc(o.far.theirs, o.far) >= 97 && o.x / o.frames > 50, "bấm C sang phải vẫn thấy trọn hai kiếm", F("mình %.1f%%, đối thủ %.1f%%", pc(o.far.mine, o.far), pc(o.far.theirs, o.far)).c_str());
  Check(pc(s.far.kote, s.far) >= 60 && pc(s.far.theirs, s.far) >= 55 && pc(s.far.men, s.far) >= 86, "thứ nhất: kiếm mình không che kín kiếm và kote đối thủ", F("kote %.0f%% (60), kiếm đối thủ %.0f%% (55), men %.0f%% (86)", pc(s.far.kote, s.far), pc(s.far.theirs, s.far), pc(s.far.men, s.far)).c_str());
  Check(pc(s.strike.men, s.strike) >= 66, "thứ nhất: lúc mình đánh vẫn thấy men đối thủ", F("%.0f%% (cần 66)", pc(s.strike.men, s.strike)).c_str());
  Check(s.hi - s.lo < .04f && P(s.pitch, .995) < 36 && P(s.yaw, .995) <= 205, "thứ nhất: đầu không nhún, máy không giật", F("mắt lên xuống %.1f cm (4), dọc %.0f độ/giây (36), ngang %.0f (205)", 100 * (s.hi - s.lo), P(s.pitch, .995), P(s.yaw, .995)).c_str());
#else
// ---------- Tên đòn
static bool Is(const char* a, const char* b) { return a && !std::strcmp(a, b); }
int main() {
  constexpr Line kNo = Line::None;
  struct Row { Line line; int tech, special, side; Line against; const char* want; };
  const int menMen = CounterIndex(Line::Men, false) + 1, douHi = CounterIndex(Line::DouHidari, false) + 1;
  const Row rows[] = {
      {Line::Men, 0, 0, 0, kNo, "Men"}, {Line::KoteMigi, 0, 0, 0, kNo, "Kote"}, {Line::KoteHidari, 0, 0, 0, kNo, "Hidari-kote"},
      {Line::DouMigi, 0, 0, 0, kNo, "Dou"}, {Line::DouHidari, 0, 0, 0, kNo, "Gyaku-dou"}, {Line::Tsuki, 0, 0, 0, kNo, "Tsuki"},
      {Line::Men, 0, 0, 1, kNo, "Migi-men"}, {Line::Men, 0, 0, 2, kNo, "Hidari-men"},
      {Line::Men, 0, 1, 0, kNo, "Debana-men"}, {Line::KoteMigi, 0, 1, 0, kNo, "Debana-kote"},
      {Line::DouMigi, 0, 1, 0, kNo, "Dou"}, {Line::Tsuki, 0, 1, 0, kNo, "Tsuki"}, {Line::DouHidari, 0, 1, 0, kNo, "Gyaku-dou"},
      {Line::DouMigi, 0, 3, 0, Line::Men, "Men-nuki-dou"}, {Line::Men, 0, 3, 0, Line::Men, "Men-nuki-men"}, {Line::KoteMigi, 0, 3, 0, Line::Men, "Men-nuki-kote"},
      {Line::Men, 0, 3, 0, Line::KoteMigi, "Kote-nuki-men"}, {Line::DouMigi, 0, 3, 0, Line::Tsuki, "Dou"}, {Line::Tsuki, 0, 3, 0, Line::Men, "Tsuki"},
      {Line::Men, 0, 4, 0, kNo, "Hiki-men"}, {Line::KoteMigi, 0, 4, 0, kNo, "Hiki-kote"}, {Line::DouMigi, 0, 4, 0, kNo, "Hiki-dou"}, {Line::Tsuki, 0, 4, 0, kNo, "Tsuki"},
      {Line::Men, menMen, 1, 0, Line::Men, "Men-kaeshi-men"}, {Line::Men, douHi, 4, 0, Line::DouHidari, "Gyaku-dou-kaeshi-men"},
  };
  std::string wrong;
  for (const Row& r : rows) { const char* n = StrokeName(r.line, r.tech, r.special, r.side, r.against); if (!Is(n, r.want)) wrong += std::string(wrong.empty() ? "" : "; ") + "cần " + r.want + ", ra " + (n ? n : "null"); }
  Check(wrong.empty(), "StrokeName ra đúng tên cho từng trường hợp", wrong.c_str());

  wrong.clear();
  for (int g = 1; g < static_cast<int>(Line::Count); ++g) for (int r = 0; r < 2; ++r) { const char* n = CounterName(CounterIndex(static_cast<Line>(g), r != 0)); if (std::strstr(n, "trái") || std::strstr(n, "phải") || std::strstr(n, "Hidari-dou")) wrong += std::string(n) + " "; }
  for (int i = 0; i < DemoCount(); ++i) if (Is(DemoAt(i).name, "Hidari-dou")) wrong += "danh sách động tác còn Hidari-dou ";
  Check(wrong.empty(), "tên phản đòn và danh sách động tác dùng cùng một cách gọi", wrong.c_str());

  // Kéo hướng nào trúng bên nào của đối thủ, tên có theo đúng bên đó không
  wrong.clear();
  struct Try { V2 d; unsigned key; const char* want; float lo, hi, yl, yh; };
  const Try tries[] = {{{0, 1}, kW, "Men", -4, 4, 170, 190}, {{0, 1}, kA, "Migi-men", 7, 20, 165, 185}, {{0, 1}, kD, "Hidari-men", -20, -7, 165, 185}, {{-.7f, .7f}, kW, "Kote", 0, 14, 105, 128}, {{-1, 0}, kW, "Dou", 8, 26, 100, 128}, {{1, 0}, kW, "Gyaku-dou", -26, -8, 100, 128}, {{0, -1}, kW, "Tsuki", -5, 5, 138, 156}, {{0, 1}, kS, "Hiki-men", -4, 4, 165, 190}, {{-1, 0}, kS, "Hiki-dou", 8, 26, 100, 128}};
  for (const Try& t : tries) {
    Match m; m.Reset(true); const Input none; Event e;
    while (m.phase != Phase::Fight) m.Tick(none, none);
    while (m.PollEvent(e)) {}
    m.SetGap(t.key == kS ? 1.05f : (t.d.y < -.5f ? 2.0f : 2.2f));
    unsigned prev = 0; bool hit = false;
    for (int i = 0; i < 300 && !hit; ++i) {
      const float s = i * Match::kDt; unsigned h = 0; Input a;
      if (s > .05f && s < .4f) h |= kLmb;
      if (s > .18f && s < .8f) h |= t.key;
      if (s > .2f && s < .25f) { a.dx = t.d.x * .02f; a.dy = t.d.y * .02f; }
      a.held = h; a.pressed = h & ~prev; a.released = prev & ~h; prev = h;
      m.Tick(a, none);
      while (m.PollEvent(e)) if (e.type == Ev::Hit && e.who == 0) hit = true;
    }
    V3 j[kJointCount], o[kJointCount]; SolveSkeleton(m.f[0], j); SolveSkeleton(m.f[1], o);
    const V3 p = LerpV(j[jTsuba], j[jTip], .88f); const float x = Dot(p - o[jPelvis], Right(m.f[1].yaw)) * 100, y = p.y * 100;
    const StrikeInfo& k = m.f[0].strike; const JudgeReport& r = m.last[0];
    const char* n = StrokeName(k.line, k.technique, r.special, k.tilt < -.5f ? 1 : (k.tilt > .5f ? 2 : 0), r.against);
    if (!hit || !Is(n, t.want) || x < t.lo || x > t.hi || y < t.yl || y > t.yh) wrong += std::string(t.want) + F(" (chạm lệch %.0f cm, cao %.0f cm)", x, y) + " ra " + (hit ? n : "không trúng") + "; ";
  }
  Check(wrong.empty(), "tên đi đúng với chỗ kiếm chạm thật", wrong.c_str());

  // Tiền tố chỉ được gọi khi đúng tình huống
  int hits = 0, debana = 0, late = 0, counter = 0, far = 0, back = 0, wrongName = 0;
  for (int g = 0; g < 30; ++g) {
    Match m; Ai a, b; a.rank = 3 + g % 9; b.rank = 3 + (g * 5) % 9; a.Reset(100 + g); b.Reset(900 + g); m.Reset(false);
    float gap0[2] = {9, 9};
    for (int t = 0; t < 120 * 180 && m.phase != Phase::Over; ++t) {
      m.Tick(a.Think(m, 0), b.Think(m, 1));
      Event e;
      while (m.PollEvent(e)) {
        if (e.type == Ev::Strike) gap0[e.who] = DistXZ(m.f[0].pos, m.f[1].pos);
        if (e.type != Ev::Hit) continue;
        const JudgeReport& r = m.last[e.who]; const Fighter &me = m.f[e.who], &op = m.f[1 - e.who];
        ++hits; back += r.special == 2; counter += r.special && me.strike.technique;
        if (r.special == 1) { ++debana; const bool gone = op.act == Act::Strike && op.actT > .4f * op.strike.contact; late += gone; }
        far += r.special == 4 && gap0[e.who] > 1.4f;
        wrongName += r.special == 3 && r.against == Line::None;
      }
    }
  }
  Check(hits > 60 && !late && !counter && !far && !back && !wrongName, "debana, nuki, hiki chỉ gọi khi đúng tình huống", (F("%.0f đòn trúng, %.0f debana, trong đó gọi muộn %.0f", hits, debana, late) + F("; dính vào phản đòn %.0f, hiki từ xa %.0f, hikibana %.0f", counter, far, back)).c_str());
#endif
  std::printf("%s: %d đạt, %d hỏng\n", TRAN_TEN ? "Tên đòn" : "Góc máy", all - bad, bad);
  return bad != 0;
}
