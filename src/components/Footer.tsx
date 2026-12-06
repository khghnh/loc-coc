import { Link } from 'react-router-dom';
import { BRAND, ROUTES, SOCIALS } from '../data/site';
import { Social } from './Icons';
import './guide.css';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src="/assets/brand/logo.webp" alt="Logo Mộc Giai Kỳ" width={150} height={76} loading="lazy" />
          <p className="footer-slogan">{BRAND.slogan}</p>
          <p style={{ margin: 0, maxWidth: 360 }}>{BRAND.bigIdea}. Nghề guốc trăm năm của Bình Dương, khoác quai gấm cho thế hệ mới.</p>
          <div className="socials">
            {SOCIALS.map((s) => (
              <a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${s.label}: ${s.handle}`} title={`${s.label} · ${s.handle}`}><Social id={s.id} /></a>
            ))}
          </div>
        </div>
        <div>
          <h4>Khám phá</h4>
          <ul>
            <li><Link to={ROUTES.mascots}>Gặp Lộc & Cộc</Link></li>
            <li><Link to={ROUTES.stories}>Lộc Cộc Kể Chuyện</Link></li>
            <li><Link to={ROUTES.journey}>Hành Trình Mộc</Link></li>
            <li><Link to={ROUTES.exhibition}>Mộc Giao Thời</Link></li>
          </ul>
        </div>
        <div>
          <h4>Sáng tạo & Mua sắm</h4>
          <ul>
            <li><Link to={ROUTES.studio}>Mộc Studio</Link></li>
            <li><Link to={ROUTES.street}>Mộc Xuống Phố</Link></li>
            <li><Link to={ROUTES.shop}>Cửa Hàng Mộc</Link></li>
            <li><Link to={ROUTES.passport}>Hộ Chiếu Dấu Mộc</Link></li>
          </ul>
        </div>
        <div>
          <h4>Thông tin</h4>
          <ul>
            <li><Link to={ROUTES.faq}>Câu hỏi thường gặp</Link></li>
            <li><Link to={ROUTES.contact}>Liên hệ</Link></li>
            <li><Link to={ROUTES.sources}>Nguồn tư liệu & dự án</Link></li>
            {SOCIALS.map((s) => (<li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} · {s.handle}</a></li>))}
          </ul>
        </div>
      </div>
      <div className="container footer-note">
        <span>{BRAND.project}</span>
        <span><strong>Lưu ý mô phỏng:</strong> {BRAND.simNotice}</span>
        <span>© Mộc Giai Kỳ – Guốc Mộc Bình Dương · Đồ án học phần, không phải website thương mại.</span>
      </div>
      <img src="/assets/mascot/loc-coc.webp" alt="" className="footer-mascot" loading="lazy" />
    </footer>
  );
}
