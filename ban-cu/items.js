'use strict';
/* KENDO FIGHT v2 — items.js
   Dữ liệu đồ đạc (§9 + §10). Trang phục + phụ kiện CHỈ trang trí,
   KHÔNG chỉ số. NGOẠI LỆ DUY NHẤT: 5 LOẠI KIẾM CÓ CHỈ SỐ
   (tốc độ = hệ số thời gian vung/hồi chiêu; chính xác = hệ số
   cửa sổ PERFECT). Không tiền tệ trong game — tầng free mở khóa
   bằng hạng + danh hiệu/huy hiệu; tầng trả phí mua qua Xsolla
   Web Shop, quyền sở hữu xác minh server-side (§12 — làm ở
   A7 + online, không code shop trong vòng này). Màn Tủ đồ UI làm
   ở A7; ở A4 chỉ cần dữ liệu + getEquippedSword() để match.js dùng. */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.KFItems = factory();
})(typeof self !== 'undefined' ? self : this, function () {

const LOADOUT_KEY = 'kf-loadout';

// rankIdx theo thang points.js (0 = 9 Kyu … 11 = 3 Dan)
const SWORDS = [
  { id: 'bamboo', name: 'Tre thường', kanji: '真竹', weight: '~470 g', length: '120 cm (cỡ 39)',
    speed: 5, accuracy: 5, timeMult: 1.00, perfectMult: 1.00, bamboo: '#e8c88f',
    desc: 'Madake chuẩn — cân bằng, làm chuẩn so sánh.', unlock: { type: 'default' } },
  { id: 'carbon', name: 'Sợi carbon', kanji: 'カーボン', weight: '~400 g', length: '120 cm (cỡ 39)',
    speed: 8, accuracy: 4, timeMult: 0.85, perfectMult: 0.80, bamboo: '#e8e6df',
    desc: 'Nhanh nhất (0,85× thời gian) nhưng khó căn nhất (0,80× cửa sổ).', unlock: { type: 'rank', rankIdx: 4 } },
  { id: 'dobari', name: 'Dobari', kanji: '胴張り', weight: '~510 g', length: '120 cm (cỡ 39)',
    speed: 4, accuracy: 8, timeMult: 1.15, perfectMult: 1.30, bamboo: '#d9b878',
    desc: 'Chuôi dày, cân bằng dồn về tsuka — chậm nhất (1,15×) nhưng chính xác nhất (1,30×).', unlock: { type: 'rank', rankIdx: 6 } },
  { id: 'koto', name: 'Koto', kanji: '古刀', weight: '~500 g', length: '120 cm (cỡ 39)',
    speed: 4, accuracy: 6, timeMult: 1.10, perfectMult: 1.15, bamboo: '#8a4a30',
    desc: 'Đầu nặng (1,10× thời gian / 1,15× cửa sổ).', unlock: { type: 'rank', rankIdx: 5 } },
  { id: 'smoked', name: 'Tre hun khói', kanji: '燻竹', weight: '~480 g', length: '120 cm (cỡ 39)',
    speed: 6, accuracy: 6, timeMult: 0.95, perfectMult: 1.10, bamboo: '#5a3a28',
    desc: 'Nhanh hơn chuẩn một chút, dễ căn hơn chuẩn một chút.', unlock: { type: 'badge', badge: 'sword1' } }
];
// Nitou: shoto cố định (nhẹ ~290 g).
const SHOTO = { id: 'shoto', name: 'Shoto', weight: '~290 g', length: '≤62 cm',
  speed: 7, accuracy: 7, timeMult: 0.85, perfectMult: 0.85 };

/* Danh mục trang phục = ITEM THẬT từng món (không phải đổi màu):
   mỗi món có design riêng { pattern, base, accent, accent2 } +
   material/desc mô tả kiểu dáng/chất liệu. Renderer vẽ họa tiết
   thật theo pattern (sashiko/seigaiha/sọc/caro/hoa/mây/vân gỗ/
   viền...) lên vùng trang phục. Danh mục dùng chung web+Flutter:
   id + bậc mở khóa giữ nguyên theo vị trí cũ (loadout cũ + quyền
   món trả phí không mất); áo/quần phối tự do độc lập.
   Thêm lựa chọn Không mặc áo/quần: nhân vật mặc đồ lót trong kín
   đáo (áo lót trắng ôm + quần lót dài kiểu đồ tập), giáp bogu
   (men/kote/do/tare) mặc ngoài như thường. */
const CLOTHING = {
  keikogi: [
    { id: 'keikogi-none', name: 'Không mặc áo', color: '#f5f1e6',
      design: { pattern: 'underwear-top', base: '#f5f1e6', accent: '#2b3a8f', accent2: '#c9c2b2' },
      material: 'Áo lót trắng ôm, cổ tròn viền chàm',
      desc: 'Tháo keikogi — chỉ mặc áo lót trong, giáp mặc ngoài.',
      unlock: { type: 'default' } },
    { id: 'keikogi-navy', name: 'Áo chàm sashiko', color: '#2b3a8f',
      design: { pattern: 'sashiko', base: '#2b3a8f', accent: '#f2ede4', accent2: '#16204f' },
      material: 'Vải chàm dệt sashiko dày',
      desc: 'Hàng chỉ sashiko trắng chạy ngang thân và tay áo.',
      unlock: { type: 'default' } },
    { id: 'keikogi-white', name: 'Áo trắng viền chàm', color: '#f2ede4',
      design: { pattern: 'trim', base: '#f2ede4', accent: '#232c66', accent2: '#d8d0bc' },
      material: 'Vải trắng mịn, viền chàm đậm',
      desc: 'Viền cổ và gấu tay áo chàm đậm trên nền trắng.',
      unlock: { type: 'default' } },
    { id: 'keikogi-black', name: 'Áo đen sóng biển', color: '#1c1c22',
      design: { pattern: 'seigaiha', base: '#1c1c22', accent: '#8fc3e8', accent2: '#3a5a78' },
      material: 'Vải đen in sóng seigaiha',
      desc: 'Hoa văn sóng biển xanh nhạt phủ thân và tay áo.',
      unlock: { type: 'rank', rankIdx: 2 } },
    { id: 'keikogi-grey', name: 'Áo xám kẻ sọc', color: '#6a6a72',
      design: { pattern: 'stripes', base: '#6a6a72', accent: '#2e2e36', accent2: '#b9b9c2' },
      material: 'Vải xám kẻ sọc dọc mảnh',
      desc: 'Sọc dọc đậm xen sọc sáng chạy suốt thân áo.',
      unlock: { type: 'rank', rankIdx: 4 } },
    { id: 'keikogi-red', name: 'Áo đỏ hoa anh đào', color: '#a93226',
      design: { pattern: 'sakura', base: '#a93226', accent: '#ffd7e0', accent2: '#f0c040' },
      material: 'Vải đỏ son thêu hoa anh đào',
      desc: 'Hoa anh đào hồng rải khắp thân và tay áo.',
      unlock: { type: 'paid' } }
  ],
  hakama: [
    { id: 'hakama-none', name: 'Không mặc quần', color: '#e8e4da',
      design: { pattern: 'underwear-bottom', base: '#e8e4da', accent: '#2b3a8f', accent2: '#b9b2a2' },
      material: 'Quần lót dài kín đáo, gấu viền chàm',
      desc: 'Tháo hakama — chỉ mặc quần lót dài, giáp mặc ngoài.',
      unlock: { type: 'default' } },
    { id: 'hakama-navy', name: 'Quần chàm nếp truyền thống', color: '#232c66',
      design: { pattern: 'pleats', base: '#232c66', accent: '#0d1338', accent2: '#5a6ab0' },
      material: 'Vải chàm xếp nếp cổ điển',
      desc: 'Nếp dọc sâu đậm, mép nếp bắt sáng rõ từng đường.',
      unlock: { type: 'default' } },
    { id: 'hakama-black', name: 'Quần đen ống rộng', color: '#171722',
      design: { pattern: 'pleats-hem', base: '#171722', accent: '#c8b280', accent2: '#000000' },
      material: 'Vải đen ống rộng, nếp sâu',
      desc: 'Nếp sâu đậm và gấu quần viền chỉ vàng nhạt.',
      unlock: { type: 'default' } },
    { id: 'hakama-white', name: 'Quần trắng viền chàm', color: '#f2ede4',
      design: { pattern: 'trim-hem', base: '#f2ede4', accent: '#232c66', accent2: '#d8d0bc' },
      material: 'Vải trắng, gấu viền chàm',
      desc: 'Nền trắng sạch, gấu quần viền chàm đậm hai đường.',
      unlock: { type: 'rank', rankIdx: 3 } },
    { id: 'hakama-grey', name: 'Quần xám caro', color: '#5a5a62',
      design: { pattern: 'check', base: '#5a5a62', accent: '#26262e', accent2: '#a8a8b2' },
      material: 'Vải xám kẻ caro',
      desc: 'Kẻ caro đậm nhạt đan ô khắp ống quần.',
      unlock: { type: 'rank', rankIdx: 5 } },
    { id: 'hakama-red', name: 'Quần đỏ mây thêu', color: '#a93226',
      design: { pattern: 'cloud', base: '#a93226', accent: '#ffd9a0', accent2: '#7e1f16' },
      material: 'Vải đỏ thêu mây vàng',
      desc: 'Họa tiết mây xoắn thêu chỉ vàng rải ống quần.',
      unlock: { type: 'paid' } }
  ],
  men: [
    { id: 'men-navy', name: 'Men chàm lưới thép', color: '#2b3a8f',
      design: { pattern: 'men-mesh', base: '#2b3a8f', accent: '#b9cdf2', accent2: '#16204f' },
      material: 'Men-dare chàm, lưới thép mengane',
      desc: 'Chỉ khâu ngang trên men-dare chàm, lưới thép sáng.',
      unlock: { type: 'default' } },
    { id: 'men-black', name: 'Men đen viền đỏ', color: '#16161d',
      design: { pattern: 'trim-edge', base: '#16161d', accent: '#c22', accent2: '#5a0f0f' },
      material: 'Men-dare đen viền đỏ',
      desc: 'Viền đỏ quanh mép men-dare đen.',
      unlock: { type: 'rank', rankIdx: 2 } },
    { id: 'men-white', name: 'Men trắng hoa văn chàm', color: '#e8e2d2',
      design: { pattern: 'men-pattern', base: '#e8e2d2', accent: '#2b3a8f', accent2: '#8fa3d8' },
      material: 'Men-dare trắng in sóng chàm',
      desc: 'Hoa văn sóng chàm nhỏ phủ men-dare trắng.',
      unlock: { type: 'rank', rankIdx: 4 } },
    { id: 'men-red', name: 'Men đỏ thêu vàng', color: '#a93226',
      design: { pattern: 'embroidery', base: '#a93226', accent: '#f0c040', accent2: '#7e1f16' },
      material: 'Men-dare đỏ thêu chỉ vàng',
      desc: 'Thêu trám vàng chéo khắp men-dare đỏ son.',
      unlock: { type: 'paid' } }
  ],
  menHimo: [
    { id: 'himo-navy', name: 'Men-himo chàm', color: '#2b3a8f', unlock: { type: 'default' } },
    { id: 'himo-white', name: 'Men-himo trắng', color: '#f2ede4', unlock: { type: 'default' } },
    { id: 'himo-red', name: 'Men-himo đỏ', color: '#c22', unlock: { type: 'rank', rankIdx: 3 } },
    { id: 'himo-gold', name: 'Men-himo vàng đồng', color: '#b08d3e', unlock: { type: 'paid' } }
  ],
  kote: [
    { id: 'kote-white', name: 'Kote trắng', color: '#f2ede4',
      design: { pattern: 'stitched', base: '#f2ede4', accent: '#a08b62', accent2: '#d8d0bc' },
      material: 'Da/vải trắng khâu chỉ nâu',
      desc: 'Đường chỉ khâu chéo nâu trên nền trắng.',
      unlock: { type: 'default' } },
    { id: 'kote-navy', name: 'Kote chàm thêu chỉ trắng', color: '#2b3a8f',
      design: { pattern: 'sashiko', base: '#2b3a8f', accent: '#f2ede4', accent2: '#16204f' },
      material: 'Vải chàm thêu sashiko',
      desc: 'Hàng chỉ trắng chạy ngang mu găng chàm.',
      unlock: { type: 'rank', rankIdx: 2 } },
    { id: 'kote-black', name: 'Kote đen bóng da', color: '#1c1c22',
      design: { pattern: 'leather-shine', base: '#1c1c22', accent: '#9aa2b2', accent2: '#000000' },
      material: 'Da đen bóng',
      desc: 'Mặt da đen bắt sáng vệt chéo, viền chỉ xám.',
      unlock: { type: 'rank', rankIdx: 5 } },
    { id: 'kote-red', name: 'Kote đỏ hoa văn', color: '#a93226',
      design: { pattern: 'sakura', base: '#a93226', accent: '#ffd7e0', accent2: '#f0c040' },
      material: 'Vải đỏ thêu hoa anh đào',
      desc: 'Hoa anh đào hồng trên mu găng đỏ son.',
      unlock: { type: 'paid' } }
  ],
  do: [
    { id: 'do-black', name: 'Do đen bóng', color: '#16161d',
      design: { pattern: 'shine', base: '#16161d', accent: '#9aa2b2', accent2: '#000000' },
      material: 'Nhựa sơn đen bóng',
      desc: 'Mặt do đen bóng, vệt sáng chéo và mép trên bắt sáng.',
      unlock: { type: 'default' } },
    { id: 'do-redbrown', name: 'Do nâu đỏ vân gỗ', color: '#6e2f24',
      design: { pattern: 'woodgrain', base: '#6e2f24', accent: '#38150e', accent2: '#b06a44' },
      material: 'Gỗ sơn nâu đỏ',
      desc: 'Vân gỗ lượn ngang khắp mặt do nâu đỏ.',
      unlock: { type: 'rank', rankIdx: 3 } },
    { id: 'do-navy', name: 'Do chàm sóng biển', color: '#2b3a8f',
      design: { pattern: 'seigaiha', base: '#2b3a8f', accent: '#a8d4f0', accent2: '#16204f' },
      material: 'Do sơn chàm in sóng',
      desc: 'Sóng seigaiha xanh nhạt phủ mặt do chàm.',
      unlock: { type: 'rank', rankIdx: 6 } },
    { id: 'do-gold', name: 'Do vàng đồng chạm khắc', color: '#b08d3e',
      design: { pattern: 'engraved', base: '#b08d3e', accent: '#5e430c', accent2: '#ffe9a8' },
      material: 'Đồng chạm khắc trám',
      desc: 'Trám chạm khắc sẫm và điểm sáng trên nền vàng đồng.',
      unlock: { type: 'paid' } }
  ],
  tare: [
    { id: 'tare-navy', name: 'Tare chàm', color: '#2b3a8f',
      design: { pattern: 'pleats', base: '#2b3a8f', accent: '#16204f', accent2: '#7a8ad0' },
      material: 'Vải chàm xếp nếp',
      desc: 'Nếp dọc đậm trên vạt tare chàm.',
      unlock: { type: 'default' } },
    { id: 'tare-black', name: 'Tare đen viền chỉ', color: '#1c1c26',
      design: { pattern: 'tare-trim', base: '#1c1c26', accent: '#d4a017', accent2: '#000000' },
      material: 'Vải đen viền chỉ vàng',
      desc: 'Chỉ vàng chạy quanh mép vạt tare đen.',
      unlock: { type: 'default' } },
    { id: 'tare-white', name: 'Tare trắng viền chàm', color: '#f2ede4',
      design: { pattern: 'tare-trim', base: '#f2ede4', accent: '#232c66', accent2: '#d8d0bc' },
      material: 'Vải trắng viền chàm',
      desc: 'Viền chàm đậm quanh mép vạt tare trắng.',
      unlock: { type: 'rank', rankIdx: 4 } },
    { id: 'tare-red', name: 'Tare đỏ hoa văn', color: '#a93226',
      design: { pattern: 'cloud', base: '#a93226', accent: '#ffd9a0', accent2: '#7e1f16' },
      material: 'Vải đỏ thêu mây vàng',
      desc: 'Mây xoắn thêu vàng trên vạt tare đỏ son.',
      unlock: { type: 'paid' } }
  ]
};
// Migrate loadout cũ: id màu cũ (bản chỉ đổi màu) -> item tương ứng
// cùng vị trí trong danh mục mới. Id hiện tại giữ nguyên nên map là
// identity cho đồ đang mặc + quyền paid; id lạ/hỏng -> món mặc định
// của ô đó (không mất các ô còn lại).
const LEGACY_CLOTHING_IDS = {};
for (const slot of Object.keys(CLOTHING)) {
  for (const it of CLOTHING[slot]) LEGACY_CLOTHING_IDS[it.id] = it.id;
}
function normalizeLoadout(lo) {
  const d = defaultLoadout();
  const out = Object.assign({}, d, lo || {});
  for (const slot of Object.keys(CLOTHING)) {
    const mapped = LEGACY_CLOTHING_IDS[out[slot]];
    out[slot] = (mapped && findClothing(slot, mapped)) ? mapped : d[slot];
  }
  out.accessories = Object.assign({ sword: null, men: 'acc-tenugui-white', zekken: 'acc-zekken-std' }, out.accessories);
  if (!out.accessories.men) out.accessories.men = 'acc-tenugui-white';
  return out;
}
// Phụ kiện: tối đa 3 món, mỗi món 1 ô riêng.
const ACCESSORIES = {
  sword: [ // Ô KIẾM
    { id: 'acc-tsuba-red', name: 'Tsuba đỏ', unlock: { type: 'default' } },
    { id: 'acc-tsuba-brass', name: 'Tsuba vàng đồng', unlock: { type: 'rank', rankIdx: 3 } },
    { id: 'acc-tsuka-red', name: 'Tsuka đỏ', unlock: { type: 'rank', rankIdx: 2 } },
    { id: 'acc-sakigawa-white', name: 'Sakigawa trắng', unlock: { type: 'default' } },
    { id: 'acc-tsuba-black', name: 'Tsuba đen bóng', unlock: { type: 'paid' } }
  ],
  men: [ // Ô MEN
    { id: 'acc-tenugui-blue', name: 'Tenugui hoa văn xanh', unlock: { type: 'default' } },
    { id: 'acc-tenugui-white', name: 'Tenugui trắng hoa văn chàm', unlock: { type: 'default' } },
    { id: 'acc-himo-red', name: 'Men-himo đỏ', unlock: { type: 'rank', rankIdx: 3 } },
    { id: 'acc-tenugui-red', name: 'Tenugui hoa văn đỏ', unlock: { type: 'paid' } }
  ],
  zekken: [ // Ô THẺ TÊN (zekken trên tare)
    { id: 'acc-zekken-std', name: 'Zekken nền trắng chữ đen (chuẩn)', unlock: { type: 'default' } },
    { id: 'acc-zekken-navy', name: 'Zekken nền chàm chữ trắng', unlock: { type: 'rank', rankIdx: 2 } },
    { id: 'acc-zekken-black', name: 'Zekken nền đen chữ vàng + viền', unlock: { type: 'badge', badge: 'sword2' } },
    { id: 'acc-zekken-gold', name: 'Zekken nền vàng chữ đỏ', unlock: { type: 'paid' } }
  ]
};

function defaultLoadout() {
  return {
    sword: 'bamboo', daito: 'bamboo', style: 'ittou',
    keikogi: 'keikogi-navy', hakama: 'hakama-navy', men: 'men-navy',
    menHimo: 'himo-navy', kote: 'kote-white', do: 'do-black', tare: 'tare-navy',
    accessories: { sword: null, men: 'acc-tenugui-white', zekken: 'acc-zekken-std' },
    playerName: 'Bạn', club: 'Kendo Fight'
  };
}

function storage() {
  try { if (typeof localStorage !== 'undefined') return localStorage; } catch (e) {}
  return null;
}

function loadLoadout(store) {
  const st = store || storage();
  if (!st) return defaultLoadout();
  try {
    const raw = st.getItem(LOADOUT_KEY);
    if (!raw) return defaultLoadout();
    // Migrate id màu cũ -> item tương ứng + A18 tenugui mặc định
    // (xem normalizeLoadout): đồ đang mặc không mất khi đổi danh mục.
    return normalizeLoadout(JSON.parse(raw));
  } catch (e) { return defaultLoadout(); }
}

function saveLoadout(loadout, store) {
  const st = store || storage();
  if (!st) return false;
  try { st.setItem(LOADOUT_KEY, JSON.stringify(loadout)); return true; } catch (e) { return false; }
}

function getSwordById(id) {
  return SWORDS.find(s => s.id === id) || SWORDS[0];
}

function isUnlocked(item, profile) {
  if (!item || !item.unlock) return true;
  const u = item.unlock;
  if (u.type === 'default') return true;
  if (!profile) return false;
  const rankIdx = profile.rankIndex !== undefined ? profile.rankIndex
    : Math.min(11, Math.floor(((profile.points && profile.points.total) || 0) / 100));
  if (u.type === 'rank') return rankIdx >= u.rankIdx;
  if (u.type === 'badge') return (profile.badges || []).some(b => b.id === u.badge);
  // TRẢ PHÍ (§12): quyền sở hữu chỉ tin server — profile.paidOwned chỉ
  // được set từ entitlements server ở giai đoạn online, KHÔNG bao giờ
  // đọc từ localStorage. Offline / chưa có entitlements = khóa.
  if (u.type === 'paid') return (profile.paidOwned || []).includes(item.id);
  return false;
}

// Kiếm đang trang bị -> hệ số cho match.js. Nitou: daito dùng chỉ số
// cây daito đã trang bị, shoto cố định 0.85x/0.85x.
function getEquippedSword(loadout) {
  const lo = loadout || defaultLoadout();
  const s = getSwordById(lo.style === 'nitou' ? (lo.daito || lo.sword) : lo.sword);
  return { id: s.id, name: s.name, timeMult: s.timeMult, perfectMult: s.perfectMult };
}
function getEquippedSwords(loadout) {
  const lo = loadout || defaultLoadout();
  if (lo.style === 'nitou') {
    return { daito: getEquippedSword(lo), shoto: Object.assign({}, SHOTO) };
  }
  return { daito: getEquippedSword(lo), shoto: null };
}

function findClothing(slot, id) {
  return (CLOTHING[slot] || []).find(c => c.id === id) || null;
}
function findAccessory(slot, id) {
  return (ACCESSORIES[slot] || []).find(a => a.id === id) || null;
}

// Trang bị 1 món trang phục. Trả { ok, reason } — reason là mã ngắn
// ('locked-rank' | 'locked-badge' | 'locked-paid' | 'unknown'), UI tự
// dịch ra câu ngắn. Himo đồng bộ 2 chiều với phụ kiện men-himo đỏ.
function equipClothing(loadout, slot, id, profile) {
  const lo = loadout || defaultLoadout();
  const item = findClothing(slot, id);
  if (!item) return { ok: false, reason: 'unknown' };
  if (!isUnlocked(item, profile)) return { ok: false, reason: 'locked-' + item.unlock.type };
  lo[slot] = id;
  if (slot === 'menHimo') {
    if (id === 'himo-red') lo.accessories.men = 'acc-himo-red';
    else if (lo.accessories.men === 'acc-himo-red') lo.accessories.men = 'acc-tenugui-white';
  }
  return { ok: true };
}
// Trang bị/tháo 1 phụ kiện (id null = tháo). Mỗi ô chỉ 1 món.
function equipAccessory(loadout, slot, id, profile) {
  const lo = loadout || defaultLoadout();
  if (!lo.accessories) lo.accessories = { sword: null, men: 'acc-tenugui-white', zekken: null };
  if (id === null) {
    if (slot === 'men' && lo.accessories.men === 'acc-himo-red' && lo.menHimo === 'himo-red') lo.menHimo = 'himo-navy';
    // A18: tenugui luon doi duoi men — thao o men = ve khan trang mac dinh.
    lo.accessories[slot] = slot === 'men' ? 'acc-tenugui-white' : null;
    return { ok: true };
  }
  const item = findAccessory(slot, id);
  if (!item) return { ok: false, reason: 'unknown' };
  if (!isUnlocked(item, profile)) return { ok: false, reason: 'locked-' + item.unlock.type };
  lo.accessories[slot] = id;
  if (slot === 'men') {
    if (id === 'acc-himo-red') lo.menHimo = 'himo-red';
    else if (lo.menHimo === 'himo-red') lo.menHimo = 'himo-navy';
  }
  return { ok: true };
}
// Đổi kiếm: 1 bộ sưu tập kiếm duy nhất — daito (nitou) là cùng cây kiếm.
function equipSword(loadout, id, profile) {
  const lo = loadout || defaultLoadout();
  const item = getSwordById(id);
  if (!item || item.id !== id) return { ok: false, reason: 'unknown' };
  if (!isUnlocked(item, profile)) return { ok: false, reason: 'locked-' + item.unlock.type };
  lo.sword = id; lo.daito = id;
  return { ok: true };
}

// Gom màu/thuộc tính hiệu dụng của loadout để renderer tô.
// tsuba/tsuka/sakigawa: null = giữ nguyên art gốc.
// tenugui: 'white' = khăn trắng hoa văn chàm (mặc định) | 'blue' = khăn chàm hoa văn trắng | 'red' = khăn trắng hoa văn đỏ.
// zekken: null = giữ nguyên art gốc (chàm đậm + chữ trắng).
const ZEKKEN_STYLES = {
  'acc-zekken-std':   { bg: '#f2ede4', text: '#2b2620', border: null },
  'acc-zekken-navy':  { bg: '#2b3a8f', text: '#f2ede4', border: null },
  'acc-zekken-black': { bg: '#16161d', text: '#d4a017', border: '#d4a017' },
  'acc-zekken-gold':  { bg: '#b08d3e', text: '#a93226', border: '#a93226' }
};
function resolveColors(loadout) {
  const lo = loadout || defaultLoadout();
  const acc = lo.accessories || {};
  const cloth = slot => { const it = findClothing(slot, lo[slot]); return it ? it.color : null; };
  // Design từng món để renderer vẽ họa tiết thật + dáng đồ lót trong.
  const designs = {};
  for (const slot of ['keikogi', 'hakama', 'men', 'kote', 'do', 'tare']) {
    const it = findClothing(slot, lo[slot]);
    designs[slot] = it && it.design ? it.design : null;
  }
  let tsuba = null, tsuka = null, sakigawa = null, tenugui = 'white';
  if (acc.sword === 'acc-tsuba-red') tsuba = '#c22';
  else if (acc.sword === 'acc-tsuba-brass') tsuba = '#b08d3e';
  else if (acc.sword === 'acc-tsuba-black') tsuba = '#1c1c22';
  if (acc.sword === 'acc-tsuka-red') tsuka = '#c22';
  if (acc.sword === 'acc-sakigawa-white') sakigawa = '#f2ede4';
  if (acc.men === 'acc-tenugui-blue') tenugui = 'blue';
  else if (acc.men === 'acc-tenugui-red') tenugui = 'red';
  return {
    keikogi: cloth('keikogi') || '#2b3a8f',
    hakama: cloth('hakama') || '#232c66',
    men: cloth('men') || '#2b3a8f',
    himo: acc.men === 'acc-himo-red' ? '#c22' : (cloth('menHimo') || '#2b3a8f'),
    kote: cloth('kote') || '#f2ede4',
    do: cloth('do') || '#16161d',
    tare: cloth('tare') || '#2b3a8f',
    bamboo: getSwordById(lo.style === 'nitou' ? (lo.daito || lo.sword) : lo.sword).bamboo || '#e8c88f',
    tsuba, tsuka, sakigawa, tenugui, designs,
    keikogiNone: lo.keikogi === 'keikogi-none',
    hakamaNone: lo.hakama === 'hakama-none',
    zekken: ZEKKEN_STYLES[acc.zekken] || null,
    playerName: lo.playerName || 'Bạn',
    club: lo.club || 'Kendo Fight'
  };
}

// Đồng bộ loadout lên server — STUB cho giai đoạn online.
// Vòng A7 chỉ lưu localStorage (saveLoadout). Online: thay bằng PUT thật;
// quyền sở hữu món trả phí được server xác minh, không tin client.
function syncLoadoutToServer(loadout) {
  return Promise.resolve({ ok: false, reason: 'offline' });
}
// Entitlements món trả phí — STUB: online lấy từ server lúc đăng nhập
// rồi gán vào profile.paidOwned. Offline: [] (mọi món paid đều khóa).
function getEntitlements() { return []; }

return {
  LOADOUT_KEY, SWORDS, SHOTO, CLOTHING, ACCESSORIES, ZEKKEN_STYLES,
  defaultLoadout, loadLoadout, saveLoadout,
  getSwordById, isUnlocked, getEquippedSword, getEquippedSwords,
  findClothing, findAccessory, equipClothing, equipAccessory, equipSword,
  normalizeLoadout, LEGACY_CLOTHING_IDS,
  resolveColors, syncLoadoutToServer, getEntitlements
};
});
