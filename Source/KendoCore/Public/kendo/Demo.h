#pragma once
#include "kendo/Match.h"

namespace kendo {

// Trình diễn từng động tác bằng đúng luật và đúng hình thể của trận đấu, để người tập kendo soi.
// Kiếm thủ đỏ (0) là người làm động tác.
struct DemoItem {
  const char* name;
  const char* note;    // điểm cần nhìn, theo giáo trình
  float gap;           // cự ly lúc bắt đầu
  float length;        // dài bao nhiêu giây ở tốc độ thật
  Line line;           // đòn của người đánh
  Move move;           // hướng chân
  signed char counter; // -1 đòn chủ động, 0 phản đòn Q, 1 phản đòn E
  unsigned char walk;  // 1 chudan và seme, 2 bộ pháp
};

KENDOCORE_API int DemoCount();
KENDOCORE_API const DemoItem& DemoAt(int index);

class KENDOCORE_API Demo {
 public:
  int item = 0;
  float t = 0.0f;
  void Start(Match& m, int index);
  void Think(const Match& m, Input& red, Input& white);
  bool Done() const { return t >= DemoAt(item).length; }

 private:
  unsigned int held_[2] = {0u, 0u};
  bool guarded_ = false;
  int drag_ = 0;
};

}  // namespace kendo
