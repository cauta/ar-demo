/** Một món lễ trong cảnh: đứng trên chiếu, bay vào chỗ hóa, cháy từ mép vào, thành tro. */
import * as THREE from 'three';
import type { Model } from '../models/geo.ts';
import { item, type ItemId } from '../data/items.ts';
import { VESSELS, type Placed, type VesselId } from '../scene/layout.ts';
import { burnUniforms, FRONT, paperMaterial, SLUMP, type BurnUniforms } from './material.ts';
import type { Fire } from './fire.ts';

export type State = 'bay' | 'bay-vao' | 'chay' | 'xong';
const V3 = THREE.Vector3, up = new V3(), v = new V3();
const ease = (t: number) => t * t * (3 - 2 * t);

export class Offering {
  readonly group = new THREE.Group();
  readonly u: BurnUniforms;
  readonly id: ItemId; readonly place: Placed; readonly L: number;
  state: State = 'bay';
  /** 0..1 trong lúc cháy */
  b = 0;
  private t = 0; private from = new V3(); private to = new V3(); private q0 = new THREE.Quaternion(); private q1 = new THREE.Quaternion(); private s1 = 1; private arc = 0.5; private fly = 1; private acc = 0; private acc2 = 0;
  private pts: Float32Array; private fld: Float32Array; private mats: THREE.Material[] = [];
  constructor(place: Placed, model: Model) {
    this.place = place; this.id = place.id; this.L = Math.max(place.w, place.h, place.d); this.u = burnUniforms(this.L);
    for (const p of model.parts) { const m = paperMaterial(p.mat, this.u); this.mats.push(m); const x = new THREE.Mesh(p.geo, m); x.castShadow = x.receiveShadow = true; x.userData.offering = this; this.group.add(x); }
    this.group.position.set(place.x, 0.004, place.z);
    // Mẫu điểm trên giấy, xếp theo thứ tự bén lửa, để ngọn lửa mọc đúng mép cháy
    const all: [number, number, number, number][] = []; const tot = model.parts.reduce((a, p) => a + p.geo.attributes.position.count, 0), st = Math.max(1, Math.floor(tot / 320)); let c = 0;
    for (const p of model.parts) { const a = p.geo.attributes.position, f = p.geo.attributes.aField; for (let i = 0; i < a.count; i++) if (c++ % st === 0 && f.getX(i) < 1.02) all.push([f.getX(i), a.getX(i), a.getY(i), a.getZ(i)]); }
    all.sort((a, b) => a[0] - b[0]); this.pts = new Float32Array(all.length * 3); this.fld = new Float32Array(all.length); all.forEach((a, i) => { this.fld[i] = a[0]; this.pts.set([a[1], a[2], a[3]], i * 3); });
  }
  /** Bắt đầu đưa món vào chỗ hóa. slot để các món nhỏ rơi lệch nhau trong bồn rộng. */
  toss(vessel: VesselId, at: { x: number; z: number }, floor: number, slot: number) {
    const V = VESSELS[vessel], { w, h, d } = this.place, D2 = V.r * 2, it = item(this.id); this.state = 'bay-vao'; this.t = 0; this.from.copy(this.group.position); this.q0.copy(this.group.quaternion);
    const yaw = (slot * 2.4) % (Math.PI * 2) - Math.PI, e = new THREE.Euler(0, 0, 0, 'YXZ'); let H = h, off = 0; this.s1 = 1;
    if (Math.hypot(w, d) > D2) { // không lọt theo dáng đứng: dựng cạnh dài lên, đồ mềm thì gấp nhỏ
      if (w >= d && Math.hypot(h, d) <= D2) { e.z = Math.PI / 2; H = w; off = h / 2; } else if (d > w && Math.hypot(h, w) <= D2) { e.x = -Math.PI / 2; H = d; off = h / 2; } else if (it.gap) { this.s1 = Math.min(1, D2 / Math.hypot(w, d) * 0.98); H = h * this.s1; }
    }
    e.y = vessel === 'bon' && this.L > 0.55 ? 0.35 : yaw; e.z += vessel === 'thung' ? 0.06 * Math.sin(slot * 3) : 0; this.q1.setFromEuler(e);
    const big = this.L > 0.36, spread = vessel === 'bon' ? (big ? 0.06 : V.r * 0.55) : big ? 0 : 0.055, a = slot * 2.399;
    this.to.set(at.x + Math.cos(a) * spread, floor + (off ? H / 2 : 0), at.z + Math.sin(a) * spread);
    if (off) this.to.sub(v.set(0, h / 2, 0).applyQuaternion(this.q1));
    this.arc = Math.max(V.h + 0.12, 0.2) + (this.L > 0.7 ? 0 : 0.12); this.fly = 0.75 + this.L * 0.55;
  }
  /** Trả về độ nóng góp vào lửa chung (0..1). */
  step(dt: number, time: number, fire: Fire): number {
    this.u.uTime.value = time;
    if (this.state === 'bay-vao') {
      this.t += dt / this.fly; const k = Math.min(1, this.t), e = ease(k), g = this.group; g.position.lerpVectors(this.from, this.to, e);
      const base = Math.max(this.from.y, this.to.y) + this.arc; g.position.y = (1 - e) * this.from.y + e * this.to.y + Math.sin(Math.PI * k) * (base - (this.from.y + this.to.y) / 2);
      g.quaternion.slerpQuaternions(this.q0, this.q1, ease(Math.min(1, k * 1.15))); g.scale.setScalar(1 + (this.s1 - 1) * e); this.u.uGlow.value = Math.max(0, k - 0.6) * 1.6;
      if (k >= 1) { this.state = 'chay'; this.t = 0; for (const c of g.children) c.castShadow = false; for (let i = 0; i < 9; i++) fire.spark(this.to.x + (Math.random() - 0.5) * 0.2, this.to.y + 0.1, this.to.z + (Math.random() - 0.5) * 0.2, 0.9); }
      return 0;
    }
    if (this.state !== 'chay') return 0;
    this.t += dt; const T = item(this.id).giay, b = this.b = Math.min(1, this.t / T); this.u.uBurn.value = b;
    const F = FRONT(b), sl = SLUMP(b), I = THREE.MathUtils.smoothstep(b, 0.0, 0.1) * (1 - THREE.MathUtils.smoothstep(b, 0.5, 0.86)), g = this.group; this.u.uGlow.value = 0.65 * I + 0.1;
    g.position.y = this.to.y - this.L * 0.05 * ease(Math.min(1, b * 1.3)); g.updateMatrix();
    const S = (0.17 + 0.27 * Math.pow(this.L, 0.75)) * (1 - 0.35 * THREE.MathUtils.smoothstep(b, 0.45, 0.85)), pick = (lo: number, hi: number) => { const f = this.fld; let i = this.find(lo), j = this.find(hi); if (j <= i) { i = Math.max(0, i - 8); j = Math.min(f.length, i + 14); } const q = (i + ((Math.random() * (j - i)) | 0)) * 3; return up.set(this.pts[q], this.pts[q + 1] * sl, this.pts[q + 2]).applyMatrix4(g.matrix); };
    this.acc += dt * I * (24 + 34 * this.L); while (this.acc > 1) { this.acc--; const p = pick(F - 0.26, F + 0.05); fire.flame(p.x, p.y - S * 0.2, p.z, S, 0.86); }
    this.acc2 += dt * I; if (Math.random() < dt * I * 9) { const p = pick(F - 0.2, F); fire.spark(p.x, p.y, p.z, 1); } if (Math.random() < dt * I * (3 + this.L * 5)) { const p = pick(F - 0.35, F - 0.1); fire.flake(p.x, p.y, p.z, 0.016 + this.L * 0.02); } if (Math.random() < dt * (0.9 + 1.4 * I) * (b < 0.95 ? 1 : 0)) { const p = pick(F - 0.2, F + 0.1); fire.smoke(p.x, p.y + S * 1.3, p.z, 0.22 + this.L * 0.3, 0.15 + 0.1 * (1 - I)); }
    if (b >= 1) { this.state = 'xong'; g.visible = false; }
    return I * Math.min(1, 0.45 + this.L * 0.7);
  }
  private find(x: number) { let a = 0, b = this.fld.length; while (a < b) { const m = (a + b) >> 1; if (this.fld[m] < x) a = m + 1; else b = m; } return a; }
  get ash() { return Math.min(0.35, 0.05 + this.L * this.L * 0.35); }
  dispose() { this.mats.forEach((m) => m.dispose()); }
}
