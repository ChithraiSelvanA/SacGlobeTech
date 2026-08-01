import math
from PIL import Image, ImageDraw

w, h = 1000, 600
scale = 2
W, H = w * scale, h * scale

# Transparent PNG
img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)

# Center and radii
cx, cy = W // 2, H // 2
rx, ry = int(W * 0.45), int(H * 0.43)
stroke_oval = int(24 * scale)
stroke_text = int(22 * scale)

# Draw Oval
draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], outline=(0, 0, 0, 255), width=stroke_oval)

# S
s_left, s_right = 260, 520
s_top, s_mid, s_bot = 200, 375, 550

draw.line([(s_right, s_top), (s_left + 60, s_top)], fill=(0, 0, 0, 255), width=stroke_text)
draw.arc([s_left, s_top, s_left + 120, s_mid], 90, 270, fill=(0, 0, 0, 255), width=stroke_text)
draw.line([(s_left + 60, s_mid), (s_right - 60, s_mid)], fill=(0, 0, 0, 255), width=stroke_text)
draw.arc([s_right - 120, s_mid, s_right, s_bot], 270, 90, fill=(0, 0, 0, 255), width=stroke_text)
draw.line([(s_right - 60, s_bot), (s_left, s_bot)], fill=(0, 0, 0, 255), width=stroke_text)

# A
a_apex_x, a_apex_y = 1000, 175
a_left_x, a_right_x = 670, 1330
a_base_y = 550

draw.line([(a_left_x, a_base_y), (a_apex_x, a_apex_y)], fill=(0, 0, 0, 255), width=stroke_text)
draw.line([(a_apex_x, a_apex_y), (a_right_x, a_base_y)], fill=(0, 0, 0, 255), width=stroke_text)
# A inner parallel stroke
draw.line([(a_left_x + 70, a_base_y), (a_apex_x, a_apex_y + 110)], fill=(0, 0, 0, 255), width=int(stroke_text * 0.7))
# A Crossbar
draw.line([(730, 440), (1270, 440)], fill=(0, 0, 0, 255), width=stroke_text)

# C
c_left, c_right = 1480, 1740
c_top, c_bot = 200, 550

draw.line([(c_right, c_top), (c_left + 60, c_top)], fill=(0, 0, 0, 255), width=stroke_text)
draw.arc([c_left, c_top, c_left + 140, c_bot], 90, 270, fill=(0, 0, 0, 255), width=stroke_text)
draw.line([(c_left + 60, c_bot), (c_right, c_bot)], fill=(0, 0, 0, 255), width=stroke_text)

img_res = img.resize((w, h), Image.Resampling.LANCZOS)
img_res.save("/Users/chithraiselvan/projects/sac/tech/public/sac-logo.png")
print("Saved /Users/chithraiselvan/projects/sac/tech/public/sac-logo.png")
