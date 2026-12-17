#!/usr/bin/env python3
"""
Generate:
1. 4 custom 48x64 3D Jade-Topped Pixel Mahjong Tile Frames (mj_frame_common/uncommon/rare/epic.png)
   with rounded corners, top emerald jade backing, top bevel shadow, and crisp rarity rim!
2. All 25 traditional Chinese Mahjong tile artwork PNGs (36x48 RGBA, transparent background)
   using bold rounded Hiragino Sans GB W6 + strictly 3-color Antique Glaze palette (Ink + Red + Green).
"""
import math
import os
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = "/Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/public/assets/mahjong"
PREVIEW_PATH = "/Users/dudu/.gemini/antigravity/brain/43616d72-3593-4476-a23c-f2d167508660/scratch/mahjong_preview_4x.png"
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(os.path.dirname(PREVIEW_PATH), exist_ok=True)

W, H = 36, 48
FW, FH = 48, 64

# Master Casino-32 Palette (Strictly 3 Antique Glaze Colors for Tile Faces)
CLEAR = (0, 0, 0, 0)
INK = (24, 20, 37, 255)            # #181425 Antique Ink Black
SLATE = (38, 43, 68, 255)          # #262b44 Subtle ink shade
RED = (207, 38, 56, 255)           # #cf2638 Cinnabar Red
RED_DARK = (139, 29, 48, 255)      # #8b1d30 Deep crimson shade
RED_BRIGHT = (240, 79, 88, 255)    # #f04f58 Red highlight
GREEN = (25, 135, 76, 255)         # #19874c Pine Jade Green
GREEN_DARK = (15, 79, 60, 255)     # #0f4f3c Deep pine shade
GREEN_BRIGHT = (56, 183, 100, 255) # #38b764 Jade highlight
GREEN_PALE = (167, 240, 112, 255)  # #a7f070 Bamboo joint
IVORY = (251, 245, 230, 255)       # #fbf5e6 Warm ivory tile face
IVORY_MID = (237, 229, 211, 255)   # #ede5d3 Subtle ivory top fade
IVORY_SHADE = (212, 203, 184, 255) # #d4cbb8 Top bevel shadow & bottom lip
IVORY_DARK = (182, 172, 152, 255)  # #b6ac98 Outer tile bevel
WHITE = (255, 255, 255, 255)       # #ffffff Specular highlight

# Bold, plump, gently rounded Hiragino Sans GB W6!
FONT_PATH = "/System/Library/Fonts/Hiragino Sans GB.ttc"
FONT_INDEX = 2  # Hiragino Sans GB W6


