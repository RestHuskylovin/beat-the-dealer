#!/usr/bin/env python3
"""
Generate all 25 traditional Chinese Mahjong tile artwork PNGs (36x48 RGBA, transparent background)
in a cohesive 3-color Antique Ivory Glaze palette (Ink Black + Cinnabar Red + Pine Green),
strictly locked to Master Casino-32 & 1:1 aligned with Stage 1's 48x64 pixel rarity frames!
"""
import math
import os
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = "/Users/dudu/.gemini/antigravity/scratch/beat-the-dealer/public/assets/mahjong"
PREVIEW_PATH = "/Users/dudu/.gemini/antigravity/brain/43616d72-3593-4476-a23c-f2d167508660/scratch/mahjong_preview_4x.png"
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(os.path.dirname(PREVIEW_PATH), exist_ok=True)

W, H = 36, 48

# Strictly 3 Antique Glaze Colors from Master Casino-32 (+ Ivory/White highlights)
CLEAR = (0, 0, 0, 0)
INK = (24, 20, 37, 255)           # #181425 Antique Ink Black
SLATE = (38, 43, 68, 255)         # #262b44 Subtle ink highlight
RED = (207, 38, 56, 255)          # #cf2638 Cinnabar Red
RED_DARK = (139, 29, 48, 255)     # #8b1d30 Deep crimson shade
RED_BRIGHT = (240, 79, 88, 255)   # #f04f58 Red highlight
GREEN = (25, 135, 76, 255)        # #19874c Pine Jade Green
GREEN_DARK = (15, 79, 60, 255)    # #0f4f3c Deep pine shade
GREEN_BRIGHT = (56, 183, 100, 255)# #38b764 Jade highlight
GREEN_PALE = (167, 240, 112, 255) # #a7f070 Bamboo joint
IVORY = (251, 245, 230, 255)      # #fbf5e6 Warm ivory core
WHITE = (255, 255, 255, 255)      # #ffffff Specular center

# Bold square-stroke Heiti TC Medium for weighty carved stamp-style pixel CJK!
FONT_PATH = "/System/Library/Fonts/STHeiti Medium.ttc"
FONT_INDEX = 0  # Heiti TC Medium


def new_tile():
    return Image.new("RGBA", (W, H), CLEAR)


