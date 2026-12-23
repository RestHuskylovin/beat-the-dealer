#!/usr/bin/env python3
"""
Generate:
1. 4 custom 48x64 3D Jade-Topped Pixel Mahjong Tile Frames (mj_frame_common/uncommon/rare/epic.png):
   - Pure antique ivory tile body (NO weird colored perimeter ring!)
   - Top emerald jade backing separated by a crisp dark shadow contour line + bevel highlight
   - Tasteful bottom-right corner triangle badge indicating rarity (Green / Blue / Purple)
2. All 25 traditional Chinese Mahjong tile artwork PNGs (36x48 RGBA, transparent background)
   with uniform 2-tone carved relief (matching the lush 中 & 發 look across ALL characters!).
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

# Master Casino-32 Palette
CLEAR = (0, 0, 0, 0)
INK = (24, 20, 37, 255)            # #181425 Deep Ink Outline & Shadow
CHARCOAL = (46, 52, 76, 255)       # #2e344c Rich carved charcoal body (gives 東南西北 & 一~九 the same 2-tone depth as 中/發!)
SLATE = (38, 43, 68, 255)          # #262b44
SLATE_LIGHT = (96, 108, 136, 255)  # #606c88 Roof tile highlight
WOOD_DARK = (92, 40, 22, 255)      # #5c2816 Dark palace timber
WOOD_MID = (138, 64, 34, 255)      # #8a4022 Warm timber lintel
SILVER = (168, 182, 204, 255)      # #a8b6cc Cool silver highlight
BLUE_DARK = (22, 45, 115, 255)     # #162d73 Deep cobalt
BLUE = (31, 81, 181, 255)          # #1f51b5 Sapphire blue
CYAN = (66, 198, 245, 255)         # #42c6f5 Electric cyan
CYAN_PALE = (184, 242, 255, 255)   # #b8f2ff Ice glint
PINK_DARK = (166, 42, 92, 255)     # #a62a5c Deep blossom contour
PINK = (242, 118, 158, 255)        # #f2769e Sakura blossom pink
PINK_HI = (255, 186, 208, 255)     # #ffbad0 Soft petal highlight
RED = (207, 38, 56, 255)           # #cf2638 Cinnabar Red
RED_DARK = (139, 29, 48, 255)      # #8b1d30 Deep crimson shade
RED_BRIGHT = (240, 79, 88, 255)    # #f04f58 Red highlight
GREEN = (25, 135, 76, 255)         # #19874c Pine Jade Green
GREEN_DARK = (15, 79, 60, 255)     # #0f4f3c Deep pine shade
GREEN_BRIGHT = (56, 183, 100, 255) # #38b764 Jade highlight
GREEN_PALE = (167, 240, 112, 255)  # #a7f070 Bamboo joint
IVORY_BRIGHT = (251, 246, 236, 255) # #fbf6ec Specular shoulder highlight & pin interior
IVORY = (239, 232, 218, 255)        # #efe8da Slightly shaded tactile bone-ivory front face
IVORY_MID = (226, 219, 205, 255)    # #e2dbcd Soft recessed bottom bevel surround
IVORY_SHADE = (200, 192, 176, 255)  # #c8c0b0 Natural soft 3D bone-ivory shadow block
IVORY_BEVEL = (176, 168, 152, 255)  # #b0a898 Subtle outer stone bevel
WHITE = (255, 255, 255, 255)        # #ffffff Pure white glint

# Brushed Metallic Gold Tile Face tones (45° alternating champagne-gold sheen + warm amber-gold + deep antique gold!)
GOLD_SPECULAR = (255, 248, 206, 255) # #fff8ce Crisp metallic white-gold specular glint
GOLD_BRIGHT = (246, 218, 122, 255)   # #f6da7a Champagne-gold metallic sheen band
GOLD_FACE = (222, 168, 52, 255)      # #dea834 Rich warm metallic gold body
GOLD_DEEP = (196, 140, 36, 255)      # #c48c24 Deeper antique-gold alternating band
GOLD_MID = (214, 162, 54, 255)       # #d6a236 Soft recessed bottom gold surround
GOLD_SHADE = (196, 144, 42, 255)     # #c4902a Ultra-gentle 3D metallic gold shadow block
GOLD_BEVEL = (182, 132, 36, 255)     # #b68424 Subtle outer gold bevel

# Bold, plump, gently rounded Hiragino Sans GB W6!
FONT_PATH = "/System/Library/Fonts/Hiragino Sans GB.ttc"
FONT_INDEX = 2  # Hiragino Sans GB W6


def generate_3d_mahjong_frame(rarity: str) -> Image.Image:
    """
    Create a 48x64 authentic 3D flat-on-table pixel Mahjong tile frame:
    - Built as an EXACT vertical mirror of the approved v0.22.8 top jade bevel,
      with the green backing & seam gently curving UP at both left/right edges!
    - Sleek top-right inlaid rarity corner badge (NO black divider line!)
    """
    if rarity in ("mythic", "obsidian_reserve"):
        im = Image.new("RGBA", (FW, FH), CLEAR)
        px = im.load()
        is_pearl = rarity == "mythic"
        c_spec = (255, 255, 255, 255) if is_pearl else (184, 242, 255, 255)
        c_edge = (246, 232, 255, 255) if is_pearl else (198, 134, 248, 255)
        c_mid = (168, 132, 214, 255) if is_pearl else (50, 36, 78, 255)
        c_shade = (146, 108, 194, 255) if is_pearl else (38, 26, 62, 255)
        c_bevel = (128, 92, 176, 255) if is_pearl else (30, 20, 50, 255)

        def in_rr(x, y, x0, y0, x1, y1, r):
            if x < x0 or x > x1 or y < y0 or y > y1:
                return False
            dx = max(x0 + r - x, 0, x - (x1 - r))
            dy = max(y0 + r - y, 0, y - (y1 - r))
            return (dx * dx + dy * dy) <= (r * r + 0.5)

        for y in range(FH):
            for x in range(FW):
                if not in_rr(x, y, 0, 0, FW - 1, FH - 1, 4):
                    continue
                if not in_rr(x, y, 1, 1, FW - 2, FH - 2, 3):
                    px[x, y] = INK
                    continue
                dist_edge = min(x, FW - 1 - x)
                green_depth = 6 if dist_edge <= 2 else (5 if dist_edge <= 4 else 4)
                if y <= green_depth:
                    if y == 1:
                        px[x, y] = GREEN_DARK
                    elif y <= green_depth - 1:
                        px[x, y] = GREEN
                    else:
                        px[x, y] = GREEN_BRIGHT if (5 <= x <= FW - 6) else GREEN
                    continue
                if green_depth + 1 <= y <= green_depth + 8 and 3 <= x <= FW - 4:
                    px[x, y] = c_shade if (green_depth + 2 <= y <= green_depth + 6 and 6 <= x <= FW - 7) else c_mid
                    continue
                if x == 1:
                    px[x, y] = c_edge if y >= 13 else c_mid
                    continue
                if x == FW - 2:
                    px[x, y] = c_bevel
                    continue
                if y == FH - 2:
                    px[x, y] = c_edge
                    continue
                if y == green_depth + 9 or x == 2:
                    px[x, y] = c_spec
                elif x == FW - 3:
                    px[x, y] = c_mid
                else:
                    diag = x + (FH - 1 - y)
                    if is_pearl:
                        if 18 <= diag <= 20:
                            px[x, y] = (255, 252, 240, 255)
                        elif 14 <= diag <= 26:
                            px[x, y] = (246, 152, 206, 255)
                        elif 27 <= diag <= 41:
                            px[x, y] = (178, 128, 236, 255)
                        elif 42 <= diag <= 54:
                            px[x, y] = (108, 210, 248, 255)
                        elif 55 <= diag <= 57:
                            px[x, y] = (255, 255, 255, 255)
                        elif 58 <= diag <= 68:
                            px[x, y] = (252, 224, 146, 255)
                        elif 69 <= diag <= 82:
                            px[x, y] = (236, 138, 198, 255)
                        else:
                            px[x, y] = (164, 122, 228, 255)
                    else:
                        if 20 <= diag <= 22:
                            px[x, y] = (184, 242, 255, 255)
                        elif 17 <= diag <= 26:
                            px[x, y] = (54, 118, 198, 255)
                        elif 38 <= diag <= 48:
                            px[x, y] = (36, 22, 58, 255)
                        elif 55 <= diag <= 57:
                            px[x, y] = (255, 196, 232, 255)
                        elif 52 <= diag <= 62:
                            px[x, y] = (168, 56, 142, 255)
                        elif 75 <= diag <= 84:
                            px[x, y] = (46, 86, 148, 255)
                        else:
                            px[x, y] = (46, 32, 74, 255)
        return im.transpose(Image.Transpose.FLIP_TOP_BOTTOM)

    corner_map = {
        "common":    None,
        "uncommon":  ((56, 183, 100, 255),  (25, 135, 76, 255)),
        "rare":      ((66, 198, 245, 255),  (31, 81, 181, 255)),
        "epic":      ((198, 110, 240, 255), (138, 60, 196, 255)),
        "legendary": None,
    }
    corner_colors = corner_map[rarity]
    is_gold = rarity == "legendary"
    c_bright = GOLD_BRIGHT if is_gold else IVORY_BRIGHT
    c_face = GOLD_FACE if is_gold else IVORY
    c_mid = GOLD_MID if is_gold else IVORY_MID
    c_shade = GOLD_SHADE if is_gold else IVORY_SHADE
    c_bevel = GOLD_BEVEL if is_gold else IVORY_BEVEL

    im = Image.new("RGBA", (FW, FH), CLEAR)
    px = im.load()

    def in_rounded_rect(x, y, x0, y0, x1, y1, r):
        if x < x0 or x > x1 or y < y0 or y > y1:
            return False
        dx = max(x0 + r - x, 0, x - (x1 - r))
        dy = max(y0 + r - y, 0, y - (y1 - r))
        return (dx * dx + dy * dy) <= (r * r + 0.5)

    # First build the exact v0.22.8 top-jade anatomy (with curved shoulder seam),
    # then flip vertically so the bottom is a 100% exact mirror!
    for y in range(FH):
        for x in range(FW):
            if not in_rounded_rect(x, y, 0, 0, FW - 1, FH - 1, 4):
                continue

            # 1px dark ink outer silhouette
            if not in_rounded_rect(x, y, 1, 1, FW - 2, FH - 2, 3):
                px[x, y] = INK
                continue

            # Curved emerald jade cap (4px bold + curved down at left/right edges so seam is NEVER a flat straight line!)
            dist_edge = min(x, FW - 1 - x)
            if dist_edge <= 2:
                green_depth = 6
            elif dist_edge <= 4:
                green_depth = 5
            else:
                green_depth = 4

            if y <= green_depth:
                if y == 1:
                    px[x, y] = GREEN_DARK
                elif y <= green_depth - 1:
                    px[x, y] = GREEN
                else:
                    px[x, y] = GREEN_BRIGHT if (5 <= x <= FW - 6) else GREEN
                continue

            # Thicker recessed 3D bevel strip right beside the curved green seam (8px tall) + bolder 5px dark shadow block!
            if green_depth + 1 <= y <= green_depth + 8 and 3 <= x <= FW - 4:
                if green_depth + 2 <= y <= green_depth + 6 and 6 <= x <= FW - 7:
                    px[x, y] = c_shade
                else:
                    px[x, y] = c_mid
                continue

            # Outer subtle bevels
            if x == 1:
                px[x, y] = c_bright if y >= 13 else c_mid
                continue
            if x == FW - 2:
                px[x, y] = c_bevel
                continue
            if y == FH - 2:
                px[x, y] = c_bright
                continue

            # Inner tactile front face
            if y == green_depth + 9:
                px[x, y] = GOLD_SPECULAR if is_gold else c_bright
            elif x == 2:
                px[x, y] = GOLD_SPECULAR if is_gold else c_bright
            elif x == FW - 3:
                px[x, y] = c_mid
            elif is_gold:
                # 45° diagonal alternating metallic gold sheen bands (authentic polished gold bar feel!)
                diag = x + (FH - 1 - y)
                if 20 <= diag <= 22:
                    px[x, y] = GOLD_SPECULAR
                elif 17 <= diag <= 26:
                    px[x, y] = GOLD_BRIGHT
                elif 36 <= diag <= 46:
                    px[x, y] = GOLD_DEEP
                elif 56 <= diag <= 58:
                    px[x, y] = GOLD_SPECULAR
                elif 53 <= diag <= 62:
                    px[x, y] = GOLD_BRIGHT
                elif 74 <= diag <= 84:
                    px[x, y] = GOLD_DEEP
                else:
                    px[x, y] = GOLD_FACE
            else:
                px[x, y] = c_face

    # Flip vertically -> bottom now has the exact curved emerald jade backing & recessed shadow bevel!
    im = im.transpose(Image.Transpose.FLIP_TOP_BOTTOM)
    px = im.load()

    # Stamp sleek top-right inlaid rarity corner badge (NO black dividing line!)
    if corner_colors is not None:
        c_hi, c_lo = corner_colors
        for y in range(1, 12):
            for x in range(36, FW - 1):
                if not in_rounded_rect(x, y, 1, 1, FW - 2, FH - 2, 3):
                    continue
                d_val = (x - 36) - (y - 1)
                if d_val == 2:
                    px[x, y] = c_hi
                elif d_val > 2:
                    px[x, y] = c_hi if d_val <= 5 else c_lo

    return im


def new_tile():
    return Image.new("RGBA", (W, H), CLEAR)


def render_carved_char(
    ch: str,
    font_size: int,
    color,
    dark_color,
    box_w: int,
    box_h: int,
    threshold: int = 80,
    widen: float = 1.08,
):
    """
    Render plump Hiragino Sans GB W6 with the EXACT 2-tone carved relief (body + 1px bottom/right dark edge)
    that made 中 and 發 look so lush and sculpted!
    """
    font = ImageFont.truetype(FONT_PATH, font_size, index=FONT_INDEX)
    tmp = Image.new("L", (box_w * 3, box_h * 3), 0)
    d = ImageDraw.Draw(tmp)
    d.text((box_w, box_h), ch, fill=255, font=font)

    if widen != 1.0:
        nw = int(round(tmp.width * widen))
        tmp = tmp.resize((nw, tmp.height), Image.Resampling.BILINEAR)

    mask = tmp.point(lambda v: 255 if v >= threshold else 0)
    bbox = mask.getbbox()
    out = Image.new("RGBA", (box_w, box_h), CLEAR)
    if not bbox:
        return out
    cropped = mask.crop(bbox)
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
                    right_empty = (x + 1 >= cw) or (px_m[x + 1, y] == 0)
                    px_o[tx, ty] = dark_color if (below_empty or right_empty) else color
    return out


def draw_wan(num_char: str):
    im = new_tile()
    num_thresh = 50 if num_char == "五" else 74
    num_img = render_carved_char(num_char, 20, CHARCOAL, INK, W, 19, threshold=num_thresh, widen=1.10)
    if num_char == "五":
        # Explicitly thicken the middle horizontal bar of 五 by 1px downward so it matches the top/bottom bars!
        px_n = num_img.load()
        for y in range(7, 11):
            row_filled = [x for x in range(W) if px_n[x, y][3] > 0]
            if len(row_filled) >= 10:
                for x in row_filled:
                    if y + 1 < 19 and px_n[x, y + 1][3] == 0:
                        px_n[x, y + 1] = INK
                    if px_n[x, y] == INK:
                        px_n[x, y] = CHARCOAL
                break
    wan_img = render_carved_char("萬", 24, RED, RED_DARK, W, 24, threshold=86, widen=1.08)
    im.alpha_composite(num_img, (0, 2))
    im.alpha_composite(wan_img, (0, 22))
    return im


def draw_honor(ch: str, color, dark_color):
    im = new_tile()
    thresh = 84 if ch == "發" else 76
    glyph = render_carved_char(ch, 30, color, dark_color, W, H, threshold=thresh, widen=1.08)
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


def draw_pin(im: Image.Image, ox: int, oy: int, main, dark, inner_ring=IVORY):
    """Larger, bold, super-clean 11x11 double-ring Mahjong Pin (筒子): 2px outer ring + clean 1px inner ring + plump inner circle!"""
    rows = [
        "...MMMMM...",
        ".MMMMMMMMM.",
        ".MMIIIIIMM.",
        "MMIIMMMIIMM",
        "MMIMMMMMIMM",
        "MMIMMMMMIMM",
        "MMIMMMMMIMM",
        "DDIIMMMIIDD",
        ".DDIIIIIDD.",
        ".DDDDDDDDD.",
        "...DDDDD...",
    ]
    cmap = {"M": main, "D": dark, "I": inner_ring}
    px = im.load()
    for ry, row in enumerate(rows):
        for rx, ch in enumerate(row):
            if ch in cmap:
                tx, ty = ox + rx, oy + ry
                if 0 <= tx < W and 0 <= ty < H:
                    px[tx, ty] = cmap[ch]


def draw_tong_1():
    """一饼 (36x48): 3-Color Antique Edition — Pine-Green scalloped wreath + Charcoal/Ink ring + Cinnabar-Red core (NO 品字!)."""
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
    d.ellipse((cx - 32, cy - 32, cx + 32, cy + 32), fill=CHARCOAL)
    d.ellipse((cx - 26, cy - 26, cx + 26, cy + 26), fill=IVORY)
    d.ellipse((cx - 21, cy - 21, cx + 21, cy + 21), fill=RED_DARK)
    d.ellipse((cx - 19, cy - 21, cx + 19, cy + 17), fill=RED)
    d.ellipse((cx - 7, cy - 7, cx + 7, cy + 7), fill=IVORY)

    return hi.resize((W, H), Image.Resampling.NEAREST)


def draw_tiao_1():
    """一条 / 幺鸡 (36x48): 3-Color Antique Edition — Pine-Green bamboo + Charcoal/Ink sparrow + Cinnabar-Red crest & tail!"""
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
    d.ellipse((46, 70, 84, 112), fill=CHARCOAL)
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
    """白板 (36x48): Thicker, bolder 2-tone carved Charcoal + Ink double rounded frame + 45° beveled inner corners!"""
    im = new_tile()
    d = ImageDraw.Draw(im)

    # Outer bold 3px rounded frame (x=4..31, y=4..43)
    d.rectangle((6, 4, 29, 6), fill=CHARCOAL)
    d.rectangle((6, 41, 29, 43), fill=INK)
    d.rectangle((4, 6, 6, 41), fill=CHARCOAL)
    d.rectangle((29, 6, 31, 41), fill=INK)
    d.rectangle((5, 5, 7, 7), fill=CHARCOAL)
    d.rectangle((28, 5, 30, 7), fill=CHARCOAL)
    d.rectangle((5, 40, 7, 42), fill=INK)
    d.rectangle((28, 40, 30, 42), fill=INK)

    # Inner bold 2px nested frame (x=9..26, y=9..38, clean 2px ivory channel from outer)
    d.rectangle((9, 9, 26, 10), fill=CHARCOAL)
    d.rectangle((9, 37, 26, 38), fill=INK)
    d.rectangle((9, 9, 10, 38), fill=CHARCOAL)
    d.rectangle((25, 9, 26, 38), fill=INK)

    # Bold 2px-thick 45-degree beveled inner corner chamfers
    for k in range(4):
        for dx, dy in ((0, 0), (1, 0), (0, 1)):
            im.putpixel((13 - k + dx, 11 + k + dy), CHARCOAL)
            im.putpixel((22 + k - dx, 11 + k + dy), CHARCOAL)
            im.putpixel((11 + k + dx, 33 + k - dy), INK)
            im.putpixel((24 - k - dx, 33 + k - dy), INK)

    return im


def draw_tiao_8():
    """
    八条 (36x48): Authentic traditional M-top + W-bottom green bamboo 8-Sou
    (2 outer vertical columns of 2 sticks each + inner ^ and v diagonal bamboo sticks framing a crisp center diamond!).
    """
    im = new_tile()
    # 4 outer vertical sticks: left column (x=5) & right column (x=24), top (y=7..21) & bottom (y=26..40)
    draw_bamboo_stick(im, 5, 8, is_red=False)
    draw_bamboo_stick(im, 24, 8, is_red=False)
    draw_bamboo_stick(im, 5, 26, is_red=False)
    draw_bamboo_stick(im, 24, 26, is_red=False)

    # 4 inner diagonal bamboo sticks forming top '^' and bottom 'v' (leaving a crisp ivory diamond in the center!)
    d = ImageDraw.Draw(im)
    # Top-left diagonal: (11, 20) -> (17, 11)
    d.line([(11, 20), (17, 11)], fill=GREEN_DARK, width=5)
    d.line([(11, 20), (17, 11)], fill=GREEN, width=3)
    d.line([(12, 18), (16, 13)], fill=WHITE, width=1)
    # Top-right diagonal: (24, 20) -> (18, 11)
    d.line([(24, 20), (18, 11)], fill=GREEN_DARK, width=5)
    d.line([(24, 20), (18, 11)], fill=GREEN, width=3)
    d.line([(23, 18), (19, 13)], fill=WHITE, width=1)

    # Bottom-left diagonal: (11, 27) -> (17, 36)
    d.line([(11, 27), (17, 36)], fill=GREEN_DARK, width=5)
    d.line([(11, 27), (17, 36)], fill=GREEN, width=3)
    d.line([(12, 29), (16, 34)], fill=WHITE, width=1)
    # Bottom-right diagonal: (24, 27) -> (18, 36)
    d.line([(24, 27), (18, 36)], fill=GREEN_DARK, width=5)
    d.line([(24, 27), (18, 36)], fill=GREEN, width=3)
    d.line([(23, 29), (19, 34)], fill=WHITE, width=1)

    # Crisp 1px horizontal equator gap across the middle (y=23) so top M and bottom W read cleanly
    d.line([(5, 23), (30, 23)], fill=CLEAR, width=2)
    return im


def draw_pin_sm(im: Image.Image, ox: int, oy: int, main, dark):
    """Compact 9x9 clean double-ring Pin specifically for 8-Pin (2x4 grid on 36x48)."""
    rows = [
        "..MMMMM..",
        ".MMMMMMM.",
        "MMIIIIIMM",
        "MMIMMMIMM",
        "MMIMMMIMM",
        "MMIMMMIMM",
        "DDIIIIIDD",
        ".DDDDDDD.",
        "..DDDDD..",
    ]
    cmap = {"M": main, "D": dark, "I": IVORY}
    px = im.load()
    for ry, row in enumerate(rows):
        for rx, ch in enumerate(row):
            if ch in cmap:
                tx, ty = ox + rx, oy + ry
                if 0 <= tx < W and 0 <= ty < H:
                    px[tx, ty] = cmap[ch]


def draw_red_dora_wan():
    """赤五万 (36x48): Traditional all-crimson carved 五 + 萬 for Gold Red Dora tile."""
    im = new_tile()
    num_img = render_carved_char("五", 20, RED, RED_DARK, W, 19, threshold=50, widen=1.10)
    px_n = num_img.load()
    for y in range(7, 11):
        row_filled = [x for x in range(W) if px_n[x, y][3] > 0]
        if len(row_filled) >= 10:
            for x in row_filled:
                if y + 1 < 19 and px_n[x, y + 1][3] == 0:
                    px_n[x, y + 1] = RED_DARK
                if px_n[x, y] == RED_DARK:
                    px_n[x, y] = RED
            break
    wan_img = render_carved_char("萬", 24, RED, RED_DARK, W, 24, threshold=86, widen=1.08)
    im.alpha_composite(num_img, (0, 2))
    im.alpha_composite(wan_img, (0, 22))
    return im


def draw_red_dora_tong():
    """赤五筒 (36x48): All 5 double-ring pins in rich crimson red with warm pale-gold inner ring."""
    im = new_tile()
    for ox, oy in [(2, 4), (23, 4), (13, 18), (2, 32), (23, 32)]:
        draw_pin(im, ox, oy, RED, RED_DARK, inner_ring=GOLD_BRIGHT)
    return im


def draw_east_token():
    """东庄令牌 (36x48): Compact, poised crimson dealer token + jade ring + crisp ivory '庄' (shifted +1px down)."""
    im = new_tile()
    px = im.load()

    # 1. Top jade hanging ring (y=4..8)
    for y in range(4, 9):
        for x in range(15, 21):
            on_outer = (y in (4, 8) and 16 <= x <= 19) or (x in (15, 20) and 5 <= y <= 7)
            on_inner = (y in (5, 7) and 17 <= x <= 18) or (x in (16, 19) and y == 6)
            if on_outer:
                px[x, y] = GREEN_DARK
            elif on_inner:
                px[x, y] = GREEN_BRIGHT if y <= 6 else GREEN

    # 2. Sleek compact crimson octagonal token body (x=7..28, y=9..39)
    for y in range(9, 40):
        for x in range(7, 29):
            c_tl = (x - 7) + (y - 9)
            c_tr = (28 - x) + (y - 9)
            c_bl = (x - 7) + (39 - y)
            c_br = (28 - x) + (39 - y)
            if min(c_tl, c_tr, c_bl, c_br) < 3:
                continue
            if x in (7, 28) or y in (9, 39) or min(c_tl, c_tr, c_bl, c_br) == 3:
                px[x, y] = RED_DARK
            elif (
                (x in (9, 26) and 12 <= y <= 36)
                or (y in (11, 37) and 10 <= x <= 25)
                or min(c_tl, c_tr, c_bl, c_br) == 5
            ):
                px[x, y] = GOLD_BRIGHT
            elif x == 8 or y == 10:
                px[x, y] = RED_BRIGHT
            else:
                px[x, y] = RED

    # 3. Crisp carved ivory '庄' centered cleanly inside compact token
    char_img = render_carved_char("庄", 16, IVORY_BRIGHT, IVORY_SHADE, 16, 20, threshold=56, widen=1.02)
    px_c = char_img.load()
    for y in range(9, 14):
        filled = [x for x in range(16) if px_c[x, y][3] > 0]
        if len(filled) >= 7:
            for x in filled:
                if px_c[x, y] == IVORY_SHADE:
                    px_c[x, y] = IVORY_BRIGHT
                if y + 1 < 20 and px_c[x, y + 1][3] == 0:
                    px_c[x, y + 1] = IVORY_SHADE
            break
    im.alpha_composite(char_img, (10, 15))
    return im


def draw_menqianqing():
    """门前清 (36x48): Closed Classical Chinese Crimson Double Doors with Swept Eaves, Gold Knocker Rings & Studs."""
    im = new_tile()
    px = im.load()

    # 1. Swept dark-jade/charcoal classical pagoda eaves (y=5..12)
    for x in range(8, 28):
        px[x, 5] = INK
        px[x, 6] = CHARCOAL
    px[5, 6] = INK; px[6, 6] = CHARCOAL; px[7, 6] = CHARCOAL
    px[28, 6] = CHARCOAL; px[29, 6] = CHARCOAL; px[30, 6] = INK
    for x in range(4, 32):
        px[x, 7] = INK if x in (4, 31) else CHARCOAL
        px[x, 8] = INK if x in (4, 31) else (SLATE_LIGHT if x % 3 == 0 else CHARCOAL)
    for x in range(2, 34):
        px[x, 9] = INK if x in (2, 33) else GREEN_DARK
        px[x, 10] = INK if x in (2, 33) else GREEN
    px[1, 8] = INK; px[2, 8] = GREEN_BRIGHT; px[3, 8] = GREEN
    px[34, 8] = INK; px[33, 8] = GREEN_BRIGHT; px[32, 8] = GREEN
    for x in range(5, 31):
        px[x, 11] = INK if x in (5, 30) else WOOD_DARK
        px[x, 12] = INK if x in (5, 30) else WOOD_MID

    # 2. Outer dark-wood door frame + Closed Crimson Double Doors (x=6..29, y=13..41)
    for y in range(13, 42):
        for x in range(6, 30):
            if x in (6, 29):
                px[x, y] = INK
            elif x in (7, 28) or y == 13:
                px[x, y] = WOOD_DARK
            elif x in (17, 18):
                px[x, y] = RED_DARK if x == 17 else INK
            elif x == 8 or x == 19:
                px[x, y] = RED_BRIGHT
            elif x == 16 or x == 27 or y == 41:
                px[x, y] = RED_DARK
            else:
                px[x, y] = RED

    # 3. Rows of golden palace door studs (门钉)
    for sy in (16, 20, 35, 38):
        for sx in (10, 13, 21, 24):
            px[sx, sy] = GOLD_SPECULAR
            px[sx + 1, sy] = GOLD_BRIGHT

    # 4. Twin symmetrical gold knocker rings (门环)
    for cx in (13, 22):
        for y in range(25, 28):
            for x in range(cx - 1, cx + 2):
                px[x, y] = INK
        px[cx, 26] = GOLD_SPECULAR
        for x in range(cx - 1, cx + 2):
            px[x, 28] = GOLD_BRIGHT
            px[x, 31] = GOLD_BRIGHT
        px[cx - 1, 29] = GOLD_SPECULAR; px[cx + 1, 29] = GOLD_BRIGHT
        px[cx - 1, 30] = GOLD_BRIGHT; px[cx + 1, 30] = GOLD_BRIGHT
        px[cx, 29] = RED_DARK; px[cx, 30] = RED_DARK

    # 5. Stone threshold step at bottom (y=42..44)
    for x in range(4, 32):
        px[x, 42] = INK if x in (4, 31) else IVORY_BRIGHT
        px[x, 43] = INK if x in (4, 31) else IVORY_SHADE
        px[x, 44] = INK

    return im


def draw_riichi_stick():
    """立直棒 (36x48): Sleek extended 45° diagonal ivory Riichi stick + single electric-cyan lightning bolt & spark."""
    im = new_tile()
    px = im.load()

    for y in range(2, 46):
        for x in range(1, 35):
            dx = x - 17.5
            dy = y - 23.5
            along = dx * 0.62 - dy * 0.785
            perp = dx * 0.785 + dy * 0.62
            if abs(along) <= 21.2 and abs(perp) <= 3.9:
                end_dist = max(0.0, abs(along) - 18.2)
                if abs(along) > 18.2 and (end_dist * end_dist + perp * perp) > 3.9 * 3.9:
                    continue
                is_edge = (
                    abs(perp) > 2.8
                    or abs(along) > 19.9
                    or (abs(along) > 18.2 and (end_dist * end_dist + perp * perp) > 2.8 * 2.8)
                )
                if is_edge:
                    px[x, y] = INK
                elif perp > 1.5:
                    px[x, y] = SILVER
                elif perp < -1.5:
                    px[x, y] = WHITE
                else:
                    px[x, y] = IVORY_BRIGHT

    # Classic iconic tiny crimson 1000-pt center dot
    for y in range(21, 27):
        for x in range(15, 21):
            d2 = (x - 17.5) ** 2 + (y - 23.5) ** 2
            if d2 <= 4.2:
                px[x, y] = RED_DARK if (x >= 18 and y >= 24) else RED
            elif d2 <= 5.8 and px[x, y] != CLEAR:
                px[x, y] = SILVER

    # Subtle cool-blue end-band inlays
    for sign in (-1, 1):
        for y in range(2, 46):
            for x in range(1, 35):
                dx = x - 17.5
                dy = y - 23.5
                along = dx * 0.62 - dy * 0.785
                perp = dx * 0.785 + dy * 0.62
                if abs(along - sign * 14.0) <= 0.8 and abs(perp) <= 2.6:
                    px[x, y] = BLUE if perp > 0.5 else CYAN

    # Single crisp electric-cyan Z-bolt (top-left)
    bolt_rows = [
        "....BB.",
        "...BCB.",
        "..BCWB.",
        ".BCWCB.",
        "BCWCCBB",
        "BBCCWCB",
        "..BCWB.",
        "..BCB..",
        ".BCB...",
        ".BB....",
    ]
    bmap = {"B": BLUE_DARK, "C": CYAN, "W": WHITE}
    for ry, row in enumerate(bolt_rows):
        for rx, ch in enumerate(row):
            if ch in bmap:
                px[5 + rx, 7 + ry] = bmap[ch]

    # Balanced cool-cyan spark (bottom-right)
    cx, cy = 27, 34
    for sx, sy, c in [
        (cx, cy - 3, BLUE), (cx, cy - 2, CYAN), (cx, cy - 1, CYAN_PALE),
        (cx, cy, WHITE), (cx, cy + 1, CYAN_PALE), (cx, cy + 2, CYAN), (cx, cy + 3, BLUE),
        (cx - 3, cy, BLUE), (cx - 2, cy, CYAN), (cx - 1, cy, CYAN_PALE),
        (cx + 1, cy, CYAN_PALE), (cx + 2, cy, CYAN), (cx + 3, cy, BLUE),
    ]:
        px[sx, sy] = c

    return im


def draw_auto_table():
    """全自动麻将机 (36x48): Minimalist Plan A — sleek steel bezel, clean emerald felt & glowing white-cyan shuffle button."""
    im = new_tile()
    px = im.load()

    for y in range(9, 37):
        for x in range(4, 32):
            if x in (4, 31) and y in (9, 36):
                continue
            if x in (4, 31) or y in (9, 36) or (x in (5, 30) and y in (10, 35)):
                px[x, y] = INK
            elif x in (5, 6, 29, 30) or y in (10, 11, 34, 35):
                if x == 5 or y == 10:
                    px[x, y] = SILVER
                elif x == 30 or y == 35:
                    px[x, y] = SLATE
                else:
                    px[x, y] = SLATE_LIGHT
            elif x in (7, 28) or y in (12, 33):
                px[x, y] = INK
            else:
                px[x, y] = GREEN_BRIGHT if (x + y < 38) else GREEN

    cx, cy = 17.5, 22.5
    for y in range(16, 30):
        for x in range(11, 25):
            d = math.hypot(x - cx, y - cy)
            if d <= 5.9:
                if d >= 4.7:
                    px[x, y] = INK
                elif d >= 3.4:
                    px[x, y] = WHITE if y < 23 else SILVER
                else:
                    px[x, y] = CYAN if (x + y < 40) else BLUE

    px[16, 21] = WHITE
    px[17, 21] = CYAN_PALE
    return im


def draw_four_seasons():
    """四季花牌 (36x48): Plan B — Traditional 5-petal sakura-pink blossom with 2 emerald leaves."""
    im = new_tile()
    px = im.load()

    cx, cy = 17.5, 20.5

    # Two crisp emerald leaves below the blossom
    leaves = [
        (11.0, 32.5, 6.4, 3.6, -0.45),
        (24.0, 32.5, 6.4, 3.6, 0.45),
    ]
    for lcx, lcy, rx, ry, ang in leaves:
        ca, sa = math.cos(ang), math.sin(ang)
        for y in range(25, 42):
            for x in range(2, 34):
                dx, dy = x - lcx, y - lcy
                u = dx * ca - dy * sa
                v = dx * sa + dy * ca
                val_out = (u / (rx + 1.2)) ** 2 + (v / (ry + 1.2)) ** 2
                val_in = (u / rx) ** 2 + (v / ry) ** 2
                if val_out <= 1.0 and px[x, y] == CLEAR:
                    px[x, y] = INK
                if val_in <= 1.0:
                    if val_in >= 0.65:
                        px[x, y] = GREEN_DARK
                    elif v < -0.5:
                        px[x, y] = GREEN_BRIGHT
                    else:
                        px[x, y] = GREEN

    # 5 plump symmetrical pink petals arranged radially
    petal_centers = []
    for i in range(5):
        a = math.radians(-90 + i * 72)
        petal_centers.append((cx + math.cos(a) * 7.6, cy + math.sin(a) * 7.6))

    for pcx, pcy in petal_centers:
        for y in range(4, 38):
            for x in range(2, 34):
                if math.hypot(x - pcx, y - pcy) <= 6.8:
                    px[x, y] = INK

    for pcx, pcy in petal_centers:
        for y in range(4, 38):
            for x in range(2, 34):
                d = math.hypot(x - pcx, y - pcy)
                if d <= 5.6:
                    if d >= 4.4:
                        px[x, y] = PINK_DARK
                    elif (x - pcx) + (y - pcy) < -1.2:
                        px[x, y] = PINK_HI
                    else:
                        px[x, y] = PINK

    # Bright white-gold flower heart
    for y in range(15, 27):
        for x in range(12, 24):
            d = math.hypot(x - cx, y - cy)
            if d <= 4.0:
                if d >= 3.0:
                    px[x, y] = PINK_DARK
                elif d >= 1.9:
                    px[x, y] = GOLD_SPECULAR
                else:
                    px[x, y] = WHITE

    return im


def draw_tianhu() -> Image.Image:
    """
    Stage 2 Mythic Card #1: 天胡 (Scheme B: Inlaid Carved Pearl Tile)
    - Golden filigree corner brackets
    - Subtle auspicious golden halo arc + white sparkle above
    - Bold 2-tone imperial crimson-gold carved '天' with crisp dark ink outline & gold top bevel
    - Classic 3-lobe golden ruyi auspicious cloud cradle underneath
    """
    im = Image.new("RGBA", (W, H), CLEAR)
    px = im.load()

    gold_spec = (255, 250, 212, 255)
    gold_bright = (252, 224, 118, 255)
    gold_mid = (228, 170, 52, 255)
    gold_dark = (158, 96, 24, 255)
    red_bright = (246, 82, 98, 255)
    red_mid = (207, 38, 56, 255)
    red_dark = (132, 24, 46, 255)

    # 1. Refined classical Chinese golden filigree corner brackets
    for cx0, cy0, sx, sy in [(2, 3, 1, 1), (33, 3, -1, 1), (2, 43, 1, -1), (33, 43, -1, -1)]:
        for i in range(6):
            px[cx0 + sx * i, cy0] = gold_spec if i < 2 else gold_mid
            px[cx0, cy0 + sy * i] = gold_spec if i < 2 else gold_mid
        px[cx0 + sx * 2, cy0 + sy * 2] = gold_bright

    # 2. Delicate top auspicious halo arc + star
    for x in range(11, 25):
        y = 6 + int(((x - 17.5) ** 2) * 0.06)
        px[x, y] = gold_spec if 15 <= x <= 20 else gold_bright
    px[18, 5] = WHITE
    for ox, oy in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
        px[18 + ox, 5 + oy] = gold_spec

    # 3. Bold crimson-gold carved '天' centerpiece
    font = ImageFont.truetype(FONT_PATH, 23, index=FONT_INDEX)
    tmp = Image.new("L", (64, 64), 0)
    d = ImageDraw.Draw(tmp)
    bbox = d.textbbox((0, 0), "天", font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    ox = (64 - tw) // 2 - bbox[0]
    oy = (64 - th) // 2 - bbox[1]
    d.text((ox, oy), "天", fill=255, font=font)
    mask = tmp.crop((14, 14, 50, 50))
    mpx = mask.load()

    for y in range(36):
        for x in range(36):
            if mpx[x, y] > 110:
                xx, yy = x, y + 3
                if 0 <= xx < W and 0 <= yy < H:
                    for dx, dy in [(-1, 0), (1, 0), (0, -1), (0, 1), (0, 2)]:
                        nx, ny = xx + dx, yy + dy
                        if 0 <= nx < W and 0 <= ny < H:
                            px[nx, ny] = (92, 30, 74, 210) if dy == 2 else INK
    for y in range(36):
        for x in range(36):
            if mpx[x, y] > 110:
                xx, yy = x, y + 3
                if 0 <= xx < W and 0 <= yy < H:
                    if yy <= 15:
                        px[xx, yy] = gold_spec if (xx + yy) % 4 == 0 else red_bright
                    elif yy <= 24:
                        px[xx, yy] = red_mid
                    else:
                        px[xx, yy] = red_dark
                    if y > 0 and mpx[x, y - 1] <= 110:
                        px[xx, yy] = gold_bright

    # 4. Crisp 3-lobe golden ruyi auspicious cloud underneath
    art = [
        "........XXXXXX........",
        "......XXXXXXXXXX......",
        "...XXX..XXXXXX..XXX...",
        "..XXXXXXXXXXXXXXXXXX..",
        ".XXXX.XXXXXXXXXX.XXXX.",
        "..XXX..XXXXXXXX..XXX..",
        "........XXXXXX........",
    ]
    pts = []
    rh, rw = len(art), len(art[0])
    for r, row in enumerate(art):
        for c, ch in enumerate(row):
            if ch == "X":
                pts.append((c - rw // 2, r - rh // 2))
    pt_set = set(pts)
    cx, cy = 18, 39
    for dx, dy in pts:
        for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            if (dx + ox, dy + oy) not in pt_set:
                xx, yy = cx + dx + ox, cy + dy + oy
                if 0 <= xx < W and 0 <= yy < H:
                    px[xx, yy] = INK
    for dx, dy in pts:
        xx, yy = cx + dx, cy + dy
        if 0 <= xx < W and 0 <= yy < H:
            if (dx, dy - 1) not in pt_set:
                px[xx, yy] = gold_spec
            elif dy >= 1:
                px[xx, yy] = gold_dark
            else:
                px[xx, yy] = gold_bright

    return im


def draw_haidi() -> Image.Image:
    """
    Stage 2 Mythic Card #2: 海底捞月 (Scheme B v4: Original Smooth Crescent Moon + Lower Curling Wave)
    - Golden filigree corner brackets
    - Smooth luminous golden-white crescent moon at upper-right (unobstructed)
    - Lower curling ocean wave with crisp white foam crest, deep-to-bright sea layers & golden shimmer
    """
    im = Image.new("RGBA", (W, H), CLEAR)
    px = im.load()

    gold_spec = (255, 252, 214, 255)
    gold_hi = (253, 224, 114, 255)
    gold_mid = (228, 170, 52, 255)
    sea_deep = (20, 44, 112, 255)
    sea_mid = (30, 86, 178, 255)
    sea_bright = (52, 152, 224, 255)
    sea_foam = (202, 246, 255, 255)

    # 1. Golden filigree corner brackets
    for cx0, cy0, sx, sy in [(2, 3, 1, 1), (33, 3, -1, 1), (2, 43, 1, -1), (33, 43, -1, -1)]:
        for i in range(5):
            px[cx0 + sx * i, cy0] = gold_spec if i < 2 else gold_mid
            px[cx0, cy0 + sy * i] = gold_spec if i < 2 else gold_mid
        px[cx0 + sx * 2, cy0 + sy * 2] = gold_hi

    # 2. Original smooth Plan B crescent moon shifted cleanly above the lower wave
    ccx, ccy = 21, 13
    cres_pts = set()
    for y in range(3, 24):
        for x in range(10, 32):
            d_out = math.hypot(x - ccx, y - ccy)
            d_in = math.hypot(x - (ccx - 4.0), y - (ccy - 2.2))
            if d_out <= 8.2 and d_in >= 6.2:
                cres_pts.add((x, y))

    for x, y in cres_pts:
        for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            if (x + ox, y + oy) not in cres_pts:
                px[x + ox, y + oy] = INK
    for x, y in cres_pts:
        px[x, y] = WHITE if (y <= 9 or x >= 27) else (gold_spec if y <= 16 else gold_hi)

    # Delicate sparkles near moon
    px[17, 10] = WHITE
    for d in (1, 2):
        col = WHITE if d == 1 else gold_spec
        for ox, oy in [(d, 0), (-d, 0), (0, d), (0, -d)]:
            px[17 + ox, 10 + oy] = col
    px[29, 7] = WHITE
    for ox, oy in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
        px[29 + ox, 7 + oy] = CYAN_PALE

    # 3. Lower curling ocean wave (y=24..39)
    wave_art = [
        "...XXXXX..................",
        ".XXXXXXXXX................",
        ".XXXXXXXXXX...............",
        "XXXXXX...XX...............",
        "XXXXXX....................",
        "XXXXXXX...................",
        "XXXXXXXX.........XXXX.....",
        "XXXXXXXXXXX....XXXXXXXX...",
        "XXXXXXXXXXXXXXXXXXXXXXXXX.",
        "XXXXXXXXXXXXXXXXXXXXXXXXXX",
        "XXXXXXXXXXXXXXXXXXXXXXXXXX",
        "XXXXXXXXXXXXXXXXXXXXXXXXXX",
        "XXXXXXXXXXXXXXXXXXXXXXXXXX",
        "XXXXXXXXXXXXXXXXXXXXXXXXXX",
        "XXXXXXXXXXXXXXXXXXXXXXXXXX",
        ".XXXXXXXXXXXXXXXXXXXXXXXX.",
    ]
    wave_pts = set()
    for r, row in enumerate(wave_art):
        for c, ch in enumerate(row):
            if ch == "X":
                wave_pts.add((5 + c, 24 + r))

    for x, y in wave_pts:
        for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            if (x + ox, y + oy) not in wave_pts:
                px[x + ox, y + oy] = INK

    for x, y in wave_pts:
        is_top = (x, y - 1) not in wave_pts
        is_foam = (y <= 28 and ((x, y - 2) not in wave_pts or (x + 1, y) not in wave_pts)) or (
            y >= 30 and (x, y - 2) not in wave_pts
        )
        if is_top:
            px[x, y] = WHITE
        elif is_foam:
            px[x, y] = sea_foam if y <= 28 else sea_bright
        elif y >= 37:
            px[x, y] = sea_deep
        elif y >= 34:
            px[x, y] = sea_mid
        else:
            px[x, y] = sea_bright if x < 14 else sea_mid

    for sx, sy in [(17, 26), (15, 23)]:
        px[sx, sy] = sea_foam

    for x in range(18, 26):
        if (x, 35) in wave_pts:
            px[x, 35] = gold_spec if 20 <= x <= 23 else gold_hi
    for x in range(20, 24):
        if (x, 37) in wave_pts:
            px[x, 37] = gold_hi

    return im


def generate_haidi_fx_sprites() -> dict:
    """
    Generate exact 1:1 pixel sprites for Haidi Laoyue Tier 1 / Tier 2 trigger FX,
    matching the approved preview pixel-for-pixel (uniform 2px bold dark outline!).
    """
    fx_ink = (16, 12, 28, 255)
    gold_spec = (255, 252, 214, 255)
    gold_hi = (253, 224, 104, 255)
    sea_deep = (20, 44, 112, 255)
    sea_mid = (30, 86, 178, 255)
    sea_bright = (52, 152, 224, 255)
    sea_foam = (202, 246, 255, 255)
    pink = (244, 114, 182, 255)

    # 1. Tier 1 Bold Crescent Moon (24x24, uniform 2px outline)
    m1 = Image.new("RGBA", (24, 24), CLEAR)
    px1 = m1.load()
    cx, cy = 12, 12
    pts1 = set()
    for y in range(-10, 11):
        for x in range(-10, 11):
            if math.hypot(x, y) <= 8.8 and math.hypot(x + 4.3, y + 2.2) >= 6.4:
                pts1.add((x, y))
    for x, y in pts1:
        for oy in range(-2, 3):
            for ox in range(-2, 3):
                if ox * ox + oy * oy <= 3 and (x + ox, y + oy) not in pts1:
                    xx, yy = cx + x + ox, cy + y + oy
                    if 0 <= xx < 24 and 0 <= yy < 24:
                        px1[xx, yy] = fx_ink
    for x, y in pts1:
        xx, yy = cx + x, cy + y
        if 0 <= xx < 24 and 0 <= yy < 24:
            px1[xx, yy] = WHITE if (y <= -3 or x >= 5) else (gold_spec if y <= 3 else gold_hi)

    # 2. Tier 2 Bold Full Moon (24x24, uniform 2px outline)
    m2 = Image.new("RGBA", (24, 24), CLEAR)
    px2 = m2.load()
    pts2 = set()
    for y in range(-10, 11):
        for x in range(-10, 11):
            if math.hypot(x, y) <= 9.2:
                pts2.add((x, y))
    for x, y in pts2:
        for oy in range(-2, 3):
            for ox in range(-2, 3):
                if ox * ox + oy * oy <= 3 and (x + ox, y + oy) not in pts2:
                    xx, yy = cx + x + ox, cy + y + oy
                    if 0 <= xx < 24 and 0 <= yy < 24:
                        px2[xx, yy] = fx_ink
    for x, y in pts2:
        xx, yy = cx + x, cy + y
        if 0 <= xx < 24 and 0 <= yy < 24:
            d_hl = math.hypot(x + 3.5, y + 3.5)
            if d_hl <= 4.5:
                px2[xx, yy] = WHITE
            elif d_hl <= 8.5:
                px2[xx, yy] = gold_spec
            elif x + y > 6:
                px2[xx, yy] = (248, 128, 128, 255) if y > 4 else (251, 156, 88, 255)
            else:
                px2[xx, yy] = gold_hi

    # 3 & 4. Tier 1 & Tier 2 Sleek Footer Waves (42x11)
    wave_art = [
        ".....XXXXX..............................",
        "...XXXXXXXXX............................",
        "..XXXXXXXXXXX............XXXXX..........",
        ".XXXXXX...XXX.........XXXXXXXXXX........",
        "XXXXXXX.............XXXXXXXXXXXXXXXX....",
        "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX..",
        "XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
        ".XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX.",
        "..XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX..",
    ]
    w_pts = set()
    for r, row in enumerate(wave_art):
        for c, ch in enumerate(row):
            if ch == "X":
                w_pts.add((1 + c, 1 + r))

    def make_wave(awakened: bool) -> Image.Image:
        im = Image.new("RGBA", (42, 11), CLEAR)
        px = im.load()
        for x, y in w_pts:
            for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                if (x + ox, y + oy) not in w_pts:
                    if 0 <= x + ox < 42 and 0 <= y + oy < 11:
                        px[x + ox, y + oy] = fx_ink
        for x, y in w_pts:
            is_top = (x, y - 1) not in w_pts
            is_sub = (x, y - 2) not in w_pts
            if is_top:
                px[x, y] = WHITE
            elif is_sub:
                px[x, y] = pink if (awakened and x > 21) else sea_foam
            elif y >= 8:
                px[x, y] = (49, 46, 129, 255) if awakened else sea_deep
            elif y >= 6:
                px[x, y] = (67, 56, 202, 255) if awakened else sea_mid
            else:
                px[x, y] = (56, 189, 248, 255) if awakened else sea_bright
        return im

    return {
        "fx_haidi_moon_1.png": m1,
        "fx_haidi_moon_2.png": m2,
        "fx_haidi_wave_1.png": make_wave(False),
        "fx_haidi_wave_2.png": make_wave(True),
    }


def draw_jingoudiao() -> Image.Image:
    """
    Stage 2 Mythic Card #3: 金钩钓 (Plan B: Iconic Polished Pure-Gold Fishing Hook)
    - Zero water elements so it stays 100% distinct from 海底捞月!
    - Crisp metallic pure-gold J-hook with eyelet, taut white-gold line, razor barb & star gleam
    """
    im = Image.new("RGBA", (W, H), CLEAR)
    px = im.load()

    gold_spec = (255, 252, 214, 255)
    gold_hi = (253, 224, 108, 255)
    gold_mid = (228, 168, 44, 255)
    gold_dk = (158, 96, 22, 255)

    # 1. Golden filigree corner brackets
    for cx0, cy0, sx, sy in [(2, 3, 1, 1), (33, 3, -1, 1), (2, 43, 1, -1), (33, 43, -1, -1)]:
        for i in range(5):
            px[cx0 + sx * i, cy0] = gold_spec if i < 2 else gold_mid
            px[cx0, cy0 + sy * i] = gold_spec if i < 2 else gold_mid
        px[cx0 + sx * 2, cy0 + sy * 2] = gold_hi

    # 2. Taut white-gold fishing line descending from top (x=23, y=4..8)
    for y in range(4, 9):
        px[23, y] = WHITE if y % 2 == 0 else gold_spec

    # 3. Bold, iconic metallic Golden J-Hook (centered cleanly in y=9..37)
    hook = set()
    for y in range(9, 14):
        for x in range(21, 26):
            if math.hypot(x - 23, y - 11) <= 2.3:
                hook.add((x, y))
    for y in range(13, 29):
        for x in (22, 23, 24):
            hook.add((x, y))
    for deg in range(0, 198, 2):
        rad = math.radians(deg)
        cx_h = 17.2 + math.cos(rad) * 6.0
        cy_h = 27.8 + math.sin(rad) * 6.4
        for oy in (-1, 0, 1):
            for ox in (-1, 0, 1):
                if ox * ox + oy * oy <= 1:
                    hook.add((int(round(cx_h)) + ox, int(round(cy_h)) + oy))
    for pt in [
        (11, 25), (11, 24), (11, 23), (11, 22), (11, 21), (11, 20),
        (12, 25), (12, 24), (12, 23), (12, 22), (12, 21),
        (10, 22), (10, 23),
        (13, 23), (13, 24),
    ]:
        hook.add(pt)

    for x, y in hook:
        for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            if (x + ox, y + oy) not in hook:
                if 0 <= x + ox < W and 0 <= y + oy < H:
                    px[x + ox, y + oy] = INK

    for x, y in hook:
        is_lt = (x - 1, y) not in hook or (x, y - 1) not in hook
        is_rb = (x + 1, y) not in hook or (x, y + 1) not in hook
        if is_lt:
            px[x, y] = WHITE if (y in (11, 15, 16, 20, 21, 32)) else gold_spec
        elif is_rb:
            px[x, y] = gold_dk if y >= 29 else gold_mid
        else:
            px[x, y] = gold_hi if ((x + y) % 5 != 0) else gold_spec

    px[23, 11] = INK

    # 4. Razor-sharp 4-point star gleam on the barb tip + subtle golden sparkles (no water!)
    px[10, 18] = WHITE
    for d in (1, 2, 3):
        c = WHITE if d == 1 else gold_spec
        for ox, oy in [(d, 0), (-d, 0), (0, d), (0, -d)]:
            if 0 <= 10 + ox < W and 0 <= 18 + oy < H:
                px[10 + ox, 18 + oy] = c
    for sx, sy, arm in [(28, 17, gold_spec), (17, 25, gold_hi), (20, 39, gold_spec)]:
        px[sx, sy] = WHITE
        for ox, oy in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            px[sx + ox, sy + oy] = arm

    return im


def generate_jingoudiao_fx_sprites() -> dict:
    """
    Generate 1:1 pixel trigger FX sprites for 金钩钓 (uniform bold dark outline):
    - fx_jingoudiao_hook_1.png: Tier 1 polished pure-gold fishing hook
    - fx_jingoudiao_hook_2.png: Tier 2 prismatic golden hook cradling a radiant star gem!
    """
    fx_ink = (16, 12, 28, 255)
    gold_spec = (255, 252, 214, 255)
    gold_hi = (253, 224, 108, 255)
    gold_mid = (228, 168, 44, 255)
    gold_dk = (158, 96, 22, 255)
    pink = (248, 132, 204, 255)
    cyan_hi = (196, 248, 255, 255)
    cyan = (76, 214, 252, 255)

    def make_hook_fx(awakened: bool) -> Image.Image:
        fw, fh = 26, 34
        im = Image.new("RGBA", (fw, fh), CLEAR)
        px = im.load()

        # Taut fishing line from top (x=17, y=0..5)
        for y in range(0, 6):
            px[17, y] = WHITE if y % 2 == 0 else (cyan_hi if awakened else gold_spec)
            px[16, y] = fx_ink
            px[18, y] = fx_ink

        pts = set()
        # Eyelet at (17, 7)
        for y in range(5, 10):
            for x in range(15, 20):
                if math.hypot(x - 17, y - 7) <= 2.1:
                    pts.add((x, y))
        # Shaft down x=16..18, y=9..23
        for y in range(9, 24):
            for x in (16, 17, 18):
                pts.add((x, y))
        # J-curve bottom (center (12, 23), rx=5.2, ry=5.5)
        for deg in range(0, 198, 2):
            rad = math.radians(deg)
            hx = 12.0 + math.cos(rad) * 5.2
            hy = 23.0 + math.sin(rad) * 5.5
            for oy in (-1, 0, 1):
                for ox in (-1, 0, 1):
                    if ox * ox + oy * oy <= 1:
                        pts.add((int(round(hx)) + ox, int(round(hy)) + oy))
        # Sharp barb tip
        for pt in [(6, 21), (6, 20), (6, 19), (6, 18), (7, 21), (7, 20), (7, 19), (5, 19), (5, 20), (8, 20)]:
            pts.add(pt)

        # Uniform bold 2px dark outline
        for x, y in pts:
            for oy in range(-2, 3):
                for ox in range(-2, 3):
                    if ox * ox + oy * oy <= 3 and (x + ox, y + oy) not in pts:
                        xx, yy = x + ox, y + oy
                        if 0 <= xx < fw and 0 <= yy < fh:
                            px[xx, yy] = fx_ink

        for x, y in pts:
            is_lt = (x - 1, y) not in pts or (x, y - 1) not in pts
            is_rb = (x + 1, y) not in pts or (x, y + 1) not in pts
            if awakened:
                if is_lt:
                    px[x, y] = WHITE if y % 3 == 0 else gold_spec
                elif is_rb:
                    px[x, y] = pink if y >= 22 else gold_mid
                else:
                    px[x, y] = cyan_hi if (x + y) % 6 == 0 else gold_hi
            else:
                if is_lt:
                    px[x, y] = WHITE if (y in (7, 12, 18, 26)) else gold_spec
                elif is_rb:
                    px[x, y] = gold_dk if y >= 24 else gold_mid
                else:
                    px[x, y] = gold_hi

        px[17, 7] = fx_ink

        # Awakened Tier 2: radiant diamond star pearl hooked right in the golden curve!
        if awakened:
            gx, gy = 12, 20
            gem = set()
            for dy in range(-4, 5):
                for dx in range(-4, 5):
                    if abs(dx) + abs(dy) <= 4:
                        gem.add((gx + dx, gy + dy))
            for x, y in gem:
                for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                    if (x + ox, y + oy) not in gem:
                        px[x + ox, y + oy] = fx_ink
            for x, y in gem:
                d = abs(x - gx) + abs(y - gy)
                if d <= 1:
                    px[x, y] = WHITE
                elif x < gx and y < gy:
                    px[x, y] = cyan_hi
                elif x >= gx and y >= gy:
                    px[x, y] = pink
                else:
                    px[x, y] = cyan

        return im

    return {
        "fx_jingoudiao_hook_1.png": make_hook_fx(False),
        "fx_jingoudiao_hook_2.png": make_hook_fx(True),
    }


def draw_shisanyao() -> Image.Image:
    """
    Stage 2 Mythic Card #4: 十三幺 (Plan 3: Frameless Bold White-Gold '幺' + 13 Star Gems)
    - Zero plaque frame so it never collides with 东庄令牌!
    - Large sculpted white-gold '幺' with indigo-ink shadow + 13 orbiting 4-suit star gems
    """
    im = Image.new("RGBA", (W, H), CLEAR)
    px = im.load()

    gold_spec = (255, 252, 214, 255)
    gold_hi = (253, 224, 108, 255)
    gold_mid = (228, 168, 44, 255)
    jade_hi = (96, 232, 162, 255)
    red_hi = (248, 86, 98, 255)
    indigo_hi = (86, 62, 152, 255)

    # 1. Golden filigree corner brackets
    for cx0, cy0, sx, sy in [(2, 3, 1, 1), (33, 3, -1, 1), (2, 43, 1, -1), (33, 43, -1, -1)]:
        for i in range(5):
            px[cx0 + sx * i, cy0] = gold_spec if i < 2 else gold_mid
            px[cx0, cy0 + sy * i] = gold_spec if i < 2 else gold_mid
        px[cx0 + sx * 2, cy0 + sy * 2] = gold_hi

    # 2. Large frameless '幺' (size 22)
    font = ImageFont.truetype(FONT_PATH, 22, index=FONT_INDEX)
    tmp = Image.new("L", (48, 48), 0)
    d = ImageDraw.Draw(tmp)
    tb = d.textbbox((0, 0), "幺", font=font)
    tw, th = tb[2] - tb[0], tb[3] - tb[1]
    d.text(((48 - tw) // 2 - tb[0], (48 - th) // 2 - tb[1]), "幺", fill=255, font=font)
    mpx = tmp.load()

    yao_pts = set()
    for y in range(48):
        for x in range(48):
            if mpx[x, y] > 110:
                xx, yy = 18 - 24 + x, 23 - 24 + y
                if 4 <= xx <= 31 and 7 <= yy <= 39:
                    yao_pts.add((xx, yy))

    for x, y in yao_pts:
        for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1), (0, 2)]:
            if (x + ox, y + oy) not in yao_pts:
                px[x + ox, y + oy] = (64, 34, 118, 235) if oy == 2 else INK
    for x, y in yao_pts:
        if (x, y - 1) not in yao_pts:
            px[x, y] = WHITE
        elif y <= 18:
            px[x, y] = gold_spec
        elif y <= 26:
            px[x, y] = gold_hi
        else:
            px[x, y] = indigo_hi if (x + y) % 3 == 0 else gold_mid

    # 3. 13 luminous 4-suit star gems orbiting around '幺'
    star_palette = [red_hi, jade_hi, CYAN, gold_spec]
    for i in range(13):
        ang = -math.pi / 2 + i * (2 * math.pi / 13.0)
        sx = int(round(18 + math.cos(ang) * 13.4))
        sy = int(round(23 + math.sin(ang) * 15.6))
        if 3 <= sx <= 32 and 5 <= sy <= 41:
            col = WHITE if i == 0 else star_palette[i % 4]
            px[sx, sy] = WHITE
            for ox, oy in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
                if 2 <= sx + ox <= 33 and 4 <= sy + oy <= 42 and (sx + ox, sy + oy) not in yao_pts:
                    if px[sx + ox, sy + oy][3] == 0:
                        px[sx + ox, sy + oy] = col

    return im


def generate_shisanyao_fx_sprites() -> dict:
    """
    Generate 1:1 pixel 13-star orbit ring sprites using the EXACT white-core + 4-suit-arm
    pixel stars from the 十三幺 tile face (with crisp 1px dark outline so they pop cleanly!).
    """
    fx_ink = (20, 16, 34, 230)
    gold_spec = (255, 252, 214, 255)
    jade_hi = (96, 232, 162, 255)
    red_hi = (248, 86, 98, 255)
    palette = [red_hi, jade_hi, CYAN, gold_spec]

    def draw_card_star(px, sz, cx, cy, arm_col, big=False):
        # Exact card-face pixel star: pure WHITE core + colored cardinal arms + subtle 1px ink halo
        arms = [(0, 0)]
        r = 2 if big else 1
        for d in range(1, r + 1):
            arms.extend([(d, 0), (-d, 0), (0, d), (0, -d)])
        arm_set = set(arms)
        # 1px crisp dark outline around star so it stands out sharply over any background
        for dx, dy in arms:
            for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                if (dx + ox, dy + oy) not in arm_set:
                    xx, yy = cx + dx + ox, cy + dy + oy
                    if 0 <= xx < sz and 0 <= yy < sz and px[xx, yy][3] == 0:
                        px[xx, yy] = fx_ink
        # Colored arms
        for d in range(1, r + 1):
            c = WHITE if (big and d == 1) else arm_col
            for ox, oy in [(d, 0), (-d, 0), (0, d), (0, -d)]:
                xx, yy = cx + ox, cy + oy
                if 0 <= xx < sz and 0 <= yy < sz:
                    px[xx, yy] = c
        # Pure white jewel core
        if 0 <= cx < sz and 0 <= cy < sz:
            px[cx, cy] = WHITE

    def make_ring(awakened: bool) -> Image.Image:
        sz = 44 if awakened else 38
        c = sz // 2
        rad = 16.5 if awakened else 14.2
        im = Image.new("RGBA", (sz, sz), CLEAR)
        px = im.load()
        for i in range(13):
            ang = -math.pi / 2 + i * (2 * math.pi / 13.0)
            sx = int(round(c + math.cos(ang) * rad))
            sy = int(round(c + math.sin(ang) * rad))
            col = gold_spec if i == 0 else palette[i % 4]
            draw_card_star(px, sz, sx, sy, col, big=(awakened and i % 2 == 0))
        if awakened:
            # Radiant white-gold centerpiece star in Tier 2
            draw_card_star(px, sz, c, c, gold_spec, big=True)
        return im

    return {
        "fx_shisanyao_ring_1.png": make_ring(False),
        "fx_shisanyao_ring_2.png": make_ring(True),
    }


def draw_jiulian() -> Image.Image:
    """
    Stage 2 Mythic Card #5: 九莲宝灯 (Plan A: Blooming Lotus Lamp)
    - Golden filigree corner brackets
    - Radiant teardrop warm flame core
    - Layered crimson-pink lotus petals with gold/pink rim highlights
    - Emerald jade lotus leaf + golden pedestal base
    """
    im = Image.new("RGBA", (W, H), CLEAR)
    px = im.load()

    gold_spec = (255, 252, 214, 255)
    gold_hi = (253, 224, 108, 255)
    gold_mid = (228, 168, 44, 255)
    orange = (250, 148, 56, 255)
    red_hi = (248, 86, 98, 255)
    red_mid = (206, 36, 54, 255)
    red_dk = (128, 22, 42, 255)
    pink_hi = (255, 186, 214, 255)
    pink_mid = (242, 102, 152, 255)
    pink_dk = (168, 42, 92, 255)
    jade_hi = (96, 232, 162, 255)
    jade_mid = (32, 168, 104, 255)
    jade_dk = (18, 98, 66, 255)

    for cx0, cy0, sx, sy in [(2, 3, 1, 1), (33, 3, -1, 1), (2, 43, 1, -1), (33, 43, -1, -1)]:
        for i in range(5):
            px[cx0 + sx * i, cy0] = gold_spec if i < 2 else gold_mid
            px[cx0, cy0 + sy * i] = gold_spec if i < 2 else gold_mid
        px[cx0 + sx * 2, cy0 + sy * 2] = gold_hi

    flame_art = [
        "....XX....",
        "...XXXX...",
        "..XXXXXX..",
        "..XXXXXX..",
        ".XXXXXXXX.",
        ".XXXXXXXX.",
        ".XXXXXXXX.",
        "..XXXXXX..",
        "...XXXX...",
    ]
    flame_pts = set()
    for r, row in enumerate(flame_art):
        for c, ch in enumerate(row):
            if ch == "X":
                flame_pts.add((13 + c, 9 + r))

    petal_art = [
        "............XX............",
        "....XX.....XXXX.....XX....",
        "...XXXX...XXXXXX...XXXX...",
        "..XXXXXX..XXXXXX..XXXXXX..",
        ".XXXXXXXXXXXXXXXXXXXXXXXX.",
        ".XXXXXXXXXXXXXXXXXXXXXXXX.",
        "..XXXXXXXXXXXXXXXXXXXXXX..",
        "..XXXXXXXXXXXXXXXXXXXXXX..",
        "...XXXXXXXXXXXXXXXXXXXX...",
        "....XXXXXXXXXXXXXXXXXX....",
        "......XXXXXXXXXXXXXX......",
        "........XXXXXXXXXX........",
    ]
    petal_pts = set()
    for r, row in enumerate(petal_art):
        for c, ch in enumerate(row):
            if ch == "X":
                petal_pts.add((5 + c, 18 + r))

    leaf_art = [
        "...XXXXXXXXXXXXXXXXXXXX...",
        ".XXXXXXXXXXXXXXXXXXXXXXXX.",
        "..XXXXXXXXXXXXXXXXXXXXXX..",
        ".....XXXXXXXXXXXXXXXX.....",
        ".........XXXXXXXX.........",
        ".......XXXXXXXXXXXX.......",
        "......XXXXXXXXXXXXXX......",
    ]
    leaf_pts = set()
    for r, row in enumerate(leaf_art):
        for c, ch in enumerate(row):
            if ch == "X":
                leaf_pts.add((5 + c, 30 + r))

    all_pts = flame_pts | petal_pts | leaf_pts
    for x, y in all_pts:
        for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            if (x + ox, y + oy) not in all_pts:
                if 0 <= x + ox < W and 0 <= y + oy < H:
                    px[x + ox, y + oy] = INK

    for x, y in leaf_pts:
        if y >= 34:
            px[x, y] = gold_spec if y == 34 else (gold_hi if y == 35 else gold_mid)
        else:
            if y == 30 or (y == 31 and abs(x - 18) <= 8):
                px[x, y] = jade_hi
            elif y == 33:
                px[x, y] = jade_dk
            else:
                px[x, y] = jade_mid

    for x, y in petal_pts:
        is_top = (x, y - 1) not in petal_pts
        dx = abs(x - 18)
        if is_top:
            px[x, y] = gold_spec if dx <= 3 else pink_hi
        elif dx in (4, 5) and 21 <= y <= 27:
            px[x, y] = pink_dk
        elif dx <= 3:
            px[x, y] = pink_hi if y <= 22 else (red_hi if y <= 26 else red_mid)
        elif y >= 27:
            px[x, y] = red_dk
        elif y <= 23:
            px[x, y] = pink_mid
        else:
            px[x, y] = red_mid

    for x, y in flame_pts:
        d_core = math.hypot(x - 17.5, y - 14.0)
        if d_core <= 2.3:
            px[x, y] = WHITE
        elif d_core <= 3.8:
            px[x, y] = gold_spec
        elif y <= 11:
            px[x, y] = gold_hi
        else:
            px[x, y] = orange

    for sx, sy in [(8, 12), (27, 12)]:
        px[sx, sy] = WHITE
        for ox, oy in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            px[sx + ox, sy + oy] = gold_spec
    px[18, 6] = gold_spec

    return im


def generate_jiulian_fx_sprites() -> dict:
    """
    Generate 1:1 pixel Lotus Lamp trigger FX sprites for 九莲宝灯:
    - fx_jiulian_lamp_1.png (22x22): Tier 1 floating radiant lotus lamp
    - fx_jiulian_lamp_mini.png (14x14): Tier 2 miniature glowing lotus lamp (9 arranged in an arc!)
    """
    fx_ink = (16, 12, 28, 255)
    gold_spec = (255, 252, 214, 255)
    gold_hi = (253, 224, 108, 255)
    orange = (250, 148, 56, 255)
    pink_hi = (255, 186, 214, 255)
    pink_mid = (242, 102, 152, 255)
    red_mid = (206, 36, 54, 255)
    jade_hi = (96, 232, 162, 255)
    jade_mid = (32, 168, 104, 255)

    # Tier 1: crisp 22x22 lotus lamp
    im1 = Image.new("RGBA", (22, 22), CLEAR)
    p1 = im1.load()
    flame1 = {(10, 3), (11, 3), (9, 4), (10, 4), (11, 4), (12, 4), (9, 5), (10, 5), (11, 5), (12, 5), (9, 6), (10, 6), (11, 6), (12, 6), (10, 7), (11, 7)}
    petal1 = set()
    p1_art = [
        "..XX....XX....XX..",
        ".XXXX..XXXX..XXXX.",
        "XXXXXXXXXXXXXXXXXX",
        ".XXXXXXXXXXXXXXXX.",
        "..XXXXXXXXXXXXXX..",
        "....XXXXXXXXXX....",
    ]
    for r, row in enumerate(p1_art):
        for c, ch in enumerate(row):
            if ch == "X":
                petal1.add((2 + c, 8 + r))
    leaf1 = set()
    for x in range(3, 19):
        leaf1.add((x, 14))
    for x in range(5, 17):
        leaf1.add((x, 15))
    for x in range(7, 15):
        leaf1.add((x, 16))
        leaf1.add((x, 17))
    all1 = flame1 | petal1 | leaf1
    for x, y in all1:
        for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            if (x + ox, y + oy) not in all1 and 0 <= x + ox < 22 and 0 <= y + oy < 22:
                p1[x + ox, y + oy] = fx_ink
    for x, y in leaf1:
        p1[x, y] = gold_hi if y >= 16 else (jade_hi if y == 14 else jade_mid)
    for x, y in petal1:
        p1[x, y] = pink_hi if (x, y - 1) not in petal1 else (pink_mid if y <= 10 else red_mid)
    for x, y in flame1:
        p1[x, y] = WHITE if (10 <= x <= 11 and 4 <= y <= 5) else (gold_spec if y <= 6 else orange)

    # Tier 2: mini 14x14 glowing lotus lamp (used ×9 in an arc!)
    im2 = Image.new("RGBA", (14, 14), CLEAR)
    p2 = im2.load()
    f2 = {(6, 2), (7, 2), (5, 3), (6, 3), (7, 3), (8, 3), (6, 4), (7, 4)}
    pt2 = set()
    for y, x0, x1 in [(5, 3, 10), (6, 2, 11), (7, 2, 11), (8, 3, 10), (9, 4, 9)]:
        for x in range(x0, x1 + 1):
            pt2.add((x, y))
    lf2 = {(4, 10), (5, 10), (6, 10), (7, 10), (8, 10), (9, 10), (5, 11), (6, 11), (7, 11), (8, 11)}
    all2 = f2 | pt2 | lf2
    for x, y in all2:
        for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            if (x + ox, y + oy) not in all2 and 0 <= x + ox < 14 and 0 <= y + oy < 14:
                p2[x + ox, y + oy] = fx_ink
    for x, y in lf2:
        p2[x, y] = gold_hi if y == 11 else jade_hi
    for x, y in pt2:
        p2[x, y] = pink_hi if y <= 6 else (pink_mid if y == 7 else red_mid)
    for x, y in f2:
        p2[x, y] = WHITE if (6 <= x <= 7 and y == 3) else gold_spec

    return {
        "fx_jiulian_lamp_1.png": im1,
        "fx_jiulian_lamp_mini.png": im2,
    }


def draw_gangshangkaihua() -> Image.Image:
    """
    Stage 2 Mythic Card #6: 杠上开花 (Plan A Refined: Straight 3-Segment Bamboo + Scattered Blossoms)
    - Perfectly straight vertical 3-segment waist-tapered emerald bamboo stalk with protruding node collars
    - Slender pointed bamboo leaves sprouting naturally
    - Three blossoms naturally scattered across different heights & sides of the bamboo stalk
    """
    im = Image.new("RGBA", (W, H), CLEAR)
    px = im.load()

    gold_spec = (255, 252, 214, 255)
    gold_hi = (253, 224, 108, 255)
    gold_mid = (228, 168, 44, 255)
    red_hi = (248, 88, 104, 255)
    red_mid = (212, 38, 56, 255)
    red_dk = (138, 22, 44, 255)
    pink_hi = (255, 186, 214, 255)
    pink_mid = (244, 112, 162, 255)
    b_pale = (196, 250, 152, 255)
    b_hi = (94, 214, 114, 255)
    b_mid = (32, 148, 78, 255)
    b_dk = (16, 86, 52, 255)

    for cx0, cy0, sx, sy in [(2, 3, 1, 1), (33, 3, -1, 1), (2, 43, 1, -1), (33, 43, -1, -1)]:
        for i in range(5):
            px[cx0 + sx * i, cy0] = gold_spec if i < 2 else gold_mid
            px[cx0, cy0 + sy * i] = gold_spec if i < 2 else gold_mid
        px[cx0 + sx * 2, cy0 + sy * 2] = gold_hi

    # 1. Perfectly straight vertical 3-segment bamboo stalk centered at cx=18, y=8..40
    cx = 18
    bamboo = set()
    for y in range(8, 41):
        if y in (16, 27, 38):
            for dx in range(-3, 4):
                bamboo.add((cx + dx, y))
        elif y in (15, 17, 26, 28, 37, 39, 8, 9, 40):
            for dx in range(-2, 3):
                bamboo.add((cx + dx, y))
        else:
            for dx in range(-2, 2):
                bamboo.add((cx + dx, y))

    # Slender pointed bamboo leaves naturally balancing the 3 scattered flowers
    leaves = {
        # Right mid-lower node leaves (y=27, pointing right & down-right)
        (22, 27), (23, 26), (24, 25), (25, 25), (26, 24), (24, 26), (25, 26),
        (22, 28), (23, 29), (24, 29), (25, 30), (26, 31), (24, 30),
        # Left upper-mid slender leaf (y=17, pointing left-down)
        (14, 17), (13, 17), (12, 18), (11, 18), (10, 19), (12, 19),
        # Right top tiny bamboo leaf (y=10, pointing up-right)
        (21, 10), (22, 9), (23, 9), (24, 8), (22, 10),
    }

    all_b = bamboo | leaves
    for x, y in all_b:
        for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            if (x + ox, y + oy) not in all_b and 0 <= x + ox < W and 0 <= y + oy < H:
                px[x + ox, y + oy] = INK

    for x, y in bamboo:
        dx = x - cx
        if y in (16, 27, 38):
            px[x, y] = b_pale if dx <= 0 else (b_hi if dx == 1 else b_dk)
        elif y in (17, 28, 39):
            px[x, y] = b_mid if dx <= -1 else b_dk
        elif y == 8:
            px[x, y] = b_pale
        else:
            if dx == -2:
                px[x, y] = b_pale
            elif dx == -1:
                px[x, y] = b_hi
            elif dx == 0:
                px[x, y] = b_mid
            else:
                px[x, y] = b_dk

    for x, y in leaves:
        px[x, y] = b_pale if y in (9, 17, 25) else (b_hi if y <= 27 else b_mid)

    def put_blossom(bcx, bcy, big=False, pink=False):
        if big:
            petals = [
                (0, -3), (-1, -3), (1, -3), (0, -2), (-1, -2), (1, -2),
                (-3, -1), (-2, -1), (-3, 0), (-2, 0), (-2, 1),
                (3, -1), (2, -1), (3, 0), (2, 0), (2, 1),
                (-2, 2), (-1, 2), (-2, 3), (-1, 3),
                (2, 2), (1, 2), (2, 3), (1, 3),
                (0, -1), (-1, 0), (1, 0), (0, 1), (0, 0),
            ]
        else:
            petals = [
                (0, -2), (-1, -2), (1, -2),
                (-2, -1), (-2, 0), (-1, -1), (-1, 0),
                (2, -1), (2, 0), (1, -1), (1, 0),
                (-1, 1), (-1, 2), (0, 1),
                (1, 1), (1, 2), (0, -1), (0, 0),
            ]
        pset = set(petals)
        for dx, dy in pset:
            for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                if (dx + ox, dy + oy) not in pset:
                    xx, yy = bcx + dx + ox, bcy + dy + oy
                    if 0 <= xx < W and 0 <= yy < H:
                        px[xx, yy] = INK
        c_hi = pink_hi if pink else red_hi
        c_mid = pink_mid if pink else red_mid
        c_dk = red_mid if pink else red_dk
        for dx, dy in pset:
            xx, yy = bcx + dx, bcy + dy
            if 0 <= xx < W and 0 <= yy < H:
                if abs(dx) + abs(dy) <= 1 and (big or (dx == 0 and dy == 0)):
                    px[xx, yy] = WHITE if (dx == 0 and dy == 0 and big) else (gold_spec if (dx == 0 and dy == 0) else gold_hi)
                elif dy <= -2 or dx <= -2:
                    px[xx, yy] = c_hi
                elif dy >= 2:
                    px[xx, yy] = c_dk
                else:
                    px[xx, yy] = c_mid

    # 3 blossoms naturally scattered at distinct heights & sides of the straight bamboo!
    put_blossom(14, 10, big=False, pink=True)   # top-left pink blossom
    put_blossom(24, 16, big=True, pink=False)   # upper-right main crimson blossom
    put_blossom(12, 27, big=False, pink=False)  # lower-left crimson blossom

    px[9, 13] = pink_hi
    px[27, 22] = red_hi
    px[26, 11] = gold_spec

    return im


def generate_gang_fx_sprites() -> dict:
    """
    Generate 1:1 pixel trigger FX sprites for 杠上开花:
    - fx_gang_petal.png (8x8): crisp crimson-pink plum petal for Tier 1 lightweight flutter
    - fx_gang_blossom.png (18x18): radiant big crimson-gold plum blossom for Tier 2 (every 3rd bonus!)
    """
    fx_ink = (16, 12, 28, 255)
    gold_spec = (255, 252, 214, 255)
    gold_hi = (253, 224, 108, 255)
    red_hi = (248, 88, 104, 255)
    red_mid = (212, 38, 56, 255)
    pink_hi = (255, 186, 214, 255)

    # 1. Crisp petal (8x8)
    p_im = Image.new("RGBA", (8, 8), CLEAR)
    ppx = p_im.load()
    p_pts = {(3, 2), (4, 2), (2, 3), (3, 3), (4, 3), (5, 3), (2, 4), (3, 4), (4, 4), (3, 5)}
    for x, y in p_pts:
        for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            if (x + ox, y + oy) not in p_pts:
                ppx[x + ox, y + oy] = fx_ink
    for x, y in p_pts:
        ppx[x, y] = pink_hi if y <= 2 else (red_hi if y <= 3 else red_mid)

    # 2. Radiant big 5-petal plum blossom (18x18, uniform bold outline)
    b_im = Image.new("RGBA", (18, 18), CLEAR)
    bpx = b_im.load()
    cx, cy = 9, 9
    b_pts = set()
    # 5 round petals arranged at 72° intervals around (9,9)
    for i in range(5):
        ang = -math.pi / 2 + i * (2 * math.pi / 5.0)
        pcx = cx + math.cos(ang) * 4.0
        pcy = cy + math.sin(ang) * 4.0
        for y in range(1, 17):
            for x in range(1, 17):
                if math.hypot(x - pcx, y - pcy) <= 3.1:
                    b_pts.add((x, y))
    for y in range(6, 13):
        for x in range(6, 13):
            if math.hypot(x - cx, y - cy) <= 2.6:
                b_pts.add((x, y))
    for x, y in b_pts:
        for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            if (x + ox, y + oy) not in b_pts and 0 <= x + ox < 18 and 0 <= y + oy < 18:
                bpx[x + ox, y + oy] = fx_ink
    for x, y in b_pts:
        d = math.hypot(x - cx, y - cy)
        if d <= 1.5:
            bpx[x, y] = WHITE if d <= 0.8 else gold_spec
        elif d <= 2.7:
            bpx[x, y] = gold_hi
        elif y < cy - 2 or x < cx - 2:
            bpx[x, y] = pink_hi if d >= 5.5 else red_hi
        else:
            bpx[x, y] = red_mid

    return {
        "fx_gang_petal.png": p_im,
        "fx_gang_blossom.png": b_im,
    }


def draw_shibaluohan() -> Image.Image:
    """
    Stage 2 Mythic Card #7: 十八罗汉 (Version B: True-Circle 18 Crisp Golden Mala Beads)
    - Perfect true circle (r=12.0) of 18 evenly-spaced non-crowded golden beads
    - Bottom emerald jade Guru bead + compact crimson tassel
    - Subtle golden center gleam + golden filigree corners
    """
    im = Image.new("RGBA", (W, H), CLEAR)
    px = im.load()

    gold_spec = (255, 252, 214, 255)
    gold_hi = (253, 224, 108, 255)
    gold_mid = (228, 168, 44, 255)
    gold_dk = (158, 96, 22, 255)
    bronze = (118, 68, 24, 255)
    red_hi = (248, 86, 98, 255)
    red_mid = (206, 36, 54, 255)
    jade_hi = (96, 232, 162, 255)
    jade_mid = (32, 168, 104, 255)
    jade_dk = (18, 98, 66, 255)

    for cx0, cy0, sx, sy in [(2, 3, 1, 1), (33, 3, -1, 1), (2, 43, 1, -1), (33, 43, -1, -1)]:
        for i in range(5):
            px[cx0 + sx * i, cy0] = gold_spec if i < 2 else gold_mid
            px[cx0, cy0 + sy * i] = gold_spec if i < 2 else gold_mid
        px[cx0 + sx * 2, cy0 + sy * 2] = gold_hi

    cx_b, cy_b = 17.5, 22.0
    ring_r = 12.0

    cord = set()
    for deg in range(0, 360):
        rad = math.radians(deg)
        cord.add((int(round(cx_b + math.cos(rad) * ring_r)), int(round(cy_b + math.sin(rad) * ring_r))))

    beads = []
    for i in range(18):
        ang = math.pi / 2 + i * (2 * math.pi / 18.0)
        beads.append((i, int(round(cx_b + math.cos(ang) * ring_r)), int(round(cy_b + math.sin(ang) * ring_r))))

    all_pts = set(cord)
    bead_map = {}
    for i, bx, by in beads:
        if i == 0:
            for dy in range(-2, 3):
                for dx in range(-2, 3):
                    if abs(dx) + abs(dy) <= 3:
                        pt = (bx + dx, by + dy)
                        all_pts.add(pt)
                        bead_map[pt] = (i, bx, by)
        else:
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    pt = (bx + dx, by + dy)
                    all_pts.add(pt)
                    if pt not in bead_map:
                        bead_map[pt] = (i, bx, by)

    tassel = {
        (17, 37), (18, 37), (17, 38), (18, 38),
        (16, 39), (17, 39), (18, 39), (19, 39),
        (16, 40), (19, 40),
    }

    full_pts = all_pts | tassel
    for x, y in full_pts:
        for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
            if (x + ox, y + oy) not in full_pts and 0 <= x + ox < W and 0 <= y + oy < H:
                px[x + ox, y + oy] = INK

    for x, y in cord:
        px[x, y] = bronze

    for (x, y), (i, bx, by) in bead_map.items():
        dx, dy = x - bx, y - by
        if i == 0:
            if dx <= -1 and dy <= -1:
                px[x, y] = WHITE
            elif dx <= 0 and dy <= 0:
                px[x, y] = jade_hi
            elif dx >= 1 or dy >= 1:
                px[x, y] = jade_dk
            else:
                px[x, y] = jade_mid
        else:
            if dx == -1 and dy == -1:
                px[x, y] = WHITE if (i % 3 == 0) else gold_spec
            elif dx <= 0 and dy <= 0:
                px[x, y] = gold_hi
            elif dx == 1 and dy == 1:
                px[x, y] = bronze
            elif dx == 1 or dy == 1:
                px[x, y] = gold_dk
            else:
                px[x, y] = gold_mid

    for x, y in tassel:
        px[x, y] = red_hi if y <= 38 else red_mid

    px[18, 22] = WHITE
    for d in (1, 2, 3):
        c = WHITE if d == 1 else gold_spec
        for ox, oy in [(d, 0), (-d, 0), (0, d), (0, -d)]:
            px[18 + ox, 22 + oy] = c

    return im


def generate_shibaluohan_fx_sprites() -> dict:
    """
    Generate 1:1 pixel expanding golden mala bead ring sprites for 十八罗汉 (Plan 1: Expanding Zen Pulse, NO spin):
    - fx_luohan_ring_1.png (40x40): Tier 1 single ring of 18 luminous golden beads
    - fx_luohan_ring_2.png (48x48): Tier 2 double concentric golden bead array + radiant 8-point zen star!
    """
    fx_ink = (20, 14, 30, 235)
    gold_spec = (255, 252, 214, 255)
    gold_hi = (253, 224, 108, 255)
    gold_mid = (228, 168, 44, 255)
    jade_hi = (96, 232, 162, 255)

    def draw_ring_img(sz: int, radii: list, with_star: bool) -> Image.Image:
        im = Image.new("RGBA", (sz, sz), CLEAR)
        px = im.load()
        c = sz / 2.0 - 0.5
        bead_centers = []
        for r_idx, (rad, count) in enumerate(radii):
            for i in range(count):
                ang = math.pi / 2 + i * (2 * math.pi / count)
                bx = int(round(c + math.cos(ang) * rad))
                by = int(round(c + math.sin(ang) * rad))
                bead_centers.append((r_idx, i, bx, by))

        pts = set()
        owner = {}
        for r_idx, i, bx, by in bead_centers:
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    pt = (bx + dx, by + dy)
                    if 1 <= pt[0] < sz - 1 and 1 <= pt[1] < sz - 1:
                        pts.add(pt)
                        owner[pt] = (r_idx, i, bx, by)

        for x, y in pts:
            for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
                if (x + ox, y + oy) not in pts and 0 <= x + ox < sz and 0 <= y + oy < sz:
                    px[x + ox, y + oy] = fx_ink

        for (x, y), (r_idx, i, bx, by) in owner.items():
            dx, dy = x - bx, y - by
            is_jade = (r_idx == 0 and i == 0)
            if is_jade:
                px[x, y] = WHITE if (dx <= 0 and dy <= 0) else jade_hi
            elif dx == -1 and dy == -1:
                px[x, y] = WHITE
            elif dx <= 0 and dy <= 0:
                px[x, y] = gold_spec if r_idx == 0 else gold_hi
            else:
                px[x, y] = gold_mid

        if with_star:
            sc = sz // 2
            # Radiant 8-point white-gold Zen star at center
            for d in range(0, 7):
                col = WHITE if d <= 2 else (gold_spec if d <= 4 else gold_hi)
                for ox, oy in [(d, 0), (-d, 0), (0, d), (0, -d)]:
                    px[sc + ox, sc + oy] = col
            for d in range(1, 5):
                col = WHITE if d <= 1 else (gold_spec if d <= 2 else gold_hi)
                for ox, oy in [(d, d), (-d, d), (d, -d), (-d, -d)]:
                    px[sc + ox, sc + oy] = col

        return im

    return {
        "fx_luohan_ring_1.png": draw_ring_img(40, [(14.5, 18)], False),
        "fx_luohan_ring_2.png": draw_ring_img(48, [(19.5, 18), (11.5, 12)], True),
    }


def build_all():
    frames = {}
    for rarity in ("common", "uncommon", "rare", "epic", "legendary", "mythic", "obsidian_reserve"):
        fr = generate_3d_mahjong_frame(rarity)
        fr.save(os.path.join(OUT_DIR, f"mj_frame_{rarity}.png"))
        frames[rarity] = fr

    tiles = {}

    # 1. Wan (9 — Full 1~9 万!)
    for k, ch in [
        ("mj_wan_1", "一"),
        ("mj_wan_2", "二"),
        ("mj_wan_3", "三"),
        ("mj_wan_4", "四"),
        ("mj_wan_5", "五"),
        ("mj_wan_6", "六"),
        ("mj_wan_7", "七"),
        ("mj_wan_8", "八"),
        ("mj_wan_9", "九"),
    ]:
        tiles[k] = draw_wan(ch)

    # 2. Tiao (9 — Full 1~9 条 with Traditional Fixed Red-Accent Rules!)
    tiles["mj_tiao_1"] = draw_tiao_1()

    im = new_tile()
    draw_bamboo_stick(im, 14, 7, is_red=False)
    draw_bamboo_stick(im, 14, 28, is_red=False)
    tiles["mj_tiao_2"] = im

    im = new_tile()
    draw_bamboo_stick(im, 14, 7, is_red=False)
    draw_bamboo_stick(im, 7, 28, is_red=False)
    draw_bamboo_stick(im, 21, 28, is_red=False)
    tiles["mj_tiao_3"] = im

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
    for oy in (7, 28):
        for ox in (4, 14, 24):
            draw_bamboo_stick(im, ox, oy, is_red=False)
    tiles["mj_tiao_6"] = im

    im = new_tile()
    draw_bamboo_stick(im, 14, 2, is_red=True)
    for ox in (4, 14, 24):
        draw_bamboo_stick(im, ox, 17, is_red=False)
        draw_bamboo_stick(im, ox, 32, is_red=False)
    tiles["mj_tiao_7"] = im

    tiles["mj_tiao_8"] = draw_tiao_8()

    im = new_tile()
    for oy in (2, 17, 32):
        draw_bamboo_stick(im, 4, oy, is_red=False)
        draw_bamboo_stick(im, 14, oy, is_red=True)
        draw_bamboo_stick(im, 24, oy, is_red=False)
    tiles["mj_tiao_9"] = im

    # 3. Tong (9 — Full 1~9 筒!)
    tiles["mj_tong_1"] = draw_tong_1()

    im = new_tile()
    draw_pin(im, 13, 6, CHARCOAL, INK)
    draw_pin(im, 13, 29, GREEN, GREEN_DARK)
    tiles["mj_tong_2"] = im

    im = new_tile()
    draw_pin(im, 2, 4, CHARCOAL, INK)
    draw_pin(im, 13, 18, RED, RED_DARK)
    draw_pin(im, 24, 32, CHARCOAL, INK)
    tiles["mj_tong_3"] = im

    im = new_tile()
    draw_pin(im, 4, 7, CHARCOAL, INK)
    draw_pin(im, 21, 7, CHARCOAL, INK)
    draw_pin(im, 4, 29, CHARCOAL, INK)
    draw_pin(im, 21, 29, CHARCOAL, INK)
    tiles["mj_tong_4"] = im

    im = new_tile()
    draw_pin(im, 2, 4, CHARCOAL, INK)
    draw_pin(im, 23, 4, CHARCOAL, INK)
    draw_pin(im, 13, 18, RED, RED_DARK)
    draw_pin(im, 2, 32, CHARCOAL, INK)
    draw_pin(im, 23, 32, CHARCOAL, INK)
    tiles["mj_tong_5"] = im

    im = new_tile()
    draw_pin(im, 5, 4, GREEN, GREEN_DARK)
    draw_pin(im, 20, 4, GREEN, GREEN_DARK)
    draw_pin(im, 5, 20, RED, RED_DARK)
    draw_pin(im, 20, 20, RED, RED_DARK)
    draw_pin(im, 5, 34, RED, RED_DARK)
    draw_pin(im, 20, 34, RED, RED_DARK)
    tiles["mj_tong_6"] = im

    im = new_tile()
    draw_pin(im, 1, 3, GREEN, GREEN_DARK)
    draw_pin(im, 13, 7, GREEN, GREEN_DARK)
    draw_pin(im, 25, 11, GREEN, GREEN_DARK)
    draw_pin(im, 5, 22, RED, RED_DARK)
    draw_pin(im, 20, 22, RED, RED_DARK)
    draw_pin(im, 5, 35, RED, RED_DARK)
    draw_pin(im, 20, 35, RED, RED_DARK)
    tiles["mj_tong_7"] = im

    im = new_tile()
    for oy in (3, 14, 25, 36):
        draw_pin_sm(im, 6, oy, CHARCOAL, INK)
        draw_pin_sm(im, 21, oy, CHARCOAL, INK)
    tiles["mj_tong_8"] = im

    im = new_tile()
    for ox in (1, 13, 25):
        draw_pin(im, ox, 4, CHARCOAL, INK)
        draw_pin(im, ox, 18, RED, RED_DARK)
        draw_pin(im, ox, 32, CHARCOAL, INK)
    tiles["mj_tong_9"] = im

    # 4. Honors (7)
    tiles["mj_east"] = draw_honor("東", CHARCOAL, INK)
    tiles["mj_south"] = draw_honor("南", CHARCOAL, INK)
    tiles["mj_west"] = draw_honor("西", CHARCOAL, INK)
    tiles["mj_north"] = draw_honor("北", CHARCOAL, INK)
    tiles["mj_zhong"] = draw_honor("中", RED, RED_DARK)
    tiles["mj_fa"] = draw_honor("發", GREEN, GREEN_DARK)
    tiles["mj_bai"] = draw_bai()

    # 5. Stage 2 Gold Card #1: 赤宝牌 (Compact Red 5-Bamboo shifted +1px down for golden centering!)
    red_dora_tiao5 = new_tile()
    draw_bamboo_stick(red_dora_tiao5, 6, 5, is_red=True)
    draw_bamboo_stick(red_dora_tiao5, 23, 5, is_red=True)
    draw_bamboo_stick(red_dora_tiao5, 14, 16, is_red=True)
    draw_bamboo_stick(red_dora_tiao5, 6, 27, is_red=True)
    draw_bamboo_stick(red_dora_tiao5, 23, 27, is_red=True)
    red_dora_tiao5.save(os.path.join(OUT_DIR, "mj_red_dora.png"))

    # Render 6x preview of 赤宝牌 (红五条) on the Pure-Gold 3D Mahjong frame
    rd_pad = 8
    rd_sheet = Image.new("RGBA", (FW + 2 * rd_pad, FH + 2 * rd_pad), (21, 71, 58, 255))
    card = frames["legendary"].copy()
    card.alpha_composite(red_dora_tiao5, (6, 2))
    rd_sheet.alpha_composite(card, (rd_pad, rd_pad))
    rd_preview_path = "/Users/dudu/.gemini/antigravity/brain/43616d72-3593-4476-a23c-f2d167508660/red_dora_preview_6x.png"
    rd_sheet.resize((rd_sheet.width * 6, rd_sheet.height * 6), Image.Resampling.NEAREST).save(rd_preview_path)

    # 6. Stage 2 Gold Card #2: 东庄令牌 & #3: 门前清
    east_token = draw_east_token()
    east_token.save(os.path.join(OUT_DIR, "mj_east_token.png"))

    menqianqing = draw_menqianqing()
    menqianqing.save(os.path.join(OUT_DIR, "mj_menqianqing.png"))

    riichi_stick = draw_riichi_stick()
    riichi_stick.save(os.path.join(OUT_DIR, "mj_riichi_stick.png"))

    auto_table = draw_auto_table()
    auto_table.save(os.path.join(OUT_DIR, "mj_auto_table.png"))

    four_seasons = draw_four_seasons()
    four_seasons.save(os.path.join(OUT_DIR, "mj_four_seasons.png"))

    # 7. Stage 2 Mythic Card #1: 天胡 (Scheme B: Inlaid Crimson-Gold Relief + Ruyi Cloud + Gold Filigree)
    tianhu = draw_tianhu()
    tianhu.save(os.path.join(OUT_DIR, "mj_tianhu.png"))

    # 8. Stage 2 Mythic Card #2: 海底捞月 (Scheme B v4: Original Smooth Crescent Moon + Lower Curling Wave)
    haidi = draw_haidi()
    haidi.save(os.path.join(OUT_DIR, "mj_haidi.png"))

    # 8b. Stage 2 Mythic #2 Trigger FX sprites (1:1 exact pixel parity with approved preview!)
    for fname, im_fx in generate_haidi_fx_sprites().items():
        im_fx.save(os.path.join(OUT_DIR, fname))

    # 9. Stage 2 Mythic Card #3: 金钩钓 (Plan B: Iconic Polished Pure-Gold Hook, zero water overlap!)
    jingoudiao = draw_jingoudiao()
    jingoudiao.save(os.path.join(OUT_DIR, "mj_jingoudiao.png"))
    for fname, im_fx in generate_jingoudiao_fx_sprites().items():
        im_fx.save(os.path.join(OUT_DIR, fname))

    # 10. Stage 2 Mythic Card #4: 十三幺 (Plan 3: Frameless White-Gold '幺' + 13 Orbiting Suit-Colored Stars)
    shisanyao = draw_shisanyao()
    shisanyao.save(os.path.join(OUT_DIR, "mj_shisanyao.png"))
    for fname, im_fx in generate_shisanyao_fx_sprites().items():
        im_fx.save(os.path.join(OUT_DIR, fname))

    # 11. Stage 2 Mythic Card #5: 九莲宝灯 (Plan A: Blooming Lotus Lamp + Jade Leaf Base + Radiant Flame)
    jiulian = draw_jiulian()
    jiulian.save(os.path.join(OUT_DIR, "mj_jiulian.png"))
    for fname, im_fx in generate_jiulian_fx_sprites().items():
        im_fx.save(os.path.join(OUT_DIR, fname))

    # 12. Stage 2 Mythic Card #6: 杠上开花 (Straight 3-Segment Bamboo + Naturally Scattered Blossoms!)
    gang = draw_gangshangkaihua()
    gang.save(os.path.join(OUT_DIR, "mj_gangshangkaihua.png"))
    for fname, im_fx in generate_gang_fx_sprites().items():
        im_fx.save(os.path.join(OUT_DIR, fname))

    # 13. Stage 2 Mythic Card #7: 十八罗汉 (Version B: True-Circle 18 Golden Mala Beads + Jade Guru Bead)
    luohan = draw_shibaluohan()
    luohan.save(os.path.join(OUT_DIR, "mj_shibaluohan.png"))
    for fname, im_fx in generate_shibaluohan_fx_sprites().items():
        im_fx.save(os.path.join(OUT_DIR, fname))

    et_pad = 8
    et_sheet = Image.new("RGBA", (FW + 2 * et_pad, FH + 2 * et_pad), (21, 71, 58, 255))
    et_card = frames["legendary"].copy()
    et_card.alpha_composite(east_token, (6, 2))
    et_sheet.alpha_composite(et_card, (et_pad, et_pad))
    et_preview_path = "/Users/dudu/.gemini/antigravity/brain/43616d72-3593-4476-a23c-f2d167508660/east_token_preview_6x.png"
    et_sheet.resize((et_sheet.width * 6, et_sheet.height * 6), Image.Resampling.NEAREST).save(et_preview_path)

    for k, img in tiles.items():
        img.save(os.path.join(OUT_DIR, f"{k}.png"))

    rarity_lookup = {
        "mj_wan_1": "rare", "mj_wan_9": "rare",
        "mj_tiao_1": "rare", "mj_tiao_9": "rare",
        "mj_tong_1": "rare", "mj_tong_9": "rare",
        "mj_wan_5": "uncommon", "mj_wan_6": "uncommon", "mj_wan_7": "uncommon",
        "mj_tiao_5": "uncommon", "mj_tiao_6": "uncommon", "mj_tiao_7": "uncommon",
        "mj_tong_5": "uncommon", "mj_tong_6": "uncommon", "mj_tong_7": "uncommon",
        "mj_east": "epic", "mj_south": "epic", "mj_west": "epic", "mj_north": "epic",
        "mj_zhong": "epic", "mj_fa": "epic", "mj_bai": "epic",
    }

    order = [
        "mj_wan_1", "mj_wan_2", "mj_wan_3", "mj_wan_4", "mj_wan_5", "mj_wan_6", "mj_wan_7", "mj_wan_8", "mj_wan_9",
        "mj_tiao_1", "mj_tiao_2", "mj_tiao_3", "mj_tiao_4", "mj_tiao_5", "mj_tiao_6", "mj_tiao_7", "mj_tiao_8", "mj_tiao_9",
        "mj_tong_1", "mj_tong_2", "mj_tong_3", "mj_tong_4", "mj_tong_5", "mj_tong_6", "mj_tong_7", "mj_tong_8", "mj_tong_9",
        "mj_east", "mj_south", "mj_west", "mj_north", "mj_zhong", "mj_fa", "mj_bai",
    ]
    cols = 9
    rows_n = math.ceil(len(order) / cols)
    pad = 6
    sheet = Image.new("RGBA", (cols * (FW + pad) + pad, rows_n * (FH + pad) + pad), (21, 71, 58, 255))
    for idx, k in enumerate(order):
        r, c = divmod(idx, cols)
        rar = rarity_lookup.get(k, "common")
        fr = frames[rar].copy()
        fr.alpha_composite(tiles[k], (6, 2))
        sheet.alpha_composite(fr, (pad + c * (FW + pad), pad + r * (FH + pad)))

    sheet.resize((sheet.width * 4, sheet.height * 4), Image.Resampling.NEAREST).save(PREVIEW_PATH)
    print(f"Generated 4 3D Mahjong frames + full {len(tiles)} traditional tiles -> {PREVIEW_PATH}")


if __name__ == "__main__":
    build_all()
