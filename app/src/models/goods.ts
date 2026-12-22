/** Cá chép, tiền vàng, thỏi vàng, vàng hoa, nhà giấy, xe máy, tranh cò bay ngựa chạy, sớ ghi tên, mía, gạo muối. */
import * as THREE from 'three';
import { Kit, PI, type V3, type Ring, ball, box, card, cyl, disc, fringe, loft, make, print, rng, surface, torus, tube, GOLD, SILVER, RED, INK, WHITE, GREEN } from './geo.ts';
import { cached, cell, cloud, crepe, css, dragon, embossGold, flower, rectPath, rosette, shade, tex, tho, trim, waves, type G } from './paint.ts';

const FONT = '"Phudu Variable", "Be Vietnam Pro", system-ui, sans-serif';

/* ================= CÁ CHÉP ================= */
const carpTex = (c: number) => cached(`carp${c}`, () => tex(512, 512, (g, w, h) => {
  // u: 0 bụng, .25/.75 sườn, .5 lưng; v: 0 mõm (dưới) -> 1 đuôi (trên)
  g.fillStyle = css(c); g.fillRect(0, 0, w, h);
  const belly = g.createLinearGradient(0, 0, w, 0); belly.addColorStop(0, '#fff2d0'); belly.addColorStop(0.14, css(shade(c, 0.5))); belly.addColorStop(0.3, css(c)); belly.addColorStop(0.5, css(shade(c, -0.3))); belly.addColorStop(0.7, css(c)); belly.addColorStop(0.86, css(shade(c, 0.5))); belly.addColorStop(1, '#fff2d0'); g.fillStyle = belly; g.fillRect(0, 0, w, h);
  const R = 24; for (let j = 0; j < 26; j++) for (let i = -1; i < 23; i++) { const x = i * R + (j % 2 ? R / 2 : 0), y = h * 0.7 - j * R * 0.62; if (y < -R) continue; const gr = g.createRadialGradient(x, y + R * 0.4, 2, x, y, R * 0.72); gr.addColorStop(0, css(shade(c, 0.55), 0.85)); gr.addColorStop(0.7, css(c, 0.25)); gr.addColorStop(1, css(shade(c, -0.4), 0.2)); g.fillStyle = gr; g.beginPath(); g.arc(x, y, R * 0.62, 0, PI); g.fill(); g.strokeStyle = css(0xf6d36a, 0.95); g.lineWidth = 3; g.beginPath(); g.arc(x, y, R * 0.6, 0.1, PI - 0.1); g.stroke(); }
  // Đầu
  g.fillStyle = css(shade(c, 0.05)); g.fillRect(0, h * 0.74, w, h * 0.26); for (const x of [0.25, 0.75]) { g.strokeStyle = css(0xf6d36a); g.lineWidth = 7; g.beginPath(); g.ellipse(x * w, h * 0.79, 86, 46, 0, PI, PI * 2); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse((x + (x < 0.5 ? 0.075 : -0.075)) * w, h * 0.87, 24, 27, 0, 0, 7); g.fill(); g.strokeStyle = css(RED); g.lineWidth = 6; g.stroke(); g.fillStyle = '#111'; g.beginPath(); g.arc((x + (x < 0.5 ? 0.075 : -0.075)) * w, h * 0.87, 14, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc((x + (x < 0.5 ? 0.075 : -0.075)) * w - 5, h * 0.865, 5, 0, 7); g.fill(); }
}));
export function carp(o: { color: number }) {
  const k = new Kit(), c = o.color, M = print(carpTex(c), { rough: 0.45, metal: 0.25 }), sway = (z: number) => Math.sin(z * 2.6 + 0.6) * 0.075, Y = 0.36;
  const R = (z: number, rx: number, ry: number, dy = 0): Ring => ({ c: [sway(z), Y + dy + z * z * 0.2, z], rx, ry });
  k.add(loft([R(0.5, 0.022, 0.026, -0.005), R(0.475, 0.045, 0.05), R(0.4, 0.082, 0.094), R(0.28, 0.108, 0.135, 0.008), R(0.12, 0.118, 0.158, 0.015), R(-0.04, 0.108, 0.15, 0.012), R(-0.2, 0.08, 0.112, 0.005), R(-0.34, 0.046, 0.068), R(-0.42, 0.022, 0.052)], 26), M);
  const ray = (f: (u: number, v: number) => V3, col: number, n = 12, m = 6) => { const g = surface(f, n, m); k.paper(g, col); for (let i = 0; i <= n; i += 2) { const P: V3[] = []; for (let j = 0; j <= m; j++) P.push(f(i / n, j / m)); k.foil(tube(P, 0.0032, 5), GOLD); } };
  const F = shade(c, 0.12);
  // Đuôi xoè hai thuỳ
  ray((u, v) => { const a = (u - 0.5) * 1.9, l = 0.05 + v * (0.2 + 0.1 * Math.abs(u - 0.5) * 2); return [sway(-0.42 - v * 0.25) + Math.sin(u * 9 + v * 3) * 0.014 * v, Y + 0.035 + Math.sin(a) * l * 1.15, -0.4 - Math.cos(a) * l]; }, F, 16);
  // Vây lưng
  ray((u, v) => { const z = 0.2 - u * 0.42, base = Y + z * z * 0.2 + 0.158 * Math.sqrt(Math.max(0.05, 1 - ((z - 0.08) / 0.46) ** 2)); return [sway(z) + Math.sin(u * 8) * 0.01 * v, base - 0.012 + v * 0.13 * Math.sin(Math.min(1, u * 1.25 + 0.18) * PI * 0.82), z - v * 0.05]; }, F, 14);
  for (const m of [-1, 1]) {
    ray((u, v) => { const a = -0.2 - u * 1.0; return [sway(0.24) + m * (0.1 + v * 0.12 * Math.cos(a * 0.6)), Y - 0.055 - v * 0.09 * u - v * 0.02, 0.24 - v * 0.15 * Math.cos(a) - u * 0.04]; }, F, 8);
    ray((u, v) => [sway(-0.1) + m * (0.055 + v * 0.05), Y - 0.12 - v * 0.055, -0.08 - u * 0.06 - v * 0.05], F, 6);
    k.foil(tube([[sway(0.48) + m * 0.03, Y + 0.02, 0.475], [sway(0.48) + m * 0.075, Y + 0.0, 0.53], [sway(0.48) + m * 0.1, Y - 0.05, 0.52]], (t) => 0.006 * (1 - t * 0.6), 6, 10), GOLD);
  }
  ray((u, v) => [sway(-0.28), Y - 0.06 - v * 0.085 * (1 - u * 0.4), -0.24 - u * 0.09 - v * 0.05], F, 6);
  k.paper(torus(0.022, 0.009, 7, 18), RED, { p: [sway(0.505), Y + 0.045, 0.503] });
  // Đế sóng nước
  const WV = print(cached('carpwave', () => tex(512, 128, (g, w, h) => waves(g, 0, 0, w, h))), { rough: 0.7 });
  for (const [r, h, y] of [[0.24, 0.17, 0], [0.18, 0.22, 0.0]] as const) k.add(surface((u, v) => { const a = u * PI * 2, q = 1 - v * 0.42; return [Math.sin(a) * r * 0.62 * q, y + v * h * (1 + Math.sin(a * 7) * 0.16), Math.cos(a) * r * 1.35 * q]; }, 56, 4, (u, v) => [u * 2 % 1.0001, v]), WV);
  k.bamboo(cyl(0.012, 0.014, 0.34, 8), { p: [sway(0.05), 0.17, 0.04] }); k.bamboo(tube([[sway(0.4), Y, 0.4], [sway(0), Y, 0], [sway(-0.36), Y, -0.36]], 0.008, 6, 10));
  for (const z of [0.3, 0.12, -0.06, -0.2]) k.bamboo(torus(1, 0.05, 5, 20), { p: [sway(z), Y + z * z * 0.2 + 0.01, z], s: [0.085, 0.115, 0.1] });
  return k;
}

/* ================= TIỀN, VÀNG ================= */
const noteFace = () => cached('note', () => tex(640, 300, (g, w, h) => {
  crepe(g, w, h, 0xbfe0c2, 41, 0.6); g.strokeStyle = css(0x2c6b46); g.lineWidth = 3;
  for (let i = 0; i < 26; i++) { g.strokeStyle = css(0x2c6b46, 0.28); g.lineWidth = 1.4; g.beginPath(); for (let x = 0; x <= w; x += 8) g.lineTo(x, h / 2 + Math.sin(x / 42 + i * 0.24) * h * 0.33); g.stroke(); }
  trim(g, rectPath(g, 0, 0, w, h, 4), 6, [0x2c6b46, 0xe9f5df, 0x2c6b46]);
  g.fillStyle = css(0xf3f8e6); g.beginPath(); g.ellipse(w * 0.27, h * 0.52, 82, 92, 0, 0, 7); g.fill(); g.strokeStyle = css(0x2c6b46); g.lineWidth = 4; g.stroke(); dragon(g, w * 0.27 - 72, h * 0.52 - 70, 144, 140, { body: 0x3c8a58, belly: 0xd8efc8, fin: 0xb8472c });
  rosette(g, w * 0.83, h * 0.54, 52, [0x2c6b46, 0xe9f5df, 0xd9a92e, 0xb8472c, 0x2c6b46]);
  g.fillStyle = css(0x1d5636); g.textAlign = 'center'; g.font = `700 32px ${FONT}`; g.fillText('NGÂN HÀNG ĐỊA PHỦ', w * 0.6, 54); g.font = `800 62px ${FONT}`; g.fillText('VẠN LỘC', w * 0.575, h * 0.6); g.font = `600 22px ${FONT}`; g.fillText('tiền âm phủ', w * 0.575, h * 0.78);
}));
const edges = () => cached('edge', () => tex(256, 128, (g, w, h) => { const R = rng(3); for (let y = 0; y < h; y += 2) { const v = 205 + R() * 40; g.fillStyle = `rgb(${v},${v - 14},${v - 52})`; g.fillRect(0, y, w, 2); } for (let i = 0; i < 18; i++) { g.fillStyle = 'rgba(120,90,40,.35)'; g.fillRect(0, R() * h, w, 1); } }));
const goldLeaf = () => cached('leafgold', () => tex(512, 360, (g, w, h) => {
  crepe(g, w, h, 0xecc77a, 43); const x = w * 0.2, y = h * 0.14, W = w * 0.6, H = h * 0.72; cell(g, x, y, W, H, (g, w, h) => { embossGold(g, w, h, 0xf0b52e); });
  g.strokeStyle = css(RED); g.lineWidth = 7; g.strokeRect(14, 14, w - 28, h - 28); g.lineWidth = 3; g.strokeRect(25, 25, w - 50, h - 50); g.strokeRect(x, y, W, H); tho(g, w / 2, h / 2, 86, RED); for (const [a, b] of [[0.11, 0.5], [0.89, 0.5]]) flower(g, a * w, b * h, 24, RED, 8);
}));

/** Vài xấp giấy chồng lên nhau, tờ trên lệch nhẹ, buộc dây đỏ. */
export function paperStack(o: { kind: 'note' | 'gold'; w: number; d: number; h: number; n?: number; side?: number }) {
  const k = new Kit(), R = rng(o.kind === 'note' ? 5 : 9), F = print(o.kind === 'note' ? noteFace() : goldLeaf(), { rough: 0.62, metal: o.kind === 'gold' ? 0.3 : 0 }), E = print(edges(), { rough: 0.95 }), n = o.n ?? 1, gap = 0.008;
  for (let s = 0; s < (o.side ?? 1); s++) for (let i = 0; i < n; i++) {
    const y = i * o.h, x = (s - ((o.side ?? 1) - 1) / 2) * (o.w + gap) + (R() - 0.5) * 0.004, z = (R() - 0.5) * 0.005, r = (R() - 0.5) * 0.09;
    k.push({ p: [x, y, z], r: [0, r, 0] });
    // Thân xấp: bốn mặt cạnh
    k.add(box(o.w, o.h * 0.94, o.d), E, 0xffffff, { p: [0, o.h * 0.47, 0] });
    for (let j = 0; j < 3; j++) { const g = surface((u, v) => { const X = (u - 0.5) * o.w, Z = (v - 0.5) * o.d; return [X, o.h * 0.945 + j * 0.0011 + (Math.abs(u - 0.5) * 2) ** 5 * 0.006 * (j + 1) * 0.5 * (j === 2 ? 1 : 0.6), Z]; }, 10, 3, (u, v) => [u, 1 - v]); k.add(g, F, 0xffffff, { r: [0, (R() - 0.5) * 0.08 * j, 0], p: [(R() - 0.5) * 0.004 * j, 0, (R() - 0.5) * 0.004 * j] }); }
    const b = 0.011; k.paper(box(b, o.h + 0.0035, o.d + 0.003), RED, { p: [o.w * 0.3 * (o.kind === 'gold' ? 0 : -1), o.h * 0.485 + 0.001, 0] }); if (o.kind === 'gold') k.paper(box(o.w + 0.003, o.h + 0.003, b), RED, { p: [0, o.h * 0.485 + 0.001, 0] });
    k.pop();
  }
  return k;
}

/** Thỏi vàng hình thuyền. Dài 1 theo trục X. */
function ingot(k: Kit, at: Parameters<Kit['push']>[0], col = GOLD) {
  k.push(at);
  const hull = surface((u, v) => { const a = u * PI * 2, ca = Math.cos(a), sa = Math.sin(a), q = v, end = Math.abs(ca) ** 2.4, rx = 0.27 + 0.23 * q ** 0.8, rz = 0.13 + 0.09 * q, y = q * (0.24 + 0.2 * end); return [ca * rx, y, sa * rz]; }, 30, 7);
  k.foil(hull, col); k.foil(surface((u, v) => { const a = u * PI * 2, ca = Math.cos(a), sa = Math.sin(a), end = Math.abs(ca) ** 2.4; return [ca * 0.5 * v, (0.24 + 0.2 * end) * v ** 1.6 + 0.17 * (1 - v ** 1.6), sa * 0.22 * v]; }, 30, 6), shade(col, 0.12));
  k.foil(new THREE.SphereGeometry(1, 20, 10, 0, PI * 2, 0, PI / 2), col, { p: [0, 0.17, 0], s: [0.2, 0.2, 0.13] }); k.foil(card((() => { const s = new THREE.Shape(); s.absellipse(0, 0, 0.27, 0.13, 0, PI * 2, false, 0); return s; })()), col, { r: [PI / 2, 0, 0], p: [0, 0.001, 0] });
  k.pop();
}
/** Khay vàng: mười thỏi xếp tháp trên khay giấy đỏ. */
export function ingotTray() {
  const k = new Kit(), s = 0.09;
  k.paper(box(0.3, 0.012, 0.2), 0xa3171c, { p: [0, 0.006, 0] });
  for (const [x, z, w, d] of [[0, 0.1, 0.31, 0.01], [0, -0.1, 0.31, 0.01], [0.15, 0, 0.01, 0.2], [-0.15, 0, 0.01, 0.2]]) { k.paper(box(w, 0.032, d), 0xc8161d, { p: [x, 0.016, z] }); k.foil(box(w + 0.002, 0.005, d + 0.002), GOLD, { p: [x, 0.0335, z] }); }
  const base: V3[] = [[-0.09, 0.013, -0.052], [0.005, 0.013, -0.052], [0.095, 0.013, -0.052], [-0.09, 0.013, 0.006], [0.005, 0.013, 0.006], [0.095, 0.013, 0.006], [-0.045, 0.042, -0.024], [0.05, 0.042, -0.024], [0.002, 0.071, -0.022], [0.0, 0.013, 0.063]];
  base.forEach((p, i) => ingot(k, { p, s, r: [0, i === 9 ? 0.2 : i > 5 ? 0.06 : 0, 0] }, i % 3 === 1 ? 0xffd05a : GOLD));
  k.paper(card((() => { const c = new THREE.Shape(); c.absarc(0, 0, 0.018, 0, PI * 2); return c; })()), RED, { p: [0.002, 0.099, -0.007], r: [-0.4, 0, 0] });
  return k;
}
/** Vàng hoa 1000: bó thoi vàng dán thành phên, dựng đứng, đai giấy đỏ. */
export function goldBundle(o: { red: boolean }) {
  const k = new Kit(), R = rng(8), nx = 12, ny = 7, dx = 0.0245, dy = 0.032, c0 = o.red ? 0xe2453a : 0xf3c33a;
  const bar = loft([{ c: [0, 0, 0], rx: 0.0085, ry: 0.0055, dir: [0, 1, 0] }, { c: [0, 0.003, 0], rx: 0.0112, ry: 0.009, dir: [0, 1, 0] }, { c: [0, 0.0265, 0], rx: 0.0112, ry: 0.009, dir: [0, 1, 0] }, { c: [0, 0.0295, 0], rx: 0.0085, ry: 0.0055, dir: [0, 1, 0] }], 10);
  for (let z = 0; z < 2; z++) for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) k.foil(bar, [c0, 0xffd873, o.red ? 0xf07a4a : 0xf0a42a][(i + (z ? 1 : 0)) % 3], { p: [(i - (nx - 1) / 2) * dx, 0.012 + j * dy, (z - 0.5) * 0.022 + (R() - 0.5) * 0.001] });
  k.paper(box(nx * dx + 0.004, ny * dy + 0.004, 0.006), 0xb3191e, { p: [0, 0.012 + ny * dy / 2 - 0.002, 0] });
  for (const y of [0.055, 0.185]) { k.paper(box(nx * dx + 0.01, 0.018, 0.049), 0xb3191e, { p: [0, y, 0] }); k.foil(box(nx * dx + 0.013, 0.003, 0.052), GOLD, { p: [0, y + 0.007, 0] }); k.foil(box(nx * dx + 0.013, 0.003, 0.052), GOLD, { p: [0, y - 0.007, 0] }); }
  k.paper(box(nx * dx + 0.03, 0.012, 0.085), 0x8d1418, { p: [0, 0.006, 0] });
  // Hoa giấy cài trên đỉnh
  for (let i = 0; i < 5; i++) { const x = (i - 2) * 0.062, y = ny * dy + 0.035 + (i % 2 ? 0 : 0.012); k.bamboo(cyl(0.0015, 0.0015, 0.05, 5), { p: [x, y - 0.025, 0] }); for (let p = 0; p < 6; p++) { const a = p / 6 * PI * 2; k.paper(disc(0.011, 10), i % 2 ? 0xf2c230 : 0xe23a7a, { p: [x + Math.cos(a) * 0.012, y + Math.sin(a) * 0.012, 0.004], r: [0, Math.cos(a) * 0.5, 0] }); } k.foil(ball(0.007, 8, 6), GOLD, { p: [x, y, 0.007] }); }
  return k;
}