def render_pixel_char(ch: str, font_size: int, color, dark_color, box_w: int, box_h: int, threshold: int = 96):
    """Render bold Heiti TC CJK glyph hard-thresholded to crisp, weighty square pixels."""
    font = ImageFont.truetype(FONT_PATH, font_size, index=FONT_INDEX)
    tmp = Image.new("L", (box_w * 2, box_h * 2), 0)
    d = ImageDraw.Draw(tmp)
    d.text((box_w // 2, box_h // 2), ch, fill=255, font=font)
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
                    below_empty = (y + 1 >= ch_h) or (px_m[x, y + 1] == 0)
                    px_o[tx, ty] = dark_color if (below_empty and dark_color != color) else color
    return out


def draw_wan(num_char: str):
    im = new_tile()
    num_img = render_pixel_char(num_char, 19, INK, INK, W, 19, threshold=92)
    wan_img = render_pixel_char("萬", 23, RED, RED_DARK, W, 25, threshold=98)
    im.alpha_composite(num_img, (0, 2))
    im.alpha_composite(wan_img, (0, 21))
    return im


def draw_honor(ch: str, color, dark_color):
    im = new_tile()
    glyph = render_pixel_char(ch, 30, color, dark_color, W, H, threshold=94)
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
    """
    Original 9x9 solid-weight pixel compass-coin Pin (筒子):
    Chunky filled medallion with crisp 4-point ivory star inlay — weighty, distinct, 100% original!
    """
    rows = [
        "..MMMMM..",
        ".MMMMMMM.",
        "MMIMMMIMM",
        "MMMIIMMMM",
        "MMMICIMMM",
        "MMMIIMMMM",
        "DDIDDDIDD",
        ".DDDDDDD.",
        "..DDDDD..",
    ]
    # Perfectly symmetric 9x9 compass-blossom coin:
    rows = [
        "..MMMMM..",
        ".MMIMIMM.",
        "MMIMMMIMM",
        "MIMMMMIM.",
        "MMMCIIMMM",
        "MIMMMMIM.",
        "DDIDDDIDD",
        ".DDIDIDD.",
        "..DDDDD..",
    ]
    # Cleanest, boldest symmetric 9x9 solid antique coin medallion:
    rows = [
        "..MMMMM..",
        ".MMMMMMM.",
        "MMIIMMIIM",
        "MMIMMMIMM",
        "MMIMCMIMM",
        "MMIMMMIMM",
        "DDIIDDIID",
        ".DDDDDDD.",
        "..DDDDD..",
    ]
    # Make rows 2 & 6 strictly symmetric (9 chars each):
    rows = [
        "..MMMMM..",
        ".MMIMIMM.",
        "MMIMMMIMM",
        "MIMIMIMIM",
        "MMIMCMIMM",
        "MIMIMIMIM",
        "DDIDDDIDD",
        ".DDIDIDD.",
        "..DDDDD..",
    ]
    # Wait — even cleaner, bolder, super readable 9x9 solid ring + 4-petal cross core:
    rows = [
        "..MMMMM..",
        ".MMMMMMM.",
        "MMIMIMIMM",
        "MMIMMMIMM",
        "MMIMCMIMM",
        "MMIMMMIMM",
        "DDIDIDIDD",
        ".DDDDDDD.",
        "..DDDDD..",
    ]
    # Check symmetry of every row (len=9, mirror symmetric!):
    # Row 0: ..MMMMM..  (pal)
    # Row 1: .MMMMMMM.  (pal)
    # Row 2: MMIMMMIMM  (pal)
    # Row 3: MMMMMMMMM -> let's carve crisp ivory cross at (4,2), (4,6), (2,4), (6,4) + center (4,4)!
    rows = [
        "..MMMMM..",
        ".MMMMMMM.",
        "MMMMIMMMM",
        "MMIIMMIIM",
        "MMIMCMIMM",
        "MMIIMMIIM",
        "DDDDIDDDD",
        ".DDDDDDD.",
        "..DDDDD..",
    ]
    # Row 3/5: M M I I M M I I M -> wait: index 0..8: 0=M,1=M,2=I,3=M,4=M,5=M,6=I,7=M,8=M
    rows = [
        "..MMMMM..",
        ".MMMMMMM.",
        "MMMIMIMMM",
        "MMIMMMIMM",
        "MMIMCMIMM",
        "MMIMMMIMM",
        "DDDIDIDDD",
        ".DDDDDDD.",
        "..DDDDD..",
    ]
    # Let's make the iconic solid concentric coin with crisp 4-point ivory sparkle:
    # Center (4,4) = core_dot (IVORY or RED), ring around it = solid main, ivory cross notches at N/S/E/W!
    rows = [
        "..MMMMM..",
        ".MMIMIMM.",
        "MMIMMMIMM",
        "MIMMMMIM.",
        "MMIMCMIMM",
        "MIMMMMIM.",
        "DDIDDDIDD",
        ".DDIDIDD.",
        "..DDDDD..",
    ]
    # Fix row 3 & 5 to exact 9 chars: "MIMMMMMIM"
    rows = [
        "..MMMMM..",
        ".MMMMMMM.",
        "MMIIMMIIM",  # not pal -> use "MMIMMMIMM"
    ]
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

    # 16 scalloped pine-green outer petals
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

    # Bold antique ink-black middle ring
    r_b = 35
    d.ellipse((cx - r_b, cy - r_b, cx + r_b, cy + r_b), fill=INK)
    r_w = 26
    d.ellipse((cx - r_w, cy - r_w, cx + r_w, cy + r_w), fill=IVORY)

    # Clean solid cinnabar-red center medallion (NO 品字!)
    r_r = 21
    d.ellipse((cx - r_r, cy - r_r, cx + r_r, cy + r_r), fill=RED)
    r_c = 7
    d.ellipse((cx - r_c, cy - r_c, cx + r_c, cy + r_c), fill=IVORY)

    return hi.resize((W, H), Image.Resampling.NEAREST)


def draw_tiao_1():
    """一条 / 幺鸡 (36x48): 3-Color Antique Edition — Pine-Green bamboo + Ink-Black/Green sparrow + Cinnabar-Red crest & tail!"""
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
    d.polygon([(46, 134), (24, 126), (14, 102), (28, 118), (48, 124)], fill=GREEN)
    d.polygon([(58, 130), (76, 138), (90, 132), (76, 146), (54, 142)], fill=GREEN)

    # 3. Cinnabar red long pointed tail extending down-right
    d.polygon([(74, 108), (94, 114), (118, 172), (84, 128)], fill=RED_DARK)
    d.polygon([(76, 110), (91, 116), (112, 164), (86, 126)], fill=RED)
    d.line([(84, 118), (104, 152)], fill=RED_BRIGHT, width=4)

    # 4. Deep pine-green & ink outstretched wing to the right
    d.polygon([(74, 72), (106, 76), (126, 88), (102, 98), (114, 106), (78, 102)], fill=INK)
    d.polygon([(76, 76), (104, 79), (119, 88), (98, 95), (108, 102), (80, 99)], fill=GREEN_DARK)
    d.line([(84, 84), (110, 89)], fill=IVORY, width=4)
    d.line([(84, 94), (104, 98)], fill=GREEN_BRIGHT, width=4)

    # 5. Ink-black plump chest/body with vertical ivory feather stripes
    d.ellipse((42, 66, 88, 116), fill=INK)
    d.ellipse((46, 70, 84, 112), fill=SLATE)
    for sx in (54, 62, 70, 77):
        d.line([(sx, 76), (sx + 2, 104)], fill=IVORY, width=4)
    d.line([(54, 112), (48, 122)], fill=INK, width=6)
    d.line([(64, 114), (62, 124)], fill=INK, width=6)

    # 6. Cinnabar red head, sweeping crest, sharp beak & ivory eye
    d.polygon([(56, 40), (50, 22), (66, 16), (82, 24), (72, 32), (66, 40)], fill=RED)
    d.ellipse((44, 38, 82, 72), fill=RED_DARK)
    d.ellipse((46, 40, 80, 69), fill=RED)
    d.polygon([(50, 44), (26, 36), (46, 56)], fill=RED)
    d.ellipse((52, 46, 70, 64), fill=IVORY)
    d.ellipse((57, 51, 65, 59), fill=RED)

    return hi.resize((W, H), Image.Resampling.NEAREST)


def draw_bai():
    """白板 (36x48): 3-Color Antique Edition — Crisp Ink-Black double rounded frame + 45° beveled inner corners!"""
    im = new_tile()
    d = ImageDraw.Draw(im)

    # Outer bold rounded ink frame (x=5..30, y=5..42, width=2)
    d.rectangle((7, 5, 28, 6), fill=INK)
    d.rectangle((7, 41, 28, 42), fill=INK)
    d.rectangle((5, 7, 6, 40), fill=INK)
    d.rectangle((29, 7, 30, 40), fill=INK)
    d.rectangle((6, 6, 7, 7), fill=INK)
    d.rectangle((28, 6, 29, 7), fill=INK)
    d.rectangle((6, 40, 7, 41), fill=INK)
    d.rectangle((28, 40, 29, 41), fill=INK)

    # Inner closely nested frame (x=9..26, y=9..38)
    d.rectangle((9, 9, 26, 9), fill=INK)
    d.rectangle((9, 38, 26, 38), fill=INK)
    d.rectangle((9, 9, 9, 38), fill=INK)
    d.rectangle((26, 9, 26, 38), fill=INK)

    # 4 classic 45-degree beveled inner corner chamfers
    for k in range(4):
        im.putpixel((13 - k, 10 + k), INK)
        im.putpixel((22 + k, 10 + k), INK)
        im.putpixel((10 + k, 34 + k), INK)
        im.putpixel((25 - k, 34 + k), INK)

    return im


def build_all():
    tiles = {}

    # 1. Wan (6) — Bold Ink numeral + Cinnabar Red 萬
    for k, ch in [
        ("mj_wan_1", "一"),
        ("mj_wan_2", "二"),
        ("mj_wan_4", "四"),
        ("mj_wan_5", "五"),
        ("mj_wan_6", "六"),
        ("mj_wan_9", "九"),
    ]:
        tiles[k] = draw_wan(ch)

    # 2. Tiao (6) — Traditional Fixed Red-Accent Bamboo Rules!
    tiles["mj_tiao_1"] = draw_tiao_1()

    # 2条: All green
    im = new_tile()
    draw_bamboo_stick(im, 14, 7, is_red=False)
    draw_bamboo_stick(im, 14, 28, is_red=False)
    tiles["mj_tiao_2"] = im

    # 4条: All green
    im = new_tile()
    for ox in (8, 21):
        for oy in (7, 28):
            draw_bamboo_stick(im, ox, oy, is_red=False)
    tiles["mj_tiao_4"] = im

    # 5条: 4 green corners + 1 traditional RED center stick!
    im = new_tile()
    draw_bamboo_stick(im, 5, 5, is_red=False)
    draw_bamboo_stick(im, 24, 5, is_red=False)
    draw_bamboo_stick(im, 14, 17, is_red=True)
    draw_bamboo_stick(im, 5, 30, is_red=False)
    draw_bamboo_stick(im, 24, 30, is_red=False)
    tiles["mj_tiao_5"] = im

    # 7条: 1 traditional RED top stick + 6 green bottom sticks!
    im = new_tile()
    draw_bamboo_stick(im, 14, 2, is_red=True)
    for ox in (4, 14, 24):
        draw_bamboo_stick(im, ox, 17, is_red=False)
        draw_bamboo_stick(im, ox, 32, is_red=False)
    tiles["mj_tiao_7"] = im

    # 9条: Left 3 green + Middle 3 traditional RED + Right 3 green!
    im = new_tile()
    for oy in (2, 17, 32):
        draw_bamboo_stick(im, 4, oy, is_red=False)
        draw_bamboo_stick(im, 14, oy, is_red=True)
        draw_bamboo_stick(im, 24, oy, is_red=False)
    tiles["mj_tiao_9"] = im

    # 3. Tong (6) — Original Solid Antique Coin Pins in strictly 3 colors!
    tiles["mj_tong_1"] = draw_tong_1()

    # 3筒: Diagonal Ink, Red, Ink
    im = new_tile()
    draw_pin(im, 3, 5, INK, INK)
    draw_pin(im, 13, 19, RED, RED_DARK)
    draw_pin(im, 23, 33, INK, INK)
    tiles["mj_tong_3"] = im

    # 4筒: 2x2 Ink
    im = new_tile()
    draw_pin(im, 6, 9, INK, INK)
    draw_pin(im, 21, 9, INK, INK)
    draw_pin(im, 6, 30, INK, INK)
    draw_pin(im, 21, 30, INK, INK)
    tiles["mj_tong_4"] = im

    # 5筒: 4 Ink corners + 1 Red center
    im = new_tile()
    draw_pin(im, 4, 6, INK, INK)
    draw_pin(im, 23, 6, INK, INK)
    draw_pin(im, 13, 19, RED, RED_DARK)
    draw_pin(im, 4, 32, INK, INK)
    draw_pin(im, 23, 32, INK, INK)
    tiles["mj_tong_5"] = im

    # 7筒: Top 3 diagonal Pine-Green + bottom 4 Cinnabar-Red
    im = new_tile()
    draw_pin(im, 3, 4, GREEN, GREEN_DARK)
    draw_pin(im, 13, 8, GREEN, GREEN_DARK)
    draw_pin(im, 23, 12, GREEN, GREEN_DARK)
    draw_pin(im, 7, 24, RED, RED_DARK)
    draw_pin(im, 20, 24, RED, RED_DARK)
    draw_pin(im, 7, 36, RED, RED_DARK)
    draw_pin(im, 20, 36, RED, RED_DARK)
    tiles["mj_tong_7"] = im

    # 9筒: Top 3 Ink, Middle 3 Red, Bottom 3 Ink
    im = new_tile()
    for ox in (3, 13, 23):
        draw_pin(im, ox, 6, INK, INK)
        draw_pin(im, ox, 19, RED, RED_DARK)
        draw_pin(im, ox, 32, INK, INK)
    tiles["mj_tong_9"] = im

    # 4. Honors (7) — Bold Stamp Heiti in Ink / Red / Green
    tiles["mj_east"] = draw_honor("東", INK, INK)
    tiles["mj_south"] = draw_honor("南", INK, INK)
    tiles["mj_west"] = draw_honor("西", INK, INK)
    tiles["mj_north"] = draw_honor("北", INK, INK)
    tiles["mj_zhong"] = draw_honor("中", RED, RED_DARK)
    tiles["mj_fa"] = draw_honor("發", GREEN, GREEN_DARK)
    tiles["mj_bai"] = draw_bai()

    for k, img in tiles.items():
        img.save(os.path.join(OUT_DIR, f"{k}.png"))

    # Generate 4x preview sheet composited onto Stage 1's actual frame_*.png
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
    print(f"Generated {len(tiles)} 3-color antique Mahjong PNGs and preview at {PREVIEW_PATH}")


if __name__ == "__main__":
    build_all()
