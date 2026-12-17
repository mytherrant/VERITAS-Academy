#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Corrigés des livrets numériques, publiés gratuitement sous /corriges/manuels/<ouvrage>/.

Décision de Jacques (15/12/2026) : le livret se vend, ses corrigés sont offerts.
  · une page par section de corrigés + un sommaire par ouvrage ;
  · JAMAIS les énoncés : seules les sections de corrigés sont lues (les annales, qui reproduisent les
    sujets, restent dans le livret) ;
  · correction orthographique : la LISTE DES FAUTES seulement, le texte corrigé entier est retiré ;
  · chaque corrigé porte un id (lien direct) ; ceux qui manquent sont posés ici, de façon stable.

Les sources vivent HORS du dépôt (le livret est payant) : ce script se lance sur le poste, ses pages se
commitent. Ensuite : corriges_lecons.py, habiller_pages.py, build_search_index.cjs.

    python tools/corriges_manuels.py --source <Livrets_chantier/livrets> [--seulement id,id]
"""
import argparse
import base64
import datetime
import hashlib
import html as H
import json
import re
import shutil
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_corriges as bc          # tête, pied, données structurées : une seule charte
import manuels_livrets as ml

RACINE = Path(__file__).resolve().parent.parent
SORTIE = RACINE / "corriges" / "manuels"
CLASSE = {"3e": "Classe de 3ᵉ", "1re": "Classe de 1ʳᵉ", "Tle": "Terminale"}


def est_corrige(s):
    return s.get("kind") == "corrige" or s["titre"].lower().startswith("corrigés")


def sans_texte_orthographe(h):
    """Garde le tableau des fautes, ôte le texte corrigé entier."""
    blocs = re.split(r'(?=<div class="corr")', h)
    for i, b in enumerate(blocs):
        if not re.search(r"texte corrigé", b, re.I):
            continue
        j = b.rfind("</table>", 0, re.search(r"texte corrigé", b, re.I).start())
        if j < 0:
            raise SystemExit("texte corrigé sans tableau de fautes : " + re.sub("<[^>]+>", "", b)[:80])
        avant = b[:j + 8]
        suite = ""
        # un titre de partie suivant appartient à la page, pas au bloc
        k = re.search(r"<h2|</div>\s*</article>|</article>", b[j:])
        if k:
            suite = b[j + k.start():]
        # on referme ce qui était ouvert dans le bloc
        ouverts = len(re.findall(r"<div\b", avant)) - avant.count("</div>")
        blocs[i] = avant + "</div>" * ouverts + suite
    return "".join(blocs)


def poser_ids(h, sec):
    """Un id par corrigé qui n'en a pas : corr-<section>-<partie>-ex<numéro>."""
    vus = set(re.findall(r'\bid="([^"]+)"', h))
    partie = [0]

    def un(m):
        if m.group(0).startswith("<h2"):
            partie[0] += 1
            return m.group(0)
        n = re.sub(r"\D+", "", m.group(2))
        base = "corr-%s-%d-ex%s" % (sec, partie[0], n)
        ident, k = base, 2
        while ident in vus:
            ident, k = "%s-%d" % (base, k), k + 1
        vus.add(ident)
        return '<p id="%s">%s' % (ident, m.group(1))
    return re.sub(r"<h2\b|<p>(<b>\s*(Ex(?:ercice)?\.?\s*\d+))", un, h)


def images(h, dossier):
    def un(m):
        mime, brut = m.group(1), base64.b64decode(m.group(2))
        nom = "%s.%s" % (hashlib.sha1(brut).hexdigest()[:12], mime.split("/")[1].split("+")[0].replace("jpeg", "jpg"))
        (dossier / "img").mkdir(parents=True, exist_ok=True)
        (dossier / "img" / nom).write_bytes(brut)
        return 'src="img/%s"' % nom
    return re.sub(r'src=["\']?data:(image/[\w+]+);base64,([A-Za-z0-9+/=]+)["\']?', un, h)


def equilibre(h, ou):
    d = len(re.findall(r"<div\b", h)) - h.count("</div>")
    if d:
        raise SystemExit("%s : %+d <div> non refermé(s)" % (ou, d))


