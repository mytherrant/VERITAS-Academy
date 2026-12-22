/* Leçons APPROFONDIES — lot 4b (22/12/2026) : 6e Orientation r1, r2, r3 ; 5e Orientation r1.
   Remplacent les versions courtes de 65-inter-6e.js et 66-inter-5e-*.js. Outils : 70-approf-00-outils.js.
   Établissements, horaires et notes : situations inventées pour l'exemple. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function perso(x, y, coul, h) { h = h || 1; return "<circle cx='" + x + "' cy='" + (y - 34 * h) + "' r='" + (8 * h) + "' fill='#8D5524'/><rect x='" + (x - 8 * h) + "' y='" + (y - 26 * h) + "' width='" + (16 * h) + "' height='" + (26 * h) + "' rx='4' fill='" + coul + "'/>"; }
  function barres(D, x0, max, larg) { return D.map(function (d, i) { var y = 30 + i * 40; return txt(x0 - 10, y + 19, d[0], { s: 12, a: "end" }) + rect(x0, y, d[1] / max * larg, 28, d[2], { rx: 5 }) + txt(x0 + 6 + d[1] / max * larg, y + 19, d[3] || String(d[1]), { s: 12, a: "start" }); }).join(""); }

  /* ═══════════ 6e ORIENTATION r1 — DÉFINITION ET IMPORTANCE DE L'ORIENTATION ═══════════ */
  var INTERETS = [["social (aider, soigner, enseigner)", 9, K.VERT], ["artistique (dessiner, écrire)", 6, K.VIOLET], ["technique (construire, réparer)", 3, K.ORANGE], ["scientifique (calculer, expérimenter)", 2, K.BLEU]];
  function carrefour3D() {
    var o = [sol(460, 300, "#8BC34A", "#AED581"), { f: "boite", c: [0, 1, 0], d: [60, 2, 280], coul: "#A1887F", dessus: "#BCAAA4" }, { f: "boite", c: [0, 1.5, 0], d: [440, 2, 60], coul: "#A1887F", dessus: "#BCAAA4" }];
    o.push({ f: "cylindre", c: [40, 0, 40], r: 4, h: 90, n: 8, coul: "#6D4C41" });
    [[70, K.VERT, 0], [56, K.BLEU, 1], [42, K.ORANGE, 2]].forEach(function (p) { o.push({ f: "boite", c: [40 + (p[2] === 1 ? -36 : 36), p[0], 40], d: [64, 12, 6], coul: p[1], dessus: p[1] }); });
    o.push({ f: "cylindre", c: [0, 0, 110], r: 7, r2: 5, h: 24, n: 12, coul: K.ROUGE }, { f: "sphere", c: [0, 31, 110], r: 7, coul: "#8D5524" });
    return o;
  }
  A.poser("6e-orientation-definition", {
    c: "6e", m: "orientation", rang: 1, titre: "La définition et l'importance de l'orientation", duree: 40,
    accroche: "« Je serai médecin, parce que ça paie bien », annonce Ebénézer. Sa moyenne de sciences : 8 sur 20. Sa moyenne de français et de dessin : 15. Il n'a jamais mis les pieds au bureau du conseiller d'orientation.",
    intro: "Le projet d'Ebénézer, élève de 6e au lycée de Mbalmayo, et ce que lui montrent ses notes et un test d'intérêts, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["définir l'orientation scolaire et professionnelle", "expliquer pourquoi elle est importante dès la 6e", "exploiter des notes et un test d'intérêts (moyennes, pourcentages)", "connaître le rôle du conseiller d'orientation"],
    enquete: {
      titre: "Médecin « parce que ça paie bien »",
      svg: A.svg(640, 200, "Un élève devant un carrefour avec trois panneaux : sciences, lettres et arts, technique",
        rect(0, 0, 640, 200, "#F1F8E9") + "<path d='M320 200V110M320 110L120 40M320 110L320 30M320 110L520 40' stroke='#BCAAA4' stroke-width='26' stroke-linecap='round'/>" +
        rect(110, 20, 110, 28, K.BLEU, { rx: 6 }) + txt(165, 39, "sciences", { s: 12, c: "#fff" }) + rect(270, 6, 100, 28, K.VIOLET, { rx: 6 }) + txt(320, 25, "lettres, arts", { s: 12, c: "#fff" }) + rect(460, 20, 120, 28, K.ORANGE, { rx: 6 }) + txt(520, 39, "technique", { s: 12, c: "#fff" }) +
        perso(320, 190, K.ROUGE, 1.1) + txt(440, 170, "« médecin, ça paie ! »", { s: 12, c: K.ROUGE })),
      legende: "Ebénézer devant le carrefour de ses choix.",
      contexte: "<p>Ebénézer veut devenir médecin. Quand on lui demande pourquoi, il répond : « Parce que ça paie bien. » Pourtant il n'aime pas les sciences, où ses notes sont faibles, et il adore écrire et dessiner. Un camarade lui dit : « L'orientation, c'est en 3e qu'on y pense, pas maintenant. » Un autre : « De toute façon, ce sont les parents qui choisissent. »</p>",
      documents: [{ t: "Le bulletin d'Ebénézer (1er trimestre)", html: tableau(["Matière", "Notes"], [["mathématiques", "8"], ["sciences", "7"], ["informatique", "9"], ["français", "15"], ["arts plastiques", "14"], ["anglais", "16"]]) },
        { t: "Son test d'intérêts (20 questions)", html: tableau(["Domaine", "Réponses"], INTERETS.map(function (d) { return [d[0], String(d[1])]; })) }],
      question: "Le choix d'Ebénézer est-il bien préparé, et à quoi sert l'orientation dès la 6e ?",
      tache: "Définis l'orientation, exploite le bulletin et le test, puis conseille Ebénézer.",
      hypotheses: ["Un camarade : l'orientation, c'est en 3e ; en 6e, il est trop tôt pour y penser.", "Un autre : ce sont les parents qui choisissent ; l'avis de l'élève ne compte pas.", "Le conseiller : s'orienter, c'est choisir en se connaissant (intérêts, aptitudes, possibilités) ; cela se prépare dès la 6e, avec l'élève, sa famille et le conseiller."]
    },
    parties: [
      { t: "Qu'est-ce que l'orientation ?",
        html: def("Orientation", "Accompagnement qui aide l'élève à faire des choix <strong>scolaires</strong> et <strong>professionnels</strong> adaptés à ses <strong>intérêts</strong> (ce qu'il aime), à ses <strong>aptitudes</strong> (ce pour quoi il est doué) et aux <strong>possibilités</strong> offertes (filières, métiers).") +
          tableau(["Type", "Choix"], [["orientation scolaire", "une série, une filière (enseignement général ou technique)"], ["orientation professionnelle", "un métier"]]) +
          formule("bon choix = intérêts + aptitudes + possibilités") +
          attention("Le salaire seul ne suffit pas : un métier qu'on n'aime pas, ou pour lequel on n'a pas les aptitudes, mène souvent à l'échec ou au découragement."),
        planches: [A.pl3("Le carrefour des choix", "Fais tourner le carrefour : l'élève (en rouge) arrive devant trois panneaux. S'orienter, c'est choisir sa route en connaissant ses goûts et ses forces.",
          { h: 290, rx: -30, ry: 30, echelle: 1.45, dy: 40, alt: "Un carrefour de routes avec un poteau à trois panneaux colorés et un élève", objets: carrefour3D(),
            etiquettes: [{ p: [76, 70, 40], t: "lettres, arts", cote: "d" }, { p: [4, 56, 40], t: "sciences", cote: "g" }, { p: [76, 42, 40], t: "technique", cote: "d" }, { p: [0, 40, 110], t: "Ebénézer", cote: "g" }] })],
        fil: { html: "<p>Choisir un métier seulement pour le salaire, sans tenir compte de ses goûts et de ses aptitudes, ce n'est pas s'orienter. L'orientation commence par se connaître, et cela peut se faire dès la 6e.</p>", verdicts: [[0, "rejetee", "Se connaître (goûts, aptitudes) se prépare dès la 6e, pas seulement en 3e."]] },
        retenir: "S'orienter, c'est choisir en se connaissant." },
      { t: "Se connaître : notes et intérêts",
        html: formule("Moyenne = somme des notes ÷ nombre de notes · Pourcentage = réponses ÷ total × 100") +
          ex("Les aptitudes d'Ebénézer", "Matières scientifiques : (8 + 7 + 9) ÷ 3 = <strong>8 sur 20</strong>. Matières littéraires et artistiques : (15 + 14 + 16) ÷ 3 = <strong>15 sur 20</strong>.") +
          ex("Ses intérêts (20 réponses)", "Social : 9 ÷ 20 × 100 = <strong>45 %</strong>. Artistique : 6 ÷ 20 × 100 = <strong>30 %</strong>. Technique : 3 ÷ 20 × 100 = <strong>15 %</strong>. Scientifique : 2 ÷ 20 × 100 = <strong>10 %</strong>.") +
          methode("Faire son bilan", ["calculer ses moyennes par groupe de matières ;", "noter ce qu'on aime faire (tests, activités, loisirs) ;", "comparer avec les exigences des filières et des métiers ;", "en parler avec le conseiller et sa famille."]) +
          attention("Un trimestre ne décide pas de tout : les notes peuvent progresser. Le bilan sert à <strong>préparer</strong>, pas à enfermer."),
        planches: [A.pl2("Le profil d'Ebénézer", "Ses intérêts vont surtout vers le social (45 %) et l'artistique (30 %) ; le scientifique ne fait que 10 %.", 640, 200, "Diagramme en barres des quatre domaines d'intérêt",
          barres(INTERETS.map(function (d) { return [d[0], d[1], d[2], d[1] * 5 + " %"]; }), 300, 9, 260))],
        fil: { html: "<p>Ses moyennes (15 contre 8) et son test (45 % social, 30 % artistique, 10 % scientifique) montrent que les métiers de contact, d'écriture ou de création lui ressemblent davantage. Médecin n'est pas interdit, mais demanderait de gros progrès en sciences et un vrai goût pour elles.</p>", verdicts: [] },
        retenir: "Un bon choix se prépare tôt, en se connaissant." },
      { t: "Le conseiller d'orientation et la famille",
        html: tableau(["Le conseiller d'orientation…", "Pour quoi ?"], [["écoute les élèves", "difficultés scolaires ou personnelles"], ["fait passer des tests d'intérêts", "mieux se connaître"], ["informe sur les filières et les métiers", "choisir en connaissance de cause"], ["conseille les parents", "décider ensemble"]]) +
          ex("Des pistes pour Ebénézer", "Avec un profil social et artistique : enseignant, journaliste, infirmier, graphiste, avocat… À discuter avec le conseiller et ses parents, sans abandonner les sciences, qu'il peut encore améliorer.") +
          formule("élève + famille + conseiller = décision partagée") +
          astuce("Le bureau du conseiller est ouvert à tous : on peut y aller seul ou avec ses parents."),
        planches: [A.pl2("Une décision à trois", "L'élève est au centre ; la famille et le conseiller l'aident à choisir.", 640, 190, "Triangle reliant l'élève, la famille et le conseiller d'orientation",
          "<path d='M320 40L140 160H500Z' fill='none' stroke='#90A4AE' stroke-width='3'/>" + rect(250, 20, 140, 40, K.ROUGE, { rx: 20 }) + txt(320, 45, "l'élève", { s: 13, c: "#fff" }) +
          rect(60, 140, 160, 40, K.VIOLET, { rx: 20 }) + txt(140, 165, "la famille", { s: 13, c: "#fff" }) + rect(420, 140, 160, 40, K.VERT, { rx: 20 }) + txt(500, 165, "le conseiller", { s: 13, c: "#fff" }) + txt(320, 120, "choix réfléchi", { s: 12.5, c: K.NUIT }))],
        fil: { html: "<p>Le conseiller avait raison : s'orienter, c'est choisir en se connaissant, et cela se prépare dès la 6e. Les parents comptent, mais l'élève est au centre de la décision, avec l'aide du conseiller.</p>", verdicts: [[1, "rejetee", "Les parents conseillent, mais l'élève est au centre de la décision."], [2, "validee", "Intérêts, aptitudes, possibilités ; préparation dès la 6e, avec la famille et le conseiller."]] },
        retenir: "Le conseiller d'orientation est un allié." }
    ],
    denouement: {
      titre: "Le conseil donné à Ebénézer",
      etapes: ["Choisir pour le salaire seul n'est pas s'orienter ; on commence dès la 6e (indice 1).", "Moyennes : 15 en lettres et arts, 8 en sciences ; intérêts : 45 % social, 30 % artistique (indice 2).", "Décision à préparer avec la famille et le conseiller (indice 3)."],
      formules: [F("Moyenne scientifique", "(8 + 7 + 9) ÷ 3", "8 sur 20"), F("Moyenne lettres et arts", "(15 + 14 + 16) ÷ 3", "15 sur 20"), F("Intérêt social", "9 ÷ 20 × 100", "45 %"), F("Intérêt scientifique", "2 ÷ 20 × 100", "10 %")],
      reponse: "<p>L'<strong>orientation</strong> est un accompagnement qui aide l'élève à faire des choix scolaires et professionnels adaptés à ses <strong>intérêts</strong>, à ses <strong>aptitudes</strong> et aux <strong>possibilités</strong> offertes. Le choix d'Ebénézer n'est pas préparé : le salaire seul ne suffit pas. Ses moyennes (15 en lettres et arts, 8 en sciences) et son test (45 % social, 30 % artistique, 10 % scientifique) montrent d'autres pistes. Il doit aller voir le <strong>conseiller d'orientation</strong>, avec ses parents s'il le souhaite, pour réfléchir à son projet dès maintenant, sans abandonner les sciences.</p>",
      transfert: "<p>Awa a 16, 15 et 17 en mathématiques, sciences et informatique, et 9, 10 et 11 en français, histoire et anglais. Son test : 12 réponses « scientifique » sur 20. Calcule ses deux moyennes et le pourcentage scientifique. <em>(16 ; 10 ; 60 %.)</em></p>"
    },
    apc: { situation: "Un camarade veut devenir médecin « parce que ça paie bien », mais déteste les sciences.", tache: "Explique-lui ce qu'est l'orientation et pourquoi il doit aller voir le conseiller d'orientation." },
    revision: ["Orientation : choix scolaires et professionnels adaptés à soi.", "Bon choix = intérêts + aptitudes + possibilités.", "Moyenne = somme ÷ nombre ; pourcentage = part ÷ total × 100.", "Se prépare dès la 6e.", "Le conseiller d'orientation écoute, teste, informe, conseille."],
    exo: "<p>Écris à Ebénézer un message de quatre phrases qui lui explique pourquoi il doit aller voir le conseiller d'orientation, en citant ses moyennes.</p>",
    quiz: A.qcm([
      ["L'orientation aide à faire des choix :", "scolaires et professionnels", "seulement sportifs", "de vêtements", "Définition."],
      ["Un bon choix tient compte :", "des intérêts, des aptitudes et des possibilités", "du salaire seulement", "du choix des amis", "Trois critères."],
      ["Les aptitudes sont :", "ce pour quoi on est doué", "ce qu'on aime", "le salaire", "Vocabulaire."],
      ["La moyenne de 8, 7 et 9 est :", "8", "24", "9", "(8 + 7 + 9) ÷ 3."],
      ["9 réponses sur 20 représentent :", "45 %", "9 %", "20 %", "9 ÷ 20 × 100."],
      ["L'orientation se prépare :", "dès la 6e", "seulement en Terminale", "après le BAC", "Tôt."],
      ["Le conseiller d'orientation :", "écoute, teste, informe, conseille", "donne des punitions", "corrige les copies", "Rôle."],
      ["Choisir un métier seulement pour le salaire :", "risque de mener à l'échec", "est toujours le meilleur choix", "est obligatoire", "Attention."],
      ["La décision d'orientation se prend :", "par l'élève, avec sa famille et le conseiller", "par les amis", "au hasard", "Décision partagée."],
      ["Choisir une série ou une filière relève de l'orientation :", "scolaire", "professionnelle", "sportive", "Type."]
    ])
  });

  /* ═══════════ 6e ORIENTATION r2 — LES ACTIVITÉS DE FORMATION DU SERVICE D'ORIENTATION ═══════════ */
  function seance3D() {
    var o = [sol(460, 200)], i;
    for (i = 0; i < 4; i++) { var x = -165 + i * 110; o.push({ f: "boite", c: [x, 25, 0], d: [64, 50, 50], coul: K.VERT, dessus: "#A5D6A7", ec: [0, i * 6, 0] }, { f: "boite", c: [x + 55, 8, 0], d: [30, 16, 50], coul: K.ORANGE, dessus: "#FFCC80", ec: [0, i * 6, 0] }); }
    return o;
  }
  A.poser("6e-orientation-formation", {
    c: "6e", m: "orientation", rang: 2, titre: "Les activités de formation du service d'orientation", duree: 40,
    accroche: "Une affiche au foyer du collège : « Séance d'information : comment travailler à la maison ». Dans la file, Nadège entend : « C'est pour les mauvais élèves, c'est une punition. »",
    intro: "La séance de méthodes de travail organisée par le service d'orientation du collège de Bonabéri, et ce qu'elle change pour Nadège, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["citer les activités collectives et individuelles du service d'orientation", "expliquer leur but", "appliquer un conseil de méthode (organiser son temps de travail)", "savoir participer et demander un entretien"],
    enquete: {
      titre: "« C'est une punition »",
      svg: A.svg(640, 200, "Une affiche au mur du foyer annonçant une séance d'information, et des élèves qui la regardent",
        rect(0, 0, 640, 200, "#F5F7FB") + rect(200, 20, 240, 120, "#FFF8E1", { st: K.OR }) + txt(320, 50, "SÉANCE D'INFORMATION", { s: 13, c: K.NUIT }) + txt(320, 76, "Comment travailler à la maison", { s: 12 }) + txt(320, 100, "mercredi, 14 h, au foyer", { s: 11.5, c: K.GRIS }) + txt(320, 122, "service d'orientation-conseil", { s: 11, c: K.VERT }) +
        perso(110, 190, K.BLEU) + perso(160, 190, K.ORANGE) + perso(520, 190, K.VIOLET) + txt(135, 140, "« une punition ? »", { s: 11.5, c: K.ROUGE }) + txt(520, 140, "Nadège", { s: 11.5 })),
      legende: "L'affiche du service d'orientation au foyer du collège.",
      contexte: "<p>Nadège, en 6e, passe <strong>2 heures</strong> chaque soir devant ses cahiers, mais elle se déconcentre vite et retient peu. L'affiche annonce une séance sur les méthodes de travail. Un camarade dit : « C'est une punition pour les mauvais élèves. » Un autre : « Ces séances ne servent à rien, on y écoute des discours. »</p>",
      documents: [{ t: "Le conseil donné pendant la séance", html: "<p>Travailler par <strong>blocs de 30 minutes</strong> : 25 minutes de travail concentré, sans téléphone, puis 5 minutes de pause. Noter ce qu'on a appris à la fin de chaque bloc.</p>" },
        { t: "Le soir de Nadège avant la séance", html: "<p>2 heures devant les cahiers, mais, selon elle, à peine 50 minutes vraiment concentrées (téléphone, distractions).</p>" }],
      question: "Les activités du service d'orientation sont-elles des punitions, et qu'apportent-elles vraiment ?",
      tache: "Cite les activités du service d'orientation, explique leur but et calcule ce que la méthode change pour Nadège.",
      hypotheses: ["Un camarade : ces séances sont des punitions pour les mauvais élèves.", "Un autre : elles ne servent à rien, ce ne sont que des discours.", "Le conseiller : ce sont des activités ouvertes à tous, pour apprendre, se connaître et choisir ; bien utilisées, elles changent concrètement la façon de travailler."]
    },
    parties: [
      { t: "Les activités collectives",
        html: tableau(["Activité", "But"], [["cours d'orientation en classe", "connaître l'école, apprendre à apprendre, découvrir les métiers"], ["séances d'information", "présenter les filières, les examens, les concours, les méthodes"], ["causeries éducatives", "parler de santé, de discipline, de vie affective"], ["tests psychotechniques", "mesurer les intérêts et les aptitudes"]]) +
          def("Service d'orientation-conseil", "Service de l'établissement, animé par un ou plusieurs conseillers d'orientation, qui aide les élèves à <strong>mieux apprendre</strong>, à <strong>mieux se connaître</strong> et à <strong>mieux choisir</strong>.") +
          formule("apprendre + se connaître + choisir = les trois buts du service") +
          attention("Ces activités sont ouvertes à <strong>tous</strong> les élèves : ce ne sont pas des sanctions."),
        planches: [A.pl2("Quatre activités, trois buts", "Chaque activité collective sert au moins un des trois buts du service.", 640, 210, "Quatre activités reliées à trois buts : apprendre, se connaître, choisir",
          (function () {
            var s = "", Act = ["cours d'orientation", "séances d'information", "causeries éducatives", "tests"], B = [["apprendre", K.BLEU], ["se connaître", K.VIOLET], ["choisir", K.VERT]], L = [[0, 1, 2], [0, 2], [1], [1, 2]];
            Act.forEach(function (a, i) { var y = 22 + i * 46; s += rect(30, y, 190, 34, "#ECEFF1", { rx: 8 }) + txt(125, y + 22, a, { s: 12 }); L[i].forEach(function (j) { s += seg(220, y + 17, 440, 40 + j * 64, B[j][1], 1.5); }); });
            B.forEach(function (b, j) { s += rect(440, 22 + j * 64, 170, 36, b[1], { rx: 18 }) + txt(525, 45 + j * 64, b[0], { s: 13, c: "#fff" }); });
            return s;
          })())],
        fil: { html: "<p>Les activités du service sont ouvertes à tous et servent à apprendre, à se connaître et à choisir. La séance sur les méthodes de travail n'est pas une punition.</p>", verdicts: [[0, "rejetee", "Les activités sont ouvertes à tous ; ce ne sont pas des sanctions."]] },
        retenir: "Des activités pour apprendre, se connaître et choisir." },
      { t: "Appliquer un conseil de méthode",
        html: formule("Blocs = temps total ÷ 30 min · Travail concentré = blocs × 25 min · Part = travail ÷ temps total × 100") +
          ex("Le soir de Nadège après la séance", "2 h = 120 min. 120 ÷ 30 = <strong>4 blocs</strong>. Travail concentré : 4 × 25 = <strong>100 min</strong>, soit 100 ÷ 120 × 100 ≈ <strong>83 %</strong> du temps.") +
          ex("Avant la séance", "50 min concentrées sur 120 : 50 ÷ 120 × 100 ≈ <strong>42 %</strong>. Gain : 100 − 50 = <strong>50 minutes</strong> de vrai travail en plus chaque soir, sans rester plus longtemps.") +
          methode("Un bloc de travail", ["ranger le téléphone ;", "choisir une seule tâche ;", "travailler 25 minutes ;", "noter ce qu'on a appris, puis faire 5 minutes de pause."]),
        planches: [A.pl3("Les quatre blocs du soir", "Fais tourner la frise : quatre blocs verts de 25 minutes de travail, chacun suivi d'une courte pause orange de 5 minutes. Total : 100 minutes de travail sur 120.",
          { h: 280, rx: -40, ry: 16, echelle: 1.0, dy: 40, alt: "Quatre grands blocs verts alternant avec quatre petits blocs orange", eclate: "Détacher les blocs", objets: seance3D(),
            etiquettes: [{ p: [-165, 54, 0], t: "25 min de travail", cote: "g" }, { p: [-110, 16, 0], t: "5 min de pause", cote: "g" }, { p: [165, 54, 0], t: "4 × 25 = 100 min", cote: "d" }] })],
        fil: { html: "<p>Un seul conseil appliqué fait passer Nadège de 50 à 100 minutes de travail concentré chaque soir. Les séances ne sont pas de simples discours : elles donnent des outils concrets.</p>", verdicts: [[1, "rejetee", "Un conseil appliqué : de 50 à 100 minutes de travail concentré."]] },
        retenir: "Bien utilisée, une séance change concrètement la façon de travailler." },
      { t: "Les activités individuelles et comment en profiter",
        html: tableau(["Activité individuelle", "Pour quoi ?"], [["entretien avec le conseiller", "une difficulté scolaire ou personnelle"], ["suivi des élèves en difficulté", "progresser sur plusieurs semaines"], ["conseil aux parents", "aider la famille à accompagner l'élève"]]) +
          methode("Profiter du service", ["assister activement aux séances et poser ses questions ;", "noter les conseils de méthode dans un carnet ;", "répondre sincèrement aux tests ;", "demander un entretien en cas de difficulté ;", "parler de ses projets avec ses parents."]) +
          attention("Ce qui est dit au conseiller reste <strong>confidentiel</strong>.") +
          astuce("Un carnet de méthode : une page par séance, trois conseils notés, un seul appliqué dès le soir même."),
        planches: [A.pl2("Collectif et individuel", "Les activités collectives touchent toute la classe ; les activités individuelles répondent à la situation de chacun.", 640, 190, "Deux colonnes : activités collectives et individuelles",
          rect(30, 30, 270, 140, "#E3F2FD", { rx: 12, st: K.BLEU }) + txt(165, 56, "collectives (pour tous)", { s: 13, c: K.BLEU }) + ["cours d'orientation", "séances d'information", "causeries, tests"].map(function (t, i) { return txt(165, 88 + i * 26, t, { s: 12 }); }).join("") +
          rect(340, 30, 270, 140, "#E8F5E9", { rx: 12, st: K.VERT }) + txt(475, 56, "individuelles (pour chacun)", { s: 13, c: K.VERT }) + ["entretien confidentiel", "suivi en difficulté", "conseil aux parents"].map(function (t, i) { return txt(475, 88 + i * 26, t, { s: 12 }); }).join(""))],
        fil: { html: "<p>Le conseiller avait raison : les activités sont ouvertes à tous, servent à apprendre, se connaître et choisir, et changent concrètement le travail quand on les applique. Nadège peut aussi demander un entretien confidentiel.</p>", verdicts: [[2, "validee", "Activités ouvertes à tous, aux effets concrets ; entretien individuel possible."]] },
        retenir: "Plus on participe, plus on en profite." }
    ],
    denouement: {
      titre: "Nadège a bien fait d'y aller",
      etapes: ["Les activités sont ouvertes à tous, ce ne sont pas des punitions (indice 1).", "Méthode des blocs : 100 min de travail concentré au lieu de 50 (indice 2).", "Entretiens individuels et confidentiels possibles (indice 3)."],
      formules: [F("Blocs du soir", "120 ÷ 30", "4 blocs"), F("Travail concentré", "4 × 25", "100 min"), F("Part du temps", "100 ÷ 120 × 100", "≈ 83 %"), F("Gain", "100 − 50", "50 min par soir")],
      reponse: "<p>Le service d'orientation-conseil propose des <strong>activités collectives</strong> (cours d'orientation, séances d'information, causeries éducatives, tests) et des <strong>activités individuelles</strong> (entretien confidentiel, suivi, conseil aux parents). Elles sont ouvertes à <strong>tous</strong> et servent à apprendre, à se connaître et à choisir : ce ne sont ni des punitions ni des discours inutiles. Pour Nadège, la méthode des blocs de 30 minutes fait passer son travail concentré de <strong>50 à 100 minutes</strong> par soir, environ 83 % de son temps.</p>",
      transfert: "<p>Paul travaille 1 h 30 chaque soir. Avec la méthode des blocs (25 min de travail, 5 min de pause), combien de blocs fait-il et combien de minutes de travail concentré ? <em>(90 ÷ 30 = 3 blocs ; 3 × 25 = 75 min.)</em></p>"
    },
    apc: { situation: "Une affiche annonce une séance d'information sur les méthodes de travail ; des camarades pensent que c'est une punition.", tache: "Explique ce qu'est cette activité et ce qu'elle peut t'apporter." },
    revision: ["Activités collectives : cours, séances d'information, causeries, tests.", "Activités individuelles : entretien, suivi, conseil aux parents.", "Buts : apprendre, se connaître, choisir.", "Méthode des blocs : 25 min de travail, 5 min de pause.", "Tout est confidentiel ; participer activement."],
    exo: "<p>Organise une soirée de travail de 1 heure avec la méthode des blocs : combien de blocs, combien de minutes de travail, et quelle tâche dans chaque bloc ? <em>(2 blocs ; 50 min ; ex. : leçon d'histoire, exercices de maths.)</em></p>",
    quiz: A.qcm([
      ["Les activités du service d'orientation sont :", "ouvertes à tous les élèves", "des punitions", "réservées aux redoublants", "Pour tous."],
      ["Une causerie éducative parle par exemple de :", "santé et discipline", "football seulement", "notes de maths", "Activité collective."],
      ["Les tests psychotechniques mesurent :", "les intérêts et les aptitudes", "la taille", "le poids", "But."],
      ["Un entretien avec le conseiller est :", "confidentiel", "affiché au tableau", "payant", "Confidentialité."],
      ["120 minutes en blocs de 30 font :", "4 blocs", "3 blocs", "6 blocs", "120 ÷ 30."],
      ["4 blocs de 25 minutes de travail font :", "100 minutes", "120 minutes", "25 minutes", "4 × 25."],
      ["100 minutes sur 120 représentent environ :", "83 %", "100 %", "50 %", "100 ÷ 120 × 100."],
      ["Pendant un bloc de travail, on :", "range son téléphone", "regarde des vidéos", "change de tâche sans arrêt", "Concentration."],
      ["Les trois buts du service :", "apprendre, se connaître, choisir", "punir, noter, exclure", "vendre, acheter, louer", "Buts."],
      ["Pour profiter d'une séance, on :", "pose des questions et note les conseils", "dort", "part avant la fin", "Participer."]
    ])
  });

  /* ═══════════ 6e ORIENTATION r3 — LES SERVICES ADAPTÉS AUX ÉLÈVES ═══════════ */
  var SERVICES = [["infirmerie", "#E53935", -150, -50], ["surveillance générale", K.NUIT, -40, -60], ["bibliothèque", K.VIOLET, 80, -55], ["économat", K.OR, 170, 30], ["orientation-conseil", K.VERT, -150, 60]];
  function college3D() {
    var o = [sol(460, 300, "#CFD8DC", "#ECEFF1"), { f: "boite", c: [10, 1, 10], d: [200, 2, 80], coul: "#A5D6A7", dessus: "#C8E6C9" }];
    SERVICES.forEach(function (s, i) { o.push({ f: "boite", c: [s[2], 22 + (i % 2) * 6, s[3]], d: [80, 44 + (i % 2) * 12, 56], coul: s[1], dessus: "#ECEFF1", ec: [s[2] * 0.25, 20, s[3] * 0.25] }); });
    o.push({ f: "cylindre", c: [20, 0, 10], r: 7, r2: 5, h: 24, n: 12, coul: K.BLEU }, { f: "sphere", c: [20, 31, 10], r: 7, coul: "#8D5524" });
    return o;
  }
  A.poser("6e-orientation-services", {
    c: "6e", m: "orientation", rang: 3, titre: "Les services adaptés aux élèves", duree: 40,
    accroche: "Mardi, Ewane accumule les ennuis : fièvre en plein cours de maths, carte d'élève perdue à la récréation, et un exposé à préparer pour le lendemain, sans livre. Il pense aller tout raconter au proviseur.",
    intro: "La journée difficile d'Ewane au collège de Nkongsamba est ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["citer les services d'aide aux élèves", "dire à quel service s'adresser selon le besoin", "lire un tableau d'horaires et calculer un temps disponible", "respecter les règles de ces services"],
    enquete: {
      titre: "La journée d'Ewane",
      svg: A.svg(640, 200, "Trois vignettes : un élève fiévreux en classe, une carte d'élève perdue dans la cour, un élève devant des étagères de livres",
        rect(0, 0, 640, 200, "#F5F7FB") + [["10 h : fièvre en maths", K.ROUGE], ["11 h 30 : carte d'élève perdue", K.NUIT], ["15 h 30 : un livre pour l'exposé", K.VIOLET]].map(function (v, i) {
          var x = 20 + i * 210; return rect(x, 20, 190, 160, "#fff", { rx: 12, st: v[1] }) + txt(x + 95, 46, v[0], { s: 11.5, c: v[1] }) + perso(x + 95, 160, K.BLEU, 1.1); }).join("") +
        "<path d='M115 96l8 -14l8 14' stroke='" + K.ROUGE + "' stroke-width='3' fill='none'/>" + rect(330, 140, 40, 24, "#ECEFF1", { st: K.NUIT }) + rect(500, 60, 100, 8, "#8D6E63") + rect(500, 90, 100, 8, "#8D6E63")),
      legende: "Trois problèmes en une journée.",
      contexte: "<p>Ewane, en 6e au collège de Nkongsamba, a de la <strong>fièvre</strong> pendant le cours de mathématiques ; à la récréation, il perd sa <strong>carte d'élève</strong> ; à 15 h 30, à la fin des cours, il doit trouver un <strong>livre</strong> pour son exposé du lendemain. Il veut tout raconter au proviseur. Un camarade lui dit : « Va à l'infirmerie pour tout, ils s'occupent de tout. »</p>",
      documents: [{ t: "Les horaires des services du collège", html: tableau(["Service", "Horaires"], [["infirmerie", "7 h 30 – 16 h"], ["surveillance générale", "7 h – 17 h"], ["bibliothèque", "8 h – 17 h"], ["économat", "8 h – 12 h"], ["orientation-conseil", "8 h – 15 h"]]) }],
      question: "À quels services Ewane doit-il s'adresser, et dans quel ordre, pour régler ses trois problèmes ?",
      tache: "Cite les services d'aide aux élèves, associe chaque problème au bon service et vérifie les horaires.",
      hypotheses: ["Ewane : il faut tout raconter au proviseur, qui règle tout lui-même.", "Un camarade : l'infirmerie s'occupe de tous les problèmes des élèves.", "La surveillante : chaque besoin a son service ; il faut savoir à qui s'adresser et à quelle heure."]
    },
    parties: [
      { t: "Les services de santé et d'écoute",
        html: tableau(["Service", "Rôle"], [["infirmerie", "premiers soins, malaises, blessures légères"], ["service d'orientation-conseil", "écoute, difficultés scolaires ou personnelles, choix d'études"], ["service social (s'il existe)", "aide aux élèves en difficulté matérielle"]]) +
          methode("Aller à l'infirmerie pendant un cours", ["prévenir l'enseignant ;", "y aller accompagné si on ne se sent pas bien ;", "suivre les consignes de l'infirmier (repos, appel des parents)."]) +
          ex("La fièvre d'Ewane", "À 10 h, il prévient le professeur de mathématiques et va à l'<strong>infirmerie</strong> (ouverte de 7 h 30 à 16 h). C'est le bon service pour la fièvre, pas pour la carte d'élève.") +
          formule("malade → infirmerie · en difficulté, besoin d'écoute → orientation-conseil"),
        planches: [A.pl3("Le plan du collège", "Fais tourner le collège, puis écarte les bâtiments : chaque service a son local. Ewane (en bleu) est au centre de la cour.",
          { h: 300, rx: -32, ry: 24, echelle: 0.95, dy: 20, alt: "Maquette d'un collège avec cinq bâtiments colorés autour d'une cour", eclate: "Écarter les bâtiments", objets: college3D(),
            etiquettes: SERVICES.map(function (s, i) { return { p: [s[2], 46 + (i % 2) * 12, s[3]], t: s[0], cote: s[2] < 0 ? "g" : "d", ec: [s[2] * 0.25, 20, s[3] * 0.25] }; }) })],
        fil: { html: "<p>L'infirmerie soigne : elle ne s'occupe ni des cartes d'élève ni des livres. Chaque problème d'Ewane relève d'un service différent.</p>", verdicts: [[1, "rejetee", "L'infirmerie soigne ; carte d'élève et livres relèvent d'autres services."]] },
        retenir: "Malade → infirmerie ; en difficulté → orientation-conseil." },
      { t: "Les services de vie scolaire et d'étude",
        html: tableau(["Service", "Rôle"], [["surveillance générale", "discipline, absences, retards, cartes d'élève"], ["bibliothèque, CDI", "livres, dictionnaires, lecture, recherches"], ["salle informatique", "initiation et recherches sur ordinateur"], ["économat, intendance", "frais exigibles, reçus"], ["associations, clubs", "sport, journal, santé, environnement"]]) +
          formule("Temps disponible = heure de fermeture − heure d'arrivée") +
          ex("La carte d'élève", "Ewane va à la <strong>surveillance générale</strong> à la récréation : ouverte de 7 h à 17 h, elle gère les cartes d'élève.") +
          ex("Le livre pour l'exposé", "Fin des cours à 15 h 30, bibliothèque fermée à 17 h : 17 h − 15 h 30 = <strong>1 h 30</strong> pour chercher et emprunter le livre. L'orientation-conseil, elle, ferme à 15 h : trop tard ce jour-là."),
        planches: [A.pl2("Les horaires du jour", "Barres d'ouverture des services entre 7 h et 17 h ; la ligne rouge marque 15 h 30, la fin des cours d'Ewane.", 640, 230, "Diagramme des horaires d'ouverture des cinq services avec une ligne à 15 h 30",
          (function () {
            var s = "", H = [["infirmerie", 7.5, 16, "#E53935"], ["surveillance", 7, 17, K.NUIT], ["bibliothèque", 8, 17, K.VIOLET], ["économat", 8, 12, K.OR], ["orientation", 8, 15, K.VERT]], X = function (h) { return 160 + (h - 7) * 44; };
            for (var h = 7; h <= 17; h++) s += seg(X(h), 20, X(h), 205, "#ECEFF1", 1) + txt(X(h), 220, h + " h", { s: 10, c: K.GRIS });
            H.forEach(function (d, i) { var y = 28 + i * 36; s += txt(150, y + 18, d[0], { s: 12, a: "end" }) + rect(X(d[1]), y, X(d[2]) - X(d[1]), 24, d[3], { rx: 5 }); });
            return s + seg(X(15.5), 18, X(15.5), 205, K.ROUGE, 2.5) + txt(X(15.5) + 4, 16, "15 h 30", { s: 11, c: K.ROUGE, a: "start" });
          })())],
        fil: { html: "<p>Le proviseur dirige l'établissement, mais il ne délivre pas les cartes d'élève et ne prête pas les livres : ce sont la surveillance générale et la bibliothèque qui le font. Aller directement au bon service fait gagner du temps.</p>", verdicts: [[0, "rejetee", "Chaque besoin a son service : surveillance pour la carte, bibliothèque pour le livre."]] },
        retenir: "Chaque besoin a son service." },
      { t: "Les bons réflexes",
        html: methode("Avant d'aller dans un service", ["identifier son besoin (santé, carte, livre, frais, écoute) ;", "trouver le service correspondant ;", "vérifier les horaires ;", "respecter les règles du service."]) +
          tableau(["Règle", "Pourquoi ?"], [["respecter les horaires d'ouverture", "le personnel a d'autres tâches"], ["rendre les livres à temps et en bon état", "d'autres élèves en ont besoin"], ["prévenir l'enseignant avant l'infirmerie", "il est responsable de l'élève"], ["garder les reçus de paiement", "preuve en cas de contestation"]]) +
          attention("Ne pas rester seul avec un problème : il existe toujours un <strong>adulte responsable</strong> à qui parler.") +
          astuce("Trois questions : <strong>Quoi ?</strong> (mon besoin) <strong>Où ?</strong> (le service) <strong>Quand ?</strong> (les horaires)."),
        planches: [A.pl2("Le parcours d'Ewane", "Trois problèmes, trois services, dans l'ordre de la journée.", 640, 180, "Trois étapes horodatées reliées par des flèches : infirmerie, surveillance générale, bibliothèque",
          (function () {
            var s = "", E = [["10 h", "infirmerie", "fièvre", "#E53935"], ["11 h 30", "surveillance générale", "carte d'élève", K.NUIT], ["15 h 30", "bibliothèque", "livre (1 h 30)", K.VIOLET]];
            E.forEach(function (e, i) { var x = 20 + i * 210; s += rect(x, 40, 190, 100, e[3], { rx: 12 }) + txt(x + 95, 68, e[0], { s: 13, c: "#fff" }) + txt(x + 95, 96, e[1], { s: 12.5, c: "#fff" }) + txt(x + 95, 120, e[2], { s: 11.5, c: "#fff" }); if (i < 2) s += A.fleche(x + 192, 90, x + 208, 90, K.GRIS); });
            return s;
          })())],
        fil: { html: "<p>La surveillante avait raison : chaque besoin a son service, et il faut connaître les horaires. Ewane va à l'infirmerie à 10 h, à la surveillance générale à 11 h 30 et à la bibliothèque à 15 h 30, où il a 1 h 30 avant la fermeture.</p>", verdicts: [[2, "validee", "Le bon service, au bon moment : infirmerie, surveillance, bibliothèque."]] },
        retenir: "Demander de l'aide au bon service est un bon réflexe." }
    ],
    denouement: {
      titre: "Trois problèmes, trois services",
      etapes: ["L'infirmerie soigne la fièvre, rien d'autre (indice 1).", "Carte d'élève à la surveillance générale ; livre à la bibliothèque, ouverte encore 1 h 30 (indice 2).", "Quoi, où, quand : le bon service au bon moment (indice 3)."],
      formules: [F("Fièvre (10 h)", "santé", "infirmerie"), F("Carte d'élève (11 h 30)", "vie scolaire", "surveillance générale"), F("Livre (15 h 30)", "étude", "bibliothèque"), F("Temps à la bibliothèque", "17 h − 15 h 30", "1 h 30")],
      reponse: "<p>Ewane n'a pas besoin d'aller chez le proviseur, et l'infirmerie ne s'occupe pas de tout : <strong>chaque besoin a son service</strong>. Pour la <strong>fièvre</strong>, il prévient son professeur et va à l'<strong>infirmerie</strong>. Pour la <strong>carte d'élève</strong> perdue, il s'adresse à la <strong>surveillance générale</strong>. Pour le <strong>livre</strong> de son exposé, il va à la <strong>bibliothèque</strong> après les cours : fermeture à 17 h, il dispose de 17 h − 15 h 30 = <strong>1 h 30</strong>. S'il a une difficulté personnelle, il peut aussi voir le <strong>service d'orientation-conseil</strong>, mais avant 15 h.</p>",
      transfert: "<p>Amina doit payer un reste de frais exigibles et finit les cours à 11 h 15. L'économat ferme à 12 h. À quel service va-t-elle, et combien de temps a-t-elle ? <em>(économat ; 12 h − 11 h 15 = 45 min ; garder le reçu.)</em></p>"
    },
    apc: { situation: "Un élève a de la fièvre en cours, perd sa carte d'élève et cherche un livre pour son exposé.", tache: "Indique-lui le service à qui s'adresser pour chacun de ses problèmes." },
    revision: ["Infirmerie : soins.", "Orientation-conseil : écoute et choix d'études.", "Surveillance générale : discipline, absences, carte d'élève.", "Bibliothèque : livres et recherches ; économat : frais et reçus.", "Temps disponible = fermeture − arrivée."],
    exo: "<p>Pour chaque situation, indique le service : un camarade s'est blessé au sport ; tu veux t'inscrire au club journal ; tu as été absent hier ; tu veux un dictionnaire. <em>(infirmerie ; club ou association ; surveillance générale ; bibliothèque.)</em></p>",
    quiz: A.qcm([
      ["Pour une fièvre en cours, on va à :", "l'infirmerie", "l'économat", "la bibliothèque", "Santé."],
      ["Pour une carte d'élève perdue, on va à :", "la surveillance générale", "l'infirmerie", "la salle informatique", "Vie scolaire."],
      ["Pour emprunter un livre, on va à :", "la bibliothèque", "l'économat", "l'infirmerie", "Étude."],
      ["Pour payer les frais exigibles, on va à :", "l'économat", "la bibliothèque", "l'infirmerie", "Frais."],
      ["Pour une difficulté personnelle, on va voir :", "le conseiller d'orientation", "le gardien", "le cuisinier", "Écoute."],
      ["Bibliothèque fermée à 17 h, arrivée à 15 h 30 : temps disponible", "1 h 30", "2 h 30", "30 min", "17 h − 15 h 30."],
      ["Avant d'aller à l'infirmerie pendant un cours, on :", "prévient l'enseignant", "part sans rien dire", "attend la fin de l'année", "Règle."],
      ["Après avoir payé les frais, on :", "garde son reçu", "jette le reçu", "le donne à un ami", "Preuve."],
      ["Les livres empruntés doivent être rendus :", "à temps et en bon état", "quand on veut", "jamais", "Règle."],
      ["Les trois questions avant d'aller dans un service :", "quoi, où, quand", "qui, combien, pourquoi pas", "rien", "Méthode."]
    ])
  });

  /* ═══════════ 5e ORIENTATION r1 — PRÉSENTATION DU SERVICE D'ORIENTATION ═══════════ */
  var AVANT = [6, 8, 7], APRES = [9, 11, 10];
  function progres3D() {
    var o = [sol(460, 200)], i;
    for (i = 0; i < 3; i++) { o.push({ f: "boite", c: [-170 + i * 50, AVANT[i] * 5, 0], d: [36, AVANT[i] * 10, 50], coul: "#EF9A9A", dessus: "#FFCDD2" }); o.push({ f: "boite", c: [50 + i * 50, APRES[i] * 5, 0], d: [36, APRES[i] * 10, 50], coul: K.VERT, dessus: "#A5D6A7" }); }
    o.push({ f: "boite", c: [-20, 50, -40], d: [400, 1, 2], coul: K.GRIS, dessus: K.GRIS });
    return o;
  }
  A.poser("5e-orientation-service", {
    c: "5e", m: "orientation", rang: 1, titre: "Présentation du service d'orientation : formation et services", duree: 40,
    accroche: "Ali vient d'arriver en 5e au lycée de Garoua. En mathématiques : 6, 8 et 7. À la maison, ses parents se séparent. Il ne parle à personne. « Le conseiller d'orientation ? C'est pour choisir sa série en 3e », lui dit un camarade.",
    intro: "Le premier trimestre d'Ali, puis les trois mois de suivi avec le conseiller d'orientation, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["présenter le service d'orientation-conseil et ses partenaires", "distinguer activités de formation et services individuels", "mesurer une progression (moyenne, écart, pourcentage)", "savoir solliciter le service"],
    enquete: {
      titre: "Ali, nouvel élève",
      svg: A.svg(640, 200, "Un élève seul sur un banc de la cour, une copie de mathématiques notée 7 sur 20 posée à côté de lui",
        rect(0, 0, 640, 200, "#F5F7FB") + rect(0, 160, 640, 40, "#D7CCC8") + rect(230, 130, 180, 12, "#8D6E63") + rect(240, 142, 8, 20, "#6D4C41") + rect(392, 142, 8, 20, "#6D4C41") + perso(300, 130, K.BLEU, 1.1) +
        rect(340, 108, 50, 22, "#fff", { st: K.GRIS }) + txt(365, 123, "7/20", { s: 12, c: K.ROUGE }) + perso(520, 160, K.ORANGE) + perso(560, 160, K.VIOLET) + txt(540, 100, "les autres jouent", { s: 11.5, c: K.GRIS }) + txt(320, 40, "Ali, seul à la récréation", { s: 13 })),
      legende: "Ali, nouvel élève, seul avec ses difficultés.",
      contexte: "<p>Ali, arrivé en 5e en cours d'année, a des notes faibles en mathématiques (6, 8, 7) et vit une période difficile à la maison. Il ne sait pas à qui en parler. Un camarade affirme : « Le conseiller d'orientation, c'est seulement pour choisir sa série en 3e. » Un autre : « Si tu vas le voir, tout le collège va savoir tes problèmes. » Son professeur principal lui conseille pourtant d'y aller.</p>",
      documents: [{ t: "Les notes de mathématiques d'Ali", html: tableau(["Période", "Notes"], [["1er trimestre, avant le suivi", "6 ; 8 ; 7"], ["après 3 mois de suivi", "9 ; 11 ; 10"]]) }],
      question: "Le service d'orientation peut-il aider Ali, et de quelle manière ?",
      tache: "Présente le service d'orientation-conseil, distingue ses activités de formation et ses services, puis mesure la progression d'Ali.",
      hypotheses: ["Un camarade : le service d'orientation ne sert qu'à choisir sa série en 3e.", "Un autre : ce qu'on dit au conseiller est répété à tout le collège.", "Le professeur principal : le service accompagne les apprentissages, écoute les difficultés, conseille les parents ; il est gratuit et confidentiel."]
    },
    parties: [
      { t: "Le service d'orientation-conseil",
        html: def("Service d'orientation-conseil", "Service de l'établissement animé par un ou plusieurs <strong>conseillers d'orientation</strong>, qui travaillent avec l'administration, les enseignants et les parents.") +
          tableau(["Mission", "Exemple"], [["accompagner les apprentissages", "méthodes de travail, suivi en mathématiques"], ["aider l'élève à se connaître", "tests d'intérêts, entretiens"], ["informer sur les études et les métiers", "séances sur les filières"], ["écouter les difficultés", "problèmes familiaux, personnels"]]) +
          formule("apprendre + se connaître + s'informer + être écouté") +
          ex("Pour Ali", "Deux missions le concernent directement : l'<strong>accompagnement</strong> en mathématiques et l'<strong>écoute</strong> de ses difficultés familiales. Le choix de série viendra plus tard."),
        planches: [A.pl2("Le conseiller et ses partenaires", "Le conseiller d'orientation travaille avec l'administration, les enseignants et les parents, autour de l'élève.", 640, 200, "L'élève au centre, le conseiller relié à l'administration, aux enseignants et aux parents",
          (function () {
            var s = "<circle cx='320' cy='100' r='34' fill='" + K.BLEU + "'/>" + txt(320, 105, "Ali", { s: 13, c: "#fff" });
            [["conseiller", 320, 24, K.VERT], ["administration", 110, 100, K.NUIT], ["enseignants", 530, 100, K.VIOLET], ["parents", 320, 176, K.ORANGE]].forEach(function (p) { s += seg(320, 100, p[1], p[2], "#CFD8DC", 2) + rect(p[1] - 62, p[2] - 16, 124, 32, p[3], { rx: 16 }) + txt(p[1], p[2] + 5, p[0], { s: 12, c: "#fff" }); });
            return s;
          })())],
        fil: { html: "<p>Le service accompagne les apprentissages et écoute les difficultés : il ne sert pas seulement à choisir sa série en 3e. Ali peut y trouver de l'aide dès la 5e.</p>", verdicts: [[0, "rejetee", "Le service accompagne aussi les apprentissages et écoute les difficultés, dès la 5e."]] },
        retenir: "Apprendre, se connaître, s'informer, être écouté." },
      { t: "Activités de formation et services",
        html: tableau(["Activités de formation (collectives)", "Pour qui ?"], [["cours d'orientation", "toute la classe"], ["séances d'information", "groupes d'élèves (classes d'examen, filières)"], ["causeries éducatives", "groupes, sur la santé, la discipline"], ["tests", "élèves volontaires ou classes ciblées"]]) +
          tableau(["Services (individuels)", "Pour quoi ?"], [["entretien individuel", "difficultés scolaires, familiales, personnelles"], ["suivi psychopédagogique", "progresser sur plusieurs semaines"], ["conseil aux parents", "accompagner l'élève à la maison"], ["aide au choix d'orientation", "préparer la série, la filière"]]) +
          attention("Le service est <strong>gratuit</strong> et <strong>confidentiel</strong> : ce qui est dit au conseiller n'est pas répété aux camarades.") +
          methode("Obtenir un rendez-vous", ["passer au bureau du conseiller ;", "ou demander au professeur principal ;", "préparer en deux ou trois phrases ce qu'on veut dire."]),
        planches: [A.pl2("Pour tous, pour chacun", "Les activités de formation s'adressent à des groupes ; les services répondent à la situation de chaque élève, en toute confidentialité.", 640, 190, "Deux colonnes : activités de formation pour tous, services pour chacun avec un cadenas",
          rect(30, 30, 270, 140, "#E3F2FD", { rx: 12, st: K.BLEU }) + txt(165, 56, "formation : pour tous", { s: 13, c: K.BLEU }) + ["cours d'orientation", "séances d'information", "causeries, tests"].map(function (t, i) { return txt(165, 88 + i * 26, t, { s: 12 }); }).join("") +
          rect(340, 30, 270, 140, "#E8F5E9", { rx: 12, st: K.VERT }) + txt(475, 56, "services : pour chacun", { s: 13, c: K.VERT }) + ["entretien, suivi", "conseil aux parents", "aide au choix"].map(function (t, i) { return txt(475, 88 + i * 26, t, { s: 12 }); }).join("") +
          rect(585, 140, 18, 14, K.NUIT, { rx: 2 }) + "<path d='M588 140v-6a6 6 0 0 1 12 0v6' stroke='" + K.NUIT + "' stroke-width='2.5' fill='none'/>")],
        fil: { html: "<p>Le service est confidentiel : ce qu'Ali confie au conseiller ne sera pas répété à ses camarades. Il peut parler de ses difficultés familiales sans crainte.</p>", verdicts: [[1, "rejetee", "Le service est confidentiel : rien n'est répété aux camarades."]] },
        retenir: "Le service est gratuit et confidentiel." },
      { t: "Mesurer l'effet d'un suivi",
        html: formule("Moyenne = somme ÷ nombre · Écart = moyenne après − moyenne avant · Progression = écart ÷ moyenne avant × 100") +
          ex("Les notes d'Ali", "Avant le suivi : (6 + 8 + 7) ÷ 3 = <strong>7</strong>. Après 3 mois : (9 + 11 + 10) ÷ 3 = <strong>10</strong>. Écart : 10 − 7 = <strong>3 points</strong>. Progression : 3 ÷ 7 × 100 ≈ <strong>43 %</strong>.") +
          "<p>Pendant le suivi, le conseiller a aidé Ali à organiser son travail, l'a écouté sur sa situation familiale et a reçu sa mère pour décider ensemble de la façon de l'accompagner à la maison.</p>" +
          attention("Les notes ne disent pas tout : Ali parle de nouveau à ses camarades, ce qui compte aussi.") +
          astuce("Un suivi, c'est comme un entraînement : on mesure au départ, on travaille, on mesure à l'arrivée."),
        planches: [A.pl3("Avant et après le suivi", "Fais tourner les colonnes : à gauche, les trois notes d'Ali avant le suivi (6, 8, 7) ; à droite, après (9, 11, 10). La ligne grise marque la moyenne de 10.",
          { h: 290, rx: -24, ry: 22, echelle: 1.0, dy: 40, alt: "Trois colonnes rouges basses et trois colonnes vertes plus hautes, avec une ligne de repère", objets: progres3D(),
            etiquettes: [{ p: [-120, 44, 0], t: "avant : moyenne 7", cote: "g" }, { p: [150, 104, 0], t: "après : moyenne 10", cote: "d" }, { p: [-210, 50, -40], t: "10 sur 20", cote: "g" }] })],
        fil: { html: "<p>Le professeur principal avait raison : le service accompagne les apprentissages, écoute, conseille les parents, gratuitement et en toute confidentialité. En trois mois, la moyenne d'Ali passe de 7 à 10, environ 43 % de progrès.</p>", verdicts: [[2, "validee", "Accompagnement, écoute, conseil aux parents ; moyenne de 7 à 10."]] },
        retenir: "Un suivi se mesure : moyenne avant, moyenne après." }
    ],
    denouement: {
      titre: "Ali a bien fait de frapper à la porte",
      etapes: ["Le service ne sert pas qu'au choix de série : il accompagne et écoute (indice 1).", "Activités pour tous, services pour chacun, gratuits et confidentiels (indice 2).", "Moyenne de 7 à 10 en trois mois, soit environ 43 % de progrès (indice 3)."],
      formules: [F("Moyenne avant", "(6 + 8 + 7) ÷ 3", "7"), F("Moyenne après", "(9 + 11 + 10) ÷ 3", "10"), F("Écart", "10 − 7", "3 points"), F("Progression", "3 ÷ 7 × 100", "≈ 43 %")],
      reponse: "<p>Le <strong>service d'orientation-conseil</strong>, animé par le conseiller d'orientation avec l'administration, les enseignants et les parents, ne sert pas seulement à choisir une série. Il propose des <strong>activités de formation</strong> pour tous (cours d'orientation, séances d'information, causeries, tests) et des <strong>services</strong> pour chacun : entretien individuel, suivi, conseil aux parents, aide au choix. Il est <strong>gratuit</strong> et <strong>confidentiel</strong>. Pour Ali, un entretien puis un suivi de trois mois ont fait passer sa moyenne de mathématiques de <strong>7 à 10</strong>, environ 43 % de progrès, et l'ont aidé à traverser sa situation familiale.</p>",
      transfert: "<p>Après un suivi, les notes de Mireille passent de 8, 9, 10 à 11, 12, 13. Calcule ses deux moyennes, l'écart et la progression en pourcentage. <em>(9 ; 12 ; 3 points ; 3 ÷ 9 × 100 ≈ 33 %.)</em></p>"
    },
    apc: { situation: "Un nouvel élève de 5e a des difficultés en mathématiques et des problèmes à la maison ; il ne sait pas à qui en parler.", tache: "Explique-lui ce que le service d'orientation peut faire pour lui." },
    revision: ["Service d'orientation-conseil : conseillers, avec administration, enseignants, parents.", "Missions : apprendre, se connaître, s'informer, être écouté.", "Formation (collective) : cours, séances, causeries, tests.", "Services (individuels) : entretien, suivi, conseil aux parents, aide au choix.", "Gratuit et confidentiel ; progression = écart ÷ moyenne avant × 100."],
    exo: "<p>Écris à Ali un message de quatre phrases qui lui explique comment obtenir un rendez-vous avec le conseiller et pourquoi il peut parler sans crainte.</p>",
    quiz: A.qcm([
      ["Le service d'orientation sert :", "à apprendre, se connaître, s'informer, être écouté", "seulement à choisir sa série", "à punir", "Missions."],
      ["Le conseiller travaille avec :", "l'administration, les enseignants, les parents", "personne", "les commerçants", "Partenaires."],
      ["Un cours d'orientation est une activité :", "collective", "individuelle", "payante", "Formation."],
      ["Un entretien individuel est :", "un service confidentiel", "une activité de toute la classe", "une sanction", "Service."],
      ["Le service d'orientation est :", "gratuit et confidentiel", "payant", "public pour tous", "Règle."],
      ["Moyenne de 6, 8 et 7 :", "7", "21", "8", "(6 + 8 + 7) ÷ 3."],
      ["Moyenne de 9, 11 et 10 :", "10", "30", "11", "(9 + 11 + 10) ÷ 3."],
      ["De 7 à 10, l'écart est de :", "3 points", "17 points", "10 points", "10 − 7."],
      ["Une progression de 3 points sur 7 représente environ :", "43 %", "30 %", "70 %", "3 ÷ 7 × 100."],
      ["Pour obtenir un rendez-vous avec le conseiller, on peut :", "demander au professeur principal", "attendre la Terminale", "écrire au ministre", "Méthode."]
    ])
  });
})();
