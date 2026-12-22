/* Leçons GRATUITES des classes intermédiaires — 2nde C, partie A (22/12/2026) : anglais, mathématiques, physique,
   chimie, SVT. Les rangs choisis évitent de doubler les leçons déjà rédigées pour la 2nde A. Même gabarit que 65-inter-6e.js. */
(function () {
  "use strict";
  function D(t, h) { return "<div class='def'><b>" + t + "</b>" + h + "</div>"; }
  function EX(h, t) { return "<div class='ex'><b>" + (t || "Exemple") + "</b>" + h + "</div>"; }
  function AT(h, t) { return "<div class='attention'><b>" + (t || "Attention") + "</b>" + h + "</div>"; }
  function AS(h, t) { return "<div class='astuce'><b>" + (t || "Astuce") + "</b>" + h + "</div>"; }
  function SV(h) { return "<div class='savais'><b>Le savais-tu ?</b>" + h + "</div>"; }
  function UL(a) { return "<ul><li>" + a.join("</li><li>") + "</li></ul>"; }
  function F(h) { return "<p class='formule'>" + h + "</p>"; }
  function TB(tete, lignes) {
    return "<div class='tab-scroll'><table><thead><tr><th>" + tete.join("</th><th>") + "</th></tr></thead><tbody>" +
      lignes.map(function (l) { return "<tr><td>" + l.join("</td><td>") + "</td></tr>"; }).join("") + "</tbody></table></div>";
  }
  function L(id, c, m, rang, titre, o) {
    VRT_L(id, {
      c: c, m: m, rang: rang, titre: titre, duree: o.duree || 25, accroche: o.acc, intro: o.intro, objectifs: o.obj,
      parties: o.p.map(function (p) { return { t: p[0], html: p[1], retenir: p[2] }; }),
      revision: o.rev, exo: o.exo,
      quiz: o.q.map(function (x, i) { var b = (i + rang) % 3, r = [x[2], x[3]]; r.splice(b, 0, x[1]); return { q: x[0], r: r, b: b, e: x[4] }; }),
      apc: { situation: o.sit, tache: o.tache }
    });
  }
  var C = "2nde C";

  /* ═══════════ ANGLAIS ═══════════ */
  L("2nde-c-en-tenses-review", C, "anglais", 2, "Grammar: revising the problem areas (tenses)", {
    acc: "Simple or continuous? Past or present perfect? The most common traps, revised.",
    intro: "At the start of the second cycle, it is useful to revise the grammar points that cause the most mistakes: the choice between simple and continuous tenses, and between the past simple and the present perfect.",
    obj: ["choose between present simple and present continuous", "choose between past simple and present perfect", "avoid common mistakes with stative verbs"],
    sit: "Your pen pal writes: « I am living in Lagos since 2020 and I have visited Buea last year. » You notice two mistakes.",
    tache: "Correct the sentences and explain the rules.",
    p: [
      ["Present simple or continuous?", TB(["Present simple", "Present continuous"], [["habits, general truths: <em>Water boils at 100 °C. I walk to school.</em>", "actions happening now or temporary: <em>I am revising for a test.</em>"], ["signal words: always, usually, every day", "signal words: now, at the moment, today"]]) +
        AT("Stative verbs (know, like, want, believe, belong) are normally not used in the continuous: <em>I know</em>, not « I am knowing »."),
        "Habits: simple ; now / temporary: continuous."],
      ["Past simple or present perfect?", TB(["Past simple", "Present perfect"], [["finished time: <em>I visited Buea last year.</em>", "unfinished time or result now: <em>I have visited Buea twice.</em>"], ["yesterday, last year, in 2020, ago", "ever, never, already, yet, just, since, for"]]),
        "Finished time: past simple ; link with now: present perfect."],
      ["Since and for", UL(["<strong>since</strong> + starting point: since 2020, since Monday ;", "<strong>for</strong> + duration: for three years, for a week ;", "with since/for, use the present perfect (continuous): <em>I have lived / have been living in Lagos since 2020.</em>"]) +
        EX("Corrected: <em>I have been living in Lagos since 2020 and I visited Buea last year.</em>") +
        AS("If there is a precise past time (last year, in 2019), never use the present perfect."),
        "since + point ; for + duration."]
    ],
    rev: ["Present simple: habits ; continuous: now, temporary.", "Stative verbs: no continuous.", "Past simple: finished time ; present perfect: link with now.", "since + point, for + duration, with the present perfect."],
    exo: "<p>Correct: 1. She is knowing the answer. 2. I have seen him yesterday. 3. We live here for five years. <em>(She knows ; I saw him yesterday ; We have lived here for five years.)</em></p>",
    q: [
      ["« Look! It ___ » (rain)", "is raining", "rains", "has rained", "Happening now."],
      ["« I ___ him two days ago. »", "met", "have met", "am meeting", "ago = finished time."],
      ["« She has worked here ___ 2019. »", "since", "for", "ago", "Starting point."],
      ["Which verb is not normally used in the continuous?", "know", "run", "write", "Stative verb."]
    ]
  });

  L("2nde-c-en-maps-vocabulary", C, "anglais", 6, "Vocabulary: using maps to locate places", {
    acc: "North, scale, legend, landmark: read a map and guide someone.",
    intro: "Maps help us find our way, plan a trip or reach help in an emergency. To use them in English, you need the vocabulary of directions, map elements and landmarks.",
    obj: ["name the elements of a map", "use compass directions and distances", "describe a route with landmarks"],
    sit: "A foreign volunteer wants to go from the Limbe botanic garden to the beach. You only have a map of the town.",
    tache: "Explain the route using map vocabulary.",
    p: [
      ["Map elements", TB(["Word", "Meaning"], [["key / legend", "explains the symbols"], ["scale", "shows the real distance (1 cm = 1 km)"], ["compass rose", "shows north, south, east, west"], ["grid reference", "letters and numbers to locate a square"], ["landmark", "a well-known building or place used to find the way"], ["symbol", "a small drawing that represents something"]]),
        "key, scale, compass, landmark."],
      ["Directions and distances", UL(["<strong>north, south, east, west</strong>; north-east, south-west…", "<strong>to the north of</strong> Douala, <strong>in the west</strong> of the country ;", "<strong>about 2 km away</strong>, <strong>a ten-minute walk</strong>, <strong>a short drive</strong> ;", "<strong>straight on</strong>, <strong>turn left/right</strong>, <strong>at the junction</strong>, <strong>at the roundabout</strong>."]),
        "north of, 2 km away, straight on, turn left."],
      ["Describing a route", EX("<em>Look at the map: we are here, at the botanic garden, in square C3. Go south along the main road for about 500 metres. At the roundabout, take the second exit. The beach is a five-minute walk away, just past the fish market.</em>") +
        AS("Always start with « We are here » and use landmarks the person can see (a church, a market, a petrol station)."),
        "Start point, direction, distance, landmark."]
    ],
    rev: ["key, scale, compass rose, grid reference, landmark.", "Compass directions.", "Distances: 2 km away, a ten-minute walk.", "Route: start, direction, distance, landmark."],
    exo: "<p>Using a map of your town, write directions from your school to the nearest hospital (80 words).</p>",
    q: [
      ["The part of a map that explains the symbols is the…", "key", "scale", "grid", "Also called legend."],
      ["A well-known building used to find the way is a…", "landmark", "roundabout", "compass", "Point de repère."],
      ["« 1 cm = 1 km » is the map's…", "scale", "key", "title", "Real distance."],
      ["Bafoussam is ___ of Douala.", "north-east", "inside", "below", "Compass direction."]
    ]
  });

  L("2nde-c-en-reporting-emergency", C, "anglais", 7, "Reading: reporting an emergency outside the home", {
    acc: "A clear report saves time: what, where, when, who, how many.",
    intro: "Emergencies often happen outside the home: road accidents, fires in a market, drowning, electrical hazards. Reading reports of such events teaches the structure and language needed to report them yourself.",
    obj: ["understand a short emergency report", "identify the key information", "write a short report using the past simple and passive"],
    sit: "Your school newspaper asks you to write a short report about a fire that broke out at a market near your school.",
    tache: "Write a 100-word report answering the five key questions.",
    p: [
      ["The structure of a report", TB(["Part", "Content"], [["Headline", "short and informative: <em>Fire destroys twenty stalls at Mokolo market</em>"], ["Lead", "what, where, when, who"], ["Details", "causes, victims, damage, rescue"], ["Conclusion", "current situation, advice, next steps"]]),
        "Headline, lead, details, conclusion."],
      ["Useful language", UL(["past simple for events: <em>The fire broke out at 6 am.</em> ;", "passive voice when the agent is unknown or unimportant: <em>Twenty stalls were destroyed. Two traders were injured.</em> ;", "words: <em>to break out, to spread, to put out, casualties, damage, witnesses, rescue workers</em>."]),
        "Past simple + passive voice."],
      ["A model report", EX("<em>Fire destroys twenty stalls at local market. — A fire broke out at the central market early on Monday morning. According to witnesses, it started in a stall selling fuel and spread quickly. Firefighters arrived within twenty minutes and put out the fire. Two traders were slightly injured and taken to hospital. The cause is being investigated. Traders are advised not to store fuel in the market.</em>", "Model (invented)") +
        AT("A report gives facts, not opinions: avoid « I think » and check your information."),
        "Facts, not opinions."]
    ],
    rev: ["Structure: headline, lead, details, conclusion.", "Five questions: what, where, when, who, how many.", "Past simple and passive voice.", "to break out, to spread, to put out, casualties."],
    exo: "<p>Rewrite in the passive: 1. The firefighters rescued three children. 2. Someone called the police. <em>(Three children were rescued by the firefighters. The police were called.)</em></p>",
    q: [
      ["« The fire broke out » means the fire…", "started", "stopped", "was small", "to break out = commencer."],
      ["A report should contain…", "facts", "only opinions", "jokes", "Objective information."],
      ["« Two people were injured » is in the…", "passive voice", "present perfect", "future", "be + past participle."],
      ["« To put out a fire » means…", "to extinguish it", "to start it", "to watch it", "Éteindre."]
    ]
  });

  /* ═══════════ MATHÉMATIQUES ═══════════ */
  L("2nde-c-maths-operations-r", C, "maths", 2, "Opérations dans ℝ", {
    acc: "Addition, multiplication, distributivité, identités remarquables : les règles du calcul réel.",
    intro: "L'ensemble ℝ des nombres réels est muni de deux opérations, l'addition et la multiplication, qui obéissent à des propriétés précises. Les maîtriser permet de calculer, développer, factoriser et simplifier sans erreur.",
    obj: ["énoncer les propriétés de l'addition et de la multiplication dans ℝ", "utiliser les identités remarquables", "calculer avec les fractions et les radicaux"],
    sit: "Un camarade écrit (a + b)² = a² + b² et √(9 + 16) = 3 + 4. Il obtient des résultats faux.",
    tache: "Montre ses erreurs et donne les règles correctes.",
    p: [
      ["Les propriétés", TB(["Propriété", "Addition", "Multiplication"], [["Commutativité", "a + b = b + a", "a × b = b × a"], ["Associativité", "(a + b) + c = a + (b + c)", "(ab)c = a(bc)"], ["Élément neutre", "a + 0 = a", "a × 1 = a"], ["Symétrique", "opposé : a + (−a) = 0", "inverse (a ≠ 0) : a × 1/a = 1"]]) +
        F("Distributivité : a(b + c) = ab + ac"),
        "Commutativité, associativité, neutre, symétrique, distributivité."],
      ["Les identités remarquables", F("(a + b)² = a² + 2ab + b²") + F("(a − b)² = a² − 2ab + b²") + F("(a + b)(a − b) = a² − b²") +
        EX("Factoriser 9x² − 25 = (3x)² − 5² = (3x − 5)(3x + 5).") +
        AT("(a + b)² ≠ a² + b² : il manque le double produit 2ab."),
        "Développer et factoriser avec les identités."],
      ["Fractions et radicaux", UL(["a/b + c/d = (ad + bc)/(bd) ; (a/b) × (c/d) = ac/(bd) ; diviser par c/d, c'est multiplier par d/c ;", "pour a, b ≥ 0 : √(ab) = √a × √b et √(a/b) = √a / √b (b ≠ 0) ;", "mais √(a + b) ≠ √a + √b : √(9 + 16) = √25 = 5, et non 7 ;", "rendre rationnel un dénominateur : 1/√2 = √2/2."]) +
        AS("Pour 1/(√3 − 1), multiplie haut et bas par la quantité conjuguée √3 + 1 : on obtient (√3 + 1)/2."),
        "√(ab) = √a√b, mais √(a + b) ≠ √a + √b."]
    ],
    rev: ["Propriétés de + et × ; distributivité.", "(a ± b)² = a² ± 2ab + b² ; (a + b)(a − b) = a² − b².", "Règles des fractions.", "√(ab) = √a√b ; √(a + b) ≠ √a + √b ; quantité conjuguée."],
    exo: "<p>1. Développe (2x − 3)². 2. Factorise x² − 6x + 9. 3. Simplifie √50 − √18. <em>(4x² − 12x + 9 ; (x − 3)² ; 2√2)</em></p>",
    q: [
      ["(a + b)² est égal à…", "a² + 2ab + b²", "a² + b²", "a² + ab + b²", "Double produit."],
      ["4x² − 9 se factorise en…", "(2x − 3)(2x + 3)", "(2x − 3)²", "(4x − 9)(4x + 9)", "a² − b²."],
      ["√(9 + 16) vaut…", "5", "7", "25", "√25."],
      ["1/√2 s'écrit aussi…", "√2/2", "2/√2²", "√2", "Dénominateur rationnel."]
    ]
  });

  L("2nde-c-maths-valeur-absolue", C, "maths", 4, "Valeurs absolues", {
    acc: "|x| est la distance de x à 0 : toujours positive ou nulle.",
    intro: "La valeur absolue d'un réel mesure sa distance à zéro sur la droite numérique. Elle permet d'exprimer des distances entre nombres et de résoudre des équations et inéquations simples.",
    obj: ["définir la valeur absolue", "interpréter |x − a| comme une distance", "résoudre |x − a| = r et |x − a| ≤ r"],
    sit: "Une machine doit couper des barres de 2 m, avec une tolérance de 5 mm. On veut traduire cette condition par une inégalité.",
    tache: "Écris la condition avec une valeur absolue et donne l'intervalle des longueurs acceptées.",
    p: [
      ["Définition", F("|x| = x si x ≥ 0 ; |x| = −x si x &lt; 0") +
        UL(["|3| = 3 ; |−3| = 3 ; |0| = 0 ;", "|x| ≥ 0 ; |−x| = |x| ; |xy| = |x||y| ;", "√(x²) = |x| ;", "inégalité triangulaire : |x + y| ≤ |x| + |y|."]),
        "|x| = distance de x à 0."],
      ["Distance entre deux réels", "<p>La distance entre a et b est <strong>|a − b|</strong> (= |b − a|).</p>" +
        EX("La distance entre −2 et 5 est |5 − (−2)| = 7."),
        "d(a, b) = |a − b|."],
      ["Équations et inéquations", TB(["Écriture", "Traduction", "Solution (r > 0)"], [["|x − a| = r", "x est à la distance r de a", "x = a − r ou x = a + r"], ["|x − a| ≤ r", "x est à une distance au plus r de a", "x ∈ [a − r ; a + r]"], ["|x − a| ≥ r", "x est à une distance au moins r de a", "x ∈ ]−∞ ; a − r] ∪ [a + r ; +∞["]]) +
        EX("Barres : |L − 2000| ≤ 5 (en mm) ⇔ L ∈ [1995 ; 2005].") +
        AT("|x − a| = r n'a pas de solution si r &lt; 0."),
        "|x − a| ≤ r ⇔ x ∈ [a − r ; a + r]."]
    ],
    rev: ["|x| = x si x ≥ 0, −x sinon.", "√(x²) = |x|.", "Distance : |a − b|.", "|x − a| = r ⇔ x = a ± r ; |x − a| ≤ r ⇔ intervalle centré."],
    exo: "<p>Résous : 1. |x − 3| = 4. 2. |x + 1| ≤ 2. 3. |2x − 1| = 5. <em>(x = −1 ou 7 ; [−3 ; 1] ; x = −2 ou 3)</em></p>",
    q: [
      ["|−7| vaut…", "7", "−7", "0", "Distance à 0."],
      ["√(x²) est égal à…", "|x|", "x", "−x", "Toujours positif."],
      ["|x − 2| ≤ 3 équivaut à x ∈…", "[−1 ; 5]", "[2 ; 3]", "[−3 ; 3]", "Intervalle centré en 2."],
      ["La distance entre −4 et 1 est…", "5", "3", "−5", "|1 − (−4)|."]
    ]
  });

  /* ═══════════ PHYSIQUE ═══════════ */
  L("2nde-c-pc-unites-si", C, "physique", 2, "Unités du système international, notation scientifique et expression d'un résultat", {
    acc: "Une valeur sans unité ne veut rien dire : 3 quoi ? 3 m, 3 s, 3 kg ?",
    intro: "Toute grandeur physique s'exprime par un nombre et une unité. Le Système international (SI) fixe sept unités fondamentales dont dérivent toutes les autres. La notation scientifique et les chiffres significatifs permettent d'écrire correctement un résultat de mesure.",
    obj: ["connaître les unités fondamentales du SI", "écrire un nombre en notation scientifique", "exprimer un résultat avec son incertitude et ses chiffres significatifs"],
    sit: "Dans un compte rendu de TP, un élève écrit : « vitesse = 12,3456789 » sans unité.",
    tache: "Corrige l'écriture du résultat en respectant les règles.",
    p: [
      ["Les unités du SI", TB(["Grandeur", "Unité", "Symbole"], [["Longueur", "mètre", "m"], ["Masse", "kilogramme", "kg"], ["Temps", "seconde", "s"], ["Intensité électrique", "ampère", "A"], ["Température", "kelvin", "K"], ["Quantité de matière", "mole", "mol"], ["Intensité lumineuse", "candela", "cd"]]) +
        "<p>Unités dérivées : vitesse (m/s), force (newton N = kg·m/s²), énergie (joule J), puissance (watt W).</p>",
        "7 unités fondamentales : m, kg, s, A, K, mol, cd."],
      ["La notation scientifique", F("a × 10ⁿ avec 1 ≤ a &lt; 10 et n entier") +
        TB(["Préfixe", "Symbole", "Facteur"], [["giga", "G", "10⁹"], ["méga", "M", "10⁶"], ["kilo", "k", "10³"], ["milli", "m", "10⁻³"], ["micro", "µ", "10⁻⁶"], ["nano", "n", "10⁻⁹"]]) +
        EX("0,00052 m = 5,2 × 10⁻⁴ m ; 384 000 km = 3,84 × 10⁸ m."),
        "a × 10ⁿ, 1 ≤ a < 10."],
      ["Exprimer le résultat", UL(["forme : <strong>G = (valeur ± incertitude) unité</strong>, par exemple L = (12,3 ± 0,1) cm ;", "<strong>chiffres significatifs</strong> : tous les chiffres à partir du premier non nul (0,0450 a 3 chiffres significatifs) ;", "un résultat calculé garde autant de chiffres significatifs que la donnée la moins précise."]) +
        AT("Recopier tous les chiffres de la calculatrice donne une fausse impression de précision."),
        "Valeur ± incertitude + unité ; chiffres significatifs adaptés."]
    ],
    rev: ["Unités SI : m, kg, s, A, K, mol, cd.", "Unités dérivées : N, J, W.", "Notation scientifique et préfixes.", "Résultat : valeur ± incertitude, unité, chiffres significatifs."],
    exo: "<p>Écris en notation scientifique et en unité SI : 2,5 km ; 450 mg ; 0,03 ms. <em>(2,5 × 10³ m ; 4,5 × 10⁻⁴ kg ; 3 × 10⁻⁵ s)</em></p>",
    q: [
      ["L'unité SI de masse est…", "le kilogramme", "le gramme", "la tonne", "kg."],
      ["0,0045 en notation scientifique :", "4,5 × 10⁻³", "45 × 10⁻⁴", "4,5 × 10³", "1 ≤ a < 10."],
      ["Le préfixe « micro » vaut…", "10⁻⁶", "10⁻³", "10⁶", "µ."],
      ["Combien de chiffres significatifs dans 0,0450 ?", "3", "5", "2", "À partir du 4."]
    ]
  });

  L("2nde-c-pc-referentiel", C, "physique", 5, "La relativité du mouvement : référentiel et repère", {
    acc: "Assis dans le car, tu es immobile… et pourtant tu roules à 80 km/h.",
    intro: "Un objet peut être en mouvement par rapport à un corps et immobile par rapport à un autre : le mouvement est relatif. Pour le décrire, on choisit un référentiel, puis on y fixe un repère d'espace et une origine des temps.",
    obj: ["définir le référentiel", "montrer que le mouvement est relatif", "choisir un repère d'espace et de temps"],
    sit: "Dans un car Douala–Yaoundé, ton voisin affirme que tu ne bouges pas ; un passant au bord de la route affirme le contraire.",
    tache: "Montre que les deux ont raison.",
    p: [
      ["Le référentiel", D("Référentiel", "Solide de référence par rapport auquel on étudie le mouvement d'un objet.") +
        TB(["Référentiel", "Utilisé pour"], [["Terrestre", "mouvements à la surface de la Terre (voiture, ballon)"], ["Géocentrique", "mouvement de la Lune, des satellites"], ["Héliocentrique", "mouvement des planètes autour du Soleil"]]),
        "Le référentiel est le corps de référence."],
      ["La relativité du mouvement", "<p>Le passager est <strong>immobile</strong> par rapport au car, mais <strong>en mouvement</strong> par rapport à la route. La trajectoire et la vitesse dépendent du référentiel.</p>" +
        EX("Une valve de roue de vélo décrit un cercle dans le référentiel du vélo, mais une courbe en arches (cycloïde) dans le référentiel terrestre.") +
        AT("Dire qu'un objet « bouge » n'a de sens que si l'on précise par rapport à quoi."),
        "Mouvement, trajectoire et vitesse dépendent du référentiel."],
      ["Le repère d'espace et de temps", UL(["<strong>repère d'espace</strong> : une origine O et des axes (Ox, Oy) liés au référentiel, pour donner la position par des coordonnées ;", "<strong>repère de temps</strong> : une origine des dates (t = 0) et une unité (la seconde) ;", "on distingue la <strong>date</strong> (instant) de la <strong>durée</strong> (intervalle entre deux dates)."]) +
        AS("Choisis l'origine et les axes qui simplifient l'étude : axe dans la direction du mouvement, origine au point de départ."),
        "Repère d'espace + repère de temps."]
    ],
    rev: ["Référentiel : corps de référence.", "Terrestre, géocentrique, héliocentrique.", "Le mouvement est relatif.", "Repère d'espace (O, axes) et de temps (origine, unité) ; date ≠ durée."],
    exo: "<p>Un élève lâche une bille dans un train qui roule à vitesse constante. Décris la trajectoire de la bille dans le référentiel du train puis dans le référentiel terrestre.</p>",
    q: [
      ["Le référentiel est…", "un corps de référence pour étudier un mouvement", "une unité de mesure", "une force", "Solide de référence."],
      ["Pour étudier le mouvement des planètes, on choisit le référentiel…", "héliocentrique", "terrestre", "du car", "Centre du Soleil."],
      ["Un passager assis est immobile par rapport…", "au car", "à la route", "au Soleil", "Relativité."],
      ["L'intervalle entre deux dates est…", "une durée", "une date", "une position", "Durée = t₂ − t₁."]
    ]
  });

  /* ═══════════ CHIMIE ═══════════ */
  L("2nde-c-ch-noyau-isotopes", C, "chimie", 3, "Représentation symbolique d'un noyau atomique, isotopes", {
    acc: "ᴬ_Z X : deux nombres suffisent pour décrire un noyau.",
    intro: "Le noyau de l'atome est formé de nucléons : protons et neutrons. On le représente par un symbole qui indique le nombre de protons (numéro atomique Z) et le nombre total de nucléons (nombre de masse A). Des atomes d'un même élément peuvent avoir des nombres de neutrons différents : ce sont des isotopes.",
    obj: ["écrire et lire la représentation symbolique d'un noyau", "calculer le nombre de protons, de neutrons et d'électrons", "définir les isotopes"],
    sit: "Dans un article sur la datation au carbone 14, tu lis « ¹⁴C » et « ¹²C ».",
    tache: "Explique ce que représentent ces écritures et ce qui différencie ces deux atomes.",
    p: [
      ["La représentation symbolique", "<p>On note <strong>ᴬ_Z X</strong> : X symbole de l'élément, Z numéro atomique (en bas), A nombre de masse (en haut).</p>" +
        TB(["Grandeur", "Signification"], [["Z", "nombre de protons (et d'électrons dans l'atome neutre)"], ["A", "nombre de nucléons (protons + neutrons)"], ["N = A − Z", "nombre de neutrons"]]) +
        EX("²³_11 Na : 11 protons, 11 électrons, 23 − 11 = 12 neutrons."),
        "Z protons ; A nucléons ; N = A − Z."],
      ["La masse de l'atome", UL(["masse d'un nucléon ≈ 1,67 × 10⁻²⁷ kg ;", "masse d'un électron ≈ 9,1 × 10⁻³¹ kg, environ 1 800 fois plus faible ;", "la masse de l'atome est donc concentrée dans le noyau : m ≈ A × 1,67 × 10⁻²⁷ kg."]),
        "La masse est concentrée dans le noyau."],
      ["Les isotopes", D("Isotopes", "Atomes de même numéro atomique Z (même élément) mais de nombres de masse A différents (nombres de neutrons différents).") +
        TB(["Isotope", "Protons", "Neutrons"], [["¹²_6 C", "6", "6"], ["¹³_6 C", "6", "7"], ["¹⁴_6 C", "6", "8"]]) +
        SV("Le carbone 14, radioactif, permet de dater des restes d'êtres vivants jusqu'à environ 50 000 ans.") +
        AT("Des isotopes ont les mêmes propriétés chimiques, car ils ont le même nombre d'électrons."),
        "Même Z, A différent."]
    ],
    rev: ["ᴬ_Z X : Z protons, A nucléons, N = A − Z neutrons.", "Atome neutre : Z électrons.", "Masse concentrée dans le noyau.", "Isotopes : même Z, A différent ; mêmes propriétés chimiques."],
    exo: "<p>Donne la composition de ³⁵_17 Cl et ³⁷_17 Cl. Sont-ils isotopes ? <em>(17 p, 18 n, 17 e ; 17 p, 20 n, 17 e ; oui)</em></p>",
    q: [
      ["Dans ᴬ_Z X, Z représente…", "le nombre de protons", "le nombre de nucléons", "le nombre de neutrons", "Numéro atomique."],
      ["Le nombre de neutrons de ²⁷_13 Al est…", "14", "13", "27", "27 − 13."],
      ["Deux isotopes ont…", "le même Z et des A différents", "le même A et des Z différents", "des Z et A identiques", "Définition."],
      ["La masse de l'atome est surtout due…", "au noyau", "aux électrons", "au vide", "Nucléons lourds."]
    ]
  });

  L("2nde-c-ch-lewis", C, "chimie", 4, "Répartition des électrons autour du noyau ; structure de Lewis", {
    acc: "K, L, M : les électrons se rangent par couches, et la dernière décide de la chimie.",
    intro: "Les électrons d'un atome se répartissent sur des couches électroniques notées K, L, M, chacune pouvant contenir un nombre limité d'électrons. Les électrons de la couche externe, ou électrons de valence, déterminent les propriétés chimiques et se représentent par la structure de Lewis.",
    obj: ["écrire la structure électronique des atomes de Z ≤ 18", "identifier les électrons de valence", "représenter un atome selon Lewis"],
    sit: "Ton professeur demande pourquoi l'hélium, le néon et l'argon ne réagissent presque pas.",
    tache: "Explique-le à partir de leur structure électronique.",
    p: [
      ["Les couches électroniques", TB(["Couche", "Nombre maximal d'électrons"], [["K (n = 1)", "2"], ["L (n = 2)", "8"], ["M (n = 3)", "18 (8 pour Z ≤ 18)"]]) +
        "<p>On remplit d'abord K, puis L, puis M.</p>" +
        EX("₁₁Na : K² L⁸ M¹ ; ₈O : K² L⁶ ; ₁₇Cl : K² L⁸ M⁷."),
        "Remplir K (2), puis L (8), puis M."],
      ["Électrons de valence", UL(["ce sont les électrons de la <strong>dernière couche occupée</strong> (couche externe) ;", "Na a 1 électron de valence, O en a 6, Cl en a 7 ;", "les gaz nobles (He : K² ; Ne : K² L⁸ ; Ar : K² L⁸ M⁸) ont une couche externe saturée : ils sont très stables."]) +
        AS("Règles du duet et de l'octet : les atomes tendent à acquérir 2 électrons (pour H, Li…) ou 8 électrons sur leur couche externe, comme le gaz noble le plus proche."),
        "Couche externe saturée = stabilité."],
      ["La structure de Lewis", "<p>On écrit le symbole de l'élément entouré de ses électrons de valence : un <strong>point</strong> pour un électron célibataire, un <strong>tiret</strong> pour un doublet (paire d'électrons).</p>" +
        TB(["Atome", "Électrons de valence", "Lewis (description)"], [["H", "1", "H et un point"], ["C", "4", "C et quatre points (4 électrons célibataires)"], ["N", "5", "N, un doublet et trois points"], ["O", "6", "O, deux doublets et deux points"], ["Cl", "7", "Cl, trois doublets et un point"]]) +
        AT("Au-delà de 4 électrons de valence, on commence à former des doublets."),
        "Point = électron célibataire ; tiret = doublet."]
    ],
    rev: ["Couches K (2), L (8), M (8 pour Z ≤ 18).", "Électrons de valence = couche externe.", "Gaz nobles stables ; règles du duet et de l'octet.", "Lewis : points (célibataires) et tirets (doublets)."],
    exo: "<p>Écris la structure électronique et le nombre d'électrons de valence de ₆C, ₁₂Mg et ₁₆S. <em>(K² L⁴ : 4 ; K² L⁸ M² : 2 ; K² L⁸ M⁶ : 6)</em></p>",
    q: [
      ["La couche K contient au maximum…", "2 électrons", "8 électrons", "18 électrons", "n = 1."],
      ["La structure électronique de ₁₁Na est…", "K² L⁸ M¹", "K² L⁹", "K¹ L⁸ M²", "Remplissage ordonné."],
      ["Le chlore (Z = 17) a … électrons de valence.", "7", "17", "8", "M⁷."],
      ["Les gaz nobles sont stables car…", "leur couche externe est saturée", "ils n'ont pas d'électrons", "ils sont lourds", "Octet ou duet."]
    ]
  });

  /* ═══════════ SVT ═══════════ */
  L("2nde-c-svt-plantes-performantes", C, "svt", 3, "Les plantes performantes et le devenir des produits de la photosynthèse", {
    acc: "Du glucose fabriqué dans la feuille à l'amidon du manioc et à l'huile de la noix de palme.",
    intro: "Les produits de la photosynthèse sont transportés, transformés et stockés dans différents organes de la plante. Certaines plantes, dites performantes, produisent beaucoup de matière, grâce à leurs caractéristiques ou à la sélection par l'Homme.",
    obj: ["suivre le devenir des produits de la photosynthèse", "identifier les organes de réserve", "expliquer ce qu'est une plante performante"],
    sit: "Un agronome affirme qu'une variété améliorée de manioc produit deux fois plus de tubercules que la variété locale.",
    tache: "Explique d'où vient la matière des tubercules et ce qui rend cette variété performante.",
    p: [
      ["Le devenir des produits", UL(["le <strong>glucose</strong> produit dans les feuilles est transformé en <strong>saccharose</strong>, transporté par la sève élaborée (phloème) ;", "il sert à la <strong>respiration</strong> (énergie) et à la <strong>croissance</strong> (cellulose des parois, protéines avec l'azote absorbé) ;", "l'excédent est <strong>mis en réserve</strong> sous forme d'amidon, de lipides ou de protéines."]),
        "Glucose → saccharose → énergie, croissance, réserves."],
      ["Les organes de réserve", TB(["Organe", "Réserve", "Exemples"], [["Racine tubérisée", "amidon", "manioc, patate douce"], ["Tubercule (tige)", "amidon", "pomme de terre, igname"], ["Graine", "amidon, lipides, protéines", "maïs, arachide, haricot"], ["Fruit", "sucres, lipides", "banane, noix de palme, avocat"], ["Tige", "saccharose", "canne à sucre"]]),
        "Racines, tubercules, graines, fruits, tiges."],
      ["Les plantes performantes", D("Plante performante", "Plante qui produit une grande quantité de matière organique utile par unité de surface et de temps.") +
        UL(["caractéristiques : grande surface foliaire, photosynthèse efficace (plantes dites C4 comme le maïs et la canne à sucre), bonne résistance aux maladies et à la sécheresse ;", "amélioration par l'Homme : sélection des meilleurs pieds, hybridation, boutures saines, techniques agricoles (engrais, irrigation)."]) +
        SV("Des instituts de recherche agricole au Cameroun développent des variétés améliorées de manioc, de maïs et de cacao."),
        "Productivité : caractéristiques + sélection + techniques."]
    ],
    rev: ["Glucose → saccharose transporté par le phloème.", "Utilisations : respiration, croissance, réserves.", "Organes de réserve : racines, tubercules, graines, fruits.", "Plante performante : forte production ; sélection et techniques agricoles."],
    exo: "<p>Pour trois plantes cultivées dans ta région, indique l'organe de réserve consommé et la nature de la réserve.</p>",
    q: [
      ["Les sucres circulent dans la plante sous forme de…", "saccharose", "amidon", "cellulose", "Sève élaborée."],
      ["Le manioc stocke ses réserves dans…", "sa racine tubérisée", "ses feuilles", "ses fleurs", "Racine riche en amidon."],
      ["La noix de palme est riche en…", "lipides", "protéines uniquement", "eau uniquement", "Huile de palme."],
      ["Une plante performante est une plante qui…", "produit beaucoup de matière utile", "pousse sans eau", "ne fleurit jamais", "Productivité."]
    ]
  });

  L("2nde-c-svt-insectes-sociaux", C, "svt", 4, "Les sociétés d'insectes et les insectes alimentaires", {
    acc: "Reine, ouvrières, soldats : une société organisée… et une source de protéines.",
    intro: "Les fourmis, les termites et les abeilles vivent en sociétés très organisées où chaque individu a un rôle. Certains insectes, comme les termites ailés ou les larves de charançon du palmier (vers blancs), sont aussi consommés et peuvent être élevés.",
    obj: ["décrire l'organisation d'une société d'insectes", "expliquer la division du travail", "présenter l'intérêt alimentaire et l'élevage d'insectes"],
    sit: "Au marché, tu vois vendre des vers blancs du palmier et des termites ailés. Un camarade trouve cela dégoûtant.",
    tache: "Explique l'intérêt nutritionnel de ces insectes et comment on peut les élever.",
    p: [
      ["L'organisation sociale", TB(["Société", "Castes", "Rôles"], [["Abeilles", "reine, ouvrières, faux bourdons", "reine pond ; ouvrières nourrissent, construisent, butinent, défendent ; mâles fécondent"], ["Termites", "roi, reine, ouvriers, soldats, sexués ailés", "reine pond ; ouvriers construisent la termitière et cultivent des champignons ; soldats défendent"], ["Fourmis", "reine, ouvrières, soldats, mâles", "division du travail selon la taille et l'âge"]]),
        "Castes et division du travail."],
      ["Communication et cohésion", UL(["<strong>phéromones</strong> : substances chimiques qui signalent un danger, une piste, la présence de la reine ;", "<strong>danse des abeilles</strong> : indique la direction et la distance d'une source de nourriture ;", "<strong>trophallaxie</strong> : échange de nourriture de bouche à bouche."]),
        "Phéromones, danse, trophallaxie."],
      ["Les insectes alimentaires", UL(["riches en <strong>protéines</strong> (souvent plus de 40 % de la matière sèche), en lipides, en fer et en zinc ;", "exemples : termites ailés, larves de charançon du palmier (<em>Rhynchophorus</em>), chenilles, criquets ;", "élevage des vers blancs : troncs de palmier ou bacs de stipe broyé, où les charançons pondent ; récolte des larves après quelques semaines."]) +
        AT("Il faut consommer des insectes propres, bien cuits, et éviter ceux traités aux insecticides.") +
        SV("La FAO encourage la consommation d'insectes comme source de protéines durable, qui demande peu de terre et d'eau."),
        "Source de protéines ; élevage possible."]
    ],
    rev: ["Sociétés d'abeilles, de termites, de fourmis.", "Castes et division du travail.", "Communication : phéromones, danse, trophallaxie.", "Insectes alimentaires : riches en protéines ; élevage des vers blancs du palmier."],
    exo: "<p>Compare dans un tableau les rôles de la reine, des ouvrières et des soldats chez les termites.</p>",
    q: [
      ["Chez les abeilles, la reine…", "pond les œufs", "butine les fleurs", "défend la ruche seule", "Reproduction."],
      ["Les phéromones sont…", "des substances chimiques de communication", "des aliments", "des ailes", "Signaux chimiques."],
      ["Les vers blancs du palmier sont des larves de…", "charançon", "papillon", "abeille", "Rhynchophorus."],
      ["Les insectes alimentaires sont riches en…", "protéines", "vitamine C uniquement", "fibres uniquement", "Plus de 40 %."]
    ]
  });

  L("2nde-c-svt-plan-organisation", C, "svt", 6, "Le plan d'organisation des vertébrés et l'anatomie comparée", {
    acc: "Poisson, grenouille, lézard, oiseau, homme : un même plan d'organisation.",
    intro: "Malgré leur grande diversité, tous les vertébrés partagent un même plan d'organisation : une même disposition des organes. L'anatomie comparée, qui compare les structures des êtres vivants, met en évidence ce plan commun.",
    obj: ["définir la notion de plan d'organisation", "décrire le plan d'organisation des vertébrés", "pratiquer l'anatomie comparée"],
    sit: "En disséquant un poisson et en observant le squelette d'un poulet, tu remarques des ressemblances.",
    tache: "Montre que ces animaux ont le même plan d'organisation.",
    p: [
      ["Plan d'organisation", D("Plan d'organisation", "Disposition générale des organes, commune à tous les membres d'un groupe d'êtres vivants.") + D("Anatomie comparée", "Étude des ressemblances et des différences entre les structures de différents êtres vivants."),
        "Même disposition des organes."],
      ["Le plan des vertébrés", UL(["une <strong>colonne vertébrale</strong> (squelette interne osseux ou cartilagineux) ;", "une <strong>symétrie bilatérale</strong> ;", "un axe <strong>tête-queue</strong> et une face dorsale / ventrale ;", "le <strong>système nerveux</strong> (encéphale et moelle épinière) en position <strong>dorsale</strong>, protégé par le crâne et les vertèbres ;", "le <strong>tube digestif</strong> en position <strong>ventrale</strong> ;", "le <strong>cœur</strong> en position ventrale ;", "en général <strong>quatre membres</strong> (nageoires paires chez les poissons)."]),
        "Système nerveux dorsal, tube digestif et cœur ventraux."],
      ["Comparer", TB(["Classe", "Membres", "Respiration", "Tégument"], [["Poissons", "nageoires", "branchies", "écailles"], ["Amphibiens", "4 pattes", "poumons, peau (branchies chez la larve)", "peau nue humide"], ["Reptiles", "4 pattes (ou absents)", "poumons", "écailles"], ["Oiseaux", "2 ailes, 2 pattes", "poumons", "plumes"], ["Mammifères", "4 membres", "poumons", "poils"]]) +
        AS("Les différences (nageoire, aile, bras) sont des variations d'un même modèle : on dit que ces membres sont homologues.") +
        AT("Le plan d'organisation commun est un argument en faveur d'une origine commune des vertébrés."),
        "Diversité dans l'unité."]
    ],
    rev: ["Plan d'organisation : disposition commune des organes.", "Vertébrés : colonne vertébrale, symétrie bilatérale.", "Système nerveux dorsal ; tube digestif et cœur ventraux.", "Anatomie comparée : membres homologues, origine commune."],
    exo: "<p>Fais un schéma simplifié d'une coupe transversale de vertébré montrant la position du système nerveux, de la colonne vertébrale et du tube digestif.</p>",
    q: [
      ["Chez les vertébrés, le système nerveux est en position…", "dorsale", "ventrale", "latérale", "Protégé par les vertèbres."],
      ["Le tube digestif des vertébrés est en position…", "ventrale", "dorsale", "externe", "Face ventrale."],
      ["Les vertébrés ont une symétrie…", "bilatérale", "radiaire", "absente", "Droite-gauche."],
      ["L'anatomie comparée étudie…", "les ressemblances et différences entre structures", "les étoiles", "les roches", "Comparer les organismes."]
    ]
  });
})();
