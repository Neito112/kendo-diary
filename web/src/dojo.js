// Dojo sàn gỗ, sân đấu kẻ vạch trắng, cửa shoji hắt sáng. Dựng bằng mã, không dùng ảnh ngoài.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

function rng(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }

function woodTexture(renderer, size, planks, seed, base) {
  const c = document.createElement("canvas"), r = document.createElement("canvas");
  c.width = c.height = r.width = r.height = size;
  const g = c.getContext("2d"), h = r.getContext("2d"), rand = rng(seed);
  const pw = size / planks;
  for (let p = 0; p < planks; p++) {
    let y = -rand() * size;
    while (y < size) {
      const len = size * (0.55 + rand() * 0.5);
      const L = base[2] + (rand() - 0.5) * 9, H = base[0] + (rand() - 0.5) * 7;
      g.fillStyle = `hsl(${H} ${base[1]}% ${L}%)`;
      g.fillRect(p * pw, y, pw, len);
      const rough = 105 + rand() * 40;
      h.fillStyle = `rgb(${rough},${rough},${rough})`;
      h.fillRect(p * pw, y, pw, len);
      for (let k = 0; k < 46; k++) {
        const x = p * pw + rand() * pw, a = rand() * 0.13, w = 0.4 + rand() * 1.6;
        g.strokeStyle = rand() < 0.75 ? `rgba(58,30,10,${a})` : `rgba(255,220,170,${a * 0.6})`;
        g.lineWidth = w; g.beginPath(); g.moveTo(x, y);
        const sway = (rand() - 0.5) * 8, sway2 = (rand() - 0.5) * 8;
        g.save(); g.beginPath(); g.rect(p * pw, y, pw, len); g.clip();
        g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + sway, y + len * 0.33, x + sway2, y + len * 0.66, x + sway * 0.4, y + len); g.stroke(); g.restore();
      }
      g.fillStyle = "rgba(20,9,3,.75)"; g.fillRect(p * pw, y, pw, 1.6);
      h.fillStyle = "#fff"; h.fillRect(p * pw, y, pw, 2);
      y += len;
    }
    g.fillStyle = "rgba(20,9,3,.8)"; g.fillRect(p * pw, 0, 1.6, size);
    h.fillStyle = "#fff"; h.fillRect(p * pw, 0, 2, size);
  }
  return [c, r].map((cv, i) => {
    const t = new THREE.CanvasTexture(cv);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = renderer.capabilities.getMaxAnisotropy();
    if (i === 0) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  });
}

