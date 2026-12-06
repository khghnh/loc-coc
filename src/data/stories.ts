/**
 * Nội dung cuốn sách tương tác “Lộc Cộc Kể Chuyện”.
 * Rút gọn (40–80 từ) từ series bài đăng Lộc Cộc Kể Chuyện #1–#11 của Mộc Giai Kỳ — không đăng nguyên caption.
 * Mục lục 10 nội dung theo đúng thứ tự trong tài liệu WEBSITE.
 */
export type StoryInteraction = 'anatomy' | 'origin' | 'village' | 'aodai' | 'woods' | 'styles' | 'sound' | 'compare' | 'video' | 'process';

export interface Story {
  n: number;
  title: string;
  series: string;          // số bài trong series gốc
  image: string;
  imageAlt: string;
  body: string;
  interaction: StoryInteraction;
  /** Lời Cộc đứng ngoài cuốn sách giới thiệu câu chuyện */
  mascotLine: string;
}

export const BOOK = {
  title: 'LỘC CỘC KỂ CHUYỆN',
  subtitle: 'Mỗi bước chân – Một câu chuyện',
  intro: 'Có những câu chuyện bắt đầu từ tiếng lộc cộc. Hãy cùng Cộc mở từng trang sách nha!',
  cta: 'Mở sách cùng Cộc',
};

/** Trang 0 = bìa, 1–2 = mục lục, câu chuyện n chiếm trang 2n+1 (trái) và 2n+2 (phải), trang 23 = bìa sau */
export const TOTAL_PAGES = 24;
export const TOC_PAGE = 1;
export const BACK_PAGE = TOTAL_PAGES - 1;
export const storyLeftPage = (n: number) => 2 * n + 1;
export const storyOfPage = (p: number) => (p >= 3 && p <= 22 ? Math.floor((p - 3) / 2) + 1 : null);

