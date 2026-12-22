/** Mũ quan, hia, áo bào, áo dài, xấp áo chúng sinh. */
import * as THREE from 'three';
import { Kit, PI, type V3, type Ring, type MatSpec, FOIL, ball, box, card, cyl, disc, fringe, loft, print, rng, surface, torus, tube, GOLD, SILVER, RED, INK, WHITE, PINK } from './geo.ts';
import { cached, cell, cloud, crepe, css, dragon, emboss, embossGold, flower, leaf, rectPath, rosette, shade, spray, tex, tho, trim, waves, type G } from './paint.ts';

/* ================= MŨ ================= */
const crownTex = (c: number, lady: boolean) => cached(`crown${c}${lady}`, () => tex(512, 512, (g, w, h) => {
  embossGold(g, w, h);
  g.fillStyle = css(c, 0.92); g.beginPath(); g.moveTo(w * 0.16, h); g.quadraticCurveTo(w * 0.06, h * 0.45, w * 0.5, h * 0.2); g.quadraticCurveTo(w * 0.94, h * 0.45, w * 0.84, h); g.fill();
  if (lady) for (const [x, y, r, q] of [[0.5, 0.42, 58, PINK], [0.29, 0.62, 46, 0xf2c230], [0.71, 0.62, 46, 0xf2c230], [0.5, 0.78, 44, RED]]) { for (let i = 0; i < 5; i++) leaf(g, x * w, y * h, r * 1.45, i * 1.26 + 0.3, 0x2f9e4f); flower(g, x * w, y * h, r, q, 9); }
  else { emboss(g, (g, s) => { g.strokeStyle = s; g.lineWidth = 9; for (const m of [1, -1]) { g.save(); g.translate(w / 2, 0); g.scale(m, 1); g.beginPath(); g.moveTo(24, h * 0.9); g.bezierCurveTo(150, h * 0.86, 170, h * 0.62, 90, h * 0.6); g.bezierCurveTo(40, h * 0.58, 60, h * 0.42, 130, h * 0.46); g.stroke(); g.beginPath(); g.arc(118, h * 0.74, 22, 0, 5); g.stroke(); g.restore(); } }, 3);
    dragon(g, w * 0.2, h * 0.5, w * 0.27, h * 0.36, { body: 0xf2c230, belly: 0xfff0b0, fin: 0x2f9e4f, line: 0x5a2a00, flip: true }); dragon(g, w * 0.53, h * 0.5, w * 0.27, h * 0.36, { body: 0xf2c230, belly: 0xfff0b0, fin: 0x2f9e4f, line: 0x5a2a00 }); rosette(g, w * 0.5, h * 0.42, 46); }
  for (let i = 0; i < 11; i++) { const a = PI * (1.06 + i * 0.088); rosette(g, w * 0.5 + Math.cos(a) * w * 0.43, h * 0.62 + Math.sin(a) * h * 0.46, 15, [0xffffff, 0x9fd8ff, 0xffffff, RED, 0xf2c230], 8); }
}));
const paddleTex = (c: number) => cached(`paddle${c}`, () => tex(192, 640, (g, w, h) => {
  embossGold(g, w, h); g.fillStyle = css(c); g.beginPath(); g.moveTo(w * 0.36, h); g.lineTo(w * 0.16, h * 0.2); g.arc(w / 2, h * 0.155, w * 0.36, PI, 0); g.lineTo(w * 0.64, h); g.fill();
  rosette(g, w / 2, h * 0.17, 46); flower(g, w / 2, h * 0.37, 30, 0xf2c230); flower(g, w / 2, h * 0.53, 24, WHITE); flower(g, w / 2, h * 0.67, 19, 0xf2c230);
  for (const y of [0.3, 0.45, 0.6]) { leaf(g, w / 2, h * y, 34, 0.5); leaf(g, w / 2, h * y, 34, 2.64); }
}));

