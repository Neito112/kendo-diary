'use strict';
/* KENDO FIGHT v2 — profile.js
   DUY NHẤT 1 bảng chỉ số (§10), 2 mục, CHỈ ĐỂ XEM:
   (a) Thành tích — hạng + thanh tiến độ điểm, W-L cá nhân + đội
       riêng, chuỗi thắng, Shogo, huy hiệu, kỷ lục.
   (b) Lối chơi — tỉ lệ đòn, đòn kết liễu yêu thích, tỉ lệ thắng
       theo đòn, seme/kuzushi, feint, parry, % thời gian từng
       kamae, xu hướng công/thủ.
   Lưu localStorage (khóa kf-profile). Không có màn chỉ số nào khác. */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.KFProfile = factory();
})(typeof self !== 'undefined' ? self : this, function () {

const STORAGE_KEY = 'kf-profile';
const STRIKE_TYPES = ['men', 'kote', 'do', 'tsuki', 'harai'];

function newProfile() {
  return {
    version: 1,
    points: { single: 0, team: 0, study: 0, total: 0 },
    single: { wins: 0, losses: 0, draws: 0 },
    team: { wins: 0, losses: 0, draws: 0, boutsWon: 0, boutsLost: 0, boutsDrawn: 0 },
    streak: { current: 0, best: 0 },
    badges: [], // {id, name, at}
    records: { totalIppon: 0, perfectIppon: 0, shutouts: 0, daihyoWins: 0 },
    strikesUsed: { men: 0, kote: 0, do: 0, tsuki: 0, harai: 0 },
    ipponByStrike: { men: 0, kote: 0, do: 0, tsuki: 0, harai: 0 },
    // Tỉ lệ thắng theo đòn: cần số trận mà đòn đó là đòn kết liễu quyết định.
    // Ghi đơn giản: mỗi trận thắng, đòn kết liễu cuối cùng được +1 win,
    // mỗi trận thua, đòn kết liễu của đối thủ +1 loss cho đòn đó của mình.
    finisherWins: { men: 0, kote: 0, do: 0, tsuki: 0, harai: 0 },
    finisherLosses: { men: 0, kote: 0, do: 0, tsuki: 0, harai: 0 },
    semeCount: 0, kuzushiCount: 0, feintCount: 0,
    parrySuccess: 0, parryCounter: 0, parryAttempts: 0,
    kamaeTime: { chudan: 0, jodan: 0, nitou: 0 },
    moveFwdT: 0, moveBackT: 0,
    totalFightSec: 0, totalStrikes: 0,
    matchesPlayed: 0,
    // A20: học tập trong game — sách + thi lên đai là vòng cày cuốc,
    // điểm thi đổ vào points.total (hạng/mở trang bị), studyPoints là
    // điểm tích lũy riêng làm ngưỡng đăng ký thi dan như bản quiz gốc.
    study: {
      studyPoints: 0, passed: {}, diffPass: { easy: 0, medium: 0, hard: 0 },
      practiceAwarded: {}, practiceCorrect: 0, shinStreak: 0, shinBest: 0,
      advStreak90: 0, advStreak95: 0, shogo: {}, danFail: null,
      bookPage: 1, bookRead: {}, rankAwarded: {}
    }
  };
}

function storage() {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch (e) {}
  return null;
}

function loadProfile(store) {
  const st = store || storage();
  if (!st) return newProfile();
  try {
    const raw = st.getItem(STORAGE_KEY);
    if (!raw) return newProfile();
    const p = JSON.parse(raw);
    const base = newProfile();
    // Merge nông để profile cũ thiếu trường vẫn chạy được
    const out = Object.assign(base, p);
    out.points = Object.assign(base.points, p.points || {});
    out.single = Object.assign(base.single, p.single || {});
    out.team = Object.assign(base.team, p.team || {});
    out.streak = Object.assign(base.streak, p.streak || {});
    out.records = Object.assign(base.records, p.records || {});
    ['strikesUsed', 'ipponByStrike', 'finisherWins', 'finisherLosses'].forEach(k => {
      out[k] = Object.assign(base[k], p[k] || {});
    });
    out.kamaeTime = Object.assign(base.kamaeTime, p.kamaeTime || {});
    out.study = Object.assign(base.study, p.study || {});
    out.study.diffPass = Object.assign(base.study.diffPass, (p.study || {}).diffPass || {});
    return out;
  } catch (e) { return newProfile(); }
}

function saveProfile(profile, store) {
  const st = store || storage();
  if (!st) return false;
  try { st.setItem(STORAGE_KEY, JSON.stringify(profile)); return true; }
  catch (e) { return false; }
}

function awardBadge(profile, id, name) {
  if (!profile.badges.some(b => b.id === id)) {
    profile.badges.push({ id, name, at: new Date().toISOString() });
    return true;
  }
  return false;
}

function checkBadges(profile, rankIdx) {
  const r = profile.records;
  if (r.totalIppon >= 10) awardBadge(profile, 'sword1', 'Huy hiệu Kiếm cấp 1');
  if (r.totalIppon >= 50) awardBadge(profile, 'sword2', 'Huy hiệu Kiếm cấp 2');
  if (r.totalIppon >= 150) awardBadge(profile, 'sword3', 'Huy hiệu Kiếm cấp 3');
  if (profile.semeCount >= 100) awardBadge(profile, 'mind', 'Huy hiệu Tâm');
  if (rankIdx >= 9) awardBadge(profile, 'promotion', 'Huy hiệu Thăng cấp'); // lên 1 Dan
}

// Shogo theo hạng: Renshi (1 Dan), Kyoshi (2 Dan), Hanshi (3 Dan).
function shogoForRank(rankIdx) {
  if (rankIdx >= 11) return 'Hanshi 範士';
  if (rankIdx >= 10) return 'Kyoshi 教士';
  if (rankIdx >= 9) return 'Renshi 錬士';
  return null;
}

/* Ghi 1 trận vào profile. result:
   { mode:'single'|'team', won:boolean|null, shutout:boolean,
     daihyoWin:boolean, pointsDelta:number,
     ippons:[{type, perfect}], strikesUsed:{...},
     finisherType:'men'|..., oppFinisherType:'men'|...,
     seme, kuzushi, feint, parrySuccess, parryCounter, parryAttempts,
     kamaeTime:{chudan,jodan,nitou}, moveFwdT, moveBackT, fightSec } */
function recordMatch(profile, result, pointsApi) {
  const isTeam = result.mode === 'team';
  const rec = isTeam ? profile.team : profile.single;
  if (result.won === true) {
    rec.wins++;
    profile.streak.current++;
    if (profile.streak.current > profile.streak.best) profile.streak.best = profile.streak.current;
  } else if (result.won === false) {
    rec.losses++;
    profile.streak.current = 0;
  } else {
    rec.draws++;
  }
  if (isTeam) {
    if (result.bout === 'win') profile.team.boutsWon++;
    else if (result.bout === 'loss') profile.team.boutsLost++;
    else if (result.bout === 'draw') profile.team.boutsDrawn++;
    if (result.teamWon) profile.team.wins = profile.team.wins; // thắng chung cuộc đã tính ở won
  }
  if (result.pointsDelta) {
    profile.points.total = Math.max(0, profile.points.total + result.pointsDelta);
    if (isTeam) profile.points.team += result.pointsDelta;
    else profile.points.single += result.pointsDelta;
  }
  (result.ippons || []).forEach(ip => {
    profile.records.totalIppon++;
    if (ip.perfect) profile.records.perfectIppon++;
    if (ip.type && profile.ipponByStrike[ip.type] !== undefined) profile.ipponByStrike[ip.type]++;
  });
  if (result.shutout) profile.records.shutouts++;
  if (result.daihyoWin) profile.records.daihyoWins++;
  Object.keys(result.strikesUsed || {}).forEach(t => {
    if (profile.strikesUsed[t] !== undefined) profile.strikesUsed[t] += result.strikesUsed[t] || 0;
  });
  if (result.finisherType && profile.finisherWins[result.finisherType] !== undefined && result.won === true) {
    profile.finisherWins[result.finisherType]++;
  }
  if (result.oppFinisherType && profile.finisherLosses[result.oppFinisherType] !== undefined && result.won === false) {
    profile.finisherLosses[result.oppFinisherType]++;
  }
  profile.semeCount += result.seme || 0;
  profile.kuzushiCount += result.kuzushi || 0;
  profile.feintCount += result.feint || 0;
  profile.parrySuccess += result.parrySuccess || 0;
  profile.parryCounter += result.parryCounter || 0;
  profile.parryAttempts += result.parryAttempts || 0;
  ['chudan', 'jodan', 'nitou'].forEach(k => {
    profile.kamaeTime[k] += (result.kamaeTime && result.kamaeTime[k]) || 0;
  });
  profile.moveFwdT += result.moveFwdT || 0;
  profile.moveBackT += result.moveBackT || 0;
  profile.totalFightSec += result.fightSec || 0;
  profile.totalStrikes += Object.values(result.strikesUsed || {}).reduce((a, b) => a + b, 0);
  profile.matchesPlayed++;
  const rankIdx = pointsApi
    ? pointsApi.rankFromPoints(profile.points.total).index
    : Math.min(11, Math.floor(profile.points.total / 100));
  checkBadges(profile, rankIdx);
  return profile;
}

/* Bảng xem duy nhất: trả về view-model cho màn Hồ sơ. */
function computeView(profile, pointsApi) {
  const rank = pointsApi
    ? pointsApi.rankFromPoints(profile.points.total)
    : { index: Math.min(11, Math.floor(profile.points.total / 100)), name: '', pointsInTier: 0, pointsToNext: 0 };
  const totalStrikes = STRIKE_TYPES.reduce((a, t) => a + (profile.strikesUsed[t] || 0), 0);
  const strikeShare = {};
  STRIKE_TYPES.forEach(t => {
    strikeShare[t] = totalStrikes ? (profile.strikesUsed[t] || 0) / totalStrikes : 0;
  });
  let favorite = null, favN = 0;
  STRIKE_TYPES.forEach(t => {
    if ((profile.ipponByStrike[t] || 0) > favN) { favN = profile.ipponByStrike[t]; favorite = t; }
  });
  const winRateByStrike = {};
  STRIKE_TYPES.forEach(t => {
    const w = profile.finisherWins[t] || 0, l = profile.finisherLosses[t] || 0;
    winRateByStrike[t] = (w + l) ? w / (w + l) : null;
  });
  const kamaeTotal = ['chudan', 'jodan', 'nitou'].reduce((a, k) => a + (profile.kamaeTime[k] || 0), 0);
  const kamaeShare = {};
  ['chudan', 'jodan', 'nitou'].forEach(k => {
    kamaeShare[k] = kamaeTotal ? (profile.kamaeTime[k] || 0) / kamaeTotal : 0;
  });
  const moveTotal = profile.moveFwdT + profile.moveBackT;
  const minutes = profile.totalFightSec / 60;
  return {
    rank,
    shogo: shogoForRank(rank.index),
    badges: profile.badges.slice(),
    single: Object.assign({}, profile.single),
    team: Object.assign({}, profile.team),
    streak: Object.assign({}, profile.streak),
    records: Object.assign({}, profile.records),
    points: Object.assign({}, profile.points),
    strikeShare, favoriteFinisher: favorite, favoriteFinisherCount: favN,
    winRateByStrike,
    semeCount: profile.semeCount, kuzushiCount: profile.kuzushiCount,
    feintCount: profile.feintCount,
    parry: {
      success: profile.parrySuccess, counter: profile.parryCounter,
      attempts: profile.parryAttempts,
      rate: profile.parryAttempts ? profile.parrySuccess / profile.parryAttempts : null
    },
    kamaeShare, kamaeTime: Object.assign({}, profile.kamaeTime),
    strikesPerMinute: minutes ? profile.totalStrikes / minutes : 0,
    advanceShare: moveTotal ? profile.moveFwdT / moveTotal : null,
    matchesPlayed: profile.matchesPlayed,
    study: profile.study || newProfile().study
  };
}

return {
  STORAGE_KEY, STRIKE_TYPES,
  newProfile, loadProfile, saveProfile,
  recordMatch, computeView, shogoForRank, checkBadges, awardBadge
};
});
