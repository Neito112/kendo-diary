// Phím và chuột trong trận: dựng 3D một lần lúc mở trang, chụp sẵn từng nấc lún, rồi chỉ hiện đúng thứ đang được bấm.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { KEY } from "./core.js";

const KEY_PX = 192, MOUSE_PX = 320, STEPS = 6, MSTEPS = 4;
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
const spow = (v, e) => Math.max(0, 1 - Math.abs(v) ** e);
const halfWidth = (z) => 0.62 * spow(z, 3.0) ** 0.40 * (1 - 0.05 * Math.cos(z * 2.4));
const height = (z) => 0.44 * spow(z, 2.8) ** 0.55 * (0.90 + 0.12 * z);
// Một mảnh vỏ chuột: s chạy ngang từ -1 tới 1, z từ mũi (-1) tới đuôi (1).
function shell(s0, s1, z0, z1, k = 1) {
  const ns = 40, nz = 56, pos = [], uv = [], idx = [];
  const A = Math.asin(s0), B = Math.asin(s1), C = Math.asin(z0), D = Math.asin(z1);
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= ns; i++) {
    const z = Math.sin(C + (D - C) * (j / nz)), s = Math.sin(A + (B - A) * (i / ns));
    pos.push(s * halfWidth(z) * k, height(z) * Math.sqrt(spow(s, 2.7)) * k, z * k);
    uv.push(i / ns, j / nz);
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < ns; i++) {
    const a = j * (ns + 1) + i, b = a + ns + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  return finish(pos, uv, idx);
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
let mouseFrames = null, lockFrames = null;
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

  // Chuột sơn mài đen, viền đồng
  const lacquer = (c) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.55, metalness: 0.0, clearcoat: 0.8, clearcoatRoughness: 0.34, envMapIntensity: 0.5, side: THREE.DoubleSide });
  const g2 = new THREE.Group();
  const inner = new THREE.Mesh(shell(-0.999, 0.999, -0.999, 0.999, 0.965).translate(0, -0.12, 0), new THREE.MeshStandardMaterial({ color: 0x0a0807, roughness: 0.9, side: THREE.DoubleSide }));
  const back = new THREE.Mesh(shell(-0.999, 0.999, -0.02, 0.999), lacquer(0x1c120d));
  const left = new THREE.Mesh(shell(-0.999, -0.10, -0.999, -0.05).translate(0, 0, 0.03), lacquer(0x241811));
  const right = new THREE.Mesh(shell(0.10, 0.999, -0.999, -0.05).translate(0, 0, 0.03), lacquer(0x241811));
  const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.085, 40).rotateZ(Math.PI / 2), brass);
  wheel.position.set(0, height(-0.5) - 0.06, -0.5);
  const edge = Array.from({ length: 96 }, (_, i) => { const t = (i / 96) * Math.PI * 2, z = 0.999 * Math.sin(t); return new THREE.Vector3(Math.sign(Math.cos(t)) * halfWidth(z), 0.0, z); });
  const hoop = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(edge, true), 200, 0.026, 10, true), brass);
  const tilt = (m, p, col, glow) => {
    m.rotation.x = 0; m.position.set(0, -0.055 * p, 0); m.rotation.x = -0.05 * p;
    m.material.emissive.setHex(col); m.material.emissiveIntensity = glow * p;
  };
  g2.add(inner, back, left, right, wheel, hoop); scene.add(g2);
  cam.position.set(0, 4.6, 2.1); cam.lookAt(0, 0.05, 0.02);
  mouseFrames = [];
  for (let l = 0; l < MSTEPS; l++) for (let q = 0; q < MSTEPS; q++) {
    tilt(left, l / (MSTEPS - 1), 0xc9620c, 0.72); tilt(right, q / (MSTEPS - 1), 0x4a86c8, 0.62);
    mouseFrames.push(snap(MOUSE_PX));
  }
  lockFrames = [0, 1].map((l) => { tilt(left, l, 0xc9620c, 0.72); tilt(right, 1, 0xb01a12, 0.70); return snap(MOUSE_PX); });
  scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  pm.dispose(); r.dispose(); r.forceContextLoss();
}

