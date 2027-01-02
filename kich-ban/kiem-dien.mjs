// node kich-ban/kiem-dien.mjs : kiểm máy diễn bằng số, không cần màn hình. Cần `npm ci` trong web/ trước.
import assert from "node:assert/strict"; import { readdirSync } from "node:fs"; import { fileURLToPath } from "node:url";
const { THREE, nap } = await import("./nguoi-node.mjs");
globalThis.self = globalThis; console.error = console.warn = () => {}; // ảnh không giải nén được ngoài trình duyệt, bỏ qua
const D = fileURLToPath(new URL("./dong-tac/", import.meta.url)), TEP = readdirSync(D);
for (const n of ["nam", "nu"]) {
  const d = await nap(n);
  for (const m of TEP.filter((f) => f.endsWith(`.${n}.json`)).map((f) => f.slice(0, -n.length - 6))) {
    const v = await d.mo(m), p = new THREE.Vector3(), out = []; for (const x of ["goc", "mat", "mat_liec"]) assert.equal(v.J[x].length, v.J.khung, m + " " + x);
    for (const t of [0, v.dai / 2, v.dai]) { const r = v.toi(t); d.goc.updateMatrixWorld(true); d.xuong.hand_r.getWorldPosition(p); out.push(p.toArray().map((x) => x.toFixed(2)).join(","), d.hinh[0].morphTargetInfluences.filter((x) => x > .01).length, r.shinai ? "kiem" : "", r.doRoi?.mon ?? ""); }
    console.log(n, m, v.dai.toFixed(1), out.join(" "));
  }
  if (n === "nam") { // lúc muỗi đậu mũi, hai mắt phải chụm vào nhau
    const v = await d.mo("trum-muoi"); v.toi(6.2); d.goc.updateMatrixWorld(true);
    const [l, r] = ["mat_trai", "mat_phai"].map((x) => new THREE.Vector3(0, 0, 1).applyQuaternion(d.goc.getObjectByName(x).getWorldQuaternion(new THREE.Quaternion())).x);
    assert(l < -0.4 && r > 0.4, "mắt lé"); v.dung();
  }
  assert.equal(Object.keys(d.hinh.find((m) => m.name === "than_nguoi").morphTargetDictionary).length, 34);
}
console.log("đạt");
