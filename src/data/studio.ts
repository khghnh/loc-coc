/**
 * Dữ liệu Mộc Studio — dáng guốc, màu/chất liệu quai, phụ kiện theo 3 bộ DIY.
 * Hệ toạ độ logic của canvas: 1000 × 700. Dáng guốc vẽ ở góc nhìn nghiêng 3/4.
 * Phụ kiện bám theo thành phần trong tài liệu “BỘ DIY (3)”.
 */
export type GroupId = 'denim' | 'bedazzled' | 'coquette';
export const STAGE_W = 1000;
export const STAGE_H = 700;

export interface ClogShape {
  id: string;
  name: string;
  note: string;
  top: string;     // mặt đế (lòng guốc)
  side: string;    // thân đế + gót
  strap: string;   // mặt ngoài quai
  lining: string;  // lòng quai nhìn qua khe chân
  nails: [number, number][]; // 4 đinh phía ngoài (4 đinh phía trong bị che)
}

export const SHAPES: ClogShape[] = [
  {
    id: 'got-vuong',
    name: 'Gót vuông vừa',
    note: 'Mẫu đế trong bộ DIY — eo thon, gót vuông vững chãi.',
    top: 'M110 360 C108 312 170 290 260 288 C360 286 430 306 520 304 C620 300 720 282 820 290 C880 296 905 325 893 352 C882 378 850 388 820 390 C720 398 620 390 520 392 C430 394 360 412 260 414 C170 416 112 400 110 360 Z',
    side: 'M110 360 C112 400 170 416 260 414 C360 412 430 394 520 392 C620 390 720 398 820 390 C850 388 882 378 893 352 L893 516 C893 526 886 530 878 530 L652 530 C642 530 638 526 636 516 C626 478 600 460 556 458 L300 464 C200 468 130 454 116 422 C112 408 110 384 110 360 Z',
    strap: 'M196 410 C232 334 300 256 398 226 C452 210 502 214 526 236 C546 266 552 330 546 394 C440 396 300 410 196 410 Z',
    lining: 'M526 236 C556 244 574 272 580 302 L548 304 C548 280 542 254 526 236 Z',
    nails: [[238, 428], [330, 422], [428, 410], [522, 404]],
  },
  {
    id: 'tam-ban',
    name: 'Đế thấp tam bản',
    note: 'Đế bằng, thành thẳng — dáng guốc tam bản quen thuộc.',
    top: 'M110 360 C108 314 160 296 240 296 L820 290 C880 290 905 322 895 350 C885 378 850 392 820 392 L240 410 C160 412 112 400 110 360 Z',
    side: 'M110 360 C112 400 160 412 240 410 L820 392 C850 392 885 378 895 350 L895 424 C895 444 878 456 850 456 L240 474 C160 476 114 460 110 424 Z',
    strap: 'M196 408 C232 334 300 262 398 234 C452 220 502 222 526 244 C546 272 552 330 546 400 C440 402 300 408 196 408 Z',
    lining: 'M526 244 C556 252 574 278 580 304 L548 304 C548 284 542 262 526 244 Z',
    nails: [[238, 424], [330, 421], [428, 418], [522, 414]],
  },
  {
    id: 'got-cao',
    name: 'Gót cao thanh thoát',
    note: 'Eo đế mảnh, gót cao vút cho dáng đi uyển chuyển.',
    top: 'M110 360 C108 314 170 292 260 290 C360 288 440 312 530 308 C630 302 720 280 820 290 C880 296 905 325 893 352 C882 378 850 388 820 390 C720 398 630 384 530 386 C440 388 360 412 260 414 C170 416 112 400 110 360 Z',
    side: 'M110 360 C112 400 170 416 260 414 C360 412 440 388 530 386 C630 384 720 398 820 390 C850 388 882 378 893 352 L874 600 C873 610 866 614 858 614 L796 614 C788 614 784 610 782 600 C768 530 730 478 650 458 C570 444 420 458 300 464 C200 468 130 454 116 422 C112 408 110 384 110 360 Z',
    strap: 'M196 410 C232 334 300 256 398 226 C452 210 502 214 526 236 C546 266 552 330 546 390 C440 392 300 410 196 410 Z',
    lining: 'M526 236 C556 244 574 272 580 302 L548 304 C548 280 542 254 526 236 Z',
    nails: [[238, 428], [330, 422], [428, 408], [522, 400]],
  },
];
/** Dịch toàn bộ dáng guốc lên để cân giữa khung */
export const SHAPE_OFFSET_Y = -40;

