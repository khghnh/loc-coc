import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

/**
 * Vùng tương tác bên trong trang sách: chặn mousedown/touchstart gốc để page-flip
 * không hiểu nhầm thao tác (kéo thẻ, thanh trượt…) thành thao tác lật trang.
 * Lưu ý: page-flip lắng nghe sự kiện DOM gốc, nên phải chặn bằng addEventListener (React stopPropagation là quá muộn).
 */
export function NoFlip({ children, className = '', style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const stop = (e: Event) => e.stopPropagation();
    el.addEventListener('mousedown', stop);
    el.addEventListener('touchstart', stop, { passive: true });
    return () => {
      el.removeEventListener('mousedown', stop);
      el.removeEventListener('touchstart', stop);
    };
  }, []);
  return <div ref={ref} className={`nf ${className}`} style={style}>{children}</div>;
}
