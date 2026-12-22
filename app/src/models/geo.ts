/** Bộ dụng cụ dựng hình: mọi món đều dựng bằng mã, đơn vị là mét, gốc toạ độ ở giữa đáy món. */
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export type V3 = [number, number, number];
export const PI = Math.PI;
const V = (a: V3) => new THREE.Vector3(...a);

/** Số ngẫu nhiên có hạt giống, để mỗi lần dựng ra đúng một hình. */
export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Chất liệu một phần của món: solid (giấy màu trơn), foil (giấy trang kim), hoặc giấy in hoạ tiết. */
export interface MatSpec {
  kind: 'paper' | 'foil' | 'print';
  map?: THREE.Texture;
  /** Chỗ trong suốt của hoạ tiết bị cắt bỏ (tua rua, viền răng cưa). */
  cut?: boolean;
  rough?: number;
  metal?: number;
}
export const PAPER: MatSpec = { kind: 'paper', rough: 0.86, metal: 0 };
export const FOIL: MatSpec = { kind: 'foil', rough: 0.34, metal: 0.92 };
export const print = (map: THREE.Texture, o: Partial<MatSpec> = {}): MatSpec => ({ kind: 'print', map, rough: 0.8, metal: 0, ...o });

export interface Part { geo: THREE.BufferGeometry; mat: MatSpec }
export interface Model { parts: Part[]; box: THREE.Box3; size: THREE.Vector3 }

export interface Xf { p?: V3; r?: V3; s?: number | V3; order?: THREE.EulerOrder }
export function xf(o: Xf = {}): THREE.Matrix4 {
  const s = o.s ?? 1;
  return new THREE.Matrix4().compose(
    V(o.p ?? [0, 0, 0]),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(...(o.r ?? [0, 0, 0]), o.order ?? 'XYZ')),
    typeof s === 'number' ? new THREE.Vector3(s, s, s) : V(s),
  );
}

function normalize(g: THREE.BufferGeometry, color: THREE.ColorRepresentation, late: number) {
  const n = g.attributes.position.count;
  if (!g.index) g.setIndex([...Array(n).keys()]);
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  if (!g.attributes.color) {
    const c = new THREE.Color(color), a = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  }
  g.setAttribute('aField', new THREE.BufferAttribute(new Float32Array(n).fill(late), 1));
  for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color', 'aField'].includes(k)) g.deleteAttribute(k);
  g.morphAttributes = {};
  return g;
}

/** Gom các mảnh cùng chất liệu lại để mỗi món chỉ tốn vài lượt vẽ. */
export class Kit {
  private bins = new Map<MatSpec, THREE.BufferGeometry[]>();
  private stack: THREE.Matrix4[] = [];

  push(o: Xf | THREE.Matrix4) {
    const m = o instanceof THREE.Matrix4 ? o : xf(o);
    const top = this.stack.at(-1);
    this.stack.push(top ? top.clone().multiply(m) : m);
    return this;
  }
  pop() { this.stack.pop(); return this; }

  /** late: phần khung tre cháy sau lớp giấy bao nhiêu (0 = cháy cùng lúc). */
  add(geo: THREE.BufferGeometry, mat: MatSpec, color: THREE.ColorRepresentation = 0xffffff, o?: Xf, late = 0) {
    const g = normalize(geo.clone(), color, late);
    if (o) g.applyMatrix4(xf(o));
    const top = this.stack.at(-1);
    if (top) g.applyMatrix4(top);
    const bin = this.bins.get(mat) ?? [];
    bin.push(g);
    this.bins.set(mat, bin);
    return this;
  }
  paper(geo: THREE.BufferGeometry, color: THREE.ColorRepresentation, o?: Xf) { return this.add(geo, PAPER, color, o); }
  foil(geo: THREE.BufferGeometry, color: THREE.ColorRepresentation = GOLD, o?: Xf) { return this.add(geo, FOIL, color, o); }
  bamboo(geo: THREE.BufferGeometry, o?: Xf) { return this.add(geo, PAPER, 0xb98d4f, o, 0.5); }

