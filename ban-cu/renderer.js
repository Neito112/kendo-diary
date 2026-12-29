'use strict';
/* KENDO FIGHT v2 — renderer.js
   Port rig2.py (A2) sang canvas:
   - pose_params(): cùng 19 clip, cùng góc/timing theo POSES-STUDY
     (kote vung nhỏ, do chém chéo, tsuki không giơ, furikaburi 45°,
     parry nhỏ, seme vững, feint nửa chừng, fumikomi giữ chudan,
     jodan hidari + katate-men/katate-kote).
   - compose(): thứ tự legs → torso → cap → armL → shinai → armR
     → head; solver 2 tay trên chuôi (1 tay khi katate).
   - 3 chế độ: OTS (pose-swap ảnh back/front), POV, SIDE (rig cutout).
   Tối ưu: parts resize 50% lúc load, vẽ bằng drawImage có transform.
   Chạy node được phần pose_params (không DOM) để test số. */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.KFRenderer = factory();
})(typeof self !== 'undefined' ? self : this, function () {

const D = 180 / Math.PI;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => v < a ? a : (v > b ? b : v);
// Tỉ lệ ảnh: Image có naturalWidth, canvas (half-size A7) chỉ có width.
const imgAspect = img => (img.naturalWidth || img.width) / (img.naturalHeight || img.height);
const easeOut = x => 1 - Math.pow(1 - x, 3);
const easeIn = x => x * x;
const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/* ---------- A7: TÔ MÀU TRANG PHỤC RUNTIME ----------
   Art gốc vẽ 1 bộ chàm navy duy nhất. Tủ đồ tô lại bằng HSL remap:
   giữ nguyên độ sáng tương đối của từng pixel (nếp gấp vẫn tối,
   highlight vẫn sáng), chỉ đổi hue/saturation sang màu đích:
     new_l = clamp(cur_l + (target_l - base_l), 0.02, 0.98).
   base_* là màu gốc của từng loại vật liệu trong art (đo bằng PIL).
   Mọi part đều là full-canvas 560x1120 cùng hệ tọa độ figure
   (vẽ legs -> torso -> armL -> shinai -> armR -> head).
   Vùng đo (tọa độ half, đã soi bằng mắt + PIL):
   - torso: keikogi y<440, do y440-550, tare y555-680
   - head: men y95-300; dây himo x<106, y130-295; tenugui x108-134, y90-200;
     mengane góc nghiêng là dải cong hẹp x234-256, y101-229
   - legs: tare là panel x135-315, y574-690; zekken (248,568),(312,575),
     (300,610),(240,600); còn lại là hakama
   - armL: tay áo keikogi, do y440-545, tare x240-315 y545-650, găng kote
   - armR: tay áo keikogi, găng kote, viền do đen y440-545
   - back (OTS): men/keikogi/hakama theo y-band từng ảnh; dây himo
     x225-300 từ đáy men tới đáy keikogi; lưỡi tre shinai y<400
   - povHands (A10: đã cắt tay áo/cẳng tay — chỉ còn 2 găng kote trắng + kiếm): găng trắng giữa, tsuba tròn (430,228)
     rx70 ry35, tsuka x400-580 y220-400
   - shinai: tsuka x<0.22, tsuba x0.22-0.27, tre x0.27-0.96, sakigawa x>0.96
   legs_jodan: chỉ tô hakama (tư thế khác, panel zekken không hiện rõ). */
function hexToRgb(hex) {
  let h = hex.slice(1);
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; // #c22 -> #cc2222
  const n = parseInt(h, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d > 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60; if (h < 0) h += 360;
  }
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  return [h, s, l];
}
function hslToRgb(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r, g, b;
  if (h < 60) { r = c; g = x; b = 0; }
  else if (h < 120) { r = x; g = c; b = 0; }
  else if (h < 180) { r = 0; g = c; b = x; }
  else if (h < 240) { r = 0; g = x; b = c; }
  else if (h < 300) { r = x; g = 0; b = c; }
  else { r = c; g = 0; b = x; }
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}
function hexToHsl(hex) { const c = hexToRgb(hex); return rgbToHsl(c[0], c[1], c[2]); }
function rgbToHsv(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d > 0) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60; if (h < 0) h += 360;
  }
  return [h, max === 0 ? 0 : d / max, max];
}
// Phân loại vật liệu 1 pixel (đo bằng PIL trên art gốc):
// cloth = vải chàm (h~232, s~0.6, v 0.3-0.6); armor = đen/tối (v<0.3
// hoặc gần như không màu v<0.2); glove = trắng (s<0.12, v>0.8);
// bamboo = tre vàng (h 30-55, v>0.65); leather = da/nâu (h 8-45,
// v 0.18-0.75); skin = da người (s thấp hơn, v>0.6).
const _classifyCache = new Map();
function classifyPixel(r, g, b, a) {
  if (a < 8) return 'none';
  const ck = (r << 16) | (g << 8) | b;
  const cached = _classifyCache.get(ck);
  if (cached !== undefined) return cached;
  const out = classifyPixelRaw(r, g, b);
  if (_classifyCache.size > 400000) _classifyCache.clear();
  _classifyCache.set(ck, out);
  return out;
}
function classifyPixelRaw(r, g, b) {
  const hsv = rgbToHsv(r, g, b);
  const h = hsv[0], s = hsv[1], v = hsv[2];
  if (s < 0.12 && v > 0.8) return 'glove';
  if (v < 0.18) return 'armor'; // rất tối = giáp đen / viền / dây (kể cả #16161d s=0.24)
  if (s < 0.12 && v < 0.2) return 'armor';
  if (h >= 210 && h <= 250 && s > 0.35) return v < 0.3 ? 'armor' : 'cloth';
  if (h >= 30 && h <= 55 && s > 0.25 && v > 0.82) return 'bamboo'; // tre sáng (v~0.9); thêu vàng v<=0.8 không lọt
  if (h >= 12 && h <= 40 && s > 0.15 && s <= 0.45 && v > 0.6) return 'skin';
  if (h >= 8 && h <= 45 && s > 0.25 && v >= 0.18 && v <= 0.75) return 'leather';
  return 'other';
}
// Màu gốc của từng loại vật liệu trong art (đo bằng PIL).
const TINT_BASE = {
  cloth: '#2b3a8f', armor: '#16161d', glove: '#f2ede4',
  bamboo: '#e8c88f', leather: '#6e4a38'
};
// Nền sáng cho 1 pixel 'armor' khi chuyển lightness (A7FIX).
// Pixel chàm đậm (h 210-250, s>0.35, v>=0.18) là VẢI chàm tối
// (lưới men, nếp tare, nếp hakama), không phải giáp đen: dùng nền
// cloth (l 0.36) thay vì armor (l 0.09). Dùng nền armor cho chúng
// thì khi tô sang chàm bị nâng +0.27 thành xanh sáng chói
// (55,74,181) và mất tương phản — gốc lỗi khối xanh ở góc ngang.
// Giáp đen thật (v<0.18 hoặc không màu) vẫn dùng nền armor.
function tintBase(r, g, b, cls) {
  if (cls === 'glove') return TINT_BASE.glove;
  if (cls === 'armor') {
    const hsv = rgbToHsv(r, g, b);
    if (hsv[0] >= 210 && hsv[0] <= 250 && hsv[1] > 0.35 && hsv[2] >= 0.18) return TINT_BASE.cloth;
    return TINT_BASE.armor;
  }
  return TINT_BASE.cloth;
}
function remapColor(r, g, b, targetHex, baseHex) {
  const t = hexToHsl(targetHex), b0 = hexToHsl(baseHex);
  const cur = rgbToHsl(r, g, b);
  const l = clamp(cur[2] + (t[2] - b0[2]), 0.02, 0.98);
  return hslToRgb(t[0], t[1], l);
}
function pointInPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) inside = !inside;
  }
  return inside;
}
const ZEKKEN_POLY = [[248, 568], [312, 575], [300, 610], [240, 600]];
const TARE_POLY = [[138, 574], [240, 574], [238, 658], [140, 658]]; // A34b: dung vat tare that (do alpha part legs), truoc day hop 135-315x574-690 to ca hakama thanh dai xanh chu nhat
const TARE_POLY_ARML = [[240, 555], [298, 555], [298, 650], [240, 650]]; // A34b: tranh an vao gote x>=300
const TENUGUI_BOX = { x0: 108, y0: 90, x1: 134, y1: 200 }; // A20: khan sau men goc nghieng (half coords)
const MENGANE_BOX = { x0: 232, y0: 98, x1: 284, y1: 232 }; // A21: mengane cong loi ra truoc (x toi 557 art / 278 half) — khong tint
const HIMO_BAND_HEAD = { x: 106, y0: 130, y1: 295 };
const HIMO_BAND_TORSO = { x0: 90, x1: 170, y0: 269, y1: 440 };
const BACK_ZONES = {
  back: { men: [120, 320], keikogi: [320, 555], hakama: [555, 1080] },
  backWindup: { men: [240, 360], keikogi: [360, 575], hakama: [575, 1025] },
  backJodan: { men: [275, 400], keikogi: [400, 565], hakama: [565, 1041] }
};
const POV_TSUBA = { cx: 484, cy: 295, rx: 44, ry: 22 }; // đĩa tsuba (đo bằng mắt + PIL, art mới kiếm thẳng 08/12)
const POV_TSUKA = { x0: 460, y0: 310, x1: 515, y1: 640 }; // chuôi dọc giữa ảnh mới (đo bằng mắt + PIL, art mới kiếm thẳng 08/12)

/* ---------- Họa tiết item thật + dáng đồ lót trong ----------
   Mỗi món trang phục có design {pattern, base, accent, accent2}
   (items.js). patternAt trả [màu họa tiết, alpha] tại tọa độ
   half-base (560x1120) trong vùng trang phục, hoặc null. Họa tiết
   cỡ lớn (sọc 18, sóng 44, hoa ~26, mây ~40) để thấy rõ ở cỡ
   nhân vật sảnh/phòng thay đồ, không mờ nhạt. */
