/**
 * Dữ liệu Mộc Studio 360° — 3 dáng guốc thật (Xuồng / Gót thấp / Gót cao) với 6 góc xoay 360° + góc Quai Trong.
 * Hệ toạ độ logic của canvas: 1000 × 700.
 */
export type GroupId = 'denim' | 'bedazzled' | 'coquette';
export type ClogShapeId = 'xuong' | 'thap' | 'cao';
export type StudioViewKey = 'quai-trong' | '0' | '1' | '2' | '3' | '4' | '5';

export const STAGE_W = 1000;
export const STAGE_H = 700;
export const QUAI_TRONG_SRC = '/assets/studio/clogs/quai-trong.webp';

export const ANGLE_KEYS: StudioViewKey[] = ['0', '1', '2', '3', '4', '5'];
export const ANGLE_DEG: Record<StudioViewKey, string> = {
  'quai-trong': 'Quai trong',
  '0': '0°',
  '1': '60°',
  '2': '120°',
  '3': '180°',
  '4': '240°',
  '5': '300°',
};
export const ANGLE_NAMES: Record<StudioViewKey, string> = {
  'quai-trong': 'Góc Quai Trong',
  '0': 'Góc 0° · Chéo trước',
  '1': 'Góc 60° · Bên hông',
  '2': 'Góc 120° · Chéo sau',
  '3': 'Góc 180° · Phía sau',
  '4': 'Góc 240° · Hông đối diện',
  '5': 'Góc 300° · Chéo đối diện',
};

export interface ClogShape {
  id: ClogShapeId;
  name: string;
  note: string;
  thumb: string;
  angles: string[];
}

export const SHAPES: ClogShape[] = [
  {
    id: 'xuong',
    name: 'Guốc xuồng',
    note: 'Đế xuồng liền mạch, vững chãi và hiện đại.',
    thumb: '/assets/studio/clogs/xuong-1.webp',
    angles: [0, 1, 2, 3, 4, 5].map((i) => `/assets/studio/clogs/xuong-${i}.webp`),
  },
  {
    id: 'thap',
    name: 'Guốc gót thấp',
    note: 'Đế thấp êm ái, gọn nhẹ cho nhịp sống hằng ngày.',
    thumb: '/assets/studio/clogs/thap-1.webp',
    angles: [0, 1, 2, 3, 4, 5].map((i) => `/assets/studio/clogs/thap-${i}.webp`),
  },
  {
    id: 'cao',
    name: 'Guốc gót cao',
    note: 'Đế cong thanh thoát, gót cao cho dáng đi uyển chuyển.',
    thumb: '/assets/studio/clogs/cao-1.webp',
    angles: [0, 1, 2, 3, 4, 5].map((i) => `/assets/studio/clogs/cao-${i}.webp`),
  },
];

export function clogImageFor(shape: ClogShapeId, view: StudioViewKey): string {
  if (view === 'quai-trong') return QUAI_TRONG_SRC;
  const s = SHAPES.find((x) => x.id === shape) ?? SHAPES[0];
  return s.angles[Number(view)] ?? s.angles[0];
}

export const ALL_CLOG_SRCS = [
  QUAI_TRONG_SRC,
  ...SHAPES.flatMap((s) => s.angles),
];

export const STRAP_COLORS = [
  { hex: 'none', name: 'Quai gốc' },
  { hex: '#ED2E8F', name: 'Hồng Mộc' },
  { hex: '#E95DA2', name: 'Hồng phấn đậm' },
  { hex: '#F6B3D5', name: 'Hồng sen' },
  { hex: '#FBD7E9', name: 'Hồng sữa' },
  { hex: '#3FD1CD', name: 'Ngọc lam' },
  { hex: '#C5F2F0', name: 'Ngọc nhạt' },
  { hex: '#B7FDD5', name: 'Bạc hà' },
  { hex: '#0B2140', name: 'Xanh đêm' },
  { hex: '#F5F5F5', name: 'Trắng ngà' },
];