/** Mũ Táo quân. wings = true là mũ ông (hai cánh chuồn), false là mũ bà. Chiều cao đơn vị: thân mũ ~1. */
export function hat(o: { color: number; wings: boolean }) {
  const k = new Kit(), c = o.color, T = print(crownTex(c, !o.wings), { rough: 0.42, metal: 0.45 }), P = print(paddleTex(c), { rough: 0.45, metal: 0.4 });
  // Vành và cốt mũ
  k.paper(loft([{ c: [0, 0, 0], rx: 0.4, ry: 0.36, dir: [0, 1, 0] }, { c: [0, 0.3, -0.01], rx: 0.42, ry: 0.38, dir: [0, 1, 0] }, { c: [0, 0.44, -0.02], rx: 0.41, ry: 0.37, dir: [0, 1, 0] }, { c: [0, 0.54, -0.03], rx: 0.365, ry: 0.33, dir: [0, 1, 0] }, { c: [0, 0.62, -0.04], rx: 0.28, ry: 0.25, dir: [0, 1, 0] }, { c: [0, 0.67, -0.05], rx: 0.16, ry: 0.15, dir: [0, 1, 0] }, { c: [0, 0.685, -0.05], rx: 0.01, ry: 0.01, dir: [0, 1, 0] }], 36, [false, false]), c);
  // Hậu sơn: phần sau cao hơn
  if (o.wings) k.paper(loft([{ c: [0, 0.3, -0.2], rx: 0.31, ry: 0.18, dir: [0, 1, 0] }, { c: [0, 0.66, -0.21], rx: 0.29, ry: 0.165, dir: [0, 1, 0] }, { c: [0, 0.77, -0.21], rx: 0.26, ry: 0.15, dir: [0, 1, 0] }, { c: [0, 0.85, -0.21], rx: 0.19, ry: 0.115, dir: [0, 1, 0] }, { c: [0, 0.895, -0.21], rx: 0.1, ry: 0.07, dir: [0, 1, 0] }, { c: [0, 0.91, -0.21], rx: 0.01, ry: 0.01, dir: [0, 1, 0] }], 30, [false, false]), shade(c, -0.12));
  if (o.wings) { k.foil(tube([[-0.31, 0.32, -0.21], [-0.292, 0.66, -0.21], [-0.2, 0.845, -0.21], [0, 0.915, -0.21], [0.2, 0.845, -0.21], [0.292, 0.66, -0.21], [0.31, 0.32, -0.21]], 0.014, 7, 40), GOLD); k.paper(disc(0.075, 24), 0xf2c230, { p: [0, 0.72, -0.048], r: [-0.15, 0, 0] }); }
  k.foil(torus(1, 0.022, 8, 44), GOLD, { p: [0, 0.012, 0], r: [PI / 2, 0, 0], s: [0.405, 0.365, 1] });
  k.foil(torus(1, 0.02, 8, 44), GOLD, { p: [0, 0.13, -0.004], r: [PI / 2, 0, 0], s: [0.418, 0.375, 1] });
  for (let i = 0; i < 22; i++) { const a = i / 22 * PI * 2; k.foil(ball(0.022, 8, 6), i % 2 ? SILVER : 0xe03a3a, { p: [Math.sin(a) * 0.415, 0.072, Math.cos(a) * 0.372] }); }
  // Bài mũ phía trước, đỉnh hình ngọn lửa (ông) hoặc cánh sen (bà)
  const plate = (W: number, H: number, flames: number) => {
    const s = new THREE.Shape(), pt = (t: number): [number, number] => { const a = PI * (1 - t); return [Math.cos(a) * W, H * 0.36 + Math.sin(a) ** 0.72 * H * 0.55]; };
    s.moveTo(-W * 0.92, 0); s.lineTo(-W, H * 0.34);
    for (let i = 0; i < flames; i++) { const a = pt(i / flames), m = pt((i + 0.5) / flames), b = pt((i + 1) / flames), up = 1 + 0.5 * Math.sin((i + 0.5) / flames * PI); s.quadraticCurveTo(a[0] * 1.06, a[1] + 0.02, m[0] * 1.06, m[1] + H * 0.085 * up); s.quadraticCurveTo(b[0] * 1.02, b[1] + 0.03, b[0], b[1]); }
    s.lineTo(W * 0.92, 0); s.lineTo(-W * 0.92, 0); return s;
  };
  k.add(card(plate(0.42, o.wings ? 0.86 : 0.8, o.wings ? 13 : 11), { bend: 0.44, seg: 3 }), T, 0xffffff, { p: [0, 0.08, 0.412], r: [-0.06, 0, 0] });
  k.foil(card(plate(0.44, o.wings ? 0.89 : 0.83, o.wings ? 13 : 11), { bend: 0.44, seg: 3 }), GOLD, { p: [0, 0.07, 0.39], r: [-0.06, 0, 0] });
  // Lớp bài mũ thứ hai, thấp hơn, dập mặt trời
  k.foil(card(plate(0.27, 0.27, 7), { bend: 0.46, seg: 3 }), 0xffcf55, { p: [0, 0.1, 0.44], r: [-0.03, 0, 0] });
  k.paper(disc(0.06, 22), RED, { p: [0, 0.225, 0.456] }); k.foil(torus(0.062, 0.012, 8, 24), GOLD, { p: [0, 0.225, 0.456] }); k.foil(ball(0.034, 12, 9), SILVER, { p: [0, 0.225, 0.459] });
  // Bông ngù rung trên lò xo
  const n = o.wings ? 7 : 9;
  for (let i = 0; i < n; i++) { const a = (i / (n - 1) - 0.5) * 2.3, R = 0.44, y = 0.62 + Math.cos(a) * 0.3, x = Math.sin(a) * R * 0.9, z = 0.3 - Math.abs(a) * 0.12; k.foil(tube([[x * 0.8, y - 0.16, z], [x, y, z + 0.05]], 0.006, 5), SILVER); k.paper(ball(0.036, 10, 8), [RED, 0xf2c230, PINK, 0x2f9e4f][i % 4], { p: [x, y + 0.02, z + 0.055] }); }
  if (o.wings) {
    // Cánh chuồn: hai cánh dài vươn chéo lên từ sau mũ
    const s = new THREE.Shape(); s.moveTo(-0.05, 0); s.lineTo(-0.125, 0.8); s.absarc(0, 0.82, 0.125, PI, 0, true); s.lineTo(0.05, 0); s.lineTo(-0.05, 0);
    const e = new THREE.Shape(); e.moveTo(-0.062, -0.01); e.lineTo(-0.142, 0.8); e.absarc(0, 0.82, 0.142, PI, 0, true); e.lineTo(0.062, -0.01); e.lineTo(-0.062, -0.01);
    for (const m of [-1, 1]) { const at = { p: [m * 0.2, 0.5, -0.3] as V3, r: [-0.12, 0, -m * 0.7] as V3, order: 'ZYX' as const }; k.push(at); k.add(card(s), P, 0xffffff, { p: [0, 0, 0.012] }); k.foil(card(e, { depth: 0.008 }), GOLD); k.bamboo(cyl(0.008, 0.008, 0.8, 5), { p: [0, 0.36, -0.012] }); k.pop(); }
  } else {
    // Mũ bà: khăn rủ sau và trâm hoa hai bên
    k.paper(surface((u, v) => { const a = PI + (u - 0.5) * 2.4, r = 0.4 + v * 0.05; return [Math.sin(a) * r * 1.02, 0.4 - v * 0.38, Math.cos(a) * r - 0.02]; }, 16, 5), shade(c, 0.1));
    for (const m of [-1, 1]) { k.paper(ball(0.07, 12, 9), PINK, { p: [m * 0.41, 0.42, 0.06], s: [0.6, 1, 1] }); k.foil(torus(0.075, 0.014, 6, 20), GOLD, { p: [m * 0.42, 0.42, 0.06], r: [0, PI / 2, 0] }); }
  }
  // Quai tua hai bên
  for (const m of [-1, 1]) { k.foil(disc(0.05, 18), GOLD, { p: [m * 0.425, 0.24, 0.02], r: [0, m * PI / 2, 0] }); k.paper(fringe((t) => [m * 0.432, 0.22, 0.02 + (t - 0.5) * 0.06], 12, 0.21, 0.011, 7 + m), RED); }
  // Nan tre
  for (const [y, q] of [[0.06, 1], [0.34, 1], [0.52, 0.88]]) k.bamboo(torus(1, 0.012, 6, 26), { p: [0, y, -0.02], r: [PI / 2, 0, 0], s: [0.37 * q, 0.335 * q, 1] });
  for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; k.bamboo(tube([[Math.sin(a) * 0.37, 0.02, Math.cos(a) * 0.33], [Math.sin(a) * 0.35, 0.42, Math.cos(a) * 0.31], [0, 0.62, -0.04]], 0.008, 5, 8)); }
  return k;
}

