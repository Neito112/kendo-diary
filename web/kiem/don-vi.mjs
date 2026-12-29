// Chấm bài, phần không cần trình duyệt. Chạy: cd web && npm run cham:donvi
// Người nhận việc không sửa thư mục web/kiem. Mỗi dòng in ra DAT hoặc HONG, cuối cùng là số đếm.
import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import vm from "node:vm";

const web = new URL("../", import.meta.url), root = new URL("../../", import.meta.url);
// Không đặt MUC thì chạy các mục của đợt đang làm, ghi ở dot.json. MUC=tat-ca là chạy hết.
const dot = JSON.parse(readFileSync(new URL("dot.json", import.meta.url), "utf8")), muc = process.env.MUC ?? [...dot.muc, ...dot.donvi].join();
const only = process.env.TU_SOI || muc === "tat-ca" ? null : muc.split(",");
let ok = 0, bad = 0;
const check = async (item, name, fn) => {
  if (only && !only.includes(item)) return;
  let why = "";
  try { const r = await fn(); if (r !== undefined && r !== true) why = String(r); } catch (e) { why = e.message.split("\n")[0]; }
  if (why) bad++; else ok++;
  console.log(`${why ? "HONG" : "DAT "} [${item}] ${name}${why ? ": " + why : ""}`);
};
const same = (a, b, what = "") => JSON.stringify(a) === JSON.stringify(b) || `${what} cần ${JSON.stringify(b)}, nhận ${JSON.stringify(a)}`;
const all = (...r) => r.find((x) => x !== true && x !== undefined) ?? true;
const load = (f) => import(new URL("src/" + f, web));
const json = (f) => JSON.parse(readFileSync(new URL("src/data/" + f, web), "utf8"));
const old = createRequire(import.meta.url)("../../ban-cu/points.js");
const mau = JSON.parse(readFileSync(new URL("mau.json", import.meta.url), "utf8"));
const oldData = (f, key) => { const window = {}; vm.runInNewContext(readFileSync(new URL("ban-cu/" + f, root), "utf8"), { window }); return JSON.parse(JSON.stringify(window[key])); };

