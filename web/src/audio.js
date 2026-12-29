// Tiếng động tổng hợp: tre chạm, chân dậm, kiếm xé gió. Chưa phải tiếng thu thật.
let ctx, out, noise;
export function wake() {
  if (!ctx) {
    ctx = new AudioContext();
    out = ctx.createDynamicsCompressor();
    const v = ctx.createGain(); v.gain.value = 0.7; out.connect(v); v.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  ctx.resume();
}
function burst(freq, q, gain, decay, type = "bandpass", delay = 0) {
  const t = ctx.currentTime + delay, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noise; f.type = type; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
  s.connect(f).connect(g).connect(out); s.start(t, Math.random() * 0.5); s.stop(t + decay);
}
function tone(freq, to, gain, decay, type = "sine") {
  const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(to, t + decay);
  g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
  o.connect(g).connect(out); o.start(t); o.stop(t + decay);
}
const on = (f) => (...a) => { if (ctx && ctx.state === "running") f(...a); };
export const sound = {
  clash: on((k = 1) => { burst(2300, 5, 1.5 * k, 0.07); burst(3700, 9, 0.9 * k, 0.05); burst(980, 7, 0.8 * k, 0.09); }),
  hit: on((clean) => { burst(1500, 3, 1.7, 0.09); burst(620, 4, 1.3, 0.12); if (clean) burst(2900, 7, 1.0, 0.06); tone(190, 90, 0.5, 0.12); }),
  stamp: on(() => { tone(105, 44, 1.1, 0.20); burst(230, 1.4, 0.9, 0.10); burst(1200, 1, 0.12, 0.03); }),
  step: on(() => burst(420, 0.8, 0.05, 0.06)),
  swish: on(() => { const t = ctx.currentTime, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; f.type = "bandpass"; f.Q.value = 1.2; f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(2400, t + 0.16);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.11); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    s.connect(f).connect(g).connect(out); s.start(t); s.stop(t + 0.24); }),
  lock: on(() => tone(140, 110, 0.25, 0.09, "triangle")),
  whistle: on(() => { tone(520, 500, 0.12, 0.5, "triangle"); }),
};
