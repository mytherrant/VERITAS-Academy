#!/usr/bin/env python3
"""Couvertures des œuvres sur /oeuvres/ (Jacques, 17/12/2026).

    python tools/oeuvres_couvertures.py

L'image est celle que porte déjà la fiche de l'œuvre (uploads/oeuvres/…), allégée en <nom>_c.webp.
Sans encadré : couverture, titre, auteur. Rejouable sans effet.
"""
import os, re, sys
from pathlib import Path
from PIL import Image

R = Path(__file__).resolve().parent.parent
STYLE = ("<!--oc--><style>body:not(#_):not(#_) h2:has(+.og){background:none!important;border:0!important;box-shadow:none!important;padding:0!important;text-align:left!important;justify-content:flex-start!important;margin-left:0!important;font-size:26px!important;color:#001136!important}"
         ".og{display:grid;grid-template-columns:repeat(3,1fr);gap:30px 36px;margin:20px 0 46px}"
         "a.oc{display:block;text-decoration:none!important;color:#001136}"
         "a.oc img{display:block;width:auto;max-width:100%;height:300px;object-fit:contain;object-position:left bottom;margin:0 0 12px;border-radius:4px}"
         "a.oc strong{display:block;font-size:17px;line-height:1.3;color:#1E499B}a.oc:hover strong{text-decoration:underline;text-underline-offset:3px}"
         "a.oc span{display:block;font-size:15px;line-height:1.4;color:#535D6E;margin-top:3px}"
         "@media(max-width:600px){.og{gap:20px 12px}a.oc img{height:auto;max-height:170px}a.oc strong{font-size:15px}}</style><!--/oc-->")


def main():
    p = R / "oeuvres/index.html"
    s = p.read_text(encoding="utf-8")
    n = 0

    def tuile(m):
        nonlocal n
        fiche = (R / m["h"].lstrip("/")).read_text(encoding="utf-8")
        im = re.search(r"uploads/oeuvres/((?:6e|5e|4e|3e|2nde|1ere|tle)_[\w]+\.(?:jpg|png))", fiche)
        if not im:
            sys.exit("pas de couverture dans " + m["h"])
        src = R / "uploads/oeuvres" / im[1]
        web = src.with_name(src.stem + "_c.webp")
        if not web.exists():
            i = Image.open(src).convert("RGB")
            i.info.clear()      # profils et EXIF : jusqu'à 500 Ko par image
            i.thumbnail((400, 520))
            i.save(web, "WEBP", quality=82, method=6)
        l, h = Image.open(web).size
        n += 1
        return ('<a class="oc" href="%s"><img src="/uploads/oeuvres/%s" width="%d" height="%d" loading="%s" decoding="async" alt="Couverture : %s, %s">'
                "<strong>%s</strong><span>%s</span></a>") % (m["h"], web.name, l, h, "eager" if n < 5 else "lazy",
                                                            m["t"].replace('"', "&quot;"), m["a"].replace('"', "&quot;"), m["t"], m["a"])

    s = re.sub(r'<a class="(?:tile|oc)" href="(?P<h>/oeuvres/[^"]+)">(?:<img[^>]*>)?<strong>(?P<t>.*?)</strong><span>(?P<a>.*?)</span></a>', tuile, s)
    s = s.replace('<div class="grid"><a class="oc"', '<div class="og"><a class="oc"')
    s = re.sub(r"<!--oc-->.*?<!--/oc-->", "", s, flags=re.S).replace("</head>", STYLE + "</head>", 1)
    p.write_text(s, encoding="utf-8", newline="\n")
    print("oeuvres : %d couverture(s) posée(s)" % n)


if __name__ == "__main__":
    main()
