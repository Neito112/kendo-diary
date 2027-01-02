// Ngón chân, kết A: suri-ashi êm, ngón út gặp chân ghế, đứng im không thở, lướt tiếp chậm hơn mắt ngấn nước.
import { DongThoiGian, diBo, MAC } from "../may-dung.mjs";
export default { ma: "nhac-chan", ket: 0, dai: 9, may: { dung: [-1.15, 1.35, 3.1], nhin: [.15, 1.05, 0], mm: 45 },
  nguoi: { nam() {
    const A = new DongThoiGian();
    A.to(0, 0, { x: -.65, y: 0, huong: 90, net: "nghiem", kiem: "2", kiem_tay: MAC.kiem_tay, kiem_huong: MAC.kiem_huong, chan_l: [7, 12, 0], chan_r: [-7, -19, 0] });
    A.to(2.55, .1, { net: { "eye-opened-up": 1, "mouth-compression": 1, "eyebrows-inner-up": .6 }, dau: [0, 8, 0], ey: -18, lung: [0, 5, 0], nay: 1 }); // cộp
    A.to(3.1, .25, { net: "nin", dau: [0, 12, 0], ey: -22 }).to(5.2, .3, { net: { "mouth-compression": 1, "nose-dilatation": .8, "eyebrows-inner-up": .8, "eye-slit": .3 }, vai_l: [4, 0], vai_r: [4, 0] }); // mười giây không thở, nén
    A.to(5.9, .4, { net: "meu", dau: [0, -3, 0], ey: 0, lung: [0, 2, 0], vai_l: [0, 0], vai_r: [0, 0] }).chop(6.1);
    A.to(8.2, .4, { net: { "eyebrows-inner-up": .9, "mouth-depression": .7, "eye-slit": .45 }, dau: [0, -5, 3] });
    const d1 = diBo({ t0: .3, giay: 2.2, tu: [-.65, 0], toi: [.05, 0], buoc: 3, nhac: 1, vung: 0 });
    const d2 = diBo({ t0: 6.0, giay: 2.7, tu: [.05, 0], toi: [.6, 0], buoc: 3, nhac: .7, vung: 0 });
    return { tl: A, truoc: (K, t, c) => { if (t < 6) d1(K, t, c); else d2(K, t, c); if (t >= 2.55 && t < 6) { c.x = .05; c.y = 0; c.huong = 90; } } };
  } } };
