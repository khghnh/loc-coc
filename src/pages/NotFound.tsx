import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/seo';
import { Mascot } from '../components/Mascot';

export default function NotFound() {
  usePageMeta('Không tìm thấy trang', 'Trang bạn tìm không tồn tại trên website Mộc Giai Kỳ.');
  return (
    <section className="page-hero" style={{ minHeight: '80vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
      <div className="container" style={{ display: 'grid', justifyItems: 'center', gap: 14 }}>
        <Mascot who="both" height={220} alt="Lộc và Cộc bối rối" />
        <h1 className="h-xl">Lạc bước rồi!</h1>
        <p className="lead">Tiếng lộc cộc dẫn bạn tới một trang không tồn tại. Cùng Lộc & Cộc quay lại nhé.</p>
        <Link to="/" className="btn">Về trang chủ</Link>
      </div>
    </section>
  );
}
