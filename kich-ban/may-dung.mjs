// Máy dựng động tác bằng mã, không cần Blender và không cần nướng ra tệp.
// Viết tư thế theo mốc thời gian (DongThoiGian), máy tự giải xương (Khung), rồi đặt lên người đã tải bằng dien.mjs.
// Hệ của tham số: cm và độ, gốc ở sàn giữa hai chân. x > 0 là bên TRÁI của nhân vật, y < 0 là phía TRƯỚC mặt, z hướng lên.
// Số viết cho người 158 cm tính tới khớp đầu; người khác tự nhân theo cao. Ra tới three.js mới đổi sang mét, trục y lên, mặt nhìn +z.
const DO = Math.PI / 180, { sin, cos, sqrt, abs, min, max, hypot, atan2, asin } = Math;
export const cong = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], tru = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], nhan = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
export const cham = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cheo = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const dai = (a) => hypot(...a), dv = (a) => nhan(a, 1 / max(dai(a), 1e-9));
// ma trận 3x3 theo hàng
const I3 = [1, 0, 0, 0, 1, 0, 0, 0, 1];
export const mm = (A, B) => { const C = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) C.push(A[i * 3] * B[j] + A[i * 3 + 1] * B[j + 3] + A[i * 3 + 2] * B[j + 6]); return C; };
export const mv = (A, v) => [0, 3, 6].map((i) => A[i] * v[0] + A[i + 1] * v[1] + A[i + 2] * v[2]);
export const tr = (A) => [A[0], A[3], A[6], A[1], A[4], A[7], A[2], A[5], A[8]];
const cot = (a, b, c) => [a[0], b[0], c[0], a[1], b[1], c[1], a[2], b[2], c[2]], layCot = (A, j) => [A[j], A[j + 3], A[j + 6]];
export function quay(truc, g) { const [x, y, z] = dv(truc), c = cos(g), s = sin(g), t = 1 - c; return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c]; }
/** độ. y > 0 quay về bên trái của mình, p > 0 cúi, r > 0 nghiêng sang trái của mình */
export const ypr = (y = 0, p = 0, r = 0) => mm(mm(quay([0, 0, 1], y * DO), quay([1, 0, 0], p * DO)), quay([0, 1, 0], r * DO));
const khung3 = (a, b) => { a = dv(a); const c = dv(cheo(a, b)); return cot(a, cheo(c, a), c); };
const goc = (a, b) => atan2(dai(cheo(a, b)), cham(a, b));