/* ================= NHÀ GIẤY ================= */
const houseTex = () => cached('house', () => tex(1024, 1024, (g, W, H) => {
  const q = 512;
  const wall = (g: G, w: number, h: number) => { crepe(g, w, h, 0xf3dfa8, 61, 0.7); g.strokeStyle = css(0xc9a45a, 0.5); g.lineWidth = 2; for (let y = 0; y < h; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } };
  const window_ = (g: G, x: number, y: number, w: number, h: number) => { g.fillStyle = css(0x9c1d1d); g.fillRect(x - 8, y - 8, w + 16, h + 16); const l = g.createLinearGradient(x, y, x + w, y + h); l.addColorStop(0, '#bfe6f5'); l.addColorStop(1, '#5fa9cf'); g.fillStyle = l; g.fillRect(x, y, w, h); g.strokeStyle = css(0xf2c230); g.lineWidth = 6; g.strokeRect(x, y, w, h); g.beginPath(); g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + h); g.moveTo(x, y + h * 0.4); g.lineTo(x + w, y + h * 0.4); g.stroke(); g.fillStyle = css(0xe23a7a, 0.75); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + w * 0.28, y + h * 0.3, x, y + h * 0.8); g.fill(); g.beginPath(); g.moveTo(x + w, y); g.quadraticCurveTo(x + w * 0.72, y + h * 0.3, x + w, y + h * 0.8); g.fill(); };
  // Mặt tiền tầng một: cửa bức bàn
  cell(g, 0, 0, q, q, (g, w, h) => { wall(g, w, h); for (let i = 0; i < 4; i++) { const x = w * 0.27 + i * w * 0.116; g.fillStyle = css(0xa3241b); g.fillRect(x, h * 0.16, w * 0.112, h * 0.84); g.strokeStyle = css(0xf2c230); g.lineWidth = 5; g.strokeRect(x + 6, h * 0.19, w * 0.112 - 12, h * 0.36); g.strokeRect(x + 6, h * 0.6, w * 0.112 - 12, h * 0.34); tho(g, x + w * 0.056, h * 0.37, 20, 0xf2c230); flower(g, x + w * 0.056, h * 0.77, 18, 0xf2c230); } window_(g, w * 0.06, h * 0.32, w * 0.13, h * 0.36); window_(g, w * 0.81, h * 0.32, w * 0.13, h * 0.36); g.fillStyle = css(0xa3241b); g.fillRect(w * 0.25, h * 0.04, w * 0.5, h * 0.1); g.fillStyle = css(0xffe08a); g.font = `800 40px ${FONT}`; g.textAlign = 'center'; g.fillText('PHÚC LỘC THỌ', w / 2, h * 0.117); });
  cell(g, q, 0, q, q, (g, w, h) => { wall(g, w, h); for (const x of [0.1, 0.42, 0.74]) window_(g, w * x, h * 0.2, w * 0.17, h * 0.55); });
  cell(g, 0, q, q, q, (g, w, h) => { wall(g, w, h); window_(g, w * 0.16, h * 0.25, w * 0.24, h * 0.42); window_(g, w * 0.6, h * 0.25, w * 0.24, h * 0.42); });
  // Ngói vảy
  cell(g, q, q, q, q, (g, w, h) => { g.fillStyle = css(0x7e1f16); g.fillRect(0, 0, w, h); const r = 32; for (let j = 18; j >= 0; j--) for (let i = -1; i < 17; i++) { const x = i * r + (j % 2 ? r / 2 : 0), y = j * r * 0.92; const l = g.createLinearGradient(0, y - r * 0.2, 0, y + r); l.addColorStop(0, '#8c2417'); l.addColorStop(1, '#d9502e'); g.fillStyle = l; g.beginPath(); g.moveTo(x, y - r * 0.4); g.lineTo(x + r, y - r * 0.4); g.lineTo(x + r, y + r * 0.35); g.arc(x + r / 2, y + r * 0.35, r / 2, 0, PI); g.fill(); g.strokeStyle = 'rgba(70,14,6,.75)'; g.lineWidth = 2.5; g.stroke(); } });
}));
const quad = (cx: number, cy: number, rep: [number, number, number, number] = [0, 0, 1, 1]) => (g: THREE.BufferGeometry) => { const u = g.attributes.uv, e = 0.002; for (let i = 0; i < u.count; i++) { const x = rep[0] + (rep[2] - rep[0]) * u.getX(i), y = rep[1] + (rep[3] - rep[1]) * u.getY(i); u.setXY(i, cx * 0.5 + e + x * (0.5 - 2 * e), (1 - cy) * 0.5 + e + y * (0.5 - 2 * e)); } return g; };

