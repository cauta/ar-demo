/** Chỗ hóa: thùng tôn Ø50 và bồn gạch Ø1,4 m, cùng chiếu bày lễ và nền sân gạch bát. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { noiseTex } from '../fx/noise.ts';
import { rng } from './geo.ts';
import { cached, css, shade, tex, tho } from './paint.ts';
import { VESSELS, type VesselId } from '../scene/layout.ts';

export interface Vessel { group: THREE.Group; /** cao độ đặt lễ khi thả vào */ floor: number; set(heat: number, ash: number, t: number): void; dispose(): void }
const PI = Math.PI;

const steel = () => cached('steel', () => tex(1024, 512, (g, w, h) => {
  const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#2b2523'); l.addColorStop(0.16, '#54332a'); l.addColorStop(0.4, '#7d3a2c'); l.addColorStop(0.8, '#8a3d2e'); l.addColorStop(1, '#4c2a22'); g.fillStyle = l; g.fillRect(0, 0, w, h);
  const R = rng(91); for (let i = 0; i < 900; i++) { const x = R() * w, y = R() * h; g.fillStyle = R() < 0.6 ? `rgba(25,16,13,${0.05 + R() * 0.12})` : `rgba(196,120,80,${0.04 + R() * 0.1})`; g.beginPath(); g.ellipse(x, y, 3 + R() * 26, 1 + R() * 9, R() * 3, 0, 7); g.fill(); }
  for (let i = 0; i < 46; i++) { const x = R() * w; const d = g.createLinearGradient(0, 0, 0, h * (0.2 + R() * 0.35)); d.addColorStop(0, 'rgba(12,9,8,.75)'); d.addColorStop(1, 'rgba(12,9,8,0)'); g.fillStyle = d; g.fillRect(x, 0, 10 + R() * 40, h * 0.6); }
  // Chữ thọ dập nổi quanh thân
  for (let i = 0; i < 4; i++) { const x = (i + 0.5) / 4 * w, y = h * 0.4; tho(g, x + 3, y + 4, 50, 0x2a120d); tho(g, x, y, 50, 0xd09a3a); }
  // Lỗ thông gió: khoét thủng
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; for (const [y, n, o] of [[0.8, 20, 0], [0.89, 20, 0.5]] as const) for (let i = 0; i < n; i++) { g.beginPath(); g.ellipse((i + 0.25 + o) / n * w, h * y, 11, 11, 0, 0, 7); g.fill(); } g.globalCompositeOperation = 'source-over';
}));
const glow = () => cached('glow', () => tex(64, 256, (g, w, h) => { const l = g.createLinearGradient(0, 0, 0, h); l.addColorStop(0, '#0a0100'); l.addColorStop(0.35, '#3a0d00'); l.addColorStop(0.65, '#b8420a'); l.addColorStop(1, '#ffb040'); g.fillStyle = l; g.fillRect(0, 0, w, h); }));

/** Lớp tro hồng: gò lên theo lượng đồ đã hóa, khe nứt ánh than theo độ nóng. */
function bed(r: number, y: number, maxH: number) {
  const seg = 40, g = new THREE.CircleGeometry(r, seg, 0, PI * 2), rings: THREE.BufferGeometry[] = []; g.dispose();
  const p = new THREE.RingGeometry(0.001, r, seg, 9); p.rotateX(-PI / 2); rings.push(p);
  const u = { uN: { value: noiseTex() }, uHeat: { value: 0 }, uAsh: { value: 0 }, uT: { value: 0 }, uR: { value: r }, uH: { value: maxH }, uLit: { value: 1 } };
  const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: /* glsl */ `uniform sampler2D uN;uniform float uAsh,uR,uH;varying vec3 vP;varying float vh;
void main(){vP=position;float q=length(position.xz)/uR;vec4 n=texture2D(uN,position.xz*1.1/uR*.5);float h=(1.-q*q)*uH*uAsh+(n.r-.5)*uH*.7*smoothstep(1.,.8,q)*(.25+uAsh);vh=n.r;gl_Position=projectionMatrix*modelViewMatrix*vec4(position+vec3(0.,max(0.,h),0.),1.);}`,
  fragmentShader: /* glsl */ `uniform sampler2D uN;uniform float uHeat,uT,uAsh,uLit,uR;varying vec3 vP;varying float vh;
void main(){vec2 p=vP.xz*2.2;vec4 a=texture2D(uN,p),b=texture2D(uN,p*2.7+.3);float g=a.r*.6+b.g*.5;vec3 c=mix(vec3(.045,.04,.038),vec3(.44,.42,.40),smoothstep(.42,.72,g)*(.25+.75*uAsh));c*=(.35+.5*uLit);
vec4 d=texture2D(uN,vP.xz*7.3+vec2(uT*.004,0.));float q=length(vP.xz)/uR;float core=smoothstep(1.,.12,q+(a.b-.5)*.9);float cr=smoothstep(.10,.0,abs(d.g-.47))*smoothstep(.38,.62,a.r);float lump=smoothstep(.55,.72,b.b*.55+d.r*.45);float k=(cr*.8+lump*1.1)*core*(.72+.28*sin(uT*3.1+a.a*20.));
vec3 e=mix(vec3(.75,.07,.0),vec3(1.,.55,.12),clamp(k*uHeat,0.,1.))*k*uHeat*1.5;float edge=smoothstep(1.,.82,length(vP.xz)/uR);gl_FragColor=vec4(c+e*edge,1.);}` });
  const mesh = new THREE.Mesh(p, m); mesh.position.y = y; return { mesh, u };
}

