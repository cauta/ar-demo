/**
 * Cảnh lễ: chiếu bày đồ, chỗ hóa, lửa và ánh sáng. Không giữ renderer, nên dùng chung được cho xem 3D và AR.
 * root là điểm neo đặt xuống sàn; mọi thứ bên trong tính bằng mét thật.
 */
import * as THREE from 'three';
import type { Model } from '../models/geo.ts';
import { makeModel, item, type ItemId, type Mau } from '../data/items.ts';
import type { Mon } from '../data/sets.ts';
import { makeMat, makeVessel, makeYard, type Vessel } from '../models/vessel.ts';
import { Offering } from '../fx/burn.ts';
import { Fire } from '../fx/fire.ts';
import { arrange, VESSELS, type Layout, type VesselId } from './layout.ts';

const cache = new Map<string, Model>();
export function modelOf(id: ItemId, mau: Mau | undefined, name: string): Model {
  const k = id === 'soten' ? `soten-${name}` : `${id}-${mau ?? ''}`; let m = cache.get(k);
  if (!m) { if (id === 'soten') for (const [q, o] of cache) if (q.startsWith('soten-')) { o.parts.forEach((p) => p.geo.dispose()); cache.delete(q); } m = makeModel(id, mau, name); cache.set(k, m); }
  return m;
}
export interface Progress { tong: number; daHoa: number; dangChay: number }

export class Stage {
  readonly scene = new THREE.Scene();
  /** điểm neo trên sàn */
  readonly root = new THREE.Group();
  /** nội dung, dời để tâm bố cục trùng điểm neo */
  readonly body = new THREE.Group();
  readonly fire = new Fire();
  offerings: Offering[] = [];
  layout: Layout | null = null; vesselId: VesselId = 'thung';
  heat = 0; ash = 0; time = 0;
  onProgress: (p: Progress) => void = () => {}; onAllDone: () => void = () => {};
  private vessel: Vessel | null = null; private mat: THREE.Mesh | null = null; private yard: THREE.Mesh | null = null; private catcher: THREE.Mesh;
  private hemi = new THREE.HemisphereLight(0xfff6e8, 0x7a6554, 1.25); private sun = new THREE.DirectionalLight(0xfff0dc, 2.3); private glow = new THREE.PointLight(0xff8a3a, 0, 5, 1.7);
  private slot = 0; private auto = false; private queue: Offering[] = []; private done = false; private marks: THREE.Group | null = null; private grains: { m: THREE.InstancedMesh; p: Float32Array; t: number } | null = null;
  shadowsDirty = true;

