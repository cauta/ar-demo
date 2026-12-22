/** Hoạ tiết vẽ bằng canvas: giấy điệp, viền kim tuyến, rồng mây, sóng nước, hoa, chữ Thọ tròn. */
import * as THREE from 'three';
import { rng } from './geo.ts';

export type G = CanvasRenderingContext2D;
export const env = {
  /** Thay được khi dựng hình ngoài trình duyệt. */
  canvas: (w: number, h: number): HTMLCanvasElement => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; },
  aniso: 4,
};
const PI2 = Math.PI * 2;
export const css = (c: number, a = 1) => `rgba(${(c >> 16) & 255},${(c >> 8) & 255},${c & 255},${a})`;
export function shade(c: number, k: number) {
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
  return (f((c >> 16) & 255) << 16) | (f((c >> 8) & 255) << 8) | f(c & 255);
}

export function tex(w: number, h: number, draw: (g: G, w: number, h: number) => void, o: { srgb?: boolean; repeat?: boolean } = {}) {
  const c = env.canvas(w, h);
  draw(c.getContext('2d')!, w, h);
  const t = new THREE.CanvasTexture(c);
  if (o.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  if (o.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = env.aniso;
  return t;
}
const cache = new Map<string, THREE.Texture>();
export function cached(key: string, f: () => THREE.Texture) { let t = cache.get(key); if (!t) cache.set(key, (t = f())); return t; }

/** Vẽ vào một ô của tấm hoạ tiết chung, toạ độ bên trong ô là 0..w, 0..h. */
export function cell(g: G, x: number, y: number, w: number, h: number, f: (g: G, w: number, h: number) => void) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); g.translate(x, y); f(g, w, h); g.restore();
}

export function crepe(g: G, w: number, h: number, base: number, seed = 1, k = 1) {
  const R = rng(seed);
  g.fillStyle = css(base); g.fillRect(0, 0, w, h);
  for (let i = 0; i < 40; i++) { g.fillStyle = css(shade(base, R() < 0.5 ? -0.25 : 0.25), 0.06 * k); g.beginPath(); g.ellipse(R() * w, R() * h, w * (0.05 + R() * 0.2), h * (0.02 + R() * 0.08), R() * 3, 0, PI2); g.fill(); }
  g.lineWidth = Math.max(0.6, w / 500);
  for (let i = 0; i < 260; i++) {
    g.strokeStyle = css(R() < 0.5 ? shade(base, -0.4) : shade(base, 0.5), (0.05 + R() * 0.12) * k);
    const x = R() * w, y = R() * h, a = R() * 6.3, l = w * (0.02 + R() * 0.07);
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + R() * 4, y + Math.sin(a) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
  }
}

/** Mặt nguyệt: vòng tròn nhiều lớp như dán gương, thường thấy trên mũ và đầu ngựa. */
export function rosette(g: G, x: number, y: number, r: number, cols: number[] = [0x1b2f7a, 0xffffff, 0xf2c230, 0xd3202a, 0x2f9e4f], petals = 12) {
  g.save(); g.translate(x, y);
  for (let i = 0; i < petals; i++) { const a = (i / petals) * PI2; g.fillStyle = css(cols[0]); g.beginPath(); g.arc(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, r * 0.24, 0, PI2); g.fill(); }
  [[0.84, 0], [0.7, 1], [0.58, 2], [0.42, 3], [0.24, 4], [0.12, 2]].forEach(([k, c]) => { g.fillStyle = css(cols[c]); g.beginPath(); g.arc(0, 0, r * k, 0, PI2); g.fill(); });
  g.restore();
}