export const STORIES: Story[] = [
  {
    n: 1, title: 'Guốc mộc là gì?', series: '#1', image: '/assets/stories/lcck-01.webp',
    imageAlt: 'Poster Lộc Cộc Kể Chuyện #1: Guốc mộc là gì? – đôi guốc hồng quai gấm giữa núi non và dải lụa',
    body: 'Guốc mộc là kiểu dép truyền thống có phần đế làm từ gỗ tự nhiên, kết hợp quai ngang hoặc quai chéo để giữ chân. Thiết kế tối giản, thoáng chân, mộc mạc mà rất duyên. Dễ nhận ra nhất là phom dáng gọn gàng, đế gỗ chắc chắn tạo dáng đi uyển chuyển và tiếng “lộc cộc” mỗi khi bước xuống nền gạch.',
    interaction: 'anatomy', mascotLine: 'Chạm vào từng phần của đôi guốc để Cộc giải thích nha!',
  },
  {
    n: 2, title: 'Nguồn gốc guốc mộc Việt Nam', series: '#2', image: '/assets/stories/lcck-02.webp',
    imageAlt: 'Poster Lộc Cộc Kể Chuyện #2: Guốc mộc đến từ đâu? – đôi guốc gỗ quai gấm trên bậc gạch cũ',
    body: 'Ngày xưa, phần lớn người Việt đi chân đất — giày dép từng là món khá “xa xỉ” với nhiều gia đình. Rồi đôi guốc mộc xuất hiện và dần trở thành “đôi giày quốc dân”. Hơn trăm năm trôi qua, guốc mộc đã đi từ bờ ruộng lên phố, rồi lên cả sàn diễn thời trang.',
    interaction: 'origin', mascotLine: 'Bấm từng mốc để đi một vòng hơn trăm năm cùng đôi guốc nè!',
  },
  {
    n: 3, title: 'Làng nghề guốc mộc Bình Dương', series: '#3', image: '/assets/stories/lcck-03.webp',
    imageAlt: 'Poster Lộc Cộc Kể Chuyện #3: Chuyện về “thủ phủ guốc” trăm năm ở Bình Dương',
    body: 'Từ đầu thế kỷ 20, nghề làm guốc ở Phú Văn (Thủ Dầu Một) và Bình Nhâm (Thuận An) đã nổi tiếng; guốc Bình Nhâm từng theo thương lái sang tận Đông Nam Á, châu Âu. Ngày nay, xóm guốc Phú Thọ chỉ còn khoảng 7 hộ giữ nghề — những người thợ vẫn tự tay xẻ, lọng, cắt từng đôi guốc.',
    interaction: 'village', mascotLine: 'Đây là “thủ phủ guốc” hơn trăm tuổi đó! Đọc xong là bạn nhận dấu Khám phá làng nghề.',
  },
  {
    n: 4, title: 'Guốc mộc và tà áo dài', series: '#4', image: '/assets/stories/lcck-04.webp',
    imageAlt: 'Poster Lộc Cộc Kể Chuyện #4: Guốc mộc và tà áo dài – dải lụa hồng và đôi guốc bên hồ sen',
    body: 'Hình ảnh người phụ nữ Việt trong tà áo dài thướt tha thường đi cùng đôi guốc mộc giản dị. Tiếng guốc lộc cộc trên phố, sân trường hay hiên nhà xưa gợi nhớ vẻ đẹp dịu dàng, nền nã. Cùng tà áo dài, đôi guốc tôn lên dáng vẻ thanh thoát và kể câu chuyện về nét đẹp được gìn giữ qua bao thế hệ.',
    interaction: 'aodai', mascotLine: 'Lật ba tấm thẻ ký ức để nghe tiếng guốc ở từng nơi nha!',
  },
  {
    n: 5, title: 'Các loại gỗ chế tác guốc', series: '#5', image: '/assets/stories/lcck-05.webp',
    imageAlt: 'Poster Lộc Cộc Kể Chuyện #5: Gỗ nào làm nên một đôi guốc? – ba lát gỗ tròn xếp chồng',
    body: 'Lim, xoan hay… gỗ bàn học? Đáp án là gỗ xoan! Ở xóm guốc Thủ Dầu Một, những khúc gỗ xoan vẫn được phơi đầy sân nắng trước khi lên khuôn. Thợ chọn xoan vì gỗ nhẹ, mang cả ngày vẫn thoải mái, lại bền, ít mối mọt và mỗi đôi có một đường vân riêng.',
    interaction: 'woods', mascotLine: 'Nhấn từng mẫu gỗ xem sao — đoán thử loại nào nhẹ nhất?',
  },
  {
    n: 6, title: 'Các kiểu dáng guốc truyền thống', series: '#7', image: '/assets/stories/lcck-07.webp',
    imageAlt: 'Poster Lộc Cộc Kể Chuyện #7: Guốc mộc trong đời sống người Việt xưa – bốn khung tranh minh hoạ',
    body: 'Mỗi người, mỗi vùng lại có một dáng guốc riêng. Guốc nữ có đế thắt eo mềm mại như đồng hồ cát, guốc nam dáng đế thẳng gọi là “guốc tam bản”. Huế có “guốc kinh”, còn Sài Gòn có kiểu guốc quai đóng đinh được nhắc đến từ khoảng năm 1910. Mỗi kiểu dáng mang theo dấu ấn văn hóa của một vùng đất.',
    interaction: 'styles', mascotLine: 'Chạm từng mẫu guốc để mở chi tiết nha!',
  },
  {
    n: 7, title: 'Tiếng lộc cộc đến từ đâu?', series: '#8', image: '/assets/stories/lcck-08.webp',
    imageAlt: 'Poster Lộc Cộc Kể Chuyện #8: Guốc mộc và tiếng “lộc cộc” – đôi guốc hồng đang bước',
    body: 'Khác với những đôi giày hiện đại, guốc mộc có phần đế làm từ gỗ cứng cùng quai đơn giản. Mỗi bước chân, đế gỗ chạm mặt đất tạo nên âm thanh giòn giã, vui tai — dấu ấn riêng của guốc mộc Việt Nam. Tiếng guốc gợi nhớ những con đường xưa, mái hiên nhà cũ và nhịp sống bình dị của một thời.',
    interaction: 'sound', mascotLine: 'Nhấn vào đôi guốc để nghe tiếng lộc cộc nè! (Nhớ bật âm thanh nha)',
  },
  {
    n: 8, title: 'Sự khác biệt giữa guốc xưa và guốc nay', series: '#11', image: '/assets/stories/lcck-11.webp',
    imageAlt: 'Poster Lộc Cộc Kể Chuyện #11: Khi dáng guốc xưa “gặp” gu thời nay – ba nhân vật Gen Z mang guốc',
    body: 'Guốc xưa mộc mạc với đế gỗ trơn và quai đơn giản. Guốc nay của Mộc Giai Kỳ vẫn giữ phần đế mộc theo nghề truyền thống, khoác thêm quai gấm họa tiết Việt, chi tiết khảm trai và quyền tự do custom — để đôi guốc không chỉ hợp tà áo dài mà còn bước cùng daily, vintage hay fashion look.',
    interaction: 'compare', mascotLine: 'Kéo thanh trượt để thấy guốc xưa “gặp” gu thời nay!',
  },
  {
    n: 9, title: 'Phóng sự Dấu Mộc Thời Gian', series: '#10', image: '/assets/stories/lcck-10.webp',
    imageAlt: 'Poster Lộc Cộc Kể Chuyện #10: Điều gì đã khơi nguồn cho hành trình của Mộc Giai Kỳ – nghệ nhân và mascot',
    body: 'Vì sao Mộc Giai Kỳ chọn guốc mộc Bình Dương để bắt đầu câu chuyện? Xuất phát từ mong muốn thay đổi góc nhìn của người trẻ, Mộc Giai Kỳ kể lại nghề thủ công truyền thống theo cách gần gũi và mới mẻ. Phóng sự “Dấu Mộc Thời Gian” sẽ lưu lại câu chuyện ấy bằng hình ảnh.',
    interaction: 'video', mascotLine: 'Phóng sự đang được hoàn thiện — Cộc sẽ báo bạn khi có video nha!',
  },
  {
    n: 10, title: 'Quy trình chế tác guốc mộc', series: '#9', image: '/assets/stories/lcck-09.webp',
    imageAlt: 'Poster Lộc Cộc Kể Chuyện #9: Guốc mộc – vì sao được làm thủ công? – đôi guốc trên bàn thợ',
    body: 'Một đôi guốc mộc được tạo nên từ gỗ, từ sự tỉ mỉ, kiên nhẫn và đôi bàn tay người thợ. Từ chọn gỗ, tạo dáng đến mài nhẵn từng đường nét, mỗi công đoạn đều cần chăm chút để đôi guốc vừa đẹp, vừa hợp bước chân — điều máy móc khó lòng thay thế trọn vẹn.',
    interaction: 'process', mascotLine: 'Thử tài nghệ nhân không? Xếp đúng sáu công đoạn là có huy hiệu “Nghệ nhân nhí” đó!',
  },
];

