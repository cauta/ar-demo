/** Bảng dưới của màn bày lễ: kiểu vùng miền, danh sách món, chỗ hóa, nút vào AR. */
import { h, icon, mm, sheet, toast } from './dom.ts';
import { ITEMS, PALETTE, item, mauMacDinh, sizeText, type ItemId, type Mau, type Nhom } from '../data/items.ts';
import type { BoLe, Mon } from '../data/sets.ts';
import { VESSELS, arrange, fits, type VesselId } from '../scene/layout.ts';

export const MAX = 24;
export interface Choice { bo: BoLe | null; kieu: string; mon: Mon[]; ten: string; cho: VesselId }
export interface Panel { el: HTMLElement; update(c: Choice): void }
export const tongMon = (mon: Mon[]) => mon.reduce((a, x) => a + x.n, 0);
export const anhMon = (id: ItemId, mau?: Mau) => `./img/mon-${id}${mau && mau !== mauMacDinh(id) ? `-${mau}` : ''}.webp`;
const NHOM: Nhom[] = ['Ngựa', 'Mũ, hia, áo', 'Tiền vàng', 'Đồ dùng', 'Khác'];

export function panel(on: { kieu(id: string): void; mon(m: Mon[]): void; ten(s: string): void; cho(v: VesselId): void; ar(): void; hoa(): void }): Panel {
  const ten = h('h2'), mo = h('p.mo'), kieu = h('div.doan', { role: 'group', 'aria-label': 'Kiểu bộ lễ' }), so = h('p.so'), el = h('section.bang', { 'aria-label': 'Bộ lễ' }, h('div.bang-chu', null, ten, mo), kieu, so,
    h('div.nut-hang', null, h('button.chinh', { type: 'button', onclick: () => on.ar() }, 'Bày ra phòng bạn'), h('button.phu', { type: 'button', onclick: () => on.hoa() }, 'Hóa tại đây')), h('button.chu.sua', { type: 'button', onclick: () => editor() }, 'Thêm bớt món, đổi màu, chỗ hóa'));
  let c: Choice;
  function editor() {
    const list = h('div.mon-ds'), kho = h('div'), noi = h('div.doan', { role: 'group', 'aria-label': 'Chỗ hóa' }), noiGhi = h('p.ghi'), tong = h('p.ghi');
    const change = (m: Mon[]) => { if (tongMon(m) > MAX) { toast(`Mỗi lần bày tối đa ${MAX} món để máy chạy mượt.`); return; } on.mon(m); draw(); };
    const row = (x: Mon, i: number) => { const it = item(x.id), set = (n: number) => change(n <= 0 ? c.mon.filter((_, j) => j !== i) : c.mon.map((y, j) => (j === i ? { ...y, n } : y)));
      return h('div.mon', null, h('img', { src: anhMon(x.id, x.mau), alt: '', width: 56, height: 56 }), h('div.mon-chu', null, h('b', null, it.ten), h('span', null, sizeText(x.id)),
        it.mau && it.mau.length > 1 ? h('label.mau', null, h('i', { style: `background:#${PALETTE[x.mau ?? it.mau[0]].hex.toString(16).padStart(6, '0')}` }), h('select', { 'aria-label': `Màu ${it.ten}`, onchange: (e: Event) => change(c.mon.map((y, j) => (j === i ? { ...y, mau: (e.target as HTMLSelectElement).value as Mau } : y))) }, it.mau.map((m) => h('option', { value: m, selected: m === (x.mau ?? it.mau![0]) }, PALETTE[m].ten)))) : null),
        h('div.buoc', null, h('button.tron.nhat', { type: 'button', 'aria-label': `Bớt ${it.ten}`, onclick: () => set(x.n - 1) }, icon('tru')), h('output', null, x.n), h('button.tron.nhat', { type: 'button', 'aria-label': `Thêm ${it.ten}`, onclick: () => set(x.n + 1) }, icon('cong')))); };
    const draw = () => {
      list.replaceChildren(...c.mon.filter((x) => x.id !== 'soten').map((x) => row(x, c.mon.indexOf(x)))); if (!list.childElementCount) list.append(h('p.ghi', null, 'Chưa có món nào. Chọn trong kho bên dưới.'));
      const l = arrange(c.mon, c.cho); tong.textContent = `${tongMon(c.mon)} món, cần chỗ trống khoảng ${mm(l.need.w)} × ${mm(l.need.d)} m.`;
      const kho_ = c.mon.filter((x) => !fits(x.id, 'thung')).map((x) => item(x.id).ten.toLowerCase());
      noi.replaceChildren(...(['thung', 'bon'] as const).map((v) => h('button', { type: 'button', 'aria-pressed': String(c.cho === v), disabled: v === 'thung' && kho_.length > 0, onclick: () => { on.cho(v); draw(); } }, h('b', null, VESSELS[v].ten), h('span', null, VESSELS[v].mo))));
      noiGhi.textContent = kho_.length ? `Phải dùng bồn gạch vì ${[...new Set(kho_)].join(', ')} không lọt miệng thùng.` : 'Mọi món đều lọt miệng thùng.';
    };
    kho.append(...NHOM.map((n) => h('section.kho', null, h('h4', null, n), h('div.kho-luoi', null, (Object.keys(ITEMS) as ItemId[]).filter((i) => item(i).nhom === n && i !== 'soten').map((i) => h('button', { type: 'button', title: item(i).ghiChu, onclick: () => { const j = c.mon.findIndex((x) => x.id === i && (x.mau ?? mauMacDinh(i)) === mauMacDinh(i)); change(j >= 0 ? c.mon.map((x, k) => (k === j ? { ...x, n: x.n + 1 } : x)) : [...c.mon, { id: i, mau: mauMacDinh(i), n: 1 }]); toast(`Đã thêm ${item(i).ten.toLowerCase()}`, 1400); } }, h('img', { src: anhMon(i), alt: '', width: 72, height: 72, loading: 'lazy' }), h('span', null, item(i).ten)))))));
    const inp = h('input', { type: 'text', maxLength: 40, value: c.ten, placeholder: 'Ví dụ: Cụ Nguyễn Văn An', autocomplete: 'off', onchange: (e: Event) => { on.ten((e.target as HTMLInputElement).value.trim()); draw(); } });
    draw(); sheet('Sửa bộ lễ', [tong, list, h('section.muc', null, h('h3', null, 'Chỗ hóa'), noi, noiGhi), h('section.muc', null, h('h3', null, 'Người nhận'), h('label.ten', null, inp), h('p.ghi', null, 'Có tên thì bày thêm một tờ ghi tên. Tên chỉ lưu trên máy này.')), h('section.muc', null, h('h3', null, 'Kho vàng mã'), kho)], 'cao');
  }
  return { el, update(x) {
    c = x; const v = x.bo?.bienThe.find((b) => b.id === x.kieu), l = arrange(x.mon, x.cho); ten.textContent = x.bo?.ten ?? 'Bộ tự chọn'; mo.textContent = v?.mo || x.bo?.mo || 'Mở phần bên dưới để thêm món vào chiếu.';
    kieu.hidden = !x.bo || x.bo.bienThe.length < 2; kieu.replaceChildren(...(x.bo?.bienThe ?? []).map((b) => h('button', { type: 'button', 'aria-pressed': String(b.id === x.kieu), onclick: () => on.kieu(b.id) }, b.ten)));
    so.textContent = `${tongMon(x.mon)} món · chỗ trống ${mm(l.need.w)} × ${mm(l.need.d)} m · ${VESSELS[x.cho].ten.toLowerCase()} ${VESSELS[x.cho].ngan}`;
    for (const b of el.querySelectorAll<HTMLButtonElement>('.nut-hang button')) b.disabled = x.mon.length === 0;
  } };
}
