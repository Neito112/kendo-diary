// Người mẫu xám và shinai bốn nan. Đây là hình tạm để thử điều khiển, không phải nhân vật của game.
import * as THREE from "three";
import { celMaterial, footShade } from "./anime.js";
import { J, JOINTS } from "./core.js";

const UP = new THREE.Vector3(0, 1, 0);

// Đoạn thân thuôn tròn hai đầu, dài 1 theo trục y, tiết diện bầu dục.
function limb(r0, r1, { flat = 1, bulge = 0, rows = 18, cols = 28 } = {}) {
  const pts = [];
  const cap = 6;
  const g = new THREE.BufferGeometry();
  const pos = [], idx = [];
  for (let i = 0; i <= cap; i++) { const a = (i / cap) * Math.PI / 2; pts.push([0, -Math.cos(a) * r0, Math.sin(a) * r0]); }
  for (let i = 1; i < rows; i++) { const t = i / rows; pts.push([t, 0, r0 + (r1 - r0) * t + bulge * Math.sin(Math.PI * t)]); }
  for (let i = 0; i <= cap; i++) { const a = (i / cap) * Math.PI / 2; pts.push([1, Math.sin(a) * r1, Math.cos(a) * r1]); }
  const cap3 = [];
  for (const [t, off, r] of pts) for (let c = 0; c <= cols; c++) {
    const a = (c / cols) * Math.PI * 2;
    pos.push(Math.cos(a) * r, t, Math.sin(a) * r * flat);
    cap3.push(off);
  }
  for (let i = 0; i < pts.length - 1; i++) for (let c = 0; c < cols; c++) {
    const a = i * (cols + 1) + c, b = a + cols + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.userData = { caps: cap3 };
  return g;
}

// Đặt đoạn giữa hai điểm, giữ nguyên độ tròn của hai đầu dù dài ngắn khác nhau.
function fit(geo, length) {
  const p = geo.attributes.position, caps = geo.userData.caps;
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * length + caps[i]);
  p.needsUpdate = true;
  geo.computeVertexNormals();
  // nối mép vòng
  return geo;
}

const LIMBS = [
  // [từ, tới, bán kính đầu, bán kính cuối, chiều dài gốc, tuỳ chọn]
  ["ShL", "ElL", 0.052, 0.040, 0.30, { bulge: 0.004 }], ["ElL", "HaL", 0.041, 0.027, 0.29, { bulge: 0.006 }],
  ["ShR", "ElR", 0.052, 0.040, 0.30, { bulge: 0.004 }], ["ElR", "HaR", 0.041, 0.027, 0.29, { bulge: 0.006 }],
  ["HipL", "KnL", 0.086, 0.056, 0.43, { bulge: 0.006 }], ["KnL", "AnL", 0.055, 0.036, 0.42, { bulge: 0.012 }],
  ["HipR", "KnR", 0.086, 0.056, 0.43, { bulge: 0.006 }], ["KnR", "AnR", 0.055, 0.036, 0.42, { bulge: 0.012 }],
  ["Neck", "Head", 0.056, 0.052, 0.13, {}],
];

function torsoGeo() {
  // Các vòng tiết diện từ hông lên vai: [cao, nửa rộng, nửa dày]
  const rings = [[-0.09, 0.10, 0.075], [-0.05, 0.158, 0.112], [0.02, 0.168, 0.118], [0.12, 0.146, 0.104], [0.22, 0.150, 0.106],
    [0.33, 0.176, 0.118], [0.42, 0.186, 0.112], [0.475, 0.172, 0.092], [0.515, 0.118, 0.072], [0.545, 0.062, 0.056]];
  const curve = (k) => new THREE.CatmullRomCurve3(rings.map((r) => new THREE.Vector3(r[k], r[0], 0)));
  const w = curve(1), d = curve(2);
  const rows = 40, cols = 40, pos = [], idx = [];
  for (let i = 0; i <= rows; i++) {
    const a = w.getPoint(i / rows), b = d.getPoint(i / rows);
    for (let c = 0; c <= cols; c++) {
      const t = (c / cols) * Math.PI * 2, n = 2.4;
      const cs = Math.cos(t), sn = Math.sin(t);
      pos.push(Math.sign(cs) * Math.abs(cs) ** (2 / n) * a.x, a.y, Math.sign(sn) * Math.abs(sn) ** (2 / n) * b.x);
    }
  }
  for (let i = 0; i < rows; i++) for (let c = 0; c < cols; c++) {
    const a = i * (cols + 1) + c, b = a + cols + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

function headGeo() {
  const g = new THREE.SphereGeometry(1, 40, 32);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const jaw = THREE.MathUtils.smoothstep(-y, 0.05, 1);
    x *= 0.078 * (1 - 0.26 * jaw);
    const front = z < 0 ? 1 : 0;
    z = z * 0.098 * (1 - 0.16 * jaw) - 0.012 * jaw - front * 0.006 * Math.exp(-((y - 0.05) ** 2) * 22) * Math.exp(-((x * 40) ** 2)) * 3;
    p.setXYZ(i, x, y * 0.118, z);
  }
  g.computeVertexNormals();
  return g;
}

function footGeo() {
  const s = new THREE.Shape();
  s.moveTo(-0.030, 0.045); s.bezierCurveTo(-0.036, -0.05, -0.046, -0.12, -0.038, -0.185);
  s.bezierCurveTo(-0.02, -0.215, 0.022, -0.215, 0.034, -0.178); s.bezierCurveTo(0.040, -0.10, 0.030, -0.04, 0.030, 0.045);
  s.bezierCurveTo(0.022, 0.075, -0.022, 0.075, -0.030, 0.045);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.030, bevelEnabled: true, bevelSize: 0.010, bevelThickness: 0.012, bevelSegments: 5, curveSegments: 20 });
  g.rotateX(Math.PI / 2);
  return g;
}

