// Nạp người diễn trong Node để kiểm bằng số. Cần `npm ci` trong web/ trước. Ảnh không giải nén được ngoài trình duyệt nên bỏ qua.
import { readFileSync } from "node:fs"; import { createRequire } from "node:module"; import { fileURLToPath, pathToFileURL } from "node:url"; import { taiNguoi } from "./dien.mjs";
const can = createRequire(new URL("../web/package.json", import.meta.url)), ba = can.resolve("three").replace("three.cjs", "three.module.js");
export const THREE = await import(pathToFileURL(ba).href);
const { GLTFLoader } = await import(pathToFileURL(ba.replace(/build.three\.module\.js$/, "examples/jsm/loaders/GLTFLoader.js")).href);
export const D = fileURLToPath(new URL("./dong-tac/", import.meta.url)), docJson = (f) => JSON.parse(readFileSync(D + f));
globalThis.self ??= globalThis; for (const k of ["warn", "error"]) { const im = console[k]; console[k] = (...a) => { if (!String(a[0]).startsWith("THREE")) im(...a); }; }
export function nap(nguoi) {
  const glb = () => new Promise((ok, no) => { const l = new GLTFLoader(); l.register(() => ({ name: "x", loadTexture: async () => new THREE.Texture() })); const b = readFileSync(D + nguoi + "-dien.glb"); l.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), "", ok, no); });
  return taiNguoi({ THREE, GLTFLoader, nguoi, goc: D, glb, doc: async (f) => docJson(f) });
}
