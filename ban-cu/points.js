'use strict';
/* KENDO FIGHT v2 — points.js
   CHỈ tính tiến độ hạng (§8). 2 công thức RIÊNG (cá nhân / đội),
   cùng đổ vào 1 tổng điểm + hạng 9 Kyu → 3 Dan, 100 điểm/bậc.
   KHÔNG tiền tệ trong game, KHÔNG module mua đồ, KHÔNG chỉ số đồ.
   (Tầng trả phí bán qua Xsolla Web Shop, §12 — ngoài game, không
   code shop trong vòng này; điểm hạng không dùng để mua đồ.) */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.KFPoints = factory();
})(typeof self !== 'undefined' ? self : this, function () {

const RANK_LADDER = [
  '9 Kyu', '8 Kyu', '7 Kyu', '6 Kyu', '5 Kyu', '4 Kyu',
  '3 Kyu', '2 Kyu', '1 Kyu', '1 Dan', '2 Dan', '3 Dan'
];
const POINTS_PER_TIER = 100;

function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

function rankIndexOf(name) {
  const i = RANK_LADDER.indexOf(name);
  return i < 0 ? 0 : i;
}
// Hạng từ tổng điểm (không âm; tối đa 3 Dan).
function rankFromPoints(total) {
  const t = Math.max(0, total);
  const idx = clamp(Math.floor(t / POINTS_PER_TIER), 0, RANK_LADDER.length - 1);
  return {
    index: idx, name: RANK_LADDER[idx],
    pointsInTier: idx >= RANK_LADDER.length - 1 ? POINTS_PER_TIER : t - idx * POINTS_PER_TIER,
    pointsToNext: idx >= RANK_LADDER.length - 1 ? 0 : (idx + 1) * POINTS_PER_TIER - t,
    total: t
  };
}

/* Đấu cá nhân (1v1 xếp hạng):
   thắng +25; thua -15; thắng đối thủ cao hơn +5/bậc (tối đa +15);
   thua đối thủ thấp hơn -5/bậc thêm (tối đa -15); thắng trắng 2-0 +5.
   Hòa (hikiwake) = 0. */
function pointsForSingle(res) {
  // res: {won:boolean|null(draw), shutout:boolean, myRankIdx, oppRankIdx}
  let delta = 0;
  const detail = [];
  if (res.won === null || res.won === undefined) return { delta: 0, detail: ['Hòa — 0 điểm'] };
  if (res.won) {
    delta += 25; detail.push('Thắng +25');
    const diff = (res.oppRankIdx || 0) - (res.myRankIdx || 0);
    if (diff > 0) {
      const bonus = Math.min(15, diff * 5);
      delta += bonus; detail.push('Thắng đối thủ cao hơn ' + diff + ' bậc +' + bonus);
    }
    if (res.shutout) { delta += 5; detail.push('Thắng trắng 2–0 +5'); }
  } else {
    delta -= 15; detail.push('Thua −15');
    const diff = (res.myRankIdx || 0) - (res.oppRankIdx || 0);
    if (diff > 0) {
      const extra = Math.min(15, diff * 5);
      delta -= extra; detail.push('Thua đối thủ thấp hơn ' + diff + ' bậc −' + extra);
    }
  }
  return { delta, detail };
}

/* Đấu đội:
   thắng bout +15, hòa bout +5, thua bout −8; đội thắng chung cuộc
   +10 cho mọi thành viên; thắng trắng bout +5; bout quyết định
   (đem về điểm thắng chung cuộc cho đội) +5. */
function pointsForTeam(res) {
  // res: {bout:'win'|'draw'|'loss', teamWon:boolean, shutout:boolean, decisive:boolean}
  let delta = 0;
  const detail = [];
  if (res.bout === 'win') { delta += 15; detail.push('Thắng lượt đấu +15'); }
  else if (res.bout === 'draw') { delta += 5; detail.push('Hòa lượt đấu +5'); }
  else { delta -= 8; detail.push('Thua lượt đấu −8'); }
  if (res.shutout && res.bout === 'win') { delta += 5; detail.push('Thắng trắng lượt đấu +5'); }
  if (res.decisive) { delta += 5; detail.push('Lượt đấu quyết định +5'); }
  if (res.teamWon) { delta += 10; detail.push('Đội thắng chung cuộc +10'); }
  return { delta, detail };
}

function applyPoints(profilePoints, delta) {
  // profilePoints: {single, team, total} — total là tổng duy nhất lên hạng.
  const p = Object.assign({ single: 0, team: 0, total: 0 }, profilePoints || {});
  p.total = Math.max(0, p.total + delta);
  return Object.assign(p, rankFromPoints(p.total));
}

return {
  RANK_LADDER, POINTS_PER_TIER,
  rankIndexOf, rankFromPoints,
  pointsForSingle, pointsForTeam, applyPoints
};
});
