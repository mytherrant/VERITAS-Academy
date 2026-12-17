#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
tools/manuels_livrets.py — LES LIVRETS « MANUEL » (3e, 1re, Tle), DU HTML RECOMPOSÉ À LA VENTE

    python tools/manuels_livrets.py --source <dossier livrets> --controle
    python tools/manuels_livrets.py --source <dossier livrets> --charge "~/Desktop/veritas-ftp"
    python tools/manuels_livrets.py --source ... --seulement livret-maths-3e,livret-pct-3e

<dossier livrets> contient un sous-dossier par ouvrage : <id>/plan.json + <id>/sections/NN.html.
Ces chapitres sont la recomposition HTML des livrets PDF noir et blanc reçus le
09/12/2026 (Downloads\\Nouveaux livrets), dans la maquette livrets/manuel.css.

MÊME CHAÎNE QUE LES LIVRETS DE PHILOSOPHIE (tools/philo_livrets.py) :
  · lecteur livrets/philo.js, format window.PHILO_DOC — rien de neuf côté
    serveur ni côté porte : api/livret.php livre `booklet-<slug>.js` en mode
    « autonome » comme il le fait pour philo-tle ;
  1. charge COMPLÈTE → <charge>/uploads/protected/livrets/booklet-<slug>.js
     (FTP, JAMAIS dans le dépôt : il est public) ;
  2. APERÇU gratuit → livrets/extrait-<slug>.js : l'avant-propos et DEUX
     chapitres entiers ; les autres n'y ont que leur titre ; aucun corrigé ;
  3. coquille → livrets/cahier-<slug>.html (aucun contenu) ;
  4. fiche → api/data/livrets_catalogue.json (mode autonome, prix du niveau :
     3e = 1 000 F, 1re et Tle = 1 500 F — décision de Jacques du 09/12/2026).
