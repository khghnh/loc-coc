import { useState, type FormEvent } from 'react';
import { useApp, STAMP_IDS, stampCount, WALL_IDS, YEARS, type StampId } from '../state/store';
import { STAMPS, ROUTES } from '../data/site';
import { usePageMeta } from '../lib/seo';
import { useSilkNavigate, useGuide } from '../state/guide';
import { StampArt } from '../components/StampArt';
import { Mascot } from '../components/Mascot';
import { Modal } from '../components/Modal';
import { Check, Download, Lotus, Reset, Sparkle } from '../components/Icons';
import { sfx } from '../lib/sound';
import './passport.css';

const loadImg = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });

async function drawCertificate(name: string, stamps: Partial<Record<StampId, number>>) {
  const W = 1754, H = 1240;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d')!;
  try { await Promise.all([document.fonts.load('80px Daybreaker'), document.fonts.load('600 30px "SVN-Gilroy"'), document.fonts.load('800 30px "SVN-Gilroy"')]); } catch { /* dùng font dự phòng */ }
  const bg = x.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#FDEEF6'); bg.addColorStop(.45, '#F5F5F5'); bg.addColorStop(1, '#E6FAF9');
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  try { const m = await loadImg('/assets/kv/bg-silk.webp'); x.globalAlpha = .18; x.drawImage(m, 0, H - 520, W, 520); x.globalAlpha = 1; } catch { /* bỏ qua */ }
  x.strokeStyle = '#ED2E8F'; x.lineWidth = 6; x.strokeRect(50, 50, W - 100, H - 100);
  x.strokeStyle = '#3FD1CD'; x.lineWidth = 2; x.strokeRect(70, 70, W - 140, H - 140);
  x.strokeStyle = '#3FD1CD'; x.lineWidth = 26; x.lineCap = 'round'; x.globalAlpha = .55;
  x.beginPath(); x.moveTo(80, 980); x.bezierCurveTo(500, 860, 900, 1100, 1680, 900); x.stroke(); x.globalAlpha = 1;
  try { const logo = await loadImg('/assets/brand/logo.png'); const lw = 300; x.drawImage(logo, W / 2 - lw / 2, 110, lw, lw * logo.height / logo.width); } catch { /* bỏ qua */ }
  x.textAlign = 'center'; x.fillStyle = '#0B2140';
  x.font = '800 30px "SVN-Gilroy", sans-serif'; x.fillText('HỘ CHIẾU DẤU MỘC · CHỨNG NHẬN', W / 2, 320);
  x.fillStyle = '#ED2E8F'; x.font = '104px Daybreaker, serif'; x.fillText('NGƯỜI TIẾP NỐI DẤU MỘC', W / 2, 440);
  x.fillStyle = '#3A4E6E'; x.font = '600 32px "SVN-Gilroy", sans-serif'; x.fillText('Trân trọng ghi nhận', W / 2, 515);
  x.fillStyle = '#0B2140'; x.font = '76px Daybreaker, serif'; x.fillText(name.trim() || 'Bạn đồng hành của Mộc', W / 2, 600);
  x.fillStyle = '#3A4E6E'; x.font = '600 28px "SVN-Gilroy", sans-serif';
  x.fillText('đã hoàn thành sáu dấu ấn trên hành trình khám phá guốc mộc Bình Dương cùng Lộc & Cộc —', W / 2, 660);
  x.fillText('để mỗi tiếng “lộc cộc” tiếp tục vang lên trong nhịp sống hôm nay.', W / 2, 700);
  STAMP_IDS.forEach((id, i) => {
    const cx = 290 + i * 235, cy = 840, on = !!stamps[id];
    const col = on ? (['lang-nghe', 'custom', 'mua-diy'].includes(id) ? '#ED2E8F' : '#14A6A2') : '#B9C2CF';
    x.save(); x.translate(cx, cy); x.rotate(-0.12);
    x.strokeStyle = col; x.lineWidth = 5; x.beginPath(); x.arc(0, 0, 88, 0, Math.PI * 2); x.stroke();
    x.lineWidth = 2; x.setLineDash([4, 7]); x.beginPath(); x.arc(0, 0, 76, 0, Math.PI * 2); x.stroke(); x.setLineDash([]);
    x.fillStyle = col; x.font = '800 20px "SVN-Gilroy", sans-serif';
    const words = STAMPS[id].title.toUpperCase().split(' ');
    const mid = Math.ceil(words.length / 2);
    x.fillText(words.slice(0, mid).join(' '), 0, -6); x.fillText(words.slice(mid).join(' '), 0, 20);
    x.font = '800 14px "SVN-Gilroy", sans-serif'; x.fillText('MỘC GIAI KỲ', 0, 50);
    x.restore();
  });
  const d = new Date();
  x.fillStyle = '#3A4E6E'; x.font = '600 24px "SVN-Gilroy", sans-serif';
  x.fillText(`Ngày ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()} · Guốc Mộc Giai Kỳ – Lộc Cộc Chất Riêng`, W / 2, 1040);
  x.font = '500 19px "SVN-Gilroy", sans-serif'; x.fillStyle = '#6A7B95';
  x.fillText('Mộc Giai Kỳ – Guốc Mộc Bình Dương · Dệt Gấm Trên Mộc – Lộc Cộc Chất Riêng', W / 2, 1110);
  try {
    const [l, k] = await Promise.all([loadImg('/assets/mascot/loc.webp'), loadImg('/assets/mascot/coc.webp')]);
    const h = 330; x.drawImage(l, 92, H - 92 - h, h * l.width / l.height, h); x.drawImage(k, W - 92 - h * k.width / k.height, H - 92 - h, h * k.width / k.height, h);
  } catch { /* bỏ qua */ }
  return c;
}

