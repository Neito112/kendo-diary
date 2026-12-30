// Đo tay và lưỡi kiếm của nhân vật trận đấu ở cả 15 động tác mẫu. Chạy từ gốc repo, trên nhánh có thư mục vat-pham/, sau `npm ci` trong web/:
//   node kich-ban/rig/do-tay.mjs            -> bảng, thoát mã 1 nếu còn chỗ hỏng
//   node kich-ban/rig/do-tay.mjs 2          -> từng khung của động tác số 2 (Men)
import { readFileSync } from "node:fs"; import { createRequire } from "node:module"; import { pathToFileURL } from "node:url"; import { resolve } from "node:path";
const goc = process.cwd(), can = createRequire(resolve(goc, "web/package.json")), ba = can.resolve("three").replace("three.cjs", "three.module.js"), u = (p) => pathToFileURL(p).href;
const THREE = await import(u(ba)), J3 = ba.replace(/build.three\.module\.js$/, "examples/jsm/"), { GLTFLoader } = await import(u(J3 + "loaders/GLTFLoader.js")), { MeshoptDecoder } = await import(u(J3 + "libs/meshopt_decoder.module.js"));
const { taiKho } = await import(u(resolve(goc, "vat-pham/nguon/nhan-vat.js"))), { loadCore } = await import(u(resolve(goc, "web/src/core.js")));
globalThis.self ??= globalThis; globalThis.fetch = async (f) => ({ ok: true, json: async () => JSON.parse(readFileSync(f)) }); for (const k of ["warn", "error"]) { const im = console[k]; console[k] = (...a) => { if (!String(a[0]).startsWith("THREE")) im(...a); }; }
THREE.TextureLoader.prototype.load = (f, ok) => { const t = new THREE.Texture(); setTimeout(() => ok?.(t)); return t; };
class Nap extends GLTFLoader { constructor() { super(); this.register(() => ({ name: "x", loadTexture: async () => new THREE.Texture() })); } loadAsync(f) { const b = readFileSync(f); return new Promise((ok, no) => this.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), "", ok, no)); } }
const kho = await taiKho({ THREE, GLTFLoader: Nap, MeshoptDecoder, goc: resolve(goc, "vat-pham") + "/" }), core = await loadCore(readFileSync(resolve(goc, "choi/kendo.wasm"))), V = THREE.Vector3, G = 180 / Math.PI, mot = process.argv[2] === undefined ? null : +process.argv[2]; let hong = 0;
for (const ai of ["nam", "nu"]) {
  const ks = new kho.KiemSi(new THREE.Scene(), { nguoi: ai }), g = (a, b, c) => new V().subVectors(ks.T[a], ks.T[b]).angleTo(new V().subVectors(ks.T[c], ks.T[b])) * G; console.log(ai);
  core.demos().forEach((dm, i) => {
    if (mot !== null && mot !== i) return; const n = Math.round(core.demo(i) * 60), m = {}; let h0 = null, e0 = null, lat = 0, lui = 0;
    for (let k = 1; k <= n; k++) {
      core.step(1 / 60); while (core.event()); ks.update(core.pose(), 0); lui = Math.max(lui, ks.truot);
      const h = new V().subVectors(ks.v[20], ks.v[18]).normalize(), e = ks.v[21].clone(); if (h0 && e0.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(h0, h)).angleTo(e) * G > 90) lat++; h0 = h; e0 = e;
      const r = { "cổ tay trái": g("lowerarm_l", "hand_l", "middle_01_l"), "cổ tay phải": g("lowerarm_r", "hand_r", "middle_01_r"), "khuỷu trái": g("upperarm_l", "lowerarm_l", "hand_l"), "khuỷu phải": g("upperarm_r", "lowerarm_r", "hand_r") };
      for (const x in r) if (!m[x] || r[x] < m[x][0]) m[x] = [r[x], k / 60]; if (mot !== null && k % 3 === 0) console.log((k / 60).toFixed(2), Object.entries(r).map(([x, y]) => x + " " + y.toFixed(0)).join("  "));
    }
    const xau = lat > 0 || m["cổ tay trái"][0] < 110 || m["cổ tay phải"][0] < 110 || lui > .02; hong += xau; console.log(xau ? " HONG" : " DAT ", i, dm.name, "| lưỡi lật", lat, "lần |", Object.entries(m).map(([x, [y, t]]) => `${x} ${y.toFixed(0)}@${t.toFixed(2)}`).join(", "), "| kiếm lùi", (lui * 100).toFixed(1), "cm");
  });
}
console.log(hong ? `${hong} chỗ hỏng` : "đạt: 15 động tác, hai người"); process.exit(hong ? 1 : 0);
