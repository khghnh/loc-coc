/**
 * Bộ vẽ canvas của Mộc Studio 360°: ảnh guốc thật theo 6 góc xoay + Quai Trong,
 * mặt nạ alpha tự động cho cọ vẽ, phụ kiện DIY và tay cầm chọn.
 */
import {
  STAGE_H, STAGE_W, accessoryByKey, clogImageFor, viewDataOf,
  type AccessoryDef, type ClipShape, type ClogShapeId, type PatchShape, type StudioItem, type StudioScene, type StudioViewKey,
} from '../../data/studio';

/* ---------------- Ảnh & pattern ---------------- */
const imgs = new Map<string, HTMLImageElement>();
const listeners = new Set<() => void>();
export function onImagesLoaded(fn: () => void) { listeners.add(fn); return () => { listeners.delete(fn); }; }
export function getImg(src: string): HTMLImageElement | null {
  let im = imgs.get(src);
  if (!im) {
    im = new Image();
    im.decoding = 'async';
    im.onload = () => listeners.forEach((f) => f());
    im.src = src;
    imgs.set(src, im);
  }
  return im.complete && im.naturalWidth > 0 ? im : null;
}
export function preload(srcs: string[]) { srcs.forEach(getImg); }

const patCache = new WeakMap<CanvasRenderingContext2D, Map<string, CanvasPattern>>();
function pattern(ctx: CanvasRenderingContext2D, key: string, make: () => CanvasImageSource | null, scale = 1): CanvasPattern | null {
  let m = patCache.get(ctx);
  if (!m) { m = new Map(); patCache.set(ctx, m); }
  const k = `${key}@${scale}`;
  const hit = m.get(k);
  if (hit) return hit;
  const src = make();
  if (!src) return null;
  const p = ctx.createPattern(src, 'repeat');
  if (!p) return null;
  if (scale !== 1 && p.setTransform) p.setTransform(new DOMMatrix().scale(scale));
  m.set(k, p);
  return p;
}
const texPattern = (ctx: CanvasRenderingContext2D, src: string, scale = 1) => pattern(ctx, src, () => getImg(src), scale);

let laceTile: HTMLCanvasElement | null = null;
function makeLaceTile() {
  if (laceTile) return laceTile;
  const c = document.createElement('canvas'); c.width = 48; c.height = 48;
  const g = c.getContext('2d')!;
  g.strokeStyle = 'rgba(255,255,255,.92)'; g.fillStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.6;
  const flower = (x: number, y: number) => {
    for (let i = 0; i < 4; i++) { g.beginPath(); g.ellipse(x + Math.cos(i * Math.PI / 2) * 6, y + Math.sin(i * Math.PI / 2) * 6, 4.6, 4.6, 0, 0, Math.PI * 2); g.stroke(); }
    g.beginPath(); g.arc(x, y, 2.2, 0, Math.PI * 2); g.fill();
  };
  flower(12, 12); flower(36, 36);
  g.beginPath(); g.arc(36, 12, 7, 0, Math.PI * 2); g.stroke();
  g.beginPath(); g.arc(12, 36, 7, 0, Math.PI * 2); g.stroke();
  [[0, 0], [48, 0], [0, 48], [48, 48], [24, 24]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 1.6, 0, Math.PI * 2); g.fill(); });
  laceTile = c; return c;
}

/* ---------------- Tiện ích ---------------- */
export function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const t = amt < 0 ? 0 : 255; const p = Math.abs(amt);
  r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
  return `rgb(${r},${g},${b})`;
}
function rng(seed: number) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ---------------- Khung ảnh guốc & mặt nạ alpha ---------------- */
export function clogBox(im: HTMLImageElement, view: StudioViewKey) {
  const maxW = view === 'quai-trong' ? 760 : 680;
  const maxH = view === 'quai-trong' ? 470 : 450;
  const k = Math.min(maxW / im.naturalWidth, maxH / im.naturalHeight);
  const w = im.naturalWidth * k;
  const h = im.naturalHeight * k;
  return { x: (STAGE_W - w) / 2, y: (STAGE_H - h) / 2 + 6, w, h };
}

