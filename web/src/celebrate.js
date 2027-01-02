// Gói ăn mừng "khong-co-gi" sau trận thắng. Mặc định tắt: chỉ khi địa chỉ có
// ?an-mung=1 mới nạp người diễn và asset trong kich-ban/ (Neito chưa chấm gói này).
// play(info) trả về { step(dt), frame(camera), skip() }; step trả true khi diễn xong.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

const CAMS = [
  { pos: [0.62, 1.42, 2.6], look: [0.04, 1.27, 0], mm: 48 },
  { pos: [0.45, 1.5, 2.2], look: [0.03, 1.4, 0], mm: 58 },
  { pos: [-0.9, 1.38, 3.1], look: [0, 1.12, 0], mm: 42 },
];
let ready = null; // { d, acts: [v1, v2, v3], roiMen }
let last = -1;

async function preload() {
  const base = new URL(".", location.href);
  const [{ taiNguoi }, { macDo }] = await Promise.all([
    import(new URL("kich-ban/dien.js", base).href),
    import(new URL("kich-ban/mac-do.js", base).href),
  ]);
  const d = await taiNguoi({
    THREE, GLTFLoader, MeshoptDecoder,
    goc: new URL("kich-ban/dong-tac/", base).href, nguoi: "nam",
  });
  const doGlb = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
    .loadAsync(new URL("vat-pham/mo-hinh/nam-do.glb", base).href);
  const mon = macDo({ THREE, d, do: doGlb, mon: ["zekken", "tenugui", "tare", "keikogi", "hakama", "do", "men"] });
  const roiMen = mon.roi("men"); // men là đồ rời ở động tác 1, các động tác khác giấu đi
  const acts = [];
  for (let i = 1; i <= 3; i++) acts.push(await d.mo(`khong-co-gi-${i}`));
  ready = { d, acts, roiMen };
}

if (new URLSearchParams(location.search).get("an-mung") === "1")
  preload().catch((e) => console.warn("Không nạp được gói ăn mừng", e));

export const celebration = {
  play(info) {
    if (!ready || (!info.mine && !info.watch)) return null;
    let i = Math.floor(Math.random() * 3);
    if (i === last) i = (i + 1) % 3;
    last = i;
    const { d, acts, roiMen } = ready, v = acts[i], cam = CAMS[i];
    const root = d.goc;
    root.position.set(0, 0, 1.6); // mép sân, mặt nhìn về +z phía máy quay
    root.rotation.set(0, 0, 0);
    info.scene.add(root);
    for (const f of info.figs) { f.group.visible = false; f.trail.visible = false; }
    let t = 0, done = false;
    const cleanup = () => {
      if (done) return;
      done = true;
      v.dung();
      info.scene.remove(root);
      for (const f of info.figs) { f.group.visible = true; f.trail.visible = true; }
    };
    return {
      step(dt) {
        t += dt;
        const r = v.toi(Math.min(t, v.dai));
        if (r.doRoi) roiMen(r.doRoi.dat);
        if (t >= v.dai) { cleanup(); return true; }
        return false;
      },
      frame(camera) {
        root.updateMatrixWorld(true);
        camera.position.copy(root.localToWorld(new THREE.Vector3(...cam.pos)));
        camera.fov = 2 * Math.atan(12 / cam.mm) * 180 / Math.PI;
        camera.updateProjectionMatrix();
        camera.lookAt(root.localToWorld(new THREE.Vector3(...cam.look)));
      },
      skip: cleanup,
    };
  },
};
