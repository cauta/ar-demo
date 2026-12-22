/**
 * Bám sàn bằng 8th Wall Engine (chạy được trên Chrome và Safari của iPhone, và trên Android).
 * Tệp máy tải thẳng từ jsDelivr khi người dùng bấm vào AR, không đóng gói lại trong dự án.
 */
import * as THREE from 'three';
import { setupRenderer } from './view3d.ts';

type Q = { x: number; y: number; z: number; w: number };
interface Reality { rotation: Q; position: { x: number; y: number; z: number }; intrinsics: number[]; trackingStatus?: string; trackingReason?: string }
interface XR8T {
  loadChunk?(n: string): Promise<void>; run(o: object): void; stop(): void; addCameraPipelineModules(m: object[]): void; clearCameraPipelineModules?(): void;
  GlTextureRenderer: { pipelineModule(): object }; XrController: { pipelineModule(): object; configure(o: object): void; updateCameraProjectionMatrix(o: object): void; recenter(): void }; XrConfig: { device(): { ANY: string } };
}
declare global { interface Window { XR8?: XR8T } }
const SRC = 'https://cdn.jsdelivr.net/npm/@8thwall/engine-binary@1.0.0/dist/xr.js';
let loading: Promise<XR8T> | null = null;
function load(): Promise<XR8T> {
  if (window.XR8) return Promise.resolve(window.XR8);
  return (loading ??= new Promise<XR8T>((ok, no) => { const t = setTimeout(() => no(new Error('quá lâu')), 45000), s = document.createElement('script'); addEventListener('xrloaded', () => { clearTimeout(t); ok(window.XR8!); }, { once: true }); s.src = SRC; s.async = true; s.crossOrigin = 'anonymous'; s.setAttribute('data-preload-chunks', 'slam'); s.onerror = () => { clearTimeout(t); s.remove(); no(new Error('không tải được')); }; document.head.append(s); }).catch((e) => { loading = null; throw e; }));
}
/** Phải gọi ngay trong lần chạm, trước mọi await: iPhone chỉ hỏi quyền cảm biến lúc đó. */
export function askMotion(): Promise<unknown> { const q: Promise<unknown>[] = []; for (const E of [window.DeviceMotionEvent, window.DeviceOrientationEvent] as unknown as { requestPermission?(): Promise<string> }[]) if (typeof E?.requestPermission === 'function') q.push(E.requestPermission().catch(() => 'denied')); return Promise.all(q); }

export type Track = 'do' | 'tot' | 'yeu';
export interface Slam { cam: THREE.PerspectiveCamera; quick(): void; recenter(): void; stop(): void }
export async function startSlam(o: { canvas: HTMLCanvasElement; scene: THREE.Scene; perm: Promise<unknown>; onStart(): void; onFrame(dt: number, cam: THREE.PerspectiveCamera): void; onTrack(t: Track): void; onFail(msg: string, denied: boolean): void }): Promise<Slam> {
  const [X] = await Promise.all([load(), o.perm]); if (X.loadChunk) await X.loadChunk('slam');
  const cam = new THREE.PerspectiveCamera(60, 1, 0.01, 60), size = () => { const d = Math.min(devicePixelRatio || 1, 2); o.canvas.width = Math.round(innerWidth * d); o.canvas.height = Math.round(innerHeight * d); }; let r: THREE.WebGLRenderer | null = null, last = 0, track: Track | null = null, dead = false;
  size(); addEventListener('resize', size); X.clearCameraPipelineModules?.();
  const stop = () => { if (dead) return; dead = true; removeEventListener('resize', size); try { X.stop(); X.clearCameraPipelineModules?.(); } catch { /* máy đã tự dừng */ } r?.dispose(); r = null; };
  X.addCameraPipelineModules([X.GlTextureRenderer.pipelineModule(), X.XrController.pipelineModule(), {
    name: 'hoa-vang',
    onStart: ({ canvas, canvasWidth, canvasHeight, GLctx }: { canvas: HTMLCanvasElement; canvasWidth: number; canvasHeight: number; GLctx: WebGLRenderingContext }) => { r = new THREE.WebGLRenderer({ canvas, context: GLctx, alpha: false, antialias: true }); setupRenderer(r); r.autoClear = false; r.setPixelRatio(1); r.setSize(canvasWidth, canvasHeight, false); cam.aspect = canvasWidth / canvasHeight; cam.updateProjectionMatrix(); cam.position.set(0, 1.4, 0); X.XrController.updateCameraProjectionMatrix({ origin: cam.position, facing: cam.quaternion }); last = performance.now(); o.onStart(); },
    onCanvasSizeChange: ({ canvasWidth, canvasHeight }: { canvasWidth: number; canvasHeight: number }) => { r?.setSize(canvasWidth, canvasHeight, false); },
    onUpdate: ({ processCpuResult }: { processCpuResult: { reality?: Reality } }) => {
      const q = processCpuResult.reality; if (!q) return; if (q.intrinsics) { cam.projectionMatrix.fromArray(q.intrinsics); cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert(); } if (q.rotation) cam.quaternion.set(q.rotation.x, q.rotation.y, q.rotation.z, q.rotation.w); if (q.position) cam.position.set(q.position.x, q.position.y, q.position.z); cam.updateMatrixWorld();
      const s: Track = q.trackingStatus === 'NORMAL' ? 'tot' : q.trackingReason === 'INITIALIZING' ? 'do' : q.trackingStatus === 'LIMITED' ? 'yeu' : 'do'; if (s !== track) { track = s; o.onTrack(s); }
      const t = performance.now(); o.onFrame(Math.min(0.05, (t - last) / 1000), cam); last = t;
    },
    onRender: () => { if (!r) return; r.resetState(); r.clearDepth(); r.render(o.scene, cam); },
    onException: (e: { type?: string; status?: string; message?: string } | string) => { const x = typeof e === 'string' ? { message: e } : (e ?? {}); console.warn('8th Wall', e); if ('type' in x && x.type === 'permission' && x.status !== 'denied') return; const denied = 'type' in x && x.type === 'permission'; stop(); o.onFail(denied ? 'Cần cho phép camera và cảm biến chuyển động. Nếu lỡ từ chối, đóng thẻ này rồi mở lại trang.' : 'Bộ bám sàn bị lỗi trên máy này.', denied); },
    onCameraStatusChange: ({ status }: { status: string }) => { if (status === 'failed') { stop(); o.onFail('Không mở được camera. Hãy cho phép camera cho trang này rồi thử lại.', true); } },
  }]);
  X.XrController.configure({ scale: 'absolute' }); X.run({ canvas: o.canvas, webgl2: true, allowedDevices: X.XrConfig.device().ANY });
  return { cam, stop, recenter: () => { try { X.XrController.recenter(); } catch { /* chưa bám */ } },
    /** Bỏ bước đo: coi điện thoại đang ở cao 1,4 m so với sàn, cỡ chỉ gần đúng. */
    quick: () => { X.XrController.configure({ scale: 'responsive' }); X.XrController.updateCameraProjectionMatrix({ origin: { x: 0, y: 1.4, z: 0 }, facing: { w: 1, x: 0, y: 0, z: 0 } }); X.XrController.recenter(); } };
}
