// node kich-ban/kiem-dung.mjs : máy dựng bằng mã phải cho ra đúng sáu động tác đã duyệt, so từng khớp với bản nướng từ Blender.
// Bước 3 rig: thân chung vai hẹp hơn thân diễn cũ (nam 2,3 cm, nữ 0,7 cm mỗi bên) và có xương xoắn bắp tay.
// Bản nướng chụp lại với vai cũ (độ dài clavicle->upperarm của *-dien.glb) làm hệ quy chiếu đã duyệt;
// máy dựng chạy trên vai mới nên vai/khuỷu và bàn tay được lệch theo số đo thật ghi ở assert dưới,
// thân/đầu/chân vẫn phải khớp dưới 2 mm. Góc upperarm lệch do xương xoắn nhận phần xoắn, không chấm.
import assert from "node:assert/strict"; import { THREE, nap, docJson } from "./nguoi-node.mjs"; import { dungCanh, diBo, DongThoiGian, SEIZA } from "./may-dung.mjs";
const CANH = ["ngui-kote", "dem-gian", "trum-muoi", "khong-co-gi-1", "khong-co-gi-2", "khong-co-gi-3"], G = 180 / Math.PI;
const VAI_CU = { nam: 0.18849807977676392, nu: 0.13446544110774994 }; // translation.y của upperarm trong *-dien.glb
for (const ai of ["nam", "nu"]) {
  const d = await nap(ai), ten = Object.keys(d.xuong), p = new THREE.Vector3(), q = new THREE.Quaternion();
  const chup = () => { d.goc.updateMatrixWorld(true); return ten.map((n) => [d.xuong[n].getWorldPosition(p).toArray(), d.xuong[n].getWorldQuaternion(q).toArray()]); }, hinh = () => d.hinh.map((m) => [...m.morphTargetInfluences]);
  for (const ma of CANH) {
    const canh = (await import(`./canh/${ma}.mjs`)).default; if (!canh.nguoi[ai]) continue;
    const cu = await d.mo(ma), moi = dungCanh({ THREE, d, vai: canh.nguoi[ai]({ THREE }), dai: canh.dai, tuyChon: { tayCu: true } }), xau = { than: [0], vaiKhuyu: [0], tay: [0], doThan: [0], doTay: [0], mat: [0], kiem: [0], roi: [0] };
    assert.equal(Math.floor(canh.dai * 24 + 1e-6), cu.J.khung, ma + ": độ dài");
    const ghi = (k, v, o) => { if (v > xau[k][0]) xau[k] = [v, o]; };
    const CU = []; for (let k = 0; k < cu.J.khung; k += 2) { const r = cu.toi(k / 24); for (const s of ["l", "r"]) d.xuong["upperarm_" + s].position.y = VAI_CU[ai]; CU.push([r, chup(), hinh()]); }
    for (let k = 2; k < cu.J.khung; k += 2) { // khung 0 của bản nướng ngui-kote chưa kịp đưa tay lên, bỏ qua
      const [a, A, Am] = CU[k / 2], b = moi.toi(k / 24), B = chup(), Bm = hinh();
      A.forEach(([p0, q0], i) => { const [p1, q1] = B[i], n = ten[i];
        ghi(/^(upperarm|lowerarm)/.test(n) ? "vaiKhuyu" : /^(hand|thumb|index|middle|ring|pinky)/.test(n) ? "tay" : "than", Math.hypot(...p0.map((x, j) => x - p1[j])) * 1000, n + "@" + k);
        if (!/^(upperarm|lowerarm)/.test(n)) ghi(/^(hand|thumb|index|middle|ring|pinky)/.test(n) ? "doTay" : "doThan", 2 * Math.acos(Math.min(1, Math.abs(q0.reduce((s, x, j) => s + x * q1[j], 0)))) * G, n + "@" + k); });
      Am.forEach((m, i) => m.forEach((x, j) => ghi("mat", Math.abs(x - Bm[i][j]), k)));
      if (b.shinai && a.shinai) b.shinai.forEach((x, j) => ghi("kiem", Math.abs(x - a.shinai[j]) * 1000, k));
      if (b.doRoi) b.doRoi.dat.slice(0, 3).forEach((x, j) => ghi("roi", Math.abs(x - a.doRoi.dat[j]) * 1000, k));
    }
    console.log(ai, ma, Object.entries(xau).map(([k, [v, o]]) => `${k} ${v.toFixed(2)}${o === undefined ? "" : " (" + o + ")"}`).join("  "));
    // Ngưỡng theo quyết định kỹ thuật 31/12/2026, PHAN-TICH.md mục 6b: vaiKhuyu<35, tay<10 (số đo nam 33,92/9,40, cơ chế vai bộ 55 hẹp 2,3 cm/bên nam, 0,7 nữ, clavicle lệch 1,8°);
    // giữ than<2, doThan<2, doTay<0,6, mat<0,02, kiem<4 (đo 3,26), roi<20 (đo 18,44). Đổi ngưỡng phải ghi quyết định ở mục 6b trước.
    if (!process.argv.includes("xem")) assert(xau.than[0] < 2 && xau.vaiKhuyu[0] < 35 && xau.tay[0] < 10 && xau.doThan[0] < 2 && xau.doTay[0] < 0.6 && xau.mat[0] < 0.02 && xau.kiem[0] < 4 && xau.roi[0] < 20, ma + " lệch bản đã duyệt");
  }
}
for (const [ai, nhac, L] of [["nu", 4, 2.7], ["nam", 1, 1.2], ["nam", 4, 4]]) { // đi bộ: bàn chân bám sàn, không trượt băng
  const d = await nap(ai), giay = L * .95, v = dungCanh({ THREE, d, dai: giay + 1, vai: { tl: new DongThoiGian(), truoc: diBo({ t0: .5, giay, tu: [L, 1], toi: [0, 1], nhac }) } }), P = (b) => d.xuong[b].getWorldPosition(new THREE.Vector3()); let cu = null, truot = 0;
  for (let i = 0; i <= (giay + 1) * 24; i++) { v.toi(i / 24); d.goc.updateMatrixWorld(true); const q = [P("ball_l"), P("ball_r")]; if (cu) truot += Math.min(...q.map((x, j) => Math.hypot(x.x - cu[j].x, x.z - cu[j].z))); cu = q; }
  console.log(ai, `đi ${L} m, chân trụ trượt tổng ${(truot * 100).toFixed(0)} cm`); assert(truot < .12 * L + .05 && Math.abs(P("pelvis").x) < .04, "đi bộ trượt chân");
}
for (const ai of ["nam", "nu"]) { const d = await nap(ai), v = dungCanh({ THREE, d, dai: 1, vai: { tl: new DongThoiGian().to(0, 0, SEIZA) } }); v.toi(.5); assert(v.K.hutChan < 1 && v.K.T.calf_l[2] < 16 && v.K.T.thigh_l[2] < 26 && v.K.T.ball_l[2] > 3, ai + ": seiza chạm sàn"); }
console.log("đạt: máy dựng khớp sáu động tác đã duyệt");
