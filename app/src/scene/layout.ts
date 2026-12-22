/**
 * Xếp lễ vật trên chiếu theo kích thước thật (mét). Hàm thuần, không đụng tới 3D, để kiểm thử được.
 * Trục: x sang phải, z về phía người đứng lễ. Gốc ở giữa chiếu.
 * Hàng thấp đặt trước, hàng cao đặt sau; món trên 55 cm đứng hai bên để không che chỗ hóa ở phía sau.
 */
import { ITEMS, item, type ItemId, type Mau } from '../data/items.ts';
import type { Mon } from '../data/sets.ts';

export interface Placed { key: string; id: ItemId; mau?: Mau; x: number; z: number; w: number; h: number; d: number }
export type VesselId = 'thung' | 'bon';
export const VESSELS = {
  thung: { ten: 'Thùng hóa vàng', mo: 'Ø50, cao 60 cm', ngan: 'thùng Ø50 cm', r: 0.23, R: 0.25, h: 0.6 },
  bon: { ten: 'Bồn gạch', mo: 'Ø1,4 m, cao 14 cm', ngan: 'bồn gạch Ø1,4 m', r: 0.6, R: 0.7, h: 0.14 },
} as const;
export interface Layout { items: Placed[]; mat: { w: number; d: number }; vessel: { x: number; z: number }; need: { w: number; d: number }; center: { x: number; z: number } }

const GAP = 0.045, PAD = 0.07, AISLE = 0.32;
const MAXW = 1.62;

/** Món có lọt miệng chỗ hóa không: đồ mềm gấp được, đồ cứng xét hai cạnh nhỏ nhất. */
export function fits(id: ItemId, v: VesselId): boolean {
  const it = item(id); if (it.dot === false || it.gap) return true;
  const [a, b] = [...it.size].sort((p, q) => p - q);
  return Math.hypot(a, b) <= VESSELS[v].r * 2;
}
export const chooseVessel = (mon: Mon[]): VesselId => (mon.every((x) => fits(x.id, 'thung')) ? 'thung' : 'bon');

export function expand(mon: Mon[]): Placed[] {
  const out: Placed[] = [];
  mon.forEach((x, i) => { for (let j = 0; j < x.n; j++) { const [w, h, d] = ITEMS[x.id].size; out.push({ key: `${x.id}-${x.mau ?? ''}-${i}-${j}`, id: x.id, mau: x.mau, x: 0, z: 0, w, h, d }); } });
  return out;
}

/** Trong nhóm mũ: mũ bà đứng giữa hai mũ ông. */
function couple(g: Placed[]): Placed[] {
  const ba = g.filter((p) => p.id === 'muba'), ong = g.filter((p) => p.id === 'muong'); if (!ba.length || !ong.length) return g;
  const h = Math.ceil(ong.length / 2); return [...ong.slice(0, h), ...ba, ...ong.slice(h)];
}

