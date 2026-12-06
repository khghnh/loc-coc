import { useRef, useState } from 'react';
import { usePageMeta } from '../lib/seo';
import { useReveal } from '../lib/useReveal';
import { useSilkNavigate } from '../state/guide';
import { useFx } from '../state/store';
import { ROUTES } from '../data/site';
import { Img } from '../components/Img';
import { Modal } from '../components/Modal';
import { MagazineModal, type MagazinePage } from '../components/MagazineModal';
import { Arrow, ArrowLeft, Sparkle } from '../components/Icons';
import { sfx } from '../lib/sound';
import './street.css';

const COLLAB_PAGES: MagazinePage[] = [
  { src: '/assets/fashion/collab/01.webp', alt: 'Nét Mộc Dáng Việt – Official Collab Mộc Giai Kỳ × Kilomet109' },
  { src: '/assets/fashion/collab/02.webp', alt: 'Nét Mộc Dáng Việt – Lookbook trang 2' },
  { src: '/assets/fashion/collab/03.webp', alt: 'Nét Mộc Dáng Việt – Lookbook trang 3' },
  { src: '/assets/fashion/collab/04.webp', alt: 'Nét Mộc Dáng Việt – Lookbook trang 4' },
  { src: '/assets/fashion/collab/05.webp', alt: 'Nét Mộc Dáng Việt – Lookbook trang 5' },
];

const LOOKBOOK_PAGES: MagazinePage[] = Array.from({ length: 26 }, (_, i) => ({
  src: `/assets/fashion/lookbook/page-${String(i + 1).padStart(2, '0')}.webp`,
  alt: `Lookbook Mộc Giai Kỳ – Trang ${i + 1}`,
}));

const RUNWAY = [
  'Áo cổ cao navy, đai turquoise, chân váy xếp tầng hồng đậm',
  'Gilet dáng dài be phối hồng, quần short đen',
  'Áo khoác đen cấu trúc, quần short và tất lưới',
  'Áo cúp ngực trắng ngà, quần ống rộng hồng voan',
  'Áo cổ yếm đen, quần suông đen điểm dải lụa turquoise',
  'Áo cúp hồng đính bèo, quần suông trắng ngà',
  'Áo giao lĩnh trắng ngà, đai hồng, quần ống rộng xanh',
].map((d, i) => ({ src: `/assets/fashion/runway-0${i + 1}.webp`, n: i + 1, desc: d }));

const KOLS = [
  { src: '/assets/fashion/kol-02.webp', name: 'Quỳnh Anh Shyn' },
  { src: '/assets/fashion/kol-03.webp', name: 'Tú Hảo' },
  { src: '/assets/fashion/kol-04.webp', name: 'Cô Em Trendy' },
  { src: '/assets/fashion/kol-05.webp', name: 'Harry Nista' },
  { src: '/assets/fashion/kol-06.webp', name: 'Mai Ngô' },
];

