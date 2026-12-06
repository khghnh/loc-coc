/**
 * Triển lãm ảo “Mộc Giao Thời” (kế hoạch mô phỏng – tháng 10/2028).
 *
 * THAY ẢNH RENDER 3D: mỗi góc nhìn (`EXHIBITION_VIEWS`) có `image` + `isPlaceholder`.
 * Khi có ảnh phối cảnh thật (tỉ lệ 16:9), chỉ cần:
 *   1. đặt ảnh vào /public/assets/exhibition/walls/ (vd. goc-01.webp),
 *   2. đổi `image` sang đường dẫn mới và đặt `isPlaceholder: false`,
 *   3. chỉnh lại toạ độ hotspot (x, y = tâm, w, h = kích thước; đơn vị % theo khung ảnh) cho khớp vị trí thật.
 * Khi `isPlaceholder: true`, website vẽ thêm ảnh thu nhỏ tác phẩm lên khung tranh tại đúng vị trí hotspot.
 *
 * Tên tác giả & thứ hạng lấy theo poster “Công bố kết quả – Top 10 chung cuộc”.
 * Câu chuyện sáng tạo chỉ có cho Top 1–3 (poster câu chuyện); Top 4–10 để trống, không tự sáng tác.
 */

export type ViewId = 'goc-01' | 'goc-02' | 'goc-03' | 'goc-04' | 'goc-05' | 'goc-06' | 'san' | 'tran';

export interface Hotspot {
  id: string;
  kind: 'artwork' | 'process' | 'video' | 'info' | 'door';
  /** id tác phẩm / công đoạn / mục thông tin */
  ref: string;
  label: string;
  /** Tâm hotspot theo % chiều rộng / chiều cao khung ảnh */
  x: number;
  y: number;
  /** Kích thước vùng chạm (%), cũng là khung để vẽ ảnh thu nhỏ khi dùng ảnh tạm */
  w: number;
  h: number;
}

export interface ExhibitionView {
  id: ViewId;
  code: string;
  name: string;
  desc: string;
  /** Lời Lộc khi dẫn tour qua góc này */
  tip: string;
  image: string;
  isPlaceholder: boolean;
  hotspots: Hotspot[];
}

export interface Artwork {
  id: string;
  rank: number;
  rankLabel: string;
  author: string;
  /** Tên tác phẩm – chỉ có khi tài liệu ghi rõ */
  title?: string;
  inspiration?: string;
  meaning?: string;
  story?: string;
  poster: string;
  closeup: string;
  storyPoster?: string;
}

export interface ProcessStep {
  id: 'chon-go' | 'tao-hinh' | 'mai-nhan' | 'son-bong' | 'tao-quai' | 'dong-guoc';
  step: number;
  name: string;
  wall: ViewId;
  desc: string;
  materials: string[];
  /** Các trạng thái biến đổi của vật liệu qua công đoạn */
  states: string[];
  image?: { src: string; alt: string };
  interaction?: 'sand' | 'lacquer' | 'nail';
}

const A = '/assets/exhibition/artworks';
const pct = (cx: number, cy: number, w: number, h: number) => ({ x: (cx / 1600) * 100, y: (cy / 900) * 100, w: (w / 1600) * 100, h: (h / 900) * 100 });

