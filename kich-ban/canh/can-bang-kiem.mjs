// Kiếm trên ngón tay, kết A: dựng shinai trên ngón trỏ, nghiêng đâu chạy theo đó, ra khỏi khung, quay lại không còn kiếm.
import { DongThoiGian, diBo } from "../may-dung.mjs";
export default { ma: "can-bang-kiem", ket: 0, dai: 12.6, may: { dung: [-.8, 1.75, 5.0], nhin: [.1, 1.3, 0], mm: 38 },
  loi: [[8.6, "ban", "Cộp."]],
  nguoi: { nam() {
    const A = new DongThoiGian();
    A.to(0, 0, { x: -.35, y: 0, huong: 0, net: "nghiem", kiem_dung: [0, 0], tay_r: [-24, -34, 122], ngon_r: [.15, -.1, 1], cai_r: [1, -.2, .1], nam_r: .8, tro_r: 0, khuyu_r: [-.7, -.2, -.6], tay_l: [30, -14, 88], chan_l: [8, 0, 0], chan_r: [-8, 0, 0], dau: [0, -14, 0], ey: 16 });
    A.to(1.2, .5, { kiem_dung: [5, 0], net: "nin", dau: [6, -18, 3], ex: 8 }).to(2.2, .45, { kiem_dung: [11, 2], tay_r: [-34, -36, 120], x: -.55, lung: [0, 2, -6], dau: [-10, -16, -4], ex: -10, nay: 1 });
    A.to(3.1, .5, { kiem_dung: [-8, -2], tay_r: [-12, -38, 126], x: -.25, lung: [0, 1, 7], dau: [12, -18, 5], ex: 12, net: "soc" });
    A.to(4.0, .35, { net: "nin" }).to(4.6, .55, { kiem_dung: [12, 3], tay_r: [-38, -34, 118], x: -.6, lung: [0, 3, -9], dau: [-14, -14, -6], ex: -.35, nay: 1 });
    A.to(5.6, .6, { kiem_dung: [-10, -3], tay_r: [-8, -40, 128], x: -.05, lung: [0, 0, 9], dau: [16, -18, 6], ex: 16, net: "soc" });
    A.to(6.6, .5, { kiem_dung: [11, 2], x: .3, tay_r: [-30, -36, 122], lung: [0, 3, -8], dau: [-12, -12, -5], ex: -12, net: "nin", nay: 1 });
    A.to(7.5, .55, { kiem_dung: [-9, -2], x: .7, tay_r: [-18, -38, 124], lung: [0, 4, 6], dau: [10, -16, 4], ex: 10, net: "soc" }); // ra khỏi khung
    A.to(8.5, .18, { tay_r: [-28, -20, 96], ngon_r: [-.05, -.4, -.9], nam_r: .3, dau: [0, 14, 0], ey: -16, net: "meu" }); // cộp, kiếm mất
    A.to(9.2, .5, { net: "khong", dau: [0, 4, 0], ey: -6 }).chop(9.4);
    const chay = [[2.2, 1.4, -.35, -.25], [4.6, 1.6, -.25, -.05], [6.6, 1.45, -.05, .7]].map(([t0, giay, a, b]) => diBo({ t0, giay, tu: [a, 0], toi: [b, 0], buoc: 4, nhac: 6, vung: 0 }));
    const ve = diBo({ t0: 9.3, giay: 1.5, tu: [.7, 0], toi: [.45, 0], buoc: 3, nhac: 3, vung: .5 });
    const moc = [[2.2, 3.6], [4.6, 6.2], [6.6, 8.05]];
    return { tl: A, truoc: (K, t, c) => { if (t >= 8.4) c.kiem_dung = null; // cộp: kiếm rơi mất khỏi khung
      const i = moc.findIndex(([a, b]) => t >= a && t < b); if (i >= 0) { chay[i](K, t, c); c.huong = 0; const nhay = Math.sin(Math.PI * (t - moc[i][0]) / (moc[i][1] - moc[i][0])) * 2.7; c.chan_l = [...c.chan_l]; c.chan_r = [...c.chan_r]; c.chan_l[2] += nhay; c.chan_r[2] += nhay; } else if (t >= 9.3) { ve(K, t, c); if (t < 10.8 && c.chan_l) { const nhay = Math.sin(Math.PI * (t - 9.3) / 1.5) * 2; c.chan_l = [...c.chan_l]; c.chan_r = [...c.chan_r]; c.chan_l[2] += nhay; c.chan_r[2] += nhay; } } else if (t > 3.6 && t < 4.6) c.x = -.25; else if (t > 6.2 && t < 6.6) c.x = -.05; else if (t > 8.05 && t < 9.3) c.x = .7; if (t >= 9.3) c.huong = 0; } };
  } } };
