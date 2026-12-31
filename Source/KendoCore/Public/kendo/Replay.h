#pragma once
#include "kendo/Match.h"

namespace kendo {

// Ghi lại trận để xem lại đúng y như lúc đấu. Lõi chạy lại từ một ảnh chụp trạng thái và các phím đã bấm,
// nên không phải lưu từng tư thế. Đối tượng này nặng hơn 1 MB: để ở bộ nhớ tĩnh hoặc cấp phát động, đừng để trên ngăn xếp.
enum class MomentKind : unsigned char { Ippon, Counter, NearMiss, Aiuchi };

struct Moment {
  MomentKind kind = MomentKind::Ippon;
  int who = 0;
  Line line = Line::None;
  int technique = 0;        // 0 đòn chủ động, khác 0 là phản đòn số technique - 1
  int special = 0;          // như JudgeReport
  Line against = Line::None;
  int side = 0;
  unsigned int flags = 0;   // năm điều kiện
  int count = 0;            // ippon thứ mấy của người này
  float clock = 0.0f;       // đồng hồ lúc chạm
  float score = 0.0f;       // đáng xem tới đâu
  int from = 0, hit = 0, to = 0;  // nhịp thứ mấy kể từ đầu trận, 120 nhịp một giây
  int ready = 0, began = 0;       // nhịp vào seme (hoặc vào thế đỡ, với phản đòn) và nhịp bắt đầu ra đòn
  // Số đo của năm điều kiện, để nói rõ vì sao được hay không
  float bladeAt = 0.0f;   // chạm ở đâu trên lưỡi: 0 sát tsuba, 1 là mũi
  float aimErr = 0.0f;    // lưỡi kiếm lệch bao nhiêu, radian
  float footOff = 0.0f;   // chân dậm sau kiếm bao nhiêu giây, âm là dậm trước
  float brokeAt = -1.0f;  // mất zanshin sau lúc chạm bao nhiêu giây, âm là giữ trọn
  float need = 0.0f;      // phải giữ zanshin bao lâu
};

class KENDOCORE_API Recorder {
 public:
  static constexpr int kMaxTicks = 120 * 420;
  static constexpr int kMaxMoments = 40;

  void Start();
  void Before(const Match& m);                                    // gọi ngay trước Match::Tick
  void After(const Match& m, const Input& a, const Input& b);     // gọi ngay sau Match::Tick, cùng hai Input đó

  int Count() const { return count_; }
  const Moment& At(int i) const { return moments_[i]; }
  int Ticks() const { return tick_; }
  float Seconds() const { return static_cast<float>(tick_) * Match::kDt; }
  // Chọn đòn hay để tua lại: mọi ippon trước, rồi tới phản đòn hụt điểm, đòn suýt được. Xếp theo thứ tự trong trận.
  int Pick(int* out, int max) const;
  int Save(int moment, unsigned char* out, int cap) const;  // gói một đòn, 0 nếu không đủ chỗ hay sai số thứ tự
  bool Load(const unsigned char* in, int n);                 // nạp gói thành Recorder chỉ có đòn đó, sai thì không đụng dữ liệu đang có

 private:
  friend class Player;
  struct Keys {
    unsigned int keys;
    float dx, dy;
  };
  struct Shot {
    int tick = -1;
    Match m;
  };
  static constexpr int kRing = 14, kEvery = 30;
  Keys log_[kMaxTicks][2];
  Shot ring_[kRing];
  Shot base_[kMaxMoments];
  Moment moments_[kMaxMoments];
  int tick_ = 0, count_ = 0;
  unsigned int seen_ = 0;
  int ready_[2] = {0, 0}, began_[2] = {0, 0};
  Act act_[2] = {Act::Kamae, Act::Kamae};
  void Add(Moment x);
};

// Phát lại một khoảnh khắc.
class KENDOCORE_API Player {
 public:
  Match m;
  void Open(const Recorder& r, int moment, float lead);  // bắt đầu trước lúc chạm lead giây
  bool Tick();                                           // chạy một nhịp, trả về false khi hết
  bool Seek(int tick);                                   // tới đúng nhịp đó, lùi cũng được
  int At() const { return tick_; }
  float Rel() const { return static_cast<float>(tick_ - moment_.hit) * Match::kDt; }  // giây so với lúc chạm
  const Moment& What() const { return moment_; }
  // Góc máy: 0 ngang thấp, 1 cao chếch, 2 qua vai người bị đánh, 3 thấp sau người đánh, 4 sát chỗ chạm.
  void View(Camera& cam, int shot, float dt);
  void Steady() { fresh_ = true; }  // khung sau đặt máy đúng chỗ ngay, không trôi dần: dùng khi tua tay

 private:
  const Recorder* rec_ = nullptr;
  Moment moment_;
  int tick_ = 0, moment_at_ = 0;
  V3 axis_, mid_, aim_;
  bool fresh_ = true;
};

// Tốc độ phát theo thời điểm: chậm hẳn lúc kiếm chạm rồi nhanh dần lại.
KENDOCORE_API float ReplaySpeed(float rel, bool slowPass);

}  // namespace kendo
