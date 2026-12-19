#!/usr/bin/env python3
"""Données structurées « GEO » de la vitrine (vitrine.html).

POURQUOI (05/11/2026)
Un moteur de réponse IA (ChatGPT, Claude, Perplexity, Gemini, les Aperçus IA
de Google) ne lit presque jamais le JavaScript : il lit le HTML et, surtout,
le JSON-LD, qui lui dit sans ambiguïté QUI parle, OÙ, COMMENT payer et
répond déjà aux questions qu'il va se faire poser. La vitrine n'avait qu'un
bloc EducationalOrganization minimal (ville seule, aucun moyen de paiement,
aucun canal WhatsApp) et sa FAQ de sept questions n'était balisée nulle part.

CE QUE FAIT LE SCRIPT (idempotent)
Il pose ou remplace, juste avant </head>, un bloc balisé
<!-- geo-ld --> … <!-- /geo-ld --> qui contient :
  · WebSite (nom, langue, éditeur) ;
  · LocalBusiness/EducationalOrganization du centre : adresse complète,
    WhatsApp, moyens de paiement (MTN MoMo, Orange Money), zone desservie ;
  · FAQPage, tirée MOT POUR MOT des questions fréquentes affichées sur la
    page (aucune réponse rédigée ici : si la FAQ change, le bloc suit au
    prochain passage, et --controle le signale en CI).

Il ne touche pas au bloc JSON-LD d'origine, qui vient de la maquette
(« Refonte site Véritas/Refonte VERITAS.dc.html ») via build_vitrine.js.
À relancer après chaque build_vitrine.js.

PAGES LOCALES (18/12/2026, Jacques : « quand je demande à Gemini, ChatGPT les
meilleurs centres de répétition à Douala, Veritas n'apparaît pas »)
Le même bloc est posé sur les pages qui répondent à ces requêtes (PAGES
ci-dessous) : soutien scolaire, répétiteur à domicile, préparation aux
examens, qui sommes-nous. Chacune reçoit le MÊME nœud « centre » (même @id,
mêmes adresse, horaires et téléphone : un moteur qui croise les pages doit
lire une seule entreprise), sa page (WebPage ou AboutPage), son fil d'Ariane
et, si elle affiche une section « Questions fréquentes », sa FAQPage tirée
mot pour mot du HTML visible.

RIEN D'INVENTÉ. Chaque champ de CENTRE reprend une phrase déjà affichée sur
le site : horaires et tarifs « dès » (vitrine, repetitions-domicile-douala),
identifiants et date de début d'activité (legal/mentions-legales.html).
Absents À DESSEIN : coordonnées GPS (inconnues), note moyenne et avis
(aucun avis réel publié : voir tests/banc_avis_reels.cjs), taux de réussite
(sans année ni effectif : voir tests/banc_resultats_examens.cjs).

    python3 tools/geo_vitrine.py            # écrit
    python3 tools/geo_vitrine.py --controle # code 1 si la page changerait
"""
import html
import io
import json
import os
import re
import sys

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGE = os.path.join(RACINE, 'vitrine.html')
BASE = 'https://veritas-school.com/'

DEBUT, FIN = '<!-- geo-ld -->', '<!-- /geo-ld -->'

CENTRE = {
    '@type': ['EducationalOrganization', 'LocalBusiness'],
    '@id': BASE + '#centre',
    'name': 'Centre VÉRITAS',
    'legalName': 'VERITAS EDUCATION SARL',
    'url': BASE,
    'logo': BASE + 'assets/veritas-logo.png',
    'image': BASE + 'og-image.jpg',
    'description': ("Centre d'excellence scolaire à Douala : répétitions au centre et à domicile, "
                    "cours en ligne, exercices corrigés, annales BEPC, Probatoire, BAC et GCE, "
                    "conformes au programme MINESEC, de la 6ᵉ à la Terminale."),
    'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Ndogpassi 14e, lieu-dit Carrefour Mbouda',
        'addressLocality': 'Douala',
        'addressRegion': 'Littoral',
        'addressCountry': 'CM',
    },
    'areaServed': [{'@type': 'City', 'name': 'Douala'}, {'@type': 'Country', 'name': 'Cameroun'}],
    'telephone': '+237697637739',
    'email': 'contact@veritas-school.com',
    'contactPoint': [{
        '@type': 'ContactPoint',
        'contactType': 'customer service',
        'telephone': '+237697637739',
        'url': 'https://wa.me/237697637739',
        'availableLanguage': ['fr', 'en'],
    }],
    'currenciesAccepted': 'XAF',
    'paymentAccepted': 'MTN Mobile Money, Orange Money',
    'knowsAbout': ['Programme MINESEC', 'BEPC', 'Probatoire', 'Baccalauréat', 'GCE O Level',
                   'GCE A Level', 'Soutien scolaire', 'Répétitions à domicile',
                   'Cours de répétition', 'Préparation aux examens officiels',
                   'Dissertation littéraire', 'Commentaire composé'],
}

