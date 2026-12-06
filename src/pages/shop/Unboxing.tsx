import { useEffect, useMemo, useRef, useState } from 'react';
import type { Product, KitItem } from '../../data/products';
import { useApp } from '../../state/store';
import { sfx } from '../../lib/sound';
import { Mascot } from '../../components/Mascot';
import { KitItemVisual } from './KitItemArt';
import { Close, Reset } from '../../components/Icons';

type Phase = 'closed' | 'opening' | 'burst' | 'landed';

/** Toạ độ đích (%) cố định: cung tròn phía trên hộp (desktop) hoặc lưới 3 cột (mobile) */
function slots(n: number, narrow: boolean) {
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < n; i++) {
    if (narrow) {
      const cols = 3, r = Math.floor(i / cols), c = i % cols;
      out.push({ x: 18 + c * 32, y: 11 + r * 19 });
    } else {
      const a = Math.PI + (i / Math.max(1, n - 1)) * Math.PI;
      out.push({ x: 50 + Math.cos(a) * 41, y: 60 + Math.sin(a) * 44 });
    }
  }
  return out;
}

/**
 * “Mở hộp cùng Cộc”: chạm để mở nắp → mọi vật phẩm bung ra cùng lúc theo quỹ đạo cong
 * → đáp xuống vị trí cố định → chạm vào từng món để xem tên, số lượng, công dụng.
 */
export function Unboxing({ product, onClose }: { product: Product; onClose: () => void }) {
  const [phase, setPhase] = useState<Phase>('closed');
  const [sel, setSel] = useState<KitItem | null>(null);
  const [run, setRun] = useState(0);
  const reduce = useApp((s) => s.reduceMotion) || (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const timers = useRef<number[]>([]);
  const items = product.items;
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.innerWidth < 640);
  useEffect(() => { const on = () => setNarrow(window.innerWidth < 640); window.addEventListener('resize', on); return () => window.removeEventListener('resize', on); }, []);
  const pos = useMemo(() => slots(items.length, narrow), [items.length, narrow]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (phase !== 'closed') return;
    sfx.pop();
    setPhase('opening');
    const t1 = window.setTimeout(() => { setPhase('burst'); sfx.clack(3); }, reduce ? 50 : 650);
    const t2 = window.setTimeout(() => { setPhase('landed'); sfx.success(); }, reduce ? 450 : 650 + 1250);
    timers.current.push(t1, t2);
  };
  const replay = () => {
    timers.current.forEach(clearTimeout); timers.current = [];
    setSel(null); setPhase('closed'); setRun((r) => r + 1);
  };

  const speech =
    phase === 'closed' ? 'Chạm vào hộp để mở cùng Cộc nha!'
      : phase === 'landed' ? (sel ? `${sel.name}${sel.qty ? ` · ${sel.qty}` : ''}` : 'Ta-da! Chạm vào từng món để xem công dụng nè.')
        : 'Một, hai, ba… mở nè!';

  return (
    <div className={`unbox ${reduce ? 'is-reduced' : ''}`} style={{ ['--accent' as string]: product.accent }}>
      <div className="unbox-head">
        <div>
          <span className="eyebrow">Mở hộp cùng Cộc</span>
          <h2 className="h-m">{product.name}</h2>
        </div>
        <div className="unbox-tools">
          <button className="btn btn-sm btn-ghost" onClick={replay} disabled={phase === 'closed'}><Reset width={18} /> Mở lại</button>
          <button className="btn btn-sm btn-navy" onClick={onClose}><Close width={18} /> Đóng</button>
        </div>
      </div>

      <div className="unbox-stage" key={run}>
        <div className="unbox-glow" aria-hidden />
        <button
          className={`unbox-box phase-${phase}`}
          onClick={open}
          disabled={phase !== 'closed'}
          aria-label={phase === 'closed' ? `Mở hộp ${product.name}` : 'Hộp đã mở'}
        >
          <span className="box-lid"><span className="box-lid-top"><img src="/assets/brand/logo.webp" alt="" /></span><span className="box-bow" /></span>
          <span className="box-body">
            <span className="box-ribbon" />
            <span className="box-label">BỘ DIY · {product.id.toUpperCase()}</span>
          </span>
          {phase === 'closed' && <span className="box-hint">Chạm để mở</span>}
        </button>

        {phase !== 'closed' && phase !== 'opening' && items.map((it, i) => {
          const p = pos[i];
          const lift = 90 + (i % 3) * 40; // độ cao đỉnh quỹ đạo (px)
          return (
            <button
              key={it.id + i}
              className={`unbox-item ${sel?.id === it.id ? 'on' : ''} ${phase === 'landed' ? 'landed' : ''}`}
              style={{
                ['--x' as string]: `${p.x}%`, ['--y' as string]: `${p.y}%`,
                ['--lift' as string]: `${-lift}px`,
                ['--rot' as string]: `${(i % 2 ? 1 : -1) * (200 + i * 30)}deg`,
              } as React.CSSProperties}
              onClick={() => { if (phase !== 'landed') return; sfx.pop(); setSel(it); }}
              disabled={phase !== 'landed'}
              aria-label={`${it.name}${it.qty ? `, ${it.qty}` : ''}`}
            >
              <span className="unbox-item-inner"><KitItemVisual item={it} className="unbox-img" /></span>
              <span className="unbox-name">{it.name}</span>
            </button>
          );
        })}

        <div className="unbox-coc">
          <div className="cloud-bubble unbox-bubble" aria-live="polite">{speech}</div>
          <Mascot who="coc" height={150} />
        </div>
      </div>

      <div className="unbox-info" aria-live="polite">
        {sel ? (
          <div className="unbox-card pearl-frame">
            <KitItemVisual item={sel} className="unbox-card-img" />
            <div>
              <strong className="h-m" style={{ fontSize: 24 }}>{sel.name}</strong>
              {sel.qty && <span className="chip chip-teal" style={{ marginLeft: 8 }}>{sel.qty}</span>}
              <p className="muted" style={{ margin: '8px 0 0' }}>{sel.use}</p>
            </div>
          </div>
        ) : (
          <p className="muted" style={{ textAlign: 'center', margin: 0 }}>
            {phase === 'landed' ? `${items.length} thành phần trong ${product.name}. Chạm vào món bất kỳ để xem chi tiết.` : `Chạm vào hộp quà để mở hộp ${product.name} cùng Cộc nha!`}
          </p>
        )}
      </div>
    </div>
  );
}
