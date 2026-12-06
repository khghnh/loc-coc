import os
import sys
import urllib.request
from io import BytesIO
from collections import deque
import numpy as np
from PIL import Image
import pypdfium2 as pdfium

sys.stdout.reconfigure(encoding='utf-8')

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SRC_WEB = os.path.join(ROOT, 'MỘC GIAI KỲ _ WEBSITE')
SRC_PIC = os.path.join(ROOT, 'PIC')
OUT = os.path.join(ROOT, 'public', 'assets')


def ensure_dir(path: str):
    os.makedirs(os.path.dirname(path), exist_ok=True)


def save_webp(im: Image.Image, rel_out: str, max_w: int = 1600, quality: int = 87, keep_alpha: bool = False):
    dst = os.path.join(OUT, rel_out)
    ensure_dir(dst)
    if keep_alpha:
        im = im.convert('RGBA')
    else:
        if im.mode in ('RGBA', 'LA'):
            bg = Image.new('RGB', im.size, (255, 255, 255))
            bg.paste(im, mask=im.split()[-1])
            im = bg
        else:
            im = im.convert('RGB')
    if max_w and im.width > max_w:
        h = round(im.height * (max_w / im.width))
        im = im.resize((max_w, h), Image.Resampling.LANCZOS)
    im.save(dst, 'WEBP', quality=quality, method=5)
    return dst


def convert_file(src_path: str, rel_out: str, max_w: int = 1600, quality: int = 87, keep_alpha: bool = False, trim_alpha: bool = False):
    assert os.path.exists(src_path), f'Missing source file: {src_path}'
    with Image.open(src_path) as im:
        if trim_alpha and im.mode == 'RGBA':
            bbox = im.getbbox()
            if bbox:
                im = im.crop(bbox)
        return save_webp(im, rel_out, max_w=max_w, quality=quality, keep_alpha=keep_alpha)


def remove_white_bg_floodfill(im: Image.Image, thresh: int = 236, sat_max: int = 22) -> Image.Image:
    """Remove connected near-white background from image borders while preserving interior highlights."""
    rgba = im.convert('RGBA')
    arr = np.array(rgba, dtype=np.uint8)
    h, w, _ = arr.shape
    r = arr[:, :, 0].astype(np.int16)
    g = arr[:, :, 1].astype(np.int16)
    b = arr[:, :, 2].astype(np.int16)
    lum = (r + g + b) // 3
    sat = np.maximum(np.maximum(r, g), b) - np.minimum(np.minimum(r, g), b)
    is_bg_cand = (lum >= thresh) & (sat <= sat_max)

    visited = np.zeros((h, w), dtype=bool)
    q = deque()
    for x in range(w):
        if is_bg_cand[0, x]:
            visited[0, x] = True
            q.append((0, x))
        if is_bg_cand[h - 1, x] and not visited[h - 1, x]:
            visited[h - 1, x] = True
            q.append((h - 1, x))
    for y in range(h):
        if is_bg_cand[y, 0] and not visited[y, 0]:
            visited[y, 0] = True
            q.append((y, 0))
        if is_bg_cand[y, w - 1] and not visited[y, w - 1]:
            visited[y, w - 1] = True
            q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and is_bg_cand[ny, nx]:
                visited[ny, nx] = True
                q.append((ny, nx))

    alpha = arr[:, :, 3].copy()
    alpha[visited] = 0

    # Soften 1-2px light fringe adjacent to removed background
    edge = np.zeros((h, w), dtype=bool)
    edge[1:, :] |= visited[:-1, :]
    edge[:-1, :] |= visited[1:, :]
    edge[:, 1:] |= visited[:, :-1]
    edge[:, :-1] |= visited[:, 1:]
    fringe = edge & (~visited) & (lum >= 210) & (sat <= 32)
    alpha[fringe] = np.clip((255 - lum[fringe]) * 5, 0, 220).astype(np.uint8)

    arr[:, :, 3] = alpha
    out = Image.fromarray(arr, 'RGBA')
    bbox = out.getbbox()
    if bbox:
        out = out.crop(bbox)
    return out


def fetch_yt_thumb(video_id: str, rel_out: str, fallback_src: str):
    for variant in ('maxresdefault.jpg', 'sddefault.jpg', 'hqdefault.jpg'):
        url = f'https://i.ytimg.com/vi/{video_id}/{variant}'
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
            with urllib.request.urlopen(req, timeout=8) as resp:
                data = resp.read()
            im = Image.open(BytesIO(data))
            if im.width >= 480:
                save_webp(im, rel_out, max_w=1280, quality=88)
                print(f'  YT thumb {video_id} ({variant}) -> {rel_out}')
                return
        except Exception:
            continue
    print(f'  YT thumb fallback for {video_id} -> {rel_out}')
    convert_file(fallback_src, rel_out, max_w=1280, quality=88)