export const ARTWORKS: Artwork[] = [
  {
    id: 'top01', rank: 1, rankLabel: 'Giải Nhất', author: 'Diễm Hương',
    title: 'Nét dịu dàng giữa hai thời đại',
    inspiration: 'Denim mang tinh thần trẻ trung, kết hợp cùng ngọc trai và nơ voan để thể hiện nét dịu dàng của người phụ nữ Việt.',
    meaning: 'Chúng ta hoàn toàn có thể tự do thể hiện cá tính mà vẫn giữ được bản sắc văn hóa của mình.',
    story: 'Với mình, nét đẹp truyền thống không nhất thiết phải được thể hiện theo cách truyền thống. Mình chọn denim để mang tinh thần trẻ trung vào đôi guốc mộc, kết hợp cùng ngọc trai và nơ voan để thể hiện nét dịu dàng của người phụ nữ Việt. Qua tác phẩm này, mình muốn gửi gắm một thông điệp: chúng ta hoàn toàn có thể tự do thể hiện cá tính mà vẫn giữ được bản sắc văn hóa của mình.',
    poster: `${A}/top01-poster.webp`, closeup: `${A}/top01-closeup.webp`, storyPoster: `${A}/top01-story.webp`,
  },
  {
    id: 'top02', rank: 2, rankLabel: 'Giải Nhì', author: 'Bảo Châu',
    title: 'Sắc màu của những chuyển động',
    inspiration: 'Những chuyển động của dòng nước và nhịp sống hiện đại – mềm mại, linh hoạt nhưng vẫn đậm chất Việt.',
    meaning: 'Kể lại câu chuyện về một nền văn hóa luôn vận động, hòa nhịp cùng thời đại nhưng vẫn giữ được tinh thần truyền thống.',
    story: 'Ý tưởng của mình đến từ những chuyển động của dòng nước và nhịp sống hiện đại – mềm mại, linh hoạt nhưng vẫn đậm chất Việt. Mình sử dụng các mảng màu uốn lượn như dòng chảy để tạo cảm giác tươi mới, rực rỡ cho đôi guốc mộc. Qua thiết kế này, mình muốn kể lại câu chuyện về một nền văn hóa luôn vận động, hòa nhịp cùng thời đại nhưng vẫn giữ được tinh thần truyền thống.',
    poster: `${A}/top02-poster.webp`, closeup: `${A}/top02-closeup.webp`, storyPoster: `${A}/top02-story.webp`,
  },
  {
    id: 'top03', rank: 3, rankLabel: 'Giải Ba', author: 'Thiên Kim',
    title: 'Hơi thở biển trong nét mộc Việt',
    inspiration: 'Vẻ đẹp phóng khoáng, cá tính – chất liệu denim kết hợp cùng các chi tiết thêu ấn tượng.',
    meaning: 'Một thiết kế vừa trẻ trung, vừa giữ trọn tinh thần thủ công truyền thống, mang đến cảm giác tự do, năng động nhưng vẫn đậm nét mộc Việt.',
    story: 'Lấy cảm hứng từ vẻ đẹp phóng khoáng cá tính, mình kết hợp chất liệu denim cùng các chi tiết thêu ấn tượng để tạo nên một thiết kế vừa trẻ trung, vừa giữ trọn tinh thần thủ công truyền thống. Mình mong đôi guốc này sẽ mang đến cảm giác tự do, năng động nhưng vẫn đậm nét mộc Việt.',
    poster: `${A}/top03-poster.webp`, closeup: `${A}/top03-closeup.webp`, storyPoster: `${A}/top03-story.webp`,
  },
  ...([['Minh Anh'], ['Hoàng Nam'], ['Ngọc Hân'], ['Gia Huy'], ['Thảo Vy'], ['Đức Minh'], ['Khánh Linh']] as const).map(([author], i) => {
    const n = i + 4; const id = `top${String(n).padStart(2, '0')}`;
    return { id, rank: n, rankLabel: `Top ${n}`, author, poster: `${A}/${id}-poster.webp`, closeup: `${A}/${id}-closeup.webp` } as Artwork;
  }),
];

