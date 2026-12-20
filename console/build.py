# Builds console/index.html + console/app.js from src.html (Ghostdesk restaurant OS). The old demo dashboard lives in v1/.
# The script is moved to its own file so the page can run under a strict Content-Security-Policy (script-src 'self', no inline code).
import os, re, hashlib
H = os.path.dirname(os.path.abspath(__file__))
src = open(os.path.join(H, "src.html"), encoding="utf-8").read()
m = re.search(r"<script>\n(.*?)\n</script>", src, re.S)
assert m, "inline script not found"
js = m.group(1)
assert not re.search(r"\son[a-z]+=\"", src[:m.start()] + src[m.end():]), "inline event handler found in markup"
v = hashlib.sha256(js.encode("utf-8")).hexdigest()[:10]
open(os.path.join(H, "app.js"), "w", encoding="utf-8", newline="\n").write(js + "\n")
html = src[:m.start()] + f'<script src="/console/app.js?v={v}"></script>' + src[m.end():]
open(os.path.join(H, "index.html"), "w", encoding="utf-8", newline="\n").write(html)
sw = os.path.join(H, "sw.js"); s = open(sw, encoding="utf-8").read()
s = re.sub(r'const CACHE = "ghostdesk-shell-[^"]*";', f'const CACHE = "ghostdesk-shell-{v}";', s)
open(sw, "w", encoding="utf-8", newline="\n").write(s)
print("index.html", round(len(html) / 1024), "KB · app.js", round(len(js) / 1024), "KB · v", v)

# Copy the app into ../../ghostdesk-panel, the Vercel project served at https://panel.midnightghost.shop
import shutil
D = os.path.join(H, "..", "..", "ghostdesk-panel")
os.makedirs(os.path.join(D, "console"), exist_ok=True)
for f in ("index.html", "app.js", "sw.js", "manifest.webmanifest", "icon-192.png", "icon-512.png"): shutil.copy(os.path.join(H, f), os.path.join(D, "console", f))
shutil.copy(os.path.join(H, "..", "favicon.svg"), os.path.join(D, "favicon.svg"))
print("copied to ghostdesk-panel")
