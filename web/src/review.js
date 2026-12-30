// Màn xem lại từng đòn sau trận: vì sao được điểm hay không, tua từng khung.
import { FLAG } from "./core.js";
import { hints } from "./keys.js";

const $ = (s) => document.querySelector(s);
const el = (tag, cls = "", text = "") => { const e = document.createElement(tag); e.className = cls; e.textContent = text; return e; };
const num = (v, d = 1) => v.toFixed(d).replace(".", ",");
const PLACE = ["", "trúng giữa men", "trúng cổ tay phải của đối thủ", "trúng cổ tay trái của đối thủ", "trúng dou bên phải của đối thủ", "trúng dou bên trái của đối thủ", "trúng họng"];
const VIEWS = [0, 1, 2, 4], SLOW = 0.3, FRAME = 1 / 60;

export class Review {
  constructor(core, { name, cut }) {
    Object.assign(this, { core, name, cut, on: false, list: [], n: 0, rel: 0, play: false, view: 0 });
    const bar = $("#rv-bar");
    const drag = (e) => { const r = bar.getBoundingClientRect(), m = this.list[this.n]; this.play = false; this.seek(m.from + (m.to - m.from) * Math.min(1, Math.max(0, (e.clientX - r.left) / r.width))); };
    bar.onpointerdown = (e) => { bar.setPointerCapture(e.pointerId); drag(e); bar.onpointermove = drag; };
    bar.onpointerup = () => { bar.onpointermove = null; };
  }
  five(m) {
    const has = (f) => (m.flags & f) !== 0, late = Math.round(Math.abs(m.foot) * 1000);
    return [
      ["Đúng chỗ", has(FLAG.Place), m.line === 1 && m.side === 1 ? "trúng men bên phải của đối thủ" : m.line === 1 && m.side === 2 ? "trúng men bên trái của đối thủ" : PLACE[m.line]],
      ["Đúng phần kiếm", has(FLAG.Blade), `cách mũi kiếm ${Math.round(Math.max(0, 1 - m.bladeAt) * 88)} cm`],
      ["Đúng hướng lưỡi", has(FLAG.Hasuji), Math.abs(m.aim) < 0.5 ? "không lệch" : `lệch ${num(Math.abs(m.aim), 0)} độ`],
      ["Khí, kiếm, thân cùng lúc", has(FLAG.KiKenTai), late < 1 ? "chân dậm đúng lúc chạm" : `chân dậm ${m.foot > 0 ? "sau" : "trước"} kiếm ${late} ms`],
      ["Zanshin", has(FLAG.Zanshin), m.broke >= 0 ? `mất thế sau ${num(m.broke)} giây` : m.kind === 0 || has(FLAG.Zanshin) ? "giữ trọn" : "chưa giữ đủ"],
    ];
  }
  verdict(m) {
    if (m.kind === 0) return ["Vì sao đòn này được tính", m.count > 1 ? "Ippon thứ hai" : "Ippon thứ nhất"];
    if (m.kind === 3) return ["Hai bên cùng trúng", "Trúng cùng lúc, không ai được điểm"];
    const lack = this.five(m).filter(([, ok]) => !ok).map(([n]) => n.toLowerCase());
    return ["Vì sao đòn này không tính", `Trúng nhưng không tính: thiếu ${lack.join(", ")}`];
  }
  open({ title, sub, seconds, who, actions, list = null, don = false, note = "" }) {
    this.held = 0.35; this.list = list ?? this.core.reel(); this.seconds = seconds; this.on = true; this.who = who;
    this.don = don; this.saved = new Set(); this.note = note;
    $("#rv-title").textContent = title; $("#rv-sub").textContent = sub;
    const box = $("#rv-list");
    box.replaceChildren(...this.list.map((m, i) => {
      const b = el("button", m.who ? "white" : "red"), t = Math.max(0, seconds - m.clock);
      b.append(el("b", "", `${this.name(m)}, ${m.clock > 0.01 ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "encho"}`), el("span", "", `${who[m.who]}. ${this.verdict(m)[1]}`));
      b.onclick = () => this.pick(i);
      return b;
    }));
    $("#rv-none").hidden = this.list.length > 0; $("#rv-why").hidden = $("#rv-time").hidden = $("#rv-head").hidden = !this.list.length;
    this.actions = actions;
    const some = this.list.length > 0;
    this.paintHints();
    hints($("#rv-play"), some ? [["Space", "Chạy, dừng", () => this.key("Space")], ["C", "Đổi góc", () => this.key("KeyC")]] : []);
    $("#review").hidden = false; document.body.classList.add("review");
    // Mở ở ippon cuối, vì đó là đòn vừa quyết trận
    const last = this.list.findLastIndex((m) => m.kind === 0);
    if (some) this.pick(last >= 0 ? last : 0);
  }
  paintHints() {
    const some = this.list.length > 0, cur = this.list[this.n];
    hints($("#rv-hints"), [
      ...(some ? [["← →", "Tua từng khung"]] : []),
      ...(some && !this.don && this.actions.save ? [["L", this.saved.has(cur?.i) ? "Đã lưu" : "Lưu vào Nhật ký", () => this.key("KeyL")]] : []),
      ...(this.don ? [] : [["R", "Đấu lại", this.actions.again]]),
      ["F", this.don ? "Về Nhật ký" : "Về màn hình chính", this.actions.quit],
    ]);
    if (this.note) $("#rv-sub").textContent = this.note;
  }
  pick(i) {
    this.n = (i + this.list.length) % this.list.length;
    const m = this.list[this.n], [head] = this.verdict(m);
    [...$("#rv-list").children].forEach((b, k) => b.classList.toggle("on", k === this.n));
    $("#rv-list").children[this.n].scrollIntoView({ block: "nearest" });
    $("#rv-why h2").textContent = head;
    $("#rv-five").replaceChildren(...this.five(m).map(([n, ok, note]) => { const r = el("div", ok ? "" : "lack"); r.append(el("i", "", ok ? "đạt" : "thiếu"), el("b", "", n), el("span", "", note)); return r; }));
    // Thanh thời gian: thế trước đòn, ra đòn, zanshin, rồi mất thế hoặc về thế
    const held = m.broke >= 0 ? m.broke : m.need, span = m.to - m.from;
    const cuts = [[m.ready, m.technique ? "Đỡ" : "Seme", "calm"], [m.began, "Ra đòn", "act"], [0, "Zanshin", "zan"], [Math.min(held, m.to), m.broke >= 0 ? "Mất thế" : "Về thế", "rest"]];
    if (m.ready - m.from > 0.05) cuts.unshift([m.from, "Thủ thế", "rest"]);
    $("#rv-bar").replaceChildren(...cuts.map(([at, name, cls], k) => {
      const end = cuts[k + 1]?.[0] ?? m.to, s = el("div", cls + (end - at < span * 0.09 ? " slim" : ""));
      s.style.left = `${(at - m.from) / span * 100}%`; s.style.width = `calc(${(end - at) / span * 100}% - 3px)`; s.append(el("span", "", name));
      return s;
    }).filter((s) => parseFloat(s.style.width.slice(5)) > 0));
    $("#rv-hit").style.left = `${-m.from / span * 100}%`;
    if (!this.don || !this.note) this.core.reelOpen(m.i, VIEWS[this.view], -m.from);
    this.cut(); this.paintHints();
    this.play = true; this.seek(Math.max(m.from, m.began - 0.35));
  }
  seek(rel) {
    const m = this.list[this.n];
    this.rel = Math.min(m.to - 0.02, Math.max(m.from + 0.02, rel));
    this.core.reelSeek(this.rel, VIEWS[this.view]);
    $("#rv-now").style.left = `${(this.rel - m.from) / (m.to - m.from) * 100}%`;
    $("#rv-now span").textContent = Math.abs(this.rel) < FRAME * 0.6 ? "Chạm" : `${this.rel < 0 ? "trước" : "sau"} chạm ${num(Math.abs(this.rel), 2)} giây`;
  }
  step(dt) {
    if (this.on) this.held -= dt;
    if (!this.on || !this.list.length || !this.play) return;
    const m = this.list[this.n], next = this.rel + dt * SLOW;
    if (next >= m.to - 0.03) { this.cut(); this.seek(Math.max(m.from, m.began - 0.35)); } else this.seek(next); // hết thì chạy lại từ đầu
  }
  // Trả về true khi phím này là của màn xem lại
  key(code, repeat = false) {
    if (!repeat && this.held <= 0) { // vừa bấm F bỏ qua phần tua thì cú F ngay sau chưa tính
      if (code === "KeyF" || code === "Escape") { this.actions.quit(); return true; }
      if (code === "KeyR" && !this.don) { this.actions.again(); return true; }
    }
    if (!this.list.length) return false;
    if (code === "ArrowLeft" || code === "ArrowRight" || code === "KeyA" || code === "KeyD") {
      const s = code === "ArrowLeft" || code === "KeyA" ? -1 : 1;
      this.play = false; this.cut(); this.seek((Math.round(this.rel / FRAME) + s) * FRAME); return true;
    }
    if (repeat) return false;
    if (code === "KeyW" || code === "ArrowUp") { this.pick(this.n - 1); return true; }
    if (code === "KeyS" || code === "ArrowDown") { this.pick(this.n + 1); return true; }
    if (code === "Space") { this.play = !this.play; return true; }
    if (code === "KeyC") { this.view = (this.view + 1) % VIEWS.length; this.seek(this.rel); return true; }
    if (code === "KeyL" && !this.don && this.actions.save) {
      const m = this.list[this.n];
      if (!this.saved.has(m.i)) {
        const msg = this.actions.save(m);
        if (msg === true) { this.saved.add(m.i); this.note = ""; }
        else this.note = msg || "";
        this.paintHints();
      }
      return true;
    }
    return false;
  }
  close() {
    if (!this.on) return;
    this.on = false; $("#review").hidden = true; document.body.classList.remove("review");
    this.core.reelClose(); this.cut();
  }
}
