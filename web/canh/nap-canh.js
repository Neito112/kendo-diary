// Nạp một cảnh (sân hoặc phòng) đã xuất từ canh/nguon. Đơn vị mét, gốc ở giữa sân, y lên, đỏ ở z=+1.4 nhìn về -z.
//   const canh = await napCanh(scene, renderer, "../canh", "san1");
//   canh.sun là đèn mặt trời (có thể null), canh.info là tệp json, canh.go() để dọn khi đổi cảnh.
// Ánh sáng gián tiếp và đèn trong cảnh đã nướng sẵn vào đỉnh (COLOR_1). Mặt trời và bóng người chạy thời gian thực.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";

function dungAnhSangNuong(mat, lmax) {
  // Màu ra = màu gỗ x (sáng nướng) + mặt trời thời gian thực + phản chiếu môi trường.
  // Bỏ phần khuếch tán của môi trường, vì ánh sáng nướng đã gồm phần đó.
  mat.onBeforeCompile = (s) => {
    s.uniforms.sangMax = { value: lmax };
    s.vertexShader = "attribute vec4 color_1;\nvarying vec3 vSang;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  vSang = color_1.rgb;");
    s.fragmentShader = "uniform float sangMax;\nvarying vec3 vSang;\n" + s.fragmentShader
      // Khe ván sàn: alpha của màu đỉnh là khoảng cách tới mép tấm (0 ở mép, 1 ở giữa). Tự mờ dần khi nhìn xa nên không rỗ hạt.
      .replace("#include <color_fragment>", `#include <color_fragment>
        #ifdef USE_COLOR_ALPHA
          float keVan = vColor.a, rongVan = max( fwidth( keVan ), 1e-4 );
          diffuseColor.rgb *= 1.0 - 0.8 * clamp( ( max( 0.035, rongVan ) - keVan ) / rongVan, 0.0, 1.0 ) * min( 1.0, 0.035 / rongVan );
        #endif`)
      .replace("#include <lights_fragment_maps>", "#include <lights_fragment_maps>\n  #if defined( RE_IndirectDiffuse )\n    irradiance = vSang * vSang * sangMax * PI;\n  #endif")
      .replace("#include <lights_fragment_end>", "float sangTai = clamp( dot( vSang * vSang * sangMax, vec3( 0.6 ) ), 0.0, 1.0 );\n  radiance *= mix( 0.25, 1.0, sangTai );\n#include <lights_fragment_end>")
      .replace("#include <opaque_fragment>", "outgoingLight = max( mix( vec3( dot( outgoingLight, vec3( 0.2126, 0.7152, 0.0722 ) ) ), outgoingLight, 1.28 ), 0.0 );\n#include <opaque_fragment>");
  };
  mat.customProgramCacheKey = () => "sang-nuong";
}

// Màu phát sáng theo tên vật liệu; còn lại là giấy đèn dầu.
const MAU_DEN = [[/^den_den_tran/, 0xfff4e0, 2.5], [/^den_led_do/, 0xff2a14, 2], [/^den_led_trang/, 0xf4f8ff, 1.6], [/^den_led_vang/, 0xffb020, 1.8], [/^den_led_luc/, 0x20ff70, 0.9], [/^den_den_long_do/, 0xff3a18, 1.6], [/^den_nen/, 0xff9a40, 3], [/^den_kinh_mo/, 0xdfeeff, 0.5], [/^den_(than|lua)/, 0xff5a14, 3]];

// Ngọn lửa: thẻ ảnh có sẵn, đung đưa và liếm lên theo đồng hồ.
function vatLieuLua(map) {
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { map: { value: map }, t: { value: 0 } },
    vertexShader: "varying vec2 vU; varying vec3 vP; void main() { vU = uv; vec4 p = modelMatrix * vec4( position, 1.0 ); vP = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",
    fragmentShader: `uniform sampler2D map; uniform float t; varying vec2 vU; varying vec3 vP;
      void main() { float k = floor( vP.x * 0.2 + 7.0 ) * 1.7 + floor( vP.z * 0.2 + 7.0 ) * 2.9, cao = 1.0 - vU.y; vec2 u = vU;
        u.x += cao * cao * ( 0.10 * sin( t * 7.0 + k + cao * 5.0 ) + 0.05 * sin( t * 13.0 + k * 2.0 + cao * 11.0 ) );
        u.y = 1.0 - cao * ( 1.06 + 0.10 * sin( t * 9.0 + k ) + 0.06 * sin( t * 17.0 + k * 3.0 ) );
        vec4 c = u.y < 0.0 || u.x < 0.0 || u.x > 1.0 ? vec4( 0.0 ) : texture2D( map, u );
        gl_FragColor = vec4( c.rgb * c.a * 0.75, 1.0 );
        #include <colorspace_fragment>
      }`,
  });
  m.name = "lua_chay"; m.map = map;
  return m;
}