function distSeg(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const t = clamp(((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy), 0, 1);
  const ex = px - (x1 + dx * t), ey = py - (y1 + dy * t);
  return Math.sqrt(ex * ex + ey * ey);
}
const mod = (a, n) => ((a % n) + n) % n;
function patternAt(design, slot, part, x, y) {
  if (!design || !design.pattern) return null;
  const A = design.accent, A2 = design.accent2 || design.accent;
  const back = part === 'back' || part === 'backWindup' || part === 'backJodan';
  const z = back ? BACK_ZONES[part] : null;
  switch (design.pattern) {
    case 'sashiko': { // hàng chỉ trắng đứt đoạn chạy ngang
      const row = Math.floor(y / 16);
      if (mod(y, 16) < 3.6 && mod(x + (row % 2) * 11, 22) < 13) return [A, 0.92];
      return null;
    }
    case 'men-mesh': { // chỉ khâu ngang mảnh trên men-dare
      const row = Math.floor(y / 17);
      if (mod(y, 17) < 2.4 && mod(x + (row % 2) * 8, 19) < 9) return [A, 0.38];
      return null;
    }
    case 'seigaiha': case 'men-pattern': { // sóng biển vòng cung đồng tâm
      const cw = design.pattern === 'men-pattern' ? 32 : 46;
      const ch = cw / 2;
      const row = Math.floor(y / ch);
      const off = (row % 2) * (cw / 2);
      const cx = Math.floor((x + off) / cw) * cw + cw / 2 - off;
      const cy = (row + 1) * ch;
      const dist = Math.hypot(x - cx, y - cy);
      if (mod(dist, ch) < 3.4) return [A, 0.88];
      if (mod(dist + ch / 2, ch) < 2) return [A2, 0.55];
      return null;
    }
    case 'stripes': { // sọc dọc đậm xen sọc sáng
      const m = mod(x, 19);
      if (m < 5.5) return [A, 0.85];
      if (m >= 9 && m < 11.5) return [A2, 0.8];
      return null;
    }
    case 'check': { // caro đậm nhạt đan ô
      const mx = mod(x, 32), my = mod(y, 32);
      if (mx < 7 && my < 7) return [A, 0.9];
      if (mx < 7 || my < 7) return [A, 0.55];
      if (mx >= 16 && mx < 19) return [A2, 0.6];
      return null;
    }
    case 'sakura': { // hoa anh đào 5 cánh rải đều, tâm vàng
      const row = Math.round(y / 66);
      const cx = Math.round((x - (row % 2) * 38) / 76) * 76 + (row % 2) * 38;
      const cy = row * 66;
      const dx = x - cx, dy = y - cy;
      if (dx * dx + dy * dy > 324) return null;
      if (dx * dx + dy * dy < 12) return [A2, 0.95];
      for (let k = 0; k < 5; k++) {
        const a = k * Math.PI * 2 / 5 - Math.PI / 2;
        const px = Math.cos(a) * 8, py = Math.sin(a) * 8;
        if ((dx - px) * (dx - px) + (dy - py) * (dy - py) < 49) return [A, 0.95];
      }
      return null;
    }
    case 'cloud': { // mây xoắn thêu: vòng cung kép + đuôi ngang
      const row = Math.round(y / 56);
      const cx = Math.round((x - (row % 2) * 41) / 82) * 82 + (row % 2) * 41;
      const cy = row * 56;
      const dist = Math.hypot(x - cx, y - cy);
      if ((dist > 8 && dist < 11.5) || (dist > 16 && dist < 19.5)) return [A, 0.92];
      if (Math.abs(y - (cy + 12)) < 2.6 && x > cx - 26 && x < cx + 30) return [A, 0.85];
      return null;
    }
    case 'woodgrain': { // vân gỗ lượn ngang
      const v = Math.sin((y + 7 * Math.sin(x / 36) + 3 * Math.sin(x / 13)) / 6.5);
      if (v > 0.62) return [A, 0.8];
      if (v < -0.78) return [A2, 0.7];
      return null;
    }
    case 'pleats': case 'pleats-hem': { // nếp dọc sâu + mép bắt sáng (+ viền gấu)
      if (design.pattern === 'pleats-hem' && !back && (y > 966 && y < 976 || y > 990 && y < 1000)) return [A, 0.92];
      if (design.pattern === 'pleats-hem' && back && y > z.hakama[1] - 62 && y < z.hakama[1] - 52) return [A, 0.92];
      const m = mod(x, 34);
      if (m < 4.5) return [design.pattern === 'pleats-hem' ? A2 : A, 0.7];
      if (m >= 7 && m < 9.5) return [A2 === A ? A : (design.pattern === 'pleats' ? A2 : '#6a6a78'), 0.5];
      return null;
    }
    case 'trim': { // áo trắng: viền cổ + gấu tay áo chàm đậm
      if (back) { if (y > z.keikogi[0] + 6 && y < z.keikogi[0] + 34) return [A, 0.95]; return null; }
      if (part === 'torso' && y > 314 && y < 340) return [A, 0.95]; // viền cổ (dưới men-dare)
      if ((part === 'armR' || part === 'armL' || part === 'torso') && x > 258 && x < 296 && y > 330) return [A, 0.95]; // gấu tay
      return null;
    }
    case 'trim-hem': { // quần trắng: gấu viền chàm hai đường
      if (!back && (y > 958 && y < 978 || y > 986 && y < 994)) return [A, 0.95];
      if (back && (y > z.hakama[1] - 72 && y < z.hakama[1] - 52)) return [A, 0.95];
      const m = mod(x, 34);
      if (m < 3.5) return [A2, 0.6];
      return null;
    }
    case 'trim-edge': { // men đen: viền đỏ quanh mép men-dare
      if (back) { if (y > z.men[1] - 30 && y < z.men[1] - 4) return [A, 0.95]; return null; }
      if (y > 252 && y < 284) return [A, 0.95]; // mép dưới men-dare
      if (y > 78 && y < 96) return [A, 0.9]; // mép trên
      return null;
    }
    case 'embroidery': case 'engraved': { // thêu/chạm trám chéo + điểm
      const d1 = mod(x + y, 30), d2 = mod(x - y, 30);
      if (d1 < 3.2 || d2 < 3.2) return [A, 0.85];
      if (mod(x, 30) > 12 && mod(x, 30) < 18 && mod(y, 30) > 12 && mod(y, 30) < 18) return [A2, 0.8];
      return null;
    }
    case 'stitched': { // chỉ khâu chéo trên kote trắng
      if (mod(x + y, 22) < 3 && mod(x, 18) < 11) return [A, 0.85];
      if (mod(x - y, 22) < 2.2 && mod(y, 18) < 11) return [A, 0.55];
      return null;
    }
    case 'leather-shine': case 'shine': { // vệt sáng chéo trên da/do bóng
      const m = mod(x + y * 0.7, 110);
      if (m < 30) return [A, design.pattern === 'shine' ? 0.34 : 0.42];
      if (mod(x - y, 26) < 2.4) return [A, 0.4]; // đường chỉ/viền mờ
      return null;
    }
    case 'tare-trim': { // chỉ viền quanh mép vạt tare
      if (part === 'legs') {
        if (y > 632 && y < 652) return [A, 0.95];
        if ((x < 152 || x > 226) && y > 580) return [A, 0.9];
      } else if (part === 'armL') {
        if (y > 624 && y < 644) return [A, 0.95];
        if (x < 254 || x > 284) return [A, 0.9];
      } else if (part === 'torso') {
        if (y > 630) return [A, 0.95];
        if (x < 112) return [A, 0.9];
      }
      const m = mod(x, 30);
      if (m < 3.5) return [A2, 0.45];
      return null;
    }
    case 'underwear-top': { // áo lót trắng ôm: viền cổ/gấu chàm + gân vải
      if (back) { if (y > z.keikogi[0] + 4 && y < z.keikogi[0] + 26) return [A, 0.95]; }
      else {
        if (part === 'torso' && y > 312 && y < 334) return [A, 0.95]; // viền cổ tròn (dưới men-dare)
        if ((part === 'armR' || part === 'armL') && x > 252 && x < 282 && y > 330) return [A, 0.95]; // viền gấu tay ôm
      }
      if (mod(y, 10) < 2) return [A2, 0.18]; // gân vải lót
      return null;
    }
    case 'underwear-bottom': { // quần lót dài: gấu viền chàm + sọc dọc hông + gân vải
      if (!back && y > 946 && y < 968) return [A, 0.95]; // viền gấu ống quần
      if (back && y > z.hakama[1] - 84 && y < z.hakama[1] - 62) return [A, 0.95];
      if (!back && ((x > 298 && x < 310) || (x > 46 && x < 58)) && y > 700) return [A, 0.85]; // sọc thể thao dọc ống
      if (mod(y, 10) < 2) return [A2, 0.16];
      return null;
    }
    default: return null;
  }
}
/* Dáng đồ lót trong: tháo keikogi/hakama thì vải rộng của art gốc
   bị XÓA ngoài dáng ôm (tay áo ôm theo trục tay, thân ôm, ống quần
   dài ôm theo trục chân) — không phải tô trắng nguyên dáng cũ.
   Giáp bogu (men/kote/do/tare) giữ nguyên, mặc ngoài như thường.
   Trả true = giữ pixel trang phục này. */
function underwearKeep(part, slot, x, y) {
  const back = part === 'back' || part === 'backWindup' || part === 'backJodan';
  if (slot === 'keikogi') {
    if (back) {
      const z = BACK_ZONES[part], cx = part === 'back' ? 282 : 270;
      if (Math.abs(x - cx) <= 96) return true;
      if (y < z.keikogi[0] + 80 && Math.abs(x - cx) <= 124) return true; // vai/tay ngắn
      return false;
    }
    if (part === 'torso' || part === 'armR' || part === 'armL') {
      if (x >= 86 && x <= 234 && y >= 268 && y < 448) return true; // thân ôm
      if ((x - 178) * (x - 178) + (y - 338) * (y - 338) < 3600) return true; // vai
      if (part !== 'armL' && distSeg(x, y, 172, 342, 304, 450) < 32) return true; // tay phải ôm
      if (part === 'armL' && distSeg(x, y, 168, 392, 300, 510) < 30) return true; // tay trái ôm
      if (part === 'torso' && distSeg(x, y, 168, 392, 300, 510) < 30) return true;
      return false;
    }
    return true; // povHands/lobbyFace: mảnh tay áo nhỏ = tay áo lót
  }
  if (slot === 'hakama') {
    if (back) {
      const z = BACK_ZONES[part], cx = part === 'back' ? 282 : 270;
      if (y < z.hakama[0] + 170 && Math.abs(x - cx) <= 134) return true; // hông dưới tare
      if (part === 'backWindup') {
        return distSeg(x, y, 198, 720, 120, 1012) < 59 || distSeg(x, y, 366, 720, 450, 1012) < 59;
      }
      if (part === 'backJodan') {
        return distSeg(x, y, 216, 680, 176, 1006) < 61 || distSeg(x, y, 338, 680, 362, 905) < 59;
      }
      return distSeg(x, y, 206, 680, 188, 1006) < 61 || distSeg(x, y, 362, 680, 388, 1006) < 61;
    }
    if (part === 'legs' || part === 'legs_jodan') {
      if (y < 708 && x >= 102 && x <= 328) return true; // hông/đùi trên dưới tare
      if (distSeg(x, y, 248, 640, 258, 1008) < 51) return true; // ống chân trước
      if (distSeg(x, y, 170, 650, 88, 992) < 46) return true; // ống chân sau
      return false;
    }
    return true;
  }
  return true;
}

// Tô 1 ImageData theo part + màu loadout đã resolve (items.js).
// data: ImageData (browser) hoặc {data:Uint8ClampedArray,width,height} (node test).
// Trả về số pixel đã đổi màu.
function tintImageData(imgData, w, h, part, colors, opts) {
  const d = imgData.data;
  let changed = 0;
  const tenuguiPair = colors.tenugui === 'blue' ? ['#2b3a8f', '#f2ede4']
    : colors.tenugui === 'red' ? ['#f2ede4', '#c22'] : ['#f2ede4', '#2b3a8f'];
  const isZekkenPart = (part === 'legs' || part === 'armL');
  // A35: art goc do phan giai day du; toa do vung o he half-base.
  const baseW = part === 'povHands' ? 960 : part === 'shinai' ? 1368 : 560;
  const baseH = part === 'povHands' ? 640 : part === 'shinai' ? 456 : 1120;
  const _sc = w / baseW;
  const kx = opts && opts.kx ? opts.kx : (Math.abs(_sc - h / baseH) < 0.01 ? baseW / w : 1);
  const ky = opts && opts.ky ? opts.ky : (Math.abs(_sc - h / baseH) < 0.01 ? baseH / h : 1);
  const ox = opts && opts.ox ? opts.ox : 0; // offset half-base của sub-rect (bbox)
  const oy = opts && opts.oy ? opts.oy : 0;
  const designs = colors.designs || {};
  const noPatternPart = part === 'lobbyBag' || part === 'lobbyCloth' || part === 'lobbyFace' || part === 'shinai';
  // Đồ lót trong: cần mask xóa để vẽ viền dáng mới (2 lượt).
  const eraseActive = (colors.keikogiNone || colors.hakamaNone) &&
    ['torso', 'armL', 'armR', 'legs', 'legs_jodan', 'back', 'backWindup', 'backJodan'].includes(part);
  const decisions = eraseActive ? {
    n: 0, idx: new Int32Array(w * h), code: new Int32Array(w * h),
    erase: new Uint8Array(w * h), targets: [], bases: [], slots: [], codeOf: new Map()
  } : null;
  const eraseMask = eraseActive ? new Uint8Array(w * h) : null;
  const remapCache = new Map();
  let lastTarget = null, lastBase = null, lastMap = null;
  const cachedRemap = (r, g, b, target, base) => {
    let m;
    if (target === lastTarget && base === lastBase) m = lastMap;
    else {
      const key = target + '|' + base;
      m = remapCache.get(key);
      if (!m) { m = new Map(); remapCache.set(key, m); }
      lastTarget = target; lastBase = base; lastMap = m;
    }
    const ck = (r << 16) | (g << 8) | b;
    let v = m.get(ck);
    if (v === undefined) { v = remapColor(r, g, b, target, base); m.set(ck, v); }
    return v;
  };
  const applyPixel = (i, r, g, b, target, base, slot, x, y, edgeDark) => {
    let c = cachedRemap(r, g, b, target, base);
    const design = slot && !noPatternPart ? designs[slot] : null;
    if (design) {
      const ps = part === 'povHands' ? 0.6 : 1;
      const hit = patternAt(design, slot, part, x * ps, y * ps);
      if (hit) {
        const pc = cachedRemap(r, g, b, hit[0], base);
        const a2 = hit[1];
        c = [Math.round(c[0] * (1 - a2) + pc[0] * a2),
             Math.round(c[1] * (1 - a2) + pc[1] * a2),
             Math.round(c[2] * (1 - a2) + pc[2] * a2)];
      }
    }
    if (edgeDark) c = c.map(v => Math.round(v * 0.45 + 18)); // viền dáng đồ lót
    d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2];
    changed++;
  };
  // --- Tenugui (head): khăn đội đầu ru sau men (A18) ---
  // Art gốc: nền khăn trắng + hoa văn chàm. white = giữ nguyên cặp màu,
  // blue = khăn chàm hoa văn trắng, red = khăn trắng hoa văn đỏ.
  // Chỉ đổi pixel nền sáng + hoa văn chàm kề nền sáng (không lan sang
  // men-dare/dây himo sẫm).
  if (part === 'head' && colors.tenugui) {
    const B = { x0: Math.max(0, Math.floor((TENUGUI_BOX.x0 - ox) / kx)), x1: Math.min(w - 1, Math.ceil((TENUGUI_BOX.x1 - ox) / kx)),
      y0: Math.max(0, Math.floor((TENUGUI_BOX.y0 - oy) / ky)), y1: Math.min(h - 1, Math.ceil((TENUGUI_BOX.y1 - oy) / ky)) };
    const pair = colors.tenugui === 'blue' ? ['#2b3a8f', '#f2ede4']
      : colors.tenugui === 'red' ? ['#f2ede4', '#c22'] : ['#f2ede4', '#2b3a8f'];
    const bw = B.x1 - B.x0 + 1;
    const light = new Uint8Array(bw * (B.y1 - B.y0 + 1));
    for (let y = B.y0; y <= B.y1; y++) for (let x = B.x0; x <= B.x1; x++) {
      const i = (y * w + x) * 4;
      if (d[i + 3] > 8 && Math.min(d[i], d[i + 1], d[i + 2]) > 185) light[(y - B.y0) * bw + (x - B.x0)] = 1;
    }
    const nearLight = (x, y) => {
      const nr = Math.ceil(6 / kx);
      for (let dy = -nr; dy <= nr; dy++) for (let dx = -nr; dx <= nr; dx++) {
        const nx = x + dx, ny = y + dy;
        if (nx < B.x0 || nx > B.x1 || ny < B.y0 || ny > B.y1) continue;
        if (light[(ny - B.y0) * bw + (nx - B.x0)]) return true;
      }
      return false;
    };
    for (let y = B.y0; y <= B.y1; y++) for (let x = B.x0; x <= B.x1; x++) {
      const i = (y * w + x) * 4;
      if (d[i + 3] <= 8) continue;
      let hex = null;
      if (light[(y - B.y0) * bw + (x - B.x0)]) hex = pair[0];
      else {
        const hsv = rgbToHsv(d[i], d[i + 1], d[i + 2]);
        if (hsv[0] >= 210 && hsv[0] <= 255 && hsv[1] > 0.35 && hsv[2] >= 0.4 && hsv[2] <= 0.72 && nearLight(x, y)) hex = pair[1];
      }
      if (hex) { const c = hexToRgb(hex); d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; changed++; }
    }
  }
  // --- Vòng chính ---
  for (let yy = 0; yy < h; yy++) {
    const y = oy + yy * ky;
    for (let xx = 0; xx < w; xx++) {
      const x = ox + xx * kx;
      const i = (yy * w + xx) * 4;
      const a = d[i + 3];
      if (a <= 8) continue;
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const cls = classifyPixel(r, g, b, a);
      if (cls === 'none' || cls === 'other' || cls === 'skin') continue;
      let target = null, base = null, slot = null;
      if (isZekkenPart && colors.zekken && pointInPoly(x, y, ZEKKEN_POLY)) {
        // panel zekken: vải chàm (cloth) + chàm đậm (armor) + chữ trắng cũ
        // (glove) đều -> màu nền (xóa chữ cũ, giữ nếp gấp tương đối)
        target = colors.zekken.bg;
        base = cls === 'glove' ? TINT_BASE.glove : (cls === 'armor' ? TINT_BASE.armor : TINT_BASE.cloth);
        if (cls !== 'cloth' && cls !== 'glove' && cls !== 'armor') continue;
      } else if (part === 'torso') {
        if (cls === 'armor' && x >= HIMO_BAND_TORSO.x0 && x <= HIMO_BAND_TORSO.x1 &&
            y >= HIMO_BAND_TORSO.y0 && y <= HIMO_BAND_TORSO.y1) {
          target = colors.himo; base = tintBase(r, g, b, cls); // dây himo trước ngực
        } else if (y < 440) { target = colors.keikogi; slot = 'keikogi'; base = tintBase(r, g, b, cls); }
        else if (y < 550) { target = colors.do; slot = 'do'; base = tintBase(r, g, b, cls); }
        // A34b: vat tare torso chi x<=245 (do alpha); mang do/tay ao den
        // ben phai (x>245, y>550) truoc day bi to tare thanh dai xanh sang
        // chu nhat tren hakama (ro nhat o sanh Flutter, web cung co).
        else if (x <= 245) { target = colors.tare; slot = 'tare'; base = tintBase(r, g, b, cls); }
        else { target = colors.do; slot = 'do'; base = tintBase(r, g, b, cls); }
        if (cls !== 'cloth' && cls !== 'armor') continue;
      } else if (part === 'head') {
        if (x >= MENGANE_BOX.x0 && x <= MENGANE_BOX.x1 && y >= MENGANE_BOX.y0 && y <= MENGANE_BOX.y1) continue; // lưới thép giữ nguyên
        if (cls === 'cloth' && x <= TENUGUI_BOX.x1 && y >= TENUGUI_BOX.y0 && y <= TENUGUI_BOX.y1) continue; // hoa văn tenugui đã tô ở trên
        if (cls === 'armor' && x < HIMO_BAND_HEAD.x && y >= HIMO_BAND_HEAD.y0 && y <= HIMO_BAND_HEAD.y1) {
          target = colors.himo; base = tintBase(r, g, b, cls); // dây himo
        } else { target = colors.men; slot = 'men'; base = tintBase(r, g, b, cls); }
        if (cls !== 'cloth' && cls !== 'armor') continue;
      } else if (part === 'legs') {
        if (pointInPoly(x, y, TARE_POLY)) { target = colors.tare; slot = 'tare'; base = tintBase(r, g, b, cls); }
        else { target = colors.hakama; slot = 'hakama'; base = tintBase(r, g, b, cls); }
        if (cls !== 'cloth' && cls !== 'armor') continue;
      } else if (part === 'legs_jodan') {
        target = colors.hakama; slot = 'hakama'; base = tintBase(r, g, b, cls);
        if (cls !== 'cloth' && cls !== 'armor') continue;
      } else if (part === 'armL') {
        if (pointInPoly(x, y, TARE_POLY_ARML)) { target = colors.tare; slot = 'tare'; base = tintBase(r, g, b, cls); }
        else if (cls === 'glove') { target = colors.kote; slot = 'kote'; base = TINT_BASE.glove; }
        else if (cls === 'armor' && y < 440) { target = colors.keikogi; slot = 'keikogi'; base = tintBase(r, g, b, cls); } // nếp gấp tay áo
        else if (cls === 'armor') { target = colors.do; slot = 'do'; base = tintBase(r, g, b, cls); }
        else if (cls === 'cloth') { target = colors.keikogi; slot = 'keikogi'; base = TINT_BASE.cloth; }
        else continue;
      } else if (part === 'armR') {
        if (cls === 'glove') { target = colors.kote; slot = 'kote'; base = TINT_BASE.glove; }
        else if (cls === 'armor' && y < 440) { target = colors.keikogi; slot = 'keikogi'; base = tintBase(r, g, b, cls); } // nếp gấp tay áo
        else if (cls === 'armor') { target = colors.do; slot = 'do'; base = tintBase(r, g, b, cls); }
        else if (cls === 'cloth') { target = colors.keikogi; slot = 'keikogi'; base = TINT_BASE.cloth; }
        else continue;
      } else if (part === 'back' || part === 'backWindup' || part === 'backJodan') {
        const z = BACK_ZONES[part];
        if (cls === 'bamboo') { target = colors.bamboo; base = TINT_BASE.bamboo; }
        else if (cls === 'armor' && x >= 225 && x <= 300 && y >= z.men[1] && y < z.keikogi[1]) {
          target = colors.himo; base = tintBase(r, g, b, cls); // dây himo sau lưng
        } else if (y < z.men[1]) { target = colors.men; slot = 'men'; base = tintBase(r, g, b, cls); }
        else if (y < z.keikogi[1]) { target = colors.keikogi; slot = 'keikogi'; base = tintBase(r, g, b, cls); }
        else { target = colors.hakama; slot = 'hakama'; base = tintBase(r, g, b, cls); }
        if (cls !== 'cloth' && cls !== 'armor' && cls !== 'bamboo') continue;
      } else if (part === 'povHands') {
        const inTsuba = ((x - POV_TSUBA.cx) / POV_TSUBA.rx) * ((x - POV_TSUBA.cx) / POV_TSUBA.rx) +
          ((y - POV_TSUBA.cy) / POV_TSUBA.ry) * ((y - POV_TSUBA.cy) / POV_TSUBA.ry) <= 1;
        // Đĩa tsuba: tô đỏ, TRỪ găng tay/da người đè lên đĩa.
        if (inTsuba && colors.tsuba && cls !== 'glove' && cls !== 'skin') { target = colors.tsuba; base = '#b08d3e'; }
        else if (x >= POV_TSUKA.x0 && x <= POV_TSUKA.x1 && y >= POV_TSUKA.y0 && y <= POV_TSUKA.y1 && cls === 'leather' && colors.tsuka) {
          target = colors.tsuka; base = TINT_BASE.leather;
        } else if (cls === 'cloth') { target = colors.keikogi; slot = 'keikogi'; base = TINT_BASE.cloth; }
        else if (cls === 'glove') { target = colors.kote; slot = 'kote'; base = TINT_BASE.glove; }
        else if (cls === 'bamboo') { target = colors.bamboo; base = TINT_BASE.bamboo; }
        else continue;
      } else if (part === 'lobbyFace') {
        const fy = y / (ky * h);
        if (fy < 0.43 && cls === 'glove') { target = tenuguiPair[0]; base = TINT_BASE.glove; }
        else if (fy < 0.43 && cls === 'cloth') { target = tenuguiPair[1]; base = TINT_BASE.cloth; }
        else if (fy > 0.68 && (cls === 'cloth' || cls === 'armor')) { target = colors.keikogi; slot = 'keikogi'; base = tintBase(r, g, b, cls); }
        else continue;
      } else if (part === 'lobbyBag') {
        if (cls === 'cloth' || cls === 'armor') { target = colors.hakamaNone ? '#232c66' : colors.hakama; slot = 'hakama'; base = tintBase(r, g, b, cls); }
        else continue;
      } else if (part === 'lobbyCloth') {
        if (cls === 'cloth') { target = colors.men; slot = 'men'; base = TINT_BASE.cloth; }
        else continue;
      } else if (part === 'shinai') {
        const fx = opts ? x / baseW : x / (kx * w);
        if (fx < 0.22) {
          if (cls === 'leather' && colors.tsuka) { target = colors.tsuka; base = TINT_BASE.leather; }
          else continue;
        } else if (fx < 0.27) {
          if (colors.tsuba) { target = colors.tsuba; base = '#3a2a1a'; }
          else continue;
        } else if (fx > 0.96) {
          if (colors.sakigawa) { target = colors.sakigawa; base = TINT_BASE.bamboo; }
          else continue;
        } else {
          if (cls === 'bamboo') { target = colors.bamboo; base = TINT_BASE.bamboo; }
          else continue;
        }
      } else continue;
      if (!target) continue;
      // Tháo áo/quần: xóa vải rộng ngoài dáng đồ lót ôm.
      const design = slot ? designs[slot] : null;
      const erase = !!(design && (design.pattern === 'underwear-top' || design.pattern === 'underwear-bottom') &&
        !underwearKeep(part, slot, x, y));
      if (decisions) {
        const key = target + '|' + base + '|' + slot;
        let code = decisions.codeOf.get(key);
        if (code === undefined) {
          code = decisions.targets.length;
          decisions.codeOf.set(key, code);
          decisions.targets.push(target); decisions.bases.push(base); decisions.slots.push(slot);
        }
        const n = decisions.n++;
        decisions.idx[n] = yy * w + xx; decisions.code[n] = code;
        decisions.erase[n] = erase ? 1 : 0;
        if (erase) eraseMask[yy * w + xx] = 1;
      } else if (erase) {
        d[i + 3] = 0; changed++;
      } else {
        applyPixel(i, r, g, b, target, base, slot, x, y, false);
      }
    }
  }
  if (decisions) {
    const step = Math.max(1, Math.round(3 / kx)); // ~3px half-base
    for (let n = 0; n < decisions.n; n++) {
      const idx = decisions.idx[n];
      const xx = idx % w, yy = (idx / w) | 0;
      const x = ox + xx * kx, y = oy + yy * ky;
      const code = decisions.code[n];
      const target = decisions.targets[code], base = decisions.bases[code], slot = decisions.slots[code];
      const i = idx * 4;
      const r = d[i], g = d[i + 1], b = d[i + 2];
      if (decisions.erase[n]) { d[i + 3] = 0; changed++; continue; }
      let edge = false;
      if (slot === 'keikogi' || slot === 'hakama') {
        for (const [dx, dy] of [[step, 0], [-step, 0], [0, step], [0, -step]]) {
          const nx = xx + dx, ny = yy + dy;
          if (nx >= 0 && nx < w && ny >= 0 && ny < h && eraseMask[ny * w + nx]) { edge = true; break; }
        }
      }
      applyPixel(i, r, g, b, target, base, slot, x, y, edge);
    }
  }
  return changed;
}
// Vẽ chữ tên + đạo trường lên panel zekken (canvas 2D, sau khi tô).
// ctx: context của canvas part legs/armL (hệ half 560x1120).
function paintZekkenText(ctx, colors) {
  if (!colors.zekken) return;
  const z = colors.zekken;
  ctx.save();
  if (z.border) {
    ctx.strokeStyle = z.border; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(248, 568); ctx.lineTo(312, 575); ctx.lineTo(300, 610); ctx.lineTo(240, 600);
    ctx.closePath(); ctx.stroke();
  }
  ctx.translate(275, 588);
  ctx.rotate(6 * Math.PI / 180);
  ctx.textAlign = 'center';
  ctx.fillStyle = z.text;
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText(colors.playerName || 'Bạn', 0, -2);
  ctx.font = 'bold 10px sans-serif';
  ctx.fillText(colors.club || 'Kendo Fight', 0, 12);
  ctx.restore();
}

const STRIKE_T = { men: 0.55, kote: 0.18, do: 0.38, tsuki: -0.02 };

/* pose_params — port trực tiếp từ rig2.py (góc trả về theo ĐỘ,
   như Python; các px đã chia 2 vì parts resize 50%). */
