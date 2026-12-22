/* Leçons APPROFONDIES — lot 3b (22/12/2026) : 5e ECM r4 ; 6e Cultures nationales r1, r2, r3.
   Remplacent les versions courtes de 65-inter-6e.js et 66-inter-5e-*.js. Outils : 70-approf-00-outils.js.
   Pluviométries : ordres de grandeur arrondis, signalés comme tels. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function bonhomme(x, z, coul, t) { t = t || 1; return [{ f: "cylindre", c: [x, 0, z], r: 7 * t, r2: 5 * t, h: 24 * t, n: 12, coul: coul }, { f: "sphere", c: [x, 31 * t, z], r: 7 * t, coul: "#8D5524" }]; }
  function caseRonde(x, z, r, h, toit, coul) { return [{ f: "cylindre", c: [x, 0, z], r: r, h: h, n: 16, coul: coul || "#D7CCC8" }, { f: "cone", c: [x, h, z], r: r * 1.25, h: toit, coul: "#A1887F" }]; }
  var AIRES = [["Fang-Beti", "Centre, Sud, Est", K.VERT], ["Grassfield", "Ouest, Nord-Ouest", K.VIOLET], ["Sawa", "Littoral, Sud-Ouest", K.BLEU], ["Soudano-sahélienne", "Adamaoua, Nord, Extrême-Nord", K.ORANGE]];

  /* ═══════════ 5e ECM r4 — LA PROTECTION DES MINORITÉS ═══════════ */
  function rampe3D() {
    var i, o = [sol(460, 220), { f: "boite", c: [160, 25.5, 30], d: [120, 51, 140], coul: "#B0BEC5", dessus: "#CFD8DC" }];
    for (i = 0; i < 3; i++) o.push({ f: "boite", c: [88 - i * 8, 8.5 * (3 - i), 80], d: [8, 17 * (3 - i), 40], coul: K.ROUGE, dessus: "#EF9A9A" });
    for (i = 0; i < 12; i++) o.push({ f: "boite", c: [88 - 8 - i * 15, (51 - i * 4.25) / 2, -10], d: [15, 51 - i * 4.25, 50], coul: K.VERT, dessus: "#A5D6A7", ec: [0, 30, 0] });
    return o;
  }
  A.poser("5e-ecm-minorites", {
    c: "5e", m: "ecm", rang: 4, titre: "La protection des minorités", duree: 40,
    accroche: "Mengue, élève baka, vient d'arriver au collège de Lomié. Le premier jour, des camarades se moquent de sa langue. Le lendemain, Paul, en fauteuil roulant, ne peut pas monter les trois marches de la nouvelle salle informatique.",
    intro: "La première semaine de Mengue et de Paul au collège de Lomié, et le projet de rampe proposé par le club ECM, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["définir une minorité", "citer des minorités au Cameroun", "connaître ce que dit la loi pour leur protection", "proposer des gestes et des aménagements concrets, et calculer une rampe d'accès"],
    enquete: {
      titre: "La première semaine de Mengue et de Paul",
      svg: A.svg(640, 200, "Une cour de collège : une élève entourée de camarades moqueurs, et un élève en fauteuil roulant devant trois marches",
        rect(0, 0, 640, 200, "#F5F7FB") + rect(0, 160, 640, 40, "#D7CCC8") +
        "<circle cx='150' cy='112' r='10' fill='#8D5524'/><rect x='142' y='122' width='16' height='34' fill='" + K.VIOLET + "' rx='4'/>" +
        [90, 210, 120, 185].map(function (x, i) { return "<circle cx='" + x + "' cy='" + (100 + (i % 2) * 6) + "' r='10' fill='#8D5524'/><rect x='" + (x - 8) + "' y='" + (110 + (i % 2) * 6) + "' width='16' height='40' fill='" + K.GRIS + "' rx='4'/>"; }).join("") +
        txt(150, 70, "« Elle parle bizarre ! »", { s: 11.5, c: K.ROUGE }) +
        rect(440, 109, 160, 51, "#B0BEC5") + rect(400, 143, 40, 17, K.ROUGE) + rect(410, 126, 30, 17, K.ROUGE) + rect(420, 109, 20, 17, K.ROUGE) +
        "<circle cx='360' cy='146' r='14' fill='none' stroke='#37474F' stroke-width='4'/><rect x='348' y='112' width='20' height='22' fill='" + K.BLEU + "' rx='3'/><circle cx='358' cy='102' r='9' fill='#8D5524'/>" +
        txt(520, 96, "salle informatique", { s: 11.5 }) + txt(400, 186, "3 marches de 17 cm", { s: 11.5, c: K.ROUGE })),
      legende: "Deux obstacles dans le même collège : des moqueries et des marches.",
      contexte: "<p>Au collège de Lomié, dans l'Est, Mengue, élève <strong>baka</strong>, arrive en 5e. Certains se moquent de sa langue et de sa petite taille. Paul, qui se déplace en <strong>fauteuil roulant</strong>, ne peut pas entrer dans la nouvelle salle informatique : trois marches de 17 cm. Un élève dit : « Ils n'ont qu'à aller dans une école à part. » Un autre : « Il faut être gentil avec eux, c'est tout. » Le club ECM, lui, prépare un projet.</p>",
      documents: [{ t: "Le préambule de la Constitution du Cameroun", html: "<p>« L'État assure la protection des minorités et préserve les droits des populations autochtones conformément à la loi. »</p>" },
        { t: "La norme d'accessibilité retenue par le club", html: "<p>Une rampe pour fauteuil roulant ne doit pas dépasser une pente de <strong>1 pour 12</strong> : pour 1 cm de hauteur, 12 cm de longueur.</p>" }],
      question: "Pourquoi Mengue et Paul doivent-ils être protégés, et comment le faire concrètement ?",
      tache: "Définis une minorité, dis ce que prévoit la loi, puis propose des gestes et calcule la rampe d'accès.",
      hypotheses: ["Un élève : les minorités doivent être mises à part, dans des écoles et des lieux séparés.", "Un autre : il suffit d'être gentil ; la loi et les aménagements ne servent à rien.", "Le club ECM : les minorités ont les mêmes droits que tous ; la loi les protège, et il faut à la fois changer les comportements et aménager les lieux."]
    },
    parties: [
      { t: "Qu'est-ce qu'une minorité ?",
        html: def("Minorité", "Groupe de personnes moins nombreux que le reste de la population, qui se distingue par sa langue, sa culture, son mode de vie ou sa situation, et qui risque d'être <strong>marginalisé</strong> (mis à l'écart).") +
          tableau(["Minorité", "Au Cameroun"], [["populations autochtones", "Baka, Bagyeli, Bakola, Bedzang (dits « Pygmées »), dans la forêt du Sud et de l'Est"], ["éleveurs nomades", "Mbororo, éleveurs peuls"], ["personnes vivant avec un handicap", "handicap moteur, visuel, auditif, mental"], ["personnes vulnérables", "personnes âgées isolées, orphelins"]]) +
          formule("Minorité ≠ moins de droits · mêmes droits que tous, besoin de protection en plus") +
          attention("Les mots « nain », « sauvage » ou « handicapé » employés comme insultes sont des <strong>atteintes à la dignité</strong>."),
        planches: [A.pl2("Ce qui met à l'écart", "Une minorité risque l'exclusion par les moqueries, par l'éloignement des services, ou par des obstacles matériels.", 640, 200, "Trois obstacles qui séparent une personne du groupe : moqueries, distance, marches",
          (function () {
            var s = "", O = [["moqueries, préjugés", "Mengue", K.ROUGE], ["éloignement", "écoles et soins loin", K.ORANGE], ["obstacles matériels", "Paul et les marches", K.VIOLET]];
            O.forEach(function (o, i) { var x = 30 + i * 205; s += rect(x, 40, 180, 110, "#fff", { rx: 12, st: o[2] }) + txt(x + 90, 76, o[0], { s: 12.5, c: o[2], w: 500 }) + txt(x + 90, 110, o[1], { s: 12 }); });
            return s + txt(320, 180, "trois formes d'exclusion à combattre", { s: 12.5, c: K.NUIT });
          })())],
        fil: { html: "<p>Mengue et Paul sont des élèves comme les autres : la langue de l'une et le fauteuil de l'autre ne leur retirent aucun droit. Les mettre à part, ce serait aggraver leur exclusion, pas les protéger.</p>", verdicts: [[0, "rejetee", "Séparer les minorités aggrave leur exclusion ; elles ont les mêmes droits que tous."]] },
        retenir: "Une minorité n'a pas moins de droits que la majorité." },
      { t: "Ce que dit la loi",
        html: "<p>Le préambule de la Constitution affirme : « l'État assure la protection des minorités et préserve les droits des populations autochtones conformément à la loi ».</p>" +
          tableau(["Mesure", "Pour qui ?"], [["programmes de scolarisation", "enfants baka et mbororo"], ["accès facilité à certains soins et documents (acte de naissance)", "populations autochtones, personnes vulnérables"], ["loi de 2010 sur la protection et la promotion des personnes handicapées", "personnes vivant avec un handicap"], ["Journée internationale des peuples autochtones (9 août)", "faire connaître et respecter leurs cultures"]]) +
          methode("Défendre un droit", ["identifier le droit en jeu (aller à l'école, entrer dans une salle) ;", "retrouver le texte qui le protège (Constitution, loi de 2010) ;", "proposer une mesure concrète au responsable (chef d'établissement)."]) +
          ex("Le cas de Paul", "Le droit en jeu : suivre les cours d'informatique comme ses camarades. Le texte : la loi de 2010. La mesure : une rampe d'accès."),
        planches: [A.pl2("De la loi au geste", "La Constitution fixe le principe, la loi précise, l'établissement et les élèves agissent.", 640, 200, "Quatre marches : Constitution, loi, établissement, élèves",
          (function () {
            var s = "", N = [["Constitution", "protège les minorités", K.NUIT], ["loi de 2010", "personnes handicapées", K.BLEU], ["établissement", "rampe, classes inclusives", K.VERT], ["élèves", "respect, entraide", K.OR]];
            N.forEach(function (n, i) { var x = 30 + i * 150, y = 140 - i * 30; s += rect(x, y, 140, 190 - y, n[2], { rx: 6 }) + txt(x + 70, y + 24, n[0], { s: 12.5, c: "#fff" }) + txt(x + 70, y + 44, n[1], { s: 10.5, c: "#fff", w: 500 }); });
            return s;
          })())],
        fil: { html: "<p>La loi ne se contente pas de demander d'« être gentil » : la Constitution et la loi de 2010 obligent à protéger les minorités et à rendre les lieux accessibles. Les bons sentiments ne suffisent pas à faire monter trois marches à un fauteuil.</p>", verdicts: [[1, "rejetee", "La loi impose la protection et l'accessibilité ; la gentillesse seule ne lève pas les obstacles."]] },
        retenir: "La Constitution et la loi protègent les minorités." },
      { t: "Agir : gestes et aménagements",
        html: tableau(["Pour Mengue", "Pour Paul"], [["refuser et faire cesser les moqueries", "construire une rampe d'accès"], ["l'inclure dans les jeux et les groupes de travail", "réserver une place accessible dans la salle"], ["s'intéresser à sa langue et à sa culture", "l'aider sans décider à sa place"]]) +
          formule("Rampe à 1 pour 12 : longueur = hauteur × 12") +
          ex("La rampe de la salle informatique", "Hauteur à franchir : 3 × 17 = <strong>51 cm</strong>. Longueur de rampe : 51 × 12 = <strong>612 cm</strong>, soit environ <strong>6,1 m</strong>. Pente : 51 ÷ 612 ≈ 0,083, soit environ <strong>8 %</strong>.") +
          methode("Calculer une rampe", ["mesurer la hauteur totale (nombre de marches × hauteur d'une marche) ;", "multiplier par 12 pour avoir la longueur ;", "vérifier la place disponible devant la porte."]) +
          astuce("Aider sans humilier : <strong>demander</strong> « Veux-tu de l'aide ? » avant d'agir."),
        planches: [A.pl3("Les marches et la rampe", "Fais tourner la maquette, puis soulève la rampe : trois marches rouges de 17 cm (51 cm en tout), et une rampe verte douze fois plus longue que haute (environ 6,1 m).",
          { h: 300, rx: -24, ry: 34, echelle: 0.85, dy: 30, alt: "Un bâtiment avec trois marches rouges et une longue rampe verte en pente douce", eclate: "Soulever la rampe", objets: rampe3D(),
            etiquettes: [{ p: [160, 60, 30], t: "salle informatique", cote: "d" }, { p: [72, 40, 80], t: "3 marches de 17 cm = 51 cm", cote: "d" }, { p: [-60, 30, -10], t: "rampe : 51 × 12 = 612 cm", cote: "g", ec: [0, 30, 0] }] })],
        fil: { html: "<p>Le club ECM avait raison : il faut à la fois changer les comportements (faire cesser les moqueries, inclure Mengue) et aménager les lieux (une rampe d'environ 6,1 m pour Paul). C'est ainsi que les minorités jouissent des mêmes droits que les autres.</p>", verdicts: [[2, "validee", "Mêmes droits, protection par la loi, gestes et aménagements : 51 × 12 = 612 cm de rampe."]] },
        retenir: "Respecter la dignité de tous et rendre les lieux accessibles." }
    ],
    denouement: {
      titre: "Une semaine qui finit mieux",
      etapes: ["Mengue et Paul ont les mêmes droits ; les séparer aggraverait leur exclusion (indice 1).", "La Constitution et la loi de 2010 imposent leur protection (indice 2).", "Gestes d'inclusion et rampe de 612 cm (indice 3)."],
      formules: [F("Hauteur à franchir", "3 × 17 cm", "51 cm"), F("Longueur de la rampe", "51 × 12", "612 cm ≈ 6,1 m"), F("Pente", "51 ÷ 612", "≈ 8 %"), F("Principe", "minorité = mêmes droits + protection", "Constitution")],
      reponse: "<p>Une <strong>minorité</strong> est un groupe moins nombreux ou plus fragile, qui risque d'être mis à l'écart : populations autochtones (Baka, Bagyeli…), Mbororo, personnes vivant avec un handicap. Elle a <strong>les mêmes droits</strong> que tous : on ne la met pas à part. La <strong>Constitution</strong> oblige l'État à la protéger, et la <strong>loi de 2010</strong> protège les personnes handicapées. Concrètement, la classe doit faire cesser les moqueries contre Mengue et l'inclure dans les groupes ; l'établissement doit construire une rampe pour Paul : 3 × 17 = 51 cm de hauteur, donc <strong>51 × 12 = 612 cm</strong> de rampe, environ 6,1 m.</p>",
      transfert: "<p>L'entrée de la bibliothèque a 2 marches de 15 cm. Calcule la longueur de rampe nécessaire à 1 pour 12, puis propose deux gestes pour accueillir un nouvel élève mbororo. <em>(30 × 12 = 360 cm = 3,6 m ; ex. : l'inclure dans un groupe, s'intéresser à sa culture d'éleveurs.)</em></p>"
    },
    apc: { situation: "Une élève baka subit des moqueries et un élève en fauteuil roulant ne peut pas entrer dans une salle.", tache: "Explique pourquoi ils doivent être protégés et propose des gestes et un aménagement chiffré." },
    revision: ["Minorité : groupe moins nombreux ou fragile, risque d'exclusion.", "Au Cameroun : Baka, Bagyeli, Bakola, Bedzang, Mbororo, personnes handicapées.", "La Constitution protège les minorités ; loi de 2010 pour les personnes handicapées.", "Rampe à 1 pour 12 : longueur = hauteur × 12.", "Refuser les moqueries, inclure, aider sans humilier."],
    exo: "<p>Explique pourquoi les moqueries contre Mengue sont injustes et propose trois gestes pour l'aider à s'intégrer. <em>(Elle a les mêmes droits et la même dignité ; ex. : faire cesser les moqueries, l'inclure dans un groupe, apprendre quelques mots de sa langue.)</em></p>",
    quiz: A.qcm([
      ["Une minorité est :", "un groupe moins nombreux ou fragile, risquant l'exclusion", "un groupe sans droits", "la majorité", "Définition."],
      ["Les Baka et les Bagyeli sont :", "des populations autochtones", "des éleveurs nomades du Nord", "des Sawa", "Forêt du Sud et de l'Est."],
      ["Les Mbororo sont :", "des éleveurs peuls nomades", "des pêcheurs de la côte", "des Beti", "Minorité."],
      ["Le texte qui protège les minorités :", "le préambule de la Constitution", "le règlement d'un match", "un journal", "Constitution."],
      ["La loi de 2010 protège :", "les personnes handicapées", "les commerçants", "les automobilistes", "Handicap."],
      ["3 marches de 17 cm font une hauteur de :", "51 cm", "20 cm", "17 cm", "3 × 17."],
      ["À 1 pour 12, une hauteur de 51 cm demande une rampe de :", "612 cm", "63 cm", "51 cm", "51 × 12."],
      ["Mettre les minorités à part :", "aggrave leur exclusion", "les protège", "est prévu par la loi", "Inclusion."],
      ["Avant d'aider une personne handicapée, on :", "lui demande si elle veut de l'aide", "décide à sa place", "l'ignore", "Aider sans humilier."],
      ["La Journée internationale des peuples autochtones a lieu le :", "9 août", "20 mai", "1er mai", "Date."]
    ])
  });

  /* ═══════════ 6e CULTURES r1 — LES CONCEPTS DE LA DIVERSITÉ CULTURELLE ═══════════ */
  var CLASSE = [14, 12, 8, 6];
  A.poser("6e-cultures-concepts", {
    c: "6e", m: "cultures", rang: 1, titre: "Les concepts liés à la diversité culturelle camerounaise", duree: 40,
    accroche: "Pour la journée culturelle, Kevin, né à Douala, annonce : « Moi, je n'ai pas de culture : je suis né en ville, je ne connais pas le village. »",
    intro: "La préparation de la journée culturelle de la 6e C du lycée bilingue de Bonabéri, et la question de Kevin, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["définir culture, tradition, coutume et patrimoine", "expliquer la diversité culturelle", "définir une aire culturelle et citer les quatre aires du Cameroun", "exploiter un relevé de classe (pourcentages)"],
    enquete: {
      titre: "« Je n'ai pas de culture »",
      svg: A.svg(640, 200, "Une table de journée culturelle avec des plats, des tissus et un tambour, et un élève qui hésite",
        rect(0, 0, 640, 200, "#FFF8E1") + rect(60, 120, 520, 14, "#8D6E63") + rect(80, 134, 10, 50, "#6D4C41") + rect(550, 134, 10, 50, "#6D4C41") +
        "<ellipse cx='140' cy='112' rx='34' ry='10' fill='#2E7D32'/><ellipse cx='240' cy='112' rx='34' ry='10' fill='#F9A825'/>" + rect(300, 74, 60, 46, K.VIOLET, { rx: 4 }) + rect(390, 70, 36, 50, "#8D6E63", { rx: 6 }) + "<ellipse cx='408' cy='70' rx='18' ry='6' fill='#D7CCC8'/>" +
        "<circle cx='500' cy='62' r='12' fill='#8D5524'/><rect x='490' y='74' width='20' height='44' fill='" + K.BLEU + "' rx='5'/>" + txt(500, 40, "« pas de culture ? »", { s: 11.5, c: K.ROUGE }) +
        txt(140, 160, "ndolè", { s: 11 }) + txt(240, 160, "couscous de mil", { s: 11 }) + txt(330, 160, "toghu", { s: 11 }) + txt(408, 160, "tam-tam", { s: 11 })),
      legende: "La table de la journée culturelle : plats, tissus, instruments.",
      contexte: "<p>La 6e C (40 élèves) prépare sa journée culturelle : chacun doit apporter un plat, un vêtement ou un objet de sa culture. Kevin, né à Douala de parents venus de l'Ouest, affirme qu'il « n'a pas de culture ». Une camarade ajoute : « La culture, c'est seulement les danses et les masques du village. » Le professeur demande à la classe de faire un relevé.</p>",
      documents: [{ t: "Le relevé de la 6e C", html: tableau(["Aire culturelle de la famille", "Élèves"], AIRES.map(function (a, i) { return [a[0], String(CLASSE[i])]; }).concat([["Total", "40"]])) + "<p>22 élèves sont nés en ville. Tous parlent au moins une langue camerounaise ou une langue officielle à la maison, mangent des plats familiaux et fêtent des événements en famille.</p>" }],
      question: "Kevin a-t-il une culture, et comment décrire la diversité culturelle de la classe et du pays ?",
      tache: "Définis les mots clés, exploite le relevé et montre à Kevin qu'il a une culture.",
      hypotheses: ["Kevin : on n'a une culture que si l'on a grandi au village.", "Sa camarade : la culture, ce sont seulement les danses, les masques et les fêtes traditionnelles.", "Le professeur : tout être humain a une culture, faite de sa langue, de sa cuisine, de ses croyances, de ses règles de vie ; elle s'apprend en vivant en société."]
    },
    parties: [
      { t: "Culture, tradition, coutume, patrimoine",
        html: def("Culture", "Ensemble des façons de vivre d'un peuple : sa <strong>langue</strong>, ses <strong>croyances</strong>, sa <strong>cuisine</strong>, sa <strong>musique</strong>, ses <strong>vêtements</strong>, ses <strong>fêtes</strong>, ses <strong>règles de vie</strong>.") +
          tableau(["Mot", "Définition", "Exemple"], [["tradition", "savoir ou pratique transmis de génération en génération", "les contes du soir"], ["coutume", "règle de comportement habituelle dans une communauté", "la dot, le partage du repas"], ["patrimoine culturel", "biens et pratiques hérités qu'on doit protéger", "masques, danses, chefferies"]]) +
          formule("Culture = langue + croyances + cuisine + musique + vêtements + fêtes + règles de vie") +
          attention("La culture ne se limite pas aux danses et aux masques : la façon de saluer, de manger ou de parler en fait partie."),
        planches: [A.pl2("La culture de Kevin", "Même né en ville, Kevin a une langue, des plats, des fêtes, des règles de politesse : sa culture.", 640, 210, "Kevin au centre entouré de sept éléments de sa culture",
          (function () {
            var s = "", E = [["langue", "français, ghomala'"], ["cuisine", "taro sauce jaune"], ["musique", "makossa, mangambeu"], ["vêtements", "toghu aux fêtes"], ["fêtes", "funérailles, Noël"], ["règles", "saluer les aînés"], ["croyances", "religion de la famille"]];
            E.forEach(function (e, i) { var a = -Math.PI / 2 + i / 7 * 2 * Math.PI, x = 320 + Math.cos(a) * 230, y = 105 + Math.sin(a) * 80; s += seg(320, 105, x, y, "#CFD8DC", 2) + rect(x - 62, y - 18, 124, 36, "#fff", { rx: 10, st: K.VIOLET }) + txt(x, y - 2, e[0], { s: 11.5, c: K.VIOLET }) + txt(x, y + 12, e[1], { s: 10, w: 500 }); });
            return s + "<circle cx='320' cy='105' r='26' fill='" + K.BLEU + "'/>" + txt(320, 110, "Kevin", { s: 12, c: "#fff" });
          })())],
        fil: { html: "<p>La culture comprend la langue, la cuisine, les règles de politesse, les croyances, pas seulement les masques et les danses. Kevin, qui parle français et un peu de ghomala', mange du taro et salue ses aînés, a donc une culture.</p>", verdicts: [[1, "rejetee", "La culture comprend aussi la langue, la cuisine, les règles de vie."]] },
        retenir: "Tout être humain a une culture : elle s'apprend en vivant en société." },
      { t: "La diversité culturelle de la classe",
        html: def("Diversité culturelle", "Coexistence de cultures différentes dans un même pays (ou une même classe).") +
          "<p>Au Cameroun, plus de 250 peuples vivent ensemble : plats (ndolè, kondre, couscous de mil), danses (bikutsi, makossa, mangambeu), tenues (kaba ngondo, gandoura, toghu).</p>" +
          formule("Pourcentage = effectif ÷ total × 100") +
          ex("Le relevé de la 6e C (40 élèves)", "Fang-Beti : 14 ÷ 40 × 100 = <strong>35 %</strong>. Grassfield : 12 ÷ 40 × 100 = <strong>30 %</strong>. Sawa : 8 ÷ 40 × 100 = <strong>20 %</strong>. Soudano-sahélienne : 6 ÷ 40 × 100 = <strong>15 %</strong>. Total : 100 %. Nés en ville : 22 ÷ 40 × 100 = <strong>55 %</strong>.") +
          attention("Être né en ville ne fait pas perdre sa culture : 55 % des élèves sont nés en ville et tous ont une aire culturelle familiale."),
        planches: [A.pl3("Les quatre aires dans la classe", "Fais tourner les colonnes : leur hauteur montre le nombre d'élèves de chaque aire culturelle dans la 6e C (14, 12, 8, 6).",
          { h: 290, rx: -24, ry: 24, echelle: 0.95, dy: 40, alt: "Quatre colonnes colorées de hauteurs différentes", objets: [sol(380, 200)].concat(AIRES.map(function (a, i) { return { f: "boite", c: [-135 + i * 90, CLASSE[i] * 5, 0], d: [60, CLASSE[i] * 10, 60], coul: a[2], dessus: "#ECEFF1" }; })),
            etiquettes: AIRES.map(function (a, i) { return { p: [-135 + i * 90, CLASSE[i] * 10 + 4, 0], t: a[0] + " : " + CLASSE[i] + " (" + (CLASSE[i] * 2.5) + " %)", cote: i < 2 ? "g" : "d" }; }) })],
        fil: { html: "<p>Plus de la moitié de la classe (55 %) est née en ville, et pourtant chaque élève se rattache à une aire culturelle. Grandir au village n'est pas une condition pour avoir une culture.</p>", verdicts: [[0, "rejetee", "55 % sont nés en ville et ont tous une culture familiale."]] },
        retenir: "La diversité culturelle est une richesse à respecter." },
      { t: "Les aires culturelles du Cameroun",
        html: def("Aire culturelle", "Grand espace où des peuples voisins partagent des traits culturels communs (langues apparentées, organisation, arts, cuisine).") +
          tableau(["Aire culturelle", "Régions principales", "Un trait"], [["Fang-Beti", "Centre, Sud, Est", "le mvet, le bikutsi"], ["Grassfield", "Ouest, Nord-Ouest", "les chefferies, le ndop"], ["Sawa", "Littoral, Sud-Ouest", "le Ngondo, le makossa"], ["Soudano-sahélienne", "Adamaoua, Nord, Extrême-Nord", "les lamidats, la fantasia"]]) +
          methode("Situer une culture", ["chercher la région d'origine de la famille ;", "retrouver l'aire culturelle correspondante ;", "citer un trait (plat, danse, fête, organisation)."]) +
          astuce("Les quatre aires, en partant de la côte et en tournant : <strong>Sawa</strong> (la mer), <strong>Fang-Beti</strong> (la forêt), <strong>Grassfield</strong> (les hauts plateaux), <strong>Soudano-sahélienne</strong> (la savane)."),
        planches: [A.pl2("La carte simplifiée des aires", "Quatre aires culturelles, du nord au sud (schéma simplifié, non à l'échelle).", 640, 220, "Carte simplifiée du Cameroun découpée en quatre aires culturelles colorées",
          "<path d='M330 14L360 20L350 70L380 100L370 130L300 132L290 100L310 60Z' fill='#FFCC80' stroke='#fff' stroke-width='2'/>" +
          "<path d='M200 120L290 100L300 132L260 160L210 160Z' fill='#CE93D8' stroke='#fff' stroke-width='2'/>" +
          "<path d='M150 160L210 160L230 200L170 205Z' fill='#90CAF9' stroke='#fff' stroke-width='2'/>" +
          "<path d='M210 160L260 160L300 132L370 130L400 170L380 206L230 200Z' fill='#A5D6A7' stroke='#fff' stroke-width='2'/>" +
          txt(470, 60, "Soudano-sahélienne", { s: 12, c: K.ORANGE, a: "start" }) + seg(355, 70, 466, 58, K.ORANGE, 1) + txt(60, 120, "Grassfield", { s: 12, c: K.VIOLET, a: "start" }) + seg(140, 118, 230, 135, K.VIOLET, 1) +
          txt(60, 190, "Sawa", { s: 12, c: K.BLEU, a: "start" }) + seg(96, 188, 180, 185, K.BLEU, 1) + txt(470, 180, "Fang-Beti", { s: 12, c: K.VERT, a: "start" }) + seg(380, 176, 466, 178, K.VERT, 1))],
        fil: { html: "<p>Le professeur avait raison : tout être humain a une culture, qui s'apprend en vivant en société. Kevin se rattache à l'aire Grassfield par sa famille et vit aussi la culture de Douala : sa culture est riche de deux héritages.</p>", verdicts: [[2, "validee", "Tout être humain a une culture apprise en société ; Kevin en a une (Grassfield et Douala)."]] },
        retenir: "Quatre aires : Fang-Beti, Grassfield, Sawa, Soudano-sahélienne." }
    ],
    denouement: {
      titre: "Kevin a une culture (et même deux héritages)",
      etapes: ["La culture n'est pas que danses et masques : langue, cuisine, règles en font partie (indice 1).", "55 % de la classe est née en ville, et chacun a une aire culturelle familiale (indice 2).", "Kevin se rattache à l'aire Grassfield et vit la culture de Douala (indice 3)."],
      formules: [F("Fang-Beti", "14 ÷ 40 × 100", "35 %"), F("Grassfield", "12 ÷ 40 × 100", "30 %"), F("Sawa", "8 ÷ 40 × 100", "20 %"), F("Soudano-sahélienne", "6 ÷ 40 × 100", "15 %"), F("Nés en ville", "22 ÷ 40 × 100", "55 %")],
      reponse: "<p>Kevin a une culture : la <strong>culture</strong> est l'ensemble des façons de vivre d'un peuple (langue, croyances, cuisine, musique, vêtements, fêtes, règles de vie), et elle s'apprend en vivant en société, en ville comme au village. Elle se transmet par des <strong>traditions</strong>, s'exprime dans des <strong>coutumes</strong> et laisse un <strong>patrimoine</strong>. La classe illustre la <strong>diversité culturelle</strong> du Cameroun : 35 % Fang-Beti, 30 % Grassfield, 20 % Sawa, 15 % Soudano-sahélienne, alors que 55 % des élèves sont nés en ville. Kevin peut apporter un toghu ou un plat de taro (aire Grassfield) et parler aussi de la culture de Douala.</p>",
      transfert: "<p>Dans une classe de 50 élèves : 20 Fang-Beti, 15 Grassfield, 10 Sawa, 5 Soudano-sahéliens. Calcule les pourcentages, puis classe : la dot, les contes du soir, un masque ancien (coutume, tradition ou patrimoine ?). <em>(40 %, 30 %, 20 %, 10 % ; dot : coutume ; contes : tradition ; masque : patrimoine.)</em></p>"
    },
    apc: { situation: "Pour la journée culturelle, un élève né en ville affirme qu'il n'a pas de culture.", tache: "Explique-lui ce qu'est la culture et montre qu'il en a une." },
    revision: ["Culture : langue, croyances, cuisine, musique, vêtements, fêtes, règles de vie.", "Tradition : transmise de génération en génération ; coutume : règle habituelle ; patrimoine : héritage à protéger.", "Diversité culturelle : plus de 250 peuples au Cameroun.", "Aire culturelle : espace de traits communs.", "Quatre aires : Fang-Beti, Grassfield, Sawa, Soudano-sahélienne."],
    exo: "<p>Écris trois phrases pour expliquer à Kevin qu'il a une culture, en citant un élément de sa langue, de sa cuisine et de ses règles de vie.</p>",
    quiz: A.qcm([
      ["La culture est :", "l'ensemble des façons de vivre d'un peuple", "seulement les danses", "réservée au village", "Définition."],
      ["Un savoir transmis de génération en génération est :", "une tradition", "une coutume", "une aire culturelle", "Contes du soir."],
      ["La dot est un exemple de :", "coutume", "patrimoine bâti", "langue", "Règle habituelle."],
      ["Un masque ancien à protéger fait partie du :", "patrimoine culturel", "climat", "relief", "Héritage."],
      ["Une aire culturelle est :", "un espace où des peuples partagent des traits communs", "une région administrative", "un village", "Définition."],
      ["L'aire du Centre, du Sud et de l'Est est :", "Fang-Beti", "Sawa", "Grassfield", "Forêt."],
      ["L'aire de l'Ouest et du Nord-Ouest est :", "Grassfield", "Soudano-sahélienne", "Sawa", "Hauts plateaux."],
      ["14 élèves sur 40 représentent :", "35 %", "14 %", "40 %", "14 ÷ 40 × 100."],
      ["Un élève né en ville :", "a une culture", "n'a pas de culture", "n'a pas d'aire culturelle", "Culture apprise."],
      ["Le Cameroun compte :", "plus de 250 peuples", "4 peuples", "10 peuples", "Diversité."]
    ])
  });

  /* ═══════════ 6e CULTURES r2 — LES AIRES FANG-BETI ET GRASSFIELD ═══════════ */
  function deuxAires3D() {
    var o = [{ f: "boite", c: [-120, -4, 0], d: [220, 8, 220], coul: "#33691E", dessus: "#558B2F" }, { f: "boite", c: [120, 6, 0], d: [220, 28, 220], coul: "#9E9D24", dessus: "#C0CA33" }], i;
    for (i = 0; i < 7; i++) o.push({ f: "cone", c: [-200 + (i % 4) * 50, 0, 60 + Math.floor(i / 4) * 40], r: 18, h: 60, coul: "#1B5E20" });
    o.push({ f: "boite", c: [-120, 20, -20], d: [90, 40, 46], coul: "#BCAAA4", dessus: "#8D6E63" }, { f: "boite", c: [-120, 48, -20], d: [100, 16, 54], coul: "#6D4C41", dessus: "#795548" });
    o = o.concat(caseRonde(120, 40, 34, 50, 70, "#D7CCC8").map(function (b) { b.c[1] += 20; return b; }));
    o = o.concat(caseRonde(60, -40, 18, 30, 36).map(function (b) { b.c[1] += 20; return b; })).concat(caseRonde(180, -40, 18, 30, 36).map(function (b) { b.c[1] += 20; return b; }));
    return o;
  }
  A.poser("6e-cultures-beti-grassfield", {
    c: "6e", m: "cultures", rang: 2, titre: "Les aires culturelles Fang-Beti et Grassfield", duree: 40,
    accroche: "Ngum, de Bafut, écrit à sa correspondante Owona, de Yaoundé : « Chez nous, le fon règne au palais. Chez vous, qui est le roi ? » Owona ne sait pas quoi répondre.",
    intro: "L'échange de lettres entre Ngum, du Nord-Ouest, et Owona, du Centre, est ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["situer les aires Fang-Beti et Grassfield", "décrire leur milieu, leur organisation, leurs arts et leur cuisine", "comparer les deux aires avec un tableau", "repérer ce qu'elles ont en commun"],
    enquete: {
      titre: "Deux correspondantes, deux aires",
      svg: A.svg(640, 200, "Deux paysages : à gauche une forêt dense avec une case rectangulaire, à droite des hauts plateaux avec une grande case au toit conique",
        rect(0, 0, 320, 200, "#C8E6C9") + rect(320, 0, 320, 200, "#E6EE9C") +
        [20, 60, 100, 240, 280].map(function (x) { return "<path d='M" + x + " 150l22 -80l22 80Z' fill='#2E7D32'/>"; }).join("") + rect(130, 112, 90, 44, "#BCAAA4") + "<path d='M122 114L175 86L228 114Z' fill='#6D4C41'/>" +
        "<path d='M320 140Q400 100 480 130T640 120V200H320Z' fill='#C0CA33'/>" + rect(450, 96, 70, 50, "#D7CCC8") + "<path d='M440 98L485 30L530 98Z' fill='#8D6E63'/>" + rect(380, 120, 30, 28, "#D7CCC8") + "<path d='M374 122L395 94L416 122Z' fill='#8D6E63'/>" +
        txt(160, 24, "Owona : forêt du Centre", { s: 12 }) + txt(480, 24, "Ngum : hauts plateaux du Nord-Ouest", { s: 12 })),
      legende: "La forêt de l'aire Fang-Beti et les hauts plateaux de l'aire Grassfield.",
      contexte: "<p>Ngum vit à Bafut, dans le Nord-Ouest, où le <strong>fon</strong> règne au palais, entouré de notables. Elle porte le <strong>toghu</strong> aux fêtes et mange de l'<strong>achu</strong>. Owona vit à Yaoundé, chez les Ewondo ; son grand-père joue du <strong>mvet</strong> et la famille mange le mets d'arachide. Ngum demande : « Qui est votre roi ? » Un cousin d'Owona répond : « Nous n'avons pas de roi, donc nous n'avons pas de culture organisée. » Un autre : « De toute façon, toutes les cultures du Cameroun se ressemblent. »</p>",
      documents: [{ t: "Ce que chacune décrit", html: tableau(["", "Owona (Yaoundé)", "Ngum (Bafut)"], [["paysage", "forêt", "hauts plateaux"], ["qui décide ?", "les aînés de la famille", "le fon et les notables"], ["musique, art", "mvet, bikutsi", "masques, toghu, danses"], ["plat de fête", "mets d'arachide", "achu"]]) }],
      question: "Les deux aires sont-elles organisées, et en quoi se ressemblent-elles ou diffèrent-elles ?",
      tache: "Décris chaque aire, compare-les dans un tableau et aide Owona à répondre à Ngum.",
      hypotheses: ["Le cousin : sans roi, l'aire Fang-Beti n'a pas de culture organisée.", "Un autre cousin : toutes les cultures du Cameroun se ressemblent, il n'y a pas de différence.", "La professeure : chaque aire a son organisation, ses arts et sa cuisine, liés à son milieu ; elles diffèrent mais partagent des valeurs."]
    },
    parties: [
      { t: "L'aire Fang-Beti",
        html: tableau(["Trait", "Aire Fang-Beti"], [["peuples", "Ewondo, Eton, Bulu, Fang, Ntumu, Mvae…"], ["milieu", "la forêt équatoriale (Centre, Sud, Est)"], ["organisation", "sociétés lignagères, sans grand roi ; l'autorité revient aux aînés et aux chefs de famille"], ["arts", "le <em>mvet</em> (harpe-cithare et épopée chantée), la danse <em>bikutsi</em>"], ["cuisine", "manioc, plantain, arachide, mets d'arachide, kpem"]]) +
          def("Mvet", "Instrument à cordes (harpe-cithare) et, par extension, longue épopée chantée par le joueur de mvet, qui transmet l'histoire et les valeurs du peuple.") +
          formule("Fang-Beti = forêt + lignages + mvet + bikutsi") +
          ex("Chez Owona", "Le grand-père règle les conflits de la famille, joue le mvet aux veillées ; les décisions importantes se prennent entre aînés."),
        planches: [A.pl3("Forêt et hauts plateaux", "Fais tourner la maquette : à gauche, la forêt dense et la case rectangulaire de l'aire Fang-Beti ; à droite, le plateau surélevé avec la grande case du chef et les cases des notables de l'aire Grassfield.",
          { h: 300, rx: -28, ry: 22, echelle: 0.9, dy: 20, alt: "Maquette avec une forêt et une case rectangulaire à gauche, un plateau avec une grande case conique à droite", objets: deuxAires3D(),
            etiquettes: [{ p: [-150, 60, 80], t: "forêt équatoriale", cote: "g" }, { p: [-120, 56, -20], t: "case familiale (Fang-Beti)", cote: "g" }, { p: [120, 140, 40], t: "case du chef (Grassfield)", cote: "d" }, { p: [180, 70, -40], t: "cases des notables", cote: "d" }] })],
        fil: { html: "<p>Chez les Beti, il n'y a pas de grand roi, mais il y a une autorité (les aînés), des règles et des arts savants comme le mvet. Une culture sans roi est tout aussi organisée.</p>", verdicts: [[0, "rejetee", "Aînés, lignages, règles et mvet : l'aire Fang-Beti est organisée, sans roi."]] },
        retenir: "Fang-Beti : forêt, lignages, mvet, bikutsi." },
      { t: "L'aire Grassfield",
        html: tableau(["Trait", "Aire Grassfield"], [["peuples", "Bamiléké, Bamoun, Tikar, peuples du Nord-Ouest (Nso, Kom, Bafut…)"], ["milieu", "hauts plateaux et savane d'altitude (Ouest, Nord-Ouest)"], ["organisation", "chefferies et royaumes hiérarchisés : un chef (fon, fo, sultan) entouré de notables et de sociétés secrètes"], ["arts", "sculpture, masques, perles, tissu <em>ndop</em>, toghu brodé ; danses comme le mangambeu"], ["cuisine", "taro sauce jaune, koki, achu, nkui"]]) +
          def("Ndop", "Tissu teint en bleu et blanc, aux motifs géométriques, porté lors des cérémonies dans les chefferies de l'Ouest et du Nord-Ouest.") +
          ex("Un repère d'histoire", "Le roi bamoun <strong>Njoya</strong> a inventé l'écriture <em>shü-mom</em> vers 1896 : environ 2026 − 1896 = <strong>130 ans</strong> avant aujourd'hui.") +
          attention("Les deux aires sont <strong>différentes</strong> : le pouvoir, le paysage, les arts et la cuisine ne sont pas les mêmes."),
        planches: [A.pl2("La chefferie Grassfield", "Le chef au sommet, les notables et les sociétés coutumières autour, la population à la base.", 640, 200, "Pyramide de la chefferie Grassfield à trois niveaux",
          "<path d='M170 180L320 30L470 180Z' fill='#E1BEE7' stroke='" + K.VIOLET + "' stroke-width='2'/>" + seg(230, 120, 410, 120, K.VIOLET, 1.5) + seg(270, 80, 370, 80, K.VIOLET, 1.5) +
          txt(320, 66, "fon / fo / sultan", { s: 12, c: K.NUIT }) + txt(320, 106, "notables, sociétés coutumières", { s: 12 }) + txt(320, 156, "population", { s: 12 }) +
          txt(540, 80, "palais, masques,", { s: 11.5, c: K.VIOLET }) + txt(540, 98, "ndop, toghu", { s: 11.5, c: K.VIOLET }))],
        fil: { html: "<p>Le pouvoir du fon, le paysage des hauts plateaux, le ndop et l'achu de Ngum ne ressemblent pas au monde d'Owona. Les cultures du Cameroun ne sont pas toutes semblables.</p>", verdicts: [[1, "rejetee", "Pouvoir, milieu, arts, cuisine : les deux aires sont différentes."]] },
        retenir: "Grassfield : chefferies hiérarchisées, ndop, masques." },
      { t: "Comparer les deux aires",
        html: tableau(["Critère", "Fang-Beti", "Grassfield"], [["milieu", "forêt", "hauts plateaux"], ["pouvoir", "aînés, lignages", "chef, notables"], ["art emblématique", "mvet", "masques, ndop"], ["danse", "bikutsi", "mangambeu, ben skin"], ["plat", "mets d'arachide", "achu, taro sauce jaune"]]) +
          methode("Comparer deux aires", ["choisir les mêmes critères pour les deux (milieu, pouvoir, arts, cuisine) ;", "remplir un tableau à deux colonnes ;", "relever les différences, puis les points communs."]) +
          ex("Les points communs", "Les deux aires partagent la <strong>solidarité familiale</strong>, le <strong>respect des aînés</strong> et l'importance des <strong>funérailles</strong> et des ancêtres.") +
          astuce("<strong>F</strong>ang-Beti = <strong>F</strong>orêt ; <strong>G</strong>rassfield = <strong>G</strong>rands plateaux (grass = herbe : la savane d'altitude)."),
        planches: [A.pl2("Différences et points communs", "Deux cercles : ce qui est propre à chaque aire, et au centre ce qu'elles partagent.", 640, 220, "Diagramme à deux cercles qui se chevauchent",
          "<circle cx='250' cy='110' r='95' fill='" + K.VERT + "' fill-opacity='0.18' stroke='" + K.VERT + "'/><circle cx='390' cy='110' r='95' fill='" + K.VIOLET + "' fill-opacity='0.18' stroke='" + K.VIOLET + "'/>" +
          txt(210, 40, "Fang-Beti", { s: 13, c: K.VERT }) + ["forêt", "aînés", "mvet", "bikutsi"].map(function (t, i) { return txt(205, 80 + i * 22, t, { s: 12 }); }).join("") +
          txt(430, 40, "Grassfield", { s: 13, c: K.VIOLET }) + ["plateaux", "fon", "ndop", "achu"].map(function (t, i) { return txt(435, 80 + i * 22, t, { s: 12 }); }).join("") +
          ["solidarité", "respect", "des aînés", "ancêtres"].map(function (t, i) { return txt(320, 82 + i * 20, t, { s: 10.5, c: K.NUIT }); }).join(""))],
        fil: { html: "<p>La professeure avait raison : chaque aire a son organisation, ses arts et sa cuisine, liés à son milieu, mais toutes deux partagent la solidarité familiale et le respect des aînés. Owona peut répondre : « Chez nous, pas de roi : ce sont les aînés qui décident. »</p>", verdicts: [[2, "validee", "Organisations différentes liées au milieu ; valeurs partagées."]] },
        retenir: "Les deux aires partagent la solidarité familiale et le respect des aînés." }
    ],
    denouement: {
      titre: "La réponse d'Owona",
      etapes: ["L'aire Fang-Beti est organisée sans roi, autour des aînés (indice 1).", "L'aire Grassfield diffère : chefferie, ndop, achu (indice 2).", "Différences liées au milieu, valeurs partagées (indice 3)."],
      formules: [F("Fang-Beti", "forêt + lignages + mvet", "Centre, Sud, Est"), F("Grassfield", "plateaux + chefferie + ndop", "Ouest, Nord-Ouest"), F("Écriture shü-mom", "2026 − 1896", "≈ 130 ans"), F("Points communs", "solidarité + respect des aînés", "valeurs partagées")],
      reponse: "<p>Owona peut répondre : « Chez nous, dans l'aire <strong>Fang-Beti</strong> (forêt du Centre, du Sud et de l'Est), il n'y a pas de grand roi : l'autorité revient aux <strong>aînés</strong> et aux chefs de famille. Nous avons le <strong>mvet</strong>, le <strong>bikutsi</strong> et le mets d'arachide. Chez toi, dans l'aire <strong>Grassfield</strong> (hauts plateaux de l'Ouest et du Nord-Ouest), le <strong>fon</strong> règne avec ses notables ; vous avez les masques, le <strong>ndop</strong>, le toghu et l'achu. Nos cultures sont différentes, mais nous partageons la solidarité familiale et le respect des aînés. »</p>",
      transfert: "<p>Classe dans la bonne aire : mvet, ndop, achu, bikutsi, fon, mets d'arachide, masques, chef de lignage. <em>(Fang-Beti : mvet, bikutsi, mets d'arachide, chef de lignage ; Grassfield : ndop, achu, fon, masques.)</em></p>"
    },
    apc: { situation: "Une correspondante de Bamenda veut savoir en quoi la culture des Beti de Yaoundé ressemble ou non à celle de son village.", tache: "Écris-lui un court message qui compare les deux aires (organisation, arts, alimentation)." },
    revision: ["Fang-Beti : Centre, Sud, Est ; forêt ; mvet ; bikutsi ; mets d'arachide.", "Grassfield : Ouest, Nord-Ouest ; chefferies ; ndop ; masques ; achu.", "Pouvoir lignager chez les Beti, chefferie hiérarchisée au Grassfield.", "Écriture shü-mom inventée par Njoya vers 1896.", "Point commun : solidarité et respect des aînés."],
    exo: "<p>Écris à Ngum un message de cinq lignes qui compare les deux aires selon trois critères (organisation, arts, alimentation).</p>",
    quiz: A.qcm([
      ["L'aire Fang-Beti occupe surtout :", "la forêt du Centre, du Sud et de l'Est", "les hauts plateaux de l'Ouest", "la côte", "Milieu."],
      ["Le mvet est :", "une harpe-cithare et une épopée chantée", "un plat", "un tissu", "Art fang-beti."],
      ["Chez les Beti, l'autorité revient :", "aux aînés et chefs de famille", "à un sultan", "à un lamido", "Lignages."],
      ["L'aire Grassfield occupe :", "l'Ouest et le Nord-Ouest", "le Littoral", "l'Extrême-Nord", "Hauts plateaux."],
      ["Le ndop est :", "un tissu de cérémonie", "un instrument", "une danse", "Grassfield."],
      ["Le chef d'une chefferie du Nord-Ouest s'appelle :", "le fon", "le lamido", "l'aîné", "Fon."],
      ["L'achu est un plat de l'aire :", "Grassfield", "Fang-Beti", "Sawa", "Cuisine."],
      ["Le bikutsi est une danse de l'aire :", "Fang-Beti", "Grassfield", "Soudano-sahélienne", "Danse."],
      ["Njoya a inventé l'écriture shü-mom vers 1896, soit avant 2026 environ :", "130 ans", "30 ans", "230 ans", "2026 − 1896."],
      ["Un point commun aux deux aires :", "le respect des aînés", "le même plat", "le même paysage", "Valeurs partagées."]
    ])
  });

  /* ═══════════ 6e CULTURES r3 — LES AIRES SAWA ET SOUDANO-SAHÉLIENNE ═══════════ */
  function sawaNord3D() {
    var o = [{ f: "boite", c: [-120, -4, 0], d: [220, 8, 220], coul: "#0277BD", dessus: "#4FC3F7" }, { f: "boite", c: [120, -4, 0], d: [220, 8, 220], coul: "#C49A55", dessus: "#E6C27A" }];
    o.push({ f: "boite", c: [-130, 6, -20], d: [120, 12, 24], coul: "#6D4C41", dessus: "#8D6E63" }, { f: "boite", c: [-100, 6, 50], d: [90, 10, 20], coul: "#5D4037", dessus: "#795548" });
    o = o.concat(bonhomme(-160, -20, K.ROUGE, 0.8).map(function (b) { b.c[1] += 12; return b; })).concat(bonhomme(-110, -20, K.OR, 0.8).map(function (b) { b.c[1] += 12; return b; }));
    o = o.concat(caseRonde(150, 60, 26, 34, 40, "#D7CCC8"));
    [[80, -30], [120, -50], [160, -20]].forEach(function (p) { o.push({ f: "boite", c: [p[0], 14, p[1]], d: [30, 16, 12], coul: "#5D4037", dessus: "#6D4C41" }, { f: "sphere", c: [p[0] + 18, 22, p[1]], r: 7, coul: "#4E342E" }); });
    o.push({ f: "cylindre", c: [-200, 0, 80], r: 10, h: 120, n: 12, coul: "#1565C0", ec: [0, 0, 0] }, { f: "cylindre", c: [200, 0, 80], r: 10, h: 24, n: 12, coul: "#1565C0" });
    return o;
  }
  A.poser("6e-cultures-sawa-soudano", {
    c: "6e", m: "cultures", rang: 3, titre: "Les aires culturelles Sawa et Soudano-sahélienne", duree: 40,
    accroche: "Le même soir, à la télévision : des pirogues qui filent sur le Wouri pendant le Ngondo, puis des cavaliers en grande tenue lors d'une fantasia à Ngaoundéré. « Pourquoi c'est si différent ? » demande la petite Aïcha.",
    intro: "La question d'Aïcha, à laquelle son grand frère Moussa doit répondre avec des documents, est ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["situer les aires Sawa et Soudano-sahélienne", "décrire leurs activités, leur organisation et leurs fêtes", "montrer comment le milieu (eau, pluie) influence la culture", "comparer des pluviométries"],
    enquete: {
      titre: "Pirogues et cavaliers",
      svg: A.svg(640, 200, "À gauche, des pirogues sur un fleuve ; à droite, des cavaliers dans la savane sèche",
        rect(0, 0, 320, 200, "#B3E5FC") + rect(0, 120, 320, 80, "#0288D1") + "<path d='M40 130h120l-16 14h-88Z' fill='#6D4C41'/><path d='M170 152h110l-14 12h-82Z' fill='#5D4037'/>" +
        [60, 90, 120, 190, 220, 250].map(function (x, i) { var y = i < 3 ? 116 : 138; return "<circle cx='" + x + "' cy='" + (y - 10) + "' r='5' fill='#8D5524'/><rect x='" + (x - 4) + "' y='" + (y - 5) + "' width='8' height='12' fill='" + (i % 2 ? K.ROUGE : K.OR) + "'/>"; }).join("") +
        rect(320, 0, 320, 200, "#FFF3E0") + rect(320, 140, 320, 60, "#E6C27A") +
        [400, 500, 580].map(function (x) { return "<ellipse cx='" + x + "' cy='128' rx='26' ry='12' fill='#5D4037'/><rect x='" + (x - 20) + "' y='134' width='5' height='20' fill='#5D4037'/><rect x='" + (x + 14) + "' y='134' width='5' height='20' fill='#5D4037'/><circle cx='" + (x + 26) + "' cy='114' r='8' fill='#5D4037'/><circle cx='" + x + "' cy='96' r='7' fill='#8D5524'/><rect x='" + (x - 7) + "' y='103' width='14' height='18' fill='#FAFAFA'/>"; }).join("") +
        txt(160, 30, "le Ngondo sur le Wouri (Douala)", { s: 12 }) + txt(480, 30, "une fantasia (Ngaoundéré)", { s: 12 })),
      legende: "Deux fêtes, deux milieux : le fleuve et la savane.",
      contexte: "<p>Aïcha, 8 ans, voit le même soir le <strong>Ngondo</strong>, fête de l'eau et des ancêtres des Sawa, avec ses courses de pirogues sur le Wouri, puis une <strong>fantasia</strong> à cheval à Ngaoundéré. Son frère Moussa, en 6e, prépare la réponse. Un ami propose : « Ces fêtes sont différentes par hasard. » Un autre : « Ce sont les mêmes fêtes, avec des costumes différents. »</p>",
      documents: [{ t: "Le milieu en chiffres (ordres de grandeur arrondis)", html: tableau(["Ville", "Aire", "Pluie par an", "Milieu"], [["Douala", "Sawa", "environ 4 000 mm", "côte, fleuves, mangrove"], ["Maroua", "Soudano-sahélienne", "environ 800 mm", "savane sèche, steppe"]]) }],
      question: "Pourquoi les fêtes et les modes de vie des Sawa et des peuples du Nord sont-ils si différents ?",
      tache: "Décris chaque aire, compare leurs milieux avec les chiffres, et explique à Aïcha le lien entre milieu et culture.",
      hypotheses: ["Un ami : les différences sont dues au hasard.", "Un autre : ce sont les mêmes fêtes, seuls les costumes changent.", "Moussa : chaque aire a ses activités et ses fêtes, en grande partie façonnées par son milieu (l'eau d'un côté, la savane sèche de l'autre)."]
    },
    parties: [
      { t: "L'aire Sawa : les peuples de l'eau",
        html: tableau(["Trait", "Aire Sawa"], [["peuples", "Duala, Bakweri, Bakoko, Batanga, Malimba, Bakossi…"], ["milieu", "la côte, les fleuves et la mangrove (Littoral, Sud-Ouest, côte du Sud)"], ["activités", "pêche, commerce, navigation"], ["culture", "le <em>Ngondo</em>, fête de l'eau et des ancêtres sur le Wouri ; les courses de pirogues ; le makossa ; le kaba ngondo"], ["cuisine", "ndolè, poisson braisé, mbongo tchobi"]]) +
          def("Ngondo", "Grande fête traditionnelle des Sawa, célébrée sur le Wouri : on y honore l'eau et les ancêtres, avec des courses de pirogues et des cérémonies.") +
          formule("Sawa = eau : pêche, pirogues, Ngondo, makossa") +
          ex("Ce que montre le Ngondo", "Le fleuve nourrit (pêche), relie (navigation, commerce) et est sacré (ancêtres) : la fête célèbre ce qui fait vivre le peuple."),
        planches: [A.pl3("L'eau et la savane", "Fais tourner la maquette : à gauche, le fleuve et les pirogues des Sawa ; à droite, la savane, la case ronde et le bétail du Nord. Les deux colonnes bleues comparent la pluie : environ 4 000 mm à Douala, 800 mm à Maroua.",
          { h: 300, rx: -28, ry: 22, echelle: 0.9, dy: 20, alt: "Maquette avec un fleuve et des pirogues à gauche, une savane avec une case et du bétail à droite, et deux colonnes de pluie", objets: sawaNord3D(),
            etiquettes: [{ p: [-130, 16, -20], t: "pirogue : pêche, Ngondo", cote: "g" }, { p: [-200, 124, 80], t: "pluie à Douala ≈ 4 000 mm", cote: "g" }, { p: [150, 78, 60], t: "case ronde de savane", cote: "d" }, { p: [120, 30, -50], t: "élevage du bétail", cote: "d" }, { p: [200, 28, 80], t: "pluie à Maroua ≈ 800 mm", cote: "d" }] })],
        fil: { html: "<p>La fête des Sawa célèbre le fleuve qui les nourrit et les relie : ce n'est pas un hasard si leur grande fête se déroule sur l'eau, avec des pirogues.</p>", verdicts: [[0, "rejetee", "Le Ngondo célèbre le fleuve qui fait vivre les Sawa : ce n'est pas un hasard."]] },
        retenir: "Sawa : peuples de l'eau, Ngondo, makossa." },
      { t: "L'aire Soudano-sahélienne : savane et bétail",
        html: tableau(["Trait", "Aire Soudano-sahélienne"], [["peuples", "Peuls, Mafa, Tupuri, Massa, Mundang, Kotoko, Arabes Choa…"], ["milieu", "savanes et steppes (Adamaoua, Nord, Extrême-Nord)"], ["activités", "élevage ; culture du mil, du sorgho et du coton"], ["organisation", "lamidats chez les Peuls (dirigés par un lamido) et sociétés de montagnards"], ["culture", "la fantasia à cheval, la fête du coq chez les Tupuri, la gandoura et le boubou"], ["cuisine", "couscous de mil, sauce gombo, lait caillé"]]) +
          def("Fantasia", "Démonstration de cavaliers en grande tenue, qui galopent et saluent le lamido lors des grandes fêtes.") +
          attention("Les deux aires n'ont ni les mêmes activités, ni la même organisation, ni les mêmes fêtes : ce ne sont pas « les mêmes fêtes avec d'autres costumes »."),
        planches: [A.pl2("Deux tableaux de vie", "Côte à côte, les traits de chaque aire : tout diffère, des activités aux plats.", 640, 210, "Deux colonnes comparant les traits des aires Sawa et Soudano-sahélienne",
          (function () {
            var s = "", L = [["activité", "pêche, commerce", "élevage, mil, coton"], ["organisation", "chefferies de la côte", "lamidats, montagnards"], ["fête", "Ngondo, pirogues", "fantasia, fête du coq"], ["tenue", "kaba ngondo", "gandoura, boubou"], ["plat", "ndolè, poisson", "couscous de mil"]];
            s += txt(330, 24, "Sawa", { s: 13, c: K.BLEU }) + txt(520, 24, "Soudano-sahélienne", { s: 13, c: K.ORANGE });
            L.forEach(function (l, i) { var y = 36 + i * 34; s += txt(150, y + 20, l[0], { s: 12, a: "end", c: K.GRIS }) + rect(240, y, 180, 28, "#E1F5FE", { rx: 6 }) + txt(330, y + 19, l[1], { s: 11.5 }) + rect(430, y, 180, 28, "#FFF3E0", { rx: 6 }) + txt(520, y + 19, l[2], { s: 11.5 }); });
            return s;
          })())],
        fil: { html: "<p>Pêche contre élevage, pirogues contre chevaux, ndolè contre couscous de mil : les deux aires diffèrent en profondeur, pas seulement par les costumes.</p>", verdicts: [[1, "rejetee", "Activités, organisation, fêtes et plats diffèrent, pas seulement les costumes."]] },
        retenir: "Soudano-sahélienne : élevage, mil, lamidats, fantasia." },
      { t: "Le milieu influence la culture",
        html: formule("Rapport des pluies = pluie à Douala ÷ pluie à Maroua") +
          ex("Douala et Maroua (ordres de grandeur)", "4 000 ÷ 800 = <strong>5</strong> : il tombe environ <strong>5 fois plus</strong> de pluie à Douala qu'à Maroua. Différence : 4 000 − 800 = <strong>3 200 mm</strong> par an.") +
          tableau(["Milieu", "Conséquence sur la vie", "Conséquence sur la culture"], [["beaucoup d'eau (côte, fleuves)", "pêche, navigation, commerce", "fêtes sur l'eau, pirogues, plats de poisson"], ["peu de pluie (savane, steppe)", "élevage, céréales résistantes (mil, sorgho)", "fêtes à cheval, couscous de mil, lait caillé"]]) +
          methode("Expliquer le lien milieu-culture", ["décrire le milieu (eau, pluie, végétation) ;", "en déduire les activités ;", "relier les activités aux fêtes, aux plats et aux tenues."]) +
          astuce("Pour retenir : <strong>Sawa = eau</strong> ; <strong>Soudano-sahélienne = savane et bétail</strong>."),
        planches: [A.pl2("Du milieu à la fête", "La pluie décide des activités, et les activités nourrissent la culture.", 640, 210, "Deux chaînes de trois étapes : milieu, activité, fête",
          (function () {
            var s = "", C = [["≈ 4 000 mm : eau partout", "pêche, pirogues", "Ngondo sur le Wouri", K.BLEU, 40], ["≈ 800 mm : savane sèche", "élevage, mil", "fantasia à cheval", K.ORANGE, 130]];
            C.forEach(function (c) { [c[0], c[1], c[2]].forEach(function (t, j) { var x = 20 + j * 210; s += rect(x, c[4], 190, 46, c[3], { rx: 10 }) + txt(x + 95, c[4] + 28, t, { s: 12, c: "#fff" }); if (j < 2) s += A.fleche(x + 192, c[4] + 23, x + 208, c[4] + 23, K.GRIS); }); });
            return s + txt(320, 118, "rapport des pluies : 4 000 ÷ 800 = 5", { s: 12, c: K.NUIT });
          })())],
        fil: { html: "<p>Moussa avait raison : avec environ 5 fois plus de pluie, la côte vit de l'eau et la célèbre ; la savane sèche vit de l'élevage et du mil et fête à cheval. Le milieu façonne en grande partie les activités et les fêtes.</p>", verdicts: [[2, "validee", "Le milieu (4 000 mm contre 800 mm) façonne activités et fêtes."]] },
        retenir: "Le milieu de vie façonne les activités et les fêtes." }
    ],
    denouement: {
      titre: "La réponse de Moussa à Aïcha",
      etapes: ["Le Ngondo célèbre le fleuve qui fait vivre les Sawa (indice 1).", "Activités, organisation, fêtes et plats diffèrent au Nord (indice 2).", "Il pleut environ 5 fois plus à Douala qu'à Maroua : le milieu façonne la culture (indice 3)."],
      formules: [F("Rapport des pluies", "4 000 ÷ 800", "5 fois plus à Douala"), F("Différence", "4 000 − 800", "3 200 mm par an"), F("Sawa", "eau → pêche → Ngondo", "Littoral, Sud-Ouest"), F("Soudano-sahélienne", "savane → élevage → fantasia", "Adamaoua, Nord, Extrême-Nord")],
      reponse: "<p>Moussa explique : « Le <strong>Ngondo</strong> appartient à l'aire <strong>Sawa</strong>, celle des peuples de l'eau (Duala, Bakweri…) : ils vivent de la pêche, de la navigation et du commerce, et leur fête honore le fleuve et les ancêtres. La <strong>fantasia</strong> appartient à l'aire <strong>Soudano-sahélienne</strong> (Peuls, Mafa, Tupuri…) : dans la savane sèche, on élève le bétail et on cultive le mil, et les cavaliers saluent le <strong>lamido</strong>. Ce n'est pas un hasard : il pleut environ <strong>5 fois plus</strong> à Douala (4 000 mm) qu'à Maroua (800 mm). Le milieu façonne les activités, et les activités façonnent les fêtes. »</p>",
      transfert: "<p>Indique l'aire de chaque élément : Ngondo, lamido, pirogue, couscous de mil, makossa, fête du coq, ndolè, gandoura. Puis calcule : si une ville reçoit 1 600 mm de pluie, combien de fois plus que Maroua ? <em>(Sawa : Ngondo, pirogue, makossa, ndolè ; Soudano-sahélienne : lamido, couscous de mil, fête du coq, gandoura ; 1 600 ÷ 800 = 2.)</em></p>"
    },
    apc: { situation: "À la télévision, une enfant voit le Ngondo à Douala puis une fantasia à Ngaoundéré et demande pourquoi les fêtes sont si différentes.", tache: "Explique à quelle aire appartient chaque fête et ce qu'elle montre de la culture du peuple." },
    revision: ["Sawa : côte, pêche, Ngondo, makossa, ndolè.", "Soudano-sahélienne : Nord, élevage, mil, lamidat, fantasia.", "Douala ≈ 4 000 mm de pluie, Maroua ≈ 800 mm : 5 fois moins.", "Le milieu explique les activités, qui expliquent les fêtes.", "Chaque aire a ses tenues : kaba ngondo, gandoura."],
    exo: "<p>Explique en quatre phrases à Aïcha pourquoi les Sawa fêtent sur l'eau et les Peuls à cheval, en utilisant le mot « milieu ».</p>",
    quiz: A.qcm([
      ["Le Ngondo est une fête de l'aire :", "Sawa", "Soudano-sahélienne", "Grassfield", "Wouri."],
      ["La fantasia est une fête de l'aire :", "Soudano-sahélienne", "Sawa", "Fang-Beti", "Cavaliers."],
      ["Les Duala et les Bakweri sont :", "des Sawa", "des Soudano-sahéliens", "des Fang-Beti", "Peuples de l'eau."],
      ["Une activité principale de l'aire Soudano-sahélienne :", "l'élevage", "la pêche en mer", "la navigation", "Savane."],
      ["Le couscous de mil est un plat :", "du Nord", "de la côte", "de la forêt", "Céréale résistante."],
      ["Chez les Peuls, le lamidat est dirigé par :", "le lamido", "le fon", "l'aîné", "Organisation."],
      ["4 000 mm de pluie contre 800 mm : il pleut à Douala", "5 fois plus", "2 fois plus", "50 fois plus", "4 000 ÷ 800."],
      ["La différence de pluie entre Douala et Maroua est d'environ :", "3 200 mm", "4 800 mm", "800 mm", "4 000 − 800."],
      ["Le makossa est une musique de l'aire :", "Sawa", "Soudano-sahélienne", "Grassfield", "Douala."],
      ["Ce qui explique en grande partie les différences entre ces aires :", "le milieu de vie", "le hasard", "les costumes seulement", "Milieu et culture."]
    ])
  });
})();
