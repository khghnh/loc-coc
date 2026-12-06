import { useState } from 'react';
import { BOOK, STORIES, storyLeftPage, type Story } from '../../data/stories';
import { BRAND } from '../../data/site';
import { Anatomy, AoDai, Compare, Origin, Sound, Styles, Video, Village, Woods } from './Interactions';
import { Minigame } from './Minigame';
import { Arrow, Sparkle } from '../../components/Icons';

export interface BookApi { goTo: (page: number) => void; next: () => void; busy: boolean }

const Folio = ({ n, side }: { n: number; side: 'l' | 'r' }) => (
  <span className={`fb-folio ${side}`} aria-label={`Trang ${n}`}>{n}</span>
);

export function CoverPage({ api }: { api: BookApi }) {
  return (
    <div className="fb-in fb-cover">
      <img className="cv-bg" src="/assets/kv/bg-lake.webp" alt="" draggable={false} />
      <div className="cv-shade" />
      <img className="cv-silk" src="/assets/kv/silk-2.webp" alt="" draggable={false} />
      <div className="cv-body">
        <img className="cv-logo" src="/assets/brand/logo.webp" alt="Mộc Giai Kỳ" draggable={false} />
        <h2 className="cv-title"><span>Lộc Cộc</span><span>Kể Chuyện</span></h2>
        <p className="cv-sub">{BOOK.subtitle}</p>
        <img className="cv-shoes" src="/assets/kv/kv-shoes-silk.webp" alt="Đôi guốc mộc quai gấm cùng dải lụa và mây khảm trai" draggable={false} />
        <button className="btn cv-cta" onClick={() => api.goTo(1)} disabled={api.busy}>{BOOK.cta} <Arrow width={18} height={18} /></button>
      </div>
      <span className="cv-spine" aria-hidden />
    </div>
  );
}

export function BackCover({ api }: { api: BookApi }) {
  return (
    <div className="fb-in fb-cover fb-back">
      <img className="cv-bg" src="/assets/kv/bg-dusk.webp" alt="" draggable={false} />
      <div className="cv-shade" />
      <div className="cv-body">
        <img className="cv-mascot" src="/assets/mascot/loc-coc.webp" alt="Lộc và Cộc vẫy tay chào" draggable={false} />
        <p className="cv-sub">{BRAND.slogan}</p>
        <p className="cv-note">Hết sách rồi! Cảm ơn bạn đã cùng Lộc & Cộc lắng nghe từng tiếng lộc cộc.</p>
        <button className="btn btn-pearl btn-sm" onClick={() => api.goTo(1)} disabled={api.busy}>Về mục lục</button>
      </div>
    </div>
  );
}

export function TocPage({ api, half }: { api: BookApi; half: 0 | 1 }) {
  const list = STORIES.slice(half * 5, half * 5 + 5);
  return (
    <div className={`fb-in fb-paper fb-toc ${half ? 'is-r' : 'is-l'}`}>
      {half === 0 ? (
        <header className="toc-head">
          <span className="fb-kicker">Lộc Cộc Kể Chuyện</span>
          <h2 className="toc-title">Mục lục</h2>
          <p className="toc-hint">Chạm một câu chuyện — sách sẽ tự lật tới đúng trang.</p>
        </header>
      ) : (
        <header className="toc-head">
          <span className="fb-kicker">Mỗi bước chân – Một câu chuyện</span>
          <h2 className="toc-title sm">Mục lục <small>(tiếp)</small></h2>
        </header>
      )}
      <ol className="toc-list" start={half * 5 + 1}>
        {list.map((s) => (
          <li key={s.n}>
            <button className="toc-item" onClick={() => api.goTo(storyLeftPage(s.n))} disabled={api.busy}>
              <span className="toc-no">{String(s.n).padStart(2, '0')}</span>
              <span className="toc-name">{s.title}{s.interaction === 'video' && <em> (chưa có video)</em>}</span>
              <span className="toc-dots" aria-hidden />
              <span className="toc-page">{storyLeftPage(s.n)}</span>
            </button>
          </li>
        ))}
      </ol>
      {half === 1 && (
        <div className="toc-coc">
          <img src="/assets/mascot/coc.webp" alt="" draggable={false} />
          <p className="cloud-bubble">Không cần đọc theo thứ tự đâu, chọn chuyện nào cũng được nha!</p>
        </div>
      )}
      <Folio n={half ? 2 : 1} side={half ? 'r' : 'l'} />
    </div>
  );
}

export function StoryLeft({ story }: { story: Story }) {
  const page = storyLeftPage(story.n);
  return (
    <div className="fb-in fb-paper fb-left">
      <div className="sl-top">
        <span className="sl-num">{String(story.n).padStart(2, '0')}</span>
        <div>
          <span className="fb-kicker">Lộc Cộc Kể Chuyện {story.series}</span>
          <h2 className="sl-title">{story.title}</h2>
        </div>
      </div>
      <figure className="sl-fig">
        <img src={story.image} alt={story.imageAlt} draggable={false} loading="lazy" />
      </figure>
      <Folio n={page} side="l" />
    </div>
  );
}

function Interaction({ story }: { story: Story }) {
  switch (story.interaction) {
    case 'anatomy': return <Anatomy />;
    case 'origin': return <Origin />;
    case 'village': return <Village />;
    case 'aodai': return <AoDai />;
    case 'woods': return <Woods />;
    case 'styles': return <Styles />;
    case 'sound': return <Sound />;
    case 'compare': return <Compare />;
    case 'video': return <Video />;
    default: return null;
  }
}

export function StoryRight({ story, api }: { story: Story; api: BookApi }) {
  const page = storyLeftPage(story.n) + 1;
  const [game, setGame] = useState(false);
  return (
    <div className="fb-in fb-paper fb-right">
      <div className="sr-scroll">
        {story.interaction === 'process' && game ? (
          <Minigame onExit={() => setGame(false)} />
        ) : (
          <>
            <span className="fb-kicker">{String(story.n).padStart(2, '0')} · {story.title}</span>
            <p className="sr-body">{story.body}</p>
            {story.interaction === 'process' ? (
              <div className="mg-intro">
                <p><Sparkle width={18} height={18} /> Sắp xếp sáu công đoạn để tạo nên một đôi guốc mộc và nhận huy hiệu <strong>“Nghệ nhân nhí”</strong>.</p>
                <button className="btn btn-sm" onClick={() => setGame(true)}>Thử tài nghệ nhân</button>
              </div>
            ) : (
              <Interaction story={story} />
            )}
          </>
        )}
      </div>
      <div className="sr-foot">
        <button className="sr-toc" onClick={() => api.goTo(1)} disabled={api.busy}>← Về mục lục</button>
        <Folio n={page} side="r" />
      </div>
    </div>
  );
}
