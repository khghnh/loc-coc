import { useId, useState, type ReactNode } from 'react';
import { sfx } from '../../lib/sound';
import type { ProcessStep } from '../../data/exhibition';

/* ---------- Hình đế guốc nhìn ngang (dùng chung) ---------- */
const SOLE = 'M24 112 Q22 92 44 90 L330 82 Q372 80 376 102 L376 122 L344 124 L334 172 L284 172 L274 128 L62 132 Q26 132 24 112 Z';
const SOLE_TOP = 'M44 90 L330 82 Q372 80 376 102';

function Grain({ op = 0.35 }: { op?: number }) {
  return (
    <g fill="none" stroke="#B98B5E" strokeOpacity={op} strokeWidth="1.6" strokeLinecap="round">
      <path d="M50 104 C120 98 200 112 300 100 S360 104 370 108" />
      <path d="M60 116 C140 110 210 122 290 112" />
      <path d="M290 132 C300 146 296 158 304 168" />
      <path d="M90 124 C150 120 230 126 270 120" />
    </g>
  );
}

/* ---------- Trước / Sau ---------- */
export function BeforeAfter({ before, after, labels = ['Trước', 'Sau'], label }: { before: ReactNode; after: ReactNode; labels?: [string, string]; label: string }) {
  const [v, setV] = useState(50);
  return (
    <div className="ba">
      <div className="ba-frame">
        <div className="ba-layer">{before}</div>
        <div className="ba-layer" style={{ clipPath: `inset(0 0 0 ${v}%)` }}>{after}</div>
        <div className="ba-handle" style={{ left: `${v}%` }} aria-hidden><span>⟷</span></div>
        <span className="ba-tag ba-tag-l">{labels[0]}</span>
        <span className="ba-tag ba-tag-r">{labels[1]}</span>
        <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label={label} className="ba-range" />
      </div>
      <p className="ba-hint">Kéo thanh trượt để so sánh trước và sau.</p>
    </div>
  );
}

export function SoleRough() {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 400 200" className="ba-svg" role="img" aria-label="Đế gỗ trước khi mài: bề mặt thô, còn vết cưa và dằm gỗ">
      <defs>
        <filter id={`r${id}`}><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="4" /><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .38  0 0 0 0 .22  0 0 0 .55 0" /><feComposite in2="SourceGraphic" operator="in" /></filter>
      </defs>
      <rect width="400" height="200" fill="#F6E9EF" />
      <path d={SOLE} fill="#D9B48A" />
      <path d={SOLE} filter={`url(#r${id})`} fill="#000" />
      <g stroke="#8E6844" strokeOpacity=".55" strokeWidth="1.4">
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${60 + i * 21} 92 l-8 38`} />)}
      </g>
      <g fill="#C49A6C">
        <path d="M120 88 l6 -9 l3 9z" /><path d="M236 84 l5 -8 l4 8z" /><path d="M334 120 l9 4 l-9 3z" /><path d="M300 170 l5 8 l4 -8z" />
      </g>
    </svg>
  );
}
export function SoleSmooth({ glossy = false }: { glossy?: boolean }) {
  const id = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 400 200" className="ba-svg" role="img" aria-label={glossy ? 'Đế gỗ sau khi sơn bóng: vân gỗ bừng sáng, bề mặt phản chiếu' : 'Đế gỗ sau khi mài nhẵn: bề mặt mịn, vân gỗ rõ nét'}>
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={glossy ? '#F3CC9C' : '#EED1AE'} />
          <stop offset="1" stopColor={glossy ? '#D9A36C' : '#DDB68A'} />
        </linearGradient>
        <linearGradient id={`h${id}`} x1="0" x2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#fff" stopOpacity=".85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width="400" height="200" fill="#F6E9EF" />
      {glossy && <ellipse cx="200" cy="186" rx="170" ry="8" fill="#0B2140" fillOpacity=".08" />}
      <path d={SOLE} fill={`url(#g${id})`} />
      <Grain op={glossy ? 0.55 : 0.4} />
      {glossy && (
        <>
          <path d="M70 96 L300 88" stroke={`url(#h${id})`} strokeWidth="6" strokeLinecap="round" />
          <path d="M300 136 L310 166" stroke="#fff" strokeOpacity=".6" strokeWidth="4" strokeLinecap="round" />
          <g fill="#fff"><path d="M330 60 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z" /><path d="M96 66 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2z" /></g>
        </>
      )}
      <path d={SOLE_TOP} fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
    </svg>
  );
}
function SoleMatte() {
  return (
    <svg viewBox="0 0 400 200" className="ba-svg" role="img" aria-label="Đế gỗ mộc trước khi sơn: màu gỗ nhạt, bề mặt mờ">
      <rect width="400" height="200" fill="#F6E9EF" />
      <path d={SOLE} fill="#E6CCAE" />
      <Grain op={0.22} />
    </svg>
  );
}

