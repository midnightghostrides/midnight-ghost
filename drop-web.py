"""Drop 01 web images: product shots (4:5) and lookbook photos (2:3) as WebP in two sizes.
Sources: portfolio/merch (640x800 product renders) and merch/black-white, merch/game (model photos).
Writes studio/drop/<name>-s.webp and <name>-m.webp. Run before site.py when sources change."""
import pathlib
from PIL import Image

HERE = pathlib.Path(__file__).parent
SRC_P = HERE / "merch"
BRAND = HERE.parent / "merch"
OUT = HERE / "studio" / "drop"; OUT.mkdir(parents=True, exist_ok=True)

LOOK = {  # lookbook name -> source photo
    "look-hoodie-black-m": BRAND / "black-white" / "model_hoodie_black_man.jpg",
    "look-hoodie-white-w": BRAND / "black-white" / "model_hoodie_white_woman.jpg",
    "look-ride-hoodie-w": BRAND / "game" / "game_hoodie_black.jpg",
    "look-hoodie-black-w": BRAND / "black-white" / "model_hoodie_black_woman.jpg",
    "look-ride-tee-w": BRAND / "game" / "game_tee_white.jpg",
    "look-hoodie-white-m": BRAND / "black-white" / "model_hoodie_white_man.jpg",
}


def crop(im, ratio):                     # centre crop to width/height ratio, keeping the top (faces)
    w, h = im.size
    if w / h > ratio:
        nw = round(h * ratio); x = (w - nw) // 2; return im.crop((x, 0, x + nw, h))
    nh = round(w / ratio); y = max(0, min(h - nh, round((h - nh) * .25))); return im.crop((0, y, w, y + nh))


def save(im, name, sizes, q=80):
    total = 0
    for tag, w in sizes:
        r = im.resize((w, round(w * im.height / im.width)), Image.LANCZOS)
        p = OUT / f"{name}-{tag}.webp"; r.save(p, "WEBP", quality=q, method=6); total += p.stat().st_size
    return total


n, total = 0, 0
for f in sorted(SRC_P.glob("*.jpg")):
    if f.stem.endswith("_t"): continue
    im = crop(Image.open(f).convert("RGB"), 4 / 5)
    total += save(im, f.stem, [("s", 320), ("m", 640)]); n += 1
for name, f in LOOK.items():
    im = crop(Image.open(f).convert("RGB"), 2 / 3)
    total += save(im, name, [("s", 480), ("m", 960)], q=78); n += 1
print(n, "images,", round(total / 1024), "KB total in", OUT)
