/** Đổi dương lịch sang âm lịch Việt Nam (múi giờ +7), theo thuật toán của Hồ Ngọc Đức. */
const TZ = 7, INT = Math.floor, rad = Math.PI / 180;

export function jdn(d: number, m: number, y: number) {
  const a = INT((14 - m) / 12), Y = y + 4800 - a, M = m + 12 * a - 3;
  return d + INT((153 * M + 2) / 5) + 365 * Y + INT(Y / 4) - INT(Y / 100) + INT(Y / 400) - 32045;
}
export function fromJdn(jd: number): [number, number, number] {
  const a = jd + 32044, b = INT((4 * a + 3) / 146097), c = a - INT((b * 146097) / 4), d = INT((4 * c + 3) / 1461), e = c - INT((1461 * d) / 4), m = INT((5 * e + 2) / 153);
  return [e - INT((153 * m + 2) / 5) + 1, m + 3 - 12 * INT(m / 10), b * 100 + d - 4800 + INT(m / 10)];
}
function newMoon(k: number) {
  const T = k / 1236.85, T2 = T * T, T3 = T2 * T;
  let J = 2415020.75933 + 29.53058868 * k + 0.0001178 * T2 - 0.000000155 * T3 + 0.00033 * Math.sin((166.56 + 132.87 * T - 0.009173 * T2) * rad);
  const M = 359.2242 + 29.10535608 * k - 0.0000333 * T2 - 0.00000347 * T3, Mp = 306.0253 + 385.81691806 * k + 0.0107306 * T2 + 0.00001236 * T3, F = 21.2964 + 390.67050646 * k - 0.0016528 * T2 - 0.00000239 * T3;
  const s = (x: number) => Math.sin(x * rad);
  let C = (0.1734 - 0.000393 * T) * s(M) + 0.0021 * s(2 * M) - 0.4068 * s(Mp) + 0.0161 * s(2 * Mp) - 0.0004 * s(3 * Mp) + 0.0104 * s(2 * F) - 0.0051 * s(M + Mp) - 0.0074 * s(M - Mp) + 0.0004 * s(2 * F + M) - 0.0004 * s(2 * F - M) - 0.0006 * s(2 * F + Mp) + 0.001 * s(2 * F - Mp) + 0.0005 * s(2 * Mp + M);
  const dt = T < -11 ? 0.001 + 0.000839 * T + 0.0002261 * T2 - 0.00000845 * T3 - 0.000000081 * T * T3 : -0.000278 + 0.000265 * T + 0.000262 * T2;
  J += C - dt;
  return INT(J + 0.5 + TZ / 24);
}
function sunLong(jd: number) {
  const T = (jd - 2451545.5 - TZ / 24) / 36525, T2 = T * T, M = 357.5291 + 35999.0503 * T - 0.0001559 * T2 - 0.00000048 * T * T2, L0 = 280.46645 + 36000.76983 * T + 0.0003032 * T2;
  const DL = (1.9146 - 0.004817 * T - 0.000014 * T2) * Math.sin(rad * M) + (0.019993 - 0.000101 * T) * Math.sin(2 * rad * M) + 0.00029 * Math.sin(3 * rad * M);
  let L = (L0 + DL) * rad; L -= Math.PI * 2 * INT(L / (Math.PI * 2));
  return INT((L / Math.PI) * 6);
}
function month11(y: number) {
  const off = jdn(31, 12, y) - 2415021, k = INT(off / 29.530588853), nm = newMoon(k);
  return sunLong(nm) >= 9 ? newMoon(k - 1) : nm;
}
function leapOffset(a11: number) {
  const k = INT((a11 - 2415021.076998695) / 29.530588853 + 0.5);
  let last = 0, i = 1, arc = sunLong(newMoon(k + i));
  do { last = arc; i++; arc = sunLong(newMoon(k + i)); } while (arc !== last && i < 14);
  return i - 1;
}
export interface Lunar { d: number; m: number; y: number; leap: boolean }

export function toLunar(d: number, m: number, y: number): Lunar {
  const n = jdn(d, m, y), k = INT((n - 2415021.076998695) / 29.530588853);
  let start = newMoon(k + 1);
  if (start > n) start = newMoon(k);
  let a11 = month11(y), b11 = a11, ly: number;
  if (a11 >= start) { ly = y; a11 = month11(y - 1); } else { ly = y + 1; b11 = month11(y + 1); }
  const day = n - start + 1, diff = INT((start - a11) / 29);
  let leap = false, mo = diff + 11;
  if (b11 - a11 > 365) { const ld = leapOffset(a11); if (diff >= ld) { mo = diff + 10; if (diff === ld) leap = true; } }
  if (mo > 12) mo -= 12;
  if (mo >= 11 && diff < 4) ly -= 1;
  return { d: day, m: mo, y: ly, leap };
}

const CAN = ['Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỷ', 'Canh', 'Tân', 'Nhâm', 'Quý'];
const CHI = ['Tý', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi', 'Thân', 'Dậu', 'Tuất', 'Hợi'];
export const canChi = (y: number) => `${CAN[(y + 6) % 10]} ${CHI[(y + 8) % 12]}`;

export type Hanh = 'Kim' | 'Mộc' | 'Thủy' | 'Hỏa' | 'Thổ';
/** Ngũ hành nạp âm của năm âm lịch. */
export function napAm(y: number): Hanh {
  const can = INT(((y + 6) % 10) / 2) + 1, chi = [0, 0, 1, 1, 2, 2][((y + 8) % 12) % 6];
  let s = can + chi; if (s > 5) s -= 5;
  return (['Kim', 'Thủy', 'Hỏa', 'Thổ', 'Mộc'] as Hanh[])[s - 1];
}

/** Ngày dương gần nhất (tính cả hôm nay) rơi vào một ngày âm lịch. */
export function nextLunar(day: number, month: number, from = new Date()): { date: Date; inDays: number; lunar: Lunar } {
  const start = jdn(from.getDate(), from.getMonth() + 1, from.getFullYear());
  for (let i = 0; i < 400; i++) {
    const [d, m, y] = fromJdn(start + i), l = toLunar(d, m, y);
    if (l.d === day && l.m === month && !l.leap) return { date: new Date(y, m - 1, d), inDays: i, lunar: l };
  }
  throw new Error('Không tìm thấy ngày âm lịch');
}
