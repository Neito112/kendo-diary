// Chụp Men 0,73/0,95s: node kich-ban/rig/chup-men.mjs (sau npm ci trong web/, cần Chrome: CHROME=/duong/dan/chrome)
import { createServer } from "node:http"; import { readFileSync } from "node:fs"; import { extname, join } from "node:path"; import { fileURLToPath } from "node:url";
import puppeteer from "../../web/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js";
const goc = fileURLToPath(new URL("../../", import.meta.url));
const sv = createServer((q, p) => { try { const f = join(goc, decodeURIComponent(q.url.split("?")[0])), b = readFileSync(f); p.writeHead(200, { "content-type": { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".wasm": "application/wasm" }[extname(f)] ?? "application/octet-stream" }); p.end(b); } catch { p.writeHead(404); p.end(); } }).listen(8139);
const br = await puppeteer.launch({ executablePath: process.env.CHROME ?? "/usr/bin/google-chrome", headless: true, args: ["--no-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"], defaultViewport: { width: 1600, height: 900 } });
const pg = await br.newPage(); pg.on("pageerror", (e) => console.log("LỖI", e.message));
await pg.goto("http://localhost:8139/kich-ban/rig/chup-men.html"); await pg.waitForFunction("window.xong", { timeout: 120000 });
await pg.screenshot({ path: join(goc, "kich-ban/rig/men-073-095.jpg"), type: "jpeg", quality: 88 });
console.log("đã chụp kich-ban/rig/men-073-095.jpg"); await br.close(); sv.close();
