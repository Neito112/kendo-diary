// Trùm muỗi, kết A (đã duyệt giọng hài). Muỗi có thanh máu như trùm; nam cầm kiếm nhìn theo, tự vả, chị sempai kẹp bằng hai ngón.
import { DongThoiGian, SAU_LUNG, dv, cong, tru, nhan, mv, tr, dai } from "../may-dung.mjs";
const MUI = [0, -11.589, 1.468]; // chỗ muỗi đậu trên sống mũi của nam, cm, tính từ khớp đầu
const DUONG = [[0, [-70, -75, 150]], [1, [-20, -62, 168]], [1.7, [38, -55, 158]], [2.4, [50, -45, 172]], [3.2, [20, -42, 166]], [3.75, [-17, -38, 166]], [4.3, [15, -34, 162]], [4.8, [-9, -30, 166]], [5.3, [2, -24, 164]], [5.6, null], [7.45, null], [7.9, [26, -40, 176]], [8.6, [34, -42, 168]], [9.3, [10, -44, 172]], [9.9, [30, -36, 163]], [10.45, [43, -30.5, 143.5]]];
const em = (x) => { x = Math.min(Math.max(x, 0), 1); return x * x * x * (x * (x * 6 - 15) + 10); }, G = 180 / Math.PI, kep = (x, a) => Math.min(Math.max(x, -a), a);
/** Muỗi ở đâu lúc t, cm trong hệ của nam. K là khung của nam vừa giải. */
export function muoi(K, t) {
  const mui = cong(K.T.head, mv(K.R.head, MUI)), q = DUONG.map(([u, v]) => [u, v ?? mui]);
  for (let i = 0; i + 1 < q.length; i++) { const [u0, p0] = q[i], [u1, p1] = q[i + 1]; if (u0 <= t && t < u1) { const w = em((t - u0) / (u1 - u0)), dau = 5.6 <= t && t < 7.45, r = dau ? 0 : 1.1 * Math.min(1, t < 5.6 ? Math.abs(t - 5.6) * 2 : 1); return { p: cong(cong(p0, nhan(tru(p1, p0), w)), nhan([Math.sin(t * 23), Math.sin(t * 19 + 1), Math.sin(t * 29 + 2)], r)), dau }; } }
  return { p: q.at(-1)[1], dau: false };
}
export default { ma: "trum-muoi", ket: 0, dai: 14.2, may: { dung: [-1.05, 1.5, 2.55], nhin: [.02, 1.3, .1], mm: 42 },
  catMay: [[3.2, { dung: [-.12, 1.6, 1.02], nhin: [0, 1.585, .05], mm: 58 }], [7.2, { dung: [-.4, 1.55, 1.75], nhin: [.03, 1.45, 0], mm: 46 }], [9.2, { dung: [-.15, 1.5, 2.7], nhin: [.3, 1.29, 0], mm: 44 }]],
  nguoi: {
    nam() {
      const A = new DongThoiGian();
      A.to(0, 0, { kiem: "2", net: "nghiem", chan_l: [7, 12, 0], chan_r: [-7, -19, 0], chan_xoay_l: 0, chan_xoay_r: 0, got_l: 4, x: 0, y: 0, huong: 0 }).chop(1.5);
      A.to(5.6, .25, { net: { "eyebrows-inner-up": .7, "eyebrows-up": .5, "eye-opened-up": .5 } }).to(6.5, .5, { net: { "eyebrows-down": 1, "eye-slit": .4, "mouth-compression": .8, "nose-dilatation": .8 } });
      A.to(7.2, .001, { kiem: "r", tay_theo_nguc_r: 0, tay_r: [-27, -17, 86], ngon_r: [.1, -.5, -.85], cai_r: [0, -.85, .5], nam_r: 1, ngoncai_r: 1, tay_theo_nguc_l: 0, tay_l: [30, -36, 150], ngon_l: [-.2, -.2, 1], cai_l: [-.2, 1, .2], nam_l: .05, ngoncai_l: .1, khuyu_l: [.9, -.1, -.5] }); // đúng lúc cắt máy
      A.to(7.38, .1, { tay_l: [7, -18.5, 149], ngon_l: [-.35, .2, .9], cai_l: [.7, .7, .2] }).to(7.46, .08, { dau: [-26, 4, -12], lung: [-7, 2, -3], net: { "eye-closure": 1, "mouth-retraction": .6, "mouth-compression": .6, "eyebrows-down": 1 }, nay: 1 });
      A.to(8.3, .35, { net: { "eye-left-closure": 1, "eyebrows-inner-up": .5, "mouth-compression": .5 } }).to(8.6, .4, { tay_l: [30, -14, 95], ngon_l: [-.1, -.5, -.85], cai_l: [-.3, -.9, .2], nam_l: .35 }).to(8.7, .5, { dau: [0, 0, 0], lung: [0, 2, 0], net: "meu" });
      A.to(10.95, .25, { net: "khong" }).to(11.05, .55, { dau: [46, 3, 0], ex: 14 }).to(11.6, .12, { net: "soc", nay: 1 });
      // mỗi mắt tự nhìn theo muỗi, sát mặt thì thành mắt lé
      const sau = (K, t) => { if (t >= 7.4) return {}; const { p } = muoi(K, t), giua = nhan(cong(...K.tamMat), .5), e = mv(tr(K.R.head), tru(p, cong(K.T.head, mv(K.R.head, tru(giua, K.h("head"))))));
        return { liec: K.tamMat.flatMap((m) => { const d = tru(e, tru(m, giua)); return [kep(Math.atan2(d[0], -d[1]) * G, 34), kep(Math.atan2(d[2], Math.hypot(d[0], d[1])) * G, 24)]; }) }; };
      return { tl: A, sau };
    },
    nu() {
      const B = new DongThoiGian(.6);
      B.to(0, 0, { x: .62, y: .02, huong: -3, net: "nghiem", ...SAU_LUNG }).to(10.1, .32, { tay_theo_nguc_r: 0, tay_r: [-17, -26, 146], ngon_r: [-.1, -.55, .75], cai_r: [.6, -.3, -.1], khuyu_r: [-.7, .2, -.8], nam_r: .35, ngoncai_r: .35 });
      B.to(10.4, .06, { nam_r: .62, ngoncai_r: .75, tro_r: .5 }).to(11.9, .5, { tay_r: [-26, -14, 96], ngon_r: [-.05, -.4, -.9], cai_r: [.25, -1, .1], nam_r: .32, ngoncai_r: .4 }).to(12.55, .35, { dau: [-20, 2, 0], ex: -10 }).to(12.8, .2, { net: { "eyebrows-left-up": .7, "mouth-corner-puller": .25, "eye-slit": .2 } }).chop(9.6, 12.6);
      return { tl: B };
    } } };