def generate_3d_mahjong_frame(rarity: str) -> Image.Image:
    """
    Create a 48x64 plump, rounded 3D pixel Mahjong tile frame:
    - Rounded outer silhouette with 1px dark ink outline
    - Top 5px authentic emerald jade backing with highlight + dark crease
    - 2px soft bevel shadow transitioning onto the warm ivory tile face
    - Clean rarity rim around the left/right/bottom edges so rarity is unmistakable
    """
    rim_map = {
        "common":   ((216, 206, 184, 255), (184, 174, 154, 255)),
        "uncommon": ((56, 183, 100, 255),  (25, 135, 76, 255)),
        "rare":     ((66, 198, 245, 255),  (31, 81, 181, 255)),
        "epic":     ((198, 110, 240, 255), (138, 60, 196, 255)),
    }
    rim_hi, rim_lo = rim_map[rarity]

    im = Image.new("RGBA", (FW, FH), CLEAR)
    px = im.load()

    def in_rounded_rect(x, y, x0, y0, x1, y1, r):
        if x < x0 or x > x1 or y < y0 or y > y1:
            return False
        dx = max(x0 + r - x, 0, x - (x1 - r))
        dy = max(y0 + r - y, 0, y - (y1 - r))
        return (dx * dx + dy * dy) <= (r * r + 0.5)

    for y in range(FH):
        for x in range(FW):
            if not in_rounded_rect(x, y, 0, 0, FW - 1, FH - 1, 4):
                continue

            # 1px dark ink outer silhouette
            if not in_rounded_rect(x, y, 1, 1, FW - 2, FH - 2, 3):
                px[x, y] = INK
                continue

            # Top emerald jade Mahjong backing (y = 1..5)
            if y <= 5:
                if y == 1:
                    px[x, y] = GREEN_BRIGHT
                elif y == 2:
                    px[x, y] = GREEN_BRIGHT if (3 <= x <= FW - 4) else GREEN
                elif y <= 4:
                    px[x, y] = GREEN
                else:  # y == 5 crease
                    px[x, y] = GREEN_DARK
                continue

            # Outer 2px rarity rim on left/right/bottom (x=1..2, x=FW-3..FW-2, y=FH-3..FH-2)
            is_outer_rim = (
                x <= 2 or x >= FW - 3 or y >= FH - 3
                or not in_rounded_rect(x, y, 3, 6, FW - 4, FH - 4, 2)
            )
            if is_outer_rim:
                # Top-left rim brighter, bottom-right rim deeper for 3D lighting
                if x <= 2 and y < FH - 3:
                    px[x, y] = rim_hi
                elif y >= FH - 2 or x >= FW - 2:
                    px[x, y] = rim_lo
                else:
                    px[x, y] = rim_hi if x < FW // 2 else rim_lo
                continue

            # Inner warm ivory tile face (x=3..FW-4, y=6..FH-4)
            if y == 6:
                # Crisp 1px cast shadow from the top jade backing!
                px[x, y] = IVORY_SHADE
            elif y == 7:
                # Soft 1px shadow fade onto ivory
                px[x, y] = IVORY_MID
            elif y == FH - 4:
                # Subtle bottom bevel lip
                px[x, y] = IVORY_SHADE
            elif x == 3 and y >= 8:
                # Soft left edge ivory highlight
                px[x, y] = WHITE
            elif x == FW - 4 and y >= 8:
                # Subtle right edge ivory bevel
                px[x, y] = IVORY_MID
            else:
                px[x, y] = IVORY

    return im


def new_tile():
    return Image.new("RGBA", (W, H), CLEAR)


def render_plump_char(
    ch: str,
    font_size: int,
    color,
    dark_color,
    box_w: int,
    box_h: int,
    threshold: int = 82,
    widen: float = 1.08,
):
    """
    Render Hiragino Sans GB W6 with plump horizontal weight & slightly wider square stamp proportions
    so every horizontal stroke (e.g. 五, 發, 萬) is rich, rounded, and at least 2px thick!
    """
    font = ImageFont.truetype(FONT_PATH, font_size, index=FONT_INDEX)
    tmp = Image.new("L", (box_w * 3, box_h * 3), 0)
    d = ImageDraw.Draw(tmp)
    d.text((box_w, box_h), ch, fill=255, font=font)

    # Slight horizontal stretch for square stamp presence like Aotenjo
    if widen != 1.0:
        nw = int(round(tmp.width * widen))
        tmp = tmp.resize((nw, tmp.height), Image.Resampling.BILINEAR)

    mask = tmp.point(lambda v: 255 if v >= threshold else 0)
    bbox = mask.getbbox()
    out = Image.new("RGBA", (box_w, box_h), CLEAR)
    if not bbox:
        return out
    cropped = mask.crop(bbox)
    # Fit inside box_w x box_h if slightly oversized
    cw, ch_h = cropped.size
    if cw > box_w - 2 or ch_h > box_h - 2:
        scale = min((box_w - 2) / cw, (box_h - 2) / ch_h)
        cropped = cropped.resize((max(1, int(cw * scale)), max(1, int(ch_h * scale))), Image.Resampling.NEAREST)
        cw, ch_h = cropped.size

    ox = (box_w - cw) // 2
    oy = (box_h - ch_h) // 2
    px_m = cropped.load()
    px_o = out.load()
    for y in range(ch_h):
        for x in range(cw):
            if px_m[x, y] > 0:
                tx, ty = ox + x, oy + y
                if 0 <= tx < box_w and 0 <= ty < box_h:
                    below_empty = (y + 1 >= ch_h) or (px_m[x, y + 1] == 0)
                    px_o[tx, ty] = dark_color if (below_empty and dark_color != color) else color
    return out