function poseParams(clip, k) {
  const p = { sword: -0.37 * D, ext: 0.55, lean: 0.06 * 45, lunge: 0, crouch: 0, head: 0, bob: 0, shear: 0 };
  if (clip === 'idle') {
    p.bob = Math.sin(k * 6.28) * 3;
    p.sword = (-0.37 + Math.sin(k * 6.28) * 0.02) * D;
  } else if (clip === 'bow') {
    p.lean = lerp(0.06, 0.74, k) * 45;
    p.head = lerp(0, 0.22, k) * D;
    p.sword = lerp(-0.37, 0.38, k) * D;
    p.ext = lerp(0.55, 0.34, k);
    p.crouch = 3 * k;
  } else if (clip === 'windup') {
    const e = easeOut(k);
    p.sword = lerp(-0.37, -2.36, e) * D;
    p.lean = lerp(0.06, -0.1, k) * 45;
    p.ext = lerp(0.55, 0.78, k);
    p.crouch = 3 * k;
  } else if (clip === 'strike_men') {
    p.sword = lerp(-2.36, 0.55, easeIn(k)) * D;
    p.lunge = 26 * Math.sin(k * Math.PI) * 2.8;
    p.lean = 0.2 * 45;
    p.ext = 0.95;
    p.crouch = 2;
    p.shear = 120 * Math.sin(k * Math.PI);
  } else if (clip === 'strike_kote') {
    p.sword = lerp(-0.6, 0.18, easeIn(k)) * D;
    p.lunge = 16 * Math.sin(k * Math.PI) * 2.8;
    p.lean = 0.14 * 45;
    p.ext = 0.9;
    p.crouch = 1;
    p.shear = 80 * Math.sin(k * Math.PI);
  } else if (clip === 'strike_do') {
    p.sword = lerp(-1.3, 0.38, easeIn(k)) * D;
    p.lunge = 22 * Math.sin(k * Math.PI) * 2.8;
    p.lean = lerp(-0.08, 0.22, k) * 45;
    p.ext = 0.9;
    p.crouch = 2;
    p.shear = 100 * Math.sin(k * Math.PI);
  } else if (clip === 'strike_tsuki') {
    p.sword = lerp(-0.37, -0.25, k) * D;
    p.lunge = 35 * Math.sin(k * Math.PI) * 2.8;
    p.lean = 0.18 * 45;
    p.ext = 1.0;
    p.crouch = 1;
    p.shear = 150 * Math.sin(k * Math.PI);
  } else if (clip === 'recover') {
    const t = STRIKE_T.men;
    p.sword = lerp(t, -0.37, easeOut(k)) * D;
    p.ext = lerp(0.95, 0.55, k);
    p.lean = lerp(0.2, 0.06, k) * 45;
  } else if (clip === 'parry') {
    p.sword = -0.6 * D;
    p.ext = 0.65;
    p.lean = 0;
  } else if (clip === 'seme') {
    p.lean = 0.17 * 45;
    p.ext = 0.72;
    p.sword = -0.42 * D;
    p.lunge = 6 * 2.8;
  } else if (clip === 'osae') {
    // Osae: kiếm ấn xuống-trước đè lên kiếm đối thủ, lean sâu, bước ép
    p.lean = 0.22 * 45;
    p.ext = 0.85;
    p.sword = lerp(-0.42, 0.05, easeOut(k)) * D;
    p.lunge = 10 * 2.8;
    p.crouch = 2;
  } else if (clip === 'maki') {
    // Maki: kiếm vòng quanh kiếm đối thủ + bước chéo chiếm đường giữa
    p.lean = lerp(0.06, 0.18, k) * 45;
    p.ext = 0.8;
    p.sword = (-0.37 + Math.sin(k * Math.PI * 2) * -0.55) * D;
    p.lunge = 14 * Math.sin(k * Math.PI) * 2.8;
    p.shear = 60 * Math.sin(k * Math.PI);
  } else if (clip === 'kensen_raise') {
    // Bị seme ép nâng kensen: đầu kiếm cao khỏi họng, kote lộ (hikibana)
    p.lean = -0.02 * 45;
    p.ext = 0.6;
    p.sword = lerp(-0.37, -1.05, easeOut(k)) * D;
  } else if (clip === 'feint') {
    p.lean = 0.12 * 45;
    p.ext = 0.72;
    p.sword = (-0.37 + Math.sin(k * Math.PI) * -0.9) * D;
    p.lunge = 8 * Math.sin(k * Math.PI) * 2.8;
  } else if (clip === 'hit') {
    p.lunge = -20 * (1 - k) * 2.8;
    p.head = -0.15 * D;
    p.lean = -0.08 * 45;
    p.sword = (-0.37 + 0.35) * D;
    p.ext = 0.4;
  } else if (clip === 'zanshin') {
    p.lean = 0.1 * 45;
    p.ext = 0.88;
    p.sword = -0.30 * D;
    p.lunge = 4 * 2.8;
  } else if (clip === 'fumikomi') {
    p.sword = -0.37 * D;
    p.lunge = 40 * Math.sin(Math.min(k * 2, 1) * Math.PI) * 2.8;
    p.ext = 0.7;
    p.crouch = 2;
    p.shear = 180 * Math.sin(Math.min(k * 2, 1) * Math.PI);
  } else if (clip === 'walk') {
    p.bob = 0;
    p.lean = 0.06 * 45;
    p.lunge = 3 * Math.sin(k * 6.28) * 2.8;
  } else if (clip === 'sweep_harai') {
    if (k <= 0.5) {
      p.sword = lerp(-0.37, -0.55, k * 2) * D;
      p.lean = lerp(0.06, -0.05, k * 2) * 45;
    } else {
      const kk = (k - 0.5) * 2;
      p.sword = lerp(-0.4, 0.55, easeIn(kk)) * D;
      p.lean = lerp(-0.05, 0.2, kk) * 45;
      p.lunge = 20 * Math.sin(kk * Math.PI) * 2.8;
      p.shear = 120 * Math.sin(kk * Math.PI);
    }
    p.ext = 0.85;
  } else if (clip === 'jodan_idle') {
    p.sword = -2.36 * D;
    p.lean = 0.1 * 45;
    p.ext = 0.78;
    p.crouch = 1;
    p.jodan = true;
  } else if (clip === 'katate_men') {
    p.sword = lerp(-2.36, 0.55, easeIn(k)) * D;
    p.lunge = 30 * Math.sin(k * Math.PI) * 2.8;
    p.lean = 0.2 * 45;
    p.ext = 0.95;
    p.crouch = 2;
    p.shear = 140 * Math.sin(k * Math.PI);
    p.one_hand = k;
    p.release = smoothstep(0.3, 0.8, k);
    p.jodan = true;
  } else if (clip === 'katate_kote') {
    p.sword = lerp(-2.36, 0.18, easeIn(k)) * D;
    p.lunge = 18 * Math.sin(k * Math.PI) * 2.8;
    p.lean = 0.14 * 45;
    p.ext = 0.9;
    p.crouch = 1;
    p.shear = 90 * Math.sin(k * Math.PI);
    p.one_hand = k;
    p.release = smoothstep(0.3, 0.8, k);
    p.jodan = true;
  } else if (clip === 'nitou_idle') {
    // Nitou kamae (POSES-STUDY §18): daito tay PHẢI chĩa họng đối thủ
    // (như chudan 1 tay), shoto tay TRÁI cầm thấp gần người để thủ.
    p.sword = -0.37 * D;
    p.ext = 0.62;
    p.lean = 0.06 * 45;
    p.bob = Math.sin(k * 6.28) * 3;
    p.nitou = 1;
    p.shoto = -0.2 * D;
  } else if (clip === 'nitou_windup') {
    // Daito giơ NHỎ 1 tay (không furikaburi 2 tay như men).
    const e = easeOut(k);
    p.sword = lerp(-0.37, -0.6, e) * D;
    p.lean = lerp(0.06, 0, k) * 45;
    p.ext = lerp(0.62, 0.72, k);
    p.crouch = 1 * k;
    p.nitou = 1;
    p.shoto = -0.2 * D;
  } else if (clip === 'daito_men') {
    // Daito men 1 tay phải: vung nhỏ rồi bổ thẳng đỉnh men.
    p.sword = lerp(-0.6, 0.55, easeIn(k)) * D;
    p.lunge = 22 * Math.sin(k * Math.PI) * 2.8;
    p.lean = 0.18 * 45;
    p.ext = 0.9;
    p.crouch = 2;
    p.shear = 100 * Math.sin(k * Math.PI);
    p.nitou = 1;
    p.shoto = -0.2 * D;
  } else if (clip === 'daito_do') {
    // Daito do 1 tay: chém chéo như do thường, chỉ khác 1 tay.
    p.sword = lerp(-1.3, 0.38, easeIn(k)) * D;
    p.lunge = 22 * Math.sin(k * Math.PI) * 2.8;
    p.lean = lerp(-0.08, 0.22, k) * 45;
    p.ext = 0.9;
    p.crouch = 2;
    p.shear = 100 * Math.sin(k * Math.PI);
    p.nitou = 1;
    p.shoto = -0.2 * D;
  } else if (clip === 'daito_kote') {
    // Daito kote 1 tay (art dự phòng — game dùng shoto kote cho nút
    // Kote ở nitou; clip này có trong sheet như sweep_harai).
    p.sword = lerp(-0.6, 0.18, easeIn(k)) * D;
    p.lunge = 16 * Math.sin(k * Math.PI) * 2.8;
    p.lean = 0.14 * 45;
    p.ext = 0.9;
    p.crouch = 1;
    p.shear = 80 * Math.sin(k * Math.PI);
    p.nitou = 1;
    p.shoto = -0.2 * D;
  } else if (clip === 'shoto_kote') {
    // Shoto kote tầm gần: daito giữ thế, shoto hất nhanh vào cổ tay.
    p.sword = -0.37 * D;
    p.shoto = lerp(-0.5, -0.15, easeIn(k)) * D;
    p.lunge = 14 * Math.sin(k * Math.PI) * 2.8;
    p.lean = 0.12 * 45;
    p.ext = 0.85;
    p.crouch = 1;
    p.shear = 70 * Math.sin(k * Math.PI);
    p.nitou = 1;
  } else if (clip === 'shoto_tsuki') {
    // Shoto tsuki tầm gần: đâm thẳng họng bằng shoto, daito giữ thế.
    p.sword = -0.37 * D;
    p.shoto = lerp(-0.5, -0.05, easeIn(k)) * D;
    p.lunge = 32 * Math.sin(k * Math.PI) * 2.8;
    p.lean = 0.18 * 45;
    p.ext = 0.95;
    p.crouch = 1;
    p.shear = 140 * Math.sin(k * Math.PI);
    p.nitou = 1;
  } else if (clip === 'shoto_parry') {
    // Shoto parry: SHOTO giơ lên gạt kiếm đối thủ, daito GIỮ THẾ chĩa
    // họng (không giơ daito như ittou). Grip shoto lên cao-phía trước
    // mặt (shoto_gx/shoto_gy: px nửa, +100/-210) — arm solver dài cố
    // định nên grip phải cách vai đúng tầm tay với.
    p.sword = -0.37 * D;
    p.shoto = -0.9 * D;
    p.shoto_gx = 100;
    p.shoto_gy = -210;
    p.ext = 0.65;
    p.lean = 0;
    p.nitou = 1;
  } else if (clip === 'nitou_tsuba') {
    // Tsubazeriai nitou: 2 kiếm bắt chéo — shoto DƯỚI, daito TRÊN.
    p.sword = 0.25 * D;
    p.shoto = -0.15 * D;
    p.lean = 0.22 * 45;
    p.ext = 0.95;
    p.crouch = 2;
    p.lunge = 6 * 2.8;
    p.nitou = 1;
  } else if (clip === 'sageto') {
    // Sageto: cầm CẢ 2 kiếm bằng tay trái (lễ chào nitou).
    p.sword = 0.42 * D;
    p.shoto = 0.3 * D;
    p.lean = lerp(0.06, 0.74, k) * 45;
    p.head = lerp(0, 0.22, k) * D;
    p.ext = lerp(0.62, 0.4, k);
    p.crouch = 2 * k;
    p.nitou = 1;
    p.both_left = 1;
  }
  return p;
}

const CLIPS = ['idle', 'bow', 'windup', 'strike_men', 'strike_kote', 'strike_do',
  'strike_tsuki', 'recover', 'parry', 'seme', 'feint', 'hit', 'osae', 'maki', 'kensen_raise',
  'zanshin', 'fumikomi', 'walk', 'sweep_harai',
  'jodan_idle', 'katate_men', 'katate_kote',
  'nitou_idle', 'nitou_windup', 'daito_men', 'daito_do', 'daito_kote',
  'shoto_kote', 'shoto_tsuki', 'shoto_parry', 'nitou_tsuba', 'sageto'];

/* Clip từ trạng thái match của 1 fighter. dist: khoảng cách hiện tại
   (chỉ dùng cho nitou_tsuba khi áp sát). */
function clipFor(f, timeSec, dist) {
  const kOf = (dur) => clamp(f.stateT / Math.max(0.01, dur || f.stateDur || 0.4), 0, 1);
  const nitou = f.style === 'nitou';
  switch (f.state) {
    case 'idle': {
      if (f.kamae === 'jodan') return { clip: 'jodan_idle', k: (timeSec * 0.45 + f.animSeed) % 1 };
      if (nitou) {
        if (dist !== undefined && dist < 90) return { clip: 'nitou_tsuba', k: 0.5 };
        return { clip: 'nitou_idle', k: (timeSec * 0.45 + f.animSeed) % 1 };
      }
      if (f.reactKind === 'raise' && f.reactT > 0) return { clip: 'kensen_raise', k: 1 };
      const moving = Math.abs(f._move || 0) > 0;
      if (moving) return { clip: 'walk', k: (timeSec * 1.4 + f.animSeed) % 1 };
      return { clip: 'idle', k: (timeSec * 0.45 + f.animSeed) % 1 };
    }
    case 'bow': return { clip: nitou ? 'sageto' : 'bow', k: clamp(f.stateT / 1.2, 0, 1) };
    case 'windup': return { clip: nitou ? 'nitou_windup' : 'windup', k: kOf() };
    case 'strike': {
      const t = f.strike ? f.strike.type : 'men';
      if (f.kamae === 'jodan' && t === 'men') return { clip: 'katate_men', k: kOf(0.22) };
      if (f.kamae === 'jodan' && t === 'kote') return { clip: 'katate_kote', k: kOf(0.22) };
      if (nitou) {
        if (t === 'men') return { clip: 'daito_men', k: kOf(0.22) };
        if (t === 'do') return { clip: 'daito_do', k: kOf(0.22) };
        if (t === 'kote') return { clip: 'shoto_kote', k: kOf(0.22) };
        if (t === 'tsuki') return { clip: 'shoto_tsuki', k: kOf(0.22) };
      }
      return { clip: 'strike_' + t, k: kOf(0.22) };
    }
    case 'recover': return { clip: 'recover', k: kOf() };
    case 'parry': return { clip: nitou ? 'shoto_parry' : 'parry', k: 0.5 };
    case 'seme': return { clip: f.semeTech === 'osae' ? 'osae' : 'seme', k: 0.5 };
    case 'semeTech':
      if (f.semeTech === 'harai') return { clip: 'sweep_harai', k: kOf() * 0.5 };
      if (f.semeTech === 'maki') return { clip: 'maki', k: kOf() };
      return { clip: 'seme', k: 0.5 };
    case 'feint': return { clip: 'feint', k: kOf() };
    case 'hit': return { clip: 'hit', k: clamp(f.stateT / 0.4, 0, 1) };
    case 'zanshin': return { clip: 'zanshin', k: 0.5 };
    default: return { clip: 'idle', k: 0 };
  }
}

/* ---------- Hằng số rig (rig2.py, đã chia 2 vì parts resize 50%) ---------- */
const S = [130, 370];    // shoulder pivot (half-base)
const H = [140, 650];    // hip pivot
const N = [150, 280];    // neck pivot
const HAND_D = 104; // khoang 2 diem nam doc chuoi (tay phai sau tsuba, tay trai sat duoi chuoi)
// A26: R0/L0 la DIEM NAM THAT trong nam dam (full-res (820,990)/(675,1085),
// half chia 2) — chuoi di xuyen giua nam dam, ngon quấn tren + ngon cai duoi.
// Ban cu R0/L0 o mep duoi nam dam + bu dich Rt-14/Lt+10 lam chuoi chay
// duoi gang, co khe ho (crop Tien 21:56 "no bi bay").
const CFG = {
  p1: { R0: [410, 495], L0: [337.5, 542.5], cap: '#3a3a5c' },
  p2: { R0: [410, 495], L0: [337.5, 542.5], cap: '#ebebee' }
};
// Shinai keyed: bbox gốc (10,374)-(2720,627); A25 neo G = tam găng phai tren chuoi (19% doc anh, ngay sau tsuba).
const SHINAI = {
  gripRel: [384.4, 250.25],   // điểm grip 28% (half coords, trên ảnh half-size)
  bboxX0: 5, bboxW: 1355, gripY: 250.25,
  scale: 1500 / 2710          // hiển thị dài ~1500px base (=750 half)
};
const PART_W = 560, PART_H = 1120, FEET_Y = 1075;

function ang(v) { return Math.atan2(v[1], v[0]) * D; }
function rotPt(p, c, deg) {
  const th = deg * Math.PI / 180;
  const x = p[0] - c[0], y = p[1] - c[1];
  return [c[0] + x * Math.cos(th) - y * Math.sin(th),
          c[1] + x * Math.sin(th) + y * Math.cos(th)];
}

/* ---------- Renderer (browser) ---------- */
function Renderer(canvas, opts) {
  this.canvas = canvas || null;
  this.ctx = canvas ? canvas.getContext('2d') : null;
  if (this.ctx) { this.ctx.imageSmoothingEnabled = true; this.ctx.imageSmoothingQuality = 'high'; }
  this.opts = opts || {};
  this.base = this.opts.base || null; // tự dò trong load(): 'art/' rồi '../art/'
  this.loaded = false;
  this.lift = 0; // A8: nâng mặt đất (px canvas) trên màn ngang điện thoại — chân không bị cụm nút che; 0 = desktop
  this.parts = {};   // p1/p2 -> {head,torso,legs,legs_jodan,armR,armL}
  this.shinai = null;
  this.ots = {};     // back, backWindup, backJodan, front, frontWu, frontJodan, povHands
  this.bg = {};      // ots, side (Image) — null nếu chưa có file
  this._backdropCache = {}; // A18: nền đã mở rộng theo viewport, dựng 1 lần mỗi cỡ
  this.lobbyArt = {}; this.lobbyArtOrig = {}; // A24: mặt bỏ men + đạo cụ hoạt ảnh chờ
  this.loadoutColors = null;
  this._lobbyIdle = null; this._lobbyIdleStyle = null; this._lobbyIdleLastT = null;
  this._lobbyIdleInterrupt = false;
}

Renderer.prototype._loadImage = function (src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
};
// A35: giu art goc do phan giai day du (thu nua lam nhan vat vo hinh
// o sanh). Toa do rig van he half-base, ve bang drawImageRect ve dung co.
Renderer.prototype._loadHalf = async function (src) {
  const img = await this._loadImage(src);
  if (!img) return null;
  const c = document.createElement('canvas');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const g = c.getContext('2d');
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = 'high';
  g.drawImage(img, 0, 0);
  return c;
};

// Clone 1 canvas (bản làm việc để tô, bản gốc giữ nguyên để tô lại).
Renderer.prototype._cloneCanvas = function (c) {
  if (!c) return null;
  const n = document.createElement('canvas');
  n.width = c.width; n.height = c.height;
  n.getContext('2d').drawImage(c, 0, 0);
  return n;
};

