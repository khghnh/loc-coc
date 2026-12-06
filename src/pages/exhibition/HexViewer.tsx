import { useCallback, useEffect, useRef, useState } from 'react';
import { WALLS, FLOOR, CEILING, artworkById, type ExhibitionView, type Hotspot } from '../../data/exhibition';
import { useApp } from '../../state/store';
import { Mascot } from '../../components/Mascot';
import { ArrowLeft, Arrow, Up, Down, Reset, Expand, Close, Eye } from '../../components/Icons';
import { sfx } from '../../lib/sound';

type Look = 'wall' | 'up' | 'down';
const N = 6;
const mod = (n: number, m = N) => ((n % m) + m) % m;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const isReduced = () => useApp.getState().reduceMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export interface ViewerHandle { goTo: (i: number) => void }

/**
 * Phòng triển lãm lục giác: sáu mặt tường đặt trên lăng trụ 6 cạnh, camera ở tâm.
 * Xoay camera (rotateY) khi kéo/vuốt hoặc bấm mũi tên; nhìn lên/xuống bằng rotateX + lớp ảnh trần/sàn.
 * Ở trạng thái nghỉ, mỗi góc hiển thị phẳng đúng tỉ lệ ảnh 16:9 nên hotspot (%) luôn khớp vị trí.
 */
