# Thiết Kế Cập Nhật Website Mộc Giai Kỳ (23 Hạng Mục)

**Ngày:** 2026-12-07  
**Nguồn yêu cầu:** `WEBSITE.docx`, `MASTERPLAN UPDATE.pdf`, kho tài nguyên `MỘC GIAI KỲ _ WEBSITE/` và `PIC/`.  
**Mục tiêu:** Nâng cấp toàn diện hình ảnh, video, nội dung chiến lược 2027–2029, tương tác 360° ở Mộc Studio, tạp chí lật trang Lookbook/Collab, luồng dẫn dắt mascot Lộc–Cộc và hoàn thiện ngôn từ/typography trên website `mocgiaiky.vercel.app`.

---

## 1. Mục tiêu, Phi mục tiêu & Ràng buộc

### Mục tiêu
- Thay toàn bộ tài nguyên tạm/mờ/nguồn `Gia's` bằng bộ ảnh chính thức (`MỘC GIAI KỲ _ WEBSITE/` và `PIC/`) được tối ưu định dạng `.webp` trong `public/assets/`.
- Tích hợp 2 video chính thức qua YouTube iframe (`N3ae12L-9Vc` cho *TVC Lộc Cộc Chất Riêng*, `7Rl0JQdm69g` cho *Phóng sự guốc mộc*).
- Cập nhật nội dung Hành Trình Mộc 2027–2029 khớp 100% với `MASTERPLAN UPDATE.pdf`.
- Hoàn thiện các trải nghiệm tương tác mới: Triển lãm 8 góc ảnh thật, Mộc Studio xoay 360° đa góc + Quai Trong, tạp chí lật trang Collab (5 trang) & Lookbook (26 trang), phân vai mascot rõ ràng, popup kết thúc hoạt động 2 nút, popup chứng nhận Hộ Chiếu 80% màn hình.
- Làm sạch toàn bộ ngôn từ mang tính "ảo / mô phỏng / demo" trên UI người dùng (chỉ giữ duy nhất thông báo ở `Footer`).

### Phi mục tiêu (Non-goals)
- Không dựng backend/database/cổng thanh toán thật; thông tin người nhận ở Checkout tiếp tục chỉ tồn tại trong state tạm của component, không lưu localStorage hay gửi đi đâu.
- Không commit thư mục gốc nặng (`MỘC GIAI KỲ _ WEBSITE/`, `PIC/`, `WEBSITE.docx`) lên git; chỉ đưa asset đã tối ưu WebP vào `public/assets/`.
- Không thay đổi hệ màu thương hiệu (`#ED2E8F`, `#E95DA2`, `#3FD1CD`, `#0B2140`, `#B7FDD5`, `#F5F5F5`) hay font thương hiệu (`Daybreaker`, `SVN-Gilroy`).

### Ràng buộc kỹ thuật
- Không bật React `StrictMode` (`page-flip` thao tác DOM trực tiếp).
- Dấu Hộ Chiếu chỉ được trao qua hành động store (`award`, `awardYear`, `visitWall`, `placeOrder`).
- Toàn bộ `npm run build` (`tsc -b && vite build`) phải vượt qua sạch lỗi và deploy ổn định trên Vercel.

---

## 2. Phương Án Kiến Trúc Đã Chọn

### Mộc Studio 360° (Chỗ 12) — Phương án A (Đã được chốt)
- **Các phương án đã cân nhắc:**
  - *Phương án A (Được chọn):* Cắt 6 góc xoay thật (lưới 2×3) từ mỗi ảnh `XUỒNG 360.png`, `THẤP 360.png`, `CAO 360.png` + bổ sung góc **Quai trong (Top-down/3-4)** từ `QUAI TRONG.png`. Người dùng xoay 360° qua 6 góc hoặc bật góc Quai Trong, gắn phụ kiện/vẽ cọ trực tiếp trên **từng góc nhìn** (mỗi góc lưu lớp item + paint riêng, đồng bộ dáng guốc), và xuất PNG.
  - *Phương án B (Loại):* Chỉ trang trí trên 1 ảnh `QUAI TRONG.png`, còn 360° chỉ để xem trước dáng trống — không đáp ứng yêu cầu xoay 360° để tiện trang trí hơn.
