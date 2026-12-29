// CHỈ để soi bộ chấm: mỗi màn là chính bản vẽ, không phải giao diện thật.
export async function fake(kendo) {
  const p = new URLSearchParams(location.search), KEY = "kendo-nhat-ky"; let sv = JSON.parse(localStorage.getItem(KEY) ?? "null") ?? { settings: {}, points: { total: 0 }, moves: [], techniques: {} };
  const box = document.createElement("section"); box.className = "man"; box.style.cssText = "position:fixed;inset:0;color:#fff"; document.body.append(box);
  const ui = { screen: "", lobby: { x: 0, z: -6.2, yaw: 0, near: null }, doors: [{ go: "14", name: "Phòng tập", x: 6.5, z: 7.4 }], courts: [{ name: "Võ đường gỗ", ready: true }],
    save(x) { if (x) { for (const k in x) sv[k] = typeof x[k] === "object" && !Array.isArray(x[k]) ? { ...sv[k], ...x[k] } : x[k]; localStorage.setItem(KEY, JSON.stringify(sv)); } return sv; },
    focus() {}, warp(x, z) { ui.lobby.x = x; ui.lobby.z = z; if (Math.hypot(x - 6.5, z - 7.4) < 1.9) ui.lobby.near = "14"; },
    async go(id, d) { ui.screen = id; box.dataset.man = id; if (id === "tran") { box.hidden = true; kendo.start("dau"); return; }
      const t = await fetch(`../docs/man-hinh/${id}.html`).then((r) => r.text()); box.hidden = false; box.innerHTML = t.slice(t.indexOf("<div", t.indexOf("</style>")), t.lastIndexOf("</html>")); const e = document.createElement("div"); e.className = "hints"; box.append(e); if (ui.lobby.near) box.append("Phòng tập"); } };
  kendo.ui = ui; const held = new Set(), door = { Digit1: "05", Digit2: "14", Digit3: "16", Digit4: "18", Digit5: "22", Digit6: "24", Digit7: "26", Digit8: "27" };
  addEventListener("keyup", (e) => { held.delete(e.code); if (e.code === "Tab" && ui.screen === "04") ui.go("03"); });
  addEventListener("keydown", (e) => { held.add(e.code); if (e.code === "Tab") { e.preventDefault(); ui.go("04"); } else if (ui.screen === "03" && door[e.code]) ui.go(door[e.code]); else if (e.code === "KeyF" && ui.lobby.near) ui.go("14"); else if (e.code === "Escape" && ui.screen !== "tran") ui.go("03"); });
  const adv = kendo.advance; kendo.advance = (dt, dr) => { if (ui.screen === "03") { if (held.has("KeyW")) ui.lobby.z = Math.min(8.3, ui.lobby.z + 1.6 * dt); } adv(dt, dr); };
  await ui.go(p.get("man") ?? "01");
}