/** Nhà hai tầng mái ngói cong, có hàng cột, lan can, sân và cổng. Đơn vị mét, rộng ~0.5. */
export function house() {
  const k = new Kit(), M = print(houseTex(), { rough: 0.85 }), FRONT = quad(0, 0), SIDE = quad(1, 0), UP = quad(0, 1), TILE = quad(1, 1);
  const wall = (w: number, h: number, d: number, y: number, z: number, f: (g: THREE.BufferGeometry) => THREE.BufferGeometry) => { k.add(f(new THREE.PlaneGeometry(w, h)), M, 0xffffff, { p: [0, y + h / 2, z + d / 2] }); k.add(UP(new THREE.PlaneGeometry(w, h)), M, 0xffffff, { p: [0, y + h / 2, z - d / 2], r: [0, PI, 0] }); for (const s of [-1, 1]) k.add(SIDE(new THREE.PlaneGeometry(d, h)), M, 0xffffff, { p: [s * w / 2, y + h / 2, z], r: [0, s * PI / 2, 0] }); };
  /** Mái dốc bốn phía, góc đao cong vút */
  const roof = (w: number, d: number, y: number, z: number, h: number, over: number, ridge: number) => {
    const W = w / 2 + over, D = d / 2 + over, rx = ridge / 2;
    const slope = (s: number, front: boolean) => surface((u, v) => { const t = u * 2 - 1, up = (1 - v) ** 2.2, corner = Math.abs(t) ** 4 * 0.026 * (1 - v); const X = THREE.MathUtils.lerp(t * (front ? W : D), t * (front ? rx : 0.0), v), Z = THREE.MathUtils.lerp(front ? D : W, front ? 0 : rx, v), Yy = y + h * (v * 0.72 + v * v * 0.28) + corner - up * 0.0; return front ? [X * s, Yy, z + Z * s] : [Z * s, Yy, z - X * s]; }, 14, 8, (u, v) => [u, 1 - v]);
    for (const s of [-1, 1]) { k.add(TILE(slope(s, true)), M); k.add(TILE(slope(s, false)), M); }
    k.paper(tube([[-rx - 0.012, y + h + 0.012, z], [-rx * 0.5, y + h + 0.003, z], [rx * 0.5, y + h + 0.003, z], [rx + 0.012, y + h + 0.012, z]], 0.008, 8, 14), 0xb5331f);
    for (const s of [-1, 1]) { k.foil(tube([[s * rx, y + h + 0.006, z], [s * (rx + 0.018), y + h + 0.022, z], [s * (rx + 0.008), y + h + 0.036, z]], (t) => 0.006 * (1 - t * 0.7), 6, 8), GOLD); for (const f of [-1, 1]) { const P: V3[] = []; for (let i = 0; i <= 8; i++) { const v = i / 8; P.push([s * THREE.MathUtils.lerp(W, rx, v), y + h * (v * 0.72 + v * v * 0.28) + 0.026 * (1 - v) + 0.003, z + f * THREE.MathUtils.lerp(D, 0, v)]); } k.paper(tube(P, 0.0052, 6), 0xb5331f); k.foil(tube([P[0], [P[0][0] + s * 0.012, P[0][1] + 0.012, P[0][2] + f * 0.012], [P[0][0] + s * 0.012, P[0][1] + 0.026, P[0][2] + f * 0.012]], (t) => 0.005 * (1 - t * 0.7), 6, 6), GOLD); } }
    k.foil(ball(0.011, 12, 9), GOLD, { p: [0, y + h + 0.02, z] }); k.paper(box(w + over * 1.3, 0.006, d + over * 1.3), 0x7e1f16, { p: [0, y - 0.002, z] });
  };
  // Sân và bậc thềm
  k.paper(box(0.5, 0.012, 0.42), 0xc9b48a, { p: [0, 0.006, 0] }); k.paper(box(0.36, 0.014, 0.25), 0xb98a55, { p: [0, 0.019, -0.055] }); k.paper(box(0.14, 0.008, 0.03), 0xd8c49a, { p: [0, 0.016, 0.085] });
  wall(0.32, 0.155, 0.2, 0.026, -0.065, FRONT);
  roof(0.32, 0.2, 0.181, -0.065, 0.05, 0.05, 0.25);
  wall(0.23, 0.125, 0.14, 0.212, -0.065, UP);
  roof(0.23, 0.14, 0.337, -0.065, 0.08, 0.042, 0.13);
  // Cột hiên
  for (const x of [-0.17, -0.075, 0.075, 0.17]) { k.paper(cyl(0.0065, 0.0065, 0.155, 12), 0xa3241b, { p: [x, 0.103, 0.06] }); k.foil(cyl(0.0095, 0.0105, 0.011, 12), GOLD, { p: [x, 0.031, 0.06] }); k.foil(cyl(0.0095, 0.007, 0.009, 12), GOLD, { p: [x, 0.176, 0.06] }); }
  for (const x of [-0.12, 0.12]) { k.paper(ball(0.012, 12, 9), RED, { p: [x, 0.15, 0.068], s: [1, 1.15, 1] }); k.foil(cyl(0.006, 0.006, 0.004, 10), GOLD, { p: [x, 0.165, 0.068] }); k.paper(fringe(() => [x, 0.137, 0.068], 7, 0.018, 0.0016, 4), 0xf2c230); }
  // Lan can tầng hai
  const rail = (a: V3, b: V3, n: number, c = 0xf6ecd0) => { for (const y of [0, 0.024]) k.paper(tube([[a[0], a[1] + y, a[2]], [b[0], b[1] + y, b[2]]], 0.0024, 6), c); for (let i = 0; i <= n; i++) { const t = i / n; k.paper(cyl(0.0021, 0.0021, 0.024, 6), c, { p: [a[0] + (b[0] - a[0]) * t, a[1] + 0.012, a[2] + (b[2] - a[2]) * t] }); } };
  rail([-0.145, 0.222, 0.028], [0.145, 0.222, 0.028], 20); for (const s of [-1, 1]) rail([s * 0.145, 0.222, 0.028], [s * 0.145, 0.222, -0.06], 6);
  k.paper(box(0.3, 0.005, 0.1), 0xd8c49a, { p: [0, 0.219, -0.018] });
  // Tường rào, cổng, chậu cây
  for (const s of [-1, 1]) { rail([s * 0.24, 0.014, 0.2], [s * 0.065, 0.014, 0.2], 11, 0x2f7a46); rail([s * 0.24, 0.014, 0.2], [s * 0.24, 0.014, -0.19], 20, 0x2f7a46); k.paper(box(0.018, 0.075, 0.018), 0xa3241b, { p: [s * 0.056, 0.049, 0.2] }); k.foil(ball(0.01, 10, 8), GOLD, { p: [s * 0.056, 0.093, 0.2] }); }
  k.paper(box(0.15, 0.012, 0.024), 0xb5331f, { p: [0, 0.1, 0.2] }); k.paper(box(0.09, 0.02, 0.006), 0x1d4fa3, { p: [0, 0.084, 0.202] });
  const plant = (x: number, z: number, s: number, sd: number) => { k.paper(cyl(0.015 * s, 0.011 * s, 0.022 * s, 12), 0xb5622d, { p: [x, 0.012 + 0.011 * s, z] }); k.paper(cyl(0.002 * s, 0.003 * s, 0.05 * s, 6), 0x6b4a2a, { p: [x, 0.012 + 0.04 * s, z] }); const R = rng(sd); for (let i = 0; i < 9; i++) k.paper(ball(0.012 * s * (0.7 + R() * 0.5), 8, 6), i % 4 === 3 ? 0xf2a030 : [GREEN, 0x3c9a48, 0x2c7a3c][i % 3], { p: [x + (R() - 0.5) * 0.034 * s, 0.012 + (0.055 + R() * 0.034) * s, z + (R() - 0.5) * 0.034 * s] }); };
  plant(-0.2, 0.15, 1.25, 1); plant(0.2, 0.15, 1.25, 2); plant(-0.2, 0.04, 0.95, 3); plant(0.2, 0.04, 0.95, 4);
  // Khung tre
  for (const x of [-0.155, 0.155]) for (const z of [-0.155, 0.025]) k.bamboo(cyl(0.0035, 0.0035, 0.17, 6), { p: [x, 0.11, z] });
  for (const x of [-0.108, 0.108]) for (const z of [-0.128, -0.002]) k.bamboo(cyl(0.003, 0.003, 0.13, 6), { p: [x, 0.275, z] });
  for (const z of [-0.155, 0.025]) k.bamboo(cyl(0.003, 0.003, 0.32, 6), { p: [0, 0.185, z], r: [0, 0, PI / 2] });
  return k;
}

