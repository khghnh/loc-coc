import { useRef, useState } from 'react';
import { usePageMeta } from '../lib/seo';
import { useReveal } from '../lib/useReveal';
import { useSilkNavigate } from '../state/guide';
import { ROUTES } from '../data/site';
import { productById } from '../data/products';
import { Img, AssetPlaceholder } from '../components/Img';
import { Modal } from '../components/Modal';
import { Mascot } from '../components/Mascot';
import { Arrow, ArrowLeft } from '../components/Icons';
import { sfx } from '../lib/sound';
import './street.css';

type Mood = { id: string; name: string; vibe: string; top: string; bottom: string; bottomShape: 'wide' | 'skirt' | 'straight' | 'cargo' | 'aodai'; palette: string[]; tip: string; kit: 'denim' | 'bedazzled' | 'coquette' };
const MOODS: Mood[] = [
  { id: 'denim', name: 'Denim', vibe: 'Năng động · gọn gàng', top: '#F5F5F5', bottom: '#3A5E8C', bottomShape: 'wide', palette: ['#3A5E8C', '#9DB8D6', '#F5F5F5', '#3FD1CD'], tip: 'Quần jean ống rộng + guốc quai denim — gợi ý chính thức của bộ DIY Denim.', kit: 'denim' },
  { id: 'coquette', name: 'Coquette', vibe: 'Dịu dàng · thanh lịch', top: '#FBD7E9', bottom: '#F5F5F5', bottomShape: 'skirt', palette: ['#FBD7E9', '#F6B3D5', '#F5F5F5', '#ED2E8F'], tip: 'Chân váy dài + guốc quai nơ ren — gợi ý của bộ DIY Coquette.', kit: 'coquette' },
  { id: 'street', name: 'Streetwear', vibe: 'Phá cách · nổi bật', top: '#0B2140', bottom: '#2A4670', bottomShape: 'cargo', palette: ['#0B2140', '#3FD1CD', '#ED2E8F', '#F5F5F5'], tip: 'Quần suông + guốc quai đính đá cho nét phá cách (Bedazzled Trend).', kit: 'bedazzled' },
  { id: 'elegant', name: 'Thanh lịch', vibe: 'Tối giản · tinh tế', top: '#F5F5F5', bottom: '#0B2140', bottomShape: 'straight', palette: ['#0B2140', '#F5F5F5', '#B7FDD5', '#E95DA2'], tip: 'Sơ mi trắng, quần âu tối màu — điểm một đôi guốc quai trơn hoặc pastel.', kit: 'coquette' },
  { id: 'traditional', name: 'Truyền thống', vibe: 'Duyên dáng · đậm nét Việt', top: '#ED2E8F', bottom: '#F5F5F5', bottomShape: 'aodai', palette: ['#ED2E8F', '#F5F5F5', '#3FD1CD', '#B7FDD5'], tip: 'Guốc mộc và tà áo dài — cặp đôi quen thuộc trong ký ức người Việt.', kit: 'bedazzled' },
];
const CLOGS = [
  { id: 'denim', name: 'Quai denim', strap: '#3A5E8C', accent: '#F6B3D5' },
  { id: 'bedazzled', name: 'Quai đính đá', strap: '#3FD1CD', accent: '#F5F5F5' },
  { id: 'coquette', name: 'Quai nơ ren', strap: '#F6B3D5', accent: '#ED2E8F' },
  { id: 'plain', name: 'Quai gấm hồng', strap: '#ED2E8F', accent: '#B7FDD5' },
];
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

function ClogSvg({ strap, accent, w = 90 }: { strap: string; accent: string; w?: number }) {
  return (
    <svg viewBox="0 0 120 60" width={w} aria-hidden>
      <path d="M8 40 C8 32 18 30 30 30 L86 30 C100 30 112 33 112 42 L112 46 L8 46 Z" fill="#E2B984" />
      <path d="M8 46 L112 46 L108 52 L84 52 L80 58 L64 58 L60 52 L12 52 Z" fill="#C9965E" />
      <path d="M16 38 C40 34 70 34 104 38" stroke="#B9824B" strokeWidth="1" fill="none" opacity=".6" />
      <path d="M28 32 C30 12 70 6 82 30 Z" fill={strap} />
      <circle cx="56" cy="20" r="4" fill={accent} /><circle cx="44" cy="24" r="2.4" fill={accent} /><circle cx="68" cy="24" r="2.4" fill={accent} />
    </svg>
  );
}