Renderer.prototype.load = async function () {
  if (typeof document === 'undefined') return false;
  // Đường dẫn art theo layout — KHÔNG dò bằng request (mọi request 404
  // đều ghi lỗi console): suy từ vị trí trang.
  // - Bản deploy (Pages project site /kendo-fight/, user site, mọi subpath):
  //   art/ CẠNH index.html -> 'art/'.
  // - Layout dev cũ: trang ở .../game/index.html, art/ ở '../art/'.
  // (Gốc lỗi live: '../art/' từ trang ở subpath /kendo-fight/ trỏ ra khỏi
  //  subpath -> /art/... 404, trong khi nền 'assets/...' không có '..'
  //  nên vẫn hiện — nhân vật mất, mọi thứ khác chạy.)
  if (!this.base) {
    const inGameDir = /(^|\/)game\/[^/]*$/.test(window.location.pathname);
    this.base = inGameDir ? '../art/' : 'art/';
  }
  const B = this.base;
  // A7: giữ bản gốc pristine (partsOrig/otsOrig/shinaiOrig) để tô lại
  // mỗi lần đổi đồ; bản làm việc (parts/ots/shinai) là clone để tô.
  // OTS/POV cũng về half-size như parts (vẫn >2x kích thước vẽ).
  this.partsOrig = {}; this.otsOrig = {};
  for (const key of ['p1', 'p2']) {
    const P = {};
    for (const part of ['head', 'torso', 'legs', 'legs-jodan', 'armR', 'armL']) {
      P[part.replace('-', '_')] = await this._loadHalf(B + 'parts/' + key + '-' + part + '.png');
    }
    this.partsOrig[key] = P;
    const W = {};
    for (const part of Object.keys(P)) W[part] = this._cloneCanvas(P[part]);
    this.parts[key] = W;
  }
  this.shinaiOrig = await this._loadHalf(B + 'shinai-keyed.png');
  this.shinai = this._cloneCanvas(this.shinaiOrig);
  const lobbyFiles = {
    face: 'parts/p1-face.png', kendamaKen: 'parts/lobby-kendama-ken.png',
    kendamaBall: 'parts/lobby-kendama-ball.png', cloth: 'parts/lobby-cloth.png',
    bag: 'parts/lobby-shinai-bag.png', bottle: 'parts/lobby-bottle.png'
  };
  for (const k of Object.keys(lobbyFiles)) {
    this.lobbyArtOrig[k] = await this._loadImage(B + lobbyFiles[k]);
    this.lobbyArt[k] = this._cloneCanvas(this.lobbyArtOrig[k]);
  }
  /* A36: KHONG nghe pointerdown/keydown de reset hoat anh cho nua.
     Ban cu moi cu cham/bam phim o sanh deu giet dong tac dang chay va
     bat cho lai 2,6s — nguoi choi bam quanh panel la nhan vat dung
     nguyen 1 kieu chudan mai, khong thay bo 14 dong tac. Hoat anh cho
     chi reset khi roi sanh lau / doi kieu kiem (xem _lobbyIdlePose). */
  const otsFiles = {
    back: 'back-keyed.png', backWindup: 'p1-back-windup-keyed.png',
    backJodan: 'p1-back-jodan-keyed.png', front: 'front-keyed.png',
    frontWu: 'front_wu-keyed.png', frontJodan: 'p2-front-jodan-keyed.png',
    povHands: 'pov-hands-cut.png' // A10: chỉ 2 găng kote + kiếm — đã cắt tay áo/cẳng tay (xem art/pov-hands-cut.png)
  };
  for (const k of Object.keys(otsFiles)) {
    this.otsOrig[k] = await this._loadHalf(B + otsFiles[k]);
    this.ots[k] = this._cloneCanvas(this.otsOrig[k]);
  }
  this.bg.ots = await this._loadImage('assets/dojo-ots-high.png'); // A20: mô hình 3D/code camera pinhole, VP (960,0), tường xa sân + lề sàn rộng; không tranh AI đoán phối cảnh/warp
  this.bg.lobby = await this._loadImage('assets/dojo-lobby-wide.png'); // A35: khu chuan bi/trung bay, khac san thi dau
  this.bg.changing = await this._loadImage('assets/dojo-changing-room.png'); // A35: phong thay do rieng // A20: cùng mô hình, camera mắt người VP (960,500), trần cao
  this.bg.pov = await this._loadImage('assets/dojo-ots.png'); // A29: POV cung mo hinh hinh hoc/chuan mau voi OTS/sanh/ngang
  this.bg.side = await this._loadImage('assets/dojo-side.png');
  this.loaded = true;
  return true;
};

// A7: tô loadout lên bản làm việc (chỉ P1; P2 giữ art gốc).
// colors: kết quả items.js resolveColors(loadout). Trả về tổng số
// pixel đã đổi (0 nếu chưa load / không có document).
Renderer.prototype.applyLoadout = function (loadout, colors) {
  if (typeof document === 'undefined' || !this.loaded || !this.partsOrig || !colors) return 0;
  this.loadout = loadout || null;
  this.loadoutColors = colors;
  let total = 0;
  if (!this._bboxCache) this._bboxCache = new WeakMap();
  const tintCanvas = (orig, work, part) => {
    if (!orig || !work) return;
    const ctx = work.getContext('2d');
    ctx.drawImage(orig, 0, 0);
    // Chỉ tô bbox có hình (cache theo canvas gốc): part full-res
    // 1120x2240 phần lớn trong suốt — quét hết mỗi lần đổi đồ rất chậm.
    const baseW = part === 'povHands' ? 960 : part === 'shinai' ? 1368 : 560;
    const baseH = part === 'povHands' ? 640 : part === 'shinai' ? 456 : 1120;
    const aspectOk = Math.abs(work.width / baseW - work.height / baseH) < 0.01;
    let bb = aspectOk ? this._bboxCache.get(orig) : null;
    if (aspectOk && !bb) {
      const full = ctx.getImageData(0, 0, work.width, work.height);
      const fd = full.data;
      let x0 = work.width, y0 = work.height, x1 = -1, y1 = -1;
      for (let yy = 0; yy < work.height; yy++) {
        const row = yy * work.width;
        for (let xx = 0; xx < work.width; xx++) {
          if (fd[(row + xx) * 4 + 3] > 8) {
            if (xx < x0) x0 = xx; if (xx > x1) x1 = xx;
            if (yy < y0) y0 = yy; if (yy > y1) y1 = yy;
          }
        }
      }
      bb = x1 < 0 ? { x: 0, y: 0, w: work.width, h: work.height }
        : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
      this._bboxCache.set(orig, bb);
    }
    if (bb) {
      const kx = baseW / work.width, ky = baseH / work.height;
      const img = ctx.getImageData(bb.x, bb.y, bb.w, bb.h);
      total += tintImageData(img, bb.w, bb.h, part, colors, { ox: bb.x * kx, oy: bb.y * ky, kx, ky });
      ctx.putImageData(img, bb.x, bb.y);
    } else {
      const img = ctx.getImageData(0, 0, work.width, work.height);
      total += tintImageData(img, work.width, work.height, part, colors);
      ctx.putImageData(img, 0, 0);
    }
    if (part === 'legs' || part === 'armL') paintZekkenText(ctx, colors);
  };
  const P = this.partsOrig.p1, W = this.parts.p1;
  for (const part of ['head', 'torso', 'legs', 'legs_jodan', 'armL', 'armR']) {
    tintCanvas(P[part], W[part], part);
  }
  tintCanvas(this.shinaiOrig, this.shinai, 'shinai');
  tintCanvas(this.otsOrig.back, this.ots.back, 'back');
  tintCanvas(this.otsOrig.backWindup, this.ots.backWindup, 'backWindup');
  tintCanvas(this.otsOrig.backJodan, this.ots.backJodan, 'backJodan');
  tintCanvas(this.otsOrig.povHands, this.ots.povHands, 'povHands');
  if (this.lobbyArtOrig) {
    tintCanvas(this.lobbyArtOrig.face, this.lobbyArt.face, 'lobbyFace');
    tintCanvas(this.lobbyArtOrig.bag, this.lobbyArt.bag, 'lobbyBag');
    tintCanvas(this.lobbyArtOrig.cloth, this.lobbyArt.cloth, 'lobbyCloth');
  }
  return total;
};

/* Vẽ 1 thanh shinai ngắn (shoto) tại (x,y) — dùng cho OTS/POV nitou,
   nơi ảnh tĩnh chỉ có 1 kiếm. angleDeg: góc màn hình (0 = ngang phải,
   chiều kim đồng hồ). */
Renderer.prototype._drawShotoOverlay = function (x, y, angleDeg, lenPx, key, flipArm, phase) {
  const img = this.shinai;
  if (!img) return;
  const ctx = this.ctx;
  const iw = img.naturalWidth || img.width, ih = img.naturalHeight || img.height;
  const s = lenPx / (SHINAI.bboxW + 10);
  // A28: anh tinh OTS/POV chi co 1 kiem + 2 tay tren daito; shoto cu la
  // thanh ngan lo lung o hong, khong tay nao cam, rat kho thay. Nay ve
  // ca canh tay ao + gang kote (cat tu manh armR da to mau theo loadout)
  // noi tu than ra diem nam, chuoi xuyen giua nam dam, ngon quấn tren
  // chuoi (ve lai vung gang de len), shoto dai 62/120 daito.
  const arm = key && this.parts[key] && this.parts[key].armR;
  const patchW = lenPx * 1.28, patchH = patchW * 230 / 350;
  const drawPatch = (gloveOnly) => {
    if (!arm) return;
    ctx.save();
    ctx.translate(x, y);
    if (flipArm) ctx.scale(-1, 1);
    ctx.rotate(-14 * Math.PI / 180);
    if (gloveOnly) {
      // chi vung nam dam (half coords quanh R0 410,495) de len chuoi
      const gw = patchW * 110 / 350, gh = patchH * 110 / 230;
      ctx.drawImage(arm, 700, 860, 220, 220, -gw * 60 / 110, -gh * 65 / 110, gw, gh);
    } else if (flipArm !== 'glove') {
      // ca tay ao keikogi + co tay + gang: tay ao noi ve than, khong lo lung
      ctx.drawImage(arm, 220, 640, 700, 460, -patchW * 300 / 350, -patchH * 175 / 230, patchW, patchH);
    }
    ctx.restore();
  };
  if (phase === 'arm') { drawPatch(false); return; } // tay ao ve truoc than, me cat giau sau than
  if (phase !== 'sword') drawPatch(false);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angleDeg * Math.PI / 180);
  ctx.drawImage(img, -(SHINAI.bboxX0 + 0.12 * SHINAI.bboxW) * s, -SHINAI.gripY * s, 1368 * s, 456 * s); // A25 neo găng
  ctx.restore();
  drawPatch(true);
};

/* Vẽ 1 part full-canvas xoay quanh pivot (độ, chiều kim đồng hồ). */
Renderer.prototype._drawRotated = function (img, pivot, deg) {
  if (!img) return;
  const ctx = this.ctx;
  ctx.save();
  ctx.translate(pivot[0], pivot[1]);
  ctx.rotate(deg * Math.PI / 180);
  ctx.drawImage(img, -pivot[0], -pivot[1], PART_W, PART_H);
  ctx.restore();
};
/* A23: xoay tay quanh vai RỒI dịch cả mảnh để găng chạm đúng điểm nắm.
   Trước đây chỉ xoay theo hướng: tay trái Nitou nắm shoto ở hông (gần vai)
   nhưng găng art dài cố định nên bay xa khỏi thân. */
Renderer.prototype._drawArmTo = function (img, shoulder, target, glove0, deg) {
  if (!img) return;
  const ctx = this.ctx;
  const rotated = rotPt(glove0, S, deg);
  const base = [shoulder[0] + (rotated[0] - S[0]), shoulder[1] + (rotated[1] - S[1])];
  ctx.save();
  ctx.translate(target[0] - base[0], target[1] - base[1]);
  this._drawRotated(img, shoulder, deg);
  ctx.restore();
};


