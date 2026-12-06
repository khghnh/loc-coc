/**
 * Âm thanh tự tạo bằng Web Audio API (không dùng file bản quyền bên ngoài).
 * Chỉ phát khi người dùng tương tác; tôn trọng nút bật/tắt âm thanh toàn website.
 * Khi có file audio gốc (vd. tiếng guốc thật), đặt vào /public/assets/audio/ và thay hàm tương ứng.
 */
import { useApp } from '../state/store';

let ctx: AudioContext | null = null;
function ac(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const C = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
const enabled = () => useApp.getState().soundOn;

function noiseBuffer(c: AudioContext, dur: number) {
  const len = Math.floor(c.sampleRate * dur);
  const b = c.createBuffer(1, len, c.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return b;
}

/** Một tiếng "cộc" của đế gỗ chạm nền gạch */
function knock(c: AudioContext, t: number, pitch = 1, vol = 0.5) {
  const o = c.createOscillator(); const g = c.createGain();
  o.type = 'triangle'; o.frequency.setValueAtTime(820 * pitch, t); o.frequency.exponentialRampToValueAtTime(260 * pitch, t + 0.07);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
  o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.14);
  const n = c.createBufferSource(); n.buffer = noiseBuffer(c, 0.05);
  const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2200 * pitch; bp.Q.value = 3;
  const ng = c.createGain(); ng.gain.setValueAtTime(vol * 0.7, t); ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
  n.connect(bp).connect(ng).connect(c.destination); n.start(t);
}

export const sfx = {
  /** Lộc cộc — 2 nhịp bước chân */
  clack(steps = 2) {
    if (!enabled()) return; const c = ac(); if (!c) return;
    for (let i = 0; i < steps; i++) knock(c, c.currentTime + i * 0.26, i % 2 ? 0.86 : 1, 0.42);
  },
  /** Tiếng lật giấy */
  flip() {
    if (!enabled()) return; const c = ac(); if (!c) return; const t = c.currentTime;
    const n = c.createBufferSource(); n.buffer = noiseBuffer(c, 0.32);
    const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.8;
    f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(4200, t + 0.25);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.06); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    n.connect(f).connect(g).connect(c.destination); n.start(t);
  },
  /** Đóng dấu */
  stamp() {
    if (!enabled()) return; const c = ac(); if (!c) return; const t = c.currentTime;
    const o = c.createOscillator(); const g = c.createGain(); o.type = 'sine';
    o.frequency.setValueAtTime(160, t); o.frequency.exponentialRampToValueAtTime(55, t + 0.18);
    g.gain.setValueAtTime(0.6, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.3);
    knock(c, t + 0.005, 0.6, 0.3);
  },
  /** Phản hồi chạm nhẹ */
  pop() {
    if (!enabled()) return; const c = ac(); if (!c) return; const t = c.currentTime;
    const o = c.createOscillator(); const g = c.createGain(); o.type = 'sine';
    o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(980, t + 0.08);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.14, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.16);
  },
  /** Chúc mừng — ngũ cung nhẹ */
  success() {
    if (!enabled()) return; const c = ac(); if (!c) return; const t = c.currentTime;
    [523.25, 587.33, 659.25, 783.99, 880].forEach((f, i) => {
      const o = c.createOscillator(); const g = c.createGain(); o.type = 'sine'; o.frequency.value = f;
      const s = t + i * 0.09; g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.12, s + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.5);
      o.connect(g).connect(c.destination); o.start(s); o.stop(s + 0.55);
    });
  },
  /** Gõ búa đóng đinh */
  hammer() {
    if (!enabled()) return; const c = ac(); if (!c) return; knock(c, c.currentTime, 1.5, 0.5);
  },
  error() {
    if (!enabled()) return; const c = ac(); if (!c) return; const t = c.currentTime;
    const o = c.createOscillator(); const g = c.createGain(); o.type = 'triangle';
    o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(180, t + 0.2);
    g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + 0.3);
  },
};