// Trả về { root, sun, follow(x, z), go() }, cùng khuôn với napCanh.
export function buildDojo(world, renderer) {
  const old = { environment: world.environment, environmentIntensity: world.environmentIntensity, background: world.background, fog: world.fog }, look = [renderer.toneMapping, renderer.toneMappingExposure];
  const scene = new THREE.Group();
  world.add(scene);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.02;
  const pm = new THREE.PMREMGenerator(renderer), room = new RoomEnvironment(), shine = pm.fromScene(room, 0.04);
  pm.dispose(); room.dispose();
  world.environment = shine.texture;
  world.environmentIntensity = 0.30;
  world.background = new THREE.Color(0x14100c);
  world.fog = new THREE.Fog(0x1b140e, 14, 34);

  const [fc, fr] = woodTexture(renderer, 2048, 16, 77, [25, 44, 33]);
  for (const t of [fc, fr]) t.repeat.set(9, 9);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.MeshPhysicalMaterial({
    map: fc, roughnessMap: fr, bumpMap: fr, bumpScale: -0.6, roughness: 0.78, clearcoat: 0.28, clearcoatRoughness: 0.36, envMapIntensity: 0.9,
  }));
  floor.rotation.x = -Math.PI / 2;
  floor.material.userData.planks = true;
  floor.receiveShadow = true;
  scene.add(floor);

  // Vạch sân: cạnh 10 m, dấu giữa sân và hai vạch đứng
  const tape = new THREE.MeshStandardMaterial({ color: 0xf1ede2, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -2 });
  const line = (x, z, w, d, rot = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), tape);
    m.rotation.set(-Math.PI / 2, 0, rot); m.position.set(x, 0.002, z); m.receiveShadow = true; scene.add(m);
  };
  for (const s of [-1, 1]) { line(0, 5 * s, 10.08, 0.08); line(5 * s, 0, 0.08, 10); line(0, 1.4 * s, 0.5, 0.05); }
  line(0, 0, 0.3, 0.05, Math.PI / 4); line(0, 0, 0.3, 0.05, -Math.PI / 4);

  const [wc, wr] = woodTexture(renderer, 1024, 8, 5, [24, 40, 24]);
  const dark = new THREE.MeshStandardMaterial({ color: 0x4a2f1c, roughness: 0.62 });
  const panel = new THREE.MeshStandardMaterial({ map: wc, roughnessMap: wr, roughness: 0.8 });
  panel.userData.planks = true;
  const plaster = new THREE.MeshStandardMaterial({ color: 0x6f604a, roughness: 0.95 });
  const paper = new THREE.MeshStandardMaterial({ color: 0xd9c8a4, emissive: 0xffd9a0, emissiveIntensity: 0.26, roughness: 1 });
  const box = (w, h, d, x, y, z, mat, ry = 0) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.rotation.y = ry; m.castShadow = m.receiveShadow = true; scene.add(m); return m;
  };
  const W = 9;
  for (let side = 0; side < 4; side++) {
    const g = new THREE.Group();
    g.rotation.y = (side * Math.PI) / 2;
    scene.add(g);
    const put = (w, h, d, x, y, z, mat, shadow = true) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z); m.receiveShadow = true; m.castShadow = shadow; g.add(m); return m;
    };
    put(18, 1.0, 0.1, 0, 0.5, -W, panel);
    put(18, 0.12, 0.16, 0, 1.05, -W + 0.02, dark);
    put(18, 0.18, 0.2, 0, 3.05, -W + 0.02, dark);
    put(18, 1.7, 0.1, 0, 3.95, -W, plaster);
    for (let k = -4; k <= 4; k++) put(0.18, 4.8, 0.22, k * 2.25, 2.4, -W + 0.04, dark);
    const shoji = side !== 2;
    for (let k = -4; k < 4; k++) {
      const cx = k * 2.25 + 1.125;
      put(2.07, 1.9, 0.03, cx, 2.05, -W, shoji ? paper : panel, false);
      if (!shoji) continue;
      for (let i = 1; i < 6; i++) put(0.022, 1.9, 0.045, cx - 1.035 + i * 0.345, 2.05, -W + 0.02, dark, false);
      for (let i = 1; i < 5; i++) put(2.07, 0.022, 0.045, cx, 1.10 + i * 0.38, -W + 0.02, dark, false);
      put(0.05, 1.9, 0.06, cx, 2.05, -W + 0.02, dark, false);
    }
  }
  // Mặt trước: kamidana nhỏ và giá shinai
  box(1.5, 0.05, 0.36, 0, 3.35, 8.72, dark); box(0.9, 0.42, 0.24, 0, 3.6, 8.74, new THREE.MeshStandardMaterial({ color: 0xb98f5c, roughness: 0.6 }));
  box(1.05, 0.05, 0.36, 0, 3.84, 8.74, dark);
  const bam = new THREE.MeshStandardMaterial({ color: 0xc79a55, roughness: 0.5 });
  for (const y of [0.45, 1.15]) box(1.8, 0.05, 0.12, -4.2, y, 8.8, dark);
  for (let i = 0; i < 7; i++) {
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 1.18, 10), bam);
    s.position.set(-4.95 + i * 0.25, 0.78, 8.72); s.rotation.x = 0.08; s.castShadow = true; scene.add(s);
  }
  // Trần: xà ngang
  for (let k = -3; k <= 3; k++) box(18, 0.26, 0.2, 0, 4.75, k * 2.6, dark);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.MeshStandardMaterial({ color: 0x33221a, roughness: 1 }));
  ceil.rotation.x = Math.PI / 2; ceil.position.y = 4.95; scene.add(ceil);

  scene.add(new THREE.HemisphereLight(0xffe6c6, 0x4a2f1c, 0.55));
  const sun = new THREE.DirectionalLight(0xffdcae, 3.1);
  sun.position.set(-6.5, 7.5, 3.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 20 });
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.035; sun.shadow.radius = 5;
  scene.add(sun, sun.target);
  const rim = new THREE.DirectionalLight(0xbcd2ff, 0.9);
  rim.position.set(6, 4, -6);
  scene.add(rim);
  return {
    root: scene, sun,
    follow(x, z) { sun.target.position.set(x, 0, z); sun.position.set(x - 6.5, 7.5, z + 3.5); },
    go() {
      world.remove(scene); sun.dispose(); shine.dispose();
      const mats = new Set();
      scene.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); mats.add(o.material); } });
      for (const m of mats) { for (const k of ["map", "roughnessMap", "bumpMap"]) m[k]?.dispose(); m.dispose(); }
      Object.assign(world, old); [renderer.toneMapping, renderer.toneMappingExposure] = look;
    },
  };
}
