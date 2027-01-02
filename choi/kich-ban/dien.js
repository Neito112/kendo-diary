// Máy diễn: đọc thân chung vat-pham/mo-hinh/<người>-nguoi.glb (55 xương, nét mặt chép ở bước 3 rig)
// và <mã>.<người>.json (mặt, mắt, kiếm, đồ rời) rồi diễn theo thời gian. Động tác nướng cũ trong
// <người>-dien.glb chỉ nạp lười khi gọi mo(), áp clip lên cùng thân này theo tên xương.
// const d = await taiNguoi({ THREE, GLTFLoader, MeshoptDecoder, goc: "../kich-ban/dong-tac/", nguoi: "nam" });
// const v = await d.mo("khong-co-gi-1"); scene.add(d.goc); mỗi khung: v.toi(giay); xong khi giay >= v.dai
export async function taiNguoi({ THREE, GLTFLoader, MeshoptDecoder, goc, nguoi, doc = async (f) => (await fetch(goc + f)).json(),
  glb = () => new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(new URL(`../vat-pham/mo-hinh/${nguoi}-nguoi.glb`, import.meta.url).href),
  clipGlb = () => new GLTFLoader().loadAsync(goc + nguoi + "-dien.glb") }) {
  const g = await glb(), goc3 = new THREE.Group(), may = new THREE.AnimationMixer(g.scene), hinh = [];
  goc3.add(g.scene);
  g.scene.updateMatrixWorld(true);
  const xuong = Object.fromEntries((() => { const a = []; g.scene.traverse((o) => o.isBone && a.push([o.name, o])); return a; })());
  // Vị trí thế giới lúc nghỉ của một lưới da: hình học nguoi nén lượng tử, tỉ lệ nằm trong inverseBindMatrices.
  const theGioi = (m) => {
    const dq = new THREE.Matrix4().multiplyMatrices(m.skeleton.bones[0].matrixWorld, m.skeleton.boneInverses[0]);
    const p = m.geometry.attributes.position, v = new THREE.Vector3(), ra = [];
    for (let i = 0; i < p.count; i++) ra.push(v.fromBufferAttribute(p, i).applyMatrix4(dq).clone());
    return ra;
  };
  const xuongTroi = (m) => {
    const si = m.geometry.attributes.skinIndex, sw = m.geometry.attributes.skinWeight, ra = [];
    for (let i = 0; i < si.count; i++) { let b = 0, w = -1; for (let k = 0; k < 4; k++) { const x = sw.getComponent(i, k); if (x > w) { w = x; b = si.getComponent(i, k); } } ra.push(m.skeleton.bones[b].name); }
    return ra;
  };
  // Tách hai mắt lúc chạy: file nguoi gộp một lưới "mat" da theo xương head; sảnh cần xoay từng mắt quanh tâm mắt.
  if (!g.scene.getObjectByName("mat_trai")) {
    const nhomMat = g.scene.getObjectByName("mat"), manh = [];
    nhomMat.traverse((o) => { if (o.isSkinnedMesh) manh.push(o); });
    const the = manh.map(theGioi);
    for (const [ten, dau] of [["mat_trai", 1], ["mat_phai", -1]]) { // mặt nhìn +z thì trái của người là +x
      const tam = new THREE.Box3();
      the.forEach((ds) => ds.forEach((p) => { if (Math.sign(p.x) === dau) tam.expandByPoint(p); }));
      const giua = tam.getCenter(new THREE.Vector3()), nhom = new THREE.Group(); nhom.name = ten; nhom.position.copy(giua);
      manh.forEach((m, mi) => {
        const geo = new THREE.BufferGeometry(), P = new Float32Array(the[mi].length * 3);
        the[mi].forEach((p, i) => P.set([p.x - giua.x, p.y - giua.y, p.z - giua.z], i * 3));
        geo.setAttribute("position", new THREE.BufferAttribute(P, 3));
        for (const [tenAt, so] of [["normal", 3], ["uv", 2]]) { const at = m.geometry.attributes[tenAt]; if (!at) continue; const A = new Float32Array(at.count * so); for (let i = 0; i < at.count; i++) for (let c = 0; c < so; c++) A[i * so + c] = at.getComponent(i, c); geo.setAttribute(tenAt, new THREE.BufferAttribute(A, so)); }
        const idx = m.geometry.index.array, giu = [];
        for (let i = 0; i < idx.length; i += 3) if (Math.sign((the[mi][idx[i]].x + the[mi][idx[i + 1]].x + the[mi][idx[i + 2]].x) / 3) === dau) giu.push(idx[i], idx[i + 1], idx[i + 2]);
        geo.setIndex(giu);
        const luoi = new THREE.Mesh(geo, m.material); luoi.name = m.name; luoi.castShadow = luoi.receiveShadow = true; luoi.frustumCulled = false; nhom.add(luoi);
      });
      g.scene.add(nhom); g.scene.updateMatrixWorld(true); xuong.head.attach(nhom); // gắn cứng vào đầu, giữ nguyên chỗ
    }
    nhomMat.visible = false;
  }
  // Cắt da dưới áo lúc chạy (file giữ nguyên da cho KiemSi): bỏ tam giác nằm trọn dưới keikogi/hakama,
  // giữ tam giác biên và phần ngực lộ ở cổ áo, như vùng che của vat-pham/nguon/nhan-vat.js.
  {
    const than = g.scene.getObjectByName("than_nguoi"), troi = xuongTroi(than), the = theGioi(than);
    const co = xuong.neck_01.getWorldPosition(new THREE.Vector3());
    const cat = troi.map((n, i) => /^(spine|clavicle|upperarm|pelvis|thigh)/.test(n)
      && !(the[i].z > co.z - .02 && the[i].y > co.y - .17 && Math.abs(the[i].x) < .075));
    const idx = than.geometry.index.array, giu = [];
    for (let i = 0; i < idx.length; i += 3) if (cat[idx[i]] + cat[idx[i + 1]] + cat[idx[i + 2]] < 2) giu.push(idx[i], idx[i + 1], idx[i + 2]); // cắt cả tam giác biên >=2 đỉnh dưới áo, hết da lộ lấm tấm ở tay áo
    than.geometry = than.geometry.clone(); than.geometry.setIndex(giu);
    for (const n of ["quan_lot", "ao_lot"]) { const o = g.scene.getObjectByName(n); if (o) o.visible = false; } // lót trong hakama/áo, khỏi lộ qua vải
  }
  g.scene.traverse((o) => { if (o.isMesh && o.visible) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; if (o.morphTargetDictionary) hinh.push(o); } });
  const mat = ["mat_trai", "mat_phai"].map((n) => { const o = g.scene.getObjectByName(n); return { o, q0: o.quaternion.clone() }; });
  const q = new THREE.Quaternion(), qg = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, "YXZ");
  const tenPhu = (n) => n.replace(/-(left|right)-/, "-"); // "eye-left-closure" chạy theo "eye-closure"
  function datMat(w, liec) {
    for (const m of hinh) for (const [n, i] of Object.entries(m.morphTargetDictionary)) m.morphTargetInfluences[i] = (w[n] ?? 0) + (tenPhu(n) !== n ? w[tenPhu(n)] ?? 0 : 0);
    mat.forEach(({ o, q0 }, i) => { // xoay quanh tâm mắt theo hệ của cả người: sang trái dương, ngước lên dương
      e.set(-liec[i * 2 + 1] * Math.PI / 180, liec[i * 2] * Math.PI / 180, 0);
      xuong.head.getWorldQuaternion(qg); g.scene.getWorldQuaternion(q); qg.premultiply(q.invert()); // đầu so với người
      const nghi = d.dauNghi; q.setFromEuler(e); // quay trong hệ dáng nghỉ của đầu
      o.quaternion.copy(nghi.clone().invert()).multiply(q).multiply(nghi).multiply(q0);
    });
  }
  // dáng nghỉ của từng xương trong hệ của người (p, q) và trong hệ của xương cha (pl, ql): may-dung.mjs dựng tư thế từ đây
  g.scene.updateMatrixWorld(true);
  const nghi = Object.fromEntries(Object.entries(xuong).map(([n, b]) => [n, { cha: b.parent?.isBone ? b.parent.name : null, p: b.getWorldPosition(new THREE.Vector3()).toArray(), q: b.getWorldQuaternion(new THREE.Quaternion()).toArray(), pl: b.position.toArray(), ql: b.quaternion.toArray() }]));
  let clips = null;
  const d = { goc: goc3, nguoi3: g.scene, xuong, hinh, nghi, tamMat: mat.map(({ o }) => o.getWorldPosition(new THREE.Vector3()).toArray()), dauNghi: null, datMat, dungMay: () => may.stopAllAction(),
    async mo(ma) {
      const J = await doc(`${ma}.${nguoi}.json`);
      clips ??= (await clipGlb()).animations;
      const clip = THREE.AnimationClip.findByName(clips, ma);
      if (!clip) throw new Error("chưa có động tác " + ma);
      may.stopAllAction(); const a = may.clipAction(clip); a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; a.play();
      return { dai: J.khung / J.fps, J, dung() { may.stopAllAction(); datMat({}, [0, 0, 0, 0]); },
        toi(t) {
          const k = Math.max(0, Math.min(J.khung - 1, Math.round(t * J.fps)));
          a.paused = false; a.time = Math.min(k / J.fps, clip.duration); may.update(0);
          const [x, z, huong] = J.goc[k]; g.scene.position.set(x, 0, z); g.scene.rotation.y = huong;
          datMat(J.mat[k], J.mat_liec[k]);
          // kiếm: [đuôi chuôi, mũi, hướng ngược lưỡi]; đồ rời: vị trí và quaternion áp lên lưới ở dáng nghỉ. Cả hai trong hệ của g.scene.
          return { k, shinai: J.shinai?.[Math.min(k, J.shinai.length - 1)] ?? null, doRoi: J.do_roi ? { mon: J.do_roi.mon, dat: J.do_roi.khung[k] } : null };
        } };
    } };
  g.scene.updateMatrixWorld(true); d.dauNghi = xuong.head.getWorldQuaternion(new THREE.Quaternion());
  return d;
}