const maskCache = new Map<string, HTMLCanvasElement>();
export function maskCanvas(shape: ClogShapeId, view: StudioViewKey, scale: number): HTMLCanvasElement | null {
  const src = clogImageFor(shape, view);
  const im = getImg(src);
  if (!im) return null;
  const k = `${src}@${scale}`;
  const hit = maskCache.get(k);
  if (hit) return hit;
  const c = document.createElement('canvas');
  c.width = STAGE_W * scale;
  c.height = STAGE_H * scale;
  const g = c.getContext('2d')!;
  g.scale(scale, scale);
  const b = clogBox(im, view);
  g.drawImage(im, b.x, b.y, b.w, b.h);
  maskCache.set(k, c);
  return c;
}

function drawClogPhoto(ctx: CanvasRenderingContext2D, scene: StudioScene) {
  const src = clogImageFor(scene.shape, scene.view);
  const im = getImg(src);

  // Đế bục & bóng đổ studio
  const groundY = scene.view === 'quai-trong' ? 560 : 548;
  const sh = ctx.createRadialGradient(500, groundY, 20, 500, groundY, 360);
  sh.addColorStop(0, 'rgba(11,33,64,.22)');
  sh.addColorStop(0.6, 'rgba(11,33,64,.08)');
  sh.addColorStop(1, 'rgba(11,33,64,0)');
  ctx.save();
  ctx.translate(0, groundY);
  ctx.scale(1, 0.14);
  ctx.translate(0, -groundY);
  ctx.fillStyle = sh;
  ctx.fillRect(100, groundY - 360, 800, 720);
  ctx.restore();

  if (!im) {
    ctx.fillStyle = 'rgba(11,33,64,.45)';
    ctx.font = '700 18px "SVN-Gilroy", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Đang tải góc guốc…', STAGE_W / 2, STAGE_H / 2);
    return;
  }

  const b = clogBox(im, scene.view);
  ctx.save();
  ctx.shadowColor = 'rgba(11,33,64,.18)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 12;
  ctx.drawImage(im, b.x, b.y, b.w, b.h);
  ctx.restore();

  // Phủ sắc màu / chất liệu trong mờ tinh tế trên góc Quai Trong khi người dùng chọn
  if (scene.view === 'quai-trong' && (scene.strapColor !== 'none' || scene.strapMaterial !== 'tron')) {
    const off = document.createElement('canvas');
    off.width = STAGE_W;
    off.height = STAGE_H;
    const og = off.getContext('2d')!;
    // Vùng 2 quai trong trên quai-trong.webp (738×557): chiếc trái (0.27, 0.39) & chiếc phải (0.52, 0.64)
    og.beginPath();
    og.ellipse(b.x + b.w * 0.27, b.y + b.h * 0.39, b.w * 0.14, b.h * 0.14, -0.45, 0, Math.PI * 2);
    og.ellipse(b.x + b.w * 0.52, b.y + b.h * 0.64, b.w * 0.15, b.h * 0.15, -0.45, 0, Math.PI * 2);
    og.clip();

    if (scene.strapMaterial.startsWith('denim')) {
      const p = texPattern(og, `/assets/studio/tex/${scene.strapMaterial}.webp`, 0.7);
      if (p) { og.globalAlpha = 0.55; og.fillStyle = p; og.fillRect(b.x, b.y, b.w, b.h); }
    } else if (scene.strapMaterial === 'opal') {
      const p = texPattern(og, '/assets/studio/tex/opal.webp', 0.6);
      if (p) { og.globalAlpha = 0.5; og.fillStyle = p; og.fillRect(b.x, b.y, b.w, b.h); }
    } else if (scene.strapMaterial === 'lace') {
      const p = pattern(og, 'lace', makeLaceTile, 0.8);
      if (p) { og.globalAlpha = 0.6; og.fillStyle = p; og.fillRect(b.x, b.y, b.w, b.h); }
    } else if (scene.strapMaterial === 'satin') {
      const g = og.createLinearGradient(b.x, b.y, b.x + b.w, b.y + b.h);
      g.addColorStop(0, 'rgba(255,255,255,.05)');
      g.addColorStop(0.5, 'rgba(255,255,255,.45)');
      g.addColorStop(1, 'rgba(255,255,255,.05)');
      og.fillStyle = g;
      og.fillRect(b.x, b.y, b.w, b.h);
    }
    if (scene.strapColor !== 'none') {
      og.globalAlpha = 0.34;
      og.fillStyle = scene.strapColor;
      og.fillRect(b.x, b.y, b.w, b.h);
    }
    // Cắt gọn theo kênh alpha của ảnh guốc
    og.globalAlpha = 1;
    og.globalCompositeOperation = 'destination-in';
    og.drawImage(im, b.x, b.y, b.w, b.h);

    ctx.save();
    ctx.drawImage(off, 0, 0);
    ctx.restore();
  }
}

