#pragma once
#include "kendo/Fighter.h"

namespace kendo {

enum class Phase : unsigned char { Ready, Fight, Encho, Yame, Over };

enum class Ev : unsigned char {
  None, Hajime, Yame, SemeOn, Strike, Change, Feint, Clash, Perfect, Hit, Whiff, Stamp, StepSmall, Dodge,
  Locked, Exhausted, Harai, CounterGo, Judge, Ippon, Hansoku, Encho, Over, GuardUp, GuardMiss, Wakare, Count
};

struct Event {
  Ev type = Ev::None;
  int who = 0;
  int a = 0;
  int b = 0;
};

struct JudgeReport {
  bool valid = false;
  int who = 0;
  Line line = Line::None;
  int technique = 0;
  unsigned int flags = 0;
  Result result = Result::Pending;
  float bladeAt = 0.0f;
  float footOff = 0.0f;
  float age = 99.0f;
  int special = 0;  // 1 debana, 3 nuki, 4 hiki
  Line against = Line::None;  // đòn hụt của đối thủ, cho nuki
  int side = 0;     // men chéo: 1 men phải, 2 men trái, gọi theo người bị đánh
};

class KENDOCORE_API Match {
 public:
  static constexpr float kDt = 1.0f / 120.0f;

  Tuning tune;
  Fighter f[2];
  Phase phase = Phase::Ready;
  float phaseT = 0.0f;
  float clock = 180.0f;
  int winner = -1;
  bool practice = false;  // tập: không tính giờ, không kết thúc trận
  JudgeReport last[2];
  float clinch = 0.0f;    // đã áp sát mà không ai đánh bao lâu
  float parting = 0.0f;   // đang lùi ra theo lệnh wakare, còn bao lâu

  void Reset(bool practiceMode);
  void Tick(const Input& a, const Input& b);
  void SetGap(float gap);  // đặt hai bên cách nhau gap mét, dùng khi trình diễn và kiểm thử
  bool PollEvent(Event& out);
  // Nhìn sự kiện mà không lấy ra: tổng số đã phát từ đầu, và sự kiện thứ back tính từ cái mới nhất.
  unsigned int EventTotal() const { return evTotal_; }
  Event EventBack(int back) const { return events_[(evHead_ + evCount_ - 1 - back + kMaxEvents * 2) % kMaxEvents]; }
  float Distance() const { return DistXZ(f[0].pos, f[1].pos); }
  bool Live() const { return phase == Phase::Fight || phase == Phase::Encho; }
  static float ZanshinNeed(bool counter);  // phải giữ zanshin bao lâu sau khi chạm
  bool WideKote(int who) const { return f[1 - who].stance != Stance::Chudan; }

 private:
  static constexpr int kMaxEvents = 96;
  Event events_[kMaxEvents];
  int evHead_ = 0, evCount_ = 0;
  unsigned int evTotal_ = 0;
  Rng rng_;

  void Push(Ev type, int who, int a = 0, int b = 0);
  void Place();
  void SetAct(int i, Act act);
  void HandleFeet(int i, const Input& in);
  void HandleMouse(int i, const Input& in);
  void StartStep(int i, StepKind kind, V3 delta, float dur, float rest);
  void StartStrike(int i, Line line, V2 dir, Move move);
  void StartCounter(int i, bool right);
  void StartGuard(int i, Line line);
  void PlanFumikomi(int i);
  void UpdateAct(int i, const Input& in);
  void UpdateBody(int i);
  void UpdatePose(int i);
  void ResolveContact(int i);
  void Judge(int i);
  void Report(int i);
  void Separate();
  void CheckCourt();
  void CheckClinch();
  void GiveIppon(int i);
  void EndMatch(int who);
  Move HeldMove(int i, const Input& in) const;
  V3 MoveVector(const Fighter& me, Move m) const;
};

// Máy quay chếch bên: thấy trọn hai shinai. Đổi bên, thu phóng, hoặc góc nhìn thứ nhất.
struct Camera {
  V3 pos, look;
  float fov = 45.0f;  // góc mở dọc, độ
  float yaw = 0.0f;
  float side = -1.0f;
  float sideGoal = -1.0f;
  float zoom = 1.0f;
  bool first = false;
  bool started = false;
  float fovFirst = 75.0f;  // góc mở góc nhìn thứ nhất, chỉnh 65 tới 90
  float yawFirst = 0.0f, pitchFirst = 0.0f;
  V3 eyeFirst;
  bool firstOn = false;
};
KENDOCORE_API void UpdateCamera(Camera& cam, const Match& m, int viewer, float dt);

}  // namespace kendo
