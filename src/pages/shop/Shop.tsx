import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, PRICE, type Product } from '../../data/products';
import { ROUTES, LINES } from '../../data/site';
import { useApp } from '../../state/store';
import { useGuide } from '../../state/guide';
import { usePageMeta } from '../../lib/seo';
import { vnd } from '../../lib/format';
import { sfx } from '../../lib/sound';
import { Img } from '../../components/Img';
import { Mascot } from '../../components/Mascot';
import { Arrow, Bag } from '../../components/Icons';
import { SizePicker } from './SizePicker';
import { KitItemVisual } from './KitItemArt';
import './shop.css';

export default function Shop() {
  usePageMeta('Cửa Hàng Mộc', 'Ba Bộ DIY Làm Guốc Tại Nhà: Denim, Bedazzled, Coquette – 199.000 VNĐ/bộ từ Mộc Giai Kỳ.');
  const addToCart = useApp((s) => s.addToCart);
  const show = useGuide((s) => s.show);
  const navigate = useNavigate();
  const [pick, setPick] = useState<{ p: Product; mode: 'add' | 'buy' } | null>(null);
  const common = PRODUCTS[0].items.slice(0, 6);

  const confirm = (size: string, qty: number) => {
    if (!pick) return;
    addToCart(pick.p.id, size, qty);
    sfx.clack();
    const mode = pick.mode;
    setPick(null);
    if (mode === 'buy') { navigate(ROUTES.cart); return; }
    show({ mascot: 'coc', text: LINES.addedToCart.text, confirm: { label: 'Xem giỏ hàng', to: ROUTES.cart }, skip: { label: 'Mua tiếp' }, autoHide: 7000 });
  };

  return (
    <div className="shop-page">
      <section className="page-hero shop-hero">
        <div className="container shop-hero-grid">
          <div className="shop-hero-copy">
            <span className="eyebrow">Cửa Hàng Mộc · Bộ DIY</span>
            <h1 className="h-xl" style={{ color: 'var(--pink)', margin: '14px 0' }}>Bộ DIY Làm Guốc Tại Nhà</h1>
            <p className="lead">Ba phong cách, một đôi guốc mộc Bình Dương và cả hộp phụ kiện để bạn tự tay dệt chất riêng. Mỗi bộ {vnd(PRICE)}.</p>
            <div className="shop-hero-mascot-row">
              <Mascot who="coc" height={116} className="shop-hero-coc-inline" alt="Mascot Cộc giới thiệu bộ DIY" />
              <div className="cloud-bubble shop-hero-bubble">Mở hộp cùng Cộc để xem đầy đủ dụng cụ và phụ kiện bên trong từng bộ DIY nha!</div>
            </div>
          </div>
          <div className="shop-hero-art pearl-frame">
            <Img src="/assets/shop/ba-bo-diy-v2.webp" alt="Ba Bộ DIY Denim, Bedazzled và Coquette của Mộc Giai Kỳ" />
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="kit-grid">
          {PRODUCTS.map((p) => (
            <article key={p.id} className="kit-card" style={{ ['--accent' as string]: p.accent }}>
              <Link to={ROUTES.product(p.slug)} className="kit-media" aria-label={`Khám phá ${p.name}`}>
                <Img src={p.cover} alt={p.gallery[0].alt} />
                <span className="kit-price-tag">{vnd(p.price)}</span>
              </Link>
              <div className="kit-body">
                <span className="kit-style">{p.style}</span>
                <h2 className="h-m">{p.name}</h2>
                <p className="muted">{p.mood}</p>
                <p className="kit-price">{vnd(p.price)}</p>
                <div className="kit-actions">
                  <Link to={ROUTES.product(p.slug)} className="btn btn-ghost btn-sm">Khám phá <Arrow width={18} /></Link>
                  <button className="btn btn-teal btn-sm" onClick={() => { sfx.pop(); setPick({ p, mode: 'add' }); }}><Bag width={18} /> Thêm vào giỏ</button>
                  <button className="btn btn-sm" onClick={() => { sfx.pop(); setPick({ p, mode: 'buy' }); }}>Mua ngay</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <span className="eyebrow">Trong mỗi bộ có gì</span>
          <h2 className="h-l" style={{ margin: '12px 0 8px' }}>Phần chung của cả ba bộ</h2>
          <p className="lead">Ngoài phụ kiện riêng theo phong cách, bộ DIY nào cũng có đủ dụng cụ để bạn hoàn thiện đôi guốc tại nhà.</p>
          <ul className="common-grid">
            {common.map((it) => (
              <li key={it.id} className="common-item">
                <KitItemVisual item={it} className="common-img" />
                <strong>{it.name}</strong>
                {it.qty && <span className="chip chip-teal">{it.qty}</span>}
                <span className="muted">{it.use}</span>
              </li>
            ))}
          </ul>
          <div className="shop-cta">
            <Mascot who="coc" height={120} />
            <div className="cloud-bubble">Chưa biết chọn bộ nào? Thử thiết kế trước ở Mộc Studio, Cộc sẽ gợi ý bộ hợp gu nha!</div>
            <Link to={ROUTES.studio} className="btn btn-navy">Thử ở Mộc Studio</Link>
          </div>
        </div>
      </section>

      <SizePicker product={pick?.p ?? null} mode={pick?.mode ?? 'add'} onClose={() => setPick(null)} onConfirm={confirm} />
    </div>
  );
}