// Shinai: bốn nan tre, dây tsuru, nakayui, sakigawa, tsuba, chuôi da. Dài 1,18 m, gốc ở đầu chuôi, dọc trục y.
function shinai() {
  const root = new THREE.Group();
  const bamboo = new THREE.MeshPhysicalMaterial({ color: 0xc79a55, roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.5 });
  const leather = new THREE.MeshStandardMaterial({ color: 0xe9e2d2, roughness: 0.82 });
  const tsubaMat = new THREE.MeshPhysicalMaterial({ color: 0x2a1710, roughness: 0.3, clearcoat: 0.6 });
  const string = new THREE.MeshStandardMaterial({ color: 0xd9b23c, roughness: 0.6 });
  const from = 0.30, to = 1.135, rows = 60, cols = 48, pos = [], idx = [], col = [];
  for (let i = 0; i <= rows; i++) {
    const t = i / rows, y = from + (to - from) * t;
    const R = 0.0142 - 0.0035 * t + 0.0012 * Math.sin(Math.PI * Math.min(1, t * 2.2));
    const node = Math.max(...[0.16, 0.42, 0.66, 0.88].map((n) => Math.exp(-(((t - n) / 0.006) ** 2))));
    for (let c = 0; c <= cols; c++) {
      const a = (c / cols) * Math.PI * 2;
      const seam = Math.abs(Math.sin(2 * a)) ** 0.35; // khe giữa bốn nan
      const r = R * (0.70 + 0.30 * seam) + node * 0.0008;
      pos.push(Math.cos(a) * r, y, Math.sin(a) * r);
      const k = (0.35 + 0.65 * seam) * (1 - 0.35 * node) * (0.92 + 0.08 * Math.sin(a * 9 + y * 40));
      col.push(k, k * 0.98, k * 0.94);
    }
  }
  for (let i = 0; i < rows; i++) for (let c = 0; c < cols; c++) { const a = i * (cols + 1) + c, b = a + cols + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx); g.computeVertexNormals();
  bamboo.vertexColors = true;
  const add = (geo, mat, y = 0) => { const m = new THREE.Mesh(geo, mat); m.position.y = y; m.castShadow = true; root.add(m); return m; };
  add(g, bamboo);
  add(new THREE.CylinderGeometry(0.0155, 0.0150, 0.29, 24), leather, 0.145);
  add(new THREE.SphereGeometry(0.0150, 20, 12), leather, 0.002);
  const tsuba = add(new THREE.CylinderGeometry(0.041, 0.041, 0.007, 48), tsubaMat, 0.297);
  tsuba.geometry.translate(0, 0, 0);
  add(new THREE.CylinderGeometry(0.0205, 0.0215, 0.012, 32), leather, 0.306);
  add(new THREE.CylinderGeometry(0.0112, 0.0125, 0.05, 20), leather, 1.150);
  add(new THREE.SphereGeometry(0.0112, 20, 12), leather, 1.174);
  add(new THREE.CylinderGeometry(0.0140, 0.0142, 0.016, 20), leather, 0.92);
  const cord = add(new THREE.CylinderGeometry(0.0013, 0.0013, 0.85, 6), string, 0.72);
  cord.position.z = 0.0138; // mặt lưng, đối diện lưỡi
  return root;
}

