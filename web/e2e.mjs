// Chơi thử bằng Chrome thật: bấm phím, kéo chuột, xem HUD hiện đúng thứ, chụp ảnh từng pha.
import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import puppeteer from "puppeteer-core";

const root = new URL("../", import.meta.url).pathname, out = process.env.OUT ?? "anh";
mkdirSync(join(out, "clip"), { recursive: true });
const types = { ".html": "text/html", ".js": "text/javascript", ".wasm": "application/wasm", ".woff2": "font/woff2" };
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
// Bài chơi thử chạy trên sàn đơn giản cho nhanh. CANH=san1 thì chạy trên sân đó.
const CANH = process.env.CANH ?? "dojo";
if (process.env.CLIP === "san-hong") { await page.setRequestInterception(true); page.on("request", (q) => (q.url().endsWith(".glb") ? q.abort() : q.continue())); }
await page.goto(`http://localhost:8123/choi/?kiem=1&canh=${CANH}` + (process.env.CLIP ? `&hat=${process.env.HAT ?? 1}&kieu=${process.env.KIEU ?? "that"}` : ""));
await page.waitForSelector("#menu:not([hidden])", { timeout: 240000 });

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
const seen = (id) => page.$eval(id, (e) => +getComputedStyle(e).opacity);
const cap = (k) => page.$eval(`#keys [data-key=${k}]`, (e) => ({ seen: +e.style.opacity, down: e.classList.contains("down"), call: e.classList.contains("call") }));
const tap = async (k, hold = 0.05, after = 0.08) => { await page.keyboard.down(k); await go(hold); await page.keyboard.up(k); await go(after); };
const home = async () => { mx = 640; my = 360; await page.mouse.move(mx, my); await go(1 / 60); };
const DIR = { men: [0, -62], kote: [-46, -46], trai: [-62, 0], phai: [62, 0], tsuki: [0, 62] };
const cutTo = async (name, seme = 0.35, foot = "KeyW") => {
  await home(); await page.mouse.down(); await go(seme);
  if (foot) await page.keyboard.down(foot);
  const [dx, dy] = DIR[name]; await drag(dx, dy, 5); await go(0.6);
  await page.mouse.up(); if (foot) await page.keyboard.up(foot);
};
const incoming = (s) => s.f[1].act === 2 && !s.f[1].resolved && s.f[1].contact - s.f[1].actT < 0.17;
const parry = async (s, answer) => {
  await home();
  const [gx, gy] = await page.evaluate((l) => window.kendo.core.drag(l), s.f[1].line);
  await page.mouse.down({ button: "right" }); await drag(gx * 40, -gy * 40, 1);
  for (let i = 0; i < 16; i++) { await go(1 / 60); if ((await st()).f[0].act === 6) { await go(0.22); await page.keyboard.down(answer); await go(0.12); await page.keyboard.up(answer); break; } }
  await go(0.2); await page.mouse.up({ button: "right" });
};
const reeling = () => page.evaluate(() => window.kendo.after.reel.on);
const toReel = async () => {
  await begin("xem");
  for (let n = 0; n < 400 && !await reeling(); n++) await go(1);
  assert.equal(await reeling(), true, "hết trận thì tự tua lại đòn hay");
};
// Quay một đoạn có bấm phím và kéo chuột thật, mỗi đoạn chạy riêng để không phải chờ nhau
if (process.env.CLIP) {
  if (process.env.CLIP.startsWith("dongtac:")) { // từng động tác: chậm một lượt, nhanh một lượt
    await page.setViewport({ width: 960, height: 540 });
    const [from, to] = process.env.CLIP.slice(8).split("-").map(Number);
    await page.evaluate(() => { window.kendo.start("dongtac"); document.querySelector("#move-list").hidden = true; document.querySelector("#moves-quit").hidden = true; });
    for (let i = from; i <= to; i++) {
      const len = await page.evaluate((k) => { window.kendo.moves.play(k, true); return window.kendo.moves.length; }, i);
      filming = true; await go(len / 0.25); await go(len); filming = false;
    }
    await finish();
  }
  if (process.env.CLIP === "san-hong") { // tệp hình của sân không tải được: vẫn vào trận được trên sàn đơn giản
    assert.equal(await page.evaluate(() => window.kendo.courts.id), "dojo");
    assert.match(await page.$eval("#court-note", (e) => e.textContent), /^Không tải được Võ đường gỗ cổ/);
    await shot("san-hong-menu"); await begin("dau"); await go(1); await shot("san-hong-tran");
    errors.splice(0, errors.length, ...errors.filter((e) => !/ERR_FAILED/.test(e)));
    await finish();
  }
  if (process.env.CLIP === "ro") { // tìm ảnh nào không được trả lại khi đổi sân
    await page.evaluate(() => {
      const k = window.kendo, G = WebGL2RenderingContext.prototype, live = (window.live = new Map()); let bound = null, id = 0; k.courts.only = null;
      const wrap = (n, f) => { const old = G[n]; G[n] = function (...a) { const r = old.apply(this, a); f(r, a); return r; }; };
      wrap("createTexture", (t) => live.set(t, { id: ++id, san: `${k.courts.id} ${k.courts.loading}`, at: (Error.stackTraceLimit = 40, new Error().stack).split("\n").slice(9, 24).map((l) => l.trim().replace(/\(?http.*?choi\//, "(")).join(" < ") }));
      wrap("deleteTexture", (r, [t]) => live.delete(t)); wrap("bindTexture", (r, [, t]) => { bound = t; });
      wrap("texStorage2D", (r, [, lv, f, w, h]) => { if (live.has(bound)) live.get(bound).size = `${w}x${h} ${f} ${lv}`; });
      wrap("texImage2D", (r, a) => { if (live.has(bound) && a.length > 6) live.get(bound).size = `${a[3]}x${a[4]} ${a[2]}`; });
    });
    for (let i = 0; i < 3; i++) await page.evaluate(async (c) => { const k = window.kendo; for (const x of ["san1", "dojo", c]) { await k.courts.use(x); k.advance(0, true); } window.mark = Math.max(...[...window.live.values()].map((v) => v.id)); }, CANH);
    await page.evaluate(async () => { await window.kendo.courts.use("dojo"); window.kendo.advance(0, true); });
    console.log((await page.evaluate(() => [...window.live.values()].filter((v) => v.id < window.mark).map((v) => `con_lai ${v.id} [${v.san}] ${v.size} ${v.at}`).join("\n"))));
    await finish();
  }
  if (process.env.CLIP === "soi") { // mấy ảnh cỡ thật của một sân ở kiểu Anime: đang đấu, lúc trúng, nhìn ngang
    await page.select("#rank", "8"); await page.select("#rank2", "9"); await begin("xem"); await go(7);
    await page.evaluate(() => window.kendo.setLook("that")); await shot(`soi-${CANH}-that`);
    await page.evaluate(() => window.kendo.setLook("anime")); await shot(`soi-${CANH}-1`);
    for (let i = 0; i < 900 && !(await page.evaluate(() => window.kendo.look.burst > 0)); i++) await go(1 / 60);
    await shot(`soi-${CANH}-2`);
    await page.evaluate(() => { const k = window.kendo; k.start("dongtac"); k.moves.play(0, true); }); await go(1.2); await shot(`soi-${CANH}-3`);
    await finish();
  }
  if (process.env.CLIP === "hinh") { // từng mức chất lượng và từng kiểu hình ở đúng một khoảnh khắc, kèm thời gian vẽ
    const set = (q, l) => page.evaluate(async (a, b) => { const k = window.kendo; await k.setLook(b); k.quality.set(a); await k.courts.queue; }, q, l);
    const measure = () => page.evaluate(() => { const k = window.kendo, R = k.courts.renderer, gl = R.getContext(), px = new Uint8Array(4); const one = () => { k.advance(0, true); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); }; one(); const t = performance.now(); one(); one(); return { ms: Math.round((performance.now() - t) / 2), rong: gl.drawingBufferWidth, san: k.courts.id, nho: `${R.info.memory.geometries}/${R.info.memory.textures}`, kieu: k.look.id }; });
    await page.evaluate(() => { window.kendo.courts.only = null; });
    await page.select("#court", CANH);
    await page.select("#rank", "8"); await page.select("#rank2", "9"); await begin("xem"); await go(7);
    for (const [q, l] of [["cao", "that"], ["cao", "anime"], ["vua", "anime"], ["thap", "that"], ["thap", "anime"], ["nhe", "that"], ["nhe", "anime"], ["cao", "that"]]) {
      await set(q, l); const m = await measure(); console.log(`mức ${q} ${l}`, JSON.stringify(m)); await shot(`hinh-${CANH}-${q}-${l}`);
      assert.equal(m.san, q === "nhe" ? "dojo" : CANH); assert.equal(m.kieu, l);
    }
    await set("cao", "anime");
    for (let i = 0; i < 900 && !(await page.evaluate(() => window.kendo.look.burst > 0)); i++) await go(1 / 60); // tới lúc có đòn trúng đẹp
    await shot(`hinh-${CANH}-trung`);
    await page.evaluate(() => { const k = window.kendo; k.start("dongtac"); k.moves.play(0, true); }); await go(1.2); await shot(`hinh-${CANH}-dong-tac`);
    await finish();
  }
  if (process.env.CLIP === "san") { // một trận đủ ba phút trên sân thật, rồi đổi sân qua lại
    assert.equal(await page.evaluate(() => window.kendo.courts.id), CANH, "mở đúng sân");
    const seeable = async (when) => { // từ máy quay thấy được đầu và hông cả hai người
      await page.evaluate(() => window.kendo.advance(0, true));
      const bad = await page.evaluate(() => { const k = window.kendo, s = k.core.state(); return s.f.flatMap((f) => [1.6, 0.9].map((y) => k.courts.blocked(f.x, y, f.z))).filter(Boolean); });
      assert.deepEqual(bad, [], `máy quay bị che ${when}`);
    };
    await page.select("#rank", "8"); await page.select("#rank2", "9");
    await begin("xem"); await go(0.2); await shot(`${CANH}-hajime`); await seeable("lúc bắt đầu");
    const seen = { far: 0, reel: 0 };
    for (let n = 0; n < 500 && !await page.$eval("#review", (e) => !e.hidden); n++) {
      await go(1);
      const s = await st(), r = await reeling();
      seen.far = Math.max(seen.far, ...s.f.map((f) => Math.max(Math.abs(f.x), Math.abs(f.z)))); seen.reel += r;
      if (n % 6 === 0 || r) await seeable(`ở giây ${n}${r ? ", đang tua lại" : ""}`);
      if (n === 12 || n === 40) await shot(`${CANH}-tran-${n}`);
      if (r && seen.reel < 9 && seen.reel % 2) await shot(`${CANH}-tua-${seen.reel}`);
    }
    assert.equal(await page.$eval("#review", (e) => !e.hidden), true, "trận chạy tới hết và ra màn xem lại");
    console.log(`DAT trận trên ${CANH}: đi xa tâm nhất ${seen.far.toFixed(2)} m, ${seen.reel} giây tua lại`);
    await shot(`${CANH}-xem-lai`);
    // góc máy tệ nhất: người chơi lùi sát mép sân, phóng xa hết cỡ, cả hai bên vai
    await begin("danh");
    await page.evaluate(() => window.kendo.core.camera(1, 1.45, 0)); await go(0.5); await shot(`${CANH}-tap`); await seeable("khi phóng xa hết cỡ");
    await page.evaluate(() => window.kendo.start("dongtac")); await go(1); await shot(`${CANH}-dong-tac`);
    for (let i = 0; i < await page.evaluate(() => window.kendo.moves.items.length); i++) {
      await page.evaluate((k) => window.kendo.moves.play(k, false), i); await go(1.2, true);
      assert.deepEqual(await page.evaluate(() => { const k = window.kendo, s = k.core.state(); return s.f.map((f) => k.courts.blocked(f.x, 1.2, f.z, k.moves.side)).filter(Boolean); }), [], `xem động tác ${i}: bị che`);
    }
    await page.evaluate(() => { window.kendo.courts.only = null; });
    const mem = () => page.evaluate(() => { window.kendo.advance(0, true); return { ...window.kendo.courts.renderer.info.memory }; });
    const other = CANH === "san1" ? "san2" : "san1", marks = [];
    for (let i = 0; i < 4; i++) { for (const c of [other, "dojo", CANH]) assert.equal(await page.evaluate((x) => window.kendo.courts.use(x), c), c); marks.push(await mem()); }
    console.log("bộ nhớ hình sau mỗi vòng đổi sân", JSON.stringify(marks));
    assert.deepEqual(marks[3], marks[1], "đổi sân qua lại không được để rác");
    const both = []; // đổi kiểu hình qua lại, có đổi sân ở giữa, cũng không được để rác
    for (let i = 0; i < 4; i++) { for (const [l, c] of [["anime", other], ["anime", CANH], ["that", "dojo"], ["anime", CANH], ["that", CANH]]) await page.evaluate(async (l, c) => { const k = window.kendo; await k.setLook(l); await k.courts.use(c); k.advance(0, true); }, l, c); both.push(await mem()); }
    console.log("bộ nhớ hình khi đổi kiểu", JSON.stringify(both));
    assert.deepEqual(both[3], both[1], "đổi kiểu hình qua lại không được để rác");
    const last = await page.evaluate(() => { const c = window.kendo.courts; return Promise.all([c.use("san1"), c.use("dojo"), c.use("san2")]).then(() => c.id); });
    assert.equal(last, "san2", "đổi dồn dập thì lấy sân cuối");
    await finish();
  }
  if (process.env.CLIP.startsWith("xemlai")) { // màn xem lại từng đòn, mở ở một đòn trúng mà không được tính
    await page.select("#rank", "8"); await page.select("#rank2", "9");
    await toReel(); await go(0.6); await page.keyboard.press("KeyF"); await go(0.6);
    const lack = await page.evaluate(() => window.kendo.after.review.list.findIndex((m) => m.kind === 2));
    assert.ok(lack >= 0, "trận này phải có đòn trúng mà không được tính");
    filming = true; await go(3.5);
    for (let i = 0; i < 9 && await page.evaluate(() => window.kendo.after.review.n) !== lack; i++) { await page.keyboard.press("KeyW"); await go(0.35); }
    await go(5);
    await page.evaluate(() => { const r = window.kendo.after.review; r.play = false; r.seek(0.1); });
    for (let i = 0; i < 14; i++) { await page.keyboard.press("ArrowLeft"); await go(1 / 10); }
    await shot("xem-lai-don-thieu");
    await page.keyboard.press("KeyC"); await page.keyboard.press("Space"); await go(3);
    filming = false;
    await finish();
  }
  if (process.env.CLIP.startsWith("tua")) { // chạy hết một trận máy đấu máy rồi chỉ quay phần tua lại
    await page.select("#rank", "8"); await page.select("#rank2", "9");
    await toReel(); filming = true;
    for (let n = 0; n < 1800 && await reeling(); n++) await go(1 / 30);
    await go(0.5); filming = false;
    await finish();
  }
  const [what, secs] = process.env.CLIP.split(":"), full = () => clip >= +secs * 30;
  await page.select("#rank", what === "xem" ? "9" : "1"); await page.select("#rank2", "8");
  await begin(what); filming = true;
  if (what === "xem") await go(+secs);
  if (what === "danh") {
    await tap("KeyA", 0.12, 0.1); await tap("KeyD", 0.12, 0.25);
    await cutTo("men"); await go(1.1);
    await begin("danh"); await cutTo("kote"); await go(0.9);
    await begin("danh"); await tap("KeyS"); await tap("KeyS"); await tap("KeyW", 0.2, 0.5); await cutTo("phai", 0.25); await go(0.8);
  }
  if (what === "do") while (!full()) { const s = await st(); if (incoming(s)) { await parry(s, clip % 2 ? "KeyQ" : "KeyE"); await go(0.5); } else await go(1 / 30); }
  if (what === "dau") {
    const plan = ["men", "phai", "kote", "men", "trai"];
    for (let n = 0, wait = 0.5; !full();) {
      const s = await st();
      if (s.phase !== 1) { await go(1 / 30); continue; }
      if (incoming(s) && s.f[0].act < 2) { await parry(s, n % 2 ? "KeyQ" : "KeyE"); wait = 0.4; continue; }
      if (s.f[0].act !== 0 || wait > 0) { wait -= 1 / 30; await go(1 / 30); continue; }
      if (s.gap > 2.5) { await tap("KeyW", 0.1, 0.12); continue; }
      if (n % 3 === 1) { await tap("KeyA"); await tap("KeyA", 0.05, 0.2); }
      await cutTo(plan[n++ % plan.length], 0.3); wait = 0.7;
    }
  }
  filming = false;
  await finish();
}

await go(1.2, true);
await shot("01-man-hinh-chinh");

// Xem từng động tác
await page.evaluate(() => window.kendo.start("dongtac"));
assert.equal(await page.$$eval("#move-list button", (b) => b.length), 17, "đủ mười bảy động tác");
await go(1); await shot("20-dong-tac-chudan");
for (const [i, name, t] of [[2, "men-gio", 1.0], [2, "men-cham", 1.205], [2, "men-qua", 1.5], [3, "kote-cham", 1.105], [4, "dou-cham", 1.225], [6, "tsuki-cham", 1.11], [9, "men-kaeshi-dou", 1.68]]) {
  await page.evaluate((k) => window.kendo.moves.play(k, false), i); await go(t); await shot("21-" + name);
}
await page.click("#moves-quit");
assert.equal(await page.$eval("#menu", (e) => e.hidden), false, "quay về được màn hình chính");

await begin("danh");
await shot("02-kamae");
for (const k of "WASD") assert.equal((await cap(k)).seen, 0, "không bấm thì không hiện phím");
assert.equal(await seen("#mouse"), 0, "không bấm thì không hiện chuột");
assert.equal(await on("#ring"), false, "đứng thủ thế không hiện vòng");
await page.mouse.down(); await go(0.25);
await drag(12, -14);
assert.equal(await on("#ring"), true, "giữ chuột trái phải hiện vòng seme");
assert.ok(await seen("#mouse") > 0.9, "ấn chuột thì hiện chuột");
await shot("03-seme");
await page.keyboard.down("KeyW");
await drag(-12, -50);
assert.equal((await st()).f[0].act, 2, "kéo ra khỏi vòng là đánh");
assert.equal(await on("#ring"), false);
assert.equal(await on("#tick"), true, "hiện một vạch đúng hướng");
assert.deepEqual(await cap("W"), { seen: 1, down: true, call: false }, "giữ W thì phím W lún xuống");
assert.equal((await cap("A")).seen, 0, "chỉ hiện phím đang bấm");
const mid = (q) => page.$eval(q, (e) => { const r = e.getBoundingClientRect(); return (r.left + r.right) / 2 / innerWidth; });
assert.ok(await mid("#keys") < 0.25 && await mid("#mouse") > 0.75, "phím di chuyển bên trái, chuột bên phải");
await shot("03b-keo-men");
await go(0.30); await shot("04-men-gio-kiem");
await go(0.32); await shot("05-men-cham");
await go(0.35); await shot("06-men-zanshin");
await page.mouse.up(); await page.keyboard.up("KeyW");
await go(0.5); await shot("07-ippon");
assert.equal((await cap("W")).down, false, "nhả thì phím nảy lên");
await go(0.6); assert.equal((await cap("W")).seen, 0, "nhả một lúc thì phím biến mất");
await begin("danh"); await tap("KeyS"); await tap("KeyS", 0.05, 0.06);
assert.equal((await cap("W")).call, true, "lùi sâu xong thì phím W sáng mời ấn");
await shot("07b-dup-s-moi-w");
await page.keyboard.down("KeyW"); await go(0.1); assert.equal((await cap("W")).down, true); await page.keyboard.up("KeyW");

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
assert.equal(await page.$eval("#inputs", (e) => e.hidden), true, "lúc chọn phản đòn thì mọi thứ khác ẩn");
await shot("14-chon-phan-don");
await page.mouse.up({ button: "right" });
await page.keyboard.down("KeyE"); await go(0.1);
assert.equal(await page.$eval("#choice", (e) => e.dataset.pick), "1", "chọn E thì chỉ E lún");
await shot("14b-an-e");
await page.keyboard.up("KeyE");
await go(0.26); await shot("15-phan-don");

// Hết thể lực: vòng tối, chuột phải khóa
await begin("danh");
await page.mouse.down(); await go(6.4);
assert.equal(await page.$eval("#ring", (e) => e.classList.contains("spent")), true);
assert.equal(await on("#locked"), true);
await page.mouse.down({ button: "right" }); await go(0.1);
await shot("16-het-the-luc");
await page.mouse.up({ button: "right" });
await page.mouse.up();
await page.keyboard.press("KeyV"); await go(0.8); await shot("17-goc-nhin-thu-nhat"); await page.keyboard.press("KeyV");

// Hết trận: tua lại đòn hay, F là bỏ qua, rồi mới tới bảng kết quả
await toReel();
for (const [name, t] of [["22-tua-goc-mot", 0.9], ["22-tua-cham-mot", 0]]) {
  if (t) await go(t);
  else for (let n = 0; n < 400 && await page.evaluate(() => { const r = window.kendo.after.reel; return !(r.shots[r.n].slow && r.rel > 0); }); n++) await go(1 / 30);
  await shot(name);
}
for (let k = 0, last = 0; k < 6; k++) { // mỗi cảnh sau một tấm lúc vừa chạm
  let n = 0;
  for (; n < 700 && await page.evaluate((l) => { const r = window.kendo.after.reel; return r.on && !(r.n > l && r.rel > 0.02); }, last); n++) await go(1 / 30);
  if (!await reeling()) break;
  last = await page.evaluate(() => window.kendo.after.reel.n);
  if (last > 1) await shot(`23-tua-canh-${last}`);
}
if (await reeling()) { await page.keyboard.press("KeyF"); await go(0.1); }
assert.equal(await reeling(), false, "F là bỏ qua");
const result = () => page.$eval("#review", (e) => !e.hidden);
assert.equal(await result(), true, "bỏ qua rồi thì ra màn xem lại từng đòn");
const rv = () => page.evaluate(() => { const r = window.kendo.after.review; return { n: r.n, rel: r.rel, play: r.play, count: r.list.length }; });
let r0 = await rv(); assert.ok(r0.count >= 2 && r0.play, "có các đòn đã trúng, tự chạy chậm");
await go(1.2); assert.ok((await rv()).rel > r0.rel, "đang chạy");
await page.evaluate(() => { const r = window.kendo.after.review; r.play = false; r.seek(0); });
await shot("24-xem-lai-luc-cham");
await page.keyboard.press("ArrowLeft"); assert.ok(Math.abs((await rv()).rel + 1 / 60) < 1e-4, "mũi tên lùi đúng một khung");
await page.keyboard.press("KeyD"); await page.keyboard.press("KeyD"); assert.ok(Math.abs((await rv()).rel - 1 / 60) < 1e-4);
await page.keyboard.press("KeyS"); assert.notEqual((await rv()).n, r0.n, "S sang đòn sau"); await go(1.4); await shot("24-xem-lai-don-khac");
await page.keyboard.press("KeyC"); await go(0.3); await shot("24-xem-lai-goc-khac");
await page.keyboard.press("KeyR"); await go(0.2); assert.equal(await result(), false, "R là đấu lại");
// Chỗ nối cho gói ăn mừng: tua xong thì gọi, diễn xong mới ra kết quả
await page.evaluate(() => { window.kendo.celebration.play = (info) => { window.moi = info; let t = 0; return { step: (dt) => (t += dt) > 0.5 }; }; });
await toReel(); await go(0.6); await page.keyboard.press("KeyF"); await go(0.1);
assert.equal(await result(), false); assert.ok(await page.evaluate(() => window.moi.score.length === 2));
await go(1.2); assert.equal(await result(), true, "ăn mừng xong thì ra màn xem lại");
await page.keyboard.press("KeyF"); await go(0.1); assert.equal(await page.$eval("#menu", (e) => e.hidden), false, "F là về màn hình chính");
await page.evaluate(() => { window.kendo.celebration.play = null; });

await begin("dau");
await page.setViewport({ width: 900, height: 700 }); await go(0.3); await shot("18-cua-so-nho");
await finish();