  constructor() {
    const s = this.sun; s.position.set(-1.5, 3.2, 2.1); s.castShadow = true; s.shadow.mapSize.set(1024, 1024); const c = s.shadow.camera; c.left = c.bottom = -2.1; c.right = c.top = 2.1; c.near = 0.5; c.far = 8; s.shadow.bias = -0.0006; s.shadow.normalBias = 0.012; s.shadow.radius = 3; s.shadow.autoUpdate = false;
    this.body.add(this.hemi, s, s.target, this.glow, this.fire.group); this.root.add(this.body); this.scene.add(this.root);
    this.catcher = new THREE.Mesh(new THREE.PlaneGeometry(6, 6).rotateX(-Math.PI / 2), new THREE.ShadowMaterial({ opacity: 0.34, transparent: true, depthWrite: false })); this.catcher.receiveShadow = true; this.catcher.position.y = -0.005; this.catcher.renderOrder = -1; this.body.add(this.catcher);
  }
  /** Nền sân gạch cho chế độ xem 3D; tắt khi vào AR vì đã có sàn thật. */
  setYard(on: boolean) { if (on && !this.yard) { this.yard = makeYard(); this.body.add(this.yard); } if (this.yard) { this.yard.visible = on; if (this.layout) this.yard.position.z = this.layout.center.z; } this.catcher.visible = !on; }
  /** 0 = ban ngày, 1 = chạng vạng để lửa nổi lên */
  setDusk(k: number) { this.hemi.intensity = 1.25 - 0.8 * k; this.sun.intensity = 2.3 - 1.75 * k; this.hemi.color.setHex(0xfff6e8).lerp(new THREE.Color(0x9aa6d8), k); this.sun.color.setHex(0xfff0dc).lerp(new THREE.Color(0xffa872), k); this.fire.lit = 1 - 0.55 * k; }
  set(mon: Mon[], vesselId: VesselId, name = '') {
    this.reset(); this.vesselId = vesselId; const l = this.layout = arrange(mon, vesselId);
    if (this.mat) { this.body.remove(this.mat); this.mat.geometry.dispose(); (this.mat.userData.tex as THREE.Texture).dispose(); (this.mat.material as THREE.Material).dispose(); }
    this.mat = makeMat(l.mat.w, l.mat.d); this.body.add(this.mat);
    if (this.vessel) { this.body.remove(this.vessel.group); this.vessel.dispose(); } this.vessel = makeVessel(vesselId); this.vessel.group.position.set(l.vessel.x, 0, l.vessel.z); this.body.add(this.vessel.group);
    this.glow.position.set(l.vessel.x, VESSELS[vesselId].h + 0.42, l.vessel.z + 0.02); this.body.position.set(-l.center.x, 0, -l.center.z);
    this.sun.target.position.set(l.center.x, 0.2, l.center.z); this.sun.position.set(l.center.x - 1.5, 3.4, l.center.z + 2.1); if (this.yard) this.yard.position.z = l.center.z; this.catcher.position.z = l.center.z;
    for (const p of l.items) { const o = new Offering(p, modelOf(p.id, p.mau, name)); this.offerings.push(o); this.body.add(o.group); }
    this.shadowsDirty = true; this.emit();
  }
  private reset() { for (const o of this.offerings) { this.body.remove(o.group); o.dispose(); } this.offerings = []; this.queue = []; this.auto = false; this.done = false; this.slot = 0; this.heat = 0; this.ash = 0; this.fire.clear(); this.select(null); if (this.grains) { this.body.remove(this.grains.m); this.grains.m.dispose(); this.grains = null; } }
  get burnable() { return this.offerings.filter((o) => item(o.id).dot !== false); }
  get progress(): Progress { const B = this.burnable; return { tong: B.length, daHoa: B.filter((o) => o.state === 'xong').length, dangChay: B.filter((o) => o.state === 'chay' || o.state === 'bay-vao').length }; }
  private emit() { this.onProgress(this.progress); }
  burn(o: Offering) { if (o.state !== 'bay' || item(o.id).dot === false || !this.vessel || !this.layout) return; if (this.marks?.userData.of === o) this.select(null); o.toss(this.vesselId, this.layout.vessel, this.vessel.floor + this.ash * 0.06, this.slot++); this.done = false; this.emit(); }
  /** Hóa lần lượt: tờ tên và tiền vàng trước, đồ lớn sau. */
  burnAll() { this.queue = this.burnable.filter((o) => o.state === 'bay').sort((a, b) => item(a.id).tt - item(b.id).tt || a.L - b.L); this.auto = true; }
  pause() { this.auto = false; this.queue = []; }
  get running() { return this.auto; }
  pick(ray: THREE.Raycaster): Offering | null { const h = ray.intersectObjects(this.offerings.filter((o) => o.state === 'bay').map((o) => o.group), true)[0]; return h ? (h.object.userData.offering as Offering) : null; }
  /** Khung đo kích thước quanh món đang chọn. */
  select(o: Offering | null) {
    if (this.marks) { this.body.remove(this.marks); this.marks.traverse((x) => { if (x instanceof THREE.LineSegments) { x.geometry.dispose(); (x.material as THREE.Material).dispose(); } }); this.marks = null; }
    if (!o) return; const { x, z, w, h, d } = o.place, g = (this.marks = new THREE.Group()), P: number[] = [], e = 0.014, k = 0.016, X = w / 2 + e, Z = d / 2 + e, y = 0.006; g.userData.of = o;
    const L = (...a: number[]) => P.push(...a); L(-w / 2, y, Z + k, w / 2, y, Z + k); for (const s of [-1, 1]) L(s * w / 2, y, Z, s * w / 2, y, Z + 2 * k);
    L(X + k, y, -d / 2, X + k, y, d / 2); for (const s of [-1, 1]) L(X, y, s * d / 2, X + 2 * k, y, s * d / 2); L(X + k, 0, -Z, X + k, h, -Z); for (const q of [0, h]) L(X, q, -Z, X + 2 * k, q, -Z);
    const lg = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(P, 3)), ln = new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: 0xffe6a0, depthTest: false, transparent: true })); ln.renderOrder = 20; g.add(ln); g.position.set(x, 0.004, z);
    g.userData.nhan = [new THREE.Vector3(0, y, Z + k * 2.6), new THREE.Vector3(X + k * 2.6, y, 0), new THREE.Vector3(X + k * 2.6, h / 2, -Z)]; this.body.add(g);
  }
  /** Vị trí ba nhãn đo (rộng, sâu, cao) trong hệ thế giới. */
  labelPoints(): { at: THREE.Vector3[]; of: Offering } | null { const m = this.marks; if (!m) return null; return { at: (m.userData.nhan as THREE.Vector3[]).map((p) => m.localToWorld(p.clone())), of: m.userData.of as Offering }; }
  /** Kết lễ: vẩy rượu lên tro, hoặc rải gạo muối quanh chỗ hóa. */
  finish(kind: 'ruou' | 'gao') {
    const l = this.layout; if (!l) return; const V = VESSELS[this.vesselId], y = (this.vessel?.floor ?? 0) + 0.08;
    if (kind === 'ruou') { this.heat = Math.max(this.heat, 0.9); for (let i = 0; i < 26; i++) { const a = Math.random() * 6.3, q = Math.sqrt(Math.random()) * V.r * 0.8; this.fire.spark(l.vessel.x + Math.cos(a) * q, y, l.vessel.z + Math.sin(a) * q, 1.1); if (i < 9) this.fire.flame(l.vessel.x + Math.cos(a) * q, y, l.vessel.z + Math.sin(a) * q, 0.26, 0.9); if (i % 5 === 0) this.fire.smoke(l.vessel.x + Math.cos(a) * q, y + 0.2, l.vessel.z + Math.sin(a) * q, 0.4, 0.3); } return; }
    const n = 420, m = new THREE.InstancedMesh(new THREE.SphereGeometry(0.0032, 6, 4), new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.6 }), n), p = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.3, s = 0.35 + Math.random() * 1.0; p.set([l.vessel.x, 0.95, l.vessel.z + V.R + 0.25, Math.cos(a) * s, 0.5 + Math.random() * 1.1, Math.sin(a) * s], i * 6); } m.frustumCulled = false; this.grains = { m, p, t: 0 }; this.body.add(m);
  }
  private stepGrains(dt: number) { const g = this.grains; if (!g || g.t > 2.5) return; g.t += dt; const M = new THREE.Matrix4(), p = g.p; for (let i = 0; i < p.length / 6; i++) { const j = i * 6; if (p[j + 1] > 0.003 || p[j + 4] > 0) { p[j + 4] -= 9.8 * dt; p[j] += p[j + 3] * dt; p[j + 1] += p[j + 4] * dt; p[j + 2] += p[j + 5] * dt; if (p[j + 1] <= 0.003) { p[j + 1] = 0.003; if (p[j + 4] < -1.2) { p[j + 4] *= -0.18; p[j + 3] *= 0.4; p[j + 5] *= 0.4; } else p[j + 4] = 0; } } M.makeScale(1, 0.8, 1.7); M.setPosition(p[j], p[j + 1], p[j + 2]); g.m.setMatrixAt(i, M); } g.m.instanceMatrix.needsUpdate = true; }
  tick(dt: number) {
    dt = Math.min(dt, 0.05); this.time += dt; const t = this.time; let sum = 0, moving = false, was = 0;
    for (const o of this.offerings) { if (o.state === 'xong') continue; const s0 = o.state; sum += o.step(dt, t, this.fire); if (o.state === 'bay-vao') moving = true; if (o.state !== s0) { was++; moving = true; if ((o.state as string) === 'xong') this.ash = Math.min(1, this.ash + o.ash); } }
    if (was) this.emit();
    if (this.auto) { // đưa món kế tiếp khi lửa đã đủ chỗ
      const live = this.offerings.filter((o) => o.state === 'chay' || o.state === 'bay-vao'), room = live.length < (this.vesselId === 'bon' ? 3 : 2) && live.every((o) => o.state === 'chay' && o.b > (o.L > 0.5 ? 0.5 : 0.36)); if (room) { const n = this.queue.shift(); if (n) { if (n.state === 'bay') this.burn(n); } else if (!live.length) this.auto = false; }
    }
    const goal = Math.min(1.4, sum); this.heat += (goal > this.heat ? 2.6 : 0.22) * dt * (goal - this.heat); if (goal === 0 && this.heat < 0.01) this.heat = 0;
    const warm = this.ash > 0 ? Math.max(this.heat, 0.42) : this.heat, fl = 0.8 + 0.12 * Math.sin(t * 13.1) + 0.08 * Math.sin(t * 29.3 + 1.3) + 0.06 * Math.sin(t * 7.7); this.vessel?.set(warm, this.ash, t); this.glow.intensity = this.heat * 3.4 * fl;
    if (this.ash > 0 && this.heat > 0.02 && sum < 0.15 && Math.random() < dt * 2.2 && this.layout) { const v = this.layout.vessel, r = VESSELS[this.vesselId].r * 0.7; this.fire.flame(v.x + (Math.random() - 0.5) * r, (this.vessel?.floor ?? 0) + 0.05, v.z + (Math.random() - 0.5) * r, 0.13, 0.75); }
    this.fire.step(dt, t); this.stepGrains(dt); if (moving || this.shadowsDirty) { this.sun.shadow.needsUpdate = true; this.shadowsDirty = false; }
    const p = this.progress; if (!this.done && p.tong > 0 && p.daHoa === p.tong) { this.done = true; this.auto = false; this.onAllDone(); }
  }
}