// ---------- Từng phím
const LINGER = 0.55, FADE = 0.30, TAP = 0.10; // giữ lại sau khi nhả, mờ dần, và thời gian lún tối thiểu để mắt kịp thấy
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
  reset() { this.p = 0; this.min = 0; this.idle = 9; this.pop = 0; this.call = 0; this.shown = -1; this.paint(); }
  paint() {
    const f = Math.round(this.p * (STEPS - 1));
    if (f !== this.shown) { this.shown = f; this.cx.clearRect(0, 0, KEY_PX, KEY_PX); this.cx.drawImage(this.frames[f], 0, 0); }
    const seen = this.sticky ? 1 : Math.max(this.call > 0 ? 0.9 : 0, Math.min(1, 1 - (this.idle - LINGER) / FADE));
    this.el.style.opacity = Math.max(0, seen).toFixed(2);
    this.el.classList.toggle("down", this.p > 0.5);
    this.el.classList.toggle("call", this.call > 0 && this.p < 0.1);
    this.el.style.transform = `scale(${(1 - 0.04 * this.p + 0.10 * this.pop).toFixed(3)})`;
  }
  update(dt, held, pressed) {
    if (pressed) { this.min = TAP; if (this.p > 0.5) this.p = 0.3; } // ấn đúp thì thấy nảy lên rồi lún lại
    this.min -= dt; this.call -= dt;
    const down = held || this.min > 0;
    this.p += ((down ? 1 : 0) - this.p) * (1 - Math.exp(-dt * (down ? 48 : 22)));
    this.idle = down ? 0 : this.idle + dt;
    this.pop *= Math.exp(-dt * 11);
    if (down) this.call = 0;
    this.paint();
  }
}

