export const vnd = (n: number) => new Intl.NumberFormat('vi-VN').format(Math.round(n)) + ' VNĐ';
export const vndShort = (n: number) => new Intl.NumberFormat('vi-VN').format(Math.round(n)) + 'đ';
export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export function shuffle<T>(arr: T[]): T[] { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
/** Mã đơn demo tạo cục bộ (không gửi đi đâu) */
export function demoOrderCode() {
  const d = new Date(); const pad = (n: number) => String(n).padStart(2, '0');
  const rnd = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `MGK-DEMO-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${rnd}`;
}
