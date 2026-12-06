/**
 * Dữ liệu sản phẩm — Bộ DIY Làm Guốc Tại Nhà (kế hoạch 2029).
 * Thành phần lấy NGUYÊN VĂN theo tài liệu “BỘ DIY (3)” và caption Facebook/Instagram.
 * Không thêm vật phẩm ngoài bộ kit.
 */
export type ProductId = 'denim' | 'bedazzled' | 'coquette';

export interface KitItem {
  id: string;
  name: string;
  qty: string;          // ghi đúng như tài liệu, để trống nếu tài liệu không ghi số lượng
  use: string;
  image?: string;       // ảnh thực tế từ tài liệu (nếu có)
  art?: 'clog' | 'strap' | 'nails' | 'hammer'; // minh hoạ vector khi chưa có ảnh riêng
}

export interface Product {
  id: ProductId;
  slug: string;
  name: string;
  style: string;
  mood: string;
  price: number;
  accent: string;
  cover: string;
  gallery: { src: string; alt: string }[];
  description: string;
  customTips: string[];
  outfit: string;
  items: KitItem[];
}

export const PRICE = 199000;

const COMMON: KitItem[] = [
  { id: 'clog', name: 'Guốc mộc', qty: '', use: 'Phần đế gỗ để bạn tự tay hoàn thiện và trang trí.', art: 'clog' },
  { id: 'strap', name: 'Quai trong', qty: '1 quai', use: 'Quai ngang ôm qua mu bàn chân, cố định vào hai bên hông đế gỗ.', art: 'strap' },
  { id: 'nails', name: 'Đinh', qty: '8 cây', use: 'Cố định quai: bốn đinh ở mỗi bên hông đế.', art: 'nails' },
  { id: 'hammer', name: 'Búa', qty: '', use: 'Búa nhỏ dùng để đóng đinh cố định quai.', art: 'hammer' },
  { id: 'glue', name: 'Keo dán', qty: '', use: 'Dán phụ kiện trang trí lên quai guốc.', image: '/assets/shop/items/glue.webp' },
  { id: 'tweezers', name: 'Nhíp gắp', qty: '', use: 'Gắp và đặt các chi tiết nhỏ thật chính xác.', image: '/assets/shop/items/tweezers.webp' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'denim',
    slug: 'bo-diy-denim',
    name: 'Bộ DIY Denim',
    style: 'Cá tính · Phóng khoáng · Năng động',
    mood: 'Denim đa tông, patch cắt sẵn và charm ngôi sao cho nét mộc phá cách.',
    price: PRICE,
    accent: '#3FD1CD',
    cover: '/assets/shop/denim/diy-ngau.webp',
    gallery: [
      { src: '/assets/shop/denim/diy-ngau.webp', alt: 'Bộ DIY Denim: guốc mộc với quai denim, patch hình mây, trái tim và các phụ kiện trong bộ kit' },
      { src: '/assets/shop/denim/kit-2.webp', alt: 'Mẫu custom tham khảo Bộ DIY Denim với charm ngôi sao và patch denim' },
      { src: '/assets/shop/denim/poster.webp', alt: 'Poster DIY Denim – Gợi ý custom cá tính, 199.000đ/bộ' },
      { src: '/assets/shop/items/denim-shapes.webp', alt: 'Miếng vải denim nhiều tông, nhiều hình dạng' },
    ],
    description:
      'Guốc mộc không chỉ mang vẻ đẹp truyền thống mà còn có thể trở thành điểm nhấn cho những phong cách đầy cá tính. Với bộ DIY Denim, bạn tự tay biến tấu đôi guốc bằng chất liệu denim, charm ngôi sao và những gam màu sáng tạo.',
    customTips: ['Phối denim đa sắc để tạo hiệu ứng layer độc đáo.', 'Kết hợp họa tiết ngôi sao, trái tim cùng charm kim loại.', 'Tự tay vẽ những họa tiết mang dấu ấn cá nhân.'],
    outfit: 'Năng động, gọn gàng: quần jean ống rộng + set DIY Denim.',
    items: [
      ...COMMON,
      { id: 'denim', name: 'Miếng vải denim', qty: '3 màu · 2–3 hình dạng', use: 'Vải denim toàn miếng và patch cắt sẵn theo hình để dán lên quai.', image: '/assets/shop/items/denim-shapes.webp' },
      { id: 'star', name: 'Charm ngôi sao', qty: '4 charm', use: 'Điểm nhấn kim loại lấp lánh trên quai denim.', image: '/assets/shop/items/star-charm.webp' },
      { id: 'paint', name: 'Set màu acrylic pastel + cọ vẽ', qty: '1 set', use: 'Vẽ họa tiết riêng lên quai và đế gỗ.', image: '/assets/shop/items/acrylic-pastel.webp' },
    ],
  },
  {
    id: 'bedazzled',
    slug: 'bo-diy-bedazzled',
    name: 'Bộ DIY Bedazzled',
    style: 'Lấp lánh · Nổi bật',
    mood: 'Sticker đính đá, nhũ Opal và màu acrylic nhũ cho đôi guốc bắt sáng.',
    price: PRICE,
    accent: '#E95DA2',
    cover: '/assets/shop/bedazzled/diy-slay.webp',
    gallery: [
      { src: '/assets/shop/bedazzled/diy-slay.webp', alt: 'Bộ DIY Bedazzled: guốc mộc với quai đính đá và các phụ kiện lấp lánh' },
      { src: '/assets/shop/bedazzled/poster.webp', alt: 'Poster Tự tay Bedazzled – Trong hộp DIY có gì và 3 mẫu custom lấp lánh' },
      { src: '/assets/shop/items/rhinestone-sticker.webp', alt: 'Sticker đính đá nhiều màu' },
      { src: '/assets/shop/items/opal-glitter.webp', alt: 'Nhũ Opal' },
    ],
    description:
      'Khi nét mộc mạc gặp chút lấp lánh của hiện đại, đôi guốc quen thuộc trở thành phụ kiện thời trang đầy cá tính. Ba phong cách khơi nguồn cảm hứng: Công Chúa Hồng – ngọt ngào, nữ tính; Biển Đêm – cá tính, cuốn hút; Sao Lấp Lánh – nổi bật, phá cách.',
    customTips: ['Công Chúa Hồng – ngọt ngào, nữ tính.', 'Biển Đêm – cá tính, cuốn hút.', 'Sao Lấp Lánh – nổi bật, phá cách.'],
    outfit: 'Phá cách, nổi bật: quần suông + set DIY Đính đá (Bedazzled Trend).',
    items: [
      ...COMMON,
      { id: 'sticker', name: 'Sticker đính đá', qty: '2 sticker', use: 'Đính đá lấp lánh trực tiếp lên quai guốc.', image: '/assets/shop/items/rhinestone-sticker.webp' },
      { id: 'opal', name: 'Nhũ Opal', qty: '1 hũ', use: 'Rắc nhũ ánh cầu vồng cho hiệu ứng lấp lánh.', image: '/assets/shop/items/opal-glitter.webp' },
      { id: 'shimmer', name: 'Set màu acrylic nhũ + cọ', qty: '1 set', use: 'Màu nhũ ánh kim để vẽ và phủ điểm nhấn.', image: '/assets/shop/items/acrylic-shimmer.webp' },
    ],
  },
  {
    id: 'coquette',
    slug: 'bo-diy-coquette',
    name: 'Bộ DIY Coquette',
    style: 'Ngọt ngào · Điệu đà',
    mood: 'Charm nơ, ruy băng và gam pastel cho món quà nữ tính, mang dấu ấn riêng.',
    price: PRICE,
    accent: '#ED2E8F',
    cover: '/assets/shop/coquette/diy-beo.webp',
    gallery: [
      { src: '/assets/shop/coquette/diy-beo.webp', alt: 'Bộ DIY Coquette: guốc mộc với quai nơ hồng, ruy băng và các phụ kiện' },
      { src: '/assets/shop/items/bow-charm.webp', alt: 'Charm nơ và chi tiết trang trí phong cách Coquette' },
      { src: '/assets/shop/items/lace-ribbon.webp', alt: 'Ruy băng ren pastel' },
      { src: '/assets/shop/items/satin-ribbon.webp', alt: 'Ruy băng lụa' },
    ],
    description:
      'Với phiên bản Coquette, những chiếc nơ xinh, dải ren mềm mại và gam màu pastel giúp bạn tạo nên một món quà vừa nữ tính, vừa mang dấu ấn cá nhân — gửi gắm yêu thương qua từng chi tiết do chính tay bạn thực hiện.',
    customTips: ['Kết hợp nơ và ren để tạo điểm nhấn ngọt ngào.', 'Điểm xuyết charm trái tim, ngọc trai cùng những gam màu pastel.', 'Tự do phối các chi tiết theo sở thích của người nhận.'],
    outfit: 'Dịu dàng, thanh lịch: chân váy dài + set DIY Coquette.',
    items: [
      ...COMMON,
      { id: 'bow', name: 'Charm nơ', qty: '3 charm', use: 'Nơ xinh làm điểm nhấn trung tâm cho quai.', image: '/assets/shop/items/bow-charm.webp' },
      { id: 'ribbon', name: 'Ruy băng', qty: '3 ruy băng', use: 'Quấn, thắt hoặc viền quai theo phong cách điệu đà.', image: '/assets/shop/items/lace-ribbon.webp' },
      { id: 'paint', name: 'Set màu acrylic pastel', qty: '1 set', use: 'Tô màu pastel cho quai và đế gỗ.', image: '/assets/shop/items/acrylic-pastel.webp' },
    ],
  },
];

/** Bảng size MINH HỌA — chưa có bảng size chính thức trong tài liệu */
export const SIZES = ['35', '36', '37', '38', '39', '40'];
export const SIZE_GUIDE_ILLUSTRATIVE = [
  { size: '35', foot: '22,0 – 22,5' },
  { size: '36', foot: '22,6 – 23,0' },
  { size: '37', foot: '23,1 – 23,5' },
  { size: '38', foot: '23,6 – 24,0' },
  { size: '39', foot: '24,1 – 24,5' },
  { size: '40', foot: '24,6 – 25,0' },
];

export const productById = (id: string) => PRODUCTS.find((p) => p.id === id);
export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
