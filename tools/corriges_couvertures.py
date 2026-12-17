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
# Une seule couverture par classe (Jacques, 17/12/2026 : « pour une classe choisir le plus
# représentatif ») : la série illustrée « Livret d'activités », complète de la 6ᵉ à la Terminale ;
# les séries scientifiques prennent la couverture S&T. « Mon cahier » n'a qu'une couverture
# provisoire de la 4ᵉ à la Terminale.
LIVRET, ST = "Livret d'activités de français", "Cahier de français scientifique & technique"
CV = {c + "/": [(c, LIVRET)] for c in ("6e", "5e", "4e", "3e", "2nde", "1ere", "tle")}
CV.update({n + ".html": [(n, "Cahier de français")] for n in ("est-2nde", "est-1ere", "est-tle-ed2", "est-tle")})
CV.update({"livret-a-completer.html#" + a: [(n, nom)] for a, n, nom in (
    ("3e-cahier", "3e", LIVRET), ("1ere-a", "1ere", LIVRET), ("1ere-cd", "est-1ere", ST),
    ("tle-a", "tle", LIVRET), ("tle-cd", "est-tle-ed2", ST))})
CV["manuels.html"] = [("6e", LIVRET)]
# Œuvres au programme : une œuvre, pas un livret (fichier complet).
CV["oeuvres/"] = [("/uploads/oeuvres/tle_vieux_negro_c.webp", "Le Vieux Nègre et la Médaille")]
NIVEAUX = {"6eme": "6e", "5eme": "5e", "4eme": "4e", "3eme": "3e", "seconde": "2nde", "premiere": "1ere", "terminale": "tle"}
# Ombre en box-shadow, jamais en filter : le thème sombre réinverse les images par filter.
STYLE = ("<!--cv--><style>.card.cv{display:flex!important;flex-direction:column!important;align-items:center!important;gap:12px}"
         ".cv-i{display:flex;justify-content:center;gap:10px}.cv-i img{width:auto;max-width:132px;height:172px;display:block;border-radius:3px;"
         "box-shadow:0 2px 8px rgba(0,17,54,.18)}"
         ".cv-t{min-width:0;width:100%;flex:1;display:flex;flex-direction:column;align-items:center;text-align:center}"
         ".cv-t :is(h3,.note){text-align:center!important}.cv-t h3{margin-top:0!important}"
         ".cv-t .dl{white-space:nowrap;margin-top:auto!important}.cv-t .pill{display:none}"
         "@media(max-width:600px){.card.cv{flex-direction:row!important;gap:16px}.cv-i{flex:0 0 92px;align-self:flex-start}.cv-i img{max-width:92px;height:122px}"
         ".cv-t{align-items:flex-start}.cv-t :is(h3,.note){text-align:left!important}}</style><!--/cv-->")


def couvertures(href):
    href = re.sub(r"^(https://veritas-school\.com)?/?(corriges/)?", "", href)
    m = re.match(r"manuels/([^/]+)/$", href)
    return [("livret-" + m[1], "")] if m else CV.get(href, [])


def fichier(n):
    return n if n.startswith("/") else "/uploads/oeuvres/livret_%s_v.webp" % n


def carte(m):
    dedans = m[1]
    h = re.search(r'<a class="dl" href="([^"]+)"', dedans)
    L = [x for x in couvertures(h[1]) if (R / fichier(x[0])[1:]).exists()] if h else []
    if not L:
        return m[0]
    titre = re.sub(r"<small.*?</small>|<[^>]+>", "", re.search(r"<h3>(.*?)</h3>", dedans)[1]).strip()
    img = "".join('<img src="%s" alt="Couverture : %s" width="128" height="176" loading="lazy">'
                  % (fichier(n), nom if n[0] == "/" or h[1].endswith("manuels.html") else (nom + ", " if nom else "") + titre) for n, nom in L)
    return ('<div class="card cv"><a class="cv-i%s" href="%s" tabindex="-1">%s</a><div class="cv-t">%s</div></div>'
            % (" cv-2" if len(L) > 1 else "", h[1], img, dedans))


def habiller(s):
    s = re.sub(r"<!--cv-->.*?<!--/cv-->", "", s, flags=re.S)
    s = re.sub(r'<div class="card cv"><a class="cv-i[^>]*>.*?</a><div class="cv-t">(.*?)</div></div>', r'<div class="card">\1</div>', s, flags=re.S)
    s, n = re.subn(r'<div class="card">((?:(?!<div|</div>).)*)</div>', carte, s, flags=re.S)
    return s.replace("</head>", STYLE + "</head>", 1), n


# Les deux autres pages qui présentent les classes : mêmes couvertures, posées dans le lien existant.
STYLE_CL = ("<!--cv--><style>img.cvc{display:block;width:auto;max-width:120px;height:150px;margin:0 auto 10px;border-radius:3px;"
            "box-shadow:0 2px 8px rgba(0,17,54,.18)}"
            "body:not(#cvc) .tile:has(.cvc)>:is(.ico,img:not(.cvc),svg){display:none!important}"
            ".grid:has(.cvc){grid-template-columns:repeat(auto-fit,minmax(140px,1fr))!important}</style><!--/cv-->")


def classes(page, motif, cle):
    f = R / page
    s = re.sub(r"<!--cv-->.*?<!--/cv-->", "", f.read_text(encoding="utf-8"), flags=re.S)
    s = re.sub(r'<img class="cvc"[^>]*>', "", s)

    def pose(m):
        n = cle(m[1])
        if not n or not (R / fichier(n)[1:]).exists():
            return m[0]
        return m[0] + '<img class="cvc" src="%s" alt="" width="112" height="150" loading="lazy">' % fichier(n)
    s, n = re.subn(motif, pose, s)
    f.write_text(s.replace("</head>", STYLE_CL + "</head>", 1), encoding="utf-8", newline="\n")
    print("%s : %d couverture(s)" % (page, s.count('class="cvc"')))


def main():
    classes("niveaux/index.html", r'<a class="tile" href="/niveaux/francais-(\w+)\.html">', NIVEAUX.get)
    classes("eleve/index.html", r'<a class="cl" href="/corriges/([^"]+)"[^>]*>', lambda h: (CV.get(h) or [("", "")])[0][0])
    s, n = habiller(HUB.read_text(encoding="utf-8"))
    HUB.write_text(s, encoding="utf-8", newline="\n")
    print("corriges/index.html : %d carte(s) avec couverture sur %d" % (s.count('class="card cv"'), n))


if __name__ == "__main__":
    main()