CONTRÔLE avant toute écriture : aperçu < 118 Ko (la CI refuse au-delà de 120),
deux chapitres offerts au plus, aucun corrigé ouvert, charge bien formée,
aucune ressource externe dans le HTML (src/href http), aucun <script>.
"""
from __future__ import annotations

import argparse
import datetime
import hashlib
import html
import json
import re
import sys
from pathlib import Path

for _f in (sys.stdout, sys.stderr):
    try:
        _f.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

RACINE = Path(__file__).resolve().parent.parent
LIVRETS = RACINE / "livrets"
CATALOGUE = RACINE / "api" / "data" / "livrets_catalogue.json"
PLAFOND_APERCU = 118 * 1024
PRIX = {"3e": 1000, "1re": 1500, "Tle": 1500}
NIVEAU_CAT = {"3e": "3e", "1re": "1ere", "Tle": "tle"}
TEINTE = {"maths": "C2185B", "physique": "0B7A8F", "pct": "0B7A8F", "chimie": "2E8540", "svt": "5A8F1A",
          "francais": "6741D9", "hg": "B4531A", "anglais": "1864AB", "espagnol": "D9480F"}


class Bloque(Exception):
    pass


def compacter(h: str) -> str:
    """Le HTML voyage dans une chaîne JSON : on ôte les guillemets d'attribut
    inutiles et les blancs entre balises (jamais dans <pre>)."""
    h = re.sub(r">\s*\n\s*<", "><", h)
    h = re.sub(r'="([^\s"\'=<>`]+)"(?!/>)', r"=\1", h)
    return h.strip()


# Icônes des grands titres de rubrique et de « Dans la vie / Vie courante » (Jacques, 15/12) :
# l'outil pose un data-i selon le libellé, manuel.css dessine l'icône.
ICONES_RUB = [
    (r"cours|avant-propos|mode d", "cours"), (r"exercice", "exo"),
    (r"objectif|bilan|annales|examen|épreuve", "exam"), (r"corrig", "corr"),
    (r"je fais le point|mémento|memento|retenir", "point"), (r"travaux pratiques|tp\b", "tp"),
    (r"méthode|methode", "meth"), (r"je lis|lecture|comprends", "lire"),
    (r"j.écris|orthographe|dictée", "ecrire"), (r"je rédige|rédaction|expression", "rediger"),
    (r"exemple", "exemple"),
]


def _icone_rub(m):
    lib = re.sub(r"<[^>]+>", "", m.group(2)).strip().lower()
    for motif, cle in ICONES_RUB:
        if re.search(motif, lib):
            return '%s data-i="%s">%s' % (m.group(1), cle, m.group(2))
    return m.group(0)


def decorer(h: str) -> str:
    h = re.sub(r'(<span class="lab")>([^<]{1,80})', _icone_rub, h)
    h = re.sub(r'<h4>(\s*(?:Dans la vie|Vie courante)\s*)</h4>', r'<h4 class="vie">\1</h4>', h)
    h = re.sub(r'<b>(\s*(?:Dans la vie|Vie courante|Dans la vie courante)\s*[.:]?\s*)</b>', r'<b class="vie">\1</b>', h)
    return h


def niveau_de(plan):
    n = str(plan.get("niveau", ""))
    if n.startswith("3"):
        return "3e"
    if n.lower().startswith("1"):
        return "1re"
    if n.lower().startswith("t"):
        return "Tle"
    raise Bloque("%s : niveau illisible « %s »" % (plan.get("id"), n))


def lire_ouvrage(dossier: Path):
    plan = json.loads((dossier / "plan.json").read_text(encoding="utf-8"))
    slug = re.sub(r"[^a-z0-9-]", "", plan["id"])
    niv = niveau_de(plan)
    mat = plan.get("matiere", "")
    secs, toc = [], []
    libres_chap = 0
    for i, s in enumerate(plan["sections"]):
        f = dossier / "sections" / s["f"]
        if not f.is_file():
            raise Bloque("%s : section manquante %s" % (slug, s["f"]))
        h = f.read_text(encoding="utf-8")
        if re.search(r"<script|\son\w+\s*=|javascript:", h, re.I):
            raise Bloque("%s/%s : script ou gestionnaire d'événement dans le HTML" % (slug, s["f"]))
        if re.search(r'\s(?:src|href)\s*=\s*["\']?(?:https?:)?//', h, re.I):
            raise Bloque("%s/%s : ressource externe (le livret doit se suffire)" % (slug, s["f"]))
        # numéros cerclés des méthodes (① ② … ❶ ❷ …) : en couleur (Jacques, 15/12) → manuel.css .nc
        h = re.sub(r'(?<!class="nc">)([①-⑳❶-❿➀-➓])', r'<span class="nc">\1</span>', h)
        h = decorer(h)
        if 'class="mo' not in h and "class=mo" not in h:
            h = '<article class="mo mat-%s">%s</article>' % (mat, h)
        kind = s.get("kind", "chap")
        if kind == "part" and s.get("libre") and i == 0:
            kind = "front"                      # l'avant-propos, ouvert d'office
        libre = bool(s.get("libre")) and kind in ("front", "chap")
        if kind == "chap" and libre:
            libres_chap += 1
        sec = {"id": s["id"], "kind": kind, "titre": s["titre"], "libre": libre,
               "couleur": TEINTE.get(mat, "142554"), "html": compacter(h)}
        if kind == "chap":
            sec["genre"] = s.get("genre", "Chapitre")
            sec["num"] = str(s.get("num", ""))
            sec["sous"] = s.get("sous", "")
        secs.append(sec)
        toc.append({"niv": "section" if kind in ("chap", "front") else "part",
                    "titre": (("%s %s — " % (sec.get("genre", ""), sec.get("num", ""))) if kind == "chap" else "") + s["titre"],
                    "sec": s["id"]})
        for t in s.get("toc", []):
            toc.append({"niv": "subsection", "titre": t[0], "sec": s["id"], "ancre": t[1]})
    if libres_chap != 2:
        raise Bloque("%s : %d chapitre(s) offert(s) au lieu de 2" % (slug, libres_chap))
    titre = plan["titre"]
    base = {"v": 1, "slug": slug, "titre": titre, "toc": toc, "labels": {}}
    complet = dict(base, sections=secs)
    apercu = dict(base, _extrait=True, sections=[
        s if s["libre"] else dict({k: v for k, v in s.items() if k != "html"}, html="") for s in secs])
    return slug, plan, niv, complet, apercu


def charge(doc):
    return "window.PHILO_DOC=" + json.dumps(doc, ensure_ascii=False, separators=(",", ":")) + ";\n"


def sha8(p: Path) -> str:
    return hashlib.sha1(p.read_bytes().replace(b"\r\n", b"\n")).hexdigest()[:8]


def version_gate():
    t = (LIVRETS / "cahier-philo-tle.html").read_text(encoding="utf-8")
    m = re.search(r"gate\.js\?v=([\w.]+)", t)
    return m.group(1) if m else "1"


def coquille(slug, titre, prix):
    t = html.escape(titre)
    return f'''<!DOCTYPE html>
<html lang="fr" data-ouvrage="{slug}" data-titre="{t}" data-prix="{prix}" data-v="{sha8(LIVRETS / f"extrait-{slug}.js")}">
<head>
<meta charset="utf-8">
<title>{t} — Centre VÉRITAS</title>
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="https://veritas-school.com/livrets/cahier-{slug}.html">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#142554">
<link rel="stylesheet" href="/livrets/manuel.css?v={sha8(LIVRETS / "manuel.css")}">
<script src="/livrets/gate.js?v={version_gate()}"></script>
<script src="/livrets/philo.js?v={sha8(LIVRETS / "philo.js")}" defer></script>
</head>
<body>
<noscript><p style="padding:20px;font:16px/1.5 system-ui">Ce livret s'affiche avec JavaScript. Active-le, puis recharge la page.</p></noscript>
</body>
</html>
'''


DEBUT, FIN = "<!-- manuels:debut (tools/manuels_livrets.py) -->", "<!-- manuels:fin -->"
CLASSES = [("3e", "3ᵉ", "BEPC"), ("1ere", "1ʳᵉ", "Probatoire"), ("tle", "Tˡᵉ", "Baccalauréat")]


def _ico(n):
    return f'<svg class="i" aria-hidden="true" focusable="false"><use href="/assets/veritas-icons.svg#{n}"/></svg>'


def cartes(cat):
    """La section « Livrets numériques » de livrets/index.html, écrite entre
    deux balises : une carte par livret « manuel » du catalogue, par classe.
    Rien n'est écrit à la main : un livret retiré du catalogue en disparaît."""
    o = cat["ouvrages"]
    out = [DEBUT,
           f'  <h2 class="sec">{_ico("i-book-open")}Livrets numériques <small class="t">%s</small></h2>' % " · ".join(
               b for a, b, _ in CLASSES if any(k.startswith("livret-") and v.get("niveau") == a for k, v in cat["ouvrages"].items())),
           '  <p class="note">Le <strong>livret de l’année</strong>, matière par matière, recomposé comme un manuel :',
           '     cours illustrés, exercices, épreuves de séquence, annales officielles et corrigés en fin de livret.',
           '     <strong>Deux leçons offertes</strong> avant l’achat ; un code, trois appareils, toute l’année.</p>']
    for niv, lib, exam in CLASSES:
        slugs = sorted(k for k, v in o.items() if k.startswith("livret-") and v.get("niveau") == niv and not v.get("retire"))
        if not slugs:
            continue
        out.append(f'  <h3 class="sec">{lib} <small class="t">{exam}</small></h3>')
        out.append('  <div class="grid">')
        for k in slugs:
            v = o[k]
            prix = format(int(v["prix"]), ",").replace(",", " ")
            out.append(f'    <div class="card cardlv" data-slug="{k}"><h3>{html.escape(v["titre"])}</h3>')
            if v.get("desc"):
                out.append(f'      <p class="note">{html.escape(v["desc"])}</p>')
            out.append('      <div class="duo">')
            out.append(f'        <a class="dl" href="{k}.html"><span>{_ico("i-key")}Ouvrir le livret</span><span class="pill prix">{prix} F</span></a>')
            out.append('      </div>')
            out.append(f'      <a class="note" href="cahier-{k}.html" style="font-weight:600">{_ico("i-eye")}Lire 2 leçons gratuitement →</a>')
            out.append('    </div>')
        out.append('  </div>')
    out.append("  " + FIN)
    return "\n".join(out)


