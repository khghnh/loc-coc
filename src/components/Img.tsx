import { useState, type ImgHTMLAttributes } from 'react';

/** Ảnh có fallback placeholder thương hiệu — không bao giờ hiện biểu tượng ảnh lỗi */
export function Img({ src, alt, className = '', fallbackLabel, ...rest }: ImgHTMLAttributes<HTMLImageElement> & { fallbackLabel?: string }) {
  const [err, setErr] = useState(false);
  if (err || !src) {
    return (
      <div className={`ph ${className}`} role="img" aria-label={alt}>
        <div><small>Tài nguyên đang cập nhật</small>{fallbackLabel ?? alt}</div>
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} loading="lazy" decoding="async" onError={() => setErr(true)} {...rest} />;
}

/** Placeholder có chủ đích cho tài nguyên còn thiếu (video, ảnh lookbook…) */
export function AssetPlaceholder({ label, note, className = '', ratio = '16 / 9' }: { label: string; note?: string; className?: string; ratio?: string }) {
  return (
    <div className={`ph ${className}`} style={{ aspectRatio: ratio }} role="img" aria-label={label}>
      <div>
        <small>Tài nguyên sẽ được bổ sung</small>
        <strong style={{ display: 'block', fontSize: 18 }}>{label}</strong>
        {note && <span style={{ display: 'block', fontSize: 13, opacity: .75, marginTop: 6 }}>{note}</span>}
      </div>
    </div>
  );
}
