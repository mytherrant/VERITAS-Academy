#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
tools/manuels_imprimable.py — LA VERSION IMPRIMABLE (PDF A4) D'UN LIVRET « MANUEL »

    python tools/manuels_imprimable.py --source <dossier livrets> --id livret-maths-6e \
           --sortie "<dossier>" [--apercu 4]

Les livrets des classes intermédiaires (6e, 5e, 4e, 2nde) n'ont pas de PDF d'origine :
ils sont rédigés directement en HTML (<id>/plan.json + <id>/sections/NN.html), comme
les livrets de 3e, 1re et Tle une fois recomposés. Ce script tire le PDF à imprimer
de la MÊME source que la version numérique (tools/manuels_livrets.py) : une page de
couverture, puis chaque section sur une nouvelle page, dans la maquette livrets/manuel.css.

Sorties (HORS dépôt : contenu payant) :
  <sortie>/<Nom>.pdf            le livret complet, corrigés compris
  <sortie>/apercu/pNN.png       les premières pages en image (contrôle visuel)
"""
from __future__ import annotations

import os
import argparse
import base64
import io
import re
import html
import json
import subprocess
import sys
from pathlib import Path

for _f in (sys.stdout, sys.stderr):
    try:
        _f.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

RACINE = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RACINE / "tools"))
import manuels_livrets as ml  # noqa: E402

PLAYWRIGHT = Path.home() / "Downloads" / "Claude code" / "node_modules" / "playwright"
NOMS_MAT = {"maths": "Mathematiques", "francais": "Francais", "anglais": "Anglais", "pct": "PCT",
            "physique": "Physique-Chimie", "espagnol": "Espagnol", "allemand": "Allemand"}

# couvertures à 300 points par pouce : node tools/couvertures_livrets.cjs --impression <ce dossier>
IMPRESSION = Path.home() / "Downloads" / "VERITAS_COUVERTURES_LIVRETS"

PAGE_CSS = """
@page{size:A4;margin:12mm 11mm 14mm}
@page couverture{size:A4;margin:0}
.couv-img{page:couverture;display:block;width:210mm;height:296.8mm;break-after:page}
.couv-img+.sec-imp{break-before:auto}
html,body{background:#fff}
body{margin:0}
.sec-imp{break-before:page}
.couv{height:270mm;display:flex;flex-direction:column;justify-content:space-between;
  border-radius:14px;padding:22mm 16mm;box-sizing:border-box;color:#fff;
  background:linear-gradient(160deg,#142554 0%,#1E3A7B 62%,#%(teinte)s 100%);
  -webkit-print-color-adjust:exact;print-color-adjust:exact}
.couv .marque{font:800 15px/1.2 "VP Nunito",sans-serif;letter-spacing:.32em}
.couv .marque small{display:block;letter-spacing:.08em;font-weight:400;opacity:.8;margin-top:4px}
.couv h1{font:800 50px/1.05 "VP Nunito",sans-serif;margin:0}
.couv h1 small{display:block;font-size:22px;font-weight:400;opacity:.85;margin-bottom:10px}
.couv .cls{display:inline-block;margin-top:18px;background:#FFC93C;color:#142554;border-radius:12px;
  padding:8px 18px;font:800 30px/1 "VP Nunito",sans-serif}
.couv ul{margin:0;padding-left:18px;font:400 15px/1.7 "VP Inter",sans-serif;opacity:.95}
.bloc,.ex,.methode,.tab,.fig,.qcm,.mo-capa,.mo-fil,.duo,.epreuve p,.epreuve li{break-inside:avoid}
.exs{columns:auto;column-rule:none}
.mo-rub+.in>p:first-child{break-after:avoid}
.mo-rub,.serie,h2,h3,.partie,.methode .t{break-after:avoid}
.couv .pied{font:400 12px/1.5 "VP Inter",sans-serif;opacity:.8}
/* Étiquettes posées à cheval sur le cadre (top négatif) : le conteneur insécable réserve leur hauteur,
   sinon le saut de page laisse le haut de l'étiquette en bas de la page précédente. */
.insec{break-inside:avoid;padding-top:18px}
.insec.capa{padding-top:26px}
.insec>.bloc,.insec>.mo-capa,.insec>.mo-fil{margin-top:0}
.epreuve p:has(+ ol),.epreuve p:has(+ figure),.epreuve p:has(+ .tab),.epreuve p:has(+ .duo),.epreuve p.tit{break-after:avoid}  /* « Exercice 1 · 5 pts » jamais seul en bas de page */
h2+p.rq,.rq:has(+ .epreuve){break-after:avoid}  /* titre + remarque d’une épreuve annexée jamais seuls en bas de page */
.epreuve>.t,.epreuve p.rq{break-after:avoid}.epreuve>.t{break-inside:avoid}.epreuve>.c>:first-child{break-before:avoid}.epreuve p:has(+ figure){break-after:auto}.epreuve>.c>:last-child{break-before:avoid}.epreuve>.c:has(>p:last-child){padding-bottom:0}.epreuve>.c>p:last-child{margin-bottom:0;padding-bottom:12px}  /* le titre suit l’énoncé ; une suite de figures ne chasse plus toute l’épreuve à la page suivante */
h2[id$="-renvoi"],h2[id$="-renvoi"]+p,h2[id$="-renvoi"]+p+.tab{break-after:avoid}h2[id$="-renvoi"]+p{break-inside:avoid}  /* « Pour t’entraîner à la séquence » : titre, phrase et tableau ensemble */
.mo .qcm{margin-bottom:0}.qcm td{padding:3px 9px;line-height:1.42}.qcm th{padding:4px 7px}.qcm table{border-spacing:6px 2px;font-size:13.6px}.mo-rub:has(+ .in > .qcm){margin:10px 0 6px}.in:has(> .qcm)>p{margin:0 0 4px}.obs{break-inside:avoid;margin-top:26px}  /* questionnaire resserré, pour finir la page précédente ; « J’observe » dans la place restante */
.mo-ouv{break-inside:avoid;break-after:avoid}  /* ouverture de leçon jamais coupée entre deux pages */
.sec-imp>.mo{padding-bottom:0;min-height:0}.sec-imp>:last-child,.sec-imp>:last-child>:last-child,.sec-imp>:last-child>.in:last-child>.epreuve:last-child{margin-bottom:0;padding-bottom:0}  /* la marge finale d’une section pleine ouvrait une page blanche */
.epreuve+.epreuve,h2:has(+ .epreuve){break-before:page}  /* chaque épreuve commence sur sa page : pas de cadre vide en bas de page */
.mo h2 .n{transform:none}  /* sinon le badge déborde de 2 px sur la page précédente quand le titre ouvre une page */
"""


ETIQUETES = re.compile(r'<(div|section|aside) class=(?:"(bloc|mo-capa|mo-fil)(?:\s[^"]*)?"|(bloc|mo-capa|mo-fil)(?=[\s>]))[^>]*>')


def envelopper(h: str) -> str:
    """Enveloppe chaque cadre à étiquette débordante dans <div class="insec"> (voir PAGE_CSS)."""
    out, pos = [], 0
    for m in ETIQUETES.finditer(h):
        if m.start() < pos:
            continue  # cadre imbriqué dans un cadre déjà enveloppé
        tag = m.group(1)
        prof, i = 1, m.end()
        jeton = re.compile(r"<(/?)%s\b[^>]*>" % tag)
        while prof:
            n = jeton.search(h, i)
            if not n:
                break
            prof += -1 if n.group(1) else 1
            i = n.end()
        if prof:
            continue
        cls = "insec capa" if (m.group(2) or m.group(3)) == "mo-capa" else "insec"
        out.append(h[pos:m.start()] + f'<div class="{cls}">' + h[m.start():i] + "</div>")
        pos = i
    return "".join(out) + h[pos:]


def niveau_affiche(plan: dict) -> str:
    """Niveau court + série (« 2nde C ») : deux livrets de 2nde d'une même matière ne se confondent pas."""
    niv = ml.niveau_de(plan)
    m = re.match(r"\s*2nde\s+([A-Z]{1,2})\b", str(plan.get("niveau", "")))
    if m and niv == "2nde" and re.search(r"Seconde A et C", str(plan.get("titre", ""))):
        return "2nde A et C"  # livret commun aux deux séries (anglais, LV2 de tronc commun)
    return f"{niv} {m.group(1)}" if m and niv == "2nde" else niv


def couverture(slug: str) -> str:
    """La vraie couverture en page 1, à fond perdu (200 points par pouce) ; vide si le livret n'en a pas."""
    f = IMPRESSION / f"couverture_{slug}.png"
    if not f.is_file():
        f = RACINE / "uploads" / "oeuvres" / f"livret_{slug}.jpg"
    if not f.is_file():
        return ""
    from PIL import Image
    im = Image.open(f).convert("RGB")
    im.thumbnail((1654, 2339), Image.LANCZOS)
    t = io.BytesIO()
    im.save(t, "JPEG", quality=88, subsampling=0)
    return '<img class="couv-img" alt="Couverture" src="data:image/jpeg;base64,%s">' % base64.b64encode(t.getvalue()).decode()


def construire_html(dossier: Path) -> tuple[str, dict]:
    slug, plan, niv, complet, _ = ml.lire_ouvrage(dossier)
    niv = niveau_affiche(plan)
    teinte = ml.TEINTE.get(plan.get("matiere", ""), "142554")
    css = (RACINE / "livrets" / "manuel.css").as_uri()
    chaps = [s for s in plan["sections"] if s.get("kind", "chap") == "chap"]
    seqs = []
    for s in chaps:
        if s.get("sous") and s["sous"] not in seqs:
            seqs.append(s["sous"])
    titre_mat = re.sub(r"^Livret\s+d(?:e\s+|’|')", "", plan["titre"].split("—")[0].strip()).strip()
    titre_mat = titre_mat[:1].upper() + titre_mat[1:]  # pas de capitalize() : il écrirait « Pct »
    couv = f"""<section class="couv">
<div class="marque">CENTRE VÉRITAS<small>Le livret de l’élève · 2026-2027</small></div>
<div><h1><small>Livret d’activités</small>{html.escape(titre_mat)}</h1><span class="cls">{html.escape(niv)}</span></div>
<ul><li>Conforme à la progression harmonisée du MINESEC</li><li>Cours, exemples résolus, exercices gradués</li>
<li>Situations de compétence et évaluations de fin de séquence</li><li>Tous les corrigés</li></ul>
<div class="pied">{html.escape(" · ".join(seqs))}<br>© Centre VÉRITAS · reproduction interdite</div></section>"""
    couv = couverture(slug) or couv
    corps = "".join(f'<div class="sec-imp">{envelopper(s["html"])}</div>' for s in complet["sections"])
    # paragraphe fait du seul intitulé en gras (et de ses points) : jamais en bas de page sans sa suite
    corps = re.sub(r'<p>(<b>[^<]*</b>(?:\s*<span class="?pts"?>[^<]*</span>)?)</p>', r'<p class="tit">\1</p>', corps)
    f_css = dossier / "_fig" / "examen" / "imprime.css"  # réglages d’impression propres à ce livret (facultatif)
    propre = f_css.read_text(encoding="utf-8") if f_css.is_file() else ""
    doc = f"""<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>{html.escape(plan["titre"])}</title>
<link rel="stylesheet" href="{css}"><style>{PAGE_CSS.replace("%(teinte)s", teinte)}{propre}</style></head>
<body>{couv}{corps}</body></html>"""
    return doc, plan


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--source", required=True)
    ap.add_argument("--id", required=True)
    ap.add_argument("--sortie", required=True)
    ap.add_argument("--apercu", type=int, default=4)
    ap.add_argument("--suffixe", default="")
    a = ap.parse_args()
    dossier = Path(a.source).expanduser() / a.id
    sortie = Path(a.sortie).expanduser()
    sortie.mkdir(parents=True, exist_ok=True)
    doc, plan = construire_html(dossier)
    page = sortie / f"_{a.id}.html"
    page.write_text(doc, encoding="utf-8", newline="\n")
    niv = niveau_affiche(plan).replace(" ", "")
    nom = f"Livret_{NOMS_MAT.get(plan.get('matiere'), plan.get('matiere'))}_{niv}_Veritas{a.suffixe}.pdf"
    js = r"""
const {chromium}=require(process.argv[1]);
const [page,pdf,ap,n]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file:///'+page.replace(/\\/g,'/'));await p.evaluate(()=>document.fonts.ready);
// Les images en loading="lazy" hors écran ne sont jamais chargées par l'impression (30/12) : on les force.
await p.evaluate(async()=>{const im=[...document.images];im.forEach(i=>{i.loading='eager';if(i.dataset.src&&!i.src)i.src=i.dataset.src;});
await Promise.all(im.map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;})));});
await p.pdf({path:pdf,format:'A4',printBackground:true,preferCSSPageSize:true});
await b.close();})();
"""
    pdf = sortie / nom
    subprocess.run(["node", "-e", js, str(PLAYWRIGHT), str(page), str(pdf), "", "0"], check=True)
    # Chromium ouvre parfois une page entièrement vide avant un saut forcé (arrondi) : on la retire
    import fitz
    d = fitz.open(pdf)
    vides = [i for i, p in enumerate(d) if not p.get_text().strip() and not p.get_images() and all(g["rect"].height <= 3 or g["rect"].height > 700 for g in p.get_drawings())]  # un reste de trait en haut de page ne compte pas
    if vides:
        d.delete_pages(vides)
        d.save(str(pdf) + ".tmp", garbage=1)
        d.close()
        os.replace(str(pdf) + ".tmp", pdf)
        print("  page(s) vide(s) retirée(s) :", [i + 1 for i in vides])
    else:
        d.close()
    print("✓ PDF :", pdf)
    if a.apercu:
        import fitz
        d = fitz.open(pdf)
        ad = sortie / "apercu"
        ad.mkdir(exist_ok=True)
        for i in range(min(a.apercu, d.page_count)):
            d[i].get_pixmap(dpi=70).save(str(ad / f"p{i + 1:02d}.png"))
        print("✓ %d pages, aperçu des %d premières dans %s" % (d.page_count, min(a.apercu, d.page_count), ad))
    page.unlink()
    return 0


if __name__ == "__main__":
    sys.exit(main())
