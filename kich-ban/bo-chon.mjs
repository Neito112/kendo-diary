// Bộ chọn kịch bản sảnh cho bản trình duyệt. Cùng luật, cùng số với ma-c++/LobbyDirector.cpp; kiem-thu.mjs so hai bản.
// Không tự lấy giờ, không dùng Math.random: cùng seed và cùng lời gọi thì ra cùng kết quả.
const NEN = { thuong: 100, vua: 45, hiem: 12, cuc: Math.fround(0.12) };
const GAN = 7, KHO_CAN = 260, HUT = Math.fround(0.09), NOI = Math.fround(0.14), M = (1n << 64n) - 1n;
const suKien = (d) => !!(d.xong || d.thua || d.thang || d.vang || d.moi || d.len);
const trongGio = (h, [a, b]) => (a <= b ? h >= a && h < b : h >= a || h < b);

export class BoChon {
  // kho: mảng kich_ban trong kich-ban.json. Chỉ đưa vào những kịch bản đã có động tác.
  constructor(kho, seed) {
    this.kho = kho; this.s = BigInt(seed) & M; this.co = []; this.gan = []; this.dang = null; this.batDau = 0; this.toi = -1; this.noi = false;
    this.tt = kho.map(() => ({ xem: 0, san: -1, ketCuoi: -1, dung: 0, lai: 0, cho: 0 }));
  }
  ngau() {
    let z = (this.s = (this.s + 0x9e3779b97f4a7c15n) & M);
    z = ((z ^ (z >> 30n)) * 0xbf58476d1ce4e5b9n) & M;
    z = ((z ^ (z >> 27n)) * 0x94d049bb133111ebn) & M;
    return Number((z ^ (z >> 31n)) >> 11n) / 9007199254740992;
  }
  // nc: { dungYen, tranVua: "thua" | "thang" | null, thuaLien, thangLien, gio, vangNgay, doMoi, lenCap, lanVao, vaiRanh: Set | null }
  duoc(i, nc, now) {
    const k = this.kho[i], d = k.dieu_kien;
    if (now < this.tt[i].san || this.gan.includes(i)) return false;
    if (nc.vaiRanh && k.vai.some((v) => !nc.vaiRanh.has(v))) return false;
    if ((nc.dungYen ?? 0) < (d.dung ?? 0) || (d.xong && d.xong !== nc.tranVua)) return false;
    if ((nc.thuaLien ?? 0) < (d.thua ?? 0) || (nc.thangLien ?? 0) < (d.thang ?? 0)) return false;
    if (d.gio && !trongGio(nc.gio ?? 12, d.gio)) return false;
    if ((nc.vangNgay ?? 0) < (d.vang ?? 0) || (nc.lanVao ?? 0) < (d.dem ?? 0)) return false;
    if ((d.moi && !nc.doMoi) || (d.len && !nc.lenCap)) return false;
    return !d.can || this.co.includes(d.can);
  }
  boc(nc, now) {
    const truoc = this.gan.length ? this.kho[this.gan.at(-1)] : null, w = this.kho.map(() => 0);
    let tong = 0;
    this.kho.forEach((k, i) => {
      if (!this.duoc(i, nc, now)) return;
      const t = this.tt[i];
      let x = NEN[k.hiem];
      x *= t.xem === 0 ? 1.6 : 1 / (1 + 0.35 * Math.min(t.xem, 6));
      x *= k.hiem === "cuc" ? 1 : 1 + Math.min(t.cho, 120) / 40;
      if (truoc) { if (truoc.nhom === k.nhom) x *= 0.45; if (truoc.cho === k.cho) x *= 0.6; }
      if (suKien(k.dieu_kien)) x *= 7;
      if (k.dieu_kien.can) x *= 2;
      if (t.lai) x *= 1.5;
      x *= 0.6 + 0.8 * this.ngau();
      w[i] = x; tong += x;
    });
    if (tong <= 0) return -1;
    let r = this.ngau() * Math.max(tong, KHO_CAN);
    if (r > tong) return -1; // kho cạn thì im lặng, đừng vét cảnh hiếm
    let chon = -1;
    for (let i = 0; i < w.length; i++) if (w[i] > 0) { chon = i; if ((r -= w[i]) <= 0) break; }
    w.forEach((x, i) => { if (x > 0) this.tt[i].cho = i === chon ? 0 : this.tt[i].cho + 1; });
    return chon;
  }
  // Gọi mỗi khung hoặc mỗi giây. Trả về null, hoặc { i, kichBan, ket, kieu: "tron" | "hut" | "noi", nhip, nin, lai }.
  hoi(nc, now) {
    if (this.dang) return null;
    if (this.toi < 0) this.toi = now + 3 + 5 * this.ngau();
    if (now < this.toi) return null;
    const i = this.boc(nc, now);
    if (i < 0) { this.toi = now + 5 + 10 * this.ngau(); this.noi = false; return null; }
    const k = this.kho[i], t = this.tt[i], p = { i, kichBan: k, ket: 0, kieu: "tron", nhip: 0.92 + 0.2 * this.ngau(), nin: 0, lai: !!t.lai };
    p.nin = 0.9 * this.ngau() * this.ngau();
    if (t.xem > 0 && !this.noi && !suKien(k.dieu_kien) && (k.hiem === "thuong" || k.hiem === "vua") && this.ngau() < HUT) { p.kieu = "hut"; p.ket = -1; }
    else {
      if (this.ngau() < NOI) p.kieu = "noi";
      const n = k.ket.length, het = (1 << n) - 1;
      if ((t.dung & het) === het) t.dung = 0;
      const con = [];
      for (let e = 0; e < n; e++) if (!((t.dung >> e) & 1) && (e !== t.ketCuoi || n === 1)) con.push(e);
      p.ket = con[Math.floor(this.ngau() * con.length)];
    }
    this.noi = false; this.dang = p; this.batDau = now;
    return p;
  }
  xong(now) {
    const p = this.dang;
    if (!p) return;
    const k = this.kho[p.i], t = this.tt[p.i];
    t.lai = 0;
    if (p.kieu !== "hut") { t.xem++; t.ketCuoi = p.ket; t.dung |= 1 << p.ket; const c = k.dieu_kien.tha; if (c && !this.co.includes(c)) this.co.push(c); }
    t.san = now + k.nghi_phut * 60 * (0.8 + 0.5 * this.ngau()) * (p.kieu === "hut" ? 0.3 : 1);
    this.gan.push(p.i); if (this.gan.length > GAN) this.gan.shift();
    this.noi = p.kieu === "noi";
    if (this.noi) this.toi = now + 0.4 + this.ngau();
    else { const a = this.ngau(); this.toi = now + 8 + 17 * a + (this.ngau() < 0.15 ? 30 * this.ngau() : 0); }
    this.dang = null;
  }
  // Người chơi bấm phím khi đang diễn. Trả quyền điều khiển ngay, đừng chờ hàm này.
  cat(now) {
    if (!this.dang) return;
    const t = this.tt[this.dang.i];
    if (now - this.batDau > 0.8 * this.dang.kichBan.giay) this.xong(now);
    else { t.lai = 1; t.san = now + 90 + 90 * this.ngau(); this.dang = null; }
    this.noi = false; this.toi = now + 6 + 8 * this.ngau();
  }
  luu(now) {
    return JSON.stringify({ v: 1, co: this.co, gan: this.gan.map((i) => this.kho[i].ma), tt: Object.fromEntries(this.kho.map((k, i) => [k.ma, { ...this.tt[i], san: Math.max(0, Math.trunc(this.tt[i].san - now)) }]).filter(([, t]) => t.xem || t.cho || t.lai || t.san)) });
  }
  doc(chu, now) { // bản lưu lạ hoặc hỏng: bỏ qua, bắt đầu lại từ đầu
    let o; try { o = JSON.parse(chu); } catch { return false; }
    if (o?.v !== 1) return false;
    const so = (x) => (Number.isFinite(x) ? x : 0);
    this.co = Array.isArray(o.co) ? o.co.filter((c) => typeof c === "string") : [];
    this.gan = (Array.isArray(o.gan) ? o.gan : []).map((m) => this.kho.findIndex((k) => k.ma === m)).filter((i) => i >= 0).slice(-GAN);
    this.kho.forEach((k, i) => { const t = o.tt?.[k.ma]; if (t && typeof t === "object") this.tt[i] = { xem: Math.max(0, so(t.xem)), san: now + so(t.san), ketCuoi: so(t.ketCuoi), dung: so(t.dung) | 0, lai: t.lai ? 1 : 0, cho: Math.max(0, so(t.cho)) }; });
    return true;
  }
}
