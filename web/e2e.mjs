// Chơi thử bằng Chrome thật: bấm phím, kéo chuột, xem HUD hiện đúng thứ, chụp ảnh từng pha.
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import puppeteer from "puppeteer-core";

const root = new URL("../choi/", import.meta.url).pathname, out = process.env.OUT ?? "anh";
mkdirSync(join(out, "clip"), { recursive: true });
const types = { ".html": "text/html", ".js": "text/javascript", ".wasm": "application/wasm" };
const server = createServer((q, r) => {
  const f = q.url.split("?")[0].replace(/\/$/, "/index.html").slice(1);
  try { const b = readFileSync(join(root, f)); r.writeHead(200, { "content-type": types[extname(f)] ?? "application/octet-stream" }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(8123);
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME ?? "/usr/bin/google-chrome", headless: true, protocolTimeout: 240000,
  args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--hide-scrollbars"],
  defaultViewport: { width: 1280, height: 720 },
});
const page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
await page.goto("http://localhost:8123/?kiem=1" + (process.env.CLIP ? `&hat=${process.env.HAT ?? 1}` : ""));
await page.waitForSelector("#menu:not([hidden])", { timeout: 120000 });

let clip = 0, filming = false;
const go = async (s, draw = false) => {
  const n = Math.round(s * 60);
  for (let done = 0; done < n;) {
    const k = filming ? Math.min(2, n - done) : n - done;
    await page.evaluate((c, d) => { for (let i = 0; i < c; i++) window.kendo.advance(1 / 60, d && i === c - 1); }, k, draw || filming);
    done += k;
    if (filming) await page.screenshot({ path: join(out, "clip", String(clip++).padStart(4, "0") + ".jpg"), type: "jpeg", quality: 82 });
  }
};
const shot = async (name) => { await page.evaluate(() => window.kendo.advance(0, true)); await page.screenshot({ path: join(out, name + ".png") }); };
const on = (id) => page.$eval(id, (e) => e.classList.contains("on"));
const st = () => page.evaluate(() => window.kendo.core.state());
let mx = 640, my = 360;
const drag = async (dx, dy, steps = 4) => { for (let i = 0; i < steps; i++) { mx += dx / steps; my += dy / steps; await page.mouse.move(mx, my); await go(1 / 60); } };
const begin = async (m) => { await page.evaluate((k) => window.kendo.start(k), m); mx = 640; my = 360; await page.mouse.move(mx, my); await go(1.3); };

const finish = async () => {
  writeFileSync(join(out, "loi.txt"), errors.join("\n"));
  assert.deepEqual(errors, [], "trang không được báo lỗi");
  await browser.close(); server.close();
  console.log("DAT chơi thử bằng Chrome");
  process.exit(0);
};
// Chỉ quay một đoạn hai máy đấu, chạy riêng để không bắt phần kiểm thử phải chờ
if (process.env.CLIP) {
  await page.select("#rank", "9"); await page.select("#rank2", "8");
  await begin("xem");
  filming = true; await go(+process.env.CLIP); filming = false;
  await finish();
}

await go(1.2, true);
await shot("01-man-hinh-chinh");

await begin("danh");
await shot("02-kamae");
assert.equal(await on("#ring"), false, "đứng thủ thế không hiện vòng");
await page.mouse.down(); await go(0.25);
await drag(12, -14);
assert.equal(await on("#ring"), true, "giữ chuột trái phải hiện vòng seme");
await shot("03-seme");
await page.keyboard.down("KeyW");
await drag(-12, -50);
assert.equal((await st()).f[0].act, 2, "kéo ra khỏi vòng là đánh");
assert.equal(await on("#ring"), false);
assert.equal(await on("#tick"), true, "hiện một vạch đúng hướng");
await go(0.30); await shot("04-men-gio-kiem");
await go(0.32); await shot("05-men-cham");
await go(0.35); await shot("06-men-zanshin");
await page.mouse.up(); await page.keyboard.up("KeyW");
await go(0.5); await shot("07-ippon");

for (const [name, dx, dy, t] of [["08-kote", -46, -46, 0.55], ["09-dou-trai", -62, 0, 0.67], ["10-dou-phai", 62, 0, 0.67], ["11-tsuki", 0, 62, 0.55]]) {
  await begin("danh");
  await page.mouse.down(); await go(0.15);
  await page.keyboard.down("KeyW"); await drag(dx, dy);
  await go(t - 0.03); await shot(name);
  await page.mouse.up(); await page.keyboard.up("KeyW");
}

// Đỡ hoàn hảo rồi phản đòn
await begin("do");
let s = await st();
for (let i = 0; i < 600 && !(s.f[1].act === 2 && s.f[1].contact - s.f[1].actT < 0.17); i++) { await go(1 / 60); s = await st(); }
const [gx, gy] = await page.evaluate((l) => window.kendo.core.drag(l), s.f[1].line);
await shot("12-mui-ten-bao-huong");
await page.mouse.down({ button: "right" });
await drag(gx * 40, -gy * 40, 1);
await shot("13-do");
for (let i = 0; i < 20 && (await st()).f[0].act !== 6; i++) await go(1 / 60);
assert.equal((await st()).f[0].act, 6, "đỡ đúng lúc phải mở phản đòn");
assert.equal(await on("#choice"), true, "hiện Q và E");
await shot("14-chon-phan-don");
await page.mouse.up({ button: "right" });
await page.keyboard.press("KeyE");
await go(0.36); await shot("15-phan-don");

// Hết thể lực: vòng tối, chuột phải khóa
await begin("danh");
await page.mouse.down(); await go(6.4);
assert.equal(await page.$eval("#ring", (e) => e.classList.contains("spent")), true);
assert.equal(await on("#locked"), true);
await shot("16-het-the-luc");
await page.mouse.up();
await page.keyboard.press("KeyV"); await go(0.8); await shot("17-goc-nhin-thu-nhat"); await page.keyboard.press("KeyV");

await begin("dau");
await page.setViewport({ width: 900, height: 700 }); await go(0.3); await shot("18-cua-so-nho");
await finish();
