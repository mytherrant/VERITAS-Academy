# Couverture des leçons d'Apprendre — classes d'examen

Généré par `node tools/couverture_lecons_examen.cjs` à partir de `apprendre/progressions.js` (progression harmonisée MINESEC 2026-2027), `apprendre/lecons.js` (leçons libres) et `apprendre/apercus-*.js` (leçons à verrou). Une leçon à verrou compte comme rédigée : son début est public et sa suite est servie aux abonnés par `api/apprendre.php` (fichiers déposés par FTP).

Classes : 3e, 1re A, 1re C, 1re D, Tle A, Tle C, Tle D. Rangs du programme : **5013**.

| État | Rangs | Sens |
|---|---:|---|
| rédigée | 2838 | un cours existe (libre ou à verrou) |
| non-leçon | 213 | intégration, évaluation, remédiation, compte rendu, confrontation des productions : séance de classe sans cours propre |
| doublon | 47 | même intitulé qu'un rang déjà rédigé (la progression répète la ligne) |
| lecture | 105 | lecture méthodique ou suivie numérotée (« texte 3 ») : le texte est choisi par le professeur |
| manquante | 1810 | vraie leçon du programme sans cours |

Parmi les 2838 rangs rédigés, **1857 sont à aligner** : leur leçon n'a pas encore la structure des leçons approfondies (situation-problème résolue par indices, planches 2D/3D, dénouement chiffré).

## Tableau par classe et par matière

| Classe | Matière | Rangs | Rédigées | Non-leçons | Doublons | Lectures | **Manquantes** | **À aligner** |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| 3e | Français | 115 | 53 | 38 | 1 | 16 | **7** | **37** |
| 3e | Anglais | 130 | 38 | 10 | 37 | 0 | **45** | **3** |
| 3e | Mathématiques | 56 | 56 | 0 | 0 | 0 | **0** | **36** |
| 3e | Physique-chimie-techno | 33 | 33 | 0 | 0 | 0 | **0** | **13** |
| 3e | SVT | 55 | 55 | 0 | 0 | 0 | **0** | **36** |
| 3e | Histoire | 22 | 22 | 0 | 0 | 0 | **0** | **20** |
| 3e | Géographie | 25 | 25 | 0 | 0 | 0 | **0** | **23** |
| 3e | ECM | 21 | 21 | 0 | 0 | 0 | **0** | **19** |
| 3e | Informatique | 29 | 29 | 0 | 0 | 0 | **0** | **29** |
| 3e | Allemand | 54 | 53 | 0 | 1 | 0 | **0** | **51** |
| 3e | Espagnol | 16 | 16 | 0 | 0 | 0 | **0** | **14** |
| 3e | Italien | 59 | 0 | 0 | 0 | 0 | **59** | **0** |
| 3e | Chinois | 41 | 0 | 0 | 0 | 0 | **41** | **0** |
| 3e | Arabe | 60 | 0 | 0 | 0 | 0 | **60** | **0** |
| 3e | Langues nationales | 23 | 0 | 0 | 0 | 0 | **23** | **0** |
| 3e | Cultures nationales | 23 | 18 | 0 | 0 | 0 | **5** | **0** |
| 3e | Latin | 21 | 0 | 0 | 0 | 0 | **21** | **0** |
| 3e | Grec | 33 | 1 | 0 | 0 | 0 | **32** | **0** |
| 3e | EPS | 21 | 0 | 1 | 0 | 0 | **20** | **0** |
| 3e | Arts | 24 | 1 | 0 | 0 | 0 | **23** | **0** |
| 3e | Travail manuel | 81 | 0 | 3 | 0 | 0 | **78** | **0** |
| 3e | Orientation-conseil | 34 | 34 | 0 | 0 | 0 | **0** | **0** |
| 1re A | Français | 138 | 85 | 23 | 1 | 26 | **3** | **82** |
| 1re A | Anglais | 65 | 37 | 5 | 0 | 0 | **23** | **9** |
| 1re A | Mathématiques | 49 | 49 | 0 | 0 | 0 | **0** | **39** |
| 1re A | Histoire | 26 | 26 | 0 | 0 | 0 | **0** | **26** |
| 1re A | Géographie | 20 | 20 | 0 | 0 | 0 | **0** | **20** |
| 1re A | ECM | 18 | 18 | 0 | 0 | 0 | **0** | **18** |
| 1re A | Philosophie | 34 | 34 | 0 | 0 | 0 | **0** | **11** |
| 1re A | Informatique | 32 | 32 | 0 | 0 | 0 | **0** | **32** |
| 1re A | Allemand | 27 | 27 | 0 | 0 | 0 | **0** | **27** |
| 1re A | Espagnol | 18 | 18 | 0 | 0 | 0 | **0** | **18** |
| 1re A | Italien | 76 | 2 | 0 | 0 | 0 | **74** | **0** |
| 1re A | Chinois | 43 | 2 | 0 | 2 | 0 | **39** | **0** |
| 1re A | Arabe | 60 | 0 | 0 | 0 | 0 | **60** | **0** |
| 1re A | Langues nationales | 24 | 0 | 0 | 0 | 0 | **24** | **0** |
| 1re A | Cultures nationales | 24 | 0 | 0 | 0 | 0 | **24** | **0** |
| 1re A | Latin | 40 | 0 | 0 | 0 | 0 | **40** | **0** |
| 1re A | Grec | 35 | 0 | 0 | 0 | 0 | **35** | **0** |
| 1re A | Arts | 24 | 0 | 0 | 0 | 0 | **24** | **0** |
| 1re A | Travail manuel | 73 | 0 | 3 | 0 | 0 | **70** | **0** |
| 1re A | Économie sociale et familiale | 21 | 2 | 0 | 0 | 0 | **19** | **0** |
| 1re A | Orientation-conseil | 31 | 25 | 0 | 0 | 0 | **6** | **0** |
| 1re C | Français | 84 | 56 | 16 | 1 | 9 | **2** | **56** |
| 1re C | Anglais | 65 | 35 | 5 | 0 | 0 | **25** | **9** |
| 1re C | Mathématiques | 95 | 95 | 0 | 0 | 0 | **0** | **84** |
| 1re C | Physique | 24 | 24 | 0 | 0 | 0 | **0** | **6** |
| 1re C | Chimie | 18 | 18 | 0 | 0 | 0 | **0** | **5** |
| 1re C | SVT | 84 | 84 | 0 | 0 | 0 | **0** | **82** |
| 1re C | Histoire | 26 | 26 | 0 | 0 | 0 | **0** | **26** |
| 1re C | ECM | 18 | 18 | 0 | 0 | 0 | **0** | **18** |
| 1re C | Philosophie | 22 | 22 | 0 | 0 | 0 | **0** | **11** |
| 1re C | Informatique | 41 | 41 | 0 | 0 | 0 | **0** | **41** |
| 1re C | Travail manuel | 73 | 0 | 3 | 0 | 0 | **70** | **0** |
| 1re C | Orientation-conseil | 31 | 25 | 0 | 0 | 0 | **6** | **0** |
| 1re D | Français | 84 | 56 | 16 | 1 | 9 | **2** | **56** |
| 1re D | Anglais | 65 | 35 | 5 | 0 | 0 | **25** | **9** |
| 1re D | Mathématiques | 50 | 50 | 0 | 0 | 0 | **0** | **40** |
| 1re D | Physique | 24 | 24 | 0 | 0 | 0 | **0** | **6** |
| 1re D | Chimie | 18 | 18 | 0 | 0 | 0 | **0** | **5** |
| 1re D | SVT | 93 | 93 | 0 | 0 | 0 | **0** | **84** |
| 1re D | Histoire | 26 | 26 | 0 | 0 | 0 | **0** | **26** |
| 1re D | ECM | 18 | 18 | 0 | 0 | 0 | **0** | **18** |
| 1re D | Philosophie | 22 | 22 | 0 | 0 | 0 | **0** | **11** |
| 1re D | Informatique | 41 | 41 | 0 | 0 | 0 | **0** | **41** |
| 1re D | Travail manuel | 73 | 0 | 3 | 0 | 0 | **70** | **0** |
| 1re D | Orientation-conseil | 31 | 25 | 0 | 0 | 0 | **6** | **0** |
| Tle A | Français | 142 | 90 | 23 | 1 | 25 | **3** | **85** |
| Tle A | Anglais | 66 | 32 | 5 | 0 | 0 | **29** | **9** |
| Tle A | Mathématiques | 43 | 43 | 0 | 0 | 0 | **0** | **43** |
| Tle A | Histoire | 28 | 28 | 0 | 0 | 0 | **0** | **28** |
| Tle A | Géographie | 25 | 25 | 0 | 0 | 0 | **0** | **25** |
| Tle A | ECM | 17 | 17 | 0 | 0 | 0 | **0** | **17** |
| Tle A | Philosophie | 37 | 37 | 0 | 0 | 0 | **0** | **4** |
| Tle A | Informatique | 31 | 31 | 0 | 0 | 0 | **0** | **31** |
| Tle A | Allemand | 30 | 30 | 0 | 0 | 0 | **0** | **30** |
| Tle A | Espagnol | 29 | 29 | 0 | 0 | 0 | **0** | **29** |
| Tle A | Italien | 100 | 0 | 0 | 0 | 0 | **100** | **0** |
| Tle A | Chinois | 40 | 0 | 0 | 0 | 0 | **40** | **0** |
| Tle A | Arabe | 60 | 2 | 0 | 0 | 0 | **58** | **0** |
| Tle A | Langues nationales | 24 | 0 | 0 | 0 | 0 | **24** | **0** |
| Tle A | Cultures nationales | 24 | 2 | 0 | 0 | 0 | **22** | **0** |
| Tle A | Latin | 39 | 0 | 0 | 0 | 0 | **39** | **0** |
| Tle A | Grec | 32 | 0 | 0 | 0 | 0 | **32** | **0** |
| Tle A | Sciences | 39 | 39 | 0 | 0 | 0 | **0** | **37** |
| Tle A | Arts | 24 | 0 | 1 | 0 | 0 | **23** | **0** |
| Tle A | Travail manuel | 68 | 0 | 3 | 0 | 0 | **65** | **0** |
| Tle A | Économie sociale et familiale | 21 | 6 | 0 | 0 | 0 | **15** | **0** |
| Tle A | Orientation-conseil | 36 | 2 | 0 | 0 | 0 | **34** | **0** |
| Tle C | Français | 86 | 56 | 17 | 1 | 10 | **2** | **52** |
| Tle C | Anglais | 66 | 32 | 5 | 0 | 0 | **29** | **9** |
| Tle C | Mathématiques | 62 | 62 | 0 | 0 | 0 | **0** | **16** |
| Tle C | Physique | 38 | 38 | 0 | 0 | 0 | **0** | **7** |
| Tle C | Chimie | 25 | 25 | 0 | 0 | 0 | **0** | **0** |
| Tle C | SVT | 45 | 45 | 0 | 0 | 0 | **0** | **9** |
| Tle C | Géographie | 25 | 25 | 0 | 0 | 0 | **0** | **25** |
| Tle C | ECM | 17 | 17 | 0 | 0 | 0 | **0** | **17** |
| Tle C | Philosophie | 31 | 31 | 0 | 0 | 0 | **0** | **11** |
| Tle C | Informatique | 28 | 28 | 0 | 0 | 0 | **0** | **28** |
| Tle C | Travail manuel | 69 | 0 | 3 | 0 | 0 | **66** | **0** |
| Tle C | Orientation-conseil | 36 | 0 | 0 | 0 | 0 | **36** | **0** |
| Tle D | Français | 86 | 56 | 17 | 1 | 10 | **2** | **52** |
| Tle D | Anglais | 66 | 32 | 5 | 0 | 0 | **29** | **9** |
| Tle D | Mathématiques | 41 | 41 | 0 | 0 | 0 | **0** | **2** |
| Tle D | Physique | 29 | 29 | 0 | 0 | 0 | **0** | **1** |
| Tle D | Chimie | 25 | 25 | 0 | 0 | 0 | **0** | **0** |
| Tle D | SVT | 98 | 98 | 0 | 0 | 0 | **0** | **3** |
| Tle D | Géographie | 25 | 25 | 0 | 0 | 0 | **0** | **25** |
| Tle D | ECM | 17 | 17 | 0 | 0 | 0 | **0** | **17** |
| Tle D | Philosophie | 31 | 31 | 0 | 0 | 0 | **0** | **11** |
| Tle D | Informatique | 28 | 28 | 0 | 0 | 0 | **0** | **28** |
| Tle D | Travail manuel | 68 | 0 | 3 | 0 | 0 | **65** | **0** |
| Tle D | Orientation-conseil | 36 | 0 | 0 | 0 | 0 | **36** | **0** |

## Détail, rang par rang

Pour chaque classe et chaque matière : le rang, l'intitulé officiel (abrégé), l'état et l'identifiant de la leçon (L = libre, V = à verrou).

### 3e

<details><summary>Français — 53 rédigées sur 115 rangs, 7 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Lecture méthodique : texte 5 | lecture |  |
| 2 | Grammaire: La subordonnée relative | rédigée | 3e-fr-relative (L) |
| 3 | 0rthographe : L’accord du participe passé employé seul, avec l’auxiliaire être … | rédigée, à aligner | 3e-francais-participe-passe (V) |
| 4 | Expression écrite : L’argumentation : analyser la structure d’un texte argument… | rédigée, à aligner | 3e-francais-argumentation (V) |
| 5 | Titres des leçons | non-leçon |  |
| 6 | Lecture Méthodique : texte 1 | lecture |  |
| 7 | Grammaire : Les types de phrases obligatoires | rédigée, à aligner | 3e-francais-types-phrases (V) |
| 8 | LA VIE QUOTIDIENNE : produire, à l’écrit comme à l’oral, un texte narratif enri… | manquante |  |
| 9 | Orthographe : Les accords complexes dans la phrase : sujet inversé/éloigné, gro… | rédigée, à aligner | 3e-francais-accords-complexes (V) |
| 10 | Expression écrite : Le texte narratif : produire un texte narratif enrichi de s… | rédigée, à aligner | 3e-francais-narratif-enrichi (V) |
| 11 | Lecture suivie : Ville Cruelle d’Eza Boto | rédigée | 3e-fr-ville-cruelle (L) |
| 12 | Conjugaison : Emploi des temps simples de l’indicatif : le présent et le futur … | rédigée, à aligner | 3e-francais-present-futur (V) |
| 13 | Lecture suivie : La marmite de Koka Mballa de Guy Menga | lecture |  |
| 14 | Conjugaison : le mode subjonctif : formation et valeurs | rédigée, à aligner | 3e-francais-subjonctif (V) |
| 15 | Expression orale : Le débat : réfuter un point de vue (convaincre ou persuader) | rédigée | 3e-francais-debat-refuter (V) |
| 16 | Expression écrite : Le texte argumentatif : | rédigée, à aligner | 3e-francais-expression-argumentative (V) |
| 17 | Organiser un texte argumentatif | manquante |  |
| 18 | Expression orale : Le compte rendu oral : | rédigée | 3e-francais-compte-rendu-oral (V) |
| 19 | prendre des notes, organiser et présenter oralement un compte rendu | non-leçon |  |
| 20 | Expression écrite : Le texte narratif : produire un texte narratif enrichi de d… | rédigée | 3e-francais-narratif-dialogues (V) |
| 21 | Lecture méthodique : texte 2 | lecture |  |
| 22 | Lecture méthodique : texte 6 | lecture |  |
| 23 | Grammaire : La subordonnée complétive | rédigée, à aligner | 3e-francais-subordonnee-completive (V) |
| 24 | Vocabulaire : vocabulaire lié à la citoyenneté et à l’environnement : la dériva… | rédigée, à aligner | 3e-francais-derivation (V) |
| 25 | Expression écrite : Le texte argumentatif : | rédigée | 3e-francais-devoir-argumentatif (V) |
| 26 | Produire un texte argumentatif | manquante |  |
| 27 | Grammaire : Le style direct et le style indirect | rédigée, à aligner | 3e-francais-style-direct-indirect (V) |
| 28 | Vocabulaire: Le vocabulaire des sentiments relatif à la vie quotidienne | rédigée, à aligner | 3e-francais-vocabulaire-sentiments (V) |
| 29 | Expression écrite : Produire un texte narratif enrichi de séquences descriptive… | manquante |  |
| 30 | Expression orale : Analyse de la tâche, Mobilisation des ressources et producti… | non-leçon |  |
| 31 | Expression orale : Confrontation des productions | non-leçon |  |
| 32 | Expression écrite: Analyse de la tâche, Mobilisation des ressources et producti… | non-leçon |  |
| 33 | Expression écrite / orale : Confrontation des productions | non-leçon |  |
| 34 | Compte rendu et remédiation : compte rendu | non-leçon |  |
| 35 | Compte rendu et remédiation : remédiation | non-leçon |  |
| 36 | Lecture méthodique : texte 3 | lecture |  |
| 37 | LA VIE SOCIOCULTURELLE : produire, à l’oral un exposé, et à l’écrit un texte ex… | manquante |  |
| 38 | Grammaire : La ponctuation : le point-virgule, les deux points, les parenthèses | rédigée, à aligner | 3e-francais-ponctuation-point-virgule (V) |
| 39 | Orthographe : Les homophones lexicaux | rédigée, à aligner | 3e-francais-homophones-lexicaux (V) |
| 40 | Expression écrite : Texte explicatif : présenter les éléments constitutifs du t… | rédigée, à aligner | 3e-francais-texte-explicatif (V) |
| 41 | Lecture suivie: Ville cruelle d’Eza Boto | doublon (rang 11) |  |
| 42 | Conjugaison : Les valeurs du présent de l’indicatif | rédigée, à aligner | 3e-francais-valeurs-present (V) |
| 43 | Expression orale : L’exposé oral : | manquante |  |
| 44 | préparer un exposé (analyser le thème, élaborer un plan et rédiger un exposé) e… | rédigée, à aligner | 3e-francais-expose-oral (V) |
| 45 | Expression écrite : Le texte explicatif : | rédigée | 3e-francais-organiser-explicatif (V) |
| 46 | organiser un texte explicatif | manquante |  |
| 47 | Lecture méthodique : texte 4 | lecture |  |
| 48 | Grammaire: Les niveaux de langue | rédigée | 3e-francais-niveaux-langue (V) |
| 49 | Vocabulaire : Le vocabulaire de la vie socioculturelle : les synonymes et les a… | rédigée, à aligner | 3e-francais-synonymes-antonymes (V) |
| 50 | Expression écrite : Le texte explicatif : produire un texte explicatif | rédigée | 3e-francais-produire-explicatif (V) |
| 51 | Expression orale : Analyse de la tâche, Mobilisation des ressources et producti… | non-leçon |  |
| 52 | Expression orale : Confrontation des productions | non-leçon |  |
| 53 | Expression écrite: Analyse de la tâche, Mobilisation des ressources et producti… | non-leçon |  |
| 54 | Expression écrite : Confrontation des productions | non-leçon |  |
| 55 | Compte rendu et remédiation : compte rendu | non-leçon |  |
| 56 | Compte rendu et remédiation : remédiation | non-leçon |  |
| 57 | Expression orale : Analyse de la tâche, Mobilisation des ressources et producti… | non-leçon |  |
| 58 | Expression orale : Confrontation des productions | non-leçon |  |
| 59 | Expression écrite: Analyse de la tâche, Mobilisation des ressources et producti… | non-leçon |  |
| 60 | Expression écrite: Confrontation des productions | non-leçon |  |
| 61 | Compte rendu et remédiation : compte rendu | non-leçon |  |
| 62 | Compte rendu et remédiation : remédiation | non-leçon |  |
| 63 | Expression écrite : Le texte argumentatif : rédiger un paragraphe du corps du d… | rédigée, à aligner | 3e-francais-paragraphe-argumentatif (V) |
| 64 | Expression orale : Analyse de la tâche, Mobilisation des ressources et producti… | non-leçon |  |
| 65 | Expression orale : Confrontation des productions | non-leçon |  |
| 66 | Expression écrite: Analyse de la tâche, Mobilisation des ressources et producti… | non-leçon |  |
| 67 | Expression écrite: Confrontation des productions | non-leçon |  |
| 68 | Compte rendu et remédiation : compte rendu | non-leçon |  |
| 69 | Compte rendu et remédiation : remédiation | non-leçon |  |
| 70 | Lecture suivie : La marmite de Koka Mballa | lecture |  |
| 71 | Grammaire : La structure de la phrase | rédigée, à aligner | 3e-francais-structure-phrase (V) |
| 72 | Orthographe : L’accord du participe passé des verbes pronominaux | rédigée, à aligner | 3e-francais-pp-pronominaux (V) |
| 73 | Expression écrite : Le texte argumentatif : produire une introduction | rédigée, à aligner | 3e-francais-introduction-argumentative (V) |
| 74 | Lecture méthodique : texte 7 | lecture |  |
| 75 | Conjugaison : Le mode conditionnel : formation, valeurs d’emploi | rédigée, à aligner | 3e-francais-conditionnel-3e (V) |
| 76 | Expression orale : L’entretien d’embauche : écouter l’interlocuteur, répondre a… | rédigée, à aligner | 3e-francais-entretien-embauche (V) |
| 77 | Lecture méthodique : texte 8 | lecture |  |
| 78 | Grammaire : Les subordonnées circonstancielles de cause et de conséquence | rédigée | 3e-francais-cause-consequence (V) |
| 79 | Vocabulaire : Le vocabulaire relatif à la vie économique : dénotation et connot… | rédigée, à aligner | 3e-francais-denotation-connotation (V) |
| 80 | Expression écrite Le texte argumentatif : rédiger une conclusion | rédigée, à aligner | 3e-francais-conclusion-argumentative (V) |
| 81 | Lecture méthodique : texte 9 | lecture |  |
| 82 | Grammaire : La subordonnée de condition et de but | rédigée | 3e-francais-condition-but (V) |
| 83 | Orthographe : L’accord du participe passé suivi d’un infinitif | rédigée, à aligner | 3e-francais-participe-passe-infinitif (V) |
| 84 | Expression écrite : Le texte injonctif : analyser la structure du texte injonct… | rédigée, à aligner | 3e-francais-texte-injonctif (V) |
| 85 | Lecture suivie : Petites gouttes de chants pour créer l’homme | lecture |  |
| 86 | Conjugaison : Le mode impératif : formation et valeurs | rédigée, à aligner | 3e-francais-imperatif (V) |
| 87 | Expression orale : Le commentaire de l’image : décrire, analyser et interpréter… | rédigée, à aligner | 3e-francais-commentaire-image (V) |
| 88 | Expression écrite : Le texte injonctif : organiser un texte injonctif | rédigée | 3e-francais-organiser-injonctif (V) |
| 89 | Lecture méthodique : texte 10 | lecture |  |
| 90 | Grammaire : Les figures de style : la comparaison, la métaphore et l’hyperbole | rédigée | 3e-francais-figures-style (V) |
| 91 | Vocabulaire : vocabulaire relatif au bien- être et à la santé : formation des a… | rédigée, à aligner | 3e-francais-adverbes-maniere (V) |
| 92 | Expression écrite : Le texte injonctif : produire un texte injonctif | rédigée | 3e-francais-produire-injonctif (V) |
| 93 | Expression orale : Analyse de la tâche, Mobilisation des ressources et producti… | non-leçon |  |
| 94 | Expression orale : Confrontation des productions | non-leçon |  |
| 95 | Expression écrite: Analyse de la tâche, Mobilisation des ressources et producti… | non-leçon |  |
| 96 | Expression écrite: Confrontation des productions | non-leçon |  |
| 97 | Compte rendu et remédiation : compte rendu | non-leçon |  |
| 98 | Compte rendu et remédiation : remédiation | non-leçon |  |
| 99 | Lecture méthodique : texte 11 | lecture |  |
| 100 | Grammaire : Les subordonnées infinitives et participiales | rédigée, à aligner | 3e-francais-subordonnees-infinitives-participiales (V) |
| 101 | Orthographe : Le pluriel des adjectifs de couleurs | rédigée, à aligner | 3e-francais-adjectifs-couleur (V) |
| 102 | Expression écrite : L’article de journal : présenter les éléments constitutifs … | rédigée, à aligner | 3e-francais-article-journal (V) |
| 103 | Lecture suivie : Petites gouttes de chants pour créer l’homme | lecture |  |
| 104 | Conjugaison : Les modes impersonnels : l’infinitif et le participe (formation e… | rédigée, à aligner | 3e-francais-modes-impersonnels (V) |
| 105 | Expression orale : Faire un reportage : préciser les circonstances de l’évèneme… | rédigée | 3e-francais-reportage (V) |
| 106 | Lecture méthodique : texte 12 | lecture |  |
| 107 | Grammaire : Les figures de style : la gradation et l’énumération | rédigée, à aligner | 3e-francais-gradation-enumeration (V) |
| 108 | Vocabulaire : vocabulaire relatif aux médias et à la communication : formation … | rédigée, à aligner | 3e-francais-sigles-acronymes (V) |
| 109 | Expression écrite : L’article du journal : rédiger l’article | rédigée | 3e-francais-rediger-article (V) |
| 110 | Expression orale : Analyse de la tâche, Mobilisation des ressources et producti… | non-leçon |  |
| 111 | Expression orale : Confrontation des productions | non-leçon |  |
| 112 | Expression écrite: Analyse de la tâche, Mobilisation des ressources et producti… | non-leçon |  |
| 113 | Expression écrite: Confrontation des productions | non-leçon |  |
| 114 | Compte rendu et remédiation : compte rendu | non-leçon |  |
| 115 | Compte rendu et remédiation : remédiation | non-leçon |  |

</details>

<details><summary>Anglais — 38 rédigées sur 130 rangs, 45 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Speaking: Exchanges information about interacting with peers from other tribes/… | rédigée | 3e-anglais-speaking-other-cultures (V) |
| 2 | Grammar: Revise the present tenses. | rédigée | 3e-en-present (L) |
| 3 | Vocabulary: Words and expressions related to tribes/cultures in Cameroon. | rédigée, à aligner | 3e-anglais-tribes-cultures (V) |
| 4 | Listening: Texts on socialising with friends and neighbours of other religions. | rédigée | 3e-anglais-listening-neighbours-religions (V) |
| 5 | Grammar: Adjuncts: 'while', 'for', 'neither…nor', 'either…or', 'only', 'also', … | rédigée, à aligner | 3e-anglais-adjuncts (V) |
| 6 | Vocabulary: Words and expressions related to socialising with neighbours of oth… | manquante |  |
| 7 | Reading: Texts on tolerating and accepting others. | rédigée | 3e-anglais-reading-tolerance (V) |
| 8 | Grammar: Ellipsis, e.g., Ndongo loves Ngum, and so does Ekwalla. | rédigée, à aligner | 3e-anglais-ellipsis (V) |
| 9 | Vocabulary: Words and expressions related to tolerating and accepting others. | manquante |  |
| 10 | Grammar: Definite and indefinite articles. (a/and/the) | rédigée | 3e-en-articles (L) |
| 11 | Vocabulary: Words and expressions related to taking part in cross-national cele… | manquante |  |
| 12 | Writing: Writes compositions related to cross-national celebrations. | rédigée | 3e-anglais-writing-informal-letter (V) |
| 13 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 14 | Speaking: Exchanges information about interacting with peers from other tribes/… | doublon (rang 1) |  |
| 15 | Grammar: Revise the present tenses. | doublon (rang 2) |  |
| 16 | Vocabulary: Words and expressions related to tribes/cultures in Cameroon. | doublon (rang 3) |  |
| 17 | Listening: Texts on socialising with friends and neighbours of other religions. | doublon (rang 4) |  |
| 18 | Grammar: Adjuncts: 'while', 'for', 'neither…nor', 'either…or', 'only', 'also', … | doublon (rang 5) |  |
| 19 | Vocabulary: Words and expressions related to socialising with neighbours of oth… | manquante |  |
| 20 | Reading: Texts on tolerating and accepting others. | doublon (rang 7) |  |
| 21 | Grammar: Ellipsis, e.g., Ndongo loves Ngum, and so does Ekwalla. | doublon (rang 8) |  |
| 22 | Vocabulary: Words and expressions related to tolerating and accepting others. | manquante |  |
| 23 | Grammar: Definite and indefinite articles. (a/and/the) | doublon (rang 10) |  |
| 24 | Vocabulary: Words and expressions related to taking part in cross-national cele… | manquante |  |
| 25 | Writing: Writes compositions related to cross-national celebrations. | doublon (rang 12) |  |
| 26 | INTEGRATION ACTIVITIES/ EVALUATION/REMEDIATION | non-leçon |  |
| 27 | Speaking: Exchanges information about going to the restaurant. | rédigée | 3e-anglais-speaking-restaurant (V) |
| 28 | Grammar: Recycle comparatives. | rédigée | 3e-anglais-comparatives (V) |
| 29 | Vocabulary: Words and expressions related to a restaurant. | manquante |  |
| 30 | Listening: Texts on enquiring about accommodation. | rédigée | 3e-anglais-listening-accommodation (V) |
| 31 | Grammar: Simple expressions of purpose. | rédigée | 3e-anglais-purpose (V) |
| 32 | Vocabulary: Words and expressions related to enquiring about accommodation. | manquante |  |
| 33 | Reading: Texts related to finding best buys. | rédigée | 3e-anglais-reading-best-buys (V) |
| 34 | Grammar: Complex sentences (coordination and subordination. | rédigée | 3e-anglais-complex-sentences (V) |
| 35 | Vocabulary: Words and expressions related to what to consider for best buys. | manquante |  |
| 36 | Grammar: Gerunds. | rédigée | 3e-anglais-gerunds (V) |
| 37 | Vocabulary: Words and expressions related to leisure activities. | manquante |  |
| 38 | Writing: Composition about participating in leisure activities. | rédigée | 3e-anglais-writing-leisure (V) |
| 39 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 40 | Speaking: Exchanges information about going to the restaurant. | doublon (rang 27) |  |
| 41 | Grammar: Recycle comparatives. | doublon (rang 28) |  |
| 42 | Vocabulary: Words and expressions related to a restaurant. | manquante |  |
| 43 | Listening: Texts on enquiring about accommodation. | doublon (rang 30) |  |
| 44 | Grammar: Simple expressions of purpose. | doublon (rang 31) |  |
| 45 | Vocabulary: Words and expressions related to enquiring about accomodation. | manquante |  |
| 46 | Reading: Texts related to finding best buys. | doublon (rang 33) |  |
| 47 | Grammar: Complex sentences (coordination and subordination. | doublon (rang 34) |  |
| 48 | Vocabulary: Words and expressions related to what to consider for best buys. | manquante |  |
| 49 | Grammar: Gerunds. | doublon (rang 36) |  |
| 50 | Vocabulary: Words and expressions related to leisure activities. | manquante |  |
| 51 | Writing: Composition about participating in leisure activities. | doublon (rang 38) |  |
| 52 | INTEGRATION ACTIVITIES/ EVALUATION/ REMEDIATION | non-leçon |  |
| 53 | Speaking: Exchanges information about environmental issues. | rédigée | 3e-anglais-speaking-environment (V) |
| 54 | Grammar: Relative clauses. | rédigée | 3e-anglais-relative-clauses (V) |
| 55 | Vocabulary: Words and expressions related to environmental issues. | manquante |  |
| 56 | Listening: Texts about weather conditions. | rédigée | 3e-anglais-listening-weather (V) |
| 57 | Grammar: Direct and indirect speeches. | rédigée | 3e-anglais-reported-speech (V) |
| 58 | Vocabulary: Words and expressions related to weather conditions. | manquante |  |
| 59 | Reading: Texts on climate change and global warming. | rédigée | 3e-anglais-reading-climate-change (V) |
| 60 | Grammar: First and second conditionals. | rédigée | 3e-anglais-conditionals (V) |
| 61 | Vocabulary: Words and expressions related to climate change and global warming. | manquante |  |
| 62 | Grammar: More difficult structures with adjectives: How + adjective, the superl… | rédigée | 3e-anglais-adjective-structures (V) |
| 63 | Vocabulary: Words and expressions related to garbage collection and recycling s… | manquante |  |
| 64 | Writing: Writes compositions about garbage collection and recycling services. | rédigée | 3e-anglais-writing-formal-letter (V) |
| 65 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 66 | Speaking: Exchanges information about environmental issues. | doublon (rang 53) |  |
| 67 | Grammar: Relative clauses. | doublon (rang 54) |  |
| 68 | Vocabulary: Words and expressions related to environmental issues. | manquante |  |
| 69 | Listening: Texts about weather conditions. | doublon (rang 56) |  |
| 70 | Grammar: Direct and indirect speeches. | doublon (rang 57) |  |
| 71 | Vocabulary: Words and expressions related to weather conditions. | manquante |  |
| 72 | Reading: Texts on climate change and global warming. | doublon (rang 59) |  |
| 73 | Grammar: First and second conditionals. | doublon (rang 60) |  |
| 74 | Vocabulary: Words and expressions related to climate change and global warming. | manquante |  |
| 75 | Grammar: More difficult structures with adjectives: How + adjective, the superl… | doublon (rang 62) |  |
| 76 | Vocabulary: Words and expressions related to garbage collection and recycling s… | manquante |  |
| 77 | Writing: Writes compositions about garbage collection and recycling services. | doublon (rang 64) |  |
| 78 | INTEGRATION ACTIVITIES/ EVALUATION/REMEDIATION | non-leçon |  |
| 79 | Speaking: Exchanges information about volunteering in gender equality promotion… | rédigée | 3e-anglais-speaking-gender-equality (V) |
| 80 | Grammar: Recycle the activa and passive voices. | rédigée | 3e-anglais-passive-voice (V) |
| 81 | Vocabulary: Words and expressions related to volunteering in gender equality pr… | manquante |  |
| 82 | Listening: Texts on participating in training activities/courses on democracy. | rédigée | 3e-anglais-listening-democracy-course (V) |
| 83 | Grammar: Use of question tags. | rédigée | 3e-anglais-question-tags (V) |
| 84 | Vocabulary: Words and expressions related to participating in training activiti… | manquante |  |
| 85 | Reading: texts on taking part in polls/surveys | rédigée | 3e-anglais-reading-polls-surveys (V) |
| 86 | Grammar: Identifying word order in questions. | rédigée | 3e-anglais-word-order-questions (V) |
| 87 | Vocabulary: Words and expressions related to taking part in polls/surveys. | manquante |  |
| 88 | Grammar: Use of phrasal verbs. | rédigée | 3e-anglais-phrasal-verbs (V) |
| 89 | Vocabulary: Words and expressions related to campaigning and voting for school … | manquante |  |
| 90 | Writing: Writes compositions on campaigning and voting for school prefects. | rédigée | 3e-anglais-writing-speech (V) |
| 91 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 92 | Speaking: Exchanges information about volunteering in gender equality promotion… | doublon (rang 79) |  |
| 93 | Grammar: Recycle the active and passive voices. | manquante |  |
| 94 | Vocabulary: Words and expressions related to volunteering in gender equality pr… | manquante |  |
| 95 | Listening: Texts on participating in training activities/courses on democracy. | doublon (rang 82) |  |
| 96 | Grammar: Use of question tags. | doublon (rang 83) |  |
| 97 | Vocabulary: Words and expressions related to participating in training activiti… | manquante |  |
| 98 | Reading: texts on taking part in polls/surveys | doublon (rang 85) |  |
| 99 | Grammar: Identifying word order in questions. | doublon (rang 86) |  |
| 100 | Vocabulary: Words and expressions related to taking part in polls/surveys. | manquante |  |
| 101 | Grammar: Use of phrasal verbs. | doublon (rang 88) |  |
| 102 | Vocabulary: Words and expressions related to campaigning and voting for school … | manquante |  |
| 103 | Writing: Writes compositions on campaigning and voting for school prefects. | doublon (rang 90) |  |
| 104 | INTEGRATION ACTIVITIES/EVALUATION/REMEDIATION | non-leçon |  |
| 105 | Speaking: Exchanges information about subscribing to service packages (telephon… | rédigée | 3e-anglais-speaking-service-packages (V) |
| 106 | Grammar: Using phrasal verbs related to ICTs. | manquante |  |
| 107 | ; Vocabulary: Words and expressions related to subscribing to service packages … | manquante |  |
| 108 | Listening: Texts on complaining about service quality. | rédigée | 3e-anglais-listening-complaints (V) |
| 109 | Grammar: Reviewing the comparatives of adjectives. | manquante |  |
| 110 | Vocabulary: Words and expressions related to complaining about service quality. | manquante |  |
| 111 | Reading: Texts about facing difficulties with Android phones/iPhones/iPads and … | rédigée | 3e-anglais-reading-smartphones (V) |
| 112 | Grammar: Review the first and second conditionals. | manquante |  |
| 113 | Vocabulary: Words and expressions related to facing difficulties with Android p… | manquante |  |
| 114 | Grammar: Review sequence markers. | rédigée | 3e-anglais-sequence-markers (V) |
| 115 | Vocabulary: Words and expressions related to relaxing with video games/computer… | manquante |  |
| 116 | ; Writing: Writes compositions on relaxing with video games/computer/phones, et… | rédigée | 3e-anglais-writing-argumentative (V) |
| 117 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 118 | Speaking: Exchanges information about subscribing to service packages (telephon… | doublon (rang 105) |  |
| 119 | Grammar: Using phrasal verbs related to ICTs. | manquante |  |
| 120 | ; Vocabulary: Words and expressions related to subscribing to service packages … | manquante |  |
| 121 | Listening: Texts on complaining about service quality. | doublon (rang 108) |  |
| 122 | Grammar: Reviewing the comparatives of adjectives. | manquante |  |
| 123 | Vocabulary: Words and expressions related to complaining about service quality. | manquante |  |
| 124 | Reading: Texts about facing difficulties with Android phones/iPhones/iPads and … | doublon (rang 111) |  |
| 125 | Grammar: Review the first and second conditionals. | manquante |  |
| 126 | Vocabulary: Words and expressions related to facing difficulties with Android p… | manquante |  |
| 127 | Grammar: Review sequence markers. | doublon (rang 114) |  |
| 128 | Vocabulary: Words and expressions related to relaxing with video games/computer… | manquante |  |
| 129 | Writing: Writes compositions on relaxing with video games/computer/phones, etc. | doublon (rang 116) |  |
| 130 | INTEGRATION ACTIVITIES/EVALUATION/REMEDIATION | non-leçon |  |

</details>

<details><summary>Mathématiques — 56 rédigées sur 56 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | PGCD - algorithme des soustractions | rédigée, à aligner | 3e-maths-r01 (V) |
| 2 | PGDC- algorithme d’Euclide | rédigée | 3e-maths-r02 (V) |
| 3 | Relation entre le PPCM et PGCD de deux entiers naturels | rédigée | 3e-maths-r03 (V) |
| 4 | Propriété directe de Thalès | rédigée | 3e-maths-thales (L) |
| 5 | Propriété réciproque de Thalès | rédigée | 3e-maths-r05 (V) |
| 6 | Racines carrées d’un réel positif | rédigée | 3e-maths-racines (L) |
| 7 | Ensemble des nombres réels | rédigée, à aligner | 3e-maths-r07 (V) |
| 8 | Activités d'intégration | rédigée, à aligner | 3e-maths-r08 (V) |
| 9 | Somme et produit des nombres réels comportant un radical | rédigée | 3e-maths-r09 (V) |
| 10 | Quotient des nombres réels comportant un radical | rédigée | 3e-maths-r10 (V) |
| 11 | Puissances entières d'un nombre réel | rédigée, à aligner | 3e-maths-r11 (V) |
| 12 | Comparaison de deux nombres réels comportant un radical | rédigée, à aligner | 3e-maths-r12 (V) |
| 13 | Activités d'intégration | rédigée, à aligner | 3e-maths-r13 (V) |
| 14 | Encadrement d'un nombre réel | rédigée, à aligner | 3e-maths-r14 (V) |
| 15 | Intervalles de IR | rédigée, à aligner | 3e-maths-r15 (V) |
| 16 | Sinus, cosinus et tangente d’un angle aigu dans un triangle rectangle | rédigée | 3e-maths-r16 (V) |
| 17 | Mesure d'un angle aigu et longueur d'un côté dans un triangle rectangle | rédigée | 3e-maths-r17 (V) |
| 18 | Activités d'intégration | rédigée, à aligner | 3e-maths-r18 (V) |
| 19 | Expression littérale | rédigée, à aligner | 3e-maths-r19 (V) |
| 20 | Monômes et polynômes | rédigée, à aligner | 3e-maths-r20 (V) |
| 21 | Développement et réduction d’une expression littérale | rédigée | 3e-maths-r21 (V) |
| 22 | Factorisation d’une expression littérale | rédigée | 3e-maths-r22 (V) |
| 23 | Fractions rationnelles | rédigée, à aligner | 3e-maths-r23 (V) |
| 24 | Section d’un cône et éléments métriques | rédigée | 3e-maths-r24 (V) |
| 25 | Section d’une pyramide et éléments métriques | rédigée | 3e-maths-r25 (V) |
| 26 | Activités d'intégration | rédigée, à aligner | 3e-maths-r26 (V) |
| 27 | Produit d’un vecteur par un nombre réel | rédigée, à aligner | 3e-maths-r27 (V) |
| 28 | Vecteurs colinéaires ; vecteurs directeurs d’une droite. | rédigée, à aligner | 3e-maths-r28 (V) |
| 29 | Coordonnées d’un vecteur AB | rédigée, à aligner | 3e-maths-r29 (V) |
| 30 | Distance de deux points. | rédigée | 3e-maths-r30 (V) |
| 31 | Condition de colinéarité | rédigée, à aligner | 3e-maths-r31 (V) |
| 32 | Condition d’orthogonalité | rédigée, à aligner | 3e-maths-r32 (V) |
| 33 | Equations de la forme ax+b=0 | rédigée | 3e-maths-r33 (V) |
| 34 | Equations se ramenant à une équation du 1er degré à une inconnue dans IR | rédigée, à aligner | 3e-maths-r34 (V) |
| 35 | Inéquations de la forme ax+b supérieur à 0 | rédigée, à aligner | 3e-maths-r35 (V) |
| 36 | Activités d'intégration | rédigée, à aligner | 3e-maths-r36 (V) |
| 37 | Équations cartésiennes d’une droite passant par deux points | rédigée | 3e-maths-r37 (V) |
| 38 | Équations cartésiennes d’une droite de vecteur directeur donné. | rédigée, à aligner | 3e-maths-r38 (V) |
| 39 | Équations cartésiennes d’une droite de coefficient directeur donné. | rédigée, à aligner | 3e-maths-r39 (V) |
| 40 | Positions relatives de deux droites | rédigée, à aligner | 3e-maths-r40 (V) |
| 41 | Équations du premier degré dans ℝ × ℝ | rédigée, à aligner | 3e-maths-r41 (V) |
| 42 | Systèmes de deux équations du premier degré dans ℝ × ℝ | rédigée | 3e-maths-r42 (V) |
| 43 | Angles inscrits et angles au centre associés | rédigée | 3e-maths-r43 (V) |
| 44 | Angles inscrits interceptant le même arc | rédigée, à aligner | 3e-maths-r44 (V) |
| 45 | Polygones réguliers particulier : triangle équilatéral ; hexagone régulier | rédigée, à aligner | 3e-maths-r45 (V) |
| 46 | Polygones réguliers particulier : carré ; octogone régulier | rédigée, à aligner | 3e-maths-r46 (V) |
| 47 | Activités d'intégration | rédigée, à aligner | 3e-maths-r47 (V) |
| 48 | Regroupement en classe : classe modale ; fréquence d’une classe | rédigée, à aligner | 3e-maths-r48 (V) |
| 49 | Regroupement en classe : moyenne d’une série statistique | rédigée | 3e-maths-r49 (V) |
| 50 | Représentations graphiques d’une série statistique regroupée en classes | rédigée, à aligner | 3e-maths-r50 (V) |
| 51 | Image d’un point par une homothétie | rédigée, à aligner | 3e-maths-r51 (V) |
| 52 | Agrandissement ; réduction | rédigée, à aligner | 3e-maths-r52 (V) |
| 53 | Applications affines : images et antécédents ; sens de variation | rédigée | 3e-maths-r53 (V) |
| 54 | Représentation graphique d’une application affine | rédigée, à aligner | 3e-maths-r54 (V) |
| 55 | Applications affines par intervalles | rédigée, à aligner | 3e-maths-r55 (V) |
| 56 | Activités d'intégration | rédigée, à aligner | 3e-maths-r56 (V) |

</details>

<details><summary>Physique-chimie-techno — 33 rédigées sur 33 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Séance 1 : Atome | rédigée | 3e-pct-atome (L) |
| 2 | Séance 2 : Molécules et ions | rédigée | 3e-pct-r02 (V) |
| 3 | Séance 3: Tableau de classification de Mendeleïev | rédigée | 3e-pct-r03 (V) |
| 4 | Séance 4 : La mole | rédigée | 3e-pct-r04 (V) |
| 5 | Séance 5 : réactions chimiques | rédigée | 3e-pct-r05 (V) |
| 6 | Séance 6 : Les dangers des combustions | rédigée, à aligner | 3e-pct-r06 (V) |
| 7 | Séance 7 : Electrolyse et synthèse de l’eau | rédigée | 3e-pct-r07 (V) |
| 8 | Séance 8 : Généralités sur les solutions aqueuses | rédigée | 3e-pct-r08 (V) |
| 9 | Séance 9 : Notions de concentration molaire et de pH | rédigée | 3e-pct-ph (L) |
| 10 | Séance 10 : Coupe simple d’un objet et étapes d’exécution | rédigée, à aligner | 3e-pct-r10 (V) |
| 11 | Séance 11 : Définitions des notions | rédigée, à aligner | 3e-pct-r11 (V) |
| 12 | Séance 12 : Quelques systèmes de transmission de mouvement | rédigée, à aligner | 3e-pct-r12 (V) |
| 13 | Séance 13 : Définitions, avantages et inconvénients du système, méthodes de cor… | rédigée | 3e-pct-r13 (V) |
| 14 | Séance 14 : Définitions, avantages et inconvénients des engrenages. | rédigée | 3e-pct-r14 (V) |
| 15 | Séance 15 : Définitions des notions-Quelques machines simples | rédigée | 3e-pct-r15 (V) |
| 16 | Séance 16 : Avantages et inconvénients des machines simples | rédigée, à aligner | 3e-pct-r16 (V) |
| 17 | Séance 17 : Définitions des notions-Description des modes de production et de t… | rédigée | 3e-pct-r17 (V) |
| 18 | Séance 18 : Définitions des notions-Les dispositifs de visualisation | rédigée | 3e-pct-r18 (V) |
| 19 | Séance 19 : Définitions et unités des notions- Instruments de mesure | rédigée | 3e-pct-r19 (V) |
| 20 | Séance 20 : Expression de la puissance électrique pour un résistor | rédigée | 3e-pct-r20 (V) |
| 21 | Séance 21 : Fonction d’un adaptateur-Fonction de transformation | rédigée, à aligner | 3e-pct-r21 (V) |
| 22 | Séance 22 : Définitions, composition et étapes de raffinage | rédigée | 3e-pct-r22 (V) |
| 23 | Séance 23 : Principales utilisation- Lutte contre la pollution | rédigée, à aligner | 3e-pct-r23 (V) |
| 24 | Séance 24 : Définitions et classifications- Utilisation et gestion. | rédigée, à aligner | 3e-pct-r24 (V) |
| 25 | Séance 25 : Définitions, classements | rédigée | 3e-pct-r25 (V) |
| 26 | Séance 26 : Les éléments d’un moteur et leurs rôles | rédigée, à aligner | 3e-pct-r26 (V) |
| 27 | Séance 27 :Définitions- Différence entre un moteur diésel et un moteur à essence | rédigée, à aligner | 3e-pct-r27 (V) |
| 28 | Séance 28 : Etude théorique et étude technique-Principe de fonctionnement | rédigée | 3e-pct-r28 (V) |
| 29 | Séance 29 : Eléments essentiels, les parties d’une installation | rédigée, à aligner | 3e-pct-r29 (V) |
| 30 | Séance 30 : Bornes d’une prise et fonctionnement d’un tournevis testeur. | rédigée, à aligner | 3e-pct-r30 (V) |
| 31 | Séance 31 : Fonctions et reconnaissance des schémas. | rédigée | 3e-pct-r31 (V) |
| 32 | Séance 32 : Définitions et dangers | rédigée, à aligner | 3e-pct-r32 (V) |
| 33 | Séance 33 : Risques et dispositifs de sécurité. | rédigée | 3e-pct-r33 (V) |

</details>

<details><summary>SVT — 55 rédigées sur 55 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact, présentation générale du programme annuel et évaluation diagn… | rédigée, à aligner | 3e-svt-r01 (V) |
| 2 | Séance 1 : Ressemblances entre les individus : les caractères de l’espèce humai… | rédigée | 3e-svt-ressemblances (L) |
| 3 | Séance 2 : Différences entre les individus : caractères héréditaires et caractè… | rédigée, à aligner | 3e-svt-r03 (V) |
| 4 | Séance 3 : Localisation de l’information génétique : résultats d’expériences de… | rédigée | 3e-svt-r04 (V) |
| 5 | Séance 4 : Nature de l’information génétique : notions de chromosome et d’ADN. | rédigée | 3e-svt-adn (L) |
| 6 | TP N°1 : Mise en évidence du matériel génétique d’une cellule. | rédigée, à aligner | 3e-svt-r06 (V) |
| 7 | TP N°2 : Conception des maquettes des paires de chromosomes homologues (monochr… | rédigée, à aligner | 3e-svt-r07 (V) |
| 8 | Séance 5 : Nature de l’information génétique : chromosomes de l’espèce humaine. | rédigée | 3e-svt-r08 (V) |
| 9 | TP N°3 : Conception de maquette d’un caryotype humain. | rédigée, à aligner | 3e-svt-r09 (V) |
| 10 | Séance 6 : Les gènes humains. | rédigée | 3e-svt-r10 (V) |
| 11 | Séance 7 : Gènes et diversité humaine : étude d’un caractère : le groupe sangui… | rédigée | 3e-svt-r11 (V) |
| 12 | TP N°4 : recherche des groupes sanguins du système ABO et du facteur rhésus. | rédigée, à aligner | 3e-svt-r12 (V) |
| 13 | Séance 8 : Apprentissage de l’intégration. | rédigée, à aligner | 3e-svt-r13 (V) |
| 14 | Séance 9 : Différents groupes de microorganismes (bactéries, virus, champignons… | rédigée | 3e-svt-r14 (V) |
| 15 | TP N°5 : Observation des microbes au microscope optique. | rédigée, à aligner | 3e-svt-r15 (V) |
| 16 | Séance 10 : Mode de vie des microbes : reproduction. | rédigée | 3e-svt-r16 (V) |
| 17 | Séance 11 : Mode de vie des microbes : nutrition et respiration. | rédigée, à aligner | 3e-svt-r17 (V) |
| 18 | Séance 12 : Contamination par les microorganismes : différentes voies de pénétr… | rédigée, à aligner | 3e-svt-r18 (V) |
| 19 | Séance 13 : Des pratiques pour éviter la contamination : asepsie, antisepsie et… | rédigée, à aligner | 3e-svt-r19 (V) |
| 20 | TP N°6 : pratique de l’asepsie et de l’antisepsie. | rédigée, à aligner | 3e-svt-r20 (V) |
| 21 | Séance 14 : La réponse immunitaire non spécifique : la peau, les muqueuses et l… | rédigée, à aligner | 3e-svt-r21 (V) |
| 22 | Séance 15 : La réponse immunitaire non spécifique : la réaction inflammatoire e… | rédigée | 3e-svt-r22 (V) |
| 23 | Séance 16 : La réponse immunitaire spécifique : les différents types de lymphoc… | rédigée | 3e-svt-r23 (V) |
| 24 | Séance 17 : Apprentissage de l’intégration | rédigée, à aligner | 3e-svt-r24 (V) |
| 25 | Séance 18 : La multiplication du VIH dans l’organisme : les étapes du mécanisme… | rédigée | 3e-svt-r25 (V) |
| 26 | Séance 19 : VIH/SIDA : différentes phases de la maladie, prévention et traiteme… | rédigée, à aligner | 3e-svt-r26 (V) |
| 27 | Séance 20 : Apprentissage de l’intégration | rédigée, à aligner | 3e-svt-r27 (V) |
| 28 | Séance 21 : Antibiothérapie et Sérothérapie : principe et définition. | rédigée, à aligner | 3e-svt-r28 (V) |
| 29 | Séance 22 : Vaccinothérapie et Séro – Vaccinothérapie : principe et définition. | rédigée | 3e-svt-r29 (V) |
| 30 | Séance 23 : Apprentissage de l’intégration | rédigée, à aligner | 3e-svt-r30 (V) |
| 31 | Séance 24 : Siège de la circulation sanguine : les vaisseaux sanguins. | rédigée | 3e-svt-r31 (V) |
| 32 | Séance 25 : Siège de la circulation sanguine : le cœur. | rédigée | 3e-svt-r32 (V) |
| 33 | TP N°7 : Dissection d’un cœur de mammifère. | rédigée, à aligner | 3e-svt-r33 (V) |
| 34 | Séance 26 : Hygiène de la circulation : les accidents de la circulation du sang… | rédigée, à aligner | 3e-svt-r34 (V) |
| 35 | Séance 27 : Hygiène de la circulation: les accidents de l’appareil circulatoire… | rédigée | 3e-svt-r35 (V) |
| 36 | Séance 28 : Hygiène de la circulation : les accidents de l’appareil circulatoir… | rédigée, à aligner | 3e-svt-r36 (V) |
| 37 | TP N°8 : pratique les soins de premiers secours en cas d’ACV, en cas d’une hémo… | rédigée, à aligner | 3e-svt-r37 (V) |
| 38 | Séance 29 : Anatomie de l’œil, anomalies et maladies de la vision (myopie, hype… | rédigée | 3e-svt-r38 (V) |
| 39 | Séance 30 : Hygiène de la vision. | rédigée, à aligner | 3e-svt-r39 (V) |
| 40 | Séance 31 : Apprentissage de l’intégration | rédigée, à aligner | 3e-svt-r40 (V) |
| 41 | Séance 32 : Un exemple d’endémie : le paludisme (causes, manifestations et moye… | rédigée | 3e-svt-r41 (V) |
| 42 | TP N°9 : utilisation de moustiquaires imprégnées. | rédigée, à aligner | 3e-svt-r42 (V) |
| 43 | Séance 33 : Quelques exemples d’épidémies : la fièvre EBOLA, COVID 19, le cholé… | rédigée, à aligner | 3e-svt-r43 (V) |
| 44 | Séance 34 : Apprentissage de l’intégration. | rédigée, à aligner | 3e-svt-r44 (V) |
| 45 | Séance 35 : Manifestations, origine des séismes et méthodes d’évaluation de l’i… | rédigée | 3e-svt-r45 (V) |
| 46 | Séance 36 : Localisation des séismes à l’échelle mondiale et prévision des séis… | rédigée, à aligner | 3e-svt-r46 (V) |
| 47 | Séance 37 : Les causes des risques liés aux mouvements de terrains : les déform… | rédigée, à aligner | 3e-svt-r47 (V) |
| 48 | Séance 38 : Les causes des risques liés aux mouvements de terrains : L’action m… | rédigée, à aligner | 3e-svt-r48 (V) |
| 49 | Séance 39 : Les techniques de prévention et de protection des accidents liés au… | rédigée, à aligner | 3e-svt-r49 (V) |
| 50 | Séance 40 : Apprentissage de l’intégration. | rédigée, à aligner | 3e-svt-r50 (V) |
| 51 | Séance 41 : Biodiversité dans les écosystèmes (forêt et savane) et interdépenda… | rédigée | 3e-svt-r51 (V) |
| 52 | Séance 42 : Activités humaines détruisant les écosystèmes (feu de brousse, défo… | rédigée, à aligner | 3e-svt-r52 (V) |
| 53 | Séance 43 : Restauration et conservation de la biodiversité d’un écosystème. | rédigée, à aligner | 3e-svt-r53 (V) |
| 54 | TP N°10 : Pratique du reboisement. | rédigée, à aligner | 3e-svt-r54 (V) |
| 55 | Séance 44 : Apprentissage de l’intégration. | rédigée, à aligner | 3e-svt-r55 (V) |

</details>

<details><summary>Histoire — 22 rédigées sur 22 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Conquête et partage de l’Afrique par les Européens | rédigée | 3e-hist-partage (L) |
| 2 | Les résistances en Afrique | rédigée, à aligner | 3e-histoire-resistances (V) |
| 3 | L’Ethiopie et le Libéria : La survie de deux Etats africains | rédigée, à aligner | 3e-histoire-ethiopie-liberia (V) |
| 4 | L’exploitation des colonies d’Afrique | rédigée, à aligner | 3e-histoire-exploitation-colonies (V) |
| 5 | Dossier 1 : Les massacres de masses de la période coloniale : le cas des Herero… | rédigée, à aligner | 3e-histoire-herero (V) |
| 6 | La Première Guerre mondiale | rédigée, à aligner | 3e-histoire-premiere-guerre (V) |
| 7 | La crise de 1929 | rédigée, à aligner | 3e-histoire-crise-1929 (V) |
| 8 | La Deuxième Guerre mondiale | rédigée, à aligner | 3e-histoire-deuxieme-guerre (V) |
| 9 | Le génocide des Juifs | rédigée, à aligner | 3e-histoire-genocide-juifs (V) |
| 10 | Le règlement de la Deuxième Guerre mondiale | rédigée, à aligner | 3e-histoire-reglement-deuxieme-guerre (V) |
| 11 | Les facteurs de la décolonisation | rédigée, à aligner | 3e-histoire-facteurs-decolonisation (V) |
| 12 | La décolonisation de l’Afrique Noire francophone | rédigée, à aligner | 3e-histoire-decolonisation-francophone (V) |
| 13 | La décolonisation de l’Afrique Noire anglophone et lusophone | rédigée, à aligner | 3e-histoire-decolonisation-anglophone-lusophone (V) |
| 14 | Le Cameroun allemand | rédigée | 3e-hist-kamerun (L) |
| 15 | La première guerre mondiale au Cameroun | rédigée, à aligner | 3e-histoire-premiere-guerre-cameroun (V) |
| 16 | Le Cameroun sous mandat (1922 - 1945) | rédigée, à aligner | 3e-histoire-cameroun-mandat (V) |
| 17 | TD1 : Le système de l’indigénat au Cameroun | rédigée, à aligner | 3e-histoire-indigenat (V) |
| 18 | L’évolution politique du Cameroun sous tutelle française (1945-1960) | rédigée, à aligner | 3e-histoire-tutelle-francaise (V) |
| 19 | Dossier 2 : Um Nyobe | rédigée, à aligner | 3e-histoire-um-nyobe (V) |
| 20 | L’évolution politique du Cameroun sous tutelle anglaise (1945-1961) | rédigée, à aligner | 3e-histoire-tutelle-anglaise (V) |
| 21 | Le Cameroun : de l’Etat fédéral à nos jours | rédigée, à aligner | 3e-histoire-etat-federal-nos-jours (V) |
| 22 | TD2 : La Conférence de Foumban | rédigée, à aligner | 3e-histoire-conference-foumban (V) |

</details>

<details><summary>Géographie — 25 rédigées sur 25 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Présentation générale du Cameroun | rédigée | 3e-geo-cameroun (L) |
| 2 | Le plateau sud camerounais | rédigée, à aligner | 3e-geo-plateau-sud (V) |
| 3 | Les hautes terres de l’Ouest | rédigée, à aligner | 3e-geo-hautes-terres-ouest (V) |
| 4 | Le plateau de l’Adamaoua | rédigée, à aligner | 3e-geo-adamaoua (V) |
| 5 | Les basses terres du nord et les monts Mandara | rédigée, à aligner | 3e-geo-nord-mandara (V) |
| 6 | La plaine côtière | rédigée, à aligner | 3e-geo-plaine-cotiere (V) |
| 7 | Dossier 1: La mangrove | rédigée | 3e-geo-mangrove (L) |
| 8 | Le peuplement du Cameroun | rédigée, à aligner | 3e-geo-peuplement (V) |
| 9 | La population du Cameroun | rédigée, à aligner | 3e-geo-population-cameroun (V) |
| 10 | TP1 : La pyramide des âges du Cameroun | rédigée, à aligner | 3e-geo-pyramide-ages (V) |
| 11 | L’agriculture camerounaise | rédigée, à aligner | 3e-geo-agriculture (V) |
| 12 | L’élevage | rédigée, à aligner | 3e-geo-elevage (V) |
| 13 | Dossier 2: Les conflits agriculteurs-éleveurs | rédigée, à aligner | 3e-geo-conflits-agriculteurs-eleveurs (V) |
| 14 | La pêche | rédigée, à aligner | 3e-geo-peche (V) |
| 15 | L’artisanat au Cameroun | rédigée, à aligner | 3e-geo-artisanat (V) |
| 16 | L’industrie au Cameroun | rédigée, à aligner | 3e-geo-industrie (V) |
| 17 | Les transports au Cameroun | rédigée, à aligner | 3e-geo-transports (V) |
| 18 | Les échanges | rédigée, à aligner | 3e-geo-echanges (V) |
| 19 | Le tourisme au Cameroun | rédigée, à aligner | 3e-geo-tourisme (V) |
| 20 | Les facteurs du sous-développement | rédigée, à aligner | 3e-geo-facteurs-sous-developpement (V) |
| 21 | Les manifestations du sous-développement | rédigée, à aligner | 3e-geo-manifestations-sous-developpement (V) |
| 22 | Dossier 3: Les migrations clandestines et l'exode des cerveaux | rédigée, à aligner | 3e-geo-migrations-clandestines (V) |
| 23 | Les stratégies de lutte contre le sous-développement | rédigée, à aligner | 3e-geo-strategies-developpement (V) |
| 24 | La libéralisation des échanges mondiaux | rédigée, à aligner | 3e-geo-liberalisation-echanges (V) |
| 25 | L’Afrique dans la mondialisation | rédigée, à aligner | 3e-geo-afrique-mondialisation (V) |

</details>

<details><summary>ECM — 21 rédigées sur 21 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Les Fondements de la Démocratie | rédigée | 3e-ecm-democratie (L) |
| 2 | Les Formes de Démocratie | rédigée, à aligner | 3e-ecm-r02 (V) |
| 3 | TD1 : Les manifestations de la Démocratie dans le Monde | rédigée, à aligner | 3e-ecm-r03 (V) |
| 4 | Les Elections au Cameroun | rédigée, à aligner | 3e-ecm-r04 (V) |
| 5 | TP1 : Calcul des sièges à l’issue d’un scrutin proportionnel | rédigée | 3e-ecm-sieges (L) |
| 6 | Le Processus électoral au Cameroun | rédigée, à aligner | 3e-ecm-r06 (V) |
| 7 | TD2 : La simulation des phases de l’élection municipale | rédigée, à aligner | 3e-ecm-r07 (V) |
| 8 | les Partis Politiques | rédigée, à aligner | 3e-ecm-r08 (V) |
| 9 | Dossier 1: Les problèmes des partis politiques au Cameroun | rédigée, à aligner | 3e-ecm-r09 (V) |
| 10 | Les syndicats | rédigée, à aligner | 3e-ecm-r10 (V) |
| 11 | Les syndicats (suite et fin ) | rédigée, à aligner | 3e-ecm-r11 (V) |
| 12 | Dossier 2 : Les Problèmes des syndicats au Cameroun | rédigée, à aligner | 3e-ecm-r12 (V) |
| 13 | Dossier 2 : Les Problèmes des syndicats au Cameroun (suite et fin ) | rédigée, à aligner | 3e-ecm-r13 (V) |
| 14 | Les Tontines | rédigée, à aligner | 3e-ecm-r14 (V) |
| 15 | Les Coopératives | rédigée, à aligner | 3e-ecm-r15 (V) |
| 16 | TD3 : Etude d’une Coopérative : UCCAO | rédigée, à aligner | 3e-ecm-r16 (V) |
| 17 | Généralités sur l’Economie | rédigée, à aligner | 3e-ecm-r17 (V) |
| 18 | Les Entreprises | rédigée, à aligner | 3e-ecm-r18 (V) |
| 19 | Le Fonctionnement d’une Entreprise | rédigée, à aligner | 3e-ecm-r19 (V) |
| 20 | Les Petits Métiers | rédigée, à aligner | 3e-ecm-r20 (V) |
| 21 | TD4 : Le Montage d’un Micro-Projet | rédigée, à aligner | 3e-ecm-r21 (V) |

</details>

<details><summary>Informatique — 29 rédigées sur 29 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Généralités sur l’Intelligence Artificielle | rédigée, à aligner | 3e-info-r01 (V) |
| 2 | Importance et usages de l’IA | rédigée, à aligner | 3e-info-r02 (V) |
| 3 | Avantages, inconvénients et utilisation responsable de l’IA | rédigée, à aligner | 3e-info-r03 (V) |
| 4 | Apprendre à échanger avec une IA | rédigée, à aligner | 3e-info-r04 (V) |
| 5 | Présentation de l’architecture d’un ordinateur | rédigée, à aligner | 3e-info-r05 (V) |
| 6 | Architectures RISC et CISC | rédigée, à aligner | 3e-info-r06 (V) |
| 7 | Notions de base sur la maintenance informatique | rédigée, à aligner | 3e-info-r07 (V) |
| 8 | Installation et mise à jour les applications simples | rédigée, à aligner | 3e-info-r08 (V) |
| 9 | Organisation structurée des données | rédigée, à aligner | 3e-info-r09 (V) |
| 10 | Représentation des données dans l’ordinateur | rédigée, à aligner | 3e-info-r10 (V) |
| 11 | Codification des données | rédigée, à aligner | 3e-info-r11 (V) |
| 12 | Utilisation des fonctions de mise en forme et de mise en page | rédigée, à aligner | 3e-info-r12 (V) |
| 13 | Utilisation des fonctions d’insertions | rédigée, à aligner | 3e-info-r13 (V) |
| 14 | Génération automatique d’une table de matière ou d’une liste d’éléments | rédigée, à aligner | 3e-info-r14 (V) |
| 15 | Utilisation des formules et des fonctions mathématiques et logiques dans un cla… | rédigée, à aligner | 3e-info-r15 (V) |
| 16 | Mise en forme et mise en page d’un classeur | rédigée, à aligner | 3e-info-r16 (V) |
| 17 | Notions de base sur l’Infographie | rédigée, à aligner | 3e-info-r17 (V) |
| 18 | Présentation de l’interface d’un logiciel de PAO | rédigée, à aligner | 3e-info-r18 (V) |
| 19 | Production d’un objet de Publication Assisté par Ordinateur | rédigée, à aligner | 3e-info-r19 (V) |
| 20 | Critères d’une bonne information | rédigée, à aligner | 3e-info-r20 (V) |
| 21 | Sanctions au niveau national et international | rédigée, à aligner | 3e-info-r21 (V) |
| 22 | Adoption d’une attitude citoyennes vis-à-vis d’autrui | rédigée, à aligner | 3e-info-r22 (V) |
| 23 | Hygiène du numérique | rédigée, à aligner | 3e-info-r23 (V) |
| 24 | Structure de base d’un algorithme | rédigée, à aligner | 3e-info-r24 (V) |
| 25 | Ecriture d’un algorithme simple | rédigée, à aligner | 3e-info-r25 (V) |
| 26 | Utilisation des structures alternatives et itératives dans un algorithme | rédigée, à aligner | 3e-info-r26 (V) |
| 27 | Représentation d’un algorithme par un algorigramme | rédigée, à aligner | 3e-info-r27 (V) |
| 28 | Notions de base sur le développement logiciel | rédigée, à aligner | 3e-info-r28 (V) |
| 29 | Notions de base sur le cycle de développement des logiciels | rédigée, à aligner | 3e-info-r29 (V) |

</details>

<details><summary>Allemand — 53 rédigées sur 54 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Lire un texte /dialogue sur le départ pour l’école et répondre aux questions | rédigée, à aligner | 3e-allemand-r01 (V) |
| 2 | Donner les degrés de gradation d’un objet ou d’une personne | rédigée, à aligner | 3e-allemand-r02 (V) |
| 3 | Conjuguer les verbes faibles /réguliers | rédigée | 3e-de-verbes (L) |
| 4 | Répondre aux questions d’un texte relatif à la vie dans une famille et à l’amit… | rédigée, à aligner | 3e-allemand-r04 (V) |
| 5 | Nommer les fonctions d’un adjectif qualificatif | rédigée, à aligner | 3e-allemand-r05 (V) |
| 6 | Découvrir des phrases avec des pronoms relatifs | rédigée, à aligner | 3e-allemand-r06 (V) |
| 7 | Lire et répondre aux questions d’un texte/dialogue relatif aux loisirs et renco… | rédigée, à aligner | 3e-allemand-r07 (V) |
| 8 | Reconnaître les prépositions exprimant la direction et la position | rédigée | 3e-de-prepositions (L) |
| 9 | Lire un texte /dialogue sur la ville et ses problèmes et répondre aux questions | rédigée, à aligner | 3e-allemand-r09 (V) |
| 10 | Traiter une épreuve sur les situations étudiées | rédigée, à aligner | 3e-allemand-r10 (V) |
| 11 | Lire un texte /dialogue sur les métiers, les transports et répondre aux questio… | rédigée, à aligner | 3e-allemand-r11 (V) |
| 12 | Poser des questions sur la provenance, le lieu de résidence et la direction | rédigée, à aligner | 3e-allemand-r12 (V) |
| 13 | Conjuguer les verbes au futur | rédigée, à aligner | 3e-allemand-r13 (V) |
| 14 | Répondre aux questions d’un texte relatif à la maison d’habitation | rédigée, à aligner | 3e-allemand-r14 (V) |
| 15 | Nommer les fonctions d’un adjectif qualificatif | rédigée, à aligner | 3e-allemand-r15 (V) |
| 16 | Découvrir des phrases avec des pronoms relatifs | rédigée, à aligner | 3e-allemand-r16 (V) |
| 17 | Lire et répondre aux questions d’un texte/dialogue relatif aux loisirs et renco… | rédigée, à aligner | 3e-allemand-r17 (V) |
| 18 | Reconnaître les prépositions exprimant la direction et la position | doublon (rang 8) |  |
| 19 | Lire un texte /dialogue sur la ville et ses problèmes et répondre aux questions | rédigée, à aligner | 3e-allemand-r19 (V) |
| 20 | Produire un texte descriptif | rédigée, à aligner | 3e-allemand-r20 (V) |
| 21 | Traiter une épreuve sur les situations étudiées | rédigée, à aligner | 3e-allemand-r21 (V) |
| 22 | Lire et répondre aux questions d’un texte sur les aliments, les poids et les me… | rédigée, à aligner | 3e-allemand-r22 (V) |
| 23 | Décliner les masculins faibles et des adjectifs substantivés | rédigée, à aligner | 3e-allemand-r23 (V) |
| 24 | Nommer les aliments, Répondre aux questions après lecture d’un texte/dialogue s… | rédigée, à aligner | 3e-allemand-r24 (V) |
| 25 | Reconnaitre une subordonnée relative, mettre des phrases à la forme impérative | rédigée, à aligner | 3e-allemand-r25 (V) |
| 26 | Lire un texte / dialogue relatif à l’environnement et traiter des questions | rédigée, à aligner | 3e-allemand-r26 (V) |
| 27 | Désigner deux compléments (COD et COI) dans une phrase | rédigée, à aligner | 3e-allemand-r27 (V) |
| 28 | Revenir à la conjugaison des verbes pronominaux | rédigée, à aligner | 3e-allemand-r28 (V) |
| 29 | Lire et répondre aux questions sur les saisons et les semailles | rédigée, à aligner | 3e-allemand-r29 (V) |
| 30 | Former des phrases à double complément, former les mots | rédigée, à aligner | 3e-allemand-r30 (V) |
| 31 | Produire un dialogue ou une narration, Traiter une épreuve sur le module étudié | rédigée, à aligner | 3e-allemand-r31 (V) |
| 32 | Lire et répondre aux questions d’un texte sur les moyens de transport | rédigée, à aligner | 3e-allemand-r32 (V) |
| 33 | Exprimer l’appartenance, former des phrases avec des locutions infinitives | rédigée, à aligner | 3e-allemand-r33 (V) |
| 34 | Lire un texte / dialogue relatif à la gestion d’un budget et traiter des questi… | rédigée, à aligner | 3e-allemand-r34 (V) |
| 35 | Transformer des adjectifs en substantifs, Conjuguer des verbes à l’impératif | rédigée, à aligner | 3e-allemand-r35 (V) |
| 36 | Lire et répondre aux questions sur les activités liées à l’agriculture et l’éle… | rédigée, à aligner | 3e-allemand-r36 (V) |
| 37 | Désigner l’appartenance, former les mots | rédigée, à aligner | 3e-allemand-r37 (V) |
| 38 | Produire un dialogue ou une narration | rédigée, à aligner | 3e-allemand-r38 (V) |
| 39 | Traiter une épreuve sur le module étudié | rédigée, à aligner | 3e-allemand-r39 (V) |
| 40 | Lire et répondre aux questions d’un texte sur le règlement intérieur | rédigée, à aligner | 3e-allemand-r40 (V) |
| 41 | Poser des questions indirectes, utiliser les verbes de modalité | rédigée, à aligner | 3e-allemand-r41 (V) |
| 42 | Répondre aux questions après lecture d’un texte sur le code de la route et les … | rédigée, à aligner | 3e-allemand-r42 (V) |
| 43 | Mettre les verbes de modalité au prétérit, reconnaître les compléments du nom | rédigée, à aligner | 3e-allemand-r43 (V) |
| 44 | Lire un texte / dialogue relatif à l’histoire germano-camerounaise | rédigée, à aligner | 3e-allemand-r44 (V) |
| 45 | Relier les phrases avec le pronom relatif, Conjuguer des verbes au prétérit | rédigée, à aligner | 3e-allemand-r45 (V) |
| 46 | Lire et répondre aux questions sur les divisions administratives, mettre des ph… | rédigée, à aligner | 3e-allemand-r46 (V) |
| 47 | Produire un dialogue ou une narration, traiter une épreuve sur le module étudié | rédigée, à aligner | 3e-allemand-r47 (V) |
| 48 | Lire et répondre aux questions d’un texte sur l’utilisation des NTIC | rédigée, à aligner | 3e-allemand-r48 (V) |
| 49 | Former des subordonnées relatives précédées de prépositions, Conjuguer les verb… | rédigée, à aligner | 3e-allemand-r49 (V) |
| 50 | Répondre aux questions après lecture d’un texte sur les textes électroniques | rédigée, à aligner | 3e-allemand-r50 (V) |
| 51 | Conjuguer les verbes au futur, Accorder les verbes suivis d’une préposition | rédigée, à aligner | 3e-allemand-r51 (V) |
| 52 | Lire un texte / dialogue relatif à l’internet et aux réseaux sociaux, mettre le… | rédigée, à aligner | 3e-allemand-r52 (V) |
| 53 | Lire un texte et répondre aux questions sur les métiers de l’information, conju… | rédigée, à aligner | 3e-allemand-r53 (V) |
| 54 | Produire un dialogue ou une narration, traiter une épreuve sur le module étudié | rédigée, à aligner | 3e-allemand-r54 (V) |

</details>

<details><summary>Espagnol — 16 rédigées sur 16 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Arbre généalogique : Présentation de la famille à un proche ou à une tierce per… | rédigée | 3e-es-familia (L) |
| 2 | Explication de texte: (au choix de l’enseignant) Grammaire : les types de phras… | rédigée, à aligner | 3e-espagnol-r02 (V) |
| 3 | Célébration d’une fête en famille et entre amis. Explication de texte: (au choi… | rédigée, à aligner | 3e-espagnol-r03 (V) |
| 4 | Contacts dans la rue, participation à la vie en milieu scolaire Explication de … | rédigée, à aligner | 3e-espagnol-r04 (V) |
| 5 | Consultations médicales. Explication de texte: (au choix de l’enseignant) Gramm… | rédigée | 3e-es-medico (L) |
| 6 | Hygiène de vie, alimentation, santé et sport. Explication de texte: (au choix d… | rédigée, à aligner | 3e-espagnol-r06 (V) |
| 7 | Préservation de l’environnement et gestion des ordures ménagères. Explication d… | rédigée, à aligner | 3e-espagnol-r07 (V) |
| 8 | Respect des emblèmes et vivre ensemble (convivencia) Explication de texte: (au … | rédigée, à aligner | 3e-espagnol-r08 (V) |
| 9 | Construire et entretenir les relations (relacionarse) Explication de texte: (au… | rédigée, à aligner | 3e-espagnol-r09 (V) |
| 10 | Découverte du Cameroun et de l’Espagne à travers leurs cultures. Explication de… | rédigée, à aligner | 3e-espagnol-r10 (V) |
| 11 | Achat dans les magasins et les supermarchés Explication de texte: (au choix de … | rédigée, à aligner | 3e-espagnol-r11 (V) |
| 12 | Gestion du budget familial Explication de texte: (au choix de l’enseignant) Gra… | rédigée, à aligner | 3e-espagnol-r12 (V) |
| 13 | Tourisme Explication de texte: (au choix de l’enseignant) Grammaire : Adverbes … | rédigée, à aligner | 3e-espagnol-r13 (V) |
| 14 | L'impact des jeux videos et des series sur les jeunes. Explication de texte: (a… | rédigée, à aligner | 3e-espagnol-r14 (V) |
| 15 | Utilisation responsable des mass medias. Explication de texte: (au choix de l’e… | rédigée, à aligner | 3e-espagnol-r15 (V) |
| 16 | Utilisation responsable des mass medias. Explication de texte: (au choix de l’e… | rédigée, à aligner | 3e-espagnol-r16 (V) |

</details>

<details><summary>Italien — 0 rédigées sur 59 rangs, 59 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Actes de communication (Faire des propositions, inviter quelqu'un à un événemen… | manquante |  |
| 2 | Grammaire (Passato prossimo : consolidation auxiliaire avere) ; Phonologie (Pro… | manquante |  |
| 3 | Grammaire : Passato prossimo des verbes réfléchis avec essere + accord du parti… | manquante |  |
| 4 | Éléments interculturels : Les fêtes et anniversaires en Italie et au Cameroun | manquante |  |
| 5 | Savoir-être : Curiosità intellettuale, Gioia di condividere, Accoglienza, Creat… | manquante |  |
| 6 | Actes de communication (Raconter un voyage, des vacances en famille); Vocabulai… | manquante |  |
| 7 | Grammaire : Imparfait (introduction : formation et valeurs d'usage) | manquante |  |
| 8 | Grammaire (Alternance imparfait / passato prossimo dans le récit); Phonologie (… | manquante |  |
| 9 | Éléments interculturels : Types de familles en Italie et au Cameroun | manquante |  |
| 10 | Éléments interculturels : Les Italiens et les vacances (habitudes, destinations… | manquante |  |
| 11 | Savoir-être : Osservazione, Memoria affettiva, Gratitudine, Senso della famigli… | manquante |  |
| 12 | Actes de communication (Exprimer une opinion, un doute sur un projet de voyage … | manquante |  |
| 13 | Grammaire (Pronoms COD et COI : formes faibles, position dans la phrase); Phono… | manquante |  |
| 14 | Grammaire : Futur simple (rappel) ; distinction sapere vs conoscere | manquante |  |
| 15 | Éléments interculturels : Les documents d'identité en Italie et au Cameroun; Le… | manquante |  |
| 16 | Savoir être : Rigore amministrativo, Pazienza, Prudenza, Senso civico, Apertura… | manquante |  |
| 17 | Actes de communication (Rédiger une lettre informelle : formules d'ouverture et… | manquante |  |
| 18 | Vocabulaire : Repas et traditions culinaires ; fêtes nationales | manquante |  |
| 19 | Grammaire : Pronoms forts (me, te, lui, lei, noi, voi, loro) | manquante |  |
| 20 | Grammaire : Locutions volerci / bisognare | manquante |  |
| 21 | Grammaire (Diminutifs et augmentatifs : compréhension passive -ino, -etto, -one… | manquante |  |
| 22 | Éléments interculturels : Fêtes et traditions en Italie et au Cameroun | manquante |  |
| 23 | Éléments interculturels : Hymne national et symboles de la nation italienne | manquante |  |
| 24 | Éléments interculturels : Caractéristiques des repas en Italie et au Cameroun | manquante |  |
| 25 | Savoir-être : Rispetto interculturale, Apertura, Curiosità, Orgoglio nazionale,… | manquante |  |
| 26 | Actes de communication : Proposer des actions ; comparer la vie en ville et à l… | manquante |  |
| 27 | Grammaire (Impératif : toutes les formes : tu, noi, voi, Lei, Loro); Phonologie… | manquante |  |
| 28 | Grammaire : Comparatifs de minorité et d'égalité (meno… di, (così)… come) + sup… | manquante |  |
| 29 | Éléments interculturels (Problèmes environnementaux au Cameroun et en Italie; T… | manquante |  |
| 30 | Savoir-être : Rispetto per l'ambiente, Responsabilità collettiva, Iniziativa, S… | manquante |  |
| 31 | Acte de Communication : Donner des conseils médicaux ; encourager quelqu'un | manquante |  |
| 32 | Vocabulaire : Sports, sensations physiques, douleurs et malaises | manquante |  |
| 33 | Grammaire (Impératif négatif : toutes formes, y compris pronoms enclitiques/pro… | manquante |  |
| 34 | Grammaire: Pronoms indirects en contexte de conseil (mi, ti, gli, le, ci, vi, l… | manquante |  |
| 35 | Éléments interculturels : Sports d'entretien en Italie et au Cameroun | manquante |  |
| 36 | Éléments interculturels : Caractéristiques des repas comparées (équilibre alime… | manquante |  |
| 37 | Savoir-être : Cura di sé, Incoraggiamento, Empatia, Equilibrio, Motivazione | manquante |  |
| 38 | Actes de communication (Négocier un prix ; vanter les qualités d'un produit); V… | manquante |  |
| 39 | Grammaire : Comparatifs et superlatifs approfondis | manquante |  |
| 40 | Grammaire : Superlatif absolu (-issimo) ; comparatifs/superlatifs irréguliers (… | manquante |  |
| 41 | Éléments interculturels : Produits « made in Italy » et « made in Cameroon » | manquante |  |
| 42 | Savoir-être : Onestà commerciale, Persuasione, Senso degli affari, Consumo resp… | manquante |  |
| 43 | Actes de communication (Exprimer ses choix professionnels); Vocabulaire (Condit… | manquante |  |
| 44 | Actes de communication : Rédiger une demande de stage / lettre de motivation | manquante |  |
| 45 | Grammaire (Conditionnel de politesse : mi piacerebbe, vorrei + infinitif; Formu… | manquante |  |
| 46 | Éléments interculturels : Les grandes entreprises en Italie et au Cameroun; La … | manquante |  |
| 47 | Savoir-être : Intraprendenza, Professionalità, Ambizione, Determinazione, Spiri… | manquante |  |
| 48 | Actes de communication (Exprimer ses préférences en termes de programmes télévi… | manquante |  |
| 49 | Vocabulaire : Presse, radio, télévision ; rubriques et genres médiatiques | manquante |  |
| 50 | Grammaire : Imparfait : consolidation (valeurs descriptive et habituelle) | manquante |  |
| 51 | Grammaire : Alternance des temps du passé en contexte narratif et descriptif | manquante |  |
| 52 | Éléments interculturels : Les médias en Italie et au Cameroun; Programmes télév… | manquante |  |
| 53 | Savoir-être : Spirito critico, Curiosità mediatica, Apertura, Discernimento, Ob… | manquante |  |
| 54 | Actes de communication (Écrire un SMS ou un courriel ; intervenir dans un échan… | manquante |  |
| 55 | Grammaire : Double négation (non… niente, non… mai, non… nessuno) | manquante |  |
| 56 | Grammaire : Trapassato prossimo : reconnaissance et compréhension en réception … | manquante |  |
| 57 | Phonologie: Révisions phonologiques de l'année (voyelles, consonnes, doubles co… | manquante |  |
| 58 | Éléments interculturels : Les jeunes et les réseaux sociaux en Italie et au Cam… | manquante |  |
| 59 | Savoir-être : Prudenza digitale, Responsabilità online, Senso critico, Equilibr… | manquante |  |

</details>

<details><summary>Chinois — 0 rédigées sur 41 rangs, 41 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Vocabulaire : relatif aux itinéraires ；Compréhension de texte relatif aux itiné… | manquante |  |
| 2 | grammaire: - structure 离…….近/远; - 往前/ 后/ 左/右; - Pronom interrogatif 怎么样; | manquante |  |
| 3 | Expression 0rale: reproduire le dialogue etuidie en classe en rapport avec l’in… | manquante |  |
| 4 | Expression écrite et traduction : produire un paragraphe simple en rapport avec… | manquante |  |
| 5 | Vocabulaire : relatif à la description d’un lieu/ expression de la direction ;c… | manquante |  |
| 6 | Grammaire : - ‘有’的用途； -方位词;Expression orale : reproduire un dialogue en rapport… | manquante |  |
| 7 | Expression écrite et traduction : produire un paragraphe simple en rapport avec… | manquante |  |
| 8 | Vocabulaire : relatif aux loisirs ；compréhension de texte : relatif aux loisirs | manquante |  |
| 9 | Grammaire :- 对……感兴趣； -除了…… 以外，都/还ou 也……； - adverbe 更 | manquante |  |
| 10 | Expression orale: reproduire un dialogue simple en rapport avec les loisirs；Elé… | manquante |  |
| 11 | Expression écrite : produire un paragraphe simple en rapport avec les loisirs；E… | manquante |  |
| 12 | vocabulaire relatif à la consultation médicale ；compréhension de texte relatif … | manquante |  |
| 13 | Grammaire : - 连……都……； - 很； - 有点； - 得; Eléments socioculturels : Changements dan… | manquante |  |
| 14 | Expression orale: reproduire un dialogue simple relatif à la consultation médic… | manquante |  |
| 15 | Vocabulaire relatif à la prévention des maladies ;compréhension de texte relati… | manquante |  |
| 16 | Grammaire :-- 为了； -别; Eléments socioculturels :Pharmacopée chinoise | manquante |  |
| 17 | Expression écrite : produire un paragraphe ou dialogue simple en rapport avec l… | manquante |  |
| 18 | vocabulaire relatif à l’hygiène et la salubrité ; compréhension de texte relati… | manquante |  |
| 19 | Grammaire :一起； - 必须、应该；- 需要;Eléments socioculturels:Mode de vie et maintien de … | manquante |  |
| 20 | Expression écrite :- produire un paragraphe simple en rapport avec l‘hygiène et… | manquante |  |
| 21 | vocabulaire relatif aux services et les lieux publics en Chine et au Cameroun ;… | manquante |  |
| 22 | Grammaire :- Particule 了； - Expression de politesse 请； - indication de la direc… | manquante |  |
| 23 | Expression écrite: produire un paragraphe simple en rapport avec les services e… | manquante |  |
| 24 | vocabulaire relatif aux procédures d’inscription et / ou souscription à un serv… | manquante |  |
| 25 | GrammaireParticule 把； - verbe modal 可以、能 ; Eléments socioculturels : presentati… | manquante |  |
| 26 | Expression écrite : -produire un paragraphe simple en rapport avec les procédur… | manquante |  |
| 27 | vocabulaire relatif à la vente et achat de divers produits; compréhension de te… | manquante |  |
| 28 | Grammaire :-pronom interrogatif 多少； - mot de mesure 件； -数词； -这些额头那些；-verbe moda… | manquante |  |
| 29 | Expression écrite : -produire un paragraphe simple en rapport avec achat et ven… | manquante |  |
| 30 | vocabulaire relatif les repas et les boissons en chinois produits; compréhensio… | manquante |  |
| 31 | Grammaire: –usage de 听说； - mot de mesure 家； -verbe modaux 想； - redoublement des… | manquante |  |
| 32 | Expression écrite : produire un paragraphe simple en rapport avec les repas et … | manquante |  |
| 33 | vocabulaire relatif aux différents moyens de transport; compréhension de texte … | manquante |  |
| 34 | Grammaire:–pronom interrogatif 怎么; -verbe modaux 想 ； - particule 跟； -Prépositio… | manquante |  |
| 35 | Expression orale :reproduire un dialogue simple en rapport avec les moyens de t… | manquante |  |
| 36 | Expression écrite :produire un paragraphe simple en rapport avec les moyens de … | manquante |  |
| 37 | vocabulaire relatif aux composantes de l’ordinateur; compréhension de texte rel… | manquante |  |
| 38 | Grammaire:-la structure avec 给； - 没有；- emploi de 的 | manquante |  |
| 39 | Expression écrite :produire un paragraphe simple en rapport avec les composante… | manquante |  |
| 40 | Eléments socioculturels :le rôle de l’internet; Expression écrite :produire un … | manquante |  |
| 41 | ： REVISIONS | manquante |  |

</details>

<details><summary>Arabe — 0 rédigées sur 60 rangs, 60 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Entre camarades : dialogue, compréhension et expression orale | manquante |  |
| 2 | Fiche d'information individuelle : compréhension écrite, vocabulaire et rédacti… | manquante |  |
| 3 | Les pronoms démonstratifs masculin et féminin (هذا/ذلك - هذه/تلك) | manquante |  |
| 4 | La famille élargie d'Ali : dialogue, compréhension et expression orale | manquante |  |
| 5 | Description brève des membres de la famille : compréhension écrite, vocabulaire… | manquante |  |
| 6 | Les pronoms personnels singuliers et pluriels (أنا/نحن - أنت/أنتم - أنت/أنتن - … | manquante |  |
| 7 | Mon emploi de temps de la classe : dialogue, compréhension et expression orale | manquante |  |
| 8 | Ma salle de classe : compréhension écrite, vocabulaire et rédaction guidée | manquante |  |
| 9 | Les nombres : les centaines et les milliers (العدد، العقود، المئات) | manquante |  |
| 10 | Les clubs de mon école : dialogue, compréhension et expression orale | manquante |  |
| 11 | Les jours de la semaine et les mois de l'année : compréhension écrite, vocabula… | manquante |  |
| 12 | Les pronoms interrogatifs (ما/من/أين) | manquante |  |
| 13 | Oumar rencontre le médecin : dialogue, compréhension et expression orale | manquante |  |
| 14 | L'ordonnance de Oumar : compréhension écrite, vocabulaire et rédaction guidée | manquante |  |
| 15 | L'emploi de l'impératif et la phrase nominale négative (فعل أمر - نفي الجملة ال… | manquante |  |
| 16 | Les repas de la journée : dialogue, compréhension et expression orale | manquante |  |
| 17 | Les types d'aliments et de boissons : compréhension écrite, vocabulaire et réda… | manquante |  |
| 18 | Les pronoms démonstratifs duels (proche et lointain) (هاذان/ذانك - هاتان/تانك) | manquante |  |
| 19 | Notre salle de classe est propre : dialogue, compréhension et expression orale | manquante |  |
| 20 | Nous plantons des arbres : compréhension écrite, vocabulaire et rédaction guidée | manquante |  |
| 21 | Le groupe إن et les pronoms personnels (أنا - نحن - أنتَ - أنتِ - أنتما - أنتم … | manquante |  |
| 22 | Le sport aide à la santé : dialogue, compréhension et expression orale | manquante |  |
| 23 | Un match de football : compréhension écrite, vocabulaire et traduction | manquante |  |
| 24 | Les adjectifs qualificatifs (صفة وموصوف) et l'emploi de كان | manquante |  |
| 25 | Les métiers des membres de ma famille : dialogue, compréhension et expression o… | manquante |  |
| 26 | Que veux-tu devenir dans la vie ? : compréhension écrite, vocabulaire et rédact… | manquante |  |
| 27 | L'emploi de l'inaccompli (verbe régulier) (الفعل الصحيح في المضارع) | manquante |  |
| 28 | Chez le boucher : dialogue, compréhension et expression orale | manquante |  |
| 29 | Les professions : compréhension écrite, vocabulaire et rédaction guidée | manquante |  |
| 30 | Les adjectifs qualificatifs de couleur (الألوان) | manquante |  |
| 31 | Où se trouve la banque ? : dialogue, compréhension et expression orale | manquante |  |
| 32 | Retrait d'une somme d'argent : compréhension écrite, vocabulaire et rédaction g… | manquante |  |
| 33 | L'emploi de l'impératif (فعل أمر) | manquante |  |
| 34 | Mon oncle est cultivateur : dialogue, compréhension et expression orale | manquante |  |
| 35 | Ma mère et ses chèvres : compréhension écrite, vocabulaire et traduction | manquante |  |
| 36 | Les adverbes de temps (ظرف زمان) | manquante |  |
| 37 | Mes camarades et moi : dialogue, compréhension et expression orale | manquante |  |
| 38 | Le règlement intérieur du lycée : compréhension écrite, vocabulaire et rédactio… | manquante |  |
| 39 | La phrase verbale négative (نفي الجملة الفعلية) | manquante |  |
| 40 | Les usagers de la route : dialogue, compréhension et expression orale | manquante |  |
| 41 | Le code de la route : compréhension écrite, vocabulaire et rédaction guidée | manquante |  |
| 42 | Les pronoms personnels affixes, les Adverbes de lieu (الضمائر الرفع المتصلة) | manquante |  |
| 43 | Mon pays le Cameroun : dialogue, compréhension et expression orale | manquante |  |
| 44 | L'hymne national du Cameroun : compréhension écrite, vocabulaire et rédaction g… | manquante |  |
| 45 | L'emploi de l'accompli (الفعل الصحيح في الماضي) | manquante |  |
| 46 | Les pays du Maghreb : dialogue, compréhension et expression orale | manquante |  |
| 47 | L'Égypte, pays du Nil : compréhension écrite, vocabulaire et traduction | manquante |  |
| 48 | La nationalité et la conjonction de coordination (ف) | manquante |  |
| 49 | Le téléphone : avantages et inconvénients : dialogue, compréhension et expressi… | manquante |  |
| 50 | À la gare routière : compréhension écrite, vocabulaire et rédaction guidée | manquante |  |
| 51 | Les types de mots (أنواع الكلمة: اسم - فعل - حرف) | manquante |  |
| 52 | J'écoute la radio: dialogue, compréhension et expression orale | manquante |  |
| 53 | Le journal du Lycée : compréhension écrite, vocabulaire et rédaction guidée | manquante |  |
| 54 | Emploi du verbe (كان) dans une phrase | manquante |  |
| 55 | L'ordinateur portable : dialogue, compréhension et expression orale | manquante |  |
| 56 | Internet : avantages et inconvénients: compréhension écrite, vocabulaire et réd… | manquante |  |
| 57 | Emploi de la particule (إن) dans une phrase | manquante |  |
| 58 | Avec mes camarades sur internet : dialogue, compréhension et expression orale | manquante |  |
| 59 | Un mail à mon ami : compréhension écrite, vocabulaire et traduction | manquante |  |
| 60 | La négation des phrases nominales et verbales (نفي الجملة الاسمية والجملة الفعل… | manquante |  |

</details>

<details><summary>Langues nationales — 0 rédigées sur 23 rangs, 23 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Les tons lexicaux. | manquante |  |
| 2 | Les tons grammaticaux. | manquante |  |
| 3 | Les autres éléments prosodiques. | manquante |  |
| 4 | Intégration | manquante |  |
| 5 | Les pronoms possessifs. | manquante |  |
| 6 | Les pronoms démonstratifs. | manquante |  |
| 7 | Les pronoms interrogatifs et les pronoms indéfinis. | manquante |  |
| 8 | Le mode indicatif. | manquante |  |
| 9 | Le mode impératif. | manquante |  |
| 10 | Le mode conditionnel. | manquante |  |
| 11 | Intégration | manquante |  |
| 12 | La phrase interrogative. | manquante |  |
| 13 | La phrase négative. | manquante |  |
| 14 | La phrase impérative. | manquante |  |
| 15 | Intégration | manquante |  |
| 16 | Les adverbes. | manquante |  |
| 17 | Les conjonctions de coordination. | manquante |  |
| 18 | Les conjonctions de subordination. | manquante |  |
| 19 | Intégration | manquante |  |
| 20 | La phrase complexe (juxtaposée). | manquante |  |
| 21 | La phrase complexe (coordonnée). | manquante |  |
| 22 | La phrase complexe (subordonnée). | manquante |  |
| 23 | Intégration | manquante |  |

</details>

<details><summary>Cultures nationales — 18 rédigées sur 23 rangs, 5 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | La symbolique des mets traditionnels | rédigée | 3e-cultures-mets-traditionnels (V) |
| 2 | Les interdits alimentaires | rédigée | 3e-cultures-interdits-alimentaires (V) |
| 3 | Les cérémonies traditionnelles relatives au mariage : les rites et rituels | rédigée | 3e-cultures-mariage (V) |
| 4 | Intégration | manquante |  |
| 5 | Les cérémonies funéraires traditionnelles : les activités et les intervenants | rédigée | 3e-cultures-funerailles-activites (V) |
| 6 | Les rites et les rituels funéraires | rédigée | 3e-cultures-rites-funeraires (V) |
| 7 | Les jeux traditionnels : principes et symbolique | rédigée | 3e-cultures-jeux-traditionnels (V) |
| 8 | Les métiers traditionnels | rédigée | 3e-cultures-metiers-traditionnels (V) |
| 9 | Les industries traditionnelles : typologie | rédigée | 3e-cultures-industries-traditionnelles (V) |
| 10 | La pêche et la chasse | rédigée | 3e-cultures-peche-chasse (V) |
| 11 | Intégration | manquante |  |
| 12 | L’art vestimentaire et l’esthétique traditionnels | rédigée | 3e-cultures-art-vestimentaire (V) |
| 13 | Les plantes médicinales : typologie | rédigée | 3e-cultures-plantes-medicinales-typologie (V) |
| 14 | Les plantes médicinales : propriétés curatives | rédigée | 3e-cultures-plantes-medicinales-proprietes (V) |
| 15 | Intégration | manquante |  |
| 16 | Le code moral traditionnel | rédigée | 3e-cultures-code-moral (V) |
| 17 | Le code pénal traditionnel | rédigée | 3e-cultures-code-penal (V) |
| 18 | Les proverbes et les devinettes | rédigée | 3e-cultures-proverbes-devinettes (V) |
| 19 | Intégration | manquante |  |
| 20 | Média et communication : les signes et les symboles. | rédigée | 3e-cultures-signes-symboles (V) |
| 21 | Média et communication : interprétation de certains signes et symboles oraux. | rédigée | 3e-cultures-symboles-oraux (V) |
| 22 | Média et communication : interprétation de certains signes et symboles visuels. | rédigée | 3e-cultures-symboles-visuels (V) |
| 23 | Intégration | manquante |  |

</details>

<details><summary>Latin — 0 rédigées sur 21 rangs, 21 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Title 1 : Les quatre conjugaisons à l'infectum et au perfectum indicatif | manquante |  |
| 2 | Title 2:Les cinq déclinaisons latines | manquante |  |
| 3 | Title 3 :La place des jeux publics dans l’économie romaine (1) | manquante |  |
| 4 | Title 4 : La syntaxe de la phrase latine : phrase simple et phrase complexe | manquante |  |
| 5 | Title 5 : La place des jeux publics dans l’économie romaine (2) | manquante |  |
| 6 | Title 6 : Les quatre conjugaisons passives à l’infectum indicatif | manquante |  |
| 7 | Title 7 : Les quatre conjugaisons passives à l’infectum indicatif | manquante |  |
| 8 | Title 8 : Les douze travaux d’Hercule(1) | manquante |  |
| 9 | Title 9 : Les degrés de signification de l’adjectif qualificatif et de l’adverbe | manquante |  |
| 10 | Title 10 : Les douze travaux d’Hercule(2) | manquante |  |
| 11 | Title 11: Les degrés de signification de l’adjectif qualificatif et de l’adverbe | manquante |  |
| 12 | Title 12 :Les formes de divination dans la Rome antique | manquante |  |
| 13 | Title 13 : Les quatre conjugaisons passives au perfectum indicatif | manquante |  |
| 14 | Title 14 : Les pronoms-adjectifs démonstratifs : ipse, ipsa, ipsum | manquante |  |
| 15 | Title 15 : Les formes de divination dans la Rome antique(2) | manquante |  |
| 16 | Title 16 : L'expression de l'ordre et de la défense | manquante |  |
| 17 | Title 17 : Les quatre conjugaisons aux différents temps de l'infinitif | manquante |  |
| 18 | Title 18 : La syntaxe de la subordonnée relative | manquante |  |
| 19 | Title 19 : L'orateur dans la société romaine (1) | manquante |  |
| 20 | Title 20 : L'ablatif absolu | manquante |  |
| 21 | Title 21 : L'orateur dans la société romaine (2) | manquante |  |

</details>

<details><summary>Grec — 1 rédigées sur 33 rangs, 32 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Titre 1 : La 1ère déclinaison | manquante |  |
| 2 | Titre 2 : La conjugaison de λυω les temps primaires et secondaires | manquante |  |
| 3 | Titre 3 : Les techniques de traduction, d'analyse et d'explication | manquante |  |
| 4 | Titre 4 : Les amours de Zeus et leurs fruits : Zeus et les mortelles (exposé) | manquante |  |
| 5 | Titre 5 : La deuxième déclinaison | manquante |  |
| 6 | Titre 6 : Esope, Homère et leurs genres littéraires | rédigée | 3e-gr-esope-homere (L) |
| 7 | Titre 7 : Les amours de Zeus et leurs fruits : Zeus et les déesses | manquante |  |
| 8 | Titre 8 : Les adjectifs de la 1ère classe | manquante |  |
| 9 | Titre 9 : Les verbes en -ω contractes | manquante |  |
| 10 | Titre 10 : Panacée (exposé) | manquante |  |
| 11 | Titre 11 : Les notions d'augment et de redoublement | manquante |  |
| 12 | Titre 12 : La 3ème déclinaison : Généralités | manquante |  |
| 13 | Titre 13 : Pégase (exposé) | manquante |  |
| 14 | Titre 14 : La probité de Périclès | manquante |  |
| 15 | Titre 15 : La 3ème déclinaison : Les thèmes en dentale | manquante |  |
| 16 | Titre 16 : Les verbes en -μι aux temps primaires | manquante |  |
| 17 | Titre 17 : La 3ème déclinaison : Les thèmes en labiale | manquante |  |
| 18 | Titre 18 : Le cheval de Troie : Histoire et sens de cette expression | manquante |  |
| 19 | Titre 19 : La 3ème déclinaison : Les thèmes en gutturale | manquante |  |
| 20 | Titre 20 : L'Odyssée : Histoire et sens | manquante |  |
| 21 | Titre 21 : Les verbes en -μι aux temps secondaires | manquante |  |
| 22 | Titre 22 : Les adjectifs de la 2ème classe | manquante |  |
| 23 | Titre 23 : Prométhée : Histoire, sens et contextualisation | manquante |  |
| 24 | Titre 24 : Les adjectifs de la 3ème classe | manquante |  |
| 25 | Titre 25 : Les pronoms personnels et les pronoms-adjectifs démonstratifs | manquante |  |
| 26 | Titre 26 : Fable d'Esope | manquante |  |
| 27 | Titre 27 : Le comparatif | manquante |  |
| 28 | Titre 28 : Les verbes en -ω et en -μι aux temps primaires et secondaires (2) | manquante |  |
| 29 | Titre 29 : Le mythe d'Héraclès : sa naissance | manquante |  |
| 30 | Titre 30 : Le superlatif | manquante |  |
| 31 | Titre 31 : Les verbes en –ω et en – μι aux temps primaires et secondaires (3) | manquante |  |
| 32 | Titre 32 : Diomède | manquante |  |
| 33 | Titre 33 : Le mythe d'Héraclès : les douze travaux | manquante |  |

</details>

<details><summary>EPS — 0 rédigées sur 21 rangs, 20 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Évaluation diagnostique | non-leçon |  |
| 2 | Cours théorique: Les décalages sur une piste d’athlétisme en plein air : La not… | manquante |  |
| 3 | Cours théorique: Les décalages sur une piste d’athlétisme en plein air : le Cal… | manquante |  |
| 4 | Les courses de vitesse individuelles sur plat | manquante |  |
| 5 | Les courses d’endurance-vitesse | manquante |  |
| 6 | Les courses de relais | manquante |  |
| 7 | Les courses d’obstacles | manquante |  |
| 8 | Cours théorique: le saut en hauteur | manquante |  |
| 9 | Le saut en hauteur | manquante |  |
| 10 | Cours théorique: le lancer du poids | manquante |  |
| 11 | Le lancer du poids | manquante |  |
| 12 | Cours théorique : La gymnastique au sol | manquante |  |
| 13 | La gymnastique au sol | manquante |  |
| 14 | Cours théorique : Le basketball | manquante |  |
| 15 | Le basketball | manquante |  |
| 16 | Cours théorique : Le football | manquante |  |
| 17 | Le football | manquante |  |
| 18 | Cours théorique : Le Handball | manquante |  |
| 19 | Le Handball | manquante |  |
| 20 | Cours théorique : Le Volleyball | manquante |  |
| 21 | Le Volley-ball | manquante |  |

</details>

<details><summary>Arts — 1 rédigées sur 24 rangs, 23 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Histoire des arts plastiques (suite et fin) -les foyers artistiques camerounais… | manquante |  |
| 2 | Histoire de la musique | manquante |  |
| 3 | Histoire du théâtre | manquante |  |
| 4 | Intégration | manquante |  |
| 5 | Dessin des objets divers -éléments de la vie domestique et les éléments de l’ar… | manquante |  |
| 6 | L’ombre et la lumière (suite et fin). L’ombre portée et l'ombre propre sur les … | rédigée | 3e-arts-ombre (L) |
| 7 | Importance de la musique dans la société | manquante |  |
| 8 | Intégration | manquante |  |
| 9 | Importance du théâtre dans la société | manquante |  |
| 10 | Ecriture et lecture des notes sur une portée musicale : le chant | manquante |  |
| 11 | L’élocution au théâtre/discours au public | manquante |  |
| 12 | Intégration | manquante |  |
| 13 | Coloriage (suite et fin) : l’aplat et le dégradé | manquante |  |
| 14 | Les proportions en dessin. Utilisation de la proportion dans la composition | manquante |  |
| 15 | Notion de perspective (suite et fin): Etude des éléments de la perspective | manquante |  |
| 16 | Intégration | manquante |  |
| 17 | Pratique musicale : le solfège | manquante |  |
| 18 | Pratique musicale : Exploitation et Manipulation de la partition musicale | manquante |  |
| 19 | Pratique théâtrale: L’expression au théâtre | manquante |  |
| 20 | Intégration | manquante |  |
| 21 | Le personnage au théâtre (suite) : Technique d’interprétation d’un personnage | manquante |  |
| 22 | Le décor, le costume et les accessoires au théâtre | manquante |  |
| 23 | Pratique théâtrale : La déclamation et la théâtralisation liées à un genre litt… | manquante |  |
| 24 | Intégration | manquante |  |

</details>

<details><summary>Travail manuel — 0 rédigées sur 81 rangs, 78 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Introduction à la poterie: Définition des concepts | manquante |  |
| 3 | Les matériels, matériaux et leur utilité | manquante |  |
| 4 | Activités pratiques: vidéo | manquante |  |
| 5 | Les matériels, matériaux et leur utilité | manquante |  |
| 6 | Activités pratiques :vidéo | manquante |  |
| 7 | Activités pratiques : découverte des matériels et matériaux | manquante |  |
| 8 | Les Formes de pot et de décoration | manquante |  |
| 9 | Activités pratiques:les formes de pots | manquante |  |
| 10 | Activités pratiques: les formes de décoration | manquante |  |
| 11 | Les Techniques de modelage et de moulage | manquante |  |
| 12 | Activités Pratiques : les techniques de moulage | manquante |  |
| 13 | Activités Pratiques : les techniques de modelage | manquante |  |
| 14 | Les Techniques de modelage et de moulage | manquante |  |
| 15 | Les étapes de réalisation de l’œuvre | manquante |  |
| 16 | Le matériel de peinture et son utilité | manquante |  |
| 17 | Activités pratiques: utilisation du matériel de peinture | manquante |  |
| 18 | Activités pratiques: étapes de réalisation | manquante |  |
| 19 | Activités pratiques, étapes de réalisation | manquante |  |
| 20 | Activités pratiques, vidéo | manquante |  |
| 21 | Activités pratiques:étapes de réalisation | manquante |  |
| 22 | L’entretien et la conservation des œuvres fabriquées | manquante |  |
| 23 | Recherche de marché et vente | manquante |  |
| 24 | Techniques de vente | manquante |  |
| 25 | Commercialisation des œuvres fabriquées | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique + Choix du site | non-leçon |  |
| 2 | Choix du site (suite et fin) . | manquante |  |
| 3 | Préparation du sol | manquante |  |
| 4 | préparation du sol | manquante |  |
| 5 | Activités pratiques : vidéo sur la préparation du sol | manquante |  |
| 6 | Activités pratiques : vidéo sur le choix du site pour legumineuses à grains | manquante |  |
| 7 | Activités pratiques : Choix du site pour Production de légumineuses à grains | manquante |  |
| 8 | Activités pratiques sur la préparation du sol pour production de légumineuses à… | manquante |  |
| 9 | Activités pratiques : vidéo sur la préparation du sol pour production de légumi… | manquante |  |
| 10 | Activités pratiques : vidéo sur la préparation du sol pour production de légumi… | manquante |  |
| 11 | Semis de légumineuses à grains | manquante |  |
| 12 | semis de légumineuses à grains | manquante |  |
| 13 | Entretien de la plantation | manquante |  |
| 14 | Activités pratiques : vidéo sur l'entretien de la plantation | manquante |  |
| 15 | semis de légumineuses à grains | manquante |  |
| 16 | Activités pratiques : Entretien de la plantation | manquante |  |
| 17 | Activités pratiques SUR l' Entretien de la plantation | manquante |  |
| 18 | Activités pratiques: vidéo sur l' Entretien de la plantation | manquante |  |
| 19 | Activités pratiques: les formes d' entretien de la plantation | manquante |  |
| 20 | Protection de la plantation de légumineuses à grains . | manquante |  |
| 21 | Activités pratiques SUR la Récolte de légumineuses à grains | manquante |  |
| 22 | Activités pratiques SUR la conservation de légumineuses à grains | manquante |  |
| 23 | Activités pratiques: vidéo de la récolte de légumineuses à grains r | manquante |  |
| 24 | Activités pratiques: vidéo de la CONSERVATION de légumineuses à grains r | manquante |  |
| 25 | Recherche de marchés pour légumineuses à grains | manquante |  |
| 26 | vente de légumineuses à grains r | manquante |  |
| 27 | activités pratiques , vidéos sur la Recherche de marchés et vente de légumineus… | manquante |  |
| 28 | Recherche de marchés et vente de légumineuses à grains | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique + Choix du site | non-leçon |  |
| 2 | Introduction à la production du poisson : Définition des concepts | manquante |  |
| 3 | Introduction à la production du poisson : identification de la race de poissons… | manquante |  |
| 4 | Activités pratiques : vidéo sur la production de poissons | manquante |  |
| 5 | Activités pratiques : vidéo sur l'élevage des poissons | manquante |  |
| 6 | Activités pratiques sur l'élévage des poissons | manquante |  |
| 7 | Les matériels et systèmes de production | manquante |  |
| 8 | Activités pratiques : vidéo sur les matériels et systèmes de production | manquante |  |
| 9 | Activités pratiques : vidéo sur les systèmes de production | manquante |  |
| 10 | L’installation de l’étang : choix des reproducteurs | manquante |  |
| 11 | L’installation de l’étang : préparation et mise en charge | manquante |  |
| 12 | Activités pratiques: Vidéo sur l'installation de l'étang | manquante |  |
| 13 | La conduite d’un élevage du poisson : Entretien et alimentation des poissons | manquante |  |
| 14 | Activités Pratiques :vidéo sur la conduite d'un élevage de poisson | manquante |  |
| 15 | Conduite d’un élevage du poisson : processus de fertilisation | manquante |  |
| 16 | Activités Pratiques sur la conduite de l'élevage | manquante |  |
| 17 | Activités Pratiques : vdéo sur le processus de fertilisation | manquante |  |
| 18 | La conduite d’un élevage du poisson : processus de fertilisation | manquante |  |
| 19 | La conduite d’un élevage du poisson : principales maladies | manquante |  |
| 20 | activités pratiques : vidéo sur les principales maladies | manquante |  |
| 21 | Activités pratiques | manquante |  |
| 22 | La récolte du poisson : conditions et techniques de récolte | manquante |  |
| 23 | techniques de récolte et de conservation | manquante |  |
| 24 | Activités pratiques | manquante |  |
| 25 | Recherche de marchés et vente des poissons produits | manquante |  |
| 26 | Activités d’intégration | manquante |  |
| 27 | vidéo sur la Recherche de marchés et la vente des poissons produits | manquante |  |
| 28 | vidéo sur la vente des poissons produits | manquante |  |

</details>

<details><summary>Orientation-conseil — 34 rédigées sur 34 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact – Présentation du programme - Les aptitudes physiques | rédigée | 3e-orientation-aptitudes-physiques (V) |
| 2 | Les aptitudes intellectuelles (évoquer les tests psychotechniques) | rédigée | 3e-orientation-aptitudes-intellectuelles (V) |
| 3 | La gestion du temps scolaire- La gestio du temps extrascolaire (élaboration de … | rédigée | 3e-orientation-gestion-temps (V) |
| 4 | Les matières littéraires- Les matières scientifiques- | rédigée | 3e-orientation-matieres-litteraires-scientifiques (V) |
| 5 | Les matières professionnelles-Les autres matières | rédigée | 3e-orientation-matieres-professionnelles (V) |
| 6 | La préparation à long terme | rédigée | 3e-orientation-preparation-long-terme (V) |
| 7 | La préparation à moyen et à court terme | rédigée | 3e-orientation-preparation-court-terme (V) |
| 8 | Les facteurs endogènes | rédigée | 3e-orientation-facteurs-endogenes (V) |
| 9 | Les facteurs exogènes | rédigée | 3e-orientation-facteurs-exogenes (V) |
| 10 | L’hygiène mentale (valorisation de l’estime de soi, gestion du stress, l’import… | rédigée | 3e-orientation-hygiene-mentale (V) |
| 11 | Les comportements sexuels à risque (Révisions) | rédigée | 3e-orientation-comportements-sexuels-risque (V) |
| 12 | Les conséquences d’une sexualité mal gérée (Révisions) | rédigée | 3e-orientation-sexualite-mal-geree (V) |
| 13 | La présentation de différents types de substances psycho actives | rédigée | 3e-orientation-substances-psychoactives (V) |
| 14 | Les conséquences de la consommation des substances psycho actives sur le plan s… | rédigée | 3e-orientation-substances-scolaire (V) |
| 15 | Les conséquences de la consommation des substances psycho actives sur le plan s… | rédigée | 3e-orientation-substances-social (V) |
| 16 | L’actualité -La pertinence | rédigée | 3e-orientation-actualite-pertinence (V) |
| 17 | La fiabilité- L’accessibilité- L’originalité | rédigée | 3e-orientation-fiabilite-accessibilite (V) |
| 18 | La bonne utilisation | rédigée | 3e-orientation-bonne-utilisation-medias (V) |
| 19 | La mauvaise utilisation | rédigée | 3e-orientation-mauvaise-utilisation-medias (V) |
| 20 | Sur le plan personnel | rédigée | 3e-orientation-medias-plan-personnel (V) |
| 21 | Sur le plan social | rédigée | 3e-orientation-medias-plan-social (V) |
| 22 | Définition des notions : choix, problème, décision. Les étapes de la prise de d… | rédigée | 3e-orientation-prise-decision (V) |
| 23 | Autres éléments à prendre en compte lors de la prise de décision : les normes, … | rédigée | 3e-orientation-normes-valeurs (V) |
| 24 | La définition des notions : comportement, agressivité, passivité, affirmation, … | rédigée | 3e-orientation-affirmation-soi (V) |
| 25 | Quelques techniques d’affirmation de soi (savoir persister et répéter son messa… | rédigée | 3e-orientation-techniques-affirmation (V) |
| 26 | Les filières de l’enseignement général | rédigée | 3e-orientation-filieres-general (V) |
| 27 | Les filières de l’enseignement technique et professionnel | rédigée | 3e-orientation-filieres-technique (V) |
| 28 | Définitions : projet et différents types de projets | rédigée | 3e-orientation-projet (V) |
| 29 | Les éléments constitutifs d’un projet | rédigée | 3e-orientation-elements-projet (V) |
| 30 | L’exploration des différentes sources d’information sur l’emploi-Les techniques… | rédigée | 3e-orientation-recherche-emploi (V) |
| 31 | Les documents nécessaires à la constitution d’un dossier de recrutement à un em… | rédigée | 3e-orientation-dossier-entretien (V) |
| 32 | Les voies d’accès à la Fonction Publique | rédigée | 3e-orientation-fonction-publique (V) |
| 33 | Définition du concept auto emploi-Les éléments nécessaires à la création d'un e… | rédigée | 3e-orientation-auto-emploi (V) |
| 34 | La gestion d’une activité économique | rédigée | 3e-orientation-gestion-activite (V) |

</details>

### 1re A

<details><summary>Français — 85 rédigées sur 138 rangs, 3 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Réception des textes : Balafon : Etude des paratextes. | rédigée, à aligner | 1re-a-francais-balafon-paratextes (V) |
| 2 | Réception des textes : Balafon : Poème ouvroir/fermoir. | rédigée, à aligner | 1re-a-francais-balafon-poeme-ouvroir-fermoir (V) |
| 3 | Langue française : le texte poétique (éléments de métrique). | rédigée, à aligner | 1re-a-francais-metrique (V) |
| 4 | Production des textes : commentaire composé (analyse de la consigne) | rédigée, à aligner | 1re-a-francais-commentaire-consigne (V) |
| 5 | Production des textes : commentaire composé (lecture méthodique du texte). | rédigée, à aligner | 1re-a-francais-lecture-methodique (V) |
| 6 | Réception des textes : Balafon ( lecture méthodique du texte n°5) | lecture |  |
| 7 | Réception des textes : Balafon ( lecture méthodique du texte n°6) | lecture |  |
| 8 | Langue française : Le texte injonctif (caractéristiques) | rédigée, à aligner | 1re-a-francais-texte-injonctif (V) |
| 9 | Production des textes : Commentaire composé (rédaction d’une introduction) | rédigée, à aligner | 1re-a-francais-introduction-commentaire (V) |
| 10 | Production des textes : Commentaire composé ( rédaction d’un paragraphe : allia… | rédigée, à aligner | 1re-a-francais-paragraphe-commentaire (V) |
| 11 | Réception des textes : Au cœur des ténèbres (étude des paratextes) | rédigée, à aligner | 1re-a-francais-coeur-tenebres-paratextes (V) |
| 12 | Réception des textes : Au cœur des ténèbres (étude du texte ouvroir) | rédigée, à aligner | 1re-a-francais-coeur-tenebres-texte-ouvroir (V) |
| 13 | Langue française : la communication par l’image | rédigée, à aligner | 1re-a-francais-communication-image (V) |
| 14 | Production des textes : Dissertation (Analyse d’un sujet à plan analytique) | rédigée, à aligner | 1re-a-francais-dissertation-analyse (V) |
| 15 | Production des textes : Dissertation (analyse d’un sujet à plan dialectique) | rédigée, à aligner | 1re-a-francais-dissertation-analyse-sujet-dialectique (V) |
| 16 | Langue française : La valeur des modes et des temps (le conditionnel) | rédigée, à aligner | 1re-a-francais-conditionnel (V) |
| 17 | Langue française : Les procédés de formation des mots (néologie et emprunt) | rédigée, à aligner | 1re-a-francais-formation-mots (V) |
| 18 | Langue française : Les figures de construction (le parallélisme et l’ellipse) | rédigée, à aligner | 1re-a-francais-figures-construction (V) |
| 19 | Production des textes : Commentaire composé ( formulation de l’idée générale et… | rédigée, à aligner | 1re-a-francais-commentaire-centres (V) |
| 20 | Production des textes : Commentaire composé : ( combinaison des idées et des pr… | rédigée, à aligner | 1re-a-francais-commentaire-idees-procedes (V) |
| 21 | Réception des textes : Balafon : (Inscription de l’œuvre dans son contexte) | rédigée, à aligner | 1re-a-francais-balafon-contexte (V) |
| 22 | Réception des textes : Balafon : (Evaluation de l’étude de l’œuvre) | non-leçon |  |
| 23 | Langue française : Les figures de construction (asyndète, polysyndète) | rédigée, à aligner | 1re-a-francais-asyndete-polysyndete (V) |
| 24 | Production des textes : Commentaire composé (amélioration de la production d’un… | rédigée, à aligner | 1re-a-francais-commentaire-ameliorer-paragraphe (V) |
| 25 | Production des textes : Commentaire composé ( rédaction d’une conclusion) | rédigée, à aligner | 1re-a-francais-commentaire-conclusion (V) |
| 26 | Langue française : Les situations de communication | rédigée, à aligner | 1re-a-francais-situations-communication (V) |
| 27 | Langue française : La ponctuation. | rédigée, à aligner | 1re-a-francais-ponctuation (V) |
| 28 | Langue française : Le texte narratif (caractéristiques). | rédigée, à aligner | 1re-a-francais-texte-narratif (V) |
| 29 | Production des textes : Dissertation (plan analytique) : recherche des idées. | rédigée, à aligner | 1re-a-francais-dissertation-recherche-idees-analytique (V) |
| 30 | Production des textes : Dissertation (recherche des idées sur un sujet à plan d… | rédigée, à aligner | 1re-a-francais-dissertation-recherche-idees-dialectique (V) |
| 31 | Langue française : L’énonciation | rédigée, à aligner | 1re-a-francais-enonciation (V) |
| 32 | Langue française : Le sens des mots (dénotation, connotation) | rédigée, à aligner | 1re-a-francais-denotation-connotation (V) |
| 33 | Langue française : Les structures de phrase. | rédigée, à aligner | 1re-a-francais-structures-phrase (V) |
| 34 | Langue française : Les relations lexicales (hypéronymie/hyponymie). | rédigée, à aligner | 1re-a-francais-hyperonymie (V) |
| 35 | Production des textes : Commentaire composé ( élaboration du plan détaillé). | rédigée, à aligner | 1re-a-francais-commentaire-plan-detaille (V) |
| 36 | Production des textes : Commentaire composé ( amélioration de l’élaboration du … | rédigée, à aligner | 1re-a-francais-commentaire-ameliorer-plan-detaille (V) |
| 37 | Réception des textes : Groupement de textes (lecture méthodique du texte n° 1) | lecture |  |
| 38 | Réception des textes : Groupement de textes (lecture méthodique du texte n° 2) | lecture |  |
| 39 | Production des textes : Activités d’intégration sur la rédaction de l’introduct… | rédigée, à aligner | 1re-a-francais-integration-commentaire-introduction (V) |
| 40 | Production des textes : Activités d’intégration sur la rédaction d’un paragraph… | rédigée, à aligner | 1re-a-francais-integration-commentaire-paragraphe (V) |
| 41 | Production des textes : Activités d’intégration sur la rédaction de la conclusi… | rédigée, à aligner | 1re-a-francais-integration-commentaire-conclusion (V) |
| 42 | Langue française : Le texte narratif (focalisation) | rédigée, à aligner | 1re-a-francais-focalisation (V) |
| 43 | Production des textes : Dissertation (plan analytique) : | rédigée, à aligner | 1re-a-francais-dissertation-plan-analytique (V) |
| 44 | Elaboration du plan détaillé du sujet | manquante |  |
| 45 | Production des textes : Dissertation (plan dialectique) : | rédigée | 1re-a-francais-plan-dialectique (V) |
| 46 | Elaboration d’un plan détaillé | rédigée, à aligner | 1re-a-francais-dissertation-plan-detaille-dialectique (V) |
| 47 | Réception des textes : Au cœur des ténèbres : Contrôle de lecture et Compte-ren… | non-leçon |  |
| 48 | Réception des textes : Au cœur des ténèbres : négociation du projet d’étude de … | non-leçon |  |
| 49 | Production des textes : Activités d’intégration sur l’analyse d’un sujet de dis… | rédigée, à aligner | 1re-a-francais-integration-dissertation-analyse-sujet (V) |
| 50 | Production des textes : Activités d’intégration sur la recherche des idées | rédigée, à aligner | 1re-a-francais-integration-dissertation-recherche-idees (V) |
| 51 | Production des textes : Activités d’intégration sur l’élaboration du plan détai… | rédigée, à aligner | 1re-a-francais-integration-dissertation-plan-detaille (V) |
| 52 | Réception des textes : Au cœur des ténèbres : Lecture méthodique, texte 1 | lecture |  |
| 53 | Réception des textes : Au cœur des ténèbres : Lecture méthodique, texte2 | lecture |  |
| 54 | Compte-rendu | non-leçon |  |
| 55 | Remédiation | non-leçon |  |
| 56 | Réception des textes : Au cœur des ténèbres : Lecture méthodique N° 3 | lecture |  |
| 57 | Réception des textes : Au cœur des ténèbres : Lecture méthodique N° 4 | lecture |  |
| 58 | Langue française : Le texte argumentatif (caractéristiques). | rédigée, à aligner | 1re-a-francais-texte-argumentatif (V) |
| 59 | Production des textes : Dissertation (Rédaction de l’introduction) | rédigée, à aligner | 1re-a-francais-dissertation-introduction (V) |
| 60 | Production des textes : Dissertation : (amélioration de la rédaction de l’intro… | rédigée, à aligner | 1re-a-francais-dissertation-amelioration-introduction (V) |
| 61 | Réception des textes : Au cœur des ténèbres : Lecture méthodique N° 5 | lecture |  |
| 62 | Réception des textes : Au cœur des ténèbres : inscription de l’œuvre dans son c… | rédigée, à aligner | 1re-a-francais-coeur-tenebres-contexte (V) |
| 63 | Langue française : Les types de phrase | rédigée, à aligner | 1re-a-francais-types-phrase (V) |
| 64 | Production des textes : Dissertation (Rédaction d’un paragraphe : idée, argumen… | rédigée, à aligner | 1re-a-francais-dissertation-paragraphe (V) |
| 65 | Production des textes : Dissertation (Rédaction d’un paragraphe : insertion des… | rédigée, à aligner | 1re-a-francais-dissertation-citations-transitions (V) |
| 66 | Réception des textes : Au cœur des ténèbres (Evaluation de l’étude de l’œuvre) | non-leçon |  |
| 67 | Réception des textes : Groupement de textes : présentation et lecture méthodiqu… | lecture |  |
| 68 | Langue française: Les notions de progression, de cohésion et de cohérence du te… | rédigée, à aligner | 1re-a-francais-coherence-progression (V) |
| 69 | Langue française : Le texte argumentatif (stratégies). | rédigée, à aligner | 1re-a-francais-strategies-argumentatives (V) |
| 70 | Production des textes : Dissertation ( rédaction de la conclusion) | rédigée, à aligner | 1re-a-francais-dissertation-conclusion (V) |
| 71 | Production des textes : Dissertation (amélioration de la rédaction de la conclu… | rédigée, à aligner | 1re-a-francais-dissertation-amelioration-conclusion (V) |
| 72 | Réception des textes : Groupement de textes : lecture méthodique n°2 | lecture |  |
| 73 | Réception des textes : Groupement de textes : lecture méthodique n°3 | lecture |  |
| 74 | Production des textes : Activités d’intégration sur la rédaction de l’introduct… | rédigée, à aligner | 1re-a-francais-integration-dissertation-introduction (V) |
| 75 | Production des textes : Activités d’intégration sur la production d’un paragrap… | rédigée, à aligner | 1re-a-francais-integration-dissertation-paragraphe (V) |
| 76 | Production des textes : Activités d’intégration sur la rédaction de la conclusi… | rédigée, à aligner | 1re-a-francais-integration-dissertation-conclusion (V) |
| 77 | Réception des textes : Groupement de textes : lecture méthodique n°4 | lecture |  |
| 78 | Réception des textes : Groupement de textes : Bilan du groupement de textes. | non-leçon |  |
| 79 | Langue française : la phonétique combinatoire (variations phoniques) | rédigée, à aligner | 1re-a-francais-phonetique-combinatoire (V) |
| 80 | Compte-rendu | non-leçon |  |
| 81 | Remédiation. | non-leçon |  |
| 82 | Réception des textes : Balafon ( contrôle de lecture et compte rendu) | non-leçon |  |
| 83 | Réception des textes : Balafon ( Négociation du projet d’étude de l’œuvre) | non-leçon |  |
| 84 | Production des textes : Activités d’intégration sur l’analyse de la consigne et… | rédigée, à aligner | 1re-a-francais-integration-commentaire-analyse-texte (V) |
| 85 | Production des textes : Activités d’intégration sur la formulation de l’idée gé… | rédigée, à aligner | 1re-a-francais-integration-commentaire-idee-generale (V) |
| 86 | Production des textes : Activités d’intégration sur l’élaboration du plan détai… | rédigée, à aligner | 1re-a-francais-integration-commentaire-plan-detaille (V) |
| 87 | Réception des textes : Balafon ( lecture méthodique du texte n°1) | lecture |  |
| 88 | Réception des textes : Balafon ( lecture méthodique du texte n°2) | lecture |  |
| 89 | Langue française : Les figures d’amplification et d’atténuation ( hyperbole, li… | rédigée, à aligner | 1re-a-francais-amplification-attenuation (V) |
| 90 | Compte rendu | non-leçon |  |
| 91 | Remédiation | non-leçon |  |
| 92 | Réception des textes : Balafon (lecture méthodique du texte n°3) | lecture |  |
| 93 | Réception des textes : Balafon (lecture méthodique du texte n°4) | lecture |  |
| 94 | Langue française : Le lexique commun, le lexique spécialisé. | rédigée, à aligner | 1re-a-francais-lexique-specialise (V) |
| 95 | Production des textes : compte rendu oral (préparation). | rédigée, à aligner | 1re-a-francais-compte-rendu-oral-preparation (V) |
| 96 | Production des textes : compte rendu oral (production). | rédigée, à aligner | 1re-a-francais-compte-rendu-oral-production (V) |
| 97 | Réception des textes : Groupement de textes (lecture méthodique du texte n° 3) | lecture |  |
| 98 | Réception des textes : Groupement de textes (bilan de l’étude du groupement de … | non-leçon |  |
| 99 | Compte rendu | non-leçon |  |
| 100 | Remédiation | non-leçon |  |
| 101 | Réception des textes : Le Lion et la perle (Activités augurales) | non-leçon |  |
| 102 | Réception des textes : Le lion et la perle (texte ouvroir) | lecture |  |
| 103 | Langue française : Le texte théâtral (dialogue, monologue et tirade) | rédigée, à aligner | 1re-a-francais-texte-theatral (V) |
| 104 | Production des textes : Exposé oral (préparation et présentation) | rédigée, à aligner | 1re-a-francais-expose-oral (V) |
| 105 | Production des textes : Contraction de texte (structure argumentative du texte) | rédigée, à aligner | 1re-a-francais-contraction-structure-argumentative (V) |
| 106 | Langue française : Les tonalités dramatique et satirique | rédigée, à aligner | 1re-a-francais-tonalites-dramatique-satirique (V) |
| 107 | Production des textes : Contraction de texte ( les techniques de réduction) | rédigée | 1re-a-francais-contraction-resume (V) |
| 108 | Production des textes : Contraction de texte ( techniques de rédaction du résum… | rédigée, à aligner | 1re-a-francais-contraction-techniques-redaction-resume (V) |
| 109 | Réception des textes : Le Lion et la perle (Contrôle de lecture et compte rendu) | non-leçon |  |
| 110 | Réception des textes : Le Lion et la perle (lecture méthodique n°1) | lecture |  |
| 111 | Langue française : Les tonalités lyrique, pathétique et ironique | rédigée | 1re-a-francais-tonalites (V) |
| 112 | Production des textes : Contraction de texte ( rédaction du résumé) | rédigée, à aligner | 1re-a-francais-contraction-redaction-resume (V) |
| 113 | Production des textes : Contraction de texte ( amélioration de la production du… | rédigée, à aligner | 1re-a-francais-contraction-amelioration-resume (V) |
| 114 | Réception des textes : Le Lion et la perle (lecture méthodique n°2) | lecture |  |
| 115 | Réception des textes : Le Lion et la perle (lecture méthodique n°3) | lecture |  |
| 116 | Production des textes : Activités d’intégration sur la structure argumentative … | rédigée, à aligner | 1re-a-francais-integration-contraction-structure-resume (V) |
| 117 | Production des textes : Activités d’intégration sur les techniques de reformula… | rédigée, à aligner | 1re-a-francais-integration-contraction-reformulation (V) |
| 118 | Production des textes : Activités d’intégration sur la rédaction du résumé | rédigée, à aligner | 1re-a-francais-integration-contraction-redaction-resume (V) |
| 119 | Réception des textes : Le lion et la perle (Exposé n°1) | lecture |  |
| 120 | Réception des textes : Le Lion et la perle (Exposé n°2) | lecture |  |
| 121 | Langue française : Le texte descriptif (caractéristiques et fonctions) | rédigée, à aligner | 1re-a-francais-texte-descriptif (V) |
| 122 | Compte rendu | non-leçon |  |
| 123 | Remédiation | non-leçon |  |
| 124 | Réception des textes : Le Lion et la perle (lecture méthodique n°4) | lecture |  |
| 125 | Réception des textes : Le Lion et la perle (lecture méthodique n°5) | lecture |  |
| 126 | Langue française : Le texte explicatif (caractéristiques) | rédigée, à aligner | 1re-a-francais-texte-explicatif-visees (V) |
| 127 | Production des textes : Contraction de texte (structure argumentative du texte) | doublon (rang 105) |  |
| 128 | Production des textes : Contraction de texte (technique de réduction) | manquante |  |
| 129 | Réception des textes : Le Lion et la perle (inscription de l’œuvre dans son con… | manquante |  |
| 130 | Réception des textes : Le Lion et la perle (évaluation de l’étude de l’œuvre) | non-leçon |  |
| 131 | Production des textes : Contraction de texte (technique de rédaction de l’analy… | rédigée, à aligner | 1re-a-francais-contraction-technique-analyse (V) |
| 132 | Production des textes : Contraction de texte (rédaction de l’analyse) | rédigée, à aligner | 1re-a-francais-contraction-redaction-analyse (V) |
| 133 | Production des textes : Contraction de texte (amélioration de la rédaction de l… | rédigée, à aligner | 1re-a-francais-contraction-amelioration-analyse (V) |
| 134 | Production des textes : Activités d’intégration sur la structure argumentative … | rédigée, à aligner | 1re-a-francais-integration-contraction-structure-analyse (V) |
| 135 | Production des textes : Activités d’intégration sur la technique de rédaction d… | rédigée, à aligner | 1re-a-francais-integration-contraction-technique-analyse (V) |
| 136 | Production des textes : Activités d’intégration sur la rédaction de l’analyse d… | rédigée, à aligner | 1re-a-francais-integration-contraction-redaction-analyse (V) |
| 137 | Compte rendu | non-leçon |  |
| 138 | remédiation | non-leçon |  |

</details>

<details><summary>Anglais — 37 rédigées sur 65 rangs, 23 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Speaking: Exchanges information about interacting with mates, neighbours, adult… | manquante |  |
| 2 | Grammar: Modals: can/may (permission), can/could (possibility), ought to/ought … | rédigée, à aligner | 1re-a-anglais-modals (V) |
| 3 | Vocabulary: Words and expressions related to interacting with mates, neighbours… | rédigée, à aligner | 1re-a-anglais-community-celebrations (V) |
| 4 | Listening: Texts about taking part in communal work. | rédigée | 1re-a-anglais-listening-communal-work (V) |
| 5 | Grammar: Expressing purpose/result/obligation/preference, etc., let's/let's not… | rédigée, à aligner | 1re-a-anglais-purpose-result (V) |
| 6 | Vocabulary: Words and expressions related to taking part in communal work. | manquante |  |
| 7 | Reading: Texts about settling community disputes. | rédigée, à aligner | 1re-a-anglais-reading-disputes (V) |
| 8 | Grammar: Prepositions and prepositional phrases (place, time, manner, and direc… | rédigée, à aligner | 1re-a-anglais-prepositions (V) |
| 9 | Vocabulary: Words and expressions related to settling community disputes. | manquante |  |
| 10 | Grammar: Conditionals (1,2,3) | rédigée, à aligner | 1re-a-anglais-conditionals (V) |
| 11 | Vocabulary: Words and expressions related to taking part in recreational activi… | manquante |  |
| 12 | Writing: Compositions about taking part in recreational activities. | rédigée | 1re-a-anglais-writing-recreational-activities (V) |
| 13 | INTEGRATION ACTIVITIES, EVALUATION,REMEDIATION | non-leçon |  |
| 14 | Speaking: Exchanges information about buying and selling articles/foodstuff at … | manquante |  |
| 15 | Grammar: Polite requests/suggestions: let me+bare infintive, please/could you (… | rédigée, à aligner | 1re-a-anglais-polite-requests (V) |
| 16 | Vocabulary: Words and expressions related to buying and selling articles/foodst… | rédigée, à aligner | 1re-a-anglais-buying-selling (V) |
| 17 | Listening: Texts about requesting for services. | rédigée | 1re-a-anglais-listening-requesting-services (V) |
| 18 | Grammar: Determiners and quantifiers: some (of), any (of), much, all (of), both… | rédigée, à aligner | 1re-a-anglais-quantifiers (V) |
| 19 | Vocabulary: Words and expression requesting for services. | manquante |  |
| 20 | Reading: Texts on managing personal finances. | rédigée | 1re-a-anglais-reading-personal-finances (V) |
| 21 | Grammar: Adjectives as nouns: "So do I", "neither did he". | rédigée | 1re-a-anglais-so-neither (V) |
| 22 | Vocabulary: Words and expressions related to managing personal finances. | manquante |  |
| 23 | Grammar: Partitive articles, e.g. a bunch of …, a cup of. | rédigée | 1re-a-anglais-partitives (V) |
| 24 | Vocabulary: Words and expressions related to developing and sharing interest in… | manquante |  |
| 25 | Writing: Writes compositions about developing and sharing interests in a trade/… | rédigée | 1re-a-anglais-writing-trade-interest (V) |
| 26 | INTEGRATION ACTIVITIES, EVALUATION, REMEDIATION | non-leçon |  |
| 27 | Speaking: Exchanges information on visiting tourist sites. | rédigée | 1re-a-anglais-speaking-tourist-sites (V) |
| 28 | Grammar: Use to/didn’t, use to do/to be used to something + (gerunds). | rédigée | 1re-a-anglais-used-to (V) |
| 29 | Vocabulary: Words and expressions related to visiting tourist sites. | manquante |  |
| 30 | Listening: Texts on planting trees, gardening and protecting natural habitats. | rédigée | 1re-a-anglais-listening-planting-trees (V) |
| 31 | Grammar: Tag questions. | manquante |  |
| 32 | Vocabulary: Words and expressions related to planting trees, gardening and prot… | manquante |  |
| 33 | Reading: Texts about preventing communicable diseases. | rédigée | 1re-a-anglais-reading-communicable-diseases (V) |
| 34 | Grammar: Passive and active voices. | rédigée | 1re-a-anglais-passive-voice (V) |
| 35 | Vocabulary: Words and expressions related to preventing communicable diseases. | manquante |  |
| 36 | Grammar: Compound nouns and their plurals. | rédigée | 1re-a-anglais-compound-nouns (V) |
| 37 | Vocabulary: Words and expressions related to communicating with others on healt… | manquante |  |
| 38 | Writing: Writes compositions about communicating with others on health issues. | rédigée | 1re-a-anglais-writing-health-issues (V) |
| 39 | INTEGRATION ACTIVITIES, EVALUATION, REMEDIATION | non-leçon |  |
| 40 | Speaking: Exchanges information about developing a work culture and excellence … | rédigée | 1re-a-anglais-speaking-work-culture (V) |
| 41 | Grammar: Coordinating and surbordinating conjunctions (since, for, yet, althoug… | rédigée | 1re-a-anglais-conjunctions (V) |
| 42 | Vocabulary: Words and expressions related to developing a work culture and exce… | manquante |  |
| 43 | Listening: Texts about promoting individual civic responsibilities. | rédigée | 1re-a-anglais-listening-civic-responsibilities (V) |
| 44 | Grammar: Each/Each other/one another, etc. | rédigée | 1re-a-anglais-each-other (V) |
| 45 | Vocabulary: Words and expressions related to promoting individual civic respons… | manquante |  |
| 46 | Reading: Texts about exercising democracy and tolerance. | rédigée | 1re-a-anglais-reading-democracy-tolerance (V) |
| 47 | Grammar: Adverbs of negation (hardly, scarecly, never). | rédigée | 1re-a-anglais-negative-adverbs (V) |
| 48 | Vocabulary: Words and expressions related to exercising democracy and tolerance. | manquante |  |
| 49 | Grammar: Phrasal verbs. | manquante |  |
| 50 | Vocabulary: Words and expressions related to promoting basic freedoms. | manquante |  |
| 51 | Writing: Writes compositions on promoting basic freedoms. | rédigée | 1re-a-anglais-writing-basic-freedoms (V) |
| 52 | INTEGRATION ACTIVITIES, EVALUATION, REMEDIATION | non-leçon |  |
| 53 | Speaking: Exchanges information about exploiting verbal and nonverbal informati… | rédigée | 1re-a-anglais-speaking-verbal-nonverbal-media (V) |
| 54 | Grammar: Used for/in + verb+ing, used with + noun. | rédigée | 1re-a-anglais-used-for-with (V) |
| 55 | Vocabulary: Words and expressions related to exploiting verbal and nonverbal in… | manquante |  |
| 56 | Listening: Texts about using the new Information and Communication Technologies… | rédigée | 1re-a-anglais-listening-icts (V) |
| 57 | Grammar: 'How' questions. | rédigée | 1re-a-anglais-how-questions (V) |
| 58 | Vocabulary: Words and expressions related to the New Information and Communicat… | manquante |  |
| 59 | Grammar: Expressing preferences , use of punctuation. | rédigée | 1re-a-anglais-preferences-punctuation (V) |
| 60 | Vocabulary: Words and expressions related to handling/maintaining machines and … | manquante |  |
| 61 | Writing: Writes compositions about handling/maintaining machines and gadgets. | rédigée | 1re-a-anglais-writing-machines-gadgets (V) |
| 62 | Grammar: Review Direct and Indirect Speeches. | manquante |  |
| 63 | Writing: Review argumentative essay. | rédigée | 1re-a-anglais-writing-argumentative-essay-review (V) |
| 64 | Grammar: Review active and passive voices. | manquante |  |
| 65 | INTEGRATION ACTIVITIES, EVALUATION, REMEDIATION | non-leçon |  |

</details>

<details><summary>Mathématiques — 49 rédigées sur 49 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Équations et inéquations associées aux fonctions homographiques. | rédigée, à aligner | 1re-a-maths-r01 (V) |
| 2 | Tableau des signes d’un quotient | rédigée, à aligner | 1re-a-maths-r02 (V) |
| 3 | Équations du second degré dans IR. | rédigée, à aligner | 1re-a-maths-r03 (V) |
| 4 | Signes d’un polynôme ax²+bx+c . | rédigée, à aligner | 1re-a-maths-r04 (V) |
| 5 | Inéquations du second degré dans IR. | rédigée, à aligner | 1re-a-maths-r05 (V) |
| 6 | Système d’équations du premier degré dans IR² | rédigée, à aligner | 1re-a-maths-r06 (V) |
| 7 | Activités d'intégration | rédigée, à aligner | 1re-a-maths-r07 (V) |
| 8 | Compléments sur les ensembles finis : | rédigée | 1re-a-maths-r08 (V) |
| 9 | p- listes d’éléments d’un ensemble (p-uplets). | rédigée | 1re-a-maths-r09 (V) |
| 10 | Arrangements. | rédigée | 1re-a-maths-r10 (V) |
| 11 | p- listes d’éléments d’un ensemble (p-uplets). | rédigée | 1re-a-maths-r11 (V) |
| 12 | Arrangements. | rédigée | 1re-a-maths-r12 (V) |
| 13 | Permutations. | rédigée | 1re-a-maths-r13 (V) |
| 14 | Combinaisons | rédigée | 1re-a-maths-r14 (V) |
| 15 | Permutations. | rédigée | 1re-a-maths-r15 (V) |
| 16 | Combinaisons | rédigée | 1re-a-maths-r16 (V) |
| 17 | Activités d'intégration | rédigée | 1re-a-maths-r17 (V) |
| 18 | Parité d’une fonction, | rédigée, à aligner | 1re-a-maths-r18 (V) |
| 19 | Éléments de symétrie de la courbe d’une fonction sur un domaine borné. | rédigée, à aligner | 1re-a-maths-r19 (V) |
| 20 | Activités d'intégration | rédigée, à aligner | 1re-a-maths-r20 (V) |
| 21 | Caractères Statistiques discrets. | rédigée, à aligner | 1re-a-maths-r21 (V) |
| 22 | Caractères Statistiques regroupés en classes d’égales amplitudes | rédigée, à aligner | 1re-a-maths-r22 (V) |
| 23 | Approche intuitive des notions de limite | rédigée, à aligner | 1re-a-maths-r23 (V) |
| 24 | Continuité | rédigée, à aligner | 1re-a-maths-r24 (V) |
| 25 | Caractères Statistiques discrets. | rédigée, à aligner | 1re-a-maths-r25 (V) |
| 26 | Caractères Statistiques regroupés en classes d’égales amplitudes | rédigée, à aligner | 1re-a-maths-r26 (V) |
| 27 | Caractères Statistiques discrets. | rédigée, à aligner | 1re-a-maths-r27 (V) |
| 28 | Caractères Statistiques regroupés en classes d’égales amplitudes | rédigée, à aligner | 1re-a-maths-r28 (V) |
| 29 | Activités d'intégration | rédigée, à aligner | 1re-a-maths-r29 (V) |
| 30 | Caractéristiques de positions : Moyenne et Médiane. | rédigée, à aligner | 1re-a-maths-r30 (V) |
| 31 | Caractéristiques de dispersion : Variance et écart type. | rédigée, à aligner | 1re-a-maths-r31 (V) |
| 32 | Caractéristiques de positions : Moyenne et Médiane. | rédigée, à aligner | 1re-a-maths-r32 (V) |
| 33 | Caractéristiques de dispersion : Variance et écart type. | rédigée, à aligner | 1re-a-maths-r33 (V) |
| 34 | Tableaux des effectifs cumulés croissants et tableaux des effectifs cumulés déc… | rédigée, à aligner | 1re-a-maths-r34 (V) |
| 35 | Tableaux des Fréquences cumulées croissantes et tableau des fréquences cumulées… | rédigée, à aligner | 1re-a-maths-r35 (V) |
| 36 | Tableaux des effectifs cumulés croissants et tableaux des effectifs cumulés déc… | rédigée, à aligner | 1re-a-maths-r36 (V) |
| 37 | Tableaux des Fréquences cumulées croissantes et tableau des fréquences cumulées… | rédigée, à aligner | 1re-a-maths-r37 (V) |
| 38 | Activités d'intégration | rédigée, à aligner | 1re-a-maths-r38 (V) |
| 39 | Représentations graphiques : | rédigée, à aligner | 1re-a-maths-r39 (V) |
| 40 | Activités d'intégration | rédigée, à aligner | 1re-a-maths-r40 (V) |
| 41 | Dérivation : Nombre dérivé ; Équation de la tangente | rédigée, à aligner | 1re-a-maths-r41 (V) |
| 42 | Fonctions dérivées: Définition ; Dérivées des fonctions élémentaires | rédigée, à aligner | 1re-a-maths-r42 (V) |
| 43 | Dérivation : Nombre dérivé ; Équation de la tangente | rédigée, à aligner | 1re-a-maths-r43 (V) |
| 44 | Fonctions dérivées: Définition ; Dérivées des fonctions élémentaires | rédigée, à aligner | 1re-a-maths-r44 (V) |
| 45 | Dérivées et opérations sur les fonctions. | rédigée, à aligner | 1re-a-maths-r45 (V) |
| 46 | Activités d'intégration | rédigée, à aligner | 1re-a-maths-r46 (V) |
| 47 | Étude de fonctions polynômes et homographiques définies sur un intervalle borné. | rédigée, à aligner | 1re-a-maths-r47 (V) |
| 48 | Fonctions et transformations usuelles. | rédigée, à aligner | 1re-a-maths-r48 (V) |
| 49 | Activités d'intégration | rédigée, à aligner | 1re-a-maths-r49 (V) |

</details>

<details><summary>Histoire — 26 rédigées sur 26 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | L’Europe de la renaissance | rédigée, à aligner | 1re-a-histoire-renaissance (V) |
| 2 | L’industrialisation de l’Europe | rédigée, à aligner | 1re-a-histoire-industrialisation (V) |
| 3 | Les fondements de l’impérialisme européen | rédigée, à aligner | 1re-a-histoire-imperialisme (V) |
| 4 | Dossier 1 : La deuxième conférence de Berlin | rédigée, à aligner | 1re-a-histoire-deuxieme-conference-berlin (V) |
| 5 | Les conquêtes françaises | rédigée, à aligner | 1re-a-histoire-conquetes-francaises (V) |
| 6 | Les conquêtes anglaises | rédigée, à aligner | 1re-a-histoire-conquetes-anglaises (V) |
| 7 | Les conquêtes des autres puissances | rédigée, à aligner | 1re-a-histoire-conquetes-autres-puissances (V) |
| 8 | Les réactions africaines face aux agressions européennes : résistances et colla… | rédigée, à aligner | 1re-a-histoire-reactions-africaines (V) |
| 9 | L’exploitation économique des colonies | rédigée, à aligner | 1re-a-histoire-exploitation-colonies (V) |
| 10 | La Chine : des traités inégaux à l’éveil du nationalisme | rédigée, à aligner | 1re-a-histoire-chine-traites (V) |
| 11 | L’impérialisme européen en Inde et en Indochine | rédigée, à aligner | 1re-a-histoire-inde-indochine (V) |
| 12 | La Première Guerre mondiale | rédigée, à aligner | 1re-a-histoire-premiere-guerre (V) |
| 13 | Dossier 2 : L’Afrique dans la Première Guerre mondiale | rédigée, à aligner | 1re-a-histoire-afrique-premiere-guerre (V) |
| 14 | Le règlement de la Première Guerre mondiale | rédigée, à aligner | 1re-a-histoire-reglement-premiere-guerre (V) |
| 15 | La crise économique de 1929 | rédigée, à aligner | 1re-a-histoire-crise-1929 (V) |
| 16 | Dossier 3 : La résolution de la crise économique de 1929 | rédigée, à aligner | 1re-a-histoire-resolution-crise-1929 (V) |
| 17 | Les mouvements migratoires des peuples | rédigée, à aligner | 1re-a-histoire-migrations-peuples (V) |
| 18 | La constitution des premières entités politiques | rédigée, à aligner | 1re-a-histoire-premieres-entites-politiques (V) |
| 19 | TD1 : L’organisation d’une chefferie de la localité où se trouve l’établissement | rédigée, à aligner | 1re-a-histoire-td-chefferie (V) |
| 20 | TD2 : Le patrimoine culturel du terroir de l’apprenant | rédigée, à aligner | 1re-a-histoire-td-patrimoine (V) |
| 21 | Le Cameroun au centre des intérêts européens | rédigée, à aligner | 1re-a-histoire-cameroun-interets-europeens (V) |
| 22 | La constitution de l’entité territoriale « Cameroun » au XIXe siècle | rédigée, à aligner | 1re-a-histoire-entite-territoriale-cameroun (V) |
| 23 | Les Camerounais face à une administration étrangère | rédigée, à aligner | 1re-a-histoire-face-administration-etrangere (V) |
| 24 | La partition du Cameroun : une conséquence de la Première Guerre mondiale | rédigée, à aligner | 1re-a-histoire-partition-cameroun (V) |
| 25 | La vie des Camerounais dans le territoire sous administration française | rédigée, à aligner | 1re-a-histoire-vie-administration-francaise (V) |
| 26 | La vie des Camerounais dans le territoire sous administration anglaise | rédigée, à aligner | 1re-a-histoire-vie-administration-anglaise (V) |

</details>

<details><summary>Géographie — 20 rédigées sur 20 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | La croissance démographique | rédigée, à aligner | 1re-a-geo-croissance-demographique (V) |
| 2 | TP1 : La carte des inégalités de la répartition de la population | rédigée, à aligner | 1re-a-geo-tp-carte-repartition-population (V) |
| 3 | Les problèmes démographiques dans le monde | rédigée, à aligner | 1re-a-geo-problemes-demographiques (V) |
| 4 | Dossier 1: les politiques démographiques | rédigée, à aligner | 1re-a-geo-politiques-demographiques (V) |
| 5 | Les migrations | rédigée, à aligner | 1re-a-geo-migrations (V) |
| 6 | Problèmes et incidence socioéconomiques des migrations | rédigée, à aligner | 1re-a-geo-incidences-migrations (V) |
| 7 | Les tentatives de règlement des problèmes migratoires | rédigée, à aligner | 1re-a-geo-reglement-migrations (V) |
| 8 | La ville et expansion urbaine | rédigée, à aligner | 1re-a-geo-ville-expansion (V) |
| 9 | Les problèmes urbains | rédigée, à aligner | 1re-a-geo-problemes-urbains (V) |
| 10 | Dossier 2: les relations villes campagnes | rédigée, à aligner | 1re-a-geo-relations-villes-campagnes (V) |
| 11 | L’agriculture | rédigée, à aligner | 1re-a-geo-agriculture-monde (V) |
| 12 | L’élevage | rédigée, à aligner | 1re-a-geo-elevage (V) |
| 13 | La pêche | rédigée, à aligner | 1re-a-geo-peche (V) |
| 14 | TD1 : Quelques problèmes agropastoraux et piscicoles | rédigée, à aligner | 1re-a-geo-td-problemes-agropastoraux (V) |
| 15 | Dossier 3: La question fonciere dans la pratique des activités agropastorales e… | rédigée, à aligner | 1re-a-geo-question-fonciere (V) |
| 16 | Dossier 4: la commercialisation des produits agricoles et tropicaux | rédigée, à aligner | 1re-a-geo-commercialisation-produits-agricoles (V) |
| 17 | L’artisanat | rédigée, à aligner | 1re-a-geo-artisanat-monde (V) |
| 18 | TD2 : Les solutions aux problèmes de l’artisanat | rédigée, à aligner | 1re-a-geo-td-solutions-artisanat (V) |
| 19 | L’industrie | rédigée, à aligner | 1re-a-geo-industrie-monde (V) |
| 20 | TD3 : Les solutions aux problèmes de l’industrie / | rédigée, à aligner | 1re-a-geo-td-solutions-industrie (V) |

</details>

<details><summary>ECM — 18 rédigées sur 18 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Les droits de l’homme | rédigée, à aligner | 1re-a-ecm-r01 (V) |
| 2 | Les institutions de protection des droits de l’homme | rédigée, à aligner | 1re-a-ecm-r02 (V) |
| 3 | TD1 : Etude d’une structure locale de promotion des droits de l’homme. | rédigée, à aligner | 1re-a-ecm-r03 (V) |
| 4 | Le concept d’intégrité morale | rédigée, à aligner | 1re-a-ecm-r04 (V) |
| 5 | Les institutions de promotion et de préservation de l’intégrité morale au Camer… | rédigée, à aligner | 1re-a-ecm-r05 (V) |
| 6 | TD2 : l’intégrité morale en milieu scolaire | rédigée, à aligner | 1re-a-ecm-r06 (V) |
| 7 | Les médias et leur impact sur l’opinion publique | rédigée, à aligner | 1re-a-ecm-r07 (V) |
| 8 | La protection de l’opinion publique au Cameroun | rédigée, à aligner | 1re-a-ecm-r08 (V) |
| 9 | TD3 : La publicité dans les médias | rédigée, à aligner | 1re-a-ecm-r09 (V) |
| 10 | Les atteintes à l’intégrité physique, morale, et au patrimoine | rédigée, à aligner | 1re-a-ecm-r10 (V) |
| 11 | L’Extrémisme violent | rédigée, à aligner | 1re-a-ecm-r11 (V) |
| 12 | La notion de paix | rédigée, à aligner | 1re-a-ecm-r12 (V) |
| 13 | TD4 : Les symboles de la paix au Cameroun (enquêtes) | rédigée, à aligner | 1re-a-ecm-r13 (V) |
| 14 | Les stratégies de promotion de la paix | rédigée, à aligner | 1re-a-ecm-r14 (V) |
| 15 | Le règlement pacifique des différends | rédigée, à aligner | 1re-a-ecm-r15 (V) |
| 16 | Dossier 2 : La lutte contre l’extrémisme violent et l’extrémisme au Cameroun | rédigée, à aligner | 1re-a-ecm-r16 (V) |
| 17 | L’importance du vivre ensemble au Cameroun | rédigée, à aligner | 1re-a-ecm-r17 (V) |
| 18 | Dossier3 : La commission nationale pour la promotion du bilinguisme et du multi… | rédigée, à aligner | 1re-a-ecm-r18 (V) |

</details>

<details><summary>Philosophie — 34 rédigées sur 34 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Thèses ethnocentristes occidentales | rédigée, à aligner | 1re-a-philo-ethnocentrisme (V) |
| 2 | Les tendances de la Philosophie Africaine | rédigée, à aligner | 1re-a-philo-tendances-africaine (V) |
| 3 | La réorientation actuelle du débat philosophique africain | rédigée, à aligner | 1re-a-philo-reorientation (V) |
| 4 | Rappel des principes théoriques de la dissertation philosophique | rédigée, à aligner | 1re-a-philo-dissertation (V) |
| 5 | Travaux pratiques de consolidation sur la dissertation philosophique | rédigée | 1re-a-philo-tp-dissertation (V) |
| 6 | Rappels des principes méthodologiques du commentaire philosophique. | rédigée, à aligner | 1re-a-philo-commentaire (V) |
| 7 | Travaux pratiques de consolidation sur le commentaire philosophique de texte | rédigée | 1re-a-philo-tp-commentaire (V) |
| 8 | La Conscience (types, caractéristiques, valeur et limites) | rédigée, à aligner | 1re-a-philo-conscience (V) |
| 9 | L’Inconscient (découverte de l’Inconscient, types d’inconscient, la théorie de … | rédigée, à aligner | 1re-a-philo-inconscient (V) |
| 10 | Définitions (Personnalité, Personnage, Personne,) | rédigée, à aligner | 1re-a-philo-personne (V) |
| 11 | Facteurs d’édification de la Personnalité | rédigée | 1re-a-philo-personnalite-facteurs (V) |
| 12 | Valeur de la Personne et perspectives philosophiques (Kant et Mounier) | rédigée | 1re-a-philo-personne-valeur (V) |
| 13 | Les modes de connaissance d’Autrui | rédigée, à aligner | 1re-a-philo-connaissance-autrui (V) |
| 14 | L’intersubjectivité ou la question des rapports avec Autrui | rédigée | 1re-a-philo-intersubjectivite (V) |
| 15 | Définition et fondement de la Morale | rédigée | 1re-a-philo-morale-fondement (V) |
| 16 | Les morales de l’intérêt : Epicurisme, Eudémonisme, Utilitarisme | rédigée, à aligner | 1re-a-philo-morales-interet (V) |
| 17 | La Morale du devoir | rédigée, à aligner | 1re-a-philo-morale-devoir (V) |
| 18 | Définitions des concepts de Droit et Justice | rédigée | 1re-a-philo-droit-justice (V) |
| 19 | Fondements du Droit | rédigée | 1re-a-philo-fondements-droit (V) |
| 20 | Droit et Force | rédigée | 1re-a-philo-droit-force (V) |
| 21 | Justice et Egalité | rédigée | 1re-a-philo-justice-egalite (V) |
| 22 | Des formes de justice à l’idée absolue de justice | rédigée | 1re-a-philo-formes-justice (V) |
| 23 | Définition et origine de la Violence | rédigée | 1re-a-philo-violence (V) |
| 24 | Types de violence | rédigée | 1re-a-philo-types-violence (V) |
| 25 | Procès de la Violence | rédigée | 1re-a-philo-proces-violence (V) |
| 26 | Définition et fondement de l’Etat | rédigée | 1re-a-philo-etat (V) |
| 27 | Rôle de l’Etat | rédigée | 1re-a-philo-role-etat (V) |
| 28 | Finalité de l’Etat | rédigée | 1re-a-philo-finalite-etat (V) |
| 29 | Fondements idéologiques et philosophiques du Consciencisme | rédigée | 1re-a-philo-consciencisme-panafricanisme (V) |
| 30 | Historique du panafricanisme | rédigée | 1re-a-philo-panafricanisme-historique (V) |
| 31 | Le Panafricanisme comme philosophie du développement de l’Afrique | rédigée | 1re-a-philo-panafricanisme-developpement (V) |
| 32 | Etude du syllogisme | rédigée | 1re-a-philo-raisonnement (V) |
| 33 | Les types de raisonnement | rédigée | 1re-a-philo-types-raisonnement (V) |
| 34 | Les règles et les erreurs de raisonnement | rédigée | 1re-a-philo-erreurs-raisonnement (V) |

</details>

<details><summary>Informatique — 32 rédigées sur 32 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | L'IA dans les métiers et les filières professionnelles | rédigée, à aligner | 1re-a-info-r01 (V) |
| 2 | Réalisation d’un projet scolaire assisté par l'IA | rédigée, à aligner | 1re-a-info-r02 (V) |
| 3 | Cadre juridique et protection des données face à l'IA | rédigée, à aligner | 1re-a-info-r03 (V) |
| 4 | Biais algorithmiques et équité de l'IA | rédigée, à aligner | 1re-a-info-r04 (V) |
| 5 | Principes de la sécurité informatique | rédigée, à aligner | 1re-a-info-r05 (V) |
| 6 | Protection des données | rédigée, à aligner | 1re-a-info-r06 (V) |
| 7 | Protection de l’espace de travail | rédigée, à aligner | 1re-a-info-r07 (V) |
| 8 | Utilisation de quelques périphériques | rédigée, à aligner | 1re-a-info-r08 (V) |
| 9 | Optimisation des organes de stockage | rédigée, à aligner | 1re-a-info-r09 (V) |
| 10 | Saisie et calculs simples dans un tableur | rédigée, à aligner | 1re-a-info-r10 (V) |
| 11 | Utilisation des fonctions dans un tableur | rédigée, à aligner | 1re-a-info-r11 (V) |
| 12 | Insertion des graphiques et impression | rédigée, à aligner | 1re-a-info-r12 (V) |
| 13 | Création d’une diapositive | rédigée, à aligner | 1re-a-info-r13 (V) |
| 14 | Enrichissement d’une diapositive | rédigée, à aligner | 1re-a-info-r14 (V) |
| 15 | Eléments d’un algorihthme | rédigée, à aligner | 1re-a-info-r15 (V) |
| 16 | Structures de contrôle | rédigée, à aligner | 1re-a-info-r16 (V) |
| 17 | Exécution d’un algorithme | rédigée, à aligner | 1re-a-info-r17 (V) |
| 18 | Organigrammes | rédigée, à aligner | 1re-a-info-r18 (V) |
| 19 | Généralités sur le HTML | rédigée, à aligner | 1re-a-info-r19 (V) |
| 20 | Mise en forme d'un document HTML | rédigée, à aligner | 1re-a-info-r20 (V) |
| 21 | Insertion des images, liens et listes dans une page web | rédigée, à aligner | 1re-a-info-r21 (V) |
| 22 | Insertion d’un formulaire dans une page web | rédigée, à aligner | 1re-a-info-r22 (V) |
| 23 | Généralités sur l'infographie | rédigée, à aligner | 1re-a-info-r23 (V) |
| 24 | Besoins matériels et logiciels en infographie | rédigée, à aligner | 1re-a-info-r24 (V) |
| 25 | Introduction au traitement d’images | rédigée, à aligner | 1re-a-info-r25 (V) |
| 26 | Manipulation des images | rédigée, à aligner | 1re-a-info-r26 (V) |
| 27 | Introduction au traitement de sons et vidéos | rédigée, à aligner | 1re-a-info-r27 (V) |
| 28 | Traitement des sons et vidéos | rédigée, à aligner | 1re-a-info-r28 (V) |
| 29 | Exemples et services des réseaux sociaux | rédigée, à aligner | 1re-a-info-r29 (V) |
| 30 | Exploitation des réseaux sociaux | rédigée, à aligner | 1re-a-info-r30 (V) |
| 31 | Initiation au Cloud computing | rédigée, à aligner | 1re-a-info-r31 (V) |
| 32 | Notions de base sur la virtualisation | rédigée, à aligner | 1re-a-info-r32 (V) |

</details>

<details><summary>Allemand — 27 rédigées sur 27 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | les types de familles; Compréhension de texte, grammaire, conjugaison et vocabu… | rédigée, à aligner | 1re-a-allemand-r01 (V) |
| 2 | Les types de mariages: compréhension de texte, vocabulaire, grammaire et conjug… | rédigée, à aligner | 1re-a-allemand-r02 (V) |
| 3 | Les fléaux sociaux et les conséquences: compréhension de texte, lexique et gram… | rédigée, à aligner | 1re-a-allemand-r03 (V) |
| 4 | Production et traduction de textes liés à la vie en famille et société | rédigée, à aligner | 1re-a-allemand-r04 (V) |
| 5 | les types de tourisme et leurs problèmes: compréhension de texte, vocabulaire, … | rédigée, à aligner | 1re-a-allemand-r05 (V) |
| 6 | Consommation de biens et services: compréhension orale et écrite, vocabulaire, … | rédigée, à aligner | 1re-a-allemand-r06 (V) |
| 7 | Secteurs d'activités: Compréhension de texte, vocabulaire et grammaire | rédigée, à aligner | 1re-a-allemand-r07 (V) |
| 8 | Création d'une activité agropastotale: Compréhension de texte, vocabulaire, gra… | rédigée, à aligner | 1re-a-allemand-r08 (V) |
| 9 | production et traduction de textes liés à la vie économique | rédigée, à aligner | 1re-a-allemand-r09 (V) |
| 10 | Reboisement et écotourisme: Compréhension de texte, lexique, grammaire | rédigée, à aligner | 1re-a-allemand-r10 (V) |
| 11 | Gestion de l'énérgie: compréhension de texte, vocabulaire, grammaire | rédigée, à aligner | 1re-a-allemand-r11 (V) |
| 12 | Les maladies et l'importance de la pratique du sport: Compréhension de texte, v… | rédigée, à aligner | 1re-a-allemand-r12 (V) |
| 13 | Les bruits et les nuisances sonores; compréhension de texte, vocabulaire, gramm… | rédigée, à aligner | 1re-a-allemand-r13 (V) |
| 14 | Production et traduction de textes divers liés à l'environnement et la santé | rédigée, à aligner | 1re-a-allemand-r14 (V) |
| 15 | Smartphones et cybercafés( avantages et inconvéniets des médias): compréhension… | rédigée, à aligner | 1re-a-allemand-r15 (V) |
| 16 | La presse écrite et le journal télévisé: Compréhension de texte, vocabulaire, c… | rédigée, à aligner | 1re-a-allemand-r16 (V) |
| 17 | Le communiqué - radio: Compréhension de texte, vocabulaire et grammaire | rédigée, à aligner | 1re-a-allemand-r17 (V) |
| 18 | L'article du journal: compréhension de texte, vocabulaire et grammaire | rédigée, à aligner | 1re-a-allemand-r18 (V) |
| 19 | Les lettres de motivation et d'encouragement: forme et contenu | rédigée, à aligner | 1re-a-allemand-r19 (V) |
| 20 | Traduction et production des articles de journaux scolaires, des textes de pres… | rédigée, à aligner | 1re-a-allemand-r20 (V) |
| 21 | Les fêtes tradituonnelles: Compréhension de texte, vocabulaire et grammaire | rédigée, à aligner | 1re-a-allemand-r21 (V) |
| 22 | Les fêtes religieuses ou nationales: compréhensin de texte, vocabulaire et gram… | rédigée, à aligner | 1re-a-allemand-r22 (V) |
| 23 | Exode rural : compréhension de texte, vocabulaire et grammaire | rédigée, à aligner | 1re-a-allemand-r23 (V) |
| 24 | L'émigration: Compréhension de texte, voabulaire et grammaire | rédigée, à aligner | 1re-a-allemand-r24 (V) |
| 25 | Le vandalisme et le terrorisme: compréhension de texte, vocabulaire et grammaire | rédigée, à aligner | 1re-a-allemand-r25 (V) |
| 26 | La promotion de la culture de la paix: compréhension de texte, vocabulaire, con… | rédigée, à aligner | 1re-a-allemand-r26 (V) |
| 27 | Traduction et production de textes liés à la citoyenneté et d'interviews divers | rédigée, à aligner | 1re-a-allemand-r27 (V) |

</details>

<details><summary>Espagnol — 18 rédigées sur 18 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | La famille: évolution et conflits intergénérationnels./ Analyse des mutations d… | rédigée, à aligner | 1re-a-espagnol-r01 (V) |
| 2 | Le statut de la femme et les droits de l'enfant. | rédigée, à aligner | 1re-a-espagnol-r02 (V) |
| 3 | Les comportements à risque chez les jeunes: identifier les comportements à risq… | rédigée, à aligner | 1re-a-espagnol-r03 (V) |
| 4 | Les comportements à risques chez les jeunes: sensibilisation à adopter des comp… | rédigée, à aligner | 1re-a-espagnol-r04 (V) |
| 5 | La protection de l'environnement et les changements climatiques. | rédigée, à aligner | 1re-a-espagnol-r05 (V) |
| 6 | La santé et la prévention des maladies: analyse des habitudes de vie favorables… | rédigée, à aligner | 1re-a-espagnol-r06 (V) |
| 7 | Le sport, les loisirs et le bien-être: évaluation de l'importance du sport et d… | rédigée, à aligner | 1re-a-espagnol-r07 (V) |
| 8 | Le sport, les loisirs et le bien-être. | rédigée, à aligner | 1re-a-espagnol-r08 (V) |
| 9 | Le patriotisme et la diversité culturelle: découverte du patriotisme culturel d… | rédigée, à aligner | 1re-a-espagnol-r09 (V) |
| 10 | Le monde rural, la mobilité et le développement local. | rédigée, à aligner | 1re-a-espagnol-r10 (V) |
| 11 | L'identité, la tolérance et le vivre-ensemble. | rédigée, à aligner | 1re-a-espagnol-r11 (V) |
| 12 | L'identité, la tolérance et le vivre-ensemble (suite). | rédigée, à aligner | 1re-a-espagnol-r12 (V) |
| 13 | Le tourisme et le développement économique: analyse potentiel touristique du Ca… | rédigée, à aligner | 1re-a-espagnol-r13 (V) |
| 14 | L'entrepreneuriat et les échanges commerciaux: conception projet entrepreneuria… | rédigée, à aligner | 1re-a-espagnol-r14 (V) |
| 15 | La consommation responsable et l'éthique professionnelle. | rédigée, à aligner | 1re-a-espagnol-r15 (V) |
| 16 | Les média et l'information responsable: analyse des informations de la presse e… | rédigée, à aligner | 1re-a-espagnol-r16 (V) |
| 17 | Les technologies numériques et la communication: évaluation des risques des tec… | rédigée, à aligner | 1re-a-espagnol-r17 (V) |
| 18 | La correspondance et les échanges écrits: rédaction des différents types de cor… | rédigée, à aligner | 1re-a-espagnol-r18 (V) |

</details>

<details><summary>Italien — 2 rédigées sur 76 rangs, 74 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Lecture et compréhension (Texte support : problèmes éducatifs (délinquance juvé… | manquante |  |
| 2 | Actes de communication: Exprimer l'accord et le désaccord (consolidation et app… | rédigée | 1re-it-accordo (L) |
| 3 | Grammaire : La formation des adverbes en -mente (règles + adverbes irréguliers … | rédigée | 1re-it-avverbi (L) |
| 4 | Grammaire: La formation des mots (préfixation : in-, dis-, ri-, s-, pre-; suffi… | manquante |  |
| 5 | Grammaire: Synonymes, antonymes et faux amis fréquents en contexte éducatif | manquante |  |
| 6 | Éléments interculturels : Délinquance juvénile et conflits de génération en Ita… | manquante |  |
| 7 | Savoir-être : Ascolto, rispetto, cortesia, responsabilità, convivenza, collabor… | manquante |  |
| 8 | Lecture et compréhension (Texte support : les jeunes et la gestion du temps lib… | manquante |  |
| 9 | Littérature & Méthodologie : Histoire de la langue italienne des origines à l'u… | manquante |  |
| 10 | Littérature & Méthodologie : La scrittura del riassunto (règles et étapes : ide… | manquante |  |
| 11 | Actes de communication : Argumenter : exprimer la cause, la conséquence et le b… | manquante |  |
| 12 | Grammaire : Les noms et adjectifs invariables (rosa, viola, blu, caffè, sport…) | manquante |  |
| 13 | Savoir-être : Discernimento, umiltà, spirito critico, senso della misura, curio… | manquante |  |
| 14 | Lecture et compréhension (Texte support : les transports en Italie et au Camero… | manquante |  |
| 15 | Actes de communication : Comprare un biglietto di trasporto ; chiedere informaz… | manquante |  |
| 16 | Grammaire : Futur simple et futur antérieur : réinvestissement en contexte de p… | manquante |  |
| 17 | Grammaire : Passé composé : rappel dans le récit d'un déplacement passé | manquante |  |
| 18 | Grammaire : Impératif tu, noi, voi : rappel et réinvestissement en situation de… | manquante |  |
| 19 | Grammaire : Les pronoms relatifs : — che, cui, il quale/la quale/i quali/le qua… | manquante |  |
| 20 | Littérature & Culture : Histoire de la langue italienne au Cameroun : introduct… | manquante |  |
| 21 | Littérature & Culture : – La scheda di lettura : structure (auteur, œuvre, genr… | manquante |  |
| 22 | Civilisation : Les NTIC en Italie et au Cameroun : comparaison des usages | manquante |  |
| 23 | Lecture et compréhension (Texte support : communication via les réseaux sociaux… | manquante |  |
| 24 | Actes de communication: Scrivere un SMS / una mail formale e informale (avec fo… | manquante |  |
| 25 | Grammaire : Pronoms relatifs : réinvestissement dans la rédaction d'un message … | manquante |  |
| 26 | Grammaire : La phrase complexe : subordination relative, causale et finale dans… | manquante |  |
| 27 | Actes de communication: Exprimer une opinion argumentée sur les médias et les r… | manquante |  |
| 28 | Savoir-être: Rigore, flessibilità, trasparenza, pazienza, responsabilità, rispe… | manquante |  |
| 29 | Lecture et compréhension (Texte support : l'orientation post-formation et l'ins… | manquante |  |
| 30 | Grammaire : Imparfait et plus-que-parfait : révision rapide en contexte de réci… | manquante |  |
| 31 | Grammaire : Les verbes pronominaux et phraséologiques : approfondissement systé… | manquante |  |
| 32 | Grammaire : Les degrés de l'adjectif : consolidation en contexte économique et … | manquante |  |
| 33 | Grammaire : Le superlatif absolu dans les formules professionnelles (ottimo, pe… | manquante |  |
| 34 | Littérature: Les genres littéraires italiens : romanzo, novella, teatro, poesia… | manquante |  |
| 35 | Lecture et compréhension (Texte support : l'immigration économique en Italie et… | manquante |  |
| 36 | Actes de communication: L'uso di piacere e dispiacere dans les formules profess… | manquante |  |
| 37 | Actes de communication: Scrivere una domanda d'impiego : structure (objet, prés… | manquante |  |
| 38 | Grammaire : Le discours rapporté simple (dire che + indicatif) : premier contact | manquante |  |
| 39 | Civilisation et culture: I problemi d'inserzione sociale dopo gli studi en Ital… | manquante |  |
| 40 | Savoir-être: Rigore, flessibilità, spirito intraprendente, responsabilità, osse… | manquante |  |
| 41 | Lecture et compréhension (Texte support : stéréotypes et préjugés liés à l'Ital… | manquante |  |
| 42 | Grammaire: Subjonctif présent : rappel rapide des acquis de 2nde (réguliers + i… | manquante |  |
| 43 | Grammaire : Subjonctif passé : formation (presente di essere/avere + participio… | manquante |  |
| 44 | Grammaire : Subjonctif plus-que-parfait : formation (imperfetto di essere/avere… | manquante |  |
| 45 | Grammaire : La concordance des temps au subjonctif : tableau complet | manquante |  |
| 46 | Grammaire : Les propositions subjonctives : relative (il migliore che ci sia), … | manquante |  |
| 47 | Grammaire : Les verbes de pensée, d'opinion, de doute, de volonté + subjonctif … | manquante |  |
| 48 | Actes de communication : Expression d'un fait comme facile, apparent, probable,… | manquante |  |
| 49 | Grammaire : L'impératif indirect (Lei, Loro) et sa forme négative : consolidati… | manquante |  |
| 50 | Grammaire : Le portrait physique et moral : caratteristiche fisiche e aggettivi… | manquante |  |
| 51 | Lecture et compréhension : Texte support : problèmes socioculturels contemporai… | manquante |  |
| 52 | Civilisation et culture : Inclusione e esclusione : stéréotypes liés à l'Italie… | manquante |  |
| 53 | Civilisation et culture : I problemi socioculturali : emigrazione, razzismo, tr… | manquante |  |
| 54 | Civilisation et culture : Le feste religiose, nazionali e tradizionali | manquante |  |
| 55 | Grammaire (période hypothétique) Le période hypothétique de la réalité : Se + i… | manquante |  |
| 56 | Grammaire Le période hypothétique de la possibilité : Se + subjonctif imparfait… | manquante |  |
| 57 | Littérature : Introduction à la littérature italienne : périodes (Moyen Âge, Hu… | manquante |  |
| 58 | Littérature : Lo schema narrativo : situation initiale, élément perturbateur, p… | manquante |  |
| 59 | Actes de communication : L'enfasi sull'atto di asserire : Dici sul serio? Non c… | manquante |  |
| 60 | Lecture et compréhension (Texte support : la ville, le logement, la qualité de … | manquante |  |
| 61 | Grammaire: Le style direct : caractéristiques (guillemets, deux-points, verbe d… | manquante |  |
| 62 | Grammaire: Le style indirect avec l'indicatif : dire/affermare/dichiarare che +… | manquante |  |
| 63 | Grammaire: Le style indirect avec le subjonctif : verbes de pensée/doute/volont… | manquante |  |
| 64 | Grammaire : Le passé simple (passato remoto) : formation des verbes réguliers (… | manquante |  |
| 65 | Grammaire : Le passé simple irrégulier : essere, avere, fare, dire, venire, and… | manquante |  |
| 66 | Grammaire : Le passé antérieur (trapassato remoto) : formation et emploi (après… | manquante |  |
| 67 | Civilisation et culture : Città urbane e monumenti in Italia e in Camerun; Il d… | manquante |  |
| 68 | Savoir-être : Trasparenza, pazienza, responsabilità, discernimento, sobrietà, i… | manquante |  |
| 69 | Lecture et compréhension: Texte support : dégradation de l'environnement et res… | manquante |  |
| 70 | Vocabulaire : Mots magari, basta, se : valeurs et emplois; Magari (souhait irré… | manquante |  |
| 71 | Grammaire : Le periode ipotetico dell'irrealtà — présent : Se + subjonctif impa… | manquante |  |
| 72 | Grammaire : Le periode ipotetico dell'irrealtà — passé : Se + subjonctif plus-q… | manquante |  |
| 73 | Grammaire :Forme mixte : Se + subjonctif plus-que-parfait → conditionnel présent | manquante |  |
| 74 | Actes de communication: Esprimere un desiderio / un dispiacere per qualcosa che… | manquante |  |
| 75 | Littérature: Littérature négroafricaine d'expression italienne du XIXe au XXIe … | manquante |  |
| 76 | Littérature: Les personnages du texte narratif : ruoli e funzioni (protagonista… | manquante |  |

</details>

<details><summary>Chinois — 2 rédigées sur 43 rangs, 39 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Vocabulaire : relatif à l’amour de la famille et la solidarité familiale ；Compr… | manquante |  |
| 2 | grammaire:- 第一……第二….- 不但……而且…. | rédigée | 1re-zh-budan (L) |
| 3 | Expression orale : presentation des themes d'echanges en rapport avec les notio… | manquante |  |
| 4 | Expression écrite et traduction : écriture des caractères associés à l’amour et… | manquante |  |
| 5 | Vocabulaire relatif à la délinquance juvénile; compréhension de texte lié à la … | manquante |  |
| 6 | Grammaire : - 如果…, 那么…;- les nombres ;-有的 ……有的….- 如果…, 那么…;- les nombres ;-有的 …… | rédigée | 1re-zh-ruguo (L) |
| 7 | Expression orale : presentation des themes d'echanges en rapport avec les notio… | manquante |  |
| 8 | Expression écrite et traduction ;-produire un texte simple à partir des savoirs… | manquante |  |
| 9 | Vocabulaire relatif à l’importance de la pratique du sport; compréhension de te… | manquante |  |
| 10 | Grammaire - Phrases comparatives avec …不如… ;-A比B 形容词 +一点ou 多了;-A比B更/ 还+形容词 ;-为了… | manquante |  |
| 11 | Expression orale : presentation des themes d'echanges en rapport avec les notio… | manquante |  |
| 12 | Expression écrite : Ecriture correcte des caractères liés à ’importance de la p… | manquante |  |
| 13 | vocabulaire relatif aux maladies en général et du SIDA en particulier ; compréh… | manquante |  |
| 14 | Grammaire :Le compl. de résultat ;-fraction avec 分之、百分之、三分之 | manquante |  |
| 15 | vocabulaire relatif à la protection de l’environnement; compréhension de texte … | manquante |  |
| 16 | Grammaire :Les compl.de durée ;-redoublement des adjectifs | manquante |  |
| 17 | Expression orale : presentation des themes d'echanges en rapport avec les notio… | manquante |  |
| 18 | Expression écrite :-identification des types de phrases étudiées;写作：你 应该怎么保护学校的… | manquante |  |
| 19 | Vocabulaire relatif à la vie culturelle au Cameroun et en Chine; compréhension … | manquante |  |
| 20 | Grammaire :比较字句:……跟/和…. (不)一样 et ……跟/和…. (不)一样 + 形容词;-一方面… , 另一方面…-如果…, 但是/可是… | manquante |  |
| 21 | Expression orale : presentation des themes d'echanges en rapport avec les notio… | manquante |  |
| 22 | Expression écrite : 你喜欢喀麦隆还是中国艺术？为什么？;-travail en groupe sur la culture chinois… | manquante |  |
| 23 | vocabulaire relatif à l’exode rural ; compréhension de texte relatif à l’exode … | manquante |  |
| 24 | Grammaire :-越来越；-一方面……, 另一方面…… | doublon (rang 2) |  |
| 25 | Expression orale : presentation des themes d'echanges en rapport avec les notio… | manquante |  |
| 26 | Expression écrite :Ecriture correcte des caractères complexes lies à l’exode ru… | manquante |  |
| 27 | vocabulaire relatif à la corruption; compréhension de texte relatif à la corrup… | manquante |  |
| 28 | Grammaire :--把字句 | doublon (rang 2) |  |
| 29 | Expression orale : presentation des themes d'echanges en rapport avec les notio… | manquante |  |
| 30 | Expression écrite: -travail en groupe sur les facteurs de corruption;-Ecriture … | manquante |  |
| 31 | vocabulaire relatif à l’économie ; compréhension de texte relatif à l’économie | manquante |  |
| 32 | Grammaire :-compl. d’état | manquante |  |
| 33 | Expression orale : presentation des themes d'echanges en rapport avec les notio… | manquante |  |
| 34 | Expression écrite : －为什么喀麦隆经济比泰发展？;- Ecriture correcte des caractères complexes… | manquante |  |
| 35 | vocabulaire relatif à l’internet; compréhension de texte relatif à l’internet | manquante |  |
| 36 | Grammaire :--antonyme 新 / 旧;- verbe modal 可以 | manquante |  |
| 37 | Expression orale : presentation des themes d'echanges en rapport avec les notio… | manquante |  |
| 38 | Expression écrite : - Origine des caractères 电et les radicaux;-Ecriture correct… | manquante |  |
| 39 | vocabulaire relatif à la rédaction d’une lettre formelle ; compréhension de tex… | manquante |  |
| 40 | Grammaire: 一边……一边……..;-la ponctuation en chinois | manquante |  |
| 41 | Expression orale : presentation des themes d'echanges en rapport avec les notio… | manquante |  |
| 42 | Expression écrite : -Ecriture correcte des caractères complexes lies a la gesti… | manquante |  |
| 43 | REVISIONS | manquante |  |

</details>

<details><summary>Arabe — 0 rédigées sur 60 rangs, 60 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Chez mon oncle Paul à Douala : monologue, compréhension et production orale | manquante |  |
| 2 | Les rapports dans une famille moderne : compréhension écrite, lexique et produc… | manquante |  |
| 3 | La phrase affirmative et Emploi du verbe ‘’missal’’ à l’inaccompli (الجملة المث… | manquante |  |
| 4 | Chez mon oncle Moussa à Kousseri : monologue, compréhension et production orale | manquante |  |
| 5 | Les rapports dans une famille traditionnelle : compréhension écrite, lexique et… | manquante |  |
| 6 | Les particules du cas direct et Emploi du verbe ‘’missal’’ à l’accompli (إنّ وأ… | manquante |  |
| 7 | Au centre des jeunes de Bertoua : monologue, compréhension et production orale | manquante |  |
| 8 | Le bon voisinage : compréhension écrite, lexique et productions écrites semi-gu… | manquante |  |
| 9 | Les pronoms démonstratifs de proximité et Emploi du verbe ‘’missal’’ à l’impéra… | manquante |  |
| 10 | Les conseils de mon grand-père : monologue, compréhension et production orale | manquante |  |
| 11 | Le vécu d’un Camerounais atypique : compréhension écrite, lexique et traduction | manquante |  |
| 12 | Initiation à l’analyse grammaticale des mots singuliers (تدريبات في علامات الإع… | manquante |  |
| 13 | Les causes de la désertification : dialogue, compréhension et production orale | manquante |  |
| 14 | Les Espaces Verts : compréhension écrite, lexique et productions écrites semi-g… | manquante |  |
| 15 | La phrase affirmative et emploi du verbe ‘’hamzé’’ à l’accompli (الجملة المثبتة… | manquante |  |
| 16 | L'équipe de volley-ball, championne olympique : monologue, compréhension et pro… | manquante |  |
| 17 | Les disciplines des jeux olympiques : compréhension écrite, lexique et producti… | manquante |  |
| 18 | Le verbe kaana et ses auxiliaires et Emploi du verbe ‘’hamzé’’ à l’inaccompli (… | manquante |  |
| 19 | Quelques maladies : symptômes et prévention : dialogue, compréhension et produc… | manquante |  |
| 20 | Mon grand-père est tradi-patricien : compréhension écrite, lexique et productio… | manquante |  |
| 21 | Les démonstratifs de l’éloignement et Emploi du verbe ‘’hamzé’’ à l’impératif (… | manquante |  |
| 22 | Les formes de pollution dans le monde : dialogue, compréhension et production o… | manquante |  |
| 23 | La lutte contre la pollution : compréhension écrite, lexique et traduction | manquante |  |
| 24 | Initiation à l’analyse grammaticale des mots singuliers (تدريبات في علامات الإع… | manquante |  |
| 25 | Au parc de Waza : dialogue, compréhension et production orale | manquante |  |
| 26 | Khalid en voyage touristique : compréhension écrite, lexique et productions écr… | manquante |  |
| 27 | L’attribut sous forme de complément et emploi du verbe ‘’nâqis’’ à l’accompli (… | manquante |  |
| 28 | Achat des meubles : dialogue, compréhension et production orale | manquante |  |
| 29 | Ali est un bon chef de famille : compréhension écrite, lexique et productions é… | manquante |  |
| 30 | L’attribut en début des phrases et emploi du verbe ‘’nâqis’’ à l’inaccompli (تق… | manquante |  |
| 31 | Modes de transfert et de retrait d'argent : dialogue, compréhension et producti… | manquante |  |
| 32 | Les domaines d'intervention de la banque islamique de développement : compréhen… | manquante |  |
| 33 | Les phrases interronégatives et Emploi du verbe ‘’nâgîs’’ à l’impératif (الاستف… | manquante |  |
| 34 | La culture du café au Nord-Ouest : monologue, compréhension et production orale | manquante |  |
| 35 | Les goudaali de l'Adamaoua : compréhension écrite, lexique et traduction | manquante |  |
| 36 | Initiation à l’analyse grammaticale des mots pluriels irréguliers (تدريبات في ع… | manquante |  |
| 37 | La levée de couleur : monologue, compréhension et production orale | manquante |  |
| 38 | Le 20 mai au Cameroun : compréhension écrite, lexique et productions écrites se… | manquante |  |
| 39 | La phrase verbale (verbe+sujet+complément) et Emploi du verbe ‘’ajwaf’’ à l’acc… | manquante |  |
| 40 | Le rôle du gouvernement au plan social : monologue, compréhension et production… | manquante |  |
| 41 | Droits et devoirs de l'enfant : compréhension écrite, lexique et productions éc… | manquante |  |
| 42 | Le qualificatif et le nom qualifié au masculin pluriel et Emploi du verbe ‘’ajw… | manquante |  |
| 43 | Je suis de Kolofata : monologue, compréhension et production orale | manquante |  |
| 44 | Le vivre ensemble au Cameroun : compréhension écrite, lexique et productions éc… | manquante |  |
| 45 | Le qualificatif et le nom qualifié au féminin pluriel et emploi du verbe ‘’ajwa… | manquante |  |
| 46 | Le HCR et Médecins sans frontières : dialogue, compréhension et production orale | manquante |  |
| 47 | Les déplacés du Camp de Minao : compréhension écrite, lexique et traduction | manquante |  |
| 48 | Initiation à l’analyse grammaticale des mots pluriels irréguliers (تدريبات في ع… | manquante |  |
| 49 | Les jeunes et Internet : dialogue, compréhension et production orale | manquante |  |
| 50 | Un tour sur les réseaux sociaux : avantages et inconvénients : compréhension éc… | manquante |  |
| 51 | La négation de l’accompli avec la particule ‘’ما’’ et emploi de la voix passive… | manquante |  |
| 52 | Méthodologie de rédaction d'une correspondance : dialogue, compréhension et pro… | manquante |  |
| 53 | Rédaction d'une plainte, d'une requête, d'une demande : compréhension écrite, l… | manquante |  |
| 54 | La négation de l’inaccompli avec les particules (استعمل لم, لا, لن للنفي) et em… | manquante |  |
| 55 | Soumayya regarde le journal télévisé sur BBC : monologue, compréhension et prod… | manquante |  |
| 56 | Une émission documentaire sur France 24 : compréhension écrite, lexique et prod… | manquante |  |
| 57 | Les pronoms relatifs et les verbes augmentés d’une lettre (الأسماء الموصولة - ا… | manquante |  |
| 58 | La revue de presse sur Al Djazeera : dialogue, compréhension et production orale | manquante |  |
| 59 | La page culturelle et la page politique d'un journal : compréhension écrite, le… | manquante |  |
| 60 | Les pronoms relatifs et les verbes dérivés d’une lettre (الأسماء الموصولة - الم… | manquante |  |

</details>

<details><summary>Langues nationales — 0 rédigées sur 24 rangs, 24 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Production orale dans la langue cible en contexte familial (dialogue, discussio… | manquante |  |
| 2 | Les possessifs et compléments du nom. | manquante |  |
| 3 | Conjugaison au temps présent. | manquante |  |
| 4 | Intégration | manquante |  |
| 5 | Production orale dans la langue cible en contexte de vie sociale et de la citoy… | manquante |  |
| 6 | Le singulier et le pluriel des noms. | manquante |  |
| 7 | Les compléments circumstantial. | manquante |  |
| 8 | Intégration | manquante |  |
| 9 | Production orale en relation avec l’environnement dans la langue cible (exploit… | manquante |  |
| 10 | Les adjectifs qualificatifs. | manquante |  |
| 11 | Le complément d’objet. | manquante |  |
| 12 | Intégration | manquante |  |
| 13 | Production orale en relation avec le bien-être et la santé dans la langue cible… | manquante |  |
| 14 | Les connecteurs logiques (les conjonctions) | manquante |  |
| 15 | Conjugaison aux temps du passé (marqueurs temporels). | manquante |  |
| 16 | Intégration | manquante |  |
| 17 | Production orale en relation avec la vie économique dans la langue cible; vocab… | manquante |  |
| 18 | Les décomptes (adjectifs cardinaux, démonstratifs). | manquante |  |
| 19 | La phrase interrogative. | manquante |  |
| 20 | Intégration | manquante |  |
| 21 | Production orale en relation avec les média et la communication; Vocabulaire se… | manquante |  |
| 22 | Le complément d’attribution. | manquante |  |
| 23 | Conjugaison au temps du futur. | manquante |  |
| 24 | Intégration | manquante |  |

</details>

<details><summary>Cultures nationales — 0 rédigées sur 24 rangs, 24 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | La symbolique de la naissance dans la famille et la société traditionnelles dan… | manquante |  |
| 2 | La sagesse africaine qui entoure la naissance (la science de la sage-femme trad… | manquante |  |
| 3 | la symbolique du mariage dans la famille et la société traditionnelles dans la … | manquante |  |
| 4 | Intégration | manquante |  |
| 5 | La sagesse africaine qui entoure le mariage (consultations prénuptiales, les pa… | manquante |  |
| 6 | La symbolique de la mort dans la famille et la société traditionnelle de la com… | manquante |  |
| 7 | La sagesse africaine qui entoure la mort : la prévention de la mort, la vie apr… | manquante |  |
| 8 | Intégration | manquante |  |
| 9 | Perception de la cosmogonie: les mythes de la création dans la communauté cible. | manquante |  |
| 10 | Perception des notions de surnaturel, sorcellerie et magie dans la communauté c… | manquante |  |
| 11 | Perception des notions de : castes, confréries, cultes, religions dans la commu… | manquante |  |
| 12 | Intégration | manquante |  |
| 13 | Perception des notions de : hiérarchie sociale, types de pouvoirs, gouvernance … | manquante |  |
| 14 | Les droits et obligations des citoyens dans la communauté cible. | manquante |  |
| 15 | Le code de procédure pénale traditionnel dans la communauté cible. | manquante |  |
| 16 | Intégration | manquante |  |
| 17 | Perception des notions de : système économique, système monétaire, biens économ… | manquante |  |
| 18 | Perception des notions de : biens culturels, production des biens culturels et … | manquante |  |
| 19 | Législation autour des biens culturels : protection de la propriété, de leur di… | manquante |  |
| 20 | Intégration | manquante |  |
| 21 | Perception des notions de biens culturels : les structures de distribution dans… | manquante |  |
| 22 | La consommation des biens culturels dans la communauté cible. | manquante |  |
| 23 | Le système de production des consommateurs : les interdits dans la communauté c… | manquante |  |
| 24 | Intégration | manquante |  |

</details>

<details><summary>Latin — 0 rédigées sur 40 rangs, 40 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Title 01: Les 1re, 2ème, 3ème, 4ème et 5ème déclinaisons des noms associés aux … | manquante |  |
| 2 | Title 02: Amours et harmonie | manquante |  |
| 3 | Title 03: Esse et ses composés aux temps de l'infectum et du perfectum (rappel)… | manquante |  |
| 4 | Title 04: Désirs et séduction dans la Rome antique | manquante |  |
| 5 | Title 05:Périodes de guerre et de paix | manquante |  |
| 6 | Title 06: Titre 6 : Les verbes agere, gerere, facere et leurs composés | manquante |  |
| 7 | Title 07: Développement d'un corpus sur "Périodes de guerre et de paix" | manquante |  |
| 8 | Title 08: : Accord des adjectifs de la 1ère et de la 2ème classe (rappels) + le… | manquante |  |
| 9 | Title 09: Vie politique dans la Rome antique | manquante |  |
| 10 | Title 10: Les verbes irréguliers et les verbes défectifs (volo, nolo, malo, fer… | manquante |  |
| 11 | Title 11Portraits de figures politiques | manquante |  |
| 12 | Title 12: : Les degrés de signification de l'adjectif : le complément du compar… | manquante |  |
| 13 | Title 13: La République romaine | manquante |  |
| 14 | Title 14: Développement d'un corpus sur "La République romaine" | manquante |  |
| 15 | Title 15:Les verbes irréguliers et défectifs : memini, novi, odi, aio, inquam, … | manquante |  |
| 16 | Title 16 :La pratique de la justice : de la Rome antique à nos jours | manquante |  |
| 17 | Title 17: La voix passive aux temps de l'infectum et du perfectum : conjugaison… | manquante |  |
| 18 | Title 18: Description physique de la Rome antique | manquante |  |
| 19 | Title 19: Le participe (parfait passif, présent, futur) : formation, emploi et … | manquante |  |
| 20 | Title 20:La proposition infinitive | manquante |  |
| 21 | Title 21: Développement d'un corpus sur "Les conquêtes romaines" : Histoire et … | manquante |  |
| 22 | Title 22: Le subjonctif actif infectum et perfectum | manquante |  |
| 23 | Title 23:Les guerres puniques | manquante |  |
| 24 | Title 24: : Les subordonnées circonstancielles : la finale et la causale | manquante |  |
| 25 | Title 25:Les emplois de "si" avec l'indicatif et le subjonctif | manquante |  |
| 26 | Title 26:La guerre de Jugurtha | manquante |  |
| 27 | Title 27: Le gérondif et l'adjectif verbal | manquante |  |
| 28 | Title 28: Développement d'un corpus sur "Passions fatales dans la Rome antique … | manquante |  |
| 29 | Title 29: La conjugaison déponente et semi-déponente (1) | manquante |  |
| 30 | Title 30: La médecine naturelle chez les Romains | manquante |  |
| 31 | Title 31:Le pronom relatif et la subordonnée relative / L'interrogative directe | manquante |  |
| 32 | Title 31: Le pronom relatif et la subordonnée relative / L'interrogative directe | manquante |  |
| 33 | Titre 32 : Passions et tourments | manquante |  |
| 34 | Titre 33 : Les subordonnées relative et interrogative indirecte | manquante |  |
| 35 | Titre 34 : Les subordonnées circonstancielles : la temporelle et la consécutive | manquante |  |
| 36 | Titre 35 : Développement d'un corpus sur "Relations humaines dans la Rome antiq… | manquante |  |
| 37 | Titre 36 : Les subordonnées circonstancielles : la temporelle et la consécutive | manquante |  |
| 38 | Titre 37 : La conjugaison déponente et semi-déponente (2) | manquante |  |
| 39 | Titre 38 : La conjugaison déponente et semi-déponente (3) | manquante |  |
| 40 | Titre 39 : Développement d'un corpus sur "La vie de couple dans la Rome antique" | manquante |  |

</details>

<details><summary>Grec — 0 rédigées sur 35 rangs, 35 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Titre 1 : La manifestation du patriotisme et l'éthique dans la société grecque | manquante |  |
| 2 | Titre 2 : Les trois déclinaisons + la lexicologie | manquante |  |
| 3 | Titre 3 : Etude comparative des verbes non contractes à travers les trois voix | manquante |  |
| 4 | Titre 4 : Les professions | manquante |  |
| 5 | Titre 5 : Les pronoms-adjectifs | manquante |  |
| 6 | Titre 6 : Développement d’un corpus traitant du patriotisme et de l’éthique che… | manquante |  |
| 7 | Titre 7 : Les adjectifs de la 2ème classe | manquante |  |
| 8 | Titre 8 : Les grands débats économiques dans la Grèce antique | manquante |  |
| 9 | Titre 9 : Etude comparative des verbes contractes à travers les 3 voix | manquante |  |
| 10 | Titre 10 : La démocratie : défenseurs et pourfendeurs | manquante |  |
| 11 | Titre 11 : Les adjectifs de la 3ème classe | manquante |  |
| 12 | Titre 12 : Développement d’un corpus traitant de la praxis politique chez les G… | manquante |  |
| 13 | Titre 13 : Les comparatifs et superlatifs irréguliers des adjectifs | manquante |  |
| 14 | Titre 14 : La biographie des hommes politiques | manquante |  |
| 15 | Titre 15 : Les formations et emplois des participes | manquante |  |
| 16 | Titre 16 : La question de l'éthique et de la morale chez les Grecs | manquante |  |
| 17 | Titre 17 : Les comparatifs et les superlatifs des adverbes | manquante |  |
| 18 | Titre 18 : Développement d’un corpus traitant de la justice dans les cités grec… | manquante |  |
| 19 | Titre 19 : L'article devant l'adverbe | manquante |  |
| 20 | Titre 20 : Les Grecs et la philosophie | manquante |  |
| 21 | Titre 21 : Les emplois des participes (2) | manquante |  |
| 22 | Titre 22 : L'homme et l'environnement géographique | manquante |  |
| 23 | Titre 23 : L'adverbe enclavé entre l'article et le nom | manquante |  |
| 24 | Titre 24 : Développement d’un corpus traitant de la question de la paix dans la… | manquante |  |
| 25 | Titre 25 : Les verbes en -μι à toutes les voix | manquante |  |
| 26 | Titre 26 : L'Homme et son bien-être | manquante |  |
| 27 | Titre 27 : La proposition participiale | manquante |  |
| 28 | Titre 28 : La Grèce antique et la Grèce contemporaine | manquante |  |
| 29 | Titre 29 : Les propositions subordonnées | manquante |  |
| 30 | Titre 30 : Développement d'un corpus traitant du bien-être de l'Homme dans les … | manquante |  |
| 31 | Titre 31 : La proposition participiale | manquante |  |
| 32 | Titre 32 : La cosmogonie grecque | manquante |  |
| 33 | Titre 33 : Etude comparative des verbes contractes et non contractes à travers … | manquante |  |
| 34 | Titre 34 : Le génitif absolu | manquante |  |
| 35 | Titre 35 : Développement d'un corpus traitant de la question de l'éthique et de… | manquante |  |

</details>

<details><summary>Arts — 0 rédigées sur 24 rangs, 24 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Histoire des Arts plastiques (suite) : -Origine de la perspective | manquante |  |
| 2 | Histoire de la musique : Origine et fondements de la musique : la musique occid… | manquante |  |
| 3 | Histoire du théâtre : Quelques périodes du théâtre : Le théâtre classique – Le … | manquante |  |
| 4 | Intégration | manquante |  |
| 5 | La perspective : -La perspective centrale-La perspective angulaire… | manquante |  |
| 6 | Les ombres(suite) : l'ombre propre et l'ombre portée | manquante |  |
| 7 | Impact de la perspective sur les autres disciplines artistiques | manquante |  |
| 8 | Intégration | manquante |  |
| 9 | Le corps humain : Canons et proportions, types de canon (Les canons de Léonard … | manquante |  |
| 10 | Les tons et les demi-tons | manquante |  |
| 11 | Intégration | manquante |  |
| 12 | Les tonalités : les gammes majeures- les gammes mineures | manquante |  |
| 13 | Les intervalles simples, les intervalles majeurs, les intervalles mineurs, les … | manquante |  |
| 14 | Les accords : -Les accords parfaits accords majeurs-accords mineurs-accords ren… | manquante |  |
| 15 | Intégration | manquante |  |
| 16 | Musique et danses occidentales : Etude et maniement des instruments occidentaux | manquante |  |
| 17 | Les mesures | manquante |  |
| 18 | Les types de textes au théâtre. Les textes tragiques : caractéristiques | manquante |  |
| 19 | Les mesures | manquante |  |
| 20 | Intégration | manquante |  |
| 21 | Les types de textes au théâtre. Les textes dramatiques : caractéristiques | manquante |  |
| 22 | Initiation à l’écriture d’un scénario | manquante |  |
| 23 | L’action au théâtre :le jeu d’acteur | manquante |  |
| 24 | Intégration | manquante |  |

</details>

<details><summary>Travail manuel — 0 rédigées sur 73 rangs, 70 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Introduction à l’activité sculpturale et définition des concepts | manquante |  |
| 3 | Généralités sur les Arts plastiques : vocabulaire spécifique aux Arts Plastiques | manquante |  |
| 4 | Activités pratiques: vidéo | manquante |  |
| 5 | Activités pratiques: découverte des types de masques | manquante |  |
| 6 | Les Techniques Sculpturales | manquante |  |
| 7 | Activités pratiques: vidéo sur les techniques sculpturales | manquante |  |
| 8 | Activités pratiques | manquante |  |
| 9 | Les formes de représentation des masques et la signification des couleurs | manquante |  |
| 10 | Les formes de représentation des masques et la signification des couleurs (suit… | manquante |  |
| 11 | Les formes de représentation des masques et la signification des couleurs | manquante |  |
| 12 | Activités pratiques: découverte des couleurs | manquante |  |
| 13 | Activités pratiques: les formes de représentantation des masques | manquante |  |
| 14 | Activités Pratiques: vidéo d'illustration | manquante |  |
| 15 | Les étapes de réalisation d’un masque en bois | manquante |  |
| 16 | Activités pratiques : vidéo | manquante |  |
| 17 | Activités pratiques : étapes de réalisation d'un masque en bois | manquante |  |
| 18 | Les étapes de réalisation d’un masque en bois | manquante |  |
| 19 | Conservation et entretien des masques fabriqués | manquante |  |
| 20 | Recherche de marchés et ventes | manquante |  |
| 21 | Techniques de vente | manquante |  |
| 22 | Commercialisation des masques | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Choix du site | manquante |  |
| 3 | Préparation du sol et choix des espèces | manquante |  |
| 4 | Activité pratique: vidéo sur la Préparation du sol et choix des espèces | manquante |  |
| 5 | Activités pratiques , Choix du site pour tubercules et racines | manquante |  |
| 6 | Activités pratiques :préparation du sol pour production de tubercules et racines | manquante |  |
| 7 | Activités pratiques : Préparation du sol pour le semis de tubercules et racines | manquante |  |
| 8 | Activités pratiques , Préparation du sol pour le semis de tubercules et racines | manquante |  |
| 9 | Activités pratiques , vidéo pour Préparation du sol pour le semis de tubercules… | manquante |  |
| 10 | Activités pratiques : Préparation du sol pour le semis de tubercules et racines | manquante |  |
| 11 | Semis de tubercules et racines | manquante |  |
| 12 | Entretien de la plantation de tubercules et racines | manquante |  |
| 13 | Activités pratiques , vidéo sur l'Entretien de la plantation de tubercules et r… | manquante |  |
| 14 | Activités pratiques : Semis de tubercules et racines | manquante |  |
| 15 | Activités pratiques : Entretien de la plantation de tubercules et racines | manquante |  |
| 16 | Activités pratiques : vidéo sur le Semis de tubercules et racines | manquante |  |
| 17 | Activités pratiques : Vidéo sur l' Entretien de la plantation de tubercules et … | manquante |  |
| 18 | La protection de la plantation de tubercules et racines | manquante |  |
| 19 | Activités pratiques : Protection de la plantation de tubercules et racines | manquante |  |
| 20 | La vente de tubercules et racines | manquante |  |
| 21 | Les amendements du sol | manquante |  |
| 22 | Activités pratiques sur la recherche de marchés | manquante |  |
| 23 | Les techniques de vente de tubercules et racines | manquante |  |
| 24 | La vente de tubercules et racines | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Introduction à l'élevage des petits ruminants: Définition des concepts | manquante |  |
| 3 | Introduction à l’élevage des petits ruminants : Identification des races à élev… | manquante |  |
| 4 | Activités pratiques | manquante |  |
| 5 | Activités pratiques: vidéo sur l'installation de la production des petits rumin… | manquante |  |
| 6 | L’installation d’une ferme de petits ruminants : les normes de construction du … | manquante |  |
| 7 | Activités pratiques : vidéo sur la construction du logement des petits ruminants | manquante |  |
| 8 | Activités pratiques sur la construction du logement | manquante |  |
| 9 | L'élevage des petits ruminants : choix des reproducteurs | manquante |  |
| 10 | L’installation d’une ferme de petits ruminants : les normes de construction du … | manquante |  |
| 11 | Activités pratiques : vidéo sur l'installation d'une ferme de petits ruminants | manquante |  |
| 12 | La conduite de l’élevage des petits ruminants : l’entretien et l’alimentation d… | manquante |  |
| 13 | Activités Pratiques:vidéo sur l'alimentation des petis ruminants | manquante |  |
| 14 | Le croisement des reproducteurs | manquante |  |
| 15 | Activités Pratiques : vidéo sur les reproducteurs | manquante |  |
| 16 | Activités Pratiques ;vidéo sur l'entretien et l'alimentation | manquante |  |
| 17 | Les maladies principales des petits ruminants : définition et détermination | manquante |  |
| 18 | Les tchniques de prévention et méthodes de traitement des maladies | manquante |  |
| 19 | Activités pratiques : vidéo des principales maladies des petits ruminants | manquante |  |
| 20 | Activités pratiques : vidéo sur les soins des petits ruminants | manquante |  |
| 21 | Activités pratiques sur les maladies et soins des petits ruminants | manquante |  |
| 22 | Activités pratiques sur l'entretien des petits ruminants | manquante |  |
| 23 | Abattage des petits ruminants | manquante |  |
| 24 | Activités Pratiques sur l'abattage des petits ruminants | manquante |  |
| 25 | l’abattage des petits ruminants: Le processus mise à jeun et d’étourdissement d… | manquante |  |
| 26 | Les techniques de conservation de la viande des petits ruminants | manquante |  |
| 27 | vente des petits ruminants | manquante |  |

</details>

<details><summary>Économie sociale et familiale — 2 rédigées sur 21 rangs, 19 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Notions sur l'économie sociale et familiale • Définition des termes : Économie … | rédigée | 1re-esf-notions (L) |
| 2 | Les indices de bonne santé • Définition de la notion de bonne santé • Classific… | manquante |  |
| 3 | Les signes d'alarme • Les signes d'alarme chez le nourrisson • Illustration d'u… | rédigée | 1re-esf-alarme (L) |
| 4 | Le tableau de vaccination • Présentation du tableau de vaccination • Exploitati… | manquante |  |
| 5 | Le matelassage – définition et matériel • Définition du matelassage • Matériel … | manquante |  |
| 6 | Les patrons des poignets de cuisine • Tracé des patrons des poignets de cuisine | manquante |  |
| 7 | La gamme de montage • Établissement de la gamme de montage | manquante |  |
| 8 | Confection des poignets de cuisine (TP) • Coupe et assemblage | manquante |  |
| 9 | Confection des poignets de cuisine • Matelassage et finition | manquante |  |
| 10 | Les maladies nutritionnelles • Définition des maladies nutritionnelles • Les di… | manquante |  |
| 11 | Réalisation de gâteaux (TP) (suite) • Réalisation de préparations à base de pât… | manquante |  |
| 12 | Maladies de suralimentation et de sous-alimentation • Maladies causées par la s… | manquante |  |
| 13 | La protection de l'environnement • Définition de la pollution • Les formes de p… | manquante |  |
| 14 | Traitement préventif et curatif • Traitement préventif des maladies nutritionne… | manquante |  |
| 15 | Curage des caniveaux et entretien des espaces verts (TP) • Curage des caniveaux… | manquante |  |
| 16 | Menus pour enfant malnutri et personne âgée (TP) • Réalisation d'un menu pour u… | manquante |  |
| 17 | Les pâtes levées à la levure chimique • Définition de la pâte levée à la levure… | manquante |  |
| 18 | Réalisation de gâteaux (TP) • Application de la technique de réalisation des pâ… | manquante |  |
| 19 | Les documents familiaux • Définition des documents familiaux • But du classemen… | manquante |  |
| 20 | Le repassage et le pliage • Définition, but et technique du repassage • Définit… | manquante |  |
| 21 | Le repassage et le pliage (suite) • Application : chemises, pantalons, robes (d… | manquante |  |

</details>

<details><summary>Orientation-conseil — 25 rédigées sur 31 rangs, 6 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact – Présentation du programme-La gestion du temps (scolaire et e… | rédigée | 1re-a-orientation-gestion-temps (V) |
| 2 | Les techniques d’amélioration des performances scolaires : les attitudes scolai… | rédigée | 1re-a-orientation-attitudes-positives (V) |
| 3 | La préparation à long terme | rédigée | 1re-a-orientation-preparation-long-terme (V) |
| 4 | La préparation à moyen terme | rédigée | 1re-a-orientation-preparation-moyen-terme (V) |
| 5 | La préparation à court terme | rédigée | 1re-a-orientation-preparation-court-terme (V) |
| 6 | Les attitudes avant l’examen | rédigée | 1re-a-orientation-avant-examen (V) |
| 7 | Les attitudes pendant l’examen | rédigée | 1re-a-orientation-pendant-examen (V) |
| 8 | Les attitudes après l’examen | rédigée | 1re-a-orientation-apres-examen (V) |
| 9 | Quelques types de déviances sexuelles | rédigée | 1re-a-orientation-deviances-types (V) |
| 10 | L’impact des déviances sexuelles | rédigée | 1re-a-orientation-deviances-impact (V) |
| 11 | La présentation des différents types de substances psychoactives | rédigée | 1re-a-orientation-substances-types (V) |
| 12 | Les conséquences de la consommation des substances psychoactives sur le plan pe… | rédigée | 1re-a-orientation-substances-personnel (V) |
| 13 | Les conséquences de la consommation des substances psychoactives sur le plan sc… | rédigée | 1re-a-orientation-substances-scolaire (V) |
| 14 | Les conséquences de la consommation des substances psychoactives sur le plan so… | rédigée | 1re-a-orientation-substances-social (V) |
| 15 | Définition des concepts: personnalité- trouble de la personnalité | rédigée | 1re-a-orientation-personnalite (V) |
| 16 | La présentation de quelques troubles de la personnalité (stress, phobie, angois… | rédigée | 1re-a-orientation-troubles-types (V) |
| 17 | Les conséquences des troubles de la personnalité (sur le plan personnel, le pla… | rédigée | 1re-a-orientation-troubles-consequences (V) |
| 18 | Définition des concepts : problème personnel, problème relationnel | rédigée | 1re-a-orientation-problemes-concepts (V) |
| 19 | Présentation de quelques problèmes personnels (complexe, boulimie, procrastinat… | rédigée | 1re-a-orientation-problemes-personnels (V) |
| 20 | Quelques solutions aux problèmes personnels | rédigée | 1re-a-orientation-problemes-solutions (V) |
| 21 | Présentation de quelques problèmes relationnels (la trahison, la calomnie, la d… | rédigée | 1re-a-orientation-problemes-relationnels (V) |
| 22 | Quelques solutions aux problèmes relationnels | rédigée | 1re-a-orientation-relationnels-solutions (V) |
| 23 | L’actualité - La pertinence | rédigée | 1re-a-orientation-information-actualite-pertinence (V) |
| 24 | La fiabilité | rédigée | 1re-a-orientation-information-fiabilite (V) |
| 25 | L’’accessibilité | rédigée | 1re-a-orientation-information-accessibilite (V) |
| 26 | L’originalité | manquante |  |
| 27 | La bonne utilisation | manquante |  |
| 28 | La mauvaise utilisation | manquante |  |
| 29 | La mauvaise utilisation ( suite et fin) | manquante |  |
| 30 | Sur le plan personnel | manquante |  |
| 31 | Sur le plan social | manquante |  |

</details>

### 1re C

<details><summary>Français — 56 rédigées sur 84 rangs, 2 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Réception des textes : Etude des paratextes et lecture du texte ouvroir de Au C… | lecture |  |
| 2 | Langue française : Communication : Les conditions de la communication | rédigée, à aligner | 1re-c-francais-communication (V) |
| 3 | Production des textes : Dissertation : Analyse d’un sujet de dissertation | rédigée, à aligner | 1re-c-francais-dissertation (V) |
| 4 | Langue française : Morphosyntaxe : La ponctuation | rédigée, à aligner | 1re-c-francais-ponctuation (V) |
| 5 | Langue française : Stylistique/Rhétorique : Le texte narratif : caractéristiques | rédigée, à aligner | 1re-c-francais-narratif (V) |
| 6 | Production des textes : la dissertation : recherche des idées | rédigée, à aligner | 1re-c-francais-recherche-idees (V) |
| 7 | Langue française : Communication : L’énonciation : les marques explicites et im… | rédigée, à aligner | 1re-c-francais-enonciation (V) |
| 8 | Langue française : Sémantique/Lexicologie : Le sens des mots (dénotation, conno… | rédigée, à aligner | 1re-c-francais-denotation-connotation (V) |
| 9 | Production des textes : Elaboration d’un plan détaillé de dissertation | rédigée, à aligner | 1re-c-francais-plan-detaille (V) |
| 10 | Réception des textes : Contrôle de lecture, compte rendu de l’œuvre Au Cœur des… | non-leçon |  |
| 11 | Production des textes : Activités d’intégration sur la dissertation (Analyse d’… | rédigée, à aligner | 1re-c-francais-integration-dissertation-analyse-sujet (V) |
| 12 | Production des textes : Activités d’intégration sur la dissertation (Recherche … | rédigée, à aligner | 1re-c-francais-integration-dissertation-idees-plan (V) |
| 13 | Langue française : Stylistique/Rhétorique : le texte descriptif : caractéristiq… | rédigée, à aligner | 1re-c-francais-texte-descriptif (V) |
| 14 | Remédiation | non-leçon |  |
| 15 | Réception des textes : Négociation du projet d’étude de Au Cœur des ténèbres | non-leçon |  |
| 16 | Langue française : Stylistique/Rhétorique : Le texte argumentatif : caractérist… | rédigée, à aligner | 1re-c-francais-texte-argumentatif (V) |
| 17 | Production des textes : Dissertation : Rédaction de l’introduction | rédigée, à aligner | 1re-c-francais-introduction-dissertation (V) |
| 18 | Réception des textes : Au Cœur des ténèbres : Lecture méthodique n°1 | lecture |  |
| 19 | Langue française : Structures de phrase (phrase simple, phrase composée, phrase… | rédigée, à aligner | 1re-c-francais-structures-phrase (V) |
| 20 | Production des textes : Dissertation : Rédaction d’un paragraphe | rédigée, à aligner | 1re-c-francais-paragraphe-dissertation (V) |
| 21 | Réception des textes : Au Cœur des ténèbres : Lecture méthodique n°2 | lecture |  |
| 22 | Langue française : Communication : Les fonctions du langage | rédigée, à aligner | 1re-c-francais-fonctions-langage (V) |
| 23 | Production des textes : Dissertation : rédaction de la conclusion de dissertati… | rédigée, à aligner | 1re-c-francais-conclusion-dissertation (V) |
| 24 | Production des textes : Activités d’intégration sur la dissertation (Rédaction … | rédigée, à aligner | 1re-c-francais-integration-dissertation-introduction (V) |
| 25 | Production des textes : Activités d’intégration sur la dissertation (Rédaction … | rédigée, à aligner | 1re-c-francais-integration-dissertation-paragraphe (V) |
| 26 | Production des textes : Activités d’intégration sur la dissertation (Rédaction … | rédigée, à aligner | 1re-c-francais-integration-dissertation-conclusion (V) |
| 27 | Langue française : Stylistique/Rhétorique : Le texte argumentatif (stratégies) | rédigée, à aligner | 1re-c-francais-strategies-argumentatives (V) |
| 28 | Compte rendu et remédiation | non-leçon |  |
| 29 | Remédiation | non-leçon |  |
| 30 | Réception des textes : Au Cœur des ténèbres Lecture méthodique n°3 | lecture |  |
| 31 | Langue française : Stylistique/Rhétorique : Les figures de construction (parall… | rédigée, à aligner | 1re-c-francais-figures-construction (V) |
| 32 | Production des textes : Contraction de texte : Structure argumentative du texte | rédigée, à aligner | 1re-c-francais-contraction-structure-argumentative (V) |
| 33 | Réception des textes : Au Cœur des ténèbres : Lecture méthodique n°4 | lecture |  |
| 34 | Langue française : Sémantique/Lexicologie : Les procédés de formation des mots … | rédigée, à aligner | 1re-c-francais-formation-mots (V) |
| 35 | Production des textes : Contraction de texte : Technique de réduction | rédigée, à aligner | 1re-c-francais-contraction-techniques-reduction (V) |
| 36 | Réception des textes : Au Cœur des ténèbres : Inscription de l’œuvre dans son c… | manquante |  |
| 37 | Langue française : Morphosyntaxe : Les notions de progression, de cohésion et d… | rédigée, à aligner | 1re-c-francais-coherence-progression (V) |
| 38 | Production des textes : Contraction de texte : Rédaction du résumé | rédigée, à aligner | 1re-c-francais-contraction-redaction-resume (V) |
| 39 | Réception des textes : Bilan de l’étude de l’oeuvre | non-leçon |  |
| 40 | Production des textes : Activités d’intégration sur la contraction de texte (St… | rédigée, à aligner | 1re-c-francais-integration-contraction-structure-resume (V) |
| 41 | Production des textes : Activités d’intégration sur la contraction de texte (Ré… | rédigée, à aligner | 1re-c-francais-integration-contraction-resume (V) |
| 42 | Compte rendu et remédiation | non-leçon |  |
| 43 | Remédiation | non-leçon |  |
| 44 | Réception des textes : Etude des paratextes lecture du texte ouvroir du Lion et… | lecture |  |
| 45 | Langue française : Communication : La communication par l’image | rédigée, à aligner | 1re-c-francais-communication-image (V) |
| 46 | Production des textes : contraction de texte : structure argumentative du texte | doublon (rang 32) |  |
| 47 | Langue française : Morphosyntaxe : Le mode conditionnel : temps et valeur | rédigée, à aligner | 1re-c-francais-conditionnel (V) |
| 48 | Langue française : Stylistique/Rhétorique : Le texte théâtral : dialogue, monol… | rédigée, à aligner | 1re-c-francais-texte-theatral (V) |
| 49 | Production des textes : Contraction de texte : technique de l’analyse | rédigée, à aligner | 1re-c-francais-contraction-technique-analyse (V) |
| 50 | Langue française : Sémantique/Lexicologie : Le lexique commun et le lexique spé… | rédigée, à aligner | 1re-c-francais-lexique-specialise (V) |
| 51 | Langue française : Stylistique/Rhétorique : Les tonalités comique, lyrique et s… | rédigée, à aligner | 1re-c-francais-tonalites-lyrique-satirique (V) |
| 52 | Production des textes : Contraction de texte : Rédaction de l’analyse | rédigée, à aligner | 1re-c-francais-contraction-redaction-analyse (V) |
| 53 | Réception des textes : Le lion et la perle : Contrôle de lecture et compte rendu | non-leçon |  |
| 54 | Production des textes : Activités d’intégration sur la contraction de texte (St… | rédigée, à aligner | 1re-c-francais-integration-contraction-structure-analyse (V) |
| 55 | Production des textes : Activités d’intégration sur la contraction de texte (Ré… | rédigée, à aligner | 1re-c-francais-integration-contraction-analyse (V) |
| 56 | Compte rendu et remédiation | non-leçon |  |
| 57 | Remédiation | non-leçon |  |
| 58 | Réception des textes : Négociation du projet d’étude du Lion et la perle | non-leçon |  |
| 59 | Langue française : Sémantique/Lexicologie : Les relations lexicales (hypéronymi… | rédigée, à aligner | 1re-c-francais-hyperonymie (V) |
| 60 | Production des textes : Analyse d’un sujet de discussion | rédigée, à aligner | 1re-c-francais-discussion-analyse-sujet (V) |
| 61 | Réception des textes : Le lion et la perle : Lecture méthodique n°1 | lecture |  |
| 62 | Langue française : Stylistique/Rhétorique : Les tonalités dramatique, polémique… | rédigée, à aligner | 1re-c-francais-tonalites-dramatique-polemique (V) |
| 63 | Production des textes : Discussion : Recherche des idées | rédigée, à aligner | 1re-c-francais-discussion-recherche-idees (V) |
| 64 | Réception des textes : Le lion et la perle : Lecture méthodique n°2 | lecture |  |
| 65 | Langue française : Stylistique/Rhétorique : Les figures d’amplification et d’at… | rédigée, à aligner | 1re-c-francais-amplification-attenuation (V) |
| 66 | Production des textes : Elaboration d’un plan détaillé d’un sujet de discussion | rédigée, à aligner | 1re-c-francais-discussion-plan-detaille (V) |
| 67 | Production des textes : Activités d’intégration (Analyse d’un sujet de discussi… | rédigée, à aligner | 1re-c-francais-integration-discussion-analyse-sujet (V) |
| 68 | Production des textes : Activités d’intégration (Recherche des idées) | rédigée, à aligner | 1re-c-francais-integration-discussion-recherche-idees (V) |
| 69 | Production des textes : Activités d’intégration (Elaboration du plan détaillé) | rédigée, à aligner | 1re-c-francais-integration-discussion-plan-detaille (V) |
| 70 | Remédiation | non-leçon |  |
| 71 | Réception des textes : Le lion et la perle : Lecture méthodique n°3 | lecture |  |
| 72 | Langue française : Sémantique/Lexicologie : Les emprunts | rédigée, à aligner | 1re-c-francais-emprunts (V) |
| 73 | Production des textes : Discussion : Rédaction de l’introduction | rédigée, à aligner | 1re-c-francais-discussion-introduction (V) |
| 74 | Réception des textes : Le lion et la perle : Inscription de l’œuvre dans son co… | manquante |  |
| 75 | Langue française : Stylistique/Rhétorique : Le texte injonctif | rédigée, à aligner | 1re-c-francais-texte-injonctif (V) |
| 76 | Production des textes : Discussion : Rédaction du paragraphe | rédigée, à aligner | 1re-c-francais-discussion-paragraphe-argumentatif (V) |
| 77 | Réception des textes : Le lion et la perle : Bilan de l’étude de l’œuvre | non-leçon |  |
| 78 | Langue française : Stylistique/Rhétorique : Le texte explicatif | rédigée, à aligner | 1re-c-francais-texte-explicatif-visees (V) |
| 79 | Production des textes : Rédaction de la conclusion d’un sujet de discussion | rédigée, à aligner | 1re-c-francais-discussion-conclusion (V) |
| 80 | Production des textes : Activités d’intégration (Introduction d’un sujet de dis… | rédigée, à aligner | 1re-c-francais-integration-discussion-introduction (V) |
| 81 | : Production des textes : Activités d’intégration (Rédaction du paragraphe) | rédigée, à aligner | 1re-c-francais-integration-discussion-paragraphe (V) |
| 82 | Production des textes : Activités d’intégration (Rédaction de la conclusion) | rédigée, à aligner | 1re-c-francais-integration-discussion-conclusion (V) |
| 83 | Compte rendu et remédiation | non-leçon |  |
| 84 | Remédiation | non-leçon |  |

</details>

<details><summary>Anglais — 35 rédigées sur 65 rangs, 25 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Speaking: Exchanges information about interacting with mates, neighbours, adult… | manquante |  |
| 2 | Grammar: Modals: can/may (permission), can/could (possibility), ought to/ought … | rédigée, à aligner | 1re-c-anglais-modals (V) |
| 3 | Vocabulary: Words and expressions related to interacting with mates, neighbours… | rédigée, à aligner | 1re-c-anglais-community-celebrations (V) |
| 4 | Listening: Texts about taking part in communal work. | rédigée | 1re-c-anglais-listening-communal-work (V) |
| 5 | Grammar: Expressing purpose/result/obligation/preference, etc., let's/let's not… | rédigée, à aligner | 1re-c-anglais-purpose-result (V) |
| 6 | Vocabulary: Words and expressions related to taking part in communal work. | manquante |  |
| 7 | Reading: Texts about settling community disputes. | rédigée, à aligner | 1re-c-anglais-reading-disputes (V) |
| 8 | Grammar: Prepositions and prepositional phrases (place, time, manner, and direc… | rédigée, à aligner | 1re-c-anglais-prepositions (V) |
| 9 | Vocabulary: Words and expressions related to settling community disputes. | manquante |  |
| 10 | Grammar: Conditionals (1,2,3) | rédigée, à aligner | 1re-c-anglais-conditionals (V) |
| 11 | Vocabulary: Words and expressions related to taking part in recreational activi… | manquante |  |
| 12 | Writing: Compositions about taking part in recreational activities. | rédigée | 1re-c-anglais-writing-recreational-activities (V) |
| 13 | INTEGRATION ACTIVITIES, EVALUATION,REMEDIATION | non-leçon |  |
| 14 | Speaking: Exchanges information about buying and selling articles/foodstuff at … | manquante |  |
| 15 | Grammar: Polite requests/suggestions: let me+bare infintive, please/could you (… | rédigée, à aligner | 1re-c-anglais-polite-requests (V) |
| 16 | Vocabulary: Words and expressions related to buying and selling articles/foodst… | rédigée, à aligner | 1re-c-anglais-buying-selling (V) |
| 17 | Listening: Texts about requesting for services. | rédigée | 1re-c-anglais-listening-requesting-services (V) |
| 18 | Grammar: Determiners and quantifiers: some (of), any (of), much, all (of), both… | rédigée, à aligner | 1re-c-anglais-quantifiers (V) |
| 19 | Vocabulary: Words and expression requesting for services. | manquante |  |
| 20 | Reading: Texts on managing personal finances. | rédigée | 1re-c-anglais-reading-personal-finances (V) |
| 21 | Grammar: Adjectives as nouns: "So do I", "neither did he". | rédigée | 1re-c-anglais-so-neither (V) |
| 22 | Vocabulary: Words and expressions related to managing personal finances. | manquante |  |
| 23 | Grammar: Partitive articles, e.g. a bunch of …, a cup of. | rédigée | 1re-c-anglais-partitives (V) |
| 24 | Vocabulary: Words and expressions related to developing and sharing interest in… | manquante |  |
| 25 | Writing: Writes compositions about developing and sharing interests in a trade/… | rédigée | 1re-c-anglais-writing-trade-interest (V) |
| 26 | INTEGRATION ACTIVITIES, EVALUATION, REMEDIATION | non-leçon |  |
| 27 | Speaking: Exchanges information on visiting tourist sites. | rédigée | 1re-c-anglais-speaking-tourist-sites (V) |
| 28 | Grammar: Use to/didn’t, use to do/to be used to something + (gerunds). | manquante |  |
| 29 | Vocabulary: Words and expressions related to visiting tourist sites. | manquante |  |
| 30 | Listening: Texts on planting trees, gardening and protecting natural habitats. | rédigée | 1re-c-anglais-listening-planting-trees (V) |
| 31 | Grammar: Tag questions. | manquante |  |
| 32 | Vocabulary: Words and expressions related to planting trees, gardening and prot… | manquante |  |
| 33 | Reading: Texts about preventing communicable diseases. | rédigée | 1re-c-anglais-reading-communicable-diseases (V) |
| 34 | Grammar: Passive and active voices. | manquante |  |
| 35 | Vocabulary: Words and expressions related to preventing communicable diseases. | manquante |  |
| 36 | Grammar: Compound nouns and their plurals. | rédigée | 1re-c-anglais-compound-nouns (V) |
| 37 | Vocabulary: Words and expressions related to communicating with others on healt… | manquante |  |
| 38 | Writing: Writes compositions about communicating with others on health issues. | rédigée | 1re-c-anglais-writing-health-issues (V) |
| 39 | INTEGRATION ACTIVITIES, EVALUATION, REMEDIATION | non-leçon |  |
| 40 | Speaking: Exchanges information about developing a work culture and excellence … | rédigée | 1re-c-anglais-speaking-work-culture (V) |
| 41 | Grammar: Coordinating and surbordinating conjunctions (since, for, yet, althoug… | rédigée | 1re-c-anglais-conjunctions (V) |
| 42 | Vocabulary: Words and expressions related to developing a work culture and exce… | manquante |  |
| 43 | Listening: Texts about promoting individual civic responsibilities. | rédigée | 1re-c-anglais-listening-civic-responsibilities (V) |
| 44 | Grammar: Each/Each other/one another, etc. | rédigée | 1re-c-anglais-each-other (V) |
| 45 | Vocabulary: Words and expressions related to promoting individual civic respons… | manquante |  |
| 46 | Reading: Texts about exercising democracy and tolerance. | rédigée | 1re-c-anglais-reading-democracy-tolerance (V) |
| 47 | Grammar: Adverbs of negation (hardly, scarecly, never). | rédigée | 1re-c-anglais-negative-adverbs (V) |
| 48 | Vocabulary: Words and expressions related to exercising democracy and tolerance. | manquante |  |
| 49 | Grammar: Phrasal verbs. | manquante |  |
| 50 | Vocabulary: Words and expressions related to promoting basic freedoms. | manquante |  |
| 51 | Writing: Writes compositions on promoting basic freedoms. | rédigée | 1re-c-anglais-writing-basic-freedoms (V) |
| 52 | INTEGRATION ACTIVITIES, EVALUATION, REMEDIATION | non-leçon |  |
| 53 | Speaking: Exchanges information about exploiting verbal and nonverbal informati… | rédigée | 1re-c-anglais-speaking-verbal-nonverbal-media (V) |
| 54 | Grammar: Used for/in + verb+ing, used with + noun. | rédigée | 1re-c-anglais-used-for-with (V) |
| 55 | Vocabulary: Words and expressions related to exploiting verbal and nonverbal in… | manquante |  |
| 56 | Listening: Texts about using the new Information and Communication Technologies… | rédigée | 1re-c-anglais-listening-icts (V) |
| 57 | Grammar: 'How' questions. | rédigée | 1re-c-anglais-how-questions (V) |
| 58 | Vocabulary: Words and expressions related to the New Information and Communicat… | manquante |  |
| 59 | Grammar: Expressing preferences , use of punctuation. | rédigée | 1re-c-anglais-preferences-punctuation (V) |
| 60 | Vocabulary: Words and expressions related to handling/maintaining machines and … | manquante |  |
| 61 | Writing: Writes compositions about handling/maintaining machines and gadgets. | rédigée | 1re-c-anglais-writing-machines-gadgets (V) |
| 62 | Grammar: Review Direct and Indirect Speeches. | manquante |  |
| 63 | Writing: Review argumentative essay. | rédigée | 1re-c-anglais-writing-argumentative-essay-review (V) |
| 64 | Grammar: Review active and passive voices. | manquante |  |
| 65 | INTEGRATION ACTIVITIES, EVALUATION, REMEDIATION | non-leçon |  |

</details>

<details><summary>Mathématiques — 95 rédigées sur 95 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Équations et inéquations de degré deux dans ℝ | rédigée, à aligner | 1re-c-maths-r01 (V) |
| 2 | Systèmes d’équations à deux inconnues se ramenant à une équationdu second degré… | rédigée | 1re-c-maths-r02 (V) |
| 3 | Polynômes de degré 3 ; Zéro ou racine d’un polynôme ; Factorisation, divisibili… | rédigée, à aligner | 1re-c-maths-r03 (V) |
| 4 | Activités d'intégration | rédigée, à aligner | 1re-c-maths-r04 (V) |
| 5 | Signe d’un polynôme de degré 3 | rédigée, à aligner | 1re-c-maths-r05 (V) |
| 6 | Équations irrationnelles | rédigée, à aligner | 1re-c-maths-r06 (V) |
| 7 | Inéquations irrationnelles | rédigée, à aligner | 1re-c-maths-r07 (V) |
| 8 | Systèmes d’équations linéaires à deux inconnues. | rédigée, à aligner | 1re-c-maths-r08 (V) |
| 9 | Systèmes d’équations linéaires à trois inconnues | rédigée, à aligner | 1re-c-maths-r09 (V) |
| 10 | Droites et distance d’un point à une droite | rédigée, à aligner | 1re-c-maths-r10 (V) |
| 11 | Cercles | rédigée, à aligner | 1re-c-maths-r11 (V) |
| 12 | Activités d'intégration | rédigée, à aligner | 1re-c-maths-r12 (V) |
| 13 | Formules de transformation | rédigée | 1re-c-maths-r13 (V) |
| 14 | Équations et inéquations trigonométriques | rédigée | 1re-c-maths-r14 (V) |
| 15 | Droites et distance d’un point à une droite | rédigée, à aligner | 1re-c-maths-r15 (V) |
| 16 | Cercles | rédigée, à aligner | 1re-c-maths-r16 (V) |
| 17 | Activités d'intégration | rédigée, à aligner | 1re-c-maths-r17 (V) |
| 18 | Premiers outils dénombrement | rédigée | 1re-c-maths-r18 (V) |
| 19 | Les p-listes, arrangements et combinaisons : p- listes d’éléments d’un ensemble… | rédigée | 1re-c-maths-r19 (V) |
| 20 | Formules de transformation | rédigée, à aligner | 1re-c-maths-r20 (V) |
| 21 | Équations et inéquations trigonométriques | rédigée, à aligner | 1re-c-maths-r21 (V) |
| 22 | Barycentre | rédigée | 1re-c-maths-r22 (V) |
| 23 | Ligne de niveau - Arcs capables | rédigée, à aligner | 1re-c-maths-r23 (V) |
| 24 | Premiers outils dénombrement | rédigée | 1re-c-maths-r24 (V) |
| 25 | Les p-listes, arrangements et combinaisons : p- listes d’éléments d’un ensemble… | rédigée | 1re-c-maths-r25 (V) |
| 26 | Notion de fonctions et d’applications | rédigée, à aligner | 1re-c-maths-r26 (V) |
| 27 | Barycentre | rédigée, à aligner | 1re-c-maths-r27 (V) |
| 28 | Ligne de niveau - Arcs capables | rédigée, à aligner | 1re-c-maths-r28 (V) |
| 29 | Symétries et translations dans la construction des courbes | rédigée, à aligner | 1re-c-maths-r29 (V) |
| 30 | Notion de fonctions et d’applications | rédigée, à aligner | 1re-c-maths-r30 (V) |
| 31 | Activités d'intégration | rédigée, à aligner | 1re-c-maths-r31 (V) |
| 32 | limites | rédigée | 1re-c-maths-r32 (V) |
| 33 | Symétries et translations dans la construction des courbes | rédigée, à aligner | 1re-c-maths-r33 (V) |
| 34 | Continuité dérivée | rédigée, à aligner | 1re-c-maths-r34 (V) |
| 35 | limites | rédigée, à aligner | 1re-c-maths-r35 (V) |
| 36 | Nombre dérivé et fonction | rédigée | 1re-c-maths-r36 (V) |
| 37 | Continuité dérivée | rédigée, à aligner | 1re-c-maths-r37 (V) |
| 38 | Utilisation de la fonction dérivée | rédigée, à aligner | 1re-c-maths-r38 (V) |
| 39 | Nombre dérivé et fonction | rédigée, à aligner | 1re-c-maths-r39 (V) |
| 40 | Activités d'intégration | rédigée, à aligner | 1re-c-maths-r40 (V) |
| 41 | Composée de certaines isométries du plan | rédigée, à aligner | 1re-c-maths-r41 (V) |
| 42 | Homothéties et composition avec les rotations, translations et réflexions | rédigée, à aligner | 1re-c-maths-r42 (V) |
| 43 | Utilisation de la fonction dérivée | rédigée, à aligner | 1re-c-maths-r43 (V) |
| 44 | Transformation du plan et étude analytique | rédigée, à aligner | 1re-c-maths-r44 (V) |
| 45 | Composée de certaines isométries du plan | rédigée, à aligner | 1re-c-maths-r45 (V) |
| 46 | Homothéties et composition avec les rotations, translations et réflexions | rédigée, à aligner | 1re-c-maths-r46 (V) |
| 47 | Représentation des fonctions polynômes | rédigée, à aligner | 1re-c-maths-r47 (V) |
| 48 | Transformation du plan et étude analytique | rédigée, à aligner | 1re-c-maths-r48 (V) |
| 49 | Représentation des fonctions rationnelles (4) | rédigée, à aligner | 1re-c-maths-r49 (V) |
| 50 | Représentation des fonctions polynômes | rédigée, à aligner | 1re-c-maths-r50 (V) |
| 51 | Espaces et sous espaces vectoriels | rédigée, à aligner | 1re-c-maths-r51 (V) |
| 52 | Applications linéaires | rédigée, à aligner | 1re-c-maths-r52 (V) |
| 53 | Représentation des fonctions rationnelles (4) | rédigée, à aligner | 1re-c-maths-r53 (V) |
| 54 | Leçon : 30 Matrices et applications linéaires | rédigée, à aligner | 1re-c-maths-r54 (V) |
| 55 | Espaces et sous espaces vectoriels | rédigée, à aligner | 1re-c-maths-r55 (V) |
| 56 | Applications linéaires | rédigée, à aligner | 1re-c-maths-r56 (V) |
| 57 | Activités d'intégration | rédigée, à aligner | 1re-c-maths-r57 (V) |
| 58 | Généralités sur les suites numériques | rédigée, à aligner | 1re-c-maths-r58 (V) |
| 59 | Leçon : 30 Matrices et applications linéaires | rédigée, à aligner | 1re-c-maths-r59 (V) |
| 60 | Suites arithmétiques et suites géométriques | rédigée | 1re-c-maths-r60 (V) |
| 61 | Généralités sur les suites numériques | rédigée, à aligner | 1re-c-maths-r61 (V) |
| 62 | Caractéristiques de positions et de dispersions | rédigée, à aligner | 1re-c-maths-r62 (V) |
| 63 | Regroupement en classe : représentation graphique | rédigée, à aligner | 1re-c-maths-r63 (V) |
| 64 | Suites arithmétiques et suites géométriques | rédigée, à aligner | 1re-c-maths-r64 (V) |
| 65 | Droites orthogonales | rédigée, à aligner | 1re-c-maths-r65 (V) |
| 66 | Plans orthogonaux | rédigée, à aligner | 1re-c-maths-r66 (V) |
| 67 | Droites et plans orthogonaux | rédigée, à aligner | 1re-c-maths-r67 (V) |
| 68 | Caractéristiques de positions et de dispersions | rédigée, à aligner | 1re-c-maths-r68 (V) |
| 69 | Regroupement en classe : représentation graphique | rédigée, à aligner | 1re-c-maths-r69 (V) |
| 70 | Activités d'intégration | rédigée, à aligner | 1re-c-maths-r70 (V) |
| 71 | Présentation du concept de graphe Leçon 39 : Nombre d’arêtes et somme des degré… | rédigée, à aligner | 1re-c-maths-r71 (V) |
| 72 | Nombre d’arêtes et somme des degrés d’un graphe | rédigée, à aligner | 1re-c-maths-r72 (V) |
| 73 | Droites orthogonales | rédigée, à aligner | 1re-c-maths-r73 (V) |
| 74 | Plans orthogonaux | rédigée, à aligner | 1re-c-maths-r74 (V) |
| 75 | Droites et plans orthogonaux | rédigée, à aligner | 1re-c-maths-r75 (V) |
| 76 | Repères de l’espace | rédigée, à aligner | 1re-c-maths-r76 (V) |
| 77 | Représentations paramétriques et cartésiennes des droites et des plans | rédigée, à aligner | 1re-c-maths-r77 (V) |
| 78 | Présentation du concept de graphe Leçon 39 : Nombre d’arêtes et somme des degré… | rédigée, à aligner | 1re-c-maths-r78 (V) |
| 79 | Positions relatives de deux droites, de deux plans, d’une droite et d’un plan | rédigée, à aligner | 1re-c-maths-r79 (V) |
| 80 | Distance d’un point à une droite ou à un plan | rédigée, à aligner | 1re-c-maths-r80 (V) |
| 81 | Repères de l’espace | rédigée, à aligner | 1re-c-maths-r81 (V) |
| 82 | Représentations paramétriques et cartésiennes des droites et des plans | rédigée, à aligner | 1re-c-maths-r82 (V) |
| 83 | Activités d'intégration | rédigée, à aligner | 1re-c-maths-r83 (V) |
| 84 | Équations cartésiennes d’une sphère | rédigée, à aligner | 1re-c-maths-r84 (V) |
| 85 | Intersection d’une sphère et d’un plan | rédigée, à aligner | 1re-c-maths-r85 (V) |
| 86 | Positions relatives de deux droites, de deux plans, d’une droite et d’un plan | rédigée, à aligner | 1re-c-maths-r86 (V) |
| 87 | Distance d’un point à une droite ou à un plan | rédigée, à aligner | 1re-c-maths-r87 (V) |
| 88 | Ensemble des points M tels que Mes(AMG) = a ; a pris dans [0;pi] ) ⃗⃗⃗ | rédigée, à aligner | 1re-c-maths-r88 (V) |
| 89 | Ensemble des points M tels que Mes(MA,MB) = a + 2kpi | rédigée, à aligner | 1re-c-maths-r89 (V) |
| 90 | Ensemble des points M tels que Mes(MA,MB) = a + kpi ⃗⃗ | rédigée, à aligner | 1re-c-maths-r90 (V) |
| 91 | Équations cartésiennes d’une sphère | rédigée, à aligner | 1re-c-maths-r91 (V) |
| 92 | Intersection d’une sphère et d’un plan | rédigée, à aligner | 1re-c-maths-r92 (V) |
| 93 | Ensemble des points M tels que Mes(AMG) = a ; a pris dans [0;pi] ) ⃗⃗⃗ | rédigée, à aligner | 1re-c-maths-r93 (V) |
| 94 | Ensemble des points M tels que Mes(MA,MB) = a + kpi ⃗⃗ | rédigée, à aligner | 1re-c-maths-r94 (V) |
| 95 | Nombre d’arêtes et somme des degrés d’un graphe | rédigée, à aligner | 1re-c-maths-r95 (V) |

</details>

<details><summary>Physique — 24 rédigées sur 24 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | -Mesures des grandeurs physiques et chimiques du programme d’étude - Notion d’i… | rédigée, à aligner | 1re-c-physique-r01 (V) |
| 2 | -Notion de modèle -Exemples de modèles utilisés en sciences physiques | rédigée, à aligner | 1re-c-physique-r02 (V) |
| 3 | -Travail d’une force constante - Travail de la tension d’un ressort à réponse l… | rédigée | 1re-c-physique-r03 (V) |
| 4 | -Puissance d’une force constante - Puissance d’un couple de force de moment con… | rédigée | 1re-c-physique-r04 (V) |
| 5 | -Notion d’énergie cinétique -Théorème de l’énergie cinétique | rédigée | 1re-c-physique-r05 (V) |
| 6 | Notion d’énergie potentielle | rédigée | 1re-c-physique-r06 (V) |
| 7 | -Notion d’énergie mécanique -Conservation de l’énergie mécanique | rédigée | 1re-c-physique-r07 (V) |
| 8 | - Notion de chaleur - Mode de propagation de la chaleur | rédigée | 1re-c-physique-r08 (V) |
| 9 | - Calorimètre - Mesure de la quantité de chaleur | rédigée | 1re-c-physique-r09 (V) |
| 10 | -Notion de lentille mince -Caractéristiques d’une lentille mince -Distance foca… | rédigée, à aligner | 1re-c-physique-r10 (V) |
| 11 | -Construction de l’image de l’objet à travers les lentilles minces -Relation de… | rédigée | 1re-c-physique-r11 (V) |
| 12 | -L’œil humain L’œil réduit -Défauts d’accommodation de l’œil | rédigée | 1re-c-physique-r12 (V) |
| 13 | -La loupe -Description - Principe de fonctionnement | rédigée | 1re-c-physique-r13 (V) |
| 14 | -Description - Principe de fonctionnement | rédigée, à aligner | 1re-c-physique-r14 (V) |
| 15 | -Puissance - Grossissement | rédigée, à aligner | 1re-c-physique-r15 (V) |
| 16 | -Spectre d’absorption et émission -Spectre de la lumière blanche - Domaine des … | rédigée, à aligner | 1re-c-physique-r16 (V) |
| 17 | -Emission, absorption, diffusion -Energie d’un photon. | rédigée | 1re-c-physique-r17 (V) |
| 18 | -Définition et schéma normalisé d’un générateur - Caractéristiques des dipôles … | rédigée | 1re-c-physique-r18 (V) |
| 19 | normalisé d’un récepteur - Caractéristiques des dipôles récepteur | rédigée | 1re-c-physique-r19 (V) |
| 20 | Exploitation de la caractéristique d’un résistor -Exploitation de la caractéris… | rédigée | 1re-c-physique-r20 (V) |
| 21 | -Le champ magnétique - Le flux magnétique | rédigée | 1re-c-physique-r21 (V) |
| 22 | -Induction électromagnétique -Phénomène d’auto-induction | rédigée | 1re-c-physique-r22 (V) |
| 23 | - Dispositif pouvant produire un courant alternatif -Principe de fonctionnement… | rédigée | 1re-c-physique-r23 (V) |
| 24 | -Bilan énergétique et rendement d’un générateur Bilan énergétique et rendement … | rédigée | 1re-c-physique-r24 (V) |

</details>

<details><summary>Chimie — 18 rédigées sur 18 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Structure des alcanes et nomenclature | rédigée | 1re-c-chimie-r01 (V) |
| 2 | Propriétés des alcanes -Préparation du méthane | rédigée | 1re-c-chimie-r02 (V) |
| 3 | Structure des alcènes et des alcynes et nomenclature | rédigée | 1re-c-chimie-r03 (V) |
| 4 | Propriétés des alcènes et alcynes - Préparation de l’acétylène au laboratoire | rédigée | 1re-c-chimie-r04 (V) |
| 5 | Généralités | rédigée | 1re-c-chimie-r05 (V) |
| 6 | Propriétés physiques et Test d’identification des aldéhydes et cétones | rédigée | 1re-c-chimie-r06 (V) |
| 7 | Généralités | rédigée | 1re-c-chimie-r07 (V) |
| 8 | Propriétés chimiques | rédigée | 1re-c-chimie-r08 (V) |
| 9 | Action d'un acide sur un métal, Réaction métal - ion métallique et Concepts clé… | rédigée, à aligner | 1re-c-chimie-r09 (V) |
| 10 | Notion de couple oxydant - réducteur | rédigée | 1re-c-chimie-r10 (V) |
| 11 | Classification électrochimique | rédigée, à aligner | 1re-c-chimie-r11 (V) |
| 12 | La pile Daniell (Caractéristiques, notation conventionnelle et schéma) | rédigée | 1re-c-chimie-r12 (V) |
| 13 | La pile Daniell (classifications et potentiels) | rédigée | 1re-c-chimie-r13 (V) |
| 14 | Étude des couples autres que les couples ion métallique/métal | rédigée, à aligner | 1re-c-chimie-r14 (V) |
| 15 | Dosages d'oxydoréduction | rédigée | 1re-c-chimie-r15 (V) |
| 16 | Électrolyse, Corrosion et protection des métaux | rédigée | 1re-c-chimie-r16 (V) |
| 17 | Notion de nombre d'oxydation | rédigée, à aligner | 1re-c-chimie-r17 (V) |
| 18 | Utilisation de nombre d'oxydation | rédigée, à aligner | 1re-c-chimie-r18 (V) |

</details>

<details><summary>SVT — 84 rédigées sur 84 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact, présentation générale du programme, évaluation diagnostique. | rédigée, à aligner | 1re-c-svt-r01 (V) |
| 2 | Séance 1 : Rappels sur les rôles des aliments et de la digestion | rédigée, à aligner | 1re-c-svt-r02 (V) |
| 3 | Séance 2 : Rappel sur les rôles de l’absorption intestinale et de la circulatio… | rédigée, à aligner | 1re-c-svt-r03 (V) |
| 4 | Séance 3 : La respiration cellulaire : Les étapes de la dégradation du métaboli… | rédigée, à aligner | 1re-c-svt-r04 (V) |
| 5 | Séance 4 : La respiration cellulaire : Rôle des transporteurs et rendement éner… | rédigée, à aligner | 1re-c-svt-r05 (V) |
| 6 | Séance 5 : Quelques exemples de fermentation | rédigée, à aligner | 1re-c-svt-r06 (V) |
| 7 | Séance 6 : comparaison respiration- fermentation | rédigée, à aligner | 1re-c-svt-r07 (V) |
| 8 | Séance 7 : apprentissage de l’intégration | rédigée, à aligner | 1re-c-svt-r08 (V) |
| 9 | Séance 8 : Evaluation de la dépense énergétique chez l’Homme | rédigée | 1re-c-svt-r09 (V) |
| 10 | Séance 9 : les facteurs de variation de la dépense énergétique et le métabolism… | rédigée, à aligner | 1re-c-svt-r10 (V) |
| 11 | Séance 10 : Apports énergétiques des repas | rédigée | 1re-c-svt-r11 (V) |
| 12 | Séance 11 : Crise cardiaque et accident vasculaire cérébral (AVC) | rédigée, à aligner | 1re-c-svt-r12 (V) |
| 13 | Séance 12 : Les moyens de lutte contre l’AVC et la crise cardiaque | rédigée, à aligner | 1re-c-svt-r13 (V) |
| 14 | Séance 13 : Apprentissage de l’intégration | rédigée, à aligner | 1re-c-svt-r14 (V) |
| 15 | Séance 14 : Le soi et le non-soi | rédigée, à aligner | 1re-c-svt-r15 (V) |
| 16 | Séance 15 : Les principales cellules immunitaires | rédigée, à aligner | 1re-c-svt-r16 (V) |
| 17 | Séance 16 : La contamination par le VIH (différentes voies, dépistage du VIH) e… | rédigée, à aligner | 1re-c-svt-r17 (V) |
| 18 | Séance 17 : Les différentes phases de la maladie | rédigée, à aligner | 1re-c-svt-r18 (V) |
| 19 | Séance 18 : La prévention et le traitement | rédigée, à aligner | 1re-c-svt-r19 (V) |
| 20 | Séance 19 : Les causes et les conséquences (IVG, alcoolisme, toxicomanie, mutil… | rédigée, à aligner | 1re-c-svt-r20 (V) |
| 21 | Séance 20 : les moyens de lutte | rédigée, à aligner | 1re-c-svt-r21 (V) |
| 22 | Séance 21 : Les différents groupes d’aliments simples et leurs rôles, L’aliment… | rédigée, à aligner | 1re-c-svt-r22 (V) |
| 23 | Séance 22 : apprentissage de l’intégration | rédigée, à aligner | 1re-c-svt-r23 (V) |
| 24 | Séance 23 : Les mouvements atmosphériques | rédigée, à aligner | 1re-c-svt-r24 (V) |
| 25 | Séance 24 : Les mouvements océaniques | rédigée, à aligner | 1re-c-svt-r25 (V) |
| 26 | Séance 25 : Altération et érosion des roches | rédigée, à aligner | 1re-c-svt-r26 (V) |
| 27 | Séance 26 : Transport des produits d’altération et d’érosion | rédigée, à aligner | 1re-c-svt-r27 (V) |
| 28 | Séance 27 : Sédimentation et diagénèse | rédigée, à aligner | 1re-c-svt-r28 (V) |
| 29 | Séance 28 : Les roches sédimentaires et leur importance géologique ; Les moyens… | rédigée, à aligner | 1re-c-svt-r29 (V) |
| 30 | Séance 25 : Apprentissage de l’intégration | rédigée, à aligner | 1re-c-svt-r30 (V) |
| 31 | Séance 30 : La propagation des ondes sismiques | rédigée, à aligner | 1re-c-svt-r31 (V) |
| 32 | Séance 31 : Les enveloppes internes du globe terrestre | rédigée, à aligner | 1re-c-svt-r32 (V) |
| 33 | Séance 32 : Les propriétés physicochimiques des différentes enveloppes du globe… | rédigée, à aligner | 1re-c-svt-r33 (V) |
| 34 | Séance 33 : Origine de l’énergie interne du globe terrestre et sa dissipation | rédigée, à aligner | 1re-c-svt-r34 (V) |
| 35 | Séance 34 : Apprentissage de l’intégration | rédigée, à aligner | 1re-c-svt-r35 (V) |
| 36 | Séance 35 : La dérive des continents : les preuves de la dérive des continents | rédigée, à aligner | 1re-c-svt-r36 (V) |
| 37 | Séance 36 : La plaque lithosphérique | rédigée, à aligner | 1re-c-svt-r37 (V) |
| 38 | Séance 37 : Les mouvements des plaques | rédigée, à aligner | 1re-c-svt-r38 (V) |
| 39 | Séance 37 : La dissipation de l’énergie des écosystèmes | rédigée, à aligner | 1re-c-svt-r39 (V) |
| 40 | Séance 38 : Les modifications du réservoir de carbone, le cycle du carbone et l… | rédigée, à aligner | 1re-c-svt-r40 (V) |
| 41 | Séance 39 : apprentissage de l’intégration | rédigée, à aligner | 1re-c-svt-r41 (V) |
| 42 | Séance 40 : L’effet de serre (définition et importance) et ses conséquences | rédigée, à aligner | 1re-c-svt-r42 (V) |
| 43 | Séance 41 : Rôle de la couche d’ozone | rédigée, à aligner | 1re-c-svt-r43 (V) |
| 44 | Séance 42 : Les moyens de lutte contre le réchauffement climatique | rédigée, à aligner | 1re-c-svt-r44 (V) |
| 45 | Séance 43 : Définition et applications de la biotechnologie | rédigée, à aligner | 1re-c-svt-r45 (V) |
| 46 | Séance 44 : apprentissage de l’intégration | rédigée, à aligner | 1re-c-svt-r46 (V) |
| 47 | Séance 8 : Evaluation de la dépense énergétique chez l’Homme | rédigée, à aligner | 1re-c-svt-r47 (V) |
| 48 | Séance 9 : les facteurs de variation de la dépense énergétique et le métabolism… | rédigée, à aligner | 1re-c-svt-r48 (V) |
| 49 | Séance 10 : Apports énergétiques des repas | rédigée, à aligner | 1re-c-svt-r49 (V) |
| 50 | Séance 11 : Crise cardiaque et accident vasculaire cérébral (AVC) | rédigée, à aligner | 1re-c-svt-r50 (V) |
| 51 | Séance 12 : Les moyens de lutte contre l’AVC et la crise cardiaque | rédigée, à aligner | 1re-c-svt-r51 (V) |
| 52 | Séance 13 : Apprentissage de l’intégration | rédigée, à aligner | 1re-c-svt-r52 (V) |
| 53 | Séance 14 : Le soi et le non-soi | rédigée, à aligner | 1re-c-svt-r53 (V) |
| 54 | Séance 15 : Les principales cellules immunitaires | rédigée, à aligner | 1re-c-svt-r54 (V) |
| 55 | Séance 16 : La contamination par le VIH (différentes voies, dépistage du VIH) e… | rédigée, à aligner | 1re-c-svt-r55 (V) |
| 56 | Séance 17 : Les différentes phases de la maladie | rédigée, à aligner | 1re-c-svt-r56 (V) |
| 57 | Séance 18 : La prévention et le traitement | rédigée, à aligner | 1re-c-svt-r57 (V) |
| 58 | Séance 21 : Les différents groupes d’aliments simples et leurs rôles, L’aliment… | rédigée, à aligner | 1re-c-svt-r58 (V) |
| 59 | Séance 22 : apprentissage de l’intégration | rédigée, à aligner | 1re-c-svt-r59 (V) |
| 60 | Séance 19 : Les causes et les conséquences (IVG, alcoolisme, toxicomanie, mutil… | rédigée, à aligner | 1re-c-svt-r60 (V) |
| 61 | Séance 20 : les moyens de lutte | rédigée, à aligner | 1re-c-svt-r61 (V) |
| 62 | Séance 23 : Les mouvements atmosphériques | rédigée, à aligner | 1re-c-svt-r62 (V) |
| 63 | Séance 24 : Les mouvements océaniques | rédigée, à aligner | 1re-c-svt-r63 (V) |
| 64 | Séance 25 : Altération et érosion des roches | rédigée, à aligner | 1re-c-svt-r64 (V) |
| 65 | Séance 26 : Transport des produits d’altération et d’érosion | rédigée, à aligner | 1re-c-svt-r65 (V) |
| 66 | Séance 27 : Sédimentation et diagénèse | rédigée, à aligner | 1re-c-svt-r66 (V) |
| 67 | Séance 28 : Les roches sédimentaires et leur importance géologique ; Les moyens… | rédigée, à aligner | 1re-c-svt-r67 (V) |
| 68 | Séance 25 : Apprentissage de l’intégration | rédigée, à aligner | 1re-c-svt-r68 (V) |
| 69 | Séance 30 : La propagation des ondes sismiques | rédigée, à aligner | 1re-c-svt-r69 (V) |
| 70 | Séance 31 : Les enveloppes internes du globe terrestre | rédigée, à aligner | 1re-c-svt-r70 (V) |
| 71 | Séance 32 : Les propriétés physicochimiques des différentes enveloppes du globe… | rédigée, à aligner | 1re-c-svt-r71 (V) |
| 72 | Séance 33 : Origine de l’énergie interne du globe terrestre et sa dissipation | rédigée, à aligner | 1re-c-svt-r72 (V) |
| 73 | Séance 34 : Apprentissage de l’intégration | rédigée, à aligner | 1re-c-svt-r73 (V) |
| 74 | Séance 35 : La dérive des continents : les preuves de la dérive des continents | rédigée, à aligner | 1re-c-svt-r74 (V) |
| 75 | Séance 36 : La plaque lithosphérique | rédigée, à aligner | 1re-c-svt-r75 (V) |
| 76 | Séance 37 : Les mouvements des plaques | rédigée, à aligner | 1re-c-svt-r76 (V) |
| 77 | Séance 37 : La dissipation de l’énergie des écosystèmes | rédigée, à aligner | 1re-c-svt-r77 (V) |
| 78 | Séance 38 : Les modifications du réservoir de carbone, le cycle du carbone et l… | rédigée, à aligner | 1re-c-svt-r78 (V) |
| 79 | Séance 39 : apprentissage de l’intégration | rédigée, à aligner | 1re-c-svt-r79 (V) |
| 80 | Séance 40 : L’effet de serre (définition et importance) et ses conséquences | rédigée, à aligner | 1re-c-svt-r80 (V) |
| 81 | Séance 41 : Rôle de la couche d’ozone | rédigée, à aligner | 1re-c-svt-r81 (V) |
| 82 | Séance 42 : Les moyens de lutte contre le réchauffement climatique | rédigée, à aligner | 1re-c-svt-r82 (V) |
| 83 | Séance 43 : Définition et applications de la biotechnologie | rédigée, à aligner | 1re-c-svt-r83 (V) |
| 84 | Séance 44 : apprentissage de l’intégration | rédigée, à aligner | 1re-c-svt-r84 (V) |

</details>

<details><summary>Histoire — 26 rédigées sur 26 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | L’Europe de la renaissance | rédigée, à aligner | 1re-c-histoire-renaissance (V) |
| 2 | L’industrialisation de l’Europe | rédigée, à aligner | 1re-c-histoire-industrialisation (V) |
| 3 | Les fondements de l’impérialisme européen | rédigée, à aligner | 1re-c-histoire-imperialisme (V) |
| 4 | Dossier 1 : La deuxième conférence de Berlin | rédigée, à aligner | 1re-c-histoire-deuxieme-conference-berlin (V) |
| 5 | Les conquêtes françaises | rédigée, à aligner | 1re-c-histoire-conquetes-francaises (V) |
| 6 | Les conquêtes anglaises | rédigée, à aligner | 1re-c-histoire-conquetes-anglaises (V) |
| 7 | Les conquêtes des autres puissances | rédigée, à aligner | 1re-c-histoire-conquetes-autres-puissances (V) |
| 8 | Les réactions africaines face aux agressions européennes : résistances et colla… | rédigée, à aligner | 1re-c-histoire-reactions-africaines (V) |
| 9 | L’exploitation économique des colonies | rédigée, à aligner | 1re-c-histoire-exploitation-colonies (V) |
| 10 | La Chine : des traités inégaux à l’éveil du nationalisme | rédigée, à aligner | 1re-c-histoire-chine-traites (V) |
| 11 | L’impérialisme européen en Inde et en Indochine | rédigée, à aligner | 1re-c-histoire-inde-indochine (V) |
| 12 | La Première Guerre mondiale | rédigée, à aligner | 1re-c-histoire-premiere-guerre (V) |
| 13 | Dossier 2 : L’Afrique dans la Première Guerre mondiale | rédigée, à aligner | 1re-c-histoire-afrique-premiere-guerre (V) |
| 14 | Le règlement de la Première Guerre mondiale | rédigée, à aligner | 1re-c-histoire-reglement-premiere-guerre (V) |
| 15 | La crise économique de 1929 | rédigée, à aligner | 1re-c-histoire-crise-1929 (V) |
| 16 | Dossier 3 : La résolution de la crise économique de 1929 | rédigée, à aligner | 1re-c-histoire-resolution-crise-1929 (V) |
| 17 | Les mouvements migratoires des peuples | rédigée, à aligner | 1re-c-histoire-migrations-peuples (V) |
| 18 | La constitution des premières entités politiques | rédigée, à aligner | 1re-c-histoire-premieres-entites-politiques (V) |
| 19 | TD1 : L’organisation d’une chefferie de la localité où se trouve l’établissement | rédigée, à aligner | 1re-c-histoire-td-chefferie (V) |
| 20 | TD2 : Le patrimoine culturel du terroir de l’apprenant | rédigée, à aligner | 1re-c-histoire-td-patrimoine (V) |
| 21 | Le Cameroun au centre des intérêts européens | rédigée, à aligner | 1re-c-histoire-cameroun-interets-europeens (V) |
| 22 | La constitution de l’entité territoriale « Cameroun » au XIXe siècle | rédigée, à aligner | 1re-c-histoire-entite-territoriale-cameroun (V) |
| 23 | Les Camerounais face à une administration étrangère | rédigée, à aligner | 1re-c-histoire-face-administration-etrangere (V) |
| 24 | La partition du Cameroun : une conséquence de la Première Guerre mondiale | rédigée, à aligner | 1re-c-histoire-partition-cameroun (V) |
| 25 | La vie des Camerounais dans le territoire sous administration française | rédigée, à aligner | 1re-c-histoire-vie-administration-francaise (V) |
| 26 | La vie des Camerounais dans le territoire sous administration anglaise | rédigée, à aligner | 1re-c-histoire-vie-administration-anglaise (V) |

</details>

<details><summary>ECM — 18 rédigées sur 18 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Les droits de l’homme | rédigée, à aligner | 1re-c-ecm-r01 (V) |
| 2 | Les institutions de protection des droits de l’homme | rédigée, à aligner | 1re-c-ecm-r02 (V) |
| 3 | TD1 : Etude d’une structure locale de promotion des droits de l’homme. | rédigée, à aligner | 1re-c-ecm-r03 (V) |
| 4 | Le concept d’intégrité morale | rédigée, à aligner | 1re-c-ecm-r04 (V) |
| 5 | Les institutions de promotion et de préservation de l’intégrité morale au Camer… | rédigée, à aligner | 1re-c-ecm-r05 (V) |
| 6 | TD2 : l’intégrité morale en milieu scolaire | rédigée, à aligner | 1re-c-ecm-r06 (V) |
| 7 | Les médias et leur impact sur l’opinion publique | rédigée, à aligner | 1re-c-ecm-r07 (V) |
| 8 | La protection de l’opinion publique au Cameroun | rédigée, à aligner | 1re-c-ecm-r08 (V) |
| 9 | TD3 : La publicité dans les médias | rédigée, à aligner | 1re-c-ecm-r09 (V) |
| 10 | Les atteintes à l’intégrité physique, morale, et au patrimoine | rédigée, à aligner | 1re-c-ecm-r10 (V) |
| 11 | L’Extrémisme violent | rédigée, à aligner | 1re-c-ecm-r11 (V) |
| 12 | La notion de paix | rédigée, à aligner | 1re-c-ecm-r12 (V) |
| 13 | TD4 : Les symboles de la paix au Cameroun (enquêtes) | rédigée, à aligner | 1re-c-ecm-r13 (V) |
| 14 | Les stratégies de promotion de la paix | rédigée, à aligner | 1re-c-ecm-r14 (V) |
| 15 | Le règlement pacifique des différends | rédigée, à aligner | 1re-c-ecm-r15 (V) |
| 16 | Dossier 2 : La lutte contre l’extrémisme violent et l’extrémisme au Cameroun | rédigée, à aligner | 1re-c-ecm-r16 (V) |
| 17 | L’importance du vivre ensemble au Cameroun | rédigée, à aligner | 1re-c-ecm-r17 (V) |
| 18 | Dossier3 : La commission nationale pour la promotion du bilinguisme et du multi… | rédigée, à aligner | 1re-c-ecm-r18 (V) |

</details>

<details><summary>Philosophie — 22 rédigées sur 22 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Définitions de la Philosophie | rédigée, à aligner | 1re-c-philo-definitions (V) |
| 2 | Origine et objet de la Philosophie | rédigée, à aligner | 1re-c-philo-origine-objet (V) |
| 3 | La méthode de la Philosophie | rédigée, à aligner | 1re-c-philo-methode (V) |
| 4 | Importance de la Philosophie | rédigée, à aligner | 1re-c-philo-importance (V) |
| 5 | Rapport entre la Philosophie et la Science | rédigée, à aligner | 1re-c-philo-science (V) |
| 6 | La Philosophie de la période pharaonique | rédigée, à aligner | 1re-c-philo-pharaonique (V) |
| 7 | Les présocratiques : Héraclite et Parménide | rédigée, à aligner | 1re-c-philo-presocratiques (V) |
| 8 | Socrate et Platon | rédigée, à aligner | 1re-c-philo-socrate-platon (V) |
| 9 | Définition | rédigée | 1re-c-philo-definir-logique (V) |
| 10 | Importance de la logique | rédigée, à aligner | 1re-c-philo-logique (V) |
| 11 | Le concept, | rédigée | 1re-c-philo-concept (V) |
| 12 | Le jugement | rédigée, à aligner | 1re-c-philo-jugement (V) |
| 13 | Le raisonnement | rédigée, à aligner | 1re-c-philo-raisonnement (V) |
| 14 | les principes logiques de la pensée | rédigée | 1re-c-philo-principes-logiques (V) |
| 15 | Généralités | rédigée | 1re-c-philo-dissertation (V) |
| 16 | Introduction | rédigée | 1re-c-philo-introduction (V) |
| 17 | Thèse | rédigée | 1re-c-philo-these (V) |
| 18 | Antithèse | rédigée | 1re-c-philo-antithese (V) |
| 19 | Synthèse et conclusion | rédigée | 1re-c-philo-synthese-conclusion (V) |
| 20 | Généralités | rédigée | 1re-c-philo-exercice-texte (V) |
| 21 | Réponses aux questions | rédigée | 1re-c-philo-reponses-questions (V) |
| 22 | Essai personnel | rédigée | 1re-c-philo-essai-personnel (V) |

</details>

<details><summary>Informatique — 41 rédigées sur 41 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | L'IA dans les métiers et les filières professionnelles | rédigée, à aligner | 1re-c-info-r01 (V) |
| 2 | Réalisation d’un projet scolaire assisté par l'IA | rédigée, à aligner | 1re-c-info-r02 (V) |
| 3 | Cadre juridique et protection des données face à l'IA | rédigée, à aligner | 1re-c-info-r03 (V) |
| 4 | Biais algorithmiques et équité de l'IA | rédigée, à aligner | 1re-c-info-r04 (V) |
| 5 | Ecriture des algorithmes simples | rédigée, à aligner | 1re-c-info-r05 (V) |
| 6 | Structures itératives | rédigée, à aligner | 1re-c-info-r06 (V) |
| 7 | Structures de données | rédigée, à aligner | 1re-c-info-r07 (V) |
| 8 | Operations sur les tableaux | rédigée, à aligner | 1re-c-info-r08 (V) |
| 9 | Exécution d’un algorithme utilisant les tableaux | rédigée, à aligner | 1re-c-info-r09 (V) |
| 10 | Fonctions et procédures | rédigée, à aligner | 1re-c-info-r10 (V) |
| 11 | Modes de passage des paramètres d’un sous algorithme | rédigée, à aligner | 1re-c-info-r11 (V) |
| 12 | Exécution d’un algorithme intégrant les fonctions et les procédures | rédigée, à aligner | 1re-c-info-r12 (V) |
| 13 | Installation d’un compilateur | rédigée, à aligner | 1re-c-info-r13 (V) |
| 14 | Notion de bibliothèque et de fonctions d’entrée/sortie | rédigée, à aligner | 1re-c-info-r14 (V) |
| 15 | Structures itératives | rédigée, à aligner | 1re-c-info-r15 (V) |
| 16 | Insertion des tableaux et des fichiers multimédias dans une page web | rédigée, à aligner | 1re-c-info-r16 (V) |
| 17 | Création des formulaires | rédigée, à aligner | 1re-c-info-r17 (V) |
| 18 | Mise en forme d’une page web avec le css | rédigée, à aligner | 1re-c-info-r18 (V) |
| 19 | Organisation des dossiers d’un site web | rédigée, à aligner | 1re-c-info-r19 (V) |
| 20 | Introduction au JavaScript | rédigée, à aligner | 1re-c-info-r20 (V) |
| 21 | Variables et Instructions d’entrée/sortie en JavaScript | rédigée, à aligner | 1re-c-info-r21 (V) |
| 22 | Opérations de base en JavaScript | rédigée, à aligner | 1re-c-info-r22 (V) |
| 23 | Traduction des algorithmes en JavaScript | rédigée, à aligner | 1re-c-info-r23 (V) |
| 24 | Fonctions et évènements en JS | rédigée, à aligner | 1re-c-info-r24 (V) |
| 25 | Programmation d’un convertisseur | rédigée, à aligner | 1re-c-info-r25 (V) |
| 26 | Besoins matériels pour l’installation d’un SE | rédigée, à aligner | 1re-c-info-r26 (V) |
| 27 | Installation d’un SE | rédigée, à aligner | 1re-c-info-r27 (V) |
| 28 | Configuration d’un SE | rédigée, à aligner | 1re-c-info-r28 (V) |
| 29 | Introduction à l’invite de commandes | rédigée, à aligner | 1re-c-info-r29 (V) |
| 30 | Utilisation de l’invite de commandes | rédigée, à aligner | 1re-c-info-r30 (V) |
| 31 | Concepts fondamentaux de la sécurité Informatique | rédigée, à aligner | 1re-c-info-r31 (V) |
| 32 | Introduction à la cybercriminalité et la cybersécurité | rédigée, à aligner | 1re-c-info-r32 (V) |
| 33 | Techniques de protection des données | rédigée, à aligner | 1re-c-info-r33 (V) |
| 34 | Notions sur les images numériques | rédigée, à aligner | 1re-c-info-r34 (V) |
| 35 | Calcul de la résolution et de la taille des fichiers multimédias | rédigée, à aligner | 1re-c-info-r35 (V) |
| 36 | Notion d’entreprise | rédigée, à aligner | 1re-c-info-r36 (V) |
| 37 | Introduction au SI (1) | rédigée, à aligner | 1re-c-info-r37 (V) |
| 38 | Introduction au SI (2) | rédigée, à aligner | 1re-c-info-r38 (V) |
| 39 | Notion de base de données | rédigée, à aligner | 1re-c-info-r39 (V) |
| 40 | Notion de table | rédigée, à aligner | 1re-c-info-r40 (V) |
| 41 | Notion de SGBD | rédigée, à aligner | 1re-c-info-r41 (V) |

</details>

<details><summary>Travail manuel — 0 rédigées sur 73 rangs, 70 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Introduction à l’activité sculpturale et définition des concepts | manquante |  |
| 3 | Généralités sur les Arts plastiques : vocabulaire spécifique aux Arts Plastiques | manquante |  |
| 4 | Activités pratiques: vidéo | manquante |  |
| 5 | Activités pratiques: découverte des types de masques | manquante |  |
| 6 | Les Techniques Sculpturales | manquante |  |
| 7 | Activités pratiques: vidéo sur les techniques sculpturales | manquante |  |
| 8 | Activités pratiques | manquante |  |
| 9 | Les formes de représentation des masques et la signification des couleurs | manquante |  |
| 10 | Les formes de représentation des masques et la signification des couleurs (suit… | manquante |  |
| 11 | Les formes de représentation des masques et la signification des couleurs | manquante |  |
| 12 | Activités pratiques: découverte des couleurs | manquante |  |
| 13 | Activités pratiques: les formes de représentantation des masques | manquante |  |
| 14 | Activités Pratiques: vidéo d'illustration | manquante |  |
| 15 | Les étapes de réalisation d’un masque en bois | manquante |  |
| 16 | Activités pratiques : vidéo | manquante |  |
| 17 | Activités pratiques : étapes de réalisation d'un masque en bois | manquante |  |
| 18 | Les étapes de réalisation d’un masque en bois | manquante |  |
| 19 | Conservation et entretien des masques fabriqués | manquante |  |
| 20 | Recherche de marchés et ventes | manquante |  |
| 21 | Techniques de vente | manquante |  |
| 22 | Commercialisation des masques | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Choix du site | manquante |  |
| 3 | Préparation du sol et choix des espèces | manquante |  |
| 4 | Activité pratique: vidéo sur la Préparation du sol et choix des espèces | manquante |  |
| 5 | Activités pratiques , Choix du site pour tubercules et racines | manquante |  |
| 6 | Activités pratiques :préparation du sol pour production de tubercules et racines | manquante |  |
| 7 | Activités pratiques : Préparation du sol pour le semis de tubercules et racines | manquante |  |
| 8 | Activités pratiques , Préparation du sol pour le semis de tubercules et racines | manquante |  |
| 9 | Activités pratiques , vidéo pour Préparation du sol pour le semis de tubercules… | manquante |  |
| 10 | Activités pratiques : Préparation du sol pour le semis de tubercules et racines | manquante |  |
| 11 | Semis de tubercules et racines | manquante |  |
| 12 | Entretien de la plantation de tubercules et racines | manquante |  |
| 13 | Activités pratiques , vidéo sur l'Entretien de la plantation de tubercules et r… | manquante |  |
| 14 | Activités pratiques : Semis de tubercules et racines | manquante |  |
| 15 | Activités pratiques : Entretien de la plantation de tubercules et racines | manquante |  |
| 16 | Activités pratiques : vidéo sur le Semis de tubercules et racines | manquante |  |
| 17 | Activités pratiques : Vidéo sur l' Entretien de la plantation de tubercules et … | manquante |  |
| 18 | La protection de la plantation de tubercules et racines | manquante |  |
| 19 | Activités pratiques : Protection de la plantation de tubercules et racines | manquante |  |
| 20 | La vente de tubercules et racines | manquante |  |
| 21 | Les amendements du sol | manquante |  |
| 22 | Activités pratiques sur la recherche de marchés | manquante |  |
| 23 | Les techniques de vente de tubercules et racines | manquante |  |
| 24 | La vente de tubercules et racines | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Introduction à l'élevage des petits ruminants: Définition des concepts | manquante |  |
| 3 | Introduction à l’élevage des petits ruminants : Identification des races à élev… | manquante |  |
| 4 | Activités pratiques | manquante |  |
| 5 | Activités pratiques: vidéo sur l'installation de la production des petits rumin… | manquante |  |
| 6 | L’installation d’une ferme de petits ruminants : les normes de construction du … | manquante |  |
| 7 | Activités pratiques : vidéo sur la construction du logement des petits ruminants | manquante |  |
| 8 | Activités pratiques sur la construction du logement | manquante |  |
| 9 | L'élevage des petits ruminants : choix des reproducteurs | manquante |  |
| 10 | L’installation d’une ferme de petits ruminants : les normes de construction du … | manquante |  |
| 11 | Activités pratiques : vidéo sur l'installation d'une ferme de petits ruminants | manquante |  |
| 12 | La conduite de l’élevage des petits ruminants : l’entretien et l’alimentation d… | manquante |  |
| 13 | Activités Pratiques:vidéo sur l'alimentation des petis ruminants | manquante |  |
| 14 | Le croisement des reproducteurs | manquante |  |
| 15 | Activités Pratiques : vidéo sur les reproducteurs | manquante |  |
| 16 | Activités Pratiques ;vidéo sur l'entretien et l'alimentation | manquante |  |
| 17 | Les maladies principales des petits ruminants : définition et détermination | manquante |  |
| 18 | Les tchniques de prévention et méthodes de traitement des maladies | manquante |  |
| 19 | Activités pratiques : vidéo des principales maladies des petits ruminants | manquante |  |
| 20 | Activités pratiques : vidéo sur les soins des petits ruminants | manquante |  |
| 21 | Activités pratiques sur les maladies et soins des petits ruminants | manquante |  |
| 22 | Activités pratiques sur l'entretien des petits ruminants | manquante |  |
| 23 | Abattage des petits ruminants | manquante |  |
| 24 | Activités Pratiques sur l'abattage des petits ruminants | manquante |  |
| 25 | l’abattage des petits ruminants: Le processus mise à jeun et d’étourdissement d… | manquante |  |
| 26 | Les techniques de conservation de la viande des petits ruminants | manquante |  |
| 27 | vente des petits ruminants | manquante |  |

</details>

<details><summary>Orientation-conseil — 25 rédigées sur 31 rangs, 6 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact – Présentation du programme-La gestion du temps (scolaire et e… | rédigée | 1re-c-orientation-gestion-temps (V) |
| 2 | Les techniques d’amélioration des performances scolaires : les attitudes scolai… | rédigée | 1re-c-orientation-attitudes-positives (V) |
| 3 | La préparation à long terme | rédigée | 1re-c-orientation-preparation-long-terme (V) |
| 4 | La préparation à moyen terme | rédigée | 1re-c-orientation-preparation-moyen-terme (V) |
| 5 | La préparation à court terme | rédigée | 1re-c-orientation-preparation-court-terme (V) |
| 6 | Les attitudes avant l’examen | rédigée | 1re-c-orientation-avant-examen (V) |
| 7 | Les attitudes pendant l’examen | rédigée | 1re-c-orientation-pendant-examen (V) |
| 8 | Les attitudes après l’examen | rédigée | 1re-c-orientation-apres-examen (V) |
| 9 | Quelques types de déviances sexuelles | rédigée | 1re-c-orientation-deviances-types (V) |
| 10 | L’impact des déviances sexuelles | rédigée | 1re-c-orientation-deviances-impact (V) |
| 11 | La présentation des différents types de substances psycho actives | rédigée | 1re-c-orientation-substances-types (V) |
| 12 | Les conséquences de la consommation des substances psycho actives sur le plan p… | rédigée | 1re-c-orientation-substances-personnel (V) |
| 13 | Les conséquences de la consommation des substances psycho actives sur le plan s… | rédigée | 1re-c-orientation-substances-scolaire (V) |
| 14 | Les conséquences de la consommation des substances psycho actives sur le plan s… | rédigée | 1re-c-orientation-substances-social (V) |
| 15 | Définition des concepts: personnalité- troubles de la personnalité | rédigée | 1re-c-orientation-personnalite (V) |
| 16 | La présentation de quelques troubles de la personnalité (stress, phobie, angois… | rédigée | 1re-c-orientation-troubles-types (V) |
| 17 | Les conséquences des troubles de la personnalité (sur les plans personnel, scol… | rédigée | 1re-c-orientation-troubles-consequences (V) |
| 18 | Définition des concepts : problème personnel, problème relationnel | rédigée | 1re-c-orientation-problemes-concepts (V) |
| 19 | Présentation de quelques problèmes personnels (complexe, boulimie, procrastinat… | rédigée | 1re-c-orientation-problemes-personnels (V) |
| 20 | Quelques solutions aux problèmes personnels | rédigée | 1re-c-orientation-problemes-solutions (V) |
| 21 | Présentation de quelques problèmes relationnels (la trahison, la calomnie, la d… | rédigée | 1re-c-orientation-problemes-relationnels (V) |
| 22 | Quelques solutions aux problèmes relationnels | rédigée | 1re-c-orientation-relationnels-solutions (V) |
| 23 | L’actualité - La pertinence | rédigée | 1re-c-orientation-information-actualite-pertinence (V) |
| 24 | La fiabilité | rédigée | 1re-c-orientation-information-fiabilite (V) |
| 25 | L’’accessibilité | rédigée | 1re-c-orientation-information-accessibilite (V) |
| 26 | L’originalité | manquante |  |
| 27 | La bonne utilisation | manquante |  |
| 28 | La mauvaise utilisation | manquante |  |
| 29 | La mauvaise utilisation ( suite et fin) | manquante |  |
| 30 | Sur le plan personnel | manquante |  |
| 31 | Sur le plan social | manquante |  |

</details>

### 1re D

<details><summary>Français — 56 rédigées sur 84 rangs, 2 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Réception des textes : Etude des paratextes et lecture du texte ouvroir de Au C… | lecture |  |
| 2 | Langue française : Communication : Les conditions de la communication | rédigée, à aligner | 1re-d-francais-communication (V) |
| 3 | Production des textes : Dissertation : Analyse d’un sujet de dissertation | rédigée, à aligner | 1re-d-francais-dissertation (V) |
| 4 | Langue française : Morphosyntaxe : La ponctuation | rédigée, à aligner | 1re-d-francais-ponctuation (V) |
| 5 | Langue française : Stylistique/Rhétorique : Le texte narratif : caractéristiques | rédigée, à aligner | 1re-d-francais-narratif (V) |
| 6 | Production des textes : la dissertation : recherche des idées | rédigée, à aligner | 1re-d-francais-recherche-idees (V) |
| 7 | Langue française : Communication : L’énonciation : les marques explicites et im… | rédigée, à aligner | 1re-d-francais-enonciation (V) |
| 8 | Langue française : Sémantique/Lexicologie : Le sens des mots (dénotation, conno… | rédigée, à aligner | 1re-d-francais-denotation-connotation (V) |
| 9 | Production des textes : Elaboration d’un plan détaillé de dissertation | rédigée, à aligner | 1re-d-francais-plan-detaille (V) |
| 10 | Réception des textes : Contrôle de lecture, compte rendu de l’œuvre Au Cœur des… | non-leçon |  |
| 11 | Production des textes : Activités d’intégration sur la dissertation (Analyse d’… | rédigée, à aligner | 1re-d-francais-integration-dissertation-analyse-sujet (V) |
| 12 | Production des textes : Activités d’intégration sur la dissertation (Recherche … | rédigée, à aligner | 1re-d-francais-integration-dissertation-idees-plan (V) |
| 13 | Langue française : Stylistique/Rhétorique : le texte descriptif : caractéristiq… | rédigée, à aligner | 1re-d-francais-texte-descriptif (V) |
| 14 | Remédiation | non-leçon |  |
| 15 | Réception des textes : Négociation du projet d’étude de Au Cœur des ténèbres | non-leçon |  |
| 16 | Langue française : Stylistique/Rhétorique : Le texte argumentatif : caractérist… | rédigée, à aligner | 1re-d-francais-texte-argumentatif (V) |
| 17 | Production des textes : Dissertation : Rédaction de l’introduction | rédigée, à aligner | 1re-d-francais-introduction-dissertation (V) |
| 18 | Réception des textes : Au Cœur des ténèbres : Lecture méthodique n°1 | lecture |  |
| 19 | Langue française : Structures de phrase (phrase simple, phrase composée, phrase… | rédigée, à aligner | 1re-d-francais-structures-phrase (V) |
| 20 | Production des textes : Dissertation : Rédaction d’un paragraphe | rédigée, à aligner | 1re-d-francais-paragraphe-dissertation (V) |
| 21 | Réception des textes : Au Cœur des ténèbres : Lecture méthodique n°2 | lecture |  |
| 22 | Langue française : Communication : Les fonctions du langage | rédigée, à aligner | 1re-d-francais-fonctions-langage (V) |
| 23 | Production des textes : Dissertation : rédaction de la conclusion de dissertati… | rédigée, à aligner | 1re-d-francais-conclusion-dissertation (V) |
| 24 | Production des textes : Activités d’intégration sur la dissertation (Rédaction … | rédigée, à aligner | 1re-d-francais-integration-dissertation-introduction (V) |
| 25 | Production des textes : Activités d’intégration sur la dissertation (Rédaction … | rédigée, à aligner | 1re-d-francais-integration-dissertation-paragraphe (V) |
| 26 | Production des textes : Activités d’intégration sur la dissertation (Rédaction … | rédigée, à aligner | 1re-d-francais-integration-dissertation-conclusion (V) |
| 27 | Langue française : Stylistique/Rhétorique : Le texte argumentatif (stratégies) | rédigée, à aligner | 1re-d-francais-strategies-argumentatives (V) |
| 28 | Compte rendu et remédiation | non-leçon |  |
| 29 | Remédiation | non-leçon |  |
| 30 | Réception des textes : Au Cœur des ténèbres Lecture méthodique n°3 | lecture |  |
| 31 | Langue française : Stylistique/Rhétorique : Les figures de construction (parall… | rédigée, à aligner | 1re-d-francais-figures-construction (V) |
| 32 | Production des textes : Contraction de texte : Structure argumentative du texte | rédigée, à aligner | 1re-d-francais-contraction-structure-argumentative (V) |
| 33 | Réception des textes : Au Cœur des ténèbres : Lecture méthodique n°4 | lecture |  |
| 34 | Langue française : Sémantique/Lexicologie : Les procédés de formation des mots … | rédigée, à aligner | 1re-d-francais-formation-mots (V) |
| 35 | Production des textes : Contraction de texte : Technique de réduction | rédigée, à aligner | 1re-d-francais-contraction-techniques-reduction (V) |
| 36 | Réception des textes : Au Cœur des ténèbres : Inscription de l’œuvre dans son c… | manquante |  |
| 37 | Langue française : Morphosyntaxe : Les notions de progression, de cohésion et d… | rédigée, à aligner | 1re-d-francais-coherence-progression (V) |
| 38 | Production des textes : Contraction de texte : Rédaction du résumé | rédigée, à aligner | 1re-d-francais-contraction-redaction-resume (V) |
| 39 | Réception des textes : Bilan de l’étude de l’oeuvre | non-leçon |  |
| 40 | Production des textes : Activités d’intégration sur la contraction de texte (St… | rédigée, à aligner | 1re-d-francais-integration-contraction-structure-resume (V) |
| 41 | Production des textes : Activités d’intégration sur la contraction de texte (Ré… | rédigée, à aligner | 1re-d-francais-integration-contraction-resume (V) |
| 42 | Compte rendu et remédiation | non-leçon |  |
| 43 | Remédiation | non-leçon |  |
| 44 | Réception des textes : Etude des paratextes lecture du texte ouvroir du Lion et… | lecture |  |
| 45 | Langue française : Communication : La communication par l’image | rédigée, à aligner | 1re-d-francais-communication-image (V) |
| 46 | Production des textes : contraction de texte : structure argumentative du texte | doublon (rang 32) |  |
| 47 | Langue française : Morphosyntaxe : Le mode conditionnel : temps et valeur | rédigée, à aligner | 1re-d-francais-conditionnel (V) |
| 48 | Langue française : Stylistique/Rhétorique : Le texte théâtral : dialogue, monol… | rédigée, à aligner | 1re-d-francais-texte-theatral (V) |
| 49 | Production des textes : Contraction de texte : technique de l’analyse | rédigée, à aligner | 1re-d-francais-contraction-technique-analyse (V) |
| 50 | Langue française : Sémantique/Lexicologie : Le lexique commun et le lexique spé… | rédigée, à aligner | 1re-d-francais-lexique-specialise (V) |
| 51 | Langue française : Stylistique/Rhétorique : Les tonalités comique, lyrique et s… | rédigée, à aligner | 1re-d-francais-tonalites-lyrique-satirique (V) |
| 52 | Production des textes : Contraction de texte : Rédaction de l’analyse | rédigée, à aligner | 1re-d-francais-contraction-redaction-analyse (V) |
| 53 | Réception des textes : Le lion et la perle : Contrôle de lecture et compte rendu | non-leçon |  |
| 54 | Production des textes : Activités d’intégration sur la contraction de texte (St… | rédigée, à aligner | 1re-d-francais-integration-contraction-structure-analyse (V) |
| 55 | Production des textes : Activités d’intégration sur la contraction de texte (Ré… | rédigée, à aligner | 1re-d-francais-integration-contraction-analyse (V) |
| 56 | Compte rendu et remédiation | non-leçon |  |
| 57 | Remédiation | non-leçon |  |
| 58 | Réception des textes : Négociation du projet d’étude du Lion et la perle | non-leçon |  |
| 59 | Langue française : Sémantique/Lexicologie : Les relations lexicales (hypéronymi… | rédigée, à aligner | 1re-d-francais-hyperonymie (V) |
| 60 | Production des textes : Analyse d’un sujet de discussion | rédigée, à aligner | 1re-d-francais-discussion-analyse-sujet (V) |
| 61 | Réception des textes : Le lion et la perle : Lecture méthodique n°1 | lecture |  |
| 62 | Langue française : Stylistique/Rhétorique : Les tonalités dramatique, polémique… | rédigée, à aligner | 1re-d-francais-tonalites-dramatique-polemique (V) |
| 63 | Production des textes : Discussion : Recherche des idées | rédigée, à aligner | 1re-d-francais-discussion-recherche-idees (V) |
| 64 | Réception des textes : Le lion et la perle : Lecture méthodique n°2 | lecture |  |
| 65 | Langue française : Stylistique/Rhétorique : Les figures d’amplification et d’at… | rédigée, à aligner | 1re-d-francais-amplification-attenuation (V) |
| 66 | Production des textes : Elaboration d’un plan détaillé d’un sujet de discussion | rédigée, à aligner | 1re-d-francais-discussion-plan-detaille (V) |
| 67 | Production des textes : Activités d’intégration (Analyse d’un sujet de discussi… | rédigée, à aligner | 1re-d-francais-integration-discussion-analyse-sujet (V) |
| 68 | Production des textes : Activités d’intégration (Recherche des idées) | rédigée, à aligner | 1re-d-francais-integration-discussion-recherche-idees (V) |
| 69 | Production des textes : Activités d’intégration (Elaboration du plan détaillé) | rédigée, à aligner | 1re-d-francais-integration-discussion-plan-detaille (V) |
| 70 | Remédiation | non-leçon |  |
| 71 | Réception des textes : Le lion et la perle : Lecture méthodique n°3 | lecture |  |
| 72 | Langue française : Sémantique/Lexicologie : Les emprunts | rédigée, à aligner | 1re-d-francais-emprunts (V) |
| 73 | Production des textes : Discussion : Rédaction de l’introduction | rédigée, à aligner | 1re-d-francais-discussion-introduction (V) |
| 74 | Réception des textes : Le lion et la perle : Inscription de l’œuvre dans son co… | manquante |  |
| 75 | Langue française : Stylistique/Rhétorique : Le texte injonctif | rédigée, à aligner | 1re-d-francais-texte-injonctif (V) |
| 76 | Production des textes : Discussion : Rédaction du paragraphe | rédigée, à aligner | 1re-d-francais-discussion-paragraphe-argumentatif (V) |
| 77 | Réception des textes : Le lion et la perle : Bilan de l’étude de l’œuvre | non-leçon |  |
| 78 | Langue française : Stylistique/Rhétorique : Le texte explicatif | rédigée, à aligner | 1re-d-francais-texte-explicatif-visees (V) |
| 79 | Production des textes : Rédaction de la conclusion d’un sujet de discussion | rédigée, à aligner | 1re-d-francais-discussion-conclusion (V) |
| 80 | Production des textes : Activités d’intégration (Introduction d’un sujet de dis… | rédigée, à aligner | 1re-d-francais-integration-discussion-introduction (V) |
| 81 | : Production des textes : Activités d’intégration (Rédaction du paragraphe) | rédigée, à aligner | 1re-d-francais-integration-discussion-paragraphe (V) |
| 82 | Production des textes : Activités d’intégration (Rédaction de la conclusion) | rédigée, à aligner | 1re-d-francais-integration-discussion-conclusion (V) |
| 83 | Compte rendu et remédiation | non-leçon |  |
| 84 | Remédiation | non-leçon |  |

</details>

<details><summary>Anglais — 35 rédigées sur 65 rangs, 25 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Speaking: Exchanges information about interacting with mates, neighbours, adult… | manquante |  |
| 2 | Grammar: Modals: can/may (permission), can/could (possibility), ought to/ought … | rédigée, à aligner | 1re-d-anglais-modals (V) |
| 3 | Vocabulary: Words and expressions related to interacting with mates, neighbours… | rédigée, à aligner | 1re-d-anglais-community-celebrations (V) |
| 4 | Listening: Texts about taking part in communal work. | rédigée | 1re-d-anglais-listening-communal-work (V) |
| 5 | Grammar: Expressing purpose/result/obligation/preference, etc., let's/let's not… | rédigée, à aligner | 1re-d-anglais-purpose-result (V) |
| 6 | Vocabulary: Words and expressions related to taking part in communal work. | manquante |  |
| 7 | Reading: Texts about settling community disputes. | rédigée, à aligner | 1re-d-anglais-reading-disputes (V) |
| 8 | Grammar: Prepositions and prepositional phrases (place, time, manner, and direc… | rédigée, à aligner | 1re-d-anglais-prepositions (V) |
| 9 | Vocabulary: Words and expressions related to settling community disputes. | manquante |  |
| 10 | Grammar: Conditionals (1,2,3) | rédigée, à aligner | 1re-d-anglais-conditionals (V) |
| 11 | Vocabulary: Words and expressions related to taking part in recreational activi… | manquante |  |
| 12 | Writing: Compositions about taking part in recreational activities. | rédigée | 1re-d-anglais-writing-recreational-activities (V) |
| 13 | INTEGRATION ACTIVITIES, EVALUATION,REMEDIATION | non-leçon |  |
| 14 | Speaking: Exchanges information about buying and selling articles/foodstuff at … | manquante |  |
| 15 | Grammar: Polite requests/suggestions: let me+bare infintive, please/could you (… | rédigée, à aligner | 1re-d-anglais-polite-requests (V) |
| 16 | Vocabulary: Words and expressions related to buying and selling articles/foodst… | rédigée, à aligner | 1re-d-anglais-buying-selling (V) |
| 17 | Listening: Texts about requesting for services. | rédigée | 1re-d-anglais-listening-requesting-services (V) |
| 18 | Grammar: Determiners and quantifiers: some (of), any (of), much, all (of), both… | rédigée, à aligner | 1re-d-anglais-quantifiers (V) |
| 19 | Vocabulary: Words and expression requesting for services. | manquante |  |
| 20 | Reading: Texts on managing personal finances. | rédigée | 1re-d-anglais-reading-personal-finances (V) |
| 21 | Grammar: Adjectives as nouns: "So do I", "neither did he". | rédigée | 1re-d-anglais-so-neither (V) |
| 22 | Vocabulary: Words and expressions related to managing personal finances. | manquante |  |
| 23 | Grammar: Partitive articles, e.g. a bunch of …, a cup of. | rédigée | 1re-d-anglais-partitives (V) |
| 24 | Vocabulary: Words and expressions related to developing and sharing interest in… | manquante |  |
| 25 | Writing: Writes compositions about developing and sharing interests in a trade/… | rédigée | 1re-d-anglais-writing-trade-interest (V) |
| 26 | INTEGRATION ACTIVITIES, EVALUATION, REMEDIATION | non-leçon |  |
| 27 | Speaking: Exchanges information on visiting tourist sites. | rédigée | 1re-d-anglais-speaking-tourist-sites (V) |
| 28 | Grammar: Use to/didn’t, use to do/to be used to something + (gerunds). | manquante |  |
| 29 | Vocabulary: Words and expressions related to visiting tourist sites. | manquante |  |
| 30 | Listening: Texts on planting trees, gardening and protecting natural habitats. | rédigée | 1re-d-anglais-listening-planting-trees (V) |
| 31 | Grammar: Tag questions. | manquante |  |
| 32 | Vocabulary: Words and expressions related to planting trees, gardening and prot… | manquante |  |
| 33 | Reading: Texts about preventing communicable diseases. | rédigée | 1re-d-anglais-reading-communicable-diseases (V) |
| 34 | Grammar: Passive and active voices. | manquante |  |
| 35 | Vocabulary: Words and expressions related to preventing communicable diseases. | manquante |  |
| 36 | Grammar: Compound nouns and their plurals. | rédigée | 1re-d-anglais-compound-nouns (V) |
| 37 | Vocabulary: Words and expressions related to communicating with others on healt… | manquante |  |
| 38 | Writing: Writes compositions about communicating with others on health issues. | rédigée | 1re-d-anglais-writing-health-issues (V) |
| 39 | INTEGRATION ACTIVITIES, EVALUATION, REMEDIATION | non-leçon |  |
| 40 | Speaking: Exchanges information about developing a work culture and excellence … | rédigée | 1re-d-anglais-speaking-work-culture (V) |
| 41 | Grammar: Coordinating and surbordinating conjunctions (since, for, yet, althoug… | rédigée | 1re-d-anglais-conjunctions (V) |
| 42 | Vocabulary: Words and expressions related to developing a work culture and exce… | manquante |  |
| 43 | Listening: Texts about promoting individual civic responsibilities. | rédigée | 1re-d-anglais-listening-civic-responsibilities (V) |
| 44 | Grammar: Each/Each other/one another, etc. | rédigée | 1re-d-anglais-each-other (V) |
| 45 | Vocabulary: Words and expressions related to promoting individual civic respons… | manquante |  |
| 46 | Reading: Texts about exercising democracy and tolerance. | rédigée | 1re-d-anglais-reading-democracy-tolerance (V) |
| 47 | Grammar: Adverbs of negation (hardly, scarecly, never). | rédigée | 1re-d-anglais-negative-adverbs (V) |
| 48 | Vocabulary: Words and expressions related to exercising democracy and tolerance. | manquante |  |
| 49 | Grammar: Phrasal verbs. | manquante |  |
| 50 | Vocabulary: Words and expressions related to promoting basic freedoms. | manquante |  |
| 51 | Writing: Writes compositions on promoting basic freedoms. | rédigée | 1re-d-anglais-writing-basic-freedoms (V) |
| 52 | INTEGRATION ACTIVITIES, EVALUATION, REMEDIATION | non-leçon |  |
| 53 | Speaking: Exchanges information about exploiting verbal and nonverbal informati… | rédigée | 1re-d-anglais-speaking-verbal-nonverbal-media (V) |
| 54 | Grammar: Used for/in + verb+ing, used with + noun. | rédigée | 1re-d-anglais-used-for-with (V) |
| 55 | Vocabulary: Words and expressions related to exploiting verbal and nonverbal in… | manquante |  |
| 56 | Listening: Texts about using the new Information and Communication Technologies… | rédigée | 1re-d-anglais-listening-icts (V) |
| 57 | Grammar: 'How' questions. | rédigée | 1re-d-anglais-how-questions (V) |
| 58 | Vocabulary: Words and expressions related to the New Information and Communicat… | manquante |  |
| 59 | Grammar: Expressing preferences , use of punctuation. | rédigée | 1re-d-anglais-preferences-punctuation (V) |
| 60 | Vocabulary: Words and expressions related to handling/maintaining machines and … | manquante |  |
| 61 | Writing: Writes compositions about handling/maintaining machines and gadgets. | rédigée | 1re-d-anglais-writing-machines-gadgets (V) |
| 62 | Grammar: Review Direct and Indirect Speeches. | manquante |  |
| 63 | Writing: Review argumentative essay. | rédigée | 1re-d-anglais-writing-argumentative-essay-review (V) |
| 64 | Grammar: Review active and passive voices. | manquante |  |
| 65 | INTEGRATION ACTIVITIES, EVALUATION, REMEDIATION | non-leçon |  |

</details>

<details><summary>Mathématiques — 50 rédigées sur 50 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Équations et inéquations de degré deux dans ℝ | rédigée, à aligner | 1re-d-maths-r01 (V) |
| 2 | Systèmes d’équations à deux inconnues se ramenant à une équationdu second degré… | rédigée | 1re-d-maths-r02 (V) |
| 3 | Polynômes de degré 3 ; Zéro ou racine d’un polynôme ; Factorisation, divisibili… | rédigée, à aligner | 1re-d-maths-r03 (V) |
| 4 | Signe d’un polynôme de degré 3 | rédigée, à aligner | 1re-d-maths-r04 (V) |
| 5 | Équations irrationnelles | rédigée, à aligner | 1re-d-maths-r05 (V) |
| 6 | Inéquations irrationnelles | rédigée, à aligner | 1re-d-maths-r06 (V) |
| 7 | Systèmes d’équations linéaires à deux inconnues. | rédigée, à aligner | 1re-d-maths-r07 (V) |
| 8 | Systèmes d’équations linéaires à trois inconnues | rédigée, à aligner | 1re-d-maths-r08 (V) |
| 9 | Formules de transformation | rédigée | 1re-d-maths-r09 (V) |
| 10 | Équations et inéquations trigonométriques | rédigée | 1re-d-maths-r10 (V) |
| 11 | Premiers outils dénombrement | rédigée | 1re-d-maths-r11 (V) |
| 12 | Activités d'intégration | rédigée | 1re-d-maths-r12 (V) |
| 13 | Les p-listes, arrangements et combinaisons : p- listes d’éléments d’un ensemble… | rédigée | 1re-d-maths-r13 (V) |
| 14 | Barycentre | rédigée | 1re-d-maths-r14 (V) |
| 15 | Ligne de niveau | rédigée, à aligner | 1re-d-maths-r15 (V) |
| 16 | Notion de fonctions et d’applications | rédigée, à aligner | 1re-d-maths-r16 (V) |
| 17 | Symétries et translations dans la construction des courbes | rédigée, à aligner | 1re-d-maths-r17 (V) |
| 18 | Activités d'intégration | rédigée, à aligner | 1re-d-maths-r18 (V) |
| 19 | Notion de fonctions et d’applications | rédigée, à aligner | 1re-d-maths-r19 (V) |
| 20 | Symétries et translations dans la construction des courbes | rédigée, à aligner | 1re-d-maths-r20 (V) |
| 21 | limites | rédigée | 1re-d-maths-r21 (V) |
| 22 | Continuité | rédigée, à aligner | 1re-d-maths-r22 (V) |
| 23 | Nombre dérivé et fonction dérivée | rédigée | 1re-d-maths-r23 (V) |
| 24 | Utilisation de la fonction dérivée | rédigée, à aligner | 1re-d-maths-r24 (V) |
| 25 | Activités d'intégration | rédigée, à aligner | 1re-d-maths-r25 (V) |
| 26 | Utilisation de la fonction dérivée | rédigée, à aligner | 1re-d-maths-r26 (V) |
| 27 | Composée de deux symétries orthogonales | rédigée, à aligner | 1re-d-maths-r27 (V) |
| 28 | Composée de deux rotations de même centre | rédigée, à aligner | 1re-d-maths-r28 (V) |
| 29 | Composée de deux symétries orthogonales | rédigée, à aligner | 1re-d-maths-r29 (V) |
| 30 | Composée de deux rotations de même centre | rédigée, à aligner | 1re-d-maths-r30 (V) |
| 31 | Composée de deux homothéties de même centre ; d’une homothétie et d’une transla… | rédigée, à aligner | 1re-d-maths-r31 (V) |
| 32 | Représentation des fonctions polynômes | rédigée, à aligner | 1re-d-maths-r32 (V) |
| 33 | Représentation des fonctions rationnelles (4) | rédigée, à aligner | 1re-d-maths-r33 (V) |
| 34 | Activités d'intégration | rédigée, à aligner | 1re-d-maths-r34 (V) |
| 35 | Représentation des fonctions rationnelles (4) | rédigée, à aligner | 1re-d-maths-r35 (V) |
| 36 | Généralités sur les suites numériques | rédigée, à aligner | 1re-d-maths-r36 (V) |
| 37 | Suites arithmétiques et suites géométriques | rédigée | 1re-d-maths-r37 (V) |
| 38 | Caractéristiques de positions et de dispersions | rédigée, à aligner | 1re-d-maths-r38 (V) |
| 39 | Regroupement en classe : représentation graphique | rédigée, à aligner | 1re-d-maths-r39 (V) |
| 40 | Activités d'intégration | rédigée, à aligner | 1re-d-maths-r40 (V) |
| 41 | Regroupement en classe : représentation graphique | rédigée, à aligner | 1re-d-maths-r41 (V) |
| 42 | Droites orthogonales | rédigée, à aligner | 1re-d-maths-r42 (V) |
| 43 | Plans orthogonaux | rédigée, à aligner | 1re-d-maths-r43 (V) |
| 44 | Droites et plans orthogonaux | rédigée, à aligner | 1re-d-maths-r44 (V) |
| 45 | Droites orthogonales | rédigée, à aligner | 1re-d-maths-r45 (V) |
| 46 | Plans orthogonaux | rédigée, à aligner | 1re-d-maths-r46 (V) |
| 47 | Droites et plans orthogonaux | rédigée, à aligner | 1re-d-maths-r47 (V) |
| 48 | Présentation du concept de graphe | rédigée, à aligner | 1re-d-maths-r48 (V) |
| 49 | Nombre d’arêtes et somme des degrés d’un graph | rédigée, à aligner | 1re-d-maths-r49 (V) |
| 50 | Activités d'intégration | rédigée, à aligner | 1re-d-maths-r50 (V) |

</details>

<details><summary>Physique — 24 rédigées sur 24 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | -Mesures des grandeurs physiques et chimiques du programme d’étude - Notion d’i… | rédigée, à aligner | 1re-d-physique-r01 (V) |
| 2 | -Notion de modèle -Exemples de modèles utilisés en sciences physiques | rédigée, à aligner | 1re-d-physique-r02 (V) |
| 3 | -Travail d’une force constante - Travail de la tension d’un ressort à réponse l… | rédigée | 1re-d-physique-r03 (V) |
| 4 | -Puissance d’une force constante - Puissance d’un couple de force de moment con… | rédigée | 1re-d-physique-r04 (V) |
| 5 | -Notion d’énergie cinétique -Théorème de l’énergie cinétique | rédigée | 1re-d-physique-r05 (V) |
| 6 | Notion d’énergie potentielle | rédigée | 1re-d-physique-r06 (V) |
| 7 | -Notion d’énergie mécanique -Conservation de l’énergie mécanique | rédigée | 1re-d-physique-r07 (V) |
| 8 | - Notion de chaleur - Mode de propagation de la chaleur | rédigée | 1re-d-physique-r08 (V) |
| 9 | - Calorimètre - Mesure de la quantité de chaleur | rédigée | 1re-d-physique-r09 (V) |
| 10 | -Notion de lentille mince -Caractéristiques d’une lentille mince -Distance foca… | rédigée, à aligner | 1re-d-physique-r10 (V) |
| 11 | -Construction de l’image de l’objet à travers les lentilles minces -Relation de… | rédigée | 1re-d-physique-r11 (V) |
| 12 | -L’œil humain L’œil réduit -Défauts d’accommodation de l’œil | rédigée | 1re-d-physique-r12 (V) |
| 13 | -La loupe -Description - Principe de fonctionnement | rédigée | 1re-d-physique-r13 (V) |
| 14 | -Description - Principe de fonctionnement | rédigée, à aligner | 1re-d-physique-r14 (V) |
| 15 | -Puissance - Grossissement | rédigée, à aligner | 1re-d-physique-r15 (V) |
| 16 | -Spectre d’absorption et émission -Spectre de la lumière blanche - Domaine des … | rédigée, à aligner | 1re-d-physique-r16 (V) |
| 17 | -Emission, absorption, diffusion -Energie d’un photon. | rédigée | 1re-d-physique-r17 (V) |
| 18 | -Définition et schéma normalisé d’un générateur - Caractéristiques des dipôles … | rédigée | 1re-d-physique-r18 (V) |
| 19 | normalisé d’un récepteur - Caractéristiques des dipôles récepteur | rédigée | 1re-d-physique-r19 (V) |
| 20 | Exploitation de la caractéristique d’un résistor -Exploitation de la caractéris… | rédigée | 1re-d-physique-r20 (V) |
| 21 | -Le champ magnétique - Le flux magnétique | rédigée | 1re-d-physique-r21 (V) |
| 22 | -Induction électromagnétique -Phénomène d’auto-induction | rédigée | 1re-d-physique-r22 (V) |
| 23 | - Dispositif pouvant produire un courant alternatif -Principe de fonctionnement… | rédigée | 1re-d-physique-r23 (V) |
| 24 | -Bilan énergétique et rendement d’un générateur Bilan énergétique et rendement … | rédigée | 1re-d-physique-r24 (V) |

</details>

<details><summary>Chimie — 18 rédigées sur 18 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Structure des alcanes et nomenclature | rédigée | 1re-d-chimie-r01 (V) |
| 2 | Propriétés des alcanes - Préparation du méthane | rédigée | 1re-d-chimie-r02 (V) |
| 3 | Structure des alcènes et des alcynes - Nomenclature | rédigée | 1re-d-chimie-r03 (V) |
| 4 | Propriétés des alcènes et alcynes - Préparation de l’acétylène au laboratoire | rédigée | 1re-d-chimie-r04 (V) |
| 5 | Généralités | rédigée | 1re-d-chimie-r05 (V) |
| 6 | Propriétés physiques - Test d’identification des aldéhydes et cétones | rédigée | 1re-d-chimie-r06 (V) |
| 7 | Généralités | rédigée | 1re-d-chimie-r07 (V) |
| 8 | Propriétés chimiques | rédigée | 1re-d-chimie-r08 (V) |
| 9 | Action d'un acide sur un métal, Réaction métal - ion métallique et Concepts clé… | rédigée, à aligner | 1re-d-chimie-r09 (V) |
| 10 | Notion de couple oxydant - réducteur | rédigée | 1re-d-chimie-r10 (V) |
| 11 | Classification électrochimique | rédigée, à aligner | 1re-d-chimie-r11 (V) |
| 12 | La pile Daniell (Caractéristiques, notation conventionnelle et schéma) | rédigée | 1re-d-chimie-r12 (V) |
| 13 | La pile Daniell (Classifications et potentiels) | rédigée | 1re-d-chimie-r13 (V) |
| 14 | Étude des couples autres que les couples ion métallique/métal | rédigée, à aligner | 1re-d-chimie-r14 (V) |
| 15 | Dosages d'oxydoréduction | rédigée | 1re-d-chimie-r15 (V) |
| 16 | Électrolyse, Corrosion et protection des métaux | rédigée | 1re-d-chimie-r16 (V) |
| 17 | Notion de nombre d'oxydation | rédigée, à aligner | 1re-d-chimie-r17 (V) |
| 18 | Utilisation du nombre d'oxydation | rédigée, à aligner | 1re-d-chimie-r18 (V) |

</details>

<details><summary>SVT — 93 rédigées sur 93 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Séance 1 : Cellules animale et végétale vues au microscope optique | rédigée, à aligner | 1re-d-svt-r01 (V) |
| 2 | (TP1 : Réalisation des préparations microscopiques et identification des cellul… | rédigée, à aligner | 1re-d-svt-r02 (V) |
| 3 | Séance 2 : Ultrastructures et rôles des organites cellulaires | rédigée, à aligner | 1re-d-svt-r03 (V) |
| 4 | (TP2 virtuel : Observation des électronographies ou des images tridimensionnell… | rédigée, à aligner | 1re-d-svt-r04 (V) |
| 5 | Séance 3 : Structure et composition chimique d’un chromosome) | rédigée, à aligner | 1re-d-svt-r05 (V) |
| 6 | Séance 4 : L’ADN, support de l’information génétique | rédigée, à aligner | 1re-d-svt-r06 (V) |
| 7 | (TP3 : Réalisation de la maquette de l’ADN) | rédigée, à aligner | 1re-d-svt-r07 (V) |
| 8 | Séance 5 : Division cellulaire | rédigée | 1re-d-svt-r08 (V) |
| 9 | (TP4 : virtuel : Observation des électronographies ou des images tridimensionne… | rédigée, à aligner | 1re-d-svt-r09 (V) |
| 10 | Séance 6 : Cycle cellulaire et rôles de la mitose | rédigée, à aligner | 1re-d-svt-r10 (V) |
| 11 | Séance 7 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r11 (V) |
| 12 | Séance 8 : Le renouvellement permanent des molécules des cellules | rédigée, à aligner | 1re-d-svt-r12 (V) |
| 13 | (TP5 : Tests caractéristiques des molécules organiques des cellules) | rédigée, à aligner | 1re-d-svt-r13 (V) |
| 14 | Séance 9 : La biosynthèse des protéines : la transcription | rédigée | 1re-d-svt-r14 (V) |
| 15 | (TP6 : Réalisation de la maquette du mécanisme de la transcription de l’ADN en … | rédigée, à aligner | 1re-d-svt-r15 (V) |
| 16 | Séance 10 : Biosynthèse des protéines : la traduction | rédigée | 1re-d-svt-r16 (V) |
| 17 | (TP7 : Réalisation de la maquette du mécanisme de la traduction) | rédigée, à aligner | 1re-d-svt-r17 (V) |
| 18 | Séance 11 : Biosynthèse des protéines : le devenir des protéines synthétisées | rédigée, à aligner | 1re-d-svt-r18 (V) |
| 19 | Séance 12 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r19 (V) |
| 20 | Séance 13 : Génie génétique et l’amélioration des caractéristiques des organism… | rédigée, à aligner | 1re-d-svt-r20 (V) |
| 21 | Séance 14 : Génie génétique et l’amélioration des caractéristiques des organism… | rédigée, à aligner | 1re-d-svt-r21 (V) |
| 22 | (TP8 : virtuel : Technique d’obtention des plantes transgéniques | rédigée, à aligner | 1re-d-svt-r22 (V) |
| 23 | Séance 15 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r23 (V) |
| 24 | Séance 16 : Relation entre l’équipement enzymatique d’une cellule et ses réacti… | rédigée, à aligner | 1re-d-svt-r24 (V) |
| 25 | Séance 17 : Caractéristiques de l’activité enzymatique | rédigée | 1re-d-svt-r25 (V) |
| 26 | (TP9 : réalisation des expériences mettant en exergue la catalyse enzymatique) | rédigée, à aligner | 1re-d-svt-r26 (V) |
| 27 | Séance 18 : Relation entre structure et fonction de la protéine | rédigée, à aligner | 1re-d-svt-r27 (V) |
| 28 | (TP10 : réalisation de la maquette du complexe enzyme-substrat) | rédigée, à aligner | 1re-d-svt-r28 (V) |
| 29 | Séance 19 : Quelques applications de la catalyse enzymatique dans l’agro-alimen… | rédigée, à aligner | 1re-d-svt-r29 (V) |
| 30 | Séance 20 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r30 (V) |
| 31 | Séance 21 : Evaluation de la dépense énergétique d’un animal | rédigée | 1re-d-svt-r31 (V) |
| 32 | (TP13 : Détermination de l’intensité respiratoire d’un mammifère) | rédigée, à aligner | 1re-d-svt-r32 (V) |
| 33 | Séance 22 : Facteurs de variation de la dépense énergétique | rédigée, à aligner | 1re-d-svt-r33 (V) |
| 34 | Séance 23 : Le métabolisme de base | rédigée, à aligner | 1re-d-svt-r34 (V) |
| 35 | Séance 24 : Les apports énergétiques. | rédigée | 1re-d-svt-r35 (V) |
| 36 | Séance 25 : Dépenses énergétiques produites par la respiration | rédigée | 1re-d-svt-r36 (V) |
| 37 | (TP14 : Mise en évidence de la respiration) | rédigée, à aligner | 1re-d-svt-r37 (V) |
| 38 | Séance 26 : Le mécanisme de la respiration et localisation cellulaire | rédigée, à aligner | 1re-d-svt-r38 (V) |
| 39 | Séance 27 : Dépenses énergétiques produites par la fermentation | rédigée | 1re-d-svt-r39 (V) |
| 40 | (TP15 : Mise en évidence des fermentations alcoolique, acétique…) | rédigée, à aligner | 1re-d-svt-r40 (V) |
| 41 | (TP 13 : Fabrication des boissons alcoolisées, des vinaigres, du biogaz) | rédigée, à aligner | 1re-d-svt-r41 (V) |
| 42 | Séance 28 : Les mécanismes de la fermentation et localisation cellulaire | rédigée, à aligner | 1re-d-svt-r42 (V) |
| 43 | Séance 29 : Rendement énergétique de la respiration et de la fermentation et co… | rédigée, à aligner | 1re-d-svt-r43 (V) |
| 44 | Séance 30 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r44 (V) |
| 45 | Séance 31 : Le captage de l’énergie lumineuse par les végétaux verts. TP 14 : E… | rédigée | 1re-d-svt-r45 (V) |
| 46 | Séance 32 : Mécanisme de la photosynthèse : la phase chimique | rédigée, à aligner | 1re-d-svt-r46 (V) |
| 47 | Séance 33 : Mécanisme de la photosynthèse : la phase photochimique | rédigée, à aligner | 1re-d-svt-r47 (V) |
| 48 | Séance 34 : Importance de la photosynthèse, les réactions de la photosynthèse e… | rédigée, à aligner | 1re-d-svt-r48 (V) |
| 49 | Séance 35 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r49 (V) |
| 50 | Séance 36 : Organisation d’un écosystème | rédigée, à aligner | 1re-d-svt-r50 (V) |
| 51 | Séance 37 : Le flux et la dissipation de l’énergie dans un écosystème | rédigée, à aligner | 1re-d-svt-r51 (V) |
| 52 | Séance 38 : Le cycle biogéochimique du carbone : principaux réservoirs et cycle… | rédigée, à aligner | 1re-d-svt-r52 (V) |
| 53 | Séance 39 : Le cycle biogéochimique du carbone : les modifications du cycle de … | rédigée, à aligner | 1re-d-svt-r53 (V) |
| 54 | Séance 40 : Le cycle biogéochimique de l’azote | rédigée, à aligner | 1re-d-svt-r54 (V) |
| 55 | Séance 41 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r55 (V) |
| 56 | Séance 42 : Le soi | rédigée, à aligner | 1re-d-svt-r56 (V) |
| 57 | Séance 43 : Le non-soi | rédigée, à aligner | 1re-d-svt-r57 (V) |
| 58 | Séance 44 : Les principales cellules immunitaires | rédigée, à aligner | 1re-d-svt-r58 (V) |
| 59 | Séance 45 : Le virus et son mode d’action | rédigée, à aligner | 1re-d-svt-r59 (V) |
| 60 | Séance 46 : La multiplication du virus dans l’organisme ses conséquences et les… | rédigée, à aligner | 1re-d-svt-r60 (V) |
| 61 | Séance 47 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r61 (V) |
| 62 | Séance 48 : La sexualité précoce et ses conséquences | rédigée, à aligner | 1re-d-svt-r62 (V) |
| 63 | Séance 49 : Les mutilations génitales et leurs conséquences sur la santé | rédigée, à aligner | 1re-d-svt-r63 (V) |
| 64 | Séance 50 : La prise des stupéfiants et ses conséquences sur la santé reproduct… | rédigée, à aligner | 1re-d-svt-r64 (V) |
| 65 | Séance 51 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r65 (V) |
| 66 | Séance 52 : L’alimentation équilibrée : définition et la répartition de l’appor… | rédigée, à aligner | 1re-d-svt-r66 (V) |
| 67 | Séance 53 : L’alimentation équilibrée : Un menu équilibré | rédigée, à aligner | 1re-d-svt-r67 (V) |
| 68 | (TP 16 : choix et composition des menus équilibrés) | rédigée, à aligner | 1re-d-svt-r68 (V) |
| 69 | Séance 54 : Les conséquences de la mauvaise alimentation et de l’inactivité phy… | rédigée, à aligner | 1re-d-svt-r69 (V) |
| 70 | Séance 55 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r70 (V) |
| 71 | Séance 56 : L’origine de l’énergie reçue par la planète Terre | rédigée, à aligner | 1re-d-svt-r71 (V) |
| 72 | Séance 57 : Le devenir du rayonnement solaire à la surface de la planète Terre … | rédigée, à aligner | 1re-d-svt-r72 (V) |
| 73 | Séance 58 : Le devenir du rayonnement solaire à la surface de la planète Terre … | rédigée, à aligner | 1re-d-svt-r73 (V) |
| 74 | Séance 59 : L’effet de serre | rédigée, à aligner | 1re-d-svt-r74 (V) |
| 75 | Séance 60 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r75 (V) |
| 76 | Séance 61 : Les causes de l’inégale répartition de l’énergie solaire | rédigée, à aligner | 1re-d-svt-r76 (V) |
| 77 | Séance 62 : Les mouvements atmosphériques | rédigée, à aligner | 1re-d-svt-r77 (V) |
| 78 | Séance 63 : Les mouvements océaniques | rédigée, à aligner | 1re-d-svt-r78 (V) |
| 79 | Séance 64 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r79 (V) |
| 80 | Séance 73 : Les éléments de sismologie : origine et différents types d’ondes si… | rédigée, à aligner | 1re-d-svt-r80 (V) |
| 81 | Séance 74 : Les éléments de sismologie : comportement des ondes sismiques à l’i… | rédigée, à aligner | 1re-d-svt-r81 (V) |
| 82 | Séance 75 : La structure interne de la Terre : Les discontinuités et les envelo… | rédigée, à aligner | 1re-d-svt-r82 (V) |
| 83 | Séance 76 : La structure interne de la Terre : la composition chimique des enve… | rédigée, à aligner | 1re-d-svt-r83 (V) |
| 84 | Séance 77 : L’énergie interne de la Terre | rédigée, à aligner | 1re-d-svt-r84 (V) |
| 85 | Séance 78 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r85 (V) |
| 86 | Séance 65 : L’altération des roches | rédigée, à aligner | 1re-d-svt-r86 (V) |
| 87 | Séance 66 : Le devenir des produits d’altération | rédigée, à aligner | 1re-d-svt-r87 (V) |
| 88 | Séance 67 : Sédimentation | rédigée, à aligner | 1re-d-svt-r88 (V) |
| 89 | Séance 68 : Diagénèse et roches sédimentaires | rédigée, à aligner | 1re-d-svt-r89 (V) |
| 90 | Séance 69 : Séries et cycles sédimentaires | rédigée, à aligner | 1re-d-svt-r90 (V) |
| 91 | Séance 70 : La chronologie relative et ses principes | rédigée, à aligner | 1re-d-svt-r91 (V) |
| 92 | Séance 71 : La reconstitution des milieux sédimentaires | rédigée, à aligner | 1re-d-svt-r92 (V) |
| 93 | Séance 72 : Apprentissage de l’intégration | rédigée, à aligner | 1re-d-svt-r93 (V) |

</details>

<details><summary>Histoire — 26 rédigées sur 26 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | L’Europe de la renaissance | rédigée, à aligner | 1re-d-histoire-renaissance (V) |
| 2 | L’industrialisation de l’Europe | rédigée, à aligner | 1re-d-histoire-industrialisation (V) |
| 3 | Les fondements de l’impérialisme européen | rédigée, à aligner | 1re-d-histoire-imperialisme (V) |
| 4 | Dossier 1 : La deuxième conférence de Berlin | rédigée, à aligner | 1re-d-histoire-deuxieme-conference-berlin (V) |
| 5 | Les conquêtes françaises | rédigée, à aligner | 1re-d-histoire-conquetes-francaises (V) |
| 6 | Les conquêtes anglaises | rédigée, à aligner | 1re-d-histoire-conquetes-anglaises (V) |
| 7 | Les conquêtes des autres puissances | rédigée, à aligner | 1re-d-histoire-conquetes-autres-puissances (V) |
| 8 | Les réactions africaines face aux agressions européennes : résistances et colla… | rédigée, à aligner | 1re-d-histoire-reactions-africaines (V) |
| 9 | L’exploitation économique des colonies | rédigée, à aligner | 1re-d-histoire-exploitation-colonies (V) |
| 10 | La Chine : des traités inégaux à l’éveil du nationalisme | rédigée, à aligner | 1re-d-histoire-chine-traites (V) |
| 11 | L’impérialisme européen en Inde et en Indochine | rédigée, à aligner | 1re-d-histoire-inde-indochine (V) |
| 12 | La Première Guerre mondiale | rédigée, à aligner | 1re-d-histoire-premiere-guerre (V) |
| 13 | Dossier 2 : L’Afrique dans la Première Guerre mondiale | rédigée, à aligner | 1re-d-histoire-afrique-premiere-guerre (V) |
| 14 | Le règlement de la Première Guerre mondiale | rédigée, à aligner | 1re-d-histoire-reglement-premiere-guerre (V) |
| 15 | La crise économique de 1929 | rédigée, à aligner | 1re-d-histoire-crise-1929 (V) |
| 16 | Dossier 3 : La résolution de la crise économique de 1929 | rédigée, à aligner | 1re-d-histoire-resolution-crise-1929 (V) |
| 17 | Les mouvements migratoires des peuples | rédigée, à aligner | 1re-d-histoire-migrations-peuples (V) |
| 18 | La constitution des premières entités politiques | rédigée, à aligner | 1re-d-histoire-premieres-entites-politiques (V) |
| 19 | TD1 : L’organisation d’une chefferie de la localité où se trouve l’établissement | rédigée, à aligner | 1re-d-histoire-td-chefferie (V) |
| 20 | TD2 : Le patrimoine culturel du terroir de l’apprenant | rédigée, à aligner | 1re-d-histoire-td-patrimoine (V) |
| 21 | Le Cameroun au centre des intérêts européens | rédigée, à aligner | 1re-d-histoire-cameroun-interets-europeens (V) |
| 22 | La constitution de l’entité territoriale « Cameroun » au XIXe siècle | rédigée, à aligner | 1re-d-histoire-entite-territoriale-cameroun (V) |
| 23 | Les Camerounais face à une administration étrangère | rédigée, à aligner | 1re-d-histoire-face-administration-etrangere (V) |
| 24 | La partition du Cameroun : une conséquence de la Première Guerre mondiale | rédigée, à aligner | 1re-d-histoire-partition-cameroun (V) |
| 25 | La vie des Camerounais dans le territoire sous administration française | rédigée, à aligner | 1re-d-histoire-vie-administration-francaise (V) |
| 26 | La vie des Camerounais dans le territoire sous administration anglaise | rédigée, à aligner | 1re-d-histoire-vie-administration-anglaise (V) |

</details>

<details><summary>ECM — 18 rédigées sur 18 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Les droits de l’homme | rédigée, à aligner | 1re-d-ecm-r01 (V) |
| 2 | Les institutions de protection des droits de l’homme | rédigée, à aligner | 1re-d-ecm-r02 (V) |
| 3 | TD1 : Etude d’une structure locale de promotion des droits de l’homme. | rédigée, à aligner | 1re-d-ecm-r03 (V) |
| 4 | Le concept d’intégrité morale | rédigée, à aligner | 1re-d-ecm-r04 (V) |
| 5 | Les institutions de promotion et de préservation de l’intégrité morale au Camer… | rédigée, à aligner | 1re-d-ecm-r05 (V) |
| 6 | TD2 : l’intégrité morale en milieu scolaire | rédigée, à aligner | 1re-d-ecm-r06 (V) |
| 7 | Les médias et leur impact sur l’opinion publique | rédigée, à aligner | 1re-d-ecm-r07 (V) |
| 8 | La protection de l’opinion publique au Cameroun | rédigée, à aligner | 1re-d-ecm-r08 (V) |
| 9 | TD3 : La publicité dans les médias | rédigée, à aligner | 1re-d-ecm-r09 (V) |
| 10 | Les atteintes à l’intégrité physique, morale, et au patrimoine | rédigée, à aligner | 1re-d-ecm-r10 (V) |
| 11 | L’Extrémisme violent | rédigée, à aligner | 1re-d-ecm-r11 (V) |
| 12 | La notion de paix | rédigée, à aligner | 1re-d-ecm-r12 (V) |
| 13 | TD4 : Les symboles de la paix au Cameroun (enquêtes) | rédigée, à aligner | 1re-d-ecm-r13 (V) |
| 14 | Les stratégies de promotion de la paix | rédigée, à aligner | 1re-d-ecm-r14 (V) |
| 15 | Le règlement pacifique des différends | rédigée, à aligner | 1re-d-ecm-r15 (V) |
| 16 | Dossier 2 : La lutte contre l’extrémisme violent et l’extrémisme au Cameroun | rédigée, à aligner | 1re-d-ecm-r16 (V) |
| 17 | L’importance du vivre ensemble au Cameroun | rédigée, à aligner | 1re-d-ecm-r17 (V) |
| 18 | Dossier3 : La commission nationale pour la promotion du bilinguisme et du multi… | rédigée, à aligner | 1re-d-ecm-r18 (V) |

</details>

<details><summary>Philosophie — 22 rédigées sur 22 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Définitions de la Philosophie | rédigée, à aligner | 1re-d-philo-definitions (V) |
| 2 | Origine et objet de la Philosophie | rédigée, à aligner | 1re-d-philo-origine-objet (V) |
| 3 | La méthode de la Philosophie | rédigée, à aligner | 1re-d-philo-methode (V) |
| 4 | Importance de la Philosophie | rédigée, à aligner | 1re-d-philo-importance (V) |
| 5 | Rapport entre la Philosophie et la Science | rédigée, à aligner | 1re-d-philo-science (V) |
| 6 | La Philosophie de la période pharaonique | rédigée, à aligner | 1re-d-philo-pharaonique (V) |
| 7 | Les présocratiques : Héraclite et Parménide | rédigée, à aligner | 1re-d-philo-presocratiques (V) |
| 8 | Socrate et Platon | rédigée, à aligner | 1re-d-philo-socrate-platon (V) |
| 9 | Définition | rédigée | 1re-d-philo-definir-logique (V) |
| 10 | Importance de la logique | rédigée, à aligner | 1re-d-philo-logique (V) |
| 11 | Le concept | rédigée | 1re-d-philo-concept (V) |
| 12 | Le jugement | rédigée, à aligner | 1re-d-philo-jugement (V) |
| 13 | Le raisonnement | rédigée, à aligner | 1re-d-philo-raisonnement (V) |
| 14 | les principes logiques de la pensée | rédigée | 1re-d-philo-principes-logiques (V) |
| 15 | Généralités | rédigée | 1re-d-philo-dissertation (V) |
| 16 | Introduction | rédigée | 1re-d-philo-introduction (V) |
| 17 | Thèse | rédigée | 1re-d-philo-these (V) |
| 18 | Antithèse | rédigée | 1re-d-philo-antithese (V) |
| 19 | Synthèse et conclusion | rédigée | 1re-d-philo-synthese-conclusion (V) |
| 20 | Généralités | rédigée | 1re-d-philo-exercice-texte (V) |
| 21 | Réponses aux questions | rédigée | 1re-d-philo-reponses-questions (V) |
| 22 | Essai personnel | rédigée | 1re-d-philo-essai-personnel (V) |

</details>

<details><summary>Informatique — 41 rédigées sur 41 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | L'IA dans les métiers et les filières professionnelles | rédigée, à aligner | 1re-d-info-r01 (V) |
| 2 | Réalisation d’un projet scolaire assisté par l'IA | rédigée, à aligner | 1re-d-info-r02 (V) |
| 3 | Cadre juridique et protection des données face à l'IA | rédigée, à aligner | 1re-d-info-r03 (V) |
| 4 | Biais algorithmiques et équité de l'IA | rédigée, à aligner | 1re-d-info-r04 (V) |
| 5 | Ecriture des algorithmes simples | rédigée, à aligner | 1re-d-info-r05 (V) |
| 6 | Structures itératives | rédigée, à aligner | 1re-d-info-r06 (V) |
| 7 | Structures de données | rédigée, à aligner | 1re-d-info-r07 (V) |
| 8 | Operations sur les tableaux | rédigée, à aligner | 1re-d-info-r08 (V) |
| 9 | Exécution d’un algorithme utilisant les tableaux | rédigée, à aligner | 1re-d-info-r09 (V) |
| 10 | Fonctions et procédures | rédigée, à aligner | 1re-d-info-r10 (V) |
| 11 | Modes de passage des paramètres d’un sous algorithme | rédigée, à aligner | 1re-d-info-r11 (V) |
| 12 | Exécution d’un algorithme intégrant les fonctions et les procédures | rédigée, à aligner | 1re-d-info-r12 (V) |
| 13 | Installation d’un compilateur | rédigée, à aligner | 1re-d-info-r13 (V) |
| 14 | Notion de bibliothèque et de fonctions d’entrée/sortie | rédigée, à aligner | 1re-d-info-r14 (V) |
| 15 | Structures itératives | rédigée, à aligner | 1re-d-info-r15 (V) |
| 16 | Insertion des tableaux et des fichiers multimédias dans une page web | rédigée, à aligner | 1re-d-info-r16 (V) |
| 17 | Création des formulaires | rédigée, à aligner | 1re-d-info-r17 (V) |
| 18 | Mise en forme d’une page web avec le css | rédigée, à aligner | 1re-d-info-r18 (V) |
| 19 | Organisation des dossiers d’un site web | rédigée, à aligner | 1re-d-info-r19 (V) |
| 20 | Introduction au JavaScript | rédigée, à aligner | 1re-d-info-r20 (V) |
| 21 | Variables et Instructions d’entrée/sortie en JavaScript | rédigée, à aligner | 1re-d-info-r21 (V) |
| 22 | Opérations de base en JavaScript | rédigée, à aligner | 1re-d-info-r22 (V) |
| 23 | Traduction des algorithmes en JavaScript | rédigée, à aligner | 1re-d-info-r23 (V) |
| 24 | Fonctions et évènements en JS | rédigée, à aligner | 1re-d-info-r24 (V) |
| 25 | Programmation d’un convertisseur | rédigée, à aligner | 1re-d-info-r25 (V) |
| 26 | Besoins matériels pour l’installation d’un SE | rédigée, à aligner | 1re-d-info-r26 (V) |
| 27 | Installation d’un SE | rédigée, à aligner | 1re-d-info-r27 (V) |
| 28 | Configuration d’un SE | rédigée, à aligner | 1re-d-info-r28 (V) |
| 29 | Introduction à l’invite de commandes | rédigée, à aligner | 1re-d-info-r29 (V) |
| 30 | Utilisation de l’invite de commandes | rédigée, à aligner | 1re-d-info-r30 (V) |
| 31 | Concepts fondamentaux de la sécurité Informatique | rédigée, à aligner | 1re-d-info-r31 (V) |
| 32 | Introduction à la cybercriminalité et la cybersécurité | rédigée, à aligner | 1re-d-info-r32 (V) |
| 33 | Techniques de protection des données | rédigée, à aligner | 1re-d-info-r33 (V) |
| 34 | Notions sur les images numériques | rédigée, à aligner | 1re-d-info-r34 (V) |
| 35 | Calcul de la résolution et de la taille des fichiers multimédias | rédigée, à aligner | 1re-d-info-r35 (V) |
| 36 | Notion d’entreprise | rédigée, à aligner | 1re-d-info-r36 (V) |
| 37 | Introduction au SI (1) | rédigée, à aligner | 1re-d-info-r37 (V) |
| 38 | Introduction au SI (2) | rédigée, à aligner | 1re-d-info-r38 (V) |
| 39 | Notion de base de données | rédigée, à aligner | 1re-d-info-r39 (V) |
| 40 | Notion de table | rédigée, à aligner | 1re-d-info-r40 (V) |
| 41 | Notion de SGBD | rédigée, à aligner | 1re-d-info-r41 (V) |

</details>

<details><summary>Travail manuel — 0 rédigées sur 73 rangs, 70 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Introduction à l’activité sculpturale et définition des concepts | manquante |  |
| 3 | Généralités sur les Arts plastiques : vocabulaire spécifique aux Arts Plastiques | manquante |  |
| 4 | Activités pratiques: vidéo | manquante |  |
| 5 | Activités pratiques: découverte des types de masques | manquante |  |
| 6 | Les Techniques Sculpturales | manquante |  |
| 7 | Activités pratiques: vidéo sur les techniques sculpturales | manquante |  |
| 8 | Activités pratiques | manquante |  |
| 9 | Les formes de représentation des masques et la signification des couleurs | manquante |  |
| 10 | Les formes de représentation des masques et la signification des couleurs (suit… | manquante |  |
| 11 | Les formes de représentation des masques et la signification des couleurs | manquante |  |
| 12 | Activités pratiques: découverte des couleurs | manquante |  |
| 13 | Activités pratiques: les formes de représentantation des masques | manquante |  |
| 14 | Activités Pratiques: vidéo d'illustration | manquante |  |
| 15 | Les étapes de réalisation d’un masque en bois | manquante |  |
| 16 | Activités pratiques : vidéo | manquante |  |
| 17 | Activités pratiques : étapes de réalisation d'un masque en bois | manquante |  |
| 18 | Les étapes de réalisation d’un masque en bois | manquante |  |
| 19 | Conservation et entretien des masques fabriqués | manquante |  |
| 20 | Recherche de marchés et ventes | manquante |  |
| 21 | Techniques de vente | manquante |  |
| 22 | Commercialisation des masques | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Choix du site | manquante |  |
| 3 | Préparation du sol et choix des espèces | manquante |  |
| 4 | Activité pratique: vidéo sur la Préparation du sol et choix des espèces | manquante |  |
| 5 | Activités pratiques , Choix du site pour tubercules et racines | manquante |  |
| 6 | Activités pratiques :préparation du sol pour production de tubercules et racines | manquante |  |
| 7 | Activités pratiques : Préparation du sol pour le semis de tubercules et racines | manquante |  |
| 8 | Activités pratiques , Préparation du sol pour le semis de tubercules et racines | manquante |  |
| 9 | Activités pratiques , vidéo pour Préparation du sol pour le semis de tubercules… | manquante |  |
| 10 | Activités pratiques : Préparation du sol pour le semis de tubercules et racines | manquante |  |
| 11 | Semis de tubercules et racines | manquante |  |
| 12 | Entretien de la plantation de tubercules et racines | manquante |  |
| 13 | Activités pratiques , vidéo sur l'Entretien de la plantation de tubercules et r… | manquante |  |
| 14 | Activités pratiques : Semis de tubercules et racines | manquante |  |
| 15 | Activités pratiques : Entretien de la plantation de tubercules et racines | manquante |  |
| 16 | Activités pratiques : vidéo sur le Semis de tubercules et racines | manquante |  |
| 17 | Activités pratiques : Vidéo sur l' Entretien de la plantation de tubercules et … | manquante |  |
| 18 | La protection de la plantation de tubercules et racines | manquante |  |
| 19 | Activités pratiques : Protection de la plantation de tubercules et racines | manquante |  |
| 20 | La vente de tubercules et racines | manquante |  |
| 21 | Les amendements du sol | manquante |  |
| 22 | Activités pratiques sur la recherche de marchés | manquante |  |
| 23 | Les techniques de vente de tubercules et racines | manquante |  |
| 24 | La vente de tubercules et racines | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Introduction à l'élevage des petits ruminants: Définition des concepts | manquante |  |
| 3 | Introduction à l’élevage des petits ruminants : Identification des races à élev… | manquante |  |
| 4 | Activités pratiques | manquante |  |
| 5 | Activités pratiques: vidéo sur l'installation de la production des petits rumin… | manquante |  |
| 6 | L’installation d’une ferme de petits ruminants : les normes de construction du … | manquante |  |
| 7 | Activités pratiques : vidéo sur la construction du logement des petits ruminants | manquante |  |
| 8 | Activités pratiques sur la construction du logement | manquante |  |
| 9 | L'élevage des petits ruminants : choix des reproducteurs | manquante |  |
| 10 | L’installation d’une ferme de petits ruminants : les normes de construction du … | manquante |  |
| 11 | Activités pratiques : vidéo sur l'installation d'une ferme de petits ruminants | manquante |  |
| 12 | La conduite de l’élevage des petits ruminants : l’entretien et l’alimentation d… | manquante |  |
| 13 | Activités Pratiques:vidéo sur l'alimentation des petis ruminants | manquante |  |
| 14 | Le croisement des reproducteurs | manquante |  |
| 15 | Activités Pratiques : vidéo sur les reproducteurs | manquante |  |
| 16 | Activités Pratiques ;vidéo sur l'entretien et l'alimentation | manquante |  |
| 17 | Les maladies principales des petits ruminants : définition et détermination | manquante |  |
| 18 | Les tchniques de prévention et méthodes de traitement des maladies | manquante |  |
| 19 | Activités pratiques : vidéo des principales maladies des petits ruminants | manquante |  |
| 20 | Activités pratiques : vidéo sur les soins des petits ruminants | manquante |  |
| 21 | Activités pratiques sur les maladies et soins des petits ruminants | manquante |  |
| 22 | Activités pratiques sur l'entretien des petits ruminants | manquante |  |
| 23 | Abattage des petits ruminants | manquante |  |
| 24 | Activités Pratiques sur l'abattage des petits ruminants | manquante |  |
| 25 | l’abattage des petits ruminants: Le processus mise à jeun et d’étourdissement d… | manquante |  |
| 26 | Les techniques de conservation de la viande des petits ruminants | manquante |  |
| 27 | vente des petits ruminants | manquante |  |

</details>

<details><summary>Orientation-conseil — 25 rédigées sur 31 rangs, 6 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact – Présentation du programme-La gestion du temps (scolaire et e… | rédigée | 1re-d-orientation-gestion-temps (V) |
| 2 | Les techniques d’amélioration des performances scolaires : les attitudes scolai… | rédigée | 1re-d-orientation-attitudes-positives (V) |
| 3 | La préparation à long terme | rédigée | 1re-d-orientation-preparation-long-terme (V) |
| 4 | La préparation à moyen terme | rédigée | 1re-d-orientation-preparation-moyen-terme (V) |
| 5 | La préparation à court terme | rédigée | 1re-d-orientation-preparation-court-terme (V) |
| 6 | Les attitudes avant l’examen | rédigée | 1re-d-orientation-avant-examen (V) |
| 7 | Les attitudes pendant l’examen | rédigée | 1re-d-orientation-pendant-examen (V) |
| 8 | Les attitudes après l’examen | rédigée | 1re-d-orientation-apres-examen (V) |
| 9 | Quelques types de déviances sexuelles | rédigée | 1re-d-orientation-deviances-types (V) |
| 10 | L’impact des déviances sexuelles | rédigée | 1re-d-orientation-deviances-impact (V) |
| 11 | La présentation des différents types de substances psycho actives | rédigée | 1re-d-orientation-substances-types (V) |
| 12 | Les conséquences de la consommation des substances psycho actives sur le plan p… | rédigée | 1re-d-orientation-substances-personnel (V) |
| 13 | Les conséquences de la consommation des substances psycho actives sur le plan s… | rédigée | 1re-d-orientation-substances-scolaire (V) |
| 14 | Les conséquences de la consommation des substances psycho actives sur le plan s… | rédigée | 1re-d-orientation-substances-social (V) |
| 15 | Définition des concepts: personnalité- troubles de la personnalité | rédigée | 1re-d-orientation-personnalite (V) |
| 16 | La présentation de quelques troubles de la personnalité (stress, phobie, angois… | rédigée | 1re-d-orientation-troubles-types (V) |
| 17 | Les conséquences des troubles de la personnalité (sur les plans personnel, scol… | rédigée | 1re-d-orientation-troubles-consequences (V) |
| 18 | Définition des concepts : problème personnel, problème relationnel | rédigée | 1re-d-orientation-problemes-concepts (V) |
| 19 | Présentation de quelques problèmes personnels (complexe, boulimie, procrastinat… | rédigée | 1re-d-orientation-problemes-personnels (V) |
| 20 | Quelques solutions aux problèmes personnels | rédigée | 1re-d-orientation-problemes-solutions (V) |
| 21 | Présentation de quelques problèmes relationnels (la trahison, la calomnie, la d… | rédigée | 1re-d-orientation-problemes-relationnels (V) |
| 22 | Quelques solutions aux problèmes relationnels | rédigée | 1re-d-orientation-relationnels-solutions (V) |
| 23 | L’actualité - La pertinence | rédigée | 1re-d-orientation-information-actualite-pertinence (V) |
| 24 | La fiabilité | rédigée | 1re-d-orientation-information-fiabilite (V) |
| 25 | L’’accessibilité | rédigée | 1re-d-orientation-information-accessibilite (V) |
| 26 | L’originalité | manquante |  |
| 27 | La bonne utilisation | manquante |  |
| 28 | La mauvaise utilisation | manquante |  |
| 29 | La mauvaise utilisation ( suite et fin) | manquante |  |
| 30 | Sur le plan personnel | manquante |  |
| 31 | Sur le plan social | manquante |  |

</details>

### Tle A

<details><summary>Français — 90 rédigées sur 142 rangs, 3 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Réception des textes: Stances et poèmes (étude des paratextes) | rédigée, à aligner | tle-a-francais-stances-poemes-paratextes (V) |
| 2 | Réception des textes : Stances et poèmes (Poème ouvroir/fermoir) | rédigée, à aligner | tle-a-francais-stances-poemes-ouvroir-fermoir (V) |
| 3 | Langue française : Le texte poétique (éléments de métrique) | rédigée, à aligner | tle-a-francais-metrique (V) |
| 4 | Production des textes : Commentaire composé (analyse de la consigne) | rédigée, à aligner | tle-a-francais-commentaire-consigne (V) |
| 5 | Production des textes : Commentaire composé (lecture méthodique du texte) | rédigée, à aligner | tle-a-francais-lecture-methodique (V) |
| 6 | Réception des textes : Stances et poèmes (lecture méthodique du texte n°5) | lecture |  |
| 7 | Réception des textes : Stances et poèmes (inscription de l’œuvre dans son conte… | rédigée, à aligner | tle-a-francais-stances-poemes-contexte (V) |
| 8 | Langue française : Les liaisons dans la phrase ( conjonctions de coordination, … | rédigée, à aligner | tle-a-francais-liaisons (V) |
| 9 | Production des textes : Commentaire composé ( rédaction de l’introduction) | rédigée, à aligner | tle-a-francais-introduction-commentaire (V) |
| 10 | Production des textes : Commentaire composé ( rédaction d’un paragraphe) | rédigée, à aligner | tle-a-francais-paragraphe-commentaire (V) |
| 11 | Réception des textes : Le Vieux nègre et la médaille ( étude des paratextes) | rédigée, à aligner | tle-a-francais-vieux-negre-medaille-paratextes (V) |
| 12 | Réception des textes : Le Vieux nègre et la médaille ( étude d’un texte ouvroir) | rédigée, à aligner | tle-a-francais-vieux-negre-medaille-texte-ouvroir (V) |
| 13 | Langue française : Le référent et ses substituts | rédigée, à aligner | tle-a-francais-referent-substituts (V) |
| 14 | Production des textes : Dissertation (plan analytique) : Analyse d’un sujet de … | rédigée, à aligner | tle-a-francais-dissertation-analyse-sujet-analytique (V) |
| 15 | Production des textes : Dissertation (plan dialectique) : Analyse d’un sujet de… | rédigée, à aligner | tle-a-francais-dissertation-analyse-sujet-dialectique (V) |
| 16 | Langue française : Les variétés du français (variations phoniques) | rédigée, à aligner | tle-a-francais-variations-phoniques (V) |
| 17 | Langue française : Les variétés du français (variations syntaxiques ) | rédigée, à aligner | tle-a-francais-variations-syntaxiques (V) |
| 18 | Langue française : Les variétés du français (variations lexicales) | rédigée, à aligner | tle-a-francais-variations-lexicales (V) |
| 19 | Production des textes : Commentaire composé ( formulation de l’idée générale et… | rédigée, à aligner | tle-a-francais-commentaire-idee-generale-centres (V) |
| 20 | Production des textes : Commentaire composé ( combinaison des éléments du fond … | rédigée, à aligner | tle-a-francais-commentaire-idees-procedes (V) |
| 21 | Réception des textes : Stances et poèmes (évaluation de l’étude de l’œuvre) | non-leçon |  |
| 22 | Réception des textes : Groupement de textes (présentation et lecture méthodique… | lecture |  |
| 23 | Langue française : Le texte narratif (caractéristiques et fonctions) | rédigée, à aligner | tle-a-francais-texte-narratif (V) |
| 24 | Production des textes : Commentaire composé ( amélioration de la production d’u… | rédigée, à aligner | tle-a-francais-commentaire-ameliorer-paragraphe (V) |
| 25 | Production des textes : Commentaire composé ( rédaction de la conclusion) | rédigée, à aligner | tle-a-francais-commentaire-conclusion (V) |
| 26 | Langue française : Les énoncés constatifs et les énoncés performatifs | rédigée, à aligner | tle-a-francais-constatifs-performatifs (V) |
| 27 | Langue française : La valeur des modes et des temps ( l’impératif) | rédigée, à aligner | tle-a-francais-valeurs-imperatif (V) |
| 28 | Langue française : Les éléments de phraséologie | rédigée, à aligner | tle-a-francais-phraseologie (V) |
| 29 | Production des textes : Dissertation (plan analytique) : recherche des idées. | rédigée, à aligner | tle-a-francais-dissertation-recherche-idees-analytique (V) |
| 30 | Production des textes : Dissertation (plan dialectique) : recherche des idées | rédigée, à aligner | tle-a-francais-dissertation-recherche-idees-dialectique (V) |
| 31 | Langue française : Les actes locutoire, illocutoire et perlocutoire | rédigée, à aligner | tle-a-francais-actes-de-langage (V) |
| 32 | Langue française : L’hypéronymie, l’hyponymie | rédigée, à aligner | tle-a-francais-hyperonymie (V) |
| 33 | Langue française : La valeur des modes et des temps ( le subjonctif) | rédigée, à aligner | tle-a-francais-valeurs-subjonctif (V) |
| 34 | Langue française : Néologie de sens | rédigée, à aligner | tle-a-francais-neologie-sens (V) |
| 35 | Production des textes : Commentaire composé (élaboration du plan détaillé) | rédigée, à aligner | tle-a-francais-commentaire-plan-detaille (V) |
| 36 | Production des textes : Commentaire composé (amélioration de l’élaboration du p… | rédigée, à aligner | tle-a-francais-commentaire-ameliorer-plan-detaille (V) |
| 37 | Réception des textes : Groupement de textes (lecture méthodique du texte n° 2) | lecture |  |
| 38 | Réception des textes : Groupement de textes (lecture méthodique du texte n° 3) | lecture |  |
| 39 | Production des textes : Activités d’intégration sur la rédaction de l’introduct… | rédigée, à aligner | tle-a-francais-integration-commentaire-introduction (V) |
| 40 | Production des textes : Activités d’intégration sur la rédaction d’un paragraph… | rédigée, à aligner | tle-a-francais-integration-commentaire-paragraphe (V) |
| 41 | Production des textes : Activités d’intégration sur la conclusion de commentair… | rédigée, à aligner | tle-a-francais-integration-commentaire-conclusion (V) |
| 42 | Langue française : Le texte descriptif (caractéristiques et fonctions) | rédigée, à aligner | tle-a-francais-texte-descriptif (V) |
| 43 | Production des textes : Dissertation (plan analytique) : | rédigée, à aligner | tle-a-francais-dissertation-plan-analytique (V) |
| 44 | Elaboration d’un plan détaillé | rédigée, à aligner | tle-a-francais-dissertation-plan-detaille-dialectique (V) |
| 45 | Production des textes : Dissertation (plan dialectique) : | rédigée | tle-a-francais-plan-dialectique (V) |
| 46 | Réception des textes : Le Vieux nègre et la médaille (contrôle de lecture et co… | non-leçon |  |
| 47 | Réception des textes : Le Vieux nègre et la médaille ( négociation du projet d’… | non-leçon |  |
| 48 | Production des textes : Activités d’intégration sur l’analyse d’un sujet de dis… | rédigée, à aligner | tle-a-francais-integration-dissertation-analyse-sujet (V) |
| 49 | Production des textes : Activités d’intégration sur la recherche des idées | rédigée, à aligner | tle-a-francais-integration-dissertation-recherche-idees (V) |
| 50 | Production des textes : Activités d’intégration sur la production du plan détai… | rédigée, à aligner | tle-a-francais-integration-dissertation-plan-detaille (V) |
| 51 | Réception des textes : Le Vieux nègre et la médaille ( Lecture méthodique 1) | lecture |  |
| 52 | Réception des textes : Le Vieux nègre et la médaille ( Lecture méthodique 2) | lecture |  |
| 53 | Langue française : Le texte argumentatif (caractéristiques) | rédigée, à aligner | tle-a-francais-texte-argumentatif (V) |
| 54 | Compte-rendu | non-leçon |  |
| 55 | Remédiation | non-leçon |  |
| 56 | Réception des textes : Le Vieux nègre et la médaille ( Lecture méthodique 3) | lecture |  |
| 57 | Réception des textes : Le Vieux nègre et la médaille ( Lecture méthodique 4) | lecture |  |
| 58 | Langue française : La synonymie, l’antonymie | rédigée, à aligner | tle-a-francais-synonymie-antonymie (V) |
| 59 | Production des textes : Dissertation (Rédaction de l’introduction) | rédigée, à aligner | tle-a-francais-dissertation-introduction (V) |
| 60 | Production des textes : Dissertation (amélioration de la rédaction de l’introdu… | rédigée, à aligner | tle-a-francais-dissertation-amelioration-introduction (V) |
| 61 | Réception des textes : Le Vieux nègre et la médaille (Lecture méthodique 5) | lecture |  |
| 62 | Réception des textes : Le Vieux nègre et la médaille (Lecture méthodique 6) | lecture |  |
| 63 | Langue française : Le texte argumentatif (stratégies) | rédigée, à aligner | tle-a-francais-strategies-argumentatives (V) |
| 64 | Production des textes : Dissertation ( Rédaction d’un paragraphe : idée, argume… | rédigée, à aligner | tle-a-francais-dissertation-paragraphe (V) |
| 65 | Production des textes : Dissertation (Rédaction d’un paragraphe : insertion des… | rédigée, à aligner | tle-a-francais-dissertation-citations-transitions (V) |
| 66 | Réception des textes (inscription de l’œuvre dans son contexte) | rédigée, à aligner | tle-a-francais-vieux-negre-medaille-contexte (V) |
| 67 | Réception des textes : Evaluation de l’étude de l’œuvre | non-leçon |  |
| 68 | Langue française : Les emprunts | rédigée | tle-a-francais-emprunts (V) |
| 69 | Production des textes : rédaction de la conclusion d’un sujet de dissertation | rédigée, à aligner | tle-a-francais-dissertation-conclusion (V) |
| 70 | Production des textes : Amélioration de la rédaction de la conclusion d’un suje… | rédigée, à aligner | tle-a-francais-dissertation-amelioration-conclusion (V) |
| 71 | Réception des textes : Groupement de textes (présentation et lecture méthodique… | lecture |  |
| 72 | Réception des textes : Groupement de textes (lecture méthodique n°2) | lecture |  |
| 73 | Production des textes : Activités d’intégration sur la rédaction de l’introduct… | rédigée, à aligner | tle-a-francais-integration-dissertation-introduction (V) |
| 74 | Production des textes : Activités d’intégration sur la production d’un paragrap… | rédigée, à aligner | tle-a-francais-integration-dissertation-paragraphe (V) |
| 75 | Production des textes : Activités d’intégration sur la production d’une conclus… | rédigée, à aligner | tle-a-francais-integration-dissertation-conclusion (V) |
| 76 | Réception des textes : Groupement de textes (lecture méthodique n°3) | lecture |  |
| 77 | Réception des textes : Groupement de textes (lecture méthodique n°4) | lecture |  |
| 78 | Réception des textes : Groupement de textes (Bilan de l’étude) | non-leçon |  |
| 79 | Compte-rendu | non-leçon |  |
| 80 | Remédiation | non-leçon |  |
| 81 | Réception des textes : Stances et poèmes (contrôle de lecture et compte-rendu) | non-leçon |  |
| 82 | Réception des textes : Stances et poèmes (Négociation du projet d’étude) | non-leçon |  |
| 83 | Production des textes : Activités d’intégration sur l’analyse de la consigne et… | rédigée, à aligner | tle-a-francais-integration-commentaire-analyse-texte (V) |
| 84 | Production des textes : Activités d’intégration sur la formulation de l’idée gé… | rédigée, à aligner | tle-a-francais-integration-commentaire-idee-generale (V) |
| 85 | Production des textes : Activités d’intégration sur l’ élaboration du plan déta… | rédigée, à aligner | tle-a-francais-integration-commentaire-plan-detaille (V) |
| 86 | Réception des textes : Stances et poèmes (lecture méthodique du texte n°1) | rédigée, à aligner | tle-a-francais-stances-poemes-lecture-methodique-vase-brise (V) |
| 87 | Réception des textes : Stances et poèmes (lecture méthodique du texte n°2) | lecture |  |
| 88 | Langue française : Les tonalités lyrique et satirique | rédigée, à aligner | tle-a-francais-tonalites-lyrique-satirique (V) |
| 89 | Compte rendu | non-leçon |  |
| 90 | Remédiation | non-leçon |  |
| 91 | Réception des textes : Stances et poèmes (lecture méthodique du texte n°3) | lecture |  |
| 92 | Réception des textes : Stances et poèmes (lecture méthodique du texte n°4) | lecture |  |
| 93 | Langue française : Les actes de parole (contenus manifestes et contenus latents) | rédigée, à aligner | tle-a-francais-actes-de-parole-implicite (V) |
| 94 | Production des textes : Exposé oral (préparation) | rédigée, à aligner | tle-a-francais-expose-oral-preparation (V) |
| 95 | Production des textes : Exposé oral (présentation) | rédigée, à aligner | tle-a-francais-expose-oral-presentation (V) |
| 96 | Réception des textes : Groupement de textes (lecture méthodique du texte n° 4) | lecture |  |
| 97 | Réception des textes : Groupement de textes (bilan du groupement de textes) | non-leçon |  |
| 98 | Langue française : Le texte narratif (les types de focalisation) | rédigée, à aligner | tle-a-francais-focalisation (V) |
| 99 | Compte rendu | non-leçon |  |
| 100 | Remédiation | non-leçon |  |
| 101 | Réception des textes : Ngum a Jemea (activités augurales) | rédigée, à aligner | tle-a-francais-ngum-a-jemea-activites-augurales (V) |
| 102 | Réception des textes : Ngum a Jemea (texte ouvroir) | lecture |  |
| 103 | Langue française : Le texte théâtral (dialogue, monologue et tirade) | rédigée, à aligner | tle-a-francais-texte-theatral (V) |
| 104 | Production des textes : Contraction de texte (structure argumentative du texte) | rédigée, à aligner | tle-a-francais-contraction-structure-argumentative (V) |
| 105 | Production des textes : Contraction de texte (techniques de réduction) | rédigée | tle-a-francais-contraction-resume (V) |
| 106 | Langue française : Les liaisons dans la phrase (adverbes de liaison, locutions … | rédigée, à aligner | tle-a-francais-liaisons-adverbes (V) |
| 107 | Langue française : Les abréviations (troncation, abréviations) | rédigée, à aligner | tle-a-francais-abreviations (V) |
| 108 | Langue française : Les tonalités dramatique, tragique, polémique, épique | rédigée, à aligner | tle-a-francais-tonalites-epique-polemique (V) |
| 109 | Production des textes : Contraction de texte (techniques de rédaction du résumé) | rédigée, à aligner | tle-a-francais-contraction-techniques-redaction-resume (V) |
| 110 | Production des textes : Contraction de texte ( rédaction du résumé) | rédigée, à aligner | tle-a-francais-contraction-redaction-resume (V) |
| 111 | Réception des textes : Ngum a Jemea (contrôle de lecture et compte-rendu) | non-leçon |  |
| 112 | Réception des textes : Ngum a Jemea (négociation du projet d’étude) | non-leçon |  |
| 113 | Langue française : Les tonalités pathétique et ironique | rédigée | tle-a-francais-tonalites (V) |
| 114 | Production des textes : Contraction de texte (amélioration de la rédaction du r… | rédigée, à aligner | tle-a-francais-contraction-amelioration-resume (V) |
| 115 | Réception des textes : Ngum a Jemea (lecture méthodique n°1) | lecture |  |
| 116 | Réception des textes : Ngum a Jemea (lecture méthodique n°2) | lecture |  |
| 117 | Production des textes : Activités d’intégration sur la structure argumentative … | rédigée, à aligner | tle-a-francais-integration-contraction-structure-resume (V) |
| 118 | Production des textes : Activités d’intégration sur la reformulation des idées … | rédigée, à aligner | tle-a-francais-integration-contraction-reformulation (V) |
| 119 | Production des textes : Activités d’intégration sur la rédaction du résumé | rédigée, à aligner | tle-a-francais-integration-contraction-redaction-resume (V) |
| 120 | Réception des textes : Ngum a Jemea (lecture méthodique n°3) | lecture |  |
| 121 | Réception des textes : Ngum a Jemea (lecture méthodique n°4) | lecture |  |
| 122 | Langue française : Le texte explicatif (caractéristiques et visées) | rédigée, à aligner | tle-a-francais-texte-explicatif-visees (V) |
| 123 | Compte rendu | non-leçon |  |
| 124 | Remédiation | non-leçon |  |
| 125 | Réception des textes : Ngum a Jemea (lecture méthodique n°5) | lecture |  |
| 126 | Réception des textes : Ngum a Jemea (lecture méthodique n°6) | lecture |  |
| 127 | Langue française : Les abréviations (siglaison, apocope, aphérèse) | manquante |  |
| 128 | Production des textes : Contraction de texte (structure argumentative du texte) | doublon (rang 104) |  |
| 129 | Production des textes : Contraction de texte (technique de réduction) | rédigée, à aligner | tle-a-francais-contraction-techniques-reduction (V) |
| 130 | Réception des textes : Ngum a Jemea (exposé 1) | manquante |  |
| 131 | Réception des textes : Ngum a Jemea (exposé 2) | manquante |  |
| 132 | Production des textes : Contraction de texte ( technique de rédaction de l’anal… | rédigée, à aligner | tle-a-francais-contraction-technique-analyse (V) |
| 133 | Production des textes : Contraction de texte ( Rédaction de l’analyse) | rédigée | tle-a-francais-contraction-analyse (V) |
| 134 | : Réception des textes : Ngum a Jemea (inscription de l’œuvre dans son contexte) | rédigée, à aligner | tle-a-francais-ngum-a-jemea-contexte (V) |
| 135 | Réception des textes : Ngum a Jemea (évaluation de l’étude de l’œuvre) | non-leçon |  |
| 136 | Production des textes : Contraction de texte (rédaction de l’analyse) | rédigée, à aligner | tle-a-francais-contraction-redaction-analyse (V) |
| 137 | Production des textes : Contraction de texte (amélioration de la rédaction de l… | rédigée, à aligner | tle-a-francais-contraction-amelioration-analyse (V) |
| 138 | Production des textes : Activités d’intégration sur la structure argumentative … | rédigée, à aligner | tle-a-francais-integration-contraction-structure-analyse (V) |
| 139 | Production des textes : Activités d’intégration sur la reformulation des idées … | rédigée, à aligner | tle-a-francais-integration-contraction-technique-analyse (V) |
| 140 | Production des textes : Activités d’intégration sur la rédaction d’une analyse … | rédigée, à aligner | tle-a-francais-integration-contraction-redaction-analyse (V) |
| 141 | Compte rendu | non-leçon |  |
| 142 | Remédiation | non-leçon |  |

</details>

<details><summary>Anglais — 32 rédigées sur 66 rangs, 29 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Listening: Texts about undergoing a job interview. | manquante |  |
| 2 | Grammar: Revise the problem areas in grammar. | manquante |  |
| 3 | Vocabulary: Words and expressions related to undergoing a job interview. | rédigée, à aligner | tle-a-anglais-job-interview (V) |
| 4 | Speaking: Exchanges information about applying for a passport. | manquante |  |
| 5 | Grammar: Review tenses in the previous years + present perfect continuous and f… | rédigée, à aligner | tle-a-anglais-tenses (V) |
| 6 | Vocabulary: Words and expressions related to applying for a passport. | rédigée, à aligner | tle-a-anglais-passport (V) |
| 7 | Reading: Texts on recreational activities. | rédigée, à aligner | tle-a-anglais-reading-recreation (V) |
| 8 | Grammar: Revise question tags. | rédigée, à aligner | tle-a-anglais-question-tags (V) |
| 9 | Vocabulary: Words and expressions related to recreational activities. | manquante |  |
| 10 | Grammar: Phrasal verbs and prepositional phrases. | rédigée, à aligner | tle-a-anglais-phrasal-verbs (V) |
| 11 | Words and expressions related to anticipating one's second language needs at wo… | manquante |  |
| 12 | Writing: Writes compositions about anticipating one's second language needs at … | rédigée | tle-a-anglais-writing-second-language-work (V) |
| 13 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 14 | Listening: Texts on comparing prices or quality to determine the best buys for … | manquante |  |
| 15 | Grammar: Adverbs (for, since, ago, after, afterwards, etc.). | rédigée, à aligner | tle-a-anglais-adverbs-time (V) |
| 16 | Vocabulary: Words and expressions related to comparing prices or quality to det… | rédigée, à aligner | tle-a-anglais-best-buys (V) |
| 17 | Speaking: Exchanges information about using banking services. | rédigée, à aligner | tle-a-anglais-banking (V) |
| 18 | Grammar: Construct complex sentences: coordination, subordination. | rédigée | tle-a-anglais-complex-sentences (V) |
| 19 | Vocabulary: Words and expressions related to banking services. | manquante |  |
| 20 | Reading: Texts on helping with fund-raising activities/support groups in the ac… | rédigée | tle-a-anglais-reading-fund-raising (V) |
| 21 | Grammar: Expressing preferences. | rédigée | tle-a-anglais-grammar-preferences (V) |
| 22 | Vocabulary: Words and expressions related to helping with fund-raising activiti… | manquante |  |
| 23 | Grammar: Other forms of comparing, e.g. double, degree, equality, etc. | rédigée | tle-a-anglais-comparing (V) |
| 24 | Vocabulary: Words and expressions related to taking part and managing time in c… | manquante |  |
| 25 | Writing: Writes compositions on taking part and managing time in community/work… | rédigée | tle-a-anglais-writing-managing-time (V) |
| 26 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 27 | Listening: Texts on keeping informed about health problems related to drugs, to… | rédigée | tle-a-anglais-listening-drugs-ageing (V) |
| 28 | Grammar: Revise clauses. | manquante |  |
| 29 | Vocabulary: Words and expressions related to keeping informed about health prob… | manquante |  |
| 30 | Speaking:Exchanges information about preventing communicable diseases in school… | rédigée | tle-a-anglais-speaking-communicable-diseases (V) |
| 31 | Grammar: Direct and indirect speech. | manquante |  |
| 32 | Vocabulary: Words and expressions related to preventing communicable diseases i… | manquante |  |
| 33 | Reading: Texts about environmental issues like climate change and global warmin… | rédigée | tle-a-anglais-reading-climate-change (V) |
| 34 | Grammar: 1st, 2nd, and 3rd conditionals. | rédigée | tle-a-anglais-conditionals (V) |
| 35 | Vocabulary: Words and expressions related to environmental issues like climate … | manquante |  |
| 36 | Grammar: More difficult structures with adjectives: How + adj, the superlative,… | rédigée | tle-a-anglais-grammar-adjective-structures (V) |
| 37 | Vocabulary: Words and expressions related to garbage collection, disposal, and … | manquante |  |
| 38 | Writing: Writes compositions on garbage collection, disposal, and recycling ser… | rédigée | tle-a-anglais-composition (V) |
| 39 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 40 | Listening: Texts on volunteering in gender equality promotion activities. | rédigée | tle-a-anglais-listening-gender-equality-volunteering (V) |
| 41 | Grammar: Revision: Direct and indirect speech. | rédigée | tle-a-anglais-reported-speech (V) |
| 42 | Vocabulary: Words and expressions related to volunteering in gender equality pr… | manquante |  |
| 43 | Speaking: Exchanges information on participating in training activities/courses… | rédigée | tle-a-anglais-speaking-democracy-training (V) |
| 44 | Grammar: Phrasal verbs. | manquante |  |
| 45 | Vocabulary: Words and expressions related to training activities/courses on dem… | manquante |  |
| 46 | Reading: Texts about taking part in polls/surveys. | rédigée | tle-a-anglais-reading-polls-surveys (V) |
| 47 | Grammar: Sequence of tenses, word order. | rédigée | tle-a-anglais-grammar-sequence-tenses-word-order (V) |
| 48 | Vocabulary: Words and expressions related to polls/surveys. | manquante |  |
| 49 | Grammar: Review phrasal verbs in simple expressions of purpose. | manquante |  |
| 50 | Vocabulary: Words and expresssions related to campaigning and voting for leader… | manquante |  |
| 51 | Writing: Writes compositions on campaigning and voting for leaders. | rédigée | tle-a-anglais-writing-campaigning-voting (V) |
| 52 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 53 | Listening: Texts about subscribing to service packages (telephone/internet serv… | rédigée | tle-a-anglais-listening-service-packages (V) |
| 54 | Grammar: General revision. | manquante |  |
| 55 | Vocabulary: Words and expressions related to exploiting service packages (telep… | manquante |  |
| 56 | Speaking: Exchanges information on using ICTs to enhance work or learning. | rédigée | tle-a-anglais-speaking-icts-learning (V) |
| 57 | General revision: Revise previous aspects of grammar. | manquante |  |
| 58 | Vocabulary: Words and expressions related to using ICTs to enhance work or lear… | manquante |  |
| 59 | Reading: Texts on using ICTs as recreational resources at home or in the commun… | rédigée | tle-a-anglais-reading-icts-recreation (V) |
| 60 | Grammar: The active and passive voices. | rédigée | tle-a-anglais-passive-voice (V) |
| 61 | Vocabulary: Words and expressions related to using ICTs as recreational resourc… | manquante |  |
| 62 | Grammar: General revision. | manquante |  |
| 63 | Vocabulary: Words and expressions related to difficulties with the use of ICTs … | manquante |  |
| 64 | Writing: Writes compositions on difficulties with the use of ICTs at work or fo… | rédigée | tle-a-anglais-writing-ict-difficulties (V) |
| 65 | General revision | manquante |  |
| 66 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |

</details>

<details><summary>Mathématiques — 43 rédigées sur 43 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Équations et inéquations de degré 3 dans IR. | rédigée, à aligner | tle-a-maths-r01 (V) |
| 2 | Équations et inéquations faisant intervenir des inconnues auxiliaires. | rédigée, à aligner | tle-a-maths-r02 (V) |
| 3 | Systèmes linéaires d’équations dans IR² | rédigée, à aligner | tle-a-maths-r03 (V) |
| 4 | Systèmes linéaires d’équations dans IR3 | rédigée, à aligner | tle-a-maths-r04 (V) |
| 5 | Activités d'intégration | rédigée, à aligner | tle-a-maths-r05 (V) |
| 6 | Limite d’une fonction en l’infini | rédigée, à aligner | tle-a-maths-r06 (V) |
| 7 | Limite d’une fonction en un réel | rédigée, à aligner | tle-a-maths-r07 (V) |
| 8 | Limite d’une fonction à droite et à gauche d’un réel | rédigée, à aligner | tle-a-maths-r08 (V) |
| 9 | Limites et opérations | rédigée, à aligner | tle-a-maths-r09 (V) |
| 10 | Continuité | rédigée, à aligner | tle-a-maths-r10 (V) |
| 11 | Types de représentations graphiques d’une série statistique | rédigée, à aligner | tle-a-maths-r11 (V) |
| 12 | Caractéristiques de position: mode, médiane, moyenne, quartile, décile | rédigée, à aligner | tle-a-maths-r12 (V) |
| 13 | Série statistique à deux caractères. | rédigée, à aligner | tle-a-maths-r13 (V) |
| 14 | Ajustement linéaire. | rédigée, à aligner | tle-a-maths-r14 (V) |
| 15 | Dérivées usuelles. | rédigée, à aligner | tle-a-maths-r15 (V) |
| 16 | Dérivées des fonctions composées. | rédigée, à aligner | tle-a-maths-r16 (V) |
| 17 | Activités d'intégration | rédigée, à aligner | tle-a-maths-r17 (V) |
| 18 | Dérivée et sens de variation | rédigée, à aligner | tle-a-maths-r18 (V) |
| 19 | Centre de symétrie, axe de symétrie | rédigée, à aligner | tle-a-maths-r19 (V) |
| 20 | Asymptotes | rédigée, à aligner | tle-a-maths-r20 (V) |
| 21 | Primitives des fonctions usuelles | rédigée, à aligner | tle-a-maths-r21 (V) |
| 22 | Activités d'intégration | rédigée, à aligner | tle-a-maths-r22 (V) |
| 23 | Définition : ensemble de définition; propriétés algébriques | rédigée, à aligner | tle-a-maths-r23 (V) |
| 24 | Équations, inéquations et systèmes ayant pour inconnue auxiliaire ln. | rédigée, à aligner | tle-a-maths-r24 (V) |
| 25 | Limites usuelles. | rédigée, à aligner | tle-a-maths-r25 (V) |
| 26 | Dérivée et primitives | rédigée, à aligner | tle-a-maths-r26 (V) |
| 27 | Définition : ensemble de définition; propriétés algébriques | rédigée, à aligner | tle-a-maths-r27 (V) |
| 28 | Équations du type 𝑙𝑛𝑥 = 𝑦 ou 𝑒x =𝑦 | rédigée, à aligner | tle-a-maths-r28 (V) |
| 29 | Équations, inéquations et systèmes ayant pour inconnue auxiliaire ex | rédigée, à aligner | tle-a-maths-r29 (V) |
| 30 | Définition : ensemble de définition; propriétés algébriques | rédigée, à aligner | tle-a-maths-r30 (V) |
| 31 | Équations du type 𝑙𝑛𝑥 = 𝑦 ou 𝑒x =𝑦 | rédigée, à aligner | tle-a-maths-r31 (V) |
| 32 | Équations, inéquations et systèmes ayant pour inconnue auxiliaire ex | rédigée, à aligner | tle-a-maths-r32 (V) |
| 33 | Dérivées et primitives | rédigée, à aligner | tle-a-maths-r33 (V) |
| 34 | Limites usuelles | rédigée, à aligner | tle-a-maths-r34 (V) |
| 35 | Dérivées et primitives | rédigée, à aligner | tle-a-maths-r35 (V) |
| 36 | Limites usuelles | rédigée, à aligner | tle-a-maths-r36 (V) |
| 37 | Activités d'intégration | rédigée, à aligner | tle-a-maths-r37 (V) |
| 38 | Vocabulaire des événements. | rédigée, à aligner | tle-a-maths-r38 (V) |
| 39 | Propriétés des probabilités | rédigée, à aligner | tle-a-maths-r39 (V) |
| 40 | Fonctions polynômes. | rédigée, à aligner | tle-a-maths-r40 (V) |
| 41 | Fonctions rationnelles. | rédigée, à aligner | tle-a-maths-r41 (V) |
| 42 | Fonctions logarithmes népériens et exponentielles. | rédigée, à aligner | tle-a-maths-r42 (V) |
| 43 | Activités d'intégration | rédigée, à aligner | tle-a-maths-r43 (V) |

</details>

<details><summary>Histoire — 28 rédigées sur 28 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | La Deuxième Guerre mondiale | rédigée, à aligner | tle-a-histoire-seconde-guerre (V) |
| 2 | Les conséquences de la Deuxième Guerre mondiale et la naissance de l’ONU | rédigée, à aligner | tle-a-histoire-consequences-onu (V) |
| 3 | TD 1 : L’Afrique dans la Deuxième Guerre mondiale | rédigée, à aligner | tle-a-histoire-afrique-deuxieme-guerre (V) |
| 4 | Dossier 1 : Le rôle du Cameroun dans la Deuxième Guerre mondiale | rédigée, à aligner | tle-a-histoire-cameroun-deuxieme-guerre (V) |
| 5 | L’Europe sous l’influence des deux supergrands | rédigée, à aligner | tle-a-histoire-supergrands (V) |
| 6 | L’Europe sous l’influence du vent de l’Est | rédigée, à aligner | tle-a-histoire-vent-est (V) |
| 7 | La Chine de la révolution culturelle à l’émergence économique | rédigée, à aligner | tle-a-histoire-chine (V) |
| 8 | Dossier 2 : Les grandes figures de la Chine moderne | rédigée, à aligner | tle-a-histoire-figures-chine (V) |
| 9 | La décolonisation de l’Asie du Sud-est | rédigée, à aligner | tle-a-histoire-decolonisation-asie (V) |
| 10 | Le problème israélo-palestinien : une poudrière au Proche-Orient | rédigée, à aligner | tle-a-histoire-israelo-palestinien (V) |
| 11 | Les conflits du Moyen-Orient et du Golfe Persique | rédigée, à aligner | tle-a-histoire-moyen-orient-golfe (V) |
| 12 | L’Amérique des révolutions marxistes | rédigée, à aligner | tle-a-histoire-amerique-revolutions (V) |
| 13 | L’émancipation des territoires britanniques : cas du Ghana et du Kenya | rédigée, à aligner | tle-a-histoire-ghana-kenya (V) |
| 14 | L’émancipation des territoires français : cas de l’Algérie et du Congo Brazzavi… | rédigée, à aligner | tle-a-histoire-algerie-congo (V) |
| 15 | Dossier 3 : L’indépendance de la Guinée Conakry | rédigée, à aligner | tle-a-histoire-guinee-conakry (V) |
| 16 | L’émancipation des autres territoires : cas de l’Angola et de la Guinée Equator… | rédigée, à aligner | tle-a-histoire-angola-guinee-equatoriale (V) |
| 17 | Dossier 4 : Le Congo Belge : de l’émancipation aux problèmes postindépendance | rédigée, à aligner | tle-a-histoire-congo-belge (V) |
| 18 | L’Afrique sous l’emprise du néocolonialisme | rédigée, à aligner | tle-a-histoire-neocolonialisme (V) |
| 19 | Dossier 5 : Le terrorisme et les replis identitaires | rédigée, à aligner | tle-a-histoire-terrorisme-replis-identitaires (V) |
| 20 | Les grandes découvertes scientifiques | rédigée, à aligner | tle-a-histoire-grandes-decouvertes (V) |
| 21 | Les grandes innovations techniques | rédigée, à aligner | tle-a-histoire-innovations-techniques (V) |
| 22 | La tutelle de l’ONU sur le Cameroun | rédigée, à aligner | tle-a-histoire-tutelle-onu (V) |
| 23 | Le nationalisme camerounais après la Deuxième Guerre mondiale | rédigée, à aligner | tle-a-histoire-nationalisme-camerounais (V) |
| 24 | Dossier 6 : Les grandes figures du nationalisme camerounais | rédigée, à aligner | tle-a-histoire-figures-nationalisme (V) |
| 25 | Le Cameroun de 1960 à 1982 | rédigée, à aligner | tle-a-histoire-cameroun-1960-1982 (V) |
| 26 | Dossier 7. Ahmadou Ahidjo : l’homme et l’œuvre | rédigée, à aligner | tle-a-histoire-ahidjo (V) |
| 27 | Le Cameroun de 1982 à nos jours | rédigée, à aligner | tle-a-histoire-cameroun-1982-nos-jours (V) |
| 28 | Dossier 8 : Paul Biya : l’homme et l’œuvre | rédigée, à aligner | tle-a-histoire-paul-biya (V) |

</details>

<details><summary>Géographie — 25 rédigées sur 25 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | La diversité physique du Cameroun | rédigée, à aligner | tle-a-geo-diversite-physique (V) |
| 2 | TP1 : Construction d’une carte physique duCameroun | rédigée, à aligner | tle-a-geo-tp-carte-physique (V) |
| 3 | Les grands groupes humains | rédigée, à aligner | tle-a-geo-groupes-humains (V) |
| 4 | TP2 : Construction et lecture de la carte de la répartition de la population du… | rédigée, à aligner | tle-a-geo-tp-carte-population (V) |
| 5 | Les villes du Cameroun | rédigée, à aligner | tle-a-geo-villes (V) |
| 6 | L’agriculture traditionnelle : De grandes améliorations | rédigée, à aligner | tle-a-geo-agriculture-traditionnelle (V) |
| 7 | Les transformations de l’élevage et de la pêche traditionnelle | rédigée, à aligner | tle-a-geo-elevage-peche (V) |
| 8 | Dossier 1: Le role de l'Etat dans le développement des activités agropastorales… | rédigée, à aligner | tle-a-geo-role-etat-agropastoral (V) |
| 9 | L’évolution de l’artisanat | rédigée, à aligner | tle-a-geo-artisanat (V) |
| 10 | L’agriculture des grandes plantations | rédigée, à aligner | tle-a-geo-grandes-plantations (V) |
| 11 | Dossier 2 : La main d’œuvre dans les grandes plantations | rédigée, à aligner | tle-a-geo-main-oeuvre-plantations (V) |
| 12 | L’industrie | rédigée, à aligner | tle-a-geo-industrie (V) |
| 13 | TP3 : Construction d’un cercle | rédigée, à aligner | tle-a-geo-tp-diagramme-circulaire (V) |
| 14 | Les échanges inter-régionaux au Cameroun | rédigée, à aligner | tle-a-geo-echanges-interregionaux (V) |
| 15 | TP4 : Carte des flux inter-régionaux au Cameroun | rédigée, à aligner | tle-a-geo-tp-carte-flux (V) |
| 16 | Les facteurs de la mondialisation | rédigée, à aligner | tle-a-geo-facteurs-mondialisation (V) |
| 17 | Le fonctionnement de la mondialisation | rédigée, à aligner | tle-a-geo-fonctionnement-mondialisation (V) |
| 18 | Dossier 3 : Le commerce équitable | rédigée, à aligner | tle-a-geo-commerce-equitable (V) |
| 19 | Dossier 4 : Les problèmes liés à la mondialisation | rédigée, à aligner | tle-a-geo-problemes-mondialisation (V) |
| 20 | Les foyers moteurs de l’économie mondiale | rédigée, à aligner | tle-a-geo-foyers-moteurs (V) |
| 21 | Les foyers économiques en expansion | rédigée, à aligner | tle-a-geo-foyers-expansion (V) |
| 22 | Les pays au décollage économique difficile | rédigée, à aligner | tle-a-geo-pays-decollage-difficile (V) |
| 23 | TP5 : Les foyers de la mondialisation | rédigée, à aligner | tle-a-geo-tp-foyers-mondialisation (V) |
| 24 | Les échanges du Cameroun avec l’extérieur | rédigée, à aligner | tle-a-geo-echanges-exterieurs (V) |
| 25 | Dossier 5 : Les marchés frontaliers du Cameroun | rédigée, à aligner | tle-a-geo-marches-frontaliers (V) |

</details>

<details><summary>ECM — 17 rédigées sur 17 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Le concept de Relations Internationales | rédigée, à aligner | tle-a-ecm-r01 (V) |
| 2 | Les Aspects et les formes de la coopération internationales | rédigée, à aligner | tle-a-ecm-r02 (V) |
| 3 | Dossier 1 : L’assistance humanitaire. | rédigée, à aligner | tle-a-ecm-r03 (V) |
| 4 | Les principes de la diplomatie camerounaise | rédigée, à aligner | tle-a-ecm-r04 (V) |
| 5 | le Cameroun et l’Organisation des nations unies | rédigée, à aligner | tle-a-ecm-r05 (V) |
| 6 | Dossier 2 : La participation du Cameroun dans les missions des Nations Unies | rédigée, à aligner | tle-a-ecm-r06 (V) |
| 7 | Le Cameroun et l’Union Européenne | rédigée, à aligner | tle-a-ecm-r07 (V) |
| 8 | Le Cameroun et l’organisation Internationale de la Francophonie, le Commonwealt… | rédigée, à aligner | tle-a-ecm-r08 (V) |
| 9 | Le Cameroun et la France, le Cameroun et la Grande Bretagne. | rédigée, à aligner | tle-a-ecm-r09 (V) |
| 10 | Le Cameroun et les pays asiatiques : la Chine, le Japon | rédigée, à aligner | tle-a-ecm-r10 (V) |
| 11 | Le Cameroun et les pays d’Amérique : USA, Brésil | rédigée, à aligner | tle-a-ecm-r11 (V) |
| 12 | Dossier 3 : L’aide au développement | rédigée, à aligner | tle-a-ecm-r12 (V) |
| 13 | Le Cameroun et l’Union Africaine | rédigée, à aligner | tle-a-ecm-r13 (V) |
| 14 | Le Cameroun dans sa sous- région | rédigée, à aligner | tle-a-ecm-r14 (V) |
| 15 | Dossier 4 : Le COPAX (Conseil de paix et sécurité de l’Afrique Centrale) | rédigée, à aligner | tle-a-ecm-r15 (V) |
| 16 | TD2 : La contribution du Cameroun dans la gestion des conflits en Afrique | rédigée, à aligner | tle-a-ecm-r16 (V) |
| 17 | Dossier 5 : Les problèmes du Cameroun dans les Relations Internationales | rédigée, à aligner | tle-a-ecm-r17 (V) |

</details>

<details><summary>Philosophie — 37 rédigées sur 37 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | La période patristique et médiévale : Dieu, la foi, la raison | rédigée, à aligner | tle-a-philo-patristique-medievale (V) |
| 2 | La période moderne : rationalisme, empirisme et existentialisme | rédigée, à aligner | tle-a-philo-periode-moderne (V) |
| 3 | Eléments biobibliographiques de l’auteur | rédigée | tle-a-philo-towa-auteur (V) |
| 4 | Etude des thématiques et problématiques | rédigée | tle-a-philo-towa-themes (V) |
| 5 | Exposés des élèves, critique et valeur didactique de l’œuvre | rédigée | tle-a-philo-towa-critique (V) |
| 6 | Eléments biobibliographiques de l’auteur | rédigée | tle-a-philo-njoh-mouelle-auteur (V) |
| 7 | Etude des thématiques et problématiques | rédigée | tle-a-philo-njoh-mouelle-thematiques (V) |
| 8 | Exposés des élèves, critique et valeur didactique de l’œuvre | rédigée | tle-a-philo-njoh-mouelle-critique (V) |
| 9 | Définition, structure et exemples d’argumentation | rédigée | tle-a-philo-argumentation (V) |
| 10 | Types d’ arguments | rédigée, à aligner | tle-a-philo-types-arguments (V) |
| 11 | La démonstration | rédigée | tle-a-philo-demonstration (V) |
| 12 | La méthode cartésienne | rédigée, à aligner | tle-a-philo-methode-cartesienne (V) |
| 13 | Travaux dirigés de consolidation de la dissertation philosophique | rédigée | tle-a-philo-td-dissertation (V) |
| 14 | Travaux dirigés de consolidation du commentaire philosophique de texte | rédigée | tle-a-philo-td-commentaire (V) |
| 15 | Les passions : définition et manifestations | rédigée | tle-philo-passions (L) |
| 16 | Education des passions | rédigée | tle-a-philo-passions (V) |
| 17 | Définition des concepts de liberté et de responsabilité | rédigée | tle-a-philo-liberte (V) |
| 18 | La liberté comme fondement de la responsabilité | rédigée | tle-philo-liberte (L) |
| 19 | La Nature (définition, idée d’une nature humaine) | rédigée | tle-a-philo-nature-culture (V) |
| 20 | La Culture (définition, la question du dialogue interculturel, conclusion : l’H… | rédigée | tle-a-philo-culture-dialogue (V) |
| 21 | Définition des concepts d’Art et de Travail | rédigée | tle-a-philo-art-travail-definitions (V) |
| 22 | La raison d’être et la finalité de l’art et du travail | rédigée | tle-a-philo-art-travail-finalite (V) |
| 23 | Définition, objet et méthode de la science | rédigée | tle-a-philo-science (V) |
| 24 | Valeur de la science | rédigée | tle-a-philo-valeur-science (V) |
| 25 | Les Mathématiques | rédigée | tle-a-philo-types-science (V) |
| 26 | Les sciences de la matière et les problèmes de la bioéthique | rédigée | tle-a-philo-bioethique (V) |
| 27 | Les sciences humaines | rédigée | tle-a-philo-sciences-humaines (V) |
| 28 | Définition et critères de la vérité | rédigée | tle-a-philo-verite (V) |
| 29 | Les théories philosophiques sur la vérité (relativisme scepticisme, idéalisme, … | rédigée | tle-a-philo-theories-verite (V) |
| 30 | L’Espace | rédigée | tle-a-philo-espace (V) |
| 31 | Le Temps | rédigée | tle-a-philo-temps (V) |
| 32 | Le sens de l’existence humaine | rédigée | tle-a-philo-existence-mort (V) |
| 33 | La mort et la question de la vie future | rédigée | tle-a-philo-mort-vie-future (V) |
| 34 | L’Existence de Dieu : Théisme, Déisme et Athéisme | rédigée | tle-a-philo-dieu-religion (V) |
| 35 | La valeur de la religion | rédigée | tle-a-philo-valeur-religion (V) |
| 36 | La vision matérialiste de l’histoire | rédigée | tle-a-philo-histoire-materialiste (V) |
| 37 | La vision idéaliste de l’histoire | rédigée | tle-a-philo-histoire-idealiste (V) |

</details>

<details><summary>Informatique — 31 rédigées sur 31 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Principes des modèles d'apprentissage automatique | rédigée, à aligner | tle-a-info-r01 (V) |
| 2 | IA générative — opportunités pour les études supérieures et le monde profession… | rédigée, à aligner | tle-a-info-r02 (V) |
| 3 | Cadre éthique, réglementaire et sécurité de l'IA | rédigée, à aligner | tle-a-info-r03 (V) |
| 4 | Projet de synthèse — concevoir une solution intégrant l'IA | rédigée, à aligner | tle-a-info-r04 (V) |
| 5 | Architecture matérielle d'un système informatique | rédigée, à aligner | tle-a-info-r05 (V) |
| 6 | Architecture logicielle d'un système informatique | rédigée, à aligner | tle-a-info-r06 (V) |
| 7 | Dysfonctionnements matériels et logiciels | rédigée, à aligner | tle-a-info-r07 (V) |
| 8 | Protection d’un ordinateur | rédigée, à aligner | tle-a-info-r08 (V) |
| 9 | Communication électronique | rédigée, à aligner | tle-a-info-r09 (V) |
| 10 | Partage et sauvegarde des ressources numériques en ligne | rédigée, à aligner | tle-a-info-r10 (V) |
| 11 | Généralités sur les réseaux informatiques | rédigée, à aligner | tle-a-info-r11 (V) |
| 12 | Topologies réseaux | rédigée, à aligner | tle-a-info-r12 (V) |
| 13 | Architectures réseaux | rédigée, à aligner | tle-a-info-r13 (V) |
| 14 | Supports de transmissions et équipements réseaux | rédigée, à aligner | tle-a-info-r14 (V) |
| 15 | Notion d’adressage | rédigée, à aligner | tle-a-info-r15 (V) |
| 16 | Généralités sur les systèmes d’une entreprise | rédigée, à aligner | tle-a-info-r16 (V) |
| 17 | Composants d’un système d’information | rédigée, à aligner | tle-a-info-r17 (V) |
| 18 | Fonctions d’un système d’information | rédigée, à aligner | tle-a-info-r18 (V) |
| 19 | Généralités sur les bases de données | rédigée, à aligner | tle-a-info-r19 (V) |
| 20 | Notion de SGBD | rédigée, à aligner | tle-a-info-r20 (V) |
| 21 | Opérations de définition et de manipulations des données | rédigée, à aligner | tle-a-info-r21 (V) |
| 22 | Création d’une base de données en mode graphique | rédigée, à aligner | tle-a-info-r22 (V) |
| 23 | Ecriture/exécution des requêtes SQL | rédigée, à aligner | tle-a-info-r23 (V) |
| 24 | Notion de tableur | rédigée, à aligner | tle-a-info-r24 (V) |
| 25 | Mises en forme d’une feuille de calcul | rédigée, à aligner | tle-a-info-r25 (V) |
| 26 | Utilisation de quelques fonctions d’un tableur | rédigée, à aligner | tle-a-info-r26 (V) |
| 27 | Production d’une facture/devis | rédigée, à aligner | tle-a-info-r27 (V) |
| 28 | Mise en forme dans un document | rédigée, à aligner | tle-a-info-r28 (V) |
| 29 | Insertions d’objets dans un document | rédigée, à aligner | tle-a-info-r29 (V) |
| 30 | Insertion automatique d’un sommaire | rédigée, à aligner | tle-a-info-r30 (V) |
| 31 | Production d’un rapport/expose | rédigée, à aligner | tle-a-info-r31 (V) |

</details>

<details><summary>Allemand — 30 rédigées sur 30 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | la situation de la femme (en ville et au village): compréhension orale et écrit… | rédigée, à aligner | tle-a-allemand-r01 (V) |
| 2 | les problème d'héritage; compréhension de texte, vocabulaire et conjugaison | rédigée, à aligner | tle-a-allemand-r02 (V) |
| 3 | les rites de veuvage: Compréhension de texte, vocabulaire et conjugaison | rédigée, à aligner | tle-a-allemand-r03 (V) |
| 4 | le problème des minorités: compréhension de texte, vocabulaire, grammaire et co… | rédigée, à aligner | tle-a-allemand-r04 (V) |
| 5 | Production et traduction des textes relatifs à la situation de la femme et les … | rédigée, à aligner | tle-a-allemand-r05 (V) |
| 6 | La gestion du budget et des projets: comprehension; vocabulaire et grammaire | rédigée, à aligner | tle-a-allemand-r06 (V) |
| 7 | Marketing et publicité: compréhension de texte, vocabulaire, grammaire et conju… | rédigée, à aligner | tle-a-allemand-r07 (V) |
| 8 | Les marchés publics ( corruption, contrebande et falsification des produits): C… | rédigée, à aligner | tle-a-allemand-r08 (V) |
| 9 | L'aide au développement, les échanges commerciaux et la bourse de valeurs: comp… | rédigée, à aligner | tle-a-allemand-r09 (V) |
| 10 | Leçon: 10: Production et traduction de textes liés à la vie économique | rédigée, à aligner | tle-a-allemand-r10 (V) |
| 11 | La gestion des déchets ( tri des ordures): compréhension de texte, vocabulaire,… | rédigée, à aligner | tle-a-allemand-r11 (V) |
| 12 | Extraction des minerais: compréhension de texte, vocabulaire, grammaire et conj… | rédigée, à aligner | tle-a-allemand-r12 (V) |
| 13 | La Pollution et le rechauffement climatique: compréhension de tete, vocabulaire… | rédigée, à aligner | tle-a-allemand-r13 (V) |
| 14 | Les maladies:la crise sanitaire et la médecine traditionnelle: compréhension de… | rédigée, à aligner | tle-a-allemand-r14 (V) |
| 15 | Traduction et production de textes informatifs sur l'environnement, la santé et… | rédigée, à aligner | tle-a-allemand-r15 (V) |
| 16 | la gestion de l'information: compréhénsion de texte, vocabulaire, grammaire con… | rédigée, à aligner | tle-a-allemand-r16 (V) |
| 17 | La cybercriminalité 1: les fake news: compréhension de texte, grammaire, vocabu… | rédigée, à aligner | tle-a-allemand-r17 (V) |
| 18 | La cybercriminalité 2: le harcèlement numérique: compréhension de texte, vocabu… | rédigée, à aligner | tle-a-allemand-r18 (V) |
| 19 | Les outils numériques pédagogiques et l'Intelligence Artificielle: compréhensio… | rédigée, à aligner | tle-a-allemand-r19 (V) |
| 20 | Les cours à distance: les problèmes liés à l'utilisation du numérique: compréhe… | rédigée, à aligner | tle-a-allemand-r20 (V) |
| 21 | Traduction et production de textes injonctifs liés aux média et communication | rédigée, à aligner | tle-a-allemand-r21 (V) |
| 22 | La vie culturelle 1 ( les arts et la littérature): compréhension de texte, voca… | rédigée, à aligner | tle-a-allemand-r22 (V) |
| 23 | La vie culturelle 2 ( la musique et la danse): compréhension de texte, vocabula… | rédigée, à aligner | tle-a-allemand-r23 (V) |
| 24 | Les systèmes politiques: compréhension de texte, vocabulaire, grammaire et conj… | rédigée, à aligner | tle-a-allemand-r24 (V) |
| 25 | Les libertés: compréhension de texte, vocabulaire et grammaire | rédigée, à aligner | tle-a-allemand-r25 (V) |
| 26 | Les ingérences en politique: compréhension de texte, vocabulaire, grammaire et … | rédigée, à aligner | tle-a-allemand-r26 (V) |
| 27 | Le néocolonialisme: compréhension, vocabulaire et grammaire | rédigée, à aligner | tle-a-allemand-r27 (V) |
| 28 | Les problèmes d'émigration: comprehension de texte, vocabulaire, grammaire et c… | rédigée, à aligner | tle-a-allemand-r28 (V) |
| 29 | Lettres de réclamations et Curriculum vitae: Forme et contenu | rédigée, à aligner | tle-a-allemand-r29 (V) |
| 30 | Traduction et production de textes divers liés à la citoyenneté | rédigée, à aligner | tle-a-allemand-r30 (V) |

</details>

<details><summary>Espagnol — 29 rédigées sur 29 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Lecture et commentaire de texte sur : Discriminations et violences contre les f… | rédigée, à aligner | tle-a-espagnol-r01 (V) |
| 2 | Dialogue familial: écoute active; débats sur les violences faites aux femmes; t… | rédigée, à aligner | tle-a-espagnol-r02 (V) |
| 3 | Lecture et commentaire de texte sur : Droits des femmes et des minorités. Lexiq… | rédigée, à aligner | tle-a-espagnol-r03 (V) |
| 4 | Traduction des expressions « C’est …que » ; « C’est …qui » ; « Ne…que » ; et de… | rédigée, à aligner | tle-a-espagnol-r04 (V) |
| 5 | Lecture et commentaire de texte sur : La famille et ses problèmes. veuvage, hér… | rédigée, à aligner | tle-a-espagnol-r05 (V) |
| 6 | Traductions et emplois de l’ordre, l’interdiction, « Chez », « Devenir »; Débat… | rédigée, à aligner | tle-a-espagnol-r06 (V) |
| 7 | Lecture et commentaire de texte sur les types de déchets et leur collecte et re… | rédigée, à aligner | tle-a-espagnol-r07 (V) |
| 8 | Traduction de : la phrase impérative avec ou sans pronoms compléments. Emission… | rédigée, à aligner | tle-a-espagnol-r08 (V) |
| 9 | Lecture et commentaire de texte; Lexique lié à la pollution et aux mesures de p… | rédigée, à aligner | tle-a-espagnol-r09 (V) |
| 10 | Traduction : les locutions adverbiales. Rédaction :essai argumentatif sur l'env… | rédigée, à aligner | tle-a-espagnol-r10 (V) |
| 11 | Lecture et commentaire de poème. Lexique lié à la poésie. Figures de style. Déb… | rédigée, à aligner | tle-a-espagnol-r11 (V) |
| 12 | Traduction : De quelques vers d’un poème. Traductions et emplois de : POR et PA… | rédigée, à aligner | tle-a-espagnol-r12 (V) |
| 13 | Lecture et commentaire de textes; lexique relatif aux relations internationales… | rédigée, à aligner | tle-a-espagnol-r13 (V) |
| 14 | Traduction. Traductions et emplois de : - des verbes défectifs - la phrase rest… | rédigée, à aligner | tle-a-espagnol-r14 (V) |
| 15 | Traduction. Expression de l'accord et du désaccord. | rédigée, à aligner | tle-a-espagnol-r15 (V) |
| 16 | Lecture et commentaire de textes; Lexique lié aux aides et subventions au dével… | rédigée, à aligner | tle-a-espagnol-r16 (V) |
| 17 | Traduction :a) les comparatifs ; b) le superlatif. Rédaction: CV en espagnol | rédigée, à aligner | tle-a-espagnol-r17 (V) |
| 18 | -l’emphase. Rédaction: lettre de motivation (120 mots) | rédigée, à aligner | tle-a-espagnol-r18 (V) |
| 19 | -Lecture et commentaire de texte / Rédaction : lettre ouverte / pétition. Prése… | rédigée, à aligner | tle-a-espagnol-r19 (V) |
| 20 | Lecture et commentaire de textes; Lexique lié aux métiers, au monde du travail … | rédigée, à aligner | tle-a-espagnol-r20 (V) |
| 21 | Traduction :- la phrase causale ;-expression de la finalité-le futur dans la su… | rédigée, à aligner | tle-a-espagnol-r21 (V) |
| 22 | Lect et comment de textes argument et /ou injonct. Lexique lié aux moyens de co… | rédigée, à aligner | tle-a-espagnol-r22 (V) |
| 23 | Traduction. Les traductions du "ON" français; les adverbes d'intensité: Très; T… | rédigée, à aligner | tle-a-espagnol-r23 (V) |
| 24 | Lecture commentaire de textes argumentatifs et/ou explicatifs . Lexique relatif… | rédigée, à aligner | tle-a-espagnol-r24 (V) |
| 25 | Traduction; "Avoir beau " en espagnol; « demander », « depuis » | rédigée, à aligner | tle-a-espagnol-r25 (V) |
| 26 | Lecture et commentaire de textes; lexique relatif à la liberté d'expression et … | rédigée, à aligner | tle-a-espagnol-r26 (V) |
| 27 | Traduction. - la concordance des temps -Le style direct et indirect | rédigée, à aligner | tle-a-espagnol-r27 (V) |
| 28 | Lecture et commentaire de textes. Lexique en rapport avec l'Internet et les NTI… | rédigée, à aligner | tle-a-espagnol-r28 (V) |
| 29 | Rédaction: article de presse (120 mots). Traduction: La condition réalisable et… | rédigée, à aligner | tle-a-espagnol-r29 (V) |

</details>

<details><summary>Italien — 0 rédigées sur 100 rangs, 100 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Lecture guidée (Lecture à voix haute d'un extrait ; identification du genre ; p… | manquante |  |
| 2 | Éducation littéraire: Types de roman : réaliste, psychologique, historique, pos… | manquante |  |
| 3 | Éducation littéraire: Le courant littéraire : Realismo, Neorealismo, Postmoderno | manquante |  |
| 4 | Vocabulaire littéraire (Lessico del romanzo : diegesi, fabula, intreccio, narra… | manquante |  |
| 5 | Éducation littéraire: Les personnages : protagoniste, antagonista, personaggio … | manquante |  |
| 6 | Éducation littéraire: Portrait physique et moral du personnage principal | manquante |  |
| 7 | Éducation littéraire: L'espace romanesque : fonctions narrative et symbolique; | manquante |  |
| 8 | Éducation littéraire: Le temps dans le roman : anacronia, analessi (flashback),… | manquante |  |
| 9 | Éducation littéraire: Types de narrateur : onnisciente, interno (je), esterno (… | manquante |  |
| 10 | Éducation littéraire: Focalisations : interna, esterna, zero | manquante |  |
| 11 | Éducation littéraire: Schéma narratif : situation initiale, nœud, péripéties, d… | manquante |  |
| 12 | Éducation littéraire: Figures rhétoriques de la narration : métaphore, comparai… | manquante |  |
| 13 | Éducation littéraire: Le pacte romanesque : contrat implicite entre auteur et l… | manquante |  |
| 14 | Éducation littéraire: Vraisemblance et réalisme : l'illusion du réel dans le ro… | manquante |  |
| 15 | Éducation littéraire: Comparaison avec d'autres œuvres du même courant | manquante |  |
| 16 | Grammaire: Syntaxe narrative (Le gérondif présent narratif : valeurs simultanée… | manquante |  |
| 17 | Grammaire: Proposition relative élargie (il quale / la quale / i quali / le qua… | manquante |  |
| 18 | Grammaire: Participio assoluto (Participio passato en position détachée : Finit… | manquante |  |
| 19 | Grammaire: Discorso indiretto libero (Définition, Caractéristiques formelles, I… | manquante |  |
| 20 | Éducation littéraire : Interprétation (Intentionnalité de l'auteur : message, v… | manquante |  |
| 21 | Leçon 10 : Éducation littéraire : Interprétation (Intertextualité : résonances … | manquante |  |
| 22 | Éducation littéraire: La nouvelle (Définition, Caractéristiques formelles) | manquante |  |
| 23 | Éducation littéraire: La nouvelle (La finale a sorpresa: fonction narrative et … | manquante |  |
| 24 | Éducation littéraire: Le schéma actantiel : destinateur, sujet, objet, destinat… | manquante |  |
| 25 | Éducation littéraire: Application à la nouvelle lue : remplir le schéma actanti… | manquante |  |
| 26 | Éducation littéraire: Personnages de la nouvelle; L'espace restreint comme cont… | manquante |  |
| 27 | Éducation littéraire: Le temps concentré : chronologie, ellipses, accélération … | manquante |  |
| 28 | Éducation littéraire: Figures rhétoriques spécifiques à la nouvelle : ironie, s… | manquante |  |
| 29 | Éducation littéraire: Registre réaliste (Verga), ironique (Pirandello), surréal… | manquante |  |
| 30 | Éducation littéraire: La dimension critique et sociale de la nouvelle italienne | manquante |  |
| 31 | Éducation littéraire: La Fable (Définition; La morale : explicite (en fin de te… | manquante |  |
| 32 | Éducation littéraire: Allégorie et personnification comme procédés centraux de … | manquante |  |
| 33 | Éducation littéraire: Intentionnalité de la fable : critica sociale, didactisme… | manquante |  |
| 34 | Éducation littéraire: Comparaison interculturelle : fable italienne vs conte ca… | manquante |  |
| 35 | Grammaire: Passato remoto letterario (Rappel : distinction stylistique passato … | manquante |  |
| 36 | Grammaire: Emploi dans le texte : Repérage systématique du passato remoto dans … | manquante |  |
| 37 | Grammaire: Emploi des adverbes séquentiels dans le récit littéraire : poi, quin… | manquante |  |
| 38 | Grammaire: Concordance des temps (Tableau de concordance dans le récit littérai… | manquante |  |
| 39 | Grammaire: Discours indirect au passé : disse che + imperfetto/condizionale pas… | manquante |  |
| 40 | Éducation littéraire: Lecture guidée; Définition du théâtre | manquante |  |
| 41 | Éducation littéraire: Le paratexte théâtral : lista dei personaggi, didascalie,… | manquante |  |
| 42 | Éducation littéraire: Auteur, époque, contexte sociohistorique de l'œuvre étudi… | manquante |  |
| 43 | Éducation littéraire: Les actes et les scènes : découpage dramatique de l'œuvre… | manquante |  |
| 44 | Éducation littéraire: Les personnages dramatiques : protagonista, antagonista, … | manquante |  |
| 45 | Éducation littéraire: Caractéristiques du dialogue théâtral : rythme, interrupt… | manquante |  |
| 46 | Éducation littéraire: Le quiproquo : malentendu source de comique ou de tragiqu… | manquante |  |
| 47 | Éducation littéraire: Le monologue : intérieur, délibératif, lyrique ; différen… | manquante |  |
| 48 | Éducation littéraire: La commedia dell'arte : lazzi, maschere (Arlecchino, Pant… | manquante |  |
| 49 | Éducation littéraire: La commedia : comédie de mœurs, satire sociale (Goldoni, … | manquante |  |
| 50 | Éducation littéraire: La tragedia et le dramma borghese : le conflit intérieur | manquante |  |
| 51 | Éducation littéraire: Il teatro nel teatro : Pirandello et la déconstruction de… | manquante |  |
| 52 | Éducation littéraire: – Le théâtre comme miroir de la société et de l'économie … | manquante |  |
| 53 | Éducation littéraire: La condition féminine dans La locandiera et Filumena Mart… | manquante |  |
| 54 | Éducation littéraire: Comparaison : enjeux économiques et sociaux en Italie et … | manquante |  |
| 55 | Éducation littéraire : – Le Dolce Stil Novo : la dolcezza, la lingua volgare to… | manquante |  |
| 56 | Éducation littéraire : Guido Cavalcanti, Guido Guinizelli : précurseurs de Dante | manquante |  |
| 57 | Éducation littéraire : Dante Alighieri : vie, œuvres principales ; la Commedia … | manquante |  |
| 58 | Éducation littéraire : Structure de la Commedia : Inferno, Purgatorio, Paradiso… | manquante |  |
| 59 | Éducation littéraire : – Francesco Petrarca : vie, le Canzoniere, la figura di … | manquante |  |
| 60 | Éducation littéraire : Comparaison : la femme idéale dans Dante (Béatrice) vs P… | manquante |  |
| 61 | Grammaire: Congiuntivo espressivo ( Révision des 4 temps : présent, passé, impa… | manquante |  |
| 62 | Grammaire: Subjonctif exhortatif : Che venga! / Che lo facciano loro! / Che il … | manquante |  |
| 63 | Grammaire: Registri linguistici: Registre formel (aristocrazia) : lexique soute… | manquante |  |
| 64 | Grammaire: L'imparfait de politesse : Volevo chiederle… / Avevo bisogno di un f… | manquante |  |
| 65 | Grammaire: Frasi scisse (Structure : È + NOM/PRONOM + che + VERBE : È Mario che… | manquante |  |
| 66 | Éducation littéraire : Interprétation Intentionnalité de l'auteur ( enjeux poli… | manquante |  |
| 67 | Éducation littéraire : Interprétation (Portée du théâtre étudié dans son contex… | manquante |  |
| 68 | Éducation littéraire : Définition de la poésie; Le texte poétique et son parate… | manquante |  |
| 69 | Éducation littéraire : L'endecasillabo : vers de 11 syllabes, base de la poésie… | manquante |  |
| 70 | Éducation littéraire : La rime : baciata (AABB), alternata (ABAB), incrociata (… | manquante |  |
| 71 | Éducation littéraire : – Il sonetto : 2 quartetti (ABBA ABBA) + 2 terzetti (CDE… | manquante |  |
| 72 | Éducation littéraire : La terzina dantesca : ABA BCB CDC — enchaînement infini | manquante |  |
| 73 | Éducation littéraire : La canzone : forme libre, structure variable, thème lyri… | manquante |  |
| 74 | Éducation littéraire : – Figures d'images : allégorie (voile symbolique sur l'œ… | manquante |  |
| 75 | Éducation littéraire : – Figures de sens : synecdoche (la parte per il tutto), … | manquante |  |
| 76 | Éducation littéraire : L'Humanisme et la Renaissance littéraire italienne : rup… | manquante |  |
| 77 | Éducation littéraire : Ludovico Ariosto : Orlando Furioso — poème épique cheval… | manquante |  |
| 78 | Éducation littéraire : L'ottava rima : strophe de 8 vers (ABABABCC), structure … | manquante |  |
| 79 | Grammaire: Lingua poetica arcaica : Latinismes syntaxiques fréquents dans la po… | manquante |  |
| 80 | Vocabolario : Vocabulaire archaïque fréquent à reconnaître et traduire :– eo/io… | manquante |  |
| 81 | Éducation littéraire : Figure syntaxique ( Hyperbate, Identification, Ellipse, … | manquante |  |
| 82 | Éducation littéraire : Parafrasi (Méthode de la paraphrase en italien moderne) | manquante |  |
| 83 | Éducation littéraire : Structure du commentaire littéraire B2 : Introduction (g… | manquante |  |
| 84 | Éducation littéraire : Giacomo Leopardi : biographie, pessimismo cosmico, rappo… | manquante |  |
| 85 | Éducation littéraire : Décadentisme et Symbolisme : D'Annunzio, Pascoli | manquante |  |
| 86 | Éducation littéraire : La poesia crepuscolare : Gozzano, Corazzini — ironie dou… | manquante |  |
| 87 | Éducation littéraire : Futurisme : Marinetti, parole in libertà, destruction de… | manquante |  |
| 88 | Éducation littéraire : L'Hermetismo : condensation maximale, ambiguïté, image-c… | manquante |  |
| 89 | Éducation littéraire : – Caratteristiche : vers isolés, absence de ponctuation,… | manquante |  |
| 90 | Éducation littéraire : Il correlativo oggettivo (Montale / T.S. Eliot) : l'obje… | manquante |  |
| 91 | Éducation littéraire : Cesare Pavese : Lavorare stanca — le langage quotidien e… | manquante |  |
| 92 | Éducation littéraire : Pier Paolo Pasolini : poésie dialectale et en langue, en… | manquante |  |
| 93 | Éducation littéraire : La poésie comme engagement civique et écologique : de Le… | manquante |  |
| 94 | Éducation littéraire : Poésie italienne contemporaine (XXIe s.) : voix autour d… | manquante |  |
| 95 | Éducation littéraire : Réminiscences de Dante et Pétrarque dans la poésie moder… | manquante |  |
| 96 | Éducation littéraire : Comparaison poésie italienne/tradition orale camerounais… | manquante |  |
| 97 | Grammaire : Nominalizzazione – Définition – Nominalisation d'un infinitif– Nomi… | manquante |  |
| 98 | Grammaire :– Substantivation de l'adjectif, emploi en position sujet ou complém… | manquante |  |
| 99 | Grammaire : Sinestesia e sintassi frammentata | manquante |  |
| 100 | Éducation littéraire : Enjambement – Définition – Rejet (elemento rigettato)– C… | manquante |  |

</details>

<details><summary>Chinois — 0 rédigées sur 40 rangs, 40 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Vocabulaire : relatif à la situation de la femme (égalité homme-femme) Compréhe… | manquante |  |
| 2 | grammaire: le comparatif;……跟/和/与......一样/相同;……跟/和/与......不一样 /不同。 | manquante |  |
| 3 | Expression écrite et traduction ; -produire un texte simple à partir des savoir… | manquante |  |
| 4 | Eléments socioculturels : processus d’hérédité au Cameroun et en Chine | manquante |  |
| 5 | Vocabulaire relatif à l'héritage ;compréhension de texte lié à l'héritage | manquante |  |
| 6 | Grammaire : ……才/ 就...... Et 还- 又 - 再 ; | manquante |  |
| 7 | Expression écrite et traduction -produire un texte simple à partir des savoirs … | manquante |  |
| 8 | Eléments socioculturels : processus d’hérédité au Cameroun et en Chine | manquante |  |
| 9 | Vocabulaire relatif au processus du recyclage; compréhension de texte relatif a… | manquante |  |
| 10 | Grammaire - Phrases interrogatives alternatives …还是…;- 首先…其次… | manquante |  |
| 11 | Expression écrite : -produire un texte simple à partir des savoirs notionnels e… | manquante |  |
| 12 | vocabulaire relatif au paludisme; compréhension de texte lié au paludisme | manquante |  |
| 13 | Grammaire - Interrogation avec 怎么了 et 怎么 ;-不但……, 而且…… ;-因为……, 所以…… | manquante |  |
| 14 | Expression écrite : -produire un texte simple à partir des savoirs notionnels e… | manquante |  |
| 15 | Expression orale : faire des exposes simples a presenter en classe sur l'un des… | manquante |  |
| 16 | Eléments socioculturels :：Les maladies endémiques en Afrique et en Asie. | manquante |  |
| 17 | Vocabulaire relatif aux collectivités locales ; compréhension de texte relatif … | manquante |  |
| 18 | Grammaire :-被字句 | manquante |  |
| 19 | Expression écrite : -travail en groupe sur l’offre de services aux usagés dans … | manquante |  |
| 20 | Expression orale : faire des exposes simples a presenter en classe sur l'un des… | manquante |  |
| 21 | vocabulaire relatif à la démocratie; compréhension de texte relatif à la démocr… | manquante |  |
| 22 | Grammaire :phrase complexes | manquante |  |
| 23 | Expression écrite :-produire un texte simple à partir des savoirs notionnels et… | manquante |  |
| 24 | Expression orale : faire des exposes simples a presenter en classe sur l'un des… | manquante |  |
| 25 | vocabulaire relatif à la gestion du budget ; compréhension de texte relatif à l… | manquante |  |
| 26 | Grammaire :-L’addition et soustraction en chinois 加法和减法 ;-les différentes monna… | manquante |  |
| 27 | Expression écrite: -travail en groupe sur la gestion de votre argent de poche; … | manquante |  |
| 28 | Expression orale : faire des exposes simples a presenter en classe sur l'un des… | manquante |  |
| 29 | Eléments socioculturels :la différence entre la différence la monnaie chinoise … | manquante |  |
| 30 | vocabulaire relatif à la à la publicité ; compréhension de texte relatif à la p… | manquante |  |
| 31 | Grammaire :-Les connecteurs 首先… 然后……其次……最后…;- 既…..又;-只有….才….;-只要……就….. | manquante |  |
| 32 | Expression écrite/orale : -Exposé : faire une affiche publicitaire sur un produ… | manquante |  |
| 33 | Eléments socioculturels :le marketing en Chine et au Cameroun | manquante |  |
| 34 | vocabulaire relatif à internet et les réseaux sociaux ; compréhension de texte … | manquante |  |
| 35 | Grammaire :--不管是…….或者是…….;-是。。。。。。的;-比字句 | manquante |  |
| 36 | Expression écrite : - Ecriture correcte des caractères complexes lies a la gest… | manquante |  |
| 37 | Eléments socioculturels :les outils TICs de marques chinoises et camerounaises | manquante |  |
| 38 | vocabulaire relatif à la rédaction d’un CV ；compréhesion de texte relatif à la … | manquante |  |
| 39 | Grammaire: -verbe modal 可以 ;-的 、 得 、 地 | manquante |  |
| 40 | Expression écrite : - Ecriture correcte des caractères complexes lies a la réda… | manquante |  |

</details>

<details><summary>Arabe — 2 rédigées sur 60 rangs, 58 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Femmes et métiers : monologue, compréhension et production orale | manquante |  |
| 2 | Le 08 mars : compréhension écirte, lexique et productions écrites sémi-guidée e… | manquante |  |
| 3 | Les types d’attribut (أنواع الخبر) | rédigée | tle-ar-khabar (L) |
| 4 | Les bororo au Cameroun : monologue, compréhension et production orale | manquante |  |
| 5 | Les pygmées au Cameroun : compréhension écrite, lexique et productions écrites … | manquante |  |
| 6 | Les verbes intransitifs et transitifs (الفعل اللازم والفعل المتعدي) | rédigée | tle-ar-verbes (L) |
| 7 | La dot : dialogue, compréhension et production orale | manquante |  |
| 8 | Réussir sa vie conjugale : compréhension écrite, lexique et productions écrites… | manquante |  |
| 9 | La condition (أدوات الشرط) | manquante |  |
| 10 | Les causes du divorce : dialogue, compréhension et production orale | manquante |  |
| 11 | La polygamie : compréhension écrite, lexique et traduction | manquante |  |
| 12 | Les cinq noms aux formes spécifiques (الأسماء الخمسة) | manquante |  |
| 13 | Les aspects d'une ville : dialogue, compréhension et production orale | manquante |  |
| 14 | Le village, un environnement sain : compréhension écrite, lexique et production… | manquante |  |
| 15 | Le pluriel régulier masculin et féminin (جمع المذكر السالم) | manquante |  |
| 16 | Les mesures barrières contre le COVID-19 : dialogue, compréhension et productio… | manquante |  |
| 17 | Le paludisme, prévention et soin : compréhension écrite, lexique et productions… | manquante |  |
| 18 | Le participe actif et passif (اسم الفاعل واسم المفعول من الثلاثي وغير الثلاثي) | manquante |  |
| 19 | Les ampoules économiques ou rechargeables : monologue, compréhension et product… | manquante |  |
| 20 | La plaque solaire : compréhension écrite, lexique et productions écrites sémi-g… | manquante |  |
| 21 | Le duel (المثنى) | manquante |  |
| 22 | Coupe du Cameroun : monologue, compréhension et production orale | manquante |  |
| 23 | La Champions League : compréhension écrite, lexique et traduction | manquante |  |
| 24 | L’exception et Le permutatif (الاستثناء بإلا – سوى – غير) | manquante |  |
| 25 | Quelques notions sur les genres littéraires : monologue, compréhension et produ… | manquante |  |
| 26 | Le récit et la prose : compréhension écrite, lexique et productions écrites sém… | manquante |  |
| 27 | Le subjonctif des verbes irréguliers (نصب الفعل المضارع المعتل) | manquante |  |
| 28 | Les proverbes arabes : dialogue, compréhension et production orale | manquante |  |
| 29 | Extraits poétiques : compréhension écrite, lexique et productions écrites sémi-… | manquante |  |
| 30 | L’apocopé des verbes irréguliers ( جزم الفعل المضارع المعتل) | manquante |  |
| 31 | Les attributions du président de la République : dialogue, compréhension et pro… | manquante |  |
| 32 | Les régimes politiques des pays arabes : compréhension écrite, lexique et produ… | manquante |  |
| 33 | Le déterminatif des nombres (تمييز العدد: 11-19 / 11-99 / 100 / 1000) | manquante |  |
| 34 | Les mariages interculturelles : dialogue, compréhension et production orale | manquante |  |
| 35 | Les manifestations de la mondialisation : compréhension écrite, lexique et trad… | manquante |  |
| 36 | Les noms variables et invariables (الاسم المعرب والاسم المبني) | manquante |  |
| 37 | Contrat d'achat d'un véhicule : dialogue, compréhension et production orale | manquante |  |
| 38 | Import et export au Cameroun : compréhension écrite, lexique et productions écr… | manquante |  |
| 39 | Le complément circonstanciel d'état et la formation des mots (الحال - الميزان ا… | manquante |  |
| 40 | Projet de mise sur pied d'un start up : dialogue, compréhension et production o… | manquante |  |
| 41 | Organiser une équipe pour un projet : compréhension écrite, lexique et producti… | manquante |  |
| 42 | Les pronoms personnels nominatif et accusatif (أحوال الضمائر من حيث الرفع والنص… | manquante |  |
| 43 | Les problèmes de la population mondiale : dialogue, compréhension et production… | manquante |  |
| 44 | Les objectifs du développement durable : compréhension écrite, lexique et produ… | manquante |  |
| 45 | Les noms déterminés et indéterminés (الاسم المعرفة والاسم النكرة) | manquante |  |
| 46 | L'eau potable : une denrée qui se fait rare : monologue, compréhension et produ… | manquante |  |
| 47 | La lutte contre la pauvreté : compréhension écrite, lexique et traduction | manquante |  |
| 48 | Les substantifs (المصدر) | manquante |  |
| 49 | Attention au fake news : dialogue, compréhension et production orale | manquante |  |
| 50 | Les arnaques via internet : compréhension écrite, lexique et productions écrite… | manquante |  |
| 51 | Les particules de négation (أدوات النفي) | manquante |  |
| 52 | Entretien d'embauche (présenter son parcours) : monologue, compréhension et pro… | manquante |  |
| 53 | Rédiger une lettre de motivation : compréhension écrite, lexique et productions… | manquante |  |
| 54 | Les particules de négation (أدوات النفي) | manquante |  |
| 55 | Facebook contre Tik Tok : dialogue, compréhension et production orale | manquante |  |
| 56 | L'addiction aux réseaux sociaux : compréhension écrite et productions écrites s… | manquante |  |
| 57 | Le complément absolu (المفعول المطلق) | manquante |  |
| 58 | Les problèmes des jeunes aujourd'hui : dialogue, compréhension et production or… | manquante |  |
| 59 | Les défis actuels de la jeunesse : compréhension écrite, lexique et traduction | manquante |  |
| 60 | Les cinq verbes aux formes spécifiques (الأفعال الخمسة) | manquante |  |

</details>

<details><summary>Langues nationales — 0 rédigées sur 24 rangs, 24 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Généralités sur le discours (enchainement des idées, le personnage central, tem… | manquante |  |
| 2 | L’intention de l’auteur; les performatifs et expressions idiomatiques ; les dig… | manquante |  |
| 3 | L’auditoire / le lecteur : âge, niveau de connaissance, contexte. | manquante |  |
| 4 | Intégration | manquante |  |
| 5 | Les participants dans le discours : personnages actifs (primaires) et personnag… | manquante |  |
| 6 | Les références aux participants : références négatives, indéfinies, définies; l… | manquante |  |
| 7 | Mots et expressions liés à la production, à la conservation, aux échanges comme… | manquante |  |
| 8 | Intégration | manquante |  |
| 9 | La modalité du verbe : la voix (voix inhérente, voix dérivée); | manquante |  |
| 10 | La modalité du verbe : l’aspect (aspect inhérent, aspect dérivé), l’aspect lexi… | manquante |  |
| 11 | Mots et expressions relatifs à la thématique de l’environnement. | manquante |  |
| 12 | Intégration | manquante |  |
| 13 | La modalité du verbe (suite) : les modes ; les verbes de modalité ; les adverbe… | manquante |  |
| 14 | Les temps verbaux : le passé, le présent, le futur. | manquante |  |
| 15 | Les notions logiques : phrases subordonnées, phrases coordonnées. | manquante |  |
| 16 | Intégration | manquante |  |
| 17 | Mots et expressions relatifs au bien-être et à la santé (habitat, habillement, … | manquante |  |
| 18 | La structure interne : l’orientation des informations sur le temps, sur les lie… | manquante |  |
| 19 | Mots et expressions relatifs à la thématique de la citoyenneté. | manquante |  |
| 20 | Intégration | manquante |  |
| 21 | La prééminence : la topicalisation, la focalisation, la réaction; les marques d… | manquante |  |
| 22 | La cohésion : cohésion dans le syntagme nominal, dans la proposition, dans la p… | manquante |  |
| 23 | Mots et expressions liés aux médias et à la communication. | manquante |  |
| 24 | Intégration | manquante |  |

</details>

<details><summary>Cultures nationales — 2 rédigées sur 24 rangs, 22 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Le lien entre les pratiques traditionnelles en rapport avec la naissance et la … | rédigée | tle-cult-naissance (L) |
| 2 | Le lien entre les pratiques traditionnelles en rapport avec le mariage et la vi… | manquante |  |
| 3 | Le lien entre les pratiques traditionnelles en rapport avec la mort et la vie m… | rédigée | tle-cult-mort (L) |
| 4 | Intégration | manquante |  |
| 5 | Les croyances spirituelles et surnaturelles qui entourent la naissance, le mari… | manquante |  |
| 6 | Inventaire des maladies dites mystiques, thérapie non conventionnelle, lien ent… | manquante |  |
| 7 | Inventaire des techniques de conquête et de maîtrise de l’environnement, Lien e… | manquante |  |
| 8 | Intégration | manquante |  |
| 9 | Littérature épique, lien entre la littérature épique et la vie moderne dans la … | manquante |  |
| 10 | Les hymnes, lien entre les hymnes et la vie moderne dans la communauté cible. | manquante |  |
| 11 | Les chansons funèbres de la communauté, lien entre les chansons funèbres et la … | manquante |  |
| 12 | Intégration | manquante |  |
| 13 | Inventaire et illustration des valeurs citoyennes, Lien entre les pratiques cul… | manquante |  |
| 14 | Inventaire et illustration des sociétés secrètes, lien entre les sociétés secrè… | manquante |  |
| 15 | Inventaire des systèmes économiques et monétaires traditionnels dans la communa… | manquante |  |
| 16 | Intégration | manquante |  |
| 17 | Illustration des biens économiques de la communauté cible. | manquante |  |
| 18 | Illustration des systèmes monétaires traditionnels de la communauté cible. | manquante |  |
| 19 | Lien entre les pratiques économiques et monétaires traditionnelles et la vie mo… | manquante |  |
| 20 | Intégration | manquante |  |
| 21 | Description et illustration des médias traditionnels de communication dans la c… | manquante |  |
| 22 | Description et illustration des codes de communication traditionnels non conven… | manquante |  |
| 23 | Lien entre les pratiques traditionnelles en rapport avec les médias et les code… | manquante |  |
| 24 | Intégration | manquante |  |

</details>

<details><summary>Latin — 0 rédigées sur 39 rangs, 39 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Title 01: Les classes sociales | manquante |  |
| 2 | Title 02 :Les 1re, 2ème, 3ème, 4ème et 5ème déclinaisons des noms associés aux … | manquante |  |
| 3 | Title 03 :Environnement familial et Relations humaines | manquante |  |
| 4 | Title 04 : Esse et ses composés, les quatre conjugaisons à l’indicatif et à l’i… | manquante |  |
| 5 | Title 05: Les valeurs de l’impératif | manquante |  |
| 6 | Title 06:: Activités économiques | manquante |  |
| 7 | Title 07: Quelques figures de style | manquante |  |
| 8 | Title 08: Développement d’un corpus sur « Environnement familial et Relations h… | manquante |  |
| 9 | Title 09: Portraits de quelques figures politiques remarquables (Romulus, les G… | manquante |  |
| 10 | Title 10: Les verbes irréguliers et les verbes défectifs I : volo, nolo, malo, … | manquante |  |
| 11 | Title 11:Fonctionnement des institutions politiques (le Sénat, l’Assemblée du p… | manquante |  |
| 12 | Title 12 :Les subordonnées infinitive, relative, interrogative indirecte | manquante |  |
| 13 | Title 13 : Vie politique dans la Rome antique (Royauté, République, Empire) | manquante |  |
| 14 | Title 14: Les verbes irréguliers et les verbes défectifs II : memini, novi, odi… | manquante |  |
| 15 | Title 15 : Développement d'un corpus sur "Les classes sociales" | manquante |  |
| 16 | Title 16 :La vie de couple dans la Rome antique | manquante |  |
| 17 | Title 17 : Les degrés de signification de l’adverbe (comparatif et superlatif) | manquante |  |
| 18 | Title 18 : Meurtres et assassinats politiques | manquante |  |
| 19 | Title 19 : La voix passive à l’infectum et au perfectum : conjugaison, emploi, … | manquante |  |
| 20 | Title 20 :La recherche de la félicité et l'expression du bonheur | manquante |  |
| 21 | Title 21 : L'ablatif absolu : formation, emploi et valeur | manquante |  |
| 22 | Title 22 : La médecine | manquante |  |
| 23 | Title 23 : : Les mœurs alimentaires | manquante |  |
| 24 | Title 24 : Développement d’un corpus sur « choix des habitudes de vie » | manquante |  |
| 25 | Title 25 : Le subjonctif actif | manquante |  |
| 26 | Title 26 : Connaissance des moyens de communication antiques et incidence sur l… | manquante |  |
| 27 | Title 27 : Les propositions subordonnées circonstancielles : la finale et la ca… | manquante |  |
| 28 | Title 28 : L'art oratoire | manquante |  |
| 29 | Title 29 : Le gérondif et l’adjectif verbal | manquante |  |
| 30 | Title 30: Développement d'un corpus sur "Communications antiques" | manquante |  |
| 31 | Title 31:La conjugaison déponente et semi-déponente | manquante |  |
| 32 | Title 32: : La puissance de la parole (étude de quelques discours : Cicéron, Sa… | manquante |  |
| 33 | Titre 33 : Les propositions subordonnées circonstancielles : la temporelle, l’h… | manquante |  |
| 34 | Titre 34 : Les propositions subordonnées circonstancielles : la temporelle, l’h… | manquante |  |
| 35 | Titre 35 : Développement d'un corpus sur "Quelques discours : Cicéron, Salluste… | manquante |  |
| 36 | Titre 36 : Les propositions subordonnées circonstancielles | manquante |  |
| 37 | Titre 37 : Le subjonctif actif | manquante |  |
| 38 | Titre 38 : Etude de quelques discours : César, Tacite,… | manquante |  |
| 39 | Titre 39 : Développement d'un corpus sur "Quelques discours : César, Tacite,…" … | manquante |  |

</details>

<details><summary>Grec — 0 rédigées sur 32 rangs, 32 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Titre 1 : Les valeurs du logos | manquante |  |
| 2 | Titre 2 : Etude comparative de la conjugaison des verbes contractes (les 3 voix) | manquante |  |
| 3 | Titre 3 : Les adjectifs verbaux | manquante |  |
| 4 | Titre 4 : Les verbes en -μι (voix passive et moyenne) | manquante |  |
| 5 | Titre 5 : Développement d’un corpus traitant de l'art oratoire | manquante |  |
| 6 | Titre 6 : Les négations | manquante |  |
| 7 | Titre 7 : L'impact social de la communication dans les guerres chez les Grecs | manquante |  |
| 8 | Titre 8 : La coordination | manquante |  |
| 9 | Titre 9 : Le monde du travail chez les Grecs | manquante |  |
| 10 | Titre 10 : Les emplois de l'infinitif | manquante |  |
| 11 | Titre 11 : Développement d’un corpus traitant du statut des esclaves dans la pr… | manquante |  |
| 12 | Titre 12 : L'optatif et ses valeurs (potentiel, éventuel, irréel) | manquante |  |
| 13 | Titre 13 : Portraits de quelques figures politiques grecs | manquante |  |
| 14 | Titre 14 : Le génitif et l'accusatif absolus | manquante |  |
| 15 | Titre 15 : Les Grecs et la question du pouvoir politique | manquante |  |
| 16 | Titre 16 : Répétition dans le passé (optatif seul) et dans le présent (subjonct… | manquante |  |
| 17 | Titre 17 : Développement d’un corpus traitant du fonctionnement des institution… | manquante |  |
| 18 | Titre 18 : Les verbes en -μι (voix passive + voix moyenne) | manquante |  |
| 19 | Titre 19 : La morale dans les cités grecques | manquante |  |
| 20 | Titre 20 : Notions de prosodie et métrique | manquante |  |
| 21 | Titre 21 : Principales périodes de guerres | manquante |  |
| 22 | Titre 22 : La syntaxe de l'infinitif et du participe | manquante |  |
| 23 | Titre 23 : Développement d’un corpus traitant de la question de la mort chez le… | manquante |  |
| 24 | Titre 24 : Amitiés et harmonie | manquante |  |
| 25 | Titre 25 : La syntaxe de l'infinitif et du participe (2) | manquante |  |
| 26 | Titre 26 : Passions et tourments | manquante |  |
| 27 | Titre 27 : Le génitif et l'accusatif absolus (2) | manquante |  |
| 28 | Titre 28 : Développement d'un corpus traitant des passions fatales | manquante |  |
| 29 | Titre 29 : La vie de couple dans la Grèce antique | manquante |  |
| 30 | Titre 30 : La syntaxe de la phrase grecque | manquante |  |
| 31 | Titre 31 : Les verbes en μί (voix passive + moyenne) | manquante |  |
| 32 | Titre 32 : Développement d'un corpus traitant des meurtres et assassinats polit… | manquante |  |

</details>

<details><summary>Sciences — 39 rédigées sur 39 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact ; présentation du programme ; évaluation diagnostique. | rédigée, à aligner | tle-a-sciences-r01 (V) |
| 2 | Séance 1 : Cellule en microscopie optique. | rédigée | tle-sc-microscopie (L) |
| 3 | Séance 2 : Organisation de la cellule en microscopie électronique. | rédigée | tle-sc-organites (L) |
| 4 | Séance 3 : Principaux organites cellulaires et leurs rôles TP N°1: Préparation … | rédigée, à aligner | tle-a-sciences-r04 (V) |
| 5 | Séance 4 : Apprentissage de l’intégration | rédigée, à aligner | tle-a-sciences-r05 (V) |
| 6 | Séance 5 : Structure des acides nucléiques et duplication de l’ADN TP N°2 : - R… | rédigée, à aligner | tle-a-sciences-r06 (V) |
| 7 | Séance 6 : Etude de la biosynthèse des protéines (étapes, localisation, acteurs… | rédigée, à aligner | tle-a-sciences-r07 (V) |
| 8 | Séance 7 : Etude de la biosynthèse des protéines (la relation entre la protéine… | rédigée, à aligner | tle-a-sciences-r08 (V) |
| 9 | Séance 8 : Apprentissage de l’intégration. | rédigée, à aligner | tle-a-sciences-r09 (V) |
| 10 | Séance 9 : De la diploïdie à l’haploïdie : les étapes de la méiose | rédigée, à aligner | tle-a-sciences-r10 (V) |
| 11 | Séance 10 : Nécessité de la méiose dans la pérennisation de l’espèce (succincte… | rédigée, à aligner | tle-a-sciences-r11 (V) |
| 12 | Séance 11 : Apprentissage de l’intégration | rédigée, à aligner | tle-a-sciences-r12 (V) |
| 13 | Séance 12 : Absorption intestinale: définition et troubles y afférents | rédigée, à aligner | tle-a-sciences-r13 (V) |
| 14 | Séance 13 : Devenir et le rôle des éléments absorbés | rédigée, à aligner | tle-a-sciences-r14 (V) |
| 15 | Séance 14 : Sort des résidus de la digestion : élimination des déchets (étude s… | rédigée, à aligner | tle-a-sciences-r15 (V) |
| 16 | Séance 15 : Apprentissage de l’intégration | rédigée, à aligner | tle-a-sciences-r16 (V) |
| 17 | Séance 16 : Constituants du sang et leurs rôles TP N°4 : Réalisation et observa… | rédigée, à aligner | tle-a-sciences-r17 (V) |
| 18 | Séance 17 : Milieu intérieur | rédigée, à aligner | tle-a-sciences-r18 (V) |
| 19 | Séance 18 : Nécessité du maintien de la constance du milieu intérieur | rédigée, à aligner | tle-a-sciences-r19 (V) |
| 20 | Séance 19 : Importance de l’élimination urinaire. | rédigée, à aligner | tle-a-sciences-r20 (V) |
| 21 | Séance 20 : Apprentissage de l’intégration | rédigée, à aligner | tle-a-sciences-r21 (V) |
| 22 | Séance 21: Rôle du système nerveux dans les relations interpersonnelles | rédigée, à aligner | tle-a-sciences-r22 (V) |
| 23 | Séance 22: Comportements psychosociaux dans la gestion d’un malade contagieux e… | rédigée, à aligner | tle-a-sciences-r23 (V) |
| 24 | Séance 23 : Apprentissage de l’intégration | rédigée, à aligner | tle-a-sciences-r24 (V) |
| 25 | Séance 24 : Grossesse | rédigée, à aligner | tle-a-sciences-r25 (V) |
| 26 | Séance 25 : Stérilité | rédigée, à aligner | tle-a-sciences-r26 (V) |
| 27 | Séance 26 : La procréation médicalement assistée | rédigée, à aligner | tle-a-sciences-r27 (V) |
| 28 | Séance 27 : Apprentissage de l’intégration | rédigée, à aligner | tle-a-sciences-r28 (V) |
| 29 | Séance 28 : Dysfonctionnements du système immunitaire : les maladies auto- immu… | rédigée, à aligner | tle-a-sciences-r29 (V) |
| 30 | Séance 29 : Le VIH-Sida et conséquences socioculturelles Séance 30 : Apprentiss… | rédigée, à aligner | tle-a-sciences-r30 (V) |
| 31 | Séance 31: Définition et classification des catastrophes | rédigée, à aligner | tle-a-sciences-r31 (V) |
| 32 | Séance 32: la gestion des catastrophes (prévision, prédiction, prévention Séanc… | rédigée, à aligner | tle-a-sciences-r32 (V) |
| 33 | Séance 34 : Transformation et conservation de fruits : cas de la mangue TP N°6:… | rédigée, à aligner | tle-a-sciences-r33 (V) |
| 34 | Séance 35 : Transformation et conservation de fruits : cas de la tomate | rédigée, à aligner | tle-a-sciences-r34 (V) |
| 35 | Séance 3 : Principaux organites cellulaires et leurs rôles TP N°1: Préparation … | rédigée, à aligner | tle-a-sciences-r35 (V) |
| 36 | Séance 36 : Apprentissage de l’intégration | rédigée, à aligner | tle-a-sciences-r36 (V) |
| 37 | Séance 37 : Valorisation des déchets papiers | rédigée, à aligner | tle-a-sciences-r37 (V) |
| 38 | TP N°5: Recyclage du papier en serviettes jetables, en papier hygiénique, en pa… | rédigée, à aligner | tle-a-sciences-r38 (V) |
| 39 | Séance 38 : Valorisation des déchets plastiques. TP N°7:-Recyclage des déchets … | rédigée, à aligner | tle-a-sciences-r39 (V) |

</details>

<details><summary>Arts — 0 rédigées sur 24 rangs, 23 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Histoire de Arts Plastiques (suite et fin) : Les artistes contemporains camerou… | manquante |  |
| 2 | Histoire : Origines de la musique (suite et fin): Les fondements de la musique … | manquante |  |
| 3 | Histoire du théâtre (suite et fin). Quelques périodes du théâtre - le théâtre c… | manquante |  |
| 4 | Intégration | manquante |  |
| 5 | Les formes d’expression de l’art contemporain (Le figuratif, le conceptuel et l… | manquante |  |
| 6 | Les techniques de composition : La perspective - la règle de tiers | manquante |  |
| 7 | Représentation et coloriage d’un paysage rural : Paysage Soudano sahélien | manquante |  |
| 8 | Intégration | manquante |  |
| 9 | Représentation et coloriage d'un paysage rural : Paysage Sawa | manquante |  |
| 10 | Représentation et coloriage d’un paysage rural : Paysage Grassfield | manquante |  |
| 11 | Les notes signes musicaux (suite et fin): les figures de notes -Les clés -Les s… | manquante |  |
| 12 | Intégration | manquante |  |
| 13 | Les altérations (suite) : - L’ordre des dièses et des bémols- Les tonalités | manquante |  |
| 14 | Les accords (suite et fin) : - les accords parfaits-les accords majeurs -les ac… | manquante |  |
| 15 | Les silences -Les nuances-Les accords fondamentaux-Les respirations-Les renvois… | manquante |  |
| 16 | Intégration | manquante |  |
| 17 | Pratique musicale: lecture d'une portée assortie des signes musicaux- les altér… | manquante |  |
| 18 | Analyse et interprétation d’un texte théâtral (suite et fin): texte camerounais | manquante |  |
| 19 | L’expression dramatique (suite et fin). -Entraînement à l’expression orale, à l… | manquante |  |
| 20 | Intégration | manquante |  |
| 21 | Evaluation | non-leçon |  |
| 22 | Ecriture du scénario au théâtre | manquante |  |
| 23 | L’action au théâtre : le jeu d'acteur : gestes, gestuelle, mime et mimique | manquante |  |
| 24 | Intégration | manquante |  |

</details>

<details><summary>Travail manuel — 0 rédigées sur 68 rangs, 65 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Introduction à la Production des objets en vannerie et Définition des concepts | manquante |  |
| 3 | Généralités sur les Arts plastiques : vocabulaire spécifique aux Arts Plastiques | manquante |  |
| 4 | Activités pratiques | manquante |  |
| 5 | Activités pratiques: vidéo sur l'artisanat | manquante |  |
| 6 | Activités pratiques: vidéo sur la production des objets en vannerie | manquante |  |
| 7 | Les matériels , les matériaux et leur utilité | manquante |  |
| 8 | Activités pratiques: découverte des matériaux, matériels et leur utilité | manquante |  |
| 9 | Activités pratiques : vidéo , capsules sur les matériaux, matériels | manquante |  |
| 10 | Activités Pratiques: manipulation des objets | manquante |  |
| 11 | Activités Pratiques: manipulation des objets ( suite) | manquante |  |
| 12 | Activités Pratiques: manipulation des objets ( FIN) | manquante |  |
| 13 | Les Techniques et réalisations en vannerie | manquante |  |
| 14 | Activités Pratiques : esquisse de réalisation | manquante |  |
| 15 | Activités Pratiques :esquisse de réalisation | manquante |  |
| 16 | Activités Pratiques : Vidéo sur l'esquisse de réalisation | manquante |  |
| 17 | Les étapes de réalisation des objets en vannerie | manquante |  |
| 18 | Activités pratiques:réalisation d'un objet en vannerie | manquante |  |
| 19 | L’entretien des produits de vannerie | manquante |  |
| 20 | Conservation des objets fabriqués en vannerie | manquante |  |
| 21 | Activités Pratiques sur la Conservation et l'entretien des objets en vannerie | manquante |  |
| 22 | Recherche de marchés | manquante |  |
| 23 | Commercialisation des œuvres réalisées | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique planification du travail | non-leçon |  |
| 2 | planification du travail | manquante |  |
| 3 | Equipement | manquante |  |
| 4 | Vidéo sur la découverte de l'équipement | manquante |  |
| 5 | Activité pratique sur la découverte de l'équipement | manquante |  |
| 6 | Activités pratiques : planification du travail et préparation des céréales | manquante |  |
| 7 | Activités pratiques : Planification du travail et préparation de tubercules et … | manquante |  |
| 8 | Activités pratiques : planification du travail et Préparation des céréales, tub… | manquante |  |
| 9 | Activités pratiques : vidéo sur la planification du travail et Préparation des … | manquante |  |
| 10 | Préparation des céréales, tubercules et racines | manquante |  |
| 11 | Transformation de tubercules et racines | manquante |  |
| 12 | Transformation de céréales | manquante |  |
| 13 | Activités pratiques : vidéo sur la transformation du manioc en tapioca | manquante |  |
| 14 | procédés de fabrication et de transformation (amidon, farine et céréales) | manquante |  |
| 15 | Activités pratiques : procédés de fabrication et de transformation (amidon, far… | manquante |  |
| 16 | Conservation des produits transformés | manquante |  |
| 17 | Commercialisation des produits transformés | manquante |  |
| 18 | Techniques de Commercialisation des produits transformés | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Introduction à la production de bovins de chair : Définition des concepts | manquante |  |
| 3 | Introduction à la production de bovins de chair : identification des races à él… | manquante |  |
| 4 | Activités pratiques: vidéo sur la production de bovins de chairs | manquante |  |
| 5 | Activités pratiques sur l'élevage des bovins de chair | manquante |  |
| 6 | L’installation d’une ferme des bovins de chair : les normes de construction | manquante |  |
| 7 | L’installation d’une ferme des bovins de chair : le choix des reproducteurs | manquante |  |
| 8 | L’installation d’une ferme des bovins de chair : la préparation du logement | manquante |  |
| 9 | Activités Pratiques sur l'installation de la ferme de bovins de chair | manquante |  |
| 10 | vidéo sur les races de bovins de chair | manquante |  |
| 11 | vidéo sur l'installation des bovins de chair | manquante |  |
| 12 | Activités pratiques | manquante |  |
| 13 | Les maladies bovines : prévention et traitement ( Définition et détermination) | manquante |  |
| 14 | Les maladies bovines : Techniques de prévention et méthodes de traitement | manquante |  |
| 15 | Activités Pratiques : vidéo sur les maladies bovines | manquante |  |
| 16 | Activités Pratiques sur les techniques de prévention des maladies | manquante |  |
| 17 | Activités Pratiques sur les maladies bovines | manquante |  |
| 18 | Activités Pratiques | manquante |  |
| 19 | L'abattage et la conservation de la viande de bovins de chair | manquante |  |
| 20 | Les différents marchés | manquante |  |
| 21 | La vente des bovins de chair : la détermination des couts de production | manquante |  |
| 22 | techniques d'abattage | manquante |  |
| 23 | techniques de conservation de la viande des bovins de chair | manquante |  |
| 24 | Activités pratiques :vidéo sur les techniques d'abattage et de conservation | manquante |  |
| 25 | La vente des bovins de chair : la détermination des couts de production | manquante |  |
| 26 | La vente des bovins de chair , la détermination des coûts de production | manquante |  |
| 27 | La vente des bovins de chair | manquante |  |

</details>

<details><summary>Économie sociale et familiale — 6 rédigées sur 21 rangs, 15 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Notions sur l'économie sociale et familiale • Définition des termes : Économie … | manquante |  |
| 2 | La planification des naissances • Définition de la planification des naissances… | rédigée | tle-a-esf-planification-naissances (V) |
| 3 | Les méthodes contraceptives • Présentation des méthodes contraceptives | rédigée | tle-a-esf-methodes-contraceptives (V) |
| 4 | Les méthodes contraceptives (suite) • Caractéristiques de chaque méthode | manquante |  |
| 5 | Avantages et inconvénients des méthodes (TP) • Avantages de chaque méthode cont… | manquante |  |
| 6 | Le tablier de cuisine – modèle et description • Définition du tablier de cuisin… | manquante |  |
| 7 | La gamme de montage du tablier de cuisine • Établissement de la gamme de montage | manquante |  |
| 8 | Confection du tablier de cuisine (TP) • Coupe et assemblage du tablier | manquante |  |
| 9 | Confection du tablier de cuisine (TP) (suite) • Finition et présentation | manquante |  |
| 10 | Les repas • Définition et types de repas • Importance de chaque repas • Composa… | rédigée | tle-a-esf-repas (V) |
| 11 | Entretien du linge selon les cas (TP) • Cas pratique : drap blanc taché de sang… | manquante |  |
| 12 | Réalisation d'un type de repas (TP) • Proposition d'un type de repas au choix •… | manquante |  |
| 13 | Le détachage des vêtements • Définition et but du détachage • Identification de… | rédigée | tle-a-esf-detachage (V) |
| 14 | Les différentes réceptions • Définition de la réception • Les types de réception | rédigée | tle-a-esf-receptions (V) |
| 15 | Le lavage des vêtements • Définition et but du lavage • Différentes opérations … | manquante |  |
| 16 | Les différentes réceptions (suite) • Caractéristiques de chaque mode de récepti… | manquante |  |
| 17 | Menu de réception (TP) • Proposition d'un menu de réception au choix • Réalisat… | manquante |  |
| 18 | Le code d'entretien du linge • Définition du code d'entretien du linge • Symbol… | rédigée | tle-a-esf-code-entretien-linge (V) |
| 19 | Fiches techniques de détachage et de lavage (TP) • Élaboration des fiches techn… | manquante |  |
| 20 | Lavage des différents textiles (TP) • Lavage du linge blanc et du linge de coul… | manquante |  |
| 21 | Lavage des différents textiles (TP) (suite) • Lavage des textiles naturels et a… | manquante |  |

</details>

<details><summary>Orientation-conseil — 2 rédigées sur 36 rangs, 34 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact – Présentation du programme-La gestion du temps (scolaire et e… | rédigée | tle-orient-temps (L) |
| 2 | Les techniques d’amélioration des performances scolaires : les attitudes scolai… | manquante |  |
| 3 | La préparation à long terme | rédigée | tle-orient-bac (L) |
| 4 | La préparation à moyen et court terme | manquante |  |
| 5 | Les attitudes pendant l’examen | manquante |  |
| 6 | Les attitudes après l’examen | manquante |  |
| 7 | Définition des notions (choix, problème , décision)- Les étapes de la prise de … | manquante |  |
| 8 | Autres éléments à prendre en compte lors de la prise de décision | manquante |  |
| 9 | Avantages liés à l’application du processus de prise de décision dans les situa… | manquante |  |
| 10 | Définition des concepts- Les modes d’expression d’affirmation de soi | manquante |  |
| 11 | Les comportements affirmatifs et non affirmatifs- Quelques techniques d’affirma… | manquante |  |
| 12 | Les différentes étapes de l’affirmation de soi-Les obstacles à l'affirmation de… | manquante |  |
| 13 | Les Universités d’Etat et Grandes Ecoles | manquante |  |
| 14 | Les Institutions Privées d’Enseignement Supérieur (IPES) | manquante |  |
| 15 | Les études à l’Etranger : les voies d’accès | manquante |  |
| 16 | Le système LMD | manquante |  |
| 17 | La vie estudiantine | manquante |  |
| 18 | Les éléments constitutifs des projets académique et professionnel (Connaissance… | manquante |  |
| 19 | L’élaboration des projets académique et professionnel : travaux pratiques | manquante |  |
| 20 | L’exploration des différentes sources d’information sur l’emploi-Les techniques… | manquante |  |
| 21 | Les documents nécessaires à la constitution d’un dossier de recrutement à un em… | manquante |  |
| 22 | Les voies d’accès à la Fonction Publique | manquante |  |
| 23 | L’exploration et la découverte des secteurs d’activités économiques | manquante |  |
| 24 | Les éléments nécessaires à la création d’un emploi personnel | manquante |  |
| 25 | La gestion d’une activité économique | manquante |  |
| 26 | La Patrie, l’Etat, la République et ses Institutions | manquante |  |
| 27 | Le rôle du citoyen dans l’Etat | manquante |  |
| 28 | Les actes patriotiques | manquante |  |
| 29 | Les conséquences des comportements anti patriotiques | manquante |  |
| 30 | La pluriethnicité, le multiculturalisme et l’approche genre | manquante |  |
| 31 | Le bénévolat et le volontariat | manquante |  |
| 32 | L’Œcuménisme religieux et l’intégration nationale | manquante |  |
| 33 | La conscience nationale et l’ouverture à la mondialité | manquante |  |
| 34 | Le tribalisme, la xénophobie, l’extrémisme violent, l’intégrisme, l’exclusion e… | manquante |  |
| 35 | Les conséquences des comportements discriminatoires et les sanctions encourues | manquante |  |
| 36 | La promotion de la lutte contre les comportements discriminatoires | manquante |  |

</details>

### Tle C

<details><summary>Français — 56 rédigées sur 86 rangs, 2 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Réception des textes : Etude des paratextes et lecture du texte ouvroir du Vieu… | rédigée, à aligner | tle-c-francais-vieux-negre-medaille-paratextes (V) |
| 2 | Langue française : Communication : Le référent et ses substituts | rédigée, à aligner | tle-c-francais-referent (V) |
| 3 | Production des textes : Dissertation : Analyse du sujet et formulation de la pr… | rédigée, à aligner | tle-c-francais-dissertation (V) |
| 4 | Langue française : Morphosyntaxe : La valeur des modes et des temps : Le mode s… | rédigée, à aligner | tle-c-francais-subjonctif (V) |
| 5 | Langue française : Stylistique/Rhétorique : Le texte narratif : caractéristique… | rédigée, à aligner | tle-c-francais-narratif (V) |
| 6 | Production des textes : la dissertation : recherche des idées | rédigée, à aligner | tle-c-francais-recherche-idees (V) |
| 7 | Langue française : Sémantique/Lexicologie : La néologie de sens | rédigée, à aligner | tle-c-francais-neologie-sens (V) |
| 8 | Langue française : Stylistique/Rhétorique : Le texte narratif : les types de fo… | rédigée, à aligner | tle-c-francais-focalisation (V) |
| 9 | Production des textes : Elaboration d’un plan détaillé de dissertation | rédigée, à aligner | tle-c-francais-plan-detaille (V) |
| 10 | Réception des textes : Le vieux nègre et la médaille : Contrôle de lecture, com… | non-leçon |  |
| 11 | Production des textes : Activités d’intégration sur la dissertation : Analyse d… | rédigée, à aligner | tle-c-francais-integration-dissertation-analyse-idees (V) |
| 12 | Production des textes : Activités d’intégration sur la dissertation : Elaborati… | rédigée, à aligner | tle-c-francais-integration-dissertation-plan-detaille (V) |
| 13 | Compte rendu et remédiation | non-leçon |  |
| 14 | Remédiation | non-leçon |  |
| 15 | Réception des textes : Le vieux nègre et la médaille : Lecture méthodique n°1 | lecture |  |
| 16 | Langue française : Communication : Les contenus manifestes et les contenus late… | rédigée, à aligner | tle-c-francais-contenus-latents (V) |
| 17 | Production des textes : Dissertation : Rédaction de l’introduction | rédigée, à aligner | tle-c-francais-introduction-dissertation (V) |
| 18 | Réception des textes : Le vieux nègre et la médaille : Lecture méthodique n°2 | lecture |  |
| 19 | Langue française : Morphosyntaxe : Les outils de liaison dans la phrase (conjon… | rédigée, à aligner | tle-c-francais-liaisons (V) |
| 20 | Production des textes : Dissertation : Rédaction d’un paragraphe | rédigée, à aligner | tle-c-francais-paragraphe-dissertation (V) |
| 21 | Réception des textes : Le vieux nègre et la médaille : Lecture méthodique n°3 | lecture |  |
| 22 | n Langue française : Stylistique/Rhétorique : Le texte argumentatif : stratégies | rédigée, à aligner | tle-c-francais-strategies-argumentatives (V) |
| 23 | : Production des textes : rédaction de la conclusion | rédigée, à aligner | tle-c-francais-conclusion-dissertation (V) |
| 24 | Production des textes : Activités d’intégration sur la dissertation (Rédaction … | rédigée, à aligner | tle-c-francais-integration-dissertation-introduction (V) |
| 25 | Production des textes : Activités d’intégration sur la dissertation (Rédaction … | rédigée, à aligner | tle-c-francais-integration-dissertation-paragraphe (V) |
| 26 | Production des textes : Activités d’intégration sur la dissertation (Rédaction … | rédigée, à aligner | tle-c-francais-integration-dissertation-conclusion (V) |
| 27 | Réception des textes : Le vieux nègre et la médaille : Lecture méthodique n°4 | lecture |  |
| 28 | Compte rendu et Remédiation | non-leçon |  |
| 29 | Remédiation | non-leçon |  |
| 30 | Réception des textes : Le vieux nègre et la médaille : Lecture méthodique n°5 | lecture |  |
| 31 | Langue française : Sémantique / Lexicologie : Les emprunts | rédigée | tle-c-francais-emprunts (V) |
| 32 | Production des textes : Contraction de texte : Structure argumentative du texte | rédigée, à aligner | tle-c-francais-contraction-structure-argumentative (V) |
| 33 | : Réception des textes : Le vieux nègre et la médaille : Exposé | manquante |  |
| 34 | Langue française : Communication : Les énoncés constatifs et les énoncés perfor… | rédigée, à aligner | tle-c-francais-constatifs-performatifs (V) |
| 35 | Production des textes : Contraction de texte : Technique de réduction | rédigée | tle-c-francais-contraction-resume (V) |
| 36 | Réception des textes : Le vieux nègre et la médaille : Inscription de l’œuvre s… | rédigée, à aligner | tle-c-francais-vieux-negre-medaille-contexte (V) |
| 37 | 39 : Langue française : Stylistique /Rhétorique : Le texte descriptif : caracté… | rédigée, à aligner | tle-c-francais-texte-descriptif (V) |
| 38 | Réception des textes : Le vieux nègre et la médaille : Bilan de l’étude de l’œu… | non-leçon |  |
| 39 | Production des textes : Activités d’intégration sur la contraction de texte (St… | rédigée, à aligner | tle-c-francais-integration-contraction-structure-resume (V) |
| 40 | Production des textes : Activités d’intégration sur la contraction de texte (Ré… | rédigée, à aligner | tle-c-francais-integration-contraction-resume (V) |
| 41 | Réception des textes : Les activités augurales de Ngum a Jemea et lecture du te… | rédigée, à aligner | tle-c-francais-ngum-a-jemea-activites-augurales (V) |
| 42 | Compte rendu et remédiation | non-leçon |  |
| 43 | Remédiation | non-leçon |  |
| 44 | Langue française : Communication : Les actes locutoire, illocutoire et perlocut… | rédigée, à aligner | tle-c-francais-actes-de-langage (V) |
| 45 | Langue française : Morphosyntaxe : Les liaisons dans la phrase : adverbe, locut… | rédigée, à aligner | tle-c-francais-liaisons-adverbes (V) |
| 46 | Production des textes : contraction de texte : structure argumentative du texte | doublon (rang 32) |  |
| 47 | Réception des textes : Ngum a Jemea : Contrôle de lecture et compte rendu | non-leçon |  |
| 48 | Langue française : Sémantique / Lexicologie : L’hypéronymie, l’hyponymie | rédigée, à aligner | tle-c-francais-hyperonymie (V) |
| 49 | Production des textes : Contraction de texte : technique d’analyse | rédigée | tle-c-francais-contraction-analyse (V) |
| 50 | Réception des textes : Ngum a Jemea : Négociation du projet d’étude | non-leçon |  |
| 51 | Langue française ; Stylistique/Rhétorique : Le texte théâtral : monologue, dial… | rédigée, à aligner | tle-c-francais-texte-theatral (V) |
| 52 | Production des textes : Contraction de texte : Rédaction de l’analyse | rédigée, à aligner | tle-c-francais-contraction-redaction-analyse (V) |
| 53 | Réception des textes : Ngum a Jemea : Lecture méthodique 1 | lecture |  |
| 54 | Production des textes : Activités d’intégration sur la contraction de texte : S… | rédigée, à aligner | tle-c-francais-integration-contraction-structure-analyse (V) |
| 55 | Production des textes : Activités d’intégration sur la contraction de texte : R… | rédigée, à aligner | tle-c-francais-integration-contraction-analyse (V) |
| 56 | Langue française : Morphosyntaxe : La valeur des temps et des modes : l’impérat… | rédigée, à aligner | tle-c-francais-valeurs-imperatif (V) |
| 57 | Compte rendu et remédiation | non-leçon |  |
| 58 | Remédiation | non-leçon |  |
| 59 | Réception des textes : Ngum a Jemea : Lecture méthodique 2 | lecture |  |
| 60 | Langue française : Sémantique/Lexicologie : Synonymie, antonymie | rédigée, à aligner | tle-c-francais-synonymie-antonymie (V) |
| 61 | Production des textes : Discussion : Analyse d’un sujet de discussion | rédigée, à aligner | tle-c-francais-discussion-analyse-sujet (V) |
| 62 | Réception des textes : Ngum a Jemea : Lecture méthodique n°3 | lecture |  |
| 63 | Langue française : Stylistique/Rhétorique : Les tonalités tragique, dramatique … | rédigée | tle-c-francais-tonalites (V) |
| 64 | Production des textes : Discussion : Recherche des idées | rédigée, à aligner | tle-c-francais-discussion-recherche-idees (V) |
| 65 | Réception des textes : Ngum a Jemea : Lecture méthodique n°4 | lecture |  |
| 66 | Langue française : Sémantique/Lexicologie : Abréviations : troncation, contract… | rédigée, à aligner | tle-c-francais-abreviations (V) |
| 67 | Production des textes : Discussion : Elaboration d’un plan détaillé | rédigée, à aligner | tle-c-francais-discussion-plan-detaille (V) |
| 68 | Langue française : Stylistique/Rhétorique : Les tonalités épique et polémique | rédigée, à aligner | tle-c-francais-tonalites-epique-polemique (V) |
| 69 | Production des textes : Activités d’intégration : Analyse d’un sujet de discuss… | rédigée, à aligner | tle-c-francais-integration-discussion-analyse-idees (V) |
| 70 | Production des textes : Activités d’intégration : Elaboration d’un plan détaillé | rédigée, à aligner | tle-c-francais-integration-discussion-plan-detaille (V) |
| 71 | Réception des textes : Ngum a Jemea : Lecture méthodique 5 | lecture |  |
| 72 | Compte rendu et remédiation | non-leçon |  |
| 73 | Remédiation | non-leçon |  |
| 74 | Réception des textes : Exposé sur un thème de Ngum a Jemea | manquante |  |
| 75 | Langue française : Sémantique/Lexicologie : Les relations lexicales : paronymie… | rédigée, à aligner | tle-c-francais-paronymie (V) |
| 76 | Production des textes : Discussion : Rédaction de l’introduction | rédigée, à aligner | tle-c-francais-discussion-introduction (V) |
| 77 | Réception des textes : Ngum a Jemea : Inscription de l’œuvre dans son contexte | rédigée, à aligner | tle-c-francais-ngum-a-jemea-contexte (V) |
| 78 | Production des textes : Discussion : Rédaction du paragraphe | rédigée, à aligner | tle-c-francais-discussion-paragraphe-argumentatif (V) |
| 79 | Réception des textes : Ngum a Jemea : Bilan de l’étude de l’œuvre | non-leçon |  |
| 80 | Langue française : Stylistique/Rhétorique : Le texte explicatif : caractéristiq… | rédigée, à aligner | tle-c-francais-texte-explicatif-visees (V) |
| 81 | Production des textes : Discussion : Rédaction de la conclusion | rédigée, à aligner | tle-c-francais-discussion-conclusion (V) |
| 82 | Production des textes : Activités d’intégration : Rédaction de l’introduction d… | rédigée, à aligner | tle-c-francais-integration-discussion-introduction (V) |
| 83 | Production des textes : Activités d’intégration : Rédaction du paragraphe | rédigée, à aligner | tle-c-francais-integration-discussion-paragraphe (V) |
| 84 | Production des textes : Activités d’intégration : Rédaction de la conclusion | rédigée, à aligner | tle-c-francais-integration-discussion-conclusion (V) |
| 85 | Compte rendu et remédiation | non-leçon |  |
| 86 | Remédiation | non-leçon |  |

</details>

<details><summary>Anglais — 32 rédigées sur 66 rangs, 29 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Listening: Texts about undergoing a job interview. | manquante |  |
| 2 | Grammar: Revise the problem areas in grammar. | manquante |  |
| 3 | Vocabulary: Words and expression related to undergoing a job interview. | rédigée, à aligner | tle-c-anglais-job-interview (V) |
| 4 | Speaking: Exchanges information about applying for a passport. | manquante |  |
| 5 | Grammar: Review tenses in the previous years + present perfect continuous and f… | rédigée, à aligner | tle-c-anglais-tenses (V) |
| 6 | Vocabulary: Words and expressions related to applying for a passport. | rédigée, à aligner | tle-c-anglais-passport (V) |
| 7 | Reading: Texts on recreational activities. | rédigée, à aligner | tle-c-anglais-reading-recreation (V) |
| 8 | Grammar: Revise question tags. | rédigée, à aligner | tle-c-anglais-question-tags (V) |
| 9 | Vocabulary: Words and expressions related to recreational activities. | manquante |  |
| 10 | Grammar: Phrasal verbs and prepositional phrases. | rédigée, à aligner | tle-c-anglais-phrasal-verbs (V) |
| 11 | Words and expressions related to anticipating one's second language needs at wo… | manquante |  |
| 12 | Writing: Writes compositions about anticipating one's second language needs at … | rédigée | tle-c-anglais-writing-second-language-work (V) |
| 13 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 14 | Listening: Texts on comparing prices or quality to determine the best buys for … | manquante |  |
| 15 | Grammar: Adverbs (for, since, ago, after, afterwards, etc.). | rédigée, à aligner | tle-c-anglais-adverbs-time (V) |
| 16 | Vocabulary: Words and expressions related to comparing prices or quality to det… | rédigée, à aligner | tle-c-anglais-best-buys (V) |
| 17 | Speaking: Exchanges information about using banking services. | rédigée, à aligner | tle-c-anglais-banking (V) |
| 18 | Grammar: Complex sentences: coordination, subordination. | rédigée | tle-c-anglais-complex-sentences (V) |
| 19 | Vocabulary: Words and expressions related to banking services. | manquante |  |
| 20 | Reading: Texts on helping with fund-raising activities/support groups in the ac… | rédigée | tle-c-anglais-reading-fund-raising (V) |
| 21 | Grammar: Expressing preferences. | rédigée | tle-c-anglais-grammar-preferences (V) |
| 22 | Vocabulary: Words and expressions related to helping with fund-raising activiti… | manquante |  |
| 23 | Grammar: Other forms of comparing, e.g. double, degree, equality, etc. | rédigée | tle-c-anglais-comparing (V) |
| 24 | Vocabulary: Words and expressions related to taking part and managing time in c… | manquante |  |
| 25 | Writing: Writes compositions on taking part and managing time in community/work… | rédigée | tle-c-anglais-writing-managing-time (V) |
| 26 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 27 | Listening: Texts on keeping informed about health problems related to drugs, to… | rédigée | tle-c-anglais-listening-drugs-ageing (V) |
| 28 | Grammar: Revise clauses. | manquante |  |
| 29 | Vocabulary: Words and expressions related to keeping informed about health prob… | manquante |  |
| 30 | Speaking: Exchanges information about preventing communicable diseases in schoo… | rédigée | tle-c-anglais-speaking-communicable-diseases (V) |
| 31 | Grammar: Direct and indirect speech. | manquante |  |
| 32 | Vocabulary: Words and expressions related to preventing communicable diseases i… | manquante |  |
| 33 | Reading: Texts about environmental issues like climate change and global warmin… | rédigée | tle-c-anglais-reading-climate-change (V) |
| 34 | Grammar: 1st, 2nd, and 3rd conditionals. | rédigée | tle-c-anglais-conditionals (V) |
| 35 | Vocabulary: Words and expressions related to environmental issues like climate … | manquante |  |
| 36 | Grammar: More difficult structures with adjectives: How + adj, the superlative,… | rédigée | tle-c-anglais-grammar-adjective-structures (V) |
| 37 | Vocabulary: Words and expressions related to garbage collection, disposal, and … | manquante |  |
| 38 | Writing: Writes compositions on garbage collection, disposal, and recycling ser… | rédigée | tle-c-anglais-composition (V) |
| 39 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 40 | Listening: Texts on volunteering in gender equality promotion activities. | rédigée | tle-c-anglais-listening-gender-equality-volunteering (V) |
| 41 | Grammar: Revision: Direct and indirect speech. | rédigée | tle-c-anglais-reported-speech (V) |
| 42 | Vocabulary: Words and expressions related to volunteering in gender equality pr… | manquante |  |
| 43 | Speaking: Exchanges information on participating in training activities/courses… | rédigée | tle-c-anglais-speaking-democracy-training (V) |
| 44 | Grammar: Phrasal verbs. | manquante |  |
| 45 | Vocabulary: Words and expressions related to training activities/courses on dem… | manquante |  |
| 46 | Reading: Texts about taking part in polls/surveys. | rédigée | tle-c-anglais-reading-polls-surveys (V) |
| 47 | Grammar: Sequence of tenses, word order. | rédigée | tle-c-anglais-grammar-sequence-tenses-word-order (V) |
| 48 | Vocabulary: Words and expressions related to polls/surveys. | manquante |  |
| 49 | Grammar: Review phrasal verbs in simple expressions of purpose. | manquante |  |
| 50 | Vocabulary: Words and expresssions related to campaigning and voting for leader… | manquante |  |
| 51 | Writing: Writes compositions on campaigning and voting for leaders. | rédigée | tle-c-anglais-writing-campaigning-voting (V) |
| 52 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 53 | Listening: Texts about subscribing to service packages (telephone/internet serv… | rédigée | tle-c-anglais-listening-service-packages (V) |
| 54 | Grammar: General revision. | manquante |  |
| 55 | Vocabulary: Words and expressions related to exploiting service packages (telep… | manquante |  |
| 56 | Speaking: Exchanges information on using ICTs to enhance work or learning. | rédigée | tle-c-anglais-speaking-icts-learning (V) |
| 57 | General revision: Revise previous aspects of grammar. | manquante |  |
| 58 | Vocabulary: Words and expressions related to using ICTs to enhance work or lear… | manquante |  |
| 59 | Reading: Texts on using ICTs as recreational resources at home or in the commun… | rédigée | tle-c-anglais-reading-icts-recreation (V) |
| 60 | Grammar: The active and passive voices. | rédigée | tle-c-anglais-passive-voice (V) |
| 61 | Vocabulary: Words and expressions related to using ICTs as recreational resourc… | manquante |  |
| 62 | Grammar: General revision. | manquante |  |
| 63 | Vocabulary: Words and expressions related to difficulties with the use of ICTs … | manquante |  |
| 64 | Writing: Writes compositions on difficulties with the use of ICTs at work or fo… | rédigée | tle-c-anglais-writing-ict-difficulties (V) |
| 65 | General revision | manquante |  |
| 66 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |

</details>

<details><summary>Mathématiques — 62 rédigées sur 62 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Division euclidienne dans N | rédigée, à aligner | tle-c-maths-r01 (V) |
| 2 | Numération binaire et numération décimale | rédigée | tle-maths-binaire (L) |
| 3 | Divisibilité dans Z et notion de congruence | rédigée | tle-c-maths-r03 (V) |
| 4 | Nombres premiers | rédigée, à aligner | tle-c-maths-r04 (V) |
| 5 | PGCD et PPCM | rédigée | tle-c-maths-r05 (V) |
| 6 | Propriétés de Bézout, de Gauss et équations diophantiennes | rédigée | tle-c-maths-r06 (V) |
| 7 | Écriture algébrique, calculs dans C | rédigée | tle-c-maths-r07 (V) |
| 8 | Nombres complexes conjugués | rédigée | tle-c-maths-r08 (V) |
| 9 | Module d’un nombre complexe | rédigée | tle-c-maths-r09 (V) |
| 10 | Équations de degré 2 et 3 dans C | rédigée | tle-c-maths-r10 (V) |
| 11 | Limites des fonctions trigonométriques et des fonctions irrationnelles | rédigée, à aligner | tle-c-maths-r11 (V) |
| 12 | Fonction continue sur un intervalle | rédigée | tle-c-maths-r12 (V) |
| 13 | Fonction continue et strictement monotone | rédigée | tle-c-maths-r13 (V) |
| 14 | Dérivabilité de la bijection réciproque et inégalités des accroissements finis | rédigée | tle-c-maths-r14 (V) |
| 15 | Représentations graphiques des fonctions | rédigée, à aligner | tle-c-maths-r15 (V) |
| 16 | Espaces vectoriels sur | rédigée, à aligner | tle-c-maths-r16 (V) |
| 17 | Dérivabilité de la bijection réciproque et inégalités des accroissements finis | rédigée, à aligner | tle-c-maths-r17 (V) |
| 18 | Applications linéaires | rédigée, à aligner | tle-c-maths-r18 (V) |
| 19 | Tableaux à des effectifs et nuage de points | rédigée | tle-c-maths-r19 (V) |
| 20 | Ajustements linéaires | rédigée | tle-c-maths-r20 (V) |
| 21 | Orientation de l’espace et produit vectoriel. | rédigée, à aligner | tle-c-maths-r21 (V) |
| 22 | Propriétés du produit vectoriel | rédigée, à aligner | tle-c-maths-r22 (V) |
| 23 | Applications du produit vectoriel | rédigée, à aligner | tle-c-maths-r23 (V) |
| 24 | Raisonnement par récurrence | rédigée | tle-c-maths-r24 (V) |
| 25 | Suites monotones ; suites bornées | rédigée | tle-c-maths-r25 (V) |
| 26 | Étude de la convergence de certaines suites définies par | rédigée | tle-c-maths-r26 (V) |
| 27 | Limite d’une suite en utilisant | rédigée | tle-c-maths-r27 (V) |
| 28 | Quelques vocabulaires | rédigée | tle-c-maths-r28 (V) |
| 29 | Quelques propriétés et algorithmes | rédigée | tle-c-maths-r29 (V) |
| 30 | Représentation d’un complexe : Image et affixe | rédigée | tle-c-maths-r30 (V) |
| 31 | Écriture trigonométrique et notation exponentielle | rédigée | tle-c-maths-r31 (V) |
| 32 | Linéarisation et racines nièmes | rédigée | tle-c-maths-r32 (V) |
| 33 | Complexes et géométrie | rédigée | tle-c-maths-r33 (V) |
| 34 | Expressions complexes et expressions analytiques | rédigée | tle-c-maths-r34 (V) |
| 35 | Propriétés des similitudes directes et utilisations | rédigée | tle-c-maths-r35 (V) |
| 36 | Primitives d’une fonction continues sur un intervalle | rédigée | tle-c-maths-r36 (V) |
| 37 | Détermination des primitives | rédigée | tle-c-maths-r37 (V) |
| 38 | Le logarithme népérien | rédigée | tle-c-maths-r38 (V) |
| 39 | Autres fonctions logarithmes | rédigée | tle-c-maths-r39 (V) |
| 40 | Vocabulaire des probabilités | rédigée | tle-c-maths-r40 (V) |
| 41 | Probabilité d’un évènement: calculs | rédigée | tle-c-maths-r41 (V) |
| 42 | Probabilités conditionnelles | rédigée | tle-c-maths-r42 (V) |
| 43 | Variables aléatoires | rédigée | tle-c-maths-r43 (V) |
| 44 | Épreuves de Bernoulli et loi binomiale | rédigée | tle-c-maths-r44 (V) |
| 45 | Fonction exponentielle népérienne : | rédigée | tle-c-maths-r45 (V) |
| 46 | Fonction exponentielle: | rédigée | tle-c-maths-r46 (V) |
| 47 | Fonction: | rédigée | tle-c-maths-r47 (V) |
| 48 | Présentation générale | rédigée, à aligner | tle-c-maths-r48 (V) |
| 49 | Définition mono focale | rédigée, à aligner | tle-c-maths-r49 (V) |
| 50 | Définition analytique et construction | rédigée | tle-c-maths-r50 (V) |
| 51 | Tangente à une conique | rédigée, à aligner | tle-c-maths-r51 (V) |
| 52 | Similitude directes et coniques | rédigée, à aligner | tle-c-maths-r52 (V) |
| 53 | Présentation et propriétés de calculs | rédigée | tle-c-maths-r53 (V) |
| 54 | Applications : Calculs d’aires et de volumes | rédigée | tle-c-maths-r54 (V) |
| 55 | Positivité et Inégalité de la moyenne | rédigée | tle-c-maths-r55 (V) |
| 56 | Quelques méthodes de calculs des intégrales | rédigée | tle-c-maths-r56 (V) |
| 57 | Valeurs approchées d’une intégrale | rédigée | tle-c-maths-r57 (V) |
| 58 | Réflexions de l’espace | rédigée, à aligner | tle-c-maths-r58 (V) |
| 59 | Demi-tours | rédigée, à aligner | tle-c-maths-r59 (V) |
| 60 | Présentation | rédigée | tle-c-maths-r60 (V) |
| 61 | Équations et | rédigée | tle-c-maths-r61 (V) |
| 62 | Equations du type | rédigée | tle-c-maths-r62 (V) |

</details>

<details><summary>Physique — 38 rédigées sur 38 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Erreur et incertitud sur la mesure | rédigée | tle-c-physique-r01 (V) |
| 2 | Dimensions d'une grandeur - Homogénéité d'une relation | rédigée | tle-c-physique-r02 (V) |
| 3 | Force gravitation-Loi d'attraction universel | rédigée | tle-c-physique-r03 (V) |
| 4 | Champ de gravitation | rédigée | tle-c-physique-r04 (V) |
| 5 | Charge électrique et phénomène d'électrisation - Forces électrostatiques - Loi … | rédigée | tle-c-physique-r05 (V) |
| 6 | Champ électrostatique - Champ à l'intérieur d'un condensateur | rédigée | tle-c-physique-r06 (V) |
| 7 | Force magnétique - Champ magnétique crée par un conducteur parcouru par un cour… | rédigée | tle-c-physique-r07 (V) |
| 8 | Interaction entre conducteur parcouru par un courant- Force de Lorentz | rédigée | tle-c-physique-r08 (V) |
| 9 | Les paramètres cinématiques - Enoncer des lois de Newton - Dynamique des solides | rédigée, à aligner | tle-c-physique-r09 (V) |
| 10 | Mouvement rectiligne | rédigée | tle-c-physique-r10 (V) |
| 11 | Mouvement plan | rédigée | tle-c-physique-r11 (V) |
| 12 | Mouvement d'un pendule conique, d'un véhicule dans virage et d'un satellite. | rédigée | tle-c-physique-r12 (V) |
| 13 | Mouvement dans un champ électrique | rédigée | tle-c-physique-r13 (V) |
| 14 | Mouvement dans un champ magnétique | rédigée | tle-c-physique-r14 (V) |
| 15 | généralités sur les systèmes oscillants | rédigée | tle-c-physique-r15 (V) |
| 16 | Pendule en translation | rédigée | tle-c-physique-r16 (V) |
| 17 | pendule en rotation | rédigée, à aligner | tle-c-physique-r17 (V) |
| 18 | Pendule simple - Oscillations amorties - Résonnance. | rédigée | tle-c-physique-r18 (V) |
| 19 | Symbole normalisé - Charge et décharge - Capacité | rédigée | tle-c-physique-r19 (V) |
| 20 | Condensateur plan - Association de condensateurs - Expression de l'énergie emma… | rédigée, à aligner | tle-c-physique-r20 (V) |
| 21 | Cas circuit Rc - Cas circuit RL - Cas circuit LC | rédigée | tle-c-physique-r21 (V) |
| 22 | Cas circuit RLC - Oscillations électriques libres et oscillations forcées | rédigée | tle-c-physique-r22 (V) |
| 23 | Réponse en intensité d'un circuit RLC - Puissance en régime sinusoïdale. | rédigée | tle-c-physique-r23 (V) |
| 24 | Définition - Principe de captage d'une grandeur physique - Exemple de dipôle co… | rédigée, à aligner | tle-c-physique-r24 (V) |
| 25 | Les différents éléments d'une chaîne électronique et schématisation - Exemples … | rédigée, à aligner | tle-c-physique-r25 (V) |
| 26 | Stroboscopie | rédigée | tle-c-physique-r26 (V) |
| 27 | Ondes progressives transversales et longitudinales | rédigée | tle-c-physique-r27 (V) |
| 28 | Principe de superposition - Interférences | rédigée | tle-c-physique-r28 (V) |
| 29 | Phénomène de diffraction de la lumière - Interférence lumineuse | rédigée | tle-c-physique-r29 (V) |
| 30 | Exemples de manifestations de l'effet Doppler - Applications technologiques | rédigée | tle-c-physique-r30 (V) |
| 31 | Définitions - Etude expérimentale | rédigée | tle-c-physique-r31 (V) |
| 32 | Définition - relation entre la longueur d'onde du photon final et la longueur d… | rédigée, à aligner | tle-c-physique-r32 (V) |
| 33 | Spectre et transitions | rédigée, à aligner | tle-c-physique-r33 (V) |
| 34 | Nucléons - Isotopes - Energie de liaison - Stabilité | rédigée | tle-c-physique-r34 (V) |
| 35 | Généralités - Les différents types de réactions nucléaires | rédigée | tle-c-physique-r35 (V) |
| 36 | Activité d'une source radioactive - Loi de décroissance - Applications de la ra… | rédigée | tle-c-physique-r36 (V) |
| 37 | Différentes types de réactions nucléaires provoquées | rédigée | tle-c-physique-r37 (V) |
| 38 | Dangers de l'exposition aux rayonnements radioactifs - Méthodes de radioprotect… | rédigée | tle-c-physique-r38 (V) |

</details>

<details><summary>Chimie — 25 rédigées sur 25 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Réaction avec le sodium | rédigée | tle-c-chimie-r01 (V) |
| 2 | Déshydratation (inter et intra moléculaire) | rédigée | tle-c-chimie-r02 (V) |
| 3 | Oxydation (combustion et oxydation ménagée) | rédigée | tle-c-chimie-r03 (V) |
| 4 | Estérification (définition, caractéristiques , propriétes ) | rédigée | tle-c-chimie-r04 (V) |
| 5 | Préparation des alcools (par hydratation d’un alcène, par fermentation) | rédigée | tle-c-chimie-r05 (V) |
| 6 | Définitions - structure - nomenclature et propriétés physiques | rédigée | tle-c-chimie-r06 (V) |
| 7 | Propriétés chimiques : propriétés acides ; formation des chlorure d’acyles, d’a… | rédigée | tle-c-chimie-r07 (V) |
| 8 | Propriétés chimiques : Formation des amides ; réaction de polycondensation et d… | rédigée | tle-c-chimie-r08 (V) |
| 9 | Généralités et propriétés physiques des amines | rédigée | tle-c-chimie-r09 (V) |
| 10 | Propriétés chimiques des amines | rédigée | tle-c-chimie-r10 (V) |
| 11 | Généralités et propriétés chimiques | rédigée | tle-c-chimie-r11 (V) |
| 12 | Synthèse des polypeptides | rédigée | tle-c-chimie-r12 (V) |
| 13 | Isomérie de constitution | rédigée | tle-c-chimie-r13 (V) |
| 14 | Stéreoisomérie | rédigée | tle-c-chimie-r14 (V) |
| 15 | Evolution des systèmes chimiques et étude des vitesses des réactions | rédigée | tle-c-chimie-r15 (V) |
| 16 | Facteurs cinétiques | rédigée | tle-c-chimie-r16 (V) |
| 17 | La molécule d'eau-autoprotolyse-pH des solutions | rédigée | tle-c-chimie-r17 (V) |
| 18 | Acide fort | rédigée | tle-c-chimie-r18 (V) |
| 19 | Base forte | rédigée | tle-c-chimie-r19 (V) |
| 20 | Etude d'un acide faible -etude d'une base faible | rédigée | tle-c-chimie-r20 (V) |
| 21 | Couple acide/ base -constante d'équilibre - domaine de prédominance | rédigée | tle-c-chimie-r21 (V) |
| 22 | Dosage acide fort - base forte | rédigée | tle-c-chimie-r22 (V) |
| 23 | Dosage acide faible - base forte | rédigée | tle-c-chimie-r23 (V) |
| 24 | Dosage base faible - acide fort | rédigée | tle-c-chimie-r24 (V) |
| 25 | Les solutions tampons | rédigée | tle-c-chimie-r25 (V) |

</details>

<details><summary>SVT — 45 rédigées sur 45 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Séance 1 : Cellule en microscopie optique TP 1 : Préparation et observation des… | rédigée | tle-c-svt-r01 (V) |
| 2 | Séance 3 : Échanges d’eau : l’osmose et la dialyse TP 2 : Mise en évidence du p… | rédigée | tle-c-svt-r02 (V) |
| 3 | Séance 4 : Échanges de substances dissoutes : le transport passif et le transpo… | rédigée | tle-c-svt-r03 (V) |
| 4 | Séance 5 : Échanges de particules : l’endocytose, l’exocytose et importance des… | rédigée | tle-c-svt-r04 (V) |
| 5 | Séance 6 : Apprentissage de l’intégration CA 1 | rédigée | tle-c-svt-r05 (V) |
| 6 | Séance 7 : Structure des acides nucléiques et duplication de l’ADN TP 3 : Réali… | rédigée | tle-c-svt-r06 (V) |
| 7 | Séance 8 : L’étude de la biosynthèse des protéines et relation entre la protéin… | rédigée | tle-c-svt-r07 (V) |
| 8 | Séance 9 : Structure, rôle des gonades et méiose TP 4 : dissection d’un mammifè… | rédigée | tle-c-svt-r08 (V) |
| 9 | Séance 10 : Apprentissage de l’intégration CA 2 | rédigée | tle-c-svt-r09 (V) |
| 10 | Séance 11 : Gamétogenèse et fécondation | rédigée | tle-c-svt-r10 (V) |
| 11 | Séance 12 : Apprentissage de l’intégration CA 3 | rédigée | tle-c-svt-r11 (V) |
| 12 | Séance 13 : Formes alléliques d’un gène et brassage interchromosomique (monohyb… | rédigée | tle-c-svt-r12 (V) |
| 13 | Séance 14 : Brassage interchromosomique (dihybridisme, notion de test-cross) | rédigée | tle-c-svt-r13 (V) |
| 14 | Séance 15 : Brassage intrachromosomique (dihybridisme avec gènes liés) | rédigée | tle-c-svt-r14 (V) |
| 15 | Séance 16 : Hérédité autosomique (albinisme, drépanocytose, achondroplasie, gro… | rédigée | tle-c-svt-r15 (V) |
| 16 | Séance 17 : Hérédité gonosomique (daltonisme, hémophilie) et les mutations géni… | rédigée | tle-c-svt-r16 (V) |
| 17 | Séance 18 : Apprentissage de l’intégration CA 4 | rédigée | tle-c-svt-r17 (V) |
| 18 | Séance 19 : Le tissu nerveux (Rappels) TP 8 : Dissection et observation de l’en… | rédigée | tle-c-svt-r18 (V) |
| 19 | Séance 20 : Les notions de potentiels de repos et d’action d’un neurone TP 9 : … | rédigée | tle-c-svt-r19 (V) |
| 20 | Séance 21 : La conduction du message nerveux le long d’une fibre nerveuse et vi… | rédigée | tle-c-svt-r20 (V) |
| 21 | Séance 22 : La notion de synapse | rédigée | tle-c-svt-r21 (V) |
| 22 | Séance 23 : Apprentissage de l’intégration CA 5 | rédigée | tle-c-svt-r22 (V) |
| 23 | Séance 24 : L’origine des cellules immunitaires et structures de reconnaissance… | rédigée | tle-c-svt-r23 (V) |
| 24 | Séance 25 : Les mécanismes de la réponse immunitaire non spécifique (rappels su… | rédigée | tle-c-svt-r24 (V) |
| 25 | éance 26 : La réponse à médiation humorale et la mémoire immunitaire | rédigée | tle-c-svt-r25 (V) |
| 26 | Séance 27 : Les maladies auto-immunes TP 11 : Réalisation de la maquette de la … | rédigée | tle-c-svt-r26 (V) |
| 27 | Séance 28 : Le VIH/Sida et ses conséquences socioculturelles TP 12 : Expérience… | rédigée | tle-c-svt-r27 (V) |
| 28 | Séance 30 : Régulation des hormones sexuelles chez l’homme | rédigée | tle-c-svt-r28 (V) |
| 29 | Séance 31 : Régulation des hormones sexuelles chez la femme | rédigée | tle-c-svt-r29 (V) |
| 30 | Séance 32 : L’infertilité | rédigée | tle-c-svt-r30 (V) |
| 31 | Séance 33 : La glycémie (facteurs de variation et régulation hormonale) TP 13 :… | rédigée | tle-c-svt-r31 (V) |
| 32 | Séance 34 : La glycémie (conséquences : d’une élévation permanente ; d’une bais… | rédigée | tle-c-svt-r32 (V) |
| 33 | Séance 35 : La pression artérielle : mesure et paramètres physiologiques à l’or… | rédigée | tle-c-svt-r33 (V) |
| 34 | Séance 36 : La pression artérielle : conséquence d’une élévation /baisse perman… | rédigée, à aligner | tle-c-svt-r34 (V) |
| 35 | Séance 37 : Apprentissage de l’intégration CA 7 et 8 | rédigée, à aligner | tle-c-svt-r35 (V) |
| 36 | Séance 38 : Définitions, classification et gestion des catastrophes (prévision,… | rédigée | tle-c-svt-r36 (V) |
| 37 | Séance 39 : Apprentissage de l’intégration CA 9 | rédigée, à aligner | tle-c-svt-r37 (V) |
| 38 | Séance 40 : Transformation et conservation des fruits de saison : cas de la man… | rédigée | tle-c-svt-r38 (V) |
| 39 | Séance 41 : Transformation et conservation des fruits de saison : cas de la tom… | rédigée | tle-c-svt-r39 (V) |
| 40 | Séance 42 : Apprentissage de l’intégration CA 10 | rédigée, à aligner | tle-c-svt-r40 (V) |
| 41 | Séance 43 : Énergies renouvelables (production des biocarburants) TP 17 : Techn… | rédigée, à aligner | tle-c-svt-r41 (V) |
| 42 | Séance 44 : Apprentissage de l’intégration CA 11 | rédigée, à aligner | tle-c-svt-r42 (V) |
| 43 | Séance 45 : Valorisation des déchets papiers TP 19 : Recyclage du papier en ser… | rédigée, à aligner | tle-c-svt-r43 (V) |
| 44 | Séance 46 : Avantages de la valorisation des déchets TP 20 : - Recyclage des dé… | rédigée, à aligner | tle-c-svt-r44 (V) |
| 45 | Séance 47 : Apprentissage de l’intégration CA 11 et 12 | rédigée, à aligner | tle-c-svt-r45 (V) |

</details>

<details><summary>Géographie — 25 rédigées sur 25 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | La diversité physique du Cameroun | rédigée, à aligner | tle-c-geo-diversite-physique (V) |
| 2 | TP1 : Construction d’une carte physique duCameroun | rédigée, à aligner | tle-c-geo-tp-carte-physique (V) |
| 3 | Les grands groupes humains | rédigée, à aligner | tle-c-geo-groupes-humains (V) |
| 4 | TP2 : Construction et lecture de la carte de la répartition de la population du… | rédigée, à aligner | tle-c-geo-tp-carte-population (V) |
| 5 | Les villes du Cameroun | rédigée, à aligner | tle-c-geo-villes (V) |
| 6 | L’agriculture traditionnelle : De grandes améliorations | rédigée, à aligner | tle-c-geo-agriculture-traditionnelle (V) |
| 7 | Les transformations de l’élevage et de la pêche traditionnelle | rédigée, à aligner | tle-c-geo-elevage-peche (V) |
| 8 | Dossier 1: Le role de l'Etat dans le développement des activités agropastorales… | rédigée, à aligner | tle-c-geo-role-etat-agropastoral (V) |
| 9 | L’évolution de l’artisanat | rédigée, à aligner | tle-c-geo-artisanat (V) |
| 10 | L’agriculture des grandes plantations | rédigée, à aligner | tle-c-geo-grandes-plantations (V) |
| 11 | Dossier 2 : La main d’œuvre dans les grandes plantations | rédigée, à aligner | tle-c-geo-main-oeuvre-plantations (V) |
| 12 | L’industrie | rédigée, à aligner | tle-c-geo-industrie (V) |
| 13 | TP3 : Construction d’un cercle | rédigée, à aligner | tle-c-geo-tp-diagramme-circulaire (V) |
| 14 | Les échanges inter-régionaux au Cameroun | rédigée, à aligner | tle-c-geo-echanges-interregionaux (V) |
| 15 | TP4 : Carte des flux inter-régionaux au Cameroun | rédigée, à aligner | tle-c-geo-tp-carte-flux (V) |
| 16 | Les facteurs de la mondialisation | rédigée, à aligner | tle-c-geo-facteurs-mondialisation (V) |
| 17 | Le fonctionnement de la mondialisation | rédigée, à aligner | tle-c-geo-fonctionnement-mondialisation (V) |
| 18 | Dossier 3 : Le commerce équitable | rédigée, à aligner | tle-c-geo-commerce-equitable (V) |
| 19 | Dossier 4 : Les problèmes liés à la mondialisation | rédigée, à aligner | tle-c-geo-problemes-mondialisation (V) |
| 20 | Les foyers moteurs de l’économie mondiale | rédigée, à aligner | tle-c-geo-foyers-moteurs (V) |
| 21 | Les foyers économiques en expansion | rédigée, à aligner | tle-c-geo-foyers-expansion (V) |
| 22 | Les pays au décollage économique difficile | rédigée, à aligner | tle-c-geo-pays-decollage-difficile (V) |
| 23 | TP5 : Les foyers de la mondialisation | rédigée, à aligner | tle-c-geo-tp-foyers-mondialisation (V) |
| 24 | Les échanges du Cameroun avec l’extérieur | rédigée, à aligner | tle-c-geo-echanges-exterieurs (V) |
| 25 | Dossier 5 : Les marchés frontaliers du Cameroun | rédigée, à aligner | tle-c-geo-marches-frontaliers (V) |

</details>

<details><summary>ECM — 17 rédigées sur 17 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Le concept de Relations Internationales | rédigée, à aligner | tle-c-ecm-r01 (V) |
| 2 | Les Aspects et les formes de la coopération internationales | rédigée, à aligner | tle-c-ecm-r02 (V) |
| 3 | Dossier 1 : L’assistance humanitaire. | rédigée, à aligner | tle-c-ecm-r03 (V) |
| 4 | Les principes de la diplomatie camerounaise | rédigée, à aligner | tle-c-ecm-r04 (V) |
| 5 | le Cameroun et l’Organisation des nations unies | rédigée, à aligner | tle-c-ecm-r05 (V) |
| 6 | Dossier 2 : La participation du Cameroun dans les missions des Nations Unies | rédigée, à aligner | tle-c-ecm-r06 (V) |
| 7 | Le Cameroun et l’organisation Internationale de la Francophonie, le Commonwealt… | rédigée, à aligner | tle-c-ecm-r07 (V) |
| 8 | Le Cameroun et la France, le Cameroun et la Grande Bretagne. | rédigée, à aligner | tle-c-ecm-r08 (V) |
| 9 | Le Cameroun et les pays asiatiques : la Chine, le Japon | rédigée, à aligner | tle-c-ecm-r09 (V) |
| 10 | Le Cameroun et les pays d’Amérique : USA, Brésil | rédigée, à aligner | tle-c-ecm-r10 (V) |
| 11 | Dossier 3 : L’aide au développement | rédigée, à aligner | tle-c-ecm-r11 (V) |
| 12 | Le Cameroun et l’Union Africaine | rédigée, à aligner | tle-c-ecm-r12 (V) |
| 13 | Le Cameroun dans sa sous- région | rédigée, à aligner | tle-c-ecm-r13 (V) |
| 14 | TD2 : La contribution du Cameroun dans la gestion des conflits en Afrique | rédigée, à aligner | tle-c-ecm-r14 (V) |
| 15 | Dossier 5 : Les problèmes du Cameroun dans les Relations Internationales | rédigée, à aligner | tle-c-ecm-r15 (V) |
| 16 | Le Cameroun et l’Union Européenne | rédigée, à aligner | tle-c-ecm-r16 (V) |
| 17 | Dossier 4 : Le COPAX (Conseil de paix et sécurité de l’Afrique Centrale) | rédigée, à aligner | tle-c-ecm-r17 (V) |

</details>

<details><summary>Philosophie — 31 rédigées sur 31 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Histoire et tendances de la Philosophie africaine | rédigée, à aligner | tle-c-philo-africaine (V) |
| 2 | Des nouvelles thématiques : le vivre-ensemble, La gouvernance | rédigée, à aligner | tle-c-philo-vivre-ensemble (V) |
| 3 | Rappel des principes et des exigences méthodologiques de la dissertation philos… | rédigée, à aligner | tle-c-philo-dissertation (V) |
| 4 | TP de consolidation sur : L’introduction ; Le développement (la thèse, l’antith… | rédigée | tle-c-philo-tp-dissertation (V) |
| 5 | Rappel des principes et des exigences méthodologiques de l’exercice sur texte p… | rédigée, à aligner | tle-c-philo-texte (V) |
| 6 | Travaux pratiques de consolidation sur les techniques de réponse aux questions. | rédigée | tle-c-philo-tp-questions (V) |
| 7 | Nature, valeur et limites de la Conscience | rédigée, à aligner | tle-c-philo-conscience (V) |
| 8 | L’Inconscient, valeur et limites de la Psychanalyse | rédigée, à aligner | tle-c-philo-inconscient (V) |
| 9 | Le problème de la connaissance d’Autrui | rédigée, à aligner | tle-c-philo-autrui (V) |
| 10 | La morale : définition, quelques conceptions morales: Les morales de l’intérêt … | rédigée, à aligner | tle-c-philo-morale (V) |
| 11 | Les rapports avec autrui et la finalité de la morale | rédigée | tle-c-philo-autrui-finalite-morale (V) |
| 12 | Définition des concepts de droit et justice | rédigée, à aligner | tle-c-philo-droit-justice (V) |
| 13 | Fondements du Droit (droit positif et justice) | rédigée | tle-c-philo-fondements-droit (V) |
| 14 | Des différentes formes de justice à la justice comme valeur | rédigée | tle-c-philo-justice-valeur (V) |
| 15 | Définition et fondement de l’Etat | rédigée | tle-c-philo-etat (V) |
| 16 | Les formes de gouvernements | rédigée, à aligner | tle-c-philo-formes-gouvernement (V) |
| 17 | Rôle et finalité de l’Etat | rédigée | tle-c-philo-role-finalite-etat (V) |
| 18 | Définition des concepts de liberté et de responsabilité | rédigée, à aligner | tle-c-philo-liberte-responsabilite (V) |
| 19 | La liberté comme fondement de la responsabilité | rédigée | tle-c-philo-liberte-fondement-responsabilite (V) |
| 20 | Définition des concepts : développement et sous-développement | rédigée | tle-c-philo-panafricanisme (V) |
| 21 | Historique, objectifs et difficultés du panafricanisme comme philosophie du dév… | rédigée | tle-c-philo-panafricanisme-difficultes (V) |
| 22 | Nature de la science et différents types de science (mathématiques, sciences de… | rédigée | tle-c-philo-science (V) |
| 23 | Les conditions d’émergence de l’esprit scientifique et les obstacles épistémolo… | rédigée | tle-c-philo-obstacles-epistemologiques (V) |
| 24 | La valeur de la Science | rédigée | tle-c-philo-valeur-science (V) |
| 25 | Définition des concepts d’existence et de mort | rédigée | tle-c-philo-existence-mort-definitions (V) |
| 26 | Le sens de l’existence humaine | rédigée | tle-c-philo-existence-mort (V) |
| 27 | L’origine du sentiment religieux et les différentes conceptions de Dieu | rédigée | tle-c-philo-origine-religion (V) |
| 28 | L’existence de Dieu et la Valeur de la religion | rédigée | tle-c-philo-dieu-religion (V) |
| 29 | Les opérations logiques fondamentales | rédigée | tle-c-philo-operations-logiques (V) |
| 30 | L’argumentation | rédigée | tle-c-philo-argumentation (V) |
| 31 | La démonstration | rédigée | tle-c-philo-demonstration (V) |

</details>

<details><summary>Informatique — 28 rédigées sur 28 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Principes des modèles d’apprentissage automatique | rédigée, à aligner | tle-c-info-r01 (V) |
| 2 | IA générative — opportunités pour les études supérieures et le monde profession… | rédigée, à aligner | tle-c-info-r02 (V) |
| 3 | Cadre éthique, réglementaire et sécurité de l’IA | rédigée, à aligner | tle-c-info-r03 (V) |
| 4 | Projet de synthèse — concevoir une solution intégrant l’IA | rédigée, à aligner | tle-c-info-r04 (V) |
| 5 | SYSTEMES INFORMATIQUES ET LOGICIELS | rédigée, à aligner | tle-c-info-r05 (V) |
| 6 | COMPOSANTS ET PERIPHERIQUES D’UN SYSTÈME INFORMATIQUE | rédigée, à aligner | tle-c-info-r06 (V) |
| 7 | DYSFONCTIONNEMENTS ET RISQUES LIES A L’ENVIRONNEMENT INFORMATIQUE | rédigée, à aligner | tle-c-info-r07 (V) |
| 8 | PROTECTION ET MAINTENANCE DU MATERIEL INFORMATIQUE | rédigée, à aligner | tle-c-info-r08 (V) |
| 9 | CONCEPTION DU MODELE CONCEPTUEL DE DONNEES | rédigée, à aligner | tle-c-info-r09 (V) |
| 10 | PASSAGE DU MODÈLE CONCEPTUEL AU MODELE LOGIQUE DE DONNEES | rédigée, à aligner | tle-c-info-r10 (V) |
| 11 | STRUCTURES DE CONTRÔLE ET STRUCTURES DE DONNEES EN ALGORILTMIQUE | rédigée, à aligner | tle-c-info-r11 (V) |
| 12 | MANIPULATION DES TABLEAUX EN ALGORITHMIQUE | rédigée, à aligner | tle-c-info-r12 (V) |
| 13 | ALGORITHMES DE RECHERCHE DANS UN TABLEAU | rédigée, à aligner | tle-c-info-r13 (V) |
| 14 | DECOUVERTE ET MISE EN FORME D’UN TABLEUR | rédigée, à aligner | tle-c-info-r14 (V) |
| 15 | CALCULS ET EXPLOITATION DES DONNEES D’UN TABLEUR | rédigée, à aligner | tle-c-info-r15 (V) |
| 16 | PROTECTION ET IMPRESSION D’UNE FEUILLE DE CALCUL | rédigée, à aligner | tle-c-info-r16 (V) |
| 17 | TYPES, TOPOLOGIES ET ARCHITECTURES DES RÉSEAUX | rédigée, à aligner | tle-c-info-r17 (V) |
| 18 | SUPPORTS PHYSIQUES ET EQUIPEMENTS D’INTERCONNEXION | rédigée, à aligner | tle-c-info-r18 (V) |
| 19 | PROTOCOLES ET ADRESSAGE IP | rédigée, à aligner | tle-c-info-r19 (V) |
| 20 | CONFIGURATION D’UNE CARTE REEAU ET D’UN RESEAU INFORMATIQUE | rédigée, à aligner | tle-c-info-r20 (V) |
| 21 | INTRODUCTION À LA PROGRAMMATION EN C | rédigée, à aligner | tle-c-info-r21 (V) |
| 22 | STRUCTURES DE CONTRÔLE ET DE DONNEES EN C | rédigée, à aligner | tle-c-info-r22 (V) |
| 23 | TRADUCTION DES ALGORITHMES EN LANGAGE C | rédigée, à aligner | tle-c-info-r23 (V) |
| 24 | EXECUTION, DEBOGAGE ET CORRECTION D’UN PROGRAMME C | rédigée, à aligner | tle-c-info-r24 (V) |
| 25 | GÉNÉRALITÉS SUR LES SGBD | rédigée, à aligner | tle-c-info-r25 (V) |
| 26 | DEFINITION DES DONNEES EN SQL | rédigée, à aligner | tle-c-info-r26 (V) |
| 27 | MANIPULATION DES DONNÉES DANS UNE BD AVEC SQL | rédigée, à aligner | tle-c-info-r27 (V) |
| 28 | CREATION GRAPHIQUE D’UNE BASE DE DONNEES AVEC MS ACCESS | rédigée, à aligner | tle-c-info-r28 (V) |

</details>

<details><summary>Travail manuel — 0 rédigées sur 69 rangs, 66 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Introduction à la Production des objets en vannerie et Définition des concepts | manquante |  |
| 3 | Généralités sur les Arts plastiques : vocabulaire spécifique aux Arts Plastiques | manquante |  |
| 4 | Activités pratiques | manquante |  |
| 5 | Activités pratiques: vidéo sur l'artisanat | manquante |  |
| 6 | Activités pratiques: vidéo sur la production des objets en vannerie | manquante |  |
| 7 | Les matériels , les matériaux et leur utilité | manquante |  |
| 8 | Activités pratiques: découverte des matériaux, matériels et leur utilité | manquante |  |
| 9 | Activités pratiques : vidéo , capsules sur les matériaux, matériels | manquante |  |
| 10 | Activités Pratiques: manipulation des objets | manquante |  |
| 11 | Activités Pratiques: manipulation des objets ( suite) | manquante |  |
| 12 | Activités Pratiques: manipulation des objets ( FIN) | manquante |  |
| 13 | Les Techniques et réalisations en vannerie | manquante |  |
| 14 | Activités Pratiques : esquisse de réalisation | manquante |  |
| 15 | Activités Pratiques :esquisse de réalisation | manquante |  |
| 16 | Activités Pratiques : Vidéo sur l'esquisse de réalisation | manquante |  |
| 17 | Les étapes de réalisation des objets en vannerie | manquante |  |
| 18 | Activités pratiques:réalisation d'un objet en vannerie | manquante |  |
| 19 | L’entretien des produits de vannerie | manquante |  |
| 20 | Conservation des objets fabriqués en vannerie | manquante |  |
| 21 | Activités Pratiques sur la Conservation et l'entretien des objets en vannerie | manquante |  |
| 22 | Recherche de marchés | manquante |  |
| 23 | Commercialisation des œuvres réalisées | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique planification du travail | non-leçon |  |
| 2 | planification du travail | manquante |  |
| 3 | Equipement | manquante |  |
| 4 | Vidéo sur la découverte de l'équipement | manquante |  |
| 5 | Activité pratique sur la découverte de l'équipement | manquante |  |
| 6 | Activités pratiques : planification du travail et préparation des céréales | manquante |  |
| 7 | Activités pratiques : Planification du travail et préparation de tubercules et … | manquante |  |
| 8 | Activités pratiques : planification du travail et Préparation des céréales, tub… | manquante |  |
| 9 | Activités pratiques : vidéo sur la planification du travail et Préparation des … | manquante |  |
| 10 | Préparation des céréales, tubercules et racines | manquante |  |
| 11 | Transformation de tubercules et racines | manquante |  |
| 12 | Transformation de céréales | manquante |  |
| 13 | Activités pratiques : vidéo sur la transformation du manioc en tapioca | manquante |  |
| 14 | procédés de fabrication et de transformation (amidon, farine et céréales) | manquante |  |
| 15 | Activités pratiques : procédés de fabrication et de transformation (amidon, far… | manquante |  |
| 16 | procédés de fabrication et de transformation (amidon, farine et céréales) | manquante |  |
| 17 | Activités pratiques : procédés de fabrication et de transformation (amidon, far… | manquante |  |
| 18 | Conservation des produits transformés | manquante |  |
| 19 | Commercialisation des produits transformés | manquante |  |
| 20 | Techniques de Commercialisation des produits transformés | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Introduction à la production de bovins de chair : Définition des concepts | manquante |  |
| 3 | Introduction à la production de bovins de chair : identification des races à él… | manquante |  |
| 4 | Activités pratiques: vidéo sur la production de bovins de chairs | manquante |  |
| 5 | Activités pratiques sur l'élevage des bovins de chair | manquante |  |
| 6 | L’installation d’une ferme des bovins de chair : les normes de construction | manquante |  |
| 7 | L’installation d’une ferme des bovins de chair : le choix des reproducteurs | manquante |  |
| 8 | L’installation d’une ferme des bovins de chair : la préparation du logement | manquante |  |
| 9 | Activités Pratiques sur l'installation de la ferme de bovins de chair | manquante |  |
| 10 | vidéo sur les races de bovins de chair | manquante |  |
| 11 | vidéo sur l'installation des bovins de chair | manquante |  |
| 12 | Activités pratiques | manquante |  |
| 13 | Les maladies bovines : prévention et traitement ( Définition et détermination) | manquante |  |
| 14 | Activités Pratiques : vidéo sur les maladies bovines | manquante |  |
| 15 | Activités Pratiques sur les techniques de prévention des maladies | manquante |  |
| 16 | Activités Pratiques sur les maladies bovines | manquante |  |
| 17 | Activités Pratiques | manquante |  |
| 18 | L'abattage et la conservation de la viande de bovins de chair | manquante |  |
| 19 | Les différents marchés | manquante |  |
| 20 | La vente des bovins de chair : la détermination des couts de production | manquante |  |
| 21 | techniques d'abattage | manquante |  |
| 22 | techniques de conservation de la viande des bovins de chair | manquante |  |
| 23 | Activités pratiques :vidéo sur les techniques d'abattage et de conservation | manquante |  |
| 24 | La vente des bovins de chair : la détermination des couts de production | manquante |  |
| 25 | La vente des bovins de chair , la détermination des coûts de production | manquante |  |
| 26 | La vente des bovins de chair | manquante |  |

</details>

<details><summary>Orientation-conseil — 0 rédigées sur 36 rangs, 36 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact – Présentation du programme-La gestion du temps (scolaire et e… | manquante |  |
| 2 | Les techniques d’amélioration des performances scolaires : les attitudes scolai… | manquante |  |
| 3 | Les attitudes pendant l’examen | manquante |  |
| 4 | Les attitudes après l’examen | manquante |  |
| 5 | Définition des notions (choix, problème , décision)- Les étapes de la prise de … | manquante |  |
| 6 | Autres éléments à prendre en compte lors de la prise de décision | manquante |  |
| 7 | Avantages liés à l’application du processus de prise de décision dans les situa… | manquante |  |
| 8 | Définition des concepts- Les modes d’expression d’affirmation de soi | manquante |  |
| 9 | Les comportements affirmatifs et non affirmatifs- Quelques techniques d’affirma… | manquante |  |
| 10 | Les différentes étapes de l’affirmation de soi-Les obstacles à l'affirmation de… | manquante |  |
| 11 | Les Universités d’Etat et Grandes Ecoles | manquante |  |
| 12 | Les Institutions Privées d’Enseignement Supérieur (IPES) | manquante |  |
| 13 | Les études à l’Etranger : les voies d’accès | manquante |  |
| 14 | La préparation à long terme | manquante |  |
| 15 | La préparation à moyen et court terme | manquante |  |
| 16 | Le système LMD | manquante |  |
| 17 | La vie estudiantine | manquante |  |
| 18 | Les éléments constitutifs des projets académique et professionnel (Connaissance… | manquante |  |
| 19 | L’élaboration des projets académique et professionnel : travaux pratiques | manquante |  |
| 20 | L’exploration des différentes sources d’information sur l’emploi-Les techniques… | manquante |  |
| 21 | Les documents nécessaires à la constitution d’un dossier de recrutement à un em… | manquante |  |
| 22 | Les voies d’accès à la Fonction Publique | manquante |  |
| 23 | L’exploration et la découverte des secteurs d’activités économiques | manquante |  |
| 24 | Les éléments nécessaires à la création d’un emploi personnel | manquante |  |
| 25 | La gestion d’une activité économique | manquante |  |
| 26 | La Patrie, l’Etat, la République et ses Institutions | manquante |  |
| 27 | Le rôle du citoyen dans l’Etat | manquante |  |
| 28 | Les actes patriotiques | manquante |  |
| 29 | Les conséquences des comportements anti patriotiques | manquante |  |
| 30 | La pluriethnicité, le multiculturalisme et l’approche genre | manquante |  |
| 31 | Le bénévolat et le volontariat | manquante |  |
| 32 | L’Œcuménisme religieux et l’intégration nationale | manquante |  |
| 33 | La conscience nationale et l’ouverture à la mondialité | manquante |  |
| 34 | Le tribalisme, la xénophobie, l’extrémisme violent, l’intégrisme, l’exclusion e… | manquante |  |
| 35 | Les conséquences des comportements discriminatoires et les sanctions encourues | manquante |  |
| 36 | La promotion de la lutte contre les comportements discriminatoires | manquante |  |

</details>

### Tle D

<details><summary>Français — 56 rédigées sur 86 rangs, 2 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Réception des textes : Etude des paratextes et lecture du texte ouvroir du Vieu… | rédigée, à aligner | tle-d-francais-vieux-negre-medaille-paratextes (V) |
| 2 | Langue française : Communication : Le référent et ses substituts | rédigée, à aligner | tle-d-francais-referent (V) |
| 3 | Production des textes : Dissertation : Analyse du sujet et formulation de la pr… | rédigée, à aligner | tle-d-francais-dissertation (V) |
| 4 | Langue française : Morphosyntaxe : La valeur des modes et des temps : Le mode s… | rédigée, à aligner | tle-d-francais-subjonctif (V) |
| 5 | Langue française : Stylistique/Rhétorique : Le texte narratif : caractéristique… | rédigée, à aligner | tle-d-francais-narratif (V) |
| 6 | Production des textes : la dissertation : recherche des idées | rédigée, à aligner | tle-d-francais-recherche-idees (V) |
| 7 | Langue française : Sémantique/Lexicologie : La néologie de sens | rédigée, à aligner | tle-d-francais-neologie-sens (V) |
| 8 | Langue française : Stylistique/Rhétorique : Le texte narratif : les types de fo… | rédigée, à aligner | tle-d-francais-focalisation (V) |
| 9 | Production des textes : Elaboration d’un plan détaillé de dissertation | rédigée, à aligner | tle-d-francais-plan-detaille (V) |
| 10 | Réception des textes : Le vieux nègre et la médaille : Contrôle de lecture, com… | non-leçon |  |
| 11 | Production des textes : Activités d’intégration sur la dissertation : Analyse d… | rédigée, à aligner | tle-d-francais-integration-dissertation-analyse-idees (V) |
| 12 | Production des textes : Activités d’intégration sur la dissertation : Elaborati… | rédigée, à aligner | tle-d-francais-integration-dissertation-plan-detaille (V) |
| 13 | Compte rendu et remédiation | non-leçon |  |
| 14 | Remédiation | non-leçon |  |
| 15 | Réception des textes : Le vieux nègre et la médaille : Lecture méthodique n°1 | lecture |  |
| 16 | Langue française : Communication : Les contenus manifestes et les contenus late… | rédigée, à aligner | tle-d-francais-contenus-latents (V) |
| 17 | Production des textes : Dissertation : Rédaction de l’introduction | rédigée, à aligner | tle-d-francais-introduction-dissertation (V) |
| 18 | Réception des textes : Le vieux nègre et la médaille : Lecture méthodique n°2 | lecture |  |
| 19 | Langue française : Morphosyntaxe : Les outils de liaison dans la phrase (conjon… | rédigée, à aligner | tle-d-francais-liaisons (V) |
| 20 | Production des textes : Dissertation : Rédaction d’un paragraphe | rédigée, à aligner | tle-d-francais-paragraphe-dissertation (V) |
| 21 | Réception des textes : Le vieux nègre et la médaille : Lecture méthodique n°3 | lecture |  |
| 22 | n Langue française : Stylistique/Rhétorique : Le texte argumentatif : stratégies | rédigée, à aligner | tle-d-francais-strategies-argumentatives (V) |
| 23 | : Production des textes : rédaction de la conclusion | rédigée, à aligner | tle-d-francais-conclusion-dissertation (V) |
| 24 | Production des textes : Activités d’intégration sur la dissertation (Rédaction … | rédigée, à aligner | tle-d-francais-integration-dissertation-introduction (V) |
| 25 | Production des textes : Activités d’intégration sur la dissertation (Rédaction … | rédigée, à aligner | tle-d-francais-integration-dissertation-paragraphe (V) |
| 26 | Production des textes : Activités d’intégration sur la dissertation (Rédaction … | rédigée, à aligner | tle-d-francais-integration-dissertation-conclusion (V) |
| 27 | Réception des textes : Le vieux nègre et la médaille : Lecture méthodique n°4 | lecture |  |
| 28 | Compte rendu et Remédiation | non-leçon |  |
| 29 | Remédiation | non-leçon |  |
| 30 | Réception des textes : Le vieux nègre et la médaille : Lecture méthodique n°5 | lecture |  |
| 31 | Langue française : Sémantique / Lexicologie : Les emprunts | rédigée | tle-d-francais-emprunts (V) |
| 32 | Production des textes : Contraction de texte : Structure argumentative du texte | rédigée, à aligner | tle-d-francais-contraction-structure-argumentative (V) |
| 33 | : Réception des textes : Le vieux nègre et la médaille : Exposé | manquante |  |
| 34 | Langue française : Communication : Les énoncés constatifs et les énoncés perfor… | rédigée, à aligner | tle-d-francais-constatifs-performatifs (V) |
| 35 | Production des textes : Contraction de texte : Technique de réduction | rédigée | tle-d-francais-contraction-resume (V) |
| 36 | Réception des textes : Le vieux nègre et la médaille : Inscription de l’œuvre s… | rédigée, à aligner | tle-d-francais-vieux-negre-medaille-contexte (V) |
| 37 | 39 : Langue française : Stylistique /Rhétorique : Le texte descriptif : caracté… | rédigée, à aligner | tle-d-francais-texte-descriptif (V) |
| 38 | Réception des textes : Le vieux nègre et la médaille : Bilan de l’étude de l’œu… | non-leçon |  |
| 39 | Production des textes : Activités d’intégration sur la contraction de texte (St… | rédigée, à aligner | tle-d-francais-integration-contraction-structure-resume (V) |
| 40 | Production des textes : Activités d’intégration sur la contraction de texte (Ré… | rédigée, à aligner | tle-d-francais-integration-contraction-resume (V) |
| 41 | Réception des textes : Les activités augurales de Ngum a Jemea et lecture du te… | rédigée, à aligner | tle-d-francais-ngum-a-jemea-activites-augurales (V) |
| 42 | Compte rendu et remédiation | non-leçon |  |
| 43 | Remédiation | non-leçon |  |
| 44 | Langue française : Communication : Les actes locutoire, illocutoire et perlocut… | rédigée, à aligner | tle-d-francais-actes-de-langage (V) |
| 45 | Langue française : Morphosyntaxe : Les liaisons dans la phrase : adverbe, locut… | rédigée, à aligner | tle-d-francais-liaisons-adverbes (V) |
| 46 | Production des textes : contraction de texte : structure argumentative du texte | doublon (rang 32) |  |
| 47 | Réception des textes : Ngum a Jemea : Contrôle de lecture et compte rendu | non-leçon |  |
| 48 | Langue française : Sémantique / Lexicologie : L’hypéronymie, l’hyponymie | rédigée, à aligner | tle-d-francais-hyperonymie (V) |
| 49 | Production des textes : Contraction de texte : technique d’analyse | rédigée | tle-d-francais-contraction-analyse (V) |
| 50 | Réception des textes : Ngum a Jemea : Négociation du projet d’étude | non-leçon |  |
| 51 | Langue française ; Stylistique/Rhétorique : Le texte théâtral : monologue, dial… | rédigée, à aligner | tle-d-francais-texte-theatral (V) |
| 52 | Production des textes : Contraction de texte : Rédaction de l’analyse | rédigée, à aligner | tle-d-francais-contraction-redaction-analyse (V) |
| 53 | Réception des textes : Ngum a Jemea : Lecture méthodique 1 | lecture |  |
| 54 | Production des textes : Activités d’intégration sur la contraction de texte : S… | rédigée, à aligner | tle-d-francais-integration-contraction-structure-analyse (V) |
| 55 | Production des textes : Activités d’intégration sur la contraction de texte : R… | rédigée, à aligner | tle-d-francais-integration-contraction-analyse (V) |
| 56 | Langue française : Morphosyntaxe : La valeur des temps et des modes : l’impérat… | rédigée, à aligner | tle-d-francais-valeurs-imperatif (V) |
| 57 | Compte rendu et remédiation | non-leçon |  |
| 58 | Remédiation | non-leçon |  |
| 59 | Réception des textes : Ngum a Jemea : Lecture méthodique 2 | lecture |  |
| 60 | Langue française : Sémantique/Lexicologie : Synonymie, antonymie | rédigée, à aligner | tle-d-francais-synonymie-antonymie (V) |
| 61 | Production des textes : Discussion : Analyse d’un sujet de discussion | rédigée, à aligner | tle-d-francais-discussion-analyse-sujet (V) |
| 62 | Réception des textes : Ngum a Jemea : Lecture méthodique n°3 | lecture |  |
| 63 | Langue française : Stylistique/Rhétorique : Les tonalités tragique, dramatique … | rédigée | tle-d-francais-tonalites (V) |
| 64 | Production des textes : Discussion : Recherche des idées | rédigée, à aligner | tle-d-francais-discussion-recherche-idees (V) |
| 65 | Réception des textes : Ngum a Jemea : Lecture méthodique n°4 | lecture |  |
| 66 | Langue française : Sémantique/Lexicologie : Abréviations : troncation, contract… | rédigée, à aligner | tle-d-francais-abreviations (V) |
| 67 | Production des textes : Discussion : Elaboration d’un plan détaillé | rédigée, à aligner | tle-d-francais-discussion-plan-detaille (V) |
| 68 | Langue française : Stylistique/Rhétorique : Les tonalités épique et polémique | rédigée, à aligner | tle-d-francais-tonalites-epique-polemique (V) |
| 69 | Production des textes : Activités d’intégration : Analyse d’un sujet de discuss… | rédigée, à aligner | tle-d-francais-integration-discussion-analyse-idees (V) |
| 70 | Production des textes : Activités d’intégration : Elaboration d’un plan détaillé | rédigée, à aligner | tle-d-francais-integration-discussion-plan-detaille (V) |
| 71 | Réception des textes : Ngum a Jemea : Lecture méthodique 5 | lecture |  |
| 72 | Compte rendu et remédiation | non-leçon |  |
| 73 | Remédiation | non-leçon |  |
| 74 | Réception des textes : Exposé sur un thème de Ngum a Jemea | manquante |  |
| 75 | Langue française : Sémantique/Lexicologie : Les relations lexicales : paronymie… | rédigée, à aligner | tle-d-francais-paronymie (V) |
| 76 | Production des textes : Discussion : Rédaction de l’introduction | rédigée, à aligner | tle-d-francais-discussion-introduction (V) |
| 77 | Réception des textes : Ngum a Jemea : Inscription de l’œuvre dans son contexte | rédigée, à aligner | tle-d-francais-ngum-a-jemea-contexte (V) |
| 78 | Production des textes : Discussion : Rédaction du paragraphe | rédigée, à aligner | tle-d-francais-discussion-paragraphe-argumentatif (V) |
| 79 | Réception des textes : Ngum a Jemea : Bilan de l’étude de l’œuvre | non-leçon |  |
| 80 | Langue française : Stylistique/Rhétorique : Le texte explicatif : caractéristiq… | rédigée, à aligner | tle-d-francais-texte-explicatif-visees (V) |
| 81 | Production des textes : Discussion : Rédaction de la conclusion | rédigée, à aligner | tle-d-francais-discussion-conclusion (V) |
| 82 | Production des textes : Activités d’intégration : Rédaction de l’introduction d… | rédigée, à aligner | tle-d-francais-integration-discussion-introduction (V) |
| 83 | Production des textes : Activités d’intégration : Rédaction du paragraphe | rédigée, à aligner | tle-d-francais-integration-discussion-paragraphe (V) |
| 84 | Production des textes : Activités d’intégration : Rédaction de la conclusion | rédigée, à aligner | tle-d-francais-integration-discussion-conclusion (V) |
| 85 | Compte rendu et remédiation | non-leçon |  |
| 86 | Remédiation | non-leçon |  |

</details>

<details><summary>Anglais — 32 rédigées sur 66 rangs, 29 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Listening: Texts about undergoing a job interview. | manquante |  |
| 2 | Grammar: Revise the problem areas in grammar. | manquante |  |
| 3 | Vocabulary: Words and expression related to undergoing a job interview. | rédigée, à aligner | tle-d-anglais-job-interview (V) |
| 4 | Speaking: Exchanges information about applying for a passport. | manquante |  |
| 5 | Grammar: Review tenses in the previous years + present perfect continuous and f… | rédigée, à aligner | tle-d-anglais-tenses (V) |
| 6 | Vocabulary: Words and expressions related to applying for a passport. | rédigée, à aligner | tle-d-anglais-passport (V) |
| 7 | Reading: Texts on recreational activities. | rédigée, à aligner | tle-d-anglais-reading-recreation (V) |
| 8 | Grammar: Revise question tags. | rédigée, à aligner | tle-d-anglais-question-tags (V) |
| 9 | Vocabulary: Words and expressions related to recreational activities. | manquante |  |
| 10 | Grammar: Phrasal verbs and prepositional phrases. | rédigée, à aligner | tle-d-anglais-phrasal-verbs (V) |
| 11 | Words and expressions related to anticipating one's second language needs at wo… | manquante |  |
| 12 | Writing: Writes compositions about anticipating one's second language needs at … | rédigée | tle-d-anglais-writing-second-language-work (V) |
| 13 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 14 | Listening: Texts on comparing prices or quality to determine the best buys for … | manquante |  |
| 15 | Grammar: Adverbs (for, since, ago, after, afterwards, etc.). | rédigée, à aligner | tle-d-anglais-adverbs-time (V) |
| 16 | Vocabulary: Words and expressions related to comparing prices or quality to det… | rédigée, à aligner | tle-d-anglais-best-buys (V) |
| 17 | Speaking: Exchanges information about using banking services. | rédigée, à aligner | tle-d-anglais-banking (V) |
| 18 | Grammar: Complex sentences: coordination, subordination. | rédigée | tle-d-anglais-complex-sentences (V) |
| 19 | Vocabulary: Words and expressions related to banking services. | manquante |  |
| 20 | Reading: Texts on helping with fund-raising activities/support groups in the ac… | rédigée | tle-d-anglais-reading-fund-raising (V) |
| 21 | Grammar: Expressing preferences. | rédigée | tle-d-anglais-grammar-preferences (V) |
| 22 | Vocabulary: Words and expressions related to helping with fund-raising activiti… | manquante |  |
| 23 | Grammar: Other forms of comparing, e.g. double, degree, equality, etc. | rédigée | tle-d-anglais-comparing (V) |
| 24 | Vocabulary: Words and expressions related to taking part and managing time in c… | manquante |  |
| 25 | Writing: Writes compositions on taking part and managing time in community/work… | rédigée | tle-d-anglais-writing-managing-time (V) |
| 26 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 27 | Listening: Texts on keeping informed about health problems related to drugs, to… | rédigée | tle-d-anglais-listening-drugs-ageing (V) |
| 28 | Grammar: Revise clauses. | manquante |  |
| 29 | Vocabulary: Words and expressions related to keeping informed about health prob… | manquante |  |
| 30 | Speaking: Exchanges information about preventing communicable diseases in schoo… | rédigée | tle-d-anglais-speaking-communicable-diseases (V) |
| 31 | Grammar: Direct and indirect speech. | manquante |  |
| 32 | Vocabulary: Words and expressions related to preventing communicable diseases i… | manquante |  |
| 33 | Reading: Texts about environmental issues like climate change and global warmin… | rédigée | tle-d-anglais-reading-climate-change (V) |
| 34 | Grammar: 1st, 2nd, and 3rd conditionals. | rédigée | tle-d-anglais-conditionals (V) |
| 35 | Vocabulary: Words and expressions related to environmental issues like climate … | manquante |  |
| 36 | Grammar: More difficult structures with adjectives: How + adj, the superlative,… | rédigée | tle-d-anglais-grammar-adjective-structures (V) |
| 37 | Vocabulary: Words and expressions related to garbage collection, disposal, and … | manquante |  |
| 38 | Writing: Writes compositions on garbage collection, disposal and recycling serv… | rédigée | tle-d-anglais-composition (V) |
| 39 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 40 | Listening: Texts on volunteering in gender equality promotion activities. | rédigée | tle-d-anglais-listening-gender-equality-volunteering (V) |
| 41 | Grammar: Revision: Direct and indirect speech. | rédigée | tle-d-anglais-reported-speech (V) |
| 42 | Vocabulary: Words and expressions related to volunteering in gender equality pr… | manquante |  |
| 43 | Speaking: Exchanges information on participating in training activities/courses… | rédigée | tle-d-anglais-speaking-democracy-training (V) |
| 44 | Grammar: Phrasal verbs. | manquante |  |
| 45 | Vocabulary: Words and expressions related to training activities/courses on dem… | manquante |  |
| 46 | Reading: Texts about taking part in polls/surveys. | rédigée | tle-d-anglais-reading-polls-surveys (V) |
| 47 | Grammar: Sequence of tenses, word order. | rédigée | tle-d-anglais-grammar-sequence-tenses-word-order (V) |
| 48 | Vocabulary: Words and expressions related to polls/surveys. | manquante |  |
| 49 | Grammar: Review phrasal verbs in simple expressions of purpose. | manquante |  |
| 50 | Vocabulary: Words and expresssions related to campaigning and voting for leader… | manquante |  |
| 51 | Writing: Writes compositions on campaigning and voting for leaders. | rédigée | tle-d-anglais-writing-campaigning-voting (V) |
| 52 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |
| 53 | Listening: Texts about subscribing to service packages (telephone/internet serv… | rédigée | tle-d-anglais-listening-service-packages (V) |
| 54 | Grammar: General revision. | manquante |  |
| 55 | Vocabulary: Words and expressions related to exploiting service packages (telep… | manquante |  |
| 56 | Speaking: Exchanges information on using ICTs to enhance work or learning. | rédigée | tle-d-anglais-speaking-icts-learning (V) |
| 57 | General revision: Revise previous aspects of grammar. | manquante |  |
| 58 | Vocabulary: Words and expressions related to using ICTs to enhance work or lear… | manquante |  |
| 59 | Reading: Texts on using ICTs as recreational resources at home or in the commun… | rédigée | tle-d-anglais-reading-icts-recreation (V) |
| 60 | Grammar: The active and passive voices. | rédigée | tle-d-anglais-passive-voice (V) |
| 61 | Vocabulary: Words and expressions related to using ICTs as recreational resourc… | manquante |  |
| 62 | Grammar: General revision. | manquante |  |
| 63 | Vocabulary: Words and expressions related to difficulties with the use of ICTs … | manquante |  |
| 64 | Writing: Writes compositions on difficulties with the use of ICTs at work or fo… | rédigée | tle-d-anglais-writing-ict-difficulties (V) |
| 65 | General revision | manquante |  |
| 66 | INTEGRATION ACTIVITIES/ EVALUATION /REMEDIATION | non-leçon |  |

</details>

<details><summary>Mathématiques — 41 rédigées sur 41 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Écriture algébrique, calculs dans C | rédigée | tle-d-maths-r01 (V) |
| 2 | Nombres complexes conjugués | rédigée | tle-d-maths-r02 (V) |
| 3 | Module d’un nombre complexe | rédigée | tle-d-maths-r03 (V) |
| 4 | Équations de degré 2 et 3 dans C | rédigée | tle-d-maths-r04 (V) |
| 5 | Limites des fonctions trigonométriques et des fonctions irrationnelles | rédigée, à aligner | tle-d-maths-r05 (V) |
| 6 | Fonction continue sur un intervalle | rédigée | tle-d-maths-r06 (V) |
| 7 | Fonction continue et strictement monotone | rédigée | tle-d-maths-r07 (V) |
| 8 | Dérivabilité de la bijection réciproque et inégalités des accroissements finis | rédigée | tle-d-maths-r08 (V) |
| 9 | Représentations graphiques des fonctions | rédigée, à aligner | tle-d-maths-r09 (V) |
| 10 | Tableaux à des effectifs et nuage de points | rédigée | tle-d-maths-r10 (V) |
| 11 | Ajustements linéaires | rédigée | tle-d-maths-r11 (V) |
| 12 | Raisonnement par récurrence | rédigée | tle-d-maths-r12 (V) |
| 13 | Quelques généralités sur les suites numériques | rédigée | tle-d-maths-r13 (V) |
| 14 | Étude de la convergence de certaines suites numériques | rédigée | tle-d-maths-r14 (V) |
| 15 | Quelques vocabulaires | rédigée | tle-d-maths-r15 (V) |
| 16 | Quelques propriétés et algorithmes | rédigée | tle-d-maths-r16 (V) |
| 17 | Représentation d’un complexe : Image et affixe | rédigée | tle-d-maths-r17 (V) |
| 18 | Écriture trigonométrique et notation exponentielle | rédigée | tle-d-maths-r18 (V) |
| 19 | Linéarisation et racines nièmes | rédigée | tle-d-maths-r19 (V) |
| 20 | Complexes et géométrie | rédigée | tle-d-maths-r20 (V) |
| 21 | Primitives d’une fonction continues sur un intervalle | rédigée | tle-d-maths-r21 (V) |
| 22 | Détermination des primitives | rédigée | tle-d-maths-r22 (V) |
| 23 | Le logarithme népérien | rédigée | tle-d-maths-r23 (V) |
| 24 | Autres fonctions logarithmes | rédigée | tle-d-maths-r24 (V) |
| 25 | Vocabulaire des probabilités | rédigée | tle-d-maths-r25 (V) |
| 26 | Probabilité d’un évènement: calculs | rédigée | tle-d-maths-r26 (V) |
| 27 | Probabilités conditionnelles | rédigée | tle-d-maths-r27 (V) |
| 28 | Variables aléatoires | rédigée | tle-d-maths-r28 (V) |
| 29 | Épreuves de Bernoulli et loi binomiale | rédigée | tle-d-maths-r29 (V) |
| 30 | Expressions complexes et expressions analytiques | rédigée | tle-d-maths-r30 (V) |
| 31 | Propriétés des similitudes directes et utilisations | rédigée | tle-d-maths-r31 (V) |
| 32 | Fonction exponentielle népérienne : | rédigée | tle-d-maths-r32 (V) |
| 33 | Étude de quelques fonctions définies à l’aide de exp | rédigée | tle-d-maths-r33 (V) |
| 34 | Présentation et propriétés de calculs | rédigée | tle-d-maths-r34 (V) |
| 35 | Applications : Calculs d’aires | rédigée | tle-d-maths-r35 (V) |
| 36 | Positivité et Inégalité de la moyenne | rédigée | tle-d-maths-r36 (V) |
| 37 | Quelques méthodes de calculs des intégrales | rédigée | tle-d-maths-r37 (V) |
| 38 | Valeurs approchées d'une intégrale | rédigée | tle-d-maths-r38 (V) |
| 39 | Présentation | rédigée | tle-d-maths-r39 (V) |
| 40 | Équations et | rédigée | tle-d-maths-r40 (V) |
| 41 | Equations du type | rédigée | tle-d-maths-r41 (V) |

</details>

<details><summary>Physique — 29 rédigées sur 29 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Erreur et incertitud sur la mesure | rédigée | tle-d-physique-r01 (V) |
| 2 | Dimensions d'une grandeur - Homogénéité d'une relation | rédigée | tle-d-physique-r02 (V) |
| 3 | Force gravitation-Loi d'attraction universel | rédigée | tle-d-physique-r03 (V) |
| 4 | Champ de gravitation | rédigée | tle-d-physique-r04 (V) |
| 5 | Charge électrique et phénomène d'électrisation - Forces électrostatiques - Loi … | rédigée | tle-d-physique-r05 (V) |
| 6 | Champ électrostatique - Champ à l'intérieur d'un condensateur | rédigée | tle-d-physique-r06 (V) |
| 7 | Force magnétique - Champ magnétique crée par un conducteur parcouru par un cour… | rédigée | tle-d-physique-r07 (V) |
| 8 | Interaction entre conducteur parcouru par un courant- Force de Lorentz | rédigée | tle-d-physique-r08 (V) |
| 9 | Les paramètres cinématiques | rédigée | tle-d-physique-r09 (V) |
| 10 | Enoncer des lois de Newton - Dynamique des solides | rédigée | tle-d-physique-r10 (V) |
| 11 | Mouvement rectiligne | rédigée | tle-d-physique-r11 (V) |
| 12 | Mouvement plan | rédigée | tle-d-physique-r12 (V) |
| 13 | - Mouvement d'un satellite. | rédigée | tle-d-physique-r13 (V) |
| 14 | Mouvement dans un champ électrique | rédigée | tle-d-physique-r14 (V) |
| 15 | Mouvement dans un champ magnétique | rédigée | tle-d-physique-r15 (V) |
| 16 | généralités sur les systèmes oscillants | rédigée | tle-d-physique-r16 (V) |
| 17 | Pendule simple - Oscillations amorties | rédigée | tle-d-physique-r17 (V) |
| 18 | Symbole normalisé - Charge et décharge - Capacité - Expression de l'énergie emm… | rédigée | tle-d-physique-r18 (V) |
| 19 | Notion d'impédance - Tension efficace et maximale - Déphasage | rédigée, à aligner | tle-d-physique-r19 (V) |
| 20 | Stroboscopie | rédigée | tle-d-physique-r20 (V) |
| 21 | Ondes progressives transversales et longitudinales | rédigée | tle-d-physique-r21 (V) |
| 22 | Principe de superposition - Interférences | rédigée | tle-d-physique-r22 (V) |
| 23 | Phénomène de diffraction de la lumière - Interférence lumineuse | rédigée | tle-d-physique-r23 (V) |
| 24 | Définitions - Etude expérimentale | rédigée | tle-d-physique-r24 (V) |
| 25 | Nucléons - Isotopes - Energie de liaison - Stabilité | rédigée | tle-d-physique-r25 (V) |
| 26 | Généralités - Les différents types de réactions nucléaires | rédigée | tle-d-physique-r26 (V) |
| 27 | Activité d'une source radioactive - Loi de décroissance - Applications de la ra… | rédigée | tle-d-physique-r27 (V) |
| 28 | Différentes types de réactions nucléaires provoquées | rédigée | tle-d-physique-r28 (V) |
| 29 | Dangers de l'exposition aux rayonnements radioactifs - Méthodes de radioprotect… | rédigée | tle-d-physique-r29 (V) |

</details>

<details><summary>Chimie — 25 rédigées sur 25 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Réaction avec le sodium | rédigée | tle-d-chimie-r01 (V) |
| 2 | Déshydratation (inter et intra moléculaire) | rédigée | tle-d-chimie-r02 (V) |
| 3 | Oxydation (combustion et oxydation ménagée) | rédigée | tle-d-chimie-r03 (V) |
| 4 | Estérification (définition, caractéristiques , propriétes ) | rédigée | tle-d-chimie-r04 (V) |
| 5 | Préparation des alcools (par hydratation d’un alcène, par fermentation) | rédigée | tle-d-chimie-r05 (V) |
| 6 | Définitions - structure - nomenclature et propriétés physiques | rédigée | tle-d-chimie-r06 (V) |
| 7 | Propriétés chimiques : propriétés acides ; formation des chlorure d’acyles, d’a… | rédigée | tle-d-chimie-r07 (V) |
| 8 | Propriétés chimiques : Formation des amides ; réaction de polycondensation et d… | rédigée | tle-d-chimie-r08 (V) |
| 9 | Généralités et propriétés physiques des amines | rédigée | tle-d-chimie-r09 (V) |
| 10 | Propriétés chimiques des amines | rédigée | tle-d-chimie-r10 (V) |
| 11 | Généralités et propriétés chimiques | rédigée | tle-d-chimie-r11 (V) |
| 12 | Synthèse des polypeptides | rédigée | tle-d-chimie-r12 (V) |
| 13 | Isomérie de constitution | rédigée | tle-d-chimie-r13 (V) |
| 14 | Stéreoisomérie | rédigée | tle-d-chimie-r14 (V) |
| 15 | Evolution des systèmes chimiques et étude des vitesses des réactions | rédigée | tle-d-chimie-r15 (V) |
| 16 | Facteurs cinétiques | rédigée | tle-d-chimie-r16 (V) |
| 17 | La molécule d'eau-autoprotolyse-pH des solutions | rédigée | tle-d-chimie-r17 (V) |
| 18 | Acide fort | rédigée | tle-d-chimie-r18 (V) |
| 19 | Base forte | rédigée | tle-d-chimie-r19 (V) |
| 20 | Etude d'un acide faible -etude d'une base faible | rédigée | tle-d-chimie-r20 (V) |
| 21 | Couple acide/ base -constante d'équilibre - domaine de prédominance | rédigée | tle-d-chimie-r21 (V) |
| 22 | Dosage acide fort - base forte | rédigée | tle-d-chimie-r22 (V) |
| 23 | Dosage acide faible - base forte | rédigée | tle-d-chimie-r23 (V) |
| 24 | Dosage base faible - acide fort | rédigée | tle-d-chimie-r24 (V) |
| 25 | Les solutions tampons | rédigée | tle-d-chimie-r25 (V) |

</details>

<details><summary>SVT — 98 rédigées sur 98 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Séance 1 : Échanges d’eau TP N°1 : Préparation et observation des cellules anim… | rédigée | tle-svt-osmose (L) |
| 2 | Séance 2 : Interprétation des échanges d’eau TP N°3 : Mise en évidence du phéno… | rédigée | tle-d-svt-r02 (V) |
| 3 | Séance 3 : Échanges des substances dissoutes, des particules et importance et a… | rédigée | tle-d-svt-r03 (V) |
| 4 | Séance 4 : Apprentissage de l’intégration CA 1 | rédigée | tle-d-svt-r04 (V) |
| 5 | Séance 5 : Structure d’une fibre musculaire squelettique striée et composition … | rédigée | tle-d-svt-r05 (V) |
| 6 | Séance 6 : Mécanisme de la contraction musculaire | rédigée | tle-d-svt-r06 (V) |
| 7 | Séance 7 : Voies de restauration de l’ATP et Adaptation aux exercices sportifs | rédigée | tle-d-svt-r07 (V) |
| 8 | Séance 8 : Apprentissage de l’intégration CA 2 | rédigée | tle-d-svt-r08 (V) |
| 9 | Séance 9 : Structures et rôles des gonades chez les mammifères TP N°4 : Dissect… | rédigée | tle-d-svt-r09 (V) |
| 10 | Séance 10 : Structures et rôles des gonades chez les spermaphytes TP N°5 : Diss… | rédigée | tle-d-svt-r10 (V) |
| 11 | Séance 11 : La méiose TP N°6 : Observation des préparations microscopiques de l… | rédigée | tle-d-svt-r11 (V) |
| 12 | Séance 12 : Gamétogenèse chez les mammifères | rédigée | tle-d-svt-r12 (V) |
| 13 | Séance 13 : Gamétogenèse chez les spermaphytes | rédigée | tle-d-svt-r13 (V) |
| 14 | Séance 14 : Fécondation chez les mammifères | rédigée | tle-d-svt-r14 (V) |
| 15 | Séance 15 : Fécondation chez les spermaphytes | rédigée | tle-d-svt-r15 (V) |
| 16 | Séance 16 : Apprentissage de l’intégration CA 3 | rédigée | tle-d-svt-r16 (V) |
| 17 | Séance 17 : Monohybridisme avec dominance | rédigée | tle-d-svt-r17 (V) |
| 18 | Séance 18 : Monohybridisme avec dominance intermédiaire | rédigée | tle-d-svt-r18 (V) |
| 19 | Séance 19 : Monohybridisme gonosomal | rédigée | tle-d-svt-r19 (V) |
| 20 | Séance 20 : Dihybridisme | rédigée | tle-d-svt-r20 (V) |
| 21 | Séance 21 : Trihybridisme | rédigée | tle-d-svt-r21 (V) |
| 22 | Séance 22 : Brassage intrachromosomique | rédigée | tle-d-svt-r22 (V) |
| 23 | Séance 23 : Quelques exceptions à la monogénie | rédigée | tle-d-svt-r23 (V) |
| 24 | Séance 24 : Origine des nouveaux allèles : mutations géniques, les chromosomiqu… | rédigée | tle-d-svt-r24 (V) |
| 25 | Séance 25 : Apprentissage de l’intégration CA 4 et 5 | rédigée | tle-d-svt-r25 (V) |
| 26 | Séance 26 : Notion d’arbre généalogique | rédigée | tle-d-svt-r26 (V) |
| 27 | Séance 27 : Transmissions autosomiques récessive et dominante | rédigée | tle-d-svt-r27 (V) |
| 28 | Séance 28 : Transmissions gonosomiques récessive et dominante | rédigée | tle-d-svt-r28 (V) |
| 29 | Séance 29 : Evaluation d’un risque génétique | rédigée | tle-d-svt-r29 (V) |
| 30 | Séance 30 : Applications et implications des connaissances en génétique humaine | rédigée | tle-d-svt-r30 (V) |
| 31 | Séance 31 : Apprentissage de l’intégration CA 6 | rédigée | tle-d-svt-r31 (V) |
| 32 | Séance 32 : Structure du tissu nerveux TP N°8 : Dissection et observation de l’… | rédigée | tle-d-svt-r32 (V) |
| 33 | Séance 33 : Réflexes innés : éléments qui interviennent dans la réalisation d’u… | rédigée | tle-d-svt-r33 (V) |
| 34 | Séance 34 : Réflexes innés : réflexe myotatique et importance | rédigée | tle-d-svt-r34 (V) |
| 35 | Séance 35 : Réflexes acquis ou conditionnels | rédigée | tle-d-svt-r35 (V) |
| 36 | Séance 36 : Apprentissage de l’intégration CA 7 | rédigée | tle-d-svt-r36 (V) |
| 37 | Séance 37 : Le potentiel de repos TP N°10 : Mise en évidence du potentiel de re… | rédigée | tle-d-svt-r37 (V) |
| 38 | Séance 38 : Le potentiel d’action TP N°11 : Mise en évidence du potentiel d’act… | rédigée | tle-d-svt-r38 (V) |
| 39 | Séance 39 : Naissance du potentiel d’action au niveau des récepteurs sensoriels… | rédigée | tle-d-svt-r39 (V) |
| 40 | Séance 40 : Propagation du potentiel d’action le long de la fibre nerveuse | rédigée | tle-d-svt-r40 (V) |
| 41 | Séance 41 : Apprentissage de l’intégration CA 8 | rédigée | tle-d-svt-r41 (V) |
| 42 | Séance 42 : Synapse : Structure | rédigée | tle-d-svt-r42 (V) |
| 43 | Séance 43 : Synapse : Fonctionnement | rédigée | tle-d-svt-r43 (V) |
| 44 | Séance 44 : L’intégration neuronale | rédigée | tle-d-svt-r44 (V) |
| 45 | Séance 45 : Effets de certaines substances sur la transmission synaptique | rédigée | tle-d-svt-r45 (V) |
| 46 | Séance 46 : Apprentissage de l’intégration CA 9 | rédigée | tle-d-svt-r46 (V) |
| 47 | Séance 47 : Les différentes aires de l’encéphale | rédigée | tle-d-svt-r47 (V) |
| 48 | Séance 48 : Quelques aspects de la motricité dirigée | rédigée | tle-d-svt-r48 (V) |
| 49 | Séance 49 : Apprentissage de l’intégration CA 10 | rédigée | tle-d-svt-r49 (V) |
| 50 | Séance 50 : Origine des cellules immunitaires TP N° 12 : Réalisation et observa… | rédigée | tle-d-svt-r50 (V) |
| 51 | Séance 51 : Structure de reconnaissance du non-soi TP N°13 : Réalisation de la … | rédigée | tle-d-svt-r51 (V) |
| 52 | Séance 52 : Mécanisme de la réponse immunitaire non spécifique | rédigée | tle-d-svt-r52 (V) |
| 53 | Séance 53 : Mécanisme de la réponse immunitaire spécifique | rédigée | tle-d-svt-r53 (V) |
| 54 | Séance 54 : Mémoire immunitaire | rédigée | tle-d-svt-r54 (V) |
| 55 | Séance 55 : Maladies auto-immunes | rédigée | tle-d-svt-r55 (V) |
| 56 | Séance 56 : Pandémies et leurs conséquences socioculturelles TP N°14 : Expérien… | rédigée | tle-d-svt-r56 (V) |
| 57 | Séance 57 : Apprentissage de l’intégration CA 11 | rédigée | tle-d-svt-r57 (V) |
| 58 | Séance 58 : Régulation du taux d’hormones sexuelles chez l’homme : Sécrétion, r… | rédigée | tle-d-svt-r58 (V) |
| 59 | Séance 59 : Régulation du taux d’hormones sexuelles chez l’homme : Action de la… | rédigée | tle-d-svt-r59 (V) |
| 60 | Séance 60 : Régulation du taux d’hormones sexuelles chez la femme : Cycles sexu… | rédigée | tle-d-svt-r60 (V) |
| 61 | Séance 61 : Régulation du taux d’hormones sexuelles chez la femme : Sécrétion, … | rédigée | tle-d-svt-r61 (V) |
| 62 | Séance 62 : Régulation du taux d’hormones sexuelles chez la femme : Action des … | rédigée | tle-d-svt-r62 (V) |
| 63 | Séance 63 : Maîtrise de la reproduction par la régulation du taux des hormones … | rédigée | tle-d-svt-r63 (V) |
| 64 | Séance 64 : Dérèglements des hormones sexuelles | rédigée | tle-d-svt-r64 (V) |
| 65 | Séance 65 : Stérilité | rédigée | tle-d-svt-r65 (V) |
| 66 | Séance 66 : Apprentissage de l’intégration CA 12 | rédigée | tle-d-svt-r66 (V) |
| 67 | Séance 67 : Glycémie : mesure et causes de sa variation | rédigée | tle-d-svt-r67 (V) |
| 68 | Séance 68 : Glycémie : régulation TP N°15 : Expérience du foie lavé TP N°16 : R… | rédigée | tle-d-svt-r68 (V) |
| 69 | Séance 69 : Glycémie : conséquences d’une élévation permanente ; le diabète | rédigée | tle-d-svt-r69 (V) |
| 70 | Séance 70 : Pression artérielle : définition, mesure et paramètres (facteur) à … | rédigée | tle-d-svt-r70 (V) |
| 71 | Séance 71 : Pression artérielle : régulation nerveuse | rédigée | tle-d-svt-r71 (V) |
| 72 | Séance 72 : Pression artérielle : régulation hormonale | rédigée | tle-d-svt-r72 (V) |
| 73 | Séance 73 : Pression artérielle : conséquences d’une élévation/baisse permanente | rédigée | tle-d-svt-r73 (V) |
| 74 | Séance 74 : Apprentissage de l’intégration CA 13 | rédigée | tle-d-svt-r74 (V) |
| 75 | Séance 75 : Arrêt cardiaque TP N°18 : Pratique du secourisme : Application des … | rédigée | tle-d-svt-r75 (V) |
| 76 | Séance 76 : Étouffement total : cas du nourrisson, de l’adulte et de la femme e… | rédigée | tle-d-svt-r76 (V) |
| 77 | Séance 77 : Perte de connaissance TP N°20 : Pratique du secourisme : Applicatio… | rédigée | tle-d-svt-r77 (V) |
| 78 | Séance 78 : Apprentissage de l’intégration CA 14 | rédigée | tle-d-svt-r78 (V) |
| 79 | Séance 79 : Plancher océanique : morphologie des fonds océaniques | rédigée | tle-d-svt-r79 (V) |
| 80 | Séance 80 : Plancher océanique : fonctionnement d’un rift TP N°21 : Identificat… | rédigée | tle-d-svt-r80 (V) |
| 81 | Séance 81 : Plancher océanique : mouvements de convergence TP N°22 : Identifica… | rédigée | tle-d-svt-r81 (V) |
| 82 | Séance 82 : Plancher océanique : mouvements de convergence | rédigée | tle-d-svt-r82 (V) |
| 83 | Séance 83 : Plancher océanique : mouvements de coulissage TP N°23 : Identifier … | rédigée | tle-d-svt-r83 (V) |
| 84 | Séance 84 : Catastrophes naturelles associées des mouvements des plaques | rédigée | tle-d-svt-r84 (V) |
| 85 | Séance 85 : Apprentissage de l’intégration CA 15 | rédigée | tle-d-svt-r85 (V) |
| 86 | Séance 86 : Les preuves de l’évolution de l’Homme | rédigée | tle-d-svt-r86 (V) |
| 87 | Séance 87 : Les critères de l’hominisation. | rédigée | tle-d-svt-r87 (V) |
| 88 | Séance 88 : Capacité d’adaptation de l’Homme avec l’évolution de son Environnem… | rédigée | tle-d-svt-r88 (V) |
| 89 | Séance 89 : Apprentissage de l’intégration CA 16 | rédigée | tle-d-svt-r89 (V) |
| 90 | Séance 90 : Transformation et conservation des fruits ; cas de la mangue et de … | rédigée | tle-d-svt-r90 (V) |
| 91 | Séance 91 : Apprentissage de l’intégration CA 17 | rédigée | tle-d-svt-r91 (V) |
| 92 | Séance 92 : Insectes et produits de certains insectes comestibles et thérapeuti… | rédigée | tle-d-svt-r92 (V) |
| 93 | Séance 93 : Apprentissage de l’intégration CA 18 | rédigée | tle-d-svt-r93 (V) |
| 94 | Séance 94 : Production des biocarburants TP N° 26 : Technique de production des… | rédigée | tle-d-svt-r94 (V) |
| 95 | Séance 95 : Apprentissage de l’intégration CA 19 | rédigée | tle-d-svt-r95 (V) |
| 96 | Séance 96 : Valorisation des déchets papiers : Production des serviettes jetabl… | rédigée, à aligner | tle-d-svt-r96 (V) |
| 97 | Séance 97 : Valorisation des déchets plastiques et avantages de la valorisation… | rédigée, à aligner | tle-d-svt-r97 (V) |
| 98 | Séance 98 : Apprentissage de l’intégration CA 20 | rédigée, à aligner | tle-d-svt-r98 (V) |

</details>

<details><summary>Géographie — 25 rédigées sur 25 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | La diversité physique du Cameroun | rédigée, à aligner | tle-d-geo-diversite-physique (V) |
| 2 | TP1 : Construction d’une carte physique duCameroun | rédigée, à aligner | tle-d-geo-tp-carte-physique (V) |
| 3 | Les grands groupes humains | rédigée, à aligner | tle-d-geo-groupes-humains (V) |
| 4 | TP2 : Construction et lecture de la carte de la répartition de la population du… | rédigée, à aligner | tle-d-geo-tp-carte-population (V) |
| 5 | Les villes du Cameroun | rédigée, à aligner | tle-d-geo-villes (V) |
| 6 | L’agriculture traditionnelle : De grandes améliorations | rédigée, à aligner | tle-d-geo-agriculture-traditionnelle (V) |
| 7 | Les transformations de l’élevage et de la pêche traditionnelle | rédigée, à aligner | tle-d-geo-elevage-peche (V) |
| 8 | Dossier 1: Le role de l'Etat dans le développement des activités agropastorales… | rédigée, à aligner | tle-d-geo-role-etat-agropastoral (V) |
| 9 | L’évolution de l’artisanat | rédigée, à aligner | tle-d-geo-artisanat (V) |
| 10 | L’agriculture des grandes plantations | rédigée, à aligner | tle-d-geo-grandes-plantations (V) |
| 11 | Dossier 2 : La main d’œuvre dans les grandes plantations | rédigée, à aligner | tle-d-geo-main-oeuvre-plantations (V) |
| 12 | L’industrie | rédigée, à aligner | tle-d-geo-industrie (V) |
| 13 | TP3 : Construction d’un cercle | rédigée, à aligner | tle-d-geo-tp-diagramme-circulaire (V) |
| 14 | Les échanges inter-régionaux au Cameroun | rédigée, à aligner | tle-d-geo-echanges-interregionaux (V) |
| 15 | TP4 : Carte des flux inter-régionaux au Cameroun | rédigée, à aligner | tle-d-geo-tp-carte-flux (V) |
| 16 | Les facteurs de la mondialisation | rédigée, à aligner | tle-d-geo-facteurs-mondialisation (V) |
| 17 | Le fonctionnement de la mondialisation | rédigée, à aligner | tle-d-geo-fonctionnement-mondialisation (V) |
| 18 | Dossier 3 : Le commerce équitable | rédigée, à aligner | tle-d-geo-commerce-equitable (V) |
| 19 | Dossier 4 : Les problèmes liés à la mondialisation | rédigée, à aligner | tle-d-geo-problemes-mondialisation (V) |
| 20 | Les foyers moteurs de l’économie mondiale | rédigée, à aligner | tle-d-geo-foyers-moteurs (V) |
| 21 | Les foyers économiques en expansion | rédigée, à aligner | tle-d-geo-foyers-expansion (V) |
| 22 | Les pays au décollage économique difficile | rédigée, à aligner | tle-d-geo-pays-decollage-difficile (V) |
| 23 | TP5 : Les foyers de la mondialisation | rédigée, à aligner | tle-d-geo-tp-foyers-mondialisation (V) |
| 24 | Les échanges du Cameroun avec l’extérieur | rédigée, à aligner | tle-d-geo-echanges-exterieurs (V) |
| 25 | Dossier 5 : Les marchés frontaliers du Cameroun | rédigée, à aligner | tle-d-geo-marches-frontaliers (V) |

</details>

<details><summary>ECM — 17 rédigées sur 17 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Le concept de Relations Internationales | rédigée, à aligner | tle-d-ecm-r01 (V) |
| 2 | Les Aspects et les formes de la coopération internationales | rédigée, à aligner | tle-d-ecm-r02 (V) |
| 3 | Dossier 1 : L’assistance humanitaire. | rédigée, à aligner | tle-d-ecm-r03 (V) |
| 4 | Les principes de la diplomatie camerounaise | rédigée, à aligner | tle-d-ecm-r04 (V) |
| 5 | le Cameroun et l’Organisation des nations unies | rédigée, à aligner | tle-d-ecm-r05 (V) |
| 6 | Dossier 2 : La participation du Cameroun dans les missions des Nations Unies | rédigée, à aligner | tle-d-ecm-r06 (V) |
| 7 | Le Cameroun et l’Union Européenne | rédigée, à aligner | tle-d-ecm-r07 (V) |
| 8 | Le Cameroun et l’organisation Internationale de la Francophonie, le Commonwealt… | rédigée, à aligner | tle-d-ecm-r08 (V) |
| 9 | Le Cameroun et la France, le Cameroun et la Grande Bretagne. | rédigée, à aligner | tle-d-ecm-r09 (V) |
| 10 | Le Cameroun et les pays asiatiques : la Chine, le Japon | rédigée, à aligner | tle-d-ecm-r10 (V) |
| 11 | Le Cameroun et les pays d’Amérique : USA, Brésil | rédigée, à aligner | tle-d-ecm-r11 (V) |
| 12 | Dossier 3 : L’aide au développement | rédigée, à aligner | tle-d-ecm-r12 (V) |
| 13 | Le Cameroun et l’Union Africaine | rédigée, à aligner | tle-d-ecm-r13 (V) |
| 14 | Le Cameroun dans sa sous- région | rédigée, à aligner | tle-d-ecm-r14 (V) |
| 15 | Dossier 4 : Le COPAX (Conseil de paix et sécurité de l’Afrique Centrale) | rédigée, à aligner | tle-d-ecm-r15 (V) |
| 16 | TD2 : La contribution du Cameroun dans la gestion des conflits en Afrique | rédigée, à aligner | tle-d-ecm-r16 (V) |
| 17 | Dossier 5 : Les problèmes du Cameroun dans les Relations Internationales | rédigée, à aligner | tle-d-ecm-r17 (V) |

</details>

<details><summary>Philosophie — 31 rédigées sur 31 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Histoire et tendances de la Philosophie africaine | rédigée, à aligner | tle-d-philo-africaine (V) |
| 2 | Des nouvelles thématiques : le vivre-ensemble, La gouvernance | rédigée, à aligner | tle-d-philo-vivre-ensemble (V) |
| 3 | Rappel des principes et des exigences méthodologiques de la dissertation philos… | rédigée, à aligner | tle-d-philo-dissertation (V) |
| 4 | TP de consolidation sur : L’introduction ; Le développement (la thèse, l’antith… | rédigée | tle-d-philo-tp-dissertation (V) |
| 5 | Rappel des principes et des exigences méthodologiques de l’exercice sur texte p… | rédigée, à aligner | tle-d-philo-texte (V) |
| 6 | Travaux pratiques de consolidation sur les techniques de réponse aux questions. | rédigée | tle-d-philo-tp-questions (V) |
| 7 | Nature, valeur et limites de la Conscience | rédigée, à aligner | tle-d-philo-conscience (V) |
| 8 | L’Inconscient, valeur et limites de la Psychanalyse | rédigée, à aligner | tle-d-philo-inconscient (V) |
| 9 | Le problème de la connaissance d’Autrui | rédigée, à aligner | tle-d-philo-autrui (V) |
| 10 | La morale : définition, quelques conceptions morales: Les morales de l’intérêt … | rédigée, à aligner | tle-d-philo-morale (V) |
| 11 | Les rapports avec autrui et la finalité de la morale | rédigée | tle-d-philo-autrui-finalite-morale (V) |
| 12 | Définition des concepts de droit et justice | rédigée, à aligner | tle-d-philo-droit-justice (V) |
| 13 | Fondements du Droit (droit positif et justice) | rédigée | tle-d-philo-fondements-droit (V) |
| 14 | Des différentes formes de justice à la justice comme valeur | rédigée | tle-d-philo-justice-valeur (V) |
| 15 | Définition et fondement de l’Etat | rédigée | tle-d-philo-etat (V) |
| 16 | Les formes de gouvernements | rédigée, à aligner | tle-d-philo-formes-gouvernement (V) |
| 17 | Rôle et finalité de l’Etat | rédigée | tle-d-philo-role-finalite-etat (V) |
| 18 | Définition des concepts de liberté et de responsabilité | rédigée, à aligner | tle-d-philo-liberte-responsabilite (V) |
| 19 | La liberté comme fondement de la responsabilité | rédigée | tle-d-philo-liberte-fondement-responsabilite (V) |
| 20 | Définition des concepts : développement et sous-développement | rédigée | tle-d-philo-panafricanisme (V) |
| 21 | Historique, objectifs et difficultés du panafricanisme comme philosophie du dév… | rédigée | tle-d-philo-panafricanisme-difficultes (V) |
| 22 | Nature de la science et différents types de science (mathématiques, sciences de… | rédigée | tle-d-philo-science (V) |
| 23 | Les conditions d’émergence de l’esprit scientifique et les obstacles épistémolo… | rédigée | tle-d-philo-obstacles-epistemologiques (V) |
| 24 | La valeur de la Science | rédigée | tle-d-philo-valeur-science (V) |
| 25 | Définition des concepts d’existence et de mort | rédigée | tle-d-philo-existence-mort-definitions (V) |
| 26 | Le sens de l’existence humaine | rédigée | tle-d-philo-existence-mort (V) |
| 27 | L’origine du sentiment religieux et les différentes conceptions de Dieu | rédigée | tle-d-philo-origine-religion (V) |
| 28 | L’existence de Dieu et la Valeur de la religion | rédigée | tle-d-philo-dieu-religion (V) |
| 29 | Les opérations logiques fondamentales | rédigée | tle-d-philo-operations-logiques (V) |
| 30 | L’argumentation | rédigée | tle-d-philo-argumentation (V) |
| 31 | La démonstration | rédigée | tle-d-philo-demonstration (V) |

</details>

<details><summary>Informatique — 28 rédigées sur 28 rangs, 0 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Principes des modèles d’apprentissage automatique | rédigée, à aligner | tle-d-info-r01 (V) |
| 2 | IA générative — opportunités pour les études supérieures et le monde profession… | rédigée, à aligner | tle-d-info-r02 (V) |
| 3 | Cadre éthique, réglementaire et sécurité de l’IA | rédigée, à aligner | tle-d-info-r03 (V) |
| 4 | Projet de synthèse — concevoir une solution intégrant l’IA | rédigée, à aligner | tle-d-info-r04 (V) |
| 5 | SYSTEMES INFORMATIQUES ET LOGICIELS | rédigée, à aligner | tle-d-info-r05 (V) |
| 6 | COMPOSANTS ET PERIPHERIQUES D’UN SYSTÈME INFORMATIQUE | rédigée, à aligner | tle-d-info-r06 (V) |
| 7 | DYSFONCTIONNEMENTS ET RISQUES LIES A L’ENVIRONNEMENT INFORMATIQUE | rédigée, à aligner | tle-d-info-r07 (V) |
| 8 | PROTECTION ET MAINTENANCE DU MATERIEL INFORMATIQUE | rédigée, à aligner | tle-d-info-r08 (V) |
| 9 | CONCEPTION DU MODELE CONCEPTUEL DE DONNEES | rédigée, à aligner | tle-d-info-r09 (V) |
| 10 | PASSAGE DU MODÈLE CONCEPTUEL AU MODELE LOGIQUE DE DONNEES | rédigée, à aligner | tle-d-info-r10 (V) |
| 11 | STRUCTURES DE CONTRÔLE ET STRUCTURES DE DONNEES EN ALGORILTMIQUE | rédigée, à aligner | tle-d-info-r11 (V) |
| 12 | MANIPULATION DES TABLEAUX EN ALGORITHMIQUE | rédigée, à aligner | tle-d-info-r12 (V) |
| 13 | ALGORITHMES DE RECHERCHE DANS UN TABLEAU | rédigée, à aligner | tle-d-info-r13 (V) |
| 14 | DECOUVERTE ET MISE EN FORME D’UN TABLEUR | rédigée, à aligner | tle-d-info-r14 (V) |
| 15 | CALCULS ET EXPLOITATION DES DONNEES D’UN TABLEUR | rédigée, à aligner | tle-d-info-r15 (V) |
| 16 | PROTECTION ET IMPRESSION D’UNE FEUILLE DE CALCUL | rédigée, à aligner | tle-d-info-r16 (V) |
| 17 | TYPES, TOPOLOGIES ET ARCHITECTURES DES RÉSEAUX | rédigée, à aligner | tle-d-info-r17 (V) |
| 18 | SUPPORTS PHYSIQUES ET EQUIPEMENTS D’INTERCONNEXION | rédigée, à aligner | tle-d-info-r18 (V) |
| 19 | PROTOCOLES ET ADRESSAGE IP | rédigée, à aligner | tle-d-info-r19 (V) |
| 20 | CONFIGURATION D’UNE CARTE REEAU ET D’UN RESEAU INFORMATIQUE | rédigée, à aligner | tle-d-info-r20 (V) |
| 21 | INTRODUCTION À LA PROGRAMMATION EN C | rédigée, à aligner | tle-d-info-r21 (V) |
| 22 | STRUCTURES DE CONTRÔLE ET DE DONNEES EN C | rédigée, à aligner | tle-d-info-r22 (V) |
| 23 | TRADUCTION DES ALGORITHMES EN LANGAGE C | rédigée, à aligner | tle-d-info-r23 (V) |
| 24 | EXECUTION, DEBOGAGE ET CORRECTION D’UN PROGRAMME C | rédigée, à aligner | tle-d-info-r24 (V) |
| 25 | GÉNÉRALITÉS SUR LES SGBD | rédigée, à aligner | tle-d-info-r25 (V) |
| 26 | DEFINITION DES DONNEES EN SQL | rédigée, à aligner | tle-d-info-r26 (V) |
| 27 | MANIPULATION DES DONNÉES DANS UNE BD AVEC SQL | rédigée, à aligner | tle-d-info-r27 (V) |
| 28 | CREATION GRAPHIQUE D’UNE BASE DE DONNEES AVEC MS ACCESS | rédigée, à aligner | tle-d-info-r28 (V) |

</details>

<details><summary>Travail manuel — 0 rédigées sur 68 rangs, 65 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Introduction à la Production des objets en vannerie et Définition des concepts | manquante |  |
| 3 | Généralités sur les Arts plastiques : vocabulaire spécifique aux Arts Plastiques | manquante |  |
| 4 | Activités pratiques | manquante |  |
| 5 | Activités pratiques: vidéo sur l'artisanat | manquante |  |
| 6 | Activités pratiques: vidéo sur la production des objets en vannerie | manquante |  |
| 7 | Les matériels , les matériaux et leur utilité | manquante |  |
| 8 | Activités pratiques: découverte des matériaux, matériels et leur utilité | manquante |  |
| 9 | Activités pratiques : vidéo , capsules sur les matériaux, matériels | manquante |  |
| 10 | Activités Pratiques: manipulation des objets | manquante |  |
| 11 | Activités Pratiques: manipulation des objets ( suite) | manquante |  |
| 12 | Activités Pratiques: manipulation des objets ( FIN) | manquante |  |
| 13 | Les Techniques et réalisations en vannerie | manquante |  |
| 14 | Activités Pratiques : esquisse de réalisation | manquante |  |
| 15 | Activités Pratiques :esquisse de réalisation | manquante |  |
| 16 | Activités Pratiques : Vidéo sur l'esquisse de réalisation | manquante |  |
| 17 | Les étapes de réalisation des objets en vannerie | manquante |  |
| 18 | Activités pratiques:réalisation d'un objet en vannerie | manquante |  |
| 19 | L’entretien des produits de vannerie | manquante |  |
| 20 | Conservation des objets fabriqués en vannerie | manquante |  |
| 21 | Activités Pratiques sur la Conservation et l'entretien des objets en vannerie | manquante |  |
| 22 | Recherche de marchés | manquante |  |
| 23 | Commercialisation des œuvres réalisées | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique planification du travail | non-leçon |  |
| 2 | planification du travail | manquante |  |
| 3 | Equipement | manquante |  |
| 4 | Vidéo sur la découverte de l'équipement | manquante |  |
| 5 | Activité pratique sur la découverte de l'équipement | manquante |  |
| 6 | Activités pratiques : planification du travail et préparation des céréales | manquante |  |
| 7 | Activités pratiques : Planification du travail et préparation de tubercules et … | manquante |  |
| 8 | Activités pratiques : planification du travail et Préparation des céréales, tub… | manquante |  |
| 9 | Activités pratiques : vidéo sur la planification du travail et Préparation des … | manquante |  |
| 10 | Préparation des céréales, tubercules et racines | manquante |  |
| 11 | Transformation de tubercules et racines | manquante |  |
| 12 | Transformation de céréales | manquante |  |
| 13 | Activités pratiques : vidéo sur la transformation du manioc en tapioca | manquante |  |
| 14 | procédés de fabrication et de transformation (amidon, farine et céréales) | manquante |  |
| 15 | Activités pratiques : procédés de fabrication et de transformation (amidon, far… | manquante |  |
| 16 | Conservation des produits transformés | manquante |  |
| 17 | Commercialisation des produits transformés | manquante |  |
| 18 | Techniques de Commercialisation des produits transformés | manquante |  |
| 1 | Prise de contact + Evaluation diagnostique | non-leçon |  |
| 2 | Introduction à la production de bovins de chair : Définition des concepts | manquante |  |
| 3 | Introduction à la production de bovins de chair : identification des races à él… | manquante |  |
| 4 | Activités pratiques: vidéo sur la production de bovins de chairs | manquante |  |
| 5 | Activités pratiques sur l'élevage des bovins de chair | manquante |  |
| 6 | L’installation d’une ferme des bovins de chair : les normes de construction | manquante |  |
| 7 | L’installation d’une ferme des bovins de chair : le choix des reproducteurs | manquante |  |
| 8 | L’installation d’une ferme des bovins de chair : la préparation du logement | manquante |  |
| 9 | Activités Pratiques sur l'installation de la ferme de bovins de chair | manquante |  |
| 10 | vidéo sur les races de bovins de chair | manquante |  |
| 11 | vidéo sur l'installation des bovins de chair | manquante |  |
| 12 | Activités pratiques | manquante |  |
| 13 | Les maladies bovines : prévention et traitement ( Définition et détermination) | manquante |  |
| 14 | Les maladies bovines : Techniques de prévention et méthodes de traitement | manquante |  |
| 15 | Activités Pratiques : vidéo sur les maladies bovines | manquante |  |
| 16 | Activités Pratiques sur les techniques de prévention des maladies | manquante |  |
| 17 | Activités Pratiques sur les maladies bovines | manquante |  |
| 18 | Activités Pratiques | manquante |  |
| 19 | L'abattage et la conservation de la viande de bovins de chair | manquante |  |
| 20 | Les différents marchés | manquante |  |
| 21 | La vente des bovins de chair : la détermination des couts de production | manquante |  |
| 22 | techniques d'abattage | manquante |  |
| 23 | techniques de conservation de la viande des bovins de chair | manquante |  |
| 24 | Activités pratiques :vidéo sur les techniques d'abattage et de conservation | manquante |  |
| 25 | La vente des bovins de chair : la détermination des couts de production | manquante |  |
| 26 | La vente des bovins de chair , la détermination des coûts de production | manquante |  |
| 27 | La vente des bovins de chair | manquante |  |

</details>

<details><summary>Orientation-conseil — 0 rédigées sur 36 rangs, 36 manquantes</summary>

| Rang | Intitulé | État | Leçon |
|---:|---|---|---|
| 1 | Prise de contact – Présentation du programme-La gestion du temps (scolaire et e… | manquante |  |
| 2 | Les techniques d’amélioration des performances scolaires : les attitudes scolai… | manquante |  |
| 3 | La préparation à long terme | manquante |  |
| 4 | La préparation à moyen et court terme | manquante |  |
| 5 | Les attitudes pendant l’examen | manquante |  |
| 6 | Les attitudes après l’examen | manquante |  |
| 7 | Définition des notions (choix, problème , décision)- Les étapes de la prise de … | manquante |  |
| 8 | Autres éléments à prendre en compte lors de la prise de décision | manquante |  |
| 9 | Avantages liés à l’application du processus de prise de décision dans les situa… | manquante |  |
| 10 | Définition des concepts- Les modes d’expression d’affirmation de soi | manquante |  |
| 11 | Les comportements affirmatifs et non affirmatifs- Quelques techniques d’affirma… | manquante |  |
| 12 | Les différentes étapes de l’affirmation de soi-Les obstacles à l'affirmation de… | manquante |  |
| 13 | Les Universités d’Etat et Grandes Ecoles | manquante |  |
| 14 | Les Institutions Privées d’Enseignement Supérieur (IPES) | manquante |  |
| 15 | Les études à l’Etranger : les voies d’accès | manquante |  |
| 16 | Le système LMD | manquante |  |
| 17 | La vie estudiantine | manquante |  |
| 18 | Les éléments constitutifs des projets académique et professionnel (Connaissance… | manquante |  |
| 19 | L’élaboration des projets académique et professionnel : travaux pratiques | manquante |  |
| 20 | L’exploration des différentes sources d’information sur l’emploi-Les techniques… | manquante |  |
| 21 | Les documents nécessaires à la constitution d’un dossier de recrutement à un em… | manquante |  |
| 22 | Les voies d’accès à la Fonction Publique | manquante |  |
| 23 | L’exploration et la découverte des secteurs d’activités économiques | manquante |  |
| 24 | Les éléments nécessaires à la création d’un emploi personnel | manquante |  |
| 25 | La gestion d’une activité économique | manquante |  |
| 26 | La Patrie, l’Etat, la République et ses Institutions | manquante |  |
| 27 | Le rôle du citoyen dans l’Etat | manquante |  |
| 28 | Les actes patriotiques | manquante |  |
| 29 | Les conséquences des comportements anti patriotiques | manquante |  |
| 30 | La pluriethnicité, le multiculturalisme et l’approche genre | manquante |  |
| 31 | Le bénévolat et le volontariat | manquante |  |
| 32 | L’Œcuménisme religieux et l’intégration nationale | manquante |  |
| 33 | La conscience nationale et l’ouverture à la mondialité | manquante |  |
| 34 | Le tribalisme, la xénophobie, l’extrémisme violent, l’intégrisme, l’exclusion e… | manquante |  |
| 35 | Les conséquences des comportements discriminatoires et les sanctions encourues | manquante |  |
| 36 | La promotion de la lutte contre les comportements discriminatoires | manquante |  |

</details>
