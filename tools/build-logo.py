"""Outline the Obimmediacentric wordmark to SVG paths.

Logos are outlined rather than set as live text so they never depend on a webfont
loading, and never flash a fallback serif on a slow connection.
"""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.misc.transform import Identity

BOLD = "node_modules/@fontsource/newsreader/files/newsreader-latin-800-normal.woff2"
LIGHT = "node_modules/@fontsource/newsreader/files/newsreader-latin-400-normal.woff2"

TRACKING_EM = -0.012  # matches the chosen optical setting


def load(path):
    f = TTFont(path)
    return f, f.getGlyphSet(), f["head"].unitsPerEm, f.getBestCmap(), f["hmtx"]


def run_path(text, font_path, x_start, upem_ref):
    """Return (path_data, end_x, bounds) in units of upem_ref, y-down."""
    f, gs, upem, cmap, hmtx = load(font_path)
    scale = upem_ref / upem
    x = x_start
    chunks = []
    track = TRACKING_EM * upem_ref
    bounds = None
    for ch in text:
        gname = cmap.get(ord(ch))
        if gname is None:
            raise SystemExit(f"glyph missing for {ch!r}")
        t = Identity.translate(x, 0).scale(scale, -scale)
        pen = SVGPathPen(gs)
        gs[gname].draw(TransformPen(pen, t))
        d = pen.getCommands()
        if d:
            chunks.append(d)
        bp = BoundsPen(gs)
        gs[gname].draw(TransformPen(bp, t))
        if bp.bounds:
            bounds = bp.bounds if bounds is None else (
                min(bounds[0], bp.bounds[0]), min(bounds[1], bp.bounds[1]),
                max(bounds[2], bp.bounds[2]), max(bounds[3], bp.bounds[3]))
        x += hmtx[gname][0] * scale + track
    return " ".join(chunks), x, bounds


def build(bold_text, light_text, upem_ref=2000):
    d_bold, x_mid, b1 = run_path(bold_text, BOLD, 0, upem_ref)
    d_light, x_end, b2 = run_path(light_text, LIGHT, x_mid, upem_ref)
    bb = (min(b1[0], b2[0]), min(b1[1], b2[1]),
          max(b1[2], b2[2]), max(b1[3], b2[3]))
    return d_bold, d_light, bb


def svg(d_bold, d_light, bb, c_bold, c_light, title="Obimmediacentric"):
    """Tight viewBox around the actual ink. The name has no descenders, so the
    font metric box would otherwise carry a band of dead space under it."""
    x0, y0, x1, y1 = bb
    vb_w, vb_h = x1 - x0, y1 - y0
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" '
        f'viewBox="{x0:.1f} {y0:.1f} {vb_w:.1f} {vb_h:.1f}" '
        f'role="img" aria-label="{title}">\n'
        f'  <title>{title}</title>\n'
        f'  <path fill="{c_bold}" d="{d_bold}"/>\n'
        f'  <path fill="{c_light}" d="{d_light}"/>\n'
        f'</svg>\n'
    )


if __name__ == "__main__":
    d_bold, d_light, bb = build("Obim", "mediacentric")

    variants = {
        "wordmark-light-bg.svg": ("#1F5464", "#1C1917"),
        "wordmark-dark-bg.svg": ("#7FB0BD", "#F3F1EE"),
        "wordmark-mono.svg": ("currentColor", "currentColor"),
    }
    for name, (cb, cl) in variants.items():
        open(name, "w").write(svg(d_bold, d_light, bb, cb, cl))
        print("wrote", name)

    # favicon: the O, on a petrol ground
    f = TTFont(BOLD)
    gs = f.getGlyphSet()
    cmap = f.getBestCmap()
    hmtx = f["hmtx"]
    pen = SVGPathPen(gs)
    tp = TransformPen(pen, Identity.scale(1, -1))
    gs[cmap[ord("O")]].draw(tp)
    o_d = pen.getCommands()
    o_w = hmtx[cmap[ord("O")]][0]
    cap = 1400  # approximate cap height in units
    box = 2048
    s = (box * 0.58) / cap
    tx = (box - o_w * s) / 2
    ty = (box + cap * s) / 2
    fav = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {box} {box}" '
        f'role="img" aria-label="Obimmediacentric">\n'
        f'  <title>Obimmediacentric</title>\n'
        f'  <rect width="{box}" height="{box}" rx="{box*0.1875:.0f}" fill="#1F5464"/>\n'
        f'  <g transform="translate({tx:.1f} {ty:.1f}) scale({s:.4f})">\n'
        f'    <path fill="#FAF9F7" d="{o_d}"/>\n'
        f'  </g>\n'
        f'</svg>\n'
    )
    open("favicon.svg", "w").write(fav)
    print("wrote favicon.svg")
    print(f"tight box: {bb[2]-bb[0]:.0f} x {bb[3]-bb[1]:.0f} units  (ratio {(bb[2]-bb[0])/(bb[3]-bb[1]):.2f}:1)")
