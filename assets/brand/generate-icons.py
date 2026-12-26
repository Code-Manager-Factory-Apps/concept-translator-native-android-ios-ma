#!/usr/bin/env python3
"""Render the original Concept Translator mark into platform icon formats."""
from pathlib import Path
import struct
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "src-tauri" / "icons"
WEB = ROOT / "public"
OUT.mkdir(parents=True, exist_ok=True)
WEB.mkdir(parents=True, exist_ok=True)

def icon(size: int) -> Image.Image:
    scale = 4
    n = size * scale
    im = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    def box(coords, radius, fill):
        d.rounded_rectangle(tuple(int(v * scale) for v in coords), radius=int(radius * scale), fill=fill)
    box((16,16,496,496),112,(30,43,99,255))
    d.ellipse((346*scale,68*scale,434*scale,156*scale), fill=(247,184,68,43))
    box((108,92,372,284),40,(247,184,68,255))
    d.polygon([(214*scale,284*scale),(262*scale,244*scale),(262*scale,284*scale)], fill=(247,184,68,255))
    for y,x2 in [(158,304),(190,260)]:
        d.rounded_rectangle((140*scale,(y-7)*scale,x2*scale,(y+7)*scale), radius=7*scale, fill=(37,51,109,255))
    box((114,264,408,420),42,(242,245,255,255))
    d.polygon([(264*scale,420*scale),(311*scale,459*scale),(311*scale,420*scale)], fill=(242,245,255,255))
    for y,x2 in [(310,318),(342,281)]:
        d.rounded_rectangle((165*scale,(y-7)*scale,x2*scale,(y+7)*scale), radius=7*scale, fill=(56,72,135,255))
    # Small four-point idea spark.
    d.polygon([(355,315),(363,331),(380,333),(368,344),(371,361),(355,352),(340,361),(343,344),(331,333),(348,331)], fill=(242,169,40,255))
    return im.resize((size,size), Image.Resampling.LANCZOS)

def png(size, path):
    icon(size).save(path, format="PNG", optimize=True)

for size, name in [(32,"32x32.png"),(128,"128x128.png"),(256,"128x128@2x.png"),(512,"icon.png"),(512,"icon-512.png")]:
    png(size, OUT / name)
for size in (16,32,48,64,128,256):
    png(size, OUT / f"{size}x{size}.png")
png(180, WEB / "apple-touch-icon.png")
png(192, WEB / "icon-192.png")
png(512, WEB / "icon-512.png")
png(32, WEB / "favicon-32.png")

# ICO directory with embedded PNG payloads, supported by current Windows shells.
ico_sizes = [16,32,48,64,128,256]
payloads = [icon(s).save for s in []]
png_bytes = []
import io
for s in ico_sizes:
    buf = io.BytesIO(); icon(s).save(buf, format="PNG", optimize=True); png_bytes.append(buf.getvalue())
offset = 6 + 16 * len(ico_sizes)
entries = []
for s, data in zip(ico_sizes, png_bytes):
    entries.append(struct.pack("<BBBBHHII", 0 if s == 256 else s, 0 if s == 256 else s, 0, 0, 1, 32, len(data), offset))
    offset += len(data)
(OUT / "icon.ico").write_bytes(struct.pack("<HHH",0,1,len(ico_sizes)) + b"".join(entries) + b"".join(png_bytes))

# ICNS image elements contain standard PNG payloads.
types = {16:"icp4",32:"icp5",64:"icp6",128:"ic07",256:"ic08",512:"ic09"}
chunks = []
for s, kind in types.items():
    buf = io.BytesIO(); icon(s).save(buf, format="PNG", optimize=True)
    data = buf.getvalue(); chunks.append(kind.encode("ascii") + struct.pack(">I",len(data)+8) + data)
body = b"".join(chunks)
(OUT / "icon.icns").write_bytes(b"icns" + struct.pack(">I",len(body)+8) + body)

print(f"Generated platform icons in {OUT} and web icons in {WEB}")