export function HexViewer({ onHotspot, tour, onTourEnd, onTourStart, apiRef }: {
  onHotspot: (h: Hotspot) => void;
  tour: boolean;
  onTourEnd: (completed?: boolean) => void;
  onTourStart: () => void;
  apiRef: React.MutableRefObject<ViewerHandle | null>;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 960, h: 540 });
  const [disp, setDisp] = useState(0);
  const dispRef = useRef(0);
  const raf = useRef<number>();
  const [look, setLook] = useState<Look>('wall');
  const [fs, setFs] = useState(false);
  const [moving, setMoving] = useState(false);
  const drag = useRef<{ x: number; y: number; start: number; active: boolean; t: number; id: number } | null>(null);
  const visited = useApp((s) => s.wallsVisited);
  const visitWall = useApp((s) => s.visitWall);

  const current = mod(Math.round(disp));
  const wall = WALLS[current];

  /* ---- kích thước sân khấu ---- */
  useEffect(() => {
    const el = stageRef.current; if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: e.contentRect.width, h: e.contentRect.height }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /* ---- chuyển động camera ---- */
  const setD = (v: number) => { dispRef.current = v; setDisp(v); };
  const animateTo = useCallback((target: number, dur = 900) => {
    cancelAnimationFrame(raf.current!);
    const from = dispRef.current;
    if (isReduced() || Math.abs(target - from) < 0.001) { setD(target); setMoving(false); return; }
    const t0 = performance.now();
    const d = dur * Math.min(1.6, Math.max(0.6, Math.abs(target - from)));
    setMoving(true);
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / d);
      setD(from + (target - from) * ease(t));
      if (t < 1) raf.current = requestAnimationFrame(tick); else setMoving(false);
    };
    raf.current = requestAnimationFrame(tick);
  }, []);
  useEffect(() => () => cancelAnimationFrame(raf.current!), []);

  const goTo = useCallback((i: number) => {
    const cur = Math.round(dispRef.current);
    const diff = mod(i - mod(cur) + 3) - 3;
    setLook('wall');
    if (diff !== 0) sfx.clack(2);
    animateTo(cur + diff);
  }, [animateTo]);
  const step = useCallback((d: number) => { setLook('wall'); sfx.clack(2); animateTo(Math.round(dispRef.current) + d); }, [animateTo]);
  apiRef.current = { goTo };

  /* ---- ghi nhận góc đã tham quan khi camera dừng ---- */
  useEffect(() => {
    if (moving || drag.current?.active || look !== 'wall') return;
    if (Math.abs(disp - Math.round(disp)) > 0.01) return;
    const id = WALLS[mod(Math.round(disp))].id;
    const t = setTimeout(() => visitWall(id), 450);
    return () => clearTimeout(t);
  }, [disp, moving, look, visitWall]);

  /* ---- kéo / vuốt ---- */
  const onPointerDown = (e: React.PointerEvent) => {
    if (look !== 'wall' || e.button > 0) return;
    cancelAnimationFrame(raf.current!); setMoving(false);
    drag.current = { x: e.clientX, y: e.clientY, start: dispRef.current, active: false, t: performance.now(), id: e.pointerId };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current; if (!d) return;
    const dx = e.clientX - d.x;
    if (!d.active) {
      if (Math.abs(dx) < 7 || Math.abs(dx) < Math.abs(e.clientY - d.y)) return;
      d.active = true;
      stageRef.current?.setPointerCapture(d.id);
    }
    setD(d.start - dx / Math.max(320, size.w) * 1.1);
  };
  const endDrag = () => {
    const d = drag.current; drag.current = null;
    if (!d) return;
    if (!d.active) { if (Math.abs(dispRef.current - Math.round(dispRef.current)) > 0.001) animateTo(Math.round(dispRef.current)); return; }
    const delta = dispRef.current - d.start;
    const base = Math.round(d.start);
    const quick = performance.now() - d.t < 300 && Math.abs(delta) > 0.06;
    let target = Math.round(dispRef.current);
    if (target === base && (Math.abs(delta) > 0.18 || quick)) target = base + Math.sign(delta);
    if (target !== base) sfx.clack(2);
    animateTo(target, 650);
  };

  /* ---- nhìn lên / xuống ---- */
  const lookTo = (l: Look) => { sfx.pop(); setLook((cur) => (cur === l ? 'wall' : l)); };

  /* ---- toàn màn hình (Fullscreen API trên toàn trang để modal vẫn hiển thị; dự phòng bằng CSS) ---- */
  const toggleFs = async () => {
    sfx.pop();
    if (fs) {
      if (document.fullscreenElement) await document.exitFullscreen().catch(() => undefined);
      setFs(false); return;
    }
    setFs(true);
    const root = document.documentElement as HTMLElement & { webkitRequestFullscreen?: () => void };
    try { if (root.requestFullscreen) await root.requestFullscreen(); else root.webkitRequestFullscreen?.(); } catch { /* dùng chế độ toàn khung hình CSS */ }
    wrapRef.current?.focus();
  };
  useEffect(() => {
    const onChange = () => { if (!document.fullscreenElement) setFs(false); };
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);
  useEffect(() => {
    document.body.style.overflow = fs ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [fs]);
  useEffect(() => () => { if (document.fullscreenElement) document.exitFullscreen().catch(() => undefined); }, []);

  const reset = () => { sfx.pop(); setLook('wall'); goTo(0); };

  /* ---- bàn phím ---- */
  const onKey = (e: React.KeyboardEvent) => {
    if (document.querySelector('.modal-backdrop')) return;
    const tag = (e.target as HTMLElement).tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sfx.pop(); setLook(look === 'down' ? 'wall' : 'up'); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); sfx.pop(); setLook(look === 'up' ? 'wall' : 'down'); }
    else if (e.key === 'Escape') { if (look !== 'wall') setLook('wall'); else if (fs) toggleFs(); }
  };

  /* ---- hình học lăng trụ ---- */
  const a = (size.w * Math.sqrt(3)) / 2;
  const tilt = look === 'up' ? 38 : look === 'down' ? -38 : 0;
  const visitedCount = WALLS.filter((w) => visited.includes(w.id)).length;
  const overlay: ExhibitionView | null = look === 'up' ? CEILING : look === 'down' ? FLOOR : null;

  return (
    <div className={`hexv ${fs ? 'is-fs' : ''}`} ref={wrapRef} tabIndex={0} onKeyDown={onKey} aria-label="Triển lãm Mộc Giao Thời. Dùng phím mũi tên trái phải để xoay, lên xuống để nhìn trần và sàn." role="region">
      <div className="hexv-top">
        <div className="hexv-title">
          <span className="hexv-code">{overlay ? overlay.code : wall.code}</span>
          <div>
            <strong>{overlay ? overlay.name : `Góc ${wall.code} – ${wall.name}`}</strong>
            <span>{overlay ? overlay.desc : wall.desc}</span>
          </div>
        </div>
        <div className="hexv-progress" aria-label={`Đã khám phá ${visitedCount} trên 6 góc`}>
          <Eye width={18} height={18} /> {visitedCount}/6 góc
          <span className="hexv-bar"><i style={{ width: `${(visitedCount / 6) * 100}%` }} /></span>
        </div>
        {fs && <button className="icon-btn hexv-exit" onClick={toggleFs} aria-label="Thoát toàn màn hình"><Close /></button>}
      </div>

      <div className="hexv-stage-wrap">
        <div
          className={`hexv-stage ${look !== 'wall' ? 'is-looking' : ''}`}
          ref={stageRef}
          style={{ perspective: `${a}px` }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          <div className="hexv-tilt" style={{ transform: `translateZ(${a}px) rotateX(${tilt}deg)` }}>
            <div className="hexv-scene" style={{ transform: `rotateY(${disp * 60}deg)` }}>
              {WALLS.map((w, i) => {
                const d = mod(i - disp + 3) - 3;
                if (Math.abs(d) >= 0.999) return null;
                const front = Math.abs(d) < 0.5 && look === 'wall';
                return (
                  <div key={w.id} className={`hexv-panel ${front ? 'is-front' : ''}`} style={{ transform: `rotateY(${-i * 60}deg) translateZ(${-a}px)` }} aria-hidden={!front}>
                    <WallFace view={w} interactive={front && !moving} onHotspot={onHotspot} />
                  </div>
                );
              })}
            </div>
          </div>

          <div className={`hexv-overlay ov-${look}`} aria-hidden={!overlay}>
            {[CEILING, FLOOR].map((v) => (
              <div key={v.id} className={`hexv-ov-face ov-${v.id} ${overlay?.id === v.id ? 'on' : ''}`}>
                <WallFace view={v} interactive={false} onHotspot={onHotspot} />
              </div>
            ))}
          </div>

          {look === 'wall' && !moving && <div className="hexv-drag-hint" aria-hidden>⟵ Kéo để xoay ⟶</div>}
        </div>
      </div>

      <div className="hexv-controls">
        <div className="hexv-btns" role="toolbar" aria-label="Điều hướng triển lãm">
          <button className="hexv-btn" onClick={() => step(-1)} aria-label="Góc bên trái"><ArrowLeft /></button>
          <button className={`hexv-btn ${look === 'up' ? 'on' : ''}`} onClick={() => lookTo('up')} aria-pressed={look === 'up'} aria-label="Nhìn lên trần"><Up /><span>Trần</span></button>
          <button className={`hexv-btn ${look === 'down' ? 'on' : ''}`} onClick={() => lookTo('down')} aria-pressed={look === 'down'} aria-label="Nhìn xuống sàn"><Down /><span>Sàn</span></button>
          {look !== 'wall' && <button className="hexv-btn hexv-back" onClick={() => { sfx.pop(); setLook('wall'); }}><span>Quay lại góc ngang</span></button>}
          <button className="hexv-btn" onClick={() => step(1)} aria-label="Góc bên phải"><Arrow /></button>
          <span className="hexv-sep" />
          <button className="hexv-btn" onClick={reset} aria-label="Về góc chính diện" title="Về góc chính diện"><Reset /></button>
          <button className="hexv-btn" onClick={toggleFs} aria-label={fs ? 'Thoát toàn màn hình' : 'Toàn màn hình'} title="Toàn màn hình"><Expand /></button>
          {!tour
            ? <button className="hexv-btn hexv-tour" onClick={onTourStart}><Mascot who="loc" height={30} alt="" /> <span>Đi theo Lộc</span></button>
            : <button className="hexv-btn hexv-tour on" onClick={() => onTourEnd(false)}><span>Kết thúc tour</span></button>}
        </div>
        <HexMap current={current} disp={disp} look={look} visited={visited} onPick={(i) => goTo(i)} />
      </div>

      {tour && (
        <div className="hexv-tourbox">
          <Mascot who="loc" height={92} />
          <div className="cloud-bubble">
            <strong>Góc {wall.code} · {wall.name}</strong>
            <p>{wall.tip}</p>
            <div className="hexv-tour-actions">
              {current < 5
                ? <button className="btn btn-sm" onClick={() => goTo(current + 1)}>Góc tiếp theo <Arrow width={16} height={16} /></button>
                : <button className="btn btn-sm btn-teal" onClick={() => onTourEnd(true)}>Hoàn thành tour</button>}
              <button className="btn btn-sm btn-ghost" onClick={() => onTourEnd(false)}>Tự khám phá</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Một mặt tường: ảnh phối cảnh + hotspot định vị theo % */
function WallFace({ view, interactive, onHotspot }: { view: ExhibitionView; interactive: boolean; onHotspot: (h: Hotspot) => void }) {
  return (
    <div className="wall-face">
      <img src={view.image} alt={`Góc ${view.code} – ${view.name}: ${view.desc}`} draggable={false} />
      {view.isPlaceholder && (
        <>
          <div className="wall-plaque"><span>{view.code}</span>{view.name}</div>
          <div className="wall-temp">Ảnh render tạm thời – sẽ thay bằng phối cảnh 3D</div>
        </>
      )}
      {view.hotspots.map((h) => {
        const art = h.kind === 'artwork' ? artworkById(h.ref) : null;
        const thumb = view.isPlaceholder ? (art ? art.poster : h.ref === 'mission' ? '/assets/exhibition/poster-trien-lam.webp' : null) : null;
        return (
          <button
            key={h.id}
            className={`hs hs-${h.kind}`}
            style={{ left: `${h.x - h.w / 2}%`, top: `${h.y - h.h / 2}%`, width: `${h.w}%`, height: `${h.h}%` }}
            onClick={() => { if (interactive) { sfx.pop(); onHotspot(h); } }}
            tabIndex={interactive ? 0 : -1}
            aria-label={`Xem: ${h.label}`}
          >
            {thumb && <img src={thumb} alt="" className="hs-thumb" draggable={false} loading="lazy" />}
            <span className="hs-dot" aria-hidden><i /></span>
            <span className="hs-label">{h.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Mini-map lục giác: sáu cạnh = sáu mặt tường, hình quạt = hướng nhìn hiện tại */
function HexMap({ current, disp, look, visited, onPick }: { current: number; disp: number; look: Look; visited: string[]; onPick: (i: number) => void }) {
  const R = 46; const c = 60;
  const pt = (deg: number, r = R) => [c + r * Math.sin((deg * Math.PI) / 180), c - r * Math.cos((deg * Math.PI) / 180)];
  return (
    <svg className="hexmap" viewBox="0 0 120 120" role="group" aria-label="Bản đồ lục giác các góc triển lãm">
      <circle cx={c} cy={c} r="58" fill="rgba(255,255,255,.08)" />
      <g transform={`rotate(${disp * 60} ${c} ${c})`} className="hexmap-cam">
        <path d={`M${c} ${c} L${pt(-30, 40).join(' ')} A40 40 0 0 1 ${pt(30, 40).join(' ')} Z`} fill="#3FD1CD" fillOpacity={look === 'wall' ? 0.35 : 0.12} />
        <circle cx={c} cy={c} r="5" fill="#B7FDD5" />
      </g>
      {WALLS.map((w, i) => {
        const [x1, y1] = pt(i * 60 - 30); const [x2, y2] = pt(i * 60 + 30); const [lx, ly] = pt(i * 60, R + 2);
        const on = i === current; const seen = visited.includes(w.id);
        return (
          <g key={w.id} className="hexmap-wall" onClick={() => onPick(i)} role="button" tabIndex={0} aria-label={`Đi tới góc ${w.code} – ${w.name}${seen ? ' (đã xem)' : ''}`}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(i); } }}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="transparent" strokeWidth="18" />
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={on ? '#ED2E8F' : seen ? '#3FD1CD' : 'rgba(245,245,245,.45)'} strokeWidth={on ? 7 : 5} strokeLinecap="round" />
            <circle cx={lx} cy={ly} r="9" fill={on ? '#ED2E8F' : seen ? '#3FD1CD' : '#13305A'} stroke="#F5F5F5" strokeWidth="1" />
            <text x={lx} y={ly + 3.4} textAnchor="middle" fontSize="9" fontWeight="800" fill={on || seen ? '#0B2140' : '#F5F5F5'} style={{ fill: on ? '#fff' : undefined }}>{w.code}</text>
          </g>
        );
      })}
    </svg>
  );
}

