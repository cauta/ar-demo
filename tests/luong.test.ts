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
  // khung nhỏ cho nhanh
  gl = N?.makeGL(98, 211) ?? null; if (gl) (gl as { canvas: object }).canvas = { width: 98, height: 211 }; if (N) env.canvas = N.makeCanvas;
  Object.assign(window, { innerWidth: 390, innerHeight: 844, scrollTo: () => {} }); HTMLCanvasElement.prototype.getContext = function (k: string) { return (k === 'webgl' ? gl : null) as never; } as never;
  // three tự tạo canvas phụ qua createElementNS: đưa cho nó canvas của @napi-rs
  const ns = document.createElementNS.bind(document); document.createElementNS = ((u: string, n: string) => (n === 'canvas' && N ? N.makeCanvas(1, 1) : ns(u, n))) as never;
  Object.defineProperty(HTMLCanvasElement, Symbol.hasInstance, { value: (x: { getContext?: unknown } | null) => typeof x?.getContext === 'function' });
  Object.defineProperty(HTMLCanvasElement.prototype, 'clientWidth', { get: () => 98 }); Object.defineProperty(HTMLCanvasElement.prototype, 'clientHeight', { get: () => 211 });
  HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) { this.setAttribute('open', ''); }; HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) { this.removeAttribute('open'); this.dispatchEvent(new Event('close')); };
  vi.stubGlobal('requestAnimationFrame', (f: FrameRequestCallback) => frames.push(f)); vi.stubGlobal('cancelAnimationFrame', () => { frames = []; });
  history.replaceState({}, '', '/?kiem-tra'); document.body.innerHTML = '<div id="app"></div>'; await import('../app/src/main.ts'); await nghi(20);
});
/** Chạy n khung hình, mỗi khung 1/30 giây. */
const run = (n: number) => { for (let i = 0; i < n; i++) { const f = frames; frames = []; (run as unknown as { t: number }).t = ((run as unknown as { t?: number }).t ?? performance.now()) + 33; f.forEach((g) => g((run as unknown as { t: number }).t)); } };

