import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useGuide } from '../state/guide';
import { useApp, useFx } from '../state/store';
import { GREETINGS, LINES, STAMPS, ROUTES } from '../data/site';
import { Mascot, MASCOT_NAME } from './Mascot';
import { Close, Lotus } from './Icons';
import { StampArt } from './StampArt';
import { sfx } from '../lib/sound';
import './guide.css';

/** Trang có canvas/không gian lớn: mascot thu gọn để không che nội dung */
const COMPACT_ROUTES = [ROUTES.studio, ROUTES.exhibition, ROUTES.stories];

/**
 * Lớp mascot hướng dẫn: nhảy ra từ cạnh màn hình, bong bóng thoại mây khảm trai, CTA xác nhận / bỏ qua.
 * Có nút mở lại mascot và bảng cài đặt (tắt lời thoại, giảm chuyển động, đổi hướng dẫn viên).
 */
export function MascotGuide() {
  const loc = useLocation();
  const navigate = useNavigate();
  const { msg, stamp, show, hide, greeted, markGreeted } = useGuide();
  const guideOn = useApp((s) => s.guideOn);
  const setGuide = useApp((s) => s.setGuide);
  const reduce = useApp((s) => s.reduceMotion);
  const setReduce = useApp((s) => s.setReduceMotion);
  const mascot = useApp((s) => s.mascot);
  const chooseMascot = useApp((s) => s.chooseMascot);
  const [panel, setPanel] = useState(false);
  const timer = useRef<number>();
  const compact = COMPACT_ROUTES.some((r) => loc.pathname.startsWith(r));

  // Lời chào theo ngữ cảnh khi vào trang (mỗi khu vực một lần mỗi phiên, không chặn thao tác)
  useEffect(() => {
    const path = loc.pathname;
    const g = GREETINGS[path];
    if (!guideOn || !g || greeted[path]) return;
    const t = window.setTimeout(() => {
      markGreeted(path);
      show({ mascot: g.mascot, text: g.text, autoHide: 6500 });
    }, path === '/' ? 1600 : 700);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loc.pathname, guideOn]);

  useEffect(() => {
    clearTimeout(timer.current);
    if (msg?.autoHide) timer.current = window.setTimeout(() => hide(), msg.autoHide);
    return () => clearTimeout(timer.current);
  }, [msg, stamp, hide]);

  useEffect(() => { if (!guideOn) hide(); }, [guideOn, hide]);

  const reopen = () => {
    sfx.pop();
    const g = GREETINGS[loc.pathname];
    const who = mascot ?? 'both';
    show({ mascot: g?.mascot ?? who, text: g?.text ?? 'Lộc & Cộc luôn ở đây nè! Cần đi đâu cứ hỏi tụi mình nha.', autoHide: 7000 });
  };

  const who = msg?.mascot ?? mascot ?? 'both';
  return (
    <div className={`guide ${compact ? 'is-compact' : ''}`} aria-live="polite">
      {msg && (
        <div className="guide-pop" key={stamp} role="status">
          <div className={`guide-figure who-${msg.mascot}`}><Mascot who={msg.mascot} height={msg.mascot === 'both' ? 150 : 140} /></div>
          <div className="cloud-bubble guide-bubble">
            <button className="guide-x" onClick={hide} aria-label="Đóng lời thoại"><Close width={16} height={16} /></button>
            <span className="guide-name">{MASCOT_NAME[msg.mascot]}</span>
            <p>{msg.text}</p>
            {(msg.confirm || msg.skip) && (
              <div className="guide-actions">
                {msg.confirm && <button className="btn btn-sm" onClick={() => { msg.confirm?.action ? msg.confirm.action() : (hide(), msg.confirm?.to && navigate(msg.confirm.to)); }}>{msg.confirm.label}</button>}
                {msg.skip && <button className="btn btn-sm btn-ghost" onClick={() => { hide(); if (msg.skip?.to) { markGreeted(msg.skip.to); navigate(msg.skip.to); window.scrollTo(0, 0); } }}>{msg.skip.label}</button>}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="guide-dock">
        <button className="guide-avatar" onClick={reopen} aria-label="Mở lại lời thoại mascot" title="Gọi Lộc & Cộc">
          <img src={`/assets/mascot/${who === 'both' ? (mascot ?? 'loc') : who}.webp`} alt="" />
        </button>
        <button className="guide-settings" onClick={() => setPanel((v) => !v)} aria-expanded={panel} aria-label="Cài đặt hướng dẫn">⋯</button>
        {panel && (
          <div className="guide-panel pearl-frame" role="dialog" aria-label="Cài đặt hướng dẫn viên">
            <strong>Hướng dẫn viên đồng hành</strong>
            <div className="guide-choose">
              {(['loc', 'coc'] as const).map((m) => (
                <button key={m} className={`chip ${mascot === m ? 'chip-navy' : ''}`} onClick={() => { chooseMascot(m); sfx.pop(); }} aria-pressed={mascot === m}>{MASCOT_NAME[m]}</button>
              ))}
            </div>
            <label><input type="checkbox" checked={guideOn} onChange={(e) => setGuide(e.target.checked)} /> Lời thoại hướng dẫn</label>
            <label><input type="checkbox" checked={reduce} onChange={(e) => setReduce(e.target.checked)} /> Giảm chuyển động</label>
            <button className="btn btn-sm btn-ghost" onClick={() => { setPanel(false); navigate(ROUTES.mascots); }}>Gặp Lộc & Cộc</button>
          </div>
        )}
      </div>
    </div>
  );
}

/** Dải lụa turquoise lướt qua màn hình khi chuyển trang */
export function SilkTransition() {
  const silk = useGuide((s) => s.silk);
  if (!silk) return null;
  return (
    <div className="silk-wipe" aria-hidden>
      <svg viewBox="0 0 1600 900" preserveAspectRatio="none">
        <defs>
          <linearGradient id="silkg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#14605F" />
            <stop offset=".35" stopColor="#3FD1CD" />
            <stop offset=".55" stopColor="#B7FDD5" />
            <stop offset=".75" stopColor="#3FD1CD" />
            <stop offset="1" stopColor="#0B2140" />
          </linearGradient>
          <linearGradient id="silkh" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".5" stopColor="#fff" stopOpacity=".55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 0 H1250 C1420 160 1180 330 1330 470 C1480 610 1250 760 1380 900 H0 Z" fill="url(#silkg)" />
        <path d="M1180 0 C1330 170 1110 330 1250 470 C1390 610 1180 760 1300 900" fill="none" stroke="url(#silkh)" strokeWidth="26" />
        <path d="M1020 0 C1160 170 960 330 1090 470 C1220 610 1010 760 1120 900" fill="none" stroke="#fff" strokeOpacity=".18" strokeWidth="10" />
      </svg>
      <img src="/assets/brand/logo.webp" alt="" className="silk-logo" />
    </div>
  );
}

/** Hiệu ứng đóng dấu / mở khoá (hoa sen) + mascot chúc mừng */
export function FxLayer() {
  const queue = useFx((s) => s.queue);
  const shift = useFx((s) => s.shift);
  const navigate = useNavigate();
  const cur = queue[0];
  useEffect(() => {
    if (!cur) return;
    if (cur.type === 'stamp') { sfx.stamp(); setTimeout(() => sfx.success(), 380); } else sfx.success();
    const t = setTimeout(shift, cur.type === 'stamp' ? 5200 : 3400);
    return () => clearTimeout(t);
  }, [cur, shift]);
  if (!cur) return null;
  if (cur.type === 'stamp') {
    const s = STAMPS[cur.stamp];
    return (
      <div className="fx-stamp" role="alert" key={cur.id}>
        <div className="fx-lotus">{Array.from({ length: 10 }).map((_, i) => <Lotus key={i} style={{ ['--i' as string]: i }} />)}</div>
        <div className="fx-card pearl-frame">
          <button className="guide-x" onClick={shift} aria-label="Đóng"><Close width={16} height={16} /></button>
          <div className="fx-stamp-art"><StampArt id={cur.stamp} unlocked size={150} /></div>
          <div>
            <span className="eyebrow">Hộ Chiếu Dấu Mộc</span>
            <h3 className="h-m">{s.title}</h3>
            <p className="fx-line"><Mascot who="both" height={56} /> <span>“{LINES.unlocked.text}”</span></p>
            <button className="btn btn-sm btn-teal" onClick={() => { shift(); navigate(ROUTES.passport); }}>Xem hộ chiếu</button>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="fx-toast pearl-frame" role="status" key={cur.id}>
      <Lotus width={34} height={34} style={{ color: 'var(--pink)' }} />
      <div>
        <strong>{cur.type === 'year' ? `Dấu kỷ niệm ${cur.year}` : `Huy hiệu “${cur.name}”`}</strong>
        <span>{cur.type === 'year' ? 'Thu thập đủ 3 dấu năm để mở khoá dấu “Khám phá ba năm”.' : 'Đã thêm vào Hộ Chiếu Dấu Mộc của bạn.'}</span>
      </div>
    </div>
  );
}