export function makeVessel(id: VesselId): Vessel {
  const V = VESSELS[id], group = new THREE.Group(), trash: { dispose(): void }[] = [];
  const M = (o: THREE.MeshStandardMaterialParameters) => { const m = new THREE.MeshStandardMaterial(o); trash.push(m); return m; };
  const add = (g: THREE.BufferGeometry, m: THREE.Material, shadow = true) => { const x = new THREE.Mesh(g, m); x.castShadow = shadow; x.receiveShadow = true; group.add(x); trash.push(g); return x; };
  if (id === 'thung') {
    const pts: [number, number][] = [[0.236, 0.03], [0.244, 0.035], [0.244, 0.19], [0.251, 0.2], [0.244, 0.21], [0.244, 0.39], [0.251, 0.4], [0.244, 0.41], [0.244, 0.585]];
    const wall = new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), 56), uv = wall.attributes.uv, wp = wall.attributes.position; for (let i = 0; i < uv.count; i++) uv.setY(i, (wp.getY(i) - 0.03) / 0.555);
    add(wall, M({ map: steel(), alphaTest: 0.5, side: THREE.DoubleSide, metalness: 0.35, roughness: 0.62 }));
    const inG = new THREE.CylinderGeometry(0.236, 0.232, 0.5, 40, 1, true); const inn = M({ color: 0x1a1412, side: THREE.BackSide, roughness: 1, emissive: 0xffffff, emissiveMap: glow(), emissiveIntensity: 0 }); add(inG, inn, false).position.y = 0.335;
    const rim = M({ color: 0x4a3129, metalness: 0.45, roughness: 0.5 }); const t = add(new THREE.TorusGeometry(0.245, 0.0105, 10, 60), rim); t.rotation.x = PI / 2; t.position.y = 0.588; const t2 = add(new THREE.TorusGeometry(0.24, 0.007, 8, 60), rim); t2.rotation.x = PI / 2; t2.position.y = 0.033;
    for (let i = 0; i < 4; i++) { const a = i / 4 * PI * 2 + PI / 4, f = add(new THREE.CylinderGeometry(0.013, 0.01, 0.045, 10), rim); f.position.set(Math.sin(a) * 0.21, 0.022, Math.cos(a) * 0.21); }
    for (const s of [-1, 1]) { const h = add(new THREE.TorusGeometry(0.045, 0.007, 8, 20, PI), rim); h.position.set(s * 0.247, 0.48, 0); h.rotation.set(0, PI / 2, s * 0.0); h.rotation.order = 'YXZ'; h.rotation.set(0.25 * -s, PI / 2, PI); }
    // Than dưới ghi lò, lộ qua lỗ thông gió
    const low = M({ color: 0x1a0d08, emissive: 0xff5a10, emissiveIntensity: 0, roughness: 1 }); const lo = add(new THREE.CircleGeometry(0.232, 32), low, false); lo.rotation.x = -PI / 2; lo.position.y = 0.05;
    const b = bed(0.231, 0.3, 0.12); group.add(b.mesh); trash.push(b.mesh.geometry, b.mesh.material as THREE.Material);
    return { group, floor: 0.33, set(heat, ash, t) { b.u.uHeat.value = heat; b.u.uAsh.value = ash; b.u.uT.value = t; const f = 0.85 + 0.15 * Math.sin(t * 11) * Math.sin(t * 7.3); inn.emissiveIntensity = heat * 0.95 * f; low.emissiveIntensity = heat * 1.15 * f; }, dispose() { trash.forEach((x) => x.dispose()); } };
  }
  const R = rng(14), geos: THREE.BufferGeometry[] = [], n = 28, col = new THREE.Color();
  for (let c = 0; c < 2; c++) for (let i = 0; i < n; i++) {
    const a = (i + c * 0.5) / n * PI * 2 + (R() - 0.5) * 0.008, g = new THREE.BoxGeometry(0.137, 0.062, 0.094, 1, 1, 1); g.rotateY(a + (R() - 0.5) * 0.03); g.translate(Math.sin(a) * (0.652 + (R() - 0.5) * 0.008), 0.034 + c * 0.066, Math.cos(a) * 0.652);
    col.setHex([0xa8492f, 0xb55a38, 0x9a3f2b, 0xc06a45][(R() * 4) | 0]).multiplyScalar(0.85 + R() * 0.3); const N = g.attributes.position.count, k = new Float32Array(N * 3); for (let j = 0; j < N; j++) { const s = 0.92 + R() * 0.12; k[j * 3] = col.r * s; k[j * 3 + 1] = col.g * s; k[j * 3 + 2] = col.b * s; } g.setAttribute('color', new THREE.BufferAttribute(k, 3)); geos.push(g);
  }
  add(mergeGeometries(geos), M({ vertexColors: true, roughness: 0.95 })); geos.forEach((g) => g.dispose());
  const base = add(new THREE.CircleGeometry(0.7, 48), M({ color: 0x5b4a40, roughness: 1 }), false); base.rotation.x = -PI / 2; base.position.y = 0.003;
  const b = bed(0.61, 0.012, 0.09); group.add(b.mesh); trash.push(b.mesh.geometry, b.mesh.material as THREE.Material);
  return { group, floor: 0.02, set(heat, ash, t) { b.u.uHeat.value = heat * 0.9; b.u.uAsh.value = ash; b.u.uT.value = t; }, dispose() { trash.forEach((x) => x.dispose()); } };
}

