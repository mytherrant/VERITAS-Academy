#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
tools/pages_ouvrages.py — UNE PAGE D'ATTERRISSAGE PAR CAHIER

    python tools/pages_ouvrages.py            # écrit les pages manquantes
    python tools/pages_ouvrages.py --controle # ne rien écrire, vérifier

POURQUOI CE FICHIER EXISTE
  Quinze cahiers sont au catalogue et se vendent. Cinq seulement avaient leur
  page : `livrets/6e.html`, `5e.html`, `4e.html`, `3e.html`, `bord-6e.html`.
  Les dix autres se vendaient par le lecteur générique `cahier.html?o=<slug>`
  — ce qui FONCTIONNE (vérifié en production le 31/08/2026 sur `?o=tle` : la
  page s'ouvre et demande le code), mais ne laisse aucune entrée dans les
  moteurs de recherche. Un parent qui cherche « cahier de français 2nde
  Cameroun » ne pouvait pas tomber sur le nôtre : il n'existait aucune page à
  indexer pour lui.

CE QUE CES PAGES SONT, ET NE SONT PAS
  Ce ne sont PAS les coquilles verrouillées produites par `publier.py` — celles
  d'un cahier interactif exigent la source `.dc.html`, que la CI n'a pas et que
  ce script ne doit pas supposer. Ce sont des pages de PRÉSENTATION : elles
  nomment l'ouvrage, montrent sa couverture, disent son prix et comment le code
  fonctionne, puis mènent au lecteur.

  ⚠️ ELLES NE DÉCRIVENT PAS LE CONTENU DE L'OUVRAGE. Le catalogue ne porte que
  le titre, le niveau, le mode et le prix : tout ce qu'on écrirait de plus
  serait inventé, et un cahier de 2ⁿᵈᵉ n'a pas les mêmes séquences qu'un cahier
  de Tˡᵉ. Ce qui est dit ici est vrai de TOUS les cahiers de la famille — la
  forme, le fonctionnement, le prix — et rien d'autre. Le jour où quelqu'un
  rédige un sommaire réel par ouvrage, il remplace `resume` ci-dessous.

STYLE
  Aucune feuille nouvelle, aucune classe nouvelle : la page emprunte celles de
  `assets/veritas-pages.css` (`header.top`, `.badge`, `.wrap`, `.intro`,
  `.duo .bloc`, `.card`, `.dl`, `.pill`, `.note`). C'est ce qui garantit
  qu'elle ne « décale » pas visuellement par rapport au reste du site.
"""
from __future__ import annotations

import argparse
import html
import json
import re
import sys
from pathlib import Path

for _f in (sys.stdout, sys.stderr):          # console Windows en cp1252
    try:
        # Sans cette ligne, le « ✓ » du message de SUCCÈS lève une
        # UnicodeEncodeError sur le poste du propriétaire : le script part en
        # traceback, code 1 — il échoue au moment précis où tout va bien.
        # Même remède que tools/publier.py, pour la même raison.
        _f.reconfigure(encoding="utf-8", errors="replace")
    except Exception:
        pass

RACINE = Path(__file__).resolve().parent.parent
CATALOGUE = RACINE / "api" / "data" / "livrets_catalogue.json"
SORTIE = RACINE / "livrets"
COUVERTURES = RACINE / "uploads" / "oeuvres"
SITE = "https://veritas-school.com"

# ── Ce qu'on peut dire de vrai, par famille ────────────────────────────────
# Les deux textes viennent de `livrets/index.html`, où ils décrivent déjà ces
# deux produits. Les répéter ici garde une seule version de la vérité.
FAMILLES = {
    "livret": {
        "etiquette": "Livret d'activités",
        "phrase": "Le livret d'activités, tel quel, mais dans le navigateur : "
                  "l'élève écrit ses réponses, coche, relie, remplit les grilles.",
        "resume": [
            ("Pour l'apprenant",
             "son travail est gardé et le suit d'un appareil à l'autre ; la correction "
             "s'ouvre dès qu'il a répondu, sans attendre le cours suivant pour savoir "
             "s'il avait juste."),
            ("Pour l'enseignant",
             "avec le code du Guide pédagogique, il lit les copies de sa classe, annote "
             "l'exercice qu'il vient de lire et met une note."),
        ],
    },
    "bord": {
        "etiquette": "Le Bord — cahier complet",
        "phrase": "Le cahier complet : les leçons, les textes d'auteur, les exercices "
                  "et les corrigés modèles. C'est la référence, pas le cahier de brouillon.",
        "resume": [
            ("Pour l'apprenant",
             "il y retrouve la règle expliquée et voit à quoi ressemble une réponse "
             "attendue, ce qu'un exercice corrigé seul ne montre jamais."),
            ("Pour l'enseignant",
             "la progression entière sous les yeux pour préparer sa séquence, avec les "
             "corrigés déjà rédigés."),
        ],
    },
    # Les quatre cahiers d'œuvres du collège (08/09/2026). Trois œuvres par
    # niveau, sept temps par œuvre, et des exercices qu'aucun autre cahier du
    # site ne porte : mots croisés, mots mêlés, cartes mentales, appariements.
    # C'est pour eux qu'existe le mode « autonome » — ils apportent leur moteur.
    "oeuvres1c": {
        "etiquette": "Étude des œuvres intégrales",
        "phrase": "Les trois œuvres au programme, étudiées en sept temps chacune : "
                  "on ouvre le livre, on lit, on écrit, on joue, on s'évalue.",
        "resume": [
            ("Pour l'apprenant",
             "il ne lit pas un résumé : il lit les œuvres, guidé passage par passage, "
             "et révise par des jeux — mots croisés, mots mêlés, cartes mentales."),
            ("Pour l'enseignant",
             "avec le code enseignant, les corrigés rédigés des trois œuvres et la "
             "conduite de chaque séquence."),
        ],
    },
}


# « Mon cahier de français », 1ʳᵉ édition (2nde, 1ʳᵉ, Tˡᵉ — 19/09/2026). Une
# AUTRE édition que les Bords en ligne, vendue à côté d'eux. Ce qui est dit ici
# est ce que dit sa couverture, vérifié sur le contenu produit : synthèses de
# cours (« L'essentiel »), 650 à 913 questions par cahier, les œuvres au
# programme, la méthodologie, des épreuves par séquence et type examen. Rien
# sur des corrigés : ces éditions n'en livrent pas.
FAMILLES["edition"] = {
    "etiquette": "Mon cahier de français — 1ʳᵉ édition",
    "phrase": "Les synthèses de tous les cours de langue, des centaines d'exercices "
              "sur des textes d'auteur, l'étude des œuvres au programme, la "
              "méthodologie pas à pas et des sujets type examen.",
    "resume": [
        ("Pour l'apprenant",
         "il répond dans la page, question après question, et retrouve son travail "
         "d'un appareil à l'autre."),
        ("Pour l'enseignant",
         "la progression de l'année et les épreuves par séquence, prêtes à donner "
         "en classe."),
    ],
}


# Les deux livrets de philosophie (28/10/2026) : Terminale A4 et Première
# ABI. Ce qui est dit ici est ce que porte le livret, vérifié sur son
# contenu : méthode du commentaire et de la dissertation, une fiche par
# chapitre de la progression, des copies modèles rédigées, des épreuves
# types et leurs corrigés en fin de livret.
FAMILLES["philo"] = {
    "etiquette": "Livret d'activités de philosophie",
    "phrase": "Le livret de philosophie tel qu'il est imprimé, mis en page pour "
              "l'écran : la méthode, une fiche par chapitre du programme, des "
              "copies modèles rédigées et des épreuves corrigées.",
    "resume": [
        ("Pour l'élève",
         "il lit la leçon, s'entraîne dans la page — lignes d'écriture, cases à "
         "cocher, grilles — et vérifie ses réponses dans les corrigés du livret."),
        ("Pour l'enseignant",
         "la progression harmonisée sous les yeux, chapitre par chapitre, avec "
         "les textes, les sujets et les copies modèles prêts pour la classe."),
    ],
}


# Les livrets « manuel » du collège et du lycée (09/12/2026 : 3e, 1re, Tle,
# toutes matières) : le livret imprimé recomposé en manuel numérique, deux
# leçons offertes. Ce qui est dit est vrai de chacun : cours illustrés,
# exercices, épreuves de séquence, annales officielles et corrigés en fin
# d'ouvrage (consigne de production, vérifiée livret par livret).
RACINE_CM = Path(__file__).resolve().parent.parent / "corriges" / "manuels"
FAMILLES["manuel"] = {
    "etiquette": "Livret numérique",
    "phrase": "Le livret de l'année recomposé comme un manuel : cours illustrés, "
              "exercices, épreuves de séquence, annales officielles et corrigés.",
    "resume": [
        ("Pour l'élève",
         "il apprend la leçon, s'entraîne sur les exercices et les épreuves, puis "
         "vérifie ses réponses dans les corrigés en fin de livret."),
        ("Pour l'enseignant",
         "la progression de l'année chapitre par chapitre, avec des exercices et "
         "des épreuves prêts pour la classe."),
    ],
}


# Les livrets de la 6e à la 2nde (26/12/2026) : mêmes auteurs, même prix que la
# 3e, mais PAS d'annales officielles (aucun examen national dans ces classes) et
# des corrigés gratuits en ligne. Le modèle « manuel » promettait les deux à tort.
FAMILLES["intermediaire"] = {
    "etiquette": "Livret numérique",
    "phrase": "Le livret de l'année, séquence par séquence : l'essentiel de chaque "
              "leçon, des exemples résolus, des exercices gradués et des évaluations.",
    "resume": [
        ("Pour l'élève",
         "il revoit l'essentiel, s'entraîne du plus simple au plus difficile, puis "
         "vérifie sa démarche dans les corrigés."),
        ("Pour l'enseignant",
         "la progression harmonisée de l'année, avec des exercices, des situations "
         "de compétence et des évaluations prêts pour la classe."),
    ],
}


def intermediaire(slug: str) -> bool:
    return bool(re.match(r"livret-[a-z]+-(6e|5e|4e|2nde[a-z]*)$", slug))


def offertes(slug: str) -> int:
    """Leçons réellement ouvertes dans l'aperçu : la page l'annonce, elle le compte."""
    f = SORTIE / f"extrait-{slug}.js"
    if not f.is_file():
        return 0
    d = json.loads(re.search(r"PHILO_DOC\s*=\s*(\{.*\})", f.read_text(encoding="utf-8"), re.S).group(1))
    return sum(1 for s in d["sections"] if s.get("libre") and s.get("kind") == "chap")


def famille(slug: str) -> dict:
    if intermediaire(slug):
        return FAMILLES["intermediaire"]
    if slug.startswith("livret-"):
        return FAMILLES["manuel"]
    if slug.startswith("philo-"):
        return FAMILLES["philo"]
    # Avant « bord- » : `bord-2nde-ed1` commence comme un Bord mais n'en est pas un.
    if slug.endswith("-ed1"):
        return FAMILLES["edition"]
    if slug.startswith("bord-"):
        return FAMILLES["bord"]
    # ⚠️ « oeuvres- » ET « oeuvre- » NE SONT PAS LE MÊME PRÉFIXE, et c'est
    # volontaire : `oeuvre-tartuffe` est le cahier d'UNE œuvre du 2ⁿᵈ cycle,
    # `oeuvres-6e` couvre les TROIS œuvres d'un niveau du collège. Le test
    # porte sur la chaîne entière, tiret compris, pour que l'un ne réponde
    # jamais à la place de l'autre.
    if slug.startswith("oeuvres-"):
        return FAMILLES["oeuvres1c"]
    return FAMILLES["livret"]


_SPRITE = None


def ico(nom: str) -> str:
    """⚠️ UNE ICÔNE ABSENTE NE FAIT PAS D'ERREUR : elle ne dessine RIEN.
    `<use href="…#i-cart">` sur un identifiant qui n'existe pas laisse un carré
    vide, sans un mot dans la console. La première version de ce script
    employait `i-cart`, qui n'est pas dans le sprite — dix pages seraient
    parties avec un bouton d'achat sans pictogramme. On vérifie donc à la
    production, là où l'erreur est encore réparable."""
    global _SPRITE
    if _SPRITE is None:
        p = RACINE / "assets" / "veritas-icons.svg"
        _SPRITE = p.read_text(encoding="utf-8", errors="replace") if p.is_file() else ""
    if _SPRITE and f'id="{nom}"' not in _SPRITE:
        raise SystemExit(f"✗ icône « {nom} » absente de assets/veritas-icons.svg — "
                         f"elle ne dessinerait rien. Choisis-en une qui existe.")
    return (f'<svg class="i" aria-hidden="true" focusable="false">'
            f'<use href="/assets/veritas-icons.svg#{nom}"/></svg>')


def sans_accents_titre(titre: str) -> str:
    """Le titre porte des exposants (6ᵉ, 2ⁿᵈᵉ, Tˡᵉ). Ils sont justes à l'écran
    mais illisibles pour un moteur de recherche, qui n'indexe pas « 2ⁿᵈᵉ »
    comme « 2nde ». On ajoute donc la forme simple dans la description."""
    remp = {"ᵉ": "e", "ʳ": "r", "ⁿ": "n", "ᵈ": "d", "ˡ": "l", "—": "-"}
    for a, b in remp.items():
        titre = titre.replace(a, b)
    return re.sub(r"\s+", " ", titre).strip()


def page(slug: str, o: dict) -> str:
    f = famille(slug)
    titre = str(o.get("titre") or slug)
    prix = int(o.get("prix") or 0)
    niveau = str(o.get("niveau") or "")
    # ── LA PORTE N'EST PAS LA MÊME POUR TOUS LES OUVRAGES ────────────────────
    # `cahier.html` est le moteur GÉNÉRIQUE : il lit `window.CAHIER_BLOCS`, et
    # sait rendre les vingt cahiers qui parlent ce format. Un cahier autonome
    # apporte le sien (`support-oi.js`) et pose une autre globale : envoyé sur
    # `cahier.html`, l'acheteur y lirait « contenu pas encore déposé » sur un
    # ouvrage complet et payé. Le mode dit où l'on ouvre, ici comme dans
    # `vrt_livret_etat()` — un seul endroit décide, des deux côtés.
    autonome = str(o.get("mode") or "") == "autonome"
    porte = f"cahier-{slug}.html" if autonome else f"cahier.html?o={slug}"
    a_couv = (COUVERTURES / f"livret_{slug}.jpg").is_file()
    # Versionnée par le CONTENU (le cache sert les images « immutable » un an) :
    # une couverture remplacée change d'adresse. Pas la date du fichier : la CI
    # rejoue ce script sur un checkout neuf, où toutes les dates sont celles du
    # clonage, et la page changerait à chaque déploiement.
    v = ""
    if a_couv:
        import hashlib
        v = "?v=" + hashlib.sha1((COUVERTURES / f"livret_{slug}.jpg").read_bytes()).hexdigest()[:8]
    couv_rel = f"/uploads/oeuvres/livret_{slug}.jpg{v}"
    simple = sans_accents_titre(titre)
    # Le titre part dans du JavaScript, pas dans du HTML : `html.escape` y
    # écrirait « &#39; » que le visiteur lirait tel quel sur l'écran de
    # paiement. json.dumps produit un littéral JS correct, apostrophes et
    # exposants compris ; `</` est coupé pour qu'un titre ne puisse jamais
    # fermer la balise <script> qui le porte.
    titre_js = json.dumps(titre, ensure_ascii=False).replace("</", "<\\/")

    # ── CE QUE GOOGLE AFFICHE, ET DONC CE QUI DÉCIDE DU CLIC ─────────────────
    # Le titre faisait 74 à 91 signes et la description 211 à 238 : Google
    # coupe le premier vers 60, la seconde vers 155. La moitié de ce qu'on
    # écrivait n'atteignait personne — et ce qui tombait était la fin, donc le
    # prix et le niveau, c'est-à-dire les deux informations qui décident.
    #
    # Un cahier d'œuvre porte un titre à rallonge (« Tartuffe ou l'Imposteur —
    # Cahier de l'œuvre intégrale »). On garde le nom de l'ŒUVRE, qui est ce
    # qu'on tape dans Google, et on remplace la queue par le niveau : c'est
    # l'autre mot de la requête réelle (« Tartuffe 2nde »).
    # ⚠️ NE COUPER AU TIRET QUE LA OU LE TIRET SEPARE L'OEUVRE DE SA MENTION.
    # Un cahier d'oeuvre s'appelle « Tartuffe - Cahier de l'oeuvre integrale » :
    # couper garde « Tartuffe », qui est la requete. Un Bord s'appelle « Bord -
    # Cahier de francais 6e » : couper garde « Bord », et les SEPT Bords se
    # retrouvent avec le meme titre. Google appelle cela du contenu duplique, et
    # tests/banc_pages_ouvrages.cjs l'a refuse — a raison : sept pages qui
    # portent le meme nom se font concurrence entre elles.
    court = (simple.split(" - ")[0].strip()
             if (" - " in simple and slug.startswith("oeuvre-")) else simple)
    # Le niveau du catalogue est un identifiant (`tle`, `1ere`), pas un mot :
    # « cahier de l'œuvre tle » se lit mal et ne correspond à aucune requête.
    # On écrit ce qu'un élève tape et ce qu'un parent reconnaît.
    NIVEAUX = {"6e": "6e", "5e": "5e", "4e": "4e", "3e": "3e",
               "2nde": "2nde", "1ere": "1re", "tle": "Terminale"}
    niv_court = NIVEAUX.get(niveau.strip().lower(), sans_accents_titre(niveau) or "")
    # Un titre d'œuvre à rallonge mangerait les 60 signes à lui seul
    # (« Poèmes sauvages éclairés au feu de brousse »). On coupe sur un mot,
    # jamais au milieu — un titre tronqué net se lit comme une erreur.
    if len(court) > 34:
        court = court[:33].rsplit(" ", 1)[0] + "…"
    prix_lisible = format(prix, ",").replace(",", " ")
    philo = slug.startswith("philo-")
    manuel = slug.startswith("livret-")
    if manuel:
        # On cherche « SVT », pas le sigle officiel : les deux figurent.
        nom_seo = sans_accents_titre(titre).replace("SVTEEHB", "SVT (SVTEEHB)")
        titre_seo = f"{nom_seo} — en ligne"
        desc = (f"{nom_seo} : l'essentiel du cours, exercices gradués, évaluations "
                f"et corrigés. {'Deux leçons offertes' if offertes(slug) == 2 else 'Une leçon offerte'}. "
                f"{prix_lisible} FCFA l'année.") if intermediaire(slug) else (
                f"{nom_seo} : cours illustrés, exercices, épreuves, "
                f"annales officielles et corrigés. Deux leçons offertes. "
                f"{prix_lisible} FCFA l'année.")
    elif philo:
        serie = "Terminale A4" if niveau == "tle" else "Première A4"
        titre_seo = f"Livret de philosophie {serie} — en ligne"
        desc = (f"Livret d'activités de philosophie {serie} : méthode du commentaire "
                f"et de la dissertation, fiches par chapitre, copies modèles, "
                f"épreuves corrigées. {prix_lisible} FCFA l'année.")
    elif autonome:
        # Ce que tape un parent : « œuvres au programme 6e Cameroun ». Le titre
        # du catalogue (« Étude des œuvres intégrales — 6ᵉ ») dit déjà les deux
        # mots, mais avec un exposant que Google n'indexe pas comme « 6e ».
        titre_seo = f"Œuvres intégrales {niv_court} — cahier d'étude".strip()
        desc = (f"Les trois œuvres au programme de {niv_court} étudiées en ligne : "
                f"lecture guidée, exercices, jeux de révision et corrigés. "
                f"{prix_lisible} FCFA l'année.")
    elif slug.endswith("-ed1"):
        # Pas de « correction immédiate » : ces éditions n'ont pas de corrigés.
        # Et pas le titre du catalogue, dont la coupe à 34 signes donnait
        # « Mon cahier de français 1re - 1re… ».
        titre_seo = f"Cahier de français {niv_court}, 1re édition — en ligne"
        desc = (f"Mon cahier de français {niv_court}, 1re édition : cours, exercices "
                f"sur textes d'auteur, œuvres au programme, sujets type examen. "
                f"{prix_lisible} FCFA l'année.")
    elif slug.startswith("oeuvre-"):
        titre_seo = f"{court} — cahier d'œuvre {niv_court}".strip()
        desc = (f"{court} : le cahier de l'œuvre intégrale {niv_court}, à remplir en "
                f"ligne. Lectures méthodiques, texte numéroté, devoirs rédigés. "
                f"{prix_lisible} FCFA l'année.")
    else:
        titre_seo = f"{court} — cahier interactif"
        desc = (f"{court} : le cahier à remplir en ligne, correction immédiate. "
                f"{prix_lisible} FCFA l'année, code d'accès par Orange Money, "
                f"MoMo ou carte.")
    # On mesure plutôt que d'espérer : une description tronquée par le moteur
    # vaut mieux qu'une description tronquée AU MILIEU D'UN MOT.
    if len(desc) > 158:
        desc = desc[:155].rsplit(" ", 1)[0] + "…"

    # La signature « | VÉRITAS » coûte dix signes sur soixante. Elle aide la
    # reconnaissance de la marque quand il reste de la place ; elle la dessert
    # quand elle pousse le NOM DE L'ŒUVRE hors du titre affiché — or c'est lui
    # qu'on cherche. On la pose donc seulement si elle tient.
    titre_complet = titre_seo + " | VÉRITAS"
    if len(titre_complet) > 60:
        titre_complet = titre_seo

    # ── L'ENCADRÉ DU BAS PARLE DU PRODUIT QU'ON REGARDE ──────────────────
    # « Livret ou Bord ? » est la bonne question devant un livret ou un Bord —
    # ce sont deux ouvrages jumeaux, au même prix, et beaucoup d'élèves n'en
    # prennent qu'un. Devant un cahier d'œuvres, elle n'a pas de sens : il n'a
    # pas de jumeau, il vient en plus. Poser la mauvaise question au bas d'une
    # page de vente, c'est envoyer comparer ailleurs quelqu'un qui était prêt.
    if intermediaire(slug):
        deux = offertes(slug) == 2
        quoi, lire = ("deux leçons entières", "les deux leçons gratuites") if deux else ("une leçon entière", "la leçon gratuite")
        encadre_famille = f'''<div class="card" style="margin-top:1rem">
    <h3>{ico('i-eye')}{'Deux leçons' if deux else 'Une leçon'} à lire avant d'acheter</h3>
    <p>L'avant-propos et {quoi} s'ouvrent sans code : on voit exactement ce que l'on
       achète. Le reste du livret s'ouvre avec le code d'accès.</p>
    <a class="dl" href="{porte}"><span>{ico('i-eye')}Lire {lire}</span><span class="pill gris">sans code</span></a>
  </div>'''
    elif philo or manuel:
        encadre_famille = f'''<div class="card" style="margin-top:1rem">
    <h3>{ico('i-eye')}Deux leçons à lire avant d'acheter</h3>
    <p>L'avant-propos et deux leçons entières s'ouvrent sans code{"" if manuel else ", dans la mise en page du livret imprimé"} :
       on voit exactement ce que l'on achète. Le reste du livret — tous les
       chapitres, les épreuves et leurs corrigés — s'ouvre avec le code d'accès.</p>
    <a class="dl" href="{porte}"><span>{ico('i-eye')}Lire les deux leçons
      gratuites</span><span class="pill gris">sans code</span></a>
  </div>'''
    elif autonome:
        encadre_famille = f'''<div class="card" style="margin-top:1rem">
    <h3>{ico('i-book-open')}Ce cahier remplace-t-il les livres ?</h3>
    <p>Non, et c'est le seul point sur lequel il ne cède pas : il faut lire les
       trois œuvres. Il accompagne la lecture — il situe chaque passage,
       l'explique, et vérifie qu'on a compris. L'élève y répond dans la page,
       et révise par des jeux : mots croisés, mots mêlés, cartes mentales.</p>
    <a class="dl" href="{porte}?extrait=1"><span>{ico('i-eye')}Lire deux chapitres
      gratuitement</span><span class="pill gris">sans code</span></a>
  </div>'''
    elif slug.endswith("-ed1"):
        encadre_famille = f'''<div class="card" style="margin-top:1rem">
    <h3>{ico('i-book')}Une autre édition que le Bord</h3>
    <p>Ce cahier et le <strong>Bord</strong> de la même classe sont deux éditions
       différentes, vendues séparément. Celle-ci suit le plan du cahier imprimé
       « Collection VÉRITAS » : langue, littérature, méthodologie, puis les
       épreuves.</p>
    <a class="dl" href="/livrets/"><span>{ico('i-book-open')}Voir tous les cahiers</span>
      <span class="pill gris">comparer</span></a>
  </div>'''
    else:
        encadre_famille = f'''<div class="card" style="margin-top:1rem">
    <h3>{ico('i-book')}Livret ou Bord ?</h3>
    <p>Ce sont deux ouvrages distincts, au même prix : le <strong>Livret</strong>
       pour travailler — l'élève y écrit — et le <strong>Bord</strong> pour
       comprendre et réviser, avec les leçons et les corrigés modèles.
       Beaucoup d'élèves n'en prennent qu'un.</p>
    <a class="dl" href="/livrets/"><span>{ico('i-book-open')}Comparer et choisir</span>
      <span class="pill gris">tous les cahiers</span></a>
  </div>'''

    note_bas = ('<p class="note">Les corrigés de ce livret sont dans le livret '
                "lui-même, en fin d'ouvrage, et s'ouvrent avec le code.</p>"
                if (philo or manuel) else
                '<p class="note">Les corrigés des cahiers restent gratuits et sans compte sur\n'
                '     <a href="/corriges/">la page des corrigés</a>. Ce cahier-ci est l\'ouvrage\n'
                '     lui-même, à remplir en ligne.</p>')

    if intermediaire(slug) and (SORTIE / "corriges" / f"{slug}.html").is_file():
        note_bas = (f'<p class="note"><a href="/livrets/corriges/{slug}.html">Tous les corrigés de ce livret</a> sont aussi en ligne, '
                    "gratuits et sans compte. Les énoncés restent dans le livret.</p>")
    if manuel and (RACINE_CM / slug.replace("livret-", "") / "index.html").is_file():
        note_bas = ('<p class="note"><a href="/corriges/manuels/%s/">Tous les corrigés de ce livret</a> sont aussi en ligne, '
                    "gratuits et sans compte. Les énoncés restent dans le livret.</p>" % slug.replace("livret-", ""))

    resume = "".join(
        f'<p><b>{html.escape(qui)}</b> — {html.escape(quoi)}</p>'
        for qui, quoi in f["resume"]
    )

    couverture = (
        f'<img src="{couv_rel}" alt="Couverture — {html.escape(titre)}" '
        f'width="620" height="877" loading="lazy" decoding="async" '
        f'style="width:100%;height:auto;border-radius:10px;display:block">'
        if a_couv else
        f'<p class="note">Couverture à venir.</p>'
    )

    # Le produit structuré : ce qui permet à Google d'afficher le prix. On ne
    # déclare que ce qu'on sait — pas d'avis, pas de note, pas de stock.
    jsonld = json.dumps({
        "@context": "https://schema.org",
        "@type": "Product",
        "name": titre,
        "description": desc,
        "brand": {"@type": "Brand", "name": "Centre VÉRITAS"},
        "image": f"{SITE}{couv_rel}" if a_couv else None,
        "offers": {
            "@type": "Offer",
            "price": str(prix),
            "priceCurrency": "XAF",
            "url": f"{SITE}/livrets/{slug}.html",
            "availability": "https://schema.org/InStock",
        },
    }, ensure_ascii=False)
    jsonld = json.dumps(json.loads(jsonld.replace('"image": null,', '')), ensure_ascii=False)

    return f"""<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(titre_complet)}</title>
<meta name="description" content="{html.escape(desc)}">
<meta name="robots" content="index,follow">
<meta property="og:title" content="{html.escape(titre_seo)} — Centre VÉRITAS">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:type" content="product">
<meta property="og:url" content="{SITE}/livrets/{slug}.html">
{f'<meta property="og:image" content="{SITE}{couv_rel}">' if a_couv else ''}
<link rel="canonical" href="{SITE}/livrets/{slug}.html">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap"></noscript>
<link rel="stylesheet" href="/assets/veritas-tokens.css?v=1.20.14">
<link rel="stylesheet" href="/assets/veritas-pages.css?v=1.20.14">
<script type="application/ld+json">{jsonld}</script>
</head>
<body>
<header class="top">
  <span class="badge">Centre VÉRITAS · {html.escape(f['etiquette'])}</span>
  <h1>{html.escape(titre)}</h1>
  <p>{html.escape(f['phrase'])}</p>
</header>
<div class="wrap">

  <div class="intro">
    <strong>{ico('i-key')}Comment ça marche ?</strong>
    Un code d'accès par cahier, valable <strong>toute l'année scolaire</strong>,
    utilisable sur <strong>3 appareils</strong>. Le code est délivré après le
    paiement — Orange Money, MTN MoMo ou carte bancaire.
  </div>

  <p class="note"><a href="/livrets/">Tous les cahiers</a> ›
     {html.escape(simple)}</p>

  <div class="duo">
    <div class="bloc">
      {couverture}
    </div>
    <div class="bloc">
      <h3>{ico('i-book-open')}{html.escape(titre)}</h3>
      <p><span class="pill or">{prix} FCFA</span> pour l'année scolaire{
        f', classe de {html.escape(niv_court if manuel else niveau)}' if niveau else ''}.</p>
      {resume}
      <a class="dl" href="{porte}">
        <span>{ico('i-key')}{'Ouvrir mon livret' if manuel else 'Ouvrir mon cahier'}</span><span class="pill">j'ai un code</span></a>
      <a class="dl" id="vrt-acheter" href="{porte}" data-o="{slug}">
        <span>{ico('i-credit-card')}Obtenir mon code d'accès</span><span class="pill or">{prix} F</span></a>
    </div>
  </div>

  {encadre_famille}

  {note_bas}

</div>
<!-- ⚠️ LE BOUTON D'ACHAT DOIT OUVRIR LE TUNNEL, PAS RENVOYER A LA BOUTIQUE.
     La premiere version de ces pages pointait « Obtenir mon code d'acces » sur
     `/#boutique`. Or c'est de la boutique qu'on ARRIVE : la carte du cahier y
     mene ici (api/public_data.php pose `url` depuis vrt_livret_etat). Le
     visiteur qui voulait payer repartait donc d'ou il venait, en boucle, et les
     dix cahiers pourvus d'une page neuve perdaient le tunnel qu'ils avaient
     avant elle — `cahier.html?o=<slug>`, qui marche.
     Deux niveaux, dans cet ordre :
       · sans JavaScript, le lien reste `cahier.html?o=<slug>` — le lecteur y
         propose « Je n'ai pas de code », donc on n'envoie jamais dans le vide ;
       · avec JavaScript, gate.js ouvre la modale de paiement SUR PLACE.
     C'est le meme gate.js que les coquilles completes et que liseur.js : un
     seul tunnel, un seul endroit ou se tromper. -->
<script src="/livrets/gate.js?v=1.20.14"></script>
<script>
(function () {{
  var a = document.getElementById('vrt-acheter');
  if (!a || !window.VRTLivret) return;   // repli : le lien mene au lecteur
  a.addEventListener('click', function (e) {{
    e.preventDefault();
    window.VRTLivret.config({{ classe: a.dataset.o, kind: 'livret',
                              titre: {titre_js} }}).acheter();
  }});

  /* « COMMANDER » DEPUIS LA BOUTIQUE. La carte de la devanture mène ici avec
     `?achat=1` : le visiteur a déjà dit qu'il voulait acheter, on lui ouvre le
     tunnel sans lui faire chercher le bouton. Sans cela il arrivait sur une
     page de présentation et devait deviner par où passer — c'est ce qui a
     fait écrire « je n'arrive pas à me l'acheter » le 14/09/2026. */
  if (/[?&]achat=1(&|$)/.test(location.search)) a.click();
}})();
</script>
</body>
</html>
"""


SITEMAP = SORTIE / "sitemap-livrets.xml"

# Les pages fixes de la boutique : la devanture, et le mode d'emploi qui
# répond aux questions d'avant-achat (« combien d'appareils ? », « l'année
# scolaire, c'est jusqu'à quand ? »). Les pages `guide-*.html` n'y sont pas :
# elles s'adressent aux enseignants abonnés, pas aux moteurs.
PAGES_FIXES = [("", "weekly", "0.9"), ("mode-emploi.html", "monthly", "0.4")]


def sitemap(ouvrages: dict) -> str:
    """Le plan de la boutique des cahiers.

    ⚠️ CE PLAN MANQUAIT, ET C'EST LE PRODUIT QU'ON VEND QUI EN PÂTISSAIT.
    Au 04/09/2026, les huit sitemaps du site ne portaient pas une seule URL
    de `/livrets/` : ni la devanture, ni les quinze pages de vente à 1 500 F.
    Les pages étaient pourtant indexables — canonique propre, `index,follow`.
    Elles n'étaient simplement annoncées nulle part.

    Le lien HTML aurait pu suffire, mais `livrets/index.html` ne portait en
    dur que quatre cartes sur quinze (les onze autres arrivent par le
    catalogue, en JavaScript) : un moteur qui n'exécute pas le script ne
    voyait ni lien, ni plan. Deux chemins coupés, le même produit invisible.
    On rétablit les deux — ici le plan, dans index.html les liens.
    """
    # ── EXISTER NE SUFFIT PAS : IL FAUT AUSSI VOULOIR ÊTRE INDEXÉ ────────────
    # La règle « une page annoncée doit EXISTER » (plus bas) a été posée pour
    # qu'aucune URL du plan ne réponde 404. Elle laissait passer l'autre moitié
    # de la question : cette page ACCEPTE-T-ELLE d'être indexée ?
    #
    # Quatre ne l'acceptaient pas. `livrets/6e.html`, `5e.html`, `4e.html` et
    # `3e.html` ne sont plus des pages de vente : depuis le 01/09/2026 ce sont
    # des redirections vers `cahier.html?o=<slug>`, et elles portent — à juste
    # titre — `noindex, nofollow`. Le plan les annonçait quand même, parce
    # qu'il se contentait de parcourir le catalogue.
    #
    # Un plan qui dit « indexe ceci » à une page qui répond « ne m'indexe pas »
    # n'est pas une contradiction abstraite : Search Console la relève en
    # « Soumise avec balise noindex », et ce sont les QUATRE CAHIERS DE COLLÈGE
    # — l'entrée de gamme, le plus gros du volume — qui la déclenchent. Mesuré
    # sur les 218 URLs des neuf sitemaps le 08/09/2026 : zéro lien mort, zéro
    # page vide, et exactement ces quatre contradictions.
    #
    # On lit donc la page qu'on s'apprête à annoncer, au lieu de la supposer
    # indexable. Le contrôle couvre AUSSI les pages fixes : un garde-fou qui ne
    # garde que la moitié d'une liste finit par laisser passer l'autre moitié.
    def indexable(chemin: str) -> bool:
        f = SORTIE / chemin
        if not f.is_file():
            return False
        texte = f.read_text(encoding="utf-8", errors="replace")
        return re.search(r"<meta[^>]+name=[\"']robots[\"'][^>]+noindex",
                         texte, re.I) is None

    lignes = ['<?xml version="1.0" encoding="UTF-8"?>',
              '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for chemin, freq, prio in PAGES_FIXES:
        # « livrets/ » est un dossier : c'est son index.html qui répond.
        if not indexable(chemin if chemin.endswith(".html") else "index.html"):
            continue
        lignes.append(f"<url><loc>{SITE}/livrets/{chemin}</loc>"
                      f"<changefreq>{freq}</changefreq><priority>{prio}</priority></url>")
    # Une page annoncée au plan doit EXISTER : un plan qui promet une URL en
    # 404 vaut moins que pas de plan du tout. On constate le fichier plutôt
    # que de recopier le catalogue.
    for slug in sorted(ouvrages):
        if not indexable(f"{slug}.html"):
            continue
        lignes.append(f"<url><loc>{SITE}/livrets/{slug}.html</loc>"
                      f"<changefreq>monthly</changefreq><priority>0.8</priority></url>")
    # Corrigés gratuits des livrets (tools/corriges_livrets.py)
    for f in sorted((SORTIE / "corriges").glob("*.html")):
        u = "" if f.name == "index.html" else f.name
        lignes.append(f"<url><loc>{SITE}/livrets/corriges/{u}</loc>"
                      f"<changefreq>monthly</changefreq><priority>0.7</priority></url>")
    lignes.append("</urlset>")
    return "\n".join(lignes) + "\n"


def main() -> int:
    ap = argparse.ArgumentParser(description="Pages d'atterrissage des cahiers.")
    ap.add_argument("--controle", action="store_true",
                    help="ne rien écrire ; échouer s'il manque une page")
    ap.add_argument("--tout", action="store_true",
                    help="réécrire même les pages déjà présentes (ne touche PAS "
                         "les coquilles interactives de publier.py)")
    a = ap.parse_args()

    if not CATALOGUE.is_file():
        print("✗ catalogue introuvable :", CATALOGUE)
        return 1
    ouvrages = json.loads(CATALOGUE.read_text(encoding="utf-8")).get("ouvrages") or {}

    # Les pages produites par `publier.py` sont des coquilles VERROUILLÉES : on
    # ne les écrase jamais. On les reconnaît à leur poids — une page de
    # présentation fait quelques kilo-octets, une coquille en fait des dizaines.
    ecrites, gardees, manquantes = [], [], []
    for slug, o in sorted(ouvrages.items()):
        cible = SORTIE / f"{slug}.html"
        if cible.is_file():
            # ⚠️ LE POIDS NE SUFFIT PAS À RECONNAÎTRE UNE COQUILLE.
            # `--tout` ne réécrit que les pages « légères », en supposant qu'une
            # coquille de publier.py pèse des dizaines de kilo-octets. C'est
            # vrai des quatre coquilles interactives (~95 Ko) — et faux du
            # lecteur en mode feuilletage : `livrets/bord-6e.html` fait
            # 637 octets, deux balises et un appel à `VRTLiseur.ouvrir`. Il
            # passait donc sous le seuil, et `--tout` l'aurait remplacé par une
            # page de présentation : le seul cahier vendu en mode lecture
            # aurait perdu son lecteur, sans qu'aucun contrôle ne le dise.
            # On regarde ce que le fichier EST, plus seulement ce qu'il pèse.
            # ⚠️ ET UNE REDIRECTION NON PLUS N'EST PAS UNE PAGE À RÉÉCRIRE.
            # Le 06/09/2026, `--tout` a écrasé `6e.html`, `5e.html`, `4e.html`
            # et `3e.html`. Ces quatre-là ne portent NI `VRTLiseur` NI
            # `VRTCahier` et pèsent moins de 30 Ko : ce sont des redirections
            # vers `cahier.html?o=<slug>`, posées le 01/09 précisément parce que
            # le moteur générique est le seul à savoir lire le format normalisé.
            # Les trois signes existants les ont donc laissées passer, et quatre
            # cahiers de collège sont devenus des pages de présentation — sans
            # lecteur. `tests/banc_remise_code.cjs` a refusé le déploiement,
            # c'est lui qui l'a vu ; ce garde-fou-ci, non.
            #
            # La question juste n'est pas « combien pèse ce fichier » mais
            # « ce fichier MÈNE-T-IL DÉJÀ quelque part ? ». On la pose.
            deja = cible.read_text(encoding="utf-8", errors="replace")
            coquille = ("VRTLiseur" in deja or "VRTCahier" in deja
                        or "cahier.html?o=" in deja
                        or "http-equiv=\"refresh\"" in deja.lower()
                        or cible.stat().st_size > 30_000)
            if not a.tout or coquille:
                gardees.append(slug)
                continue
        if a.controle:
            if not cible.is_file():
                manquantes.append(slug)
            continue
        cible.write_text(page(slug, o), encoding="utf-8")
        ecrites.append(slug)

    attendu = sitemap(ouvrages)

    if a.controle:
        if manquantes:
            for s in manquantes:
                print(f"::error title=Cahier sans page::{s} → livrets/{s}.html absente")
            print(f"\n✗ {len(manquantes)} cahier(s) sans page d'atterrissage.")
            return 1
        # Le plan doit suivre le catalogue. Un cahier publié dont l'URL
        # n'entre jamais au plan reste introuvable par un moteur : la panne
        # est muette, et elle dure aussi longtemps que personne ne la cherche.
        actuel = SITEMAP.read_text(encoding="utf-8") if SITEMAP.is_file() else ""
        if actuel != attendu:
            print("::error title=Plan des cahiers périmé::livrets/sitemap-livrets.xml "
                  "ne correspond plus au catalogue. Régénérez-le : "
                  "python tools/pages_ouvrages.py")
            return 1
        print(f"✓ Les {len(ouvrages)} cahiers du catalogue ont leur page, "
              f"et le plan les annonce.")
        return 0

    for s in ecrites:
        print(f"  + livrets/{s}.html")
    if not SITEMAP.is_file() or SITEMAP.read_text(encoding="utf-8") != attendu:
        SITEMAP.write_text(attendu, encoding="utf-8")
        print(f"  + livrets/sitemap-livrets.xml "
              f"({attendu.count('<url>')} URL annoncées)")
    print(f"\n{len(ecrites)} page(s) écrite(s), {len(gardees)} conservée(s) "
          f"(coquilles existantes, jamais écrasées).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