def draw_wan(num_char: str):
    im = new_tile()
    num_img = render_plump_char(num_char, 19, INK, INK, W, 19, threshold=76, widen=1.10)
    wan_img = render_plump_char("萬", 23, RED, RED_DARK, W, 24, threshold=86, widen=1.08)
    im.alpha_composite(num_img, (0, 2))
    im.alpha_composite(wan_img, (0, 22))
    return im


def draw_honor(ch: str, color, dark_color):
    im = new_tile()
    # Slightly higher threshold for 發 so its internal strokes stay crisp while staying thick & plump!
    thresh = 84 if ch == "發" else 76
    glyph = render_plump_char(ch, 29, color, dark_color, W, H, threshold=thresh, widen=1.08)
    im.alpha_composite(glyph, (0, 0))
    return im


def draw_bamboo_stick(im: Image.Image, ox: int, oy: int, is_red: bool = False):
    """7x13 pixel wavy segmented bamboo stick with crisp white center core (Green or Traditional Red)."""
    rows = [
        ".DDDDD.",
        "DBGGGBD",
        ".DBWGD.",
        ".DBWGD.",
        ".DBWGD.",
        "DBGGGBD",
        "DPPPPPD",
        "DBGGGBD",
        ".DBWGD.",
        ".DBWGD.",
        ".DBWGD.",
        "DBGGGBD",
        ".DDDDD.",
    ]
    if is_red:
        cmap = {"D": RED_DARK, "G": RED, "B": RED_BRIGHT, "W": WHITE, "P": IVORY}
    else:
        cmap = {"D": GREEN_DARK, "G": GREEN, "B": GREEN_BRIGHT, "W": WHITE, "P": GREEN_PALE}
    px = im.load()
    for ry, row in enumerate(rows):
        for rx, ch in enumerate(row):
            if ch in cmap:
                tx, ty = ox + rx, oy + ry
                if 0 <= tx < W and 0 <= ty < H:
                    px[tx, ty] = cmap[ch]


def draw_pin(im: Image.Image, ox: int, oy: int, main, dark, core_dot=None):
    """Original 9x9 plump solid antique coin medallion (100% original, NOT a pinwheel!)."""
    rows = [
        "..MMMMM..",
        ".MMMMMMM.",
        "MMIMMMIMM",
        "MIMMMMMIM",
        "MMIMCMIMM",
        "MIMMMMMIM",
        "DDIDDDIDD",
        ".DDDDDDD.",
        "..DDDDD..",
    ]
    cmap = {"M": main, "D": dark, "I": IVORY, "C": core_dot or IVORY}
    px = im.load()
    for ry, row in enumerate(rows):
        for rx, ch in enumerate(row):
            if ch in cmap:
                tx, ty = ox + rx, oy + ry
                if 0 <= tx < W and 0 <= ty < H:
                    px[tx, ty] = cmap[ch]


def draw_tong_1():
    """一饼 (36x48): 3-Color Antique Edition — Pine-Green scalloped wreath + Ink-Black ring + Cinnabar-Red core (NO 品字!)."""
    S = 4
    hi = Image.new("RGBA", (W * S, H * S), CLEAR)
    d = ImageDraw.Draw(hi)
    cx, cy = (W * S) // 2, (H * S) // 2

    for i in range(16):
        ang = math.radians(i * 22.5)
        px = cx + math.cos(ang) * 44
        py = cy + math.sin(ang) * 44
        d.ellipse((px - 15, py - 15, px + 15, py + 15), fill=GREEN_DARK)
    for i in range(16):
        ang = math.radians(i * 22.5)
        px = cx + math.cos(ang) * 43
        py = cy + math.sin(ang) * 43
        d.ellipse((px - 11, py - 11, px + 11, py + 11), fill=GREEN)
        d.ellipse((px - 6, py - 6, px + 6, py + 6), fill=IVORY)

    d.ellipse((cx - 35, cy - 35, cx + 35, cy + 35), fill=INK)
    d.ellipse((cx - 26, cy - 26, cx + 26, cy + 26), fill=IVORY)
    d.ellipse((cx - 21, cy - 21, cx + 21, cy + 21), fill=RED)
    d.ellipse((cx - 7, cy - 7, cx + 7, cy + 7), fill=IVORY)

    return hi.resize((W, H), Image.Resampling.NEAREST)


