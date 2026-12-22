/** Xem 3D trong trang, không cần camera: xoay, chụm để phóng, chạm để chọn. */
import * as THREE from 'three';
import type { Stage } from '../scene/stage.ts';
import { applyPose, framePose, type Pose } from '../scene/frame.ts';
import { gestures } from './gestures.ts';

export function setupRenderer(r: THREE.WebGLRenderer) { r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1; r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; }
export class View3D {
  readonly cam = new THREE.PerspectiveCamera(40, 1, 0.05, 40);
  readonly r: THREE.WebGLRenderer; private stage: Stage; private canvas: HTMLCanvasElement; private pose: Pose; private goal: Pose; private raf = 0; private last = 0; private ray = new THREE.Raycaster(); private stopG: () => void; private slow = 0; private n = 0; private dpr = Math.min(devicePixelRatio || 1, 2); private busy = 0; private touched = false;
  safe = { top: 0.1, bottom: 0.36, side: 0.04 };
  /** việc riêng của màn hình trong mỗi khung hình */
  onFrame: (dt: number) => void = () => {}; onTap: (x: number, y: number) => void = () => {};
  /** kéo và chụm khi con quay đang lái máy ảnh */
  onDrag: (dx: number) => void = () => {}; onPinch: (s: number) => void = () => {};
  /** trong chế độ con quay, máy ảnh do cảm biến lái */
  lock = false;
  constructor(canvas: HTMLCanvasElement, stage: Stage) {
    this.canvas = canvas; this.stage = stage; this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); setupRenderer(this.r); this.r.setClearColor(0, 0); this.pose = { target: new THREE.Vector3(), az: 0.2, el: 0.6, dist: 4 }; this.goal = { ...this.pose, target: new THREE.Vector3() };
    const c = THREE.MathUtils.clamp;
    this.stopG = gestures(canvas, { tap: (x, y) => this.onTap(x, y), drag: (dx, dy) => { if (this.lock) { this.onDrag(dx); return; } this.touched = true; this.goal.az -= dx * 0.0065; this.goal.el = c(this.goal.el + dy * 0.005, 0.12, 1.45); this.wake(); }, pinch: (s, t, dx, dy) => { if (this.lock) { this.onPinch(s); return; } this.touched = true; const G = this.goal; G.dist = c(G.dist / s, 0.7, 9); G.az -= t * 0.8; const k = G.dist * 0.0011, r = new THREE.Vector3(Math.cos(G.az), 0, -Math.sin(G.az)), f = new THREE.Vector3(-Math.sin(G.az), 0, -Math.cos(G.az)); G.target.addScaledVector(r, -dx * k).addScaledVector(f, dy * k); G.target.x = c(G.target.x, -1.6, 1.6); G.target.z = c(G.target.z, -2, 2); this.wake(); }, wheel: (d) => { if (this.lock) return; this.touched = true; this.goal.dist = c(this.goal.dist * Math.exp(d * 0.001), 0.7, 9); this.wake(); } });
    this.resize();
  }
  resize() { const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight; this.r.setPixelRatio(this.dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); if (!this.touched) this.frame(); this.wake(); }
  /** Căn lại khung nhìn cho vừa cả bộ lễ. */
  frame(jump = false) { const l = this.stage.layout; if (!l) return; this.touched = false; this.goal = framePose(this.cam, l, this.stage.vesselId, this.safe, 0.2, 0.6, 0.1); if (jump) this.pose = { ...this.goal, target: this.goal.target.clone() }; this.wake(); }
  hit(x: number, y: number) { const b = this.canvas.getBoundingClientRect(); this.ray.setFromCamera(new THREE.Vector2(((x - b.left) / b.width) * 2 - 1, -((y - b.top) / b.height) * 2 + 1), this.cam); return this.stage.pick(this.ray); }
  wake(ms = 900) { this.busy = Math.max(this.busy, performance.now() + ms); }
  start() { if (this.raf) return; this.last = performance.now(); const f = (t: number) => { this.raf = requestAnimationFrame(f); this.step(t); }; this.raf = requestAnimationFrame(f); this.wake(1500); }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0; }
  /** Vẽ khi có chuyển động; đứng yên thì nghỉ để đỡ tốn pin. */
  step(t: number) {
    const dt = Math.min(0.05, (t - this.last) / 1000), raw = t - this.last; this.last = t; const live = this.lock || this.stage.heat > 0 || this.stage.running || this.stage.progress.dangChay > 0 || this.stage.fire.count > 0; if (!live && performance.now() > this.busy) return;
    this.onFrame(dt); this.stage.tick(dt); const p = this.pose, g = this.goal, k = 1 - Math.exp(-dt * 9); p.az += (g.az - p.az) * k; p.el += (g.el - p.el) * k; p.dist += (g.dist - p.dist) * k; p.target.lerp(g.target, k); if (!this.lock) applyPose(this.cam, p); this.r.render(this.stage.scene, this.cam);
    // Máy đuối thì giảm độ nét trước, giữ chuyển động mượt
    if (raw < 200) { this.slow += raw; if (++this.n === 45) { const a = this.slow / 45; this.slow = this.n = 0; if (a > 27 && this.dpr > 1.05) { this.dpr = Math.max(1, this.dpr - 0.35); this.resize(); } } }
  }
  dispose() { this.stop(); this.stopG(); this.r.dispose(); }
}
