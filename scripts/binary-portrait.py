"""Draws the hero portrait (assets/me-binary.webp) out of dark 1s and 0s.

Also writes assets/me-twinkle.webp: the same digits, all dark and bold, for the twinkle (PortraitTwinkle.vue).
If the grid changes, update the size, cols and rows in src/data/profile.js.

Dark parts of the photo get strong digits, light parts get faint ones. The background stays transparent.
The figure itself is filled with white: dark digits straight on the green hero hide the face.
Run from the project root (macOS, uses the Menlo font): python3 scripts/binary-portrait.py
Needs Pillow. Source: assets/me-cutout.webp.
"""
import random
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont, ImageOps

SRC = 'assets/me-cutout.webp'
OUT = sys.argv[1] if len(sys.argv) > 1 else 'assets/me-binary.webp'
COLS = int(sys.argv[2]) if len(sys.argv) > 2 else 96
SHADE = float(sys.argv[3]) if len(sys.argv) > 3 else 0.3  # strength of the soft shading between the digits. 0 = digits only
CELL_W, CELL_H = 14, 17  # output pixels per digit
INK = (10, 14, 13)
PAPER = (255, 255, 255)
FAINTEST = 0.12  # opacity of a digit on the lightest skin
DARKEST = 0.82  # opacity of a digit in the darkest parts. Below 1, so a twinkle shows there too
GAMMA = 1.15  # higher = lighter midtones

random.seed(10)
photo = Image.open(SRC).convert('RGBA')
rows = round(photo.height / photo.width * COLS * CELL_W / CELL_H)
size = (COLS * CELL_W, rows * CELL_H)
alpha = photo.getchannel('A')

# Flatten on mid grey so the edges do not pick up the hidden colour behind the cutout.
flat = Image.new('RGBA', photo.size, (110, 110, 110, 255))
flat.alpha_composite(photo)
grey = flat.convert('L')
# Even out the side light, so both halves of the face use the full range. Then sharpen eyes, nose and mouth.
grey = grey.filter(ImageFilter.UnsharpMask(radius=60, percent=70, threshold=0))
grey = grey.filter(ImageFilter.UnsharpMask(radius=10, percent=100, threshold=0))
grey = ImageOps.autocontrast(grey, cutoff=(4, 5), mask=alpha.point(lambda a: 255 if a > 200 else 0))
dark = grey.resize(size, Image.Resampling.LANCZOS).point(lambda v: round(255 * (1 - v / 255) ** GAMMA))

# Every digit, solid. The photo then sets how dark each part of a digit is, which keeps detail finer than one digit.
font = ImageFont.truetype('/System/Library/Fonts/Menlo.ttc', 21, index=1)
digits = Image.new('L', size, 0)
draw = ImageDraw.Draw(digits)
bold = Image.new('L', size, 0)
draw_bold = ImageDraw.Draw(bold)
cover = alpha.resize((COLS, rows), Image.Resampling.BOX)
for y in range(rows):
    for x in range(COLS):
        at, digit = ((x + 0.5) * CELL_W, (y + 0.5) * CELL_H), random.choice('01')
        draw.text(at, digit, font=font, fill=255, anchor='mm')
        if cover.getpixel((x, y)) > 250:
            draw_bold.text(at, digit, font=font, fill=255, anchor='mm', stroke_width=1)

ink = ImageChops.multiply(digits, dark.point(lambda d: round(255 * FAINTEST + d * (DARKEST - FAINTEST))))
ink = ImageChops.lighter(ink, dark.point(lambda d: round(d * SHADE)))

out = Image.new('RGB', size, PAPER)
out.paste(INK, mask=ink)
out.putalpha(alpha.resize(size, Image.Resampling.LANCZOS))
out.save(OUT, quality=45, alpha_quality=60, method=6)
sheet = Image.new('RGBA', size, INK + (0,))
sheet.putalpha(bold.point(lambda v: round(v / 51) * 51))
sheet.save(OUT.replace('binary', 'twinkle'), lossless=True, quality=100, method=6)
print(OUT, out.size, 'cols', COLS, 'rows', rows)