/* ================= XE MÁY ================= */
/** Xe số bằng bìa bồi, dáng chung, không theo hãng nào. Dài 1 theo trục Z (đầu xe hướng +Z). */
export function motorbike(o: { color: number }) {
  const k = new Kit(), c = o.color, grey = 0x9aa0a6, dark = 0x26282c;
  const wheel = (z: number) => {
    k.paper(torus(0.128, 0.026, 12, 40), dark, { p: [0, 0.154, z], r: [0, PI / 2, 0] }); k.foil(torus(0.103, 0.0075, 8, 40), SILVER, { p: [0, 0.154, z], r: [0, PI / 2, 0], s: [1, 1, 2] });
    k.foil(cyl(0.022, 0.022, 0.05, 16), SILVER, { p: [0, 0.154, z], r: [0, 0, PI / 2] }); for (let i = 0; i < 18; i++) { const a = i / 18 * PI * 2; k.foil(cyl(0.0016, 0.0016, 0.085, 4), SILVER, { p: [(i % 2 ? 1 : -1) * 0.006, 0.154 + Math.sin(a) * 0.061, z + Math.cos(a) * 0.061], r: [PI / 2 - a, 0, 0] }); }
  };
  wheel(0.345); wheel(-0.305);
  // Phuộc, chắn bùn trước
  for (const s of [-1, 1]) { k.foil(tube([[s * 0.034, 0.154, 0.345], [s * 0.034, 0.32, 0.285], [s * 0.026, 0.4, 0.255]], 0.009, 8, 10), grey); k.foil(tube([[s * 0.05, 0.15, -0.305], [s * 0.048, 0.18, -0.16], [s * 0.035, 0.2, -0.05]], 0.009, 8, 8), grey); k.foil(tube([[s * 0.052, 0.17, -0.3], [s * 0.05, 0.3, -0.25]], 0.0095, 8), RED); }
  const fender = (z: number, r: number, a0: number, a1: number, w: number, col: number) => k.paper(surface((u, v) => { const a = a0 + (a1 - a0) * v, x = (u - 0.5) * 2; return [x * w, 0.154 + Math.sin(a) * (r - x * x * 0.018), z + Math.cos(a) * (r - x * x * 0.018)]; }, 8, 16), col);
  fender(0.345, 0.17, 0.25, 2.5, 0.034, c); fender(-0.305, 0.178, 1.0, 3.0, 0.04, dark);
  // Yếm chắn gió hai cánh
  for (const s of [-1, 1]) k.paper(surface((u, v) => { const y = 0.17 + v * 0.27, z = 0.245 + Math.sin(v * PI) * 0.02 - v * 0.015 - u * 0.075; return [s * (0.03 + u * (0.095 + 0.02 * Math.sin(v * PI)) * (0.55 + 0.45 * Math.sin(v * PI * 0.9))), y, z]; }, 10, 14), c);
  for (const s of [-1, 1]) k.paper(surface((u, v) => { const y = 0.2 + v * 0.2, z = 0.2425 - u * 0.05; return [s * (0.055 + u * 0.05), y, z + 0.006]; }, 4, 6), WHITE);
  // Đầu xe: chụp đèn, đèn pha, xi nhan, đồng hồ, ghi đông, gương
  k.paper(loft([{ c: [0, 0.44, 0.31], rx: 0.03, ry: 0.028, dir: [0, 0, -1] }, { c: [0, 0.445, 0.295], rx: 0.07, ry: 0.05, dir: [0, 0, -1] }, { c: [0, 0.455, 0.25], rx: 0.088, ry: 0.06, dir: [0, 0, -1] }, { c: [0, 0.47, 0.205], rx: 0.07, ry: 0.045, dir: [0, 0, -1] }, { c: [0, 0.475, 0.185], rx: 0.03, ry: 0.02, dir: [0, 0, -1] }], 20), c);
  k.foil(disc(0.036, 24), 0xf4f7fb, { p: [0, 0.443, 0.3135], s: [1.3, 1, 1] }); k.foil(torus(0.037, 0.005, 8, 28), SILVER, { p: [0, 0.443, 0.312], s: [1.3, 1, 1] });
  k.paper(disc(0.026, 20), 0xf7f3e6, { p: [0, 0.512, 0.222], r: [-1.1, 0, 0] });
  for (const s of [-1, 1]) { k.paper(ball(0.015, 10, 8), 0xf0901e, { p: [s * 0.066, 0.432, 0.292] }); k.foil(tube([[s * 0.03, 0.485, 0.215], [s * 0.1, 0.505, 0.2], [s * 0.15, 0.5, 0.165]], 0.008, 8, 10), grey); k.paper(tube([[s * 0.118, 0.505, 0.189], [s * 0.168, 0.498, 0.155]], 0.013, 10), dark); k.foil(tube([[s * 0.1, 0.51, 0.2], [s * 0.125, 0.575, 0.205]], 0.0035, 6), grey); k.foil(ball(0.028, 14, 10), SILVER, { p: [s * 0.13, 0.592, 0.203], s: [1.15, 0.85, 0.3] }); k.foil(tube([[s * 0.12, 0.503, 0.205], [s * 0.165, 0.497, 0.19]], 0.003, 6), SILVER); }
  // Thân giữa, yên, đuôi
  const B = (z: number, y: number, rx: number, ry: number): Ring => ({ c: [0, y, z], rx, ry, dir: [0, 0, -1], e: 0.8 });
  k.paper(loft([B(0.23, 0.33, 0.028, 0.055), B(0.16, 0.265, 0.036, 0.05), B(0.06, 0.24, 0.04, 0.05), B(-0.02, 0.27, 0.05, 0.07), B(-0.12, 0.3, 0.062, 0.075), B(-0.25, 0.325, 0.066, 0.06), B(-0.36, 0.345, 0.05, 0.045), B(-0.42, 0.355, 0.02, 0.022)], 18), c);
  k.paper(loft([B(0.0, 0.352, 0.03, 0.012), B(-0.03, 0.366, 0.055, 0.024), B(-0.14, 0.373, 0.068, 0.027), B(-0.26, 0.392, 0.07, 0.029), B(-0.36, 0.405, 0.055, 0.022), B(-0.385, 0.406, 0.02, 0.01)], 18), dark);
  k.paper(box(0.07, 0.035, 0.02), RED, { p: [0, 0.35, -0.422] }); k.foil(tube([[-0.055, 0.4, -0.3], [-0.05, 0.43, -0.4], [0.05, 0.43, -0.4], [0.055, 0.4, -0.3]], 0.0065, 8, 16), SILVER);
  // Vạch trang trí
  for (const s of [-1, 1]) for (let i = 0; i < 2; i++) k.foil(tube([[s * (0.052 + i * 0.006), 0.285 + i * 0.022, -0.04], [s * 0.071, 0.315 + i * 0.02, -0.18], [s * 0.066, 0.345 + i * 0.012, -0.31]], 0.0032, 5, 12), i ? GOLD : SILVER);
  // Máy, ống xả, gác chân, chân chống
  k.foil(box(0.085, 0.075, 0.13), grey, { p: [0, 0.165, -0.0] }); for (let i = 0; i < 5; i++) k.foil(cyl(0.036, 0.036, 0.0035, 18), SILVER, { p: [0, 0.18, 0.075 + i * 0.009], r: [PI / 2, 0, 0] }); k.foil(cyl(0.034, 0.034, 0.1, 18), SILVER, { p: [0, 0.16, -0.01], r: [0, 0, PI / 2] });
  k.foil(tube([[0.03, 0.15, 0.1], [0.06, 0.1, 0.05], [0.066, 0.105, -0.1], [0.068, 0.14, -0.2]], 0.0085, 8, 14), SILVER); k.foil(loft([{ c: [0.069, 0.13, -0.17], rx: 0.016, ry: 0.016 }, { c: [0.071, 0.15, -0.24], rx: 0.024, ry: 0.024 }, { c: [0.074, 0.185, -0.4], rx: 0.022, ry: 0.022 }, { c: [0.0745, 0.188, -0.41], rx: 0.012, ry: 0.012 }], 14), SILVER);
  k.foil(cyl(0.006, 0.006, 0.2, 8), grey, { p: [0, 0.125, 0.02], r: [0, 0, PI / 2] }); for (const s of [-1, 1]) k.paper(cyl(0.012, 0.012, 0.05, 10), dark, { p: [s * 0.09, 0.125, 0.02], r: [0, 0, PI / 2] });
  for (const s of [-1, 1]) k.foil(tube([[s * 0.03, 0.13, -0.09], [s * 0.075, 0.004, -0.13]], 0.007, 8), grey); k.foil(tube([[-0.075, 0.006, -0.13], [0.075, 0.006, -0.13]], 0.007, 8), grey);
  // Biển số, nơ đỏ
  k.paper(box(0.1, 0.07, 0.004), WHITE, { p: [0, 0.27, -0.448], r: [0.25, 0, 0] }); k.paper(box(0.076, 0.01, 0.005), INK, { p: [0, 0.282, -0.4485], r: [0.25, 0, 0] }); k.paper(box(0.06, 0.013, 0.005), INK, { p: [0, 0.258, -0.4455], r: [0.25, 0, 0] });
  for (const s of [-1, 1]) k.paper(ball(0.022, 10, 8), RED, { p: [s * 0.022, 0.522, 0.262], s: [1.2, 0.8, 0.5] }); k.foil(ball(0.01, 8, 6), GOLD, { p: [0, 0.522, 0.27] }); k.paper(fringe((t) => [(t - 0.5) * 0.03, 0.515, 0.27], 6, 0.06, 0.008, 6), RED);
  k.bamboo(tube([[0, 0.42, 0.22], [0, 0.25, 0.14], [0, 0.23, 0.0], [0, 0.33, -0.3]], 0.008, 6, 14));
  return k;
}

