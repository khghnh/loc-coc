import { useRef, useState } from 'react';
import { usePageMeta } from '../../lib/seo';
import { useApp } from '../../state/store';
import { Mascot } from '../../components/Mascot';
import { Img } from '../../components/Img';
import { Close } from '../../components/Icons';
import { ARTWORKS, EXHIBITION_INFO, PROCESS, WALLS, artworkById, processById, type Hotspot } from '../../data/exhibition';
import { HexViewer, type ViewerHandle } from './HexViewer';
import { ArtworkModal, InfoModal, ProcessModal } from './Modals';
import { sfx } from '../../lib/sound';
import './exhibition.css';

export default function Exhibition() {
  usePageMeta('Mộc Giao Thời – Triển lãm ảo', 'Triển lãm ảo Mộc Giao Thời: sáu mặt tường lục giác trưng bày Top 10 guốc custom cuộc thi “Nét Mộc Chất Riêng” và sáu công đoạn làm guốc mộc Bình Dương.');
  const api = useRef<ViewerHandle | null>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const [art, setArt] = useState<string | null>(null);
  const [proc, setProc] = useState<string | null>(null);
  const [info, setInfo] = useState<'video' | 'mission' | 'door' | null>(null);
  const [tour, setTour] = useState(false);
  const [tipOpen, setTipOpen] = useState(true);
  const visited = useApp((s) => s.wallsVisited);
  const stamp = useApp((s) => s.stamps['trien-lam']);

  const onHotspot = (h: Hotspot) => {
    if (h.kind === 'artwork') setArt(h.ref);
    else if (h.kind === 'process') setProc(h.ref);
    else if (h.kind === 'video') setInfo('video');
    else if (h.kind === 'door') setInfo('door');
    else setInfo('mission');
  };
  const startTour = () => {
    sfx.clack(2); setTour(true); setTipOpen(false);
    viewerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    api.current?.goTo(0);
  };
  const begin = () => startTour();
  const wallOfArt = (id: string) => WALLS.findIndex((w) => w.hotspots.some((h) => h.ref === id));
  const openFromList = (kind: 'art' | 'proc', id: string) => {
    const wi = wallOfArt(id);
    if (wi >= 0) api.current?.goTo(wi);
    if (kind === 'art') setArt(id); else setProc(id);
  };

  return (
    <div className="exhibition">
      <section className="page-hero ex-hero">
        <div className="container">
          <span className="eyebrow">Triển lãm ảo · Kế hoạch mô phỏng 2028</span>
          <h1 className="h-xl">Mộc Giao Thời</h1>
          <p className="lead">{EXHIBITION_INFO.intro}</p>
          <ul className="ex-facts">
            <li><b>Thời gian</b>{EXHIBITION_INFO.time}</li>
            <li><b>Địa điểm</b>{EXHIBITION_INFO.place}</li>
            <li><b>Vé vào cổng</b>{EXHIBITION_INFO.ticket}</li>
          </ul>
          <p className="sim-note">Triển lãm thuộc kế hoạch truyền thông mô phỏng 2027–2029 của đồ án, không phải sự kiện thương mại đã diễn ra.</p>
        </div>
        <Mascot who="loc" className="page-hero-mascot" height={260} />
      </section>

      <section className="ex-room" ref={viewerRef}>
        <div className="container-wide">
          {tipOpen && (
            <div className="ex-tip pearl-frame">
              <Mascot who="loc" height={84} />
              <div>
                <strong>“Đi theo Lộc để khám phá từng dấu ấn Mộc nhé!”</strong>
                <ul>
                  <li><b>Kéo chuột / vuốt ngang</b> để xoay sang mặt tường kế bên (01 → 06 theo chiều kim đồng hồ).</li>
                  <li><b>Chạm điểm sáng</b> trên tác phẩm hoặc trạm chế tác để xem chi tiết.</li>
                  <li><b>Mini-map lục giác</b> giúp nhảy nhanh tới từng góc; nút Trần / Sàn để nhìn lên, nhìn xuống.</li>
                </ul>
              </div>
              <div className="ex-tip-actions">
                <button className="btn btn-sm" onClick={begin}>Đi theo Lộc</button>
                <button className="icon-btn" onClick={() => setTipOpen(false)} aria-label="Ẩn hướng dẫn"><Close /></button>
              </div>
            </div>
          )}
          <HexViewer
            apiRef={api}
            onHotspot={onHotspot}
            tour={tour}
            onTourStart={begin}
            onTourEnd={() => { setTour(false); sfx.pop(); }}
          />
          <p className={`ex-stamp-note ${stamp ? 'is-done' : ''}`}>
            {stamp
              ? 'Bạn đã khám phá đủ sáu góc và nhận dấu “Tham quan triển lãm” trong Hộ Chiếu Dấu Mộc!'
              : `Khám phá đủ sáu góc tường để nhận dấu “Tham quan triển lãm” – bạn đã xem ${WALLS.filter((w) => visited.includes(w.id)).length}/6 góc.`}
          </p>
        </div>
      </section>

      <section className="section ex-lists">
        <div className="container">
          <span className="eyebrow">Top 10 chung cuộc · “Nét Mộc Chất Riêng”</span>
          <h2 className="h-l">Mười đôi guốc, mười cá tính</h2>
          <p className="lead">Danh sách tác phẩm theo poster công bố kết quả. Chọn một tác phẩm để xem cận cảnh và câu chuyện sáng tạo.</p>
          <div className="ex-art-grid">
            {ARTWORKS.map((a) => (
              <button key={a.id} className="ex-art-card" onClick={() => openFromList('art', a.id)}>
                <Img src={a.closeup} alt={`Cận cảnh tác phẩm ${a.rankLabel} của ${a.author}`} />
                <span className={`art-rank rank-${Math.min(a.rank, 4)}`}>{a.rankLabel}</span>
                <strong>{a.author}</strong>
                <small>{a.title ?? `Góc ${WALLS[wallOfArt(a.id)]?.code ?? ''}`}</small>
              </button>
            ))}
          </div>

          <div className="ex-proc">
            <span className="eyebrow">Góc 05 & 06</span>
            <h2 className="h-l">Sáu công đoạn làm nên đôi guốc</h2>
            <ol className="ex-proc-list">
              {PROCESS.map((p) => (
                <li key={p.id}>
                  <button onClick={() => openFromList('proc', p.id)}>
                    <span>0{p.step}</span><strong>{p.name}</strong>
                    <small>{p.interaction === 'nail' ? 'Mô phỏng đóng đinh' : p.interaction ? 'Xem trước / sau' : 'Các trạng thái biến đổi'}</small>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <ArtworkModal key={art ?? 'none'} art={art ? artworkById(art) ?? null : null} onClose={() => setArt(null)} onNav={(id) => setArt(id)} />
      <ProcessModal step={proc ? processById(proc) ?? null : null} onClose={() => setProc(null)} />
      <InfoModal kind={info} onClose={() => setInfo(null)} />
    </div>
  );
}
