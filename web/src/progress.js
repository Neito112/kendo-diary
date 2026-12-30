// Hạng và điểm: công thức chép đúng ban-cu/points.js, khớp từng số.
export const RANK_LADDER = [
  "9 Kyu", "8 Kyu", "7 Kyu", "6 Kyu", "5 Kyu", "4 Kyu",
  "3 Kyu", "2 Kyu", "1 Kyu", "1 Dan", "2 Dan", "3 Dan",
];
export const POINTS_PER_TIER = 100;
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

export function rankOf(total) {
  const t = Math.max(0, total);
  const index = clamp(Math.floor(t / POINTS_PER_TIER), 0, RANK_LADDER.length - 1);
  return {
    index, name: RANK_LADDER[index],
    inTier: index >= RANK_LADDER.length - 1 ? POINTS_PER_TIER : t - index * POINTS_PER_TIER,
    toNext: index >= RANK_LADDER.length - 1 ? 0 : (index + 1) * POINTS_PER_TIER - t,
    total: t,
  };
}

// Thắng +25, thua -15, chênh bậc ±5/bậc tối đa 15, thắng trắng +5, hòa 0.
export function singlePoints({ won, shutout, mine, opp }) {
  if (won === null || won === undefined) return 0;
  let delta = 0;
  if (won) {
    delta += 25;
    const diff = (opp || 0) - (mine || 0);
    if (diff > 0) delta += Math.min(15, diff * 5);
    if (shutout) delta += 5;
  } else {
    delta -= 15;
    const diff = (mine || 0) - (opp || 0);
    if (diff > 0) delta -= Math.min(15, diff * 5);
  }
  return delta;
}

// Thắng lượt +15, hòa +5, thua -8; đội thắng +10; thắng trắng +5; lượt quyết định +5.
export function teamPoints({ bout, teamWon, shutout, decisive }) {
  let delta = bout === "win" ? 15 : bout === "draw" ? 5 : -8;
  if (shutout && bout === "win") delta += 5;
  if (decisive) delta += 5;
  if (teamWon) delta += 10;
  return delta;
}
