// Người thật mặc đồ thật cho bản trình duyệt. Dùng thay lớp Figure: cùng hàm dựng, cùng update(pose, offset, cutting, firstPerson).
//   const kho = await taiKho({ THREE, GLTFLoader, MeshoptDecoder, goc: "../vat-pham/" });
//   const ks = new kho.KiemSi(scene, { nguoi: "nam", ribbon: 0xb3231d });
//   ks.mac("men", "men_4mm"); ks.mac("hakama", null);   // thay hoặc cởi từng món
//   ks.datMat({ "mouth-open": 1, "eye-closure": 1 }, [ex, ey, ex, ey]); // nét mặt 34 morph + liếc mắt, cùng dạng dien.mjs datMat
// Đơn vị mét, trục y hướng lên. Khớp lấy từ lõi trận đấu (23 điểm), xương tay chân tự giải để nắm đúng chuôi.
const TEN = ["Pelvis", "Chest", "Neck", "Head", "ShL", "ElL", "HaL", "ShR", "ElR", "HaR", "HipL", "KnL", "AnL", "ToL", "HipR", "KnR", "AnR", "ToR", "Butt", "Tsuba", "Tip", "Edge", "Fwd"];
const J = Object.fromEntries(TEN.map((n, i) => [n, i]));
const SO_KHOP = TEN.length;
const CO = { nam: 1, nu: 1.04 }; // nữ cao 1,62 m phóng lên 1,68 m để với tới cùng một thanh kiếm
const NGHIENG = [0.17, 0.67], QUAY = 0.6; // bàn tay so với chuôi: 80 tới 48 độ; xoay quanh chuôi tối đa 34 độ
const LUI = 0.06; // lõi đặt tay phải cách đầu chuôi 24 cm, chuôi thật cần 33 cm nên lùi kiếm lại một chút
const CHUOI = { thuong: 0.375, dobari: 0.370, koto: 0.365, hun_khoi: 0.375, carbon: 0.375 };
export const LOAI = ["shinai", "men", "do", "kote", "tare", "zekken", "keikogi", "hakama", "tenugui"];

