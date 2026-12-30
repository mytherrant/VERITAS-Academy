#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
tools/corriges_livrets.py — LES CORRIGÉS DES LIVRETS, EN LIGNE ET GRATUITS

    python tools/corriges_livrets.py --source <dossier livrets> --seulement livret-maths-4e,... --controle
    python tools/corriges_livrets.py --source <dossier livrets> --seulement livret-maths-4e,...

Décision de Jacques, 25/12/2026 : les corrigés des livrets sont en accès libre.
Le livret (cours, énoncés, évaluations) reste payant.

Entrée : la ou les sections `kind: corrige` de <id>/plan.json, telles quelles.
Sortie : livrets/corriges/<id>.html ; si un livret a plusieurs sections de
corrigés, une page par section (<id>-<section>.html) et <id>.html en sommaire ;
livrets/corriges/index.html, qui liste les pages présentes, classe par classe.
Pages autonomes et légères : manuel.css, aucun script.

CONTRÔLES avant d'écrire : seules des sections de corrigés sortent ; aucun
encadré d'énoncé de cours ; aucune ressource externe ; images présentes ;
160 Ko au plus par page ; chaque exercice numéroté du livret a son corrigé.
"""
from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import manuels_livrets as M

SORTIE = M.LIVRETS / "corriges"
PLAFOND = 160 * 1024
VISE = 150 * 1024
SITE = "https://veritas-school.com"
ORDRE = ["6e", "5e", "4e", "3e", "2nde", "1re", "Tle"]
LIB = {"6e": "Sixième", "5e": "Cinquième", "4e": "Quatrième", "3e": "Troisième", "2nde": "Seconde",
       "1re": "Première", "Tle": "Terminale"}

STYLE = ("body{background:#EEF1F7}.cg-h{background:#142554;color:#fff;padding:12px 16px}"
         ".cg-h a{color:#FFC93C;font:700 15px/1.3 'VP Inter',system-ui,sans-serif;text-decoration:none}"
         ".cg{max-width:820px;margin:0 auto;padding:16px 14px 40px;font-family:'VP Inter',system-ui,sans-serif;color:#1B2340}"
         ".cg h1{font:800 26px/1.25 'VP Nunito',system-ui,sans-serif;margin:14px 0 6px}"
         ".cg-i{margin:0 0 14px;line-height:1.55}.cg-n{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px;padding:0;list-style:none}"
         ".cg-n a{display:inline-block;padding:9px 13px;border-radius:10px;background:#fff;color:#1E499B;font-weight:700;font-size:14px;text-decoration:none;box-shadow:0 1px 3px rgba(20,37,84,.14)}"
         ".cg .mo{background:#fff;border-radius:14px;overflow:hidden}.cg .mo h2{scroll-margin-top:12px}"
         ".cg-f{margin-top:22px;padding:16px;border-radius:12px;background:#FFF4D1;line-height:1.55}.cg-f a{color:#1E499B;font-weight:700}"
         ".cg-c{margin:22px 0 10px;font:800 19px/1.3 'VP Nunito',system-ui,sans-serif}"
         ".cg svg,.cg img{max-width:100%;height:auto}.cg .tab{overflow-x:auto}")



def jsonld(url, titre, desc, lang="fr"):
    """Données structurées (31/12) : ressource éducative gratuite, pour moteurs et IA."""
    import json as _j
    d = {"@context": "https://schema.org", "@type": "LearningResource", "name": titre, "description": desc,
         "url": f"{SITE}/livrets/corriges/{url}", "inLanguage": lang, "isAccessibleForFree": True,
         "learningResourceType": "Corrigé d'exercices", "educationalAlignment": {"@type": "AlignmentObject",
         "alignmentType": "educationalSubject", "targetName": "Programme officiel MINESEC (Cameroun)"},
         "provider": {"@type": "EducationalOrganization", "name": "Centre VÉRITAS", "url": SITE}}
    return '<script type="application/ld+json">' + _j.dumps(d, ensure_ascii=False).replace("</", "<\\/") + '</script>'

def page(url, titre, desc, corps, lang="fr"):
    t, d = html.escape(titre), html.escape(desc, quote=True)
    return f'''<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t} | VÉRITAS</title>
<meta name="description" content="{d}">
<meta name="robots" content="index,follow">
<meta name="theme-color" content="#142554">
<link rel="canonical" href="{SITE}/livrets/corriges/{url}">
{jsonld(url, titre, desc, lang)}
<link rel="stylesheet" href="/livrets/manuel.css?v={M.sha8(M.LIVRETS / "manuel.css")}">
<style>{STYLE}</style>
</head>
<body>
<header class="cg-h"><a href="/livrets/">Centre VÉRITAS · Livrets</a></header>
<main class="cg">
{corps}
</main>
</body>
</html>
'''


def alleger(slug, p, dessins):
    """Page trop lourde : ses plus gros dessins deviennent des fichiers publics chargés au défilement (corrigés gratuits)."""
    for d in sorted(set(re.findall(r"<svg\b.*?</svg>", p, re.S)), key=len, reverse=True):
        if len(p.encode()) <= VISE or len(d) < 1500:
            break
        seul = M.autonome(d)
        if seul:
            nom = "corrige-%s.svg" % hashlib.sha1(seul).hexdigest()[:10]
            dessins["img/%s/%s" % (slug, nom)] = seul
            p = p.replace(d, M.en_image(d, "/livrets/img/%s/%s" % (slug, nom)))
    return p


def texte(h):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", h))).strip()


def controler(slug, dossier, plan, secs):
    """Chaque exercice numéroté d'un chapitre doit avoir son corrigé (livrets de séquence)."""
    manque = []
    chaps = [s for s in plan["sections"] if s.get("kind") == "chap"]
    cor = [s for s in plan["sections"] if s.get("kind") == "corrige"]
    # livret annuel : une section de corrigés k01…k06 par séquence, un h2 par chapitre dans l'ordre ;
    # le chapitre dit sa séquence dans « sous » (« Séquence 3 »)
    paires = []
    for i, c in enumerate(cor):
        m = re.fullmatch(r"k0(\d)", c["id"])
        if not m:
            return manque                 # livrets d'examen : autre organisation, contrôlés à part
        siens = [x for x in chaps if re.search(r"S[ée]quence %s\b" % m.group(1), x.get("sous", ""))]
        k = (dossier / "sections" / c["f"]).read_text(encoding="utf-8")
        blocs = re.split(r"<h2\b[^>]*>", k)[1:]
        if blocs and "Exercices d’application" in blocs[0][:90]:
            continue                     # corrigés rangés par type (maths Tle) : pas un h2 par chapitre
        if len(blocs) < len(siens):
            manque.append("%s : %d chapitre(s) corrigé(s) pour %d" % (c["f"], len(blocs), len(siens)))
        paires += list(zip(siens, blocs))
    vus = {c["f"] for c, _ in paires}
    manque += ["%s : chapitre sans séquence ou sans corrigé" % c["f"] for c in chaps if c["f"] not in vus]
    for c, b in paires:
        h = (dossier / "sections" / c["f"]).read_text(encoding="utf-8")
        enonces = {int(n) for n in re.findall(r'<div class="ex(?: comp)?"[^>]*>\s*<span class="n">(\d+)', h)}
        reponses = set()
        for m in re.finditer(r"<(?:b|strong|h3|h4)[^>]*>\s*(?:Exercices?|Exercises?|Ejercicios?|Übung(?:en)?|Aufgaben?)\s+([^<.(]*)", b):
            nn = [int(x) for x in re.findall(r"\d+", m.group(1))]
            if len(nn) == 2 and re.search(r"\d\s*(?:à|to|a|bis|–|-)\s*\d", m.group(1)):
                nn = list(range(nn[0], nn[1] + 1))
            reponses |= set(nn)
        if enonces - reponses:
            manque.append("%s : sans corrigé %s" % (c["f"], sorted(enonces - reponses)))
        if reponses - enonces:
            manque.append("%s : corrigé sans énoncé %s" % (c["f"], sorted(reponses - enonces)))
    return manque