/** Mây tản vân */
export function cloud(g: G, x: number, y: number, s: number, fill: number, line: number, flip = 1) {
  g.save(); g.translate(x, y); g.scale(s * flip, s);
  g.lineWidth = 0.05; g.lineJoin = 'round'; g.strokeStyle = css(line); g.fillStyle = css(fill);
  g.beginPath(); g.moveTo(-1, 0.25); g.quadraticCurveTo(-1.1, -0.15, -0.62, -0.12); g.quadraticCurveTo(-0.6, -0.55, -0.15, -0.42); g.quadraticCurveTo(0.12, -0.75, 0.42, -0.36); g.quadraticCurveTo(0.8, -0.4, 0.78, -0.05); g.quadraticCurveTo(1.15, 0.02, 1.7, 0.22); g.quadraticCurveTo(0.6, 0.18, 0.2, 0.3); g.quadraticCurveTo(-0.5, 0.45, -1, 0.25); g.fill(); g.stroke();
  for (const [cx, cy, r] of [[-0.62, 0.1, 0.16], [-0.12, -0.08, 0.22], [0.42, 0, 0.18]]) { g.beginPath(); for (let i = 0; i <= 26; i++) { const a = i / 26 * 9, q = r * (1 - i / 30); g.lineTo(cx + Math.cos(a) * q, cy + Math.sin(a) * q); } g.stroke(); }
  g.restore();
}

