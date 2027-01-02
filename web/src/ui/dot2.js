// Đợt 2: phòng tập 14/15, Nhật ký 16, thư viện 17, sách 18, phòng thi 19/20/21.
// Bố cục theo docs/man-hinh/14-21.html; dữ liệu thật thay chữ ví dụ.
import { TECHNIQUES, techniqueById, mastery } from "../data/techniques.js";
import { el, head, hintBar, place, px } from "./parts.js";

export const DRILLS = [
  { id: "tudo", name: "Đánh cọc rơm tự do" },
  { id: "do", name: "Tập đỡ, cọc thay bằng người máy" },
  { id: "bophap", name: "Bộ pháp và fumikomi" },
  { id: "suburi", name: "Suburi 100 lượt" },
];
export const drillName = (id) => DRILLS.find((d) => d.id === id)?.name ?? id;

// Kĩ thuật đã lưu, lần tập gần nhất đứng đầu.
export function savedTechniques(ui, by = "at") {
  return Object.entries(ui.data.techniques ?? {})
    .filter(([, r]) => r?.saved)
    .map(([id, rec]) => ({ tech: techniqueById(id), rec }))
    .filter((x) => x.tech)
    .sort((a, b) => String(b.rec[by] || b.rec.at || b.rec.savedAt || "").localeCompare(String(a.rec[by] || a.rec.at || a.rec.savedAt || "")));
}
export function techRecord(ui, id) {
  const all = ui.data.techniques ?? (ui.data.techniques = {});
  return all[id] ?? (all[id] = { saved: false, savedAt: "", note: "", noteAt: "", tries: 0, full: 0, last: [], at: "" });
}
export function relDay(iso) {
  if (!iso) return "";
  const d = new Date(iso), now = new Date();
  const day = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate());
  const diff = Math.round((day(now) - day(d)) / 86400000);
  if (diff <= 0) return "hôm nay";
  if (diff === 1) return "hôm qua";
  if (diff < 7) return `${diff} ngày trước`;
  return `${d.getDate()}/${d.getMonth() + 1}`;
}

// ---------- Màn 14: chọn bài tập
const SETTINGS = [
  { key: "reps", name: "Số lượt", values: [5, 10, 20, 30, 50, 0], show: (v) => v === 0 ? "không giới hạn" : String(v) },
  { key: "speed", name: "Nhịp cọc", values: [0.5, 0.7, 1], show: (v) => v === 1 ? "thật, 1×" : `chậm, ${String(v).replace(".", ",")}×` },
  { key: "cue", name: "Báo hướng", values: [true, false], show: (v) => v ? "có" : "không" },
  { key: "slow", name: "Quay chậm khi hỏng", values: [true, false], show: (v) => v ? "có" : "không" },
  { key: "keys", name: "Hiện phím đang bấm", values: [true, false], show: (v) => v ? "có" : "không" },
];

export function build14(ui) {
  const s = ui.section("14");
  s.append(head("Phòng tập", "稽古"));
  ui.p14 = { col: 0, i: 0, lastLeft: 0, left: [] };
  ui.p14savedLabel = place(el("p", "man-group", "Từ Nhật ký của tôi"), 96, 203);
  ui.p14saved = place(el("div", "p14-list"), 96, 239, 500);
  ui.p14drillLabel = place(el("p", "man-group", "Bài nền"), 96, 492);
  ui.p14drills = place(el("div", "p14-list"), 96, 525, 500);
  ui.p14setLabel = place(el("p", "man-group", "Bài này"), 1354, 252);
  ui.p14settings = place(el("div", "p14-settings"), 1354, 282, 470);
  s.append(ui.p14savedLabel, ui.p14saved, ui.p14drillLabel, ui.p14drills, ui.p14setLabel, ui.p14settings);
  s.append(hintBar([["N", "Mở Nhật ký"], ["F", "Bắt đầu"], ["Esc", "Về sảnh"]]));
}