function Outfit({ mood, clog }: { mood: Mood; clog?: (typeof CLOGS)[number] }) {
  const b = mood.bottom;
  const bottoms: Record<Mood['bottomShape'], JSX.Element> = {
    wide: <path d="M70 150 L130 150 L150 300 L108 300 L100 190 L92 300 L50 300 Z" fill={b} />,
    skirt: <path d="M72 150 L128 150 L156 300 L44 300 Z" fill={b} stroke="#F6B3D5" strokeWidth="2" />,
    straight: <path d="M72 150 L128 150 L134 300 L104 300 L100 180 L96 300 L66 300 Z" fill={b} />,
    cargo: <><path d="M68 150 L132 150 L144 300 L106 300 L100 190 L94 300 L56 300 Z" fill={b} /><rect x="60" y="210" width="20" height="26" rx="3" fill="#13305A" /><rect x="120" y="210" width="20" height="26" rx="3" fill="#13305A" /></>,
    aodai: <><path d="M76 120 L124 120 L140 290 L60 290 Z" fill={mood.top} opacity=".95" /><path d="M78 160 L122 160 L128 300 L72 300 Z" fill={b} /></>,
  };
  return (
    <svg viewBox="0 0 200 340" className="outfit-svg" role="img" aria-label={`Phác hoạ outfit ${mood.name}${clog ? ` phối ${clog.name}` : ''}`}>
      <ellipse cx="100" cy="330" rx="70" ry="8" fill="rgba(11,33,64,.12)" />
      <circle cx="100" cy="34" r="22" fill="#F3D9C9" />
      <path d="M78 30 C78 6 122 6 122 30 C116 18 84 18 78 30 Z" fill="#0B2140" />
      <rect x="93" y="54" width="14" height="12" fill="#F3D9C9" />
      {bottoms[mood.bottomShape]}
      <path d="M66 66 L134 66 L140 156 L60 156 Z" fill={mood.top} stroke="rgba(11,33,64,.12)" />
      <path d="M66 70 L46 150 L58 152 L74 92 M134 70 L154 150 L142 152 L126 92" fill={mood.top} stroke="rgba(11,33,64,.12)" />
      {mood.bottomShape === 'aodai' && <path d="M88 66 L100 80 L112 66" stroke="#B7FDD5" strokeWidth="3" fill="none" />}
      <foreignObject x="42" y="294" width="116" height="40">
        <div className={`feet ${clog ? 'has' : ''}`}>{clog ? <ClogSvg strap={clog.strap} accent={clog.accent} w={58} /> : null}</div>
      </foreignObject>
    </svg>
  );
}