/* ================= HIA ================= */
const bootTex = (c: number) => cached(`boot${c}`, () => tex(512, 512, (g, w, h) => {
  crepe(g, w, h, c, 21);
  // v=1 (trên) là miệng hia; u=.25/.75 là hai má
  g.fillStyle = css(0xf2c230); g.fillRect(0, 0, w, h * 0.12); for (let i = 0; i < 16; i++) { flower(g, (i + 0.5) / 16 * w, h * 0.06, 14, i % 2 ? RED : 0x2a6fc9); }
  g.strokeStyle = css(0x1b2f7a); g.lineWidth = 7; g.beginPath(); for (let i = 0; i <= 32; i++) g.lineTo(i / 32 * w, h * 0.13 + (i % 2 ? 7 : -3)); g.stroke();
  for (const x of [0.25, 0.75]) { dragon(g, x * w - 80, h * 0.2, 160, 170, { body: 0xf2c230, belly: 0xffffff, fin: c === RED ? 0x2f9e4f : RED, flip: x > 0.5 }); cloud(g, x * w, h * 0.63, 40, 0xf2c230, 0x1b2f7a); tho(g, x * w, h * 0.78, 28, 0xf2c230); }
  flower(g, w * 0.02, h * 0.3, 40, 0xf2c230); flower(g, w * 0.98, h * 0.3, 40, 0xf2c230); flower(g, w * 0.5, h * 0.3, 34, 0xf2c230);
}));
/** Đôi hia mũi cong, cổ cao, miệng lượn sóng. */
export function boots(o: { color: number }) {
  const k = new Kit(), M = print(bootTex(o.color), { rough: 0.6, metal: 0.12 });
  for (const m of [-1, 1]) {
    k.push({ p: [m * 0.27, 0, 0], r: [0, m * 0.1, 0] });
    const R: Ring[] = [
      { c: [0, 0.24, 0.62], rx: 0.02, ry: 0.02, dir: [0, -0.75, -0.65] }, { c: [0, 0.19, 0.585], rx: 0.09, ry: 0.055, dir: [0, -0.45, -0.9] }, { c: [0, 0.145, 0.46], rx: 0.145, ry: 0.09, dir: [0, -0.1, -1] }, { c: [0, 0.155, 0.3], rx: 0.15, ry: 0.12, dir: [0, 0.12, -1] },
      { c: [0, 0.175, 0.16], rx: 0.14, ry: 0.142, dir: [0, 0.3, -0.95] }, { c: [0, 0.185, 0.03], rx: 0.138, ry: 0.195, dir: [0, 0.7, -0.7] }, { c: [0, 0.3, 0.008], rx: 0.138, ry: 0.168, dir: [0, 0.95, -0.3] }, { c: [0, 0.42, 0.01], rx: 0.15, ry: 0.175, dir: [0, 1, -0.08] }, { c: [0, 0.66, 0], rx: 0.175, ry: 0.19, dir: [0, 1, 0] }, { c: [0, 0.92, 0], rx: 0.2, ry: 0.21, dir: [0, 1, 0] }];
    R.forEach((r) => (r.up = [0, 0.2, 1]));
    const shaft = loft(R, 26, [true, false]);
    // Miệng hia lượn sóng
    const p = shaft.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.88) { const a = Math.atan2(p.getX(i), p.getZ(i)); p.setY(i, 0.94 + Math.cos(a * 2) * 0.05 + Math.abs(Math.sin(a * 2)) * -0.05); } for (let i = 0; i < p.count; i++) if (p.getY(i) < 0.078) p.setY(i, 0.078); shaft.computeVertexNormals();
    k.add(shaft, M); k.paper(surface((u, v) => { const a = u * PI * 2, y = 0.94 + Math.cos(a * 2) * 0.05 - Math.abs(Math.sin(a * 2)) * 0.05, q = 1 - v * 0.26 - (v > 0.7 ? (v - 0.7) * 2.2 : 0); return [Math.sin(a) * 0.193 * q, y - Math.min(v, 0.7) * 0.36, Math.cos(a) * 0.203 * q]; }, 30, 8), shade(0xe8cf9a, -0.05));
    // Đế
    // Đế nhiều lớp vải trắng ôm theo bàn chân, viền đen sát đất
    const S = (z: number, rx: number, y: number, h: number): Ring => ({ c: [0, y, z], rx, ry: h, dir: [0, 0, 1], e: 0.35 });
    const sole = (y: number, h: number, q: number) => loft([S(-0.175, 0.03 * q, y, h), S(-0.165, 0.075 * q, y, h), S(-0.12, 0.112 * q, y, h), S(0, 0.128 * q, y, h), S(0.16, 0.132 * q, y, h), S(0.32, 0.142 * q, y, h), S(0.44, 0.128 * q, y, h), S(0.52, 0.095 * q, y, h), S(0.565, 0.05 * q, y, h), S(0.575, 0.02 * q, y, h)], 20);
    k.paper(sole(0.052, 0.034, 1), WHITE); k.paper(sole(0.01, 0.01, 1.03), INK);
    k.foil(tube([[0, 0.24, 0.6], [0, 0.3, 0.63], [0, 0.33, 0.585], [0, 0.29, 0.56]], (t) => 0.028 * (1 - t * 0.6), 8, 12), GOLD); k.paper(ball(0.034, 10, 8), RED, { p: [0, 0.3, 0.555] });
    k.pop();
  }
  return k;
}
/** Đôi hài thêu mũi cong (nữ) hoặc giày vải (nam) */
export function slippers(o: { color: number; lady: boolean }) {
  const k = new Kit();
  for (const m of [-1, 1]) {
    k.push({ p: [m * 0.2, 0, 0], r: [0, m * 0.08, 0] });
    const f = (t: number, rx: number, ry: number, y: number): Ring => ({ c: [0, y, -0.42 + t * 0.84], rx, ry, dir: [0, 0, 1] });
    const up = loft([f(0, 0.04, 0.05, 0.1), f(0.02, 0.085, 0.085, 0.095), f(0.08, 0.118, 0.093, 0.093), f(0.2, 0.13, 0.094, 0.092), f(0.45, 0.125, 0.074, 0.085), f(0.62, 0.146, 0.1, 0.092), f(0.8, 0.135, 0.08, 0.082), f(0.94, 0.08, 0.052, 0.085), f(1, 0.015, 0.02, 0.12)], 24), q = up.attributes.position; for (let i = 0; i < q.count; i++) if (q.getY(i) < 0.034) q.setY(i, 0.034); up.computeVertexNormals(); k.paper(up, o.color);
    k.paper(surface((u, v) => { const a = u * PI * 2; return [Math.sin(a) * 0.1 * v, 0.176 - v * 0.004, -0.14 + Math.cos(a) * 0.2 * v]; }, 22, 3), shade(0xe8cf9a, 0.2));
    k.foil(torus(1, 0.012, 6, 30), GOLD, { p: [0, 0.178, -0.14], r: [PI / 2, 0, 0], s: [0.105, 0.205, 1] });
    if (o.lady) { k.paper(ball(0.04, 10, 8), PINK, { p: [0, 0.19, 0.17] }); for (let i = 0; i < 5; i++) { const a = i * 1.257; k.paper(ball(0.024, 8, 6), 0xf2c230, { p: [Math.sin(a) * 0.05, 0.18, 0.17 + Math.cos(a) * 0.05] }); } k.foil(tube([[0, 0.12, 0.4], [0, 0.18, 0.46], [0, 0.22, 0.42]], (t) => 0.02 * (1 - t * 0.7), 6, 8), GOLD); }
    else k.foil(surface((u, v) => [Math.sin((u - 0.5) * 2.2) * 0.143, 0.092 + Math.cos((u - 0.5) * 2.2) * 0.106, 0.1 + v * 0.045], 16, 2), GOLD);
    k.paper(loft([f(0.0, 0.03, 0.017, 0.018), f(0.02, 0.075, 0.018, 0.018), f(0.08, 0.108, 0.018, 0.018), f(0.2, 0.118, 0.018, 0.018), f(0.45, 0.112, 0.018, 0.018), f(0.62, 0.13, 0.018, 0.018), f(0.8, 0.12, 0.018, 0.018), f(0.92, 0.072, 0.018, 0.018), f(0.98, 0.02, 0.017, 0.018)].map((r) => ({ ...r, e: 0.35 })), 18), 0xf4efe2);
    k.pop();
  }
  return k;
}