export function paint14(ui) {
  const saved = savedTechniques(ui, "savedAt").slice(0, 6);
  const left = [
    ...(saved.length ? saved.map(({ tech, rec }) => ({ kind: "tech", id: tech.id, name: tech.name, right: `${rec.tries ?? 0} lượt`, sub: tech.drag }))
      : [{ kind: "empty", id: "empty", name: "Chưa lưu kĩ thuật nào", sub: "F mở thư viện kĩ thuật" }]),
    ...DRILLS.map((d) => ({ kind: "drill", id: d.id, name: d.name })),
  ];
  ui.p14.left = left;
  ui.p14.i = Math.min(ui.p14.i, (ui.p14.col === 0 ? left.length : SETTINGS.length) - 1);
  const row = (r, k) => {
    const on = ui.p14.col === 0 && ui.p14.i === k;
    const e = el("div", "man-row p14-row" + (on ? " on" : "") + (on && r.sub ? " has-sub" : ""));
    const line = el("div", "man-line");
    line.append(el("span", "man-name", r.name));
    if (r.right) { const right = el("span", "man-right", r.right); right.style.color = "var(--gold)"; line.append(right); }
    e.append(line);
    if (r.sub) e.append(el("p", "man-row-sub", r.sub));
    e.onmouseenter = () => { ui.p14.col = 0; ui.p14.i = k; ui.p14.lastLeft = k; paint14(ui); };
    e.onclick = () => start14(ui);
    return e;
  };
  const nSaved = left.length - DRILLS.length;
  ui.p14saved.replaceChildren(...left.slice(0, nSaved).map(row));
  // Danh sách đã lưu dài hơn ba dòng thì cuộn trong khung của nó, bài nền đứng yên.
  const viewH = 98 + 60 * (Math.min(nSaved, 3) - 1);
  ui.p14saved.style.height = px(viewH);
  ui.p14saved.style.overflow = "hidden";
  const sel = ui.p14.col === 0 ? ui.p14.i : ui.p14.lastLeft;
  if (sel < nSaved) {
    const top = sel === 0 ? 0 : 98 + 60 * (sel - 1);
    ui.p14saved.scrollTop = Math.max(0, top + (sel === 0 ? 98 : 60) - viewH);
  }
  const drillY = 239 + viewH + 35;
  ui.p14drillLabel.style.top = px(drillY);
  ui.p14drills.style.top = px(drillY + 33);
  ui.p14drills.replaceChildren(...left.slice(nSaved).map((r, k) => row(r, nSaved + k)));
  ui.p14settings.replaceChildren(...SETTINGS.map((set, k) => {
    const on = ui.p14.col === 1 && ui.p14.i === k;
    const e = el("div", "p14-set" + (on ? " on" : ""));
    e.append(el("span", "p14-set-name", set.name),
      el("span", "p14-set-value", `‹ ${set.show(ui.data.practice[set.key])} ›`));
    e.onmouseenter = () => { ui.p14.col = 1; ui.p14.i = k; paint14(ui); };
    e.onclick = () => changeSetting(ui, k, 1);
    return e;
  }));
}

function changeSetting(ui, k, d) {
  const set = SETTINGS[k], cur = ui.data.practice[set.key];
  const i = Math.max(0, set.values.indexOf(cur));
  const v = set.values[(i + d + set.values.length) % set.values.length];
  ui.save({ practice: { [set.key]: v } });
  paint14(ui);
}
function start14(ui) {
  const r = ui.p14.left[ui.p14.col === 0 ? ui.p14.i : ui.p14.lastLeft];
  if (!r || r.kind === "empty") { ui.go("17"); return; }
  ui.go("15", r.kind === "tech" ? { technique: r.id } : { drill: r.id });
}
export function focus14(ui, key) {
  const si = SETTINGS.findIndex((s) => s.key === key);
  if (si >= 0) { ui.p14.col = 1; ui.p14.i = si; paint14(ui); return true; }
  const li = ui.p14.left.findIndex((r) => r.id === key);
  if (li >= 0) { ui.p14.col = 0; ui.p14.i = li; ui.p14.lastLeft = li; paint14(ui); return true; }
  return false;
}
export function key14(ui, e) {
  const total = ui.p14.left.length + SETTINGS.length;
  const pos = ui.p14.col === 0 ? ui.p14.i : ui.p14.left.length + ui.p14.i;
  const move = (d) => {
    const p = (pos + d + total) % total;
    if (p < ui.p14.left.length) { ui.p14.col = 0; ui.p14.i = p; ui.p14.lastLeft = p; }
    else { ui.p14.col = 1; ui.p14.i = p - ui.p14.left.length; }
    paint14(ui);
  };
  if (e.code === "KeyW" || e.code === "ArrowUp") { move(-1); return true; }
  if (e.code === "KeyS" || e.code === "ArrowDown") { move(1); return true; }
  if (e.code === "KeyA" || e.code === "ArrowLeft") { if (ui.p14.col === 1) changeSetting(ui, ui.p14.i, -1); return true; }
  if (e.code === "KeyD" || e.code === "ArrowRight") { if (ui.p14.col === 1) changeSetting(ui, ui.p14.i, 1); return true; }
  if ((e.code === "KeyF" || e.code === "Enter") && !e.repeat) { start14(ui); return true; }
  if (e.code === "KeyN" && !e.repeat) { ui.go("16"); return true; }
  return false;
}

