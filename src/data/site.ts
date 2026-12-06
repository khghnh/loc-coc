import type { Speaker } from '../state/guide';
import type { StampId } from '../state/store';

export const BRAND = {
  name: 'Mộc Giai Kỳ',
  tagline: 'Guốc Mộc Bình Dương',
  bigIdea: 'Dệt gấm trên mộc – Lộc cộc chất riêng',
  keyMessage: 'Hòa nhịp phố thị – Vững bước chân mộc, Lộc cộc chất riêng',
  slogan: 'Guốc Mộc Giai Kỳ – Lộc Cộc Chất Riêng',
  intro:
    'Mộc Giai Kỳ gìn giữ phần đế mộc theo nghề guốc trăm năm của Bình Dương, khoác thêm quai gấm mang tinh thần Gen Z và mở quyền tự do customize — để mỗi tiếng “lộc cộc” là một lời tuyên ngôn cho chất riêng của bạn.',
  project:
    'Dự án được thực hiện trong khuôn khổ học phần Chiến lược Quảng Cáo – Khoa Quan hệ Công chúng & Truyền thông – Trường Đại học Văn Lang.',
  simNotice:
    'Đây là website mô phỏng phục vụ đồ án. Mọi hoạt động 2027–2029 là kế hoạch truyền thông giả định; website không phát sinh giao dịch thương mại thực tế.',
};

/** URL mạng xã hội chính xác do nhóm cung cấp — không tự tạo link khác */
export const SOCIALS = [
  { id: 'facebook', label: 'Facebook', handle: 'Mộc Giai Kỳ', url: 'https://www.facebook.com/share/1FfQbnVJDW/?mibextid=wwXIfr' },
  { id: 'instagram', label: 'Instagram', handle: 'mocgiaiky.clqc', url: 'https://www.instagram.com/mocgiaiky.clqc?bqrl=ZGJocTEwbGp2dzZk' },
  { id: 'tiktok', label: 'TikTok', handle: 'mocgiaiky_xinchao', url: 'https://www.tiktok.com/@mocgiaiky_xinchao?_r=1&_t=ZS-9BzWg0diQT9' },
];

export const ROUTES = {
  home: '/',
  mascots: '/gap-loc-coc',
  stories: '/loc-coc-ke-chuyen',
  journey: '/hanh-trinh-moc',
  exhibition: '/moc-giao-thoi',
  studio: '/moc-studio',
  street: '/moc-xuong-pho',
  shop: '/cua-hang-moc',
  product: (slug: string) => `/cua-hang-moc/${slug}`,
  cart: '/gio-hang',
  checkout: '/thanh-toan',
  confirm: '/xac-nhan-don-hang',
  passport: '/ho-chieu-dau-moc',
  faq: '/cau-hoi-thuong-gap',
  contact: '/lien-he',
  sources: '/nguon-tu-lieu',
};

export interface NavItem { label: string; to: string; desc?: string; }
export interface NavGroup { label: string; items: NavItem[]; }
export const MAIN_NAV: (NavItem | NavGroup)[] = [
  { label: 'Trang chủ', to: ROUTES.home },
  {
    label: 'Khám phá',
    items: [
      { label: 'Gặp Lộc & Cộc', to: ROUTES.mascots, desc: 'Chọn hướng dẫn viên đồng hành' },
      { label: 'Lộc Cộc Kể Chuyện', to: ROUTES.stories, desc: 'Cuốn sách tương tác về nghề guốc' },
      { label: 'Hành Trình Mộc', to: ROUTES.journey, desc: 'Ba chặng đường 2027–2029' },
      { label: 'Mộc Giao Thời', to: ROUTES.exhibition, desc: 'Triển lãm ảo Top 10 guốc custom' },
    ],
  },
  {
    label: 'Sáng tạo',
    items: [
      { label: 'Mộc Studio', to: ROUTES.studio, desc: 'Tự tay dệt chất riêng' },
      { label: 'Mộc Xuống Phố', to: ROUTES.street, desc: 'Lookbook, runway & phối outfit' },
    ],
  },
  { label: 'Cửa Hàng Mộc', to: ROUTES.shop },
  {
    label: 'Thêm',
    items: [
      { label: 'Hộ Chiếu Dấu Mộc', to: ROUTES.passport, desc: 'Sáu dấu ấn hành trình' },
      { label: 'Câu hỏi thường gặp', to: ROUTES.faq },
      { label: 'Liên hệ', to: ROUTES.contact },
      { label: 'Nguồn tư liệu & dự án', to: ROUTES.sources },
    ],
  },
];

