// Gói ăn mừng "Không Có Gì Đâu", động tác 1 (đã duyệt giọng hài): ngó quanh, quay lưng vung nắm đấm ba cái, quay lại mặt nghiêm.
import { DongThoiGian, cong, tru, mv, mm, ypr, nhan, datDoRoi } from "../may-dung.mjs";
const TAM_MEN = [-.132, -7.276, 154.745]; // tâm hộp bao của men ở dáng nghỉ, cm
export default { ma: "khong-co-gi-1", dai: 5.6, may: { dung: [.62, 1.42, 2.6], nhin: [.04, 1.27, 0], mm: 48 },
  boQua: { "trượt chân": "quay lưng tại chỗ 152 độ trong 0,4 giây, hai bàn chân xoay cùng lúc" },
  nguoi: { nam({ THREE }) {
    const A = new DongThoiGian(1.2);
    A.to(0, 0, { x: 0, y: 0, huong: 0, net: "nghiem", tay_l: [35, -9, 95], ngon_l: [-.55, -.45, -.7], cai_l: [-.2, -1, .3], khuyu_l: [.9, .5, 0], nam_l: .35 }).to(.7, .12, { ex: 24 }).to(1.15, .12, { ex: -24 }).to(1.6, .12, { ex: 0 });
    A.to(1.7, .42, { huong: 152, dau: [0, 6, 0], lung: [0, 6, 0] }).to(2.12, .18, { tay_theo_nguc_r: 0, tay_r: [-29, -21, 137], ngon_r: [.1, -.25, .95], cai_r: [.5, .6, .5], nam_r: 1, ngoncai_r: 1, khuyu_r: [-.8, .4, -.6], vai_l: [5, 4], vai_r: [5, 4], net: "gao" });
    for (const u of [2.35, 2.68, 3.01]) A.to(u, .13, { tay_r: [-27, -20, 108], lung: [0, 17, 0], dau: [0, 12, 0], hong: [0, 2, -6], nay: 1 }).to(u + .15, .16, { tay_r: [-29, -21, 139], lung: [0, 6, 0], dau: [0, 3, 0], hong: [0, 0, -.6] });
    A.to(3.4, .25, { tay_theo_nguc_r: 1, tay_r: [-28, -6, 84], ngon_r: [-.05, -.18, -1], cai_r: [.25, -1, .1], nam_r: .32, khuyu_r: [-.55, .9, 0], vai_l: [0, 0], vai_r: [0, 0], lung: [0, 2, 0], dau: [0, -2, 0] }).to(3.5, .42, { huong: 0, net: "nghiem" });
    A.to(4.3, .7, { lung: [0, -2, 0] }).to(4.75, .35, { net: { "mouth-corner-puller": .35, "mouth-compression": .8, "eyebrows-right-up": .5 } }).chop(4.2);
    // men kẹp dưới tay trái, đi theo ngực
    return { tl: A, sau: (K) => { const U = K.R.spine_03; return { doRoi: { mon: "men", dat: datDoRoi(THREE, cong(K.T.spine_03, mv(U, tru(nhan([37, -7, 108], K.k), K.h("spine_03")))), mm(U, ypr(20, 20, 0)), TAM_MEN, [1, 0, 0, 0, 1, 0, 0, 0, 1]) } }; } };
  } } };
