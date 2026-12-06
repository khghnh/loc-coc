import type { CSSProperties } from 'react';
import type { Speaker } from '../state/guide';

/** Hình mascot GỐC (không vẽ lại). Lộc: bên trái poster “Lộc – Cộc xin chào”, Cộc: bên phải. */
export const MASCOT_SRC = { loc: '/assets/mascot/loc.webp', coc: '/assets/mascot/coc.webp', both: '/assets/mascot/loc-coc.webp' } as const;
export const MASCOT_NAME = { loc: 'Lộc', coc: 'Cộc', both: 'Lộc & Cộc' } as const;

export function Mascot({ who, height = 160, className = '', style, alt }: { who: Speaker; height?: number; className?: string; style?: CSSProperties; alt?: string }) {
  return (
    <img
      src={MASCOT_SRC[who]}
      alt={alt ?? `Mascot ${MASCOT_NAME[who]} của Mộc Giai Kỳ`}
      className={`mascot-img ${className}`}
      style={{ height, width: 'auto', objectFit: 'contain', ...style }}
      draggable={false}
      loading="lazy"
    />
  );
}