def ecrire_cartes(cat):
    f = LIVRETS / "index.html"
    t = f.read_text(encoding="utf-8")
    bloc = cartes(cat)
    if DEBUT in t:
        t = re.sub(re.escape(DEBUT) + r".*?" + re.escape(FIN), lambda m: bloc.strip(), t, flags=re.S)
    else:
        ancre = '<h2 class="sec"><svg class="i" aria-hidden="true" focusable="false"><use href="/assets/veritas-icons.svg#i-clipboard-check"/></svg>Obtenir son code'
        if ancre not in t:
            raise Bloque("livrets/index.html : ancre « Obtenir son code » introuvable")
        t = t.replace(ancre, bloc.strip() + "\n\n  " + ancre, 1)
    f.write_text(t, encoding="utf-8", newline="\n")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", required=True)
    ap.add_argument("--charge")
    ap.add_argument("--controle", action="store_true")
    ap.add_argument("--seulement", default="")
    a = ap.parse_args()
    src = Path(a.source).expanduser()
    veut = set(x for x in a.seulement.split(",") if x)
    faits = []
    erreurs = 0
    for d in sorted(src.iterdir()):
        if not (d / "plan.json").is_file() or (veut and d.name not in veut):
            continue
        try:
            slug, plan, niv, complet, apercu = lire_ouvrage(d)
            js_c, js_a = charge(complet), charge(apercu)
            if len(js_a.encode()) > PLAFOND_APERCU:
                raise Bloque("%s : aperçu de %d Ko (plafond 118 Ko) — alléger les figures des chapitres offerts"
                             % (slug, len(js_a.encode()) // 1024))
            for s in apercu["sections"]:
                if s["kind"] == "corrige" and s["html"]:
                    raise Bloque("%s : corrigés dans l'aperçu" % slug)
            if sum(1 for s in apercu["sections"] if s["html"] and s["kind"] == "chap") > 2:
                raise Bloque("%s : plus de deux chapitres ouverts" % slug)
            if js_a.count('"libre":true') > 3:
                raise Bloque("%s : plus de trois sections ouvertes" % slug)
            prix = PRIX[niv]
            if plan.get("prix") and int(plan["prix"]) != prix:
                print("  ! %s : prix du plan %s remplacé par le prix du niveau %d" % (slug, plan["prix"], prix))
            faits.append((slug, plan, niv, prix, js_c, js_a))
            print("  ✓ %-24s %2d sections · aperçu %3d Ko · complet %5d Ko · %d F"
                  % (slug, len(complet["sections"]), len(js_a.encode()) // 1024, len(js_c.encode()) // 1024, prix))
        except Bloque as e:
            erreurs += 1
            print("  ✗ %s" % e)
    if a.controle or not faits:
        print("contrôle seul : rien n'a été écrit" if a.controle else "rien à écrire")
        return 1 if erreurs else 0
    cat = json.loads(CATALOGUE.read_text(encoding="utf-8"))
    for slug, plan, niv, prix, js_c, js_a in faits:
        (LIVRETS / f"extrait-{slug}.js").write_text(js_a, encoding="utf-8", newline="\n")
        if a.charge:
            dd = Path(a.charge).expanduser() / "uploads" / "protected" / "livrets"
            dd.mkdir(parents=True, exist_ok=True)
            (dd / f"booklet-{slug}.js").write_text(js_c, encoding="utf-8", newline="\n")
        (LIVRETS / f"cahier-{slug}.html").write_text(coquille(slug, plan["titre"], prix), encoding="utf-8", newline="\n")
        ancien = cat["ouvrages"].get(slug, {})
        cat["ouvrages"][slug] = {"titre": plan["titre"], "niveau": NIVEAU_CAT[niv], "mode": "autonome",
                                 "kinds": ["livret"], "prix": prix, "prixGuide": 0, "pages": 0, "pagesLibres": 0,
                                 "ajoute": ancien.get("ajoute") or datetime.date.today().isoformat()}
        if plan.get("desc"):
            cat["ouvrages"][slug]["desc"] = plan["desc"]
    CATALOGUE.write_text(json.dumps(cat, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")

    ecrire_cartes(cat)
    print("✓ %d livret(s) : extrait-*.js, cahier-*.html, catalogue%s"
          % (len(faits), " + charges FTP" if a.charge else " (sans charge FTP : --charge)"))
    return 1 if erreurs else 0


if __name__ == "__main__":
    sys.exit(main())
