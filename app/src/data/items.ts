/** Danh mục vật phẩm. Kích thước là mét thật, lấy theo cỡ hàng mã đang bán (nguồn: docs/nghien-cuu.md). */
import type { Model } from '../models/geo.ts';
import { horse } from '../models/horse.ts';
import { boots, garment, hat, slippers, spiritClothes } from '../models/attire.ts';
import { carp, cranePrint, goldBundle, house, ingotTray, motorbike, nameSheet, paperStack, riceSalt, sugarcane } from '../models/goods.ts';

export const PALETTE = {
  do: { ten: 'đỏ', hex: 0xc8161d }, vang: { ten: 'vàng', hex: 0xf5b81c }, xanh: { ten: 'xanh lam', hex: 0x1d4fa3 }, luc: { ten: 'xanh lá', hex: 0x1f8a3f },
  trang: { ten: 'trắng', hex: 0xf4efe2 }, tim: { ten: 'tím', hex: 0x6a2c91 }, den: { ten: 'đen', hex: 0x2a2730 }, cam: { ten: 'cam', hex: 0xe5542c },
  lam: { ten: 'lam sẫm', hex: 0x2b3f8f }, nga: { ten: 'vàng ngà', hex: 0xf3dfa0 }, hong: { ten: 'hồng sẫm', hex: 0x9c1d5a },
} as const;
export type Mau = keyof typeof PALETTE;

export type Nhom = 'Ngựa' | 'Mũ, hia, áo' | 'Tiền vàng' | 'Đồ dùng' | 'Khác';
export interface ItemDef {
  ten: string; nhom: Nhom; ghiChu: string;
  /** rộng × cao × sâu (mét) khi bày */
  size: [number, number, number];
  mau?: Mau[];
  make: (c: number, accent: number, name: string) => Model;
  /** false: không đốt (gạo muối, mía) */
  dot?: false;
  /** đồ mềm, gấp lại được khi thả vào thùng */
  gap?: true;
  /** số giây cháy hết một món */
  giay: number;
  /** thứ tự hóa: tiền vàng trước, đồ mặc, rồi đồ lớn */
  tt: number;
}
const acc = (c: number) => (c === PALETTE.vang.hex || c === PALETTE.cam.hex ? 0xc8161d : 0xf2c230);
const NGU: Mau[] = ['do', 'xanh', 'trang', 'vang', 'tim', 'luc', 'den'];

