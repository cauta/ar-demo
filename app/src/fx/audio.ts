/** Tiếng lửa tổng hợp: nền gió ù trầm và tiếng giấy nổ lách tách. Không tải tệp âm thanh nào. */
export class FireSound {
  private ctx: AudioContext | null = null; private roar: GainNode | null = null; private out: GainNode | null = null; private noise: AudioBuffer | null = null; private wait = 0;
  on = true;
  /** Gọi trong một lần chạm, vì trình duyệt chỉ cho phát tiếng sau khi người dùng chạm. */
  unlock() {
    if (this.ctx) { void this.ctx.resume(); return; } const A = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext; if (!A) return;
    const c = (this.ctx = new A()), n = (this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate)), d = n.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { b = b * 0.97 + (Math.random() * 2 - 1) * 0.24; d[i] = b; }
    this.out = c.createGain(); this.out.gain.value = this.on ? 0.9 : 0; this.out.connect(c.destination); const s = c.createBufferSource(); s.buffer = n; s.loop = true; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420; this.roar = c.createGain(); this.roar.gain.value = 0; s.connect(f).connect(this.roar).connect(this.out); s.start(); void c.resume();
  }
  toggle() { this.on = !this.on; if (this.ctx && this.out) this.out.gain.setTargetAtTime(this.on ? 0.9 : 0, this.ctx.currentTime, 0.05); return this.on; }
  tick(dt: number, heat: number) {
    const c = this.ctx; if (!c || !this.roar || !this.noise || !this.out || c.state !== 'running') return; this.roar.gain.setTargetAtTime(Math.min(0.5, heat * 0.42), c.currentTime, 0.25);
    this.wait -= dt * (0.4 + heat * 13); if (this.wait > 0 || heat < 0.04) return; this.wait = Math.random() * 1.6;
    const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter(), t = c.currentTime, L = 0.012 + Math.random() * 0.05; s.buffer = this.noise; s.playbackRate.value = 2.5 + Math.random() * 3; f.type = 'bandpass'; f.frequency.value = 900 + Math.random() * 3600; f.Q.value = 1.6; g.gain.setValueAtTime(0.22 + Math.random() * 0.75, t); g.gain.exponentialRampToValueAtTime(0.001, t + L); s.connect(f).connect(g).connect(this.out); s.start(t, Math.random() * 1.8, L + 0.02);
  }
  quiet() { if (this.ctx && this.roar) this.roar.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1); }
}
