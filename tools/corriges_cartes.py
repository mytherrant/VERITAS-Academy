#!/usr/bin/env python3
"""Cartes épurées des pages de corrigés (17/12/2026) : le titre en grand sur une teinte douce.

    python tools/corriges_cartes.py

« Pas présentable, trop surchargé » : numéro, compteur, bouton et étiquette redisaient le titre.
Toute la carte est le lien. Touche corriges/<classe>/index.html et corriges/manuels/*/index.html,
jamais le plan /corriges/ (couvertures : corriges_couvertures.py). À relancer après build_corriges.py,
build_corriges_2c.py ou corriges_manuels.py. Rejouable sans effet.
"""
import re
from pathlib import Path

R = Path(__file__).resolve().parent.parent / "corriges"
TEINTES = ["#F2F6FD", "#F0F8F6", "#FCF7EC", "#F6F3FB", "#FCF3F5", "#F0F7FA"]
STYLE = ("<!--ct--><style>.cg{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:16px;margin:18px 0 30px}"
         "a.ct{display:flex;flex-direction:column;min-height:124px;padding:22px 24px;border-radius:16px;"
         "box-sizing:border-box;text-decoration:none!important;color:#001136;background:#F2F6FD;transition:filter .18s}"
         "a.ct:hover{filter:brightness(.965)}a.ct:focus-visible{outline:3px solid #1E499B;outline-offset:2px}"
         "a.ct small{font-size:15px;font-weight:500;color:#535D6E;margin-bottom:5px}"
         "a.ct h3{margin:0!important;font-size:22px!important;line-height:1.28!important;font-weight:700;color:#001136!important;text-align:left!important}"
         "a.ct p{margin:7px 0 0!important;font-size:15px;line-height:1.45;color:#40495A}"
         + "".join(".cg a.ct:nth-child(6n+%d){background:%s}" % (k + 1, t) for k, t in enumerate(TEINTES))
         + "@media(max-width:600px){.cg{grid-template-columns:1fr;gap:12px}a.ct{min-height:96px;padding:18px 20px}a.ct h3{font-size:20px!important}}"
         "</style><!--/ct-->")
CARTE = re.compile(r'<div class="card"><h3>(?P<t>.*?)</h3>(?:\s*<p class="note">(?P<n>.*?)</p>)?\s*<a class="dl" href="(?P<h>[^"]+)">.*?</a>\s*</div>', re.S)


def carte(m):
    t, note, h = m["t"].strip(), (m["n"] or "").strip(), m["h"]
    sur, sous = "", ""
    g = re.match(r"((?:Séquence|Module|Chapitre)s? \d+(?: à \d+)?) — (.+)$", t, re.S)
    if g:
        sur, t = g.groups()
    elif re.fullmatch(r"(?:Séquence|Module|Chapitre) \d+", t) and note and "exercices corrigés" not in note:
        if " · " in note:      # plusieurs chapitres dans la séquence : ils restent en petit
            sous = note
        else:
            sur, t = t, note
    return '<a class="ct" href="%s">%s<h3>%s</h3>%s</a>' % (
        h, "<small>%s</small>" % sur if sur else "", t, "<p>%s</p>" % sous if sous else "")


def main():
    n = k = 0
    for p in sorted(R.glob("*/index.html")) + sorted(R.glob("manuels/*/index.html")):
        a = s = p.read_text(encoding="utf-8")
        s, q = CARTE.subn(carte, s)
        s = re.sub(r'<div class="grid">(?=\s*<a class="ct")', '<div class="cg">', s)
        if '<div class="cg">' not in s:
            continue
        s = re.sub(r"<!--ct-->.*?<!--/ct-->", "", s, flags=re.S).replace("</head>", STYLE + "</head>", 1)
        if '<div class="card"' in s:
            print("  · %s : une carte n'a pas été reconnue" % p.relative_to(R))
        n += q
        if s != a:
            p.write_text(s, encoding="utf-8", newline="\n")
            k += 1
    print("cartes de corrigés : %d convertie(s), %d page(s) écrite(s)" % (n, k))


if __name__ == "__main__":
    main()
