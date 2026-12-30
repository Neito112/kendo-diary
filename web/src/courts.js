// Sân đấu: danh sách, nạp, đổi, dọn. Màn chọn sân chỉ cần COURTS và courts.use(id).
import * as THREE from "three";
import { napCanh } from "../canh/nap-canh.js";
import { buildDojo } from "./dojo.js";
import { SunShadow } from "./quality.js";

// anime: màu riêng cho kiểu Anime, xem PALETTE trong anime.js.
// ready: đã có tệp trong /canh. ranked: sàn gỗ, được dùng cho đấu hạng. roam: máy quay không ra quá số mét này tính từ tâm sân.
export const COURTS = [
  { id: "san1", name: "Võ đường gỗ cổ", group: "trong", floor: "sàn gỗ", ranked: true, ready: true, roam: 7.6 },
  { id: "san3", name: "Võ đường làng mùa đông", group: "trong", floor: "sàn gỗ", ranked: true, ready: true, roam: 6.4,
    anime: { lit: [1.0, 1.02, 1.12], shade: [0.74, 0.79, 1.08], shine: [0.62, 0.76, 1.0, 0.45], sky: [0.42, 0.56, 0.86], fire: [0.45, 0.80, 1.18], figLit: [0.96, 0.98, 1.03], figShade: [0.52, 0.55, 0.86] } },
  { id: "san4", name: "Nhà thể chất trường học", group: "trong", floor: "sàn gỗ", ranked: true, ready: true, roam: 7.6 },
  { id: "san5", name: "Đại hội", group: "trong", floor: "sàn gỗ", ranked: true, ready: true, roam: 7.6 },
  { id: "san2", name: "Sàn gỗ giữa rừng tuyết tùng", group: "ngoai", floor: "sàn gỗ", ranked: true, ready: true, roam: 6.9 }, // tre và dây thiêng ở 7,17 m
  { id: "san6", name: "Bãi cỏ thành cổ", group: "ngoai", floor: "cỏ", ranked: false, ready: true, roam: 7.6 },
  { id: "san7", name: "Rừng trúc", group: "ngoai", floor: "sàn gỗ", ranked: true, ready: true, roam: 7.6 },
  { id: "san8", name: "Sân đình làng Việt", group: "ngoai", floor: "gạch đỏ", ranked: false, ready: true, roam: 7.6 },
  { id: "san9", name: "Sân tuyết đêm đuốc", group: "ngoai", floor: "tuyết nện", ranked: false, ready: true, roam: 7.2,
    anime: { lit: [0.68, 0.75, 0.94], shade: [0.34, 0.42, 0.78], haze: [0.16, 0.23, 0.44, 0.014], sky: [0.13, 0.20, 0.42], fire: [0.60, 0.85, 1.75], figLit: [0.94, 0.96, 1.02], figShade: [0.46, 0.50, 0.84] } },
];
// Các phòng ngoài trận, cùng cách nạp: courts.use("sanh").
export const ROOMS = [
  { id: "sanh", name: "Sảnh", roam: 6.9 }, { id: "tap", name: "Phòng tập", roam: 5.1 },
  { id: "hoc", name: "Phòng học", roam: 3.3 }, { id: "thaydo", name: "Phòng thay đồ", roam: 3.3 },
].map((r) => ({ ...r, ready: true }));
// Sàn tập dựng bằng mã, không phải tải gì. Dùng khi sân không tải được, hoặc khi máy yếu.
export const PLAIN = { id: "dojo", name: "Sàn tập đơn giản", roam: 7.6 };
const STALL = 25; // giây không nhận thêm dữ liệu thì coi như hỏng