  /** Đặt đáy món chạm đất, căn giữa, ép về đúng kích thước thật, rồi tính trường cháy. */
  build(fit?: { h?: number; w?: number; d?: number }, seed = 7): Model {
    const parts: Part[] = [];
    for (const [mat, list] of this.bins) {
      const geo = mergeGeometries(list, false);
      if (!geo) throw new Error('Không gộp được hình');
      parts.push({ geo, mat });
    }
    const box = new THREE.Box3();
    for (const p of parts) { p.geo.computeBoundingBox(); box.union(p.geo.boundingBox!); }
    const size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    const k = fit?.h ? fit.h / size.y : fit?.w ? fit.w / size.x : fit?.d ? fit.d / size.z : 1;
    const m = new THREE.Matrix4().makeScale(k, k, k).multiply(new THREE.Matrix4().makeTranslation(-c.x, -box.min.y, -c.z));
    box.makeEmpty();
    for (const p of parts) { p.geo.applyMatrix4(m); p.geo.computeBoundingBox(); p.geo.computeBoundingSphere(); box.union(p.geo.boundingBox!); }
    box.getSize(size);
    burnField(parts, size, seed);
    return { parts, box, size };
  }
}

/* ---------- Trường cháy: giá trị nhỏ cháy trước, lớn cháy sau ---------- */
const hash = (x: number, y: number, z: number) => { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); };
function noise3(x: number, y: number, z: number) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
  const f = (t: number) => t * t * (3 - 2 * t), u = f(x - X), v = f(y - Y), w = f(z - Z);
  const l = THREE.MathUtils.lerp, h = (a: number, b: number, c: number) => hash(X + a, Y + b, Z + c);
  return l(l(l(h(0, 0, 0), h(1, 0, 0), u), l(h(0, 1, 0), h(1, 1, 0), u), v), l(l(h(0, 0, 1), h(1, 0, 1), u), l(h(0, 1, 1), h(1, 1, 1), u), v), w);
}
function burnField(parts: Part[], size: THREE.Vector3, seed: number) {
  const r = rng(seed), ox = (r() - 0.5) * 0.7 * size.x, oz = size.z * 0.35, L = Math.max(size.x, size.y, size.z), q = 5 / L;
  let lo = Infinity, hi = -Infinity;
  const raw = parts.map(({ geo }) => {
    const p = geo.attributes.position, a = geo.attributes.aField as THREE.BufferAttribute, out = new Float32Array(p.count);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const d = Math.hypot((x - ox) * 0.75, y * 1.15, (z - oz) * 0.75) / L;
      out[i] = d + noise3(x * q + seed, y * q, z * q) * 0.42;
      if (a.getX(i) === 0) { lo = Math.min(lo, out[i]); hi = Math.max(hi, out[i]); }
    }
    return out;
  });
  parts.forEach(({ geo }, k) => {
    const a = geo.attributes.aField as THREE.BufferAttribute;
    for (let i = 0; i < a.count; i++) a.setX(i, (raw[k][i] - lo) / (hi - lo || 1) + a.getX(i));
  });
}

/* ---------- Hình cơ bản ---------- */
export interface Ring { c: V3; rx: number; ry: number; dir?: V3; up?: V3; e?: number }

/**
 * Căng da giấy qua các vòng nan. u chạy quanh vòng (0 = dưới bụng, .25 = sườn +X, .5 = sống lưng), v chạy dọc.
 */
