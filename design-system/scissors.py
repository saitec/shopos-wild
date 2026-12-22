#!/usr/bin/env python3
"""Paper-cutout effects for weird-decks.

Every function takes and returns a PIL RGBA image. Shadows are added in CSS
(filter: drop-shadow), so effects here only shape the paper itself.

CLI:
  cutout.py cut  <in> <out.png>              remove the background (rembg)
  cutout.py fx   <in> <out.png> <style> [seed]
Styles: scissor, sticker, torn, strip, polaroid, tape, halftone, photocopy,
        ransom, plain. Chain with "+": "halftone+scissor".
"""
import sys, random, math
import numpy as np
from PIL import Image, ImageFilter, ImageOps, ImageDraw, ImageEnhance

PAPER = (252, 251, 247)


def _cv():
    import cv2
    return cv2


def cut(im, model="isnet-general-use"):
    """Background removal. Returns RGBA trimmed to the subject."""
    from rembg import remove, new_session
    global _SESS
    try:
        _SESS
    except NameError:
        _SESS = {}
    if model not in _SESS:
        _SESS[model] = new_session(model)
    out = remove(im.convert("RGB"), session=_SESS[model], post_process_mask=True)
    return trim(out)


def trim(im, pad=0):
    a = np.asarray(im.split()[-1])
    ys, xs = np.where(a > 12)
    if len(xs) == 0:
        return im
    box = (max(xs.min() - pad, 0), max(ys.min() - pad, 0), min(xs.max() + pad + 1, im.width), min(ys.max() + pad + 1, im.height))
    return im.crop(box)


def mask_quality(im):
    """(coverage, crispness, parts) of an RGBA cutout; used to reject bad cuts."""
    a = np.asarray(im.split()[-1]).astype(np.float32) / 255
    cov = float((a > 0.5).mean())
    soft = float(((a > 0.08) & (a < 0.92)).mean())
    crisp = 1 - soft / max(cov, 1e-6)
    cv2 = _cv()
    n, _, stats, _ = cv2.connectedComponentsWithStats((a > 0.5).astype(np.uint8))
    big = sum(1 for i in range(1, n) if stats[i, 4] > 0.02 * a.size * max(cov, 0.01))
    return cov, crisp, big


def grain(im, amount=10, seed=0):
    """Paper grain: fine luminance noise, kept inside the alpha."""
    rng = np.random.default_rng(seed)
    arr = np.asarray(im).astype(np.int16)
    n = rng.normal(0, amount, arr.shape[:2])
    n = np.asarray(Image.fromarray(np.clip(n + 128, 0, 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6))).astype(np.int16) - 128
    arr[..., :3] = np.clip(arr[..., :3] + n[..., None], 0, 255)
    return Image.fromarray(arr.astype(np.uint8), "RGBA")


def _pad(im, p):
    out = Image.new("RGBA", (im.width + 2 * p, im.height + 2 * p), (0, 0, 0, 0))
    out.paste(im, (p, p))
    return out


def _border_from_mask(im, mask, color=PAPER):
    """Composite the picture over a paper shape given as an L mask."""
    base = Image.new("RGBA", im.size, color + (0,))
    base.putalpha(mask)
    base.alpha_composite(im)
    return base


def sticker(im, border=None, seed=0):
    """Smooth die-cut white outline, like a vinyl sticker."""
    cv2 = _cv()
    b = border or max(8, int(max(im.size) * 0.016))
    im = _pad(im, b * 2)
    a = np.asarray(im.split()[-1])
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * b + 1, 2 * b + 1))
    m = cv2.dilate((a > 40).astype(np.uint8) * 255, k)
    m = cv2.GaussianBlur(m, (0, 0), b * 0.35)
    m = ((m > 110) * 255).astype(np.uint8)
    m = cv2.GaussianBlur(m, (0, 0), 0.8)
    return trim(_border_from_mask(im, Image.fromarray(m)))