def main():
    count = 0

    print('1. Home, Ambassador, Years, Studio Preview, Shop...')
    direct_maps = [
        (os.path.join(SRC_WEB, 'ẢNH BÌA.png'), 'kv/hero-cover.webp', 1600, 90, False, False),
        (os.path.join(SRC_WEB, 'GUỐC UPDATE.png'), 'kv/hero-shoes-update.webp', 1200, 90, True, True),
        (os.path.join(SRC_WEB, 'ĐẠI SỨ PMC.png'), 'ambassador/phuong-my-chi.webp', 1200, 88, False, False),
        (os.path.join(SRC_WEB, '3 NĂM', '6.png'), 'years/2027.webp', 1400, 86, False, False),
        (os.path.join(SRC_WEB, '3 NĂM', '7.png'), 'years/2028.webp', 1400, 86, False, False),
        (os.path.join(SRC_WEB, '3 NĂM', '8.png'), 'years/2029.webp', 1400, 86, False, False),
        (os.path.join(SRC_WEB, 'GUỐC', 'GUỐC CÓ CHARM.png'), 'studio/preview-charm.webp', 1400, 88, False, False),
        (os.path.join(SRC_WEB, 'GUỐC', 'DIY NGẦU.png'), 'shop/denim/kit-1.webp', 1200, 88, False, False),
        (os.path.join(SRC_WEB, 'GUỐC', 'DIY SLAY.png'), 'shop/bedazzled/kit-1.webp', 1200, 88, False, False),
        (os.path.join(SRC_WEB, 'GUỐC', 'diy BÈO.png'), 'shop/coquette/kit-1.webp', 1200, 88, False, False),
        (os.path.join(SRC_WEB, '3 bộ DIY.png'), 'shop/ba-bo-diy.webp', 1448, 88, False, False),
    ]
    for src, dst, mw, q, ka, ta in direct_maps:
        convert_file(src, dst, max_w=mw, quality=q, keep_alpha=ka, trim_alpha=ta)
        count += 1

    print('2. Exhibition 8 room views...')
    for i in range(1, 7):
        convert_file(os.path.join(SRC_WEB, 'room', f'wall {i}.png'), f'exhibition/walls/wall-0{i}.webp', max_w=1536, quality=88)
        count += 1
    convert_file(os.path.join(SRC_WEB, 'room', 'floor.png'), 'exhibition/walls/floor.webp', max_w=1536, quality=88)
    convert_file(os.path.join(SRC_WEB, 'room', 'ceiling.png'), 'exhibition/walls/ceiling.webp', max_w=1536, quality=88)
    count += 2

    print('3. Studio 360° clogs (18 angles + Quai Trong)...')
    sheets = [
        ('xuong', os.path.join(SRC_WEB, 'GUỐC', 'XUỒNG 360.png')),
        ('thap', os.path.join(SRC_WEB, 'GUỐC', 'THẤP 360.png')),
        ('cao', os.path.join(SRC_WEB, 'GUỐC', 'CAO 360.png')),
    ]
    for slug, sheet_path in sheets:
        with Image.open(sheet_path) as sheet:
            cw, ch = sheet.width // 3, sheet.height // 2
            idx = 0
            for r in range(2):
                for c in range(3):
                    cell = sheet.crop((c * cw, r * ch, (c + 1) * cw, (r + 1) * ch))
                    clean = remove_white_bg_floodfill(cell, thresh=235, sat_max=24)
                    save_webp(clean, f'studio/clogs/{slug}-{idx}.webp', max_w=800, quality=90, keep_alpha=True)
                    idx += 1
                    count += 1
    with Image.open(os.path.join(SRC_WEB, 'GUỐC', 'QUAI TRONG.png')) as qt:
        qt_small = qt.resize((1400, round(qt.height * 1400 / qt.width)), Image.Resampling.LANCZOS)
        qt_clean = remove_white_bg_floodfill(qt_small, thresh=236, sat_max=22)
        save_webp(qt_clean, 'studio/clogs/quai-trong.webp', max_w=1200, quality=90, keep_alpha=True)
        count += 1

    print('4. Street Collab magazine (5 pages)...')
    collab_files = ['OFFICIAL COLLAB.png', 'LOOKBOOK.png', '17.png', '18.png', '19.png']
    for i, fn in enumerate(collab_files, 1):
        convert_file(os.path.join(SRC_WEB, 'COLLAB', fn), f'fashion/collab/0{i}.webp', max_w=1200, quality=88)
        count += 1

    print('5. Street Lookbook magazine (26 pages from LOOKBOOK.pdf)...')
    pdf = pdfium.PdfDocument(os.path.join(SRC_WEB, 'LOOKBOOK.pdf'))
    print(f'  LOOKBOOK.pdf total pages: {len(pdf)}')
    for i in range(len(pdf)):
        page = pdf[i]
        bmp = page.render(scale=1.8)
        pil_img = bmp.to_pil()
        save_webp(pil_img, f'fashion/lookbook/page-{i + 1:02d}.webp', max_w=1100, quality=84)
        count += 1
    pdf.close()

    print('6. Timeline PIC assets & YouTube thumbnails...')
    pic_maps = [
        (os.path.join(SRC_PIC, 'MINIGAME', 'Minigame câu hỏi (1).png'), 'timeline-pic/minigame-q1.webp'),
        (os.path.join(SRC_PIC, 'MINIGAME', 'Minigame câu hỏi (2).png'), 'timeline-pic/minigame-q2.webp'),
        (os.path.join(SRC_PIC, 'MINIGAME', 'Minigame đáp án.png'), 'timeline-pic/minigame-ans.webp'),
        (os.path.join(SRC_PIC, 'Mascot', 'MASCOT.png'), 'timeline-pic/mascot.webp'),
        (os.path.join(SRC_WEB, 'ĐẠI SỨ PMC.png'), 'timeline-pic/dai-su-pmc.webp'),
        (os.path.join(SRC_PIC, 'Đại sứ thương hiệu', 'MỘC GIAI KỲ. - 10.png'), 'timeline-pic/dai-su-10.webp'),
        (os.path.join(SRC_PIC, 'Đại sứ thương hiệu', 'MỘC GIAI KỲ. - 11.png'), 'timeline-pic/dai-su-11.webp'),
        (os.path.join(SRC_PIC, 'Challange Lộc cộc xuống phố', 'TEASING.png'), 'timeline-pic/challenge-teasing.webp'),
        (os.path.join(SRC_PIC, 'Challange Lộc cộc xuống phố', 'RECAP.png'), 'timeline-pic/challenge-recap.webp'),
        (os.path.join(SRC_PIC, 'Shopee & TikTok', 'MỘC GIAI KỲ.png'), 'timeline-pic/shopee-tiktok.webp'),
        (os.path.join(SRC_PIC, 'UNITOUR', 'OFFICIAL.png'), 'timeline-pic/unitour-official.webp'),
        (os.path.join(SRC_PIC, 'UNITOUR', 'Q&A.png'), 'timeline-pic/unitour-qa.webp'),
        (os.path.join(SRC_PIC, 'RECAP', 'RECAP 2027.png'), 'timeline-pic/recap-2027.webp'),
        (os.path.join(SRC_PIC, 'RECAP', 'RECAP 2028', 'đôi guốc mộc_ (2).png'), 'timeline-pic/recap-2028.webp'),
        (os.path.join(SRC_PIC, 'RECAP', 'RECAP 3 NAM.png'), 'timeline-pic/recap-3-nam.webp'),
        (os.path.join(SRC_PIC, 'LỘC CỘC KỂ CHUYỆN', 'Lộc cộc kể chuyện #9', 'Lộc cộc kể chuyện #9.png'), 'timeline-pic/ws1-craft.webp'),
        (os.path.join(SRC_PIC, 'LỘC CỘC KỂ CHUYỆN', 'Lộc cộc kể chuyện #3', '9.png'), 'timeline-pic/ws1-village.webp'),
        (os.path.join(SRC_PIC, 'WS #2', 'MỘC GIAI KỲ - WS #2 (1).png'), 'timeline-pic/ws2-1.webp'),
        (os.path.join(SRC_PIC, 'WS #2', 'WS #2 (2).png'), 'timeline-pic/ws2-2.webp'),
        (os.path.join(SRC_PIC, 'WS #2', 'MỘC GIAI KỲ - WS #2 (3).png'), 'timeline-pic/ws2-3.webp'),
        (os.path.join(SRC_PIC, 'WS #2', 'MỘC GIAI KỲ - WS #2 (4).png'), 'timeline-pic/ws2-4.webp'),
        (os.path.join(SRC_PIC, 'CUỘC THI', 'TEASING #2.png'), 'timeline-pic/cuoc-thi-teasing.webp'),
        (os.path.join(SRC_PIC, 'CUỘC THI', 'OFFICIAL.png'), 'timeline-pic/cuoc-thi-official.webp'),
        (os.path.join(SRC_PIC, 'CUỘC THI', 'Giám khảo.png'), 'timeline-pic/cuoc-thi-gk1.webp'),
        (os.path.join(SRC_PIC, 'CUỘC THI', 'Giám khảo(1).png'), 'timeline-pic/cuoc-thi-gk2.webp'),
        (os.path.join(SRC_PIC, 'CUỘC THI', 'Sản phẩm mở màn.png'), 'timeline-pic/cuoc-thi-moman.webp'),
        (os.path.join(SRC_PIC, 'CUỘC THI', 'Vòng 3.png'), 'timeline-pic/cuoc-thi-vong3.webp'),
        (os.path.join(SRC_PIC, 'TRIỂN LÃM', 'CÔNG BỐ', 'đôi guốc mộc (2).png'), 'timeline-pic/trien-lam-congbo.webp'),
        (os.path.join(SRC_PIC, 'TRIỂN LÃM', 'RECAP TRIỂN LÃM.png'), 'timeline-pic/trien-lam-recap.webp'),
        (os.path.join(SRC_PIC, 'FASHION SHOW', 'téasing.png'), 'timeline-pic/fashion-teasing.webp'),
        (os.path.join(SRC_PIC, 'FASHION SHOW', 'MGK-Goc-Chup-01.png'), 'timeline-pic/fashion-runway-1.webp'),
        (os.path.join(SRC_PIC, 'FASHION SHOW', '14.png'), 'timeline-pic/fashion-kol-1.webp'),
        (os.path.join(SRC_PIC, 'POPUP', 'TEASING.png'), 'timeline-pic/popup1-teasing.webp'),
        (os.path.join(SRC_PIC, 'POPUP', 'OFFICIAL.png'), 'timeline-pic/popup1-official.webp'),
        (os.path.join(SRC_PIC, 'POPUP', 'ĐẠI SỨ.png'), 'timeline-pic/popup1-daisu.webp'),
        (os.path.join(SRC_PIC, 'Ưu đãi 8.3', 'MỘC GIAI KỲ..png'), 'timeline-pic/uu-dai-83.webp'),
        (os.path.join(SRC_PIC, 'BỘ DIY', 'MỘC GIAI KỲ (3).png'), 'timeline-pic/diy-1.webp'),
        (os.path.join(SRC_PIC, 'BỘ DIY', 'đôi guốc mộc.png'), 'timeline-pic/diy-2.webp'),
        (os.path.join(SRC_PIC, 'Mega sale 6.6', 'Megasale6.6'), 'timeline-pic/megasale-66.webp'),
        (os.path.join(SRC_PIC, 'Mega sale 6.6', 'MEGA SALE LIVE.png'), 'timeline-pic/megasale-66-live.webp'),
        (os.path.join(SRC_PIC, 'MERCHANDISE', 'MỘC GIAI KỲ-5.png'), 'timeline-pic/merch-1.webp'),
        (os.path.join(SRC_PIC, 'MERCHANDISE', 'MỘC GIAI KỲ-6.png'), 'timeline-pic/merch-2.webp'),
        (os.path.join(SRC_PIC, 'POP UP 2 (20_10)', 'teasing pop 2 20.10.png'), 'timeline-pic/popup2-teasing.webp'),
        (os.path.join(SRC_PIC, 'POP UP 2 (20_10)', 'official.png'), 'timeline-pic/popup2-official.webp'),
        (os.path.join(SRC_PIC, 'MEGASALE9.9', 'STT 15 .png'), 'timeline-pic/megasale-99-1.webp'),
        (os.path.join(SRC_PIC, 'MEGASALE9.9', 'STT 16.png'), 'timeline-pic/megasale-99-2.webp'),
        (os.path.join(SRC_PIC, 'MEGA SALE 12.12', '12.png'), 'timeline-pic/megasale-1212-1.webp'),
        (os.path.join(SRC_PIC, 'MEGA SALE 12.12', '13.png'), 'timeline-pic/megasale-1212-2.webp'),
    ]
    for src, dst in pic_maps:
        convert_file(src, dst, max_w=1200, quality=86)
        count += 1

    fetch_yt_thumb('N3ae12L-9Vc', 'timeline-pic/tvc-thumb.webp', os.path.join(SRC_WEB, '3 bộ DIY.png'))
    fetch_yt_thumb('7Rl0JQdm69g', 'timeline-pic/phong-su-thumb.webp', os.path.join(SRC_PIC, 'LỘC CỘC KỂ CHUYỆN', 'KỂ CHUYỆN #10.jpg'))
    count += 2

    print(f'DONE! Generated {count} WebP assets successfully.')


if __name__ == '__main__':
    main()
