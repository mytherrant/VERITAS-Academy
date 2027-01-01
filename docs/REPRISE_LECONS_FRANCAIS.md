# Reprise des leçons de français — structure de l'Atelier de français

> Document de travail (01/01/2027). Source de la structure : `plateforme/minesec.js` (gabarits de leçon de l'Atelier de français, § 3 et § 3 bis).
> Tableau détaillé, une ligne par leçon : [`AUDIT_LECONS_FRANCAIS.csv`](AUDIT_LECONS_FRANCAIS.csv).

## 1. Constat

- **669 leçons de français** relues (aperçus 3e, 2nde C, 1re, Tle + leçons des classes intermédiaires présentes dans `apprendre/_src`).
- **192 conformes**, **35 partielles**, **442 hors structure** : leur déroulé ne suit pas le gabarit de l'Atelier pour leur type de leçon.
- **571 leçons** ouvrent sur une situation-problème dont les supports s'affichaient « Document 1, Document 2… » (modèle « enquête » des sciences). En français, on parle de **corpus** : Texte A, Texte B… L'affichage est corrigé dans `apprendre/lecon.html` ; le contenu de ces blocs reste à reprendre (voir § 3.3).
- Seules les leçons de langue (et les leçons de typologie ou d'image, qui suivent la démarche de langue du 2nd cycle, admise) suivent déjà le bon déroulé (Observation / découverte → Analyse → Vérification → Règle → Consolidation). Tout le reste (lecture méthodique, œuvre intégrale, méthodologie des exercices, intégration, oral) est découpé **par sous-thèmes** au lieu de suivre la démarche.

| Gabarit cible | Leçons | Conformes | Partielles | Hors structure |
|---|---:|---:|---:|---:|
| Activité d’intégration | 99 | 0 | 0 | 99 |
| Lecture méthodique (2nd cycle) | 87 | 0 | 3 | 84 |
| La dissertation | 43 | 1 | 3 | 39 |
| La discussion | 30 | 0 | 4 | 26 |
| Activités augurales | 31 | 0 | 5 | 26 |
| Langue française (2nd cycle) | 123 | 104 | 0 | 19 |
| Le commentaire composé | 19 | 1 | 0 | 18 |
| Expression écrite | 23 | 6 | 0 | 17 |
| Contraction : le résumé | 25 | 3 | 5 | 17 |
| Expression orale | 15 | 0 | 0 | 15 |
| Étude d’ensemble de l’œuvre | 15 | 0 | 0 | 15 |
| Exposé, compte rendu et note de lecture | 13 | 0 | 0 | 13 |
| Compte rendu et remédiation | 14 | 0 | 1 | 13 |
| Leçon de langue | 47 | 35 | 0 | 12 |
| Lecture méthodique | 12 | 0 | 0 | 12 |
| Contraction : l’analyse | 18 | 6 | 0 | 12 |
| Lecture suivie | 4 | 0 | 0 | 4 |
| Typologie textuelle | 34 | 33 | 0 | 1 |
| Inscription de l’œuvre dans son contexte | 14 | 0 | 14 | 0 |
| Lecture de l’image | 3 | 3 | 0 | 0 |

| Classe | Leçons | Conformes | Partielles | Hors structure |
|---|---:|---:|---:|---:|
| 6e | 3 | 0 | 0 | 3 |
| 5e | 3 | 0 | 0 | 3 |
| 4e | 3 | 0 | 0 | 3 |
| 3e | 93 | 41 | 0 | 52 |
| 2nde A | 3 | 0 | 0 | 3 |
| 2nde C | 12 | 0 | 0 | 12 |
| 1re A | 126 | 29 | 9 | 88 |
| 1re C | 74 | 26 | 4 | 44 |
| 1re D | 74 | 26 | 4 | 44 |
| Tle A | 130 | 28 | 12 | 90 |
| Tle C | 74 | 21 | 3 | 50 |
| Tle D | 74 | 21 | 3 | 50 |

## 2. Règles communes à toutes les leçons

1. **Corpus, jamais « documents ».** Le support s'appelle *le corpus* ; ses pièces sont *Texte A, Texte B, Texte C* (ou *Extrait 1, 2* pour une œuvre). Une image ou une BD est *le support iconique* du corpus. Bannir « document », « doc. 1 », « d'après le document ».
2. **La phase de découverte a toujours la même forme** (c'est déjà le cas dans les leçons conformes) :
   - `Consigne.` *Je lis attentivement le corpus, puis je réponds aux questions du traitement.*
   - bloc **Le corpus** (`<div class='def' data-bloc='corpus'><b>Le corpus</b>…`) : Texte A, Texte B… puis la **source** en italique (auteur, œuvre, date ; « Texte VÉRITAS d'après… » pour un texte composé) ;
   - **Traitement du corpus** (`<h3>`) : questions numérotées, chacune avec « Voir la réponse ».
3. **Les titres de parties reprennent les noms des phases du gabarit, dans l'ordre**, sans les remplacer par des sous-thèmes. Un sous-thème se place en `<h3>` *dans* la phase (ex. phase « Analyse » → `<h3>` Tonalité lyrique, `<h3>` Tonalité pathétique…).
4. **« Je retiens »** : uniquement dans la phase qui formule la règle / la synthèse / le bilan, jamais avant. La règle est formulée à partir du traitement, pas posée d'entrée.
5. **Après le déroulé** : les blocs d'examen restent en fin de leçon, hors déroulé — « Vers le BEPC », « Vers le Probatoire », « Vers le Baccalauréat », puis « S'auto-évaluer ».
6. **Un corpus conforme au gabarit** : longueur, nature et origine imposées par le programme (voir la ligne *Corpus* de chaque gabarit au § 4). Textes d'auteur cités exactement ; coupures marquées […].
7. **Pas de réécriture du modèle « enquête » des sciences** (indices, hypothèses « validée / rejetée », dénouement chiffré) dans les phases de français : la situation-problème de départ devient la *situation de vie* de la séquence, et la leçon avance par la démarche du gabarit.

## 3. Consignes pour la reprise

### 3.1 Méthode, leçon par leçon

1. Ouvrir la ligne de la leçon dans `AUDIT_LECONS_FRANCAIS.csv` : colonne *gabarit_cible* et *deroule_cible*.
2. Renommer les parties selon le déroulé cible (mêmes mots, même ordre). Garder les numéros des parties si d'autres sources s'y rattachent (`VRT_A`, planches, QCM posés par indice) : vérifier après coup que chaque animation tombe encore sur la bonne partie.
3. Redistribuer le contenu existant dans ces phases : les sous-thèmes deviennent des `<h3>` ; ce qui est théorie passe en « Je retiens » ; ce qui est exercice passe en Consolidation / Application.
4. Réécrire la phase 1 au format du § 2.2 (consigne, corpus, traitement).
5. Remplacer « document(s) » par « corpus / texte » partout (énoncés, consignes, réponses, légendes, `enquete.contexte`, `enquete.tache`, `apc.situation`).
6. Relire avec la grille de l'Atelier : objectifs et questions bannis (`MINESEC.formulations` : « lire couramment », « construire le sens », « analyse logique », « récite la règle »…).
7. Reconstruire : `node tools/build_apprendre_payant.cjs <sources> <ftp>` (les sources complètes sont hors dépôt), puis relancer l'audit (§ 5).

### 3.2 Ordre de priorité

1. **Lectures méthodiques des œuvres** (`…-lm1` à `…-lm6`, 1er et 2nd cycle) : elles sont aujourd'hui construites en « centres d'intérêt » + « Rédiger le commentaire », c'est-à-dire comme des commentaires composés. Les remettre au déroulé de la lecture méthodique (lectures, hypothèses, outils, analyse en tableau à 4 entrées, validation des hypothèses, bilan) ; la rédaction du commentaire va dans les leçons de commentaire.
2. **Activités d'intégration** (`…-integration-…`, 99 leçons) : les ramener à Présentation de la situation → Mobilisation des ressources → Production → Objectivation. Le découpage actuel (« La partie I », « La partie II »…) appartient à la leçon de méthode correspondante.
3. **Méthodologie des exercices** (dissertation, discussion, commentaire, résumé, analyse) : suivre les séances du gabarit ; une leçon peut couvrir une seule séance, mais alors son titre et ses parties le disent (ex. « Dissertation — séance 1 : Analyse du sujet »).
4. **Œuvre intégrale** : paratextes / ouvroir / projet → *Activités augurales* ; contexte → *Inscription dans le contexte* ; bilan → *Étude d'ensemble* ; contrôle de lecture → *Compte rendu et remédiation* ou *Lecture suivie* selon le cas.
5. **Oral, exposés, compte rendu** ; **3e** (production, confrontation, lecture suivie) ; enfin les **leçons de langue hors structure** (souvent en trois parties thématiques).

### 3.3 Le bloc « situation-problème » des leçons de français

L'affichage des 571 leçons concernées dit désormais *Le corpus — Texte A, Texte B…* (`apprendre/lecon.html`). Mais beaucoup de ces « textes » sont aujourd'hui des fiches (« Définition de travail », « Repères », « Le barème de l'analyse », « Les quatre temps de l'introduction »). À la reprise :
- un vrai texte (extrait, poème, article) reste dans `enquete.documents` : donner un titre de texte et une **source** (`source`) ;
- une définition, un barème ou une méthode sort du corpus et rejoint la phase « Je retiens » de la leçon ;
- les hypothèses A/B/C « à vérifier » deviennent les **hypothèses de lecture** de la phase d'observation (lecture méthodique, augurales) ; elles disparaissent des leçons de langue et de méthode.

### 3.4 Cahiers (artefact « Mon Cahier de français 1ère A »)

La leçon d'ouverture du cahier (*Au cœur des ténèbres* : Mise en contexte / Analyse des paratextes / Impressions & hypothèses / Bilan de lecture / Je retiens / Prolongement) est une activité augurale : la remettre au déroulé *Paratexte auctorial → Paratexte éditorial et critique → Texte ouvroir → Texte fermoir → Horizon d'attente* ; la rubrique « Corpus — Couvertures du livre » garde son nom ; « Je retiens » vient après l'horizon d'attente.

## 4. Les déroulés cibles (Atelier de français)

Durées indicatives de l'Atelier. *Sous-types* et *Corpus* : exigences du programme reprises par l'Atelier.

### Leçon de langue — 1er cycle · 47 leçon(s)

*Observation, analyse, vérification, formulation de la règle, consolidation.*

1. **Observation / découverte** (10 min) — Lecture du corpus, reconnaissance du fait de langue par un questionnaire guide.
2. **Analyse** (15 min) — Repérage puis manipulations : transformation, substitution, permutation, expansion, réduction.
3. **Vérification / confrontation** (10 min) — Les apprenants confrontent leurs productions, relèvent et corrigent.
4. **Formulation de la règle** (10 min) — Les élèves formulent la règle ; le professeur l’améliore. C’est le « Je retiens ».
5. **Consolidation** (10 min) — Exercices de repérage, à trous, de transformation, puis de production.

**Corpus :** Corpus COURT, d’auteur ou composé, contemporain. Thématique rattachée au module en cours. Contient effectivement le fait de langue visé. UNE seule structure à la fois.

**Sous-types :** Grammaire · Conjugaison · Vocabulaire · Orthographe

**Point de vigilance :** Un seul fait de langue. Le corpus (Texte A, B…) le contient en contexte. La règle n'apparaît qu'en phase 4 : rien de théorique avant.

### Lecture méthodique — 1er cycle · 12 leçon(s)

*Lecture, hypothèses, axes, analyse en tableau à 4 entrées, confrontation, synthèse.*

1. **Lecture du texte** (5 min) — Lecture silencieuse par les élèves, puis lecture expressive du professeur.
2. **Observation et hypothèses de lecture** (10 min) — Paratexte, éléments formels (mise en page, typographie, ponctuation), premières impressions, hypothèses à vérifier.
3. **Choix des axes de lecture** (5 min) — Les axes se déduisent des hypothèses ; chacun étudie ensemble le fond et la forme.
4. **Analyse en tableau à 4 entrées** (15 min) — Outils d’analyse | Repérage des indices | Analyse | Interprétation — en partant des outils de la langue.
5. **Confrontation des résultats** (10 min) — Les apprenants justifient leur bilan de lecture ; on revient aux hypothèses : confirmées, nuancées, écartées.
6. **Synthèse** (10 min) — Tableau d’analyse et sens du texte : la trace écrite. Lecture expressive finale si le temps le permet.

**Point de vigilance :** Les axes se déduisent des hypothèses ; le tableau à 4 entrées (outils | indices | analyse | interprétation) est obligatoire en phase 4.

### Lecture suivie — 1er cycle · 4 leçon(s)

*Compréhension globale d’un extrait long, avec fiche d’identité de l’œuvre.*

1. **Situation de l’extrait** (5 min) — Les apprenants situent le passage dans l’action de l’œuvre.
2. **Lecture du texte** (15 min) — Lecture expressive du professeur pour donner le ton, puis lecture de quelques élèves.
3. **Élaboration de la grille de lecture** (15 min) — Compréhension GLOBALE : qui parle ? à qui ? de quoi ? où, quand ? — en groupes.
4. **Confrontation** (10 min) — Chaque groupe présente et justifie sa grille ; les mots difficiles s’expliquent en contexte, sans s’y attarder.
5. **Bilan** (10 min) — Synthèse : grille améliorée, résumé ou leçon tirée du texte, notés par les élèves.

**Point de vigilance :** Compréhension GLOBALE (qui parle ? à qui ? de quoi ? où, quand ?) : pas d'axes de lecture ni d'analyse de procédés. Fiche d'identité de l'œuvre en fin d'étude.

### Expression écrite — 1er cycle · 23 leçon(s)

*Situation-problème, analyse du corpus et production, confrontation, règle, application.*

1. **Découverte de la situation-problème** (10 min) — Un corpus (texte court ou sujet) et un questionnaire : les traits saillants de l’objet d’étude.
2. **Analyse du corpus et production** (20 min) — Vocabulaire, syntaxe, organisation, intention, style, idées ; travail individuel ou en équipes, temps fixé.
3. **Confrontation** (10 min) — Chaque groupe présente et justifie sa production ; les erreurs sont décelées et corrigées.
4. **Formulation de la règle** (5 min) — Les corrections sont synthétisées et notées dans le cahier.
5. **Exercices d’application** (10 min) — Repérage, transformation, substitution, reconstruction, production.

**Point de vigilance :** Le corpus sert de modèle ou de sujet ; la règle de production naît de la confrontation ; les exercices d'application finissent par une production.

### Expression orale — 1er cycle · 15 leçon(s)

*Amorce, écoute, production orale, évaluation.*

1. **Amorce** (8 min) — Mise en situation de communication.
2. **Écoute / observation** (12 min) — Support oral, repérage.
3. **Production orale** (25 min) — Prise de parole des apprenants.
4. **Évaluation / remédiation** (10 min) — Grille d’écoute, retours.

**Point de vigilance :** Une vraie situation de communication orale ; grille d'écoute pour l'évaluation.

### Activité d’intégration — tous cycles · 99 leçon(s)

*Contexte, support, tâche, production attendue, consignes, contraintes.*

1. **Présentation de la situation** (10 min) — Contexte et problème à résoudre.
2. **Mobilisation des ressources** (15 min) — Les élèves mobilisent les savoirs du module ou de la séquence.
3. **Production** (30 min) — Réalisation de la tâche.
4. **Objectivation** (5 min) — Retour réflexif sur la démarche suivie.

**Point de vigilance :** Une situation-problème : contexte, support (le corpus), tâche, TROIS consignes. L'élève mobilise les ressources de la séquence ; pas de nouvelle notion.

### Compte rendu et remédiation — tous cycles · 14 leçon(s)

*Rendre la copie, analyser les erreurs, remédier, revérifier.*

1. **Compte rendu de l’évaluation** (30 min) — Résultats, attentes du barème, erreurs les plus fréquentes.
2. **Typologie des erreurs** (30 min) — Classer : compréhension, méthode, langue, présentation.
3. **Remédiation ciblée** (40 min) — Un exercice par type d’erreur dominant, pas un cours entier refait.
4. **Vérification** (20 min) — Reprise d’une tâche du même type pour mesurer le progrès.

**Point de vigilance :** Partir des erreurs réelles de l'évaluation ; un exercice par type d'erreur dominant ; reprise d'une tâche du même type pour vérifier.

### Activités augurales — 2nd cycle · 31 leçon(s)

*Entrer dans une œuvre intégrale par le paratexte et les textes ouvroir et fermoir.*

1. **Paratexte auctorial** (10 min) — Nom de l’auteur, titre, dédicace, épigraphe, préface d’auteur.
2. **Paratexte éditorial et critique** (10 min) — Couverture, quatrième de couverture, collection, appareil critique.
3. **Texte ouvroir** (15 min) — Incipit : ce qu’il installe et ce qu’il promet.
4. **Texte fermoir** (15 min) — Excipit : ce qu’il clôt et ce qu’il laisse ouvert.
5. **Horizon d’attente** (10 min) — Hypothèses de lecture pour l’étude de l’œuvre.

**Point de vigilance :** Paratexte auctorial, puis éditorial, puis texte ouvroir (incipit) et fermoir (excipit) ; on termine par l'horizon d'attente (hypothèses).

### Lecture méthodique (2nd cycle) — 2nd cycle · 87 leçon(s)

*Lectures, hypothèses, outils d’analyse, analyse, validation des hypothèses, bilan.*

1. **Lectures du texte** (5 min) — Situer l’extrait dans l’œuvre ; lecture expressive par le professeur, lecture silencieuse par les élèves.
2. **Observation et formulation des hypothèses** (10 min) — Par des questions simples : paratexte, mise en page, ponctuation, typographie ; premières impressions → hypothèses de lecture.
3. **Choix des outils d’analyse** (5 min) — Les outils se choisissent selon le genre et le type du texte et selon les hypothèses : ils ne sont pas donnés d’avance.
4. **Analyse du texte** (20 min) — Analyse à l’aide des outils retenus : repérage des indices, analyse, interprétation (tableau à 4 entrées).
5. **Validation des hypothèses** (10 min) — Ce que l’analyse confirme, nuance ou écarte des hypothèses de départ.
6. **Bilan** (10 min) — Sens du texte construit avec la classe ; rapport à l’œuvre entière ou au groupement.

**Corpus :** Texte LITTÉRAIRE de 20 à 30 lignes. Tiré d’une œuvre intégrale au programme de la classe, ou d’un groupement de textes.

**Point de vigilance :** Les outils d'analyse ne sont pas donnés d'avance : ils découlent du genre, du type et des hypothèses. Les « centres d'intérêt » et « Rédiger le commentaire » relèvent du COMMENTAIRE, pas de la lecture méthodique : à sortir de ces leçons.

### Étude d’ensemble de l’œuvre — 2nd cycle · 15 leçon(s)

*Personnages, espace, temps, actions, rythme, forces agissantes, écriture, thèmes.*

1. **Personnages et forces agissantes** (15 min) — Schéma actantiel : sujet, objet, adjuvants, opposants, destinateur, destinataire.
2. **Espace et temps** (10 min) — Lieux, chronologie, rythme du récit (sommaire, scène, ellipse, pause).
3. **Actions et structure** (10 min) — Schéma narratif, articulation des séquences.
4. **Écriture et points de vue narratifs** (15 min) — Narrateur, focalisation, registres, style.
5. **Thèmes** (10 min) — Thèmes majeurs et leur traitement.

**Point de vigilance :** Synthèse de l'œuvre : schéma actantiel, espace-temps, structure, écriture, thèmes.

### Inscription de l’œuvre dans son contexte — 2nd cycle · 14 leçon(s)

*Ambiance de l’époque, vie de l’auteur, idées et canons artistiques.*

1. **Ambiance de l’époque** (15 min) — Situation historique, sociale et politique au moment de l’écriture.
2. **Événements marquants de la vie de l’auteur** (15 min) — Ce qui, dans sa biographie, éclaire l’œuvre — sans réduire l’œuvre à la vie.
3. **Idées et canons artistiques** (15 min) — Courants, esthétiques et débats contemporains de l’œuvre.
4. **Retour au texte** (15 min) — Trois passages que le contexte permet de mieux comprendre.

**Point de vigilance :** Éclairer l'œuvre par son époque sans la réduire à la vie de l'auteur ; finir par trois passages relus.

### Contraction : le résumé — 2nd cycle · 25 leçon(s)

*Réduire un texte au quart en conservant l’ordre et l’énonciation de l’auteur.*

1. **Travail préparatoire** (20 min) — Repérer le thème, la thèse, le système énonciatif ; dégager la structure argumentative (thèse, connecteurs, arguments) ; traiter les exemples et les citations pour n’en garder que l’essentiel.
2. **Reformulation des idées** (15 min) — Reformuler les idées retenues, dans l’ordre et l’énonciation de l’auteur (résumé) ou en les distanciant (analyse).
3. **Techniques de contraction** (15 min) — Pronominalisation, nominalisation, phrase complexe → phrase simple (relative → adjectif ; complétive → groupe nominal ; circonstancielle → groupe prépositionnel).
4. **Rédaction et vérification** (10 min) — Rester dans l’intervalle (marge de 10 %) et INDIQUER le nombre exact de mots employés.

**Corpus :** Texte ARGUMENTATIF ou EXPLICATIF, contemporain, d’actualité (jeunesse, chômage, TIC, sports…). 400 à 500 mots en 2nde ; 550 à 650 mots en 1ère et en Terminale. Texte d’auteur reproduit mot pour mot : on coupe en marquant […], on ne rallonge jamais.

**Point de vigilance :** Texte d'auteur reproduit mot pour mot ; ordre et énonciation de l'auteur ; indiquer le nombre exact de mots.

### Contraction : l’analyse — 2nd cycle · 18 leçon(s)

*Réduire au tiers avec distanciation : le candidat parle de ce que dit l’auteur.*

1. **Travail préparatoire** (20 min) — Repérer le thème, la thèse, le système énonciatif ; dégager la structure argumentative (thèse, connecteurs, arguments) ; traiter les exemples et les citations pour n’en garder que l’essentiel.
2. **Reformulation des idées** (15 min) — Reformuler les idées retenues, dans l’ordre et l’énonciation de l’auteur (résumé) ou en les distanciant (analyse).
3. **Techniques de contraction** (15 min) — Pronominalisation, nominalisation, phrase complexe → phrase simple (relative → adjectif ; complétive → groupe nominal ; circonstancielle → groupe prépositionnel).
4. **Rédaction et vérification** (10 min) — Rester dans l’intervalle (marge de 10 %) et INDIQUER le nombre exact de mots employés.

**Corpus :** Texte ARGUMENTATIF ou EXPLICATIF, contemporain, d’actualité. 400 à 500 mots en 2nde ; 550 à 650 mots en 1ère et en Terminale.

**Point de vigilance :** Même corpus que le résumé ; reformulation DISTANCIÉE (l'auteur montre que…) ; réduction au tiers.

### La discussion — 2nd cycle · 30 leçon(s)

*Analyse du sujet, plan détaillé, introduction, paragraphe argumentatif, conclusion.*

1. **Analyse du sujet** (1 h) — Repérer le problème tiré du texte, délimiter le champ du débat.
2. **Élaboration du plan détaillé** (1 h) — Plan dialectique quand le libellé dit « discutez » ou « dans quelle mesure ».
3. **Rédaction de l’introduction** (1 h) — Amener, poser le problème, annoncer.
4. **Rédaction du paragraphe argumentatif** (1 h) — Idée, argument, exemple, retour à la thèse.
5. **Rédaction de la conclusion** (1 h) — Bilan, réponse au problème, ouverture.

**Point de vigilance :** Sujet tiré du texte ; plan dialectique quand le libellé dit « discutez » ou « dans quelle mesure ».

### La dissertation — 2nd cycle · 43 leçon(s)

*Un jugement ou une opinion sur un problème littéraire ou général, et une consigne.*

1. **Analyse du sujet** (2 h) — Expliquer l’opinion ; analyser la consigne (type de sujet — dialectique, analytique ou mixte — et plan induit ; domaine d’application) ; reformuler ; dégager le problème et formuler la problématique.
2. **Élaboration du plan** (1 h) — Plan d’ensemble (réponses aux questions de la problématique), puis plan détaillé : arguments, exemples tirés des œuvres au programme, citations, hiérarchisés.
3. **Rédaction de l’introduction et de la conclusion** (1 h) — Introduction : amener le sujet, poser le problème, énoncer la problématique, annoncer le plan. Conclusion : rappel de la problématique, bilan, ouverture.
4. **Rédaction du développement** (1 h) — Le paragraphe argumentatif (idée, argument, exemple, citation insérée) et les transitions.

**Point de vigilance :** Problématique issue de l'analyse du sujet ; exemples tirés des œuvres au programme ; citations insérées.

### Le commentaire composé — 2nd cycle · 19 leçon(s)

*Sur un extrait de 20 à 30 lignes d’une œuvre au programme : thème, centres d’intérêt, plan détaillé.*

1. **Découverte de l’épreuve** (1 h) — Paratexte et lecture → premières impressions ; repérage du genre et du type de texte ; examen de la consigne (exprimer le thème ; donner les centres d’intérêt avec leurs éléments constitutifs).
2. **Analyse détaillée du texte** (1 h) — Outils d’analyse textuelle adaptés au genre et au type du texte.
3. **Regroupement des données par affinités** (1 h) — Formuler deux ou trois centres d’intérêt pertinents ; y rattacher les interprétations. Le commentaire ne suit pas le fil du texte et ne sépare pas le fond de la forme.
4. **Plan détaillé** (2 h) — Pour chaque centre d’intérêt : idées directrices, idées-arguments, moyens d’expression (vocabulaire, syntaxe, figures). En 1ère et Terminale seulement : rédaction (introduction, paragraphes explicatifs, conclusion).

**Corpus :** Extrait d’une ŒUVRE INTÉGRALE AU PROGRAMME de la classe. 20 à 30 lignes (200 à 250 mots) ou une vingtaine de vers ayant une unité de sens.

**Point de vigilance :** Extrait d'une œuvre au programme (20 à 30 lignes). Centres d'intérêt, fond et forme liés ; séries A et ABI seulement.

### Langue française (2nd cycle) — 2nd cycle · 123 leçon(s)

*Observation, analyse, vérification, formulation de la règle, consolidation — sur un corpus d’une quinzaine de lignes.*

1. **Observation / découverte** (10 min) — Lecture du corpus ; découverte et reconnaissance du fait de langue EN CONTEXTE par un questionnaire guide.
2. **Analyse** (20 min) — Repérage des signes par des questions précises, puis manipulations (transformation, substitution, permutation, addition, suppression) : les FORMES et les VALEURS du fait de langue.
3. **Vérification / confrontation** (10 min) — Les apprenants évaluent leurs travaux, relèvent les erreurs, les expliquent et les corrigent ; les règles se dégagent.
4. **Formulation de la règle** (5 min) — Les élèves formulent la règle ; le professeur l’améliore.
5. **Consolidation** (15 min) — Entraînement sur une NOUVELLE situation : repérer, analyser, interpréter — comme à l’épreuve.

**Corpus :** Texte littéraire ou non, d’une quinzaine de lignes, ayant une unité sémantique (ou document iconique, sonore). Contient les faits de langue à maîtriser et repose sur un domaine de vie.

**Sous-types :** I. Communication — émetteur/récepteur, référent et ses substituts, contenus latents et manifestes · II. Morphosyntaxe — mots variables, structure de la phrase, liaisons · III. Sémantique / Lexicologie — forme et signification des mots, champs lexicaux et sémantiques, énoncés constatif et performatif, actes de langage · IV. Stylistique / Rhétorique des textes — types et genres de textes, figures

**Point de vigilance :** Corpus d'une quinzaine de lignes, unité de sens, domaine de vie. L'analyse couvre FORMES et VALEURS. La consolidation reprend les trois opérations de l'épreuve : repérer, analyser, interpréter.

### Typologie textuelle — 2nd cycle · 34 leçon(s)

*Caractéristiques et fonctions des types de textes.*

1. **Observation d’un corpus contrasté** (15 min) — Deux textes de types différents sur un même thème.
2. **Caractéristiques** (15 min) — Marques linguistiques repérables : temps, personnes, connecteurs, lexique.
3. **Fonctions** (10 min) — À quoi ce type de texte sert dans la communication.
4. **Production** (20 min) — Rédiger un court texte du type étudié.

**Sous-types :** Descriptif · Narratif · Argumentatif · Explicatif · Injonctif · Théâtral · Poétique

**Point de vigilance :** Corpus contrasté (deux types sur un même thème) ; marques linguistiques repérables ; production finale. La démarche de langue (2nd cycle) reste admise pour ces leçons.

### Lecture de l’image — 2nd cycle · 3 leçon(s)

*Première de couverture, affiches et illustrations diverses.*

1. **Description objective** (10 min) — Ce qu’on voit, sans interpréter : plans, cadrage, couleurs, texte.
2. **Composition** (15 min) — Organisation, lignes de force, place du regard.
3. **Connotations** (20 min) — Ce que l’image suggère : symboles, stéréotypes, références.
4. **Fonction et destinataire** (15 min) — À qui l’image parle et ce qu’elle cherche à obtenir.

**Point de vigilance :** Description objective avant toute interprétation. La démarche de langue (document iconique) reste admise.

### Exposé, compte rendu et note de lecture — 2nd cycle · 13 leçon(s)

*Présenter un compte rendu, une note de lecture ou une note critique.*

1. **Choix et délimitation du sujet** (5 min) — Un problème précis, pas un thème vague.
2. **Recherche et prise de notes** (5 min) — Sources identifiées, citations relevées avec leur référence.
3. **Plan de l’exposé** (10 min) — Annonce, développement en deux ou trois points, conclusion.
4. **Présentation orale** (30 min) — 30 minutes en classe, questions comprises.
5. **Note de lecture écrite** (10 min) — Fiche : référence, thèse, structure, appréciation critique.

**Point de vigilance :** Un problème précis ; sources référencées ; présentation de 30 min questions comprises ; fiche écrite.

### Groupement de textes — 2nd cycle · (aucune leçon aujourd'hui)

*Une collection de 4 à 6 textes de 20 à 30 lignes autour d’un problème, d’un thème, d’un genre ou d’un auteur.*

1. **Présentation du groupement** (1 h) — L’axe d’étude (un titre formulé avec précision), l’objectif, les textes ordonnés, les motifs de confrontation. Peut se coupler à l’étude du 1er texte.
2. **Étude des textes** (4 h) — Une heure par texte, sous le prisme des motifs de confrontation ; méthode choisie selon le texte (lecture méthodique, commentaire, épreuve de langue, résumé pour un texte d’idées).
3. **Confrontation et bilan** (1 h) — Deux tableaux : les motifs de confrontation par texte ; convergences, divergences et bilan. La séance vaut évaluation du groupement.

**Corpus :** 4 à 6 textes de 20 à 30 lignes, de préférence du même genre ou de la même époque. Séries littéraires : deux groupements, à la fin de l’étude des deux premières œuvres ; séries scientifiques : un seul, après la 1ère œuvre.

**Point de vigilance :** 4 à 6 textes de 20 à 30 lignes ; axe d'étude formulé avec précision ; deux tableaux de confrontation au bilan.

### Dissertation de culture générale — 2nd cycle · (aucune leçon aujourd'hui)

*Point de vue sur un problème économique, social, culturel ou politique du monde professionnel.*

1. **Cerner le problème** (1 h) — Le domaine doit être explicitement précisé dans le libellé.
2. **Mobiliser des références** (1 h) — Faits, chiffres, expériences professionnelles, lectures.
3. **Construire la position** (1 h) — Thèse, contre-arguments, position personnelle argumentée.
4. **Rédaction** (2 h) — Compréhension /6 · Organisation des idées /6 · Langue /6 · Présentation /2.

**Point de vigilance :** Domaine explicitement précisé dans le libellé.

### Écrits professionnels — 2nd cycle · (aucune leçon aujourd'hui)

*Lettre administrative, rapport, compte rendu professionnel.*

1. **La situation de communication professionnelle** (10 min) — Émetteur, destinataire, objet, enjeu.
2. **La forme normée** (15 min) — Mentions obligatoires, disposition, formules d’appel et de politesse.
3. **La rédaction** (25 min) — Respect de la forme /6 · Organisation des idées /6 · Maîtrise de la langue /6 · Présentation /2.
4. **Relecture normative** (10 min) — Vérifier la forme avant le fond : c’est elle qui est notée en premier.

**Sous-types :** Lettre administrative · Rapport · Compte rendu

**Point de vigilance :** Forme normée d'abord : c'est elle qui est notée en premier.

## 5. Vérifier

- Relancer l'audit après chaque lot : la leçon doit passer à « conforme » (≥ 80 % des phases du gabarit retrouvées dans les titres de parties).
- Aucun texte visible d'une leçon `-francais-` (énoncés, consignes, réponses, contexte, tâche) ne doit plus contenir « document » une fois les sources reconstruites (le nom de champ `enquete.documents` peut rester).
- Ouvrir une leçon par gabarit dans `apprendre/lecon.html` : phase 1 = consigne + Le corpus + Traitement du corpus ; « Je retiens » à la bonne phase ; blocs d'examen en fin.