export const PROCESS: ProcessStep[] = [
  {
    id: 'chon-go', step: 1, name: 'Chọn gỗ', wall: 'goc-06',
    desc: 'Gỗ xoan được ưu tiên vì nhẹ, bền, ít mối mọt và có vân đẹp – mỗi đôi mang một đường vân riêng. Trước đây thợ còn dùng gỗ mít, gỗ xoài. Những khúc gỗ được phơi đầy sân nắng trước khi lên khuôn.',
    materials: ['Khúc gỗ xoan', 'Cưa', 'Sân phơi nắng'],
    states: ['Khúc gỗ tròn', 'Cưa khúc', 'Phơi khô'],
    image: { src: '/assets/craft/wood-blanks.webp', alt: 'Những phôi gỗ guốc mộc chưa hoàn thiện' },
  },
  {
    id: 'tao-hinh', step: 2, name: 'Tạo hình', wall: 'goc-06',
    desc: 'Từ khúc gỗ, người thợ xẻ phôi rồi vẽ dáng, lọng mặt và cắt bụng để đôi guốc có hình dáng ôm chân – đế, gót và độ cong đều được tạo bằng tay.',
    materials: ['Phôi gỗ', 'Bút vẽ dáng', 'Cưa lọng', 'Đục'],
    states: ['Xẻ phôi', 'Vẽ dáng', 'Lọng mặt · cắt bụng'],
    image: { src: '/assets/craft/artisan.webp', alt: 'Nghệ nhân đang tạo hình guốc mộc' },
  },
  {
    id: 'mai-nhan', step: 3, name: 'Mài nhẵn', wall: 'goc-06',
    desc: 'Đế gỗ được mài thô, phơi khô rồi mài tinh để bề mặt mịn, không còn dằm gỗ, vân gỗ hiện lên rõ nét và êm chân khi mang.',
    materials: ['Giấy nhám thô', 'Giấy nhám mịn', 'Đế gỗ đã tạo hình'],
    states: ['Mài thô', 'Phơi khô', 'Mài tinh'],
    interaction: 'sand',
  },
  {
    id: 'son-bong', step: 4, name: 'Sơn bóng', wall: 'goc-05',
    desc: 'Lớp sơn phủ giúp bảo vệ gỗ và làm vân gỗ bừng sáng. Điểm khác biệt của guốc mộc Bình Dương là sự kết hợp giữa nghề mộc làm guốc với nghề sơn mài truyền thống nổi tiếng của đất Thủ.',
    materials: ['Sơn phủ', 'Cọ', 'Đế gỗ đã mài nhẵn'],
    states: ['Gỗ mộc', 'Phủ sơn', 'Hoàn thiện bóng'],
    interaction: 'lacquer',
  },
  {
    id: 'tao-quai', step: 5, name: 'Tạo quai', wall: 'goc-05',
    desc: 'Quai ngang được cắt từ vải gấm, viền mép và ướm theo mu bàn chân. Tại Mộc Giai Kỳ, quai gấm được đóng theo đúng số đo chân của bạn.',
    materials: ['Vải gấm', 'Kéo', 'Chỉ viền', 'Thước đo'],
    states: ['Chọn vải gấm', 'Cắt & viền quai', 'Ướm theo mu bàn chân'],
  },
  {
    id: 'dong-guoc', step: 6, name: 'Đóng guốc', wall: 'goc-05',
    desc: 'Guốc được lật nghiêng để đóng đinh xuống phần hông đế. Quai ngang ôm qua mu bàn chân, hai đầu quai cố định vào hai bên hông đế gỗ – bốn đinh ở mỗi bên, không đóng vào vị trí khác.',
    materials: ['Búa nhỏ', '8 cây đinh', 'Quai đã tạo hình', 'Đế gỗ hoàn thiện'],
    states: ['Lật nghiêng guốc', 'Đóng 4 đinh bên trái', 'Đóng 4 đinh bên phải'],
    interaction: 'nail',
  },
];

