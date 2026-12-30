#include "LobbyDirector.h"
#include <cstdio>
#include <map>
#include <set>
using namespace kendo::lobby;
static int bad = 0;
#define CHECK(x) do { if (!(x)) { ++bad; std::printf("HONG dong %d: %s\n", __LINE__, #x); } } while (0)
static int id(const char* s) { auto& v = allScenes(); for (size_t i = 0; i < v.size(); ++i) if (std::string(v[i].id) == s) return int(i); std::printf("khong co %s\n", s); ++bad; return 0; }
struct Run { std::vector<Pick> p; std::vector<double> t; };
template <class F> Run run(Director& d, double from, double to, F ctx) {
  Run r;
  for (double now = from; now < to; now += 0.5) {
    Context c = ctx(now);
    if (auto k = d.update(c, now)) { CHECK(d.playing()); r.p.push_back(*k); r.t.push_back(now); now += allScenes()[k->scene].seconds; d.finish(now); }
  }
  return r;
}
int main() {
  auto& S = allScenes();
  auto day = [](double) { Context c; c.idleSec = 60; c.visits = 30; return c; };
  {   // điều kiện
    Director d(S, 1); Context c; c.idleSec = 5;
    CHECK(!d.eligible(id("bo-quen"), c, 0)); c.idleSec = 61; CHECK(d.eligible(id("bo-quen"), c, 0));
    CHECK(!d.eligible(id("thua-3"), c, 0)); c.loseStreak = 3; CHECK(d.eligible(id("thua-3"), c, 0));
    CHECK(!d.eligible(id("khuya"), c, 0)); for (int h : {23, 0, 3}) { c.hour = h; CHECK(d.eligible(id("khuya"), c, 0)); } c.hour = 4; CHECK(!d.eligible(id("khuya"), c, 0));
    CHECK(!d.eligible(id("mui-lan"), c, 0));
    c.castFree = 1; CHECK(!d.eligible(id("tra-chu-tu"), c, 0)); CHECK(d.eligible(id("ngui-kote"), c, 0));
    CHECK(!d.eligible(id("do-moi"), c, 0)); c.lastMatch = Result::Won; CHECK(!d.eligible(id("thua-1"), c, 0)); CHECK(d.eligible(id("thang-1"), c, 0));
  }
  {   // không lặp trong 7 cảnh gần nhất, kết không lặp hai lần liền, thời gian nghỉ được giữ
    for (uint64_t seed = 1; seed <= 40; ++seed) {
      Director d(S, seed); Run r = run(d, 0, 6 * 3600, day); CHECK(r.p.size() > 200);
      std::map<int, int> le; std::map<int, double> lt;
      for (size_t i = 0; i < r.p.size(); ++i) {
        int s = r.p[i].scene;
        for (size_t j = i > 7 ? i - 7 : 0; j < i; ++j) CHECK(r.p[j].scene != s);
        if (r.p[i].ending >= 0) { if (le.count(s)) CHECK(le[s] != r.p[i].ending); le[s] = r.p[i].ending; CHECK(r.p[i].ending < S[s].endings); }
        CHECK(r.p[i].tempo > .9 && r.p[i].tempo < 1.13);
        if (lt.count(s)) CHECK(r.t[i] - lt[s] >= S[s].cooldownMin * 60 * .8 * .3);
        lt[s] = r.t[i];
      }
    }
  }
  {   // chuyện dài kỳ đi đúng thứ tự
    for (uint64_t seed = 1; seed <= 40; ++seed) {
      Director d(S, seed); Run r = run(d, 0, 10 * 3600, day); int a = -1, b = -1, c = -1;
      for (size_t i = 0; i < r.p.size(); ++i) { if (r.p[i].ending < 0) continue; int s = r.p[i].scene; if (s == id("dep-1") && a < 0) a = i; if (s == id("dep-2") && b < 0) b = i; if (s == id("dep-3") && c < 0) c = i; }
      CHECK(a >= 0 && b > a && (c < 0 || c > b));
    }
  }
  {   // độ hiếm: mười giờ ở sảnh thấy cảnh thường nhiều lần, cảnh cực hiếm ít nhưng không phải không bao giờ
    double common = 0, very = 0; int nc = 0, nv = 0, none = 0;
    for (auto& s : S) { if (s.rarity == Rarity::Common) ++nc; if (s.rarity == Rarity::VeryRare) ++nv; }
    int smile = id("thay-cuoi");
    for (uint64_t seed = 1; seed <= 100; ++seed) { Director d(S, seed); Run r = run(d, 0, 10 * 3600, day); int z = 0; for (auto& p : r.p) { if (S[p.scene].rarity == Rarity::Common) ++common; if (p.scene == smile) { ++very; ++z; } } none += z == 0; }
    std::printf("trong 10 gio: canh thuong trung binh %.1f lan moi canh, thay cuoi %.2f lan, %d/100 nguoi chua thay\n", common / nc / 100, very / 100, none);
    CHECK(very / 100 < common / nc / 100 / 4); CHECK(none > 10 && none < 80);
  }
  {   // khó đoán: biết cảnh trước, đoán cảnh sau bằng cách hay nhất từ thống kê. Đếm trên dữ liệu khác.
    std::map<int, std::map<int, int>> m; int hit = 0, n = 0;
    for (uint64_t seed = 1; seed <= 300; ++seed) { Director d(S, seed); Run r = run(d, 0, 2 * 3600, day);
      for (size_t i = 1; i < r.p.size(); ++i) {
        if (seed <= 200) ++m[r.p[i - 1].scene][r.p[i].scene];
        else { int best = -1, bn = 0; for (auto& q : m[r.p[i - 1].scene]) if (q.second > bn) bn = q.second, best = q.first; hit += best == r.p[i].scene; ++n; } } }
    std::printf("doan dung canh ke tiep: %.1f%% cua %d lan\n", 100. * hit / n, n); CHECK(100. * hit / n < 8);
  }
  {   // cắt ngang: sớm thì coi như chưa xem và có dấu diễn lại, muộn thì tính là đã xem
    Director d(S, 7); double t = 0; std::optional<Pick> p; while (!(p = d.update(day(t), t))) t += .5;
    int s = p->scene; d.interrupt(t + 1); CHECK(!d.playing() && d.seen(s) == 0 && !d.eligible(s, day(t), t + 60)); CHECK(!d.update(day(t), t + 3));
    bool again = false; for (double u = t + 1; u < 3 * 3600 && !again; u += .5) if (auto q = d.update(day(u), u)) { u += S[q->scene].seconds; again = q->scene == s && q->retry; d.finish(u); } CHECK(again);
    Director e(S, 7); t = 0; while (!(p = e.update(day(t), t))) t += .5; e.interrupt(t + .9 * S[p->scene].seconds); CHECK(e.seen(p->scene) == 1);
    e.interrupt(t); e.finish(t);   // gọi thừa không hỏng
  }
  {   // vừa thua thì cảnh liên quan ra sớm
    int early = 0; for (uint64_t seed = 1; seed <= 200; ++seed) { Director d(S, seed); Run r = run(d, 0, 120, [](double) { Context c; c.idleSec = 5; c.lastMatch = Result::Lost; c.loseStreak = 3; return c; }); for (size_t i = 0; i < r.p.size() && i < 3; ++i) { auto& s = S[r.p[i].scene]; if (s.loseStreak || s.after == Result::Lost) { ++early; break; } } }
    std::printf("vua thua 3 tran: %d/200 lan co canh lien quan trong 3 canh dau\n", early); CHECK(early > 160);
  }
  {   // lưu, đọc lại, tệp hỏng
    Director a(S, 3); run(a, 0, 3 * 3600, day); std::string s = a.save(3 * 3600); Director b(S, 9); b.load(s, 0); CHECK(b.save(0) == s); CHECK(b.flag("mui") == a.flag("mui"));
    Director c(S, 9); c.load("rac\n\xff s x", 0); c.load(s.substr(0, s.size() / 2), 0); c.load("lobby1\ns khong-co 1 2 3 4 5 6\ns ngui-kote x\n", 0); CHECK(run(c, 0, 600, day).p.size() > 5);
  }
  {   // cùng seed thì y hệt, khác seed thì khác
    Director a(S, 5), b(S, 5), c(S, 6); auto x = run(a, 0, 3600, day), y = run(b, 0, 3600, day), z = run(c, 0, 3600, day); bool eq = x.p.size() == y.p.size(), df = false;
    for (size_t i = 0; eq && i < x.p.size(); ++i) eq = x.p[i].scene == y.p[i].scene && x.p[i].ending == y.p[i].ending;
    for (size_t i = 0; i < 8; ++i) df |= x.p[i].scene != z.p[i].scene; CHECK(eq && df);
  }
  {   // không ai rảnh, hoặc không có gì hợp: im lặng, không treo
    Director d(S, 1); CHECK(run(d, 0, 600, [](double) { Context c; c.castFree = 0; return c; }).p.empty()); std::vector<Scene> none; Director e(none, 1); CHECK(!e.update(Context{}, 100)); CHECK(!e.update(Context{}, 200));
  }
  std::printf(bad ? "%d loi\n" : "tat ca dat\n", bad); return bad != 0;
}
