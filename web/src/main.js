import * as THREE from "three";
import { ACT, EV, FLAG, KEY, MOVE, PHASE, RESULT, loadCore } from "./core.js";
import { COURTS, PLAIN, Courts } from "./courts.js";
import { QUALITY, Quality } from "./quality.js";
import { LOOKS, Look } from "./anime.js";
import { Figure } from "./figure.js";
import { InputView, buildInputs } from "./inputs.js";
import { sound, wake } from "./audio.js";
import { Reel } from "./reel.js";
import { Review } from "./review.js";
import { celebration } from "./celebrate.js";
import { UI } from "./ui/ui.js";
import { singlePoints, rankOf } from "./progress.js";
import { techniqueById } from "./data/techniques.js";
import { drillName, techRecord } from "./ui/dot2.js";

const $ = (s) => document.querySelector(s);
$("#ban-dung").textContent = "Bản dựng " + (new URL(import.meta.url).searchParams.get("v") ?? "0123456789");
const params = new URLSearchParams(location.search);
const manual = params.has("kiem"); // kiểm thử tự động cầm nhịp thời gian, xem web/e2e.mjs
const newUI = !(params.get("ban") === "thu" || (manual && !params.has("man"))); // ?ban=thu giữ bảng thử cũ
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem("kendo-thu-" + k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem("kendo-thu-" + k, JSON.stringify(v)); } catch { /* trình duyệt chặn lưu */ } },
};

const wasmHash = (buf) => { let h = 2166136261; for (const b of new Uint8Array(buf)) { h ^= b; h = Math.imul(h, 16777619); } return h >>> 0; };
const bytes = await fetch(new URL("./kendo.wasm" + new URL(import.meta.url).search, import.meta.url)).then((r) => { if (!r.ok) throw new Error("Không tải được kendo.wasm"); return r.arrayBuffer(); });
const core = await loadCore(bytes);