/* ================= ÁO ================= */
export type Garb = 'bao' | 'nam' | 'nu';
interface GarbOpt { kind: Garb; color: number; accent: number; pants?: number }

function robeTex(o: GarbOpt) {
  return cached(`robe${o.kind}${o.color}${o.accent}`, () => tex(1024, 1024, (g, W, H) => {
    // Nửa trái: thân trước (trên) và thân sau (dưới); nửa phải: tay áo (trên), quần (dưới)
    const c = o.color, a = o.accent, q = 512;
    const front = (g: G, w: number, h: number, back: boolean) => {
      crepe(g, w, h, c, back ? 32 : 31);
      if (o.kind === 'bao') {
        waves(g, 0, h * 0.8, w, h * 0.2); dragon(g, w * 0.18, h * 0.26, w * 0.64, h * 0.46, { body: 0xf2c230, belly: 0xfff0b0, fin: c === RED ? 0x2f9e4f : RED, flip: back });
        for (const [x, y, s, f] of [[0.16, 0.22, 26, 1], [0.84, 0.24, 26, -1], [0.14, 0.7, 28, 1], [0.86, 0.72, 28, -1]]) cloud(g, x * w, y * h, s, 0xffffff, a, f);
      } else if (o.kind === 'nam') {
        for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) tho(g, (i + (j % 2 ? 0.75 : 0.25)) * w / 4, (j + 0.6) * h / 7, 24, shade(c, 0.28));
        if (!back) { g.strokeStyle = css(shade(c, -0.45)); g.lineWidth = 4; g.beginPath(); g.moveTo(w * 0.5, 0); g.lineTo(w * 0.5, h * 0.05); g.quadraticCurveTo(w * 0.72, h * 0.1, w * 0.76, h * 0.2); g.lineTo(w * 0.78, h * 0.42); g.stroke(); for (const [x, y] of [[0.5, 0.045], [0.66, 0.085], [0.76, 0.2], [0.775, 0.31], [0.78, 0.42]]) { g.fillStyle = css(GOLD); g.beginPath(); g.arc(x * w, y * h, 8, 0, 7); g.fill(); g.strokeStyle = 'rgba(80,40,0,.7)'; g.lineWidth = 2; g.stroke(); } }
      } else {
        spray(g, back ? [[w * 0.7, h * 0.35], [w * 0.5, h * 0.55], [w * 0.35, h * 0.85]] : [[w * 0.3, h * 0.16], [w * 0.52, h * 0.36], [w * 0.42, h * 0.62], [w * 0.6, h * 0.9]], 38, a, back ? 8 : 4);
        spray(g, back ? [[w * 0.2, h * 0.5], [w * 0.3, h * 0.72], [w * 0.2, h * 0.92]] : [[w * 0.8, h * 0.55], [w * 0.7, h * 0.74], [w * 0.82, h * 0.9]], 26, shade(a, 0.25), 12);
        for (const [x, y] of [[0.2, 0.72], [0.72, 0.2], [0.24, 0.9]]) { leaf(g, x * w, y * h, 24, 1); flower(g, x * w, y * h, 16, a); }
      }
      if (o.kind !== 'bao') { g.fillStyle = css(GOLD); g.fillRect(0, h * 0.975, w, h * 0.025); }
    };
    cell(g, 0, 0, q, q, (g, w, h) => front(g, w, h, false)); cell(g, 0, q, q, q, (g, w, h) => front(g, w, h, true));
    cell(g, q, 0, q, q, (g, w, h) => {
      crepe(g, w, h, c, 33); // v=1 (trên) = vai, v=0 = cổ tay
      if (o.kind === 'bao') { cloud(g, w * 0.25, h * 0.35, 40, 0xffffff, a); cloud(g, w * 0.75, h * 0.35, 40, 0xffffff, a, -1); waves(g, 0, h * 0.78, w, h * 0.13); g.fillStyle = css(a); g.fillRect(0, h * 0.91, w, h * 0.09); }
      else if (o.kind === 'nam') { for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) tho(g, (i + (j % 2 ? 0.75 : 0.25)) * w / 4, (j + 0.6) * h / 6, 26, shade(c, 0.28)); g.fillStyle = css(shade(c, -0.3)); g.fillRect(0, h * 0.95, w, h * 0.05); }
      else { flower(g, w * 0.25, h * 0.75, 34, a); leaf(g, w * 0.3, h * 0.66, 34, -1); flower(g, w * 0.75, h * 0.75, 34, a); g.fillStyle = css(GOLD); g.fillRect(0, h * 0.96, w, h * 0.04); }
    });
    cell(g, q, q, q, q, (g, w, h) => { crepe(g, w, h, o.pants ?? WHITE, 34, 0.7); g.fillStyle = css(shade(o.pants ?? WHITE, -0.25), 0.5); for (const x of [0, 0.5, 1]) g.fillRect(x * w - 2, 0, 4, h); });
  }));
}
function sub(g: THREE.BufferGeometry, x: number, y: number) { const u = g.attributes.uv, e = 0.003; for (let i = 0; i < u.count; i++) u.setXY(i, x * 0.5 + e + Math.min(1, Math.max(0, u.getX(i))) * (0.5 - 2 * e), y * 0.5 + e + Math.min(1, Math.max(0, u.getY(i))) * (0.5 - 2 * e)); return g; }

