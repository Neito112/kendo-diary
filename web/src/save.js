// Bản lưu của người chơi. Cấu trúc theo web/kiem/mau.json.
// Đọc hỏng hay thiếu thì lấy giá trị mới cho phần đó, phần còn đọc được giữ nguyên.
export const SAVE_KEY = "kendo-nhat-ky";

export function fresh() {
  return {
    v: 1,
    fighter: { name: "", sex: "nam", hair: 0, hairColor: 0, build: 1, level: 0 },
    points: { total: 0, single: 0, team: 0, study: 0 },
    single: { wins: 0, losses: 0, draws: 0 },
    team: { wins: 0, losses: 0, draws: 0 },
    streak: { current: 0, best: 0 },
    records: { ippon: 0, shutouts: 0 },
    study: {
      studyPoints: 0, passed: {},
      diffPass: { easy: 0, medium: 0, hard: 0 }, practiceAwarded: {}, practiceCorrect: 0,
      shinStreak: 0, shinBest: 0, advStreak90: 0, advStreak95: 0, shogo: {}, danFail: null,
      rankAwarded: {},
    },
    badges: [],
    book: { page: 1, read: [], marks: [] },
    techniques: {},
    practice: { reps: 20, speed: 0.7, cue: true, slow: true, keys: true },
    matches: [],
    moves: [],
    style: {
      strikes: { men: 0, kote: 0, dou: 0, tsuki: 0, hiki: 0 },
      ippon: { men: 0, kote: 0, dou: 0, tsuki: 0, hiki: 0 },
      guardTries: 0, guardOk: 0, guardPerfect: 0, semeSeconds: 0, semeCount: 0,
      lack: { blade: 0, hasuji: 0, kikentai: 0, zanshin: 0 },
    },
    owned: [],
    outfit: { keikogi: "keikogi-navy", hakama: "hakama-navy", men: "men-navy", kote: "kote-navy", do: "do-black", tare: "tare-navy" },
    outfits: [],
    shinai: "bamboo",
    settings: {},
  };
}

const isObj = (x) => x !== null && typeof x === "object" && !Array.isArray(x);

// Trộn dữ liệu đã lưu lên bản mới: chỉ nhận giá trị cùng kiểu, còn lại giữ mặc định.
// Khóa lạ (bản sau thêm) được giữ nguyên để không mất dữ liệu khi quay lại bản cũ.
function merge(base, got) {
  if (Array.isArray(base)) return Array.isArray(got) ? got : base;
  if (isObj(base)) {
    if (!isObj(got)) return base;
    const out = { ...base };
    for (const k of Object.keys(got)) out[k] = k in base ? merge(base[k], got[k]) : got[k];
    return out;
  }
  if (base === null) return got === undefined ? null : got;
  if (typeof got !== typeof base) return base;
  if (typeof base === "number" && !Number.isFinite(got)) return base;
  return got;
}

export function parse(text) {
  let got = null;
  try { got = typeof text === "string" ? JSON.parse(text) : text; } catch { got = null; }
  if (!isObj(got)) return fresh();
  const out = merge(fresh(), got);
  out.v = 1;
  return out;
}
