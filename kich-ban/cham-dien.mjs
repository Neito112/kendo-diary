// node kich-ban/cham-dien.mjs <mã> [...] | --tat-ca : chấm động tác bằng số trước khi quay clip. Mức chấm lấy từ sáu động tác Neito đã duyệt.
// Máy chỉ bắt lỗi xương và nhịp. Có hài hay không thì đặt clip cạnh clip đã duyệt mà xem.
import { existsSync, readdirSync, readFileSync } from "node:fs"; import { THREE, nap } from "./nguoi-node.mjs"; import { dungCanh } from "./may-dung.mjs";
const D = new URL("./canh/", import.meta.url), G = 180 / Math.PI, F = 24, kho = JSON.parse(readFileSync(new URL("./kich-ban.json", import.meta.url)));
const giayCua = Object.fromEntries([...kho.kich_ban.map((k) => [k.ma, k.giay]), ...kho.goi_an_mung.flatMap((g) => g.dong_tac.map((x, i) => [`${g.ma}-${i + 1}`, x.giay]))]);
const ds = process.argv.includes("--tat-ca") ? readdirSync(D).filter((f) => f.endsWith(".mjs")).map((f) => f.slice(0, -4)) : process.argv.slice(2).filter((a) => !a.startsWith("--"));
if (!ds.length) { console.log("Cách dùng: node kich-ban/cham-dien.mjs <mã> | --tat-ca"); process.exit(2); }
const nguoi = {}; let hong = 0;
for (const ma of ds) {
  if (!existsSync(new URL(ma + ".mjs", D))) { console.log("HONG", ma, "không có canh/" + ma + ".mjs"); hong++; continue; }
  const c = (await import(`./canh/${ma}.mjs`)).default, loi = [], so = [], bo = c.boQua ?? {}; // boQua: { "mục": "lý do" }, chỉ dùng khi cố ý, và lý do phải in ra
  const xet = (muc, dat, chu) => { so.push(`${muc} ${chu}`); if (!dat) { if (bo[muc]) so.push(`[bỏ qua ${muc}: ${bo[muc]}]`); else loi.push(`${muc} ${chu}`); } };
  const g0 = giayCua[ma.replace(/--\d$/, "")]; if (c.ma !== ma) loi.push("ma trong tệp khác tên tệp"); if (g0 === undefined) loi.push("mã không có trong kich-ban.json"); else xet("dài", c.dai >= g0 * .7 && c.dai <= g0 * 1.75, `${c.dai}s/${g0}s`);
  let netTong = 0, nin = 0;
  for (const ai of Object.keys(c.nguoi)) {
    const d = nguoi[ai] ??= await nap(ai), v = dungCanh({ THREE, d, vai: c.nguoi[ai]({ THREE }), dai: c.dai }), K = v.K, n = Math.round(c.dai * F), k = K.k, T = [], P = (b) => d.xuong[b].getWorldPosition(new THREE.Vector3());
    let hut = [0, 0], hutC = [0, 0], hutK = [0, 0], net0 = null, doi = 0, netLon = [0, "", 0];
    for (let i = 0; i <= n; i++) {
      const t = i / F; v.toi(t); d.goc.updateMatrixWorld(true); for (const x of Object.values(K.hutTay)) if (x > hut[0]) hut = [x, t]; if (K.hutChan > hutC[0]) hutC = [K.hutChan, t]; if (K.kiem) for (const x of Object.values(K.hutTay)) if (x > hutK[0] && v.K.hai) hutK = [x, t];
      const o = { t, net: d.hinh.find((m) => m.name === "than_nguoi") }; o.net = Object.fromEntries(Object.entries(o.net.morphTargetDictionary).map(([x, j]) => [x, o.net.morphTargetInfluences[j]]));
      for (const [x, w] of Object.entries(o.net)) if (w > netLon[0]) netLon = [w, x, t];
      const lech = net0 ? Object.entries(o.net).reduce((s, [x, w]) => s + (/closure/.test(x) ? 0 : Math.abs(w - net0[x])), 0) : 0; if (!net0 || lech > .8) { net0 = o.net; doi++; }
      for (const b of ["hand_l", "hand_r", "lowerarm_l", "lowerarm_r", "upperarm_l", "upperarm_r", "middle_01_l", "middle_01_r", "foot_l", "foot_r", "ball_l", "ball_r", "calf_l", "calf_r", "thigh_l", "thigh_r", "head", "spine_01", "spine_03", "neck_01"]) o[b] = P(b);
      T.push(o);
    }
    const nho = (f) => T.reduce((m, o) => { const x = f(o); return x < m[0] ? [x, o.t] : m; }, [1e9, 0]), ang = (a, b, c) => (o) => o[a].clone().sub(o[b]).angleTo(o[c].clone().sub(o[b])) * G, ten = Object.keys(c.nguoi).length > 1 ? ai + " " : "";
    for (const s of ["l", "r"]) {
      const S = s === "l" ? "trái" : "phải", w = nho(ang("lowerarm_" + s, "hand_" + s, "middle_01_" + s)), e = nho(ang("upperarm_" + s, "lowerarm_" + s, "hand_" + s)), g = nho(ang("thigh_" + s, "calf_" + s, "foot_" + s));
      xet(ten + "cổ tay " + S, w[0] >= 80, `${w[0].toFixed(0)}°@${w[1].toFixed(1)}`); xet(ten + "khuỷu " + S, e[0] >= 30, `${e[0].toFixed(0)}°@${e[1].toFixed(1)}`); xet(ten + "gối " + S, g[0] >= 40, `${g[0].toFixed(0)}°@${g[1].toFixed(1)}`);
      // bàn tay, cẳng tay không chui vào thân: thân là ống bầu dục từ hông lên ngực, 15 x 10 cm chưa tính đồ
      const xuyen = nho((o) => { const y = o.neck_01.clone().sub(o.spine_01), L = y.length(); y.normalize(); const x = o.upperarm_l.clone().sub(o.upperarm_r); x.addScaledVector(y, -x.dot(y)).normalize(); const z = new THREE.Vector3().crossVectors(x, y); return Math.min(...[o["hand_" + s], o["middle_01_" + s], o["hand_" + s].clone().lerp(o["lowerarm_" + s], .5)].map((p) => { const q = p.clone().sub(o.spine_01), h = q.dot(y); return h < -.05 || h > L * .9 ? 9 : Math.hypot(q.dot(x) / (.15 * k), q.dot(z) / (.10 * k)); })); });
      xet(ten + "tay " + S + " ngoài thân", xuyen[0] >= .95, `${xuyen[0] > 8 ? "ổn" : xuyen[0].toFixed(2)}@${xuyen[1].toFixed(1)}`);
      let nhanh = [0, 0]; for (let i = 1; i < T.length; i++) { const x = T[i]["hand_" + s].distanceTo(T[i - 1]["hand_" + s]) * F; if (x > nhanh[0]) nhanh = [x, T[i].t]; } if (!(c.catMay ?? []).some(([t]) => Math.abs(t - nhanh[1]) < .1)) xet(ten + "tốc độ tay " + S, nhanh[0] <= 14, `${nhanh[0].toFixed(1)}m/s@${nhanh[1].toFixed(1)}`);
    }
    xet(ten + "tay với tới", hut[0] <= 10, `hụt ${hut[0].toFixed(1)}cm@${hut[1].toFixed(1)}`); xet(ten + "tay còn trên chuôi", hutK[0] <= 2, `hụt ${hutK[0].toFixed(1)}cm@${hutK[1].toFixed(1)}`); xet(ten + "chân với tới", hutC[0] <= 4, `hụt ${hutC[0].toFixed(1)}cm@${hutC[1].toFixed(1)}`);
    const san = nho((o) => Math.min(o.ball_l.y, o.ball_r.y)), y0 = K.h("ball_l")[2] / 100; xet(ten + "lún sàn", san[0] >= y0 - .012, `${((san[0] - y0) * 100).toFixed(1)}cm`);
    const bay = T.reduce((m, o) => { const x = Math.min(o.ball_l.y, o.ball_r.y) - y0; return x > m[0] ? [x, o.t] : m; }, [0, 0]); xet(ten + "hở sàn", bay[0] <= .03, `${(bay[0] * 100).toFixed(1)}cm`);
    // hai chân cùng chạm sàn mà người vẫn trượt thì là trượt băng
    let bang = 0; for (let i = 1; i < T.length; i++) { const x = ["l", "r"].map((s) => Math.hypot(T[i]["ball_" + s].x - T[i - 1]["ball_" + s].x, T[i]["ball_" + s].z - T[i - 1]["ball_" + s].z)); if (["l", "r"].every((s) => T[i]["ball_" + s].y - y0 < .015)) bang += Math.min(...x); } xet(ten + "trượt chân", bang <= .45, `${(bang * 100).toFixed(0)}cm`);
    xet(ten + "nét mặt", netLon[0] <= 1.02, `${netLon[1]} ${netLon[0].toFixed(2)}`); netTong = Math.max(netTong, doi);
    // khoảng nín: tay và đầu gần như đứng im
    let d0 = 0; for (let i = 1; i < T.length - 6; i++) { const x = Math.max(...["hand_l", "hand_r", "head"].map((b) => T[i][b].distanceTo(T[i - 1][b]) * F)); d0 = x < .06 ? d0 + 1 / F : 0; if (T[i].t > .8) nin = Math.max(nin, d0); }
    const cuoi = Math.max(...["hand_l", "hand_r", "head"].map((b) => T[n][b].distanceTo(T[n - 5][b]) * F / 5)); xet(ten + "kết đứng yên", cuoi <= .12, `${(cuoi * 100).toFixed(0)}cm/s`);
  }
  xet("đổi nét mặt", netTong >= 3, `${netTong} lần`); xet("có nhịp nín", nin >= .4, `${nin.toFixed(1)}s`);
  hong += loi.length > 0; console.log((loi.length ? "HONG " : "DAT  ") + ma + (loi.length ? "\n   " + loi.join("\n   ") : "")); if (process.argv.includes("--so")) console.log("   " + so.join(" · "));
}
process.exit(hong ? 1 : 0);