export default function Street() {
  usePageMeta('Mộc Xuống Phố', 'Lookbook, collab Kilomet109, Fashion Show và phòng phối đồ: thử kết hợp guốc mộc Mộc Giai Kỳ với các phong cách Denim, Coquette, Streetwear, Thanh lịch, Truyền thống.');
  useReveal();
  const go = useSilkNavigate();
  const [mood, setMood] = useState(MOODS[0]);
  const [clog, setClog] = useState<(typeof CLOGS)[number] | undefined>();
  const [over, setOver] = useState(false);
  const [look, setLook] = useState<number | null>(null);
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; l: number; moved: boolean } | null>(null);

  const putClog = (id: string) => { const c = CLOGS.find((x) => x.id === id); if (c) { setClog(c); sfx.clack(); } };
  const kit = productById(mood.kit)!;

  return (
    <div className="street">
      <section className="street-hero">
        <img src="/assets/fashion/runway-04.webp" alt="" aria-hidden className="sh-bg" />
        <div className="container sh-copy">
          <span className="eyebrow" style={{ color: 'var(--mint)' }}>Mộc Xuống Phố · Fashion Editorial</span>
          <h1 className="display">Guốc xuống phố,<br />chất riêng lên ngôi</h1>
          <p className="lead">Đã qua thời guốc mộc chỉ đi cùng áo dài. Một đôi guốc cũng có thể là điểm nhấn cho outfit thường ngày — từ jeans, váy dài đến street style.</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a className="btn btn-pearl" href="#phoi-do">Thử phối outfit</a>
            <a className="btn btn-ghost-light" href="#runway">Xem runway</a>
          </div>
        </div>
      </section>

      {/* LOOKBOOK */}
      <section className="section">
        <div className="container">
          <div className="sec-head reveal"><span className="eyebrow">Lookbook</span><h2 className="h-xl">Muôn cách lên đồ</h2></div>
          <div className="lb-grid">
            <figure className="lb-item reveal big">
              <Img src="/assets/fashion/kilomet109-collab.webp" alt="Mộc Giai Kỳ × Local Brand: Nobrvn Studio, Dottie, Mới Điên Studios, Kilomet109" />
              <figcaption><strong>Mộc Giai Kỳ × Kilomet109 — “Nét Mộc, Dáng Việt”</strong><span>Kết hợp cùng thương hiệu thời trang bền vững Kilomet109: thanh thoát trong từng bước chân, hiện đại trong từng phong cách, bản sắc trong từng đường nét. (Kế hoạch tháng 1–2/2028)</span></figcaption>
            </figure>
            <figure className="lb-item reveal">
              <Img src="/assets/fashion/merch-lookbook.webp" alt="BST Merchandise Chất mộc xuống phố" />
              <figcaption><strong>BST “Chất mộc xuống phố”</strong><span>Lookbook 4 phong cách: truyền thống, Y2K, street style, vedette.</span></figcaption>
            </figure>
            <figure className="lb-item reveal">
              <Img src="/assets/fashion/challenge-teasing.webp" alt="Lộc Cộc Challenge – Guốc mộc xuống phố" />
              <figcaption><strong>Lộc Cộc Challenge</strong><span>Chọn guốc, mix & match, đăng ảnh kèm #LocCocChallenge #GuocXuongPho.</span></figcaption>
            </figure>
            <figure className="lb-item reveal">
              <AssetPlaceholder label="Lookbook Guốc Mộc – 5 bộ sưu tập" note="Bộ ảnh đang dời lịch, sẽ được bổ sung." ratio="4 / 5" />
              <figcaption><strong>Lookbook Guốc Mộc</strong><span>5 bộ sưu tập trang phục cùng guốc mộc.</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* OUTFIT MOODBOARD */}
      <section className="section moodboard" id="phoi-do">
        <div className="container">
          <div className="sec-head reveal"><span className="eyebrow">Phòng phối đồ cùng Cộc</span><h2 className="h-xl">Chọn gu, thả guốc</h2><p className="lead">Chọn một phong cách, rồi kéo (hoặc bấm chọn) một đôi guốc thả vào chân người mẫu.</p></div>
          <div className="mood-tabs" role="tablist">
            {MOODS.map((m) => (
              <button key={m.id} role="tab" aria-selected={mood.id === m.id} className={`chip ${mood.id === m.id ? 'chip-navy' : ''}`} onClick={() => { setMood(m); sfx.pop(); }}>{m.name}</button>
            ))}
          </div>
          <div className="mood-stage">
            <div className="mood-board card">
              <div className="mb-palette">{mood.palette.map((c) => <span key={c} style={{ background: c }} title={c} />)}</div>
              <h3 className="h-l">{mood.name}</h3>
              <p className="mb-vibe">{mood.vibe}</p>
              <p>{mood.tip}</p>
              {clog && <p className="mb-combo"><strong>Bạn đang phối:</strong> {mood.name} × {clog.name}</p>}
              <div className="mb-kit">
                <Img src={kit.cover} alt={kit.name} />
                <div><small>Bộ DIY gợi ý</small><strong>{kit.name}</strong></div>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 14 }}>
                <button className="btn btn-sm" onClick={() => go(ROUTES.product(kit.slug))}>Xem bộ DIY</button>
                <button className="btn btn-sm btn-ghost" onClick={() => go(ROUTES.studio)}>Tự custom trong Studio</button>
              </div>
            </div>
            <div className={`mood-model ${over ? 'is-over' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
              onDrop={(e) => { e.preventDefault(); setOver(false); putClog(e.dataTransfer.getData('text/plain')); }}
              aria-label="Vùng thả guốc">
              <Outfit mood={mood} clog={clog} />
              {!clog && <span className="drop-hint">Thả guốc vào đây</span>}
            </div>
            <div className="clog-shelf">
              <p className="muted" style={{ margin: '0 0 8px', fontWeight: 700 }}>Kệ guốc</p>
              {CLOGS.map((c) => (
                <button key={c.id} className={`clog-chip ${clog?.id === c.id ? 'active' : ''}`} draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', c.id)} onClick={() => putClog(c.id)} aria-pressed={clog?.id === c.id}>
                  <ClogSvg strap={c.strap} accent={c.accent} w={80} /><span>{c.name}</span>
                </button>
              ))}
              <Mascot who="coc" height={120} className="shelf-coc" />
            </div>
          </div>
          <p className="muted" style={{ fontSize: 13, textAlign: 'center' }}>Phác hoạ outfit mang tính minh hoạ — ảnh lookbook chính thức sẽ được bổ sung.</p>
        </div>
      </section>

      {/* FASHION SHOW / RUNWAY */}
      <section className="section section-navy runway" id="runway">
        <div className="container">
          <div className="sec-head reveal"><span className="eyebrow" style={{ color: 'var(--mint)' }}>Fashion Show × Guốc Mộc · Kế hoạch tháng 11–12/2028</span><h2 className="h-xl" style={{ color: '#fff' }}>Runway</h2><p className="lead">Đưa guốc mộc lên sàn diễn, khẳng định vẻ đẹp truyền thống vẫn tỏa sáng trong phong cách đương đại. Kéo để xem, bấm vào từng look để xem chi tiết.</p></div>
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
    </div>
  );
}