export function loft(rings: Ring[], seg = 16, caps: [boolean, boolean] = [true, true], arc: [number, number] = [0, 1]): THREE.BufferGeometry {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [], n = rings.length;
  let len = 0; const L = [0];
  for (let i = 1; i < n; i++) { len += V(rings[i].c).distanceTo(V(rings[i - 1].c)); L.push(len); }
  rings.forEach((r, i) => {
    const prev = rings[Math.max(0, i - 1)], next = rings[Math.min(n - 1, i + 1)];
    const dir = r.dir ? V(r.dir).normalize() : V(next.c).sub(V(prev.c)).normalize();
    let up = r.up ? V(r.up) : new THREE.Vector3(0, 1, 0);
    if (Math.abs(up.dot(dir)) > 0.98) up = new THREE.Vector3(0, 0, -1);
    const X = new THREE.Vector3().crossVectors(up, dir).normalize(), Y = new THREE.Vector3().crossVectors(dir, X).normalize();
    for (let j = 0; j <= seg; j++) {
      const u = arc[0] + (arc[1] - arc[0]) * (j / seg), a = u * PI * 2 - PI / 2, e = r.e ?? 1;
      const ca = Math.cos(a), sa = Math.sin(a), cx = Math.sign(ca) * Math.abs(ca) ** e * r.rx, cy = Math.sign(sa) * Math.abs(sa) ** e * r.ry;
      const p = V(r.c).addScaledVector(X, cx).addScaledVector(Y, cy);
      pos.push(p.x, p.y, p.z); uv.push(u, len ? L[i] / len : 0);
    }
  });
  const W = seg + 1;
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { const a = i * W + j; idx.push(a, a + 1, a + W, a + 1, a + W + 1, a + W); }
  const cap = (i: number, flip: boolean) => {
    const c = rings[i].c, base = pos.length / 3; pos.push(...c); uv.push(0.5, i ? 1 : 0);
    for (let j = 0; j < seg; j++) { const a = i * W + j; flip ? idx.push(base, a, a + 1) : idx.push(base, a + 1, a); }
  };
  if (caps[0]) cap(0, false);
  if (caps[1]) cap(n - 1, true);
  const g = make(pos, uv, idx);
  // Nối pháp tuyến ở đường ghép để không lộ sống
  if (arc[1] - arc[0] === 1) {
    const N = g.attributes.normal;
    for (let i = 0; i < n; i++) {
      const a = i * W, b = a + seg, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1;
      N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l);
    }
  }
  return g;
}

export function make(pos: number[], uv: number[], idx: number[]) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

/** Mặt cong tham số: f(u,v) trả về điểm. */
export function surface(f: (u: number, v: number) => V3, nu = 12, nv = 12, uvf?: (u: number, v: number) => [number, number]) {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= nv; i++) for (let j = 0; j <= nu; j++) { const u = j / nu, v = i / nv; pos.push(...f(u, v)); uv.push(...(uvf ? uvf(u, v) : [u, v] as [number, number])); }
  for (let i = 0; i < nv; i++) for (let j = 0; j < nu; j++) { const a = i * (nu + 1) + j; idx.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1); }
  return make(pos, uv, idx);
}

export function tube(pts: V3[], r: number | ((t: number) => number), seg = 8, n = 0): THREE.BufferGeometry {
  let P = pts.map(V);
  if (n) P = new THREE.CatmullRomCurve3(P, false, 'centripetal').getPoints(n);
  const rf = typeof r === 'number' ? () => r : r;
  return loft(P.map((p, i) => ({ c: [p.x, p.y, p.z], rx: rf(i / (P.length - 1)), ry: rf(i / (P.length - 1)) })), seg);
}
export const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt: number, rb: number, h: number, s = 20, open = false) => new THREE.CylinderGeometry(rt, rb, h, s, 1, open);
export const ball = (r: number, a = 12, b = 9) => new THREE.SphereGeometry(r, a, b);
export const disc = (r: number, s = 24) => new THREE.CircleGeometry(r, s);
export const torus = (r: number, t: number, a = 8, b = 28, arc = PI * 2) => new THREE.TorusGeometry(r, t, a, b, arc);

