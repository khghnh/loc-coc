import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { PRODUCTS, SIZE_GUIDE_ILLUSTRATIVE, productBySlug } from '../../data/products';
import { ROUTES, LINES } from '../../data/site';
import { useApp } from '../../state/store';
import { useGuide } from '../../state/guide';
import { usePageMeta } from '../../lib/seo';
import { vnd } from '../../lib/format';
import { sfx } from '../../lib/sound';
import { Img } from '../../components/Img';
import { Mascot } from '../../components/Mascot';
import { Modal } from '../../components/Modal';
import { ArrowLeft, Arrow, Bag, Sparkle } from '../../components/Icons';
import { SizeChoice, QtyStepper } from './SizePicker';
import { KitItemVisual } from './KitItemArt';
import { Unboxing } from './Unboxing';
import './shop.css';

const CARE = [
  'Tránh ngâm guốc trong nước hoặc để dưới mưa lâu; nếu bị ướt, lau khô bằng khăn mềm.',
  'Bảo quản nơi khô thoáng, tránh ánh nắng gắt chiếu trực tiếp trong thời gian dài.',
  'Lau nhẹ phần quai và phụ kiện trang trí bằng khăn khô, không chà mạnh lên chi tiết đính kèm.',
  'Để keo dán khô hoàn toàn trước khi mang guốc ra phố.',
];

