// Gói "Không Có Gì Đâu", động tác 2 (đã duyệt giọng hài): phủi vai, nín, cười một nửa rồi rút lại.
import { DongThoiGian } from "../may-dung.mjs";
export default { ma: "khong-co-gi-2", dai: 5.2, may: { dung: [.45, 1.5, 2.2], nhin: [.03, 1.4, 0], mm: 58 },
  nguoi: { nam() {
    const A = new DongThoiGian();
    A.to(0, 0, { x: 0, y: 0, huong: 4, net: "nghiem" }).to(.5, .4, { dau: [38, 14, 0], ex: 8, ey: -10, net: "nhin_ngang" });
    A.to(.55, .24, { tay_r: [-27, -34, 108], tay_theo_nguc_r: 0, khuyu_r: [-.5, -.4, -.9] }).to(.79, .18, { tay_r: [-10, -37, 130] }).to(.58, .36, { ngon_r: [.92, .05, .15], cai_r: [.1, -.2, 1] }).to(.97, .2, { tay_r: [6, -17, 137], nam_r: .3, ngoncai_r: .35 }); // vòng qua trước ngực, đừng đi thẳng: tay sẽ xuyên giáp
    for (const u of [1.2, 1.62, 2.04]) A.to(u, .13, { tay_r: [20, -15, 135], ngon_r: [.95, .2, -.1], nay: 1 }).to(u + .15, .22, { tay_r: [6, -18, 138], ngon_r: [.92, .05, .2] });
    A.to(2.42, .2, { tay_r: [-10, -38, 128] }).to(2.62, .18, { tay_r: [-29, -33, 104] }).to(2.8, .3, { tay_r: [-28, -6, 84], ngon_r: [-.05, -.18, -1], cai_r: [.25, -1, .1], nam_r: .32, khuyu_r: [-.55, .9, 0], dau: [0, -7, 0], ex: 0, ey: 0, net: "nghiem" });
    A.to(3.1, .5, { net: "nin" }).to(3.65, .3, { net: { "mouth-corner-puller": 1, "mouth-parling": .5, "eye-slit": .4, "eyebrows-inner-up": .5 }, dau: [4, -9, 4] }).to(4.2, .1, { net: { "mouth-corner-puller": -.2, "eyebrows-down": .7, "mouth-compression": .6 }, dau: [0, -2, 0], nay: 1 }).chop(2.7, 4.7);
    return { tl: A };
  } } };
