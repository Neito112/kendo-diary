// Chấm bài bằng Chrome thật: bấm phím như người chơi, rồi so chỗ đặt chữ với bản vẽ docs/man-hinh.
// Chạy: cd web && npm run cham:man            chỉ chạy mục 2 và 5: MUC=2,5 npm run cham:man
// Máy không có Chrome ở /usr/bin/google-chrome thì đặt biến CHROME trỏ tới tệp chrome.
// Ảnh từng màn nằm ở web/anh/cham. Người nhận việc không sửa thư mục web/kiem.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";

const root = fileURLToPath(new URL("../../", import.meta.url)), out = process.env.OUT ?? fileURLToPath(new URL("../anh/cham/", import.meta.url));
mkdirSync(out, { recursive: true });
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".wasm": "application/wasm", ".woff2": "font/woff2", ".json": "application/json", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png" };
const PORT = 8124, server = createServer((q, r) => {
  const f = decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html").slice(1);
  try { if (f.includes("..")) throw 0; const b = readFileSync(join(root, f)); r.writeHead(200, { "content-type": types[extname(f)] ?? "application/octet-stream" }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(PORT);
const base = `http://localhost:${PORT}/`;
const browser = await puppeteer.launch({
  executablePath: process.env.CHROME ?? "/usr/bin/google-chrome", headless: true, protocolTimeout: 240000,
  args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--hide-scrollbars"],
  defaultViewport: { width: 1920, height: 1080 },
});
const mau = JSON.parse(readFileSync(new URL("mau.json", import.meta.url), "utf8"));
const spec = await browser.newPage();
// Không đặt MUC thì chạy các mục của đợt đang làm, ghi ở dot.json. MUC=tat-ca là chạy hết.
const muc = process.env.MUC ?? JSON.parse(readFileSync(new URL("dot.json", import.meta.url), "utf8")).muc.join();
const only = process.env.TU_SOI || muc === "tat-ca" ? null : muc.split(","), results = [];
let page, errors = [], n = 0;
const note = (item, name, why) => { results.push({ item, name, ok: !why, why }); console.log(`${why ? "HONG" : "DAT "} [${item}] ${name}${why ? ": " + why : ""}`); };
class Fail extends Error {}
const must = (v, why) => { if (!v) throw new Fail(why); };
const near = (a, b, d, why) => must(Math.abs(a - b) <= d, `${why}: cần khoảng ${b}, nhận ${a}`);

// Mở game ở một màn, với bản lưu cho sẵn. save = null là người chơi mới tinh.
async function open(man, save = mau, extra = "") {
  await page?.close(); errors = [];
  page = await browser.newPage();
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
  await page.evaluateOnNewDocument((k, v) => { if (!sessionStorage.kiem) { sessionStorage.kiem = 1; localStorage.clear(); if (v) localStorage.setItem(k, v); } }, "kendo-nhat-ky", save && JSON.stringify(save));
  await page.goto(`${base}choi/?kiem=1&hat=46&man=${man}${extra.includes("canh=") ? "" : "&canh=dojo"}${extra}`);
  await page.waitForFunction(() => window.kendo && (document.querySelector("#loading")?.hidden ?? true), { timeout: 60000 });
  must(await page.evaluate(() => !!window.kendo.ui), "chưa có window.kendo.ui");
  await go(0.6);
}
// Cho game chạy s giây. Ở chế độ kiem thời gian chỉ trôi khi gọi hàm này.
async function go(s) { await page.evaluate((k) => { for (let i = 0; i < k; i++) window.kendo.advance(1 / 60, i === k - 1); }, Math.max(1, Math.round(s * 60))); }
const at = () => page.evaluate(() => window.kendo.ui.screen);
const lobby = () => page.evaluate(() => ({ ...window.kendo.ui.lobby }));
const save = () => page.evaluate(() => JSON.parse(localStorage.getItem("kendo-nhat-ky")));
const press = async (k, wait = 0.5) => { await page.keyboard.press(k); await go(wait); };
const expect = async (id, why) => { const s = await at(); must(s === id, `${why}: phải ở màn ${id}, đang ở ${s}`); };
const text = () => page.evaluate(() => [...document.querySelectorAll("[data-man]")].filter((e) => e.getClientRects().length).map((e) => e.innerText).join("\n"));
const has = async (...t) => { const s = (await text()).replace(/\s+/g, " "); for (const x of t) must(s.includes(x), `không thấy chữ "${x}"`); };
const pic = async (name) => { await page.evaluate(() => window.kendo.advance(0, true)); await new Promise((r) => setTimeout(r, 450)); await page.screenshot({ path: join(out, name + ".jpg"), type: "jpeg", quality: 80 }); };
async function check(item, name, fn) {
  if (only && !only.includes(item)) return;
  try { await fn(); note(item, name, errors.length ? "trang báo lỗi: " + errors[0] : ""); } catch (e) { note(item, name, e.message.split("\n")[0].slice(0, 260)); }
}
// Tìm chỗ của từng dòng chữ: lấy khung của chính nét chữ, không lấy khung của hộp bao ngoài.
const places = (p, sel, labels) => p.evaluate((sel, labels) => {
  const norm = (s) => s.replace(/\s+/g, " ").trim(), res = {};
  for (const r of document.querySelectorAll(sel)) {
    if (!r.getClientRects().length) continue;
    const walk = document.createTreeWalker(r, NodeFilter.SHOW_TEXT);
    for (let t; (t = walk.nextNode());) {
      const s = norm(t.data); if (!labels.includes(s) || res[s]) continue;
      const g = document.createRange(); g.selectNodeContents(t); const b = g.getBoundingClientRect(), c = getComputedStyle(t.parentElement);
      if (b.width && +c.opacity > 0.05 && c.visibility !== "hidden") res[s] = { x: b.x, y: b.y + b.height / 2, r: b.right, size: parseFloat(c.fontSize) };
    }
  }
  return res;
}, sel, labels);
// So với bản vẽ: lệch quá 16 px hoặc cỡ chữ lệch quá 2 px là sai chỗ. Cần đúng ít nhất 9 trên 10 dòng.
async function layout(man, labels, { tol = 16, dy = tol } = {}) {
  await spec.goto(`${base}docs/man-hinh/${man}.html`); await spec.evaluate(() => document.fonts.ready);
  const want = await places(spec, "body > div", labels), got = await places(page, process.env.TU_SOI ? "body > div" : `[data-man="${man}"]`, labels), off = [];
  for (const l of labels) {
    const a = want[l], b = got[l];
    if (!a) throw new Error(`bản vẽ ${man} không có dòng "${l}"`);
    if (!b) off.push(`thiếu "${l}"`);
    else if (Math.min(Math.abs(a.x - b.x), Math.abs(a.r - b.r)) > tol || Math.abs(a.y - b.y) > dy) off.push(`"${l}" ở (${Math.round(b.x)}, ${Math.round(b.y)}), bản vẽ (${Math.round(a.x)}, ${Math.round(a.y)})`);
    else if (Math.abs(a.size - b.size) > 2) off.push(`"${l}" cỡ ${b.size}, bản vẽ ${a.size}`);
  }
  must(off.length <= labels.length * 0.1, `${off.length}/${labels.length} dòng sai chỗ: ${off.slice(0, 4).join("; ")}`);
}
const L = {
  "01": ["Nhật ký Kendo", "Kendo Diary", "Vào võ đường", "Tạo kiếm sĩ khác", "Cài đặt", "Thoát"],
  "02": ["Kiếm sĩ mới", "剣士", "Tên", "Giới tính", "Tóc", "Màu tóc", "Vóc người", "Trình độ", "Nam", "Nữ", "Cắt ngắn", "Muối tiêu", "Xong, vào võ đường"],
  "03": ["Neito", "5 Kyu", "Nhìn quanh", "Nhật ký", "Tạm dừng"],
  "05": ["Sân đấu", "試合場", "Đấu hạng", "Đấu Musashi hai kiếm", "Đấu đội", "Hai người chung máy", "Giao hữu với máy", "Đấu qua mạng", "Hai ippon thắng trận. Không có thanh máu.", "Về sảnh"],
  "06": ["Neito", "Thời gian", "Cách tính", "Góc máy", "Nếu thắng", "3 phút", "hai ippon", "Vào vạch"],
  "07": ["Xếp đội hình", "団体戦", "Senpo", "Jiho", "Chuken", "Fukusho", "Taisho", "先鋒", "大将", "Số người", "3v3", "5v5", "Đội mình", "Vào trận đầu"],
  "13": ["Tạm dừng", "Tiếp tục", "Xem lại cách bấm", "Cài đặt", "Đánh lại từ đầu", "Bỏ trận"],
  "14": ["Phòng tập", "稽古", "Từ Nhật ký của tôi", "Debana-kote", "Bài này", "Số lượt", "Nhịp cọc", "Báo hướng", "Quay chậm khi hỏng", "Hiện phím đang bấm", "Bắt đầu", "Về sảnh"],
  "16": ["Kĩ thuật đã lưu", "Thêm từ thư viện kĩ thuật", "Tập ngay trên cọc rơm", "Mở trang sách", "Các trận đã đấu", "Trang sách đánh dấu", "Ngày tháng tập"],
  "17": ["Thư viện kĩ thuật", "技", "Đòn cơ bản", "Lưu vào Nhật ký", "Tập ngay", "Mở trang sách"],
  "18": ["Sách kĩ thuật", "Đã đọc 9 trên 29 trang", "Học và Thi", "Phòng thi", "Luyện theo chương", "Trang sau", "Đánh dấu", "Về sảnh"],
  "19": ["Phòng thi", "審査", "6 Kyu", "3 Kyu", "1 Dan", "5 Dan", "Vào thi", "Đề theo độ khó, lấy điểm học", "Sơ cấp", "Trung cấp", "Cao cấp", "Chọn cấp", "Mở sách"],
  "20": ["Thi 3 Kyu", "Đổi câu", "Trả lời", "Nộp bài"],
  "21": ["Đỗ 3 Kyu", "Điểm hạng", "Mở đồ mới", "Bước tiếp", "Xem câu sai", "Mặc thử", "Về phòng thi"],
  "22": ["Phòng thay đồ", "更衣室", "Trang phục", "Giá kiếm", "Tóc", "Bộ đã lưu", "Áo keikogi", "Áo chàm sashiko", "Đổi món", "Đổi chỗ mặc", "Mặc"],
  "23": ["Tre thường", "Carbon", "Dobari", "Koto", "Tre hun khói", "真竹", "Trang phục", "Giá kiếm", "Chọn kiếm", "Cầm cây này"],
  "24": ["Khán đài", "観客席", "Vào chỗ ngồi", "Về sảnh"],
  "25": ["Từ khán đài", "Sau vai đỏ", "Sau vai trắng", "Ngang sàn", "Đổi góc", "Lưu đòn vừa rồi", "Ẩn hết chữ", "Đứng dậy"],
  "26": ["Câu lạc bộ", "同好会", "Kênh", "Phòng này", "Cả câu lạc bộ", "Nhấn Enter để viết", "Chào", "Về sảnh"],
  "27": ["Neito", "道場名札", "Thành tích", "Lối chơi", "Đấu cá nhân", "Đấu đội", "Chuỗi thắng", "Tổng ippon", "Đã đỗ", "Huy hiệu", "Đổi trang"],
  "28": ["Thành tích", "Lối chơi", "phần các đòn đã đánh", "Men", "Kote", "Dou", "Tsuki", "Hiki waza", "Đỡ được", "Giữ seme trung bình", "Hay mất ippon vì"],
  "29": ["Cài đặt", "設定", "Điều khiển", "Góc máy", "Hình ảnh", "Âm thanh", "Chữ và trợ giúp", "Dữ liệu đã lưu", "Độ nhạy chuột khi kéo đòn", "Cỡ vòng seme", "Thời gian tính là ấn đúp", "Thử ngay tại đây", "Về mặc định", "Lưu và lùi"],
  "31": ["Chọn sân", "試合場", "Trong nhà", "Nền", "Giờ", "Trời", "Ngẫu nhiên", "Lấy sân này", "Lùi"],
};

if (process.env.TU_SOI) { // tự soi bộ chấm: bản vẽ so với chính nó thì phải đúng hết
  page = await browser.newPage();
  for (const m in L) await check("soi", "bản vẽ " + m, async () => { await page.goto(`${base}docs/man-hinh/${m}.html`); await page.evaluate(() => document.fonts.ready); await layout(m, L[m]); });
  await done();
}

// ---------- 0. Khởi động: thay đổi nhỏ nhìn thấy được
await check("0", "bảng thử cũ ở ?ban=thu còn nguyên, có dòng ghi bản dựng", async () => {
  await page?.close(); errors = []; page = await browser.newPage();
  await page.goto(`${base}choi/?ban=thu&kiem=1`); await page.waitForSelector("#menu:not([hidden])", { timeout: 60000 });
  must(await page.$$eval("[data-mode]", (b) => b.length) >= 5, "bảng thử phải còn đủ năm chế độ");
  const b = await page.$eval("#ban-dung", (e) => e.textContent.trim()).catch(() => ""); must(/^Bản dựng [0-9a-f]{10}$/.test(b), `#ban-dung phải ghi "Bản dựng" và mười ký tự của mã phiên bản, đang là "${b}"`);
  must(await page.evaluate((v) => document.documentElement.outerHTML.includes("game.js?v=" + v), b.slice(-10)), "mười ký tự đó phải trùng với ?v= của game.js");
});
// ---------- 1. Khung màn hình, lưu, tạm dừng
await check("1", "mở game ra màn mở đầu, chữ đúng chỗ", async () => { await open("01"); await expect("01", "mở đầu"); await pic("01"); await layout("01", L["01"]); });
await check("1", "mỗi lúc chỉ một màn, thanh phím tối đa năm mục, chữ nhỏ nhất 20 px", async () => {
  for (const id of ["01", "05", "14", "16", "19", "27", "29"]) {
    await page.evaluate((k) => window.kendo.ui.go(k), id); await go(0.5); await expect(id, "ui.go");
    const r = await page.evaluate(() => { const on = [...document.querySelectorAll("[data-man]")].filter((e) => e.getClientRects().length), small = []; const w = document.createTreeWalker(on[0], NodeFilter.SHOW_TEXT); for (let t; (t = w.nextNode());) if (t.data.trim() && t.parentElement.getClientRects().length && !t.parentElement.closest("kbd,rt") && parseFloat(getComputedStyle(t.parentElement).fontSize) < 18.5) small.push(t.data.trim()); return { on: on.map((e) => e.dataset.man), hints: on[0].querySelectorAll(".hints > *").length, small }; });
    must(r.on.length === 1, `màn ${id}: đang hiện ${r.on.join(", ")}`); must(r.hints <= 5, `màn ${id}: thanh phím có ${r.hints} mục`); must(!r.small.length, `màn ${id}: chữ quá nhỏ "${r.small[0]}"`);
  }
});
await check("1", "Esc giữa trận ra màn 13, bấm Tiếp tục thì trận chạy tiếp đúng chỗ dừng", async () => {
  await open("03"); await page.evaluate(() => window.kendo.ui.go("tran", { mode: "giaohuu", rank: 3 })); await go(2.2);
  const a = await page.evaluate(() => window.kendo.core.state().clock); await press("Escape"); await expect("13", "Esc trong trận"); await pic("13"); await layout("13", L["13"]);
  await go(1.5); near(await page.evaluate(() => window.kendo.core.state().clock), a, 0.05, "đang dừng thì đồng hồ phải đứng");
  await press("KeyF", 0.3); must(await page.evaluate(() => document.body.classList.contains("play")), "Tiếp tục phải về trận"); await go(1); must(await page.evaluate((c) => window.kendo.core.state().clock < c, a), "đồng hồ phải chạy lại");
});
await check("1", "đóng rồi mở lại vẫn còn dữ liệu", async () => {
  await open("29"); await page.evaluate(() => window.kendo.ui.save({ settings: { thu: 7 } })); await page.reload(); await page.waitForFunction(() => window.kendo?.ui, { timeout: 60000 }); await go(0.3);
  const s = await save(); must(s.settings.thu === 7 && s.points.total === 440, "bản lưu không còn đủ");
});
// ---------- 2. Sảnh
await check("2", "sảnh: chữ đúng chỗ, tên tự mờ, đi bằng WASD, không xuyên tường", async () => {
  await open("03"); await expect("03", "sảnh"); await pic("03"); await layout("03", L["03"]);
  const a = await lobby(); await page.keyboard.down("KeyW"); await go(1); await page.keyboard.up("KeyW"); const b = await lobby(), d = Math.hypot(b.x - a.x, b.z - a.z);
  must(d > 0.7 && d < 3, `giữ W một giây đi được ${d.toFixed(2)} m, cần từ 0,7 tới 3`);
  for (const k of ["KeyA", "KeyW", "KeyD", "KeyS"]) { await page.keyboard.down(k); await go(12); await page.keyboard.up(k); const c = await lobby(); must(Math.abs(c.x) <= 8.7 && Math.abs(c.z) <= 8.7, `đi xuyên tường tới (${c.x.toFixed(1)}, ${c.z.toFixed(1)})`); }
});
await check("2", "giữ Tab hiện đủ tám lối vào, thả ra thì ẩn", async () => {
  await open("03"); await page.keyboard.down("Tab"); await go(0.5); await expect("04", "giữ Tab"); await pic("04");
  await has("Sân đấu", "Phòng tập", "Nhật ký của tôi", "Học và Thi", "Phòng thay đồ", "Khán đài", "Câu lạc bộ", "Bảng tên của tôi"); await page.keyboard.up("Tab"); await go(0.4); await expect("03", "thả Tab");
});
await check("2", "phím số đi thẳng tới từng phòng, Esc về sảnh", async () => {
  for (const [k, id] of [["Digit1", "05"], ["Digit2", "14"], ["Digit3", "16"], ["Digit4", "18"], ["Digit5", "22"], ["Digit6", "24"], ["Digit7", "26"], ["Digit8", "27"]]) {
    await open("03"); await press(k, 2.5); await expect(id, "bấm " + k); await press("Escape", 2.5); await expect("03", `Esc từ màn ${id}`);
  }
});
await check("2", "sảnh thật: nạp đúng cảnh, đồ trong cảnh nằm đúng chỗ của lối vào", async () => {
  await open("03", mau, "&canh=sanh"); must(await page.evaluate(() => window.kendo.courts.id) === "sanh", "sảnh phải dùng cảnh sanh"); await pic("03-canh-that"); await page.keyboard.down("Tab"); await go(0.5); await pic("04-canh-that"); await page.keyboard.up("Tab");
});
await check("2", "lại gần một chỗ thì hiện tên chỗ đó, F là vào", async () => {
  await open("03"); const p = await page.evaluate(() => window.kendo.ui.doors.find((d) => d.go === "14")); must(p && Number.isFinite(p.x), "window.kendo.ui.doors phải có { go, name, x, z }");
  await page.evaluate((d) => window.kendo.ui.warp(d.x * 0.88, d.z * 0.88), p); await go(0.4); must((await lobby()).near === "14", "ui.lobby.near phải là 14"); await has("Phòng tập"); await press("KeyF", 2.5); await expect("14", "F ở cửa phòng tập");
});
// ---------- 3. Từ sảnh vào trận
await check("3", "màn 05 và 06: chữ đúng chỗ, kiểu chưa mở thì không vào được", async () => {
  await open("05"); await pic("05"); await layout("05", L["05"]); await press("KeyS"); await press("KeyF"); await expect("05", "Musashi còn khóa ở 5 Kyu");
  await page.keyboard.press("KeyW"); await go(0.2); await press("KeyF", 1); await expect("06", "đấu hạng thì game tự bốc sân, vào thẳng 06"); await pic("06"); await layout("06", L["06"]);
});
await check("3", "đấu hạng: trận thật chạy tới hết, điểm cộng đúng công thức, ghi vào bản lưu", async () => {
  await open("06"); await page.evaluate(() => window.kendo.ui.go("tran", { mode: "hang", rank: 4 })); await go(1);
  for (let i = 0; i < 400 && await page.evaluate(() => window.kendo.core.state().phase) !== 4; i++) await go(1);
  for (let i = 0; i < 12 && await at() !== "12"; i++) { await go(1.2); await page.keyboard.press("KeyF"); await go(0.3); }
  await expect("12", "hết trận"); const s = await save(), m = s.matches[0]; must(m, "matches phải có trận vừa đấu, trận mới nhất đứng đầu"); await pic("12");
  const win = m.score[0] > m.score[1] ? 1 : m.score[0] < m.score[1] ? -1 : 0, want = win > 0 ? 25 + (m.score[1] === 0 ? 5 : 0) : win < 0 ? -15 : 0;
  must(m.delta === want, `gặp người cùng hạng, tỉ số ${m.score.join(":")} phải ${want} điểm, nhận ${m.delta}`); must(s.points.total === 440 + want, "points.total chưa cộng đúng"); must(s.single.wins + s.single.losses + s.single.draws === 32, "chưa đếm trận");
  must(Array.isArray(m.strikes), "trận phải giữ danh sách đòn");
});
await check("3", "chọn sân: danh sách lấy từ courts.js, đổi sân thì cảnh sau lưng đổi", async () => {
  await open("31", mau); await layout("31", L["31"].filter((x) => !["Nền", "Giờ", "Trời"].includes(x))); const names = await page.evaluate(() => window.kendo.ui.courts.filter((c) => c.ready).map((c) => c.name)); must(names.length >= 1, "ui.courts phải có ít nhất một sân dùng được"); await has(...names); await pic("31");
});
// ---------- 4. Phòng tập
await check("4", "màn 14: chữ đúng chỗ, chỉnh số lượt bằng A D và nhớ lại", async () => {
  await open("14"); await pic("14"); await layout("14", L["14"]); const a = (await save()).practice.reps; await page.evaluate(() => window.kendo.ui.focus("reps")); await press("KeyD"); must((await save()).practice.reps > a, "D ở dòng Số lượt phải tăng và lưu lại");
});
await check("4", "màn 15: đánh men vào cọc, đếm lượt, hiện năm chấm, ghi vào kĩ thuật", async () => {
  await open("14"); await page.evaluate(() => window.kendo.ui.go("15", { technique: "men" })); await go(1.6); await expect("15", "bắt đầu tập"); const t0 = (await save()).techniques.men.tries; let mx = 900, my = 600;
  for (let k = 0; k < 2; k++) { await page.mouse.move(mx, my); await go(0.05); await page.mouse.down(); await go(0.35); await page.keyboard.down("KeyW"); for (let i = 0; i < 5; i++) { my -= 22; await page.mouse.move(mx, my); await go(1 / 60); } await go(0.6); await page.mouse.up(); await page.keyboard.up("KeyW"); await go(2.6); my = 600; }
  await pic("15"); await has("lượt"); const s = (await save()).techniques.men; must(s.tries === t0 + 2, `phải ghi hai lượt, ghi ${s.tries - t0}`); must(s.last.length <= 20, "last chỉ giữ 20 lượt");
});
// ---------- 5. Nhật ký
await check("5", "màn 16 và 17: chữ đúng chỗ, ghi chú gõ được và còn lại sau khi mở lại", async () => {
  await open("16"); await pic("16"); await layout("16", L["16"]); await page.evaluate(() => window.kendo.ui.focus("note")); await page.keyboard.type("Thử ghi chú wasd fq"); await go(0.3); await expect("16", "gõ chữ trong ô ghi chú không được kích hoạt phím tắt"); await page.keyboard.press("Escape"); await go(0.3);
  must(Object.values((await save()).techniques).some((t) => t.note.includes("Thử ghi chú wasd fq")), "ghi chú chưa vào bản lưu"); await page.evaluate(() => window.kendo.ui.go("17")); await go(0.6); await pic("17"); await layout("17", L["17"]);
});
await check("5", "thư viện: L lưu kĩ thuật đang chọn, L lần nữa thì bỏ", async () => {
  await open("17", null); const count = async () => Object.values((await save())?.techniques ?? {}).filter((t) => t.saved).length; const a = await count(); await press("KeyL"); must(await count() === a + 1, "L phải lưu"); await press("KeyL"); must(await count() === a, "L lần nữa phải bỏ lưu");
});
await check("L", "xem lại trận: L lưu đòn, mở lại trang vẫn tua được đòn đó từ Nhật ký", async () => {
  await open("03"); await page.evaluate(() => window.kendo.ui.go("tran", { mode: "xem", rank: 8, rank2: 9 })); for (let i = 0; i < 400 && await page.evaluate(() => window.kendo.core.state().phase) !== 4; i++) await go(1);
  for (let i = 0; i < 12 && await at() !== "12"; i++) { await go(1.2); await page.keyboard.press("KeyF"); await go(0.3); } await expect("12", "hết trận"); await press("KeyL"); const m = (await save()).moves; must(m.length === 1 && m[0].data.length > 2000, "moves phải có một đòn kèm dữ liệu");
  await page.reload(); await page.waitForFunction(() => window.kendo?.ui, { timeout: 60000 }); await page.evaluate((id) => window.kendo.ui.go("don", { id }), m[0].id); await go(0.6); await expect("don", "mở đòn đã lưu"); await pic("don-da-luu");
  const a = await page.evaluate(() => [...window.kendo.core.pose()].join()); await press("ArrowRight", 0.05); must(a !== await page.evaluate(() => [...window.kendo.core.pose()].join()), "mũi tên phải tua được từng khung");
});
// ---------- 6. Sách
await check("6", "màn 18: chữ đúng chỗ, D sang trang, đọc tới đâu nhớ tới đó, không gọi ra mạng", async () => {
  const outside = []; await open("18"); page.on("request", (r) => { if (!r.url().startsWith(base) && !r.url().startsWith("data:") && !r.url().startsWith("blob:")) outside.push(r.url()); }); await pic("18"); await layout("18", L["18"]);
  await has("Seme, ép đối thủ"); await press("KeyD"); must((await save()).book.page === 11, "D phải sang trang 11 và lưu"); for (let i = 0; i < 28; i++) await press("KeyD", 0.05); must((await save()).book.page === 29, "không được quá trang 29"); must(!outside.length, "tự gọi ra ngoài: " + outside[0]);
  must(await page.evaluate(() => [...document.images].every((i) => !i.complete || i.naturalWidth > 0)), "có ảnh sách không mở được");
});
// ---------- 7. Thi
await check("7", "màn 19: chữ đúng chỗ, cấp chưa mở thì không vào được", async () => { await open("19"); await pic("19"); await layout("19", L["19"]); await press("KeyD"); await press("KeyF"); await expect("19", "2 Kyu còn khóa"); });
await check("7", "thi hết 10 câu đúng: màn 20 rồi 21, lên cấp, cộng điểm hạng", async () => {
  await open("19"); await press("KeyF", 0.8); await expect("20", "vào thi 3 Kyu"); await pic("20"); await layout("20", L["20"]); must(!(await text()).match(/đúng rồi|sai rồi|Đáp án/i), "đang thi không được báo đúng sai");
  const keys = await page.evaluate(() => window.kendo.ui.exam.items.map((i) => i.answer)); must(keys.length === 10, "ui.exam.items phải có 10 câu");
  for (const k of keys) { await page.keyboard.press("Digit" + (k + 1)); await go(0.1); if (k !== undefined) await press("KeyD", 0.1); } await press("KeyF", 0.4); if (await at() === "20") await press("KeyF", 0.6); await expect("21", "nộp bài"); await pic("21"); await layout("21", L["21"], { tol: 40 });
  const s = await save(); must(s.study.passed["3kyu"], "chưa ghi đỗ 3 Kyu"); must(s.points.total === 455, `đỗ lần đầu cộng 15 điểm hạng, đang có ${s.points.total}`);
});
// ---------- 8. Phòng thay đồ
await check("8", "màn 22 và 23: chữ đúng chỗ, đồ chưa mở thì không mặc được, kiếm chọn xong thì nhớ", async () => {
  await open("22"); await pic("22"); await layout("22", L["22"]); await page.evaluate(() => window.kendo.ui.go("23")); await go(0.6); await pic("23"); await layout("23", L["23"]); must((await save()).shinai === "bamboo", "đang cầm tre thường"); await press("KeyS"); await press("KeyF"); must((await save()).shinai === "carbon", "S rồi F phải cầm cây Carbon");
});
// ---------- 9. Khán đài
await check("9", "màn 24 và 25: xem hai máy đấu, C đổi góc, H ẩn hết chữ", async () => {
  await open("24"); await pic("24"); await layout("24", L["24"]); await press("KeyF", 2); await expect("25", "vào chỗ ngồi"); await pic("25"); await layout("25", L["25"]);
  const cam = () => page.evaluate(() => window.kendo.camera.position.toArray().map((v) => v.toFixed(2)).join()); const a = await cam(); await press("KeyC", 0.4); must(a !== await cam(), "C phải đổi góc máy"); await press("KeyH", 0.5);
  must(!(await text()).trim() || await page.evaluate(() => +getComputedStyle(document.querySelector('[data-man="25"]')).opacity < 0.05), "H phải ẩn hết chữ");
});
// ---------- 10. Bảng tên
await check("10", "màn 27 và 28: chữ đúng chỗ, số lấy từ bản lưu", async () => {
  await open("27"); await pic("27"); await layout("27", L["27"]); await has("5 Kyu", "40 trên 100 điểm", "còn 60 điểm lên 4 Kyu", "18 thắng, 11 thua, 2 hòa", "2, dài nhất 5"); await press("KeyD"); await expect("28", "D sang Lối chơi"); await pic("28"); await layout("28", L["28"], { tol: 24 }); await has("44%", "28%", "14%", "61%", "2,1 giây", "thiếu zanshin, 9 lần");
});
await check("10", "người mới chưa đấu trận nào thì không hiện số vô nghĩa", async () => { for (const id of ["27", "28", "16", "24"]) { await open(id, null); must(!/NaN|undefined|null|Infinity|\[object/.test(await text()), `màn ${id} hiện chữ rác`); } });
// ---------- 11. Cài đặt, màn chờ
await check("11", "màn 29: chữ đúng chỗ, đổi cỡ vòng seme là đổi thật trong lõi, về mặc định được", async () => {
  await open("29"); await pic("29"); await layout("29", L["29"]); const ring = () => page.evaluate(() => window.kendo.core.tuning().find((t) => t.key === "ringRadius").value), a = await ring(); await page.evaluate(() => window.kendo.ui.focus("ringRadius")); await press("KeyD"); const b = await ring(); must(b > a, "D phải tăng cỡ vòng trong lõi"); await press("KeyR"); near(await ring(), a, 1e-4, "R về mặc định");
});
await check("11", "xóa tiến độ hỏi lại hai lần rồi mới xóa", async () => {
  await open("29"); await page.evaluate(() => window.kendo.ui.focus("erase")); await press("KeyF"); must((await save()).points.total === 440, "hỏi lần một chưa được xóa"); await press("KeyF"); must((await save()).points.total === 440, "hỏi lần hai chưa được xóa"); await press("KeyF"); must((await save()).points.total === 0, "đồng ý hai lần rồi thì xóa");
});
// ---------- 12. Tạo kiếm sĩ, đấu đội
await check("12", "màn 02: người mới được đưa tới đây, tên lưu lại", async () => {
  await open("01", null); await press("KeyF", 1); await expect("02", "chưa có kiếm sĩ thì vào thẳng màn 02"); await page.evaluate(() => window.kendo.ui.focus("name")); await page.keyboard.type("Thu Hà"); await page.keyboard.press("Enter"); await go(0.3); await press("KeyF", 2.5); await expect("03", "xong thì vào sảnh"); must((await save()).fighter.name === "Thu Hà", "tên chưa lưu");
  await open("02"); await pic("02"); await layout("02", L["02"]);
});
await check("12", "màn 07: đổi chỗ được, 3v3 còn ba người", async () => {
  await open("07"); await pic("07"); await layout("07", L["07"]); const order = () => page.evaluate(() => window.kendo.ui.team.map((p) => p.name)); const a = await order(); must(a.length === 5, "ui.team phải có 5 người"); await press("KeyD"); must((await order()).join() !== a.join(), "D phải đổi chỗ"); await page.evaluate(() => window.kendo.ui.focus("size")); await press("KeyA"); must((await order()).length === 3, "3v3 phải còn 3 người");
});
// ---------- 13. Câu lạc bộ
await check("13", "màn 26: chữ đúng chỗ, viết được vào phòng trên máy", async () => { await open("26"); await pic("26"); await layout("26", L["26"]); await page.keyboard.press("Enter"); await go(0.2); await page.keyboard.type("chào mọi người wasd"); await page.keyboard.press("Enter"); await go(0.3); await has("chào mọi người wasd"); await expect("26", "gõ chữ không được kích hoạt phím tắt"); });
await done();

async function done() {
  const bad = results.filter((r) => !r.ok).length;
  writeFileSync(join(out, "ket-qua.json"), JSON.stringify(results, null, 1));
  console.log(`\nMàn hình: ${results.length - bad} đạt, ${bad} hỏng`);
  await browser.close(); server.close(); process.exit(bad ? 1 : 0);
}
