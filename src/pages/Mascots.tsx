import { useApp, type MascotId } from '../state/store';
import { usePageMeta } from '../lib/seo';
import { useGuide, useGuidedNav } from '../state/guide';
import { Mascot, MASCOT_NAME } from '../components/Mascot';
import { Img } from '../components/Img';
import { Check } from '../components/Icons';
import { ROUTES } from '../data/site';
import { sfx } from '../lib/sound';
import './mascots.css';

const PROFILES: Record<MascotId, { role: string; tone: string; color: string; tasks: { t: string; to: string }[]; hello: string }> = {
  loc: {
    role: 'Hướng dẫn viên Khám phá',
    tone: 'Điềm đạm, am hiểu, dẫn dắt bạn đi qua từng câu chuyện văn hoá xung quanh guốc mộc.',
    color: 'var(--teal)',
    hello: 'Cùng Lộc tìm về những bước chân xưa nha!',
    tasks: [
      { t: 'Kể chuyện văn hoá, làng nghề & minigame Thử tài nghệ nhân', to: ROUTES.stories },
      { t: 'Dẫn bạn đi qua Hành Trình Mộc 2027–2029', to: ROUTES.journey },
      { t: 'Hướng dẫn tham quan triển lãm Mộc Giao Thời', to: ROUTES.exhibition },
    ],
  },
  coc: {
    role: 'Hướng dẫn viên Sáng tạo',
    tone: 'Nhanh nhảu, tinh nghịch, đầy cảm hứng custom guốc và phối đồ thời trang.',
    color: 'var(--pink)',
    hello: 'Đến lúc tự tay dệt chất riêng rồi!',
    tasks: [
      { t: 'Hướng dẫn custom guốc 360° trong Mộc Studio', to: ROUTES.studio },
      { t: 'Lật giở Lookbook & tạp chí Collab tại Mộc Xuống Phố', to: ROUTES.street },
      { t: 'Gợi ý chọn bộ DIY và mở hộp tại Cửa Hàng Mộc', to: ROUTES.shop },
    ],
  },
};

export default function Mascots() {
  usePageMeta('Gặp Lộc & Cộc', 'Làm quen hai mascot Lộc và Cộc của Mộc Giai Kỳ và chọn người bạn đồng hành cho hành trình khám phá guốc mộc Bình Dương.');
  const mascot = useApp((s) => s.mascot);
  const choose = useApp((s) => s.chooseMascot);
  const guided = useGuidedNav();

  const pick = (m: MascotId) => {
    choose(m); sfx.clack();
    useGuide.getState().show({ mascot: m, text: `${MASCOT_NAME[m]} sẽ đồng hành cùng bạn! ${PROFILES[m].hello}`, autoHide: 5000 });
  };

  return (
    <div className="mascots-page">
      <section className="page-hero mp-hero">
        <div className="container grid-2">
          <div>
            <span className="eyebrow">Gặp Lộc & Cộc</span>
            <h1 className="h-xl">Lộc – Cộc xin chào!</h1>
            <p className="lead">Hai người bạn đồng hành của Mộc Giai Kỳ, đại diện cho hình tượng nam và nữ của thương hiệu. Tên gọi lấy cảm hứng từ chính âm thanh “lộc cộc” của guốc mộc.</p>
            <p>Cảm hứng tạo hình đến từ dải vải quai guốc, vân gỗ trên thân guốc, kim sa trên quai guốc và ánh khảm trai — những chi tiết làm nên một đôi guốc Mộc Giai Kỳ.</p>
          </div>
          <Img src="/assets/mascot/poster-xin-chao.webp" alt="Poster Lộc – Cộc xin chào, người bạn đồng hành cùng Mộc Giai Kỳ" className="mp-poster" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="sec-head" style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 40px' }}>
            <h2 className="h-l">Chọn hướng dẫn viên của bạn</h2>
            <p className="muted">Lựa chọn được lưu trên trình duyệt này và có thể đổi bất cứ lúc nào (nút mascot ở góc màn hình).</p>
          </div>
          <div className="mp-grid">
            {(['loc', 'coc'] as MascotId[]).map((m) => {
              const p = PROFILES[m]; const on = mascot === m;
              return (
                <article key={m} className={`mp-card card ${on ? 'is-on' : ''}`} style={{ ['--c' as string]: p.color }}>
                  <div className="mp-figure"><Mascot who={m} height={330} /></div>
                  <div className="mp-body">
                    <span className="eyebrow">{p.role}</span>
                    <h3 className="h-xl">{MASCOT_NAME[m]}</h3>
                    <p className="mp-tone">{p.tone}</p>
                    <div className="cloud-bubble mp-hello">“{p.hello}”</div>
                    <ul className="mp-tasks">
                      {p.tasks.map((t) => (
                        <li key={t.t}><button onClick={() => guided(t.to, m, p.hello)}>{t.t}</button></li>
                      ))}
                    </ul>
                    <button className={`btn ${on ? 'btn-navy' : ''}`} onClick={() => pick(m)} aria-pressed={on}>
                      {on ? <><Check width={18} /> {MASCOT_NAME[m]} đang đồng hành</> : `Chọn ${MASCOT_NAME[m]}`}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="muted" style={{ textAlign: 'center', marginTop: 26, fontSize: 14 }}>Lộc luôn đồng hành ở mọi trang Khám phá, còn Cộc luôn sẵn sàng tại khu vực Sáng tạo & Cửa Hàng Mộc.</p>
        </div>
      </section>

      <section className="section section-navy">
        <div className="container grid-2">
          <Img src="/assets/mascot/lineup.webp" alt="Bộ nhân vật Lộc & Cộc ở dạng chibi và dạng chính" className="mp-lineup" />
          <div>
            <h2 className="h-l" style={{ color: '#fff' }}>Hai dáng, một nhịp lộc cộc</h2>
            <p className="lead">Lộc & Cộc xuất hiện xuyên suốt website: nhảy ra chào khi bạn vào một khu vực mới, dẫn đường bằng dải lụa turquoise và chúc mừng mỗi khi bạn mở khoá một dấu Mộc.</p>
            <p className="muted">Không muốn nghe thoại? Bạn có thể tắt lời thoại hướng dẫn trong nút cài đặt cạnh mascot hoặc trong menu.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