/* ---------------- Phụ kiện ---------------- */
function starPath(R: number, r: number, n = 5, rot = -Math.PI / 2) {
  const p = new Path2D();
  for (let i = 0; i < n * 2; i++) {
    const a = rot + (i * Math.PI) / n; const rr = i % 2 ? r : R;
    if (i) p.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else p.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  p.closePath(); return p;
}
function heartPath(w: number, h: number) {
  const p = new Path2D();
  const x = -w / 2, y = -h / 2;
  p.moveTo(0, y + h * 0.28);
  p.bezierCurveTo(0, y, x, y, x, y + h * 0.32);
  p.bezierCurveTo(x, y + h * 0.62, -w * 0.12, y + h * 0.78, 0, y + h);
  p.bezierCurveTo(w * 0.12, y + h * 0.78, w / 2, y + h * 0.62, w / 2, y + h * 0.32);
  p.bezierCurveTo(w / 2, y, 0, y, 0, y + h * 0.28);
  p.closePath(); return p;
}
function cloudPath(w: number, h: number) {
  const p = new Path2D();
  const b = h / 2;
  p.moveTo(-w * 0.38, b);
  p.bezierCurveTo(-w * 0.56, b, -w * 0.56, h * 0.02, -w * 0.36, 0);
  p.bezierCurveTo(-w * 0.38, -h * 0.42, -w * 0.06, -h * 0.5, 0, -h * 0.22);
  p.bezierCurveTo(w * 0.08, -h * 0.56, w * 0.42, -h * 0.4, w * 0.34, -h * 0.02);
  p.bezierCurveTo(w * 0.56, h * 0.0, w * 0.56, b, w * 0.38, b);
  p.closePath(); return p;
}
function rrectPath(w: number, h: number, r: number) {
  const p = new Path2D(); const x = -w / 2, y = -h / 2;
  p.moveTo(x + r, y); p.arcTo(x + w, y, x + w, y + h, r); p.arcTo(x + w, y + h, x, y + h, r); p.arcTo(x, y + h, x, y, r); p.arcTo(x, y, x + w, y, r); p.closePath();
  return p;
}
function patchPath(shape: PatchShape, w: number, h: number) {
  if (shape === 'heart') return heartPath(w, h);
  if (shape === 'cloud') return cloudPath(w, h);
  if (shape === 'star') return starPath(Math.min(w, h) / 2, Math.min(w, h) / 4.4);
  if (shape === 'circle') { const p = new Path2D(); p.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2); return p; }
  const p = new Path2D();
  p.moveTo(-w / 2, -h / 2); p.lineTo(w / 2, -h / 2); p.lineTo(w / 2, h * 0.2); p.lineTo(0, h / 2); p.lineTo(-w / 2, h * 0.2); p.closePath();
  return p;
}
function clipPath(c: ClipShape, w: number, h: number) {
  if (c === 'star') return starPath(Math.min(w, h) / 2, Math.min(w, h) / 4.2);
  if (c === 'heart') return heartPath(w, h);
  if (c === 'rrect') return rrectPath(w, h, Math.min(w, h) * 0.22);
  const p = new Path2D(); p.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2); return p;
}
function scaled(p: Path2D, k: number) { const q = new Path2D(); q.addPath(p, new DOMMatrix().scale(k)); return q; }

