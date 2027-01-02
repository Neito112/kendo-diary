#include "LobbyDirector.h"
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <sstream>

namespace kendo::lobby {
namespace {
constexpr int kRecent = 7;            // số cảnh gần nhất không bao giờ lặp lại
constexpr float kBase[] = {100, 45, 12, 0.12f};
constexpr double kPool = 260;
constexpr float kFizzle = 0.09f, kChain = 0.14f;
bool inHours(int h, int a, int b) { return a < 0 || (a <= b ? h >= a && h < b : h >= a || h < b); }
bool same(const char* a, const char* b) { return std::string(a) == b; }
}  // namespace

Director::Director(const std::vector<Scene>& scenes, uint64_t seed) : sc_(scenes), st_(scenes.size()), s_(seed) {}

double Director::rnd() {   // splitmix64
  uint64_t z = (s_ += 0x9e3779b97f4a7c15ull);
  z = (z ^ (z >> 30)) * 0xbf58476d1ce4e5b9ull;
  z = (z ^ (z >> 27)) * 0x94d049bb133111ebull;
  return double((z ^ (z >> 31)) >> 11) / 9007199254740992.0;
}

bool Director::flag(const std::string& f) const { return std::find(flags_.begin(), flags_.end(), f) != flags_.end(); }

bool Director::eligible(int i, const Context& c, double now) const {
  const Scene& s = sc_[i];
  if (now < st_[i].readyAt) return false;
  if ((s.cast & c.castFree) != s.cast) return false;
  if (c.idleSec < s.idleSec) return false;
  if (s.after != Result::Any && s.after != c.lastMatch) return false;
  if (c.loseStreak < s.loseStreak || c.winStreak < s.winStreak) return false;
  if (!inHours(c.hour, s.hourFrom, s.hourTo)) return false;
  if (c.awayDays < s.awayDays || c.visits < s.minVisits) return false;
  if ((s.newGear && !c.newGear) || (s.rankUp && !c.rankUp)) return false;
  if (*s.needs && !flag(s.needs)) return false;
  return std::find(recent_.begin(), recent_.end(), i) == recent_.end();
}

int Director::choose(const Context& c, double now) {
  std::vector<double> w(sc_.size(), 0);
  double sum = 0;
  int last = recent_.empty() ? -1 : recent_.back();
  for (int i = 0; i < int(sc_.size()); ++i) {
    if (!eligible(i, c, now)) continue;
    const Scene& s = sc_[i];
    State& t = st_[i];
    double x = kBase[int(s.rarity)];
    x *= t.seen == 0 ? 1.6 : 1.0 / (1 + 0.35 * std::min(t.seen, 6));   // chưa xem thì ưu tiên, xem nhiều thì thưa dần
    x *= s.rarity == Rarity::VeryRare ? 1 : 1 + std::min(t.waited, 120) / 40.0;                                        // cảnh hiếm chờ lâu thì dễ ra hơn
    if (last >= 0) {
      if (sc_[last].group == s.group) x *= 0.45;
      if (same(sc_[last].place, s.place)) x *= 0.6;
    }
    bool event = s.after != Result::Any || s.loseStreak || s.winStreak || s.awayDays || s.newGear || s.rankUp;
    if (event) x *= 7;                   // chuyện vừa xảy ra thì nói ngay mới vui
    if (*s.needs) x *= 2;                // cho chuyện dài kỳ đi tiếp
    if (t.retry) x *= 1.5;
    x *= 0.6 + 0.8 * rnd();
    w[i] = x;
    sum += x;
  }
  if (sum <= 0) return -1;
  // kho cạn (cảnh thường đang nghỉ hết) thì thà im lặng, đừng vét cảnh hiếm ra dùng
  double r = rnd() * std::max(sum, kPool);
  if (r > sum) return -1;
  int pick = -1;
  for (int i = 0; i < int(w.size()); ++i)
    if (w[i] > 0) { pick = i; if ((r -= w[i]) <= 0) break; }
  for (int i = 0; i < int(w.size()); ++i) if (w[i] > 0) st_[i].waited = i == pick ? 0 : st_[i].waited + 1;
  return pick;
}

std::optional<Pick> Director::update(const Context& c, double now) {
  if (playing()) return std::nullopt;
  if (nextAt_ < 0) nextAt_ = now + 3 + 5 * rnd();   // vừa vào sảnh: để yên vài giây
  if (now < nextAt_) return std::nullopt;
  int i = choose(c, now);
  if (i < 0) { nextAt_ = now + 5 + 10 * rnd(); chain_ = false; return std::nullopt; }
  const Scene& s = sc_[i];
  State& t = st_[i];
  Pick p;
  p.scene = i;
  p.retry = t.retry;
  p.tempo = float(0.92 + 0.2 * rnd());
  p.hold = float(0.9 * rnd() * rnd());
  bool event = s.after != Result::Any || s.loseStreak || s.winStreak || s.awayDays || s.newGear || s.rankUp;
  // chỉ hụt với cảnh đã từng xem trọn, không hụt cảnh hiếm hay chuyện vừa xảy ra
  if (t.seen > 0 && !chain_ && !event && s.rarity <= Rarity::Uncommon && rnd() < kFizzle) {
    p.mode = Mode::Fizzle;
    p.ending = -1;
  } else {
    if (rnd() < kChain) p.mode = Mode::Chained;
    uint32_t all = (1u << s.endings) - 1;
    if ((t.used & all) == all) t.used = 0;
    std::vector<int> free;
    for (int e = 0; e < s.endings; ++e)
      if (!(t.used >> e & 1) && (e != t.lastEnding || s.endings == 1)) free.push_back(e);
    p.ending = free[size_t(rnd() * free.size())];
  }
  chain_ = false;
  cur_ = p;
  startAt_ = now;
  return p;
}

void Director::finish(double now) {
  if (!playing()) return;
  const Scene& s = sc_[cur_.scene];
  State& t = st_[cur_.scene];
  t.retry = false;
  if (cur_.mode != Mode::Fizzle) {
    ++t.seen;
    t.lastEnding = cur_.ending;
    t.used |= 1u << cur_.ending;
    if (*s.sets && !flag(s.sets)) flags_.push_back(s.sets);
  }
  t.readyAt = now + s.cooldownMin * 60 * (0.8 + 0.5 * rnd()) * (cur_.mode == Mode::Fizzle ? 0.3 : 1);
  recent_.push_back(cur_.scene);
  if (recent_.size() > kRecent) recent_.erase(recent_.begin());
  chain_ = cur_.mode == Mode::Chained;
  // khoảng lặng lệch hẳn nhau: thường 8 tới 25 giây, đôi khi gần một phút
  if (chain_) nextAt_ = now + 0.4 + rnd();
  else {
    double a = rnd();   // gọi từng dòng một để thứ tự số ngẫu nhiên giống nhau trên mọi trình biên dịch
    double extra = rnd() < 0.15 ? 30 * rnd() : 0;
    nextAt_ = now + 8 + 17 * a + extra;
  }
  cur_.scene = -1;
}

void Director::interrupt(double now) {
  if (!playing()) return;
  const Scene& s = sc_[cur_.scene];
  State& t = st_[cur_.scene];
  if (now - startAt_ > 0.8 * s.seconds) { finish(now); }
  else {   // chưa tới chỗ hay: coi như chưa xem, lát nữa diễn lại
    t.retry = true;
    t.readyAt = now + 90 + 90 * rnd();
    cur_.scene = -1;
  }
  chain_ = false;
  nextAt_ = now + 6 + 8 * rnd();
}

std::string Director::save(double now) const {
  std::ostringstream o;
  o << "lobby1\n";
  for (auto& f : flags_) o << "f " << f << "\n";
  for (size_t i = 0; i < sc_.size(); ++i) {
    const State& t = st_[i];
    if (!t.seen && !t.waited && !t.retry && t.readyAt <= now) continue;
    o << "s " << sc_[i].id << ' ' << t.seen << ' ' << std::max(0, int(t.readyAt - now)) << ' ' << t.lastEnding << ' ' << t.used << ' ' << t.retry << ' ' << t.waited << "\n";
  }
  for (int r : recent_) o << "r " << sc_[r].id << "\n";
  return o.str();
}

void Director::load(const std::string& in, double now) {
  std::istringstream l(in);
  std::string line;
  if (!std::getline(l, line) || line != "lobby1") return;   // bản lưu lạ hay hỏng: bắt đầu lại từ đầu
  auto find = [&](const std::string& id) { for (size_t i = 0; i < sc_.size(); ++i) if (id == sc_[i].id) return int(i); return -1; };
  st_.assign(sc_.size(), {});
  flags_.clear();
  recent_.clear();
  while (std::getline(l, line)) {
    std::istringstream w(line);
    std::string k, id;
    w >> k >> id;
    if (k == "f" && !id.empty() && !flag(id)) { flags_.push_back(id); continue; }
    int i = find(id);
    if (i < 0) continue;
    if (k == "r") { recent_.push_back(i); if (recent_.size() > kRecent) recent_.erase(recent_.begin()); }
    if (k == "s") {
      State t; int left = 0;
      if (w >> t.seen >> left >> t.lastEnding >> t.used >> t.retry >> t.waited) { t.seen = std::max(0, t.seen); t.readyAt = now + left; st_[i] = t; }
    }
  }
}

}  // namespace kendo::lobby
