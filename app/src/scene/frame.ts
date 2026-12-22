/** Đặt máy ảnh xem 3D sao cho cả chiếu lễ và chỗ hóa nằm gọn trong phần màn hình còn trống. */
import * as THREE from 'three';
import { VESSELS, type Layout, type VesselId } from './layout.ts';

export interface Pose { target: THREE.Vector3; az: number; el: number; dist: number }
export function framePose(cam: THREE.PerspectiveCamera, l: Layout, v: VesselId, safe = { top: 0.1, bottom: 0.3, side: 0.05 }, az = 0.2, el = 0.62, pad = 0): Pose {
  const P: THREE.Vector3[] = [], c = l.center, V = VESSELS[v], push = (x: number, y: number, z: number) => P.push(new THREE.Vector3(x - c.x, y, z - c.z));
  for (const s of [-1, 1]) { for (const q of [-1, 1]) push(s * l.mat.w / 2, 0, q * l.mat.d / 2); for (const q of [-1, 1]) for (const y of [0, V.h + pad]) push(l.vessel.x + s * V.R * 0.8, y, l.vessel.z + q * V.R * 0.8); }
  for (const p of l.items) for (const s of [-1, 1]) push(p.x + s * p.w / 2, p.h, p.z);
  const target = new THREE.Vector3(0, 0.15, 0), t = Math.tan(cam.fov * Math.PI / 360), a = cam.aspect, x1 = 1 - safe.side * 2, y1 = 1 - safe.top * 2, y0 = -1 + safe.bottom * 2;
  const f = new THREE.Vector3(-Math.sin(az) * Math.cos(el), -Math.sin(el), -Math.cos(az) * Math.cos(el)), r = new THREE.Vector3(Math.cos(az), 0, -Math.sin(az)), u = new THREE.Vector3().crossVectors(r, f), d = new THREE.Vector3(); let dist = 3;
  for (let k = 0; k < 14; k++) { // lặp: chỉnh tâm nhìn rồi chỉnh khoảng cách
    let L = Infinity, R = -Infinity, B = Infinity, T = -Infinity;
    for (const p of P) { d.copy(p).sub(target).addScaledVector(f, dist); const z = d.dot(f), X = d.dot(r) / (z * t * a), Y = d.dot(u) / (z * t); L = Math.min(L, X); R = Math.max(R, X); B = Math.min(B, Y); T = Math.max(T, Y); }
    const over = Math.max((R - L) / (2 * x1), (T - B) / (y1 - y0)); target.addScaledVector(r, (L + R) / 2 * dist * t * a * 0.9).addScaledVector(u, ((B + T) / 2 - (y0 + y1) / 2) * dist * t * 0.9); dist = Math.min(9, Math.max(1.1, dist * (0.25 + 0.75 * over)));
  }
  return { target, az, el, dist };
}
export function applyPose(cam: THREE.PerspectiveCamera, p: Pose) { cam.position.set(Math.sin(p.az) * Math.cos(p.el), Math.sin(p.el), Math.cos(p.az) * Math.cos(p.el)).multiplyScalar(p.dist).add(p.target); cam.lookAt(p.target); cam.updateMatrixWorld(); }
