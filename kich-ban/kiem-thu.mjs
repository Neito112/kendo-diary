// node kich-ban/kiem-thu.mjs : kiểm dữ liệu, bộ chọn, và khớp với bản C++ (vet-mau.txt)
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { BoChon } from "./bo-chon.mjs";
const doc = (f) => readFileSync(new URL(f, import.meta.url), "utf8"), D = JSON.parse(doc("kich-ban.json")), K = D.kich_ban;
const vai = Object.keys(D.vai), tha = new Set(K.map((k) => k.dieu_kien.tha));
// dữ liệu
assert.equal(new Set(K.map((k) => k.ma)).size, K.length);
for (const k of K) { assert.equal(k.ket.length, 3, k.ma); assert(k.nhip.length >= 2 && k.giay > 0 && k.nghi_phut > 0, k.ma); assert(k.vai.every((v) => vai.includes(v)), k.ma); if (k.dieu_kien.can) assert(tha.has(k.dieu_kien.can), k.ma); }
for (const g of D.goi_an_mung) assert.equal(g.dong_tac.length, 3, g.ma);
// điều kiện của từng kịch bản: vừa đủ thì được, thiếu một chút thì không
for (const [i, k] of K.entries()) {
  const d = k.dieu_kien, b = new BoChon(K, 1), nc = { dungYen: d.dung ?? 0, tranVua: d.xong ?? null, thuaLien: d.thua ?? 0, thangLien: d.thang ?? 0, gio: d.gio?.[0] ?? 12, vangNgay: d.vang ?? 0, doMoi: !!d.moi, lenCap: !!d.len, lanVao: d.dem ?? 0 };
  if (d.can) { assert(!b.duoc(i, nc, 0), k.ma); b.co.push(d.can); }
  assert(b.duoc(i, nc, 0), k.ma);
  const thieu = { dung: { dungYen: d.dung - 1 }, xong: { tranVua: null }, thua: { thuaLien: d.thua - 1 }, thang: { thangLien: d.thang - 1 }, gio: { gio: d.gio?.[1] }, vang: { vangNgay: d.vang - 1 }, moi: { doMoi: false }, len: { lenCap: false }, dem: { lanVao: d.dem - 1 } };
  for (const q of Object.keys(d)) if (thieu[q]) assert(!b.duoc(i, { ...nc, ...thieu[q] }, 0), k.ma + " " + q);
}
// khớp từng dòng với bản C++
const ra = [];
for (let seed = 1; seed <= 12; seed++) {
  const b = new BoChon(K, seed); let n = 0;
  for (let now = 0; now < 5400; now += 0.5) {
    const nc = { dungYen: 60, lanVao: seed, gio: seed * 2, vangNgay: seed % 5, thuaLien: seed % 4, thangLien: seed % 7 === 0 ? 5 : 0, tranVua: seed % 3 === 0 ? "thua" : seed % 3 === 1 ? "thang" : null, doMoi: seed === 4, lenCap: seed === 5 };
    const p = b.hoi(nc, now);
    if (!p) continue;
    ra.push([seed, now.toFixed(1), p.kichBan.ma, p.ket, ["tron", "hut", "noi"].indexOf(p.kieu), +p.lai, p.nhip, p.nin]);
    if (++n % 9 === 0) { now += 2; b.cat(now); } else { now += p.kichBan.giay; b.xong(now); }
  }
}
const mau = doc("vet-mau.txt").trim().split("\n").map((l) => l.split(" "));
assert.equal(ra.length, mau.length);
ra.forEach((r, i) => { assert.equal(r.slice(0, 6).join(" "), mau[i].slice(0, 6).join(" "), "dòng " + (i + 1)); assert(Math.abs(r[6] - mau[i][6]) < 2e-5 && Math.abs(r[7] - mau[i][7]) < 2e-5); });
// lưu rồi đọc lại, bản hỏng, người vắng mặt
const ngay = { dungYen: 60, lanVao: 30 }, chay = (b, a, z, nc = ngay) => { const m = []; for (let t = a; t < z; t += 0.5) { const p = b.hoi(nc, t); if (p) { m.push(p); t += p.kichBan.giay; b.xong(t); } } return m; };
const a = new BoChon(K, 3); chay(a, 0, 7200); const l = a.luu(7200), c = new BoChon(K, 9); assert(c.doc(l, 0)); assert.equal(c.luu(0), l);
for (const x of ["", "rác", "{}", '{"v":1,"tt":{"ngui-kote":{"xem":"x"}},"gan":3,"co":null}']) { const e = new BoChon(K, 9); e.doc(x, 0); assert(chay(e, 0, 600).length > 5); }
assert.equal(chay(new BoChon(K, 1), 0, 600, { ...ngay, vaiRanh: new Set() }).length, 0);
for (const p of chay(new BoChon(K, 2), 0, 3600, { ...ngay, vaiRanh: new Set(["ban", "hanh"]) })) assert(p.kichBan.vai.every((v) => v === "ban" || v === "hanh"));
// không lặp trong 7 cảnh gần nhất, kết không lặp hai lần liền
for (let s = 1; s <= 20; s++) { const m = chay(new BoChon(K, s), 0, 4 * 3600), e = {}; m.forEach((p, i) => { assert(!m.slice(Math.max(0, i - 7), i).some((q) => q.i === p.i)); if (p.ket >= 0) { assert.notEqual(e[p.i], p.ket); e[p.i] = p.ket; } }); }
console.log("đạt:", K.length, "kịch bản,", ra.length, "lượt khớp bản C++");