/* ---------- Dữ liệu cho các tương tác trong sách ---------- */
export const ANATOMY = [
  { id: 'de', label: 'Đế gỗ', text: 'Làm từ gỗ tự nhiên, chắc chắn — tạo nên dáng đi uyển chuyển của người mang.' },
  { id: 'quai', label: 'Quai guốc', text: 'Quai ngang hoặc quai chéo để giữ chân. Mộc Giai Kỳ khoác thêm quai gấm họa tiết Việt.' },
  { id: 'tieng', label: 'Tiếng “lộc cộc”', text: 'Âm thanh đặc trưng mỗi khi đế gỗ bước xuống nền gạch. Nhấn lần nữa để nghe!' },
];

export const ORIGIN = [
  { k: 'Thuở xưa', text: 'Phần lớn người Việt đi chân đất, từ ra đồng làm lụng đến ra chợ mua bán.' },
  { k: 'Đôi guốc đầu tiên', text: 'Đế đẽo dày từ gỗ vông, quai làm từ vỏ dừa khô — đúng tinh thần “có gì dùng nấy”.' },
  { k: 'Năm 1910', text: 'Sài Gòn có kiểu guốc một quai đóng đinh, gọi là “guốc Sài Gòn”, rồi lan ra khắp cả nước.' },
  { k: 'Về sau', text: 'Guốc được sơn màu, có thêm quai nhựa, quai da, quai nhung, quai thêu, ngày càng điệu đà.' },
  { k: 'Hôm nay', text: 'Từ bờ ruộng lên phố, rồi lên cả sàn diễn thời trang.' },
];

