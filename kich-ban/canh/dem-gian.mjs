// Đếm suburi gian, kết A (đã duyệt giọng hài). "Một", "Hai", rồi "Chín mươi chín", chị sempai đứng sau lưng.
import { DongThoiGian, SAU_LUNG, MAC } from "../may-dung.mjs";
/** Một nhát suburi bắt đầu ở giây t. k = 1 là nhịp thường, lớn hơn là chậm và nặng tay. */
export const suburi = (T, t, k = 1) => T.to(t, .36 * k, { kiem_tay: [.3, -19, 174], kiem_huong: [0, .62, .78], lung: [0, -5, 0] }).to(t + .4 * k, .17, { kiem_tay: [.3, -41, 122], kiem_huong: [0, -.985, .17], lung: [0, 6, 0], chan_r: [-7, -26, 0], chan_l: [7, 10, 0], nay: 1 }).to(t + .4 * k + .35, .35, { kiem_tay: MAC.kiem_tay, kiem_huong: MAC.kiem_huong, lung: [0, 2, 0] });
export default { ma: "dem-gian", ket: 0, dai: 14.4, may: { dung: [-.75, 1.48, 3.2], nhin: [.26, 1.24, 0], mm: 45 },
  loi: [[.8, "ban", "Một."], [1.9, "ban", "Hai."], [5.2, "ban", "Chín mươi chín."], [6.3, "ban", "Một trăm!"], [10.3, "hanh", "Một."], [13.45, "ban", "…Một."]],
  // Lỗi có thật trong bản đã duyệt, giữ nguyên để đối chiếu. ĐỪNG chép sang cảnh mới; sửa được thì sửa rồi bỏ mục này.
  boQua: { "nu trượt chân": "Chị Hạnh lướt vào ở hậu cảnh mờ, chưa có bước chân; thay bằng diBo", "nam tay với tới": "từ 7,7 tới 12,1 giây kiếm hạ quá xa, tay phải rời chuôi", "nam tay còn trên chuôi": "như trên", "nam tốc độ tay phải": "nhát chém cuối, 14,8 m/s" },
  nguoi: {
    nam() {
      const A = new DongThoiGian();
      A.to(0, 0, { x: 0, y: 0, huong: 0, kiem: "2", net: "nghiem", chan_l: [7, 12, 0], chan_r: [-7, -19, 0], chan_xoay_l: 0, chan_xoay_r: 0, got_l: 4 }); suburi(A, .45); suburi(A, 1.55);
      A.to(2.75, .3, { dau: [48, 0, 0], ex: 18 }).to(3.35, .4, { dau: [-48, 0, 0], ex: -18 }).to(4.05, .35, { dau: [0, -2, 0], ex: 0 }).to(4.2, .35, { net: { "mouth-corner-puller": .75, "eyebrows-up": .5, "eye-slit": .3 } });
      suburi(A, 4.85); suburi(A, 5.95); A.to(5, .4, { net: "nghiem" }).to(6.35, .15, { net: "gao" }).to(6.75, .3, { net: "cuoi" });
      A.to(7.1, .6, { kiem_tay: [2, -24, 92], kiem_huong: [-.25, -.86, -.44], lung: [0, 1, 0], dau: [0, -8, 0] }).to(7.7, .25, { dau: [0, -2, 0] });
      A.to(8.15, .5, { ex: 25 }).to(8.5, .3, { net: "khong" }).to(8.85, 1, { dau: [62, -3, 0], lung: [14, 1, 0] }).to(9.85, .13, { net: "soc", nay: 1 }); // mắt đi trước, đầu theo sau
      A.to(11.35, .55, { dau: [0, 3, 0], lung: [0, 2, 0], ex: 0 }).to(11.6, .5, { net: "meu" }).to(12.1, .6, { kiem_tay: MAC.kiem_tay, kiem_huong: MAC.kiem_huong }); suburi(A, 12.9, 1.5);
      return { tl: A };
    },
    nu() {
      return { tl: new DongThoiGian(.6).to(0, 0, { x: 3.6, y: 1, huong: -30, net: "nghiem", ...SAU_LUNG }).to(4.6, 2, { x: .92, huong: -32 }).chop(9.2).to(9.2, .5, { dau: [-8, 2, 0] }).to(10.3, .12, { net: { "mouth-open": .38, "mouth-protusion": .3, "eyebrows-down": .3 } }).to(10.62, .15, { net: "nghiem" }) };
    } } };
