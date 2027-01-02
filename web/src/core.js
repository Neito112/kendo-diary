// Nạp lõi trận đấu (C++ biên dịch sang WebAssembly).
export const KEY = { KeyW: 1, KeyA: 2, KeyS: 4, KeyD: 8, Lmb: 16, Rmb: 32, KeyQ: 64, KeyE: 128 };
export const ACT = { Kamae: 0, Seme: 1, Strike: 2, Zanshin: 3, Guard: 4, Recover: 5, Choice: 6, Stun: 7 };
export const MOVE = { Fwd: 1, Left: 2, Back: 3, Right: 4 };
export const PHASE = { Ready: 0, Fight: 1, Encho: 2, Yame: 3, Over: 4 };
export const RESULT = { Pending: 0, Whiff: 1, Blocked: 2, Perfect: 3, Landed: 4 };
export const FLAG = { Place: 1, Blade: 2, Hasuji: 4, KiKenTai: 8, Zanshin: 16, Aiuchi: 32 };
export const EV = Object.fromEntries(
  ["None", "Hajime", "Yame", "SemeOn", "Strike", "Change", "Feint", "Clash", "Perfect", "Hit", "Whiff", "Stamp", "StepSmall", "Dodge",
    "Locked", "Exhausted", "Harai", "CounterGo", "Judge", "Ippon", "Hansoku", "Encho", "Over", "GuardUp", "GuardMiss", "Wakare"].map((n, i) => [n, i]));
export const J = Object.fromEntries(
  ["Pelvis", "Chest", "Neck", "Head", "ShL", "ElL", "HaL", "ShR", "ElR", "HaR", "HipL", "KnL", "AnL", "ToL", "HipR", "KnR", "AnR", "ToR",
    "Butt", "Tsuba", "Tip", "Edge", "Fwd"].map((n, i) => [n, i]));
export const JOINTS = 23;

export async function loadCore(bytes) {
  const { instance } = await WebAssembly.instantiate(bytes, {
    env: { kd_sinf: Math.sin, kd_cosf: Math.cos, kd_atan2f: Math.atan2, kd_acosf: Math.acos },
  });
  const x = instance.exports;
  x.__wasm_call_ctors?.();
  const f32 = (p, n) => new Float32Array(x.memory.buffer, p, n);
  const text = (p) => {
    const m = new Uint8Array(x.memory.buffer);
    let e = p;
    while (m[e]) e++;
    return new TextDecoder().decode(m.subarray(p, e));
  };
  const fighter = (s, i) => {
    const o = 12 + i * 24;
    return {
      act: s[o], actT: s[o + 1], sta: s[o + 2], exhausted: s[o + 3] > 0, ringX: s[o + 4], ringY: s[o + 5], line: s[o + 6], contact: s[o + 7],
      dirX: s[o + 8], dirY: s[o + 9], guard: s[o + 10], guardRise: s[o + 11], lock: s[o + 12], ippon: s[o + 13], hansoku: s[o + 14],
      step: s[o + 15], counter: s[o + 16] > 0, resolved: s[o + 17] > 0, x: s[o + 18], z: s[o + 19],
    };
  };
  return {
    start: x.kd_start, key: x.kd_key, mouse: x.kd_mouse, step: x.kd_step, camera: x.kd_camera, matchSeconds: x.kd_match_seconds,
    pose: () => f32(x.kd_pose(), 2 * JOINTS * 3),
    state: () => {
      const s = f32(x.kd_state(), 80);
      return { phase: s[0], phaseT: s[1], clock: s[2], winner: s[3], gap: s[4], cam: [s[5], s[6], s[7]], look: [s[8], s[9], s[10]], fov: s[11], f: [fighter(s, 0), fighter(s, 1)] };
    },
    input: () => {
      const [held, pressed, dx, dy] = f32(x.kd_input(), 4);
      return { held, pressed, dx, dy };
    },
    event: () => {
      const p = x.kd_event();
      if (!p) return null;
      const [type, who, a, b] = new Int32Array(x.memory.buffer, p, 4);
      return { type, who, a, b };
    },
    judge: (who) => {
      const [line, technique, flags, result, blade, special, age, side, against] = f32(x.kd_judge(who), 9);
      return { line, technique, flags, result, blade, special, age, side, against };
    },
    reel: (max) => Array.from({ length: max ? x.kd_reel_pick(max) : x.kd_reel_all() }, (_, i) => { // không cho max thì lấy mọi đòn đã trúng
      const [kind, who, line, technique, special, flags, count, clock, bladeAt, aim, foot, broke, need, from, ready, began, to, side, against] = f32(x.kd_reel_what(i), 19);
      return { i, kind, who, line, technique, special, flags, count, clock, bladeAt, aim, foot, broke, need, from, ready, began, to, side, against };
    }),
    reelExport: (i) => { const n = x.kd_reel_export(i); return n ? new Uint8Array(x.memory.buffer, x.kd_reel_buffer(), n).slice() : null; },
    reelImport: (bytes) => {
      if (!bytes || bytes.length > 40000) return false;
      new Uint8Array(x.memory.buffer, x.kd_reel_buffer(), bytes.length).set(bytes);
      return x.kd_reel_import(bytes.length) === 1;
    },
    reelSeek: x.kd_reel_seek,
    reelOpen: x.kd_reel_open, reelStep: x.kd_reel_step, reelClose: x.kd_reel_close,
    demo: x.kd_demo, demoTime: x.kd_demo_t,
    feed: x.kd_feed, gap: x.kd_gap, record: x.kd_record,
    demos: () => Array.from({ length: x.kd_demo_count() }, (_, i) => ({ name: text(x.kd_demo_name(i)), note: text(x.kd_demo_note(i)) })),
    callName: (l) => text(x.kd_call_name(l)),
    lineName: (l) => text(x.kd_line_name(l)),
    counterName: (i) => text(x.kd_counter_name(i)),
    strokeName: (l, tech, special, side, against) => text(x.kd_stroke_name(l, tech, special, side, against)),
    counterIndex: x.kd_counter_index,
    rankName: (r) => text(x.kd_rank_name(r)),
    drag: (l) => [x.kd_drag_x(l), x.kd_drag_y(l)],
    tuning: () => Array.from({ length: x.kd_tune_count() }, (_, i) => ({
      i, key: text(x.kd_tune_key(i)), label: text(x.kd_tune_label(i)), lo: x.kd_tune_lo(i), hi: x.kd_tune_hi(i), value: x.kd_tune_get(i),
    })),
    setTuning: x.kd_tune_set,
  };
}
