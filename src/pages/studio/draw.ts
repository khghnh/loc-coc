/**
 * Bộ vẽ canvas của Mộc Studio: dáng guốc 3/4, quai theo chất liệu, phụ kiện, tay cầm chọn.
 * Mọi toạ độ ở hệ logic STAGE_W × STAGE_H; ngữ cảnh đã được scale trước khi gọi.
 */
import {
  SHAPES, SHAPE_OFFSET_Y, STAGE_H, STAGE_W, accessoryByKey,
  type AccessoryDef, type ClipShape, type PatchShape, type StudioItem, type StudioScene,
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
  // hoa văn ren: hoa bốn cánh + vòng nối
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
let weaveTile: HTMLCanvasElement | null = null;
function makeWeaveTile() {
  if (weaveTile) return weaveTile;
  const c = document.createElement('canvas'); c.width = 8; c.height = 8;
  const g = c.getContext('2d')!;
  g.fillStyle = 'rgba(255,255,255,.07)'; g.fillRect(0, 0, 4, 4); g.fillRect(4, 4, 4, 4);
  g.fillStyle = 'rgba(11,33,64,.05)'; g.fillRect(4, 0, 4, 4); g.fillRect(0, 4, 4, 4);
  weaveTile = c; return c;
}

/* ---------------- Tiện ích ---------------- */
export function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const t = amt < 0 ? 0 : 255; const p = Math.abs(amt);
  r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
  return `rgb(${r},${g},${b})`;
}
const isLight = (hex: string) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) & 255) * 0.299 + ((n >> 8) & 255) * 0.587 + (n & 255) * 0.114 > 170; };
function rng(seed: number) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/* ---------------- Hình học dáng guốc ---------------- */
interface Geo { top: Path2D; side: Path2D; strap: Path2D; lining: Path2D; stitch: Path2D; nails: [number, number][]; ground: number; }
const GROUND: Record<string, number> = { 'got-vuong': 530, 'tam-ban': 474, 'got-cao': 614 };
const geoCache = new Map<string, Geo>();
export function geometry(shapeId: string): Geo {
  const hit = geoCache.get(shapeId);
  if (hit) return hit;
  const s = SHAPES.find((x) => x.id === shapeId) ?? SHAPES[0];
  const m = new DOMMatrix().translate(0, SHAPE_OFFSET_Y);
  const mk = (d: string, mm: DOMMatrix = m) => { const p = new Path2D(); p.addPath(new Path2D(d), mm); return p; };
  const cx = 380, cy = 330;
  const inset = new DOMMatrix().translate(0, SHAPE_OFFSET_Y).translate(cx, cy).scale(0.9, 0.9).translate(-cx, -cy).translate(4, 8);
  const g: Geo = {
    top: mk(s.top), side: mk(s.side), strap: mk(s.strap), lining: mk(s.lining), stitch: mk(s.strap, inset),
    nails: s.nails.map(([x, y]) => [x, y + SHAPE_OFFSET_Y]), ground: (GROUND[s.id] ?? 530) + SHAPE_OFFSET_Y,
  };
  geoCache.set(shapeId, g);
  return g;
}

/** Mặt nạ vùng được phép tô (quai + mặt đế + thân đế), độ phân giải tuỳ chọn */
const maskCache = new Map<string, HTMLCanvasElement>();
export function maskCanvas(shapeId: string, scale: number) {
  const k = `${shapeId}@${scale}`;
  const hit = maskCache.get(k);
  if (hit) return hit;
  const c = document.createElement('canvas'); c.width = STAGE_W * scale; c.height = STAGE_H * scale;
  const g = c.getContext('2d')!; g.scale(scale, scale); g.fillStyle = '#000';
  const geo = geometry(shapeId);
  g.fill(geo.side); g.fill(geo.top); g.fill(geo.strap); g.fill(geo.lining);
  maskCache.set(k, c);
  return c;
}