export const ITEMS = {
  ngua40: { ten: 'Ngựa giấy 40 cm', nhom: 'Ngựa', ghiChu: 'Đủ yên cương, cờ, kiếm, lễ tiền trên lưng', size: [0.136, 0.4, 0.405], mau: NGU, make: (c, a) => horse({ color: c, accent: a }).build({ h: 0.4 }), giay: 13, tt: 6 },
  ngua60: { ten: 'Ngựa giấy 60 cm', nhom: 'Ngựa', ghiChu: 'Ngựa quan đương xứ trong lễ tạ đất', size: [0.203, 0.6, 0.607], mau: NGU, make: (c, a) => horse({ color: c, accent: a, big: true }).build({ h: 0.6 }), giay: 17, tt: 7 },
  ngua100: { ten: 'Ngựa giấy 1 m', nhom: 'Ngựa', ghiChu: 'Ngựa dâng đền phủ, khung tre bồi giấy', size: [0.338, 1, 1.012], mau: NGU, make: (c, a) => horse({ color: c, accent: a, big: true }).build({ h: 1 }), giay: 24, tt: 8 },
  muong: { ten: 'Mũ ông', nhom: 'Mũ, hia, áo', ghiChu: 'Có hai cánh chuồn', size: [0.456, 0.34, 0.239], mau: NGU, make: (c) => hat({ color: c, wings: true }).build({ h: 0.34 }), giay: 10, tt: 3 },
  muba: { ten: 'Mũ bà', nhom: 'Mũ, hia, áo', ghiChu: 'Không có cánh chuồn', size: [0.206, 0.22, 0.211], mau: NGU, make: (c) => hat({ color: c, wings: false }).build({ h: 0.22 }), giay: 9, tt: 3 },
  hia: { ten: 'Đôi hia', nhom: 'Mũ, hia, áo', ghiChu: 'Mũi cong, cổ cao 20 cm', size: [0.19, 0.2, 0.173], mau: NGU, make: (c) => boots({ color: c }).build({ h: 0.2 }), giay: 8, tt: 4 },
  bao: { ten: 'Áo bào', nhom: 'Mũ, hia, áo', ghiChu: 'Áo quan thêu rồng, sóng nước', size: [0.506, 0.45, 0.137], mau: NGU, make: (c, a) => garment({ kind: 'bao', color: c, accent: a }).build({ h: 0.45 }), gap: true, giay: 10, tt: 4 },
  aonam: { ten: 'Áo dài nam', nhom: 'Mũ, hia, áo', ghiChu: 'Kèm khăn đóng, quần trắng', size: [0.368, 0.46, 0.127], mau: ['lam', 'den', 'do', 'tim'], make: (c, a) => garment({ kind: 'nam', color: c, accent: a }).build({ h: 0.46 }), gap: true, giay: 10, tt: 4 },
  aonu: { ten: 'Áo dài nữ', nhom: 'Mũ, hia, áo', ghiChu: 'Kèm khăn vấn, quần trắng', size: [0.312, 0.46, 0.124], mau: ['nga', 'hong', 'tim', 'xanh'], make: (c) => garment({ kind: 'nu', color: c, accent: c === PALETTE.nga.hex ? 0xc8161d : 0xf2c230 }).build({ h: 0.46 }), gap: true, giay: 10, tt: 4 },
  hainam: { ten: 'Giày vải nam', nhom: 'Mũ, hia, áo', ghiChu: 'Một đôi, dài 18 cm', size: [0.152, 0.042, 0.18], mau: ['den', 'lam'], make: (c) => slippers({ color: c, lady: false }).build({ d: 0.18 }), giay: 6, tt: 4 },
  hainu: { ten: 'Hài nữ', nhom: 'Mũ, hia, áo', ghiChu: 'Một đôi, mũi cong, dài 16 cm', size: [0.127, 0.041, 0.16], mau: ['hong', 'do', 'tim'], make: (c) => slippers({ color: c, lady: true }).build({ d: 0.16 }), giay: 6, tt: 4 },
  aochungsinh: { ten: 'Áo chúng sinh', nhom: 'Mũ, hia, áo', ghiChu: 'Bó 20 bộ, mỗi bộ cao 18 cm', size: [0.52, 0.026, 0.258], make: () => spiritClothes().build({ w: 0.52 }), gap: true, giay: 8, tt: 4 },
  cachep: { ten: 'Cá chép giấy', nhom: 'Đồ dùng', ghiChu: 'Dài 32 cm, trên đế sóng nước', size: [0.118, 0.192, 0.32], mau: ['cam', 'vang', 'do'], make: (c) => carp({ color: c }).build({ d: 0.32 }), giay: 9, tt: 5 },
  tien: { ten: 'Tiền âm phủ', nhom: 'Tiền vàng', ghiChu: 'Sáu xấp', size: [0.338, 0.059, 0.095], make: () => paperStack({ kind: 'note', w: 0.16, d: 0.075, h: 0.016, n: 3, side: 2 }).build(), giay: 7, tt: 1 },
  vang: { ten: 'Lễ tiền vàng', nhom: 'Tiền vàng', ghiChu: 'Ba thếp vàng lá buộc dây đỏ', size: [0.208, 0.077, 0.151], make: () => paperStack({ kind: 'gold', w: 0.2, d: 0.14, h: 0.022, n: 3 }).build(), giay: 7, tt: 1 },
  vangthoi: { ten: 'Khay vàng thỏi', nhom: 'Tiền vàng', ghiChu: 'Mười thỏi xếp tháp', size: [0.312, 0.116, 0.212], make: () => ingotTray().build(), giay: 8, tt: 2 },
  vanghoa: { ten: 'Cây vàng hoa', nhom: 'Tiền vàng', ghiChu: 'Phên vàng cài hoa giấy, cao 29 cm', size: [0.324, 0.292, 0.085], mau: ['vang', 'do'], make: (c) => goldBundle({ red: c === PALETTE.do.hex }).build(), giay: 9, tt: 2 },
  nha: { ten: 'Nhà giấy', nhom: 'Đồ dùng', ghiChu: 'Hai tầng, có sân và cổng', size: [0.5, 0.454, 0.442], make: () => house().build(), giay: 20, tt: 9 },
  xemay: { ten: 'Xe máy giấy', nhom: 'Đồ dùng', ghiChu: 'Dài 80 cm', size: [0.283, 0.498, 0.8], mau: ['do', 'xanh', 'den'], make: (c) => motorbike({ color: c }).build({ d: 0.8 }), giay: 18, tt: 8 },
  cobay: { ten: 'Cò bay, ngựa chạy', nhom: 'Đồ dùng', ghiChu: 'Hai tờ tranh in, nét riêng của miền Nam', size: [0.436, 0.291, 0.087], make: () => cranePrint().build(), gap: true, giay: 6, tt: 5 },
  soten: { ten: 'Tờ ghi tên người nhận', nhom: 'Khác', ghiChu: 'Tên chỉ lưu trên máy của bạn', size: [0.16, 0.24, 0.102], make: (_c, _a, name) => nameSheet(name).build(), gap: true, giay: 5, tt: 0 },
  mia: { ten: 'Hai cây mía', nhom: 'Khác', ghiChu: 'Làm gậy và đòn gánh, hơ lửa chứ không đốt', size: [1.595, 0.155, 0.229], make: () => sugarcane().build(), dot: false, giay: 0, tt: 99 },
  gaomuoi: { ten: 'Gạo và muối', nhom: 'Khác', ghiChu: 'Không đốt, rải ra khi hóa xong', size: [0.234, 0.056, 0.124], make: () => riceSalt().build(), dot: false, giay: 0, tt: 99 },
} satisfies Record<string, ItemDef>;
export type ItemId = keyof typeof ITEMS;
export const item = (id: ItemId): ItemDef => ITEMS[id];
export const mauMacDinh = (id: ItemId): Mau | undefined => item(id).mau?.[0];
export const makeModel = (id: ItemId, mau?: Mau, name = ''): Model => { const q = mau ?? mauMacDinh(id), c = q ? PALETTE[q].hex : 0xffffff; return item(id).make(c, acc(c), name); };
export const cm = (m: number) => Math.round(m * 100);
export const sizeText = (id: ItemId) => { const [w, h, d] = item(id).size; return `${cm(w)} × ${cm(h)} × ${cm(d)} cm`; };
