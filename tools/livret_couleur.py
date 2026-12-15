#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
tools/livret_couleur.py — MET EN COULEUR UN LIVRET PDF NOIR ET BLANC

    python tools/livret_couleur.py <entree.pdf> <sortie.pdf> [--largeur 1240]
           [--corrections corrections.json] [--pages 1-12] [--apercu dossier]

POURQUOI PAS UNE SIMPLE TEINTE GLOBALE
  Un virage « sépia » ou « duotone » sur la page entière teinte AUSSI le texte
  courant et les photos : le livret ressemble à une photocopie colorée. Ici la
  couleur suit la STRUCTURE que le PDF vectoriel décrit lui-même :
    · chaque aplat gris (get_drawings) devient une teinte de la charte VÉRITAS,
      calculée par paliers de gris (clair → bleu pâle / crème, sombre → bleu nuit) ;
    · le texte posé dessus garde son contraste (dégradé encre → teinte → blanc,
      donc l'anticrénelage reste propre) ;
    · les titres (corps > texte courant) et les mots en gras passent en bleu nuit,
      les étiquettes « Exercice / Corrigé / Piège / À retenir » prennent leur
      couleur de rôle ;
    · les images (photos, cartes) ne sont JAMAIS retouchées : leur cadre est exclu.

LES CORRECTIONS
  corrections.json : [{"page": 12, "cherche": "...", "remplace": "...", "fichier": "livret"}]
  Appliquées AVANT le rendu par caviardage PyMuPDF (le texte fautif disparaît du
  PDF) puis réécriture dans la police de base la plus proche, à la taille relevée
  sur le span d'origine. Une correction introuvable (0 ou ≥ 2 occurrences) est
  REFUSÉE et listée : jamais de remplacement au hasard.

SORTIE
  Un PDF d'images JPEG (q92, 4:4:4) à la largeur demandée : c'est l'entrée
  attendue par tools/publier_livre.py --pdf, qui le re-rastérise à sa largeur.
"""
from __future__ import annotations

import argparse
import io
import json
import re
import sys

for _f in (sys.stdout, sys.stderr):
    try:
        _f.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

import fitz  # PyMuPDF
import numpy as np
from PIL import Image

# ── Charte VÉRITAS ────────────────────────────────────────────────────────
NAVY = np.array([20, 37, 84], float)        # #142554
INK = np.array([24, 28, 44], float)         # encre du texte courant
WHITE = np.array([255, 255, 255], float)
ROLES = [  # (motif en début de span, couleur)
    (re.compile(r"^\s*(Corrig|Solution|R[ée]ponses?\b|Correction)", re.I), np.array([31, 122, 77], float)),
    (re.compile(r"^\s*(Pi[èe]ges?|Attention|Erreurs?|Danger|Mise en garde)", re.I), np.array([179, 38, 30], float)),
    (re.compile(r"^\s*(Ex(ercice)?s?\b\.?|EXERCICE|Activit[ée]|Application|Comp[ée]tence|[ÉE]preuve|Situation)", re.I), np.array([168, 104, 8], float)),
    (re.compile(r"^\s*(D[ée]finitions?|[ÀA] retenir|Retenir|L.ESSENTIEL|M[ée]thode|Propri[ée]t[ée]|Th[ée]or[èe]me|R[èe]gle|Remarque|Rappel)", re.I), NAVY),
]


def teinte(g):
    """Gris d'aplat (0 noir → 1 blanc) → couleur de la charte."""
    if g >= 0.955:
        return np.array([238, 243, 252], float)   # bleu très pâle
    if g >= 0.90:
        return np.array([255, 243, 209], float)   # crème or
    if g >= 0.80:
        return np.array([222, 233, 250], float)   # bleu pâle
    if g >= 0.55:
        return np.array([232, 190, 92], float)    # or moyen (filets, barres)
    if g >= 0.35:
        return np.array([84, 110, 170], float)    # bleu moyen
    return NAVY                                    # bandeaux sombres


def appliquer_corrections(doc, corrections, journal):
    """Caviarde puis réécrit. Retourne le nombre de corrections posées."""
    par_page = {}
    for c in corrections:
        par_page.setdefault(int(c["page"]) - 1, []).append(c)
    poses = 0
    for n, lot in sorted(par_page.items()):
        if n < 0 or n >= doc.page_count:
            journal.append("page %d hors livret : %s" % (n + 1, lot))
            continue
        page = doc[n]
        a_ecrire = []
        for c in lot:
            hits = page.search_for(c["cherche"])
            if len(hits) != 1:
                journal.append("REFUSÉE p.%d (%d occurrence(s)) : %r" % (n + 1, len(hits), c["cherche"]))
                continue
            r = hits[0]
            taille, couleur, gras = 10.0, (0, 0, 0), False
            for b in page.get_text("dict", clip=r)["blocks"]:
                for l in b.get("lines", []):
                    for s in l["spans"]:
                        if s["text"].strip():
                            taille = s["size"]
                            cc = s["color"]
                            couleur = ((cc >> 16) & 255) / 255, ((cc >> 8) & 255) / 255, (cc & 255) / 255
                            gras = bool(s["flags"] & 16) or "bold" in s["font"].lower()
            page.add_redact_annot(r, fill=None)
            a_ecrire.append((r, c["remplace"], taille, couleur, gras))
        if not a_ecrire:
            continue
        page.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE,
                              graphics=fitz.PDF_REDACT_LINE_ART_NONE)
        for r, texte, taille, couleur, gras in a_ecrire:
            police = "tibo" if gras else "tiro"
            larg = fitz.get_text_length(texte, fontname=police, fontsize=taille)
            # Si le remplaçant est plus long, on resserre le corps plutôt que de déborder.
            t = taille if larg <= r.width * 1.15 or larg == 0 else taille * r.width * 1.15 / larg
            page.insert_text((r.x0, r.y1 - (r.height - t) / 2 - t * 0.22), texte,
                             fontname=police, fontsize=t, color=couleur)
            poses += 1
    return poses


