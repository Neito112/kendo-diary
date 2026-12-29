#include "kendo/Ai.h"

namespace kendo {

void Ai::Reset(unsigned int seed) {
  const AiMode keepMode = mode;
  const int keepRank = rank;
  const Line keepFeed = feed;
  *this = Ai();
  mode = keepMode;
  rank = keepRank;
  feed = keepFeed;
  rng_.s = seed == 0u ? 1u : seed;
  for (int i = 0; i < 8; ++i) rng_.Next();
}

const Ai::Seen& Ai::Look(float delay) const {
  int back = static_cast<int>(delay / Match::kDt);
  if (back > filled_ - 1) back = filled_ - 1;
  if (back < 0) back = 0;
  return hist_[(head_ - 1 - back + 2 * kHist) % kHist];
}

void Ai::BeginDrag(V2 dir, float len, int ticks) {
  drag_ = dir * (len / static_cast<float>(ticks));
  dragTicks_ = ticks;
}

Input Ai::Think(const Match& m, int self) {
  const Fighter& me = m.f[self];
  const Fighter& op = m.f[1 - self];
  const Tuning& tn = m.tune;
  const float dt = Match::kDt;
  const float skill = Skill();
  const float R = tn.ringRadius;

  // Ghi lại cái nhìn thấy được: tư thế, không phải phím.
  Seen now;
  now.act = op.act;
  now.actT = op.actT;
  if (op.act == Act::Strike && op.actT > 0.10f) now.strike = op.strike.line;
  now.contact = op.strike.contact;
  if (op.act == Act::Guard) now.guard = op.guard;
  now.sta = op.sta;
  now.exhausted = op.exhausted;
  now.dodging = op.step.kind == StepKind::Hiraki;
  hist_[head_] = now;
  head_ = (head_ + 1) % kHist;
  if (filled_ < kHist) ++filled_;

  Input in;
  unsigned int down = 0u;
  const float delay = Lerp(0.30f, 0.15f, skill);
  const Seen& s = Look(delay);
  const float gap = m.Distance();

  if (!m.Live() || mode == AiMode::Dummy) {
    lmb_ = rmb_ = false;
    dragTicks_ = 0;
    reacted_ = false;
    guardAt_ = -1.0f;
    dodge_ = 0;
    prev_ = 0u;
    return in;
  }

  const bool feeder = mode == AiMode::Feeder;

  // ---- Phản đòn khi đỡ hoàn hảo
  if (me.act == Act::Choice) {
    if (me.actT < 2.0f * dt) choiceAt_ = Lerp(0.34f, 0.12f, skill) + rng_.Range(0.0f, 0.08f);
    if (me.actT >= choiceAt_ && rng_.Next() < Lerp(0.05f, 0.5f, skill)) down |= rng_.Next() < 0.5f ? kQ : kE;
  }

  // ---- Đọc đòn của người chơi rồi quyết đỡ hoặc né
  const bool free = me.act == Act::Kamae || me.act == Act::Seme || me.act == Act::Recover;
  if (!feeder) {
    if (s.act == Act::Strike && s.strike != Line::None) {
      const float elapsed = s.actT + delay;
      if (!reacted_ || (guardAt_ > 0.0f && s.strike != guardLine_)) {
        const bool first = !reacted_;
        reacted_ = true;
        if (first && free && rng_.Next() < Lerp(0.22f, 0.95f, skill)) {
          if (rng_.Next() < Lerp(0.05f, 0.22f, skill)) {
            dodge_ = rng_.Next() < 0.5f ? 1 : 2;
            dodgeT_ = MaxF(0.0f, s.contact - elapsed - 0.24f);
          } else {
            guardLine_ = s.strike;
          }
        } else if (!first) {
          guardLine_ = s.strike;
        }
        if (guardLine_ != Line::None) {
          const float rise = tn.tGuardRise * (1.0f + tn.guardSlow * (1.0f - me.sta / 100.0f));
          const float err = rng_.Bell() * Lerp(0.13f, 0.045f, skill);
          guardAt_ = MaxF(0.02f, s.contact - elapsed - rise - 0.03f - Lerp(0.13f, 0.08f, skill) + err);
        }
      }
    } else if (s.act != Act::Strike) {
      reacted_ = false;
    }
  }
  if (guardAt_ > 0.0f) {
    lmb_ = false;
    dragTicks_ = rmb_ ? dragTicks_ : 0;
    guardAt_ -= dt;
    if (guardAt_ <= 0.0f && free) {
      rmb_ = true;
      BeginDrag(DragFromLine(guardLine_, tn.swapDou > 0.5f), R * 0.9f, 4);
      guardLine_ = Line::None;
      wait_ = MaxF(wait_, 0.35f);
    }
  }
  if (rmb_ && dragTicks_ == 0 && guardAt_ <= 0.0f && me.act == Act::Guard) rmb_ = false;
  if (rmb_ && me.act != Act::Kamae && me.act != Act::Recover && me.act != Act::Guard && me.act != Act::Seme) rmb_ = false;

  if (dodge_ > 0) {
    lmb_ = false;
    dodgeT_ -= dt;
    if (dodgeT_ <= 0.0f) {
      // Hai lần ấn cách nhau 60 ms, như ngón tay người.
      const float t = -dodgeT_;
      const unsigned int k = dodge_ == 1 ? kA : kD;
      if (t < 0.04f || (t > 0.10f && t < 0.14f)) down |= k;
      if (t > 0.16f) dodge_ = 0;
    }
  }

  // ---- Tấn công
  const bool busy = guardAt_ > 0.0f || rmb_ || dodge_ > 0;
  if (!busy) {
    if (me.act == Act::Kamae || me.act == Act::Recover) {
      lmb_ = false;
      wait_ -= dt;
      const float wantGap = 2.50f;
      const bool edge = Abs(me.pos.x) > tn.courtHalf - 0.9f || Abs(me.pos.z) > tn.courtHalf - 0.9f;
      if (gap > wantGap + 0.18f) {
        down |= kW;
      } else if (gap < 1.95f && !edge) {
        down |= kS;
      } else if (!feeder) {
        stepT_ -= dt;
        if (stepT_ < -0.30f) stepT_ = rng_.Range(0.5f, 1.8f);
        if (stepT_ < 0.0f && !edge) down |= (head_ & 64) != 0 ? kA : kD;
      }
      const bool opening = !feeder && skill > 0.2f && (s.exhausted || s.act == Act::Recover);
      if ((wait_ <= 0.0f || (opening && wait_ < 0.6f)) && gap < 2.78f && me.act == Act::Kamae && !me.exhausted && me.sta > 25.0f) {
        lmb_ = true;
        lmbHold_ = 0.0f;
        semeFor_ = feeder ? 0.40f : (opening ? 0.10f : rng_.Range(0.25f, Lerp(1.6f, 1.0f, skill)));
        if (feeder) {
          static const Line kOrder[] = {Line::Men, Line::KoteMigi, Line::DouMigi, Line::Men, Line::Tsuki, Line::DouHidari};
          plan_ = feed != Line::None ? feed : kOrder[feedNext_ % 6];
          ++feedNext_;
        } else {
          const float r = rng_.Next();
          plan_ = r < 0.40f ? Line::Men : (r < 0.68f ? Line::KoteMigi : (r < 0.80f ? Line::DouMigi : (r < 0.90f ? Line::DouHidari : Line::Tsuki)));
        }
        willChange_ = !feeder && rng_.Next() < Lerp(0.0f, 0.9f, skill);
        changeUsed_ = false;
        bluff_ = !feeder && rng_.Next() < Lerp(-0.08f, 0.28f, skill);
      }
    } else if (me.act == Act::Seme) {
      lmbHold_ += dt;
      if (gap > 2.60f) down |= kW;
      if (dragTicks_ == 0 && lmbHold_ >= semeFor_ && gap < 2.75f) {
        planKeys_ = gap > 1.95f ? kW : (gap < 1.05f ? kS : (rng_.Next() < 0.25f ? kA : 0u));
        BeginDrag(DragFromLine(plan_, tn.swapDou > 0.5f), R * 1.25f / Lerp(tn.slowMin, 1.0f, me.sta / 100.0f), 6);
      }
      if (lmbHold_ > semeFor_ + 0.8f) lmb_ = false;
    } else if (me.act == Act::Strike) {
      if (!me.strike.planned) down |= planKeys_;
      // Người chơi đỡ sớm thì đổi sang đường đang hở.
      const Seen& g = Look(Lerp(0.24f, 0.12f, skill));
      const bool read = (willChange_ && g.guard == me.strike.line) || (bluff_ && me.actT > 0.16f);
      if (read && !changeUsed_ && dragTicks_ == 0 && me.actT < tn.tChange - 0.04f && me.strike.settle > 0.09f) {
        const Line other = me.strike.line == Line::Men ? Line::DouMigi : Line::Men;
        BeginDrag(DragFromLine(other, tn.swapDou > 0.5f), R * 1.1f, 4);
        changeUsed_ = true;
      }
      if (me.actT > tn.tChange) lmb_ = false;
      wait_ = feeder ? 1.5f : rng_.Range(Lerp(1.8f, 0.9f, skill), Lerp(3.6f, 2.8f, skill));
    } else {
      lmb_ = false;
    }
  }

  if (dragTicks_ > 0) {
    in.dx = drag_.x / tn.mouseGain;
    in.dy = drag_.y / tn.mouseGain;
    --dragTicks_;
  }
  if (lmb_) down |= kLmb;
  if (rmb_) down |= kRmb;
  in.held = down;
  in.pressed = down & ~prev_;
  in.released = prev_ & ~down;
  prev_ = down;
  return in;
}

}  // namespace kendo