def themes_de(nom, plan):
    """Ce que couvre « Chapitre 3 », « Séquence 2 », « Module 1 » : les titres du plan du livret."""
    m = re.match(r"(Chapitre|Séquence|Module) (\d+)$", nom)
    if not m:
        return ""
    genre, n = m.groups()
    L = []
    for s in plan["sections"]:
        if s.get("kind") != "chap" or est_corrige(s):
            continue
        dans = (s.get("genre"), s.get("num")) == (genre, n) or (genre == "Séquence" and re.match(r"Séquence %s\b" % n, s.get("sous") or ""))
        t = re.sub(r"^Séquence \d+ · (?:Leçon \d+ : )?", "", s["titre"]).strip()
        if dans and not re.match(r"Épreuves|Leçons? \d", t) and t not in L:
            L.append(t)
    return " · ".join(L)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", required=True)
    ap.add_argument("--seulement", default="")
    a = ap.parse_args()
    veut = {x for x in a.seulement.split(",") if x}
    css = ml.sha8(RACINE / "livrets" / "manuel.css")
    if not veut and SORTIE.exists():
        shutil.rmtree(SORTIE)
    cartes = []
    tout, jour = [], datetime.date.today().isoformat()
    for dos in sorted(Path(a.source).glob("livret-*")):
        if not (dos / "plan.json").is_file():
            continue
        plan = json.loads((dos / "plan.json").read_text(encoding="utf-8"))
        pid = plan["id"]
        if veut and pid not in veut:
            continue
        secs = [s for s in plan["sections"] if est_corrige(s)]
        if not secs:
            print("  · %-24s aucun corrigé" % pid)
            continue
        court = pid.replace("livret-", "")
        out = SORTIE / court
        shutil.rmtree(out, ignore_errors=True)
        out.mkdir(parents=True)
        niv = ml.niveau_de(plan)
        titre = plan["titre"]
        url = "%s/corriges/manuels/%s/" % (bc.SITE, court)
        achat = "/livrets/%s.html" % pid
        noms = [(s, "%s.html" % s["id"], re.sub(r"^Corrigés\s*(?:·|des|de)?\s*", "", s["titre"]).strip() or s["titre"]) for s in secs]
        noms = [(s, f, re.sub(r"^\((.*)\)$", r"\1", n)) for s, f, n in noms]  # « (séquences 1 à 3) »
        noms = [(s, f, n[0].upper() + n[1:]) for s, f, n in noms]
        liens, themes = [], {}
        for s, f, nom in noms:
            h = (dos / "sections" / s["f"]).read_text(encoding="utf-8")
            h = sans_texte_orthographe(h)
            if re.search(r"texte corrigé", h, re.I):
                raise SystemExit("%s/%s : un texte corrigé entier resterait en ligne" % (pid, s["f"]))
            h = ml.decorer(poser_ids(images(h, out), s["id"]))
            equilibre(h, "%s/%s" % (pid, s["f"]))
            n = len(re.findall(r'\bid="corr-', h))
            liens.append((f, nom, n))
            themes[f] = themes_de(nom, plan)
            nav = "".join('<a href="%s"%s>%s</a>' % (g, ' aria-current="page"' if g == f else "", H.escape(m)) for _, g, m in noms)
            t = "%s — %s : corrigés | VÉRITAS" % (nom, titre)
            d = "Corrigés gratuits : %s. %s, %s, programme MINESEC. Les énoncés sont dans le livret." % (nom, titre, CLASSE[niv])
            t, d = (x.replace("SVTEEHB", "SVT (SVTEEHB)") for x in (t, d))
            page = bc.head(t, d, url + f, 3, bc.jsonld_page(t, d, url + f, CLASSE[niv], [
                ("Accueil", bc.SITE), ("Corrigés", bc.SITE + "/corriges/"), (titre, url), (nom, url + f)]))
            page = page.replace("</head>", '<link rel="stylesheet" href="/livrets/manuel.css?v=%s">\n<style>#ph-page.cm-corr h2{flex-direction:row!important;justify-content:flex-start!important;align-items:baseline!important;text-align:left!important}.cm-corr h2 .n{margin-right:.5em}'
                                '.seqnav{height:auto!important;max-height:none!important;overflow:visible!important}'
                                '.seqnav+.intro{margin-top:0!important}'
                                '.cm-corr [id^="corr-"]{scroll-margin-top:96px}</style>\n</head>' % css, 1)
            page += ('<header class="top"><div class="wrap"><span class="badge">Corrigés · %s</span><h1>%s — %s</h1>'
                     '<p>Corrigés du livret. Les énoncés restent dans le livret ; les corrections sont gratuites.</p></div></header>\n'
                     '<div class="wrap">\n<p class="crumb"><a href="%s/">Accueil</a> › <a href="/corriges/">Corrigés</a> › <a href="./">%s</a> › %s</p>\n'
                     '<nav class="seqnav">%s</nav>\n'
                     '<div class="intro">Cherche d’abord seul, puis compare. <a href="%s">Voir le livret : cours, exercices et épreuves</a></div>\n'
                     '<div id="ph-page" class="cm-corr">\n%s\n</div>\n</div>\n'
                     % (CLASSE[niv], H.escape(titre), H.escape(nom), bc.SITE, H.escape(titre), H.escape(nom), nav, achat, h))
            (out / f).write_text(page + bc.foot(), encoding="utf-8", newline="\n")
            tout.append((url + f, "0.7"))
        t = "Corrigés : %s | VÉRITAS" % titre
        d = "Tous les corrigés du livret « %s », gratuits et sans compte. %s, programme MINESEC du Cameroun." % (titre, CLASSE[niv])
        t, d = (x.replace("SVTEEHB", "SVT (SVTEEHB)") for x in (t, d))
        page = bc.head(t, d, url, 3, bc.jsonld_page(t, d, url, CLASSE[niv], [
            ("Accueil", bc.SITE), ("Corrigés", bc.SITE + "/corriges/"), (titre, url)]))
        page += ('<header class="top"><div class="wrap"><span class="badge">Corrigés · %s</span><h1>%s</h1>'
                 '<p>Les corrigés du livret, gratuits et sans compte. Les énoncés restent dans le livret.</p></div></header>\n'
                 '<div class="wrap">\n<p class="crumb"><a href="%s/">Accueil</a> › <a href="/corriges/">Corrigés</a> › %s</p>\n'
                 '<div class="grid">%s</div>\n<p><a class="dl" href="%s"><span>Voir le livret</span></a></p>\n</div>\n'
                 % (CLASSE[niv], H.escape(titre), bc.SITE, H.escape(titre),
                    "".join('<div class="card"><h3>%s</h3>%s<a class="dl" href="%s"><span>Voir les corrigés</span></a></div>'
                            % (H.escape(m), '<p class="note">%s</p>' % H.escape(themes[f]) if themes[f] else "", f)
                            for f, m, _ in liens), achat))
        (out / "index.html").write_text(page + bc.foot(), encoding="utf-8", newline="\n")
        tout.append((url, "0.8"))
        cartes.append((court, titre, niv))
        sans = [m for _, m, n in liens if not n]
        print("  ✓ %-24s %2d pages · %4d repères%s" % (pid, len(liens), sum(n for _, _, n in liens),
                                                   (" · SANS repère : " + ", ".join(sans)) if sans else ""))
    if veut:
        print("essai partiel : plan du site inchangé")
        return
    hub = RACINE / "corriges" / "index.html"
    x = hub.read_text(encoding="utf-8")
    bloc = ('<!--cm-hub--><style>.wrap>.intro{margin-top:.6rem!important}</style><h2 class="sec">' + bc.ico("i-book-open") + 'Livrets numériques (%s)</h2>' % ", ".join(CLASSE[n].replace("Classe de ", "") for n in CLASSE if any(m == n for _, _, m in cartes)) +
            '<div class="grid">' + "".join(
                '<div class="card"><h3>%s</h3><p class="note">%s</p><a class="dl" href="manuels/%s/"><span>Voir les corrigés</span></a></div>'
                % (H.escape(t), CLASSE[n], c) for n in CLASSE for c, t, m in cartes if m == n) + '</div><!--/cm-hub-->')
    x = re.sub(r"<!--cm-hub-->.*?<!--/cm-hub-->", "", x, flags=re.S)
    if '<h2 class="sec">' not in x:
        raise SystemExit("corriges/index.html : ancre du sommaire introuvable")
    k = x.rfind('<h2 class="sec">', 0, x.find("Autres ressources VÉRITAS"))
    x = x[:k] + bloc + x[k:]
    hub.write_text(x, encoding="utf-8", newline="\n")
    sm = RACINE / "corriges" / "sitemap-corriges.xml"
    x = sm.read_text(encoding="utf-8")
    x = re.sub(r"  <url><loc>[^<]*/corriges/manuels/.*?</url>\n", "", x)
    x = x.replace("</urlset>", "".join('  <url><loc>%s</loc><lastmod>%s</lastmod><changefreq>monthly</changefreq><priority>%s</priority></url>\n'
                                       % (u, jour, p) for u, p in tout) + "</urlset>")
    sm.write_text(x, encoding="utf-8", newline="\n")
    print("✓ %d pages sous /corriges/manuels/" % len(tout))


if __name__ == "__main__":
    main()
