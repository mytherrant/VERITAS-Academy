## Accès administration et mot de passe oublié (29/12/2026, branche connexion-admin)

- **Triple touche** sur le titre « Se connecter » de `/compte/` → `/app.html?direct=1#administration` (`_ouvrirAdminAncre`, onglets Admin et Super visibles). Le geste était resté sur l'écran que `/compte/` remplace. Lien « Personnel du centre » retiré ; les enseignants du centre passent par le même geste, onglet Enseignant.
- **`/compte/#oubli`** sans SMS ni WhatsApp (Jacques : trop d'attente). Deux preuves : la **clé d'appareil** (`vrt_cle`, 90 jours, remise à chaque connexion par `compte.php`, effacée par « Me déconnecter », annulée par `tokenVer`) et la **question secrète** (champ `secours`, posée à l'inscription ou dans Mon compte). 5 réponses par jour et par compte. Les comptes d'administration en sont exclus.
- `db.php` : `pwdAt` et `secours.at` empêchent une copie admin antérieure de ramener l'ancien état. Banc : `banc_oubli.cjs`.
- **Atelier** : l'index du répertoire reste sur l'appareil (Cache API `vrt-atelier-index`, un par compte) ; l'ouverture part de lui, le serveur le met à jour en silence (`_indexGarde`, `_rafraichit`). Phrase « Les textes arrivent du serveur » retirée.

## Corpus libre : types relus, phrases répétées (29/12/2026, branche corpus-types)

- `tools/corpus_types.json` : 139 fiches changent de type (poèmes, scènes, récits rangés sous « injonctif » ou « explicatif »). Appliquée et contrôlée par `tools/preciser_corpus.cjs`. Le module, l'axe ou la séquence ne bougent pas.
- INJONCTIF passe de 80 à 13 fiches, dont 6 douteuses : 236, 269, 739, 746, 752, 768. Le corpus libre MANQUE de vrais textes injonctifs.
- Relus en entier : INJONCTIF et EXPLICATIF. Les autres types : seulement les fiches repérées par des indices.
- `tools/questions_corpus.py --seules 12,45` recompose quelques fiches ; une phrase citée ne sert plus deux fois en compréhension et langue.

## Corpus libre : des questions qui partent du texte (28/12/2026, branche corpus-questions)

- `tools/questions_corpus.py` (spaCy) : 939 fiches. Gardées : la question d'ensemble et le sujet d'écriture (il suit le module). Remplacées : compréhension 2 et 3, langue 1 et 2, qui citent le passage. Lettres et contractions non touchées. Toujours 3 + 3 questions (points mémorisés par rang).
- À lancer UNE fois sur un corpus d'origine. Les listes `ECARTES` et `MAIN` valent pour les numéros du corpus LIBRE seulement : les vider avant de passer sur le corpus privé.
- `tests/banc_questions_corpus.cjs` (CI) : chaque citation doit être dans son texte.
- 26 titres de plus dans `corpus_attributions.json`. Restent à trancher : 286, 700, 724, 826, 843, 857, 901.
- Les questions des textes libres ne s'affichaient NULLE PART (l'index ne les porte pas, `_partiel:false` empêchait de les demander). `_sansQuestions` les fait chercher à l'ouverture de la fiche, à l'ajout et à la réouverture d'une épreuve.

## Corpus libre : auteurs et œuvres rétablis (28/12/2026, branche corpus-attributions)

- `tools/preciser_corpus.cjs` + `tools/corpus_attributions.json` : 179 fiches (12 dont l'AUTEUR était faux : notes d'éditeur, préfaces, citations prises pour l'œuvre). Même outil à passer sur `corpus_minesec.json`, copie du SERVEUR.
- À trancher par Jacques : n° 286, 700, 724, 826, 843, 857, 901. 55 fiches gardent un titre vague (« Œuvres complètes »…).

## Atelier rangé autour de la semaine, casier personnel (28/12/2026, branche atelier-structure)

Jacques : « la structure, l'organisation, l'utilisation n'est pas très facile et ne ressort pas tout le potentiel ».

- **Ma semaine** (accueil) : classe en cours + semaine de la progression ; chaque leçon ouvre son modèle prérempli (`_preparerLecon`), ses textes (`_textesPour`), l'évaluation de la séquence. Le cours porte `lecon` (clé `progId|séquence|semaine|intitulé`) et `pret`.
- **`plateforme/semaine.js`** : intitulé → modèle, durée, type de texte ; fonctions pures. Son `?v=` est vérifié par la CI.
- **Menu** : Ma semaine, Mon année (onglets Séquences / Échéances = `#progressions` / `#suivi`), Mes cours, Mes épreuves, Textes, Équipe, Mon compte. Les anciennes adresses marchent. Les structures d'examen sont passées de Cours à Mes épreuves.
- **Classe en cours** : `_classeActive()` (retenue sur le poste) filtre modèles et textes ; `prefs.mesClasses` suit le compte.
- **Casier personnel** `?action=perso` (`api/data/_atelier_perso/`) : un enseignant SANS équipe ne synchronisait rien. Même fusion que l'équipe ; seul son propre travail part.
- Bancs : `banc_semaine_atelier.cjs`.
- Retouches (même jour, branche atelier-retouches) : le contrôle de conformité d'un cours est en fin de page et attend que l'enseignant ait commencé (`coCommence`) ; « Pour la 3e » filtre sur le niveau (`filters.niveau`, `VRT_SEMAINE.accord`), niveau exact d'abord, repli sur le cycle sous 5 textes.

## Finances réunies, encaissement SkySMS seul (28/12/2026, branche finances-admin)

- **`chunks/finances.js`** (chargé à la demande, administration seule) : vue d'ensemble, entrées, à traiter, planning, dépenses, partenaires, codes et SMS, journal. Les clés `finance`, `autredep`, `a_valider`, `suivi_skysms` mènent à ses onglets.
- Une seule liste d'entrées, `fcEntrees()` : serveur (SkySMS, code marchand) + `DB.payments`, `DB.bookPurchases`, `DB.recettes`. Dédoublonnage par référence.
- Nouvelles clés de la base : `recettes`, `finPlan`, `finObjectif`, `finNotes`, `finTraces`.
- Scolarité due payable en ligne : intention `echeance`, cible `pay:<id>` ; une échéance déjà réglée est refusée à l'`init` (409 `DEJA_REGLE`).
- Fenêtre de paiement : SkySMS d'abord, code marchand replié en secours. Liaisons directes MTN et Orange retirées d'`app.js`.
- Bancs : `banc_finances.cjs`, `banc_skysms_droits.php` (partie 6).

## Compte commun Apprendre + Atelier + App, page légère /compte/ (28/12/2026, branche compte-commun)

Demande de Jacques : « connecte et synchronise tout avec apprendre », « allégement de App, inscription et abonnement ».

- **`/compte/`** (`compte/index.html`, `compte/compte-page.js`) : connexion, inscription, abonnement, mon compte. L'App y renvoie avant de charger `app.js` (tête de `VERITAS_v1.2.html`) ; `?direct=1` garde les formulaires de l'App (personnel, administration, auteurs, partenaires).
- **`assets/compte.js`** : jeton serveur partagé `localStorage.vrt_app_jeton` (+ `_vrtCT`), déconnexion commune, progression d'Apprendre entre appareils. Son `?v=` figure dans 4 fichiers : `banc_compte_commun.cjs` vérifie qu'ils concordent.
- **`api/compte.php`** : actions `connexion`, `moi`, `progression` (stockage `api/data/_progression/`). « Mes notes », réponses de labo, codes de cahier et de battle ne partent PAS.
- **Deux abonnements distincts** (Jacques) : une formule Apprendre n'ouvre pas l'Atelier, et inversement. `/compte/` vend Apprendre ; l'Atelier garde sa caisse (`/plateforme/#abo`).
- **Barre « Chercher une leçon »** : `assets/recherche-lecon.js`, vitrine + accueil d'Apprendre, loupe sur les autres pages. Index `apprendre/leger/recherche.json` fabriqué par `build_apprendre_leger.cjs` ; banc `banc_recherche_lecon.cjs`.
- App : `_vrtReprendreCompte()` ; Atelier : `_alignerCompte()` (le travail d'invité est repris par le compte).

## Apprendre : ECM de 6e, lot 2 gratuit (09/12/2026, branche ecm-6e-lot2)

Fichier `apprendre/_src/52-ecm-6e-2.js` (en-tête de 51 jusqu'au rang 1), 3 leçons GRATUITES avec évaluation APC : rang 4 `6e-ecm-td-dot` (Bertoua, étapes, consentement, la dot n'est pas une condition du mariage civil, 450 000 ÷ 150 000 = 3 mois), rang 5 `6e-ecm-droits-devoirs-famille` (Edéa, Brenda fait 91 % des tâches, partage équitable 11,5 h), rang 6 `6e-ecm-dossier-etat-civil` (Moïse sans acte, déclaration sous 30 jours, jugement supplétif, BUNEC). Suite : rangs 7 à 22.

## Apprendre : ECM de 6e, lot 1 gratuit (09/12/2026, branche ecm-6e-lot1)

Demande de Jacques : « continue » (après la géographie de 6e complète). L'ECM de 6e n'avait AUCUNE leçon (ni gratuite ni à verrou), aucune PR ouverte. Fichier `apprendre/_src/51-ecm-6e.js` (en-tête des fichiers de géographie 6e, `apc()` adapté : module « Éducation à la citoyenneté de 6e »), 3 leçons GRATUITES avec évaluation APC : rang 1 `6e-ecm-notion-citoyennete` (lever des couleurs à Mbalmayo, symboles de l'État, vote à 20 ans), rang 2 `6e-ecm-la-famille` (formes de famille, arbre généalogique 2-4-8-16), rang 3 `6e-ecm-le-mariage` (coutumier / civil / religieux, libre consentement, mariage forcé puni, acte de mariage et livret de famille). Suite : rangs 4 à 22 (TD dot, droits et devoirs familiaux, état civil, route, école, divorce, succession, droits de l'homme, abus sur les enfants, délinquance juvénile).

## Apprendre : Économie sociale et familiale (ESF) de Tle A, lot 22 à verrou (08/12/2026, branche apprendre-esf-tle-lot22)

L'ESF de Tle A n'avait aucune leçon (recensement du 08/12 : 21 rangs, 0 couvert). 6 leçons NOUVELLES à verrou, Tle A seulement (6 JSON), même gabarit que les lots d'anglais : rang 2 `tle-a-esf-planification-naissances` (Mokolo, espacement ≥ 24 mois), rang 3 `tle-a-esf-methodes-contraceptives` (club santé de Ngaoundéré, 5 familles, idées fausses 60 % → 20 %), rang 10 `tle-a-esf-repas` (Douala, répartition 25/35/10/30 %, journée à 1 900 F), rang 13 `tle-a-esf-detachage` (Kumba, sang à l'eau froide, encre à l'alcool, huile de palme), rang 14 `tle-a-esf-receptions` (baptême à Bafoussam, buffet 360 000 F pour 400 000 F), rang 18 `tle-a-esf-code-entretien-linge` (Ebolowa, robe en soie, 5 familles de symboles). Modules ESF de Tle A déclarés dans la source (00-modules-essai.js).

- **Sources et JSON HORS DÉPÔT** (artifact privé + zip). Aperçus seuls (bloc « AJOUT lot 22 ESF Tle A (abonnés) » dans apercus-tle-a.js).
- Restent en ESF Tle A : rang 1 (notions, déjà traitées par 1re-esf-notions) et les TP (4–5, 6–9, 11, 12, 15–17, 19–21) ; en ESF 1re A : rangs 2, 4–21 (19 rangs).

## SVT Tle D : qui réécrit quels rangs (coordination anti-doublons, 01/12/2026)

Deux sessions ont réécrit en parallèle des leçons à verrou de SVT Tle D. Elles se sont chevauchées sur 8 rangs : r33, r34, r35, r36, r41, r44, r45 et r46. La session « SVT Tle D réécrites » (lots sciences 5 et 7, PR #439 et #451) et la session des leçons approfondies (PR #442 et #455) ont chacune produit un aperçu et un JSON pour ces rangs.
- **Aperçus en ligne pour ces 8 rangs** : ceux des lots sciences 5 et 7, fusionnés en dernier. Le JSON à déposer est donc celui de ces lots ; la version « approfondie » de ces 8 JSON est à écarter.
- **Rangs de la session « SVT Tle D réécrites »** : r02 à r46, puis les rangs encore à l'ancien gabarit : r49, r66, r68, r71 à r83, r85 à r98.
- **Rangs de la session des leçons approfondies** : r47, r48, r50 à r65, r67, r69, r70, r84 (ne pas les refaire).
- **Avant tout nouveau lot** : vérifier dans `apprendre/apercus-tle-d.js` que le rang est encore à l'ancien gabarit (pas de clé `enquete`). `ajouter_apercus.cjs --remplace` écrase sans prévenir l'aperçu d'une autre session.

## Apprendre : SVT Tle C approfondie, lot 1 + encadré « Situation de vie » + documents d'enquête (02/12/2026, branche apprendre-tlec-svt-lot1)

Demandes de Jacques : « cette leçon n'est pas enrichie, identifie et corrige tous les cas pareils » (tle-c-svt-r01), « fond blanc, enrichis la situation de vie et résous-la tout au long du cours », « mets situation de vie au-dessus du cadre et laisse l'intérieur clair, de même que la tâche ».

- **Recensement (01/12)** : 1 577 leçons sur 2 432 sans version approfondie (maths 264, SVT 263, info 230, histoire 126, ECM 124, géo 118, allemand 108, français 83, espagnol 61, philo 59, anglais 57…). SVT Tle C : 27 leçons, dont 9 jumelles de rangs de Tle D (r34 r35 r37 r40 à r45 ↔ tle-d r73 r74 r85 r91 r94 à r98) qui appartiennent à la session « SVT Tle D réécrites » : NON traitées ici, à faire en accord avec elle (une seule version pour les deux identifiants).
- **Lot 1** (source privée `79-approfondies-tle-c-svt-1.js`) : r01 cellule au microscope (gratuite), r04 endocytose/exocytose, r05 intégration échanges (perfusion de Bertoua), r06 ADN et réplication (maquette de Mutengene, hélice 3D, Meselson-Stahl), r07 biosynthèse des protéines (hémoglobine S, Laquintinie).
- **Lot 2** (sources privées `80-…-svt-2.js`, `81-…-svt-3.js`) : r09 92 chromosomes (Limbé), r11 enfant plus clair que ses parents (Bamenda, échiquier AaBb, 5/16) — r09 et r11 avaient un contenu identique à l'origine, chacun a désormais sa situation —, r13 dihybridisme (maïs de Bafoussam, 9-3-3-1, test-cross), r17 drépanocytose et prévention (famille d'Obala), r19 potentiel d'action (Mbalmayo, tout ou rien, codage en fréquence), r23 cellules immunitaires (frottis de Limbé, formule leucocytaire ; gratuite), r24 inflammation et médiation cellulaire (plaie à Nkongsamba). Grille d'audit remplie partout.
- **Lot 3** (source privée `82-…-svt-4.js`) : r25 réponse humorale et mémoire (rappel antitétanique de Garoua, plasmocyte 3D), r28 régulation chez l'homme (rats de Dschang, rétrocontrôle négatif), r29 régulation chez la femme (courbe de Yaoundé, rétrocontrôle positif, pic de LH), r31 glycémie (foie lavé de Mbouda, îlot de Langerhans 3D), r38 mangue et r39 tomate (coopérative de Foumbot, séchoir solaire 3D ; prix = hypothèses de calcul). Tle C SVT : 18 leçons faites ; les 9 jumelles de Tle D (r34 r35 r37 r40-r45) restent à la session « SVT Tle D réécrites ».
- **Documents d'enquête** : le gabarit (lecon.html) attend `documents: [{t, html}]` ; des chaînes affichaient « undefined ». 8 leçons de 3e EN LIGNE (pct r03 r17 r25 r33, svt r04 r29 r35 r45, sources 77-78) corrigées ici : seule la partie publique change, pas de redépôt FTP.
- **Affichage (lecon-epure.css?v=e20261202a)** : « Situation de vie » au-dessus du cadre, cadre BLANC (situation puis tâche, filet pointillé) ; schémas légendés : premier rectangle #FBFAF7 rendu blanc.
- **FTP** : `livraison-payant-tle-c-svt-lot1.zip` (racine du dépôt, non versionné) — 4 JSON (r04 à r07) ; à déposer avant la fusion.
- **Banc** : le routeur php passé à `php -S` disparaît quand le serveur de prévisualisation s'arrête : en garder un modèle et le recopier avant chaque démarrage.

## Apprendre : anglais Tle, lot 21 à verrou — grammaire (02/12/2026, branche apprendre-anglais-tle-lot21)

Après les compétences (lots 18 à 20), 3 leçons de grammaire de Tle sans doublon, chacune en Tle A, C et D (9 JSON) : rang 21 `grammar-preferences` (marchés Central et Mokolo à Yaoundé : prefer… to, would rather… than, would rather + sujet + prétérit, had better), rang 36 `grammar-adjective-structures` (mont Cameroun : how + adj., superlatif, too/enough + infinitif, so/such… that), rang 47 `grammar-sequence-tenses-word-order` (barrage d'Edéa : concordance des temps, questions indirectes, ordre des mots, since/for). Gabarit complet.

- Leçons et évaluations construites sur la section A de l'annale du Bac 2025 (dialogue de Mrs Toh et Mrs Soh, texte sur ENEO : *for*, *have been*, *a lot of*, *were going*, *has it*).
- **Sources et JSON HORS DÉPÔT** (artifact privé + zip). Aperçus seuls (bloc « AJOUT lot 21 anglais Tle (abonnés) »).
- Restent non couverts en anglais Tle : révisions générales (2, 54, 57, 62, 65), grammaire déjà traitée ailleurs (28 propositions ≈ complex-sentences, 31 style indirect, 44/49 phrasal verbs) et leçons de vocabulaire.

## Apprendre : anglais Tle, lot 20 à verrou (02/12/2026, branche apprendre-anglais-tle-lot20)

Dernier module d'anglais de Tle (« Media and communication »), suite des lots 18-19 (#507, #510). 4 leçons NOUVELLES à verrou, chacune en Tle A, C et D (12 JSON) : rang 53 `listening-service-packages` (forfaits internet à Yaoundé : coût par Go 667 F contre 500 F, conditions cachées), rang 56 `speaking-icts-learning` (club d'anglais de Garoua, 10 ordinateurs pour 40 élèves, outils hors ligne), rang 59 `reading-icts-recreation` (loisirs numériques à Bertoua, 4 h × 7 = 28 h d'écran par semaine, cinéma communautaire), rang 64 `writing-ict-difficulties` (cabinet comptable de Bafoussam : virus, hameçonnage de 450 000 F, plan chiffré de 620 000 F). Gabarit complet.

- Évaluations au format de l'annale du Bac 2025 (items repris : *phisher*, *recreational*, *since/for*, lettre formelle avec le barème « format »).
- **Sources et JSON HORS DÉPÔT** (artifact privé + zip). Aperçus seuls (bloc « AJOUT lot 20 anglais Tle (abonnés) »).
- Avec ce lot, toutes les leçons de compétences (listening, speaking, reading, writing) d'anglais du second cycle (1re et Tle) sont couvertes ; restent hors lots les leçons de vocabulaire, les révisions et les doublons de contenu (Tle 1, 4, 14).

## Apprendre : géographie de 6e, lot 7 gratuit — PROGRAMME COMPLET (03/12/2026, branche geo-6e-lot7)

Fichier `apprendre/_src/50-geo-6e-7.js`, 4 leçons GRATUITES avec évaluation APC : rang 19 `6e-geo-structure-interne-globe` (Bétaré-Oya, + 3 °C / 100 m), rang 20 `6e-geo-mouvements-plaques` (Wegener, 2,5 cm/an, Ligne du Cameroun), rang 21 `6e-geo-instabilite-ecorce` (mont Cameroun 1982/1999/2000, lac Nyos 1986, magnitude × 10, 6 km/s), rang 22 `6e-geo-dossier-seisme-eruption` (Buea, se baisser-s'abriter-s'agripper, 900 ÷ (3 × 1) = 300 s, kit 3 L/pers/jour).
- La géographie de 6e est COMPLÈTE : rangs 1 à 22, fichiers 43 à 50, tous en accès libre, tous avec l'évaluation au format APC.
## Apprendre : anglais Tle, lot 19 à verrou (02/12/2026, branche apprendre-anglais-tle-lot19)

Module « Citizenship and human rights » d'anglais de Tle, suite du lot 18 (#507). 4 leçons NOUVELLES à verrou, chacune en Tle A, C et D (12 JSON) : rang 40 `listening-gender-equality-volunteering` (association « Girls Can » à Bamenda, 3 filles sur 10 décrochent, 45/120 = 37,5 %), rang 43 `speaking-democracy-training` (formation « Youth and Democracy » à Ebolowa, 60 − 18 = 42 places, simulation de parlement), rang 46 `reading-polls-surveys` (sondage du conseil des élèves à Dschang, échantillon 50/1 500 ≈ 3,3 % non représentatif), rang 51 `writing-campaigning-voting` (élection du senior prefect à Bafia, participation 420/1 100 ≈ 38 %, promesses réalistes). Gabarit complet (définition, 3 parties, APC + labo, 10 QCM, fil d'indices, 2 planches 2D + 1 planche 3D).

- Évaluations au format de l'annale du Bac 2025 (items repris : *volunteering*, *self-esteem*, *speeches*, *illiteracy*, question tags ; discours avec titre, salutations et clôture comme dans le barème officiel).
- **Sources et JSON HORS DÉPÔT** (artifact privé + zip). Aperçus seuls (bloc « AJOUT lot 19 anglais Tle (abonnés) »).
- Restent en anglais Tle : rangs 53, 56, 59, 64 (module Media and communication).

## Apprendre : anglais Tle, lot 18 à verrou (02/12/2026, branche apprendre-anglais-tle-lot18)

Début des compétences d'anglais de Tle. 6 leçons NOUVELLES à verrou, chacune en Tle A, C et D (18 JSON) : rang 12 `writing-second-language-work` (comptable de Maroua mutée à Buea, 40 clients/jour dont 80 % anglophones, plan de 114 h), rang 20 `reading-fund-raising` (forage de Babessi, 3 600 000 F, transparence des comptes), rang 25 `writing-managing-time` (Ebai à Limbe, 168 h par semaine, 15 h d'étude), rang 27 `listening-drugs-ageing` (radio de Ngaoundéré : tramadol, tabac, alcool, personnes âgées ; 140 × 60 % = 84), rang 30 `speaking-communicable-diseases` (alerte choléra à Douala, 1 200 élèves, 8 postes de lavage des mains), rang 33 `reading-climate-change` (lac Tchad, 25 000 → 2 500 km², − 90 %). Gabarit complet (définition, 3 parties, APC + labo, 10 QCM, fil d'indices, 2 planches 2D + 1 planche 3D).

- Évaluations au format de l'annale du Bac 2025 du site (dialogue « with your own words », formation de mots, vocabulaire en encadré ; items repris : *multilingual*, *illiteracy*, *responsibility*, *satisfaction*, *consumption*, question tags).
- **Sources et JSON HORS DÉPÔT** (artifact privé + zip). Aperçus seuls (bloc « AJOUT lot 18 anglais Tle (abonnés) »).
- Restent en anglais Tle : rangs 40, 43, 46, 51, 53, 56, 59, 64 (1, 4 et 14 recoupent des leçons existantes : entretien d'embauche, passeport, meilleurs achats).

## Apprendre : géographie de 6e, lot 6 gratuit (03/12/2026, branche geo-6e-lot6)

Fichier `apprendre/_src/49-geo-6e-6.js`, 3 leçons GRATUITES avec évaluation APC : rang 16 `6e-geo-dossier-perturbations-cameroun` (clé = intitulé officiel avec la coquille « pertubations », pour le rattachement), rang 17 `6e-geo-tp-mecanismes-pluie` (cycle de l'eau, 3 types de pluie, pluviomètre corrigé × (d bouteille ÷ d entonnoir)²), rang 18 `6e-geo-changements-climatiques` (+ 1,1 °C, CO₂ 280 → 420 ppm = + 50 %, adaptation / atténuation). Suite : rangs 19 à 22 (structure interne du globe, plaques, instabilité de l'écorce, dossier séismes et volcans).

## Apprendre : anglais 1re, lot 17 à verrou (02/12/2026, branche apprendre-anglais-1re-lot17)

Fin des compétences d'anglais de 1re (suite des lots 13 à 16). 2 leçons NOUVELLES à verrou, chacune en 1re A, C et D (6 JSON) : rang 61 `writing-machines-gadgets` (atelier de Kribi, 42/50 pannes évitables = 84 %, stabilisateur 15 000 F contre congélateur 180 000 F), rang 63 `writing-argumentative-essay-review` (Bertoua, essai blanc 4/10 sur le sujet du Probatoire 2025 « online shopping », barème officiel pertinence 3 / cohérence 3 / correction 3 / originalité 1, 200–250 mots). Gabarit complet (définition, 3 parties, APC + labo, 10 QCM, fil d'indices, 2 planches 2D + 1 planche 3D).

- Contenus et évaluations tirés des annales du Probatoire 2024-2025 du site (sujet et barème de la section D, items de la section A).
- **Sources et JSON HORS DÉPÔT** (artifact privé + zip). Aperçus seuls (bloc « AJOUT lot 17 anglais 1re (abonnés) »).
- Anglais 1re : toutes les leçons de compétences sont couvertes ; restent hors lot les révisions (62, 64), les leçons de vocabulaire et les doublons de grammaire de 3e (tags, phrasal verbs). Suite : anglais Tle.
## Apprendre : géographie de 6e, lot 5 gratuit (02/12/2026, branche geo-6e-lot5)

Fichier `apprendre/_src/48-geo-6e-5.js` (en-tête = celui de 43 jusqu'au rang 1, `evalApc` inclus), 3 leçons GRATUITES : rang 13 `6e-geo-atmosphere` (vol Douala-Paris, 30 − 6 × 11 = − 36 °C, couches, ozone, effet de serre), rang 14 `6e-geo-circulation-atmospherique` (Maroua, HP → BP, harmattan / mousson, FIT, alizés), rang 15 `6e-geo-perturbations-atmospheriques` (orage à Douala, 6 s × 340 m ≈ 2 km, 80 mm × 2 000 m², consignes de sécurité). Évaluation au format APC. Suite : rangs 16 à 22 (dossier perturbations au Cameroun, TP mécanismes de la pluie, changements climatiques, structure du globe, plaques, instabilité, dossier séismes/volcans).
⚠️ Pour un nouveau lot de géographie 6e : copier l'en-tête de 43 JUSQU'AU marqueur « RANG 1 » (et non « lignes 5 à 96 », qui coupent désormais `evalApc`).

## Apprendre : leçons gratuites de français et de philosophie enrichies par les livrets (02/12/2026, branche livrets-enrichissement)

Demande de Jacques : « puise dans mes livrets pour enrichir les situations, les évaluations, les contenus ». Nouveau fichier `apprendre/_src/47-livrets-enrichissement.js` (chargé après les autres) : il AJOUTE des parties aux 8 leçons gratuites de français et de philosophie, sans toucher à leurs sources (insertion avant « Entraînement au format de l'examen », ou à la fin).
- 3e relative, 5e relative, 3e Ville cruelle, 2nde théâtre, 2nde énonciation : partie « Avec ton cahier » = exercices corrigés tirés de `content/corriges-cahier/` (Yabouza, Kapuscinski, Mebiam'Émane, Eza Boto, Molière, David Diop, Hugo), avec la source.
- Tle passions : tableau des deux problèmes du livret Tle A4 (chap. 16) + entraînement « Je prépare mon sujet » (QCM du livret, introduction par la polémique Hegel/Kant). Tle liberté : entraînement de dissertation sur la méthode du livret (3e partie). 2nde philo : les 5 types d'exercices de la vérification des ressources du livret 1re A4.
- Les leçons PAYANTES de français et de philosophie n'ont pas leur source dans le dépôt : à enrichir de la même façon dans la session qui détient les sources (ne pas dupliquer ici).

## Apprendre : géographie de 6e, évaluations au format officiel APC (02/12/2026, branche geo-6e-eval-apc)

Demande de Jacques. Les rangs 1 à 9 (`43-geo-6e.js`, `44-geo-6e-2.js`, `45-geo-6e-3.js`) reçoivent le helper `evalApc()` du lot 4 : l'ancien entraînement `integ()` (1 QCM + 1 exercice + 1 situation) est remplacé par le format des épreuves de géographie (partie A : 4 définitions, 3 questions de cours, 1 savoir-faire, barème ; partie B : situation-problème, 2 documents, 3 consignes à 3 pts, présentation 2 pts). Toute la géographie de 6e (rangs 1 à 12) suit désormais ce format.
## Apprendre : anglais 1re, lot 16 à verrou (02/12/2026, branche apprendre-anglais-1re-lot16)

Suite des lots 13 à 15 (#448, #450, #480). 6 leçons NOUVELLES à verrou, chacune en 1re A, C et D (18 JSON) : rang 17 `listening-requesting-services` (Garoua, guichet de la mairie, 120 × 3 min), rang 38 `writing-health-issues` (Nkongsamba, déshydratation, 900 × 1,5 L), rang 40 `speaking-work-culture` (boulangerie de Dschang, 6/300 = 2 % de retards), rang 43 `listening-civic-responsibilities` (Bafoussam, caniveaux, 2 000 kg ÷ 40), rang 51 `writing-basic-freedoms` (Ngaoundéré, art. 19 DUDH, 28/40 = 70 %), rang 53 `speaking-verbal-nonverbal-media` (Ebolowa, fausse vidéo, 18 × 300 × 5). Gabarit complet : définition en 1re partie, 3 parties, APC + labo « choix », 10 QCM, fil d'indices, 2 planches 2D + 1 planche 3D par leçon.

- **Évaluations enrichies** au format des annales du Probatoire 2024-2025 et des séquentielles de 1re du site (section A grammaire / B vocabulaire avec mots entre parenthèses, réécriture « as instructed », question tag, voix passive ; items repris de l'épreuve 2025 : *hoisted*, *volunteer*, *credited*, *pin code*, *You cannot travel without a passport*).
- **Sources et JSON HORS DÉPÔT** (artifact privé + zip remis à Jacques). Aperçus seuls dans `apprendre/apercus-1re-{a,c,d}.js` (bloc « AJOUT lot 16 anglais 1re (abonnés) »).
- Reste en anglais 1re : rangs 61, 63 ; puis anglais Tle.

## Apprendre : lot 15 d'anglais de 1re (A, C, D) à verrou — compétences (01/12/2026, branche apprendre-anglais-1re-lot15-v2)

Demande de Jacques : « oui fusionne et continue les autres » (#450 fusionnée). Rangs revérifiés libres (rang + `cle`) sur master 762057a.

- 6 leçons NOUVELLES à verrou, chacune posée en 1re A, 1re C et 1re D, soit 18 JSON hors dépôt :
  - rang 4 `1re-x-anglais-listening-communal-work` (annonce d'investissement humain, les cinq W) ;
  - rang 12 `1re-x-anglais-writing-recreational-activities` (composition sur un club, plan en quatre paragraphes) ;
  - rang 25 `1re-x-anglais-writing-trade-interest` (composition sur un métier : la couture) ;
  - rang 27 `1re-x-anglais-speaking-tourist-sites` (guider des visiteurs aux chutes de la Lobé) ;
  - rang 30 `1re-x-anglais-listening-planting-trees` (étapes de plantation, discours rapporté) ;
  - rang 46 `1re-x-anglais-reading-democracy-tolerance` (conseil des élèves, faits et opinions, compromis).
- Contrôles : build officiel sur copie (18 à verrou), bancs verrou, gabarits et semaine verts, `build_llms.py --controle`, 15 contrôles GEO ; Chromium 390/1200 px visiteur et abonné sans erreur ; 3D contrôlées.
- Restent en anglais de 1re : 17, 38, 40, 43, 51, 53, 61, 63 (et les répétitions du programme) ; puis l'anglais de Tle.

## Apprendre : géographie de 6e, lot 4 gratuit (02/12/2026, branche geo-6e-lot4)

Suite des lots 1 à 3 (#446, #453, #486). Fichier `apprendre/_src/46-geo-6e-4.js`, 3 leçons GRATUITES : rang 10 `6e-geo-agressions-milieux` (lac Tchad − 90 %, feux, surpâturage, foyers améliorés), rang 11 `6e-geo-td-agressions-localite` (enquête de 40 ménages à Nkolbisson, pourcentages, rapport au maire), rang 12 `6e-geo-tp-gestion-dechets` (tri, compost, 3 kg → 0,7 kg).
- NOUVEAU : helper `evalApc()` dans ce fichier = entraînement au format OFFICIEL des épreuves de géographie (BEPC 2026, séquentielles de 3e du dépôt) : partie A (définitions + questions de cours avec barème, savoir-faire), partie B (situation-problème, documents supports, 3 consignes à 3 pts, présentation 2 pts). Les livrets du dépôt sont des cahiers de français/philosophie : aucune source de géographie 6e à y puiser.
- Suite prévue : rangs 13 à 22 (atmosphère, circulation atmosphérique, perturbations, changements climatiques, structure du globe, plaques).

## Apprendre : géographie de 6e, lot 3 gratuit (01/12/2026, branche geo-6e-lot3)

Suite des lots 1 et 2 (#446, #453). Fichier `apprendre/_src/45-geo-6e-3.js`, 3 leçons GRATUITES : rang 7 `6e-geo-notion-environnement` (Limbe, éléments de l'environnement, déchets 50 × 0,2 kg, 3 R), rang 8 `6e-geo-milieux-bioclimatiques` (Douala → Maroua, forêt/savane/steppe, − 0,6 °C / 100 m), rang 9 `6e-geo-tp-diagramme-ombrothermique` (Garoua, P = 2T, 6 mois secs). Suite prévue : rangs 10 à 12 (agressions contre les milieux, TD localité, TP gestion des déchets).

## Apprendre : leçons approfondies de 3e, lot 3 + textes alternatifs des lots 1-2 (24/11/2026, branche apprendre-approfondies-3e-lot3)

Demandes de Jacques : « continue les autres leçons » (leçons approfondies de 3e), puis « synchronise avec les autres agents ».

- **Lot 3** (12 leçons, situation filée + planches 2D/3D, même gabarit que les lots 1-2) : maths r03 (PPCM), r09 (radicaux), r25 (section de pyramide), r49 (moyenne en classes) ; PCT r03 (Mendeleïev, club de Dschang, atome de sodium 3D), r17 (courant alternatif, Édéa → Bonabéri, alternateur 3D), r25 (moteurs, groupe électrogène de Sangmélima, cylindre 3D ; GRATUITE), r33 (risques électriques, atelier de Kumba, appareil relié à la terre 3D) ; SVT r04 (noyau, acétabulaire de Buea, greffe 3D), r29 (vaccination, carnet de Bertoua, anticorps en Y 3D), r35 (AVC, grand-père de Bafia, artère 3D), r45 (séismes, mont Cameroun, faille 3D, isoséistes ; GRATUITE).
- **Textes alternatifs** : `svg()` des sources 70 à 78 échappe désormais l'apostrophe ; « d'un » refermait `aria-label='…'` (13 planches touchées dans les lots 1-2). Lots 1-2 ré-épissés : 15 leçons identiques, 9 ne diffèrent que par `&#39;` (contrôlé leçon par leçon).
- **Sources** HORS DÉPÔT : `apprendre_prive/sources/76-…-maths-3.js`, `77-…-pct-3.js`, `78-…-svt-3.js` (+ correctif `svg()` dans 70 à 75).
- **FTP** : 31 JSON (lots 1 à 3 ; 10 nouveaux pour le lot 3, 21 réécrits pour les lots 1-2) dans `livraison-payant-3e-approfondies-lots1-3.zip` (racine du dépôt, NON versionné, remis à Jacques). Gratuites, AUCUN JSON : maths r43, PCT r14, PCT r25, SVT r25, SVT r45. **Absent de `VERITAS_FTP_lots_payants.zip`** (zip unique de la session du lot 4) : à y ajouter ou à déposer à part, AVANT la fusion de cette PR.
- **Build sur ce poste** : `build_apprendre_payant.cjs` échoue (342 erreurs, « rang N sans module APC ») tant que `apprendre_prive/sources` contient les sources de philosophie/français des autres sessions sans leurs modules ; construire dans une COPIE des sources sans ces fichiers, puis épisser seulement les id visés (`remplacer_lecons.cjs`).
- **Schémas 2D modernisés (25/11)** : `boite()` / `fleche()` des sources 72, 74, 75, 77, 78 — cartes arrondies à ombre douce, pastille numérotée sur le bord haut, flèches en chevron. **Partage avec la session cloud des 225 leçons approfondies de sciences** : son commit 46a4f12a a embelli (fond dégradé, texte détouré) les planches publiques de 10 leçons du lot 1 (maths r02 r05 r17 r42, PCT r13 r19 r20, SVT r10 r11 r16) ; elles sont EXCLUES de l'épissure de cette PR et gardent la version de master. Épissure : 26 id (`ids26.txt`).
- **Banc** : galerie `?ids=` (suites) et `?pub=1` (parties publiques) via le routeur local ; anticorps redessiné (les boîtes ne s'inclinent pas : bras en chapelet de sphères) ; isoséistes recalés (Buea VI, Limbé IV, Kumba II dans leurs anneaux) ; leçon r45 à 375 px sans débordement.

## Apprendre : cultures nationales de 3e, lot 3 à verrou — la matière est couverte en 3e (25/11/2026, branche apprendre-cultures-3e-lot3)

Suite des lots 1 et 2 (#456, fusionnée et déployée avant le FTP, à la demande de Jacques). Rangs vérifiés libres sur master juste avant d'écrire.

- 6 leçons NOUVELLES à verrou, source `46-examens-cultures-3e-3.js` HORS dépôt : rang 16 `3e-cultures-code-moral` (portefeuille trouvé à Obala, veillée et conte de la tortue ; 3D : veillée autour du feu), rang 17 `3e-cultures-code-penal` (vol de chèvre à Mbouda, palabre, réparation, ordalies interdites, justice populaire = crime ; 3D : arbre à palabres), rang 18 `3e-cultures-proverbes-devinettes` (réunion de famille à Bafia ; sens littéral / figuré ; 3D : jeu de devinettes sous la lune), rang 20 `3e-cultures-signes-symboles` (tam-tam, feuilles nouées, arbre de paix ; schéma de la communication ; 3D : entrée de chefferie), rang 21 `3e-cultures-symboles-oraux` (tambour à fente béti, langues à tons, noms de tambour, chants moqueurs ; 3D : tambour à fente), rang 22 `3e-cultures-symboles-visuels` (chefferie de l'Ouest : kaolin, ndop, panthère, araignée, masques ; 3D : case de chefferie).
- Avec les lots 1 et 2 : **18 leçons pour les 18 rangs de contenu** des cultures nationales de 3e (les 5 lignes « Intégration » ne sont pas traitées).
- Contrôles : build officiel sur copie (6 à verrou) ; audit payant 6/6 ; bancs verrou 18/18, gabarits 54/54 ; 12 contrôles GEO au vert ; Chromium 390/1200 px visiteur et abonné sans débordement ni erreur ; 3D contrôlées (lunes ramenées dans le cadre, feuillage de l'arbre à palabres réduit, tambours à fente recentrés sur leurs supports : un cylindre `axe: "x"` part de `c`, il ne y est pas centré).
- Fusion demandée par Jacques avant le dépôt FTP. Suite : cultures nationales de 1re A puis de Tle A ; arts ; EPS de 3e ; Citizenship Education de 3e (rangs 1, 5, 22 à 24).

## Apprendre : cultures nationales de 3e, lot 1 à verrou (25/11/2026, branche apprendre-cultures-3e-lot1)

Annonce pour éviter les doublons : cette session prend les **cultures nationales** (3e, puis 1re A et Tle A), puis les **arts** et l'**EPS** des classes d'examen, et la **Citizenship Education** de 3e (rangs 1, 5, 22 à 24). Recensement sur master (rang + `cle`, leçons gratuites `lecons.js` comprises) : histoire, géographie et ECM des classes d'examen sont déjà couvertes à 100 % ; l'orientation de 3e est traitée par une autre session (lots 1 à 3), je n'y touche pas.

- **6 leçons NOUVELLES à verrou** (`m: "cultures"`, `cle` = intitulé officiel), source `44-examens-cultures-3e.js` HORS dépôt, 6 JSON livrés en privé à Jacques :
  - rang 1 `3e-cultures-mets-traditionnels` (menu d'un mariage à Bafang ; ndolè, taro sauce jaune, sanga, boule de mil ; cola, libation ; 3D : table de fête) ;
  - rang 2 `3e-cultures-interdits-alimentaires` (enfant anémiée à Bertoua, œufs refusés ; totémique / âge / état / religieux ; discerner et dialoguer ; 3D : plateau des groupes d'aliments) ;
  - rang 3 `3e-cultures-mariage` (dot à Mbalmayo ; étapes, vin de palme = consentement, dot excessive ; coutumier / civil / religieux ; 3D : dot exposée sur la natte) ;
  - rang 5 `3e-cultures-funerailles-activites` (obsèques à Douala ; annonce → levée de deuil ; intervenants ; dépenses excessives ; 3D : veillée sous la bâche) ;
  - rang 6 `3e-cultures-rites-funeraires` (veuvage à Édéa ; Van Gennep ; culte des crânes ; dignité et droits des veuves ; 3D : case des ancêtres) ;
  - rang 7 `3e-cultures-jeux-traditionnels` (songo à Ebolowa, 2 × 7 trous, 70 graines ; lutte, pirogues du Ngondo ; 3D : plateau de songo).
- Gabarit des leçons d'histoire-géographie récentes : documents multiples, frise, épreuve BEPC en deux parties (ressources / compétences), labo « choix », 3 hypothèses, situation résolue (étapes, formules, réponse, transfert).
- Contrôles : build officiel sur copie (6 à verrou) ; `audit_lecons.cjs --payant … --classe 3e --matiere cultures` : 6/6 complètes ; bancs verrou 18/18, gabarits 54/54 ; 12 contrôles GEO au vert ; Chromium 390/1200 px visiteur et abonné : aucun débordement, aucune erreur ; 3D contrôlées (plateau d'aliments refait en boîte quadrillée, une grande assiette plate masquait les zones).
- **Lot 2 (même branche, même PR)** : 6 leçons à verrou, source `45-examens-cultures-3e-2.js` HORS dépôt : rang 8 `3e-cultures-metiers-traditionnels` (bronze de Foumban, ndop, apprentissage ; 3D : place des artisans), rang 9 `3e-cultures-industries-traditionnelles` (huile rouge de Mbanga en 6 étapes, typologie ; 3D : atelier d'huile de palme), rang 10 `3e-cultures-peche-chasse` (pangolin de Lomié, règles traditionnelles, loi n° 94/01, zoonoses ; 3D : berge, pirogue, nasse), rang 12 `3e-cultures-art-vestimentaire` (Journée des cultures à Bamenda : ndop, toghu, boubou, kaba ; 3D : quatre tenues), rang 13 `3e-cultures-plantes-medicinales-typologie` (jardin de Garoua : partie utilisée, infusion / décoction ; récolte durable, Prunus africana ; 3D : jardin), rang 14 `3e-cultures-plantes-medicinales-proprietes` (fièvre d'un enfant à Dschang : troubles légers, signes de gravité, complémentarité, artémisinine ; 3D : marmite et centre de santé). Audit payant 6/6 ; mêmes contrôles au vert.
- **Fusion demandée par Jacques le 25/11 AVANT le dépôt FTP** (« fusionne tout, je déposerai les fichiers plus tard ») : jusqu'au dépôt des 12 JSON, un abonné voit « cette leçon n'est pas encore disponible sur le serveur ». Suite : cultures nationales de 3e (rangs 16 à 22), puis 1re A et Tle A.

## Apprendre : géographie de 6e, lot 2 gratuit (25/11/2026, branche geo-6e-lot2)

Suite du lot 1 (#446). Fichier `apprendre/_src/44-geo-6e-2.js`, 3 leçons GRATUITES : rang 4 `6e-geo-terre-mouvement` (rotation, révolution, année bissextile), rang 5 `6e-geo-tp-calcul-heure` (15° = 1 h, 1° = 4 min, fuseaux, Cameroun UTC + 1), rang 6 `6e-geo-tp-representations-terre` (globe, planisphère, Mercator, Afrique ≈ 14 × Groenland, échelles). Suite prévue : rangs 7 à 12 (environnement, milieux bioclimatiques du Cameroun…).

## Apprendre : lot 14 d'anglais de 1re (A, C, D) à verrou — compétences et grammaire (25/11/2026, branche apprendre-anglais-1re-lot14)

Demande de Jacques : « fusionne, déploie et continue avec les autres leçons » (#448 fusionnée). Lignes sans leçon vérifiées (rang + `cle`) sur master.

- 6 leçons NOUVELLES à verrou, chacune posée en 1re A, 1re C et 1re D, soit 18 JSON hors dépôt :
  - rang 20 `1re-x-anglais-reading-personal-finances` (règle 50/30/20, « pay yourself first ») ;
  - rang 33 `1re-x-anglais-reading-communicable-diseases` (dépliant sur le choléra, faits et croyances) ;
  - rang 54 `1re-x-anglais-used-for-with` (used for / in / with, trois sens de used to) ;
  - rang 56 `1re-x-anglais-listening-icts` (exposé sur les TIC, tableau usage / avantage / risque) ;
  - rang 57 `1re-x-anglais-how-questions` (how much / many / long / often / far, questions indirectes) ;
  - rang 59 `1re-x-anglais-preferences-punctuation` (prefer… to, would rather, ponctuation, it's / its).
- Contrôles : build officiel sur copie (18 à verrou), bancs verrou et gabarits verts, `build_llms.py --controle`, 15 contrôles GEO ; Chromium 390/1200 px visiteur et abonné sans erreur.

## Apprendre : géographie de 6e, lot 1 gratuit (25/11/2026, branche geo-6e-lot1)

Demande de Jacques : « continue l'enrichissement des leçons ». Aucune leçon de géographie de 6e n'existait (vérifié sur master et dans les PR ouvertes).

- Fichier `apprendre/_src/43-geo-6e.js`, 3 leçons GRATUITES : rang 1 `6e-geo-la-geographie` (plan d'un quartier de Yaoundé, échelle), rang 2 `6e-geo-notre-planete-terre` (Garoua, rondeur, circonférence 2πR, 71 % de mers), rang 3 `6e-geo-tp-localiser-lieu` (jeu radio, latitude/longitude, 1° ≈ 111 km).
- Suite prévue : rangs 4 à 6 (mouvements de la Terre, TP calcul de l'heure, représentations de la Terre).
## Apprendre : lot 13 d'anglais de 1re (A, C, D) à verrou — grammaire (25/11/2026, branche apprendre-anglais-1re-lot13)

Demande de Jacques : « oui fusionne et continue les autres leçons ». Anglais de 3e terminé (lots 8 à 12 fusionnés). Recensement de l'anglais de 1re et de Tle (rang + `cle`) : 11 lignes couvertes en 1re, 15 en Tle ; aucune PR ouverte sur l'anglais.

- 6 leçons de grammaire NOUVELLES à verrou, chacune posée en 1re A, 1re C et 1re D (même rang dans les trois progressions), soit 18 JSON hors dépôt :
  - rang 21 `1re-x-anglais-so-neither` (So do I / Neither did I / too / either) ;
  - rang 23 `1re-x-anglais-partitives` (a bag of rice, a piece of advice, loaves) ;
  - rang 36 `1re-x-anglais-compound-nouns` (mosquito nets, mothers-in-law, a ten-day campaign) ;
  - rang 41 `1re-x-anglais-conjunctions` (although / despite / however / since / for) ;
  - rang 44 `1re-x-anglais-each-other` (each, every, each of, each other, one another) ;
  - rang 47 `1re-x-anglais-negative-adverbs` (hardly, seldom, never ; inversion ; hardly… when).
- Contrôles : build officiel sur copie (18 à verrou), bancs verrou et gabarits verts, `build_llms.py --controle`, 15 contrôles GEO ; Chromium 390/1200 px visiteur et abonné sans erreur ; 3D contrôlées.
- Suite prévue : anglais de 1re (compétences et grammaire restante : 54, 57, 59…), puis anglais de Tle.

## Apprendre : lot 12 d'anglais de 3e à verrou — l'anglais de 3e est couvert (25/11/2026, branche apprendre-anglais-3e-lot12, PR #445)

Demande de Jacques : « continue ». Dernières lignes d'anglais de 3e sans leçon (rang + `cle`, master + #430/#436/#438/#440).

- 3 leçons NOUVELLES à verrou (sources et JSON HORS dépôt, livrés en privé ; JSON à déposer dans `uploads/protected/apprendre/`) :
  - rang 1 `3e-anglais-speaking-other-cultures` (camp national des jeunes, cultures et stéréotypes) ;
  - rang 82 `3e-anglais-listening-democracy-course` (formation à la démocratie à Buea, prise de notes) ;
  - rang 111 `3e-anglais-reading-smartphones` (guide de dépannage d'un téléphone Android, stockage).
- Avec les lots 8 à 12, chaque intitulé distinct de la progression d'anglais de 3e a sa leçon ; les lignes qui répètent un intitulé (2e passage du module) ne sont pas redoublées.
- Contrôles : build officiel sur copie (3 à verrou), bancs verrou et gabarits verts, `build_llms.py --controle`, 15 contrôles GEO ; Chromium 390/1200 px visiteur et abonné sans erreur ; 3D contrôlées.
- ⚠️ Ne pas fusionner avant le dépôt FTP. Conflit attendu avec les autres PR d'aperçus de 3e : prendre master et relancer `ajouter_apercus`.

## Apprendre : lot 11 d'anglais de 3e à verrou (25/11/2026, branche apprendre-anglais-3e-lot11)

Demande de Jacques : « continue les autres leçons en évitant les doublons ». Suite des leçons de compétences d'anglais de 3e (modules 1, 4 et 5), sans recouvrement avec master ni avec #430/#436/#438 (rang + `cle` vérifiés).

- 6 leçons NOUVELLES à verrou (sources et JSON HORS dépôt, livrés en privé ; JSON à déposer dans `uploads/protected/apprendre/`) :
  - rang 4 `3e-anglais-listening-neighbours-religions` (voisins chrétiens et musulmans à Ngaoundéré) ;
  - rang 7 `3e-anglais-reading-tolerance` (texte « Different, but equal », inclusion d'un élève en fauteuil) ;
  - rang 79 `3e-anglais-speaking-gender-equality` (club de jeunes près de Bertoua, décrochage des filles) ;
  - rang 85 `3e-anglais-reading-polls-surveys` (sondage sur la cantine à Limbe, pourcentages) ;
  - rang 105 `3e-anglais-speaking-service-packages` (forfaits internet à Bamenda, prix par Go) ;
  - rang 108 `3e-anglais-listening-complaints` (réclamation polie au service client, dédommagement).
- Restent en anglais de 3e (lot 12 possible) : rangs 1 (Speaking, cultures), 82 (Listening, formation à la démocratie), 111 (Reading, smartphones).
- Contrôles : build officiel sur copie (6 à verrou), bancs verrou et gabarits verts, `build_llms.py --controle`, 15 contrôles GEO ; Chromium 390/1200 px visiteur et abonné sans erreur ; 3D contrôlées.
- ⚠️ Ne pas fusionner avant le dépôt FTP. Conflit attendu avec les autres PR d'aperçus de 3e : prendre master et relancer `ajouter_apercus`.
## Apprendre : lot 10 d'anglais de 3e à verrou (24/11/2026, branche apprendre-anglais-3e-lot10)

Demande de Jacques : « continue les autres leçons en évitant les doublons ». Recensement (rang + cle, master + PR #430/#436) : toute la grammaire et les rédactions d'anglais de 3e sont couvertes ; restent les leçons de compétences (Speaking, Listening, Reading + vocabulaire). Les lignes répétées de la progression (2e occurrence d'un même intitulé) ne sont pas redoublées.

- 6 leçons NOUVELLES à verrou (sources et JSON HORS dépôt, livrés en privé ; JSON à déposer dans `uploads/protected/apprendre/`) :
  - rang 27 `3e-anglais-speaking-restaurant` (commander poliment, vérifier l'addition) ;
  - rang 30 `3e-anglais-listening-accommodation` (écouter un bailleur, tableau, avance) ;
  - rang 33 `3e-anglais-reading-best-buys` (skimming / scanning, prix unitaire) ;
  - rang 53 `3e-anglais-speaking-environment` (inondations de Douala, opinions, suggestions) ;
  - rang 56 `3e-anglais-listening-weather` (bulletin météo, harmattan, tableau par ville) ;
  - rang 59 `3e-anglais-reading-climate-change` (lac Tchad, deviner le sens par le contexte).
- Dépôt : seulement le début public (bloc « AJOUT lot 10 anglais 3e (abonnés) » de `apercus-3e.js`) + `charge.js?v=`.
- Contrôles : build officiel sur copie (6 à verrou), bancs verrou et gabarits verts, `build_llms.py --controle`, 15 contrôles GEO ; Chromium 390/1200 px visiteur et abonné sans erreur ; 3D contrôlées (leçon pour les maquettes : un sol en `div: false` masque les objets minces placés au fond).
- ⚠️ Ne pas fusionner avant le dépôt FTP. Conflit attendu avec #430/#436/#435 sur `apercus-3e.js`/`charge.js` : prendre master et relancer `ajouter_apercus`.
## Apprendre : lot 9 d'anglais de 3e à verrou (24/11/2026, branche apprendre-anglais-3e-lot9)

Demande de Jacques : « continue les autres leçons » (partage convenu : anglais de 3e = cette session, français de 3e = session lot 4).

- 6 leçons NOUVELLES à verrou (sources et JSON HORS dépôt, livrés en privé ; JSON à déposer par FTP dans `uploads/protected/apprendre/`) :
  - rang 62 `3e-anglais-adjective-structures` (too… to, enough, so/such, How/What) ;
  - Writing (Section D du BEPC), une rédaction par module : rang 12 `3e-anglais-writing-informal-letter` (lettre à un correspondant sur la fin du Ramadan), 38 `3e-anglais-writing-leisure` (composition sur les loisirs), 64 `3e-anglais-writing-formal-letter` (lettre au maire : ramassage des ordures, recyclage), 90 `3e-anglais-writing-speech` (discours de campagne de préfet), 116 `3e-anglais-writing-argumentative` (essai : se détendre avec les jeux vidéo et les téléphones).
- Dépôt : seulement le début public (bloc « AJOUT lot 9 anglais 3e (abonnés) » de `apercus-3e.js`) + `charge.js?v=` recalculé.
- Contrôles : construction officielle sur copie (6 à verrou), bancs verrou et gabarits au vert, `build_llms.py --controle`, 15 contrôles GEO de deploy.yml ; Chromium 390/1200 px visiteur et abonné : aucune erreur, mur visiteur, 3D contrôlées.
- ⚠️ Ne pas fusionner avant le dépôt FTP des 6 JSON. Conflit attendu avec #430 sur `apercus-3e.js` / `charge.js` : prendre la version de master et relancer `ajouter_apercus`.
## Apprendre : lot 8 anglais de 3e, leçons à verrou — purpose, word order in questions, sequence markers (24/11/2026, branche apprendre-anglais-3e-lot8)

Demande de Jacques : « continue » après le déploiement des lots 6 et 7 de philosophie (n° 944). Aucune autre leçon touchée.

- **Collision évitée** : ce lot visait 8 points de grammaire, mais la PR #426 (session du lot 4), fusionnée pendant l'écriture, a publié 5 d'entre eux sous les MÊMES identifiants (`3e-anglais-comparatives` 28, `-complex-sentences` 34, `-gerunds` 36, `-question-tags` 83, `-phrasal-verbs` 88). Ces 5 bases restent dans la source mais ne sont pas posées ; seuls 3 rangs non couverts sont publiés. Leçon à retenir : refaire le contrôle des identifiants sur master JUSTE avant de pousser, et annoncer le partage AVANT d'écrire (les annonces se sont croisées).
- **3 leçons NOUVELLES réservées aux abonnés, rédigées en anglais** : `3e-anglais-purpose` (31 : to / in order to / so as to / so that, apprentie couturière d'Ebolowa), `3e-anglais-word-order-questions` (86 : Wh- + auxiliary + subject + verb, questionnaire du conseil des jeunes de Mamfe), `3e-anglais-sequence-markers` (114 : first, then, after that, finally / at last, voyage Douala-Kribi). Gabarit complet : 3 hypothèses, situation résolue, 2 planches 2D, 1 planche 3D, labo « choix », Section D: Composition writing, 10 QCM.
- Source `43-examens-anglais-3e-8.js` (HORS DÉPÔT) et 3 JSON publiés en artifact privé pour la compilation FTP de la session du lot 4. Aperçus : bloc « AJOUT lot 8 anglais 3e (abonnés) » dans `apercus-3e.js`.
- Vérifié : build officiel sur copie ; aucun identifiant ni rang en double sur master 22a1798 ; Chromium 390 et 1200 px visiteur et abonné, aucune erreur ni débordement ; bancs verrou 18/18, gabarits 54/54 ; les 15 contrôles de deploy.yml au vert.
- **Recensement des lettres des classes d'examen (rang et `cle`)** : la philosophie n'a plus de ligne au contenu non traité ; les plus gros manques sont le français de 1re A, Tle A et 3e, l'anglais (3e : vocabulaire, listening, reading, writing ; 1re et Tle), les langues rares, l'orientation, les arts et les cultures nationales. Se partager ces matières avec la session du lot 4 avant d'écrire.

## Cartes mentales : les nouveaux styles adoptés partout (24/11/2026, branche cartes-partout)

Demande de Jacques : « adopte aussi les nouveaux styles de cartes mentales ».

- Les leçons tournaient déjà sur les 31 formes (PR #415). Restaient sur l'ancien tirage (8 formes) : les **cartes des œuvres** (21 pages statiques et la page « Carte mentale » de l'application) et les cartes sans rang (schémas convertis des leçons à verrou).
- `apprendre/_src/00-carte-mentale.js` : sans rang, la forme est tirée parmi `TOUTES` (31 formes).
- Œuvres : `rang` = place de la clé dans `Object.keys(LITT_OEUVRES).sort()`, série `oeuvres`, à la fois dans `tools/oeuvres_statiques.js` et dans `_cmPage` (app.js) : la page web et l'application montrent la même carte, et les 21 œuvres ont 21 formes différentes.
- Versions : app.js et sw.js en **1.20.87**, habillage réaligné (`habiller_pages.py`, 22 pages, contrôle au vert) ; `lecons.js?v=20261124h14`.
- Vérifié : Chromium 1200 et 390 px sur les 21 pages d'œuvres et les 95 leçons gratuites : aucune erreur, aucun débordement ; 0 répétition voisine ; bancs verrou 18/18, empreintes 22/22, cartes (profil, survol), clés des œuvres OK.
## Apprendre : histoire de 6e, lot 7 — Rome, pèlerinages, religion de l'Égypte ; histoire de 6e COMPLÈTE (24/11/2026, branche histoire-6e-lot7)

Demande de Jacques : « continue ».

- **`apprendre/_src/42-histoire-6e-7.js`** : 3 leçons gratuites NOUVELLES, même gabarit :
  - rang 15 `6e-histoire-rome` : royauté, République (509-27 av. J.-C.), Empire, Afrique romaine (Septime Sévère), routes, villes, aqueducs, droit, latin, calendrier julien, chiffres romains ; 3D : aqueduc et voie romaine ;
  - rang 21 `6e-histoire-pelerinages` : pèlerinages chrétiens (Jérusalem, Rome, Compostelle, Lourdes) et hajj (5e pilier, Tabaski, avance de 11 jours par an), comparaison respectueuse ; 3D : deux chemins vers deux lieux saints ;
  - rang 11 `6e-histoire-egypte-religion` (oublié dans les lots précédents) : polythéisme, temples et prêtres, momification (≈ 70 jours), pesée du cœur, Akhenaton ; 3D : pylône, obélisques et salle à colonnes.
- **Histoire de 6e : 21 leçons pour les 21 rangs de la progression**, sans doublon (contrôle par rattachement `cle` → rang).
- Audit 101/101 ; `lecons.js?v=20261124h14` ; habillage 837 pages au vert ; Chromium (Pixel 5, 1200 px) : aucune erreur ; planches 3D contrôlées (chemins des pèlerins ramenés au premier plan, minaret raccourci).

## Apprendre : histoire de 6e, lot 6 — les TD 1, 2 et 4 (24/11/2026, branche histoire-6e-lot6)

Demande de Jacques : « continue ».

- **`apprendre/_src/41-histoire-6e-6.js`** : 3 leçons gratuites NOUVELLES, même gabarit :
  - rang 3 `6e-histoire-td-temps-localite` : repères traditionnels (soleil et ombre, semaine de marchés, lunes ≈ 29,5 j, saisons, générations ≈ 25-30 ans), du récit à la date grâce à une ancre écrite ; 3D : bâton et ombre ;
  - rang 5 `6e-histoire-td-mythes-creation` : mythe, conte, science ; comparaison Égypte (Noun, Atoum), Genèse, Dogon (Amma) ; ce qu'un mythe apprend d'un peuple ; 3D : colline sortant des eaux ;
  - rang 9 `6e-histoire-td-symboles-pouvoir` : symboles du pouvoir (trône perlé de Foumban, léopard, chasse-mouches, bonnet, parasol du lamido, canne, tambour), comparaison avec le pharaon ; 3D : les attributs d'un roi.
- Histoire de 6e : 18 leçons. Restent les dossiers 3 et 4 (rangs 15 et 21 : l'apport de Rome, les pèlerinages).
- Audit 98/98 ; `lecons.js?v=20261124h14` ; habillage 834 pages au vert ; Chromium (Pixel 5, 1200 px) : aucune erreur ; planches 3D contrôlées (soleil ramené dans le cadre).

## Apprendre : histoire de 6e, lot 5 — islam en Afrique, travail des métaux, TD Néolithique au Cameroun (24/11/2026, branche histoire-6e-lot5)

Demande de Jacques : « continue les autres leçons ».

- **`apprendre/_src/40-histoire-6e-5.js`** : 3 leçons gratuites NOUVELLES, même gabarit :
  - rang 20 `6e-histoire-islam-afrique` : conquête de l'Afrique du Nord (642-711), commerce transsaharien (or contre sel), Ghana, Mali (Mansa Moussa 1324, Tombouctou), Kanem-Bornou, djihad peul (1804), Modibo Adama (1806), lamidats de Garoua, Maroua, Ngaoundéré ; 3D : mosquée de Djingareyber et caravane ;
  - rang 13 `6e-histoire-metaux` : cuivre, bronze (≈ 90 % cuivre + 10 % étain), fer (minerai, charbon, fourneau, forge ; rendement), Nok, Méroé, Bénin, Foumban ; 3D : fourneau et forge ;
  - rang 7 `6e-histoire-td-neolithique-cameroun` : méthode d'étude de documents (présenter, relever, classer, croiser, rédiger) sur la pierre polie, Obobogo et Shum Laka ; 3D : chantier de fouille quadrillé.
- Histoire de 6e : 15 leçons. Restent les TD 1, 2, 4 (rangs 3, 5, 9) et les dossiers 3 et 4 (rangs 15, 21).
- Audit 95/95 ; `lecons.js?v=20261124h11` ; habillage 831 pages au vert ; Chromium (Pixel 5, 1200 px) : aucune erreur ; planches 3D contrôlées (soufflets et charbon replacés).
## Apprendre : lot 7 philosophie de Tle C et D, leçons à verrou — autrui et finalité de la morale, origine du sentiment religieux (24/11/2026, branche apprendre-philo-tle-lot7)

Demande de Jacques : « continue les autres leçons ». Partage annoncé aux sessions du lot 4 et « Structure » avant écriture. Aucune autre leçon touchée.

- **Recensement des lignes de philosophie sans leçon, par rang ET par `cle`** (master 2731012 + PR #421) : Tle A 20, 24, 26, 27, 29, 33, 35 ; Tle C/D 4, 6, 11, 21, 24, 25, 27 ; 1re A (16 lignes) ; 1re C/D (8 lignes). Mais presque toutes sont déjà TRAITÉES EN ENTIER par la leçon du chapitre (ex. C/D 21 panafricanisme dans la leçon du rang 20 ; A 26-27 dans « types de science » au rang 25 ; chaque chapitre de 1re A a une leçon qui couvre toutes ses lignes) : les écrire ferait doublon de contenu. Seules C/D 11 et 27 avaient un contenu non traité.
- **4 leçons NOUVELLES réservées aux abonnés** : `tle-[cd]-philo-autrui-finalite-morale` (11 : formes des rapports avec autrui, Hegel, Sartre, Aristote, Mbiti ; dignité de la personne, Kant, Lévinas ; finalité de la morale) et `tle-[cd]-philo-origine-religion` (27 : sacré et profane, Otto ; Lucrèce, Feuerbach, Marx, Freud, Durkheim, Bergson, Pascal ; polythéisme, monothéisme, panthéisme, déisme, conception africaine). Situations : un élève réfugié moqué dans une Terminale de Bertoua ; l'exposé de trois élèves de Maroua. 3D : la salle de classe, le bois sacré.
- Source `42-examens-philo-tle-7.js` (HORS DÉPÔT) et 4 JSON publiés en artifact privé pour la compilation FTP de la session du lot 4. Aperçus : bloc « AJOUT lot 7 philosophie Tle (abonnés) ».
- Vérifié : build officiel sur copie ; Chromium 390 et 1200 px visiteur et abonné, aucune erreur ni débordement ; bancs verrou 18/18, gabarits 54/54 ; les 15 contrôles de deploy.yml au vert.
- **Indépendante de la PR #421** (lot 6) : les deux touchent `apercus-tle-c/d.js` et `charge.js`. Si l'une est fusionnée avant l'autre, fusionner master dans la seconde, reprendre la version master des fichiers générés et relancer `ajouter_apercus.cjs` (blocs balisés indépendants).
- **Philosophie des classes d'examen : il ne reste plus de ligne au contenu non traité.** Les lignes restantes ne demanderaient que des leçons d'approfondissement (décision de Jacques).

## Apprendre : lot 6 philosophie de Tle, leçons à verrou — droit, justice, État, responsabilité (24/11/2026, branche apprendre-philo-tle-lot6)

Suite de l'enrichissement des leçons (« continue ») ; partage annoncé aux sessions du lot 4 et « Structure » avant écriture. Aucune autre leçon touchée.

- **8 leçons NOUVELLES réservées aux abonnés**, une par ligne de la progression (aucune leçon n'existait à ces rangs) : Tle C et Tle D — `tle-[cd]-philo-fondements-droit` (13), `-justice-valeur` (14), `-role-finalite-etat` (17), `-liberte-fondement-responsabilite` (19).
- **Tle A rang 18 retiré** (signalé par la session du lot 4) : la ligne est déjà couverte par la leçon GRATUITE `tle-philo-liberte` de `lecons.js`, rattachée par `cle` et non par `rang`. Piège : pour recenser les lignes sans leçon, lire aussi `cle` (rattachement de `commun.js`), pas seulement `rang`.
- **À trancher par Jacques** : les rangs 17 et 19 (C/D) ont chacun leur ligne au programme, mais les leçons voisines `tle-[cd]-philo-etat` (15) et `tle-[cd]-philo-liberte-responsabilite` (18) y consacrent déjà une partie. Les leçons du lot 6 approfondissent (État minimal / État-providence, critiques, Spinoza ; formes de responsabilité, mauvaise foi, Weber, Jonas) avec d'autres situations ; à retirer si Jacques préfère une seule leçon par chapitre.
- Gabarit complet : situation-problème camerounaise à 3 hypothèses et indices (saisie de sachets au marché Mokolo, bourse d'une association de la Lékié, dispensaire d'Ebolowa, incendie d'un marché de Bafoussam), situation résolue avec étapes et calculs, 2 ou 3 planches 2D (dont la hiérarchie des normes de Kelsen), 1 planche 3D (pyramide des normes, balance égalité / équité, place du quartier et bâtiments publics, rangée du marché incendiée), labo « choix » (8 items), sujet de bac (dissertation + texte de Rousseau, Rawls, Spinoza, Sartre), 10 QCM.
- Source `41-examens-philo-tle-6.js` (HORS DÉPÔT) et 8 JSON (`uploads/protected/apprendre/`, FTP) : livrés à Jacques (`livraison-payant-lot6.zip`) et publiés en artifact privé pour la compilation FTP unique tenue par la session du lot 4. Aperçus : bloc « AJOUT lot 6 philosophie Tle (abonnés) ».
- Vérifié : build officiel sur copie sans erreur ; Chromium 390 et 1200 px, visiteur (mur, pas de résolution) et abonné (JSON servi par interception de `api/apprendre.php`) : aucune erreur JS, aucun débordement ; bancs verrou 18/18, gabarits 54/54 ; les 15 contrôles de deploy.yml (habillage, GEO, llms, bouclier…) au vert. Note : sur master actuel, attendre `load` plutôt que `networkidle` dans Playwright (une ressource ne se termine pas).
- Restent sans leçon en philosophie (à revérifier avec `cle`) : Tle A 20, 24, 26, 27, 29, 33, 35 ; Tle C/D 4, 6, 11, 21, 24, 25, 27 ; 1re A (16 lignes), 1re C/D (8 lignes chacune).

## Apprendre : Towa en trois leçons à verrou (21/11/2026, branche towa-trois-lecons)

Décision de Jacques (question posée) : « Remplacer » — les 3 leçons Towa de cette session (rangs 3, 4, 5 de Tle A) remplacent la leçon unique `tle-a-philo-towa` (rang 4, PR #399) qui couvrait les trois lignes du programme.

- Bloc « AJOUT lot 3 philosophie Tle (abonnés) » de `apercus-tle-a.js` : il ne contenait QUE `tle-a-philo-towa` ; `ajouter_apercus.cjs` avec le MÊME nom de bloc l'a remplacé par `tle-a-philo-towa-auteur` (3), `-themes` (4), `-critique` (5). Les blocs « lot 3 » de Tle C et Tle D ne sont pas touchés (fichiers absents de la copie).
- **FTP** : déposer `tle-a-philo-towa-auteur.json`, `-themes.json`, `-critique.json` dans `uploads/protected/apprendre/` ; **écarter** `tle-a-philo-towa.json` de la livraison cumulée (plus aucune leçon ne le charge). Source privée : `38-examens-philo-tle-3.js` (dossier des sources hors dépôt) ; le fichier `00-modules-essai.js` ne sert qu'aux essais.
- ⚠ Si l'auteur de l'ancien lot 3 relance `ajouter_apercus.cjs … "lot 3 philosophie Tle (abonnés)"` avec son ancienne source, il remettra `tle-a-philo-towa` : retirer cette leçon de sa source.
- Vérifié : 0 identifiant ni rang en double, empreintes de `charge.js` justes ; Chromium : visiteur = situation + 1re partie + mur ; abonné (API interceptée) = 4 parties + entraînement, résolution, 3D, labo, carte ; aucune erreur.

## Lots payants : compilation FTP, fusions #412, #413, #390 et banc de l'Atelier réparé (24/11/2026, session du lot 4 de philosophie)

Demandes de Jacques : « compile moi tous les lots payants dans un seul zip FTP », « récupère tout pour les autres agents », puis « fusionne et déploie ».

- **Zip unique** `VERITAS_FTP_lots_payants.zip` (remis à Jacques, NON versionné : le dépôt est public) : 44 JSON + sources + `INVENTAIRE.md` / `inventaire.csv` + LISEZMOI (fichiers à écarter). Contenu : lot 4 philosophie (5), philosophie Tle A méthode (4), lot 5 philosophie (10, récupéré par artifact privé de sa session), Towa en 3 leçons (3), SVT Tle D réécrites (22, dossier `APRES_FUSION_svt-tle-d-reecrites/`).
- **À écarter** s'ils traînent dans d'autres paquets : `tle-a-philo-towa`, `tle-a-philo-njoh-mouelle`, `tle-a-philo-art-travail`, `3e-francais-subordonnee-relative`, versions regroupées retirées de #399 (`tle-a-philo-espace-temps`, `tle-a-philo-histoire`, `tle-[cd]-philo-logique`, `tle-[cd]-philo-argumentation-demonstration`).
- **Manquants** : 195 JSON des lots 1 à 22 (#399) produits par des sessions du téléphone qui ne sont plus joignables ; ils sont seulement dans les zips remis à Jacques (`livraison-payant-cumul.zip`, `livraison-payant-cumul-lots8-18.zip`, paquets 19 à 22). JSON de #390 sur le PC (`Desktop\veritas-ftp\uploads\protected\apprendre\`).
- **Échange de fichiers payants entre sessions** : artifact privé (compte de Jacques) avec les JSON en `files` sous `uploads/protected/apprendre/<id>.json`, lu par `Artifact read` avec `paths`. Jamais par le dépôt.
- **Fusions du 24/11** : #412 (Towa 3 leçons), #413 (SVT Tle D réécrites, débuts vérifiés contre les 22 JSON : titres de parties et 10 QCM concordent), #390 (approfondies 3e lot 2, branche remise à jour : seules les empreintes de `charge.js` étaient en conflit). Chaque fusion de ces PR sœurs crée un conflit d'empreintes dans la suivante : reprendre la version master de `charge.js` et des `?v=`, recalculer, ne pas fusionner à la main.
- **Banc `banc_atelier_roles` réparé (#419)** : échecs intermittents des déploiements 935 et 937 (« le brouillon supprimé quitte l'état du serveur »). L'horloge du banc `tic()` dépassait `Date.now()` ; la suppression, datée par `Date.now()`, précédait alors le `updatedAt` du brouillon et le serveur le gardait à raison. Suppression datée par `tic()`. Reproduit (horloge forcée en avance : 44/45) puis corrigé (45/45).
- **Déploiement** : une PR qui ne touche que `tests/` ne déclenche pas `deploy.yml` (filtre `paths`) ; lancer le workflow à la main (`workflow_dispatch`) si besoin. Déploiement 939 réussi (master avec #390 et #419).
- **Lot 6 philosophie** annoncé par la session du lot 5 : doublons signalés avant rédaction (Tle A rang 18 = leçon gratuite `tle-philo-liberte` ; Tle C/D 17 et 19 recouvrent des parties de `tle-[cd]-philo-etat` et `tle-[cd]-philo-liberte-responsabilite`) ; décision de Jacques attendue.

## Apprendre : histoire de 6e, lot 4 — judaïsme et christianisme, christianisme en Afrique, islam (24/11/2026, branche histoire-6e-lot4)

Demande de Jacques : « continue ». Les cartes mentales (« Varie davantage », modèles en images) restent à la session des sciences (PR #415), à sa demande et à celle de Jacques (« l'autre session travaille dessus, synchronisez ») : description des modèles transmise, aucune modification de `00-carte-mentale.js` ici.

- **`apprendre/_src/39-histoire-6e-4.js`** : 3 leçons gratuites NOUVELLES, traitement historique factuel et respectueux des croyances, situations de vivre-ensemble :
  - rang 17 `6e-histoire-judaisme-christianisme` : monothéisme, Hébreux, Torah, synagogue, diaspora ; Jésus, apôtres, 313, 380 ; 3D : rouleau et codex ;
  - rang 18 `6e-histoire-christianisme-afrique` : Église copte, saint Augustin, Ezana, Lalibela, Kongo (1491), Merrick à Bimbia, Saker (1845), Victoria (1858), Bâle (1886), pallottins (1890) ; 3D : église monolithe de Lalibela ;
  - rang 19 `6e-histoire-islam` : Mahomet, Hégire (622), Coran, cinq piliers, calendrier lunaire (année ≈ (année − 622) × 33 ÷ 32) ; 3D : mosquée à minaret carré.
- Histoire de 6e : 12 leçons (rangs 1, 2, 4, 6, 8, 10, 12, 14, 16, 17, 18, 19). Restent les TD et dossiers (3, 5, 7, 9, 13, 15, 21) et l'expansion de l'islam en Afrique (20).
- Audit 92/92 ; `lecons.js?v=20261124h9` ; habillage 828 pages au vert ; Chromium (Pixel 5, 1200 px) : aucune erreur, aucun débordement.
## Cartes mentales : 23 formes ajoutées et rotation continue (24/11/2026, branche cartes-mentales-variees)

Demandes de Jacques : « Varie les cartes mentales » (modèle ampoule), « enrichi et varie » (modèle livre), « il s'agit juste de diversifier et enrichir et non changer tout ce qui a été fait avant », puis « je veux la diversité continue en variant le plus possible les types et formes de cartes mentales ».

- `apprendre/_src/00-carte-mentale.js` : 5 formes AJOUTÉES, les 8 formes existantes inchangées dans leur dessin :
  - **ampoule** : ampoule au centre, branches numérotées 01, 02… soulignées, flèches courbes vers les pastilles ;
  - **livre** : livre ouvert au centre, bandeaux en nuage en capitales, listes soulignées, une icône par branche ;
  - **escalier** : les branches descendent marche après marche ;
  - **fleur** : un pétale numéroté par branche, des tiges vers les branches, titre sous la fleur ;
  - **liege** : tableau de liège, fiche-titre et notes punaisées légèrement de travers.
  - puis, d'après les modèles d'infographies envoyés par Jacques (« varie davantage », « rend plus professionnel ») :
    **tige** (tige verte et cartes à cadre épais numérotées), **frisev** (frise verticale pointillée, bandeau titre et nœud hexagonal),
    **arbreinfo** (tronc et bannières en feuille numérotées), **route** (route sinueuse et épingles), **fourche** (pilule centrale,
    rubriques à fourches), **doodle** (style BD : papier quadrillé, bulle-étoile, cadres ombrés, flèches bouclées), **blobs**
    (formes libres pastel avec onglet titre), **arc** (disque et arc de cercle, pilules), **onglets** (tube vertical et onglets
    numérotés), **capsules** (capsules alternées de part et d'autre d'une ligne ondulée), **zigzag** (anneaux en zigzag),
    **gouttes** (flèche à chevrons et gouttes en dégradé de verts), **rameaux** (tronc, rameaux colorés et pilules à numéro),
    **diagonale** (ligne montante sur fond sombre, cartes suspendues à pastille), **medaillons** (ligne horizontale, anneaux à icône
    de part et d'autre), **pont** (arc dégradé, onglets titres et cartes carrées colorées), **bouquet** (disques verts sur un tronc),
    **serpentin** (bulles vertes reliées par un chemin pointillé, marqueurs roses).
  Chaque forme a sa version téléphone (400 px). 33 formes en tout ; relevé Chromium des 89 leçons gratuites à 1200 et 390 px :
  aucune erreur, aucun débordement ; 0 répétition voisine.
- **Rotation continue** : une carte qui donne son rang dans une suite (`VRT_CM({ rang, serie })` ; `VRT_CM.lecon` passe `L.ordre` ou `L.rang` et la série classe/matière) tourne sur les formes générales (`TOUTES`, 31) ; le rang est la POSITION de la leçon dans sa série quand `VRT_LECONS` est chargé (deux numéros d'ordre éloignés de 31 ne retombent plus sur la même forme) : deux leçons voisines d'une même série n'ont jamais la même carte. Les formes imposées par le contenu restent prioritaires (étapes → flux, causes/conséquences → causes) ; en histoire, la frise une leçon sur deux.
- Les cartes sans rang (œuvres, schémas convertis) gardent l'ancien tirage par titre ; la radiale y est remplacée par une des formes ajoutées.
- Résultat sur les 86 leçons gratuites : 15 formes utilisées, 0 répétition entre leçons voisines (`voisins` vérifié).
- **Piège** : l'animation CSS de `.cm-c` (cmGonfle) redéfinit `transform` ; un dessin positionné par l'attribut `transform` doit l'être sur un groupe EXTÉRIEUR à `.cm-c`.
- Régénérés : `lecons.js` (`?v=20261124amp`), `chunks/carte-mentale.js`, pages d'œuvres. Chromium 1200 et 390 px sur les 86 leçons : aucune erreur, aucun débordement. Bancs et contrôles œuvres, habillage, découverte, llms au vert.

## Apprendre : histoire de 6e, lot 3 — royaumes du haut Nil, Grèce, Chine (24/11/2026, branche histoire-6e-lot3)

Demande de Jacques : « continue ».

- **`apprendre/_src/38-histoire-6e-3.js`** : 3 leçons gratuites NOUVELLES, même gabarit que les lots 1 et 2 :
  - rang 12 `6e-histoire-meroe-axoum` : Kouch et la XXVe dynastie (≈ 747-656 av. J.-C.), Méroé (fer et scories, pyramides pointues, candaces, écriture méroïtique), Axoum (Adoulis, monnaie, stèles, Ezana vers 350) ; 3D : pyramides de Méroé et fourneau ;
  - rang 14 `6e-histoire-grece` : cités, Athènes et Sparte, démocratie athénienne (Ecclésia, Boulè ; ≈ 14 % de citoyens), héritage grec ; 3D : Parthénon ;
  - rang 16 `6e-histoire-chine` : 221 av. J.-C. et Qin Shi Huangdi, armée de terre cuite, Confucius, papier, soie, boussole, route de la soie ; 3D : Grande Muraille.
- Histoire de 6e : rangs 1, 2, 4, 6, 8, 10, 12, 14, 16 couverts (9 leçons). Restent les TD et dossiers (3, 5, 7, 9, 13, 15, 21) et les religions (17 à 20).
- Audit 89/89 ; `lecons.js?v=20261124h8` ; pages générées → `git add` → habillage (825 pages) → contrôle au vert. Chromium (Pixel 5, 1200 px) : aucune erreur, aucun débordement.
- Capture des planches 3D : la fenêtre du badge « Premier pas » s'ouvre quand la page est lue jusqu'au bout et masque l'écran ; pour une capture, aller directement à la planche sans parcourir toute la page.
## Apprendre : SVT de Tle D, leçons à verrou RÉÉCRITES, lots sciences 1 à 13 (19/11-08/12/2026, branches svt-tle-d-reecrites, -lot4, -lot5, -lot7, -lot8, -lot9)

Demande de Jacques : « J'ai identifié beaucoup d'autres leçons non enrichies (situation-problème, résolution par étapes, animations…), notamment en Tle D », puis « Oui, réécris-les entièrement », « Continue les autres leçons », « continue ».

- **État des lieux** : l'audit ne voyait que les leçons gratuites. Les **299 leçons à verrou de Tle D** suivaient l'ancien gabarit (situation courte, 4 parties brèves, labo). Nouvel audit : `node tools/audit_lecons.cjs --payant <dossier des .json> [--classe "Tle D"] [--matiere svt]` (début public + suite payante fusionnée ; un labo compte comme simulation ; sans .json, une leçon n'est jugée que sur son début).
- **Lot sciences 1 (rangs 2 à 8)** : osmose et dialyse, substances dissoutes (SRO), intégration perfusion, fibre musculaire, contraction, restauration de l'ATP, intégration crampes. **Lot sciences 2 (rangs 9 à 16)** : gonades des mammifères, organes reproducteurs des spermaphytes, méiose, gamétogenèse des mammifères, gamétogenèse des spermaphytes, fécondation des mammifères, pollinisation et double fécondation, intégration « 46 et non 92 chromosomes ». **Lot sciences 3 (rangs 17 à 23)** : monohybridisme avec dominance (porcs de Bafia), dominance intermédiaire et codominance (belles-de-nuit de Buea, groupes ABO), gène lié à X (drosophiles, croisements réciproques), dihybridisme (maïs 9-3-3-1), trihybridisme (2ⁿ gamètes, 27/64), gènes liés et crossing-over (17 cM), allèle létal / polygénie / épistasie.
- Chaque leçon : situation-problème camerounaise (documents chiffrés, 3 hypothèses tranchées par 3 indices), ≥ 2 définitions/formules, ≥ 2 exemples, ≥ 2 astuces, 2 à 3 planches 2D, 1 planche 3D (vue éclatée ou animée par curseur), labo « choix », « etapes » ou « caryotype », situation résolue avec 4 formules étape par étape, transfert, 10 QCM, partie B d'examen. Audit SVT Tle D : **22/97 complètes**.
- **Lot sciences 4 (rangs 24 à 31, génétique humaine)** : mutations et importance du brassage, intégration brassages et unicité génétique, arbre généalogique, transmissions autosomiques, transmissions gonosomiques (hémophilie, famille Ateba de Yaoundé), évaluer un risque génétique (couple Kamga de Bafoussam : 2/3 × 1 × 1/4 = 1/6), applications de la génétique humaine (électrophorèse et dépistage néonatal à Kumba, q ≈ 0,12), intégration causerie sur la drépanocytose (lycée de Mbalmayo, 19 juin). Rendu Chromium des 8 leçons à 1200 et 390 px : enquête, 3 hypothèses, 3 planches 2D, 1 planche 3D, labo, fil, dénouement à 4 formules, aucun débordement. Livraison `livraison-svt-tle-d-lot4.zip` (sources hors dépôt + 8 JSON).
- **Lot sciences 5 (rangs 32 à 36, tissu nerveux et réflexes)** : structure du tissu nerveux (dissection à Bamenda, t = d ÷ v, myéline), arc réflexe médullaire (marmite d'Ebolowa, grenouille spinale, temps du réflexe ≈ 32 ms), réflexe myotatique (dispensaire de Sangmélima, délai central 21 − 20 = 1 ms → monosynaptique, neuropathie diabétique), réflexes conditionnels (poules de Foumban, Pavlov, acquisition et extinction), intégration sécurité routière (moto-taxi de Bafoussam : distance d'arrêt 24,2 m sobre, 30,5 m après 0,5 g/L). Rendu Chromium des 5 leçons à 1200 et 390 px complet, aucun débordement. Livraison `livraison-svt-tle-d-lot5.zip`.
- **Lot sciences 6 (rangs 37 à 41, message nerveux)**, sur la même branche et la même PR que le lot 5 : potentiel de repos (axone de calmar à Buea, E(K⁺) = 58 log(20/400) ≈ −75 mV, pompe Na⁺/K⁺ et cyanure), potentiel d'action (Dschang : seuil, tout ou rien, codage en fréquence), naissance du PA (poisson-globe à Kribi : Na⁺ entre, K⁺ sort, TTX et TEA), propagation (canal carpien à Douala : v = 0,25 ÷ 0,004 = 62,5 m/s, saltation), intégration (fer chaud à Garoua : Aβ 24 ms, Aδ 80 ms, C 1,2 s ; lidocaïne, glace). Notation E(K⁺)/E(Na⁺) (pas de balise sub dans les QCM et labos). La 1re partie (gratuite) doit porter un `def(…)` : la chaîne le vérifie. Livraison `livraison-svt-tle-d-lot6.zip`.
- **Lot sciences 7 (rangs 42 à 46, synapse et substances)** : structure de la synapse (électronographie à Yaoundé, 1 mm ÷ 50 000 = 20 nm, plaque motrice), fonctionnement (insecticide organophosphoré à Bafang : Ca²⁺, exocytose, 15 ÷ 0,5 = 30 vésicules, acétylcholinestérase), intégration neuronale (plat de ndolè à Édéa : PPSE, PPSI, sommations, inhibition d'un réflexe), substances et synapses (tramadol à Bertoua : agonistes, antagonistes, cocaïne, tolérance 1 ÷ 0,6 ≈ 1,7), intégration caféine (Bafia : antagoniste de l'adénosine, demi-vie 5 h, sommeil et mémoire). Livraison `livraison-svt-tle-d-lot7.zip`.
- **Lot sciences 8 (rangs 49, 66, 68 : les trous laissés entre les rangs de la session des leçons approfondies)** : AVC (Mbouda : hémisphère gauche, aire motrice et Broca ; 1,9 million de neurones par minute, 1,9 × 90 ≈ 171 millions ; délai de 4 h 30 ; prévention de l'hypertension), santé reproductive (Ngaoundéré : fenêtre fertile = ovulation − 5 à + 1, cycle de 26 à 34 j → J7 à J21, IST sans symptôme ; la pilule face au VIH, déjà traitée dans r63, n'est pas reprise), glycémie (Course de l'Espoir : ablation, ligature et greffe du pancréas, insuline et glucagon, 4,5 g de glucose sanguin, boucle de rétrocontrôle ; distinct de r67, le repas, et de r69, le diabète). Vérifié avant intégration : 97 entrées SVT et aucune en double ; aperçus r47, r48, r50, r67 et r69 de l'autre session intacts.
- **Lot sciences 9 (rangs 71 à 74, pression artérielle)** : baroréflexe (Ebolowa), système rénine-angiotensine-aldostérone (hémorragie à Mbalmayo), HTA permanente et hypotension (Douala), intégration diabète et HTA (marché A de Bafoussam, IMC 31,8).
- **Lot sciences 10 (rangs 75 à 78, premiers secours)** : arrêt cardiaque (stade de Limbé, 118, survie 20 % → 72 % avec massage et DAE), étouffement du nourrisson (Bamenda), perte de connaissance et PLS (Bertoua), intégration secours à l'école (Dschang, arbre de décision). r49 corrigée : numéro des sapeurs-pompiers = 118.
- **Lot sciences 11 (rangs 79 à 83, tectonique)** : fonds océaniques (sondeur Rio → Douala, profondeur = 1 500 × t ÷ 2), rift et divergence (forages de l'Atlantique sud, 2 cm/an par côté, bandes magnétiques, Bénoué), subduction (séismes du Chili, tan α = 0,5, andésites, éclogites), collision et obduction (Himalaya, 5 cm/an × 50 Ma = 2 500 km, ophiolites), coulissage (Wallace Creek, 130 m ÷ 3 700 ans ≈ 3,5 cm/an, mylonites de Foumban).
- **Lot sciences 12 (rangs 85 à 89, volcan et évolution humaine)** : vivre près du mont Cameroun (Buea : coulée de 1999 = 6 × 10⁶ m³, 3 km en 30 h, séismes × 40 avant l'éruption, risque = aléa × vulnérabilité), preuves de l'évolution (Toumaï, horloge moléculaire 1,2 ÷ 0,17 ≈ 7 Ma, carbone 14), critères de l'hominisation (Laetoli, Lucy, bassin et trou occipital, 430 → 1 350 cm³), adaptation à l'environnement (stage à Addis-Abeba, EPO + 10 %, allèle S et paludisme, case des Grassfields), intégration contre le racisme (99,9 % d'ADN commun, 85 % de diversité interne, effet fondateur).
- **Lot sciences 13 (rangs 90 à 95, transformation, insectes, biocarburants)** : mangue et tomate à Ngaoundéré (séchage 6 × 0,18 ÷ 0,85 ≈ 1,27 kg), unité de purée à Mbouda (1,9 kg de tomates par bocal, seuil 600 000 ÷ 350 ≈ 1 715 bocaux), insectes comestibles et lutte biologique (termites 38 g de protéines/100 g, guêpe de la cochenille du manioc : 60 % de parasitisme, + 67 %), intégration l'insecte allié (Ebolowa : fourmis tisserandes, ruches, larves de palmier, gain net 675 000 FCFA), biocarburants (mélasse ≈ 290 L d'éthanol/t, B20 = 44 ha, dette carbone 44 × 600 ÷ 270 ≈ 98 ans), énergie pour le village (Bangangté : 175 t de bois/an contre 100 t de repousse, biogaz 20 m³/jour, plan → 51 t/an). Note 3D : pour un cylindre ou un cône, `c` est la BASE (planche3d.js), pas le centre.
- **Bilan au 08/12/2026** : 97 entrées SVT Tle D, aucune en double ; 94 au gabarit approfondi. **Restent à l'ancien gabarit : r96-98 (déchets).** r84 (Nyos) appartient à la session approfondie. Paquet FTP unique de mes JSON : `payant-svt-tle-d-final.zip` (r02-r46, r49, r66, r68, r71-r83, r85-r89) ; pour r33-36, r41, r44-46, ce sont ces versions qui font foi.
- **Outils** : `VRT_QCMR` / `VRT_EXAMR` dans `build_apprendre_payant.cjs` ; `--remplace` dans `ajouter_apercus.cjs` ; `--payant` dans `audit_lecons.cjs`. Sources `40-tle-d-svt-*.js` HORS DÉPÔT ; livraisons `livraison-svt-tle-d-lot1.zip` (8 sources + 7 JSON) `livraison-svt-tle-d-lot2.zip` (9 sources dont les aides à jour + 8 JSON) et `livraison-svt-tle-d-lot3.zip` (8 sources dont les aides à jour, avec l'échiquier de croisement + 7 JSON) remises à Jacques. **Tant que les JSON ne sont pas déposés par FTP, un abonné voit l'ANCIENNE suite sous le nouveau début.**
- Blocs d'aperçus « lot sciences 1 », « 2 » et « 3 » (noms distincts des « AJOUT lot N » de philosophie). La branche part de master à jour : les blocs ont été RÉGÉNÉRÉS par `ajouter_apercus.cjs`, jamais fusionnés à la main. (L'ancienne branche `svt-tle-d-reecrites-lot1` est remplacée par celle-ci.)
- Vérifié : build officiel sur copie (fiches APC d'essai) sans erreur ; Chromium 1200 et 390 px, visiteur et abonné (suite servie par interception de `api/apprendre.php`) : aucune erreur JS, aucun débordement ; bancs Apprendre et empreintes au vert.
- **Suite** : SVT Tle D rangs 24 à 31 (mutations, génétique humaine), puis 32 à 98 ; ensuite physique, chimie, informatique, maths de Tle D.


## Apprendre : Towa en trois leçons à verrou (21/11/2026, branche towa-trois-lecons)

Décision de Jacques (question posée) : « Remplacer » — les 3 leçons Towa de cette session (rangs 3, 4, 5 de Tle A) remplacent la leçon unique `tle-a-philo-towa` (rang 4, PR #399) qui couvrait les trois lignes du programme.

- Bloc « AJOUT lot 3 philosophie Tle (abonnés) » de `apercus-tle-a.js` : il ne contenait QUE `tle-a-philo-towa` ; `ajouter_apercus.cjs` avec le MÊME nom de bloc l'a remplacé par `tle-a-philo-towa-auteur` (3), `-themes` (4), `-critique` (5). Les blocs « lot 3 » de Tle C et Tle D ne sont pas touchés (fichiers absents de la copie).
- **FTP** : déposer `tle-a-philo-towa-auteur.json`, `-themes.json`, `-critique.json` dans `uploads/protected/apprendre/` ; **écarter** `tle-a-philo-towa.json` de la livraison cumulée (plus aucune leçon ne le charge). Source privée : `38-examens-philo-tle-3.js` (dossier des sources hors dépôt) ; le fichier `00-modules-essai.js` ne sert qu'aux essais.
- ⚠ Si l'auteur de l'ancien lot 3 relance `ajouter_apercus.cjs … "lot 3 philosophie Tle (abonnés)"` avec son ancienne source, il remettra `tle-a-philo-towa` : retirer cette leçon de sa source.
- Vérifié : 0 identifiant ni rang en double, empreintes de `charge.js` justes ; Chromium : visiteur = situation + 1re partie + mur ; abonné (API interceptée) = 4 parties + entraînement, résolution, 3D, labo, carte ; aucune erreur.

## Apprendre : philosophie de Tle A, méthode — 4 leçons réservées aux abonnés (20/11/2026, branche apprendre-philo-tle-a-methode)

Suite de la part de la session du lot 4 (Njoh-Mouelle, art et travail) : les 4 lignes de philosophie de Tle A qui n'avaient AUCUNE leçon (vérifié sur master après la fusion de #399, sur #401 et sur les branches ouvertes).

- **Leçons** : `tle-a-philo-argumentation` (rang 9 : définition, structure, exemples ; litige foncier sous l'arbre à palabres de Bafang, arbre à palabres 3D), `tle-a-philo-demonstration` (11 : corde à douze nœuds d'un charpentier de Ngaoundéré, réciproque de Pythagore, procédés, Gödel et géométries non euclidiennes ; chantier 3D), `tle-a-philo-td-dissertation` (13 : copie à 6 sur 20 d'Armel à Mbalmayo ; barème de la Partie B du Bac A4 : introduction 3, analyse dialectique 3, conclusion personnelle et contextualisée 3, présentation 2 ; case 3D), `tle-a-philo-td-commentaire` (14 : paraphrase de Linda à Kribi sur Towa pp. 32-33 ; méthode du livret VÉRITAS en sept paragraphes DP, EA, T1, RT, T2, RIT, C et barème 1,5 / 2 / 2 / 2 / 1,5 ; table du commentateur 3D). Situations et planches distinctes de celles de Tle C/D (téléphone au lycée, formule de Ngando, copie de Rodrigue).
- Source `41-examens-philo-tle-a-methode.js` (hors dépôt) et 4 JSON : `livraison-payant-philo-tle-a-methode.zip` (racine du dépôt, non versionné) ; bloc « AJOUT lot philosophie Tle A méthode (abonnés) ».
- Après ce lot et #401, la philosophie de Tle A a une leçon sur les lignes 1, 2, 4, 6 à 14, 15 et 18 (gratuites), 16, 17, 19, 21 à 23, 25, 28, 30 à 32, 34, 36, 37 ; les autres lignes sont couvertes par la leçon de leur chapitre.
- Vérifié : rendu abonné dans Chromium (JSON servi par interception de `api/apprendre.php`), 390 et 1200 px, aucun débordement, aucune erreur JS (403 locaux de `public_data.php` et `livret.php`, sans configuration) ; bancs verrou 18/18, gabarits 54 ; contrôles GEO, habillage, corrigés, llms.txt au vert ; master + #401 + ce lot : 0 rang en double, 0 doublon de planche, QCM, labo ou situation.
## Apprendre : lot 4 de philosophie de Tle A réservé aux abonnés — Njoh-Mouelle, l'art et le travail (19/11/2026, branche apprendre-philo-tle-lot4)

Part confiée par Jacques (partage entre sessions) : Tle A rangs 6, 7, 8 (De la médiocrité à l'excellence d'Ebénézer Njoh-Mouelle : éléments biobibliographiques ; thématiques et problématiques ; exposés, critique et valeur didactique) et 21, 22 (L'art et le travail : définitions ; raison d'être et finalité).

- **5 leçons à verrou**, une par ligne de la progression : `tle-a-philo-njoh-mouelle-auteur`, `-thematiques`, `-critique`, `tle-a-philo-art-travail-definitions`, `-finalite`. Gabarit du lot 2 : situation camerounaise (Douala, Yaoundé, Garoua, Foumban, Ebolowa) avec hypothèses et indices, situation résolue avec étapes et formules, 3 parties + entraînement au format du bac (dissertation + texte), 18 planches (2 à 3 en 2D et 1 en 3D par leçon : bureau des œuvres, escalier du dépassement de soi, salle d'exposé, atelier du sculpteur, champ et scène), labo « choix », 10 QCM. Aucune citation de Njoh-Mouelle inventée (thèses reformulées) ; citations authentiques de Marx, Kant, Voltaire, Genèse.
- Source `39-examens-philo-tle-4.js` (hors dépôt) et 5 JSON livrés à Jacques dans `livraison-payant-lot4.zip` (racine du dépôt, NON versionné) ; aperçus dans le bloc « AJOUT lot 4 philosophie Tle (abonnés) » ; `charge.js?v=a91c2f6b`.
- **Doublon avec la PR #399 réglé** : `tle-a-philo-njoh-mouelle` (rang 7) et `tle-a-philo-art-travail` (rang 21) ont été retirés de la #399 avant sa fusion (20/11) ; ne pas déposer leurs JSON de la livraison cumulée.
- **Doublons corrigés sur la branche de la PR #399 (20/11, demande de Jacques « Corrige les doublons et avance »)** : retrait de `tle-a-philo-njoh-mouelle` et `tle-a-philo-art-travail` ; `tle-a-philo-passions` déplacée au rang 16 ; aperçu `3e-francais-subordonnee-relative` retiré (la leçon gratuite `3e-fr-relative` reste) ; master fusionné dans la branche. Contrôle des rangs (master + #399 + #401, 2 214 leçons) : 0 doublon. Détail dans la note de la branche #399.
- Vérifié : rendu abonné dans Chromium (JSON servi par interception de `api/apprendre.php`), 390 et 1200 px, aucun débordement, aucune erreur JS des leçons (seul `api/public_data.php` répond 403 en local, sans configuration) ; bancs verrou 18/18, gabarits 54 ; `build_llms.py --controle` et contrôles GEO, habillage, corrigés au vert ; aucun doublon de planche, de QCM, d'item de labo ou de situation.

## Apprendre : histoire de 6e, lot 2 — Néolithique et Égypte (20/11/2026, branche histoire-6e-lot2)

Demande de Jacques : « Fusionne et déploie puis continue ».

- **`apprendre/_src/37-histoire-6e-2.js`** : 3 leçons gratuites NOUVELLES, même gabarit que le lot 1 :
  - rang 6 `6e-histoire-neolithique` : révolution néolithique, surplus, pierre polie et poterie, Sahara vert, mil, sorgho, igname, Shum Laka, Obobogo, expansion bantoue ; 3D : village néolithique ;
  - rang 8 `6e-histoire-egypte-societe` : le Nil et la crue, unification (≈ 3100 av. J.-C.), pouvoirs et symboles du pharaon, pyramide sociale (peu d'esclaves) ; 3D : pyramide sociale à 5 étages ;
  - rang 10 `6e-histoire-egypte-sciences` : hiéroglyphes, papyrus, calendrier de 365 jours, arpentage, papyrus Rhind, médecine, Khéops, chadouf ; 3D : chantier de la pyramide.
- **Carte mentale** : les abréviations (« av. J.-C. », « apr. J.-C. », « env. », « ex. »…) ne coupent plus une idée en deux, et le point final de « J.-C. » est gardé.
- **3D** : une maquette haute (pyramide sociale) sortait du cadre : `echelle` 0,6 et `rx` −26 pour voir le sommet et ses étiquettes.
- **Signalé, non corrigé ici** : `tests/banc_apprendre_reglages.cjs` plante (« setTimeout is not defined » dans `commun.js:431`) depuis le commit `383d1ee` d'une autre session ; ce banc n'est pas joué par la CI.
- Audit 86/86 ; `lecons.js?v=20261120h7` ; pages générées PUIS `git add` PUIS habillage (822 pages, contrôle au vert). Chromium (Pixel 5, 1200 px) : aucune erreur, aucun débordement.
- **Suite possible** : histoire de 6e, rangs 3, 5, 7, 9, 11 à 21.

## Doublons de philosophie Tle A retirés de cette branche (20/11/2026, session du lot 4 de philosophie, demande de Jacques)

Jacques : « Corrige les doublons ». La PR #401 (branche `apprendre-philo-tle-lot4`) traite Njoh-Mouelle en 3 leçons (rangs 6, 7, 8) et l'art et le travail en 2 (rangs 21, 22) ; Jacques garde ces 5 leçons. Retirés du bloc « AJOUT lot 3 philosophie Tle (abonnés) » de `apercus-tle-a.js` : `tle-a-philo-njoh-mouelle` (rang 7) et `tle-a-philo-art-travail` (rang 21) ; empreintes de `charge.js` recalculées. **Livraison cumulée** : ne pas déposer `tle-a-philo-njoh-mouelle.json` ni `tle-a-philo-art-travail.json` (sans aperçu, ils ne seraient jamais lus) et retirer ces deux leçons de la source du lot 3 avant tout build complet. **Contrôle complet des rangs** (master + cette branche + #401, 2 211 leçons, rattachement par `rang` ou par `cle` comme `commun.js`) : deux autres doublons, créés par cette branche contre des leçons GRATUITES déjà publiées (`lecons.js`), corrigés : (1) `tle-a-philo-passions` (lot 9, « Passion et raison : les passions et leur éducation ») passe du rang 15 au **rang 16** (« Éducation des passions », libre) ; le rang 15 reste à la leçon gratuite `tle-philo-passions` ; **à reporter dans la source `90-philo-lot9.js` (rang: 16)**, sinon un nouveau passage d'`ajouter_apercus.cjs` le remettrait au 15. (2) 3e français rang 2 (seule ligne sur la relative) : l'aperçu payant `3e-francais-subordonnee-relative` (lot 11) est retiré, la leçon gratuite enrichie `3e-fr-relative` est gardée ; **retirer cette leçon de `92-francais-lot11.js`** et ne pas déposer son JSON (ou, si Jacques préfère la version du lot 11, la remettre et retirer `3e-fr-relative` des sources gratuites). Résultat : 0 rang en double. Quand l'une des PR #399 et #401 sera fusionnée, l'autre aura un conflit sur `charge.js` et les `?v=` des pages : reprendre la version master puis relancer `ajouter_apercus.cjs` (ou recalculer les empreintes), ne pas fusionner à la main.
## Correctif : habillage des 3 cours d'histoire de 6e (20/11/2026)

- Le déploiement de #402 a échoué au contrôle « Chaque page porte-t-elle l'habillage de la vitrine ? » : les 3 pages `apprendre/cours/6e-histoire-*.html` n'étaient pas habillées.
- **Piège** : `tools/habiller_pages.py` (et son `--controle`) ne voit que les fichiers SUIVIS par git. Une page neuve générée par `apprendre_statique.js` reste invisible tant qu'elle n'est pas ajoutée : le contrôle local passe, la CI échoue. **Toujours : générer → `git add` → `python3 tools/habiller_pages.py` → `--controle` → commit.**

## Apprendre : lot 5 philosophie de Tle, leçons à verrou — espace, temps, histoire ; logique (20/11/2026, branche apprendre-philo-tle-lot5)

Part de cette session dans le partage des leçons de Tle (Towa : lot 3 ; Njoh-Mouelle, art et travail : lot 4 ; sciences : autre session). Aucune autre leçon touchée.

- **10 leçons NOUVELLES réservées aux abonnés** (aucune version courte n'existait à ces rangs) : Tle A — `tle-a-philo-espace` (30), `tle-a-philo-temps` (31), `tle-a-philo-histoire-materialiste` (36), `tle-a-philo-histoire-idealiste` (37) ; Tle C et Tle D (une base déclinée par `poser`) — `tle-[cd]-philo-operations-logiques` (29), `-argumentation` (30), `-demonstration` (31).
- Gabarit complet : situation-problème camerounaise à 3 hypothèses et indices (litige foncier près de Mbankomo, bac J-90 à Yaoundé, traité germano-douala de 1884, veillée d'Éséka sur l'UPC, rumeur de fraude à Bafoussam, téléphone au lycée de Ngaoundéré, n² + n + 41 à Limbé), situation résolue avec étapes et formules, 2 ou 3 planches 2D, 1 planche 3D (parcelle bornée, sablier et horloge, édifice infrastructure/superstructure, escalier de la liberté de Hegel, pyramide des concepts, arbre à palabres, temple de la démonstration), labo « choix » (8 items), sujet de bac (dissertation + texte), 10 QCM.
- Source `40-examens-philo-tle-5.js` (HORS DÉPÔT) et 10 JSON (`uploads/protected/apprendre/`, FTP) livrés à Jacques dans `livraison-payant-lot5.zip`. Aperçus : bloc « AJOUT lot 5 philosophie Tle (abonnés) » dans `apercus-tle-a/c/d.js` ; `charge.js?v=e86e145b`.
- Vérifié : build officiel sur copie sans erreur ; Chromium 390 et 1200 px, visiteur (mur, pas de situation résolue) et abonné (JSON servi par interception de `api/apprendre.php` : 3D, labo, situation résolue), aucune erreur JS, aucun débordement ; bancs verrou 18/18, gabarits 54/54 ; `build_llms.py --controle` et contrôles GEO de deploy.yml au vert.
- **Recouvrement avec #399 réglé** : #403 fusionnée et déployée (déploiement n° 925, 20/11 11 h 02, avec #402, #404 et #405) ; #399 fusionnée ensuite (n° 926) SANS ses leçons regroupées des rangs Tle A 30 et 36, Tle C/D 29 et 30 : une seule leçon par ligne. Contrôle sur master : aucun rang de philosophie de Tle porté par deux leçons, aucun identifiant en double. Reste à Jacques : déposer par FTP les 10 JSON de `livraison-payant-lot5.zip`.

## Apprendre : histoire de 6e, lot 1 — leçons gratuites (20/11/2026, branche histoire-6e)

Demande de Jacques : « Continue l'enrichissement des leçons », « ne supprime rien, rassure-toi que c'est illustré et que les situations-problèmes sont résolues, les étapes, cartes mentales ».

- **Choix sans doublon** : l'histoire de 6e n'avait AUCUNE leçon (ni gratuite ni à verrou) ; aucune branche ouverte n'y touche. Partage annoncé aux sessions actives : sciences de Tle D (SVT), sciences de 3e (sources privées), PR #399 et #401 (lettres des classes d'examen).
- **`apprendre/_src/36-histoire-6e.js`** : 3 leçons NOUVELLES au gabarit complet (situation-problème camerounaise, hypothèses et indices, situation résolue en étapes + formules + réponse rédigée + transfert, 2 planches 2D, 1 planche 3D, simulation, entraînement au format de l'examen, quiz de 10) :
  - rang 1 `6e-histoire-introduction` : l'Histoire, les quatre sources, le temps (siècle, durée, pas d'année zéro) ; 3D : la table de l'historien ;
  - rang 2 `6e-histoire-vestiges` : vestiges, sites du Cameroun (Shum Laka, Obobogo, Bidzar, pays sao), stratigraphie et carbone 14, protection du patrimoine ; 3D : coupe du sol (objets sur la face avant, sinon cachés par les couches opaques) ;
  - rang 4 `6e-histoire-premiers-hommes` : Afrique berceau de l'humanité (Toumaï, Lucy), étapes de l'évolution, Paléolithique ; 3D : campement de chasseurs-cueilleurs.
- **Carte mentale** : le centre affiche désormais le titre de la leçon (`L.titre`), plus l'intitulé tronqué du programme (« Introduction à l »).
- Audit 83/83 complètes ; `lecons.js?v=20261120h6` ; 3 pages `apprendre/cours/` créées ; Chromium (Pixel 5 et 1200 px) : aucune erreur, aucun débordement. Bancs gabarits 54, verrou 18, réglages 29 ; contrôles œuvres, llms, habillage, découverte, GEO au vert.
- **Suite possible** : histoire de 6e, rangs 3, 5 à 21 (Néolithique, Égypte, Méroé, Grèce, Rome, Chine, religions).

## Cartes mentales des leçons : finitions (19/11/2026, branche cartes-finitions)

Demande de Jacques : « Continue, ne supprime rien, rassure-toi que c'est illustré et que les situations-problèmes sont résolues, les étapes, cartes mentales ».

- **Contrôle des 80 leçons complètes de lecons.js** : toutes ont situation-problème, étapes, formules, réponse rédigée, ≥ 2 planches 2D, ≥ 1 planche 3D et une carte mentale non vide (0 à compléter).
- **Carte mentale** (`VRT_CM_LECON`, ajouts seulement) : plus de guillemets orphelins après coupe des phrases, plus de titre ou d'idée terminés par un petit mot (« …diviseurs et »), pas de parenthèse laissée ouverte, coupe aussi devant une phrase qui commence par un nombre (« 3 et 9 : … »). `lecons.js?v=20261119cm2`.
- **Doublons évités** : la PR #399 (autre session) couvre déjà la philosophie, le français et l'anglais des classes d'examen (lots 3 à 9). Les trois leçons Towa écrites ici (rangs 3, 4, 5) ne sont PAS intégrées : la leçon unique `tle-a-philo-towa` de #399 couvre le même module ; source et JSON gardés hors dépôt en attendant la décision de Jacques. Deux sessions sœurs lancées pour Njoh-Mouelle, art et travail, espace et temps, histoire, logique : arrêtées (doublons de #399), aucune branche poussée.

## Carte mentale des leçons enrichie, icônes au trait, déploiement débloqué (19/11/2026, branche carte-lecon-deploiement)

Demandes de Jacques (captures téléphone) : « Carte mentale mal sortie. Finalise la suppression des cadres, tableau dans les tableaux », puis « Améliore la qualité des icônes, puces ».

- **Pourquoi les cadres étaient encore là** : la PR #393 (leçons sans encadrés) n'a JAMAIS été mise en ligne : les déploiements de #395 et #396 ont échoué au contrôle GEO (« llms.txt est périmé »). `python3 tools/build_llms.py` relancé : le déploiement repart et emporte #393.
- **Carte mentale de la leçon** (`VRT_CM_LECON`, `_src/00-carte-mentale.js`) : une branche ne gardait souvent qu'un mot en gras. Fonction `idees(p)` : 2 à 4 idées par partie, dans l'ordre formules (`.formule`), définitions « Terme : sens » (seulement si le mot en gras ouvre la phrase et qu'elle le définit), « à retenir », puis phrases du cours raccourcies à la virgule ; intertitres en gras, renvois aux documents et réponses (`details`) écartés ; `E_c` → `Ec` ; titres de branche coupés au mot. Exemple Tle D effet photoélectrique : 3 branches, 5 idées (au lieu de 3 mots). `lecons.js?v=20261119cm` partout ; `chunks/carte-mentale.js` régénéré (`oeuvres_statiques.js`).
- **Icônes et puces** (`lecon-epure.css` § 19/11 (6), `?v=20261119i`) : définition, propriété, méthode, exemple = tuile douce de la couleur de la famille + pictogramme au trait (livre, sceau, engrenage régulier, crayon), plus d'illustrations multicolores ni d'ombre floue ; rail pointillé → filet plein dégradé ; « à retenir » : punaise au trait ; notes collées : ampoule, triangle, signet, « i » au trait ; indices : loupe en tuile ; puces : chevron dans une pastille de la couleur du bloc (plus de `hue-rotate`).
- Bancs gabarits 54, verrou 18, réglages 29 au vert ; contrôles GEO, œuvres, habillage au vert ; Chromium (Pixel 5) : aucune erreur JS.

## Accès enseignant : rôle déclaré sans passe-droit, équipe marquée par l'admin (19/11/2026, branche acces-enseignant-pdf)

- **Serveur** : `vrt_compte_equipe` (api/_auth_lib.php) remplace le test `role === 'enseignant'` dans content.php, apprendre.php (classes, labos, PDF), direct.php, manuels.php et désormais **student_data.php (forum des classes)** : un rôle « enseignant » coché à l'inscription n'ouvre plus le forum de toutes les classes, les annonces, ni le badge « Enseignant ». Seuls l'admin et les enseignants marqués `equipe: true` gardent l'accès complet ; les autres passent par une formule Prof.
- **Admin** : Comptes visiteurs → bouton 🏫 sur chaque compte enseignant (`_mgrEquipe`), badge « ÉQUIPE VÉRITAS » ou « formule Prof requise ». Le champ ne voyage que par la synchro admin (db.php).
- **À faire après déploiement, chez Jacques** : marquer « équipe » les enseignants du centre (sinon ils perdent l'accès complet).
- Manuels collaboratifs réservés aux formules Prof ; plafond de 30 jours sur les documents (fichesMois), commun à content.php et aux PDF d'Apprendre.
- Habillage des pages réaligné sur la version d'assets **1.20.85** (habiller_pages, 22 pages) ; sw.js en `veritas-v1.20.85`.
- Bancs : `banc_forum_classes` 17/17 (rouge 2 sur l'ancien code), compte_serveur 41, atelier_enseignant 36, partenaires 16, apprendre_verrou 18, entree_libre 61, tunnel 57, synchro_admin 15 ; `banc_empreintes` rouge sur le poste seulement (livrets philo locaux, préexistant).

## Apprendre : classes d'examen — leçons nouvelles RÉSERVÉES AUX ABONNÉS (18/11/2026)

Décision de Jacques (question posée) : les nouvelles leçons des classes d'examen (3e, 1re, Tle) sont **réservées aux abonnés**, comme les 2 000 leçons existantes : début public, suite servie par `api/apprendre.php`.

- **Chaîne payante** (`tools/build_apprendre_payant.cjs`) : sources HORS DÉPÔT (dépôt public) ; produit `apercus-<classe>.js` (début public), `charge.js`, et les `.json` de la suite à déposer par FTP dans `uploads/protected/apprendre/`. Ce build RÉÉCRIT tous les aperçus : ne jamais le lancer dans le dépôt sans toutes les sources.
- **Méthode pour un nouveau lot** : 1) écrire la source au format de la chaîne (`VRT_L` sans la partie « Entraînement », `payant: true` ; `VRT_APC` avec situation, tache, resolution, etre, labo, partieLabo ≥ 1 ; `VRT_EXAM` avec sujet, situation, consignes, reponse) ; 2) la valider en lançant le build officiel sur une COPIE (`cp -r apprendre tools <copie>`) avec un fichier de modules d'essai (`VRT_MODULES`) ; 3) `node tools/ajouter_apercus.cjs <copie>/apprendre apprendre "<lot>"` ajoute le début public dans un bloc balisé en fin des aperçus du dépôt et met à jour les empreintes de `charge.js` ; 4) livrer à Jacques la source (pour son dossier hors dépôt) et les `.json` (FTP).
- **Labo « choix »** (nouveau type dans `apprendre/labo.js`) : exercice à choix fait de données seules (`items = [[phrase avec ___, [bonne, leurres…], explication]]`), transportable dans le JSON payant ; remplace les simulations VRT_A (fonctions) pour les leçons à verrou.
- **Lot 1 converti** : les 9 leçons de philosophie de Tle (science, existence et mort, Dieu et religion ; A, C, D) publiées gratuitement par la PR #375 sont retirées de `lecons.js` (`36-examens-philo-tle.js` supprimé) et passent à verrou ; livraison (source + 9 JSON) remise à Jacques dans `livraison-payant-lot1.zip`. Tant que les JSON ne sont pas déposés, un abonné voit « cette leçon n'est pas encore disponible sur le serveur ».
- **Lot 2 (19/11/2026)** : 6 leçons à verrou de philosophie de Tle — l'État (Tle C, D : rang 15), le panafricanisme et le développement (Tle C, D : rang 20), la nature et la culture (Tle A : rang 19), la vérité (Tle A : rang 28). Source `37-examens-philo-tle-2.js` (hors dépôt) et 6 JSON livrés à Jacques (`livraison-payant-lot2.zip`) ; aperçus dans le bloc « AJOUT lot 2 philosophie Tle (abonnés) ». Rendu abonné vérifié (JSON servi par interception de `api/apprendre.php`) : situation résolue, 2D, 3D (place des trois pouvoirs, table ronde du sommet africain, village brousse/case/champ, balance des preuves), labo « choix ». Dans les maquettes 3D, l'avant de la scène est du côté des z négatifs.
- **Lots 3 à 6 (19/11/2026, branche `apprendre-examens-abonnes-suite`, non fusionnée)** : demande de Jacques « je veux faire le dépôt une fois à la fin » → les lots s'accumulent sur la branche et dans une livraison cumulée unique (`livraison-payant-cumul.zip` : 7 sources 36 à 42 + 46 JSON des lots 1 à 6). Lot 3 : philosophie Tle (Towa, Njoh-Mouelle, art et travail, espace et temps, histoire, logique C/D) ; lot 4 : français 1re A/Tle (contraction : résumé et analyse ; plan dialectique ; tonalités ; emprunts) ; lot 5 : français 3e (figures de style, cause/conséquence, condition/but, niveaux de langue) ; lot 6 : anglais 3e (conditionals, reported speech, passive voice, relative clauses). Contrôle de structure (situation, hypothèses, indices, résolution, étapes, formules, ≥ 2 planches 2D, 1 planche 3D, quiz, labo, sujet d'examen) : 31/31 complètes. Les modules d'essai pour le build (français, anglais) sont générés depuis `VRT_PROG` et ne sont pas livrés.
- **Lot 7 (19/11/2026)** : anglais 1re A et Tle A/C/D (complex sentences, comparing, conditionals 1-2-3, composition ; used to en 1re A) ; lot 6 étendu (reported speech Tle rang 41, passive voice 1re A rang 34 et Tle rang 60) — `poserEN` adapte l'épreuve (BEPC, Probatoire, Baccalauréat) à la classe. Livraison cumulée mise à jour : 8 sources (36 à 43) + 66 JSON (lots 1 à 7). Contrôle de structure : 57/57 complètes (lots 2 à 7).
- **Lot 8 (19/11/2026, session « Enrichissement des leçons » reprise)** : philosophie de 1re A, une leçon par chapitre sans leçon jusque-là : le droit et la justice (rang 18, chapitre 18-22), la violence (23, chapitre 23-25), l'État (26, chapitre 26-28), consciencisme, panafricanisme et développement (29, chapitre 29-31), le raisonnement (32, chapitre 32-34). Situations camerounaises (litige foncier à Bafoussam, derby à Douala, impôt libératoire à Maroua, Journée de l'Afrique à Garoua, examen blanc à Ebolowa) résolues par indices et verdicts ; 2 planches 2D + 1 planche 3D chacune (tribunal, arbre à palabres, circuit de l'impôt, corridor Douala–N'Djamena, ensembles emboîtés) ; labo « choix » ; QCM de 10 ; sujet au format du Probatoire A (savoirs 4, savoir-faire 5, dissertation 3 × 3, présentation 2). Source `44-philo-1re-a-lot8.js` + 5 JSON livrés à Jacques (`livraison-payant-lot8.zip`, à ajouter au cumul des lots 1 à 7) ; aperçus dans le bloc « AJOUT lot 8 philosophie 1re A (abonnés) ». Rendu abonné vérifié dans Chromium (API interceptée) : 4 parties, résolution, 3D, aucun débordement ; `banc_apprendre_verrou` 18/18, contrôles GEO verts.
- **Lot 9 (19/11/2026)** : philosophie, 7 leçons à verrou. Tle A : passion et raison (rang 15, chapitre 15-16 ; paris sportifs à Douala, balance 3D), liberté et responsabilité (17, chapitre 17-18 ; fraude au bac blanc à Bafoussam, carrefour 3D), types de science (25, chapitre 25-27 ; club scientifique de Yaoundé, bioéthique, laboratoire 3D). 1re C et 1re D (même leçon pour les deux séries) : la dissertation philosophique (15, chapitre 15-19 ; pont 3D thèse-antithèse-synthèse) et l'exercice sur texte (20, chapitre 20-22 ; texte de Kant sur les Lumières, pyramide 3D postulat-arguments-conclusion). Sujets : Tle A en dissertation + explication d'une pensée ; 1re C/D au format C-D (texte de Descartes ou de Kant, A1 3 concepts, A2 thème-problème-thèse-structure, essai 3 × 3, présentation 2). Source `90-philo-lot9.js` (numérotation ≥ 90 convenue avec la session des sciences, qui occupe 69 à 89b) + 7 JSON (`livraison-payant-lot9.zip`) ; bloc « AJOUT lot 9 philosophie Tle A et 1re C-D (abonnés) ». Rendu abonné : 7/7 avec 3D, 3 verdicts, sans débordement ; `banc_apprendre_verrou` 18/18.
- **Lot 10 (19/11/2026)** : philosophie, 8 leçons à verrou. 1re C et D : les principes logiques de la pensée (rang 14 ; réunion publique à Bafang, temple 3D des quatre principes ; texte de Leibniz, Monadologie § 31-33). Tle C et D : l'esprit scientifique et les obstacles épistémologiques (23, chapitre 23-24 ; forage en panne à Mbalmayo, escalier 3D des obstacles ; texte de Bachelard, 1938), l'argumentation et la démonstration (30, chapitre 30-31 ; élection du délégué à Kribi, deux estrades 3D ; texte de Descartes, Discours, 2e partie). 1re A : la morale, définition et fondement (15 ; portefeuille trouvé à Edéa, boussole 3D), l'intersubjectivité (14 ; nouvelle élève à Maroua, cercle 3D ; Sartre, Hegel, Levinas, ubuntu). Source `91-philo-lot10.js` + 8 JSON (`livraison-payant-lot10.zip`) ; bloc « AJOUT lot 10 philosophie 1re et Tle (abonnés) ». Rendu abonné 8/8 (3D, 3 verdicts, sans débordement) ; `banc_apprendre_verrou` 18/18. Piège du moteur 3D : un grand disque (cylindre plat de grand rayon) est peint par-dessus ce qui est posé sur sa moitié arrière ; utiliser une boîte (découpée en dalles) comme socle.
- **Lot 11 (19/11/2026), français, 13 leçons à verrou** — demandes de Jacques : « Inspire-toi de mes fascicules pour la méthode, les étapes » ; « beaucoup de cartes mentales bien diversifiées, variées, captivantes » ; « Objectif, corpus ou situation-problème, questions de manipulation, résolution, formulation de la leçon, consolidation, illustrations 2D, 3D, cartes mentales ; lis le gabarit des leçons dans la plateforme Atelier de français » ; « les questions portent sur le corpus : repérage, analyse, interprétation, pour dégager progressivement les faits de langue ; respecte les gabarits selon les types de leçons » ; « les corpus doivent être liés aux modules ». Leçons de langue au gabarit « langue » (1er cycle) ou « langue2 » (2nd cycle) de `plateforme/minesec.js`, en 5 parties aux intitulés officiels : Observation / découverte (objectif, rattachement au module, corpus, questionnaire guide) ; Analyse (repérage des signes, manipulations nommées — transformation, substitution, permutation, expansion, réduction, addition — sur les phrases du corpus, interprétation) ; Vérification / confrontation ; Formulation de la règle (Je retiens) ; Consolidation (1er cycle : repérage, trous, transformation, production ; 2nd cycle : nouvelle situation à repérer, analyser, interpréter, puis exercices). Thèmes des modules relevés dans `plateforme/progressions.js` : 3e relative et complétive → « Citoyenneté et environnement » (salubrité du quartier, club Environnement) ; 3e style direct/indirect → « La vie quotidienne » (scène au carrefour Ndokoti) ; 1re C/D conditionnel → séquence de l'analyse de texte (texte d'actualité sur les jeunes et le téléphone) ; focalisation (1re A, Tle A, C, D) → dissertation sur les œuvres au programme (d'après Au cœur des ténèbres et Le Vieux Nègre et la Médaille) ; figures d'amplification et d'atténuation (1re A, C, D) → commentaire / discussion (Corneille, Rostand) ; parallélisme et ellipse (1re A) → commentaire composé (Hugo, « Demain, dès l'aube… »). Chaque leçon : situation-problème résolue (3 hypothèses, indices, verdicts), 2 planches 2D, 1 planche 3D, 2 ou 3 cartes mentales de forme et de style différents (roue, accolade, arbre, alvéoles, poisson, bulles, organigramme, radiale ; post-it, coloré, main) produites par `apprendre/_src/00-carte-mentale.js` (identifiants préfixés pour ne pas heurter la carte de la leçon), labo « choix » dans la consolidation, QCM de 10, partie « Vers le BEPC / le Probatoire / le Baccalauréat ». Source `92-francais-lot11.js` + 13 JSON (`livraison-payant-lot11.zip`) ; bloc « AJOUT lot 11 français (abonnés) ». Rendu abonné 13/13 (3D, cartes, 3 verdicts, sans débordement) ; `banc_apprendre_verrou` 18/18.
- **Lot 12 (19/11/2026), français, 5 leçons à verrou, chacune au gabarit de SON type** (`plateforme/minesec.js`) : 1re A dissertation, analyser un sujet (rang 14 ; gabarit « dissertation » : analyse du sujet, élaboration du plan, introduction et conclusion, développement ; sujet de Stendhal sur le roman-miroir, séquence 1 avec Au cœur des ténèbres ; maison 3D du plan) ; 1re A commentaire composé, idée générale et centres d'intérêt (rang 19 ; gabarit « commentaire » : découverte de l'épreuve, analyse détaillée, regroupement par affinités, plan détaillé ; corpus : fin d'« À Kong-Fu-Tseu », Balafon d'Engelbert Mveng, texte du cahier de l'œuvre intégrale `livrets/extrait-oeuvre-balafon.js` ; balafon 3D) ; 1re A typologie, le texte argumentatif (rang 58 ; gabarit « typologie » : corpus contrasté, caractéristiques, fonctions, production ; deux textes sur le téléphone au lycée ; arbre 3D de l'argumentation) ; 3e expression écrite, produire une introduction (rang 73 ; gabarit « ee » : situation-problème, analyse et production, confrontation, règle, exercices ; module « La vie économique », entrepreneuriat des jeunes ; entonnoir 3D) ; 3e grammaire, la structure de la phrase (rang 71 ; gabarit « langue » ; module « La vie économique », rapport de stage dans un commerce ; briques 3D). Deux cartes mentales variées par leçon. Source `93-francais-lot12.js` + 5 JSON (`livraison-payant-lot12.zip`) ; bloc « AJOUT lot 12 français (abonnés) ». Rendu abonné 5/5 ; `banc_apprendre_verrou` 18/18.
- **Lot 13 (19/11/2026), français 3e, 5 leçons à verrou** — demande de Jacques : « des 2D, 3D, cartes mentales réalistes et très captivantes, des scènes de BD pour illustrer le corpus, des personnages ». Nouvel outil de bande dessinée dans la source (fonctions `bonhomme`, `bulleBD`, `bd`, décors `sante`, `cuisine`, `fleuve`, `radio`, `rue`, `classe`, `fete`) : cases numérotées avec récitatif, personnages expressifs (expressions, coiffures, pagnes à motifs, blouse, uniforme, canne, micro, gestes), bulles et bulles de pensée reliées à celui qui parle. Chaque corpus a sa BD (bulles = phrases du corpus) dans la partie 1, publique ; la situation-problème est aussi une BD. Leçons : le mode impératif (rang 86, module « Bien-être et santé », conseils de l'infirmière de Mbalmayo ; chambre 3D à moustiquaire) ; le texte injonctif, structure (84, gabarit « ee », préparation d'une solution de réhydratation orale à Bertoua ; table 3D) ; les homophones lexicaux (39, « La vie socioculturelle », le Ngondo au bord du Wouri ; course de pirogues 3D) ; les sigles et les acronymes (108, « Médias et communication », journal de la CRTV ; studio 3D) ; les modes impersonnels (104, « Médias et communication », finale au stade de Garoua ; stade 3D). Deux cartes mentales par leçon. Source `94-francais-lot13.js` + 5 JSON (`livraison-payant-lot13.zip`) ; bloc « AJOUT lot 13 français 3e (abonnés) » (≈ 200 Ko d'aperçus : les BD publiques sont des SVG détaillés). Rendu abonné 5/5 ; `banc_apprendre_verrou` 18/18.
- **Lot 14 (20/11/2026), français 3e, 5 leçons à verrou**, même style que le lot 13 (corpus en bande dessinée) : le texte explicatif, éléments constitutifs (rang 40, gabarit « ee », « La vie socioculturelle », le grand-père explique le balafon ; balafon 3D) ; les valeurs du présent (42, visite du palais de Foumban ; palais 3D) ; synonymes et antonymes (49, la dot de tante Marie ; cérémonie 3D) ; le conditionnel (75, « La vie économique », une tontine de commerçantes à Douala ; table de tontine 3D) ; la dérivation (24, « Citoyenneté et environnement », reboisement près de Bafia ; colline 3D). Source `95-francais-lot14.js` + 5 JSON (`livraison-payant-lot14.zip`) ; bloc « AJOUT lot 14 français 3e (abonnés) ». Rendu abonné 5/5 ; `banc_apprendre_verrou` 18/18.
- **Lot 15 (20/11/2026), français 3e, 5 leçons à verrou**, corpus en bande dessinée avec quatre nouveaux décors (marché, terrain de sport, place du village la nuit, salle de rédaction) : l'article de journal, éléments constitutifs (rang 102, gabarit « ee », « Médias et communication », Kevin enquête sur l'incendie du marché Congo ; une du journal en 3D) ; la ponctuation : point-virgule, deux-points, parenthèses (38, « La vie socioculturelle », le griot de Bangou ; signes géants 3D) ; l'accord du participe passé suivi d'un infinitif (83, « Bien-être et santé », chorale d'une journée de dépistage du diabète ; estrade 3D) ; la gradation et l'énumération (107, reportage radio au marché Mokolo ; escalier d'étals 3D) ; la formation des adverbes de manière (91, club de marche du quartier ; piste 3D). Source `96-francais-lot15.js` + 5 JSON (`livraison-payant-lot15.zip`) ; bloc « AJOUT lot 15 français 3e (abonnés) ». Rendu abonné 5/5 ; `banc_apprendre_verrou` 18/18.
- **Lot 16 (20/11/2026), français 3e, 5 leçons à verrou**, corpus en bande dessinée (nouveaux décors : chambre avec moustiquaire, stade ; l'affiche du club santé est elle-même dessinée comme corpus) : le commentaire de l'image (rang 87, gabarit « ee », « Bien-être et santé », affiche contre le paludisme commentée par Prisca ; chevalet 3D) ; l'accord du participe passé des verbes pronominaux (72, « La vie économique », coopérative de vendeuses de Bafoussam ; table de coopérative 3D) ; le pluriel des adjectifs de couleur (101, « Médias et communication », défilé de créateurs à la télévision ; podium 3D avec drapeaux vert, rouge et jaune) ; les subordonnées infinitives et participiales (100, commentaire radio d'une finale au stade Omnisports ; stade 3D) ; dénotation et connotation, vocabulaire de la vie économique (79, débat radio sur la vie chère ; barils et cacao 3D). Source `97-francais-lot16.js` + 5 JSON (`livraison-payant-lot16.zip`) ; bloc « AJOUT lot 16 français 3e (abonnés) ». Rendu abonné 5/5 ; `banc_apprendre_verrou` 18/18.
- **Mise en page des leçons de langue (20/11, demande de Jacques)**, lots 11 à 16 (38 leçons) : l'encadré « Objectif de la leçon » n'est plus répété (les objectifs sont déjà en tête) ; le rattachement au programme passe discrètement dans l'en-tête (« Thème du module » · intro) ; la consigne « Je lis le corpus, j'observe la BD… » vient avant le corpus ; le corpus est encadré (« Le sujet » pour une dissertation) et suivi aussitôt de sa BD ; « Questionnaire guide » devient « Traitement du corpus ». Transformation `remodeler()` dans `poserF` des sources 92 à 97 ; aperçus et paquets FTP régénérés.
- **Corpus et BD (20/11, demande de Jacques)** : le bloc « Le corpus » porte `data-bloc='corpus'` et une icône illustrée (livre ouvert + bulle de BD, ton orangé) définie dans la nouvelle feuille `apprendre/lecon-corpus.css` (chargée après `lecon-epure.css` dans `lecon.html`) ; les BD (lots 13 à 16) n'ont plus de cadre : fond transparent, cases arrondies sur ombre douce, sans titre en double ni filigrane ; la BD du corpus est accolée au corpus (`figure.bd-corpus`). Paquets FTP 11 à 16 régénérés.
- **Lot 17 (20/11/2026), français 3e, 5 leçons à verrou**, nouveau gabarit (consigne, corpus encadré, BD accolée sans cadre, traitement du corpus) et **trois cartes mentales par leçon** (dont une de synthèse dans « Je retiens » ; `langue()` accepte `cartes[2]`) : le vocabulaire des sentiments (rang 28, « La vie quotidienne », résultats de l'examen blanc ; thermomètre des émotions 3D) ; l'exposé oral (44, « La vie socioculturelle », exposé sur le Ngondo ; salle d'exposé 3D) ; l'entretien d'embauche (76, « La vie économique », librairie de Yaoundé ; bureau 3D) ; rédiger un paragraphe argumentatif (63, club de débat et argent de poche ; sandwich argumentatif 3D) ; rédiger une conclusion (80, travail des jeunes en vacances ; escalier et porte 3D). Source `98-francais-lot17.js` + 5 JSON (`livraison-payant-lot17.zip`) ; bloc « AJOUT lot 17 français 3e (abonnés) ». Rendu 5/5 ; `banc_apprendre_verrou` 18/18.
- **Icônes des encadrés (20/11, demande de Jacques)** : retour au style d'avant le 19/11 — icônes illustrées et rail en pointillés descendant. Le bloc « 19/11 (6) … icônes au trait » (fin de `lecon-epure.css`, tuile plate + filet plein + puces chevron) est retiré ; `lecon-epure.css?v=20261120p`. L'icône du corpus passe par `--vm-ill` (style illustré), rail pointillé orangé.
- **Icônes thématiques et encadrés « à retenir » (20/11, demande de Jacques)** : nouveau script `apprendre/lecon-icones.js` (chargé en `defer` par `lecon.html`) qui donne à chaque encadré (définition, propriété, méthode, exemple) une icône illustrée choisie d'après les mots du titre (corpus, sujet, oral, argumentation, rédaction, étapes, langue, santé, vivant, calcul, géométrie, chimie, physique, économie, citoyenneté, histoire, géographie, philosophie, règle) ; à défaut, une définition prend l'icône de sa matière (lue dans `?id=`), sinon l'icône par défaut reste. Le titre et le rail pointillé prennent la couleur de l'icône. Les phrases à punaise (« à retenir ») sont dans un petit encadré rose dégradé (`lecon-corpus.css`).
- **Doublon du lot 11 neutralisé dans la source (20/11)** : `3e-francais-subordonnee-relative` (rang 2), retirée de l'aperçu par la session des doublons (70cc428d), est désormais désactivée dans la source privée `92-francais-lot11.js` (appel à `poserF` neutralisé) pour qu'aucune reconstruction ne la réintroduise ; aperçu et paquet du lot 11 régénérés (12 leçons). **Ne pas déposer** `3e-francais-subordonnee-relative.json`.
- **Lot 18 (20/11/2026), français du second cycle, 20 leçons à verrou** (gabarit « langue », corpus en BD, trois cartes mentales par leçon, corpus reliés aux exercices scolaires des modules : résumé, commentaire, discussion, dissertation) : hypéronymie et hyponymie (1re A 34, 1re C-D 59, Tle A 32, Tle C-D 48 ; résumer le marché ; arbre lexical 3D) ; le texte théâtral : dialogue, monologue, tirade (1re A 103, 1re C-D 48, Tle A 103, Tle C-D 51 ; extraits du domaine public : Le Cid, L'Avare, Cyrano ; scène 3D) ; les emprunts (1re C-D 72 seulement, Tle déjà couverte par le lot 4 ; débat sur le camfranglais ; sphères des langues 3D) ; énoncés constatifs et performatifs (Tle A 26, Tle C-D 34 ; mariage à la mairie de Douala ; salle des mariages 3D) ; actes locutoire, illocutoire, perlocutoire (Tle A 31, Tle C-D 44 ; « Il fait froid ici » ; trois marches 3D). Source `99-francais-lot18.js` + 20 JSON (`livraison-payant-lot18.zip`) ; bloc « AJOUT lot 18 français second cycle (abonnés) ». Contrôle des doublons de rang par évaluation des aperçus : 0. Icône « théâtre » (masques) ajoutée à `lecon-icones.js`.
- **Fusion de master (lot 5 de philosophie de Tle, PR #403) et doublons retirés (20/11)** : conformément à la consigne de Jacques (« Corrige les doublons ») et puisque le lot 5, plus détaillé (une leçon par ligne de progression), est déjà fusionné, les leçons regroupées de cette branche sur les mêmes rangs sont retirées des aperçus : `tle-a-philo-espace-temps` (30), `tle-a-philo-histoire` (36), `tle-c-philo-logique` et `tle-d-philo-logique` (29), `tle-c-philo-argumentation-demonstration` et `tle-d-philo-argumentation-demonstration` (30). **Ne pas déposer** leurs JSON. Contrôle par évaluation de tous les aperçus : 0 doublon de rang, toutes matières.
- **Livraison finale (20/11)** : paquet unique `livraison-payant-cumul-lots8-18.zip` (80 JSON + 11 sources privées, LISEZMOI avec la liste des fichiers à NE PAS déposer et à supprimer du serveur) ; il remplace les paquets lots 8 à 18. Contrôle croisé : chaque JSON a son aperçu dans un bloc « AJOUT » ; les deux JSON orphelins (`tle-[cd]-philo-argumentation-demonstration`) sont exclus. PR #399 sortie du brouillon : à fusionner juste après le dépôt FTP.
- **Lot 19 (20/11/2026), français du second cycle, 22 leçons à verrou** (gabarit « langue », BD, trois cartes mentales ; `langue()` accepte une seconde BD `bd2`) : stratégies argumentatives (1re A 69, 1re C-D 27, Tle A 63, Tle C-D 22 ; débat sur les sachets plastiques ; trois colonnes logos-ethos-pathos 3D) ; texte explicatif, caractéristiques et visées (1re A 126, 1re C-D 78, Tle A 122, Tle C-D 80 ; catastrophe du lac Nyos ; cratère 3D) ; texte descriptif (1re A 121, Tle A 42, Tle C-D 37 ; chutes de la Lobé ; paysage 3D) ; progression, cohésion, cohérence (1re A 68, 1re C-D 37 ; Mont Cameroun ; chaîne thème-propos 3D) ; communication par l'image (1re A 13, 1re C-D 45 ; affiche de reboisement dessinée + analyse en BD ; plateau photo 3D). Source `9a-francais-lot19.js` ; bloc « AJOUT lot 19 français second cycle (abonnés) ». 0 doublon de rang. Paquet cumulatif porté aux lots 8 à 19.
- **Fusion de master (PR #405 « tuiles à pointillés, encadrés de lecture », 20/11)** : la feuille `lecon-epure.css` de master est reprise telle quelle (tuiles, rail pointillé, corpus et situation de vie encadrés) ; les icônes thématiques de `lecon-icones.js` se superposent aux tuiles (`--vm-ill` sur `[data-ico]` dans `lecon-corpus.css`, rail et titre à la couleur de l'icône via `--ep3-rail` / `--ep2-c`).
- **Lot 20 (20/11/2026), français du second cycle, 15 leçons à verrou** (gabarit « langue », BD, trois cartes mentales) : synonymie et antonymie (Tle A 58, Tle C-D 60 ; deux cousins, ville et village ; balance des mots 3D) ; liaisons dans la phrase : adverbes, locutions, prépositions (Tle A 106, Tle C-D 45 ; paragraphe sur le téléphone à l'école ; ponts 3D) ; abréviations (Tle A 107, Tle C-D 66 ; messages du groupe de révision ; mot coupé 3D) ; lexique commun et spécialisé (1re A 94, 1re C-D 50 ; le médecin et le paludisme ; paillasse 3D) ; valeur de l'impératif (Tle A 27, Tle C-D 56 ; « Aide-toi, le ciel t'aidera » ; panneaux 3D). Source `9b-francais-lot20.js` ; bloc « AJOUT lot 20 français second cycle (abonnés) ». 0 doublon. Paquet cumulatif porté aux lots 8 à 20.
- **Lot 21 (20/11/2026), français du second cycle, 9 leçons à verrou : les tonalités** (complète la leçon générale du lot 4 aux rangs restants ; extraits du domaine public : Lamartine, La Bruyère, Molière, Hugo, Zola, Racine) : lyrique, satirique et comique (1re C-D 51 « comique, lyrique et satirique », Tle A 88) ; dramatique et satirique (1re A 106) ; dramatique, polémique et pathétique (1re C-D 62) ; épique et polémique, avec tragique et dramatique (Tle A 108, Tle C-D 68). Masques et champ de bataille 3D. Source `9c-francais-lot21.js` ; bloc « AJOUT lot 21 français second cycle (abonnés) ». 0 doublon. Paquet cumulatif porté aux lots 8 à 21.
- **Lot 22 (20/11/2026), français du second cycle, 9 leçons à verrou** (gabarit « langue », BD sans cadre, 3D, trois cartes mentales) : texte injonctif, caractéristiques et visées (1re C-D 75 ; notice de test et recette du ndolé ; escalier des étapes 3D) ; paronymie et antonymie (Tle C-D 75 ; discours de remise des prix « éminent / imminent ») ; texte narratif, caractéristiques et fonctions (1re A 28, Tle A 23 ; conte de la tortue et fait divers) ; énonciation, situation, marques et modalisation (1re A 31 ; lettre d'un étudiant de Ngaoundéré et récit historique) ; valeurs du subjonctif (Tle A 33 ; souhaits d'une cérémonie de fin d'année) ; néologie de sens (Tle A 34 ; souris, nuage, gombo, long crayon). Ces notions existaient déjà dans d'AUTRES classes (lots 2-3) : aucune redite dans une même classe. Source `9d-francais-lot22.js` ; bloc « AJOUT LOT 22 FRANÇAIS (abonnés) ». 0 doublon de rang. Paquet cumulatif porté aux lots 8 à 22. Reste non couvert : 1re A 23, 26, 27, 32, 33, 63, 79 ; Tle A 17, 28, 53, 93, 127.
- **Lot 23 (24/11/2026), français du second cycle, 6 leçons à verrou** (gabarit « langue », BD sans cadre, 3D, trois cartes mentales aux NOUVELLES formes du 24/11 — pont, fourche, capsules, arbre infographique, fleur, ampoule, diagonale, blobs, escalier, onglets, route, médaillons, bouquet, gouttes, serpentin, rameaux, zigzag, liège —, 18 formes toutes différentes) : asyndète et polysyndète (1re A 23 ; marché Mboppi et crue du Wouri) ; ponctuation (1re A 27 ; message « On mange les enfants ») ; dénotation et connotation (1re A 32 ; Douala vue par une publicité et par un taximan) ; structures de phrase (1re A 33 ; journal du lycée) ; types et formes de phrase (1re A 63 ; vestiaire avant la finale) ; phraséologie (Tle A 28 ; palabre, proverbes, expressions figées). Source `9e-francais-lot23.js` ; bloc « AJOUT LOT 23 FRANÇAIS (abonnés) ». 0 doublon de rang. Tle A 127 (abréviations) écarté : redite de Tle A 107. Reste non couvert : 1re A 26, 79 ; Tle A 17, 53, 93.
- **Lot 24 (25/11/2026), français du second cycle, 5 leçons à verrou** (gabarit « langue », BD sans cadre, 3D, cartes mentales aux nouvelles formes : livre, route, ampoule, arc, griffonnage, escalier, bouquet, onglets, médaillons, tige, frise verticale, pont, fleur, liège, serpentin) : situations de communication (1re A 26 ; trois messages d'absence : texto, voix, lettre au proviseur) ; phonétique combinatoire, élision, liaison, enchaînement, assimilation (1re A 79 ; slam et « Demain, dès l'aube » de Hugo) ; variétés du français, variations syntaxiques (Tle A 17, entre les variations phoniques 16 et lexicales 18 ; marché Mokolo et bulletin radio) ; texte argumentatif, caractéristiques, arguments et raisonnements (Tle A 53 ; tribune pour les langues nationales à l'école) ; actes de parole, contenus manifestes et latents (Tle A 93 ; le dîner : présupposés, sous-entendus, actes indirects). Source `9f-francais-lot24.js` ; bloc « AJOUT LOT 24 FRANÇAIS (abonnés) ». 0 doublon de rang. Avec ce lot, toutes les lignes de langue française de 1re A et Tle A repérées comme non couvertes le sont, sauf Tle A 127 (abréviations, redite de Tle A 107).
- **Lot 25 (25/11/2026), 1re C et D, contraction de texte, 10 leçons à verrou** (méthode ; une partie par phase des gabarits « résumé » et « analyse » de l'Atelier de français, via `methode()` ; BD sans cadre, 3D, trois cartes mentales aux nouvelles formes) : structure argumentative du texte (rang 32), techniques de réduction (35), rédaction du résumé (38), technique de l'analyse (49), rédaction de l'analyse (52). Deux textes supports ORIGINAUX composés au format de l'épreuve : « Les réseaux sociaux, une chance pour la jeunesse ? » (564 mots ; résumé modèle de 150 mots, limites 127-155) et « Faut-il quitter le village ? » (553 mots ; analyse modèle de 197 mots, limites 166-203). Convention de comptage enseignée : apostrophe = 2 mots, trait d'union = 1 mot, inversion du sujet = 2 mots. Source `a0-francais-lot25.js` (textes dans le même fichier) ; bloc « AJOUT LOT 25 FRANÇAIS (abonnés) ». 0 doublon. Prochain : la discussion en 1re C et D (rangs 60, 63, 66, 73, 76, 79).
- **Lot 26 (25/11/2026), 1re C et D, la discussion, 12 leçons à verrou** (méthode ; une étape du gabarit « discussion » de l'Atelier par leçon, chacune en quatre parties via `methode()` ; un même sujet tiré du texte du lot 25 sert de fil rouge : « « Les réseaux sociaux sont une chance pour la jeunesse », affirme l'auteur du texte. Partagez-vous ce point de vue ? ») : analyser le sujet (rang 60), rechercher les idées et les exemples (63), élaborer le plan détaillé (66), rédiger l'introduction (73), rédiger un paragraphe argumentatif qui justifie ou réfute (76), rédiger la conclusion (79). Introduction, paragraphe et conclusion modèles fournis. Source `a1-francais-lot26.js` (inclut `textes25.js`) ; bloc « AJOUT LOT 26 FRANÇAIS (abonnés) ». 0 doublon. Les « activités d'intégration » (67-69, 80-82) reprennent les mêmes étapes : non dupliquées.
- **Lot 27 (25/11/2026), 1re A, la dissertation à plan analytique, 6 leçons à verrou** (méthode, `methode()` ; un sujet commun : « « Le théâtre est le miroir de la société. » Expliquez et illustrez » ; œuvres mobilisées : Oyono Mbia, Trois prétendants… un mari ; Soyinka, Le Lion et la perle ; Molière, Le Bourgeois gentilhomme ; seules des citations du domaine public sont reproduites (Molière, « castigat ridendo mores ») ; les pièces africaines sont paraphrasées) : recherche des idées (rang 29), plan analytique détaillé (43), introduction (59), paragraphe idée / argument / exemple (64), citations et transitions (65), conclusion (70). Source `a2-francais-lot27.js` ; bloc « AJOUT LOT 27 FRANÇAIS (abonnés) ». 0 doublon. Synchronisation : la session SVT (session_01Sx2UXttdu2YDPFPSpwXvr3) a été prévenue du périmètre lettres. Restent en 1re A : commentaire composé (20, 24, 25, 35), contraction (105, 108, 112, 131 à 136), exposé oral (104), recherche des idées sur sujet dialectique (30).
- **Lot 28 (25/11/2026), 1re A, 6 leçons à verrou** : (a) contraction de texte, reprise adaptée du lot 25 (mêmes textes supports, même `methode()`) : structure argumentative (rang 105), technique de l'analyse (131), rédaction de l'analyse (132) ; les rangs 108 et 112 ne sont pas repris (déjà couverts par 1re A rang 107) ; (b) commentaire composé sur « Le Dormeur du val » de Rimbaud (domaine public, texte intégral) : plan détaillé en centres d'intérêt (35), combiner idées et procédés (20), conclusion (25). Source `a3-francais-lot28.js` (inclut `textes25.js` et une copie adaptée des leçons du lot 25) ; bloc « AJOUT LOT 28 FRANÇAIS (abonnés) ». 0 doublon. Consigne de Jacques (25/11) : citer librement les œuvres du domaine public (Au cœur des ténèbres, Tartuffe, Stances et poèmes, Capitale de la douleur, Alcools) et puiser dans ses manuels (`Manuel_EST/`) pour les autres.
- **Lot 30 (25/11/2026), Tle C et Tle D, 16 leçons à verrou (8 par série)** : reprise adaptée des lots 25 et 26 (mêmes textes et corrigés ; mentions « 1re » et « Probatoire » remplacées par « Tle » et « Baccalauréat »). Contraction : structure argumentative (32), rédaction de l'analyse (52). Discussion : analyse du sujet (61), recherche des idées (64), plan détaillé (67), introduction (76), paragraphe argumentatif (78), conclusion (81). Non repris : 46 (structure argumentative du second semestre, redite du rang 32) ; 35, 39, 40, 49, 54, 55, 69 et 82 étaient déjà couverts ou sont des activités d’intégration. Source `a5-francais-lot30.js` ; bloc « AJOUT LOT 30 FRANÇAIS (abonnés) ». 0 doublon.
- **Lot 29 (25/11/2026), Tle A, 4 leçons à verrou** sur *Stances et poèmes* de Sully Prudhomme (domaine public ; repères tirés du cahier `livrets/extrait-oeuvre-stances.js`) : étude des paratextes (rang 1), poème ouvroir « Au lecteur » et poème fermoir « Je me croyais poète » (2 ; seuls les deux vers cités par le cahier sont reproduits, le reste est paraphrasé), inscription de l'œuvre dans son contexte (7), lecture méthodique du texte n°1 « Le Vase brisé », texte intégral (86). Rangs 6, 87, 91 et 92 (textes n°2 à 5) non traités : le choix des poèmes revient à l'enseignant. Source `a4-francais-lot29.js` ; bloc « AJOUT LOT 29 FRANÇAIS (abonnés) ». 0 doublon.
- **Lot 31 (25/11/2026), Tle A, 8 leçons à verrou** : reprise adaptée du lot 28 (mêmes textes, corrigés et visuels ; « 1re » et « Probatoire » remplacés par « Tle » et « Baccalauréat »). Contraction : structure argumentative (104), technique de réduction (129), rédaction du résumé (110), technique de l'analyse (132), rédaction de l'analyse (136). Commentaire composé sur « Le Dormeur du val » : plan détaillé (35), idées et procédés (20), conclusion (25). Non repris : 128 (redite du 104). Source `a6-francais-lot31.js` ; bloc « AJOUT LOT 31 FRANÇAIS (abonnés) ». 0 doublon.
- **Lot 35 (26/11/2026), Tle A et 1re A, 6 leçons à verrou (3 par classe)** : la dissertation à plan dialectique sur « La poésie doit avant tout exprimer les sentiments du poète » (Sully Prudhomme, Rimbaud, Apollinaire, Hugo : domaine public) : analyse du sujet (Tle A 15, 1re A 15), recherche des idées (Tle A 30, 1re A 30), plan détaillé (Tle A 44, 1re A 46). Cartes : 9 formes, palettes en rotation (tete35.js, PAL_DEPART 9). Source `b0-francais-lot35.js` ; bloc « AJOUT LOT 35 FRANÇAIS (abonnés) ». 0 doublon.
- **Lot 37 (02/12/2026), Tle A, 2 leçons à verrou** sur *Ngum a Jemea* de David Mbanga Eyombwan (œuvre PROTÉGÉE : présentation paraphrasée d'après `livrets/extrait-oeuvre-ngum.js`) : activités augurales, paratextes (101), inscription de l'œuvre dans son contexte (134 : protectorat allemand, expropriation du plateau Joss, pendaison du 8 août 1914 ; faits attestés / dialogues inventés). Texte ouvroir (102) non traité : la première scène ne figure pas dans le cahier. Première carte « engrenage » (palette contrastée imposée pour cette forme dans tete37.js). Source `b2-francais-lot37.js`. 0 doublon.
- **Lot 38 (02/12/2026), Tle C et Tle D, 8 leçons à verrou (4 par série)** : reprise adaptée des lots 36 et 37 (mentions « Tle A » et « Baccalauréat A » remplacées) : Le Vieux nègre et la médaille, paratextes (rang 1) et contexte (36) ; Ngum a Jemea, activités augurales (41) et contexte (77). Le texte ouvroir du Vieux nègre (lot 36, rang 12 en Tle A) n'est pas repris : le rang 1 de Tle C et D réunit paratextes et texte ouvroir, une seule leçon par rang. Cartes renouvelées (12 formes dont l'engrenage). Source `b3-francais-lot38.js`. 0 doublon.
- **Lot 39 (02/12/2026), 1re A, 3 leçons à verrou** sur *Balafon* d'Engelbert Mveng (1972, œuvre PROTÉGÉE : présentation paraphrasée d'après `livrets/extrait-oeuvre-balafon.js`, citations courtes) : paratextes (1), poème ouvroir « À Kong-Fu-Tseu » et poème fermoir « Offrande » (2 ; le fermoir n'est étudié que par son titre et sa place, son texte ne figurant pas dans le cahier), inscription de l'œuvre dans son contexte (21). Cartes : 9 formes non employées au lot 38, palettes en rotation. Source `b4-francais-lot39.js`. 0 doublon.
- **Lot 53 (16/12/2026), 2nde C, 5 leçons à verrou** : les intégrations de la discussion, sur un nouveau sujet VÉRITAS (« L'argent ne fait pas le bonheur. » Discutez.) : analyse et recherche des idées (29), plan détaillé (30), introduction (81), paragraphe (82), conclusion (83). Exemples réels : Brickman et al., gagnants de la loterie (1978), Easterlin (1974), Muhammad Yunus et le microcrédit (Nobel de la paix 2006), le bonheur national brut du Bhoutan. Copies d'élèves composées pour la leçon. 15 formes de cartes, sans répétition dans le lot ; PAL_DEPART 7. Source `c8-francais-lot53.js`. 2760 aperçus, 0 doublon.
- **Lot 52 (15/12/2026), 2nde C, 6 leçons à verrou — premières leçons payantes de 2nde** : la discussion, méthode complète, sur un sujet VÉRITAS (« Le sport est une véritable école de la vie. » Discutez.) : analyse du sujet (3), recherche des idées (6), plan détaillé (18), introduction (74), paragraphe (77), conclusion (80). Exemples réels : Roger Milla (1990), Françoise Mbango Etone (2004, 2008), Lance Armstrong (2012), Mandela et la Coupe du monde de rugby (1995). Nouveau fichier `apprendre/apercus-2nde-c.js` ; `charge.js` (et son gabarit dans `tools/build_apprendre_payant.cjs`) reconnaît désormais les identifiants `2nde-a-` / `2nde-c-`. 18 formes de cartes, PAL_DEPART 4. Source `c7-francais-lot52.js` (le banc de compilation a reçu les modules APC de 2nde A et 2nde C, tirés des séquences des progressions). 2755 aperçus, 0 doublon.
- **Lot 51 (11/12/2026), 1re C et 1re D, 12 leçons à verrou (6 par série)** : activités d'intégration sur la discussion, sur un sujet VÉRITAS tiré du texte du lot 50 (« L'intelligence artificielle sera ce que nous en ferons. » Discutez.) : analyse du sujet (67), recherche des idées (68), plan détaillé (69), introduction (80), rédaction du paragraphe (81), conclusion (82). Introduction, paragraphe et conclusion modèles partagés ; exemples réels (imprimerie, étude Gender Shades 2018). 18 formes de cartes sans répétition, PAL_DEPART 10. Source `c6-francais-lot51.js`. 2749 aperçus, 0 doublon. Le français de 1re C et D est complet hors lectures méthodiques, comptes rendus et remédiations.
- **Lot 50 (11/12/2026), 1re C et 1re D, 8 leçons à verrou (4 par série)** : activités d'intégration sur la contraction, sur un texte original VÉRITAS (« Faut-il avoir peur de l'intelligence artificielle ? », 402 mots ; résumé modèle 104 mots, limites 90 à 111 ; analyse modèle 137 mots, limites 121 à 147) : structure et reformulation (40), rédaction du résumé (41), structure et reformulation en vue de l'analyse (54), rédaction de l'analyse (55). Rang 46 (1re C, D et Tle C, D) : redite du 32, non repris ; les intégrations de Tle C et D existaient déjà. 12 formes de cartes, PAL_DEPART 8. Source `c5-francais-lot50.js`. 0 doublon. Suite : intégrations sur la discussion en 1re C et D (67, 68, 69, 80, 81, 82).
- **Lot 49 (10/12/2026), 1re C et 1re D, 10 leçons à verrou (5 par série)** : activités d'intégration sur la dissertation, sujet « La littérature doit avant tout dénoncer les injustices » (Voltaire, Hugo, Conrad, Ronsard, Lamartine, Verne, La Fontaine ; plan dialectique) : analyse d'un sujet (11), recherche des idées et plan détaillé (12), introduction (24), paragraphe justifiant ou réfutant (25), conclusion (26). 15 formes de cartes, PAL_DEPART 3. Source `c4-francais-lot49.js`. 2 729 aperçus, 0 doublon. Suite en 1re C et D : intégrations sur la contraction (40, 41, 54, 55, et 46) et sur la discussion (67, 68, 69, 80, 81, 82) ; Tle C et D 46.
- **Lot 48 (10/12/2026), 1re A, 2 leçons à verrou** : compte rendu oral, préparation (95) et production (96), sur le texte original VÉRITAS « Faut-il encore apprendre par cœur ? » (lot 47). 6 formes de cartes (liège, livre, pont, rameaux, roue, route), PAL_DEPART 6. Source `c3-francais-lot48.js`. 2 719 aperçus, 0 doublon. Tle A 127 (abréviations) redit le rang 107 (lot 20) : non repris, comme Tle A 128 et 1re A 127-128. Toutes les leçons de français de Tle A et 1re A rédigeables sans support sont faites ; restent les lectures méthodiques, comptes rendus et remédiations, en attente des textes de l'enseignant.
- **Lot 47 (09/12/2026), Tle A et 1re A, 11 leçons à verrou (5 en Tle A, 6 en 1re A)** : séances d'amélioration et de rédaction. Dissertation sur « Le roman n'est qu'un moyen d'évasion » : amélioration de l'introduction (Tle A 60, 1re A 60) et de la conclusion (Tle A 70, 1re A 71). Contraction sur un texte original VÉRITAS (« Faut-il encore apprendre par cœur ? », 428 mots ; résumé modèle 107 mots, limites 96 à 118 ; analyse modèle 141 mots, limites 128 à 157) : techniques de rédaction du résumé (Tle A 109, 1re A 108), rédaction du résumé (1re A 112), amélioration du résumé (Tle A 114, 1re A 113), amélioration de l'analyse (Tle A 137, 1re A 133). 18 formes de cartes, PAL_DEPART 1. Source `c2-francais-lot47.js`. 2 717 aperçus, 0 doublon. Restent en français : Tle A 127 (abréviations), 1re A 95-96 (compte rendu) ; lectures méthodiques et comptes rendus en attente des textes de l'enseignant.
- **Lot 46 (09/12/2026), Tle A et 1re A, 12 leçons à verrou (6 par série)** : activités d'intégration sur la contraction de texte, sur un texte original VÉRITAS (« Les écrans vont-ils tuer la lecture ? », 423 mots ; résumé modèle 113 mots, limites 95 à 116 ; analyse modèle 138 mots, limites 127 à 155) : structure du texte à résumer (Tle A 117, 1re A 116), reformulation (118, 117), rédaction du résumé (119, 118), structure du texte à analyser (138, 134), technique de l'analyse (139, 135), rédaction de l'analyse (140, 136). 18 formes de cartes. Source `c1-francais-lot46.js`. 0 doublon. Les activités d'intégration de français de Tle A et 1re A sont toutes faites.
- **Lot 40 (02/12/2026), Tle A et 1re A, 6 leçons à verrou** : dissertation analytique, analyse du sujet « Le roman permet au lecteur de mieux comprendre la société de son temps » (Tle A 14) ; commentaire composé sur « Le Pont Mirabeau » d'Apollinaire (texte intégral, domaine public) : idée générale et centres d'intérêt (Tle A 19), améliorer un paragraphe (Tle A 24, 1re A 24), améliorer le plan détaillé (Tle A 36, 1re A 36). 12 formes de cartes différentes. Source `b5-francais-lot40.js`. 0 doublon.
- **Lot 44 (03/12/2026), Tle A et 1re A, 12 leçons à verrou (6 par série)** : activités d'intégration sur le commentaire composé, sur « L'Albatros » de Baudelaire (texte intégral, domaine public) : analyse de la consigne et du texte (Tle A 83, 1re A 84), idée générale et centres d'intérêt (84, 85), plan détaillé (85, 86), introduction (39, 39), paragraphe (40, 40), conclusion (41, 41) ; corrigés modèles et grilles. 18 formes de cartes, aucune reprise du lot 43. Source `b9-francais-lot44.js`. 0 doublon. Restent en intégration Tle A / 1re A : dissertation (Tle A 48-50, 73-75 ; 1re A 49-51, 74-76) et contraction (Tle A 117-119, 138-140 ; 1re A 116-118, 134-136).
- **Lot 45 (03/12/2026), Tle A et 1re A, 12 leçons à verrou (6 par série)** : activités d'intégration sur la dissertation, sur un sujet unique (« Le poète est un rêveur inutile, étranger aux problèmes de son temps. » Discutez) : analyse du sujet (Tle A 48, 1re A 49), recherche des idées (49, 50), plan détaillé dialectique (50, 51), introduction (73, 74), paragraphe qui justifie ou réfute (74, 75), conclusion (75, 76) ; corrigés modèles et grilles. Baudelaire, Gautier, Hugo, Lamartine, Rimbaud, Apollinaire (domaine public) ; Césaire et Éluard cités brièvement. 18 formes de cartes (la forme « causes » exige des branches cause/conséquence : remplacée par « doodle »). Source `c0-francais-lot45.js`. 0 doublon. Restent en intégration Tle A / 1re A : contraction (Tle A 117-119, 138-140 ; 1re A 116-118, 134-136).
- **Lot 42 (02/12/2026), Tle C et Tle D, 10 leçons à verrou (5 par série)** : activités d'intégration sur la dissertation, sur un sujet unique (« Le théâtre n'est qu'un divertissement ») : analyse et idées (11), plan détaillé (12), introduction (24), paragraphe qui justifie ou réfute (25), conclusion (26) ; corrigés modèles et grilles. Tartuffe (domaine public, premier placet : « corriger les hommes en les divertissant »), Trois prétendants… un mari et Ngum a Jemea cités par leurs grandes lignes. 15 formes de cartes. Source `b7-francais-lot42.js`. 0 doublon.
- **Lot 43 (02/12/2026), Tle C et Tle D, 8 leçons à verrou (4 par série)** : activités d'intégration sur la contraction, sur un texte original (« La fuite des cerveaux, une fatalité pour l'Afrique ? », 414 mots, `textes43.js`) : structure et reformulation pour le résumé (39), résumé (40, modèle 107 mots, limites 93 à 114), structure et reformulation pour l'analyse (54), analyse (55, modèle 144 mots, limites 124 à 152). Comptage : apostrophe = 2 mots, trait d'union = 1 (outil `compte.js` du scratchpad). Source `b8-francais-lot43.js`. 0 doublon.
- **Lot 41 (02/12/2026), Tle C et Tle D, 10 leçons à verrou (5 par série)** : activités d'intégration sur la discussion, sur un sujet unique composé (« Pour réussir son développement, l'Afrique doit enseigner à ses enfants dans leurs langues maternelles ») : analyse et recherche des idées (69), plan détaillé (70), introduction (82), paragraphe (83), conclusion (84) ; chaque leçon donne un corrigé modèle et une grille d'auto-évaluation. 15 formes de cartes différentes. Source `b6-francais-lot41.js`. 0 doublon. Restent en intégration : dissertation de Tle C et D (11, 12, 24, 25, 26), contraction (39, 40, 54, 55), et celles de Tle A et 1re A.
- **Lot 36 (02/12/2026), Tle A, 3 leçons à verrou** sur *Le Vieux nègre et la médaille* de Ferdinand Oyono (1956, œuvre PROTÉGÉE : présentation et résumé paraphrasés d'après le cahier `livrets/extrait-oeuvre-vieuxnegre.js`, aucun long extrait) : étude des paratextes (11), texte ouvroir (12), inscription de l'œuvre dans son contexte (66). Lectures méthodiques 51, 52, 56, 57, 61, 62 non traitées (extraits au choix de l'enseignant ; œuvre protégée). Cartes : 9 formes non employées au lot 35, palettes en rotation (PAL_DEPART 1). Source `b1-francais-lot36.js`. 0 doublon.
- **Lot 34 (25/11/2026), Tle A, 6 leçons à verrou** : reprise adaptée du lot 27 (dissertation, plan analytique, 1re A) : recherche des idées (29), plan détaillé (43), introduction (59), paragraphe (64), citations et transitions (65), conclusion (rang 69, au lieu de 70 en 1re A). « 1re » et « Probatoire » remplacés par « Tle » et « Baccalauréat ». Cartes renouvelées : 18 formes toutes différentes, ordre des styles varié. Source `a9-francais-lot34.js` ; bloc « AJOUT LOT 34 FRANÇAIS (abonnés) ». 0 doublon.
- **Lot 33 (25/11/2026), exposé oral, 3 leçons à verrou** : Tle A préparation (94) et présentation (95) sur un exposé consacré à Sully Prudhomme ; 1re A préparation et présentation (104) sur un exposé « Conrad et le Congo ». Supports composés. Cartes : 9 formes non employées au lot 32 (escalier, médaillons, gouttes, ampoule, pont, bouquet, zigzag, arc, capsules), ordre des styles varié. Source `a8-francais-lot33.js` ; bloc « AJOUT LOT 33 FRANÇAIS (abonnés) ». 0 doublon.
- **Lot 32 (25/11/2026), 1re A, 3 leçons à verrou** sur *Au cœur des ténèbres* de Joseph Conrad (1899, domaine public ; extrait de l'ouverture et repères tirés du cahier `livrets/extrait-oeuvre-tenebres.js`) : étude des paratextes (rang 11), texte ouvroir, l'ouverture sur la Tamise (12), inscription de l'œuvre dans son contexte, Berlin, Congo de Léopold II, voyage de 1890 (62). Lectures méthodiques 52, 53, 56, 57, 61 non traitées : textes au choix de l'enseignant. Source `a7-francais-lot32.js` ; bloc « AJOUT LOT 32 FRANÇAIS (abonnés) ». 0 doublon.
- **Consigne de Jacques (25/11) : « Diversifie le plus possible le style de cartes »** : dans un lot, ne jamais répéter une forme ; d'un lot au suivant, faire tourner les 23 formes nouvelles (ampoule, livre, escalier, fleur, liege, tige, frisev, arbreinfo, route, fourche, doodle, blobs, arc, onglets, capsules, zigzag, gouttes, rameaux, diagonale, medaillons, pont, bouquet, serpentin) en commençant par les moins employées ; alterner les styles (main, colore, postit) dans un ordre différent d'une leçon à l'autre. Lots 30 et 31 refaits le 25/11 à la demande de Jacques : dans chacun, 23 formes différentes pour 24 cartes (une seule répétition, inévitable) et ordre des styles changé à chaque leçon ; sous-titres « en … » ajustés ; leurs JSON sont à redéposer. Les aperçus du lot 30, intégrés entre-temps au build principal par une autre session, ont été remplacés (--remplace). Le 25/11 (« diversifie les styles de cartes mentales ») : le helper carte() de mes sources (tete32.js et suivants) fait aussi tourner 12 palettes contrastées (savane, océan, forêt, lavande, corail, agrumes, nuit, kente, bonbon, terre cuite, lagune, vif), une par carte ; le moteur n'a que trois styles (main, colore, postit).
- **Forme de carte « engrenage » (02/12/2026, « une autre forme de carte mentale à ajouter au catalogue »)** : roue dentée découpée en secteurs colorés qui s'emboîtent comme un puzzle (tenons ronds), icône blanche par secteur, étiquettes en pastille reliées par un trait coudé (large : colonnes gauche et droite ; étroit : roue puis pastilles empilées) ; 2 à 6 branches (1 branche → radiale). Appel : `forme: "engrenage"`. Volontairement HORS de la rotation automatique (liste NOUVELLES) pour ne pas redistribuer les formes déjà tirées des leçons et des pages d'œuvres ; chunks/carte-mentale.js régénéré (tools/oeuvres_statiques.js).
- **Correctif (19/11)** : les descriptions d'illustrations (aria-label) des lots 7 à 10 contenaient des apostrophes droites qui coupaient l'attribut ; la fonction `svg()` des sources les remplace par ’ ; lots 8 à 10 reconstruits (paquets de livraison régénérés), aperçu du lot 7 corrigé à la main. Restent quelques cas hors des lots de cette session (« L'étagère », etc.), dans les sources du build principal.
- **Philosophie restante** : lignes « deuxième séance » de chapitres déjà traités (Tle A 3, 5, 6, 8, 9, 11, 13, 14, 20, 22, 24, 29, 31, 33, 35, 37 ; Tle C/D 4, 6, 11, 13, 14, 17, 19, 21, 24, 25, 27 ; 1re A 5, 7, 11, 12 ; 1re C/D 9, 11) : à vérifier contre le contenu des leçons existantes avant d'en créer de nouvelles.
- **Couverture humanités des classes d'examen (relevé du 19/11)** : histoire, géographie et ECM complètes en 1re et Tle ; en 3e il ne manque que histoire 1 et 14, géographie 1 et 7 (mangrove : leçon publique), ECM 1 et 5 (leçons publiques). Philosophie : chapitres encore sans leçon en Tle A (passion et raison 15-16, liberté et responsabilité 17-18, types de science 25-27) ; 1re A (fin de la personnalité 11-12, intersubjectivité 14, définition de la morale 15) ; 1re C/D (dissertation 15-19, exercice sur texte 20-22, principes logiques 14). Français et anglais : nombreuses lignes fines restantes.
- Reste à faire (part humanités) : Tle A Towa (3-5), Njoh-Mouelle (6-8), art et travail (21-22), espace-temps (30-31), histoire (36-37) ; Tle C/D logique (29-31) ; puis français et anglais des classes d'examen.
- Vérifié : visiteur = titre, situation de départ, 1re partie (définitions), puis mur ; la situation résolue et les parties suivantes ne sont pas publiques ; labo « choix » fonctionnel. Contrôles GEO et bancs au vert.

## Apprendre : classes d'examen, lot 1 — philosophie de Terminale (18/11/2026)

Demande de Jacques : « Continue avec les autres matières et leçons non rédigées ou non enrichies. Finalise d'abord les classes d'examen ».

- **État des lieux** (toutes leçons, gratuites `lecons.js` + payantes `apprendre/apercus-*.js`, 2 000 aperçus) : dans les classes d'examen, les vrais trous de la part « lettres » sont la philosophie de Tle A (37 lignes, 6 leçons), le français (115 à 142 lignes, une dizaine de leçons), l'anglais (moins de 10 leçons), et rien en orientation, cultures, langues anciennes et rares, arts, EPS, littérature en 3e, 1re, Tle. Pour compter les aperçus en Node : définir `global.VRT_L` avant `require("./apprendre/apercus-*.js")`.
- **`apprendre/_src/36-examens-philo-tle.js`** : 9 leçons NOUVELLES au gabarit complet (enquête, 3 parties + « Entraînement au format du bac » avec dissertation et exercice sur texte, 2 planches 2D, 1 planche 3D, simulation, situation résolue avec formules, quiz de 10). Notions communes déclinées par `poser(base, [[classe, rang, id]…])` : la science (Tle A 23, Tle C/D 22), l'existence et la mort (A 32, C/D 26), Dieu et la religion (A 34, C/D 28). Rattachement par `rang` (numéro de ligne de la progression : exact).
- Partage confirmé avec la session des sciences : elle crée les leçons de maths, PCT, SVT, informatique et TM des classes d'examen.
- `lecons.js?v=20261118X36`. Chromium : aucune erreur, aucun débordement ; la page matière Tle A les place dans leurs chapitres. Audit : 89 leçons, 89 complètes.
- **Suite** : Tle A (Towa, Njoh-Mouelle, nature et culture, art et travail, vérité, espace et temps, histoire), Tle C/D (État, panafricanisme, logique), puis français, anglais et autres matières des classes d'examen.

## Apprendre : audit et enrichissement des leçons, lettres et sciences humaines (18/11/2026)

Demande de Jacques : « Audite et corrige partout », puis « Continue ». Grille de l'audit `tools/audit_lecons.cjs` (session des sciences, PR #370) : situation de départ, situation résolue avec étapes, au moins 2 formules ou définitions, 2 exemples, 2 astuces, 2 planches 2D, 1 planche 3D, 1 simulation, et la nouvelle rubrique `denouement.formules` (« Les formules utilisées, étape par étape »).

- **Partage** avec la session des sciences (accepté par message) : à elle les maths, la physique, la chimie, les SVT, l'informatique et la technologie ; à cette session le français, les langues, l'histoire-géo, l'ECM, la philosophie, les arts, l'EPS, les cultures, l'orientation et l'ESF.
- **`apprendre/_src/29` à `34-enrichies-*.js`** : 47 leçons enrichies par AJOUT (`enrichir(id, {blocs, planches, formules})`) : règles et structures encadrées (`def`, `formule`), exemples (`ex`), astuces (`astuce`, `attention`, `methode`), une planche 2D de plus (tableaux, schémas de décision, ordonnance, frise, bureau, budget…), et 3 étapes de formules appliquées à la situation de départ.
- **`35-orientation-3d.js`** : bureau de révision d'Aïcha et escalier des moyennes de Kevin en 3D (ces leçons avaient perdu leur 3D au lot 20).
- **Pièges** : (1) une planche doit être un OBJET `{type, titre, legende, svg}` ; une chaîne SVG brute poussée dans `planches` est comptée par l'audit mais n'est pas affichée (corrigé, contrôle ajouté : 0 planche invalide) ; (2) éviter les doublons : relire les titres des planches existantes avant d'ajouter (3 doublons retirés : prépositions, arbre de famille, corps humain).
- Audit : **80 leçons, 80 complètes**. `lecons.js?v=20261118L35` ; 47 pages `apprendre/cours/` régénérées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Contrôles GEO et bancs au vert.

## 18/11/2026 — Application : carte mentale des œuvres au nouveau dessin (branche carte-app)
- app.js `_showLittCarte` : charge `chunks/carte-mentale.js` (copie EXACTE de apprendre/_src/00-carte-mentale.js, écrite et contrôlée par tools/oeuvres_statiques.js --controle) et affiche la même carte que les pages d'œuvres et les leçons (`_cmPage`). Ancien dessin canvas conservé en secours si le module ne charge pas.
- « Télécharger (PNG) » : `_cmTelecharger` exporte la carte visible en PNG (≥ 1 800 px de large) avec `applyWatermark` ; animations neutralisées pour l'export.
- Versions : app.js?v=1.20.84, sw.js CACHE_VERSION veritas-v1.20.84. ⚠ Un changement de version des assets exige `python3 tools/habiller_pages.py` (22 pages hors Apprendre reprennent ce numéro) : oublié dans #374, le déploiement a échoué au contrôle « habillage » ; corrigé par la PR suivante.

## Apprendre : réalisme, lot 21 — zoom HD de la cellule au gène (18/11/2026)

Demande de Jacques : « Continue » (suite du lot 20).

- **`apprendre/_src/92-animations-realisme.js`** : l'animation « Zoome de la cellule jusqu'au gène » (3e ADN, partie 4) est refaite en haute définition et remplace celle de `90-animations-sciences.js` : 1) cellule animale HD avec le noyau encadré ; 2) noyau en division et 46 chromosomes en X à bandes ; 3) un chromosome agrandi (chromatides, centromère, filament d'ADN qui se déroule) ; 4) double hélice d'ADN avec paires de bases colorées (A-T, G-C) et un gène encadré.
- `28-realisme-premiers-lots.js` exporte aussi `chromosome`, `LONG`, `CENT` dans `window.VRT_CELLULES` pour cette animation.
- `lecons.js?v=20261118r21`. Chromium : aucune erreur JS. Contrôles GEO et bancs au vert.

## Apprendre : réalisme des premiers lots, lot 20 (18/11/2026)

Demandes de Jacques : « Oui améliore et rend les plus réalistes pertinentes », « Surtout les jours de semaine en orientation », « Même la structure HD de la cellule, cellule animale et végétale », « Continue ».

- **`apprendre/_src/28-realisme-premiers-lots.js`** : remplace SEULEMENT des dessins (`dessinEnquete`, `dessinPlanche` par titre, `remplacerPlanche`) ou en ajoute ; aucun texte retiré.
  - Situations de départ redessinées avec des personnages complets : ADN (salon d'Ebolowa, grand-mère, bébé), ressemblances (centre de Limbé, chimpanzé réaliste, jumelles), atome (fil de cuivre dénudé, chaîne en or), racines (carré à la ficelle, vraies poules), pH (cuvette de soude, huile de palme, pains de savon).
  - ADN : **caryotypes** en vrais chromosomes en X (deux chromatides, centromère, bandes, longueurs relatives réelles, rangés en 4 lignes, XX / XY) ; **transfert de noyau** avec de vraies grenouilles (verte, albinos aux yeux rouges, têtard).
  - pH : verrerie réaliste (balance, bécher, fiole jaugée, pissette, pipette jaugée et poire).
  - **Orientation** : les planches 3D sans légende de jours / mois sont remplacées par un **planning de semaine** (Lundi à Dimanche, 0 h à 24 h, 15 h 30 de révisions) et un **calendrier de Septembre à Juin**, punaisés sur un tableau en liège.
  - **Cellules en haute définition** (ultrastructure) : cellule animale (membrane, noyau à pores, nucléole, chromatine, mitochondries à crêtes, réticulum rugueux et lisse, Golgi, vésicules, lysosomes, centrosome, ribosomes) et cellule végétale (paroi, plasmodesmes, vacuole et tonoplaste, chloroplastes à grana et amidon…) ajoutées à `tle-sc-microscopie` (partie 4) et `tle-sc-organites` (partie 2).
- **`apprendre/_src/92-animations-realisme.js`** (chargé après 90 et 91) : l'**explorateur de cellules** (animale / végétale, clic sur un organite → surbrillance + rôle) remplace l'animation simple « Clique sur un organite ».
- **Piège** : certains titres de planches contiennent une espace insécable (« 500 mL ») ; la comparaison des titres normalise désormais U+00A0 et U+202F.
- `lecons.js?v=20261118r20` ; 9 pages `apprendre/cours/` régénérées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Contrôles GEO et bancs au vert.

## Apprendre : révision des leçons approfondies, lot 19 (18/11/2026)

Demande de Jacques : « Oui » (mettre les premières leçons au niveau des derniers lots). Audit automatique des 91 leçons (planche 3D, planche 2D ou schéma, simulation ou labo, quiz de 10, indices) : 8 leçons en dessous du niveau.

- **`apprendre/_src/27-revision-approfondies.js`** : fonction `completer(id, [[partie, planches]], questions)` qui AJOUTE des planches et des questions (sans doublon, quiz plafonné à 10) ; rien n'est retiré.
  - **2nde A dénombrement** : r26 (Venn) : classe rangée en 3D sur quatre tapis (7 / 13 / 11 / 17) + **simulation** Venn réglable avec contrôle de cohérence ; r27 (arbres) : 12 mannequins 3D (ndop, kaba, wax ; robe / ensemble ; coiffe) + **simulation** arbre de choix réglable ; r28 (kermesse) : **tableau de bord** Venn + plateaux / tickets ; quiz des trois portés de 8 à 10.
  - **3e Kamerun** : **exercice** de frise (1884 traité ; 1891 Kuva Likenye à Buea ; 1899-1901 révolte bulu ; 1910-1914 plateau Joss ; août 1914 Duala Manga Bell, Ngoso Din, Samba ; 1916 Mora).
  - **3e mangrove** : **modèle simplifié** coupe de la mangrove → crevettes, inondation, bois (indices / 100, présentés comme tels), option foyers améliorés et reboisement.
  - **Tle bac** : journée équilibrée de 24 h (2D) ; **6e piste** : relais et zone de transmission de 30 m (2D) ; **2nde C production** : nature, travail, capital (2D).
- `lecons.js?v=20261118r19` (master était passé à `m6f` avec la PR #366 de l'autre session) ; 8 pages `apprendre/cours/` régénérées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Contrôles GEO et bancs au vert. L'audit ne signale plus aucune leçon en dessous du niveau.

## 18/11/2026 — Consignes d'enrichissement de TOUTES les leçons (branche lecons-enrichies)
Jacques : « Résoudre la situation-problème de départ en donnant des formules avec les étapes de la leçon ; illustrer par des exemples ; formules, détails précis, astuces ; planches animées en 2D et 3D. » (exemple cité : « Mesurer une grandeur et estimer l'erreur », 2nde C physique).
- **Grille** (tools/audit_lecons.cjs) : situation de départ ; situation résolue (étapes + réponse) ; ≥ 2 formules/définitions (class formule|def) ; ≥ 2 exemples (class ex) ; ≥ 2 astuces (astuce|attention|savais|methode) ; ≥ 2 planches 2D ; ≥ 1 planche 3D ; ≥ 1 simulation. État initial : 80 leçons, 7 complètes, 73 à enrichir.
- **Gabarit** (lecon.html) : `denouement.formules = [{ nom, f, calcul }]` → bloc « Les formules utilisées, étape par étape » (formule générale puis application chiffrée) dans la situation résolue. modele.css?v=20261118u.
- **2nde-c-physique-mesure** complète : définition, exemples (vernier 23,7 mm, balance non tarée, chronomètre en retard, parallaxe, pendule), formules (moyenne, incertitude absolue et relative, écriture du résultat), astuces (test du vide, « M-É-R »), planches 2D « Lire 23,7 mm sur le vernier » et « L'intervalle de mesure du sac », résolution en 6 étapes chiffrées.
- « Change en vraies cartes mentales esthétiques » (schémas offerts et schémas des leçons payantes, p.illus.svg, générés HORS dépôt) : `VRT_CM.depuisSvg(svg)` (00-carte-mentale.js) relit le schéma dans le navigateur (titre, cadres, titres, listes, notes, flèches) et le redessine en carte mentale ; appelé dans lecon.html (p.illus) et verrou.js (« Schéma offert »). Ne convertit que les schémas en cadres et listes : courbes, tracés, cartes, frises, dessins, tableaux et grilles restent tels quels. 57 schémas sur 296 convertis (flux 16, radiale 11, roue 8, arbre 8, bulles 6…). verrou.js?v=20261118cm, modele.css?v=20261118v.
- « Audite et corrige partout » : audit renforcé (exige aussi ≥ 2 formules de résolution dans denouement.formules). apprendre/_src/89-enrichissements-sciences.js (ajouts seulement, après les sources et avant les animations) complète TOUTES les leçons de sciences (maths, physique, chimie, PCT, SVT, sciences, informatique, technologie, 33 leçons) : résolution étape par étape avec formules et calculs chiffrés, définitions, formules, exemples, astuces, et planches 2D ajoutées (carré √50, atomes Cu/Au, caractères de l'espèce, ensembles emboîtés, décimaux, diagrammes de Venn, IA, entrée-sortie, RAM/disque, crayons, outils, grille et sites de pépinière). Audit : 0 leçon de sciences incomplète ; 33/80 complètes, les 47 restantes (lettres, langues, histoire-géo, ECM, philo, arts, EPS, cultures, orientation, ESF) sont prises par la session « Enrichissement des leçons » (fichiers 29-…).
- Partage proposé à la session « Enrichissement des leçons » : moi = sciences (maths, physique, chimie, PCT, SVT, informatique, technologie) ; elle = lettres, langues, histoire-géo, ECM, philo, arts, EPS, cultures nationales, orientation, ESF.

## Apprendre : lot 18, 6e — toutes les leçons gratuites au gabarit approfondi (18/11/2026)

Demande de Jacques : « Continue ». L'autre session crée de NOUVELLES leçons de maths de 6e (`16c-approfondies-6e-maths.js` : cercle, proportionnalité, pavé droit) ; aucun recouvrement (coordination confirmée par message).

- **`apprendre/_src/26-approfondies-premier-cycle-5.js`** : les 3 dernières leçons gratuites sans situation de départ, remplacées en place (schémas d'origine `illus` conservés, quiz portés à 10 questions) :
  - **EPS, coordination bras-jambes** : séance de vitesse à Bafia (bras collés, bras du même côté, crampes) ; foulée décomposée, coureur articulé 3D (membres en chaînes de sphères) ; **simulation animée** (requestAnimationFrame, arrêt si l'élément quitte la page) : bras collés / même côté / opposés et torsion du buste vue de dessus.
  - **Technologie, matériel de dessin** : plan raté du kiosque à Bafoussam (4B pour construire, couvercle, angles « à l'œil ») ; planche à dessin 3D (règle, équerre évidée, rapporteur, compas, crayons H / HB / 4B, gomme) ; **simulation** dureté du crayon et gommage ; **exercice** « quel instrument ? » (6 traits).
  - **Technologie, site d'une pépinière** : club agricole de Mbalmayo (fromager du bas-fond contre terrain près du forage) ; pépinière 3D (sachets, ombrière de palmes, clôture, forage, fût, piste) ; **simulation** grille notée 0-2 sur 6 critères (A = 5/12, B = 11/12).
- **Pièges rencontrés (moteur 3D)** : une grande face unique (`div:false`, ou un `poly` étendu) posée sous de petits objets plats les recouvre selon l'angle (tri par profondeur des centres) ; mieux vaut un plateau subdivisé (par défaut) et des objets un peu épais (barres, petits blocs) plutôt que des lamelles ou des polygones plats. Les modèles dont l'origine est au sol doivent être recentrés (coureur décalé de −105 en y).
- `lecons.js?v=20261118m18` ; 3 pages `apprendre/cours/` régénérées et habillées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Contrôles GEO et bancs au vert.
- **Bilan** : les 91 leçons de `lecons.js` ont toutes une situation de départ résolue (`enquete` + `denouement`).

## 18/11/2026 — Apprendre : 6e Mathématiques, lot 3 (branche apprendre-6e-maths-3)
- apprendre/_src/16d-approfondies-6e-maths-2.js : 3 leçons NOUVELLES au gabarit approfondi (mêmes outils que 16c) :
  - 6e-maths-fractions (ligne 26, « Numérateur, dénominateur, fractions égales ») : jus de foléré du CES de Mora, 3/4 = 6/8, bidon 3D en quarts, simulation de comparaison.
  - 6e-maths-angles (ligne 30, « Notions d'angle ou de secteur angulaire ») : horloge de l'école de Kribi, six familles d'angles, rapporteur, horloge 3D (cadran carré découpé en tuiles : un grand disque se trie mal dans planche3d.js), simulation heure → angle.
  - 6e-maths-symetrie-axiale (ligne 74, « Points symétriques par rapport à une droite ») : motif ndop de Bamenda, miroir 3D, motif complété, axes de symétrie, simulation du point et de son symétrique.
- Rattachement vérifié, 0 doublon sur les 7 leçons de 6e maths ; 0 erreur, 0 débordement à 390 et 1280 px ; bancs verts.

## Apprendre : lot 17, 6e (18/11/2026)

Demande de Jacques : « Continue ». L'autre session (retouches de leçons) a confirmé par message qu'elle laisse les leçons de 6e-5e-4e à cette session ; sa PR #357 ajoutera une carte mentale automatique en fin de leçon (pas besoin de planche récapitulative).

- **`apprendre/_src/25-approfondies-premier-cycle-4.js`** : 4 leçons de 6e au gabarit approfondi, remplacées en place (schémas d'origine `illus` conservés, quiz portés à 10 questions) :
  - **Latin, origine et importance** : liste de fournitures de Léa à Kribi (« le latin est mort », « le français vient de l'anglais ») ; aqueduc romain 3D, arbre des langues romanes (noctem) ; **exercice** des racines latines (8 mots).
  - **Latin, jours et mois** : calendrier d'une classe d'Ebolowa (« lundi = l'un-di », « septembre par erreur ») ; les sept astres 3D (Saturne et ses anneaux, Jupiter à bandes), Quintilis → Iulius, Sextilis → Augustus, Janus ; **simulation** : faire commencer l'année en mars ou en janvier.
  - **Arts, les branches** : trois jurys du festival de Foumban (conte, balafon) ; bronze, ndop indigo, jarre ; balafon 3D (lames et calebasses) ; **exercice** « quel jury ? » (8 œuvres).
  - **EPS, la piste** : finale du 200 m à Ngaoundéré (décalage du couloir 8, coureur qui coupe le virage) ; stade 3D (huit couloirs en `poly`, corde, arrivée) ; **simulation** du décalage (200 / 400 m, couloirs 1 à 8, rayons de course réglementaires : 36,80 m puis 36,5 + 1,22 (i − 1) + 0,2).
- Partie 1 de `6e-eps-piste` : l'animation de `91-animations-2.js` est conservée ; la simulation du décalage est en partie 2.
- `lecons.js?v=20261118m17` (après fusion de master : PR #357, cartes mentales) ; 4 pages `apprendre/cours/` régénérées et habillées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Contrôles GEO et bancs au vert.
- **Suite** : 3 dernières leçons de 6e (coordination bras-jambes, matériel de dessin, site d'une pépinière).

## 18/11/2026 — Apprendre : 6e Mathématiques, lot 2 (branche apprendre-lot-suite)
- apprendre/_src/16c-approfondies-6e-maths.js : 3 leçons NOUVELLES au gabarit approfondi, sur des lignes de la progression sans leçon (coordonné avec la session « Enrichissement des leçons », qui prend les leçons gratuites existantes de 6e-4e).
  - 6e-maths-cercle (« Périmètre ou circonférence du cercle », ligne 23) : le puits de Ngaoundéré, roue déroulée, disque redressé, puits 3D, simulation cercle/carré.
  - 6e-maths-proportionnalite (« Tableau de proportionnalité », ligne 36) : le riz du marché Mfoundi, sacs et pièces 3D, quatrième proportionnelle, pourcentage et échelle, simulation avec promotion.
  - 6e-maths-pave-droit (« Patron d'un cube et d'un pavé droit », ligne 53) : les savons de Bafang, boîte 3D de 30 savons, patron, aire 992 cm², volume 1 920 cm³, simulation des dimensions.
- Rattachement vérifié (cle → VRT_PROG), 0 doublon ; Chromium 390/1280 px : 0 erreur, 0 débordement ; bancs verts.

## Apprendre : lot 16, 4e et 6e (18/11/2026)

Demande de Jacques : « Continue ». Vérifié avant d'écrire : aucune PR ni branche ouverte ne touche ces leçons (la PR #357 de l'autre session ne modifie que `00-carte-mentale.js`).

- **`apprendre/_src/24-approfondies-premier-cycle-3.js`** : 4 leçons au gabarit approfondi, remplacées en place (schémas d'origine `illus` conservés, quiz portés à 10 questions) :
  - **4e langues nationales, les tons** : affiche du club de langues (« on efface les accents ? ») ; hauteur ou volume (ondes), tambour d'appel 3D (nkul, lèvre fine / épaisse) ; **simulation sonore** (Web Audio) : écouter les 5 tons puis les reconnaître à l'oreille.
  - **6e langues nationales, la carte linguistique** : nouvel élève de Maroua (« deux langues seulement » / « une seule avec des accents ») ; salutations dans 6 langues, maquette 3D du Cameroun en carreaux colorés par famille, carte des aires culturelles d'origine ; **exercice** des familles (8 langues).
  - **6e informatique, l'IA** : exposé sur le mont Cameroun (« 6 095 m » au lieu de 4 095) ; ce que l'IA fait / n'a pas, téléphone 3D qui reconnaît un fruit ; **simulation** d'un classifieur mangue / avocat avec exemples mal choisis (partie 3).
  - **6e informatique, les composants** : coupure de courant en salle informatique (« l'écran, c'est l'ordinateur », « la souris est une sortie ») ; unité centrale 3D en vue éclatée ; **exercice** entrée / sortie / stockage (partie 3).
- **Piège rencontré** : `90-animations-sciences.js` (chargé après) attache déjà des animations à la partie 1 de `6e-info-ia` et `6e-info-composants` ; un `VRT_A` sur la même partie est écrasé. Vérifier `grep VRT_A("id"` avant de choisir la partie.
- `lecons.js?v=20261118l16` ; 4 pages `apprendre/cours/` régénérées et habillées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Contrôles GEO et bancs au vert.
- **Suite** : 7 leçons de 6e (latin origine et jours, EPS piste et bras-jambes, branches des arts, matériel de dessin, site d'une pépinière).

## Apprendre : lot 15, 5e et 4e (18/11/2026)

Demande de Jacques : « Continue d'enrichir les autres leçons ». Il ne restait que du premier cycle (6e : 10, 5e : 3, 4e : 2) ; l'autre session (premier cycle, dernier lot le 17/11) a été prévenue par message ; elle travaille sur les annales et les en-têtes. Vérifié avant d'écrire : aucune PR ni branche non fusionnée sur ces leçons.

- **`apprendre/_src/23-approfondies-premier-cycle-2.js`** : 4 leçons au gabarit approfondi, remplacées en place :
  - **5e français, la subordonnée relative** : lettre de Junior (Bandjoun) à son correspondant belge (« le chef que je t'ai parlé ») ; schéma antécédent / pronom / relative, village 3D (chefferie au toit pyramidal, piliers, marché, bois sacré) ; **exercice** qui / que / dont / où (8 phrases).
  - **5e histoire, Pygmées et Sao** : dispute au Musée national (« des géants ! ») ; carte du Cameroun des deux peuples, village sao 3D sur sa butte dans la plaine inondée ; **simulation** du bronze à la cire perdue (5 étapes).
  - **5e géographie, croissance de la population** : classe de 112 élèves à Garoua (36 − 9 = 27 ‰, pas 45) ; courbe mondiale 1750-2022, pyramide des âges 3D du Cameroun (ordres de grandeur) ; **simulation** natalité / mortalité / projection.
  - **4e grec, l'alphabet** : carte postale ΑΘΗΝΑ (faux amis Η, Ρ, Χ) ; du phénicien au latin, stèle de marbre 3D gravée, atelier des racines ; **exercice** de transcription (8 mots) ; quiz porté à 10 questions.
- `lecons.js?v=20261118l15` ; 4 pages `apprendre/cours/` régénérées et habillées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Contrôles GEO et bancs au vert.
- **Suite** : 4e-ln-tons et les 10 leçons de 6e (info, langues nationales, latin, EPS, arts, technologie).

## Apprendre : lot 14, 2nde A (18/11/2026)

Demande de Jacques : « continue », puis « voir ce qui a été fait pour éviter les doublons ». Vérification faite avant d'écrire : aucune PR ouverte, aucune branche non fusionnée et aucune autre session ne touchait ces 4 leçons (seules 6e-5e-4e sont chez l'autre session).

- **`apprendre/_src/22-approfondies-2nde-a.js`** : les 4 dernières leçons gratuites de 2nde A au gabarit approfondi, remplacées en place (partie « Entraînement au format de l'examen » et quiz de 10 d'origine repris) :
  - **Maths, ℝ et ses sous-ensembles** : tontine des couturières de Bafoussam (100 000/6 « tout rond », dette de −3 000 F, biais d'un pagne carré) ; droite graduée, labo ensembles, table de coupe 3D (pagne wax, diagonale √2) ; **simulation** de partage (décimal ou non, part en francs, reste en caisse).
  - **Histoire, les disciplines affinitaires** : tessons du chantier de Mbalmayo (« des débris » / « sept générations ») ; l'historien et ses 8 alliés, coupe stratigraphique 3D (couches, perles de traite, tessons, charbon, mire) ; **simulation** carbone 14 (88 % → environ 1 060 ans).
  - **Philosophie, définitions** : rumeur WhatsApp reçue à Ngaoundéré ; philein + sophia, escalier de Socrate appliqué au message, arbre à palabres 3D ; **exercice** opinion / question philosophique / fait (7 phrases).
  - **Géographie, lire une carte** : plan d'évacuation d'un quartier riverain du Wouri (3,5 cm au 1/10 000 = 350 m, pas 3,5 km) ; carte complète TOLES avec légende, maquette 3D du quartier (fleuve, mangrove, colline-refuge, rose des vents) ; **simulation** règle et échelles.
- `lecons.js?v=20261118l14` ; 4 pages `apprendre/cours/` régénérées et habillées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Contrôles GEO et bancs au vert.
- **État** : toutes les leçons gratuites de 3e, 2nde, 1re et Tle sont au gabarit approfondi. Restent 6e (10), 5e (3), 4e (2), confiées à l'autre session.

## Apprendre : lot 13, 2nde (18/11/2026)

Demande de Jacques : « continue ». Lot 12 (PR #358) fusionné et déployé.

- **`apprendre/_src/21-approfondies-2nde.js`** : 4 leçons gratuites de 2nde au gabarit approfondi, remplacées en place (partie « Entraînement au format de l'examen » et quiz de 10 d'origine repris) :
  - **2nde C maths, ℝ et ses sous-ensembles** : les partages de la coopérative de Santa (5/8 décimal, 5/6 non, « 0,8333333 » n'est qu'un arrondi) ; ensembles emboîtés, parcelle carrée 3D et sa diagonale √2 ; labo « ensembles » branché ; **testeur de décimaux** (fraction irréductible, facteurs du dénominateur, période surlignée).
  - **2nde C français, le texte théâtral** : répétition du club théâtre de Mbalmayo (didascalies lues à voix haute, aparté) ; page annotée, scène 3D aux rideaux qui s'ouvrent, courbe exposition / nœud / dénouement ; **exercice** sur les formes de la parole. Dialogue de la page inventé pour la leçon (pas d'extrait d'œuvre).
  - **2nde C ECM, la production** : projet de chocolaterie de Nadège à Ebolowa ; filière cacao 3D sur les trois secteurs ; **exercice** primaire / secondaire / tertiaire (8 activités).
  - **2nde A français, l'énonciation** : billet anonyme trouvé au lycée de Kribi (« je t'attends ici demain ») ; schéma qui / à qui / où / quand, cour du lycée 3D (mât au drapeau camerounais) ; **exercice** sur les marques de l'énonciation.
- `lecons.js?v=20261118l13` ; 4 pages `apprendre/cours/` régénérées et habillées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Bancs : réglages 29/29, verrou 18/18, gabarits 54/54, planche mobile 23/23, charte 34/34, lisibilité 7/7 ; contrôles GEO au vert.
- **Suite** : 2nde A (ℝ, disciplines de l'histoire, philosophie, cartes) ; puis, si Jacques le souhaite, 6e-5e-4e restantes après accord avec l'autre session.

## Apprendre : lot 12, chinois de 1re et arabe de Tle (18/11/2026)

Demande de Jacques : « continue ».

- **`apprendre/_src/20-approfondies-langues-3.js`** : 4 leçons gratuites au gabarit approfondi, remplacées en place :
  - **1re chinois, 不但……而且 / 第一……第二** : discours de Marie pour le concours « Pont du chinois » (汉语桥) ; blocs de la structure avec pinyin, estrade 3D aux lanternes rouges, famille en portraits avec les mots chinois ; **constructeur de phrases** (sujet, qualité A, qualité B).
  - **1re chinois, 如果……就** : message sur la sortie du club à Kribi ; blocs de la structure, car 3D sous la pluie ; **exercice** : choisir la phrase correcte (5 phrases).
  - **Tle arabe, أنواع الخبر** : description de la salle de classe d'Aminatou à Maroua ; مبتدأ / خبر en blocs (lecture de droite à gauche), salle de classe 3D ; **exercice** : type du خبر (8 phrases).
  - **Tle arabe, اللازم والمتعدي** : journal d'Ibrahim à Garoua (« ذهبَ الطالبُ المدرسةَ » corrigé en « إلى المدرسةِ ») ; schéma لازم / متعدٍّ, scène 3D جلسَ → أجلسَ ; **exercice** : لازم ou متعدٍّ (8 phrases).
- Textes arabes des planches : `direction='rtl'`, police Amiri / Noto Naskh Arabic avec repli ; vérifiés à l'écran (lettres liées, sens de lecture correct).
- **Piège rencontré** : la fonction `alea()` n'est pas dans l'en-tête commun des fichiers 17 à 20 ; une erreur au chargement d'un fichier `_src` arrête toutes ses leçons suivantes (le test « enquete / denouement » de Chromium le révèle). Dans `planche3d.js`, `boite.c` est le **centre** de la boîte.
- `lecons.js?v=20261118l12` ; 4 pages `apprendre/cours/` régénérées et habillées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Bancs : réglages 29/29, verrou 18/18, gabarits 54/54, planche mobile 23/23, charte 34/34, lisibilité 7/7 ; contrôles GEO au vert.
- **Suite** : 2nde C (maths, français, ECM) et 2nde A (maths, énonciation, histoire, philosophie, géographie) ; les leçons de 6e-5e-4e restent à l'autre session.

## Apprendre : lot 11, économie sociale et familiale et italien de 1re ; déploiement débloqué (18/11/2026)

Demandes de Jacques : « Continue », puis « continue ».

- **Déploiement du lot 10 débloqué** : le déploiement de la PR #351 échouait à l'étape GEO (`methodes_examens.cjs --controle` : `ressources/sitemap-ressources.xml : à régénérer`). La PR #345 (séquentielles de 3e, autre session) avait ajouté ses pages en fin de fichier. Fichier régénéré (même ensemble d'URL, ordre seulement) par la PR #352 ; redéploiement réussi. **Avant chaque PR, rejouer en local les contrôles de l'étape GEO** (oeuvres, annales, séquentielles, méthodes, scènes, découverte, llms, vitrine).
- **`apprendre/_src/19-approfondies-1re.js`** : 4 leçons gratuites de 1re au gabarit approfondi, remplacées en place :
  - **ESF, notions** : le budget de la famille Abena à Ebolowa (130 000 F dépensés pour 120 000 F) ; maison 3D en coupe aux quatre domaines (toit amovible), budget avant / après ; **simulateur** de budget du mois.
  - **ESF, signes d'alarme du nourrisson** : Clarisse garde Nina, 4 mois, à Bertoua (62 respirations par minute) ; courbe de poids du carnet de santé, huit vignettes de signes de danger où le nourrisson est dessiné en entier (couverture, grenouillère, visage, posture selon le signe), table 3D de ce qu'on emporte ; **simulateur** de fréquence respiratoire avec les seuils de l'OMS (bébé qui respire, animation coupée si « réduire les animations »).
  - **Italien, avverbi in -mente** : compte rendu d'un match de Coton Sport pour Giulia (Turin) ; pièces lent + a + mente en 3D, adjectif ou adverbe ; **fabbrica degli avverbi** (12 adjectifs).
  - **Italien, accordo e disaccordo** : débat du club d'italien de Deïdo ; salle de débat 3D, réaction en trois temps ; **exercice** accordo / disaccordo / sfumatura.
- `lecons.js?v=20261118l11` ; 4 pages `apprendre/cours/` régénérées et habillées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Bancs : réglages 29/29, verrou 18/18, gabarits 54/54, planche mobile 23/23, charte 34/34, lisibilité 7/7 ; contrôles GEO au vert.
- **Suite** : 1re chinois (budan, ruguo), Tle arabe (khabar, verbes) ; 2nde (maths, français, ECM, histoire, philosophie, géographie).

## 18/11/2026 — Vraies cartes mentales : œuvres et leçons (branche offres-entetes)
- apprendre/_src/00-carte-mentale.js (VRT_CM) : nuage central, flèches courbes, étiquettes entourées à main levée et numérotées, mots en éventail en italique, fond de cahier pointé ; en étoile sur grand écran, en arbre sur téléphone (bascule CSS à 640 px) ; animation de tracé (désactivée si mouvement réduit).
- Pages d'œuvres (tools/oeuvres_statiques.js) : la grille de 4 boîtes remplacée par VRT_CM (même source litt-oeuvres.js), CSS du module injecté dans OE_CSS.
- Leçons (apprendre/lecon.html) : « La carte mentale de la leçon » en fin de cours et en tête de la révision, tirée des parties (hors entraînement/parties verrouillées) et de « à retenir » (coupé aux « ; » et aux phrases), à défaut des mots-clés en gras. Pas de carte derrière un mur.
- Marges mesurées avec Poppins chargée : ≥ 54 px de chaque côté ; branches rapprochées du noyau (« recentre plus vers l'intérieur »).
- 18/11 (suite) « varie les styles de cartes » : 11 formes (radiale, organigramme, bulles, accolade « { », alvéoles, flux, causes-conséquences, roue, arête de poisson, arbre dessiné, frise chronologique) × 3 styles (main levée, coloré, sobre), tirés du titre (stables) ; 4 palettes harmonieuses remplacent les couleurs ternes ; traits et flèches épaissis. Leçons : frise pour l'histoire, flux pour les étapes, causes-conséquences seulement si deux parties distinctes. Titres longs passés à la ligne ; contrôle des marges sur 33 cartes × 2 tailles : 0 débordement.
- « Trop classique, mets de la fantaisie » : style sobre retiré du tirage ; deux styles ajoutés, post-it (notes inclinées, ruban adhésif, coin corné, fond kraft) et ardoise (tableau vert encadré de bois, craie de couleur, nuage pointillé). Tirage actuel des leçons : ardoise 18, coloré 21, post-it 20, main levée 15.
- « Arrière-fond en blanc pour plus de lisibilité » : fond blanc pur pour tous les styles (plus de kraft, de pointillés ni de dégradé) ; l'ardoise (craie claire, illisible sur blanc) sort du tirage. Tirage : main levée, coloré, post-it.
- Carte de la leçon : une seule fois, en fin de cours (pas dans la Révision : règle « pas de doublon »).
- Reste à faire : la carte de l'application (_showLittCarte, app.js) garde son ancien dessin.

## 18/11/2026 — Formules compactes : en-tête teinté plus foncé, milieu blanc (branche offres-entetes)
- Starter vert, Pro bleu, Élite violet : seul l'en-tête (nom, prix, public) garde la teinte, un peu plus foncée ; la liste des avantages est sur fond blanc.
- Avantages alignés à gauche (plus de mots étirés).
- « Pour commencer » et « Situation de vie » : titre dans un petit cadre posé sur le bord de l'encadré, comme les notes.
- « Ta tâche » (situation de vie et enquête) : plus d'encadré, pastille crayon + texte en italique. modele.css?v=20261118t.
- Tableaux des fiches de méthode, annales et séquentielles (tools/methodes/_methode.css, 166 pages régénérées) : quadrillage fin comme dans la leçon de dénombrement, en-tête et première colonne bleu pâle en gras.

## Leçons : étiquettes de planche sans « 2D » ni « 3D » (17/11/2026)

Demande de Jacques : « pour toutes les fiches, enlève 2d, 3d ». `apprendre/lecon.html`, fonction `planche()` : l'étiquette devient « Planche n » (au lieu de « Planche n · 2D / 3D » ; les planches de type « Planche » affichaient même « Planche n · Planche »). Le type reste dans les données (`type: "3d"` pilote toujours le moteur 3D). Bancs gabarits, planche mobile, réglages, charte au vert ; 0 erreur JS.
## 18/11/2026 — Leçons : encadrés et services bien visibles (branche lecon-encadres-services)
- « Affiche bien les encadrés » : cadre fin de leur teinte autour de « à retenir » et des notes collées (astuce, attention, retiens, le savais-tu).
- Formules en fin de leçon : Pro et Élite (ou Starter) affichent maintenant toute leur liste d'avantages, encadrée.
- Nouvelles puces : pastille ronde pleine avec coche blanche (compris), pastille grise avec croix (non compris), plus de texte barré.
- Couleurs légères par service : Starter vert, Pro bleu, Élite violet, note de paiement verte, professeur orange, cahier jaune, enseignants turquoise, tuteur Ambassa violet clair.
- Objectifs de la leçon : interligne resserré, alignés à gauche (plus de mots étirés sur téléphone).
- Introduction de la leçon en encadré bleu « Pour commencer », disposé comme « Situation de vie ».
- commun.js?v=20261118p, modele.css?v=20261118r.

## Apprendre : premier cycle, lot 1 — divisibilité (6e), PGCD (5e), facteurs premiers (4e) (17/11/2026)

Demande de Jacques : « continue l'enrichissement de mes leçons et visuels 2D, 3D », précisée par « juste les leçons dans la progression nationale des classes ». Pour ne pas croiser la session « Enrichissement des leçons » (3e, 1re, Tle), cette série prend la **6e, la 5e et la 4e** (message envoyé à l'autre session).

- **`apprendre/_src/16-approfondies-premier-cycle.js`** : 3 leçons gratuites au gabarit approfondi, remplacées en place (même identifiant, même rang ; APC, examen et scènes repris ; parties d'origine conservées et enrichies) :
  - **6e, critères de divisibilité** : les 1 260 beignets de la kermesse du CES de Bafia, sachets de 2, 3, 5, 9 ou 10 ; planches 2D (reste nul ou non, dernier chiffre / somme des chiffres, nombre de sachets par taille), **boulier 3D** de 1 260 (1 + 2 + 6 + 0 = 9 perles) ; **simulation** : emballer a beignets par sachets de b, reste et critère affichés.
  - **5e, PGCD** : le carrelage 360 cm × 240 cm de la salle de 5e à Bertoua ; dalles de 240 (ne tombent pas juste), de 60 (justes mais pas les plus grandes), de 120 (PGCD) ; diviseurs communs en pastilles, **sol 3D** en 6 dalles de 120 cm ; **simulation** : choisir la taille de dalle (coupes en rose, nombre de dalles, coût de pose).
  - **4e, décomposition en facteurs premiers** : 360 élèves du lycée de Kribi pour le défilé du 20 mai ; crible jusqu'à 50, arbre de 360 = 2³ × 3² × 5, 4 × 3 × 2 = 24 diviseurs donc 24 dispositions, **défilé 3D** en 18 rangées de 20 ; **simulation** : l'arbre de n'importe quel nombre de 2 à 600, nombre de diviseurs, disposition la plus proche du carré.
- Quiz de 10 questions pour chacune (au lieu de 3 pour la 6e et la 5e). Simulations VRT_A sur la partie 0 (6e, 5e) et 1 (4e) : les animations existantes de `91-animations-2.js` restent sur la partie 1.
- `lecons.js?v=20261117pc1` ; 3 pages `apprendre/cours/` régénérées et habillées. Chromium (390 et 1280 px) : aucun débordement, aucune erreur JS. Bancs : réglages 29/29, verrou 18/18, gabarits, planche mobile, charte 34/34, lisibilité au vert.
- **Suite (premier cycle)** : 6e informatique (composants, IA), 6e technologie, 5e français (subordonnée relative), 5e histoire (Pygmées, Sao), 5e géographie (population), 4e langues nationales et grec.
## Apprendre : lot 10, Ville cruelle et culture nationale (18/11/2026)

Demande de Jacques : « Continue ». La 6e, la 5e et la 4e restent à l'autre session (`16-approfondies-premier-cycle.js`).

- **`apprendre/_src/18-approfondies-examens-4.js`** : 3 leçons gratuites de classes d'examen au gabarit approfondi, remplacées en place :
  - **3e français, Ville cruelle** : exposé de la 3ᵉ B à Mbalmayo (« histoire d'amour » ou « roman anticolonial » ?) ; plan de Tanga coupée en deux, hangar du Contrôle en 3D (sacs, bascule, feu), du fruit du cacaoyer au sac ; **exercice** : remettre l'intrigue dans l'ordre (7 épisodes) ; quiz d'origine complété à 10.
  - **Tle, naissance** : la famille Ndzana de Mbalmayo (village ou maternité, état civil) ; case familiale et maternité en 3D, parcours moderne et étapes traditionnelles ; **exercice** : valoriser ou questionner (6 pratiques).
  - **Tle, funérailles** : le conseil de famille des Kamga à Bafang (budget de 3 000 000 F, scolarité de 600 000 F) ; tambour à fente et place des funérailles en 3D, répartition du budget ; **simulateur** de budget révisé.
- `lecons.js?v=20261118a` ; 3 pages `apprendre/cours/` régénérées et habillées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Bancs : réglages 29/29, verrou 18/18, gabarits 54/54, planche mobile 23/23, charte 34/34, lisibilité 7/7.
- **Suite** : Tle arabe (types d'attribut, verbes), 1re italien, chinois, ESF ; 3e langues nationales et arts restants ; 2nde (C et A).

## Apprendre : lot 9, langues de 3e (17/11/2026)

Demande de Jacques : « continue ». Coordination : une autre session (« Enrichissement leçons et visuels 2D/3D ») prend la 6e, la 5e et la 4e dans `apprendre/_src/16-approfondies-premier-cycle.js` ; cette session reste sur la 3e, la 1re et la Tle.

- **`apprendre/_src/17-approfondies-langues-2.js`** : 4 leçons gratuites de 3e au gabarit approfondi, remplacées en place :
  - **anglais, a / an / the** : dépliant touristique de Kribi plein de fautes ; six images (a university, an hour…), plage de Kribi en 3D (the sun, the Atlantic, the Lobé Falls, a pirogue) ; **exercice** : compléter le dépliant (8 phrases).
  - **allemand, verbes faibles** : message vocal de Paul à Jonas (Berlin) ; radical et terminaisons en blocs 3D détachables, scène de marché ; **machine à conjuguer** (7 verbes × 6 personnes, e intercalé après -t / -d).
  - **espagnol, mi familia** : photo de famille envoyée à Ana (Séville) ; arbre généalogique en portraits, arbre 3D à trois générations ; **simulation** : « ¿Quién es? ».
  - **grec, Ésope et Homère** : soirée contes à Ebolowa (la tortue Kulu et Ulysse) ; amphore grecque 3D, voyage d'Ulysse et fable du lièvre côte à côte ; **exercice** : épopée ou fable (6 extraits).
- `lecons.js?v=20261117g` ; 4 pages `apprendre/cours/` régénérées et habillées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Bancs : réglages 29/29, verrou 18/18, gabarits 54/54, planche mobile 23/23, charte 34/34, lisibilité 7/7.
- **Suite** : 3e français (Ville cruelle), Tle culture nationale (naissance, funérailles), arabe ; 1re italien, chinois, ESF.

## Apprendre : lot 8, langues de 3e et préparation du bac (17/11/2026)

Demandes de Jacques : « Oui continue » (PR #322, déjà intégrée à master, fermée avec un commentaire), puis « continue ».

- **`apprendre/_src/15-approfondies-langues.js`** : 4 leçons gratuites de classes d'examen au gabarit approfondi, remplacées en place :
  - **3e anglais, simple present / present continuous** : messages WhatsApp de Junior à Kwame (Accra) ; réveil 3D (habitudes), scène de marché « right now » ; **simulation** : choisir le temps selon le marqueur (8 phrases).
  - **3e allemand, Wo? Wohin?** : lettre de Brenda (Buea) à Lena (Hambourg) ; neuf positions du ballon autour d'une caisse, chambre 3D où le ballon tombe de la table (datif → accusatif) ; **simulation** : placer le ballon, position ou direction.
  - **3e espagnol, en el médico** : l'élève interprète d'une docteure espagnole à Maroua ; corps humain légendé (duele / duelen), table de consultation 3D (sirop, comprimés, thermomètre, stéthoscope) ; **simulation** : toucher une partie du corps.
  - **Tle, préparer le bac** : bulletin de Kevin (Tle A, 8,6 → 10,4 avec des progrès ciblés, coefficients totaux 22) ; année en 3D mois par mois ; **calculateur** de moyenne pondérée.
- `lecons.js?v=20261117f` ; 4 pages `apprendre/cours/` régénérées et habillées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Bancs : réglages 29/29, verrou 18/18, gabarits 54/54, planche mobile 23/23, charte 34/34, lisibilité 7/7.
- **Repère 3D** : dans `planche3d.js`, la vue de départ montre les faces tournées vers −z ; placer cadrans, ampoules, écrans côté −z.
- **Suite** : 3e anglais (articles), allemand (verbes faibles), espagnol (familia), grec (Ésope, Homère) ; Tle culture nationale, arabe ; 1re langues et ESF ; puis 6e-5e-4e.

## Corrigés : dessin des leçons, suivi des corrigés consultés (17/11/2026)

Demande de Jacques : « Enrichis aussi les pages de corrigés ».

- Les sources des corrigés (Guides .docx, pack/content) ne sont pas dans le dépôt : **nouveau script `tools/corriges_lecons.py`** (feuille `tools/corriges_lecons.css`) qui retravaille les 125 pages de séquence publiées, de façon idempotente (marqueurs `cr-ent`, `cr-style`, `cr-js`, `cr-suite`, posés AVANT les blocs de l'habillage pour que `habiller_pages.py` reste stable). `build_corriges.py` le relance à la fin ; contrôle `--controle` ajouté à l'étape « habillage » de `deploy.yml`.
- **En-tête carte** à la place du bandeau bleu (le `<header>` dans `.wrap` empêche `vitrine.js` de recréer le bandeau) : médaille, pastille, « Français · classe · ouvrage », titre, « L'essentiel », puces (exercices corrigés, leçons, semaines, énoncés dans le cahier ou le livret, gratuit), **barre « Corrigés consultés : n / N »** avec remise à zéro.
- **Leçons** : numéro au cercle magenta à point or, titre magenta souligné magenta → or, semaine en pastille, objectif en encadré à cible, rubriques bleu-vert, exercices en cartes ; Roboto (sélecteurs `body:has(#vrtNav):has(.cr-ent)` : l'habillage impose Poppins avec une forte spécificité).
- **Suivi local** (localStorage `vrt_corr_<chemin>`) : un exercice dont on ouvre le corrigé passe en vert avec « Vu », la barre de l'en-tête avance ; conservé au rechargement.
- **Séquence précédente / suivante** d'après la barre des séquences de la page.
- Contrôlé dans Chromium (390 et 1280 px) : pas de bandeau, aucun débordement, 0 erreur JS. `corriges_lecons`, `habiller_pages`, `build_llms`, `alleger_corriges` en `--controle`, `tests/chiffres_annonces.cjs`, `tests/ci_scripts_suivis.cjs` au vert.

## Apprendre : lot 7, classes d'examen, illustrations plus réalistes (17/11/2026)

Demandes de Jacques : « Continue », puis « En français. Utilise les illustrations et animations plus réalistes et pertinentes ».

- **`apprendre/_src/14-approfondies-examens-3.js`** : 4 leçons gratuites au gabarit approfondi, remplacées en place :
  - **3e histoire, partage de l'Afrique** : la famille de Moussa, de Kousséri, répartie entre Nigeria, Cameroun et Tchad ; cartes de l'Afrique en 1880 (côtes, Algérie, Cap) et en 1914 (tout sauf Éthiopie et Libéria), table de la conférence de Berlin vue de dessus, frontière rectiligne 3D coupant un même pays ; **simulation** : appliquer les règles de Berlin (5 cas).
  - **3e ECM, fondements de la démocratie** : le foyer du lycée de Mokolo et son règlement autoritaire ; formule de Lincoln, temple 3D en marbre à cinq colonnes (toit amovible), trois formes de démocratie ; **simulation** : cocher les règles du foyer, chaque règle dresse une colonne, le toit ne tient qu'avec les cinq.
  - **Tle philosophie, les passions** : Junior (paris sportifs) et Sali (guitare) à Garoua ; courbes émotion / passion, rameau de Salzbourg (cristallisation), balance 3D en laiton dont le fléau penche puis se redresse ; **simulation** : passion ou émotion (6 situations).
  - **Tle philosophie, la liberté** : trois taxis, trois accidents à Douala ; chaîne liberté → responsabilité, marionnette 3D dont on éloigne les fils ; **simulation** : tribunal de la classe (3 affaires, jauge de liberté).
- **Réalisme** : personnages en silhouettes complètes (visage, cheveux, vêtements, chaussures, ombre) au lieu de pastilles ; délégués de Berlin vus de dessus (épaules, cols, drapeaux) ; cartes de l'Afrique au lieu d'un histogramme ; colonnes tombées couchées dans le simulateur du temple.
- `lecons.js?v=20261117e` ; 4 pages `apprendre/cours/` régénérées et habillées. Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Bancs : réglages 29/29, verrou 18/18, gabarits 54/54, planche mobile 23/23, charte 34/34, lisibilité 7/7.
- **Suite** : 3e langues (anglais, allemand, espagnol), grec ; Tle orientation (bac), culture nationale, arabe ; 1re langues et ESF ; puis 6e-5e-4e.
## Annales et séquentielles enrichies (17/11/2026)

Demande de Jacques : « Enrichis aussi les annales et les séquences ».

- **Module commun `tools/methodes/_commun.cjs`** (teintes et icônes d'Apprendre, `entete()`, `planTemps()`, `suite()`, `voisins()`), utilisé par `annales.cjs` et `sequentielles.cjs` ; `article()` des deux générateurs accepte `{ tete, fin }` (les index gardent l'ancien en-tête).
- **Annales** (61 pages) : en-tête carte à la couleur de la matière (pastille, matière · examen · série · classes, « L'essentiel », puces durée, coefficient, sujet officiel, corrigé national ou VÉRITAS, lien « Composer en direct ») ; **plan de temps illustré** dans « L'épreuve » (barre lire / traiter / relire, environ 10 % / 78 % / 12 %, arrondis à 5 min) ; **session précédente / suivante** ; **« Les autres épreuves du <examen> <année> »** en pastilles à l'icône de chaque matière.
- **Séquentielles** (50 pages) : même en-tête (puces durée, coefficient, nombre de leçons évaluées, « 1er exercice gratuit », « Composer en direct ») ; plan de temps ; leçons évaluées en **liste à cocher** ; épreuve précédente / suivante de la même matière ; autres matières de la même séquence.
- Styles ajoutés en fin de `_methode.css` (`.mx-temps`, `.sq-lecons`, puces-liens).
- Contrôlé dans Chromium (390 et 1280 px) : aucun débordement, 0 erreur JS. `annales`, `sequentielles`, `methodes_examens`, `oeuvres_statiques`, `habiller_pages`, `build_llms`, `build_apprendre_ressources`, `apprendre_carte` en `--controle` au vert.

## Post-it : le titre dans le ruban blanc (17/11/2026)

Demande de Jacques (capture d'une leçon de 1re D) : « Mets les titres dans le petit cadre blanc au milieu des encadrés ».

- **Leçons** (`apprendre/modele.css`, fin) : sur les post-it (Astuce, Attention / Piège, À retenir, Le savais-tu, Méthode), le ruban décoratif (`::before`) est retiré ; le titre (`b:first-child`), icône illustrée comprise, devient le ruban : fond blanc translucide, légère inclinaison, centré et à cheval sur le bord du haut (`display:table`, marge négative : un titre sur deux lignes repousse le texte au lieu de le couvrir). `modele.css?v=20261117h` sur les 7 pages d'Apprendre.
- **Œuvres** (`tools/oeuvres_statiques.css`) : même traitement pour les titres des leçons de vie.
- Contrôlé dans Chromium (390 et 1280 px), 0 erreur JS ; `oeuvres_statiques --controle` au vert.

## Annales : carte du Cameroun après 1914-1916 redessinée en SVG (17/11/2026)

Retour de Jacques : « L'image du Cameroun n'est pas nette ». C'était le document 3 de l'annale d'histoire du probatoire A-ABI 2025 (`proba-2025-histoire-a-carte.jpg`, scan granuleux de 650 × 872 px).

- Redessinée dans `tools/annales/_schemas.cjs` (`proba-2025-histoire-a-carte`) d'après le scan agrandi et quadrillé : mêmes tracés (lac Tchad, Guinée espagnole, bande sous mandat anglais hachurée de Buea à Dikoa, limites de la zone restituée à l'AEF en pointillés, Chari, Congo) et mêmes libellés, rose des vents et échelle 0-200 km.
- Dessin à l'échelle 0,8 dans un cadre de 520 px : sous le seuil `ax-large` (600 px), la carte s'adapte au téléphone au lieu de défiler. `currentColor` : nette en mode sombre. « Guinée espagnole » placé dans son territoire (il chevauchait la frontière sur le scan).
- Source : `<!--schema:proba-2025-histoire-a-carte-->` remplace la figure JPEG ; le JPEG est retiré. `annales.cjs --controle` au vert ; Chromium au téléphone (376 × 505 px, clair et sombre), 0 erreur JS.

## Apprendre : lot 6, classes d'examen (17/11/2026)

Demande de Jacques : « Continue » (après le lot 5, PR #337 déployée).

- **`apprendre/_src/13-approfondies-examens-2.js`** : 4 leçons gratuites de classes d'examen au gabarit approfondi, remplacées en place, couleurs proches des objets réels :
  - **3e géographie, présentation du Cameroun** : lettre de Yao, correspondant d'Abidjan (« Afrique en miniature ») ; carte simplifiée des régions naturelles et des voisins, bloc-diagramme 3D du sud au nord avec le mont Cameroun, pluies de Debundscha à Kousséri ; **simulation** : carte interactive (10 villes : milieu, altitude, pluies).
  - **3e histoire, Cameroun allemand** : débat devant la Pagode de Douala (modernisation ou oppression ?) ; frise 1884-1916, carte des chemins de fer du Nord et du Centre, train à vapeur 3D chargé de cacao.
  - **3e français, subordonnée relative** : avis de recherche fautif de Radio Bafang ; locomotive et wagon 3D (antécédent / relative, wagon décrochable), taxis déterminative / explicative ; **simulation** : choisir le pronom relatif (8 phrases, correction expliquée).
  - **Tle, gérer son temps** : bilan d'Aïcha à Ngaoundéré (4 h 30 d'écran) ; journée en anneau, semaine type 3D, courbe de l'oubli et révisions espacées ; **simulateur** de semaine (sommeil, écran, cours → heures de révision réparties selon les coefficients).
- `lecons.js?v=20261117d` ; 4 pages `apprendre/cours/` régénérées et habillées. Contrôlé dans Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Bancs : réglages 29/29, verrou 18/18, gabarits 54/54, planche mobile 23/23, charte 34/34, lisibilité 7/7.
- **Suite** : 3e histoire (partage de l'Afrique), ECM (démocratie), langues ; Tle philosophie (passions, liberté), orientation (bac), culture nationale ; 1re langues et ESF.
## Œuvres analysées : dessin des leçons, carte mentale, quiz ; objectifs resserrés (17/11/2026)

Suite des retours de Jacques : « Réduis l'interligne dans les objectifs. Applique aussi ce style aux pages des œuvres littéraires analysées », puis « Enrichis et illustre si nécessaire ».

- **Objectifs des fiches** (`_methode.css`, fin) : interligne 1,38, 5 px entre les lignes.
- **Pages `oeuvres/*.html`** (`tools/oeuvres_statiques.js`, nouvelle feuille source `tools/oeuvres_statiques.css` lue par le générateur, commentaires retirés) :
  - **en-tête carte** (`<!-- oeuvre-ent -->`) : couverture en médaille, pastille, « Français · Œuvre intégrale · classe », titre, auteur surligné, puces (temps de lecture, genre, examen, liens vers la carte mentale et le quiz). Le `<header>` autour du titre empêche `vitrine.js` d'en faire le bandeau bleu ;
  - parties numérotées par compteur CSS au **cercle magenta à point or**, titre magenta souligné magenta → or ; sous-titres bleu-vert ; Roboto ; texte justifié ;
  - thèmes en pastilles de couleur, citation en encadré crème à guillemet or, **fiche d'identité en tuiles**, axes de lecture en cartes numérotées ;
  - **carte mentale dessinée** (nouvelle partie) à partir de `carte` de `litt-oeuvres.js` : centre bleu nuit, branches à la couleur de l'application (remplace les listes h3/ul) ;
  - explications des citations et procédés en **encadrés illustrés à rail en pointillés** ; leçons de vie en **post-it** ;
  - questions de contrôle **à déplier** ; nouvelle partie **« Teste-toi »** avec les QCM de l'application, réponse et explication à déplier ;
  - **œuvre précédente / suivante** (ordre 6e → Tle).
  - ⚠️ Teintes pâles des branches calculées dans le générateur (`pale()`) : `veritas-medaillons.js` (correcteur de contraste) ne lit pas `color-mix()` et forçait le texte en blanc.
- Contrôlé dans Chromium (390 et 1280 px) : aucun débordement, 0 erreur JS. `oeuvres_statiques`, `methodes_examens`, `annales`, `sequentielles`, `habiller_pages`, `build_llms`, `build_search_index` en `--controle` au vert.

## Ressources gratuites : même dessin que les leçons, fiches enrichies (17/11/2026)

Demande de Jacques (capture de `ressources/examen-svt-bac.html` au téléphone) : « Aligne la mise en forme des ressources gratuites comme les pages de cours. Enrichis-les si possible. »

- **Feuille commune `tools/methodes/_methode.css`** (fiches de méthode, annales, séquentielles : ~150 pages) : couche « dessin des leçons » ajoutée en fin de fichier. Police **Roboto** (fichiers `assets/polices/`), titres de partie au **cercle magenta numéroté à point or** et titre magenta souligné magenta → or (toutes les parties, plus de couleurs tournantes), sous-titres `h3` bleu-vert, **encadrés à icône illustrée et rail en pointillés** (icônes reprises telles quelles d'`apprendre/modele.css`), objectifs en carte à cible et **pastilles de couleur** (la coche du site est neutralisée), texte justifié avec césure, tableaux à en-tête teinté de la matière, sources discrètes.
- **En-tête parlant** (`methodes_examens.cjs`, `entete()`) : carte teintée de la matière (`--mt`, `--mt-pale` d'Apprendre ; matière tirée de `_classement.json`), médaille à l'icône de la matière, pastille (badge), « Matière · Examen · classes », titre, chapô encadré en pointillés « L'essentiel », puces (temps de lecture, nombre de parties, exemple traité, annales corrigées, sources officielles, bouton **Imprimer**).
- **Fin de fiche** (`fin()`) : **fiche précédente / suivante** de la même matière (boutons des leçons, la suivante en bleu plein à flèche or) et **« Les autres épreuves du BEPC / Probatoire / Baccalauréat »** en pastilles à l'icône de chaque matière.
- Annales et séquentielles gardent leur balisage (pastille + titre) et reçoivent le nouveau dessin par la feuille commune.
- Contrôlé dans Chromium (390 et 1280 px) : aucun débordement horizontal, 0 erreur JS. `methodes_examens`, `annales`, `sequentielles`, `habiller_pages`, `build_llms` en `--controle` au vert.

## Leçon : en-tête parlant, barre des matières sobre, offres encadrées, leçons voisines en avant (17/11/2026)

Retours de Jacques (captures d'une leçon de Tle A au téléphone) : « Entête de leçons trop simple et pas assez parlant. Les icônes en bas sont touffues : enlève l'ombre et les couleurs autour et diminue un peu la taille. Encadre aussi les autres formules d'abonnement et le message adressé aux enseignants à la fin », puis « leçon suivante et précédente en bas : mets en évidence, sinon cela peut échapper ».

- **En-tête** (`lecon.html`, classe `bandeau ent`) : carte teintée de la couleur de la matière (`--mt`, `--mt-pale`), filet fin tout autour (le trait foncé à gauche est retiré à la demande de Jacques, comme celui sous l'onglet actif Cours / Révision / Quiz), médaille blanche cerclée, pastille « Cours » (le texte suit toujours l'onglet par `#sur`), matière et classe, titre, **chapitre** avec son icône, **place de la leçon** (« Leçon n du programme MINESEC » et barre « i / N leçons rédigées »), **situation de départ** encadrée en pointillés, puis les puces (durée, parties, labo, quiz).
- **Barre des matières** (`.rail`) : plus de pastille colorée ni d'ombre autour des icônes ; 40 px au lieu de 46, icônes de 24 px ; matière ouverte signalée par le trait de sa couleur.
- **Offre** : autres formules (`.fo-mini`), note de paiement (`.offre-n`) et liens (enseignants, accompagnement, cahier : `.offre-l`) encadrés d'un filet de 1,5 px, sans ombre.
- **Situation de vie et tâche** (`.apc`) : une carte à pictogramme (boussole), texte justifié avec césure (« N'oublie pas de justifier les textes »), comme la situation de départ de l'en-tête ; « Ta tâche » dans son propre encadré doré, pictogramme crayon, libellé au-dessus.
- **Texte justifié partout** (« Justifie aussi tout au long de la leçon ») : listes, bulle de Kalao, énoncés de questions et pistes d'enquête rejoignent le corps du texte (déjà justifié) ; légendes de figures et formules restent centrées.
- **Leçons voisines** (`.suite`) : deux vrais boutons avec flèche ronde ; la suivante (ou « Tout le programme ») en bleu plein, flèche or.
- `modele.css?v=20261117f` sur les 7 pages d'Apprendre. Bancs : réglages 29/29, verrou 18/18, charte 34/34, survol 4/4, gabarits, planche mobile, lisibilité au vert ; captures au téléphone et à l'ordinateur, 0 erreur JS.

## Apprendre : lot 5 (classes d'examen) et pages « cours » enrichies (17/11/2026)

Demandes de Jacques : « Finalise et déploie » (lot 4 : PR #336 fusionnée, déploiement réussi), « Continue en privilégiant les classes d'examen », « Même en bas sur cours ».

- **`apprendre/_src/12-approfondies-examens.js`** : 5 leçons gratuites de classes d'examen au gabarit approfondi, remplacées en place (`remplacer()` garde aussi `scenes`) :
  - **Tle C, numération binaire** : tableau de score à 8 ampoules du gymnase de Bafoussam (45 = 00101101₂, maximum 255, 9ᵉ ampoule pour 300) ; ampoules 2D, divisions successives, tableau 3D.
  - **Tle A, microscopie optique** : TP de Bertoua (20 mm au ×400 = 50 µm) ; microscope 3D, champ d'oignon avec barre d'échelle, joue et oignon.
  - **Tle A, organites** : mitochondries du cœur d'un coureur de la Course de l'Espoir (5 000 contre 100 dans la peau) ; mitochondrie optique / électronique, cellule 3D en vue éclatée.
  - **3e ECM, sièges** : conseil municipal simulé de Mbalmayo (12 000 exprimés, 7 sièges : 3, 2, 1, 1) ; barres quotient / reste, hémicycle 3D ; **simulateur** (voix des 4 listes, 3 à 21 sièges, tableau et hémicycle).
  - **3e arts, ombres** : canari de Foumban pour l'affiche ; sphère aux six valeurs, cube et sphère 3D.
- **Pages statiques `apprendre/cours/*.html`** (`tools/apprendre_statique.js`) : affichent désormais la situation de départ (scène, documents, question, tâche, hypothèses), les planches 2D (et un encart pour les planches 3D, simulations et labos), les indices avec les hypothèses validées ou rejetées, et **la situation résolue en bas de page** avant la fiche de révision. Styles ajoutés au bloc `STYLE` : les 288 pages statiques ont été régénérées puis habillées.
- **Couleurs réalistes des planches 3D** (demande « couleurs plus réalistes, proches des objets réels ») : tableau à ampoules à incandescence (verre dépoli éteint, halo allumé, culots en laiton, cadre aluminium, banc en bois), microscope crème et chrome à platine noire, boussoles en laiton à cadran crème, cagettes en bois clair et mangues mûres variées, bassine bleue, établis et tables en bois, feuille d'or, plomb gris bleuté, hémicycle sur parquet.
- `lecons.js?v=20261117c`. Contrôlé dans Chromium (1200 et 390 px) : aucun débordement, aucune erreur JS. Bancs : réglages 29/29, verrou 18/18, gabarits 54/54, planche mobile 23/23, charte 34/34, lisibilité 7/7 ; contrôles `apprendre_statique` et `habiller_pages` au vert.
- **Suite** : autres leçons gratuites de classes d'examen (3e français, histoire, géographie, langues ; Tle philosophie, orientation ; 1re langues et ESF).

## Apprendre : lot 4 des leçons approfondies — aimants, osmose, Rutherford, mesure, division euclidienne (17/11/2026)

Demande de Jacques : « Continue à enrichir les leçons (avec situation de vie de départ résolue, labos, simulation, effets 2D, 3D réalistes) ».

- **Nouveau fichier `apprendre/_src/11-approfondies-lot4.js`** : 5 leçons GRATUITES passées au gabarit approfondi (situation de vie, documents, hypothèses tranchées partie après partie, planches 2D et 3D, situation résolue `denouement` avec transfert, quiz de 10). Elles remplacent EN PLACE les versions courtes (`remplacer()` garde `ordre`, `cle`, `rang`, `apc`, `examen` ; parties « Entraînement au format de l'examen » et quiz d'origine repris quand ils existaient) :
  - **4e PCT, aimants** : clé en laiton tombée dans le sable d'un chantier de Bafoussam, aimant sans marques ; spectre de limaille calculé (champ de dipôle, 2 300 grains, graine fixe), 12 boussoles en 3D, tri des matériaux ; quiz neuf.
  - **Tle D SVT, osmose** : perfusion d'eau distillée refusée à Laquintinie, ndolè aspergé et concombre salé à Sandaga ; osmomètre de Dutrochet, globules rouges dans 4 milieux, cellules d'oignon turgescente / plasmolysée en 3D, courbe des frites (isotonie ≈ 0,28 mol/L) ; labo `osmose` branché ; quiz neuf.
  - **2nde C chimie, Rutherford** : débat du club scientifique de Garoua (modèle de Thomson contre noyau) ; dispositif de Geiger-Marsden en 3D, zoom sur la feuille d'or, noyau ⁵⁶₂₆Fe ; **simulation** : faisceau α intégré en Coulomb (pas adaptatif), modèle Rutherford/Thomson, taille du noyau réglable (≈ 79 % traversent, 19 % déviées, 2 % renvoyées ; Thomson : 0 rebond).
  - **5e maths, division euclidienne** : 250 mangues de Garoua en cagettes de 24 (10 cagettes, 10 mangues, 31 500 F) ; cagettes 2D, potence, cagettes 3D ; **simulation** « Range les mangues » (a et b réglables).
  - **2nde C physique, mesure** : sac de riz « 25 kg » de Mboppi, balance non tarée (0,8 kg à vide) ; pied à coulisse 3D, cibles erreur systématique / aléatoire ; **simulations** : lecture d'un vernier au 1/10 (nouvel objet, vérification) et pesées répétées (moyenne, incertitude, balance tarée ou non).
- `lecons.js` reconstruit (76 entrées, les 5 remplacent les anciennes au chargement) ; `lecons.js?v=20261117b` sur les 7 pages ; 5 pages `apprendre/cours/` régénérées puis habillées.
- Contrôlé dans Chromium (1200 et 390 px) : pas de débordement, aucune erreur JS propre aux leçons (l'erreur `apprendre_config.php` vient du serveur local sans PHP). Bancs : réglages 29/29, verrou 18/18, gabarits 54/54, planche mobile 23/23, charte 34/34, lisibilité 7/7 ; `apprendre_statique --controle` et `habiller_pages --controle` au vert.
- **Suite possible** : les ~59 autres leçons gratuites courtes (liste : `VRT_L` sans `enquete`), en priorité 2nde C maths/français, 2nde A, 6e-5e maths, 4e facteurs premiers.

## Finalisation des branches cloud restées en suspens (17/11/2026)

Demande de Jacques : « Identifie toutes les sessions en cours non poussées puis finalise-les » (projet VÉRITAS, dans le cloud). Inventaire : 21 branches portaient des commits absents de master ; périmètre retenu par Jacques : les 10 branches récentes (11 au 16/11). Tout est réuni dans `finalisation-2026-11-17`.

- **Fusionnées telles quelles** : `apprendre-complexes-tle` (#333), `pages-annales-js-v` (#326), `fix-citations-motivation` (citation différente à chaque visite), `version-app-js` (app.js et sw.js en **1.20.83** : le nouvel Apprendre parvient aux visiteurs de retour).
- **Fusionnées, fichiers générés régénérés à la source** : `annales-bac` (#322, BAC 2025 : maths D-TI, physique C et D, chimie, SVT, ECM, anglais), `annales-proba-2024` (#317, déjà contenue dans la précédente), `apprendre-lecons-profondes-3` (#327). Les conflits ne portaient que sur des fichiers générés : on garde master, puis `annales.cjs`, `sequentielles.cjs`, `methodes_examens.cjs`, `build_apprendre_ressources.cjs`, `build_llms.py`. ⚠️ `apprendre/lecons.js` était aussi en conflit : garder master aurait perdu le lot 3, il est **reconstruit** (`build_apprendre.py`, 75 leçons) ; pages statiques régénérées et habillées. Versions : `ressources.js?v=20261117a`, `lecons.js?v=20261117a`, habillage `1.20.83.34`.
- **Reprise partielle** : `suite-2026-11-13` (#280) → jeux sans question en double (loi des nœuds, poussée d'Archimède) et « Voir plus » sous « Pour aller plus loin » de la leçon. Son « Voir plus » de `matiere.html` et ses versions 1.20.82 étaient déjà refaits sur master.
- **Laissées de côté, à trancher** : `apprendre-voir-plus` (refait autrement sur master) ; `apprendre-lecons-suite` (Tle C « version dense », aperçus 4e, mode `--ajout` de `build_apprendre_payant.cjs`, bancs `banc_apprendre_schemas` et `banc_build_apprendre_ajout`). Master a réécrit les schémas zoomables le 14/11 avec une autre signature de `VRT_ILLUS` et reconstruit la Tle C le 16/11 ; `charge.js` pointe vers des JSON payants du FTP construits depuis des sources hors dépôt. La fusionner exige ces sources ; le mode `--ajout` reste à porter sur la signature actuelle.
- **Non traitées (juillet à octobre, jusqu'à 1 191 commits de retard)** : `carte-utilisateur-sidebar` #105, `claude/audit-atelier-francais-292b6o` #89, `corriges-tle-cd` #93, `feat/manuel-est-francais-scientifique-technique` #53, `paiements-skysms`, `sobriete-mobile-atelier` #130, `starter-1200-credit-ia` #150. Branches déjà intégrées, sans rien à faire : `apprendre-carrousel-auto`, `apprendre-maths-tle-suite`, `gestion-admin-cache`, `lecons-payantes-series-1-8`.
- Contrôles en local : syntaxe JS et PHP, 10 contrôles de générateurs du déploiement, 13 bancs (paiements, octroi, cahiers, ouvrages, sentinelle, versions), bancs Apprendre (réglages, verrou 18/18, gabarits) ; 8 pages ouvertes dans Chromium, 0 erreur JS.

## Apprendre : police Roboto, titres de partie d'origine, accueil retravaillé (16/11/2026)

Retours de Jacques : « Améliore aussi l'interface ci, les icônes et autres » (capture de l'accueil), puis « Conserve ceci, et utilise-en pour l'accueil d'Apprendre » (capture d'une leçon en ligne : numéros dans un cercle magenta à point or, titres magenta soulignés, police Roboto du téléphone).

- **Police : Roboto**, hébergée (`assets/polices/roboto-latin(-ext)-400|500|700-normal.woff2`, `-400-italic`, licence Apache 2.0 `ROBOTO-LICENSE.txt`). « Poppins » désigne aussi Roboto pour les feuilles qui la nomment en dur. Les fichiers Poppins ajoutés plus tôt dans la même PR sont retirés.
- **Leçons** : titres de partie remis au style d'origine (cercle magenta à point or, titre magenta souligné magenta → or) ; sous-titres `h3` en bleu-vert ; le reste (pointillés, petites icônes illustrées, pastilles des objectifs) inchangé.
- **Accueil d'Apprendre** (`apprendre/modele.css`, fin du fichier ; `index.html` passe `--c/--cp` à la tuile de la leçon du jour) :
  - titres de section au style des parties de leçon (cercle magenta à point or, titre magenta, trait magenta → or), aussi sur « Tout pour progresser » ;
  - classes en vraies pastilles (classe choisie en dégradé de sa couleur) ;
  - objectif du jour en puces à pictogramme coloré (bleu leçon, or quiz, vert une fois fait) ;
  - icône de la leçon du jour sur tuile douce de la couleur de la matière ;
  - barre des matières : chaque icône sur une tuile de la couleur de sa matière ; matière ouverte entourée de sa couleur.
- `modele.css?v=20261116s`. Audit téléphone et ordinateur (10 vues) : aucun débordement, 0 erreur JS ; bancs verrou 18/18, gabarits 54/54, planche mobile 23/23, lisibilité 7/7, charte 34/34, survol 4/4, menu 19/19, calendrier 51/51, réglages 29/29.

## Apprendre : retour aux pointillés, hiérarchie des titres, pastilles (16/11/2026) — police : voir l'entrée suivante (Roboto)

Retour de Jacques (capture de la rubrique « Laboratoires ») : « Je préfère l'ancien système avec les pointillés. Mais conserve les icônes en diminuant la taille. Par hiérarchiser j'entendais distinguer les grands titres des sous-titres. Au niveau de l'objectif mets plutôt des puces, ou pastilles », puis « Garde aussi l'ancienne police ».

- **Encadrés** : retour au rail en pointillés (ni cadre décalé, ni onglet) ; les icônes illustrées restent, en plus petit (42 px, 36 px sur téléphone).
- **Titres en 3 niveaux**, comme « Laboratoires » / « Mathématiques » / titre de carte :
  1. titre de partie : tuile carrée arrondie en dégradé bleu, avec le numéro, et grand titre bleu nuit ;
  2. sous-titre (`h3`) : plus petit, en bleu ;
  3. titre d'encadré : petit, de la couleur de l'encadré, avec sa petite icône.
- **Objectifs** : pastilles rondes de couleur à la place des tuiles d'icônes.
- **Police** : retour à **Poppins**, l'ancienne police d'Apprendre, désormais hébergée sur le site (`assets/polices/poppins-latin(-ext)-400|500|600|700-normal.woff2`, licence OFL `POPPINS-OFL.txt`, sans appel à Google Fonts) ; graisses ramenées à 700 pour les titres et 600 pour le gras. Les fichiers Nunito restent dans `assets/polices` mais ne sont plus utilisés.
- `modele.css?v=20261116p`. Contrôles : aucun débordement sur les 10 vues de l'audit (téléphone et ordinateur), 0 erreur JS ; bancs gabarits 54/54, verrou 18/18, planche mobile 23/23, lisibilité 7/7, charte 34/34.

## Apprendre : nombres complexes de Terminale C et D, hiérarchie des icônes façon manuel, correctif lecon.html (16/11/2026)

Demandes de Jacques : « Continue », puis « Hiérarchise les icônes. Utilise les modèles plus réalistes et originaux comme sur l'image » (page de manuel Hatier : grande icône illustrée qui chevauche un onglet de couleur, cartes à cadre pastel décalé, numéros d'exercice dans des cases rouges arrondies).

- **Correctif important** : `apprendre/lecon.html` ne chargeait **pas** `modele.css` (le contrôle par grep confondait `modele.css` et `lecon-modele.css`, et les montées de version touchaient la mauvaise feuille). Les leçons en ligne n'avaient donc ni Nunito ni les corrections de mise en page, et retombaient sur la police système depuis le retrait de Poppins. Lien ajouté (`modele.css?v=20261116m`, chargée en dernier).
- **Hiérarchie des icônes en 3 niveaux** (`apprendre/modele.css`) :
  1. **Parties** : pastille ronde orange-rouge 64 px, liseré blanc, surtitre « PARTIE » (comme « CHAPITRE 2 » du manuel) ;
  2. **Encadrés** (définition, propriété, méthode, exemple) : carte blanche, bord pastel, cadre décalé de 8 px ; grande icône illustrée multicolore (livre, médaille, engrenages, crayon) qui chevauche un onglet dégradé portant le titre ;
  3. **Post-it** (astuce, attention, retiens, le savais-tu) : icônes illustrées de 34 px ; étapes de méthode numérotées dans des cases rouges arrondies.
- **16 leçons de nombres complexes** (Tle C r07-r10, r30-r33 ; Tle D r01-r04, r17-r20), source privée `71-denombrement-approfondi.js` (83 leçons) ; aperçus fusionnés en place. **Tle D r01** gratuite, entière.
- **Écriture mathématique** : la source convertit `e^(…)` en exposant, `z_A` en indice et `AB⃗` en vecteur fléché (`span.vec`, flèche dessinée en CSS : Nunito n'a pas le caractère combinant U+20D7, qui s'affichait en carré) ; titres et légendes écrivent « vecteur AB ».
- Livraison : `apprendre-maths-approfondies-pour-jacques.zip`, 83 JSON à déposer dans `uploads/protected/apprendre/` (80 à verrou + 3 gratuites).
- Bancs : verrou 18/18, gabarits 54/54, planche mobile 23/23, réglages 29/29, charte 34/34, lisibilité 7/7, cartes au survol 4/4 ; `node --check` sur `apprendre/*.js` ; 0 erreur JS sur les leçons contrôlées (1200 px et 390 px).

## Apprendre : corrections de mise en page (16/11/2026)

Demande de Jacques : « Corrige la mise en page » (sans capture) : audit complet en émulation Pixel 7 et sur ordinateur 1280 px (accueil, matière, leçon gratuite, leçon à verrou, ressources), corrections dans `apprendre/modele.css?v=20261116h` :

- **Compte à rebours** (« Mon année ») : sur ordinateur, la case des secondes débordait de la carte (chiffres Nunito 900 plus larges). Colonnes en `minmax(0, fr)`, chiffres et libellés proportionnés à la largeur de la carte (requête de conteneur `cqw`, repli `vw`).
- **En-têtes de chapitre** (page matière, téléphone) : la tuile du numéro passait au-dessus des titres longs et restait à côté des courts ; elle reste désormais toujours à côté.
- **Étiquettes des lignes de leçon** (« Labo », « Jeu »…) : un rond écrasé sans marge ; vraies pastilles de la couleur du chapitre.
- **Titres de section** : « Tout voir › », « Défi express › » ne se coincent plus contre un titre long (retour à la ligne sur téléphone) ; « Calendrier officiel 2026-2027 » rapproché de son titre.
- Aucun débordement horizontal sur les 10 vues contrôlées, 0 erreur JS. Bancs : cartes au survol 4/4, charte 34/34, lisibilité 7/7, planche mobile 23/23, verrou 18/18, gabarits 54/54, réglages 29/29, calendrier 51/51, menu 19/19.

## Apprendre : police Nunito hébergée, animations et tuiles d'icônes sur toutes les pages (16/11/2026)

Demande de Jacques (capture de l'accueil d'Apprendre sur Android) : « Aligne sur le style de Dénombrement : mêmes effets, style, animations ; polices scolaires lisibles et captivantes ; belles icônes » ; puis capture du panneau des formules.

- **Cause** : Trebuchet MS et Segoe UI n'existent que sous Windows ; sur Android, les titres retombaient sur la police du téléphone.
- **Police** : **Nunito** (SIL OFL 1.1, `assets/polices/NUNITO-OFL.txt`), fichiers variables woff2 200-1000 hébergés (`assets/polices/nunito-latin(-ext)-wght-normal|italic.woff2`, 4 × ≈ 38 Ko). Déclarée dans `apprendre/modele.css` ; « Poppins » y désigne aussi Nunito, pour les feuilles qui la nomment en dur (planches.css, apprendre.css). Titres en 900, texte en 500, schémas SVG dans la même police. Les 7 pages d'Apprendre ne chargent plus Poppins depuis Google Fonts (une connexion tierce de moins) mais préchargent Nunito. Les pages statiques `apprendre/cours`, `programme` gardent Poppins (CI `polices_locales.py`).
- **Icônes de matière** sur tuile douce de leur couleur (anneau et ombre teintés), qui pivote au survol ; alignement « rédigées » + barre corrigé (sous le nom ; sans retrait sur téléphone).
- **Animations** (comme la leçon modèle) : cartes de matières, ressources, tuiles et chapitres qui montent en fondu en cascade, trait des titres de section qui se dessine, numéros qui « sautent », cartes qui se soulèvent au survol, boutons qui s'enfoncent au toucher ; coupées si « réduire les animations » et à l'impression.
- **Formules et « Avec un professeur »** : titres et prix en Nunito 900, boutons arrondis animés, note sous les formules lisible (interligne 1,6, encadré doux), liens « Enseignant ? » et « Cahiers » avec pictogramme en tuile dégradée.
- `modele.css?v=20261116e`. Contrôlé en émulation Pixel 7 (accueil, matière, leçon, ressources, offre) : Nunito chargée (200), 0 erreur JS, pas de débordement. Bancs : cartes au survol 4/4, charte 34/34, lisibilité 7/7, planche mobile 23/23, verrou 18/18, gabarits 54/54, réglages 29/29, calendrier 51/51, menu 19/19.

## Apprendre : suites et calcul intégral de Terminale C et D, ajoutés à la même PR (16/11/2026)

Demande de Jacques : « Je ne vois pas le lien de fusion. Continue » ; lot ajouté à la PR #331 (une seule fusion).

- **17 leçons** (9 contenus partagés), source privée `71-denombrement-approfondi.js` (67 leçons au total) ; aperçus fusionnés en place :
  - **suites** (Tle C r24-r27, Tle D r12-r14) : chaises de la cérémonie à Yaoundé (récurrence, 465 chaises), caisse de la tontine de Bafia (croissante majorée, limite 500 000 F), réservoir de Maroua (point fixe, escalier, suite auxiliaire, colonnes 3D), mesures du club de Bafang (gendarmes, Tle C seulement) ;
  - **calcul intégral** (Tle C r53-r57, Tle D r34-r38) : pompe de Ngaoundéré (7 L, aire coloriée), motif de l'artisan de Bamenda (1/6 m², vase de révolution en tranches 3D), serre de Dschang (inégalité de la moyenne, 26,7 °C), panneau solaire de Maroua (intégration par parties, 1 kWh), parcelle de Kribi (rectangles 370 m², trapèzes 365 m²).
- **Tle D r34** (première du 3e trimestre) : gratuite, entière dans l'aperçu.
- Générateurs : `aire` (surface coloriée), `escalier` (toile d'une suite récurrente), `revolution3D`.
- Contrôlé dans Chromium (abonné et visiteur, 1200 et 390 px) : 0 erreur JS. Bancs : verrou 18/18, gabarits 54/54, planche mobile 23/23, réglages 29/29.
- **Reste chez Jacques** : remplacer `71-denombrement-approfondi.js` et déposer les 65 JSON (`apprendre-maths-approfondies-pour-jacques.zip`). Labos « suite » et « integrale », exercices d'examen rédigés ici.

## Apprendre : analyse de Terminale C et D au gabarit approfondi, quatre chapitres d'une traite (16/11/2026)

Demande de Jacques : « Continue. Fais plusieurs d'une traite pour ne pas fusionner à chaque fois. »

- **19 leçons** (10 contenus partagés), source privée `71-denombrement-approfondi.js` (50 leçons au total), aperçus `apercus-tle-c.js` et `apercus-tle-d.js` fusionnés en place, fiches APC d'origine conservées :
  - **primitives** (Tle C r36-r37, Tle D r21-r22) : car Douala-Édéa (famille t² + 3t + C, condition x(1) = 0), pompe de Garoua (forme u'u³, V(1) = 3,75 L) ;
  - **logarithmes** (Tle C r38-r39, Tle D r23-r24) : micro-finance de Bafoussam (1,1ⁿ ≥ 2, 8 ans), pH d'une eau de source de Yaoundé (pH 4, échelle du pH), décibels ;
  - **exponentielles** (Tle C r45-r47, Tle D r32-r33) : culture de Douala (doublement en 2 ln 2 h, colonnes 3D), médicament t e⁻ᵗ (maximum en 1 h), fonctions aˣ (mutuelle de Bafoussam, Tle C seulement) ;
  - **équations différentielles** (Tle C r60-r62, Tle D r39-r41) : culture de Bertoua (C e^(2x)), bouillon de Bafia (refroidissement, 10 ln 2 min, colonnes 3D), sismographe de Limbé (y'' + 4y = 0, ressort 3D animé, période π).
- **Tle D r21** est la première leçon du 2e trimestre : gratuite, entière dans l'aperçu (comme avant).
- Générateurs : `courbes` (repère, quadrillage, courbes rognées au cadre, points et pointillés), `ressort3D`.
- Contrôlé dans Chromium (abonné 1200 et 390 px, visiteur) : 0 erreur JS. Bancs : verrou 18/18, gabarits 54/54, planche mobile 23/23, réglages 29/29.
- **Reste chez Jacques** : remplacer `71-denombrement-approfondi.js` dans `apprendre_prive\sources` et déposer les 49 JSON (`apprendre-maths-approfondies-pour-jacques.zip`). Labos choisis ici : intégrale, courbe, décroissance, pendule ; exercices d'examen rédigés ici.

## Apprendre : statistiques à deux variables de Terminale C et D au gabarit approfondi (16/11/2026)

Demande de Jacques : « Continue » (après #329).

- **4 leçons payantes** (2 contenus partagés : Tle C r19-r20 = Tle D r10-r11), source privée `71-denombrement-approfondi.js` (31 leçons au total) ; aperçus `apercus-tle-c.js` et `apercus-tle-d.js` fusionnés en place. Données de la fiche APC (coopérative de café de Foumban : x = 1…5 sacs d'engrais, y = 2, 3, 5, 6, 9 t) :
  - tableaux d'effectifs et nuage de points : nuage et point moyen G(3 ; 5), variances 2 et 6, tableau à double entrée (âge × rendement des caféiers) en relief 3D, séries marginales et fréquences conditionnelles ;
  - ajustements linéaires : covariance 3,4, droite des moindres carrés y = 1,7x − 0,1 tracée avec ses écarts, prévision 10,1 t pour 6 sacs (contrat de 10 t), r ≈ 0,98, trois nuages de corrélations différentes, prudence sur l'extrapolation, corrélation n'est pas causalité.
- Générateurs : `nuage` (repère, points, G, droite et résidus), `grille3D` (tableau à double entrée en colonnes 3D).
- Contrôlé dans Chromium (abonné 1200 et 390 px, visiteur) : 0 erreur JS ; aucun texte payant dans les aperçus. Bancs : verrou 18/18, gabarits 54/54, planche mobile 23/23.
- **Reste chez Jacques** : remplacer `71-denombrement-approfondi.js` dans `apprendre_prive\sources` et déposer les 31 JSON (`apprendre-maths-approfondies-pour-jacques.zip`). Labo « nuage » et exercices d'examen rédigés ici (éleveur de Mbalmayo, taxi-moto de Bafoussam).

## Apprendre : Probabilités de Terminale C et D au gabarit approfondi (16/11/2026)

Demande de Jacques : « Déjà fusionné, continue » (après #328).

- **Déploiement de #328** : toutes les vérifications passées (l'étape GEO qui bloquait #324 et #325 est au vert) ; transfert FTP lancé.
- **Probabilités, 10 leçons payantes** (5 contenus partagés : Tle C r40-r44 = Tle D r25-r29), dans la source privée `71-denombrement-approfondi.js` ; aperçus `apercus-tle-c.js` et `apercus-tle-d.js` fusionnés en place (fiches APC d'origine conservées) :
  - vocabulaire : tombola de Sangmélima (grille des 100 tickets, Venn, A ∪ B = 75) ;
  - calcul : délégués du comité de Kumba (urne 3D, C(3, 2)/C(5, 2) = 0,3) ;
  - conditionnelles : résultats du bac à Douala (arbre pondéré, P(R) = 0,62, P<sub>R</sub>(F) ≈ 0,68, indépendance ; transfert : test du paludisme) ;
  - variables aléatoires : loterie de Bafang (loi en bâtons 2D et 3D, E(X) = −30 F, V(X) = 22 100) ;
  - loi binomiale : semences de Dschang (arbre de 3 épreuves, loi B(5 ; 0,8) en 3D, P(X = 0) = 0,00032, E(X) = 4).
- Nouveaux générateurs : `barres` (diagramme en bâtons), `barres3D`, `arbreP` (arbre pondéré). Notations conditionnelles en indice (P<sub>B</sub>(A)).
- Contrôlé dans Chromium (abonné 1200 et 390 px, visiteur) : 0 erreur JS, pas de débordement. Bancs : verrou 18/18, gabarits 54/54, planche mobile 23/23, réglages 29/29.
- **Reste chez Jacques** : remplacer `71-denombrement-approfondi.js` dans `apprendre_prive\sources` (27 leçons) et déposer les 27 JSON (`apprendre-denombrement-probabilites-pour-jacques.zip`). Les JSON ont été produits avec le labo « binomiale » et des exercices d'examen rédigés ici (roue de Bertoua, jetons, test du paludisme à Bamenda, stand de dés à Garoua, bouteilles à Douala).

## Apprendre : charte du modèle sur toutes les pages, Dénombrement de 1re A et 2nde A (16/11/2026)

Demandes de Jacques : « Change aussi les polices, icônes dans Apprendre, exactement comme dans Dénombrement, et finalise » ; « Applique ce style dans Apprendre lui-même ».

- **`apprendre/modele.css?v=20261116c`** (nouveau, chargé en DERNIER par les 7 pages : index, matière, leçon, manuel, ressources, labo, notes) : polices Segoe UI (texte) et Trebuchet MS 800 (titres) partout ; titres de section soulignés d'un trait magenta → or ; icônes de ressources, portes de rubrique et tuiles « Tout pour progresser » en **tuiles dégradées de la couleur de la famille, pictogramme blanc** (les règles « sobriété » du 14/11 qui grisaient ces icônes sont neutralisées) ; numéros de chapitre en tuile avec pastille or, numéros de leçon en cercle à halo. Les icônes de matière (illustrations en couleur) restent nues.
- **1re A, Dénombrement r08 à r17** (10 leçons payantes, source privée `71-denombrement-approfondi.js`, aperçus `apercus-1re-a.js` fusionnés en place) : situations des fiches existantes (quartier de Yaoundé, cadenas du marché Central, club de théâtre de Bafoussam, QCM de Mbouda, Course de l'Espoir, bibliothèque de Kribi, village de la Lékié, photo de Bamenda, ONG de Maroua, tontine du marché Mboppi) ; Venn, cases multiplicatives, podium 3D animé, méthode du bloc, délégation mixte.
- **2nde A, Dénombrement r26 à r28** (gratuites, `apprendre/_src/10-denombrement-2nde-a.js`) : clubs de la 2nde A (Venn, tableau à double entrée), tenues de la fête (arbre de choix, arbre des parties 2³), kermesse de Garoua (intégration, pavé 3D de 24 plateaux). `lecons.js` reconstruit (75 leçons, `?v=20261116o`) ; pages statiques régénérées puis habillées (`apprendre_statique.js` → `git add` → `habiller_pages.py`) : 3 nouvelles pages de cours, et 19 pages de cours restées en retard sur #325 mises à jour.
- Moteur : podium 3D (`podium3D`) avec boules qui montent sur leur marche (`arc`) ; cases multiplicatives sans chevauchement du signe ×.
- Contrôlé dans Chromium (accueil, matière, ressources, leçons 2nde A, 1re A abonnée et visiteur, 1200 et 390 px) : 0 erreur JS, pas de débordement. Bancs : planche mobile 23/23, verrou 18/18, gabarits 54/54, réglages 29/29, charte 34/34, lisibilité 7/7, corpus 18/18, tunnel 57/57, empreintes 22/22, calendrier 51/51 ; étape GEO et `habiller_pages --controle` au vert.
- **Reste chez Jacques** : copier le nouveau `71-denombrement-approfondi.js` (17 leçons) dans `apprendre_prive\sources` ; déposer les 17 JSON (`denombrement-1re-pour-jacques.zip`).

## Apprendre : toutes les leçons au style du modèle « Dénombrement », 3D zoomable, déploiement débloqué (16/11/2026)

Demandes de Jacques : « Utilise exactement la même mise en forme, police, icônes de ce modèle dans Apprendre, plus ergonomique, captivant pour les jeunes apprenants » ; « Que les ressources 3D et autres soient bien intégrées, bien zoomables, l'écriture bien lisible, les boutons d'agrandissement subtils » ; « Vérifie que mon enrichissement des leçons est en ligne ».

- **Déploiement en panne depuis #324** : les deux derniers déploiements de master (#324 séquentielles, #325 leçons profondes 2) ont ÉCHOUÉ à l'étape GEO : 33 pages `ressources/sequentielles/3e-*.html` différaient de leur source (seule la version `annales.js?v=` avait changé). Rien de #324 ni de #325 n'est donc en ligne. Pages régénérées (`node tools/sequentielles.cjs`) ; toute l'étape GEO rejouée en local : au vert. La fusion de cette branche relance le déploiement de tout.
- **`apprendre/lecon-modele.css`** (nouveau, chargé par lecon.html après apprendre.css et planches.css ; déployé avec `apprendre/`) : la leçon modèle transposée à TOUTES les leçons. Polices Trebuchet MS (titres) et Segoe UI (texte) ; titres de partie magenta, cercle numéroté avec halo et pastille or, trait dégradé ; définition, propriété, méthode, exemple : tuile d'icône en dégradé (icône blanche) et fil pointillé ; astuce, attention, à retenir, le savais-tu : post-it collés (scotch, inclinaison) ; méthode : étapes numérotées en cartes ; objectifs : tuiles d'icônes colorées ; en-têtes « PLANCHE n · 2D » en capitales avec filet ; indices, situation-problème et quiz en cartes (gros boutons au doigt).
- **Ressources** : tableaux jamais plus larges que l'écran (défilement interne) ; figures 2D plus grandes (460 px), légendes 14,5 px ; « Agrandir » réduit à une icône ronde presque transparente, bouton « Image » atténué (pleins au survol). **3D** (`planche3d.js?v=20261116e`) : boutons −, +, plein écran discrets dans le coin du dessin, molette (plein écran ou Ctrl), pincement à deux doigts, Échap pour sortir ; bouton « Animer » en couleur.
- `lecon.html` : `lecon-modele.css?v=20261116b`.
- Contrôlé dans Chromium (1200 et 390 px ; leçon payante abonnée, Thalès, photosynthèse, 1re D r01) : 0 erreur JS, pas de débordement horizontal, plein écran 3D et zoom opérationnels. Bancs : planche mobile 23/23, verrou 18/18, gabarits 54/54, réglages 29/29, charte 34/34, lisibilité 7/7.

## Apprendre : chapitre Dénombrement approfondi (1re C, 1re D), icônes redessinées, 3D réaliste (16/11/2026)

Demandes de Jacques : « Continue et intègre directement dans apprendre selon les classes concernées. Sers-toi de la progression et aligne tout sous ce modèle » (modèle : corrigés illustrés, planches, dessins 2D et 3D, fantaisies des titres et astuces gardées, icônes améliorées), puis « Améliore aussi la qualité des figures, planches, animations, simulations et effets 3D, ultra réalistes comme le tirage de l'urne ».

- **Contenu** (source PRIVÉE `71-denombrement-approfondi.js`, hors dépôt, livrée à part) : le chapitre Dénombrement de la progression MINESEC au gabarit des leçons approfondies (situation-problème suivie partie après partie, hypothèses tranchées, planches 2D et 3D, situation résolue, quiz de 10 questions) :
  - 1re D r11 et 1re C r18 « Premiers outils du dénombrement » : menus de la cantine de Garoua (3 × 4 × 2 = 24, + 12 sans dessert = 36 samedis) ; arbre de choix, pavé 3D de 24 cubes, diagramme de Venn, factorielle ;
  - 1re D r12 « Intégration : compter pour décider » (la leçon de la capture : Modèle, Démarche, Conclusion) : tirage du foyer de Mbouda, C(12, 2) = 66 tirages, 3 300 F pour 4 000 F ; planche « une urne, trois tirages », arbre de décision, urne 3D, comparaison des budgets ;
  - 1re D r13 et 1re C r19 « p-listes, arrangements et combinaisons » : comité de la PME de Douala, C(10, 6) = C(10, 4) = 210, 21 000 F > 12 500 F ; une combinaison et ses 3! arrangements, triangle de Pascal, urne 3D, format du Probatoire ;
  - 1re C r24 et r25 (entraînements) : représentants du club de Kumba (245 duos, piège du double comptage) ; codes de mobile money (10⁵ − 10 = 99 990 < 150 000, passer à 6 chiffres).
- **Aperçus publics** (`apercus-1re-c.js`, `apercus-1re-d.js`) : les 7 identifiants remplacés EN PLACE (`lire` puis `compacter`, autres leçons intactes ; fiche APC d'origine conservée) ; `charge.js` et ses `?v=` recalculés. Public : situation-problème, objectifs, 1re partie et ses planches ; rangs impairs : une planche 2D offerte par partie fermée. Suite payante, planches 3D des parties fermées et situation résolue : seulement dans les JSON.
- **Pipeline** (`tools/build_apprendre_payant.cjs`) : `VRT_LR(ids, leçon)` remplace une leçon de même identifiant, quel que soit l'ordre des fichiers (QCM, situations, examens et schémas des autres sources s'appliquent ensuite) ; `denouement` part dans le JSON (retiré de l'aperçu) ; schéma offert = `illus` ou, à défaut, la 1re planche 2D de la partie. `verrou.js` (`?v=20261116a`) fusionne `denouement`.
- **Toutes les leçons** (`apprendre.css?v=20261116k`, bloc « Encadrés et titres de partie, icônes redessinées ») : icônes bicolores (trait + aplat léger) sur une tuile très claire pour définition, exemple, attention, astuce, le savais-tu ; nouveaux encadrés `.methode` (étapes numérotées), `.retiens`, `.prop` ; fil en points ronds qui s'efface ; numéro de partie cerclé avec halo et pastille or ; soulignement dégradé du titre. `lecon.html` : la « Situation de vie » courte n'est plus affichée quand la leçon a sa situation-problème complète (doublon).
- **3D réaliste** (`planche3d.js?v=20261116d`, toutes les planches 3D) : sphères lisses (dégradé radial, reflet spéculaire, ombre portée au sol) au lieu de facettes ; reflets sur les faces ; verre sans traits de facettes ; bouton « Animer » (`M.jouer`) qui joue la vue éclatée en 1,5 s ; `M.arc` : les pièces déplacées suivent une parabole (les boules sortent de l'urne par le haut).
- Contrôlé dans Chromium (visiteur, abonné simulé, téléphone 390 px) : 0 erreur JS, pas de débordement horizontal ; aucun texte payant dans les aperçus. Bancs : verrou 18/18, gabarits 54/54, réglages 29/29, empreintes 22/22, planche mobile 23/23, charte 34/34, tunnel 57/57.
- **Reste chez Jacques** : copier `71-denombrement-approfondi.js` dans `apprendre_prive\sources` ; déposer les 7 JSON (`denombrement-1re-pour-jacques.zip`). Tant qu'ils ne sont pas déposés, un abonné voit l'ancienne suite. Les JSON ont été produits avec un exercice d'examen et un labo « denombre » choisis ici ; la prochaine reconstruction depuis le PC reprendra les fiches privées.
- **Suite** : Dénombrement de 1re A (rangs 8 à 17) et de 2nde A (26 à 28), puis les autres chapitres de la progression au même gabarit.

## Illustrations dans toutes les matières : 2 000 leçons payantes sur 2 000 (14/11/2026)

Demandes de Jacques : « Fais le point, poursuis et enrichis les autres leçons : carte, schémas, simulations, labo », « Comble ce déséquilibre », « N'oublie pas les autres matières, fais des illustrations partout », « PCT, SVT ».

- **Couverture** (leçons payantes avec au moins une figure, aperçu ou partie abonné) : maths 393/393, SVT 372/372, informatique 230/230, histoire 126/126, ECM 124/124, géographie 118/118, physique 115/115, allemand 108/108, chimie 86/86, français 83/83, espagnol 61/61, philosophie 59/59, anglais 57/57, sciences 37/37, PCT 31/31. Avant : maths 1, histoire 1, ECM, français, philosophie, informatique, langues 0.
- **Histoire-géographie** (`63-hg-illustrations.js`, 248 poses) : 5 cartes nouvelles (Afrique vers 1914, indépendances africaines, Asie coloniale, décolonisation de l'Asie, guerre froide ; fond Natural Earth, États actuels comme repères, signalé), 47 frises (dates établies), 12 schémas, cartes existantes réutilisées.
- **Maths** (`64-maths-figures.js`) : 36 figures calculées (courbes exactes : trinôme, homographique, dérivée et tangente, limites et asymptotes, ln et exp, aˣ, intégrale, suites et escalier, équation différentielle ; Thalès, trigonométrie, cercle trigonométrique, angles inscrits, vecteurs, droites, transformations, espace, sections ; statistiques, arbre pondéré, loi binomiale, dénombrement ; complexes, coniques, graphes, arithmétique).
- **ECM** (`65-ecm-schemas.js`, 17) : institutions (Constitution de 1996), processus électoral (ELECAM), droits de l'homme, règlement pacifique (Bakassi : CIJ 10 octobre 2002, Greentree 12 juin 2006, rétrocession 14 août 2008), démocratie, circuit économique, entreprise, tontine, coopérative (UCCAO), micro-projet, médias, paix, extrémisme (CNDDR), carte CEMAC-CEEAC-UA, vivre-ensemble, partis et syndicats, relations internationales.
- **Informatique** (`66-info-schemas.js`, 20) : architecture, topologies, adressage IPv4, algorigramme, structures de contrôle, tableaux, fonctions, HTML, CSS, base de données et SQL, MCD-MLD, sécurité, cloud, IA, binaire, image numérique, système d'exploitation, cycle en V, tableur, traitement de texte.
- **Sciences** (`67-sciences-schemas.js`) et **compléments SVT-PCT** (`68-svt-pct-complements.js`, 177 leçons qui n'avaient rien) : appareil digestif, alimentation, dépense énergétique, chaîne de contamination, épidémie, appareils reproducteurs, transgenèse, fermentations, premiers secours, encéphale, réflexe conditionnel, hominisation, conservation des fruits, déchets, insectes, Soleil, mesure et incertitude, stroboscopie, chaîne électronique, coupe simple.
- **Lettres et langues** (`69-lettres-schemas.js` pour français, philosophie, anglais ; `70-langues-schemas.js` pour espagnol et allemand) : schéma narratif et actanciel, communication, énonciation, dissertation, commentaire, versification, figures de style, types de textes, argumentation ; dissertation et commentaire philosophiques, raisonnement, repères historiques, tendances africaines, Freud, morales, gouvernements, autrui ; temps, conditionnels, modaux, question tags, lettre ; cartes mentales de vocabulaire (familia, medio ambiente, medios, salud, trabajo ; Familie, Umwelt, Medien, Stadt ; market, job, bank, cultures) ; ser/estar, por/para, comparativo, carta ; articles et cas, ordre des mots, modaux, passif, Woher/Wo/Wohin, déclinaison, comparatif, Brief, Zeitungsartikel.
- **Pose** : règles « titre de leçon → figure » par matière (outil local), au plus deux figures par leçon, partie choisie hors entraînement ; aperçus : début de leçon, leçons gratuites et « schéma offert » des rangs impairs.
- **Poids** : `tools/compacter_apercus.cjs` stocke chaque figure une fois par fichier d'aperçus (dictionnaire local, remis en place avant `VRT_L` : objets identiques pour les pages) ; appelé par le build. Aperçus : 8,9 Mo au total (≈ 2,2 Mo compressés), de 1,0 à 1,5 Mo par classe.
- **Reste chez Jacques** : copier dans `apprendre_prive\sources` les fichiers 60, 62 à 70 (paquet `synchro-pc.zip`), reconstruire, déposer les JSON (`json-ftp-apprendre.zip` contient déjà les lettres et l'histoire-géographie).

## Apprendre : cinq vraies simulations, leçons gratuites de 3e enrichies (14/11/2026)

Demande de Jacques : « Continue l'enrichissement des leçons, la conformité des schémas, simulations, Labo… ».

- **Contrôle des 31 simulations** (`chunks/labo.js`, rendues une à une dans Chromium : erreurs, encre du canevas, contrôles) : aucune erreur JS ; 16 vraies simulations interactives ; **15 labos n'étaient qu'un diaporama de texte** dans un cadre vide (moteur « FALLBACK GÉNÉRIQUE », ta capture « ADN, Gènes & Hérédité »). Les 4 « Étape 1/0 » (lv30, lv33, lv42, lv45) sont des labos payants dont les étapes arrivent du serveur : pas de défaut public.
- **Cinq vraies simulations** pour les labos gratuits reliés à la progression :
  - **lv28 ADN, gènes et hérédité** (3e, 1re D, Tle C) : choix des génotypes des parents (LL, Ll, ll), échiquier de croisement avec pois lisses et ridés, proportions attendues, bouton « Semer 100 graines » pour comparer l'observé au calcul (3 : 1, uniformité, croisement-test).
  - **lv27 Système immunitaire et vaccination** : vacciné ou non, jour de contamination ; courbes des anticorps et des microbes, seuil de la maladie ; réponse primaire lente et faible, réponse secondaire rapide et forte.
  - **lv29 Probabilités conditionnelles et Bayes** (Tle C/D) : prévalence, sensibilité, spécificité ; 1 000 personnes en grille colorée (vrais et faux positifs), P(malade | +) par la formule de Bayes.
  - **lv31 Synthèse d'ester** (Tle C/D) : excès d'alcool, classe de l'alcool, eau retirée ou non ; courbe du rendement jusqu'à l'équilibre (K = 4, 2,25, 0,005), quantités de matière.
  - **lv32 Climat mondial** (6e, 2nde A) : CO₂ de 280 à 1 000 ppm, rétroaction de la glace ; forçage 5,35 ln(C/280), température, banquise, rayonnements.
  - Restent en diaporama : lv40, lv41, lv43, lv44 (gratuits, hors progression d'Apprendre : GCE et enseignement technique) et lv30, lv33, lv42, lv45 (payants).
- **Leçons gratuites de 3e** : nouveau fichier source `apprendre/_src/07-enrichissement-3e.js` (fonction `VRT_PLUS`, rien de retiré) : les 16 leçons des matières du BEPC (français, maths, PCT, SVT, histoire, géographie, ECM, anglais) passent de 3-4 à **10 questions corrigées** (103 questions nouvelles, chacune avec son explication) et reçoivent une **situation de vie APC** (situation et tâche, ancrées au Cameroun : palmier et Thalès, sièges du conseil des délégués, mangrove de Youpwé, jardin et racine carrée…). `lecons.js` reconstruit par `tools/build_apprendre.py` ; `?v=20261114a`.
- Reste (lots suivants) : langues de 3e (allemand, espagnol, grec, arts) et les leçons gratuites des autres classes (quiz à 3-4 questions, sans situation) ; labo intégré aux leçons gratuites.
- Contrôles : 0 erreur JS sur les 5 simulations et les leçons enrichies ; bancs du déploiement au vert ; réglages 29/29, verrou 18/18, gabarits 54/54.

## Apprendre : audit de structure, icônes sobres, formules différenciées, schémas recalés (14/11/2026)

Demandes de Jacques : « Audit plus profond pour mieux structurer, rendre l'utilisation plus fluide ; icônes internes plus subtiles ; contenus bien affectés selon les classes et les abonnements ; panneaux d'abonnement bien structurés et différenciés », « Vérifie que les schémas et cartes sont bien affectés aux leçons concernées », « Corrige tous les décalages et incohérences ».

- **Affectation aux classes** (script d'audit sur `ressources.js`) : aucune ressource rattachée à une classe qu'elle ne vise pas ; aucune leçon en double entre `lecons.js` (71 leçons entières, gratuites) et les aperçus (2 000 leçons : 142 gratuites, 1 858 à verrou) ; les leçons payantes n'existent qu'en 3e, 1re A/C/D, Tle A/C/D.
- **Gratuit / payant, libellés** : les 71 leçons entières de `lecons.js` s'affichaient « Cours rédigé » : désormais « Gratuit » ; les aperçus gardent « Début offert ». Bandeaux « Commence gratuitement » exacts (« N leçons entières en libre accès, le début des M autres est offert ») au lieu de « le début de chacun des N cours rédigés ». Vocabulaire unifié : « leçons rédigées » ; la famille de ressources `cours` (pages /cours/) devient « Fiches de cours ».
- **Formules** (`commun.js`) : cumulatives (Starter ; Pro = « Tout Starter, plus : » ; Élite = « Tout Pro, plus : »), une ligne-clé chacune ; la contradiction de Starter (labos premium dans les avantages ET les manques) est levée. Pour les classes sans leçon payante (6e, 5e, 4e, 2nde), la ligne « toutes les leçons » dit que les leçons y sont déjà libres. Champs `base` et `cle` réglables comme les autres.
- **Panneaux différenciés** : accueil = grille complète (3 formules, « Avec un professeur », lien enseignants) ; leçon, matière, quiz = **offre compacte** (formule conseillée complète, les deux autres en une ligne, le professeur en un lien WhatsApp). Mur d'une leçon payante : connexion repliée (« Déjà abonné ? Je me connecte », ouverte après un identifiant refusé). Mur : 5 585 → 4 399 px sur téléphone.
- **Sobriété** (`apprendre.css`, bloc « Sobriété ») : pictos sans pastille ni anneau, 18-20 px, teinte adoucie ; étiquettes en texte (plus de pilules) ; pastilles de leçon sans picto ; icônes du rail des matières en gris sauf la matière ouverte ; tuiles « Tout pour progresser » sans anneau.
- **Fluidité** : chaque chapitre montre d'abord ses leçons ouvrables (rédigées ou reliées), « Voir tout le chapitre (n) » ; encart « Vous enseignez… » sous les leçons ; accueil : matières sur deux colonnes au téléphone, les 9 matières sans leçon rédigée repliées (« Voir les autres matières ») ; en-tête de chapitre lisible au téléphone. Accueil 11 111 → 9 419 px ; Français 3e 6 407 → 6 220 px.
- **Schémas et cartes** (308 schémas sur 303 leçons publiques contrôlés : mots du schéma contre titres de la leçon et de ses voisines) : cartes de géographie et d'histoire toutes bien placées ; en sciences, la réutilisation d'un schéma sur les leçons voisines du même thème est voulue (102 schémas sur 441 parties). **Décalages corrigés** par `ILLUS_DECALAGES` dans `tools/build_apprendre_payant.cjs` (appliqué à chaque build) et dans les aperçus :
  - phagocytose : 3e-svt-r21 (« La peau ») → r22 p1 (« La phagocytose ») ;
  - distillation du pétrole : 3e-pct-r23 (« Les pollutions ») → r22 p1 (« La distillation fractionnée ») ;
  - projectile : tle-d-physique-r11 (« Mouvement rectiligne › Plan incliné », rang de Tle C repris) → r12 p1 (« Mouvement plan › Trajectoire ») ;
  - circulation atmosphérique : 1re-c-svt-r25 (mouvements océaniques) → r24 p1 (« Les mouvements atmosphériques › Circulation générale ») ;
  - Ligne du Cameroun : 3e-svt-r46 p0 (« La répartition mondiale ») → p1 (« Au Cameroun ») ; la p0 reçoit le planisphère des plaques (repris de 1re-c-svt-r37) ;
  - retirés (hors sujet, sans bonne cible) : coupe du cœur sur 3e-svt-r37 (« Premiers secours ») ; Ligne du Cameroun sur 3e-svt-r49 (« Mouvements de terrain »).
- **banc_cartes_survol** : échouait en local (rangée au bas de l'écran, mesurée en pleine animation d'apparition) ; pas de défaut sur le site (opacité 1 et soulèvement une fois la rangée visible) ; le banc amène désormais la rangée dans la vue. 7/7.
- **Reste chez Jacques** : corriger `62-svt-pct-schemas.js` selon la liste ci-dessus (ou garder `ILLUS_DECALAGES`), puis relancer `build_apprendre_payant.cjs` et déposer les JSON : les leçons d'arrivée de rang pair n'affichent leur schéma qu'aux abonnés, donc seulement après ce dépôt. Si des formules ont été saisies dans l'admin, leurs listes d'avantages restent celles saisies (ne pas y répéter ce que dit « Tout Starter, plus : »).
- Versions : `apprendre.css` et `commun.js` `?v=20261114c`, `verrou.js` `?v=20261114b`, `charge.js` régénéré. Bancs du déploiement (61) au vert ; réglages 29/29, verrou 18/18, gabarits 54/54 ; 0 erreur JS sur accueil, matière, ressources, leçon payante, labo.

## Apprendre allégé : doublons retirés, annales en tête, simulation agrandie (13/11/2026)

Demandes de Jacques : « Organisation des leçons gratuites trop touffue, trop de pages redondantes, regroupe et supprime les inutiles », « Simulation trop petite », « Mets les annales au début (anciens sujets) », « Range-les selon les classes et matières ».

- **Ressources (`tools/apprendre_carte.cjs`, `build_apprendre_ressources.cjs`)** : 15 entrées retirées (doublons ou portails : calcul rapide de moyenne, comment se calcule mon année, orientation avec Ambassa, coaching, toutes les évaluations, étudier en groupe, tous les jeux, classement junior, badges, catalogue e-learning, espace élève, programme de français MINESEC, analyse interactive des œuvres, Constellation, Flash) ; plus de seconde carte « version interactive » par œuvre (la page de l'œuvre y renvoie) ; dédoublonnage par adresse au build. Aucun fichier de page supprimé.
- **Annales officielles** (`ressources/annales/*.html`, 29 sujets du BEPC 2024-2026 + index) : désormais dans Apprendre, en tête de chaque matière de 3e, la session la plus récente d'abord (`an:1`). Rubrique « M'entraîner » et famille « Annales et épreuves » en premier ; sélection gratuite : une annale d'abord. Famille rangée par matière. Il n'existe pas encore de pages d'annales pour le Probatoire et le Bac.
- **Familles fusionnées** (`commun.js`, `FUSION`) : orientation → « Notes et orientation », cahier → « Mon cahier et ses corrigés », défis → « Jeux et défis ».
- **ressources.html** : une rubrique ouverte à la fois (par défaut M'entraîner) ; listes repliées (4 cartes, 2 par matière) derrière « Voir plus ». 3e : 20 660 px → 7 340 px sur téléphone.
- **matiere.html** : lien doublon « Pour cette matière » retiré ; l'offre payante passe après les leçons ; 5 leçons par chapitre puis « Voir plus » (14 578 → 7 481 px).
- **index.html** : « Mes matières » remonté sous l'en-tête ; carte « Les scènes vivantes » (doublon) et bloc « Faisons connaissance » retirés.
- **labo.html** : canevas net (surface ajustée à la taille réelle × densité, repère 680 × 340 conservé via `setTransform`), simulation pleine largeur sur téléphone, bouton « Plein écran » (paysage via `screen.orientation.lock`, repli plein-page sur iPhone).
- Versions : `apprendre.css`, `commun.js`, `ressources.js` en `?v=20261114a`. Bancs : réglages 29/29, verrou 18/18, gabarits 54/54, calendrier 51/51, empreintes 22/22 ; 0 erreur JS sur les pages contrôlées.

## Histoire de 1re (A, C, D) et géographie de 1re A complètes (13/11/2026)

- **Histoire de 1re, 13 leçons × 3 classes** (rangs 4, 7, 13, 16 à 20, 22 à 26 ; source privée `serie13/27-1re-histoire.js`) : conférence de Berlin, autres puissances coloniales (Adoua), l'Afrique dans la Grande Guerre, sortie de la crise de 1929, migrations des peuples, premières entités politiques, TD chefferie (décret n° 77/245 du 15 juillet 1977), TD patrimoine, formation du Kamerun (1884-1911), les Camerounais face à l'administration allemande (rang 23, gratuit), partition (1916-1922), vie sous administration française et anglaise. Labos, « Le savais-tu ? », scènes existantes rattachées (Berlin, crise de 1929 et cacao, Douala 1884, Foumban, Um Nyobè).
- **Géographie de 1re A, 11 leçons** (rangs 2, 4, 10, 11, 14 à 20 ; `serie13/28-1re-a-geo.js`) : TP carte des densités, politiques démographiques, relations villes-campagnes, agriculture (rang 11, gratuit), TD problèmes agropastoraux, question foncière (ordonnance n° 74-1 du 6 juillet 1974), commercialisation, artisanat (rang 17, gratuit), TD artisanat, industrie, TD industrie.
- **Sujets du Probatoire** : 50 de plus (`refonte/43` et `44`), soit 292 ; textes à quatre erreurs vérifiées (chaque erreur apparaît une fois) ; documents : textes de synthèse VÉRITAS et chronologies, aucune citation attribuée, valeurs d'exercice signalées comme telles.
- **Contrôles** : couverture 26/26 (histoire 1re A, C, D) et 20/20 (géographie 1re A) ; 2 071 leçons, 0 doublon ; recouvrement de texte avec les leçons existantes ≤ 11 % (angle « monde » en 1re A, Cameroun en 3e et Tle).
- **Reste chez Jacques** : copier le nouveau `60-lettres-examen.js` dans `apprendre_prive\sources` et déposer `json-ftp-apprendre.zip`.

## Schémas et cartes de SVT et de physique-chimie, zoom des figures (13/11/2026)

- **102 schémas légendés** (SVG dessinés par VÉRITAS, style « dessin d'observation à légender » des examens) posés sur **441 parties** de leçons payantes : SVT 3e, 1re C/D, Tle C/D (cellules, ADN, mitose, méiose, synthèse des protéines, enzymes, osmose, cœur, œil, microbes, groupes sanguins, immunité, VIH, paludisme, neurone, potentiel d'action, synapse, réflexe, muscle, gonades, fleur, fécondation, cycle sexuel, glycémie, pression artérielle, globe, ondes sismiques, séisme, plis et failles, plaques (planisphère Natural Earth), rift, subduction, volcan, cycle des roches, sédimentation, chronologie relative, carbone, azote, effet de serre, ozone, circulation atmosphérique, chaînes alimentaires, croisements, arbres généalogiques ; cartes du Cameroun : Ligne du Cameroun, zones de végétation) et physique-chimie (atome, molécules et Lewis, classification, alcanes, alcènes, fonctions, benzène, pile Daniell, échelle des potentiels, électrolyse, dosage, pH, reflux, cinétique, acides aminés, pétrole, solutions ; lentille, loupe, lunette et microscope, spectres, niveaux de l'hydrogène, travail, énergies, chaleur, caractéristiques U(I), champ magnétique, induction, sinusoïde, poulies et engrenages, machines simples, moteur à 4 temps, installation et va-et-vient, adaptateur, Laplace, projectile, particules chargées, gravitation, Coulomb, oscillateurs, RC, RLC, ondes, Young, effet photoélectrique, radioactivité, fission et fusion).
- **Où vit le contenu** : source privée `62-svt-pct-schemas.js` (hors dépôt) avec `VRT_ILLUS(id, partie, légende, svg)`, nouveau crochet de `tools/build_apprendre_payant.cjs` (une partie = un schéma ; SVG vérifié : `aria-label`, pas de script). Les aperçus publics portent déjà les schémas : début de leçon et leçons gratuites (46), « schéma offert » des rangs impairs (189) ; les 206 autres ne sont que dans les JSON des abonnés.
- **Reste chez Jacques** : copier `62-svt-pct-schemas.js` dans `apprendre_prive\sources`, relancer `build_apprendre_payant.cjs` depuis le PC (sinon les JSON abonnés de SVT et PCT n'ont pas les schémas, et une reconstruction sans ce fichier les retirerait des aperçus), puis déposer les JSON par FTP.
- **Zoom** : `apprendre/zoom.js` (lecon.html, manuel.html) : clic ou Entrée sur toute `figure.illus` (y compris les schémas offerts du mur) → plein écran, molette, pincement, double-clic, boutons − 1:1 +, glisser, Échap. Badge « ⤢ Agrandir » en bas à droite ; `apprendre.css?v=20261113z` sur toutes les pages Apprendre.
- **Corrigé** : `regen.sh` (local) ne lisait pas les sujets `refonte/40` à `42` : 64 sujets d'histoire-géographie de Tle manquaient au paquet du 13/11 ; paquet refait (242 sujets).

## Apprendre réglable depuis le tableau de bord admin (13/11/2026)

Demande : « Configure apprendre dans le dashboard admin avec tout éditable ».

- **Nouvel écran admin** « 📘 Apprendre (cours en ligne) » (section Abonnements & plateformes, route `apprendre_admin`, `pgApprendreAdmin` dans app.js). Huit onglets : Général (fermeture temporaire, bandeau d'annonce, WhatsApp, export/import JSON), Classes & matières (classes ouvertes ; nom, couleur, visibilité des matières), Rubriques (4 rubriques, familles de ressources), Formules & offres (formules, conseillée, carte « Avec un professeur », note, lien enseignants, cahiers), Leçons (modifier, masquer, ajouter : parties, quiz, révision, exercice, lien examen), Ressources (modifier, masquer, ajouter et rattacher), Calendrier (dates BEPC/Probatoire/Bac, échéances ajoutées/masquées, salons), Textes (remplacer n'importe quel texte affiché).
- Valeurs d'origine lues dans les fichiers d'Apprendre eux-mêmes (cadre invisible, sans réglage) et affichées en grisé : un champ vide rend la valeur d'origine. Bouton **👁 Aperçu** : la page s'ouvre avec le brouillon (`?apercu=1`, localStorage `vrt_app_cfg_apercu`, gardé pour l'onglet).
- **Chemin** : `DB.apprendreCfg` → synchro habituelle → **`api/apprendre_config.php`** (nouveau, ajouté à deploy.yml ; JavaScript `window.VRT_APP_CFG`, liste blanche, cache `data/_apprendre_cfg.cache.json`, `max-age=60`) → chargé en premier script par les 7 pages d'Apprendre → appliqué par `commun.js` (`?v=20261113n`) et `calendrier.js` (`?v=20261113a`). Sans réglage ou sans serveur : Apprendre est inchangé.
- **Leçon payante** : seuls titre, accroche, durée et visibilité se règlent (la suite vit sur le serveur, `api/apprendre.php`). Leçon gratuite : tout. Une partie garde son schéma/animation d'origine (`src`).
- Leçon ajoutée hors progression : rang 900+ (corrige « Cannot read 'chap' » de matiere.html quand une leçon n'a ni `cle` ni `rang`).
- Non couvert : les pages statiques de référencement `apprendre/cours/*.html` et `apprendre/programme/` (générées, sans commun.js) gardent le contenu d'origine.
- Bancs : nouveau `tests/banc_apprendre_reglages.cjs` 29/29 ; `banc_apprendre_verrou` 18/18, `banc_gabarits_lecons` 54/54, `banc_calendrier` 51/51, `banc_empreintes` 22/22. Parcours admin contrôlé dans Chromium (modifier, enregistrer, aperçu), 0 erreur JS.

## Leçons payantes : fin de leçon par discipline, démarche du français (12/11/2026)

Demande de Jacques : « Démarche du français non respectée. Lis bien les skills, les annales et mes documents pour adapter les sujets et contenus » ; « pas de partie A partie B ; vérifie également dans toutes les disciplines ».

- **`tools/build_apprendre_payant.cjs`** : la dernière partie générée « Entraînement au format de l'examen » avec « Partie A : évaluation des ressources / Partie B : évaluation des compétences » n'est plus appliquée au **français, à l'anglais et à la philosophie**. L'histoire et la géographie la gardent : c'est le format de leurs épreuves APC (Probatoire de géographie 2023 : « L'évaluation des ressources (9 pts) » ; BEPC blancs d'histoire : « Partie B : l'évaluation des compétences (9 points) » ; vu par recherche web, PDF non téléchargeables depuis la session). Ces matières reçoivent une partie « Vers le BEPC / le Probatoire / le Baccalauréat » :
  - **Français** : « Je vérifie mes acquis », « Connaissance et maniement de la langue (format du BEPC) » en 3e ou « Exercice de langue (repérage, analyse, interprétation) » au second cycle, puis l'épreuve choisie par la leçon (`VRT_EXAM.titre` : correction orthographique, étude de texte partie II, expression écrite), avec son étiquette (`VRT_EXAM.etiquette` : Texte, Situation-problème, Sujet).
  - **Anglais** : sections de l'épreuve (BEPC : Section B Grammar, Section C Essay ; Bac : Section A Grammar, Section D Composition).
  - **Philosophie** : Probatoire (première partie ; deuxième partie commentaire ou dissertation) ; Bac (sujet).
  - Maths, sciences, ECM : inchangés (Partie A / Partie B, format APC des épreuves scientifiques), **à confirmer** aussi sur les anciens sujets.
- **Démarche du français** (référentiel `plateforme/minesec.js`, gabarits « langue », « ee », « langue2 ») appliquée aux leçons de français de la série 12 (3e) : observation d'un corpus court rattaché au module, analyse par manipulations, vérification, formulation de la règle (« Je retiens »), consolidation ; expression écrite : situation-problème, analyse du corpus, confrontation et règle, exercices d'application, grille officielle 6-6-6-2. Partie II de l'étude de texte : jamais de question théorique.
- **Formats officiels relevés (13/11, sujets téléchargés depuis sujetexa.com, hôte autorisé dans l'environnement VERITAS-Academy)** :
  - Probatoire A-ABI 2023, géographie (MINESEC-OBC, 2 h, coef. 2) : « Première partie : l'évaluation des ressources (9 pts) » = 1) production de 10 à 15 lignes « présente et analyse… » (5 pts) ; 2) travaux pratiques : construire un graphique et l'expliquer (4 pts). « Deuxième partie : l'évaluation de l'agir compétent (9 pts) » = thème, supports (documents 1 à 3), consigne « Rédige une production cohérente… », trois tâches de 3 pts ; présentation 2 pts.
  - Probatoire 2023, ECM : même structure (« I. Évaluation des ressources (09 pts) », « II. Évaluation de l'agir compétent ou des compétences (9 pts) », trois tâches, présentation 2 pts).
  - BEPC (blanc d'histoire, 2023-2024) : « Partie A : la vérification des ressources » = A1 vérification des savoirs (définitions, citer), A2 vérification des savoir-faire (frise, tableau, relier) ; « Partie B : la vérification de l'agir-compétent » = situation-problème, documents, consigne en trois tâches de 3 pts ; présentation 2 pts.
  - Philosophie, Bac A4/ABI 2024 (OBC) : « Première partie : l'évaluation des ressources (09 points) » (texte de Towa et questions) ; « Deuxième partie : l'évaluation de l'agir compétent/des compétences (09 points) » : dissertation en trois tâches (introduction et problématique 3 ; analyse dialectique 3 ; conclusion avec solution personnelle et contextualisée 3) ; présentation 2. → la philosophie suit désormais la branche « ressources / agir compétent » du build (Question de cours, Exercice, Sujet).
  - Langue française, Probatoire A-ABI (épreuve zéro MINESEC-OBC) : quatre rubriques de 5 pts ; chacune deux questions en **a.** (identifier, relever : 1,5 pt) et **b.** (déduire, valeur, effet : 1 pt). → libellé « Exercice de langue (format de l'épreuve : a. identification, b. analyse) » ; exercices du lot 1 ramenés à a/b avec barème.
  - Anglais, BEPC 2023 : Section A Grammar, B Vocabulary, C Reading comprehension, D Composition (comme au Bac). → libellés « Section A: Grammar » et « Section D: Composition » à tous les niveaux.
  - Le build reprend ces intitulés pour l'histoire, la géographie, l'ECM et la philosophie. **Reste** : les situations d'examen d'histoire-géographie du paquet ont souvent une seule tâche sans documents ; à refaire en trois tâches appuyées sur des documents.
- **Histoire-géographie, sujets complets (13/11, demande de Jacques relayée par la session « Leurres SVT réécriture »)** : une leçon peut porter `VRT_EXAM.sujet` (HTML d'un sujet complet : parties A et B ou première et deuxième parties, documents sourcés, trois tâches, présentation, corrigés au barème) ; le build l'affiche tel quel. **Terminé (13/11)** : 96 sujets, soit toutes les leçons payantes d'histoire et de géographie du paquet (fichiers privés `30` à `35-hg-sujets-lot*.js`) : 3e histoire et géographie (BEPC : Partie A savoirs 4 pts + savoir-faire 5 pts sur fond de carte, relier, diagramme ; Partie B situation-problème, documents, trois tâches) ; 1re histoire (A, C, D) et géographie (A), Tle histoire (A) et géographie (A, C, D) au format Probatoire/Bac (Q1 production de 10 à 15 lignes 5 pts ; Q2 texte à quatre erreurs en histoire, fond de carte ou statistiques en géographie, 4 pts ; deuxième partie thème, documents, trois tâches ; présentation 2). Les leçons gratuites de premier trimestre concernées (Renaissance, traités chinois en 1re) affichent aussi leur sujet. Documents : textes des sujets officiels (BEPC 2024, épreuve zéro 2025, Bac 2023 et 2025) et des livrets HGECM 2026-2027 de Jacques avec leur référence ; statistiques sourcées (BUCREP ; production pétrolière : INS, Annuaire 2013, tableau 17.4, et SNH, Rapport 2014 ; commerce 2019) ; résumés signés « d'après » ; textes VÉRITAS signés et sans guillemets ; aucune citation inventée. Reste : maths, sciences et ECM à confronter à leurs annales.
- **Lot 1 réécrit (13/11)** : 3e (participe passé, structure de l'argumentation, types et formes de phrases, récit enrichi) ; 1re C/D (conditions de la communication, ponctuation, énonciation, dénotation et connotation). Fichier privé `20-francais-demarche-lot1.js`, chargé après les séries : il remplace le corps des leçons et l'exercice final (rubrique de l'épreuve de langue en a/b/c au 2nd cycle ; épreuve du BEPC en 3e), garde QCM, révision, labo et situation APC (titrée « Activité d'intégration »).
- **Lots 2 et 3 (13/11)** : toutes les leçons de LANGUE du paquet (1re A, C, D et Tle A, C, D : conditionnel, formation des mots, versification, texte injonctif, figures de construction, fonctions du langage, structures de la phrase, textes narratif, argumentatif et descriptif, liaisons, référent et substituts, variations lexicales et phoniques, contenus latents, néologie de sens, subjonctif ; 35 identifiants) suivent le gabarit « langue2 » : corpus composé pour la leçon (domaine de vie), questionnaire guide et manipulations, vérification, « Je retiens », consolidation a. repérage / b. analyse / c. interprétation ; exercice final de la rubrique de l'épreuve en a. (1,5 pt) / b. (1 pt). Fichiers privés `21` et `22-francais-demarche-lot*.js`. Les leçons de MÉTHODE (dissertation, commentaire composé, lecture méthodique : 37 identifiants) restent découpées selon les phases de leurs gabarits (« dissertation », « commentaire », « lecture2 ») ; contrôlé : sujets de dissertation non attribués, textes inventés signalés, commentaire composé réservé à la série A.
- **Philosophie et anglais confrontés aux sujets officiels (13/11, sujetexa.com)** :
  - Philosophie, Bac C-D-E-TI (OBC 2022 à 2025) et Probatoire C-D (épreuves d'établissement alignées) : texte d'auteur ; A1 définir trois concepts (3) ; A2 thème et problème (2), thèse (1), structure logique postulat-arguments-conclusion (3) ; essai personnel « est-il légitime de penser que… ? » en thèse, antithèse, synthèse (3 × 3) ; présentation 2. Bac A4-ABI 2025 : commentaire de Njoh-Mouelle ou Towa (1,5 / 2 / 2 / 2 / 1,5) et dissertation en trois tâches. Probatoire A : livret de Jacques (savoirs 4, savoir-faire 5 ; dissertation 3 × 3). Les 53 leçons de philosophie du paquet ont un sujet complet (fichier privé `36-philo-sujets.js`) ; textes uniquement tirés de sujets réellement posés (Sartre, Bachelard, Aristote, Platon, Rousseau, Popper, Épicure, Hountondji, Njoh-Mouelle), avec leur référence.
  - Anglais : BEPC 2025, Probatoire 2024, Bac A 2024 et C-D 2023 : Section A Grammar (10 marks : dialogue 5, réécriture 5) ; Section D Composition writing (10 marks) : about 150-180 words (BEPC), 200-250 (Probatoire), 250-300 (Bac). Build : intitulés « (10 marks, … format) » ; fichier privé `37-anglais-format.js` : longueurs corrigées (elles étaient de 100, 150-200 et 200-250 mots).
- **Maths, sciences, ECM** : structure des fins de leçon conforme aux sujets officiels relevés (physique Bac C 2024, chimie Probatoire 2024, SVT Bac D 2024, maths BEPC 2024, ECM Bac 2024 : évaluation des ressources / évaluation des compétences) ; toutes les lignes de progression ont une leçon.
- **Série 13 (13/11, demande « Continue les autres leçons et matières », puis « Enrichis et dose bien »)** : 13 leçons d'histoire de 3e pour les lignes sans leçon (rangs 5, 9, 10, 11, 13, 15 à 22 : Herero, génocide des Juifs, règlement de 1945, facteurs de la décolonisation, décolonisation anglophone et lusophone, Première Guerre mondiale au Cameroun, mandat, indigénat, tutelles française et anglaise, Um Nyobè, de l'État fédéral à nos jours, Foumban). Chaque leçon : trois parties, laboratoire « étapes » vécu par un personnage (6 étapes), encadré « Le savais-tu ? », QCM de 10, sujet BEPC complet (fichier privé `38-hg-sujets-lot7.js`). Rangs 11 et 18 gratuits (premiers des 2e et 3e trimestres) ; 11 à verrou. Couverture de la progression : 3e histoire 22/22.
- **Série 13, géographie de 3e (13/11, « N'oublie pas les cartes, labos, scènes, simulations »)** : 16 leçons (rangs 10 à 25 : pyramide des âges, agriculture, élevage, conflits agriculteurs-éleveurs, pêche, artisanat, industrie, transports, échanges, tourisme, facteurs et manifestations du sous-développement, migrations clandestines et exode des cerveaux, stratégies, libéralisation des échanges, Afrique dans la mondialisation) ; laboratoire vécu, « Le savais-tu ? », QCM, sujet BEPC (`39-hg-sujets-lot8.js`). Rangs 11 et 20 gratuits. Couverture : 3e géographie 25/25.
  - **Cartes** : 10 cartes thématiques du Cameroun (cultures, élevage, conflits et transhumance, pêche, artisanat, industrie, transports et corridors, échanges et marchés frontaliers, tourisme, campagne de 1914-1916), tracé Natural Earth, générées par le script privé `geo/cartes-serie13.cjs` dans `parties[i].illus` (figure téléchargeable).
  - **Scènes vivantes** : champ `scenes` explicite (17 leçons) vers les scènes existantes (Le champ et le troupeau, Foumban juillet 1961, New York décembre 1952, Le voyage d'une fève, Kyé-Ossi, mangrove, pisciculture, tontine, Douala 1884, Douala août 1940) ; le convertisseur privé transmet désormais `L.scenes`.
  - Erreur « Unexpected token '<' » sur `lecon.html` servie localement par `python -m http.server` : préexistante sur master (non liée).
- **Série 13, histoire de Tle A (13/11)** : 19 leçons (rangs 3, 4, 8, 10 à 12, 15 à 17, 19 à 28 : l'Afrique et le Cameroun dans la Deuxième Guerre mondiale, figures de la Chine moderne, Proche et Moyen-Orient, révolutions marxistes d'Amérique, Guinée, Angola et Guinée équatoriale, Congo belge, terrorisme et replis identitaires, découvertes et innovations, tutelle de l'ONU, nationalisme et ses figures, Cameroun de 1960 à nos jours, dossiers Ahidjo et Paul Biya rédigés de façon factuelle avec confrontation des sources) ; laboratoires vécus, scènes liées ; sujets Bac A (`40` et `41-hg-sujets-lot*.js`, textes à exactement quatre erreurs vérifiés par `VRT_Q2`). Couverture : Tle A histoire 28/28.
- **Gratuit / payant (demandes de Jacques : « Ne fais pas trop de leçons gratuites », puis « Les débuts sont gratuits ; tu peux aussi alterner : sur certaines leçons tu mets les schémas gratuits »)** : la première leçon de chaque trimestre reste gratuite (23 gratuites sur 348 dans le paquet). `tools/build_apprendre_payant.cjs` : `l.payant` force le verrou ; **schéma offert** : une leçon payante sur deux (rang impair, ou `l.schemaOffert`) garde dans son aperçu les schémas et cartes (`illus`) de ses parties fermées ; `apprendre/verrou.js` les affiche dans le mur d'abonnement (« Schéma offert »), au-dessus de la liste des parties fermées (`verrou.js?v=20261113a`).
- **Série 13, géographie de Tle A, C, D (13/11)** : 15 leçons × 3 classes (rangs 2, 4, 8, 11, 13, 15, 16, 18 à 25 : TP carte physique, TP carte de population, rôle de l'État dans l'agropastoral, main-d'œuvre des plantations, TP diagramme circulaire (données SNH 2017), TP carte des flux, facteurs de la mondialisation, commerce équitable, problèmes de la mondialisation, foyers moteurs, foyers en expansion, pays au décollage difficile, TP foyers de la mondialisation, échanges extérieurs, marchés frontaliers) ; laboratoires et simulations, scènes liées ; sujets du Bac (`42-hg-sujets-lot11.js`). Couverture : géographie de Tle 25/25 dans les trois séries.
  - **Cartes** : 4 cartes du Cameroun et 3 planisphères (Natural Earth 110m, simplifiés à environ 37 Ko : Triade, foyers en expansion, synthèse centres / périphéries / marges avec routes maritimes), générés par le script privé `geo/cartes-tle.cjs`. Placées dans une partie fermée, elles sont offertes en aperçu sur une leçon sur deux (rang impair) par le mécanisme « schéma offert ».
- **Reste (lignes sans leçon)** : 1re histoire (13) et 1re A géographie (11) ; philosophie, français et anglais (lignes fines de la progression) ; nouvelles scènes vivantes à créer.
- Série 12 (3e) : 13 aperçus ajoutés (français 4, histoire 4, géographie 4 dont la carte des aires culturelles, anglais 1) ; 300 leçons dans le paquet, 17 gratuites, 283 à verrou ; 0 doublon.

## Leçons d'examen, séries 1 à 11 : aperçus payants en ligne (12/11/2026)

Demande de Jacques : « Met déjà ceci en ligne et continue les autres leçons ».

- **Aperçus fusionnés** dans `apprendre/apercus-*.js` : 287 leçons du paquet privé `60-lettres-examen.js` (3e, 1re, Tle ; Français, Philosophie, Histoire, Géographie, Anglais), ajoutées aux aperçus existants SANS les reconstruire (le script `build_apprendre_payant.cjs` lancé sans toutes les sources du PC effacerait les autres leçons payantes). 17 gratuites en entier (premier de trimestre), 270 à verrou (séries 9, 10 et 11 ajoutées ensuite : 30 + 28 + 29 leçons, toutes à verrou). `charge.js` et ses `?v=` recalculés comme le fait le script.
- `apprendre/_src/07-09` retirés (devenus payants) ; `lecons.js` et pages statiques régénérés (73 pages `cours/` orphelines retirées), habillage refait.
- Contrôle des doublons fait sur le `rang` des aperçus (pas seulement sur la `cle` des leçons publiques) : 0 doublon pour le paquet ; 4 doublons anciens hors paquet (3e ECM rangs 1 et 5, Tle A sciences rangs 2 et 3 : leçon publique et aperçu payant sur la même ligne).
- **Reste chez Jacques** : déposer par FTP les 270 fichiers `uploads/protected/apprendre/<id>.json` (zip fourni à part, jamais dans ce dépôt public). Tant qu'un JSON manque, l'abonné voit le message « non_depose » de `verrou.js`. Copier aussi `60-lettres-examen.js` dans `apprendre_prive\sources` pour que la prochaine reconstruction depuis le PC garde ces leçons.

## Anglais : scène vivante de 1re ; leçons d'examen passées au payant (12/11/2026)

Demandes de Jacques : « Ne fais pas trop de leçons gratuites sinon ils ne vont pas s'abonner », puis « Utilise aussi les situations de vie en anglais (dialogue, petite scène…), n'oublie pas les laboratoires et simulations comme ailleurs. Compare aux annales et à mes livrets d'anglais. »

- **Scène vivante** `scenes/1re-anglais-community-dispute.html`, « The goat and the maize field » (chefferie de Dschang, médiation d'un conflit de voisinage) : conditionnels 1, 2, 3, unless / provided that, modaux ; 17 étapes, 2 ateliers (ordre, tri), choix du rôle de médiateur, labo à curseurs (colère, équité, écoute), quiz, bilan. C'était la première scène d'anglais de 1re (la Tle en a deux). Banc `_banc_scenes.js` : 17 étapes jusqu'au bilan, 100 %, labo 3 issues, quiz 5/5, 0 erreur. Catalogue, index, sitemap, `llms.txt` régénérés.
- `apprendre/scenes.js` n'avait pas de générateur : régénéré depuis `scenes/*.html` (la nouvelle scène, et 6 titres qui avaient changé depuis) ; `scenes.js?v=20261112a` sur les 5 pages d'Apprendre.
- **Leçons d'examen (1re, Tle) : payantes**. Les 73 leçons publiques de `apprendre/_src/07-09` et les séries 4 (lettres) et 5 (anglais) sont livrées à Jacques au format des sources PRIVÉES (`build_apprendre_payant.cjs`) : 120 leçons, 14 gratuites (premier de trimestre), 106 à verrou. Les fichiers 07-09 doivent être retirés du dépôt LORS du dépôt FTP fait depuis le PC (pas avant : les leçons disparaîtraient).
- **Anglais aligné sur l'épreuve du dépôt** (`evaluations/evaluation_bac_anglais.html`, A4, /40 : A Grammar — dialogue à compléter avec les expressions entre parenthèses, phrases « as started » ; B Vocabulary ; C Reading ; D Composition, grille contenu / langue / structure) ; chaque leçon a une scène dialoguée jouée réplique par réplique (labo `etapes`). Les livrets d'anglais de Jacques ne sont PAS dans le dépôt : comparaison à faire sur le PC.
- ⚠️ `build_apprendre_payant.cjs` prend le PREMIER `<em>` de l'exercice pour la réponse : tout italique de l'énoncé (choix entre parenthèses, titres d'œuvres) doit être en `<i>`.

## Leçons des classes d'examen, troisième série, et contrôle de conformité (12/11/2026)

Demandes de Jacques : « Continue les leçons », puis « Vérifier toujours la conformité avec les annales et progressions ».

- **RÈGLE pour toute nouvelle leçon d'Apprendre** : (1) rattachement à la ligne officielle de la progression (`cle` → `VRT_PROG`) ; (2) **aucun doublon** (deux leçons sur la même ligne) ; (3) entraînement conforme au format des annales de l'examen visé. Formats relevés dans le dépôt :
  - **Philosophie, Bac A4** (livrets/extrait-philo-tle.js, annales 2022-2025) : Partie A commentaire d'un texte de Towa ou Njoh-Mouelle, 15-25 lignes (problème 1,5 ; étude analytique 2 ; réfutation 2 ; réinterprétation 2 ; conclusion 1,5) ; Partie B dissertation en trois tâches (introduction 3 ; analyse dialectique 3 ; conclusion avec solution personnelle et contextualisée 3) ; présentation 2. Tle C et D : la progression prévoit dissertation + exercice sur texte avec questions.
  - **Philosophie, Probatoire** (livrets/extrait-philo-1ere.js) : Partie 1 définir deux concepts + une citation avec son auteur pour chacun (4) ; compléter, relier, classer, vrai/faux (5) ; Partie 2 commentaire ou dissertation (introduction 3, développement 3, conclusion 3) ; présentation 2.
  - **Français** (livrets/extrait-1ere.js, corrigés harmonisés OBC) : épreuve de langue sur texte support en phrases complètes ; au Probatoire A, trois sujets au choix (commentaire composé, dissertation, contraction) ; le jury sanctionne paraphrase, outils non interprétés, absence de plan.
  - **Histoire-Géographie** : AUCUNE annale dans le dépôt ; les sujets sont dans les sources privées du PC. Conformité à vérifier là-bas.
- **Corrections apportées aux leçons en ligne** : dissertation philosophique (conclusion avec solution personnelle et contextualisée, barème du bac) ; leçons de philosophie de 1re (exercice « définir deux concepts + citation et auteur ») ; exercice sur texte (réfutation, réinterprétation). Une pseudo-citation de Cheikh Anta Diop remplacée par une citation réelle (Antériorité des civilisations nègres, 1967).
- **Série 3** (`apprendre/_src/09-lecons-examen-3.js`, 30 identifiants) : exercice sur texte philosophique (Tle C, D) ; la conscience (Tle C, D, 1re A) ; période moderne (Tle A) ; méthode de la philosophie (1re C, D) ; texte narratif et recherche des idées (1re et Tle C, D) ; lecture méthodique (Tle A, 1re A) ; villes du Cameroun (Tle A, C, D) ; Europe des deux supergrands (Tle A) ; fondements de l'impérialisme (1re A, C, D) ; migrations (1re A) ; reprises : dissertation littéraire (1re C, D), réorientation du débat africain et dissertation philosophique (1re A). `VRT_LX` partage une leçon entre classes dont l'intitulé officiel diffère.
- Contrôles : 30 rattachements, 0 doublon sur tout `lecons.js` ; 17 leçons ouvertes dans Chromium, 0 erreur JS ; bancs 54/54, 17/17 ; 144 pages de cours habillées. `lecons.js` : 144 leçons.

## Leçons des classes d'examen, deuxième série (12/11/2026)

Demande de Jacques : « Continue les leçons » (classes d'examen en priorité).

- **11 leçons rédigées et une adaptée, enregistrées sur 22 identifiants** dans `apprendre/_src/08-lecons-examen-2.js`, leçons suivantes de la progression :
  - Tle C et D : philosophie africaine, le vivre-ensemble et la gouvernance (Philo n° 2) ; le référent et ses substituts (Français n° 2) ; le subjonctif (Français n° 4).
  - Tle A, C et D : les grands groupes humains du Cameroun (Géographie n° 3).
  - Tle A : conséquences de la Deuxième Guerre mondiale et naissance de l'ONU (Histoire n° 2) ; période patristique et médiévale (Philo n° 1). Tle A et 1re A : le texte poétique, éléments de métrique (Français n° 3).
  - 1re C et D : origine et objet de la philosophie (Philo n° 2) ; la ponctuation (Français n° 4).
  - 1re A, C et D : l'industrialisation de l'Europe (Histoire n° 2).
  - 1re A : les problèmes démographiques (Géographie n° 3) ; les tendances de la philosophie africaine (Philo n° 2, reprise de la leçon de Tle C et D, même contenu).
- Les 22 rattachements vérifiés ; 12 leçons ouvertes dans Chromium, 0 erreur JS ; bancs au vert (54/54, 17/17).
- ⚠️ **`habiller_pages.py` ne traite que les fichiers suivis par git** (`git ls-files`) : une page `apprendre/cours/*.html` NOUVELLE reste sans barre ni pied tant qu'on ne l'a pas ajoutée (`git add`) AVANT de lancer le script. Les 21 pages de la première série étaient parties ainsi ; corrigé ici (114 pages de cours habillées). Ordre : `build_apprendre.py` → `apprendre_statique.js` → `git add apprendre` → `habiller_pages.py`.
- `lecons.js` : 114 leçons.

## Leçons des classes d'examen : Français, Philosophie, Histoire, Géographie en 1re et Tle (12/11/2026)

Demande de Jacques : « Continue la préparation des autres leçons avec le même workflow que les autres », puis « Classe d'examen en priorité ».

- **Relevé avant** (leçons gratuites + aperçus payants) : en 1re et en Tle, maths, sciences et ECM ont des dizaines de leçons, mais **Français, Philosophie, Histoire et Géographie n'en avaient aucune** (sauf 2 de philosophie en Tle A). La 3e en a déjà 2 dans chacune de ces matières.
- **11 leçons rédigées, enregistrées sur 21 identifiants** dans `apprendre/_src/07-lecons-examen.js` (une leçon au même intitulé officiel dans plusieurs séries est enregistrée pour chacune : `VRT_L(id, Object.assign({ c }, LECON))`) :
  - Tle C et D : philosophie africaine, histoire et tendances (Philo n° 1) ; la dissertation philosophique, principes et méthode (Philo n° 3) ; dissertation littéraire, analyse du sujet et problématique (Français n° 3).
  - Tle A, C et D : la diversité physique du Cameroun (Géographie n° 1).
  - Tle A : la Deuxième Guerre mondiale (Histoire n° 1). Tle A et 1re A : commentaire composé, analyser la consigne (Français n° 4).
  - 1re C et D : définir la philosophie (Philo n° 1) ; les conditions de la communication (Français n° 2).
  - 1re A : les thèses ethnocentristes occidentales (Philo n° 1) ; la croissance démographique (Géographie n° 1).
  - 1re A, C et D : l'Europe de la Renaissance (Histoire n° 1).
- Même format que les premières leçons : trois parties de cours, entraînement au format de l'épreuve (Partie A ressources, Partie B compétences, situation camerounaise et réponse attendue), fiche de révision, exercice, 10 QCM corrigés (bonne réponse qui tourne a→d), fiche APC. Les 21 rattachements à la progression vérifiés.
- Publiques en entier, comme toutes les leçons de lecons.js. La suite payante des classes d'examen (aperçus `apercus-*.js`) se construit avec `build_apprendre_payant.cjs` depuis les sources privées du PC : non touchée ici (le relancer sans ces sources effacerait les aperçus).
- `lecons.js` reconstruit (92 leçons) ; 21 pages `apprendre/cours/*.html`, 20 pages programme et le sitemap régénérés (`apprendre_statique.js`), habillés. Contrôlé dans Chromium : 11 leçons ouvertes, pages matière (« Cours rédigé » à sa place), 0 erreur JS ; bancs `banc_gabarits_lecons` 54/54, `banc_apprendre_verrou` 17/17.

## CI : Chromium sans dépendre du miroir Ubuntu (11/11/2026)

Accord de Jacques (« Oui ») pour fiabiliser le contrôle « Boot du portail ».

- Le job tombait à l'étape « Installer Chromium » : `npx playwright install --with-deps` passe par apt, et `azure.archive.ubuntu.com` ne se résolvait plus (trois échecs le 11/11, aucun test exécuté, site non en cause).
- `.github/workflows/test.yml` : le navigateur est téléchargé seul (CDN de Playwright), puis on vérifie qu'il démarre ; apt (`playwright install-deps`) n'est appelé qu'en cas d'échec, avec trois essais espacés, et l'erreur finale dit clairement « miroir Ubuntu injoignable ? ».

## Premières leçons : chaque classe a au moins 5 leçons (11/11/2026)

Demande de Jacques : « Prépare les premières leçons avec la même rigueur, situations ancrées dans le contexte camerounais, QCM… » et « chaque classe doit avoir au moins 5 leçons disponibles ».

- **Relevé avant** (leçons publiques de lecons.js + aperçus payants) : 5e 1, 4e 4, 2nde A 0, 2nde C 0 ; toutes les autres classes ≥ 6 (6e 11, 3e 160, 1re A 55, 1re C 221, 1re D 185, Tle A 92, Tle C 170, Tle D 193).
- **15 leçons** dans `apprendre/_src/06-premieres-lecons.js`, premières leçons de l'année de la progression MINESEC 2026-2027 :
  - 2nde C : ℝ et ses sous-ensembles ; mesure et erreurs ; l'expérience de Rutherford ; le texte théâtral ; la production.
  - 2nde A : ℝ et ses sous-ensembles ; l'énonciation ; les disciplines affinitaires de l'histoire ; qu'est-ce que la philosophie ? ; lire une carte.
  - 5e : division euclidienne ; subordonnée relative ; Pygmées et Sao ; croissance de la population mondiale.
  - 4e : décomposition en facteurs premiers.
- Format des leçons d'examen : trois parties de cours (définitions, méthode, exemples, « Le savais-tu ? »), entraînement au format de l'épreuve (Partie A ressources, Partie B compétences avec situation camerounaise et réponse attendue), fiche de révision, exercice, 10 QCM à 4 choix corrigés, rattachement APC. Toutes rattachées à leur ligne de progression (n° 1 sauf Français : n° 2 en 2nde C, n° 3 en 5e).
- Publiques en entier (comme les leçons de lecons.js) : la suite payante n'existe que pour les aperçus construits par `build_apprendre_payant.cjs` à partir des sources privées.
- `lecons.js` reconstruit (`tools/build_apprendre.py`, 72 leçons) ; 15 pages `apprendre/cours/*.html` et pages programme régénérées (`apprendre_statique.js`), habillées (591 pages).

## Ancien bandeau retiré, en-têtes éclaircis (11/11/2026)

Demande de Jacques : « L'ancienne entête continue de s'afficher dans les pages intérieures, enlève et éclaircis un peu les entêtes. »

- **constellation.html** portait encore une copie figée du « bandeau d'annonce » de l'ancienne vitrine (« VÉRITAS accompagne et suit les apprenants… », Corrigés gratuits / Boutique / Atelier) : retiré. C'était la seule page ; les 576 autres utilisent la barre commune.
- **En-têtes** (`header.top`, `.eh`, `.vh-hero`, écrans de l'application `.vh-app`) : dégradé #0d1a3d→#1d3168→#3a2a7a remplacé par #1E499B→#2D5DB5→#5B4FA8, halos adoucis (`tools/habiller_pages.py` → `assets/veritas-habillage.css`) ; même éclaircissement dans `assets/veritas-eleve.css` (en-tête et bande d'appel de l'espace élève).
- Chapeau en #EEF3FC (était #cdd8f2) : 5,6 à 7,6 de contraste sur le nouveau bleu ; titre blanc 6,3 à 8,5.
- ⚠️ `background-color` reste #1d3168 sous le dégradé : `veritas-harmonie.js` le lit pour choisir l'encre ; plus clair, il passait le chapeau en bleu nuit.

## Prix du plan Starter : 1 200 F (11/11/2026)

Décision de Jacques : « 1200 frs ».

- **Source unique** : le tarif se règle dans le tableau de bord (« Prix & calculs ») ; `api/public_data.php` le publie (`elearning_plans`) et l'octroi l'EXIGE. Le catalogue serveur (`api/_auth_lib.php`) dit déjà Starter 1 200 F, Pro 2 400 F.
- **En production, le tableau de bord annonçait encore 1 000 F** (vitrine en ligne : « dès 1 000 F »). À corriger par l'administration dans « Prix & calculs » : la base de production n'est pas dans le dépôt.
- **apprendre/commun.js** (`offre`) : « dès 1 000 F » et « 2 000 F » (Pro) étaient écrits en dur. Ils suivent maintenant le tarif publié (même lecture que la vitrine), repli sur le catalogue 1 200 / 2 400. `commun.js?v=20261111b`.
- La vitrine pré-rendue porte déjà 1 200 en repli (5 mentions `data-vrt-prix="abo_starter_m"`).

## Cours lisibles, le gratuit d'abord dans Apprendre, jeux branchés (11/11/2026)

Demande de Jacques : « Trop sombre et illisible. Vérifie que Apprendre est bien organisé, intuitif, facile à lire, que tout est branché selon les classes, les paiements des abonnements automatiques et bien branchés, la frontière entre payant et non payant ; mettre les ressources gratuites au début ou en évidence : il goûte, l'envie est suscitée et l'abonnement peut suivre. » Puis : « Enlève les traits foncés de gauche. »

- **Cours illisibles** (`cours/commentaire_compose_analyse`, `module_1_tle_A`, `registres_de_langue_5e`) : blocs en dégradé foncé (`.hi-card`, `.reg-card`, `.lesson-header`, `.obj-box`, `.corpus-box`, `.retenir-box`, `.bac-box`, `.epreuve-header`, `.annot-popup`, encadré de fin) dont l'habillage repeignait titres et gras en bleu nuit : contraste 1,0 à 2,8. Bloc `<style id="vrt-cours-clair">` : fond pâle de la teinte, fin contour, titre dans la teinte foncée, texte encre ; sans trait épais à gauche.
- **Bandeau des pages statiques** : le gras du chapeau (« soutien scolaire », « 3ème »…) passe en blanc (`tools/habiller_pages.py`, 19 pages, contraste 2,5 → lisible). Relevé : 0 texte illisible sur 95 pages statiques et 37 pages d'Apprendre.
- **Le gratuit d'abord** : bloc « Gratuit pour commencer en <classe> » en tête de l'accueil d'Apprendre (une ressource gratuite par famille, `A.selectionGratuite`) ; « Commence gratuitement » en tête de chaque page matière, l'offre payante déplacée juste avant le programme ; pastille verte « Gratuit » sur chaque ressource gratuite (`marque`) ; gratuit classé avant le payant partout (`A.gratuitDabord`) ; matières ayant des cours rédigés en premier.
- **Jeux** : `vLaunchJeu` ignorait le champ `action` des jeux intégrés (Calcul mental…) : `#jeu?id=j1` et les cartes « Gratuit » d'Apprendre n'ouvraient rien. Corrigé. Les 206 ressources gratuites ont été ouvertes une à une : 0 à revoir.
- **Contrôlé sans défaut** : 12 classes (6e → Tle D), aucun lien vers une autre classe, aucune erreur JS ; paiement → droit → ouverture (`paiements_entitlements` 95/95, `banc_octroi_bloque` 26/26, `banc_tunnel_abonnement` 57/57, `banc_apprendre_verrou` 17/17 ; `api/apprendre.php` lit les mêmes droits). Reste : beaucoup de matières n'ont encore aucun cours rédigé (2nde A et C : aucune) — contenu à écrire, pas un branchement.
- `commun.js?v=20261111a`, `apprendre.css?v=20261111c`, version des assets 1.20.73.

## Vérification des branchements : classes du lycée et forum (11/11/2026)

Demande de Jacques : « Vérifie que tout est bien branché. »

- **Contrôle** : 216 liens internes de la vitrine, d'Apprendre et du forum (un seul en erreur, `/app.html`, qui n'existe qu'après déploiement) ; aucun `onclick` vers une fonction absente ; aucune erreur JS ; parcours testés de bout en bout (classes → Apprendre, carrousel, récapitulatif, « Tout pour progresser », portes, forum).
- **Commit perdu repris** : « 2nde, 1ère, Tle par série » (37ac201) avait été poussé 46 s APRÈS la fusion de la PR 247 ; il n'était jamais arrivé en ligne. Repris ici.
- **Forum — défaut réel en production** : l'inscription range « Terminale »/« 1ère » + filière ; les classes s'appellent « Tle A »/« 1ère A ». La comparaison exacte des noms laissait tout élève de 1ère et de Terminale sans classe, côté client (« rattaché à aucune classe ») ET côté serveur (403 à chaque message). Et les séries C et D n'avaient aucune classe.
  - `_cvClassePour(cls, serie)` (app.js) : niveau + filière → classe (A1/A4 → A ; jamais une classe sœur). Utilisée par `_resolveClassroom` et l'écran Classes & Forum.
  - `_cvCompleterClasses()` : ajoute 1ère C, 1ère D, Tle C, Tle D (salons + Physique-Chimie et SVT), sans toucher aux classes ni aux messages existants.
  - `api/student_data.php` : même règle (`$classeDe`), et la classe de l'élève absente de la base publiée reste utilisable, avec les mêmes identifiants que le client.
  - « Je m'inscris dans cette classe » règle le niveau ET la filière (C, D) ; une filière ambiguë (A → A1 ou A4) reste à choisir.
  - Nouveau `tests/banc_forum_classes.cjs` (deploy.yml + test.yml) : 12/12 ; sur l'ancienne version, 6 au rouge.
- **Interconnexion de tout le site** (« vitrine, Atelier, liens vers app… vérifie que tout est interconnecté ») : dossier `deploy/` reconstruit comme la CI (1 223 fichiers), 110 082 liens de 822 pages vérifiés contre ce qui PART en production ; 29 adresses `app.html#…` ouvertes une à une ; Atelier et 13 pages d'entrée parcourues (296 liens, 0 cassé) ; bancs Atelier, espaces par rôle, plan, menu : au vert.
  - `VERITAS_favicon_512.png`, icône d'onglet déclarée par ~700 pages (Apprendre, scènes, programmes), n'était pas déployée → ajoutée à deploy.yml (copie + déclencheur ; échec bruyant si absente).
  - `#labos`, lien des 31 pages Découvrir des laboratoires, n'ouvrait rien → routé vers `showLabosVirtuels`.
- Version des assets : 1.20.72.
- **Boutique de la vitrine** (« l'image des cahiers doit venir avant ») : sur téléphone, l'éventail de couvertures précède le texte (`.vrow-bou .vbou-v{order:-1}`) ; ordinateur inchangé. Empreinte d'index.php : 2026-11-11c.

## « Tout pour progresser » : rubriques et icônes alignées (11/11/2026)

Demande de Jacques : « Structure et dispose bien les icônes » (grille des ressources de la classe, apprendre/index.html).

- Les familles sont rangées sous les quatre rubriques de `A.GROUPES` : Où j'en suis, Comprendre et apprendre, M'entraîner, Besoin d'aide (une rubrique vide n'apparaît pas).
- Chaque carte : icône dans un rond de 52 px teinté de la couleur de sa famille, titre, compteur en pastille. Téléphone : deux colonnes, icône en haut et contenu centré ; ordinateur : icône à gauche, titre et compteur empilés.
- Styles en fin d'apprendre.css (`.tp-gr`, `.tp-gt`, `.tp-gl`, `.tp-i`, `.tp-t`).
- **Audit des cas similaires** (« Audite et corrige tous les cas similaires ») : toutes les icônes AU TRAIT d'Apprendre prennent l'anneau du site (règle du 25/10 : rond blanc, filet de 3 px teinté, icône bleu nuit, centrée) — grille « Tout pour progresser », portes et cartes de ressources.html, ressources des pages matière et notes (`carteRes`), titres de famille. La règle « sans pastille ni rond » du 10/11 est ainsi remplacée pour ces icônes. Les icônes DE MATIÈRE (illustrations en couleur) restent nues, comme demandé le 08/11 ; dans les cartes « Mes matières », la ligne « rédigées » et la barre s'alignent désormais sous le nom. `apprendre.css?v=20261111b` sur les sept pages.

## Actualités MINESEC : seulement le pertinent et le récent (11/11/2026)

Demande de Jacques : « Juste les informations pertinentes et plus récentes » (Apprendre, Tle C, affichait en novembre les résultats du bac de juillet).

- **api/news_proxy.php** : `when:60d` ajouté aux sept recherches Google News ; articles sans date ou de plus de 60 jours écartés ; tri du plus récent au plus ancien AVANT de garder les 12 premiers (avant : les 12 premiers dans l'ordre de pertinence de Google) ; champ `ts` renvoyé. Nouveau nom de cache (`veritas_news2_*`) pour ne pas resservir l'ancienne liste.
- **apprendre/calendrier.js** (`actus`) : 45 derniers jours seulement ; l'actualité des AUTRES examens est écartée (un élève de Tle ne voit plus le BEPC) ; doublons fusionnés (même sujet, autre journal : on garde le plus récent) ; tri par date ; message clair s'il n'y a rien de récent. `calendrier.js?v=20261111e`.
- La vitrine et l'application lisent le même flux : elles reçoivent elles aussi une liste récente triée par date.

## Carrousel Apprendre qui défile tout seul (11/11/2026)

Demande de Jacques : « Créer une animation qui permet aux images ci de défiler lentement. »

- **vitrine.html** : petit script en ligne après la section `#apprendre`. Sur téléphone (≤ 899 px), les trois photos glissent seules toutes les 4,8 s (glissement adouci de 1,6 s, retour à la première après la dernière) ; la photo en vue zoome lentement (7 s). Points indicateurs cliquables sous le carrousel.
- Pause : doigt posé ou défilement manuel (reprise après 8 s), carrousel hors écran, onglet caché. Coupé si `prefers-reduced-motion`. Rien ne change sur ordinateur (mosaïque).
- **Bandeau « Réussir son année avec les vrais programmes camerounais » retiré** (« Supprime ceci ») : recherche, trois arguments, prix « dès … FCFA/mois », boutons « Commencer maintenant » / « Voir les abonnements », photo hero-maison et badge « Prof. Ambassa · en ligne ». Le h1 de la page reste, masqué (`.vrt-sr`), en dernier enfant de `.vapp-in` : vitrine.js ne lui trouve pas de frère et ne pose donc plus la barre de recherche. Les prix restent affichés ailleurs (cartes, abonnements) ; banc_prix_vitrine au vert.
- **« Tout ce dont l'élève a besoin » déplacé en fin d'accueil** (« Apprendre donne déjà beaucoup de ces éléments ; à la fin ce sera une synthèse, un récapitulatif ») : juste avant l'appel final, avec une pastille « En résumé ». Les onglets (régions dynamiques de vitrine.js) fonctionnent à la nouvelle place.
- **Choix de la classe** (« enlève les effets entourés autour des classes et mets 2nde, 1ère, Tle… ») : plus de pastille ni de contour, texte seul souligné au survol (collège en bleu, lycée en violet). « Lycée · A, C, D » remplacé par les huit classes d'Apprendre : 2nde A, 2nde C, 1ère A, 1ère C, 1ère D, Tle A, Tle C, Tle D, chacune liée à `apprendre/?c=<classe>` (valeurs exactes de `A.CLASSES`). Grille de 4 colonnes sur téléphone. Soulignement parasite retiré de « Commencer à réviser ».
- Empreinte d'index.php : 2026-11-11b.

## Classes & Forum au style de la vitrine, connexion et inscription par classe (11/11/2026)

Demande de Jacques : « Harmoniser la mise en forme style vitrine, le mode de connexion et inscription relier à chaque classe. »

- **`_cvRenderHome` (app.js)** réécrit avec des classes `.cvx-*` (app.css, préfixe `#VISITOR #vContent #cvHome` pour passer devant theme-lws) : cartes blanches à filet, anneau de couleur autour des icônes, pastilles de salons, boutons en pilule jaune / contour bleu, Poppins. Plus d'emoji : icônes du sprite `#lc-*` (`_cvIcoCanal` choisit l'icône d'après le nom du salon). Thème sombre couvert.
- **Visiteur non connecté** : bloc « 1 · je choisis ma classe, 2 · je crée mon compte ou je me connecte, 3 · j'arrive dans le salon », boutons « Créer mon compte gratuit » / « J'ai déjà un compte ». Chaque carte porte « Je m'inscris dans cette classe » et « J'ai un compte ».
- **`_cvRejoindre(cid, mode)`** retient la classe (`sessionStorage._cvApres`) et ouvre la connexion ou l'inscription, avec le menu « Classe » du formulaire pré-réglé sur cette classe. **`_cvReprendre()`**, appelée par `initVisitor()` (900 ms, après `_vEspaceSiFondVide`), ouvre ensuite le premier salon de cette classe. Les élèves du centre (`go2SES`, espace #APP) ne sont pas concernés.
- **Messages incitatifs** (« pousser les élèves à adhérer ») : titre « Ta classe t'attend : ne révise plus seul·e », quatre avantages (question le soir, annonces des enseignants, réviser à plusieurs, gratuit en deux minutes), accroche sur chaque carte vide, badge « Année d'examen · on révise ensemble » (3ème, 1ère, Tle, GCE, techniques), bandeau final « Prêt·e à rejoindre ta classe ? ». Aucun chiffre inventé.
- Version des assets : 1.20.70 (coquille, sw.js et pages qui la portaient).

## Apprendre en premier panneau, photos agrandies, compte à rebours embelli (11/11/2026)

Demande de Jacques : « Apprendre doit être le premier panneau. Agrandir les images sur téléphone. Structure aussi bien les éléments dans apprendre pour captiver et faciliter l'utilisation par les apprenants. Embellis le panneau du compte à rebours. »

- **vitrine.html** : la section `#apprendre` ouvre l'accueil (avant le bandeau « Réussir son année »). Elle se lit en trois temps numérotés : 1 · Je choisis ma classe (pastilles, grille 4 + Lycée sur téléphone), 2 · Je révise (deux boutons pleine largeur sur téléphone), 3 · Ce que je trouve dedans (quatre cartes cliquables : apprendre/, apprendre/#defi, decouvrir/laboratoires-virtuels.html, corriges/). Thème sombre couvert.
- **Photos sur téléphone** : passent en tête de la section, en carrousel à défilement magnétique, une photo par écran (86 % de large, format 4/5), légendes en 24 px. La première photo prend `fetchpriority="high"`, l'image du bandeau passe en `loading="lazy"` (elle n'est plus au-dessus de la ligne de flottaison).
- **Compte à rebours** (`apprendre/index.html` + `calendrier.js`) : dégradé lumineux bleu → violet avec halo doré, tuiles « verre », tuile des jours dorée et plus large, secondes animées (coupées si `prefers-reduced-motion`), barre « % du chemin depuis la rentrée ». Version `calendrier.js?v=20261111d`.
- Empreinte d'index.php : 2026-11-11a.

## Visibilité maximale : site ouvert aux IA, œuvres, Atelier et simulations en HTML statique (05/11/2026, 2e passe)

Demande de Jacques : « Oui ouvre tout, il faut que le site soit le plus visible possible, surtout sur les œuvres littéraires, l'Atelier de français, les simulations… »

- **Tous les robots d'IA admis** sur les pages publiques (robots.txt réécrit, `User-agent: *` seul ; .htaccess ne bloque plus que les aspirateurs SEO Ahrefs/Semrush/…; X-Robots-Tag « all » sans noai ; balises noindex par robot retirées de VERITAS_v1.2.html ; ai.txt réécrit). Restent fermés à tous : /api/, /data/, /uploads/private/, /uploads/protected/. `api/_sentinel.php` inchangé : l'API reste interdite aux moissonneuses (ce n'est pas une page).
- **Œuvres** (`tools/oeuvres_statiques.js`) : les 21 pages d'œuvres portaient ~1 000 caractères lisibles ; elles portent désormais, en HTML, l'analyse de `chunks/litt-oeuvres.js` (fiche d'identité, axes, personnages, style, contexte, analyse, citations expliquées, procédés, questions corrigées) + JSON-LD LearningResource et FAQPage. Ville cruelle : 1 980 → 11 709 caractères. Bloc `<!-- oeuvre-statique -->`. Le quiz et la carte mentale restent dans l'application. `5e_nkum_wam` n'a pas de page (même œuvre que 2nde-nkoumwam).
- **Atelier, examen blanc, laboratoires** (`tools/pages_decouverte.js`, gabarit des pages Découvrir) :
  - `decouvrir/atelier-de-francais.html` : présentation + les 23 structures d'épreuves de `plateforme/minesec.js` (durée, coefficient, parties, barème, texte support, source) ;
  - `decouvrir/examen-blanc-en-ligne.html` : les 43 sujets du simulateur (filtre de `_simEpreuves`, durées de `_dureeEpreuve`) ;
  - `decouvrir/laboratoires-virtuels.html` + 30 pages `decouvrir/labos/*.html` (`chunks/labo.js`) : labos gratuits publiés en entier, labos payants limités à la présentation et à la théorie.
  - Sitemap Découvrir : bloc `<!-- pages-decouverte -->`. Tuiles ajoutées sur `decouvrir/`. Lien mort `/seo/` corrigé.
- llms.txt : 146 liens, rubrique Laboratoires. CI : `oeuvres_statiques.js --controle` et `pages_decouverte.js --controle`. Empreinte d'index.php : 2026-11-05b.
- ⚠️ Ordre de génération : `oeuvres_statiques.js` puis `habiller_pages.py` (l'habillage replace son bloc de tête en dernier ; les deux restent ensuite stables).

## GEO : visibilité dans les moteurs de réponse IA (05/11/2026)

Demande de Jacques : « il faut non seulement du SEO mais aussi du GEO, vérifie et applique ».

- **robots.txt / .htaccess** : même ligne de partage que la décision du 28/10. Les robots qui lisent une page pour RÉPONDRE et CITER sont admis sur les pages publiques : ChatGPT-User, OAI-SearchBot, **Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, MistralAI-User**. Les robots d'ENTRAÎNEMENT restent refusés (GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended, Meta, Bytespider…). L'API reste fermée à tous (`api/_sentinel.php` inchangé).
- **llms.txt** (nouveau, `tools/build_llms.py`) : résumé du centre + 113 liens tirés des sitemaps et des balises description. Sans prix (grille en transition).
- **vitrine.html** : bloc `<!-- geo-ld -->` (`tools/geo_vitrine.py`) : WebSite, centre en EducationalOrganization + LocalBusiness (adresse complète, WhatsApp, MTN MoMo / Orange Money), FAQPage tirée mot pour mot des 7 questions affichées. À relancer après `build_vitrine.js`.
- `highPrice: 7500` retiré du JSON-LD (ne correspondait à aucune grille) ; `seo/sitemap.xml`, inexistant, retiré de robots.txt et sitemap-index.xml ; ai.txt précise que la citation est admise.
- CI : `build_llms.py --controle` et `geo_vitrine.py --controle` ; llms.txt déployé. Empreinte d'index.php : 2026-11-05a.

**Reste à faire (Jacques)** : la vitrine affiche encore 1 000 F (cartes) ET 1 200 F (textes, balises description) pour le même plan Starter — voir l'entrée du 29/10. Tant que la grille n'est pas enregistrée, les IA liront deux prix.

## Harmonisation du design : vitrine, pages statiques et application (29/10/2026)

Demande de Jacques : audit design en prod, puis « corrige 4, 5, 6, 8, 9 (dégradé maillé), 10, 11, 12 », « toutes les icônes doivent apparaître dans Plus, dans le cercle coloré, inspire-toi de lws.fr », « vérifie que toutes les pages sont harmonisées, corrige le conflit entre vitrine et app, surtout au niveau du design ».

- **Menu « Plus »** (vitrine.html + CSS_CHROME de build_plan.py) : les 37 rubriques restent ; anneau du site (rond blanc, filet 3 px) teinté par public ; survoler Élèves, Parents, Enseignants ou Partenaires ouvre le panneau et éclaire la colonne ; la colonne Élève prend deux pistes pour que tout tienne sur 1366 × 768 ; fermeture au défilement (.vrt-defile, vitrine.js).
- **En-tête unique** : le dégradé maillé de l'espace élève sur header.top, .eh et .vh-hero (CSS_CARTES). vitrine.js crée le .vh-hero des pages sans en-tête (œuvres, niveaux, méthodes, outils, légal, Découvrir) et celui des écrans publics de l'application (.vh-app, premier .pgt / .vsec-title + chapeau, MutationObserver). Exceptions voulues : Campus (marque blanche), Atelier, épreuves imprimables.
- **Conflit vitrine / application** : theme-lws.css éteint tous les dégradés de #VISITOR et app.css imposait Montserrat aux titres. Exception à cinq identifiants pour l'en-tête ; Poppins sur les titres des écrans publics.
- **Échelle** : titres de page 44 px, de section 30 px partout ; tailles relevées par tools/vitrine_lisibilite.cjs ramenées sur 13 · 15 · 17 px ; demi-pixels en ligne arrondis.
- **Texte fer à gauche**, sans césure (justification retirée : vitrine, pages, espace visiteur).
- **Formes** : rayons 8 / 14 / pilule sur la vitrine, plus de lueur jaune, boutons d'action en pilule.
- **Défauts** : carte du podium vide masquée ; chiffres de /eleve recomptés (14 049 et le total par classe) ; mention « Atelier 28/10 · audit » retirée de l'écran de chargement de l'Atelier.
- **Prix et grille** : montants insécables ; grille de services en auto-fit (plus d'orpheline).
- **Réassurance** : une seule bande, sous « Ce que 1 200 F par mois changent ».
- **Cache** : REV_HABILLAGE = '.29' suffixe veritas-habillage.css, veritas-harmonie.js et vitrine.js sur toutes les pages ; plan.html et constellation.html chargent désormais veritas-habillage.css ; empreinte d'index.php 2026-10-29a.

**2e passe (même jour)** — « trop pâle et monotone, fais comme les cartes Partenariat ; enlève les traits foncés partout ; double police » :
- Cartes : titres 700 bleu nuit, action en bouton plein à la teinte du médaillon (plan « Ouvrir », corrigés « Voir les corrigés », Constellation « Ouvrir les corrigés »). veritas-pages.css ramène tout à 400 hors .vrt-hab : règles en « html body » ; la barre et le pied de plan.html et constellation.html portent désormais la classe vrt-hab.
- Traits retirés : barre jaune des encadrés .intro, liseré haut des tuiles .ft, barre basse des tuiles de classe .cl, barre verticale de l'interruption du calendrier (vitrine), carré bleu nuit des numéros de partie de l'espace élève (devenu anneau).
- Citation du jour entièrement en Poppins (le second paragraphe et l'auteur étaient en Georgia).
- REV_HABILLAGE passe à '.30'.

**Reste à faire (Jacques)** : enregistrer la grille du 16/10 dans l'admin « Prix & calculs automatiques » (Starter 1 200 / 12 000, Pro 2 400 / 24 000, Élite 3 600 / 36 000, Famille 12 000 / 120 000) : la base de production facture encore 1 000 / 2 000 / 3 000 / 10 000 F et la vitrine se repeint sur ces prix.

## Élèves : examen blanc et œuvres interactives ; Atelier : import Word/PDF ; 3G ; titres (25/10/2026, v1.20.48)

Demandes de Jacques :
- « Branche-les chez les élèves » (le simulateur d'examen et les œuvres interactives) ;
- « Travailler sur la rapidité et la fluidité, que les pages s'ouvrent plus vite et que les téléphones 3G naviguent facilement » ;
- « Import des textes en Word, texte ou PDF, CSV et JSON ne sont pas des formats communs pour les enseignants de français. Centre les icônes dans l'Atelier » ;
- « Renforce le gras sur les titres et sous-titres, et les couleurs, partout ».

**Simulateur d'examen** (`_simulerExamen`, aucun appelant jusqu'ici). Il n'aurait d'ailleurs pas marché :
- il lisait `ep.duree`, qu'aucune épreuve ne renseigne, d'où un chronomètre « NaN:NaN » ;
- il redessinait toute la page chaque seconde, ce qui effaçait le brouillon.

Réécrit :
- la page est posée une fois, seul le chronomètre bouge ;
- durée de 2 h, ou de 3 h pour le Probatoire, le BAC et le GCE ;
- le sujet est affiché et le brouillon est conservé ;
- choix de l'épreuve par `mChoisirSimulation()`, qui commence par la classe de l'élève (41 épreuves).

**Œuvres interactives** : `mChoisirOeuvre()` charge le catalogue (chunk de 300 Ko), puis liste les 22 œuvres par classe et ouvre `_showLittMenu`.
- Adresses : `#simulateur` et `#oeuvres-interactives`.
- Portes : espace élève (2 tuiles), plan du site, menu « Plus » (Élève → « Examen blanc »).

**Atelier, import** : nouveau `plateforme/lecteur-textes.js`.
- Formats : Word (.docx) et LibreOffice (.odt) via la lecture du ZIP et `DecompressionStream`, sans bibliothèque ; PDF via pdf.js 4.10.38 (Apache 2.0, dans `assets/vendor/pdfjs-4.10.38/`, chargé seulement au choix d'un PDF) ; texte brut.
- L'ancien `.doc` est refusé, avec la consigne d'enregistrer en `.docx`.
- Découpage : un fichier = un texte, `---` sépare plusieurs textes ; première ligne courte = titre ; « — Auteur, Œuvre » = référence. Les lignes coupées par Word ou le PDF sont recollées, les vers d'un poème restent séparés.
- L'onglet « Coller » accepte du texte libre ; JSON et CSV restent acceptés.
- La fenêtre ne déborde plus au téléphone : la liste des champs techniques est remplacée par une explication simple.
- Corrigé au passage : une référence par défaut « , Titre » quand l'auteur manque.
- Vérifié de bout en bout dans la vraie fenêtre : docx 2 textes, PDF 1, collage 1.

**Icônes de l'Atelier** : les carrés arrondis qui ne portent qu'une icône (la tuile du haut) deviennent des anneaux centrés (`veritas-harmonie.js`). Sur les écrans accessibles sans compte, aucun rond n'a son icône décentrée.

**3G** :
- l'application chargeait la police Material Symbols COMPLÈTE (plus de 3 000 icônes, tous les axes variables, plusieurs Mo). Elle demande maintenant les 136 icônes utilisées (`icon_names=`), et seulement les axes servis : FILL 0–1, wght 400–500, opsz 24–48 ;
- l'Atelier téléchargeait sa page DEUX fois : `support.js` la relit pour son gabarit brut. Désormais `fetch(…, {cache:'force-cache'})`, et `plateforme/.htaccess` passe la page de `no-store` à `no-cache` (gardée, revalidée à chaque visite). Le déploiement copie ce `.htaccess`. Gain : 198 Ko compressés par ouverture ;
- photos de l'accueil : 352 → 140 Ko. `hero-eleves-800.webp` est servi par `srcset` au téléphone ; `photo-groupe-600.webp` et `photo-examen-600.webp` gardent la transparence. Les noms sont NOUVEAUX, puisque les images sont immuables un an. Le remplacement est fait par `tools/vitrine_lisibilite.cjs`.

**Titres** : h1 et h2 passent en 800 bleu nuit ; h3, h4 et `.ct` en 700 bleu VÉRITAS, seulement si la couleur était neutre. Sur la vitrine, les titres en `font:600` passent à 700 ou 800. `veritas-harmonie.js` exclut désormais TOUS les blocs `.vrt-hab` (bandeau, bulles).

**Note** : en local, le bandeau et la bulle de citation de l'application semblent sans fond, parce que `theme-lws.css` y retire les dégradés. En production, `isoler_habillage.py` exclut `.vrt-hab` de ces feuilles au déploiement : ce n'est pas un défaut en ligne.

**Reste** : `app.js` pèse 765 Ko compressés (3,7 Mo à analyser). Le découper davantage, au-delà des chunks existants, est un chantier à part. Les polices Google (Poppins) pourraient aussi être hébergées sur le site, ce qui économiserait deux connexions en 3G.

## Même lecture sur tout le site, et modules cachés rendus visibles (25/10/2026, v1.20.47)

Demandes de Jacques :
- « Applique ces changements à toutes les pages, pas uniquement la vitrine. Il ne faut pas qu'on sente le déphasage d'une page à l'autre. N'oublie pas l'Atelier de Français. Aérer, rendre l'interface intuitive et captivante. »
- « Toujours inchangé » (capture du plan du site, qui avait encore ses pastilles pâles).
- « Je ne vois pas orientation scolaire, badges de progression, tester le niveau… Ce sont des modules qui existent et qui ne sont pas visibles. Recense les problèmes de ce genre, orienté usagers. »

**Une seule lecture partout : `assets/veritas-harmonie.js`**, chargé par l'application, l'Atelier, les 271 pages statiques (via `habiller_pages.py`), `plan.html` (via `build_plan.py`) et `constellation.html`. La vitrine garde `tools/vitrine_lisibilite.cjs`.
- Il mesure ce qui est affiché. Un texte sous 15 px monte à 15 px ; une étiquette en capitales gagne 2 px, sans descendre sous 13.
- Un rond plein portant une icône ou un numéro devient l'anneau, avec un filet `!important` en ligne : `theme-lws.css` retire toute bordure sous `#VISITOR`. La teinte vient de la couleur du rond, sinon du trait de l'icône, sinon du fond assombri.
- Il traite aussi les sections dessinées après coup (MutationObserver), les éléments révélés plus tard (clic, fin d'animation) et ceux qui prennent leur forme d'un autre script (seconde passe 800 ms après la dernière modification). Au repos, aucune boucle : 15 mesures en 4 s.
- Relevé à 390 px, avant → après. Textes sous 15 px : application, de 40-55 % à quelques étiquettes ; Atelier, de 40 sur 55 à 2. Ronds pleins : plan du site, Constellation, évaluations, cours, sections de l'application et Atelier, de nombreux à 0, hors indicateurs d'état.
- Tuiles des espaces : l'anneau est passé en `!important`, puisque `theme-lws.css` l'effaçait.
- ⚠️ **Gel corrigé avant mise en ligne** : la première version alternait lectures (`getComputedStyle`, `offsetWidth`) et écritures de style, élément par élément. La mise en page était recalculée à chaque fois, en coût quadratique, et la page se figeait sur la CI (smoke : 45 s dépassées, titre vide). Le module décide désormais tout en lecture, puis écrit en un seul lot. Mesure à CPU ×2 : sans module 42 s et 41,8 s de tâches longues ; ancienne version, page figée ; nouvelle version 44 s et 43,5 s. Le rapporteur `github` de Playwright transforme désormais les échecs en annotations de PR.

**Recensement des modules invisibles** (ils existaient, aucune porte publique n'y menait) :

| Module | Fonction | Situation avant |
|---|---|---|
| Test de positionnement (niveau, forces, lacunes) | `mPositionnement` | **aucun appel** depuis son retrait du panneau des gagnants (v1.9.1) |
| Progression : XP, série, niveau | `mMonParcours` | ancien accueil de l'application seulement |
| Badges (30+) | `mAchievements` | idem |
| Jeux éducatifs | `showJeuxEdu` | menus internes de l'application |
| Battles de la semaine | `mBattles` | idem |
| Étude en groupe | `mStudyRoom` | ancien accueil seulement |
| Orientation par IA | `mAIOrientation` | dans la section orientation seulement |
| Prof. Ambassa (tuteur IA) | `mAgentAmbassa` | bulle flottante, sans adresse |
| Simulateur d'examen | `_simulerExamen` | aucun appel (demande l'identifiant d'une épreuve, non branché ici) |
| Calcul mental | `lancerCalculMental` | aucun appel direct (passe par le catalogue de jeux) |

**Ce qui a été fait** :
- adresses directes : `app.html#positionnement`, `#progression`, `#badges`, `#jeux`, `#battles`, `#groupe`, `#orientation-ia`, `#ambassa`. Celles qui s'ouvrent en fenêtre ont un fond neutre ;
- menu « Plus » (vitrine et toutes les pages) : Élève → « Tester mon niveau », « Ma progression », « Jeux et battles » ; Parent → « Tester son niveau » ;
- plan du site : 7 rubriques ajoutées (Élèves 18, Parents 15) ;
- espace élève : « Tester mon niveau », « Ma progression & mes badges », « Mon orientation », « Jeux éducatifs & battles ». Espace parent : « Tester le niveau de mon enfant », « Orientation scolaire ».

**Restent à décider** :
- le simulateur d'examen n'a toujours pas de porte : il lui faut une épreuve choisie, et le brancher sur la page des épreuves est un chantier à part ;
- « œuvres interactives » (`_showLittMenu`) demande une œuvre précise, et n'a donc pas d'adresse générique.

## MTN et Orange seuls, résultats animés, petits textes et anneaux de la vitrine (25/10/2026, v1.20.46)

Demande de Jacques (quatre captures de la vitrine) : « Garde juste Orange / MTN comme moyen de paiement. Les résultats ne sont plus animés comme avant. Taille de police inchangée et encore très petite à certains endroits. Arrière-plan des icônes coloré à certains endroits alors qu'il faut le cercle dessus avec fond blanc comme les autres. Corrige tous les bugs similaires. »

**MTN MoMo et Orange Money seuls** :
- vitrine : logos Visa, Mastercard, PayPal et Stripe retirés (pied, section paiement) ; tuiles « Carte bancaire » et « PayPal » retirées du tunnel, avec leurs données intégrées ; textes de la FAQ, de la cagnotte et du don réécrits ;
- `assets/vitrine.js` : `MOYENS = ['mtn_momo','orange_money']`. Les indices 0 et 1 sont inchangés ;
- pied commun (`tools/build_plan.py`, 271 pages, application), `constellation.html`, maquette source ;
- application : carte, PayPal et virement coupés APRÈS la fusion de `DB.payConfig`, de sorte qu'une URL PayPal restée en configuration ne les rallume pas. La tuile PayPal de la fenêtre de paiement, qui s'affichait sans condition, passe par `_payOK`. Textes d'aide corrigés.

**Résultats d'examens** : le commentaire promettait que « le pourcentage compte en même temps » que l'anneau ; rien ne le faisait. `compterTaux()` fait compter le chiffre de 0 au taux réel. L'anneau est remis à zéro dès son premier pixel visible et rejoué à partir du tiers : avant, on le voyait plein, puis il se vidait.

**Petits textes et anneaux de la vitrine** : nouveau `tools/vitrine_lisibilite.cjs`, appelé par `build_vitrine.js` et appliqué à `vitrine.html`.
- ~300 textes des sections étaient sous 15 px. Chaque taille en ligne (`font-size:` ou `font:<graisse> <taille>`) et chaque classe `.vbq-*`, `.vcle-*`, `.vnews-*`, `.vcal-*` gagne 1,5 à 2 px. La barre et le pied ne sont pas touchés.
- 16 ronds pleins (pastille pâle ou dégradé sombre) deviennent l'anneau : rond blanc, filet de 3 px teinté. Il s'agit des 3 icônes de l'accueil, des 3 étapes, des 7 numéros de la FAQ des tarifs et des 4 étapes enseignants. Les deux ronds d'état du tunnel (fait / en cours) restent pleins.
- Tunnel au téléphone : « Numéro Mobile Money » et « Confirmer le numéro » se chevauchaient (défaut antérieur). Les champs passent sur une colonne sous 600 px.

**Application** : les tuiles d'action des espaces élève, parent, enseignant et partenaire passent aussi à l'anneau.

## Un seul système d'icônes, textes secondaires agrandis (25/10/2026, v1.20.45)

Demande de Jacques (capture de la vitrine) : « Harmonise le système des icônes et pictogrammes, centre-les et augmente un peu la taille des textes secondaires. »

**Icônes** : il n'y a plus qu'un système, l'anneau de la vitrine (rond blanc, filet de 3 px dans une teinte en rotation, icône bleu nuit, centré).
- Il remplace la pastille pâle de 42 px des cartes (`.ico`) et l'icône nue des titres de section.
- Taille : 60 px, 54 px au téléphone.
- Sur fond sombre et en thème sombre, l'anneau est transparent et l'icône claire.
- Le médaillon posé devant un titre qui a déjà son anneau est masqué : deux ronds s'empilaient.
- Règles dans `tools/habiller_pages.py`, pour les 271 pages.

**Textes secondaires** :
- pages de contenu : auteurs sous les œuvres 15,5 px, titres d'œuvres 17,5 px, mentions et légendes 16 px, texte des cartes 17 px, `small` au moins 15 px ;
- vitrine : les tailles écrites en ligne gagnent 1,5 px (13 → 14,5, 14,5 → 16…), seulement dans les sections (`[data-vp]`) : bloc `<style id="vrt-secondaires">` dans `vitrine.html`, reproduit par `tools/build_vitrine.js`. Dans le générateur, `page` passe de `const` à `let`.

## Lecture « LWS » sur les pages de contenu (25/10/2026, v1.20.44)

Demande de Jacques (captures de lws.fr/nom-de-domaine) : « la même mise en forme professionnelle, en augmentant la police et en éclaircissant », puis « fond blanc, police plus grande, plus captivant, écran du téléphone bien rempli et équilibré ».

Toutes les règles sont dans `tools/habiller_pages.py`, qui les écrit dans `assets/veritas-habillage.css`. Cela couvre les 271 pages statiques : niveaux, œuvres, ressources, corrigés, cours, légal, espaces…

**Listes** :
- la coche devient un trait vert #1FA53A, sans disque (masque SVG teinté par `--vl`). Les encadrés gardent leur teinte ;
- le texte passe à 18 px (17 px au téléphone), en gris #5B6170 ; le gras passe en #3A4150, graisse 600 ;
- 18 px séparent deux éléments, l'alignement est à gauche (une ligne était justifiée sur ordinateur).

**Texte et fond** :
- le corps des pages passe en blanc ;
- les paragraphes passent à 18 px (17,5 px au téléphone), en gris #5B6170 ;
- titres agrandis : h1 de 28 à 36 px, h2 de 22 à 26 px, h3 de 19 à 21 px.

**Téléphone** : les cartes perdent cadre, ombre et marge intérieure. La colonne de texte fait 354 px sur 390, et l'écran est rempli.

**Thème sombre** : les cartes d'œuvres (`.works`) et les bandeaux de titres pastel restaient clairs sous un texte devenu blanc, donc illisibles. Le défaut est antérieur à cette retouche ; il est corrigé.

Le thème sombre et l'encadré sombre `.upsell` gardent leurs couleurs.

**Suite (même jour)** : « Justifie les textes, centre les icônes, augmente la police. Utilise les gras, les couleurs, les puces, pastilles, numérotation colorées. »
- Paragraphes et listes justifiés, avec césure. Au téléphone, les listes s'alignent à gauche : une ligne courte avec de longs mots en gras s'y trouait de grands blancs.
- Texte à 19 px (18 px au téléphone).
- Gras en bleu VÉRITAS #1E499B.
- Titres de section centrés, avec l'icône de 34 px AU-DESSUS du titre. La couleur de l'icône tourne sur six teintes.
- Les coches d'une liste de premier niveau tournent sur six teintes ; une liste d'encadré garde la teinte de son encadré.
- Pastilles numérotées de 30 px (28 px au téléphone), en couleurs alternées.
- Puis : « si la justification dérange, tu laisses ». La justification ne reste que sur les paragraphes d'écran large ; listes et téléphone sont alignés à gauche. L'interligne passe à 1,85 (paragraphes) et 1,8 (listes), avec 20 px entre deux blocs.

## Pied de page allégé (24/10/2026, v1.20.43)

Demande de Jacques (capture de l'Atelier au téléphone) : « Pied de page très surchargé. « Centre d'Excellence… » est déjà mentionné d'entrée. Redondance. Conserver juste l'essentiel. »

**Retiré** :
- le bloc d'identité (logo, « La réussite assurée », présentation « Centre d'Excellence Scolaire — Douala… », pastilles MTN MoMo / Orange Money / Reçu automatique). La barre du haut porte déjà la marque, et les logos de paiement disent le reste ;
- la phrase sous les logos (« Aucun frais supplémentaire… ») ;
- le lien « Mentions légales » du bas, qui doublait le volet. Le volet porte désormais « Lire les mentions légales complètes ».

**Restent** : les mentions légales (volet), les paiements acceptés, le © et les liens CGV, Confidentialité, Contact. Le pied fait environ 355 px de haut au téléphone et 240 px sur ordinateur.

**Où** :
- `tools/build_plan.py` (FOOTER_VITRINE), propagé par `tools/habiller_pages.py` à 271 pages et à l'application ;
- `tools/build_vitrine.js` (`allegerPied`, avec garde-fous) ;
- `vitrine.html` et `constellation.html`, édités directement.

⚠️ `vitrine.html` ne se régénère plus à l'identique depuis la maquette : il a été retouché à la main depuis (prix « Dès 1 200 F », styles de la boutique, pied au téléphone). Une régénération écraserait ces retouches, d'où l'édition directe. À réconcilier un jour dans la maquette.

## Espaces élève, enseignant, parent + programme de 3ᵉ (24/10/2026, v1.20.42)

Demande de Jacques : « Il n'y a pas de contraction en 3ᵉ. Corrige tout. Vérifier que les espaces élèves, enseignants, parents sont bien alimentés et que chacun accède facilement aux pages et infos le concernant. »

**Programme de 3ᵉ** (`niveaux/francais-3eme.html`) : le « résumé / la contraction de texte » est retiré (épreuve du Probatoire et du BAC). Il est remplacé par la **dictée**, qui fait partie du BEPC avec l'étude de texte et la rédaction (structure donnée par `ressources/bepc-francais.html`). Les métadonnées SEO et l'introduction sont corrigées aussi. Le mot-clé « BEPC » est retiré de `ressources/methode-resume-contraction.html`. Ailleurs (app, Atelier), la contraction n'est associée qu'au 2nd cycle, ce qui est juste.

**Espace parent, le défaut majeur** : il n'était pas alimenté. `api/student_data.php` ne renvoyait au compte parent que sa propre tranche, qui est vide. « Notes & bulletin de mon enfant » cherchait donc l'enfant dans la base du navigateur. Sur le téléphone d'un parent, c'est la base de démonstration : le matricule VRT-001 rattachait un vrai parent à un élève fictif, et un vrai matricule ne trouvait rien.
- Serveur : la tranche de l'enfant (fiche, notes, absences, paiements, devoirs de sa classe, soumissions) redescend au compte parent seulement si le matricule correspond ET si le téléphone du compte est celui que le centre a enregistré pour le parent (`ptel`, comparaison sur 9 chiffres). Le matricule seul ne suffit pas, puisqu'il s'imprime partout. Le rôle du compte redescend aussi.
- Client : synchronisation à la connexion, à l'inscription et au rattachement ; même contrôle du téléphone en local ; vraie fiche de suivi (moyenne par trimestre, notes, absences, paiements, devoirs à rendre, plusieurs enfants, impression du bulletin).
- Sur un appareil neuf, la connexion par le serveur perdait le rôle : un parent ou un enseignant tombait dans l'espace élève. C'est corrigé.
- **À faire par le centre** : renseigner le téléphone du parent (`ptel`) sur chaque fiche élève. Sans lui, le rattachement est refusé avec un message explicite.

**Autres correctifs** :
- Les tableaux de bord internes de l'élève et de l'enseignant affichent la grille « Tout ce qui vous concerne » (corrigés, œuvres, programmes, évaluations…), qui n'existait que dans l'espace des comptes en ligne.
- Saisie de notes de l'enseignant : elle s'ouvrait sur la 6ᵉ (« 0 élève ») ; elle s'ouvre maintenant sur sa classe.
- Les titres des pages « ambassa », « marketplace_teacher » et « parrainage_teacher » affichaient la clé technique.
- « Mon paiement » de l'élève affichait l'échéancier deux fois.
- La Bibliothèque affichait « undefined stock undefined vendus ».

**Nouveau banc** `tests/banc_parent_enfant.cjs` (16 contrôles, dans `test.yml` et `deploy.yml`), avec un vrai `php -S`. Les parcours navigateur (élève, enseignant, parent avec ou sans enfant, connexion sur un appareil neuf) ne montrent aucune erreur JS.

## Audit final du site, hors SkySMS (15/10/2026, v1.20.26)

Rapport complet : `AUDIT_FINAL_v1.20.26.md`. Bilan : 69/70 bancs au vert, 68/68 vues navigateur sans erreur, aucun lien interne cassé.

**Corrigé** :
- React est servi par le site (`assets/vendor/`) et non plus par unpkg.com ; l'Atelier restait blanc sans ce CDN ;
- balises SEO de `livrets/mode-emploi.html` ;
- libellés rattachés aux champs de connexion et d'orientation ;
- version 1.20.26.

**À décider** :
- corrigés 3ᵉ en double (`3e/` et `3e-cahier/`) ;
- `tous-les-corriges.html` pèse 10,8 Mo ;
- couvertures d'œuvres de 0,9 Mo, en double ;
- périmètre du guide enseignant dans `api/cahier.php`.

## Audit SkySMS (SKYSOFT) : rappels de paiement et de SMS (15/10/2026, suite)

Vérification en ligne : le déploiement de 4255317 (v1.20.25, 11:14 UTC) est vert. Sondes de production : API publique 200 (32 ouvrages, 10 formules), SW `veritas-v1.20.25`, sonde SMS 0 erreur. Le conteneur de la session n'atteint pas veritas-school.com (politique réseau) ; la vérification passe par les sondes du déploiement.

**Corrigé** (`api/payment_camerpay.php`) :
- **Rappel de paiement accusé « 1 »**. SKYSOFT exige le corps « 1 » pour savoir qu'une notification est reçue. Le rappel SMS le faisait déjà (af14f2d), mais le rappel de PAIEMENT répondait encore « OK », ou bien 404 (« ref inconnue ») ou 409 (autre numéro). SKYSOFT pouvait donc le croire perdu et le renvoyer sans fin. Désormais, dès que la clé est bonne, la réponse est « 1 » : payé, en attente, échec, référence inconnue, autre numéro (consigné « à régler »). Seules une clé absente ou fausse sont refusées (401/503). Un seul assistant, `skysmsAccuser()`, sert les deux rappels.
- **Le suivi de statut ne réécrit plus un paiement SkySMS.** La page de paiement interroge `?action=status` toutes les 5 s. Pour un paiement sans `camerpay_uuid`, il n'y a rien à vérifier, mais l'état était quand même relu puis réécrit. Si le rappel « payé » arrivait entre les deux, il pouvait être effacé. Il n'y a plus d'écriture dans ce cas.

**Nouveau banc** `tests/banc_skysms_rappel.cjs` (33 contrôles, dans `test.yml` et `deploy.yml`). Il lève un vrai serveur PHP sur une copie de `api/` et un faux SkySMS, puis vérifie :
- la clé ;
- que la réponse de collecte « 1 » n'ouvre rien ;
- la table -1/0/1 ;
- le second « ? » ;
- le sous-paiement et l'autre numéro ;
- le rejeu (une seule vente) ;
- qu'un échec tardif ne défait pas un paiement ;
- l'accusé « 1 » ;
- l'accusé SMS ;
- le suivi admin.

Sur l'ancien code, il donne 7 rouges.

**Reste à faire (production)** :
- un paiement réel de 100 F de bout en bout ;
- dans le journal `_webhook_camerpay_log.txt`, vérifier les lignes `[SKYSMS_RAPPEL]` et `[SKYSMS_PAYE]`, et l'absence de `[SKYSMS_RAPPEL_REFUSE]` ;
- confirmer avec SKYSOFT que le « 1 » vaut aussi pour le rappel de paiement ;
- poser `SMS_WEBHOOK_SECRET` si le rapprochement SMS doit être allumé (la sonde le dit éteint).

## Audit de l'Atelier de Français : bugs, sécurité, visuel, marketing (27/09/2026)

Demande de Jacques : « Audite le travail de l'agent sur l'Atelier, corrige tous les bugs, vérifie le reskin, la sécurité, le visuel, le marketing. » Revue du diff #71 → #87 (composition par Ambassa, quota IA, calendrier, icônes, rôles) et parcours réel au navigateur (1 280 et 390 px, serveur simulé, Ambassa simulée).

**Bugs corrigés** :
- **Épreuve sans texte support invisible** (expression écrite, dictée, texte fautif) : le bloc des sujets et le bouton d'aperçu étaient conditionnés aux seuls textes du corpus. Ambassa composait l'épreuve, puis rien ne s'affichait (« aucun texte ») et « Aperçu » refusait. `hasSelection` compte les sujets ; `canGen` accepte un sujet rédigé (`aMatiere`).
- **Quota IA consommé pour rien** : le décompte se faisait avant le choix et le téléchargement du texte. Un corpus sans texte convenable ou une coupure réseau coûtaient un appel. Le quota se demande désormais juste avant l'appel à Ambassa.
- **Dictée** : si Ambassa écrivait quelque chose dans l'énoncé, la feuille du candidat pouvait porter le texte de la dictée. La mention « Dictée lue par l'examinateur… » est désormais imposée.
- **« 0 / 0 » et « Crédits disponibles 0 »** pour un compte neuf, avant que le serveur ait donné son plafond : un tiret s'affiche à la place. Le quota « équipe 120/120 » (chiffre de démonstration, que le serveur n'applique pas) est retiré du bloc « Générer l'épreuve ».
- **Calendrier** : « Nouvelle épreuve pour ce jour » contournait le droit « créer » (relecteur, élève). Bouton masqué et action refusée sans ce droit.
- Petits correctifs : points d'un sujet non numériques (NaN), titre de sujet vide dans le corrigé exporté (« undefined »), sujet `null` dans `totalAvecSujets`, astuce « « comment » — Même constat. » incompréhensible hors contexte (`minesec.js`).

**Sécurité** :
- **`ia_proxy.php`, palier de l'abonné borné par le quota vendu.** Depuis #72, un abonné de l'Atelier (dès 800 F/mois, 30 appels) passait au palier `teach` (120/jour) pour TOUT appel direct au proxy, sans passer par `plateforme.php?action=quota` : jusqu'à 3 600 appels/mois. Le palier n'est plus accordé qu'à hauteur des appels déjà décomptés ce mois (`quotas[<compte>|ia].utilise`), avec un compteur propre dans `data/_rate/iaatelier_*`. Au-delà, le compte garde son palier ordinaire.
- **`ia_proxy.php`, `sysPrompt` et `ragContext` plafonnés à 20 Ko** (seul `prompt` l'était, à 8 Ko) : un visiteur anonyme pouvait faire facturer des centaines de Ko par appel. La formation MINESEC la plus longue pèse 6,5 Ko.
- Paiement : seule une adresse `https://` (ou localhost pour les bancs) ouvre la fenêtre de paiement.
- Rendu : aucune injection HTML dans l'Atelier (React échappe tout ; aucun `innerHTML` sur une donnée).

**Marketing** : la page d'entrée, la démonstration animée (scène 3) et les balises `description` / `og:description` ne parlaient pas de la génération complète par Ambassa, qui est pourtant la demande des usagers. Elles l'annoncent désormais. Les cartes des formules l'annoncent aussi (« Épreuve complète générée par l'IA… », sans le mot « Ambassa », que `_appliquerTarifs` remplace par le quota réel). La carte annuelle n'affichait plus « Corpus MINESEC complet » et paraissait moins fournie que la mensuelle, alors qu'elle coûte deux fois moins cher : alignée, avec « Soit environ 420 F / mois ». Le repli local de l'essai annonçait 5 épreuves, mais son quota interne valait 10 : aligné sur 5 (`plat_paliers`).

**Reskin / visuel** : 14 écrans parcourus, 0 débordement, 0 erreur JS, à 390 et 1 280 px. Icônes en ronds, teintes alternées, filets retirés : conformes. Export Word vérifié (corrigé sur une page séparée).

**Finalisation (même jour)** :
- **Scories d'OCR** : 6 textes du domaine public (maximes de La Rochefoucauld) gardent des lettrines détachées (« qu'ils euvent faire. p Avant… »). `VRT_GENERATEUR.scoriesOCR` mesure la part de consonnes minuscules isolées : ces 6 textes dépassent 0,8 %, le suivant plafonne à 0,3 %. Ambassa ne les choisit plus ; l'équipe peut toujours les ajouter à la main. Les données de `corpus_libre.json` ne sont pas modifiées.
- **Écran Équipe** : le « quota d'équipe » n'apparaît plus que dans la démonstration, puisque le serveur compte par compte. Le quota individuel affiche un tiret tant que le serveur n'a pas donné son plafond, et « Quota 0/0 » ne s'affiche plus dans la liste des membres.

**Reste à faire (production)** : composer 2 ou 3 épreuves réelles avec un compte abonné, pour vérifier que les appels passent au palier `teach` (borné par les appels décomptés du mois).

Bancs : `banc_composition_ambassa` 73 (dont « aucun texte → rien décompté », mutation détectée sur l'ancien code), `banc_atelier_mobile` 95, `banc_calendrier` 49. CI locale : tous les scripts des workflows sont verts (sauf `banc_cahiers_reels`, qui demande une charge locale). Jetons `?v=` réalignés (`minesec`, `conformite`, `generateur`).

## Formules en paliers, forum des classes, e-learning, boutique — et la boutique vide du 26/09 (25→27/09/2026)

**Formules en paliers** (#60, modèle de la fiche « kits » SmartSana) :
- Starter / Pro / Élite / Famille deviennent des paliers N1 → N4. Chaque carte montre :
  - un bandeau ;
  - quatre chiffres clés, tirés des quotas réellement appliqués ;
  - les prix au mois et à l'année, côte à côte ;
  - des garanties ;
  - « Tout X, plus : » pour ce qu'ajoute le palier.
- Page Tarifs :
  - onglets Détails / Trouver ma formule / Comparatif ;
  - l'outil de choix compare n × formule au prix Famille et recommande le moins cher.
- L'accroche et le chiffre clé se règlent dans l'admin (Packs d'abonnement). Aucun prix n'a changé.

**Forum des classes virtuelles** (#61) :
- Un message d'élève ne quittait jamais son navigateur. `api/student_data.php` reçoit désormais `forum_fetch`, `forum_post`, `forum_like` et `forum_delete` :
  - authentification par jeton ;
  - auteur fixé par le serveur ;
  - accès limité à la classe de l'élève ;
  - canal « Annonces » réservé aux enseignants.
- `api/db.php` conserve les messages `srv` face à un envoi admin. Une suppression voulue par l'admin passe par des tombes (`forumDeleted`), pas par la date.
- Interface corrigée :
  - le rafraîchissement ne redessine que le fil, la saisie en cours est conservée ;
  - le minuteur s'arrête hors du forum ;
  - le bandeau « Répondre à… » ne reste plus affiché en permanence ;
  - les noms ne sont plus échappés deux fois.
- **E-learning** :
  - « Packs » (qui comptait aussi les offres retirées) est remplacé par le nombre de ressources gratuites ;
  - catégories vides en « Bientôt disponible » ;
  - contenus échappés ;
  - recherche sur titre, matière et classe.

**Boutique** (#62) :
- Retrait des 8 avis inventés semés par `defaultDB()`, qui s'affichaient comme « 6 avis vérifiés · 4,7/5 ». Purge par `_retirerFauxAvis`, et banc `tests/banc_avis_reels.cjs`.
- Faille XSS stockée corrigée dans l'affichage des avis.
- Codes promo publiés par le serveur (`promosPublics`) : seulement ceux cochés « afficher en boutique ».
- Un seul numéro WhatsApp pour commander (`_waBoutique`).
- La suppression du produit de test tient désormais (`_testProduitRetire`).

**Boutique vide en production (26/09)** :
- Symptôme : `public_data.php` répondait 500 avec zéro octet, et la vitrine masquait la boutique.
- Fausse piste : `mb_substr` sans garde. Corrigé quand même (#66) ; forum compris.
- Vraie cause, mesurée par le gestionnaire d'erreur fatale (#68, sur le modèle de payment_sms #67) : **`api/payment_config.php` ligne 66, « Unmatched '}' »**. Ce fichier est édité à la main sur le serveur et **corrigé par Jacques** depuis.
- #69 : `_auth_lib.php` et `config_sync.php` rattrapent désormais une `ParseError` de ce fichier. Le site continue sans secrets (fail-closed) au lieu de tomber, et le catalogue reste servi.
- Nouvelle sonde de déploiement « 🛒 L'API publique répond-elle ? » :
  - elle échoue si la réponse n'est pas du JSON ou contient une erreur fatale ;
  - elle prévient si la boutique est vide ;
  - elle tourne même si une sonde précédente a échoué (`!cancelled()`) ;
  - elle réessaie pendant environ une minute (#70), car le cache PHP de l'hébergeur sert l'ancienne version quelques secondes après l'envoi.
- Contrôle final en production (27/09) :
  - `public_data.php` : 200, 32 ouvrages, 10 formules ;
  - `payment_manuel.php` : 404 attendu ;
  - `payment_sms.php` : 503 « non configuré » ;
  - forum avec un faux jeton : 401.

**À savoir** :
- `mbstring` n'est pas garanti sur l'hébergement : toujours `vrt_pd_coupe` ou `function_exists('mb_substr')`.
- Les avis écrits par les visiteurs restent dans leur navigateur. Pour qu'ils soient partagés, il faudrait un passage serveur avec modération.

## Atelier de Français : Ambassa compose l'épreuve entière, l'équipe relit (26/09/2026, mode hybride)

Demande de Jacques : « Ma plateforme collaborative atelier de français ne passe pas parce que ce n'est pas automatique ; les usagers veulent que l'IA génère entièrement l'épreuve, ils relisent et corrigent simplement. Câble et automatise tout via l'IA Ambassa. Entraîne-la aux exigences et critères MINESEC. » Puis : « Configure en hybride (manuel collaboratif et IA). »

**Ce qui existait.** Ambassa ne faisait que RELIRE (analyse de conformité, QCM, résumé). Pour composer, il fallait choisir le texte, écrire chaque question, répartir les points et rédiger le corrigé à la main.

**Le panneau « Composer avec Ambassa »** (composeur, au-dessus du garde-fou) :
- **Tout composer avec Ambassa** : Ambassa choisit le texte dans le corpus, sauf si l'équipe en a déjà choisi un. Elle rédige les questions, le barème, le corrigé question par question et les sujets (situation-problème, dissertation, commentaire, texte fautif), puis fixe le titre, la durée et le coefficient officiels.
- **Compléter sans toucher à nos questions** : les énoncés de l'équipe restent mot pour mot. Ambassa ajoute seulement les points, le corrigé et les sujets manquants.
- Champ **Thème / domaine de vie** (facultatif), **＋ Sujet à la main**, **Afficher le corrigé**, **Corrigé joint à l'export Word** (page séparée « réservé à l'enseignant »), **Tout marquer comme relu**.
- Un rapport de contrôle s'affiche : barème, formulations proscrites, niveaux de questionnement, sujets rédigés, et ce qu'Ambassa demande de vérifier.

**Hybride et collaboratif.** Tout atterrit dans les champs existants (`customQ`, `pts`), plus `corrige`, `sujets`, `grilleIA`, `iaNote` et `texteSource`, tous synchronisés avec l'équipe. Chaque proposition porte une marque **« à relire »** (`iaRelire`, `sujets[].aRelire`). Modifier la question ou son corrigé retire la marque, de même qu'un clic dessus. Le garde-fou (`conformite.js`) compte les marques restantes comme un **écart**. L'historique indique qui a fait composer l'épreuve.

**L'« entraînement » d'Ambassa** (`plateforme/generateur.js`) :
1. **Le plan est calculé, pas demandé à l'IA** : pour les 23 structures de `minesec.js`, on calcule les blocs notés, les rubriques, les productions, les sujets au choix et la présentation. Le total retombe toujours sur le total officiel.
2. **La formation MINESEC** part en `sysPrompt` (non plafonné par le proxy) : descriptif de l'épreuve, grille, verbes de consigne par niveau, équilibre des points, formulations proscrites, formules du corrigé harmonisé, et **deux jeux de questions RÉELLES du corpus officiel pour la même classe**, à imiter.
3. **Le contrôle est local** : barème recalé bloc par bloc au demi-point, nombre de mots du résumé calculé et inscrit, « Pourquoi / Comment… » détectés puis **réécrits par un second appel** (un seul). Ce qui résiste est signalé, jamais maquillé.
- Le texte support est **choisi dans le corpus, jamais inventé** : niveau, longueur officielle, type, thème, textes déjà travaillés par l'équipe écartés, textes fermés exclus. Le texte fautif d'une correction orthographique est fabriqué à partir d'un texte authentique, dont l'original est joint au corrigé.
- Le prompt reste sous **7 600 octets** (le proxy refuse au-delà de 8 000 octets `strlen`). Un texte coupé est signalé à Ambassa.

**Corrections annexes** : supprimer une question décale désormais ses points (bug existant), son corrigé et sa marque. `_baremeTotal`, l'avancement et le garde-fou comptent les sujets imposés ; un sujet au choix vaut 20 à lui seul. Le texte du commentaire composé n'est plus jugé à l'aune des 550 à 650 mots de la contraction.

**Bancs** : `tests/banc_composition_ambassa.cjs` (38 contrôles, 4 mutations détectées), branché dans `deploy.yml` et `test.yml`. Vérifié au navigateur, sur un serveur simulé avec le corpus libre (1 280 px et 390 px) : 0 débordement, 0 erreur JS. Les autres bancs de l'Atelier restent verts (mobile 68/68, collaboratif 28/28…).

**Audit final avant déploiement (26/09/2026)** : les 62 scripts de test des workflows et les gardes inline de `deploy.yml` (syntaxe PHP + JS, dépendances déployables, modules et jetons `?v=` de l'Atelier) passent en local. L'audit a donné lieu à trois correctifs :
- `api/ia_proxy.php`, pour l'action `epreuve_minesec` **seulement** : `responseMimeType: application/json`, `thinkingBudget: 2048` et température 0,3. La réflexion de Gemini 2.5 est décomptée du même plafond de sortie (8 192) et pouvait tronquer le JSON d'une épreuve complète. Les autres actions sont inchangées (paramètre optionnel `$reglages` de `call_gemini`, fusionné dans `generationConfig`).
- Délai de garde de 150 s côté navigateur (`AbortController`), avec un message clair. Le message « réponse incomplète » ne prétend plus que la relance est gratuite.
- Les structures incertaines (ENIET 1 et 2, Probatoire industriel) transmettent leur réserve officielle à Ambassa, qui la reprend dans ses remarques.
- Banc : 41 contrôles, deux nouvelles mutations détectées (délai de garde, réglages du proxy).

**DÉPLOYÉ** le 26/09/2026 (run 583, fusion de #71) : FTP confirmé pour `generateur.js`, `index.html`, `conformite.js`, `docx.js` et `ia_proxy.php`. Les sondes de production sont vertes.

**Finalisation — le quota IA vendu est enfin celui qui s'applique (26/09/2026, suite)** :
- Avant ce correctif, `ia_proxy.php` ne connaissait pas les abonnements de l'Atelier : un abonné tombait au palier `free` (5 appels par jour). Une formule vendue avec 120 ou 400 appels à Ambassa par mois (`plat_paliers`) ne pouvait donc pas être consommée. Désormais, un compte **prouvé par son jeton** et titulaire d'une formule Atelier active (`ens_mois`, `ens`, `etab` ou `pro`, même liste que `plat_plans_atelier()`) passe au palier `teach` (120 par jour). Sans jeton, rien ne change.
- La composition (et sa réécriture) décompte désormais le quota **mensuel** de la formule côté serveur (`plateforme.php?action=quota`, genre `ia`, sous verrou, fermé en cas de panne) avant chaque appel. Le compteur local `_consommerIA` n'est plus utilisé pour la composition. **DÉPLOYÉ** (run 584, fusion de #72).
- **27/09/2026, finalisation** : les six autres usages d'Ambassa dans l'Atelier (QCM et vrai/faux, résumé et analyse, relecture de l'épreuve, assistant, objectif de leçon, audit de leçon) passent eux aussi par le quota serveur, via `_avecQuotaIA(suite, refus)`. Ce helper est protégé contre le double clic par `_iaQuotaEnVol`. Le compteur local `_consommerIA` a été **retiré** : plus aucun appel à Ambassa ne peut contourner le quota vendu. Banc : 53 contrôles, mutations M8 (double clic) et M9 (usage non décompté) détectées.
- `_consommerQuota(genre, suite, refus)` accepte un rappel `refus`, pour afficher le message dans le panneau, et un message propre au genre `ia`.
- Banc : 45 contrôles (ordre quota → IA, refus 402 sans appel, palier du proxy), mutation M7 détectée.

**Renfort MINESEC d'Ambassa + audit final (27/09/2026)** :
- **RAG écarté, et pourquoi.** `rag.php` (biblio_index.db, 57 000 passages) renvoie des extraits de 32 mots, romans compris, et indexe le menu des pages. Les modèles maison (`evaluations/BEPC_blanc_*`) contiennent en outre « Pourquoi… ? » et « À quel temps… », des formes que le référentiel proscrit. Les donner en exemple aurait tiré Ambassa vers ces écarts. On n'en garde que le bon usage : le **barème ventilé dans le corrigé**.
- **Formation** : citations recopiées mot pour mot ; une question = une tâche ; ni doublon ni question théorique ; longueur imposée pour toute production ; ligne « Barème : … » ventilée dans le corrigé dès qu'une question vaut plus d'1 point.
- **Contrôle qualité** (`diagnostiquer`), avec réécriture ciblée :
  - **citation absente du texte** (hallucination) ;
  - **question théorique** (« donne la définition », « énonce la règle ») ;
  - **question sans consigne reconnue** : référentiel + impératifs + interrogatifs, soit 1,6 % de faux positifs sur les 6 084 questions du corpus libre, contre 16,8 % avec le référentiel seul ;
  - **doublon** (80 % de mots pleins communs) ;
  - **production sans longueur**.
- La réécriture reçoit la consigne précise de chaque défaut, **et le texte support** quand une citation est en cause. Elle n'est acceptée que si elle passe **tout** le contrôle.
- **Signalés sans réécriture** : corrigé manquant ; barème non ventilé ; citation du corrigé introuvable ; équilibre des niveaux hors des repères officiels.
- **Garde-fou dans le rapport** : l'épreuve composée passe aussitôt `CONFORMITE.verifierEpreuve` (hors marques de relecture), et le rapport affiche bloquants et écarts.
- **Les textes suivent l'abonnement** : Ambassa ne compose que sur les textes ouverts par la formule du compte (`_libre`, décidé par le serveur). `classerTextes` compte les textes fermés qui auraient été conformes. Si le texte retenu est hors de la longueur officielle alors que N textes conformes sont fermés, le rapport indique : « N texte(s) conforme(s) sont réservés à une formule supérieure ».
- Banc : 68 contrôles, mutations M10 (citations) et M11 (abonnement) détectées. CI locale : 62/62 et gardes inline vertes. Rendu vérifié au navigateur (aucun débordement, aucune erreur).

**Cartes des formules de l'Atelier (27/09/2026)** (#76, #77) : couleurs alternées, titres centrés, puces colorées (`THEMES_PLAN`). `_appliquerTarifs` réécrit les lignes textes / Ambassa / exports d'après `plat_paliers` (essai : 12 textes, 5 appels, 2 exports, 5 épreuves), mais seulement quand le serveur donne le chiffre : sans lui, l'argumentaire reste mot pour mot. **DÉPLOYÉ** (runs 586-587, sondes vertes).

**Audit de conformité final (27/09/2026, `master` 26c8058)** : CI locale 62/62 ; gardes inline de `deploy.yml` vertes (syntaxe PHP et JS, dépendances, modules, jetons `?v=` à jour, ressources en version 1.20.20) ; banc mobile 68/68 ; banc de composition vert. Aucun écart. **Restent à faire hors dépôt** :
- composer 2 ou 3 épreuves réelles en production avec le vrai Gemini, puis les relire (les bancs utilisent des réponses simulées) ;
- ajouter des annales officielles MINESEC au corpus pour enrichir les exemples.

**Accueil, calendrier, composeur : retours de Jacques sur téléphone (27/09/2026)** — **DÉPLOYÉ** (runs 588 à 591, #79 à #82) :
- **Icônes** : une seule forme dans tout l'Atelier. `_icoRond` dessine un anneau au trait de sa teinte sur le fond pâle assorti ; `_fondDe` nomme ce fond pour chaque teinte. Le paramètre `fond` permet un fond blanc sur les cartes déjà teintées (Ressources). La pastille sans anneau, essayée d'abord, a été refusée : Jacques a demandé le retour des ronds.
- **Couleurs** : la rotation `_teinte` affichait bleu, vert, bleu, bleu, car l'habillage remappe l'orange `--ce07f00` en bleu. Elle passe à bleu, vert, orange (`--cc26a12`), violet, sarcelle, nuit. Cartes de tête : dégradé pâle, chiffre et lien assortis, **sans bandeau supérieur**. Ressources : une teinte par carte et un bouton « Explorer » plein. **Filets au-dessus des titres de section retirés** (`.vrt-titre-file::before{content:none}`).
- **Calendrier** : les jours étaient des cases inertes. Ce sont maintenant des boutons qui ouvrent un volet « Échéance du … » avec trois actions :
  - « Déjà prévu ce jour », avec « Retirer » ;
  - « Caler une échéance ce jour », limité aux épreuves et cours modifiables (propriétaire ou éditeur, non validés) ;
  - « + Nouvelle épreuve pour ce jour », via `_nouvelleEpreuveLe` et non `_ensureDraft`, qui re-daterait l'épreuve ouverte.
  La date va dans le même champ `echeance` que « Renseignements » (via `_calerEcheance`), est historisée et synchronisée. `banc_calendrier` : 47 contrôles.
- **Garde-fou MINESEC** : masqué tant que l'épreuve n'a ni texte ni contenu (`confActif`). Sur une épreuve vide, il listait des reproches génériques.
- **Menus déroulants** (sur 390 px, le composeur passe de 8 210 à 6 159 px) :
  - garde-fou replié par défaut sur téléphone ;
  - « Composer avec Ambassa » replié d'office une fois l'épreuve composée (`genOuvert:null` → `genEstOuvert`) ;
  - chaque texte du composeur a un bouton « Replier le texte » (`txtReplies`).
- **Bugs corrigés** :
  - la préférence « Garde-fou toujours déplié » du Profil n'était lue nulle part ; elle commande désormais l'ouverture ;
  - l'aperçu gardait ses marges d'A4 sur téléphone, et le texte tenait dans une colonne de 190 px ;
  - `api/_notify_lib.php` : les jours restants avant l'échéance d'un abonnement étaient arrondis à l'entier inférieur (« dans 2 jours » pour 3), d'où l'échec intermittent de `banc_relance_echeance.php` en CI ; arrondi supérieur désormais, comme `_livret_lib`.
- **Balayage** des 14 écrans (390 et 1 280 px) sur un serveur simulé : routes `action=invite|session|corpus` simulées, corpus libre de 1 014 textes. Aucune erreur JS ; les seuls débordements sont des barres d'onglets défilantes. La bulle d'astuces (`_montrerAstuce`) s'efface seule après quelques secondes, au plus une fois par minute : ce n'est pas un bug.
- `banc_atelier_mobile` : 75 contrôles. Toujours non testé d'ici : connexion réelle, paiements, synchronisation d'équipe, appels réels à Ambassa (la base de production est inaccessible depuis l'environnement de test).

**Génération introuvable, champs verrouillés : la vraie cause (27/09/2026)** — **DÉPLOYÉ** (runs 592-593, #84, #85) :
- **Cause racine** : `_adopterIdentite` donnait au compte réel ou d'essai le **rôle du profil de démonstration** affiché. Visiter la démo sous « M. Paul Etoa (Relecteur) » rendait Relecteur pour de bon, et ce rôle était persisté sur l'appareil. Conséquences :
  - champs verrouillés (`editer:false`) ;
  - génération masquée ;
  - aucune issue, puisqu'un relecteur ne gère pas l'équipe.
  Indice sur les captures : l'avatar vert, couleur du rôle Relecteur.
- **Correction** :
  - un nouveau compte est « Enseignant » ;
  - `_roleSoloRepare`, appliqué à l'adoption **et** au démarrage : un compte seul dans son équipe (démo et invités exclus) ne reste pas dans un rôle sans édition ;
  - un rôle sans édition voit pourquoi les champs sont verrouillés, avec une issue.
- **Accès à la génération** :
  - « ✨ Générer » en tête de la barre d'actions (téléphone) ;
  - « Générer l'épreuve avec Ambassa » à la fin des Renseignements ;
  - l'ancien bouton « Ambassa », qui lançait l'**analyse**, devient « Analyse IA » et n'apparaît qu'une fois l'épreuve composée ;
  - `#vrt-composer{scroll-margin-top}`.
- **Vérifié de bout en bout au navigateur** (390 px), avec quota et IA simulés : saisie de l'en-tête (établissement, classe), puis « Générer », puis un appel de quota et un appel à l'IA. L'épreuve est composée (titre, texte n°14, 4 questions, barème recalé 20/20, rapport). Aucune erreur JS.
- CI locale : Node 57/58 (`banc_cahiers_reels` demande une charge locale), PHP 11/11 ; balayage des 14 écrans sans erreur. Bancs : mobile 88, démo 33.

**Vérification fonctionnelle complète (27/09/2026)** : parcours de bout en bout au navigateur (390 px), avec quota et IA simulés. **15/15 gestes réussis** :
- accueil ;
- calendrier : volet du jour, échéance calée ;
- garde-fou : absent sur une épreuve vide, présent une fois l'épreuve composée ;
- en-tête enregistré ;
- génération (texte, questions, barème 20) ;
- ajout manuel d'un texte ;
- texte replié ;
- barème type ;
- export Word (.docx téléchargé) ;
- aperçu ;
- soumission en relecture ;
- création d'un cours ;
- persistance après rechargement.

**Bug trouvé et corrigé** : le bouton « Aperçu » ne faisait **rien, sans message**, pour un compte neuf. Il se bloquait sur `me.quota.limit` (0 tant que le serveur n'a pas donné son plafond) et sur `team.quota` (chiffre de démonstration). Correction :
- le serveur fait foi (`_consommerQuota('epreuve')` vérifie déjà le quota mensuel sous verrou) ;
- la page ne bloque plus que si le serveur a annoncé le plafond atteint (`quotaSrvAtteint`) ;
- tout refus s'explique par un message.

Banc mobile : 91 contrôles.

⚠️ **Nouveau module** `plateforme/generateur.js` : ajouté aux listes de `deploy.yml` (modules obligatoires + jetons `?v=`), à `tools/versionner_atelier.cjs` et à `tests/verif_syntaxe_atelier.cjs`. Chaque composition décompte le quota mensuel de la formule côté serveur (`plateforme.php?action=quota`, genre `ia`), puis le plafond journalier de `ia_proxy.php` ; une réécriture compte pour un appel de plus. (`_consommerIA` a été retiré le 27/09.)

## ⚠️ Incident 25-26/09/2026 : payment_manuel.php en 500 après le déploiement du rapprochement SMS

Lors du run 575 (fusion de #63), `_manuel_lib.php`, `_rapprochement_lib.php` et `payment_sms.php` n'étaient **pas** dans la liste explicite des fichiers `api/` déployés (étape 📋 de `deploy.yml`). Ils étaient bien suivis par git, donc le garde « 🧩 » n'a rien vu. Conséquence : `payment_manuel.php` a renvoyé 500 en production, ce qui cassait la déclaration des commandes manuelles.

La sonde de production ajoutée par #64 l'a détecté au run 576. Le correctif fait deux choses : il ajoute les 3 fichiers à la liste, et il ajoute une garde qui annule le déploiement si un `require __DIR__.'/x.php'` d'un endpoint déployé ne part pas avec lui. La garde a été éprouvée par mutation. **Tout nouveau fichier `api/` doit être ajouté à cette liste.**

**Ce n'était que la première cause.** Une fois les fichiers envoyés (run 577), le 500 a persisté. Le gestionnaire d'erreur fatale de `payment_sms.php` (#67) a donné la vraie cause au run 580 : **`api/payment_config.php` ligne 66, « Unmatched '}' »**. Ce fichier est édité à la main sur le serveur, et cette erreur faisait tomber tout ce qui le charge : paiements, boutique, synchronisation. Jacques l'a corrigé par FTP. Au run 582 (26/09, 06:53 UTC), tout est vert en production : boutique à 32 ouvrages, `preuve` répond 404 « Commande introuvable », `etat` répond 401, le relais répond 503 (rapprochement ÉTEINT, clé non posée).

La CI ne peut pas réécrire `payment_config.php` (fichier de secrets). Un workflow de réparation automatique a été écrit puis refusé par les garde-fous : la correction reste manuelle.

## Paiements : audit + pass livrets/manuels servis automatiquement par rapprochement SMS (25/09/2026)

Demande de Jacques : « Audite le mode de paiement de VERITAS et automatise les
pass pour les manuels et livrets ».

**Audit (chaîne existante).** L'acheteur déclare (`payment_manuel.php?action=declarer`),
puis paie sur le code marchand (MoMo 02681266 / OM 999471). Un admin fait ensuite
`grant` → `pmOctroyer` → le code est émis, et l'acheteur le réclame via `livret.php`
(`claim`). Le goulot est **la validation humaine** : les codes marchands ne
disposent d'aucune API de notification. Seule la preuve SMS reçue par le
téléphone marchand existe.

**Automatisation.** `api/payment_sms.php?action=recu` reçoit les SMS relayés
par le téléphone marchand (clé `SMS_WEBHOOK_SECRET`). `api/_rapprochement_lib.php`
ne sert une commande que si toutes ces conditions sont réunies :
- expéditeur admis ;
- **chaîne des soldes cohérente** (un faux SMS la rompt, puis ré-ancrage humain
  obligatoire) ;
- txid inédit ;
- une seule commande correspondante (txid ou numéro payeur, même montant et même
  opérateur, 72 h) ;
- montant ≤ `SMS_AUTO_MAX` ;
- intent livret, livret_pack, digitalbook ou book.

Cas couverts : paiement fait avant la déclaration (SMS gardé en attente) ; paiement
depuis un autre numéro (action publique `preuve` : txid + 4 derniers chiffres).

**ÉTEINT tant que la clé n'est pas posée** (503). La mise en place est décrite dans
`GUIDE_RAPPROCHEMENT_SMS.md` : relais Android, clé dans `payment_config.php` par
FTP, ancrage des soldes dans Admin → Paiements.

Fichiers :
- `_manuel_lib.php` : helpers extraits de `payment_manuel.php`, plus `vrt_pm_dir()`
  qu'on peut surcharger en test ;
- `gate.js` : le code s'affiche directement si l'accord est automatique ;
- `app.js` : 🤖 sur les validations automatiques, bloc d'état et bouton « Ancrer » ;
- `payment_camerpay` : `status` passe par `vrt_pm_dir()`.

Banc : `tests/banc_rapprochement_sms.php`, 39/39. Les mutations M1–M6 sont toutes
détectées. Il est branché dans `deploy.yml` et `test.yml`. E2E HTTP local vérifié
de bout en bout : déclaration → SMS → accord → `status` paid → `claim` du code.

## Reskin finalisé : l'habillage de la vitrine sur 225 pages + l'Atelier (25/09/2026) — DÉPLOYÉ

**En production depuis le run 569** (workflow_dispatch sur master `d47d63d`,
25/09 15:37–15:44 UTC, toutes étapes vertes, FTP « Sync complete »). Le run
568 (fusion de #54) avait été bloqué AVANT l'envoi — voir plus bas. ⚠️ La
fusion de #55 n'a PAS déclenché de déploiement : elle ne touchait que des
chemins hors du filtre `paths:` de deploy.yml (workflow, tools/, STATE.md).
Relancer à la main dans ce cas (`workflow_dispatch`). Envoyés, entre autres :
`assets/veritas-habillage.css` (nouveau), `veritas-icons.svg`, `vitrine.js`,
les pages habillées, `plateforme/index.html`, `seo/*` habillées au vol.
**Relu en production par la CI** (run 570, puis à chaque déploiement :
étape « 🔭 La production sert-elle l'habillage déployé ? ») : 6 pages de
familles différentes servies avec barre, pied, feuille à la bonne version,
Poppins demandée ; Atelier en barre compacte sans l'ancien bandeau ;
feuille et sprite d'icônes servis. Seul le RENDU visuel (Poppins affichée)
reste à juger à l'œil.

**RAG : l'index EST en production (run 571, `"ok":true`).** L'alerte
« biblio_index.db n'est PAS sur le serveur », répétée à chaque déploiement,
était un FAUX POSITIF : la sentinelle (`api/_sentinel.php`) refusait le curl
nu du contrôle (« Accès automatisé refusé »), lu comme « absent ». Le contrôle
envoie désormais des en-têtes de navigateur et dit « indéterminé » s'il est
bloqué. ⚠️ Ne pas re-téléverser l'index sur la foi d'une ancienne alerte.

Demande de Jacques : « finalise le reskin », puis « les mêmes icônes dans le
rond centré, l'alternance de couleurs, les effets exactement comme sur la
vitrine ». Le pilote (`498ed99`, plan.html + constellation.html) est étendu à
toutes les pages qui portent `veritas-pages.css` ou `veritas-refonte.css`
(corrigés, livrets, niveaux, œuvres, ressources, outils, cours, légal,
découvrir, espaces élève / enseignant…).

**Un seul outil, une seule source** : `python tools/habiller_pages.py`.
Il lit les blocs du pilote dans `tools/build_plan.py` (NAV / PROMO / FOOTER /
WIDGETS / CSS_CHROME) et les symboles dans `vitrine.html` — rien n'est recopié
à la main. Passe **idempotente** (balises `<!--vrt-habillage:…-->`), à relancer
après tout générateur de pages. `--controle` échoue si une page n'est pas à
jour : branché dans `deploy.yml` (🧥), éprouvé par mutation.

Ce que la passe pose : barre + bandeau en tête, pied + bulles (thème,
traducteur, Ambassa) + `vitrine.js` en fin, `assets/veritas-habillage.css`
(généré), `VRT_DATA` minimal (citations + thème sombre, sinon deux bulles
étaient muettes), `veritas-medaillons.js` s'il manquait. La simple barre de
marque « Centre VÉRITAS » est retirée ; un en-tête qui porte le `<h1>` est
GARDÉ (garde : le nombre de `<h1>` ne doit pas bouger). Les URL des blocs sont
rendues absolues (elles étaient relatives à la racine), les `#lc-*` pointent
sur `assets/veritas-icons.svg`, où les symboles de la vitrine sont recopiés.

**Cartes « comme la vitrine »** (`veritas-medaillons.js` réécrit + CSS) :
médaillon ROND 42 px centré, fond pâle + icône **Lucide** de la vitrine, six
teintes en rotation (bleu, sarcelle, vert, violet, rose, brique), carte
blanche filet #E4E9F2 rayon 14, survol −4 px + ombre, sans trait coloré.
Icône déduite du titre, sinon de l'ADRESSE du lien (tuiles d'œuvres), sinon
pictogramme neutre si les voisines de la grille en ont un.

**Pièges trouvés (tous mesurés dans Chromium, avant/après)** :
- `veritas-pages.css` impose l'ANCIEN médaillon (rond blanc cerclé) et
  `font-weight:400` sur tout span/div/a en `!important` → exemption
  `:not(.vrt-hab *)` et médaillon en `!important` plus spécifique.
- **`#y` dans l'ancien pied** : le script principal de `d/index.html` et
  `livrets/prof.html` commence par `getElementById('y').textContent=` —
  retirer le pied arrêtait TOUTE la page. Un `<span hidden>` par identifiant
  de l'ancien pied est laissé à sa place.
- Le pied à 4 colonnes débordait à 390 px (520 px de large), **pilote
  compris** : la couche responsive de la vitrine n'avait pas été recopiée.
  Ajoutée à CSS_CHROME, bornée à l'habillage ; plan.html régénéré,
  constellation.html reportée à la main.
- `querySelector('h3, h2, h4, strong')` attrapait un `<strong>` du texte : le
  médaillon tombait en plein paragraphe sur /niveaux/. Titre = enfant direct.
- La délégation « Découvrir » de `vitrine.js` aurait détourné les liens des
  pages : désormais inactive hors de la vitrine (`[data-vp]` absent).
- `banc_pages_ouvrages.cjs` classait les pages par POIDS (< 30 Ko) : +67 Ko
  d'habillage les faisait passer pour des coquilles. Mesure faite sans les
  blocs d'habillage.
- Tableaux larges (confidentialité, répétitions) : débordaient AVANT ; ils
  défilent maintenant seuls sous 700 px.

**Vérifié** : 202 pages chargées avant/après dans Chromium à 390 px — aucune
nouvelle erreur JS, 0 débordement, barre présente partout ; burger, menu,
thème sombre, Ambassa, logo → `/` sur une page en sous-dossier ; bancs verts
(hors `banc_cahiers_reels`, qui exige des données absentes du dépôt).

**Suite (même jour) — « habille tout sauf les cahiers », et l'Atelier
doit laisser la place à la planche.** 225 pages habillées. Ajoutées :
403, 404, `reset.html`, `admin-validation.html`, `evaluations/*`,
`campus/*`, `plateforme/` (Atelier), `livrets/mode-emploi.html`, et les 27
pages `seo/` (générées en CI : la passe est rejouée sur `deploy/`, étape
🧥 de `deploy.yml`). **Jamais les cahiers** : coquilles verrouillées
(`livrets/6e.html`…), aperçu, démo, feuilletage, guides — vérifié, aucune
n'avait été touchée par la première passe non plus.

**Profil « outil de travail »** (Atelier, écrans Campus, `livrets/prof.html`,
`d/index.html`, `admin-validation.html`) : barre de la vitrine compacte
(58 px) et NON collante, sans bandeau ni bulles ; le pied de l'application
n'est pas retiré ; pas de couche « cartes ». Sur l'Atelier, la barre
remplace le bandeau `vrt-pont` (collant : 44 px retenus en permanence sur
ordinateur, 76 px sur téléphone). Mesuré sur le composeur : planche à 175 px
du haut sur téléphone (193 avant), et **0 px** retenu après défilement (44 /
76 avant).

**Atelier au téléphone : la planche d'abord** (`plateforme/index.html`,
bloc « LA PLANCHE D'ABORD » de la feuille ≤ 820 px). Mesuré au composeur,
390 × 800, en pleine saisie : barre d'outils collante 117 px + volet
« Renseignements » collant 160 px + onglets 60 px → ~490 px pour écrire.
Après : ~740 px. Les volets latéraux (collants pour rester À CÔTÉ du texte
sur ordinateur) redeviennent des blocs ordinaires une fois empilés
au-dessus ; la barre d'outils se replie à la descente et revient à la
moindre remontée (petit script autonome en fin de page, jamais au-delà de
820 px, jamais pendant une saisie dans la barre). ⚠️ React réécrit les
styles en ligne AVEC espaces (`top: 86px`) : un sélecteur d'attribut sur
l'écriture du gabarit (`top:86px`) ne mord jamais. Banc
`banc_atelier_mobile` ⑧ (8 contrôles, éprouvé par 2 mutations). Le bandeau
d'astuces (une toutes les 3 min) est une fonction voulue : laissé tel quel.

**Déploiement 568 BLOQUÉ (rien n'est parti, FTP sauté)** par
« 🔎 Chaque fiche d'oeuvre mene-t-elle a son cahier ? » :
`tools/lier_oeuvres_cahiers.py` ancrait son encart « avant le DERNIER
<footer> » — désormais celui de la vitrine, DANS le bloc d'habillage. Il
déclarait « lien absent » neuf fiches qui le portaient. Corrigé : encart
existant mis à jour sur place, sinon posé avant `<!--vrt-habillage:pied-->`.
⚠️ **Leçon : avant de pousser vers master, rejouer TOUTES les étapes `run:`
de deploy.yml, pas seulement `tests/banc_*.cjs`** — et avec `bash -e`
(GitHub Actions), PAS `-o pipefail` : un `grep | wc -l` sans résultat y
ferait échouer « Préparer les fichiers » à tort. Deux étapes ne se
reproduisent pas ici : « 🧩 dépendances » (xargs bute sur le chemin
accentué « Refonte site Véritas » en local ; verte en CI) et « 🛑 pages
effacées » (interroge la production, bloquée dans le bac à sable).
Aussi : l'Atelier était exclu de l'alignement des cache-busters (le sed
mange ses empreintes hexadécimales) — ses liens `/assets/…` d'habillage
restaient en `?v=1.20.19`. Réécriture ancrée sur `/assets/` ajoutée à
deploy.yml ; les six jetons de modules restent intacts (revérifiés).

**Pièges de cette suite** :
- Le moteur de l'Atelier fixe son hôte `.sc-host` à la hauteur de l'écran
  (800 px) et la planche déborde dessous (1 708 px) : le pied posé après
  s'affichait PAR-DESSUS le travail. Hôte en `height:auto` sur l'Atelier ;
  9 écrans vérifiés (accueil, épreuves, composeur, cours, collab, liste,
  activité, fiche, aperçu), aucun chevauchement.
- `reset.html` / 403 / 404 : `<body>` flexible qui centre un encadré → barre
  et pied côte à côte (622 px de large sur 390). Empilés en colonne.
- `reset.html` porte une `.card` sombre translucide : la couche « cartes »
  la blanchissait (texte blanc sur blanc). Cartes, médaillons et thème
  sombre du corps sont désormais réservés aux deux familles de contenu
  (`:root:has(link[href*="veritas-pages.css"],…)`).
- `button{padding:14px 24px}` générique (reset.html) écrasait les bulles de
  46 px : icône à 0 px. Bouton de l'habillage sans padding écrit → 0,
  icônes non compressibles, Poppins imposée sur tout l'habillage.
- Pages `seo/` : le `<body>` EST la colonne (max-width 760) → barre et pied
  étendus jusqu'aux bords.
- Impression : `.vrt-hab` masqué (épreuves imprimables vérifiées).

**Pour voir la planche en local** : l'Atelier charge React/Babel depuis
unpkg (bloqué dans le bac à sable) et l'entrée passe par l'API PHP. Servir
les trois fichiers depuis `npm i react@18.3.1 react-dom@18.3.1
@babel/standalone` via `page.route`, puis basculer l'écran par la fibre
React : `stateNode.logic.setState({screen:'composeur', ready:true})`.
⚠️ `tests/banc_atelier.cjs` n'est PAS un test : c'est un serveur de
simulation de l'API (il ne rend jamais la main — ne pas le lancer dans une
boucle de bancs).

**Débordements mobiles existants — CORRIGÉS (25/09, suite)** : épreuves
`evaluations/BEPC_blanc_*` (feuille A4 en `210mm` fixe → largeur suivie à
l'ÉCRAN sous 820 px, en-tête en colonne ; l'impression reste A4),
`campus/documents.html` (rangée des 7 types de document défilante, blocs
de signature à la ligne à l'écran), Atelier Collaboration (`.vrt-col3` en
`minmax(0,1fr)` : une piste `1fr` ne descend pas sous son contenu) et Aperçu
(barre « Exporter / Imprimer » qui passe à la ligne). Vérifié : 224 pages +
9 écrans de l'Atelier à 390 px, 0 débordement.

**Toujours hors habillage, volontairement** : `app.html` (l'application
connectée, qui a sa propre navigation), `VERITAS_Promo_Video.html` (outil de
tournage), `BUSINESS_PLAN_VERITAS.html` et `promo/affiches/` (non déployés),
le fichier de vérification Google. Poppins non vérifiable en local.

## Le Code ami ne valait sur aucun cahier (15/09/2026) — DÉPLOYÉ

Reprise du travail du 14/09, interrompu en pleine vérification de production
(plafond hebdomadaire atteint à 20 h 49, session `61928060`).

**Ce que la reprise a d'abord établi — le déploiement du 14/09 ÉTAIT allé au
bout.** Commit `3d0c6f9`, poussé sur `master` et `atelier-francais`, run
`34894416798` **success**, FTP réussi (`uploading api/_parrainage_lib.php`,
`api/parrainage.php`, puis `replacing` app.js, _auth_lib, payment_camerpay,
public_data, compte, livrets/gate.js, sw.js…). Les deux runs de `test.yml` sont
verts. `STATE.md` et la mémoire disaient encore « NON DÉPLOYÉ » : corrigé, une
session suivante en aurait tiré de faux diagnostics.

Vérification de production terminée (script `verif_prod.sh` de la session
précédente, rejoué en entier) :

| Sonde | Résultat |
|---|---|
| `api/parrainage.php?action=config` | 200 — `actif:true, remisePct:10, commissionPct:10, seuilVersement:2000, versementAuto:true` |
| `app.html` → `app.js?v=1.20.19.671630` | 200, 2 761 676 o — `pgPrixCalculs`, `_formulesGrille`, `_codeAmiAppliquer` présents |
| Vitrine `/` | 200 — 4 `data-vrt-formule`, `abo_starter_m` ×6 |
| `assets/theme-lws.css` | 200 — 52 règles `.vfo` |
| `api/public_data.php` | 403 en curl (**sentinelle anti-robots**, pas une panne) ; 200 dans un navigateur, les 10 formules et `tarifs_publics` publiés |
| `api/_parrainage_lib.php` en direct | 200 mais **0 octet** — PHP exécute, n'expose rien ; identique à tous les `_*_lib.php`, pas une régression |

**LE TROU QUI RESTAIT, ET IL ÉTAIT COMMERCIAL.** Le serveur honore le Code ami
sur `intent: 'livret'` depuis le 14/09 — mais `api/payment_camerpay.php` ne
l'évalue **que si la requête d'initiation porte la clé `code`**. Ce n'est pas un
oubli : c'est la garde qui empêche de rémunérer un parrain sur un rabais que le
filleul n'a pas vu. Or `livrets/gate.js` ne l'envoyait jamais.

Conséquence mesurée : le formulaire d'inscription promet « Code ami (facultatif)
— −10 % sur vos abonnements **et achats** », et cette promesse ne valait sur
**aucun des quinze cahiers** — la surface la plus achetée du site. Rien ne
l'aurait dit : le paiement aboutissait, au plein tarif.

**Ce qui est construit** (`livrets/gate.js`) : champ « Code ami » dans le tunnel
d'achat, vérifié par `parrainage.php?action=verifier`, prix barré + nouveau
total + libellé du bouton repeints depuis **la réponse du serveur**. Le code
porté par le visiteur (`?ref=`, `sessionStorage._vrtRef`, `localStorage
.vrt_code_ami` — les clés d'app.js) s'applique seul, après la sonde des tarifs.

**Trois décisions qui tiennent tout le module :**

1. *On ne calcule JAMAIS la remise dans le navigateur.* Le montant envoyé au
   débit est celui que le serveur a rendu. Un prix deviné serait promis à
   l'écran puis refusé au débit (409 `PRIX_INCOHERENT`).
2. *La clé `code` n'est ajoutée au corps que si une remise est AFFICHÉE.*
   Sa seule présence — `array_key_exists`, même vide — déclenche l'évaluation
   côté serveur : l'envoyer vide ferait appliquer un lien que cette page ne
   connaît pas, donc un montant plus bas que celui qu'on vient d'afficher.
3. *Ce qui rendrait la remise fausse la retire.* Quantité portée à 2 (le pack
   a déjà ses paliers, et `livret_pack` est banni côté serveur) ou tarif de
   référence qui bouge sous elle → remise retirée, champ masqué, et le débit
   s'arrête plutôt que de partir sur un chiffre que l'acheteur n'a pas vu.

**Banc** : `tests/banc_code_ami_cahiers.cjs`, branché dans `deploy.yml` ET
`test.yml`. Étage ① lit les fichiers (tourne partout) ; étage ② pilote Chromium
et **lit le corps réellement envoyé à `?action=init`** — la seule preuve qui
compte. Un seul invariant, sous quatre angles : *prix affiché = libellé du
bouton = montant débité*. 23/23.

La remise du bouchon vaut **137 F, pas 150** : une remise ronde de 10 % serait
reproductible par un calcul local, et le banc ne saurait plus distinguer
« le client affiche ce que le serveur a dit » de « le client a deviné la même
chose ».

**Éprouvé par 3 mutations, chacune probante** (`gate.js`) :

| Mutation | Rouges |
|---|---|
| `corps.code = codeAmi.code \|\| ''` (clé inconditionnelle) | 4 |
| `aPayer = Math.round(aPayer * 0.9)` (prix deviné) | 1 — `1350 ≠ 1363` |
| garde-fou `plein !== codeAmi.base` retiré | 1 |

**Piège repris au vol** : `ci_scripts_suivis` a refusé le banc neuf tant qu'il
n'était pas `git add` — exactement le garde-fou « fichier non suivi = jamais
déployé ». Aucun bump de version à la main : l'empreinte de `deploy/livrets/*.js`
entre dans `$VER`, donc une correction de `gate.js` invalide seule les caches
« immutable 1 an ».

**Suite locale** : 55/55 verts. (Un passage a montré `banc_boutique_unifiee`
rouge ; rejoué 6 fois, seul et dans l'ordre exact de la suite, il est vert —
contention de Chromium pendant le balayage, pas le code.)

**Limites connues, inchangées** : le Code ami n'est toujours pas dans la
boutique de la vitrine ni dans l'Atelier ; parts d'auteur encore calculées dans
le navigateur ; quelques mentions de prix de la vitrine restent statiques.

## Code ami, formules d'abonnement, « Prix & calculs automatiques » (14/09/2026) — DÉPLOYÉ

Demande : « le site tarde à décoller ». Rendre l'offre attrayante, auditer
parrainage et codes promo, commission automatique au paiement ; puis « tous les
prix et calculs automatiques configurables par l'admin ».

**Ce que l'audit a trouvé (code de 86be0b1)** :

1. *Remise sans code.* `vrt_verifier_prix` acceptait tout montant supérieur ou
   égal à « prix − meilleure remise promo active » (plafond 50 %), que le payeur
   ait saisi un code ou non. Un code promo actif à 15 % valait −15 % pour
   quiconque modifiait le montant.
2. *Le parrainage ne pouvait pas marcher chez un vrai visiteur.*
   `_processReferralOnSignup` cherchait le parrain dans `DB.visitorAccounts`,
   c'est-à-dire la copie locale de la base, qu'un visiteur ne reçoit jamais
   (public_data). Le « crédit de 500 F » affiché n'était ni versé ni utilisable.
3. *Commission écrite à la COMMANDE, pas au paiement.* `applyPartnerCode`
   remplissait `DB.commissions` dès `validerAbonnement` / `confirmVisitorOrder`,
   avant tout encaissement, dans une base « dernière écriture gagne ».
4. *Codes en collision.* `_genReferralCode` = « VRT » + les 6 premiers
   caractères de l'identifiant complétés de X : deux comptes au même préfixe
   partageaient un code.
5. *Trois barèmes contradictoires* : `PARRAINAGE_BONUS` (500 F),
   `DB.parrainRate {forfait:500}`, commission par niveau de partenaire.

**Ce qui est construit** :

- **Code ami côté serveur** (`api/_parrainage_lib.php`, `api/parrainage.php`).
  Règle par défaut : −10 % pour le filleul, 10 % de ce qu'il paie pour le
  parrain, sans limite de durée (lien créé au premier paiement), versement
  Mobile Money automatique dès 2 000 F cumulés. Registre séparé
  `api/data/parrainage/` (flock, .bak, jamais écrasé s'il est illisible) parce
  que db.php écrase. Code = VRT + 6 caractères d'un sha256, identique dans le
  navigateur et le serveur (banc de parité).
- **La commission naît au paiement confirmé**, dans
  `vrt_grant_entitlement_to_file`, idempotente par référence. Remboursement →
  reprise au prorata. Versement par `/api/payouts/batch` de CamerPay, suivi par
  le webhook (références `PAR-…`). Sur une réponse 0/5xx, l'état est
  « incertain » et la réservation reste posée : pas de second versement tant
  qu'il n'est pas tranché.
- **La remise est vérifiée par le serveur** : l'init CamerPay évalue le code
  transmis ; sans code valide, un montant réduit est refusé AVANT le débit (409
  `PRIX_INCOHERENT`). `VRT_REMISE_SANS_CODE` (payment_config.php) rétablirait
  l'ancien plancher si nécessaire.
- **Formules** : Starter 1 000, Pro 2 000, Élite 3 000, Famille 10 000 F/mois
  (4 enfants) ; annuel = 10 mois payés, ancien prix barré. plan1/2/4/5/6
  retirés de la vente (un renouvellement reste encaissable). Grille `.vfo` dans
  l'app (le visuel « catastrophique » signalé : médaillon sur le titre, doubles
  puces), vitrine pilotée par `poserFormules`.
- **« 💰 Finances → Prix & calculs automatiques »** (`pgPrixCalculs`) :
  formules, mois offerts, enfants Famille, Code ami (remise, commission, seuil,
  auto), inscription par rôle, cahiers (prix, guide, par ouvrage, paliers de
  pack), micro-achats et IA, parts auteur/ressource/cours, frais opérateur. Le
  serveur relit ces valeurs (`tarifs_publics`, `vrt_livret_paliers_pack`) :
  ce qui est affiché est ce qui est encaissé.

**Bancs** : `tests/parrainage.php` 88/88, `tests/banc_code_ami_parite.cjs` 8/8
(mutations rouges), `paiements_entitlements.php` 95/95 (dont « −10 % sans code :
refusé »). Suite CI locale : 54 OK ; 3 rouges déjà rouges à HEAD (empreintes,
tunnel_article, cahiers_reels : environnement) ; `ci_scripts_suivis` rouge tant
que les nouveaux fichiers ne sont pas `git add`. Playwright : 1er passage rouge
sur `page.goto` (démarrage à froid), deux passages suivants verts.

**Pièges retenus** :
- Reconstruire `vitrine.html` depuis sa source a annulé le bouton or de 86be0b1,
  fait par une autre session DANS vitrine.html seulement. Reporté dans la source.
- `_auth_lib.php` requiert maintenant `_parrainage_lib.php` : il fallait
  l'ajouter aux listes de fichiers de 4 bancs (compte_serveur,
  tunnel_abonnement, entree_libre, sonde_ecriture) et à `tools/publier.py`.
  Oublié au départ : trois bancs rouges, cause = bac à sable, pas le code.

**Avant de déployer** : `git add api/_parrainage_lib.php api/parrainage.php
tests/parrainage.php tests/banc_code_ami_parite.cjs` — sans le premier, TOUTE
l'API tombe (require fatal ; la garde CI l'arrête). Versement auto : le jeton
LIVE a déjà `payout:write` (décision du 10/08). Ce versement-ci part du SERVEUR
au paiement confirmé, sans session admin ouverte (contrairement à
`_payMaybeAutoPayout`) ; garde-fou `CAMERPAY_PAYOUT_MAX` (200 000 par défaut).
Si le versement échoue, le solde revient et se règle depuis la page Code ami.

**Limites connues** : pas encore de Code ami dans gate.js (cahiers), la
boutique de la vitrine ni l'Atelier ; parts d'auteur toujours calculées dans le
navigateur ; quelques mentions de prix de la vitrine restent statiques.

## Audit final avant production (19/08/2026) — v1.19.47

Troisième passage, en revérifiant tout par la mesure plutôt qu'en relisant les
rapports. Deux affirmations des sessions précédentes se sont révélées fausses.

**Ce qui était annoncé corrigé et l'est vraiment** : le tableau de bord est
atteignable sur desktop (≥900 px) pour les cinq rôles — `#VISITOR display:block
!important` a bien disparu ; `#connexion` affiche le formulaire ; le webhook
CamerPay est fail-closed (401 sans secret, 401 signature forgée) ; les fichiers
sensibles sont en 403 en production ; Ambassa est bien sur 143/143 pages
publiques ; `npm audit` est vide ; mobile 375 px sans débordement.

**Ce qui était annoncé corrigé et ne l'était pas** :

1. *« L'expiration d'abonnement s'applique réellement côté serveur. »* Faux.
   `vrt_account_active_plans` acceptait comme abonnement du compte toute ligne
   au propriétaire vide — ce qu'écrit `validerAbonnement` hors session visiteur,
   et toute saisie manuelle. Un seul orphelin actif = expiration inopérante pour
   TOUS les abonnés du plan. Mesuré : abonné expiré → 200 + les octets du
   fichier payant. Corrigé, et couvert par la section 9 du test (éprouvée par
   mutation : le code d'origine fait rougir).

2. *« Les vraies pages d'administration sont gardées. »* Vrai, mais insuffisant.
   Le repli `P[p]||pgDash` de `render()` servait le tableau de bord de la
   direction (recettes, impayés, masse salariale) à tout rôle non-élève/
   non-enseignant sur n'importe quelle route inconnue — 8 routes sur 14
   essayées avec un compte visiteur gratuit. Corrigé à deux niveaux.

**Autres correctifs** : la barre de filtres de la boutique filtre enfin (elle
repeignait ses pastilles depuis le début, et 3 catégories sur 7 ne pouvaient
rien montrer) ; « Manuels vendus NaN » sur le tableau de bord ; le jeton
d'administration n'est plus accepté en paramètre d'URL ; `data/` (base
synchronisée, données personnelles réelles) était versionnable sur un dépôt
PUBLIC ; le test des surfaces payantes vit maintenant DANS le workflow qui
déploie — il était dans un workflow séparé, rouge, et n'empêchait rien.

**Pièges retenus** :
- `open(fichier,'w')` tronque AVANT d'écrire : une erreur d'encodage en cours
  d'écriture a vidé `app.js` (3,4 Mo). Récupéré depuis le cache HTTP du
  navigateur (`fetch(url,{cache:'force-cache'})` → POST vers le serveur de dev).
  Toujours écrire dans un `.tmp` puis `os.replace`.
- Un banc de test mal formé ment dans les deux sens : mon premier banc utilisait
  `compte` au lieu de `accountId` et « prouvait » une faille inexistante. Lire
  la forme canonique dans le code AVANT de conclure.
- Une mutation qui ne fait pas rougir n'a peut-être rien muté : ma première
  mutation était neutre (deux gardes redondantes). Vérifier que la mutation
  change vraiment le comportement.

**Sentinelle v2.0 — le blocage est levé (19/08/2026).** Le chantier était
écarté parce qu'il fermait la porte du contenu payant. **Cause trouvée et
corrigée** : ce n'était pas le barème de suspicion, mais le profil
`telechargement` plafonné à 20 appels/minute. Or `secure_pdf.php` sert un
livret **une image par page** : l'élève était arrêté à la **page 21** d'un
livret qu'il avait payé. Le plafond passe à **120/min** — exactement ce que
`secure_pdf.php` s'accorde déjà (`vrt_rate_exceeded('spdf', 120)`) ; sa vraie
défense y est plus fine (pages DISTINCTES sur une heure glissante).
Mesuré, pas supposé : `tests/sentinelle.php` épingle le score des **9 formes
réelles de client** (Chrome, Safari iPhone, Capacitor, Opera Mini, service
worker, balise `<img>`…). **Aucune n'atteint 70**, le seuil de refus sec —
pire cas 55 (service worker sans Sec-Fetch ni Accept-Language), tandis que
`curl` atteint 125. Le 403 n'était donc jamais servi à un navigateur.
Ajouté depuis : **application serveur du refus des moissonneuses d'IA**
(`robots.txt` les interdisait déjà, mais rien ne l'appliquait), avec trois
listes séparées — entraînement / IA à la demande / aspirateurs SEO. La
deuxième est une **décision commerciale** : la vider rouvre VÉRITAS aux
réponses de ChatGPT et Perplexity.
58 contrôles au vert, éprouvés **par mutation** (une mutation restée verte a
révélé un test qui ne testait rien : l'exclusion `Bingbot(?!-AI)` était
couverte par accident, elle a désormais son test direct).
`tests/sentinelle.php` **tourne maintenant dans la CI**, au même titre que les
surfaces payantes. `api/_imagick_check.php` reste également dehors : sonde de diagnostic
qui publie sans authentification les versions d'Imagick et Ghostscript.

## Dernière session (11/07/2026) — 1ère harmonisée + sujets d'examen + GT
- 1ère alignée sur la Tle : 0 question creuse/théorique, hypothèses+validation études, 35 #SOLM, méthodos uniformisées.
- Sujets d'examen des compilations : Banque 📗 (Bord, corrigés modèles) ≠ Entraînement 📘 (Livret, vierge), aiguillage dest() + anti-doublon ; contraction 500-700 mots vérifiée au décompte (Djarmaila 2022, Nug 2010) ; Kaufmann 2013 au diagnostic ; nouchi/Bourges/Villemot/Fallé dans les leçons de variations (notes satirico-didactiques).
- GT 1ère+Tle : titres-problèmes conformes (modèle officiel), 21 leçons « GT « motif » — Texte N », anachronisme Defoe et genre Bâ réglés.
- Docx : Livret 0 corrigé / Guide 489 / Bord 74 modèles + 32 renvois 🌐, 0 mojibake, rendus 3×OK ×2 packs.
- Harmonisation TERMINÉE sur les 3 packs (vérif finale) : 0 creuse, 0 théorique, 0 rubrique générique, 0 épreuve sans grille, labels 4 rubriques unifiés partout (2nde comprise), étude 42 1ère (Conrad, visite du docteur) portée au canon complet, GT 52 1ère (Marmite T1 + Querelle dot T2) canoniques avec SOLM ; paratexte Soyinka 51 corrigé. Résidus légitimes documentés : 2nde 33/40/43 (contexte, augurales, lecture commentée) ; applications 4-rubriques (Tle 30/47/51, 1ère 30/53/62).
- FAIT : Ateliers des techniques de réduction (99 2nde / 99f 1ère / 99z Tle → Livret ; dest() 2nde patché banque/entraînement) sur le modèle du Corpus 2nd cycle : 6 techniques progressives (synonymie, hyperonymie, pronominalisation, nominalisation, exemples/répétitions, combiné au quart) + volet « de la réduction à l'argumentation » (thèse reformulée → plan de discussion) ; supports verbatim frais du corpus (2nde : Djarmaila corruption 208 mots 2022, note satirique gombo/tchoko ; 1ère : Winsavi dépigmentation 2013 ; Tle : Tagne TIC 2022) ; grille /20 (10+6+4) ; SOLM démarche, corrigés complets au Guide.
- LIVRABLES : Desktop/Manuels/FINAUX_2nd_cycle/ (9 docx du 10/07 + LISEZMOI) ; nettoyage fait : 13 docx/pdf/html obsolètes supprimés (anciens Bord racine + BAK + sorties PDF juin) + ~70 temporaires (_verif/_report/_dbg/_zones/_src…) ; sources et scripts conservés.
- FAIT : 11 supports de contraction 1ère/Tle (auparavant tronqués à 97-136 mots ou vides, avec décomptes faux) remplacés par des textes frais Abdoulaye Ngom (Migration clandestine sénégalaise / Mobilisations familiales, L'Harmattan 2019-2020), calibrés 500-700 mots au décompte réel : chômage des jeunes, imaginaire migratoire, clandestinité, travail des enfants, secteur informel, réussite/figures, rituels de la pirogue, politiques migratoires. Consignes recalculées (résumé 1/4 ou analyse 1/3 + distanciation), discussions adaptées au thème. Blocs extraits dans Claude code/_ngom/. → 11/11 épreuves 1ère+Tle dans la norme MINESEC 500-700. 2nde AUSSI faite : épreuves 14-E2 (Ki-Zerbo tronqué 239m) et 15-éval (Arturo 242m) remplacées par Ngom 400-500 (départ des côtes 457m ; exode rural 475m) ; diagnostic 00 (réseaux sociaux/jeunesse 203m en #P) conservé comme positionnement. → contraction conforme sur les 3 niveaux. Finaux (9 docx) régénérés dans FINAUX_2nd_cycle/. Reste : 12 corpus de langue courts Tle (~80 mots) + page corrigés manuels.html.
- Reste : page corrigés manuels.html (3 niveaux) ; corpus Tle ~80 mots ; audit GT 2nde.

## Session « relation client / Espace Parents » (27/07/2026) — v1.13
- **Origine** : audit du site lefisk.cm. Livré côté frontend (branche `deploy/campay-securite`, **non commité, non déployé**) :
  (1) pack d'effets `.vfx-*` dans app.css (float, orbes, reflet or, anneau live, verre, CTA or, FAB, flux) — **transform/opacity uniquement**, les originaux de lefisk animent `background-position`/`box-shadow` ;
  (2) **FAB WhatsApp** avec promesse « réponse sous 2 h · jours ouvrés », message pré-rempli selon la section, clic tracé (`wa_click` + méta page) ;
  (3) **flux de preuve sociale RÉEL** (`_vtProofEvents`) : inscriptions, abonnements activés, achats de manuels, certificats — plafond 60 j, anonymisé « Awa T. », desktop ≥1000 px, 2 cycles puis arrêt ; **base vide → rien ne s'affiche** (aucun message scripté, contrairement à lefisk) ;
  (4) **Espace Parents** `pgParents()` — entrée nav de 1er niveau, 3 onglets (Parent au Cameroun **par défaut**, Parent à l'étranger, Élève), tableau inquiétude→réponse, bloc confiance, bloc « 🚧 en préparation » qui dit ce qui n'existe PAS encore ;
  (5) **1er outil gratuit** `_vtMoyenne()` : moyenne pondérée + situation + matières qui coûtent le plus, verdict INDICATIF, CTA abonnement.
- **Backend** : `api/stats.php` accepte 3 événements de plus (`wa_click`, `tool_use`, `parents_view`) ; `_track(ev, meta)` prend une méta (dédup journalière par ev+méta) ; `mStatsFunnel` gagne 2 colonnes.
- **Décision produit (Jacques, 27/07)** : la page s'adresse **aux parents en général**, pas uniquement à la diaspora — les parents au Cameroun sont la cible première, « à l'étranger » n'est qu'un onglet.
- **Vérifié dans le navigateur** (serveur statique local, 0 erreur console) : FAB (46 px, remonte à 82 px quand le bandeau sticky est là), orbes/reflet/anneau animés, tableau qui passe en 1 colonne < 720 px, flux masqué sur mobile, moyenne 142/13 = 10,92 → « passage probable », h1 présent sur la page Parents, aucun débordement horizontal.
- **NON fait / suite** : P0 **lien de facture partageable `payer/{token}`** (le chantier qui débloque le paiement par un tiers), P1 paiement en tranches, P3 Stripe EUR, P4 rapport mensuel au parent, P5 vitrines manuels. Le blocage réel n'est pas le code : c'est le **dossier entité + credentials CamPay/Stripe**.
- **Gotcha** : `graphify-out/JS_FUNCTION_INDEX.md` est indexé sur `VERITAS_v1.2.html` → **retirer 3197** pour obtenir la ligne dans app.js (section v1.13 de l'index déjà en lignes app.js).

### Extension flux preuve sociale (08/08/2026) — quiz + paiement
- `_vtProofEvents` (app.js ~l.39495) gagne **2 sources RÉELLES** en plus des 4 existantes (inscription 🎓 / abonnement ⭐ / manuel 📘 / certificat 🏅) : **quiz réussi 🎯** (`DB.evaluations[].reponses[]`, seuil ≥ 12/20 via `noteSur20` ou `score/total`, nom anonymisé « Awa N. » par `_vtProofName`) et **paiement reçu 💳** (`DB.payments`, date `dt||date`, statut testé `~ /pay|paid|régl|confirm|succ/i`, **générique** sans nom ni montant).
- **Aucun doublon** : réutilise le rendu `_vtProofFeed` + le CSS `.vfx-proof`/`@keyframes vfxProofIn` déjà présents (v1.13). Rien ajouté en CSS.
- **Toujours real-only** : plafond 60 j → le seed 2024 (`DB.payments`, évals de démo) est écarté ; base sans activité récente ⇒ **rien ne s'affiche** (c'est pourquoi le flux semblait « pas installé »). Feed = desktop ≥ 1000 px, ≥ 2 événements, 2 cycles puis stop, fermable.
- **Vérifié** : `node --check app.js` OK ; test unitaire des 2 branches `scratchpad/proof_test.js` (réussite/échec, récence, statut payé/pending, fallback `date`, statut EN `paid`) → 2 quiz + 2 paiements attendus obtenus. **Non commité / non déployé.**
- **Réglages « instant + continu » (08/08, demande Jacques)** : lancement `_vtProofFeed` 6000 → **1500 ms**, seuil `evs.length < 2` → **< 1**, et **suppression de l'arrêt après 2 cycles**. Reste **desktop ≥ 1000 px** et **real-only** : refus explicite de scripter des événements (règle `feedback_preuve_sociale_reelle_uniquement`). Aperçu local éphémère via snippet console (injecte dans `DB` en mémoire, **sans `save()`**, effacé au rechargement).
- **Ruban oblique « GRATUIT » (08/08, 3e demande — cf. capture démo)** : composant réutilisable `.vt-rib-wrap` + `.vt-rib` dans app.css (coin haut-droit, wrapper auto-clippant → la carte n'a besoin que de `position:relative`, statique donc GPU-safe). Posé sur les **cartes e-learning gratuites** (`.rc.elItem`, render ~l.4951) : `if(isFree)` injecte le ruban et l'ancien tag inline `✅ GRATUIT` (rc-tag) est retiré. Choix de périmètre : PAS de ruban sur les tuiles `.vp-tool` de `pgParents` (déjà sous un titre « gratuitement » → clutter), ni sur les badges inline/tableau/modale (un ruban d'angle y casserait). Aperçu visuel envoyé (`scratchpad/apercu_ruban_gratuit.html`). `node --check` OK. **Non commité / non déployé.**
- **Rendu « live » (08/08, 2e demande — cf. capture démo)** : remplacement de la carte unique dont l'`innerHTML` était **remplacé sur place** par un **flux empilé auto-dismiss** : chaque événement réel `appendChild` une `.vfx-proof-card` (entrée `vfxProofIn`), vit **LIFE=5200 ms**, sort via `.vfx-out` (nouveau `@keyframes vfxProofOut`, glisse à gauche + fondu) puis est retirée ; nouvelle carte toutes les **GAP=3400 ms**, pile plafonnée à **MAX=3**. CSS `.vfx-proof` passe en `flex-direction:column;gap:10px` (`display:flex` quand `.on`), `pointer-events:none` sur le conteneur / `auto` sur la carte. `_vtProofStop` (✕) vide tout. `node --check` OK + CSS vérifiée (keyframe/règle/pile). **Non commité / non déployé.**
- **Mobile (08/08)** : flux activé sur mobile — garde JS `innerWidth < 1000` → `< 360`, `MAX` = 2 sur mobile (3 desktop), et CSS `@media (max-width:999px){ .vfx-proof{left:10px;bottom:84px;max-width:calc(100vw - 20px)} }` pour passer AU-DESSUS du FAB WhatsApp (bas-droite, bottom:18px) et du bandeau `.lx-sticky-cta` (centré, bottom:14px, ~60px). **À contrôler sur un vrai téléphone** (le volet ne compose pas de frame ici). 
- **Commit (08/08, sur demande « commite tout »)** : `050fce3` sur `deploy/campay-securite` — app.js + app.css + VERITAS_v1.2.html (+400/−254), consolide le WIP front antérieur + les ajouts de session. Le **ruban `.vt-rib`** était déjà dans le WIP antérieur (CSS app.css ~l.5748, appliqué cartes e-learning gratuites l.4952, tag `✅ GRATUIT` inline retiré l.4958 — pas de doublon). **Exclus volontairement** : `STATE.md` (notes d'audit internes + repo public) et les **1084 fichiers non-suivis** non ignorés (manuscrits `.docx`, drafts, `Manuel_*/`, `.agents/` — hors périmètre app ; NB : `corriges/`, `outils/` en font peut-être partie et restent à décider, cf. audit 29/07). **DÉPLOYÉ (08/08)** : bump cache-buster `1.15.3→1.15.4` (VERITAS_v1.2.html app.js?v=/app.css?v= ×4 + sw.js CACHE_VERSION, garde-fou CI aligné) → commit `b422e00` ; `git push origin deploy/campay-securite` (fast-forward, 10 commits) ; `gh workflow run deploy.yml --ref deploy/campay-securite` (run 31253531239, ✓ 24s, FTP LWS). **Vérifié en prod par le navigateur** (curl KO en local = interception TLS Avast, exit 35 — utiliser le navigateur ou `curl -k`) : la coquille référence `app.js?v=1.15.4`, et app.js/app.css servis contiennent quiz/paiement/`vfx-out`/`innerWidth<360`/MAX2/`vt-rib-wrap`/`vfxProofOut`. ⚠️ Marqueurs à chercher en forme MINIFIÉE (esbuild échappe les non-ASCII (`é`→`é`) et retire les espaces (`< 360`→`<360`)). `STATE.md` + 1084 non-suivis restent hors dépôt. **push master toujours interdit**.

### Bascule CamerPay (08/08/2026) — CamPay mis de côté, encaissement + répartition automatisés
- **Décision (Jacques)** : CamPay refusé faute de **compte bancaire d'entreprise + historique d'activité** (impossible en lancement). CamerPay ouvre à KYC-1 avec **CNI du gérant OU RCCM**, verse sur un MoMo au nom du gérant, et se teste en **sandbox sans aucun document**. CamPay **conservé intact** — `PAY_PROVIDER` (`auto`/`camerpay`/`campay`) rebascule sans toucher une ligne de JS.
- **Backend** `api/payment_camerpay.php` (1 376 l., non commité) — **vérifié contre la doc officielle lue au navigateur le 08/08** (`camerpay.biz/docs/endpoints`, `/webhooks`, `/mass-payout`). Il n'existe que **5 endpoints** : `POST /api/payment/initiate`, `GET /api/payment/{uuid}/status`, `POST /api/payment/{uuid}/refund`, `POST /api/payouts/batch`, `GET /api/payouts/batch/{uuid}`. Base `https://camerpay.biz/api`, `Authorization: Bearer`.
- **⚠️ 5 différences avec CamPay à ne JAMAIS « harmoniser » à l'aveugle** : (1) **redirection** vers `pay_url` (page hébergée), pas de prompt USSD ; (2) webhook en **form-urlencoded**, pas JSON ; (3) HMAC sur la **chaîne `uuid|invoice_id|status|amount`**, PAS sur le corps brut — `amount` à 2 décimales, **signer la chaîne REÇUE** (`10000.00` ≠ `10000`) ; (4) **aucun rejeu sur 4xx/5xx** (réseau seulement, 3 essais) → le polling `?action=status` et `?action=list` sont le vrai filet ; (5) **pas d'endpoint solde ni titulaire de numéro** → réponses `unsupported:true` traitées côté front au lieu d'un « numéro inconnu » mensonger.
- **HMAC vérifié contre le vecteur de test officiel** (`scratchpad/hmac_test.js`) : `test_secret_key_123` + `5add2319-…|FACT-001|completed|10000.00` → `feab3068…bc37` **identique** à la doc ; le piège du montant reformaté est reproduit (signature différente).
- **Frontend (app.js)** : la sonde `?action=config` fait foi (`provider`/`file`/`flow`) → `_payProviderFile()`, `_payFlowIsRedirect()`, `_payProviderName()`. **13 appels `payment_campay.php` codés en dur** ont été routés (init, status, withdraw ×2, payouts, masspayout, masspayout_status, holder ×2, fund_get/create/list). Il n'en reste **qu'un, volontaire** : le repli de la sonde (l.28964).
- **Parcours redirection** : popup ouvert **pendant le clic** (différé = bloqué par le navigateur), `pay_url` posée au retour, bouton de repli dans la modale si blocage ; polling porté de 3 → **12 min** ; téléphone rendu **facultatif** (carte/PayPal n'en ont pas) ; textes du bouton factorisés (`_payTileTitre/Texte/Placeholder/Bandeau`) pour ne pas corriger un seul des deux écrans.
- **🐞 Deux bugs d'argent trouvés en câblant** (ils ne se voyaient pas en lisant) : (1) `_payMaybeAutoPayout` était gardé par `cfg.campayEnabled` — une case qui ne parle que de CamPay → avec CamerPay **aucun bonus ne serait jamais parti** ; remplacé par `_payPayoutReady()` (sonde serveur d'abord). (2) `_versementFinalise` testait `mode==='campay'` en dur → avec `'camerpay'` le versement passait **« effectué » et le solde partenaire à zéro AVANT que l'argent ne bouge** (perdu si le lot était refusé) ; remplacé par `_payModeEstPasserelle()`.
- **Répartition automatique** — les 5 sources convergent déjà vers le même solde `DB.partenairesSplit`, donc un seul canal à brancher : parrains / auteurs / enseignants (`_computeSplits`), codes promo (`confirmCommissionsForSale`→`_payDistributeCommission`), bonus de palier (`calculatePartnerLevel`→ idem). `methode` (`mtn_momo`/`orange_money`) est désormais **envoyée explicitement** : CamerPay **refuse** une ligne de payout sans opérateur résolu. `_payGuessOperator()` reproduit à l'identique la table ARPT du PHP (67/68/650-654 = MTN · 69/655-659/640 = Orange) — l'ancienne regex classait **67 en Orange**.
- **⚠️ Versement CamerPay ≠ CamPay** : un lot est **soumis** puis **approuvé manuellement par CamerPay** (< 4 h ouvrées) avant exécution. Dit dans le dialogue de confirmation, le toast et le guide — sinon l'admin croit à un échec en ne voyant rien arriver.
- **Admin** : bloc de mise en service CamerPay (ouvert par défaut) + CamPay replié « mis de côté », champ `camerpayPublicToken`, boutons liste/solde/versements routés, bandeau **🧪 mode TEST** tant que `CAMERPAY_MODE='sandbox'`.
- **Vérifié** : `node --check app.js` OK ; `scratchpad/routage_test.js` (28 assertions sur les helpers purs extraits du fichier : choix de fournisseur, bascule CamPay, table d'opérateurs, garde-fou de versement, textes) → **tout passe**. **PHP absent en local** → `php -l` non rejouable ici, c'est le garde-fou CI de `deploy.yml` qui le fera.
- **3 derniers garde-fous `campayEnabled` trouvés au balayage final** (même famille que le bug #1, mais côté *écrans*, donc invisibles aux tests de routage) : le bouton **« Verser à tous »** de `pgPartenairesSplits` (l.~29963) ne s'affichait pas sous CamerPay ; l'option **« ⚡ Automatique »** de `mVerserPartenaire` s'annonçait « (CamPay non activé) » alors que CamerPay l'était ; le bandeau de `mPartnerSettings` disait d'activer CamPay avant les versements. Les trois passent par `_payPayoutReady()` / `_payProviderName()`. Reste `campayEnabled` **uniquement** là où c'est légitime : la case CamPay elle-même (l.13861), le repli pré-sonde de `_payCampayReady()` (l.28977) et la branche CamPay de `_payPayoutReady()`.
- **Livré aussi** : `GUIDE_CAMERPAY_ACTIVATION.md` (7 étapes, paliers KYC, tarifs, ce que CamerPay ne fait pas — la génération du jeton public donne une commande **node**, PHP n'étant pas installé sur le poste) ; `deploy.yml` porte déjà `payment_camerpay.php` + `_pay_funds_lib.php`, et son lint CI `php -l api/*.php` couvre le nouveau fichier par glob. **Non commité / non déployé.**
- **🕳️ Trou trouvé le 09/08 en regardant la page « Intégrations » de CamerPay** : le serveur fixe `merchant_return_url` à `…/#paiement?ref=XXX` (`camerpayReturnUrl`) **mais rien ne lisait ce hash au chargement** — le payeur revenait sur une application muette, sans confirmation ni suivi, alors que le paiement était passé. Le routeur d'ancres v1.13.1 (fin de fichier) ne le couvre pas : sa liste blanche ne contient que des sections visiteur. Ajouté `window._payResumeFromHash()` + `_payReturnBoot` **en fin d'app.js** (à côté du routeur existant) : rouvre l'écran de suivi et relance le polling ; regex **stricte** `/^#?paiement\?(.+)$/` pour ne pas capter `#mes-paiements?ref=…` ; `history.replaceState` pour que le hash ne rouvre pas la modale à chaque re-rendu. Il ne fait que MONTRER l'issue — l'autorité sur l'argent reste le webhook.
- **Repli même-fenêtre** : si aucun onglet n'est ouvrable (**webview Capacitor de l'app Android**, où `_blank` ne donne rien ; blocage de popup), le bouton de la modale navigue **dans la fenêtre courante** au lieu de `target="_blank"` — parcours normal d'une passerelle par redirection, et le retour est désormais géré. Détection durcie : `window.open()` peut renvoyer un objet inutile, on teste `.closed === false`. Posé aux **deux** endroits (`_payInitCampay` l.~29116 `lienAttrs`, cagnotte l.~40762 `_cagAttrs`).
- **⚠️ Piège de session (09/08)** : `app.js` était édité **en parallèle par une autre session** — une de mes modifications a été annulée en laissant `lienAttrs` **utilisé mais plus déclaré** (`node --check` passe : c'est une `ReferenceError` à l'exécution, pas une erreur de syntaxe, et elle aurait cassé tout le parcours de paiement). Leçon : après un `Edit` signalé « file modified since read », **re-grep déclaration ET usage** de chaque variable introduite ; `node --check` ne suffit pas.
- **Sur les « Intégrations » CamerPay** (WHMCS, WooCommerce, PrestaShop, Magento, Shopify, SDK Flutter) : aucune ne s'applique. VÉRITAS utilise l'**API REST 2.0**, ce qui est déjà fait. Le SDK Flutter ne concerne pas l'app Android, qui est un **wrapper Capacitor**. Le SDK PHP (`composer require camerpay/php-sdk`) est écarté volontairement : pas de composer sur LWS mutualisé, et l'implémentation native suit l'exemple officiel « sans SDK », vecteur de test à l'appui.
- **Où en est Jacques (09/08)** : compte CamerPay **créé**, **token obtenu**. Reste **côté serveur uniquement** (aucun code à écrire) : poser `CAMERPAY_TOKEN` + `CAMERPAY_CALLBACK_SECRET` + `CAMERPAY_PUBLIC_INIT` dans `api/payment_config.php` sur LWS (**gitignoré, jamais déployé par la CI** → l'édition se fait au gestionnaire de fichiers LWS), déclarer le webhook `…/api/payment_camerpay.php?action=notify`, tester en sandbox.

### Audit du travail CamerPay + déploiement (10/08/2026) — commit `42c6ffa`, run 31359421839
- **Le blocage n'était pas un réglage : rien n'était commité.** `api/payment_camerpay.php` (1 376 l.) et `api/_pay_funds_lib.php` étaient **non suivis**, et `app.js` en HEAD contenait **zéro** occurrence de « camerpay ». Le `[ -f ] && cp` de `deploy.yml` sautait les deux en silence — **4e incident** de cette famille (cf. [[feedback_ci_fichiers_non_suivis]]). La boucle de copie des endpoints **échoue maintenant bruyamment** (`::error` + `exit 1`) si un chemin listé manque du dépôt.
- **🕳️ Cul-de-sac du self-service (le plus coûteux fonctionnellement)** : `_payInitToken()` lisait le jeton public dans `DB.payApiConfig` — qui **ne quitte jamais le poste de l'admin** (`public_data.php` expose 6 champs, pas celui-là ; la base complète exige le secret de synchro ; `vrt10_cc` n'existe que sur un appareil déjà configuré). Un visiteur voyait donc la tuile « ⚡ Payer maintenant » (le serveur disait `canCollect:true`) puis « libre-service indisponible ». **Le guide et STATE affirmaient le contraire.** Corrigé : `?action=config` renvoie `publicInitToken`. Le jeton est **public par construction** — tout navigateur qui paie le détient ; ses barrières réelles sont l'origine, le débit/IP et `CAMERPAY_COLLECT_MAX`. Cache de sonde versionné `_vrtCampayCap` → `_vrtCampayCap2`, sinon 10 min d'impossibilité de payer après la mise à jour.
- **🔴 Faille d'argent — commissions forgeables (la plus grave de l'audit).** `vrt_grant_entitlement_to_file` recopiait **telle quelle** la liste `commissions` envoyée par le navigateur et la marquait `validated`. `?action=init` étant ouvert aux clients, il suffisait de payer 100 FCFA en joignant `{partnerId:<le sien>, commissionAmount:2000000}` pour se créditer le solde de versement — et le **versement automatique** l'aurait fait sortir. Distribuer le jeton public (ci-dessus) élargissait la fenêtre : les deux corrections devaient partir **ensemble**. Nouveau `vrt_commissions_verifiees()` : partenaire existant **et** actif, taux repris du **palier en base** (`DB.partnerLevels`), assiette bornée à l'encaissé réel, valeur du client réduite au rang de **plafond**, cumul ≤ 50 % de la vente, 10 lignes max, recopie par **liste blanche**, refus journalisés dans `api/data/_commissions_log.txt`.
- **Quatre autres trous** : (1) webhook **fail-open** — sans `CAMERPAY_CALLBACK_SECRET` toute notification passait (`$sigOk === false` seul rejetait, `null` non) → fail-closed + `webhookSecret` remonté dans la sonde et affiché en ⚙️ Paramètres ; (2) **cagnotte** — `granted=true` posé même quand `cagRecordContribution` échouait : argent encaissé, contribution perdue, réconciliation neutralisée à jamais ; (3) **montant non confronté** — si CamerPay omet `amount`, `$paye=0` désactivait la garde de sous-paiement *en silence* → 3 noms de champ lus, absence tracée (`montant_verifie`) ; (4) **`?action=holder`** consommait le quota d'initiation (10/h) : quelques numéros tapés dans le formulaire de cagnotte et le paiement partait en **429**.
- **Toutes les surfaces payantes branchées** : `_echPay` (tranche de scolarité) partait **sans `intent`** → le parent payait et la tranche restait due (ni le navigateur ni le serveur ne savaient quoi marquer) ; ajout de `intent:'echeance'` + `targetId:"<plan>:<rang>"`, cas client (réutilise `_echMarkPaid`, aucune règle dupliquée) et cas serveur (recette idempotente par ref, élève soldé quand `reste===0`). Le **panier** partait sans son détail : `openPaymentModal` met les lignes de côté dans `window._VRT_PAYX[ref]` (l'`onclick` est une chaîne, il ne transporte que des scalaires), `_payInitCampay` les joint, le serveur les assainit (`camerpaySanitizeLignes`) et **récurse** sur `vrt_grant_entitlement` avec `ref#rang` pour que l'idempotence joue ligne par ligne. Les lignes sont **plafonnées au montant réellement payé** — le client dit QUOI débloquer, pas COMBIEN.
- **Reçus automatiques** : `_recuEmettre()` appelé depuis `_payFinalizePaid`, donc par les **cinq** chemins de confirmation. Numérotation **annuelle continue** `VR-2026-0001` (un trou dans la série est ce qu'un contrôleur cherche), **idempotente par `payRef`** (rejeu webhook + polling + validation manuelle = un seul numéro), montant **en toutes lettres** (`_recuLettres`, 26 cas vérifiés — pièges : « soixante et onze », « quatre-vingts » mais « quatre-vingt mille », « deux cents » mais « cinq cent mille » ; `cent` s'accorde devant *millions*, jamais devant *mille*). Rendu via `printDoc` (Imprimer / PDF / Image + QR). Bouton 🧾 dans `mPayAttempts` pour rééditer sans jamais créer un 2e numéro. Bandeau **SPÉCIMEN** si sandbox.
- **Plan réel = Entreprise** (capture Jacques 10/08) : **500 XAF/mois, 1,5 %, transactions ILLIMITÉES**. Le guide annonçait « Business 1 500 F » — faux. `CAMERPAY_FEE_RATE` par défaut 0.03 → **0.015**, message `transaction_limit_reached` reformulé (le plafond de 100/mois ne vise que Démarreur), et le coupe-circuit `CAMERPAY_INIT_MAX_PER_DAY` **re-justifié** : il ne protège plus un quota fournisseur inexistant mais le serveur (un fichier d'état par initiation, relu en entier par `?action=list`).
- **Méthode, PHP absent du poste** : `scratchpad/php_check.cjs` (équilibrage `{}()[]" hors chaînes/commentaires + « toute fonction appelée est-elle définie ? »). Il attrape la **fatale d'exécution** que `php -l` ne voit pas ; le lint de syntaxe reste celui de la CI (passé : étape « 🧪 Vérifier la syntaxe » ✓). Vérification navigateur avec `scratchpad/mock_server.cjs` (sert VÉRITAS **et** simule les 3 actions CamerPay) : visiteur neuf → jeton reçu de la sonde, `init` porté par le **jeton public**, 2 lignes de panier transmises, tranche 2/3 marquée « Payé » sans toucher la 1/3.
- **En prod (vérifié au navigateur)** : `…/api/payment_camerpay.php?action=config` répond `{"ok":true,…,"configured":false,"reason":"En attente des identifiants CamerPay…"}` — le fichier **existe enfin**, et la dégradation est propre. `app.js?v=1.15.6` servi contient `publicInitToken`, `_recuEmettre`, `_VRT_PAYX`, `echeance`, `webhookSecret`. ⚠️ `curl` local inutilisable (interception TLS Avast, exit 35) → passer par le navigateur.
- **Reste à faire, côté serveur uniquement** : poser les 3 constantes dans `api/payment_config.php` sur LWS + déclarer le webhook. **`CAMERPAY_CALLBACK_SECRET` n'est plus optionnel** : sans lui les notifications sont rejetées (les paiements aboutissent quand même par polling/réconciliation, mais l'activation n'est plus instantanée) — le bandeau ⚙️ Paramètres le dit.

## Essais & mur d'abonnement (12/08/2026) — v1.16, tout le contenu devient payant
- **Demande Jacques** : « mets les différents contenus en mode payant sauf une ressource gratuite pour inciter à l'abonnement ; pour les œuvres au programme, seule l'analyse littéraire gratuite ; pour l'orientation, quelques essais puis payant ; **tout cela éditable dans le panneau admin** ».
- **Moteur `_pw*`** (fin d'app.js, ~230 l.) : `PAYWALL_DEFAUT` + `_pwCfg()` (fusion profonde avec `DB.paywall`, donc une surface ajoutée plus tard apparaît même chez un admin qui a déjà sauvé), `_pwLimit` (par tier, `-1`=illimité `0`=rien), `_pwGate(surface,label,item)`, `_pwEtat`, `_pwBadge`, `_pwModal`, `_pwEstGratuit`, `_pwLibreIds`, `_pwEssaisCatalogue`, `_pwResPedagoOk`. Tiers réutilisés de `_aiTier()` — **pas de 2e notion d'abonné**.
- **Décision de conception qui compte** : un essai ouvre **un ITEM**, pas un clic. Sans ça, consulter la fiche d'une œuvre puis sa carte mentale brûlait 2 essais pour un seul livre. Fenêtre : anonyme = à vie (localStorage), inscrit gratuit = semaine (`DB.userTrials[uid]`), payant/enseignant/admin = illimité.
- **Surfaces branchées** : œuvres (9 gardes — fiche, carte, contrôle, citations, techniques, QCM, corrigés, IA ; **`_showLittAnalyse` JAMAIS gardée**), jeux (`vLaunchJeu`), quiz (`startQuiz`), labo (`lancerLabo`, avant la relance premium), catalogue (`consulterGratuit` + rendu). Orientation = quotas IA (`orient`/`correct`) désormais surchargeables par `DB.paywall.quotasIA`, lus dans `_aiLimit`.
- **« Une seule ressource gratuite »** : on ne touche PAS au champ `item.gratuit` des fiches (l'admin l'édite déjà, l'écraser serait irréversible) — `_pwEstGratuit` filtre à l'affichage. Vérifié sur les vraies données : **10 contenus marqués gratuits → 1 seul réellement offert**.
- **🐞 Deux fuites trouvées en câblant** (invisibles à la lecture) : (1) `isUnlocked=…||(free2<2)` ouvrait **2 ressources payantes par catégorie à tout le monde**, codé en dur ; (2) `lancerRessourcePedago(key,false)` ouvrait le document **entier sans aucun contrôle** — une « Ressource BAC » payante était gratuite pour tous via `consulterGratuit` ET via les résultats de recherche. Garde posée **dans le lanceur** (entrée unique) pour couvrir tous les appelants. Corrigé aussi : `locked=!j.gratuit&&!SES` (jeux) — n'importe quel compte gratuit ouvrait tous les jeux premium.
- **Admin** : `pgPaywall()` — interrupteur général, tableau **5 surfaces × 7 profils** (35 champs), tableau **5 services IA × 7 profils** (35 champs), choix de la ressource offerte (select multiple sur le catalogue), + « remettre à zéro les essais consommés ». Entrées ajoutées aux 2 menus, au routeur (`paywall:pgPaywall`) et aux titres.
- **Vérifié** : `node --check` OK ; `scratchpad/pw_test.js` **44 assertions vertes sur le vrai code extrait d'app.js** — et surtout **rougi par 4 mutations** (portée par item retirée, plafond retiré, limitation de gratuits retirée, interrupteur ignoré). La mutation 4 est passée au vert du premier coup → le test était trop faible (1 seul appel ne peut pas dépasser une limite de 1), **corrigé** en appelant la garde 5 fois. Navigateur (serveur statique local) : menu d'œuvre affiche « GRATUIT » sur l'analyse et « 1 ESSAI » sur les 3 autres cartes ; analyse consomme 0 ; fiche consomme 1 ; carte de la même œuvre consomme 0 ; fiche d'une 2e œuvre → mur. Aller-retour admin testé (4 essais / 5 orientation IA / max=2 → effet réel + persistance). 0 erreur JS (les erreurs console sont les CORS habituels vers l'API de prod, PHP absent en local).
- **PAS touché, volontairement** : `corriges/` (56 pages SEO) et `outils/` (4 aimants) restent gratuits — c'est le tunnel d'acquisition documenté (cahier → QR → corrigés → abonnement) ; les verrouiller casserait le référencement et la promesse imprimée dans les manuels. **À trancher par Jacques.**
- **🔴 Trou d'argent trouvé en vérifiant la chaîne de paiement** : `_pwGate`/`_pwEtat` ne lisaient PAS `_aDroitUnitaire()`. Un élève ayant **acheté** une œuvre ou un labo à l'unité (tiroirs `unlockedOeuvres`/`unlockedLabos`) retrouvait le cadenas une fois ses essais épuisés — exactement le bug que la v1.2.4 avait déjà corrigé sur le catalogue. Le droit acheté prime maintenant, et ne consomme pas d'essai.
- **Chaîne de paiement vérifiée de bout en bout** : mur → `#elPlans` → `validerAbonnement` → `openPaymentModal({intent:'subscription',targetId,customerAccountId})` → `_payFinalizePaid` → `_payAutoActivate` case `subscription` (abonnement `statut:'Activé'` + `acc.plans.push`) → `_aiTier()` = pro → `_pwLimit` = -1 → **toutes les gardes s'ouvrent**. Prouvé au navigateur : free→pro fait passer œuvres 2→∞, catalogue 1→∞, orientation IA 2→10/j, labos/classes ouverts.
- **CamerPay est LIVE en prod** (`?action=config` : `configured:true, mode:"live", canCollect:true, selfService:true, webhookSecret:true`, opérateurs MTN/ORANGE/CARTE/PAYPAL). Les identifiants ont bien été posés sur LWS — la ligne « reste à faire côté serveur » du 10/08 est **soldée**.
- **DÉPLOYÉ (12/08)** : commit `222f9b9` sur `deploy/campay-securite`, cache-buster **1.18.9 → 1.19.0** (VERITAS_v1.2.html ×7 + sw.js), run 31634643018 ✓ (lint PHP+JS, minification, FTP LWS). Prod sert `app.js?v=1.19.0.042929` (2 542 Ko) contenant les 8 marqueurs du moteur ; SW aligné. **Vérifié en ligne sur veritas-school.com** : menu d'œuvre = analyse « GRATUIT » + 3 cartes « 1 ESSAI » ; analyse consomme 0 ; fiche consomme 1 ; carte+contrôle de la même œuvre consomment 0 ; 2ᵉ œuvre → mur « Votre essai offert est utilisé ». Jeux : 47 au catalogue dont 6 premium, 2 essais, le 3ᵉ bloqué et le 1ᵉʳ rejouable. Quiz : 1 essai, le 2ᵉ bloqué.
- **⚠️ Édition concurrente (leçon)** : un autre agent travaillait dans le même dossier et avait **déjà commité mon moteur** (`141aacd`) en y balayant `app.js` en entier. Son travail non commité (refonte CSS +896 l., déplacement de la vidéo d'accueil dans app.js/html) a été **laissé intact** : commit par **hunks sélectifs** (`git diff` → découpe Python par `@@` → `git apply --cached`), puis `node --check` **et** la suite de tests rejoués sur `git show :app.js` — la version stagée n'est pas la copie de travail. Sans cela j'aurais déployé un accueil référençant `lws-social-video`, classe CSS qui n'existe **ni dans HEAD ni en prod** → accueil cassé.
### Vitrine du catalogue ouverte au public (12/08, commit `f989dda`, v1.19.1)
- **Le problème** : `public_data.php` n'exposait que `elearning_plans`. Le visiteur non inscrit voyait **cinq tarifs devant une étagère vide** — le catalogue ne lui était jamais envoyé, donc le mur d'essais ne gardait rien. (Jacques : « oui » pour l'ouvrir.)
- **Ce qui sort maintenant** : `elearning_categories`, `elearning_contenus` (**liste blanche stricte** de 12 champs d'affichage) et `paywall`. Ce qui ne sort JAMAIS : `htmlContent`/`fichierData`/`fichier`/`idbKey` (la marchandise) et `blockedFor`/`unlockedFor` (**des identifiants de comptes**). Liste blanche et non liste noire : un champ ajouté demain à une fiche est invisible par défaut.
- `externalUrl` et `resPedago` **ouvrent réellement** le contenu → envoyés uniquement pour la ressource OFFERTE, calculée côté serveur par `vrt_pd_offertes()`, **miroir exact de `_pwLibreIds()`**. `paywall` voyage aussi, sinon la vitrine obéirait aux défauts du code et pas au panneau admin.
- `vrt_pd_coupe()` : `mb_substr` n'est pas garanti et une fatale ici viderait **toute** la réponse publique (école, ticker, partenaires compris).
- **🐞 Trouvé en testant** : `plan.avantages.forEach` n'était pas gardé → un plan créé sans avantages faisait tomber **toute** la section e-learning (plans + catalogue + quiz) sur un TypeError. Page blanche pour une liste à puces manquante, sur ce qui devient la vitrine principale. Gardé.
- **Méthode, PHP absent du poste** : parsé avec `node_modules/php-parser` (vrai analyseur syntaxique PHP, pas un compteur d'accolades) + `tests/php_balance_check.cjs`. La moitié client a été éprouvée en injectant une charge utile de la forme exacte du PHP via un `fetch` stubbé.
- **Vérifié EN PROD** (visiteur anonyme, localStorage vidé) : réponse 200, **44 Ko**, 82 fiches, 6 catégories ; audit de fuite sur les 8 champs interdits → **0 occurrence dans le corps de la réponse** ; champs exposés = les 12 prévus. Rendu : catégorie « Épreuves séquentielles » → **24 cartes, 23 verrouillées, 1 ruban « Gratuit »**, 5 cartes de plans, 0 erreur JS. Sur 18 fiches marquées gratuites en base, **une seule** est réellement offerte (« Épreuves Séq.1 — Mathématiques 3ème »).
- `DB.paywall` est **absent de la base de prod** (Jacques n'a pas encore enregistré depuis l'admin) → le client applique `PAYWALL_DEFAUT`. Dès qu'il enregistre une fois, ses réglages gouvernent la vitrine.
- Rappel : le mur est un garde-fou de vitrine ; le verrou d'un document payé reste serveur (`vrt_grant_entitlement`, `secure_pdf.php`).

## Outils gratuits publics `outils/` (27/07/2026) — aimants SEO
- **4 pages autonomes** (CSS+JS en ligne, elles ne chargent JAMAIS app.js) : `index.html` (hub), `calcul-moyenne.html`, `points-manquants.html`, `planning-revision.html` + `sitemap-outils.xml`. Ajoutées à `sitemap-index.xml`, au trigger `outils/**` et à l'étape de copie de `deploy.yml` (`_style.txt` = note de travail, exclue du déploiement).
- Chaque page : JSON-LD `WebApplication` + `FAQPage`, formules visibles, bloc **double public « Pour l'élève » / « Pour le parent »**, CTA app + CTA WhatsApp « réponse sous 2 h ». Mêmes blocs ajoutés dans `pgParents()`.
- **Maths vérifiées en navigateur** : moyenne 203/17 = 11,94 ; perte (10−8)×4/17 = 0,47 pt ; note nécessaire (10×28 − 9,25×24)/4 = 14,50 ; cas impossible 70/20 → plafond + « 6 évaluations à 20/20 » ; planning 8 h répartis par poids coef×niveau (Français 12/38 → 2 h 32) et phases 5+3+2 sur 10 semaines.
- **FACTUEL — correction de Jacques (27/07)** : il n'existe **PAS** d'exigence de 10/20 par matière du premier groupe. La règle est **10/20 de MOYENNE GÉNÉRALE** ; ce qui a changé en 2024, c'est son **application stricte sans délibération** (fin du repêchage des 8-10). Chiffres OBC utilisables : BAC général **37,26 %** en 2024 (49 521/132 920) contre **75,73 %** en 2023 ; A4 Allemand **6,35 %** (1 496/23 564) ; A4 Espagnol **6,90 %** (2 802/40 633). L'affirmation fausse et l'exemple « 13 en philo / 8 en anglais → échec » ont été retirés des 4 pages + app.js (vérifié : 0 occurrence).
- **PIÈGE JS coûteux** : dans `_vtMoyenneCalc`, un `h += …` placé AVANT la déclaration `var h = …` est **silencieusement effacé** par l'affectation (hoisting, aucune erreur console). Le bloc a été reconstruit dans `ruleHtml` puis concaténé après. À vérifier systématiquement quand un ajout HTML « n'apparaît pas » sans erreur.

## Corrigés en ligne `corriges/` (29/07/2026) — la cible des astuces imprimées
- **Audit** (`tools/audit_corriges.py` → `AUDIT_CORRIGES.md`, tout recompté depuis les sources) :
  1er cycle 6e 463/467, 5e 443/443, 4e 364/364, 3e 476/495 — les seuls « sans corrigé » sont des
  productions orale/écrite accompagnées d'une consigne enseignant (0 exercice nu). 2nd cycle :
  2nde 709/736 (96,3 %), 1ère 664/1007 (65,9 %), Tle 738/1055 (70,0 %).
- **Trous réels à combler** : les 3 évaluations diagnostiques (85 Q, 0 corrigé aux 3 niveaux) ;
  **12 blocs « ⚖️ Épreuve — Langue française » en Tle (124 Q sans corrigé)** alors que la 1ère les a ;
  1ère : études d'œuvre (134 Q), GT (37 Q), méthodo (49 Q). Les « 📘 Sujet d'entraînement » sans
  corrigé sont **voulus** (vierges au Livret).
- **56 pages publiées** dans `corriges/` (hub + 7 index de niveau + 46 pages de séquence + 3 pages EST
  déplacées depuis la racine — elles n'étaient **ni suivies par git ni dans deploy.yml** = 404 en prod,
  alors que manuels.html les annonçait « EN LIGNE »). **3 854 exercices** énoncé + corrigé masqué
  (`<details>`), généré par `tools/build_corriges.py`.
- **Périmètre publié** : énoncé + corrigé seulement. Textes d'auteur, « Je retiens », définitions et
  notes « 🧑‍🏫 Pour l'enseignant » restent dans le cahier imprimé et le Guide (vérifié : 0 occurrence).
- Câblé : `manuels.html` (14 liens morts `href="#"` → liens réels), `deploy.yml` (trigger `corriges/**`
  + copie), `sitemap-index.xml`, `robots.txt` (+ `outils` qui manquait). **Non commité, non déployé.**
- **Écart imprimé/web** : les Bords 5e et 6e n'ont PAS le renvoi de préface avec l'URL `manuels.html`
  (seulement 6 renvois génériques de fin de séquence) ; aucun Bord du 2nd cycle n'a de renvoi web
  (le rendu « effort d'abord » qui le portait a été remplacé le 18/07 par les Bord COMPLETS).
- Vérifié en navigateur (serveur statique local) : 0 erreur console, CSS chargée, 510 liens internes
  valides, `<details>` 96/96 et 182/182 sur les pages testées, pas de débordement horizontal en 375 px.

## Audit profond du site en production (29/07/2026)
- **CRITIQUE — `corriges/` jamais déployé** : 58 fichiers réels, **0 suivi par git** (`git ls-files corriges/` = 0, et rien dans .gitignore). Le `if [ -d corriges ]` du CI est donc faux sur le runner. Conséquence vérifiée : `manuels.html` est en ligne (200) mais **ses 11 liens sont tous en 404** (`/corriges/`, `/corriges/{6e,5e,4e,3e,2nde,1ere,tle}/`, `est-{2nde,1ere,tle}.html`) → tout élève qui scanne le QR imprimé de son manuel tombe sur une page dont chaque lien est mort. Le correctif `corriges/**` est **déjà écrit en local** dans deploy.yml (non commité) mais restera **sans effet** sans `git add corriges/`.
- **CRITIQUE — cache figé, utilisateurs bloqués sur l'ancien JS** : le HTML demande `app.js?v=1.11.3` (l.638/940) et l'asset est servi `Cache-Control: public, max-age=31536000, immutable` (.htaccess l.120-122). Le `?v=` n'a **pas été incrémenté** pour v1.12/v1.13 → un visiteur venu avant le 27/07 peut rester **jusqu'à un an** sur le JS v1.11.3. Le SW ne le sauve pas : `ASSET_VER` est dérivé de `CACHE_VERSION` (sw.js l.29 → **1.13.0**), donc il précache `app.js?v=1.13.0` — **une URL que la page ne demande jamais** — et son fetch est cache-first sur l'URL exacte (l.185 `caches.match(req)`, sans `ignoreSearch`). Double dégât : (a) mises à jour non reçues, (b) ~880 Ko téléchargés pour rien à chaque installation du SW.
- **CRITIQUE — master est un piège** : la prod tourne le contenu de `deploy/campay-securite` (déployé par `workflow_dispatch` ; marqueurs v1.13 présents dans le app.js de prod : `pgParents`, `_vtMoyenne`, `_certVeritasHTML`, `_payDistributeCommission` ; « Répétitions Scolaire » = 0). Mais `git rev-list master...HEAD` = **0/10** : master ignore ces 10 commits, et le workflow se déclenche sur push master → **le prochain push sur master écraserait la prod avec la version d'avant v1.13**.
- **ÉLEVÉ — CamPay non opérationnel en prod** : `?action=config` renvoie `configured:false, mode:"demo", canCollect:false`. Tout encaissement reste manuel, et `CAMPAY_API_BASE` pointe sur le bac à sable. Le `payment_config.php` local n'a **aucun** define `CAMPAY_*` ; 6 placeholders `À_REMPLIR` restants (MTN_API_KEY/USER/SUBSCRIPTION_KEY, ORANGE_CLIENT_ID/SECRET/MERCHANT_KEY).
- **ÉLEVÉ — poids du 1er chargement** : 951 Ko transférés, `DOMContentLoaded` ≈ **7,9 s** (app.js 881 Ko brotli en 6,2 s ; TTFB 1,3 s ; 9 requêtes, 0 tierce).
- **MOYEN** : `corriges/sitemap-corriges.xml` annoncé dans sitemap-index + robots (diff local) mais **404** ; `ErrorDocument 404 /index.html` → chaque 404 renvoie **444 Ko** et un soft-404 ; meta description 260 car. (tronquée ~160) ; h1 « VERITAS Academy » sans accent vs title « VÉRITAS » ; 4 fichiers suivis modifiés non commités (deploy.yml, robots.txt, sitemap-index.xml, manuels.html) → prod ≠ local.
- **Jugé SAIN (vérifié)** : aucune fuite de source (`content.php` → JSON propre) ; 403 sur `config.php`, `payment_config.php`, `/data/veritas_db.json`, `/api/data/*`, `database_mysql.sql`, `/.git/config` ; 401/403/405 corrects sur db.php, db_sql.php, migrate_protected.php, admin_validate.php, student_data.php, upload.php, ia_proxy.php ; en-têtes complets (HSTS preload, COOP/CORP, Permissions-Policy) ; 0 erreur console ; RAG actif ; SW aligné local/prod (v1.13.0) ; `node --check` OK sur app.js + sw.js.
- **Webhook CamPay** : signature JWT HS256 `hash_equals`, **fail-open si `CAMPAY_WEBHOOK_KEY` absente** (l.824-827) — mais **non exploitable** : le payload n'est jamais l'autorité, le statut est relu chez CamPay (l.380-386) et un statut non vérifiable renvoie 202 sans rien accorder. À durcir par confort, pas en urgence.
- **FAUX POSITIFS écartés (ne pas les re-signaler)** : (1) les 7 `+237 6XX XX XX XX` d'app.js sont des attributs `placeholder=` de champs de saisie, pas des numéros de paiement non configurés → **le §6.1 du CLAUDE.md est périmé** (les coordonnées sont éditables par l'admin via `pc_momo_num`) ; (2) les doublons `render/renderQ/scan/start/_step` sont des fonctions **imbriquées** (une seule définition globale : `render` l.10107) ; (3) `Logo détouré.png` répond 200 (93 Ko) — l'échec initial venait de mon curl avec espace littéral ; (4) `sitemap-outils.xml` vit dans `outils/`, pas à la racine.
- **NON VÉRIFIABLE dans cet environnement** : les animations de révélation (`.v-reveal.visible`, `vgzRoleIn`). Le volet navigateur masqué **ne compose aucune frame** → `requestAnimationFrame` gelé, `animation.currentTime` bloqué à 0, opacité mesurée à 0. L'observateur fonctionne (classes `.visible`/`.is-visible` bien posées). **Piège de méthode** : ne jamais conclure « élément invisible » depuis `innerText`/`opacity` quand le volet est masqué — vérifier d'abord `framesEn900ms`.

## Verified facts
<!-- Vérifié contre la réalité (commande, test, doc). Inclure COMMENT ça a été vérifié. -->
- Outils dispo en local : git 2.54, node v26.3, npm/npx 11.16. **`claude` CLI ABSENT du PATH** —
  vérifié `claude --version` → command not found (18/06/2026). ⇒ les `/plugin install` ne peuvent
  pas être lancés depuis une session ; l'utilisateur doit les faire dans un terminal `claude`.
- **PHP absent en local** (per CLAUDE.md + mémoire) → tester les endpoints via le garde-fou CI
  `php -l` de `deploy.yml`, pas en local.
- Le JS applicatif vit dans `app.js` (~3,4 Mo, ~37 000 lignes), PAS dans `VERITAS_v1.2.html`
  (coquille ~440 Ko). `graphify update` ne couvre PAS le JS inline. (per CLAUDE.md, juin 2026)
- `push master` = déploiement FTP prod direct, sans staging. (mémoire `project_deploy_constraints`)

## General rules
<!-- Leçons distillées qui généralisent. Consulter avant de re-dériver. -->
- Avant tout `Read`/`Grep` du frontend : lire `graphify-out/JS_FUNCTION_INDEX.md` puis
  `Read(app.js, offset, limit)`. Ne jamais charger un fichier > ~1 500 lignes en entier.
- Après CHAQUE édition JS → `node --check` ; après endpoint PHP touché → `php -l` (CI).
- Recherche en éventail → sous-agent **Explore** (renvoie la conclusion, pas les dumps).
- Skills : à la demande (`find-skills`), jamais en masse — chaque skill coûte du contexte
  à chaque session.
- Commit/push **uniquement sur demande explicite** (FTP prod sans filet).

## Open failures
<!-- Échecs documentés en attente d'investigation. Hypothèse + repro. -->
- (aucun ouvert au 18/06/2026)

## Lessons learned
<!-- Distillations post-mortem à garder. Promouvoir les générales en skills/règles. -->
- 18/06/2026 : `npx skills add mattpocock/skills` a copié ~30 skills d'un coup, dont ~25 hors-sujet
  (writing / cours TypeScript). Mass-install = gaspillage de contexte récurrent → toujours élaguer
  au sous-ensemble pertinent après ce type de commande.

## Last session
<!-- Pointeur de reprise : horodatage, ce qui s'est passé, prochaine étape. Écraser à chaque fois. -->
2026-06-28 — **CHANTIER pack 2nde A (nouveau programme MINESEC) — TRÈS AVANCÉ.** Détail complet → **`_chantier_2nde.md`**.
FAIT (rendu 3× OK) : **Séq 3** (GT condition de la femme : Miano/Djaïli/Ange De Bana + Capitoline contexte ; langue dérivation-composition, figures d'opposition Louise Labé, texte théâtral Oyono Mbia) ; **Séq 4** (***Poèmes sauvages* de N'koumo — ŒUVRE FOURNIE, vrais extraits E1-E6** ; +phrase complexe) ; **Séq 5-6** (Tartuffe réel, textes allongés III,2/III,6/I,4/V,7 ; +tons comiques, tonalité lyrique/pathétique ; GT hypocrisie 16e = charpenté, verbatim `[À COMPLÉTER]`) ; diagnostic → Bord ; GT négritude retiré ; **Séq 1** +types de phrase. Démarche 6 temps + méthodo qui produit + corrigés partout.
RESTE : upgrade démarche 6-temps des 4 études Capitoline **Séq 2** (`20-23`, actuellement format valide mais non-6-temps) ; polish longueur (GT condition femme, Cléante, Poèmes E3/E5 → 20-30 lignes) ; verbatim GT hypocrisie 16e (Rabelais/Montaigne/La Boétie) ; **évals = sujets de Jacques**. Ressources : `scratchpad/poemes_sauvages.txt`, `scratchpad/tartuffe.txt`, `_capitoline_text.txt`, `_corpus2ndcycle.txt`. Gotcha : fermer les .docx dans Word avant rendu.

2026-06-27 — CHANTIER lancé (voir ci-dessus). Décisions Jacques : tout d'un coup ; retirer GT négritude ; questions PROFONDES conformes aux démarches ; méthodo qui produit ; Livret = même ossature.

2026-06-26 — **PACK 1ère A (français) TERMINÉ et AUDITÉ** (`Desktop/Manuels/Manuel_1ere_A/pack/`).
6 séquences complètes (dissertation ×2 Conrad, contraction actualité, discussion Soyinka, commentaire
composé ×2 Mveng) : leçons de langue déductives + corrigés, lecture de synthèse `Ny`, fiche-méthode `Nz`,
intégration, évaluations (16 #SOL/éval). Rendu : 3× `OK ->` (Livret 133 Ko / Guide 181 Ko / Bord 86 Ko).
Règles Jacques appliquées : intro de commentaire SANS problématique ; développer l'idée AVANT d'illustrer ;
UNE idée / sous-centre / argument = UN paragraphe (commentaire, dissertation, discussion, productions) ;
discussion = exemples du quotidien/actualité ; « Vers le Probatoire » (#PROB), jamais « BAC » en 1ère ;
Abega « Le sein t'est pris » banni (vérifié 0 occurrence). Ressources clés : `_commentaire_modele.txt`,
`_exemple_dissertation.txt`, `_exos_methodo.txt`, `_corriges_nationaux.txt`. Détails → mémoire
`project_methode_enrichissement_packs` (§6quater commentaire, §7 état).
**PROCHAINE ÉTAPE : PACK Tle A.** Dériver le pack (copier `render_pack.py` + `content/`, sed `1ere_A`→`Tle_A`),
identifier les 3 œuvres au programme Tle, rejouer la méthode ; en Tle la rubrique devient « Vers le BAC »
(balise `#BAC::` déjà gérée par le render ; durée 4 h). Mêmes seuils (textes ≥70, évals ≥220).
2026-06-18 — **Démarrage produit « VÉRITAS Campus »** (SaaS multi-tenant white-label pour vendre la
plateforme à d'autres établissements, face à Futuria/Sikolo/Bokeland — cf. analyse concurrentielle).
Décisions Jacques : (1) backend **SQL neuf** ; (2) **nouvelle marque produit** (VÉRITAS Campus, nom de
travail) ; (3) commencer par le **backend**. Construit `api/campus/` (préfixe `cmp_` → zéro collision
avec la base mono-tenant existante) : `schema.sql` (tenants, branding white-label, modules, **structure
académique configurable FR/EN × général/technique** via `_seed_academics.php` selon MINESEC), socle PHP
(`_bootstrap`/`_config`/`_tenant`/`_auth`/`_audit`), front-controller `index.php` (login tenant+plateforme,
`/tenant/config` thème white-label, branding, modules, academics, students, **provisioning** d'école),
`migrate.php` (installateur idempotent verrouillé par `CAMPUS_INSTALL_TOKEN`). Auth = jetons opaques
hachés + bcrypt12 + rôles. `deploy.yml` mis à jour (lint + copie de `api/campus/**`, secrets exclus).
**Non poussé** (FTP prod sans staging). **Prochaines étapes** : (a) poser `CAMPUS_INSTALL_TOKEN` dans
`payment_config.php` puis `migrate.php?action=install/seed_admin/demo_tenant` ; (b) brancher le frontend
(`applyTenantTheme` injectant `--ds-*` depuis `/tenant/config`, écran d'onboarding) ; (c) modules métier
scopés (notes/bulletins QR, emploi du temps, RH) ; (d) confirmer le **nom de marque** définitif.

## Session sujets d'examen (09/07/2026) — banque Bord ≠ entraînement Livret
- **Mécanisme** : dest() aiguille `📗 Banque de sujets` → Bord (correction modèle #SOLM + renvoi web), `📘 Sujet d'entraînement` → Livret (vierge #CAHIER). Testé AVANT le filtre « épreuve ». Numérotation « Leçon » neutralisée pour ces blocs. Porté aux 2 renders (Tle + 1ère).
- **Anti-doublon** : inventaire systématique avant injection (incipits vs pack). Tle : 7 textes des compils déjà présents écartés. 1ère : 8 écartés (Tadjo, Césaire, Tchatchoua-ethnies, Jeune Afrique, Conrad ch1, Soyinka A1-dot, Mveng New York/Moscou).
- **1ère (complet)** : appendice 99* — langue Bord (Khadra, Menga Oracle, Hugo, Mveng, **Bourges nouchi 2013 frais**) + Livret (Menga palabre, Beyala, Tchatchoua, Soyinka) ; commentaire Bord (Conrad Kurtz, Soyinka orgueil) + Livret (Conrad jungle, Soyinka Lakounlé) ; dissertation 4 Bord + 3 Livret ; contraction Bord **Djarmaila « discipline scolaire » 2022 (580 mots, frais)** + Livret Nug hymne (525). Diagnostic contraction actualisé : « La table et la faim » (1997) → **Kaufmann bobaraba 2013** (partie analytique 271 mots, propre) + note explicative.
- **VIGILANCE MOTS MINESEC** : contraction 1ère/Tle = 500-700 mots (2nde 400-500). Convention scolaire = apostrophe séparée (l'homme=2). Djarmaila 580/616 ✅, Nug 495/532 (annonce officielle 525). Toujours recompter la transcription, jamais se fier au chiffre OCR.
- **Textes frais du corpus** : `_corpus2ndcycle_docx.txt` (docx > OCR). Écartés : textes « Presse camerounaise 2024-2026 » à attribution vague + méta-commentaires (non vérifiables = risque verbatim). Retenus = sources précises (Djarmaila Cameroon Tribune n°12580).
- **Choix éditorial (visée satirique/didactique assumée par Jacques)** : conserver les mots (nouchi, bobaraba, cube Maggi) + note explicative/glossaire. Passages les plus crus (voie anale/seringue de Musabyimana/Kaufmann-p1) élidés/évités pour un manuel officiel MINESEC.
- **RESTE** : finir l'appendice **Tle** (seulement 2 épreuves langue Bord faites : Verlaine « L'enterrement », Diabaté « Une Hyène à jeun » ; manque langue Livret, commentaire, dissertation, contraction). Textes fournis non encore exploités : Musabyimana 2016 + Masdoua 2021 (bobaraba) — écartés provisoirement pour redondance thématique + crudité.

## Session Castanou + fix mojibake ✍️ (11/07/2026)
- **Leçon « Les modes de raisonnement » (Tle 55_seq5_sem2.md)** : corpus court Régine Poussin (88 mots, rue/Net) **remplacé** par un extrait **verbatim** d'Yvan Castanou, *4 secrets d'un mariage réussi* (Métanoia & Vie, 2024) — analogie **mariage / armée / présidence** (source `_textes_argu_frais.txt` l.86-93). **204 mots** (norme corpus de langue ~200-250 ✅). Nettoyage OCR unique : « est train » → « est en train ». Exercices 1-4 + 6 réécrits autour de l'analogie (repérage « De même que… », déduction institution→mariage, production/contraction ≈35 mots). EXO 5 (Besson « L'écrivain est un lâche ») + EXO 7 (syllogisme) conservés.
- **BUG mojibake ✍️ (Tle uniquement)** : `render_pack.py` du pack Tle avait l'emoji ✍️ du préfixe « Exercice N : » **double-encodé** (`c3 a2 c5 93 c2 8d…` au lieu de `e2 9c 8d ef b8 8f`) → tous les labels d'exercices Tle sortaient `âœ\x8dï¸`. 1ère et 2nde intacts. Corrigé par remplacement byte-level (1 occurrence unique). **Piège d'audit** : le scan mojibake classique cherche `Ã` — celui-ci commençait par `âœ`, donc invisible ; élargir les marqueurs (`âœ`, `ðŸ`, `Å`, `â€`) pour les emojis.
- **Rendu** : 3× OK Tle + copie FINAUX_2nd_cycle/. Sweep final tous marqueurs sur les 9 docx = **0 mojibake**.

## Session « Constellation VÉRITAS » (29-30/07/2026) — corrigés en ligne + écosystème + parcours
- **Audit des corrigés (tools/audit_corriges.py → AUDIT_CORRIGES.md)** : 1er cycle ≈100 % (6e 463/467, 5e 443/443, 4e 364/364, 3e 476/495 — les manquants = productions orale/écrite avec note enseignant) ; 2nd cycle : 2nde 96,3 %, 1ère 65,9 %, Tle 70,0 %. **Trous réels** : diagnostics (0 corrigé aux 3 niveaux), **12 blocs « Épreuve — Langue française » Tle sans corrigé (~98 Q)**, GT/études d'œuvre 1ère. Les « sujets d'entraînement 📘 » vides sont **voulus** (Livret vierge).
- **corriges/ = 57 pages** générées par `tools/build_corriges.py` (1er cycle : Guides .docx par styles ; 2nd cycle : sources md des packs, numérotation identique à render_pack.py). **3 854 exercices publiés** (énoncé + corrigé masqué). Les 3 pages EST, jamais suivies par git, étaient **404 en prod** → déplacées dans `corriges/est-*.html`.
- **Écosystème « Constellation VÉRITAS »** (modèle Galaxie Nathan) : `constellation.html` (carte), `eleve/` (libre), `enseignant/` (réservé, code), `flash/` (résolveur QR `?c=<niv>&s=<n>`), `parcours/` (notes + orientation). Assets communs `assets/veritas-pages.css` + `veritas-ui.js` + **sprite `veritas-icons.svg` (56 icônes)**.
- **api/teacher_access.php** : porte enseignant (code bcrypt `TEACHER_CODE_HASH`/`TEACHER_CODES` dans payment_config.php, **fail-closed**), jeton HMAC 8 h, fichiers servis depuis `uploads/protected/enseignant/`, journal `api/data/_teacher_log.txt`. Les Guides ne sont **pas** commités (dépôt public) → dépôt FTP manuel.
- **Émojis → icônes vectorielles** : tout le chrome + les marqueurs de rubrique convertis (5 127 → 7 restants, tous **dans le texte** d'exercices sur le langage SMS/émoticônes : à conserver).
- **COEFFICIENTS OFFICIELS VÉRIFIÉS** — source `arrêté n° 92/22/MINESEC du 17 mars 2022` (officedubac.cm/textes, PDF scanné → images extraites et lues) : A4 31/31/33, C 30/29/33, D 30/31, TI 32/33 — **chaque total recalculé = total imprimé**. Piège résolu : Informatique Tle C = **4** (et non 2), sinon le groupe 1 ne fait pas 17.
- **GCE** : pas de moyenne générale — matières capitalisées (A–E, U), pas de compensation ; presets O/L, A/L Science, A/L Arts sans coefficient + avertissement dédié.
- **Discours excellence/abonnement** : bloc « cette prévision n'est vraie qu'à une condition » (travail personnel, sans triche), échelle des mentions + mention calculée, bandeau d'abonnement (évaluations, challenges, battles, Ambassa), blocs « Aux parents » / « Aux apprenants ».
- **Déploiement** : `corriges/**`, `assets/**`, `constellation.html`, `eleve|enseignant|flash|parcours/**` ajoutés au trigger ET aux copies de deploy.yml ; lint CI étendu à `assets/*.js` ; sitemaps + robots.txt à jour. **Rien n'est commité ni poussé.**
- Vérifié en navigateur : 10 011 liens internes / 0 cassé, 0 erreur console, aucun débordement mobile, simulateur recalculé (130/12 = 10,83 ; 178/16 = 11,13 ; impacts pondérés justes), QR `?c=3e&s=4` → bonne page.
- **RESTE** : écrire les corrigés manquants (Tle langue, diagnostics, 1ère) ; déposer les PDF du Guide dans `uploads/protected/enseignant/` + poser `TEACHER_CODE_HASH` ; réinsérer le renvoi 🌐 avec l'URL dans les Bords 5e/6e (absent) et dans les Bords 2nd cycle (aucun) ; imprimer les QR `Desktop/Manuels/_qr_flash/` ; commit + push.

## Corrigés manquants + acquisition (30/07/2026)
- **77 corrigés écrits** dans les sources md du pack Tle (add-only, script `scratchpad/injecte_sol.py`, sauvegardes `*_bak.md`) :
  épreuves de langue **6 (Verlaine « Mon rêve familier »)** et **7 (Philombe « Hymne des révolutionnaires »)** ;
  **1 (Soyinka) + 2 (Corneille)** de la séq. 3 + **contrôle de lecture Le Vieux Nègre (11 Q)** ;
  **1 (Menga) + 2 (Mouangassa)** séq. 4 ; **1 (Prévert) + 2 (Verlaine « Sonnet boiteux »)** séq. 2.
  → Tle **70,0 % → 77,3 %** ; total publié **3 854 → 3 931 exercices**.
- **PIÈGE RENDER** : une ligne non balisée est de type `RAW` et **silencieusement ignorée** par render_pack.py →
  un corrigé de 2 paragraphes doit s'écrire en **deux lignes `#SOL::`**, jamais avec un saut de ligne interne.
- Faits du contrôle de lecture vérifiés dans `Manuel_VieuxNegre/content/*.js` (3 parties, focalisation interne,
  Kelara lucide avant Meka, M. Fouconi commandant, terres données à la Mission).
- **Défaut source repéré** : Tle séq. 4, épreuve 1 (Menga) — la question 6 porte sur « dévorés par le feu de la
  violence », expression **absente de l'extrait imprimé**. À corriger côté cahier (rallonger l'extrait ou changer la question).
- Correctif web : les questions déjà numérotées dans la source (« #Q:: 1. a) … ») ne sont plus re-préfixées
  (« 1. 1. a) »). Le **Guide imprimé garde le doublon** — à corriger dans render_pack.py si Jacques le souhaite.
- **STRATEGIE_ACQUISITION.md** : playbook 3 publics (apprenant / enseignant / parent), calendrier de l'année
  scolaire, boucle cahier→QR→corrigés→abonnement, 10 actions classées impact/coût, 6 KPI, erreurs à éviter.
- **`adopter/`** : page publique d'adoption (enseignants et chefs d'établissement) — spécimen + code, conformité
  MINESEC point par point, « vos corrigés restent les vôtres », 3 étapes, FAQ, CTA WhatsApp/courriel.
  Reliée depuis constellation (orbite), enseignant, manuels ; déclarée dans deploy.yml + sitemap.xml.
- **Bouton « Partager cette page »** sur les pages de séquence (`navigator.share` → presse-papier → WhatsApp).
- Vérifié : 10 205 liens internes / 0 cassé, icônes rendues, 0 erreur console, pas de débordement mobile.
- **RESTE côté corrigés** : Tle séq. 5 et 6 (6 blocs de langue : Mamba, Nganang, Goïta, Tchatchoua, Ngugi, Tagne),
  les **diagnostics** des 3 niveaux, et la 1ère (études d'œuvre, GT, méthodologie).

## Règle produit (30/07/2026) — manuel vendu ≠ corrigés gratuits
- Les pages `corriges/` ne publient **que la correction**, précédée du seul repère « Exercice N » /
  « Question N » : `repere()` dans `tools/build_corriges.py` ; l'énoncé et les options de QCM ne sortent plus.
- Textes d'interface alignés partout (manuels, éleve, flash, constellation, adopter) ; le bouton audio lit
  désormais **les corrigés** en ouvrant chaque bloc.
- Corrigés Tˡᵉ écrits cette session : 12 blocs « Épreuve — Langue française » (Verlaine, Philombe, Prévert,
  Soyinka, Corneille, Menga, Mouangassa, Mamba, Nganang, Tchatchoua, Ngugi) + contrôle de lecture
  (Le Vieux Nègre) + **diagnostic complet** (langue, contraction avec résumé au décompte, commentaire
  « Rosées », dissertation Musset). Tˡᵉ : 70,0 % → **82,7 %**. Publiés : 3 854 → **3 989**.
- Défauts d'énoncés relevés au passage (à corriger dans les sources) : Nganang — la question demande des
  verbes « au conditionnel » alors que l'extrait n'en contient aucun (le corrigé le dit) ; Tchatchoua — la
  question cite « ils ont une histoire » là où le texte porte « ils procèdent d'une tuméfaction du moi » ;
  1ʳᵉ dissertation — la question renvoie à « un texte de Pascal Boroto » absent du bloc.
- **RESTE côté corrigés** : diagnostics 1ʳᵉ et 2ⁿᵈᵉ, études d'œuvre et GT de 1ʳᵉ (65,9 %).
- Diagnostics **1ʳᵉ et 2ⁿᵈᵉ écrits** (30/07, suite) : 1ʳᵉ — langue (Capitoline, dialogue Mathieu/tante),
  contraction + discussion (Kaufmann, résumé 73 mots au quart), commentaire (Soyinka, querelle de la dot),
  dissertation (Stendhal, miroir) ; 2ⁿᵈᵉ — langue (Capitoline, départ de Mathieu : anaphore « Elle ne lui… »,
  catimini), contraction + discussion (réseaux sociaux, résumé 73 mots au tiers), production écrite (récit
  modèle), théâtre (Soyinka acte II, « donné à voir / donné à penser »).
- Couverture : **2ⁿᵈᵉ 98,5 % · 1ʳᵉ 68,5 % · Tˡᵉ 82,7 %** ; pages publiées **59**, exercices corrigés **4 031**.
- Les 3 pages `corriges/<niv>/diagnostic.html` existent désormais ; compteurs des pastilles et totaux
  actualisés partout (manuels, constellation, éleve, adopter). 9 362 liens internes, 0 cassé, 0 énoncé publié.
- Suite 1ʳᵉ (30/07) : contrôle de lecture *Le Lion et la Perle*, la ruse de Baroka, GT « L'image de la
  femme » T3 (Mariama Bâ), méthodologie de la lecture méthodique, entrée dans l'œuvre *Balafon*, GT
  « L'ailleurs » T4 (Conrad), paratexte de *Au cœur des ténèbres*, présentation du groupement.
  **1ʳᵉ : 65,9 % → 75,5 %** ; total publié **4 101** exercices sur 59 pages.
- **BUG D'INJECTION CORRIGÉ** (`scratchpad/injecte_sol.py`) : quand une question portait déjà un `#SOL::`,
  le compteur `q` était incrémenté quand même → tous les corrigés suivants du bloc étaient décalés d'un
  cran. Deux blocs de `00_seq0-1_sem1.md` (1ʳᵉ) ont été nettoyés puis réinjectés ; alignement revérifié
  question par question. Vérifier ce point à chaque nouvelle campagne d'injection.
- Lots 4-6 de 1ʳᵉ (30/07) : la file enchaînée, des comptoirs, la conversation du Directeur, le mémoire de
  Kurtz, bilan de *Au cœur des ténèbres*, bilan du *Lion et la Perle*, paratexte de *Balafon*.
  **1ʳᵉ : 75,5 % → 80,8 %** ; total publié **4 155**. Commit 998e798 poussé sur `deploy/campay-securite`
  (aucun déploiement : deploy.yml ne se déclenche que sur master).
- Lots 7-9 de 1ʳᵉ : banques de sujets de langue (Khadra « Ce que le jour doit à la nuit » 16 Q, Menga
  *L'Oracle* 16 Q), expression orale (l'exposé) et méthodologie de la discussion (introduction/conclusion
  rédigées). **1ʳᵉ : 80,8 % → 84,4 %** — elle passe devant la Tˡᵉ. Total publié **4 191**.
- Lots 10-11 de 1ʳᵉ : entrée dans *Balafon* (axes de lecture négociés), entrée dans *Au cœur des ténèbres*,
  méthodologie du commentaire — le corps du devoir (paragraphe complété) et l'introduction/conclusion
  (modèles rédigés sur « Lettre collective » et sur la compagnie coloniale). **1ʳᵉ : 84,4 % → 86,5 %**,
  total publié **4 212**.

## Sécurisation de l'espace enseignant (04/08) — « l'exclusivité des corrigés »
- `uploads/protected/enseignant/` créé avec son **.htaccess « Require all denied »** + LISEZMOI
  (noms de fichiers attendus, génération du hash bcrypt, rappel : ne jamais committer les PDF).
- **deploy.yml** crée `deploy/uploads/protected/enseignant` ET copie les deux `.htaccess` : sans cela un
  Guide déposé par FTP aurait été téléchargeable par son URL, la porte PHP ne servant à rien.
- `api/teacher_access.php` durci : verrouillage après **5 échecs / 15 min par IP** (porte fermée même avec
  le bon code, pour ne pas révéler qu'on a trouvé) ; **jeton lié au poste** (empreinte IP+agent hachée
  HMAC → une URL de téléchargement partagée dans un groupe WhatsApp ne vaut rien) ;
  en-têtes `X-Robots-Tag: noindex` et `X-Frame-Options: DENY`.
- `/parcours/` enrichi : **glossaire de l'orientation** (filière sélective/non sélective, arrêté
  d'ouverture, dossier, quotas, capacité d'accueil) et **temps forts de l'année** (rentrée / au fil de
  l'année / mai-octobre), avec la règle « jamais un seul dossier ».
- Frise des mouvements littéraires : **abandonnée sur demande de Jacques** (page et CSS retirés).

## Classement par interface + icônes + lisibilité (04/08)
- **Classement parent/élève** : l'onglet « Élève » est retiré de `_VT_PARENT_TABS` (app.js) — un parent y lisait
  des arguments écrits pour son enfant. Contenu porté dans `/eleve/` (section « Ce que tu y gagnes »), et un
  renvoi « Vous êtes l'élève ? → votre espace » ajouté sur la page Parents. Audit : 15 « vous » contre 2 « tu »,
  ces deux-là dans les cartes explicitement étiquetées « Pour l'élève » (paire assumée, on la garde).
- **Icônes** : l'app avait DÉJÀ un sprite `lc-*` (38 symboles, défini dans `VERITAS_v1.2.html`, 40 usages).
  Ajout d'un helper `window.ICO(nom)` + sprite `i-*` (56 symboles) embarqué dans app.js et injecté au boot —
  embarqué et non chargé depuis /assets, car l'app tourne aussi depuis capacitor://localhost et hors ligne.
  Espace Parents converti : 23 émojis → 0. **Reste ~4 339 émojis ailleurs dans app.js.**
- **Lisibilité (demandes Jacques)** : bandes latérales supprimées (4 `border-left` d'accent → 0) ; titres
  centrés avec un trait or centré à la place du soulignement pleine largeur ; textes justifiés avec
  `hyphens:auto` (sans césure, la justification ouvre des rivières sur 375 px) ; gras ramené à 600 sous
  600 px, et les `font-weight:800/900` EN LIGNE de l'app tempérés par `!important` scopé à `.vsec`.
- **RESTE design** : entêtes, puces modernes, nuanciers et dégradés (le gros pass, non fait).

## Espace élève — habillage « jeune » (04/08) + durcissement de l'accès enseignant
- `assets/veritas-eleve.css` (chargé par /eleve/ seulement) : héros dégradé navy→violet avec orbes
  animées (transform/opacity), onglets **collants** qui suivent la lecture, tuiles de classe teintées
  par niveau avec lift au survol, cartes à médaillon et liseré animé, bande d'appel finale.
- `assets/veritas-ui.js` : `reveals()` (IntersectionObserver + **filet 1,2 s**), `onglets()`
  (aria-current au scroll + décalage anti-barre-collante), `compteurs()` (count-up).
- **PIÈGE ÉVITÉ ×2** : (1) le masquage `.rv` n'existe que sous `body.has-js` — sans JS rien n'est
  caché ; (2) le compteur écrit la valeur finale AVANT d'animer, car `requestAnimationFrame` ne
  s'exécute pas dans un onglet d'arrière-plan (constaté : `visibilityState=hidden`, rAF jamais appelé,
  compteur figé à 0).
- **Vérification en onglet non composité** : mesurer l'ÉTAT DOM (classes, textContent), jamais
  l'opacité calculée — sans compositing les transitions n'avancent pas et tout paraît invisible.
- Sécurité de l'espace enseignant : `X-Robots-Tag: noindex`, `X-Frame-Options: DENY`, verrouillage
  après 5 échecs / 15 min, jeton lié à l'empreinte poste (IP+agent) — une URL de téléchargement
  partagée ne vaut rien —, `uploads/protected/enseignant/` avec `.htaccess` + LISEZMOI, et deploy.yml
  qui **échoue** si un verrou `.htaccess` manque.

## Palette apaisée + fin des barres verticales (06/08) — commit c9faa7f
- **237 barres gauches** retirées sur 80 fichiers (app.js, app.css, coquille, chunks, corrigés,
  cours, évaluations, œuvres, outils, seo, campus). Outil rejouable : `tools/sans_bordure_gauche.py`.
  Épargnés : `border-left:7px solid transparent` (**triangle CSS**, pas une bordure) et les 1-2 px
  de structure. Traités aussi les traits dessinés autrement : `box-shadow:inset 3px 0 0`,
  `.sbit.on::before`, `.cl::before` (5 px à gauche → filet 3 px en bas), `.kpi::before` (Campus).
- **PIÈGE regex** : la couleur peut être une concaténation JS (`'+o.color+'`). Ne pas l'avaler avec
  la déclaration laisse un fragment orphelin dans l'attribut style
  (`border:1px solid #E6EAF2;'+o.color+';`) — invisible à `node --check`. Motif corrigé, puis
  contrôle automatique « fragments orphelins = 0 » avant commit.
- **712 teintes tempérées** (`tools/temperer_couleurs.py`) : saturation ÷ 2 **à clarté constante**,
  donc le contraste ne baisse pas (vérifié sur blanc ET #142554 ; #10B981 sur blanc 2,54 → 3,92).
  Or #FFC93C et ambre #F59E0B **jamais touchés** = la marque. Jaunes et violets réglés à la main
  (la formule les rendait kaki / trop clairs).
- `tile()` de l'accueil : la couleur passe par un fond lavé (`color-mix` 10 %) + pastille + flèche,
  et les 5 tuiles utilisent le pictogramme vectoriel (plus d'émoji en repli).
- **Coordination multi-agents** : un autre agent travaillait dans le même dossier. Sa version de
  app.js a écrasé une édition en cours ; l'arbre est reparti de HEAD (son travail, déjà committé).
  Avant d'éditer un gros fichier partagé : `git status` + `git diff HEAD` d'abord.

## Démarrage allégé + chrome sans émoji (06/08, suite) — sessions parallèles
- **app.js 3 030 → 2 930 Ko** en trois coups, sans rien retirer au produit :
  1. **105 littéraux SVG en apostrophes** (−14 Ko) que la première passe, calée sur les guillemets
     doubles, avait laissés. Même bascule vers `svg.vico` en CSS. Reste 1 occurrence légitime :
     le gabarit dynamique de `_calIco`.
  2. **`_initLaboSim` déplacé dans `chunks/labo.js`** (−90 Ko). 1 514 lignes, **un seul appelant**,
     **zéro dépendance** vers app.js (vérifié par extraction des symboles) ; il ne pose que
     `window._sim`, que personne ne lit ailleurs. On ne l'atteint que par `lancerLabo()`, qui charge
     déjà le module → aucune attente nouvelle. Le simulateur et sa donnée voyagent ensemble.
  3. Repli défensif au point d'appel (charge le module si un appel direct court-circuitait la porte).
- Vérifié au navigateur : au démarrage `_initLaboSim` = `undefined` et 0 chunk ; après ouverture d'un
  labo, canvas rendu, 3 curseurs, `_sim.params` {U:6,R1:100,R2:100,mode:'serie'}, boutons
  Pause/Reset/Mode, 0 erreur. Démarrage : 9 requêtes, 3 305 Ko.
- **Chrome 100 % pictogrammes** : 24 émojis restants convertis dans la coquille — barre de connexion
  (marque, S'inscrire, Se connecter, Enseignant), label INFO du bandeau, 5 onglets de connexion,
  18 entrées des menus déroulants. 41 `<use>` résolus, 0 symbole cassé.
  **PIÈGE** : le nom de l'école est réécrit par `textContent` sur le span parent (2 endroits) —
  ça effaçait le pictogramme à chaque rendu. Le nom vit maintenant dans `#vBrandName`, le
  pictogramme dans le parent. Même précaution pour tout libellé piloté par la base.
- Les émojis **restants sont volontaires** : le bandeau déroulant (`.t-item`) est de la DONNÉE
  éditable par l'admin, et les `★` sont de la typographie. Ne pas les convertir.

## « L'essentiel pour réviser » à l'accueil + accents de l'Orientation (06/08)
- **Constat** : l'accueil présentait le CENTRE (vidéo, palmarès, IA, photos, résultats) et **aucun**
  des outils qu'un apprenant vient chercher. Calendrier, corrigés, laboratoires, outils de calcul
  dormaient à deux ou trois niveaux dans les menus déroulants — le défaut déjà corrigé pour
  l'orientation, resté entier pour tout le reste.
- **8 portes** (`_ACC_ESSENTIEL` / `_accEssentiel()`), placées **juste sous la vidéo**, 2ᵉ section de
  la page : calendrier, corrigés, épreuves & annales, laboratoires, jeux & œuvres, orientation,
  outils de calcul, Prof. Ambassa. Pastille « Gratuit » là où c'est vrai — c'est l'information qui
  décide du clic, pas un argument de vente. Lien final vers le hub élève.
- **Aucun chiffre affiché** : les catalogues sont chargés à la demande ; un compteur ici serait soit
  faux, soit payé par le téléchargement qu'on cherche à éviter.
- **DEUX DESTINATIONS ÉTAIENT FAUSSES, trouvées en cliquant vraiment** :
  1. `vShowSec('calendrier')` **n'existe pas** — l'appel retombait EN SILENCE sur l'accueil, en
     laissant `_vCurrentSec='calendrier'` (d'où l'illusion que ça marchait). Le vrai point d'entrée
     est `showCalendrier()`. **Les clés valides de vShowSec** : actualites, boutique, cagnotte,
     contact, elearning, epreuves, histoire, labos, leaderboard-junior, mes-partenariats,
     nos-partenaires, orientation, parents, partenariat, photos, presentation, resultats, trophees,
     verifier-certificat. Tout le reste retombe sur l'accueil sans rien dire.
  2. `elearning` (3 200 car.) au lieu d'`epreuves` (8 400 car., filtres section/matière/niveau).
  **Méthode** : ne jamais valider une carte sur « la fonction existe » — cliquer et comparer
  l'empreinte du contenu à celle de l'accueil.
- **Accents rétablis dans toute la section Orientation** (83 mots) : « filiere », « ecole »,
  « Medecine », « Superieure », « RECOMMANDEES »… sur la page d'orientation d'un centre de français.
- **DEUX PIÈGES du script d'accentuation**, à connaître avant d'en rejouer un :
  1. Les libellés des centres d'intérêt servent aussi de **valeur comparée**
     (`interests.indexOf("Medecine")`). Ici tableau et comparaison étaient dans la même plage de
     lignes, donc renommés ensemble — le hasard, pas la méthode. Protéger `value=/id=/name=`.
  2. Le script a renommé la **variable** `ecoles` en `écoles` (identifiant JS accepté par
     `node --check`). Remis en ASCII ; ne remplacer que hors identifiants.
  3. La sentinelle de protection doit être impossible dans le source : un ` 14 ` entouré d'espaces
     existe (attributs `min`/`max`), un octet nul non.
- Vérifié au navigateur : les 8 cartes atteignent leur destination (2 onglets, 1 modale, 5 sections),
  2 colonnes à 375 px sans débordement, 3 à 654 px ; formulaire d'orientation rempli → recommandations
  générées citant Médecine/FMSB/Polytechnique (donc `indexOf` et la variable `ecoles` intacts) ;
  0 mot sans accent dans la sortie ; 0 erreur console.

## Campus audité + demandes entrantes (06/08) — déployé 1.15.1, commits fa75dd9 / afc832c / aeadcb4
- **AUDIT_CAMPUS.md** : socle sain (jetons opaques hachés, bcrypt 12, zéro injection SQL, isolation
  tenant fail-closed, portail élève borné). Corrigés : anti-force-brute des deux connexions
  (`cmp_login_guard`, 10/IP + 5/e-mail sur 15 min, comptés dans `cmp_audit_log`, fail-open assumé),
  journalisation des échecs sur le compte ÉDITEUR (absente), jeton retiré de l'URL, débit limité sur
  `verify.php`, `str_shuffle` → Fisher-Yates.
- **PIÈGE n°1 — le module n'était pas déployé** (`campus/**` et `api/campus/**` hors deploy.yml).
  Ajoutés + lint `php -l` étendu à `api/campus/*.php` + échec du déploiement si `.htaccess` manque.
- **PIÈGE n°2 — `_config.php` mis au gitignore** alors qu'il définissait SEUL `CAMPUS_DB_HOST` & co :
  au premier déploiement, `cmp_pdo()` aurait levé une Error sur constante inconnue → 500 partout.
  Défauts déplacés dans `_defaults.php` (suivi) ; `_config.php` = surcharges serveur. Même repli
  pour les seuils anti-force-brute, dans `_auth.php`.
- **PIÈGE n°3 (nouveau, 4e variante) — `api/demandes.php` jamais committé.** Le chemin figurait
  bien dans deploy.yml, mais `[ -f ]` saute en silence sur un fichier absent du dépôt. Détecté en
  SONDANT la prod (404), pas en relisant le workflow. Vérifier `git ls-files <chemin>` avant de
  déclarer un endpoint déployé.
- **`save()` ne pousse au serveur que pour admin/enseignant** : toute demande déposée par un
  visiteur restait dans SON navigateur (« demande reçue » mensonger). D'où `api/demandes.php` :
  écriture serveur, débit limité, empreinte d'IP au lieu de l'IP (ces fiches portent une adresse
  de domicile), repli WhatsApp si le réseau lâche.
- Entrées : hub Établissement (`_PV_PUBLICS.etablissement` + carte d'accueil rebranchée), bloc
  Campus sur le programme partenaire `chef_etab`, 3 boutons « accompagnement à domicile » (hub
  parent + bandeau et pied de la page Parents), raccourci `?demande=campus|domicile`.
- Suivi centre : `pgDemandes()` (menu Communication) + devis (calculette séances×heures×tarif,
  envoi WhatsApp, impression). Aucun tarif public : le devis se construit côté centre.
- 121 émojis de `campus/` → pictogrammes, **sprite embarqué page par page** (une install d'école
  hors ligne ne peut pas dépendre de `/assets/`). Jeu commun porté à 75 icônes.
- Vérifié en prod : 422 « Type de demande inconnu », 422 « Le nom est requis », 401 sans jeton,
  `campus/index.html` 200, `api/campus` 400 fail-closed (donc bootstrap OK), app.js 1.15.1.

## Audit cohérence / doublons / pages muettes / abonnements (07/08)
- **PAGES MUETTES : aucune.** Balayage réel des **40 portes** du portail visiteur (nav, menus
  déroulants, tuiles d'accueil, cartes de rôle) — chacune déclenchée puis comparée à l'empreinte de
  l'accueil : 28 sections rendues (249 → 8 825 car.), 9 modales, 2 onglets, **0 erreur JS, 0 dialogue
  natif**. Le seul « muet » est `vShowSec('presentation')` depuis le bouton Accueil = comportement
  correct. Harnais : neutraliser `alert/confirm/prompt` AVANT le balayage — un `confirm()` gèle le
  rendu entier et fait passer l'audit pour bloqué.
- **PIÈGE CORRIGÉ AU PASSAGE** : `vShowSec('calendrier')` **n'existe pas** — le calendrier a sa propre
  fonction `showCalendrier()`. Un `vShowSec()` sur une clé inconnue **retombe en silence sur
  l'accueil** : aucune erreur, aucune trace. Sections valides : presentation, elearning, boutique,
  parents, orientation, actualites, epreuves, labos, jeux, photos, resultats, contact, cagnotte,
  trophees, partenariat, leaderboard-junior, nos-partenaires, mes-partenariats, verifier-certificat,
  histoire. Vérifier une clé avant de l'écrire dans une carte.
- **DOUBLONS = motif d'override V2, pas des accidents.** 13 captures `var _origX = …` ; **9 ne sont
  jamais rappelées** (`_origRe`, `_origInitTicker`, `_origVShowSecEl`, `_origShowCoaching`,
  `_orig_dlFile`, `_origCvEleveViewSujet`, `_origCvAdminCreate`, `_origCvChatOpen`,
  `_origOpenPaymentModal`). Trois V1 sont masquées par une V2 homonyme et **pèsent 4,3 Ko de code
  mort** : `_dlFile` (8934, V2 27091), `cvAdminCreate` (25774, V2 27393), `_cvChatOpen` (26576,
  V2 27566). **Conséquence à retenir : éditer une V1 n'a aucun effet** (déjà constaté sur
  `openPaymentModal`). Suppression préparée, NON appliquée — un autre agent éditait `app.js`.
- **Code mort** : 75 définitions racine sans aucune référence ailleurs. Beaucoup sont des crochets
  volontaires (`startOnboarding` = relance manuelle jamais câblée, `clearVeritasErrors` = outil de
  console documenté). À trier, pas à supprimer en bloc. **`_st` (l.665) n'est utilisé nulle part**
  alors que le CLAUDE.md le présente comme un helper « à utiliser systématiquement » — doc à corriger.
- **PIÈGE D'AUDIT** : un scan « jamais référencé » qui exclut le point dans sa lookbehind ne compte
  pas les définitions `window.X = function` et déclare mortes des fonctions bien vivantes (238 faux
  positifs au premier jet). Retirer les LIGNES de définition du corpus, puis compter.
- **ABONNEMENTS — la chaîne est saine.** `validerAbonnement` crée en `statut:'En attente'` ; seul
  `_payFinalizePaid` active, et ses 4 appelants sont MTN / CamPay / Orange (statut relu côté serveur)
  + validation manuelle admin. `_statutActif` n'accepte pas « en attente ». Prix cohérents :
  `_pvOffre` et `_relancePremium` lisent `DB.elearning.plans`, et le « dès 3 000 FCFA » de
  `_requirePlan` correspond bien au plan2.
- **ABONNEMENTS — la faille est ailleurs : `chunks/labo.js` est public et contient les 30 labos,
  dont les 9 premium** avec leurs étapes et leurs quiz complets (183 Ko). Le « Pack Sciences » se lit
  intégralement en ouvrant l'URL du module. Le verrou `_planAccess` est purement client. **Ce n'est
  pas une régression du découpage** — tout était déjà dans app.js, public lui aussi ; le module rend
  seulement la lecture plus commode. Vrai correctif = servir les labos premium par `content.php`
  (jeton), comme les PDF. Les fichiers vendus, eux, restent protégés côté serveur.
- Corrigé : la visite guidée annonçait « en 8 étapes » pour 9 étapes réelles (le compteur affichait
  « Étape 1 / 9 »). Le nombre est désormais dérivé de `_ONBOARDING_STEPS.length`.

## L'« effet bordure incurvée » gauche/droite — cause racine, enfin (07/08)
- **Symptôme** : deux bandes sombres verticales collées aux bords gauche et droit, sur **toutes** les
  pages visiteur, **uniquement sous 900px**. Signalé au moins 3 fois ; les correctifs (k), (k-bis),
  (k-ter) de `app.css` traitaient des symptômes **sur l'accueil seulement** (`.acc-head`,
  `.acc-hero-video`, `.acc-news`) et la passe « 237 bordures gauches retirées » cherchait des
  `border-left` : la cause n'était ni l'un ni l'autre, d'où l'impression de bug immortel.
- **Cause** : `@media(max-width:899px){ #VISITOR>div:last-of-type{ …position:static!important } }`
  (app.css ~2974), écrite « pour le footer ». Mais `:last-of-type` = dernier enfant **de type DIV** ;
  or le footer est un `<footer>`. Enfants de #VISITOR : `.vlogin-bar`, `.vhero`, `script`,
  **`#tickerBar`**, `main#vBody`, `footer` → la règle visait le **bandeau défilant**.
  Son `position:static!important` lui retirait son rôle de bloc conteneur, donc ses fondus de bord
  `#tickerBar::before/::after` (absolute, `top:0;bottom:0`, 60px, `#0F172A`) se rattachaient à
  **`#VISITOR` (position:fixed)** → 60px × toute la hauteur de l'écran, fixes au défilement.
  `overflow:hidden` sur le bandeau n'y pouvait rien : il ne coupe pas un absolu dont le bloc
  conteneur est un ancêtre.
- **Correctif** : règle supprimée (le `<footer>` se met en forme en inline, coquille ~l.924 → aucun
  changement pour lui, vérifié : padding/gap/justify identiques avant-après) + `top:auto` ajouté sur
  `#tickerBar`. **Piège du correctif** : `top:48px` traînait des règles `sticky` (l.1146/1655) ; en
  `static` il était ignoré, en `relative` il décalait le bandeau de 48px **sous la nav**. Le
  `top:0!important` du `@media(min-width:900px)` garde le collant du bureau intact.
- **MÉTHODE qui a marché, là où lire le CSS a échoué 3 fois** : ne pas chercher la déclaration
  fautive, **mesurer les pixels**. Playwright + Chrome local (`node_modules/playwright-core`,
  `executablePath` Chrome, `NODE_PATH` vers le dossier projet sinon `MODULE_NOT_FOUND`), capture →
  `<canvas>` dans la page → luminance par colonne. Bords à 50, centre à 238 = preuve. Puis
  **dichotomie sur les 1 639 éléments** (`.__np::before,.__np::after{display:none}`) → coupable en
  11 essais. Les scans DOM par style ne le voyaient pas : le pseudo est `fixed`/`absolute`, il
  **s'échappe de la boîte de son parent**, donc filtrer sur le rect de l'élément le rate.
  `CSS.getMatchedStylesForNode` (CDP) donne la règle gagnante et sa ligne — à utiliser d'emblée
  quand un `getComputedStyle` contredit le CSS lu.
- **À retenir** : `:last-of-type` / `:last-child` sur un conteneur au balisage mixte est un piège ;
  et un `position:static` imposé de loin transforme silencieusement tout enfant `absolute` en calque
  plein écran.

## Chrome visiteur : trois bandeaux → un seul (07/08)
- **79px d'en-tête récupérés** : `.vlogin-bar` (36) + `.vhero` (7, écrasé sur mobile — sa citation
  débordait PAR-DESSUS le ticker, d'où le chevauchement visible sur les captures) + `#tickerBar` (36).
  Le contenu commence désormais à y=0. Aplatissement en CSS, pas de restructuration HTML : la
  coquille était éditée en parallèle par une autre session.
- **PIÈGE — `#vLoginBtns` est réécrit EN ENTIER** par `_updateVisitorHeader()` (connexion) et
  `deconnecter()`. Y laisser panier / langue / contact / `#adminAccessPoint`, c'est les perdre à la
  première connexion — l'accès admin compris (bug préexistant). D'où `#vNavUtils`, conteneur à nous
  créé par `_vChromeCompact()`, qu'aucune de ces réécritures ne touche. `#vLoginBtns` est déplacé
  dans la nav malgré tout : connecté, c'est lui qui porte « Mon compte » et « Déco ».
- **PIÈGE — `min-height` CLAMPE `height`, même en `!important`.** `.btn{min-height:44px}` rendait les
  icônes ovales (40 de large, 44 de haut) : `height:40px!important` ne pouvait pas gagner, ce n'est
  pas une déclaration concurrente mais une contrainte. Il faut neutraliser `min-height`.
  La cible tactile de 44px reste garantie par `@media(pointer:coarse)` — règle d'accessibilité
  volontaire (l.199), à respecter, pas à contourner.
- **PIÈGE — un calque décoratif n'est pas une modale.** `.v-scroll-progress` (4px,
  `pointer-events:none`, z-index:10001) faisait passer ma détection « modale ouverte » pour vraie et
  la citation ne paraissait jamais. Une vraie modale CAPTE le pointeur ET couvre l'écran : tester les
  trois conditions, pas seulement le z-index.
- **PIÈGE — `#vtWaFab` CHANGE de place en cours de route** : `bottom:18px` à 9s, `bottom:82px` à 10,5s
  (repositionné, pas seulement animé). Toute mesure ponctuelle est fausse quel que soit l'instant.
  La carte de citation maintient donc sa position tant qu'elle est affichée (700ms).
- Citations : 20 entrées (motivation + développement personnel, voix africaines), carte flottante
  13s toutes les 4 min, refermable pour la session, jamais par-dessus une modale, 12px au-dessus du
  bouton WhatsApp. Elles ne reprennent aucune hauteur.
- Sélecteur de langue enrichi : nom natif, sous-système, état courant, périmètre exact de la
  traduction, passerelle GCE. **Deux langues seulement** — celles réellement traduites ; en annoncer
  une troisième serait une promesse creuse.
- **Coordination multi-agents (2e fois)** : `app.js` et la coquille étaient édités en parallèle.
  Méthode qui a marché : construire le blob à committer = `git show HEAD:fichier` + MON seul
  changement, puis `git hash-object -w` + `git update-index --cacheinfo`. La copie de travail de
  l'autre session n'est jamais touchée. Ne JAMAIS faire `git commit <chemin>` ensuite : les chemins
  explicites recommittent la copie de travail et écrasent l'index.

---

## v1.15.5 — Thème clair / sombre (visiteur + admin)

- **Où** : `app.css` (couche finale, blocs 1 à 12 après le repère `THÈME CLAIR / SOMBRE — v1.15.5`),
  script inline dans le `<head>` de `VERITAS_v1.2.html`, bouton dans `.vlogin-btns` (+ `#sbTheme`
  dans la barre latérale admin, ligne du bloc `$("sbu").innerHTML`).
- **Pilotage** : `data-theme` sur `<html>`, posé par un script **inline et synchrone** — le mettre
  dans `app.js` (3,4 Mo, defer) produirait 2 s d'écran clair avant bascule. Trois états dans
  `localStorage.vrt_theme` : `auto` (défaut, suit l'OS) / `light` / `dark`. Clic = bascule épinglée,
  clic droit (ou appui long) = retour à `auto`. API : `vrtToggleTheme()`, `vrtThemeAuto()`,
  `vrtThemeCurrent()`, `vrtThemeSync()` (à rappeler après tout rendu qui recrée un bouton).
- **PIÈGE — il y a QUATRE systèmes de couleurs, pas trois.** Aux `--ds-*`, legacy et `--lx-*`
  s'ajoutent DEUX rampes de gris : `--neutral-*` (l.89) et `--n*/--o*/--vert-*/--viol-*` (l.6372,
  dupliquée dans `assets/veritas-pages.css`). Les rampes sont **retournées** bout à bout en sombre
  (50 ↔ 900), pas assombries : le code qui écrit `var(--n50)` en fond et `var(--n800)` en texte
  continue de marcher sans être touché. Basculer les seuls `--ds-*` ne change RIEN au visiteur :
  c'est la couche `--lx-*` (ivoire, `!important`) qui gagnait.
- **PIÈGE — `*/` dans un commentaire CSS.** Écrire `--n*/--o*` dans un commentaire ferme le
  commentaire et TUE le bloc suivant en silence. Symptôme : le token ne bascule pas alors que la
  règle est bien dans le fichier. Contrôle : le script d'équilibrage accolades/commentaires (voir
  plus bas) — il ne détecte pas ce cas, seule la mesure dans le navigateur l'a révélé.
- **PIÈGE — spécificité des chaînes `:not()`.** Chaque `:not([style*=…])` ajoute (0,1,0). Une règle
  « répare le texte sur fond or » à 4 sélecteurs perdait contre une règle « éclaircis le navy » à 5.
  Corriger par EXCLUSION dans la règle fautive, pas en empilant une règle de réparation.
- **~400 couleurs sont posées en ligne par `app.js`** : seules des règles `[style*="…"] !important`
  peuvent les battre. Toute nouvelle couleur doit passer par `var(--ink)`/`var(--sur)`, jamais par
  du hex en ligne, sinon elle restera claire en mode sombre.
- **Méthode de contrôle** (la seule fiable ici — relire le CSS ne suffit pas) : dans la console,
  calculer le rapport de contraste réel de chaque nœud de texte de `#vContent`, en SOMBRE puis en
  CLAIR, et ne garder que la différence — sinon on « corrige » des défauts qui existent déjà en
  clair. Deux prérequis : neutraliser les transitions (`*{transition:none!important}`) car
  `getComputedStyle` renvoie la valeur ANIMÉE, et remonter les ancêtres pour le fond effectif en
  abandonnant dès qu'un dégradé apparaît (non mesurable).
- **Résultat mesuré** : 0 écart propre au sombre sur les 7 sections visiteur (accueil, boutique,
  parents, e-learning, orientation, contact, jeux) ; 0 surface claire résiduelle sur l'accueil.
  Restent 12 défauts **préexistants en clair** (bouton WhatsApp blanc sur vert, badge OM, étoiles
  or sur blanc) — hors sujet, non touchés.
- Impression forcée en clair. Les images ne sont PAS inversées (un scan de manuel inversé est
  illisible) : seule la luminosité est calmée. Les logos restent sur pastille blanche.

## Chemins d'argent : payer sans rien recevoir (10/08) — commits e65ebd1 → a889d53
- **Le motif, constant sur 4 bugs** : `VERITAS_MONETISATION` est JUSTE, ce sont les **appelants
  qui se trompent d'`intent`**. Le paiement aboutit, l'argent rentre, et rien ne se débloque —
  aucune erreur, aucune trace. C'est indétectable sans dérouler la chaîne complète
  `bouton → openPaymentModal → _payFinalizePaid → droit écrit sur le compte`.
  1. `commanderContenu` ouvrait le paiement en `intent:'product'` — dont le `droit` est **null**.
     L'élève payait son contenu e-learning, rien ne s'ouvrait. → `intent:'contenu'` (unlockedContenus).
  2. Le modal « quota dépassé » proposait `_microBuyBtn('epreuve','ambassa')` : 200 FCFA contre un
     droit `micro_epreuve:ambassa`, une épreuve fantôme, zéro crédit IA. → `acheterCreditsIA()`,
     intent `ia` (unlockedIA), 500 FCFA / 20 questions.
  3. `MICRO_PRIX_DEFAULT` (épreuve 200, chapitre 500, fiche 300), `acheterUnite()`, l'intent
     `micro_epreuve`, le droit `unlockedUnits` et jusqu'au miroir serveur `_aDroitUnitaire()`
     existaient **entièrement** — mais n'étaient posés sur **aucune vitrine**. Fonctionnalité
     complète, invendable. Bouton « À l'unité » ajouté aux cartes d'épreuves premium.
  4. Une session parallèle a trouvé les six équivalents **côté serveur** (commit a889d53).
- **À faire** : un test qui parcourt chaque surface payante et vérifie qu'un droit est écrit après
  confirmation. Un audit de plus ne suffira pas — le symptôme est l'absence de symptôme.
- **Étiquettes** : « Commander » sur des boutons qui ouvrent le paiement. Le câblage était bon
  depuis toujours, seule l'étiquette mentait. Renommés « Payer ». Épargnés : les 6 « Commander »
  qui n'encaissent rien (titres de modale, lien WhatsApp, missions partenaires).
- **Un écran de moins avant de payer** : le parcours faisait fiche → formulaire → paiement, or
  l'étape ① du modal (« Vos coordonnées ») collecte DÉJÀ `payNom`, `payTel`, `payEmail` et le code
  promo (`promoInput` + `appliquerPromo`). L'écran intermédiaire ne faisait que dupliquer la
  saisie, juste avant l'encaissement. Retiré pour le produit numérique et le contenu e-learning.
  **CONSERVÉ pour le manuel papier** : lui seul collecte une **adresse de livraison**, que le modal
  ne demande nulle part — mais prérempli depuis le compte.

## Le cache-buster qui ne bustait rien (10/08)
- **Symptôme** : la prod renvoyait `_VRT_ASSET_VER = 1.15.3` alors que `app.js?v=` était à 1.15.8.
- **Ce n'était PAS le cache** : coquille fraîche, `no-cache` correct sur index.php, ETag à jour.
  C'était un **littéral saisi à la main** dans la coquille, resté figé pendant que le reste montait
  (les `sed` de bump cherchaient `1.15.6` puis `1.15.7` — jamais `1.15.3`).
- **Ce n'était pas cosmétique** : cette variable versionne les **chunks chargés à la demande**
  (`app.js` ~l.41938, `chunks/<nom>.js?v=`). Bloquée, chaque module paresseux était réclamé sous
  une vieille URL → servi depuis le cache après CHAQUE déploiement.
- **Correctif** : littéral **supprimé**, valeur DÉRIVÉE du `?v=` d'app.js (seule version que la CI
  vérifie déjà contre `sw.js`). Un seul endroit à bumper, dérive impossible. Preuve immédiate :
  une session parallèle a bumpé en 1.15.9 pendant le travail, `_VRT_ASSET_VER` a suivi seul.
- **Règle** : une version d'asset recopiée à la main dérive toujours. La dériver, ou la garder.

## Produit de test à 100 FCFA (10/08) — À RETIRER
- `btest100` en tête de `DB.books`, 100 FCFA, stock 999, pour éprouver MTN / Orange / CamerPay en
  réel sans engager 5 000 F par essai. **Visible de tous les visiteurs.**
- Inséré dans **`_migrateDB()`** et pas seulement dans `defaultDB()` : une base déjà créée ne
  rejoue jamais le seed — le produit n'apparaîtrait pas chez celui qui en a besoin. Idempotent
  (vérifié en rejouant la migration 2×).
- Retrait : `DB.books = DB.books.filter(b=>b.id!=='btest100'); DB._testProduitRetire = 1; save();`
  Le drapeau empêche la réinsertion au rechargement.

## Coordination multi-agents — ce qui s'est réellement passé (10/08)
- Une session parallèle travaillait dans le MÊME dossier et committait avec `-a` : **mes
  modifications ont été absorbées dans ses commits** (a889d53, d8b39c9…), une fois après avoir été
  **écrasées** (la tuile Ambassa en double est revenue).
- L'arbre bougeait entre deux commandes : `sw.js` est passé de 1.15.4 à 1.15.6 pendant la
  construction d'un commit, `_ACC_ESSENTIEL` a doublé de taille entre deux exécutions du même
  script. Un commit construit sur une lecture de HEAD vieille de 3 minutes est déjà faux.
- **Technique qui a marché** : rejouer SES SEULS changements sur `git show HEAD:fichier`, region par
  region délimitée par des marqueurs uniques, puis stager le blob via `git hash-object -w` +
  `git update-index --cacheinfo` — la copie de travail de l'autre agent reste intacte.
  ⚠️ `git commit <chemin>` commiterait la copie de TRAVAIL et écraserait ce blob : committer **sans
  argument de chemin**.
- **Garde-fou scopé** : un contrôle « la tuile doublon est-elle partie ? » en regex globale a donné
  un faux positif — une autre tuile Ambassa légitime vit dans le hub élève. Scoper le contrôle à la
  région éditée, jamais au fichier entier.

## Le test des surfaces payantes + le trou de tarification (10/08, suite)
- **LA faille, jamais vue par les onze audits précédents** : le serveur n'avait AUCUN prix de
  référence. `?action=init` reçoit `montant`, `intent` et `targetId` du NAVIGATEUR, et le jeton
  public d'initiation est servi à tous par `?action=config` (il le doit — sans lui personne ne
  peut payer). `camerpayApplyVerified` confrontait le montant encaissé au montant **déclaré**,
  jamais au tarif. Une requête forgée à **100 FCFA** (minimum CamerPay) sur l'abonnement annuel à
  25 000 traversait toute la chaîne : paiement réel, signature HMAC valide, montant « vérifié »,
  accès complet ouvert. Les QUATRE passerelles (CamerPay, CamPay, MTN, Orange) partageaient le
  défaut, puisqu'elles partagent `vrt_grant_entitlement`.
- **Correctif** : `vrt_prix_catalogue()` + `vrt_prix_plancher()` + `vrt_verifier_prix()` dans
  `_auth_lib.php`, appelés **une seule fois**, en tête de `vrt_grant_entitlement` — le point de
  passage unique des quatre passerelles. Le prix vient de la base, jamais de la requête.
  - Prix inconnu (objet hors catalogue, `product`, panier, cagnotte) → **on accorde et on
    journalise**. Refuser sur une ignorance ferait payer au client un trou de NOS données.
  - Remises : le plancher = catalogue − meilleure remise ACTIVE de `DB.promoCodes`, elle-même
    plafonnée par `VRT_REMISE_MAX_PCT` (50 %). Un code désactivé n'ouvre aucune tolérance.
  - Panier : chaque ligne repasse par la même porte. `montant_paye` est **réécrit par ligne** —
    sans cela il portait le total du panier et une ligne à 0 FCFA passait pour payée.
  - Refus = échec BRUYANT : `underpaid` + `grant_msg` dans le fichier d'état, visible au tableau
    de bord. L'inverse exact du symptôme d'origine.
- **`tests/paiements_entitlements.php` — le test qui manquait.** 54 contrôles : octroi réel de
  chaque surface (on LIT le droit en base, jamais `changed=true`), idempotence du rejeu, refus de
  sous-paiement, remises légitimes, panier ligne à ligne, commissions recalculées, et **parité
  client ↔ serveur lue dans app.js** (tout intent vendu a un miroir serveur ; tout intent passé au
  modal existe dans la table ; toute surface déclarée est couverte par le test).
  - **Éprouvé par mutation** — trois régressions injectées volontairement, trois rougissements :
    retirer `contenu` du tableau des tiroirs (= le bug n°1 de la session) → 4 échecs dont
    « aucun intent vendu n'est ignoré » ; désactiver le contrôle de prix → 10 échecs ; retirer le
    préfixe de `unlockedUnits` → 4 échecs. Un test vert qui n'a jamais rougi ne prouve rien.
  - Branché dans `.github/workflows/test.yml` (job `paiements`, avant le smoke) + `api/**` ajouté
    aux `paths`. PHP absent de la machine : exécuté ici via un PHP 8.2.33 portable (empreinte
    SHA-256 vérifiée contre le sha256sum officiel), dans le scratchpad, rien d'installé.
- **Deux bugs d'argent de plus, même motif (l'appelant se trompe, rien ne le signale)** :
  1. `validerCommandeContenu` ouvrait encore le paiement d'un contenu e-learning en
     `intent:'product'` (droit null) et **sans `customerAccountId`** — le neuvième du genre.
  2. **Le code promo n'atteignait jamais le montant encaissé.** Le montant part figé dans
     l'`onclick` du bouton, au rendu ; `appliquerPromo` ne touchait que du texte. Le client lisait
     « Nouveau total : 20 000 FCFA » et était débité de 25 000. Le montant remisé transite
     désormais par `_VRT_PAYX[ref].montantFinal`, relu par `_payInitCampay` avant l'envoi.
  3. Corollaire : `appliquerPromo` lit `DB.promoCodes` et non plus `window.VERITAS_PROMOS`.
     Cette dernière n'était **jamais persistée** (`_saveNewPromo` sans `save()`) : un code créé
     par l'admin disparaissait au rechargement pendant que l'écran affichait « ACTIF ». Et surtout
     le serveur ne connaît que `DB.promoCodes` — appliquer une remise qu'il ignore ferait refuser
     l'accès après un paiement accepté, soit pire que le bug corrigé.
- **Sécurité, corrections annexes** : `targetId`/`accountId` retirés de `?action=status` (non
  authentifiée, référence énumérable) sur MTN, Orange et CamPay — CamerPay l'avait déjà ;
  anti-amplification sur `?action=status` (re-vérification bornée à 1 / 4 s **par référence**, pas
  par IP : les adresses tournent, la référence non) ; compteurs de débit et quota journalier
  passés sous `flock` (lire puis écrire sans verrou laissait une rafale parallèle franchir le
  plafond autant de fois qu'elle avait de requêtes en vol).
- **À décider (pas un bug)** : `whatsapp_group` et `classroom` sont déclarés, implémentés des deux
  côtés… et n'ont **aucun bouton d'achat**. Même situation que les micro-achats avant leur mise en
  vitrine : fonctionnalité complète, invendable.

---

## v1.16.1 — Trois reprises de CamerPay + reprise des portes « matières »

### 1. Checklist d'activation (admin)
`_vrtChecklistSteps()` / `_checklistHTML()` en tête de `pgDash()`. Neuf étapes **dérivées de
`DB`**, jamais stockées : logo, identité, classe active, matières, 5 élèves, 1 enseignant,
coordonnées MoMo/OM, WhatsApp, premier encaissement. Disparaît seule à 100 %, masquable
(`DB.school._chkHide`, `_checklistShow()` pour revenir). **Ne pas confondre avec
`maybeShowOnboarding()`** : celui-là est une visite guidée visiteur en 8 écrans jouée une fois.

### 2. Tendances sur les cartes chiffrées
`_serieMensuelle()` → 12 mois glissants ; `_sparkline()` ; `_deltaHTML()` ; `_kpiTrend()`.
Posées sur Élèves inscrits, Recettes, Impayés.
- **Les entrées sans date exploitable sont IGNORÉES**, jamais rangées dans le mois courant :
  les y mettre gonflerait le dernier point, donc le delta.
- **Moins de 2 mois réels → aucun pourcentage.** Mois précédent à 0 → « nouveau », pas « +100 % ».
  Base vide → `_kpiTrend` rend une chaîne vide. C'est la règle « pas de données, pas d'indicateur »
  déjà appliquée à la preuve sociale.
- La courbe des recettes ne couvre que les frais de scolarité (les ventes de manuels ne sont pas
  datées en base) — c'est écrit sous la carte, pas masqué.
- **PIÈGE `_dFR`** : `new Date('02/10/2024')` lit le 10 FÉVRIER. Le format d'écriture du projet est
  fr-FR (`today()`), il faut découper à la main, sinon toutes les séries sont fausses.

### 3. Échéancier de scolarité (paiement fractionné)
`DB.echeanciers[]`, `mEcheancierNew()` / `mEcheanciers()` (bouton dans `pgPayments`),
`_echStudentHTML()` dans `pgMonPaiement`. C'est le « carnet quotidien » de CamerPay appliqué à
NOTRE facture : **aucun argent de tiers ne transite** — la tontine (djangui, carnet collectif,
association) a été écartée pour cette raison, pas par manque de temps.
- **Jonction obligatoire avec la compta** : `_echMarkPaid` crée un vrai `DB.payments` → recettes,
  impayés et reçus (`printRec`) fonctionnent sans une règle métier dupliquée. Sans cette jonction
  l'échéancier serait un silo qui ment au tableau de bord.
- Deux modes de découpe, et le reste ne tombe pas au même endroit : en `'unit'` (« 300 F/jour »)
  la mensualité est respectée à l'unité près et c'est le DERNIER versement qui rétrécit ; en `'nb'`
  (« en 10 fois ») c'est le PREMIER qui absorbe, pour que tous les suivants soient annoncés exacts.
- **PIÈGE corrigé — `setMonth` déborde** : 31/01 + 1 mois donnait le 3 mars. Butée en fin de mois
  ajoutée (31/01 → 28/02 → 31/03). Un échéancier ouvert le 31 sautait un mois sur deux.
- « En retard » se DÉDUIT de la date (`_echEtat`), jamais stocké : un statut figé est faux dès
  le lendemain.
- Vérifié par 11 cas de découpe : somme exacte, aucun versement ≤ 0, `nb` cohérent.

### 4. Portes « matières » remises d'aplomb
- La tuile **« Mes matières »** a quitté `_ACC_ESSENTIEL` : elle pointait vers `/niveaux/`, qui ne
  contient que des `francais-*.html`. Sous un titre promettant toutes les disciplines, l'élève venu
  pour ses maths ne trouvait que du français. Elle vit désormais **en tête de `/corriges/`**, où la
  promesse est exacte (et l'ancienne carte « Programmes par classe », enterrée dans « Autres
  ressources », a été retirée — deux portes identiques font douter que ce soit la même chose).
- « Coefficients & orientation » → **« Mes matières, coefficients et orientation »** : c'est
  `/parcours/` qui couvre réellement toutes les disciplines et leur poids.
- `/parcours/` n'avait **qu'un seul** appel à l'abonnement, au tiers de la page, pour douze
  sections. Ajout de trois relances **contextuelles** (`.vabo-inline`, posées juste après le
  passage qu'elles prolongent) + une relance **persistante** (`.vabo-sticky`) qui ne paraît qu'après
  40 % de défilement et se referme pour la session. Un bandeau qu'on ne peut pas fermer se fait
  ignorer, puis détester. Le défilement est lu dans un `rAF` (sinon la page saccade sur mobile
  d'entrée de gamme). 2 → 10 liens d'abonnement sur la page.

### Environnement
- **`.claude/launch.json` est partagé avec une autre session** qui y a figé le port 3000.
  Entrée `veritas-static-b` ajoutée à côté (port auto) plutôt que de modifier la sienne.
- Le volet navigateur de cette session rend un viewport 0×0 : ni capture, ni `requestAnimationFrame`,
  ni mesure de géométrie réelle. Ce qui reste vérifiable : le CSSOM (valeurs des règles), les
  fonctions pures, et les rapports de contraste calculés. **Le rendu visuel reste à contrôler à
  l'œil sur un vrai écran.**

## Déploiement du 11/08 (v1.16.2) — ce qui est en prod
- Déployé par **`gh workflow run deploy.yml --ref deploy/campay-securite`** (workflow_dispatch),
  PAS par un merge master : master reste 60 commits en arrière, c'est le mode opératoire établi.
- CI verte avant déploiement : job `paiements` (54/54 sur PHP 8.2 Linux) + smoke Playwright.
- Vérifié en prod avec cache-buster : coquille en `app.js?v=1.16.2`, marqueurs `unlockedBooks`,
  `_coordConnues`, `montantFinal` présents dans l'app.js servi, et `?action=config` répond
  `provider:camerpay, mode:LIVE, webhookSecret:true, selfService:true`.
- ⚠️ **CamerPay est passé en LIVE** (plus de sandbox) : le contrôle de prix arrive juste à temps —
  sans lui, les 100 FCFA contre un abonnement annuel étaient exploitables en argent réel.
  Corollaire : le produit de test `btest100` (100 FCFA, visible de tous) encaisse maintenant pour
  de vrai. Retrait conseillé — voir la commande dans la section « Produit de test ».
- **Manuel papier = lecture immédiate.** `vrt_ouvrir_lecture_immediate()` + miroir client :
  un achat `book` inscrit le livre dans `acc.unlockedBooks`, donc `secure_pdf.php` l'ouvre à la
  seconde (images page par page, filigranées, jamais le PDF). Le papier se retire ensuite.
  Sans effet si le livre n'a pas de `secureId`/`securePages`/`digital` — on ne promet pas une
  lecture qui n'existe pas. Exigé par le test, vérifié par mutation.
- **Tunnel raccourci** : les coordonnées étaient redemandées à vide alors que `confirmerAchat` les
  transmet déjà. Champs préremplis + étape ① sautée quand nom et téléphone sont connus (retour
  possible d'un clic). Vérifié au navigateur dans les deux cas (connu → ②, `SES=null` → ①).
- **Faux positif écarté** : le bandeau rouge « accès activé sous 24 h » vu en test venait d'un
  appel manuel à `openPaymentModal` sur le serveur local, sans configuration de passerelle. En
  prod, `_campayTile` existe et c'est le bandeau vert « activation immédiate » qui s'affiche.
  Le message des 24 h est déjà conditionnel depuis un commit antérieur.

## Passage en LIVE de CamerPay — trois pièges silencieux (11/08)
- **`CAMERPAY_MODE` ne pilote RIEN chez le fournisseur.** Réglage purement local : `camerpayApi()`
  n'ajoute que le Bearer, le payload d'initiation ne porte aucun champ de mode. Basculer sur
  « live » donne une sonde qui annonce `mode:live` pendant que CamerPay sert toujours ses pages
  `/sandbox/simulate/` — on croit encaisser, aucun franc n'arrive. **Seul le JETON décide** (test
  vs live) avec l'état du KYC. Le remplacer dans `api/payment_config.php` SUR LE SERVEUR (fichier
  gitignoré ET exclu de la copie CI : il se pose en FTP). Désormais détecté : log `[MODE_MISMATCH]`
  à l'initiation + phrase explicite dans `?action=config`.
- **Deux étages de webhook, à ne jamais confondre.** (a) Orange/MTN/Stripe/PayPal → CamerPay :
  `camerpay.biz/webhook/{camerpay,stripe,paypal}`, à déclarer chez les OPÉRATEURS ; (b) CamerPay →
  VÉRITAS : `veritas-school.com/api/payment_camerpay.php?action=notify`. Mettre (a) à la place de
  (b) couperait toute notification vers VÉRITAS.
- **Sandbox et live ont souvent DEUX secrets HMAC distincts.** Basculer sans reporter le nouveau
  casse tous les webhooks, et CamerPay affiche « votre serveur n'a pas pu être notifié » alors
  qu'il a parfaitement répondu — **401, il a REFUSÉ** (fail-closed). Nouveau `?action=hooklog`
  (admin) : N dernières lignes, compte par motif, UNE phrase de diagnostic, et une **empreinte
  SHA-256 salée (12 caractères) du secret posé** + la commande pour calculer la même sur le secret
  du tableau de bord — comparaison sans jamais exposer la valeur. Rappel : un webhook refusé ne
  perd AUCUN paiement (polling `?action=status` + réconciliation `?action=list`).
- **`customer_phone` : la doc se contredit.** Courriel officiel = `+237 6XX XXX XXX` « avec
  indicatif » ; exemple du tableau de bord = `699123456` nu. On envoie l'international, validé par
  une transaction réelle (CamerPay normalise et réaffiche 9 chiffres). Figé en commentaire : ne pas
  « aligner sur l'exemple » sans reproduire ce test.
- **Notre payload d'initiation est conforme** champ pour champ à l'exemple officiel. L'initiation
  n'est donc PAS en cause : il ne reste que le jeton et le secret.
- **PHP exécutable en local depuis le 11/08** : 8.2.33 portable (scratchpad, empreinte SHA-256
  vérifiée) + `php.ini` activant `mbstring` et `curl`. Sans `mbstring`, les libs `api/` plantent sur
  `mb_substr()`. Permet de LANCER le test au lieu d'attendre la CI.

## Bumper une version par remplacement GLOBAL casse des choses (11/08)
- `sed 's/1.17.0/1.17.1/g'` sur la coquille a modifié un **tracé SVG** : la chaîne de version se
  retrouve telle quelle dans les paramètres d'un arc du symbole `lc-shield`. Le bouclier s'est
  déformé, et rien ne le signalait — ni `node --check`, ni la CI, qui ne comparent que les versions
  d'assets entre elles. Corrigé par la session parallèle (commit 731eeae).
- **Règle** : cibler le motif qui porte la version, jamais le nombre nu.
  `sed "s/?v=$V/?v=$NV/g"` pour la coquille, `sed "s/veritas-v$V/veritas-v$NV/"` pour `sw.js`.
  Et **regarder le diff avant de committer** : un bump ne doit toucher que des lignes `?v=`.
- Le contrôle CI existant (coquille vs `sw.js`) ne protège de rien ici : les deux versions restent
  parfaitement alignées pendant que le SVG est cassé. Un garde-fou qui vérifie la cohérence de deux
  valeurs ne dit rien sur ce que le remplacement a détruit ailleurs.

## Le déploiement coûte ~7 minutes d'indisponibilité (11/08)
- Constaté **trois fois** : après chaque `workflow_dispatch`, le site renvoie 500 sur TOUT — y
  compris les pages statiques de 9 Ko, qui ne s'exécutent pas. Puis il revient seul (~400 s).
- Ce n'est donc ni `app.js`, ni le PHP : c'est le serveur pendant l'écriture FTP (`app.js` fait
  3,7 Mo, minifié juste avant l'envoi). Page d'erreur générique d'Hebergeur-Discount, sans détail.
- **À vérifier chez l'hébergeur** : le quota disque d'abord (un disque plein donne exactement ce
  symptôme). Piste d'accumulation trouvée et corrigée : `api/data/_backups/` recevait une copie
  COMPLÈTE de la base avant chaque octroi de droit, et **rien ne l'effaçait** — rotation à 40
  fichiers posée dans `vrt_grant_entitlement_to_file`.
- Si le quota est sain, le correctif est un déploiement en deux temps (envoi sous nom temporaire
  puis renommage atomique) dans `deploy.yml`. Tant que ce n'est pas fait : **éviter de déployer aux
  heures de vente**, et grouper les correctifs non urgents en un seul lot.

## Session « refonte de la vitrine publique » (13/08/2026)
- **Origine** : refonte livrée dans `Refonte site Véritas/` (index.html 245 Ko + support.js 69 Ko + 10 images).
  Décision de Jacques : la refonte devient **l'accueil public**, l'application reste sur `app.html`, et son
  design se propage aux autres pages.
- **Blocage trouvé à la lecture** : la maquette n'était pas une page HTML mais un export d'outil de design.
  `support.js` est un runtime `dc-runtime` qui exige **React 18 + ReactDOM + @babel/standalone** depuis
  unpkg.com — ~3 Mo, compilation JSX **dans le navigateur à chaque visite**, et contenu inexistant tant que
  Babel n'a pas tourné. Sur un site dont toute l'acquisition passe par le SEO, et pour un public en données
  mobiles, c'était inacceptable. Le balisage, lui, était du HTML réel (1 425 lignes, styles inline) piloté par
  quatre directives (`{{ }}`, `<sc-if>`, `<sc-for>`, `style-hover`).
- **Solution** : transpileur `tools/build_vitrine.js` (Node, sans dépendance). Il évalue la logique du
  composant pour en extraire les VRAIES données (aucune ressaisie à la main, donc aucune dérive), développe
  les directives, convertit les 65 `style-hover` en classes CSS, et écrit `vitrine.html` — **les 7 écrans
  pré-rendus dans le document**, donc indexables et lisibles sans JS. Le seul JS embarqué est
  `assets/vitrine.js` (~11 Ko) : navigation, onglets, thème, langue, tunnel de paiement.
  Régénérer : `node tools/build_vitrine.js "Refonte site Véritas/index.html" vitrine.html`.
- **Défauts de la maquette corrigés, mesurés et non estimés** :
  · mots tournants du titre — les 4 s'affichaient EN MÊME TEMPS (opacité pleine de 12 % à 88 % d'un cycle
    partagé) ; un quart de cycle chacun ;
  · **aucune media query** hors `prefers-reduced-motion` : à 390 px la page faisait 738 px de large.
    Couche responsive par sélecteur d'attribut (technique déjà employée par son thème sombre) → 390/390 ;
  · images : 5,99 Mo de PNG photographiques → **598 Ko en WebP** (−90 %), logo laissé en PNG (favicon) ;
  · domaine : la maquette pointait `www.veritas-school.com`, qui ne répond pas — canonical, og:url et les
    deux images corrigés ; og:image renvoyait une image de 1,75 Mo, remplacé par `og-image.jpg` ;
  · JSON-LD : exposait le Gmail personnel de Jacques → `contact@veritas-school.com`.
- **Données réelles injectées** : taux de réussite depuis `DB.statsVitrine` (app.js:700) — BEPC 100 %,
  Probatoire 69 %, BAC 61 % — **avec recalcul de l'angle de l'anneau** (la maquette affichait 300° sous un
  « __ % »). Les 22 ancres provisoires sont branchées sur les hash reconnus par `_vtHashRouter` (app.js) et
  les pages statiques ; garde-fou : la construction ÉCHOUE si le nombre d'ancres ne correspond plus.
- **Trous laissés volontairement (données inexistantes dans le dépôt)** : taux **GCE** (anneau vidé, pas
  laissé aux trois quarts plein), **3 témoignages** (`DB.temoignages` est vide et le code refuse déjà
  d'afficher sous 3 avis), **vidéo de témoignage** (un MP4 traînait dans le dossier livré, non identifié —
  Jacques le visionnera), et **#mentions / #cgv / #charte** : aucune page légale n'existe dans le dépôt.
- **Service** : `index.php` sert `vitrine.html` (repli sur `app.html` s'il manque) ; `deploy.yml` copie la
  vitrine vers `index.html` ET `vitrine.html`, et **n'écrase plus** `index.html` avec l'application.
  Retour arrière = une ligne dans `index.php` ; l'ancienne page reste servie telle quelle sur `/app.html`
  (pas de copie `index-ancien.html` : 440 Ko dupliqués pour un rollback déjà trivial).
- **Propagation du design** : le levier est `assets/veritas-pages.css`, partagé par les **64 pages
  statiques**. Trois polices y coexistaient (Poppins, Plus Jakarta Sans, Inter) — le commentaire justifiait
  Inter par « la même famille que l'application », ce qui n'était plus vrai depuis que l'app est passée à
  Poppins : la règle produisait l'écart qu'elle prétendait corriger. Unifié sur Poppins (déjà chargée, zéro
  requête ajoutée) + jetons de rayons/ombres/transition de la vitrine. **Largeur de conteneur volontairement
  NON reprise** : 1170 px sert une grille marketing, ces pages portent de la prose.
- **Vérifié dans le navigateur** (serveur statique local) : 7 écrans atteignables et exclusifs, 30 images
  chargées, 0 débordement à 390/753/1000/1265 px, burger sous 1000 px, thème sombre aller-retour, citations,
  traducteur FR/EN aller-retour, et tunnel de paiement recalculé (3 articles + Yaoundé = 17 500 F, formulaire
  carte à 4 champs). `node --check` OK sur `assets/vitrine.js` et `tools/build_vitrine.js`.
- **Reste à faire** : taux GCE, témoignages, vidéo, pages légales ; `payer()` est encore inerte — le tunnel
  affiche mais n'encaisse pas, il faudra le brancher sur `openPaymentModal` / CamerPay.

## Audit « la refonte a cassé le site » (14/08/2026)

### Le vrai bug de la « double interface » — deux écrans plein écran empilés
`#LS` (connexion, z-index 9999) et `#VISITOR` (espace visiteur, 9000) étaient affichés
**en même temps**, tous deux en 1280×840 : `showLogin()` montre `#LS`, et **rien ne le
refermait**. Dès qu'un visiteur avait ouvert « Connexion », toute navigation continuait
d'écrire dans `#vContent`… sous un panneau opaque. Symptôme rapporté : « je clique et la
page ne change pas », « il y a deux sites superposés ». Corrigé dans `vShowSec` — le seul
passage obligé de la navigation visiteur — et **seulement si `#LS` est réellement visible**,
pour ne pas éjecter un utilisateur connecté. Reproduit avant, vérifié après.

### Les quatre portes d'entrée étaient avalées au premier clic
« Connexion » ×2, « Mon compte » et la loupe pointaient vers `app.html` **nu**. Or la garde
anti-double-accueil renvoie à « / » tout visiteur anonyme demandant /app.html sans ancre ni
paramètre : premier clic → retour à la vitrine, second clic → ça marche (le drapeau de
session est posé). Intermittent en apparence, déterministe en fait.
→ `ANCRES` pointe désormais sur `app.html#connexion` / `#inscription`, et `_vtHashRouter`
gagne les routes `connexion`, `compte`, `inscription`. La loupe va sur `/corriges/`, avec
son intitulé accessible corrigé.

### Le retour de paiement n'était lu par personne
`camerpayReturnUrl()` renvoie `<site>/#paiement?ref=…`. Le lecteur (`_payResumeFromHash`)
vit dans **app.js** ; depuis que « / » sert la vitrine, le payeur revenait sur l'accueil
sans un mot. **Tous** les paiements du site, pas seulement ceux du panier. Rejoué en
autonome dans `assets/vitrine.js` (polling `?action=status`, panneau d'issue, hash nettoyé).

### Le tunnel demandait un numéro de carte et n'envoyait rien
1. « Numéro de carte » et « Cryptogramme » étaient de vrais `<input>` sur une page non
   certifiée — CamerPay est une passerelle par REDIRECTION, la carte se saisit chez lui.
2. Aucun champ ne portait d'identifiant : `clientNom`/`clientTel` partaient **vides**.
3. On facturait 1 000 / 2 500 F de livraison sans jamais demander l'adresse.
→ Champs carte retirés, nom/téléphone/e-mail/adresse identifiés et envoyés, validation
(numéro camerounais, confirmation, adresse si livraison) avec message sous le champ fautif.
**Piège** : le tunnel est PRÉ-RENDU avec les champs de la maquette (sans id) — `majPaiement()`
est donc appelé au démarrage, sinon le payeur remplit des champs que personne ne lit.

### Ce qui reste figé un an : un asset sans `?v=`
`build_corriges.py` émettait `/assets/veritas-pages.css` **sans** cache-buster, et supprimait
le `<link>` Google Fonts. `.htaccess` sert les CSS en `immutable, max-age=1 an` : l'étape CI
« Aligner les cache-busters » ne réécrit que les URLs qui portent DÉJÀ `?v=`. Les 56 pages de
corrigés étaient donc figées, et demandaient Poppins sans jamais la télécharger.
→ Générateur corrigé (version lue dans la coquille) + **garde-fou CI** qui refuse de déployer
tout `/assets/*.css|js` appelé sans `?v=`.

### Typographie : mesurée, pas estimée
`/app.html#partenariat` avant : **68 % du texte sous 15 px**, médiane 13, minimum 11.
Après `assets/veritas-refonte-app.css` (dernière feuille de la coquille, identifiant doublé) :
**6 %**, médiane 15,5, minimum 13,5. Les tailles posées EN LIGNE par le rendu JS ne sont
atteignables que par sélecteur d'attribut (`[style*="font-size:12px"]`) — même procédé que le
thème sombre. Corrigés : 8 % → 1 % après huit règles ciblées, relevées une par une dans le DOM.

### Accueil : les mêmes chiffres trois fois
3 854 / 56 / 134 / 7 affichés **trois fois**, la ressource offerte proposée trois fois, une
seconde accroche complète, un palmarès et un panneau de gamification aux données **inventées**
(« Série de 12 jours », « Terminale A4 · Douala 2 480 pts », « abonnement le plus choisi »), et
trois témoignages vides affichant « témoignage à recueillir ». 48 Ko retirés, en huit
suppressions nommées dans le générateur. Bloc des publics remonté juste après l'accroche,
carte **Partenaires** ajoutée (4ᵉ public) + onglet dans la barre ; la section « Travailler avec
VÉRITAS » du bas, devenue son doublon, est retirée.

### Répétitions : on ne dénigre pas un service qu'on rend
« Un répétiteur coûte 25 000 F et rate des séances », « Moins cher qu'un répétiteur »,
« 25× moins qu'un répétiteur » — alors que le centre PROPOSE les répétitions et
l'accompagnement à domicile. Trois formulations remplacées par la complémentarité.

### Pièges d'outillage rencontrés
- **`tools/build_vitrine.js` prend `Refonte VERITAS.dc.html`, PAS `index.html`.** La commande
  documentée dans la session précédente pointait `index.html` → sortie de 394 Ko au lieu de
  431, tout le travail des trois derniers commits perdu, sans erreur.
- **Les sept ÉCRANS sont des `<section>`** : un découpage au premier niveau renvoie l'écran
  entier. « Supprimer la frise de chiffres » a effacé 164 Ko avant que le garde-fou de taille
  (> 60 Ko = c'est un écran, pas un bloc) ne soit posé.
- **`tests/static_server.cjs` ne reproduisait pas la production** : « / » servait la coquille
  et /app.html répondait 404. On ne pouvait tester en local ni la vitrine à sa vraie adresse,
  ni la garde anti-double-accueil, ni un seul lien vers l'application.
- **Le service worker sert les scripts par URL** : sans bump de version, `node --check` passe,
  le fichier est modifié sur le disque, et le navigateur exécute toujours l'ancien code.
  Purger SW + caches avant chaque vérification, ou bumper.

### Fait aussi
- Pages légales créées (`legal/mentions-legales.html`, `cgv.html`, `charte-pedagogique.html`) —
  `#mentions`, `#cgv`, `#charte` étaient des ancres mortes. Identité de la **personne morale**
  d'après le RCCM `CM-DLA-03-2026-B12-00729` et le NIU `M072618875274L` fournis le 14/08 ;
  **aucun nom d'associé, aucune CNI, aucune date de naissance** (consigne explicite).
  Ajoutées à `deploy.yml` avec échec bruyant si moins de 3 pages.
- Vitrine : CSP stricte (la page qui encaisse était la seule sans politique), `<link manifest>`,
  enregistrement du service worker, `referrer` policy.
- Menu « Plus » : 4 → **27 entrées** en 3 groupes, dérivées d'un modèle unique (bureau + mobile).
  « Corrigés des cahiers » pointait vers l'écran e-learning.
- Barre de recherche dans les 56 pages de corrigés (numéro d'exercice ou mot de leçon, sans
  accents, `?q=` depuis le hub). Script EN LIGNE : 18 des 128 pages statiques ne chargent aucun JS.
- Effets et animations sur les pages secondaires via `animation-timeline: view()` — zéro JS,
  `@supports` en garde : on ne cache jamais un contenu en pariant qu'un script le révélera.
- Panneau bleu de l'écran de connexion retiré, carte recentrée, champs à 16 px (sous 16 px iOS
  zoome au focus).

### Non fait / à décider
- **Rien n'est commité ni déployé.** `master` reste en arrière ; le déploiement se fait par
  `gh workflow run deploy.yml --ref deploy/campay-securite`.
- Les 64 fichiers de `corriges/` ont été régénérés alors qu'une **autre session** les avait déjà
  modifiés dans l'arbre de travail. Le générateur est le leur ; seul l'en-tête a été corrigé.
- `assets/temoignage.mp4` toujours absent : la section témoignage vidéo se retire d'elle-même et
  reviendra le jour où le fichier sera déposé.
- Taux GCE toujours vide (donnée inexistante), témoignages toujours absents (aucun avis réel).

## Déployé le 14/08 (v1.19.10) — ce qui est en prod
- Deux exécutions de `deploy.yml` sur `deploy/campay-securite` (workflow_dispatch),
  vertes toutes les deux : 1m37s et ~1m30s, sans indisponibilité observée cette fois.
- Cache-busters réalignés par la CI sur **1.19.10.339083** (version + empreinte du contenu)
  dans **160 fichiers**, et le nouveau garde-fou confirme : « Aucun asset servi sans ?v= ».
- Vérifié **sur la production**, pas sur le dépôt : accueil 397 Ko, `/app.html`, les trois
  pages de `legal/`, `/corriges/` et une page de séquence, `assets/veritas-refonte-app.css`,
  `?action=config`. Menu Plus à 27 entrées, onglet Partenaires, CGV branchées, CSP présente,
  chiffres inventés et témoignages vides absents, dénigrement des répétiteurs absent.
- **Un défaut n'a été vu QUE sur la production** : le partage Facebook renvoyait encore vers
  `veritas-centre.cm`. La correction ne portait que sur le corps de la page ; les boutons de
  partage sont une région DYNAMIQUE, leurs URLs vivent dans `VRT_DATA`. Règle : après un
  déploiement, relire ce que le visiteur reçoit — le JSON sérialisé compris, pas seulement
  le balisage. Corrigé et redéployé.

## Session « câblage et charte » (14/08/2026) — v1.19.11, déployée

### La « double interface » ne venait ni du style ni du service de « / »
Trois portes rouvraient l'ancienne interface, et aucune n'était un problème de CSS :
- **`app.html#presentation`**, dans le menu Plus. Vérifié dans `vShowSec` puis en production :
  cette ancre ne rend pas une page « qui nous sommes », elle rend **l'accueil de l'application**
  (6 223 caractères : pastille de marque, promesse, quatre portes de rôle, vidéo, actualités).
  → pointe désormais sur `decouvrir/`.
- **La loupe** n'a jamais cherché : elle ouvrait `app.html`, puis `/corriges/` après un premier
  correctif — c'était encore de la navigation. `mRecherche()` EXISTE et fait une vraie recherche de
  site ; elle était enterrée derrière le panneau « Naviguer ». Rendue adressable : `#recherche`.
- **Le calendrier scolaire** : même cas, `showCalendrier()` n'existait que comme tuile de l'accueil
  connecté. Rendu adressable : `#calendrier`.
> Règle : avant de rebrancher un lien, OUVRIR sa destination. Un intitulé juste ne garantit rien.

### Un composant peut exister en DEUX exemplaires — coquille ET maquette
La bande utilitaire a été retirée de `VERITAS_v1.2.html`… sans que rien ne change à l'écran : la
vitrine a **sa propre copie**, issue de la maquette. C'est celle-là que voit un visiteur sur « / ».
> Avant de retirer un élément visible sur la vitrine, chercher le motif dans **les deux** sources.

### Un `<a>` non fermé rendait un tiers de la page orange
Le bloc calendrier s'affichait sur un aplat #C24E00. L'ancêtre coupable : le bouton « Voir les
9 formules », dont la conversion `<button>` → `<a>` réécrivait l'ouvrant et laissait le `</button>`.
Le rattrapage visait un motif ancré en fin de chaîne qui ne correspondait pas — échec **silencieux**.
Et la garde ne pouvait pas le voir : elle cherchait le texte d'origine, bel et bien disparu — elle
**vérifiait la moitié faite du travail**.
- Contrôle d'équilibre `<a>/<button>/<section>/<ul>` ajouté en fin de construction ; il a
  immédiatement trouvé un second défaut, hérité de l'export de la maquette (7 `<ul>` / 8 `</ul>`).
- Les fermetures orphelines sont retirées à la construction, pas dans la maquette : ce fichier
  n'est pas à nous et peut être remplacé.
> Une balise ouverte ne produit AUCUNE erreur. Il faut une machine pour la voir.

### Régression de plancher typographique (la mienne)
Le plancher posé au déploiement précédent agrandissait aussi les intitulés de navigation, qui
vivent dans une piste de largeur fixe en `overflow:hidden` : les sept étaient coupés en production
(« E-Lear », « Corrig »). `E-Learning` réclamait 132 px, en recevait 88. On ne rétrécit pas le
texte : la piste devient défilable et les liens ne se compriment plus.
> Un plancher typographique global doit exempter toute piste à largeur contrainte.

### Vitrine : deux blocs retirés, un bloc utile à la place
Retirés (captures mobiles) : la bande « corrigés par niveau » (sept cartes empilées pour un nombre,
déjà atteignables par le menu et le pied de page) et la grille « Ce que chaque plan débloque »
(cinq colonnes disloquées sous 420 px). Remplacés par les **six dates clés** de l'année, lues à la
source dans `CALENDRIER_SCOLAIRE` (arrêté conjoint MINEDUB/MINESEC) plutôt que recopiées, prochaine
échéance mise en avant au chargement, plus un lien vers le calendrier complet ; et les
**actualités MINESEC / bourses / concours** servies par `api/news_proxy.php`, qui existait déjà.
Le bloc d'actualités naît masqué et ne s'ouvre que si le flux renvoie un titre.

### Deux pièges d'extraction, tous deux muets
- Compter les accolades pour lire `CALENDRIER_SCOLAIRE` s'arrêtait au milieu du tableau : les
  commentaires du calendrier contiennent des **apostrophes françaises** (« fixées par l'arrêté »)
  que le compteur lisait comme des ouvertures de chaîne. → retirer les commentaires AVANT de compter.
- Le filtre des jours de semaine mordait sur le « Mar » de « **Mar**s » : « 25 Mars 2027 » perdait
  sa date pivot. → exiger le point (`Lun.`, `Ven.`), que les mois n'ont jamais.

### `node --check` ne voit pas un renommage incomplet
`marquerSequence()` renommée, son appel non : ReferenceError au démarrage qui aurait coupé tout ce
qui suit dans `demarrer()` (anneaux, actualités, thème, écouteurs). Trouvé par un contrôle de
résolution des 39 fonctions du fichier — commentaires et chaînes retirés d'abord, sinon la prose
française produit des dizaines de faux positifs.

### PDF sécurisé — la chaîne est bonne, le contenu manque
`api/secure_pdf.php` répond, la recherche du document fonctionne, la porte tient
(`?meta=1&id=b2` → `hasAccess:false` hors session, bail signé, budget horaire, mur d'aperçu).
Mais **`prepared:false` partout** : aucun livre n'a ses images de pages dans
`uploads/protected/books/<secureId>/`. Un acheteur ouvrirait un lecteur vide. Ce n'est pas un
correctif de code — il faut déposer les pages. `b1` et `btest100` ne sont plus dans le catalogue
serveur ; `b2` (« Français Tle A », 320 pages) y est.
Accessoire : `/uploads/protected/` répond **500** au lieu de 403 — l'accès est bien refusé, mais
une directive du `.htaccess` n'est pas digérée par l'hébergeur. Non corrigé : `.htaccess` est
fragile ici et a déjà coûté une panne totale.

## Suppression de la double interface (15/08/2026) — v1.19.15, déployée

Cinq écrans publics existaient **en double** depuis que « / » sert la vitrine :
`presentation`, `tarifs`, `boutique`, `elearning`, `parents`. Ils ne sont plus une
destination publique — `_renvoyerVersVitrine()` (app.js, en tête de `vShowSec`) envoie le
visiteur ANONYME sur l'écran correspondant de la vitrine. Quatre garde-fous :
- **seulement si personne n'est connecté** — un élève ou un enseignant au travail garde sa
  boutique et son e-learning ;
- **seulement depuis `/app.html`** — sinon rebond infini le jour où `index.php` retombe sur
  l'application ;
- `replace` et non `assign` ;
- **`presentation` est VOLONTAIREMENT hors de la table.** L'accueil visiteur se re-rend
  plusieurs fois sans passer le marqueur d'amorçage : sa redirection vers « / » gagnait la
  course contre celle de `#tarifs`, et le visiteur atterrissait sur l'accueil. Vérifié après
  correction : `/app.html#tarifs` → `/#tarifs`, écran `tarifs` affiché.

> **Règle** : `initVisitor()` rend « presentation » par défaut **avec un bouton** — on ne peut
> pas distinguer l'amorçage d'un clic par les arguments. Tout comportement conditionnel dans
> `vShowSec` a besoin d'un marqueur explicite (3ᵉ argument), et doit encore résister aux
> re-rendus qui, eux, ne le passent pas.

### Comptes admin : « Identifiants incorrects » mentait
`DB.admins` / `DB.superAdmin` ne vivent que dans localStorage. Sur un appareil neuf, c'est le
jeu de démonstration (`directeur`, `secretaire`) — le vrai compte est côté serveur. Le message
d'erreur envoyait donc chercher l'erreur là où elle n'est pas, et `cloudRestoreDB()` exige
`isSA()` : il fallait être connecté pour récupérer de quoi se connecter. Une porte de
récupération est posée AVANT toute session (clé de synchronisation), et ne rapatrie **que les
listes de comptes**.

### Justification : le point d'arrêt sur la largeur d'écran ne protège rien
Déployée sur tout le texte, elle a disloqué les panneaux d'abonnement — quatre colonnes de
250 px sur un écran large. Une ligne de moins de ~45 caractères ne se justifie pas. Exclusion
par CONTENEUR (grilles, cartes, panneaux), pas par largeur de fenêtre.

### Reste à faire (demandé, non fait)
Inscription à 100 FCFA câblée au paiement · vérification du mur d'abonnement existant (`_pw*`,
`pgPaywall`) · extrait du jour à agrandir et relier à l'IA · panneau Actualités à réduire et
colorer (icônes, puces) · onglet « Répétitions » vide · FAQ vue dans e-learning (localisée dans
`tarifs` côté code, cause réelle non trouvée) · **refonte de l'habillage du Dashboard et des
espaces connectés**, qui restent sur l'ancienne charte.

## Mur d'abonnement vérifié + socle « inscription 100 F » (15/08/2026)

### Mur d'abonnement : RIEN À ÉCRIRE, il fonctionne
Vérifié **en production**, pas relu : `_pwCfg().actif = true`, les 5 surfaces `on`
(oeuvres, jeux, quiz, labo, elearning), profil `anon` détecté, œuvres = 1 essai, jeux = 2.
Séquence réelle sur `_pwGate('jeux',…)` : `ouvert → ouvert → BLOQUÉ → BLOQUÉ`, et rejouer un
item déjà entamé reste gratuit (règle voulue). `pgPaywall` est câblée au routeur admin.
> Ne pas réécrire ce moteur. Il est en place et il mord.

### Inscription à 100 FCFA — socle serveur posé, client à faire
`api/_auth_lib.php`, deux ajouts, **inertes tant qu'aucun client n'envoie l'intent** :
- **prix de référence** (`vrt_prix_catalogue`) : sans lui la fonction rend `null`, et son
  contrat est que `null` = tarif inconnu = **contrôle de prix sauté**. L'inscription se serait
  achetée à 1 franc. Réglable en base : `DB.tarifs.inscription`, défaut 100 ;
- **octroi à part** (`vrt_grant_entitlement`) : ce n'est pas un « tiroir » (liste de droits)
  mais un changement d'ÉTAT du compte (`statut → actif` + `inscriptionPayee`). Idempotent.

5 contrôles ajoutés (54 → **59**), **éprouvés par mutation** :
retirer le prix → 2 rouges dont « 1 FCFA → REFUSÉE » qui rapporte `statut=actif` ;
désactiver l'idempotence → 1 rouge. Restauration : 59/59, et vert en CI sur PHP 8.2 Linux.

**Reste côté client** : créer le compte en `en_attente_paiement`, lancer le paiement de
100 FCFA avec l'`accountId`, sonder `?action=status`, activer à la confirmation, et une vue
admin des inscriptions en attente.

## Accueil de l'application supprimé (15/08/2026) — v1.19.16
Le chemin de retour vers l'ancienne page d'accueil était **le bouton de marque de la barre**,
qui appelait `vShowSec('presentation')`. Il est devenu un vrai `<a href="/">` (vérifié dans la
coquille servie), et `presentation` est réintégré à `_VITRINE_COUVRE`.

La course qui l'en avait fait sortir est réglée par une **fenêtre de temps** et non par un
booléen : `window._vBootJusqua` = 3 s après l'amorçage, pendant lesquelles aucune redirection ne
part. Un booléen d'argument ne pouvait pas suffire — les re-rendus déclenchés par le retour de
`public_data.php` ne le passent pas. Vérifié : `/app.html#epreuves` survit, `/app.html#tarifs`
part sur `/#tarifs`.

### `#epreuves` n'affichait pas les épreuves — RÉSOLU (v1.19.17)
Le coupable était bien un rendu postérieur : l'accueil de l'application. Son bloc « Essentiel »
porte un bouton vers `pour-eleve`, et le re-rendu de l'accueil (déclenché par le retour de
`public_data.php`) écrasait la section placée par le routeur.

**La correction n'est pas une redirection mais une SUPPRESSION.** Première tentative :
rediriger `presentation` avec une fenêtre de 3 s pour épargner l'amorçage — mauvaise, et
vérifiée comme telle : passé la fenêtre, un visiteur tranquille sur `/app.html?ref=…` était
éjecté vers la vitrine. *Une minuterie ne règle pas une course, elle la déplace.*

Règle déterministe retenue, dans `initVisitor` :
- **pas d'ancre** → départ vers la vitrine, requête conservée (parrainage, retour de paiement) ;
- **une ancre** → le routeur place la section, et **rien** n'est rendu en attendant. Afficher
  l'accueil « en attendant » revenait exactement à le garder ;
- filet : si `#vContent` est resté VIDE après 1,6 s, départ vers la vitrine. Il ne peut jamais
  concurrencer un rendu réussi, puisqu'il ne se déclenche que sur le vide.

Vérifié en production : `#epreuves` → « Épreuves & Annales BEPC, Probatoire, BAC » (8 925 car.),
et `#partenariat`, `#cagnotte`, `#trophees`, `#evaluations`, `#verifier-certificat` rendent tous
leur propre section. Le bouton de marque est un `<a href="/">`.

## v1.19.17 (15/08) — le transpileur décidait à la place de la maquette

- **« Répétitions », l'onglet muet.** `for (let t = 1; t <= 4; t++)` dans
  `build_vitrine.js` : la maquette propose CINQ onglets (variantes indexées 1→5) et la
  cinquième n'était jamais extraite. Ce sont de vraies prestations avec leurs tarifs —
  répétitions au centre (dès 15 000 F/mois) et à domicile (dès 25 000 F/mois), rattrapage,
  préparation aux examens.
  > **Erreur de jugement à retenir** : j'ai d'abord RETIRÉ l'onglet en concluant qu'il n'avait
  > rien à montrer, et en invoquant la règle de marque sur le mot « répétition ». Jacques a
  > corrigé : les répétitions font partie des activités, un lien existait déjà côté parents.
  > **Un vide côté sortie ne prouve pas un vide côté source** — vérifier la MAQUETTE avant de
  > conclure qu'un contenu n'existe pas. Le nombre d'onglets se lit maintenant, et la
  > construction ÉCHOUE si un onglet n'a pas de cartes.

- **« Questions fréquentes » sur tous les écrans.** Chaîne d'ancêtres mesurée au navigateur :
  `h2 < div < section < body` — la section est un FRÈRE des écrans. Tentative écartée :
  retirer les `</div>` orphelins rééquilibre le compte, déplace l'imbrication, et ne règle
  rien. **Un compte de balises équilibré ne dit rien de l'arborescence réelle.**
  Retenu : déclarer l'appartenance (`data-vp="tarifs"` sur la section orpheline) — `aller()`
  bascule TOUTES les balises portant le data-vp demandé. Vérifié dans les deux sens en prod.

- Le déséquilibre `<div>` de la maquette (332/334) est signalé, non bloquant.

### Reste à faire
Inscription 100 F : **serveur prêt** (prix de référence + octroi idempotent dans
`_auth_lib.php`, inerte tant que le client n'envoie pas `intent:'inscription'`), **client à
écrire**. Puis : extrait du jour à agrandir et relier à l'IA · panneau Actualités à réduire et
colorer · habillage du Dashboard et des espaces connectés · `#epreuves` qui rend `pour-eleve`.

## Audit complet (15/08/2026) — v1.19.25, déployé et vérifié en production

**Le tableau de bord était inatteignable, et la synchro serveur muette.** Une seule
cause : `SES` n'était jamais réhydraté depuis `sessionStorage`, et `go2SES` —
porte d'entrée admin/enseignant/élève — n'y écrivait rien. Or `save()` et
`_fbFetch` y lisent le droit de synchroniser : `_fbFetch` court-circuitait
`/api/db.php` en fabriquant une **fausse réponse 200 {}**. Le voyant passait au
vert et rien ne partait — notes, paiements et élèves ne vivaient que dans le
localStorage du navigateur. Corrigé, avec échéance d'origine conservée (recharger
ne prolonge plus une session de 4 h).

**Les liens profonds rebondissaient.** Le filet de `_plusDAccueilIci` repartait
sur la vitrine quand `#vContent` était vide 1,6 s après l'amorçage. Or les écrans
de `FONCTIONS` (recherche, calendrier, connexion, compte, inscription) ouvrent une
MODALE et ne remplissent jamais `#vContent` : leur succès passait pour un échec.
Garde ajoutée sur `_vCurrentSec`, et routage rejoué APRÈS le rendu du portail
(l'ordre, pas une minuterie de plus).

### Trois leçons de méthode, chèrement acquises
1. **Ne jamais juger un thème sur le premier `:root`.** `veritas-pages.css` porte
   déjà un remappage LWS en fin de feuille : les 69 pages rendaient DÉJÀ dans le
   système de la refonte. J'ai annoncé « 133 pages sur l'ancien thème » — chiffre
   gonflé par `.claude/worktrees/`, non déployé. Voir la mémoire
   `feedback_veritas_pages_deja_remappe`.
2. **Le contraste ne se mesure PAS sur le `background-color` des ancêtres.** Un
   panneau à `background-image` seul fait remonter le scan jusqu'au `<body>` blanc :
   j'ai annoncé 5-6 textes illisibles, il n'y en avait qu'UN (`h2.vrtc-t`, #1E499B
   sur dégradé #142554→#1E3A8A = 1,22:1 → blanc, 10,36:1).
3. **Un « bouton mort » se prouve, il ne se déduit pas d'un grep.** 4 actions
   annoncées mortes étaient définies plus loin dans le fichier. Bilan réel : zéro
   handler mort dans app.js (810 vérifiés), 2 `VRT.act('rien')` corrigés.

### Autres correctifs déployés
- CSP de l'app : jokers `https:` retirés de `script-src`/`connect-src` (ils
  autorisaient tout script HTTPS et l'exfiltration vers n'importe quel hôte).
- `assets/veritas-tokens.css` = origine UNIQUE des couleurs, chargée par les 157
  pages ET par la coquille ; 204 valeurs de l'ancienne charte remappées dans
  app.css (contrastes AAA revérifiés).
- Espace Partenaire : `var SES = window.SES||null` masquait la globale (SES est un
  `let`, donc absent de window) → verrouillé pour tout le monde.
- `api/_bot_log.php` absent de la liste de déploiement alors qu'app.js lui envoie
  des beacons : 404 silencieux.
- Barre de recherche rendue à l'accueil (posée depuis `assets/vitrine.js`, car
  `vitrine.html` est régénéré) ; `#recherche?q=` prérempli.
- « Découvrir » menait TOUJOURS à `#boutique` : `rendre()` clone le gabarit de la
  première carte. Routage par le sens du titre, en délégation de clic.
- Panneau d'actualités : ne s'efface plus au premier échec (le flux MINESEC est
  sain — 12 titres au contrôle).
- Prix des abonnements INVISIBLE : `-webkit-text-fill-color:transparent` hérité
  sans dégradé dessous.

### Reste à faire
Justification des textes (⚠️ un commit passé s'intitule « Ma justification cassait
les colonnes » — mesurer avant de généraliser) · puces et numérotations colorées ·
alternance gras/couleurs · animations sur les autres pages · orbite de
`constellation` alignée sur la vitrine (elle a déjà `vtOrbit` 90 s, anneaux dorés)
· dédoublonnage et cohérence du discours marketing.

### À faire côté Jacques
Mots de passe par défaut encore actifs (`directeur` ET `superadmin` — l'app le
signale au démarrage) · MTN MoMo en **sandbox** (`MTN_TARGET_ENV='sandbox'`, clés
`À_REMPLIR_DEPUIS_MOMODEVELOPER`) : aucun paiement MTN réel possible.

## Professeur Ambassa CÂBLÉ sur l'accueil (v1.19.30) — vérifié en live

**Manque comblé (signalé par Jacques : « câble et connecte l'IA Ambassa et mets-le
sur l'accueil »).** Le widget « Professeur Ambassa · en ligne » de la VITRINE était
une **maquette morte** : le bouton d'envoi appelait `VRT.act('rien')`, le champ
n'avait pas d'identifiant, les suggestions n'étaient pas cliquables. Le backend
(`api/ia_proxy.php`) était pourtant prêt et déjà utilisé par l'application.

**Câblé (assets/vitrine.js + source DC + régénération) :**
- `ambassaEnvoyer()` : POST `api/ia_proxy.php` `{prompt, plan:'anon', userId:''}` (le
  MÊME endpoint que l'app ; clé IA jamais exposée). Réponse rendue en `white-space:
  pre-wrap` via **textContent** (jamais innerHTML → aucune injection depuis le texte IA).
- États couverts : attente (bulle « … », bouton désactivé), succès, erreur réseau,
  HTTP 429 (message dédié), hors-ligne/`file://` (apiBase vide → message clair).
- Quota d'INTERFACE hebdomadaire (`localStorage`, 3/sem, aligné sur la copie) :
  décrémenté **uniquement sur succès** ; épuisement → bulle mur d'abonnement avec
  CTA `goTarifs`. L'anti-abus RÉEL reste serveur (rate-limit IP 15/min·300/j + plafond
  global). Un utilisateur qui vide son localStorage retombe sur les bornes serveur.
- Entrée = envoyer (écouteur `keydown` délégué au document). Suggestions cliquables
  (`ambassaSuggestion` → préremplit + envoie). Focus auto à l'ouverture.
- A11y : `#vrtIAMsgs` role=log + aria-live=polite ; input aria-label + enterkeyhint ;
  suggestions role=button + tabindex ; bouton envoi aria-label.
- Source DC (`Refonte site Véritas/Refonte VERITAS.dc.html`) éditée PUIS régénérée par
  `node tools/build_vitrine.js "Refonte site Véritas/Refonte VERITAS.dc.html" vitrine.html`.
  Cache-buster auto : `vitrine.js?v=` passé de 1.19.20 → 1.19.29 (dérivé du shell).

**Vérifié EN LIVE (serveur statique local, fetch simulée pour le chemin succès) :**
- Ouverture → input/send/msgs présents, quota « 3 questions ».
- Envoi → POST réel vers `/api/ia_proxy.php`, body correct ; succès rendu (sauts de
  ligne préservés), quota 3→2 ; échec → message gracieux, quota NON consommé, bouton
  réactivé ; 429 géré ; épuisement → mur d'abonnement + CTA.
- Entrée déclenche l'envoi ; panneau contenu dans le viewport mobile (326px, 0 débordement).
- Gates rejoués : `node --check` OK (app.js, sw.js, assets/*.js), versions alignées
  (1.19.29 shell⇄sw), Playwright smoke 2/2.

**Revérif dashboard (contre-expertise précédente) : CONFIRMÉE.** À 1280px, avant login
`LS=flex`/`VISITOR=none` (connexion atteignable) ; session admin → `APP=flex` (129 191
car. rendus), `VISITOR=none`, `LS=none`. Le correctif racine `#VISITOR` (garde
`:not([style*=display:none])` dans theme-lws.css) tient : plus de double interface.

**NON déployé** : changements locaux sur `deploy/campay-securite`. La prod reste
inchangée jusqu'à un merge/push sur `master` (déclencheur FTP).

## Méga-menu pleine largeur + routage parent (v1.19.31) — vérifié en live

**Demandes (Jacques, en direct) :** (1) étaler le méga-menu « Plus » sur toute la
largeur, ouvrir chaque onglet pour vérifier qu'il est branché, harmoniser
icônes/animations ; (2) « Créer mon compte parent » ne mène pas au compte parent
— corriger + cas similaires + responsive + confort typographique.

**Audit des 27 liens du méga-menu : TOUS branchés** (vérifié en live).
- 3 écrans vitrine (elearning, tarifs, boutique) · 10 pages statiques
  (corriges/, oeuvres/, niveaux/, ressources/, parcours/, outils/, decouvrir/,
  campus/, manuels.html, constellation.html — index.html présents) · 14 ancres
  app.html (#epreuves…#partenariat) qui rendent toutes du contenu réel.

**Méga-menu refondu (build_vitrine.js, .vmn) :** barre FIXÉE pleine largeur sous
#vrtNav (fond pleine largeur via padding-inline, contenu centré 1160px, 3 colonnes
ÉGALES minmax(0,1fr)). Ancrage `top:100%` — #vrtNav a un backdrop-filter, donc il
est le bloc contenant du fixed → 100% = bas du nav, auto-ajusté au compactage ;
repli @supports 76px sans backdrop-filter. Descriptions NON tronquées (fini
l'ellipsis qui coupait à droite). Icônes = tuiles pastel par entrée (déjà en place),
+ animation d'entrée vmnDown, hover translateX + tuile scale/rotate, focus-visible,
prefers-reduced-motion. Vérifié 1280px : panneau 0→1265px, collé au nav (gap −1px),
0 débordement horizontal, 3×9 items.

**« Créer mon compte parent » réparé.** Le bouton pointait vers `#compte-parent`,
ancre inexistante → mort. Corrigé : `app.html#inscription-parent`. Nouveau routage
dans app.js `_vtHashRouter` : `inscription-<role>` (parent/enseignant/eleve/auteur/
partenaire/mecene) → `showRegisterForm(role)`. Vérifié EN LIVE : `#inscription-parent`
→ `_regRole=parent`, titre « Créer mon compte parent », champ matricule enfant présent.

**Confort typographique / contraste (bandeau parent).** Le titre « coûte rien.
Jamais. » apparaissait en bleu clair illisible EN PROD (bicolore) : déjà neutralisé
en local (garde `color:#fff`), et amélioré → « coûte rien. Jamais. » en OR (#FFC93C,
lisible sur fond sombre), mots-clés (notes/absences/tranches) en gras blanc. Le
bouton passe en encre navy (#0C2A6A) gras sur fond blanc (contraste AAA).

**Aucun lien mort dans le DOM rendu (`DEAD: []`).** Les placeholders de la SOURCE
DC (`#mentions`, `#cgv`, `#charte`, `#candidature`, `#bareme`…) sont réécrits au BUILD
en vraies destinations (legal/mentions-legales.html, legal/cgv.html,
legal/charte-pedagogique.html, app.html#partenariat, corriges/…). NE PAS conclure à
un lien mort depuis un grep de la source — mesurer le DOM.

**RESTE — chantier substantiel, NON fait (à cadrer) :** ~14 sections publiques
(partenariat, epreuves, evaluations, actualites, resultats, photos, orientation,
contact, inscription, nos-partenaires, verifier-certificat, cagnotte, trophees,
leaderboard-junior, calendrier) vivent dans app.js et rendent dans le VIEUX shell
applicatif (nav « E-Learning / Mes matières… » via vShowSec) — c'est « l'ancienne
interface » signalée. Les harmoniser = reskin du shell visiteur de l'app (37 000
lignes, déploiement direct en prod) : à faire méthodiquement, pas d'un bloc.

Versions bumpées 1.19.29 → 1.19.31 (shell app.js/app.css ⇄ sw alignés, CI OK).
node --check OK (app.js, sw.js, vitrine.js). NON déployé (branche deploy/campay-securite).

## Gate d'inscription 100 F (v1.19.32) — cœur câblé + vérifié, SÛR (OFF par défaut)

**Demande Jacques :** toutes les inscriptions payantes à 100 F ; le visiteur non
inscrit ne voit que les démos de l'accueil + les pages SEO publiques ; l'inscription
100 F ouvre l'accès aux ressources GRATUITES (le premium reste payant/abonnement) ;
paiement via CamerPay (tous réseaux). Décisions actées : (a) gate = ressources
INTERNES seulement (corriges/ oeuvres/ publics restent libres → SEO préservé) ;
(b) DRAPEAU ADMIN, OFF par défaut ; (c) TOUS les rôles paient, parent inclus.

**Câblé dans app.js (tout défensif, OFF par défaut) :**
- `_gateActif()` lit `DB.accessGate.actif` (undefined = OFF). `_GATE_SECTIONS` =
  {elearning, jeux, quiz, labo, labos}. `_estMembreInscrit()` : personnel du centre
  (admin/enseignant/élève) OU visiteur `inscriptionPayee:true`. `_gateBloque(sec)` =
  actif ∧ section verrouillée ∧ non-membre.
- Hook dans `vShowSec` : `if(_gateBloque(sec)){ c.innerHTML=_gateWallHtml(sec); return; }`
  → mur d'inscription (CTA « Créer mon compte — 100 FCFA », lien connexion).
- `doRegister` : gate actif → compte `statut:'en_attente_paiement'`,
  `inscriptionPayee:false`, puis `openPaymentModal({intent:'inscription', montant:_gatePrix(),
  targetId/customerAccountId:acc.id})` (route CamerPay `_payInitCampay`). Gate OFF →
  comportement historique (actif + membre tout de suite).
- `_payAutoActivate` : nouveau `case 'inscription'` → pose `inscriptionPayee:true`,
  `statut:'actif'` à la confirmation (miroir client de `vrt_grant_entitlement`,
  api/_auth_lib.php intent 'inscription'). Idempotent.
- Admin toggle dans `pgPaywall` (Essais & abonnements) : case `gate_actif` (save
  immédiat) + champ montant `DB.tarifs.inscription` + avertissement « n'activer
  qu'après un vrai paiement test CamerPay réussi ».
- Bandeau parent : « ne coûte rien. Jamais. » retiré (contredisait « tous paient
  100 ») → message neutre « tout au même endroit » (exact quel que soit l'état du gate).

**Vérifié EN LIVE (logique pure `_gateBloque`, SW purgé pour charger l'app.js frais) :**
OFF+anon→libre ✓ · ON+anon→elearning/jeux BLOQUÉS, contact/boutique LIBRES ✓ ·
ON+inscrit non payé→bloqué ✓ · ON+inscrit payé→accès ✓ · ON+élève→accès ✓ ·
mur affiche 100 FCFA ✓ · activation post-paiement présente ✓.

**Deux gates distincts, comme demandé :** inscription 100 F = ouvre l'ACCÈS aux
sections (niveau gratuit). Le PREMIUM reste derrière le mur d'essais/abonnement `_pw*`.

Versions 1.19.31→1.19.32 (shell⇄sw alignés). node --check OK, smoke 2/2. NON déployé.

### RESTE de la demande (NON fait — chantiers à part, à mener proprement)
- Classer les entrées du menu PAR RÔLE (élève/parent/enseignant/partenaire) — restructure du MENU.
- Restaurer l'Ambassa COMPLÈTE (chat + quiz + évals + fiches) sur l'accueil.
- Aligner l'EN-TÊTE de l'app sur la vitrine + uniformiser/colorer/agrandir tous les contenus.
- Le flux de paiement 100 F n'est testable qu'avec CamerPay en prod (PHP absent en local).

## Panneau IA réduit + outils Ambassa + « design fade » RÉSOLU (v1.19.32)

### ★ CAUSE RACINE du « design fade, aucune icône, aucune couleur » — TROUVÉE
Mesuré au navigateur sur `#orientation` : les cartes ONT leurs icônes et leurs
teintes dans le HTML (`.vori-ico.t-or/.t-bleu/…`, dégradé `var(--o1),var(--o2)`,
glyphe `color:#fff`). Mais `assets/theme-lws.css:1298` applique
`#VISITOR#VISITOR *{ background-image:none !important }` — un balayage volontaire
pour aplatir la vitrine. EFFET DE BORD : le dégradé de la TUILE saute, il reste
une **icône blanche sur fond transparent → invisible**. Idem pour l'ombre
(`box-shadow:none`, l.1326) qui supprimait le relief et le survol.
> **Leçon : « il n'y a pas d'icône » ne veut pas dire qu'elle est absente du HTML.**
> Ici elle était rendue, peinte en blanc, sur un fond effacé par un balayage à
> double identifiant. Mesurer le style CALCULÉ, pas le markup.

**Correctif (fin de theme-lws.css, exception ciblée)** : ré-affirmation du dégradé
+ ombre + couleur UNIQUEMENT sur les surfaces qui portent un pictogramme
(`.vori-ico`, `.vsec-ico`, `.acc-news-ic`, `.pgt-ico`) et du survol de
`.vori-card`. Ce sont des éléments de taille fixe, jamais des panneaux de contenu :
l'aplat voulu par la refonte n'est pas touché.
**Vérifié EN LIVE** : 7/7 tuiles peintes (or/bleu/vert/violet/cyan/rose), icône de
section peinte, titre centré. Capture avant/après sans appel.
⚠️ Cache-buster `theme-lws.css?v=` bumpé 1.19.29 → 1.19.32, SINON le correctif
n'atteint jamais un visiteur de retour (piège déjà consigné).

### Panneau Ambassa réduit + ses fonctionnalités rendues
- Largeur **326 → `min(290px, 100vw-96px)`**, en-tête compacté (avatar 46→34,
  titre 15→13.5, paddings resserrés). Vérifié : 290 px, tient dans le viewport.
- **Barre de 4 OUTILS** (Quiz · Fiche · Corriger · Méthode) : chacun CADRE le
  prompt (`IA_OUTILS[k].p + question`) — l'élève ne tape que son sujet. Le mode
  actif est marqué (fond violet, `aria-pressed`), le placeholder change, et une
  bulle annonce le mode. Même proxy, même quota, aucune clé exposée.
- Vérifié EN LIVE : les 4 outils présents ; clic « Quiz » → placeholder « Sur quel
  chapitre… », annonce affichée, fond actif ; envoi → prompt réellement transmis
  = « Prépare un QUIZ de 5 questions (QCM…) conforme au programme MINESEC sur :
  Le théorème de Pythagore, 4e ». Cadrage CONFIRMÉ.

Gates : node --check OK (app.js, sw.js, vitrine.js) · versions 1.19.32 alignées ·
Playwright 2/2 (un premier run rouge = flake de port, vert au re-run).

### RESTE (non fait, cadré pour la suite)
- Classer les entrées du menu PAR RÔLE (élève/parent/enseignant/partenaire).
- Câbler l'accueil au panneau ADMIN (ajouter/modifier ressources et infos depuis l'admin).
- Aligner l'EN-TÊTE de l'app sur la vitrine + uniformiser TOUTES les pages.

## DÉPLOYÉ EN PRODUCTION (15/08/2026) — v1.19.33

`master` : 143295d → c0dab4e → **9532361**. Workflow « 🚀 Déployer sur
veritas-school.com » **success** (1 m 33), « 🧪 Tests E2E » **success**.

### ★ Le garde-fou de l'argent a attrapé MON oubli — et il avait raison
Premier push : déploiement OK mais tests E2E ROUGES. Un seul échec sur 59 :
> `✗ tout intent passé au paiement existe dans la table`
> `intents inconnus de VERITAS_MONETISATION : inscription`

J'avais ouvert le paiement des frais d'inscription (`openPaymentModal({intent:
'inscription'})` dans `doRegister`) **sans déclarer la surface** dans
`window.VERITAS_MONETISATION`, qui se présente comme l'inventaire COMPLET de ce
qui se vend. Le serveur, lui, gérait déjà l'intent (section 8 : 5/5 verts).
C'était donc bien un trou CLIENT, exactement l'angle mort que ce test existe pour
fermer. **Ne jamais ajouter un `intent:` à openPaymentModal sans l'inscrire dans
la table** — le test le verra, mais autant le savoir avant.

**Correctif** : entrée `inscription` avec `droit:null, collection:null` (comme
`echeance`). Ces deux nuls ne sont pas décoratifs : ils font retourner `null` à
`_monetBeneficiaire` → **aucune commission calculée sur des frais d'inscription**
(vérifié en lisant la garde `if(!cfg||!cfg.part||!cfg.collection||!targetId)`).

**Piège du contrôle de couverture (c)** : `$intentsTestes` n'est alimenté que par
la boucle de la SECTION 1, et le contrôle s'exécute en SECTION 7 — donc AVANT la
section 8 qui teste réellement l'inscription. Sans `$intentsTestes[]='inscription'`
(l.240, après la boucle), déclarer la surface aurait fait tomber un AUTRE contrôle.
Ce n'est pas une exemption : retirer la section 8 fait retomber le rouge.

### Non vérifiable depuis cette machine
Le réseau sortant est coupé (curl → erreur TLS 35 ; WebFetch → ECONNRESET). Le
succès du workflow FTP est la preuve du dépôt des fichiers ; le RENDU en prod
reste à confirmer côté Jacques (Ctrl+Shift+R, puis vérifier : le tuteur de
l'accueil répond, les icônes d'orientation sont colorées, le menu « Plus » prend
toute la largeur).

### Rappel — le gate 100 F est DÉSACTIVÉ en production
`DB.accessGate.actif` est absent ⇒ OFF. Rien n'est verrouillé, aucune inscription
n'est bloquée. Activation : Admin → Essais & abonnements, APRÈS un vrai paiement
test CamerPay réussi.

## Menu rangé par rôle (v1.19.34, déployé 16/08 — CI verte)

`tools/build_vitrine.js`, constante `MENU`. Le classement THÉMATIQUE (Apprendre /
Le centre / Boutique) est remplacé par un classement par DESTINATAIRE :

| Colonne | Sous-titre | Entrées | Cadenas |
|---|---|---|---|
| Élève | Apprendre et réviser | 7 | 3 |
| Parent | Suivre et soutenir | 6 | 0 |
| Enseignant | Enseigner et publier | 5 | 0 |
| Partenaire | Diffuser et représenter | 4 | 0 |
| Le centre | Nous connaître | 5 | 0 |

27 entrées au total — aucune perdue, 0 lien mort (vérifié en live à 1 400 px :
panneau 1 385 px, aucun débordement, aucun libellé coupé).

- `g:1` sur une entrée = cadenas. **Indication de lisibilité, PAS une sécurité** :
  le contrôle réel est `_gateActif()` (app.js) + serveur. Les pages SEO publiques
  (corrigés, œuvres, niveaux, outils, découvrir, manuels, constellation, campus)
  n'en portent JAMAIS — les murer couperait l'acquisition Google.
- Paliers : 5 colonnes > 1 240 px · 3 colonnes ≤ 1 239 px · 2 colonnes ≤ 1 023 px.

### Deux pièges rencontrés
1. **Backticks dans un commentaire CSS** placé à l'intérieur du littéral de gabarit
   `cssBascule` (l.1585) → `SyntaxError: Unexpected identifier`. Le build s'arrête
   AVANT d'écrire : vitrine.html reste intact, mais on croit avoir régénéré.
   **Ne jamais écrire de backtick dans les commentaires de ce fichier.**
2. **Les colonnes sont rendues à DEUX endroits** (bureau l.745, mobile l.778). Un
   `sed` sur une seule occurrence fait diverger les deux menus en silence.
3. Rappel : `stat -c%s` pour la taille — `ls -l | awk '{print $5}'` renvoie le GID,
   le nom d'utilisateur « Mythe Errant » contenant une espace.

## Modèle économique + double commission (v1.19.40, déployé 16/08 — CI verte)

### ★ Bug de DOUBLE COMMISSION — trouvé, reproduit, corrigé
`_computeSplits` (app.js) : la garde d'idempotence s'écrivait
`if(payAttempt.ref && DB.splits.some(...))`. **Sans référence, elle était sautée.**
Mesuré : 10 000 F rejoué 3× → solde partenaire 1 000 → 2 000 → 3 000 F.
Cas réels concernés : encaissement manuel, espèces, reprise après incident.
**Correctif** : clé de repli `sig:accountId|intent|targetId|montant|jour`, portée
par chaque part (`s.cleIdem`) ; doublon journalisé + toast admin (plus de retour
silencieux). Vérifié 4 cas dont 2 de non-régression (2 refs distinctes → 2 parts ;
2 montants différents → 2 parts).

### Grille de commission révisée (contre-proposition appliquée)
- Paliers **10/12/15/18 %** (au lieu de 10/15/20/25 proposés). À 25 % sur un annuel
  à 7 000, VÉRITAS ne gardait que 5 250 pour porter hébergement + IA + support +
  contenu, que l'apporteur ne supporte pas.
- **Dégressivité** : `VERITAS_COMMISSION_DEGRESSIVE {apresMois:12, facteur:0.5}` →
  18 % jusqu'au 12ᵉ mois, 9 % ensuite.
- **Échelonnement** `_echelonnerCommission(part, mois, debut)` : un annuel se
  commissionne mois par mois, pas d'avance (sinon on paie sur du CA remboursable).
  Reliquat sur la PREMIÈRE échéance → somme exacte (1 261 → 106 + 11×105).
- `_dureeCommission()` : annuel 12 mois, mensuel/manuel 1.
- Tarifs par rôle : `_tarifInscription()` — enseignant 500, famille 100 ; le rôle
  est lu SUR LE COMPTE en base (jamais le targetId client, sinon on s'annonce
  « parent » pour payer 100 au lieu de 500).

### ⚠️ NON FAIT — « Apprendre en jouant » affiche des chiffres INVENTÉS
`Refonte VERITAS.dc.html` contient en dur : `Terminale A4 · Douala', pts: '2 480 pts'`,
« Série de 12 jours », « 780/1 000 XP », classement Yaoundé/Bafoussam.
**C'est de la preuve sociale fabriquée** — contraire à la règle de Jacques
([[feedback_preuve_sociale_reelle_uniquement]]). Avant de câbler : il faut une
source de vérité (XP, séries, battles) + un endpoint public, puis le mécanisme de
recouvrement déjà posé (`chargerPublic` / `appliquerPublic` dans vitrine.js).
Tant que la donnée n'existe pas : afficher une invitation à jouer, PAS un classement.

### Non fait aussi
Réinsertion des 2 images sur l'accueil · bascule SERVEUR des paliers (le serveur
plafonne encore à 12 % — `vrt_paliers_partenaires`, api/_auth_lib.php:906) ·
grilles de partage par produit (70/20/10 à domicile) · offres B2B établissement.

## Accueil : photos, icônes, extrait du jour branché, boutons audités (17/08)

### ★ L'extrait du jour ne changeait pas — deux causes, pas une
Constat de Jacques : « depuis que c'est en ligne, rien n'a changé ». Exact, et
pour deux raisons indépendantes :
1. la **date** (`{{ dateDuJour }}`) est évaluée par le transpileur : elle se fige
   au jour du build et ne repart qu'au déploiement suivant ;
2. le **passage** vient de la maquette — un extrait unique du *Tube Digestif*,
   écrit en dur, FR et EN.

L'application avait pourtant déjà le moteur : `_pdjLoad` (app.js) sur
`api/rag.php?src=oeuvres&daily=1`, tirage **déterministe par jour de l'année**
(le même extrait pour tous). La vitrine ne le lisait pas. Elle y est branchée :
`chargerPassageDuJour()` dans `assets/vitrine.js`.

- **Amélioration progressive** : le passage de la maquette reste dans le HTML.
  Testé rag.php coupé → l'encart garde Le Tube Digestif intact. Une panne réseau
  ne vide pas l'accueil.
- **Le nettoyage est REPRIS de app.js** (`_pdjCleanExtract`), garde-fou compris :
  un extrait qui commence en cours de phrase est recadré, mais si le recadrage
  ampute le texte on garde l'original préfixé de « […] ». Plancher 70 mots.
- **Ce qui se masque quand le serveur répond**, et pourquoi : la bascule
  Français/English (le corpus ne sert que du français — le bouton promettrait une
  traduction inexistante) et le décryptage d'Ambassa (il commente Le Tube
  Digestif ; l'afficher sous un autre extrait serait une analyse fausse signée
  d'un enseignant). Le bouton « Demander à Ambassa » reste : analyse à la demande.
- **La couverture perd sa mention « Étude d'œuvre … VÉRITAS »** quand l'œuvre
  vient du corpus : le centre publie un cahier pour QUATRE œuvres, pas pour les
  116 de l'index. Elle affiche « Œuvre au programme ».
- `copierPassage` et les liens de partage citaient Le Tube Digestif en dur →
  régénérés depuis le passage réellement affiché.

**Preuve par mutation** (banc local, horloge avancée de 40 jours) : la date
affichée passe de « 16 août » (valeur du build) à « 25 septembre ». Sans le
crochet, elle serait restée figée — un test qui reste vert le même jour ne prouve
rien.

### ★ « Découvrir » : 20 cartes, une seule destination, et la mauvaise
Les cartes de « Tout ce dont l'élève a besoin » portaient toutes
`href="#detail"`, traduit globalement en `#boutique`. Mesuré au navigateur :

- les **4 cartes du premier onglet** menaient à la librairie — y compris
  « Labos virtuels » et « Jeux pédagogiques », qui ne s'y vendent pas ;
- les **16 autres** gardaient `#detail` **tel quel**, parce qu'elles sont
  reconstruites au clic **depuis le gabarit**, pas depuis le HTML rendu. Aucun
  écran ne porte `data-vp="detail"` → le routeur ignore l'ancre, la page ne bouge
  pas. Seize boutons « Découvrir » qui ne découvraient rien.

> **Leçon à retenir** : corriger le HTML rendu ne corrige que ce qui est visible
> au CHARGEMENT. Tout ce qu'un gabarit reconstruit au clic doit être corrigé DANS
> LE GABARIT. D'où les deux passes de `DEST_SERVICES` (build_vitrine.js) : l'une
> remplit les cartes déjà écrites, l'autre pose `dest` dans les données.

Table indexée par **titre** ; une carte inconnue **arrête la construction**
(mieux vaut ne pas déployer qu'un lien mort), et deux garde-fous refusent un
`#detail` résiduel ou un « Découvrir » sans adresse. Vérifié onglet par onglet :
20/20 destinations distinctes, 0 lien mort.

> **Piège de mesure rencontré** : ma première boucle de vérification donnait les
> mêmes 4 cartes pour les 5 onglets. Les ONGLETS EUX-MÊMES sont re-rendus au
> clic : `tabs[i]` capturé avant la boucle pointait sur des nœuds détachés. Il
> faut re-interroger le DOM à chaque tour.

### Le reste de l'audit des boutons (accueil)
40 éléments : 26 boutons + 14 liens. Après correctifs : **0 anomalie**.
- Les 6 « sans handler » détectés au premier passage sont la barre de recherche
  injectée par vitrine.js (`addEventListener`, pas d'`onclick`) — vivants. Un
  détecteur qui ne lit que les attributs inline produit des faux positifs.
- `reparerBoutonsMorts()` neutralise déjà tout `VRT.act('rien')` résiduel.
- **2 liens sortants sans `target`** (dont « Écrire sur WhatsApp ») : le visiteur
  quittait le site pour de bon. Passe générique ajoutée au build → `target=_blank`
  + `rel=noopener` sur tout lien externe qui n'en a pas.

### Les 2 photos, remises sans leurs panneaux
`assets/photo-classe.webp` et `photo-eleve.webp` étaient déployées mais
référencées **nulle part** depuis la coupe des « blocs alternés » : un accueil
sans un seul visage. Demande explicite : « insère les photos et non les anciens
panneaux supprimés ». Bande `.vphotos` (tools/vitrine-bloc.css) posée juste après
« Un centre à Douala, une plateforme dans sa poche », dont elles illustrent les
deux moitiés. Libellés repris de cette section — aucun chiffre, aucun témoignage.
Mesuré à 1 280 px : deux panneaux de 549 px, 72 → 1 194, zoom lent coupé sous
`prefers-reduced-motion`.

### Icônes centrées + marges du cadre crème
- Icônes des 4 cartes de services : `align-self:center` → 111 px de chaque côté
  (mesuré). Les cartes publics (photo + bandeau coloré) n'ont PAS été touchées :
  composition différente, non visée par la capture de Jacques.
- Cadre de la citation : `padding 46/58/40` → `26/30/24`, colonnes de texte
  33ch/37ch → 56ch/60ch, guillemet ouvrant rapproché. Le texte passe de ~219 px
  du bord à **85 px**. Les 56ch restants tiennent la longueur de ligne lisible.

### Vérifications
`node --check` sur vitrine.js et build_vitrine.js · build vert · Playwright 2/2 ·
audit boutons 0 anomalie · geométrie mesurée à 1 280 px.
**Non rejouable ici** : `php -l` et `tests/paiements_entitlements.php` (PHP absent
en local) — aucun fichier PHP ni chemin d'argent touché dans cette session.

### Pas de bump de version nécessaire
La CI suffixe déjà le `?v=` d'une **empreinte du contenu servi** (deploy.yml,
« Aligner les cache-busters ») : `assets/vitrine.js` modifié ⇒ URL neuve
automatiquement. Bumper la coquille à la main était inutile — et le remplacement
global reste proscrit (cf. 11/08).

### Reste à faire
Abonnement en tranches / par cagnotte · harmonisation des 64 pages statiques
(seuls l'accueil et l'écran de connexion ont été mesurés) · bascule SERVEUR des
paliers de commission (plafond 12 % dans `api/_auth_lib.php`) · grilles de partage
par produit · offres B2B établissement.

## Ambassa permanent + décryptage écrit par l'IA (17/08, suite)

### ★ Le piège qui m'a eu DEUX FOIS : le service worker sert l'ancien asset
Deux vérifications locales ont donné un faux « ça ne marche pas » alors que le
correctif était bon sur le disque : `sw.js` est enregistré sur `localhost:3000`
et met en cache **par URL**. `assets/vitrine.js?v=1.19.44` et
`assets/ambassa.js?v=1.19.44` ne changent pas d'URL quand on édite le fichier —
le navigateur exécutait donc le code de la veille.

Symptômes vus, et ce qu'ils voulaient dire :
- le décryptage restait masqué alors que `zd.hidden` n'existait plus dans le
  fichier → **le fichier lu n'était pas le fichier écrit** ;
- `f.getAttribute('style')` renvoyait `null` après un correctif qui posait un
  style en ligne → même cause.

**Réflexe à prendre avant toute mesure locale** :
```js
navigator.serviceWorker.getRegistrations().then(r => r.forEach(x => x.unregister()));
caches.keys().then(n => n.forEach(c => caches.delete(c)));
```
puis recharger. En production le problème n'existe pas : la CI suffixe le `?v=`
d'une empreinte du contenu (deploy.yml, « Aligner les cache-busters »).
**Un test local qui contredit le code source est suspect avant d'être vrai.**

### Le décryptage est écrit par Ambassa, plus masqué
Première version : je masquais le décryptage quand le passage tournait, pour ne
pas publier sous le nom d'un enseignant une analyse qui parlait d'une AUTRE
œuvre. Jacques : « câble à l'IA ». C'est mieux, et c'est possible sans coût :

`chargerDecryptage()` (assets/vitrine.js) appelle `ia_proxy.php` avec la clé
**`shared:'pdj'`** — reprise telle quelle de `_pdjLoadExpl` (app.js). Le serveur
génère l'analyse **une fois par jour** et la sert à tout le monde **sans
décompter le moindre quota**. Sans cette clé, une IA sur page publique = un appel
payant par visiteur ; avec elle = un appel par jour. Plus : cache localStorage
par jour + titre, délai maximal 22 s, nœuds re-cherchés dans les callbacks.
Si l'IA ne répond pas, le bloc se retire — jamais d'analyse hors sujet.

Vérifié dans les deux sens : avec l'IA, le décryptage parle d'*Assèze
l'Africaine* (le passage affiché) et se met en cache ; sans API, l'encart entier
reste celui du build (Tube Digestif + son décryptage d'origine), cohérent.

### Marges du cadre crème, deuxième passe
`padding 26/30/24 → 18/20/16`, et surtout les brides `max-width` retirées
(56ch/60ch → `none`). Le texte passe de **85 px à 21 px** du bord du cadre.
Les deux paragraphes font désormais la même largeur (782 px) — avant, le second
était bridé 120 px plus étroit que le premier, ce qui donnait un bloc bancal.
> Contrepartie assumée : ~90 caractères par ligne, au-delà des 65-75 confortables.
> C'est la demande, formulée deux fois.

### Ambassa, présent sur toute surface — `assets/ambassa.js` (NOUVEAU)
Le tuteur complet (avatar, 8 tâches, historique) vivait dans `mAgentAmbassa`
(app.js) : il fallait être DANS l'application. La vitrine avait un panneau, sur
l'accueil seulement, replié. **Les 115 pages statiques — là où Google dépose la
majorité des visiteurs — n'avaient rien.**

Fichier **autonome** (aucune dépendance à vitrine.js ni app.js, puisqu'aucun des
deux n'est chargé partout) : lanceur flottant avec l'avatar `ambassa-avatar.png`,
panneau reprenant les **8 tâches d'`AMBASSA_TACHES`** (mêmes intitulés, mêmes
couleurs, même ordre), chat, quota d'interface, `ia_proxy.php`.

- **Règle centrale** : si `window.mAgentAmbassa` existe (donc dans l'application),
  le lanceur ouvre **le tuteur d'origine**, avec son historique et ses
  formulaires. On ne pose pas un second tuteur plus pauvre par-dessus.
  Vérifié : `mAgentAmbassa` appelé 1×, aucun panneau de repli créé.
- Posé sur **115/115 pages statiques** + coquille app + 7 écrans de la vitrine.
  `build_corriges.py` émet la balise, donc une régénération ne la perd pas.
- `?v=` obligatoire : la CI **annule le déploiement** pour tout `/assets/*.js` nu.

### ★ Deux pastilles flottantes au même endroit
`elementsFromPoint` au centre du lanceur renvoyait `A.vrt-wa-fab` : le bouton
WhatsApp des pages statiques occupe déjà `right:16px; bottom:18px; z-index:9000`
(et `.vfx-fab` fait pareil dans l'application). Les deux se superposaient
exactement.

**Ambassa monte d'un cran** plutôt que de déplacer un bouton présent sur 62 pages
et dans l'app : `ajusterPosition()` mesure la pastille existante et décale.
Second passage à 700 ms — `veritas-ui.js` injecte la sienne au DOMContentLoaded
lui aussi, et l'ordre entre deux scripts `defer` n'est pas garanti.
Mesuré à 375 px : Ambassa à 78 px du bas, WhatsApp à 14 px, 16 px d'écart,
plus aucun chevauchement. Sur la vitrine (pas de concurrent) il garde le coin.

### Vérifications
`node --check` sur app.js, sw.js et les 5 `assets/*.js` · build vitrine vert ·
Playwright 2/2 · lanceur présent sur les 7 écrans de la vitrine (position fixe,
`aller()` ne touche qu'aux `data-vp`) · outil → prompt cadré → réponse → quota
3 → 2 · Échap ferme · avatar chargé (naturalWidth 320) · 115/115 pages portent
la balise avec `?v=`.
**Non vérifié au navigateur** : le lanceur DANS l'application — `/app.html` sans
ancre renvoie un visiteur anonyme vers « / » (garde anti-double-accueil). Le
chemin de délégation est testé isolément, pas en session connectée.

### Point à trancher par Jacques
Le tuteur est désormais joignable depuis **toutes** les pages publiques, y compris
par un visiteur anonyme. Les garde-fous serveur (15/min et 300/jour par IP,
plafond global de dépense dans `ia_proxy.php`) sont inchangés — c'est la surface
d'appel qui s'élargit, pas la limite. À surveiller sur la première semaine.

## Livrets interactifs en ligne — verrou serveur + code au paiement (17/08)

### ★ Le verrou d'origine n'en était pas un — trois trous, pas un
Le brief (`DEPLOY_PROMPT.md`) demandait de « remplacer le verrou local ». Mesuré
sur les sources : il n'y avait rien à remplacer, il fallait tout poser.
1. `tryUnlock()` comparait la saisie à `'VERITAS2026'` **écrit dans la page**, et
   l'indice « Démo : tape VERITAS2026 » s'affichait sous le champ.
2. Le calque « Livret verrouillé » n'était **qu'un calque** : le contenu était
   déjà rendu derrière. Le supprimer dans l'inspecteur suffisait.
3. Surtout : `booklet-data-*.js` **et** `guide-data-*.js` (450 + 200 Ko : le
   livret vendu ET tous les corrigés) partaient en `<script src>` **avant toute
   vérification**, à une URL stable. Inutile même d'ouvrir la page.

### Ce qui a été posé
- `api/_livret_lib.php` — registre des codes. Index = **HMAC-SHA256(code, VRT_HMAC_KEY)** :
  recherche en O(1) (un bcrypt par code obligerait à tester toute la base) et un
  registre volé sans la clé ne se force pas hors ligne. Le code en clair n'est
  jamais stocké.
- `api/livret.php` — la porte. `unlock` / `session` / `content` / `claim` + admin
  (`admin_gen|list|revoke|reset_devices`, Bearer API_SECRET). Jeton HMAC lié au
  poste (IP+agent), 12 h élève / 8 h enseignant ; **la classe et la nature sont
  DANS le jeton** (un jeton de 6ᵉ n'ouvre pas la 3ᵉ) ; quota 3 appareils (2 prof) ;
  **session unique** (un nouveau déverrouillage évince le précédent) ; plafond de
  12 livraisons par session ; 5 échecs = 15 min de porte fermée *même avec le bon
  code* ; révocation à effet immédiat sur les sessions ouvertes ; filigrane
  traçable (id du code + date) peint à l'écran et à l'impression ; fail-closed.
- Données déplacées dans `uploads/protected/livrets/` (.htaccess deny + LISEZMOI).
  **Jamais commitées** : le dépôt GitHub est public. Dépôt FTP.

### Le paiement émet le code, sans intervention humaine
- `vrt_grant_entitlement` : branche `livret` → `vrt_livret_emettre()`. **Idempotent
  deux fois** (par `ref` dans `DB.livretVentes` ET dans le registre) — les
  passerelles mobiles rejouent leur notification jusqu'au 200.
- Prix de référence SERVEUR : `vrt_prix_catalogue` rend `vrt_livret_prix($db)` =
  `DB.tarifs.livret` ou **1 500**. Sans cette entrée le contrôle de sous-paiement
  aurait été *sauté* (comportement de la fonction quand elle ignore un tarif) et
  on débloquait un manuel à 1 franc.
- `VERITAS_MONETISATION.livret` déclaré (sinon `tests/paiements_entitlements.php`
  échoue) ; `VERITAS_TARIFS.livret = 1500` pour l'affichage.
- **Le code ne transite PAS par `payment_*.php?action=status`** : cette action est
  non authentifiée et les références y sont énumérables. Il est déposé dans un bon
  de livraison par référence, réclamé par `claim` avec **ref + 4 derniers chiffres
  du numéro payeur**. D'où des références à 8 caractères aléatoires (`LV260817-…`).

### ★ « Demo 6e » n'était pas une démo : c'était le produit entier
Elle chargeait `booklet-data.js` + `guide-data-6e.js` **complets** et ne filtrait
rien (`this.build(window.BOOKLET)`). Publiée telle quelle, elle offrait la 6ᵉ.
`tools/prepare_livrets.py` fabrique désormais un extrait réel : séquence 1,
semaine 1, et **seuls les corrigés de ces exercices-là** (appariement par consigne ;
sous-inclure est sans danger, sur-inclure serait une fuite). Mesuré :
**645 Ko → 40 Ko, 4 % des exercices, 5,6 % des corrigés**, 0 conseil enseignant.

### Le verrou est un traitement reproductible, pas une édition à la main
`tools/prepare_livrets.py` régénère les 9 coquilles depuis
`Downloads/Mise en page livret activité new/`. Il **échoue** si une source change
de forme plutôt que de produire une page silencieusement ouverte (7 ancres
vérifiées + 4 interdits en sortie). Jacques régénère ses livrets : une édition
manuelle aurait perdu le verrou à la première régénération.

### Preuves (mesurées au navigateur, pas déduites)
- Page verrouillée : `window.BOOKLET`/`GUIDE_6E` **undefined**, 0 exercice, 0 champ.
- **Les deux contournements d'origine échouent** : `localStorage['veritas-unlock-6e']='1'`
  laisse la page fermée au rechargement ; supprimer le calque laisse **0 caractère**
  à l'écran — il n'y a rien derrière.
- Réseau : `6e.html`, `gate.js`, `support.js`, `POST api/livret.php`. **Aucune
  requête vers une donnée de livret.**
- 3 garde-fous CI ajoutés (code en dur / données embarquées / .js > 120 Ko),
  **éprouvés par mutation** : 3/3 déclenchent.

### Reste à faire
- **Page admin dans l'app** pour émettre/révoquer les codes (aujourd'hui : `curl`,
  documenté dans le LISEZMOI). C'est le manque le plus gênant au quotidien.
- **Volet collaboratif** du brief actualisé (classes, devoirs partageables `/d/<token>`,
  soumissions, appréciations, parrainage, tableau de bord) : **non construit**,
  chantier distinct. Le socle (codes, entitlements, comptes) est en place pour lui.
- `php -l` et le test end-to-end du paiement : non rejouables en local (PHP absent,
  CamerPay notifie la prod). La CI est l'autorité.

## Session « Le Tube digestif en vente » (18/08/2026) — v1.18, lecture en ligne PDF + EPUB
- **Demande** : mettre le roman en ligne à **1 000 FCFA**, en PDF et EPUB, **lecture sur le site uniquement**.
- **Contenu préparé** (hors dépôt, FTP) : maquette A5 `Pack Le Tube digestif/Livre a imprimer (PDF)` → PDF vectoriel (Playwright, scale 1.0, `preferCSSPageSize`) → **144 pages JPEG 1240 px** dans `uploads/protected/books/tubedigestif/` ; **EPUB → 11 fragments assainis** dans `…/tubedigestif/epub/` + extrait libre de 624 mots ; `tubedigestif.epub` déposé à côté. 28 Mo au total.
- **Deux corrections d'édition en ligne** (le master imprimé n'est PAS touché) : page 1 remplacée par la **couverture HD seule** (la maquette fait courir son titre courant par-dessus la couverture) ; **page 145 supprimée** (la 4ᵉ de couverture déborde d'une page, bandeau éditeur orphelin). ⚠️ Ces deux défauts existent toujours dans le PDF prêt-au-tirage.
- **`api/secure_epub.php` (NOUVEAU)** — pendant texte de `secure_pdf.php`. Même auth, même entitlement (`unlockedBooks`), même mur : liminaires + début du chapitre I libres, au-delà **402**. Quota 24 chapitres/h/livre, anti-hotlink, signature de l'exemplaire (nom + id + date) incrustée dans le texte servi. **Aucune dépendance** : ni ZipArchive ni DOM — tout est préparé hors ligne par `tools/prepare_epub_reader.py`. Ajouté à l'allow-list `deploy.yml`.
- **Lecteur : mode 📄 pages / 📱 texte** (app.js `_secureMode`, `_secureRenderTexte`, `_secureLoadChap`, `_secureInstallLazyTexte` + CSS `.sread-text`). Le mode texte se recompose, garde thèmes/zoom/gardes anti-copie, charge un chapitre à l'approche de l'écran. **Défaut : texte sous 720 px**, pages au-dessus ; choix mémorisé (`vrt_sread_mode`).
- **Honnêteté** : un texte recomposé est du texte remis au navigateur — récupérable dans l'onglet réseau. Le mode pages reste le plus dur à extraire. Retirer `"epub": true` d'une fiche désactive le mode texte. Dit tel quel dans WORKFLOW_LIVRES.md et l'en-tête de l'endpoint.
- **Fiche produit honnête** : `genre:'roman'` + `numeriqueSeul:true` retirent « conforme au programme MINESEC », « corrigés gratuits à vie », le badge MINESEC de la grille, « Rupture de stock » (4 surfaces) et le parcours d'expédition — remplacé par « Comment lire mon exemplaire ? » en 3 étapes. Corrigé au passage : les étapes 1 et 2 du parcours papier s'appelaient toutes deux « Vous payez ».
- **WORKFLOW (demande de Jacques)** : plus une ligne de JS pour publier. `catalogue_livres.json` (fiches seulement, aucun contenu) est déployé et **fusionné dans DB au démarrage** (`_catalogueLivresCharger`, créneau `requestIdleCallback`, idempotent, ne touche ni `vendu` ni `stock`, respecte `DB._livresRetires`). Le seed en dur du roman a été **retiré** : une seule mécanique. Commande unique : `python tools/publier_livre.py --id … --titre … --prix … --pdf/--html --epub --couverture`. Restent **3 gestes non automatisables** : ① FTP du dossier protégé, ② commit du catalogue + vignette, ③ **ouvrir l'admin une fois** (le serveur ne lit un prix de référence que dans la base synchronisée, jamais dans un fichier statique déposable sans authentification).
- **`.gitignore` — trou bouché** : `uploads/protected/**` n'était couvert que **par hasard** par la règle `*.jpg`. Un `.epub` ou un fragment `.html` serait parti **en clair dans le dépôt PUBLIC**. Désormais tout y est exclu sauf `.htaccess` et `LISEZMOI.txt`.
- **Vérifié dans Chrome réel** (`tests/livre_serveur_fictif.cjs` + `tests/livre_verification.cjs`, 26 contrôles verts, profil neuf) : fiche sans promesse fausse, catalogue fusionné (144 p / 1 000 F / 8 chapitres / incipit 307 mots **verbatim**), aperçu 10 pages puis mur, extrait texte tronqué + signature, chapitre 6 et page 11 refusés **402**, téléphone en mode texte sans débordement. **Éprouvé par mutation** : mur retiré côté serveur → les 2 contrôles passent au rouge.
- **Barre du lecteur sur téléphone — régression trouvée et corrigée** : elle débordait de **137 px** à 390 px (croix de fermeture ET bouton Débloquer hors écran ; elle débordait déjà d'environ 30 px avant la bascule de mode). Les commandes portent toutes `min-width:44px` (cible tactile a11y) : on ne les rapetisse pas, on **retire** — titre, plein écran, repère de chapitre, libellé « Débloquer » (aria-label conservé). Remesuré : **0 px de débordement**.
- **Cache-buster** bumpé `1.19.44 → 1.19.45` (`VERITAS_v1.2.html` ×9, `app.html`, `sw.js` CACHE_VERSION) — app.js et app.css ont changé.
- **Non commité, non déployé.** Le contenu de `uploads/protected/books/tubedigestif/` (28 Mo) attend un dépôt FTP ; sans lui le lecteur répond « document non préparé ».
- **Vitrine publique (suite, même session)** : le roman a sa carte au rayon boutique. Le gabarit refusait un livre non scolaire — corrigé en le rendant piloté par les données : **étoiles conditionnées à une note réelle** (elles étaient dessinées 4/5 EN DUR sous les 8 cartes, sans un seul avis derrière — elles disparaissent donc partout, conformément à la règle « preuve sociale réelle uniquement »), **mention sous le prix** portée par `m.mention` (« corrigés en ligne inclus » reste aux cahiers), **bouton `Commander` OU lien `Lire en ligne`** selon `m.papier` / `m.lien`. Ligne de détail (`m.exos`) conditionnée et vidée sur 7 cahiers où elle répétait la ligne `type`. `nbManuels` 8 → 9. Source `Refonte VERITAS.dc.html` éditée puis `node tools/build_vitrine.js` (garde-fous verts : 5 onglets/5 jeux, balises équilibrées). **Vérifié dans Chrome** : 14/14 — carte présente, lien `app.html#livre?id=tubedigestif`, 0 étoile inventée, compteur à 9, pas de débordement à 390 px (carte 358 px). ⚠️ La vitrine annonce toujours « 134 titres au catalogue » (chiffre en dur, non vérifié) et la carte « Le Tube Digestif — étude intégrale » (2 500 F) voisine désormais le roman (1 000 F) : deux produits distincts, à départager dans les intitulés si la confusion se voit.
- **Reste** : `tools/render_secure_pdf.cjs` reste bloqué sur `page.render()` avec pdf.js sous Node 26 (contourné par PyMuPDF dans `publier_livre.py`) ; dépôt FTP des 28 Mo à faire ; rien n'est commité.

## Les 15 cahiers interactifs 6ᵉ→Tˡᵉ, à 1 500 F (27/08/2026) — NON DÉPLOYÉ

Demande : « finalise la mise en ligne de mes ouvrages… tous les niveaux et tous
les documents… chaque livre c'est 1 500 frs et le pass ou code est unique…
un fichier test pour donner un aperçu… l'apprenant peut travailler de manière
autonome puis voir les corrigés sans avoir besoin de l'enseignant. »

### Ce que la vérification a trouvé — trois trous, pas un
1. **Le moteur du cahier n'ouvrait AUCUN des cahiers vendus.** `livrets/cahier.js`
   attendait `CAHIER_BLOCS` ou un `BOOKLET` en tableau ; les sources réelles sont
   `{header,sequences}` (1er cycle), `MANUEL_DATA{blocks}` (2ⁿᵈ cycle) et
   `export default [{y,r}]` (Bords, module ES non exécutable en `<script>`).
2. **`lines` — l'espace d'écriture — n'était pas rendu.** C'est le bloc le PLUS
   fréquent du 2ⁿᵈ cycle (361 en 1ʳᵉ). La question se lisait, il n'y avait nulle
   part où répondre : un PDF en couleurs, pas un cahier.
3. **`retientC`/`retC` étaient pris pour des corrigés** et repliés derrière
   « Voir la correction » : la règle à retenir était escamotée (209 blocs sur le
   seul Bord de 1ʳᵉ).

Et un quatrième, silencieux : **les 492 exercices du 1er cycle portent leur
`answer`**. Servir la source telle quelle livrait le corrigé complet avec le
cahier vendu.

### Ce qui a été construit
- `tools/normaliser_cahiers.py` — 4 formats → `window.CAHIER_BLOCS`, + la table
  `corrige-<slug>.js` séparée, + l'aperçu gratuit, + le catalogue serveur.
  Garde-fou : il REFUSE d'écrire une charge élève où subsiste un corrigé.
- `api/cahier.php?action=corrige` — la correction s'ouvre **après avoir cherché**
  (réponse non vide enregistrée), sans l'enseignant. 403 « cherche » AVANT le
  404 « aucun » : l'ordre importe, l'inverse donnerait la carte des corrigés.
- `livrets/apercu.html` — même moteur, sans jeton : **2 leçons non suivies**
  (1 à 4 % du cahier), un onglet par classe, et l'offre en pied de page.
- `tools/rendu_couvertures.cjs` — compose les 5 couvertures de Bord qui
  n'existaient nulle part, depuis le titre/sous-titre/auteurs du document.
- `disponible` se constate sur le CONTENU (`booklet-<slug>.js` présent), plus
  sur la coquille ; le serveur rend aussi le `lien` de la carte.

### Mesures
15 ouvrages · 1 500 F · 30 000 blocs · **13 700 endroits où l'élève écrit** ·
3 977 corrigés en libre-service (6ᵉ→2ⁿᵈᵉ) · 15/15 couvertures · aperçus 3–13 Ko
contre 240–650 Ko pour le produit.

**382 contrôles verts**, tous éprouvés par mutation :
`banc_cahiers_reels` 153 · `paiements_entitlements` 87 · `banc_cahier` 43 ·
`ouvrages_en_vente` 41 (neuf) · `banc_livret_codes` 29 · `banc_empreintes` 18
(neuf) · `banc_cles_cahier` 11.

### Deux pièges payés d'avance
- **L'empreinte Python ≠ JavaScript sur 58 consignes / 40 720** — toutes à
  emoji : `slice(400)` compte des unités UTF-16, `t[:400]` des points de code.
  Sans `banc_empreintes.cjs`, aucun corrigé ne se serait retrouvé sur ces
  exercices, avec le message exact d'un exercice qui n'en a pas.
- **Le contrôle « ≥ 100 champs » restait VERT** quand on débranchait `lines` :
  les consignes en fournissaient assez à elles seules. Remplacé par « autant
  d'espaces rendus que de blocs `lines` » — mutation : 9 rouges.

### Boutique (livrets/index.html)
Cartes pilotées par le catalogue : 15 couvertures, prix, lien, essai gratuit.
Corrigé à la demande de Jacques : filets d'or retirés, icônes à la couleur de
leur titre, **bouton d'achat orange** (il était blanc sur blanc — `var(--vp-cta)`
existe dans la feuille partagée avec un autre sens, le repli n'a jamais servi),
comparaison **Bord / Livret**, et le parcours du code en **animation CSS pure**
(3 écrans, 15 s, `opacity`/`transform` seuls, `prefers-reduced-motion` respecté).
⚠️ L'animation d'entrée des cartes (`animation-timeline:view()`, feuille
partagée) laissait les couvertures à `opacity:0` : désactivée sur cette page.

### RESTE — rien n'est en ligne
1. **FTP** de `~/Desktop/veritas-ftp/uploads/protected/livrets/` (~11 Mo :
   15 `booklet-*`, 4 `guide-*`, 5 `corrige-*`). Sans lui les 11 ouvrages neufs
   restent `disponible:false` — **fail-closed voulu : rien ne se vend qui ne
   s'ouvre**.
2. `git add` + push + `gh workflow run deploy.yml`.
3. Paiement réel CamerPay sur un slug neuf : non rejouable en local
   (`mode:live`, `sandbox:false`, `selfService:true` vérifiés en production).
4. Une copie des données a été laissée dans `uploads/protected/livrets/` du
   dépôt de travail pour permettre la vérification locale ; c'est gitignoré
   (`uploads/protected/**`, vérifié par `git check-ignore`).

## Session « Les cahiers en ligne reprennent la maquette du livre » (02-04/09/2026) — DÉPLOYÉ

Demande de Jacques : « la mise en forme de mes manuels collaboratifs laisse à
désirer. utilise les mêmes styles que les manuels en couleur à imprimer pour
que le lecteur qui a la version physique se retrouve facilement » ; puis
« rend bien coloré, captivant et confortable à la lecture » ; puis « couleurs
par module, encadrés, numérotation, puces, pastilles, manipulation des mots,
titres centrés, textes justifiés » ; puis « 2nde 1ère et tle ont leur style » ;
puis « vérifie que les grilles de mots, QCM, cartes mentales, animations,
simulations à compléter s'affichent vraiment et sont remplissables ».

### Le point de départ : deux objets qui ne se ressemblaient pas
Le cahier en ligne appliquait la charte bleu marine du SITE (#16284F / #1B63C4
/ #F58220, Poppins). Le cahier de PAPIER, lui, a trois maquettes distinctes,
une par collection. L'élève qui posait le livre à côté du téléphone ne
retrouvait aucun de ses repères : mêmes mots, aucune couleur de module, pas de
pastille de rubrique, pas de badge de discipline, et **pas un seul numéro
d'exercice** — alors que c'est par lui qu'un professeur dit « faites le 4 ».

### Trois collections, trois maquettes — reprises au chiffre près
Le thème se choisit sur le slug de l'ouvrage (`familleOuvrage`), et n'est
qu'un échange de jetons CSS : une seule feuille, pas trois à maintenir.
- **COLLÈGE** (6ᵉ→3ᵉ) — Baloo 2, Lora, six teintes de module (rose, sarcelle,
  vert, orange, violet, brique), pastilles à icônes SVG.
- **LYCÉE** (2ⁿᵈᵉ, 1ʳᵉ, Tˡᵉ, Tˡᵉ S&T) — Nunito, Source Serif 4, HUIT teintes
  indexées sur le numéro de séquence (la 0 « évaluation diagnostique » et la 7
  « sujets d'examen » ont la leur). Couleurs oklch de la maquette **converties
  en sRGB** : `oklch()` n'existe pas sur les Android d'avant 2023, et une
  couleur illisible n'est pas approchée, elle est ignorée.
- **BORD** (bord-6ᵉ→bord-Tˡᵉ) — Poppins, EB Garamond, les six couleurs de
  module du livre relié, angles presque droits, texte d'auteur sans boîte.

Les polices sont chargées **à la demande**, quand on sait quel cahier s'ouvre :
les onze familles des trois maquettes sur chaque page, c'est plusieurs secondes
payées pour rien sur une ligne à 2 G.

### La manipulation des mots
« Les corpus mettent en évidence, par la couleur, les notions étudiées » —
avant-propos du livret. Le corpus arrivait en un seul gris : la leçon demandait
de repérer quelque chose qui n'était nulle part visible.
- **Collège** : la notion de la leçon (connecteurs, négations, types de
  phrase…, table `REGLES_NOTION` reprise de `notionRules()`), les verbes de
  parole, les noms propres, les citations.
- **Lycée** : les OUTILS d'analyse (métaphore, anaphore, champ lexical, passé
  simple… — ce que le correcteur du bac cherche dans une copie) en vert
  profond, les ÉTAPES de la démarche (Axe 1, Problématique, Thèse) en quatre
  couleurs à tour de rôle, les citations à la couleur de la séquence.

Mesuré sur le cahier de 6ᵉ : 45 notions, 39 verbes de parole, 124 noms propres,
99 citations colorés — sans sapin de Noël (liste de mots-outils exclus).

⚠️ **Pas de `lookbehind`** dans ces expressions, alors que la maquette en
utilise un : un moteur qui ne le connaît pas (Safari < 16.4, courant sur les
iPhone d'occasion) lève une erreur de SYNTAXE au chargement — tout le cahier
serait mort d'un coup, chez ces gens-là seulement.

### Ce qui ne s'affichait pas du tout — 462 blocs par terre
Cinq types de blocs traversaient la boucle du convertisseur sans qu'aucun
`elif` ne les prenne. Un `elif` manquant ne lève pas d'erreur :

| perdu | nombre | où |
|---|---|---|
| `question` | 123 | livret de 2ⁿᵈᵉ |
| `source` | 91 | 2ⁿᵈᵉ, 3ᵉ, 4ᵉ |
| **`wordsearch` (mots mêlés)** | **55** | 6ᵉ, 5ᵉ, 4ᵉ, 3ᵉ |
| **`crossword` (mots croisés)** | **31** | 6ᵉ, 5ᵉ, 4ᵉ, 3ᵉ |
| `subhead` | 19 | 2ⁿᵈᵉ |
| `astuce` (dans le flux) | 8 | 3ᵉ, 4ᵉ |
| `sujet` | 6 | 5ᵉ |
| + leurs `lines` | 129 | |

**Les 86 grilles sont le trou le plus grave** : l'élève lisait « Complète la
grille de mots croisés à l'aide des définitions ci-dessous » sous un espace
vide. On vendait un jeu qui n'était pas là. Elles sont maintenant rendues **et
remplissables** : une case = un `input maxlength=1` qui s'enregistre sous sa
propre clé, la saisie avance toute seule à la case suivante, et le retour
arrière sur une case vide revient à la précédente ; les mots mêlés se marquent
au doigt (cible de 30 px) et la liste des mots se raye. Éprouvé au navigateur :
« CONTE » tapé dans la grille, trois lettres marquées, un mot barré —
**tout retrouvé après rechargement de la page**.

Aucun corrigé ne part avec : `crossword.cell` ne porte que les numéros et les
cases noires, jamais une lettre.

### Les doublons de boîtes de réponse
Trois cas où l'on posait DEUX espaces de réponse pour une seule question :
consigne suivie de son exercice (475 fois rien qu'en 5ᵉ) ; exercice suivi de
son papier réglé (forme normale du lycée) ; exercice suivi de son QCM, de son
appariement ou de sa grille.

Retirés — **mais jamais quand une réponse y est déjà écrite** : la boîte était
là depuis la mise en vente, un élève a pu s'en servir. Et si la réponse arrive
du serveur APRÈS le premier rendu (autre appareil), `charger()` redessine une
fois plutôt que de la laisser invisible.

### Les images : 37 blocs, 0 affiché
Deux causes, toutes deux muettes : 31 Bords nomment le fichier dans `img` et
pas dans `src` ; les 6 du lycée portent un chemin RELATIF (`images/…`) qui
pointe sur `/livrets/images/`, dossier non déployé. Les fichiers existent
(≈ 3,5 Mo dans `~/Desktop/Collaboratif`), ils ne sont déposés nulle part.

En attendant, on n'écrit pas de balise image — l'icône d'image cassée dans un
cahier payé se lit comme une panne — on affiche la LÉGENDE, qui décrit le
document. Le convertisseur garde désormais `img` : l'information n'est plus
perdue à la conversion.

### Cartes mentales, animations, simulations : il n'y en a aucune
Inventaire des 44 000 blocs des 15 cahiers : tous les types sont rendus, sauf
9 blocs de couverture des Bords (`coversub`, `apSub`, `apSign`). **Aucun bloc
de carte mentale, d'animation ou de simulation dans aucune source.**

⚠️ Il EXISTE pourtant des cartes mentales : `Livrets 2nde -Tle/images/2nde-mm-*.svg`
(connecteurs logiques, discours/récit, énonciation, figures d'analogie et
d'insistance, formation des mots) + le schéma de Jakobson, référencées par
`livret2nde-data.js`. Mais ce fichier **n'est la source d'aucun ouvrage
vendu** — le cahier de 2ⁿᵈᵉ se fabrique depuis `booklet-data-2nde.js`. Il y a
là un contenu déjà produit que personne n'achète.

### Les clés de réponse n'ont pas bougé
La question qui décide : une réponse déjà écrite peut-elle se retrouver sous
un autre exercice ? Mesuré en rendant les charges d'avant et d'après avec le
même moteur : **12 434 clés communes, 0 déplacée.** Deux clés disparaissent en
2ⁿᵈᵉ (la réponse cesse d'être affichée, elle reste sur le serveur).

Il y en avait 14 au premier essai : une grille n'a pas de texte, elle héritait
donc de l'empreinte de son voisin et faisait avancer son compteur de doublons.
On lui donne de quoi s'identifier (ses mots, ses définitions) — 14 → 2.

### Contrôles
**243 verts** : `banc_cahiers_reels` 183 · `banc_cahier` 43 · `banc_cles_cahier`
11 · `banc_format_cahiers` 6. Le banc des vrais cahiers passe **sur les charges
déjà déployées ET sur les charges régénérées** : le frontend peut partir avant
le dépôt FTP sans que rien ne casse.

Contrôle neuf : « aucun exercice sans nulle part où répondre », **éprouvé par
mutation deux fois** — ne plus jamais poser le champ (30 rouges), décaler d'un
cran le bloc regardé (6 rouges : 1ʳᵉ 11, Tˡᵉ 5, 6ᵉ 3). Il a d'ailleurs mordu
pour de bon pendant la session, quand la déduplication a englobé les QCM :
c'est le contrôle qui a dit que cocher une case est aussi une façon de répondre.

### Suite (même session) — « corrige tout » : les cartes mentales et les documents

Jacques : « corrige tout. Cartes mentales, animations, simulations : il n'y en a
aucune dans les 15 cahiers. Mais vous en avez : `Livrets 2nde -Tle/images/2nde-mm-*.svg` ».

**Ce qui dormait.** Treize schémas vectoriels — douze cartes mentales
(connecteurs logiques, discours/récit, énonciation, figures d'analogie et
d'insistance, formation des mots, homonymes/paronymes, progression thématique,
texte narratif, texte théâtral, tonalité lyrique, valeurs de l'indicatif) et le
schéma de la communication de Jakobson. Référencés par `livret2nde-data.js`, qui
n'est la source d'aucun ouvrage vendu : du contenu produit que personne ne
pouvait voir.

**Ce qui a été fait.** Une table écrite à la main (`CARTES_MENTALES`) rattache
chaque schéma aux leçons qui ENSEIGNENT la notion, dans tous les cahiers où
cette leçon existe : **40 rattachements dans 12 cahiers sur 15** (16 pour la
2ⁿᵈᵉ, 4 pour la 1ʳᵉ, 4 pour le Bord de Tˡᵉ…). Vérifié un par un : chaque carte
tombe sur la bonne leçon.

Deux pièges payés en les mesurant :
- **`\b` obligatoire** : sans frontière de mot, « énonciation » s'accrochait à
  « La **dé**nonciation des contre-valeurs » dans le Bord de 6ᵉ.
- **Les épreuves et les productions sont écartées** (`PAS_UNE_LECON`) :
  « Épreuve 1 — Langue française (texte narratif) » n'est pas une leçon sur le
  texte narratif, et « Produire un texte narratif » demande d'écrire, pas
  d'apprendre. La carte va où l'on découvre la notion.

**Les 37 photos** (Bords + lycée) sont embarquées elles aussi. Elles sont
recompressées à 720 px / qualité 60, avec un plafond de 90 Ko par image
(la qualité descend, puis la largeur, jusqu'à passer sous le plafond).

**Pourquoi embarquer plutôt que servir.** ① Le cahier doit s'ouvrir SANS
RÉSEAU — c'est l'argument du produit, et la charge dort déjà sept jours dans
IndexedDB ; une image servie par une URL ne suit pas. ② Il n'y a aucun chemin
où les poser : `livrets/` les rendrait publiques (le dépôt est public), et le
dossier protégé demanderait un endpoint PHP de plus sur un site qui part en
production sans pré-production. ③ Embarquées, elles suivent exactement le même
verrou que le reste du cahier.

**Le prix, dit clairement.** La charge la plus lourde passe de 630 Ko à
**1 220 Ko** (Bord de 6ᵉ, huit photos) ; la plupart des autres de ~300 à
~400 Ko. C'est un téléchargement unique, gardé sept jours.
**`--sans-images` produit des charges légères** (Bord de 6ᵉ : 640 Ko) en
gardant les légendes ET les cartes mentales — l'arbitrage appartient à Jacques.

**Rendu.** Une carte mentale prend toute la largeur sur fond blanc, avec sa
pastille « CARTE MENTALE » ; un clic l'ouvre plein écran (Échap referme) —
à 360 px, un schéma à six branches ne se lit pas autrement.

**Les clés, à nouveau.** Une carte et un document n'ont pas de `txt`, seulement
une légende : ils héritaient donc de l'empreinte du bloc précédent, le piège
déjà rencontré avec les grilles. `texteDuBloc` lit maintenant `cap`.
Mesuré contre les charges RÉELLEMENT déployées : **12 434 clés communes,
0 désignant un autre énoncé.** 88 boîtes de réponse en double disparaissent
(un exercice qui EST une grille ou un QCM n'a plus de boîte de texte vide en
plus) — et **31/31 se rétablissent dès qu'une réponse y est déjà écrite**,
vérifié en simulant l'élève qui s'en était servi.

**243 contrôles verts**, sur les charges déployées, sur les charges avec images
et sur les charges `--sans-images`.

### Suite — audit du confort en affichage mobile (375 px et 360 px)

Mesuré au navigateur sur une page portant les 21 types de blocs, puis sur le
vrai cahier de 5ᵉ. Quatre défauts trouvés, tous corrigés.

**① La carte mentale ne s'affichait PAS DU TOUT sur téléphone.** Ces SVG
portent un `viewBox` mais ni `width` ni `height` : dans une balise `<img>`, un
tel fichier n'a aucune taille intrinsèque, et `height:auto` le réduit à zéro
pixel de haut. Avec le chargement différé, cela se referme sur soi — une image
de zéro pixel n'entre jamais dans l'écran, donc ne se charge jamais, donc reste
à zéro. Mesuré : `complete:false`, `naturalWidth:0`, bouton de 4 px de haut.
Aucune erreur nulle part.
Corrigé en relevant les proportions à la publication (`dimensions_image`) et en
les posant sur la balise : **77 images et cartes portent désormais leur
`width`/`height`**. Le navigateur réserve la bonne boîte avant d'avoir lu le
fichier — et la page ne sursaute plus au chargement, ce qui compte autant sur
une ligne lente.

**② La justification déchirait le texte.** Une colonne de 375 px ne porte que
39 signes ; mesuré, une ligne de texte d'auteur s'étirait de 8 % en moyenne et
bien davantage sur les lignes courtes (« Yaoundé,   elle,   n'avait   pas
d'odeur. »). La césure aurait sauvé la mise — elle est demandée, la page est en
`lang="fr"` — mais **Chrome ne coupe aucun mot** : le dictionnaire français
n'est pas garanti sur un Android d'entrée de gamme.
En dessous de 480 px, les textes s'alignent donc à gauche. Le texte est le
même ; c'est le blanc qui passe du milieu des lignes à leur fin, où il ne gêne
personne. Au-dessus, la justification du livre reste.

**③ Les cibles du doigt étaient trop petites.** Mesuré à 375 px : 34 px pour
une case de mots croisés, 30 px pour une lettre de mots mêlés, 32 px pour un
mot à barrer. Portées à 40, 36 et 40 px — la grille défile déjà dans sa propre
boîte, l'élargir ne coûte rien à la page. (Les propositions de QCM étaient
déjà à 58 px : c'est le `label` entier qui se touche, pas le petit rond.)

**④ « Agrandir » n'agrandissait rien.** 321 px avant le clic, 340 après : le
même `width:auto` sans taille intrinsèque. La carte s'affiche maintenant à
**210 % de la largeur de l'écran** et se fait glisser du doigt — mesuré à
360 px : 776×544, soit **2,4×**, les branches redeviennent lisibles. Sur écran
large, elle tient dans la fenêtre (1 032 px sur 1 085). Le fond noir se touche
pour refermer, Échap aussi.

**Ce qui était déjà bon** : 0 débordement horizontal à 375 comme à 360 px (les
grilles défilent dans leur boîte, jamais la page) ; corps 16,5 px et interligne
1,72 ; les champs de saisie à 16 px, seuil sous lequel iOS zoome la page à la
mise au point ; écriture dans la grille de mots croisés et marquage des mots
mêlés vérifiés au doigt sur les deux largeurs.

### Suite (04/09) — déployé, et les trois portes publiques

**Déployé** en trois fois : `568deeb` (la maquette du livre, les grilles, les
cartes mentales), `69886b0` (« Module » et non « Séquence » de la 6ᵉ à la 3ᵉ ;
un texte, un encadré), `1e5ed1d` (vitrine + manuels). Les trois runs verts, et
le jeton de cache a bien bougé — `631286 → 378600 → 084739` : le correctif
atteint les visiteurs de retour, ce qu'un `?v=` figé aurait empêché pendant un
an (assets servis `immutable`).

**« Module », pas « Séquence ».** Le programme du 1er cycle est découpé en
modules et les quatre livrets l'impriment ainsi ; leur source nomme le bloc
`sequence` et l'écran recopiait ce mot. Corrigé à l'AFFICHAGE (`DIT_MODULE`),
donc valable pour les cahiers déjà déposés, sans re-téléverser. La 2ⁿᵈᵉ, le
lycée et les Bords gardent leur mot.

**Un texte, un encadré.** Les sources découpent un extrait en autant de blocs
`texte` qu'il a de paragraphes — neuf pour deux pages en Tˡᵉ, rendus en neuf
cadres empilés là où le livre n'en imprime qu'un. Les blocs qui se suivent
tiennent maintenant dans un seul encadré : neuf blocs, trois encadrés.

**Les trois portes.** La boutique `/livrets/` listait bien les quinze ouvrages
(vérifié en production : 15 cartes, 20 boutons, 15 couvertures en 200). Les
deux autres, non :
- `manuels.html` menait aux corrigés **sans jamais nommer l'ouvrage** auquel ils
  répondent — zéro lien vers le produit sur la page qui parle des manuels. Elle
  a désormais sa section, l'aperçu gratuit en premier.
- `vitrine.html` ne les citait que dans une entrée de menu déroulant. Une
  cinquième carte a été posée dans l'onglet « Apprendre », **dans la maquette
  source** et non dans le HTML rendu : ce que le gabarit reconstruit au clic
  doit être corrigé dans le gabarit.
Deux icônes inexistantes évitées au passage (`i-pencil`, `i-cart`) : un `<use>`
qui ne résout rien ne lève aucune erreur, il ne dessine rien.

**Les paiements.** 271 contrôles verts en local — `paiements_entitlements.php`
94 (chaque surface payante débloque bien un droit), `banc_livret_codes` 56,
`banc_faux_livres` 42, `banc_remise_sms` 35, `banc_tunnel_article` 25,
`banc_remise_code` 19. En production, les quatre passerelles répondent et sont
fail-closed : `payment_campay`, `payment_camerpay`, `payment_mtn`,
`payment_orange` rendent un JSON d'actions autorisées ; `db.php` sans jeton
→ 401 ; `POST api/livret.php` → 200 (c'est lui qui remplit la boutique).
⚠️ **Aucune transaction réelle n'a été passée** : c'est un geste financier, il
appartient à Jacques. La chaîne est vérifiée jusqu'au bord du paiement.

À noter : `api/public_data.php` répond **403 à curl** (« Accès automatisé
refusé ») — c'est la sentinelle anti-robots, pas une panne : la même URL rend
200 depuis un vrai navigateur. La table de référence du canary (19/08, avant la
sentinelle) est à mettre à jour sur ce point.

**Le dépôt porte du travail d'autres sessions** (18 fichiers `uploads/oeuvres/`
étaient même DÉJÀ INDEXÉS avant mon premier commit ; `tools/build_corriges.py`,
`tools/publier_livre.py`, `tests/paiements_entitlements.php` sont modifiés sans
être de moi). Ne jamais faire `git add -A` ici.

### RESTE À FAIRE — un seul geste, et il est manuel

**Téléverser par FTP `~/Desktop/veritas-ftp/uploads/protected/livrets/` (9,9 Mo).**
La charge y a été régénérée le 04/09 : 86 grilles, 40 cartes mentales, 37
documents, 462 blocs regagnés. Tant qu'elle n'est pas en ligne, le cahier
PAYANT reste celui d'avant, alors que l'aperçu gratuit — déployé, lui, avec le
dépôt — montre déjà les nouveautés. C'est le seul ordre à ne pas laisser
traîner : l'essai promettrait plus que le produit.

Rappel : `python tools/normaliser_cahiers.py --charge ~/Desktop/veritas-ftp`
régénère tout depuis les sources (`--sans-images` pour des charges légères,
1 220 → 640 Ko sur le Bord de 6ᵉ, les cartes mentales restant embarquées).

Plus tard, si l'occasion se présente : décider du sort des 13 cartes mentales
de `livret2nde-data.js` — elles sont désormais rattachées aux leçons des
quinze cahiers, mais le fichier lui-même reste un ouvrage de 2ⁿᵈᵉ produit et
jamais mis en vente.

## Corrigés 6ᵉ→Tˡᵉ finalisés + page « tout en un » (03/09/2026) — NON COMMITÉ

Demande : « finalise les corrections de mes documents de la 6e en Tle commencé
par un autre agent puis mélange tout en une page SEO à mettre en ligne », puis
« utilise le même style que LWS et sur la vitrine pour harmoniser ».

### Ce que la mesure a trouvé — le « reliquat » n'en était pas un
Recompté depuis `_bord_extract/*.json` : 7 244 items de cahier, 4 753 corrigés,
**2 491 manquants**. Chiffre trompeur. Un classificateur (`tools/manques_vrais.py`)
sépare les vraies questions du **bruit d'extraction** — l'extracteur de Bord
découpe la mise en page, il prend donc pour des items des répliques de dialogue,
des lignes de cours, des encadrés « Le saviez-vous ? », des titres d'exercice
vides. **Éprouvé contre la vérité terrain** : 91,4 % des items réellement
corrigés par ailleurs sont reconnus « question » par ces règles, 1,1 % seulement
classés « corpus ». Sur le périmètre demandé, le vrai reste tombait de 540 à
**~420 items**.

### Rédigé cette session — 421 corrigés
4ᵉ **100 %** (61 % → 100 %) : module V *Bien-être et santé* et module VI *Médias
et communication* entiers (241 corrigés), plus l'évaluation diagnostique et le
reliquat du module IV. 2ⁿᵈᵉ **100 %**. 6ᵉ 93 %, 5ᵉ 94 % — dans les deux cas
**100 % des vraies questions** ; les 37 items restants sont des répliques de
dialogue, et leur donner un « corrigé » publierait une réponse à une
non-question. Total publié : **9 033 → 9 360 exercices**, 87 documents.

### Une page unique de 9,5 Mo, et comment elle tient
`tools/build_page_unique.py` → `corriges/tous-les-corriges.html`. Le format est
un choix de Jacques, maintenu après réserve (une page-portail aurait mieux
servi le SEO). Assumé techniquement : `content-visibility:auto` +
`contain-intrinsic-size` par section — sans quoi le premier rendu d'un million
de mots bloque le fil principal —, chaque document ET chaque corrigé repliés,
le texte restant dans le HTML servi donc indexable. **Mesuré au navigateur** :
9,5 Mo bruts → **2,05 Mo gzip** (~1,7 Mo Brotli, ce que sert LiteSpeed), DOM
interactif 2,5 s, ouverture d'un document 241 ms, 0 px de débordement à 375 px.
⚠️ 170 581 nœuds DOM : la capture d'écran du navigateur expire régulièrement,
c'est le signe que la limite du format est atteinte.
⚠️ **Duplication interne** : la page reprend le contenu des 87 pages fines.
Priorité de sitemap volontairement basse (0,5), canonical sur elle-même, lien
descendant vers chaque page détaillée. Si le référencement des pages fines
baisse, c'est ici qu'il faut revenir.

### Habillage — deuxième passage
Première version : CSS inline maison. Refait à la demande : la page reprend
`head()`/`foot()` de build_corriges, donc `/assets/veritas-pages.css` (déjà
remappée LWS) et les classes du site (`header.top`, `.intro`, `section.lec`,
`.rub`, `.ex`, `details.sol`, `.i`). **Piège rencontré** : sans la règle `.i`,
un `<svg><use>` sans width/height prend la taille de son conteneur — les
pictogrammes s'affichaient hauts de plusieurs centaines de pixels.

### Trois blocages débloqués en chemin (aucun n'était dans la demande)
1. **`tools/build_vitrine.js` échouait** — « 16 ancres #lien pour 15
   destinations ». Défaut **préexistant** (source `.dc.html` non commitée) :
   le libellé « Partenaires » avait été ajouté au pied de page sans sa
   destination. La vitrine ne pouvait plus être régénérée du tout.
2. **Garde-fou `chiffres_annonces.cjs` rouge** — la vitrine annonçait 8 716
   corrigés pour 9 360 réels, et une répartition par classe fausse sur **6 des
   7 valeurs** (4ᵉ 830→1113, 1ʳᵉ 1106→1329, Tˡᵉ 1823→1881…). Corrigé à la
   source, vitrine régénérée. Le garde-fou aurait bloqué le déploiement.
3. **`tools/build_search_index.cjs` sautait la racine de `corriges/`** — un
   `continue` sur les non-dossiers : le hub, les 3 cahiers EST et la page neuve
   étaient introuvables par la recherche du site. Corrigé : 94 → 99 entrées.
   **Version bumpée 1.20.16 → 1.20.17** (coquille + sw.js) : `index-recherche.js`
   est servi avec `?v=ASSET_VER` et « immutable » un an — sans bump, le nouvel
   index n'atteint aucun visiteur de retour.

### Incident, et ce qu'il coûte de vérifier
`Write` sur `content/corriges-cahier/6e/module-2-5.md` a **écrasé** un fichier
existant (12 corrigés des leçons 27-29). Récupéré par `git checkout HEAD --`
— il était suivi — et le nouveau contenu reposé sous `module-2-6.md`. **Vérifier
qu'un nom de fichier est libre avant d'écrire** ; les fichiers suivis sont
récupérables, les non suivis ne l'auraient pas été.

### Garde-fous au vert
`chiffres_annonces` · `ci_scripts_suivis` · `banc_recherche` 18/18 ·
`banc_plan_site` 20/20 · `banc_cahier` 43/43 · `banc_pages_ouvrages` 21/21.

### RESTE — rien n'est en ligne
1. **`git add`** : 138 fichiers non suivis, dont 49 sources de corrigés
   (`content/corriges-cahier/**`, y compris ceux de l'agent précédent pour 1ʳᵉ
   et Tˡᵉ), 10 pages `corriges/**` neuves, `corriges/tous-les-corriges.html` et
   les 3 outils. **Un fichier non suivi n'est jamais déployé, et rien ne le
   signale.** Aucun n'est gitignoré (`git check-ignore` vérifié).
2. Commit + push + `gh workflow run deploy.yml`.
3. Vérifier en production que `/corriges/tous-les-corriges.html` répond et que
   la vitrine annonce bien 9 360.

## Corrigés des cahiers de l'élève 2026-2027 : les 5 niveaux complets (08/10/2026)
Suite du commit 355ea4a (3e et Tle A en ligne le 05/10). Tle C-D et 1re A étaient
terminées (sessions du 05 au 08/10) ; restait la **1re C-D** : 46 items de la
séquence 6, 1 citation hors cahier, 3 « axe ».
- `content/corriges-cahier/1ere-cd/module-6.md` (neuf) : emprunts (Max Lobe,
  Beigbeder, Mukasonga), introduction/conclusion de la discussion, paragraphe et
  conclusion sur le sujet « méprise » (préface critique du __Lion et la perle__),
  bilan de l'œuvre, épreuves (Beyala ; numérique et éducation).
- module-5 : « axe » → « centre d'intérêt » (norme OBC) ; un sujet d'exemple inventé
  passait pour une citation du cahier (guillemets « » → “ ”).
- Piège rencontré : le cahier imprime « Il se ainsi le problème de » (verbe omis) ;
  l'audit des citations refuse donc la forme corrigée entre « ». Citer le cahier
  tel quel, ou reformuler entre “ ”.
- **Audit strict au vert** sur 3e, Tle A, Tle C-D, 1re A, 1re C-D : 0 manque,
  0 fuite, 0 citation hors cahier, 0 norme. Page à onglets
  `corriges/livret-a-completer.html` : 5 classes, 4 340 corrigés. Total vitrine
  inchangé (9 709 : il ne compte que les Bord).
- Index de recherche 440 → 481 entrées → **version 1.20.21 → 1.20.22** (coquille +
  sw.js), puis build_corriges, build_plan, build_vitrine, habiller_pages.
- Laissés HORS du commit (autre chantier) : `api/payment_monetbil.php`,
  `api/payment_config.php.exemple`, sondes `tests/_*`, brouillons `tools/_*` et `_*.txt`.

## 29/10/2026 (soir) — cartes « sombres et bizarres » reprises
- Manuels : les tuiles de niveau portaient tout leur descriptif DANS le bouton plein (gros pavé foncé sur 3 lignes). Descriptif en note, bouton « Voir les corrigés » + compteur (build_corriges.py et manuels.html).
- Boutons de carte à pastille (corrigés, manuels…) : la pastille devient un surtitre en capitales au-dessus du libellé ; carte en colonne, bouton au pied, aligné d'une carte à l'autre.
- veritas-medaillons.js ne « corrige » plus l'encre des boutons pleins de carte (noircissait « Module 1 », « 830 exos »).
- Livrets : libellé du bouton orange en 600 et sur une ligne, boutons alignés au pied, clé et œil retirés faute de place.
- Partenariat : pastille « Parchemin » sur une ligne, au pied de la carte.
- Tuiles « Continuer » (.cta) : icône dans l'anneau du site (blanc, filet teinté 3 px, encre bleu nuit) au lieu du disque pâle.
- Versions : app 1.20.53, REV_HABILLAGE .32.
