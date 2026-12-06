import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ACCESSORIES, BRUSHES, DEFAULT_SCENE, GROUPS, GROUP_PAINT_NOTE, MATERIALS, PAINT_COLORS, SHAPES, SHAPE_OFFSET_Y,
  SOLE_FINISHES, STAGE_H, STAGE_W, STRAP_COLORS, accessoryByKey,
  type AccessoryDef, type BrushId, type GroupId, type StudioItem, type StudioScene,
} from '../../data/studio';
import { ROUTES } from '../../data/site';
import { useApp } from '../../state/store';
import { usePageMeta } from '../../lib/seo';
import { sfx } from '../../lib/sound';
import { Mascot } from '../../components/Mascot';
import { Modal } from '../../components/Modal';
import { Arrow, Brush, Download, Eraser, Hand, Layers, Redo, Reset, Save, Trash, Undo, Up, Down, Plus, Sparkle } from '../../components/Icons';
import {
  drawAccessory, drawExportBackground, getImg, handleAt, itemAt, maskCanvas, onImagesLoaded, preload, renderScene, texPatternFor,
} from './draw';
import './studio.css';

const PS = 1.5; // độ phân giải lớp vẽ tay so với toạ độ logic
const MAX_HISTORY = 40;
type Mode = 'select' | 'brush' | 'eraser';
type Tab = 'base' | 'acc' | 'paint' | 'layers';
type Drag =
  | { kind: 'move'; id: string; dx: number; dy: number; before: StudioScene }
  | { kind: 'rotate'; id: string; before: StudioScene }
  | { kind: 'scale'; id: string; d0: number; s0: number; before: StudioScene }
  | { kind: 'paint'; last: [number, number]; before: StudioScene; moved: boolean }
  | null;

const uid = () => Math.random().toString(36).slice(2, 9);
const clampN = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const isScene = (x: unknown): x is StudioScene => !!x && typeof x === 'object' && (x as StudioScene).v === 1 && Array.isArray((x as StudioScene).items);

const TUTORIAL = [
  { title: 'Chào bạn, Cộc đây!', text: 'Ở Mộc Studio, bạn tự tay dệt chất riêng cho đôi guốc. Bắt đầu ở tab “Dáng & quai”: chọn dáng đế, màu và chất liệu quai nha.' },
  { title: 'Thêm phụ kiện', text: 'Tab “Phụ kiện” chia theo ba bộ DIY: Denim, Bedazzled, Coquette. Chạm để thêm, kéo để di chuyển; tay cầm ngọc lam để xoay, tay cầm xanh đêm để phóng to.' },
  { title: 'Cọ vẽ & tẩy', text: 'Tab “Cọ vẽ” có acrylic pastel, acrylic nhũ và nhũ Opal. Yên tâm, cọ chỉ tô trong vùng quai và đế guốc thôi!' },
  { title: 'Lưu & mang về nhà', text: 'Lưu thiết kế trên trình duyệt hoặc xuất ảnh PNG. Cộc sẽ gợi ý bộ DIY hợp gu để bạn làm thật tại nhà nè!' },
];

/** Thumbnail phụ kiện vẽ bằng chính bộ vẽ canvas */
function AccThumb({ def, tick }: { def: AccessoryDef; tick: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const S = 76; c.width = S * dpr; c.height = S * dpr;
    const ctx = c.getContext('2d')!; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, S, S);
    const k = Math.min((S - 14) / def.w, (S - 14) / def.h);
    ctx.translate(S / 2, S / 2); ctx.scale(k, k); drawAccessory(ctx, def);
  }, [def, tick]);
  return <canvas ref={ref} style={{ width: 76, height: 76 }} aria-hidden />;
}