def coloriser_page(page, largeur):
    zoom = largeur / page.rect.width
    m = fitz.Matrix(zoom, zoom)
    pix = page.get_pixmap(matrix=m, colorspace=fitz.csRGB, alpha=False)
    src = np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width, 3).astype(float)
    gris = src.mean(axis=2) / 255.0
    sat = src.max(axis=2) - src.min(axis=2)
    out = src.copy()
    H, W = gris.shape

    def boite(r):
        x0, y0 = max(0, int(r.x0 * zoom)), max(0, int(r.y0 * zoom))
        x1, y1 = min(W, int(np.ceil(r.x1 * zoom))), min(H, int(np.ceil(r.y1 * zoom)))
        return (x0, y0, x1, y1) if x1 > x0 and y1 > y0 else None

    # Les images ne se retouchent pas.
    protege = np.zeros((H, W), bool)
    for info in page.get_image_info():
        b = boite(fitz.Rect(info["bbox"]))
        if b:
            protege[b[1]:b[3], b[0]:b[2]] = True
    deja_couleur = sat > 24   # ce qui est déjà en couleur ne bouge pas

    def virer(b, g, couleur_sombre, t):
        """Dégradé par morceaux : 0 → sombre, g → teinte, 1 → blanc."""
        x0, y0, x1, y1 = b
        v = gris[y0:y1, x0:x1][..., None]
        g = min(max(g, 0.02), 0.98)
        bas = couleur_sombre + (t - couleur_sombre) * (v / g)
        haut = t + (WHITE - t) * ((v - g) / (1 - g))
        res = np.where(v <= g, bas, haut)
        garde = (protege[y0:y1, x0:x1] | deja_couleur[y0:y1, x0:x1])[..., None]
        out[y0:y1, x0:x1] = np.where(garde, out[y0:y1, x0:x1], res)

    # 1. Aplats gris, dans l'ordre de peinture (le dernier peint gagne).
    for d in page.get_drawings():
        f = d.get("fill")
        if not f or len(f) != 3:
            continue
        if max(f) - min(f) > 0.04:      # aplat déjà coloré
            continue
        g = sum(f) / 3.0
        if g >= 0.985:                  # blanc : rien à teindre
            continue
        b = boite(d["rect"])
        if not b or (b[2] - b[0]) * (b[3] - b[1]) < 30:
            continue
        t = teinte(g)
        sombre = WHITE if g < 0.35 else INK   # texte clair sur bandeau sombre
        if g < 0.35:
            # bandeau : fond → bleu nuit, texte blanc → reste blanc
            virer(b, g, NAVY, NAVY)
        else:
            virer(b, g, sombre if g >= 0.55 else NAVY, t)

    # 2. Titres, gras, étiquettes de rôle.
    spans = []
    for blk in page.get_text("dict")["blocks"]:
        for l in blk.get("lines", []):
            for s in l["spans"]:
                if s["text"].strip():
                    spans.append(s)
    if spans:
        tailles = np.repeat([s["size"] for s in spans], [max(1, len(s["text"])) for s in spans])
        corps = float(np.median(tailles))
        for s in spans:
            gras = bool(s["flags"] & 16) or bool(re.search(r"bold|black|heavy|semibold|demi", s["font"], re.I))
            grand = s["size"] >= corps * 1.15
            if s["color"] not in (0, 0x111111, 0x121212, 0x1a1a1a, 0x222222, 0x333333) and s["color"] < 0x808080:
                pass
            if s["color"] > 0x808080:     # texte clair (sur bandeau) : laissé tel quel
                continue
            couleur = None
            for motif, c in ROLES:
                if motif.match(s["text"]) and (gras or grand):
                    couleur = c
                    break
            if couleur is None and (gras or grand):
                couleur = NAVY
            if couleur is None:
                continue
            b = boite(fitz.Rect(s["bbox"]))
            if not b:
                continue
            x0, y0, x1, y1 = b
            v = gris[y0:y1, x0:x1][..., None]
            zone = out[y0:y1, x0:x1]
            fond = zone[(v[..., 0] > 0.85)]
            fond = fond.mean(axis=0) if len(fond) else WHITE
            if fond.mean() < 128:        # fond sombre : on ne touche pas
                continue
            # encre → couleur de rôle, en conservant l'anticrénelage vers le fond local
            a = np.clip((0.85 - v) / 0.85, 0, 1)
            res = couleur * a + fond * (1 - a)
            masque = (v < 0.85) & ~(protege[y0:y1, x0:x1] | deja_couleur[y0:y1, x0:x1])[..., None]
            out[y0:y1, x0:x1] = np.where(masque, res, zone)

    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), "RGB")


