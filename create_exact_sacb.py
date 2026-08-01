import math
from PIL import Image, ImageDraw

w, h = 1200, 720
scale = 2
W, H = w * scale, h * scale

# Canvas with Transparent background
img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)

# Colors
black = (0, 0, 0, 255)

# Outer Oval
cx, cy = W // 2, H // 2
rx, ry = int(W * 0.46), int(H * 0.43)
oval_stroke = int(36 * scale)
line_stroke = int(24 * scale)

draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], outline=black, width=oval_stroke)

# Letter S - Geometric Ribbon
# S bounds: x from 400 to 820, y from 440 to 1000
# S path (ribbon path)
s_points = [
    # Top bar
    (420, 440), (820, 440),
    (820, 560), (560, 560),
    (560, 680), (820, 680),
    (820, 1000), (420, 1000),
    (420, 880), (680, 880),
    (680, 760), (420, 760),
    (420, 440)
]

# Letter A - Stylized Apex with Parallel Line
# A Outer legs
a_left_base = (880, 1000)
a_apex = (1200, 440)
a_right_base = (1520, 1000)

# Letter C - Geometric Ribbon
c_points = [
    (1980, 440), (1580, 440),
    (1580, 1000), (1980, 1000),
    (1980, 880), (1700, 880),
    (1700, 560), (1980, 560),
    (1980, 440)
]

# Draw S ribbon
draw.polygon(s_points, fill=None, outline=black)
for i in range(len(s_points) - 1):
    draw.line([s_points[i], s_points[i+1]], fill=black, width=line_stroke)

# Draw A
draw.line([a_left_base, a_apex], fill=black, width=line_stroke)
draw.line([a_apex, a_right_base], fill=black, width=line_stroke)
# A parallel inner accent
draw.line([(960, 1000), (1200, 640)], fill=black, width=line_stroke)
# A crossbar
draw.line([(1000, 840), (1400, 840)], fill=black, width=line_stroke)

# Draw C ribbon
for i in range(len(c_points) - 1):
    draw.line([c_points[i], c_points[i+1]], fill=black, width=line_stroke)

img_res = img.resize((w, h), Image.Resampling.LANCZOS)
img_res.save("/Users/chithraiselvan/projects/sac/tech/public/sac-logo.png")
print("Saved exact PNG")