function pearl(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.35, '#F7F4F6'); g.addColorStop(0.72, '#FBD7E9'); g.addColorStop(1, '#AEB9C9');
  ctx.save(); ctx.shadowColor = 'rgba(11,33,64,.25)'; ctx.shadowBlur = r * 0.5; ctx.shadowOffsetY = r * 0.18;
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.beginPath(); ctx.ellipse(x - r * 0.35, y - r * 0.38, r * 0.22, r * 0.14, -0.6, 0, Math.PI * 2); ctx.fill();
}
function crystal(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  ctx.fillStyle = '#C9D1DC'; ctx.beginPath(); ctx.arc(x, y, r * 1.18, 0, Math.PI * 2); ctx.fill();
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, 0, x, y, r);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.4, color); g.addColorStop(1, shade(color, -0.35));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = Math.max(0.6, r * 0.08);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); }
  ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y, r * 0.45, 0, Math.PI * 2); ctx.stroke();
}
function sparkle(ctx: CanvasRenderingContext2D, x: number, y: number, R: number, color: string) {
  ctx.save(); ctx.translate(x, y);
  ctx.shadowColor = color === '#F5F5F5' ? 'rgba(63,209,205,.8)' : color; ctx.shadowBlur = R * 0.6;
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, R);
  g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.35, color === '#F5F5F5' ? '#E6FAF9' : shade(color, 0.45)); g.addColorStop(1, color === '#F5F5F5' ? '#B7FDD5' : color);
  ctx.fillStyle = g; ctx.beginPath();
  ctx.moveTo(0, -R); ctx.quadraticCurveTo(R * 0.12, -R * 0.12, R, 0); ctx.quadraticCurveTo(R * 0.12, R * 0.12, 0, R);
  ctx.quadraticCurveTo(-R * 0.12, R * 0.12, -R, 0); ctx.quadraticCurveTo(-R * 0.12, -R * 0.12, 0, -R); ctx.fill();
  ctx.restore();
}
function ribbonPath(w: number, h: number) {
  const p = new Path2D(); const n = h * 0.45;
  p.moveTo(-w / 2, -h / 2); p.quadraticCurveTo(0, -h / 2 - h * 0.35, w / 2, -h / 2); p.lineTo(w / 2 - n, 0); p.lineTo(w / 2, h / 2);
  p.quadraticCurveTo(0, h / 2 - h * 0.35, -w / 2, h / 2); p.lineTo(-w / 2 + n, 0); p.closePath();
  return p;
}