/** Rồng uốn khúc kiểu tranh in: thân có vảy, vây lưng, bờm, râu, chân có vuốt, ngậm hoặc chầu ngọc. */
export function dragon(g: G, x: number, y: number, w: number, h: number, o: { body?: number; belly?: number; fin?: number; line?: number; flip?: boolean } = {}) {
  const body = o.body ?? 0x2f9e4f, belly = o.belly ?? 0xf4d35e, fin = o.fin ?? 0xd3202a, line = o.line ?? 0x1a1a2a;
  g.save(); g.translate(x, y); g.scale(w, h); if (o.flip) { g.translate(1, 0); g.scale(-1, 1); }
  g.lineJoin = g.lineCap = 'round';
  const K: [number, number][] = [[0.93, 0.93], [0.8, 0.8], [0.9, 0.62], [0.68, 0.52], [0.42, 0.68], [0.2, 0.86], [0.1, 0.62], [0.3, 0.42], [0.52, 0.34], [0.5, 0.18], [0.36, 0.2]];
  const cv = new THREE.CatmullRomCurve3(K.map(([a, b]) => new THREE.Vector3(a, b, 0)), false, 'centripetal'), N = 90, P = cv.getPoints(N);
  const rad = (t: number) => 0.012 + 0.052 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.62) * (t > 0.86 ? 1 - (t - 0.86) * 1.2 : 1);
  const nrm = (i: number) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(N, i + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1; return [-(b.y - a.y) / l, (b.x - a.x) / l]; };
  // vây lưng
  g.fillStyle = css(fin); g.strokeStyle = css(line); g.lineWidth = 0.005;
  for (let i = 3; i < N - 6; i += 3) { const [nx, ny] = nrm(i), r = rad(i / N), p = P[i], q = P[i + 3] ?? p, tx = q.x - p.x, ty = q.y - p.y; g.beginPath(); g.moveTo(p.x + nx * r * 0.8 - tx * 0.4, p.y + ny * r * 0.8 - ty * 0.4); g.lineTo(p.x + nx * r * 1.75 - tx * 0.5, p.y + ny * r * 1.75 - ty * 0.5); g.lineTo(p.x + nx * r * 0.8 + tx * 0.7, p.y + ny * r * 0.8 + ty * 0.7); g.fill(); g.stroke(); }
  // chân
  for (const [i, d] of [[26, -1], [38, 1], [60, -1], [70, 1]] as const) {
    const [nx, ny] = nrm(i), p = P[i], a = Math.atan2(-ny * 1, -nx) + d * 0.5, L = 0.1, kx = p.x + Math.cos(a) * L, ky = p.y + Math.sin(a) * L;
    g.strokeStyle = css(line); g.lineWidth = 0.042; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(kx, ky); g.stroke();
    g.strokeStyle = css(body); g.lineWidth = 0.03; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(kx, ky); g.stroke();
    g.strokeStyle = css(belly); g.lineWidth = 0.012; for (let c = -1; c <= 1; c++) { g.beginPath(); g.moveTo(kx, ky); g.lineTo(kx + Math.cos(a + c * 0.75) * 0.05, ky + Math.sin(a + c * 0.75) * 0.05); g.stroke(); }
  }
  // thân
  for (const pass of [0, 1, 2]) for (let i = 0; i <= N; i++) { const r = rad(i / N), p = P[i], [nx, ny] = nrm(i); g.fillStyle = css(pass === 0 ? line : pass === 1 ? body : belly); g.beginPath(); g.arc(p.x - (pass === 2 ? nx * r * 0.5 : 0), p.y - (pass === 2 ? ny * r * 0.5 : 0), pass === 0 ? r + 0.007 : pass === 1 ? r : r * 0.42, 0, PI2); g.fill(); }
  g.strokeStyle = css(shade(body, -0.45)); g.lineWidth = 0.0045;
  for (let i = 4; i < N - 6; i += 2) { const p = P[i], r = rad(i / N), [nx, ny] = nrm(i), a = Math.atan2(ny, nx); g.beginPath(); g.arc(p.x + nx * r * 0.15, p.y + ny * r * 0.15, r * 0.62, a - 1.1, a + 1.1); g.stroke(); }
  // đuôi
  g.fillStyle = css(fin); for (const a of [-0.5, 0.1, 0.7]) { g.beginPath(); g.moveTo(0.93, 0.93); g.quadraticCurveTo(0.95 + Math.cos(a) * 0.05, 0.9 + Math.sin(a) * 0.06, 0.93 + Math.cos(a) * 0.1, 0.93 + Math.sin(a) * 0.1); g.lineTo(0.92, 0.95); g.fill(); }
  // bờm, đầu
  const hx = 0.33, hy = 0.2;
  g.fillStyle = css(fin); for (let i = 0; i < 7; i++) { const a = -0.9 + i * 0.32; g.beginPath(); g.moveTo(hx + 0.03, hy - 0.03 + i * 0.008); g.quadraticCurveTo(hx + 0.1 * Math.cos(a), hy + 0.1 * Math.sin(a), hx + 0.17 * Math.cos(a), hy + 0.17 * Math.sin(a)); g.lineTo(hx + 0.02, hy + 0.03); g.fill(); }
  g.fillStyle = css(body); g.strokeStyle = css(line); g.lineWidth = 0.008;
  g.beginPath(); g.moveTo(hx + 0.07, hy - 0.02); g.quadraticCurveTo(hx + 0.03, hy - 0.1, hx - 0.05, hy - 0.06); g.quadraticCurveTo(hx - 0.12, hy - 0.075, hx - 0.16, hy - 0.03); g.quadraticCurveTo(hx - 0.17, hy + 0.005, hx - 0.12, hy + 0.005); g.lineTo(hx - 0.04, hy + 0.012); g.lineTo(hx - 0.12, hy + 0.04); g.quadraticCurveTo(hx - 0.09, hy + 0.075, hx - 0.02, hy + 0.06); g.quadraticCurveTo(hx + 0.06, hy + 0.06, hx + 0.07, hy - 0.02); g.fill(); g.stroke();
  g.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(hx - 0.13 + i * 0.022, hy + 0.004); g.lineTo(hx - 0.122 + i * 0.022, hy + 0.022); g.lineTo(hx - 0.114 + i * 0.022, hy + 0.006); g.fill(); }
  g.fillStyle = '#fff'; g.beginPath(); g.arc(hx - 0.035, hy - 0.035, 0.02, 0, PI2); g.fill(); g.fillStyle = css(line); g.beginPath(); g.arc(hx - 0.04, hy - 0.034, 0.01, 0, PI2); g.fill();
  g.strokeStyle = css(belly); g.lineWidth = 0.012; for (const s of [0, 1]) { g.beginPath(); g.moveTo(hx + 0.01 + s * 0.03, hy - 0.07); g.quadraticCurveTo(hx + 0.06 + s * 0.03, hy - 0.13, hx + 0.13 + s * 0.02, hy - 0.13 + s * 0.02); g.stroke(); }
  g.strokeStyle = css(fin); g.lineWidth = 0.007; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(hx - 0.14, hy - 0.02); g.bezierCurveTo(hx - 0.2, hy - 0.02 + s * 0.05, hx - 0.22, hy + s * 0.1, hx - 0.29, hy + s * 0.07); g.stroke(); }
  // ngọc
  g.fillStyle = css(fin); g.beginPath(); g.arc(0.08, 0.32, 0.045, 0, PI2); g.fill(); g.fillStyle = css(belly); g.beginPath(); g.arc(0.08, 0.32, 0.03, 0, PI2); g.fill();
  g.fillStyle = css(fin); for (let i = 0; i < 4; i++) { const a = -2 + i * 0.45; g.beginPath(); g.moveTo(0.08 + Math.cos(a - 0.2) * 0.045, 0.32 + Math.sin(a - 0.2) * 0.045); g.lineTo(0.08 + Math.cos(a) * 0.09, 0.32 + Math.sin(a) * 0.09); g.lineTo(0.08 + Math.cos(a + 0.2) * 0.045, 0.32 + Math.sin(a + 0.2) * 0.045); g.fill(); }
  g.restore();
}

