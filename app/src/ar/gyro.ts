/** Chế độ con quay, cũng là dự phòng khi máy không bám sàn được: ảnh camera làm nền, con quay lái góc nhìn. Người dùng đứng yên một chỗ. */
import * as THREE from 'three';
const D = Math.PI / 180, Z = new THREE.Vector3(0, 0, 1), E = new THREE.Euler(), Q0 = new THREE.Quaternion(), Q1 = new THREE.Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2), QT = new THREE.Quaternion();
export interface Gyro { step(cam: THREE.PerspectiveCamera): void; /** đã nhận tín hiệu con quay chưa */ co(): boolean; stop(): void }
export async function startGyro(video: HTMLVideoElement): Promise<Gyro> {
  if (!navigator.mediaDevices?.getUserMedia) throw new Error('camera'); const st = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false }); video.srcObject = st; await video.play().catch(() => {});
  let o: { a: number; b: number; g: number } | null = null, a0: number | null = null; const f = (e: DeviceOrientationEvent) => { if (e.alpha == null) return; o = { a: e.alpha, b: e.beta ?? 0, g: e.gamma ?? 0 }; a0 ??= e.alpha; }; addEventListener('deviceorientation', f);
  return { step(cam) { cam.position.set(0, 1.4, 0); if (cam.fov !== 62) { cam.fov = 62; cam.updateProjectionMatrix(); } if (o) { E.set(o.b * D, (o.a - a0!) * D, -o.g * D, 'YXZ'); QT.setFromEuler(E).multiply(Q1).multiply(Q0.setFromAxisAngle(Z, -(screen.orientation?.angle ?? 0) * D)); cam.quaternion.slerp(QT, 0.35); } else cam.quaternion.setFromEuler(E.set(-0.5, 0, 0, 'YXZ')); cam.updateMatrixWorld(); },
    co: () => o !== null,
    stop() { removeEventListener('deviceorientation', f); st.getTracks().forEach((t) => t.stop()); video.srcObject = null; } };
}