/* ---------------- Đế gỗ ---------------- */
function grain(ctx: CanvasRenderingContext2D, clip: Path2D, y0: number, y1: number, color: string, seed: number, count: number) {
  ctx.save(); ctx.clip(clip);
  const r = rng(seed);
  ctx.strokeStyle = color;
  for (let i = 0; i < count; i++) {
    const y = y0 + (y1 - y0) * (i / count) + r() * 6;
    ctx.lineWidth = 0.8 + r() * 1.6;
    ctx.globalAlpha = 0.25 + r() * 0.5;
    ctx.beginPath(); ctx.moveTo(80, y);
    for (let x = 80; x <= 920; x += 60) ctx.quadraticCurveTo(x + 30, y + (r() - 0.5) * 10, x + 60, y + (r() - 0.5) * 6);
    ctx.stroke();
  }
  // mắt gỗ
  ctx.globalAlpha = 0.35; ctx.lineWidth = 1.2;
  for (let k = 0; k < 2; k++) {
    const x = 300 + r() * 420, y = y0 + (y1 - y0) * (0.3 + r() * 0.4);
    for (let j = 1; j < 4; j++) { ctx.beginPath(); ctx.ellipse(x, y, 10 * j, 3.2 * j, 0, 0, Math.PI * 2); ctx.stroke(); }
  }
  ctx.restore();
}