/** Bộ quần áo giấy bồi trên khung tre chữ thập, đứng được trên đế bìa. Chiều cao ~1. */
export function garment(o: GarbOpt) {
  const k = new Kit(), M = print(robeTex(o), { rough: o.kind === 'bao' ? 0.62 : 0.78, metal: 0.05 }), c = o.color, bao = o.kind === 'bao', nu = o.kind === 'nu';
  const sh = 0.86, hem = bao ? 0.1 : 0.16, wS = bao ? 0.21 : nu ? 0.15 : 0.18; // nửa vai
  // Thân: v 0 = gấu, 1 = vai. Hai tà rời nhau từ eo xuống.
  const half = (t: number) => { // nửa bề ngang theo độ cao tương đối t (0 gấu - 1 vai)
    if (bao) return THREE.MathUtils.lerp(0.29, 0.2, t ** 0.8);
    if (nu) return t < 0.55 ? THREE.MathUtils.lerp(0.21, 0.108, (t / 0.55) ** 1.3) : THREE.MathUtils.lerp(0.108, 0.135, Math.sin((t - 0.55) / 0.45 * PI * 0.62));
    return THREE.MathUtils.lerp(0.225, 0.165, t ** 0.9);
  };
  const thick = (t: number) => (nu ? 0.05 + 0.022 * Math.exp(-(((t - 0.8) / 0.11) ** 2)) : bao ? 0.075 : 0.06) * (0.75 + 0.25 * Math.sin(t * PI));
  const body = (s: number) => surface((u, v) => {
    const x = u * 2 - 1, w = half(v), y = hem + v * (sh - hem) - (v > 0.93 ? Math.abs(x) ** 2 * 0.045 * ((v - 0.93) / 0.07) : 0) + (v < 0.03 ? Math.cos(x * 1.4) * -0.01 : 0);
    const flare = v < 0.5 ? (0.5 - v) * (bao ? 0.07 : 0.1) : 0, fold = Math.sin(x * 9 + s) * 0.008 * (1 - v) * (bao ? 2 : 1);
    return [x * w * s, y, s * (thick(v) * Math.sqrt(Math.max(0, 1 - Math.abs(x) ** 2.4)) + flare * (1 - Math.abs(x) * 0.4) + fold) ];
  }, 20, 22);
  k.add(sub(body(1), 0, 1), M); k.add(sub(body(-1), 0, 0), M);
  // Tay áo
  for (const m of [-1, 1]) {
    const S: Ring[] = bao
      ? [{ c: [m * 0.35, 0.35, 0.03], rx: 0.055, ry: 0.165, dir: [-m * 0.6, 0.8, 0] }, { c: [m * 0.315, 0.46, 0.02], rx: 0.055, ry: 0.145, dir: [-m * 0.6, 0.8, 0] }, { c: [m * 0.255, 0.63, 0.01], rx: 0.055, ry: 0.108, dir: [-m * 0.58, 0.81, 0] }, { c: [m * 0.19, 0.76, 0], rx: 0.055, ry: 0.085, dir: [-m * 0.75, 0.6, 0] }, { c: [m * 0.12, 0.795, 0], rx: 0.045, ry: 0.06, dir: [-m, 0.3, 0] }]
      : [{ c: [m * (wS + 0.155), 0.4, 0.035], rx: 0.03, ry: nu ? 0.034 : 0.055, dir: [-m * 0.25, 0.95, 0] }, { c: [m * (wS + 0.125), 0.53, 0.02], rx: 0.034, ry: nu ? 0.036 : 0.052, dir: [-m * 0.25, 0.95, 0] }, { c: [m * (wS + 0.075), 0.68, 0.01], rx: 0.04, ry: nu ? 0.043 : 0.055, dir: [-m * 0.35, 0.92, 0] }, { c: [m * (wS + 0.01), 0.79, 0], rx: 0.044, ry: 0.052, dir: [-m * 0.65, 0.7, 0] }, { c: [m * (wS - 0.07), 0.82, 0], rx: 0.035, ry: 0.04, dir: [-m, 0.25, 0] }];
    S.forEach((r) => (r.up = [m, 0.3, 0]));
    k.add(sub(loft(S, 18, [false, false]), 1, 1), M);
    k.paper(loft(S.slice(0, 2).map((r) => ({ ...r, rx: r.rx * 0.93, ry: r.ry * 0.93 })), 18, [false, true]), shade(c, -0.55));
    if (bao) k.paper(loft([{ ...S[0], rx: 0.045, ry: 0.152, c: [m * 0.356, 0.34, 0.03] }, { ...S[0], rx: 0.045, ry: 0.148, c: [m * 0.374, 0.302, 0.03] }], 18, [false, false]), WHITE);
  }
  // Cổ áo
  if (bao) { k.foil(torus(0.075, 0.016, 8, 26), GOLD, { p: [0, 0.838, 0.01], r: [PI / 2 - 0.35, 0, 0], s: [1, 0.85, 1] }); k.paper(torus(0.06, 0.012, 8, 26), WHITE, { p: [0, 0.848, 0.006], r: [PI / 2 - 0.35, 0, 0], s: [1, 0.85, 1] }); }
  else { k.paper(loft([{ c: [0, 0.83, 0], rx: 0.062, ry: 0.052, dir: [0, 1, 0] }, { c: [0, nu ? 0.905 : 0.89, 0.004], rx: 0.052, ry: 0.044, dir: [0, 1, 0] }], 20, [false, false]), shade(c, nu ? 0.08 : -0.15)); k.foil(torus(1, 0.05, 6, 24), GOLD, { p: [0, nu ? 0.905 : 0.89, 0.004], r: [PI / 2, 0, 0], s: [0.052, 0.044, 0.06] }); }
  // Đai áo bào ôm theo thân
  if (bao) {
    const at = (x: number, s: number, y: number, out: number): V3 => { const v = (y - hem) / (sh - hem), w = half(v) + out; return [x * w, y, s * (thick(v) * Math.sqrt(Math.max(0, 1 - Math.abs(x) ** 2.4)) + out + 0.012 * (1 - Math.abs(x)))]; };
    for (const s of [-1, 1]) k.foil(surface((u, v) => at((u * 2 - 1), s, 0.515 + v * 0.052, 0.008), 26, 2), GOLD);
    for (let i = -3; i <= 3; i++) for (const s of [-1, 1]) { const x = i * 0.25, p = at(x, s, 0.541, 0.012), q = at(x + 0.02, s, 0.541, 0.012), ry = Math.atan2(-(q[2] - p[2]) * s, (q[0] - p[0])) * s; k.foil(box(0.05, 0.062, 0.01), i % 2 ? SILVER : 0xffd35a, { p, r: [0, ry, 0] }); k.paper(ball(0.013, 8, 6), i % 2 ? RED : 0x2f9e4f, { p: [p[0], p[1], p[2] + s * 0.008] }); }
  }
  // Quần
  const pw = bao ? 0.075 : 0.082;
  for (const m of [-1, 1]) { const L = loft([{ c: [m * (pw + 0.022), 0.035, 0.0], rx: pw + 0.012, ry: 0.05, dir: [0, 1, 0] }, { c: [m * (pw + 0.01), 0.25, 0], rx: pw, ry: 0.044, dir: [0, 1, 0] }, { c: [m * 0.055, 0.5, 0], rx: 0.062, ry: 0.036, dir: [0, 1, 0] }], 18, [false, false]); k.add(sub(L, 1, 0), M); }
  // Khung tre, đế bìa
  { const H = bao ? 0.87 : 0.93; k.bamboo(cyl(0.011, 0.012, H, 8), { p: [0, H / 2, -0.004] }); } k.bamboo(cyl(0.009, 0.009, (wS + 0.03) * 2, 8), { p: [0, 0.8, 0], r: [0, 0, PI / 2] }); k.bamboo(cyl(0.007, 0.007, 0.3, 6), { p: [0, 0.3, 0], r: [0, 0, PI / 2] });
  const st = new THREE.Shape(); st.absellipse(0, 0, 0.24, 0.13, 0, PI * 2, false, 0);
  k.paper(card(st, { depth: 0.012, seg: 30 }), 0x9c1d1d, { p: [0, 0.012, 0], r: [PI / 2, 0, 0] }); k.foil(torus(1, 0.03, 6, 40), GOLD, { p: [0, 0.012, 0], r: [PI / 2, 0, 0], s: [0.24, 0.13, 0.3] });
  // Đội đầu
  if (o.kind === 'nam') { k.push({ p: [0, 0.922, 0] }); for (let i = 0; i < 5; i++) k.paper(torus(0.062 + i * 0.003, 0.011, 8, 30), i % 2 ? shade(c, -0.2) : c, { p: [0, -0.022 + i * 0.0125, 0.002 * i], r: [PI / 2 - 0.12, 0, 0], s: [0.92, 1.05, 1] }); k.pop(); }
  if (nu) { k.push({ p: [0, 0.94, 0] }); for (let i = 0; i < 4; i++) k.paper(torus(0.066 + i * 0.006, 0.013, 8, 30), i % 2 ? shade(o.accent, 0.1) : o.accent, { p: [0, -0.02 + i * 0.013, -0.004 * i], r: [PI / 2 - 0.3, 0, 0] }); k.pop(); }
  return k;
}

