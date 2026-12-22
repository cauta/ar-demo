/** Ngựa giấy: khung nan tre dán giấy, áo phủ in rồng mây, yên cương, tua rua, cờ lệnh và kiếm. */
import * as THREE from 'three';
import { Kit, PI, type V3, type Ring, ball, box, card, cyl, disc, fringe, loft, make, print, rng, surface, torus, tube, GOLD, SILVER, RED, INK } from './geo.ts';
import { cached, cell, cloud, crepe, css, dragon, flower, leaf, rosette, shade, tex, trim, rectPath } from './paint.ts';

export interface HorseOpt { color: number; accent: number; big?: boolean; load?: boolean }
const Q = 512; // ô hoạ tiết

function atlas(o: HorseOpt) {
  return cached(`horse${o.color}-${o.accent}-${!!o.big}`, () => tex(Q * 2, Q * 2, (g) => {
    const c = o.color, a = o.accent, dark = 0x23263a;
    // Da ngựa (trên trái)
    cell(g, 0, 0, Q, Q, (g, w, h) => {
      crepe(g, w, h, c, 11);
      for (const [x, y, s, f] of [[0.16, 0.25, 30, 1], [0.55, 0.3, 28, -1], [0.24, 0.72, 28, -1], [0.6, 0.75, 30, 1]]) cloud(g, x * w, y * h, s, shade(c, 0.35), a, f);
      // Dải phủ ngoài chân: nền hoa, viền kim tuyến
      g.save(); g.translate(w * 0.76, 0); const q = w * 0.24; g.fillStyle = css(shade(c, 0.15)); g.fillRect(0, 0, q, h);
      for (let i = 0; i < 5; i++) { flower(g, q / 2, h * (0.13 + i * 0.185), 24, i % 2 ? 0x2a6fc9 : a, 8, 0xffffff); leaf(g, q / 2 + 10, h * (0.22 + i * 0.185), 26, 0.6); leaf(g, q / 2 - 10, h * (0.22 + i * 0.185), 26, 2.5); }
      trim(g, rectPath(g, 0, 0, q, h, 10), 8); g.restore();
    });
    // Đầu ngựa (trên phải): trục đứng chạy từ gáy (dưới) tới mõm (trên), hai mắt ở 1/4 và 3/4
    cell(g, Q, 0, Q, Q, (g, w, h) => {
      crepe(g, w, h, c, 12);
      const my = h * 0.33;
      g.fillStyle = css(dark); g.beginPath(); g.moveTo(0, 0); g.lineTo(w, 0); g.lineTo(w, my);
      for (let i = 16; i >= 0; i--) g.lineTo((i / 16) * w, my + (i % 2 ? 10 : -6)); g.fill();
      g.strokeStyle = css(a); g.lineWidth = 9; g.beginPath(); for (let i = 0; i <= 16; i++) g.lineTo((i / 16) * w, my + 4 + (i % 2 ? 10 : -6)); g.stroke();
      // Miệng và răng chạy vòng dưới mõm
      for (const s of [-1, 1]) {
        g.save(); g.translate(s < 0 ? 0 : w, 0); g.scale(-s, 1);
        g.fillStyle = css(RED); g.beginPath(); g.moveTo(0, 40); g.lineTo(w * 0.17, 46); g.quadraticCurveTo(w * 0.2, 120, w * 0.12, 128); g.lineTo(0, 128); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, 54); g.lineTo(w * 0.155, 58); g.quadraticCurveTo(w * 0.18, 112, w * 0.11, 116); g.lineTo(0, 116); g.fill();
        g.strokeStyle = 'rgba(60,20,20,.8)'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 86); g.lineTo(w * 0.165, 88); g.stroke(); for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(w * 0.026 * (i + 0.6), 56); g.lineTo(w * 0.026 * (i + 0.6), 115); g.stroke(); }
        g.restore();
        const nx = w * (0.5 + s * 0.12); g.fillStyle = '#0d0e16'; g.beginPath(); g.ellipse(nx, 62, 17, 24, s * 0.4, 0, 7); g.fill(); g.strokeStyle = css(a); g.lineWidth = 5; g.stroke();
      }
      for (const x of [0.29, 0.71]) {
        const s = x < 0.5 ? 1 : -1; g.save(); g.translate(x * w, h * 0.61); g.scale(1, 1.05);
        // Mắt hình lá, đuôi kéo về phía gáy
        g.fillStyle = css(0x3a2a7a); g.beginPath(); g.moveTo(-6 * s, 96); g.quadraticCurveTo(-52, 30, -40, -10); g.quadraticCurveTo(0, -58, 40, -10); g.quadraticCurveTo(52, 30, -6 * s, 96); g.fill();
        g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 4, 29, 33, 0, 0, 7); g.fill(); g.strokeStyle = css(RED); g.lineWidth = 6; g.stroke();
        g.fillStyle = '#111'; g.beginPath(); g.arc(0, 4, 17, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(6, -4, 6, 0, 7); g.fill();
        g.restore();
      }
      cloud(g, w * 0.5, h * 0.5, 34, shade(c, 0.4), a); cloud(g, w * 0.5, h * 0.8, 30, shade(c, 0.4), a, -1);
    });
    // Áo phủ lưng (dưới trái): trục ngang vắt từ sườn trái qua lưng sang sườn phải
    cell(g, 0, Q, Q, Q, (g, w, h) => {
      crepe(g, w, h, shade(c, 0.12), 13);
      for (const s of [0, 1]) {
        g.save(); if (s) { g.translate(w, 0); g.scale(-1, 1); }
        // xoay để hoạ tiết đứng khi áo rủ xuống sườn
        g.save(); g.translate(w * 0.4, 0); g.rotate(PI / 2); dragon(g, h * 0.12, 0, h * 0.76, w * 0.31, { body: c === 0x1f8a3f ? 0xf2c230 : 0x2f9e4f, belly: 0xffe08a, fin: c === 0xc8161d ? 0xf2c230 : 0xd3202a }); g.restore();
        g.fillStyle = css(0x2a6fc9); for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(w * 0.055, h * (0.1 + i * 0.1), 11, 0, 7); g.fill(); }
        g.restore();
      }
      rosette(g, w * 0.5, h * 0.25, 34); rosette(g, w * 0.5, h * 0.75, 34);
      trim(g, rectPath(g, 0, 0, w, h, 36), 9);
    });
    // Yếm trước ngực (dưới phải)
    cell(g, Q, Q, Q, Q, (g, w, h) => {
      crepe(g, w, h, shade(c, 0.12), 14);
      dragon(g, w * 0.2, h * 0.2, w * 0.6, h * 0.66, { body: c === 0x1f8a3f ? 0xf2c230 : 0x2f9e4f, belly: 0xffe08a, fin: c === 0xc8161d ? 0xf2c230 : 0xd3202a });
      for (const x of [0.12, 0.88]) for (let i = 0; i < 6; i++) { g.fillStyle = css(0x2a6fc9); g.beginPath(); g.arc(x * w, h * (0.25 + i * 0.11), 13, 0, 7); g.fill(); }
      g.fillStyle = css(0x1b2f7a); g.fillRect(0, 0, w, h * 0.13); g.fillStyle = css(a); for (let i = 0; i < 12; i++) { g.beginPath(); g.arc((i + 0.5) / 12 * w, h * 0.13, w / 26, 0, PI); g.fill(); }
      g.strokeStyle = '#fff'; g.lineWidth = 4; for (let i = 0; i < 12; i++) { g.beginPath(); g.arc((i + 0.5) / 12 * w, h * 0.13, w / 26, 0, PI); g.stroke(); }
      trim(g, (i) => { g.beginPath(); g.moveTo(i, -20); g.lineTo(i, h - 60); g.quadraticCurveTo(i, h - i, 60, h - i); g.lineTo(w - 60, h - i); g.quadraticCurveTo(w - i, h - i, w - i, h - 60); g.lineTo(w - i, -20); }, 9);
    });
  }));
}
/** Dồn uv của một mảnh vào một ô của tấm chung. */
function toCell(g: THREE.BufferGeometry, cx: number, cy: number, sub: [number, number, number, number] = [0, 0, 1, 1]) {
  const u = g.attributes.uv, e = 0.004;
  for (let i = 0; i < u.count; i++) {
    const x = sub[0] + (sub[2] - sub[0]) * THREE.MathUtils.clamp(u.getX(i), 0, 1), y = sub[1] + (sub[3] - sub[1]) * THREE.MathUtils.clamp(u.getY(i), 0, 1);
    u.setXY(i, cx / 2 + e + x * (0.5 - 2 * e), (1 - cy) / 2 + e + y * (0.5 - 2 * e));
  }
  return g;
}

