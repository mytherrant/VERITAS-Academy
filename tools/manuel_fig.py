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


def figure(pdf, num_page, bbox, mat="maths", marge=2):
    src = fitz.open(pdf)
    doc = fitz.open()
    doc.insert_pdf(src, from_page=num_page - 1, to_page=num_page - 1)
    page = doc[0]
    r = fitz.Rect(bbox) + (-marge, -marge, marge, marge)
    r &= page.mediabox
    page.set_cropbox(r)
    svg = page.get_svg_image(text_as_path=True)
    svg = recolorer(svg, mat)
    # Taille naturelle en px CSS (1 pt = 1,333 px) mais fluide dans la page.
    w, h = r.width * 4 / 3, r.height * 4 / 3
    svg = re.sub(r'<svg ([^>]*?)width="[^"]*" height="[^"]*"',
                 lambda m: '<svg %swidth="%d" height="%d" style="max-width:100%%;height:auto"' % (m.group(1), w, h),
                 svg, count=1)
    svg = re.sub(r"<\?xml[^>]*>\s*", "", svg)
    svg = re.sub(r"\s+\n", "\n", svg)
    return svg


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