export default function Studio() {
  usePageMeta('Mộc Studio', 'Mộc Studio – tự tay custom guốc mộc trên canvas: chọn dáng, màu quai, chất liệu, phụ kiện Denim, Bedazzled, Coquette, vẽ cọ và xuất ảnh PNG.');
  const saved = useApp((s) => s.studioDesign);
  const saveStudio = useApp((s) => s.saveStudio);
  const award = useApp((s) => s.award);
  const tutorialSeen = useApp((s) => s.studioTutorialSeen);
  const setTutorialSeen = useApp((s) => s.setStudioTutorialSeen);

  const [scene, setScene] = useState<StudioScene>(() => (isScene(saved) ? { ...DEFAULT_SCENE, ...saved } : DEFAULT_SCENE));
  const [selected, setSelected] = useState<string | null>(null);
  const [mode, setMode] = useState<Mode>('select');
  const [tab, setTab] = useState<Tab>('base');
  const [group, setGroup] = useState<GroupId>('denim');
  const [brush, setBrush] = useState<BrushId>('acrylic');
  const [paintColor, setPaintColor] = useState(PAINT_COLORS[0]);
  const [brushSize, setBrushSize] = useState(14);
  const [tick, setTick] = useState(0);
  const [hist, setHist] = useState({ undo: 0, redo: 0 });
  const [toast, setToast] = useState<string | null>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [tour, setTour] = useState<number | null>(tutorialSeen ? null : 0);

  const sceneRef = useRef(scene); sceneRef.current = scene;
  const past = useRef<StudioScene[]>([]);
  const future = useRef<StudioScene[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const paintRef = useRef<HTMLCanvasElement | null>(null);
  const paintURL = useRef<string | null>(scene.paint);
  const drag = useRef<Drag>(null);
  const live = useRef<StudioScene | null>(null);
  const raf = useRef(0);
  const [cursor, setCursor] = useState('default');

  /* ---------- lớp vẽ tay ---------- */
  if (!paintRef.current && typeof document !== 'undefined') {
    const c = document.createElement('canvas'); c.width = STAGE_W * PS; c.height = STAGE_H * PS; paintRef.current = c;
  }
  const loadPaint = useCallback((url: string | null) => {
    const c = paintRef.current!; const g = c.getContext('2d')!;
    paintURL.current = url;
    if (!url) { g.clearRect(0, 0, c.width, c.height); setTick((t) => t + 1); return; }
    const im = new Image();
    im.onload = () => { if (paintURL.current !== url) return; g.clearRect(0, 0, c.width, c.height); g.drawImage(im, 0, 0, c.width, c.height); setTick((t) => t + 1); };
    im.src = url;
  }, []);
  useEffect(() => { loadPaint(scene.paint); /* lần đầu */ // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------- tải ảnh ---------- */
  useEffect(() => {
    preload([
      ...ACCESSORIES.flatMap((a) => [a.src, a.tex].filter(Boolean) as string[]),
      ...MATERIALS.flatMap((m) => (m.tex ? [m.tex] : [])),
      '/assets/brand/logo.webp',
    ]);
    return onImagesLoaded(() => setTick((t) => t + 1));
  }, []);

  /* ---------- kích thước canvas (devicePixelRatio) ---------- */
  const [dims, setDims] = useState({ w: 800, dpr: 1 });
  useEffect(() => {
    const el = wrapRef.current; if (!el) return;
    const ro = new ResizeObserver(() => setDims({ w: el.clientWidth, dpr: Math.min(2.5, window.devicePixelRatio || 1) }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* ---------- khung nhìn: cắt bớt khoảng trống, mobile phóng to dáng guốc ---------- */
  const view = dims.w < 640 ? { x: 92, y: 140, w: 820, h: 480 } : { x: 40, y: 100, w: 920, h: 540 };
  /* ---------- vẽ ---------- */
  const handleR = (14 * view.w) / Math.max(300, dims.w);
  useEffect(() => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      const c = canvasRef.current; if (!c) return;
      const W = Math.round(dims.w * dims.dpr), H = Math.round(dims.w * (view.h / view.w) * dims.dpr);
      if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
      const ctx = c.getContext('2d')!;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H);
      const k = W / view.w; ctx.setTransform(k, 0, 0, k, -view.x * k, -view.y * k);
      renderScene(ctx, scene, { selectedId: mode === 'select' ? selected : null, paint: paintRef.current, handleR });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, selected, mode, dims, tick, handleR, view.w]);

  /* ---------- lịch sử ---------- */
  const syncHist = () => setHist({ undo: past.current.length, redo: future.current.length });
  const pushPast = (s: StudioScene) => { past.current.push(s); if (past.current.length > MAX_HISTORY) past.current.shift(); future.current = []; syncHist(); };
  const commit = useCallback((next: StudioScene) => { pushPast(sceneRef.current); setScene(next); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const update = (patch: Partial<StudioScene>) => commit({ ...sceneRef.current, ...patch });
  const restore = (s: StudioScene) => {
    setScene(s);
    if (s.paint !== paintURL.current) loadPaint(s.paint);
    if (selected && !s.items.some((i) => i.id === selected)) setSelected(null);
  };
  const undo = useCallback(() => {
    const prev = past.current.pop(); if (!prev) return;
    future.current.push(sceneRef.current); restore(prev); syncHist(); sfx.pop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);
  const redo = useCallback(() => {
    const nx = future.current.pop(); if (!nx) return;
    past.current.push(sceneRef.current); restore(nx); syncHist(); sfx.pop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  const say = (t: string) => { setToast(t); window.setTimeout(() => setToast((x) => (x === t ? null : x)), 2600); };

  /* ---------- phụ kiện ---------- */
  const addItem = (def: AccessoryDef) => {
    const s = sceneRef.current;
    const z = s.items.reduce((m, i) => Math.max(m, i.z), 0) + 1;
    const it: StudioItem = {
      id: uid(), kind: def.key, src: def.src, shape: def.shape ?? def.vector,
      x: 385 + (Math.random() - 0.5) * 230, y: 310 + SHAPE_OFFSET_Y + (Math.random() - 0.5) * 110,
      scale: 1, rotation: (Math.random() - 0.5) * 0.4, z,
    };
    commit({ ...s, items: [...s.items, it] });
    setSelected(it.id); setMode('select'); sfx.pop();
  };
  const selItem = scene.items.find((i) => i.id === selected) ?? null;
  const patchItem = (id: string, p: Partial<StudioItem>, record = true) => {
    const s = sceneRef.current;
    const next = { ...s, items: s.items.map((i) => (i.id === id ? { ...i, ...p } : i)) };
    if (record) commit(next); else setScene(next);
  };
  const removeItem = (id: string) => { const s = sceneRef.current; commit({ ...s, items: s.items.filter((i) => i.id !== id) }); setSelected(null); sfx.pop(); };
  const duplicate = (id: string) => {
    const s = sceneRef.current; const src = s.items.find((i) => i.id === id); if (!src) return;
    const z = s.items.reduce((m, i) => Math.max(m, i.z), 0) + 1;
    const it = { ...src, id: uid(), x: src.x + 24, y: src.y + 18, z };
    commit({ ...s, items: [...s.items, it] }); setSelected(it.id);
  };
  const reorder = (id: string, dir: 1 | -1) => {
    const s = sceneRef.current;
    const sorted = [...s.items].sort((a, b) => a.z - b.z);
    const i = sorted.findIndex((x) => x.id === id); const j = i + dir;
    if (i < 0 || j < 0 || j >= sorted.length) return;
    [sorted[i], sorted[j]] = [sorted[j], sorted[i]];
    commit({ ...s, items: sorted.map((x, k) => ({ ...x, z: k + 1 })) });
  };
  /** thanh trượt: ghi lịch sử một lần mỗi lượt kéo */
  const liveStart = () => { if (!live.current) live.current = sceneRef.current; };
  const liveEnd = () => { if (live.current && live.current !== sceneRef.current) pushPast(live.current); live.current = null; };

  /* ---------- toạ độ con trỏ ---------- */
  const toStage = (e: React.PointerEvent) => {
    const r = canvasRef.current!.getBoundingClientRect();
    return [view.x + ((e.clientX - r.left) * view.w) / r.width, view.y + ((e.clientY - r.top) * view.h) / r.height] as [number, number];
  };

  /* ---------- vẽ cọ ---------- */
  const paintSeg = (a: [number, number], b: [number, number]) => {
    const c = paintRef.current!; const g = c.getContext('2d')!;
    g.save(); g.setTransform(PS, 0, 0, PS, 0, 0);
    g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = brushSize;
    if (mode === 'eraser') { g.globalCompositeOperation = 'destination-out'; g.strokeStyle = '#000'; }
    else if (brush === 'opal') { g.strokeStyle = texPatternFor(g, '/assets/studio/tex/opal.webp', 0.6) ?? '#C5F2F0'; g.globalAlpha = 0.92; }
    else g.strokeStyle = paintColor;
    g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0] + 0.01, b[1]); g.stroke();
    if (mode === 'brush' && brush !== 'acrylic') {
      const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4) + 1;
      for (let i = 0; i < n; i++) {
        const t = Math.random(); const x = a[0] + (b[0] - a[0]) * t + (Math.random() - 0.5) * brushSize; const y = a[1] + (b[1] - a[1]) * t + (Math.random() - 0.5) * brushSize;
        g.globalAlpha = 0.5 + Math.random() * 0.5;
        g.fillStyle = brush === 'opal' ? ['#FFFFFF', '#B7FDD5', '#FBD7E9', '#C5F2F0'][i % 4] : (i % 2 ? '#FFFFFF' : '#F5F5F5');
        g.beginPath(); g.arc(x, y, 0.5 + Math.random() * (brush === 'opal' ? 1.8 : 1.3), 0, Math.PI * 2); g.fill();
      }
      g.globalAlpha = 1;
    }
    g.restore();
    // giới hạn trong vùng quai + đế (chỉ vùng vừa vẽ)
    if (mode === 'brush') {
      const pad = brushSize + 4;
      const x0 = Math.max(0, Math.floor((Math.min(a[0], b[0]) - pad) * PS)), y0 = Math.max(0, Math.floor((Math.min(a[1], b[1]) - pad) * PS));
      const x1 = Math.min(c.width, Math.ceil((Math.max(a[0], b[0]) + pad) * PS)), y1 = Math.min(c.height, Math.ceil((Math.max(a[1], b[1]) + pad) * PS));
      if (x1 > x0 && y1 > y0) {
        // destination-in ảnh hưởng toàn canvas → giới hạn bằng clip theo vùng nét vừa vẽ
        g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip();
        g.globalCompositeOperation = 'destination-in';
        g.drawImage(maskCanvas(sceneRef.current.shape, PS), 0, 0);
        g.restore();
      }
    }
    setTick((t) => t + 1);
  };
  const clipPaintToShape = (shapeId: string) => {
    const c = paintRef.current!; const g = c.getContext('2d')!;
    g.save(); g.globalCompositeOperation = 'destination-in'; g.drawImage(maskCanvas(shapeId, PS), 0, 0); g.restore();
  };

  /* ---------- con trỏ trên canvas ---------- */
  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = toStage(e);
    const s = sceneRef.current;
    if (mode !== 'select') {
      drag.current = { kind: 'paint', last: p, before: s, moved: false };
      paintSeg(p, p);
      return;
    }
    if (selItem) {
      const h = handleAt(selItem, p[0], p[1], handleR * 1.3);
      if (h === 'del') { removeItem(selItem.id); return; }
      if (h === 'rotate') { drag.current = { kind: 'rotate', id: selItem.id, before: s }; return; }
      if (h === 'scale') { drag.current = { kind: 'scale', id: selItem.id, d0: Math.hypot(p[0] - selItem.x, p[1] - selItem.y), s0: selItem.scale, before: s }; return; }
    }
    const hit = itemAt(s.items, p[0], p[1]);
    if (hit) { setSelected(hit.id); drag.current = { kind: 'move', id: hit.id, dx: p[0] - hit.x, dy: p[1] - hit.y, before: s }; }
    else setSelected(null);
  };
  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const p = toStage(e);
    const d = drag.current;
    if (!d) {
      if (mode !== 'select') { setCursor('crosshair'); return; }
      const h = selItem && handleAt(selItem, p[0], p[1], handleR * 1.3);
      setCursor(h === 'rotate' ? 'grab' : h === 'scale' ? 'nwse-resize' : h === 'del' ? 'pointer' : itemAt(sceneRef.current.items, p[0], p[1]) ? 'move' : 'default');
      return;
    }
    if (d.kind === 'paint') { paintSeg(d.last, p); d.last = p; d.moved = true; return; }
    const it = sceneRef.current.items.find((i) => i.id === d.id); if (!it) return;
    if (d.kind === 'move') patchItem(d.id, { x: clampN(p[0] - d.dx, view.x + 10, view.x + view.w - 10), y: clampN(p[1] - d.dy, view.y + 10, view.y + view.h - 10) }, false);
    else if (d.kind === 'rotate') {
      let a = Math.atan2(p[1] - it.y, p[0] - it.x) + Math.PI / 2;
      if (e.shiftKey) a = Math.round(a / (Math.PI / 12)) * (Math.PI / 12);
      patchItem(d.id, { rotation: a }, false);
    } else if (d.kind === 'scale') patchItem(d.id, { scale: clampN((d.s0 * Math.hypot(p[0] - it.x, p[1] - it.y)) / Math.max(1, d.d0), 0.3, 3) }, false);
  };
  const onUp = () => {
    const d = drag.current; drag.current = null;
    if (!d) return;
    if (d.kind === 'paint') {
      const url = paintRef.current!.toDataURL('image/png');
      paintURL.current = url;
      const s = sceneRef.current;
      const pg = { ...s.paintGroups };
      if (mode === 'brush') { const gid = BRUSHES.find((b) => b.id === brush)!.group; pg[gid] = (pg[gid] ?? 0) + 1; }
      pushPast(d.before);
      setScene({ ...s, paint: url, paintGroups: pg });
      return;
    }
    if (d.before !== sceneRef.current) pushPast(d.before);
  };

  /* ---------- bàn phím ---------- */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT' || t.isContentEditable)) return;
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === 'z' && !e.shiftKey) { e.preventDefault(); undo(); }
      else if (mod && (e.key.toLowerCase() === 'y' || (e.key.toLowerCase() === 'z' && e.shiftKey))) { e.preventDefault(); redo(); }
      else if ((e.key === 'Delete' || e.key === 'Backspace') && selected) { e.preventDefault(); removeItem(selected); }
      else if (selected && e.key.startsWith('Arrow')) {
        e.preventDefault();
        const it = sceneRef.current.items.find((i) => i.id === selected); if (!it) return;
        const st = e.shiftKey ? 10 : 2;
        const dx = e.key === 'ArrowLeft' ? -st : e.key === 'ArrowRight' ? st : 0, dy = e.key === 'ArrowUp' ? -st : e.key === 'ArrowDown' ? st : 0;
        patchItem(selected, { x: it.x + dx, y: it.y + dy });
      } else if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected, undo, redo]);

  /* ---------- gợi ý bộ DIY ---------- */
  const scores = useMemo(() => {
    const sc: Record<GroupId, number> = { denim: 0, bedazzled: 0, coquette: 0 };
    for (const it of scene.items) { const d = accessoryByKey(it.kind); if (d) sc[d.group] += 1; }
    const mg = MATERIALS.find((m) => m.id === scene.strapMaterial)?.group; if (mg) sc[mg] += 2;
    for (const [g, n] of Object.entries(scene.paintGroups)) sc[g as GroupId] += Math.min(2, (n ?? 0) * 0.5);
    return sc;
  }, [scene]);
  const total = scores.denim + scores.bedazzled + scores.coquette;
  const best = GROUPS.reduce((a, b) => (scores[b.id] > scores[a.id] ? b : a), GROUPS[0]);
  const isEmpty = scene.items.length === 0 && !scene.paint && scene.strapMaterial === DEFAULT_SCENE.strapMaterial && scene.strapColor === DEFAULT_SCENE.strapColor && scene.shape === DEFAULT_SCENE.shape && scene.sole === DEFAULT_SCENE.sole;

  /* ---------- lưu / xuất ---------- */
  const save = () => {
    if (isEmpty) { say('Thêm một chi tiết cho đôi guốc trước khi lưu nha!'); return; }
    try {
      const data = scene.paint && scene.paint.length > 2_500_000 ? { ...scene, paint: null } : scene;
      saveStudio(data);
      say(data.paint === scene.paint ? 'Đã lưu thiết kế trên trình duyệt của bạn.' : 'Đã lưu (lớp vẽ quá lớn nên không được lưu).');
      sfx.success(); award('custom');
    } catch {
      say('Trình duyệt đầy bộ nhớ — hãy xuất PNG để giữ thiết kế nhé.');
    }
  };
  const exportPng = async () => {
    if (isEmpty) { say('Thêm một chi tiết cho đôi guốc trước khi xuất ảnh nha!'); return; }
    try { await document.fonts?.load('40px Daybreaker'); } catch { /* bỏ qua */ }
    const k = 2; const c = document.createElement('canvas'); c.width = STAGE_W * k; c.height = STAGE_H * k;
    const ctx = c.getContext('2d')!; ctx.scale(k, k);
    drawExportBackground(ctx);
    ctx.save(); ctx.translate(0, 30); renderScene(ctx, scene, { paint: paintRef.current }); ctx.restore();
    const logo = getImg('/assets/brand/logo.webp');
    if (logo) { const lw = 150; ctx.globalAlpha = 0.92; ctx.drawImage(logo, STAGE_W - lw - 28, STAGE_H - lw * (logo.naturalHeight / logo.naturalWidth) - 24, lw, lw * (logo.naturalHeight / logo.naturalWidth)); ctx.globalAlpha = 1; }
    ctx.fillStyle = '#0B2140'; ctx.font = '34px Daybreaker, serif'; ctx.fillText('Lộc Cộc Chất Riêng', 32, 58);
    ctx.fillStyle = '#3A4E6E'; ctx.font = '600 16px "SVN-Gilroy", sans-serif'; ctx.fillText(`Thiết kế tại Mộc Studio · Gợi ý: ${total > 0 ? best.kit : 'Bộ DIY Mộc Giai Kỳ'}`, 32, 86);
    ctx.fillStyle = '#3A4E6E'; ctx.font = '500 12px "SVN-Gilroy", sans-serif'; ctx.fillText('Mộc Giai Kỳ – Guốc Mộc Bình Dương · Website mô phỏng đồ án', 32, STAGE_H - 26);
    c.toBlob((b) => {
      if (!b) return;
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'moc-studio-thiet-ke.png';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      say('Đã xuất ảnh PNG thiết kế của bạn!'); sfx.success(); award('custom');
    }, 'image/png');
  };
  const doReset = () => {
    commit({ ...DEFAULT_SCENE });
    loadPaint(null); setSelected(null); setResetOpen(false); say('Đã làm mới khung thiết kế. Bấm Hoàn tác nếu đổi ý.');
  };

  const closeTour = () => { setTour(null); setTutorialSeen(); };
  const sortedLayers = [...scene.items].sort((a, b) => b.z - a.z);
  const groupInfo = GROUPS.find((g) => g.id === group)!;

  return (
    <div className="page studio-page">
      <section className="studio-head container-wide">
        <div>
          <span className="eyebrow">Mộc Studio</span>
          <h1 className="h-l">Tự tay dệt chất riêng</h1>
          <p className="lead">Chọn dáng đế, phối quai, đính phụ kiện từ ba bộ DIY và vẽ họa tiết của riêng bạn. Thiết kế chỉ được lưu trên trình duyệt này.</p>
        </div>
        <button className="btn btn-sm btn-ghost" onClick={() => setTour(0)}><Sparkle width={18} height={18} /> Hướng dẫn cùng Cộc</button>
      </section>

      <div className="studio-grid container-wide">
        <section className="studio-stage" aria-label="Khung thiết kế guốc">
          <div className="studio-toolbar" role="toolbar" aria-label="Công cụ">
            <div className="seg" role="radiogroup" aria-label="Chế độ">
              <button role="radio" aria-checked={mode === 'select'} className={mode === 'select' ? 'on' : ''} onClick={() => setMode('select')} title="Chọn & di chuyển"><Hand width={20} height={20} /><span>Chọn</span></button>
              <button role="radio" aria-checked={mode === 'brush'} className={mode === 'brush' ? 'on' : ''} onClick={() => { setMode('brush'); setTab('paint'); }} title="Cọ vẽ"><Brush width={20} height={20} /><span>Cọ</span></button>
              <button role="radio" aria-checked={mode === 'eraser'} className={mode === 'eraser' ? 'on' : ''} onClick={() => { setMode('eraser'); setTab('paint'); }} title="Tẩy"><Eraser width={20} height={20} /><span>Tẩy</span></button>
            </div>
            <div className="tool-row">
              <span className="tool-hist">
              <button className="icon-btn" onClick={undo} disabled={!hist.undo} aria-label="Hoàn tác (Ctrl+Z)" title="Hoàn tác"><Undo /></button>
              <button className="icon-btn" onClick={redo} disabled={!hist.redo} aria-label="Làm lại (Ctrl+Y)" title="Làm lại"><Redo /></button>
              <button className="icon-btn" onClick={() => setResetOpen(true)} aria-label="Làm mới thiết kế" title="Làm mới"><Reset /></button>
              </span>
              <button className="btn btn-sm btn-teal" onClick={save}><Save width={18} height={18} /> Lưu</button>
              <button className="btn btn-sm" onClick={exportPng}><Download width={18} height={18} /> Xuất PNG</button>
            </div>
          </div>

          <div className="studio-canvas-wrap" ref={wrapRef}>
            <canvas
              ref={canvasRef}
              className="studio-canvas"
              style={{ cursor, height: dims.w * (view.h / view.w) }}
              onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
              role="img"
              aria-label={`Thiết kế guốc: ${SHAPES.find((s) => s.id === scene.shape)?.name}, quai ${MATERIALS.find((m) => m.id === scene.strapMaterial)?.name}, ${scene.items.length} phụ kiện`}
            />
            <span className="mask-note">{mode === 'select' ? 'Chạm phụ kiện để chọn · kéo để di chuyển' : mode === 'brush' ? 'Cọ chỉ tô trong vùng quai & đế guốc' : 'Tẩy nét vẽ trên quai & đế'}</span>
            {toast && <div className="studio-toast" role="status">{toast}</div>}
          </div>

          {selItem && mode === 'select' && (
            <div className="item-bar" aria-label="Điều chỉnh phụ kiện đang chọn">
              <strong>{accessoryByKey(selItem.kind)?.label}</strong>
              <label>Kích thước
                <input type="range" min={30} max={300} value={Math.round(selItem.scale * 100)}
                  onPointerDown={liveStart} onPointerUp={liveEnd} onKeyDown={liveStart} onKeyUp={liveEnd} onBlur={liveEnd}
                  onChange={(e) => { liveStart(); patchItem(selItem.id, { scale: Number(e.target.value) / 100 }, false); }} />
              </label>
              <label>Xoay
                <input type="range" min={-180} max={180} value={Math.round((((selItem.rotation * 180) / Math.PI + 540) % 360) - 180)}
                  onPointerDown={liveStart} onPointerUp={liveEnd} onKeyDown={liveStart} onKeyUp={liveEnd} onBlur={liveEnd}
                  onChange={(e) => { liveStart(); patchItem(selItem.id, { rotation: (Number(e.target.value) * Math.PI) / 180 }, false); }} />
              </label>
              <div className="item-actions">
                <button className="icon-btn" onClick={() => reorder(selItem.id, 1)} aria-label="Đưa lên một lớp" title="Đưa lên"><Up /></button>
                <button className="icon-btn" onClick={() => reorder(selItem.id, -1)} aria-label="Đưa xuống một lớp" title="Đưa xuống"><Down /></button>
                <button className="icon-btn" onClick={() => duplicate(selItem.id)} aria-label="Nhân bản" title="Nhân bản"><Plus /></button>
                <button className="icon-btn danger" onClick={() => removeItem(selItem.id)} aria-label="Xoá phụ kiện" title="Xoá"><Trash /></button>
              </div>
            </div>
          )}
        </section>

        <aside className="studio-panel pearl-frame">
          <div className="studio-tabs" role="tablist">
            {([['base', 'Dáng & quai'], ['acc', 'Phụ kiện'], ['paint', 'Cọ vẽ'], ['layers', `Lớp (${scene.items.length})`]] as [Tab, string][]).map(([id, label]) => (
              <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => { setTab(id); if (id === 'paint' && mode === 'select') setMode('brush'); if (id !== 'paint' && mode !== 'select') setMode('select'); }}>{label}</button>
            ))}
          </div>

          <div className="studio-tabpanel" role="tabpanel">
            {tab === 'base' && (
              <>
                <h3 className="panel-h">Dáng guốc</h3>
                <div className="opt-list">
                  {SHAPES.map((s) => (
                    <button key={s.id} className={`opt ${scene.shape === s.id ? 'on' : ''}`} aria-pressed={scene.shape === s.id}
                      onClick={() => { if (scene.shape === s.id) return; clipPaintToShape(s.id); const url = scene.paint ? paintRef.current!.toDataURL('image/png') : null; paintURL.current = url; update({ shape: s.id, paint: url }); sfx.clack(1); }}>
                      <svg viewBox="100 180 820 450" aria-hidden><path d={s.side} fill="#D7AA78" /><path d={s.top} fill="#F1D6B0" /><path d={s.strap} fill="#ED2E8F" /></svg>
                      <span><strong>{s.name}</strong>{s.id === 'got-vuong' && <em> (mẫu bộ DIY)</em>}<small>{s.note}</small></span>
                    </button>
                  ))}
                </div>
                <h3 className="panel-h">Màu quai</h3>
                <div className="swatches">
                  {STRAP_COLORS.map((c) => (
                    <button key={c.hex} className={`sw ${scene.strapColor === c.hex ? 'on' : ''}`} style={{ background: c.hex }} aria-label={c.name} aria-pressed={scene.strapColor === c.hex} title={c.name} onClick={() => update({ strapColor: c.hex })} />
                  ))}
                </div>
                <h3 className="panel-h">Chất liệu quai</h3>
                <div className="mat-list">
                  {MATERIALS.map((m) => (
                    <button key={m.id} className={`mat ${scene.strapMaterial === m.id ? 'on' : ''}`} aria-pressed={scene.strapMaterial === m.id} onClick={() => update({ strapMaterial: m.id })}>
                      <span className={`mat-sw mat-${m.id.startsWith('denim') ? 'denim' : m.id}`} style={m.tex ? { backgroundImage: `url(${m.tex})`, backgroundColor: scene.strapColor } : { backgroundColor: scene.strapColor }} />
                      {m.name}
                    </button>
                  ))}
                </div>
                {scene.strapMaterial.startsWith('denim') && <p className="hint">Denim giữ màu vải gốc; màu quai dùng cho lòng quai.</p>}
                <h3 className="panel-h">Lớp phủ đế gỗ</h3>
                <div className="chips">
                  {SOLE_FINISHES.map((f) => (
                    <button key={f.id} className={`chip ${scene.sole === f.id ? 'chip-navy' : ''}`} aria-pressed={scene.sole === f.id} title={f.note} onClick={() => update({ sole: f.id })}>{f.name}</button>
                  ))}
                </div>
              </>
            )}

            {tab === 'acc' && (
              <>
                <div className="group-tabs" role="radiogroup" aria-label="Nhóm phụ kiện">
                  {GROUPS.map((g) => (
                    <button key={g.id} role="radio" aria-checked={group === g.id} className={`grp grp-${g.id} ${group === g.id ? 'on' : ''}`} onClick={() => setGroup(g.id)}>
                      <strong>{g.name}</strong><small>{g.desc}</small>
                    </button>
                  ))}
                </div>
                {groupInfo.families.map((fam) => (
                  <div key={fam}>
                    <h3 className="panel-h">{fam}</h3>
                    <div className="acc-grid">
                      {ACCESSORIES.filter((a) => a.group === group && a.family === fam).map((a) => (
                        <button key={a.key} className="acc" onClick={() => addItem(a)} aria-label={`Thêm ${a.label}`} title={a.label}>
                          <AccThumb def={a} tick={tick} /><span>{a.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                <p className="hint">{GROUP_PAINT_NOTE[group]} <button className="link-btn" onClick={() => { setTab('paint'); setMode('brush'); setBrush(group === 'bedazzled' ? 'shimmer' : 'acrylic'); }}>Mở cọ vẽ</button></p>
              </>
            )}

            {tab === 'paint' && (
              <>
                <div className="seg wide" role="radiogroup" aria-label="Công cụ vẽ">
                  <button role="radio" aria-checked={mode === 'brush'} className={mode === 'brush' ? 'on' : ''} onClick={() => setMode('brush')}><Brush width={18} height={18} /> Cọ vẽ</button>
                  <button role="radio" aria-checked={mode === 'eraser'} className={mode === 'eraser' ? 'on' : ''} onClick={() => setMode('eraser')}><Eraser width={18} height={18} /> Tẩy</button>
                  <button role="radio" aria-checked={mode === 'select'} className={mode === 'select' ? 'on' : ''} onClick={() => setMode('select')}><Hand width={18} height={18} /> Chọn</button>
                </div>
                <h3 className="panel-h">Loại màu</h3>
                <div className="opt-list">
                  {BRUSHES.map((b) => (
                    <button key={b.id} className={`opt brush-opt ${brush === b.id ? 'on' : ''}`} aria-pressed={brush === b.id} onClick={() => { setBrush(b.id); setMode('brush'); }}>
                      <span className={`brush-sw brush-${b.id}`} style={b.id !== 'opal' ? { background: paintColor } : undefined} />
                      <span><strong>{b.name}</strong><small>{b.note} · bộ {GROUPS.find((g) => g.id === b.group)?.name}{b.id === 'acrylic' ? ' / Denim' : ''}</small></span>
                    </button>
                  ))}
                </div>
                {brush !== 'opal' && (
                  <>
                    <h3 className="panel-h">Màu acrylic</h3>
                    <div className="swatches">
                      {PAINT_COLORS.map((c) => (
                        <button key={c} className={`sw ${paintColor === c ? 'on' : ''}`} style={{ background: c }} aria-label={`Màu ${c}`} aria-pressed={paintColor === c} onClick={() => { setPaintColor(c); setMode('brush'); }} />
                      ))}
                    </div>
                  </>
                )}
                <h3 className="panel-h">Cỡ nét: {brushSize}px</h3>
                <input className="range" type="range" min={3} max={48} value={brushSize} onChange={(e) => setBrushSize(Number(e.target.value))} aria-label="Cỡ nét cọ" />
                <p className="hint">Vùng tô được giới hạn trong quai và đế guốc — vẽ tràn ra ngoài cũng không sao.</p>
                <button className="btn btn-sm btn-ghost" disabled={!scene.paint}
                  onClick={() => { const c = paintRef.current!; c.getContext('2d')!.clearRect(0, 0, c.width, c.height); paintURL.current = null; update({ paint: null, paintGroups: {} }); setTick((t) => t + 1); }}>
                  <Trash width={18} height={18} /> Xoá toàn bộ nét vẽ
                </button>
              </>
            )}

            {tab === 'layers' && (
              <>
                <h3 className="panel-h"><Layers width={18} height={18} /> Thứ tự lớp</h3>
                {sortedLayers.length === 0 && <p className="hint">Chưa có phụ kiện nào. Ghé tab “Phụ kiện” để thêm nha!</p>}
                <ol className="layer-list">
                  {sortedLayers.map((it, i) => {
                    const d = accessoryByKey(it.kind);
                    return (
                      <li key={it.id} className={selected === it.id ? 'on' : ''}>
                        <button className="layer-name" onClick={() => { setSelected(it.id); setMode('select'); }}>{d?.label ?? it.kind}<small>{GROUPS.find((g) => g.id === d?.group)?.name}</small></button>
                        <button className="icon-btn" onClick={() => reorder(it.id, 1)} disabled={i === 0} aria-label={`Đưa ${d?.label} lên`}><Up /></button>
                        <button className="icon-btn" onClick={() => reorder(it.id, -1)} disabled={i === sortedLayers.length - 1} aria-label={`Đưa ${d?.label} xuống`}><Down /></button>
                        <button className="icon-btn danger" onClick={() => removeItem(it.id)} aria-label={`Xoá ${d?.label}`}><Trash /></button>
                      </li>
                    );
                  })}
                </ol>
                <p className="hint">Lớp vẽ tay luôn nằm dưới phụ kiện, trên quai và đế. Phím tắt: Delete xoá, Ctrl+Z hoàn tác, Ctrl+Y làm lại, mũi tên để nhích.</p>
              </>
            )}
          </div>
        </aside>
      </div>

      <section className="container-wide studio-reco">
        <div className="reco-card pearl-frame">
          <Mascot who="coc" height={150} />
          <div>
            <span className="eyebrow">Cộc gợi ý</span>
            {total > 0 ? (
              <>
                <h2 className="h-m">Thiết kế này hợp với {best.kit}</h2>
                <p className="muted">Phong cách {best.desc.toLowerCase()}. Bộ kit có sẵn guốc mộc, quai, đinh, búa, keo dán, nhíp gắp cùng phụ kiện {best.families.join(', ').toLowerCase()} để bạn tự làm thật tại nhà.</p>
                <div className="reco-meter" aria-label="Mức độ phù hợp với từng bộ DIY">
                  {GROUPS.map((g) => (
                    <span key={g.id} className={`m m-${g.id}`} style={{ flexGrow: Math.max(0.15, scores[g.id]) }}>{g.name}</span>
                  ))}
                </div>
                <Link to={ROUTES.product(best.slug)} className="btn btn-lg">Mang thiết kế này về nhà <Arrow width={20} height={20} /></Link>
              </>
            ) : (
              <>
                <h2 className="h-m">Thêm phụ kiện để Cộc gợi ý bộ DIY hợp gu nha!</h2>
                <p className="muted">Chọn chất liệu quai hoặc thêm vài phụ kiện Denim, Bedazzled, Coquette — Cộc sẽ tìm bộ kit hợp với thiết kế của bạn.</p>
                <Link to={ROUTES.shop} className="btn btn-ghost">Xem ba bộ DIY</Link>
              </>
            )}
          </div>
        </div>
      </section>

      {tour !== null && (
        <div className="studio-tour" role="dialog" aria-modal="true" aria-label="Hướng dẫn sử dụng Mộc Studio">
          <div className="tour-inner">
            <Mascot who="coc" height={210} className="tour-mascot" />
            <div className="cloud-bubble tour-bubble">
              <span className="tour-step">Bước {tour + 1}/{TUTORIAL.length}</span>
              <h3>{TUTORIAL[tour].title}</h3>
              <p>{TUTORIAL[tour].text}</p>
              <div className="tour-dots" aria-hidden>{TUTORIAL.map((_, i) => <i key={i} className={i === tour ? 'on' : ''} />)}</div>
              <div className="tour-actions">
                <button className="btn btn-sm btn-ghost" onClick={closeTour}>Bỏ qua</button>
                {tour > 0 && <button className="btn btn-sm btn-ghost" onClick={() => setTour(tour - 1)}>Quay lại</button>}
                {tour < TUTORIAL.length - 1
                  ? <button className="btn btn-sm" autoFocus onClick={() => { setTour(tour + 1); setTab((['base', 'acc', 'paint', 'base'] as Tab[])[tour + 1]); sfx.pop(); }}>Tiếp theo</button>
                  : <button className="btn btn-sm btn-teal" autoFocus onClick={() => { closeTour(); setTab('base'); sfx.clack(); }}>Bắt đầu sáng tạo</button>}
              </div>
            </div>
          </div>
        </div>
      )}

      <Modal open={resetOpen} onClose={() => setResetOpen(false)} label="Xác nhận làm mới thiết kế">
        <div className="reset-modal">
          <Mascot who="coc" height={120} />
          <h3 className="h-m">Làm mới thiết kế?</h3>
          <p className="muted">Toàn bộ phụ kiện và nét vẽ trên khung sẽ được xoá. Bạn vẫn có thể bấm Hoàn tác ngay sau đó.</p>
          <div className="tour-actions">
            <button className="btn btn-ghost" onClick={() => setResetOpen(false)}>Giữ lại</button>
            <button className="btn" onClick={doReset}>Làm mới</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