/** Cờ lệnh đuôi nheo, viền răng cưa */
export function flag(k: Kit, color: number, accent: number, h = 0.34) {
  k.bamboo(cyl(0.004, 0.005, h, 6), { p: [0, h / 2, 0] });
  const L = h * 0.62, H = h * 0.46, y0 = h * 0.5, z = (x: number) => Math.sin(x / L * 5) * h * 0.035;
  const tri = (u0: number, u1: number, m: number, dz: number) => surface((u, v) => { const x = L * (u0 + (u1 - u0) * u); return [x, y0 + H / 2 + (v - 0.5) * H * (1 - x / L) * m, z(x) + dz]; }, 14, 4);
  k.paper(tri(0, 0.995, 1, 0), accent);
  for (const d of [0.0022, -0.0022]) k.paper(tri(0, 0.8, 0.66, d), color);
  for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const f = (q: number): V3 => { const x = L * q; return [x, y0 + H / 2 + s * 0.5 * H * (1 - q), z(x)]; }, a = f(i / 9), b = f((i + 1) / 9), m = f((i + 0.5) / 9); k.paper(make([...a, ...b, m[0] + H * 0.03, m[1] + s * H * 0.075, m[2]], [0, 0, 1, 0, 0.5, 1], [0, 1, 2]), i % 2 ? color : accent); }
  for (const d of [0.0045, -0.0045]) k.foil(disc(H * 0.1, 18), GOLD, { p: [L * 0.2, y0 + H * 0.5, z(L * 0.2) + d] });
  k.foil(cyl(0, h * 0.02, h * 0.09, 8), GOLD, { p: [0, h * 1.04, 0] });
  k.paper(fringe(() => [0, h * 0.99, 0], 8, h * 0.1, 0.004, 3), RED);
}