/** Mốc làng nghề theo tư liệu nghiên cứu của dự án (deck chiến lược) */
export const VILLAGE = [
  { k: '1901', text: 'Hơn 80 hộ làm guốc ở ấp Phú Văn.' },
  { k: '1920–1970', text: 'Gần 1.000 thợ; guốc theo thương lái sang Đông Nam Á, châu Âu.' },
  { k: '1999', text: 'Đường Xóm Guốc được công nhận.' },
  { k: 'Hôm nay', text: 'Khoảng 7 hộ còn giữ nghề ở xóm guốc Phú Thọ.' },
];

export const AODAI = [
  { k: 'Con phố', text: 'Tiếng guốc lộc cộc trên từng con phố — thanh âm thân thuộc của một thời.' },
  { k: 'Sân trường', text: 'Đôi guốc mộc đi cùng tà áo dài thướt tha, tôn lên dáng vẻ thanh thoát.' },
  { k: 'Hiên nhà xưa', text: 'Gợi nhớ vẻ đẹp dịu dàng, nền nã của người phụ nữ Việt Nam.' },
];

export const WOODS = [
  { id: 'xoan', name: 'Gỗ xoan', tone: ['#F1D9C4', '#DDB596'], best: true, text: 'Nhẹ, bền, ít mối mọt, vân đẹp — mỗi đôi một đường vân riêng. Lựa chọn của xóm guốc Thủ Dầu Một.' },
  { id: 'vong', name: 'Gỗ vông', tone: ['#F6EADB', '#E7D3BB'], text: 'Nhẹ và mộc mạc — chất liệu đẽo nên những đôi guốc đầu tiên của ông bà.' },
  { id: 'mit', name: 'Gỗ mít, xoài', tone: ['#F3DFC9', '#E2C3A4'], text: 'Từng được dùng làm guốc trước đây, gần gũi với vườn nhà người Việt.' },
  { id: 'lim', name: 'Gỗ lim', tone: ['#D9B4A3', '#B78A7A'], text: 'Đẹp thật, nhưng nặng như… bài tập cuối kỳ! Không hợp để mang cả ngày.' },
];

export const STYLES = [
  { id: 'nu', name: 'Guốc nữ thắt eo', text: 'Đế thắt eo mềm mại như dáng đồng hồ cát, tôn bước đi duyên dáng.' },
  { id: 'nam', name: 'Guốc nam tam bản', text: 'Dáng đế thẳng, chắc chắn — thường được gọi là “guốc tam bản”.' },
  { id: 'kinh', name: 'Guốc kinh (Huế)', text: 'Kiểu guốc gắn với đất cố đô Huế, mang dấu ấn văn hóa riêng của vùng đất.' },
  { id: 'sg', name: 'Guốc Sài Gòn', text: 'Một quai đóng đinh, được nhắc đến từ khoảng năm 1910, rồi lan ra khắp cả nước.' },
];

export const PROCESS_STEPS = [
  { id: 'chon-go', label: 'Chọn gỗ', hint: 'Chọn khúc gỗ nhẹ, bền, vân đẹp.' },
  { id: 'tao-hinh', label: 'Tạo hình', hint: 'Vẽ dáng, lọng mặt và cắt bụng guốc.' },
  { id: 'mai-nhan', label: 'Mài nhẵn', hint: 'Mài thô rồi mài tinh từng đường nét.' },
  { id: 'son-bong', label: 'Sơn bóng', hint: 'Sơn, vẽ và phủ bóng bề mặt gỗ.' },
  { id: 'tao-quai', label: 'Tạo quai', hint: 'Chuẩn bị quai ôm vừa mu bàn chân.' },
  { id: 'dong-guoc', label: 'Đóng guốc', hint: 'Đóng đinh cố định quai vào hai bên hông đế.' },
];

/** Phóng sự — điền đường dẫn video khi có file (vd. /assets/video/dau-moc-thoi-gian.mp4) */
export const DOCUMENTARY = { title: 'Dấu Mộc Thời Gian', videoSrc: '' as string, poster: '/assets/craft/artisan.webp' };