// ---------- 1. Dữ liệu lưu
await check("1", "save.js: bản mới tinh có đủ mọi nhánh của mẫu", async () => {
  const { SAVE_KEY, fresh } = await load("save.js"), f = fresh();
  return all(same(SAVE_KEY, "kendo-nhat-ky"), same(Object.keys(f).sort(), Object.keys(mau).sort()), same(f.points.total, 0), same(f.v, 1));
});
await check("1", "save.js: đọc mẫu ra đúng như cũ, ghi rồi đọc lại không đổi", async () => {
  const { parse } = await load("save.js"), a = parse(JSON.stringify(mau));
  return all(same(a, mau), same(parse(JSON.stringify(a)), a));
});
await check("1", "save.js: dữ liệu hỏng hay thiếu không làm sập", async () => {
  const { parse, fresh } = await load("save.js"), f = fresh();
  for (const t of [null, "", "{", "[]", "3", '{"v":1}', '{"v":1,"points":null,"matches":{}}']) { const s = parse(t); if (Object.keys(s).sort().join() !== Object.keys(f).sort().join() || !Array.isArray(s.matches) || s.points.total !== 0) return "sai với " + t; }
  return same(parse('{"v":1,"points":{"total":250},"la":1}').points.total, 250);
});
// ---------- 1. Hạng và điểm, y công thức của bản 2D
await check("1", "progress.js: hạng theo tổng điểm khớp ban-cu/points.js", async () => {
  const { rankOf } = await load("progress.js");
  for (let t = 0; t <= 1300; t += 7) { const a = rankOf(t), b = old.rankFromPoints(t); const r = same([a.index, a.name, a.inTier, a.toNext], [b.index, b.name, b.pointsInTier, b.pointsToNext], `tổng ${t}:`); if (r !== true) return r; }
});
await check("1", "progress.js: điểm một trận cá nhân và đấu đội khớp ban-cu/points.js", async () => {
  const { singlePoints, teamPoints } = await load("progress.js");
  for (const won of [true, false, null]) for (const shutout of [true, false]) for (let me = 0; me < 12; me++) for (let op = 0; op < 12; op++) {
    const r = same(singlePoints({ won, shutout, mine: me, opp: op }), old.pointsForSingle({ won, shutout, myRankIdx: me, oppRankIdx: op }).delta, `thắng ${won}, hạng ${me} gặp ${op}:`); if (r !== true) return r;
  }
  for (const bout of ["win", "draw", "loss"]) for (const teamWon of [true, false]) for (const shutout of [true, false]) for (const decisive of [true, false]) {
    const r = same(teamPoints({ bout, teamWon, shutout, decisive }), old.pointsForTeam({ bout, teamWon, shutout, decisive }).delta, `${bout}:`); if (r !== true) return r;
  }
});
// ---------- 5. Kĩ thuật
await check("5", "techniques.js: mỗi kĩ thuật trỏ đúng vào lõi", async () => {
  const { TECHNIQUES } = await load("data/techniques.js"), { loadCore } = await load("core.js");
  const core = await loadCore(readFileSync(new URL("choi/kendo.wasm", root))), demos = core.demos().map((d) => d.name), ids = new Set();
  for (const t of TECHNIQUES) {
    if (ids.has(t.id)) return "trùng id " + t.id; ids.add(t.id);
    if (!/^[a-z0-9-]+$/.test(t.id)) return "id lạ " + t.id;
    if (!t.name || !t.text || !t.group || !t.drag || !t.foot) return t.id + " thiếu chữ";
    if (t.counter >= 0 && core.counterName(t.counter) !== t.name) return `${t.id}: lõi gọi là ${core.counterName(t.counter)}, bảng ghi ${t.name}`;
    if (t.demo != null && !demos.includes(t.demo)) return `${t.id}: lõi không có động tác mẫu ${t.demo}`;
    if (t.page != null && !(t.page >= 1 && t.page <= 29)) return t.id + " sai trang sách";
  }
  for (const id of ["men", "kote", "dou", "hidari-dou", "tsuki", "debana-men", "debana-kote", "hiki-men", "hiki-kote", "hiki-dou", "kote-men", "men-kaeshi-men", "men-kaeshi-dou", "kote-kaeshi-kote", "kote-suriage-men", "dou-uchiotoshi-men", "dou-kaeshi-men"]) if (!ids.has(id)) return "thiếu " + id;
});
await check("5", "techniques.js: mức thuần thục tính từ 20 lượt gần nhất", async () => {
  const { mastery } = await load("data/techniques.js"), n = (k) => mastery([...Array(k).fill(31), ...Array(20 - k).fill(15)]);
  return same([0, 2, 3, 5, 6, 9, 10, 13, 14, 17, 18, 20].map(n), [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5]);
});
await check("L", "lõi: lưu một đòn rồi nạp lại, tua ra đúng từng khung", async () => {
  const { loadCore, PHASE } = await load("core.js"), bytes = readFileSync(new URL("choi/kendo.wasm", root)), core = await loadCore(bytes);
  if (!core.reelExport || !core.reelImport) return "chưa có core.reelExport và core.reelImport";
  core.start(3, 8, 9, 46, 0);
  for (let t = 0; t < 400 && core.state().phase !== PHASE.Over; t += 1 / 60) { core.step(1 / 60); while (core.event()); }
  const list = core.reel(), film = (c, m) => [-0.9, -0.31, 0, 0.12, 0.5, -0.6].map((r) => { c.reelSeek(r, 0); return [...c.pose()].map((v) => +v.toFixed(5)); });
  if (list.length < 3) return "trận mẫu phải có vài đòn";
  const other = await loadCore(bytes);
  for (const m of [list[0], list.at(-1)]) {
    core.reelOpen(m.i, 0, 1); const a = film(core, m), data = core.reelExport(m.i); core.reelClose();
    if (!(data instanceof Uint8Array) || data.length < 2000 || data.length > 40000) return "gói lưu nặng " + data?.length;
    if (!other.reelImport(data)) return "không nạp lại được";
    const [w] = other.reel(); other.reelOpen(w.i, 0, 1); const b = film(other, w); other.reelClose();
    if (JSON.stringify(a) !== JSON.stringify(b)) return "tua lại lệch so với lúc đấu";
    const broken = data.slice(); broken[0] ^= 255; if (other.reelImport(broken)) return "gói hỏng mà vẫn nhận";
    if (other.reelImport(data.slice(0, 900))) return "gói cụt mà vẫn nhận";
  }
});
// ---------- 6. Sách và 7. Thi
await check("6", "book.json: đủ 29 trang, chữ y bản cũ, ảnh có thật", async () => {
  const a = json("book.json"), b = oldData("book-data.js", "KF_BOOK"), strip = (h) => h.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (a.pages.length !== 29 || b.pages.length !== 29) return "có " + a.pages.length + " trang";
  for (let i = 0; i < 29; i++) {
    if (a.pages[i].title !== b.pages[i].title || strip(a.pages[i].html) !== strip(b.pages[i].html)) return `trang ${i + 1} khác bản cũ`;
    if (/<script|on\w+=|javascript:/i.test(a.pages[i].html)) return `trang ${i + 1} có mã chạy`;
    for (const [, src] of a.pages[i].html.matchAll(/src="([^"]+)"/g)) if (!existsSync(new URL(src, new URL("choi/", root)))) return `trang ${i + 1} trỏ tới ảnh không có: ${src}`;
  }
});
await check("7", "questions.json: đủ 70 câu, y bản cũ", () => {
  const a = json("questions.json"), b = oldData("study-questions.js", "KF_QUESTIONS");
  return all(same(a.questions.length, 70), same(a.questions, b.questions, "câu hỏi:"), same(a.levels.map((l) => l.id), b.levels.map((l) => l.id)));
});
await check("7", "exam.js: đề, số câu cần đúng, xếp câu", async () => {
  const { LEVELS, DIFFS, needed, makeExam } = await load("exam.js"), q = json("questions.json").questions;
  let r = all(same(LEVELS.map((l) => [l.id, l.nq, l.minutes]), [["6kyu", 5, 5], ...["5kyu", "4kyu", "3kyu", "2kyu", "1kyu"].map((l) => [l, 10, 10]), ...["1dan", "2dan", "3dan", "4dan", "5dan"].map((l) => [l, 10, 15])]),
    same(DIFFS.map((d) => [d.id, d.n, d.minutes, d.points]), [["easy", 10, 10, 10], ["medium", 20, 20, 20], ["hard", 30, 30, 30]]), same([5, 10, 20, 30].map(needed), [4, 7, 14, 21]));
  if (r !== true) return r;
  let s = 7; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (const l of [...LEVELS.map((l) => ({ level: l.id, n: l.nq })), ...DIFFS.map((d) => ({ diff: d.id, n: d.n }))]) {
    const e = makeExam(q, l, rnd);
    if (e.items.length !== l.n || new Set(e.items.map((x) => x.id)).size !== l.n) return `đề ${l.level ?? l.diff} có ${e.items.length} câu hoặc trùng câu`;
    for (const x of e.items) { const o = q.find((y) => y.id === x.id); if (x.options[x.answer] !== o.options[o.answer] || [...x.options].sort().join() !== [...o.options].sort().join()) return "đảo đáp án sai ở " + x.id; }
  }
});
await check("7", "exam.js: đỗ thì ghi cấp, điểm và chỉ cộng điểm hạng một lần; dan chỉ thi Chủ nhật", async () => {
  const { finishExam, gate } = await load("exam.js"), sun = new Date(2027, 0, 3, 10), mon = new Date(2027, 0, 4, 10);
  const s = structuredClone(mau), before = s.points.total, a = finishExam(s, { level: "3kyu" }, { right: 8, total: 10 }, mon);
  let r = all(same(a.passed, true), same(!!s.study.passed["3kyu"], true), same(s.points.total > before, true, "điểm hạng tăng"));
  if (r !== true) return r;
  const mid = s.points.total; finishExam(s, { level: "3kyu" }, { right: 10, total: 10 }, mon);
  const t = structuredClone(mau); const f = finishExam(t, { level: "3kyu" }, { right: 6, total: 10 }, mon);
  const d = structuredClone(mau); Object.assign(d.study.passed, { "3kyu": "x", "2kyu": "x", "1kyu": "x" }); d.study.studyPoints = 100;
  return all(same(s.points.total, mid, "thi lại không cộng nữa:"), same(f.passed, false), same(!!t.study.passed["3kyu"], false), same(gate(mau, "3kyu", mon).ok, true), same(gate(mau, "2kyu", mon).ok, false, "chưa đỗ cấp trước:"),
    same(gate(d, "1dan", mon).ok, false, "thứ Hai:"), same(gate(d, "1dan", sun).ok, true, "Chủ nhật, đủ điểm:"), same(gate({ ...d, study: { ...d.study, studyPoints: 99 } }, "1dan", sun).ok, false, "thiếu điểm học:"));
});
console.log(`\nĐơn vị: ${ok} đạt, ${bad} hỏng`);
process.exitCode = bad ? 1 : 0;
