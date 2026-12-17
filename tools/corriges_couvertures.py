#!/usr/bin/env python3
"""Vraies couvertures sur les cartes de /corriges/ (17/12/2026) : l'élève reconnaît son cahier.

    python tools/corriges_couvertures.py

À relancer après build_corriges.py ou corriges_manuels.py, qui réécrivent les cartes sans
image. Rejouable sans effet. Une carte sans couverture certaine garde son icône.
"""
import re
from pathlib import Path

R = Path(__file__).resolve().parent.parent
HUB = R / "corriges" / "index.html"
# page de corrigés → couvertures (uploads/oeuvres/livret_<nom>_v.webp) et leur nom
CV = {c + "/": [("bord-" + c, "Cahier de français"), (c, "Livret d'activités")]
      for c in ("6e", "5e", "4e", "3e", "2nde", "1ere", "tle")}
CV.update({n + ".html": [(n, "Cahier de français")] for n in ("est-2nde", "est-1ere", "est-tle-ed2", "est-tle")})
STYLE = ("<!--cv--><style>.card.cv{display:flex!important;flex-direction:column!important;gap:12px}"
         ".cv-i{display:flex;gap:10px}.cv-i img{width:113px;height:160px;object-fit:contain;border-radius:4px;"
         "box-shadow:0 1px 6px rgba(0,17,54,.22);background:#fff;display:block}.cv-2 img{width:92px;height:130px}"
         ".cv-t{min-width:0;flex:1;display:flex;flex-direction:column;align-items:flex-start}.cv-t h3{margin-top:0!important;text-align:left!important}"
         ".cv-t .dl{white-space:nowrap;margin-top:auto!important}.cv-t .pill{display:none}"
         "@media(max-width:600px){.card.cv{flex-direction:row!important}.cv-i img{width:92px;height:130px}"
         ".cv-2{flex-direction:column}.cv-2 img{width:78px;height:110px}}</style><!--/cv-->")


def couvertures(href):
    href = re.sub(r"^corriges/", "", href)  # liens de manuels.html
    m = re.match(r"manuels/([^/]+)/$", href)
    return [("livret-" + m[1], "")] if m else CV.get(href, [])


def carte(m):
    dedans = m[1]
    h = re.search(r'<a class="dl" href="([^"]+)"', dedans)
    L = [x for x in couvertures(h[1]) if (R / "uploads/oeuvres" / f"livret_{x[0]}_v.webp").exists()] if h else []
    if not L:
        return m[0]
    titre = re.sub(r"<small.*?</small>|<[^>]+>", "", re.search(r"<h3>(.*?)</h3>", dedans)[1]).strip()
    img = "".join('<img src="/uploads/oeuvres/livret_%s_v.webp" alt="Couverture : %s" width="84" height="119" loading="lazy">'
                  % (n, (nom + ", " if nom else "") + titre) for n, nom in L)
    return ('<div class="card cv"><a class="cv-i%s" href="%s" tabindex="-1">%s</a><div class="cv-t">%s</div></div>'
            % (" cv-2" if len(L) > 1 else "", h[1], img, dedans))


def habiller(s):
    s = re.sub(r"<!--cv-->.*?<!--/cv-->", "", s, flags=re.S)
    s = re.sub(r'<div class="card cv"><a class="cv-i[^>]*>.*?</a><div class="cv-t">(.*?)</div></div>', r'<div class="card">\1</div>', s, flags=re.S)
    s, n = re.subn(r'<div class="card">((?:(?!<div|</div>).)*)</div>', carte, s, flags=re.S)
    return s.replace("</head>", STYLE + "</head>", 1), n


def main():
    s, n = habiller(HUB.read_text(encoding="utf-8"))
    HUB.write_text(s, encoding="utf-8", newline="\n")
    print("corriges/index.html : %d carte(s) avec couverture sur %d" % (s.count('class="card cv"'), n))


if __name__ == "__main__":
    main()
