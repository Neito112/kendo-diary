// Bộ chọn kịch bản sảnh. C++17, không phụ thuộc engine, không cấp giờ hay số ngẫu nhiên từ ngoài.
// Giờ `now` tính bằng giây, tăng dần, do nơi gọi đưa vào. Cùng seed và cùng lời gọi thì ra cùng kết quả.
#pragma once
#include <cstdint>
#include <optional>
#include <string>
#include <vector>

namespace kendo::lobby {

enum class Rarity : uint8_t { Common, Uncommon, Rare, VeryRare };
enum class Group : uint8_t { Solo, Many, Reaction, Rare };
enum class Result : int8_t { Any = 0, Won = 1, Lost = -1 };

struct Scene {
  const char* id;
  Group group;
  Rarity rarity;
  uint32_t cast;       // bit theo thứ tự vai trong kich-ban.json, bit 0 là nhân vật của bạn
  const char* place;
  float cooldownMin;
  float seconds;
  int endings;
  // điều kiện, 0 nghĩa là không đòi
  float idleSec = 0;
  Result after = Result::Any;
  int loseStreak = 0, winStreak = 0;
  int hourFrom = -1, hourTo = -1;   // từ giờ này tới trước giờ kia, qua nửa đêm được
  int awayDays = 0;
  bool newGear = false, rankUp = false;
  int minVisits = 0;
  const char* needs = "";   // cờ phải có
  const char* sets = "";    // cờ bật sau khi diễn trọn
};

struct Context {
  float idleSec = 0;                 // bao lâu người chơi chưa bấm gì
  Result lastMatch = Result::Any;    // trận vừa rồi, về Any sau khi đã rời sảnh một lần
  int loseStreak = 0, winStreak = 0;
  int hour = 12;
  int awayDays = 0;
  bool newGear = false, rankUp = false;
  int visits = 0;
  uint32_t castFree = 0xffffffffu;   // vai đang rảnh ở sảnh
};

enum class Mode : uint8_t {
  Full,     // diễn trọn, có kết
  Fizzle,   // dựng chuyện rồi thôi, không có kết: để lần sau người xem không chắc nữa
  Chained,  // diễn trọn và nối ngay cảnh khác khi xong
};

struct Pick {
  int scene = -1;
  int ending = 0;       // -1 khi Fizzle
  Mode mode = Mode::Full;
  float tempo = 1;      // nhân vào tốc độ diễn
  float hold = 0;       // số giây nín thêm trước kết
  bool retry = false;   // lần trước bị cắt ngang: cho nhân vật liếc người chơi trước khi bắt đầu lại
};

class Director {
 public:
  Director(const std::vector<Scene>& scenes, uint64_t seed);

  // Hỏi mỗi khung hình hoặc mỗi giây đều được. Trả về cảnh khi đã tới lúc, còn không thì rỗng.
  std::optional<Pick> update(const Context& c, double now);
  void finish(double now);      // cảnh đang diễn đã xong
  void interrupt(double now);   // người chơi bấm phím khi đang diễn
  bool playing() const { return cur_.scene >= 0; }

  bool eligible(int scene, const Context& c, double now) const;
  bool flag(const std::string& f) const;
  int seen(int scene) const { return st_[scene].seen; }

  // Trí nhớ giữa các lần chơi. Theo mã cảnh, nên thêm bớt kịch bản không làm hỏng bản lưu cũ.
  std::string save(double now) const;
  void load(const std::string& s, double now);

 private:
  struct State { int seen = 0; double readyAt = -1; int lastEnding = -1; uint32_t used = 0; bool retry = false; int waited = 0; };
  double rnd();
  int choose(const Context& c, double now);
  const std::vector<Scene>& sc_;
  std::vector<State> st_;
  std::vector<std::string> flags_;
  std::vector<int> recent_;
  uint64_t s_;
  Pick cur_;
  double startAt_ = 0, nextAt_ = -1;
  bool chain_ = false;
};

const std::vector<Scene>& allScenes();   // sinh từ nguon/kho.py

}  // namespace kendo::lobby