export const STRAP_COLORS = [
  { hex: '#ED2E8F', name: 'Hồng Mộc' },
  { hex: '#E95DA2', name: 'Hồng phấn đậm' },
  { hex: '#F6B3D5', name: 'Hồng sen' },
  { hex: '#FBD7E9', name: 'Hồng sữa' },
  { hex: '#3FD1CD', name: 'Ngọc lam' },
  { hex: '#C5F2F0', name: 'Ngọc nhạt' },
  { hex: '#B7FDD5', name: 'Bạc hà' },
  { hex: '#0B2140', name: 'Xanh đêm' },
  { hex: '#2A4670', name: 'Xanh đêm nhạt' },
  { hex: '#F5F5F5', name: 'Trắng ngà' },
];

export interface StrapMaterial { id: string; name: string; group?: GroupId; tex?: string; }
export const MATERIALS: StrapMaterial[] = [
  { id: 'tron', name: 'Vải trơn' },
  { id: 'satin', name: 'Lụa satin', group: 'coquette' },
  { id: 'lace', name: 'Phủ ren', group: 'coquette' },
  { id: 'opal', name: 'Nhũ Opal', group: 'bedazzled', tex: '/assets/studio/tex/opal.webp' },
  { id: 'denim-sky', name: 'Denim xanh nhạt', group: 'denim', tex: '/assets/studio/tex/denim-sky.webp' },
  { id: 'denim-light', name: 'Denim bạc màu', group: 'denim', tex: '/assets/studio/tex/denim-light.webp' },
  { id: 'denim-royal', name: 'Denim xanh hoàng gia', group: 'denim', tex: '/assets/studio/tex/denim-royal.webp' },
  { id: 'denim-dark', name: 'Denim xanh đậm', group: 'denim', tex: '/assets/studio/tex/denim-dark.webp' },
  { id: 'denim-black', name: 'Denim đen', group: 'denim', tex: '/assets/studio/tex/denim-black.webp' },
];

export const SOLE_FINISHES = [
  { id: 'moc', name: 'Mộc tự nhiên', note: 'Giữ vân gỗ nguyên bản' },
  { id: 'son-mai', name: 'Sơn mài xanh đêm', note: 'Gợi nét sơn mài Bình Dương' },
  { id: 'son-hong', name: 'Sơn bóng hồng sữa', note: 'Ngọt ngào, hiện đại' },
];

export type BrushId = 'acrylic' | 'shimmer' | 'opal';
export const BRUSHES: { id: BrushId; name: string; group: GroupId; note: string }[] = [
  { id: 'acrylic', name: 'Acrylic pastel', group: 'coquette', note: 'Màu phủ mịn' },
  { id: 'shimmer', name: 'Acrylic nhũ', group: 'bedazzled', note: 'Ánh kim lấp lánh' },
  { id: 'opal', name: 'Nhũ Opal', group: 'bedazzled', note: 'Ánh cầu vồng' },
];
export const PAINT_COLORS = ['#FBD7E9', '#F6B3D5', '#E95DA2', '#ED2E8F', '#C5F2F0', '#3FD1CD', '#B7FDD5', '#F5F5F5', '#2A4670', '#0B2140'];

/* ---------------- Phụ kiện ---------------- */
export type ClipShape = 'star' | 'ellipse' | 'heart' | 'rrect' | 'circle';
export type PatchShape = 'heart' | 'cloud' | 'star' | 'circle' | 'pocket';
export type VectorKind = 'bow' | 'pearl' | 'pearl-row' | 'sparkle' | 'stud' | 'crystal-row' | 'flower' | 'ribbon-lace' | 'ribbon-satin' | 'opal-flakes';

export interface AccessoryDef {
  key: string;
  group: GroupId;
  label: string;
  /** nhóm con hiển thị theo tài liệu bộ DIY */
  family: string;
  w: number; h: number; // kích thước gốc theo toạ độ logic
  type: 'patch' | 'photo' | 'vector';
  shape?: PatchShape; tex?: string;
  src?: string; clip?: ClipShape; box?: [number, number, number, number];
  vector?: VectorKind; color?: string;
}

