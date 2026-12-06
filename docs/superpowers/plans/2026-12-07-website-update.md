# Mộc Giai Kỳ Website Update (23 Items) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver all 23 visual, media, strategic content, interactive (360° Studio, Flipbook Magazines, 8-wall Exhibition, 80% Passport certificate popup, 2-button completion flow), mascot-routing, copy-hygiene, and typography updates requested in `WEBSITE.docx`.

**Architecture:** Keep the existing React 18 + Vite + TypeScript SPA with Zustand (`moc-giai-ky-v1`) and `page-flip` (no `StrictMode`). Pre-process all raw assets from `MỘC GIAI KỲ _ WEBSITE/` and `PIC/` via a reproducible Python (`PIL` + `numpy` + `pypdfium2`) script into optimized WebP files under `public/assets/`, embed both videos via YouTube iframes, and update each domain module cleanly while keeping raw source folders gitignored.

**Tech Stack:** Vite 5, React 18, TypeScript 5.6, Zustand 4.5, React Router 6, `page-flip` 2.0.7, Python 3 (`PIL`, `numpy`, `pypdfium2`).

**Spec:** [2026-12-07-website-update-design.md](file:///d:/Workspace/Project/LocCoc/docs/superpowers/specs/2026-12-07-website-update-design.md)

## Global Constraints
- Brand palette ONLY: `#ED2E8F`, `#E95DA2`, `#3FD1CD`, `#0B2140`, `#B7FDD5`, `#F5F5F5` and their tints/shades.
- Fonts: `Daybreaker` (headings), `SVN-Gilroy` (body).
- Do NOT enable React `StrictMode` (`page-flip` mutates DOM directly).
- Passport stamps are awarded ONLY via Zustand store actions (`award`, `awardYear`, `visitWall`, `placeOrder`).
- Checkout recipient fields MUST remain component-local state only (never saved to `localStorage` or sent anywhere).
- Simulation/mock notice ("ảo", "mô phỏng", "demo", "minh họa", "giả định") MUST appear ONLY in `Footer.tsx` (`footer-note`); never on page bodies, nav items, modals, or meta descriptions.
- Never commit raw `MỘC GIAI KỲ _ WEBSITE/`, `PIC/`, or `WEBSITE.docx` (raw videos exceed GitHub's 100 MB limit).
- YouTube embeds: TVC = `N3ae12L-9Vc`, Phóng sự guốc mộc = `7Rl0JQdm69g`.

## Review Focus
1. **LocalStorage backward compatibility (`StudioScene v:1 -> v:2`):** Existing users with a saved `v:1` scene in `moc-giai-ky-v1` must not crash Mộc Studio; Studio must safely detect `v !== 2` and reset cleanly to `DEFAULT_SCENE`.
2. **`page-flip` lifecycle inside `MagazineModal`:** Opening, flipping, and closing `MagazineModal` (both 5-page Collab and 26-page Lookbook) multiple times must cleanly call `pf.destroy()` without orphaned DOM nodes or portal crashes.
3. **Alpha-masked brush painting across 7 Studio views (`quai-trong` + 6 angles):** Painting on one angle, switching to another angle, undoing/redoing, and changing clog shapes must keep each view's paint & items isolated without leaking or throwing on unloaded images.
4. **Exhibition hotspot alignment on real 1536×1024 (`3:2`) room renders:** Clicking every hotspot across Walls 1–6 (especially Wall 4 left-screen/center-door/right-mission and reversed step ordering 06→04 on Wall 5, 03→01 on Wall 6) must open the exact matching artwork/process/video modal.
5. **Zero broken asset URLs & zero leaked `"ảo / mô phỏng / demo"` copy:** Every `/assets/...` path referenced in `src/` must exist in `public/assets/`, and grep across `src/` (excluding `Footer.tsx` and code comments) must find zero stray simulation disclaimers.

---

### Task 1: Asset Optimization Pipeline & `.gitignore` Hygiene

**Files:**
- Modify: `.gitignore`
- Create: `scripts/build_assets.py` (one-off reproducible converter)
- Create/Overwrite: WebP files under `public/assets/` (`kv/`, `ambassador/`, `years/`, `exhibition/walls/`, `studio/clogs/`, `studio/preview-charm.webp`, `shop/`, `fashion/collab/`, `fashion/lookbook/`, `timeline-pic/`)

**Interfaces:**
- Produces exact public URLs consumed by Tasks 3–8:
  - Home/Shop: `/assets/kv/hero-cover.webp`, `/assets/kv/hero-shoes-update.webp`, `/assets/ambassador/phuong-my-chi.webp`, `/assets/years/{2027,2028,2029}.webp`, `/assets/studio/preview-charm.webp`, `/assets/shop/{denim,bedazzled,coquette}/kit-1.webp`, `/assets/shop/ba-bo-diy.webp`
  - Exhibition: `/assets/exhibition/walls/wall-0{1..6}.webp`, `/assets/exhibition/walls/floor.webp`, `/assets/exhibition/walls/ceiling.webp`
  - Studio 360°: `/assets/studio/clogs/{xuong,thap,cao}-{0..5}.webp`, `/assets/studio/clogs/quai-trong.webp`
  - Street Magazines: `/assets/fashion/collab/0{1..5}.webp`, `/assets/fashion/lookbook/page-{01..26}.webp`
  - Timeline (`PIC/` + YouTube thumbs): `/assets/timeline-pic/*.webp` (full manifest printed by script)

- [ ] **Step 1: Update `.gitignore` to ignore raw source folders and DOCX**
  Append `MỘC GIAI KỲ _ WEBSITE/`, `PIC/`, and `WEBSITE.docx` to `.gitignore`.

- [ ] **Step 2: Write `scripts/build_assets.py`**
  Convert all required PNG/JPG assets via `PIL` to `.webp` (quality 86–88, max width 1920px):
  - Flood-fill white background removal (BFS from border pixels with brightness/low-saturation threshold + 1px feathered alpha edge) for `XUỒNG 360.png`, `THẤP 360.png`, `CAO 360.png` (sliced into 2 rows × 3 cols = 6 frames `0..5`, where index `1` is the crisp side-profile thumbnail) and `QUAI TRONG.png`.
  - Render all 26 pages of `LOOKBOOK.pdf` via `pypdfium2` at scale `2.0` (~1134×1417px) to `/assets/fashion/lookbook/page-01.webp`..`page-26.webp`.
  - Convert all needed `PIC/` activity images into clean ASCII slug filenames under `public/assets/timeline-pic/` plus download/fallback-save YouTube thumbnails (`tvc-thumb.webp` from `N3ae12L-9Vc`, `phong-su-thumb.webp` from `7Rl0JQdm69g`).

- [ ] **Step 3: Run `python scripts/build_assets.py` and verify output**
  Run: `python scripts/build_assets.py`
  Expected: Exit 0, prints count of generated WebPs, 26 lookbook pages, 19 studio clog RGBA WebPs (verify non-empty alpha channel), 8 exhibition walls, and all `timeline-pic/` files.

- [ ] **Step 4: Commit**
  `git add .gitignore scripts/build_assets.py public/assets/`
  `git commit -m "assets: convert and optimize official WebP assets for website update"`

---

### Task 2: Mascot Section Ownership, Hover Tooltip, Completion Modal & Typography (Chỗ 17, 18, 19, 23)

**Files:**
- Modify: `src/data/site.ts`
- Modify: `src/state/store.ts`
- Modify: `src/components/Guide.tsx`
- Modify: `src/components/guide.css`
- Modify: `src/pages/Mascots.tsx`
- Modify: `src/styles/global.css`

**Interfaces:**
- Produces in `src/data/site.ts`:
  - `sectionMascot(pathname: string): 'loc' | 'coc' | null` (`'loc'` for `/loc-coc-ke-chuyen`, `/hanh-trinh-moc`, `/moc-giao-thoi`, `/ho-chieu-dau-moc`; `'coc'` for `/moc-studio`, `/moc-xuong-pho`, `/cua-hang-moc*`, `/gio-hang`, `/thanh-toan`, `/xac-nhan-don-hang`; `null` for home/shared pages)
  - `export type ActivityKey = 'stories' | 'journey' | 'exhibition' | 'studio' | 'street' | 'shop';`
  - `ACTIVITY_NEXT: Record<ActivityKey, { mascot: 'loc' | 'coc'; stamp?: StampId; title: string; message: string; nextLabel: string; nextTo: string }>`
- Produces in `src/state/store.ts`:
  - `FxEvent` union extended with `{ id: number; type: 'complete'; activity: ActivityKey; stamp?: StampId }` and helper `triggerCompletion(activity: ActivityKey, stamp?: StampId)` on `useFx`.

- [ ] **Step 1: Update `src/data/site.ts`**
  - Set `GREETINGS[ROUTES.stories]` and `LINES.toStories` to `mascot: 'loc'` with Lộc's voice.
  - Export `sectionMascot(pathname)` and `ACTIVITY_NEXT` mapping exact next-step chain:
    - `stories` (Lộc) → `Hành Trình Mộc` (`/hanh-trinh-moc`)
    - `journey` (Lộc) → `Mộc Giao Thời` (`/moc-giao-thoi`)
    - `exhibition` (Lộc) → `Mộc Studio` (`/moc-studio`)
    - `studio` (Cộc) → `Mộc Xuống Phố` (`/moc-xuong-pho`)
    - `street` (Cộc) → `Cửa Hàng Mộc` (`/cua-hang-moc`)
    - `shop` (Cộc) → `Hộ Chiếu Dấu Mộc` (`/ho-chieu-dau-moc`)
  - Remove `"ảo"` and `"mô phỏng"` from `MAIN_NAV` (`Mộc Giao Thời` desc -> `Triển lãm Top 10 guốc custom`) and `STAMPS` (`mua-diy` task -> `Hoàn thành quy trình đặt hàng một bộ DIY.`).

- [ ] **Step 2: Extend `src/state/store.ts` `useFx` & stamp completion dispatch**
  - Add `complete` event type to `FxEvent` and `pushComplete(activity: ActivityKey, stamp?: StampId)`.
  - Map each `award(st)` call to push a `complete` event with its matching `ActivityKey` (`lang-nghe`/`nghe-nhan` → `stories`, `ba-nam` → `journey`, `trien-lam` → `exhibition`, `custom` → `studio`, `mua-diy` → `shop`) so first-time stamp unlocks automatically show the 2-button completion modal.

- [ ] **Step 3: Upgrade `src/components/Guide.tsx` and `src/components/guide.css`**
  - Lock dock avatar & default reopen speaker to `sectionMascot(loc.pathname) ?? mascot ?? 'both'`.
  - Add styled hover/focus tooltip bubble `"Lộc Cộc đang chờ bạn nè"` attached to `.guide-avatar` (Chỗ 17).
  - Upgrade `FxLayer` so `complete` (and `stamp`) renders a persistent celebratory modal (no 5s auto-dismiss; dismissible via `×` or `Esc`) showing the zone's mascot (`loc` or `coc`), optional `StampArt`, congratulatory copy, and **2 prominent buttons**: `[nextLabel]` (navigates via silk transition to `nextTo`) and `[Trở về trang chủ]` (navigates to `/`).

- [ ] **Step 4: Sync `src/pages/Mascots.tsx` & typography rules in `src/styles/global.css`**
  - Move `Thử tài nghệ nhân` into Lộc's task list; add `Mộc Xuống Phố` into Cộc's task list.
  - Add `text-wrap: balance;` on `.display, .h-xl, .h-l, .h-m, h1, h2, h3` in `src/styles/global.css` (Chỗ 23).

- [ ] **Step 5: Verify TypeScript build & commit**
  Run: `npm run build`
  Expected: Exit 0 with zero TS/Vite errors.
  Commit: `git commit -m "feat: enforce Loc/Coc section ownership, dock tooltip, and 2-button completion modal"`

---

### Task 3: Home Page Overhaul & TVC YouTube Embed (Chỗ 1–7, 21, 23)

**Files:**
- Modify: `src/pages/Home.tsx`
- Modify: `src/pages/home.css`

**Interfaces:**
- Consumes Task 1 WebP assets and Task 2 `LINES` / `ROUTES` / `TIMELINE`.

- [ ] **Step 1: Update Hero section in `src/pages/Home.tsx` & `src/pages/home.css` (Chỗ 1, 23)**
  - Replace `.hero-bg img` with `/assets/kv/hero-cover.webp` (remove heavy blur/scale distortion so KV stays crisp) and `.hero-shoes img` with `/assets/kv/hero-shoes-update.webp`.
  - Style `.hero .display` with fluid `font-size: clamp(34px, 4.4vw, 62px)` and `max-width: none` / `<span className="hero-line">Dệt gấm trên mộc</span><span className="hero-line accent">Lộc cộc chất riêng</span>` with `white-space: nowrap` on `>= 640px` so it ALWAYS renders as exactly 2 crisp lines.

- [ ] **Step 2: Replace Brand Film with YouTube TVC iframe & update Home sections (Chỗ 2–7, 21)**
  - Section Brand Film → eyebrow `TVC Mộc Giai Kỳ`, heading `TVC Lộc Cộc Chất Riêng`, responsive 16:9 `<iframe src="https://www.youtube.com/embed/N3ae12L-9Vc?rel=0" title="TVC Lộc Cộc Chất Riêng" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" />`.
  - Section Ambassador → remove `"Theo kế hoạch mô phỏng..."` copy, align dates with `MASTERPLAN UPDATE.pdf` (công bố 2/2027, Unitour 9–12/2027, Pop-up #1 tháng 1–3/2029); `/assets/ambassador/phuong-my-chi.webp` already updated in Task 1.
  - Section Journey Overview → use `/assets/years/${y.year}.webp` for each year card; remove `"mô phỏng"` from subtitle.
  - Section Exhibition Preview → remove `"ảo"` from eyebrow (`Triển lãm`), showcase `/assets/exhibition/walls/wall-01.webp` cleanly as the hero image of `.expo-stack` (or clean framed 3:2 card).
  - Section Studio Preview → replace `.studio-visual` collage with clean framed `/assets/studio/preview-charm.webp`.
  - Section DIY Kits → remove `"Giá và đơn hàng chỉ mang tính mô phỏng."` footnote; remove `"ảo"` from `usePageMeta`.

- [ ] **Step 3: Verify build & commit**
  Run: `npm run build`
  Expected: Exit 0.
  Commit: `git commit -m "feat(home): update KV, YouTube TVC, ambassador, year/expo/studio visuals"`

---

### Task 4: Lộc Cộc Kể Chuyện — Documentary YouTube Embed & Lộc Guide (Chỗ 8, 18, 19, 21)

**Files:**
- Modify: `src/data/stories.ts`
- Modify: `src/pages/stories/Flipbook.tsx`
- Modify: `src/pages/stories/Pages.tsx`
- Modify: `src/pages/stories/Interactions.tsx`
- Modify: `src/pages/stories/Minigame.tsx`
- Modify: `src/pages/stories/stories.css`

**Interfaces:**
- Consumes Task 2 `useFx.getState().pushComplete('stories', 'nghe-nhan')`.

- [ ] **Step 1: Update `src/data/stories.ts`**
  - Update `BOOK.intro`, `BOOK.cta` (`Mở sách cùng Lộc`), and all `mascotLine` texts from `"Cộc"` to `"Lộc"`.
  - Update `DOCUMENTARY` to `{ title: 'Phóng sự Guốc Mộc Bình Dương', youtubeId: '7Rl0JQdm69g', poster: '/assets/timeline-pic/phong-su-thumb.webp' }`.

- [ ] **Step 2: Embed YouTube documentary in `Interactions.tsx` & update `Pages.tsx` (Chỗ 8)**
  - In `Interactions.tsx` `Video()`, render responsive 16:9 `<iframe src={`https://www.youtube.com/embed/${DOCUMENTARY.youtubeId}?rel=0`} title={DOCUMENTARY.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />` inside `NoFlip`.
  - Remove `Âm thanh mô phỏng tạm thời` line in `Sound()` (Chỗ 21).
  - In `Pages.tsx`: remove `(chưa có video)` badge on TocPage; swap TocPage mascot from `coc.webp` to `loc.webp`; update `BackCover` copy to Lộc.

- [ ] **Step 3: Switch `Flipbook.tsx` & `Minigame.tsx` to Lộc + wire repeat completion popup (Chỗ 18, 19)**
  - Swap `Flipbook.tsx` side mascot from `/assets/mascot/coc.webp` to `/assets/mascot/loc.webp` and update back-cover/TOC lines to Lộc.
  - Swap `Minigame.tsx` win mascot to `/assets/mascot/loc.webp`; when winning `Minigame`, if `nghe-nhan` stamp was already owned before this win, explicitly call `useFx.getState().pushComplete('stories', 'nghe-nhan')` so replaying still shows the 2-button completion popup.

- [ ] **Step 4: Verify build & commit**
  Run: `npm run build`
  Expected: Exit 0.
  Commit: `git commit -m "feat(stories): embed documentary YouTube iframe and switch guide to Loc"`

---

### Task 5: Hành Trình Mộc — Masterplan Update & `PIC/` Assets (Chỗ 9, 10, 18, 19, 21)

**Files:**
- Modify: `src/data/timeline.ts`
- Modify: `src/pages/Journey.tsx`

**Interfaces:**
- Consumes Task 1 `/assets/timeline-pic/*.webp` and `/assets/years/{2027,2028,2029}.webp`.
- Produces updated `TIMELINE: YearPlan[]` with `coverImage: string` used by `Home.tsx` and `Journey.tsx`.

- [ ] **Step 1: Rewrite `src/data/timeline.ts` from `MASTERPLAN UPDATE.pdf` + `PIC/`**
  - **2027 — Hòa nhịp phố thị** (`GĐ1 · Lộc Cộc Cất Tiếng`, `GĐ2 · Lộc Cộc Hòa Nhịp`, `GĐ3 · Lộc Cộc Giảng Đường`): Teaser ASMR & Minigame (M1), Lộc – Cộc chào sân (M1–M2), Công bố đại sứ Phương Mỹ Chi (M2), Phóng sự “Guốc mộc Bình Dương” (M2–M3, `phong-su-thumb.webp`), MV Remake “LỘC CỘC!” & Lộc Cộc Challenge (M4–M8), Mở gian hàng TikTok Shop & Shopee (từ M5), Unitour “Lộc Cộc Giảng Đường” (M9–M12), Sale 11.11–12.12 & Tổng kết 2027 (M11–M12).
  - **2028 — Vững bước chân mộc** (`GĐ1 · Vững Tay Nghề Mộc`, `GĐ2 · Nét Mộc Chất Riêng`, `GĐ3 · Mộc Giao Thời`): Workshop #1 “Dệt Gấm Trên Mộc” (M1–M2), Workshop #2 Digital Art “Lộc Cộc Chất Riêng” (M3–M4), Cuộc thi custom “Nét Mộc Chất Riêng” & Đặt guốc theo số đo (M5–M8), Triển lãm “Mộc Giao Thời” (M9–M10), Fashion Show “Mộc Giai Kỳ” (M11–M12), Tổng kết 2028.
  - **2029 — Lộc cộc chất riêng** (`GĐ1 · Dệt Gấm Trên Mộc`, `GĐ2 · Chất Riêng Tự Tay`, `GĐ3 · Chất Mộc Xuống Phố`): Pop-up #1 “Dệt Gấm Trên Mộc” (M1–M3), Sale Tết & Ưu đãi 8/3 (M1–M3), TVC “Lộc Cộc Chất Riêng” & đặt trước Bộ DIY (M3–M4, `tvc-thumb.webp`), Ra mắt Bộ DIY “Lộc Cộc Chất Riêng” & Mega Sale 6.6 (M5–M8), BST Merchandise “Chất Mộc Xuống Phố” & Pop-up #2 (M9–M12), Mega Sale 9.9 · 20/10 · 11.11 · 12.12 (M9–M12), Tổng kết hành trình 3 năm (M11–M12).
  - Verify ZERO references to `gd1-`, `gd2-`, `gd3-`, `mv-storyboard`, `unitour-so-do`, `booth-`, or `dai-su-de-xuat`.

- [ ] **Step 2: Clean `src/pages/Journey.tsx` (Chỗ 19, 21, 23)**
  - Remove `sim-note` and `"Kế hoạch mô phỏng"` eyebrow text, remove `"mô phỏng"` from `usePageMeta`.
  - When user clicks a milestone and all 3 years are already collected, allow an end-of-page button `"Hoàn thành Hành Trình Mộc"` (or closing the 3rd-year milestone modal) to open Lộc's 2-button completion popup if not just triggered by `award('ba-nam')`.

- [ ] **Step 3: Verify build & commit**
  Run: `npm run build`
  Expected: Exit 0.
  Commit: `git commit -m "feat(journey): sync 2027-2029 timeline to MASTERPLAN UPDATE and PIC assets"`

---

### Task 6: Triển Lãm Mộc Giao Thời — 8 Real Room Renders, Hotspots & Video (Chỗ 11, 18, 19, 21)

**Files:**
- Modify: `src/data/exhibition.ts`
- Modify: `src/pages/exhibition/HexViewer.tsx`
- Modify: `src/pages/exhibition/exhibition.css`
- Modify: `src/pages/exhibition/Exhibition.tsx`
- Modify: `src/pages/exhibition/Modals.tsx`

**Interfaces:**
- Consumes Task 1 `/assets/exhibition/walls/{wall-01..06,floor,ceiling}.webp`, Task 4 `DOCUMENTARY.youtubeId`, Task 2 `useFx.getState().pushComplete('exhibition', 'trien-lam')`.

- [ ] **Step 1: Update `src/data/exhibition.ts` with all 8 WebP views & calibrated hotspot coordinates**
  - Point `goc-01`..`goc-06` to `wall-01.webp`..`wall-06.webp`, `san` to `floor.webp`, `tran` to `ceiling.webp`; set `isPlaceholder: false` on all 8 views.
  - Calibrate `%` coordinates to match the 1536×1024 renders:
    - Wall 1: Top 2 `(29, 61, 18, 28)`, Top 1 `(49, 57, 20, 32)`, Top 3 `(70, 62, 18, 28)`
    - Wall 2: Top 4 `(24, 60, 14, 34)`, Top 5 `(41, 60, 14, 34)`, Top 6 `(58, 60, 14, 34)`, Top 7 `(75, 60, 14, 34)`
    - Wall 3: Top 8 `(26, 60, 18, 34)`, Top 9 `(50, 60, 18, 34)`, Top 10 `(74, 60, 18, 34)`
    - Wall 4: Video `(21, 54, 24, 28)`, Door `(50, 56, 18, 44)`, Mission `(73, 55, 22, 32)`
    - Wall 5 (06 → 05 → 04): `dong-guoc` `(26, 56, 18, 36)`, `tao-quai` `(50, 56, 18, 36)`, `son-bong` `(74, 56, 18, 36)`
    - Wall 6 (03 → 02 → 01): `mai-nhan` `(26, 56, 18, 36)`, `tao-hinh` `(50, 56, 18, 36)`, `chon-go` `(74, 56, 18, 36)`

- [ ] **Step 2: Adjust `.hexv-stage` aspect ratio & update `Exhibition.tsx` / `Modals.tsx` / `HexViewer.tsx`**
  - Set `.hexv-stage` aspect-ratio to `3 / 2` in `exhibition.css` so 1536×1024 walls render edge-to-edge with zero hotspot drift; style subtle pulsing hotspot pins (`hs-dot`) suitable over real 3D photos.
  - In `Modals.tsx`: replace Wall 4 `video` placeholder with YouTube iframe `https://www.youtube.com/embed/7Rl0JQdm69g?rel=0`; remove `"mô phỏng"` wording in `ArtworkModal` and `InfoModal`.
  - In `Exhibition.tsx` & `HexViewer.tsx`: remove `"ảo"`, `"Kế hoạch mô phỏng"`, and `sim-note`; when clicking `"Hoàn thành tour"` in `HexViewer`, trigger `useFx.getState().pushComplete('exhibition', 'trien-lam')` if stamp was already owned.

- [ ] **Step 3: Verify build & commit**
  Run: `npm run build`
  Expected: Exit 0.
  Commit: `git commit -m "feat(exhibition): use 8 real room renders, calibrated hotspots, and documentary video"`

---

### Task 7: Mộc Studio 360° & Mộc Xuống Phố Flipbook Magazines (Chỗ 12, 13, 14, 15, 18, 19, 21)

**Files:**
- Create: `src/components/MagazineModal.tsx`
- Create: `src/components/magazine.css`
- Modify: `src/data/studio.ts`
- Modify: `src/pages/studio/draw.ts`
- Modify: `src/pages/studio/Studio.tsx`
- Modify: `src/pages/studio/studio.css`
- Modify: `src/pages/Street.tsx`
- Modify: `src/pages/street.css`

**Interfaces:**
- Consumes Task 1 `/assets/studio/clogs/{xuong,thap,cao}-{0..5}.webp`, `quai-trong.webp`, `/assets/fashion/collab/0{1..5}.webp`, `/assets/fashion/lookbook/page-{01..26}.webp`, and Task 2 `useFx.getState().pushComplete`.
- Produces:
  - `MagazineModal({ open, onClose, title, subtitle, pages }: { open: boolean; onClose: () => void; title: string; subtitle?: string; pages: { src: string; alt: string }[] })`
  - `StudioScene` `v: 2` (`shape: 'xuong' | 'thap' | 'cao'`, `view: StudioViewKey`, `views: Record<StudioViewKey, { items: StudioItem[]; paint: string | null }>`) with safe migration fallback from `v: 1`.

- [ ] **Step 1: Upgrade `src/data/studio.ts` & `src/pages/studio/draw.ts` for 360° real photos + Quai Trong (Chỗ 12)**
  - Define 3 `SHAPES` in exact order:
    1. `xuong` — `Guốc xuồng` (`thumb: '/assets/studio/clogs/xuong-1.webp'`, `angles: [0..5]`)
    2. `thap` — `Guốc gót thấp` (`thumb: '/assets/studio/clogs/thap-1.webp'`, `angles: [0..5]`)
    3. `cao` — `Guốc gót cao` (`thumb: '/assets/studio/clogs/cao-1.webp'`, `angles: [0..5]`)
  - Define `VIEW_KEYS: StudioViewKey[] = ['quai-trong', '0', '1', '2', '3', '4', '5']` with `QUAI_TRONG_SRC = '/assets/studio/clogs/quai-trong.webp'`.
  - In `draw.ts`:
    - `renderScene(ctx, scene, opts)` draws ground shadow + loaded clog image centered/fitted cleanly inside `STAGE_W × STAGE_H`; on `'quai-trong'`, optionally applies a subtle translucent strap tint/texture glaze (`strapColor` / `strapMaterial`) inside the strap area; then overlays active view's `paint` canvas and `items` + selection handles.
    - `alphaMaskCanvas(imgSrc, scale)` caches an offscreen alpha mask extracted from the loaded WebP image so brush painting stays cleanly clipped to the photographed clog at every 360° angle!

- [ ] **Step 2: Upgrade `src/pages/studio/Studio.tsx` & `studio.css` (Chỗ 12, 19, 21)**
  - Add 360° rotation controls directly on the stage:
    - Mode toggle button **`Xoay 360°`** (horizontal pointer drag rotates smoothly across angles `0..5`) alongside `Chọn`, `Cọ`, `Tẩy`.
    - Turntable bar beneath canvas: `[Quai trong (Top-down)]` pill + `[←]` `[0° · 60° · 120° · 180° · 240° · 300°]` `[→]` quick rotation controls + range slider.
  - Switching clog shape shows the side-profile thumbnail photos (`xuong-1`, `thap-1`, `cao-1`) in `Dáng & quai` and switches the view to angle `1` (or stays on current 360° angle if already on `0..5`) so the user immediately sees the new shape.
  - Ensure `isScene(saved)` checks `v === 2` (safely defaulting old `v: 1` localStorage to `DEFAULT_SCENE`).
  - Remove `"Website mô phỏng đồ án"` from exported PNG footer (use `'Mộc Giai Kỳ – Guốc Mộc Bình Dương'`).
  - On `save()` or `exportPng()`, trigger `award('custom')` and if already unlocked call `useFx.getState().pushComplete('studio', 'custom')`.

- [ ] **Step 3: Build `src/components/MagazineModal.tsx` & `magazine.css` (Chỗ 13, 14)**
  - Implement a reusable `page-flip` magazine reader inside `Modal` (`wide` + custom `.mag-modal` class) using portals (matching `Flipbook.tsx` pattern without `StrictMode`), with cover page, 2-page desktop spreads / 1-page mobile portrait, prev/next buttons, page counter, keyboard `← →`, and strict `pf.destroy()` cleanup on unmount/close.

- [ ] **Step 4: Update `src/pages/Street.tsx` & `street.css` (Chỗ 13, 14, 15, 19)**
  - **Delete** the entire `#phoi-do` (“Chọn gu, thả guốc”) section, `MOODS`, `CLOGS`, `ClogSvg`, `Outfit`, and unused drag/drop state (Chỗ 15). Update hero CTA to scroll to `#lookbook`.
  - Replace Collab Kilomet109 figure with clickable cover card (`01.webp`) opening `MagazineModal` titled **“Nét Mộc Dáng Việt — Mộc Giai Kỳ × Kilomet109”** with 5 pages (`01.webp`..`05.webp`) (Chỗ 13).
  - Replace “Lookbook Guốc Mộc” placeholder with clickable cover card (`page-01.webp`) titled **“Lookbook Mộc Giai Kỳ”** opening `MagazineModal` with all 26 pages (`page-01.webp`..`page-26.webp`) (Chỗ 14).
  - Add an end-of-page Cộc completion button (`Hoàn thành khám phá Mộc Xuống Phố`) triggering `useFx.getState().pushComplete('street')` leading to Cửa Hàng Mộc / Trang chủ (Chỗ 19).

- [ ] **Step 5: Verify build & commit**
  Run: `npm run build`
  Expected: Exit 0.
  Commit: `git commit -m "feat(studio,street): add 360 clog customizer, flipbook magazines, remove moodboard"`

---

### Task 8: Cửa Hàng Mộc, Hộ Chiếu 80% Certificate Popup, Copy Cleanup & Final Verification (Chỗ 16, 20, 21, 22, 23)

**Files:**
- Modify: `src/data/products.ts`
- Modify: `src/pages/shop/Shop.tsx`
- Modify: `src/pages/shop/shop.css`
- Modify: `src/pages/shop/Product.tsx`
- Modify: `src/pages/shop/Cart.tsx`
- Modify: `src/pages/shop/Checkout.tsx`
- Modify: `src/pages/shop/Confirm.tsx`
- Modify: `src/pages/Passport.tsx`
- Modify: `src/pages/passport.css`
- Modify: `src/pages/Contact.tsx`
- Modify: `src/pages/Faq.tsx`
- Modify: `src/pages/Sources.tsx`
- Modify: `index.html`

**Interfaces:**
- Consumes Task 1 `/assets/shop/{denim,bedazzled,coquette}/kit-1.webp` & `ba-bo-diy.webp`, and Task 2 `useFx.getState().pushComplete('shop', 'mua-diy')`.

- [ ] **Step 1: Update Cửa Hàng Mộc (`products.ts`, `Shop.tsx`, `shop.css`, `Product.tsx`, `Cart.tsx`, `Checkout.tsx`, `Confirm.tsx`) (Chỗ 16, 19, 21, 22)**
  - In `Shop.tsx` & `shop.css`: hero uses `/assets/shop/ba-bo-diy.webp` (`3 bộ DIY.png`); move Cộc mascot `.shop-hero-coc` cleanly outside the product artwork (positioned cleanly beside the hero copy block or lower-left gutter so it NEVER overlaps the clogs or labels).
  - Strip all `"mô phỏng"`, `"demo"`, `"minh họa"`, `sim-note`, `sim-warning` text across `Shop.tsx`, `Product.tsx`, `Cart.tsx`, `Checkout.tsx`, `Confirm.tsx` (keep non-persisted recipient state in `Checkout.tsx`!).
  - On `Confirm.tsx` (or `placeOrder` repeat), ensure the user can trigger/view Cộc's 2-button completion popup (`Mở Hộ Chiếu Dấu Mộc` / `Trở về trang chủ`).

- [ ] **Step 2: Upgrade Hộ Chiếu Dấu Mộc (`Passport.tsx`, `passport.css`) to 80% Screen Certificate Popup + Celebration FX (Chỗ 20, 21)**
  - Change the certificate form so entering a name and submitting (`Nhận chứng nhận` or Enter) generates the high-res PNG data URL via `drawCertificate(name, stamps)` (remove `"website mô phỏng"` footer line inside certificate canvas), plays `sfx.success()`, and opens a **large celebration modal (~80vw × 80vh)** (`className="cert-modal"`) with animated lotus + confetti particles, full crisp certificate preview image, and `[Tải chứng nhận PNG]` + `[Đóng]` buttons.

- [ ] **Step 3: Final Copy & Typography Audit (`Contact.tsx`, `Faq.tsx`, `Sources.tsx`, `index.html`) (Chỗ 21, 23)**
  - Remove `"ảo / mô phỏng / giả định"` wording from `Contact.tsx`, `Faq.tsx`, `Sources.tsx`, `index.html` (updating `Sources.tsx` so already-added assets like Exhibition renders, TVC, Documentary, Lookbook are no longer listed as missing; keeping `Footer.tsx` as the ONLY place showing the academic simulation disclaimer!).
  - Audit all page `<h1>` and `<h2>` headings for balanced line breaks (no 1–2 word orphans).

- [ ] **Step 4: Automated Verification Suite**
  - Run `npm run build` (`tsc -b && vite build`) → verify exit 0.
  - Run Python asset-link verifier checking every `/assets/...` string in `src/` exists under `public/assets/`.
  - Run grep check for `mô phỏng|triển lãm ảo|đơn hàng demo|minh họa|minh hoạ` across `src/` → verify hits ONLY in `Footer.tsx` / `site.ts` (`BRAND.simNotice` used solely by `Footer.tsx`) / code comments.
  - Verify visually in live Chrome browser via `browser` subagent across `/`, `/loc-coc-ke-chuyen`, `/hanh-trinh-moc`, `/moc-giao-thoi`, `/moc-studio`, `/moc-xuong-pho`, `/cua-hang-moc`, `/ho-chieu-dau-moc` (check zero console/404 errors, 2-line hero heading, 360° studio, flipbook magazines, exhibition walls, shop mascot placement, hover tooltip, 80% certificate popup).

- [ ] **Step 5: Final Commit**
  `git add src/ index.html`
  `git commit -m "feat: update shop, 80% passport certificate popup, and remove simulation copy outside footer"`
