# Cách viết một cảnh mới

Một tệp `canh/<mã>.mjs`, đúng một kết trong ba kết của `kich-ban.json`. Mã của gói ăn mừng là `<mã gói>-<1, 2, 3>`. Ba kết của một kịch bản: `<mã>.mjs` là kết đầu tiên bạn dựng, hai kết kia là `<mã>--1.mjs`, `<mã>--2.mjs`, đánh số từ 0, và trường `ma` vẫn là mã gốc kèm đuôi đó.

```js
import { DongThoiGian, SAU_LUNG, SEIZA, diBo } from "../may-dung.mjs";
export default {
  ma: "mã trong kich-ban.json", ket: 0, dai: 9,                       // giây
  may: { dung: [-.4, 1.5, 2.7], nhin: [0, 1.3, 0], mm: 50 },          // mét, y lên, người nhìn về +z
  loi: [[1.2, "ban", "Một."]],                                         // giây, vai, chữ
  nguoi: { nam() {
    const A = new DongThoiGian();
    A.to(0, 0, { net: "nghiem", x: 0, y: 0, huong: 0 });               // mọi cảnh bắt đầu bằng to(0, 0, ...)
    A.to(1.0, .5, { dau: [30, 5, 0], ex: 12, net: "nhin_ngang" });     // từ giây 1,0 chuyển trong 0,5 giây
    A.to(2.4, .12, { net: "soc", nay: 1 }).chop(3.1);                  // nay: 1 là vọt quá một chút
    return { tl: A };                                                  // thêm truoc: diBo({...}) nếu có đi lại
  } },
};
```

| Tham số | Nghĩa (cm, độ; x > 0 bên trái của mình, y < 0 phía trước mặt, z lên) |
|---|---|
| `x`, `y`, `huong` | chỗ đứng (mét) và hướng cả người |
| `hong`, `hong_xoay`, `lung`, `dau` | dịch hông; xoay hông; xoay lưng; xoay đầu. Bộ ba góc là quay trái, cúi, nghiêng trái |
| `vai_l`, `vai_r` | nhún lên, đưa ra trước |
| `tay_*`, `ngon_*`, `cai_*`, `khuyu_*` | cổ tay ở đâu; hướng các ngón; hướng phía ngón cái; khuỷu chĩa về đâu |
| `tay_theo_nguc_*` | 1: tay đi theo ngực. 0: tay đứng yên trong không gian khi người cúi |
| `nam_*`, `tro_*`, `ngoncai_*` | 0 xòe, 1 nắm chặt; ngón trỏ riêng; ngón cái |
| `chan_*`, `chan_xoay_*`, `got_*`, `gap_chan_*` | bàn chân [ngang, trước sau, nhấc]; xoay mũi chân; nhấc gót; duỗi mu chân |
| `kiem` | `null`, `"2"` hai tay, `"l"` hoặc `"r"` một tay. Hai tay thì dùng `kiem_tay` (tay trái ở đâu), `kiem_huong` (mũi chỉ đâu) |
| `ex`, `ey` | mắt liếc sang trái, ngước lên |

Nhịp đã được duyệt, giữ y như vậy: mắt đi trước, đầu theo sau 0,2 tới 0,4 giây; có lúc đứng hình từ 0,4 giây ngay trước chỗ buồn cười; nét mặt đổi nhanh (0,12 tới 0,3 giây) rồi giữ; người đứng cạnh gần như không phản ứng. Tay đi vòng qua trước người bằng một mốc ở giữa, đừng đi thẳng xuyên giáp.
