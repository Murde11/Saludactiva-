#!/usr/bin/env python3
"""
Genera las imágenes Open Graph (1200x630 PNG) y los iconos del sitio.
Requiere Pillow:  pip install pillow
Uso:  node scripts/export-og.mjs && python3 scripts/generate_og.py
Los PNG se guardan en public/assets/img/ y public/assets/img/og/.
"""
import json
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG_DIR = os.path.join(ROOT, "public", "assets", "img")
OG_DIR = os.path.join(IMG_DIR, "og")
os.makedirs(OG_DIR, exist_ok=True)

FONT_CANDIDATES_BOLD = [
    "/data/data/com.termux/files/usr/share/fonts/TTF/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
    "C:/Windows/Fonts/arialbd.ttf",
]
FONT_CANDIDATES_REGULAR = [
    "/data/data/com.termux/files/usr/share/fonts/TTF/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    "/System/Library/Fonts/Supplemental/Arial.ttf",
    "C:/Windows/Fonts/arial.ttf",
]


def first_existing(paths):
    for p in paths:
        if os.path.exists(p):
            return p
    return None


BOLD = first_existing(FONT_CANDIDATES_BOLD)
REGULAR = first_existing(FONT_CANDIDATES_REGULAR) or BOLD


def font(path, size):
    return ImageFont.truetype(path, size)


def hex2rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def mix(c1, c2, t):
    return tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3))


def gradient_bg(size, c1, c2):
    """Degradado diagonal suave entre dos colores."""
    w, h = size
    a, b = hex2rgb(c1), hex2rgb(c2)
    img = Image.new("RGB", size)
    px = img.load()
    for x in range(w):
        for y in range(0, h, 4):
            t = min(1.0, max(0.0, (x / w) * 0.62 + (y / h) * 0.38))
            col = mix(a, b, t)
            for yy in range(y, min(y + 4, h)):
                px[x, yy] = col
    return img.convert("RGBA")


def wrap_title(draw, text, fnt, max_width):
    words = text.split()
    lines, line = [], ""
    for w in words:
        test = (line + " " + w).strip()
        if draw.textlength(test, font=fnt) <= max_width or not line:
            line = test
        else:
            lines.append(line)
            line = w
    if line:
        lines.append(line)
    return lines


def draw_brand(draw, ox=0, oy=0, scale=1.0):
    """Logotipo: cuadrado redondeado verde con corazón lima y pulso."""
    s = 64 * scale
    x, y = 72 + ox, 52 + oy
    draw.rounded_rectangle([x, y, x + s, y + s], radius=int(18 * scale), fill=hex2rgb("#0f6b4f"))
    # corazón estilizado
    hx, hy = x + s * 0.5, y + s * 0.52
    r = s * 0.27
    draw.ellipse([hx - r * 1.75, hy - r * 1.25, hx - r * 0.05, hy + r * 0.35], fill=hex2rgb("#c9f26b"))
    draw.ellipse([hx + r * 0.05, hy - r * 1.25, hx + r * 1.75, hy + r * 0.35], fill=hex2rgb("#c9f26b"))
    draw.polygon([(hx - r * 1.62, hy - r * 0.25), (hx + r * 1.62, hy - r * 0.25), (hx, hy + r * 1.55)], fill=hex2rgb("#c9f26b"))
    draw.line([(hx - r * 1.2, hy), (hx - r * 0.45, hy)], fill=hex2rgb("#0b3d2e"), width=max(3, int(4 * scale)))
    draw.line([(hx - r * 0.45, hy), (hx - r * 0.1, hy - r * 0.6)], fill=hex2rgb("#0b3d2e"), width=max(3, int(4 * scale)))
    draw.line([(hx - r * 0.1, hy - r * 0.6), (hx + r * 0.3, hy + r * 0.55)], fill=hex2rgb("#0b3d2e"), width=max(3, int(4 * scale)))
    draw.line([(hx + r * 0.3, hy + r * 0.55), (hx + r * 0.62, hy)], fill=hex2rgb("#0b3d2e"), width=max(3, int(4 * scale)))
    draw.line([(hx + r * 0.62, hy), (hx + r * 1.2, hy)], fill=hex2rgb("#0b3d2e"), width=max(3, int(4 * scale)))
    draw.text((x + s + 18 * scale, y + s * 0.12), "SaludActiva", font=font(BOLD, int(38 * scale)), fill=(255, 255, 255, 255))


