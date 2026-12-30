// Người chơi đi bộ trong sảnh: tư thế đứng và dáng đi tạm, số đo ở docs/giao-viec/dot-1.md mục 2.
import { J, JOINTS } from "../core.js";

export const lobbyActor = { play: null };

// Tư thế đứng thả lỏng, trục người: x phải, y lên, z tới trước, mét. Kiếm xách tay trái.
const STAND = {
  Pelvis: [0, 0.95, 0], Chest: [0, 1.30, 0.01], Neck: [0, 1.47, 0], Head: [0, 1.62, 0.02],
  ShL: [-0.18, 1.42, 0], ElL: [-0.24, 1.15, -0.02], HaL: [-0.22, 0.93, 0.10],
  ShR: [0.18, 1.42, 0], ElR: [0.24, 1.15, -0.02], HaR: [0.24, 0.89, 0.04],
  HipL: [-0.09, 0.92, 0], KnL: [-0.10, 0.50, 0.02], AnL: [-0.10, 0.08, -0.02], ToL: [-0.11, 0.03, 0.17],
  HipR: [0.09, 0.92, 0], KnR: [0.10, 0.50, 0.02], AnR: [0.10, 0.08, -0.02], ToR: [0.11, 0.03, 0.17],
  Butt: [-0.22, 1.07, 0.39], Tsuba: [-0.22, 0.94, 0.12], Tip: [-0.22, 0.55, -0.67],
  Edge: [0, -0.9, 0.44], Fwd: [0, 0, 1],
};
const VECTOR = new Set(["Edge", "Fwd"]);

// pose phẳng 23 khớp tại (x, z), quay yaw (0 nhìn về z âm, x dương bên phải màn hình).
// dist: quãng đã đi để bước chân xen kẽ, sải 0,62 m; idle: giây đứng yên để thở nhẹ.
export function walkerPose(x, z, yaw, dist = 0, idle = 0) {
  const out = new Float32Array(JOINTS * 3);
  const sin = Math.sin(yaw), cos = Math.cos(yaw);
  // Trục người: tới trước là (-sin, -cos) trong (x, z) khi yaw 0 nhìn z âm; phải là (cos, -sin).
  const put = (name, [lx, ly, lz]) => {
    const o = J[name] * 3;
    if (VECTOR.has(name)) {
      out[o] = lx * cos - lz * sin;
      out[o + 1] = ly;
      out[o + 2] = -lx * sin - lz * cos;
    } else {
      out[o] = x + lx * cos - lz * sin;
      out[o + 1] = ly;
      out[o + 2] = z - lx * sin - lz * cos;
    }
  };
  const phase = (dist / 0.62) * Math.PI; // mỗi sải nửa chu kỳ một chân
  const moving = dist > 0;
  const bob = moving ? Math.abs(Math.sin(phase)) * 0.01 : Math.sin(idle * 1.6) * 0.004;
  for (const [name, p] of Object.entries(STAND)) {
    const q = [...p];
    if (!VECTOR.has(name)) q[1] += bob;
    put(name, q);
  }
  if (moving) {
    for (const [side, off] of [["L", 0], ["R", Math.PI]]) {
      const swing = Math.sin(phase + off), lift = Math.max(0, Math.cos(phase + off)) * 0.05;
      const foot = [...STAND["An" + side]];
      foot[2] += swing * 0.31;
      foot[1] += lift;
      put("An" + side, foot);
      const toe = [...STAND["To" + side]];
      toe[2] += swing * 0.31;
      toe[1] += lift * 0.7;
      put("To" + side, toe);
      const knee = [...STAND["Kn" + side]];
      knee[2] += swing * 0.16 + lift * 0.6;
      put("Kn" + side, knee);
    }
    const hand = [...STAND.HaR];
    hand[2] += Math.sin(phase) * 0.14; // tay phải vung nhẹ khoảng 8 độ
    put("HaR", hand);
    const elbow = [...STAND.ElR];
    elbow[2] += Math.sin(phase) * 0.07;
    put("ElR", elbow);
  }
  return out;
}