const T = '/assets/studio/tex/';
const S = '/assets/studio/stickers/';
export const ACCESSORIES: AccessoryDef[] = [
  // DENIM — vải denim, patch, charm sao (acrylic pastel ở tab Cọ vẽ)
  { key: 'patch-heart', group: 'denim', family: 'Patch denim', label: 'Patch trái tim', type: 'patch', shape: 'heart', tex: T + 'denim-light.webp', w: 110, h: 100 },
  { key: 'patch-cloud', group: 'denim', family: 'Patch denim', label: 'Patch đám mây', type: 'patch', shape: 'cloud', tex: T + 'denim-sky.webp', w: 130, h: 84 },
  { key: 'patch-star', group: 'denim', family: 'Patch denim', label: 'Patch ngôi sao', type: 'patch', shape: 'star', tex: T + 'denim-royal.webp', w: 110, h: 106 },
  { key: 'patch-circle', group: 'denim', family: 'Vải denim', label: 'Miếng denim tròn', type: 'patch', shape: 'circle', tex: T + 'denim-dark.webp', w: 92, h: 92 },
  { key: 'patch-pocket', group: 'denim', family: 'Vải denim', label: 'Miếng denim túi', type: 'patch', shape: 'pocket', tex: T + 'denim-black.webp', w: 100, h: 112 },
  { key: 'star-charm', group: 'denim', family: 'Charm ngôi sao', label: 'Charm sao đá hồng', type: 'photo', src: S + 'star-pink-raw.webp', clip: 'star', box: [0.07, 0.08, 0.95, 0.93], w: 76, h: 76 },
  { key: 'star-charm-2', group: 'denim', family: 'Charm ngôi sao', label: 'Charm sao viền đá', type: 'photo', src: S + 'star-pink-raw2.webp', clip: 'star', box: [0.1, 0.12, 0.98, 0.98], w: 66, h: 66 },
  { key: 'stud', group: 'denim', family: 'Charm ngôi sao', label: 'Đinh tán sao bạc', type: 'vector', vector: 'stud', w: 52, h: 52 },

  // BEDAZZLED — sticker đính đá, nhũ Opal, chi tiết lấp lánh (acrylic nhũ ở tab Cọ vẽ)
  { key: 'gem-oval', group: 'bedazzled', family: 'Sticker đính đá', label: 'Đá oval hồng', type: 'photo', src: S + 'gem-oval.webp', clip: 'ellipse', box: [0.24, 0.12, 0.81, 0.8], w: 54, h: 62 },
  { key: 'gem-square', group: 'bedazzled', family: 'Sticker đính đá', label: 'Đá vuông', type: 'photo', src: S + 'gem-square.webp', clip: 'rrect', box: [0.16, 0.13, 0.73, 0.75], w: 50, h: 52 },
  { key: 'heart-gem', group: 'bedazzled', family: 'Sticker đính đá', label: 'Đá tim tím hồng', type: 'photo', src: S + 'heart-gem.webp', clip: 'heart', box: [0.15, 0.1, 0.8, 0.76], w: 60, h: 54 },
  { key: 'heart-gem-pink', group: 'bedazzled', family: 'Sticker đính đá', label: 'Đá tim hồng', type: 'photo', src: S + 'heart-gem-pink.webp', clip: 'heart', box: [0.13, 0.08, 0.78, 0.76], w: 60, h: 54 },
  { key: 'heart-gem-frame', group: 'bedazzled', family: 'Sticker đính đá', label: 'Tim viền pha lê', type: 'photo', src: S + 'heart-gem-frame.webp', clip: 'heart', box: [0.16, 0.13, 0.8, 0.8], w: 62, h: 58 },
  { key: 'crystal-row', group: 'bedazzled', family: 'Sticker đính đá', label: 'Dải đá pha lê', type: 'vector', vector: 'crystal-row', color: '#F6B3D5', w: 170, h: 34 },
  { key: 'opal-flakes', group: 'bedazzled', family: 'Nhũ Opal', label: 'Vảy nhũ Opal', type: 'vector', vector: 'opal-flakes', tex: T + 'opal.webp', w: 120, h: 90 },
  { key: 'sparkle-teal', group: 'bedazzled', family: 'Chi tiết lấp lánh', label: 'Lấp lánh ngọc', type: 'vector', vector: 'sparkle', color: '#3FD1CD', w: 64, h: 64 },
  { key: 'sparkle-pink', group: 'bedazzled', family: 'Chi tiết lấp lánh', label: 'Lấp lánh hồng', type: 'vector', vector: 'sparkle', color: '#ED2E8F', w: 52, h: 52 },
  { key: 'sparkle-white', group: 'bedazzled', family: 'Chi tiết lấp lánh', label: 'Lấp lánh bạc', type: 'vector', vector: 'sparkle', color: '#F5F5F5', w: 44, h: 44 },

  // COQUETTE — charm nơ, ruy băng, họa tiết nữ tính (acrylic pastel ở tab Cọ vẽ)
  { key: 'bow-pink', group: 'coquette', family: 'Charm nơ', label: 'Nơ hồng', type: 'vector', vector: 'bow', color: '#F6B3D5', w: 130, h: 96 },
  { key: 'bow-hot', group: 'coquette', family: 'Charm nơ', label: 'Nơ hồng Mộc', type: 'vector', vector: 'bow', color: '#ED2E8F', w: 120, h: 88 },
  { key: 'bow-cream', group: 'coquette', family: 'Charm nơ', label: 'Nơ trắng ngà', type: 'vector', vector: 'bow', color: '#F5F5F5', w: 110, h: 80 },
  { key: 'ribbon-lace', group: 'coquette', family: 'Ruy băng', label: 'Ruy băng ren', type: 'vector', vector: 'ribbon-lace', color: '#F5F5F5', w: 260, h: 40 },
  { key: 'ribbon-satin', group: 'coquette', family: 'Ruy băng', label: 'Ruy băng satin', type: 'vector', vector: 'ribbon-satin', color: '#FBD7E9', w: 260, h: 36 },
  { key: 'ribbon-teal', group: 'coquette', family: 'Ruy băng', label: 'Ruy băng ngọc', type: 'vector', vector: 'ribbon-satin', color: '#3FD1CD', w: 240, h: 32 },
  { key: 'pearl', group: 'coquette', family: 'Họa tiết nữ tính', label: 'Hạt ngọc trai', type: 'vector', vector: 'pearl', w: 40, h: 40 },
  { key: 'pearl-row', group: 'coquette', family: 'Họa tiết nữ tính', label: 'Chuỗi ngọc trai', type: 'vector', vector: 'pearl-row', w: 190, h: 40 },
  { key: 'flower', group: 'coquette', family: 'Họa tiết nữ tính', label: 'Hoa ngọc trai', type: 'vector', vector: 'flower', color: '#FBD7E9', w: 74, h: 74 },
  { key: 'heart-glass', group: 'coquette', family: 'Họa tiết nữ tính', label: 'Tim ngọc trai', type: 'photo', src: S + 'heart-glass.webp', clip: 'heart', box: [0.13, 0.1, 0.86, 0.86], w: 70, h: 62 },
];
export const accessoryByKey = (k: string) => ACCESSORIES.find((a) => a.key === k);