/** Giá trị nghỉ của mọi tham số. Viết tham số lạ thì máy báo lỗi. */
export const MAC = {
  hong: [0, 0, -.6], hong_xoay: [0, 0, 0], lung: [0, 2, 0], dau: [0, -2, 0], vai_l: [0, 0], vai_r: [0, 0],
  chan_l: [10, 1, 0], chan_r: [-10, 1, 0], chan_xoay_l: 9, chan_xoay_r: -9, got_l: 0, got_r: 0, gap_chan_l: 0, gap_chan_r: 0,
  tay_l: [28, -6, 84], tay_r: [-28, -6, 84], ngon_l: [.05, -.18, -1], ngon_r: [-.05, -.18, -1], cai_l: [-.25, -1, .1], cai_r: [.25, -1, .1], khuyu_l: [.55, .9, 0], khuyu_r: [-.55, .9, 0],
  tay_theo_nguc_l: 1, tay_theo_nguc_r: 1, nam_l: .32, nam_r: .32, ngoncai_l: .4, ngoncai_r: .4, tro_l: null, tro_r: null,
  kiem: null, kiem_tay: [.3, -24, 104], kiem_huong: [0, -cos(21 * DO), sin(21 * DO)], kiem_cach: 25.5, kiem_khuyu: 0, kiem_theo_nguc: 0, kiem_dau: 1, kiem_dung: null, // [nghiêng độ sang +x, nghiêng độ sang +y]: chuôi shinai dựng trên đầu ngón trỏ phải, mũi lên trời
  ex: 0, ey: 0, x: 0, y: 0, huong: 0, cheo: 0, ko: [30, -20, 90], kd: [0, -.5, -.85], kh: [8.5, 7, 0],
};
/** Nét mặt dựng sẵn, ghép từ 34 đơn vị có trong tệp người. Tên không có left hay right thì chạy cả hai bên. */
export const NET = {
  khong: {}, nghiem: { "eyebrows-down": .45, "mouth-compression": .35, "eye-slit": .15 },
  soc: { "eyebrows-up": .9, "eyebrows-inner-up": .4, "eye-opened-up": 1, "mouth-open": .45, "mouth-parling": .3 },
  ghe: { "eyebrows-down": .7, "eyebrows-inner-up": .5, "eye-slit": .6, "nose-left-elevation": .9, "nose-right-elevation": .9, "nose-compression": .6, "mouth-depression": .7, "mouth-elevation": .4 },
  nin: { "eyebrows-inner-up": .35, "mouth-compression": .9, "mouth-corner-puller": .25, "eye-slit": .25, "nose-dilatation": .5 },
  cuoi: { "mouth-corner-puller": .85, "mouth-parling": .35, "eye-slit": .35, "eyebrows-extern-up": .3 },
  cuoi_to: { "mouth-corner-puller": 1, "mouth-open": .6, "mouth-parling": .6, "eye-slit": .6, "eyebrows-up": .4 },
  gao: { "mouth-open": 1, "mouth-parling": .6, "mouth-retraction": .4, "eyebrows-down": .8, "eye-slit": .5, "nose-elevation": .4 },
  meu: { "eyebrows-inner-up": 1, "mouth-depression": .9, "mouth-elevation": .5, "eye-slit": .2 },
  nhin_ngang: { "eyebrows-left-up": .7, "eyebrows-right-down": .5, "eye-slit": .35, "mouth-compression": .3 },
  nham: { "eye-closure": 1 },
};
/** Hai tay chắp sau lưng, dáng đứng của sempai. */
export const SAU_LUNG = { tay_l: [5.5, -19, 88], tay_r: [-5.5, -20.5, 86], ngon_l: [-.75, -.35, -.5], ngon_r: [.75, -.35, -.5], cai_l: [-.2, -.9, .35], cai_r: [.2, -.9, .35], khuyu_l: [.95, .5, -.2], khuyu_r: [-.95, .5, -.2], nam_l: .25, nam_r: .25 };

/** Ngồi seiza. Từ đứng xuống thì chuyển trong 1 giây trở lên, và cho gối trái xuống trước. gap_chan là độ duỗi mu bàn chân ra sau. */
export const SEIZA = { hong: [0, 17.5, -71], chan_l: [7, 19, 0], chan_r: [-7, 19, 0], chan_xoay_l: 4, chan_xoay_r: -4, gap_chan_l: 160, gap_chan_r: 160, lung: [0, 1, 0], tay_l: [13, -23, 95], tay_r: [-13, -23, 95], ngon_l: [-.25, -.85, -.45], ngon_r: [.25, -.85, -.45], cai_l: [-.9, .2, .1], cai_r: [.9, .2, .1], khuyu_l: [.8, .5, 0], khuyu_r: [-.8, .5, 0], nam_l: .15, nam_r: .15 };

