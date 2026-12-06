import { usePageMeta } from '../lib/seo';
import { BRAND } from '../data/site';
import './info.css';

const DOCS = [
  { t: 'WEBSITE – Kế hoạch website Mộc Giai Kỳ', d: 'Cấu trúc trang, lời thoại mascot, cơ chế Hộ Chiếu Dấu Mộc, triển lãm và cửa hàng.' },
  { t: 'Brand Guideline Mộc Giai Kỳ', d: 'Logo, bảng màu (#ED2E8F, #E95DA2, #3FD1CD, #0B2140, #B7FDD5, #F5F5F5), font chữ, mascot.' },
  { t: 'GIA\'S – Guốc Mộc Bình Dương (deck chiến lược)', d: 'Key Visual, Big Idea, insight, bảng PESO và lộ trình 2027–2029, tư liệu làng nghề.' },
  { t: 'Masterplan – Tổng content', d: 'Danh sách nội dung, chuỗi Lộc Cộc Kể Chuyện #1–#11, trạng thái các hạng mục.' },
  { t: 'Caption Facebook / Instagram', d: 'Văn bản đã duyệt cho đại sứ, Unitour, workshop, cuộc thi, triển lãm, pop-up, Bộ DIY.' },
  { t: 'Bộ DIY', d: 'Thành phần và hình ảnh ba bộ DIY Denim, Bedazzled, Coquette.' },
  { t: 'Tư liệu hình ảnh trong thư mục Drive của nhóm', d: 'Poster, ảnh runway, KOL, timeline, tác phẩm Top 10.' },
];
const MISSING = [
  'Tám ảnh render 3D phối cảnh triển lãm Mộc Giao Thời (6 góc tường, sàn, trần) — đang dùng ảnh tạm mang tính tượng trưng.',
  'File 3D (GLB) của guốc / không gian triển lãm.',
  'Video Brand Film (đang dời lịch).',
  'Video phóng sự “Dấu Mộc Thời Gian”.',
  'Âm thanh gốc: tiếng guốc thật và giọng mascot — hiện dùng âm thanh tổng hợp bằng Web Audio.',
  'Bộ ảnh Lookbook Guốc Mộc (5 bộ sưu tập).',
  'Poster Mega Sale 11.11.',
  'Bảng size chính thức — hiện dùng bảng size minh hoạ.',
  'Câu chuyện chi tiết của tác phẩm Top 04–10.',
  'Ảnh tách nền (PNG trong suốt) của từng phụ kiện trong bộ kit và ảnh hộp đóng gói.',
  'Hồ sơ mascot chính thức (tính cách, tiểu sử Lộc & Cộc).',
];

export default function Sources() {
  usePageMeta('Nguồn tư liệu & dự án', 'Nguồn tư liệu, thông tin dự án và danh sách tài nguyên đang chờ bổ sung của website Mộc Giai Kỳ.');
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Nguồn tư liệu & dự án</span>
          <h1 className="h-xl">Từ tư liệu đến trải nghiệm</h1>
          <p className="lead">{BRAND.project}</p>
          <p className="sim-note">{BRAND.simNotice}</p>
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
