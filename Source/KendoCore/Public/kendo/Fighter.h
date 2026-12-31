#pragma once
#include "kendo/Math.h"
#include "kendo/Tuning.h"

namespace kendo {

// Phím và nút. Bản PC: W A S D, chuột trái, chuột phải, Q, E.
enum Key : unsigned int {
  kW = 1u << 0, kA = 1u << 1, kS = 1u << 2, kD = 1u << 3,
  kLmb = 1u << 4, kRmb = 1u << 5, kQ = 1u << 6, kE = 1u << 7,
};

struct Input {
  unsigned int held = 0;      // đang giữ
  unsigned int pressed = 0;   // vừa ấn trong nhịp này
  unsigned int released = 0;  // vừa nhả trong nhịp này
  float dx = 0.0f;            // chuột, tính theo phần chiều cao màn hình, phải là dương
  float dy = 0.0f;            // lên là dương
};

// Đường kiếm, gọi theo phía của người BỊ đánh.
enum class Line : unsigned char { None, Men, KoteMigi, KoteHidari, DouMigi, DouHidari, Tsuki, Count };
enum class Act : unsigned char { Kamae, Seme, Strike, Zanshin, Guard, Recover, Choice, Stun };
enum class StepKind : unsigned char { None, Small, Hiraki, DeepBack, Lunge, Fumikomi };
enum class Stance : unsigned char { Chudan, Jodan, Nitou };
enum class Move : unsigned char { None, Fwd, Left, Back, Right };
enum class Result : unsigned char { Pending, Whiff, Blocked, Perfect, Landed };

// Năm điều kiện của một đòn có điểm, cộng cờ nói vì sao trượt.
enum JudgeFlag : unsigned int {
  kPlace = 1u << 0,    // đúng chỗ
  kBlade = 1u << 1,    // đúng phần kiếm (monouchi)
  kHasuji = 1u << 2,   // đúng hướng lưỡi
  kKiKenTai = 1u << 3, // kiếm chạm và chân dậm cùng lúc
  kZanshin = 1u << 4,  // giữ zanshin
  kAllFive = 31u,
  kAiuchi = 1u << 5,   // hai bên cùng trúng
};

struct PoseParam {
  // Chudan: nắm tay trái ngang rốn, trước bụng một nắm tay; mũi kiếm ngang họng,
  // kéo dài ra thì chỉ vào mắt đối thủ. Nguồn: docs/dong-tac-kendo.md.
  V3 butt{0.0f, 0.985f, 0.235f};  // đầu chuôi, hệ trục của thân: x phải, y lên, z tới trước
  float el = 20.0f * kDeg;        // góc ngẩng của kiếm
  float az = 0.0f;              // góc lệch phải của kiếm
  float lean = 0.03f;           // thân ngả tới trước (mét ở ngực)
  float roll = 0.0f;            // lưỡi nghiêng quanh thân kiếm
};

struct Step {
  StepKind kind = StepKind::None;
  float t = 0.0f, dur = 0.0f, rest = 0.0f;
  V3 delta;
  V3 side;                 // phần lách ngang, xong sớm hơn phần tiến
  float v0 = 0.0f, v1 = 0.0f;  // đà lúc vào và lúc ra, để thân không khựng giữa hai bước
  float done = 0.0f, doneSide = 0.0f;
};

struct StrikeInfo {
  Line line = Line::None;
  Move move = Move::None;
  float contact = 0.7f;     // thời điểm chạm, tính từ đầu đòn
  float t0 = 0.0f;          // lúc bắt đầu đường kiếm hiện tại (đổi đòn thì tính lại)
  float footOff = 0.03f;    // chân dậm sau khi kiếm chạm bao lâu
  bool stamped = false;
  bool planned = false;
  bool resolved = false;
  bool counter = false;
  bool fromLunge = false;
  int changes = 0;
  int technique = 0;        // tên kỹ thuật, xem TechniqueName
  V2 dir;                   // hướng kéo
  V2 anchor;                // kéo thêm sau khi ra đòn
  float settle = 0.0f;
  Result result = Result::Pending;
  unsigned int flags = 0;
  float bladeAt = 0.0f;     // chạm ở phần nào của lưỡi, 1 là mũi
  float aimErr = 0.0f;
  float startGap = 9.0f;  // cự ly hai bên lúc ra đòn, cho hiki
  float tilt = 0.0f;        // men chéo: -1 từ trái mình vào men phải của đối thủ, 1 thì ngược lại, 0 là men thẳng
};

struct Fighter {
  // Thân
  V3 pos;
  float yaw = 0.0f;
  float swordYaw = 0.0f;  // hướng mũi kiếm đang bám
  V3 footL, footR, footFromL, footFromR;
  float footLiftL = 0.0f, footLiftR = 0.0f;
  V3 vel;  // vận tốc thân, mét mỗi giây
  Stance stance = Stance::Chudan;