const em = (x) => { x = min(max(x, 0), 1); return x * x * x * (x * (x * 6 - 15) + 10); }, nayRa = (x) => { x = min(max(x, 0), 1) - 1; return 1 + 2.2 * x ** 3 + 1.2 * x * x; };
const tron = (a, b, u) => Array.isArray(b) ? b.map((v, i) => a[i] + (v - a[i]) * u) : a + (b - a) * u;
export class DongThoiGian {
  constructor(tho = 1) { this.K = {}; this.nk = [[-9, .01, {}]]; this.bl = []; this.tho = tho; }
  /** Từ giây t0, chuyển các tham số tới giá trị mới trong dur giây. net: tên trong NET hoặc bảng đơn vị; nay: 1 thì vọt quá một chút rồi về. */
  to(t0, dur, { net, nay = 0, ...p } = {}) {
    for (const [k, v] of Object.entries(p)) {
      if (!(k in MAC)) throw new Error("Tham số lạ: " + k);
      (this.K[k] ??= []).push([t0, max(dur, 1e-3), v, nay]);
    }
    if (net !== undefined) { const n = typeof net === "string" ? NET[net] : net; if (!n) throw new Error("Nét mặt lạ: " + net); this.nk.push([t0, max(dur, 1e-3), n]); }
    return this;
  }
  chop(...ts) { this.bl.push(...ts); return this; }
  gia(k, t) {
    const seg = this.K[k].map((q, i) => [q, i]).sort((a, b) => a[0][0] - b[0][0] || a[1] - b[1]).map((q) => q[0]).filter((q) => q[0] <= t), goc0 = k.startsWith("tro_") ? .3 : MAC[k];
    const tai = (i, t) => { if (i < 0) return goc0; const [t0, d, x, n] = seg[i]; if (k === "kiem") return x; const u = d > 1e-3 ? (t - t0) / d : 1; return u >= 1 ? x : tron(tai(i - 1, t0), x, n ? nayRa(u) : em(u)); };
    return tai(seg.length - 1, t);
  }
  mat(t) {
    const seg = [...this.nk].sort((a, b) => a[0] - b[0]).filter((q) => q[0] <= t);
    const tai = (i, t) => { const [t0, d, x] = seg[i], u = d > 1e-3 ? em((t - t0) / d) : 1; if (u >= 1 || i === 0) return x; const a = tai(i - 1, t0), o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(x)])) o[k] = (a[k] ?? 0) * (1 - u) + (x[k] ?? 0) * u; return o; };
    const f = { ...tai(seg.length - 1, t) };
    for (const b of this.bl) { const u = abs(t - b - .07) / .09; if (u < 1) f["eye-closure"] = max(f["eye-closure"] ?? 0, 1 - u * u); }
    return f;
  }
  /** Mọi tham số lúc t, đã cộng nhịp thở và đung đưa rất nhẹ cho khỏi như tượng. */
  luc(t) {
    const c = {}; for (const k in this.K) c[k] = this.gia(k, t);
    const br = sin(t * 1.7) * this.tho, g = (k) => c[k] ?? MAC[k];
    c.lung = cong(g("lung"), [.5 * sin(t * .9), -.8 * br, .4 * sin(t * .63)]); c.hong = cong(g("hong"), [.35 * sin(t * .8), 0, .12 * br]); c.dau = cong(g("dau"), [.6 * sin(t * 1.1 + 1), .4 * br, .5 * sin(t * .7)]);
    for (const q of ["vai_l", "vai_r"]) c[q] = [g(q)[0] + .6 * br + .5, g(q)[1]];
    return c;
  }
}