# 18/12/2026 — ajouts, tous repris d'une phrase publiée (voir l'en-tête).
CENTRE.update({
    'alternateName': ['VÉRITAS', 'VÉRITAS School', 'Centre VÉRITAS Douala'],
    'founder': {'@type': 'Person', 'name': 'Mythe Errant'},   # confirmé par Jacques le 18/12/2026
    'foundingDate': '2026-07-24',          # « Début d'activité 24 juillet 2026 » (mentions légales)
    'foundingLocation': {'@type': 'Place', 'name': 'Douala, Cameroun'},
    'taxID': 'M072618875274L',             # NIU
    'identifier': [
        {'@type': 'PropertyValue', 'propertyID': 'RCCM', 'value': 'CM-DLA-03-2026-B12-00729'},
        {'@type': 'PropertyValue', 'propertyID': 'NIU', 'value': 'M072618875274L'},
    ],
    # « Le centre reçoit du lundi au samedi, de 8 h à 19 h, sans rendez-vous. »
    'openingHoursSpecification': [{
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        'opens': '08:00', 'closes': '19:00',
    }],
    'priceRange': 'Dès 10 000 FCFA / mois',
    'audience': {'@type': 'EducationalAudience', 'educationalRole': 'student',
                 'audienceType': 'Élèves du secondaire, de la 6ᵉ à la Terminale'},
    'sameAs': ['https://www.facebook.com/people/Veritas-school/61595419216054/',
               'https://whatsapp.com/channel/0029VbEH1hg1nozF1qBGnx2O'],
    'hasOfferCatalog': {
        '@type': 'OfferCatalog',
        'name': 'Répétitions et soutien scolaire à Douala',
        'itemListElement': [
            {'@type': 'Offer', 'name': 'Répétitions au centre',
             'description': 'Petits groupes de six élèves au maximum, au centre à Douala, '
                            'après les cours et le samedi matin.',
             'url': BASE + 'decouvrir/repetitions-domicile-douala.html',
             'priceSpecification': {'@type': 'UnitPriceSpecification', 'minPrice': 10000,
                                    'priceCurrency': 'XAF', 'unitText': 'mois'}},
            {'@type': 'Offer', 'name': 'Répétitions à domicile',
             'description': 'Un enseignant du réseau se déplace à domicile à Douala, '
                            'deux à quatre séances par semaine.',
             'url': BASE + 'decouvrir/repetitions-domicile-douala.html',
             'priceSpecification': {'@type': 'UnitPriceSpecification', 'minPrice': 30000,
                                    'priceCurrency': 'XAF', 'unitText': 'mois'}},
            {'@type': 'Offer', 'name': 'Stage de rattrapage',
             'description': 'Remise à niveau ciblée sur une matière, pendant les vacances '
                            'ou avant un examen.',
             'url': BASE + 'decouvrir/devis.html?f=rattrapage',
             'priceSpecification': {'@type': 'PriceSpecification', 'minPrice': 20000,
                                    'priceCurrency': 'XAF'}},
            {'@type': 'Offer', 'name': 'Préparation aux examens (BEPC, Probatoire, BAC, GCE)',
             'description': 'Programme intensif : méthode, annales, concours blancs. Sur devis.',
             'url': BASE + 'decouvrir/preparation-examens-douala.html'},
        ],
    },
})

# Pages locales : (chemin, type de page, intitulé court du fil d'Ariane).
PAGES = [
    ('decouvrir/soutien-scolaire-douala.html', 'WebPage', 'Soutien scolaire à Douala'),
    ('decouvrir/repetitions-domicile-douala.html', 'WebPage', 'Répétiteur à domicile'),
    ('decouvrir/preparation-examens-douala.html', 'WebPage', 'Préparation aux examens'),
    ('decouvrir/a-propos.html', 'AboutPage', 'Qui sommes-nous'),
]


def lire(chemin=PAGE):
    with io.open(chemin, encoding='utf-8') as f:
        return f.read()


def texte(fragment):
    t = re.sub(r'<[^>]+>', '', fragment)
    return re.sub(r'\s+', ' ', html.unescape(t)).strip()