/** Bìa cắt theo hình, uốn cong quanh trục đứng nếu bend > 0 (bán kính). */
export function card(shape: THREE.Shape, o: { depth?: number; bend?: number; seg?: number; bulge?: number } = {}) {
  const b = new THREE.Box2().setFromPoints(shape.getPoints(24));
  const g = o.depth
    ? new THREE.ExtrudeGeometry(shape, { depth: o.depth, bevelEnabled: false, curveSegments: o.seg ?? 10 })
    : new THREE.ShapeGeometry(shape, o.seg ?? 12);
  const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - b.min.x) / (b.max.x - b.min.x), (p.getY(i) - b.min.y) / (b.max.y - b.min.y));
  if (o.bend) {
    g.computeBoundingBox(); const t = subdivideX(g, Math.max(0.006, (g.boundingBox!.max.x - g.boundingBox!.min.x) / 14));
    const q = t.attributes.position, R = o.bend;
    for (let i = 0; i < q.count; i++) { const a = q.getX(i) / R, r = R + q.getZ(i); q.setXYZ(i, Math.sin(a) * r, q.getY(i), Math.cos(a) * r - R); }
    t.computeVertexNormals();
    return t;
  }
  return g;
}
/** Chia nhỏ tam giác để bìa phẳng uốn cong được. */
function subdivideX(g: THREE.BufferGeometry, max: number): THREE.BufferGeometry {
  let s = g.index ? g.toNonIndexed() : g;
  for (let k = 0; k < 4; k++) {
    const p = s.attributes.position, u = s.attributes.uv, pos: number[] = [], uv: number[] = [];
    let split = false;
    for (let i = 0; i < p.count; i += 3) {
      const P = [0, 1, 2].map((j) => [p.getX(i + j), p.getY(i + j), p.getZ(i + j), u.getX(i + j), u.getY(i + j)]);
      const xs = P.map((q) => q[0]);
      if (Math.max(...xs) - Math.min(...xs) > max) {
        split = true;
        const M = (a: number[], b: number[]) => a.map((v, j) => (v + b[j]) / 2), ab = M(P[0], P[1]), bc = M(P[1], P[2]), ca = M(P[2], P[0]);
        for (const T of [[P[0], ab, ca], [ab, P[1], bc], [ca, bc, P[2]], [ab, bc, ca]]) for (const q of T) { pos.push(q[0], q[1], q[2]); uv.push(q[3], q[4]); }
      } else for (const q of P) { pos.push(q[0], q[1], q[2]); uv.push(q[3], q[4]); }
    }
    if (!split) break;
    s = new THREE.BufferGeometry();
    s.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    s.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  }
  return s;
}

/** Chùm tua giấy: nhiều dải mảnh rủ xuống từ một đường. */
export function fringe(line: (t: number) => V3, n: number, len: number | ((t: number) => number), w: number, seed = 1, o: { out?: V3; sway?: number; seg?: number } = {}) {
  const R = rng(seed), pos: number[] = [], uv: number[] = [], idx: number[] = [], S = o.seg ?? 3, out = o.out ?? [0, 0, 0.0], sway = o.sway ?? 0.12;
  for (let i = 0; i < n; i++) {
    const t = n > 1 ? i / (n - 1) : 0.5, p = line(t), l = (typeof len === 'number' ? len : len(t)) * (0.82 + R() * 0.36);
    const yaw = (R() - 0.5) * 1.6, sx = (R() - 0.5) * sway * l, sz = (R() - 0.5) * sway * l, cx = Math.cos(yaw) * w / 2, cz = Math.sin(yaw) * w / 2, b = pos.length / 3;
    for (let k = 0; k <= S; k++) {
      const q = k / S, d = Math.sin(q * PI / 2);
      const x = p[0] + out[0] * d * l + sx * q * q * 3, y = p[1] - l * q * (1 - 0.12 * Math.hypot(...out) * (1 - q)), z = p[2] + out[2] * d * l + sz * q * q * 3;
      pos.push(x - cx, y, z - cz, x + cx, y, z + cz); uv.push(0, q, 1, q);
      if (k) { const a = b + k * 2; idx.push(a - 2, a - 1, a, a - 1, a + 1, a); }
    }
  }
  return make(pos, uv, idx);
}

/* ---------- Màu giấy ---------- */
export const GOLD = 0xf0b93a, SILVER = 0xdfe3e8, RED = 0xc8161d, YELLOW = 0xf5b81c, GREEN = 0x1f8a3f, BLUE = 0x1d4fa3, PURPLE = 0x5b2a86, WHITE = 0xf2efe6, INK = 0x22201f, PINK = 0xe23a7a;
