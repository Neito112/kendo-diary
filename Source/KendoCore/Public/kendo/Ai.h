#pragma once
#include "kendo/Match.h"

namespace kendo {

enum class AiMode : unsigned char { Duel, Dummy, Feeder };

// Đối thủ máy. Nó bấm phím và kéo chuột qua đúng cửa vào như người chơi,
// và chỉ thấy tư thế của người chơi sau một độ trễ. Nó không đọc phím của người chơi.
class KENDOCORE_API Ai {
 public:
  AiMode mode = AiMode::Duel;
  int rank = 3;  // 0 là 9 Kyu, 11 là 3 Dan
  Line feed = Line::None;  // chế độ Feeder: None là trộn mọi đòn

  void Reset(unsigned int seed);
  Input Think(const Match& m, int self);
  float FootEarly() const { return Lerp(0.09f, 0.0f, Skill()); }

 private:
  struct Seen {
    Act act = Act::Kamae;
    float actT = 0.0f;
    Line strike = Line::None;
    float contact = 0.7f;
    Line guard = Line::None;
    float sta = 100.0f;
    bool exhausted = false;
    bool dodging = false;
  };
  static constexpr int kHist = 96;
  Seen hist_[kHist];
  int head_ = 0, filled_ = 0;
  Rng rng_;

  float wait_ = 1.0f;
  float semeFor_ = 0.0f;
  float stepT_ = 0.0f;
  unsigned int prev_ = 0;
  bool lmb_ = false;
  bool rmb_ = false;
  float lmbHold_ = 0.0f;
  V2 drag_;
  int dragTicks_ = 0;
  Line plan_ = Line::None;
  unsigned int planKeys_ = 0;
  bool reacted_ = false;
  bool changeUsed_ = false;
  bool willChange_ = false;
  bool bluff_ = false;
  float guardAt_ = -1.0f;
  Line guardLine_ = Line::None;
  int dodge_ = 0;
  float dodgeT_ = 0.0f;
  float choiceAt_ = 0.0f;
  int feedNext_ = 0;

  float Skill() const { return static_cast<float>(rank) / 11.0f; }
  const Seen& Look(float delay) const;
  void BeginDrag(V2 dir, float len, int ticks);
};

KENDOCORE_API const char* RankName(int rank);

}  // namespace kendo
