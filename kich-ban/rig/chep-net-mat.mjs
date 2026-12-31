// Bước 3 rig: chép nét mặt từ kich-ban/dong-tac/<người>-dien.glb sang vat-pham/mo-hinh/<người>-nguoi.glb
// để sảnh và trận dùng một thân (55 xương). Chạy: node kich-ban/rig/chep-net-mat.mjs [nam|nu] (cần npm ci trong web/).
// Cách chép: mỗi đỉnh đầu/cổ ở thân mới lấy độ dời morph của đỉnh gần nhất ở thân cũ lúc nghỉ;
// mi, lông mày, răng cũng lấy đỉnh gần nhất trong cùng lưới. Độ dời ghi dạng sparse accessor,
// chia cho tỉ lệ lượng tử của lưới (hình học nguoi nén int16, tỉ lệ nằm trong inverseBindMatrices).
// Chạy lại được: lần chạy sau cắt bỏ phần đã chép lần trước (mốc ghi trong extras của lưới) rồi chép lại.
import { readFileSync, writeFileSync } from "node:fs";
import * as THREE from "../../web/node_modules/three/build/three.module.js";
import { GLTFLoader } from "../../web/node_modules/three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "../../web/node_modules/three/examples/jsm/libs/meshopt_decoder.module.js";
globalThis.self ??= globalThis; console.warn = console.error = () => {};
const GOC = new URL("../../", import.meta.url);
const doc = (p) => readFileSync(new URL(p, GOC));
async function napGlb(buf) {
  const l = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  l.register(() => ({ name: "x", loadTexture: async () => new THREE.Texture() }));
  return l.parseAsync(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.length), "");
}
function luoi(g, ten) { let r = null; g.scene.traverse((o) => { if (o.isSkinnedMesh && (o.name === ten || o.parent?.name === ten)) r ??= o; }); return r; }
// Ma trận giải lượng tử: vị trí thế giới lúc nghỉ = dq * vị trí trong hình học (xương bất kỳ đều cho cùng dq).
function dqCua(g, m) { g.scene.updateMatrixWorld(true); return new THREE.Matrix4().multiplyMatrices(m.skeleton.bones[0].matrixWorld, m.skeleton.boneInverses[0]); }
function viTriThe(g, m) {
  const dq = dqCua(g, m), p = m.geometry.attributes.position, v = new THREE.Vector3(), ra = new Float64Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(dq); ra.set([v.x, v.y, v.z], i * 3); }
  return { ra, tiLe: dq.elements[0] };
}
function xuongTroi(m) {
  const si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight, ra = [];
  for (let i = 0; i < si.count; i++) { let b = 0, w = -1; for (let k = 0; k < 4; k++) { const x = sw.getComponent(i, k); if (x > w) { w = x; b = si.getComponent(i, k); } } ra.push(m.skeleton.bones[b].name); }
  return ra;
}
function ganNhat(P, i, Q, ungVien) { // đỉnh gần nhất của P[i] trong Q[ungVien]; trả [khoảng cách mét, chỉ số]
  let tot = Infinity, bi = -1;
  for (const j of ungVien) { const dx = P[i * 3] - Q[j * 3], dy = P[i * 3 + 1] - Q[j * 3 + 1], dz = P[i * 3 + 2] - Q[j * 3 + 2], q = dx * dx + dy * dy + dz * dz; if (q < tot) { tot = q; bi = j; } }
  return [Math.sqrt(tot), bi];
}
const thongKe = (a) => { const s = [...a].sort((x, y) => x - y); return `trung vị ${s[s.length >> 1].toFixed(3)} · p90 ${s[Math.floor(.9 * s.length)].toFixed(3)} · max ${s.at(-1).toFixed(3)} mm (n=${s.length})`; };

