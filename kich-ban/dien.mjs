// Máy diễn: đọc <người>-dien.glb (xương, động tác, nét mặt) và <mã>.<người>.json (mặt, mắt, kiếm, đồ rời) rồi diễn theo thời gian.
// const d = await taiNguoi({ THREE, GLTFLoader, goc: "../kich-ban/dong-tac/", nguoi: "nam" });
// const v = await d.mo("khong-co-gi-1"); scene.add(d.goc); mỗi khung: v.toi(giay); xong khi giay >= v.dai
export async function taiNguoi({ THREE, GLTFLoader, goc, nguoi, doc = async (f) => (await fetch(goc + f)).json(), glb = () => new GLTFLoader().loadAsync(goc + nguoi + "-dien.glb") }) {
  const g = await glb(), goc3 = new THREE.Group(), may = new THREE.AnimationMixer(g.scene), hinh = [];
  goc3.add(g.scene);
  g.scene.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; if (o.morphTargetDictionary) hinh.push(o); } });
  const mat = ["mat_trai", "mat_phai"].map((n) => { const o = g.scene.getObjectByName(n); return { o, q0: o.quaternion.clone() }; });
  const xuong = Object.fromEntries((() => { const a = []; g.scene.traverse((o) => o.isBone && a.push([o.name, o])); return a; })());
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
  const d = { goc: goc3, nguoi3: g.scene, xuong, hinh, nghi, tamMat: mat.map(({ o }) => o.getWorldPosition(new THREE.Vector3()).toArray()), dauNghi: null, datMat, dungMay: () => may.stopAllAction(),
    async mo(ma) {
      const J = await doc(`${ma}.${nguoi}.json`), clip = THREE.AnimationClip.findByName(g.animations, ma);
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