def make_og(slug, title, label, colors, site, out_dir):
    W, H = 1200, 630
    img = gradient_bg((W, H), colors[0], colors[1])

    # Formas decorativas
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    od.ellipse([W - 310, -170, W + 190, 330], fill=(255, 255, 255, 26))
    od.ellipse([W - 140, 330, W + 260, 730], fill=(201, 242, 107, 46))
    od.ellipse([-130, H - 170, 190, H + 150], fill=(255, 255, 255, 20))
    img = Image.alpha_composite(img, overlay)
    draw = ImageDraw.Draw(img)

    draw_brand(draw)

    # Etiqueta de categoría
    pill_font = font(BOLD, 28)
    label_txt = label.upper()
    tw = draw.textlength(label_txt, font=pill_font)
    px, py = 72, 178
    draw.rounded_rectangle([px, py, px + tw + 44, py + 54], radius=27, fill=hex2rgb("#c9f26b"))
    draw.text((px + 22, py + 11), label_txt, font=pill_font, fill=hex2rgb("#0b3d2e"))

    # Barra de acento + título (ajusta tamaño para que quepa en 4 líneas)
    max_w = W - 144
    for size in (76, 70, 64, 58, 52, 46):
        f_title = font(BOLD, size)
        lines = wrap_title(draw, title, f_title, max_w)
        line_h = int(size * 1.16)
        if len(lines) <= 4 and len(lines) * line_h <= 300:
            break
    ty = py + 54 + 44
    for i, line in enumerate(lines):
        draw.text((72, ty + i * line_h), line, font=f_title, fill=(255, 255, 255))

    # Pie
    foot_font = font(REGULAR, 28)
    draw.text((72, H - 78), f"Guía gratuita  ·  {site}", font=foot_font, fill=(214, 238, 228))
    # Mini icono calculadora a la derecha del pie
    draw.rounded_rectangle([W - 72 - 52, H - 86, W - 72, H - 44], radius=10, outline=(201, 242, 107), width=3)
    for i in range(3):
        draw.line([(W - 72 - 42 + i * 14, H - 76), (W - 72 - 42 + i * 14, H - 54)], fill=(201, 242, 107), width=3)

    path = os.path.join(out_dir, f"{slug}.png")
    img.convert("RGB").save(path, "PNG", optimize=True)
    return path


def make_icon(size, out_path, with_bg=True):
    """Icono cuadrado de la marca."""
    scale = 4
    S = size * scale
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    if with_bg:
        draw.rounded_rectangle([0, 0, S - 1, S - 1], radius=int(S * 0.28), fill=hex2rgb("#0f6b4f"))
    hx, hy, r = S * 0.5, S * 0.52, S * 0.27
    lime = hex2rgb("#c9f26b")
    draw.ellipse([hx - r * 1.75, hy - r * 1.25, hx - r * 0.05, hy + r * 0.35], fill=lime)
    draw.ellipse([hx + r * 0.05, hy - r * 1.25, hx + r * 1.75, hy + r * 0.35], fill=lime)
    draw.polygon([(hx - r * 1.62, hy - r * 0.25), (hx + r * 1.62, hy - r * 0.25), (hx, hy + r * 1.55)], fill=lime)
    w = max(3, int(S * 0.055))
    dark = hex2rgb("#0b3d2e")
    pts = [(hx - r * 1.2, hy), (hx - r * 0.45, hy), (hx - r * 0.1, hy - r * 0.6), (hx + r * 0.3, hy + r * 0.55), (hx + r * 0.62, hy), (hx + r * 1.2, hy)]
    draw.line(pts, fill=dark, width=w, joint="curve")
    img = img.resize((size, size), Image.LANCZOS)
    img.save(out_path, "PNG", optimize=True)
    return out_path


def main():
    with open(os.path.join(ROOT, "content", "og-data.json"), encoding="utf-8") as f:
        data = json.load(f)
    site = data["site"]
    d = data["default"]
    make_og(d["slug"], d["title"], d["label"], d["colors"], site, IMG_DIR)
    for it in data["items"]:
        make_og(it["slug"], it["title"], it["label"], it["colors"], site, OG_DIR)
    make_icon(512, os.path.join(IMG_DIR, "logo-512.png"))
    make_icon(192, os.path.join(IMG_DIR, "logo-192.png"))
    make_icon(180, os.path.join(IMG_DIR, "apple-touch-icon.png"))
    make_icon(32, os.path.join(IMG_DIR, "favicon-32.png"))
    print(f"Generadas {len(data['items']) + 1} imágenes OG y 4 iconos en public/assets/img/")


if __name__ == "__main__":
    main()
