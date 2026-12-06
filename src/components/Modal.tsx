import { useEffect, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Close } from './Icons';

export function Modal({ open, onClose, children, label, wide = false, className = '' }: { open: boolean; onClose: () => void; children: ReactNode; label: string; wide?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    setTimeout(() => ref.current?.focus(), 30);
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; prev?.focus?.(); };
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={`modal ${className}`} role="dialog" aria-modal="true" aria-label={label} ref={ref} tabIndex={-1} style={wide ? { width: 'min(1180px, 100%)' } : undefined}>
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Đóng"><Close /></button>
        {children}
      </div>
    </div>,
    document.body,
  );
}
