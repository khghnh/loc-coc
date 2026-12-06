import { Link } from 'react-router-dom';
import { productById } from '../../data/products';
import { ROUTES } from '../../data/site';
import { useApp } from '../../state/store';
import { usePageMeta } from '../../lib/seo';
import { vnd } from '../../lib/format';
import { Img } from '../../components/Img';
import { Mascot } from '../../components/Mascot';
import { Lotus } from '../../components/Icons';
import './shop.css';

const THANKS = 'Cảm ơn bạn đã cùng Cộc dệt nên chất riêng. Hẹn gặp đôi guốc mang dấu ấn của bạn nha!';

export default function Confirm() {
  usePageMeta('Xác nhận đơn hàng', 'Xác nhận đơn hàng mô phỏng – không có giao dịch thật.');
  const order = useApp((s) => s.lastOrder);

  if (!order) {
    return (
      <div className="page shop-empty container">
        <Mascot who="coc" height={200} />
        <h1 className="h-l">Chưa có đơn hàng demo nào</h1>
        <p className="lead">Hoàn tất một đơn mô phỏng ở Cửa Hàng Mộc để nhận dấu “Trải nghiệm mua DIY” nha.</p>
        <Link to={ROUTES.shop} className="btn">Đến Cửa Hàng Mộc</Link>
      </div>
    );
  }
  const date = new Date(order.createdAt).toLocaleString('vi-VN');

  return (
    <div className="page confirm-page">
      <div className="container confirm-grid">
        <div className="confirm-hero">
          <div className="confirm-lotus" aria-hidden>{Array.from({ length: 6 }).map((_, i) => <Lotus key={i} style={{ ['--i' as string]: i } as React.CSSProperties} />)}</div>
          <Mascot who="coc" height={260} />
          <div className="cloud-bubble confirm-bubble">{THANKS}</div>
        </div>

        <div className="confirm-card pearl-frame">
          <span className="eyebrow">Đặt hàng thành công (mô phỏng)</span>
          <h1 className="h-l">Xác nhận đơn hàng</h1>
          <p className="order-code">Mã đơn demo: <strong>{order.code}</strong></p>
          <p className="muted" style={{ margin: 0 }}>Tạo lúc {date} · {order.payment}</p>
          <ul className="sum-lines">
            {order.lines.map((l) => {
              const p = productById(l.productId);
              return (
                <li key={`${l.productId}-${l.size}`}>
                  <Img src={p?.cover} alt="" />
                  <span><strong>{p?.name ?? l.productId}</strong><small>Size {l.size} × {l.qty} · {vnd(l.unitPrice)}</small></span>
                  <b>{vnd(l.unitPrice * l.qty)}</b>
                </li>
              );
            })}
          </ul>
          <dl><div className="sum-total"><dt>Tổng cộng</dt><dd>{vnd(order.total)}</dd></div></dl>
          <div className="sim-warning">
            <strong>Không có giao dịch thật.</strong>
            <span>Đây là đơn hàng mô phỏng phục vụ đồ án. Không có khoản thanh toán nào được thực hiện, không có hàng hoá được giao và không có thông tin người nhận nào được lưu hay gửi đi.</span>
          </div>
          <div className="confirm-actions">
            <Link to={ROUTES.passport} className="btn btn-teal">Xem Hộ Chiếu Dấu Mộc</Link>
            <Link to={ROUTES.studio} className="btn btn-ghost">Thiết kế tiếp ở Mộc Studio</Link>
            <Link to={ROUTES.shop} className="btn btn-ghost">Về Cửa Hàng Mộc</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