/** Thủy ba: sóng nước ở gấu áo. */
export function waves(g: G, x: number, y: number, w: number, h: number, cols = [0x1d4fa3, 0xffffff, 0x2f9e4f, 0xf2c230, 0xd3202a]) {
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  const r = w / 11, rows = Math.ceil(h / (r * 0.55)) + 1;
  for (let j = 0; j < rows; j++) for (let i = -1; i < 13; i++) {
    const cx = x + i * r + (j % 2 ? r / 2 : 0), cy = y + r * 0.62 + j * r * 0.55;
    [1, 0.8, 0.62, 0.44, 0.26].forEach((k, q) => { g.fillStyle = css(cols[q % cols.length]); g.beginPath(); g.arc(cx, cy, r * 0.62 * k, 0, PI2); g.fill(); });
  }
  g.restore();
}

export function flower(g: G, x: number, y: number, r: number, col: number, petals = 8, heart = 0xf6d146) {
  g.save(); g.translate(x, y);
  for (let k = 0; k < 3; k++) for (let i = 0; i < petals; i++) { const a = ((i + k / 2) / petals) * PI2, q = r * (1 - k * 0.28); g.save(); g.rotate(a); g.fillStyle = css(shade(col, k * 0.18 - 0.08)); g.strokeStyle = css(shade(col, -0.45), 0.7); g.lineWidth = r * 0.03; g.beginPath(); g.ellipse(q * 0.58, 0, q * 0.42, q * 0.27, 0, 0, PI2); g.fill(); g.stroke(); g.restore(); }
  g.fillStyle = css(heart); g.beginPath(); g.arc(0, 0, r * 0.2, 0, PI2); g.fill(); g.restore();
}
export function leaf(g: G, x: number, y: number, l: number, a: number, col = 0x2c7a3c) {
  g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = css(col); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * 0.5, -l * 0.34, l, 0); g.quadraticCurveTo(l * 0.5, l * 0.34, 0, 0); g.fill(); g.strokeStyle = css(shade(col, 0.45), 0.8); g.lineWidth = l * 0.035; g.beginPath(); g.moveTo(0, 0); g.lineTo(l * 0.92, 0); g.stroke(); g.restore();
}
/** Cành hoa leo: thân cong, lá và bông. */
export function spray(g: G, pts: [number, number][], r: number, col: number, seed = 3) {
  const R = rng(seed), c = new THREE.CatmullRomCurve3(pts.map(([a, b]) => new THREE.Vector3(a, b, 0))), P = c.getPoints(40);
  g.strokeStyle = css(0x3d5a2a); g.lineWidth = r * 0.12; g.lineCap = 'round'; g.beginPath(); P.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.stroke();
  for (let i = 3; i < 40; i += 4) leaf(g, P[i].x, P[i].y, r * (0.6 + R() * 0.5), R() * 6.3);
  for (const t of [0, 0.45, 1]) { const p = c.getPoint(t); flower(g, p.x, p.y, r * (t === 0.45 ? 1.15 : 0.8), col, 9); }
}