// ---------- Cả cụm
export class InputView {
  constructor() {
    const $ = (s) => document.querySelector(s);
    this.box = $("#inputs"); this.rig = $("#mouse"); this.sprite = $("#mouse-body"); this.trail = $("#mouse-trail");
    this.sprite.width = this.sprite.height = MOUSE_PX;
    this.sx = this.sprite.getContext("2d"); this.tx = this.trail.getContext("2d");
    this.caps = Object.fromEntries([..."WASD"].map((k) => [k, new Cap(k, $("#keys"))]));
    this.q = new Cap("Q", $("#cap-q"), true); this.e = new Cap("E", $("#cap-e"), true);
    const lock = $("#locked canvas"); lock.width = lock.height = MOUSE_PX; lock.getContext("2d").drawImage(lockFrames[0], 0, 0);
    this.reset();
  }
  reset() {
    for (const c of [...Object.values(this.caps), this.q, this.e]) c.reset();
    this.l = this.r = 0; this.idle = 9; this.x = this.y = 0; this.path = []; this.cut = null; this.shake = 0; this.shown = ""; this.drew = false;
    this.rig.style.opacity = 0; this.tx.clearRect(0, 0, this.trail.width, this.trail.height);
  }
  // hướng đã được nhận: một vệt mực quét theo đúng hướng đó
  stroke(x, y, kind) { this.cut = { x, y, kind, t: 0 }; }
  double(move) { const c = this.caps[" WASD"[move]]; if (c) c.pop = 1; }
  call(letter, t) { this.caps[letter].call = t; }
  deny() { this.shake = 0.35; }
  update(dt, input, locked) {
    const has = (k) => (input.held & k) !== 0, hit = (k) => (input.pressed & k) !== 0;
    for (const L of "WASD") this.caps[L].update(dt, has(KEY["Key" + L]), hit(KEY["Key" + L]));
    this.q.update(dt, has(KEY.KeyQ), hit(KEY.KeyQ)); this.e.update(dt, has(KEY.KeyE), hit(KEY.KeyE));

    const L = has(KEY.Lmb), R = has(KEY.Rmb), any = L || R || hit(KEY.Lmb | KEY.Rmb);
    if (hit(KEY.Lmb | KEY.Rmb) && !(this.l > 0.5 || this.r > 0.5)) { this.x = this.y = 0; this.path.length = 0; }
    const ease = (v, on) => v + ((on ? 1 : 0) - v) * (1 - Math.exp(-dt * (on ? 45 : 20)));
    this.l = ease(this.l, L || hit(KEY.Lmb)); this.r = ease(this.r, R || hit(KEY.Rmb));
    this.idle = any ? 0 : this.idle + dt;
    if (any) {
      this.x += input.dx; this.y += input.dy;
      const d = Math.hypot(this.x, this.y), max = 0.052;
      if (d > max) { this.x *= max / d; this.y *= max / d; }
    } else { const k = Math.exp(-dt * 9); this.x *= k; this.y *= k; }
    if (this.cut) { this.cut.t += dt; if (this.cut.t > 0.55) this.cut = null; }
    this.shake = Math.max(0, this.shake - dt);

    const seen = Math.max(0, Math.min(1, 1 - (this.idle - LINGER) / FADE));
    this.rig.style.opacity = seen.toFixed(2);
    if (seen <= 0) { if (this.drew) { this.tx.clearRect(0, 0, this.trail.width, this.trail.height); this.drew = false; } this.path.length = 0; return; }
    const red = locked && this.r > 0.3, lf = Math.round(this.l * (MSTEPS - 1)), rf = Math.round(this.r * (MSTEPS - 1));
    const id = red ? "x" + (lf > 1) : lf + "." + rf;
    if (id !== this.shown) {
      this.shown = id; this.sx.clearRect(0, 0, MOUSE_PX, MOUSE_PX);
      this.sx.drawImage(red ? lockFrames[lf > 1 ? 1 : 0] : mouseFrames[lf * MSTEPS + rf], 0, 0);
    }
    const h = innerHeight, sh = this.shake > 0 ? Math.sin(this.shake * 70) * this.shake * 0.022 * h : 0;
    this.sprite.style.transform = `translate(${(this.x * h + sh).toFixed(1)}px,${(-this.y * h).toFixed(1)}px)`;
    this.drawTrail(dt, h);
  }
  drawTrail(dt, h) {
    const px = Math.round(h * 0.48), c = this.tx;
    if (this.trail.width !== px) this.trail.width = this.trail.height = px;
    c.clearRect(0, 0, px, px); this.drew = true;
    for (const p of this.path) p.t += dt;
    this.path.push({ x: this.x, y: this.y, t: 0 });
    while (this.path[0].t > 0.28) this.path.shift();
    const at = (x, y) => [px / 2 + x * h, px / 2 - y * h];
    c.lineCap = "round";
    for (let i = 1; i < this.path.length; i++) { // vệt tay vừa kéo
      const a = this.path[i - 1], b = this.path[i], f = 1 - b.t / 0.28;
      c.strokeStyle = `rgba(239,230,211,${0.55 * f})`; c.lineWidth = Math.max(0.5, h * 0.022 * f);
      c.beginPath(); c.moveTo(...at(a.x, a.y)); c.lineTo(...at(b.x, b.y)); c.stroke();
    }
    if (this.cut) { // nét bút theo hướng đòn hoặc hướng đỡ
      const { x, y, kind, t } = this.cut, grow = 1 - (1 - Math.min(1, t / 0.11)) ** 3, f = Math.min(1, (0.55 - t) / 0.3);
      const n = Math.hypot(x, y) || 1, ux = x / n, uy = y / n, r0 = 0.045, r1 = r0 + 0.165 * grow, w = 0.016;
      const P = (r, s) => at(ux * r - uy * s, uy * r + ux * s);
      const g = c.createLinearGradient(...at(ux * r0, uy * r0), ...at(ux * r1, uy * r1));
      const rgb = kind === "guard" ? "178,205,235" : "240,196,104";
      g.addColorStop(0, `rgba(${rgb},0)`); g.addColorStop(0.55, `rgba(${rgb},${0.75 * f})`); g.addColorStop(1, `rgba(255,248,230,${f})`);
      c.fillStyle = g; c.beginPath(); c.moveTo(...P(r0, 0));
      c.quadraticCurveTo(...P(r0 + (r1 - r0) * 0.72, w * 1.5), ...P(r1, 0));
      c.quadraticCurveTo(...P(r0 + (r1 - r0) * 0.66, -w), ...P(r0, 0)); c.fill();
    }
  }
}
