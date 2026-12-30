#include "kendo/Demo.h"

namespace kendo {

static const DemoItem kItems[] = {
    {"Chudan và seme", "Nắm tay trái ngang rốn, trước bụng một nắm tay. Mũi kiếm ngang họng, kéo dài vào mắt đối thủ.", 2.55f, 3.0f, Line::None, Move::None, -1, 1},
    {"Okuri-ashi", "Chân cùng phía hướng đi bước trước, chân kia rút theo ngay. Gót trái không chạm sàn.", 3.4f, 4.4f, Line::None, Move::None, -1, 2},
    {"Men", "Hai tay lên trên trán rồi chém thẳng, một nhịp. Lúc chạm nắm tay trái ngang ức, đi thẳng qua rồi quay lại.", 2.50f, 2.5f, Line::Men, Move::Fwd, -1, 0},
    {"Kote", "Giơ vừa đủ thấy kote qua giữa hai tay. Lúc chạm nắm tay trái ngang rốn, hai tay duỗi.", 2.50f, 2.4f, Line::KoteMigi, Move::Fwd, -1, 0},
    {"Dou", "Giơ như men, lật cổ tay trên đầu rồi chém chéo 45 độ vào dou phải của đối thủ.", 2.50f, 2.5f, Line::DouMigi, Move::Fwd, -1, 0},
    {"Hidari-dou", "Quen gọi là gyaku-dou. Như dou nhưng lật sang bên kia, vào dou trái của đối thủ.", 2.50f, 2.5f, Line::DouHidari, Move::Fwd, -1, 0},
    {"Tsuki", "Không giơ kiếm. Hai tay siết vào trong và duỗi thẳng, tay trái không nhấc cao, đâm xong về chudan ngay.", 2.02f, 1.7f, Line::Tsuki, Move::None, -1, 0},
    {"Hiki-men", "Từ thế áp sát, chân trái lùi trước, vừa lùi vừa đánh men rồi giữ khoảng cách.", 0.90f, 2.0f, Line::Men, Move::Back, -1, 0},
    {"Men-kaeshi-men", "Đưa hai tay ra trước đỡ men bằng mặt trái shinai, lật kiếm đánh men.", 2.50f, 2.6f, Line::Men, Move::Fwd, 0, 0},
    {"Men-kaeshi-dou", "Đỡ men bằng mặt trái shinai, bước chéo phải, lật kiếm đánh dou phải.", 2.50f, 2.6f, Line::Men, Move::Fwd, 1, 0},
    {"Kote-kaeshi-kote", "Mở mũi kiếm sang phải, đỡ kote bằng mặt trái shinai, lật kiếm đánh lại kote.", 2.50f, 2.5f, Line::KoteMigi, Move::Fwd, 0, 0},
    {"Kote-suriage-men", "Vuốt shinai lên gạt đòn kote rồi đánh men liền một mạch.", 2.50f, 2.5f, Line::KoteMigi, Move::Fwd, 1, 0},
    {"Dou-uchiotoshi-men", "Gạt đòn dou xuống phía phải trước, hơi lùi chếch trái rồi đánh men.", 2.50f, 2.6f, Line::DouMigi, Move::Fwd, 0, 0},
    {"Dou-kaeshi-men", "Đỡ dou bằng mặt trái shinai, lật kiếm đánh men.", 2.50f, 2.6f, Line::DouMigi, Move::Fwd, 1, 0},
    {"Tsuki-suriage-men", "Vuốt kiếm đối thủ sang trái, bước chếch phải lên trước rồi đánh men.", 2.30f, 2.4f, Line::Tsuki, Move::Fwd, 1, 0},
    {"Migi-men", "Bước chếch trái, giơ thẳng qua đầu, lật cổ tay trên đầu rồi chém chéo xuống men phải của đối thủ. Tay trái vẫn ở giữa thân.", 2.05f, 2.2f, Line::Men, Move::Left, -1, 0},
    {"Hidari-men", "Bước chếch phải, lật cổ tay trên đầu rồi chém chéo xuống men trái của đối thủ.", 2.05f, 2.2f, Line::Men, Move::Right, -1, 0},
};

int DemoCount() { return static_cast<int>(sizeof(kItems) / sizeof(kItems[0])); }
const DemoItem& DemoAt(int index) { return kItems[index < 0 || index >= DemoCount() ? 0 : index]; }

void Demo::Start(Match& m, int index) {
  *this = Demo();
  item = index;
  m.Reset(true);
  const Input none;
  Event e;
  while (m.phase != Phase::Fight) m.Tick(none, none);
  while (m.PollEvent(e)) {
  }
  m.SetGap(DemoAt(index).gap);
}

void Demo::Think(const Match& m, Input& red, Input& white) {
  const DemoItem& d = DemoAt(item);
  Input in[2];
  unsigned int down[2] = {0u, 0u};
  if (d.walk == 1) {
    // Giữ chudan, rồi seme: mũi kiếm ép vào giữa và nhích một bước nhỏ.
    if (t > 0.9f && t < 2.3f) down[0] |= kLmb;
    if (t > 1.3f && t < 1.36f) down[0] |= kW;
    if (t > 1.0f && t < 1.25f) in[0].dx = 0.0010f;
    if (t > 1.5f && t < 1.9f) in[0].dx = -0.0011f;
    if (t > 2.0f && t < 2.06f) down[0] |= kS;
  } else if (d.walk == 2) {
    if (t > 0.3f && t < 1.05f) down[0] |= kW;
    if (t > 1.3f && t < 2.05f) down[0] |= kS;
    if (t > 2.3f && t < 2.95f) down[0] |= kA;
    if (t > 3.2f && t < 3.85f) down[0] |= kD;
  } else {
    const int who = d.counter < 0 ? 0 : 1;
    const V2 dir = DragFromLine(d.line, m.tune.swapDou > 0.5f);
    const unsigned int foot = d.move == Move::Fwd ? kW : (d.move == Move::Back ? kS : (d.move == Move::Left ? kA : (d.move == Move::Right ? kD : 0u)));
    if (t > 0.25f && t < 0.62f) down[who] |= kLmb;
    if (t > 0.42f && t < 0.95f) down[who] |= foot;
    if (t > 0.45f && t < 0.50f) {
      in[who].dx = dir.x * 0.015f;
      in[who].dy = dir.y * 0.015f;
    }
    if (who == 1) {
      const Fighter& atk = m.f[1];
      if (!guarded_ && atk.act == Act::Strike && !atk.strike.resolved && atk.strike.contact - atk.actT <= 0.165f) {
        guarded_ = true;
        drag_ = 3;
      }
      if (drag_ > 0) {
        --drag_;
        down[0] |= kRmb;
        in[0].dx = dir.x * 0.025f;
        in[0].dy = dir.y * 0.025f;
      }
      if (m.f[0].act == Act::Choice && m.f[0].actT > 0.14f) down[0] |= d.counter == 1 ? kE : kQ;
    }
  }
  for (int i = 0; i < 2; ++i) {
    in[i].held = down[i];
    in[i].pressed = down[i] & ~held_[i];
    in[i].released = held_[i] & ~down[i];
    held_[i] = down[i];
  }
  t += Match::kDt;
  red = in[0];
  white = in[1];
}

}  // namespace kendo
