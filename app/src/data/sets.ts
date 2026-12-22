/** Các bộ lễ theo dịp. Tục mỗi vùng, mỗi nhà một khác: đây là bộ gợi ý, người dùng thêm bớt được. */
import type { ItemId, Mau } from './items.ts';
import { canChi, napAm, nextLunar, toLunar, type Hanh } from './amlich.ts';

export interface Mon { id: ItemId; mau?: Mau; n: number }
export interface BienThe { id: string; ten: string; mo: string; mon: (mau: Mau) => Mon[] }
export interface BoLe {
  id: string; ten: string; dip: string; mo: string;
  /** ngày âm lịch, nếu có ngày cố định */
  am?: [ngay: number, thang: number];
  nen: string; muc: string;
  bienThe: BienThe[];
  /** nghi thức kết: vẩy rượu hoặc rải gạo muối */
  ket: 'ruou' | 'gao';
  /** lời nhắc thứ tự khi hóa */
  nhac: string;
  ten_nhan?: boolean;
}
export const HANH_MAU: Record<Hanh, Mau> = { Kim: 'vang', Mộc: 'trang', Thủy: 'xanh', Hỏa: 'do', Thổ: 'den' };
const m = (id: ItemId, n = 1, mau?: Mau): Mon => (mau ? { id, n, mau } : { id, n });
const chung = (mon: Mon[]): BienThe[] => [{ id: 'chung', ten: '', mo: '', mon: () => mon }];