export class Courts {
  // screen: { show(tên sân), progress(0..1), hide(), fail(tên sân) }
  // only: tên sân ép dùng ở mọi nơi. Bài kiểm mở ?canh=dojo để khỏi phải tải cảnh nặng.
  constructor({ scene, renderer, camera, root = "../canh", screen, only = null }) {
    Object.assign(this, { scene, renderer, camera, root, screen, only, now: null, stage: null, shade: null, look: null, depth: null, shadow: 1024, every: 1, wanted: null, loading: false, queue: Promise.resolve() });
  }
  get id() { return this.now?.id ?? null; }
  // Đổi sân. Trả về tên sân thật sự đang dùng: tải hỏng thì là "dojo". Gọi dồn dập thì chỉ lần cuối được nạp.
  use(id) {
    if (this.only) id = this.only;
    this.wanted = id;
    return (this.queue = this.queue.then(() => (id === this.wanted && id !== this.id ? this.load(id) : this.id)));
  }
  async load(id) {
    const c = [...COURTS, ...ROOMS].find((x) => x.id === id && x.ready);
    this.drop();
    if (c) {
      this.loading = true; this.screen.show(c.name);
      try {
        this.stage = await this.fetch(c); this.now = c;
        this.camera.updateMatrixWorld(); this.shadows();
        if (this.stage.sun) this.shade = new SunShadow(this.scene, this.stage, this.renderer, this.camera);
        this.tune(this.shadow, this.every);
        this.look?.court();
        await (this.look?.compile() ?? this.renderer.compileAsync(this.scene, this.camera));
      } catch (e) {
        console.warn("Không tải được sân", c.id, e);
        this.drop();
      }
      this.loading = false;
    }
    if (!this.now) {
      this.stage = buildDojo(this.scene, this.renderer); this.now = PLAIN; this.shadows(); this.look?.court();
      if (c) this.screen.fail(c.name);
    }
    this.screen.hide();
    return this.id;
  }
  // three.js dùng chung một chất liệu bóng cho mọi vật, và nó nhớ ảnh của sân cũ sau khi sân đã dọn, mỗi lần đổi sân lại sót một ảnh trên card.
  // Nên mỗi sân có chất liệu bóng riêng, dọn sân thì bỏ luôn. Lá có lỗ thì three.js đã tự làm riêng.
  shadows() {
    const depth = (this.depth = new THREE.MeshDepthMaterial());
    this.stage.root.traverse((o) => { if (o.isMesh && o.castShadow && !(o.material.alphaTest > 0)) o.customDepthMaterial = depth; });
  }
  drop() { this.depth?.dispose(); this.depth = null; this.look?.strip(); this.shade?.go(); this.stage?.go(); this.shade = this.stage = this.now = null; }
  // Cỡ bóng của người và mấy khung vẽ lại một lần, theo mức chất lượng
  tune(shadow, every) { Object.assign(this, { shadow, every }); if (this.shade) { this.shade.size(shadow); this.shade.every = every; } }
  fetch(c) {
    return new Promise((ok, no) => {
      let timer, gone = false;
      const alive = () => { clearTimeout(timer); timer = setTimeout(() => { gone = true; no(new Error("mạng đứng")); }, STALL * 1000); };
      alive();
      napCanh(this.scene, this.renderer, this.root, c.id, { tai: (k) => { alive(); if (!gone) this.screen.progress(k); } }).then(
        (stage) => { clearTimeout(timer); if (gone) stage.go(); else ok(stage); }, // tới muộn thì bỏ, đã dùng sàn đơn giản rồi
        (e) => { clearTimeout(timer); no(e); });
    });
  }
  // Mỗi khung hình: nắng của sàn đơn giản đi theo hai người, máy quay không chui vào cột hay dây.
  follow(a, b) {
    const x = (a.x + b.x) / 2, z = (a.z + b.z) / 2;
    this.stage?.follow?.(x, z); this.shade?.follow(x, z, Math.max(3.2, Math.hypot(a.x - b.x, a.z - b.z) / 2 + 2));
  }
  hold(pos) { const r = this.now?.roam ?? 7.6; pos.x = Math.min(r, Math.max(-r, pos.x)); pos.z = Math.min(r, Math.max(-r, pos.z)); }
  // Từ máy quay nhìn tới một điểm có vật gì của sân chắn không. Chỉ bài kiểm dùng, chậm.
  blocked(x, y, z, camera = this.camera) {
    const from = camera.position, to = new THREE.Vector3(x, y, z).sub(from), far = to.length();
    const hit = new THREE.Raycaster(from, to.normalize(), 0, far - 0.05).intersectObject(this.stage.root, true)[0];
    return hit ? `${hit.object.material.name || hit.object.name} cách ${hit.distance.toFixed(2)} m` : null;
  }
}