/* ================= CÒ BAY NGỰA CHẠY ================= */
const printTex = (which: 'co' | 'ngua') => cached(`print-${which}`, () => tex(512, 720, (g, w, h) => {
  crepe(g, w, h, 0xf6e7bf, which === 'co' ? 71 : 72); trim(g, rectPath(g, 0, 0, w, h, 6), 9, [RED, 0xf6e7bf, 0x1d6b45]);
  const ink = css(0x231a16); g.lineJoin = g.lineCap = 'round';
  if (which === 'co') {
    cloud(g, w * 0.3, h * 0.2, 62, 0xffffff, 0x1d6b9a); cloud(g, w * 0.72, h * 0.34, 54, 0xffffff, 0x1d6b9a, -1); g.fillStyle = css(RED); g.beginPath(); g.arc(w * 0.76, h * 0.17, 44, 0, 7); g.fill();
    g.save(); g.translate(w * 0.5, h * 0.5); g.strokeStyle = ink; g.lineWidth = 5;
    const wing = (m: number) => { for (let i = 0; i < 9; i++) { const a = -2.5 + i * 0.17, L = 215 - i * 9; g.fillStyle = i < 3 ? '#26211f' : '#fff'; g.beginPath(); g.moveTo(m * 8, -8); g.quadraticCurveTo(m * (Math.cos(a) * -L * 0.55 + 16), Math.sin(a) * L * 0.62 - 8, m * Math.cos(a) * -L, Math.sin(a) * L * 0.9); g.quadraticCurveTo(m * (Math.cos(a) * -L * 0.6), Math.sin(a) * L * 0.4 + 6, m * 8, 12); g.fill(); g.stroke(); } };
    wing(1); wing(-1);
    g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 10, 34, 74, 0.15, 0, 7); g.fill(); g.stroke();
    g.lineWidth = 22; g.strokeStyle = ink; g.beginPath(); g.moveTo(-6, -40); g.bezierCurveTo(-40, -90, 40, -120, 4, -176); g.stroke(); g.lineWidth = 13; g.strokeStyle = '#fff'; g.beginPath(); g.moveTo(-6, -40); g.bezierCurveTo(-40, -90, 40, -120, 4, -176); g.stroke();
    g.fillStyle = '#fff'; g.strokeStyle = ink; g.lineWidth = 5; g.beginPath(); g.ellipse(0, -184, 19, 15, -0.3, 0, 7); g.fill(); g.stroke(); g.fillStyle = css(RED); g.beginPath(); g.ellipse(4, -194, 12, 7, -0.3, 0, 7); g.fill(); g.fillStyle = css(0xf2a030); g.beginPath(); g.moveTo(-14, -190); g.lineTo(-62, -176); g.lineTo(-14, -178); g.fill(); g.stroke(); g.fillStyle = ink; g.beginPath(); g.arc(-4, -186, 3.5, 0, 7); g.fill();
    for (const s of [-1, 1]) { g.lineWidth = 7; g.strokeStyle = css(0xd07a1e); g.beginPath(); g.moveTo(s * 9, 78); g.lineTo(s * 15 + 10, 165); g.stroke(); } g.fillStyle = '#26211f'; g.beginPath(); g.moveTo(-26, 66); g.lineTo(0, 122); g.lineTo(28, 62); g.fill();
    g.restore();
  } else {
    waves(g, 24, h * 0.8, w - 48, h * 0.13); cloud(g, w * 0.26, h * 0.22, 50, 0xffffff, 0x1d6b9a); cloud(g, w * 0.76, h * 0.27, 50, 0xffffff, 0x1d6b9a, -1);
    g.save(); g.translate(w * 0.5, h * 0.55); g.scale(1.28, 1.28); g.strokeStyle = ink; g.lineWidth = 4.5; const c = css(0xc4452c);
    const L = (p: number[][], wd: number) => { for (const [col, d] of [[ink, 7], [c, 0]] as const) { g.strokeStyle = col; g.lineWidth = wd + d; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); } };
    L([[-62, 12], [-104, 34], [-140, 22]], 15); L([[70, 14], [112, 42], [98, 76]], 15);
    g.fillStyle = css(0x2a2320); g.beginPath(); g.moveTo(88, -26); g.bezierCurveTo(140, -52, 152, -8, 168, 22); g.bezierCurveTo(140, 18, 118, 8, 86, -2); g.fill();
    g.fillStyle = c; g.strokeStyle = ink; g.lineWidth = 4.5; g.beginPath(); g.moveTo(-70, 10); g.bezierCurveTo(-84, -20, -96, -62, -106, -84); g.bezierCurveTo(-120, -80, -138, -62, -152, -54); g.bezierCurveTo(-160, -62, -156, -76, -146, -84); g.bezierCurveTo(-132, -104, -116, -120, -96, -122); g.lineTo(-90, -138); g.lineTo(-82, -118); g.bezierCurveTo(-58, -98, -52, -62, -30, -42); g.bezierCurveTo(10, -34, 60, -48, 88, -26); g.bezierCurveTo(108, -4, 98, 24, 70, 28); g.bezierCurveTo(30, 34, -20, 42, -50, 34); g.closePath(); g.fill(); g.stroke();
    L([[-50, 24], [-76, 60], [-116, 66]], 15); L([[82, 14], [70, 58], [108, 88]], 15);
    g.fillStyle = css(0x2a2320); for (const [x, y] of [[-146, 22], [98, 82], [-122, 66], [112, 92]]) { g.beginPath(); g.ellipse(x, y, 12, 8, 0.3, 0, 7); g.fill(); } g.beginPath(); g.moveTo(-88, -124); for (let i = 0; i < 7; i++) { g.lineTo(-64 + i * 6, -124 + i * 15); g.lineTo(-74 + i * 7.5, -112 + i * 13); } g.lineTo(-40, -50); g.lineTo(-88, -112); g.fill();
    g.fillStyle = css(0xf2c230); g.beginPath(); g.moveTo(-20, -42); g.lineTo(44, -42); g.lineTo(54, 22); g.lineTo(-26, 26); g.fill(); g.lineWidth = 4; g.strokeStyle = ink; g.stroke(); tho(g, 14, -8, 21, RED); g.fillStyle = css(0x1d6b45); g.beginPath(); g.ellipse(12, -46, 32, 11, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(-118, -96, 6, 0, 7); g.fill(); g.fillStyle = ink; g.beginPath(); g.arc(-119, -96, 3, 0, 7); g.fill(); g.strokeStyle = css(0xf2c230); g.lineWidth = 4; g.beginPath(); g.moveTo(-142, -72); g.lineTo(-96, -92); g.moveTo(-140, -64); g.quadraticCurveTo(-90, -30, -22, -40); g.stroke();
    g.restore();
  }
  g.fillStyle = css(RED); g.fillRect(w * 0.27, h * 0.03, w * 0.46, 54); g.fillStyle = css(0xffe9a8); g.textAlign = 'center'; g.font = `800 38px ${FONT}`; g.fillText(which === 'co' ? 'CÒ BAY' : 'NGỰA CHẠY', w / 2, h * 0.03 + 41);
}));
/** Hai tờ tranh in, dựng trên chân bìa. */
export function cranePrint() {
  const k = new Kit(), w = 0.2, h = 0.281;
  (['co', 'ngua'] as const).forEach((n, i) => {
    const s = i ? 1 : -1; k.push({ p: [s * 0.112, 0, 0], r: [-0.16, -s * 0.14, 0], order: 'YXZ' });
    k.add(surface((u, v) => [(u - 0.5) * w, v * h, Math.sin(u * PI) * 0.008 + Math.sin(v * 6) * 0.0015], 10, 10), print(printTex(n), { rough: 0.9 })); k.paper(surface((u, v) => [(0.5 - u) * w, v * h, Math.sin(u * PI) * 0.008 - 0.0045], 8, 6), 0xe9d6a4);
    k.paper(make([-0.02, 0, -0.006, 0.02, 0, -0.006, 0, h * 0.7, -0.004, 0, 0, -0.075], [0, 0, 1, 0, 0.5, 1, 0.5, 0], [0, 2, 3, 1, 3, 2]), 0xcdb47c); k.pop();
  });
  return k;
}

