import { useState } from 'react';
import { NoFlip } from './NoFlip';
import { ANATOMY, AODAI, DOCUMENTARY, ORIGIN, STYLES, VILLAGE, WOODS } from '../../data/stories';
import { sfx } from '../../lib/sound';
import { Play } from '../../components/Icons';

/* ---------- #1 Cấu tạo đôi guốc ---------- */
export function Anatomy() {
  const [sel, setSel] = useState<string | null>(null);
  const cur = ANATOMY.find((a) => a.id === sel);
  const pick = (id: string) => { setSel(id); if (id === 'tieng') sfx.clack(2); else sfx.pop(); };
  return (
    <NoFlip className="ix ix-anatomy">
      <div className="anat-stage">
        <svg viewBox="0 0 320 150" aria-hidden className="anat-svg">
          <defs>
            <linearGradient id="anat-wood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#F3DDC8" /><stop offset="1" stopColor="#DDB596" /></linearGradient>
            <linearGradient id="anat-strap" x1="0" x2="1"><stop offset="0" stopColor="#3FD1CD" /><stop offset=".5" stopColor="#B7FDD5" /><stop offset="1" stopColor="#24A9A5" /></linearGradient>
          </defs>
          <path d="M28 104 C28 92 40 88 58 88 H214 C236 88 246 78 262 78 C282 78 292 90 292 104 V110 H28 Z" fill="url(#anat-wood)" stroke="#B78A7A" strokeWidth="1.5" />
          <path d="M40 110 V124 H82 L90 110 M226 110 L232 124 H284 V110" fill="url(#anat-wood)" stroke="#B78A7A" strokeWidth="1.5" />
          <path d="M70 88 C80 40 170 34 196 88" fill="url(#anat-strap)" stroke="#14605F" strokeWidth="1.5" />
          {[92, 118, 144, 170].map((x) => <circle key={x} cx={x} cy={66 - Math.sin((x - 70) / 40) * 6} r="3.2" fill="#ED2E8F" />)}
        </svg>
        <button className={`anat-dot d-de ${sel === 'de' ? 'on' : ''}`} onClick={() => pick('de')} aria-label="Đế gỗ">1</button>
        <button className={`anat-dot d-quai ${sel === 'quai' ? 'on' : ''}`} onClick={() => pick('quai')} aria-label="Quai guốc">2</button>
        <button className={`anat-dot d-tieng ${sel === 'tieng' ? 'on' : ''}`} onClick={() => pick('tieng')} aria-label="Tiếng lộc cộc">3</button>
      </div>
      <p className="ix-info" aria-live="polite">{cur ? <><strong>{cur.label}:</strong> {cur.text}</> : 'Chạm vào số 1–3 trên đôi guốc.'}</p>
    </NoFlip>
  );
}

/* ---------- Dòng mốc thời gian dùng chung (#2, #3) ---------- */
function Steps({ items, label }: { items: { k: string; text: string }[]; label: string }) {
  const [i, setI] = useState(0);
  return (
    <NoFlip className="ix ix-steps">
      <div className="steps-row" role="tablist" aria-label={label}>
        {items.map((it, idx) => (
          <button key={it.k} role="tab" aria-selected={i === idx} className={`step-dot ${i === idx ? 'on' : ''} ${idx < i ? 'past' : ''}`} onClick={() => { setI(idx); sfx.pop(); }}>
            <span>{it.k}</span>
          </button>
        ))}
      </div>
      <p className="ix-info" aria-live="polite"><strong>{items[i].k}:</strong> {items[i].text}</p>
    </NoFlip>
  );
}
export const Origin = () => <Steps items={ORIGIN} label="Hành trình hơn trăm năm của đôi guốc" />;
export const Village = () => (
  <>
    <Steps items={VILLAGE} label="Các mốc của làng nghề guốc Bình Dương" />
    <p className="ix-source">Mốc thời gian theo tư liệu nghiên cứu của dự án.</p>
  </>
);