- **Lý do chọn A:** Tận dụng tối đa 6 góc ảnh thật có sẵn, nhẹ, chạy mượt không cần file 3D `.glb`, giữ đúng cảm giác trang trí mọi góc của đôi guốc.

### Tạp chí Collab & Lookbook (Chỗ 13–14)
- Tái sử dụng thư viện `page-flip` đã cài sẵn tạo component dùng chung `MagazineModal` (mở modal rộng, lật từng trang giấy thật, nút trang trước/sau, chỉ số trang, phím `← →`, `Esc` để đóng).
  - **Tạp chí “Nét Mộc Dáng Việt” (Collab Kilomet109):** 5 trang theo đúng thứ tự `OFFICIAL COLLAB.png` → `LOOKBOOK.png` → `17.png` → `18.png` → `19.png`.
  - **Tạp chí “Lookbook Mộc Giai Kỳ”:** 26 trang đầy đủ trích xuất/render sắc nét sang WebP từ `LOOKBOOK.pdf`.

### Video YouTube Iframe (Chỗ 2 & Chỗ 8)
- **TVC Lộc Cộc Chất Riêng (Trang chủ):** `https://www.youtube.com/embed/N3ae12L-9Vc?rel=0`
- **Phóng sự guốc mộc (Lộc Cộc Kể Chuyện #9 & Góc 04 Triển lãm):** `https://www.youtube.com/embed/7Rl0JQdm69g?rel=0`

---

## 3. Thiết Kế Chi Tiết Theo Từng Nhóm Yêu Cầu

### A. Pipeline Tối Ưu Tài Nguyên (`public/assets/`)
Một script Python xử lý một lần (lưu tạm trong scratch hoặc `scripts/`) để chuẩn hoá toàn bộ ảnh sang `.webp` chất lượng cao (q=86–90, resize hợp lý ≤1920px rộng):
1. **Trang chủ (`kv/`, `ambassador/`, `years/`, `studio/`, `shop/`):**
   - `ẢNH BÌA.png` → `/assets/kv/hero-cover.webp` (nền KV sắc nét, giữ nguyên `object-fit: cover`, tắt/giảm phóng đại quá mức gây mờ)
   - `GUỐC UPDATE.png` → `/assets/kv/hero-shoes-update.webp` (hiệu ứng bay lên tách nền)
   - `ĐẠI SỨ PMC.png` → `/assets/ambassador/phuong-my-chi.webp`
   - `3 NĂM/6.png`, `7.png`, `8.png` → `/assets/years/2027.webp`, `2028.webp`, `2029.webp`
   - `GUỐC/GUỐC CÓ CHARM.png` → `/assets/studio/preview-charm.webp`
   - `GUỐC/DIY NGẦU.png` → `/assets/shop/denim/kit-1.webp`
   - `GUỐC/DIY SLAY.png` → `/assets/shop/bedazzled/kit-1.webp`
   - `GUỐC/diy BÈO.png` → `/assets/shop/coquette/kit-1.webp`
   - `3 bộ DIY.png` → `/assets/shop/ba-bo-diy.webp`
2. **Triển lãm (`exhibition/walls/`):**
   - `room/wall 1..6.png` → `wall-01.webp` .. `wall-06.webp`
   - `room/floor.png` → `floor.webp`, `room/ceiling.png` → `ceiling.webp`
3. **Mộc Studio (`studio/clogs/`):**
   - Cắt 6 ô lưới 2×3 từ `XUỒNG 360.png`, `THẤP 360.png`, `CAO 360.png` + tách nền trắng sang alpha trong suốt → `xuong-0..5.webp`, `thap-0..5.webp`, `cao-0..5.webp` (trong đó góc hông chuẩn làm ảnh đại diện khi chọn dáng).
   - `QUAI TRONG.png` tách nền trắng sang alpha trong suốt → `quai-trong.webp`.
4. **Mộc Xuống Phố (`fashion/collab/` & `fashion/lookbook/`):**
   - `COLLAB/` → `01-official.webp`, `02-lookbook.webp`, `03-17.webp`, `04-18.webp`, `05-19.webp`.
   - `LOOKBOOK.pdf` (26 trang) → `page-01.webp` .. `page-26.webp` (render đầy đủ chữ + ảnh bằng headless Edge/Chrome hoặc PyMuPDF/pdfium).
5. **Hành Trình Mộc (`timeline-pic/`):**
   - Chuyển ảnh từ các thư mục chính thức trong `D:\Workspace\Project\LocCoc\PIC\` sang `/assets/timeline-pic/...webp` và tải/tạo thumbnail cho 2 video YouTube (`tvc-thumb.webp`, `phong-su-thumb.webp`). Không sử dụng bất kỳ ảnh slide nào từ `GIA'S`.

### B. Trang Chủ (`Home.tsx`, `home.css`) — Chỗ 1–7, 23
- **Chỗ 1:** Nền hero dùng `/assets/kv/hero-cover.webp`, lớp bay lên tách nền dùng `/assets/kv/hero-shoes-update.webp`. Tiêu đề `h1.display` luôn hiển thị đúng **2 hàng**: `Dệt gấm trên mộc` / `Lộc cộc chất riêng` (dùng `clamp(...)` + `white-space: nowrap` trên desktop/tablet, `text-wrap: balance` trên màn nhỏ).
- **Chỗ 2:** Mục Brand Film đổi thành eyebrow `TVC Mộc Giai Kỳ`, tiêu đề `TVC Lộc Cộc Chất Riêng`, khung 16:9 nhúng iframe YouTube `N3ae12L-9Vc`.
- **Chỗ 3:** Ảnh đại sứ chính dùng `/assets/ambassador/phuong-my-chi.webp`.
- **Chỗ 4:** 3 thẻ năm 2027, 2028, 2029 dùng ảnh riêng `year.coverImage` (`/assets/years/2027.webp`, `2028.webp`, `2029.webp`) và hiển thị tên + chủ đề mới theo `MASTERPLAN UPDATE.pdf`.
- **Chỗ 5:** Ảnh đại diện khu vực triển lãm “Mộc Giao Thời” thay thành `/assets/exhibition/walls/wall-01.webp` (đặt làm ảnh chính nổi bật ở `.expo-stack` hoặc khung 3:2 sắc nét).
- **Chỗ 6:** Khung hình ảnh “Tự tay dệt chất riêng” thay thành ảnh `/assets/studio/preview-charm.webp` sắc nét (bỏ ảnh ghép sticker cũ rời rạc).
- **Chỗ 7:** 3 thẻ bộ DIY dùng `PRODUCTS[*].cover` mới (`DIY NGẦU`, `DIY SLAY`, `diy BÈO`).

### C. Lộc Cộc Kể Chuyện (`stories/`, `data/stories.ts`) — Chỗ 8, 18, 19
- **Chỗ 8:** Cập nhật `DOCUMENTARY` dùng `youtubeId: '7Rl0JQdm69g'`; component `Video` nhúng iframe YouTube responsive trong `NoFlip`; bỏ dòng `(chưa có video)` ở `TocPage`.
- **Chỗ 18:** Đổi toàn bộ mascot xuất hiện trong trang sang **Lộc** (vì thuộc mục **Khám phá**): lời chào `GREETINGS`, mascot đứng cạnh sách `Flipbook.tsx`, mascot ở mục lục `Pages.tsx`, mascot chiến thắng minigame `Minigame.tsx`, và lời thoại trong `data/stories.ts` (đổi xưng hô "Cộc" → "Lộc").

### D. Hành Trình Mộc (`Journey.tsx`, `data/timeline.ts`) — Chỗ 9, 10, 18, 19, 21
- **Chỗ 9:** Viết lại `TIMELINE` khớp 100% `MASTERPLAN UPDATE.pdf`:
  - **2027 · Hòa nhịp phố thị:** GĐ1 *Lộc Cộc Cất Tiếng* (Teaser ASMR & Minigame M1, Công bố đại sứ Phương Mỹ Chi M2, Phóng sự “Guốc mộc Bình Dương” & PR ra mắt M2–M3, Phát hành MV Remake “LỘC CỘC!” M4) · GĐ2 *Lộc Cộc Hòa Nhịp* (Lộc Cộc Challenge M5–M8, Mở TikTok Shop & Shopee từ M5) · GĐ3 *Lộc Cộc Giảng Đường* (Unitour “Lộc Cộc Giảng Đường” M9–M12, Sale 11.11–12.12 & Tổng kết 2027 M11–M12).
  - **2028 · Vững bước chân mộc:** GĐ1 *Vững Tay Nghề Mộc* (Workshop #1 “Dệt Gấm Trên Mộc” M1–M2, Workshop #2 Digital Art “Lộc Cộc Chất Riêng” M3–M4) · GĐ2 *Nét Mộc Chất Riêng* (Cuộc thi custom “Nét Mộc Chất Riêng” M5–M8, Đặt guốc theo số đo trên TMĐT) · GĐ3 *Mộc Giao Thời* (Triển lãm “Mộc Giao Thời” M9–M10, Fashion Show “Mộc Giai Kỳ” M11–M12, Tổng kết 2028).
  - **2029 · Lộc cộc chất riêng:** GĐ1 *Dệt Gấm Trên Mộc* (Pop-up #1 “Dệt Gấm Trên Mộc” M1–M3, Sale Tết & Ưu đãi 8/3 M1–M3, TVC “Lộc Cộc Chất Riêng” & mở đặt trước DIY M3–M4) · GĐ2 *Chất Riêng Tự Tay* (Ra mắt Bộ DIY “Lộc Cộc Chất Riêng” M5–M8, Livestream & Mega Sale 6.6 M5–M8) · GĐ3 *Chất Mộc Xuống Phố* (BST Merchandise “Chất Mộc Xuống Phố” & Pop-up #2 M9–M12, Mega Sale 9.9 · 20/10 · 11.11 · 12.12, PR Tổng kết 3 năm M11–M12).
- **Chỗ 10:** Mọi `poster` và `gallery` của từng milestone lấy hoàn toàn từ ảnh `PIC/` tương ứng (và thumbnail video YouTube cho Phóng sự & TVC; ảnh `3 NĂM/6,7,8.png` cho đại diện năm). Không dùng bất kỳ ảnh nào từ `Gia's`.
  - *(Quyết định kỹ thuật đề xuất)* Với vài cột mốc trong `MASTERPLAN UPDATE.pdf` không có thư mục ảnh riêng trong `PIC/` (như *MV Remake*, *Sale 11.11*, *Đặt guốc theo số đo*), ghép cùng hoạt động liền kề hoặc dùng ảnh chính thức liên quan trong `PIC/` (`Đại sứ thương hiệu`, `Shopee & TikTok`, `MEGASALE9.9`, `MEGA SALE 12.12`) để mọi thẻ đều có ảnh đúng chủ đề, không để khung trống `AssetPlaceholder`; đồng thời giữ *Lộc – Cộc chào sân* (`PIC/Mascot/MASCOT.png`) trong GĐ1 năm 2027.

### E. Triển Lãm Mộc Giao Thời (`exhibition/`, `data/exhibition.ts`) — Chỗ 11, 18, 19, 21
- **Chỗ 11:** 8 góc nhìn dùng ảnh thật `wall-01.webp`..`wall-06.webp`, `floor.webp`, `ceiling.webp` với `isPlaceholder: false`.
- Điều chỉnh khung sân khấu `.hexv-stage` theo đúng tỉ lệ ảnh `3 / 2` (1536×1024) để không bị crop lệch hotspot.
- Đặt lại toạ độ `%` hotspot khớp chính xác từng bục/tranh/màn hình trên ảnh thật:
  - Wall 1: Top 2 `(29, 61)`, Top 1 `(49, 57)`, Top 3 `(70, 62)`.
  - Wall 2: Top 4 `(24, 60)`, Top 5 `(41, 60)`, Top 6 `(58, 60)`, Top 7 `(75, 60)`.
  - Wall 3: Top 8 `(26, 60)`, Top 9 `(50, 60)`, Top 10 `(74, 60)`.
  - Wall 4: Video phóng sự `(21, 54)` (mở modal phát iframe YouTube `7Rl0JQdm69g`), Cửa ra vào `(50, 56)`, Sứ mệnh `(73, 55)`.
  - Wall 5 (trái→phải): `06 Đóng guốc` `(26, 56)`, `05 Tạo quai` `(50, 56)`, `04 Sơn bóng` `(74, 56)`.
  - Wall 6 (trái→phải): `03 Mài nhẵn` `(26, 56)`, `02 Tạo hình` `(50, 56)`, `01 Chọn gỗ` `(74, 56)`.

### F. Mộc Studio 360° (`studio/`, `data/studio.ts`) — Chỗ 12, 18, 19, 21
- **Dáng guốc:** 3 lựa chọn đúng thứ tự và tên:
  1. `xuong` — **Guốc xuồng** (ảnh đại diện: góc hông từ `XUỒNG 360.png`)
  2. `thap` — **Guốc gót thấp** (ảnh đại diện: góc hông từ `THẤP 360.png`)
  3. `cao` — **Guốc gót cao** (ảnh đại diện: góc hông từ `CAO 360.png`)
- **Xoay 360° + Góc Quai Trong:**
  - `ViewAngle`: `'quai-trong' | 0 | 1 | 2 | 3 | 4 | 5`.
  - Mặc định mở ở `'quai-trong'` (ảnh `QUAI TRONG.png` thấy rõ quai guốc để trang trí), kèm thanh điều khiển xoay 360° trực tiếp dưới/trên sân khấu: nút **Xoay trái / Xoay phải**, thanh trượt **0° → 300°** (6 góc thật), nút chế độ **Xoay 360° (kéo ngang để xoay mượt qua 6 góc)** và nút **Góc Quai Trong**.
  - Lưu trữ `StudioScene` phiên bản `v: 2` có `views: Record<ViewKey, { items: StudioItem[]; paint: string | null }>` để người chơi trang trí thoải mái trên cả góc Quai Trong lẫn từng góc 360° mà không bị mất nét vẽ hay sticker khi xoay; tương thích ngược (fallback về `DEFAULT_SCENE` nếu dữ liệu `v: 1` cũ trong `localStorage`).
  - Cọ vẽ hỗ trợ mask theo alpha của ảnh guốc đang hiển thị (tự động tạo mask từ kênh alpha của ảnh WebP đã tách nền nên cọ vẽ luôn bám gọn trên thân/quai guốc ở mọi góc xoay!).
  - *(Quyết định kỹ thuật đề xuất)* Vì bộ ảnh 360° có quai đen nguyên bản và `QUAI TRONG.png` là ảnh quai trong cố định: khi chuyển dáng guốc (`Xuồng / Thấp / Cao`) sẽ chuyển sang góc hông/chính diện của dáng vừa chọn để người chơi thấy rõ sự thay đổi dáng đế, kèm nút chuyển nhanh 1 chạm về góc **Quai trong**; trên góc **Quai trong**, tuỳ chọn `Màu quai / Chất liệu quai` phủ lớp sắc màu/hoạ tiết trong mờ lên vùng quai, còn trên 6 góc 360° giữ nguyên ảnh thật sắc nét để người chơi vẽ cọ & gắn charm trực tiếp ở mọi góc. Xuất PNG vẽ nền thương hiệu + ảnh guốc góc hiện tại + nét vẽ + phụ kiện.

### G. Mộc Xuống Phố (`Street.tsx`, `street.css`) — Chỗ 13, 14, 15, 18, 19
- **Chỗ 13:** Thẻ **“Nét Mộc Dáng Việt” — Collab Kilomet109** hiển thị ảnh bìa `OFFICIAL COLLAB.png`, có nút/nhãn “Đọc tạp chí (5 trang)”; bấm vào mở `MagazineModal` lật 5 trang theo đúng thứ tự: `OFFICIAL COLLAB`, `LOOKBOOK`, `17`, `18`, `19`.
- **Chỗ 14:** Đổi thẻ “Lookbook Guốc Mộc” thành **“Lookbook Mộc Giai Kỳ”** với ảnh bìa trang 1 từ `LOOKBOOK.pdf`; bấm vào mở `MagazineModal` lật đủ **26 trang** của `LOOKBOOK.pdf`.
- **Chỗ 15:** Xoá hoàn toàn section `#phoi-do` (“Chọn gu, thả guốc”) và mã SVG/state không còn dùng; nút CTA trên hero dẫn xuống `#lookbook` và `#runway`.

### H. Cửa Hàng Mộc (`shop/`) — Chỗ 16, 18, 19, 21, 22
- **Chỗ 16:** Ảnh 3 bộ DIY dùng `DIY NGẦU`, `DIY SLAY`, `diy BÈO`.
- **Chỗ 22:** Hero Cửa Hàng Mộc dùng ảnh `/assets/shop/ba-bo-diy.webp` (từ `3 bộ DIY.png`). Mascot Cộc đặt lại ở vị trí tinh tế bên cạnh khối nội dung hero (hoặc gọn ở rìa phải ngoài khung ảnh sản phẩm, không đè lên đôi guốc hay chữ trên ảnh).

### I. Hệ Thống Mascot, Popup Kết Thúc, Hộ Chiếu, Copy & Typography — Chỗ 17–23
- **Chỗ 17:** Nút mascot góc dưới (`.guide-avatar`) bổ sung tooltip trực quan hiển thị dòng chữ **“Lộc Cộc đang chờ bạn nè”** khi hover/focus (dùng CSS pseudo/element bong bóng gọn gàng nổi bên trên/trái nút).
- **Chỗ 18:** Phân vai cứng theo khu vực trong `site.ts` & `Guide.tsx`:
  - **Khám phá** (`/gap-loc-coc`, `/loc-coc-ke-chuyen`, `/hanh-trinh-moc`, `/moc-giao-thoi`, `/ho-chieu-dau-moc`) → chỉ **Lộc** hướng dẫn & hiện trên dock.
  - **Sáng tạo & Mua sắm** (`/moc-studio`, `/moc-xuong-pho`, `/cua-hang-moc*`, `/gio-hang`, `/thanh-toan`, `/xac-nhan-don-hang`) → chỉ **Cộc** hướng dẫn & hiện trên dock.
  - Trang chủ `/` giữ cả Lộc & Cộc (2 nhánh CTA rõ ràng: Khám phá cùng Lộc / Sáng tạo cùng Cộc).
  - *(Quyết định kỹ thuật đề xuất)* Trang `/gap-loc-coc` vẫn giữ giới thiệu đầy đủ hai nhân vật và cập nhật đúng danh sách vai trò (**Lộc** = Kể chuyện & Minigame, Hành Trình, Triển lãm; **Cộc** = Studio, Xuống Phố, Cửa hàng DIY); lựa chọn bạn đồng hành chỉ áp dụng ở các trang chung (Trang chủ, FAQ, Liên hệ), còn các trang thuộc mục Khám phá hoặc Sáng tạo luôn cố định đúng Lộc hoặc Cộc.
- **Chỗ 19:** Nâng cấp `FxLayer` (và thêm `CompletionModal` dùng chung) để khi hoàn thành bất kỳ hoạt động nào (nhận dấu hoặc kết thúc luồng), popup chúc mừng do mascot phụ trách khu vực dẫn dắt hiển thị rõ **2 nút hành động**:
  1. Dẫn tới **hoạt động tiếp theo** theo lộ trình:
     - `Lộc Cộc Kể Chuyện` (`lang-nghe` / `nghe-nhan`) → **Lộc**: đến **Hành Trình Mộc** (`/hanh-trinh-moc`)
     - `Hành Trình Mộc` (`ba-nam`) → **Lộc**: đến **Mộc Giao Thời** (`/moc-giao-thoi`)
     - `Mộc Giao Thời` (`trien-lam`) → **Lộc**: đến **Mộc Studio** (`/moc-studio`)
     - `Mộc Studio` (`custom`) → **Cộc**: đến **Mộc Xuống Phố** (`/moc-xuong-pho`)
     - `Mộc Xuống Phố` (nút/điểm kết cuối trang hoặc sau khi xem tạp chí) → **Cộc**: đến **Cửa Hàng Mộc** (`/cua-hang-moc`)
     - `Cửa Hàng Mộc / Đặt hàng` (`mua-diy`) → **Cộc**: đến **Hộ Chiếu Dấu Mộc** (`/ho-chieu-dau-moc`)
  2. **Trở về trang chủ** (`/`).
  - *(Quyết định kỹ thuật đề xuất)* Popup không tự đóng sau 5 giây để người dùng kịp chọn nút (có nút `×` để đóng tiếp tục đọc/chơi tại chỗ nếu muốn). Ở *Lộc Cộc Kể Chuyện*, popup xuất hiện khi nhận dấu làng nghề (truyện #3) và khi thắng minigame (truyện #10); ở *Mộc Xuống Phố*, popup kích hoạt qua nút kết thúc hoạt động ở cuối trang (và tùy chọn khi đóng tạp chí Lookbook); các hành động hoàn thành lặp lại (lưu/xuất Studio, thắng lại minigame, đặt thêm đơn) vẫn mở popup kết thúc để mỗi hoạt động luôn có điểm kết rõ ràng.
- **Chỗ 20:** Tại `Passport.tsx`, khi đủ 6/6 dấu và người dùng nhập tên + bấm **“Nhận chứng nhận”** (hoặc Enter), tự động render chứng nhận lên ảnh/canvas chất lượng cao và mở **popup chiếm ~80% màn hình** (`width: min(82vw, 1120px)`, `max-height: 86vh`) kèm hiệu ứng chúc mừng (hoa sen + confetti + âm thanh `sfx.success()`), bên dưới có nút **Tải chứng nhận PNG** và **Đóng**.
- **Chỗ 21:** Rà soát toàn bộ `src/` xoá các từ `"ảo"`, `"mô phỏng"`, `"demo"`, `"minh họa"`, `"giả định"` và các khung cảnh báo `sim-note` / `sim-warning` trên tất cả các trang (Trang chủ, Menu, Hành Trình, Triển Lãm, Studio, Cửa Hàng, Sản Phẩm, Giỏ Hàng, Thanh Toán, Xác Nhận Đơn, Hộ Chiếu, FAQ, Liên Hệ, Nguồn Tư Liệu). **Chỉ giữ lại** dòng lưu ý dự án mô phỏng duy nhất ở `Footer.tsx`.
- **Chỗ 23:** Thêm `text-wrap: balance` vào các tiêu đề (`h1, h2, h3, .display, .h-xl, .h-l, .h-m`) trong `global.css`, đồng thời rà từng tiêu đề dài trên các trang để ngắt dòng cân đối (1 hàng gọn hoặc 2 hàng đều chữ, không để rớt 1–2 từ lẻ).

---

## 4. Hạng Mục Dành Cho Bước Thực Thi
- Kiểm tra tự động: `npm run build` (`tsc -b && vite build`) không lỗi TypeScript/Vite.
- Kiểm tra đường dẫn: rà soát toàn bộ `/assets/...` tham chiếu trong `src/` đều tồn tại thực tế trong `public/assets/`.
- Kiểm tra trình duyệt trực quan (Chrome DevTools / `ui-verification`) các trang chính sau khi hoàn thiện để xác nhận bố cục, tiêu đề không rớt chữ, hotspot triển lãm, Studio 360°, tạp chí lật trang và popup chứng nhận 80%.
