/**
 * Quyền dùng cảm biến chuyển động (con quay). iPhone chỉ hiện hộp hỏi khi trang gọi requestPermission ngay trong một lần chạm.
 * Nếu người dùng từng từ chối, iPhone trả lời "denied" ngay mà không hỏi lại, nên phải nói ra chứ không được bỏ qua im lặng.
 */
type Hoi = { requestPermission?(): Promise<string> };
export type Quyen = 'duoc' | 'tu-choi';
const loai = () => [window.DeviceOrientationEvent, window.DeviceMotionEvent].filter((E) => typeof (E as unknown as Hoi | undefined)?.requestPermission === 'function') as unknown as Required<Hoi>[];
let daCho = false;
/** Máy này có bắt xin quyền không, và đã được cho phép trong lần mở trang này chưa. */
export const canHoi = () => !daCho && loai().length > 0;
/** Phải gọi ngay trong lần chạm, trước mọi await. */
export async function askMotion(): Promise<Quyen> {
  const r = await Promise.all(loai().map((E) => { try { return E.requestPermission().catch((e: unknown) => { console.warn('Xin quyền cảm biến', e); return 'denied'; }); } catch (e) { console.warn('Xin quyền cảm biến', e); return Promise.resolve('denied'); } }));
  const ok = r.every((x) => x === 'granted'); if (ok && r.length) daCho = true; return ok ? 'duoc' : 'tu-choi';
}
/** Chờ tín hiệu con quay đầu tiên, để biết cảm biến chạy thật chứ không chỉ được cho phép. */
export const coTinHieu = (ms = 1800) => new Promise<boolean>((ok) => {
  const f = (e: DeviceOrientationEvent) => { if (e.alpha != null || e.beta != null) xong(true); }, t = setTimeout(() => xong(false), ms), xong = (v: boolean) => { clearTimeout(t); removeEventListener('deviceorientation', f); ok(v); };
  addEventListener('deviceorientation', f);
});
