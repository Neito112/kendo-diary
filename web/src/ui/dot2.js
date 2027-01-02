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
// Thanh phím phải là con trực tiếp của section (.man>*{position:absolute}).
export function setHints(ui, section, key, items) {
  ui[key]?.remove();
  ui[key] = hintBar(items);
  section.append(ui[key]);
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
  ui.j16section = s;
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
  setHints(ui, ui.j16section, "j16hints", hints);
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

// ---------- Huy hiệu và danh hiệu học (luật ban-cu/study.js)
export function syncBadges(ui) {
  const st = ui.data.study;
  const lvl = (v, a, b, c) => (v >= a ? 3 : v >= b ? 2 : v >= c ? 1 : 0);
  const want = {
    "study-sword": Math.max(lvl(st.diffPass.hard, 3, 2, 1) === 3 ? 3 : 0, lvl(st.diffPass.medium, 3, 2, 1) >= 2 ? 2 : 0, lvl(st.diffPass.easy, 3, 2, 1) >= 1 ? 1 : 0),
    "study-mind": lvl(st.shinBest, 30, 20, 10),
    "study-shinsa": lvl(Object.keys(st.passed).length, 11, 6, 3),
    "study-keiko": lvl(st.practiceCorrect, 100, 50, 10),
  };
  const names = { "study-sword": "Kiếm học tập", "study-mind": "Tâm", "study-shinsa": "Thi lên cấp", "study-keiko": "Luyện tập" };
  const old = ui.data.badges ?? [];
  ui.data.badges = old.filter((b) => !/^study-(sword|mind|shinsa|keiko)\d$/.test(b?.id ?? b));
  for (const [k, v] of Object.entries(want)) {
    if (v <= 0) continue;
    const id = k + v, kept = old.find((b) => (b?.id ?? b) === id);
    ui.data.badges.push(kept && typeof kept === "object" ? kept
      : { id, name: `Huy hiệu ${names[k]} cấp ${v}`, at: new Date().toISOString().slice(0, 10) });
  }
  st.shogo = st.shogo ?? {};
  if (st.passed["5dan"]) {
    st.shogo.renshi = true;
    if (st.advStreak90 >= 3) st.shogo.kyoshi = true;
    if (st.advStreak95 >= 5) st.shogo.hanshi = true;
  }
}

// ---------- Màn 18: sách kĩ thuật 29 trang + luyện theo chương
import QUESTIONS from "../data/questions.json";
const BOOK_ALLOW = new Set(["p", "strong", "em", "h3", "h4", "ul", "ol", "li", "figure", "figcaption", "img", "table", "thead", "tbody", "tr", "th", "td", "br"]);
function sanitizeBook(html) {
  const doc = new DOMParser().parseFromString(html, "text/html");
  const build = (node) => {
    if (node.nodeType === 3) return document.createTextNode(node.textContent);
    if (node.nodeType !== 1) return null;
    const tag = node.tagName.toLowerCase();
    if (!BOOK_ALLOW.has(tag)) {
      const frag = document.createDocumentFragment();
      for (const c of node.childNodes) { const b = build(c); if (b) frag.append(b); }
      return frag;
    }
    const e = document.createElement(tag);
    if (tag === "img") {
      const src = node.getAttribute("src") ?? "";
      if (!src.startsWith("assets/book/")) return null;
      e.setAttribute("src", src);
      e.setAttribute("alt", node.getAttribute("alt") ?? "");
      e.loading = "lazy";
      return e;
    }
    for (const c of node.childNodes) { const b = build(c); if (b) e.append(b); }
    return e;
  };
  const out = el("div", "book-content-inner");
  for (const c of doc.body.childNodes) { const b = build(c); if (b) out.append(b); }
  return out;
}
export function build18(ui) {
  const s = ui.section("18", "man-plain");
  const { left, right } = paperSpread(s);
  ui.b18left = left; ui.b18right = right;
  const nav = place(el("div", "book-nav"), 60, 143, 240);
  nav.append(el("div", "book-nav-title", "Học và Thi"));
  ui.b18tabs = [["Sách kĩ thuật", "book"], ["Phòng thi", "19"], ["Luyện theo chương", "chuong"]].map(([name, mode]) => {
    const t = el("div", "book-nav-item", name);
    t.onclick = () => { if (mode === "19") ui.go("19"); else { ui.b18.mode = mode; paint18(ui); } };
    nav.append(t);
    return t;
  });
  s.append(nav);
  ui.b18section = s;
  ui.b18 = { mode: "book", page: 1, openedFor: 0, video: null, videoI: 0, chapter: 1, qi: 0, picked: -1, answered: false };
}
function markRead(ui, n) {
  const book = ui.data.book;
  if (book.read.includes(n)) return false;
  book.read.push(n);
  const key = `book-${n}`;
  if (!ui.data.study.rankAwarded[key]) {
    ui.data.study.rankAwarded[key] = 1;
    ui.data.points.total += 1;
  }
  ui.persist();
  return true;
}
export function bookTick(ui, dt) {
  const b = ui.b18;
  if (!b || b.mode !== "book" || b.video) return;
  b.openedFor += dt;
  if (b.openedFor > 3 && markRead(ui, b.page)) paint18(ui, true);
}
function setPage(ui, n) {
  const b = ui.b18;
  n = Math.max(1, Math.min(29, n));
  if (n === b.page) return;
  if (n > b.page) markRead(ui, b.page); // lật sang trang kế là đã đọc trang này
  b.page = n; b.openedFor = 0; b.video = null;
  ui.data.book.page = n;
  ui.persist();
  paint18(ui);
  ui.b18right.classList.remove("flip"); void ui.b18right.offsetWidth; ui.b18right.classList.add("flip");
}
export function paint18(ui, keepScroll = false) {
  const b = ui.b18, L = ui.b18left, R = ui.b18right;
  const scroll = keepScroll ? R.querySelector(".book-content")?.scrollTop ?? 0 : 0;
  ui.b18tabs.forEach((t, i) => t.classList.toggle("on", (i === 0 && b.mode === "book") || (i === 2 && b.mode !== "book")));
  if (b.mode === "book") paint18book(ui, L, R);
  else paint18chapter(ui, L, R);
  const c = R.querySelector(".book-content");
  if (c) c.scrollTop = scroll;
  const hints = b.video
    ? [["F", "Mở YouTube"], ["Esc", "Đóng"]]
    : b.mode === "book"
      ? [["A", "Trang trước"], ["D", "Trang sau"], ["L", "Đánh dấu"], ["Esc", "Về sảnh"]]
      : b.mode === "chuong"
        ? [["W S", "Chọn chương"], ["F", "Luyện"], ["Esc", "Về sách"]]
        : [["1-4", "Trả lời"], ["F", "Câu tiếp"], ["Esc", "Về chương"]];
  setHints(ui, ui.b18section, "b18hints", hints);
}
function paint18book(ui, L, R) {
  const b = ui.b18, book = ui.data.book, page = BOOK.pages[b.page - 1];
  L.replaceChildren(el("h2", "paper-title", "Sách kĩ thuật"),
    el("p", "book-read-count", `Đã đọc ${book.read.length} trên 29 trang`));
  const toc = el("div", "book-toc");
  const start = Math.max(1, Math.min(22, b.page - 3));
  for (let n = start; n < start + 8; n++) {
    const row = el("div", "book-toc-row" + (n === b.page ? " on" : ""));
    row.append(el("span", "book-toc-n", String(n)), el("span", "book-toc-name", bookTitle(n)),
      el("span", "book-toc-state", book.marks.includes(n) ? "đánh dấu" : book.read.includes(n) ? "đã đọc" : ""));
    row.onclick = () => setPage(ui, n);
    toc.append(row);
  }
  L.append(toc);
  R.replaceChildren(el("p", "book-kicker", page.kicker), el("h2", "book-page-title", bookTitle(b.page)));
  const content = el("div", "book-content");
  content.append(sanitizeBook(page.html));
  R.append(content);
  const foot = el("div", "paper-foot-row right book-foot");
  const tech = TECHNIQUES.find((t) => t.page === b.page);
  if (tech) {
    const f = el("span", "paper-foot-item");
    f.append(el("kbd", "", "F"), el("span", "big", "Tập trang này"));
    f.onclick = () => ui.go("15", { technique: tech.id });
    foot.append(f);
  }
  if (page.video?.length) {
    const v = el("span", "paper-foot-item");
    v.append(el("kbd", "", "V"), el("span", "", "Xem video mẫu"));
    v.onclick = () => { b.video = page.video; b.videoI = 0; paint18(ui); };
    foot.append(v);
  }
  foot.append(el("span", "book-page-no", `Trang ${b.page} / 29`));
  R.append(foot);
  if (b.video) {
    const v = b.video[b.videoI];
    const panel = el("div", "book-video");
    panel.append(el("p", "book-video-kicker", "Video mẫu trên YouTube"),
      el("div", "book-video-title", v.title),
      el("p", "paper-note", `Kênh ${v.channel}`),
      el("p", "paper-text", v.shows));
    if (b.video.length > 1) panel.append(el("p", "paper-note", `Video ${b.videoI + 1} trên ${b.video.length}, W S đổi video.`));
    const open = el("div", "book-video-open", "Mở YouTube trong thẻ mới");
    open.onclick = () => openVideo(ui);
    panel.append(open, el("p", "paper-note", "F mở, Esc đóng. Chưa bấm thì chưa gọi mạng."));
    R.append(panel);
  }
}
function openVideo(ui) {
  const v = ui.b18.video?.[ui.b18.videoI];
  if (v) window.open(`https://www.youtube.com/watch?v=${v.id}`, "_blank", "noopener");
}
function paint18chapter(ui, L, R) {
  const b = ui.b18;
  L.replaceChildren(el("h2", "paper-title", "Luyện theo chương"),
    el("p", "book-read-count", "Không tính giờ, trả lời xong hiện lời giải"));
  const toc = el("div", "book-toc");
  for (const ch of QUESTIONS.chapters) {
    const count = QUESTIONS.questions.filter((q) => q.chapter === ch.n).length;
    const row = el("div", "book-toc-row" + (ch.n === b.chapter ? " on" : ""));
    row.append(el("span", "book-toc-n", String(ch.n)),
      el("span", "book-toc-name", ch.title.replaceAll(" — ", ", ")),
      el("span", "book-toc-state", `${count} câu`));
    row.onclick = () => { b.chapter = ch.n; b.mode = "chuong"; paint18(ui); };
    toc.append(row);
  }
  L.append(toc);
  const qs = QUESTIONS.questions.filter((q) => q.chapter === b.chapter);
  const ch = QUESTIONS.chapters[b.chapter - 1];
  if (b.mode === "chuong") {
    R.replaceChildren(el("p", "book-kicker", `Chương ${ch.n}`),
      el("h2", "book-page-title", ch.title.replaceAll(" — ", ", ")),
      el("p", "paper-text", `${qs.length} câu. Đúng lần đầu được 1 điểm học và 1 điểm hạng.`),
      el("p", "paper-note", "F bắt đầu luyện."));
    return;
  }
  const q = qs[b.qi % qs.length];
  R.replaceChildren(el("p", "book-kicker", `Chương ${ch.n}, câu ${(b.qi % qs.length) + 1} trên ${qs.length}`),
    el("div", "book-question", q.q));
  const opts = el("div", "book-options");
  q.options.forEach((o, i) => {
    const row = el("div", "book-option" + (b.answered && i === q.answer ? " right" : b.answered && i === b.picked ? " wrong" : ""));
    row.append(el("span", "book-option-n", String(i + 1)), el("span", "", o));
    row.onclick = () => answerChapter(ui, i);
    opts.append(row);
  });
  R.append(opts);
  if (b.answered) {
    R.append(el("p", "book-explain", `${b.picked === q.answer ? "Đúng." : "Chưa đúng."} ${q.explain}`));
  }
}
function answerChapter(ui, i) {
  const b = ui.b18;
  if (b.mode !== "cau" || b.answered) return;
  const qs = QUESTIONS.questions.filter((q) => q.chapter === b.chapter);
  const q = qs[b.qi % qs.length], st = ui.data.study;
  b.picked = i; b.answered = true;
  if (i === q.answer) {
    st.shinStreak += 1; st.shinBest = Math.max(st.shinBest, st.shinStreak);
    if (!st.practiceAwarded[q.id]) {
      st.practiceAwarded[q.id] = 1;
      st.studyPoints += 1; st.practiceCorrect += 1;
      const key = `practice-${q.id}`;
      if (!st.rankAwarded[key]) { st.rankAwarded[key] = 1; ui.data.points.total += 1; }
    }
  } else st.shinStreak = 0;
  syncBadges(ui);
  ui.persist();
  paint18(ui);
}
export function focus18(ui, key) {
  const n = Number(String(key).replace("page-", ""));
  if (n >= 1 && n <= 29) { ui.b18.mode = "book"; setPage(ui, n); return true; }
  return false;
}
export function key18(ui, e) {
  const b = ui.b18;
  if (b.video) {
    if (e.code === "Escape" && !e.repeat) { b.video = null; paint18(ui); return true; }
    if (e.code === "KeyW" || e.code === "ArrowUp") { b.videoI = Math.max(0, b.videoI - 1); paint18(ui); return true; }
    if (e.code === "KeyS" || e.code === "ArrowDown") { b.videoI = Math.min(b.video.length - 1, b.videoI + 1); paint18(ui); return true; }
    if ((e.code === "KeyF" || e.code === "Enter") && !e.repeat) { openVideo(ui); return true; }
    return true;
  }
  if (e.code === "Escape" && !e.repeat) {
    if (b.mode === "cau") { b.mode = "chuong"; paint18(ui); }
    else if (b.mode === "chuong") { b.mode = "book"; paint18(ui); }
    else ui.go("03");
    return true;
  }
  if (b.mode === "book") {
    if (e.code === "KeyA" || e.code === "ArrowLeft") { setPage(ui, b.page - 1); return true; }
    if (e.code === "KeyD" || e.code === "ArrowRight") { setPage(ui, b.page + 1); return true; }
    if (e.code === "KeyW" || e.code === "ArrowUp") { ui.b18right.querySelector(".book-content")?.scrollBy(0, -120); return true; }
    if (e.code === "KeyS" || e.code === "ArrowDown") { ui.b18right.querySelector(".book-content")?.scrollBy(0, 120); return true; }
    if (e.code === "KeyL" && !e.repeat) {
      const marks = ui.data.book.marks, i = marks.indexOf(b.page);
      if (i >= 0) marks.splice(i, 1); else marks.push(b.page);
      ui.persist(); paint18(ui, true); return true;
    }
    if (e.code === "KeyF" && !e.repeat) {
      const tech = TECHNIQUES.find((t) => t.page === b.page);
      if (tech) ui.go("15", { technique: tech.id });
      return true;
    }
    if (e.code === "KeyV" && !e.repeat) {
      const page = BOOK.pages[b.page - 1];
      if (page.video?.length) { b.video = page.video; b.videoI = 0; paint18(ui); }
      return true;
    }
    return false;
  }
  if (b.mode === "chuong") {
    if (e.code === "KeyW" || e.code === "ArrowUp") { b.chapter = Math.max(1, b.chapter - 1); paint18(ui); return true; }
    if (e.code === "KeyS" || e.code === "ArrowDown") { b.chapter = Math.min(9, b.chapter + 1); paint18(ui); return true; }
    if ((e.code === "KeyF" || e.code === "Enter") && !e.repeat) { b.mode = "cau"; b.qi = 0; b.answered = false; b.picked = -1; paint18(ui); return true; }
    return false;
  }
  // mode cau
  const digit = ["Digit1", "Digit2", "Digit3", "Digit4"].indexOf(e.code);
  if (digit >= 0 && !b.answered) { answerChapter(ui, digit); return true; }
  if ((e.code === "KeyF" || e.code === "Enter" || e.code === "KeyD") && !e.repeat) {
    if (!b.answered) return true;
    b.qi += 1; b.answered = false; b.picked = -1; paint18(ui); return true;
  }
  return false;
}

// ---------- Màn 19/20/21: phòng thi, bài thi, kết quả
import { LEVELS, DIFFS, DAN_POINTS, needed, makeExam, gate, finishExam } from "../exam.js";
import { rankOf } from "../progress.js";
const UNLOCKS = [
  { slot: "keikogi", id: "keikogi-black", name: "Áo đen sóng biển", rankIdx: 2 },
  { slot: "men", id: "men-black", name: "Men đen viền đỏ", rankIdx: 2 },
  { slot: "kote", id: "kote-navy", name: "Kote chàm thêu chỉ trắng", rankIdx: 2 },
  { slot: "hakama", id: "hakama-white", name: "Quần trắng viền chàm", rankIdx: 3 },
  { slot: "do", id: "do-redbrown", name: "Do nâu đỏ vân gỗ", rankIdx: 3 },
  { slot: "keikogi", id: "keikogi-grey", name: "Áo xám kẻ sọc", rankIdx: 4 },
  { slot: "men", id: "men-white", name: "Men trắng hoa văn chàm", rankIdx: 4 },
  { slot: "tare", id: "tare-white", name: "Tare trắng viền chàm", rankIdx: 4 },
  { slot: "shinai", id: "carbon", name: "Shinai sợi carbon", rankIdx: 4 },
  { slot: "hakama", id: "hakama-grey", name: "Quần xám caro", rankIdx: 5 },
  { slot: "kote", id: "kote-black", name: "Kote đen bóng da", rankIdx: 5 },
  { slot: "shinai", id: "koto", name: "Shinai koto", rankIdx: 5 },
  { slot: "do", id: "do-navy", name: "Do chàm sóng biển", rankIdx: 6 },
  { slot: "shinai", id: "dobari", name: "Shinai dobari", rankIdx: 6 },
];
function gateReason(ui, lv) {
  const g = gate(ui.data, lv.id);
  if (g.ok) return null;
  if (lv.kind === "dan" && ui.data.study.studyPoints < DAN_POINTS[lv.id])
    return `Cần ${DAN_POINTS[lv.id]} điểm học, đang có ${ui.data.study.studyPoints}`;
  if (lv.kind === "dan" && new Date().getDay() !== 0 && !ui.data.study.danFail)
    return `Thi vào Chủ nhật, còn ${7 - new Date().getDay()} ngày`;
  return g.reason;
}
export function build19(ui) {
  const s = ui.section("19");
  s.append(head("Phòng thi", "審査", "Thẻ gỗ mười một cấp, từ 6 Kyu tới 5 Dan."));
  ui.e19cards = place(el("div", "exam-cards"), 87, 180, 1760);
  ui.e19diff = place(el("div", "exam-diff"), 96, 760, 560);
  ui.e19panel = place(el("div", "exam-panel"), 1340, 500, 484);
  s.append(ui.e19cards, ui.e19diff, ui.e19panel);
  s.append(hintBar([["A D", "Chọn cấp"], ["B", "Mở sách"], ["Esc", "Về sảnh"]]));
  ui.e19 = { zone: "level", level: 0, diff: 0 };
}
function nextLevelIndex(ui) {
  const i = LEVELS.findIndex((l) => !ui.data.study.passed[l.id]);
  return i < 0 ? LEVELS.length - 1 : i;
}
export function paint19(ui, reset = false) {
  if (reset) { ui.e19.level = nextLevelIndex(ui); ui.e19.zone = "level"; }
  const e = ui.e19;
  ui.e19cards.replaceChildren(...LEVELS.map((lv, i) => {
    const passed = ui.data.study.passed[lv.id];
    const ok = !gateReason(ui, lv);
    const card = el("div", "exam-card" + (e.zone === "level" && i === e.level ? " on" : "") + (passed ? " passed" : ok ? "" : " locked"));
    card.append(el("div", "exam-card-kanji", lv.kanji),
      el("div", "exam-card-name", lv.name),
      el("div", "exam-card-state", passed ? "đã đỗ" : ok ? "thi được" : "chưa mở"));
    card.onclick = () => { e.zone = "level"; e.level = i; paint19(ui); };
    return card;
  }));
  const diffBox = el("div");
  diffBox.append(el("div", "exam-diff-title", "Đề theo độ khó lấy điểm học"));
  DIFFS.forEach((df, i) => {
    const row = el("div", "exam-diff-row" + (e.zone === "diff" && i === e.diff ? " on" : ""));
    row.append(el("span", "exam-diff-name", df.name),
      el("span", "exam-diff-val", `${df.n} câu, ${df.minutes} phút`),
      el("span", "exam-diff-pts", `+${df.points} điểm`));
    row.onclick = () => { e.zone = "diff"; e.diff = i; paint19(ui); };
    diffBox.append(row);
  });
  ui.e19diff.replaceChildren(diffBox);
  const panel = ui.e19panel;
  if (e.zone === "diff") {
    const df = DIFFS[e.diff];
    panel.replaceChildren(el("div", "exam-panel-title", `Đề ${df.name}`),
      el("p", "exam-panel-desc", `${df.n} câu, ${df.minutes} phút, cần đúng ${needed(df.n)} câu. Đỗ được ${df.points} điểm học.`),
      el("p", "exam-panel-sub", df.pool),
      examEnterRow(ui, true));
  } else {
    const lv = LEVELS[e.level], passed = ui.data.study.passed[lv.id], reason = gateReason(ui, lv);
    const shogo = ui.data.study.shogo ?? {};
    const title = shogo.hanshi ? "Hanshi" : shogo.kyoshi ? "Kyoshi" : shogo.renshi ? "Renshi" : "";
    panel.replaceChildren(el("div", "exam-panel-title", `Thi ${lv.name}`),
      el("p", "exam-panel-desc", `${lv.nq} câu, ${lv.minutes} phút, cần đúng ${needed(lv.nq)} câu.`),
      el("p", "exam-panel-sub", passed ? `Đã đỗ ${passed.date}, đúng ${passed.score} câu.` : reason ?? "Thi được."),
      el("p", "exam-panel-sub", `Điểm học ${ui.data.study.studyPoints}${title ? `, danh hiệu ${title}` : ""}`),
      examEnterRow(ui, !reason));
  }
}
function examEnterRow(ui, ok) {
  const row = el("div", "exam-enter" + (ok ? "" : " locked"));
  row.append(el("kbd", "", "F"), el("span", "", "Vào thi"));
  row.onclick = () => { if (ok) startExam(ui); };
  return row;
}
function startExam(ui) {
  const e = ui.e19;
  const sel = e.zone === "diff" ? { diff: DIFFS[e.diff].id } : { level: LEVELS[e.level].id };
  if (sel.level && gateReason(ui, LEVELS[e.level])) return;
  const { items } = makeExam(QUESTIONS.questions, sel);
  const minutes = sel.diff ? DIFFS[e.diff].minutes : LEVELS[e.level].minutes;
  ui.examFull = { sel, items, answers: Array(items.length).fill(-1), i: 0, remain: minutes * 60, prompt: null, result: null, review: false, reviewI: 0 };
  ui.exam = { items: ui.ctx.kiem ? items : items.map(({ answer, ...rest }) => rest) };
  ui.go("20");
}
export function key19(ui, e) {
  const s = ui.e19;
  if (e.code === "Escape" && !e.repeat) { ui.go("03"); return true; }
  if (e.code === "KeyB" && !e.repeat) { ui.go("18"); return true; }
  if (e.code === "KeyA" || e.code === "ArrowLeft") {
    if (s.zone === "level") s.level = Math.max(0, s.level - 1); else s.diff = Math.max(0, s.diff - 1);
    paint19(ui); return true;
  }
  if (e.code === "KeyD" || e.code === "ArrowRight") {
    if (s.zone === "level") s.level = Math.min(LEVELS.length - 1, s.level + 1); else s.diff = Math.min(DIFFS.length - 1, s.diff + 1);
    paint19(ui); return true;
  }
  if (e.code === "KeyS" || e.code === "ArrowDown") { s.zone = "diff"; paint19(ui); return true; }
  if (e.code === "KeyW" || e.code === "ArrowUp") { s.zone = "level"; paint19(ui); return true; }
  if ((e.code === "KeyF" || e.code === "Enter") && !e.repeat) { startExam(ui); return true; }
  return false;
}
export function focus19(ui, key) {
  const i = LEVELS.findIndex((l) => l.id === key || l.name === key);
  if (i < 0) return false;
  ui.e19.zone = "level"; ui.e19.level = i; paint19(ui); return true;
}

// Màn 20: một câu một màn
export function build20(ui) {
  const s = ui.section("20");
  ui.e20box = place(el("div", "exam20"), 96, 64, 1728);
  s.append(ui.e20box);
  s.append(hintBar([["A D", "Đổi câu"], ["1-4", "Trả lời"], ["F", "Nộp bài"]]));
}
function examTitle(sel) {
  return sel.level ? `Thi ${LEVELS.find((l) => l.id === sel.level).name}` : `Đề ${DIFFS.find((d) => d.id === sel.diff).name}`;
}
const clockText = (sec) => `${Math.floor(Math.max(0, sec) / 60)}:${String(Math.floor(Math.max(0, sec) % 60)).padStart(2, "0")}`;
export function paint20(ui) {
  const ex = ui.examFull;
  if (!ex) return;
  const q = ex.items[ex.i];
  const headRow = el("div", "exam20-head");
  headRow.append(el("span", "exam20-title", examTitle(ex.sel)));
  ui.e20clock = el("span", "exam20-clock" + (ex.remain <= 60 ? " low" : ""), clockText(ex.remain));
  headRow.append(ui.e20clock);
  const segs = el("div", "exam20-segs");
  ex.items.forEach((_, i) => segs.append(el("i", (ex.answers[i] >= 0 ? "done" : "") + (i === ex.i ? " now" : ""))));
  const opts = el("div", "exam20-options");
  q.options.forEach((o, i) => {
    const row = el("div", "exam20-option" + (ex.answers[ex.i] === i ? " on" : ""));
    row.append(el("span", "exam20-option-n", String(i + 1)), el("span", "", o));
    row.onclick = () => { ex.answers[ex.i] = i; paint20(ui); };
    opts.append(row);
  });
  const answered = ex.answers.filter((a) => a >= 0).length;
  ui.e20box.replaceChildren(headRow,
    el("p", "exam20-count", `Câu ${ex.i + 1} trên ${ex.items.length}`),
    segs,
    el("div", "exam20-q", q.q),
    opts,
    el("p", "exam20-foot", `Đã trả lời ${answered} trên ${ex.items.length} câu.`));
  if (ex.prompt) {
    const panel = el("div", "exam-prompt");
    panel.append(el("div", "exam-prompt-text", ex.prompt),
      el("p", "man-note", "F xác nhận, Esc thôi."));
    ui.e20box.append(panel);
  }
}
export function examTick(ui, dt) {
  const ex = ui.examFull;
  if (!ex || ex.result) return;
  ex.remain -= dt;
  if (ui.e20clock) {
    ui.e20clock.textContent = clockText(ex.remain);
    ui.e20clock.classList.toggle("low", ex.remain <= 60);
  }
  if (ex.remain <= 0) submitExam(ui);
}
function submitExam(ui) {
  const ex = ui.examFull;
  const right = ex.items.filter((q, i) => ex.answers[i] === q.answer).length;
  const before = rankOf(ui.data.points.total);
  const result = finishExam(ui.data, ex.sel, { right, total: ex.items.length });
  const after = rankOf(ui.data.points.total);
  const item = result.passed ? UNLOCKS.find((u) => u.rankIdx === after.index) ?? null : null;
  ex.result = { ...result, before, after, item };
  syncBadges(ui);
  ui.persist();
  ui.go("21");
}
export function key20(ui, e) {
  const ex = ui.examFull;
  if (!ex) return false;
  if (ex.prompt) {
    if (e.code === "Escape" && !e.repeat) { ex.prompt = null; ex.promptKind = null; paint20(ui); return true; }
    if ((e.code === "KeyF" || e.code === "Enter") && !e.repeat) {
      if (ex.promptKind === "submit") { ex.prompt = null; submitExam(ui); }
      else {
        if (ex.sel.level && LEVELS.find((l) => l.id === ex.sel.level).kind === "dan")
          finishExam(ui.data, ex.sel, { right: 0, total: ex.items.length });
        syncBadges(ui); ui.persist();
        ui.go("19");
      }
      return true;
    }
    return true;
  }
  const digit = ["Digit1", "Digit2", "Digit3", "Digit4"].indexOf(e.code);
  if (digit >= 0) { ex.answers[ex.i] = digit; paint20(ui); return true; }
  if (e.code === "KeyA" || e.code === "ArrowLeft") { ex.i = Math.max(0, ex.i - 1); paint20(ui); return true; }
  if (e.code === "KeyD" || e.code === "ArrowRight") { ex.i = Math.min(ex.items.length - 1, ex.i + 1); paint20(ui); return true; }
  if (e.code === "KeyF" && !e.repeat) {
    const blank = ex.answers.filter((a) => a < 0).length;
    if (blank) { ex.prompt = `Còn ${blank} câu chưa trả lời, nộp luôn?`; ex.promptKind = "submit"; paint20(ui); }
    else submitExam(ui);
    return true;
  }
  if (e.code === "Escape" && !e.repeat) {
    const dan = ex.sel.level && LEVELS.find((l) => l.id === ex.sel.level).kind === "dan";
    ex.prompt = dan ? "Bỏ bài thi? Kì thi dan này tính là trượt." : "Bỏ bài thi? Không tính đỗ hay trượt.";
    ex.promptKind = "quit";
    paint20(ui);
    return true;
  }
  return false;
}

// Màn 21: dấu son và ba khối
export function build21(ui) {
  const s = ui.section("21", "center");
  ui.e21box = place(el("div", "exam21"), 96, 120, 1728);
  s.append(ui.e21box);
  ui.e21section = s;
}
export function paint21(ui) {
  const ex = ui.examFull, r = ex?.result;
  if (!r) { ui.e21box.replaceChildren(el("p", "man-note", "Chưa có kết quả thi.")); return; }
  const name = ex.sel.level ? LEVELS.find((l) => l.id === ex.sel.level).name : `đề ${DIFFS.find((d) => d.id === ex.sel.diff).name}`;
  if (ex.review) return paint21review(ui, name);
  const wrong = ex.items.filter((q, i) => ex.answers[i] !== q.answer).length;
  const next = ex.sel.level ? LEVELS[LEVELS.findIndex((l) => l.id === ex.sel.level) + 1] : null;
  const step = !r.passed
    ? ["Thi lại", `Cần đúng ${needed(r.total)} câu`]
    : r.after.index < 6
      ? ["Đấu Musashi hai kiếm", "Mở khi hạng đấu lên 3 Kyu"]
      : next ? [`Thi ${next.name}`, gateReason(ui, next) ?? "Thi được"]
        : ["Luyện đề Cao cấp", "Giữ chuỗi điểm cao"];
  const blocks = [
    ["Điểm hạng", r.rankDelta > 0 ? `+${r.rankDelta}` : "0", `${r.after.name}, giờ là ${r.after.inTier}/100`],
    ["Mở đồ mới", r.item ? r.item.name : "Lần này chưa mở món mới", r.item ? "Mặc thử bằng phím T" : "Đỗ cấp nữa sẽ mở thêm"],
    ["Bước tiếp", step[0], step[1]],
  ];
  const box = ui.e21box;
  box.replaceChildren();
  if (r.passed) box.append(el("div", "exam-stamp", "合格"));
  box.append(el("div", "exam21-title", `${r.passed ? "Đỗ" : "Chưa đỗ"} ${name}`),
    el("p", "exam21-sub", `Đúng ${r.right} trên ${r.total} câu, cần ${needed(r.total)} câu.`));
  const row = el("div", "exam21-blocks");
  for (const [k, v, sub] of blocks) {
    const b = el("div", "exam21-block");
    b.append(el("div", "exam21-k", k), el("div", "exam21-v", v), el("div", "exam21-bsub", sub));
    row.append(b);
  }
  box.append(row);
  const hints = r.passed
    ? [["X", "Xem câu sai"], ...(r.item ? [["T", "Mặc thử"]] : []), ["F", "Về phòng thi"]]
    : [["X", "Xem câu sai"], ["F", "Thi lại"], ["Esc", "Về phòng thi"]];
  setHints(ui, ui.e21section, "e21hints", hints);
  void wrong;
}
function paint21review(ui, name) {
  const ex = ui.examFull;
  const wrong = ex.items.map((q, i) => ({ q, i })).filter(({ q, i }) => ex.answers[i] !== q.answer);
  const box = ui.e21box;
  if (!wrong.length) {
    box.replaceChildren(el("div", "exam21-title small", "Không có câu sai"),
      el("p", "exam21-sub", `Đúng hết ${ex.items.length} câu của ${name}.`));
  } else {
    ex.reviewI = Math.max(0, Math.min(ex.reviewI, wrong.length - 1));
    const { q, i } = wrong[ex.reviewI];
    box.replaceChildren(
      el("p", "exam20-count", `Câu sai ${ex.reviewI + 1} trên ${wrong.length}, câu ${i + 1} của đề`),
      el("div", "exam20-q", q.q),
      el("p", "exam21-review-line", `Câu của bạn: ${ex.answers[i] >= 0 ? q.options[ex.answers[i]] : "chưa trả lời"}`),
      el("p", "exam21-review-line right", `Đáp án đúng: ${q.options[q.answer]}`),
      el("p", "book-explain", q.explain));
  }
  setHints(ui, ui.e21section, "e21hints", [["A D", "Câu khác"], ["Esc", "Về kết quả"]]);
}
export function key21(ui, e) {
  const ex = ui.examFull;
  if (!ex?.result) { if (e.code === "Escape") ui.go("19"); return true; }
  if (ex.review) {
    if (e.code === "Escape" && !e.repeat) { ex.review = false; paint21(ui); return true; }
    if (e.code === "KeyA" || e.code === "ArrowLeft") { ex.reviewI--; paint21(ui); return true; }
    if (e.code === "KeyD" || e.code === "ArrowRight") { ex.reviewI++; paint21(ui); return true; }
    return false;
  }
  if (e.code === "KeyX" && !e.repeat) { ex.review = true; ex.reviewI = 0; paint21(ui); return true; }
  if (e.code === "KeyT" && !e.repeat && ex.result.item) {
    const item = ex.result.item;
    if (item.slot === "shinai") ui.data.shinai = item.id;
    else ui.data.outfit[item.slot] = item.id;
    if (!ui.data.owned.includes(item.id)) ui.data.owned.push(item.id);
    ui.persist();
    return true;
  }
  if (e.code === "KeyF" && !e.repeat) {
    if (ex.result.passed) ui.go("19");
    else startExam(ui);
    return true;
  }
  if (e.code === "Escape" && !e.repeat) { ui.go("19"); return true; }
  return false;
}