// ---------- Hình
const canvas = $("#view");
const renderer = (() => {
  try { return new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" }); } catch { throw new Error("trình duyệt đang tắt đồ họa 3D. Bật mục tăng tốc phần cứng (hardware acceleration) trong cài đặt trình duyệt rồi mở lại."); }
})();
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(65, 1, 0.05, 200);
const courts = new Courts({ scene, renderer, camera, only: params.get("canh"), screen: { // ?canh=san2 ép một sân ở mọi nơi, không đụng tới sân đã chọn
  show(name) { $("#loading").hidden = false; $("#loading-court").textContent = name; $("#loading-text").textContent = "Đang mở"; this.progress(0); },
  progress(k) { $("#loading-bar i").style.transform = `scaleX(${Math.min(1, k).toFixed(3)})`; },
  hide() { $("#loading").hidden = true; },
  fail(name) { $("#court-note").textContent = `Không tải được ${name}, đang dùng ${PLAIN.name.toLowerCase()}.`; $("#court").value = PLAIN.id; },
} });
const figs = [new Figure(scene, { clay: 0xb9b6b0, flat: 0xf0ebe2, ribbon: 0xb3231d }), new Figure(scene, { clay: 0x6d7076, flat: 0x5a6690, ribbon: 0xf1ede4 })];
const look = new Look({ renderer, scene, camera, figures: figs, courts });
const walker = new Figure(scene, { clay: 0xa8a29a, flat: 0xe8e2d4, ribbon: 0xb3231d });
walker.group.visible = walker.trail.visible = false;
let ui = null;
let uiMatch = null; // trận mở từ giao diện mới: { mode, rank, rank2, court, opponent, minutes, recorded, style }
let practice = null; // bài tập màn 15
let library = null; // thư viện màn 17

const quality = new Quality({
  renderer, store, calm: () => !running || !!after.review.on,
  apply(l) { resize(); courts.tune(l.shadow, l.every); look.tune(l); pickCourt(); },
  changed() {
    for (const e of document.querySelectorAll(".quality")) e.value = quality.choice;
    $("#court-note").textContent = quality.level.plain ? "Mức hình Rất nhẹ dùng sàn đơn giản thay cho sân đã chọn." : "";
  },
});
if (manual) quality.choice = params.get("hinh") ?? "cao"; // kiểm thử không tự đổi mức
// Mức Rất nhẹ thay mọi sân bằng sàn đơn giản, sân đã chọn vẫn được nhớ.
const pickCourt = () => courts.use(quality.level.plain ? PLAIN.id : opt.court);
function resize() {
  renderer.setPixelRatio(quality.ratio(innerWidth, innerHeight));
  renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
}
addEventListener("resize", () => { resize(); if (manual) advance(0, true); });

// ---------- Cài đặt
const MODES = {
  dau: { id: 0, name: "Đấu với máy" }, do: { id: 1, name: "Tập đỡ" }, danh: { id: 2, name: "Tập đánh" }, xem: { id: 3, name: "Xem hai máy đấu" }, dongtac: { id: 2, name: "Xem từng động tác" },
};
const savedOpt = store.get("opt", {});
const opt = Object.assign({ rank: 3, rank2: 6, side: -1, cam: 2, zoom: 1, first: false, fovFirst: 75, hint: true, minutes: 3, nitou: false, keys: true, court: "san1", fps: false, look: "that" }, savedOpt);
if (savedOpt.cam !== 2) { opt.side = -1; opt.cam = 2; } // người chơi cũ: đổi sang góc trái mới đúng một lần (xét bản lưu gốc, mặc định cam 2 không được che)
const saveOpt = () => store.set("opt", opt);
saveOpt();
const defaults = core.tuning();
const DEFAULTS = Object.fromEntries(defaults.map((t) => [t.key, t.value]));
const saved = store.get("tune", {});
const now = { ...DEFAULTS }; // thông số đang dùng
const setTune = (t, v) => { core.setTuning(t.i, v); now[t.key] = v; };
for (const t of defaults) if (t.key in saved) setTune(t, saved[t.key]);

const rankSel = $("#rank"), rank2Sel = $("#rank2");
for (const sel of [rankSel, rank2Sel]) for (let r = 0; r < 12; r++) sel.append(new Option(core.rankName(r), r));
rankSel.value = opt.rank; rank2Sel.value = opt.rank2; $("#minutes").value = opt.minutes; $("#nitou").checked = opt.nitou; $("#hint").checked = opt.hint; $("#show-keys").checked = opt.keys;
rankSel.onchange = () => { opt.rank = +rankSel.value; saveOpt(); };
rank2Sel.onchange = () => { opt.rank2 = +rank2Sel.value; saveOpt(); };
$("#minutes").onchange = (e) => { opt.minutes = +e.target.value; saveOpt(); };
const courtSel = $("#court");
courtSel.append(...[...COURTS.filter((c) => c.ready), PLAIN].map((c) => new Option(c.name, c.id)));
courtSel.value = opt.court;
courtSel.onchange = () => { opt.court = courtSel.value; saveOpt(); if (!quality.level.plain) $("#court-note").textContent = ""; pickCourt(); };
for (const e of document.querySelectorAll(".quality")) {
  e.append(...QUALITY.map((q) => new Option(q.name, q.id)));
  e.value = quality.choice;
  e.onchange = () => quality.set(e.value);
}
const setLook = (id) => { // xếp hàng sau việc nạp sân, để không đổi giữa chừng
  for (const e of document.querySelectorAll(".look")) e.value = id;
  return (courts.queue = courts.queue.then(async () => { await look.set(id); document.body.classList.toggle("anime", look.on); return courts.id; }));
};
for (const e of document.querySelectorAll(".look")) {
  e.append(...LOOKS.map((q) => new Option(q.name, q.id)));
  e.onchange = () => { opt.look = e.value; saveOpt(); setLook(opt.look); };
}
$("#show-fps").checked = opt.fps; $("#show-fps").onchange = (e) => { opt.fps = e.target.checked; saveOpt(); };
$("#nitou").onchange = (e) => { opt.nitou = e.target.checked; saveOpt(); };
$("#show-keys").onchange = (e) => { opt.keys = e.target.checked; saveOpt(); };
$("#hint").onchange = (e) => { opt.hint = e.target.checked; saveOpt(); };

function buildTuning() {
  const box = $("#tuning");
  box.replaceChildren(...core.tuning().map((t) => {
    const row = document.createElement("label");
    const name = document.createElement("span"), val = document.createElement("output"), range = document.createElement("input");
    name.textContent = t.label;
    Object.assign(range, { type: "range", min: t.lo, max: t.hi, step: t.key === "swapDou" ? 1 : (t.hi - t.lo) / 100, value: t.value });
    const show = () => { val.textContent = (+range.value).toFixed(t.hi > 10 ? 0 : 2); };
    range.oninput = () => { setTune(t, +range.value); saved[t.key] = +range.value; store.set("tune", saved); show(); };
    show();
    row.append(name, val, range);
    return row;
  }));
}
buildTuning();
$("#tune-reset").onclick = () => { for (const t of defaults) setTune(t, DEFAULTS[t.key]); for (const k in saved) delete saved[k]; store.set("tune", saved); buildTuning(); };

// ---------- Trạng thái chạy
let mode = "dau", running = false, paused = true, freeze = 0;
const applyCam = () => core.camera(opt.side, opt.zoom, opt.first ? 1 : 0, opt.fovFirst);
const syncGoc = () => { for (const e of document.querySelectorAll("select.goc")) e.value = opt.first ? "mat" : "vai"; const r = document.querySelector("input.goc-mo"); if (r) r.value = opt.fovFirst; };
const setFirst = (v) => { opt.first = v; saveOpt(); syncGoc(); applyCam(); };
for (const e of document.querySelectorAll("select.goc")) e.onchange = () => setFirst(e.value === "mat");
for (const e of document.querySelectorAll("input.goc-mo")) e.oninput = () => { opt.fovFirst = Math.min(90, Math.max(65, +e.value)); saveOpt(); applyCam(); };
syncGoc();

function start(m) {
  if (practice && !practice.entering) cleanupPractice();
  core.feed?.(0); core.record?.(0);
  for (const f of figs) f.group.visible = f.trail.visible = true;
  look.burst = 0;
  mode = m;
  $("#moves").hidden = m !== "dongtac";
  if (m === "dongtac") { moves.open(); return; }
  core.matchSeconds(opt.minutes * 60);
  core.start(MODES[m].id, opt.rank, opt.rank2, manual ? +(params.get("hat") ?? 12345) : (Math.random() * 1e9) | 0, opt.nitou && m !== "xem" ? 1 : 0);
  applyCam();
  for (const f of figs) f.hist.length = 0;
  running = true; paused = false;
  $("#menu").hidden = true; $("#pause").hidden = true;
  hud.reset(); after.reset();
  wake();
  if (m !== "xem" && !manual) lock();
}
// ---------- Xem từng động tác: chậm một lượt, nhanh một lượt, nhìn ngang và nhìn từ trước cùng lúc
const moves = {
  items: core.demos(), i: 0, slow: true, length: 1, side: new THREE.PerspectiveCamera(30, 1, 0.05, 200), front: new THREE.PerspectiveCamera(30, 1, 0.05, 200), mid: new THREE.Vector3(), at: new THREE.Vector3(),
  open() {
    running = true; paused = false; hud.reset();
    $("#menu").hidden = true; $("#pause").hidden = true;
    $("#move-list").replaceChildren(...this.items.map((d, k) => { const b = document.createElement("button"); b.textContent = d.name; b.onclick = () => { this.play(k, true); b.blur(); }; return b; }));
    this.play(this.i, true); wake();
  },
  play(i, slow) {
    this.i = i; this.slow = slow; this.length = core.demo(i);
    while (core.event()); // bỏ các hiệu lệnh lúc dựng cảnh
    for (const f of figs) f.hist.length = 0;
    $("#move-name").textContent = this.items[i].name; $("#move-note").textContent = this.items[i].note;
    $("#move-speed").textContent = slow ? "Chậm bốn lần" : "Tốc độ thật";
    [...$("#move-list").children].forEach((b, k) => b.classList.toggle("on", k === i));
    this.fresh = true;
  },
  tick() { if (core.demoTime() >= this.length) this.play(this.i, !this.slow); },
  speed() { return this.slow ? 0.25 : 1; },
  draw(s, dt, pane) {
    const [a, b] = s.f, k = this.fresh ? 1 : Math.min(1, dt * 5);
    this.fresh = false;
    this.mid.lerp(new THREE.Vector3((a.x + b.x) / 2, 0, (a.z + b.z) / 2), k); this.at.lerp(new THREE.Vector3(a.x, 0, a.z), Math.min(1, k * 2));
    const W = innerWidth, H = innerHeight, cut = Math.round(W * 0.6), list = $("#move-list").offsetWidth; // chừa chỗ cho danh sách bên trái
    const half = Math.max(2.5, Math.max(3.1, Math.abs(a.z - b.z) + 1.5) / ((cut - list) / H)) / 2;
    // Đứng xa hết mức mà chưa chạm cột của sân, rồi mở góc cho vừa.
    this.zoom = THREE.MathUtils.lerp(this.zoom ?? 5, Math.min(half / Math.tan(Math.PI / 12), courts.now.roam - this.mid.x), k);
    this.side.fov = THREE.MathUtils.radToDeg(2 * Math.atan(half / this.zoom));
    this.side.position.copy(this.mid).add(new THREE.Vector3(this.zoom, 1.25, 0)); this.side.aspect = cut / H;
    this.side.lookAt(this.mid.x, 1.02, this.mid.z); this.side.setViewOffset(cut, H, -list / 2, 0, cut, H);
    this.front.position.copy(this.at).add(new THREE.Vector3(0, 1.35, -4.7)); this.front.aspect = (W - cut) / H;
    this.front.lookAt(this.at.x, 1.02, this.at.z);
    renderer.setScissorTest(true);
    for (const [cam, x, w] of [[this.side, 0, cut], [this.front, cut, W - cut]]) {
      const alone = cam === this.front;
      figs[1].group.visible = figs[1].trail.visible = !alone; // nhìn từ trước thì đối thủ sẽ che mất
      cam.updateProjectionMatrix(); pane(x, 0, w, H); renderer.render(scene, cam);
    }
    figs[1].group.visible = figs[1].trail.visible = true;
    renderer.setScissorTest(false); renderer.setViewport(0, 0, W, H);
  },
};
function lock() {
  try { const p = canvas.requestPointerLock({ unadjustedMovement: true }); p?.catch?.(() => canvas.requestPointerLock()?.catch?.(() => {})); } catch { /* chơi không khóa con trỏ */ }
}
function releaseAll() { for (const k of Object.values(KEY)) core.key(k, 0); inputs.reset(); }
function pause() {
  if (!running || paused) return;
  paused = true; releaseAll();
  if (newUI && ui) { ui.pauseFrom = practice ? "practice" : "tran"; ui.go("13"); }
  else { $("#pause").hidden = false; $("#pause-title").textContent = MODES[mode].name; }
  if (document.pointerLockElement) document.exitPointerLock();
}
const watching = () => mode === "xem" || mode === "dongtac";
function resume() {
  $("#pause").hidden = true;
  if (newUI && ui && ui.pauseFrom === "lobby") { ui.go("03"); return; }
  if (newUI && ui && ui.pauseFrom === "practice" && practice) {
    paused = false; ui.screen = "15"; document.body.dataset.man = "15";
    for (const [k, sec] of Object.entries(ui.sections)) sec.hidden = k !== "15";
    if (!manual) lock();
    return;
  }
  paused = false;
  if (newUI && ui) { ui.screen = "tran"; for (const sec of Object.values(ui.sections)) sec.hidden = true; }
  if (!watching() && !manual) lock();
}
function toMenu() {
  running = false; after.reset(); $("#moves").hidden = true; paused = true; releaseAll(); $("#pause").hidden = true;
  if (document.pointerLockElement) document.exitPointerLock();
  if (newUI && ui) ui.go("01"); else $("#menu").hidden = false;
}

document.querySelectorAll("[data-mode]").forEach((b) => { b.onclick = () => start(b.dataset.mode); });
$("#moves-quit").onclick = toMenu; $("#resume").onclick = resume; $("#again").onclick = () => start(mode); $("#quit").onclick = toMenu;

document.addEventListener("pointerlockchange", () => { if (!document.pointerLockElement && running && !paused && !watching() && !hud.over && !practice?.summary) pause(); });
addEventListener("blur", () => {
  practice?.held.clear();
  if (ui) ui.keyUp({ code: "Tab" });
  if (!params.has("kiem") && running && !hud.over && mode !== "dongtac") pause();
});

// ---------- Phím và chuột
const playing = () => running && !paused;
addEventListener("keydown", (e) => {
  if (newUI && ui && !["tran", "12", "don", "15"].includes(ui.screen)) {
    if (ui.keyDown(e)) e.preventDefault();
    return;
  }
  if (practice?.replay) { endReplay(); e.preventDefault(); return; }
  if (practice?.summary) {
    e.preventDefault();
    if ((e.code === "KeyF" || e.code === "Enter") && !e.repeat) enterPractice(practice.data);
    else if (e.code === "Escape" && !e.repeat) ui.go("14");
    return;
  }
  practice?.held.add(e.code);
  if (after.review.on) { if (after.review.key(e.code, e.repeat)) e.preventDefault(); return; }
  if (e.code === "Escape" && playing() && !watching()) { pause(); return; }
  if (after.busy()) { if (["KeyF", "Space", "Enter", "Escape"].includes(e.code)) { e.preventDefault(); if (!e.repeat) after.skip(); } return; }
  if (e.code === "Escape" && watching()) { if (mode === "xem") pause(); else toMenu(); return; }
  if (mode === "dongtac" && running) {
    const n = moves.items.length;
    if (e.code === "ArrowDown") moves.play((moves.i + 1) % n, true); else if (e.code === "ArrowUp") moves.play((moves.i + n - 1) % n, true); else return;
    e.preventDefault(); return;
  }
  if (!playing()) return;
  if (KEY[e.code]) { e.preventDefault(); if (!e.repeat) core.key(KEY[e.code], 1); return; }
  if (e.repeat) return;
  if (e.code === "KeyC") { opt.side = -opt.side; saveOpt(); applyCam(); }
  if (e.code === "KeyV") setFirst(!opt.first);
  if (e.code === "KeyH") { opt.hint = !opt.hint; $("#hint").checked = opt.hint; saveOpt(); }
  if (e.code === "KeyP") pause();
});
addEventListener("keyup", (e) => {
  practice?.held.delete(e.code);
  if (ui && ui.keyUp(e)) e.preventDefault();
  if (KEY[e.code]) core.key(KEY[e.code], 0);
});
addEventListener("contextmenu", (e) => { if (e.target === canvas || playing()) e.preventDefault(); });
canvas.addEventListener("mousedown", (e) => {
  if (practice?.replay) { endReplay(); return; }
  if (practice?.summary) return;
  if (after.busy()) { after.skip(); return; }
  if (!playing()) return;
  e.preventDefault();
  if (!watching() && !manual && !document.pointerLockElement) lock();
  if (e.button === 0) core.key(KEY.Lmb, 1);
  if (e.button === 2) core.key(KEY.Rmb, 1);
});
addEventListener("mouseup", (e) => { if (e.button === 0) core.key(KEY.Lmb, 0); if (e.button === 2) core.key(KEY.Rmb, 0); });
addEventListener("mousemove", (e) => {
  if (newUI && ui?.screen === "17" && library && (e.buttons & 1)) {
    library.yaw -= e.movementX * 0.005;
    library.pitch = Math.max(0.02, Math.min(1.1, library.pitch + e.movementY * 0.004));
    return;
  }
  if (playing() && !watching()) core.mouse(e.movementX / innerHeight, -e.movementY / innerHeight);
});
canvas.addEventListener("wheel", (e) => { e.preventDefault(); if (opt.first) return; opt.zoom = Math.min(1.45, Math.max(0.9, opt.zoom + Math.sign(e.deltaY) * 0.05)); saveOpt(); applyCam(); }, { passive: false });

// Chữ trên phím vẽ bằng EB Garamond, nên chờ chữ tải xong rồi mới dựng phím.
await Promise.race([document.fonts.load('400 40px "EB Garamond"', "WASDQE").catch(() => {}), new Promise((ok) => setTimeout(ok, 3000))]);
buildInputs();
const inputs = new InputView();

// ---------- HUD theo trạng thái: mỗi lúc chỉ hiện đúng thứ đang cần
const hud = {
  over: false, noteT: 0, tickT: 0, bigT: 0, pick: -1, pickT: 0,
  pair: [-1, -1], pull: $("#pull"), rim: $("#rim"), ring: $("#ring"), arc: $("#arc"), dot: $("#dot"), tick: $("#tick"), tickName: $("#tick-name"), lock: $("#locked"), shade: $("#shade"), marks: [[], []], choice: $("#choice"),
  note: $("#note"), big: $("#big"), hint: $("#cue"),
  reset() { this.over = false; this.noteT = this.tickT = this.bigT = this.pickT = 0; this.pick = -1; this.marks = [[], []]; this.shade.className = ""; inputs.reset(); this.note.className = ""; this.big.className = ""; },
  showTick(x, y, name, kind) {
    const a = Math.atan2(-y, x) * 180 / Math.PI;
    this.tick.style.transform = `rotate(${a}deg)`;
    this.tick.dataset.kind = kind;
    this.tickName.textContent = name;
    const h = innerHeight, r = 0.155 * h;
    this.tickName.style.transform = `translate(-50%,-50%) translate(${x * r}px,${-y * r * 0.92}px)`;
    this.tickT = kind === "guard" ? 0.30 : 0.50;
  },
  say(text, tone, t = 2.6) { this.note.textContent = text; this.note.className = "on " + tone; this.noteT = t; },
  shout(text, sub, side, t = 1.9, five = []) {
    $("#big-main").textContent = text; $("#big-sub").textContent = sub ?? "";
    $("#five").replaceChildren(...five.map((n) => { const e = document.createElement("span"); e.textContent = n; return e; }));
    this.big.className = `on ${side}`; this.shade.className = "on"; this.bigT = t;
  },
};
const me = 0;
// Sau trận: tua lại đòn hay, rồi ăn mừng nếu có gói ăn mừng, rồi mới tới bảng kết quả.
const after = {
  wait: -1, show: null, winner: 0,
  reel: new Reel(core, {
    name: (m) => core.strokeName(m.line, m.technique, m.special, m.side, m.against ?? 0),
    lack: (flags) => lacks(flags).join(", ") || "đủ cả năm điều kiện",
    cut: () => { for (const f of figs) f.hist.length = 0; hud.big.className = hud.shade.className = ""; },
  }),
  review: new Review(core, { name: (m) => core.strokeName(m.line, m.technique, m.special, m.side, m.against ?? 0), cut: () => { for (const f of figs) f.hist.length = 0; } }),
  busy() { return running && (this.reel.on || !!this.show); },
  reset() { this.wait = -1; this.show = null; this.reel.done = null; if (this.reel.on) this.reel.close(); this.review.close(); },
  begin(winner) { this.winner = winner; this.wait = 1.9; }, // chờ zanshin của đòn cuối xong thì mới tua
  open(done) { this.reel.done = done; return this.reel.open(mode === "xem" ? ["Đỏ", "Trắng"] : ["Bạn", "Đối thủ"]); },
  celebrate() {
    const s = core.state();
    this.show = celebration.play?.({ winner: this.winner, mine: mode !== "xem" && this.winner === me, watch: mode === "xem", score: [s.f[0].ippon, s.f[1].ippon], last: this.reel.shots.at(-1)?.m ?? null, scene, camera, figs, core }) ?? null;
    if (!this.show) this.panel();
  },
  skip() { if (this.reel.on) this.reel.skip(); else if (this.show) { this.show.skip?.(); this.show = null; this.panel(); } },
  step(dt) {
    if (this.wait > 0 && (this.wait -= dt) <= 0 && !this.open(() => this.celebrate())) this.celebrate();
    this.review.step(dt);
    if (this.show && this.show.step(dt)) { this.show = null; this.panel(); }
  },
  panel() {
    const s = core.state(), w = this.winner;
    const watch = mode === "xem", score = watch ? `${Math.max(s.f[0].ippon, s.f[1].ippon)}:${Math.min(s.f[0].ippon, s.f[1].ippon)}` : `${s.f[0].ippon}:${s.f[1].ippon}`;
    this.review.open({
      title: `${watch ? (w === 0 ? "Đỏ thắng" : "Trắng thắng") : w === 0 ? "Thắng" : "Thua"} ${score}`,
      sub: watch ? `Đỏ ${core.rankName(opt.rank2)} gặp trắng ${core.rankName(opt.rank)}. Hai máy đấu, ${opt.minutes} phút.` : `Đối thủ ${core.rankName(opt.rank)}. Đấu với máy, ${opt.minutes} phút.`,
      seconds: opt.minutes * 60, who: watch ? ["Đỏ", "Trắng"] : ["Bạn", "Đối thủ"],
      actions: newUI && uiMatch ? {
        again: () => { after.reset(); ui.go("tran", uiMatch.mode === "hang" ? { ...uiMatch, rank: undefined } : uiMatch); },
        quit: () => { after.reset(); running = false; ui.go("05"); },
        save: saveMove,
      } : { again: () => start(mode), quit: toMenu, save: saveMove },
    });
    if (document.pointerLockElement) document.exitPointerLock();
    if (newUI && ui) { ui.screen = "12"; for (const sec of Object.values(ui.sections)) sec.hidden = true; }
  },
};
const lacks = (flags) => [[FLAG.Blade, "trúng gốc kiếm vì đứng quá gần"], [FLAG.Hasuji, "lưỡi kiếm lệch hướng"], [FLAG.KiKenTai, "kiếm và chân không cùng lúc"], [FLAG.Zanshin, "thiếu zanshin"]].filter(([f]) => !(flags & f)).map(([, t]) => t);
// Lời trọng tài hô và ký hiệu trên bảng điểm. Hô theo chỗ trúng, không theo tên kỹ thuật.
const CALL = ["", "Men", "Kote", "Kote", "Dou", "Dou", "Tsuki"], MARK = ["ハ", "メ", "コ", "コ", "ド", "ド", "ツ"];
const FIVE = ["đúng chỗ", "đúng phần kiếm", "đúng hướng lưỡi", "khí, kiếm, thân cùng lúc", "zanshin"];
function reason(j) {
  if (j.result === RESULT.Whiff) return j.flags & FLAG.Blade ? "Hụt, mũi kiếm lệch khỏi đối thủ" : "Hụt, kiếm chưa tới";
  if (j.result === RESULT.Blocked) return "Bị đỡ";
  if (j.result === RESULT.Perfect) return "Bị đỡ hoàn hảo";
  if (j.flags & FLAG.Aiuchi) return "Hai bên cùng trúng, không ai được điểm";
  const miss = lacks(j.flags);
  return miss.length ? "Trúng nhưng " + miss.join(", ") : "";
}
// Hình phím và chuột đi theo sự kiện của lõi: kiếm nhận hướng nào thì nét bút quét hướng đó.
function onInputEvent(e) {
  if (e.type === EV.Dodge) inputs.double(e.a);
}
function onEvent(e) {
  if (after.review.on) return;
  if (mode === "dongtac" || after.reel.on) {
    if (e.type === EV.Strike || e.type === EV.CounterGo) sound.swish();
    if (e.type === EV.Hit) sound.hit((e.b & 15) === 15);
    if (e.type === EV.Perfect || e.type === EV.Clash) sound.clash(1);
    if (e.type === EV.Stamp) sound.stamp();
    if (e.type === EV.StepSmall) sound.step();
    return;
  }
  if (practice && running) { practiceEvent(e); return; }
  const mine = e.who === me && mode !== "xem";
  if (e.who === me) onInputEvent(e);
  if (uiMatch && mine) countStyle(e);
  switch (e.type) {
    case EV.Wakare: hud.shout("Wakare", "Áp sát quá lâu, hai bên tách ra", "mid", 1.0); break;
    case EV.Hajime: hud.shout("Hajime", "", "mid", 0.9); sound.whistle(); break;
    case EV.Strike: sound.swish(); if (mine) { const [x, y] = core.drag(e.a); hud.showTick(x, y, core.lineName(e.a), "strike"); } break;
    case EV.Change: if (mine) { const [x, y] = core.drag(e.a); hud.showTick(x, y, core.lineName(e.a), "strike"); } break;
    case EV.Feint: if (mine) hud.say("Đòn giả", "dim", 0.9); break;
    case EV.GuardUp: if (mine) { const [x, y] = core.drag(e.a); hud.showTick(x, y, "Đỡ " + core.lineName(e.a).toLowerCase(), "guard"); } break;
    case EV.Clash: sound.clash(1); if (mine) hud.say("Đỡ được", "good", 1.2); break;
    case EV.Perfect: sound.clash(1.4); freeze = 0.07; break;
    case EV.CounterGo: sound.swish(); if (mine) { hud.pick = e.a === hud.pair[0] ? 0 : 1; hud.pickT = 0.42; } break;
    case EV.Hit: { const clean = (e.b & 15) === 15; sound.hit(clean); if (clean) { freeze = 0.085; if (mode !== "dongtac") look.hit(); } break; }
    case EV.Stamp: sound.stamp(); break;
    case EV.StepSmall: sound.step(); break;
    case EV.Harai: sound.clash(0.6); if (mine) hud.say("Harai, kiếm đối thủ lệch ra", "good", 1.2); break;
    case EV.Locked: if (mine) sound.lock(); break;
    case EV.GuardMiss: if (mine) hud.say(e.a === 1 ? "Đỡ muộn" : "Đỡ hụt, đỡ quá sớm", "bad", 1.6); break;
    case EV.Judge: if (mine) { const j = core.judge(me), r = reason(j); if (r) hud.say(`${core.strokeName(j.line, j.technique, j.special, j.side, j.against ?? 0)}. ${r}`, "dim"); } break;
    case EV.Ippon: {
      const j = core.judge(e.who);
      const side = e.who === 0 ? "red" : "white";
      const base = CALL[e.a], name = e.a ? core.strokeName(e.a, e.b, j.special, j.side, j.against ?? 0) : "";
      hud.marks[e.who].push(MARK[e.a]);
      hud.shout(`${base || "Ippon"} ari`, e.a ? (name === base ? "Đủ cả năm điều kiện" : `${name}, đủ cả năm điều kiện`) : "Đối thủ phạm lỗi hai lần", side, 2.1, e.a ? FIVE : []);
      sound.whistle();
      break;
    }
    case EV.Hansoku: hud.shout("Hansoku", "Ra khỏi sân", e.who === 0 ? "red" : "white"); break;
    case EV.Encho: hud.shout("Encho", "Ai ghi điểm trước thắng", "mid"); break;
    case EV.Over: hud.over = true; recordMatch(e.who); after.begin(e.who); break;
  }
}

const CIRC = 2 * Math.PI * 49.8;
function drawHud(s, dt) {
  const p = s.f[me], o = s.f[1 - me], watch = mode === "xem";
  const practice = mode === "do" || mode === "danh";
  const m = Math.floor(s.clock / 60), sec = Math.floor(s.clock % 60);
  $("#clock").textContent = practice ? "Tập" : s.phase === PHASE.Encho ? "Encho" : `${m}:${String(sec).padStart(2, "0")}`;
  for (const [id, f] of [["#red", p], ["#white", o]]) {
    const el = $(id);
    const marks = hud.marks[id === "#red" ? 0 : 1], key = `${f.ippon}/${f.hansoku}/${practice}`;
    if (el.dataset.k !== key) {
      el.dataset.k = key;
      const add = (tag, cls, text) => { const d = document.createElement(tag); d.className = cls; d.textContent = text; return d; };
      el.replaceChildren(...Array.from({ length: f.hansoku }, () => add("b", "", "")), ...(practice ? [add("i", "count", f.ippon)] : [...marks.map((m) => add("em", "", m)), ...[0, 1].map((n) => add("i", n < f.ippon ? "got" : "", ""))]));
    }
  }
  const h = innerHeight, tune = now.ringRadius;
  const seme = p.act === ACT.Seme && !watch;
  hud.ring.classList.toggle("on", seme);
  hud.ring.classList.toggle("spent", p.exhausted);
  if (seme) {
    const d = tune * h * 2 * (50 / 45);
    hud.ring.style.width = hud.ring.style.height = d + "px";
    hud.arc.style.strokeDasharray = `${CIRC * p.sta / 100} ${CIRC}`;
    hud.dot.style.transform = `translate(${p.ringX * h}px,${-p.ringY * h}px)`;
    hud.pull.setAttribute("x2", 50 + p.ringX / tune * 45); hud.pull.setAttribute("y2", 50 - p.ringY / tune * 45);
    hud.rim.style.opacity = (0.55 + 0.45 * Math.min(1, Math.hypot(p.ringX, p.ringY) / tune)).toFixed(2); // vành sáng dần khi sắp kéo ra khỏi vòng
  }
  const denied = p.lock > 0 || (p.exhausted && p.act === ACT.Seme);
  hud.lock.classList.toggle("on", !watch && denied);
  $("#who").hidden = !watch;
  inputs.update(dt, core.input());
  const choose = p.act === ACT.Choice && !watch;
  hud.pickT -= dt;
  if (choose) { hud.pick = -1; hud.pickT = 0; }
  const picked = !choose && hud.pickT > 0 ? hud.pick : -1; // vừa chọn xong: phím đã chọn lún xuống, phím kia mờ đi
  hud.choice.classList.toggle("on", choose || picked >= 0);
  hud.choice.dataset.pick = picked;
  inputs.box.hidden = practice ? !ui.data.practice.keys : !opt.keys;
  if (choose) {
    hud.pair = [core.counterIndex(p.guard, 0), core.counterIndex(p.guard, 1)];
    $("#cq").textContent = core.counterName(hud.pair[0]);
    $("#ce").textContent = core.counterName(hud.pair[1]);
    const tsuki = p.guard === 6;
    document.querySelector("#choice .q small").textContent = tsuki ? "lách trái, hoặc kéo trái" : "hoặc kéo trái";
    document.querySelector("#choice .e small").textContent = tsuki ? "lách phải, hoặc kéo phải" : "hoặc kéo phải";
    $("#choice-bar").style.transform = `scaleX(${Math.max(0, 1 - p.actT / now.tChoice)})`;
  }
  hud.tickT -= dt; if (choose) hud.tickT = 0; hud.tick.classList.toggle("on", hud.tickT > 0); hud.tickName.classList.toggle("on", hud.tickT > 0);
  hud.noteT -= dt; if (hud.noteT <= 0) hud.note.classList.remove("on");
  hud.bigT -= dt; if (hud.bigT <= 0) hud.big.classList.remove("on"), hud.shade.classList.remove("on");

  // Gợi ý khi tập đỡ: hướng đòn đang tới, sáng lên đúng lúc nên ấn.
  let cue = false;
  if (mode === "do" && (practice ? ui.data.practice.cue : opt.hint) && o.act === ACT.Strike && !o.resolved && o.actT > 0.08) {
    const left = o.contact - o.actT, rise = 0.08 * (1 + 1.5 * (1 - p.sta / 100));
    const [x, y] = core.drag(o.line);
    hud.hint.style.transform = `rotate(${Math.atan2(-y, x) * 180 / Math.PI}deg)`;
    hud.hint.classList.toggle("now", left < rise + now.tPerfect + 0.02 && left > rise + 0.01);
    cue = p.act !== ACT.Guard;
  }
  hud.hint.classList.toggle("on", cue);
}

// Card đồ họa bị nhả ra rồi nối lại (ngủ máy, đổi card): bóng nướng và phản chiếu đã mất, nên mở lại sân.
canvas.addEventListener("webglcontextrestored", () => { courts.queue = courts.queue.then(() => courts.load(courts.id)); });

// ---------- Phòng tập màn 15: cọc rơm, người máy nạp đòn, đếm lượt, một câu sửa một lỗi
const dummy = (() => {
  const group = new THREE.Group();
  const straw = new THREE.MeshStandardMaterial({ color: 0xc9a86a, roughness: 0.95 });
  const wood = new THREE.MeshStandardMaterial({ color: 0x6b4a2c, roughness: 0.85 });
  const add = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; group.add(m); return m; };
  add(new THREE.CylinderGeometry(0.055, 0.07, 1.62, 12), wood, 0, 0.81, -0.06); // cột, đầu cao 1,62 m
  const head = add(new THREE.SphereGeometry(0.145, 20, 16), straw, 0, 1.48, 0); head.scale.set(1, 1.12, 1); // chỗ men
  const bar = add(new THREE.CylinderGeometry(0.035, 0.035, 0.58, 10), straw, 0, 1.0, 0.02); bar.rotation.z = Math.PI / 2; // thanh ngang chỗ kote, cao 1,0 m
  add(new THREE.CylinderGeometry(0.17, 0.20, 0.72, 16), straw, 0, 0.78, 0); // thân rơm chỗ dou
  add(new THREE.CylinderGeometry(0.30, 0.36, 0.08, 16), wood, 0, 0.04, 0);
  // Vài sợi rơm bay khi trúng
  const N = 70, pos = new Float32Array(N * 3), vel = new Float32Array(N * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const points = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xe3c98d, size: 0.02 }));
  points.frustumCulled = false; points.visible = false;
  scene.add(points);
  group.visible = false;
  scene.add(group);
  return { group, points, pos, vel, life: 0, wobble: 0, wobbleT: 0,
    hit() {
      this.wobble = 1; this.wobbleT = 0; this.life = 0.55; this.points.visible = true;
      const p = this.group.position;
      for (let i = 0; i < N; i++) {
        pos.set([p.x, 1.1 + Math.random() * 0.5, p.z], i * 3);
        vel.set([(Math.random() - 0.5) * 1.6, Math.random() * 1.4, (Math.random() - 0.5) * 1.6], i * 3);
      }
      geo.attributes.position.needsUpdate = true;
    } };
})();
function dummyFrame(dt, s) {
  if (!dummy.group.visible && dummy.life <= 0) return;
  const [a, b] = s.f;
  dummy.group.position.set(b.x, 0, b.z);
  dummy.group.rotation.y = Math.atan2(a.x - b.x, a.z - b.z); // quay mặt về người chơi
  if (dummy.wobble > 0) {
    dummy.wobbleT += dt;
    dummy.wobble = Math.max(0, 1 - dummy.wobbleT / 0.4); // rung tắt dần trong 0,4 giây
    dummy.group.rotation.x = Math.sin(dummy.wobbleT * 42) * 0.07 * dummy.wobble;
    dummy.group.rotation.z = Math.cos(dummy.wobbleT * 37) * 0.05 * dummy.wobble;
  } else dummy.group.rotation.x = dummy.group.rotation.z = 0;
  if (dummy.life > 0) {
    dummy.life -= dt;
    for (let i = 0; i < dummy.pos.length; i += 3) {
      dummy.vel[i + 1] -= 3.2 * dt;
      dummy.pos[i] += dummy.vel[i] * dt; dummy.pos[i + 1] = Math.max(0.01, dummy.pos[i + 1] + dummy.vel[i + 1] * dt); dummy.pos[i + 2] += dummy.vel[i + 2] * dt;
    }
    dummy.points.geometry.attributes.position.needsUpdate = true;
    dummy.points.visible = dummy.life > 0;
  }
}
const FOOT_TASKS = [
  { name: "Bước nhỏ W", ok: (e, p) => e.type === EV.StepSmall && p.held.has("KeyW") },
  { name: "Đúp A lách trái", ok: (e) => e.type === EV.Dodge && e.a === MOVE.Left },
  { name: "Đúp D lách phải", ok: (e) => e.type === EV.Dodge && e.a === MOVE.Right },
  { name: "Đúp S lùi sâu", ok: (e) => e.type === EV.Dodge && e.a === MOVE.Back },
  { name: "Đúp S rồi W ngay", ok: null }, // hai nhịp, xử lí riêng
];
function practiceView() {
  const p = practice;
  const top = Object.entries(p.errors).sort((a, b) => b[1] - a[1])[0];
  return { title: p.title, target: p.target, done: p.done, full: p.full, recent: p.recent,
    sentence: p.sentence, sub: p.sub, sentenceT: p.sentenceT, summary: p.summary,
    task: p.drill === "bophap" ? `Việc ${p.taskI + 1}/5: ${FOOT_TASKS[p.taskI].name} (${p.taskCount}/3)` : "",
    topError: top ? top[0] : "" };
}
const paintPractice = () => ui?.paintPractice(practiceView());
function practiceSay(sentence, sub = "") {
  practice.sentence = sentence; practice.sub = sub; practice.sentenceT = 2.2;
  paintPractice();
}
function finishRep({ flags, dat, sentence, word, result }) {
  const p = practice;
  p.done++; if (dat) p.full++;
  const stored = dat ? 31 : flags === 31 ? 30 : flags;
  p.recent.push({ flags: stored, word });
  if (!dat) p.errors[sentence] = (p.errors[sentence] ?? 0) + 1;
  if (p.tech) {
    const rec = techRecord(ui, p.tech.id);
    rec.tries = (rec.tries ?? 0) + 1;
    rec.full = (rec.full ?? 0) + (dat ? 1 : 0);
    rec.last = [...(rec.last ?? []), stored].slice(-20);
    rec.at = new Date().toISOString();
    ui.persist();
  }
  practiceSay(sentence, dat ? "đủ 5 điều kiện" : "");
  if (p.done >= p.target) {
    p.summary = true;
    releaseAll();
    if (document.pointerLockElement) document.exitPointerLock();
    paintPractice();
    return;
  }
  // Quay chậm một lượt khi đòn trúng mà thiếu điều kiện, góc máy 4, khoảng 1,5 giây.
  if (ui.data.practice.slow && result === RESULT.Landed && !dat && (p.tech || p.drill === "tudo")) {
    const m = core.reel().filter((x) => x.who === 0).at(-1);
    if (m) {
      p.replay = { t: 0, until: 0.55 };
      figs[1].group.visible = figs[1].trail.visible = true;
      dummy.group.visible = false;
      core.reelOpen(m.i, 4, 0.95);
    }
  }
}
function stepReplay(dt) {
  const p = practice;
  p.replay.t += dt;
  const rel = core.reelStep(dt, 1);
  if (rel >= p.replay.until || p.replay.t > 1.6) endReplay();
}
function endReplay() {
  if (!practice?.replay) return;
  practice.replay = null;
  core.reelClose();
  figs[1].group.visible = figs[1].trail.visible = practice.feeder;
  dummy.group.visible = practice.post;
  for (const f of figs) f.hist.length = 0;
}
function judgeSentence(j, tech, sideWrong) {
  const f = j.flags;
  if (sideWrong) return [tech.side === 1 ? "Giữ A để vào men phải" : "Giữ D để vào men trái", "sai phía"];
  if (!(f & FLAG.Place)) return j.result === RESULT.Whiff
    ? ["Xa quá, tiến thêm nửa bước rồi đánh", "xa quá"]
    : j.result === RESULT.Blocked || j.result === RESULT.Perfect
      ? ["Đòn bị đỡ, đổi nhịp rồi đánh lại", "bị đỡ"]
      : ["Chưa đúng chỗ, nhắm giữa mục tiêu rồi đánh", "lệch chỗ"];
  if (!(f & FLAG.Blade)) return ["Đứng gần quá, đánh từ xa hơn để trúng bằng đầu kiếm", "gần quá"];
  if (!(f & FLAG.Hasuji)) return ["Lưỡi kiếm lệch, để mũi kiếm về giữa rồi mới kéo", "lệch lưỡi"];
  if (!(f & FLAG.KiKenTai)) return ["Chân chưa vào cùng kiếm, giữ phím hướng khi đánh", "chân chậm"];
  if (!(f & FLAG.Zanshin)) return ["Giữ thế thêm nửa giây, đừng bấm chuột hay quay lại ngay", "thiếu zanshin"];
  if (tech?.special === 1) return ["Đợi họ nhích rồi đánh trước, đừng đánh lúc họ đứng yên", "đánh sớm"];
  if (tech?.special === 4) return ["Giữ S để vừa lùi vừa đánh", "chưa lùi"];
  return ["Đủ năm điều kiện, giữ y như vậy", "đủ 5 điều kiện"];
}
function practiceJudge(j) {
  const p = practice, tech = p.tech;
  if (!tech) { // đánh tự do trên cọc
    const dat = (j.flags & 31) === 31;
    const [sentence, word] = judgeSentence(j, null, false);
    finishRep({ flags: j.flags, dat, sentence, word, result: j.result });
    return;
  }
  if (tech.id === "kote-men") {
    if (j.line === 2) { p.pending = { flags: j.flags, result: j.result, at: p.time, hitAt: p.lastHitAt ?? p.time }; practiceSay("Kote rồi, men ngay"); return; }
    if (j.line === 1 && p.pending) {
      const gap = (p.lastStrikeAt ?? p.time) - p.pending.hitAt;
      const flags = p.pending.flags & j.flags;
      const dat = (flags & 31) === 31 && gap <= 0.8;
      p.pending = null;
      const [sentence, word] = dat ? ["Đủ năm điều kiện, giữ y như vậy", "đủ 5 điều kiện"]
        : gap > 0.8 && (flags & 31) === 31 ? ["Men vào muộn, nối ngay sau kote", "nối muộn"]
        : judgeSentence({ ...j, flags }, tech, false);
      finishRep({ flags, dat, sentence, word, result: j.result });
      return;
    }
    practiceSay(`Bài này là ${tech.name}`);
    return;
  }
  const counterOk = tech.counter < 0 || j.technique === tech.counter + 1;
  if (j.line !== tech.line || !counterOk) { practiceSay(`Bài này là ${tech.name}`); return; }
  const sideWrong = tech.side !== 0 && j.side !== tech.side;
  const specialOk = tech.special === 0 || j.special === tech.special;
  const dat = (j.flags & 31) === 31 && specialOk && !sideWrong;
  const [sentence, word] = dat ? ["Đủ năm điều kiện, giữ y như vậy", "đủ 5 điều kiện"] : judgeSentence(j, tech, sideWrong);
  finishRep({ flags: j.flags, dat, sentence, word, result: j.result });
}
function practiceEvent(e) {
  const p = practice;
  if (e.type === EV.Strike || e.type === EV.CounterGo) sound.swish();
  if (e.type === EV.Hit) { sound.hit((e.b & 15) === 15); if (e.who === 0) { p.lastHitAt = p.time; if (p.post) dummy.hit(); } }
  if (e.type === EV.Perfect || e.type === EV.Clash) sound.clash(1);
  if (e.type === EV.Stamp) sound.stamp();
  if (e.type === EV.StepSmall) sound.step();
  if (p.replay || p.summary) return;
  if (e.who === 0 && e.type === EV.Strike) {
    p.lastStrikeAt = p.time;
    if (p.drill === "suburi") finishRep({ flags: 31, dat: true, sentence: "Đủ năm điều kiện, giữ y như vậy", word: "suburi", result: RESULT.Whiff });
    return;
  }
  if (p.drill === "bophap" && e.who === 0) {
    const task = FOOT_TASKS[p.taskI];
    let ok = false;
    if (p.taskI === 4) {
      if (e.type === EV.Dodge && e.a === MOVE.Back) { p.taskStage = p.time; practiceSay("Lùi rồi, W ngay"); return; }
      ok = p.taskStage != null && p.time - p.taskStage <= 0.7 &&
        ((e.type === EV.StepSmall && p.held.has("KeyW")) || (e.type === EV.Dodge && e.a === MOVE.Fwd));
      if (ok) p.taskStage = null;
    } else ok = task.ok(e, p);
    if (ok) {
      p.done++; p.full++; p.taskCount++;
      if (p.taskCount >= 3) { p.taskCount = 0; p.taskI = Math.min(4, p.taskI + 1); }
      if (p.done >= p.target) { p.summary = true; releaseAll(); if (document.pointerLockElement) document.exitPointerLock(); }
      practiceSay(p.summary ? "Xong bộ pháp" : `Được, ${task.name.toLowerCase()}`);
      paintPractice();
    } else if (e.type === EV.Dodge || e.type === EV.StepSmall) practiceSay(`Việc này là ${task.name.toLowerCase()}`);
    return;
  }
  if (p.drill === "do" && e.who === 0) {
    if (e.type === EV.Clash || e.type === EV.Perfect)
      finishRep({ flags: 31, dat: true, sentence: "Đủ năm điều kiện, giữ y như vậy", word: "đỡ được", result: RESULT.Blocked });
    else if (e.type === EV.GuardMiss)
      finishRep({ flags: 0, dat: false, sentence: e.a === 1 ? "Đỡ muộn, kéo theo hướng đòn sớm hơn" : "Đỡ hụt, đợi kiếm họ tới gần hơn", word: "đỡ hụt", result: RESULT.Whiff });
    return;
  }
  if (e.type === EV.Judge && e.who === 0 && p.drill !== "do" && p.drill !== "bophap" && p.drill !== "suburi")
    practiceJudge(core.judge(0));
}
function practiceTick(dt, spd) {
  const p = practice;
  p.time += dt * spd;
  if (p.sentenceT > 0 && (p.sentenceT -= dt) <= 0) paintPractice();
  if (p.pending && p.time - p.pending.at > 3 && !p.summary) {
    const flags = p.pending.flags;
    p.pending = null;
    finishRep({ flags, dat: false, sentence: "Thiếu đòn men nối tiếp, đánh men ngay sau kote", word: "thiếu men", result: RESULT.Whiff });
  }
}
function cleanupPractice() {
  practice = null;
  dummy.group.visible = false; dummy.points.visible = false;
  figs[1].group.visible = figs[1].trail.visible = true;
  core.feed?.(0); core.record?.(0);
}
async function enterPractice(data = {}) {
  const tech = data.technique ? techniqueById(data.technique) : null;
  const drill = data.drill ?? null;
  const feeder = drill === "do" || (tech && (tech.counter >= 0 || tech.special === 1));
  const feed = !tech ? 0 : tech.counter >= 0
    ? { men: 1, kote: 2, dou: 4, tsuki: 6 }[tech.id.split("-")[0]] ?? 0
    : tech.special === 1 ? 1 : 0;
  practice = { entering: true, data, tech, drill, feeder, post: !feeder && drill !== "bophap",
    title: tech?.name ?? drillName(drill),
    target: drill === "suburi" ? 100 : drill === "bophap" ? 15 : (ui.data.practice.reps || Infinity),
    done: 0, full: 0, recent: [], sentence: "", sub: "", sentenceT: 0, summary: false, replay: null,
    pending: null, errors: {}, time: 0, taskI: 0, taskCount: 0, taskStage: null, held: new Set(),
    lastHitAt: -9, lastStrikeAt: -9 };
  uiMatch = null;
  opt.rank = opt.rank2 = ui.rank.index;
  walker.group.visible = walker.trail.visible = false;
  await courts.use(quality.level.plain ? PLAIN.id : (data.court ?? ui.data.settings.court ?? "san1"));
  if (!practice) return;
  start(feeder ? "do" : "danh");
  practice.entering = false;
  core.feed(feed); core.record(1);
  if (tech?.special === 4) core.gap(1.2); // hiki bắt đầu ở cự ly 1,2 m
  figs[1].group.visible = figs[1].trail.visible = feeder;
  dummy.group.visible = practice.post;
  paintPractice();
}
// Thư viện kĩ thuật màn 17: hai người mẫu diễn demo của lõi, chậm 0,25x, lặp.
function startDemo() {
  if (!library) return;
  if (library.demo >= 0) { library.length = core.demo(library.demo); library.t = 0; }
  else { core.start(2, 0, 0, 1, 0); library.length = 0; library.t = 0; }
  core.camera(opt.side, 1.15, 0, opt.fovFirst);
  while (core.event()) { /* xả sự kiện demo */ }
}
async function enterLibrary(data = {}) {
  running = false; paused = true; walker.group.visible = walker.trail.visible = false;
  for (const f of figs) { f.group.visible = f.trail.visible = true; f.hist.length = 0; }
  dummy.group.visible = false;
  library = { id: null, demo: -1, t: 0, length: 0, yaw: 0.65, pitch: 0.3, dist: 5.4 };
  await courts.use(quality.level.plain ? PLAIN.id : (ui.data.settings.court || "san1"));
  if (library && library.id && library.demo === -1 && !library.length) startDemo();
}
function librarySelect(tech) {
  if (!library || library.id === tech.id) return;
  library.id = tech.id;
  library.demo = tech.demo ? core.demos().indexOf(tech.demo) : -1;
  startDemo();
}
function libraryTick(dt) {
  if (!library || library.demo < 0) return;
  library.t += dt * 0.25;
  if (library.length && library.t >= library.length) startDemo();
  while (core.event()) { /* xả sự kiện demo */ }
}
function libraryScrub(dir) {
  if (!library || library.demo < 0) return;
  library.t = Math.max(0, Math.min(library.length, library.t + dir / 60));
  core.demo(library.demo);
  for (let rem = library.t; rem > 0; rem -= 0.1) core.step(Math.min(0.1, rem));
  while (core.event()) { /* xả sự kiện demo */ }
}
function libraryCamera(dt) {
  const s = core.state();
  const mx = (s.f[0].x + s.f[1].x) / 2, mz = (s.f[0].z + s.f[1].z) / 2;
  const { yaw, pitch, dist } = library ?? { yaw: 0.65, pitch: 0.3, dist: 5.4 };
  camera.position.set(mx + dist * Math.sin(yaw) * Math.cos(pitch), 1.1 + dist * Math.sin(pitch), mz + dist * Math.cos(yaw) * Math.cos(pitch));
  camera.fov = 50; camera.updateProjectionMatrix();
  camera.lookAt(mx, 1.0, mz);
}
function roomCamera(dt) {
  const id = ui.screen;
  if (id === "17") return libraryCamera(dt);
  if (id === "16") { // bàn gỗ của dojo, nhìn xuống quyển sổ
    camera.position.set(0, 2.3, 2.9); camera.fov = 50; camera.updateProjectionMatrix();
    camera.lookAt(0, 0, -1.2);
    return;
  }
  const may = courts.stage?.info?.may?.[0];
  if (may) {
    camera.position.fromArray(may.vi_tri); camera.fov = may.goc;
    camera.updateProjectionMatrix(); camera.lookAt(...may.nhin);
  } else {
    camera.position.set(2, 1.9, 3.4); camera.fov = 58;
    camera.updateProjectionMatrix(); camera.lookAt(-0.35, 1.05, -2.6);
  }
}

