// Kiểm một cảnh đã xuất: node canh/kiem-canh.mjs san3   (chạy trong web/, không cần gói nào)
// In DAT hoặc HONG từng dòng. Không chấm đẹp xấu, phần đó xem ảnh từ canh/xem.mjs.
import { readFileSync, statSync } from "node:fs";
const ten = process.argv[2], goc = new URL("../../canh/", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1");
if (!ten) { console.log("Thiếu tên cảnh"); process.exit(2); }
let hong = 0;
const cham = (ok, ten, them = "") => { if (!ok) hong++; console.log(`${ok ? "DAT " : "HONG"} ${ten}${them ? ": " + them : ""}`); };
const b = readFileSync(`${goc}${ten}.glb`), info = JSON.parse(readFileSync(`${goc}${ten}.json`, "utf8"));
const jl = b.readUInt32LE(12), g = JSON.parse(b.subarray(20, 20 + jl)), bin = b.subarray(28 + jl);
const CO = { 5120: [1, "readInt8", 127], 5121: [1, "readUInt8", 255], 5122: [2, "readInt16LE", 32767], 5123: [2, "readUInt16LE", 65535], 5125: [4, "readUInt32LE", 1], 5126: [4, "readFloatLE", 1] }, SO = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 };
const doc = (i) => {
  const a = g.accessors[i], v = g.bufferViews[a.bufferView], [s, f, d] = CO[a.componentType], n = SO[a.type], buoc = v.byteStride ?? s * n, o0 = (v.byteOffset ?? 0) + (a.byteOffset ?? 0), out = new Float32Array(a.count * n);
  for (let k = 0; k < a.count; k++) for (let j = 0; j < n; j++) { const x = bin[f](o0 + k * buoc + j * s); out[k * n + j] = a.normalized ? Math.max(x / d, -1) : x; }
  return out;
};
const nhan = (A, B) => { const r = new Array(16).fill(0); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) r[j * 4 + i] += A[k * 4 + i] * B[j * 4 + k]; return r; };
const trs = (t = [0, 0, 0], q = [0, 0, 0, 1], s = [1, 1, 1]) => { const [x, y, z, w] = q; return [(1 - 2 * (y * y + z * z)) * s[0], 2 * (x * y + z * w) * s[0], 2 * (x * z - y * w) * s[0], 0, 2 * (x * y - z * w) * s[1], (1 - 2 * (x * x + z * z)) * s[1], 2 * (y * z + x * w) * s[1], 0, 2 * (x * z + y * w) * s[2], 2 * (y * z - x * w) * s[2], (1 - 2 * (x * x + y * y)) * s[2], 0, ...t, 1]; };
let tam = 0, goi = 0, thieuSang = 0; const vach = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], vuong = new Map();
const di = (i, cha) => {
  const n = g.nodes[i], M = nhan(cha, n.matrix ?? trs(n.translation, n.rotation, n.scale)), ins = n.extensions?.EXT_mesh_gpu_instancing?.attributes;
  let Ms = [M];
  if (ins) { const c = Object.values(ins)[0], N = g.accessors[c].count, T = ins.TRANSLATION != null && doc(ins.TRANSLATION), Q = ins.ROTATION != null && doc(ins.ROTATION), S = ins.SCALE != null && doc(ins.SCALE); Ms = Array.from({ length: N }, (_, k) => nhan(M, trs(T ? T.slice(k * 3, k * 3 + 3) : undefined, Q ? Q.slice(k * 4, k * 4 + 4) : undefined, S ? S.slice(k * 3, k * 3 + 3) : undefined))); }
  if (n.mesh != null) for (const p of g.meshes[n.mesh].primitives) {
    goi++; tam += (g.accessors[p.indices ?? p.attributes.POSITION].count / 3) * Ms.length;
    if (p.attributes.COLOR_1 == null) thieuSang++;
    const mt = g.materials[p.material]?.name ?? "?", P = doc(p.attributes.POSITION);
    for (const m of Ms) for (let k = 0; k < P.length; k += 3) {
      const X = m[0] * P[k] + m[4] * P[k + 1] + m[8] * P[k + 2] + m[12], Y = m[1] * P[k] + m[5] * P[k + 1] + m[9] * P[k + 2] + m[13], Z = m[2] * P[k] + m[6] * P[k + 1] + m[10] * P[k + 2] + m[14];
      if (mt.startsWith("vach_")) { vach[0] = Math.min(vach[0], X); vach[1] = Math.min(vach[1], Y); vach[2] = Math.min(vach[2], Z); vach[3] = Math.max(vach[3], X); vach[4] = Math.max(vach[4], Y); vach[5] = Math.max(vach[5], Z); }
      else if (Math.abs(X) < 6.5 && Math.abs(Z) < 6.5 && Y > 0.06 && Y < 2.7) vuong.set(mt, (vuong.get(mt) ?? 0) + 1);
    }
  }
  for (const c of n.children ?? []) di(c, M);
};
for (const r of g.scenes[g.scene ?? 0].nodes) di(r, trs());
const mb = (f) => statSync(goc + f).size / 1e6;
cham(mb(ten + ".glb") <= 12, "Tệp cảnh không quá 12 MB", mb(ten + ".glb").toFixed(1) + " MB");
cham(mb(ten + ".hdr") <= 0.6, "Ảnh môi trường không quá 0,6 MB", mb(ten + ".hdr").toFixed(2) + " MB");
cham(tam <= 1.1e6, "Không quá 1,1 triệu tam giác khi vẽ, chưa kể lượt bóng", Math.round(tam).toLocaleString("vi"));
cham(goi <= 60, "Không quá 60 lưới", String(goi));
cham(thieuSang === 0, "Mọi lưới đều có ánh sáng nướng (COLOR_1)", thieuSang ? thieuSang + " lưới thiếu" : "");
cham(["ten", "san", "sang_max"].every((k) => k in info), "Tệp json đủ ten, san, sang_max");
const lon = (g.images ?? []).map((m) => g.bufferViews[m.bufferView].byteLength).reduce((a, c) => a + c, 0) / 1e6;
cham(lon <= 6, "Tổng ảnh không quá 6 MB", lon.toFixed(1) + " MB");
if (info.san) {
  const w = vach[3] - vach[0], d = vach[5] - vach[2];
  cham(Math.abs(w - 10) < 0.02 && Math.abs(d - 10) < 0.02, "Vạch sân 10 x 10 m, tính cả vạch", `${w.toFixed(3)} x ${d.toFixed(3)}`);
  cham(Math.abs(vach[0] + vach[3]) < 0.02 && Math.abs(vach[2] + vach[5]) < 0.02, "Tâm sân ở gốc toạ độ");
  cham(vach[1] > -0.01 && vach[4] < 0.02, "Mặt sân ở độ cao 0", `${vach[1].toFixed(3)} tới ${vach[4].toFixed(3)}`);
  if (ten !== "sanh") cham(vuong.size === 0, "Trống 13 x 13 m, cao 2,7 m quanh sân", [...vuong].map(([k, v]) => `${k} ${v} đỉnh`).join(", "));
}
console.log(hong ? `HONG ${hong} mục` : "DAT tất cả");
process.exit(hong ? 1 : 0);