def draw_tiao_1():
    """一条 / 幺鸡 (36x48): 3-Color Antique Edition — Pine-Green bamboo + Ink-Black/Green sparrow + Cinnabar-Red crest & tail!"""
    S = 4
    hi = Image.new("RGBA", (W * S, H * S), CLEAR)
    d = ImageDraw.Draw(hi)

    d.line([(76, 82), (108, 34)], fill=GREEN_DARK, width=14)
    d.line([(78, 80), (107, 36)], fill=GREEN, width=8)
    d.ellipse((100, 26, 118, 42), fill=GREEN_DARK)
    d.ellipse((103, 29, 115, 39), fill=GREEN_BRIGHT)

    d.polygon([(58, 112), (42, 134), (36, 162), (48, 178), (46, 152), (56, 134), (66, 118)], fill=GREEN_DARK)
    d.polygon([(58, 116), (45, 136), (40, 158), (46, 170), (45, 150), (55, 134)], fill=GREEN)
    d.polygon([(46, 134), (24, 126), (14, 102), (28, 118), (48, 124)], fill=GREEN)
    d.polygon([(58, 130), (76, 138), (90, 132), (76, 146), (54, 142)], fill=GREEN)

    d.polygon([(74, 108), (94, 114), (118, 172), (84, 128)], fill=RED_DARK)
    d.polygon([(76, 110), (91, 116), (112, 164), (86, 126)], fill=RED)
    d.line([(84, 118), (104, 152)], fill=RED_BRIGHT, width=4)

    d.polygon([(74, 72), (106, 76), (126, 88), (102, 98), (114, 106), (78, 102)], fill=INK)
    d.polygon([(76, 76), (104, 79), (119, 88), (98, 95), (108, 102), (80, 99)], fill=GREEN_DARK)
    d.line([(84, 84), (110, 89)], fill=IVORY, width=4)
    d.line([(84, 94), (104, 98)], fill=GREEN_BRIGHT, width=4)

    d.ellipse((42, 66, 88, 116), fill=INK)
    d.ellipse((46, 70, 84, 112), fill=SLATE)
    for sx in (54, 62, 70, 77):
        d.line([(sx, 76), (sx + 2, 104)], fill=IVORY, width=4)
    d.line([(54, 112), (48, 122)], fill=INK, width=6)
    d.line([(64, 114), (62, 124)], fill=INK, width=6)

    d.polygon([(56, 40), (50, 22), (66, 16), (82, 24), (72, 32), (66, 40)], fill=RED)
    d.ellipse((44, 38, 82, 72), fill=RED_DARK)
    d.ellipse((46, 40, 80, 69), fill=RED)
    d.polygon([(50, 44), (26, 36), (46, 56)], fill=RED)
    d.ellipse((52, 46, 70, 64), fill=IVORY)
    d.ellipse((57, 51, 65, 59), fill=RED)

    return hi.resize((W, H), Image.Resampling.NEAREST)