/* ---------- Minh hoạ các trạng thái biến đổi ---------- */
function StateArt({ id, i }: { id: ProcessStep['id']; i: number }) {
  const bg = <rect width="400" height="200" rx="16" fill="#FDEEF6" />;
  let art: ReactNode = null;
  if (id === 'chon-go') {
    art = i === 0 ? (
      <g><rect x="80" y="70" width="230" height="70" rx="35" fill="#E3BF93" /><ellipse cx="310" cy="105" rx="26" ry="35" fill="#F2D7B5" stroke="#B98B5E" strokeWidth="2" /><circle cx="310" cy="105" r="14" fill="none" stroke="#B98B5E" strokeWidth="1.5" /><circle cx="310" cy="105" r="5" fill="#B98B5E" /></g>
    ) : (
      <g>
        {[70, 170, 270].map((x, k) => (<g key={x}><rect x={x} y={86 + (k % 2) * 6} width="70" height="44" rx="6" fill="#E3BF93" stroke="#B98B5E" strokeWidth="1.5" /><path d={`M${x + 8} ${100 + (k % 2) * 6} h54`} stroke="#B98B5E" strokeOpacity=".5" /></g>))}
        {i === 2 && (<g><circle cx="340" cy="44" r="18" fill="#B7FDD5" stroke="#3FD1CD" strokeWidth="3" />{Array.from({ length: 8 }).map((_, k) => { const a = (k * Math.PI) / 4; return <path key={k} d={`M${340 + 26 * Math.cos(a)} ${44 + 26 * Math.sin(a)} l${8 * Math.cos(a)} ${8 * Math.sin(a)}`} stroke="#3FD1CD" strokeWidth="3" strokeLinecap="round" />; })}<path d="M40 150 H360" stroke="#E95DA2" strokeOpacity=".4" strokeWidth="3" /></g>)}
      </g>
    );
  } else if (id === 'tao-hinh') {
    art = (
      <g>
        <rect x="24" y="76" width="352" height="100" rx="4" fill={i === 2 ? 'none' : '#E3BF93'} stroke="#B98B5E" strokeWidth="1.5" strokeDasharray={i === 2 ? '6 6' : undefined} strokeOpacity={i === 2 ? 0.4 : 1} />
        {i >= 1 && <path d={SOLE} fill={i === 2 ? '#E3BF93' : 'none'} stroke="#0B2140" strokeWidth="2.4" strokeDasharray={i === 1 ? '8 6' : undefined} />}
        {i === 2 && <Grain />}
      </g>
    );
  } else if (id === 'tao-quai') {
    art = i === 0 ? (
      <g><rect x="90" y="50" width="220" height="110" rx="8" fill="#ED2E8F" />{Array.from({ length: 6 }).map((_, k) => <path key={k} d={`M${100 + k * 36} 60 q14 20 0 40 q-14 20 0 40`} fill="none" stroke="#B7FDD5" strokeOpacity=".7" strokeWidth="3" />)}</g>
    ) : i === 1 ? (
      <g><path d="M70 120 Q200 40 330 120 L330 150 Q200 70 70 150 Z" fill="#ED2E8F" /><path d="M70 120 Q200 40 330 120 M70 150 Q200 70 330 150" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="6 5" /></g>
    ) : (
      <g><path d={SOLE} fill="#E3BF93" /><path d="M150 104 C160 30 250 26 262 100" fill="none" stroke="#ED2E8F" strokeWidth="26" strokeLinecap="butt" /><path d="M150 104 C160 30 250 26 262 100" fill="none" stroke="#fff" strokeWidth="1.6" strokeDasharray="5 5" /><path d="M120 92 C150 60 200 50 280 70" fill="none" stroke="#0B2140" strokeOpacity=".25" strokeDasharray="4 6" strokeWidth="2" /></g>
    );
  } else if (id === 'mai-nhan' || id === 'son-bong') {
    const fill = id === 'son-bong' ? ['#E6CCAE', '#E3BC8E', '#D9A36C'][i] : ['#D9B48A', '#DDB68A', '#EED1AE'][i];
    art = (<g><path d={SOLE} fill={fill} /><Grain op={0.25 + i * 0.12} />{id === 'son-bong' && i === 2 && <path d="M70 96 L300 88" stroke="#fff" strokeOpacity=".8" strokeWidth="5" strokeLinecap="round" />}</g>);
  } else {
    art = (<g transform={i === 0 ? '' : 'rotate(-14 200 110)'}><path d={SOLE} fill="#E3BF93" /><rect x="150" y="92" width="112" height="28" fill="#ED2E8F" />{i >= 1 && [168, 192, 218, 242].map((x) => <circle key={x} cx={x} cy={106} r="4.5" fill="#0B2140" />)}</g>);
  }
  return <svg viewBox="0 0 400 200" className="state-svg" role="img" aria-hidden>{bg}{art}</svg>;
}