/* ---------- A24: mảnh phụ cho hoạt ảnh chờ sảnh ---------- */
function shadeHex(hex, f) {
  const c = hexToRgb(hex || '#2b3a8f');
  return 'rgb(' + c.map(v => Math.max(0, Math.min(255, Math.round(v * f)))).join(',') + ')';
}
Renderer.prototype._drawLobbySleeve = function (shoulder, target, side, alpha) {
  if (!alpha || alpha <= 0) return;
  const ctx = this.ctx;
  const colors = this.loadoutColors || {};
  const mid = [(shoulder[0] + target[0]) / 2, (shoulder[1] + target[1]) / 2 + 34];
  const dx = target[0] - shoulder[0], dy = target[1] - shoulder[1];
  const len = Math.max(1, Math.hypot(dx, dy));
  const nx = -dy / len, ny = dx / len;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = shadeHex(colors.keikogi || '#2b3a8f', side < 0 ? 0.82 : 0.94);
  const wScale = colors.keikogiNone ? 0.55 : 1; // tay áo lót ôm hẹp hơn tay keikogi
  ctx.strokeStyle = 'rgba(12,14,24,0.9)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(shoulder[0] + nx * 25 * wScale, shoulder[1] + ny * 25 * wScale);
  ctx.quadraticCurveTo(mid[0] + nx * 22 * wScale, mid[1] + ny * 22 * wScale, target[0] + nx * 17 * wScale, target[1] + ny * 17 * wScale);
  ctx.lineTo(target[0] - nx * 17 * wScale, target[1] - ny * 17 * wScale);
  ctx.quadraticCurveTo(mid[0] - nx * 22 * wScale, mid[1] - ny * 22 * wScale, shoulder[0] - nx * 25 * wScale, shoulder[1] - ny * 25 * wScale);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
};
Renderer.prototype._drawLobbyFace = function (pose, lean, Np) {
  const L = pose.lobby || {};
  const alpha = L.faceAlpha || 0;
  const img = this.lobbyArt && this.lobbyArt.face;
  if (!img || alpha <= 0) return;
  const ctx = this.ctx;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(H[0], H[1]); ctx.rotate(lean * Math.PI / 180); ctx.translate(-H[0], -H[1]);
  ctx.translate(Np[0], Np[1]); ctx.rotate(((pose.head || 0) - lean) * Math.PI / 180); ctx.translate(-Np[0], -Np[1]);
  ctx.drawImage(img, 58, 66, 224, 290);
  const mood = L.faceMood || 'open';
  const look = clamp(L.look || 0, -1, 1);
  if (mood !== 'closed' && mood !== 'sleep') {
    // Mắt mở vẽ đè lên mắt nhắm của mảnh mặt; con ngươi liếc theo động tác.
    ctx.fillStyle = '#fffdf6'; ctx.strokeStyle = '#171722'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(207, 160); ctx.quadraticCurveTo(222, 149, 239, 159);
    ctx.quadraticCurveTo(224, 167, 207, 160); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#25202a';
    ctx.beginPath(); ctx.arc(226 + look * 5, 159, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(228 + look * 5, 157, 1.7, 0, Math.PI * 2); ctx.fill();
  }
  if (mood === 'happy') {
    ctx.strokeStyle = '#7a3b32'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(248, 222, 12, 0.15 * Math.PI, 0.72 * Math.PI); ctx.stroke();
  } else if (mood === 'yawn') {
    ctx.fillStyle = '#7a3b32'; ctx.strokeStyle = '#171722'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(252, 230, 8, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  if (L.blush) {
    ctx.fillStyle = 'rgba(232,130,120,0.35)';
    ctx.beginPath(); ctx.ellipse(222, 202, 20, 9, -0.15, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
};
Renderer.prototype._drawLobbyMen = function (headImg, pose, lean, Np) {
  const L = pose.lobby || {};
  const alpha = L.menAlpha === undefined ? 1 : L.menAlpha;
  if (!headImg || alpha <= 0) return;
  const ctx = this.ctx;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(H[0], H[1]); ctx.rotate(lean * Math.PI / 180); ctx.translate(-H[0], -H[1]);
  ctx.translate(Np[0], Np[1]); ctx.rotate(((pose.head || 0) - lean) * Math.PI / 180); ctx.translate(-Np[0], -Np[1]);
  const lifted = Math.abs(L.menDx || 0) > 0.5 || Math.abs(L.menDy || 0) > 0.5 || Math.abs(L.menRot || 0) > 0.2;
  if (!lifted && !(L.faceAlpha > 0)) {
    ctx.drawImage(headImg, 0, 0, PART_W, PART_H);
  } else {
    ctx.translate(185 + (L.menDx || 0), 198 + (L.menDy || 0));
    ctx.rotate((L.menRot || 0) * Math.PI / 180);
    const sc = L.menScale || 1;
    ctx.scale(sc, sc);
    // Cắt đúng khối men + men-dare + đuôi himo; mặt/tenugui ở lớp dưới.
    ctx.drawImage(headImg, 104, 164, 484, 508, -133, -116, 242, 254);
  }
  ctx.restore();
};
Renderer.prototype._drawLobbyProp = function (pose, layer) {
  const L = pose.lobby || {};
  const prop = L.prop;
  if (!prop || !prop.kind || (prop.alpha !== undefined && prop.alpha <= 0)) return; // A36: 'book' ve bang code, khong can img
  if ((prop.layer || 'front') !== layer) return;
  const img = this.lobbyArt && this.lobbyArt[prop.kind];
  const ctx = this.ctx;
  ctx.save();
  ctx.globalAlpha = prop.alpha === undefined ? 1 : prop.alpha;
  ctx.translate(prop.x || 0, prop.y || 0);
  ctx.rotate((prop.rot || 0) * Math.PI / 180);
  if (prop.kind === 'book') { // A36: sach mo cam tren long (seiza doc sach)
    const sc = prop.scale || 1;
    ctx.scale(sc, sc);
    ctx.fillStyle = '#7a2e22'; ctx.strokeStyle = 'rgba(23,23,34,0.85)'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-104, -58); ctx.quadraticCurveTo(-52, -74, 0, -56);
    ctx.quadraticCurveTo(52, -74, 104, -58); ctx.lineTo(104, 52);
    ctx.quadraticCurveTo(52, 36, 0, 54); ctx.quadraticCurveTo(-52, 36, -104, 52);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff6dd';
    ctx.beginPath();
    ctx.moveTo(-94, -50); ctx.quadraticCurveTo(-47, -64, 0, -48);
    ctx.quadraticCurveTo(47, -64, 94, -50); ctx.lineTo(94, 42);
    ctx.quadraticCurveTo(47, 28, 0, 44); ctx.quadraticCurveTo(-47, 28, -94, 42);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(90,70,40,0.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -48); ctx.lineTo(0, 44); ctx.stroke();
    ctx.strokeStyle = 'rgba(60,50,40,0.5)';
    for (let i = 0; i < 5; i++) {
      const y = -34 + i * 15;
      ctx.beginPath(); ctx.moveTo(-82, y); ctx.quadraticCurveTo(-42, y - 6, -12, y + 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(12, y + 2); ctx.quadraticCurveTo(42, y - 6, 82, y); ctx.stroke();
    }
    // Trang dang lat (phase 0..1): canh trang cong len o nua cuoi chu ky.
    const turn = prop.phase || 0;
    if (turn > 0.02 && turn < 0.98) {
      const lift = Math.sin(turn * Math.PI);
      ctx.fillStyle = 'rgba(255,246,221,0.96)';
      ctx.strokeStyle = 'rgba(90,70,40,0.6)'; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -48);
      ctx.quadraticCurveTo(40 - turn * 80, -64 - lift * 46, 94 - turn * 188, -50 + lift * 10);
      ctx.lineTo(94 - turn * 188, 42 - lift * 8);
      ctx.quadraticCurveTo(40 - turn * 80, 30 - lift * 30, 0, 44);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    return;
  }
  if (prop.kind === 'kendamaKen' && img) {
    ctx.drawImage(img, -70, -148, 140, 238);
    const bx = (prop.ballX || 95), by = (prop.ballY || 72);
    ctx.strokeStyle = '#4a3220'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(38, -72);
    ctx.quadraticCurveTo((38 + bx) / 2 + 18, (by - 72) / 2 + 28, bx, by - 42); ctx.stroke();
    const ball = this.lobbyArt.kendamaBall;
    if (ball) ctx.drawImage(ball, bx - 47, by - 42, 94, 79);
  } else if (img) {
    const sizes = { cloth: [158, 130], bag: [178, 252], bottle: [56, 158] };
    const z = sizes[prop.kind] || [120, 120];
    const sc = prop.scale || 1;
    ctx.drawImage(img, -z[0] * sc / 2, -z[1] * sc / 2, z[0] * sc, z[1] * sc);
    if (prop.kind === 'cloth') {
      const flap = Math.sin((prop.phase || 0) * Math.PI * 2) * 10;
      ctx.fillStyle = 'rgba(255,253,246,0.92)'; ctx.strokeStyle = 'rgba(23,23,34,0.75)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-58, 34); ctx.quadraticCurveTo(-8, 58 + flap, 58, 30);
      ctx.quadraticCurveTo(8, 72 + flap, -58, 34); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    if (prop.kind === 'bag') {
      const sway = Math.sin((prop.phase || 0) * Math.PI * 2) * 14;
      ctx.strokeStyle = shadeHex((this.loadoutColors || {}).hakama || '#232c66', 0.65);
      ctx.lineWidth = 5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-8, -104); ctx.quadraticCurveTo(-58, -138 + sway, -82, -96 + sway); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(10, -104); ctx.quadraticCurveTo(62, -140 - sway, 84, -94 - sway); ctx.stroke();
    }
  }
  ctx.restore();
};
Renderer.prototype._drawLobbyFx = function (pose) {
  const L = pose.lobby || {};
  if (!L.fx || !(L.fxAlpha > 0)) return;
  const ctx = this.ctx;
  const ph = L.fxPhase || 0;
  ctx.save();
  ctx.globalAlpha = L.fxAlpha;
  if (L.fx === 'zzz') {
    ctx.fillStyle = '#31517d'; ctx.font = '900 34px sans-serif'; ctx.textAlign = 'center';
    for (let i = 0; i < 3; i++) {
      const q = (ph + i / 3) % 1;
      ctx.globalAlpha = L.fxAlpha * (1 - q) * 0.95;
      ctx.font = '900 ' + Math.round(24 + q * 30) + 'px sans-serif';
      ctx.fillText('Z', 300 + q * 62, 138 - q * 96);
    }
  } else if (L.fx === 'sparkle') {
    ctx.strokeStyle = '#e6b93d'; ctx.fillStyle = '#fff3b0'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const a = ph * Math.PI * 2 + i * 1.37;
      const x = (L.fxX || 430) + Math.cos(a) * (34 + i * 7);
      const y = (L.fxY || 430) + Math.sin(a * 1.3) * 42;
      const r = 7 + 5 * Math.sin(ph * Math.PI * 4 + i);
      ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x + r, y);
      ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); ctx.stroke();
    }
  } else if (L.fx === 'sweat') {
    ctx.fillStyle = '#7fc4e8'; ctx.strokeStyle = '#31517d'; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      const q = (ph + i / 3) % 1;
      const x = 258 + i * 18 + q * 24, y = 132 + q * 74;
      ctx.beginPath(); ctx.moveTo(x, y - 13);
      ctx.quadraticCurveTo(x + 10, y + 5, x, y + 13);
      ctx.quadraticCurveTo(x - 10, y + 5, x, y - 13); ctx.fill(); ctx.stroke();
    }
  }
  ctx.restore();
};

/* Compose 1 figure kiểu rig2 — ctx đã được transform về hệ
   half-base (gốc 0,0; chân y=FEET_Y). facing: 1 phải, -1 trái
   (đã flip bằng transform ngoài). */
Renderer.prototype.drawFigure = function (key, pose) {
  const ctx = this.ctx;
  const parts = this.parts[key];
  const cfg = CFG[key];
  if (!parts || !parts.head) return;
  let phi = pose.sword;
  const L = pose.lobby || {};
  const ext = pose.ext !== undefined ? pose.ext : 0.55;
  const lean = pose.lean || 0;
  const dx = (pose.lunge || 0) + (L.rootDx || 0); // pose_params đã trả px nửa (parts 50%)
  const dy = (pose.crouch || 0) + (pose.bob || 0) + (L.rootDy || 0);
  const Sp = rotPt(S, H, lean);
  const Np = rotPt(N, H, lean);

  // legs (crouch squash + shear; jodan dùng legs_jodan)
  ctx.save();
  ctx.translate(dx, 0);
  const legs = pose.jodan && parts.legs_jodan ? parts.legs_jodan : parts.legs;
  if (legs) {
    if (L.legSquash) {
      const nh = 500 * (1 - clamp(L.legSquash, 0, 0.72));
      const nw = PART_W * (1 + (L.legSpread || 0));
      ctx.drawImage(legs, 0, 1150, PART_W * 2, 1000, (PART_W - nw) / 2, FEET_Y - nh, nw, nh);
    } else if (pose.crouch) {
      const f = 1 - pose.crouch * 0.012;
      const nh = 500 * f;
      ctx.drawImage(legs, 0, 1150, PART_W * 2, 1000, 0, FEET_Y - nh, PART_W, nh);
    } else if (pose.shear) {
      const s = pose.shear / 1000;
      ctx.transform(1, 0, s, 1, -FEET_Y * s, 0);
      ctx.drawImage(legs, 0, 0, PART_W, PART_H);
    } else {
      ctx.drawImage(legs, 0, 0, PART_W, PART_H);
    }
  }
  ctx.restore();

  // torso (lean quanh hông)
  ctx.save();
  ctx.translate(dx, dy);
  if (lean) this._drawRotated(parts.torso, H, lean);
  else ctx.drawImage(parts.torso, 0, 0, PART_W, PART_H);
  // shoulder cap
  ctx.fillStyle = cfg.cap;
  ctx.beginPath();
  ctx.globalAlpha = 0.82; ctx.arc(Sp[0], Sp[1], 20, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // arms solver — cả 2 tay phải nằm trên chuôi
  const oh = pose.one_hand || 0;
  const phiRad = phi * Math.PI / 180;
  const Rrest = [240, 625];
  let G, Lt, Rt, thR, thL, shotoGrip = null;
  if (pose.nitou) {
    // NITOU (A6): daito 1 tay PHẢI (grip 1 tay), shoto tay TRÁI cầm thấp
    // gần người (grip = Sp + (-40, +110) half px, ngay hông trái).
    // shoto_parry nâng grip lên ngang ngực (pose.shoto_gx/shoto_gy).
    // Sageto (both_left): cả 2 kiếm ở tay trái, tay phải buông.
    shotoGrip = [Sp[0] + 52 + (pose.shoto_gx || 0), Sp[1] + 138 + (pose.shoto_gy || 0)];
    if (pose.both_left) {
      G = shotoGrip; Lt = shotoGrip; Rt = Rrest;
    } else {
      const aRad2 = (phi + 47 - 13 * clamp((ext - 0.55) / 0.4, 0, 1)) * Math.PI / 180; // A25: giu tam găng ngang hong khi phi chudan -21 do
      const Lone = 230 + 110 * ext;
      G = [Sp[0] + Lone * Math.cos(aRad2), Sp[1] + Lone * Math.sin(aRad2)];
      Lt = shotoGrip;
      Rt = G;
    }
    thR = ang([Rt[0] - Sp[0], Rt[1] - Sp[1]]) - ang([cfg.R0[0] - S[0], cfg.R0[1] - S[1]]);
    thL = ang([Lt[0] - Sp[0], Lt[1] - Sp[1]]) - ang([cfg.L0[0] - S[0], cfg.L0[1] - S[1]]);
  } else {
    const alpha = phi + 47 - 13 * clamp((ext - 0.55) / 0.4, 0, 1); // A25: xem nitou
    const aRad = alpha * Math.PI / 180;
    const Ltwo = 280 + 110 * ext;
    const Lone = 230 + 110 * ext;
    const Gtwo = [Sp[0] + Ltwo * Math.cos(aRad), Sp[1] + Ltwo * Math.sin(aRad)];
    const Gone = [Sp[0] + Lone * Math.cos(aRad), Sp[1] + Lone * Math.sin(aRad)];
    G = [lerp(Gtwo[0], Gone[0], oh), lerp(Gtwo[1], Gone[1], oh)];
    Lt = [G[0] - HAND_D * (1 - oh) * Math.cos(phiRad),
          G[1] - HAND_D * (1 - oh) * Math.sin(phiRad)];
    const rel = pose.release !== undefined ? pose.release : oh;
    Rt = [lerp(G[0], Rrest[0], rel), lerp(G[1], Rrest[1], rel)];
    thR = ang([Rt[0] - Sp[0], Rt[1] - Sp[1]]) - ang([cfg.R0[0] - S[0], cfg.R0[1] - S[1]]);
    thL = ang([Lt[0] - Sp[0], Lt[1] - Sp[1]]) - ang([cfg.L0[0] - S[0], cfg.L0[1] - S[1]]);
  }

  if (L.swordGrip) G = L.swordGrip.slice();
  if (L.swordAngle !== undefined) phi = L.swordAngle;
  if (L.shotoGrip) shotoGrip = L.shotoGrip.slice();
  if (L.armLTarget) {
    Lt = L.armLTarget.slice();
    thL = ang([Lt[0] - Sp[0], Lt[1] - Sp[1]]) - ang([cfg.L0[0] - S[0], cfg.L0[1] - S[1]]);
  }
  if (L.armRTarget) {
    Rt = L.armRTarget.slice();
    thR = ang([Rt[0] - Sp[0], Rt[1] - Sp[1]]) - ang([cfg.R0[0] - S[0], cfg.R0[1] - S[1]]);
  }

  // A26: khong bu dich nua — R0/L0 da la diem nam trong nam dam,
  // Rt/Lt dat thang len duong chuoi thi chuoi xuyen giua nam dam.
  thR = ang([Rt[0] - Sp[0], Rt[1] - Sp[1]]) - ang([cfg.R0[0] - S[0], cfg.R0[1] - S[1]]);
  thL = ang([Lt[0] - Sp[0], Lt[1] - Sp[1]]) - ang([cfg.L0[0] - S[0], cfg.L0[1] - S[1]]);

  ctx.save();
  ctx.translate(dx, dy);
  this._drawLobbyProp(pose, 'back');
  if (L.leftSleeve) this._drawLobbySleeve(Sp, Lt, -1, L.leftSleeve);
  if (parts.armL) this._drawArmTo(parts.armL, Sp, Lt, cfg.L0, thL);
  // shoto (nitou): ngắn 62/120 — vẽ TRƯỚC daito (ở sau, gần người hơn)
  if (pose.nitou && this.shinai && shotoGrip && !L.hideShoto) {
    const sgx = (SHINAI.bboxX0 + 0.12 * SHINAI.bboxW); // A25: tam găng trai tren chuoi shoto
    const sgy = SHINAI.gripY;
    const shotoAng = L.shotoAngle !== undefined ? L.shotoAngle
      : (pose.shoto !== undefined ? pose.shoto : -0.2 * D); // A36
    ctx.save();
    ctx.translate(shotoGrip[0], shotoGrip[1]);
    ctx.rotate(shotoAng * Math.PI / 180);
    const shotoScale = SHINAI.scale * (62 / 120) * (L.shotoScale || 1);
    ctx.scale(shotoScale, shotoScale);
    ctx.drawImage(this.shinai, -sgx, -sgy, 1368, 456);
    ctx.restore();
  }
  // shinai (grip tại G, góc phi) — giữa 2 tay
  if (this.shinai && !L.hideSword) {
    const gx = (SHINAI.bboxX0 + 0.19 * SHINAI.bboxW); // A25: G = tam găng phai, tsuba ngay truoc ngon tay
    const gy = SHINAI.gripY;
    ctx.save();
    ctx.translate(G[0], G[1]);
    ctx.rotate(phi * Math.PI / 180);
    ctx.scale(SHINAI.scale * (L.swordScale || 1), SHINAI.scale * (L.swordScale || 1));
    ctx.drawImage(this.shinai, -gx, -gy, 1368, 456);
    ctx.restore();
  }
  // A25: ngon tay trai quấn tren chuoi (ve lai vung găng trai de len shinai)
  if (parts.armL && !L.hideSword) {
    ctx.save();
    ctx.beginPath(); ctx.arc(Lt[0], Lt[1], 80, 0, Math.PI * 2); ctx.clip(); // A26: du ca ngon tay trai quấn chuoi
    this._drawArmTo(parts.armL, Sp, Lt, cfg.L0, thL);
    ctx.restore();
  }
  this._drawLobbyProp(pose, 'mid');
  if (L.rightSleeve) this._drawLobbySleeve(Sp, Rt, 1, L.rightSleeve);
  if (parts.armR) this._drawArmTo(parts.armR, Sp, Rt, cfg.R0, thR);
  this._drawLobbyProp(pose, 'front');
  // Đầu: mặt thật ở lớp dưới, men là lớp trên có thể nhấc/cầm/đặt xuống.
  this._drawLobbyFace(pose, lean, Np);
  if (parts.head) this._drawLobbyMen(parts.head, pose, lean, Np);
  this._drawLobbyFx(pose);
  ctx.restore();
};

/* Nền tạm (khi chưa có file ảnh nền): giống backdrop() của rig2. */
// A20: OTS/lobby render từ mô hình hình học 3D bằng code
// (work/a20-build-dojo.py), camera pinhole level + sensor shift.
// OTS VP=(960,0), kaishi-sen 0.56H/0.98H đúng chân P2/P1, mép xa sân
// 0.42H; lobby VP=(960,500); POV VP=(960,497). A29 moi boi canh
// cung mo hinh/chuan mau. Fallback ve tay theo cung VP/hinh hoc.
Renderer.prototype._backdropImage = function (view) {
  if (view === 'side') return this.bg.side || null;
  if (view === 'pov') return this.bg.pov || null;
  if (view === 'lobby') return this.bg.lobby || this.bg.pov || null;
  if (view === 'changing') return this.bg.changing || this.bg.lobby || null;
  return this.bg.ots || null;
};

/* A18: nền lấp đầy mọi tỉ lệ màn mà không kéo méo và không dời vạch sân.
   Vùng sân chuẩn 16:9 được giữ nguyên hình học ở giữa (scale theo chiều
   cao); màn rộng hơn thì hai bên là chính ảnh võ đường ở chế độ cover,
   hơi tối/mờ và hòa mép vào vùng giữa. Màn hẹp hơn 16:9 thì cắt hai bên
   đối xứng. Kết quả cache theo cỡ canvas nên không tốn mỗi frame. */
Renderer.prototype._makeBackdrop = function (W, H, view, img) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(W));
  c.height = Math.max(1, Math.round(H));
  const g = c.getContext('2d');
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const fitScale = H / ih;
  const fitW = iw * fitScale;
  if (fitW >= W) {
    const srcW = W / fitScale;
    g.drawImage(img, (iw - srcW) / 2, 0, srcW, ih, 0, 0, W, H);
    return c;
  }
  const coverScale = Math.max(W / iw, H / ih) * 1.04;
  const coverW = iw * coverScale;
  const coverH = ih * coverScale;
  const blur = Math.max(4, Math.round(H * 0.012));
  if ('filter' in g) g.filter = 'blur(' + blur + 'px) brightness(0.74) saturate(0.86)';
  g.drawImage(img, (W - coverW) / 2, (H - coverH) / 2, coverW, coverH);
  if ('filter' in g) g.filter = 'none';
  g.fillStyle = 'rgba(32,20,12,0.20)';
  g.fillRect(0, 0, W, H);

  const layer = document.createElement('canvas');
  layer.width = Math.max(1, Math.round(fitW));
  layer.height = Math.max(1, Math.round(H));
  const lg = layer.getContext('2d');
  lg.drawImage(img, 0, 0, layer.width, layer.height);
  const fade = Math.min(150, Math.max(28, (W - fitW) * 0.42));
  const grad = lg.createLinearGradient(0, 0, layer.width, 0);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(Math.min(0.2, fade / layer.width), 'rgba(0,0,0,1)');
  grad.addColorStop(Math.max(0.8, 1 - fade / layer.width), 'rgba(0,0,0,1)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  lg.globalCompositeOperation = 'destination-in';
  lg.fillStyle = grad;
  lg.fillRect(0, 0, layer.width, layer.height);
  g.drawImage(layer, (W - layer.width) / 2, 0);
  return c;
};

Renderer.prototype._drawBackdrop = function (W, H, view) {
  const ctx = this.ctx;
  const img = this._backdropImage(view);
  if (img && typeof document !== 'undefined') {
    const cached = this._backdropCache[view];
    if (!cached || cached.img !== img || cached.W !== W || cached.H !== H) {
      this._backdropCache[view] = { img, W, H, canvas: this._makeBackdrop(W, H, view, img) };
    }
    ctx.drawImage(this._backdropCache[view].canvas, 0, 0, W, H);
    return;
  }
  const safeW = Math.min(W, H * 16 / 9);
  const x0 = (W - safeW) / 2;
  const X = f => x0 + safeW * f;
  ctx.fillStyle = '#e8dec8'; ctx.fillRect(0, 0, W, H * 0.21);
  ctx.fillStyle = '#7a5430'; ctx.fillRect(0, H * 0.21 - 4, W, 6);
  ctx.fillStyle = '#c9a068'; ctx.fillRect(0, H * 0.21, W, H * 0.79);
  ctx.strokeStyle = 'rgba(125,90,51,0.55)'; ctx.lineWidth = Math.max(1, H / 270);
  for (let i = -8; i <= 8; i++) {
    ctx.beginPath(); ctx.moveTo(X(0.5), 0); ctx.lineTo(X(0.5 + i * 0.085), H); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,253,246,0.88)'; ctx.lineWidth = Math.max(2, H / 180);
  ctx.beginPath(); ctx.moveTo(X(0.28), H * 0.42); ctx.lineTo(X(0.72), H * 0.42); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X(0.28), H * 0.42); ctx.lineTo(X(-0.054), H); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X(0.72), H * 0.42); ctx.lineTo(X(1.054), H); ctx.stroke();
  // A31: kaishi-sen 0.65H/0.934H (gần nhau hơn, chân sau vạch), thập 0.767H
  ctx.beginPath(); ctx.moveTo(X(0.431), H * 0.65); ctx.lineTo(X(0.569), H * 0.65); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X(0.401), H * 0.934); ctx.lineTo(X(0.599), H * 0.934); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X(0.455), H * 0.767); ctx.lineTo(X(0.545), H * 0.767); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X(0.5), H * 0.71); ctx.lineTo(X(0.5), H * 0.833); ctx.stroke();
};

/* Vị trí 2 người trên màn hình theo view — dùng chung cho vẽ +
   map floater/particles. */
