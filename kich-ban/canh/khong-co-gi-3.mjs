// Gói "Không Có Gì Đâu", động tác 3 (đã duyệt giọng hài): cúi chào thật sâu, vai rung vì cười, đứng lên mặt lạnh.
import { DongThoiGian, MAC } from "../may-dung.mjs";
const { tay_l, tay_r, khuyu_l, khuyu_r } = MAC;
export default { ma: "khong-co-gi-3", dai: 5.6, may: { dung: [-.9, 1.38, 3.1], nhin: [0, 1.12, 0], mm: 42 },
  nguoi: { nam() {
    const A = new DongThoiGian(); let t = 2;
    A.to(0, 0, { x: 0, y: 0, huong: -6, net: "nghiem", chan_l: [9, 3, 0], chan_r: [-9, 3, 0] }).to(.5, .75, { hong_xoay: [0, 42, 0], hong: [0, 12, -2], lung: [0, 8, 0], dau: [0, 4, 0], tay_l: [19, -27, 87], tay_r: [-19, -27, 87], khuyu_l: [.9, .3, 0], khuyu_r: [-.9, .3, 0] });
    for (let i = 0; i < 11; i++) { const h = 2.4 + .38 * i; A.to(t, .06, { vai_l: [h, 0], vai_r: [h, 0], lung: [0, 8 - h * .5, .5 * (-1) ** i] }).to(t + .07, .06, { vai_l: [0, 0], vai_r: [0, 0], lung: [0, 8, 0] }); t += .145; }
    A.to(2, .3, { net: "cuoi_to" }).to(3.7, .1, { net: "nghiem" }).to(3.75, .8, { hong_xoay: [0, 0, 0], hong: [0, 0, -.6], lung: [0, 1, 0], dau: [0, -3, 0], tay_l, tay_r, khuyu_l, khuyu_r }).to(4.75, .25, { net: { "mouth-corner-puller": .5, "mouth-compression": 1, "eyebrows-inner-up": .4 } }).chop(4.6);
    return { tl: A };
  } } };
