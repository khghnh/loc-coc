import { usePageMeta } from '../lib/seo';
import { BRAND, SOCIALS } from '../data/site';
import { Social } from '../components/Icons';
import { Mascot } from '../components/Mascot';
import './info.css';

export default function Contact() {
  usePageMeta('Liên hệ', 'Kết nối với Mộc Giai Kỳ qua Facebook, Instagram và TikTok.');
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Liên hệ</span>
          <h1 className="h-xl">Ghé Mộc trò chuyện nha!</h1>
          <p className="lead">Mộc Giai Kỳ trò chuyện cùng bạn qua các kênh mạng xã hội chính thức của dự án. Website không có biểu mẫu thu thập thông tin.</p>
        </div>
        <Mascot who="coc" className="page-hero-mascot" alt="Mascot Cộc vẫy chào" />
      </section>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <div className="contact-grid">
            {SOCIALS.map((s) => (
              <a key={s.id} className={`contact-card card ${s.id}`} href={s.url} target="_blank" rel="noopener noreferrer">
                <span className="cc-icon"><Social id={s.id} /></span>
                <strong>{s.label}</strong>
                <span>{s.handle}</span>
                <em>Mở trang ↗</em>
              </a>
            ))}
          </div>
          <div className="info-narrow" style={{ marginTop: 40 }}>
            <div className="card" style={{ padding: 26 }}>
              <h2 className="h-m">Về dự án</h2>
              <p>{BRAND.project}</p>
              <p className="sim-note">{BRAND.simNotice}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
