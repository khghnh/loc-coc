import { useState } from 'react';
import { Modal } from '../../components/Modal';
import { SIZES, type Product } from '../../data/products';
import { vnd } from '../../lib/format';
import { Minus, Plus } from '../../components/Icons';

/** Chọn size + số lượng nhanh trước khi thêm vào giỏ */
export function SizePicker({ product, mode, onClose, onConfirm }: {
  product: Product | null; mode: 'add' | 'buy'; onClose: () => void; onConfirm: (size: string, qty: number) => void;
}) {
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQty] = useState(1);
  return (
    <Modal open={!!product} onClose={() => { setSize(null); setQty(1); onClose(); }} label="Chọn size" className="size-modal">
      {product && (
        <div className="size-picker">
          <img src={product.cover} alt="" className="size-thumb" />
          <div>
            <span className="eyebrow">{mode === 'buy' ? 'Mua ngay' : 'Thêm vào giỏ'}</span>
            <h3 className="h-m">{product.name}</h3>
            <p className="muted" style={{ margin: '4px 0 14px' }}>{vnd(product.price)} / bộ</p>
            <SizeChoice value={size} onChange={setSize} />
            <QtyStepper value={qty} onChange={setQty} />
            <button className="btn" disabled={!size} onClick={() => { if (!size) return; onConfirm(size, qty); setSize(null); setQty(1); }}>
              {mode === 'buy' ? 'Mua ngay' : 'Thêm vào giỏ'} · {vnd(product.price * qty)}
            </button>
            {!size && <p className="hint">Chọn một size để tiếp tục.</p>}
          </div>
        </div>
      )}
    </Modal>
  );
}

export function SizeChoice({ value, onChange }: { value: string | null; onChange: (s: string) => void }) {
  return (
    <fieldset className="size-choice">
      <legend>Size guốc</legend>
      <div>
        {SIZES.map((s) => (
          <button key={s} type="button" className={`size-btn ${value === s ? 'on' : ''}`} aria-pressed={value === s} onClick={() => onChange(s)}>{s}</button>
        ))}
      </div>
    </fieldset>
  );
}

export function QtyStepper({ value, onChange, small = false }: { value: number; onChange: (n: number) => void; small?: boolean }) {
  const set = (n: number) => onChange(Math.max(1, Math.min(99, Math.round(n) || 1)));
  return (
    <div className={`qty ${small ? 'qty-sm' : ''}`} role="group" aria-label="Số lượng">
      <button type="button" onClick={() => set(value - 1)} disabled={value <= 1} aria-label="Giảm số lượng"><Minus /></button>
      <input type="number" inputMode="numeric" min={1} max={99} value={value} onChange={(e) => set(Number(e.target.value))} aria-label="Số lượng" />
      <button type="button" onClick={() => set(value + 1)} disabled={value >= 99} aria-label="Tăng số lượng"><Plus /></button>
    </div>
  );
}