// ---------- Vòng vẽ
let lastT = performance.now(), told = 0;
function frame(t) {
  requestAnimationFrame(frame);
  const took = (t - lastT) / 1000, dt = Math.min(0.1, took);
  lastT = t;
  const real = (t - told) / 1000;
  if (!courts.loading && document.visibilityState === "visible") quality.tick(took);
  if (real > 0.5) {
    told = t;
    for (const e of document.querySelectorAll(".quality-now")) e.textContent = quality.label();
    $("#fps").hidden = !(opt.fps && running); $("#fps").textContent = Math.round(quality.fps);
  }
  advance(dt, true);
}
function advance(dt, draw) {
  if (courts.loading) return; // đang mở sân thì mọi thứ đứng yên
  if (newUI && ui && ui.screen !== "tran") ui.step(dt);
  if (uiMatch && running && !paused && core.state().f[me].act === ACT.Seme) uiMatch.style.semeSeconds += dt;
  const spd = running && mode === "dongtac" ? moves.speed()
    : practice && running ? ui.data.practice.speed
    : ui?.screen === "17" ? 0.25
    : params.has("cham") ? +params.get("cham") : 1;
  if (practice?.replay && running && !paused) stepReplay(dt);
  else if (!paused || !running) {
    if (after.reel.on) after.reel.step(dt); else if (after.review.on) { /* màn xem lại tự cầm thời gian */ } else if (freeze > 0) freeze -= dt; else core.step(dt * spd);
  }
  if (practice && running && !paused) practiceTick(dt, spd);
  for (let e; (e = core.event());) if (running) onEvent(e);
  if (!running && core.state().phase === PHASE.Over && (!newUI || ui?.screen === "01")) core.start(3, opt.rank, opt.rank2, (Math.random() * 1e9) | 0, 0);
  if (running && !paused) after.step(dt);
  const s = core.state(), pose = core.pose();
  camera.position.fromArray(s.cam); courts.hold(camera.position);
  camera.fov = s.fov * (camera.aspect < 1.2 ? 1.25 : 1);
  camera.updateProjectionMatrix();
  camera.lookAt(...s.look);
  figs.forEach((f, i) => f.update(pose, i, s.f[i].act === ACT.Strike && s.f[i].actT > s.f[i].contact * 0.62, opt.first && i === me && running && !after.reel.on && !after.review.on, camera.position));
  if (newUI && ui && (ui.screen === "03" || ui.screen === "04")) lobbyCamera(dt);
  if (newUI && ui && ["14", "16", "17", "18", "19", "20", "21"].includes(ui.screen)) roomCamera(dt);
  if (after.show?.frame) after.show.frame(camera);
  if (practice) dummyFrame(dt, s);
  courts.follow(s.f[0], s.f[1]);
  const show = running && mode === "dongtac";
  if (running && !show && !after.reel.on && !after.review.on) drawHud(s, dt);
  document.body.classList.toggle("show", show);
  document.body.classList.toggle("play", running);
  document.body.classList.toggle("locked", playing() && !watching() && !hud.over);
  if (draw) look.render(dt, (pane) => { if (show) moves.draw(s, dt, pane); else renderer.render(scene, camera); });
  if (show && !paused) moves.tick();
}

