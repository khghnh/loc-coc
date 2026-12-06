import { Link } from 'react-router-dom';
import { productById } from '../../data/products';
import { ROUTES } from '../../data/site';
import { useApp, cartCount } from '../../state/store';
import { useSilkNavigate } from '../../state/guide';
import { usePageMeta } from '../../lib/seo';
import { vnd } from '../../lib/format';
import { sfx } from '../../lib/sound';
import { Img } from '../../components/Img';
import { Mascot } from '../../components/Mascot';
import { ArrowLeft, Arrow, Trash } from '../../components/Icons';
import { QtyStepper } from './SizePicker';
import './shop.css';

export default function Cart() {
  usePageMeta('Giỏ hàng', 'Giỏ hàng mô phỏng của Cửa Hàng Mộc – Bộ DIY Làm Guốc Tại Nhà.');
  const cart = useApp((s) => s.cart);
  const setQty = useApp((s) => s.setQty);
  const removeItem = useApp((s) => s.removeItem);
  const go = useSilkNavigate();
  const lines = cart.map((c) => ({ c, p: productById(c.productId) })).filter((x) => x.p);
  const total = lines.reduce((n, { c, p }) => n + c.qty * (p?.price ?? 0), 0);

  if (!lines.length) {
    return (
      <div className="page shop-empty container">
        <Mascot who="coc" height={210} />
        <h1 className="h-l">Giỏ hàng đang trống trơn</h1>
        <p className="lead">Cộc đang chờ bạn chọn một bộ DIY đúng gu nè. Ghé Cửa Hàng Mộc nha!</p>
        <Link to={ROUTES.shop} className="btn">Đến Cửa Hàng Mộc</Link>
      </div>
    );
  }

  return (
    <div className="page cart-page">
      <div className="container">
        <span className="eyebrow">Giỏ hàng mô phỏng</span>
        <h1 className="h-l" style={{ margin: '10px 0 26px' }}>Giỏ hàng của bạn <small className="muted cart-count">({cartCount(cart)} bộ)</small></h1>
        <div className="cart-grid">
          <ul className="cart-lines">
            {lines.map(({ c, p }) => p && (
              <li key={c.key} className="cart-line card">
                <Link to={ROUTES.product(p.slug)} className="cart-img"><Img src={p.cover} alt={p.name} /></Link>
                <div className="cart-meta">
                  <Link to={ROUTES.product(p.slug)}><strong>{p.name}</strong></Link>
                  <span className="muted">Size {c.size} · {vnd(p.price)} / bộ</span>
                  <QtyStepper small value={c.qty} onChange={(n) => { setQty(c.key, n); sfx.pop(); }} />
                </div>
                <div className="cart-right">
                  <strong className="cart-sum">{vnd(p.price * c.qty)}</strong>
                  <button className="icon-btn" onClick={() => { removeItem(c.key); sfx.pop(); }} aria-label={`Xoá ${p.name} size ${c.size}`}><Trash /></button>
                </div>
              </li>
            ))}
          </ul>
          <aside className="summary pearl-frame">
            <h2 className="h-m">Tóm tắt</h2>
            <dl>
              <div><dt>Tạm tính</dt><dd>{vnd(total)}</dd></div>
              <div><dt>Phí vận chuyển</dt><dd>Minh họa · 0 VNĐ</dd></div>
              <div className="sum-total"><dt>Tổng cộng</dt><dd>{vnd(total)}</dd></div>
            </dl>
            <button className="btn btn-lg" onClick={() => { sfx.clack(); go(ROUTES.checkout); }}>Thanh toán mô phỏng <Arrow width={18} /></button>
            <Link to={ROUTES.shop} className="btn btn-ghost"><ArrowLeft width={18} /> Tiếp tục mua sắm</Link>
            <p className="hint">Giỏ hàng chỉ lưu trên trình duyệt của bạn. Không có giao dịch thật.</p>
          </aside>
        </div>
      </div>
    </div>
  );
}
