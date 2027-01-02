// Mảnh dùng chung cho các màn ngoài trận. Số đo theo docs/man-hinh, đơn vị --u = 100vh/1080.
import { hints } from "../keys.js";

export const el = (tag, cls = "", text = "") => {
  const e = document.createElement(tag);
  e.className = cls;
  if (text) e.textContent = text;
  return e;
};
export const px = (n) => `calc(${n} * var(--u))`;
export function place(e, x, y, w) {
  e.style.left = px(x);
  e.style.top = px(y);
  if (w) e.style.width = px(w);
  return e;
}

// Tên phòng ở (96, 62) cỡ 58, chữ Nhật cỡ 27 màu mờ, dòng phụ cỡ 24.
export function head(name, jp = "", sub = "") {
  const h = el("header", "man-head");
  const t = el("h2", "", name);
  if (jp) t.append(el("em", "", jp));
  h.append(t);
  if (sub) h.append(el("p", "man-sub", sub));
  return h;
}

export function hintBar(items) {
  const box = el("div", "hints man-hints");
  hints(box, items);
  return box;
}

// Danh sách chọn: dòng đang chọn lớn hơn 4px, sáng, hiện dòng phụ, vạch trắng mờ dần.
// rows: { key, name, sub, right, locked, action, value, change(dir) }
export class Menu {
  constructor(rows, { x = 96, y = 220, w = 640, gap = 74, size = 38 } = {}) {
    this.rows = rows;
    this.i = Math.max(0, rows.findIndex((r) => !r.locked));
    this.box = place(el("nav", "man-menu"), x, y, w);
    this.box.style.setProperty("--row-gap", px(gap));
    this.box.style.setProperty("--row-size", px(size));
    this.els = rows.map((r, k) => {
      const row = el("div", "man-row" + (r.locked ? " locked" : ""));
      row.dataset.key = r.key ?? "";
      const line = el("div", "man-line");
      line.append(el("span", "man-name", r.name));
      if (r.value) line.append(el("span", "man-value", ""));
      if (r.right) line.append(el("span", "man-right", r.right));
      row.append(line);
      if (r.sub || r.subFn) { row.classList.add("has-sub"); row.append(el("p", "man-row-sub", r.sub ?? "")); }
      row.onmouseenter = () => this.focus(k);
      row.onclick = () => { this.focus(k); this.confirm(); };
      this.box.append(row);
      return row;
    });
    this.paint();
  }
  focus(k) {
    if (typeof k === "string") k = this.rows.findIndex((r) => r.key === k);
    if (k < 0 || k >= this.rows.length) return false;
    this.i = k;
    this.paint();
    return true;
  }
  get row() { return this.rows[this.i]; }
  paint() {
    this.els.forEach((e, k) => {
      const r = this.rows[k], on = k === this.i;
      e.classList.toggle("on", on);
      const v = e.querySelector(".man-value");
      if (v) v.textContent = r.value ? (r.plainValue ? r.value() : `‹ ${r.value()} ›`) : "";
      const right = e.querySelector(".man-right");
      if (right && r.rightFn) right.textContent = r.rightFn();
      const sub = e.querySelector(".man-row-sub");
      if (sub && r.subFn) sub.textContent = r.subFn();
    });
  }
  move(d) {
    let i = this.i;
    for (let k = 0; k < this.rows.length; k++) {
      i = (i + d + this.rows.length) % this.rows.length;
      if (!this.els[i].hidden) break;
    }
    this.focus(i);
  }
  confirm() { const r = this.row; if (r && !r.locked) r.action?.(); }
  change(d) { const r = this.row; if (r?.change && !r.locked) { r.change(d); this.paint(); } }
  // true khi đã dùng phím
  key(e) {
    if (e.code === "KeyW" || e.code === "ArrowUp") { this.move(-1); return true; }
    if (e.code === "KeyS" || e.code === "ArrowDown") { this.move(1); return true; }
    if (e.code === "KeyA" || e.code === "ArrowLeft") { this.change(-1); return true; }
    if (e.code === "KeyD" || e.code === "ArrowRight") { this.change(1); return true; }
    if ((e.code === "KeyF" || e.code === "Enter") && !e.repeat) { this.confirm(); return true; }
    return false;
  }
}
