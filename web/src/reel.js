// Tua lại đòn hay sau trận: mỗi đòn một góc máy khác lúc đấu, chậm hẳn lúc kiếm chạm. Bấm F là bỏ qua hết.
const $ = (s) => document.querySelector(s);
const NTH = ["", "Ippon thứ nhất", "Ippon thứ hai"];
const DIP = 0.16; // giây tối đi giữa hai cảnh

export class Reel {
  constructor(core, { name, lack, cut }) {
    Object.assign(this, { core, name, lack, cut, on: false, shots: [], n: 0, t: 0, rel: 0 });
  }
  // Mỗi ippon hai lượt: lượt đầu gần tốc độ thật để thấy cả pha, lượt sau quay chậm sát chỗ chạm.
  open(who) {
    this.shots = [];
    for (const m of this.core.reel(4)) {
      const first = m.technique > 0 ? 1.75 : 1.25;
      const men = m.line === 1 || m.line === 6;
      this.shots.push({ m, shot: this.shots.length % 2 ? 0 : 1, lead: first, slow: false, until: m.kind === 0 ? 0.80 : 1.2 });
      if (m.kind === 0) this.shots.push({ m, shot: men ? (m.count === 2 ? 3 : 2) : 4, lead: 0.42, slow: true, until: 0.62 });
    }
    this.who = who;
    if (!this.shots.length) return false;
    this.on = true; this.n = -1; this.held = 0.5;
    document.body.classList.add("reel");
    this.next();
    return true;
  }
  next() {
    if (++this.n >= this.shots.length) { this.close(); return; }
    const s = this.shots[this.n], m = s.m;
    this.t = 0; this.rel = -s.lead;
    this.core.reelOpen(m.i, s.shot, s.lead);
    this.cut();
    const min = Math.floor(m.clock / 60), sec = String(Math.floor(m.clock % 60)).padStart(2, "0");
    $("#reel-name").textContent = this.name(m);
    const what = m.kind === 0 ? NTH[m.count] : m.kind === 3 ? "Hai bên cùng trúng, không ai được điểm" : `${m.kind === 1 ? "Phản đòn trúng" : "Suýt được"}, ${this.lack(m.flags)}`;
    $("#reel-what").textContent = `${this.who[m.who]}. ${what}. ${m.clock > 0.01 ? `Còn ${min}:${sec}` : "Encho"}`;
    $("#reel").dataset.who = m.who ? "white" : "red";
  }
  step(dt) {
    const s = this.shots[this.n];
    this.t += dt; this.held -= dt;
    this.rel = this.core.reelStep(dt, s.slow ? 1 : 0);
    const left = (s.until - this.rel) / (s.slow ? 0.45 : 1);
    $("#reel-dip").style.opacity = Math.max(0, 1 - this.t / DIP, 1 - left / DIP).toFixed(2);
    if (this.rel >= s.until) this.next();
  }
  // Phím còn giữ từ trong trận thì nửa giây đầu chưa tính là bỏ qua.
  skip() { if (this.on && this.held <= 0) this.close(); }
  close() {
    this.on = false;
    document.body.classList.remove("reel");
    this.core.reelClose(); this.cut();
    this.done?.();
  }
}