/** Bộ xương ở dáng nghỉ, và phép giải tư thế. nghi: { tên: { cha, p: [x, y, z] mét hệ three.js, q } }, lấy từ d.nghi của dien.mjs. */
export class Khung {
  constructor(nghi, { tayCu = false } = {}) {
    this.tayCu = tayCu; this.nghi = nghi; this.J = {}; this.thuTu = [];
    for (const [n, { cha, p }] of Object.entries(nghi)) this.J[n] = [[p[0] * 100, -p[2] * 100, p[1] * 100], cha];
    const them = (n) => { if (this.thuTu.includes(n)) return; if (this.J[n][1]) them(this.J[n][1]); this.thuTu.push(n); };
    Object.keys(this.J).forEach(them);
    this.k = this.J.head[0][2] / 158;
  }
  h(n) { return this.J[n][0]; }
  giai() {
    const { R, T, L, fix } = this;
    for (const n of this.thuTu) {
      const [h, p] = this.J[n];
      if (p) { T[n] = cong(T[p], mv(R[p], tru(h, this.J[p][0]))); R[n] = L[n] ? mm(R[p], L[n]) : fix[n] ?? R[p]; } else { T[n] = h; R[n] = I3; }
      if (n === "pelvis") { T[n] = cong(h, this.pel); R[n] = this.pR; }
    }
  }
  chi(a, b, c, dich, cuc) {
    const A = this.T[a], u0 = tru(this.h(b), this.h(a)), v0 = tru(this.h(c), this.h(b)), l1 = dai(u0), l2 = dai(v0); let d = tru(dich, A);
    const hut = dai(d) - (l1 + l2) * .998; if (a[0] === "t") this.hutChan = max(this.hutChan, hut); else this.hutTay[a.slice(-1)] = hut;
    const L = max(min(dai(d), (l1 + l2) * .998), abs(l1 - l2) + 4); d = dv(d);
    const q = (l1 * l1 + L * L - l2 * l2) / (2 * L), hh = sqrt(max(l1 * l1 - q * q, 0)), pl = dv(tru(cuc, nhan(d, cham(cuc, d))));
    const B = cong(cong(A, nhan(d, q)), nhan(pl, hh)), C = cong(A, nhan(d, L)), n0 = cheo(u0, v0), u1 = tru(B, A), v1 = tru(C, B), n1 = cheo(u1, v1);
    const Ra = mm(khung3(u1, cheo(n1, u1)), tr(khung3(u0, cheo(n0, u0)))), xo = a.replace("upperarm_", "upperarm_twist_01_");
    if (a.startsWith("upperarm") && this.J[xo]) { // bộ xương mới: bắp tay chỉ vung và nhận 1/4 phần xoắn, xương xoắn nhận hết
      const Rp = this.R[this.J[a][1]], y = dv(u1), w0 = dv(mv(Rp, u0)), tx = cheo(w0, y), Sw = dai(tx) > 1e-6 ? mm(quay(tx, goc(w0, y)), Rp) : Rp, D = mm(Ra, tr(Sw));
      const g = atan2(cham(y, [D[7] - D[5], D[2] - D[6], D[3] - D[1]]), D[0] + D[4] + D[8] - 1); this.fix[a] = mm(quay(y, g * .25), Sw); this.fix[xo] = Ra;
    } else this.fix[a] = Ra;
    this.fix[b] = mm(khung3(v1, cheo(n1, v1)), tr(khung3(v0, cheo(n0, v0)))); this.giai();
  }
  khungTay(s) { return khung3(tru(this.h("middle_01_" + s), this.h("hand_" + s)), tru(this.h("index_01_" + s), this.h("pinky_01_" + s))); }
  /** nắm c (0 xòe, 1 nắm chặt), ngón cái th, ngón trỏ riêng idx */
  nam(s, c, th = .4, idx = null) {
    const H = this.khungTay(s), sg = s === "l" ? 1 : -1, am = [1.05, 1.35, .75], Rh = this.R["hand_" + s];
    for (const f of ["index", "middle", "ring", "pinky"]) { let R = Rh; am.forEach((a, k) => { R = mm(quay(mv(Rh, layCot(H, 1)), -sg * a * (f === "index" && idx !== null ? idx : c)), R); this.fix[`${f}_0${k + 1}_${s}`] = R; }); }
    let R = Rh; [.45, .5, .55].forEach((a, k) => { const t = k ? cong(nhan(layCot(H, 1), .55), nhan(layCot(H, 0), .5)) : cong(nhan(layCot(H, 0), .9), nhan(layCot(H, 1), .35)); R = mm(quay(mv(Rh, t), (k ? -sg : sg) * a * th), R); this.fix[`thumb_0${k + 1}_${s}`] = R; });
  }
  long(s) { const H = this.khungTay(s), sg = s === "l" ? 1 : -1; return nhan(dv(cheo(layCot(H, 1), layCot(H, 0))), -sg); } // hướng lòng bàn tay, dáng nghỉ
  tay(s, p, f, t, cuc, grip = false) {
    const H = this.khungTay(s); f = dv(f); t = dv(tru(t, nhan(f, cham(t, f)))); const R = mm(khung3(f, t), tr(H));
    if (grip) p = tru(p, mv(R, cong(nhan(layCot(H, 0), 7.6 * this.k), nhan(this.long(s), 2.9 * this.k))));
    this.chi("upperarm_" + s, "lowerarm_" + s, "hand_" + s, p, cuc); this.fix["hand_" + s] = R; this.giai();
  }
  /** Giải một tư thế. Xong thì đọc this.T (vị trí khớp, cm), this.R (độ xoay so với dáng nghỉ), this.kiem = [tay trái, hướng mũi]. */
  dat(c) {
    const k = this.k, g = (n) => c[n] ?? MAC[n]; this.R = {}; this.T = {}; this.L = {}; this.fix = {}; this.hutChan = 0; this.hutTay = { l: 0, r: 0 }; this.pel = nhan(g("hong"), k); this.pR = ypr(...g("hong_xoay"));
    const sp = g("lung"), dauu = g("dau"); for (const [n, f] of [["spine_01", .3], ["spine_02", .3], ["spine_03", .4]]) this.L[n] = ypr(...nhan(sp, f));
    this.L.neck_01 = ypr(...nhan(dauu, .4)); this.L.head = ypr(...nhan(dauu, .6));
    for (const [s, sg] of [["l", 1], ["r", -1]]) { const v = g("vai_" + s); this.L["clavicle_" + s] = mm(quay([0, 1, 0], -sg * v[0] * DO), quay([0, 0, 1], -sg * v[1] * DO)); }
    this.giai();
    for (const [s, sg] of [["l", 1], ["r", -1]]) {
      const f = g("chan_" + s), got = g("got_" + s), j = this.h("foot_" + s), b = this.h("ball_" + s), ff = dv([b[0] - j[0], b[1] - j[1], 0]), Rz = quay([0, 0, 1], g("chan_xoay_" + s) * DO - atan2(ff[0], -ff[1])), Rf = mm(Rz, quay([1, 0, 0], asin(min(got / 16, .95)) + g("gap_chan_" + s) * DO));
      this.chi("thigh_" + s, "calf_" + s, "foot_" + s, [f[0] * k, f[1] * k, j[2] + f[2] * k + got * k], mv(Rz, [sg * .1, -1, 0])); this.fix["foot_" + s] = Rf; this.fix["ball_" + s] = Rz;
    }
    this.giai(); this.kiem = null; this.hai = g("kiem") === "2"; // đang cầm kiếm hai tay
    const U = this.R.spine_03, C = this.T.spine_03, S0 = this.h("spine_03"), ik = g("kiem");
    if (ik === "2") {
      let hd = dv(g("kiem_huong")), gl = nhan(g("kiem_tay"), k); if (g("kiem_theo_nguc")) { gl = cong(C, mv(U, tru(gl, S0))); hd = mv(U, hd); }
      this.kiem = [gl, hd];
      for (const [s, G, sg] of [["l", gl, 1], ["r", cong(gl, nhan(hd, g("kiem_cach") * k)), -1]]) {
        const f0 = dv(cheo(cheo(hd, dv([sg * -.28, -max(hd[2], .2) - .35, -.75 * abs(hd[1]) - .1])), hd)), cuc = dv([.85 * sg, .2, -.6 + g("kiem_khuyu")]);
        this.tay(s, G, f0, hd, cuc, true);
        if (!this.tayCu) for (let i = 0; i < 3; i++) { // bàn tay thuận theo cẳng tay trong tầm một bàn tay nắm chuôi làm được: nghiêng so với chuôi 48 tới 90 độ, xoay quanh chuôi tối đa 34 độ
          const c = dv(tru(this.T["hand_" + s], this.T["lowerarm_" + s])), doc = min(max(cham(c, hd), 0), .67), ng = tru(c, nhan(hd, cham(c, hd))), L = dai(ng), a = L > 1e-3 ? min(goc(f0, ng), .6 * min(1, L / .3)) : 0;
          const f1 = a > 1e-4 ? mv(quay(cheo(f0, ng), a), f0) : f0; this.tay(s, G, cong(nhan(hd, doc), nhan(f1, sqrt(1 - doc * doc))), hd, cuc, true);
        }
        this.nam(s, 1, 1);
      }
    } else for (const s of ["l", "r"]) {
      let p = nhan(g("tay_" + s), k), fd = g("ngon_" + s), td = g("cai_" + s), pl = g("khuyu_" + s);
      if (g("tay_theo_nguc_" + s)) { p = cong(C, mv(U, tru(p, S0))); fd = mv(U, fd); td = mv(U, td); pl = mv(U, pl); }
      this.tay(s, p, fd, td, pl); this.nam(s, g("nam_" + s), g("ngoncai_" + s), c["tro_" + s] ?? null);
      if (ik === s) { const H = mm(this.R["hand_" + s], this.khungTay(s)); this.kiem = [cong(cong(this.T["hand_" + s], nhan(layCot(H, 0), 7.6 * k)), nhan(mv(this.R["hand_" + s], this.long(s)), 2.9 * k)), dv(nhan(layCot(H, 1), g("kiem_dau")))]; }
    }
    if (g("kiem_dung")) { const [tx, ty] = g("kiem_dung"), H = mm(this.R.hand_r, this.khungTay("r")), dauNgon = cong(this.T.hand_r, nhan(layCot(H, 0), 15 * k)), hd = dv([Math.tan(tx * DO), Math.tan(ty * DO), 1]); this.kiem = [cong(dauNgon, nhan(hd, 4.2)), hd]; } // đầu chuôi tỳ đúng đầu ngón trỏ, thân dựng đứng, nghiêng theo tham số cảnh
    this.giai(); return this;
  }
}
const sang3 = (v) => [v[0] * .01, v[2] * .01, -v[1] * .01]; // cm của máy dựng sang mét của three.js
const xoay3 = (A) => [A[0], A[2], -A[1], A[6], A[8], -A[7], -A[3], -A[5], A[4]]; // C·A·C^-1