export async function taiKho({ THREE, GLTFLoader, MeshoptDecoder, goc = "./", nguoi = ["nam", "nu"], doPhanGiai = 8 }) {
  const V = THREE.Vector3, Q = THREE.Quaternion, M = THREE.Matrix4;
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const docJson = (f) => fetch(goc + f).then((r) => { if (!r.ok) throw new Error("Không tải được " + f); return r.json(); });
  const [vat, kho] = await Promise.all([docJson("chat-lieu.json"), docJson("du-lieu.json")]);
  const mon = Object.fromEntries(kho.mon.map((m) => [m.id, m]));
  const anh = new THREE.TextureLoader().setPath(goc + "chat-lieu/");
  const daTai = new Map(), doi = [];
  const tex = (ten, mau) => {
    if (!daTai.has(ten)) {
      let xong; doi.push(new Promise((ok) => { xong = ok; }));
      const t = anh.load(ten + ".webp", xong, undefined, () => { console.error("Thiếu chất liệu " + ten); xong(); });
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.flipY = false; t.anisotropy = doPhanGiai;
      if (mau) t.colorSpace = THREE.SRGBColorSpace;
      daTai.set(ten, t);
    }
    return daTai.get(ten);
  };
  const daDung = new Map();
  const chatLieu = (ten) => {
    if (daDung.has(ten)) return daDung.get(ten);
    const q = vat.chat_lieu[ten] ?? { t: [0.03, 0.03, 0.035], h: 0.7 };
    const p = { vertexColors: true, side: THREE.DoubleSide, roughness: q.r ? 1 : q.h ?? 0.6, metalness: q.k ?? 0 };
    if (q.t) p.color = new THREE.Color().setRGB(...q.t, THREE.LinearSRGBColorSpace);
    if (q.c) p.map = tex(q.c + "_c", true);
    if (q.n) p.normalMap = tex(q.n + "_n");
    if (q.r) p.roughnessMap = tex(q.r + "_orm");
    if (q.s) Object.assign(p, { clearcoat: q.s, clearcoatRoughness: 0.06 });
    const m = new (q.s ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)(p);
    m.name = ten; daDung.set(ten, m);
    return m;
  };

  // Mặt nằm sau nan men thì tối đi: đánh dấu phần trước của đầu, rồi giảm sáng khi đang đội men
  const danhDauMat = (p, dau) => {
    const a = p.geo.attributes.position, w = new Float32Array(a.count), v = new V(), ss = THREE.MathUtils.smoothstep;
    for (let i = 0; i < a.count; i++) { v.fromBufferAttribute(a, i).applyMatrix4(p.bind); w[i] = ss(v.y, dau.y - 0.07, dau.y) * ss(v.z, dau.z - 0.03, dau.z + 0.04); }
    p.geo.setAttribute("matMen", new THREE.BufferAttribute(w, 1));
  };
  const coBong = (goc_, bong) => {
    const m = goc_.clone(); m.name = goc_.name;
    m.onBeforeCompile = (s) => {
      s.uniforms.bongMen = bong;
      s.vertexShader = "attribute float matMen; varying float vMen;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvMen = matMen;");
      s.fragmentShader = "uniform float bongMen; varying float vMen;\n" + s.fragmentShader.replace("#include <opaque_fragment>", "outgoingLight *= 1.0 - bongMen * vMen;\n#include <opaque_fragment>");
    };
    return m;
  };

  // Mô hình: tách theo tên món, giữ tư thế nghỉ của từng xương
  const taiMau = async (ai) => {
    const [than, doo] = await Promise.all([loader.loadAsync(`${goc}mo-hinh/${ai}-nguoi.glb`), loader.loadAsync(`${goc}mo-hinh/${ai}-do.glb`)]);
    than.scene.updateMatrixWorld(true);
    const xuong = {};
    than.scene.traverse((o) => { if (o.isBone) xuong[o.name] = { cha: o.parent?.isBone ? o.parent.name : null, h: new V().setFromMatrixPosition(o.matrixWorld).multiplyScalar(CO[ai] ?? 1), q: new Q().setFromRotationMatrix(new M().extractRotation(o.matrixWorld)) }; });
    const manh = [];
    const gom = (goc_, cuaNguoi) => goc_.traverse((o) => {
      if (!o.isSkinnedMesh) return;
      const ten = o.parent && !o.parent.isBone && o.parent.type === "Group" && o.parent.children.every((c) => c.isSkinnedMesh) ? o.parent.name : o.name;
      manh.push({ ten, cuaNguoi, geo: o.geometry, mat: o.material, morph: o.morphTargetDictionary, bind: o.bindMatrix.clone(), xuong: o.skeleton.bones.map((b) => b.name), nghich: o.skeleton.boneInverses });
    });
    gom(than.scene, true); gom(doo.scene, false);
    for (const m of manh) {
      if (m.cuaNguoi || m.ten === "tenugui") danhDauMat(m, xuong.head.h.clone().divideScalar(CO[ai] ?? 1));
      if (m.ten === "than_nguoi") m.che = vungThan(m, xuong, CO[ai] ?? 1);
      if (m.cuaNguoi && m.mat.name.startsWith("Hair")) { Object.assign(m.mat, { transparent: false, alphaTest: 0.3, alphaToCoverage: true, depthWrite: true, roughness: 0.62, envMapIntensity: 0.35 }); m.mat.color.setRGB(0.05, 0.045, 0.045); }
      if (["Eyebrow", "Eyelash"].includes(m.mat.name)) Object.assign(m.mat, { transparent: true, alphaTest: 0.02, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
      if (m.mat.name === "Cornea") { m.mat.depthWrite = false; }
    }
    // chuỗi tính từ gốc xuống
    const thuTu = [], them = (n) => { if (thuTu.includes(n)) return; if (xuong[n].cha) them(xuong[n].cha); thuTu.push(n); };
    Object.keys(xuong).forEach(them);
    return { ai, xuong, thuTu, manh };
  };
  // Chia da thành vùng để giấu phần nằm dưới áo quần, tránh lòi da khi cử động
  const VUNG = [/^(spine|clavicle|upperarm|pelvis)/, /^thigh/, /^(hand|thumb|index|middle|ring|pinky)/];
  function vungThan(m, xuong, co) {
    const g = m.geo, si = g.attributes.skinIndex, sw = g.attributes.skinWeight, idx = g.index.array, n = si.count;
    const v = new Uint8Array(n), P = new V(), dm = m.xuong.map((x, i) => new M().compose(xuong[x].h, xuong[x].q, new V(1, 1, 1).multiplyScalar(co)).multiply(m.nghich[i]).multiply(m.bind));
    for (let i = 0; i < n; i++) {
      let b = 0, w = -1;
      for (let k = 0; k < 4; k++) { const x = sw.getComponent(i, k); if (x > w) { w = x; b = si.getComponent(i, k); } }
      const ten = m.xuong[b];
      v[i] = VUNG.findIndex((r) => r.test(ten)) + 1;
      P.fromBufferAttribute(g.attributes.position, i).applyMatrix4(dm[b]);
      if (v[i] === 1 && P.z > xuong.neck_01.h.z - 0.02 && P.y > xuong.neck_01.h.y - 0.17 && Math.abs(P.x) < 0.075) v[i] = 0; // ngực lộ ở cổ áo
      if (ten.startsWith("lowerarm") && P.distanceTo(xuong["hand" + ten.slice(8)].h) < 0.15) v[i] = 3; // phần cẳng tay nằm trong ống kote
      if (ten.startsWith("calf") && P.distanceTo(xuong["foot" + ten.slice(4)].h) > 0.13) v[i] = 2; // ống chân nằm trong hakama
    }
    const nhom = [[], [], [], []];
    for (let i = 0; i < idx.length; i += 3) { const a = v[idx[i]], t = a === v[idx[i + 1]] && a === v[idx[i + 2]] ? a : 0; nhom[t].push(idx[i], idx[i + 1], idx[i + 2]); }
    return nhom;
  }
  const mau = Object.fromEntries(await Promise.all(nguoi.map(async (a) => [a, await taiMau(a)])));
  const kiemGoc = await loader.loadAsync(goc + "mo-hinh/shinai.glb");

  kiemGoc.scene.traverse((o) => { // shinai không nướng bóng, thêm màu trắng để dùng chung chất liệu
    if (o.isMesh && !o.geometry.attributes.color) o.geometry.setAttribute("color", new THREE.BufferAttribute(new Uint8Array(o.geometry.attributes.position.count * 4).fill(255), 4, true));
  });
  // tải xong chất liệu của bộ mặc định mới trả về, tránh thấy đồ màu lạ lúc đầu
  for (const id of kho.mac_dinh) for (const m of [...Object.values(mau)[0].manh.filter((p) => !p.cuaNguoi).map((p) => p.mat.name)]) chatLieu(mon[id].thay_chat_lieu[m] ?? vat.o_chat_lieu[m]);
  ["tre", "da_trang"].forEach(chatLieu);
  await Promise.all(doi);

  const X = new V(1, 0, 0), Y = new V(0, 1, 0);
  const khung = (a, b, out = new M()) => { // cột: a, b vuông với a, pháp tuyến
    const x = a.clone().normalize(), z = new V().crossVectors(x, b).normalize();
    return out.makeBasis(x, new V().crossVectors(z, x), z);
  };
  const xoayKhung = (a1, b1, a0, b0) => new Q().setFromRotationMatrix(khung(a1, b1).multiply(khung(a0, b0).transpose()));
  const huong = (len, ben) => { // xoay sao cho trục đứng của người theo len, trục sang trái theo ben
    const y = len.clone().normalize(), z = new V().crossVectors(ben, y).normalize(), x = new V().crossVectors(y, z);
    return new Q().setFromRotationMatrix(new M().makeBasis(x, y, z));
  };

  class KiemSi {
    constructor(scene, { nguoi: ai = "nam", ribbon = null, do: boDo = {} } = {}) {
      this.group = new THREE.Group(); scene.add(this.group);
      this.m = mau[ai]; this.ai = ai; this.chinhDang = true;
      this.xuong = {}; this.R = {}; this.T = {}; this.co = {};
      for (const n of this.m.thuTu) { const b = new THREE.Bone(); b.name = n; b.scale.setScalar(CO[ai] ?? 1); this.group.add(b); this.xuong[n] = b; this.R[n] = new Q(); this.T[n] = this.m.xuong[n].h.clone(); }
      this.bong = { value: 0 }; this.tenu = new Map();
      this.luoi = this.m.manh.map((p) => {
        const mat = p.cuaNguoi ? coBong(p.mat, this.bong) : chatLieu(vat.o_chat_lieu[p.mat.name]);
        const geo = p.che ? p.geo.clone() : p.geo;
        const o = new THREE.SkinnedMesh(geo, mat); o.bind(new THREE.Skeleton(p.xuong.map((n) => this.xuong[n]), p.nghich), p.bind);
        if (p.morph) o.morphTargetDictionary = p.morph; o.castShadow = !["mat", "mi", "rang", "long_may"].includes(p.ten); o.receiveShadow = true; o.frustumCulled = false; o.userData = p; this.group.add(o);
        return o;
      });
      this.do = {}; this.kiem = new THREE.Group(); this.group.add(this.kiem);
      // Nét mặt: morph có sẵn trên than_nguoi/mi/long_may/rang từ bước 3 rig; datMat cùng dạng dien.mjs.
      this.hinh = this.luoi.filter((o) => o.morphTargetDictionary); this.liec = [0, 0, 0, 0];
      // Tách hai mắt khỏi lưới "mat" để liếc từng mắt quanh tâm mắt, như dien.mjs; lưới gốc ẩn đi.
      this.matRoi = [];
      {
        const manhMat = this.luoi.filter((o) => o.userData.ten === "mat"), co = CO[ai] ?? 1, dau = this.m.xuong.head;
        const the = manhMat.map((o) => {
          const p = o.userData, hi = p.xuong.indexOf("head");
          const dm = new M().compose(dau.h, dau.q, new V(1, 1, 1).multiplyScalar(co)).multiply(p.nghich[hi]).multiply(p.bind);
          const pos = p.geo.attributes.position, ra = [];
          for (let i = 0; i < pos.count; i++) ra.push(new V().fromBufferAttribute(pos, i).applyMatrix4(dm));
          return ra;
        });
        for (const [ten, dauBen] of [["mat_trai", 1], ["mat_phai", -1]]) {
          const hop = new THREE.Box3();
          the.forEach((ds) => ds.forEach((q) => { if (Math.sign(q.x) === dauBen) hop.expandByPoint(q); }));
          const tam = hop.getCenter(new V()), nhom = new THREE.Group(); nhom.name = ten; nhom.position.copy(tam);
          manhMat.forEach((o, mi) => {
            const geo = new THREE.BufferGeometry(), P = new Float32Array(the[mi].length * 3);
            the[mi].forEach((q, i) => P.set([q.x - tam.x, q.y - tam.y, q.z - tam.z], i * 3));
            geo.setAttribute("position", new THREE.BufferAttribute(P, 3));
            for (const [tenAt, so] of [["normal", 3], ["uv", 2], ["color", 4]]) { const at = o.userData.geo.attributes[tenAt]; if (at) geo.setAttribute(tenAt, at.clone()); }
            const idx = o.userData.geo.index.array, giu = [];
            for (let i = 0; i < idx.length; i += 3) if (Math.sign((the[mi][idx[i]].x + the[mi][idx[i + 1]].x + the[mi][idx[i + 2]].x) / 3) === dauBen) giu.push(idx[i], idx[i + 1], idx[i + 2]);
            geo.setIndex(giu);
            const luoi = new THREE.Mesh(geo, o.material); luoi.name = o.userData.ten; luoi.frustumCulled = false; nhom.add(luoi);
          });
          this.group.add(nhom); this.matRoi.push({ nhom, tam });
        }
        manhMat.forEach((o) => { o.visible = false; });
      }
      // số đo cố định của bàn tay, bàn chân lúc nghỉ
      const h = (n) => this.m.xuong[n].h;
      this.tay = Object.fromEntries(["l", "r"].map((s) => {
        const f = new V().subVectors(h("middle_01_" + s), h("hand_" + s)), c = new V().subVectors(h("index_01_" + s), h("pinky_01_" + s)), sg = s === "l" ? 1 : -1;
        const F = khung(f, c), e = [0, 1, 2].map((i) => new V().setFromMatrixColumn(F, i));
        const long = new V().crossVectors(e[1], e[0]).multiplyScalar(-sg).normalize();
        const k = ai === "nu" ? 0.93 * CO.nu : 1;
        return [s, { F0: e[0], F1: e[1], e, sg, lech: e[0].clone().multiplyScalar(0.076 * k).addScaledVector(long, 0.029 * k), ngon: this.nam(s, e, sg) }];
      }));
      this.chan = Object.fromEntries(["l", "r"].map((s) => { const d = new V().subVectors(h("ball_" + s), h("foot_" + s)); return [s, { yaw: Math.atan2(d.x, d.z), pitch: Math.atan2(d.y, Math.hypot(d.x, d.z)), cao: h("foot_" + s).y }]; }));
      this.v = Array.from({ length: SO_KHOP }, () => new V());
      if (ribbon !== null) {
        const g = new THREE.PlaneGeometry(0.045, 0.34, 1, 8); g.translate(0, -0.17, 0);
        this.dai = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: ribbon, roughness: 0.8, side: THREE.DoubleSide })); this.dai.castShadow = true; this.group.add(this.dai);
      }
      // vệt kiếm mờ, giống Figure
      this.hist = []; this.trailN = 14; const n = this.trailN, tg = this.trailGeo = new THREE.BufferGeometry(), ti = [];
      tg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 6), 3)); tg.setAttribute("color", new THREE.BufferAttribute(new Float32Array(n * 8), 4));
      for (let i = 0; i < n - 1; i++) ti.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      tg.setIndex(ti);
      this.trail = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide })); this.trail.frustumCulled = false; scene.add(this.trail);
      const macDinh = Object.fromEntries(kho.mac_dinh.map((id) => [mon[id].loai, id]));
      for (const l of LOAI) this.mac(l, l in boDo ? boDo[l] : macDinh[l] ?? null);
    }
    // Nét mặt + liếc mắt, cùng dạng dien.mjs: w là bảng morph (tên không left/right chạy cả hai bên), liec [ex, ey, ex, ey] độ.
    datMat(w = {}, liec = [0, 0, 0, 0]) {
      const tenPhu = (n) => n.replace(/-(left|right)-/, "-");
      for (const m of this.hinh) for (const [n, i] of Object.entries(m.morphTargetDictionary)) m.morphTargetInfluences[i] = (w[n] ?? 0) + (tenPhu(n) !== n ? w[tenPhu(n)] ?? 0 : 0);
      this.liec = liec;
    }
    nam(s, e, sg, doc = 0.42) { // góc co ngón quanh chuôi; bàn tay càng nghiêng so với chuôi (doc nhỏ) ngón cái càng co ôm chuôi
      const o = {}, co = THREE.MathUtils.clamp(1 + (0.42 - doc) * 1.6, 0.72, 1.6), am = [1.05, 1.35, 0.75].map((a) => a * (0.92 + 0.08 * co)), tm = [0.4, 0.43, 0.46].map((a) => a * co);
      for (const f of ["index", "middle", "ring", "pinky"]) { let r = new Q(); am.forEach((a, k) => { r = new Q().setFromAxisAngle(e[1], -sg * a).multiply(r); o[`${f}_0${k + 1}_${s}`] = r; }); }
      // Ngón cái gập quanh trục ngang bàn tay e[1] ngược chiều bốn ngón; trục cũ gần dọc ngón nên chỉ xoắn, đầu ngón vẫn chĩa ra (đo do-ngon-cai.mjs: 4,6 -> 3,4 cm)
      let r = new Q(); tm.forEach((a, k) => { r = new Q().setFromAxisAngle(e[1], sg * a).multiply(r); o[`thumb_0${k + 1}_${s}`] = r; });
      return o;
    }
    // Thay món của một loại. id null là cởi ra.
    mac(loai, id) {
      this.do[loai] = id;
      if (loai === "shinai") {
        this.kiem.clear(); this.loaiKiem = id ? id.replace("shinai_", "") : null;
        if (id) { const n = kiemGoc.scene.getObjectByName(id).clone(true); n.traverse((o) => { if (o.isMesh) { o.material = chatLieu(vat.o_chat_lieu[o.material.name] ?? o.material.name); o.castShadow = true; } }); this.kiem.add(n); }
        return;
      }
      const d = this.do, co = (l) => !!d[l];
      for (const o of this.luoi) {
        const t = o.userData.ten;
        if (o.userData.cuaNguoi) { if (t === "toc") o.visible = !co("tenugui") && !co("men"); if (t === "quan_lot") o.visible = !co("hakama"); if (t === "ao_lot") o.visible = !co("keikogi"); continue; } // lót ẩn dưới hakama/áo, khỏi lộ qua vải khi bước dài
        const l = t.startsWith("kote") ? "kote" : t === "vat_ao" ? "keikogi" : t;
        o.visible = co(l) && (t !== "vat_ao" || !co("hakama")) && (t !== "zekken" || co("tare"));
        if (o.visible) { const n = o.userData.mat.name; o.material = chatLieu(mon[d[l]].thay_chat_lieu[n] ?? vat.o_chat_lieu[n]); if (t === "tenugui") { const g = o.material; if (!this.tenu.has(g)) this.tenu.set(g, coBong(g, this.bong)); o.material = this.tenu.get(g); } }
      }
      this.bong.value = co("men") ? 0.62 : 0;
      const than = this.luoi.find((o) => o.userData.che), g = than.userData.che, giau = [false, co("keikogi"), co("hakama"), co("kote")];
      than.geometry.setIndex([].concat(...g.filter((_, i) => !giau[i])));
    }
    fk() {
      for (const n of this.m.thuTu) {
        const x = this.m.xuong[n], p = x.cha;
        if (p) this.T[n].subVectors(x.h, this.m.xuong[p].h).applyQuaternion(this.R[p]).add(this.T[p]);
        this.R[n].copy(this.co[n] ?? (p ? this.R[p] : this.R[n]));
      }
    }
    // Chỉnh dáng theo ảnh người thật, làm thử ở đây; nơi đúng của nó là lõi (Skeleton.cpp, Match.cpp)
    chinh(v, fwd) {
      const ss = THREE.MathUtils.smoothstep, sai = v[J.AnR].clone().sub(v[J.AnL]).setY(0).length(), gio = ss(v[J.Butt].y, 1.25, 1.65);
      const nhac = Math.max(0, v[J.ToL].y - 0.036), bay = ss(nhac, 0.004, 0.03);
      const w = ss(sai, 0.38, 0.68) * (1 - 0.6 * gio) * (1 - 0.75 * bay), ha = 0.07 * w, nga = 0.03 * w; // bước dài: hông hạ, gối trước gập, thân ngả theo
      for (const n of ["Pelvis", "HipL", "HipR"]) v[J[n]].y -= ha;
      for (const [n, k] of [["Chest", 1], ["ShL", 1], ["ShR", 1], ["Neck", 1.15], ["Head", 1.4], ["ElL", 0.6], ["ElR", 0.6]]) { v[J[n]].y -= ha; v[J[n]].addScaledVector(fwd, nga * k); }
      for (const n of ["AnL", "ToL", "KnL"]) v[J[n]].addScaledVector(fwd, -0.16 * w); // chân trái còn đạp ở phía sau nên gần thẳng
      v[J.ToL].y += nhac * 5; v[J.AnL].y += nhac * 6.5; // chân trái đang rút theo thì nhấc hẳn khỏi sàn
    }
    // Chi hai đoạn: a gốc, b khớp giữa, c đầu cuối
    chi(a, b, c, dich, cuc) {
      const H = this.m.xuong, A = this.T[a], u0 = new V().subVectors(H[b].h, H[a].h), v0 = new V().subVectors(H[c].h, H[b].h), l1 = u0.length(), l2 = v0.length();
      const d = new V().subVectors(dich, A), L = Math.min(d.length(), (l1 + l2) * 0.9985); d.normalize();
      const q = (l1 * l1 + L * L - l2 * l2) / (2 * L), hh = Math.sqrt(Math.max(l1 * l1 - q * q, 0));
      const pl = cuc.clone().addScaledVector(d, -cuc.dot(d)).normalize(), B = A.clone().addScaledVector(d, q).addScaledVector(pl, hh), C = A.clone().addScaledVector(d, L);
      const u1 = B.clone().sub(A), v1 = C.clone().sub(B), n0 = new V().crossVectors(u0, v0), n1 = new V().crossVectors(u1, v1);
      const du = xoayKhung(u1, new V().crossVectors(n1, u1), u0, new V().crossVectors(n0, u0)), xo = a.startsWith("upperarm") && "upperarm_twist_01_" + a.slice(-1);
      if (xo && H[xo]) { // vai chỉ vung, phần xoắn dồn xuống gần khuỷu nên cơ vai không phồng
        const Rp = this.co[H[a].cha] ?? this.R[H[a].cha], y = u1.clone().normalize(), sw = new Q().setFromUnitVectors(u0.clone().normalize().applyQuaternion(Rp), y).multiply(Rp);
        const D = du.clone().multiply(sw.clone().invert()); let g = 2 * Math.atan2(D.x * y.x + D.y * y.y + D.z * y.z, D.w); if (g > Math.PI) g -= 2 * Math.PI; if (g < -Math.PI) g += 2 * Math.PI;
        this.co[a] = new Q().setFromAxisAngle(y, g * 0.25).multiply(sw); this.co[xo] = du;
      } else this.co[a] = du;
      this.co[b] = xoayKhung(v1, new V().crossVectors(n1, v1), v0, new V().crossVectors(n0, v0));
      return dich.distanceTo(C);
    }
    update(pose, offset = 0, cutting = false, firstPerson = false) {
      const v = this.v, H = this.m.xuong;
      for (let k = 0; k < SO_KHOP; k++) v[k].fromArray(pose, (offset * SO_KHOP + k) * 3);
      const d = (a, b) => new V().subVectors(v[J[a]], v[J[b]]), fwd = v[J.Fwd].clone().setY(0).normalize();
      if (this.chinhDang) this.chinh(v, fwd);
      this.co = {};
      // thân
      const hong = huong(d("Chest", "Pelvis"), d("HipL", "HipR")), nguc = huong(d("Neck", "Pelvis"), d("ShL", "ShR"));
      const dau = huong(d("Head", "Neck").multiplyScalar(0.35).normalize().add(Y), new V().crossVectors(Y, fwd));
      const goc_ = this.m.thuTu[0];
      // lưng dài, ngực mở, cằm thu: ngả ngực và cổ về sau một chút so với đường xương của lõi
      const trai0 = new V().crossVectors(Y, fwd), nga = (q, d) => new Q().setFromAxisAngle(trai0, d * Math.PI / 180).multiply(q);
      const nguc0 = nguc.clone(); const dung = 1 - THREE.MathUtils.smoothstep(d("Neck", "Pelvis").normalize().dot(fwd), 0.09, 0.2); nguc.copy(nga(nguc0, -7 * dung));
      const nghieng = this.ai === "nu" ? -7 : -3; this.co[goc_] = hong; this.co.pelvis = nga(hong, nghieng); this.co.spine_01 = nga(hong.clone().slerp(nguc0, 0.35), 2 + nghieng * 0.3); this.co.spine_02 = nga(hong.clone().slerp(nguc0, 0.7), -1); this.co.spine_03 = nguc;
      this.co.neck_01 = nga(nguc0.clone().slerp(dau, 0.5), -9 * dung); this.co.head = dau;
      this.R[goc_].copy(hong);
      const giua = new V().addVectors(H.thigh_l.h, H.thigh_r.h).multiplyScalar(0.5), hongDich = new V().addVectors(v[J.HipL], v[J.HipR]).multiplyScalar(0.5);
      const chanDai = H.thigh_l.h.y - H.foot_l.h.y; hongDich.y += (chanDai - 0.85) + (this.chan.l.cao - 0.075);
      this.T[goc_].copy(H[goc_].h).sub(giua).applyQuaternion(hong).add(hongDich);
      this.fk();
      // Tay thiếu tầm thì đưa vai rồi đưa người theo, như khi vươn chém thật
      let truot = 0, daKeo = 0; const vuon = { l: 0, r: 0 };
      for (let lan = 0; lan < 6; lan++) {
      // vai đi theo tay
      for (const [s, S] of [["l", "ShL"], ["r", "ShR"]]) {
        const u0 = new V().subVectors(this.T["upperarm_" + s], this.T["clavicle_" + s]).normalize();
        const nang = Math.max(0, d(s === "l" ? "ElL" : "ElR", S).normalize().y + 0.2);
        const u1 = u0.clone().addScaledVector(Y, nang * 0.55).addScaledVector(Y, -0.05).addScaledVector(fwd, (s === "r" ? 0.06 : -0.08) + 0.9 * Math.min(1, vuon[s] / 2)).normalize();
        this.co["clavicle_" + s] = new Q().setFromUnitVectors(u0, u1).multiply(nguc);
      }
      // chân
      for (const [s, a, t, k, hi] of [["l", "AnL", "ToL", "KnL", "HipL"], ["r", "AnR", "ToR", "KnR", "HipR"]]) {
        this.fk();
        const c = this.chan[s], x = d(t, a), f = x.clone().setY(0), pit = Math.atan2(x.y, f.length()) + 0.2966, yaw = f.lengthSq() > 1e-6 ? Math.atan2(f.x, f.z) : Math.atan2(fwd.x, fwd.z);
        const qy = new Q().setFromAxisAngle(Y, yaw - c.yaw * 0.35), qf = qy.clone().multiply(new Q().setFromAxisAngle(X, -pit));
        const dich = v[J[a]].clone(); dich.y += c.cao - 0.089; dich.y = Math.max(dich.y, c.cao);
        const mid = new V().addVectors(v[J[hi]], v[J[a]]).multiplyScalar(0.5), cuc = v[J[k]].clone().sub(mid).multiplyScalar(4).addScaledVector(fwd, 0.25);
        this.lechChan = this.chi("thigh_" + s, "calf_" + s, "foot_" + s, dich, cuc); this.co["foot_" + s] = qf; this.co["ball_" + s] = qy.clone().multiply(new Q().setFromAxisAngle(X, Math.max(0, -pit) * 0.15));
      }
      // kiếm: tsuba đúng chỗ của lõi, chuôi dài như đồ thật
      const h = d("Tip", "Butt").normalize(), luoi = v[J.Edge].clone().addScaledVector(h, -v[J.Edge].dot(h)).normalize();
      const dai = CHUOI[this.loaiKiem] ?? 0.375, butt = v[J.Butt].clone().addScaledVector(h, -LUI - truot), gl = butt.clone().addScaledVector(h, dai + 0.002 - 0.042 - 0.255);
      this.kiem.position.copy(butt);
      { const y = h, z = luoi.clone().negate(), x = new V().crossVectors(y, z); this.kiem.quaternion.setFromRotationMatrix(new M().makeBasis(x, y, z)); }
      this.lech = 0; this.truot = truot; const keo = new V();
      const trai = new V().crossVectors(Y, fwd);
      const benTrai = new V().crossVectors(luoi, h).multiplyScalar(-1); // sang trái của người cầm khi lưỡi hướng xuống
      for (const [s, g, f0, El] of [["l", gl, [0.345, 0.94, -0.34], "ElL"], ["r", gl.clone().addScaledVector(h, 0.255), [0.427, 0.977, 0.215], "ElR"]]) {
        this.fk();
        const t = this.tay[s], cs = Math.sqrt(1 - f0[0] ** 2);
        const p = luoi.clone().multiplyScalar(f0[1]).addScaledVector(benTrai, f0[2]);
        const cang = g.clone().sub(v[J[El]]); cang.addScaledVector(h, -cang.dot(h)); if (cang.length() > 0.05) p.addScaledVector(cang.normalize(), 0.35);
        p.normalize();
        const f = h.clone().multiplyScalar(f0[0]).addScaledVector(p, cs); let Rh = xoayKhung(f, h, t.F0, t.F1);
        let co = g.clone().sub(t.lech.clone().applyQuaternion(Rh));
        const sh = v[J[s === "l" ? "ShL" : "ShR"]], mid = new V().addVectors(sh, v[J[s === "l" ? "HaL" : "HaR"]]).multiplyScalar(0.5);
        const cuc = v[J[El]].clone().sub(mid).multiplyScalar(3).addScaledVector(trai, s === "l" ? -0.2 : 0.2).addScaledVector(Y, -0.9); // khuỷu xuôi xuống sát sườn
        let hut = this.chi("upperarm_" + s, "lowerarm_" + s, "hand_" + s, co, cuc), doc = 0.42;
        for (let k = 0; k < 3; k++) { // bàn tay thuận theo cẳng tay trong tầm một bàn tay nắm chuôi làm được
          const A = this.T["upperarm_" + s], u0 = new V().subVectors(H["lowerarm_" + s].h, H["upperarm_" + s].h).applyQuaternion(this.co["upperarm_twist_01_" + s] ?? this.co["upperarm_" + s]);
          const c = co.clone().sub(A).sub(u0).normalize(); doc = THREE.MathUtils.clamp(c.dot(h), NGHIENG[0], NGHIENG[1]);
          const ngang = c.addScaledVector(h, -c.dot(h)), g1 = ngang.length() > 1e-3 ? Math.min(p.angleTo(ngang), QUAY * Math.min(1, ngang.length() / 0.3)) : 0;
          const p1 = p.clone(); if (g1 > 1e-4) p1.applyAxisAngle(new V().crossVectors(p, ngang).normalize(), g1);
          Rh = xoayKhung(h.clone().multiplyScalar(doc).addScaledVector(p1, Math.sqrt(1 - doc * doc)), h, t.F0, t.F1);
          co = g.clone().sub(t.lech.clone().applyQuaternion(Rh)); hut = this.chi("upperarm_" + s, "lowerarm_" + s, "hand_" + s, co, cuc);
        } this.lech = Math.max(this.lech, hut); if (hut > 0.004) vuon[s]++; keo.addScaledVector(co.clone().sub(this.T["upperarm_" + s]).normalize(), hut * 0.75); this.co["hand_" + s] = Rh;
        const ngon = this.nam(s, t.e, t.sg, doc);
        for (const n in ngon) this.co[n] = Rh.clone().multiply(ngon[n]);
      }
      this.fk();
      if (this.lech < 0.004) break;
      if (daKeo < 0.06) { keo.clampLength(0, 0.03); daKeo += keo.length(); this.T[goc_].add(keo); } else truot += this.lech; // hết tầm người thì thu kiếm về
      }
      for (const n of this.m.thuTu) { const b = this.xuong[n]; b.position.copy(this.T[n]); b.quaternion.copy(this.R[n]).multiply(H[n].q); }
      this.matRoi.forEach(({ nhom, tam }, i) => { // mắt đi theo đầu, liếc quanh tâm mắt trong hệ nghỉ của đầu
        nhom.position.copy(tam).sub(H.head.h).applyQuaternion(this.R.head).add(this.T.head);
        const e = new THREE.Euler(-this.liec[i * 2 + 1] * Math.PI / 180, this.liec[i * 2] * Math.PI / 180, 0, "YXZ");
        nhom.quaternion.copy(this.R.head).multiply(new Q().setFromEuler(e));
      });
      this.hist.unshift([v[J.Tip].clone(), new V().lerpVectors(v[J.Tsuba], v[J.Tip], 0.62), cutting ? 1 : 0]);
      if (this.hist.length > this.trailN) this.hist.pop();
      const vp = this.trailGeo.attributes.position, vc = this.trailGeo.attributes.color;
      for (let i = 0; i < this.trailN; i++) {
        const e = this.hist[Math.min(i, this.hist.length - 1)], a = e[2] * 0.26 * (1 - i / (this.trailN - 1));
        vp.setXYZ(i * 2, e[0].x, e[0].y, e[0].z); vp.setXYZ(i * 2 + 1, e[1].x, e[1].y, e[1].z); vc.setXYZW(i * 2, 1, 0.95, 0.85, a); vc.setXYZW(i * 2 + 1, 1, 0.95, 0.85, a * 0.15);
      }
      vp.needsUpdate = vc.needsUpdate = true;
      if (this.dai) { this.dai.position.copy(this.T.spine_02).addScaledVector(fwd, -0.122); this.dai.quaternion.setFromAxisAngle(Y, Math.atan2(-fwd.x, -fwd.z)); }
      // góc nhìn thứ nhất: giấu đầu
      if (this.nhin !== firstPerson) { this.nhin = firstPerson; for (const o of this.luoi) if (["men", "tenugui", "toc", "mat", "mi", "long_may", "rang"].includes(o.userData.ten)) o.layers.set(firstPerson ? 1 : 0); for (const { nhom } of this.matRoi) nhom.traverse((o) => o.layers.set(firstPerson ? 1 : 0)); }
    }
  }
  return { KiemSi, du_lieu: kho, mon, chatLieu, texture: tex };
}