function drawClog(ctx: CanvasRenderingContext2D, scene: StudioScene) {
  const geo = geometry(scene.shape);
  // bóng đổ dưới đế
  const sh = ctx.createRadialGradient(500, geo.ground + 8, 10, 500, geo.ground + 8, 420);
  sh.addColorStop(0, 'rgba(11,33,64,.28)'); sh.addColorStop(1, 'rgba(11,33,64,0)');
  ctx.save(); ctx.translate(0, geo.ground + 8); ctx.scale(1, 0.07); ctx.translate(0, -(geo.ground + 8));
  ctx.fillStyle = sh; ctx.fillRect(60, geo.ground - 420, 880, 860); ctx.restore();

  const fin = scene.sole;
  const side = ctx.createLinearGradient(0, 300 + SHAPE_OFFSET_Y, 0, geo.ground);
  const top = ctx.createLinearGradient(0, 280 + SHAPE_OFFSET_Y, 0, 420 + SHAPE_OFFSET_Y);
  if (fin === 'son-mai') {
    side.addColorStop(0, '#1F3E6B'); side.addColorStop(0.5, '#0B2140'); side.addColorStop(1, '#06142A');
    top.addColorStop(0, '#2A4670'); top.addColorStop(1, '#13305A');
  } else if (fin === 'son-hong') {
    side.addColorStop(0, '#FDEEF6'); side.addColorStop(0.55, '#F6B3D5'); side.addColorStop(1, '#E795BE');
    top.addColorStop(0, '#FFF6FA'); top.addColorStop(1, '#FBD7E9');
  } else {
    side.addColorStop(0, '#EBC9A0'); side.addColorStop(0.6, '#D7AA78'); side.addColorStop(1, '#BF8D5B');
    top.addColorStop(0, '#F6E2C4'); top.addColorStop(1, '#EBCDA5');
  }
  ctx.fillStyle = side; ctx.fill(geo.side);
  if (fin === 'moc') grain(ctx, geo.side, 380 + SHAPE_OFFSET_Y, geo.ground, '#A9784A', 7, 16);
  // gờ sáng & tối chân đế
  ctx.save(); ctx.clip(geo.side);
  const foot = ctx.createLinearGradient(0, geo.ground - 26, 0, geo.ground);
  foot.addColorStop(0, 'rgba(11,33,64,0)'); foot.addColorStop(1, 'rgba(11,33,64,.22)');
  ctx.fillStyle = foot; ctx.fillRect(0, geo.ground - 160, STAGE_W, 160);
  if (fin !== 'moc') {
    const gl = ctx.createLinearGradient(0, 380 + SHAPE_OFFSET_Y, 0, 440 + SHAPE_OFFSET_Y);
    gl.addColorStop(0, 'rgba(255,255,255,0)'); gl.addColorStop(0.5, 'rgba(255,255,255,.35)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gl; ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  }
  ctx.restore();
  ctx.strokeStyle = 'rgba(11,33,64,.22)'; ctx.lineWidth = 1.2; ctx.stroke(geo.side);

  ctx.fillStyle = top; ctx.fill(geo.top);
  if (fin === 'moc') grain(ctx, geo.top, 292 + SHAPE_OFFSET_Y, 410 + SHAPE_OFFSET_Y, '#C99B69', 3, 9);
  // lõm gót chân & mũi
  ctx.save(); ctx.clip(geo.top);
  const cup = ctx.createRadialGradient(760, 340 + SHAPE_OFFSET_Y, 10, 760, 340 + SHAPE_OFFSET_Y, 140);
  cup.addColorStop(0, 'rgba(11,33,64,.10)'); cup.addColorStop(1, 'rgba(11,33,64,0)');
  ctx.fillStyle = cup; ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 2.4; ctx.stroke(geo.top);
  ctx.strokeStyle = 'rgba(11,33,64,.18)'; ctx.lineWidth = 1; ctx.stroke(geo.top);
}

function drawStrap(ctx: CanvasRenderingContext2D, scene: StudioScene) {
  const geo = geometry(scene.shape);
  const color = scene.strapColor;
  const mat = scene.strapMaterial;
  // lòng quai
  ctx.fillStyle = shade(color, -0.55); ctx.fill(geo.lining);

  ctx.save();
  ctx.shadowColor = 'rgba(11,33,64,.25)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 6;
  ctx.fillStyle = color; ctx.fill(geo.strap);
  ctx.restore();

  ctx.save(); ctx.clip(geo.strap);
  if (mat.startsWith('denim')) {
    const p = texPattern(ctx, `/assets/studio/tex/${mat}.webp`, 0.9);
    if (p) { ctx.fillStyle = p; ctx.fill(geo.strap); }
  } else if (mat === 'opal') {
    const p = texPattern(ctx, '/assets/studio/tex/opal.webp', 0.8);
    if (p) { ctx.globalAlpha = 0.75; ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = p; ctx.fill(geo.strap); }
    ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
    const r = rng(11);
    for (let i = 0; i < 70; i++) {
      const x = 200 + r() * 350, y = 200 + SHAPE_OFFSET_Y + r() * 210;
      ctx.fillStyle = `rgba(255,255,255,${0.4 + r() * 0.6})`; ctx.beginPath(); ctx.arc(x, y, 0.6 + r() * 1.8, 0, Math.PI * 2); ctx.fill();
    }
  } else if (mat === 'lace') {
    const p = pattern(ctx, 'lace', makeLaceTile, 0.9);
    if (p) { ctx.globalAlpha = 0.85; ctx.fillStyle = p; ctx.fill(geo.strap); ctx.globalAlpha = 1; }
  } else if (mat === 'satin') {
    const g = ctx.createLinearGradient(220, 200 + SHAPE_OFFSET_Y, 540, 420 + SHAPE_OFFSET_Y);
    [[0, 0], [0.18, 0.5], [0.3, 0], [0.52, 0.32], [0.62, 0], [0.82, 0.45], [1, 0]].forEach(([o, a]) => g.addColorStop(o, `rgba(255,255,255,${a})`));
    ctx.fillStyle = g; ctx.fill(geo.strap);
  } else {
    const p = pattern(ctx, 'weave', makeWeaveTile);
    if (p) { ctx.fillStyle = p; ctx.fill(geo.strap); }
  }
  // khối & bóng
  const hl = ctx.createRadialGradient(410, 250 + SHAPE_OFFSET_Y, 10, 410, 250 + SHAPE_OFFSET_Y, 190);
  hl.addColorStop(0, 'rgba(255,255,255,.32)'); hl.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = hl; ctx.fill(geo.strap);
  const lr = ctx.createLinearGradient(190, 0, 550, 0);
  lr.addColorStop(0, 'rgba(11,33,64,.22)'); lr.addColorStop(0.3, 'rgba(11,33,64,0)'); lr.addColorStop(0.82, 'rgba(11,33,64,0)'); lr.addColorStop(1, 'rgba(11,33,64,.28)');
  ctx.fillStyle = lr; ctx.fill(geo.strap);
  const bt = ctx.createLinearGradient(0, 360 + SHAPE_OFFSET_Y, 0, 412 + SHAPE_OFFSET_Y);
  bt.addColorStop(0, 'rgba(11,33,64,0)'); bt.addColorStop(1, 'rgba(11,33,64,.22)');
  ctx.fillStyle = bt; ctx.fill(geo.strap);
  ctx.lineWidth = 18; ctx.strokeStyle = 'rgba(11,33,64,.10)'; ctx.stroke(geo.strap);
  ctx.restore();
  // đường chỉ may
  ctx.save(); ctx.clip(geo.strap);
  ctx.setLineDash([9, 7]); ctx.lineWidth = 2.2;
  ctx.strokeStyle = isLight(color) && !mat.startsWith('denim') ? 'rgba(11,33,64,.32)' : 'rgba(245,245,245,.75)';
  ctx.stroke(geo.stitch);
  ctx.restore();
  ctx.strokeStyle = 'rgba(11,33,64,.28)'; ctx.lineWidth = 1.4; ctx.stroke(geo.strap);
}

function drawNails(ctx: CanvasRenderingContext2D, scene: StudioScene) {
  const geo = geometry(scene.shape);
  for (const [x, y] of geo.nails) {
    const g = ctx.createRadialGradient(x - 2, y - 2, 0.5, x, y, 7);
    g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.45, '#C9D1DC'); g.addColorStop(1, '#6B7A90');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(11,33,64,.4)'; ctx.lineWidth = 1; ctx.stroke();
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

/** Vẽ phụ kiện căn giữa gốc toạ độ, kích thước def.w × def.h */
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
  drawClog(ctx, scene);
  drawStrap(ctx, scene);
  if (o.paint) ctx.drawImage(o.paint, 0, 0, STAGE_W, STAGE_H);
  drawNails(ctx, scene);
  for (const it of [...scene.items].sort((a, b) => a.z - b.z)) {
    const def = accessoryByKey(it.kind); if (!def) continue;
    ctx.save(); ctx.translate(it.x, it.y); ctx.rotate(it.rotation); ctx.scale(it.scale, it.scale);
    drawAccessory(ctx, def);
    ctx.restore();
  }
  const sel = o.selectedId ? scene.items.find((i) => i.id === o.selectedId) : null;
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

/** Nền cho ảnh xuất */
export function drawExportBackground(ctx: CanvasRenderingContext2D) {
  const g = ctx.createLinearGradient(0, 0, STAGE_W, STAGE_H);
  g.addColorStop(0, '#F5F5F5'); g.addColorStop(0.45, '#E6FAF9'); g.addColorStop(1, '#FDEEF6');
  ctx.fillStyle = g; ctx.fillRect(0, 0, STAGE_W, STAGE_H);
  const blob = (x: number, y: number, r: number, c: string) => { const rg = ctx.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, c); rg.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, STAGE_W, STAGE_H); };
  blob(160, 120, 300, 'rgba(183,253,213,.55)'); blob(860, 600, 340, 'rgba(251,215,233,.7)');
}

/** Pattern texture cho ngữ cảnh bất kỳ (dùng cho cọ Nhũ Opal) */
export const texPatternFor = (ctx: CanvasRenderingContext2D, src: string, scale = 1) => texPattern(ctx, src, scale);
