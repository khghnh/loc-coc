import { useRef, useState } from 'react';
import { NoFlip } from './NoFlip';
import { PROCESS_STEPS } from '../../data/stories';
import { useApp, useFx } from '../../state/store';
import { sfx } from '../../lib/sound';
import { shuffle } from '../../lib/format';
import { Down, Up, Check, Reset } from '../../components/Icons';

const CORRECT = PROCESS_STEPS.map((s) => s.id);
const byId = (id: string) => PROCESS_STEPS.find((s) => s.id === id)!;
function freshOrder() {
  let o = shuffle(CORRECT);
  let guard = 0;
  while (o.every((id, i) => id === CORRECT[i]) && guard++ < 10) o = shuffle(CORRECT);
  return o;
}

/**
 * Minigame “Thử tài nghệ nhân”: sắp xếp 6 công đoạn.
 * - Kéo thả bằng pointer (chuột / cảm ứng): kéo thẻ lên xuống để đổi vị trí.
 * - Cách thay thế không cần kéo: chạm một thẻ để chọn rồi chạm thẻ khác để đổi chỗ, hoặc dùng nút ▲▼.
 */
export function Minigame({ onExit }: { onExit?: () => void }) {
  const [order, setOrder] = useState<string[]>(freshOrder);
  const [selected, setSelected] = useState<number | null>(null);
  const [result, setResult] = useState<boolean[] | null>(null);
  const [won, setWon] = useState(false);
  const [dragging, setDragging] = useState<number | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const drag = useRef<{ idx: number; startY: number; moved: boolean; pointer: number } | null>(null);

  const update = (next: string[]) => { setOrder(next); setResult(null); };
  const swap = (a: number, b: number) => {
    if (b < 0 || b >= order.length || a === b) return;
    const next = [...order];
    [next[a], next[b]] = [next[b], next[a]];
    update(next); sfx.pop();
  };
  const move = (from: number, to: number) => {
    const next = [...order];
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    update(next);
  };

  const onPointerDown = (e: React.PointerEvent, idx: number) => {
    if (won) return;
    if ((e.target as HTMLElement).closest('.mg-arrows')) return;
    drag.current = { idx, startY: e.clientY, moved: false, pointer: e.pointerId };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId) return;
    if (!d.moved && Math.abs(e.clientY - d.startY) < 6) return;
    if (!d.moved) { d.moved = true; setDragging(d.idx); setSelected(null); }
    const items = Array.from(listRef.current?.querySelectorAll<HTMLElement>('.mg-card') ?? []);
    let target = d.idx;
    items.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      if (e.clientY > r.top && e.clientY < r.bottom) target = i;
    });
    if (target !== d.idx) { move(d.idx, target); d.idx = target; setDragging(target); }
  };
  const onPointerUp = (e: React.PointerEvent, idx: number) => {
    const d = drag.current;
    drag.current = null;
    setDragging(null);
    if (!d || d.pointer !== e.pointerId) return;
    if (d.moved) { sfx.clack(1); return; }
    // chạm (không kéo): chọn / đổi chỗ
    if (selected === null) { setSelected(idx); sfx.pop(); }
    else if (selected === idx) setSelected(null);
    else { swap(selected, idx); setSelected(null); }
  };

  const check = () => {
    const r = order.map((id, i) => id === CORRECT[i]);
    setResult(r);
    setSelected(null);
    if (r.every(Boolean)) {
      setWon(true);
      sfx.success();
      const app = useApp.getState();
      const had = !!app.stamps['nghe-nhan'];
      app.award('nghe-nhan');
      app.addBadge('Nghệ nhân nhí');
      if (had) useFx.getState().pushComplete('stories', 'nghe-nhan');
    } else sfx.error();
  };
  const replay = () => { setOrder(freshOrder()); setResult(null); setSelected(null); setWon(false); sfx.clack(1); };
  const right = result?.filter(Boolean).length ?? 0;

  return (
    <NoFlip className="ix mg">
      <div className="mg-head">
        <strong>Thử tài nghệ nhân</strong>
        <span>Kéo thả, hoặc chạm hai thẻ để đổi chỗ.</span>
      </div>
      <ol className="mg-list" ref={listRef} aria-label="Thứ tự các công đoạn làm guốc">
        {order.map((id, i) => {
          const st = byId(id);
          const state = result ? (result[i] ? 'ok' : 'bad') : '';
          return (
            <li
              key={id}
              className={`mg-card ${state} ${selected === i ? 'sel' : ''} ${dragging === i ? 'drag' : ''}`}
              onPointerDown={(e) => onPointerDown(e, i)}
              onPointerMove={onPointerMove}
              onPointerUp={(e) => onPointerUp(e, i)}
              onPointerCancel={() => { drag.current = null; setDragging(null); }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (selected === null) setSelected(i); else { swap(selected, i); setSelected(null); } }
              }}
              tabIndex={0}
              aria-label={`Vị trí ${i + 1}: ${st.label}${selected === i ? ' (đang chọn)' : ''}${state === 'ok' ? ' – đúng' : state === 'bad' ? ' – chưa đúng' : ''}`}
            >
              <span className="mg-no">{i + 1}</span>
              <span className="mg-label">{st.label}{won && <small>{st.hint}</small>}</span>
              {state === 'ok' && <Check className="mg-mark" width={16} height={16} />}
              {state === 'bad' && <span className="mg-mark x" aria-hidden>✕</span>}
              {!won && (
                <span className="mg-arrows">
                  <button onClick={() => swap(i, i - 1)} disabled={i === 0} aria-label={`Đưa “${st.label}” lên`}><Up width={14} height={14} /></button>
                  <button onClick={() => swap(i, i + 1)} disabled={i === order.length - 1} aria-label={`Đưa “${st.label}” xuống`}><Down width={14} height={14} /></button>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <div className="mg-foot" aria-live="polite">
        {won ? (
          <div className="mg-win">
            <img src="/assets/mascot/loc.webp" alt="" />
            <p><strong>Chuẩn nghệ nhân luôn!</strong> Bạn nhận huy hiệu “Nghệ nhân nhí” và dấu “Thử tài nghệ nhân” trong Hộ Chiếu Dấu Mộc.</p>
          </div>
        ) : result ? (
          <p className="mg-msg">Đúng {right}/6 vị trí. Đổi chỗ các thẻ đỏ rồi kiểm tra lại nha!</p>
        ) : null}
        <div className="mg-btns">
          {!won && <button className="btn btn-sm" onClick={check}><Check width={16} height={16} /> Kiểm tra</button>}
          <button className="btn btn-sm btn-ghost" onClick={replay}><Reset width={16} height={16} /> Chơi lại</button>
          {onExit && <button className="btn btn-sm btn-ghost" onClick={onExit}>Đọc tiếp</button>}
        </div>
      </div>
    </NoFlip>
  );
}
