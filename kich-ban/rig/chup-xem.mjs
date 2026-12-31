// Chụp xem.html bằng Chrome headless thật qua CDP thuần (không puppeteer, không chiếm màn hình).
// Chạy từ gốc repo: CHROME=<chrome> node kich-ban/rig/chup-xem.mjs dem-gian:1,6.3,10 ngui-kote:2,6.4
// Ảnh ra kich-ban/rig/anh-xem/<ma>-<giay>.png ; chờ window.datGiay + 2 khung render mới chụp, in lỗi console.
import { createServer } from "node:http"; import { readFile, mkdir, writeFile } from "node:fs/promises"; import { extname, join, normalize } from "node:path"; import { spawn } from "node:child_process"; import { tmpdir } from "node:os";
const GOC = new URL("../../", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"), RA = join(GOC, "kich-ban/rig/anh-xem");
const MIME = { ".html": "text/html", ".mjs": "text/javascript", ".js": "text/javascript", ".json": "application/json", ".glb": "model/gltf-binary" };
const sv = createServer(async (req, res) => { try { const p = normalize(join(GOC, decodeURIComponent(new URL(req.url, "http://x").pathname))); const b = await readFile(p); res.writeHead(200, { "content-type": MIME[extname(p)] ?? "application/octet-stream" }); res.end(b); } catch { res.writeHead(404); res.end("404"); } });
await new Promise((r) => sv.listen(0, "127.0.0.1", r)); const cong = sv.address().port;
await mkdir(RA, { recursive: true });
const exe = process.env.CHROME ?? "/opt/meta-chromium/chrome", CDP = 18742;
const chrome = spawn(exe, ["--headless=new", "--disable-gpu", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--no-sandbox", "--hide-scrollbars", "--window-size=960,720", `--remote-debugging-port=${CDP}`, `--user-data-dir=${join(tmpdir(), "kendo-rig-chrome")}`, "about:blank"], { stdio: ["ignore", "pipe", "pipe"] });
let logChrome = ""; chrome.stderr.on("data", (d) => logChrome += d);
const cho = (ms) => new Promise((r) => setTimeout(r, ms));
let wsUrl = null;
for (let i = 0; i < 100 && !wsUrl; i++) { try { const ds = await (await fetch(`http://127.0.0.1:${CDP}/json/list`)).json(); wsUrl = ds.find((x) => x.type === "page")?.webSocketDebuggerUrl; } catch {} if (!wsUrl) await cho(200); }
if (!wsUrl) { console.log("HONG khong noi CDP", logChrome.slice(-800)); chrome.kill(); sv.close(); process.exit(1); }
const ws = new WebSocket(wsUrl); await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let id = 0; const dangCho = new Map(), loi = [];
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && dangCho.has(m.id)) { dangCho.get(m.id)(m); dangCho.delete(m.id); } if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error") loi.push(m.params.args.map((a) => a.value ?? a.description ?? "").join(" ")); if (m.method === "Runtime.exceptionThrown") loi.push(m.params.exceptionDetails.text); };
const goi = (method, params = {}) => new Promise((r) => { const i = ++id; dangCho.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const danhGia = async (expr) => { const m = await goi("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); if (m.result?.exceptionDetails) throw new Error(JSON.stringify(m.result.exceptionDetails)); return m.result?.result?.value; };
await goi("Page.enable"); await goi("Runtime.enable"); await goi("Emulation.setDeviceMetricsOverride", { width: 960, height: 720, deviceScaleFactor: 1, mobile: false });
let hong = 0;
for (const arg of process.argv.slice(2)) {
  const [ma, ts] = arg.split(":"), giay = (ts ?? "1").split(",").map(Number); loi.length = 0;
  await goi("Page.navigate", { url: `http://127.0.0.1:${cong}/kich-ban/xem.html?ma=${ma}` });
  let san = false; for (let i = 0; i < 150; i++) { if (await danhGia("typeof window.datGiay==='function'")) { san = true; break; } await cho(200); }
  if (!san) { hong++; console.log(ma, "HONG khong san sang", loi.join(" ;; ")); continue; }
  for (const t of giay) {
    await danhGia(`window.datGiay(${t}); new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,120))))`);
    const m = await goi("Page.captureScreenshot", { format: "png" });
    const ten = `${ma}-${String(t).replace(".", "_")}.png`, buf = Buffer.from(m.result.data, "base64");
    await writeFile(join(RA, ten), buf);
    const gio = await danhGia("document.getElementById('gio').textContent"), loiTrang = await danhGia("document.getElementById('loi').textContent");
    console.log(ma, t, "-> kich-ban/rig/anh-xem/" + ten, buf.length, "byte | gio:", gio, loiTrang ? "| loiTrang: " + loiTrang : "");
    if (buf.length < 20000 || loiTrang) hong++;
  }
  if (loi.length) { hong++; console.log(ma, "LOI CONSOLE:", loi.join(" ;; ")); }
}
ws.close(); chrome.kill(); sv.close(); console.log(hong ? `HONG ${hong}` : "chup xong, khong loi console"); process.exit(hong ? 1 : 0);
