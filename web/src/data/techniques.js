// Bảng kĩ thuật, chép đúng docs/giao-viec/dot-2.md (đã đối chiếu docs/dong-tac-kendo.md).
// line: đường kiếm trong lõi; counter: số trong bảng phản đòn hoặc -1; special như JudgeReport;
// Lõi gọi demo của hidari-dou là Gyaku-dou, counter 11 là Tsuki-suriage-men (không có chữ "phải" như bảng đề).
// side: men chéo 1 phải, 2 trái, còn lại 0; then: đòn nối tiếp (chỉ kote-men); demo: động tác mẫu trong lõi hoặc null.
const T = (id, name, kanji, group, line, counter, special, drag, foot, page, demo, text, extra = {}) =>
  ({ id, name, kanji, group, line, counter, special, side: 0, then: null, drag, foot, text, page, demo, ...extra });

export const TECHNIQUES = [
  T("men", "Men", "面", "Đòn cơ bản", 1, -1, 0, "kéo lên", "giữ W, dậm về trước", 11, "Men",
    "Giơ kiếm qua đầu tới khi thấy men đối thủ giữa hai tay, dậm bước và chém thẳng xuống giữa men trong một nhịp liền."),
  T("migi-men", "Migi-men", "右面", "Đòn cơ bản", 1, -1, 0, "kéo lên", "giữ A, bước chếch trái", 11, "Migi-men",
    "Bước chếch trái, giơ thẳng qua đầu, lật cổ tay trên đầu rồi chém chéo xuống men phải của đối thủ. Tay trái vẫn ở giữa thân.", { side: 1 }),
  T("hidari-men", "Hidari-men", "左面", "Đòn cơ bản", 1, -1, 0, "kéo lên", "giữ D, bước chếch phải", 11, "Hidari-men",
    "Bước chếch phải, lật cổ tay trên đầu rồi chém chéo xuống men trái của đối thủ.", { side: 2 }),
  T("kote", "Kote", "小手", "Đòn cơ bản", 2, -1, 0, "kéo chéo trái lên", "giữ W, dậm về trước", 13, "Kote",
    "Giơ vừa đủ thấy cổ tay phải của đối thủ qua giữa hai tay, chém thẳng xuống, tay trái dừng ngang rốn."),
  T("dou", "Dou", "胴", "Đòn cơ bản", 4, -1, 0, "kéo ngang trái", "giữ W, dậm về trước", 15, "Dou",
    "Giơ như men, lật cổ tay trên đầu rồi chém chéo 45 độ vào hông phải của đối thủ."),
  T("hidari-dou", "Hidari-dou", "左胴", "Đòn cơ bản", 5, -1, 0, "kéo ngang phải", "giữ W, dậm về trước", 15, "Gyaku-dou",
    "Giơ như men, lật cổ tay sang bên kia rồi chém chéo vào hông trái của đối thủ."),
  T("tsuki", "Tsuki", "突き", "Đòn cơ bản", 6, -1, 0, "kéo xuống", "giữ W, dậm về trước", 17, "Tsuki",
    "Không giơ kiếm. Đưa cả thân tới, mũi kiếm vào giữa họng, rồi về chudan ngay và giữ khoảng cách."),
  T("kote-men", "Kote-men", "小手面", "Shikake waza, chủ động", 2, -1, 0, "kéo chéo trái lên, rồi kéo lên", "giữ W cả hai đòn", 19, null,
    "Đánh kote trước, bước tiếp và đánh men ngay, không ngừng giữa hai đòn.", { then: 1 }),
  T("debana-men", "Debana-men", "出端面", "Shikake waza, chủ động", 1, -1, 1, "kéo lên, ngay khi họ nhích", "giữ W, dậm về trước", 20, null,
    "Đối thủ vừa nhích lên định đánh thì đánh men trước, đúng lúc đòn của họ mới bắt đầu."),
  T("debana-kote", "Debana-kote", "出端小手", "Shikake waza, chủ động", 2, -1, 1, "kéo chéo trái lên, ngay khi tay họ nhấc", "giữ W, dậm về trước", 20, null,
    "Đối thủ vừa nhấc tay để đánh thì kote hở ra. Đánh ngắn, đánh ngay lúc đó, không đợi thấy đòn."),
  T("hiki-men", "Hiki-men", "引き面", "Shikake waza, chủ động", 1, -1, 4, "kéo lên", "giữ S, vừa lùi vừa đánh", 21, "Hiki-men",
    "Từ cự ly sát, vừa lùi vừa đánh men, mũi kiếm vẫn hướng về đối thủ khi ra xa."),
  T("hiki-kote", "Hiki-kote", "引き小手", "Shikake waza, chủ động", 2, -1, 4, "kéo chéo trái lên", "giữ S, vừa lùi vừa đánh", 21, null,
    "Từ cự ly sát, vừa lùi vừa đánh kote, mũi kiếm vẫn hướng về đối thủ khi ra xa."),
  T("hiki-dou", "Hiki-dou", "引き胴", "Shikake waza, chủ động", 4, -1, 4, "kéo ngang trái", "giữ S, vừa lùi vừa đánh", 21, null,
    "Từ cự ly sát, vừa lùi vừa chém dou, mũi kiếm vẫn hướng về đối thủ khi ra xa."),
  T("men-kaeshi-men", "Men-kaeshi-men", "面返し面", "Oji waza, phản đòn", 1, 0, 0, "chuột phải kéo lên, rồi Q", "tự bước chếch theo đòn", 20, "Men-kaeshi-men",
    "Đỡ men bằng mặt bên của shinai, lật cổ tay rồi đánh lại men."),
  T("men-kaeshi-dou", "Men-kaeshi-dou", "面返し胴", "Oji waza, phản đòn", 4, 1, 0, "chuột phải kéo lên, rồi E", "tự bước chếch theo đòn", 20, "Men-kaeshi-dou",
    "Đỡ men bằng mặt bên của shinai, lật cổ tay, bước chếch rồi chém dou."),
  T("kote-kaeshi-kote", "Kote-kaeshi-kote", "小手返し小手", "Oji waza, phản đòn", 2, 2, 0, "chuột phải kéo chéo trái lên, rồi Q", "tự bước chếch theo đòn", 20, "Kote-kaeshi-kote",
    "Đỡ kote, lật cổ tay rồi đánh lại kote."),
  T("kote-suriage-men", "Kote-suriage-men", "小手摺り上げ面", "Oji waza, phản đòn", 1, 3, 0, "chuột phải kéo chéo trái lên, rồi E", "tự bước chếch theo đòn", 20, "Kote-suriage-men",
    "Vuốt kiếm lên cho đòn kote trượt đi, rồi đánh men liền trong cùng nhịp."),
  T("dou-uchiotoshi-men", "Dou-uchiotoshi-men", "胴打ち落とし面", "Oji waza, phản đòn", 1, 6, 0, "chuột phải kéo ngang trái, rồi Q", "tự bước chếch theo đòn", 20, "Dou-uchiotoshi-men",
    "Gạt đòn dou xuống phía trước, rồi đánh men khi kiếm họ còn ở thấp."),
  T("dou-kaeshi-men", "Dou-kaeshi-men", "胴返し面", "Oji waza, phản đòn", 1, 7, 0, "chuột phải kéo ngang trái, rồi E", "tự bước chếch theo đòn", 20, "Dou-kaeshi-men",
    "Đỡ dou, lật cổ tay rồi đánh men."),
  T("tsuki-suriage-men-phai", "Tsuki-suriage-men", "突き摺り上げ面", "Oji waza, phản đòn", 1, 11, 0, "chuột phải kéo xuống, rồi E", "tự bước chếch theo đòn", 20, "Tsuki-suriage-men",
    "Vuốt chếch lên cho mũi kiếm trượt qua vai, rồi đánh men."),
];

export const techniqueById = (id) => TECHNIQUES.find((t) => t.id === id) ?? null;

// Mức thuần thục 0..5: đếm lượt đủ năm điều kiện (31) trong 20 lượt gần nhất.
export function mastery(last) {
  const n = (last ?? []).slice(-20).filter((f) => f === 31).length;
  return n >= 18 ? 5 : n >= 14 ? 4 : n >= 10 ? 3 : n >= 6 ? 2 : n >= 3 ? 1 : 0;
}
