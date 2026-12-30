// Mọi con số chỉnh được nằm ở đây. Đây là đề xuất để chơi thử, không phải luật.
#pragma once

#ifndef KENDOCORE_API
#define KENDOCORE_API
#endif

namespace kendo {

struct Tuning {
  // Đòn đánh (giây, tính từ lúc kiếm vượt vòng seme tới lúc chạm)
  float tMen = 0.70f;
  float tKote = 0.60f;
  float tTsuki = 0.60f;
  float tDou = 0.72f;
  float tChange = 0.35f;       // điểm đổi đòn cuối
  float tAfterChange = 0.38f;  // đổi đòn xong còn bao lâu thì chạm
  // Đỡ
  float tGuardRise = 0.08f;
  float tGuardHold = 0.30f;
  float tPerfect = 0.15f;
  float tDragLimit = 0.40f;  // bấm chuột phải mà không kéo trong khoảng này thì hủy
  float tChoice = 0.50f;
  float tCounter = 0.32f;
  // Bộ pháp
  float tDoubleTap = 0.25f;
  float tLungeAfterBack = 0.30f;
  float smallStep = 0.28f;
  float hiraki = 0.95f;
  float deepBack = 1.10f;
  float lunge = 1.35f;
  float tLost = 0.25f;  // kiếm đối phương mất dấu khi mình đúp A, D
  // Vòng seme
  float ringRadius = 0.06f;  // phần chiều cao màn hình
  float mouseGain = 1.0f;
  // Thể lực seme
  float staDrain = 16.7f;
  float staRegen = 25.0f;
  float staRegenDelay = 0.90f;
  float staUnlock = 30.0f;
  float slowMin = 0.35f;     // tốc độ mũi kiếm còn lại khi cạn
  float tExhaust = 0.25f;    // trễ thêm khi cạn
  float guardSlow = 1.50f;   // thế đỡ lên chậm thêm tối đa bao nhiêu lần
  float costStrike = 8.0f;
  float costFeint = 10.0f;
  float costGuard = 6.0f;
  float gainPerfect = 10.0f;
  // Trận
  float matchSeconds = 180.0f;
  float courtHalf = 5.0f;
  float tClinch = 3.0f;  // áp sát quá một hơi thở mà không ai đánh thì trọng tài tách ra
  float swapDou = 0.0f;  // 1 thì đảo dou trái, phải
};

struct TuningEntry {
  const char* key;
  const char* label;
  float Tuning::*field;
  float lo, hi;
};

KENDOCORE_API const TuningEntry* TuningTable(int& count);

}  // namespace kendo
