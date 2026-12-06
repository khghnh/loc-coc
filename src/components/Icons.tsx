import type { SVGProps } from 'react';
type P = SVGProps<SVGSVGElement>;
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, viewBox: '0 0 24 24', 'aria-hidden': true };

/** Biểu tượng âm thanh dạng chiếc guốc mộc */
export const ClogSound = ({ on, ...p }: P & { on: boolean }) => (
  <svg {...base} {...p}>
    <path d="M3 15.5c0-1.2 1-2 2.2-2h7.6c1.6 0 2.6-1.4 4-1.4 1.5 0 2.2 1 2.2 2.2v1.2H3z" fill="currentColor" fillOpacity=".15" />
    <path d="M4 16.7v1.6h3.2l.6-1.6M13.8 16.7l.6 1.6h3.4v-1.6" />
    <path d="M6 13.5c.6-2.4 2.3-3.6 4.6-3.6s3.7 1.1 4.2 2.4" />
    {on ? (<><path d="M19.5 7.5c.8.8 1.3 1.9 1.3 3.1" /><path d="M17.6 8.9c.4.4.7 1 .7 1.6" /></>) : <path d="M18 7l4 4M22 7l-4 4" />}
  </svg>
);
export const Bag = (p: P) => (<svg {...base} {...p}><path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></svg>);
export const Passport = (p: P) => (<svg {...base} {...p}><rect x="5" y="3" width="14" height="18" rx="2.5" /><circle cx="12" cy="10.5" r="3.2" /><path d="M9 16.5h6" /></svg>);
export const Menu = (p: P) => (<svg {...base} {...p}><path d="M4 7h16M4 12h16M4 17h10" /></svg>);
export const Close = (p: P) => (<svg {...base} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const Chevron = (p: P) => (<svg {...base} {...p}><path d="M6 9l6 6 6-6" /></svg>);
export const Arrow = (p: P) => (<svg {...base} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>);
export const ArrowLeft = (p: P) => (<svg {...base} {...p}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>);
export const Plus = (p: P) => (<svg {...base} {...p}><path d="M12 5v14M5 12h14" /></svg>);
export const Minus = (p: P) => (<svg {...base} {...p}><path d="M5 12h14" /></svg>);
export const Trash = (p: P) => (<svg {...base} {...p}><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" /></svg>);
export const Undo = (p: P) => (<svg {...base} {...p}><path d="M9 14L4 9l5-5" /><path d="M4 9h10a6 6 0 0 1 0 12h-3" /></svg>);
export const Redo = (p: P) => (<svg {...base} {...p}><path d="M15 14l5-5-5-5" /><path d="M20 9H10a6 6 0 0 0 0 12h3" /></svg>);
export const Download = (p: P) => (<svg {...base} {...p}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>);
export const Save = (p: P) => (<svg {...base} {...p}><path d="M5 4h11l3 3v13H5z" /><path d="M8 4v5h7V4M8 20v-6h8v6" /></svg>);
export const Reset = (p: P) => (<svg {...base} {...p}><path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.7" /><path d="M4 4v4.7h4.7" /></svg>);
export const Expand = (p: P) => (<svg {...base} {...p}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>);
export const Up = (p: P) => (<svg {...base} {...p}><path d="M6 15l6-6 6 6" /></svg>);
export const Down = (p: P) => (<svg {...base} {...p}><path d="M6 9l6 6 6-6" /></svg>);
export const Play = (p: P) => (<svg {...base} {...p}><path d="M8 5v14l11-7z" fill="currentColor" /></svg>);
export const Check = (p: P) => (<svg {...base} {...p}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>);
export const Sparkle = (p: P) => (<svg {...base} {...p}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" fill="currentColor" fillOpacity=".2" /></svg>);
export const Eye = (p: P) => (<svg {...base} {...p}><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>);
export const Brush = (p: P) => (<svg {...base} {...p}><path d="M14.5 4.5l5 5L11 18l-5-5z" /><path d="M6 13c-2 0-3 1.5-3 3.5 0 1.3-.5 2.2-1 2.5 3 .8 6-.5 6.5-3" /></svg>);
export const Eraser = (p: P) => (<svg {...base} {...p}><path d="M16 4l5 5-10 10H6l-3-3z" /><path d="M9.5 9.5l5 5M11 19h10" /></svg>);
export const Hand = (p: P) => (<svg {...base} {...p}><path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11M11 10.5V5a1.5 1.5 0 0 1 3 0v6M14 10V6.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.7-2.3L3.5 14.8a1.5 1.5 0 0 1 2.3-1.9L8 15" /></svg>);
export const Layers = (p: P) => (<svg {...base} {...p}><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /></svg>);
export const Rotate = (p: P) => (<svg {...base} {...p}><path d="M20 12a8 8 0 1 1-2.3-5.7" /><path d="M20 4v4h-4" /></svg>);
export const Lotus = (p: P) => (
  <svg viewBox="0 0 64 64" aria-hidden {...p}>
    <path d="M32 10c6 8 7 17 0 28-7-11-6-20 0-28z" fill="currentColor" fillOpacity=".9" />
    <path d="M14 22c10 1 16 7 18 16-10-1-17-7-18-16zM50 22c-10 1-16 7-18 16 10-1 17-7 18-16z" fill="currentColor" fillOpacity=".7" />
    <path d="M6 36c11-3 20 0 26 6-10 3-20 1-26-6zM58 36c-11-3-20 0-26 6 10 3 20 1 26-6z" fill="currentColor" fillOpacity=".5" />
  </svg>
);
export const Social = ({ id, ...p }: P & { id: string }) => {
  if (id === 'facebook') return (<svg viewBox="0 0 24 24" aria-hidden {...p}><path fill="currentColor" d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4a20 20 0 0 0-2.3-.1c-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.4V21z" /></svg>);
  if (id === 'instagram') return (<svg {...base} {...p}><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.6" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></svg>);
  return (<svg viewBox="0 0 24 24" aria-hidden {...p}><path fill="currentColor" d="M16.6 3c.4 2.1 1.7 3.6 3.9 3.8v3.1a7 7 0 0 1-3.9-1.2v6.1A5.8 5.8 0 1 1 10.8 9v3.2a2.7 2.7 0 1 0 2.7 2.7V3z" /></svg>);
};
