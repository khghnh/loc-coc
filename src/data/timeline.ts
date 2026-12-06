/**
 * Hành Trình Mộc 2027–2029 — cập nhật theo MASTERPLAN UPDATE.pdf.
 * Toàn bộ hình ảnh lấy từ thư mục PIC và thumbnail video chính thức (không sử dụng nguồn Gia's).
 */
export interface Milestone {
  id: string;
  title: string;
  time: string;
  phase: string;
  desc: string;
  poster: string;
  gallery: { src: string; alt: string }[];
  missing?: string;
}

export interface YearPlan {
  year: number;
  name: string;
  theme: string;
  color: string;
  intro: string;
  coverImage: string;
  phases: { name: string; image: string }[];
  recap: string;
  milestones: Milestone[];
}

const P = (f: string) => `/assets/timeline-pic/${f}.webp`;
const g = (...items: [string, string][]) => items.map(([f, alt]) => ({ src: P(f), alt }));

export const TIMELINE: YearPlan[] = [
  {
    year: 2027,
    name: 'Hòa nhịp phố thị',
    theme: 'Nghe tiếng lộc cộc là nhớ Mộc Giai Kỳ',
    color: '#3FD1CD',
    intro: 'Xây dựng nhận diện thương hiệu qua âm thanh “lộc cộc” quen thuộc — hiểu văn hóa guốc mộc Bình Dương và thấy guốc hợp gu mình.',
    coverImage: '/assets/years/2027.webp',
    phases: [
      { name: 'GĐ1 · Lộc Cộc Cất Tiếng', image: P('dai-su-pmc') },
      { name: 'GĐ2 · Lộc Cộc Hòa Nhịp', image: P('challenge-teasing') },
      { name: 'GĐ3 · Lộc Cộc Giảng Đường', image: P('unitour-official') },
    ],
    recap: P('recap-2027'),
    milestones: [
      {
        id: '27-teaser',
        title: 'Teaser ASMR “lộc cộc” & Minigame',
        time: 'Tháng 1/2027',
        phase: 'GĐ1 · Lộc Cộc Cất Tiếng',
        desc: 'Chuỗi video ASMR 15 giây quay cận tiếng guốc trên nền gạch, hiên nhà gây tò mò trước khi lộ diện thương hiệu, kết hợp minigame “Bật âm thanh, giải hint” và chuỗi Lộc Cộc Kể Chuyện.',
        poster: P('minigame-q1'),
        gallery: g(
          ['minigame-q1', 'Minigame câu hỏi về guốc mộc #1'],
          ['minigame-q2', 'Minigame câu hỏi về guốc mộc #2'],
          ['minigame-ans', 'Đáp án minigame'],
        ),
      },
      {
        id: '27-mascot',
        title: 'Lộc – Cộc chào sân',
        time: 'Tháng 1–2/2027',
        phase: 'GĐ1 · Lộc Cộc Cất Tiếng',
        desc: 'Hai nhân vật đại diện Lộc và Cộc chính thức ra mắt, đồng hành cùng người trẻ xuyên suốt hành trình khám phá và sáng tạo với guốc mộc Bình Dương.',
        poster: P('mascot'),
        gallery: [
          { src: P('mascot'), alt: 'Ra mắt hai mascot Lộc và Cộc' },
          { src: '/assets/mascot/lineup.webp', alt: 'Bộ nhân vật Lộc & Cộc' },
        ],
      },
      {
        id: '27-ambassador',
        title: 'Công bố đại sứ Phương Mỹ Chi',
        time: 'Tháng 2/2027',
        phase: 'GĐ1 · Lộc Cộc Cất Tiếng',
        desc: 'Công bố đại sứ thương hiệu Phương Mỹ Chi dịp Tết — nghệ sĩ Gen Z đưa dân ca vào nhạc trẻ, cùng Mộc Giai Kỳ dẫn chuyện về đôi guốc mộc Bình Dương.',
        poster: P('dai-su-pmc'),
        gallery: g(
          ['dai-su-pmc', 'Công bố đại sứ thương hiệu Phương Mỹ Chi'],
          ['dai-su-10', 'Teasing đại sứ thương hiệu'],
          ['dai-su-11', 'Đại sứ đồng hành Mộc Giai Kỳ'],
        ),
      },
      {
        id: '27-doc',
        title: 'Phóng sự “Guốc mộc Bình Dương”',
        time: 'Tháng 2–3/2027',
        phase: 'GĐ1 · Lộc Cộc Cất Tiếng',
        desc: 'Đưa người xem vào tận xưởng guốc Bình Dương, theo chân 7 công đoạn từ chọn gỗ đến đóng quai cùng đôi tay người thợ để hiểu trọn giá trị nghề truyền thống, kèm tuyến bài PR ra mắt thương hiệu.',
        poster: P('phong-su-thumb'),
        gallery: g(
          ['phong-su-thumb', 'Thumbnail Phóng sự Guốc mộc Bình Dương'],
          ['ws1-village', 'Làng nghề guốc mộc Bình Dương'],
          ['ws1-craft', 'Thủ công nghề guốc'],
        ),
      },
      {
        id: '27-mv-challenge',
        title: 'MV Remake “LỘC CỘC!” & Lộc Cộc Challenge',
        time: 'Tháng 4–8/2027',
        phase: 'GĐ2 · Lộc Cộc Hòa Nhịp',
        desc: 'MV Remake “LỘC CỘC!” do đại sứ hát trên beat dựng từ tiếng guốc thật, làm nhạc nền cho Lộc Cộc Challenge: mỗi tiếng guốc một lần đổi outfit từ áo dài sang đồ đường phố, phá định kiến guốc là “đồ xưa”.',
        poster: P('challenge-teasing'),
        gallery: g(
          ['challenge-teasing', 'Công bố Lộc Cộc Challenge'],
          ['challenge-recap', 'Tổng kết Lộc Cộc Challenge'],
          ['dai-su-pmc', 'Đại sứ thương hiệu dẫn dắt chiến dịch'],
        ),
      },
      {
        id: '27-ecom',
        title: 'Mở gian hàng TikTok Shop & Shopee',
        time: 'Từ Tháng 5/2027',
        phase: 'GĐ2 · Lộc Cộc Hòa Nhịp',
        desc: 'Chính thức mở gian hàng trên TikTok Shop và Shopee ngay giữa đợt cao điểm MV & Challenge để người trẻ thích là chọn mua được ngay.',
        poster: P('shopee-tiktok'),
        gallery: g(['shopee-tiktok', 'Gian hàng Mộc Giai Kỳ trên TikTok Shop & Shopee']),
      },
      {
        id: '27-unitour',
        title: 'Unitour “Lộc Cộc Giảng Đường”',
        time: 'Tháng 9–12/2027',
        phase: 'GĐ3 · Lộc Cộc Giảng Đường',
        desc: 'Mang guốc đến giảng đường cùng đại sứ và KOC sinh viên: xỏ thử trực tiếp, sải bước trên sàn catwalk thu âm tiếng bước chân, tự cảm nhận độ êm và quét QR nhận voucher mua sắm.',
        poster: P('unitour-official'),
        gallery: g(
          ['unitour-official', 'Công bố lịch trình Unitour Lộc Cộc Giảng Đường'],
          ['unitour-qa', 'Unitour Q&A – Giải đáp về guốc mộc'],
        ),
      },
      {
        id: '27-recap',
        title: 'Sale 11.11 – 12.12 & Tổng kết 2027',
        time: 'Tháng 11–12/2027',
        phase: 'GĐ3 · Lộc Cộc Giảng Đường',
        desc: 'Đẩy ưu đãi mùa sale cuối năm 11.11, 12.12 trên TMĐT và tổng kết hành trình năm đầu tiên đưa tiếng lộc cộc hòa nhịp phố thị.',
        poster: P('recap-2027'),
        gallery: g(['recap-2027', 'Tổng kết hành trình Mộc Giai Kỳ 2027']),
      },
    ],
  },
  {
    year: 2028,
    name: 'Vững bước chân mộc',
    theme: 'Tin tay nghề thật, thích tự sáng tạo cùng guốc mộc',
    color: '#ED2E8F',
    intro: 'Tạo niềm tin vào tay nghề thật và sự thích thú khi đưa guốc mộc vào cách mặc thường ngày qua chuỗi workshop, cuộc thi custom, triển lãm và fashion show.',
    coverImage: '/assets/years/2028.webp',
    phases: [
      { name: 'GĐ1 · Vững Tay Nghề Mộc', image: P('ws2-1') },
      { name: 'GĐ2 · Nét Mộc Chất Riêng', image: P('cuoc-thi-official') },
      { name: 'GĐ3 · Mộc Giao Thời', image: P('trien-lam-congbo') },
    ],
    recap: P('recap-2028'),
    milestones: [
      {
        id: '28-ws1',
        title: 'Workshop #1 “Dệt Gấm Trên Mộc”',
        time: 'Tháng 1–2/2028',
        phase: 'GĐ1 · Vững Tay Nghề Mộc',
        desc: 'Nghe nghệ nhân kể chuyện nghề, thấy người thật – xưởng thật – quy trình thật và tự tay đóng đôi guốc mộc đón Tết, song hành series “Nghề thật, người thật”.',
        poster: P('ws1-craft'),
        gallery: g(
          ['ws1-craft', 'Quy trình thủ công làm guốc mộc'],
          ['ws1-village', 'Chuyện nghề guốc Bình Dương'],
        ),
      },
      {
        id: '28-ws2',
        title: 'Workshop #2 Digital Art “Lộc Cộc Chất Riêng”',
        time: 'Tháng 3–4/2028',
        phase: 'GĐ1 · Vững Tay Nghề Mộc',
        desc: 'Hướng dẫn thiết kế quai guốc theo sở thích bằng digital art dịp 8/3 – 30/4 và in thử lên mẫu quai thật, mở ra góc nhìn mới rằng guốc mộc hoàn toàn hợp mặc đời thường.',
        poster: P('ws2-1'),
        gallery: g(
          ['ws2-1', 'Teaser Workshop #2 Digital Art'],
          ['ws2-2', 'Đếm ngược Workshop #2'],
          ['ws2-3', 'Giới thiệu Workshop Digital Art'],
          ['ws2-4', 'Gợi ý phối màu và họa tiết quai guốc'],
        ),
      },
      {
        id: '28-contest',
        title: 'Cuộc thi custom “Nét Mộc Chất Riêng”',
        time: 'Tháng 5–8/2028',
        phase: 'GĐ2 · Nét Mộc Chất Riêng',
        desc: 'Mời Gen Z tự chọn kiểu, màu và họa tiết thiết kế guốc trong kỳ nghỉ hè cùng 10 KOC sáng tạo và ban giám khảo chuyên môn; song song mở dịch vụ đặt guốc theo số đo trên TikTok Shop & Shopee.',
        poster: P('cuoc-thi-official'),
        gallery: g(
          ['cuoc-thi-teasing', 'Teasing cuộc thi Nét Mộc Chất Riêng'],
          ['cuoc-thi-official', 'Thể lệ & giải thưởng cuộc thi'],
          ['cuoc-thi-gk1', 'Giám khảo Kris Nguyen'],
          ['cuoc-thi-gk2', 'Giám khảo Nemoo'],
          ['cuoc-thi-moman', 'Tác phẩm mở màn'],
          ['cuoc-thi-vong3', 'Vòng 3 cuộc thi'],
          ['shopee-tiktok', 'Đặt guốc theo số đo trên TMĐT'],
        ),
      },
      {
        id: '28-expo',
        title: 'Triển lãm “Mộc Giao Thời”',
        time: 'Tháng 9–10/2028',
        phase: 'GĐ3 · Mộc Giao Thời',
        desc: 'Trưng bày guốc thủ công của nghệ nhân cạnh Top 10 thiết kế từ thí sinh dịp 20/10, tôn vinh sự giao thoa giữa nghề xưa và ý tưởng mới của thế hệ trẻ.',
        poster: P('trien-lam-congbo'),
        gallery: [
          { src: P('trien-lam-congbo'), alt: 'Công bố Triển lãm Mộc Giao Thời' },
          { src: '/assets/exhibition/walls/wall-01.webp', alt: 'Không gian trưng bày Mộc Giao Thời' },
          { src: P('trien-lam-recap'), alt: 'Recap Triển lãm Mộc Giao Thời' },
        ],
      },
      {
        id: '28-fashion',
        title: 'Fashion Show “Mộc Giai Kỳ”',
        time: 'Tháng 11–12/2028',
        phase: 'GĐ3 · Mộc Giao Thời',
        desc: 'Đưa guốc mộc lên sàn diễn cùng trang phục hiện đại của cả nam và nữ với màn mở màn của đại sứ thương hiệu, livestream đêm diễn và dàn KOL thời trang.',
        poster: P('fashion-teasing'),
        gallery: g(
          ['fashion-teasing', 'Teaser Fashion Show Mộc Giai Kỳ'],
          ['fashion-runway-1', 'Sàn diễn Fashion Show × Guốc Mộc'],
          ['fashion-kol-1', 'Dàn khách mời & KOL quảng bá'],
        ),
      },
      {
        id: '28-recap',
        title: 'Tổng kết năm 2028',
        time: 'Tháng 12/2028',
        phase: 'GĐ3 · Mộc Giao Thời',
        desc: 'Nhìn lại một năm bùng nổ sáng tạo: 2 workshop trải nghiệm, cuộc thi custom cộng đồng, triển lãm Mộc Giao Thời và đêm diễn Fashion Show.',
        poster: P('recap-2028'),
        gallery: g(['recap-2028', 'Tổng kết hành trình năm 2028']),
      },
    ],
  },
  {
    year: 2029,
    name: 'Lộc cộc chất riêng',
    theme: 'Tự làm, mua guốc và tự lan tỏa',
    color: '#0B2140',
    intro: 'Thúc đẩy hành động: trải nghiệm đóng guốc tại pop-up, tự tay custom cùng Bộ DIY tại nhà, sở hữu BST merch và để cộng đồng Gen Z tự lan tỏa Mộc Giai Kỳ.',
    coverImage: '/assets/years/2029.webp',
    phases: [
      { name: 'GĐ1 · Dệt Gấm Trên Mộc', image: P('popup1-official') },
      { name: 'GĐ2 · Chất Riêng Tự Tay', image: P('diy-1') },
      { name: 'GĐ3 · Chất Mộc Xuống Phố', image: P('merch-2') },
    ],
    recap: P('recap-3-nam'),
    milestones: [
      {
        id: '29-popup1',
        title: 'Pop-up #1 “Dệt Gấm Trên Mộc”',
        time: 'Tháng 1–3/2029',
        phase: 'GĐ1 · Dệt Gấm Trên Mộc',
        desc: 'Không gian trải nghiệm & workshop đóng guốc dịp Tết do đại sứ khai trương: khách tự đo chân, chọn quai gấm, tự đóng và mua ngay tại chỗ — xua tan nỗi lo guốc không êm, không vừa chân.',
        poster: P('popup1-official'),
        gallery: g(
          ['popup1-teasing', 'Teasing Pop-up #1 đo chân chọn quai'],
          ['popup1-official', 'Công bố Pop-up #1 Dệt Gấm Trên Mộc'],
          ['popup1-daisu', 'Đại sứ Phương Mỹ Chi khai trương Pop-up #1'],
        ),
      },
      {
        id: '29-tet-83',
        title: 'Sale Tết & Ưu đãi 8/3',
        time: 'Tháng 1–3/2029',
        phase: 'GĐ1 · Dệt Gấm Trên Mộc',
        desc: 'Tuyến gợi ý tự tay đóng guốc mộc làm quà tặng mùa Tết và 8/3 cùng ưu đãi đặc biệt trên TikTok Shop, Shopee và series “Khách thật phối đồ”.',
        poster: P('uu-dai-83'),
        gallery: g(['uu-dai-83', 'Ưu đãi quà tặng 8/3 Mộc Giai Kỳ']),
      },
      {
        id: '29-tvc',
        title: 'TVC “Lộc Cộc Chất Riêng” & Mở đặt trước DIY',
        time: 'Tháng 3–4/2029',
        phase: 'GĐ1 · Dệt Gấm Trên Mộc',
        desc: 'Cuối tháng 3 ra mắt TVC “Lộc Cộc Chất Riêng” trên YouTube, TikTok, Facebook cùng các bản cắt 15 giây, giới thiệu Bộ DIY và mở đặt trước.',
        poster: P('tvc-thumb'),
        gallery: [
          { src: P('tvc-thumb'), alt: 'Thumbnail TVC Lộc Cộc Chất Riêng' },
          { src: '/assets/shop/ba-bo-diy-v2.webp', alt: 'Ba Bộ DIY Làm Guốc Tại Nhà' },
        ],
      },
      {
        id: '29-diy',
        title: 'Tung Bộ DIY “Lộc Cộc Chất Riêng” & Sale 6.6',
        time: 'Tháng 5–8/2029',
        phase: 'GĐ2 · Chất Riêng Tự Tay',
        desc: 'Mang xưởng guốc về nhà dịp hè với 3 bộ DIY Denim, Bedazzled, Coquette kèm voucher mua đôi guốc hoàn chỉnh; KOC unbox, livestream custom tại nhà và siêu sale 6.6.',
        poster: P('diy-1'),
        gallery: [
          { src: P('diy-1'), alt: 'Ra mắt Bộ DIY Lộc Cộc Chất Riêng' },
          { src: P('diy-2'), alt: 'Giới thiệu Bộ DIY làm guốc tại nhà' },
          { src: P('megasale-66'), alt: 'Mega Sale 6.6' },
          { src: P('megasale-66-live'), alt: 'Livestream Mega Sale 6.6' },
        ],
      },
      {
        id: '29-merch-popup2',
        title: 'BST Merch “Chất Mộc Xuống Phố” & Pop-up #2',
        time: 'Tháng 9–12/2029',
        phase: 'GĐ3 · Chất Mộc Xuống Phố',
        desc: 'Ra mắt BST merch (túi tote, bandana, charm, móc khóa guốc mini) mùa tựu trường tại Pop-up #2 cùng set quà 20/10 và ưu đãi riêng cho khách cũ quay lại.',
        poster: P('merch-2'),
        gallery: g(
          ['merch-1', 'Teasing BST Merchandise Chất Mộc Xuống Phố'],
          ['merch-2', 'Ra mắt BST Merchandise Chất Mộc Xuống Phố'],
          ['popup2-teasing', 'Teasing Pop-up #2 dịp 20/10'],
          ['popup2-official', 'Công bố Pop-up #2 Hẹn nàng ghé Mộc'],
        ),
      },
      {
        id: '29-megasale',
        title: 'Mega Livestream 9.9 · 20/10 · 11.11 · 12.12',
        time: 'Tháng 9–12/2029',
        phase: 'GĐ3 · Chất Mộc Xuống Phố',
        desc: 'Chuỗi mega livestream cùng KOC qua các mùa lễ cuối năm, lan tỏa ảnh và đánh giá thực tế từ cộng đồng Gen Z mang guốc Mộc Giai Kỳ.',
        poster: P('megasale-99-1'),
        gallery: g(
          ['megasale-99-1', 'Mega Sale 9.9'],
          ['megasale-99-2', 'Ưu đãi 9.9 kèm móc khóa giới hạn'],
          ['megasale-1212-1', 'Chuyến tàu Mega Sale 12.12'],
          ['megasale-1212-2', 'Mega Livestream 12.12 cùng KOC'],
        ),
      },
      {
        id: '29-recap',
        title: 'PR Tổng kết hành trình 3 năm',
        time: 'Tháng 11–12/2029',
        phase: 'GĐ3 · Chất Mộc Xuống Phố',
        desc: 'Khép lại ba năm “Dệt gấm trên mộc – Lộc cộc chất riêng” với những dấu ấn và hình ảnh cộng đồng người trẻ mang guốc Mộc Giai Kỳ xuống phố.',
        poster: P('recap-3-nam'),
        gallery: g(['recap-3-nam', 'Tổng kết hành trình 3 năm 2027–2029']),
      },
    ],
  },
];
