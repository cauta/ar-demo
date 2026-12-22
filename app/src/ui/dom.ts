type Kid = Node | string | number | null | undefined | false;
type Attrs = Record<string, unknown>;
/** Tạo phần tử: h('button.chinh', { onclick }, 'Chữ') */
export function h<K extends keyof HTMLElementTagNameMap>(tag: K | `${K}.${string}`, attrs?: Attrs | null, ...kids: (Kid | Kid[])[]): HTMLElementTagNameMap[K] {
  const [t, ...cls] = tag.split('.'), e = document.createElement(t) as HTMLElementTagNameMap[K]; if (cls.length) e.className = cls.join(' ');
  for (const [k, v] of Object.entries(attrs ?? {})) { if (v == null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v as EventListener); else if (k === 'style') e.setAttribute('style', String(v)); else if (k in e && !k.startsWith('aria') && k !== 'role' && k !== 'list') (e as unknown as Attrs)[k] = v; else e.setAttribute(k, v === true ? '' : String(v)); }
  e.append(...kids.flat().filter((x): x is Node | string | number => x != null && x !== false).map((x) => (typeof x === 'number' ? String(x) : x))); return e;
}
/** Biểu tượng nét, vẽ riêng cho ứng dụng. */
const I: Record<string, string> = {
  lui: 'M15 5l-7 7 7 7', dong: 'M6 6l12 12M18 6L6 18', loa: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 010 6M18 6.5a7.6 7.6 0 010 11', tat: 'M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM16 9.5l5 5M21 9.5l-5 5', doi: 'M12 3v18M3 12h18M12 3L9.5 5.5M12 3l2.5 2.5M12 21l-2.5-2.5M12 21l2.5-2.5M3 12l2.5-2.5M3 12l2.5 2.5M21 12l-2.5-2.5M21 12l-2.5 2.5',
  thuoc: 'M3 16.5L16.5 3 21 7.5 7.5 21zM7 12.5l2 2M10 9.5l3 3M13 6.5l2 2', lua: 'M12 3c1 3.6 5.2 5.6 5.2 10.4A5.2 5.2 0 0112 19a5.2 5.2 0 01-5.2-5.4c0-2.2 1.2-3.4 2-4.8.5 1.3 1.2 1.9 2 2.2C10.600 8.500 10.800 5.600 12 3z', cong: 'M12 6v12M6 12h12', tru: 'M6 12h12', lap: 'M5 12a7 7 0 1 0 2.3-5.2M5 4.500v3.500h3.500',
};
export const icon = (n: keyof typeof I | string) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('class', 'bt'); const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', I[n]); s.append(p); return s; };
let timer = 0;
export function toast(msg: string, ms = 4200) { let t = document.getElementById('toast'); if (!t) { t = h('div', { id: 'toast', role: 'status' }); document.body.append(t); } t.textContent = msg; t.classList.add('hien'); clearTimeout(timer); timer = window.setTimeout(() => t!.classList.remove('hien'), ms); }
/** Tấm trượt từ dưới lên, dùng <dialog> để giữ tiêu điểm và phím Esc. */
export function sheet(title: string, body: Kid[], cls = ''): HTMLDialogElement {
  const d = h('dialog', { class: `tam ${cls}`, 'aria-label': title }, h('div.tam-dau', null, h('h2', null, title), h('button.tron.nhat', { type: 'button', 'aria-label': 'Đóng', onclick: () => d.close() }, icon('dong'))), h('div.tam-than', null, body)); d.className = `tam ${cls}`;
  d.addEventListener('click', (e) => { if (e.target === d) d.close(); }); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal(); return d;
}
export const ngayVN = (d: Date) => `${['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'][d.getDay()]}, ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
export const mm = (x: number) => (Math.ceil(x * 10 - 0.2) / 10).toLocaleString('vi-VN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
