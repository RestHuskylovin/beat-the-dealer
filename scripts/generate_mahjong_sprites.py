#!/usr/bin/env python3
"""
Generate all 25 traditional Chinese Mahjong tile artwork PNGs (36x48 RGBA, transparent background)
strictly quantized to the Master Casino-32 Palette, matching Stage 1's 48x64 card frames at 1:1 pixel ratio!
"""
import math
import os
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = "/Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/public/assets/mahjong"
PREVIEW_PATH = "/Users/dudu/.gemini/antigravity/brain/43616d72-3593-4476-a23c-f2d167508660/scratch/mahjong_preview_4x.png"
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(os.path.dirname(PREVIEW_PATH), exist_ok=True)

W, H = 36, 48

# Master Casino-32 Palette
CLEAR = (0, 0, 0, 0)
INK = (24, 20, 37, 255)          # #181425
RED = (207, 38, 56, 255)         # #cf2638
RED_DARK = (139, 29, 48, 255)    # #8b1d30
RED_BRIGHT = (240, 79, 88, 255)  # #f04f58
GREEN = (25, 135, 76, 255)       # #19874c
GREEN_DARK = (15, 79, 60, 255)   # #0f4f3c
GREEN_BRIGHT = (56, 183, 100, 255)# #38b764
GREEN_PALE = (167, 240, 112, 255)# #a7f070
BLUE = (31, 81, 181, 255)        # #1f51b5
BLUE_DARK = (22, 45, 115, 255)   # #162d73
BLUE_BRIGHT = (59, 130, 230, 255)# #3b82e6
IVORY = (251, 245, 230, 255)     # #fbf5e6
WHITE = (255, 255, 255, 255)     # #ffffff

FONT_PATH = "/System/Library/Fonts/Supplemental/Songti.ttc"
# index 2 = Songti TC Bold (crisp traditional brush serif!)
FONT_INDEX = 2


def new_tile():
    return Image.new("RGBA", (W, H), CLEAR)