describe('đi hết một lượt', () => {
  it('màn chọn có bảy bộ và phần tự chọn, bộ sắp tới đứng đầu', () => { expect(all('.the').length).toBe(8); expect(all('.the h2').map((x) => x.textContent)).toContain('Lễ tạ đất'); expect($('.the-dip').textContent).toMatch(/Còn \d+ ngày|Hôm nay|Ngày mai/); });
  it('mở bộ ông Táo, đổi kiểu miền', async () => {
    (all('.the').find((x) => x.textContent!.includes('Táo')) as HTMLElement).click(); expect($('.bang h2').textContent).toBe('Tiễn ông Công ông Táo'); expect($('.bang .so').textContent).toMatch(/^15 món · chỗ trống 1,[678] × 2,\d m · thùng Ø50 cm$/);
    btn('Miền Trung')!.click(); expect($('.bang .so').textContent).toMatch(/^5 món/); expect($('.nha')).toHaveProperty('hidden', true);
  });
  it('sửa món: thêm ngựa một mét thì chuyển sang bồn gạch', () => {
    btn('Thêm bớt món, đổi màu, chỗ hóa')!.click(); (all('.kho-luoi button').find((b) => b.textContent === 'Ngựa giấy 1 m') as HTMLElement).click(); expect($('.bang .so').textContent).toMatch(/^6 món.*bồn gạch/); expect(all('.ghi').map((x) => x.textContent).join()).toContain('không lọt miệng thùng'); expect((all('dialog .doan button')[0] as HTMLButtonElement).disabled).toBe(true);
    const row = all('.mon').find((x) => x.textContent!.includes('Ngựa giấy 1 m'))!; (row.querySelector('[aria-label^="Bớt"]') as HTMLElement).click(); expect($('.bang .so').textContent).toMatch(/^5 món.*thùng Ø50/); $<HTMLButtonElement>('dialog [aria-label="Đóng"]').click();
  });
  it('hóa hết bộ, kết lễ rồi bày lại', async (c) => {
    if (!gl) { c.skip(); return; } const s = hv().stage; expect(s.offerings.length).toBe(5); btn('Hóa tại đây')!.click(); expect($('.san').dataset.man).toBe('hoa'); run(3); btn('Hóa lần lượt')!.click(); run(60); expect(s.progress.dangChay + s.progress.daHoa).toBeGreaterThan(0); expect(btn('Tạm dừng')).toBeTruthy();
    let max = 0; for (let i = 0; i < 90 && s.progress.daHoa < 5; i++) { run(30); max = Math.max(max, s.fire.count); } expect(s.progress).toEqual({ tong: 5, daHoa: 5, dangChay: 0 }); expect(max).toBeGreaterThan(20); expect($('.tin').textContent).toContain('Lễ đã hóa xong');
    btn('Vẩy rượu')!.click(); run(10); expect($('.tin').textContent).toContain('đã trọn'); btn('Bày lại')!.click(); expect(s.progress).toEqual({ tong: 5, daHoa: 0, dangChay: 0 }); expect(btn('Hóa lần lượt')).toBeTruthy();
  });
  it('bám sàn (8th Wall giả lập): chờ đo xong mới hiện, đặt đúng chỗ, hóa rồi thoát', async (c) => {
    if (!gl) { c.skip(); return; } const s = hv().stage; let mod: Record<string, (x: unknown) => void> = {}; const log: string[] = [];
    const cv = $<HTMLCanvasElement>('#arcv'); Object.assign(window, { XR8: { loadChunk: async (n: string) => { log.push(n); }, run: () => { log.push('run'); mod.onStart({ canvas: cv, canvasWidth: 98, canvasHeight: 211, GLctx: gl }); }, stop: () => log.push('stop'), addCameraPipelineModules: (m: { name?: string }[]) => { mod = m.find((x) => x.name === 'hoa-vang') as never; }, clearCameraPipelineModules: () => {}, GlTextureRenderer: { pipelineModule: () => ({}) }, XrController: { pipelineModule: () => ({}), configure: (o: { scale: string }) => log.push(o.scale), updateCameraProjectionMatrix: () => {} }, XrConfig: { device: () => ({ ANY: 'any' }) } } });
    const { PerspectiveCamera, Quaternion, Euler } = await import('three'), P = new PerspectiveCamera(60, 780 / 1688, 0.01, 60), q = new Quaternion().setFromEuler(new Euler(-0.6, 0, 0)), frame = (n: number, status: string, reason = '') => { for (let i = 0; i < n; i++) { mod.onUpdate({ processCpuResult: { reality: { rotation: q, position: { x: 0, y: 1.4, z: 0 }, intrinsics: P.projectionMatrix.elements, trackingStatus: status, trackingReason: reason } } }); mod.onRender({}); } };
    $<HTMLButtonElement>('[aria-label="Quay lại"]').click(); btn('Bày ra phòng bạn')!.click(); await nghi(60); expect(log).toEqual(['slam', 'absolute', 'run']);
    frame(3, 'LIMITED', 'INITIALIZING'); expect(s.root.visible).toBe(false); expect($('.huong').hidden).toBe(false); expect(btn('Đặt ở đây')!.disabled).toBe(true);
    frame(60, 'NORMAL'); expect(s.root.visible).toBe(true); expect($('.huong').hidden).toBe(true); const l = s.layout!, near = s.root.position.z + l.need.d / 2; expect(near).toBeLessThan(-0.7); expect(near).toBeGreaterThan(-3.3); expect(s.root.position.y).toBe(0); expect(s.root.scale.x).toBe(1); expect(Math.abs(Math.sin(s.root.rotation.y))).toBeLessThan(0.05);
    btn('Đặt ở đây')!.click(); expect($('.san').dataset.man).toBe('hoa'); const z = s.root.position.z; btn('Hóa lần lượt')!.click(); frame(20, 'NORMAL'); expect(s.progress.dangChay).toBeGreaterThan(0); expect(s.root.position.z).toBe(z);
    $<HTMLButtonElement>('[aria-label="Quay lại"]').click(); expect(log.at(-1)).toBe('stop'); expect($('.san').dataset.man).toBe('bay'); expect(s.root.position.z).toBe(0); expect(s.progress.dangChay).toBe(0); delete (window as { XR8?: unknown }).XR8;
  });
  it('không mở được AR thì lùi về xem 3D và báo rõ', async (c) => {
    if (!gl) { c.skip(); return; } const add = document.head.append.bind(document.head); document.head.append = ((s: HTMLScriptElement) => { add(document.createComment('8w')); setTimeout(() => s.onerror?.(new Event('error') as never), 5); }) as never;
    expect($('.san').dataset.man).toBe('bay'); btn('Bày ra phòng bạn')!.click(); expect($('.san').dataset.man).toBe('dat'); await nghi(80); expect($('.san').dataset.man).toBe('bay'); expect($('#toast').textContent).toContain('chế độ xem 3D');
  });
  it('iPhone: có bước cho phép con quay, bị từ chối thì nói rõ, được phép mới vào', async (c) => {
    if (!gl) { c.skip(); return; } let tra = 'denied', hoi = 0; const E = class extends Event { static requestPermission() { hoi++; return Promise.resolve(tra); } }; Object.assign(window, { DeviceOrientationEvent: E, DeviceMotionEvent: E });
    const cam = { getTracks: () => [{ stop() {} }] }; Object.defineProperty(navigator, 'mediaDevices', { configurable: true, value: { getUserMedia: async () => cam } }); HTMLMediaElement.prototype.play = async () => {};
    btn('Bày ra phòng bạn')!.click(); expect($('dialog h2').textContent).toBe('Cho phép cảm biến'); expect($('.san').dataset.man).toBe('bay'); expect(hoi).toBe(0);
    btn('Cho phép và bày lễ')!.click(); expect(hoi).toBe(2); /* gọi ngay trong lần chạm */ await nghi(10); expect($('.quyen li').textContent).toContain('bị từ chối'); expect($('dialog .ghi').textContent).toContain('Đóng hẳn trình duyệt'); expect($('.san').dataset.man).toBe('bay');
    tra = 'granted'; btn('Đứng yên, chỉ dùng con quay')!.click(); await nghi(10); expect($('.quyen li').textContent).toContain('đang chờ tín hiệu'); const tin = (b: number) => window.dispatchEvent(Object.assign(new Event('deviceorientation'), { alpha: 10, beta: b, gamma: 0 })); tin(60); await nghi(20);
    expect(document.querySelector('dialog')).toBeNull(); expect($('.san').dataset.man).toBe('dat'); const v = hv().view, x0 = v.cam.quaternion.x; for (let i = 0; i < 12; i++) { tin(40); run(1); } expect(v.lock).toBe(true); expect(Math.abs(v.cam.quaternion.x - x0)).toBeGreaterThan(0.05); expect(btn('Đặt ở đây')!.disabled).toBe(false);
    $<HTMLButtonElement>('[aria-label="Quay lại"]').click(); expect($('.san').dataset.man).toBe('bay'); expect(v.lock).toBe(false);
  });
});