export function drawAccessory(ctx: CanvasRenderingContext2D, def: AccessoryDef) {
  const { w, h } = def;
  if (def.type === 'patch' && def.shape) {
    const path = patchPath(def.shape, w, h);
    ctx.save(); ctx.shadowColor = 'rgba(11,33,64,.32)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    ctx.fillStyle = '#5E7FB0'; ctx.fill(path); ctx.restore();
    const p = def.tex ? texPattern(ctx, def.tex, 0.7) : null;
    if (p) { ctx.fillStyle = p; ctx.fill(path); }
    ctx.save(); ctx.clip(path);
    const hl = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    hl.addColorStop(0, 'rgba(255,255,255,.22)'); hl.addColorStop(0.5, 'rgba(255,255,255,0)'); hl.addColorStop(1, 'rgba(11,33,64,.2)');
    ctx.fillStyle = hl; ctx.fill(path);
    ctx.restore();
    ctx.strokeStyle = 'rgba(214,229,245,.7)'; ctx.lineWidth = 2.2; ctx.stroke(path);
    ctx.setLineDash([5, 4]); ctx.strokeStyle = 'rgba(245,245,245,.9)'; ctx.lineWidth = 1.8; ctx.stroke(scaled(path, 0.82)); ctx.setLineDash([]);
    return;
  }
  if (def.type === 'photo' && def.src && def.clip && def.box) {
    const im = getImg(def.src);
    const path = clipPath(def.clip, w, h);
    ctx.save(); ctx.shadowColor = 'rgba(11,33,64,.3)'; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3;
    ctx.fillStyle = '#E8ECF2'; ctx.fill(path); ctx.restore();
    if (im) {
      const [x0, y0, x1, y1] = def.box;
      const iw = im.naturalWidth, ih = im.naturalHeight;
      ctx.save(); ctx.clip(path);
      ctx.drawImage(im, x0 * iw, y0 * ih, (x1 - x0) * iw, (y1 - y0) * ih, -w / 2, -h / 2, w, h);
      const sp = ctx.createLinearGradient(-w / 2, -h / 2, w / 4, h / 4);
      sp.addColorStop(0, 'rgba(255,255,255,.35)'); sp.addColorStop(0.5, 'rgba(255,255,255,0)');
      ctx.fillStyle = sp; ctx.fill(path);
      ctx.restore();
    }
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 1.4; ctx.stroke(path);
    return;
  }
  const color = def.color ?? '#F6B3D5';
  switch (def.vector) {
    case 'stud': {
      const R = Math.min(w, h) / 2, r = R * 0.46;
      ctx.save(); ctx.shadowColor = 'rgba(11,33,64,.35)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
      ctx.fillStyle = '#9AA6B8'; ctx.fill(starPath(R, r)); ctx.restore();
      for (let i = 0; i < 10; i++) {
        const a1 = -Math.PI / 2 + (i * Math.PI) / 5, a2 = -Math.PI / 2 + ((i + 1) * Math.PI) / 5;
        const r1 = i % 2 ? r : R, r2 = i % 2 ? R : r;
        ctx.fillStyle = i % 2 ? '#B9C4D3' : (i < 5 ? '#F5F7FA' : '#7E8CA2');
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a1) * r1, Math.sin(a1) * r1); ctx.lineTo(Math.cos(a2) * r2, Math.sin(a2) * r2); ctx.closePath(); ctx.fill();
      }
      ctx.strokeStyle = 'rgba(11,33,64,.35)'; ctx.lineWidth = 0.8; ctx.stroke(starPath(R, r));
      return;
    }
    case 'sparkle':
      sparkle(ctx, -w * 0.08, h * 0.06, Math.min(w, h) * 0.42, color);
      sparkle(ctx, w * 0.34, -h * 0.3, Math.min(w, h) * 0.16, color);
      return;
    case 'crystal-row': {
      const n = 6; const r = Math.min(h / 2.6, w / (n * 2.5));
      for (let i = 0; i < n; i++) crystal(ctx, -w / 2 + r * 1.3 + (i * (w - r * 2.6)) / (n - 1), 0, r, i % 2 ? '#F5F5F5' : color);
      return;
    }
    case 'opal-flakes': {
      const r = rng(5); const p = def.tex ? texPattern(ctx, def.tex, 0.5) : null;
      for (let i = 0; i < 14; i++) {
        const cx = (r() - 0.5) * w * 0.85, cy = (r() - 0.5) * h * 0.8, s = 6 + r() * 12;
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(r() * Math.PI);
        ctx.beginPath(); ctx.moveTo(-s, 0); ctx.lineTo(-s * 0.2, -s * 0.8); ctx.lineTo(s * 0.9, -s * 0.3); ctx.lineTo(s * 0.4, s * 0.7); ctx.closePath();
        ctx.fillStyle = p ?? 'rgba(197,242,240,.9)'; ctx.globalAlpha = 0.95; ctx.fill();
        ctx.fillStyle = ['rgba(237,46,143,.18)', 'rgba(63,209,205,.22)', 'rgba(183,253,213,.25)'][i % 3]; ctx.fill();
        ctx.globalAlpha = 1; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 0.8; ctx.stroke();
        ctx.restore();
      }
      for (let i = 0; i < 10; i++) { ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.beginPath(); ctx.arc((r() - 0.5) * w, (r() - 0.5) * h, 0.8 + r() * 1.4, 0, Math.PI * 2); ctx.fill(); }
      return;
    }
    case 'bow': {
      const dark = shade(color, color === '#F5F5F5' ? -0.18 : -0.22);
      const loop = (s: number) => {
        const p = new Path2D();
        p.moveTo(0, 0);
        p.bezierCurveTo(s * w * 0.14, -h * 0.5, s * w * 0.52, -h * 0.52, s * w * 0.48, -h * 0.06);
        p.bezierCurveTo(s * w * 0.46, h * 0.28, s * w * 0.18, h * 0.16, 0, 0);
        return p;
      };
      const tail = (s: number) => {
        const p = new Path2D();
        p.moveTo(s * w * 0.03, h * 0.04); p.lineTo(s * w * 0.26, h * 0.5); p.lineTo(s * w * 0.16, h * 0.42); p.lineTo(s * w * 0.1, h * 0.5); p.lineTo(-s * w * 0.02, h * 0.1); p.closePath();
        return p;
      };
      ctx.save(); ctx.shadowColor = 'rgba(11,33,64,.28)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
      for (const s of [-1, 1]) { ctx.fillStyle = dark; ctx.fill(tail(s)); }
      for (const s of [-1, 1]) {
        const g = ctx.createLinearGradient(0, -h / 2, s * w / 2, h / 4);
        g.addColorStop(0, shade(color, 0.35)); g.addColorStop(0.6, color); g.addColorStop(1, dark);
        ctx.fillStyle = g; ctx.fill(loop(s));
      }
      ctx.restore();
      ctx.strokeStyle = dark; ctx.lineWidth = 1.6;
      for (const s of [-1, 1]) {
        ctx.stroke(loop(s));
        ctx.beginPath(); ctx.moveTo(s * w * 0.06, -h * 0.04); ctx.quadraticCurveTo(s * w * 0.24, -h * 0.2, s * w * 0.36, -h * 0.12); ctx.stroke();
      }
      const kg = ctx.createLinearGradient(0, -h * 0.14, 0, h * 0.16);
      kg.addColorStop(0, shade(color, 0.3)); kg.addColorStop(1, dark);
      ctx.fillStyle = kg; ctx.fill(rrectPath(w * 0.16, h * 0.3, w * 0.05));
      ctx.stroke(rrectPath(w * 0.16, h * 0.3, w * 0.05));
      return;
    }
    case 'pearl': pearl(ctx, 0, 0, Math.min(w, h) / 2.1); return;
    case 'pearl-row': {
      const n = 7; const r = Math.min(h / 2.3, w / (n * 2.2));
      ctx.strokeStyle = 'rgba(185,194,207,.9)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.quadraticCurveTo(0, h * 0.25, w / 2, 0); ctx.stroke();
      for (let i = 0; i < n; i++) { const t = i / (n - 1); const x = -w / 2 + r + t * (w - 2 * r); const y = h * 0.25 * 4 * t * (1 - t) * 0.5; pearl(ctx, x, y, r * (i % 2 ? 0.82 : 1)); }
      return;
    }
    case 'flower': {
      const R = Math.min(w, h) / 2;
      ctx.save(); ctx.shadowColor = 'rgba(11,33,64,.22)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2;
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        ctx.save(); ctx.rotate(a);
        const g = ctx.createLinearGradient(0, 0, R, 0); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, color);
        ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(R * 0.5, 0, R * 0.5, R * 0.32, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = shade(color, -0.15); ctx.lineWidth = 1; ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
      pearl(ctx, 0, 0, R * 0.28);
      return;
    }
    case 'ribbon-lace':
    case 'ribbon-satin': {
      const path = ribbonPath(w, h);
      ctx.save(); ctx.shadowColor = 'rgba(11,33,64,.25)'; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
      ctx.fillStyle = color; ctx.fill(path); ctx.restore();
      ctx.save(); ctx.clip(path);
      if (def.vector === 'ribbon-lace') {
        ctx.fillStyle = '#E6FAF9'; ctx.globalAlpha = 0.5; ctx.fill(path); ctx.globalAlpha = 1;
        const p = pattern(ctx, 'lace-dark', () => {
          const c = document.createElement('canvas'); c.width = 48; c.height = 48; const g = c.getContext('2d')!;
          g.drawImage(makeLaceTile(), 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = 'rgba(183,190,205,.9)'; g.fillRect(0, 0, 48, 48);
          return c;
        }, 0.55);
        if (p) { ctx.fillStyle = p; ctx.fill(path); }
      } else {
        const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
        g.addColorStop(0, 'rgba(11,33,64,.12)'); g.addColorStop(0.35, 'rgba(255,255,255,.55)'); g.addColorStop(0.55, 'rgba(255,255,255,.1)'); g.addColorStop(1, 'rgba(11,33,64,.18)');
        ctx.fillStyle = g; ctx.fill(path);
      }
      ctx.restore();
      if (def.vector === 'ribbon-lace') {
        ctx.fillStyle = color;
        for (let x = -w / 2 + h * 0.5; x < w / 2 - h * 0.4; x += 10) {
          const t = (x + w / 2) / w; const yo = -h * 0.35 * 4 * t * (1 - t) * 0.5;
          ctx.beginPath(); ctx.arc(x, -h / 2 + yo, 4, Math.PI, 0); ctx.fill();
          ctx.beginPath(); ctx.arc(x, h / 2 + yo, 4, 0, Math.PI); ctx.fill();
        }
      }
      ctx.strokeStyle = 'rgba(11,33,64,.18)'; ctx.lineWidth = 1; ctx.stroke(path);
      return;
    }
  }
}

