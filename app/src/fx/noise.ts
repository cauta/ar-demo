/** Ảnh nhiễu lặp liền mép, dùng chung cho lửa, khói và tro. Bốn kênh là bốn nhiễu độc lập. */
import * as THREE from 'three';
let T: THREE.DataTexture | null = null;
export function noiseTex(): THREE.DataTexture {
  if (T) return T;
  const N = 128, d = new Uint8Array(N * N * 4);
  const h = (x: number, y: number, s: number) => { let n = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967295; };
  const f = (t: number) => t * t * (3 - 2 * t);
  for (let c = 0; c < 4; c++) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let v = 0, a = 0.52;
    for (let o = 0, q = c === 3 ? 8 : 4; o < 4; o++, q *= 2, a *= 0.5) { const X = x / N * q, Y = y / N * q, i = Math.floor(X), j = Math.floor(Y), u = f(X - i), w = f(Y - j), s = c * 17 + o * 5 + 3, L = (p: number, r: number) => h(p % q, r % q, s); v += a * ((L(i, j) * (1 - u) + L(i + 1, j) * u) * (1 - w) + (L(i, j + 1) * (1 - u) + L(i + 1, j + 1) * u) * w); }
    d[(y * N + x) * 4 + c] = Math.max(0, Math.min(255, v * 255));
  }
  T = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); T.wrapS = T.wrapT = THREE.RepeatWrapping; T.magFilter = THREE.LinearFilter; T.minFilter = THREE.LinearMipmapLinearFilter; T.generateMipmaps = true; T.needsUpdate = true;
  return T;
}