function tachGlb(buf) {
  const jlen = buf.readUInt32LE(12), json = JSON.parse(buf.subarray(20, 20 + jlen));
  const blen = buf.readUInt32LE(20 + jlen), bin = buf.subarray(28 + jlen, 28 + jlen + blen);
  return { json, bin: Buffer.from(bin) };
}
function ghepGlb(json, bin) {
  const j = Buffer.from(JSON.stringify(json)); const jpad = (4 - j.length % 4) % 4, bpad = (4 - bin.length % 4) % 4;
  const dau = Buffer.alloc(12); dau.write("glTF"); dau.writeUInt32LE(2, 4); dau.writeUInt32LE(12 + 8 + j.length + jpad + 8 + bin.length + bpad, 8);
  const jc = Buffer.alloc(8); jc.writeUInt32LE(j.length + jpad); jc.write("JSON", 4);
  const bc = Buffer.alloc(8); bc.writeUInt32LE(bin.length + bpad); bc.write("BIN\0", 4);
  return Buffer.concat([dau, jc, j, Buffer.alloc(jpad, 0x20), bc, bin, Buffer.alloc(bpad)]);
}

const VIEC = [ // [tên nút, chỉ chép đỉnh xương trội thuộc nhóm này (null = mọi đỉnh), khoảng NN tối đa mét]
  ["than_nguoi", new Set(["head", "neck_01", "spine_03"]), 0.015],
  ["long_may", null, Infinity], ["mi", null, Infinity], ["rang", null, Infinity],
];
for (const ai of process.argv.slice(2).length ? process.argv.slice(2) : ["nam", "nu"]) {
  const dien = await napGlb(doc(`kich-ban/dong-tac/${ai}-dien.glb`));
  const duongNguoi = `vat-pham/mo-hinh/${ai}-nguoi.glb`;
  let { json, bin } = tachGlb(doc(duongNguoi));
  // cắt phần chép lần trước nếu có
  const moc = json.meshes.find((m) => m.extras?.chepNetMat)?.extras.chepNetMat;
  if (moc) {
    bin = bin.subarray(0, moc.binGoc); json.accessors.length = moc.accGoc; json.bufferViews.length = moc.bvGoc;
    for (const m of json.meshes) { for (const pr of m.primitives) delete pr.targets; if (m.extras) { delete m.extras.targetNames; delete m.extras.chepNetMat; if (!Object.keys(m.extras).length) delete m.extras; } delete m.weights; }
    console.log(ai, "đã cắt phần chép cũ, chép lại từ gốc", moc.binGoc, "byte");
  }
  const nguoi = await napGlb(ghepGlb(json, bin));
  const mocMoi = { binGoc: bin.length, accGoc: json.accessors.length, bvGoc: json.bufferViews.length };
  const them = []; // các đoạn nhị phân nối vào cuối BIN
  let lech = bin.length;
  const themDoan = (buf) => { const pad = (4 - lech % 4) % 4; if (pad) { them.push(Buffer.alloc(pad)); lech += pad; } const bv = json.bufferViews.length; json.bufferViews.push({ buffer: 0, byteOffset: lech, byteLength: buf.length }); them.push(buf); lech += buf.length; return bv; };
  for (const [ten, nhom, nnToiDa] of VIEC) {
    const md = luoi(dien, ten), mn = luoi(nguoi, ten);
    const Pd = viTriThe(dien, md), Pn = viTriThe(nguoi, mn);
    const xd = xuongTroi(md), xn = xuongTroi(mn);
    const ungVien = [...Array(md.geometry.attributes.position.count).keys()].filter((j) => !nhom || nhom.has(xd[j]));
    const nguon = new Int32Array(mn.geometry.attributes.position.count).fill(-1), kc = new Float64Array(nguon.length);
    for (let i = 0; i < nguon.length; i++) {
      if (nhom && !nhom.has(xn[i])) continue;
      const [d, j] = ganNhat(Pn.ra, i, Pd.ra, ungVien);
      if (d <= nnToiDa) { nguon[i] = j; kc[i] = d * 1000; }
    }
    const tenNet = Object.keys(md.morphTargetDictionary);
    const node = json.nodes.find((n) => n.name === ten), mesh = json.meshes[node.mesh], prim = mesh.primitives[0];
    prim.targets = [];
    const saiDoi = []; // sai số độ dời vòng ngược trên mặt: đỉnh dien (xương head) so với độ dời đã gán cho đỉnh nguoi gần nhất
    tenNet.forEach((net, t) => {
      const at = md.geometry.morphAttributes.position[t], idx = [], val = [];
      for (let i = 0; i < nguon.length; i++) {
        if (nguon[i] < 0) continue;
        const dx = at.getX(nguon[i]), dy = at.getY(nguon[i]), dz = at.getZ(nguon[i]);
        if (Math.hypot(dx, dy, dz) > 1e-7) { idx.push(i); val.push(dx / Pn.tiLe, dy / Pn.tiLe, dz / Pn.tiLe); }
      }
      const ib = Buffer.alloc(idx.length * 4); idx.forEach((v, k) => ib.writeUInt32LE(v, k * 4));
      const vb = Buffer.alloc(val.length * 4); val.forEach((v, k) => vb.writeFloatLE(v, k * 4));
      const acc = { componentType: 5126, type: "VEC3", count: nguon.length, min: [0, 0, 0], max: [0, 0, 0],
        sparse: { count: idx.length, indices: { bufferView: themDoan(ib), componentType: 5125 }, values: { bufferView: themDoan(vb) } } };
      for (let k = 0; k < idx.length; k++) for (let c = 0; c < 3; c++) { acc.min[c] = Math.min(acc.min[c], val[k * 3 + c]); acc.max[c] = Math.max(acc.max[c], val[k * 3 + c]); }
      prim.targets.push({ POSITION: json.accessors.length }); json.accessors.push(acc);
    });
    mesh.extras = { ...(mesh.extras ?? {}), targetNames: tenNet, chepNetMat: mocMoi };
    mesh.weights = tenNet.map(() => 0);
    const coNguon = [...nguon.keys()].filter((i) => nguon[i] >= 0);
    console.log(ai, ten, tenNet.length, "nét · đỉnh nhận", coNguon.length, "/", nguon.length, "· NN", thongKe(coNguon.map((i) => kc[i])));
    if (ten === "than_nguoi") for (const g of ["head", "neck_01"]) {
      const a = coNguon.filter((i) => xn[i] === g).map((i) => kc[i]);
      if (a.length) console.log("   ", g, "NN", thongKe(a));
    }
  }
  json.buffers[0].byteLength = lech;
  const ra = ghepGlb(json, Buffer.concat([bin, ...them]));
  writeFileSync(new URL(duongNguoi, GOC), ra);
  console.log(ai, "ghi", duongNguoi, ra.length, "byte");
  // nạp lại kiểm: số nét và độ dời mặt so với bản dien (đỉnh nguoi gần nhất của từng đỉnh dien đầu)
  const lai = await napGlb(ra);
  for (const [ten] of VIEC) {
    const m = luoi(lai, ten);
    console.log(ai, "nạp lại", ten, "nét", m.morphTargetDictionary ? Object.keys(m.morphTargetDictionary).length : 0);
  }
  const md = luoi(dien, "than_nguoi"), mn = luoi(lai, "than_nguoi");
  const Pd = viTriThe(dien, md), Pn = viTriThe(lai, mn), xd = xuongTroi(md);
  const ungVien = [...Array(mn.geometry.attributes.position.count).keys()];
  dien.scene.updateMatrixWorld(true);
  const headY = dien.scene.getObjectByName("head").getWorldPosition(new THREE.Vector3()).y;
  const saiMat = [], saiHamCo = []; // mặt: đỉnh dien xương head từ khớp đầu trở lên; hàm dưới/cổ tính riêng
  for (let j = 0; j < Pd.ra.length / 3; j++) {
    if (xd[j] !== "head") continue;
    const [, i] = ganNhat(Pd.ra, j, Pn.ra, ungVien);
    let mx = 0;
    md.geometry.morphAttributes.position.forEach((at, t) => {
      const bt = mn.geometry.morphAttributes.position[t];
      mx = Math.max(mx, Math.hypot(at.getX(j) - bt.getX(i) * Pn.tiLe, at.getY(j) - bt.getY(i) * Pn.tiLe, at.getZ(j) - bt.getZ(i) * Pn.tiLe) * 1000);
    });
    (Pd.ra[j * 3 + 1] >= headY ? saiMat : saiHamCo).push(mx);
  }
  console.log(ai, "sai số dời mặt (vòng ngược)", thongKe(saiMat), "· hàm dưới/cổ", thongKe(saiHamCo));
}
