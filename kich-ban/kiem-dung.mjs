// node kich-ban/kiem-dung.mjs : máy dựng bằng mã phải cho ra đúng sáu động tác đã duyệt, so từng khớp với bản nướng từ Blender.
import assert from "node:assert/strict"; import { THREE, nap, docJson } from "./nguoi-node.mjs"; import { dungCanh, diBo, DongThoiGian, SEIZA } from "./may-dung.mjs";
const CANH = ["ngui-kote", "dem-gian", "trum-muoi", "khong-co-gi-1", "khong-co-gi-2", "khong-co-gi-3"], G = 180 / Math.PI;
for (const ai of ["nam", "nu"]) {
  const d = await nap(ai), ten = Object.keys(d.xuong), p = new THREE.Vector3(), q = new THREE.Quaternion();
  const chup = () => { d.goc.updateMatrixWorld(true); return ten.map((n) => [d.xuong[n].getWorldPosition(p).toArray(), d.xuong[n].getWorldQuaternion(q).toArray()]); }, hinh = () => d.hinh.map((m) => [...m.morphTargetInfluences]);
  for (const ma of CANH) {
    const canh = (await import(`./canh/${ma}.mjs`)).default; if (!canh.nguoi[ai]) continue;
    const cu = await d.mo(ma), moi = dungCanh({ THREE, d, vai: canh.nguoi[ai]({ THREE }), dai: canh.dai, tuyChon: { tayCu: true } }), xau = { mm: [0], do: [0], mat: [0], kiem: [0], roi: [0] };
    assert.equal(Math.floor(canh.dai * 24 + 1e-6), cu.J.khung, ma + ": độ dài");
    const ghi = (k, v, o) => { if (v > xau[k][0]) xau[k] = [v, o]; };
    const CU = []; for (let k = 0; k < cu.J.khung; k += 2) CU.push([cu.toi(k / 24), chup(), hinh()]);
    for (let k = 2; k < cu.J.khung; k += 2) { // khung 0 của bản nướng ngui-kote chưa kịp đưa tay lên, bỏ qua
      const [a, A, Am] = CU[k / 2], b = moi.toi(k / 24), B = chup(), Bm = hinh();
      A.forEach(([p0, q0], i) => { const [p1, q1] = B[i]; ghi("mm", Math.hypot(...p0.map((x, j) => x - p1[j])) * 1000, ten[i] + "@" + k); ghi("do", 2 * Math.acos(Math.min(1, Math.abs(q0.reduce((s, x, j) => s + x * q1[j], 0)))) * G, ten[i] + "@" + k); });
      Am.forEach((m, i) => m.forEach((x, j) => ghi("mat", Math.abs(x - Bm[i][j]), k)));
      if (b.shinai && a.shinai) b.shinai.forEach((x, j) => ghi("kiem", Math.abs(x - a.shinai[j]) * 1000, k));
      if (b.doRoi) b.doRoi.dat.slice(0, 3).forEach((x, j) => ghi("roi", Math.abs(x - a.doRoi.dat[j]) * 1000, k));
    }
    console.log(ai, ma, Object.entries(xau).map(([k, [v, o]]) => `${k} ${v.toFixed(2)}${o === undefined ? "" : " (" + o + ")"}`).join("  "));
    if (!process.argv.includes("xem")) assert(xau.mm[0] < 2 && xau.do[0] < 0.6 && xau.mat[0] < 0.02 && xau.kiem[0] < 2 && xau.roi[0] < 2, ma + " lệch bản đã duyệt");
  }
}
for (const [ai, nhac, L] of [["nu", 4, 2.7], ["nam", 1, 1.2], ["nam", 4, 4]]) { // đi bộ: bàn chân bám sàn, không trượt băng
  const d = await nap(ai), giay = L * .95, v = dungCanh({ THREE, d, dai: giay + 1, vai: { tl: new DongThoiGian(), truoc: diBo({ t0: .5, giay, tu: [L, 1], toi: [0, 1], nhac }) } }), P = (b) => d.xuong[b].getWorldPosition(new THREE.Vector3()); let cu = null, truot = 0;
  for (let i = 0; i <= (giay + 1) * 24; i++) { v.toi(i / 24); d.goc.updateMatrixWorld(true); const q = [P("ball_l"), P("ball_r")]; if (cu) truot += Math.min(...q.map((x, j) => Math.hypot(x.x - cu[j].x, x.z - cu[j].z))); cu = q; }
  console.log(ai, `đi ${L} m, chân trụ trượt tổng ${(truot * 100).toFixed(0)} cm`); assert(truot < .12 * L + .05 && Math.abs(P("pelvis").x) < .04, "đi bộ trượt chân");
}
for (const ai of ["nam", "nu"]) { const d = await nap(ai), v = dungCanh({ THREE, d, dai: 1, vai: { tl: new DongThoiGian().to(0, 0, SEIZA) } }); v.toi(.5); assert(v.K.hutChan < 1 && v.K.T.calf_l[2] < 16 && v.K.T.thigh_l[2] < 26 && v.K.T.ball_l[2] > 3, ai + ": seiza chạm sàn"); }
console.log("đạt: máy dựng khớp sáu động tác đã duyệt");
