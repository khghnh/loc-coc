import type { StampId } from '../state/store';
import { STAMPS } from '../data/site';

/** Con dấu hộ chiếu vẽ bằng SVG (màu thương hiệu), có trạng thái khoá/mở */
const GLYPH: Record<string, JSX.Element> = {
  village: (<g><path d="M-26 8 L0 -14 L26 8" /><path d="M-20 6 V24 H20 V6" /><path d="M-6 24 V12 H6 V24" /><path d="M-34 24 H34" /></g>),
  hammer: (<g><path d="M-18 -16 L6 -16 L10 -8 L-18 -8 Z" /><path d="M-6 -8 L14 24" /><circle cx="18" cy="-2" r="2.6" /><circle cx="24" cy="6" r="2.6" /></g>),
  hex: (<g><path d="M0 -24 L21 -12 L21 12 L0 24 L-21 12 L-21 -12 Z" /><path d="M0 -10 L9 -5 L9 5 L0 10 L-9 5 L-9 -5 Z" /></g>),
  brush: (<g><path d="M8 -22 L18 -12 L-2 8 L-12 -2 Z" /><path d="M-12 -2 C-22 -2 -24 8 -24 14 C-24 18 -26 20 -28 22 C-16 24 -6 20 -4 10" /></g>),
  silk: (<g><path d="M-30 -10 C-14 -26 -4 10 10 -6 C20 -18 28 -8 32 -2" /><path d="M-30 6 C-14 -10 -4 26 10 10 C20 -2 28 8 32 14" /><text x="0" y="30" textAnchor="middle" fontSize="9" fontWeight="800" stroke="none" fill="currentColor">27·28·29</text></g>),
  box: (<g><path d="M-22 -6 H22 V22 H-22 Z" /><path d="M-26 -14 H26 V-6 H-26 Z" /><path d="M0 -14 V22" /><path d="M0 -14 C-8 -26 -18 -20 -10 -14 M0 -14 C8 -26 18 -20 10 -14" /></g>),
};

export function StampArt({ id, unlocked, size = 120 }: { id: StampId; unlocked: boolean; size?: number }) {
  const s = STAMPS[id];
  const color = unlocked ? (['lang-nghe', 'custom', 'mua-diy'].includes(id) ? '#ED2E8F' : '#14A6A2') : '#B9C2CF';
  const label = s.title.toUpperCase();
  return (
    <svg viewBox="-60 -60 120 120" width={size} height={size} role="img" aria-label={`Dấu ${s.title}${unlocked ? ' – đã mở khoá' : ' – chưa mở khoá'}`} className={`stamp-art ${unlocked ? 'is-on' : 'is-off'}`} style={{ color }}>
      <defs>
        <path id={`arc-${id}`} d="M-42 0 A42 42 0 1 1 42 0 A42 42 0 1 1 -42 0" />
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <circle r="54" strokeWidth="3.2" />
        <circle r="48" strokeDasharray="2 4" strokeWidth="1.6" />
        <circle r="34" strokeWidth="1.6" />
        <g transform="scale(.82)">{GLYPH[s.icon]}</g>
      </g>
      <text fontSize="8.6" fontWeight="800" letterSpacing="1.2" fill="currentColor" style={{ fontFamily: 'var(--font-body)' }}>
        <textPath href={`#arc-${id}`} startOffset="50%" textAnchor="middle">{`★ ${label} ★ MỘC GIAI KỲ`}</textPath>
      </text>
    </svg>
  );
}