/* ---------------- Cảnh & chọn ---------------- */
export const HANDLE_PAD = 10;
export function itemBox(it: StudioItem) {
  const def = accessoryByKey(it.kind);
  return { hw: ((def?.w ?? 60) * it.scale) / 2 + HANDLE_PAD, hh: ((def?.h ?? 60) * it.scale) / 2 + HANDLE_PAD };
}
const rot = (x: number, y: number, a: number) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
export function handles(it: StudioItem) {
  const { hw, hh } = itemBox(it);
  const toWorld = (x: number, y: number) => { const [rx, ry] = rot(x, y, it.rotation); return [it.x + rx, it.y + ry] as [number, number]; };
  return { rotate: toWorld(0, -hh - 34), scale: toWorld(hw, hh), del: toWorld(hw, -hh), stem: toWorld(0, -hh) };
}
export function hitItem(it: StudioItem, x: number, y: number) {
  const def = accessoryByKey(it.kind); if (!def) return false;
  const [lx, ly] = rot(x - it.x, y - it.y, -it.rotation);
  return Math.abs(lx) <= (def.w * it.scale) / 2 + 4 && Math.abs(ly) <= (def.h * it.scale) / 2 + 4;
}
export function itemAt(items: StudioItem[], x: number, y: number) {
  return [...items].sort((a, b) => b.z - a.z).find((it) => hitItem(it, x, y)) ?? null;
}
export function handleAt(it: StudioItem, x: number, y: number, r: number): 'rotate' | 'scale' | 'del' | null {
  const h = handles(it);
  for (const k of ['del', 'rotate', 'scale'] as const) { const [hx, hy] = h[k]; if (Math.hypot(x - hx, y - hy) <= r) return k; }
  return null;
}

