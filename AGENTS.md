# AGENTS.md

## Kiến trúc
SPA tĩnh (Vite + React + TS) chạy hoàn toàn trên trình duyệt. `netlify.toml`: build `npm run build`, publish `dist`, redirect `/* → /index.html 200`.

## Thư mục chính
- `src/components/` – Nav, Footer, Layout, Guide (mascot dock + dải lụa chuyển trang + FX đóng dấu), Modal, Img (fallback placeholder, không bao giờ hiện ảnh lỗi), StampArt, Icons.
- `src/pages/` – Home, Mascots, Journey, Street, Passport, Faq, Contact, Sources, NotFound; `stories/` (flipbook + minigame), `exhibition/` (triển lãm lục giác), `studio/` (canvas customizer), `shop/` (cửa hàng, chi tiết + unboxing, giỏ, checkout, xác nhận).
- `src/data/` – site (routes, lời thoại, dấu), products, stories, timeline, exhibition, studio.
- `src/state/store.ts` – store duy nhất (localStorage key `moc-giai-ky-v1`); `guide.ts` – mascot/silk transition tạm thời.
- `src/lib/` – sound (Web Audio), seo (`usePageMeta`), format (`vnd`, mã đơn demo), useReveal.
- `public/assets/` – ảnh WebP theo khu vực; `public/fonts/` – Daybreaker, SVN-Gilroy (woff2).

## Quy ước & quyết định không hiển nhiên
- Chỉ dùng màu thương hiệu (#ED2E8F, #E95DA2, #3FD1CD, #0B2140, #B7FDD5, #F5F5F5) và sắc độ của chúng; tiêu đề Daybreaker, nội dung SVN-Gilroy.
- Không bịa số liệu/tác giả/sự kiện; tài nguyên thiếu dùng `AssetPlaceholder`, liệt kê ở trang Nguồn tư liệu.
- Không dùng StrictMode (page-flip thao tác DOM trực tiếp). page-flip được import từ bản ESM, có khai báo type riêng.
- Ảnh tường triển lãm là SVG tạm (`public/assets/exhibition/walls/`); thay ảnh render bằng cách đổi `image` và đặt `isPlaceholder: false` trong `src/data/exhibition.ts`, chỉnh hotspot theo %.
- Thông tin người nhận ở checkout chỉ nằm trong state của component, không lưu/gửi.
- Dấu hộ chiếu chỉ được trao qua hành động store (`award`, `awardYear`, `visitWall`, `placeOrder`).