/** Chiếu cói viền hoa, vẽ đúng tỷ lệ theo cỡ chiếu. */
export function makeMat(w: number, d: number): THREE.Mesh {
  const px = 620, W = Math.round(px * w), H = Math.round(px * d);
  const T = tex(W, H, (g) => {
    g.fillStyle = '#d9b978'; g.fillRect(0, 0, W, H); const R = rng(17);
    for (let y = 0; y < H; y += 3) { const v = R(); g.fillStyle = v < 0.5 ? `rgba(120,84,36,${0.08 + R() * 0.14})` : `rgba(255,236,186,${0.08 + R() * 0.2})`; g.fillRect(0, y, W, 2); }
    for (let x = 0; x < W; x += 26) { g.fillStyle = 'rgba(96,62,24,.16)'; g.fillRect(x, 0, 2, H); }
    const red = css(0xb3261e), gr = css(0x2f7a4d), b = 34; g.globalAlpha = 0.85;
    g.fillStyle = red; g.fillRect(0, 0, W, 13); g.fillRect(0, H - 13, W, 13); g.fillRect(0, 0, 13, H); g.fillRect(W - 13, 0, 13, H);
    g.strokeStyle = red; g.lineWidth = 4; g.strokeRect(b, b, W - 2 * b, H - 2 * b); g.strokeStyle = gr; g.lineWidth = 3; g.strokeRect(b + 9, b + 9, W - 2 * b - 18, H - 2 * b - 18);
    const line = (x0: number, y0: number, x1: number, y1: number) => { const L = Math.hypot(x1 - x0, y1 - y0), n = Math.round(L / 27); for (let i = 1; i < n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; g.fillStyle = i % 2 ? red : gr; g.beginPath(); g.moveTo(x, y - 7); g.lineTo(x + 7, y); g.lineTo(x, y + 7); g.lineTo(x - 7, y); g.fill(); } };
    line(13, 23, W - 13, 23); line(13, H - 23, W - 13, H - 23); line(23, 13, 23, H - 13); line(W - 23, 13, W - 23, H - 13);
    g.globalAlpha = 0.4; tho(g, W / 2, H / 2, Math.min(W, H) * 0.17, 0xb3261e); g.globalAlpha = 1;
  });
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.006, d), new THREE.MeshStandardMaterial({ map: T, roughness: 0.95 })); m.position.y = -0.0029 + 0.0005; m.receiveShadow = true; m.userData.tex = T; return m;
}

/** Nền sân lát gạch bát 30 × 30 cm: gạch thật nên cũng là thước đo tỷ lệ. Mờ dần ra mép. */
export function makeYard(r = 4.2): THREE.Mesh {
  const T = cached('yard', () => { const t = tex(512, 512, (g, w) => { const R = rng(31), q = w / 4; g.fillStyle = '#6b564a'; g.fillRect(0, 0, w, w); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const c = shade([0xa27a66, 0xab8370, 0x97705d, 0xb28c79][(R() * 4) | 0], (R() - 0.5) * 0.14); g.fillStyle = css(c); g.fillRect(i * q + 2.5, j * q + 2.5, q - 5, q - 5); for (let k = 0; k < 26; k++) { g.fillStyle = R() < 0.5 ? `rgba(50,24,14,${R() * 0.13})` : `rgba(240,180,140,${R() * 0.1})`; g.beginPath(); g.ellipse(i * q + 6 + R() * (q - 12), j * q + 6 + R() * (q - 12), 2 + R() * 14, 2 + R() * 9, R() * 3, 0, 7); g.fill(); } } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; });
  const g = new THREE.RingGeometry(0.001, r, 56, 10); g.rotateX(-PI / 2); const p = g.attributes.position, u = g.attributes.uv, c = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), q = Math.hypot(x, z) / r; u.setXY(i, x / 1.2, z / 1.2); const a = 1 - THREE.MathUtils.smoothstep(q, 0.5, 1); c.set([1, 1, 1, a], i * 4); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 4));
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: T, vertexColors: true, transparent: true, roughness: 0.95, depthWrite: false })); m.position.y = -0.006; m.receiveShadow = true; m.renderOrder = -2; return m;
}
