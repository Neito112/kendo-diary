// Chấm việc trong docs/giao-viec/tran.md bằng Chrome thật: phím mờ cố định, không còn hình chuột, tên đòn, góc nhìn thứ nhất.
// Chạy: cd web && npm run build && npm run cham:tran. Người nhận việc không sửa tệp này. Ảnh ở web/anh/tran.
import { mkdirSync, readdirSync, readFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const root = fileURLToPath(new URL("../../", import.meta.url)), out = fileURLToPath(new URL("../anh/tran/", import.meta.url));
mkdirSync(out, { recursive: true });
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".wasm": "application/wasm", ".woff2": "font/woff2", ".json": "application/json" };
const server = createServer((q, r) => {
  const f = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html").slice(1);
  try { if (f.includes("..")) throw 0; const b = readFileSync(join(root, f)); r.writeHead(200, { "content-type": types[extname(f)] ?? "application/octet-stream" }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(8125);
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME ?? "/usr/bin/google-chrome", headless: true, protocolTimeout: 120000,
  args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--hide-scrollbars"],
  defaultViewport: { width: 1280, height: 720 },
});
let page, errors = [], ok = 0, bad = 0;
const must = (v, why) => { if (!v) throw new Error(why); };
const check = async (name, fn) => { let why = ""; try { await fn(); if (errors.length) why = "trang báo lỗi: " + errors[0]; } catch (e) { why = e.message.split("\n")[0].slice(0, 260); } errors = []; if (why) bad++; else ok++; console.log(`${why ? "HONG" : "DAT "} [tran] ${name}${why ? ": " + why : ""}`); };
const open = async (saved) => {
  await page?.close(); page = await browser.newPage();
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
  await page.evaluateOnNewDocument((v) => { if (!sessionStorage.dat) { sessionStorage.dat = 1; localStorage.clear(); if (v) localStorage.setItem("kendo-thu-opt", v); } }, saved ? JSON.stringify(saved) : "");
  await page.goto("http://localhost:8125/choi/?kiem=1&canh=dojo&hat=46");
  await page.waitForFunction(() => window.kendo && document.querySelector("#loading")?.hidden !== false, { timeout: 60000 });
  await go(0.2);
};
const go = (s) => page.evaluate((k) => { for (let i = 0; i < k; i++) window.kendo.advance(1 / 60, i === k - 1); }, Math.max(1, Math.round(s * 60)));
const st = () => page.evaluate(() => window.kendo.core.state());
const start = async (m) => { await page.evaluate((k) => window.kendo.start(k), m); mx = 640; my = 360; await page.mouse.move(mx, my); await go(1.3); };
let mx = 640, my = 360;
const drag = async (dx, dy, n = 4) => { for (let i = 0; i < n; i++) { mx += dx / n; my += dy / n; await page.mouse.move(mx, my); await go(1 / 60); } };
const pic = async (n) => { await page.evaluate(() => window.kendo.advance(0, true)); await page.screenshot({ path: join(out, n + ".png") }); };
// Độ mờ thật của từng phím, nhân cả các hộp bao ngoài
const keys = () => page.evaluate(() => Object.fromEntries([..."WASD"].map((k) => { let e = document.querySelector(`#keys [data-key=${k}]`), o = 1; if (!e || !e.getClientRects().length) return [k, 0]; for (; e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return [k, Math.round(o * 100) / 100]; })));
const dim = async (when, but = "") => { const k = await keys(); for (const c of "WASD") if (!but.includes(c)) must(k[c] >= 0.25 && k[c] <= 0.45, `${when}: phím ${c} phải mờ cố định 0,25 tới 0,45, đang ${k[c]}`); return k; };
const tick = () => page.$eval("#tick-name", (e) => (e.classList.contains("on") ? e.textContent : ""));
const src = readdirSync(join(root, "web/src"), { recursive: true }).filter((f) => /\.(js|html)$/.test(f)).map((f) => [f, readFileSync(join(root, "web/src", f), "utf8")]);
const none = (re, why) => { const hit = src.flatMap(([f, t]) => (t.match(re) ? [`${f}: ${t.match(re)[0]}`] : [])); must(!hit.length, `${why}: ${hit.join(", ")}`); };

await open();
await check("mã cũ vẽ chuột đã bỏ hẳn, không giấu sau tùy chọn", async () => {
  none(/mouseFrames|lockFrames|mouse-body|mouse-trail|drawTrail|MOUSE_PX|id="mouse"/, "còn sót");
  none(/\bLINGER\b|\bFADE\b/, "phím vẫn tự hiện rồi tự tắt");
});
await check("vào trận: bốn phím nằm bên trái, mờ cố định, không cần bấm", async () => {
  await start("danh"); const k = await dim("đứng yên"); must(new Set(Object.values(k)).size === 1, "bốn phím phải mờ như nhau");
  const x = await page.$eval("#keys", (e) => { const r = e.getBoundingClientRect(); return r.right / innerWidth; }); must(x < 0.3, "cụm phím phải ở góc trái");
  await pic("1-dung-yen"); await go(4); await dim("đứng yên bốn giây");
});
await check("phím đang bấm chỉ sáng nhẹ, nhả ra về mờ ngay, phím khác không đổi", async () => {
  await start("danh"); const idle = (await keys()).W;
  await page.keyboard.down("KeyW"); await go(0.12); const k = await dim("đang giữ W", "W"); must(k.W > idle + 0.15 && k.W <= 0.85, `W đang bấm phải sáng nhẹ, đang ${k.W}`); await pic("2-giu-W");
  await page.keyboard.up("KeyW"); await go(0.25); await dim("vừa nhả W");
  await page.keyboard.press("KeyS"); await go(0.05); await page.keyboard.press("KeyS"); await go(0.3); await dim("sau khi lùi sâu", "S");
});
await check("giữ chuột trái, đánh, có ippon: phím vẫn mờ y như cũ, góc phải không hiện gì", async () => {
  await start("danh");
  const right = () => page.evaluate(() => [...document.querySelectorAll("#hud *")].filter((e) => { const r = e.getBoundingClientRect(); if (!r.width || !r.height || (r.left + r.right) / 2 < innerWidth * 0.7 || (r.top + r.bottom) / 2 < innerHeight * 0.55) return false; for (let o = 1; e; e = e.parentElement) { o *= +getComputedStyle(e).opacity; if (o < 0.05) return false; } return true; }).map((e) => e.id || e.className || e.tagName));
  await page.mouse.down(); await go(0.3); await dim("đang seme"); must(!(await right()).length, `góc phải dưới còn ${await right()}`); await pic("3-seme");
  await page.keyboard.down("KeyW"); await drag(0, -62); await dim("đang đánh men", "W"); must(!(await right()).length, `lúc đánh góc phải dưới còn ${await right()}`); await pic("4-danh");
  await go(0.6); await page.mouse.up(); await page.keyboard.up("KeyW"); await go(1); await dim("có ippon");
});
await check("cạn sức: vòng seme và một dòng chữ báo khóa đỡ, không có hình chuột", async () => {
  await start("danh"); await page.mouse.down(); await go(6.4); await page.mouse.down({ button: "right" }); await go(0.1);
  const l = await page.$eval("#locked", (e) => ({ on: e.classList.contains("on"), text: e.textContent.trim(), pic: !!e.querySelector("canvas,img,svg") }));
  must(l.on, "phải báo đang khóa"); must(!l.pic, "còn hình trong ô báo khóa"); must(/chưa đỡ được/.test(l.text), `chữ báo khóa phải có "chưa đỡ được", đang là "${l.text}"`);
  await pic("5-can-suc"); await page.mouse.up({ button: "right" }); await page.mouse.up();
});
await check("đỡ hoàn hảo: hiện Q và E, bốn phím vẫn còn", async () => {
  await start("do"); let s = await st();
  for (let i = 0; i < 600 && !(s.f[1].act === 2 && s.f[1].contact - s.f[1].actT < 0.17); i++) { await go(1 / 60); s = await st(); }
  const [gx, gy] = await page.evaluate((l) => window.kendo.core.drag(l), s.f[1].line);
  await page.mouse.down({ button: "right" }); await drag(gx * 40, -gy * 40, 1); must((await tick()).startsWith("Đỡ "), "phải hiện tên thế đỡ");
  for (let i = 0; i < 20 && (await st()).f[0].act !== 6; i++) await go(1 / 60);
  must(await page.$eval("#choice", (e) => e.classList.contains("on") && !!e.querySelector("#cap-q canvas") && !!e.querySelector("#cap-e canvas")), "phải hiện phím Q và E");
  await dim("đang chọn phản đòn"); await pic("6-chon-phan-don"); await page.mouse.up({ button: "right" });
});
await check("tên hiện lúc kéo trùng với tên lúc chấm", async () => {
  for (const [dx, dy, want] of [[0, -62, "Men"], [-46, -46, "Kote"], [-62, 0, "Dou"], [62, 0, "Gyaku-dou"], [0, 62, "Tsuki"]]) {
    await start("danh"); await page.mouse.down(); await go(0.2); await drag(dx, dy); const t = await tick(); must(t === want, `kéo ra ${want} mà ghi "${t}"`);
    const line = (await st()).f[0].line, name = await page.evaluate((l) => window.kendo.core.strokeName(l, 0, 0, 0, 0), line); must(name === want, `core.strokeName ra "${name}", cần "${want}"`); await page.mouse.up();
  }
  none(/"Migi-men"|"Debana"|"Hikibana"|Dou trái|Dou phải|bên kia/, "tên đòn phải lấy từ lõi, không ghép trong JavaScript");
});
const place = async () => { const s = await st(), [a, b] = s.f, dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), cx = s.cam[0] - a.x, cz = s.cam[2] - a.z; return { side: (cx * -dz + cz * dx) / d, back: -(cx * dx + cz * dz) / d, high: s.cam[1], fov: s.fov }; };
await check("người chơi cũ mở lại: máy vẫn sang bên trái mới, các lựa chọn khác giữ nguyên", async () => {
  await open({ rank: 7, side: 1, zoom: 1, first: false, court: "san2", look: "anime" }); await start("danh"); await go(0.6);
  const p = await place(); must(p.side < -1.4, `máy phải ở bên trái người chơi, đang lệch ${p.side.toFixed(2)} m`);
  must(await page.$eval("#rank", (e) => e.value) === "7", "mất lựa chọn hạng đã lưu");
  await page.keyboard.press("KeyC"); await go(1.2); must((await place()).side > 1.4, "C phải đổi sang bên phải");
  await page.reload(); await page.waitForFunction(() => window.kendo && document.querySelector("#loading")?.hidden !== false); await go(0.2); await start("danh"); await go(0.6); must((await place()).side > 1.4, "đã tự bấm C sang phải thì lần sau vẫn ở bên phải");
});
await check("góc nhìn thứ nhất: chọn ở menu, ở lúc tạm dừng, hoặc bấm V", async () => {
  await open(); const opts = await page.$$eval("#menu select.goc option", (e) => e.map((o) => o.value)); must(opts.join() === "vai,mat", `menu cần select.goc có vai, mat; đang ${opts}`);
  must(await page.$("#pause select.goc"), "bảng tạm dừng cần select.goc");
  await page.select("#menu select.goc", "mat"); await start("danh"); await go(0.3);
  let p = await place(); must(Math.hypot(p.side, p.back) < 0.35 && p.high > 1.5 && p.high < 1.8, `mắt phải ở đầu người chơi, đang cách ${Math.hypot(p.side, p.back).toFixed(2)} m, cao ${p.high.toFixed(2)}`); must(Math.abs(p.fov - 75) < 0.5, `góc mở mặc định 75, đang ${p.fov}`);
  await pic("7-thu-nhat"); await page.mouse.down(); await go(0.3); await page.keyboard.down("KeyW"); await drag(-46, -46); await go(0.45); await pic("8-thu-nhat-kote"); await page.mouse.up(); await page.keyboard.up("KeyW");
  for (const l of ["that", "anime"]) { // lúc giơ kiếm hai tay đi sát mắt: không được choán màn hình
    await start("danh"); await page.evaluate((x) => window.kendo.setLook(x), l); await page.mouse.down(); await go(0.3); await page.keyboard.down("KeyW"); await drag(0, -62);
    for (let i = 0; i < 6; i++) { await go(0.08); await pic(`7b-gio-${l}-${i}`); } await page.mouse.up(); await page.keyboard.up("KeyW");
  }
  await page.evaluate(() => window.kendo.setLook("that")); await start("danh"); await go(0.3);
  await page.keyboard.press("KeyV"); await go(0.8); p = await place(); must(p.side < -1.4, "V phải trả về sau vai"); must(await page.$eval("#pause select.goc", (e) => e.value) === "vai", "ô chọn phải đổi theo phím V");
});
await check("góc mở của góc nhìn thứ nhất chỉnh được từ 65 tới 90", async () => {
  await page.$eval("#menu input.goc-mo", (e) => { if (+e.min !== 65 || +e.max !== 90) throw new Error("cần min 65, max 90"); e.value = 90; e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); });
  await page.select("#menu select.goc", "mat"); await start("danh"); await go(0.3); must(Math.abs((await place()).fov - 90) < 0.5, `chỉnh 90 mà góc mở vẫn ${(await place()).fov}`);
});
await check("sau vai: chụp đối chiếu", async () => { await open(); await start("danh"); await go(0.6); await pic("9-sau-vai"); await page.mouse.down(); await go(0.3); await page.keyboard.down("KeyW"); await drag(-46, -46); await go(0.45); await pic("10-sau-vai-kote"); await page.mouse.up(); await page.keyboard.up("KeyW"); });
console.log(`Trận: ${ok} đạt, ${bad} hỏng`);
await browser.close(); server.close(); process.exit(bad ? 1 : 0);
