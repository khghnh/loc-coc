import { useEffect, useRef, useState } from 'react';
import { TIMELINE, type Milestone } from '../data/timeline';
import { useApp, useFx } from '../state/store';
import { usePageMeta } from '../lib/seo';
import { Modal } from '../components/Modal';
import { Img, AssetPlaceholder } from '../components/Img';
import { Arrow, ArrowLeft, Check } from '../components/Icons';
import { Mascot } from '../components/Mascot';
import { useSilkNavigate } from '../state/guide';
import { ROUTES } from '../data/site';
import { sfx } from '../lib/sound';
import './journey.css';

const CARD_W = 300;
const GAP = 60;
const YEAR_HEAD = 360;

export default function Journey() {
  usePageMeta('Hành Trình Mộc 2027–2029', 'Dòng thời gian tương tác ba năm chiến dịch của Mộc Giai Kỳ: Hòa nhịp phố thị, Vững bước chân mộc, Lộc cộc chất riêng.');
  const yearStamps = useApp((s) => s.yearStamps);
  const awardYear = useApp((s) => s.awardYear);
  const go = useSilkNavigate();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(2027);
  const [open, setOpen] = useState<{ m: Milestone; year: number; deferredAward?: boolean } | null>(null);
  const [img, setImg] = useState(0);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  // vị trí bắt đầu mỗi năm trên dải lụa
  const offsets: number[] = [];
  let acc = 0;
  TIMELINE.forEach((y) => { offsets.push(acc); acc += YEAR_HEAD + y.milestones.length * (CARD_W + GAP) + 80; });
  const total = acc + 200;

  const jump = (year: number) => {
    const i = TIMELINE.findIndex((y) => y.year === year);
    track.current?.scrollTo({ left: offsets[i], behavior: 'smooth' });
    setActive(year); sfx.pop();
  };
  const nudge = (dir: number) => track.current?.scrollBy({ left: dir * (CARD_W + GAP) * 1.5, behavior: 'smooth' });

  useEffect(() => {
    const el = track.current; if (!el) return;
    const onScroll = () => {
      const x = el.scrollLeft + el.clientWidth * 0.35;
      let y = TIMELINE[0].year;
      offsets.forEach((o, i) => { if (x >= o) y = TIMELINE[i].year; });
      setActive(y);
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !track.current) return;
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current; if (!d || !track.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 5) { d.moved = true; track.current.classList.add('is-dragging'); }
    track.current.scrollLeft = d.left - dx;
  };
  const onUp = () => { setTimeout(() => { drag.current = null; }, 0); track.current?.classList.remove('is-dragging'); };

  const openM = (m: Milestone, year: number) => {
    if (drag.current?.moved) return;
    const isFinalYear = !yearStamps.includes(year) && yearStamps.length + 1 >= TIMELINE.length;
    setOpen({ m, year, deferredAward: isFinalYear }); setImg(0); sfx.flip();
    if (!isFinalYear) awardYear(year);
  };
  const closeM = () => {
    const cur = open;
    setOpen(null);
    if (cur?.deferredAward) awardYear(cur.year);
  };

  // đường lụa uốn lượn chạy suốt chiều dài
  const H = 520;
  let d = `M0 ${H / 2}`;
  for (let x = 0; x < total; x += 360) d += ` C${x + 120} ${H / 2 - 90} ${x + 240} ${H / 2 + 90} ${x + 360} ${H / 2}`;

  return (
    <div className="journey">
      <section className="page-hero journey-hero">
        <div className="container">
          <span className="eyebrow">Hành Trình Mộc · 2027 – 2029</span>
          <h1 className="h-xl">Ba năm, một tiếng lộc cộc<br />chưa bao giờ ngừng</h1>
          <p className="lead">Kéo ngang dải lụa để đi qua từng cột mốc của chiến dịch. Mở ít nhất một cột mốc trong mỗi năm để nhận dấu kỷ niệm — đủ ba dấu, bạn mở khoá “Khám phá ba năm”.</p>
        </div>
        <Mascot who="loc" className="page-hero-mascot" alt="Mascot Lộc dẫn đường hành trình" />
      </section>

      <div className="year-bar container">
        <div className="year-tabs" role="tablist" aria-label="Chọn năm">
          {TIMELINE.map((y) => (
            <button key={y.year} role="tab" aria-selected={active === y.year} className={`year-tab ${active === y.year ? 'active' : ''}`} onClick={() => jump(y.year)} style={{ ['--c' as string]: y.color }}>
              <strong>{y.year}</strong><span>{y.name}</span>
              {yearStamps.includes(y.year) && <i className="year-done" aria-label="Đã nhận dấu"><Check width={14} height={14} /></i>}
            </button>
          ))}
        </div>
        <div className="year-stamps" aria-label={`Dấu năm: ${yearStamps.length}/3`}>
          {TIMELINE.map((y) => (
            <span key={y.year} className={`ystamp ${yearStamps.includes(y.year) ? 'on' : ''}`} style={{ ['--c' as string]: y.color }}>{y.year}</span>
          ))}
          <small>{yearStamps.length}/3 dấu năm</small>
        </div>
      </div>

      <div className="tl-wrap">
        <button className="icon-btn tl-arrow left" onClick={() => nudge(-1)} aria-label="Lùi lại"><ArrowLeft /></button>
        <button className="icon-btn tl-arrow right" onClick={() => nudge(1)} aria-label="Tiến tới"><Arrow /></button>
        <div className="tl-track hscroll" ref={track} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp} tabIndex={0} aria-label="Dòng thời gian, cuộn ngang"
          onKeyDown={(e) => { if (e.key === 'ArrowRight') nudge(1); if (e.key === 'ArrowLeft') nudge(-1); }}>
          <div className="tl-inner" style={{ width: total }}>
            <svg className="tl-silk" width={total} height={H} viewBox={`0 0 ${total} ${H}`} aria-hidden>
              <defs>
                <linearGradient id="tlsilk" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#B7FDD5" /><stop offset=".5" stopColor="#3FD1CD" /><stop offset="1" stopColor="#14605F" />
                </linearGradient>
              </defs>
              <path d={d} fill="none" stroke="url(#tlsilk)" strokeWidth="34" strokeLinecap="round" opacity=".9" />
              <path d={d} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".55" transform="translate(0 -8)" />
            </svg>
            {TIMELINE.map((y, yi) => (
              <div key={y.year} className="tl-year" style={{ left: offsets[yi], ['--c' as string]: y.color }}>
                <div className="tl-yhead">
                  <span className="tl-ynum">{y.year}</span>
                  <h2 className="h-m">{y.name}</h2>
                  <p className="tl-theme">“{y.theme}”</p>
                  <p className="tl-intro">{y.intro}</p>
                  <div className="tl-phases">{y.phases.map((p) => <span key={p.name} className="chip">{p.name}</span>)}</div>
                </div>
                {y.milestones.map((m, i) => (
                  <button key={m.id} className={`tl-card ${i % 2 ? 'down' : 'up'}`} style={{ left: YEAR_HEAD + i * (CARD_W + GAP), width: CARD_W }} onClick={() => openM(m, y.year)} aria-label={`${m.title}, ${m.time}. Mở chi tiết`}>
                    <span className="tl-dot" aria-hidden />
                    <div className="tl-thumb">
                      {m.poster ? <Img src={m.poster} alt="" draggable={false} /> : <AssetPlaceholder label={m.missing ?? 'Đang cập nhật'} ratio="4 / 3" />}
                    </div>
                    <div className="tl-meta">
                      <span className="tl-time">{m.time} · {m.phase}</span>
                      <strong>{m.title}</strong>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="container tl-hint muted">Mẹo: kéo chuột, vuốt hoặc dùng phím ← → để di chuyển trên dải lụa.</p>

      <section className="section">
        <div className="container recap-grid">
          {TIMELINE.map((y) => (
            <figure key={y.year} className="recap-card card">
              <Img src={y.recap} alt={`Tổng kết hành trình ${y.year}`} />
              <figcaption><strong>{y.year}</strong> · {y.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="container" style={{ textAlign: 'center', marginTop: 40, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-teal" onClick={() => { sfx.pop(); useFx.getState().pushComplete('journey', yearStamps.length >= 3 ? 'ba-nam' : undefined); }}>Hoàn thành Hành Trình Mộc</button>
          <button className="btn btn-ghost" onClick={() => go(ROUTES.exhibition)}>Ghé triển lãm Mộc Giao Thời</button>
          <button className="btn btn-ghost" onClick={() => go(ROUTES.passport)}>Xem Hộ Chiếu Dấu Mộc</button>
        </div>
      </section>

      <Modal open={!!open} onClose={closeM} label={open?.m.title ?? ''} wide>
        {open && (
          <div className="ms-modal">
            <div className="ms-media">
              {open.m.gallery.length ? (
                <>
                  <Img key={open.m.gallery[img]?.src} src={open.m.gallery[img]?.src} alt={open.m.gallery[img]?.alt ?? open.m.title} className="ms-main" />
                  {open.m.gallery.length > 1 && (
                    <div className="ms-thumbs">
                      {open.m.gallery.map((gi, i) => (
                        <button key={gi.src} className={i === img ? 'active' : ''} onClick={() => setImg(i)} aria-label={`Ảnh ${i + 1}: ${gi.alt}`}><img src={gi.src} alt="" loading="lazy" /></button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <AssetPlaceholder label={open.m.missing ?? 'Tư liệu đang cập nhật'} note="Không dùng video hay hình ảnh thay thế không đúng nội dung." ratio="16 / 10" />
              )}
            </div>
            <div className="ms-info">
              <span className="eyebrow">{open.year} · {open.m.phase}</span>
              <h2 className="h-l">{open.m.title}</h2>
              <p className="ms-time">{open.m.time}</p>
              <p>{open.m.desc}</p>
              <div className="ms-stamp">
                <span className={`ystamp on`} style={{ ['--c' as string]: TIMELINE.find((y) => y.year === open.year)?.color }}>{open.year}</span>
                <span>Đã nhận dấu kỷ niệm năm {open.year}</span>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
