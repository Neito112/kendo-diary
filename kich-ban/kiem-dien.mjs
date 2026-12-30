// node kich-ban/kiem-dien.mjs : kiểm máy diễn bằng số, không cần màn hình. Cần `npm ci` trong web/ trước.
import assert from "node:assert/strict"; import { readFileSync, readdirSync } from "node:fs"; import { createRequire } from "node:module"; import { pathToFileURL, fileURLToPath } from "node:url";
const can = createRequire(new URL("../web/package.json", import.meta.url)), ba = can.resolve("three").replace("three.cjs", "three.module.js"), THREE = await import(pathToFileURL(ba).href), { GLTFLoader } = await import(pathToFileURL(ba.replace(/build.three\.module\.js$/, "examples/jsm/loaders/GLTFLoader.js")).href), { taiNguoi } = await import("./dien.mjs");
globalThis.self = globalThis; console.error = console.warn = () => {}; // ảnh không giải nén được ngoài trình duyệt, bỏ qua
const D = fileURLToPath(new URL("./dong-tac/", import.meta.url)), TEP = readdirSync(D);
for (const n of ["nam", "nu"]) {
  const glb = () => new Promise((ok, no) => { const l = new GLTFLoader(); l.register((p) => ({ name: "x", loadTexture: async () => new THREE.Texture() })); const b = readFileSync(D + n + "-dien.glb"); l.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), "", ok, no); });
  const d = await taiNguoi({ THREE, GLTFLoader, nguoi: n, goc: D, glb, doc: async (f) => JSON.parse(readFileSync(D + f)) });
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