export interface StrapMaterial { id: string; name: string; group?: GroupId; tex?: string; }
export const MATERIALS: StrapMaterial[] = [
  { id: 'tron', name: 'Nguyên bản' },
  { id: 'satin', name: 'Ánh satin', group: 'coquette' },
  { id: 'lace', name: 'Họa tiết ren', group: 'coquette' },
  { id: 'opal', name: 'Nhũ Opal', group: 'bedazzled', tex: '/assets/studio/tex/opal.webp' },
  { id: 'denim-sky', name: 'Denim xanh nhạt', group: 'denim', tex: '/assets/studio/tex/denim-sky.webp' },
  { id: 'denim-light', name: 'Denim bạc màu', group: 'denim', tex: '/assets/studio/tex/denim-light.webp' },
  { id: 'denim-royal', name: 'Denim xanh hoàng gia', group: 'denim', tex: '/assets/studio/tex/denim-royal.webp' },
  { id: 'denim-dark', name: 'Denim xanh đậm', group: 'denim', tex: '/assets/studio/tex/denim-dark.webp' },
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
  family: string;
  w: number; h: number;
  type: 'patch' | 'photo' | 'vector';
  shape?: PatchShape; tex?: string;
  src?: string; clip?: ClipShape; box?: [number, number, number, number];
  vector?: VectorKind; color?: string;
}

const T = '/assets/studio/tex/';
const S = '/assets/studio/stickers/';
export const ACCESSORIES: AccessoryDef[] = [
  // DENIM
  { key: 'patch-heart', group: 'denim', family: 'Patch denim', label: 'Patch trái tim', type: 'patch', shape: 'heart', tex: T + 'denim-light.webp', w: 110, h: 100 },
  { key: 'patch-cloud', group: 'denim', family: 'Patch denim', label: 'Patch đám mây', type: 'patch', shape: 'cloud', tex: T + 'denim-sky.webp', w: 130, h: 84 },
  { key: 'patch-star', group: 'denim', family: 'Patch denim', label: 'Patch ngôi sao', type: 'patch', shape: 'star', tex: T + 'denim-royal.webp', w: 110, h: 106 },
  { key: 'patch-circle', group: 'denim', family: 'Vải denim', label: 'Miếng denim tròn', type: 'patch', shape: 'circle', tex: T + 'denim-dark.webp', w: 92, h: 92 },
  { key: 'patch-pocket', group: 'denim', family: 'Vải denim', label: 'Miếng denim túi', type: 'patch', shape: 'pocket', tex: T + 'denim-black.webp', w: 100, h: 112 },
  { key: 'star-charm', group: 'denim', family: 'Charm ngôi sao', label: 'Charm sao đá hồng', type: 'photo', src: S + 'star-pink-raw.webp', clip: 'star', box: [0.07, 0.08, 0.95, 0.93], w: 76, h: 76 },
  { key: 'star-charm-2', group: 'denim', family: 'Charm ngôi sao', label: 'Charm sao viền đá', type: 'photo', src: S + 'star-pink-raw2.webp', clip: 'star', box: [0.1, 0.12, 0.98, 0.98], w: 66, h: 66 },
  { key: 'stud', group: 'denim', family: 'Charm ngôi sao', label: 'Đinh tán sao bạc', type: 'vector', vector: 'stud', w: 52, h: 52 },

  // BEDAZZLED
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

  // COQUETTE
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

export const GROUP_PAINT_NOTE: Record<GroupId, string> = {
  denim: 'Bộ Denim có set màu acrylic pastel + cọ vẽ — chuyển sang tab “Cọ vẽ” để tô họa tiết.',
  bedazzled: 'Bộ Bedazzled có set màu acrylic nhũ + cọ — thử cọ “Acrylic nhũ” hoặc “Nhũ Opal”.',
  coquette: 'Bộ Coquette có set màu acrylic pastel — thử tô điểm trái tim, chấm bi pastel.',
};

/* ---------------- Mô hình thiết kế (v2: đa góc 360° + Quai Trong) ---------------- */
export interface StudioItem {
  id: string;
  kind: string;
  src?: string;
  shape?: string;
  x: number; y: number;
  scale: number;
  rotation: number;
  z: number;
}

export interface StudioViewData {
  items: StudioItem[];
  paint: string | null;
}

export interface StudioScene {
  v: 2;
  shape: ClogShapeId;
  view: StudioViewKey;
  strapColor: string;
  strapMaterial: string;
  views: Partial<Record<StudioViewKey, StudioViewData>>;
  paintGroups: Partial<Record<GroupId, number>>;
}

export const EMPTY_VIEW: StudioViewData = { items: [], paint: null };

export const DEFAULT_SCENE: StudioScene = {
  v: 2,
  shape: 'xuong',
  view: 'quai-trong',
  strapColor: 'none',
  strapMaterial: 'tron',
  views: {},
  paintGroups: {},
};

export function viewDataOf(scene: StudioScene, key: StudioViewKey = scene.view): StudioViewData {
  return scene.views[key] ?? EMPTY_VIEW;
}
