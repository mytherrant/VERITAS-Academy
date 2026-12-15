#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
tools/manuel_fig.py — UNE FIGURE DU LIVRET PDF → SVG VECTORIEL EN COULEUR

    python tools/manuel_fig.py <livret.pdf> <page 1-based> <x0,y0,x1,y1> [--sortie f.svg] [--mat chimie]
    python tools/manuel_fig.py <livret.pdf> <page> auto        # liste les zones de dessin de la page

Les figures des livrets (schémas de montage, molécules, courbes, cartes) sont
des DESSINS vectoriels dans les PDF : on les recopie en SVG, pas en photo. Le
trait reste net à toutes les tailles, le fichier pèse peu, et la couleur se
pose sur le dessin lui-même :
  · trait et texte noirs → bleu nuit VÉRITAS ;
  · aplats gris → teintes de la matière (clair → pâle, moyen → vif) ;
  · le blanc reste blanc.
Coordonnées en points PDF (celles de fitz / get_text). Le SVG produit n'a ni
police externe ni image : il s'insère tel quel dans le HTML du livret.
"""
from __future__ import annotations

import argparse
import re
import sys

for _f in (sys.stdout, sys.stderr):
    try:
        _f.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

import fitz

TEINTES = {  # matière → (vif, moyen, pâle)
    "maths": ("#C2185B", "#F48FB1", "#FCE4EF"),
    "physique": ("#0B7A8F", "#7CC8D6", "#E2F4F7"),
    "pct": ("#0B7A8F", "#7CC8D6", "#E2F4F7"),
    "chimie": ("#2E8540", "#8FCB9B", "#E5F4E8"),
    "svt": ("#5A8F1A", "#B5D98A", "#EEF6E2"),
    "francais": ("#6741D9", "#B4A2F0", "#EFEAFE"),
    "hg": ("#B4531A", "#E7A77D", "#FBEDE3"),
    "anglais": ("#1864AB", "#8DB8E6", "#E5EFFA"),
    "espagnol": ("#D9480F", "#F2A27E", "#FDEBE2"),
}
NAVY = "#142554"


def _gris(hexa):
    h = hexa.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    if len(h) != 6:
        return None
    r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    if max(r, g, b) - min(r, g, b) > 10:
        return None  # déjà en couleur
    return (r + g + b) / 765.0


def recolorer(svg, mat="maths"):
    vif, moyen, pale = TEINTES.get(mat, TEINTES["maths"])

    def remplace(m):
        attr, val = m.group(1), m.group(2)
        v = val
        mm = re.match(r"rgb\((\d+),(\d+),(\d+)\)", val.replace(" ", ""))
        if mm:
            v = "#%02x%02x%02x" % tuple(int(x) for x in mm.groups())
        if not v.startswith("#"):
            return m.group(0)
        g = _gris(v)
        if g is None:
            return m.group(0)
        if g < 0.3:
            nv = NAVY
        elif g < 0.6:
            nv = vif
        elif g < 0.86:
            nv = moyen
        elif g < 0.985:
            nv = pale
        else:
            return m.group(0)
        return '%s="%s"' % (attr, nv)

    svg = re.sub(r'(fill|stroke|stop-color)="([^"]+)"', remplace, svg)
    # Les SVG de MuPDF n'écrivent pas fill sur les chemins noirs par défaut.
    svg = re.sub(r"<path (?![^>]*fill=)", '<path fill="%s" ' % NAVY, svg)
    return svg


def zones(page):
    """Regroupe les dessins de la page en zones (figures candidates)."""
    rects = []
    for d in page.get_drawings():
        r = d["rect"]
        if r.width < 3 and r.height < 3:
            continue
        rects.append(fitz.Rect(r))
    fusion = True
    while fusion:
        fusion = False
        out = []
        for r in rects:
            for o in out:
                if (o + (-6, -6, 6, 6)).intersects(r):
                    o |= r
                    fusion = True
                    break
            else:
                out.append(fitz.Rect(r))
        rects = out
    return [r for r in rects if r.width > 40 and r.height > 30]


def _hex(c):
    return "#%02x%02x%02x" % tuple(int(round(max(0, min(1, x)) * 255)) for x in c[:3])


def _couleur(c, mat):
    """Couleur PDF (tuple 0-1) → couleur de charte, en SVG."""
    if c is None:
        return "none"
    if len(c) == 1:
        c = (c[0], c[0], c[0])
    h = _hex(c)
    return recolorer('fill="%s"' % h, mat).split('"')[1]


def _esc(t):
    return t.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def figure(pdf, num_page, bbox, mat="maths", marge=3):
    """Redessine les traits et les textes de la zone, et rien d'autre : un
    export de page recadrée emporte TOUTE la page (≈ 1 Mo de glyphes)."""
    page = fitz.open(pdf)[num_page - 1]
    R = fitz.Rect(bbox) + (-marge, -marge, marge, marge)
    ox, oy = R.x0, R.y0
    out = []
    f = lambda v: ("%.1f" % v).rstrip("0").rstrip(".")
    for d in page.get_drawings():
        r = d["rect"]
        if not R.contains(r) and (r & R).get_area() < 0.6 * max(r.get_area(), 0.01):
            continue
        if r.width >= R.width * 0.97 and r.height >= R.height * 0.97 and d.get("fill"):
            continue  # fond d'encadré qui contient la figure
        # MuPDF rend chaque morceau avec son point de départ : on n'écrit un
        # « M » que si le morceau ne part PAS du point courant. Sinon un chemin
        # rempli devient une suite de sous-chemins ouverts, que le SVG ne
        # remplit plus (le triangle plein de Cram disparaissait).
        seg = []
        cur = [None]

        def M(p):
            k_ = (f(p.x - ox), f(p.y - oy))
            if cur[0] != k_:
                seg.append("M%s %s" % k_)

        for it in d["items"]:
            k = it[0]
            if k == "l":
                a, b = it[1], it[2]
                M(a)
                seg.append("L%s %s" % (f(b.x - ox), f(b.y - oy)))
                cur[0] = (f(b.x - ox), f(b.y - oy))
            elif k == "c":
                a, b, c, e = it[1:5]
                M(a)
                seg.append("C%s %s %s %s %s %s" % (f(b.x - ox), f(b.y - oy),
                                                   f(c.x - ox), f(c.y - oy), f(e.x - ox), f(e.y - oy)))
                cur[0] = (f(e.x - ox), f(e.y - oy))
            elif k == "re":
                q = it[1]
                seg.append("M%s %sh%sv%sh%sz" % (f(q.x0 - ox), f(q.y0 - oy), f(q.width), f(q.height), f(-q.width)))
            elif k == "qu":
                q = it[1]
                seg.append("M%s %sL%s %sL%s %sL%s %sz" % (f(q.ul.x - ox), f(q.ul.y - oy), f(q.ur.x - ox), f(q.ur.y - oy),
                                                      f(q.lr.x - ox), f(q.lr.y - oy), f(q.ll.x - ox), f(q.ll.y - oy)))
        if not seg:
            continue
        dd = "".join(seg)
        if d.get("closePath") and not dd.endswith("z"):
            dd += "z"
        att = ['d="%s"' % dd]
        typ = d.get("type", "f")
        att.append('fill="%s"' % (_couleur(d.get("fill"), mat) if "f" in typ and d.get("fill") else "none"))
        if "s" in typ and d.get("color") is not None:
            att.append('stroke="%s" stroke-width="%s"' % (_couleur(d["color"], mat), f(max(0.9, (d.get("width") or 1) * 1.25))))
            if d.get("dashes") and d["dashes"] not in ("[] 0", "[] 0.0"):
                m = re.match(r"\[([^\]]*)\]", d["dashes"])
                if m and m.group(1).strip():
                    att.append('stroke-dasharray="%s"' % m.group(1).strip())
            att.append('stroke-linecap="round" stroke-linejoin="round"')
        if d.get("even_odd"):
            att.append('fill-rule="evenodd"')
        out.append("<path %s/>" % " ".join(att))
    for b in page.get_text("dict", clip=R)["blocks"]:
        for l in b.get("lines", []):
            for s in l["spans"]:
                t = s["text"]
                if not t.strip() or not R.contains(fitz.Rect(s["bbox"])):
                    continue
                x, y = s["origin"]
                gras = bool(s["flags"] & 16) or "bold" in s["font"].lower()
                ital = bool(s["flags"] & 2) or "italic" in s["font"].lower()
                cc = s["color"]
                col = _couleur(((cc >> 16 & 255) / 255, (cc >> 8 & 255) / 255, (cc & 255) / 255), mat)
                out.append('<text x="%s" y="%s" font-size="%s"%s%s fill="%s">%s</text>' % (
                    f(x - ox), f(y - oy), f(s["size"]), ' font-weight="700"' if gras else "",
                    ' font-style="italic"' if ital else "", col, _esc(t)))
    w, h = R.width, R.height
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %s %s" width="%d" height="%d" '
            'style="max-width:100%%;height:auto" font-family="VP Inter,Arial,sans-serif" role="img">%s</svg>'
            % (f(w), f(h), w * 2.2, h * 2.2, "".join(out)))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pdf")
    ap.add_argument("page", type=int)
    ap.add_argument("bbox")
    ap.add_argument("--mat", default="maths")
    ap.add_argument("--sortie")
    o = ap.parse_args()
    if o.bbox == "auto":
        p = fitz.open(o.pdf)[o.page - 1]
        for r in zones(p):
            print("%d,%d,%d,%d" % (r.x0, r.y0, r.x1, r.y1))
        return
    bb = [float(x) for x in o.bbox.split(",")]
    svg = figure(o.pdf, o.page, bb, o.mat)
    if o.sortie:
        open(o.sortie, "w", encoding="utf-8").write(svg)
        print("%s : %d octets" % (o.sortie, len(svg.encode("utf-8"))))
    else:
        sys.stdout.write(svg)


if __name__ == "__main__":
    main()