// ---------- Màn 15: lớp chữ trên sân tập (luật tập nằm ở main.js)
export function build15(ui) {
  const s = ui.section("15", "man-plain");
  const top = place(el("div", "p15-top"), 560, 30, 800);
  ui.p15title = el("div", "p15-title", "");
  ui.p15count = el("div", "p15-count", "");
  ui.p15task = el("div", "p15-task", "");
  top.append(ui.p15title, ui.p15count, ui.p15task);
  ui.p15recent = place(el("div", "p15-recent"), 1450, 170, 374);
  const bottom = place(el("div", "p15-bottom"), 460, 838, 1000);
  ui.p15sentence = el("div", "p15-sentence", "");
  ui.p15sub = el("div", "p15-sub", "");
  bottom.append(ui.p15sentence, ui.p15sub);
  ui.p15summary = place(el("div", "p15-summary"), 660, 330, 600);
  ui.p15summary.hidden = true;
  s.append(top, ui.p15recent, bottom, ui.p15summary);
}

export function paint15(ui, st) {
  ui.p15title.textContent = st.title;
  ui.p15count.textContent = st.target === Infinity
    ? `lượt ${st.done}, đạt ${st.full}`
    : `lượt ${Math.min(st.done + (st.summary ? 0 : 1), st.target)} / ${st.target}, đạt ${st.full}`;
  ui.p15task.textContent = st.task ?? "";
  ui.p15sentence.textContent = st.sentenceT > 0 ? st.sentence : "";
  ui.p15sub.textContent = st.sentenceT > 0 ? (st.sub ?? "") : "";
  ui.p15recent.replaceChildren(...st.recent.slice(-5).reverse().map((r) => {
    const row = el("div", "p15-rep");
    const dots = el("span", "p15-dots");
    for (let i = 0; i < 5; i++) dots.append(el("i", (r.flags >> i) & 1 ? "on" : ""));
    row.append(dots, el("span", "p15-word", r.word));
    return row;
  }));
  ui.p15summary.hidden = !st.summary;
  if (st.summary) {
    ui.p15summary.replaceChildren(
      el("div", "p15-sum-title", "Xong bài"),
      el("p", "man-note", `Đạt ${st.full} trên ${st.done} lượt.`),
      el("p", "man-note", st.topError ? `Lỗi hay gặp nhất: ${st.topError}` : "Không có lỗi nào nổi bật."),
      el("p", "man-note", "F Tập lại · Esc Về phòng tập"),
    );
  }
}
export { mastery };

// ---------- Sổ giấy dùng chung cho Nhật ký 16 và Sách 18
import BOOK from "../data/book.json";
export const bookTitle = (n) => (BOOK.pages[n - 1]?.title ?? "").replaceAll(" — ", ", ");
export function paperSpread(s) {
  const book = place(el("div", "paper-book"), 330, 92, 1240);
  const left = el("div", "paper-page left"), right = el("div", "paper-page right");
  book.append(left, right, el("div", "paper-spine"));
  s.append(book);
  return { left, right };
}
function dots(flags) {
  const d = el("span", "p15-dots");
  for (let i = 0; i < 5; i++) d.append(el("i", (flags >> i) & 1 ? "on" : ""));
  return d;
}
const escDate = (iso) => { const d = new Date(iso); return `${d.getDate()}/${d.getMonth() + 1}`; };

