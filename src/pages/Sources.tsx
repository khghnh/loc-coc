import { usePageMeta } from '../lib/seo';
import { BRAND } from '../data/site';
import './info.css';

const DOCS = [
  { t: 'WEBSITE – Kế hoạch website Mộc Giai Kỳ', d: 'Cấu trúc trang, lời thoại mascot, cơ chế Hộ Chiếu Dấu Mộc, triển lãm và cửa hàng.' },
  { t: 'Brand Guideline Mộc Giai Kỳ', d: 'Logo, bảng màu (#ED2E8F, #E95DA2, #3FD1CD, #0B2140, #B7FDD5, #F5F5F5), font chữ, mascot.' },
  { t: 'MASTERPLAN UPDATE (2027–2029)', d: 'Big Idea, Key Message, Slogan, Customer Insight và định hướng chiến lược truyền thông 3 năm.' },
  { t: 'Masterplan – Tổng content', d: 'Danh sách nội dung, chuỗi Lộc Cộc Kể Chuyện, TVC Lộc Cộc Chất Riêng và Phóng sự Guốc Mộc.' },
  { t: 'Caption Facebook / Instagram', d: 'Văn bản đã duyệt cho đại sứ, Unitour, workshop, cuộc thi, triển lãm, pop-up, Bộ DIY.' },
  { t: 'Bộ DIY & Lookbook Mộc Giai Kỳ', d: 'Thành phần ba bộ DIY Denim, Bedazzled, Coquette, Lookbook 26 trang và tạp chí Collab Kilomet109.' },
  { t: 'Thư viện hình ảnh PIC & phối cảnh 3D phòng triển lãm', d: 'Poster hoạt động, ảnh runway, KOL, 8 góc không gian triển lãm, bộ ảnh guốc 360° và tác phẩm Top 10.' },
];
const MISSING = [
  'Âm thanh thu âm gốc: tiếng guốc thật và giọng lồng tiếng mascot — hiện dùng âm thanh tổng hợp bằng Web Audio.',
  'Câu chuyện chi tiết của tác phẩm Top 04–10.',
  'Ảnh tách nền của từng phụ kiện lẻ trong bộ kit và ảnh hộp đóng gói.',
];

export default function Sources() {
  usePageMeta('Nguồn tư liệu & dự án', 'Nguồn tư liệu và thông tin dự án Mộc Giai Kỳ.');
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Nguồn tư liệu & dự án</span>
          <h1 className="h-xl">Từ tư liệu đến trải nghiệm</h1>
          <p className="lead">{BRAND.project}</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container info-narrow">
          <h2 className="h-m">Tài liệu nguồn của nhóm</h2>
          <ul className="src-list">{DOCS.map((d) => <li key={d.t}><strong>{d.t}</strong><span>{d.d}</span></li>)}</ul>

          <h2 className="h-m" style={{ marginTop: 40 }}>Tư liệu văn hoá được tham khảo</h2>
          <p>Thông tin về làng nghề guốc Phú Văn (Thủ Dầu Một), Bình Nhâm (Thuận An), các loại gỗ làm guốc, kiểu dáng guốc truyền thống và quy trình làm guốc thủ công được tổng hợp từ phần nghiên cứu trong deck chiến lược của nhóm. Website không bổ sung số liệu ngoài tài liệu.</p>

          <h2 className="h-m" style={{ marginTop: 40 }}>Phông chữ & âm thanh</h2>
          <ul className="src-list">
            <li><strong>Daybreaker</strong><span>Phông tiêu đề theo Brand Guideline, tải cục bộ.</span></li>
            <li><strong>SVN-Gilroy</strong><span>Phông nội dung theo Brand Guideline, tải cục bộ.</span></li>
            <li><strong>Âm thanh</strong><span>Tự tổng hợp bằng Web Audio API (tiếng “lộc cộc”, lật trang, đóng dấu); không dùng file âm thanh có bản quyền.</span></li>
          </ul>

          <h2 className="h-m" style={{ marginTop: 40 }} id="tai-nguyen-thieu">Tài nguyên đang chờ bổ sung</h2>
          <p className="muted">Những vị trí dưới đây đang dùng placeholder thương hiệu và có thể thay bằng tư liệu chính thức mà không cần đổi cấu trúc website.</p>
          <ol className="missing-list">{MISSING.map((m) => <li key={m}>{m}</li>)}</ol>
        </div>
      </section>
    </div>
  );
}