export interface RenderOpts { selectedId?: string | null; paint?: HTMLCanvasElement | null; handleR?: number; }
export function renderScene(ctx: CanvasRenderingContext2D, scene: StudioScene, o: RenderOpts = {}) {
  drawClogPhoto(ctx, scene);
  if (o.paint) ctx.drawImage(o.paint, 0, 0, STAGE_W, STAGE_H);
  const curItems = viewDataOf(scene).items;
  for (const it of [...curItems].sort((a, b) => a.z - b.z)) {
    const def = accessoryByKey(it.kind); if (!def) continue;
    ctx.save(); ctx.translate(it.x, it.y); ctx.rotate(it.rotation); ctx.scale(it.scale, it.scale);
    drawAccessory(ctx, def);
    ctx.restore();
  }
  const sel = o.selectedId ? curItems.find((i) => i.id === o.selectedId) : null;
  if (sel) {
    const r = o.handleR ?? 14;
    const { hw, hh } = itemBox(sel);
    ctx.save(); ctx.translate(sel.x, sel.y); ctx.rotate(sel.rotation);
    ctx.setLineDash([6, 5]); ctx.strokeStyle = '#ED2E8F'; ctx.lineWidth = 2; ctx.strokeRect(-hw, -hh, hw * 2, hh * 2); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(0, -hh); ctx.lineTo(0, -hh - 34 + r); ctx.stroke();
    ctx.restore();
    const h = handles(sel);
    const dot = ([x, y]: [number, number], fill: string, glyph: 'rot' | 'scale' | 'x') => {
      ctx.save(); ctx.shadowColor = 'rgba(11,33,64,.3)'; ctx.shadowBlur = 6;
      ctx.fillStyle = fill; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = Math.max(1.6, r * 0.16); ctx.lineCap = 'round'; ctx.beginPath();
      const q = r * 0.45;
      if (glyph === 'x') { ctx.moveTo(x - q, y - q); ctx.lineTo(x + q, y + q); ctx.moveTo(x + q, y - q); ctx.lineTo(x - q, y + q); }
      else if (glyph === 'scale') { ctx.moveTo(x - q, y - q); ctx.lineTo(x + q, y + q); ctx.moveTo(x + q * 0.1, y + q); ctx.lineTo(x + q, y + q); ctx.lineTo(x + q, y + q * 0.1); }
      else { ctx.arc(x, y, q, -Math.PI * 0.9, Math.PI * 0.5); }
      ctx.stroke(); ctx.lineCap = 'butt';
    };
    dot(h.rotate, '#3FD1CD', 'rot'); dot(h.scale, '#0B2140', 'scale'); dot(h.del, '#ED2E8F', 'x');
  }
}

export function drawExportBackground(ctx: CanvasRenderingContext2D) {
  const g = ctx.createLinearGradient(0, 0, STAGE_W, STAGE_H);
  g.addColorStop(0, '#F5F5F5'); g.addColorStop(0.45, '#E6FAF9'); g.addColorStop(1, '#FDEEF6');
  ctx.fillStyle = g; ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  const blob = (x: number, y: number, r: number, c: string) => { const rg = ctx.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, c); rg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, STAGE_W, STAGE_H); };
  blob(160, 120, 300, 'rgba(183,253,213,.55)'); blob(860, 600, 340, 'rgba(251,215,233,.7)');
}

export const texPatternFor = (ctx: CanvasRenderingContext2D, src: string, scale = 1) => texPattern(ctx, src, scale);
