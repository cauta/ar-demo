import { beforeAll, describe, expect, it } from 'vitest';
import { createCanvas } from '@napi-rs/canvas';
import { env } from '../app/src/models/paint.ts';
import { ITEMS, makeModel, mauMacDinh, type ItemId } from '../app/src/data/items.ts';
import { SETS, mauNam, monCua, sapToi } from '../app/src/data/sets.ts';
import { VESSELS, arrange, chooseVessel, fits } from '../app/src/scene/layout.ts';

beforeAll(() => { env.canvas = ((w: number, h: number) => createCanvas(w, h)) as unknown as typeof env.canvas; });
const all = SETS.flatMap((b) => b.bienThe.map((v) => ({ n: `${b.id}/${v.id}`, mon: monCua(b, v.id, new Date(2026, 11, 22)) })));

describe('kích thước mô hình khớp danh mục', () => {
  for (const id of Object.keys(ITEMS) as ItemId[]) it(id, () => {
    const m = makeModel(id, mauMacDinh(id), 'Cụ Nguyễn Văn An'), s = ITEMS[id].size, r = m.size.toArray();
    r.forEach((v, i) => expect(Math.abs(v - s[i]), `trục ${'xyz'[i]}: ${v.toFixed(3)} so với ${s[i]}`).toBeLessThan(0.006));
    expect(m.box.min.y).toBeCloseTo(0, 4);
    const tri = m.parts.reduce((a, p) => a + p.geo.index!.count / 3, 0); expect(tri).toBeLessThan(16000); expect(m.parts.length).toBeLessThanOrEqual(4);
    for (const p of m.parts) { const f = p.geo.attributes.aField.array as Float32Array; for (let i = 0; i < f.length; i += 97) { expect(f[i]).toBeGreaterThanOrEqual(-0.001); expect(f[i]).toBeLessThanOrEqual(1.501); } }
  });
});
describe('xếp lễ', () => {
  for (const { n, mon } of all) it(n, () => {
    const l = arrange(mon), I = l.items;
    expect(I.length).toBe(mon.reduce((a, x) => a + x.n, 0));
    for (let i = 0; i < I.length; i++) {
      const a = I[i];
      expect(Math.abs(a.x) + a.w / 2).toBeLessThanOrEqual(l.mat.w / 2 + 1e-6); expect(Math.abs(a.z) + a.d / 2).toBeLessThanOrEqual(l.mat.d / 2 + 1e-6);
      for (let j = i + 1; j < I.length; j++) { const b = I[j], ox = (a.w + b.w) / 2 - Math.abs(a.x - b.x), oz = (a.d + b.d) / 2 - Math.abs(a.z - b.z); expect(Math.min(ox, oz), `${a.key} chồng ${b.key}`).toBeLessThanOrEqual(1e-6); }
    }
    expect(l.mat.w).toBeLessThanOrEqual(1.75); expect(l.need.d).toBeLessThanOrEqual(3.6);
    const v = VESSELS[chooseVessel(mon)]; expect(l.vessel.z + v.R).toBeLessThan(-l.mat.d / 2 - 0.25);
    for (const x of mon) expect(fits(x.id, chooseVessel(mon))).toBe(true);
  });
  it('đồ lớn phải dùng bồn gạch', () => { expect(fits('ngua100', 'thung')).toBe(false); expect(fits('nha', 'thung')).toBe(false); expect(fits('ngua40', 'thung')).toBe(true); expect(fits('ngua100', 'bon')).toBe(true); });
});
describe('dịp lễ', () => {
  it('ông Táo năm Bính Ngọ: 30/1/2027, hành Thủy, màu xanh', () => { const s = sapToi(SETS[0], new Date(2026, 11, 22))!; expect([s.ngay.getDate(), s.ngay.getMonth() + 1, s.ngay.getFullYear()]).toEqual([30, 1, 2027]); expect(s.con).toBe(39); expect(s.hanh).toBe('Thủy'); expect(mauNam(new Date(2026, 11, 22))).toBe('xanh'); });
});
