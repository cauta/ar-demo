/** Màn chọn bộ lễ. */
import { h, ngayVN, sheet } from './dom.ts';
import { SETS, monCua, sapToi, type BoLe } from '../data/sets.ts';
import { PALETTE } from '../data/items.ts';
import { NGUON, TUC_LE } from '../data/tuc-le.ts';

export const anhBo = (id: string, v: string) => `./img/bo-${id}-${v}.webp`;
const conLai = (n: number) => (n === 0 ? 'Hôm nay' : n === 1 ? 'Ngày mai' : `Còn ${n} ngày`);

export function home(open: (id: string) => void): HTMLElement {
  const now = new Date(), next = SETS.map((b) => ({ b, s: sapToi(b, now) })).filter((x) => x.s).sort((a, b) => a.s!.con - b.s!.con)[0] as { b: BoLe; s: NonNullable<ReturnType<typeof sapToi>> };
  const order = [next.b, ...SETS.filter((b) => b !== next.b)];
  const card = (b: BoLe) => {
    const s = sapToi(b, now), v = b.bienThe[0], n = monCua(b, v.id, now).reduce((a, x) => a + x.n, 0), first = b === next.b;
    return h('a.the', { href: `#/${b.id}`, style: `--nen:${b.nen};--muc:${b.muc}`, onclick: (e: Event) => { e.preventDefault(); open(b.id); } },
      h('div.the-chu', null, h('p.the-dip', null, first ? `${conLai(s!.con)} · ${ngayVN(s!.ngay)}` : s ? `${b.dip} · ${ngayVN(s.ngay).replace(/^.*?, /, '')}` : b.dip), h('h2', null, b.ten), h('p.the-mo', null, b.mo),
        first && b.id === 'ong-tao' ? h('p.the-mau', null, h('i', { style: `background:#${PALETTE[s!.mau].hex.toString(16).padStart(6, '0')}` }), `Năm ${s!.nam}, hành ${s!.hanh}: mũ áo màu ${PALETTE[s!.mau].ten}`) : null),
      h('img', { src: anhBo(b.id, v.id), alt: `Bộ ${b.ten} bày trên chiếu`, width: 720, height: 460, loading: first ? 'eager' : 'lazy', decoding: 'async' }),
      h('p.the-so', null, b.bienThe.length > 1 ? `${n} món · ${b.bienThe.length} kiểu: ${b.bienThe.map((x) => x.ten.replace('Miền ', '')).join(', ')}` : `${n} món`));
  };
  return h('main.nha', null,
    h('header.dau', null, h('h1', null, 'Hóa Vàng'), h('button.chu', { type: 'button', onclick: tucLe }, 'Tục lệ')),
    h('p.dan', null, 'Chọn một bộ, bày ra đúng cỡ thật trước mặt bạn, rồi hóa.'),
    h('div.ds', null, order.map(card),
      h('a.the.tu-chon', { href: '#/tu-chon', onclick: (e: Event) => { e.preventDefault(); open('tu-chon'); } }, h('div.the-chu', null, h('h2', null, 'Tự chọn từng món'), h('p.the-mo', null, 'Ngựa, mũ áo, nhà, xe, tiền vàng: ghép bộ theo nếp nhà bạn.')), h('div.hang-mon', { 'aria-hidden': 'true' }, ['ngua40', 'bao', 'nha', 'cachep', 'xemay', 'vanghoa'].map((i) => h('img', { src: `./img/mon-${i}.webp`, alt: '', width: 96, height: 96, loading: 'lazy' }))))),
    h('footer.chan', null, h('p', null, 'Bộ lễ ở đây là gợi ý từ sách báo và chợ hàng mã. Nhà nào có nếp riêng, cứ theo nếp nhà.')));
}
export function tucLe() {
  sheet('Tục lệ và nguồn', [...TUC_LE.map(([t, p]) => h('section.muc', null, h('h3', null, t), h('p', null, p))), h('section.muc', null, h('h3', null, 'Nguồn tham khảo'), h('ul.nguon', null, NGUON.map(([t, u]) => h('li', null, h('a', { href: u, target: '_blank', rel: 'noopener' }, t))))),
    h('section.muc', null, h('h3', null, 'Phần mềm dùng trong trang'), h('p', null, 'Bám sàn: 8th Wall Engine © 2026 Niantic Spatial, Inc., cung cấp nguyên trạng, không kèm bảo hành (', h('a', { href: 'https://github.com/8thwall/engine/blob/main/LICENSE', target: '_blank', rel: 'noopener' }, 'giấy phép'), '). Dựng hình: three.js (MIT). Chữ: Phudu và Be Vietnam Pro (OFL).'))]);
}
