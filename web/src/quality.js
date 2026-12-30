// Chất lượng hình: tự đo máy rồi chọn mức, hoặc người chơi chọn tay.
// Cách đo: xem mỗi khung hình mất bao lâu. Chậm thì bớt số điểm ảnh trước, vì mắt khó thấy nhất; không đủ mới bỏ sân thật.
import * as THREE from "three";

// px: tối đa bao nhiêu triệu điểm ảnh. dpr: tối đa mấy điểm ảnh vẽ cho một điểm của trang. shadow: cỡ bóng người. every: mấy khung mới vẽ lại bóng một lần. plain: dùng sàn đơn giản.
// samples, height: chỉ dùng cho kiểu Anime, khử răng cưa mấy lần và lượt vẽ nền cao bao nhiêu điểm ảnh.
const LEVELS = {
  cao: { name: "Cao", px: 8.3, dpr: 2, shadow: 2048, every: 1, samples: 4, height: 900 },
  vua: { name: "Vừa", px: 2.1, dpr: 1.25, shadow: 1024, every: 1, samples: 4, height: 720 },
  thap: { name: "Thấp", px: 0.95, dpr: 0.8, shadow: 1024, every: 2, samples: 2, height: 540 },
  nhe: { name: "Rất nhẹ", px: 0.55, dpr: 0.65, shadow: 512, every: 2, samples: 0, height: 400, plain: true },
};
const LADDER = ["cao", "vua", "thap", "nhe"];
export const QUALITY = [{ id: "tudong", name: "Tự động" }, ...LADDER.map((id) => ({ id, name: LEVELS[id].name }))];
const SLOW = 1 / 48, FAST = 1 / 57; // giây mỗi khung: chậm hơn SLOW thì hạ, nhanh hơn FAST thì thử nâng

export class Quality {
  // apply(mức): áp lên hình. calm(): đang ở chỗ được phép đổi sân hay nâng mức, tức là không ở giữa trận.
  constructor({ renderer, store, apply, calm, changed }) {
    Object.assign(this, { renderer, store, apply, calm, changed, fps: 60 });
    const old = store.get("quality", {});
    this.choice = QUALITY.some((q) => q.id === old.choice) ? old.choice : "tudong";
    this.at = LADDER.includes(old.at) ? old.at : this.guess();
    // Bậc cao nhất máy này kham được, nhớ một tuần để khỏi thử lại mỗi lần mở trang.
    this.ceiling = old.day > Date.now() / 864e5 - 7 ? old.ceiling ?? 0 : 0;
    this.moves = []; this.long = 0; this.held = false; this.clear();
  }
  // Máy không có card đồ họa thì trình duyệt vẽ bằng CPU: bắt đầu từ mức nhẹ nhất.
  guess() {
    const gl = this.renderer.getContext(), info = gl.getExtension("WEBGL_debug_renderer_info");
    const card = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    if (/swiftshader|llvmpipe|software|basic render/i.test(card)) return "nhe";
    return navigator.hardwareConcurrency <= 2 ? "thap" : "vua";
  }
  get auto() { return this.choice === "tudong"; }
  get id() { return this.auto ? this.at : this.choice; }
  get level() { return LEVELS[this.id]; }
  // Tỉ lệ điểm ảnh cho một cửa sổ cỡ w x h
  ratio(w, h) { const l = this.level; return Math.min(devicePixelRatio, l.dpr, Math.sqrt((l.px * 1e6) / (w * h))); }
  label() { return this.auto ? `Đang ở mức ${this.level.name.toLowerCase()}, ${Math.round(this.fps)} hình mỗi giây` : `${Math.round(this.fps)} hình mỗi giây`; }
  set(choice) { this.choice = choice; this.ceiling = 0; this.moves = []; this.held = false; this.save(); this.use(); }
  save() { this.store.set("quality", { choice: this.choice, at: this.at, ceiling: this.ceiling, day: Date.now() / 864e5 }); }
  use() { this.clear(); this.apply(this.level); this.changed?.(); }
  clear() { this.sum = this.n = this.good = 0; this.wait = 1; } // sau mỗi lần đổi thì bỏ giây đầu, lúc card còn nạp hình
  // Gọi mỗi khung hình với thời gian thật. Một khung dài bất thường là do đổi thẻ hay kéo cửa sổ, không tính;
  // dài liền mấy khung thì là máy chậm thật.
  tick(dt) {
    this.long = dt > 0.25 ? this.long + 1 : 0;
    if (dt <= 0 || (this.long && this.long < 4)) return;
    this.fps += (1 / dt - this.fps) * 0.05;
    if (!this.auto || this.held) return;
    if ((this.wait -= dt) > 0) return;
    this.sum += dt; this.n++;
    if (this.sum < 1.2) return;
    const each = this.sum / this.n, i = LADDER.indexOf(this.at);
    this.sum = this.n = 0;
    if (each > SLOW) {
      this.good = 0;
      // Đúng 30 hình mỗi giây, hạ hai bậc vẫn y nguyên: trình duyệt đang tự giới hạn để tiết kiệm pin, hạ nữa chỉ xấu đi.
      const cap = (x) => Math.abs(x - 1 / 30) < 0.0012;
      if (this.moves.length >= 2 && cap(each) && this.moves.every((m) => cap(m.each))) { this.at = this.moves[0].at; this.ceiling = 0; this.held = true; this.save(); this.use(); return; }
      if (i === LADDER.length - 1 || (LEVELS[LADDER[i + 1]].plain && !this.calm())) return; // không thay sân giữa trận
      this.moves.push({ at: this.at, each });
      this.ceiling = i + 1; this.at = LADDER[i + 1]; this.save(); this.use();
    } else {
      this.moves = [];
      if (each > FAST || i <= this.ceiling || !this.calm()) { this.good = 0; return; }
      if (++this.good >= 4) { this.at = LADDER[i - 1]; this.save(); this.use(); } // nhanh đều gần năm giây thì thử nâng một bậc
    }
  }
}