const CONFETTI_COLORS = ['#ED2E8F', '#3FD1CD', '#B7FDD5', '#E95DA2', '#0B2140'];

export default function Passport() {
  usePageMeta('Hộ Chiếu Dấu Mộc', 'Hộ Chiếu Dấu Mộc – Mỗi bước chân, một dấu ấn. Thu thập sáu dấu Mộc qua các trải nghiệm trên website để nhận chứng nhận Người tiếp nối dấu Mộc.');
  const stamps = useApp((s) => s.stamps);
  const yearStamps = useApp((s) => s.yearStamps);
  const walls = useApp((s) => s.wallsVisited);
  const badges = useApp((s) => s.badges);
  const reset = useApp((s) => s.resetJourney);
  const go = useSilkNavigate();
  const [confirm, setConfirm] = useState(false);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [certUrl, setCertUrl] = useState<string | null>(null);
  const [certOpen, setCertOpen] = useState(false);
  const [celebrateTick, setCelebrateTick] = useState(0);
  const n = stampCount(stamps);
  const done = n === 6;

  const generateAndShow = async (e?: FormEvent) => {
    e?.preventDefault();
    setBusy(true);
    try {
      const c = await drawCertificate(name, stamps);
      const url = c.toDataURL('image/png');
      setCertUrl(url);
      setCertOpen(true);
      setCelebrateTick((t) => t + 1);
      sfx.stamp();
      setTimeout(() => sfx.success(), 280);
    } finally {
      setBusy(false);
    }
  };

  const download = () => {
    if (!certUrl) return;
    const a = document.createElement('a');
    a.download = 'chung-nhan-nguoi-tiep-noi-dau-moc.png';
    a.href = certUrl;
    a.click();
    sfx.success();
  };

  return (
    <div className="passport">
      <section className="page-hero pp-hero">
        <div className="container pp-head">
          <div>
            <span className="eyebrow">Hộ Chiếu Dấu Mộc</span>
            <h1 className="h-xl">HỘ CHIẾU DẤU MỘC</h1>
            <p className="pp-sub">Mỗi bước chân – Một dấu ấn</p>
            <p className="lead">Sáu dấu Mộc chỉ được đóng khi bạn hoàn thành nhiệm vụ tương ứng. Tiến độ được lưu trên trình duyệt này.</p>
          </div>
          <div className="pp-progress" role="progressbar" aria-valuemin={0} aria-valuemax={6} aria-valuenow={n} aria-label="Tiến độ hộ chiếu">
            <svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" className="track" /><circle cx="60" cy="60" r="52" className="bar" style={{ strokeDashoffset: 327 - (327 * n) / 6 }} /></svg>
            <div><strong>{n}/6</strong><span>dấu Mộc</span></div>
          </div>
        </div>
      </section>

      <section className="section pp-book-wrap">
        <div className="container">
          <div className="pp-book">
            {STAMP_IDS.map((id, i) => {
              const on = !!stamps[id]; const s = STAMPS[id];
              return (
                <article key={id} className={`pp-slot ${on ? 'on' : ''}`}>
                  <span className="pp-num">{String(i + 1).padStart(2, '0')}</span>
                  <div className="pp-art"><StampArt id={id} unlocked={on} size={130} /></div>
                  <h3>{s.title}</h3>
                  <p>{s.task}</p>
                  {id === 'trien-lam' && !on && <small className="pp-sub-progress">Đã khám phá {walls.filter((w) => WALL_IDS.includes(w)).length}/6 góc tường</small>}
                  {id === 'ba-nam' && !on && <small className="pp-sub-progress">Đã nhận {yearStamps.length}/{YEARS.length} dấu năm</small>}
                  {on ? (
                    <span className="pp-done"><Check width={16} /> Đã đóng dấu {new Date(stamps[id]!).toLocaleDateString('vi-VN')}</span>
                  ) : (
                    <button className="btn btn-sm btn-ghost" onClick={() => go(s.to)}>Làm nhiệm vụ</button>
                  )}
                </article>
              );
            })}
          </div>

          {badges.length > 0 && (
            <div className="pp-badges"><strong>Huy hiệu:</strong> {badges.map((b) => <span key={b} className="chip chip-teal">{b}</span>)}</div>
          )}

          <div className={`pp-cert pearl-frame ${done ? 'ready' : 'locked'}`}>
            <Mascot who="both" height={200} alt="Lộc và Cộc" />
            <div>
              <span className="eyebrow">Chứng nhận</span>
              <h2 className="h-l">NGƯỜI TIẾP NỐI DẤU MỘC</h2>
              {done ? (
                <>
                  <p>Chúc mừng! Bạn đã thu thập đủ 6/6 dấu Mộc. Nhập tên của bạn để mở ngay giấy chứng nhận vinh danh cùng Lộc & Cộc!</p>
                  <form className="pp-form" onSubmit={generateAndShow}>
                    <input className="input" value={name} maxLength={40} onChange={(e) => setName(e.target.value)} placeholder="Nhập tên hiển thị trên chứng nhận" aria-label="Tên hiển thị trên chứng nhận" />
                    <button type="submit" className="btn" disabled={busy}><Sparkle width={18} /> {busy ? 'Đang tạo…' : 'Nhận chứng nhận'}</button>
                  </form>
                </>
              ) : (
                <p>Hoàn thành đủ 6 dấu để mở khoá chứng nhận. Bạn còn {6 - n} dấu nữa thôi!</p>
              )}
            </div>
          </div>

          <div className="pp-reset">
            <button className="btn btn-sm btn-ghost" onClick={() => setConfirm(true)}><Reset width={16} /> Đặt lại hành trình</button>
          </div>
        </div>
      </section>

      {/* Popup giấy chứng nhận 80% màn hình + hiệu ứng chúc mừng */}
      <Modal open={certOpen && !!certUrl} onClose={() => setCertOpen(false)} label="Chứng nhận Người tiếp nối dấu Mộc" wide className="cert-modal">
        <div className="cert-popup" key={celebrateTick}>
          <div className="cert-confetti" aria-hidden>
            {Array.from({ length: 24 }).map((_, i) => (
              <span
                key={i}
                className="conf-piece"
                style={{
                  ['--i' as string]: i,
                  ['--left' as string]: `${(i * 4.2 + 2) % 98}%`,
                  ['--delay' as string]: `${(i % 7) * 0.12}s`,
                  ['--col' as string]: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
                }}
              />
            ))}
            {Array.from({ length: 8 }).map((_, i) => (
              <Lotus key={`l-${i}`} className="conf-lotus" style={{ ['--i' as string]: i }} />
            ))}
          </div>

          <header className="cert-popup-head">
            <span className="eyebrow">Chúc mừng hoàn thành 6/6 dấu Mộc!</span>
            <h2 className="h-l">Chứng nhận Người Tiếp Nối Dấu Mộc</h2>
          </header>

          {certUrl && (
            <div className="cert-frame">
              <img src={certUrl} alt={`Chứng nhận Người tiếp nối dấu Mộc của ${name.trim() || 'Bạn đồng hành của Mộc'}`} />
            </div>
          )}

          <div className="cert-popup-actions">
            <button className="btn btn-lg" onClick={download}><Download width={20} /> Tải chứng nhận PNG</button>
            <button className="btn btn-lg btn-ghost" onClick={() => { setCertOpen(false); go(ROUTES.home); }}>Trở về trang chủ</button>
          </div>
        </div>
      </Modal>

      <Modal open={confirm} onClose={() => setConfirm(false)} label="Xác nhận đặt lại hành trình">
        <div style={{ textAlign: 'center', display: 'grid', gap: 14, justifyItems: 'center' }}>
          <Mascot who="loc" height={150} />
          <h2 className="h-m">Đặt lại toàn bộ dấu Mộc?</h2>
          <p className="muted" style={{ maxWidth: 420 }}>Tất cả dấu, dấu năm, góc triển lãm đã xem và huy hiệu sẽ bị xoá khỏi trình duyệt. Giỏ hàng và thiết kế Studio được giữ nguyên.</p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="btn btn-ghost" onClick={() => setConfirm(false)}>Giữ lại</button>
            <button className="btn btn-navy" onClick={() => { reset(); setConfirm(false); useGuide.getState().show({ mascot: 'loc', text: 'Hành trình mới bắt đầu! Cùng Lộc tìm về những bước chân xưa nha!', autoHide: 5000 }); go(ROUTES.passport); }}>Đặt lại</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