// ---------- Giao diện mới nối với trận và cảnh
const freshStyle = () => ({ strikes: { men: 0, kote: 0, dou: 0, tsuki: 0, hiki: 0 }, ippon: { men: 0, kote: 0, dou: 0, tsuki: 0, hiki: 0 },
  guardTries: 0, guardOk: 0, guardPerfect: 0, semeSeconds: 0, semeCount: 0, lack: { blade: 0, hasuji: 0, kikentai: 0, zanshin: 0 } });
function countStyle(e) {
  const st = uiMatch.style, lineKey = ["", "men", "kote", "kote", "dou", "dou", "tsuki"][e.a];
  if (e.type === EV.SemeOn) st.semeCount++;
  if (e.type === EV.Strike && lineKey) st.strikes[lineKey]++;
  if (e.type === EV.Ippon && lineKey) st.ippon[lineKey]++;
  if (e.type === EV.GuardUp) st.guardTries++;
  if (e.type === EV.Clash) st.guardOk++;
  if (e.type === EV.Perfect) st.guardPerfect++;
  if (e.type === EV.Judge) {
    const j = core.judge(me);
    if (j.result === RESULT.Landed) {
      if (!(j.flags & FLAG.Blade)) st.lack.blade++;
      if (!(j.flags & FLAG.Hasuji)) st.lack.hasuji++;
      if (!(j.flags & FLAG.KiKenTai)) st.lack.kikentai++;
      if (!(j.flags & FLAG.Zanshin)) st.lack.zanshin++;
    }
  }
}
// Ghi trận đúng một lần ngay khi kết thúc, trước tua lại.
function recordMatch(winner, abandoned = false) {
  if (!newUI || !ui || !uiMatch || uiMatch.recorded || uiMatch.mode === "xem") return;
  uiMatch.recorded = true;
  const s = core.state(), d = ui.data;
  const score = [s.f[0].ippon, s.f[1].ippon];
  const won = abandoned ? false : score[0] > score[1] ? true : score[0] < score[1] ? false : null;
  const mine = rankOf(d.points.total).index;
  const delta = uiMatch.mode === "hang"
    ? singlePoints({ won, shutout: won === true && score[1] === 0, mine, opp: uiMatch.rank }) : 0;
  const strikes = core.reel().map(({ i, from, ready, began, to, ...rest }) => rest);
  d.matches.unshift({ at: new Date().toISOString(), mode: uiMatch.mode,
    opp: { name: uiMatch.opponent?.name ?? "Đối thủ", rank: uiMatch.rank },
    score, seconds: Math.round(uiMatch.minutes * 60 - Math.max(0, s.clock)), delta, court: uiMatch.court, strikes });
  d.matches = d.matches.slice(0, 50);
  if (won === true) { d.single.wins++; d.streak.current++; }
  else if (won === false) { d.single.losses++; d.streak.current = 0; }
  else d.single.draws++;
  d.streak.best = Math.max(d.streak.best, d.streak.current);
  if (uiMatch.mode === "hang") {
    d.points.total = Math.max(0, d.points.total + delta);
    d.points.single += delta;
    d.records.ippon += score[0];
    if (won === true && score[1] === 0) d.records.shutouts++;
  }
  const st = uiMatch.style;
  for (const k of Object.keys(d.style.strikes)) d.style.strikes[k] += st.strikes[k];
  for (const k of Object.keys(d.style.ippon)) d.style.ippon[k] += st.ippon[k];
  for (const k of ["guardTries", "guardOk", "guardPerfect", "semeCount"]) d.style[k] += st[k];
  d.style.semeSeconds += Math.round(st.semeSeconds);
  for (const k of Object.keys(d.style.lack)) d.style.lack[k] += st.lack[k];
  ui.persist();
  uiMatch.delta = delta;
}
function lobbyCamera(dt) {
  const l = ui.lobbyState;
  walker.group.visible = true;
  walker.update(ui.walkerJoints(), 0, false, false);
  const back = 2.7, right = 0.62;
  const sin = Math.sin(l.camYaw), cos = Math.cos(l.camYaw);
  // Sau lưng người chơi, lệch phải để người đứng chệch trái; không chui qua tường.
  camera.position.set(
    Math.max(-6.9, Math.min(6.9, l.x + sin * back + cos * right)),
    1.75,
    Math.max(-6.9, Math.min(6.9, l.z + cos * back - sin * right)));
  camera.fov = 50;
  camera.updateProjectionMatrix();
  camera.lookAt(l.x - sin * 2, 1.35 + Math.tan(l.camPitch) * 2, l.z - cos * 2);
  const project = (x, y, z) => {
    const v = new THREE.Vector3(x, y, z).project(camera);
    return { x: Math.max(70, Math.min(innerWidth - 190, (v.x * 0.5 + 0.5) * innerWidth)),
             y: Math.max(70, Math.min(innerHeight - 90, (-v.y * 0.5 + 0.5) * innerHeight)) };
  };
  if (ui.screen === "04") ui.paintDoors(project);
  if (ui.screen === "03") ui.paintNear(project);
}
canvas.addEventListener("mousedown", (e) => {
  if (newUI && ui && (ui.screen === "03" || ui.screen === "04") && !manual) lock();
});
addEventListener("mousemove", (e) => {
  if (newUI && ui && (ui.screen === "03" || ui.screen === "04") && document.pointerLockElement) {
    ui.lobbyState.camYaw -= e.movementX / innerHeight * 1.6;
    ui.lobbyState.camPitch = Math.max(-20 * Math.PI / 180, Math.min(25 * Math.PI / 180, ui.lobbyState.camPitch + e.movementY / innerHeight));
  }
});
const b64 = (bytes) => { let s = ""; for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode(...bytes.subarray(i, i + 8192)); return btoa(s); };
const unb64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
// Bấm L ở màn 12: gói đòn vào bản lưu. Trả true nếu đã lưu, chuỗi là lời báo.
function saveMove(m) {
  if (!ui) return "Chưa lưu được";
  const moves = ui.data.moves ?? (ui.data.moves = []);
  if (moves.length >= 60) return "Nhật ký đã đủ 60 đòn, xóa bớt rồi lưu";
  const pack = core.reelExport(m.i);
  if (!pack) return "Chưa lưu được đòn này";
  const { i, ...rest } = m;
  const entry = { id: `don-${Date.now()}-${moves.length}`, at: new Date().toISOString(),
    title: core.strokeName(m.line, m.technique, m.special, m.side, m.against ?? 0),
    rank: uiMatch?.rank ?? opt.rank, opp: uiMatch?.opponent?.name ?? "Đối thủ",
    ...rest, wasm: wasmHash(bytes), data: b64(pack) };
  moves.unshift(entry);
  try { localStorage.setItem("kendo-nhat-ky", JSON.stringify(ui.data)); }
  catch { moves.shift(); return "Máy hết chỗ lưu"; }
  return true;
}
function openDon(id) {
  const entry = (ui.data.moves ?? []).find((x) => x.id === id);
  if (!entry) { ui.go("16"); return; }
  running = false; paused = true; after.reset();
  const { data, wasm, ...rest } = entry;
  const old = wasm !== wasmHash(bytes);
  let list = null, note = "";
  if (old) { list = [{ ...rest, i: 0 }]; note = "Đòn này lưu từ bản cũ của trận đấu nên không tua lại được."; }
  else if (core.reelImport(unb64(data))) list = core.reel();
  else { list = [{ ...rest, i: 0 }]; note = "Đòn này lưu từ bản cũ của trận đấu nên không tua lại được."; }
  after.review.open({ title: entry.title, sub: `Đối thủ ${entry.opp ?? ""}.`, seconds: opt.minutes * 60,
    who: ["Bạn", "Đối thủ"], list, don: true, note,
    actions: { quit: () => { after.reset(); ui.go("16"); }, again: () => {} } });
  ui.screen = "don";
  for (const sec of Object.values(ui.sections)) sec.hidden = true;
}
const courtScreen0 = courts.screen;
const uiCtx = {
  core, courts, quality, look, setLook, kiem: manual,
  cameraSide: () => opt.side,
  first: () => opt.first, setFirst,
  fovFirst: () => opt.fovFirst,
  setFovFirst: (v) => { opt.fovFirst = Math.min(90, Math.max(65, v)); saveOpt(); syncGoc(); applyCam(); },
  flipCamera: () => { opt.side = -opt.side; saveOpt(); applyCam(); },
  backgroundDemo() {
    running = false; paused = true; walker.group.visible = walker.trail.visible = false;
    for (const f of figs) f.group.visible = f.trail.visible = true;
    core.start(3, 7, 8, manual ? +(params.get("hat") ?? 46) : 11, 0);
    core.camera(opt.side, 1.15, 0, opt.fovFirst);
    for (const f of figs) f.hist.length = 0;
  },
  backgroundCourt(id) {
    running = false; paused = true; walker.group.visible = walker.trail.visible = false;
    for (const f of figs) f.group.visible = f.trail.visible = true;
    core.start(2, 0, 0, 1, 0);
    core.camera(opt.side, 1.15, 0, opt.fovFirst);
    for (const f of figs) f.hist.length = 0;
    courts.use(quality.level.plain ? PLAIN.id : id);
  },
  enterLobby() {
    running = false; paused = true;
    for (const f of figs) f.group.visible = f.trail.visible = true;
    core.start(2, 0, 0, 1, 0);
    for (const f of figs) f.hist.length = 0;
    courts.use(quality.level.plain ? PLAIN.id : "sanh");
  },
  leaveLobby() { walker.group.visible = walker.trail.visible = false; if (document.pointerLockElement) document.exitPointerLock(); },
  lobbyFrame() {},
  pauseLobby() { ui.pauseFrom = "lobby"; ui.go("13"); },
  courtScreen(on) {
    courts.screen = on ? {
      show() {}, progress() {}, hide() {},
      fail(name) { courtScreen0.fail(name); },
    } : courtScreen0;
  },
  matchInfo() {
    const s = core.state();
    return { inMatch: running, mode: practice ? "tap" : uiMatch?.mode ?? null, score: [s.f[0].ippon, s.f[1].ippon], clock: s.clock };
  },
  resume, restart: () => { after.reset(); ui.go("tran", uiMatch); },
  abandon() {
    if (uiMatch?.mode === "hang") recordMatch(1, true);
    running = false; paused = true; after.reset(); releaseAll();
    ui.go("05");
  },
  async enterMatch(data) {
    const mode = data.mode ?? "hang";
    uiMatch = { mode, rank: data.rank ?? ui.vs.rank, rank2: data.rank2 ?? rankOf(ui.data.points.total).index,
      court: data.court ?? ui.vs.court, opponent: data.opponent ?? ui.vs.opponent,
      minutes: data.minutes ?? ui.vs.minutes, recorded: false, style: freshStyle() };
    opt.rank = uiMatch.rank; opt.rank2 = uiMatch.rank2; opt.minutes = uiMatch.minutes; opt.court = uiMatch.court;
    walker.group.visible = walker.trail.visible = false;
    await courts.use(quality.level.plain ? PLAIN.id : uiMatch.court);
    start(mode === "xem" ? "xem" : "dau");
  },
  openDon(id) { openDon(id); },
  enterRoom(id) {
    running = false; paused = true; walker.group.visible = walker.trail.visible = false;
    for (const f of figs) f.group.visible = f.trail.visible = false;
    dummy.group.visible = false;
    core.start(2, 0, 0, 1, 0);
    core.camera(opt.side, 1.15, 0, opt.fovFirst);
    for (const f of figs) f.hist.length = 0;
    courts.use(quality.level.plain ? PLAIN.id : id);
  },
  enterPractice(data) { enterPractice(data); },
  enterLibrary(data) { enterLibrary(data); },
  librarySelect(tech) { librarySelect(tech); },
  libraryScrub(dir) { libraryScrub(dir); },
  libraryTick(dt) { libraryTick(dt); },
  exitPractice() {
    if (!practice) return;
    cleanupPractice();
    running = false; paused = true; releaseAll();
    if (document.pointerLockElement) document.exitPointerLock();
  },
  abandonPractice() { ui.go("14"); },
  practiceInfo() { return practice ? `${practice.title}, lượt ${practice.done}, đạt ${practice.full}` : ""; },
};

// Nền của màn hình chính là một trận hai máy đấu thật.
core.start(3, 7, 8, 11, 0);
core.camera(opt.side, 1.15, 0, opt.fovFirst);
resize(); courts.tune(quality.level.shadow, quality.level.every);
look.tune(quality.level);
await setLook(LOOKS.some((q) => q.id === params.get("kieu")) ? params.get("kieu") : opt.look);
await pickCourt();
if (newUI) {
  ui = new UI(uiCtx);
  ui.go(params.get("man") ?? "01");
} else $("#menu").hidden = false;
if (manual) advance(0.02, true); else requestAnimationFrame(frame);
$("#device-note").hidden = !(navigator.maxTouchPoints > 0 && !matchMedia("(any-pointer:fine)").matches);
if (params.has("che-do") && MODES[params.get("che-do")]) start(params.get("che-do"));
window.kendo = { core, courts, camera, scene, ui, start, advance, moves, after, celebration, quality, look, setLook, fps: () => Math.round(quality.fps) };