/** Lời chào theo ngữ cảnh khi vào từng khu vực (lời thoại theo tài liệu WEBSITE.pdf) */
export const GREETINGS: Record<string, { mascot: Speaker; text: string }> = {
  [ROUTES.home]: { mascot: 'both', text: 'Chào mừng bạn đến thế giới Mộc Giai Kỳ!' },
  [ROUTES.mascots]: { mascot: 'both', text: 'Chọn một người bạn đồng hành nha — đổi bất cứ lúc nào cũng được!' },
  [ROUTES.stories]: { mascot: 'coc', text: 'Hãy cùng Cộc đến với Lộc Cộc Kể Chuyện nha!' },
  [ROUTES.journey]: { mascot: 'loc', text: 'Cùng Lộc nhìn lại ba năm đưa tiếng guốc mộc đến gần hơn với bạn nhé!' },
  [ROUTES.exhibition]: { mascot: 'loc', text: 'Đi theo Lộc để khám phá từng dấu ấn Mộc nhé!' },
  [ROUTES.studio]: { mascot: 'coc', text: 'Đến lúc tự tay dệt chất riêng rồi!' },
  [ROUTES.street]: { mascot: 'coc', text: 'Guốc xuống phố rồi! Thử phối một outfit chất riêng cùng Cộc nha.' },
  [ROUTES.shop]: { mascot: 'coc', text: 'Chọn một bộ DIY đúng gu của bạn nha!' },
  [ROUTES.passport]: { mascot: 'loc', text: 'Mỗi bước chân – Một dấu ấn. Xem bạn đã thu thập bao nhiêu dấu Mộc rồi nè!' },
};

export const LINES = {
  exploreCulture: { mascot: 'loc' as Speaker, text: 'Cùng Lộc tìm về những bước chân xưa nha!' },
  createStudio: { mascot: 'coc' as Speaker, text: 'Đến lúc tự tay dệt chất riêng rồi!' },
  toStories: { mascot: 'coc' as Speaker, text: 'Hãy cùng Cộc đến với Lộc Cộc Kể Chuyện nha!' },
  toJourney: { mascot: 'loc' as Speaker, text: 'Cùng Lộc nhìn lại ba năm đưa tiếng guốc mộc đến gần hơn với bạn nhé!' },
  toExhibition: { mascot: 'loc' as Speaker, text: 'Đi theo Lộc để khám phá từng dấu ấn Mộc nhé!' },
  toShop: { mascot: 'coc' as Speaker, text: 'Chọn một bộ DIY đúng gu của bạn nha!' },
  addedToCart: { mascot: 'coc' as Speaker, text: 'Bộ DIY xinh xắn đã nằm trong giỏ rồi nè!' },
  unlocked: { mascot: 'both' as Speaker, text: 'Bạn vừa mở khóa một dấu Mộc mới!' },
  ordered: { mascot: 'coc' as Speaker, text: 'Hẹn gặp đôi guốc mang dấu ấn của bạn nha!' },
};

export const STAMPS: Record<StampId, { title: string; task: string; to: string; icon: string }> = {
  'lang-nghe': { title: 'Khám phá làng nghề', task: 'Đọc câu chuyện “Làng nghề guốc mộc Bình Dương” trong cuốn sách Lộc Cộc Kể Chuyện.', to: ROUTES.stories, icon: 'village' },
  'nghe-nhan': { title: 'Thử tài nghệ nhân', task: 'Sắp xếp chính xác sáu công đoạn trong minigame “Thử tài nghệ nhân”.', to: ROUTES.stories, icon: 'hammer' },
  'trien-lam': { title: 'Tham quan triển lãm', task: 'Khám phá đủ sáu góc tường của triển lãm Mộc Giao Thời.', to: ROUTES.exhibition, icon: 'hex' },
  custom: { title: 'Custom guốc', task: 'Lưu hoặc xuất một thiết kế từ Mộc Studio.', to: ROUTES.studio, icon: 'brush' },
  'ba-nam': { title: 'Khám phá ba năm', task: 'Khám phá đủ ba chặng 2027, 2028, 2029 trên Hành Trình Mộc.', to: ROUTES.journey, icon: 'silk' },
  'mua-diy': { title: 'Trải nghiệm mua DIY', task: 'Hoàn thành quy trình đặt hàng mô phỏng một bộ DIY.', to: ROUTES.shop, icon: 'box' },
};