Renderer.prototype.layout = function (view, match, strafe) {
  const W = this.canvas.width, H = this.canvas.height;
  const d = match.dist();
  const st = strafe || 0;
  const u = H / 540;
  const lift = (this.lift || 0) * u; // lift là đơn vị logic 540px
  const centerX = W / 2;
  const portrait = W < H;
  if (view === 'side') {
    // A28 doc: nguoi nho lai + san nang len tren cum nut, khong chong nhau
    const groundY = (portrait ? H * 0.64 : H * 0.84) - lift * 0.2;
    // A34b doc: nguoi thu theo be ngang de ca 2 than + kiem lot khung
    // (truoc day h=0.92W, sep cap 0.86W -> hai nguoi bi cat nua than o
    // 390x844). h=0.58W, sep=1.32h=0.77W, tong sep+than ~0.95W.
    const h = portrait ? Math.min(H * 0.36, W * 0.50) : H * 0.62;
    // A31 (Tiến 09/12: cự ly bắt đầu hai đầu kiếm cách nhau một chút):
    // giãn khoảng hai người theo cự ly sao cho ở d=260 (xuất phát) hai
    // đầu shinai chỉ hở một chút (trước đây kiếm chồng nhau ~150px ở
    // 1280). Tâm cặp người trượt nhẹ theo vị trí sân để vẫn thấy tiến/
    // lùi về phía biên. Chân xuất phát sau kaishi-sen nền (0.37/0.63W).
    const sep = d / 260 * Math.min(h * 1.32, W * (portrait ? 0.72 : 0.86)); // A34b: 1.225 van cross dau kiem ~43px o 1920 (do crop), 1.32 ho mot chut; doc cap sep 0.72W de than khong bi cat mep
    const mid = centerX + ((match.p1.x + match.p2.x) / 2 - 480) * W * 0.00045;
    return { p1: { x: mid - sep / 2, y: groundY, h }, p2: { x: mid + sep / 2, y: groundY, h }, groundY };
  }
  if (view === 'pov') {
    // A10b: đối thủ scale theo nghịch đảo khoảng cách (cùng họ với p2h
    // OTS) — trước đây cố định p2h=1.25H, chân 1.02H nên đối thủ không
    // đổi cỡ theo cự ly, đầu bị cắt ở mép trên, chân không thấy.
    // Camera tại mắt P1: khoảng cách camera→P2 là Z = d/100 (m).
    // Chân: phối cảnh y = chân trời 0.46H + k/Z, k≈1.2 hiệu chuẩn từ
    // vạch sân nền mắt ngang (OTS: Z=3.0 → 0.861H, Z=5.6 → ~0.68H).
    // KHÔNG kẹp chân: cự ly gần chân chui khỏi khung là đúng phối cảnh
    // (người đứng sát thì chỉ thấy đầu→gối); chỉ kẹp đầu.
    // Thân: nghịch đảo khoảng cách, neo d=260 → 0.62H (người 1.7m,
    // mắt 1.6m, FOV dọc 60°: 2·atan(0.85/2.6)/60° ≈ 0.60H).
    const Z = Math.max(d / 100, 0.5);
    // A28 doc: thang do theo be ngang (He) + chan nang tren cum nut
    const He = portrait ? W * 1.55 : H;
    const horizonY = portrait ? H * 0.30 : H * 0.46;
    const p2feet = horizonY + He * 1.2 / Z - lift;
    let p2h = He * 1.61 / Z;
    const p2 = match.p2;
    if (p2.state === 'strike') p2h *= 1.15;
    else if (p2.state === 'windup') p2h *= 1 + 0.15 * clamp(p2.stateT / Math.max(0.01, p2.stateDur), 0, 1);
    if (match.p1.state === 'strike') p2h *= 1.12;
    // Kẹp: đầu (men) phải thấy dưới HUD — đầu ở ~0.02H_ảnh từ đỉnh
    // (chudan), 0.19 (windup — shinai giơ cao), 0.13 (jodan), đo bằng
    // PIL trên ảnh thật (front/front_wu/p2-front-jodan-keyed.png).
    // headMin 0.13H: dưới HUD cả desktop (69px/540) lẫn phone (49px/390).
    const headFrac = (p2.state === 'windup' || p2.state === 'strike') ? 0.19 : (p2.kamae === 'jodan' ? 0.13 : 0.02);
    const headMin = (portrait ? H * 0.10 : H * 0.13);
    p2h = Math.min(p2h, (p2feet - headMin) / (1 - headFrac));
    p2h = Math.max(p2h, 60 * (portrait ? W / 540 : u));
    return { p1: { x: centerX, y: (portrait ? H * 0.86 : H) - lift, h: He * 0.46 }, p2: { x: centerX + st * 20 * u, y: p2feet, h: p2h }, groundY: p2feet };
  }
  // OTS (A12 — Tiến 08/12 10:35 "người bay à" / "góc nhìn này vướng" /
  // "camera đặt cao hơn nữa", kèm crop image-0fc4a87d.png. Lệnh này GHI ĐÈ
  // quyết định A10 "cái gì chuẩn thì cứ làm" (08:39): lấy ĐÚNG ảnh gốc
  // refs/03-chudan.jpg làm chuẩn, đặt camera CAO HƠN NỮA.
  // Đo lại ảnh gốc bằng PIL (960×1707; trục thật x≈482 — số A11 "x≈545"
  // đo sai): P2 đầu y≈515, chân y≈740, thân ≈225px; P1 đầu y≈878,
  // chân y≈1200, thân ≈300–360px; khe dọc đầu ≈363px ≈ 34% chiều cao
  // vùng sân; CHÂN P2 CAO HƠN ĐẦU P1 ~140px — P2 hiện TRỌN trên đầu P1,
  // chân cả 2 thấy rõ chạm sàn. Tỉ lệ thân ≈1,5.
  // Cách đạt: camera cao + chúc xuống (bỏ rig mắt ngang A11): P1 chân
  // xuống 0.96H (sát đáy; giữa-dưới trống nên không bị nút che), thân
  // thu 0.44H → 0.32H (đầu P1 xuống 0.64H); P2 chân d=260 lên 0.61H —
  // TRÊN đầu P1 17px, P2 hiện trọn, chân + bóng tiếp xúc thấy rõ trên
  // sàn (hết "bay"); khe dọc đầu 140px ≈ 26%H (gốc 34% vùng sân —
  // khung ngang 720 không chứa nổi 34% tuyệt đối nên lấy theo tỉ lệ
  // khung). Tỉ lệ thân 1,40/1,25/1,13 (d=260/170/100).
  // A14a (Tiến 08/12 11:49 vẫn chê "người bay" sau A13): gốc KHÔNG phải
  // bóng — rig camera cao đặt trên nền mắt ngang (điểm tụ 0.46H) làm cỡ
  // người lệch độ sâu chân: h/(chân−điểm tụ) P1=0,76, P2=1,59 (lệch
  // 2,1×; camera ngụ ý 2,25m vs 1,07m) → 2 người lơ lửng TRƯỚC nền.
  // Sửa đúng gốc: nền OTS mới dojo-ots-high.png vẽ từ camera cao (sàn
  // từ 0.17H, điểm tụ gần mép trên ~0.01H — đúng horizon làm 2 tỉ số
  // bằng nhau), vạch sân vẽ theo rig: mép xa 44% ở 0.42H, kaishi-sen
  // 0.61H/0.96H đúng chân P2/P1, chữ thập 0.745H. POV giữ nền mắt
  // ngang cũ. Rig A12 giữ nguyên.
  // (P1 0.465W, P2 0.515W). Cự ly gần (d=170/100): P2 tiến sát, chân
  // xuống gần chân P1 nhưng vẫn thấy rõ bên phải P1 (không "bay").
  // Compact: lift nâng CẢ mặt đất (P1+P2) để chân không bị cụm nút che.
  // A15 (Tiến 08/12 12:22 duyệt góc A14a "Đúng góc rồi" + điều chỉnh
  // tiếp cả 3: người to lên bớt sân trống / sửa chữ 剣 bị cắt / chỉnh
  // khoảng cách 2 người; 12:29 "tự nhìn tự căn"): người scale ×1.22
  // (P1 hình 0.378H→0.461H, thân 0.32H→0.39H), nền zoom ngang ×1.15
  // (mép xa 44%→50.6% khung) — zoom đều cả cảnh sẽ cắt bàn trọng tài +
  // cuộn 剣道 ở dải trên nên chỉ zoom ngang nền. Chân P1 0.96H→0.98H,
  // chân P2 nâng 0.05H (d=260: 0.61H→0.56H) để P2 vẫn hiện trọn trên
  // đầu P1 sau khi người to lên (hở ~16px) và bố cục chặt như ảnh gốc;
  // kaishi-sen vẽ lại 0.56H/0.98H đúng chân, chữ thập 0.712H. Tỉ số
  // cỡ/độ sâu 2 người lệch ~11% (A14a khớp tuyệt đối; gốc lỗi "bay"
  // cũ lệch 2,1×) — bóng + chân đúng vạch giữ neo. Cuộn 剣道 sửa bằng
  // nền edit (chữ hiện trọn), giữ nguyên phòng/bàn trọng tài/seiza.
  // Maai gameplay không đổi (chỉ trình bày thị giác).
  // A28 (5): can lai ti so co/do sau. Cu: p2h theo cong thuc rieng lam
  // h/(chan-diem tu) lech +10,4% o d=260, -7,7% o d=100 (do bang so).
  // Nay p1 to hon 5% + p2h = p1h*(chan P2/chan P1) theo dung phoi canh
  // diem tu y=0 cua nen cao: ti so 2 nguoi bang nhau o moi cu ly, chan
  // van dung kaishi-sen 0,56H/0,98H, P2 van hien tron tren dau P1.
  // Doc: thang He theo be ngang, chan P1 nang len 0,82H tren cum nut,
  // diem tu ao horizonY de ti so giu nguyen.
  // A31 (Tiến 09/12: "Dẫm vạch rồi, mà vạch xa nhau quá" + cự ly bắt
  // đầu hai đầu kiếm cách nhau một chút, hô Hajime mới tiến lại gần):
  // nén khoảng chân hai người ở xuất phát (P2 chân 0.56H→0.615H ở
  // d=260), kaishi-sen nền vẽ lại 0.65H/0.934H — gần nhau hơn hẳn
  // (0.42H→0.284H) và chân hai người đứng SAU vạch, không dẫm vạch.
  // P1 thu nhẹ ×0.93 để P2 vẫn hiện trọn trên đầu P1. Sau Hajime tiến/
  // lùi tự do như cũ, công thức chân P2 theo d giữ nguyên dạng tuyến tính.
  const He = portrait ? W * 1.55 : H;
  const horizonY = portrait ? H * 0.82 - He * 0.98 : 0;
  const p1feet = horizonY + He * 0.98 - lift;
  const p1h = He * 0.378 * 1.22 * 1.05 * 0.93;
  let p2feet = horizonY + He * (0.9725 - d * 0.001375) - lift;
  let p2h = p1h * (p2feet + lift - horizonY) / (p1feet + lift - horizonY);
  const p2 = match.p2;
  if (p2.state === 'strike') p2h *= 1.15;
  else if (p2.state === 'windup') p2h *= 1 + 0.15 * clamp(p2.stateT / Math.max(0.01, p2.stateDur), 0, 1);
  if (match.p1.state === 'strike') p2h *= 1.12;
  p2h = clamp(p2h, 70 * (portrait ? W / 540 : u), p1h * 1.02); // gan thi P2 gan bang P1 la dung phoi canh
  return {
    // A30 (Tiến 09/12: "Trực diện góc fps đúng, nhưng góc sau lưng sai.
    // Phải thẳng hàng chứ"): bỏ khe tâm lệch ngang cũ (P1 trái/P2 phải),
    // tâm hai người cùng một trục dọc centerX như góc trực diện; P2 hiện
    // trọn trên đầu P1 nhờ camera cao. Đi vòng (strafe): camera theo P1
    // nên P1 giữ trục, P2 lệch tương đối như POV.
    p1: { x: centerX, y: p1feet, h: p1h },
    p2: { x: centerX + st * 23 * u, y: p2feet, h: p2h },
    groundY: p2feet
  };
};

/* Khung ảnh 2 tay + kiếm ở POV — desktop: GIỮA-DƯỚI (art mới 08/12: kiếm
   thẳng lên, lưỡi ở giữa ảnh; tay phải về giữa khung thì lưỡi mới chĩa
   vào đối thủ ở giữa — góc dưới-phải cũ chỉ đúng khi lưỡi chéo);
   phone (compact): giữa-dưới, vùng trống giữa joystick
   trái và cụm đòn phải (A10b — trước đây trùng cụm nút nên bị che).
   Trả về khung canvas {x,y,w,h} để cả ảnh tay lẫn shoto nitou dùng
   chung (shoto tính theo tỉ lệ trong khung). */
Renderer.prototype._povHandsRect = function (W, H, lift) {
  const aspect = this.ots.povHands ? imgAspect(this.ots.povHands) : 1.5;
  const safeW = Math.min(W, H * 16 / 9);
  if (W < H) { // A28 doc: tay POV giua-duoi tren cum nut, khong che doi thu
    const hw = W * 0.78, hh = hw / aspect;
    return { x: W / 2 - hw / 2, y: H * 0.86 - hh * 0.92 - lift, w: hw, h: hh };
  }
  if (this.compact) {
    const hw = safeW * 0.31, hh = hw / aspect;
    return { x: W / 2 - H * 0.05 - hw / 2, y: H - hh * 0.78 - lift * 0.35, w: hw, h: hh };
  }
  const hw = safeW * 0.45, hh = hw / aspect;
  return { x: W / 2 - hw / 2, y: H - hh * 0.92 - lift, w: hw, h: hh };
};

/* Bóng tiếp xúc dưới chân — đọc được là người đang đứng trên sàn,
   không lơ lửng (A10). Vẽ trước ảnh người để chân đè lên mép trên bóng.
   A13: ĐẬM HƠN + TO HƠN (0.35→0.55, rộng 0.33h→0.42h, cao 0.05h→0.065h)
   — gốc lỗi "vẫn là người bay": P2 trắng nhỏ, chân trần + hakama trắng
   trên sàn gỗ sáng, bóng 35% quá mờ nên nhìn lướt không thấy chân chạm
   sàn. Bóng là cái neo mắt thấy đầu tiên; chân art đã vẽ rõ (bàn chân +
   ngón chân đủ), không cần sửa art. */
