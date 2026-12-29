// Trang xem kho vật phẩm: chọn món, xoay người, xem động tác lấy từ lõi trận đấu.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { loadCore } from "../../web/src/core.js";
import { taiKho, LOAI } from "./nhan-vat.js";

const $ = (s) => document.querySelector(s), san = $("#san"), hoi = new URLSearchParams(location.search);
const TEN = { shinai: "Shinai", men: "Men", do: "Dou", kote: "Kote", tare: "Tare", zekken: "Zekken", keikogi: "Áo keikogi", hakama: "Hakama", tenugui: "Khăn tenugui" };
const r = new THREE.WebGLRenderer({ antialias: true });
r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.1; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
san.prepend(r.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x3a3d42);
scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.55;
const den = (x, y, z, c, i) => { const l = new THREE.DirectionalLight(c, i); l.position.set(x, y, z); scene.add(l); return l; };
const nang = den(-2, 3.4, -2.2, 0xfff1dd, 3.2); den(2.6, 1.8, 2.2, 0xbfd4ff, 1.6);
nang.castShadow = true; nang.shadow.mapSize.set(2048, 2048); Object.assign(nang.shadow.camera, { left: -1.6, right: 1.6, top: 1.6, bottom: -1.6, near: 0.5, far: 9 }); nang.shadow.normalBias = 0.012; nang.shadow.radius = 4;
const sanNha = new THREE.Mesh(new THREE.CircleGeometry(3, 64), new THREE.MeshStandardMaterial({ color: 0x4a4037, roughness: 0.75 })); sanNha.rotation.x = -Math.PI / 2; sanNha.receiveShadow = true; scene.add(sanNha);
const cam = new THREE.PerspectiveCamera(32, 1, 0.05, 40), xoay = new OrbitControls(cam, r.domElement);
xoay.enableDamping = true; xoay.minDistance = 0.4; xoay.maxDistance = 6; xoay.maxPolarAngle = 1.65;
const co = () => { const w = san.clientWidth, h = san.clientHeight; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }; addEventListener("resize", co); co();

const [kho, loi] = await Promise.all([taiKho({ THREE, GLTFLoader, MeshoptDecoder, goc: "./" }), fetch("../choi/kendo.wasm").then((x) => x.arrayBuffer()).then(loadCore)]);
const nhom = new THREE.Group(); scene.add(nhom);
const ks = { nam: new kho.KiemSi(nhom, { nguoi: "nam" }), nu: new kho.KiemSi(nhom, { nguoi: "nu" }) };
let ai = "nam", dt = 0, dai = loi.demo(0), chay = true, nhanh = 0.5;
const dien = () => { ks.nam.group.visible = ai === "nam"; ks.nu.group.visible = ai === "nu"; };
const chonNguoi = (a) => { ai = a; dien(); buoc(0); veDk(); };
const chonDt = (i) => { dt = i; dai = loi.demo(i); };
const chonMon = (l, id) => { for (const k of Object.values(ks)) k.mac(l, id); dien(); veDs(); if (id) veTt(kho.mon[id]); };
const nut = (chu, bam, nhan) => { const b = document.createElement("button"); b.textContent = chu; b.onclick = bam; if (nhan !== undefined) b.setAttribute("aria-pressed", nhan); return b; };
function veDs() {
  const o = $("#ds"); o.replaceChildren();
  for (const l of LOAI) {
    const h = document.createElement("h2"); h.textContent = TEN[l]; const g = document.createElement("div"); g.className = "luoi";
    for (const m of kho.du_lieu.mon.filter((x) => x.loai === l)) { const b = nut("", () => chonMon(l, m.id), ks.nam.do[l] === m.id); b.className = "mon"; b.title = m.ten; b.dataset.id = m.id; const i = new Image(); i.src = m.anh; i.alt = m.ten; i.loading = "lazy"; b.append(i); g.append(b); }
    const c = nut("Cởi ra", () => chonMon(l, null), !ks.nam.do[l]); c.className = "coi"; c.dataset.coi = l; g.append(c); o.append(h, g);
  }
}
function veTt(m) {
  const o = $("#tt"); o.replaceChildren(); const them = (t, chu, lop) => { const e = document.createElement(t); if (chu) e.textContent = chu; if (lop) e.className = lop; o.append(e); return e; };
  const i = them("img"); i.src = m.anh; i.alt = m.ten; them("h3", m.ten); them("p", m.ten_nhat, "nhat");
  if (m.chi_so) { const c = them("div", "", "cs"); for (const [t, v] of [["Tốc", m.chi_so.toc], ["Chính xác", m.chi_so.chinh_xac]]) { const s = document.createElement("span"), w = document.createElement("i"), b = document.createElement("b"), n = document.createElement("span"); s.textContent = t; n.textContent = v; b.style.width = v * 10 + "%"; w.append(b); c.append(s, w, n); } }
  for (const t of m.thong_tin) them("p", t);
  if (m.anh_that) { them("h2", "Đồ thật"); const a = them("img"); a.src = m.anh_that.tep; a.alt = "Ảnh chụp đồ thật"; them("small", `Ảnh: ${m.anh_that.tac_gia}, ${m.anh_that.giay_phep}, ${m.anh_that.nguon}`); }
  if (m.ghi_chu) them("small", m.ghi_chu); them("small", "Nguồn: " + m.nguon.join("; ") + ".");
}
function veDk() {
  const o = $("#dk"); o.replaceChildren(nut("Nam", () => chonNguoi("nam"), ai === "nam"), nut("Nữ", () => chonNguoi("nu"), ai === "nu"));
  const s = document.createElement("select"); s.ariaLabel = "Động tác"; loi.demos().forEach((d, i) => s.add(new Option(d.name, i, false, i === dt))); s.onchange = () => chonDt(+s.value);
  o.append(s, nut(chay ? "Dừng" : "Chạy", () => { chay = !chay; veDk(); }), nut("Gần mặt", () => nhin("mat")), nut("Toàn thân", () => nhin("than")));
}
function nhin(k) { const p = k === "mat" ? [[0, 1.52, 0], [-0.42, 1.56, -1.15]] : k === "lung" ? [[0, 0.95, 0], [1.4, 1.3, 3.5]] : [[0, 0.92, 0], [-1.75, 1.25, -3.4]]; xoay.target.set(...p[0]); cam.position.set(...p[1]); xoay.update(); }
function buoc(s) {
  if (s) { loi.step(s); if (loi.demoTime() >= dai) dai = loi.demo(dt); }
  const p = loi.pose(); ks[ai].update(p, 0); nhom.position.set(-p[0], 0, -p[2]);
}
veDs(); veDk(); veTt(kho.mon.men_6mm); dien(); nhin(hoi.get("nhin") ?? "than"); $("#cho").remove();
const ve = () => { xoay.update(); r.render(scene, cam); };
if (hoi.has("kiem")) { buoc(0); window.kho = { kho, ks, loi, chonNguoi, chonMon, chonDt, nhin, buoc, ve, cam, xoay }; ve(); } else {
  let t0 = performance.now(); r.setAnimationLoop((t) => { const s = Math.min((t - t0) / 1000, 0.05); t0 = t; buoc(chay ? s * nhanh : 0); ve(); });
}