export function arrange(mon: Mon[], vessel: VesselId = chooseVessel(mon)): Layout {
  const all = expand(mon), long = all.filter((p) => p.w > 1), side = all.filter((p) => !long.includes(p) && (p.h > 0.55 || p.d > 0.75)), rest = all.filter((p) => !side.includes(p) && !long.includes(p));
  const tall = (p: Placed) => (p.h > 0.36 ? 3 : p.h > 0.15 ? 2 : p.h > 0.08 ? 1 : 0), loai = (p: Placed) => (p.id === 'muong' || p.id === 'muba' ? 'mu' : p.id === 'aonam' || p.id === 'aonu' ? 'aodai' : p.id === 'hainam' || p.id === 'hainu' ? 'hai' : p.id), kind = (p: Placed) => `${tall(p)}${loai(p)}`;
  const sideW = side.reduce((s, p) => s + p.w + GAP, 0), area = rest.reduce((s, p) => s + (p.w + GAP) * (p.d + GAP), 0);
  const widest = Math.max(0.2, ...rest.map((p) => p.w)), target = Math.min(Math.max(widest, Math.sqrt(area) * 1.75, 0.6), Math.max(widest, MAXW - sideW));
  // Gom nhóm cùng loại, cùng bậc cao thấp; nhóm cao đứng sau. Nhóm nào vừa hàng đang xếp thì đứng chung, không thì xuống hàng
  const byKind = new Map<string, Placed[]>(); for (const p of rest) { const k = kind(p); byKind.set(k, [...(byKind.get(k) ?? []), p]); }
  const top = (g: Placed[]) => Math.max(...g.map((p) => p.h)), groups = [...byKind.entries()].sort(([ka, a], [kb, b]) => tall(b[0]) - tall(a[0]) || top(b) - top(a) || ka.localeCompare(kb)).map(([, g]) => couple(g));
  const rows: Placed[][] = []; let row: Placed[] = [], w = 0;
  const flush = () => { if (row.length) rows.push(row); row = []; w = 0; };
  for (const g of groups) {
    const len = g.reduce((s, p) => s + p.w + GAP, 0);
    if (row.length && (w + len > target + GAP + 1e-6 && (len <= target + GAP || w > target * 0.6) || tall(row[0]) - tall(g[0]) > 1)) flush();
    // Nhóm quá dài thì chia đều các hàng
    const lines = Math.ceil(len / (target + GAP) - 1e-6), per = Math.ceil(g.length / Math.max(1, lines));
    g.forEach((p, i) => { if (row.length && (w + p.w > target + 1e-6 || (lines > 1 && i > 0 && i % per === 0))) flush(); row.push(p); w += p.w + GAP; });
  }
  flush();
  // Trong một hàng: nhóm cao nhất đứng giữa, các nhóm khác chia hai bên
  const mid = (r: Placed[]) => { const gs: Placed[][] = []; for (const p of r) { const l = gs.at(-1); if (l && loai(l[0]) === loai(p)) l.push(p); else gs.push([p]); } gs.sort((a, b) => b[0].h - a[0].h); const o: Placed[][] = []; gs.forEach((g, i) => (i % 2 ? o.push(g) : o.unshift(g))); return o.flat(); };
  let z = 0, W = 0;
  for (const r0 of rows) {
    const r = mid(r0), depth = Math.max(...r.map((p) => p.d)), sum = r.reduce((s, p) => s + p.w, 0);
    const g = r.length > 1 ? Math.min(0.15, Math.max(GAP, (Math.min(target, MAXW) - sum) / (r.length - 1) * 0.8)) : 0, len = sum + g * (r.length - 1);
    let x = -len / 2; for (const p of r) { p.x = x + p.w / 2; p.z = z + depth / 2; x += p.w + g; }
    z += depth + GAP; W = Math.max(W, len);
  }
  const midD = Math.max(0, z - GAP), sd = side.length ? Math.max(...side.map((p) => p.d)) : 0; let D = Math.max(midD, sd), L = -W / 2, Rr = W / 2;
  if (midD < D) for (const p of rest) p.z += (D - midD) / 2;
  // Món cao hoặc dài đứng hai bên
  side.sort((a, b) => b.h - a.h).forEach((p, i) => { const g = rest.length ? GAP * 1.4 : 0; if (i % 2 === 0) { p.x = L - g - p.w / 2; L -= p.w + g; } else { p.x = Rr + g + p.w / 2; Rr += p.w + g; } p.z = D / 2; });
  const cx = (L + Rr) / 2; for (const p of [...rest, ...side]) p.x -= cx; W = Rr - L;
  // Cây mía nằm ngang phía trước
  for (const p of long) { if (D > 0) D += GAP; p.x = 0; p.z = D + p.d / 2; D += p.d; W = Math.max(W, p.w); }
  for (const p of all) p.z -= D / 2;
  const mat = { w: Math.max(0.6, W + PAD * 2), d: Math.max(0.45, D + PAD * 2) }, v = VESSELS[vessel], vz = -mat.d / 2 - AISLE - v.R, back = vz - v.R - 0.1, front = mat.d / 2;
  return { items: all, mat, vessel: { x: 0, z: vz }, need: { w: Math.max(mat.w, v.R * 2 + 0.3), d: front - back }, center: { x: 0, z: (front + back) / 2 } };
}