const W = '/assets/exhibition/walls';
export const EXHIBITION_VIEWS: ExhibitionView[] = [
  {
    id: 'goc-01', code: '01', name: 'Mộc Giao Thời', image: `${W}/goc-01.svg`, isPlaceholder: true,
    desc: 'Khu vực chính diện, trưng bày ba tác phẩm đạt giải cao nhất cuộc thi Custom Guốc Mộc “Nét Mộc Chất Riêng”.',
    tip: 'Đây là ba tác phẩm đạt giải cao nhất! Chạm vào từng đôi guốc để nghe câu chuyện của tác giả nha.',
    hotspots: [
      { id: 'h-top02', kind: 'artwork', ref: 'top02', label: 'Giải Nhì – Bảo Châu', ...pct(430, 390, 240, 240) },
      { id: 'h-top01', kind: 'artwork', ref: 'top01', label: 'Giải Nhất – Diễm Hương', ...pct(800, 360, 300, 300) },
      { id: 'h-top03', kind: 'artwork', ref: 'top03', label: 'Giải Ba – Thiên Kim', ...pct(1170, 390, 240, 240) },
    ],
  },
  {
    id: 'goc-02', code: '02', name: 'Nét Mộc Chất Riêng', image: `${W}/goc-02.svg`, isPlaceholder: true,
    desc: 'Trưng bày tác phẩm 04, 05, 06, 07 trong Top 10 chung cuộc.',
    tip: 'Mỗi đôi một cá tính – Top 4 đến Top 7 đang chờ bạn ở góc này.',
    hotspots: [380, 653, 947, 1220].map((cx, i) => {
      const a = ARTWORKS[3 + i];
      return { id: `h-${a.id}`, kind: 'artwork' as const, ref: a.id, label: `${a.rankLabel} – ${a.author}`, ...pct(cx, 380, 210, 210) };
    }),
  },
  {
    id: 'goc-03', code: '03', name: 'Sáng Tạo Trên Mộc', image: `${W}/goc-03.svg`, isPlaceholder: true,
    desc: 'Trưng bày tác phẩm 08, 09, 10 trong Top 10 chung cuộc.',
    tip: 'Từ bản vẽ digital art đến đôi guốc thật – cùng ngắm Top 8 đến Top 10 nhé.',
    hotspots: [470, 800, 1130].map((cx, i) => {
      const a = ARTWORKS[7 + i];
      return { id: `h-${a.id}`, kind: 'artwork' as const, ref: a.id, label: `${a.rankLabel} – ${a.author}`, ...pct(cx, 380, 250, 250) };
    }),
  },
  {
    id: 'goc-04', code: '04', name: 'Tiếp Nối Dấu Mộc', image: `${W}/goc-04.svg`, isPlaceholder: true,
    desc: 'Cửa ra vào, màn hình phóng sự và sứ mệnh thương hiệu Mộc Giai Kỳ.',
    tip: 'Màn hình này dành cho phóng sự “Dấu Mộc Thời Gian”, còn bảng bên phải kể về sứ mệnh của Mộc Giai Kỳ.',
    hotspots: [
      { id: 'h-door', kind: 'door', ref: 'door', label: 'Cửa ra vào', ...pct(430, 480, 260, 420) },
      { id: 'h-video', kind: 'video', ref: 'phong-su', label: 'Phóng sự “Dấu Mộc Thời Gian”', ...pct(870, 340, 436, 256) },
      { id: 'h-mission', kind: 'info', ref: 'mission', label: 'Sứ mệnh Mộc Giai Kỳ', ...pct(1250, 400, 200, 250) },
    ],
  },
  {
    id: 'goc-05', code: '05', name: 'Hoàn Thiện Nét Mộc', image: `${W}/goc-05.svg`, isPlaceholder: true,
    desc: 'Ba công đoạn sơn bóng, tạo quai và đóng guốc.',
    tip: 'Thử kéo thanh trước/sau ở trạm sơn bóng, rồi tự tay đóng 8 cây đinh ở trạm đóng guốc nha!',
    hotspots: [
      { id: 'h-son-bong', kind: 'process', ref: 'son-bong', label: '04 · Sơn bóng', ...pct(420, 355, 260, 250) },
      { id: 'h-tao-quai', kind: 'process', ref: 'tao-quai', label: '05 · Tạo quai', ...pct(800, 355, 260, 250) },
      { id: 'h-dong-guoc', kind: 'process', ref: 'dong-guoc', label: '06 · Đóng guốc', ...pct(1180, 355, 260, 250) },
    ],
  },
  {
    id: 'goc-06', code: '06', name: 'Khởi Nguồn Từ Mộc', image: `${W}/goc-06.svg`, isPlaceholder: true,
    desc: 'Ba công đoạn chọn gỗ, tạo hình và mài nhẵn.',
    tip: 'Mọi đôi guốc đều khởi nguồn từ một khúc gỗ xoan. Xem trước/sau khi mài nhẵn ở trạm thứ ba nhé!',
    hotspots: [
      { id: 'h-chon-go', kind: 'process', ref: 'chon-go', label: '01 · Chọn gỗ', ...pct(420, 355, 260, 250) },
      { id: 'h-tao-hinh', kind: 'process', ref: 'tao-hinh', label: '02 · Tạo hình', ...pct(800, 355, 260, 250) },
      { id: 'h-mai-nhan', kind: 'process', ref: 'mai-nhan', label: '03 · Mài nhẵn', ...pct(1180, 355, 260, 250) },
    ],
  },
  {
    id: 'san', code: '07', name: 'Sàn triển lãm', image: `${W}/san.svg`, isPlaceholder: true,
    desc: 'Sàn nhà màu hồng của không gian triển lãm.', tip: 'Sàn hồng dẫn lối giữa sáu mặt tường lục giác.', hotspots: [],
  },
  {
    id: 'tran', code: '08', name: 'Trần triển lãm', image: `${W}/tran.svg`, isPlaceholder: true,
    desc: 'Trần nhà với hệ thống spotlight và Key Visual dạng line-art mờ.', tip: 'Ngước lên nè – hệ spotlight chiếu sáng từng tác phẩm.', hotspots: [],
  },
];

export const WALLS = EXHIBITION_VIEWS.slice(0, 6);
export const FLOOR = EXHIBITION_VIEWS[6];
export const CEILING = EXHIBITION_VIEWS[7];
export const artworkById = (id: string) => ARTWORKS.find((a) => a.id === id);
export const processById = (id: string) => PROCESS.find((p) => p.id === id);

/** Thông tin triển lãm (kế hoạch mô phỏng theo caption ra mắt triển lãm) */
export const EXHIBITION_INFO = {
  time: 'Tháng 10/2028',
  place: 'Nhà hàng Maison Mận-Đỏ – 27J Trần Nhật Duật, Phường Tân Định, TP. HCM',
  ticket: 'Miễn phí',
  intro: '10 tác phẩm, 10 dấu ấn sáng tạo. Từ những bản vẽ digital art đến các thiết kế được hiện thực hóa trên đôi guốc thật, mỗi tác phẩm mang một sắc màu, một cá tính và một cách kể chuyện riêng.',
  judges: 'Nguyễn Quốc Trí (Kris Nguyen) và Trương An Dân (Nemoo)',
};
