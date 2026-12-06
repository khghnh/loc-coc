import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { BRAND, LINES, ROUTES } from '../data/site';
import { PRODUCTS } from '../data/products';
import { TIMELINE } from '../data/timeline';
import { usePageMeta } from '../lib/seo';
import { useReveal } from '../lib/useReveal';
import { useGuide, useGuidedNav, useSilkNavigate } from '../state/guide';
import { useApp } from '../state/store';
import { vnd } from '../lib/format';
import { Img } from '../components/Img';
import { Mascot } from '../components/Mascot';
import { Arrow, Play, Sparkle } from '../components/Icons';
import { sfx } from '../lib/sound';
import './home.css';

export default function Home() {
  usePageMeta(null, 'Mộc Giai Kỳ – Guốc Mộc Bình Dương: dệt gấm trên mộc, lộc cộc chất riêng. Khám phá nghề guốc trăm năm, triển lãm ảo, tự custom guốc và Bộ DIY làm guốc tại nhà.');
  const guided = useGuidedNav();
  const go = useSilkNavigate();
  const addToCart = useApp((s) => s.addToCart);
  const hero = useRef<HTMLElement>(null);
  useReveal();

  // Parallax nhiều lớp theo chuột + cuộn (tắt khi giảm chuyển động)
  useEffect(() => {
    const el = hero.current; if (!el) return;
    if (document.documentElement.classList.contains('reduce-motion')) return;
    let raf = 0; let mx = 0; let my = 0; let sy = 0;
    const apply = () => {
      raf = 0;
      el.querySelectorAll<HTMLElement>('[data-depth]').forEach((l) => {
        const d = Number(l.dataset.depth);
        l.style.transform = `translate3d(${mx * d * 30}px, ${my * d * 20 + sy * d * 0.35}px, 0)`;
      });
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(apply); };
    const onMove = (e: PointerEvent) => { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; req(); };
    const onScroll = () => { sy = Math.min(window.scrollY, 900); req(); };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  const explore = () => guided(ROUTES.stories, 'loc', LINES.exploreCulture.text, 'Mở sách cùng Lộc');
  const create = () => guided(ROUTES.studio, 'coc', LINES.createStudio.text, 'Vào Mộc Studio');

  return (
    <div className="home">
      {/* ========== HERO ========== */}
      <section className="hero" ref={hero} aria-label="Mộc Giai Kỳ – Key Visual">
        <div className="hero-bg" data-depth="-0.4"><img src="/assets/kv/bg-lake.webp" alt="" /></div>
        <div className="hero-mist" aria-hidden />
        <img className="hero-silk s1" data-depth="0.8" src="/assets/kv/silk-2.webp" alt="" aria-hidden />
        <img className="hero-silk s2" data-depth="1.2" src="/assets/kv/silk-3.webp" alt="" aria-hidden />
        <img className="hero-silk s3" data-depth="0.5" src="/assets/kv/silk-1.webp" alt="" aria-hidden />
        <div className="hero-ribbon" aria-hidden>
          <svg viewBox="0 0 1600 300" preserveAspectRatio="none"><defs><linearGradient id="hr" x1="0" x2="1"><stop offset="0" stopColor="#3FD1CD" stopOpacity="0" /><stop offset=".3" stopColor="#3FD1CD" /><stop offset=".6" stopColor="#B7FDD5" /><stop offset="1" stopColor="#E95DA2" stopOpacity=".2" /></linearGradient></defs>
            <path d="M0 220 C300 120 520 300 820 190 C1120 80 1300 240 1600 140" stroke="url(#hr)" strokeWidth="38" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <div className="hero-shoes" data-depth="1">
          <img src="/assets/kv/kv-shoes-silk.webp" alt="Đôi guốc mộc quai gấm của Mộc Giai Kỳ bay giữa dải lụa và mây khảm trai" />
        </div>
        <div className="hero-copy container">
          <img src="/assets/brand/logo.webp" alt="Logo Mộc Giai Kỳ" className="hero-logo" width={220} height={111} />
          <h1 className="display">Dệt gấm trên mộc<br /><em>Lộc cộc chất riêng</em></h1>
          <p className="hero-lead">{BRAND.intro}</p>
          <div className="hero-ctas">
            <button className="btn btn-lg btn-pearl" onClick={explore}><Mascot who="loc" height={34} alt="" /> Khám phá cùng Lộc</button>
            <button className="btn btn-lg" onClick={create}><Mascot who="coc" height={34} alt="" /> Sáng tạo cùng Cộc</button>
          </div>
        </div>
        <div className="hero-mascots" aria-hidden>
          <button className="hm hm-loc" tabIndex={-1} onClick={() => sfx.clack()}><Mascot who="loc" height={260} alt="" /></button>
          <button className="hm hm-coc" tabIndex={-1} onClick={() => sfx.clack(3)}><Mascot who="coc" height={250} alt="" /></button>
        </div>
        <a href="#su-menh" className="hero-scroll" aria-label="Cuộn xuống"><span /></a>
      </section>

      {/* ========== MISSION ========== */}
      <section className="section mission" id="su-menh">
        <div className="container grid-2">
          <div className="reveal">
            <span className="eyebrow">Sứ mệnh</span>
            <h2 className="h-xl">Giữ hồn mộc trăm năm,<br />khoác áo gấm cho Gen Z</h2>
            <p className="lead">{BRAND.keyMessage}.</p>
            <p>Nghề làm guốc ở Phú Văn (Thủ Dầu Một) và Bình Nhâm (Thuận An) đã có từ đầu thế kỷ XX. Mộc Giai Kỳ mong tiếng “lộc cộc” ấy không chỉ nằm trong ký ức, mà vang lên từ giảng đường, phố phường đến tủ đồ hằng ngày của người trẻ.</p>
          </div>
          <div className="pillars reveal">
            {[
              { t: 'Đế mộc truyền thống', d: 'Gìn giữ phần đế gỗ theo nghề guốc thủ công của Bình Dương.', c: 'var(--teal)' },
              { t: 'Quai gấm tinh thần Gen Z', d: 'Chất liệu và họa tiết mới để guốc hòa nhịp phố thị.', c: 'var(--pink)' },
              { t: 'Tự do customize', d: 'Mỗi người một đôi — vì mỗi bước chân là một câu chuyện.', c: 'var(--navy)' },
            ].map((p, i) => (
              <div key={p.t} className="pillar card" style={{ ['--c' as string]: p.c }}>
                <span className="pillar-n">0{i + 1}</span>
                <strong>{p.t}</strong>
                <p>{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== AMBASSADOR ========== */}
      <section className="section ambassador">
        <div className="container grid-2">
          <div className="amb-media reveal">
            <Img src="/assets/ambassador/phuong-my-chi.webp" alt="Poster đại sứ thương hiệu Phương Mỹ Chi" className="amb-main" />
            <Img src="/assets/ambassador/pmc-popup.webp" alt="Phương Mỹ Chi tại Pop-up Chạm mộc chất riêng" className="amb-sub" />
          </div>
          <div className="reveal">
            <span className="eyebrow">Đại sứ thương hiệu</span>
            <h2 className="h-xl">Phương Mỹ Chi</h2>
            <p className="lead">Mang trong mình giọng hát đậm hồn dân ca cùng nguồn năng lượng trẻ trung của thế hệ Gen Z, Phương Mỹ Chi là mảnh ghép để cùng Mộc Giai Kỳ kể tiếp câu chuyện về đôi guốc mộc Bình Dương.</p>
            <p>Theo kế hoạch mô phỏng, đại sứ đồng hành từ màn công bố tháng 2/2027, Unitour “Lộc Cộc Giảng Đường” đến ngày đầu tiên của Pop-up “Dệt gấm trên mộc” tháng 1/2029.</p>
            <button className="btn btn-ghost" onClick={() => go(ROUTES.journey)}>Xem hành trình cùng đại sứ <Arrow width={18} /></button>
          </div>
        </div>
      </section>

      {/* ========== BRAND FILM ========== */}
      <section className="section section-navy brandfilm">
        <div className="container">
          <div className="bf-head reveal">
            <span className="eyebrow" style={{ color: 'var(--mint)' }}>Brand Film</span>
            <h2 className="h-xl">Mỗi bước chân – Một câu chuyện</h2>
          </div>
          <div className="bf-frame reveal">
            <img src="/assets/kv/bg-silk.webp" alt="" aria-hidden />
            <div className="bf-overlay">
              <span className="bf-play" aria-hidden><Play width={34} height={34} /></span>
              <strong>Brand Film đang được hoàn thiện</strong>
              <span>Video sẽ được bổ sung khi nhóm hoàn tất sản xuất. Website không tự phát video.</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========== JOURNEY OVERVIEW ========== */}
      <section className="section journey-ov">
        <div className="container">
          <div className="sec-head reveal">
            <span className="eyebrow">Hành Trình Mộc · 2027–2029</span>
            <h2 className="h-xl">Ba năm, ba chặng đường</h2>
            <p className="lead">Kế hoạch truyền thông mô phỏng đưa guốc mộc Bình Dương từ ký ức trở lại đời sống.</p>
          </div>
          <div className="years">
            {TIMELINE.map((y, i) => (
              <button key={y.year} className="year-card reveal" style={{ ['--c' as string]: y.color, transitionDelay: `${i * 90}ms` }} onClick={() => guided(ROUTES.journey, 'loc', LINES.toJourney.text)}>
                <Img src={y.phases[0].image} alt="" />
                <div>
                  <span className="yc-num">{y.year}</span>
                  <strong>{y.name}</strong>
                  <em>“{y.theme}”</em>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ========== EXHIBITION PREVIEW ========== */}
      <section className="section expo-prev">
        <div className="container grid-2">
          <div className="reveal">
            <span className="eyebrow">Triển lãm ảo</span>
            <h2 className="h-xl">Mộc Giao Thời</h2>
            <p className="lead">10 đôi guốc độc bản, 10 câu chuyện giao thoa giữa truyền thống và hiện đại — từ cuộc thi custom “Nét Mộc Chất Riêng”.</p>
            <p>Bước vào không gian lục giác, xoay qua sáu góc tường, ngước lên trần và nhìn xuống sàn để tìm từng dấu ấn Mộc.</p>
            <button className="btn btn-teal" onClick={() => guided(ROUTES.exhibition, 'loc', LINES.toExhibition.text, 'Vào triển lãm')}>Đi theo Lộc vào triển lãm <Arrow width={18} /></button>
          </div>
          <div className="expo-stack reveal">
            <Img src="/assets/exhibition/poster-trien-lam.webp" alt="Poster triển lãm Mộc Giao Thời" />
            <Img src="/assets/exhibition/artworks/top01-poster.webp" alt="Tác phẩm đạt giải Nhất" />
            <Img src="/assets/exhibition/artworks/top02-poster.webp" alt="Tác phẩm đạt giải Nhì" />
          </div>
        </div>
      </section>

      {/* ========== STUDIO PREVIEW ========== */}
      <section className="section studio-prev">
        <div className="container grid-2">
          <div className="studio-visual reveal">
            <img src="/assets/kv/shoe-right.webp" alt="" className="sv-shoe" aria-hidden />
            {['bow-pink', 'gem-oval', 'pearl-heart-moon', 'heart-gem-pink', 'flower-pearl'].map((s, i) => (
              <img key={s} src={`/assets/studio/stickers/${s}.webp`} alt="" aria-hidden className={`sv-st st${i}`} />
            ))}
            <Mascot who="coc" height={190} className="sv-coc" alt="Mascot Cộc" />
          </div>
          <div className="reveal">
            <span className="eyebrow">Mộc Studio</span>
            <h2 className="h-xl">Tự tay dệt chất riêng</h2>
            <p className="lead">Chọn dáng guốc, màu và chất liệu quai, kéo thả charm, đính đá, ruy băng; vẽ họa tiết bằng cọ — rồi xuất ảnh PNG thiết kế của bạn.</p>
            <ul className="ticks">
              <li><Sparkle width={18} /> Ba nhóm phụ kiện: Denim · Bedazzled · Coquette</li>
              <li><Sparkle width={18} /> Hoàn tác, làm lại, lưu ngay trên trình duyệt</li>
              <li><Sparkle width={18} /> Gợi ý bộ DIY hợp với thiết kế</li>
            </ul>
            <button className="btn" onClick={create}>Sáng tạo cùng Cộc <Arrow width={18} /></button>
          </div>
        </div>
      </section>

      {/* ========== DIY KITS ========== */}
      <section className="section kits">
        <div className="container">
          <div className="sec-head reveal">
            <span className="eyebrow">Cửa Hàng Mộc · Bộ DIY làm guốc tại nhà</span>
            <h2 className="h-xl">Ba bộ kit, ba chất riêng</h2>
          </div>
          <div className="kit-grid">
            {PRODUCTS.map((p, i) => (
              <article key={p.id} className="kit card reveal" style={{ ['--c' as string]: p.accent, transitionDelay: `${i * 90}ms` }}>
                <Link to={ROUTES.product(p.slug)} className="kit-img"><Img src={p.cover} alt={p.gallery[0].alt} /></Link>
                <div className="kit-body">
                  <span className="kit-style">{p.style}</span>
                  <h3 className="h-m">{p.name}</h3>
                  <p>{p.mood}</p>
                  <div className="kit-foot">
                    <strong>{vnd(p.price)}</strong>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn btn-sm btn-ghost" onClick={() => go(ROUTES.product(p.slug))}>Khám phá</button>
                      <button className="btn btn-sm" onClick={() => { addToCart(p.id, '37', 1); sfx.pop(); showAdded(); }} aria-label={`Thêm ${p.name} size 37 vào giỏ`}>Thêm vào giỏ</button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="muted" style={{ textAlign: 'center', marginTop: 18, fontSize: 14 }}>Nút “Thêm vào giỏ” tại đây chọn size 37 mặc định — đổi size trong trang chi tiết. Giá và đơn hàng chỉ mang tính mô phỏng.</p>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="section final-cta">
        <div className="container fc-inner pearl-frame reveal">
          <Mascot who="both" height={230} alt="Lộc và Cộc" />
          <div>
            <span className="eyebrow">Hộ Chiếu Dấu Mộc</span>
            <h2 className="h-l">Mỗi bước chân – Một dấu ấn</h2>
            <p>Đọc truyện, thử tài nghệ nhân, ghé triển lãm, custom guốc, đi hết ba năm hành trình và trải nghiệm mua DIY để thu thập đủ 6 dấu Mộc và nhận chứng nhận “Người tiếp nối dấu Mộc”.</p>
            <div className="hero-ctas" style={{ justifyContent: 'flex-start' }}>
              <button className="btn" onClick={() => guided(ROUTES.mascots, 'both', 'Chọn một người bạn đồng hành trước khi lên đường nha!', 'Gặp Lộc & Cộc')}>Chọn hướng dẫn viên</button>
              <button className="btn btn-ghost" onClick={() => go(ROUTES.passport)}>Mở hộ chiếu</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function showAdded() {
  useGuide.getState().show({ mascot: 'coc', text: LINES.addedToCart.text, confirm: { label: 'Xem giỏ hàng', to: ROUTES.cart }, autoHide: 6000 });
}