def plage(s, total):
    if not s:
        return list(range(total))
    pages = []
    for morceau in s.split(","):
        if "-" in morceau:
            a, b = morceau.split("-")
            pages += list(range(int(a) - 1, min(total, int(b))))
        else:
            pages.append(int(morceau) - 1)
    return [p for p in pages if 0 <= p < total]


def main():
    ap = argparse.ArgumentParser(description="Met en couleur un livret PDF noir et blanc.")
    ap.add_argument("entree")
    ap.add_argument("sortie")
    ap.add_argument("--largeur", type=int, default=1240)
    ap.add_argument("--qualite", type=int, default=92)
    ap.add_argument("--corrections")
    ap.add_argument("--pages", help="ex. 1-12,40 (défaut : tout)")
    ap.add_argument("--apercu", help="dossier où écrire aussi les JPEG de contrôle")
    ap.add_argument("--sans-couleur", action="store_true", help="pages déjà en couleur : corrections seules")
    o = ap.parse_args()

    doc = fitz.open(o.entree)
    journal = []
    if o.corrections:
        corr = json.load(io.open(o.corrections, encoding="utf-8"))
        n = appliquer_corrections(doc, corr, journal)
        print("corrections posées : %d / %d" % (n, len(corr)))
        for j in journal:
            print("  " + j)

    sortie = fitz.open()
    import os
    if o.apercu:
        os.makedirs(o.apercu, exist_ok=True)
    for n in plage(o.pages, doc.page_count):
        page = doc[n]
        if o.sans_couleur:
            z = o.largeur / page.rect.width
            pix = page.get_pixmap(matrix=fitz.Matrix(z, z), colorspace=fitz.csRGB, alpha=False)
            im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        else:
            im = coloriser_page(page, o.largeur)
        buf = io.BytesIO()
        im.save(buf, format="JPEG", quality=o.qualite, subsampling=0, optimize=True)
        if o.apercu:
            im.save(os.path.join(o.apercu, "p%03d.jpg" % (n + 1)), quality=85)
        np_ = sortie.new_page(width=page.rect.width, height=page.rect.height)
        np_.insert_image(np_.rect, stream=buf.getvalue())
    sortie.save(o.sortie, deflate=True)
    print("%s : %d pages en couleur" % (o.sortie, sortie.page_count))
    if journal:
        sys.exit(0)


if __name__ == "__main__":
    main()