def draw_bai():
    """白板 (36x48): Crisp Ink-Black double rounded frame + 45° beveled inner corners!"""
    im = new_tile()
    d = ImageDraw.Draw(im)

    d.rectangle((7, 5, 28, 6), fill=INK)
    d.rectangle((7, 41, 28, 42), fill=INK)
    d.rectangle((5, 7, 6, 40), fill=INK)
    d.rectangle((29, 7, 30, 40), fill=INK)
    d.rectangle((6, 6, 7, 7), fill=INK)
    d.rectangle((28, 6, 29, 7), fill=INK)
    d.rectangle((6, 40, 7, 41), fill=INK)
    d.rectangle((28, 40, 29, 41), fill=INK)

    d.rectangle((9, 9, 26, 9), fill=INK)
    d.rectangle((9, 38, 26, 38), fill=INK)
    d.rectangle((9, 9, 9, 38), fill=INK)
    d.rectangle((26, 9, 26, 38), fill=INK)

    for k in range(4):
        im.putpixel((13 - k, 10 + k), INK)
        im.putpixel((22 + k, 10 + k), INK)
        im.putpixel((10 + k, 34 + k), INK)
        im.putpixel((25 - k, 34 + k), INK)

    return im


def build_all():
    # 0. Generate 4 custom 3D Jade-Topped Mahjong Tile Frames
    frames = {}
    for rarity in ("common", "uncommon", "rare", "epic"):
        fr = generate_3d_mahjong_frame(rarity)
        fr.save(os.path.join(OUT_DIR, f"mj_frame_{rarity}.png"))
        frames[rarity] = fr

    tiles = {}

    # 1. Wan (6)
    for k, ch in [
        ("mj_wan_1", "一"),
        ("mj_wan_2", "二"),
        ("mj_wan_4", "四"),
        ("mj_wan_5", "五"),
        ("mj_wan_6", "六"),
        ("mj_wan_9", "九"),
    ]:
        tiles[k] = draw_wan(ch)

    # 2. Tiao (6) — Traditional Fixed Red-Accent Bamboo Rules
    tiles["mj_tiao_1"] = draw_tiao_1()

    im = new_tile()
    draw_bamboo_stick(im, 14, 7, is_red=False)
    draw_bamboo_stick(im, 14, 28, is_red=False)
    tiles["mj_tiao_2"] = im

    im = new_tile()
    for ox in (8, 21):
        for oy in (7, 28):
            draw_bamboo_stick(im, ox, oy, is_red=False)
    tiles["mj_tiao_4"] = im

    im = new_tile()
    draw_bamboo_stick(im, 5, 5, is_red=False)
    draw_bamboo_stick(im, 24, 5, is_red=False)
    draw_bamboo_stick(im, 14, 17, is_red=True)
    draw_bamboo_stick(im, 5, 30, is_red=False)
    draw_bamboo_stick(im, 24, 30, is_red=False)
    tiles["mj_tiao_5"] = im

    im = new_tile()
    draw_bamboo_stick(im, 14, 2, is_red=True)
    for ox in (4, 14, 24):
        draw_bamboo_stick(im, ox, 17, is_red=False)
        draw_bamboo_stick(im, ox, 32, is_red=False)
    tiles["mj_tiao_7"] = im

    im = new_tile()
    for oy in (2, 17, 32):
        draw_bamboo_stick(im, 4, oy, is_red=False)
        draw_bamboo_stick(im, 14, oy, is_red=True)
        draw_bamboo_stick(im, 24, oy, is_red=False)
    tiles["mj_tiao_9"] = im

    # 3. Tong (6) — Original Solid Antique Coin Pins
    tiles["mj_tong_1"] = draw_tong_1()

    im = new_tile()
    draw_pin(im, 3, 5, INK, INK)
    draw_pin(im, 13, 19, RED, RED_DARK)
    draw_pin(im, 23, 33, INK, INK)
    tiles["mj_tong_3"] = im

    im = new_tile()
    draw_pin(im, 6, 9, INK, INK)
    draw_pin(im, 21, 9, INK, INK)
    draw_pin(im, 6, 30, INK, INK)
    draw_pin(im, 21, 30, INK, INK)
    tiles["mj_tong_4"] = im

    im = new_tile()
    draw_pin(im, 4, 6, INK, INK)
    draw_pin(im, 23, 6, INK, INK)
    draw_pin(im, 13, 19, RED, RED_DARK)
    draw_pin(im, 4, 32, INK, INK)
    draw_pin(im, 23, 32, INK, INK)
    tiles["mj_tong_5"] = im

    im = new_tile()
    draw_pin(im, 3, 4, GREEN, GREEN_DARK)
    draw_pin(im, 13, 8, GREEN, GREEN_DARK)
    draw_pin(im, 23, 12, GREEN, GREEN_DARK)
    draw_pin(im, 7, 24, RED, RED_DARK)
    draw_pin(im, 20, 24, RED, RED_DARK)
    draw_pin(im, 7, 36, RED, RED_DARK)
    draw_pin(im, 20, 36, RED, RED_DARK)
    tiles["mj_tong_7"] = im

    im = new_tile()
    for ox in (3, 13, 23):
        draw_pin(im, ox, 6, INK, INK)
        draw_pin(im, ox, 19, RED, RED_DARK)
        draw_pin(im, ox, 32, INK, INK)
    tiles["mj_tong_9"] = im

    # 4. Honors (7)
    tiles["mj_east"] = draw_honor("東", INK, INK)
    tiles["mj_south"] = draw_honor("南", INK, INK)
    tiles["mj_west"] = draw_honor("西", INK, INK)
    tiles["mj_north"] = draw_honor("北", INK, INK)
    tiles["mj_zhong"] = draw_honor("中", RED, RED_DARK)
    tiles["mj_fa"] = draw_honor("發", GREEN, GREEN_DARK)
    tiles["mj_bai"] = draw_bai()

    for k, img in tiles.items():
        img.save(os.path.join(OUT_DIR, f"{k}.png"))

    # Generate 4x preview sheet composited onto the NEW 3D Jade-Topped Mahjong Tile Frames!
    rarity_lookup = {
        "mj_wan_1": "rare", "mj_wan_9": "rare",
        "mj_tiao_1": "rare", "mj_tiao_9": "rare",
        "mj_tong_1": "rare", "mj_tong_9": "rare",
        "mj_wan_5": "uncommon", "mj_wan_6": "uncommon",
        "mj_tiao_5": "uncommon", "mj_tiao_7": "uncommon",
        "mj_tong_5": "uncommon", "mj_tong_7": "uncommon",
        "mj_east": "epic", "mj_south": "epic", "mj_west": "epic", "mj_north": "epic",
        "mj_zhong": "epic", "mj_fa": "epic", "mj_bai": "epic",
    }

    order = [
        "mj_wan_1", "mj_wan_2", "mj_wan_4", "mj_wan_5", "mj_wan_6", "mj_wan_9",
        "mj_tiao_1", "mj_tiao_2", "mj_tiao_4", "mj_tiao_5", "mj_tiao_7", "mj_tiao_9",
        "mj_tong_1", "mj_tong_3", "mj_tong_4", "mj_tong_5", "mj_tong_7", "mj_tong_9",
        "mj_east", "mj_south", "mj_west", "mj_north", "mj_zhong", "mj_fa", "mj_bai",
    ]
    cols = 7
    rows_n = math.ceil(len(order) / cols)
    pad = 6
    sheet = Image.new("RGBA", (cols * (FW + pad) + pad, rows_n * (FH + pad) + pad), (21, 71, 58, 255))
    for idx, k in enumerate(order):
        r, c = divmod(idx, cols)
        rar = rarity_lookup.get(k, "common")
        fr = frames[rar].copy()
        # Composite artwork centered vertically on the ivory face (y=10..57 -> 6, 10)
        fr.alpha_composite(tiles[k], (6, 10))
        sheet.alpha_composite(fr, (pad + c * (FW + pad), pad + r * (FH + pad)))

    sheet.resize((sheet.width * 4, sheet.height * 4), Image.Resampling.NEAREST).save(PREVIEW_PATH)
    print(f"Generated 4 3D Mahjong frames + {len(tiles)} plump tiles -> {PREVIEW_PATH}")


if __name__ == "__main__":
    build_all()
