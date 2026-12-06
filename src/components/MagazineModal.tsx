import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PageFlip, type Orientation } from 'page-flip/dist/js/page-flip.module.js';
import { Modal } from './Modal';
import { Arrow, ArrowLeft } from './Icons';
import { useApp } from '../state/store';
import { sfx } from '../lib/sound';
import './magazine.css';

export interface MagazinePage {
  src: string;
  alt: string;
}

interface MagazineModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  pages: MagazinePage[];
}

function MagazineBook({ title, subtitle, pages }: Omit<MagazineModalProps, 'open' | 'onClose'>) {
  const hostRef = useRef<HTMLDivElement>(null);
  const pfRef = useRef<PageFlip | null>(null);
  const lastSound = useRef(0);
  const [page, setPage] = useState(0);
  const [orientation, setOrientation] = useState<Orientation>('landscape');
  const [ready, setReady] = useState(false);

  const pageEls = useMemo(
    () =>
      pages.map((_, i) => {
        const el = document.createElement('div');
        el.className = `mag-page ${i === 0 || i === pages.length - 1 ? 'is-hard' : i % 2 ? 'is-l' : 'is-r'}`;
        if (i === 0 || i === pages.length - 1) el.dataset.density = 'hard';
        return el;
      }),
    [pages],
  );

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const block = document.createElement('div');
    block.className = 'mag-book';
    host.appendChild(block);

    const reduced =
      useApp.getState().reduceMotion ||
      document.documentElement.classList.contains('reduce-motion') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const pf = new PageFlip(block, {
      width: 460,
      height: 575,
      size: 'stretch',
      minWidth: 260,
      maxWidth: 560,
      minHeight: 325,
      maxHeight: 700,
      showCover: true,
      usePortrait: true,
      drawShadow: true,
      maxShadowOpacity: 0.4,
      flippingTime: reduced ? 280 : 720,
      mobileScrollSupport: true,
      disableFlipByClick: false,
      showPageCorners: true,
      swipeDistance: 28,
    });
    pf.loadFromHTML(pageEls);
    pfRef.current = pf;
    pf.on('flip', (e) => setPage(e.data as number));
    pf.on('changeOrientation', (e) => setOrientation(e.data as Orientation));
    pf.on('init', (e) => {
      setOrientation((e.data as { mode: Orientation }).mode);
      setReady(true);
    });
    pf.on('changeState', (e) => {
      if (e.data === 'flipping') {
        const now = performance.now();
        if (now - lastSound.current > 140) {
          sfx.flip();
          lastSound.current = now;
        }
      }
    });

    return () => {
      pfRef.current = null;
      try {
        pf.destroy();
      } catch {
        /* đã gỡ */
      }
      block.remove();
    };
  }, [pageEls]);

  const next = useCallback(() => pfRef.current?.flipNext('bottom'), []);
  const prev = useCallback(() => pfRef.current?.flipPrev('bottom'), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  const portrait = orientation === 'portrait';
  const last = pages.length - 1;
  const indicator =
    page === 0
      ? `Bìa · Trang 1 / ${pages.length}`
      : portrait || page >= last
        ? `Trang ${page + 1} / ${pages.length}`
        : `Trang ${page + 1}–${Math.min(page + 2, pages.length)} / ${pages.length}`;

  return (
    <div className={`mag-wrap ${portrait ? 'is-portrait' : 'is-landscape'}`}>
      <header className="mag-head">
        <div>
          <span className="eyebrow">Tạp chí lật trang</span>
          <h2 className="h-m">{title}</h2>
          {subtitle && <p className="muted mag-sub">{subtitle}</p>}
        </div>
      </header>

      <div className="mag-stage">
        <div className="mag-host-wrap">
          <div className="mag-host" ref={hostRef} role="region" aria-label={`Tạp chí ${title}`} />
          {!ready && <div className="mag-loading">Đang mở tạp chí…</div>}
        </div>
      </div>

      <div className="mag-controls" role="toolbar" aria-label="Điều khiển tạp chí">
        <button className="icon-btn" onClick={prev} disabled={page === 0} aria-label="Trang trước"><ArrowLeft /></button>
        <span className="mag-indicator" aria-live="polite">{indicator}</span>
        <button className="icon-btn" onClick={next} disabled={page >= last} aria-label="Trang sau"><Arrow /></button>
      </div>
      <p className="mag-help">Chạm góc trang, vuốt ngang hoặc dùng phím ← → để lật từng trang tạp chí.</p>

      {pageEls.map((el, i) =>
        createPortal(
          <div className="mag-sheet">
            <img src={pages[i].src} alt={pages[i].alt} draggable={false} loading={i < 4 ? 'eager' : 'lazy'} />
            <span className="mag-num">{i + 1}</span>
          </div>,
          el,
          `mp-${i}`,
        ),
      )}
    </div>
  );
}

export function MagazineModal({ open, onClose, title, subtitle, pages }: MagazineModalProps) {
  return (
    <Modal open={open} onClose={onClose} label={title} wide className="mag-modal">
      {open && <MagazineBook key={title} title={title} subtitle={subtitle} pages={pages} />}
    </Modal>
  );
}