// ---------- Bóng nắng: sân đứng yên nên bóng của sân chỉ vẽ một lần, mỗi khung chỉ vẽ lại bóng của người.
// Đèn thứ hai cùng hướng, không tự chiếu sáng, chỉ giữ bóng của người. Trong shader hai bóng nhân với nhau.
const LOOP = "#pragma unroll_loop_start\n\tfor ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {";
const CALL = "RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );";
{
  const src = THREE.ShaderChunk.lights_fragment_begin, a = src.indexOf(LOOP), b = src.indexOf(CALL, a);
  if (a < 0 || b < 0) throw new Error("three.js đã đổi phần tính nắng, xem lại quality.js");
  const second = "directionalShadowMap[ 1 ], directionalLightShadows[ 1 ].shadowMapSize, directionalLightShadows[ 1 ].shadowIntensity, directionalLightShadows[ 1 ].shadowBias, directionalLightShadows[ 1 ].shadowRadius, vDirectionalShadowCoord[ 1 ]";
  THREE.ShaderChunk.lights_fragment_begin = src.slice(0, b) + `#if NUM_DIR_LIGHT_SHADOWS == 2 && UNROLLED_LOOP_INDEX == 0
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( ${second} ) : 1.0;
		#endif
		#if NUM_DIR_LIGHT_SHADOWS != 2 || UNROLLED_LOOP_INDEX != 1
		${CALL}
		#endif` + src.slice(b + CALL.length);
}

export class SunShadow {
  // stage: sân vừa nạp bằng napCanh, có root và sun
  constructor(scene, stage, renderer, camera) {
    Object.assign(this, { scene, stage, sun: stage.sun, tick: 0, every: 1, at: new THREE.Vector3(), dir: stage.sun.position.clone().normalize() });
    this.casters = [];
    stage.root.traverse((o) => { if (o.isMesh && o.castShadow) { o.layers.enable(1); this.casters.push(o); } });
    this.sun.shadow.camera.layers.set(1); // chỉ sân, không có người
    this.sun.shadow.autoUpdate = false;
    const t = (this.twin = new THREE.DirectionalLight(0xffffff, 0));
    t.castShadow = true; t.shadow.radius = 2.5; t.shadow.bias = -0.0004; t.shadow.normalBias = 0.03;
    Object.assign(t.shadow.camera, { near: 1, far: 26 });
    scene.add(t, t.target);
    this.size(1024); this.follow(0, 0, 3.4);
    this.bake(renderer, camera);
  }
  bake(renderer, camera) {
    for (const o of this.casters) o.castShadow = true;
    this.sun.shadow.needsUpdate = true;
    const tiny = new THREE.WebGLRenderTarget(1, 1);
    renderer.setRenderTarget(tiny); renderer.render(this.scene, camera); renderer.setRenderTarget(null);
    tiny.dispose();
    for (const o of this.casters) o.castShadow = false; // từ đây chỉ người đổ bóng mỗi khung
  }
  size(n) { const s = this.twin.shadow; if (s.mapSize.x === n) return; s.mapSize.set(n, n); s.map?.dispose(); s.map = null; }
  follow(x, z, reach) {
    this.at.set(x, 0.9, z);
    this.twin.target.position.copy(this.at); this.twin.position.copy(this.dir).multiplyScalar(13).add(this.at);
    const c = this.twin.shadow.camera;
    if (Math.abs(c.right - reach) > 0.05) { c.left = c.bottom = -reach; c.right = c.top = reach; c.updateProjectionMatrix(); }
    this.twin.shadow.autoUpdate = false; this.twin.shadow.needsUpdate = this.tick++ % this.every === 0;
  }
  go() { this.scene.remove(this.twin, this.twin.target); this.twin.dispose(); }
}
