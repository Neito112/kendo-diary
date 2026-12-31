// Phím trong trận: dựng 3D một lần lúc mở trang, chụp sẵn từng nấc lún. Bốn phím WASD mờ cố định.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { KEY } from "./core.js";

const KEY_PX = 192, STEPS = 6;
const IVORY = "#e6cf9c";

// ---------- Dựng hình
// Mặt tròn xoay theo tiết diện vuông bo góc: profile là các cặp [độ rộng, độ cao] từ dưới lên vào tâm.
function loft(profile, n = 5.5, seg = 72) {
  const curve = new THREE.CatmullRomCurve3(profile.map(([r, y]) => new THREE.Vector3(r, y, 0)), false, "centripetal");
  const rows = 44, pos = [], uv = [], idx = [];
  for (let j = 0; j <= rows; j++) {
    const p = curve.getPoint(j / rows), r = Math.max(p.x, 1e-4);
    for (let i = 0; i <= seg; i++) {
      const a = (i / seg) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      const k = (Math.abs(c) ** n + Math.abs(s) ** n) ** (-1 / n);
      pos.push(r * k * c, p.y, r * k * s);
      uv.push(0.5 + (r * k * c) / 2, 0.5 - (r * k * s) / 2);
    }
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < seg; i++) {
    const a = j * (seg + 1) + i, b = a + seg + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  return finish(pos, uv, idx);
}
function finish(pos, uv, idx) {
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
function legend(letter) {
  const size = 512, make = () => { const c = document.createElement("canvas"); c.width = c.height = size; return [c, c.getContext("2d")]; };
  const [base, b] = make(), [glow, g] = make();
  b.fillStyle = "#26262a"; b.fillRect(0, 0, size, size);
  // vết xước và chỗ mòn nhỏ, để mặt kim loại không phẳng lì
  let seed = letter.charCodeAt(0) * 7919;
  const rnd = () => ((seed = (seed * 48271) % 2147483647) / 2147483647);
  for (let i = 0; i < 420; i++) {
    b.strokeStyle = `rgba(${rnd() > 0.5 ? "225,222,214" : "12,12,13"},${0.03 + rnd() * 0.09})`;
    b.lineWidth = 0.6 + rnd() * 1.3;
    const x = rnd() * size, y = rnd() * size, l = 8 + rnd() * 70, a = -0.5 + rnd() * 0.5;
    b.beginPath(); b.moveTo(x, y); b.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); b.stroke();
  }
  g.fillStyle = "#000"; g.fillRect(0, 0, size, size);
  for (const [ctx, col] of [[b, IVORY], [g, "#fff"]]) {
    ctx.font = `400 270px "EB Garamond","Palatino Linotype","Book Antiqua",Palatino,"Noto Serif",serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    const m = ctx.measureText(letter), y = size / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    ctx.fillStyle = col; ctx.fillText(letter, size / 2, y);
  }
  const map = new THREE.CanvasTexture(base), light = new THREE.CanvasTexture(glow);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = light.anisotropy = 8;
  return { map, light };
}

const frames = {};
export function buildInputs() {
  const canvas = document.createElement("canvas");
  const r = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.15;
  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(r);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.03).texture;
  scene.environmentIntensity = 0.55;
  const key = new THREE.DirectionalLight(0xffdcae, 3.2); key.position.set(-3, 5, 1.5);
  const rim = new THREE.DirectionalLight(0xbcd2ff, 1.4); rim.position.set(3, 2.5, -3);
  scene.add(key, rim);
  const cam = new THREE.PerspectiveCamera(31, 1, 0.1, 20);
  const snap = (px) => {
    r.setSize(px, px, false);
    r.render(scene, cam);
    const c = document.createElement("canvas"); c.width = c.height = px;
    c.getContext("2d").drawImage(canvas, 0, 0);
    return c;
  };

  // Phím
  const steel = new THREE.MeshStandardMaterial({ metalness: 0.78, roughness: 0.50, emissive: 0xff8a1e });
  const brass = new THREE.MeshStandardMaterial({ color: 0x5f4a2c, metalness: 0.95, roughness: 0.55 });
  const gap = new THREE.MeshBasicMaterial({ color: 0x000000, toneMapped: false });
  const cap = new THREE.Mesh(loft([[0.99, -0.30], [1.0, 0.0], [0.985, 0.08], [0.90, 0.46], [0.865, 0.57], [0.80, 0.625], [0.70, 0.625], [0.45, 0.60], [0.2, 0.585], [0, 0.58]]), steel);
  const frame = new THREE.Mesh(loft([[1.15, -0.22], [1.19, -0.10], [1.185, 0.02], [1.15, 0.07], [1.10, 0.07], [1.07, 0.03], [1.06, -0.12]], 6.5), brass);
  const well = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.1).rotateX(-Math.PI / 2), gap); well.position.y = -0.10;
  const g1 = new THREE.Group(); g1.add(cap, frame, well); scene.add(g1);
  cam.position.set(0, 4.3, 2.9); cam.lookAt(0, 0.12, 0);
  for (const L of "WASDQE") {
    const { map, light } = legend(L);
    steel.map = map; steel.bumpMap = light; steel.bumpScale = -1.2; steel.emissiveMap = light; steel.needsUpdate = true;
    frames[L] = Array.from({ length: STEPS }, (_, i) => {
      const p = i / (STEPS - 1);
      cap.position.y = -0.34 * p;
      steel.emissiveIntensity = 0.05 + 1.5 * p;
      gap.color.setRGB(0.85 * p, 0.33 * p, 0.06 * p);
      return snap(KEY_PX);
    });
    map.dispose(); light.dispose();
  }
  scene.remove(g1);
  scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  pm.dispose(); r.dispose(); r.forceContextLoss();
}

// ---------- Từng phím
const TAP = 0.10; // thời gian lún tối thiểu để mắt kịp thấy
class Cap {
  constructor(letter, host, sticky = false) {
    this.el = document.createElement("canvas");
    this.el.width = this.el.height = KEY_PX;
    this.el.className = "cap"; this.el.dataset.key = letter;
    host.append(this.el);
    this.cx = this.el.getContext("2d");
    this.frames = frames[letter]; this.sticky = sticky;
    this.reset();
  }
  reset() { this.p = 0; this.min = 0; this.pop = 0; this.shown = -1; this.paint(); }
  paint() {
    const f = Math.round(this.p * (STEPS - 1));
    if (f !== this.shown) { this.shown = f; this.cx.clearRect(0, 0, KEY_PX, KEY_PX); this.cx.drawImage(this.frames[f], 0, 0); }
    this.el.style.opacity = (this.sticky ? 1 : 0.35 + 0.20 * Math.min(1, this.p)).toFixed(2);
    this.el.classList.toggle("down", this.p > 0.5);
    this.el.style.transform = `scale(${(1 - 0.04 * this.p + 0.10 * this.pop).toFixed(3)})`;
  }
  update(dt, held, pressed) {
    if (pressed) { this.min = TAP; if (this.p > 0.5) this.p = 0.3; } // ấn đúp thì thấy nảy lên rồi lún lại
    this.min -= dt;
    const down = held || this.min > 0;
    this.p += ((down ? 1 : 0) - this.p) * (1 - Math.exp(-dt * (down ? 48 : 22)));
    this.pop *= Math.exp(-dt * 11);
    this.paint();
  }
}

// ---------- Cả cụm
export class InputView {
  constructor() {
    const $ = (s) => document.querySelector(s);
    this.box = $("#inputs");
    this.caps = Object.fromEntries([..."WASD"].map((k) => [k, new Cap(k, $("#keys"))]));
    this.q = new Cap("Q", $("#cap-q"), true); this.e = new Cap("E", $("#cap-e"), true);
    this.reset();
  }
  reset() { for (const c of [...Object.values(this.caps), this.q, this.e]) c.reset(); }
  double(move) { const c = this.caps[" WASD"[move]]; if (c) c.pop = 1; }
  update(dt, input) {
    const has = (k) => (input.held & k) !== 0, hit = (k) => (input.pressed & k) !== 0;
    for (const L of "WASD") this.caps[L].update(dt, has(KEY["Key" + L]), hit(KEY["Key" + L]));
    this.q.update(dt, has(KEY.KeyQ), hit(KEY.KeyQ)); this.e.update(dt, has(KEY.KeyE), hit(KEY.KeyE));
  }
}
