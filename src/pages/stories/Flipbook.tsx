import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { PageFlip, type Orientation } from 'page-flip/dist/js/page-flip.module.js';
import { BACK_PAGE, BOOK, STORIES, TOC_PAGE, TOTAL_PAGES, storyOfPage } from '../../data/stories';
import { useApp } from '../../state/store';
import { sfx } from '../../lib/sound';
import { wait } from '../../lib/format';
import { ArrowLeft, Arrow } from '../../components/Icons';
import { BackCover, CoverPage, StoryLeft, StoryRight, TocPage, type BookApi } from './Pages';

const NORMAL_MS = 850;
const FAST_MS = 230;
const isReduced = () =>
  useApp.getState().reduceMotion || document.documentElement.classList.contains('reduce-motion') || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Chỉ số spread của một trang: bìa trước = 0, [1,2] = 1, [3,4] = 2 … (chế độ một trang: mỗi trang một spread) */
const spreadOf = (p: number, portrait: boolean) => (portrait ? p : p === 0 ? 0 : Math.floor((p + 1) / 2));

export function Flipbook() {
  const hostRef = useRef<HTMLDivElement>(null);
  const pfRef = useRef<PageFlip | null>(null);
  const readWaiter = useRef<(() => void) | null>(null);
  const busyRef = useRef(false);
  const lastFlipSound = useRef(0);
  const [page, setPage] = useState(0);
  const [orientation, setOrientation] = useState<Orientation>('landscape');
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);

  /** Các phần tử trang được tạo một lần, React render nội dung vào qua portal */
  const pages = useMemo(() => Array.from({ length: TOTAL_PAGES }, (_, i) => {
    const el = document.createElement('div');
    el.className = `fb-page ${i === 0 || i === BACK_PAGE ? 'is-hard' : i % 2 ? 'is-l' : 'is-r'}`;
    if (i === 0 || i === BACK_PAGE) el.dataset.density = 'hard';
    return el;
  }), []);

  // Khởi tạo page-flip
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const block = document.createElement('div');
    block.className = 'fb-book';
    host.appendChild(block);
    const pf = new PageFlip(block, {
      width: 500, height: 660, size: 'stretch',
      minWidth: 300, maxWidth: 600, minHeight: 400, maxHeight: 800,
      showCover: true, usePortrait: true, drawShadow: true, maxShadowOpacity: 0.45,
      flippingTime: isReduced() ? 360 : NORMAL_MS, mobileScrollSupport: true,
      disableFlipByClick: true, showPageCorners: true, swipeDistance: 30,
    });
    pf.loadFromHTML(pages);
    pfRef.current = pf;
    pf.on('flip', (e) => setPage(e.data as number));
    pf.on('changeOrientation', (e) => setOrientation(e.data as Orientation));
    pf.on('init', (e) => { setOrientation((e.data as { mode: Orientation }).mode); setReady(true); });
    pf.on('changeState', (e) => {
      const st = e.data as string;
      if (st === 'flipping') {
        const now = performance.now();
        if (now - lastFlipSound.current > 140) { sfx.flip(); lastFlipSound.current = now; }
      }
      if (st === 'read' && readWaiter.current) { const r = readWaiter.current; readWaiter.current = null; r(); }
    });
    return () => {
      readWaiter.current?.();
      pfRef.current = null;
      try { pf.destroy(); } catch { /* đã gỡ */ }
      block.remove();
    };
  }, [pages]);

  const portrait = orientation === 'portrait';

  /** Đợi page-flip trở về trạng thái “read” (hoặc hết thời gian chờ) */
  const waitRead = (ms: number) => new Promise<void>((resolve) => {
    let done = false;
    const finish = () => { if (!done) { done = true; resolve(); } };
    readWaiter.current = finish;
    setTimeout(finish, ms);
  });

  /**
   * Lật tới một trang: lật nhanh lần lượt qua từng trang trung gian (hiệu ứng giấy thật),
   * trang cuối lật với tốc độ thường. Chặn mọi thao tác trong lúc tự lật.
   */
  const goTo = useCallback(async (target: number) => {
    const pf = pfRef.current;
    if (!pf || busyRef.current) return;
    if (pf.getState() !== 'read' && pf.getState() !== 'fold_corner') return;
    const isPortrait = pf.getOrientation() === 'portrait';
    const tgt = spreadOf(target, isPortrait);
    if (spreadOf(pf.getCurrentPageIndex(), isPortrait) === tgt) return;
    if (isReduced()) { pf.flip(target, 'top'); return; }
    busyRef.current = true; setBusy(true);
    const settings = pf.getSettings();
    let guard = TOTAL_PAGES + 4;
    try {
      while (guard-- > 0 && pfRef.current) {
        const cur = spreadOf(pf.getCurrentPageIndex(), isPortrait);
        if (cur === tgt) break;
        const remaining = Math.abs(tgt - cur);
        settings.flippingTime = remaining > 1 ? FAST_MS : 520;
        const p = waitRead(settings.flippingTime + 700);
        if (cur < tgt) pf.flipNext('bottom'); else pf.flipPrev('bottom');
        await p;
        await wait(remaining > 1 ? 15 : 0);
      }
    } finally {
      settings.flippingTime = isReduced() ? 360 : NORMAL_MS;
      busyRef.current = false; setBusy(false);
    }
  }, []);

  const next = useCallback(() => { if (!busyRef.current) pfRef.current?.flipNext('bottom'); }, []);
  const prev = useCallback(() => { if (!busyRef.current) pfRef.current?.flipPrev('bottom'); }, []);

  // Phím mũi tên
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      if (document.querySelector('.modal-backdrop')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  // Ghi nhận câu chuyện đã đọc + dấu “Khám phá làng nghề”
  const visible = portrait || page === 0 || page === BACK_PAGE ? [page] : [page, page + 1];
  const visibleKey = visible.join(',');
  useEffect(() => {
    if (busy) return;
    const app = useApp.getState();
    const cleanups: (() => void)[] = [];
    visible.forEach((p) => {
      const n = storyOfPage(p);
      if (!n) return;
      app.markStoryRead(n);
      if (n === 3) {
        const t = setTimeout(() => useApp.getState().award('lang-nghe'), 1800);
        cleanups.push(() => clearTimeout(t));
      }
    });
    return () => cleanups.forEach((f) => f());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleKey, busy]);

  const storyN = visible.map(storyOfPage).find((n) => n) ?? null;
  const story = storyN ? STORIES[storyN - 1] : null;
  const mascotLine = page === 0 ? BOOK.intro
    : page === BACK_PAGE ? 'Lật lại mục lục để đọc thêm chuyện khác, hoặc ghé Mộc Studio sáng tạo cùng Cộc nha!'
    : page <= 2 ? 'Chọn một câu chuyện, Cộc lật tới liền!'
    : story?.mascotLine ?? '';

  const label = page === 0 ? 'Bìa sách' : page === BACK_PAGE ? 'Bìa sau'
    : portrait ? `Trang ${page}` : `Trang ${page}–${Math.min(page + 1, BACK_PAGE - 1)}`;

  const api: BookApi = { goTo, next, busy };

  const renderPage = (i: number) => {
    if (i === 0) return <CoverPage api={api} />;
    if (i === BACK_PAGE) return <BackCover api={api} />;
    if (i === 1) return <TocPage api={api} half={0} />;
    if (i === 2) return <TocPage api={api} half={1} />;
    const n = storyOfPage(i)!;
    const s = STORIES[n - 1];
    return i % 2 ? <StoryLeft story={s} /> : <StoryRight story={s} api={api} />;
  };

  return (
    <div className={`fb ${portrait ? 'is-portrait' : 'is-landscape'} ${page === 0 ? 'at-cover' : ''} ${page === BACK_PAGE ? 'at-back' : ''}`}>
      <div className="fb-stage">
        <aside className="fb-coc" aria-live="polite">
          <p className="cloud-bubble fb-coc-bubble" key={mascotLine}>{mascotLine}</p>
          <img src="/assets/mascot/coc.webp" alt="Mascot Cộc đứng cạnh cuốn sách" draggable={false} />
        </aside>
        <div className="fb-host-wrap">
          <div className="fb-host" ref={hostRef} aria-label="Cuốn sách Lộc Cộc Kể Chuyện — kéo góc trang, vuốt hoặc dùng phím mũi tên để lật" role="region" />
          {!ready && <div className="fb-loading">Đang mở sách…</div>}
          {busy && <div className="fb-lock" aria-hidden title="Sách đang tự lật…" />}
        </div>
      </div>

      <div className="fb-controls" role="toolbar" aria-label="Điều khiển sách">
        <button className="icon-btn fb-arrow" onClick={prev} disabled={busy || page === 0} aria-label="Trang trước"><ArrowLeft /></button>
        <button className="btn btn-sm btn-ghost" onClick={() => goTo(TOC_PAGE)} disabled={busy || page === 1 || (portrait && page === 2)}>Mục lục</button>
        <span className="fb-indicator" aria-live="polite"><strong>{label}</strong><small> / {TOTAL_PAGES - 2} trang</small></span>
        {page === 0
          ? <button className="btn btn-sm" onClick={() => goTo(TOC_PAGE)} disabled={busy || !ready}>{BOOK.cta}</button>
          : <button className="btn btn-sm btn-ghost" onClick={() => goTo(0)} disabled={busy}>Gấp sách</button>}
        <button className="icon-btn fb-arrow" onClick={next} disabled={busy || page >= BACK_PAGE} aria-label="Trang sau"><Arrow /></button>
      </div>
      <p className="fb-help">Kéo góc trang hoặc vuốt để lật · Phím ← → · Chạm mục lục để lật nhanh tới câu chuyện</p>

      {pages.map((el, i) => createPortal(renderPage(i), el, `p${i}`))}
    </div>
  );
}