def render_pixel_char(ch: str, font_size: int, color, dark_color, box_w: int, box_h: int, threshold: int = 105):
    """Render a Chinese character with Songti TC Bold at 1:1 pixel resolution, hard-thresholded to crisp pixels."""
    font = ImageFont.truetype(FONT_PATH, font_size, index=FONT_INDEX)
    # Render onto oversized temp canvas to crop tight bounding box
    tmp = Image.new("L", (box_w * 2, box_h * 2), 0)
    d = ImageDraw.Draw(tmp)
    d.text((box_w // 2, box_h // 2), ch, fill=255, font=font)
    # Binarize for pure crisp pixel edges
    mask = tmp.point(lambda v: 255 if v >= threshold else 0)
    bbox = mask.getbbox()
    out = Image.new("RGBA", (box_w, box_h), CLEAR)
    if not bbox:
        return out
    cropped = mask.crop(bbox)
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
                    # Subtle bottom-edge darker pixel shade for carved depth
                    below_empty = (y + 1 >= ch_h) or (px_m[x, y + 1] == 0)
                    px_o[tx, ty] = dark_color if (below_empty and dark_color != color) else color
    return out


def draw_wan(num_char: str):
    im = new_tile()
    # Use Songti SC Black (index 0) for 一/二 so horizontal strokes are crisp 2px thick!
    num_thresh = 72 if num_char in ("一", "二") else 100
    num_img = render_pixel_char(num_char, 21 if num_char in ("一", "二") else 20, INK, INK, W, 20, threshold=num_thresh)
    wan_img = render_pixel_char("萬", 24, RED, RED_DARK, W, 25, threshold=108)
    im.alpha_composite(num_img, (0, 2))
    im.alpha_composite(wan_img, (0, 21))
    return im


def draw_honor(ch: str, color, dark_color):
    im = new_tile()
    glyph = render_pixel_char(ch, 31, color, dark_color, W, H, threshold=105)
    im.alpha_composite(glyph, (0, 0))
    return im


def draw_bamboo_stick(im: Image.Image, ox: int, oy: int):
    """7x13 pixel wavy segmented bamboo stick with crisp white center core (matching user-loved WavyBamboo!)."""
    # Pattern rows (7 wide x 13 tall):
    # D = GREEN_DARK, G = GREEN, B = GREEN_BRIGHT, W = WHITE, P = GREEN_PALE, . = transparent
    rows = [
        ".DDDDD.",
        "DBGGGBD",
        ".DBGWD.",
        ".DBGWD.",
        ".DBGWD.",
        "DBGGGBD",
        "DPPPPPD",
        "DBGGGBD",
        ".DBGWD.",
        ".DBGWD.",
        ".DBGWD.",
        "DBGGGBD",
        ".DDDDD.",
    ]
    # Center the white core cleanly at col 3!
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
    cmap = {"D": GREEN_DARK, "G": GREEN, "B": GREEN_BRIGHT, "W": WHITE, "P": GREEN_PALE}
    px = im.load()
    for ry, row in enumerate(rows):
        for rx, ch in enumerate(row):
            if ch in cmap:
                tx, ty = ox + rx, oy + ry
                if 0 <= tx < W and 0 <= ty < H:
                    px[tx, ty] = cmap[ch]


def draw_pin(im: Image.Image, ox: int, oy: int, ring, dark):
    """9x9 crisp pixel Mahjong circle (筒子) with double ring & flower core."""
    rows = [
        "..RRRRR..",
        ".RIIIIIR.",
        "RIIRRRII.",
        "RIRRIIRIR",
        "RIRICIRIR",
        "RIRRIIRIR",
        "DIIRRRII.",
        ".DIIIIID.",
        "..DDDDD..",
    ]
    # Perfectly symmetric 9x9:
    rows = [
        "..RRRRR..",
        ".RIIIIIR.",
        "RIRRRRRIR",
        "RIRIIIRIR",
        "RIRIRIRIR",
        "RIRIIIRIR",
        "DIRRRRRID",
        ".DIIIIID.",
        "..DDDDD..",
    ]
    cmap = {"R": ring, "D": dark, "I": IVORY}
    px = im.load()
    for ry, row in enumerate(rows):
        for rx, ch in enumerate(row):
            if ch in cmap:
                tx, ty = ox + rx, oy + ry
                if 0 <= tx < W and 0 <= ty < H:
                    px[tx, ty] = cmap[ch]


def draw_tong_1():
    """一饼 (36x48): 16-petal scalloped green wreath + cobalt ring + clean solid crimson core (NO 品字!)."""
    # Draw cleanly at 4x supersample then center-point sample to 36x48 for mathematically symmetric crisp pixels!
    S = 4
    hi = Image.new("RGBA", (W * S, H * S), CLEAR)
    d = ImageDraw.Draw(hi)
    cx, cy = (W * S) // 2, (H * S) // 2

    # 16 scalloped jade-green outer petals
    for i in range(16):
        ang = math.radians(i * 22.5)
        px = cx + math.cos(ang) * 44
        py = cy + math.sin(ang) * 44
        r_out = 15
        d.ellipse((px - r_out, py - r_out, px + r_out, py + r_out), fill=GREEN_DARK)
    for i in range(16):
        ang = math.radians(i * 22.5)
        px = cx + math.cos(ang) * 43
        py = cy + math.sin(ang) * 43
        r_mid = 11
        d.ellipse((px - r_mid, py - r_mid, px + r_mid, py + r_mid), fill=GREEN)
        r_in = 6
        d.ellipse((px - r_in, py - r_in, px + r_in, py + r_in), fill=IVORY)

    # Bold cobalt blue middle ring
    r_b = 35
    d.ellipse((cx - r_b, cy - r_b, cx + r_b, cy + r_b), fill=BLUE)
    r_w = 26
    d.ellipse((cx - r_w, cy - r_w, cx + r_w, cy + r_w), fill=IVORY)

    # Clean bold crimson red center medallion (NO 品字!)
    r_r = 21
    d.ellipse((cx - r_r, cy - r_r, cx + r_r, cy + r_r), fill=RED)
    r_c = 7
    d.ellipse((cx - r_c, cy - r_c, cx + r_c, cy + r_c), fill=IVORY)

    # Nearest-neighbor downsample to exact 36x48 -> 100% hard crisp Casino-32 pixels!
    return hi.resize((W, H), Image.Resampling.NEAREST)


def draw_tiao_1():
    """一条 / 幺鸡 (36x48): Classic sparrow on diagonal jade bamboo branch (exact Reference Photo 2 pose!)."""
    S = 4
    hi = Image.new("RGBA", (W * S, H * S), CLEAR)
    d = ImageDraw.Draw(hi)

    # 1. Upper-right bamboo twig behind shoulder
    d.line([(76, 82), (108, 34)], fill=GREEN_DARK, width=14)
    d.line([(78, 80), (107, 36)], fill=GREEN, width=8)
    d.ellipse((100, 26, 118, 42), fill=GREEN_DARK)
    d.ellipse((103, 29, 115, 39), fill=GREEN_BRIGHT)

    # 2. Lower-left forked bamboo branch & graceful leaves
    d.polygon([(58, 112), (42, 134), (36, 162), (48, 178), (46, 152), (56, 134), (66, 118)], fill=GREEN_DARK)
    d.polygon([(58, 116), (45, 136), (40, 158), (46, 170), (45, 150), (55, 134)], fill=GREEN)
    # Left leaf
    d.polygon([(46, 134), (24, 126), (14, 102), (28, 118), (48, 124)], fill=GREEN)
    # Right leaf
    d.polygon([(58, 130), (76, 138), (90, 132), (76, 146), (54, 142)], fill=GREEN)

    # 3. Crimson red long pointed tail extending down-right
    d.polygon([(74, 108), (94, 114), (118, 172), (84, 128)], fill=RED_DARK)
    d.polygon([(76, 110), (91, 116), (112, 164), (86, 126)], fill=RED)
    d.line([(84, 118), (104, 152)], fill=RED_BRIGHT, width=4)

    # 4. Deep cobalt blue outstretched wing to the right
    d.polygon([(74, 72), (106, 76), (126, 88), (102, 98), (114, 106), (78, 102)], fill=BLUE_DARK)
    d.polygon([(76, 76), (104, 79), (119, 88), (98, 95), (108, 102), (80, 99)], fill=BLUE)
    d.line([(84, 84), (110, 89)], fill=IVORY, width=4)
    d.line([(84, 94), (104, 98)], fill=BLUE_BRIGHT, width=4)

    # 5. Deep cobalt blue plump chest/body with vertical ivory feather stripes
    d.ellipse((42, 66, 88, 116), fill=BLUE_DARK)
    d.ellipse((46, 70, 84, 112), fill=BLUE)
    for sx in (54, 62, 70, 77):
        d.line([(sx, 76), (sx + 2, 104)], fill=IVORY, width=4)
    # Claws gripping bamboo
    d.line([(54, 112), (48, 122)], fill=BLUE_DARK, width=6)
    d.line([(64, 114), (62, 124)], fill=BLUE_DARK, width=6)

    # 6. Crimson red head, sweeping crest, sharp beak & ivory eye
    # Sweeping crest
    d.polygon([(56, 40), (50, 22), (66, 16), (82, 24), (72, 32), (66, 40)], fill=RED)
    # Head
    d.ellipse((44, 38, 82, 72), fill=RED_DARK)
    d.ellipse((46, 40, 80, 69), fill=RED)
    # Sharp pointed beak top-left
    d.polygon([(50, 44), (26, 36), (46, 56)], fill=RED)
    # Ivory cheek ring + crimson eye dot
    d.ellipse((52, 46, 70, 64), fill=IVORY)
    d.ellipse((57, 51, 65, 59), fill=RED)

    return hi.resize((W, H), Image.Resampling.NEAREST)


def draw_bai():
    """白板 (36x48): Authentic Chinese Mahjong cobalt double rounded frame + 45° beveled inner corners!"""
    im = new_tile()
    d = ImageDraw.Draw(im)

    # Outer bold rounded cobalt frame (x=5..30, y=5..42, width=2)
    d.rectangle((7, 5, 28, 6), fill=BLUE)
    d.rectangle((7, 41, 28, 42), fill=BLUE_DARK)
    d.rectangle((5, 7, 6, 40), fill=BLUE)
    d.rectangle((29, 7, 30, 40), fill=BLUE_DARK)
    # Outer rounded corners
    d.rectangle((6, 6, 7, 7), fill=BLUE)
    d.rectangle((28, 6, 29, 7), fill=BLUE)
    d.rectangle((6, 40, 7, 41), fill=BLUE_DARK)
    d.rectangle((28, 40, 29, 41), fill=BLUE_DARK)

    # Inner closely nested frame (x=9..26, y=9..38, 2px crisp transparent channel from outer!)
    d.rectangle((9, 9, 26, 9), fill=BLUE)
    d.rectangle((9, 38, 26, 38), fill=BLUE_DARK)
    d.rectangle((9, 9, 9, 38), fill=BLUE)
    d.rectangle((26, 9, 26, 38), fill=BLUE_DARK)

    # 4 classic 45-degree beveled inner corner chamfers (4 pixels each)
    for k in range(4):
        im.putpixel((13 - k, 10 + k), BLUE)       # TL
        im.putpixel((22 + k, 10 + k), BLUE)       # TR
        im.putpixel((10 + k, 34 + k), BLUE_DARK)  # BL
        im.putpixel((25 - k, 34 + k), BLUE_DARK)  # BR

    return im


def build_all():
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

    # 2. Tiao (6)
    tiles["mj_tiao_1"] = draw_tiao_1()

    im = new_tile()
    draw_bamboo_stick(im, 14, 7)
    draw_bamboo_stick(im, 14, 28)
    tiles["mj_tiao_2"] = im

    im = new_tile()
    for ox in (8, 21):
        for oy in (7, 28):
            draw_bamboo_stick(im, ox, oy)
    tiles["mj_tiao_4"] = im

    im = new_tile()
    draw_bamboo_stick(im, 5, 5)
    draw_bamboo_stick(im, 24, 5)
    draw_bamboo_stick(im, 14, 17)
    draw_bamboo_stick(im, 5, 30)
    draw_bamboo_stick(im, 24, 30)
    tiles["mj_tiao_5"] = im

    im = new_tile()
    draw_bamboo_stick(im, 14, 2)
    for ox in (4, 14, 24):
        draw_bamboo_stick(im, ox, 17)
        draw_bamboo_stick(im, ox, 32)
    tiles["mj_tiao_7"] = im

    im = new_tile()
    for oy in (2, 17, 32):
        for ox in (4, 14, 24):
            draw_bamboo_stick(im, ox, oy)
    tiles["mj_tiao_9"] = im

    # 3. Tong (6)
    tiles["mj_tong_1"] = draw_tong_1()

    im = new_tile()
    draw_pin(im, 3, 5, BLUE, BLUE_DARK)
    draw_pin(im, 13, 19, RED, RED_DARK)
    draw_pin(im, 23, 33, GREEN, GREEN_DARK)
    tiles["mj_tong_3"] = im

    im = new_tile()
    draw_pin(im, 6, 9, BLUE, BLUE_DARK)
    draw_pin(im, 21, 9, GREEN, GREEN_DARK)
    draw_pin(im, 6, 30, GREEN, GREEN_DARK)
    draw_pin(im, 21, 30, BLUE, BLUE_DARK)
    tiles["mj_tong_4"] = im

    im = new_tile()
    draw_pin(im, 4, 6, BLUE, BLUE_DARK)
    draw_pin(im, 23, 6, GREEN, GREEN_DARK)
    draw_pin(im, 13, 19, RED, RED_DARK)
    draw_pin(im, 4, 32, GREEN, GREEN_DARK)
    draw_pin(im, 23, 32, BLUE, BLUE_DARK)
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
        draw_pin(im, ox, 6, BLUE, BLUE_DARK)
        draw_pin(im, ox, 19, RED, RED_DARK)
        draw_pin(im, ox, 32, GREEN, GREEN_DARK)
    tiles["mj_tong_9"] = im

    # 4. Honors (7)
    tiles["mj_east"] = draw_honor("東", INK, INK)
    tiles["mj_south"] = draw_honor("南", INK, INK)
    tiles["mj_west"] = draw_honor("西", INK, INK)
    tiles["mj_north"] = draw_honor("北", INK, INK)
    tiles["mj_zhong"] = draw_honor("中", RED, RED_DARK)
    tiles["mj_fa"] = draw_honor("發", GREEN, GREEN_DARK)
    tiles["mj_bai"] = draw_bai()

    # Save individual transparent PNGs
    for k, img in tiles.items():
        img.save(os.path.join(OUT_DIR, f"{k}.png"))

    # Generate 4x preview sheet composited directly onto Stage 1's actual frame_*.png!
    frame_common = Image.open("/Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/public/assets/cards/frame_common.png").convert("RGBA")
    frame_rare = Image.open("/Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/public/assets/cards/frame_rare.png").convert("RGBA")
    frame_epic = Image.open("/Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/public/assets/cards/frame_epic.png").convert("RGBA")

    order = [
        "mj_wan_1", "mj_wan_2", "mj_wan_4", "mj_wan_5", "mj_wan_6", "mj_wan_9",
        "mj_tiao_1", "mj_tiao_2", "mj_tiao_4", "mj_tiao_5", "mj_tiao_7", "mj_tiao_9",
        "mj_tong_1", "mj_tong_3", "mj_tong_4", "mj_tong_5", "mj_tong_7", "mj_tong_9",
        "mj_east", "mj_south", "mj_west", "mj_north", "mj_zhong", "mj_fa", "mj_bai",
    ]
    cols = 7
    rows_n = math.ceil(len(order) / cols)
    pad = 6
    cw, ch_f = 48, 64
    sheet = Image.new("RGBA", (cols * (cw + pad) + pad, rows_n * (ch_f + pad) + pad), (21, 71, 58, 255))
    for idx, k in enumerate(order):
        r, c = divmod(idx, cols)
        if k in ("mj_east", "mj_south", "mj_west", "mj_north", "mj_zhong", "mj_fa", "mj_bai"):
            fr = frame_epic.copy()
        elif k in ("mj_wan_1", "mj_wan_9", "mj_tiao_1", "mj_tiao_9", "mj_tong_1", "mj_tong_9"):
            fr = frame_rare.copy()
        else:
            fr = frame_common.copy()
        fr.alpha_composite(tiles[k], (6, 8))
        sheet.alpha_composite(fr, (pad + c * (cw + pad), pad + r * (ch_f + pad)))

    sheet.resize((sheet.width * 4, sheet.height * 4), Image.Resampling.NEAREST).save(PREVIEW_PATH)
    print(f"Generated {len(tiles)} Mahjong PNGs in {OUT_DIR} and preview at {PREVIEW_PATH}")


if __name__ == "__main__":
    build_all()