def faq(page, nom='vitrine.html', requise=True):
    i = page.find('Questions fréquentes</h2>')
    if i < 0:
        if requise:
            sys.exit('geo_vitrine : section « Questions fréquentes » introuvable dans %s' % nom)
        return None
    seg = page[i:page.find('</section>', i)]
    paires = re.findall(r'<h3[^>]*>(.*?)</h3>\s*<p[^>]*>(.*?)</p>', seg, re.S)
    if len(paires) < 3:
        sys.exit('geo_vitrine : moins de 3 questions lues dans la FAQ de %s (%d) — gabarit changé ?'
                 % (nom, len(paires)))
    return [{'@type': 'Question', 'name': texte(q),
             'acceptedAnswer': {'@type': 'Answer', 'text': texte(r)}} for q, r in paires]


SITE = {'@type': 'WebSite', '@id': BASE + '#site', 'url': BASE, 'name': 'VÉRITAS',
        'inLanguage': 'fr-CM', 'publisher': {'@id': BASE + '#centre'}}


def emballer(graphe):
    js = json.dumps({'@context': 'https://schema.org', '@graph': graphe},
                    ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    return '%s\n<script type="application/ld+json">%s</script>\n%s' % (DEBUT, js, FIN)


def bloc(page):
    return emballer([SITE, CENTRE,
                     {'@type': 'FAQPage', '@id': BASE + '#faq', 'inLanguage': 'fr-CM',
                      'mainEntity': faq(page)}])


def meta(page, motif):
    m = re.search(motif, page[:page.find('</head>')], re.I | re.S)
    return texte(m.group(1)) if m else ''


def bloc_local(page, chemin, genre, court):
    url = BASE + chemin
    titre = meta(page, r'<title>(.*?)</title>')
    desc = meta(page, r'<meta\s+name="description"\s+content="([^"]*)"')
    graphe = [SITE, CENTRE,
              {'@type': genre, '@id': url + '#page', 'url': url, 'name': titre,
               'description': desc, 'inLanguage': 'fr-CM',
               'isPartOf': {'@id': BASE + '#site'}, 'about': {'@id': BASE + '#centre'},
               'breadcrumb': {'@id': url + '#fil'}},
              {'@type': 'BreadcrumbList', '@id': url + '#fil', 'itemListElement': [
                  {'@type': 'ListItem', 'position': 1, 'name': 'Accueil', 'item': BASE},
                  {'@type': 'ListItem', 'position': 2, 'name': 'Découvrir VÉRITAS',
                   'item': BASE + 'decouvrir/'},
                  {'@type': 'ListItem', 'position': 3, 'name': court, 'item': url}]}]
    q = faq(page, chemin, requise=False)
    if q:
        graphe.append({'@type': 'FAQPage', '@id': url + '#faq', 'inLanguage': 'fr-CM',
                       'mainEntity': q})
    return emballer(graphe)


def appliquer(page, neuf=None):
    neuf = bloc(page) if neuf is None else neuf
    if DEBUT in page:
        return re.sub(re.escape(DEBUT) + r'.*?' + re.escape(FIN), lambda m: neuf, page, count=1, flags=re.S)
    # 18/12/2026 : le bloc d'habillage (tools/habiller_pages.py) veut être le
    # dernier de <head>. Posé après lui, geo-ld était déplacé à la passe
    # suivante et habiller_pages --controle rougissait le déploiement.
    tete = '<!--vrt-habillage:tete-->'
    i = page.find(tete, 0, page.find('</head>'))
    if i >= 0:
        return page[:i] + neuf + '\n' + page[i:]
    return page.replace('</head>', neuf + '\n</head>', 1)


def main():
    controle = '--controle' in sys.argv
    cibles = [('vitrine.html', PAGE, None)] + [
        (c, os.path.join(RACINE, c), (g, k)) for c, g, k in PAGES]
    perimees = []
    for nom, chemin, local in cibles:
        if not os.path.isfile(chemin):
            sys.exit('geo_vitrine : %s introuvable' % nom)
        page = lire(chemin)
        if local:
            apres = appliquer(page, bloc_local(page, nom, *local))
        else:
            apres = appliquer(page)
        if controle:
            if apres != page:
                perimees.append(nom)
            continue
        if apres != page:
            with io.open(chemin, 'w', encoding='utf-8', newline='') as f:
                f.write(apres)
        print('%s : bloc geo-ld %s' % (nom, 'inchangé' if apres == page else 'écrit'))
    if controle:
        if perimees:
            for nom in perimees:
                print('%s : bloc geo-ld absent ou périmé — lancer python3 tools/geo_vitrine.py' % nom)
            sys.exit(1)
        print('geo-ld à jour : vitrine.html + %d pages locales' % len(PAGES))


if __name__ == '__main__':
    main()
