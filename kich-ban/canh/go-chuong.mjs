// Hô thử, kết A: nhìn quanh, hít sâu, kiai vỡ giọng, ho hai cái chỉ vào cổ như bị cảm.
import { DongThoiGian } from "../may-dung.mjs";
export default { ma: "go-chuong", ket: 0, dai: 8, may: { dung: [-.45, 1.5, 2.7], nhin: [0, 1.32, 0], mm: 52 },
  loi: [[3.4, "ban", "MEN—í!"]],
  nguoi: { nam() {
    const A = new DongThoiGian();
    A.to(0, 0, { x: 0, y: 0, huong: 0, net: "nghiem", chan_l: [10, 8, 0], chan_r: [-10, -8, 0] });
    A.to(.7, .3, { ex: 24, dau: [34, 0, 0], net: "nhin_ngang" }).to(1.5, .35, { ex: -24, dau: [-34, 0, 0] }).to(2.2, .3, { ex: 0, dau: [0, -4, 0], net: "nghiem" });
    A.to(2.7, .55, { lung: [0, -7, 0], vai_l: [5, -2], vai_r: [5, -2], dau: [0, -12, 0], net: { "nose-dilatation": 1, "mouth-open": .35, "eyebrows-up": .5 }, tay_l: [24, -18, 92], tay_r: [-24, -18, 92], nam_l: .85, nam_r: .85 }); // hít sâu
    A.to(3.35, .14, { lung: [0, 7, 0], dau: [0, -16, 0], net: "gao", nay: 1 }).to(3.75, .12, { net: { "mouth-open": .55, "eyebrows-up": 1, "eye-opened-up": 1 }, dau: [0, -6, 0] }); // vỡ giọng
    A.to(4.7, .2, { net: "soc", ex: 18 }).to(5.15, .18, { ex: -18 }).to(5.6, .2, { ex: 0, net: "meu", lung: [0, 2, 0] }); // đứng hình, liếc
    A.to(6.0, .16, { lung: [0, 14, 0], dau: [0, 12, 0], net: { "eye-closure": .8, "mouth-open": .6 }, nay: 1 }).to(6.3, .16, { lung: [0, 4, 0], dau: [0, 4, 0] });
    A.to(6.55, .16, { lung: [0, 15, 0], dau: [0, 13, 0], nay: 1 }).to(6.9, .25, { lung: [0, 3, 0], dau: [8, 2, 4], net: "meu", tay_r: [-9, -24, 138], ngon_r: [-.4, -.7, .4], cai_r: [.7, -.4, .3], tro_r: 0, nam_r: .55, khuyu_r: [-.8, -.2, -.7], ey: -8 }); // chỉ cổ
    A.to(7.5, .3, { net: "nin" }).chop(2.5, 7.6);
    return { tl: A };
  } } };
