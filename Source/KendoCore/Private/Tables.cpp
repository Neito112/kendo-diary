#include "kendo/Ai.h"
#include "kendo/Match.h"

namespace kendo {

const TuningEntry* TuningTable(int& count) {
  static const TuningEntry kTable[] = {
      {"tMen", "Men: từ lúc ra vòng tới lúc chạm (giây)", &Tuning::tMen, 0.35f, 1.2f},
      {"tKote", "Kote (giây)", &Tuning::tKote, 0.35f, 1.2f},
      {"tTsuki", "Tsuki (giây)", &Tuning::tTsuki, 0.35f, 1.2f},
      {"tDou", "Dou (giây)", &Tuning::tDou, 0.35f, 1.2f},
      {"tChange", "Điểm đổi đòn cuối (giây)", &Tuning::tChange, 0.15f, 0.6f},
      {"tPerfect", "Cửa đỡ hoàn hảo (giây)", &Tuning::tPerfect, 0.05f, 0.3f},
      {"tGuardHold", "Thế đỡ giữ bao lâu (giây)", &Tuning::tGuardHold, 0.15f, 0.6f},
      {"tChoice", "Thời gian chọn phản đòn (giây)", &Tuning::tChoice, 0.25f, 1.2f},
      {"tDoubleTap", "Hai lần ấn tính là đúp (giây)", &Tuning::tDoubleTap, 0.15f, 0.45f},
      {"tLungeAfterBack", "Ấn W sau đúp S (giây)", &Tuning::tLungeAfterBack, 0.15f, 0.8f},
      {"tLost", "Kiếm mất dấu khi đúp A, D (giây)", &Tuning::tLost, 0.1f, 0.6f},
      {"ringRadius", "Bán kính vòng seme (phần chiều cao màn hình)", &Tuning::ringRadius, 0.03f, 0.15f},
      {"mouseGain", "Độ nhạy chuột", &Tuning::mouseGain, 0.3f, 3.0f},
      {"staDrain", "Seme hao mỗi giây", &Tuning::staDrain, 5.0f, 40.0f},
      {"staRegen", "Hồi mỗi giây", &Tuning::staRegen, 5.0f, 60.0f},
      {"slowMin", "Tốc độ mũi kiếm khi cạn", &Tuning::slowMin, 0.1f, 1.0f},
      {"tExhaust", "Trễ thêm khi cạn (giây)", &Tuning::tExhaust, 0.0f, 0.6f},
      {"smallStep", "Bước nhỏ (mét)", &Tuning::smallStep, 0.1f, 0.6f},
      {"hiraki", "Đúp A, D (mét)", &Tuning::hiraki, 0.4f, 1.5f},
      {"deepBack", "Đúp S (mét)", &Tuning::deepBack, 0.5f, 1.8f},
      {"lunge", "Lao lên (mét)", &Tuning::lunge, 0.6f, 2.2f},
      {"tClinch", "Áp sát tối đa trước khi wakare (giây)", &Tuning::tClinch, 1.0f, 10.0f},
      {"swapDou", "Đảo dou trái, phải (0 hoặc 1)", &Tuning::swapDou, 0.0f, 1.0f},
  };
  count = static_cast<int>(sizeof(kTable) / sizeof(kTable[0]));
  return kTable;
}

// Mỗi thế đỡ cho hai kỹ thuật khác nhau. Tên gọi theo sách hướng dẫn của Nippon Budokan:
// đòn của đối thủ trước, cách đáp trả sau. sourced = false nghĩa là sách không có đòn này.
static const CounterDef kCounters[] = {
    {Line::Men, false, "Men-kaeshi-men", Line::Men, Move::Left, 0.45f, true},
    {Line::Men, true, "Men-kaeshi-dou", Line::DouMigi, Move::Right, 0.50f, true},
    {Line::KoteMigi, false, "Kote-kaeshi-kote", Line::KoteMigi, Move::Left, 0.40f, true},
    {Line::KoteMigi, true, "Kote-suriage-men", Line::Men, Move::Fwd, 0.0f, true},
    {Line::KoteHidari, false, "Hidari-kote-suriage-men", Line::Men, Move::Fwd, 0.0f, false},
    {Line::KoteHidari, true, "Hidari-kote-kaeshi-kote", Line::KoteMigi, Move::Right, 0.40f, false},
    {Line::DouMigi, false, "Dou-uchiotoshi-men", Line::Men, Move::Left, 0.35f, true},
    {Line::DouMigi, true, "Dou-kaeshi-men", Line::Men, Move::Right, 0.35f, true},
    {Line::DouHidari, false, "Gyaku-dou-kaeshi-men", Line::Men, Move::Left, 0.35f, false},
    {Line::DouHidari, true, "Gyaku-dou-uchiotoshi-men", Line::Men, Move::Right, 0.35f, false},
    {Line::Tsuki, false, "Tsuki-suriage-men", Line::Men, Move::Left, 0.15f, true},
    {Line::Tsuki, true, "Tsuki-suriage-men", Line::Men, Move::Right, 0.15f, true},
};
static constexpr int kCounterCount = static_cast<int>(sizeof(kCounters) / sizeof(kCounters[0]));

int CounterIndex(Line guard, bool right) {
  for (int i = 0; i < kCounterCount; ++i) {
    if (kCounters[i].guard == guard && kCounters[i].right == right) return i;
  }
  return 0;
}
const CounterDef& CounterFor(Line guard, bool right) { return kCounters[CounterIndex(guard, right)]; }
const char* CounterName(int index) {
  return index >= 0 && index < kCounterCount ? kCounters[index].name : "";
}

const char* LineName(Line line, bool) { return CallName(line); }  // tên lúc kéo trùng tên lúc chấm

// Tên đòn khi trọng tài gọi. Dou là bên phải của người bị đánh, bên trái là hidari-dou, người tập quen gọi gyaku-dou.
const char* CallName(Line line) {
  switch (line) {
    case Line::Men: return "Men";
    case Line::KoteMigi: return "Kote";
    case Line::KoteHidari: return "Hidari-kote";
    case Line::DouMigi: return "Dou";
    case Line::DouHidari: return "Gyaku-dou";
    case Line::Tsuki: return "Tsuki";
    default: return "";
  }
}

// Một nơi giữ tên đòn. Nguồn: MEXT, Nippon Budokan, luật FIK (docs/giao-viec/tran.md mục 3).
const char* StrokeName(Line line, int technique, int special, int side, Line against) {
  if (technique > 0) return CounterName(technique - 1);
  if (special == 3) {
    if (against == Line::Men && line == Line::DouMigi) return "Men-nuki-dou";
    if (against == Line::Men && line == Line::Men) return "Men-nuki-men";
    if (against == Line::Men && line == Line::KoteMigi) return "Men-nuki-kote";
    if (against == Line::KoteMigi && line == Line::Men) return "Kote-nuki-men";
  }
  if (special == 1) {
    if (line == Line::Men) return "Debana-men";
    if (line == Line::KoteMigi) return "Debana-kote";
  }
  if (special == 4) {
    if (line == Line::Men) return "Hiki-men";
    if (line == Line::KoteMigi) return "Hiki-kote";
    if (line == Line::DouMigi) return "Hiki-dou";
  }
  if (line == Line::Men && side == 1) return "Migi-men";
  if (line == Line::Men && side == 2) return "Hidari-men";
  return CallName(line);
}

const char* RankName(int rank) {
  static const char* const kNames[] = {"9 Kyu", "8 Kyu", "7 Kyu", "6 Kyu", "5 Kyu", "4 Kyu",
                                       "3 Kyu", "2 Kyu", "1 Kyu", "1 Dan", "2 Dan", "3 Dan"};
  return kNames[rank < 0 ? 0 : (rank > 11 ? 11 : rank)];
}

Line LineFromDrag(V2 drag, bool wideKote, bool swapDou) {
  const float deg = Atan2(drag.y, drag.x) / kDeg;
  const Line left = swapDou ? Line::DouHidari : Line::DouMigi;
  const Line right = swapDou ? Line::DouMigi : Line::DouHidari;
  if (deg >= 67.5f && deg < 112.5f) return Line::Men;
  if (deg >= 112.5f && deg < 157.5f) return Line::KoteMigi;
  if (deg >= 157.5f || deg < -135.0f) return left;
  if (deg < -45.0f) return Line::Tsuki;
  if (deg < 22.5f) return right;
  if (wideKote) return Line::KoteHidari;
  return deg >= 45.0f ? Line::Men : right;
}

V2 DragFromLine(Line line, bool swapDou) {
  const float s = 0.70710678f;
  switch (line) {
    case Line::Men: return {0.0f, 1.0f};
    case Line::KoteMigi: return {-s, s};
    case Line::KoteHidari: return {s, s};
    case Line::DouMigi: return {swapDou ? 1.0f : -1.0f, 0.0f};
    case Line::DouHidari: return {swapDou ? -1.0f : 1.0f, 0.0f};
    case Line::Tsuki: return {0.0f, -1.0f};
    default: return {0.0f, 0.0f};
  }
}

}  // namespace kendo
