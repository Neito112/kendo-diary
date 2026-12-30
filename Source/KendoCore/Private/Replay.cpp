#include "kendo/Replay.h"

namespace kendo {

namespace {
constexpr unsigned int kMask = 0x3ffu;  // mỗi loại 10 phím, ba loại vừa một số 32 bit
int TicksOf(float s) { return static_cast<int>(s / Match::kDt + 0.5f); }
}  // namespace

void Recorder::Start() {
  tick_ = count_ = 0;
  seen_ = 0;
  for (int i = 0; i < 2; ++i) {
    ready_[i] = began_[i] = 0;
    act_[i] = Act::Kamae;
  }
  for (Shot& s : ring_) s.tick = -1;
}

void Recorder::Before(const Match& m) {
  if (tick_ == 0) seen_ = m.EventTotal();
  if (tick_ >= kMaxTicks || tick_ % kEvery != 0) return;
  Shot& s = ring_[(tick_ / kEvery) % kRing];
  s.tick = tick_;
  s.m = m;
}

void Recorder::After(const Match& m, const Input& a, const Input& b) {
  if (tick_ >= kMaxTicks) return;
  const Input* in[2] = {&a, &b};
  for (int i = 0; i < 2; ++i) {
    log_[tick_][i] = {(in[i]->held & kMask) | (in[i]->pressed & kMask) << 10 | (in[i]->released & kMask) << 20, in[i]->dx, in[i]->dy};
  }
  ++tick_;
  for (int i = 0; i < 2; ++i) {
    const Act now = m.f[i].act;
    if (now != act_[i]) {
      if (now == Act::Seme || now == Act::Guard) ready_[i] = tick_;
      if (now == Act::Strike) {
        began_[i] = tick_;
        if (act_[i] != Act::Seme && act_[i] != Act::Choice) ready_[i] = tick_;
      }
      act_[i] = now;
    }
  }
  const unsigned int total = m.EventTotal();
  for (; seen_ != total; ++seen_) {
    const Event e = m.EventBack(static_cast<int>(total - seen_) - 1);
    if (e.type != Ev::Ippon && e.type != Ev::Judge) continue;
    if (e.type == Ev::Ippon && e.a == 0) continue;  // điểm do đối thủ phạm lỗi, không có đòn nào để xem
    const JudgeReport& j = m.last[e.who];
    Moment x;
    x.who = e.who;
    x.line = j.line;
    x.technique = j.technique;
    x.special = j.special;
    x.against = j.against;
    x.side = j.side;
    x.flags = j.flags;
    x.hit = tick_ - TicksOf(m.f[e.who].sinceContact);
    x.clock = m.clock + m.f[e.who].sinceContact;
    x.ready = ready_[e.who];
    x.began = began_[e.who];
    x.bladeAt = j.bladeAt;
    x.footOff = j.footOff;
    x.aimErr = m.f[e.who].strike.aimErr;
    x.brokeAt = m.f[e.who].zanshinBroken ? m.f[e.who].brokeAt : -1.0f;
    x.need = Match::ZanshinNeed(m.f[e.who].strike.counter);
    if (e.type == Ev::Ippon) {
      x.count = m.f[e.who].ippon;
      x.score = 100.0f;
    } else {
      if (j.result != Result::Landed) continue;
      if ((j.flags & kAiuchi) != 0u) {
        x.kind = MomentKind::Aiuchi;
        x.score = 55.0f;
      } else {
        const unsigned int five[5] = {kPlace, kBlade, kHasuji, kKiKenTai, kZanshin};
        int lack = 0;
        for (unsigned int k : five) lack += (j.flags & k) == 0u ? 1 : 0;
        if (lack == 0) continue;  // ippon tới ngay sau, ghi ở đó
        x.kind = j.technique > 0 ? MomentKind::Counter : MomentKind::NearMiss;
        x.score = lack > 1 ? 10.0f : (j.technique > 0 ? 65.0f : 40.0f);
      }
    }
    Add(x);
  }
}

void Recorder::Add(Moment x) {
  // Cùng một đòn có thể vừa được chấm vừa được ippon: giữ bản đáng xem hơn.
  if (count_ > 0 && moments_[count_ - 1].who == x.who && moments_[count_ - 1].hit > x.hit - 12) {
    if (moments_[count_ - 1].score >= x.score) return;
    --count_;
  }
  if (count_ == kMaxMoments) {
    // Hết chỗ thì bỏ đòn kém đáng xem nhất, đòn cũ trước.
    int worst = 0;
    for (int i = 1; i < count_; ++i) if (moments_[i].score < moments_[worst].score) worst = i;
    if (moments_[worst].score > x.score) return;
    for (int i = worst; i + 1 < count_; ++i) {
      moments_[i] = moments_[i + 1];
      base_[i] = base_[i + 1];
    }
    --count_;
  }
  x.from = x.hit - TicksOf(x.technique > 0 ? 1.95f : 1.45f);
  if (x.ready < x.from) x.ready = x.from;
  if (x.began < x.ready) x.began = x.ready;
  if (x.from < 0) x.from = 0;
  x.to = x.hit + TicksOf(1.55f);
  // Ảnh chụp mới nhất mà vẫn trước lúc bắt đầu xem, không có thì lấy ảnh cũ nhất còn giữ.
  const Shot* best = nullptr;
  const Shot* oldest = nullptr;
  for (const Shot& s : ring_) {
    if (s.tick < 0) continue;
    if (oldest == nullptr || s.tick < oldest->tick) oldest = &s;
    if (s.tick <= x.from && (best == nullptr || s.tick > best->tick)) best = &s;
  }
  if (best == nullptr) best = oldest;
  if (best == nullptr) return;
  if (x.from < best->tick) x.from = best->tick;
  base_[count_] = *best;
  moments_[count_] = x;
  ++count_;
}

int Recorder::Pick(int* out, int max) const {
  int n = 0;
  for (int i = 0; i < count_ && n < max; ++i) {
    if (moments_[i].kind == MomentKind::Ippon) out[n++] = i;
  }
  for (int extra = 0; extra < 2 && n < max; ++extra) {
    int best = -1;
    for (int i = 0; i < count_; ++i) {
      bool used = false;
      for (int k = 0; k < n; ++k) used |= out[k] == i;
      if (!used && moments_[i].score > 30.0f && (best < 0 || moments_[i].score > moments_[best].score)) best = i;
    }
    if (best < 0) break;
    out[n++] = best;
  }
  for (int i = 1; i < n; ++i) {
    for (int k = i; k > 0 && out[k] < out[k - 1]; --k) {
      const int t = out[k];
      out[k] = out[k - 1];
      out[k - 1] = t;
    }
  }
  return n;
}

namespace {
unsigned int Fnv1a(const unsigned char* p, int n) {
  unsigned int h = 2166136261u;
  for (int i = 0; i < n; ++i) { h ^= p[i]; h *= 16777619u; }
  return h;
}
void Put32(unsigned char* p, unsigned int v) {
  p[0] = static_cast<unsigned char>(v);
  p[1] = static_cast<unsigned char>(v >> 8);
  p[2] = static_cast<unsigned char>(v >> 16);
  p[3] = static_cast<unsigned char>(v >> 24);
}
unsigned int Get32(const unsigned char* p) {
  return static_cast<unsigned int>(p[0]) | static_cast<unsigned int>(p[1]) << 8 |
         static_cast<unsigned int>(p[2]) << 16 | static_cast<unsigned int>(p[3]) << 24;
}
template <typename T>
void PutRaw(unsigned char*& p, const T& v) {
  const unsigned char* b = reinterpret_cast<const unsigned char*>(&v);
  for (unsigned int i = 0; i < sizeof(T); ++i) *p++ = b[i];
}
template <typename T>
void GetRaw(const unsigned char*& p, T& v) {
  unsigned char* b = reinterpret_cast<unsigned char*>(&v);
  for (unsigned int i = 0; i < sizeof(T); ++i) b[i] = *p++;
}
}  // namespace

int Recorder::Save(int moment, unsigned char* out, int cap) const {
  static_assert(__is_trivially_copyable(Match), "Match phải chép nguyên byte được");
  static_assert(__is_trivially_copyable(Moment), "Moment phải chép nguyên byte được");
  if (out == nullptr || moment < 0 || moment >= count_) return 0;
  const Moment& x = moments_[moment];
  const int base = base_[moment].tick;
  if (base < 0 || base > x.from || x.from > x.hit || x.hit > x.to || x.to >= kMaxTicks) return 0;
  const int end = x.to < tick_ ? x.to : tick_;
  const int keys = end > base ? end - base : 0;
  const int body = 12 + static_cast<int>(sizeof(Moment)) + static_cast<int>(sizeof(Match)) +
                   keys * 2 * static_cast<int>(sizeof(Keys));
  const int total = 12 + body;
  if (cap < total) return 0;
  unsigned char* p = out;
  *p++ = 'K'; *p++ = 'D'; *p++ = 'M'; *p++ = '1';
  Put32(p, static_cast<unsigned int>(body)); p += 4;
  unsigned char* sumAt = p; p += 4;
  Put32(p, static_cast<unsigned int>(sizeof(Match))); p += 4;
  Put32(p, static_cast<unsigned int>(sizeof(Moment))); p += 4;
  Put32(p, static_cast<unsigned int>(base)); p += 4;
  PutRaw(p, x);
  PutRaw(p, base_[moment].m);
  for (int t = base; t < end; ++t) { PutRaw(p, log_[t][0]); PutRaw(p, log_[t][1]); }
  Put32(sumAt, Fnv1a(out + 12, body));
  return total;
}

bool Recorder::Load(const unsigned char* in, int n) {
  if (in == nullptr || n < 12) return false;
  if (in[0] != 'K' || in[1] != 'D' || in[2] != 'M' || in[3] != '1') return false;
  const unsigned int body = Get32(in + 4);
  if (body != static_cast<unsigned int>(n - 12)) return false;
  if (Get32(in + 8) != Fnv1a(in + 12, n - 12)) return false;
  const int fixed = 12 + static_cast<int>(sizeof(Moment)) + static_cast<int>(sizeof(Match));
  if (n - 12 < fixed) return false;
  if (Get32(in + 12) != sizeof(Match) || Get32(in + 16) != sizeof(Moment)) return false;
  const int base = static_cast<int>(Get32(in + 20));
  Moment x;
  const unsigned char* p = in + 24;
  GetRaw(p, x);
  if (base < 0 || base > x.from || x.from > x.hit || x.hit > x.to || x.to >= kMaxTicks) return false;
  if (x.who < 0 || x.who > 1) return false;
  const int keyBytes = n - 12 - fixed;
  const int perTick = 2 * static_cast<int>(sizeof(Keys));
  if (keyBytes % perTick != 0) return false;
  const int keys = keyBytes / perTick;
  if (base + keys > kMaxTicks || base + keys > x.to) return false;
  Match m;
  GetRaw(p, m);
  // Mọi kiểm tra đã qua mới đụng dữ liệu đang có.
  Start();
  moments_[0] = x;
  base_[0].tick = base;
  base_[0].m = m;
  for (int t = 0; t < keys; ++t) { GetRaw(p, log_[base + t][0]); GetRaw(p, log_[base + t][1]); }
  tick_ = base + keys;
  count_ = 1;
  return true;
}

void Player::Open(const Recorder& r, int moment, float lead) {
  rec_ = &r;
  moment_at_ = moment;
  moment_ = r.moments_[moment];
  m = r.base_[moment].m;
  tick_ = r.base_[moment].tick;
  int start = moment_.hit - TicksOf(lead);
  if (start < moment_.from) start = moment_.from;
  while (tick_ < start && Tick()) {}
  Event e;
  while (m.PollEvent(e)) {}
  axis_ = m.f[1 - moment_.who].pos - m.f[moment_.who].pos;
  axis_.y = 0.0f;
  const float n = Len(axis_);
  axis_ = n > 0.01f ? axis_ * (1.0f / n) : V3{0.0f, 0.0f, 1.0f};
  fresh_ = true;
}

bool Player::Seek(int tick) {
  if (rec_ == nullptr) return false;
  if (tick < moment_.from) tick = moment_.from;
  if (tick < tick_) {
    m = rec_->base_[moment_at_].m;
    tick_ = rec_->base_[moment_at_].tick;
  }
  while (tick_ < tick && Tick()) {}
  return tick_ == tick;
}

bool Player::Tick() {
  if (rec_ == nullptr || tick_ >= moment_.to || tick_ >= rec_->tick_) return false;
  Input in[2];
  for (int i = 0; i < 2; ++i) {
    const Recorder::Keys& k = rec_->log_[tick_][i];
    in[i].held = k.keys & kMask;
    in[i].pressed = k.keys >> 10 & kMask;
    in[i].released = k.keys >> 20 & kMask;
    in[i].dx = k.dx;
    in[i].dy = k.dy;
  }
  m.Tick(in[0], in[1]);
  ++tick_;
  return true;
}

void Player::View(Camera& cam, int shot, float dt) {
  const Fighter& a = m.f[moment_.who];
  const Fighter& b = m.f[1 - moment_.who];
  const V3 right = V3{-axis_.z, 0.0f, axis_.x}, up = {0.0f, 1.0f, 0.0f};
  const V3 mid = (a.pos + b.pos) * 0.5f;
  const float k = fresh_ ? 1.0f : MinF(1.0f, 4.5f * dt);
  mid_ = LerpV(mid_, mid, k);
  const float rel = Rel();
  V3 look;
  switch (shot) {
    case 1:
      cam.pos = mid_ - axis_ * (2.3f - 0.25f * rel) - right * 2.5f + up * 2.55f;
      look = mid_ + up * 1.12f;
      cam.fov = 40.0f;
      break;
    case 2:
      if (fresh_) aim_ = b.pos;
      aim_ = LerpV(aim_, b.pos, k * 0.5f);
      cam.pos = aim_ + axis_ * 1.55f - right * 0.95f + up * 1.78f;
      look = LerpV(aim_, a.pos, 0.45f) + up * 1.42f;
      cam.fov = 46.0f;
      break;
    case 3:
      if (fresh_) aim_ = a.pos;
      aim_ = LerpV(aim_, a.pos, k * 0.4f);
      cam.pos = aim_ - axis_ * 1.35f - right * 1.25f + up * 0.85f;
      look = LerpV(aim_, b.pos, 0.6f) + up * 1.30f;
      cam.fov = 50.0f;
      break;
    case 4: {
      const float s = moment_.line == Line::DouHidari || moment_.line == Line::KoteHidari ? 1.0f : -1.0f;
      const float h = moment_.line == Line::Men ? 1.60f : (moment_.line == Line::Tsuki ? 1.35f : 1.08f);
      cam.pos = mid_ + axis_ * 0.35f + right * (2.0f * s) + up * (h + 0.22f);
      look = mid_ + axis_ * 0.12f + up * h;
      cam.fov = 40.0f;
      break;
    }
    default:
      cam.pos = mid_ + right * 3.3f - axis_ * (0.45f - 0.30f * rel) + up * 0.95f;
      look = mid_ + up * 1.20f;
      cam.fov = 40.0f;
      break;
  }
  cam.look = look;
  cam.first = false;
  fresh_ = false;
}

float ReplaySpeed(float rel, bool slowPass) {
  const float in = Smooth((rel + 0.34f) / 0.20f), out = Smooth((rel - 0.20f) / 0.32f);
  const float w = in * (1.0f - out);
  return Lerp(slowPass ? 0.45f : 1.0f, slowPass ? 0.13f : 0.36f, w);
}

}  // namespace kendo
