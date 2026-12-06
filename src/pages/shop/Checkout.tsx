import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { productById } from '../../data/products';
import { ROUTES } from '../../data/site';
import { useApp, type OrderLine } from '../../state/store';
import { usePageMeta } from '../../lib/seo';
import { vnd, demoOrderCode } from '../../lib/format';
import { sfx } from '../../lib/sound';
import { Img } from '../../components/Img';
import { Mascot } from '../../components/Mascot';
import { ArrowLeft } from '../../components/Icons';
import './shop.css';

const PAYMENTS = [
  { id: 'cod', label: 'Thanh toán khi nhận hàng (minh họa)', note: 'Không thu tiền thật.' },
  { id: 'transfer', label: 'Chuyển khoản (minh họa)', note: 'Không hiển thị và không yêu cầu thông tin tài khoản ngân hàng.' },
  { id: 'wallet', label: 'Ví điện tử (minh họa)', note: 'Không kết nối ví hay cổng thanh toán nào.' },
];

/**
 * Thanh toán MÔ PHỎNG. Thông tin người nhận chỉ nằm trong state của component này,
 * không lưu localStorage, không gửi đi đâu, mất ngay khi rời trang.
 */
export default function Checkout() {
  usePageMeta('Thanh toán mô phỏng', 'Thanh toán mô phỏng – không có giao dịch thật, không thu thập dữ liệu người dùng.');
  const cart = useApp((s) => s.cart);
  const placeOrder = useApp((s) => s.placeOrder);
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', phone: '', address: '' });
  const [payment, setPayment] = useState('cod');
  const [touched, setTouched] = useState(false);
  const [busy, setBusy] = useState(false);

  const lines = cart.map((c) => ({ c, p: productById(c.productId) })).filter((x) => x.p);
  const total = lines.reduce((n, { c, p }) => n + c.qty * (p?.price ?? 0), 0);

  const errors = {
    name: form.name.trim().length < 2 ? 'Nhập họ tên (tối thiểu 2 ký tự, có thể dùng tên minh họa).' : '',
    phone: !/^0\d{9}$/.test(form.phone.replace(/\s/g, '')) ? 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0 (có thể dùng số minh họa như 0900000000).' : '',
    address: form.address.trim().length < 6 ? 'Nhập địa chỉ minh họa (tối thiểu 6 ký tự).' : '',
  };
  const valid = !errors.name && !errors.phone && !errors.address;

  if (!lines.length && !busy) {
    return (
      <div className="page shop-empty container">
        <Mascot who="coc" height={200} />
        <h1 className="h-l">Chưa có gì để thanh toán</h1>
        <p className="lead">Giỏ hàng đang trống. Chọn một bộ DIY trước rồi quay lại đây nha.</p>
        <Link to={ROUTES.shop} className="btn">Đến Cửa Hàng Mộc</Link>
      </div>
    );
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!valid) { sfx.error(); return; }
    setBusy(true);
    const orderLines: OrderLine[] = lines.map(({ c, p }) => ({ productId: c.productId, size: c.size, qty: c.qty, unitPrice: p!.price }));
    const pay = PAYMENTS.find((x) => x.id === payment)!;
    // Chỉ lưu mã đơn demo, sản phẩm, tổng tiền và hình thức thanh toán minh hoạ — KHÔNG lưu thông tin người nhận.
    placeOrder({ code: demoOrderCode(), lines: orderLines, total, payment: pay.label, createdAt: Date.now() });
    sfx.clack(3);
    setForm({ name: '', phone: '', address: '' });
    navigate(ROUTES.confirm);
  };
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const err = (k: keyof typeof errors) => touched && errors[k];

  return (
    <div className="page checkout-page">
      <div className="container">
        <Link to={ROUTES.cart} className="crumbs-back"><ArrowLeft width={16} /> Quay lại giỏ hàng</Link>
        <span className="eyebrow" style={{ display: 'flex', marginTop: 10 }}>Thanh toán mô phỏng</span>
        <h1 className="h-l" style={{ margin: '10px 0 20px' }}>Hoàn tất đơn hàng demo</h1>

        <div className="sim-warning" role="note">
          <strong>Đây là thanh toán mô phỏng – vui lòng không nhập thông tin thật.</strong>
          <span>Website không yêu cầu thông tin thẻ, tài khoản ngân hàng hay dữ liệu nhạy cảm. Thông tin bạn nhập chỉ tồn tại tạm thời trên trang này, không được lưu và không gửi đi bất kỳ đâu.</span>
        </div>

        <form className="checkout-grid" onSubmit={submit} noValidate autoComplete="off">
          <div className="checkout-form">
            <fieldset className="card co-card">
              <legend className="h-m">Người nhận (minh họa)</legend>
              <div className="field">
                <label htmlFor="co-name">Họ và tên</label>
                <input id="co-name" className="input" value={form.name} onChange={set('name')} placeholder="Ví dụ: Nguyễn Văn A" autoComplete="off" aria-invalid={!!err('name')} aria-describedby="co-name-e" />
                {err('name') && <small id="co-name-e" className="field-err">{errors.name}</small>}
              </div>
              <div className="field">
                <label htmlFor="co-phone">Số điện thoại</label>
                <input id="co-phone" className="input" value={form.phone} onChange={set('phone')} placeholder="Ví dụ: 0900000000" inputMode="numeric" autoComplete="off" aria-invalid={!!err('phone')} aria-describedby="co-phone-e" />
                {err('phone') && <small id="co-phone-e" className="field-err">{errors.phone}</small>}
              </div>
              <div className="field">
                <label htmlFor="co-addr">Địa chỉ nhận hàng</label>
                <textarea id="co-addr" className="input" rows={3} value={form.address} onChange={set('address')} placeholder="Ví dụ: 123 Đường Minh Họa, Phường Mẫu" autoComplete="off" aria-invalid={!!err('address')} aria-describedby="co-addr-e" />
                {err('address') && <small id="co-addr-e" className="field-err">{errors.address}</small>}
              </div>
            </fieldset>

            <fieldset className="card co-card">
              <legend className="h-m">Hình thức thanh toán (minh họa)</legend>
              {PAYMENTS.map((pm) => (
                <label key={pm.id} className={`pay-opt ${payment === pm.id ? 'on' : ''}`}>
                  <input type="radio" name="payment" value={pm.id} checked={payment === pm.id} onChange={() => setPayment(pm.id)} />
                  <span><strong>{pm.label}</strong><small>{pm.note}</small></span>
                </label>
              ))}
            </fieldset>
          </div>

          <aside className="summary pearl-frame">
            <h2 className="h-m">Đơn hàng</h2>
            <ul className="sum-lines">
              {lines.map(({ c, p }) => p && (
                <li key={c.key}>
                  <Img src={p.cover} alt="" />
                  <span><strong>{p.name}</strong><small>Size {c.size} × {c.qty}</small></span>
                  <b>{vnd(p.price * c.qty)}</b>
                </li>
              ))}
            </ul>
            <dl>
              <div><dt>Tạm tính</dt><dd>{vnd(total)}</dd></div>
              <div><dt>Phí vận chuyển</dt><dd>Minh họa · 0 VNĐ</dd></div>
              <div className="sum-total"><dt>Tổng cộng</dt><dd>{vnd(total)}</dd></div>
            </dl>
            <button type="submit" className="btn btn-lg" disabled={busy}>XÁC NHẬN ĐẶT HÀNG</button>
            {touched && !valid && <p className="hint hint-warn" role="alert">Kiểm tra lại các ô được đánh dấu giúp Cộc nha.</p>}
            <p className="hint">Không kết nối thanh toán thật. Đơn hàng chỉ là bản demo lưu trên trình duyệt của bạn.</p>
          </aside>
        </form>
      </div>
    </div>
  );
}
