// Kiểu hình: Tả thực vẽ thẳng ra màn hình; Anime tô lại mọi vật bằng màu phẳng rồi kẻ nét.
// Cách làm như phim vẽ trên giấy bóng kính: mỗi vật một màu riêng, không có vân ảnh chụp; bóng là một sắc duy nhất, mép gọn;
// nét mực đậm quanh người, nét mảnh ở cột, khe ván, chỗ hai vật khác nhau gặp nhau. Không lọc, không nhòe, không phủ màu cả hình.
// Sân, dáng người và luật đấu không đổi, chỉ đổi cách tô.
import * as THREE from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { FXAAShader } from "three/addons/shaders/FXAAShader.js";

export const LOOKS = [{ id: "that", name: "Tả thực" }, { id: "anime", name: "Anime" }];

const VERT = "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4( position.xy, 0.0, 1.0 ); }";
const pass = (uniforms, fragmentShader) => new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: "varying vec2 vUv;\n" + fragmentShader, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending });

// ---------- Màu phẳng của người. Kênh alpha = 0 để lượt sau biết đâu là người, đâu là sân.
const light = { key: { value: new THREE.Vector3(0.5, 0.7, 0.5) }, lit: { value: new THREE.Color(1, 1, 1) }, shade: { value: new THREE.Color(0.6, 0.6, 0.85) } };
const hex = (h) => { const c = new THREE.Color(); c.setRGB((h >> 16) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255, THREE.LinearSRGBColorSpace); return c; }; // giữ nguyên số màu trên màn hình
export function celMaterial(color, { gloss = 0, side = THREE.FrontSide, vertexColors = false } = {}) {
  return new THREE.ShaderMaterial({
    side, vertexColors, toneMapped: false, blending: THREE.NoBlending,
    uniforms: { ...light, base: { value: hex(color) }, gloss: { value: gloss } },
    vertexShader: `varying vec3 vN, vV, vC;
      void main(){ vec4 p = modelViewMatrix * vec4( position, 1.0 ); vN = normalMatrix * normal; vV = -p.xyz;
        #ifdef USE_COLOR
          vC = color;
        #else
          vC = vec3( 1.0 );
        #endif
        gl_Position = projectionMatrix * p; }`,
    fragmentShader: `uniform vec3 key, lit, shade, base; uniform float gloss; varying vec3 vN, vV, vC;
      void main(){
        vec3 n = normalize( vN ) * ( gl_FrontFacing ? 1.0 : -1.0 ), v = normalize( vV );
        vec3 sun = normalize( ( viewMatrix * vec4( key, 0.0 ) ).xyz );
        vec3 l = normalize( sun * vec3( 1.0, 1.0, 0.45 ) + vec3( 0.0, 0.35, 0.55 ) ); // họa sĩ xoay đèn một chút để mặt không bao giờ tối hết
        float d = dot( n, l ), w = fwidth( d ) + 0.012;
        float k = smoothstep( 0.27 - w, 0.27 + w, d ), deep = 1.0 - smoothstep( -0.42 - w, -0.42 + w, d );
        vec3 c = base * step( 0.45, vC.r ) + base * vec3( 0.55, 0.42, 0.45 ) * ( 1.0 - step( 0.45, vC.r ) );
        vec3 dark = c * shade; dark *= 1.0 - 0.16 * deep;
        c = mix( dark, c * lit, k );
        float rim = smoothstep( 0.70, 0.74, 1.0 - max( dot( n, v ), 0.0 ) ) * step( 0.05, dot( n, sun ) );
        c = mix( c, min( c * 1.25 + 0.16, 1.0 ), rim * 0.8 );
        float h = dot( n, normalize( l + v ) ); c = mix( c, vec3( 1.0, 0.98, 0.93 ), gloss * smoothstep( 0.965, 0.972, h ) );
        gl_FragColor = vec4( c, 0.0 );
      }`,
  });
}