// ---------- Màn 16: Nhật ký của tôi, bốn trang
const J_PAGES = ["Kĩ thuật đã lưu", "Các trận đã đấu", "Trang sách đánh dấu", "Ngày tháng tập"];
export function build16(ui) {
  const s = ui.section("16", "man-plain");
  const { left, right } = paperSpread(s); // tiêu đề trang đứng trước mục lục trong DOM như bản vẽ
  ui.j16left = left; ui.j16right = right;
  const nav = place(el("div", "book-nav"), 60, 175, 240);
  nav.append(el("div", "book-nav-title", "Nhật ký của tôi"));
  ui.j16tabs = J_PAGES.map((name, i) => {
    const t = el("div", "book-nav-item", name);
    t.onclick = () => { ui.j16.page = i; ui.j16.i = 0; paint16(ui); };
    nav.append(t);
    return t;
  });
  s.append(nav);
  ui.j16hints = el("div");
  s.append(ui.j16hints);
  ui.j16 = { page: 0, i: 0, editing: false, deleteArmed: null, month: 0, noteTimer: 0 };
}
function j16rows(ui) {
  const p = ui.j16.page;
  if (p === 0) return savedTechniques(ui);
  if (p === 1) return [...(ui.data.matches ?? []), ...(ui.data.moves ?? [])];
  if (p === 2) return [...(ui.data.book.marks ?? [])].sort((a, b) => a - b);
  return [];
}
export function paint16(ui) {
  const j = ui.j16, rows = j16rows(ui);
  j.i = Math.max(0, Math.min(j.i, Math.max(0, rows.length - 1)));
  ui.j16tabs.forEach((t, i) => t.classList.toggle("on", i === j.page));
  const L = ui.j16left, R = ui.j16right;
  L.replaceChildren(el("h2", "paper-title", J_PAGES[j.page]));
  R.replaceChildren();
  const list = el("div", "paper-list");
  L.append(list);
  if (j.page === 0) paint16tech(ui, rows, list, R);
  else if (j.page === 1) paint16matches(ui, rows, list, R);
  else if (j.page === 2) paint16marks(ui, rows, list, R);
  else paint16calendar(ui, list, R);
  const hints = [
    [["A D", "Trang trước"], ["F", "Tập"], ["B", "Sách"], ["T", "Thư viện"], ["Esc", "Về sảnh"]],
    [["A D", "Trang"], ["F", "Mở đòn"], ["Esc", "Về sảnh"]],
    [["A D", "Trang"], ["F", "Mở trang"], ["Esc", "Về sảnh"]],
    [["A D", "Trang"], ["W S", "Tháng"], ["Esc", "Về sảnh"]],
  ][j.page];
  ui.j16hints.replaceChildren(hintBar(hints));
}
function paperRow(name, sub, right, on, onclick) {
  const r = el("div", "paper-row" + (on ? " on" : ""));
  const main = el("div", "paper-row-main");
  main.append(el("div", "paper-row-name", name));
  if (sub) main.append(el("div", "paper-row-sub", sub));
  r.append(main);
  if (right) r.append(el("div", "paper-row-right", right));
  if (onclick) r.onclick = onclick;
  return r;
}
function paint16tech(ui, rows, list, R) {
  const j = ui.j16;
  if (!rows.length) list.append(el("p", "paper-note", "Chưa lưu kĩ thuật nào"));
  rows.forEach(({ tech, rec }, i) => {
    list.append(paperRow(tech.name, tech.drag, relDay(rec.at || rec.savedAt), i === j.i,
      () => { j.i = i; paint16(ui); }));
  });
  const tRow = el("div", "paper-foot-row");
  const kbd = el("kbd", "", "T");
  tRow.append(kbd, el("span", "", "Thêm từ thư viện kĩ thuật"));
  tRow.onclick = () => ui.go("17", { technique: rows[j.i]?.tech.id, from: "16" });
  ui.j16left.append(tRow);
  const cur = rows[j.i];
  if (!cur) {
    R.append(el("p", "paper-note", "Lưu một kĩ thuật từ thư viện, nó sẽ nằm ở đây cùng ghi chú của bạn."));
    return;
  }
  const { tech, rec } = cur;
  const head = el("div", "paper-detail-head");
  head.append(el("span", "paper-detail-name", tech.name), el("span", "paper-kanji", tech.kanji));
  R.append(head, el("p", "paper-text", tech.text));
  const rowsEl = el("div", "paper-rows");
  const addRow = (k, v) => { const r = el("div", "paper-kv"); r.append(el("span", "paper-k", k)); if (typeof v === "string") r.append(el("span", "paper-v", v)); else r.append(v); rowsEl.append(r); };
  addRow("Kéo chuột", tech.drag);
  addRow("Chân", tech.foot);
  addRow("Đã tập", `${rec.tries ?? 0} lượt, trúng đủ điều kiện ${rec.full ?? 0}`);
  const m = mastery(rec.last ?? []);
  const md = el("span", "paper-mastery");
  for (let i = 0; i < 5; i++) md.append(el("i", i < m ? "on" : ""));
  md.append(el("span", "", rec.at ? `tập gần nhất ${relDay(rec.at)}` : "chưa tập"));
  addRow("Thuần thục", md);
  R.append(rowsEl);
  R.append(el("p", "paper-note-label", `Ghi chú của tôi${rec.noteAt ? ", " + escDate(rec.noteAt) : ""}`));
  const note = el("div", "paper-note-edit");
  note.textContent = rec.note || "";
  note.dataset.empty = rec.note ? "" : "Chưa ghi gì. Enter để viết.";
  note.onclick = () => startNote(ui);
  note.oninput = () => {
    if (note.textContent.length > 400) note.textContent = note.textContent.slice(0, 400);
    clearTimeout(j.noteTimer);
    j.noteTimer = setTimeout(() => saveNote(ui, false), 1000);
  };
  ui.j16note = note;
  R.append(note);
  if (j.deleteArmed === tech.id) R.append(el("p", "paper-warn", "Bấm Delete lần nữa để bỏ lưu. Số lượt đã tập vẫn giữ."));
  const foot = el("div", "paper-foot-row right");
  const f = el("span", "paper-foot-item"); f.append(el("kbd", "", "F"), el("span", "big", "Tập ngay trên cọc rơm"));
  f.onclick = () => ui.go("15", { technique: tech.id });
  const b = el("span", "paper-foot-item"); b.append(el("kbd", "", "B"), el("span", "", "Mở trang sách"));
  b.onclick = () => ui.go("18", { page: tech.page });
  foot.append(f, b);
  R.append(foot);
}
function startNote(ui) {
  const j = ui.j16;
  if (j.page !== 0 || !ui.j16note) return false;
  j.editing = true;
  const note = ui.j16note;
  note.contentEditable = "true";
  note.focus();
  const sel = getSelection(), range = document.createRange();
  range.selectNodeContents(note); range.collapse(false);
  sel.removeAllRanges(); sel.addRange(range);
  return true;
}
function saveNote(ui, repaint = true) {
  const j = ui.j16, cur = savedTechniques(ui)[j.i];
  if (!cur || !ui.j16note) return;
  cur.rec.note = ui.j16note.textContent.slice(0, 400).trim();
  cur.rec.noteAt = new Date().toISOString();
  ui.persist();
  if (repaint) paint16(ui);
}
function stopNote(ui) {
  ui.j16.editing = false;
  clearTimeout(ui.j16.noteTimer);
  saveNote(ui, false);
  if (ui.j16note) { ui.j16note.contentEditable = "false"; ui.j16note.blur(); }
  paint16(ui);
}
export function focus16(ui, key) {
  if (key === "note") return startNote(ui);
  const i = savedTechniques(ui).findIndex((x) => x.tech.id === key);
  if (i >= 0) { ui.j16.page = 0; ui.j16.i = i; paint16(ui); return true; }
  return false;
}
function paint16matches(ui, rows, list, R) {
  const j = ui.j16, matches = ui.data.matches ?? [], moves = ui.data.moves ?? [];
  if (!matches.length) list.append(el("p", "paper-note", "Chưa đấu trận nào"));
  matches.forEach((m, i) => {
    list.append(paperRow(`${m.opp?.name ?? "Đối thủ"}  ${m.score?.[0] ?? 0}:${m.score?.[1] ?? 0}`,
      `${ui.ctx.core.rankName(m.opp?.rank ?? 0)}, ${escDate(m.at)}${m.delta ? `, ${m.delta > 0 ? "+" : ""}${m.delta} điểm` : ""}`,
      "", i === j.i, () => { j.i = i; paint16(ui); }));
  });
  if (moves.length) {
    list.append(el("p", "paper-note-label", "Đòn đã lưu"));
    moves.forEach((m, k) => {
      const i = matches.length + k;
      list.append(paperRow(m.title || "Đòn đã lưu", escDate(m.at), "", i === j.i,
        () => { j.i = i; paint16(ui); }));
    });
  }
  const m = matches[Math.min(j.i, Math.max(0, matches.length - 1))];
  if (!m) { R.append(el("p", "paper-note", "Đấu một trận, các đòn của trận sẽ nằm ở đây.")); return; }
  R.append(el("div", "paper-detail-name", `${m.opp?.name ?? "Đối thủ"}  ${m.score?.[0] ?? 0}:${m.score?.[1] ?? 0}`));
  const strikes = el("div", "paper-strikes");
  if (!(m.strikes ?? []).length) strikes.append(el("p", "paper-note", "Trận này không có đòn nào trúng."));
  for (const st of m.strikes ?? []) {
    const row = el("div", "paper-strike");
    const name = ui.ctx.core.strokeName(st.line, st.technique, st.special, st.side, st.against ?? 0);
    const saved = moves.some((mv) => mv.title === name && mv.flags === st.flags);
    row.append(el("span", "", `${st.who ? "Họ" : "Bạn"}: ${name}${saved ? " · đã lưu" : ""}`), dots(st.flags));
    strikes.append(row);
  }
  R.append(strikes);
  if (j.deleteArmed) R.append(el("p", "paper-warn", "Bấm Delete lần nữa để xóa đòn này."));
}
function paint16marks(ui, rows, list, R) {
  const j = ui.j16;
  if (!rows.length) list.append(el("p", "paper-note", "Chưa đánh dấu trang nào. Trong sách, bấm L để đánh dấu."));
  rows.forEach((n, i) => {
    list.append(paperRow(bookTitle(n), `Trang ${n}`, "", i === j.i, () => { j.i = i; paint16(ui); }));
  });
  const n = rows[j.i];
  if (n) {
    R.append(el("div", "paper-detail-name", bookTitle(n)),
      el("p", "paper-text", `Trang ${n} trong sách kĩ thuật.`),
      el("p", "paper-note", "F mở trang này."));
  }
}
function paint16calendar(ui, list, R) {
  const j = ui.j16, now = new Date();
  const base = new Date(now.getFullYear(), now.getMonth() + j.month, 1);
  const y = base.getFullYear(), mo = base.getMonth();
  list.append(el("p", "paper-note-label", `Tháng ${mo + 1} năm ${y}`));
  const counts = {};
  const add = (iso) => { if (!iso) return; const d = new Date(iso); if (d.getFullYear() === y && d.getMonth() === mo) counts[d.getDate()] = (counts[d.getDate()] ?? 0) + 1; };
  for (const m of ui.data.matches ?? []) add(m.at);
  for (const r of Object.values(ui.data.techniques ?? {})) { add(r.at); }
  const grid = el("div", "paper-cal");
  for (const d of ["T2", "T3", "T4", "T5", "T6", "T7", "CN"]) grid.append(el("span", "paper-cal-head", d));
  const first = (base.getDay() + 6) % 7, days = new Date(y, mo + 1, 0).getDate();
  for (let i = 0; i < first; i++) grid.append(el("span", ""));
  for (let d = 1; d <= days; d++) {
    const c = el("span", "paper-cal-day" + (d === now.getDate() && j.month === 0 ? " today" : ""), String(d));
    if (counts[d]) { const dot = el("i", "paper-cal-dot"); dot.style.opacity = Math.min(1, 0.35 + counts[d] * 0.2); c.append(dot); }
    grid.append(c);
  }
  list.append(grid);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  R.append(el("p", "paper-text", total ? `Tháng này có ${total} lần tập hoặc đấu được ghi lại.` : "Tháng này chưa có lần tập nào được ghi lại."),
    el("p", "paper-note", "Chấm mực đậm theo số lượt trong ngày. W S đổi tháng."));
}
export function key16(ui, e) {
  const j = ui.j16;
  if (j.editing) {
    if (e.isComposing) return false;
    if (e.code === "Escape" || e.code === "Enter") { stopNote(ui); return true; }
    return false; // đang gõ: phím tắt nghỉ
  }
  if (e.code === "Escape" && !e.repeat) { ui.go("03"); return true; }
  if (e.code === "KeyA" || e.code === "ArrowLeft") { j.page = Math.max(0, j.page - 1); j.i = 0; paint16(ui); return true; }
  if (e.code === "KeyD" || e.code === "ArrowRight") { j.page = Math.min(3, j.page + 1); j.i = 0; paint16(ui); return true; }
  const rows = j16rows(ui);
  if (e.code === "KeyW" || e.code === "ArrowUp") {
    if (j.page === 3) j.month--; else j.i = Math.max(0, j.i - 1);
    paint16(ui); return true;
  }
  if (e.code === "KeyS" || e.code === "ArrowDown") {
    if (j.page === 3) j.month++; else j.i = Math.min(Math.max(0, rows.length - 1), j.i + 1);
    paint16(ui); return true;
  }
  if (j.page === 0) {
    const cur = rows[j.i];
    if (e.code === "Enter" && !e.repeat) return startNote(ui);
    if ((e.code === "KeyF") && !e.repeat && cur) { ui.go("15", { technique: cur.tech.id }); return true; }
    if (e.code === "KeyB" && !e.repeat && cur) { ui.go("18", { page: cur.tech.page }); return true; }
    if (e.code === "KeyT" && !e.repeat) { ui.go("17", { technique: cur?.tech.id, from: "16" }); return true; }
    if (e.code === "Delete" && cur) {
      if (j.deleteArmed === cur.tech.id) { cur.rec.saved = false; j.deleteArmed = null; ui.persist(); }
      else j.deleteArmed = cur.tech.id;
      paint16(ui); return true;
    }
  }
  if (j.page === 1 && e.code === "KeyF" && !e.repeat) {
    const matches = ui.data.matches ?? [], moves = ui.data.moves ?? [];
    if (j.i >= matches.length && moves[j.i - matches.length]) { ui.go("don", { id: moves[j.i - matches.length].id }); return true; }
    const m = matches[j.i];
    const mv = moves.find((x) => (m?.strikes ?? []).some((st) =>
      ui.ctx.core.strokeName(st.line, st.technique, st.special, st.side, st.against ?? 0) === x.title && st.flags === x.flags));
    if (mv) { ui.go("don", { id: mv.id }); return true; }
    return true;
  }
  if (j.page === 1 && e.code === "Delete") {
    const matches = ui.data.matches ?? [], moves = ui.data.moves ?? [], mv = moves[j.i - matches.length];
    if (mv) {
      if (j.deleteArmed === mv.id) { ui.data.moves = moves.filter((x) => x.id !== mv.id); j.deleteArmed = null; ui.persist(); }
      else j.deleteArmed = mv.id;
      paint16(ui); return true;
    }
  }
  if (j.page === 2 && (e.code === "KeyF" || e.code === "Enter") && !e.repeat && rows[j.i]) {
    ui.go("18", { page: rows[j.i] }); return true;
  }
  return false;
}