export const GROUPS: { id: GroupId; name: string; desc: string; families: string[]; slug: string; kit: string }[] = [
  { id: 'denim', name: 'Denim', desc: 'Cá tính · Phóng khoáng · Năng động', families: ['Vải denim', 'Patch denim', 'Charm ngôi sao'], slug: 'bo-diy-denim', kit: 'Bộ DIY Denim' },
  { id: 'bedazzled', name: 'Bedazzled', desc: 'Lấp lánh · Nổi bật', families: ['Sticker đính đá', 'Nhũ Opal', 'Chi tiết lấp lánh'], slug: 'bo-diy-bedazzled', kit: 'Bộ DIY Bedazzled' },
  { id: 'coquette', name: 'Coquette', desc: 'Ngọt ngào · Điệu đà', families: ['Charm nơ', 'Ruy băng', 'Họa tiết nữ tính'], slug: 'bo-diy-coquette', kit: 'Bộ DIY Coquette' },
];
/** Gợi ý màu acrylic đi kèm từng bộ (theo thành phần kit) */
export const GROUP_PAINT_NOTE: Record<GroupId, string> = {
  denim: 'Bộ Denim có set màu acrylic pastel + cọ vẽ — chuyển sang tab “Cọ vẽ” để tô họa tiết.',
  bedazzled: 'Bộ Bedazzled có set màu acrylic nhũ + cọ — thử cọ “Acrylic nhũ” hoặc “Nhũ Opal”.',
  coquette: 'Bộ Coquette có set màu acrylic pastel — thử tô điểm trái tim, chấm bi pastel.',
};

/* ---------------- Mô hình thiết kế ---------------- */
export interface StudioItem {
  id: string;
  kind: string;      // key trong ACCESSORIES
  src?: string;
  shape?: string;
  x: number; y: number;
  scale: number;
  rotation: number;  // radian
  z: number;
}
export interface StudioScene {
  v: 1;
  shape: string;
  strapColor: string;
  strapMaterial: string;
  sole: string;
  paint: string | null;           // dataURL lớp vẽ tay
  paintGroups: Partial<Record<GroupId, number>>;
  items: StudioItem[];
}
export const DEFAULT_SCENE: StudioScene = {
  v: 1, shape: 'got-vuong', strapColor: '#F6B3D5', strapMaterial: 'tron', sole: 'moc', paint: null, paintGroups: {}, items: [],
};
