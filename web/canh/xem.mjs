// Chụp cảnh bằng Chrome thật: node canh/xem.mjs san1 [thư mục ra]   (chạy trong web/, sau npm ci)
// Sân: góc máy trận, toàn cảnh, sau lưng bên trắng. Phòng: các góc ghi trong tệp json. Hai cột xám cao 1,7 m để đo tỉ lệ.
import { createServer } from "node:http";
import { mkdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import puppeteer from "puppeteer-core";
const ten = process.argv[2], ra = process.argv[3] ?? "anh/canh", web = fileURLToPath(new URL("../", import.meta.url)), goc = join(web, "../canh");
mkdirSync(ra, { recursive: true });
const js = (await build({ stdin: { resolveDir: web, contents: `
import * as THREE from "three"; import { napCanh } from "./canh/nap-canh.js";
const r = new THREE.WebGLRenderer({ canvas: document.querySelector("canvas"), antialias: true, preserveDrawingBuffer: true });
r.setSize(innerWidth, innerHeight, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
const s = new THREE.Scene(), c = await napCanh(s, r, "canh", ${JSON.stringify(ten)}), cam = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.05, 200);
if (c.info.san) for (const z of [1.4, -1.4]) { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 1.3, 8, 20), new THREE.MeshStandardMaterial({ color: 0x8a8a8a, roughness: 0.7 })); m.position.set(0, 0.85, z); m.castShadow = m.receiveShadow = true; s.add(m); }
window.goc = c.info.may ?? [{ vi_tri: [1.908, 2.522, 2.67], nhin: [0, 1.18, -0.28], goc: 58 }, { vi_tri: [-6.8, 2.2, 6.6], nhin: [2.6, 1.4, -2.2], goc: 54 }, { vi_tri: [-1.908, 2.522, -2.67], nhin: [0, 1.18, 0.28], goc: 58 }];
window.ve = (i) => { const g = window.goc[i]; cam.position.fromArray(g.vi_tri); cam.fov = g.goc; cam.updateProjectionMatrix(); cam.lookAt(...g.nhin); r.render(s, cam); return { luot: r.info.render.calls, tam_giac_ca_bong: r.info.render.triangles }; };
window.xong = 1;` }, bundle: true, write: false, format: "esm", target: "es2022" })).outputFiles[0].text;
const sv = createServer((q, p) => {
  const f = q.url.split("?")[0];
  if (f === "/") { p.writeHead(200, { "content-type": "text/html" }); return p.end('<!doctype html><style>*{margin:0}canvas{width:100vw;height:100vh;display:block}</style><canvas></canvas><script type=module src=/a.js></script>'); }
  if (f === "/a.js") { p.writeHead(200, { "content-type": "text/javascript" }); return p.end(js); }
  try { const b = readFileSync(join(goc, f.replace("/canh/", ""))); p.writeHead(200, { "content-type": extname(f) === ".json" ? "application/json" : "application/octet-stream" }); p.end(b); } catch { p.writeHead(404); p.end(); }
}).listen(8137);
const br = await puppeteer.launch({ executablePath: process.env.CHROME ?? "/usr/bin/google-chrome", headless: process.env.CHROME_VO ? "shell" : true, protocolTimeout: 240000, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"], defaultViewport: { width: 1280, height: 720 } });
const pg = await br.newPage(); let loi = 0;
pg.on("pageerror", (e) => { loi++; console.log("LỖI", e.message); }); pg.on("console", (m) => { if (m.type() === "error" && !/favicon/.test(m.text() + m.location().url)) { loi++; console.log("LỖI", m.text().slice(0, 500)); } });
await pg.goto("http://localhost:8137/"); await pg.waitForFunction("window.xong", { timeout: 180000 });
const n = await pg.evaluate("window.goc.length");
for (let i = 0; i < n; i++) { console.log(`${ten}-${i + 1}.png`, JSON.stringify(await pg.evaluate((k) => window.ve(k), i))); await pg.screenshot({ path: join(ra, `${ten}-${i + 1}.png`) }); }
await br.close(); sv.close(); process.exit(loi ? 1 : 0);