/** Diễn một cảnh viết bằng mã trên người d (từ taiNguoi). vai: { tl, truoc?(khung, t, c) sửa tham số trước khi giải, sau?(khung, t, c) -> { mat, liec, doRoi } }. Trả về đúng dạng như d.mo(): { dai, toi(t), dung() }. */
export function dungCanh({ THREE, d, vai, dai: giay, tuyChon }) {
  const K = Object.assign(new Khung(d.nghi, tuyChon), { tamMat: d.tamMat.map((p) => [p[0] * 100, -p[2] * 100, p[1] * 100]) }), M = new THREE.Matrix4(), qw = {}, qn = Object.fromEntries(Object.entries(d.nghi).map(([n, x]) => [n, new THREE.Quaternion(...x.q)]));
  for (const n of K.thuTu) qw[n] = new THREE.Quaternion();
  const veNghi = () => { for (const n of K.thuTu) { d.xuong[n].position.fromArray(d.nghi[n].pl); d.xuong[n].quaternion.fromArray(d.nghi[n].ql); } d.datMat({}, [0, 0, 0, 0]); };
  return { dai: giay, K, dung: veNghi,
    toi(t) {
      d.dungMay?.(); t = min(max(t, 0), giay); const c = vai.tl.luc(t); vai.truoc?.(K, t, c); K.dat(c); const them = vai.sau?.(K, t, c) ?? {};
      for (const n of K.thuTu) {
        const r = xoay3(K.R[n]); M.set(r[0], r[1], r[2], 0, r[3], r[4], r[5], 0, r[6], r[7], r[8], 0, 0, 0, 0, 1); qw[n].setFromRotationMatrix(M).multiply(qn[n]);
        const p = K.J[n][1], b = d.xuong[n]; b.quaternion.copy(qw[n]); if (p) b.quaternion.premultiply(qw[p].clone().invert());
        b.position.fromArray(d.nghi[n].pl);
      }
      { const b = d.xuong.pelvis, cha = K.J.pelvis[1], q = qw[cha] ?? new THREE.Quaternion(); b.position.fromArray(sang3(tru(K.T.pelvis, K.T[cha]))).applyQuaternion(q.clone().invert()); }
      d.nguoi3.position.set((c.x ?? 0), 0, -(c.y ?? 0)); d.nguoi3.rotation.y = (c.huong ?? 0) * DO;
      const ex = c.ex ?? 0, ey = c.ey ?? 0; d.datMat(them.mat ?? vai.tl.mat(t), them.liec ?? [ex, ey, ex, ey]);
      let shinai = null;
      if (K.kiem) { const [g, h] = K.kiem; let u = abs(h[2]) < .93 ? [0, 0, 1] : [0, 1, 0]; u = dv(tru(u, nhan(h, cham(u, h)))); shinai = [...sang3(tru(g, nhan(h, 4.2))), ...sang3(cong(g, nhan(h, 114.8))), -u[0], -u[2], u[1]]; }
      return { shinai, doRoi: them.doRoi ?? null };
    } };
}
/** Đồ rời: món đã tháo ra, gốc c0 và khung F0 ở dáng nghỉ, nay nằm ở p với hướng R (cm, hệ máy dựng). Trả về [vị trí mét, quaternion] áp lên lưới của món ở dáng nghỉ. */
export function datDoRoi(THREE, p, R, c0, F0) {
  const A = mm(R, tr(F0)), t = sang3(tru(p, mv(A, c0))), r = xoay3(A), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().set(r[0], r[1], r[2], 0, r[3], r[4], r[5], 0, r[6], r[7], r[8], 0, 0, 0, 0, 1));
  return [...t, q.x, q.y, q.z, q.w];
}