/* ---------- #4 Thẻ ký ức ---------- */
export function AoDai() {
  const [open, setOpen] = useState<Record<number, boolean>>({});
  return (
    <NoFlip className="ix ix-cards">
      {AODAI.map((c, i) => (
        <button key={c.k} className={`mem-card ${open[i] ? 'open' : ''}`} onClick={() => { setOpen((o) => ({ ...o, [i]: !o[i] })); sfx.clack(1); }} aria-pressed={!!open[i]}>
          <span className="mem-front">{c.k}</span>
          <span className="mem-back">{c.text}</span>
        </button>
      ))}
    </NoFlip>
  );
}

/* ---------- #5 Mẫu gỗ ---------- */
export function Woods() {
  const [sel, setSel] = useState<string | null>(null);
  const cur = WOODS.find((w) => w.id === sel);
  return (
    <NoFlip className="ix ix-woods">
      <div className="wood-row">
        {WOODS.map((w) => (
          <button key={w.id} className={`wood-chip ${sel === w.id ? 'on' : ''}`} onClick={() => { setSel(w.id); sfx.clack(1); }} aria-pressed={sel === w.id}>
            <span className="wood-disc" style={{ ['--w1' as string]: w.tone[0], ['--w2' as string]: w.tone[1] }} />
            <span className="wood-name">{w.name}</span>
            {w.best && <span className="wood-best">Chọn nhiều nhất</span>}
          </button>
        ))}
      </div>
      <p className="ix-info" aria-live="polite">{cur ? <><strong>{cur.name}:</strong> {cur.text}</> : 'Nhấn từng mẫu gỗ để xem thông tin.'}</p>
    </NoFlip>
  );
}

/* ---------- #6 Kiểu dáng ---------- */
function StyleArt({ id }: { id: string }) {
  const wood = '#EBCFB4', line = '#B78A7A';
  const strap = id === 'nam' ? '#0B2140' : id === 'kinh' ? '#ED2E8F' : id === 'sg' ? '#3FD1CD' : '#E95DA2';
  const sole =
    id === 'nu' ? 'M30 8 C44 8 50 20 46 40 C43 52 43 60 47 74 C51 92 42 104 30 104 C18 104 9 92 13 74 C17 60 17 52 14 40 C10 20 16 8 30 8 Z'
    : id === 'nam' ? 'M14 10 H46 Q50 10 50 16 V98 Q50 104 44 104 H16 Q10 104 10 98 V16 Q10 10 14 10 Z'
    : id === 'kinh' ? 'M30 6 C46 6 52 22 49 44 C47 60 50 80 46 94 C42 104 18 104 14 94 C10 80 13 60 11 44 C8 22 14 6 30 6 Z'
    : 'M30 8 C45 8 50 22 48 44 C47 62 50 82 46 96 C42 106 18 106 14 96 C10 82 13 62 12 44 C10 22 15 8 30 8 Z';
  return (
    <svg viewBox="0 0 60 112" aria-hidden className="style-art">
      <path d={sole} fill={wood} stroke={line} strokeWidth="1.6" />
      {id === 'nam' ? <rect x="8" y="24" width="44" height="16" rx="4" fill={strap} /> : <path d="M9 26 Q30 16 51 26 L50 42 Q30 34 10 42 Z" fill={strap} />}
      {id === 'sg' && [12, 17, 22, 27].map((y) => (<g key={y}><circle cx="11" cy={y + 4} r="1.6" fill="#0B2140" /><circle cx="49" cy={y + 4} r="1.6" fill="#0B2140" /></g>))}
      {id === 'kinh' && <path d="M22 70 q8 -10 16 0 q-8 10 -16 0z" fill="#ED2E8F" fillOpacity=".5" />}
    </svg>
  );
}
export function Styles() {
  const [sel, setSel] = useState<string | null>(null);
  const cur = STYLES.find((s) => s.id === sel);
  return (
    <NoFlip className="ix ix-styles">
      <div className="style-row">
        {STYLES.map((s) => (
          <button key={s.id} className={`style-card ${sel === s.id ? 'on' : ''}`} onClick={() => { setSel(s.id); sfx.clack(1); }} aria-pressed={sel === s.id}>
            <StyleArt id={s.id} />
            <span>{s.name}</span>
          </button>
        ))}
      </div>
      <p className="ix-info" aria-live="polite">{cur ? <><strong>{cur.name}:</strong> {cur.text}</> : 'Chạm từng mẫu guốc để mở chi tiết.'}</p>
      <p className="ix-source">Hình vẽ minh hoạ mang tính biểu trưng.</p>
    </NoFlip>
  );
}

