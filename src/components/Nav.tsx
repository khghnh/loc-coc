import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MAIN_NAV, ROUTES, type NavGroup, type NavItem } from '../data/site';
import { useApp, cartCount, stampCount } from '../state/store';
import { useSilkNavigate } from '../state/guide';
import { Bag, Chevron, ClogSound, Close, Menu, Passport } from './Icons';
import { sfx } from '../lib/sound';
import './nav.css';

const isGroup = (x: NavItem | NavGroup): x is NavGroup => 'items' in x;

export function Nav() {
  const loc = useLocation();
  const cart = useApp((s) => s.cart);
  const stamps = useApp((s) => s.stamps);
  const soundOn = useApp((s) => s.soundOn);
  const toggleSound = useApp((s) => s.toggleSound);
  const guideOn = useApp((s) => s.guideOn);
  const setGuide = useApp((s) => s.setGuide);
  const reduce = useApp((s) => s.reduceMotion);
  const setReduce = useApp((s) => s.setReduceMotion);
  const go = useSilkNavigate();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bump, setBump] = useState(false);
  const count = cartCount(cart);
  const prevCount = useRef(count);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => { setOpen(null); setMobile(false); }, [loc.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (count > prevCount.current) { setBump(true); const t = setTimeout(() => setBump(false), 600); prevCount.current = count; return () => clearTimeout(t); }
    prevCount.current = count;
  }, [count]);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);
  useEffect(() => { document.body.style.overflow = mobile ? 'hidden' : ''; }, [mobile]);

  const isActive = (to: string) => (to === '/' ? loc.pathname === '/' : loc.pathname.startsWith(to));
  const onNav = (e: React.MouseEvent, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    if (isActive(to) && loc.pathname === to) { setOpen(null); setMobile(false); return; }
    go(to);
  };
  const dark = loc.pathname === '/' && !scrolled;

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${dark ? 'is-over-hero' : ''}`} ref={navRef}>
      <a href="#main" className="skip-link">Bỏ qua điều hướng</a>
      <div className="nav-inner container-wide">
        <Link to="/" className="nav-logo" aria-label="Mộc Giai Kỳ – Trang chủ" onClick={(e) => onNav(e, '/')}>
          <img src="/assets/brand/logo.webp" alt="Logo Mộc Giai Kỳ" width={92} height={47} />
        </Link>

        <nav className="nav-main" aria-label="Điều hướng chính">
          <ul>
            {MAIN_NAV.map((it) =>
              isGroup(it) ? (
                <li key={it.label} className={`nav-group ${open === it.label ? 'open' : ''}`} onMouseEnter={() => setOpen(it.label)} onMouseLeave={() => setOpen(null)}>
                  <button
                    className={`nav-link ${it.items.some((x) => isActive(x.to)) ? 'active' : ''}`}
                    aria-expanded={open === it.label} aria-haspopup="true"
                    onClick={() => setOpen(open === it.label ? null : it.label)}
                  >
                    {it.label} <Chevron width={16} height={16} />
                  </button>
                  <div className="nav-drop" role="menu">
                    {it.items.map((x) => (
                      <NavLink key={x.to} to={x.to} role="menuitem" className={({ isActive: a }) => `drop-item ${a ? 'active' : ''}`} onClick={(e) => onNav(e, x.to)}>
                        <strong>{x.label}</strong>{x.desc && <span>{x.desc}</span>}
                      </NavLink>
                    ))}
                  </div>
                </li>
              ) : (
                <li key={it.to}>
                  <NavLink to={it.to} end={it.to === '/'} className={({ isActive: a }) => `nav-link ${a ? 'active' : ''}`} onClick={(e) => onNav(e, it.to)}>{it.label}</NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="nav-tools">
          <button className={`tool-btn ${soundOn ? 'on' : ''}`} onClick={() => { toggleSound(); if (!soundOn) setTimeout(() => sfx.clack(), 30); }} aria-pressed={soundOn} aria-label={soundOn ? 'Tắt âm thanh' : 'Bật âm thanh'} title={soundOn ? 'Âm thanh: bật' : 'Âm thanh: tắt'}>
            <ClogSound on={soundOn} />
          </button>
          <Link to={ROUTES.passport} className={`tool-btn passport-btn ${isActive(ROUTES.passport) ? 'active' : ''}`} onClick={(e) => onNav(e, ROUTES.passport)} aria-label={`Hộ Chiếu Dấu Mộc: ${stampCount(stamps)}/6 dấu`} title="Hộ Chiếu Dấu Mộc">
            <Passport /><span className="tool-count">{stampCount(stamps)}/6</span>
          </Link>
          <Link to={ROUTES.cart} className={`tool-btn cart-btn ${bump ? 'bump' : ''} ${isActive(ROUTES.cart) ? 'active' : ''}`} onClick={(e) => onNav(e, ROUTES.cart)} aria-label={`Giỏ hàng: ${count} sản phẩm`} title="Giỏ hàng">
            <Bag />{count > 0 && <span className="badge" aria-hidden>{count > 99 ? '99+' : count}</span>}
          </Link>
          <button className="tool-btn burger" onClick={() => setMobile((v) => !v)} aria-expanded={mobile} aria-controls="mobile-menu" aria-label={mobile ? 'Đóng menu' : 'Mở menu'}>
            {mobile ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${mobile ? 'open' : ''}`} aria-hidden={!mobile}>
        <div className="mobile-scroll">
          {MAIN_NAV.map((it) =>
            isGroup(it) ? (
              <div key={it.label} className="m-group">
                <p className="m-label">{it.label}</p>
                {it.items.map((x) => (
                  <NavLink key={x.to} to={x.to} className={({ isActive: a }) => `m-link ${a ? 'active' : ''}`} onClick={(e) => onNav(e, x.to)} tabIndex={mobile ? 0 : -1}>{x.label}</NavLink>
                ))}
              </div>
            ) : (
              <NavLink key={it.to} to={it.to} end={it.to === '/'} className={({ isActive: a }) => `m-link m-top ${a ? 'active' : ''}`} onClick={(e) => onNav(e, it.to)} tabIndex={mobile ? 0 : -1}>{it.label}</NavLink>
            ),
          )}
          <div className="m-settings">
            <label><input type="checkbox" checked={guideOn} onChange={(e) => setGuide(e.target.checked)} /> Lời thoại hướng dẫn của Lộc & Cộc</label>
            <label><input type="checkbox" checked={reduce} onChange={(e) => setReduce(e.target.checked)} /> Giảm chuyển động</label>
          </div>
        </div>
      </div>
    </header>
  );
}