export class Figure {
  constructor(scene, { clay, ribbon, flat }) {
    this.group = new THREE.Group();
    scene.add(this.group);
    const skin = new THREE.MeshPhysicalMaterial({ color: clay, roughness: 0.72, sheen: 0.35, sheenRoughness: 0.6, sheenColor: new THREE.Color(0xffffff) });
    const joint = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(clay).multiplyScalar(0.62), roughness: 0.6 });
    this.ink = new Map([[skin, flat], [joint, flat]]);
    const mesh = (geo, mat = skin) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; this.group.add(m); return m; };
    this.limbs = LIMBS.map(([a, b, r0, r1, len, o]) => ({ a: J[a], b: J[b], len, m: mesh(fit(limb(r0, r1, o), len)) }));
    this.balls = [["ShL", 0.056], ["ShR", 0.056], ["ElL", 0.0415], ["ElR", 0.0415], ["KnL", 0.0565], ["KnR", 0.0565]].map(([j, r]) => ({ j: J[j], m: mesh(new THREE.SphereGeometry(r, 24, 18), joint) }));
    this.torso = mesh(torsoGeo());
    this.head = mesh(headGeo());
    const hand = new THREE.SphereGeometry(1, 24, 16); hand.scale(0.036, 0.046, 0.041);
    this.hands = [mesh(hand), mesh(hand)];
    this.feet = [mesh(footGeo()), mesh(footGeo())];
    this.feet[0].scale.x = -1;
    this.under = [footShade(), footShade(), footShade()]; this.group.add(...this.under); // hai bàn chân và thân, chỉ dùng cho kiểu Anime
    // Dải mejirushi sau lưng: đỏ và trắng như trong giải
    const rib = new THREE.PlaneGeometry(0.045, 0.34, 1, 8);
    this.ribbon = new THREE.Mesh(rib, new THREE.MeshStandardMaterial({ color: ribbon, roughness: 0.8, side: THREE.DoubleSide }));
    this.ribbon.castShadow = true;
    this.group.add(this.ribbon);
    this.sword = shinai(); this.grip = [this.sword.children[1], this.sword.children[2]]; this.armsHidden = false;
    this.group.add(this.sword);
    this.v = Array.from({ length: JOINTS }, () => new THREE.Vector3());
    // Vệt kiếm mờ để mắt theo được đường chém
    const n = 14;
    this.trailN = n;
    this.trailGeo = new THREE.BufferGeometry();
    this.trailGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 2 * 3), 3));
    this.trailGeo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(n * 2 * 4), 4));
    const ti = [];
    for (let i = 0; i < n - 1; i++) ti.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    this.trailGeo.setIndex(ti);
    this.trail = new THREE.Mesh(this.trailGeo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
    this.trail.frustumCulled = false;
    scene.add(this.trail);
    this.hist = []; this.thin = new THREE.Vector3();
  }

  // Đổi cách tô: true là màu phẳng kiểu Anime, false là chất liệu thật
  cel(on) {
    this.anime = on;
    this.trail.material.blending = on ? THREE.CustomBlending : THREE.NormalBlending;
    Object.assign(this.trail.material, { blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
    for (const m of this.under) m.visible = on;
    this.group.traverse((o) => {
      if (!o.isMesh || this.under.includes(o)) return;
      o.userData.real ??= o.material;
      const r = o.userData.real;
      if (on) r.userData.cel ??= celMaterial(this.ink.get(r) ?? r.color.getHex(), { gloss: r.clearcoat ? 1 : 0, side: r.side, vertexColors: r.vertexColors });
      o.material = on ? r.userData.cel : r;
    });
  }

  update(pose, offset, cutting, firstPerson, eye) {
    const v = this.v;
    for (let k = 0; k < JOINTS; k++) v[k].fromArray(pose, (offset * JOINTS + k) * 3);
    const q = new THREE.Quaternion(), d = new THREE.Vector3(), m4 = new THREE.Matrix4();
    const x = new THREE.Vector3(), y = new THREE.Vector3(), z = new THREE.Vector3();
    for (const l of this.limbs) {
      d.subVectors(v[l.b], v[l.a]);
      const len = d.length();
      l.m.position.copy(v[l.a]);
      l.m.quaternion.setFromUnitVectors(UP, d.multiplyScalar(1 / len));
      l.m.scale.set(1, len / l.len, 1);
    }
    for (const b of this.balls) b.m.position.copy(v[b.j]);
    const basis = (o, up, fwd) => {
      y.copy(up).normalize(); z.copy(fwd).multiplyScalar(-1); x.crossVectors(y, z).normalize(); z.crossVectors(x, y);
      m4.makeBasis(x, y, z); o.quaternion.setFromRotationMatrix(m4);
    };
    d.subVectors(v[J.Chest], v[J.Pelvis]);
    this.torso.position.copy(v[J.Pelvis]);
    basis(this.torso, d, v[J.Fwd]);
    this.head.position.copy(v[J.Head]).addScaledVector(UP, 0.012);
    basis(this.head, UP, v[J.Fwd]);
    this.head.visible = !firstPerson;
    this.limbs[8].m.visible = !firstPerson;
    // Góc thứ nhất: tay giơ sát mắt thì ẩn trọn hai tay và chuôi, tsuba và thân kiếm vẫn vẽ.
    if (firstPerson && eye) {
      const segDist = (a, b) => { const ab = new THREE.Vector3().subVectors(b, a), t = Math.min(1, Math.max(0, new THREE.Vector3().subVectors(eye, a).dot(ab) / ab.lengthSq())); return eye.distanceTo(new THREE.Vector3().copy(a).addScaledVector(ab, t)); };
      const near = Math.min(segDist(v[J.ElL], v[J.HaL]), segDist(v[J.ElR], v[J.HaR]));
      const high = Math.max(v[J.HaL].y, v[J.HaR].y) > eye.y - 0.05;
      if (high || near < 0.32) this.armsHidden = true;
      else if (near > 0.38) this.armsHidden = false;
    } else this.armsHidden = false;
    const arms = !this.armsHidden;
    for (let i = 0; i < 4; i++) this.limbs[i].m.visible = arms;
    for (let i = 0; i < 4; i++) this.balls[i].m.visible = arms;
    for (const h of this.hands) h.visible = arms;
    for (const g of this.grip) g.visible = arms;
    this.ribbon.position.copy(v[J.Pelvis]).addScaledVector(v[J.Fwd], -0.128).addScaledVector(UP, 0.10);
    basis(this.ribbon, UP, v[J.Fwd]);
    const dir = new THREE.Vector3().subVectors(v[J.Tip], v[J.Butt]).normalize();
    [J.HaL, J.HaR].forEach((j, i) => { this.hands[i].position.copy(v[j]); this.hands[i].quaternion.setFromUnitVectors(UP, dir); });
    [["AnL", "ToL"], ["AnR", "ToR"]].forEach(([a, t], i) => {
      const f = this.feet[i];
      d.subVectors(v[J[t]], v[J[a]]);
      const pitch = Math.atan2(d.y, Math.hypot(d.x, d.z)) + 0.2966; // bàn chân đặt bằng thì góc này bằng 0
      f.position.copy(v[J[a]]).addScaledVector(UP, -0.045);
      f.quaternion.setFromAxisAngle(UP, Math.atan2(-v[J.Fwd].x, -v[J.Fwd].z)).multiply(q.setFromAxisAngle(new THREE.Vector3(1, 0, 0), pitch));
    });
    if (this.anime) {
      const [l, r, body] = this.under;
      [l, r].forEach((m, i) => { const f = this.feet[i].position; m.position.set(f.x + v[J.Fwd].x * 0.07, 0.006, f.z + v[J.Fwd].z * 0.07); m.scale.setScalar(Math.max(0.02, 0.17 - Math.max(0, f.y - 0.03) * 0.5)); });
      body.position.set((l.position.x + r.position.x) / 2, 0.005, (l.position.z + r.position.z) / 2); body.scale.setScalar(0.27);
    }
    // Kiếm: y dọc thân, -z là phía lưỡi
    this.sword.position.copy(v[J.Butt]);
    y.copy(dir); z.copy(v[J.Edge]).multiplyScalar(-1); x.crossVectors(y, z).normalize(); z.crossVectors(x, y);
    this.sword.quaternion.setFromRotationMatrix(m4.makeBasis(x, y, z));

    this.hist.unshift([v[J.Tip].clone(), new THREE.Vector3().lerpVectors(v[J.Tsuba], v[J.Tip], 0.62), cutting ? 1 : 0]);
    if (this.hist.length > this.trailN) this.hist.pop();
    const p = this.trailGeo.attributes.position, c = this.trailGeo.attributes.color;
    for (let i = 0; i < this.trailN; i++) {
      const h = this.hist[Math.min(i, this.hist.length - 1)];
      if (this.anime) this.thin.lerpVectors(h[0], h[1], 0.62 * (1 - i / (this.trailN - 1))); // lưỡi liềm, nhọn dần về đuôi
      const inner = this.anime ? this.thin : h[1];
      p.setXYZ(i * 2, h[0].x, h[0].y, h[0].z); p.setXYZ(i * 2 + 1, inner.x, inner.y, inner.z);
      const a = h[2] * (this.anime ? 0.62 : 0.26 * (1 - i / (this.trailN - 1)));
      c.setXYZW(i * 2, 1, 0.95, 0.85, a); c.setXYZW(i * 2 + 1, 1, 0.95, 0.85, a * (this.anime ? 1 : 0.15));
    }
    p.needsUpdate = c.needsUpdate = true;
  }
}