  // Trạng thái
  Act act = Act::Kamae;
  float actT = 0.0f;
  float sta = 100.0f;
  float staIdle = 9.0f;
  bool exhausted = false;
  float lost = 0.0f;       // còn mất dấu đối thủ bao lâu
  float stunDur = 0.0f;

  // Vòng seme
  V2 ring;
  float mouseIdle = 0.0f;
  float lmbAge = 9.0f;
  float sweepX[14] = {};
  int sweepN = 0;
  float haraiCool = 0.0f;

  StrikeInfo strike;

  // Đỡ
  Line guard = Line::None;
  float guardRise = 0.08f;
  float guardAge = 9.0f;   // từ lúc ấn đỡ gần nhất
  bool rmbArmed = false;
  float rmbT = 0.0f;
  V2 rmbDrag;
  float lockFlash = 0.0f;
  float choiceDrag = 0.0f;

  // Zanshin
  bool zanshinBroken = false;
  float brokeAt = 0.0f;  // mất zanshin sau lúc chạm bao lâu
  Move zanshinMove = Move::None;
  bool judged = false;
  float sinceContact = 99.0f;

  // Bộ pháp
  Step step;
  bool leadRight = true;
  float footEarly = 0.0f;  // người mới tập dậm chân sớm, chỉ dùng cho máy cấp thấp
  float tapAge[4] = {9.0f, 9.0f, 9.0f, 9.0f};  // W A S D
  float sinceDeepBack = 9.0f;
  bool lungeQueued = false;
  Move lastMove = Move::None;
  float lastMoveAge = 9.0f;
  float sinceDodge = 9.0f;

  // Hình thể
  PoseParam pose, poseFrom;
  float breath = 0.0f;

  // Trận
  int ippon = 0;
  int hansoku = 0;
};

// Khung xương xuất ra cho phần hình. Mỗi khớp là một điểm trong không gian trận đấu.
enum Joint : int {
  jPelvis, jChest, jNeck, jHead,
  jShL, jElL, jHaL, jShR, jElR, jHaR,
  jHipL, jKnL, jAnL, jToL, jHipR, jKnR, jAnR, jToR,
  jButt, jTsuba, jTip, jEdge /* vectơ lưỡi */, jFwd /* vectơ hướng thân */,
  kJointCount
};

constexpr float kHipHeight = 0.942f;  // hông khi đứng: chân trái gần duỗi hết, gối phải hơi chùng
constexpr float kShinaiLen = 1.18f;
constexpr float kTsubaAt = 0.30f;
constexpr float kBladeLen = kShinaiLen - kTsubaAt;

KENDOCORE_API V3 BodyOrigin(const Fighter& f);
KENDOCORE_API void SolveSkeleton(const Fighter& f, V3 out[kJointCount]);
KENDOCORE_API V3 TargetPoint(const Fighter& victim, Line line);

// Đổi hướng kéo thành đường kiếm. wideKote: đối thủ nitou hoặc jodan nên chéo phải cũng là kote.
KENDOCORE_API Line LineFromDrag(V2 drag, bool wideKote, bool swapDou);
KENDOCORE_API V2 DragFromLine(Line line, bool swapDou);

struct CounterDef {
  Line guard;
  bool right;
  const char* name;
  Line line;
  Move side;     // bước chếch
  float lateral; // mét
  bool sourced;  // có nguồn tài liệu kendo hay chưa
};
KENDOCORE_API const CounterDef& CounterFor(Line guard, bool right);
KENDOCORE_API int CounterIndex(Line guard, bool right);
KENDOCORE_API const char* LineName(Line line, bool swapDou);  // tên theo hướng kéo chuột
KENDOCORE_API const char* CallName(Line line);                // tên trọng tài gọi
KENDOCORE_API const char* StrokeName(Line line, int technique, int special, int side, Line against);
KENDOCORE_API const char* CounterName(int index);

}  // namespace kendo
