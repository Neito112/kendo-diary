// Bản trình duyệt phải chơi được y như lõi C++: chạy một đòn men bằng phím và chuột thật.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ACT, EV, KEY, loadCore } from "./src/core.js";

const core = await loadCore(readFileSync(new URL("../choi/kendo.wasm", import.meta.url)));
const run = (s) => { for (let t = 0; t < s; t += 1 / 60) core.step(1 / 60); };
const drain = () => { const out = []; for (let e; (e = core.event());) out.push(e); return out; };

core.start(2, 3, 3, 42, 0);
run(1.2);
drain();
core.key(KEY.Lmb, 1);
run(0.1);
assert.equal(core.state().f[0].act, ACT.Seme);
core.mouse(0, 0.04);
run(0.05);
assert.equal(core.state().f[0].act, ACT.Seme, "còn trong vòng thì chưa đánh");
core.key(KEY.KeyW, 1);
core.mouse(0, 0.04);
run(0.05);
assert.equal(core.state().f[0].act, ACT.Strike);
run(1.4);
const ev = drain();
assert.ok(ev.some((e) => e.type === EV.Ippon && e.who === 0), "men đúng cự ly phải được ippon");
assert.equal(core.lineName(1), "Men");
assert.equal(core.rankName(11), "3 Dan");
assert.ok(core.tuning().length > 15);
assert.ok([...core.pose()].every(Number.isFinite));

core.start(3, 9, 9, 7, 0);
let over = false;
for (let t = 0; t < 60 * 400 && !over; t++) { core.step(1 / 60); over = drain().some((e) => e.type === EV.Over); }
assert.ok(over, "hai máy đấu phải xong trận");
run(1.9);
const last = core.state().f.map((f) => f.ippon), reel = core.reel(4);
assert.ok(reel.length > 0 && reel.filter((m) => m.kind === 0).length >= 2, "có ippon để tua lại");
for (const m of reel) {
  core.reelOpen(m.i, 1, 1.2); drain();
  let rel = -1.2, hit = false;
  for (let n = 0; n < 900 && rel < 1; n++) { rel = core.reelStep(1 / 60, 0); hit ||= drain().some((e) => e.type === EV.Hit && e.who === m.who); }
  assert.ok(hit && rel >= 1, "tua lại phải thấy đúng cú chạm");
  assert.ok([...core.pose()].every(Number.isFinite) && core.state().cam.every(Number.isFinite));
}
core.reelClose();
assert.deepEqual(core.state().f.map((f) => f.ippon), last, "tua xong tỉ số vẫn nguyên");
console.log("DAT bản trình duyệt");
