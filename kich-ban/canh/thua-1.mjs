// Thua về, kết A: vào sảnh, diễn lại đòn thua bằng tay không thật chậm, dừng chỗ sai, diễn lại thắng, tự giơ cờ rất nhỏ.
import { DongThoiGian, diBo } from "../may-dung.mjs";
export default { ma: "thua-1", ket: 0, dai: 10, may: { dung: [-.65, 1.5, 3.1], nhin: [.05, 1.22, 0], mm: 47 },
  nguoi: { nam() {
    const A = new DongThoiGian();
    A.to(0, 0, { x: 0, y: .85, huong: 0, net: "meu", dau: [0, 10, 0], ey: -16, lung: [0, 6, 0], tay_l: [26, -12, 84], tay_r: [-26, -12, 84], chan_l: [8, 0, 0], chan_r: [-8, 0, 0] });
    A.to(2.1, .4, { net: "khong", dau: [0, 2, 0], ey: -4, lung: [0, 2, 0] }).chop(2.3);
    // diễn lại chậm: hai tay như cầm kiếm vô hình, giơ lên rồi chém xuống nửa chừng
    A.to(2.8, .8, { tay_l: [10, -30, 104], tay_r: [-8, -38, 122], ngon_l: [0, -.85, .5], ngon_r: [0, -.85, .5], nam_l: .9, nam_r: .9, khuyu_l: [.7, .1, -.6], khuyu_r: [-.7, .1, -.6], net: "nghiem", dau: [0, -4, 0], ey: 4, chan_l: [7, 12, 0], chan_r: [-7, -19, 0] });
    A.to(4.0, 1.0, { tay_l: [6, -24, 158], tay_r: [-4, -30, 172], lung: [0, -5, 0], dau: [0, -10, 0], ey: 12 });
    A.to(5.2, .9, { tay_l: [8, -38, 122], tay_r: [-6, -48, 140], lung: [0, 7, 0], dau: [0, 2, 0], ey: -2, net: { "eyebrows-inner-up": .7, "mouth-compression": .7 } }); // dừng ở chỗ sai
    A.to(6.4, .35, { net: "soc", dau: [0, -6, 0], ey: 8 }).to(6.9, .3, { net: "nin", dau: [0, 5, 0] }).to(7.25, .3, { dau: [0, -3, 0] }); // gật gù, tỉnh ra
    A.to(7.7, .45, { tay_l: [6, -24, 160], tay_r: [-4, -30, 174], lung: [0, -5, 0], net: "nghiem" });
    A.to(8.25, .22, { tay_l: [9, -42, 118], tay_r: [-7, -54, 136], lung: [0, 9, 0], hong: [0, 0, -4], net: "gao", nay: 1 }); // lần này thắng
    A.to(8.85, .35, { net: "cuoi", lung: [0, 2, 0], tay_r: [-26, -14, 86], ngon_r: [0, -.3, -.95], cai_r: [.3, -.9, .1], nam_r: .3, tay_l: [22, -26, 150], ngon_l: [0, -.2, 1], tro_l: 0, nam_l: .15, dau: [6, -8, 3], ex: 8 }); // tự giơ cờ rất nhỏ
    A.to(9.45, .3, { net: "nin", dau: [0, -2, 0] }).chop(9.6);
    return { tl: A, truoc: diBo({ t0: .2, giay: 2.2, tu: [0, .85], toi: [0, 0], buoc: 2, nhac: 5, vung: 0 }) };
  } } };