/** Chữ Thọ tròn, vẽ bằng nét hình học. */
export function tho(g: G, x: number, y: number, r: number, col: number) {
  g.save(); g.translate(x, y); g.strokeStyle = css(col); g.lineWidth = r * 0.12; g.lineCap = 'butt';
  g.beginPath(); g.arc(0, 0, r * 0.92, 0, PI2); g.stroke();
  for (const s of [-1, 1]) { g.beginPath(); g.moveTo(-r * 0.52, s * r * 0.2); g.lineTo(r * 0.52, s * r * 0.2); g.moveTo(-r * 0.6, s * r * 0.46); g.lineTo(-r * 0.6, s * r * 0.2); g.moveTo(r * 0.6, s * r * 0.46); g.lineTo(r * 0.6, s * r * 0.2); g.moveTo(-r * 0.34, s * r * 0.46); g.lineTo(r * 0.34, s * r * 0.46); g.moveTo(0, s * r * 0.84); g.lineTo(0, s * r * 0.2); g.moveTo(-r * 0.3, s * r * 0.68); g.lineTo(-r * 0.3, s * r * 0.46); g.moveTo(r * 0.3, s * r * 0.68); g.lineTo(r * 0.3, s * r * 0.46); g.stroke(); }
  g.beginPath(); g.moveTo(-r * 0.82, 0); g.lineTo(r * 0.82, 0); g.stroke(); g.restore();
}

/** Viền nhiều lớp chạy quanh khung; các lớp từ ngoài vào trong. */
export function trim(g: G, path: (inset: number) => void, u: number, cols: number[] = [0xc8161d, 0xffffff, 0x1b2f7a, 0xf2c230]) {
  g.save(); g.lineJoin = 'round';
  cols.forEach((c, i) => { path(u * (0.5 + i)); g.strokeStyle = css(c); g.lineWidth = u * 1.05; g.stroke(); });
  path(u * 0.5); g.setLineDash([u * 0.7, u * 0.7]); g.strokeStyle = 'rgba(255,240,190,.75)'; g.lineWidth = u * 0.35; g.stroke();
  g.restore();
}
export const rectPath = (g: G, x: number, y: number, w: number, h: number, r = 0) => (i: number) => { g.beginPath(); g.roundRect(x + i, y + i, w - 2 * i, h - 2 * i, Math.max(0, r - i)); };

/** Giấy trang kim dập nổi: nền ánh kim, hoạ tiết sáng tối tạo khối. */
export function embossGold(g: G, w: number, h: number, base = 0xe9ae2c, seed = 5) {
  const lg = g.createLinearGradient(0, 0, w, h);
  [[0, 0.1], [0.2, 0.45], [0.38, -0.05], [0.6, 0.4], [0.8, -0.1], [1, 0.25]].forEach(([o, k]) => lg.addColorStop(o, css(shade(base, k))));
  g.fillStyle = lg; g.fillRect(0, 0, w, h);
  const R = rng(seed); for (let i = 0; i < 160; i++) { g.fillStyle = R() < 0.5 ? 'rgba(255,255,230,.14)' : 'rgba(90,40,0,.10)'; g.beginPath(); g.ellipse(R() * w, R() * h, R() * w * 0.06, R() * h * 0.02, R() * 3, 0, PI2); g.fill(); }
}
export function emboss(g: G, f: (g: G, c: string) => void, d: number) {
  g.save(); g.translate(d, d); f(g, 'rgba(90,40,0,.55)'); g.restore(); g.save(); g.translate(-d, -d); f(g, 'rgba(255,250,210,.85)'); g.restore(); f(g, 'rgba(230,165,40,.95)');
}
