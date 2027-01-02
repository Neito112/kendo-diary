// Mặc đồ thật cho người diễn: gắn từng món của vat-pham/mo-hinh/<người>-do.glb vào xương cùng tên của d (từ taiNguoi).
// const g = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync("../vat-pham/mo-hinh/nam-do.glb");
// const mon = macDo({ THREE, d, do: g, mon: canh.J?.do ?? ["keikogi", "hakama"] });   // mon.men.visible = false để cởi; đồ rời: mon.roi("men", dat)
export function macDo({ THREE, d, do: g, mon, chatLieu = (m) => m }) {
  g.scene.updateMatrixWorld(true); const nghi = {}; g.scene.traverse((o) => { if (o.isBone) nghi[o.name] = o; });
  const co = (n) => { // xương mà người diễn chưa có (xương xoắn bắp tay) thì thêm vào dưới xương cha, đúng dáng nghỉ của bộ đồ
    if (d.xuong[n]) return d.xuong[n]; const b = new THREE.Bone(), a = nghi[n]; b.name = n; b.position.copy(a.position); b.quaternion.copy(a.quaternion); co(a.parent.name).add(b); return (d.xuong[n] = b);
  };
  const ra = {}, tim = []; g.scene.traverse((o) => { if (o.isSkinnedMesh) tim.push(o); });
  for (const o of tim) {
    const ten = !o.parent.isBone && o.parent.children.length > 1 && o.parent.children.every((c) => c.isSkinnedMesh) ? o.parent.name : o.name; if (!mon.includes(ten)) continue;
    const m = new THREE.SkinnedMesh(o.geometry, chatLieu(o.material)); m.name = ten; m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
    m.bind(new THREE.Skeleton(o.skeleton.bones.map((b) => co(b.name)), o.skeleton.boneInverses), o.bindMatrix); d.nguoi3.add(m); (ra[ten] ??= []).push(m);
  }
  /** Tháo một món ra thành đồ rời: đông cứng ở dáng nghỉ, rồi đặt theo doRoi.dat của mỗi khung. */
  ra.roi = (ten) => {
    const nhom = new THREE.Group(), v = new THREE.Vector3(); nhom.name = "roi_" + ten;
    for (const o of tim.filter((o) => (o.parent.name === ten || o.name === ten))) {
      const q = o.geometry.clone(), P = new Float32Array(q.attributes.position.count * 3); o.skeleton.update(); // hình học nén theo số nguyên, giải ra mét
      for (let i = 0; i < P.length / 3; i++) { v.fromBufferAttribute(q.attributes.position, i); o.applyBoneTransform(i, v); v.applyMatrix4(o.matrixWorld).toArray(P, i * 3); }
      q.setAttribute("position", new THREE.BufferAttribute(P, 3));
      q.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(P.length), 3)); // normal gốc nén Int8 chuẩn hoá: computeVertexNormals ghi số thực vào đó bị cắt thành 0 hết, đồ rời đen đặc
      q.computeVertexNormals(); const me = new THREE.Mesh(q, chatLieu(o.material)); me.castShadow = me.receiveShadow = true; nhom.add(me); // chất liệu theo từng mảnh của món, không lấy một chất liệu cho cả món
    }
    d.nguoi3.add(nhom); for (const m of ra[ten] ?? []) m.visible = false;
    return (dat) => { nhom.position.fromArray(dat, 0); nhom.quaternion.fromArray(dat, 3); };
  };
  return ra;
}