export default function ProductPage() {
  const { slug = '' } = useParams();
  const p = productBySlug(slug);
  usePageMeta(p ? p.name : 'Không tìm thấy sản phẩm', p ? `${p.name} – ${p.style}. ${p.mood} Giá ${vnd(p.price)}/bộ (mô phỏng).` : 'Sản phẩm không tồn tại trong Cửa Hàng Mộc.');
  const addToCart = useApp((s) => s.addToCart);
  const show = useGuide((s) => s.show);
  const navigate = useNavigate();
  const [img, setImg] = useState(0);
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  const [warn, setWarn] = useState(false);
  const [unbox, setUnbox] = useState(false);
  useEffect(() => { setImg(0); setSize(null); setQty(1); setWarn(false); setUnbox(false); }, [slug]);

  if (!p) {
    return (
      <div className="page shop-empty container">
        <Mascot who="coc" height={200} />
        <h1 className="h-l">Ơ, Cộc không tìm thấy bộ DIY này</h1>
        <p className="lead">Có thể đường dẫn đã thay đổi. Quay lại cửa hàng để xem ba bộ DIY nha.</p>
        <Link to={ROUTES.shop} className="btn">Về Cửa Hàng Mộc</Link>
      </div>
    );
  }

  const add = (buy: boolean) => {
    if (!size) { setWarn(true); sfx.error(); return; }
    addToCart(p.id, size, qty);
    sfx.clack();
    if (buy) { navigate(ROUTES.cart); return; }
    show({ mascot: 'coc', text: LINES.addedToCart.text, confirm: { label: 'Xem giỏ hàng', to: ROUTES.cart }, skip: { label: 'Mua tiếp' }, autoHide: 7000 });
  };
  const special = p.items.slice(6);
  const others = PRODUCTS.filter((x) => x.id !== p.id);
  const steps = [
    { t: 'Chọn quai & ướm size', d: 'Đặt quai trong lên mu bàn chân, ướm vị trí cố định trên hai bên hông đế gỗ cho vừa chân.' },
    { t: 'Trang trí quai', d: `Dùng ${special.map((s) => s.name.toLowerCase()).join(', ')} để trang trí; nhíp gắp giúp đặt các chi tiết nhỏ thật chính xác.` },
    { t: 'Dán cố định', d: 'Dùng keo dán cố định phụ kiện lên quai, chờ keo khô hẳn trước bước tiếp theo.' },
    { t: 'Đóng đinh', d: 'Nghiêng guốc, kéo quai ôm qua mu bàn chân rồi dùng búa đóng 4 đinh mỗi bên hông đế (tổng 8 đinh).' },
    { t: 'Hoàn thiện', d: 'Kiểm tra độ chắc của quai, lau sạch keo thừa — đôi guốc mang chất riêng của bạn đã sẵn sàng xuống phố!' },
  ];

  return (
    <div className="page product-page" style={{ ['--accent' as string]: p.accent }}>
      <div className="container">
        <nav className="crumbs" aria-label="Đường dẫn">
          <Link to={ROUTES.shop}><ArrowLeft width={16} /> Cửa Hàng Mộc</Link><span>/</span><span aria-current="page">{p.name}</span>
        </nav>

        <div className="product-grid">
          <div className="gallery">
            <div className="gallery-main pearl-frame">
              <Img key={img} src={p.gallery[img].src} alt={p.gallery[img].alt} className="gallery-img" />
            </div>
            <div className="gallery-thumbs" role="tablist" aria-label="Ảnh sản phẩm">
              {p.gallery.map((g, i) => (
                <button key={g.src} role="tab" aria-selected={img === i} className={`thumb ${img === i ? 'on' : ''}`} onClick={() => setImg(i)} aria-label={`Ảnh ${i + 1}: ${g.alt}`}>
                  <Img src={g.src} alt="" />
                </button>
              ))}
            </div>
          </div>

          <div className="product-info">
            <span className="kit-style">{p.style}</span>
            <h1 className="h-l">{p.name}</h1>
            <p className="product-price">{vnd(p.price)} <small>/ bộ</small></p>
            <p className="lead">{p.description}</p>
            <div className={`buy-box pearl-frame ${warn && !size ? 'warn' : ''}`}>
              <SizeChoice value={size} onChange={(s) => { setSize(s); setWarn(false); }} />
              <a href="#size-guide" className="size-link">Xem bảng size minh họa</a>
              <div className="buy-row">
                <QtyStepper value={qty} onChange={setQty} />
                <span className="buy-total">Tạm tính: <strong>{vnd(p.price * qty)}</strong></span>
              </div>
              {warn && !size && <p className="hint hint-warn" role="alert">Bạn chọn size giúp Cộc trước nha!</p>}
              <div className="buy-actions">
                <button className="btn btn-teal" onClick={() => add(false)}><Bag width={18} /> Thêm vào giỏ</button>
                <button className="btn" onClick={() => add(true)}>Mua ngay</button>
              </div>
              <p className="hint">Mua sắm mô phỏng — không phát sinh thanh toán thật.</p>
            </div>
            <button className="unbox-cta" onClick={() => { sfx.pop(); setUnbox(true); }}>
              <Mascot who="coc" height={80} />
              <span><strong>Mở hộp cùng Cộc</strong><small>Xem mọi món có trong {p.name}</small></span>
              <Sparkle width={26} />
            </button>
          </div>
        </div>

        <section className="product-sec">
          <span className="eyebrow">Thành phần bộ kit</span>
          <h2 className="h-m">Trong hộp {p.name} có gì</h2>
          <ul className="items-grid">
            {p.items.map((it, i) => (
              <li key={it.id + i} className={`item-card ${i >= 6 ? 'special' : ''}`}>
                <KitItemVisual item={it} className="item-img" />
                <div>
                  <strong>{it.name}</strong>
                  {it.qty && <span className="chip chip-teal">{it.qty}</span>}
                  {i >= 6 && <span className="chip">Riêng bộ {p.id === 'denim' ? 'Denim' : p.id === 'bedazzled' ? 'Bedazzled' : 'Coquette'}</span>}
                  <p className="muted">{it.use}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <div className="product-two">
          <section className="product-sec">
            <span className="eyebrow">Cách sử dụng</span>
            <h2 className="h-m">Năm bước dệt chất riêng</h2>
            <ol className="steps">
              {steps.map((s) => (<li key={s.t}><strong>{s.t}</strong><span>{s.d}</span></li>))}
            </ol>
          </section>
          <section className="product-sec">
            <span className="eyebrow">Gợi ý custom</span>
            <h2 className="h-m">Ý tưởng cho bạn</h2>
            <ul className="tips">{p.customTips.map((t) => <li key={t}>{t}</li>)}</ul>
            <p className="outfit-note"><strong>Phối đồ:</strong> {p.outfit}</p>
            <Link to={ROUTES.studio} className="btn btn-ghost btn-sm">Thử thiết kế ở Mộc Studio <Arrow width={18} /></Link>
          </section>
        </div>

        <div className="product-two">
          <section className="product-sec" id="size-guide">
            <span className="eyebrow">Hướng dẫn chọn size</span>
            <h2 className="h-m">Bảng size minh họa – chưa phải bảng size chính thức</h2>
            <p className="muted">Đo chiều dài bàn chân từ gót đến đầu ngón dài nhất. Bảng dưới đây chỉ mang tính minh họa cho trải nghiệm mô phỏng.</p>
            <table className="size-table">
              <thead><tr><th>Size</th><th>Chiều dài bàn chân (cm)</th></tr></thead>
              <tbody>{SIZE_GUIDE_ILLUSTRATIVE.map((r) => (<tr key={r.size} className={size === r.size ? 'on' : ''}><td>{r.size}</td><td>{r.foot}</td></tr>))}</tbody>
            </table>
          </section>
          <section className="product-sec">
            <span className="eyebrow">Bảo quản</span>
            <h2 className="h-m">Giữ guốc mộc bền đẹp</h2>
            <ul className="tips">{CARE.map((t) => <li key={t}>{t}</li>)}</ul>
          </section>
        </div>

        <section className="product-sec">
          <span className="eyebrow">Bộ DIY khác</span>
          <div className="others">
            {others.map((o) => (
              <Link key={o.id} to={ROUTES.product(o.slug)} className="other-card" style={{ ['--accent' as string]: o.accent }}>
                <Img src={o.cover} alt={o.gallery[0].alt} />
                <span><strong>{o.name}</strong><small>{o.style} · {vnd(o.price)}</small></span>
                <Arrow width={20} />
              </Link>
            ))}
          </div>
        </section>
      </div>

      <Modal open={unbox} onClose={() => setUnbox(false)} label={`Mở hộp ${p.name} cùng Cộc`} wide className="unbox-modal">
        <Unboxing product={p} onClose={() => setUnbox(false)} />
      </Modal>
    </div>
  );
}
