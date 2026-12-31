// Ảnh kiểm bước 3 rig không cần Chrome: render phần mềm (SVG) mặt nam/nữ trên thân chung
// vat-pham/mo-hinh/*-nguoi.glb, nét mặt bật/tắt, và toàn thân mặc keikogi+hakama (da dưới áo đã cắt lúc chạy).
// Chạy: node kich-ban/rig/chup-buoc3.mjs -> buoc3-mat.svg, rồi ffmpeg -i buoc3-mat.svg buoc3-mat.jpg (svg không giữ trong kho)
import { readFileSync, writeFileSync } from "node:fs";
import { THREE, nap } from "../nguoi-node.mjs";
import { macDo } from "../mac-do.mjs";
import { GLTFLoader } from "../../web/node_modules/three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "../../web/node_modules/three/examples/jsm/libs/meshopt_decoder.module.js";
const MAU = { than_nguoi: [216, 178, 150], toc: [40, 36, 34], long_may: [30, 26, 24], mi: [30, 26, 24], rang: [240, 238, 230],
  nam_Eyes: [245, 245, 245], nam_Eyes_1: [60, 40, 30], nam_Eyes_2: [245, 245, 245], nu_Eyes: [245, 245, 245], nu_Eyes_1: [60, 40, 30], nu_Eyes_2: [245, 245, 245],
  keikogi: [37, 48, 79], hakama: [28, 35, 54], vat_ao: [37, 48, 79] };
function tamGiac(d) { // mọi tam giác đang hiện, vị trí thế giới sau da + morph
  d.goc.updateMatrixWorld(true);
  const ra = [], v = new THREE.Vector3();
  d.goc.traverse((o) => {
    if (!o.isMesh || !o.visible) return;
    let anc = o.parent, hien = true; while (anc) { if (!anc.visible) hien = false; anc = anc.parent; } if (!hien) return;
    const geo = o.geometry, pos = geo.attributes.position, idx = geo.index?.array;
    if (!idx) return;
    const P = [];
    if (o.isSkinnedMesh) o.skeleton.update();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      if (o.morphTargetInfluences && geo.morphAttributes.position) geo.morphAttributes.position.forEach((at, t) => {
        const w = o.morphTargetInfluences[t]; if (w) v.x += at.getX(i) * w, v.y += at.getY(i) * w, v.z += at.getZ(i) * w;
      });
      if (o.isSkinnedMesh) o.applyBoneTransform(i, v);
      P.push(v.clone().applyMatrix4(o.matrixWorld));
    }
    const mau = MAU[o.name] ?? MAU[o.parent?.name] ?? [150, 150, 150];
    for (let i = 0; i < idx.length; i += 3) ra.push({ p: [P[idx[i]], P[idx[i + 1]], P[idx[i + 2]]], mau });
  });
  return ra;
}
function vePanel(tris, [x0, x1, y0, y1], ox, oy, w, h) {
  const sx = w / (x1 - x0), sy = h / (y1 - y0), s = Math.min(sx, sy);
  const ds = tris.filter(({ p }) => p.every((q) => q.x > x0 - .05 && q.x < x1 + .05 && q.y > y0 - .05 && q.y < y1 + .05))
    .sort((a, b) => (a.p[0].z + a.p[1].z + a.p[2].z) - (b.p[0].z + b.p[1].z + b.p[2].z));
  let out = `<rect x="${ox}" y="${oy}" width="${w}" height="${h}" fill="#8f9498"/>`;
  for (const { p, mau } of ds) {
    const d = p.map((q) => [ox + (q.x - x0) * s, oy + h - (q.y - y0) * s]);
    if (Math.abs((d[1][0] - d[0][0]) * (d[2][1] - d[0][1]) - (d[2][0] - d[0][0]) * (d[1][1] - d[0][1])) < .8) continue; // dưới điểm ảnh
    const n = new THREE.Vector3().subVectors(p[1], p[0]).cross(new THREE.Vector3().subVectors(p[2], p[0]));
    const sang = .45 + .55 * Math.abs(n.z) / (n.length() || 1);
    const c = mau.map((x) => Math.min(255, Math.round(x * sang)).toString(16).padStart(2, "0")).join("");
    out += `<polygon points="${d.map(([a, b]) => `${Math.round(a)},${Math.round(b)}`).join(" ")}" fill="#${c}"/>`;
  }
  return out;
}
const panels = [], panelThan = [];
for (const [ai, y0, y1] of [["nam", 1.40, 1.79], ["nu", 1.30, 1.68]]) {
  const d = await nap(ai);
  panels.push({ nhan: `${ai} mặt trung tính (thân chung)`, tris: tamGiac(d), khung: [-.115, .115, y0, y1] });
  d.datMat({ "mouth-open": 1, "eye-closure": 1, "eyebrows-down": .8 }, [0, 0, 0, 0]);
  panels.push({ nhan: `${ai} mouth-open + eye-closure`, tris: tamGiac(d), khung: [-.115, .115, y0, y1] });
  d.datMat({}, [0, 0, 0, 0]);
  if (ai === "nam") {
    const l = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    l.register(() => ({ name: "x", loadTexture: async () => new THREE.Texture() }));
    const b = readFileSync(new URL("../../vat-pham/mo-hinh/nam-do.glb", import.meta.url));
    const g = await l.parseAsync(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), "");
    macDo({ THREE, d, do: g, mon: ["keikogi", "hakama"] });
    panelThan.push({ nhan: "nam toàn thân keikogi+hakama", tris: tamGiac(d), khung: [-.68, .68, -.02, 1.82] });
  }
}
panels.push(...panelThan);
const W = 420, H = 560;
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W * panels.length}" height="${H + 28}" font-family="sans-serif" font-size="15">`;
panels.forEach((pn, i) => { svg += vePanel(pn.tris, pn.khung, i * W, 28, W, H) + `<text x="${i * W + 8}" y="19">${pn.nhan}</text>`; });
writeFileSync(new URL("./buoc3-mat.svg", import.meta.url), svg + "</svg>");
console.log("đã ghi kich-ban/rig/buoc3-mat.svg", panels.map((p) => p.nhan + ": " + p.tris.length + " tam giác").join(" · "));