Renderer.prototype._drawContactShadow = function (x, feetY, h) {
  const ctx = this.ctx;
  ctx.save();
  ctx.fillStyle = 'rgba(20,10,5,0.38)';
  ctx.beginPath();
  ctx.ellipse(x, feetY + h * 0.008, h * 0.34, h * 0.046, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

/* ---------- A24: HOẠT ẢNH CHỜ NGẪU NHIÊN Ở SẢNH ----------
   Chu kỳ game thật: thở chờ -> nghỉ ngẫu nhiên -> 1 động tác có trọng số
   -> về thế chờ; không lặp ngay động tác vừa làm. Bấm phím/chạm hoặc
   rời sảnh là dừng ngay. Động tác kiếm sĩ lúc nghỉ: bỏ men, ngắm/lau/
   buộc kiếm, ngủ gật, chơi kendama, vươn vai, chỉnh hakama, suburi,
   seiza, nhìn quanh, kiểm tra kote, chào, xoay vai. */
const LOBBY_IDLE_ACTIONS = [
  { id: 'removeMen', label: 'Bỏ men, lau mặt', duration: 8.6, weight: 7 },
  { id: 'inspectSword', label: 'Ngắm kiếm', duration: 6.2, weight: 10 },
  { id: 'wipeSword', label: 'Lau kiếm', duration: 6.8, weight: 10 },
  { id: 'sleep', label: 'Ngủ gật', duration: 8.2, weight: 5 },
  { id: 'kendama', label: 'Chơi kendama', duration: 7.0, weight: 8 },
  { id: 'tieBag', label: 'Buộc túi kiếm', duration: 7.2, weight: 8 },
  { id: 'stretch', label: 'Vươn vai', duration: 5.6, weight: 7 },
  { id: 'hakama', label: 'Chỉnh hakama', duration: 5.2, weight: 6 },
  { id: 'suburi', label: 'Vung thử', duration: 6.4, weight: 8 },
  { id: 'seiza', label: 'Ngồi seiza nghỉ', duration: 7.4, weight: 6 },
  { id: 'lookAround', label: 'Nhìn quanh', duration: 4.8, weight: 9 },
  { id: 'koteCheck', label: 'Kiểm tra kote', duration: 5.4, weight: 6 },
  { id: 'bow', label: 'Chào võ đường', duration: 5.0, weight: 5 },
  { id: 'shoulderRoll', label: 'Xoay vai', duration: 5.2, weight: 6 }
];
function chooseLobbyIdleAction(lastId, randomValue) {
  const pool = LOBBY_IDLE_ACTIONS.filter(a => a.id !== lastId);
  const total = pool.reduce((sum, a) => sum + a.weight, 0);
  let r = clamp(randomValue === undefined ? Math.random() : randomValue, 0, 0.999999) * total;
  for (const a of pool) { r -= a.weight; if (r < 0) return a; }
  return pool[pool.length - 1];
}
const lobbySeg = (t, a, b) => smoothstep(a, b, t);
const lobbyInOut = (t, a, b, c, d) => lobbySeg(t, a, b) * (1 - lobbySeg(t, c, d));
const lobbyMixPt = (a, b, m) => [lerp(a[0], b[0], m), lerp(a[1], b[1], m)];

function lobbyIdlePoseAt(id, t, style, timeSec) {
  t = clamp(t, 0, 1);
  const nitou = style === 'nitou';
  const pose = poseParams(nitou ? 'nitou_idle' : 'idle', ((timeSec || 0) * 0.45) % 1);
  const neutralGrip = nitou ? [387, 493] : [444, 518];
  const neutralLeft = nitou ? [188, 522] : [340, 558]; // A25: duong 2 găng -21 do khop goc kiem
  const st = {
    rootDx: 0, rootDy: 0, legSquash: 0, legSpread: 0,
    swordGrip: neutralGrip.slice(), swordAngle: pose.sword, swordScale: 1,
    shotoGrip: [188, 522], shotoAngle: -11, shotoScale: 1,
    armRTarget: neutralGrip.slice(), armLTarget: neutralLeft.slice(),
    leftSleeve: 0, rightSleeve: 0,
    faceAlpha: 0, faceMood: 'open', look: 0, blush: 0,
    menDx: 0, menDy: 0, menRot: 0, menScale: 1, menAlpha: 1,
    prop: null, fx: null, fxAlpha: 0, fxPhase: (timeSec || 0) % 1, fxX: 430, fxY: 430
  };
  const restSwords = (m) => {
    st.swordGrip = lobbyMixPt(st.swordGrip, [382, 940], m);
    st.swordAngle = lerp(st.swordAngle, -70, m);
    st.swordScale = lerp(st.swordScale, 0.9, m);
    st.shotoGrip = lobbyMixPt(st.shotoGrip, [252, 960], m);
    st.shotoAngle = lerp(st.shotoAngle, -76, m);
  };
  const restHands = (m) => {
    st.armRTarget = lobbyMixPt(st.armRTarget, [292, 672], m);
    st.armLTarget = lobbyMixPt(st.armLTarget, [222, 688], m);
    st.leftSleeve = Math.max(st.leftSleeve, m * 0.92);
    st.rightSleeve = Math.max(st.rightSleeve, m * 0.55);
  };
  const wave = Math.sin(t * Math.PI * 2);

  if (id === 'removeMen') {
    const rest = lobbyInOut(t, 0.01, 0.14, 0.9, 0.99);
    restSwords(rest); restHands(rest * (1 - lobbySeg(t, 0.15, 0.25)));
    const lift = lobbySeg(t, 0.29, 0.43) * (1 - lobbySeg(t, 0.79, 0.9));
    const carry = lobbySeg(t, 0.43, 0.57) * (1 - lobbySeg(t, 0.7, 0.8));
    st.menDx = 42 * lift + 168 * carry;
    st.menDy = -122 * lift + 392 * carry;
    st.menRot = -7 * lift + 15 * carry;
    st.menScale = 1 - 0.16 * carry;
    st.faceAlpha = lobbySeg(t, 0.31, 0.44) * (1 - lobbySeg(t, 0.82, 0.91));
    st.faceMood = t > 0.58 && t < 0.7 ? 'happy' : 'open';
    st.blush = lobbyInOut(t, 0.5, 0.6, 0.68, 0.78);
    st.look = Math.sin(clamp((t - 0.5) / 0.2, 0, 1) * Math.PI * 2) * lobbyInOut(t, 0.48, 0.56, 0.68, 0.76);
    pose.head += Math.sin(clamp((t - 0.5) / 0.2, 0, 1) * Math.PI * 2) * 7 * lobbyInOut(t, 0.48, 0.56, 0.68, 0.76);
    const handsUp = lobbyInOut(t, 0.16, 0.28, 0.86, 0.94);
    const followMen = Math.max(lift, carry);
    const wipe = lobbyInOut(t, 0.58, 0.63, 0.68, 0.73);
    const rightMen = [292 + st.menDx, 250 + st.menDy];
    const leftMen = [112 + st.menDx, 262 + st.menDy];
    st.armRTarget = lobbyMixPt(st.armRTarget, rightMen, handsUp);
    st.armLTarget = lobbyMixPt(st.armLTarget, leftMen, handsUp * (1 - wipe));
    st.armLTarget = lobbyMixPt(st.armLTarget, [238 + Math.sin(t * 55) * 15, 172], wipe);
    st.leftSleeve = Math.max(st.leftSleeve, handsUp);
    st.rightSleeve = Math.max(st.rightSleeve, handsUp * 0.8);
    if (wipe > 0.03) {
      st.prop = { kind: 'cloth', layer: 'front', x: st.armLTarget[0] + 28, y: st.armLTarget[1] + 18,
        rot: -24 + Math.sin(t * 55) * 8, scale: 0.5, alpha: wipe, phase: t * 3 };
      st.fx = 'sweat'; st.fxAlpha = wipe * 0.9;
    }
  } else if (id === 'inspectSword') {
    const m = lobbyInOut(t, 0.03, 0.2, 0.82, 0.97);
    st.swordGrip = lobbyMixPt(st.swordGrip, [326, 618], m);
    st.swordAngle = lerp(st.swordAngle, -57 + Math.sin(t * Math.PI * 4) * 6, m);
    st.swordScale = lerp(1, 0.92, m);
    st.shotoGrip = lobbyMixPt(st.shotoGrip, [252, 960], m);
    st.shotoAngle = lerp(st.shotoAngle, -76, m);
    st.armRTarget = st.swordGrip.slice();
    st.armLTarget = lobbyMixPt(st.armLTarget,
      [430 + Math.sin(t * Math.PI * 4) * 72, 438 - Math.cos(t * Math.PI * 4) * 34], m);
    st.leftSleeve = m;
    pose.lean += 5 * m; pose.head += (10 + Math.sin(t * Math.PI * 4) * 5) * m;
    st.fx = 'sparkle'; st.fxAlpha = m * lobbyInOut(t, 0.25, 0.4, 0.72, 0.86);
    st.fxX = 548; st.fxY = 330;
  } else if (id === 'wipeSword') {
    const m = lobbyInOut(t, 0.03, 0.18, 0.84, 0.97);
    st.swordGrip = lobbyMixPt(st.swordGrip, [298, 694], m);
    st.swordAngle = lerp(st.swordAngle, -24, m);
    st.swordScale = lerp(1, 0.8, m);
    st.shotoGrip = lobbyMixPt(st.shotoGrip, [252, 960], m);
    st.shotoAngle = lerp(st.shotoAngle, -76, m);
    const stroke = (Math.sin(t * Math.PI * 6 - Math.PI / 2) + 1) / 2;
    const clothPt = [408 + stroke * 205, 642 - stroke * 92];
    st.armLTarget = lobbyMixPt(st.armLTarget, [222, 728], m); // A25: tay trai nam duoi chuoi, tay phai lau luoi
    st.armRTarget = lobbyMixPt(st.armRTarget, [clothPt[0] + 72, clothPt[1] - 12], m);
    st.leftSleeve = 0; st.rightSleeve = 0;
    pose.lean += 8 * m; pose.head += 13 * m;
    if (m > 0.03) st.prop = { kind: 'cloth', layer: 'front', x: clothPt[0] + 18, y: clothPt[1] + 16,
      rot: -24, scale: 0.84, alpha: m, phase: t * 3 };
    st.fx = 'sparkle'; st.fxAlpha = m * 0.75; st.fxX = 590; st.fxY = 535;
  } else if (id === 'sleep') {
    const m = lobbyInOut(t, 0.04, 0.24, 0.84, 0.97);
    restSwords(m);
    st.rootDy = 48 * m; st.legSquash = 0.24 * m; st.legSpread = 0.07 * m;
    const nod = Math.sin(clamp((t - 0.24) / 0.58, 0, 1) * Math.PI * 5) * 7;
    pose.lean += (12 + nod * 0.4) * m;
    pose.head += (21 + nod) * m;
    st.armRTarget = lobbyMixPt(st.armRTarget, [304, 772], m);
    st.armLTarget = lobbyMixPt(st.armLTarget, [214, 782], m);
    st.leftSleeve = m; st.rightSleeve = m * 0.6;
    st.prop = { kind: 'bottle', layer: 'back', x: 468, y: 968, rot: 0, scale: 0.82, alpha: m };
    st.fx = 'zzz'; st.fxAlpha = lobbyInOut(t, 0.28, 0.4, 0.78, 0.9);
    st.fxPhase = (t * 1.7) % 1;
  } else if (id === 'kendama') {
    const m = lobbyInOut(t, 0.03, 0.17, 0.85, 0.97);
    restSwords(m);
    const bounce = Math.abs(Math.sin(t * Math.PI * 6));
    const hand = [408, 632 - bounce * 38];
    st.armRTarget = lobbyMixPt(st.armRTarget, hand, m);
    st.armLTarget = lobbyMixPt(st.armLTarget, [248, 696], m);
    st.leftSleeve = m; st.rightSleeve = m * 0.7;
    pose.lean += 6 * m; pose.head += (8 - bounce * 7) * m;
    if (m > 0.03) st.prop = { kind: 'kendamaKen', layer: 'mid', x: hand[0], y: hand[1] - 42,
      rot: Math.sin(t * Math.PI * 6) * 9, alpha: m,
      ballX: 108 + Math.sin(t * Math.PI * 6) * 26, ballY: 126 - bounce * 132 };
  } else if (id === 'tieBag') {
    const m = lobbyInOut(t, 0.03, 0.18, 0.85, 0.97);
    st.swordGrip = lobbyMixPt(st.swordGrip, [312, 764], m);
    st.swordAngle = lerp(st.swordAngle, -38, m);
    st.swordScale = lerp(1, 0.82, m);
    st.shotoGrip = lobbyMixPt(st.shotoGrip, [252, 960], m);
    st.shotoAngle = lerp(st.shotoAngle, -76, m);
    const loopPt = [526 + Math.cos(t * Math.PI * 8) * 52, 668 + Math.sin(t * Math.PI * 8) * 28];
    st.armLTarget = lobbyMixPt(st.armLTarget, [loopPt[0] - 28, loopPt[1] + 34], m);
    st.armRTarget = lobbyMixPt(st.armRTarget, [loopPt[0] + 66, loopPt[1] - 8], m);
    st.leftSleeve = 0; st.rightSleeve = 0;
    pose.lean += 10 * m; pose.head += 16 * m;
    if (m > 0.03) st.prop = { kind: 'bag', layer: 'mid', x: 526, y: 842, rot: -3,
      scale: 1.02, alpha: m, phase: t * 4 };
  } else if (id === 'stretch') {
    const m = lobbyInOut(t, 0.04, 0.24, 0.78, 0.96);
    restSwords(m);
    st.armRTarget = lobbyMixPt(st.armRTarget, [392, 118], m);
    st.armLTarget = lobbyMixPt(st.armLTarget, [82, 132], m);
    st.leftSleeve = m; st.rightSleeve = m;
    st.rootDy = -10 * m;
    pose.lean += (-7 + Math.sin(t * Math.PI * 2) * 6) * m;
    pose.head += -13 * m;
  } else if (id === 'hakama') {
    const m = lobbyInOut(t, 0.03, 0.18, 0.84, 0.97);
    restSwords(m);
    const tug = Math.sin(t * Math.PI * 6) * 18;
    st.armRTarget = lobbyMixPt(st.armRTarget, [366 + tug, 642], m);
    st.armLTarget = lobbyMixPt(st.armLTarget, [188 - tug, 650], m);
    st.leftSleeve = 0; st.rightSleeve = 0;
    st.legSpread = (0.025 + Math.abs(Math.sin(t * Math.PI * 6)) * 0.035) * m;
    st.rootDy = 8 * m; pose.head += 19 * m; pose.lean += 7 * m;
  } else if (id === 'suburi') {
    const m = lobbyInOut(t, 0.02, 0.12, 0.88, 0.98);
    const cycle = (t * 2) % 1;
    const swing = cycle < 0.42 ? -21 - easeOut(cycle / 0.42) * 109
      : cycle < 0.58 ? lerp(-130, 30, easeIn((cycle - 0.42) / 0.16))
      : lerp(30, -21, easeOut((cycle - 0.58) / 0.42));
    const grip = cycle < 0.42 ? lobbyMixPt([444, 518], [302, 356], easeOut(cycle / 0.42))
      : cycle < 0.58 ? lobbyMixPt([302, 356], [438, 528], easeIn((cycle - 0.42) / 0.16))
      : lobbyMixPt([438, 528], [444, 518], easeOut((cycle - 0.58) / 0.42));
    st.swordGrip = lobbyMixPt(st.swordGrip, grip, m);
    st.swordAngle = lerp(st.swordAngle, swing, m);
    st.shotoGrip = lobbyMixPt(st.shotoGrip, [252, 960], m);
    st.shotoAngle = lerp(st.shotoAngle, -76, m);
    const rad = st.swordAngle * Math.PI / 180;
    st.armRTarget = st.swordGrip.slice();
    st.armLTarget = nitou ? lobbyMixPt(st.armLTarget, [248, 690], m)
      : [st.swordGrip[0] - Math.cos(rad) * 104, st.swordGrip[1] - Math.sin(rad) * 104];
    st.leftSleeve = m; st.rightSleeve = m * 0.65;
    st.rootDx = Math.sin(cycle * Math.PI) * 24 * m;
    pose.lean += (cycle > 0.42 && cycle < 0.62 ? 10 : 2) * m;
  } else if (id === 'seiza') {
    const m = lobbyInOut(t, 0.04, 0.26, 0.82, 0.97);
    restSwords(m);
    st.rootDy = 188 * m; st.legSquash = 0.46 * m; st.legSpread = 0.13 * m;
    st.armRTarget = lobbyMixPt(st.armRTarget, [312, 800], m);
    st.armLTarget = lobbyMixPt(st.armLTarget, [214, 808], m);
    st.leftSleeve = 0; st.rightSleeve = 0;
    pose.lean += 4 * m; pose.head += (9 + Math.sin(t * Math.PI * 4) * 2) * m;
    st.prop = { kind: 'bottle', layer: 'mid', x: 492, y: 940, rot: 0, scale: 0.82, alpha: m };
  } else if (id === 'lookAround') {
    const m = lobbyInOut(t, 0.03, 0.18, 0.84, 0.97);
    st.swordGrip = lobbyMixPt(st.swordGrip, [366, 652], m);
    st.swordAngle = lerp(st.swordAngle, 7, m);
    st.shotoGrip = lobbyMixPt(st.shotoGrip, [252, 960], m);
    st.shotoAngle = lerp(st.shotoAngle, -76, m);
    st.armRTarget = st.swordGrip.slice();
    st.armLTarget = lobbyMixPt(st.armLTarget, [263, 639], m); // A25: tay trai tren chuoi
    st.leftSleeve = m;
    pose.head += Math.sin(t * Math.PI * 4) * 15 * m;
    st.rootDx = Math.sin(t * Math.PI * 2) * 10 * m;
  } else if (id === 'koteCheck') {
    const m = lobbyInOut(t, 0.03, 0.18, 0.84, 0.97);
    restSwords(m);
    const tug = Math.sin(t * Math.PI * 8) * 22;
    st.armRTarget = lobbyMixPt(st.armRTarget, [366, 438], m);
    st.armLTarget = lobbyMixPt(st.armLTarget, [326 + tug, 512], m);
    st.leftSleeve = m; st.rightSleeve = m * 0.8;
    pose.lean += 6 * m; pose.head += 16 * m;
    st.fx = 'sparkle'; st.fxAlpha = m * 0.45; st.fxX = 366; st.fxY = 438;
  } else if (id === 'bow') {
    const m = lobbyInOut(t, 0.05, 0.3, 0.72, 0.96);
    restSwords(m); restHands(m);
    pose.lean += 18 * m; pose.head += 14 * m; st.rootDy = 10 * m;
  } else if (id === 'shoulderRoll') {
    const m = lobbyInOut(t, 0.03, 0.18, 0.84, 0.97);
    restSwords(m); restHands(m);
    pose.lean += Math.sin(t * Math.PI * 4) * 7 * m;
    pose.head += Math.cos(t * Math.PI * 4) * 9 * m;
    st.rootDy = Math.abs(Math.sin(t * Math.PI * 4)) * 12 * m;
    st.armRTarget[1] += Math.sin(t * Math.PI * 4) * 24 * m;
    st.armLTarget[1] += Math.cos(t * Math.PI * 4) * 24 * m;
  }
  pose.lobby = st;
  return pose;
}

Renderer.prototype.resetLobbyIdle = function (delay) {
  this._lobbyIdle = { current: null, lastId: this._lobbyIdle ? this._lobbyIdle.lastId : null,
    nextAt: null, delay: delay === undefined ? 0.7 : delay, forced: null }; // A36: thay dong tac ngay
  this._lobbyIdleInterrupt = false;
  this.lobbyIdleState = { id: null, label: 'Đang chờ', progress: 0, nextIn: this._lobbyIdle.delay };
};
Renderer.prototype.setLobbyIdleAction = function (id, progress, freeze) {
  const action = LOBBY_IDLE_ACTIONS.find(a => a.id === id);
  if (!action) return false;
  if (!this._lobbyIdle) this.resetLobbyIdle(0);
  this._lobbyIdle.current = { action, start: null };
  this._lobbyIdle.forced = { progress: clamp(progress || 0, 0, 1), freeze: !!freeze };
  this._lobbyIdleInterrupt = false;
  return true;
};
Renderer.prototype._lobbyIdlePose = function (timeSec, style) {
  const now = timeSec || 0;
  if (!this._lobbyIdle) this.resetLobbyIdle(0.7); // A36
  const S = this._lobbyIdle;
  const gap = this._lobbyIdleLastT === null ? 0 : now - this._lobbyIdleLastT;
  if (this._lobbyIdleInterrupt || this._lobbyIdleStyle !== style || gap > 0.55 || gap < -0.01) {
    const lastId = S.lastId;
    this.resetLobbyIdle(0.7); // A36: quay lai sanh la chay gan nhu ngay
    this._lobbyIdle.lastId = lastId;
  }
  const state = this._lobbyIdle;
  this._lobbyIdleStyle = style;
  this._lobbyIdleLastT = now;
  if (state.nextAt === null && !state.current) state.nextAt = now + state.delay;
  if (state.current && state.current.start === null) {
    const p = state.forced ? state.forced.progress : 0;
    state.current.start = now - p * state.current.action.duration;
  }
  if (state.current && !(state.forced && state.forced.freeze) &&
      now - state.current.start >= state.current.action.duration) {
    state.lastId = state.current.action.id;
    state.current = null; state.forced = null;
    state.nextAt = now + 1.0 + Math.random() * 1.4; // A36: nghi ngan, khong dung do lau
  }
  if (!state.current && now >= state.nextAt) {
    const action = chooseLobbyIdleAction(state.lastId);
    state.current = { action, start: now };
    state.forced = null;
  }
  if (!state.current) {
    this.lobbyIdleState = { id: null, label: 'Đang chờ', progress: 0,
      nextIn: Math.max(0, state.nextAt - now) };
    return poseParams(style === 'nitou' ? 'nitou_idle' : 'idle', (now * 0.45) % 1);
  }
  const progress = state.forced && state.forced.freeze ? state.forced.progress
    : clamp((now - state.current.start) / state.current.action.duration, 0, 1);
  this.lobbyIdleState = { id: state.current.action.id, label: state.current.action.label,
    progress, nextIn: 0 };
  return lobbyIdlePoseAt(state.current.action.id, progress, style, now);
};


/* ---------- A36: DANG DUNG RIENG TUNG GIAO DIEN ----------
   Moi giao dien 1 dang khac han, co chuyen dong song, dung rig/pose
   san co (khong ve lai nhan vat):
   - changing (phong thay do): thu do soi guong — luan phien chinh
     hakama / kiem tra kote / xoay nguoi nhin quanh.
   - rank (Hang): tu tin — dung thang ha kiem zanshin, dinh ky vung
     thu suburi roi ket thuc the.
   - profile (Ho so): chudan chuan, tho nhe, kensen on dinh.
   - study (Hoc & Thi): seiza doc sach, lat trang dinh ky.
   - find (Tim tran): san sang seme — nghien truoc, kiem vuon, tien
     lui nhe nhu dang ep duong giua.
   Sanh (lobby) giu bo 14 dong tac cho ngau nhien A24. */
const SCENE_POSES = {
  lobby: { label: 'Phòng chờ — hoạt ảnh chờ ngẫu nhiên' },
  changing: { label: 'Thử đồ soi gương — chỉnh hakama, kiểm tra kote' },
  rank: { label: 'Tự tin — vung thử, kết thúc zanshin' },
  profile: { label: 'Chudan chuẩn' },
  study: { label: 'Seiza đọc sách' },
  find: { label: 'Sẵn sàng — seme ép đường giữa' }
};
function sceneBasePose(style, timeSec) {
  // lookAround o t=0 = the trung tinh day du truong lobby de ghi de.
  return lobbyIdlePoseAt('lookAround', 0, style, timeSec || 0);
}
function mixScenePose(a, b, m) {
  if (m <= 0) return a;
  if (m >= 1) return b;
  const pose = Object.assign({}, a);
  for (const k of ['sword', 'ext', 'lean', 'lunge', 'crouch', 'head', 'bob', 'shear']) {
    pose[k] = lerp(a[k] || 0, b[k] || 0, m);
  }
  const L = Object.assign({}, a.lobby);
  for (const k of Object.keys(b.lobby)) {
    const va = a.lobby[k], vb = b.lobby[k];
    if (typeof vb === 'number' && typeof va === 'number') L[k] = lerp(va, vb, m);
    else if (Array.isArray(vb) && Array.isArray(va)) L[k] = lobbyMixPt(va, vb, m);
    else L[k] = m > 0.5 ? vb : va;
  }
  pose.lobby = L;
  return pose;
}
function scenePoseAt(scene, timeSec, style) {
  const t = timeSec || 0;
  const nitou = style === 'nitou';
  if (scene === 'changing') {
    const acts = ['hakama', 'koteCheck', 'lookAround'];
    const period = 3.6;
    const idx = Math.floor(t / period) % acts.length;
    const pose = lobbyIdlePoseAt(acts[idx], (t % period) / period, style, t);
    pose.sceneLabel = SCENE_POSES.changing.label;
    return pose;
  }
  if (scene === 'rank') {
    const pose = sceneBasePose(style, t);
    const L = pose.lobby;
    const breath = Math.sin(t * 2.1);
    pose.lean = 3; pose.head = -2 + breath * 1.2; pose.bob = breath * 2.4;
    L.swordGrip = [448, 548 + breath * 4];
    L.swordAngle = 16 + breath * 2; // kiem ha cheo xuong truoc, tu tin
    L.armRTarget = L.swordGrip.slice();
    L.armLTarget = [348, 519 + breath * 4];
    L.shotoGrip = [252, 960]; L.shotoAngle = -76;
    L.fx = 'sparkle'; L.fxAlpha = 0.35 + 0.3 * Math.max(0, Math.sin(t * 1.4));
    L.fxX = 575; L.fxY = 475; L.fxPhase = (t * 0.7) % 1;
    const c = (t % 6.4) / 6.4;
    const m = lobbySeg(c, 0.58, 0.64) * (1 - lobbySeg(c, 0.92, 0.98));
    let out = pose;
    if (m > 0) {
      const swing = lobbyIdlePoseAt('suburi', clamp((c - 0.60) / 0.34, 0, 1), style, t);
      out = mixScenePose(pose, swing, m);
    }
    out.sceneLabel = SCENE_POSES.rank.label;
    return out;
  }
  if (scene === 'profile') {
    const pose = sceneBasePose(style, t);
    const L = pose.lobby;
    const breath = Math.sin(t * 2.83); // tho ~2,2s/vong nhu clip idle
    pose.lean = 2.7; pose.head = breath * 0.8; pose.bob = breath * 3;
    L.swordGrip = nitou ? [387, 493 + breath * 3] : [444, 518 + breath * 3];
    L.swordAngle = -21 + breath * 1.1; // chudan chuan, kensen on dinh
    L.armRTarget = L.swordGrip.slice();
    L.armLTarget = nitou ? [188, 522] : [340, 558 + breath * 3];
    pose.sceneLabel = SCENE_POSES.profile.label;
    return pose;
  }
  if (scene === 'study') {
    const pose = lobbyIdlePoseAt('seiza', 0.55, style, t);
    const L = pose.lobby;
    const read = Math.sin(t * 0.9);
    pose.head += 9 + read * 2.2; pose.lean += 3;
    L.armLTarget = [288, 806];
    // Tay phai giu mep sach, dinh ky nang len lat trang.
    const turnC = (t % 5.2) / 5.2;
    const turn = turnC > 0.78 ? (turnC - 0.78) / 0.22 : 0;
    const lift = Math.sin(turn * Math.PI);
    L.armRTarget = [452 - turn * 120, 796 - lift * 74];
    L.rightSleeve = Math.max(L.rightSleeve || 0, 0.55);
    L.leftSleeve = Math.max(L.leftSleeve || 0, 0.55);
    L.prop = { kind: 'book', layer: 'front', x: 372, y: 786, rot: -4,
      scale: 1.02, alpha: 1, phase: turn };
    pose.sceneLabel = SCENE_POSES.study.label;
    return pose;
  }
  if (scene === 'find') {
    const pose = sceneBasePose(style, t);
    const L = pose.lobby;
    const press = Math.sin(t * 1.9); // tien lui ep duong giua
    const circle = Math.sin(t * 3.1);
    pose.lean = 12 + press * 2; pose.head = -1; pose.bob = Math.abs(Math.sin(t * 3.8)) * 3.2;
    pose.shear = 46 + press * 22; // chan truoc ep tien, khac han chudan dung yen
    L.rootDx = press * 26;
    L.swordGrip = nitou ? [436 + press * 16, 474 + circle * 5] : [482 + press * 18, 484 + circle * 6];
    L.swordAngle = -30 + circle * 2.6; // kensen cao vuon ve hong doi thu
    L.armRTarget = L.swordGrip.slice();
    L.armLTarget = nitou ? [196, 516] : [386 + press * 18, 534 + circle * 6];
    pose.sceneLabel = SCENE_POSES.find.label;
    return pose;
  }
  const pose = sceneBasePose(style, t);
  pose.sceneLabel = (SCENE_POSES[scene] || SCENE_POSES.lobby).label;
  return pose;
}

/* A17: SẢNH KHOE TRANG BỊ — nhân vật P1 dùng rig ngang đã tô đúng
   từng bộ phận/phụ kiện/kiếm, đứng trên bục trong võ đường mắt ngang.
   Chuyển động chờ nhẹ từ clip idle/nitou_idle (thở + kiếm nhấp nhẹ),
   không đổi rig trận đấu. */
/* A29: lop mau/anh sang chung tren toan canh de nhan vat anime chi tiet
   va boi canh hinh hoc cung mot the gioi; khong doi hinh hoc/layout. */
Renderer.prototype._sceneGrade = function (W, H) {
  const ctx = this.ctx;
  if (!ctx || !ctx.createLinearGradient || !ctx.createRadialGradient) return;
  ctx.save();
  const warm = ctx.createLinearGradient(0, 0, 0, H);
  if (!warm || !warm.addColorStop) { ctx.restore(); return; }
  warm.addColorStop(0, 'rgba(255,226,170,0.055)');
  warm.addColorStop(0.55, 'rgba(255,214,150,0.018)');
  warm.addColorStop(1, 'rgba(54,30,14,0.075)');
  ctx.fillStyle = warm; ctx.fillRect(0, 0, W, H);
  const vig = ctx.createRadialGradient(W / 2, H * 0.46, H * 0.34, W / 2, H * 0.52, H * 0.98);
  vig.addColorStop(0, 'rgba(24,13,6,0)');
  vig.addColorStop(1, 'rgba(24,13,6,0.20)');
  ctx.fillStyle = vig; ctx.fillRect(0, 0, W, H);
  ctx.restore();
};

Renderer.prototype.drawLobby = function (timeSec, style, scene) {
  const ctx = this.ctx;
  if (!ctx) return;
  const W = this.canvas.width, H = this.canvas.height;
  ctx.clearRect(0, 0, W, H);
  this._drawBackdrop(W, H, scene === 'changing' ? 'changing' : 'lobby');

  const u = H / 540;
  const portrait = W < H;
  const cx = portrait ? W * 0.43 : (this.compact ? W * 0.47 : W / 2 - H * 0.07);
  const feetY = H * (portrait ? 0.665 : (this.compact ? 0.945 : 0.915));
  const h = portrait ? Math.min(H * 0.355, W * 0.92) : H * (this.compact ? 0.56 : 0.68);

  // Ánh sáng trưng bày + bục gỗ thấp: tôn nhân vật/đồ, vẫn thấy võ đường.
  const glow = ctx.createRadialGradient(cx, H * 0.48, 20 * u, cx, H * 0.48, H * 0.62);
  glow.addColorStop(0, 'rgba(255,236,190,0.34)');
  glow.addColorStop(0.55, 'rgba(255,236,190,0.12)');
  glow.addColorStop(1, 'rgba(255,236,190,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.fillStyle = 'rgba(43,28,16,0.72)';
  ctx.strokeStyle = 'rgba(212,160,23,0.78)';
  ctx.lineWidth = 2 * u;
  ctx.beginPath();
  ctx.ellipse(cx, feetY + 8 * u, h * 0.47, h * 0.06, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,236,190,0.16)';
  ctx.beginPath();
  ctx.ellipse(cx, feetY + 4 * u, h * 0.41, h * 0.042, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  this._drawContactShadow(cx, feetY, h);
  // A36: sanh = bo 14 dong tac cho; giao dien khac = dang rieng cua no.
  const pose = (!scene || scene === 'lobby')
    ? this._lobbyIdlePose(timeSec || 0, style)
    : scenePoseAt(scene, timeSec || 0, style);
  ctx.save();
  ctx.translate(cx, feetY);
  const scale = h / PART_H;
  ctx.scale(scale, scale);
  ctx.translate(-PART_W / 2, -FEET_Y);
  this.drawFigure('p1', pose);
  ctx.restore();
  this._sceneGrade(W, H);
};

/* A36: khung nhan vat trong panel (Hang/Ho so/Hoc & Thi/Tim tran/
   phong thay do tren phone) — ve rieng nhan vat tren nen trong suot,
   vua ca luoi kiem trong khung. Dung chung art da to mau voi renderer
   chinh qua fork() nen doi do la thay ngay tren dang nay. */
Renderer.prototype.fork = function (canvas) {
  const r = new Renderer(canvas);
  r.parts = this.parts; r.ots = this.ots; r.shinai = this.shinai;
  r.bg = this.bg; r.lobbyArt = this.lobbyArt;
  r.loadoutColors = this.loadoutColors; r.loaded = this.loaded;
  return r;
};
Renderer.prototype.drawSceneFigure = function (timeSec, style, scene) {
  const ctx = this.ctx;
  if (!ctx) return;
  const W = this.canvas.width, H = this.canvas.height;
  ctx.clearRect(0, 0, W, H);
  const glow = ctx.createRadialGradient(W * 0.46, H * 0.52, 8, W * 0.46, H * 0.52, H * 0.62);
  glow.addColorStop(0, 'rgba(255,236,190,0.30)');
  glow.addColorStop(1, 'rgba(255,236,190,0)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, W, H);
  const mul = scene === 'study' ? 1.52 : scene === 'changing' ? 1.2 : 1.1;
  const scale = Math.min((W - 12) / 985, (H - 14) / 1130) * mul;
  const feetY = H - 12;
  const cx = scene === 'study' ? W * 0.44 - 50 * scale : 5 + 195 * scale;
  ctx.save();
  ctx.fillStyle = 'rgba(43,28,16,0.55)';
  ctx.beginPath();
  ctx.ellipse(cx + 60 * scale, feetY + 4, 235 * scale, 26 * scale, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  const pose = scenePoseAt(scene, timeSec || 0, style);
  ctx.save();
  ctx.translate(cx, feetY);
  ctx.scale(scale, scale);
  ctx.translate(-PART_W / 2, -FEET_Y);
  this.drawFigure('p1', pose);
  ctx.restore();
};

Renderer.prototype.draw = function (view, match, fx) {
  const ctx = this.ctx;
  const W = this.canvas.width, H = this.canvas.height;
  if (!ctx) return;
  fx = fx || {};
  const u = H / 540;
  const lift = (this.lift || 0) * u;
  const L = this.layout(view, match, fx.strafe || 0);
  ctx.clearRect(0, 0, W, H);
  this._drawBackdrop(W, H, view);

  if (view === 'side') {
    // Rig cutout đầy đủ — dùng cho replay ippon + menu
    for (const [key, f, facing] of [['p1', match.p1, 1], ['p2', match.p2, -1]]) {
      const pos = L[key];
      const c = clipFor(f, match.timeSec, match.dist());
      const pose = poseParams(c.clip, c.k);
      // A31: mất đường giữa thì kiếm lệch thấy rõ (trừ lúc đang ra đòn)
      if (f.kensenOff > 0.03 && f.state !== 'windup' && f.state !== 'strike') {
        pose.sword += f.kensenOff * (f.kensenOffDir || 1) * 0.35 * D;
      }
      // Nitou: shoto luôn hiện — clip chung (recover/seme/...) không có
      // sẵn cờ nitou thì bù góc thủ (-0.5 rad).
      if (f.style === 'nitou' && !pose.nitou) { pose.nitou = 1; pose.shoto = -0.2 * D; }
      this._drawContactShadow(pos.x, pos.y, pos.h);
      ctx.save();
      ctx.translate(pos.x, pos.y);
      const s = pos.h / PART_H;
      ctx.scale(facing * s, s);
      ctx.translate(-PART_W / 2, -FEET_Y);
      this.drawFigure(key, pose);
      ctx.restore();
      if (f.hitFlash > 0) {
        ctx.fillStyle = 'rgba(255,255,220,' + (f.hitFlash * 1.2) + ')';
        ctx.beginPath(); ctx.arc(pos.x, pos.y - pos.h * 0.55, pos.h * 0.22, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else if (view === 'pov') {
    const p2 = match.p2;
    const img = (p2.state === 'windup' || p2.state === 'strike')
      ? (this.ots.frontWu || this.ots.front)
      : (p2.kamae === 'jodan' ? (this.ots.frontJodan || this.ots.front) : this.ots.front);
    // A10b: bóng tiếp xúc dưới chân đối thủ như OTS (chân chạm sàn,
    // không lơ lửng); cự ly gần chân/bóng chui khỏi khung là đúng
    // phối cảnh, vẽ ngoài khung không lỗi.
    this._drawContactShadow(L.p2.x, L.p2.y, L.p2.h);
    if (img) {
      const w = L.p2.h * imgAspect(img);
      ctx.drawImage(img, L.p2.x - w / 2, L.p2.y - L.p2.h, w, L.p2.h);
    }
    const hands = this._povHandsRect(W, H, lift);
    if (this.ots.povHands) {
      // A10 (quy tắc FPS — report game-ui 2026-12-08 §5.2): tay + kiếm
      // chiếm góc dưới-phải desktop / giữa-dưới phone, thấp và nhỏ,
      // tâm ngắm giữa thoáng.
      ctx.drawImage(this.ots.povHands, hands.x, hands.y, hands.w, hands.h);
    }
    // Nitou POV: tay trái cầm shoto — grip sát găng tay trái của ảnh
    // povHands, tính từ khung tay (tỉ lệ 0.311/0.62 đo từ vị trí desktop
    // cũ 0.67W/0.84H) nên tay dời đi đâu shoto theo đó. Dài 0.267×rộng
    // khung tay (desktop 0.45W → 0.12W như cũ, lưỡi chĩa dọc hướng
    // nhìn nên bị foreshorten mạnh).
    if (p2.state === 'strike' && p2.strike) this.drawSlash(L.p2.x, L.p2.y - L.p2.h * 0.62, L.p2.h, p2.strike.type, p2.stateT / Math.max(0.01, p2.stateDur), true);
    if (match.p1.style === 'nitou') this._drawShotoOverlay(hands.x + hands.w * 0.51, hands.y + hands.h * 0.86, -128, hands.w * 0.46, 'p1', 'glove'); // A28: gang trai (duoi) cam shoto cheo len-trai, daito tay phai (tren) — thay ro 2 kiem
  } else {
    // OTS — pose-swap ảnh back/front
    const p1 = match.p1, p2 = match.p2;
    let w2 = 0;
    const img2 = (p2.state === 'windup' || p2.state === 'strike')
      ? (this.ots.frontWu || this.ots.front)
      : (p2.kamae === 'jodan' ? (this.ots.frontJodan || this.ots.front) : this.ots.front);
    this._drawContactShadow(L.p2.x, L.p2.y, L.p2.h);
    if (img2) {
      w2 = L.p2.h * imgAspect(img2);
      if (p2.style === 'nitou') this._drawShotoOverlay(L.p2.x + w2 * 0.34, L.p2.y - L.p2.h * 0.44, -42, L.p2.h * 0.34, 'p2', false, 'arm');
      ctx.drawImage(img2, L.p2.x - w2 / 2, L.p2.y - L.p2.h, w2, L.p2.h);
    }
    let w1 = 0;
    const img1 = (p1.state === 'windup' || p1.state === 'strike')
      ? (this.ots.backWindup || this.ots.back)
      : (p1.kamae === 'jodan' ? (this.ots.backJodan || this.ots.back) : this.ots.back);
    this._drawContactShadow(L.p1.x, L.p1.y, L.p1.h);
    if (img1) {
      w1 = L.p1.h * imgAspect(img1);
      if (p1.style === 'nitou') this._drawShotoOverlay(L.p1.x - w1 * 0.34, L.p1.y - L.p1.h * 0.44, -118, L.p1.h * 0.34, 'p1', true, 'arm');
      ctx.drawImage(img1, L.p1.x - w1 / 2, L.p1.y - L.p1.h, w1, L.p1.h);
    }
    // Nitou: ảnh tĩnh chỉ có 1 kiếm — vẽ thêm shoto ở tay trái
    // (tay trái của cả 2 đều ở phía phải màn hình).
    if (p2.style === 'nitou' && w2) this._drawShotoOverlay(L.p2.x + w2 * 0.34, L.p2.y - L.p2.h * 0.44, -42, L.p2.h * 0.34, 'p2', false, 'sword'); // A28: tay trai P2 (phai man hinh) cam shoto, mui cheo len-phai
    if (p1.style === 'nitou' && w1) this._drawShotoOverlay(L.p1.x - w1 * 0.34, L.p1.y - L.p1.h * 0.44, -118, L.p1.h * 0.34, 'p1', true, 'sword'); // A28: tay trai P1 (trai man hinh) cam shoto, mui cheo len-trai canh dau
    // Speed lines khi lao (P1 fumikomi / strike)
    if (fx.speedLines || p1.state === 'strike' || p1.dashT > 0) this.drawSpeedLines(0.7);
    if (p2.state === 'strike') this.drawSpeedLines(0.4);
    if (p1.state === 'strike' && p1.strike) this.drawSlash(L.p1.x + L.p1.h * 0.10, L.p1.y - L.p1.h * 0.62, L.p1.h, p1.strike.type, p1.stateT / Math.max(0.01, p1.stateDur), false);
    if (p2.state === 'strike' && p2.strike) this.drawSlash(L.p2.x - L.p2.h * 0.10, L.p2.y - L.p2.h * 0.62, L.p2.h, p2.strike.type, p2.stateT / Math.max(0.01, p2.stateDur), true);
  }

  // Sao đỏ khi block (từ fx.blockAt {x,y} — tọa độ màn hình)
  if (fx.blockAt) this.drawBlockStar(fx.blockAt.x, fx.blockAt.y);
  // Chữ to giữa màn hình (fx.bigText {text, sub, color})
  if (fx.bigText) this.drawBigText(fx.bigText.text, fx.bigText.sub, fx.bigText.color);
  // Replay label (A8: nâng theo lift để không bị cụm nút cảm ứng che)
  if (fx.replayLabel) {
    ctx.textAlign = 'center';
    ctx.font = 'bold ' + Math.round(22 * u) + 'px sans-serif';
    ctx.lineWidth = 5 * u; ctx.strokeStyle = 'rgba(0,0,0,0.85)';
    ctx.strokeText(fx.replayLabel, W / 2, H - 18 * u - lift);
    ctx.fillStyle = '#a67c00';
    ctx.fillText(fx.replayLabel, W / 2, H - 18 * u - lift);
  }
  this._sceneGrade(W, H);
  this.drawFloaters(match, L, view);
  this.drawParticles(match, L, view);
};

/* Map 1 điểm match-x sang màn hình (cho floater/particles). */
Renderer.prototype.anchorFor = function (match, mx, L, view) {
  const d1 = Math.abs(mx - match.p1.x), d2 = Math.abs(mx - match.p2.x);
  const pos = d1 <= d2 ? L.p1 : L.p2;
  const side = d1 <= d2 ? 'p1' : 'p2';
  if (view === 'side') return { x: pos.x, y: pos.y - pos.h * 0.62, side };
  if (view === 'pov') return { x: pos.x, y: this.canvas.height * 0.3, side };
  return { x: pos.x + (side === 'p1' ? -pos.h * 0.58 : pos.h * 0.58), y: pos.y - pos.h * 1.10, side }; // A16: chữ nổi trên đầu + lệch bên, không đè mặt
};

Renderer.prototype.drawFloaters = function (match, L, view) {
  const ctx = this.ctx;
  const u = this.canvas.height / 540;
  ctx.textAlign = 'center';
  match.floaters.forEach(f => {
    const a = this.anchorFor(match, f.x, L, view);
    ctx.globalAlpha = clamp(f.life / f.maxLife, 0, 1);
    ctx.font = 'bold ' + Math.round(f.size * u) + 'px sans-serif';
    ctx.lineWidth = 4 * u; ctx.strokeStyle = 'rgba(0,0,0,0.8)';
    ctx.strokeText(f.text, a.x, a.y - (1.1 - f.life) * 30 * u);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, a.x, a.y - (1.1 - f.life) * 30 * u);
  });
  ctx.globalAlpha = 1;
};

Renderer.prototype.drawParticles = function (match, L, view) {
  const ctx = this.ctx;
  const u = this.canvas.height / 540;
  match.particles.forEach(p => {
    const a = this.anchorFor(match, p.x, L, view);
    const size = p.size * u;
    ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
    ctx.fillStyle = p.color;
    ctx.fillRect(a.x + (p.x - (a.side === 'p1' ? match.p1.x : match.p2.x)) * 0.3 * u - size / 2,
      a.y + p.y * 0.1 * u - size / 2, size, size);
  });
  ctx.globalAlpha = 1;
};

/* A16: vệt chém (slash arc) — đòn OTS Men/Kote/Tsuki trước đây pose
   tĩnh giống hệt nhau, kiếm stub không thấy; vệt cung theo mục tiêu
   (men cao/kote giữa/do ngang/tsuki thẳng) để đọc được đòn nào. */
Renderer.prototype.drawSlash = function (x, y, h, type, k, flip) {
  const ctx = this.ctx;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -1 : 1, 1);
  ctx.globalAlpha = 0.85 * Math.sin(Math.min(1, Math.max(0, k)) * Math.PI);
  ctx.strokeStyle = '#fffdf6';
  ctx.lineCap = 'round';
  const R = h * 0.52;
  ctx.lineWidth = Math.max(3, h * 0.035);
  ctx.beginPath();
  if (type === 'tsuki') { ctx.moveTo(-R * 0.2, 0); ctx.lineTo(R * 0.95, -h * 0.05); }
  else if (type === 'do') { ctx.arc(0, h * 0.12, R, -0.25, 1.15); }
  else if (type === 'kote') { ctx.arc(0, -h * 0.08, R * 0.82, -1.25, 0.35); }
  else { ctx.arc(0, -h * 0.22, R, -1.65, -0.15); } // men
  ctx.stroke();
  ctx.restore();
};

Renderer.prototype.drawSpeedLines = function (alpha) {
  const ctx = this.ctx;
  const W = this.canvas.width, H = this.canvas.height;
  const u = H / 540;
  ctx.save();
  ctx.globalAlpha = alpha || 0.6;
  ctx.strokeStyle = 'rgba(255,253,246,0.85)';
  ctx.lineWidth = 3 * u;
  for (let i = 0; i < 7; i++) {
    const y = H * (0.15 + i * 0.11);
    const len = (60 + ((i * 37) % 90)) * u;
    ctx.beginPath(); ctx.moveTo(14 * u, y); ctx.lineTo(14 * u + len, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(W - 14 * u, y + 8 * u); ctx.lineTo(W - 14 * u - len, y + 8 * u); ctx.stroke();
  }
  ctx.restore();
};

Renderer.prototype.drawBlockStar = function (x, y) {
  const ctx = this.ctx;
  const u = this.canvas.height / 540;
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#c0392b';
  ctx.strokeStyle = '#a67c00'; ctx.lineWidth = 2 * u;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 + 0.3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 14 * u, Math.sin(a) * 14 * u);
    ctx.lineTo(Math.cos(a + 0.35) * 34 * u, Math.sin(a + 0.35) * 34 * u);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#fffdf6';
  ctx.beginPath(); ctx.arc(0, 0, 7 * u, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
};

Renderer.prototype.drawBigText = function (text, sub, color) {
  const ctx = this.ctx;
  const W = this.canvas.width, H = this.canvas.height;
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = '900 ' + Math.round(H * 0.11) + 'px sans-serif';
  ctx.lineWidth = Math.max(4, H * 0.015); ctx.strokeStyle = 'rgba(0,0,0,0.85)';
  ctx.strokeText(text, W / 2, H * 0.42);
  ctx.fillStyle = color || '#fffdf6';
  ctx.fillText(text, W / 2, H * 0.42);
  if (sub) {
    ctx.font = 'bold ' + Math.round(H * 0.05) + 'px sans-serif';
    ctx.lineWidth = Math.max(3, H * 0.009);
    ctx.strokeText(sub, W / 2, H * 0.42 + H * 0.07);
    ctx.fillStyle = '#a67c00';
    ctx.fillText(sub, W / 2, H * 0.42 + H * 0.07);
  }
  ctx.restore();
};

return {
  poseParams, clipFor, CLIPS, Renderer,
  LOBBY_IDLE_ACTIONS, chooseLobbyIdleAction, lobbyIdlePoseAt,
  SCENE_POSES, scenePoseAt,
  CFG, SHINAI, PART_W, PART_H,
  tint: {
    hexToHsl, hexToRgb, rgbToHsl, rgbToHsv, hslToRgb, classifyPixel, remapColor, tintBase,
    tintImageData, paintZekkenText, pointInPoly, ZEKKEN_POLY, TARE_POLY, TINT_BASE,
    patternAt, underwearKeep
  }
};
});