export default function Street() {
  usePageMeta('Mộc Xuống Phố', 'Tạp chí Collab Kilomet109 “Nét Mộc Dáng Việt”, Lookbook Mộc Giai Kỳ 26 trang và sàn diễn Fashion Show × Guốc Mộc.');
  useReveal();
  const go = useSilkNavigate();
  const [look, setLook] = useState<number | null>(null);
  const [mag, setMag] = useState<'collab' | 'lookbook' | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; l: number; moved: boolean } | null>(null);

  return (
    <div className="street">
      <section className="street-hero">
        <img src="/assets/fashion/runway-04.webp" alt="" aria-hidden className="sh-bg" />
        <div className="container sh-copy">
          <span className="eyebrow" style={{ color: 'var(--mint)' }}>Mộc Xuống Phố · Fashion Editorial</span>
          <h1 className="display">Guốc xuống phố,<br />chất riêng lên ngôi</h1>
          <p className="lead">Đã qua thời guốc mộc chỉ đi cùng áo dài. Một đôi guốc cũng có thể là điểm nhấn cho outfit thường ngày — từ jeans, váy dài đến street style.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a className="btn btn-pearl" href="#lookbook">Đọc Lookbook & Tạp chí</a>
            <a className="btn btn-ghost-light" href="#runway">Xem runway</a>
          </div>
        </div>
      </section>

      {/* LOOKBOOK & TẠP CHÍ */}
      <section className="section" id="lookbook">
        <div className="container">
          <div className="sec-head reveal"><span className="eyebrow">Lookbook & Tạp chí</span><h2 className="h-xl">Muôn cách lên đồ</h2></div>
          <div className="lb-grid">
            <article className="lb-item lb-clickable reveal big" onClick={() => { sfx.flip(); setMag('collab'); }} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sfx.flip(); setMag('collab'); } }}>
              <div className="lb-cover-wrap">
                <Img src="/assets/fashion/collab/01.webp" alt="Tạp chí Nét Mộc Dáng Việt – Mộc Giai Kỳ × Kilomet109" />
                <span className="lb-badge">Tạp chí · 5 trang</span>
              </div>
              <figcaption>
                <span className="eyebrow">Collab Kilomet109</span>
                <strong className="h-m">Nét Mộc Dáng Việt</strong>
                <span>Kết hợp cùng thương hiệu thời trang bền vững Kilomet109: thanh thoát trong từng bước chân, hiện đại trong từng phong cách, bản sắc trong từng đường nét.</span>
                <div className="lb-mini-strip" aria-hidden>
                  {COLLAB_PAGES.slice(1).map((p) => <img key={p.src} src={p.src} alt="" loading="lazy" />)}
                </div>
                <span className="btn btn-sm lb-open-btn"><Sparkle width={16} /> Đọc tạp chí (5 trang)</span>
              </figcaption>
            </article>

            <figure className="lb-item reveal">
              <Img src="/assets/fashion/merch-lookbook.webp" alt="BST Merchandise Chất mộc xuống phố" />
              <figcaption><strong>BST “Chất mộc xuống phố”</strong><span>Lookbook 4 phong cách: truyền thống, Y2K, street style, vedette.</span></figcaption>
            </figure>

            <figure className="lb-item reveal">
              <Img src="/assets/fashion/challenge-teasing.webp" alt="Lộc Cộc Challenge – Guốc mộc xuống phố" />
              <figcaption><strong>Lộc Cộc Challenge</strong><span>Chọn guốc, mix & match, đăng ảnh kèm #LocCocChallenge #GuocXuongPho.</span></figcaption>
            </figure>

            <article className="lb-item lb-clickable reveal" onClick={() => { sfx.flip(); setMag('lookbook'); }} role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sfx.flip(); setMag('lookbook'); } }}>
              <div className="lb-cover-wrap">
                <Img src="/assets/fashion/lookbook/page-01.webp" alt="Bìa tạp chí Lookbook Mộc Giai Kỳ" />
                <span className="lb-badge">Tạp chí · 26 trang</span>
              </div>
              <figcaption>
                <strong>Lookbook Mộc Giai Kỳ</strong>
                <span>Trọn bộ 26 trang tạp chí ảnh thời trang Mộc Giai Kỳ — bấm để mở đọc toàn bộ.</span>
                <span className="btn btn-sm btn-teal lb-open-btn">Mở tạp chí Lookbook <Arrow width={16} /></span>
              </figcaption>
            </article>
          </div>
        </div>
      </section>

      {/* FASHION SHOW / RUNWAY */}
      <section className="section section-navy runway" id="runway">
        <div className="container">
          <div className="sec-head reveal"><span className="eyebrow" style={{ color: 'var(--mint)' }}>Fashion Show × Guốc Mộc · Tháng 11–12/2028</span><h2 className="h-xl" style={{ color: '#fff' }}>Runway</h2><p className="lead">Đưa guốc mộc lên sàn diễn, khẳng định vẻ đẹp truyền thống vẫn tỏa sáng trong phong cách đương đại. Kéo để xem, bấm vào từng look để xem chi tiết.</p></div>
        </div>
        <div className="rw-wrap">
          <button className="icon-btn rw-nav l" onClick={() => rail.current?.scrollBy({ left: -360, behavior: 'smooth' })} aria-label="Look trước"><ArrowLeft /></button>
          <button className="icon-btn rw-nav r" onClick={() => rail.current?.scrollBy({ left: 360, behavior: 'smooth' })} aria-label="Look tiếp"><Arrow /></button>
          <div className="rw-rail hscroll" ref={rail}
            onPointerDown={(e) => { if (e.pointerType === 'mouse' && rail.current) drag.current = { x: e.clientX, l: rail.current.scrollLeft, moved: false }; }}
            onPointerMove={(e) => { const d = drag.current; if (!d || !rail.current) return; const dx = e.clientX - d.x; if (Math.abs(dx) > 5) d.moved = true; rail.current.scrollLeft = d.l - dx; }}
            onPointerUp={() => setTimeout(() => { drag.current = null; }, 0)} onPointerLeave={() => { drag.current = null; }}>
            {RUNWAY.map((r, i) => (
              <button key={r.src} className="rw-look" onClick={() => { if (!drag.current?.moved) { setLook(i); sfx.clack(); } }} aria-label={`Look ${r.n}: ${r.desc}`}>
                <img src={r.src} alt="" draggable={false} loading="lazy" />
                <span>Look {String(r.n).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="container kol">
          <h3 className="h-m" style={{ color: '#fff' }}>Đội hình KOL quảng bá Fashion Show</h3>
          <div className="kol-grid">
            {KOLS.map((k) => (
              <figure key={k.name}><Img src={k.src} alt={`KOL ${k.name} – Mộc Giai Kỳ Fashion Show`} /><figcaption>{k.name}</figcaption></figure>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginTop: 40 }}>
            <button className="btn btn-teal" onClick={() => { sfx.success(); useFx.getState().pushComplete('street'); }}>Hoàn thành Mộc Xuống Phố <Arrow width={18} /></button>
            <button className="btn" onClick={() => go(ROUTES.shop)}>Chọn bộ DIY</button>
            <button className="btn btn-ghost-light" onClick={() => go(ROUTES.studio)}>Vào Mộc Studio</button>
          </div>
        </div>
      </section>

      <Modal open={look !== null} onClose={() => setLook(null)} label="Chi tiết look" wide>
        {look !== null && (
          <div className="look-modal">
            <img src={RUNWAY[look].src} alt={`Look ${RUNWAY[look].n}: ${RUNWAY[look].desc}`} />
            <div>
              <span className="eyebrow">Fashion Show × Guốc Mộc</span>
              <h2 className="h-l">Look {String(RUNWAY[look].n).padStart(2, '0')}</h2>
              <p className="lead">{RUNWAY[look].desc}, phối cùng guốc mộc Mộc Giai Kỳ.</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '20px 0' }}>
                <button className="icon-btn" onClick={() => setLook((look + RUNWAY.length - 1) % RUNWAY.length)} aria-label="Look trước"><ArrowLeft /></button>
                <button className="icon-btn" onClick={() => setLook((look + 1) % RUNWAY.length)} aria-label="Look tiếp"><Arrow /></button>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button className="btn btn-sm" onClick={() => { setLook(null); go(ROUTES.shop); }}>Mang chất này về nhà với bộ DIY</button>
                <button className="btn btn-sm btn-ghost" onClick={() => { setLook(null); go(ROUTES.studio); }}>Custom guốc của riêng bạn</button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <MagazineModal
        open={mag === 'collab'}
        onClose={() => setMag(null)}
        title="Nét Mộc Dáng Việt · Mộc Giai Kỳ × Kilomet109"
        subtitle="Bộ ảnh tạp chí ngắn collab thời trang bền vững (5 trang)"
        pages={COLLAB_PAGES}
      />

      <MagazineModal
        open={mag === 'lookbook'}
        onClose={() => setMag(null)}
        title="Lookbook Mộc Giai Kỳ"
        subtitle="Trọn bộ tạp chí thời trang guốc mộc Bình Dương (26 trang)"
        pages={LOOKBOOK_PAGES}
      />
    </div>
  );
}
