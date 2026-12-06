import { useEffect, type ReactNode } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { Nav } from './Nav';
import { Footer } from './Footer';
import { MascotGuide, SilkTransition, FxLayer } from './Guide';
import { useApp } from '../state/store';
import { useGuide } from '../state/guide';

export function Layout({ children }: { children: ReactNode }) {
  const loc = useLocation();
  const navType = useNavigationType();
  const reduce = useApp((s) => s.reduceMotion);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => document.documentElement.classList.toggle('reduce-motion', reduce || mq.matches);
    apply(); mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [reduce]);

  // Lùi/tiến trình duyệt: ẩn lời thoại cũ, về đầu trang với điều hướng mới
  useEffect(() => {
    useGuide.getState().hide();
    if (navType !== 'POP') window.scrollTo(0, 0);
  }, [loc.pathname, navType]);

  return (
    <>
      <Nav />
      <main id="main" key={loc.pathname} className="route-in">{children}</main>
      <Footer />
      <MascotGuide />
      <FxLayer />
      <SilkTransition />
    </>
  );
}
