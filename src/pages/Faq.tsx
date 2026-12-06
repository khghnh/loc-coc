import { useState } from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/seo';
import { ROUTES } from '../data/site';
import { Mascot } from '../components/Mascot';
import { Chevron } from '../components/Icons';
import './info.css';

const FAQ: { group: string; items: { q: string; a: JSX.Element | string }[] }[] = [
  {
    group: 'Về thương hiệu & dự án',
    items: [
      { q: 'Mộc Giai Kỳ ra đời với sứ mệnh gì?', a: 'Mộc Giai Kỳ gìn giữ phần đế mộc theo nghề guốc trăm năm của Bình Dương, kết hợp quai gấm mang tinh thần Gen Z và quyền tự do custom để tiếng “lộc cộc” trở lại trong nhịp sống hiện đại.' },
      { q: 'Làm sao đặt mua Bộ DIY Làm Guốc Tại Nhà?', a: 'Bạn vào Cửa Hàng Mộc, chọn phong cách Denim, Bedazzled hoặc Coquette, chọn size chân phù hợp và thêm vào giỏ hàng để đặt mua.' },
      { q: 'Dữ liệu trải nghiệm của tôi được lưu ở đâu?', a: 'Website lưu tiến độ Hộ Chiếu Dấu Mộc, giỏ hàng và thiết kế Studio ngay trên trình duyệt của bạn (localStorage) để tiện tiếp tục bất cứ lúc nào.' },
      { q: 'Làm sao xoá dữ liệu đã lưu?', a: <>Vào <Link to={ROUTES.passport}>Hộ Chiếu Dấu Mộc</Link> để đặt lại hành trình, hoặc xoá dữ liệu trang web trong cài đặt trình duyệt.</> },
    ],
  },
  {
    group: 'Trải nghiệm',
    items: [
      { q: 'Lộc và Cộc là ai?', a: <>Hai mascot đồng hành của Mộc Giai Kỳ. Lộc dẫn bạn khám phá văn hoá, làng nghề, hành trình và triển lãm; Cộc đồng hành cùng Mộc Studio 360°, Mộc Xuống Phố và Cửa Hàng Mộc. <Link to={ROUTES.mascots}>Gặp Lộc & Cộc</Link>.</> },
      { q: 'Làm sao tắt lời thoại hoặc hiệu ứng chuyển động?', a: 'Bấm nút “⋯” cạnh ảnh mascot ở góc màn hình (hoặc mở menu trên điện thoại) để tắt lời thoại hướng dẫn hay bật chế độ giảm chuyển động. Nút hình chiếc guốc trên thanh điều hướng dùng để bật/tắt âm thanh.' },
      { q: 'Làm sao nhận đủ 6 dấu Mộc?', a: 'Đọc câu chuyện làng nghề trong Lộc Cộc Kể Chuyện, hoàn thành minigame “Thử tài nghệ nhân”, khám phá đủ 6 góc triển lãm Mộc Giao Thời, lưu hoặc xuất một thiết kế trong Mộc Studio, mở cột mốc của đủ 3 năm trên Hành Trình Mộc và hoàn tất đặt hàng một bộ DIY.' },
      { q: 'Thiết kế trong Mộc Studio được lưu ở đâu?', a: 'Trên trình duyệt của bạn. Bạn cũng có thể xuất thiết kế thành ảnh PNG để lưu về máy.' },
    ],
  },
  {
    group: 'Bộ DIY làm guốc tại nhà',
    items: [
      { q: 'Trong mỗi bộ DIY có gì?', a: 'Mỗi bộ gồm guốc mộc, 1 quai trong, 8 cây đinh, búa, keo dán, nhíp gắp cùng phụ kiện riêng theo phong cách Denim, Bedazzled hoặc Coquette.' },
      { q: 'Giá mỗi bộ là bao nhiêu?', a: 'Mỗi bộ DIY có giá 199.000 VNĐ.' },
      { q: 'Chọn size thế nào?', a: 'Bạn đo chiều dài bàn chân từ gót đến đầu ngón dài nhất và đối chiếu bảng quy đổi ngay trên trang chi tiết sản phẩm.' },
      { q: 'Đóng quai guốc như thế nào?', a: 'Đặt quai ngang ôm qua mu bàn chân, nghiêng đế guốc và đóng bốn đinh ở mỗi bên hông đế. Bạn có thể thử công đoạn “Đóng guốc” ở góc 05 triển lãm Mộc Giao Thời.' },
    ],
  },
];

export default function Faq() {
  usePageMeta('Câu hỏi thường gặp', 'Giải đáp về Mộc Giai Kỳ, Hộ Chiếu Dấu Mộc, Mộc Studio 360° và Bộ DIY làm guốc tại nhà.');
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
