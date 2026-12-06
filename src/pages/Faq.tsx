import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/seo';
import { ROUTES } from '../data/site';
import { Mascot } from '../components/Mascot';
import { Chevron } from '../components/Icons';
import './info.css';

const FAQ: { group: string; items: { q: string; a: JSX.Element | string }[] }[] = [
  {
    group: 'Về website & dự án',
    items: [
      { q: 'Mộc Giai Kỳ là thương hiệu thật hay mô phỏng?', a: 'Mộc Giai Kỳ là thương hiệu trong đồ án học phần Chiến lược Quảng Cáo – Khoa Quan hệ Công chúng & Truyền thông, Trường Đại học Văn Lang. Toàn bộ hoạt động 2027–2029 là kế hoạch truyền thông mô phỏng.' },
      { q: 'Tôi có thể mua hàng thật trên website không?', a: 'Không. Giỏ hàng, thanh toán và xác nhận đơn chỉ là trải nghiệm mô phỏng: không kết nối cổng thanh toán, không phát sinh giao dịch và không gửi thông tin đi đâu cả.' },
      { q: 'Website có thu thập dữ liệu của tôi không?', a: 'Không. Website chạy hoàn toàn trên trình duyệt. Chỉ những dữ liệu không nhạy cảm (giỏ hàng, dấu Mộc, mascot đã chọn, thiết kế Studio, cài đặt âm thanh) được lưu trong bộ nhớ cục bộ (localStorage) của chính trình duyệt bạn. Thông tin người nhận ở trang thanh toán mô phỏng không được lưu.' },
      { q: 'Làm sao xoá dữ liệu đã lưu?', a: <>Vào <Link to={ROUTES.passport}>Hộ Chiếu Dấu Mộc</Link> để đặt lại hành trình, hoặc xoá dữ liệu trang web trong cài đặt trình duyệt.</> },
    ],
  },
  {
    group: 'Trải nghiệm',
    items: [
      { q: 'Lộc và Cộc là ai?', a: <>Hai mascot đồng hành của Mộc Giai Kỳ. Lộc dẫn bạn khám phá văn hoá, làng nghề, triển lãm và hành trình; Cộc đồng hành cùng minigame, Mộc Studio và mua sắm DIY. <Link to={ROUTES.mascots}>Gặp Lộc & Cộc</Link>.</> },
      { q: 'Làm sao tắt lời thoại hoặc hiệu ứng chuyển động?', a: 'Bấm nút “⋯” cạnh ảnh mascot ở góc màn hình (hoặc mở menu trên điện thoại) để tắt lời thoại hướng dẫn hay bật chế độ giảm chuyển động. Nút hình chiếc guốc trên thanh điều hướng dùng để bật/tắt âm thanh.' },
      { q: 'Làm sao nhận đủ 6 dấu Mộc?', a: 'Đọc câu chuyện làng nghề trong Lộc Cộc Kể Chuyện, hoàn thành minigame “Thử tài nghệ nhân”, khám phá đủ 6 góc triển lãm Mộc Giao Thời, lưu hoặc xuất một thiết kế trong Mộc Studio, mở cột mốc của đủ 3 năm trên Hành Trình Mộc và hoàn tất một đơn hàng DIY mô phỏng.' },
      { q: 'Thiết kế trong Mộc Studio được lưu ở đâu?', a: 'Trên trình duyệt của bạn. Bạn cũng có thể xuất thiết kế thành ảnh PNG để lưu về máy.' },
    ],
  },
  {
    group: 'Bộ DIY làm guốc tại nhà',
    items: [
      { q: 'Trong mỗi bộ DIY có gì?', a: 'Mỗi bộ gồm guốc mộc, 1 quai trong, 8 cây đinh, búa, keo dán, nhíp gắp cùng phụ kiện riêng theo phong cách Denim, Bedazzled hoặc Coquette.' },
      { q: 'Giá mỗi bộ là bao nhiêu?', a: 'Mỗi bộ được giới thiệu với mức 199.000 VNĐ trong kế hoạch mô phỏng.' },
      { q: 'Chọn size thế nào?', a: 'Trang sản phẩm có bảng size minh hoạ. Bảng size chính thức sẽ được bổ sung; hãy xem đây là gợi ý tham khảo.' },
      { q: 'Đóng quai guốc như thế nào?', a: 'Đặt quai ngang ôm qua mu bàn chân, nghiêng đế guốc và đóng bốn đinh ở mỗi bên hông đế. Bạn có thể thử mô phỏng công đoạn “Đóng guốc” ở góc 05/06 triển lãm Mộc Giao Thời.' },
    ],
  },
];

export default function Faq() {
  usePageMeta('Câu hỏi thường gặp', 'Giải đáp về website mô phỏng Mộc Giai Kỳ, Hộ Chiếu Dấu Mộc, Mộc Studio và Bộ DIY làm guốc tại nhà.');
  const [open, setOpen] = useState<string | null>(FAQ[0].items[0].q);
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Hỏi Lộc & Cộc</span>
          <h1 className="h-xl">Câu hỏi thường gặp</h1>
          <p className="lead">Những điều bạn có thể thắc mắc khi ghé thăm thế giới Mộc Giai Kỳ.</p>
        </div>
        <Mascot who="both" className="page-hero-mascot" alt="Lộc và Cộc" />
      </section>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container info-narrow">
          {FAQ.map((g) => (
            <div key={g.group} className="faq-group">
              <h2 className="h-m">{g.group}</h2>
              {g.items.map((it) => {
                const on = open === it.q;
                return (
                  <div key={it.q} className={`faq-item ${on ? 'open' : ''}`}>
                    <button aria-expanded={on} onClick={() => setOpen(on ? null : it.q)}>
                      <span>{it.q}</span><Chevron width={20} />
                    </button>
                    <div className="faq-a" hidden={!on}><p>{it.a}</p></div>
                  </div>
                );
              })}
            </div>
          ))}
          <p className="muted">Chưa thấy câu trả lời? <Link to={ROUTES.contact}>Liên hệ Mộc Giai Kỳ</Link> qua mạng xã hội.</p>
        </div>
      </section>
    </div>
  );
}
