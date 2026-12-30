// Đo khoảng cách đầu ngón cái tới trục chuôi ở đòn Men: node kich-ban/rig/do-ngon-cai.mjs
import { readFileSync } from "node:fs"; import { createRequire } from "node:module"; import { pathToFileURL } from "node:url"; import { resolve } from "node:path";
const goc = process.cwd(), can = createRequire(resolve(goc, "web/package.json")), ba = can.resolve("three").replace("three.cjs", "three.module.js"), u = (p) => pathToFileURL(p).href;
const THREE = await import(u(ba)), J3 = ba.replace(/build.three\.module\.js$/, "examples/jsm/"), { GLTFLoader } = await import(u(J3 + "loaders/GLTFLoader.js")), { MeshoptDecoder } = await import(u(J3 + "libs/meshopt_decoder.module.js"));
const { taiKho } = await import(u(resolve(goc, "vat-pham/nguon/nhan-vat.js"))), { loadCore } = await import(u(resolve(goc, "web/src/core.js")));
globalThis.self ??= globalThis; globalThis.fetch = async (f) => ({ ok: true, json: async () => JSON.parse(readFileSync(f)) });
THREE.TextureLoader.prototype.load = (f, ok) => { const t = new THREE.Texture(); setTimeout(() => ok?.(t)); return t; };
class Nap extends GLTFLoader { constructor() { super(); this.register(() => ({ name: "x", loadTexture: async () => new THREE.Texture() })); } loadAsync(f) { const b = readFileSync(f); return new Promise((ok, no) => this.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), "", ok, no)); } }
const kho = await taiKho({ THREE, GLTFLoader: Nap, MeshoptDecoder, goc: resolve(goc, "vat-pham") + "/" }), core = await loadCore(readFileSync(resolve(goc, "choi/kendo.wasm"))), V = THREE.Vector3;
for (const ai of ["nam", "nu"]) {
  const ks = new kho.KiemSi(new THREE.Scene(), { nguoi: ai });
  for (const t of [0.73, 0.95]) {
    core.demo(2); for (let k = 0, n = Math.round(t * 60); k < n; k++) { core.step(1 / 60); while (core.event()); }
    ks.update(core.pose(), 0);
    const butt = ks.v[18], tip = ks.v[20], h = new V().subVectors(tip, butt).normalize();
    const xa = (p) => { const d = new V().subVectors(p, butt); return d.addScaledVector(h, -d.dot(h)).length() * 100; };
    console.log(ai, t.toFixed(2), "ngón cái trái", xa(ks.T.thumb_03_l).toFixed(1), "cm, phải", xa(ks.T.thumb_03_r).toFixed(1), "cm");
  }
}