// ---------- Màn 17: thư viện kĩ thuật
export function build17(ui) {
  const s = ui.section("17");
  s.append(head("Thư viện kĩ thuật", "技"));
  ui.libList = place(el("div", "lib-list"), 96, 205, 470);
  ui.libDetail = place(el("div", "lib-detail"), 1354, 140, 470);
  s.append(ui.libList, ui.libDetail);
  s.append(hintBar([["L", "Lưu vào Nhật ký"], ["F", "Tập ngay"], ["B", "Mở trang sách"], ["Esc", "Lùi"]]));
  ui.lib = { i: 0, from: "03" };
}
export function paint17(ui) {
  const groups = [...new Set(TECHNIQUES.map((t) => t.group))];
  const rows = [];
  for (const g of groups) {
    const items = TECHNIQUES.filter((t) => t.group === g);
    const gh = el("div", "lib-group");
    gh.append(el("span", "", g), el("span", "lib-count", String(items.length)));
    rows.push(gh);
    for (const t of items) {
      const i = TECHNIQUES.indexOf(t), rec = ui.data.techniques?.[t.id];
      const r = el("div", "lib-row" + (i === ui.lib.i ? " on" : ""));
      r.append(el("span", "", t.name));
      if (rec?.saved) r.append(el("span", "lib-saved", "đã lưu"));
      r.onclick = () => { ui.lib.i = i; paint17(ui); };
      r.dataset.i = i;
      rows.push(r);
    }
  }
  ui.libList.replaceChildren(...rows);
  ui.libList.querySelector(`[data-i="${ui.lib.i}"]`)?.scrollIntoView({ block: "nearest" });
  const t = TECHNIQUES[ui.lib.i], rec = ui.data.techniques?.[t.id];
  const head = el("div", "lib-detail-head");
  head.append(el("span", "lib-name", t.name), el("span", "lib-kanji", t.kanji));
  const kv = el("div", "lib-rows");
  const addRow = (k, v) => { const r = el("div", "lib-kv"); r.append(el("span", "lib-k", k), el("span", "lib-v", v)); kv.append(r); };
  addRow("Kéo chuột", t.drag);
  addRow("Chân", t.foot);
  addRow("Trong sách", `trang ${t.page}`);
  if (rec?.tries) addRow("Đã tập", `${rec.tries} lượt, đạt ${rec.full ?? 0}`);
  const foot = el("div", "lib-foot");
  foot.append(el("kbd", "", "← →"), el("span", "", t.demo ? "Tua động tác mẫu, chậm 0,25×" : "Chưa có động tác mẫu"));
  ui.libDetail.replaceChildren(head, el("p", "lib-text", t.text), kv, foot);
  ui.ctx.librarySelect?.(t);
}
export function focus17(ui, key) {
  const i = TECHNIQUES.findIndex((t) => t.id === key);
  if (i < 0) return false;
  ui.lib.i = i; paint17(ui); return true;
}
export function key17(ui, e) {
  const t = TECHNIQUES[ui.lib.i];
  if (e.code === "Escape" && !e.repeat) { ui.go(ui.lib.from ?? "03"); return true; }
  if (e.code === "KeyW" || e.code === "ArrowUp") { ui.lib.i = (ui.lib.i + TECHNIQUES.length - 1) % TECHNIQUES.length; paint17(ui); return true; }
  if (e.code === "KeyS" || e.code === "ArrowDown") { ui.lib.i = (ui.lib.i + 1) % TECHNIQUES.length; paint17(ui); return true; }
  if (e.code === "ArrowLeft" || e.code === "KeyA") { ui.ctx.libraryScrub?.(-1); return true; }
  if (e.code === "ArrowRight" || e.code === "KeyD") { ui.ctx.libraryScrub?.(1); return true; }
  if (e.code === "KeyL" && !e.repeat) {
    const rec = techRecord(ui, t.id);
    rec.saved = !rec.saved;
    if (rec.saved) rec.savedAt = new Date().toISOString();
    ui.persist(); paint17(ui); return true;
  }
  if ((e.code === "KeyF" || e.code === "Enter") && !e.repeat) { ui.go("15", { technique: t.id }); return true; }
  if (e.code === "KeyB" && !e.repeat) { ui.go("18", { page: t.page }); return true; }
  return false;
}
