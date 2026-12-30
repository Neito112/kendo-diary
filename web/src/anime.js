// Kiểu hình: Tả thực vẽ thẳng ra màn hình; Anime vẽ qua mấy lượt để ra tranh.
// Người và shinai: mảng màu phẳng hai sắc, viền mực. Sân: nét cọ vẽ tay, màu trong hơn, vùng tối ngả tím xanh, chỗ sáng tỏa nhẹ.
// Sân, dáng người và luật đấu không đổi, chỉ đổi cách tô.
import * as THREE from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";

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

// Bóng tròn dưới chân, một mảng phẳng như trong phim vẽ. Chỉ làm tối sàn, không đụng kênh alpha.
export function footShade() {
  const m = new THREE.Mesh(new THREE.CircleGeometry(1, 28), new THREE.MeshBasicMaterial({ color: 0x1a1030, transparent: true, opacity: 0.42, depthWrite: false, toneMapped: false, fog: false, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = 1; m.visible = false;
  return m;
}

// ---------- Các lượt vẽ
const GRADE = `uniform sampler2D tScene; uniform float k; uniform vec3 mood; // mood: độ đậm màu, độ ngả tím của vùng tối, độ nâng vùng tối
void main(){
  vec4 s = texture2D( tScene, vUv );
  vec3 x = max( s.rgb, 0.0 ) * k;
  // Ép sáng theo độ sáng chung, không ép từng màu, để nắng trên gỗ không cháy thành cam gắt; chỗ rất sáng thì nhạt về kem.
  float L = dot( x, vec3( 0.2126, 0.7152, 0.0722 ) ), T = 1.0 - exp( -L * 1.15 );
  vec3 c = x * ( T / max( L, 1e-4 ) );
  c = mix( c, vec3( T ) * vec3( 1.04, 1.0, 0.92 ), 0.15 + 0.5 * smoothstep( 0.35, 0.95, T ) );
  c = pow( clamp( c, 0.0, 1.0 ), vec3( 0.4545 ) );
  float l = dot( c, vec3( 0.299, 0.587, 0.114 ) ), dark = 1.0 - smoothstep( 0.12, 0.66, l );
  c = mix( vec3( l ), c, mood.x );
  c = mix( c, mix( c, vec3( l ) * vec3( 0.86, 0.90, 1.34 ), 0.45 ) + vec3( 0.75, 0.65, 1.0 ) * mood.z, dark * mood.y );
  float q = l * 7.0, step7 = ( floor( q ) + smoothstep( 0.2, 0.8, fract( q ) ) ) / 7.0;
  c *= mix( 1.0, ( step7 + 0.02 ) / ( l + 0.02 ), 0.55 );
  gl_FragColor = vec4( clamp( c, 0.0, 1.0 ), smoothstep( 0.8, 1.0, s.a ) );
}`;
// Nét cọ: quanh mỗi điểm có bốn ô, lấy màu trung bình của ô đều màu nhất. Điểm thuộc về người thì bỏ qua để người không lem ra sân.
const PAINT = `uniform sampler2D tGrade; uniform vec2 px;
void main(){
  vec3 best = texture2D( tGrade, vUv ).rgb; float low = 1e9;
  for ( int q = 0; q < 4; q ++ ) {
    vec2 dir = vec2( q == 0 || q == 3 ? 1.0 : -1.0, q < 2 ? 1.0 : -1.0 );
    vec3 m = vec3( 0.0 ), m2 = vec3( 0.0 ); float n = 0.0;
    for ( int i = 0; i <= R; i ++ ) for ( int j = 0; j <= R; j ++ ) {
      vec4 c = texture2D( tGrade, vUv + dir * vec2( float( i ), float( j ) ) * px );
      m += c.rgb * c.a; m2 += c.rgb * c.rgb * c.a; n += c.a;
    }
    if ( n < 1.0 ) continue;
    m /= n; m2 = m2 / n - m * m;
    float v = m2.r + m2.g + m2.b;
    if ( v < low ) { low = v; best = m; }
  }
  gl_FragColor = vec4( best, 1.0 );
}`;
const GLOW = `uniform sampler2D tFrom; uniform vec2 dir; uniform float cut;
void main(){
  vec3 c = vec3( 0.0 ); float n = 0.0;
  for ( int i = -7; i <= 7; i ++ ) { float w = exp( -float( i * i ) / 18.0 ); c += max( texture2D( tFrom, vUv + dir * float( i ) ).rgb - cut, 0.0 ) * w; n += w; }
  gl_FragColor = vec4( c / n / ( 1.0 - cut ), 1.0 );
}`;
const FINAL = `uniform sampler2D tScene, tDepth, tPaint, tGlow; uniform vec2 px; uniform float near, far, burst, seed, aspect; uniform vec3 warm;
float D( vec2 o ){ return texture2D( tDepth, vUv + o * px ).x; }
float Z( float d ){ return near * far / ( far - d * ( far - near ) ); }
float hash( float x ){ return fract( sin( x * 91.345 + seed * 7.13 ) * 47453.5453 ); }
void main(){
  vec4 s = texture2D( tScene, vUv );
  vec3 c = mix( clamp( s.rgb, 0.0, 1.0 ), texture2D( tPaint, vUv ).rgb, s.a );
  // Viền mực: độ sâu trên một mặt phẳng thay đổi đều, chỗ nào gãy là có mép. Xa thì nét mảnh lại.
  float d = D( vec2( 0.0 ) ), nearest = d;
  for ( int i = 0; i < 4; i ++ ) nearest = min( nearest, D( vec2( i == 0 ? 2.0 : i == 1 ? -2.0 : 0.0, i == 2 ? 2.0 : i == 3 ? -2.0 : 0.0 ) ) );
  float zn = Z( nearest ), z = Z( d ), r = clamp( 8.0 / zn, 0.85, 2.3 );
  float a = D( vec2( r, 0.0 ) ), b = D( vec2( -r, 0.0 ) ), e = D( vec2( 0.0, r ) ), f = D( vec2( 0.0, -r ) );
  float t = r * 0.7071, g = D( vec2( t, t ) ), h = D( vec2( -t, -t ) ), p = D( vec2( t, -t ) ), q = D( vec2( -t, t ) );
  // Chỉ tô phía xa của mép, nên thanh shinai mảnh vẫn giữ trọn màu tre.
  float bend = max( 0.0, 2.0 * d - min( min( a + b, e + f ), min( g + h, p + q ) ) );
  float gap = bend * z * z * ( far - near ) / ( near * far );
  float who = 1.0 - min( s.a, min( min( texture2D( tScene, vUv + vec2( r, 0.0 ) * px ).a, texture2D( tScene, vUv - vec2( r, 0.0 ) * px ).a ), min( texture2D( tScene, vUv + vec2( 0.0, r ) * px ).a, texture2D( tScene, vUv - vec2( 0.0, r ) * px ).a ) ) );
  float ink = smoothstep( 0.022, 0.05, gap ) * who;
  float line = smoothstep( 0.05, 0.16, gap / ( 1.0 + zn * 0.12 ) ) * ( 1.0 - smoothstep( 5.0, 17.0, zn ) ) * ( 1.0 - who );
  c = mix( c, c * vec3( 0.36, 0.30, 0.42 ), line * 0.7 );
  c = mix( c, vec3( 0.075, 0.05, 0.10 ), ink * 0.94 );
  vec3 glow = texture2D( tGlow, vUv ).rgb * 0.42; c = 1.0 - ( 1.0 - c ) * ( 1.0 - glow );
  c += warm * 0.06 * smoothstep( 0.35, 1.25, vUv.y + 0.25 * ( vUv.x - 0.5 ) ) * ( 1.0 - c ); // nắng phủ nhẹ từ trên xuống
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
    Object.assign(this, { renderer, scene, camera, figures, courts, id: "that", rt: null, burst: 0, samples: 4, height: 720, size: new THREE.Vector2(), bright: 1, mood: new THREE.Vector3() });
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
    if (shade) shade.twin.shadow.radius = this.on ? 1 : 2.5; // bóng trong tranh có mép rõ
    this.burst = 0;
    if (!stage) return;
    // Độ sáng và sắc màu của tranh. Ngoài trời có sương thì vốn đã sáng, trong nhà thì nâng lên. Sân nào cần khác thì ghi `anime: [sáng, đậm màu, ngả tím, nâng tối]` trong COURTS.
    const [bright, ...mood] = this.courts.now?.anime ?? (stage.info?.suong ? [1.0, 1.25, 0.85, 0.05] : [1.9, 1.1, 0.9, 0.06]);
    this.bright = bright; this.mood.set(...mood);
    const c = stage.sun?.color ?? new THREE.Color(1, 1, 1);
    if (stage.sun) light.key.value.copy(stage.sun.position).sub(stage.sun.target.position).normalize();
    light.lit.value.setRGB(1, 1, 1).lerp(new THREE.Color().setRGB(1.06, 1.0, 0.9), 0.7);
    light.shade.value.setRGB(0.60, 0.58, 0.80);
    if (this.on) this.final.uniforms.warm.value.copy(c);
  }
  compile() {
    this.renderer.setRenderTarget(this.on ? this.rt : null);
    const done = this.renderer.compileAsync(this.scene, this.camera);
    this.renderer.setRenderTarget(null);
    return done;
  }
  // Theo mức chất lượng: số mẫu khử răng cưa và chiều cao của lượt vẽ nền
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
    [this.gradeT, this.paintT, this.glowA, this.glowB] = [small(), small(), small(), small()];
    this.grade = pass({ tScene: { value: this.rt.texture }, k: { value: 1 }, mood: { value: this.mood } }, GRADE);
    this.paint = pass({ tGrade: { value: this.gradeT.texture }, px: { value: new THREE.Vector2() } }, PAINT);
    this.paint.defines = { R: 3 };
    this.glow = pass({ tFrom: { value: null }, dir: { value: new THREE.Vector2() }, cut: { value: 0 } }, GLOW);
    this.final = pass({ tScene: { value: this.rt.texture }, tDepth: { value: depthTexture }, tPaint: { value: this.paintT.texture }, tGlow: { value: this.glowB.texture }, px: { value: new THREE.Vector2() }, near: { value: 0.05 }, far: { value: 200 }, burst: { value: 0 }, seed: { value: 0 }, aspect: { value: 1 }, warm: { value: new THREE.Color(1, 0.8, 0.55) } }, FINAL);
    this.quad = new FullScreenQuad(); this.w = 0;
  }
  drop() {
    this.rt.depthTexture.dispose();
    for (const x of [this.rt, this.gradeT, this.paintT, this.glowA, this.glowB, this.grade, this.paint, this.glow, this.final]) x.dispose();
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
      const h = Math.min(H, this.height), w = Math.round((W * h) / H), gh = Math.max(90, Math.round(h / 4)), gw = Math.round((W * gh) / H);
      this.gradeT.setSize(w, h); this.paintT.setSize(w, h); this.glowA.setSize(gw, gh); this.glowB.setSize(gw, gh);
      this.paint.uniforms.px.value.set(h / 720 / w, 1 / 720); // cỡ nét cọ giữ nguyên dù vẽ to hay nhỏ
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
    this.grade.uniforms.k.value = R.toneMappingExposure * (R.toneMapping === THREE.AgXToneMapping ? 1 : 1.2) * this.bright;
    go(this.grade, this.gradeT); go(this.paint, this.paintT);
    const g = this.glow.uniforms;
    g.tFrom.value = this.paintT.texture; g.cut.value = 0.78; g.dir.value.set(1.4 / this.glowA.width, 0); go(this.glow, this.glowA);
    g.tFrom.value = this.glowA.texture; g.cut.value = 0; g.dir.value.set(0, 1.4 / this.glowA.height); go(this.glow, this.glowB);
    this.burst = Math.max(0, this.burst - dt / 0.32);
    this.final.uniforms.burst.value = this.burst;
    go(this.final, null);
  }
}
