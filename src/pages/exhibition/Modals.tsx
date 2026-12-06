import { useState } from 'react';
import { Modal } from '../../components/Modal';
import { Img } from '../../components/Img';
import { ArrowLeft, Arrow } from '../../components/Icons';
import { ARTWORKS, EXHIBITION_INFO, type Artwork, type ProcessStep } from '../../data/exhibition';
import { DOCUMENTARY } from '../../data/stories';
import { BRAND } from '../../data/site';
import { ProcessInteraction, StateStepper } from './ProcessWidgets';
import { sfx } from '../../lib/sound';

const MISSING = 'Nội dung đang được cập nhật từ tài liệu cuộc thi.';

export function ArtworkModal({ art, onClose, onNav }: { art: Artwork | null; onClose: () => void; onNav: (id: string) => void }) {
  const [view, setView] = useState<'closeup' | 'poster' | 'story'>('closeup');
  if (!art) return null;
  const idx = ARTWORKS.findIndex((a) => a.id === art.id);
  const go = (d: number) => { const n = ARTWORKS[(idx + d + ARTWORKS.length) % ARTWORKS.length]; setView('closeup'); sfx.flip(); onNav(n.id); };
  const src = view === 'closeup' ? art.closeup : view === 'poster' ? art.poster : art.storyPoster!;
  return (
    <Modal open onClose={onClose} label={`Tác phẩm ${art.rankLabel} – ${art.author}`} wide className="ex-modal">
      <div className="art-modal">
        <div className="art-media">
          <div className={`art-img view-${view}`}>
            <Img key={src} src={src} alt={view === 'closeup' ? `Cận cảnh đôi guốc custom của ${art.author}` : `Poster tác phẩm ${art.rankLabel} – ${art.author}`} />
          </div>
          <div className="art-views" role="group" aria-label="Chọn hình ảnh">
            <button className={view === 'closeup' ? 'on' : ''} onClick={() => setView('closeup')}>Cận cảnh</button>
            <button className={view === 'poster' ? 'on' : ''} onClick={() => setView('poster')}>Poster vinh danh</button>
            {art.storyPoster && <button className={view === 'story' ? 'on' : ''} onClick={() => setView('story')}>Poster câu chuyện</button>}
          </div>
        </div>
        <div className="art-info">
          <span className={`art-rank rank-${Math.min(art.rank, 4)}`}>{art.rankLabel}</span>
          <h3 className="h-m">{art.title ?? `Tác phẩm Top ${art.rank}`}</h3>
          {!art.title && <p className="muted art-missing-title">Tên tác phẩm sẽ được bổ sung.</p>}
          <p className="art-author">Tác giả: <strong>{art.author}</strong></p>
          <dl className="art-dl">
            <dt>Nguồn cảm hứng</dt><dd className={art.inspiration ? '' : 'is-missing'}>{art.inspiration ?? MISSING}</dd>
            <dt>Ý nghĩa thiết kế</dt><dd className={art.meaning ? '' : 'is-missing'}>{art.meaning ?? MISSING}</dd>
            <dt>Câu chuyện sáng tạo</dt>
            <dd className={art.story ? 'art-story' : 'is-missing'}>{art.story ? <blockquote>“{art.story}”<cite>– {art.author}</cite></blockquote> : 'Câu chuyện tác phẩm sẽ được bổ sung.'}</dd>
          </dl>
          <p className="art-source">Cuộc thi Custom Guốc Mộc “Nét Mộc Chất Riêng” · Top 10 chung cuộc.</p>
          <div className="art-nav">
            <button className="btn btn-sm btn-ghost" onClick={() => go(-1)}><ArrowLeft width={18} height={18} /> Tác phẩm trước</button>
            <span>{idx + 1}/{ARTWORKS.length}</span>
            <button className="btn btn-sm btn-ghost" onClick={() => go(1)}>Tác phẩm sau <Arrow width={18} height={18} /></button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export function ProcessModal({ step, onClose }: { step: ProcessStep | null; onClose: () => void }) {
  if (!step) return null;
  return (
    <Modal open onClose={onClose} label={`Công đoạn ${step.step}: ${step.name}`} wide className="ex-modal">
      <div className="proc-modal">
        <div className="proc-head">
          <span className="proc-num">0{step.step}</span>
          <div>
            <span className="eyebrow">Công đoạn {step.step}/6 · {step.wall === 'goc-05' ? 'Góc 05 – Hoàn Thiện Nét Mộc' : 'Góc 06 – Khởi Nguồn Từ Mộc'}</span>
            <h3 className="h-m">{step.name}</h3>
          </div>
        </div>
        <div className="proc-grid">
          <div className="proc-main">
            {step.interaction ? <ProcessInteraction step={step} /> : <StateStepper step={step} />}
          </div>
          <div className="proc-side">
            <p>{step.desc}</p>
            <h4>Nguyên liệu & dụng cụ</h4>
            <div className="proc-chips">{step.materials.map((m) => <span key={m} className="chip chip-teal">{m}</span>)}</div>
            {step.interaction && (<><h4>Các trạng thái biến đổi</h4><StateStepper step={step} /></>)}
            {step.image && <figure className="proc-photo"><Img src={step.image.src} alt={step.image.alt} /><figcaption>{step.image.alt}</figcaption></figure>}
          </div>
        </div>
      </div>
    </Modal>
  );
}

export function InfoModal({ kind, onClose }: { kind: 'video' | 'mission' | 'door' | null; onClose: () => void }) {
  if (!kind) return null;
  if (kind === 'video') {
    return (
      <Modal open onClose={onClose} label={DOCUMENTARY.title} wide className="ex-modal">
        <div className="info-modal">
          <span className="eyebrow">Góc 04 · Màn hình phóng sự</span>
          <h3 className="h-m">{DOCUMENTARY.title}</h3>
          <div className="video-shell video-embed">
            <iframe
              src={`https://www.youtube.com/embed/${DOCUMENTARY.youtubeId}?rel=0`}
              title={DOCUMENTARY.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <p className="muted">Phóng sự theo chân những người thợ guốc mộc Bình Dương qua từng công đoạn chế tác thủ công.</p>
        </div>
      </Modal>
    );
  }
  if (kind === 'door') {
    return (
      <Modal open onClose={onClose} label="Cửa ra vào triển lãm" className="ex-modal">
        <div className="info-modal">
          <span className="eyebrow">Góc 04 · Cửa ra vào</span>
          <h3 className="h-m">Chào mừng đến “Mộc Giao Thời”</h3>
          <p>{EXHIBITION_INFO.intro}</p>
          <ul className="info-list">
            <li><b>Thời gian</b>{EXHIBITION_INFO.time}</li>
            <li><b>Địa điểm</b>{EXHIBITION_INFO.place}</li>
            <li><b>Vé vào cổng</b>{EXHIBITION_INFO.ticket}</li>
          </ul>
        </div>
      </Modal>
    );
  }
  return (
    <Modal open onClose={onClose} label="Sứ mệnh Mộc Giai Kỳ" wide className="ex-modal">
      <div className="info-modal info-mission">
        <div className="mission-imgs">
          <Img src="/assets/exhibition/poster-trien-lam.webp" alt="Poster ra mắt triển lãm Mộc Giao Thời" />
          <Img src="/assets/exhibition/hanh-trinh-sang-tao.webp" alt="Poster hành trình sáng tạo của cuộc thi Custom Guốc Mộc" />
        </div>
        <div>
          <span className="eyebrow">Góc 04 · Tiếp Nối Dấu Mộc</span>
          <h3 className="h-m">Sứ mệnh Mộc Giai Kỳ</h3>
          <p>{BRAND.intro}</p>
          <p><strong>{BRAND.bigIdea}</strong></p>
          <p className="muted">Giám khảo đồng hành cuộc thi: {EXHIBITION_INFO.judges}.</p>
          <Img src="/assets/exhibition/top10-announcement.webp" alt="Poster công bố kết quả Top 10 chung cuộc cuộc thi Nét Mộc Chất Riêng" className="mission-top10" />
        </div>
      </div>
    </Modal>
  );
}