/* ---------- #7 Âm thanh ---------- */
export function Sound() {
  const [n, setN] = useState(0);
  const tap = () => { sfx.clack(2); setN((v) => v + 1); };
  return (
    <NoFlip className="ix ix-sound">
      <button className="sound-clog" onClick={tap} aria-label="Nhấn để nghe tiếng lộc cộc">
        <img key={n} src="/assets/kv/shoe-right.webp" alt="" className={n ? 'tap' : ''} draggable={false} />
        {n > 0 && <span key={`t${n}`} className="sound-word">lộc… cộc!</span>}
        <span className="sound-ring" key={`r${n}`} />
      </button>
      <p className="ix-info" aria-live="polite">{n ? `Bạn đã bước ${n} nhịp lộc cộc.` : 'Nhấn vào đôi guốc để nghe tiếng lộc cộc.'}</p>
      <p className="ix-source">Âm thanh mô phỏng tạm thời — sẽ thay bằng tiếng guốc thu âm thật.</p>
    </NoFlip>
  );
}

/* ---------- #8 Xưa và nay ---------- */
export function Compare() {
  const [v, setV] = useState(50);
  return (
    <NoFlip className="ix ix-compare">
      <div className="cmp" style={{ ['--p' as string]: `${v}%` }}>
        <img src="/assets/shop/coquette/kit-1.webp" alt="Guốc nay: đế mộc truyền thống khoác quai custom phong cách Coquette" className="cmp-img" draggable={false} />
        <div className="cmp-before">
          <img src="/assets/craft/wood-blanks.webp" alt="Guốc xưa: những đế gỗ mộc của xóm guốc" className="cmp-img" draggable={false} />
        </div>
        <span className="cmp-tag t-l">Xưa</span>
        <span className="cmp-tag t-r">Nay</span>
        <span className="cmp-handle" aria-hidden><i /></span>
        <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label="Kéo để so sánh guốc xưa và guốc nay" />
      </div>
    </NoFlip>
  );
}

/* ---------- #9 Phóng sự ---------- */
export function Video() {
  const [tried, setTried] = useState(false);
  if (DOCUMENTARY.videoSrc) {
    return (
      <NoFlip className="ix ix-video">
        <video src={DOCUMENTARY.videoSrc} poster={DOCUMENTARY.poster} controls playsInline preload="none" className="doc-video" aria-label={`Phóng sự ${DOCUMENTARY.title}`} />
      </NoFlip>
    );
  }
  return (
    <NoFlip className="ix ix-video">
      <div className="doc-frame">
        <img src={DOCUMENTARY.poster} alt="Ảnh minh hoạ người thợ làm guốc bên những đế guốc gỗ" draggable={false} />
        <div className="doc-shade" />
        <span className="doc-title">Phóng sự · {DOCUMENTARY.title}</span>
        <button className="doc-play" onClick={() => { setTried(true); sfx.pop(); }} aria-label="Phát phóng sự"><Play width={26} height={26} /></button>
        {tried && <div className="doc-msg" role="status"><strong>Video sẽ được bổ sung</strong><span>Phóng sự đang được hoàn thiện. Cộc sẽ cập nhật ngay khi có video!</span></div>}
        <div className="doc-bar" aria-hidden><span className="doc-prog" /><span>00:00</span></div>
      </div>
    </NoFlip>
  );
}