// ---------- Màu phẳng của sân. Kênh alpha giữ số của vật liệu, lượt kẻ nét dựa vào đó: người là 0, có đuôi .5 là không kẻ (lá, cỏ, rơm).
const sun = { litS: { value: new THREE.Vector3() }, shadeS: { value: new THREE.Vector3() }, haze: { value: new THREE.Vector4() }, shine: { value: new THREE.Vector4() }, fire: { value: new THREE.Vector3() }, keyS: light.key };
// Theo tên vật liệu của sân: lá và cỏ (không kẻ nét), hình có chữ hay ô giấy (giữ nguyên ảnh), chỗ có mạch (gạch, ngói), chỗ hai sắc mép rõ (vỏ cây, đá, đất), sàn gỗ.
const LEAF = /^(la_|co_hoi|duong_xi|rom|mai_rom|toi_xa|toi_kin)/, GRAPHIC = /^(giay_|den_|muc|chu_|bang_|co_truong|khan)/, SEAMS = /^(gach|ngoi|mai_ton)/, PATCH = /^(vo_[^g]|vo$|vo_g$|da_g$|da$|da_g|reu|dat|soi|tuyet|cay_|co_san)/, FLOOR = /^(go_san|go_deck)/;
const QUIET = /^(soi|tuyet|co_san|reu|dat_co|da_nguoi|toc|ao_khan)/; // có màu riêng nhưng không cần nét
function flat(m, n, info, board) { // board: chất liệu mặt sàn, để lòng khe ván cùng màu với sàn
  let kind = GRAPHIC.test(m.name) ? "hinh" : LEAF.test(m.name) ? "la" : SEAMS.test(m.name) ? "khe" : PATCH.test(m.name) ? "hai" : m.userData.planks ? "van" : "phang", gap = board && /^khe_san/.test(m.name), tiles = /^gach/.test(m.name), turf = /^(la_co|co_san|co_hoi|reu)/.test(m.name), floor = m.userData.planks || gap || FLOOR.test(m.name), wood = /^go_/.test(m.name);
  const glows = /^(giay_|den_)/.test(m.name), baked = m.userData.baked;
  if (gap) { kind = "phang"; }
  const c = new THREE.MeshLambertMaterial({ map: gap ? board.map : m.map, color: gap ? board.color : m.color, vertexColors: m.vertexColors, alphaTest: m.alphaTest, side: m.side, polygonOffset: m.polygonOffset, polygonOffsetFactor: m.polygonOffsetFactor, polygonOffsetUnits: m.polygonOffsetUnits, toneMapped: false, fog: false });
  c.name = m.name;
  const glow = glows && m.emissive ? m.emissive : null;
  c.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, sun, { num: { value: n + (kind === "la" || glows || QUIET.test(m.name) ? 0.5 : 0) }, sangMax: { value: info?.sang_max ?? 1 }, glow: { value: glow ?? new THREE.Color(0, 0, 0) } });
    if (baked) s.vertexShader = "attribute vec4 color_1;\nvarying vec3 vSang;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\n  vSang = color_1.rgb;");
    s.vertexShader = "varying float vFar; varying vec3 vAt;\n" + s.vertexShader.replace("#include <project_vertex>", "#include <project_vertex>\n  vFar = length( mvPosition.xyz ); vAt = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;");
    s.fragmentShader = `uniform vec3 litS, shadeS, keyS, glow, fire; uniform vec4 haze, shine; uniform float num, sangMax; varying float vFar; varying vec3 vAt; ${baked ? "varying vec3 vSang;" : ""} float seam = 0.0;
      float lum( vec3 c ){ return dot( c, vec3( 0.299, 0.587, 0.114 ) ); }\n` + s.fragmentShader
      .replace("#include <map_fragment>", `#ifdef USE_MAP
          vec4 sharp = texture2D( map, vMapUv );
          vec3 local = ${kind === "hinh" ? "sharp.rgb" : `textureLod( map, vMapUv, ${{ la: "4.0", van: "4.0", khe: "12.0", hai: "12.0", phang: "12.0" }[kind]} ).rgb`};
          ${kind === "khe" || kind === "van" ? "seam = 1.0 - smoothstep( 0.42, 0.62, lum( texture2D( map, vMapUv, 1.0 ).rgb ) / max( lum( textureLod( map, vMapUv, 5.0 ).rgb ), 1e-3 ) );" : ""}
          ${kind === "hai" ? "float spot = lum( textureLod( map, vMapUv, 3.5 ).rgb ) / max( lum( local ), 1e-3 ), ws = max( fwidth( spot ) * 0.7, 0.02 ); local *= mix( 0.74, 1.0, smoothstep( 0.86 - ws, 0.86 + ws, spot ) );" : ""}
          diffuseColor *= vec4( local, sharp.a );
        #endif`)
      .replace("#include <color_fragment>", `#include <color_fragment>
        #ifdef USE_COLOR_ALPHA
          float ke = vColor.a, rong = max( fwidth( ke ), 1e-4 );
          seam = max( seam, clamp( ( max( 0.030, rong ) - ke ) / rong, 0.0, 1.0 ) * min( 1.0, 0.05 / rong ) );
        #endif`)
      .replace("#include <lights_lambert_fragment>", "#include <lights_lambert_fragment>\n  material.diffuseColor = vec3( 1.0 );")
      .replace("#include <opaque_fragment>", `
        vec3 base = pow( max( diffuseColor.rgb, 0.0 ), vec3( 0.4545 ) );
        float v = lum( base ); base = max( mix( vec3( v ), base, ${floor ? "0.94" : wood ? "0.98" : tiles ? "0.86" : "1.22"} ), 0.0 ); base *= ( ${floor ? "0.34 + 0.80 * pow( v, 0.90 )" : "0.14 + 0.94 * pow( v, 0.86 )"} ) / max( v, 0.02 );
        float lit = 0.0;
        #if NUM_DIR_LIGHTS > 0
          float nl = saturate( dot( normal, directionalLights[ 0 ].direction ) ), nz = ${turf ? "max( nl, 0.5 )" : "nl"};
          float open = reflectedLight.directDiffuse.g / max( nl * directionalLights[ 0 ].color.g * RECIPROCAL_PI, 1e-4 );
          float w = clamp( fwidth( open ) * 0.75, 0.03, 0.45 ), wn = clamp( fwidth( nz ), 0.01, 0.2 );
          lit = smoothstep( 0.5 - w, 0.5 + w, open ) * smoothstep( 0.12 - wn, 0.12 + wn, nz );${turf ? " if ( nl < 0.02 ) lit = 1.0;" : ""}
        #endif
        vec3 up = inverseTransformDirection( normal, viewMatrix );
        float face = ${turf ? "1.0;" : `up.y > 0.6 ? 1.0 : up.y < -0.6 ? 0.80 : ( dot( up.xz, keyS.xz ) > 0.0 ? 0.95 : 0.87 );`}
        ${tiles ? "if ( up.y > 0.6 ) { vec2 g = abs( fract( vAt.xz / 0.3 ) - 0.5 ) * 0.3, gw = max( fwidth( vAt.xz ), 1e-4 ), e = clamp( ( max( vec2( 0.004 ), gw ) - ( 0.15 - g ) ) / gw, 0.0, 1.0 ) * min( vec2( 1.0 ), 0.010 / gw ); seam = max( e.x, e.y ); base *= 0.95 + 0.09 * fract( sin( dot( floor( vAt.xz / 0.3 + 0.0 ), vec2( 12.9, 78.2 ) ) ) * 437.5 ); }" : ""}
        vec3 dark = base * shadeS * face;
        ${baked ? `vec3 bake = vSang * vSang * sangMax; float bl = lum( bake );
        dark *= mix( fire.y, fire.z, smoothstep( 0.02, 0.7, bl ) ) * mix( vec3( 1.0 ), min( bake / max( bl, 1e-3 ), 1.8 ), fire.x * smoothstep( 0.0, 0.2, bl ) );` : ""}
        vec3 c = mix( dark, base * litS + 0.035, lit );
        c = mix( c, c * vec3( 0.46, 0.36, 0.44 ), seam * ( 1.0 - smoothstep( 7.0, 22.0, vFar ) ) * 0.9 );
        ${glows ? "c = mix( vec3( 1.0, 0.985, 0.94 ), pow( max( glow, 0.0 ), vec3( 0.4545 ) ), 0.35 ) * mix( 0.62, 1.0, smoothstep( 0.30, 0.45, v ) );" : ""}
        ${gap ? "c *= mix( vec3( 0.52, 0.42, 0.48 ), vec3( 0.93 ), smoothstep( 2.5, 8.0, vFar ) );" : ""}
        ${floor ? "c = mix( c, shine.rgb, shine.w * pow( 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) ), 3.0 ) );" : ""}
        c = mix( c, haze.rgb, 1.0 - exp( -haze.w * haze.w * vFar * vFar ) );
        gl_FragColor = vec4( min( c, 1.0 ), num );`)
      .replace(/#include <(tonemapping_fragment|colorspace_fragment|fog_fragment|premultiplied_alpha_fragment|dithering_fragment)>/g, "");
  };
  c.customProgramCacheKey = () => `phang-${kind}-${glows}-${!!baked}-${floor}-${wood}-${!!gap}-${tiles}-${turf}`;
  return c;
}
// Vòm trời là ảnh vẽ sẵn: làm mịn, kéo trong hơn.
function sky(m, n) {
  const c = new THREE.MeshBasicMaterial({ map: m.map, side: m.side, toneMapped: false, fog: false });
  c.onBeforeCompile = (s) => {
    s.uniforms.num = { value: n + 0.5 };
    s.fragmentShader = "uniform float num;\n" + s.fragmentShader.replace("#include <map_fragment>", "vec3 k = pow( textureLod( map, vMapUv, 2.0 ).rgb, vec3( 0.4545 ) ); float v = dot( k, vec3( 0.299, 0.587, 0.114 ) ); k = mix( vec3( v ), k, 1.3 );")
      .replace("#include <opaque_fragment>", "gl_FragColor = vec4( min( k * 1.08, 1.0 ), num );").replace(/#include <(tonemapping_fragment|colorspace_fragment|fog_fragment|premultiplied_alpha_fragment|dithering_fragment)>/g, "");
  };
  c.customProgramCacheKey = () => "troi-phang";
  return c;
}
// Màu nắng, màu bóng, màu xa của tranh. fire: đèn lửa trong cảnh nhuộm bao nhiêu, chỗ tối và chỗ sáng của đèn chênh nhau thế nào. Sân nào cần khác thì ghi `anime: {...}` trong COURTS.
const PALETTE = {
  trong: { lit: [1.12, 1.07, 0.96], shade: [0.93, 0.92, 1.0], haze: [0.93, 0.95, 0.98, 0], shine: [0.97, 0.98, 1.0, 0.40], fire: [0.18, 0.84, 1.05], sky: [0.70, 0.86, 0.98] },
  ngoai: { lit: [1.10, 1.06, 0.95], shade: [0.66, 0.68, 0.96], haze: [0.80, 0.92, 0.95, 0.018], shine: [0.80, 0.92, 1.0, 0.18], fire: [0.18, 0.84, 1.05], sky: [0.74, 0.90, 0.98] },
};

// Bóng tròn dưới chân, một mảng phẳng như trong phim vẽ. Chỉ làm tối sàn, không đụng kênh alpha.
export function footShade() {
  const m = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({ color: 0x1a1030, transparent: true, opacity: 0.34, depthWrite: false, toneMapped: false, fog: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = 1; m.visible = false;
  return m;
}

// ---------- Các lượt vẽ
const GLOW = `uniform sampler2D tFrom; uniform vec2 dir; uniform float cut;
void main(){
  vec3 c = vec3( 0.0 ); float n = 0.0;
  for ( int i = -7; i <= 7; i ++ ) { float w = exp( -float( i * i ) / 18.0 ); c += max( texture2D( tFrom, vUv + dir * float( i ) ).rgb - cut, 0.0 ) * w; n += w; }
  gl_FragColor = vec4( c / n / ( 1.0 - cut ), 1.0 );
}`;
const FINAL = `uniform sampler2D tScene, tDepth, tGlow; uniform vec2 px; uniform float near, far, burst, seed, aspect;
float D( vec2 o ){ return texture2D( tDepth, vUv + o * px ).x; }
float N( vec2 o ){ return texture2D( tScene, vUv + o * px ).a; }
float Z( float d ){ return near * far / ( far - d * ( far - near ) ); }
float hash( float x ){ return fract( sin( x * 91.345 + seed * 7.13 ) * 47453.5453 ); }
float other( float a, float b ){ return step( 0.75, abs( a - b ) ) * step( abs( fract( a ) - 0.5 ), 0.5 ); }
float plain( float a ){ return 1.0 - step( abs( fract( a ) - 0.5 ), 0.2 ); }
void main(){
  vec4 s = texture2D( tScene, vUv );
  vec3 c = clamp( s.rgb, 0.0, 1.0 );
  // Độ sâu trên một mặt phẳng thay đổi đều, chỗ nào gãy là có mép. Xa thì nét mảnh lại. Chỉ kẻ phía xa của mép, nên thanh shinai mảnh vẫn giữ trọn màu tre.
  float d = D( vec2( 0.0 ) ), near0 = min( min( D( vec2( 2.0, 0.0 ) ), D( vec2( -2.0, 0.0 ) ) ), min( D( vec2( 0.0, 2.0 ) ), D( vec2( 0.0, -2.0 ) ) ) );
  float zn = Z( min( d, near0 ) ), z = Z( d ), m = z * z * ( far - near ) / ( near * far );
  float r = clamp( 8.0 / zn, 0.85, 2.3 ), t = r * 0.7071;
  float bend = max( 0.0, 2.0 * d - min( min( D( vec2( r, 0.0 ) ) + D( vec2( -r, 0.0 ) ), D( vec2( 0.0, r ) ) + D( vec2( 0.0, -r ) ) ), min( D( vec2( t, t ) ) + D( vec2( -t, -t ) ), D( vec2( t, -t ) ) + D( vec2( -t, t ) ) ) ) );
  float who = 1.0 - min( 1.0, min( s.a, min( min( N( vec2( r, 0.0 ) ), N( vec2( -r, 0.0 ) ) ), min( N( vec2( 0.0, r ) ), N( vec2( 0.0, -r ) ) ) ) ) );
  float ink = smoothstep( 0.022, 0.05, bend * m ) * who;
  // Nét mảnh của sân: một điểm ảnh, ở mép vật và ở chỗ hai chất liệu gặp nhau.
  float e = 0.8, a1 = N( vec2( e, 0.0 ) ), a2 = N( vec2( -e, 0.0 ) ), a3 = N( vec2( 0.0, e ) ), a4 = N( vec2( 0.0, -e ) );
  float ok = plain( s.a ) * plain( a1 ) * plain( a2 ) * plain( a3 ) * plain( a4 ) * ( 1.0 - who );
  float bend1 = max( 0.0, 2.0 * d - min( D( vec2( 1.0, 0.0 ) ) + D( vec2( -1.0, 0.0 ) ), D( vec2( 0.0, 1.0 ) ) + D( vec2( 0.0, -1.0 ) ) ) ) * m;
  float line = max( min( 1.0, 0.5 * ( other( s.a, a1 ) + other( s.a, a2 ) + other( s.a, a3 ) + other( s.a, a4 ) ) ) * ok, smoothstep( 0.05, 0.11, bend1 / ( 1.0 + zn * 0.15 ) ) * ok );
  c = mix( c, c * vec3( 0.40, 0.31, 0.40 ), line * 0.85 * ( 1.0 - 0.8 * smoothstep( 7.0, 20.0, zn ) ) );
  c = mix( c, vec3( 0.075, 0.05, 0.10 ), ink * 0.96 );
  c = 1.0 - ( 1.0 - c ) * ( 1.0 - texture2D( tGlow, vUv ).rgb * 0.22 );
  // Nét tốc độ dồn vào giữa màn hình, chỉ ở ngoài rìa để không che shinai
  if ( burst > 0.0 ) {
    vec2 m = ( vUv - 0.5 ) * vec2( aspect, 1.0 ); float ang = atan( m.y, m.x ) * 28.0, id = floor( ang ), far0 = length( m );
    float on = step( 0.42, hash( id ) ) * smoothstep( 0.5, 0.1, abs( fract( ang ) - 0.5 ) / ( 0.35 + hash( id + 3.0 ) ) );
    c = mix( c, vec3( 1.0, 0.99, 0.96 ), on * smoothstep( 0.52 + 0.22 * hash( id + 9.0 ), 0.95, far0 ) * burst * 0.8 );
  }
  gl_FragColor = vec4( c, 1.0 );
}`;

export class Look {
  // figures: những người cần đổi cách tô. courts: để lấy hướng nắng của sân.
  constructor({ renderer, scene, camera, figures, courts }) {
    Object.assign(this, { renderer, scene, camera, figures, courts, id: "that", rt: null, burst: 0, samples: 4, height: 720, size: new THREE.Vector2() });
    this.able = renderer.extensions.has("EXT_color_buffer_float") || renderer.extensions.has("EXT_color_buffer_half_float");
    courts.look = this;
  }
  get on() { return this.id === "anime"; }
  // Đổi kiểu hình. Dịch sẵn cách tô mới trước khi hiện, để không khựng giữa trận.
  async set(id) {
    this.id = id === "anime" && this.able ? "anime" : "that";
    if (this.on && !this.rt) this.build();
    if (!this.on && this.rt) this.drop();
    for (const f of this.figures) f.cel(this.on);
    this.court();
    await this.compile();
    return this.id;
  }
  // Gọi khi sân vừa nạp xong
  court() {
    const { stage, shade } = this.courts;
    this.burst = 0; this.strip();
    if (shade) shade.twin.shadow.radius = this.on ? 1 : 2.5;
    if (!stage) return;
    if (stage.sun) { stage.sun.shadow.radius = this.on ? 1.2 : 3; light.key.value.copy(stage.sun.position).sub(stage.sun.target.position).normalize(); }
    if (!this.on) return;
    const out = !!stage.info?.suong, pal = { ...PALETTE[out ? "ngoai" : "trong"], ...this.courts.now?.anime };
    sun.litS.value.set(...pal.lit); sun.shadeS.value.set(...pal.shade); sun.haze.value.set(...pal.haze); sun.shine.value.set(...pal.shine); sun.fire.value.set(...pal.fire);
    light.lit.value.setRGB(...(pal.figLit ?? [1.03, 1.0, 0.95])); light.shade.value.setRGB(...(pal.figShade ?? [0.62, 0.60, 0.82]));
    // Đổi chất liệu của cả sân sang màu phẳng. strip() trả lại như cũ, và phải chạy trước khi sân bị dọn.
    this.real = { background: this.scene.background, meshes: [] };
    this.scene.background = new THREE.Color().setRGB(...pal.sky, THREE.LinearSRGBColorSpace);
    let board = null; stage.root.traverse((o) => { if (o.isMesh && FLOOR.test(o.material.name ?? "")) board ??= o.material; });
    const onFloor = (name) => FLOOR.test(name) || /^(khe_san|vach|ke_mau|gach)/.test(name);
    const made = (this.made = new Map());
    stage.root.traverse((o) => {
      const m = o.material;
      if (!o.isMesh || !m || Array.isArray(m) || (m.isShaderMaterial && !/^troi_/.test(m.name))) return;
      if (!made.has(m)) {
        // Khe ván, vạch sân dùng chung số với mặt sàn, để không kẻ thêm nét chồng lên.
        const n = onFloor(m.name) ? 1 : made.size + 2; // 1 cũng là số của nền trời, nên kẽ hở li ti giữa hai tấm ván không thành chấm
        m.userData.baked = !!o.geometry.attributes.color_1;
        made.set(m, /^troi_/.test(m.name) ? sky(m, n) : flat(m, n, stage.info, board));
      }
      this.real.meshes.push([o, m]); o.material = made.get(m);
    });
  }
  strip() {
    if (!this.real) return;
    for (const [o, m] of this.real.meshes) o.material = m;
    for (const m of this.made.values()) m.dispose();
    if (this.scene.background?.isColor) this.scene.background = this.real.background;
    this.real = this.made = null;
  }
  compile() {
    this.renderer.setRenderTarget(this.on ? this.rt : null);
    const done = this.renderer.compileAsync(this.scene, this.camera);
    this.renderer.setRenderTarget(null);
    return done;
  }
  // Theo mức chất lượng: số mẫu khử răng cưa và chiều cao của lượt tỏa sáng
  tune({ samples, height }) {
    const change = samples !== this.samples;
    Object.assign(this, { samples, height });
    if (this.rt && change) { this.drop(); this.build(); }
    this.w = 0;
  }
  build() {
    const depthTexture = new THREE.DepthTexture(4, 4, THREE.UnsignedIntType);
    this.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: this.samples, depthTexture });
    const small = () => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
    [this.glowA, this.glowB] = [small(), small()];
    this.glow = pass({ tFrom: { value: null }, dir: { value: new THREE.Vector2() }, cut: { value: 0 } }, GLOW);
    this.final = pass({ tScene: { value: this.rt.texture }, tDepth: { value: depthTexture }, tGlow: { value: this.glowB.texture }, px: { value: new THREE.Vector2() }, near: { value: 0.05 }, far: { value: 200 }, burst: { value: 0 }, seed: { value: 0 }, aspect: { value: 1 } }, FINAL);
    this.last = new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false });
    this.smooth = new THREE.ShaderMaterial({ uniforms: { tDiffuse: { value: this.last.texture }, resolution: { value: new THREE.Vector2() } }, vertexShader: FXAAShader.vertexShader, fragmentShader: FXAAShader.fragmentShader, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending });
    this.quad = new FullScreenQuad(); this.w = 0;
  }
  drop() {
    this.rt.depthTexture.dispose();
    for (const x of [this.rt, this.glowA, this.glowB, this.last, this.glow, this.final, this.smooth]) x.dispose();
    this.quad.dispose(); this.rt = null;
  }
  // Có đòn trúng đẹp: nét tốc độ lóe lên rồi tắt
  hit() { if (this.on) { this.burst = 1; this.final.uniforms.seed.value = Math.random() * 10; } }
  // Vẽ một khung. draw(pane): pane(x, y, w, h) chọn ô cần vẽ, tính theo điểm ảnh của trang.
  render(dt, draw) {
    const R = this.renderer, ratio = R.getPixelRatio();
    if (!this.on) {
      draw((x, y, w, h) => { R.setViewport(x, y, w, h); R.setScissor(x, y, w, h); });
      return;
    }
    R.getDrawingBufferSize(this.size);
    const { x: W, y: H } = this.size;
    if (this.w !== W || this.h !== H) {
      this.w = W; this.h = H; this.rt.setSize(W, H);
      const h = Math.min(H, this.height), gh = Math.max(90, Math.round(h / 4)), gw = Math.round((W * gh) / H);
      this.last.setSize(W, H); this.smooth.uniforms.resolution.value.set(1 / W, 1 / H);
      this.glowA.setSize(gw, gh); this.glowB.setSize(gw, gh);
      const p = Math.max(0.7, H / 900); this.final.uniforms.px.value.set(p / W, p / H);
      this.final.uniforms.aspect.value = W / H;
    }
    this.rt.viewport.set(0, 0, W, H); this.rt.scissor.set(0, 0, W, H); this.rt.scissorTest = false;
    R.setRenderTarget(this.rt);
    draw((x, y, w, h) => {
      const v = [x, y, w, h].map((n) => Math.round(n * ratio));
      this.rt.viewport.set(...v); this.rt.scissor.set(...v); this.rt.scissorTest = true; R.setRenderTarget(this.rt);
    });
    const go = (m, to) => { this.quad.material = m; R.setRenderTarget(to); this.quad.render(R); };
    const g = this.glow.uniforms;
    g.tFrom.value = this.rt.texture; g.cut.value = 0.9; g.dir.value.set(1.4 / this.glowA.width, 0); go(this.glow, this.glowA);
    g.tFrom.value = this.glowA.texture; g.cut.value = 0; g.dir.value.set(0, 1.4 / this.glowA.height); go(this.glow, this.glowB);
    this.burst = Math.max(0, this.burst - dt / 0.32);
    this.final.uniforms.near.value = this.camera.near;
    this.final.uniforms.burst.value = this.burst;
    go(this.final, this.last); go(this.smooth, null); // lượt cuối làm mịn mép nét mực
  }
}
