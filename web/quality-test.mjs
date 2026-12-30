// Kiểm phần tự chọn mức hình bằng những chiếc máy giả: mỗi mức mất bao nhiêu mili giây một khung.
import assert from "node:assert/strict";
globalThis.devicePixelRatio = 1;
Object.defineProperty(globalThis, "navigator", { value: { hardwareConcurrency: 8 }, configurable: true });
const { Quality, QUALITY } = await import("./src/quality.js");
const card = (name) => ({ getContext: () => ({ getExtension: () => ({}), getParameter: () => name }) });
function machine(cost, { name = "GPU", vsync = 60, calm = true, cap = 0, mem = {} } = {}) {
  const store = { get: (k, d) => mem[k] ?? d, set: (k, v) => { mem[k] = JSON.parse(JSON.stringify(v)); } }, state = { calm, changes: 0, mem };
  const q = new Quality({ renderer: card(name), store, apply: () => state.changes++, calm: () => state.calm });
  const run = (sec) => { for (let t = 0; t < sec;) { const ms = Math.max(cost[q.id], 1000 / vsync, cap); const dt = Math.ceil(ms / (1000 / vsync) - 1e-6) / vsync; q.tick(dt); t += dt; } return q.id; };
  return { q, run, state };
}
const cases = [
  ["máy mạnh lên Cao", { cao: 6, vua: 4, thap: 3, nhe: 2 }, {}, "cao"],
  ["máy tầm trung ở Vừa", { cao: 30, vua: 12, thap: 8, nhe: 4 }, {}, "vua"],
  ["laptop yếu về Thấp", { cao: 90, vua: 30, thap: 14, nhe: 7 }, {}, "thap"],
  ["máy rất yếu về Rất nhẹ", { cao: 400, vua: 280, thap: 120, nhe: 30 }, {}, "nhe"],
  ["màn 144 Hz vẫn ổn", { cao: 9, vua: 5, thap: 4, nhe: 3 }, { vsync: 144 }, "cao"],
  ["trình duyệt giới hạn 30 hình thì không hạ oan", { cao: 5, vua: 4, thap: 3, nhe: 2 }, { cap: 33.3 }, "vua"],
];
for (const [what, cost, o, want] of cases) {
  const m = machine(cost, o); m.run(60);
  assert.equal(m.q.id, want, what);
  const before = m.state.changes; m.run(120); assert.equal(m.state.changes, before, `${what}: đã yên thì không nhảy mức qua lại`);
  const again = machine(cost, { ...o, mem: m.state.mem }); again.run(40); assert.equal(again.q.id, want, `${what}: mở lại vẫn đúng mức`); assert.ok(again.state.changes <= (o.cap ? 3 : 0), `${what}: mở lại không dò từ đầu`);
}
{ const m = machine({ cao: 90, vua: 60, thap: 50, nhe: 10 }, { calm: false }); m.run(60); assert.equal(m.q.id, "thap", "giữa trận không thay sân"); m.state.calm = true; m.run(10); assert.equal(m.q.id, "nhe", "hết trận mới thay"); }
{ const m = machine({ cao: 90, vua: 60, thap: 50, nhe: 10 }); m.q.set("cao"); m.run(60); assert.equal(m.q.id, "cao", "chọn tay thì không tự đổi"); }
assert.equal(machine({}, { name: "Google SwiftShader" }).q.id, "nhe", "không có card đồ họa thì bắt đầu nhẹ nhất");
assert.equal(QUALITY.length, 5);
{ const m = machine({}); m.q.choice = "vua"; assert.ok(m.q.ratio(3840, 2160) < 0.51, "màn 4K không vẽ đủ điểm ảnh ở mức Vừa"); assert.equal(m.q.ratio(1280, 720), 1); }
console.log("DAT chọn mức hình theo máy");
