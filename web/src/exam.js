// Thi lên đai: luật chép từ ban-cu/study.js (LEVELS, DIFFS, poolFor, finish, danEligibility).
export const LEVELS = [
  { id: "6kyu", name: "6 Kyu", kanji: "六級", kind: "kyu", minutes: 5, nq: 5 },
  { id: "5kyu", name: "5 Kyu", kanji: "五級", kind: "kyu", minutes: 10, nq: 10 },
  { id: "4kyu", name: "4 Kyu", kanji: "四級", kind: "kyu", minutes: 10, nq: 10 },
  { id: "3kyu", name: "3 Kyu", kanji: "三級", kind: "kyu", minutes: 10, nq: 10 },
  { id: "2kyu", name: "2 Kyu", kanji: "二級", kind: "kyu", minutes: 10, nq: 10 },
  { id: "1kyu", name: "1 Kyu", kanji: "一級", kind: "kyu", minutes: 10, nq: 10 },
  { id: "1dan", name: "1 Dan", kanji: "初段", kind: "dan", minutes: 15, nq: 10 },
  { id: "2dan", name: "2 Dan", kanji: "二段", kind: "dan", minutes: 15, nq: 10 },
  { id: "3dan", name: "3 Dan", kanji: "三段", kind: "dan", minutes: 15, nq: 10 },
  { id: "4dan", name: "4 Dan", kanji: "四段", kind: "dan", minutes: 15, nq: 10 },
  { id: "5dan", name: "5 Dan", kanji: "五段", kind: "dan", minutes: 15, nq: 10 },
];
export const DIFFS = [
  { id: "easy", name: "Sơ cấp", kanji: "初級", n: 10, minutes: 10, points: 10, pool: "Pool kyu · 30 câu" },
  { id: "medium", name: "Trung cấp", kanji: "中級", n: 20, minutes: 20, points: 20, pool: "Kyu + 1–3 Dan · 54 câu" },
  { id: "hard", name: "Cao cấp", kanji: "上級", n: 30, minutes: 30, points: 30, pool: "Toàn bộ 70 câu" },
];
export const DAN_POINTS = { "1dan": 100, "2dan": 200, "3dan": 350, "4dan": 500, "5dan": 700 };
const PASS_PCT = 70;
export const needed = (n) => Math.ceil((n * PASS_PCT) / 100);

function shuffle(a, rnd) {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; }
  return x;
}

// Đề: cấp thì câu của cấp đó, thiếu thì bù cấp dưới (dan bù đúng 2 câu dưới);
// độ khó thì theo pool của ban-cu. Đáp án đảo chỗ, answer trỏ lại đáp án đúng.
export function makeExam(questions, sel, rnd = Math.random) {
  let pool, n;
  if (sel.diff) {
    const df = DIFFS.find((d) => d.id === sel.diff);
    n = df.n;
    pool = sel.diff === "easy" ? questions.filter((q) => q.level.endsWith("kyu"))
      : sel.diff === "medium" ? questions.filter((q) => q.level.endsWith("kyu") || ["1dan", "2dan", "3dan"].includes(q.level))
      : questions;
    pool = shuffle(pool, rnd).slice(0, n);
  } else {
    const lv = LEVELS.find((l) => l.id === sel.level);
    n = lv.nq;
    const lower = LEVELS.slice(0, LEVELS.findIndex((l) => l.id === lv.id)).map((l) => l.id);
    const own = shuffle(questions.filter((q) => q.level === lv.id), rnd);
    const below = shuffle(questions.filter((q) => lower.includes(q.level)), rnd);
    pool = shuffle(own.concat(below.slice(0, lv.kind === "dan" ? 2 : Math.max(0, lv.nq - own.length))), rnd).slice(0, lv.nq);
  }
  const items = pool.map((q) => {
    const opts = shuffle(q.options.map((text, i) => ({ text, correct: i === q.answer })), rnd);
    return { ...q, options: opts.map((o) => o.text), answer: opts.findIndex((o) => o.correct) };
  });
  return { items, n };
}

const day = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");

// Cửa thi: kyu cần đỗ cấp trước; dan thêm điểm học và chỉ mở Chủ nhật.
export function gate(save, levelId, now = new Date()) {
  const i = LEVELS.findIndex((l) => l.id === levelId);
  if (i < 0) return { ok: false, reason: "Không có cấp này" };
  const lv = LEVELS[i], s = save.study;
  if (i > 0 && !s.passed[LEVELS[i - 1].id]) return { ok: false, reason: "Cần đỗ " + LEVELS[i - 1].name + " trước" };
  if (lv.kind === "dan") {
    if (s.studyPoints < DAN_POINTS[lv.id]) return { ok: false, reason: "Cần " + DAN_POINTS[lv.id] + " điểm học (đang có " + s.studyPoints + ")" };
    if (now.getDay() !== 0) return { ok: false, reason: "Kì thi dan mở Chủ nhật" };
    if (s.danFail && s.danFail.levelId === lv.id && s.danFail.weekId === day(now)) return { ok: false, reason: "Đã trượt kì này — đợi Chủ nhật sau" };
  }
  return { ok: true };
}

// Chấm xong ghi vào bản lưu: đỗ cấp ghi passed, điểm hạng chỉ cộng lần đỗ đầu
// (kyu 15, dan 30); đề độ khó cộng điểm học, lần đầu thêm điểm hạng, đỗ lại +2.
export function finishExam(save, sel, { right, total }, now = new Date()) {
  const passed = right >= needed(total);
  const s = save.study;
  let rankDelta = 0;
  const awardOnce = (key, points) => {
    if (s.rankAwarded[key]) return 0;
    s.rankAwarded[key] = true;
    save.points.total = Math.max(0, save.points.total + points);
    save.points.study += points;
    return points;
  };
  if (sel.level) {
    const lv = LEVELS.find((l) => l.id === sel.level);
    if (passed) {
      const first = !s.passed[lv.id];
      s.passed[lv.id] = { name: save.fighter?.name ?? "", score: right, date: day(now) };
      if (first) rankDelta += awardOnce("level-" + lv.id, lv.kind === "dan" ? 30 : 15);
    } else if (lv.kind === "dan") {
      s.danFail = { levelId: lv.id, weekId: day(now) };
    }
  } else if (sel.diff) {
    const df = DIFFS.find((d) => d.id === sel.diff);
    if (passed) {
      const first = !s.diffPass[df.id];
      s.studyPoints += df.points;
      s.diffPass[df.id]++;
      if (first) rankDelta += awardOnce("diff-" + df.id, df.points);
      else { save.points.total = Math.max(0, save.points.total + 2); save.points.study += 2; rankDelta += 2; }
    }
    if (sel.diff === "hard") {
      const pct = Math.round((right / total) * 100);
      s.advStreak90 = passed && pct >= 90 ? s.advStreak90 + 1 : 0;
      s.advStreak95 = passed && pct >= 95 ? s.advStreak95 + 1 : 0;
    }
  }
  return { passed, right, total, rankDelta };
}
