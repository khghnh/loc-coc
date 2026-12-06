/**
 * Hành Trình Mộc 2027–2029 — KẾ HOẠCH TRUYỀN THÔNG MÔ PHỎNG.
 * Mốc thời gian theo bảng PESO trong deck “GIA'S – Guốc Mộc Bình Dương” và Masterplan nội dung.
 * Mô tả tóm lược từ caption đã duyệt; không thêm số liệu ngoài tài liệu.
 */
export interface Milestone {
  id: string;
  title: string;
  time: string;
  phase: string;
  desc: string;
  poster: string;
  gallery: { src: string; alt: string }[];
  /** true khi chưa có hình ảnh riêng — hiển thị placeholder thương hiệu */
  missing?: string;
}
export interface YearPlan {
  year: number;
  name: string;
  theme: string;
  color: string;
  intro: string;
  phases: { name: string; image: string }[];
  recap: string;
  milestones: Milestone[];
}

const T = (y: number, f: string) => `/assets/timeline/${y}/${f}.webp`;
const g = (y: number, ...items: [string, string][]) => items.map(([f, alt]) => ({ src: T(y, f), alt }));

export const TIMELINE: YearPlan[] = [
  {
    year: 2027,
    name: 'Gót sen chạm phố',
    theme: 'Gỗ vòng đời, người trăm năm',
    color: '#3FD1CD',
    intro: 'Năm khơi gợi: đánh thức ký ức “lộc cộc”, giới thiệu Lộc & Cộc và đại sứ, đưa guốc mộc Bình Dương về giảng đường.',
    phases: [
      { name: 'GĐ1 · Gót sen chạm phố', image: T(2027, 'gd1-teaser-asmr') },
      { name: 'GĐ2 · Dệt gấm rạng ngời', image: T(2027, 'gd2-det-gam-rang-ngoi') },
      { name: 'GĐ3 · Lộc cộc vang đời', image: T(2027, 'gd3-loc-coc-vang-doi') },
    ],
    recap: T(2027, 'recap-2027'),
    milestones: [
      {
        id: '27-teaser', title: 'Teaser ASMR “lộc cộc”', time: 'Tháng 1/2027', phase: 'GĐ1',
        desc: 'Khởi động hành trình bằng âm thanh quen thuộc nhất của guốc mộc — tiếng “lộc cộc” — cùng chuỗi Lộc Cộc Kể Chuyện về nguồn gốc nghề guốc Bình Dương.',
        poster: T(2027, 'gd1-teaser-asmr'),
        gallery: g(2027, ['gd1-teaser-asmr', 'Kế hoạch giai đoạn 1 – Teaser ASMR'], ['minigame-cau-hoi-1', 'Minigame câu hỏi về guốc mộc'], ['minigame-dap-an', 'Đáp án minigame']),
      },
      {
        id: '27-mascot', title: 'Lộc – Cộc chào sân', time: 'Tháng 1–2/2027', phase: 'GĐ1',
        desc: 'Hai nhân vật đại diện cho hình tượng nam và nữ của Mộc Giai Kỳ ra mắt, đồng hành cùng người trẻ trên mọi điểm chạm của chiến dịch.',
        poster: T(2027, 'mascot-ra-mat'),
        gallery: [{ src: '/assets/mascot/poster-xin-chao.webp', alt: 'Poster Lộc – Cộc xin chào' }, { src: '/assets/mascot/lineup.webp', alt: 'Bộ nhân vật Lộc & Cộc' }],
      },
      {
        id: '27-ambassador', title: 'Công bố đại sứ Phương Mỹ Chi & iTVC', time: 'Tháng 2/2027', phase: 'GĐ1',
        desc: 'Ca sĩ Phương Mỹ Chi trở thành Đại sứ thương hiệu — giọng hát đậm hồn dân ca cùng năng lượng Gen Z để kể tiếp câu chuyện đôi guốc mộc Bình Dương.',
        poster: T(2027, 'dai-su-cong-bo'),
        gallery: g(2027, ['dai-su-teasing', 'Teasing đại sứ thương hiệu'], ['dai-su-cong-bo', 'Công bố đại sứ Phương Mỹ Chi'], ['gd1-dai-su', 'Kế hoạch hoạt động cùng đại sứ']),
      },
      {
        id: '27-mv', title: 'MV Parody', time: 'Tháng 4–6/2027', phase: 'GĐ2',
        desc: 'Một MV vui nhộn giúp guốc mộc bắt nhịp với Gen Z. Trên kế hoạch nội dung, hạng mục này đang ở trạng thái dời lịch, website giới thiệu phần storyboard.',
        poster: T(2027, 'mv-storyboard'),
        gallery: g(2027, ['mv-storyboard', 'Storyboard MV Parody'], ['gd2-det-gam-rang-ngoi', 'Kế hoạch giai đoạn 2 – Dệt gấm rạng ngời']),
      },
      {
        id: '27-challenge', title: 'Lộc Cộc Challenge · Guốc xuống phố', time: 'Tháng 5–8/2027', phase: 'GĐ2',
        desc: 'Ba bước: chọn đôi guốc yêu thích, mix & match theo phong cách riêng, chụp ảnh đăng kèm #LocCocChallenge #GuocXuongPho. Song song mở gian hàng TikTok Shop & Shopee.',
        poster: T(2027, 'challenge-teasing'),
        gallery: g(2027, ['challenge-teasing', 'Công bố Lộc Cộc Challenge'], ['challenge-recap', 'Tổng kết Lộc Cộc Challenge']),
      },
      {
        id: '27-unitour', title: 'Unitour “Lộc Cộc Giảng Đường”', time: 'Tháng 9/2027', phase: 'GĐ3',
        desc: 'Mang guốc mộc đến sinh viên: sải bước catwalk, khám phá câu chuyện làng nghề, check-in photobooth, giao lưu cùng đại sứ và KOC sinh viên, quét QR nhận voucher.',
        poster: T(2027, 'unitour-official'),
        gallery: g(2027, ['unitour-official', 'Lịch trình Unitour'], ['unitour-qa', 'Unitour Q&A – 3 thắc mắc về guốc mộc'], ['unitour-so-do', 'Sơ đồ không gian Unitour']),
      },
      {
        id: '27-recap', title: 'Tổng kết 2027', time: 'Tháng 11–12/2027', phase: 'GĐ3',
        desc: 'Nhìn lại một năm qua ba chặng: minigame, Lộc Cộc Kể Chuyện, Lộc – Cộc chào sân, MV Parody & Challenge, Unitour — cùng các chương trình ưu đãi cuối năm.',
        poster: T(2027, 'recap-2027'),
        gallery: g(2027, ['recap-2027', 'Recap 2027'], ['gd3-loc-coc-vang-doi', 'Kế hoạch giai đoạn 3 – Lộc cộc vang đời']),
      },
    ],
  },
  {
    year: 2028,
    name: 'Sáng tạo không giới hạn',
    theme: 'Một dáng guốc, muôn nét duyên',
    color: '#ED2E8F',
    intro: 'Năm trải nghiệm & sáng tạo: collab local brand, workshop làm guốc, cuộc thi custom, triển lãm Mộc Giao Thời và Fashion Show.',
    phases: [
      { name: 'GĐ1 · Mộc thức duyên xưa', image: T(2028, 'gd1-moc-thuc-duyen-xua') },
      { name: 'GĐ2 · Mộc đưa dáng phố', image: T(2028, 'gd2-moc-dua-dang-pho') },
      { name: 'GĐ3 · Mộc bước giao thời', image: T(2028, 'gd3-moc-buoc-giao-thoi') },
    ],
    recap: T(2028, 'recap-2028'),
    milestones: [
      {
        id: '28-collab', title: 'Mộc Giai Kỳ × Kilomet109', time: 'Tháng 1–2/2028', phase: 'GĐ1',
        desc: 'Kết hợp cùng thương hiệu thời trang bền vững Kilomet109. Lookbook “Nét Mộc, Dáng Việt”: thanh thoát trong từng bước chân, bản sắc trong từng đường nét.',
        poster: T(2028, 'local-brand-collab'),
        gallery: g(2028, ['local-brand-collab', 'Mộc Giai Kỳ × Local Brand'], ['gd1-moc-thuc-duyen-xua', 'Kế hoạch giai đoạn 1 – Mộc thức duyên xưa']),
      },
      {
        id: '28-ws1', title: 'Workshop #1 “Dệt gấm trên mộc”', time: 'Tháng 4/2028', phase: 'GĐ1',
        desc: 'Trải nghiệm trực tiếp cùng nghệ nhân: thử làm thợ guốc, tự tay trang trí quai. Địa điểm dự kiến: Maison Mận-Đỏ, 27J Trần Nhật Duật, P. Tân Định, TP. HCM.',
        poster: '/assets/craft/artisan.webp',
        gallery: [{ src: '/assets/craft/artisan.webp', alt: 'Nghệ nhân làm guốc mộc' }, { src: '/assets/craft/wood-blanks.webp', alt: 'Phôi guốc gỗ' }],
      },
      {
        id: '28-ws2', title: 'Workshop #2 Digital Art “Lộc Cộc Chất Riêng”', time: 'Tháng 5/2028', phase: 'GĐ2',
        desc: '“Gõ nhịp xưa giữa thế giới số”: gợi ý phối màu, họa tiết và concept thiết kế guốc bằng digital art — bước đệm cho cuộc thi custom.',
        poster: T(2028, 'ws2-1'),
        gallery: g(2028, ['ws2-1', 'Teaser workshop digital art'], ['ws2-2', 'Đếm ngược workshop'], ['ws2-3', 'Giới thiệu workshop digital art'], ['ws2-4', 'Gợi ý phối màu, họa tiết']),
      },
      {
        id: '28-contest', title: 'Cuộc thi “Nét Mộc Chất Riêng”', time: 'Tháng 6–8/2028', phase: 'GĐ2',
        desc: 'Cuộc thi Custom Guốc Mộc qua ba vòng Khởi nét – Dệt sắc – Chạm mộc. Giám khảo: Kris Nguyen (Nguyễn Quốc Trí) và Nemoo (Trương An Dân). Top 10 vẽ trực tiếp lên guốc thật.',
        poster: T(2028, 'cuoc-thi-official'),
        gallery: g(2028, ['cuoc-thi-teasing', 'Teasing cuộc thi'], ['cuoc-thi-official', 'Thể lệ cuộc thi'], ['giam-khao-1', 'Giám khảo Kris Nguyen'], ['giam-khao-2', 'Giám khảo Nemoo'], ['cuoc-thi-mo-man', 'Tác phẩm mở màn'], ['cuoc-thi-vong-3', 'Vòng 3 cuộc thi']),
      },
      {
        id: '28-expo', title: 'Triển lãm Mộc Giao Thời', time: 'Tháng 10/2028', phase: 'GĐ3',
        desc: '10 đôi guốc độc bản, 10 câu chuyện giao thoa giữa truyền thống và hiện đại. Vào cửa tự do tại Maison Mận-Đỏ. Ghé phiên bản triển lãm ảo ngay trên website.',
        poster: '/assets/exhibition/poster-trien-lam.webp',
        gallery: [{ src: '/assets/exhibition/top10-announcement.webp', alt: 'Công bố Top 10' }, { src: '/assets/exhibition/recap-trien-lam.webp', alt: 'Recap triển lãm' }],
      },
      {
        id: '28-fashion', title: 'Fashion Show × Guốc Mộc', time: 'Tháng 11–12/2028', phase: 'GĐ3',
        desc: 'Đưa guốc mộc lên sàn diễn, khẳng định vẻ đẹp truyền thống vẫn tỏa sáng trong phong cách đương đại, cùng đội hình 5 KOL quảng bá.',
        poster: T(2028, 'fashion-show-teasing'),
        gallery: [{ src: '/assets/fashion/runway-01.webp', alt: 'Bộ ảnh trình diễn guốc mộc' }, { src: '/assets/fashion/kol-01.webp', alt: 'Dàn khách mời đặc biệt' }],
      },
      {
        id: '28-brandfilm', title: 'Brand Film', time: 'Năm 2028 · đang dời lịch', phase: 'GĐ3',
        desc: 'Thước phim thương hiệu nằm trong kế hoạch 2028 và hiện ở trạng thái dời lịch. Video sẽ được bổ sung khi hoàn thiện.',
        poster: '', gallery: [], missing: 'Video Brand Film',
      },
      {
        id: '28-ecom', title: 'Gian hàng Shopee & TikTok Shop', time: 'Tháng 12/2028', phase: 'GĐ3',
        desc: 'Hướng dẫn 3 bước đo size chân, mẹo bảo quản guốc và công bố có mặt trên các sàn thương mại điện tử.',
        poster: T(2028, 'shopee-tiktok'),
        gallery: g(2028, ['shopee-tiktok', 'Gian hàng thương mại điện tử'], ['recap-2028', 'Recap 2028']),
      },
    ],
  },
  {
    year: 2029,
    name: 'Bước vào đời sống',
    theme: 'Gấm thêu nhịp phố, lộc cộc chất riêng',
    color: '#0B2140',
    intro: 'Năm đời sống: pop-up đo chân chọn quai, Bộ DIY làm guốc tại nhà, BST Merchandise và các mùa Mega Sale.',
    phases: [
      { name: 'GĐ1 · Mộc khuấy đảo phố', image: T(2029, 'gd1-moc-khuay-dao-pho') },
      { name: 'GĐ2 · Dệt gấm đương đại', image: T(2029, 'gd2-det-gam-duong-dai') },
      { name: 'GĐ3 · Lộc cộc chất riêng', image: T(2029, 'gd3-loc-coc-chat-rieng') },
    ],
    recap: T(2029, 'recap-3-nam'),
    milestones: [
      {
        id: '29-popup1', title: 'Pop-up #1 “Dệt gấm trên mộc”', time: 'Tháng 1/2029', phase: 'GĐ1',
        desc: 'Thử guốc, đóng guốc và custom guốc ngay tại chỗ; đo chân, chọn quai mùa Tết. Đại sứ Phương Mỹ Chi đồng hành trong ngày đầu tiên. Maison Mận-Đỏ, P. Tân Định.',
        poster: T(2029, 'popup1-official'),
        gallery: [...g(2029, ['popup1-teasing', 'Teasing pop-up đo chân, chọn quai'], ['popup1-official', 'Công bố pop-up đợt 1'], ['popup1-dai-su', 'Phương Mỹ Chi tại pop-up Day 1']), ...g(2029, ['booth-1', 'Phối cảnh booth 1'], ['booth-2', 'Phối cảnh booth 2'], ['booth-3', 'Phối cảnh booth 3'], ['booth-4', 'Phối cảnh booth 4'])],
      },
      {
        id: '29-tet', title: 'Ưu đãi Tết & 8/3', time: 'Tháng 1–3/2029', phase: 'GĐ1',
        desc: 'Gợi ý một đôi guốc mộc tinh tế, đậm nét duyên Việt làm quà tặng, kèm hộp quà và thiệp chúc mừng.',
        poster: T(2029, 'uu-dai-83'), gallery: g(2029, ['uu-dai-83', 'Ưu đãi 8/3']),
      },
      {
        id: '29-diy', title: 'Ra mắt Bộ DIY làm guốc tại nhà', time: 'Tháng 5–7/2029', phase: 'GĐ2',
        desc: 'Ba bộ DIY Denim, Bedazzled, Coquette — tự tay hoàn thiện đôi guốc với quai, đinh, búa và phụ kiện trang trí. Mỗi bộ 199.000đ (giá mô phỏng).',
        poster: T(2029, 'diy-denim'),
        gallery: g(2029, ['diy-denim', 'DIY Denim'], ['diy-bedazzled', 'DIY Bedazzled']),
      },
      {
        id: '29-merch', title: 'BST Merchandise “Chất mộc xuống phố” & Mega Sale 6.6', time: 'Tháng 6–9/2029', phase: 'GĐ2',
        desc: 'Bandana, móc khoá, sticker, túi tote, áo thun, pin cài, postcard cùng lookbook 4 phong cách: truyền thống, Y2K, street style, vedette. Livestream 6.6 cùng KOC.',
        poster: T(2029, 'merch-official'),
        gallery: g(2029, ['merch-teasing', 'Teasing BST Merchandise'], ['merch-official', 'Ra mắt BST Merchandise'], ['megasale-66', 'Mega Sale 6.6'], ['megasale-66-live', 'Livestream 6.6']),
      },
      {
        id: '29-popup2', title: 'Pop-up #2 “Hẹn nàng ghé Mộc”', time: 'Tháng 10/2029', phase: 'GĐ3',
        desc: 'Thử guốc, chọn quai hợp gu, đo chân chọn size; đặc quyền cho khách cũ mang mã QR đo chân từ đợt 1. Gợi ý quà tặng dịp 20/10.',
        poster: T(2029, 'popup2-official'),
        gallery: g(2029, ['popup2-teasing-2010', 'Teasing pop-up đợt 2'], ['popup2-official', 'Công bố pop-up đợt 2']),
      },
      {
        id: '29-megasale', title: 'Mega Sale 9.9 · 11.11 · 12.12', time: 'Tháng 9–12/2029', phase: 'GĐ3',
        desc: 'Chuỗi Mega Sale và Mega Livestream cuối năm, hướng dẫn nhận diện hàng chính hãng và khép lại ưu đãi 2029.',
        poster: T(2029, 'megasale-99-a'),
        gallery: g(2029, ['megasale-99-a', 'Mega Sale 9.9'], ['megasale-99-b', 'Giờ chót 9.9'], ['megasale-1212-a', 'Mega Sale 12.12'], ['megasale-1212-b', 'Mega Livestream 12.12']),
        missing: 'Poster Mega Sale 11.11',
      },
      {
        id: '29-recap', title: 'Tổng kết hành trình 3 năm', time: 'Tháng 12/2029', phase: 'GĐ3',
        desc: 'Khép lại ba năm “Dệt gấm trên mộc – Lộc cộc chất riêng”: từ ký ức “lộc cộc” đến đôi guốc mang dấu ấn riêng của mỗi người trẻ.',
        poster: T(2029, 'recap-3-nam'), gallery: g(2029, ['recap-3-nam', 'Recap 3 năm']),
      },
    ],
  },
];