/* ================= ÁO CHÚNG SINH ================= */
const spiritTex = () => cached('spirit', () => tex(1024, 256, (g, W, H) => {
  // Giấy ngũ sắc in nét khắc gỗ đơn giản
  const cols = [0x6fb7e8, 0x9bd05a, 0xf5cf3e, 0xf49ab8, 0xf4efe4, 0xef7d4d];
  cols.forEach((c, i) => cell(g, i * W / 6, 0, W / 6, H, (g, w, h) => {
    crepe(g, w, h, c, 50 + i, 0.8); const l = css(0x2a1c30, 0.85); g.strokeStyle = l; g.fillStyle = l; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(w * 0.5, h * 0.03); g.lineTo(w * 0.5, h * 0.52); g.stroke(); for (let j = 0; j < 5; j++) { g.beginPath(); g.arc(w * 0.53, h * (0.09 + j * 0.09), 3.2, 0, 7); g.fill(); }
    g.beginPath(); g.moveTo(w * 0.38, 2); g.quadraticCurveTo(w * 0.5, h * 0.1, w * 0.62, 2); g.stroke(); g.strokeRect(w * 0.3, h * 0.34, w * 0.13, h * 0.1); g.strokeRect(w * 0.57, h * 0.34, w * 0.13, h * 0.1);
    g.beginPath(); g.moveTo(0, h * 0.535); g.lineTo(w, h * 0.535); g.stroke(); g.beginPath(); g.moveTo(w * 0.5, h * 0.62); g.lineTo(w * 0.5, h); g.stroke(); flower(g, w * 0.32, h * 0.22, 9, 0xc8161d, 6); flower(g, w * 0.68, h * 0.22, 9, 0xc8161d, 6);
  }));
}));
/** Xấp áo chúng sinh: 20 bộ nhỏ cắt bằng giấy màu, xoè thành bốn chồng. */
export function spiritClothes() {
  const k = new Kit(), M: MatSpec = print(spiritTex(), { rough: 0.9 }), R = rng(77);
  const s = new THREE.Shape(); // áo liền quần, đơn vị mét, 13 × 18 cm
  const P: [number, number][] = [[-0.012, 0.09], [-0.03, 0.09], [-0.065, 0.06], [-0.055, 0.042], [-0.033, 0.058], [-0.034, -0.004], [-0.037, -0.09], [-0.008, -0.09], [0, -0.02], [0.008, -0.09], [0.037, -0.09], [0.034, -0.004], [0.033, 0.058], [0.055, 0.042], [0.065, 0.06], [0.03, 0.09], [0.012, 0.09], [0, 0.08]];
  P.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath();
  let n = 0;
  for (let q = 0; q < 4; q++) for (let i = 0; i < 5; i++) {
    const g = card(s), u = g.attributes.uv, p = g.attributes.position, c = (q + i * 2 + (q > 1 ? 1 : 0)) % 6, lift = 0.004 + i * 0.0045;
    for (let j = 0; j < u.count; j++) { u.setX(j, (c + 0.02 + u.getX(j) * 0.96) / 6); const x = p.getX(j), y = p.getY(j); p.setZ(j, lift + Math.abs(x) * 0.09 * (1 + R() * 0.2) + (y < -0.05 ? 0.004 : 0) + Math.sin(y * 60 + n) * 0.0012); }
    g.computeVertexNormals();
    k.add(g, M, 0xffffff, { p: [-0.21 + q * 0.14 + (R() - 0.5) * 0.012, 0.001, (i - 2) * 0.022 + (R() - 0.5) * 0.006], r: [-PI / 2, 0, (R() - 0.5) * 0.24 + (i - 2) * 0.05], order: 'XYZ' }); n++;
  }
  return k;
}
void FOIL; void rectPath; void trim;
