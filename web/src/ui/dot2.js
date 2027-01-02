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