export const SETS: BoLe[] = [
  {
    id: 'ong-tao', ten: 'Tiễn ông Công ông Táo', dip: '23 tháng Chạp', am: [23, 12], nen: '#c8372d', muc: '#fff3d6', ket: 'ruou', nhac: 'Hóa xong lễ trước giờ Ngọ ngày 23 là nếp của nhiều nhà.',
    mo: 'Mũ, áo, hia cho ba vị Táo quân và cá chép làm ngựa về trời.',
    bienThe: [
      { id: 'bac', ten: 'Miền Bắc', mo: 'Hai mũ ông, một mũ bà, đủ áo, hia và ba cá chép.', mon: (c) => [m('muong', 2, c), m('muba', 1, c), m('bao', 3, c), m('hia', 3, c), m('cachep', 3), m('vang', 2), m('tien')] },
      { id: 'trung', ten: 'Miền Trung', mo: 'Một ngựa giấy đủ yên cương, không kèm mũ áo.', mon: (c) => [m('ngua40', 1, c), m('vang', 2), m('vangthoi'), m('tien')] },
      { id: 'nam', ten: 'Miền Nam', mo: 'Mũ, áo, hia và hai tờ cò bay, ngựa chạy.', mon: (c) => [m('muong', 1, c), m('bao', 1, c), m('hia', 1, c), m('cobay'), m('vang', 2), m('tien')] },
    ],
  },
  {
    id: 'tet', ten: 'Hóa vàng Tết', dip: 'Mùng 3 tháng Giêng', am: [3, 1], nen: '#e8a51d', muc: '#4a1408', ket: 'ruou', nhac: 'Phần của gia thần hóa trước, của gia tiên hóa sau.', ten_nhan: true,
    mo: 'Tiễn ông bà sau ba ngày Tết: quần áo, tiền vàng và hai cây mía làm gậy.',
    bienThe: chung([m('aonam'), m('aonu'), m('hainam'), m('hainu'), m('vanghoa', 1, 'vang'), m('vangthoi', 2), m('vang', 2), m('tien', 2), m('mia')]),
  },
  {
    id: 'vu-lan', ten: 'Rằm tháng Bảy gia tiên', dip: 'Rằm tháng Bảy', am: [15, 7], nen: '#6a2c91', muc: '#fff0d2', ket: 'ruou', nhac: 'Ghi tên người nhận để lễ không lẫn.', ten_nhan: true,
    mo: 'Quần áo, xe và tiền vàng gửi ông bà, cha mẹ đã khuất.',
    bienThe: chung([m('aonam'), m('aonu'), m('hainam'), m('hainu'), m('xemay'), m('vangthoi'), m('vang', 2), m('tien', 2)]),
  },
  {
    id: 'chung-sinh', ten: 'Cúng chúng sinh', dip: 'Tháng Bảy, thường trước rằm', am: [14, 7], nen: '#2f7a4d', muc: '#fdf3d4', ket: 'gao', nhac: 'Lễ này bày ngoài sân, hóa sau cùng rồi rải gạo muối.',
    mo: 'Hai bó áo giấy nhiều màu, tiền lẻ, vàng, gạo và muối cho cô hồn.',
    bienThe: chung([m('aochungsinh', 2), m('tien', 3), m('vang', 5), m('gaomuoi')]),
  },
  {
    id: 'ta-dat', ten: 'Lễ tạ đất', dip: 'Tháng Hai, tháng Tám hoặc cuối năm', nen: '#8d5a2b', muc: '#fff1cf', ket: 'ruou', nhac: 'Năm ngựa ứng với năm phương.',
    mo: 'Năm ngựa ngũ phương, một ngựa đỏ lớn, mũ, hia, cờ và kiếm.',
    bienThe: chung([m('ngua60', 1, 'do'), m('ngua40', 1, 'xanh'), m('ngua40', 1, 'do'), m('ngua40', 1, 'vang'), m('ngua40', 1, 'trang'), m('ngua40', 1, 'tim'), m('muong', 1, 'do'), m('bao', 1, 'do'), m('hia', 1, 'do'), m('vanghoa', 1, 'do'), m('vang', 4)]),
  },
  {
    id: 'gio', ten: 'Giỗ, 49 ngày, 100 ngày', dip: 'Theo ngày giỗ của gia đình', nen: '#2b3f73', muc: '#f7ecd2', ket: 'ruou', nhac: 'Ghi tên người nhận lên tờ sớ trước khi hóa.', ten_nhan: true,
    mo: 'Nhà, quần áo và tiền vàng gửi người vừa khuất.',
    bienThe: [
      { id: 'ong', ten: 'Gửi ông', mo: 'Áo dài khăn đóng, giày vải, nhà giấy.', mon: () => [m('nha'), m('aonam', 2, 'lam'), m('hainam'), m('vangthoi'), m('vang', 2), m('tien', 2)] },
      { id: 'ba', ten: 'Gửi bà', mo: 'Áo dài khăn vấn, hài, nhà giấy.', mon: () => [m('nha'), m('aonu', 1, 'nga'), m('aonu', 1, 'hong'), m('hainu'), m('vangthoi'), m('vang', 2), m('tien', 2)] },
    ],
  },
  {
    id: 'den-phu', ten: 'Dâng ngựa đền phủ', dip: 'Đầu năm, ngày tiệc đền', nen: '#d9861c', muc: '#421206', ket: 'ruou', nhac: 'Ngựa lớn cần chỗ hóa rộng, thoáng.',
    mo: 'Ngựa vàng cao một mét cùng bộ mũ, áo, hia dâng ông Hoàng Mười.',
    bienThe: chung([m('ngua100', 1, 'vang'), m('muong', 1, 'vang'), m('bao', 1, 'vang'), m('hia', 1, 'vang'), m('vanghoa', 2, 'vang'), m('vangthoi'), m('vang', 3)]),
  },
];

export interface SapToi { ngay: Date; con: number; hanh?: Hanh; nam?: string; mau: Mau }
/** Ngày dương sắp tới của bộ lễ, và màu năm (với lễ ông Táo). */
export function sapToi(b: BoLe, from = new Date()): SapToi | null {
  if (!b.am) return null;
  const x = nextLunar(b.am[0], b.am[1], from), h = napAm(x.lunar.y);
  return { ngay: x.date, con: x.inDays, hanh: h, nam: canChi(x.lunar.y), mau: HANH_MAU[h] };
}
export const mauNam = (from = new Date()): Mau => sapToi(SETS[0], from)?.mau ?? 'do';
export const monCua = (b: BoLe, v: string, from = new Date()): Mon[] => (b.bienThe.find((x) => x.id === v) ?? b.bienThe[0]).mon(mauNam(from)).map((x) => ({ ...x }));
export { toLunar };
