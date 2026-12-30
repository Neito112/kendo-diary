// Nạp một cảnh (sân hoặc phòng) đã xuất từ canh/nguon. Đơn vị mét, gốc ở giữa sân, y lên, đỏ ở z=+1.4 nhìn về -z.
//   const canh = await napCanh(scene, renderer, "../canh", "san1");
//   canh.sun là đèn mặt trời (có thể null), canh.info là tệp json, canh.go() để dọn khi đổi cảnh.
// Ánh sáng gián tiếp và đèn trong cảnh đã nướng sẵn vào đỉnh (COLOR_1). Mặt trời và bóng người chạy thời gian thực.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";

function dungAnhSangNuong(mat, lmax) {
  // Màu ra = màu gỗ x (sáng nướng) + mặt trời thời gian thực + phản chiếu môi trường.
  // Bỏ phần khuếch tán của môi trường, vì ánh sáng nướng đã gồm phần đó.
  mat.onBeforeCompile = (s) => {
    s.uniforms.sangMax = { value: lmax };
    s.vertexShader = "attribute vec4 color_1;\nvarying vec3 vSang;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  vSang = color_1.rgb;");
    s.fragmentShader = "uniform float sangMax;\nvarying vec3 vSang;\n" + s.fragmentShader
      .replace("#include <lights_fragment_maps>", "#include <lights_fragment_maps>\n  #if defined( RE_IndirectDiffuse )\n    irradiance = vSang * vSang * sangMax * PI;\n  #endif")
      .replace("#include <lights_fragment_end>", "float sangTai = clamp( dot( vSang * vSang * sangMax, vec3( 0.6 ) ), 0.0, 1.0 );\n  radiance *= mix( 0.25, 1.0, sangTai );\n#include <lights_fragment_end>")
      .replace("#include <opaque_fragment>", "outgoingLight = max( mix( vec3( dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) ) ), outgoingLight, 1.28 ), 0.0 );\n#include <opaque_fragment>");
  };
  mat.customProgramCacheKey = () => "sang-nuong";
}

export async function napCanh(scene, renderer, goc, ten, { bong = 2048, tai } = {}) {
  // tai(k): phần đã tải của tệp hình, từ 0 tới 1. Máy chủ không báo cỡ tệp thì ước theo 8 MB.
  const [info, gltf, hdr] = await Promise.all([
    fetch(`${goc}/${ten}.json`).then((r) => { if (!r.ok) throw new Error(`Không tải được cảnh ${ten}`); return r.json(); }),
    new GLTFLoader().loadAsync(`${goc}/${ten}.glb`, (e) => tai?.(e.lengthComputable ? e.loaded / e.total : 1 - Math.exp(-e.loaded / 8e6))),
    new HDRLoader().loadAsync(`${goc}/${ten}.hdr`),
  ]);
  const root = gltf.scene, cu = { env: scene.environment, k: scene.environmentIntensity, nen: scene.background, fog: scene.fog, phoi: renderer.toneMappingExposure, tm: renderer.toneMapping };
  const an = renderer.capabilities.getMaxAnisotropy(), da = new Set();
  root.traverse((o) => {
    if (!o.isMesh) return;
    const m = o.material, giay = /^(giay|den)_/.test(m.name);
    o.receiveShadow = !giay; o.castShadow = !m.name.startsWith("den_") &&  // giấy cản nắng, chỉ đèn là không
       !/^(vach|go_san|go_deck|soi|reu|khe_san)/.test(m.name);
    if (da.has(m)) return;
    da.add(m);
    const mau = info.mau_phu?.[m.name.replace(/_g$/, "")]; if (mau) m.color.setRGB(...mau);
    for (const t of [m.map, m.normalMap, m.roughnessMap]) if (t) t.anisotropy = an;
    if (m.transparent || m.alphaTest) { m.transparent = false; m.depthWrite = true; m.alphaTest = 0.45; m.side = THREE.DoubleSide; }
    if (m.name.startsWith("den_")) { m.emissive.set(0xffb060); m.emissiveIntensity = 1.6; m.emissiveMap = m.map; }
    else if (m.name.startsWith("giay_")) { m.emissive.set(0xfff0d8); m.emissiveIntensity = info.giay ?? 2.2; m.emissiveMap = m.map; }
    if (/^(muc|chu_)/.test(m.name)) { m.polygonOffset = true; m.polygonOffsetFactor = -4; m.polygonOffsetUnits = -4; }
    if (m.name.startsWith("vach_")) { m.emissive.set(0xffffff); m.emissiveIntensity = 0.16; m.polygonOffset = true; m.polygonOffsetFactor = -2; }
    if (o.geometry.attributes.color_1) dungAnhSangNuong(m, info.sang_max);
  });
  scene.add(root);

  const pm = new THREE.PMREMGenerator(renderer);
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  const phanChieu = pm.fromEquirectangular(hdr), env = phanChieu.texture;
  hdr.dispose(); pm.dispose();
  scene.environment = env; scene.environmentIntensity = 1;
  scene.background = new THREE.Color(...(info.nen ?? info.suong?.mau ?? [0.02, 0.016, 0.012]));
  scene.fog = info.suong ? new THREE.FogExp2(new THREE.Color(...info.suong.mau), info.suong.day) : null;
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = info.phoi_web ?? 1.6;

  let sun = null;
  if (info.mat_troi) {
    const t = info.mat_troi, r = info.ban_kinh_bong ?? 9;
    sun = new THREE.DirectionalLight(new THREE.Color(...t.mau), t.manh);
    sun.position.fromArray(t.huong).multiplyScalar(30);
    sun.castShadow = true; sun.shadow.mapSize.set(bong, bong);
    Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 60 });
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05; sun.shadow.radius = 3;
    scene.add(sun, sun.target);
  }
  return {
    root, sun, info,
    go() {
      scene.remove(root); if (sun) { scene.remove(sun, sun.target); sun.dispose(); }
      const anh = new Set();
      root.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); for (const k of ["map", "normalMap", "roughnessMap"]) if (o.material[k]) anh.add(o.material[k]); o.material.dispose(); } });
      anh.forEach((t) => t.dispose()); phanChieu.dispose(); // bỏ cả khung vẽ, bỏ mỗi ảnh thì card vẫn giữ
      scene.environment = cu.env; scene.environmentIntensity = cu.k; scene.background = cu.nen; scene.fog = cu.fog; renderer.toneMappingExposure = cu.phoi; renderer.toneMapping = cu.tm;
    },
  };
}
