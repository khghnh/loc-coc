import type { KitItem } from '../../data/products';
import { Img } from '../../components/Img';

/** Minh hoạ vector cho thành phần chưa có ảnh riêng (guốc, quai, đinh, búa) */
export function KitArt({ art }: { art: NonNullable<KitItem['art']> }) {
  if (art === 'clog')
    return (
      <svg viewBox="0 0 120 80" aria-hidden className="kit-art">
        <defs>
          <linearGradient id="ka-wood" x1="0" x2="1"><stop offset="0" stopColor="#E9C9A0" /><stop offset="1" stopColor="#D8AE7E" /></linearGradient>
        </defs>
        <path d="M8 44 C8 34 18 30 30 30 H84 C98 30 110 34 112 44 L112 50 H8 Z" fill="url(#ka-wood)" stroke="#0B2140" strokeWidth="2" />
        <path d="M16 50 V62 H40 L44 50 M80 50 L84 62 H106 V50" fill="url(#ka-wood)" stroke="#0B2140" strokeWidth="2" strokeLinejoin="round" />
        <path d="M18 38 C40 35 70 35 104 39" stroke="#B98A5A" strokeWidth="1.4" fill="none" opacity=".7" />
        <path d="M20 44 C46 41 74 41 102 44" stroke="#B98A5A" strokeWidth="1.2" fill="none" opacity=".5" />
      </svg>
    );
  if (art === 'strap')
    return (
      <svg viewBox="0 0 120 80" aria-hidden className="kit-art">
        <path d="M14 58 C22 22 98 22 106 58" fill="none" stroke="#3FD1CD" strokeWidth="18" strokeLinecap="round" />
        <path d="M14 58 C22 22 98 22 106 58" fill="none" stroke="#B7FDD5" strokeWidth="4" strokeDasharray="4 6" strokeLinecap="round" />
        <path d="M14 58 C22 22 98 22 106 58" fill="none" stroke="#0B2140" strokeWidth="1.5" opacity=".35" />
      </svg>
    );
  if (art === 'nails')
    return (
      <svg viewBox="0 0 120 80" aria-hidden className="kit-art">
        {Array.from({ length: 8 }).map((_, i) => {
          const x = 14 + i * 13;
          return (
            <g key={i} transform={`translate(${x} ${i % 2 ? 18 : 14})`}>
              <rect x="-5" y="0" width="10" height="4" rx="2" fill="#0B2140" />
              <path d="M-1.4 4 H1.4 L0.4 46 H-0.4 Z" fill="#3A4E6E" />
            </g>
          );
        })}
      </svg>
    );
  return (
    <svg viewBox="0 0 120 80" aria-hidden className="kit-art">
      <rect x="54" y="26" width="10" height="48" rx="4" fill="#D8AE7E" stroke="#0B2140" strokeWidth="2" />
      <path d="M30 10 H82 C88 10 90 14 90 18 V26 H30 C26 26 24 22 24 18 C24 14 26 10 30 10 Z" fill="#0B2140" />
      <rect x="82" y="12" width="12" height="12" rx="3" fill="#3FD1CD" />
    </svg>
  );
}

export function KitItemVisual({ item, className = '' }: { item: KitItem; className?: string }) {
  if (item.image) return <Img src={item.image} alt={item.name} className={className} fallbackLabel={item.name} />;
  return <div className={`kit-art-wrap ${className}`}><KitArt art={item.art ?? 'clog'} /></div>;
}
