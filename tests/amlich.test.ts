import { describe, expect, it } from 'vitest';
import { canChi, napAm, nextLunar, toLunar } from '../app/src/data/amlich.ts';

describe('âm lịch', () => {
  it.each([
    // Mùng 1 Tết và các mốc đã công bố
    [[17, 2, 2026], [1, 1, 2026]], [[6, 2, 2027], [1, 1, 2027]], [[29, 1, 2025], [1, 1, 2025]], [[10, 2, 2024], [1, 1, 2024]], [[22, 1, 2023], [1, 1, 2023]],
    [[30, 1, 2027], [23, 12, 2026]], [[8, 1, 2027], [1, 12, 2026]], [[27, 8, 2026], [15, 7, 2026]], [[6, 9, 2025], [15, 7, 2025]],
  ])('%j là %j âm', (s, l) => {
    const r = toLunar(s[0], s[1], s[2]);
    expect([r.d, r.m, r.y]).toEqual(l);
  });
  it('tháng nhuận', () => expect(toLunar(25, 7, 2025)).toMatchObject({ d: 1, m: 6, leap: true }));
  it('can chi và nạp âm', () => {
    expect(canChi(2026)).toBe('Bính Ngọ'); expect(canChi(2027)).toBe('Đinh Mùi');
    expect([2024, 2025, 2026, 2027, 2028, 2030, 2032, 2034].map(napAm)).toEqual(['Hỏa', 'Hỏa', 'Thủy', 'Thủy', 'Thổ', 'Kim', 'Mộc', 'Thủy']);
  });
  it('ngày ông Táo sắp tới', () => {
    const r = nextLunar(23, 12, new Date(2026, 11, 22));
    expect(r.inDays).toBe(39);
    expect(r.date.getDate()).toBe(30);
  });
});