def scissor(im, border=None, seed=0, facet=0.012):
    """Hand-cut with scissors: a faceted white paper margin, straight snips,
    never following the subject exactly. The core look of the skill."""
    cv2 = _cv()
    rng = random.Random(seed)
    b = border or max(12, int(max(im.size) * 0.03))
    im = _pad(im, b * 3)
    a = np.asarray(im.split()[-1])
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * b + 1, 2 * b + 1))
    m = cv2.dilate((a > 40).astype(np.uint8) * 255, k)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (4 * b + 1, 4 * b + 1)))
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    out = np.zeros_like(m)
    for c in cs:
        if cv2.contourArea(c) < 0.002 * m.size:
            continue
        eps = facet * cv2.arcLength(c, True)
        p = cv2.approxPolyDP(c, eps, True).reshape(-1, 2).astype(np.float32)
        cx, cy = p.mean(axis=0)
        q = []
        for x, y in p:  # push each vertex outward a little, unevenly
            d = math.hypot(x - cx, y - cy) or 1
            j = rng.uniform(0.2, 1.0) * b * 0.9
            q.append([x + (x - cx) / d * j + rng.uniform(-2, 2), y + (y - cy) / d * j + rng.uniform(-2, 2)])
        cv2.fillPoly(out, [np.array(q, np.int32)], 255)
    out = np.maximum(out, cv2.dilate((a > 40).astype(np.uint8) * 255, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))))
    out = cv2.GaussianBlur(out, (0, 0), 0.7)
    return trim(grain(_border_from_mask(im, Image.fromarray(out)), 5, seed))


def _rough_rect_mask(w, h, rough, seed, sides="tblr"):
    """Rectangle with fibrous torn edges on the chosen sides."""
    rng = np.random.default_rng(seed)

    def edge(n):
        x = rng.normal(0, 1, n)
        k1 = np.convolve(x, np.ones(31) / 31, mode="same") * 5
        k2 = np.convolve(x, np.ones(5) / 5, mode="same") * 1.2
        v = k1 + k2
        v = (v - v.min()) / (np.ptp(v) + 1e-6)
        return v * rough

    m = np.ones((h, w), np.float32)
    yy, xx = np.mgrid[0:h, 0:w]
    if "t" in sides: m[yy < edge(w)[None, :].repeat(h, 0)] = 0
    if "b" in sides: m[(h - 1 - yy) < edge(w)[None, :].repeat(h, 0)] = 0
    if "l" in sides: m[xx < edge(h)[:, None].repeat(w, 1)] = 0
    if "r" in sides: m[(w - 1 - xx) < edge(h)[:, None].repeat(w, 1)] = 0
    return m


def torn(im, seed=0, sides="tblr", margin=None):
    """Torn-out clipping for rectangular things (headlines, screenshots):
    a paper margin, a ragged tear on the chosen sides, white fibre lip."""
    b = margin if margin is not None else max(10, int(min(im.size) * 0.035))
    rough = max(8, int(min(im.size) * 0.03))
    W, H = im.width + 2 * b, im.height + 2 * b
    page = Image.new("RGBA", (W, H), PAPER + (255,))
    page.alpha_composite(im.convert("RGBA"), (b, b))
    outer = _rough_rect_mask(W, H, rough, seed, sides)
    inner = _rough_rect_mask(W, H, rough + 7, seed, sides)  # same seed: lip follows the tear
    arr = np.asarray(page).astype(np.float32)
    lip = (outer > 0) & (inner == 0)
    arr[lip, :3] = arr[lip, :3] * 0.15 + np.array([255, 254, 250]) * 0.85
    arr[..., 3] = outer * 255
    return grain(Image.fromarray(arr.astype(np.uint8), "RGBA"), 5, seed)


def strip(im, seed=0):
    """Headline strip: torn left and right, clean scissor cut top and bottom."""
    return torn(im, seed, sides="lr", margin=max(6, int(im.height * 0.08)))


def polaroid(im, seed=0):
    b = int(im.width * 0.055)
    W, H = im.width + 2 * b, im.height + b + int(b * 3.4)
    page = Image.new("RGBA", (W, H), (250, 249, 244, 255))
    page.paste(im.convert("RGB"), (b, b))
    return grain(page, 4, seed)