/** Kiếm giấy trong bao */
export function sword(k: Kit, L = 0.3) {
  const s = L;
  k.foil(loft([{ c: [0, 0, 0], rx: s * 0.012, ry: s * 0.03 }, { c: [0, 0, s * 0.68], rx: s * 0.012, ry: s * 0.026 }, { c: [0, 0, s * 0.72], rx: s * 0.003, ry: s * 0.006 }], 8), SILVER);
  k.foil(box(s * 0.05, s * 0.15, s * 0.025), GOLD, { p: [0, 0, 0] });
  k.paper(cyl(s * 0.016, s * 0.018, s * 0.2, 8), RED, { p: [0, 0, -s * 0.11], r: [PI / 2, 0, 0] });
  k.foil(ball(s * 0.028, 10, 8), GOLD, { p: [0, 0, -s * 0.22] });
  k.paper(fringe(() => [0, 0, -s * 0.22], 9, s * 0.16, 0.004, 5), RED);
}

export function horse(o: HorseOpt) {
  const k = new Kit(), M = print(atlas(o), { rough: 0.78 }), c = o.color, R = rng(5);
  const skin = (g: THREE.BufferGeometry, xfm?: Parameters<Kit['add']>[3]) => k.add(toCell(g, 0, 0, [0, 0, 0.74, 1]), M, 0xffffff, xfm);

  /* Thân: các vòng nan từ mông tới ức */
  skin(loft([
    { c: [0, 0.515, -0.335], rx: 0.035, ry: 0.045 }, { c: [0, 0.52, -0.315], rx: 0.085, ry: 0.088 }, { c: [0, 0.515, -0.26], rx: 0.112, ry: 0.112 }, { c: [0, 0.5, -0.17], rx: 0.116, ry: 0.114 },
    { c: [0, 0.49, -0.05], rx: 0.106, ry: 0.108 }, { c: [0, 0.495, 0.07], rx: 0.108, ry: 0.112 }, { c: [0, 0.505, 0.155], rx: 0.106, ry: 0.115 }, { c: [0, 0.51, 0.215], rx: 0.078, ry: 0.09 }, { c: [0, 0.51, 0.235], rx: 0.03, ry: 0.035 }], 20));
  /* Cổ */
  const neck: Ring[] = [
    { c: [0, 0.5, 0.1], rx: 0.095, ry: 0.125, dir: [0, 0.75, 0.66] }, { c: [0, 0.585, 0.155], rx: 0.085, ry: 0.118, dir: [0, 0.85, 0.52] }, { c: [0, 0.68, 0.2], rx: 0.07, ry: 0.098, dir: [0, 0.92, 0.38] },
    { c: [0, 0.77, 0.232], rx: 0.058, ry: 0.082, dir: [0, 0.95, 0.3] }, { c: [0, 0.845, 0.25], rx: 0.05, ry: 0.07, dir: [0, 0.97, 0.22] }, { c: [0, 0.885, 0.256], rx: 0.03, ry: 0.045, dir: [0, 1, 0.1] }];
  neck.forEach((r) => (r.up = [0, 0.3, -1]));
  skin(loft(neck, 18, [false, true]));
  /* Đầu */
  const H = (t: number, rx: number, ry: number, dy = 0): Ring => ({ c: [0, 0.872 - t * 0.2 + dy, 0.215 + t * 0.27], rx, ry, dir: [0, -0.6, 0.8] });
  const head = loft([H(0, 0.028, 0.035), H(0.06, 0.052, 0.062), H(0.2, 0.063, 0.078), H(0.36, 0.06, 0.074), H(0.52, 0.049, 0.058), H(0.68, 0.041, 0.047), H(0.82, 0.041, 0.046), H(0.94, 0.036, 0.04), H(1, 0.018, 0.02)], 22);
  k.add(toCell(head, 1, 0), M);
  /* Tai */
  for (const s of [-1, 1]) {
    const e = new THREE.Shape(); e.moveTo(-0.022, 0); e.quadraticCurveTo(-0.032, 0.05, 0, 0.115); e.quadraticCurveTo(0.032, 0.05, 0.022, 0);
    const inn = new THREE.Shape(); inn.moveTo(-0.012, 0.01); inn.quadraticCurveTo(-0.018, 0.05, 0, 0.09); inn.quadraticCurveTo(0.018, 0.05, 0.012, 0.01);
    skin(card(e, { bend: 0.03 }), { p: [s * 0.034, 0.895, 0.245], r: [-0.1, s * 0.35, -s * 0.22] });
    k.paper(card(inn, { bend: 0.03 }), o.accent, { p: [s * 0.0345, 0.895, 0.2475], r: [-0.1, s * 0.35, -s * 0.22] });
  }
  /* Chân: ống thẳng như thân tre bọc giấy, móng sẫm */
  const legs: V3[] = [[-0.068, 0, 0.135], [0.068, 0, 0.15], [-0.07, 0, -0.235], [0.07, 0, -0.25]];
  legs.forEach(([x, , z], i) => {
    const hind = i > 1, dz = hind ? -0.012 : 0.01;
    skin(loft([{ c: [x, 0.075, z + dz], rx: 0.034, ry: 0.034, dir: [0, 1, 0] }, { c: [x, 0.2, z], rx: 0.032, ry: 0.032, dir: [0, 1, 0] }, { c: [x, 0.33, z + (hind ? 0.012 : 0)], rx: 0.043, ry: hind ? 0.055 : 0.046, dir: [0, 1, 0] }, { c: [x * 0.85, 0.47, z + (hind ? 0.02 : 0)], rx: 0.045, ry: hind ? 0.075 : 0.055, dir: [0, 1, 0] }], 14, [false, false]));
    k.paper(loft([{ c: [x, 0, z + dz + 0.004], rx: 0.041, ry: 0.043, dir: [0, 1, 0] }, { c: [x, 0.05, z + dz], rx: 0.0365, ry: 0.037, dir: [0, 1, 0] }, { c: [x, 0.08, z + dz], rx: 0.035, ry: 0.035, dir: [0, 1, 0] }], 14), 0x23263a);
    k.foil(torus(0.035, 0.0035, 6, 20), GOLD, { p: [x, 0.081, z + dz], r: [PI / 2, 0, 0] });
    // Lá phủ ngoài chân, viền kim tuyến
    const s = Math.sign(x), leaf = surface((u, v) => { const a = (u - 0.5) * 1.5, r = 0.052 + (1 - v) * 0.008; return [x + s * Math.cos(a) * r, 0.36 - v * (hind ? 0.2 : 0.22), z + Math.sin(a) * r * s * -1]; }, 6, 6);
    k.add(toCell(leaf, 0, 0, [0.765, 0, 0.995, 1]), M);
  });

  /* Áo phủ hai mảnh: vắt qua vai và qua mông */
  const drape = (z0: number, z1: number, yb: number, bump: number) => surface((u, v) => {
    const z = z0 + (z1 - z0) * v, t = u * 2 - 1, s = Math.sign(t), q = Math.abs(t), top = 0.612 + bump, W = 0.128;
    const edge = Math.sin(v * PI) ** 0.35, low = yb + (1 - edge) * 0.05;
    if (q < 0.45) { const a = q / 0.45 * PI / 2; return [s * Math.sin(a) * W, 0.5 + Math.cos(a) * (top - 0.5), z]; }
    const d = (q - 0.45) / 0.55; return [s * (W + 0.018 * d + Math.sin(v * PI * 3) * 0.004 * d), 0.5 - d * (0.5 - low), z];
  }, 34, 12);
  k.add(toCell(drape(-0.33, -0.12, 0.3, 0.022), 0, 1), M);
  k.add(toCell(drape(-0.095, 0.115, 0.31, 0.016), 0, 1), M);
  /* Yếm ngực ôm vòng quanh ức */
  const bib = surface((u, v) => { const a = (u - 0.5) * 3.7, e = 1 - Math.abs(u - 0.5) * 2, yb = 0.27 + (1 - e ** 0.4) * 0.1, y = 0.605 - v * (0.605 - yb) + (1 - v) * (1 - Math.cos(a)) * -0.01, r = 0.104 + v * 0.05 + Math.sin(v * PI) * 0.012; return [Math.sin(a) * r * 1.02, y, 0.118 + Math.cos(a) * (r + 0.05 - v * 0.03)]; }, 30, 10, (u, v) => [u, 1 - v]);
  k.add(toCell(bib, 1, 1), M);

  /* Tua rua dưới áo */
  const tuaCol = o.big ? o.accent : 0xf0a81c;
  const hang = (p: V3, n: number, w: number, l: number, sd: number) => { k.paper(fringe((t) => [p[0], p[1], p[2] + (t - 0.5) * w], n, l, 0.007, sd, { sway: 0.2 }), tuaCol); };
  for (const s of [-1, 1]) {
    if (o.big) { k.paper(fringe((t) => [s * 0.147, 0.305, -0.32 + t * 0.19], 26, 0.12, 0.009, 9 + s), tuaCol); k.paper(fringe((t) => [s * 0.147, 0.315, -0.085 + t * 0.19], 26, 0.12, 0.009, 19 + s), tuaCol); }
    else { hang([s * 0.146, 0.32, -0.3], 8, 0.018, 0.085, 2 + s); hang([s * 0.147, 0.305, -0.15], 8, 0.018, 0.085, 5 + s); hang([s * 0.147, 0.32, -0.07], 8, 0.018, 0.085, 8 + s); hang([s * 0.147, 0.315, 0.09], 8, 0.018, 0.085, 12 + s); }
  }
  k.paper(fringe((t) => { const a = (t - 0.5) * (o.big ? 2.6 : 0.5); return [Math.sin(a) * 0.158, 0.275, 0.118 + Math.cos(a) * 0.178]; }, o.big ? 44 : 10, o.big ? 0.13 : 0.09, 0.008, 31), tuaCol);

  /* Yên */
  const seat = surface((u, v) => { const a = (u - 0.5) * 2.5, z = -0.115 + v * 0.17, rise = 0.045 * (Math.abs(v - 0.46) * 2) ** 2.2; return [Math.sin(a) * 0.098, 0.548 + Math.cos(a) * 0.1 + rise * Math.cos(a), z]; }, 14, 10);
  k.paper(seat, RED);
  for (const [z, rx] of [[0.058, -0.25], [-0.118, 0.25]]) {
    const s = new THREE.Shape(); s.moveTo(-0.078, 0); s.quadraticCurveTo(-0.085, 0.075, 0, 0.098); s.quadraticCurveTo(0.085, 0.075, 0.078, 0); s.quadraticCurveTo(0.05, 0.042, 0, 0.046); s.quadraticCurveTo(-0.05, 0.042, -0.078, 0);
    k.foil(card(s, { depth: 0.012 }), GOLD, { p: [0, 0.6, z - 0.006], r: [rx, 0, 0] });
    k.foil(ball(0.011, 10, 8), RED, { p: [0, 0.672, z + (rx < 0 ? -0.012 : 0.016)] });
  }
  for (const s of [-1, 1]) { k.paper(tube([[s * 0.105, 0.56, -0.03], [s * 0.15, 0.44, -0.03], [s * 0.153, 0.375, -0.03]], 0.004, 6, 10), INK); k.foil(torus(0.02, 0.004, 6, 18), GOLD, { p: [s * 0.156, 0.352, -0.03], r: [0, PI / 2, 0] }); }

  /* Dây cương */
  const hp = (t: number, a: number, r: number, ry: number): V3 => { const y = 0.872 - t * 0.2, z = 0.215 + t * 0.27; return [Math.cos(a) * r, y + Math.sin(a) * ry * 0.8, z + Math.sin(a) * ry * 0.6]; };
  const ring = (t: number, r: number, ry: number, col: number) => { const pts: V3[] = []; for (let i = 0; i <= 26; i++) pts.push(hp(t, i / 26 * PI * 2, r, ry)); k.foil(tube(pts, 0.0052, 6), col); };
  ring(0.66, 0.0455, 0.052, GOLD); ring(0.2, 0.0665, 0.082, GOLD);
  for (const s of [-1, 1]) {
    k.paper(tube([hp(0.66, s > 0 ? 0 : PI, 0.047, 0), hp(0.42, s > 0 ? 0 : PI, 0.06, 0), hp(0.2, s > 0 ? 0 : PI, 0.069, 0)], 0.0055, 6, 10), RED);
    k.paper(tube([hp(0.66, s > 0 ? 0 : PI, 0.048, 0), [s * 0.088, 0.69, 0.27], [s * 0.09, 0.64, 0.13], [s * 0.03, 0.665, 0.055]], 0.005, 6, 22), RED);
    // Mặt nguyệt ở thái dương và ngù tua bạc
    const p = hp(0.18, s > 0 ? 0 : PI, 0.07, 0), z: V3 = [p[0], p[1], p[2]];
    k.paper(disc(0.036, 20), 0x1b2f7a, { p: z, r: [0, s * PI / 2, 0] });
    ([[0.03, 0xffffff], [0.025, 0xf2c230], [0.017, RED], [0.009, 0x2f9e4f]] as const).forEach(([r, col], i) => k.paper(disc(r, 20), col, { p: [z[0] + s * 0.001 * (i + 1), z[1], z[2]], r: [0, s * PI / 2, 0] }));
    k.foil(fringe((t) => [z[0] + s * 0.004, z[1] - 0.03, z[2] + (t - 0.5) * 0.03], 10, 0.09, 0.006, 44 + s), SILVER);
  }
  // Hoa trán
  k.paper(ball(0.02, 12, 9), RED, { p: [0, 0.915, 0.3] }); k.foil(torus(0.022, 0.004, 6, 18), GOLD, { p: [0, 0.912, 0.3], r: [0.6, 0, 0] });

  /* Bờm và đuôi */
  const nc = (t: number): V3 => { const q = t * (neck.length - 1.2), i = Math.floor(q), f = q - i, a = neck[i], b = neck[Math.min(i + 1, neck.length - 1)]; const m = (j: 0 | 1 | 2) => a.c[j] + (b.c[j] - a.c[j]) * f, ry = a.ry + (b.ry - a.ry) * f, d = a.dir!; const l = Math.hypot(d[1], d[2]); return [0, m(1) + (d[2] / l) * ry * 0.97, m(2) - (d[1] / l) * ry * 0.97]; };
  for (const s of [-1, 1]) k.paper(fringe((t) => { const p = nc(0.12 + t * 0.88); return [s * 0.006, p[1] + 0.012, p[2]]; }, 64, 0.095, 0.014, 60 + s, { out: [s * 0.55, 0, -0.35], sway: 0.25 }), s < 0 ? shade(c, 0.15) : shade(c, -0.12));
  k.foil(fringe((t) => { const p = nc(0.2 + t * 0.8); return [0, p[1] + 0.018, p[2] - 0.003]; }, 26, 0.08, 0.006, 66, { out: [0.3, 0, -0.5], sway: 0.6 }), SILVER);
  k.paper(fringe((t) => [(t - 0.5) * 0.03, 0.925, 0.262], 12, 0.085, 0.01, 71, { out: [0, 0, 0.75], sway: 0.35 }), shade(c, 0.1));
  k.foil(torus(0.022, 0.006, 6, 16), GOLD, { p: [0, 0.545, -0.335], r: [0.5, 0, 0] });
  k.paper(fringe((t) => [Math.sin(t * 40) * 0.016, 0.545 + Math.cos(t * 40) * 0.014, -0.337], 46, (t) => 0.32 + 0.05 * Math.sin(t * 9), 0.01, 81, { out: [0, 0, -0.32], sway: 0.16, seg: 6 }), shade(c, -0.1));
  k.foil(fringe((t) => [Math.sin(t * 40) * 0.013, 0.55, -0.34], 14, 0.3, 0.007, 83, { out: [0, 0, -0.34], sway: 0.2, seg: 6 }), SILVER);

  /* Khung nan tre bên trong, lộ ra khi giấy cháy */
  for (const [x, , z] of legs) k.bamboo(cyl(0.007, 0.008, 0.5, 6), { p: [x * 0.93, 0.25, z] });
  for (const [y, r] of [[0.6, 0.0], [0.42, 0.06], [0.42, -0.06]]) k.bamboo(cyl(0.006, 0.006, 0.5, 6), { p: [r, y - 0.02, -0.05], r: [PI / 2, 0, 0] });
  for (const z of [-0.26, -0.1, 0.06, 0.17]) k.bamboo(torus(0.095, 0.0045, 6, 22), { p: [0, 0.505, z] });
  k.bamboo(tube([[0, 0.5, 0.1], [0, 0.7, 0.2], [0, 0.87, 0.24], [0, 0.72, 0.44]], 0.006, 6, 18));
  k.bamboo(torus(0.055, 0.0045, 6, 18), { p: [0, 0.75, 0.225], r: [1.2, 0, 0] });

  /* Hành trang của thần: cờ lệnh, kiếm và tiền vàng trên yên */
  if (o.load !== false) {
    k.push({ p: [-0.045, 0.6, -0.13], r: [-0.18, 0.5, 0.12] }); flag(k, c === 0xc8161d ? 0xf2c230 : RED, c === 0xc8161d ? 0x1f8a3f : 0xf2c230, 0.4); k.pop();
    k.push({ p: [0.158, 0.46, 0.02], r: [0.35, PI, 0] }); sword(k, 0.34); k.pop();
    for (let i = 0; i < 4; i++) { k.paper(box(0.085, 0.011, 0.062), i % 2 ? 0xe7c98a : 0xf0d596, { p: [(R() - 0.5) * 0.006, 0.662 + i * 0.0115, -0.03 + (R() - 0.5) * 0.006], r: [0, (R() - 0.5) * 0.12, 0] }); }
    k.foil(box(0.05, 0.002, 0.04), GOLD, { p: [0, 0.7035, -0.03] }); k.paper(box(0.0875, 0.049, 0.011), RED, { p: [0, 0.68, -0.03] });
  }
  return k;
}
