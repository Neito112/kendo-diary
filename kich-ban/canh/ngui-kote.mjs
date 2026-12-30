// Ngửi kote, kết B (Neito đã duyệt giọng hài qua clip này). Hai người: nam là "ban", nu là "hanh".
import { DongThoiGian, SAU_LUNG, dv, cong, nhan, cheo, datDoRoi } from "../may-dung.mjs";
const X0 = -24.25; // mép ống tay của kote tới khớp cổ tay, cm, theo trục ngón tay
export default { ma: "ngui-kote", ket: 1, dai: 12.6, may: { dung: [-.26, 1.5, 2.7], nhin: [.09, 1.36, 0], mm: 56 },
  nguoi: {
    nam({ THREE }) {
      const A = new DongThoiGian();
      A.to(0, 0, { x: -.33, y: 0, huong: 8, ko: [17, -33, 112], kd: [-.25, -.75, -.55], kh: [8.5, 6, -1], tay_theo_nguc_l: 0, ngon_l: [-.25, -.95, .1], cai_l: [0, -.15, 1], nam_l: .45, khuyu_l: [.75, .4, -.6], dau: [-2, 16, 0], ey: -14, net: "nghiem" });
      A.to(1, .75, { ko: [1.5, -23.5, 150], kd: [.02, -.72, -.70], kh: [8.5, 7, -2], khuyu_l: [.9, .1, -.5], dau: [0, 9, 0], ey: -10 }).to(1.75, .2, { lung: [0, -3, 0], net: { "nose-dilatation": 1, "eyebrows-up": .3 }, nay: 1 }); // hít
      A.to(2.15, .12, { lung: [0, 2, 0], net: "khong" }).to(2.55, .16, { net: "soc", ey: 0, dau: [0, -9, 0], lung: [0, -7, 0], nay: 1 }).to(2.62, .25, { ko: [7, -38, 128], nay: 1 }); // đứng hình 0,4 giây rồi mới sốc
      A.to(3.1, .45, { net: "ghe" }).to(3.5, .3, { dau: [6, 12, 4], ey: -12, ex: 4 }).to(4.2, .12, { ex: 24, ey: 2, dau: [6, 2, 0] }).to(4.75, .12, { ex: -24 }).to(5.2, .15, { ex: 0, net: "nghiem" }); // liếc trái, liếc phải
      A.to(5.45, .7, { ko: [1.5, -23.5, 150], dau: [0, 9, 0], lung: [0, 1, 0], ey: -10 }).to(6.15, .5, { lung: [0, -5, 0], net: { "eye-closure": 1, "nose-dilatation": 1, "eyebrows-up": .8 } });
      A.to(6.9, .5, { net: { "eye-closure": 1, "mouth-corner-puller": .55, "mouth-compression": .5, "eyebrows-inner-up": .6 }, dau: [0, -4, 3], lung: [0, 1, 0], ko: [6, -32, 136] }).to(7.45, .22, { dau: [0, 3, 3] }).to(7.67, .22, { dau: [0, -3, 3] });
      A.to(8, .7, { ko: [39, -27, 137], kd: [-.72, -.45, -.52], kh: [1, 5, -9], ngon_l: [-.1, -.75, .65], cai_l: [.35, -.6, .7], khuyu_l: [.5, .2, -.9], dau: [38, 4, 0], huong: 16, lung: [10, 2, 0], net: "cuoi", ex: 6 }); // mời
      return { tl: A,
        // ko: miệng kote, kd: hướng mũi kote, kh: tay trái cầm lệch bao nhiêu
        truoc: (K, t, c) => { c.tay_l = cong(cong(c.ko, nhan(dv(c.kd), 10)), c.kh); },
        sau: (K, t, c) => { const X = dv(c.kd), Z = dv(cheo(X, [0, -.3, 1])), Y = cheo(Z, X); return { doRoi: { mon: "kote_r", dat: datDoRoi(THREE, cong(nhan(c.ko, K.k), nhan(X, -X0)), [X[0], Y[0], Z[0], X[1], Y[1], Z[1], X[2], Y[2], Z[2]], K.h("hand_r"), K.khungTay("r")) } }; } };
    },
    nu() {
      const B = new DongThoiGian(.7);
      B.to(0, 0, { x: .47, y: .10, huong: -4, net: "nghiem", ...SAU_LUNG, dau: [0, -1, 0] }).chop(1.4, 3.4).to(4.55, .1, { ex: -22 }).to(5.1, .1, { ex: 0 });
      B.to(8.75, .5, { ex: -14, ey: -24 }).to(9.25, .3, { dau: [-14, 8, 0] }).to(9.75, .12, { ex: -24, ey: 2 }).to(10.15, .1, { ex: -12, ey: -22 });
      B.to(10.4, 1.5, { lung: [0, -2, 17], hong: [5, 0, -.6], dau: [-8, 2, -6], ex: -20 }).to(10.6, .5, { net: { "nose-left-elevation": .7, "nose-right-elevation": .7, "eyebrows-inner-up": .4, "eyebrows-right-up": .5, "mouth-compression": .7, "eye-slit": .2 } }); // nghiêng ra xa dần
      return { tl: B };
    } } };