/* ================= SỚ GHI TÊN, MÍA, GẠO MUỐI ================= */
/** Tờ ghi tên người nhận, gấp ba, đứng nghiêng. */
export function nameSheet(name: string) {
  const k = new Kit(), w = 0.16, h = 0.24;
  const t = tex(512, 768, (g, W, H) => {
    crepe(g, W, H, 0xf4c84a, 81); trim(g, rectPath(g, 0, 0, W, H, 4), 9, [RED, 0xf4c84a, RED]); dragon(g, W * 0.2, 36, W * 0.6, 150, { body: 0xc8161d, belly: 0xf9e08a, fin: 0x8d1010 });
    g.fillStyle = css(0x7c0f0f); g.textAlign = 'center'; g.font = `700 44px ${FONT}`; g.fillText('KÍNH GỬI', W / 2, 262);
    const words = name.trim().split(/\s+/), lines: string[] = []; let size = 74;
    for (; size > 30; size -= 4) { g.font = `800 ${size}px ${FONT}`; lines.length = 0; let cur = ''; for (const q of words) { const n = cur ? `${cur} ${q}` : q; if (g.measureText(n).width > W * 0.8 && cur) { lines.push(cur); cur = q; } else cur = n; } lines.push(cur); if (lines.length * size * 1.15 < 300 && lines.every((l) => g.measureText(l).width <= W * 0.84)) break; }
    g.fillStyle = css(0x3a0a0a); lines.forEach((l, i) => g.fillText(l, W / 2, 440 + (i - (lines.length - 1) / 2) * size * 1.15 + size * 0.3)); waves(g, 40, H - 128, W - 80, 88, [RED, 0xf4c84a]);
  });
  k.add(surface((u, v) => [(u - 0.5) * w, v * h, Math.abs(((v * 3) % 2) - 1) * 0.012 - v * 0.04], 6, 18), print(t, { rough: 0.9 })); k.paper(make([-0.02, 0, -0.004, 0.02, 0, -0.004, 0, h * 0.62, -0.034, 0, 0, -0.09], [0, 0, 1, 0, 0.5, 1, 0.5, 0], [0, 2, 3, 1, 3, 2]), 0xc79a2c);
  return k;
}
/** Hai cây mía làm gậy và đòn gánh, đặt nằm. */
export function sugarcane() {
  const k = new Kit(), L = 1.5, R = rng(12); k.push({ r: [0, PI / 2, 0] });
  for (const s of [-1, 1]) {
    const y = 0.017, x0 = s * 0.03; const rings: Ring[] = []; const n = 13; for (let i = 0; i <= n; i++) { const z = -L / 2 + L * 0.8 * (i / n), r = 0.016 - i * 0.0003; for (const [d, q] of [[-0.006, 1], [0, 1.16], [0.006, 1]]) rings.push({ c: [x0 + Math.sin(i * 0.5) * 0.004, y, z + d], rx: r * q, ry: r * q, dir: [0, 0, 1] }); }
    k.paper(loft(rings, 12), s < 0 ? 0x6d3a5e : 0x5e3350); for (let i = 1; i < n; i++) k.paper(torus(0.0165, 0.0018, 5, 16), 0xd9cba0, { p: [x0 + Math.sin(i * 0.5) * 0.004, y, -L / 2 + L * 0.8 * (i / n) + 0.008] });
    for (let i = 0; i < 11; i++) { const a = (R() - 0.5) * 1.1, l = 0.26 + R() * 0.16, z0 = L * 0.26 + R() * 0.05, up = 0.05 + R() * 0.09; k.paper(surface((u, v) => { const w = 0.013 * Math.sin(Math.min(1, v * 1.2 + 0.15) * PI * 0.86); return [x0 + Math.sin(a) * l * v + (u - 0.5) * w * 2, y + Math.sin(v * PI * 0.9) * up + 0.002, z0 + Math.cos(a) * l * v]; }, 2, 10), [0x5c9a3c, 0x76b04a, 0x4a8232][i % 3]); }
  }
  k.pop(); return k;
}
/** Đĩa gạo, đĩa muối và chén rượu: không đốt, dùng để vãi hoặc vẩy khi xong lễ. */
export function riceSalt() {
  const k = new Kit(), R = rng(21);
  const bowl = (x: number, z: number, r: number, h: number, fill: number) => { k.paper(surface((u, v) => { const a = u * PI * 2, q = 0.45 + 0.55 * v ** 0.6; return [x + Math.sin(a) * r * q, 0.006 + v * h, z + Math.cos(a) * r * q]; }, 30, 8), 0xf4f3ee); k.paper(torus(r, 0.0022, 6, 34), 0x2a55a0, { p: [x, 0.006 + h, z], r: [PI / 2, 0, 0] }); k.paper(torus(r * 0.82, 0.0014, 5, 30), 0x2a55a0, { p: [x, 0.006 + h * 0.5, z], r: [PI / 2, 0, 0] }); k.paper(cyl(r * 0.44, r * 0.48, 0.008, 24), 0xf4f3ee, { p: [x, 0.004, z] }); k.paper(new THREE.SphereGeometry(1, 24, 8, 0, PI * 2, 0, PI / 2), fill, { p: [x, 0.004 + h * 0.82, z], s: [r * 0.93, h * 0.55, r * 0.93] }); };
  bowl(-0.075, 0, 0.055, 0.036, 0xf6efdc); bowl(0.055, 0.02, 0.045, 0.026, 0xffffff);
  for (let i = 0; i < 60; i++) { const a = R() * 6.3, q = Math.sqrt(R()) * 0.045; k.paper(ball(0.0024, 5, 4), 0xfffaf0, { p: [-0.075 + Math.sin(a) * q, 0.034 + 0.02 * Math.sqrt(1 - (q / 0.05) ** 2), Math.cos(a) * q], s: [1, 1, 2], r: [0, R() * 3, 0] }); }
  return k;
}

export const SHEET = {
  carp: () => carp({ color: 0xe5542c }).build({ d: 0.32 }), notes: () => paperStack({ kind: 'note', w: 0.16, d: 0.075, h: 0.016, n: 3, side: 2 }).build(), gold: () => paperStack({ kind: 'gold', w: 0.2, d: 0.14, h: 0.022, n: 3 }).build(),
  tray: () => ingotTray().build(), bundle: () => goldBundle({ red: false }).build(), bundleR: () => goldBundle({ red: true }).build(), house: () => house().build(), bike: () => motorbike({ color: 0xb3191e }).build({ d: 0.8 }),
  crane: () => cranePrint().build(), name: () => nameSheet('Cụ Nguyễn Văn An').build(), cane: () => sugarcane().build(), rice: () => riceSalt().build(),
};
