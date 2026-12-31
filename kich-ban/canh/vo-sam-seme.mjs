// Seme cây cột, kết A: ép cột, cột không lùi, đổi góc, cúi chào "Em thua."
import { DongThoiGian, MAC } from "../may-dung.mjs";
export default { ma: "vo-sam-seme", ket: 0, dai: 11, may: { dung: [-1.5, 1.45, 2.9], nhin: [.25, 1.2, 0], mm: 45 },
  loi: [[9.4, "ban", "Em thua."]],
  nguoi: { nam() {
    const A = new DongThoiGian();
    A.to(0, 0, { x: -.3, y: 0, huong: 90, net: "nghiem", kiem: "2", kiem_tay: MAC.kiem_tay, kiem_huong: MAC.kiem_huong, chan_l: [7, 12, 0], chan_r: [-7, -19, 0], ex: 6 });
    A.to(1.6, 1.4, { x: -.12, kiem_tay: [.3, -30, 108], lung: [0, 5, 0], dau: [0, -2, 0], net: { "eyebrows-down": .8, "mouth-compression": .6, "eye-slit": .35 } }); // ép tới
    A.to(3.6, .5, { net: "nin" }).to(4.6, .7, { x: -.26, kiem_tay: MAC.kiem_tay, lung: [0, 1, 0], dau: [0, 3, 0], net: "nghiem" }); // lùi nửa bước, tôn trọng
    A.to(5.6, .8, { huong: 58, x: -.18, y: .28, ex: -14, dau: [-16, 0, 0], net: "nhin_ngang" }); // đổi góc
    A.to(7.0, 1.1, { x: -.02, y: .12, kiem_tay: [.3, -29, 107], lung: [0, 5, 0], ex: -8, net: { "eyebrows-down": .85, "mouth-compression": .7, "eye-slit": .4 } });
    A.to(8.6, .45, { net: "khong", lung: [0, 1, 0], kiem: null, tay_l: [24, -20, 88], tay_r: [-24, -20, 88], nam_l: .3, nam_r: .3, dau: [0, 6, 0], ey: -12 }); // cột giữ trung tâm
    A.to(9.3, .55, { kiem: null, hong_xoay: [0, 34, 0], hong: [0, 9, -2], lung: [0, 7, 0], dau: [0, 5, 0], tay_l: [19, -27, 87], tay_r: [-19, -27, 87], khuyu_l: [.9, .3, 0], khuyu_r: [-.9, .3, 0], net: "nghiem", ey: -14 }); // tra kiếm, chào cột
    A.to(10.3, .4, { net: "nin" }).chop(10.5);
    return { tl: A };
  } } };
