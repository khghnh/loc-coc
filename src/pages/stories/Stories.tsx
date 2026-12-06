import { usePageMeta } from '../../lib/seo';
import { Flipbook } from './Flipbook';
import './stories.css';

export default function Stories() {
  usePageMeta('Lộc Cộc Kể Chuyện', 'Cuốn sách tương tác “Lộc Cộc Kể Chuyện” — mười câu chuyện về guốc mộc Bình Dương: nguồn gốc, làng nghề, gỗ, kiểu dáng, tiếng lộc cộc và minigame Thử tài nghệ nhân.');
  return (
    <div className="page lcck">
      <div className="lcck-bg" aria-hidden />
      <div className="container-wide lcck-inner">
        <header className="lcck-head">
          <span className="eyebrow">Thư viện kiến thức tương tác</span>
          <h1 className="h-l">Lộc Cộc Kể Chuyện</h1>
        </header>
        <Flipbook />
      </div>
    </div>
  );
}