def fabriquer(dossier: Path):
    slug, plan, niv, complet, _ = M.lire_ouvrage(dossier)
    # photos : fichiers publics, jamais incluses en data:
    plan2 = dict(plan)
    secs = []
    for s, src in zip(complet["sections"], plan["sections"]):
        if s["kind"] != "corrige":
            continue
        h = s["html"]
        if "data:image/webp" in h:
            brut = (dossier / "sections" / src["f"]).read_text(encoding="utf-8")
            noms = re.findall(r'src="?(/livrets/img/[^\s">]+)', brut)
            it = iter(noms)
            # une image sans fichier public connu garde sa forme intégrée (31/12 : HGECM Tle)
            def _sortir(m, slug=slug):
                n = next(it, None)
                if n:
                    return 'src="%s" loading="lazy"' % n
                import base64, hashlib
                octets = base64.b64decode(m.group(1))
                nom = "k-%s.webp" % hashlib.sha1(octets).hexdigest()[:12]
                dossier_img = M.LIVRETS / "img" / slug
                dossier_img.mkdir(parents=True, exist_ok=True)
                (dossier_img / nom).write_bytes(octets)
                return 'src="/livrets/img/%s/%s" loading="lazy"' % (slug, nom)
            h = re.sub(r'src="data:image/webp;base64,([^"]+)"', _sortir, h)
            it = iter(())  # images écrites sans guillemets : toujours sorties en fichier
            h = re.sub(r'src=data:image/webp;base64,([^\s>]+)', _sortir, h)
        secs.append(dict(s, html=h, toc=src.get("toc", [])))
    if not secs:
        raise M.Bloque("%s : aucun corrigé" % slug)
    nom = plan["titre"].replace("Livret de ", "").replace("Livret d’", "").replace("Livret d'", "")
    fin = ('<p class="cg-f">Les énoncés, le cours et les évaluations sont dans le livret. '
           f'<a href="/livrets/cahier-{slug}.html">Lire un extrait gratuit du livret</a></p>')
    pages, dessins = {}, {}
    for s in secs:
        url = f"{slug}.html" if len(secs) == 1 else f"{slug}-{s['id']}.html"
        joli = nom.replace(" — ", ", ")
        titre = f"Corrigés du livret de {joli}" if not nom.startswith(("anglais", "espagnol", "allemand")) else f"Corrigés du livret d’{joli}"
        if len(secs) > 1:
            titre += " : " + s["titre"]
        nav = "".join(f'<li><a href="#{a}">{html.escape(l)}</a></li>' for l, a in s["toc"])
        corps = (f"<h1>{html.escape(titre)}</h1>\n<p class=\"cg-i\">Cherche d’abord seul, puis compare ta démarche. "
                 f"Ces corrigés sont gratuits.</p>\n" + (f'<ul class="cg-n">{nav}</ul>\n' if nav else "") + s["html"] + "\n" + fin)
        desc = f"{titre} : réponses et démarches de tous les exercices et des évaluations. Accès gratuit."
        p = alleger(slug, page(url, titre, desc, corps), dessins)
        if re.search(r"<script(?![^>]*application/ld\+json)|\s(?:src|href)=[\"']?http(?!s://veritas-school\.com/livrets/corriges/)", p, re.I):
            raise M.Bloque("%s : script ou ressource externe" % url)
        for im in re.findall(r'src="/livrets/(img/[^"]+)"', p):
            if im not in dessins and not (M.LIVRETS / im).is_file():
                raise M.Bloque("%s : image absente %s" % (url, im))
        if len(p.encode()) > PLAFOND:
            raise M.Bloque("%s : %d Ko (plafond %d)" % (url, len(p.encode()) // 1024, PLAFOND // 1024))
        ids = set(re.findall(r'\bid="?([\w-]+)', p))
        for a in re.findall(r'href="#([\w-]+)"', p):
            if a not in ids:
                raise M.Bloque("%s : ancre absente #%s" % (url, a))
        pages[url] = p
    if len(secs) > 1:
        titre = f"Corrigés du livret : {nom}"
        li = "".join(f'<li><a href="{slug}-{s["id"]}.html">{html.escape(s["titre"])}</a></li>' for s in secs)
        pages[f"{slug}.html"] = page(f"{slug}.html", titre, titre + ". Accès gratuit.",
                                     f'<h1>{html.escape(titre)}</h1>\n<ul class="cg-n">{li}</ul>\n{fin}')
    return slug, niv, nom, pages, dessins, controler(slug, dossier, plan, secs)


def etiquette(nom, niv):
    m, _, c = nom.partition(" — ")
    m = "PCT" if m.lower() == "pct" else m[:1].upper() + m[1:].replace("(lv", "(LV")
    return m + (", " + c.replace("Seconde", "2nde") if niv == "2nde" and c else "")


def sommaire():
    par = {}
    for f in sorted(SORTIE.glob("livret-*.html")):
        t = f.read_text(encoding="utf-8")
        if f'data-livret="{f.stem}"' not in t:
            continue
        niv = re.search(r'data-niveau="([^"]+)"', t).group(1)
        par.setdefault(niv, []).append((re.search(r'data-nom="([^"]+)"', t).group(1), f.name))
    corps = ["<h1>Corrigés gratuits des livrets</h1>",
             '<p class="cg-i">Tous les exercices et toutes les évaluations, avec la démarche. Choisis ta classe et ta matière.</p>']
    for n in ORDRE:
        if n in par:
            corps.append(f'<h2 class="cg-c">{LIB[n]}</h2><ul class="cg-n">' + "".join(
                f'<li><a href="{u}">{m}</a></li>' for m, u in par[n]) + "</ul>")
    return page("", "Corrigés gratuits des livrets", "Corrigés gratuits des livrets VÉRITAS, classe par classe : "
                "réponses et démarches de tous les exercices.", "\n".join(corps))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", required=True)
    ap.add_argument("--seulement", required=True, help="livrets à publier, séparés par des virgules")
    ap.add_argument("--controle", action="store_true")
    a = ap.parse_args()
    erreurs = 0
    faits = []
    for idl in [x for x in a.seulement.split(",") if x]:
        try:
            slug, niv, nom, pages, dessins, manque = fabriquer(Path(a.source).expanduser() / idl)
            marque = f'<main class="cg" data-livret="{slug}" data-niveau="{niv}" data-nom="{html.escape(etiquette(nom, niv), quote=True)}">'
            pages[f"{slug}.html"] = pages[f"{slug}.html"].replace('<main class="cg">', marque, 1)
            for m in manque:
                erreurs += 1
                print("  ✗ %s/%s" % (slug, m))
            print("  %s %-24s %d page(s) · %s Ko" % ("✗" if manque else "✓", slug, len(pages),
                                                     "/".join(str(len(p.encode()) // 1024) for p in pages.values())))
            if not manque:
                faits.append((pages, dessins))
        except M.Bloque as e:
            erreurs += 1
            print("  ✗ %s" % e)
    if a.controle:
        print("contrôle seul : rien n'a été écrit")
        return 1 if erreurs else 0
    SORTIE.mkdir(exist_ok=True)
    for pages, dessins in faits:
        for u, o in dessins.items():
            (M.LIVRETS / u).parent.mkdir(parents=True, exist_ok=True)
            (M.LIVRETS / u).write_bytes(o)
        for u, p in pages.items():
            (SORTIE / u).write_text(p, encoding="utf-8", newline="\n")
    (SORTIE / "index.html").write_text(sommaire(), encoding="utf-8", newline="\n")
    return 1 if erreurs else 0


if __name__ == "__main__":
    sys.exit(main())
