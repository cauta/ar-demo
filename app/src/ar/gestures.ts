/** Cử chỉ chạm dùng chung: chạm, kéo một ngón, chụm và xoay hai ngón. */
export interface Hands { tap?(x: number, y: number): void; drag?(dx: number, dy: number): void; pinch?(scale: number, turn: number, dx: number, dy: number): void; wheel?(d: number): void }
export function gestures(el: HTMLElement, on: Hands): () => void {
  const P = new Map<number, { x: number; y: number }>(); let moved = 0, t0 = 0, multi = false; const ac = new AbortController(), o = { signal: ac.signal };
  const two = () => { const [a, b] = [...P.values()]; return { d: Math.hypot(b.x - a.x, b.y - a.y), r: Math.atan2(b.y - a.y, b.x - a.x), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; };
  el.addEventListener('pointerdown', (e) => { try { el.setPointerCapture(e.pointerId); } catch { /* con trỏ giả lập */ } P.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (P.size === 1) { moved = 0; t0 = performance.now(); multi = false; } else multi = true; }, o);
  el.addEventListener('pointermove', (e) => { const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (P.size === 1) { p.x = e.clientX; p.y = e.clientY; moved += Math.hypot(dx, dy); if (moved > 6) on.drag?.(dx, dy); } else if (P.size === 2) { const a = two(); p.x = e.clientX; p.y = e.clientY; const b = two(); let r = b.r - a.r; if (r > Math.PI) r -= 2 * Math.PI; if (r < -Math.PI) r += 2 * Math.PI; on.pinch?.(b.d / Math.max(1, a.d), r, b.x - a.x, b.y - a.y); } }, o);
  const up = (e: PointerEvent) => { if (!P.delete(e.pointerId)) return; if (e.type === 'pointerup' && P.size === 0 && !multi && moved <= 6 && performance.now() - t0 < 600) on.tap?.(e.clientX, e.clientY); };
  el.addEventListener('pointerup', up, o); el.addEventListener('pointercancel', up, o); el.addEventListener('wheel', (e) => { e.preventDefault(); on.wheel?.(e.deltaY); }, { ...o, passive: false }); return () => ac.abort();
}