// Tuyết hoặc cánh hoa rơi: hộp [x0,y0,z0,x1,y1,z1], tự chạy theo đồng hồ, không cần gọi mỗi khung hình.
function hatRoi({ hop, so = 800, mau = [1, 1, 1], co = 0.03, roi = 0.7, gio = 0.35 }) {
  const [x0, y0, z0, x1, y1, z1] = hop, P = new Float32Array(so * 3), g = new THREE.BufferGeometry();
  for (let i = 0; i < so; i++) { P[i * 3] = Math.random(); P[i * 3 + 1] = Math.random(); P[i * 3 + 2] = Math.random(); }
  g.setAttribute("position", new THREE.BufferAttribute(P, 3));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { t: { value: 0 }, a: { value: new THREE.Vector3(x0, y0, z0) }, b: { value: new THREE.Vector3(x1 - x0, y1 - y0, z1 - z0) }, mau: { value: new THREE.Color(...mau) }, co: { value: co }, cao: { value: 720 }, roi: { value: roi }, gio: { value: gio } },
    vertexShader: `uniform float t, co, cao, roi, gio; uniform vec3 a, b; varying float mo;
      void main() { float k = fract( position.x * 91.7 + position.z * 37.3 ); vec3 p = position;
        p.y = fract( p.y - t * roi * ( 0.7 + 0.6 * k ) / b.y ); mo = smoothstep( 0.0, 0.08, p.y ) * smoothstep( 1.0, 0.9, p.y );
        p.x = fract( p.x + t * gio / b.x + 0.35 / b.x * sin( t * ( 0.6 + k ) + k * 40.0 ) ); p.z = fract( p.z + 0.3 / b.z * cos( t * ( 0.5 + k ) + k * 70.0 ) );
        vec4 q = viewMatrix * vec4( a + p * b, 1.0 ); gl_Position = projectionMatrix * q; gl_PointSize = clamp( co * ( 0.6 + 0.8 * k ) * projectionMatrix[1][1] * cao * 0.5 / max( -q.z, 0.1 ), 1.0, 40.0 ); }`,
    fragmentShader: `uniform vec3 mau; varying float mo; void main() { float d = length( gl_PointCoord - 0.5 ) * 2.0; gl_FragColor = vec4( mau, mo * ( 1.0 - smoothstep( 0.35, 1.0, d ) ) * 0.9 );
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
  });
  const o = new THREE.Points(g, m); o.name = "hat_roi"; o.frustumCulled = false;
  o.onBeforeRender = (rd) => { m.uniforms.t.value = performance.now() / 1000; m.uniforms.cao.value = rd.domElement.height; };
  return o;
}

export async function napCanh(scene, renderer, goc, ten, { bong = 2048, tai } = {}) {
  // tai(k): phần đã tải của tệp hình, từ 0 tới 1. Máy chủ không báo cỡ tệp thì ước theo 8 MB.
  const [info, gltf, hdr] = await Promise.all([
    fetch(`${goc}/${ten}.json`).then((r) => { if (!r.ok) throw new Error(`Không tải được cảnh ${ten}`); return r.json(); }),
    new GLTFLoader().loadAsync(`${goc}/${ten}.glb`, (e) => tai?.(e.lengthComputable ? e.loaded / e.total : 1 - Math.exp(-e.loaded / 8e6))),
    new HDRLoader().loadAsync(`${goc}/${ten}.hdr`),
  ]);
  const root = gltf.scene, cu = { env: scene.environment, k: scene.environmentIntensity, nen: scene.background, fog: scene.fog, phoi: renderer.toneMappingExposure, tm: renderer.toneMapping };
  const an = renderer.capabilities.getMaxAnisotropy(), da = new Set();
  root.traverse((o) => {
    if (!o.isMesh) return;
    const m = o.material, giay = /^(giay|den)_/.test(m.name);
    o.receiveShadow = !giay; o.castShadow = !m.name.startsWith("den_") &&  // giấy cản nắng, chỉ đèn là không
       !/^(vach|go_san|go_deck|soi|reu|khe_san|ke_mau|troi_|tuyet|co_|la_thong|toi_xa)/.test(m.name);
    if (m.name.startsWith("den_lua")) {
      o.material = m.userData.lua ??= vatLieuLua(m.map); o.castShadow = false;
      o.onBeforeRender = () => { o.material.uniforms.t.value = performance.now() / 1000; }; return;
    }
    if (m.name.startsWith("troi_")) {  // vòm trời: chỉ là ảnh, không nhận đèn, không mờ theo sương
      o.material = m.userData.troi ??= new THREE.MeshBasicMaterial({ map: m.map, fog: false, side: THREE.DoubleSide, name: m.name });
      o.material.color.setScalar(info.sang_troi ?? 1); o.castShadow = o.receiveShadow = false; o.frustumCulled = false; return;
    }
    if (da.has(m)) return;
    da.add(m);
    const mau = info.mau_phu?.[m.name.replace(/_g$/, "")]; if (mau) m.color.setRGB(...mau);
    for (const t of [m.map, m.normalMap, m.roughnessMap]) if (t) t.anisotropy = an;
    if (m.transparent || m.alphaTest) { m.transparent = false; m.depthWrite = true; m.alphaTest = 0.45; m.side = THREE.DoubleSide; }
    if (m.name.startsWith("den_")) {
      const q = MAU_DEN.find(([r]) => r.test(m.name)); m.emissive.set(q?.[1] ?? 0xffb060); m.emissiveIntensity = q?.[2] ?? 1.6; m.emissiveMap = m.map;
    }
    else if (m.name.startsWith("giay_")) { m.emissive.setRGB(...(info.mau_giay ?? [1, 0.871, 0.687])); m.emissiveIntensity = info.giay ?? 2.2; m.emissiveMap = m.map; }
    if (info.bong_san != null && /^(go_san|go_deck)/.test(m.name)) { m.roughness = info.bong_san; m.roughnessMap = null; }
    if (m.name.startsWith("ke_mau")) { m.polygonOffset = true; m.polygonOffsetFactor = -1; }
    if (/^(muc|chu_)/.test(m.name)) { m.polygonOffset = true; m.polygonOffsetFactor = -4; m.polygonOffsetUnits = -4; }
    if (m.name.startsWith("vach_")) { m.emissive.setRGB(...(info.mau_vach ?? [1, 1, 1])); m.emissiveIntensity = 0.16; m.polygonOffset = true; m.polygonOffsetFactor = -2; }
    if (o.geometry.attributes.color_1) dungAnhSangNuong(m, info.sang_max);
  });
  scene.add(root);
  const hat = info.hat_roi ? hatRoi(info.hat_roi) : null; if (hat) scene.add(hat);

  const pm = new THREE.PMREMGenerator(renderer);
  hdr.mapping = THREE.EquirectangularReflectionMapping;
  const phanChieu = pm.fromEquirectangular(hdr), env = phanChieu.texture;
  hdr.dispose(); pm.dispose();
  scene.environment = env; scene.environmentIntensity = 1;
  scene.background = new THREE.Color(...(info.nen ?? info.suong?.mau ?? [0.02, 0.016, 0.012]));
  scene.fog = info.suong ? new THREE.FogExp2(new THREE.Color(...info.suong.mau), info.suong.day) : null;
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = info.phoi_web ?? 1.6;

  let sun = null;
  if (info.mat_troi) {
    const t = info.mat_troi, r = info.ban_kinh_bong ?? 9;
    sun = new THREE.DirectionalLight(new THREE.Color(...t.mau), t.manh);
    sun.position.fromArray(t.huong).multiplyScalar(30);
    sun.castShadow = true; sun.shadow.mapSize.set(bong, bong);
    Object.assign(sun.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 60 });
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.05; sun.shadow.radius = 3;
    scene.add(sun, sun.target);
  }
  return {
    root, sun, info,
    go() {
      scene.remove(root); if (hat) { scene.remove(hat); hat.geometry.dispose(); hat.material.dispose(); } if (sun) { scene.remove(sun, sun.target); sun.dispose(); }
      const anh = new Set();
      root.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); for (const k of ["map", "normalMap", "roughnessMap", "metalnessMap", "emissiveMap"]) if (o.material[k]) anh.add(o.material[k]); o.material.dispose(); } });
      anh.forEach((t) => t.dispose()); phanChieu.dispose(); // bỏ cả khung vẽ, bỏ mỗi ảnh thì card vẫn giữ
      scene.environment = cu.env; scene.environmentIntensity = cu.k; scene.background = cu.nen; scene.fog = cu.fog; renderer.toneMappingExposure = cu.phoi; renderer.toneMapping = cu.tm;
    },
  };
}
