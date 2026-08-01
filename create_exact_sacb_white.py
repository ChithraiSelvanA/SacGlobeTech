import math
from PIL import Image, ImageDraw

w, h = 1200, 720
scale = 2
W, H = w * scale, h * scale

img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
draw = ImageDraw.Draw(img)

white = (255, 255, 255, 255)

cx, cy = W // 2, H // 2
rx, ry = int(W * 0.46), int(H * 0.43)
oval_stroke = int(36 * scale)
line_stroke = int(24 * scale)

draw.ellipse([cx - rx, cy - ry, cx + rx, cy + ry], outline=white, width=oval_stroke)

s_points = [
    (420, 440), (820, 440),
    (820, 560), (560, 560),
    (560, 680), (820, 680),
    (820, 1000), (420, 1000),
    (420, 880), (680, 880),
    (680, 760), (420, 760),
    (420, 440)
]

a_left_base = (880, 1000)
a_apex = (1200, 440)
a_right_base = (1520, 1000)

c_points = [
    (1980, 440), (1580, 440),
    (1580, 1000), (1980, 1000),
    (1980, 880), (1700, 880),
    (1700, 560), (1980, 560),
    (1980, 440)
]

for i in range(len(s_points) - 1):
    draw.line([s_points[i], s_points[i+1]], fill=white, width=line_stroke)

draw.line([a_left_base, a_apex], fill=white, width=line_stroke)
draw.line([a_apex, a_right_base], fill=white, width=line_stroke)
draw.line([(960, 1000), (1200, 640)], fill=white, width=line_stroke)
draw.line([(1000, 840), (1400, 840)], fill=white, width=line_stroke)

for i in range(len(c_points) - 1):
    draw.line([c_points[i], c_points[i+1]], fill=white, width=line_stroke)

img_res = img.resize((w, h), Image.Resampling.LANCZOS)
img_res.save("/Users/chithraiselvan/projects/sac/tech/public/sac-logo-white.png")
print("Saved exact white PNG")