/** Đi bộ thật, bàn chân bám sàn. Trả về hàm truoc(K, t, c) để đặt vào vai. tu, toi: [x, y] mét trong hệ của cảnh; huong lúc tới nơi thì tự to() tiếp trong dòng thời gian.
 *  nhac: nhấc chân bao nhiêu cm (4 là đi thường, 1 là lướt suri-ashi). Ngoài khoảng t0..t0+giay thì không đụng tới tham số. */
export function diBo({ t0, giay, tu, toi, buoc = null, nhac = 4, vung = 1 }) {
  const dx = toi[0] - tu[0], dy = toi[1] - tu[1], L = hypot(dx, dy) * 100, n = buoc ?? max(2, Math.round(L / 48)), hg = atan2(dx, -dy), truoc_ = [dx * 100 / L, dy * 100 / L], trai = [-truoc_[1], truoc_[0]];
  return (K, t, c) => {
    const w = (t - t0) / giay; if (w < 0) { c.x = tu[0]; c.y = tu[1]; c.huong ??= hg / DO; return; } if (w >= 1) { c.x = toi[0]; c.y = toi[1]; c.huong ??= hg / DO; return; }
    const u = w * (n + 1), N = n + .5, U = min(u, N), r = .8, than = L * (U < r ? U * U / 2 / r : U > N - r ? N - r - (N - U) ** 2 / 2 / r : U - r / 2) / (N - r), dat = { l: 0, r: 0 }, cao = { l: 0, r: 0 };
    for (let k = 0; k <= n; k++) { const s = k % 2 ? "l" : "r", dich = min(L, L * (k + 1.5 - r / 2) / (N - r)), v = min(max(u - k, 0), 1), a = em(v); if (v > 0) { dat[s] += (dich - dat[s]) * a; if (v < 1) cao[s] = nhac * sin(Math.PI * v); } }
    c.x = tu[0] + truoc_[0] * than / 100; c.y = tu[1] + truoc_[1] * than / 100; c.huong = hg / DO;
    for (const [s, sg] of [["l", 1], ["r", -1]]) { c["chan_" + s] = [sg * 8, -(dat[s] - than) / K.k, cao[s]]; c["chan_xoay_" + s] = sg * 6; c["got_" + s] = cao[s] ? 0 : max(0, (than - dat[s] - 8) * .45); }
    const h = [...(c.hong ?? MAC.hong)]; h[2] -= 1.6 * min(1, w * 8, (1 - w) * 8); c.hong = h;
    if (vung) for (const [s, o] of [["l", "r"], ["r", "l"]]) { const p = [...(c["tay_" + s] ?? MAC["tay_" + s])]; p[1] -= max(-14, min(14, (dat[o] - than) * .35)) * vung; c["tay_" + s] = p; }
  };
}
