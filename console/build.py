# console/index.html = src.html (Ghostdesk restaurant OS). The old demo dashboard lives in v1/.
import os, shutil
H = os.path.dirname(os.path.abspath(__file__))
shutil.copyfile(os.path.join(H, "src.html"), os.path.join(H, "index.html"))
print("index.html", round(os.path.getsize(os.path.join(H, "index.html")) / 1024), "KB")