def tape(im, seed=0, n=1):
    """Add strips of masking tape across the top edge."""
    rng = random.Random(seed)
    th = max(26, int(min(im.size) * 0.07))
    out = _pad(im.convert("RGBA"), th)
    for i in range(n):
        tw = int(th * rng.uniform(3.0, 4.4))
        t = Image.new("RGBA", (tw, th), (236, 222, 170, 190))
        d = ImageDraw.Draw(t)
        for x in range(0, tw, 3):
            d.line((x, 0, x, th), fill=(255, 255, 255, rng.randint(0, 28)))
        t = t.rotate(rng.uniform(-9, 9), expand=True, resample=Image.BICUBIC)
        x = int(out.width * ((i + 1) / (n + 1)) - t.width / 2 + rng.uniform(-20, 20))
        out.alpha_composite(t, (max(0, x), max(0, th - t.height // 2)))
    return out


def halftone(im, seed=0, cell=7, ink=(18, 18, 18), paper=PAPER):
    """Newsprint dot screen, one ink on paper. Keeps the alpha."""
    a = im.split()[-1] if im.mode == "RGBA" else None
    g = ImageOps.autocontrast(im.convert("L"), cutoff=2)
    g = ImageEnhance.Contrast(g).enhance(1.25)
    w, h = g.size
    big = g.resize((w * 2, h * 2), Image.LANCZOS)
    arr = np.asarray(big).astype(np.float32) / 255
    c = cell * 2
    yy, xx = np.mgrid[0:h * 2, 0:w * 2]
    ang = math.radians(45)
    u = (xx * math.cos(ang) + yy * math.sin(ang)) / c
    v = (-xx * math.sin(ang) + yy * math.cos(ang)) / c
    dist = np.hypot(u - np.round(u), v - np.round(v)) / 0.7071
    dots = (dist < np.sqrt(1 - arr) * 0.98).astype(np.float32)
    m = np.asarray(Image.fromarray((dots * 255).astype(np.uint8)).resize((w, h), Image.LANCZOS)).astype(np.float32) / 255
    out = np.zeros((h, w, 4), np.uint8)
    for i in range(3):
        out[..., i] = (paper[i] * (1 - m) + ink[i] * m).astype(np.uint8)
    out[..., 3] = 255 if a is None else np.asarray(a)
    return Image.fromarray(out, "RGBA")


def photocopy(im, seed=0):
    """Blown-out Xerox: hard black and white, speckle, slight smear."""
    rng = np.random.default_rng(seed)
    a = im.split()[-1] if im.mode == "RGBA" else None
    g = ImageOps.autocontrast(im.convert("L"), cutoff=4).filter(ImageFilter.GaussianBlur(0.7))
    arr = np.asarray(g).astype(np.float32)
    arr = (arr - 128) * 2.6 + 128 + rng.normal(0, 22, arr.shape)
    arr = np.clip(arr, 0, 255)
    arr = np.where(arr > 150, 246, np.where(arr < 95, 22, arr))
    rgb = Image.fromarray(arr.astype(np.uint8)).convert("RGBA")
    if a is not None:
        rgb.putalpha(a)
    return rgb


def duotone(im, seed=0, dark=(20, 20, 20), light=(20, 245, 53)):
    a = im.split()[-1] if im.mode == "RGBA" else None
    g = ImageOps.autocontrast(im.convert("L"), cutoff=2)
    out = ImageOps.colorize(g, dark, light).convert("RGBA")
    if a is not None:
        out.putalpha(a)
    return out


def plain(im, seed=0):
    return im.convert("RGBA")


STYLES = dict(scissor=scissor, sticker=sticker, torn=torn, strip=strip, polaroid=polaroid, tape=tape,
              halftone=halftone, photocopy=photocopy, duotone=duotone, plain=plain)


def apply(im, style, seed=0):
    im = im.convert("RGBA")
    for s in [x for x in style.split("+") if x]:
        if s not in STYLES:
            raise SystemExit("unknown fx '%s' (have: %s)" % (s, ", ".join(STYLES)))
        im = STYLES[s](im, seed=seed)
    return im


if __name__ == "__main__":
    if len(sys.argv) < 4:
        raise SystemExit(__doc__)
    cmd, src, dst = sys.argv[1:4]
    im = Image.open(src)
    if cmd == "cut":
        cut(im).save(dst)
    elif cmd == "fx":
        apply(im, sys.argv[4], int(sys.argv[5]) if len(sys.argv) > 5 else 0).save(dst)
    else:
        raise SystemExit(__doc__)
