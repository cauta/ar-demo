// @vitest-environment jsdom
/** Đi hết một lượt như người dùng: chọn bộ, sửa món, hóa hết, kết lễ, bày lại. Dùng WebGL thật khi có màn hình ảo (xvfb). */
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { env } from '../app/src/models/paint.ts';

type HV = { stage: import('../app/src/scene/stage.ts').Stage; view: import('../app/src/ar/view3d.ts').View3D; choice: import('../app/src/ui/bo.ts').Choice };
const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!, all = (s: string) => [...document.querySelectorAll<HTMLElement>(s)];
const btn = (t: string) => all('button').find((b) => b.textContent?.trim() === t && !b.closest('[hidden]')) as HTMLButtonElement | undefined, hv = () => (window as unknown as { hv: HV }).hv;
const nghi = (ms = 0) => new Promise((r) => setTimeout(r, ms));
let gl: object | null = null, frames: FrameRequestCallback[] = [];

beforeAll(async () => {
  const N = (await import(/* @vite-ignore */ '../tools/node-gl.mjs' as string).catch((e) => { console.warn('Bỏ phần WebGL:', String(e).slice(0, 200)); return null; })) as { makeGL(w: number, h: number): object | null; makeCanvas(w: number, h: number): HTMLCanvasElement } | null;
  gl = N?.makeGL(390, 844) ?? null; if (N) env.canvas = N.makeCanvas;
  Object.assign(window, { innerWidth: 390, innerHeight: 844, scrollTo: () => {} }); HTMLCanvasElement.prototype.getContext = function (k: string) { return (k === 'webgl' ? gl : null) as never; } as never;
  // three tự tạo canvas phụ qua createElementNS: đưa cho nó canvas của @napi-rs
  const ns = document.createElementNS.bind(document); document.createElementNS = ((u: string, n: string) => (n === 'canvas' && N ? N.makeCanvas(1, 1) : ns(u, n))) as never;
  Object.defineProperty(HTMLCanvasElement, Symbol.hasInstance, { value: (x: { getContext?: unknown } | null) => typeof x?.getContext === 'function' });
  Object.defineProperty(HTMLCanvasElement.prototype, 'clientWidth', { get: () => 390 }); Object.defineProperty(HTMLCanvasElement.prototype, 'clientHeight', { get: () => 844 });
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.setAttribute('open', ''); }; HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.removeAttribute('open'); this.dispatchEvent(new Event('close')); };
  vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => frames.push(f)); vi.stubGlobal('cancelAnimationFrame', () => { frames = []; });
  history.replaceState({}, '', '/?kiem-tra'); document.body.innerHTML = '<div id="app"></div>'; await import('../app/src/main.ts'); await nghi(20);
});
/** Chạy n khung hình, mỗi khung 1/30 giây. */
const run = (n: number) => { for (let i = 0; i < n; i++) { const f = frames; frames = []; (run as unknown as { t: number }).t = ((run as unknown as { t?: number }).t ?? performance.now()) + 33; f.forEach((g) => g((run as unknown as { t: number }).t)); } };

describe('đi hết một lượt', () => {
  it('màn chọn có bảy bộ và phần tự chọn, bộ sắp tới đứng đầu', () => { expect(all('.the').length).toBe(8); expect(all('.the h2').map((x) => x.textContent)).toContain('Lễ tạ đất'); expect($('.the-dip').textContent).toMatch(/Còn \d+ ngày|Hôm nay|Ngày mai/); });
  it('mở bộ ông Táo, đổi kiểu miền', async () => {
    (all('.the').find((x) => x.textContent!.includes('Táo')) as HTMLElement).click(); expect($('.bang h2').textContent).toBe('Tiễn ông Công ông Táo'); expect($('.bang .so').textContent).toMatch(/^15 món · chỗ trống 1,[678] × 2,\d m · thùng hóa vàng Ø50 cm$/);
    btn('Miền Trung')!.click(); expect($('.bang .so').textContent).toMatch(/^5 món/); expect($('.nha')).toHaveProperty('hidden', true);
  });
  it('sửa món: thêm ngựa một mét thì chuyển sang bồn gạch', () => {
    btn('Thêm bớt món, đổi màu, chỗ hóa')!.click(); (all('.kho-luoi button').find((b) => b.textContent === 'Ngựa giấy 1 m') as HTMLElement).click(); expect($('.bang .so').textContent).toMatch(/^6 món.*bồn gạch/); expect(all('.ghi').map((x) => x.textContent).join()).toContain('không lọt miệng thùng'); expect((all('dialog .doan button')[0] as HTMLButtonElement).disabled).toBe(true);
    const row = all('.mon').find((x) => x.textContent!.includes('Ngựa giấy 1 m'))!; (row.querySelector('[aria-label^="Bớt"]') as HTMLElement).click(); expect($('.bang .so').textContent).toMatch(/^5 món.*thùng/); $<HTMLButtonElement>('dialog [aria-label="Đóng"]').click();
  });
  it('hóa hết bộ, kết lễ rồi bày lại', async (c) => {
    if (!gl) { c.skip(); return; } const s = hv().stage; expect(s.offerings.length).toBe(5); btn('Hóa tại đây')!.click(); expect($('.san').dataset.man).toBe('hoa'); run(3); btn('Hóa lần lượt')!.click(); run(60); expect(s.progress.dangChay + s.progress.daHoa).toBeGreaterThan(0); expect(btn('Tạm dừng')).toBeTruthy();
    let max = 0; for (let i = 0; i < 90 && s.progress.daHoa < 5; i++) { run(30); max = Math.max(max, s.fire.count); } expect(s.progress).toEqual({ tong: 5, daHoa: 5, dangChay: 0 }); expect(max).toBeGreaterThan(20); expect($('.tin').textContent).toContain('Lễ đã hóa xong');
    btn('Vẩy rượu')!.click(); run(10); expect($('.tin').textContent).toContain('đã trọn'); btn('Bày lại')!.click(); expect(s.progress).toEqual({ tong: 5, daHoa: 0, dangChay: 0 }); expect(btn('Hóa lần lượt')).toBeTruthy();
  });
  it('không mở được AR thì lùi về xem 3D và báo rõ', async (c) => {
    if (!gl) { c.skip(); return; } const add = document.head.append.bind(document.head); document.head.append = ((s: HTMLScriptElement) => { add(document.createComment('8w')); setTimeout(() => s.onerror?.(new Event('error') as never), 5); }) as never;
    $<HTMLButtonElement>('[aria-label="Quay lại"]').click(); expect($('.san').dataset.man).toBe('bay'); btn('Bày ra phòng bạn')!.click(); expect($('.san').dataset.man).toBe('dat'); await nghi(80); expect($('.san').dataset.man).toBe('bay'); expect($('#toast').textContent).toContain('chế độ xem 3D');
  });
});
