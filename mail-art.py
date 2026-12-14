"""Animated header for the studio's notification email.
A night road: a rose light trail races through, then the headline lands.
Writes studio/mail/arrive.gif (shown at 600x200 in the email)."""
import math, os, random
from PIL import Image, ImageChops, ImageDraw, ImageFont, ImageFilter

W, H, S = 900, 300, 2          # draw at 2x then downsample for clean edges
BG = (7, 7, 13); INK = (236, 234, 245); MUTE = (163, 160, 184)
ROSE = (255, 157, 180); VIOLET = (165, 147, 255); MOON = (242, 223, 164)
FONT = "C:/Windows/Fonts/bahnschrift.ttf"; MONO = "C:/Windows/Fonts/consola.ttf"
OUT = os.path.join(os.path.dirname(__file__), "studio", "mail", "arrive.gif")


def font(size, style="Bold"):
    f = ImageFont.truetype(FONT, size * S)
    try:
        f.set_variation_by_name(style)
    except Exception:
        pass
    return f


def ease(t):  # easeOutCubic
    t = max(0.0, min(1.0, t)); return 1 - (1 - t) ** 3


random.seed(7)
stars = [(random.random() * W, random.random() * H * .55, random.random()) for _ in range(70)]
N = 36  # frames


def frame(i):
    t = i / N
    im = Image.new("RGB", (W * S, H * S), BG)
    glow = Image.new("RGB", (W * S, H * S), (0, 0, 0))
    d = ImageDraw.Draw(im); g = ImageDraw.Draw(glow)

    # stars twinkle
    for x, y, p in stars:
        a = .35 + .65 * (.5 + .5 * math.sin((t + p) * math.tau * 2))
        c = tuple(int(BG[k] + (INK[k] - BG[k]) * a * .7) for k in range(3))
        r = S * (1 if p < .8 else 1.6)
        d.ellipse([x * S - r, y * S - r, x * S + r, y * S + r], fill=c)

    # moon
    mx, my = W * .86, H * .2
    g.ellipse([(mx - 34) * S, (my - 34) * S, (mx + 34) * S, (my + 34) * S], fill=(60, 54, 36))
    d.ellipse([(mx - 15) * S, (my - 15) * S, (mx + 15) * S, (my + 15) * S], fill=MOON)

    # horizon + road in perspective
    hy = H * .62
    d.line([(0, hy * S), (W * S, hy * S)], fill=(28, 26, 44), width=S)
    vx = W * .5
    for side in (-1, 1):
        d.line([(vx * S, hy * S), ((vx + side * W * .9) * S, H * S)], fill=(40, 37, 62), width=S * 2)
    # dashed centre line scrolling toward the viewer
    for k in range(8):
        u = ((k / 8) + t * 2) % 1
        z0, z1 = u ** 2, min(1, (u + .05) ** 2)
        y0, y1 = hy + (H - hy) * z0, hy + (H - hy) * z1
        w0, w1 = 1 + 5 * z0, 1 + 5 * z1
        d.polygon([((vx - w0) * S, y0 * S), ((vx + w0) * S, y0 * S), ((vx + w1) * S, y1 * S), ((vx - w1) * S, y1 * S)], fill=MOON if z1 > .05 else (90, 84, 60))

    # the light trail: two passes, rose then violet
    for col, start, yy in ((ROSE, 0.0, .78), (VIOLET, .18, .70)):
        p = (t - start) / .55
        if 0 < p < 1.25:
            head = -.2 + 1.5 * ease(p)
            tail = max(-.2, head - .55)
            y = H * yy
            for wdt, cc in ((14, tuple(int(c * .5) for c in col)), (4, col)):
                g.line([(tail * W * S, y * S), (head * W * S, y * S)], fill=cc, width=wdt * S)
            d.line([(tail * W * S, y * S), (head * W * S, y * S)], fill=col, width=2 * S)
            d.ellipse([(head * W - 4) * S, (y - 4) * S, (head * W + 4) * S, (y + 4) * S], fill=(255, 255, 255))

    glow = glow.filter(ImageFilter.GaussianBlur(14 * S))
    im = ImageChops.add(im, glow)
    d = ImageDraw.Draw(im)

    # headline lands after the first trail
    q = ease((t - .28) / .3)
    if q > 0:
        off = (1 - q) * 26
        col = tuple(int(BG[k] + (INK[k] - BG[k]) * q) for k in range(3))
        d.text((44 * S, (70 + off) * S), "NEW BRIEF", font=font(76, "Bold Condensed"), fill=col)
        acc = tuple(int(BG[k] + (ROSE[k] - BG[k]) * q) for k in range(3))
        d.text((48 * S, (160 + off) * S), "JUST ARRIVED  ·  MIDNIGHTGHOST.SHOP", font=ImageFont.truetype(MONO, 15 * S), fill=acc)
    # blinking live dot
    if q > .9 and (i // 4) % 2 == 0:
        d.ellipse([28 * S, 104 * S, 36 * S, 112 * S], fill=ROSE)

    return im.resize((W, H), Image.LANCZOS)


frames = [frame(i) for i in range(N)]
# hold the finished frame a little longer
pal = frames[N // 2].quantize(colors=128, method=Image.Quantize.MEDIANCUT)
q = [f.quantize(palette=pal, dither=Image.Dither.NONE) for f in frames]
os.makedirs(os.path.dirname(OUT), exist_ok=True)
durs = [70] * N; durs[-1] = 1600
q[0].save(OUT, save_all=True, append_images=q[1:], duration=durs, loop=0, optimize=True, disposal=1)
frames[-1].save(OUT.replace(".gif", ".png"))
print(OUT, os.path.getsize(OUT) // 1024, "KB")
