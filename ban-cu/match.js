'use strict';
/* ============================================================
   KENDO FIGHT v2 — match.js
   Logic trận đấu 1v1 THUẦN — không DOM, không Canvas, không
   Audio. Chạy được bằng node (UMD). Port từ game.js v1, giữ
   nguyên luật/cơ chế/AI; thêm:
   - hệ số kiếm: mỗi fighter có sword {timeMult, perfectMult}
     (mặc định 1.00 / 1.00 — tre thường).
   - jodan §7: tsuki khóa, do chậm (windup x1.3), parry yếu
     (counter window x0.6), men mình khó bị đánh, men jodan
     tầm xa hơn, vùng issoku hiển thị rộng hơn.
   - nitou §7 (A6): style chọn trước trận, khóa trong trận
     (kamae 'nitou'); daito Men/Do 1 tay nhanh hơn (windup x0.9);
     shoto Kote/Tsuki chỉ tầm gần chika-ma, không điểm ở
     tsubazeriai (d<90), chỉ tính điểm khi vừa parry thành công
     (counter) hoặc đối thủ kuzushi, cửa sổ PERFECT x0.8;
     parry mạnh (counter window x1.5 = 1.2s); seme mạnh x1.3;
     di chuyển chậm x0.92.
   - sự kiện cho profile qua onEvent + m.events (KHÔNG tính
     điểm trong này): strike / ippon (+loại PERFECT) / feint /
     seme / kuzushi / parry / kamae / match_end.
   Trạng thái logic giữ nguyên v1: f.x là vị trí DỌC sân
   (tiến/lùi), dist() = khoảng cách dọc = maai.
   ============================================================ */
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.KFMatch = factory();
})(typeof self !== 'undefined' ? self : this, function () {

const clamp = (v, a, b) => v < a ? a : (v > b ? b : v);
const rand = (a, b) => a + Math.random() * (b - a);

const W = 960, H = 540;
const FLOOR_Y = 452;
const COURT_L = 70, COURT_R = 890;
const START_DIST = 260;
const MATCH_TIME = 180, ENCHO_TIME = 60;
// Cửa sổ PERFECT gốc (v1): counter 0.8s, debana 0.15s — nhân với
// perfectMult của kiếm đang trang bị.
const COUNTER_WINDOW = 0.8, DEBANA_WINDOW = 0.15;
// Tsubazeriai (áp sát): shoto không tính điểm khi d < TSUBA_DIST.
const TSUBA_DIST = 90;
// Đối thủ nitou đặc biệt ở hạng cao (3 Dan).
const AI_NITOU = { name: 'Musashi 二刀', rankIdx: 4 };

const STRIKES = {
  men:   { name: 'Men',   kanji: '面',  range: 300, windup: 0.32, recover: 0.50, cost: 12, hit: 0.55, label: 'Men' },
  kote:  { name: 'Kote',  kanji: '小手', range: 230, windup: 0.22, recover: 0.35, cost: 8,  hit: 0.50, label: 'Kote' },
  do:    { name: 'Do',    kanji: '胴',  range: 250, windup: 0.38, recover: 0.55, cost: 14, hit: 0.45, label: 'Do' },
  tsuki: { name: 'Tsuki', kanji: '突き', range: 170, windup: 0.26, recover: 0.40, cost: 10, hit: 0.35, label: 'Tsuki' }
};
const RANKS = [
  { name: '9 Kyu', reaction: 0.55, aggression: 0.35, parry: 0.15, feint: 0.00, seme: 0.15, punish: 0.30, speed: 0.90 },
  { name: '5 Kyu', reaction: 0.42, aggression: 0.45, parry: 0.30, feint: 0.08, seme: 0.30, punish: 0.50, speed: 0.95 },
  { name: '1 Kyu', reaction: 0.32, aggression: 0.55, parry: 0.45, feint: 0.20, seme: 0.45, punish: 0.65, speed: 1.00 },
  { name: '1 Dan', reaction: 0.24, aggression: 0.65, parry: 0.55, feint: 0.30, seme: 0.55, punish: 0.80, speed: 1.05 },
  { name: '3 Dan', reaction: 0.17, aggression: 0.75, parry: 0.65, feint: 0.40, seme: 0.65, punish: 0.90, speed: 1.10 }
];
const AI_NAMES = ['Rồng Đen', 'Hạc Trắng', 'Hổ Sắt', 'Sói Lặng', 'Phượng Vàng'];
const DEFAULT_SWORD = { timeMult: 1, perfectMult: 1 };

function makeFighter(cfg) {
  return Object.assign({
    x: 0, dir: 1, vx: 0,
    state: 'idle', stateT: 0, stateDur: 0,
    strike: null,
    stamina: 100, composure: 100, semeGauge: 0,
    score: 0, hansoku: 0, jogaiCd: 0,
    kamae: 'chudan',
    style: 'ittou',   // ittou | nitou — chọn trước trận, khóa trong trận (A6)
    parryActive: 0, parryCd: 0, counterT: 0,
    kuzushiT: 0, sukiT: 0, semeHoldT: 0, semeDealt: 0,
    // A31 seme sâu (SEME-STUDY): đường giữa + bài ép + phản ứng bị ép
    kensenOff: 0, kensenOffDir: 1, semeTech: null, semeStepT: 0,
    reactKind: null, reactT: 0, reactCd: 0, reactStage: 0,
    counterTech: null, osaePinnedT: 0, lastMove: 0, makiSide: 0,
    haraiCount: 0, osaeCount: 0, makiCount: 0,
    hikibanaCount: 0, hikiCount: 0, uchiotoshiCount: 0,
    feintBonusT: 0, feintBait: null, lastFeint: null,
    guardTarget: null, guardT: 0,
    fumikomiT: 0, dashT: 0, dashDir: 0,
    kiaiCd: 0, moveDir: 0,
    hitFlash: 0, animSeed: Math.random() * 10,
    isAI: false, ai: null,
    whiffPunishable: false,
    sword: Object.assign({}, DEFAULT_SWORD),
    // Tích lũy cho profile (chỉ đếm, không tính điểm ở đây)
    strikesUsed: { men: 0, kote: 0, do: 0, tsuki: 0 },
    kamaeTime: { chudan: 0, jodan: 0, nitou: 0 },
    moveFwdT: 0, moveBackT: 0,
    semeCount: 0, kuzushiCount: 0, feintCount: 0,
    parrySuccess: 0, parryCounter: 0
  }, cfg);
}

/* Maai: toma > issokuMax, chika < 130. Jodan đánh men hiệu quả ở
   tầm xa hơn chudan 1 nấc nên vùng issoku hiển thị rộng hơn. */
function issokuRange(kamae) {
  return { min: 130, max: kamae === 'jodan' ? 320 : 280 };
}
function maaiZoneOf(d, kamae) {
  const r = issokuRange(kamae);
  if (d > r.max) return 'toma';
  if (d < r.min) return 'chika';
  return 'issoku';
}
function maaiLabelOf(zone) {
  if (zone === 'toma') return 'Toma 遠間';
  if (zone === 'chika') return 'Chika-ma 近間';
  return '一足一刀';
}

function makeAI(rankIdx) {
  const r = RANKS[rankIdx];
  return {
    rank: r, rankIdx,
    dummy: false,
    thinkT: rand(0.1, 0.3),
    moveDir: 0, moveT: 0,
    semeHeldAI: false, semeT: 0, semePlan: 0,
    retreatT: 0, attackCd: rand(0.5, 1.2),
    feintPlan: null, feintT: 0, feintDelay: 0, feintBaitStored: null
  };
}

function pickAttack(f, opp) {
  const r = Math.random();
  const d = Math.abs(opp.x - f.x);
  if (f.style === 'nitou') {
    // Nitou: chika-ma dùng shoto (kote/tsuki), issoku dùng daito (men/do).
    if (d < 130) {
      if (r < 0.45) return 'kote';
      if (r < 0.75) return 'tsuki';
      return 'men';
    }
    return r < 0.55 ? 'men' : 'do';
  }
  if (d < 130) { // chika-ma: kote/tsuki hiệu quả
    if (r < 0.4) return 'kote';
    if (r < 0.7) return 'tsuki';
    return 'men';
  }
  if (f.kamae === 'jodan') return r < 0.6 ? 'men' : (r < 0.8 ? 'do' : 'kote');
  if (r < 0.42) return 'men';
  if (r < 0.67) return 'kote';
  if (r < 0.87) return 'do';
  return 'tsuki';
}

function createMatch(opts) {
  opts = opts || {};
  const m = {
    mode: opts.mode || 'friendly',   // friendly | training | 2p
    rankIdx: clamp(opts.rankIdx || 0, 0, RANKS.length - 1),
    phase: 'menu',                   // menu | rei | fight | ippon | over
    phaseT: 0, time: MATCH_TIME, timeSec: 0,
    encho: false, paused: false,
    over: false, winner: null, reason: null,
    ipponLog: [], trainingHits: 0, trainingTotal: 0,
    floaters: [], particles: [], events: [],
    rng: opts.rng || Math.random,
    onEvent: opts.onEvent || null,
    input: { p1Move: 0, p1Seme: false, p2Move: 0, p2Seme: false },
    lastFwdTap: { p1: 0, p2: 0 }
  };
  const rk = RANKS[m.rankIdx];
  m.p1 = makeFighter(Object.assign({
    name: opts.p1Name || 'Bạn', color: '#2b3a8f', trim: '#7fa0ff', dir: 1,
    sword: opts.p1Sword || undefined
  }, opts.p1 || {}));
  m.p1.rankLabel = opts.p1RankLabel || rk.name;
  if (opts.mode === 'training') {
    m.p2 = makeFighter({ name: opts.p2Name || 'Hình nộm', color: '#5a4630', trim: '#c9a86a', dir: -1, isAI: true });
    m.p2.rankLabel = 'Mokujin';
    m.p2.ai = makeAI(0); m.p2.ai.dummy = true;
  } else if (opts.mode === '2p') {
    m.p2 = makeFighter({ name: opts.p2Name || 'Người chơi 2', color: '#7a1f1f', trim: '#ff7a6a', dir: -1, isAI: false });
    m.p2.rankLabel = 'P2';
  } else {
    m.p2 = makeFighter(Object.assign({
      name: opts.p2Name || ((opts.p2Style === 'nitou' || (opts.p2 && opts.p2.style === 'nitou')) ? AI_NITOU.name : AI_NAMES[m.rankIdx]),
      color: '#4a4a52', trim: '#d43a2e', dir: -1, isAI: true,
      sword: opts.p2Sword || undefined
    }, opts.p2 || {}));
    m.p2.rankLabel = opts.p2RankLabel || rk.name;
    m.p2.ai = makeAI(m.rankIdx);
  }
  // Style áp cho MỌI mode (friendly/training/2p) — nitou khóa kamae.
  if (opts.p1Style) m.p1.style = opts.p1Style;
  if (opts.p2Style) m.p2.style = opts.p2Style;
  if (m.p1.style === 'nitou') m.p1.kamae = 'nitou';
  if (m.p2.style === 'nitou') m.p2.kamae = 'nitou';
  if (opts.p1Sword) m.p1.sword = Object.assign({}, DEFAULT_SWORD, opts.p1Sword);
  if (opts.p2Sword) m.p2.sword = Object.assign({}, DEFAULT_SWORD, opts.p2Sword);

  const P1 = m.p1, P2 = m.p2;
  const other = f => f === P1 ? P2 : P1;
  const sideOf = f => f === P1 ? 'p1' : 'p2';
  const tm = f => (f.sword && f.sword.timeMult) || 1;
  const pm = f => (f.sword && f.sword.perfectMult) || 1;

  function emit(ev) {
    m.events.push(ev);
    if (m.onEvent) { try { m.onEvent(ev); } catch (e) {} }
  }
  function sound(name, vol) { emit({ kind: 'sound', name, vol: vol == null ? 1 : vol }); }
  function banner(main, sub, cls, dur) { emit({ kind: 'banner', main, sub: sub || '', cls: cls || '', dur: dur || 1400 }); }
  function addFloater(x, y, text, color, size) {
    m.floaters.push({ x, y, text, life: 1.1, maxLife: 1.1, color: color || '#a67c00', size: size || 22 });
  }
  function burst(x, y, color, n) {
    for (let i = 0; i < (n || 12); i++) {
      const a = m.rng() * Math.PI * 2, sp = 40 + m.rng() * 180;
      m.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 60, life: 0.3 + m.rng() * 0.4, maxLife: 0.7, color: color || '#a67c00', size: 2 + m.rng() * 3 });
    }
  }

  m.dist = () => Math.abs(P2.x - P1.x);
  // Vùng maai theo góc nhìn của người đánh (jodan -> issoku rộng hơn)
  m.maaiZone = (kamae) => maaiZoneOf(m.dist(), kamae || P1.kamae);
  m.maaiLabel = () => maaiLabelOf(m.maaiZone());
  m.issokuRange = (kamae) => issokuRange(kamae || P1.kamae);

  function resetPositions() {
    P1.x = W / 2 - START_DIST / 2; P2.x = W / 2 + START_DIST / 2;
    P1.dir = 1; P2.dir = -1;
    [P1, P2].forEach(f => {
      f.state = 'idle'; f.stateT = 0; f.strike = null; f.vx = 0;
      f.parryActive = 0; f.counterT = 0; f.kuzushiT = 0; f.sukiT = 0;
      f.feintBonusT = 0; f.feintBait = null; f.guardTarget = null; f.guardT = 0;
      f.fumikomiT = 0; f.dashT = 0; f.semeHoldT = 0; f.semeGauge = 0; f.hitFlash = 0;
      f.kensenOff = 0; f.semeTech = null; f.reactKind = null; f.reactT = 0;
      f.reactStage = 0; f.counterTech = null; f.osaePinnedT = 0; f.makiSide = 0;
    });
  }
  m.resetPositions = resetPositions;

  m.start = function () {
    m.ipponLog = []; m.encho = false; m.time = MATCH_TIME;
    m.trainingHits = 0; m.trainingTotal = 0;
    m.over = false; m.winner = null; m.reason = null;
    m.timeSec = 0;
    resetPositions();
    m.phase = 'rei'; m.phaseT = 0;
    P1.state = 'bow'; P2.state = 'bow';
    banner('Rei! 礼', 'Cúi chào — Sonkyo', '', 1100);
    emit({ kind: 'phase', phase: 'rei' });
  };

  function fighterSummary(f) {
    return {
      name: f.name, score: f.score, kamae: f.kamae,
      strikesUsed: Object.assign({}, f.strikesUsed),
      kamaeTime: Object.assign({}, f.kamaeTime),
      moveFwdT: f.moveFwdT, moveBackT: f.moveBackT,
      semeCount: f.semeCount, kuzushiCount: f.kuzushiCount, feintCount: f.feintCount,
      haraiCount: f.haraiCount, osaeCount: f.osaeCount, makiCount: f.makiCount,
      hikibanaCount: f.hikibanaCount, hikiCount: f.hikiCount, uchiotoshiCount: f.uchiotoshiCount,
      parrySuccess: f.parrySuccess, parryCounter: f.parryCounter,
      semeDealt: f.semeDealt
    };
  }

  function endMatch(winner, reason, sub) {
    m.phase = 'over'; m.over = true; m.winner = winner; m.reason = reason;
    const shutout = winner && winner.score === 2 && other(winner).score === 0;
    if (reason === 'hantei' || reason === 'time' || reason === 'ippon' || reason === 'draw') {
      sound('taiko', 1);
    }
    emit({
      kind: 'match_end', winner: winner ? sideOf(winner) : null, reason, sub: sub || '',
      score: [P1.score, P2.score], shutout: !!shutout,
      ipponLog: m.ipponLog.slice(),
      p1: fighterSummary(P1), p2: fighterSummary(P2)
    });
  }
  m.endMatch = endMatch;

  function canAct(f) {
    return m.phase === 'fight' && !m.paused && (f.state === 'idle' || f.state === 'seme');
  }
  function semeHeld(f) {
    if (f === P1) return !!m.input.p1Seme;
    if (m.mode === '2p') return !!m.input.p2Seme;
    return !!(f.semeHeldAI);
  }
  m.semeHeld = semeHeld;
  m.canAct = canAct;

  m.tryFumikomi = function (f) {
    const now = Date.now();
    const slot = f === P1 ? 'p1' : 'p2';
    if (now - m.lastFwdTap[slot] < 320 && f.dashT <= 0 && f.state === 'idle' && f.stamina > 5) {
      f.dashT = 0.28; f.dashDir = f.dir; f.fumikomiT = 0.55;
      f.stamina = Math.max(0, f.stamina - 5);
      sound('step', 0.8);
      m.lastFwdTap[slot] = 0;
      return true;
    }
    m.lastFwdTap[slot] = now;
    return false;
  };

  m.doStrike = function (f, type) {
    if (!canAct(f)) return { ok: false, reason: 'busy' };
    // Jodan: tsuki KHÓA (kiếm đang trên đầu, không đâm được)
    // — chỉ báo 1 lần bằng bigText ở game.js (event 'locked'), không thêm floater trùng
    if (f.kamae === 'jodan' && type === 'tsuki') {
      emit({ kind: 'locked', fighter: sideOf(f), type, reason: 'tsuki-locked-jodan' });
      return { ok: false, reason: 'tsuki-locked-jodan' };
    }
    // Seme + đòn = Feint
    if (semeHeld(f) && f.semeGauge > 10) return m.doFeint(f, type);
    const s = STRIKES[type];
    const opp = other(f);
    if (f.stamina < 3) { addFloater(f.x, FLOOR_Y - 170, 'Hết sức!', '#c0392b', 16); return { ok: false, reason: 'no-stamina' }; }
    const tired = f.stamina < 25;
    const isNitou = f.style === 'nitou';
    const isShoto = isNitou && (type === 'kote' || type === 'tsuki');
    let windup = s.windup * (tired ? 1.4 : 1);
    if (f.kamae === 'jodan' && type === 'men') windup *= 0.8;   // katate-men nhanh hơn
    if (f.kamae === 'jodan' && type === 'do') windup *= 1.3;    // do jodan chậm hơn (phải hạ kiếm)
    if (isNitou && !isShoto) windup *= 0.9;                     // daito 1 tay nhanh hơn chút
    if (f.counterT > 0) windup *= 0.55;                          // phản đòn nhanh hơn
    if (f.feintBonusT > 0) windup *= 0.85;                       // sau feint đánh nhanh hơn
    // A31 osae: bị ghim kiếm thì men/tsuki triển khai chậm (diệt kĩ)
    if (f.osaePinnedT > 0 && (type === 'men' || type === 'tsuki')) windup *= 1.3;
    // A31 hiki-waza: đánh khi lùi ra từ tầm gần (tsubazeriai/chika)
    const isHiki = f.lastMove < 0 && m.dist() < 140 && type !== 'tsuki';
    if (isHiki) { windup *= 0.9; f.hikiCount++; }
    // A31 hikibana: đối thủ bị seme ép nâng kensen -> kote lộ
    const isHikibana = type === 'kote' && opp.reactKind === 'raise' && opp.reactT > 0;
    if (isHikibana) f.hikibanaCount++;
    windup *= tm(f);                                             // hệ số kiếm
    f.stamina = Math.max(0, f.stamina - s.cost);
    f.state = 'windup'; f.stateT = 0; f.stateDur = windup;
    f.strike = {
      type, windup, startT: m.timeSec,
      isCounter: f.counterT > 0,
      // Debana: đối thủ vừa khởi đòn, hoặc vừa khởi harai/maki (shikake)
      isDebana: (opp.state === 'windup' && opp.stateT < DEBANA_WINDOW * pm(f) * (isShoto ? 0.8 : 1))
        || (opp.state === 'semeTech' && opp.stateT < DEBANA_WINDOW * pm(f)),
      isHiki, isHikibana,
      counterTech: f.counterT > 0 ? f.counterTech : null,
      centerOff: opp.kensenOff,
      isShoto, isDaito: isNitou && !isShoto,
      feintBait: f.lastFeint || null,
      landed: false
    };
    if (f.counterT > 0) { f.parryCounter++; emit({ kind: 'counter', fighter: sideOf(f), type }); }
    f.counterT = 0; f.counterTech = null;
    f.strikesUsed[type]++;
    emit({ kind: 'strike', fighter: sideOf(f), type, kamae: f.kamae, windup });
    sound('whoosh', 0.7);
    return { ok: true, windup };
  };

  m.doFeint = function (f, type) {
    if (!canAct(f)) return { ok: false, reason: 'busy' };
    f.stamina = Math.max(0, f.stamina - 5);
    f.semeGauge = Math.max(0, f.semeGauge - 10);
    f.state = 'feint'; f.stateT = 0; f.stateDur = 0.38;
    f.feintBait = type; f.lastFeint = type;
    f.feintBonusT = 1.2;
    f.feintCount++;
    const opp = other(f);
    opp.composure = Math.max(0, opp.composure - 8);
    // A31: đòn giả kéo kensen đối thủ lệch về phía mục tiêu giả
    opp.kensenOff = Math.max(opp.kensenOff, 0.35);
    opp.kensenOffDir = type === 'do' ? -1 : 1;
    if (opp.isAI && opp.ai && !opp.ai.dummy) {
      const r = Math.random();
      if (r < 0.55) { opp.guardTarget = type; opp.guardT = 1.0; }
      else if (r < 0.8) { opp.ai.retreatT = 0.5; }
    }
    addFloater(f.x + f.dir * 60, FLOOR_Y - 190, 'Đòn giả!', '#a67c00', 20);
    emit({ kind: 'feint', fighter: sideOf(f), bait: type });
    sound('whoosh', 1);
    return { ok: true, feint: true };
  };

  /* A31 Harai 払い (Shift+Đỡ): gạt shinai đối thủ khỏi đường giữa rồi
     đánh ngay. Chỉ hiệu quả ở tầm hai kiếm chạm nhau (≤300); gạt hụt
     ở toma tự lộ suki. Phá được seme của đối thủ. */
  m.doHarai = function (f) {
    if (!canAct(f)) return { ok: false, reason: 'busy' };
    if (f.semeGauge < 15 && !semeHeld(f)) return { ok: false, reason: 'no-gauge' };
    if (f.stamina < 8) return { ok: false, reason: 'no-stamina' };
    const opp = other(f);
    f.stamina = Math.max(0, f.stamina - 8);
    f.semeGauge = Math.max(0, f.semeGauge - 15);
    f.state = 'semeTech'; f.semeTech = 'harai'; f.stateT = 0; f.stateDur = 0.34;
    f.haraiCount++;
    const hit = m.dist() <= 300 && opp.state !== 'hit' && opp.state !== 'zanshin';
    if (hit) {
      opp.kensenOff = 1; opp.kensenOffDir = m.rng() < 0.5 ? -1 : 1;
      opp.composure = Math.max(0, opp.composure - 10);
      opp.guardTarget = null; opp.guardT = 0;
      if (opp.state === 'seme') { // phá seme: người bị gạt lộ suki
        opp.state = 'idle'; opp.stateT = 0; opp.semeHoldT = 0; opp.sukiT = Math.max(opp.sukiT, 0.5);
        if (opp.ai) opp.ai.semeHeldAI = false;
      }
      f.counterT = 0.7; f.counterTech = 'harai';
      addFloater(opp.x, FLOOR_Y - 200, 'Harai! 払い — Gạt kiếm!', '#a67c00', 20);
      burst((f.x + opp.x) / 2, FLOOR_Y - 130, '#a67c00', 8);
      sound('clang', 0.9);
    } else {
      f.sukiT = Math.max(f.sukiT, 0.6);
      addFloater(f.x, FLOOR_Y - 190, 'Harai hụt — quá xa!', '#c0392b', 16);
      sound('whoosh', 0.6);
    }
    emit({ kind: 'harai', fighter: sideOf(f), hit });
    return { ok: true, hit };
  };

  /* A31 Maki 巻き (Shift+đi vòng): quấn kiếm quanh kiếm đối thủ, bước
     chéo chiếm đường giữa. Lệch tâm lâu hơn harai, tốn gauge hơn. */
  m.doMaki = function (f, side) {
    if (!canAct(f)) return { ok: false, reason: 'busy' };
    if (f.semeGauge < 20 && !semeHeld(f)) return { ok: false, reason: 'no-gauge' };
    if (f.stamina < 10) return { ok: false, reason: 'no-stamina' };
    const opp = other(f);
    f.stamina = Math.max(0, f.stamina - 10);
    f.semeGauge = Math.max(0, f.semeGauge - 20);
    f.state = 'semeTech'; f.semeTech = 'maki'; f.stateT = 0; f.stateDur = 0.42;
    f.makiSide = side || 1;
    f.makiCount++;
    const hit = m.dist() <= 280 && opp.state !== 'hit' && opp.state !== 'zanshin';
    if (hit) {
      f.x += f.dir * 18; // bước chéo vào khi quấn
      opp.kensenOff = Math.max(opp.kensenOff, 0.85);
      opp.kensenOffDir = f.makiSide;
      opp.composure = Math.max(0, opp.composure - 8);
      opp.guardTarget = null; opp.guardT = 0;
      f.counterT = 0.8; f.counterTech = 'maki';
      addFloater(opp.x, FLOOR_Y - 200, 'Maki! 巻き — Quấn kiếm!', '#a67c00', 20);
      burst((f.x + opp.x) / 2, FLOOR_Y - 130, '#a67c00', 8);
      sound('clang', 0.8);
    } else {
      f.sukiT = Math.max(f.sukiT, 0.6);
      addFloater(f.x, FLOOR_Y - 190, 'Maki hụt — quá xa!', '#c0392b', 16);
      sound('whoosh', 0.6);
    }
    emit({ kind: 'maki', fighter: sideOf(f), hit, side: f.makiSide });
    return { ok: true, hit };
  };

  m.doParry = function (f) {
    if (!canAct(f) || f.parryCd > 0) return { ok: false, reason: f.parryCd > 0 ? 'cooldown' : 'busy' };
    f.stamina = Math.max(0, f.stamina - 6);
    f.state = 'parry'; f.stateT = 0; f.stateDur = 0.32;
    // Cửa sổ đỡ 0.37s = tư thế 0.32s + 0.05s (1 frame tối đa): parry cùng
    // game-instant với lúc đòn khởi vẫn đỡ được, không thua race frame-boundary
    // (parryActive 0.32s bằng đúng windup men 0.32s nên hết đúng lúc resolve).
    f.parryActive = 0.37; f.parryCd = 0.9; f.parryStartT = m.timeSec;
    sound('whoosh', 0.5);
    return { ok: true };
  };

  m.doKamae = function (f) {
    if (!canAct(f)) return { ok: false, reason: 'busy' };
    // Nitou: khóa trong trận — không đổi thế (đã chọn 2 kiếm từ trước trận)
    if (f.style === 'nitou') {
      emit({ kind: 'locked', fighter: sideOf(f), type: 'kamae', reason: 'kamae-locked-nitou' });
      return { ok: false, reason: 'kamae-locked-nitou' };
    }
    const prev = f.kamae;
    f.kamae = f.kamae === 'chudan' ? 'jodan' : 'chudan';
    addFloater(f.x, FLOOR_Y - 180, f.kamae === 'jodan' ? 'Jodan 上段' : 'Chudan 中段', '#1f3a5f', 18);
    emit({ kind: 'kamae', fighter: sideOf(f), from: prev, to: f.kamae });
    sound('whoosh', 0.4);
    return { ok: true, kamae: f.kamae };
  };

  m.doKiai = function (f) {
    if (!canAct(f) || f.kiaiCd > 0) return { ok: false, reason: 'busy' };
    f.kiaiCd = 2.0;
    f.stamina = Math.max(0, f.stamina - 3);
    f.composure = clamp(f.composure + 6, 0, 100);
    f.semeGauge = clamp(f.semeGauge + 10, 0, 100);
    const opp = other(f);
    opp.composure = Math.max(0, opp.composure - 4);
    addFloater(f.x, FLOOR_Y - 190, 'KIAI! 気合', '#fffdf6', 24);
    burst(f.x, FLOOR_Y - 130, '#fffdf6', 6);
    emit({ kind: 'kiai', fighter: sideOf(f) });
    sound('kiai', 0.9);
    return { ok: true };
  };

  /* A31: phản ứng bị ép — composure qua ngưỡng 65/40 thì người bị ép
     buộc động (nâng kensen / lùi / guard), mỗi kiểu lộ một suki khác. */
  function pressureReaction(f, opp) {
    if (opp.reactCd > 0 || opp.state === 'hit' || opp.state === 'zanshin') return;
    const stage = opp.composure <= 40 ? 2 : (opp.composure <= 65 ? 1 : 0);
    if (stage <= opp.reactStage) return;
    opp.reactStage = stage;
    opp.reactCd = 2.2;
    let kind;
    if (opp.isAI && opp.ai && !opp.ai.dummy) {
      const r = m.rng(), rk = opp.ai.rankIdx;
      // Hạng thấp: nâng/lùi; hạng cao: guard đúng mục tiêu hơn
      if (rk >= 3) kind = r < 0.55 ? 'guard' : (r < 0.8 ? 'raise' : 'retreat');
      else if (rk >= 1) kind = r < 0.4 ? 'raise' : (r < 0.7 ? 'guard' : 'retreat');
      else kind = r < 0.5 ? 'raise' : 'retreat';
    } else {
      kind = 'raise'; // người chơi: kensen bị nâng, thấy rõ mình bị ép
    }
    opp.reactKind = kind;
    if (kind === 'raise') {
      opp.reactT = 0.9; opp.guardTarget = 'men'; opp.guardT = 0.9;
      addFloater(opp.x, FLOOR_Y - 205, 'Kensen bị nâng!', '#c0392b', 16);
    } else if (kind === 'retreat') {
      opp.reactT = 0.7;
      if (opp.ai) { opp.ai.retreatT = 0.5; }
      addFloater(opp.x, FLOOR_Y - 205, 'Bị ép lùi!', '#c0392b', 16);
    } else {
      opp.reactT = 1.0;
      opp.guardTarget = pickAttack(f, opp); opp.guardT = 1.0;
      addFloater(opp.x, FLOOR_Y - 205, 'Đỡ ' + STRIKES[opp.guardTarget].name + '!', '#c0392b', 16);
    }
    emit({ kind: 'pressure_react', fighter: sideOf(opp), by: sideOf(f), react: kind });
  }

  function updateSeme(f, opp, dt, mv) {
    const holding = semeHeld(f);
    if (holding && f.state === 'idle' && m.phase === 'fight' && !m.paused) {
      f.state = 'seme'; f.stateT = 0;
      f.semeCount++;
      emit({ kind: 'seme', fighter: sideOf(f) });
    }
    if (f.state === 'seme') {
      if (!holding) { f.state = 'idle'; f.stateT = 0; f.semeHoldT = 0; f.semeTech = null; return; }
      f.semeHoldT += dt;
      f.semeGauge = clamp(f.semeGauge + dt * 42, 0, 100);
      f.stamina = Math.max(0, f.stamina - dt * 6);
      const d = m.dist();
      const z = maaiZoneOf(d, f.kamae);
      let drain = (z === 'issoku' ? 16 : (z === 'chika' ? 12 : 8)) * (f.stamina < 25 ? 0.6 : 1)
        * (f.style === 'nitou' ? 1.3 : 1); // nitou seme mạnh hơn (2 kiếm ép 2 hướng)
      /* A31 Osae 押さえ: giữ seme + tiến ở tầm gần = đè/ghim kiếm đối
         thủ xuống, ép thân đẩy lùi (tai-atari ở tsubazeriai). */
      const osae = mv > 0 && d < 170;
      if (osae) {
        if (f.semeTech !== 'osae') {
          f.semeTech = 'osae'; f.osaeCount++;
          addFloater(opp.x, FLOOR_Y - 200, 'Osae! 押さえ — Ghim kiếm!', '#a67c00', 18);
          emit({ kind: 'osae', fighter: sideOf(f) });
          sound('clang', 0.5);
        }
        drain *= 1.6;
        opp.kensenOff = Math.max(opp.kensenOff, 0.7);
        opp.kensenOffDir = 1;
        opp.osaePinnedT = 0.25;
        opp.x += f.dir * 22 * dt; // tai-atari đẩy lùi về jogai
      } else if (f.semeTech === 'osae') {
        f.semeTech = null;
      }
      /* A31 seme bằng chân: tiến khi giữ seme = nhịp bước okuri-ashi,
         mỗi nhịp một xung ép (không trượt liên tục). */
      if (mv > 0) {
        f.semeStepT += dt;
        if (f.semeStepT >= 0.45) {
          f.semeStepT = 0;
          opp.composure = Math.max(0, opp.composure - 3);
          f.semeDealt += 3;
          sound('step', 0.4);
        }
      } else f.semeStepT = 0;
      const clash = opp.state === 'seme' ? 0.45 : 1;
      opp.composure = Math.max(0, opp.composure - drain * clash * dt);
      f.semeDealt += drain * clash * dt;
      pressureReaction(f, opp);
      if (f.semeHoldT > 2.5) {
        f.state = 'idle'; f.stateT = 0; f.semeHoldT = 0; f.semeTech = null;
        f.semeGauge = 0; f.sukiT = 1.2; f.composure = Math.max(0, f.composure - 12);
        addFloater(f.x, FLOOR_Y - 180, 'Suki! 隙 — Lộ sơ hở!', '#c0392b', 18);
        emit({ kind: 'suki', fighter: sideOf(f) });
      }
      if (opp.composure <= 0 && opp.kuzushiT <= 0) {
        opp.kuzushiT = 1.5;
        opp.composure = 55;
        opp.kuzushiCount++;
        addFloater(opp.x, FLOOR_Y - 190, 'Kuzushi! 崩し — Mất thế!', '#c0392b', 22);
        emit({ kind: 'kuzushi', fighter: sideOf(opp), by: sideOf(f) });
        sound('kiai', 0.5);
      }
    }
  }

  function strikeRange(f, type) {
    // Shoto (nitou kote/tsuki): CHỈ tầm gần chika-ma (≤130), không +fumikomi.
    if (f.style === 'nitou' && (type === 'kote' || type === 'tsuki')) return 130;
    let r = STRIKES[type].range;
    if (f.fumikomiT > 0) r += 70;
    if (f.strike && f.strike.isHiki) r += 40; // hiki-waza đánh khi lùi vẫn tới
    if (f.kamae === 'jodan' && type === 'men') r += 40; // katate-men tầm xa hơn
    return r;
  }
  m.strikeRange = strikeRange;

  function resolveStrike(att, def) {
    const st = att.strike;
    if (!st || st.landed) return;
    st.landed = true;
    const s = STRIKES[st.type];
    const d = m.dist();
    const inRange = d <= strikeRange(att, st.type);

    if (m.mode === 'training' && def === P2) {
      m.trainingTotal++;
      if (inRange) {
        m.trainingHits++;
        def.hitFlash = 0.3; def.state = 'hit'; def.stateT = 0; def.stateDur = 0.4;
        addFloater(def.x, FLOOR_Y - 190, s.label + ' — Trúng! Đúng tầm.', '#a67c00', 18);
        sound('snap', 1);
        burst(def.x + def.dir * -20, FLOOR_Y - 120, '#a67c00', 10);
      } else {
        addFloater(att.x, FLOOR_Y - 190, 'Hụt — quá xa (Toma)!', '#c0392b', 18);
        sound('whoosh', 0.5);
      }
      att.state = 'recover'; att.stateT = 0; att.stateDur = inRange ? 0.4 : 0.7;
      att.whiffPunishable = !inRange;
      emit({ kind: 'training_hit', fighter: sideOf(att), type: st.type, hit: inRange });
      return;
    }

    // 1) Đối thủ đang parry đúng lúc -> bị gạt
    if (def.parryActive > 0 && def.state === 'parry') {
      // Cửa sổ phản đòn 0.8s x perfectMult kiếm; jodan parry yếu x0.6;
      // nitou (shoto) parry mạnh x1.5 (1.2s) — cơ chế A6, chừa sẵn.
      let win = COUNTER_WINDOW * pm(def);
      if (def.kamae === 'jodan') win *= 0.6;
      if (def.kamae === 'nitou') win *= 1.5;
      /* A31 Uchi-otoshi 撃ち落とし: đỡ đúng nhịp muộn (đòn đối thủ đã
         qua 55% windup, mình vừa bấm đỡ) -> đánh rơi kiếm họ. */
      const uchiOtoshi = st.windup > 0 && def.parryStartT !== undefined
        && (def.parryStartT - st.startT) > st.windup * 0.55;
      if (uchiOtoshi) {
        win *= 1.35;
        att.kensenOff = Math.max(att.kensenOff, 0.9);
        def.uchiotoshiCount++;
        def.counterTech = 'uchi-otoshi';
        addFloater(def.x, FLOOR_Y - 205, 'Uchi-otoshi! 撃ち落とし', '#a67c00', 19);
      }
      def.counterT = win;
      def.parrySuccess++;
      att.composure = Math.max(0, att.composure - 10);
      att.state = 'recover'; att.stateT = 0;
      att.stateDur = (uchiOtoshi ? 0.85 : 0.7) * tm(att);
      // A17: chỉ hiện bigText Blocking! ở game.js, không thêm floater trùng.
      emit({ kind: 'parry', fighter: sideOf(def), by: sideOf(att), counterWindow: win, tech: uchiOtoshi ? 'uchi-otoshi' : null });
      sound('clang', 1);
      burst(att.x + att.dir * 70, FLOOR_Y - 120, '#1f3a5f', 8);
      return;
    }
    // 2) Đánh đồng thời (ai-uchi)
    if (def.state === 'windup' && def.strike && Math.abs(def.strike.startT - st.startT) < 0.12) {
      def.state = 'recover'; def.stateT = 0; def.stateDur = 0.5 * tm(def); def.strike = null;
      att.state = 'recover'; att.stateT = 0; att.stateDur = 0.5 * tm(att);
      addFloater((att.x + def.x) / 2, FLOOR_Y - 210, 'Ai-uchi! 相打ち — Không điểm', '#fffdf6', 20);
      emit({ kind: 'aiuchi', fighters: [sideOf(att), sideOf(def)] });
      sound('clang', 0.8); sound('snap', 0.6);
      return;
    }
    // 3) Hụt tầm
    if (!inRange) {
      att.state = 'recover'; att.stateT = 0; att.stateDur = (s.recover + 0.35) * tm(att);
      att.whiffPunishable = true;
      addFloater(att.x, FLOOR_Y - 190, 'Hụt!', '#c0392b', 16);
      emit({ kind: 'whiff', fighter: sideOf(att), type: st.type });
      return;
    }
    // 3b) Luật shoto (FIK): đòn shoto chỉ tính điểm khi đang khống chế
    // kiếm đối thủ bằng daito — trong game: vừa parry thành công (counter)
    // hoặc đối thủ đang kuzushi; ở tsubazeriai (d<90) KHÔNG bao giờ tính.
    if (st.isShoto) {
      if (d < TSUBA_DIST) {
        att.state = 'recover'; att.stateT = 0; att.stateDur = s.recover * tm(att);
        addFloater(att.x, FLOOR_Y - 190, 'Shoto — Không điểm', '#c0392b', 16);
        emit({ kind: 'nopoint', fighter: sideOf(att), type: st.type, reason: 'shoto-tsubazeriai' });
        return;
      }
      if (!st.isCounter && def.kuzushiT <= 0) {
        att.state = 'recover'; att.stateT = 0; att.stateDur = s.recover * tm(att);
        addFloater(att.x, FLOOR_Y - 190, 'Shoto — Không điểm', '#c0392b', 16);
        emit({ kind: 'nopoint', fighter: sideOf(att), type: st.type, reason: 'shoto-no-control' });
        return;
      }
    }
    // 4) Tính tỉ lệ trúng
    let chance = s.hit;
    if (def.sukiT > 0) chance += 0.25;
    if (st.isHiki) chance += 0.15;
    // A31 đường giữa: người đỡ mất tâm thì hở, người đánh mất tâm thì yếu
    chance += 0.30 * def.kensenOff;
    if (att.kensenOff > 0.5) chance -= 0.15;
    if (att.feintBonusT > 0 && st.feintBait && st.type !== st.feintBait) chance += 0.35;
    if (def.guardTarget === st.type && def.kensenOff <= 0.6) chance -= 0.45;
    if (def.guardTarget && def.guardTarget !== st.type) chance += 0.25;
    if (att.kamae === 'jodan' && st.type === 'men') chance += 0.10;
    if (def.kamae === 'jodan' && (st.type === 'kote' || st.type === 'do')) chance += 0.15;
    if (def.kamae === 'jodan' && st.type === 'men') chance -= 0.15; // men mình khó bị đánh
    if (st.type === 'tsuki' && def.kamae === 'jodan') chance -= 0.10;
    if (att.stamina < 25) chance -= 0.15;
    if (def.composure < 30) chance += 0.15;
    if (maaiZoneOf(d, att.kamae) === 'chika' && (st.type === 'kote' || st.type === 'tsuki')) chance += 0.08;
    if (att.fumikomiT > 0) chance += 0.10;
    // Sàn tỉ lệ áp cuối: counter/debana/hikibana/kuzushi không bị guard trừ ngược
    if (st.isCounter) chance = Math.max(chance, 0.95);
    if (st.isDebana) chance = Math.max(chance, 0.95);
    if (st.isHikibana) chance = Math.max(chance, 0.92);
    if (def.kuzushiT > 0) chance = 1;
    chance = clamp(chance, 0.05, 1);

    if (m.rng() < chance) {
      scoreIppon(att, def, st);
    } else {
      def.composure = Math.max(0, def.composure - 6);
      att.composure = Math.max(0, att.composure - 4);
      att.state = 'recover'; att.stateT = 0; att.stateDur = s.recover * tm(att);
      // A17: chỉ bigText No point ở game.js, không floater trùng.
      emit({ kind: 'blocked', fighter: sideOf(def), by: sideOf(att), type: st.type });
      sound('clang', 0.7);
      burst(att.x + att.dir * 80, FLOOR_Y - 120, '#1f3a5f', 6);
    }
  }

  function scoreIppon(att, def, st) {
    const s = STRIKES[st.type];
    let label = '';
    if (st.feintBait && st.feintBait !== st.type) label += STRIKES[st.feintBait].name + ' đòn giả → ';
    else if (st.feintBait) label += 'Đòn giả → ';
    if (st.counterTech === 'harai') label += 'Harai-';
    else if (st.counterTech === 'maki') label += 'Maki-';
    else if (st.counterTech === 'uchi-otoshi') label += 'Uchi-otoshi → ';
    if (st.isHikibana) label += 'Hikibana-';
    if (st.isHiki) label += 'Hiki-';
    if (st.isDebana) label += 'Debana-';
    if (st.isCounter && !st.counterTech) label += 'Kaeshi-';
    label += s.label + ' Ippon!';
    // Phân loại PERFECT: counter (kaeshi) / debana / kuzushi
    const perfectKind = st.isCounter ? 'counter' : (st.isDebana ? 'debana' : (st.isHikibana ? 'hikibana' : (def.kuzushiT > 0 ? 'kuzushi' : null)));
    att.score++;
    att.state = 'zanshin'; att.stateT = 0; att.stateDur = 2.2;
    def.state = 'hit'; def.stateT = 0; def.stateDur = 2.2;
    def.hitFlash = 0.5;
    def.composure = Math.max(0, def.composure - 25);
    m.ipponLog.push(label + ' (' + att.name + ')');
    burst(def.x + def.dir * -10, FLOOR_Y - 120, '#a67c00', 18);
    sound('snap', 1); sound('kiai', 1); sound('taiko', 1);
    m.phase = 'ippon'; m.phaseT = 0;
    emit({
      kind: 'ippon', fighter: sideOf(att), type: st.type, label,
      perfect: !!perfectKind, perfectKind,
      score: [P1.score, P2.score]
    });
    banner('IPPON! 一本', label, 'gold', 2000);
  }
  m.scoreIppon = scoreIppon;

  function checkJogai(f, opp) {
    if (m.phase !== 'fight') return;
    if (f.jogaiCd > 0) return;
    if (f.x < COURT_L || f.x > COURT_R) {
      f.hansoku++;
      f.jogaiCd = 1.5;
      f.x = clamp(f.x, COURT_L + 20, COURT_R - 20);
      if (f.hansoku >= 2) {
        banner('HANSOKU! 反則', f.name + ' ra ngoài sân lần 2 — ' + opp.name + ' được 1 ippon', 'red', 1800);
        opp.score++;
        m.ipponLog.push('Hansoku (jogai) — ' + opp.name);
        emit({ kind: 'ippon', fighter: sideOf(opp), type: 'hansoku', label: 'Hansoku Ippon!', perfect: false, perfectKind: null, score: [P1.score, P2.score] });
        emit({ kind: 'hansoku', fighter: sideOf(f), count: 2 });
        m.phase = 'ippon'; m.phaseT = 0;
        opp.state = 'zanshin'; opp.stateT = 0; opp.stateDur = 2.0;
        f.state = 'idle'; f.stateT = 0;
        sound('taiko', 0.8);
      } else {
        banner('Jogai! 場外', f.name + ' bước ra ngoài sân — Hansoku 1/2', 'red', 1400);
        emit({ kind: 'hansoku', fighter: sideOf(f), count: 1 });
        sound('kiai', 0.4);
      }
    }
  }

  function aiThink(f, opp, dt) {
    const ai = f.ai;
    if (!ai || ai.dummy) return;
    ai.thinkT -= dt;
    if (ai.thinkT > 0) return;
    ai.thinkT = 0.12;
    const r = ai.rank;
    const d = m.dist();
    const z = maaiZoneOf(d, f.kamae);

    if (f.state === 'seme') {
      if (ai.feintDelay > 0) {
        ai.feintDelay -= 0.12;
        if (ai.feintDelay <= 0) {
          m.doFeint(f, ai.feintBaitStored);
          ai.feintT = 0.5;
        }
        return;
      }
      if (ai.semeT > 0) { ai.semeT -= 0.12; return; }
      f.semeHeldAI = false;
      // A31: nhả seme bằng harai/maki giành đường giữa (5 Kyu / 1 Dan+)
      if (!ai.feintPlan && ai.rankIdx >= 1 && f.semeGauge >= 15 && Math.random() < 0.35) {
        if (ai.rankIdx >= 3 && Math.random() < 0.4) m.doMaki(f, Math.random() < 0.5 ? -1 : 1);
        else m.doHarai(f);
        ai.attackCd = rand(0.4, 0.8);
        return;
      }
      // A31 seme-dụ oji (3 Dan): ép ngắn rồi nhả, chờ đỡ phản đòn
      if (ai.rankIdx >= 4 && !ai.feintPlan && Math.random() < 0.3) {
        ai.attackCd = rand(0.5, 0.9);
        return;
      }
      if (ai.feintPlan) {
        const t = ai.feintPlan; ai.feintPlan = null;
        m.doStrike(f, t);
      } else if (Math.random() < 0.85) {
        m.doStrike(f, pickAttack(f, opp));
      }
      return;
    }
    if (ai.feintT > 0) {
      ai.feintT -= 0.12;
      if (ai.feintT <= 0) {
        if (f.state === 'idle' && ai.feintPlan) m.doStrike(f, ai.feintPlan);
        ai.feintPlan = null;
      }
      return;
    }
    if (ai.retreatT > 0) { ai.retreatT -= 0.12; f.moveDir = -1; return; }

    // 1) Parry theo thời gian phản ứng của hạng
    if (opp.state === 'windup' && opp.strike) {
      const age = opp.stateT;
      if (age > r.reaction * 0.5 && age < r.reaction + 0.25 && Math.random() < r.parry && f.parryCd <= 0) {
        m.doParry(f);
        return;
      }
    }
    // 2) Trừng phạt đòn hụt
    if (opp.whiffPunishable && opp.state === 'recover' && d <= 300 && Math.random() < r.punish) {
      opp.whiffPunishable = false;
      m.doStrike(f, pickAttack(f, opp));
      return;
    }
    // 3) Đối thủ mất thế / lộ sơ hở -> tấn công ngay
    if ((opp.kuzushiT > 0 || opp.sukiT > 0) && d <= 300) {
      m.doStrike(f, pickAttack(f, opp));
      return;
    }
    // 3b) A31 repertoire seme theo hạng (SEME-STUDY §3.4)
    if (f.state === 'idle' && z !== 'toma') {
      // Hikibana-kote: người chơi bị ép nâng kensen (1 Dan trở lên dùng chắc tay)
      if (ai.rankIdx >= 2 && opp.reactKind === 'raise' && opp.reactT > 0 && d <= 260) {
        m.doStrike(f, 'kote'); return;
      }
      // Hiki-waza từ tsubazeriai: lùi ra đánh men/do
      if (ai.rankIdx >= 2 && d < 110 && Math.random() < 0.4) {
        f.moveDir = -1; f.lastMove = -1; ai.moveT = 0.35;
        m.doStrike(f, Math.random() < 0.6 ? 'men' : 'do'); return;
      }
      // Harai phá seme người chơi / giành đường giữa (5 Kyu trở lên)
      if (ai.rankIdx >= 1 && (opp.state === 'seme' || Math.random() < 0.10)
          && f.semeGauge >= 15 && f.parryCd <= 0) {
        if (m.doHarai(f).ok) { ai.attackCd = rand(0.4, 0.8); return; }
      }
      // Maki đổi góc (1 Dan trở lên)
      if (ai.rankIdx >= 3 && Math.random() < 0.08 && f.semeGauge >= 20) {
        if (m.doMaki(f, Math.random() < 0.5 ? -1 : 1).ok) { ai.attackCd = rand(0.4, 0.8); return; }
      }
      // Osae: áp sát chika thì giữ seme + tiến ghim kiếm (1 Kyu trở lên)
      if (ai.rankIdx >= 2 && d < 170 && Math.random() < 0.35 && f.stamina > 30) {
        f.semeHeldAI = true; ai.semeT = rand(0.7, 1.2); f.moveDir = 1; ai.moveT = 1.0;
        return;
      }
    }
    // 4) Thế thủ mình thấp -> lùi lấy lại thế
    if (f.composure < 30 && Math.random() < 0.6) { f.moveDir = -1; ai.moveT = 0.4; return; }
    // 5) Quản lý khoảng cách
    if (d > 290) { f.moveDir = 1; return; }
    if (d < 110 && Math.random() < 0.5) { f.moveDir = -1; ai.moveT = 0.3; return; }
    // Jodan (từ 1 Dan trở lên): thỉnh thoảng chuyển sang jodan ép katate-men
    // — nitou không đổi thế (đã khóa) nên bỏ qua.
    if (ai.rankIdx >= 3 && f.style !== 'nitou' && f.state === 'idle' && z === 'issoku' && Math.random() < 0.03) {
      m.doKamae(f);
      return;
    }
    if (f.kamae === 'jodan' && Math.random() < 0.05) { m.doKamae(f); return; }
    // 6) Seme rồi đánh
    ai.attackCd -= 0.12;
    if (ai.attackCd <= 0 && z !== 'toma') {
      ai.attackCd = rand(0.9, 2.2) / r.aggression;
      if (Math.random() < r.seme && f.stamina > 30) {
        f.semeHeldAI = true; ai.semeT = rand(0.6, 1.4);
        if (Math.random() < r.feint) {
          const bait = pickAttack(f, opp);
          let real = pickAttack(f, opp);
          if (real === bait) real = bait === 'men' ? 'kote' : 'men';
          ai.feintPlan = real;
          ai.feintBaitStored = bait;
          ai.feintDelay = 0.25;
          ai.semeT = 0.35;
        }
        return;
      }
      if (Math.random() < r.feint * 0.5 && f.stamina > 20) {
        const bait = pickAttack(f, opp);
        let real = pickAttack(f, opp);
        if (real === bait) real = bait === 'men' ? 'kote' : 'men';
        f.semeGauge = 30;
        m.doFeint(f, bait);
        ai.feintPlan = real; ai.feintT = 0.45;
        return;
      }
      m.doStrike(f, pickAttack(f, opp));
      return;
    }
    if (Math.random() < 0.15) f.moveDir = Math.random() < 0.5 ? 1 : -1;
    else if (ai.moveT <= 0) f.moveDir = 0;
  }
  m.aiThink = aiThink;

  function updateFighter(f, opp, dt, isPlayerControlled) {
    f.parryCd = Math.max(0, f.parryCd - dt);
    f.parryActive = Math.max(0, f.parryActive - dt);
    f.counterT = Math.max(0, f.counterT - dt);
    f.kuzushiT = Math.max(0, f.kuzushiT - dt);
    f.sukiT = Math.max(0, f.sukiT - dt);
    f.feintBonusT = Math.max(0, f.feintBonusT - dt);
    f.guardT = Math.max(0, f.guardT - dt);
    if (f.guardT <= 0) f.guardTarget = null;
    f.fumikomiT = Math.max(0, f.fumikomiT - dt);
    f.kiaiCd = Math.max(0, f.kiaiCd - dt);
    f.jogaiCd = Math.max(0, f.jogaiCd - dt);
    f.hitFlash = Math.max(0, f.hitFlash - dt);
    if (f.feintBonusT <= 0) f.lastFeint = null;
    // A31: hồi đường giữa + hết phản ứng bị ép
    f.reactT = Math.max(0, f.reactT - dt);
    f.reactCd = Math.max(0, f.reactCd - dt);
    f.osaePinnedT = Math.max(0, f.osaePinnedT - dt);
    if (f.reactT <= 0) f.reactKind = null;
    if (f.composure > 75) f.reactStage = 0;
    if (f.osaePinnedT <= 0 && f.state !== 'windup' && f.state !== 'strike' && f.state !== 'hit') {
      const rec = (f.composure < 30 ? 0.3 : 0.55) * dt;
      f.kensenOff = Math.max(0, f.kensenOff - rec);
    }

    const regen = f.state === 'idle' ? 9 : 5;
    f.stamina = clamp(f.stamina + regen * dt, 0, 100);
    if (f.kuzushiT <= 0) f.composure = clamp(f.composure + 1.5 * dt, 0, 100);
    if (f.state !== 'seme') f.semeGauge = clamp(f.semeGauge - dt * 25, 0, 100);

    if (m.phase === 'fight') f.kamaeTime[f.kamae] = (f.kamaeTime[f.kamae] || 0) + dt;

    let mv = 0;
    if (isPlayerControlled) {
      mv = f === P1 ? m.input.p1Move : m.input.p2Move;
    } else if (f.isAI && f.ai) {
      if (f.ai.moveT > 0) f.ai.moveT -= dt;
      mv = f.moveDir || 0;
    }
    f.lastMove = mv;
    updateSeme(f, opp, dt, mv);
    if (mv > 0) f.moveFwdT += dt;
    else if (mv < 0) f.moveBackT += dt;
    const speed = 150 * (f.ai ? f.ai.rank.speed : 1) * (f.style === 'nitou' ? 0.92 : 1); // nitou chậm hơn chút (cầm 2 kiếm)
    if (f.dashT > 0) {
      f.dashT -= dt;
      f.x += f.dashDir * 430 * dt;
    } else if ((f.state === 'idle' || f.state === 'seme') && mv !== 0) {
      f.x += mv * f.dir * speed * dt * (f.state === 'seme' ? 0.35 : 1);
      if (Math.random() < dt * 3) sound('step', 0.25);
    }
    const minD = 55;
    if (f === P1 && P2.x - P1.x < minD) P1.x = P2.x - minD;
    if (f === P2 && P2.x - P1.x < minD) P2.x = P1.x + minD;
    f.x = clamp(f.x, COURT_L - 40, COURT_R + 40);
    checkJogai(f, opp);

    f.stateT += dt;
    switch (f.state) {
      case 'windup': {
        if (f.stateT >= f.stateDur) {
          f.state = 'strike'; f.stateT = 0; f.stateDur = 0.22;
          if (f.fumikomiT > 0) f.x += f.dir * 26;
          sound('whoosh', 0.9);
          resolveStrike(f, opp);
        }
        break;
      }
      case 'strike': {
        if (f.stateT >= f.stateDur) {
          f.state = 'recover'; f.stateT = 0;
          f.stateDur = (f.strike ? STRIKES[f.strike.type].recover : 0.4) * tm(f);
        }
        break;
      }
      case 'recover': {
        if (f.stateT >= f.stateDur) { f.state = 'idle'; f.stateT = 0; f.whiffPunishable = false; }
        break;
      }
      case 'parry': case 'feint': case 'hit': case 'zanshin': case 'semeTech': {
        if (f.state === 'semeTech' && f.stateT >= f.stateDur) f.semeTech = null;
        if (f.stateT >= f.stateDur) { f.state = 'idle'; f.stateT = 0; }
        break;
      }
      case 'bow': break;
      default: break;
    }
  }

  function updateFloaters(dt) {
    for (let i = m.floaters.length - 1; i >= 0; i--) {
      const fl = m.floaters[i];
      fl.life -= dt; fl.y -= 28 * dt;
      if (fl.life <= 0) m.floaters.splice(i, 1);
    }
    for (let i = m.particles.length - 1; i >= 0; i--) {
      const p = m.particles[i];
      p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt;
      if (p.life <= 0) m.particles.splice(i, 1);
    }
  }

  m.step = function (dt, input) {
    if (input) m.input = Object.assign(m.input, input);
    dt = Math.min(0.05, dt);
    m.timeSec += dt;
    if (m.phase === 'menu' || m.phase === 'over') {
      P1.state = 'idle'; P2.state = 'idle';
      updateFloaters(dt);
      return;
    }
    if (m.paused) return;

    if (m.phase === 'rei') {
      m.phaseT += dt;
      if (m.phaseT > 1.2) {
        m.phase = 'fight'; m.phaseT = 0;
        P1.state = 'idle'; P2.state = 'idle';
        banner('Hajime! 始め', m.encho ? 'Encho — Ippon đầu tiên thắng!' : 'Sanbon-shobu — 2 ippon thắng', '', 1000);
        sound('taiko', 0.7);
        emit({ kind: 'phase', phase: 'fight' });
      }
      updateFloaters(dt);
      return;
    }
    if (m.phase === 'ippon') {
      m.phaseT += dt;
      updateFighter(P1, P2, dt, false);
      updateFighter(P2, P1, dt, false);
      updateFloaters(dt);
      if (m.phaseT > 2.2) {
        if (P1.score >= 2 || P2.score >= 2) {
          endMatch(P1.score >= 2 ? P1 : P2, 'ippon',
            P1.score >= 2 ? 'Bạn thắng ' + P1.score + ' — ' + P2.score + '!' : 'Đối thủ thắng ' + P2.score + ' — ' + P1.score + '.');
          return;
        }
        resetPositions();
        m.phase = 'rei'; m.phaseT = 0;
        P1.state = 'bow'; P2.state = 'bow';
        banner('Hajime! 始め', '', '', 900);
        emit({ kind: 'phase', phase: 'rei' });
      }
      return;
    }
    if (m.phase !== 'fight') { updateFloaters(dt); return; }

    if (m.mode !== 'training') {
      m.time -= dt;
      if (m.time <= 0) {
        if (!m.encho && P1.score !== P2.score) {
          endMatch(P1.score > P2.score ? P1 : P2, 'time',
            'Hết giờ — tỉ số ' + P1.score + ' — ' + P2.score + '.');
          return;
        }
        if (!m.encho) {
          m.encho = true; m.time = ENCHO_TIME;
          banner('ENCHO! 延長', 'Hiệp phụ — Ippon đầu tiên thắng!', 'red', 1800);
          sound('taiko', 1);
          emit({ kind: 'phase', phase: 'encho' });
        } else {
          const s1 = P1.stamina + P1.composure + P1.semeDealt * 0.5;
          const s2 = P2.stamina + P2.composure + P2.semeDealt * 0.5;
          if (Math.abs(s1 - s2) < 1) {
            endMatch(null, 'draw', 'Hikiwake — hòa. Trọng tài xử hòa, đấu lại nhé!');
          } else {
            endMatch(s1 > s2 ? P1 : P2, 'hantei',
              'Hết encho — trọng tài xử thắng theo thế trận (thể lực + thế thủ + seme).');
          }
          return;
        }
      }
    }

    if (P2.isAI && P2.ai && m.mode !== '2p') aiThink(P2, P1, dt);
    updateFighter(P1, P2, dt, true);
    updateFighter(P2, P1, dt, m.mode === '2p');
    updateFloaters(dt);
  };

  m.getState = function () {
    return {
      phase: m.phase, time: m.time, encho: m.encho,
      score: [P1.score, P2.score],
      names: [P1.name, P2.name], kamae: [P1.kamae, P2.kamae],
      dist: m.dist(), zone: m.maaiZone(),
      x: [P1.x, P2.x], state: [P1.state, P2.state]
    };
  };

  return m;
}

return {
  STRIKES, RANKS, AI_NAMES, AI_NITOU, TSUBA_DIST, MATCH_TIME, ENCHO_TIME,
  W, H, FLOOR_Y, COURT_L, COURT_R, START_DIST,
  COUNTER_WINDOW, DEBANA_WINDOW, DEFAULT_SWORD,
  makeFighter, makeAI, pickAttack,
  // aiThink sống trong closure của createMatch (cần match) — export
  // dạng wrapper nhận match làm tham số đầu.
  aiThink: function (match, f, opp, dt) { return match.aiThink(f, opp, dt); },
  issokuRange, maaiZoneOf, maaiLabelOf,
  createMatch
};
});