export function StateStepper({ step }: { step: ProcessStep }) {
  const [i, setI] = useState(0);
  return (
    <div className="states">
      <StateArt id={step.id} i={i} />
      <ol className="states-list">
        {step.states.map((s, k) => (
          <li key={s}>
            <button className={k === i ? 'on' : ''} onClick={() => { setI(k); sfx.pop(); }} aria-pressed={k === i}><b>{k + 1}</b>{s}</button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ProcessInteraction({ step }: { step: ProcessStep }) {
  if (step.interaction === 'sand') return <BeforeAfter label="So sánh trước và sau khi mài nhẵn" labels={['Trước khi mài', 'Sau khi mài']} before={<SoleRough />} after={<SoleSmooth />} />;
  if (step.interaction === 'lacquer') return <BeforeAfter label="So sánh trước và sau khi sơn bóng" labels={['Gỗ mộc', 'Đã sơn bóng']} before={<SoleMatte />} after={<SoleSmooth glossy />} />;
  if (step.interaction === 'nail') return <NailingSim />;
  return null;
}

/* ---------- Mô phỏng đóng guốc ---------- */
const NAILS_X = [172, 196, 222, 246];
export function NailingSim() {
  const [side, setSide] = useState<0 | 1>(0);
  const [done, setDone] = useState<boolean[]>(Array(8).fill(false));
  const [hit, setHit] = useState<number | null>(null);
  const count = done.filter(Boolean).length;
  const complete = count === 8;

  const strike = (k: number) => {
    const idx = side * 4 + k;
    if (done[idx] || hit !== null) return;
    setHit(idx);
    sfx.hammer();
    window.setTimeout(() => {
      setDone((d) => {
        const n = d.slice(); n[idx] = true;
        if (n.every(Boolean)) window.setTimeout(() => sfx.success(), 200);
        return n;
      });
      setHit(null);
    }, 320);
  };
  const sideDone = done.slice(side * 4, side * 4 + 4).every(Boolean);
  const hitK = hit !== null && Math.floor(hit / 4) === side ? hit % 4 : null;

  return (
    <div className="nail-sim">
      <div className="nail-tabs" role="tablist" aria-label="Chọn bên hông đế">
        {(['Hông trái', 'Hông phải'] as const).map((t, s) => (
          <button key={t} role="tab" aria-selected={side === s} className={side === s ? 'on' : ''} onClick={() => { setSide(s as 0 | 1); sfx.pop(); }}>
            {t} <small>{done.slice(s * 4, s * 4 + 4).filter(Boolean).length}/4</small>
          </button>
        ))}
      </div>
      <svg viewBox="0 0 420 240" className="nail-svg" role="group" aria-label={`Guốc lật nghiêng, ${side ? 'hông phải' : 'hông trái'} hướng lên. Đã đóng ${count}/8 đinh.`}>
        <rect width="420" height="240" rx="18" fill="#FDEEF6" />
        <path d="M20 214 H400" stroke="#E95DA2" strokeOpacity=".35" strokeWidth="3" />
        <g transform={`translate(10 44) rotate(-14 200 110) ${side ? 'translate(400 0) scale(-1 1)' : ''}`}>
          <ellipse cx="200" cy="182" rx="170" ry="10" fill="#0B2140" fillOpacity=".08" />
          <path d={SOLE} fill="#E8C49A" />
          <Grain op={0.35} />
          {/* Quai ngang ôm qua mu bàn chân (phía xa mờ) */}
          <path d="M150 96 C160 24 250 20 262 92" fill="none" stroke="#B8166C" strokeOpacity=".55" strokeWidth="24" />
          <path d="M150 96 C160 24 250 20 262 92" fill="none" stroke="#ED2E8F" strokeWidth="18" />
          <path d="M150 96 C160 24 250 20 262 92" fill="none" stroke="#B7FDD5" strokeOpacity=".7" strokeWidth="1.6" strokeDasharray="5 5" />
          {/* Đầu quai gấp xuống hông đế */}
          <path d="M150 88 L262 84 L264 122 L152 126 Z" fill="#ED2E8F" />
          <path d="M154 92 L258 88 M156 120 L260 117" stroke="#fff" strokeOpacity=".6" strokeWidth="1.4" strokeDasharray="4 4" />
          {NAILS_X.map((x, k) => {
            const idx = side * 4 + k; const isDone = done[idx];
            return (
              <g key={k} className={`nail ${isDone ? 'is-done' : ''}`} onClick={() => strike(k)} role="button" tabIndex={0} aria-label={`Đinh ${k + 1} ${side ? 'hông phải' : 'hông trái'}${isDone ? ' – đã đóng' : ''}`}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); strike(k); } }}>
                <circle cx={x} cy={105} r="13" fill="transparent" />
                {!isDone && <circle cx={x} cy={105} r="11" fill="none" stroke="#3FD1CD" strokeWidth="2" className="nail-ring" />}
                {!isDone && <path d={`M${x} ${105} l0 -16`} stroke="#5C6B80" strokeWidth="2.4" strokeLinecap="round" />}
                <circle cx={x} cy={isDone ? 105 : 89} r={isDone ? 4.2 : 5.5} fill={isDone ? '#0B2140' : '#8A97A8'} stroke="#fff" strokeWidth="1" />
              </g>
            );
          })}
          {hitK !== null && (
            <g className="hammer">
              <path d={`M${NAILS_X[hitK] + 4} ${70} L${NAILS_X[hitK] + 60} 20`} stroke="#0B2140" strokeWidth="7" strokeLinecap="round" />
              <rect x={NAILS_X[hitK] - 14} y={60} width="34" height="18" rx="3" transform={`rotate(-41 ${NAILS_X[hitK] + 3} 69)`} fill="#13305A" />
            </g>
          )}
        </g>
      </svg>
      <p className="nail-status" aria-live="polite">
        {complete
          ? 'Hoàn thành! Quai đã được cố định chắc chắn vào hai bên hông đế – bốn đinh mỗi bên.'
          : sideDone ? `Xong ${side ? 'hông phải' : 'hông trái'}! Lật guốc sang bên còn lại để đóng tiếp.` : `Chạm vào từng vị trí đinh trên đầu quai để đóng. Đã đóng ${count}/8 đinh.`}
      </p>
      <div className="nail-actions">
        {sideDone && !complete && <button className="btn btn-sm btn-teal" onClick={() => { setSide(side ? 0 : 1); sfx.pop(); }}>Lật guốc sang bên kia</button>}
        {count > 0 && <button className="btn btn-sm btn-ghost" onClick={() => { setDone(Array(8).fill(false)); setSide(0); }}>Làm lại</button>}
      </div>
    </div>
  );
}
