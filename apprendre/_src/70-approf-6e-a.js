/* Leçons APPROFONDIES — lot 1a (22/12/2026) : 6e Sciences r1, r2, r3 ; 5e Mathématiques r2.
   Remplacent les versions courtes de 65-inter-6e.js et 66-inter-5e-a.js. Outils : 70-approf-00-outils.js. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau, point = A.point, ligne = A.ligne;
  var MOIS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

  /* ═══════════ 6e SCIENCES r1 — LE CLIMAT ET LA PRODUCTION VÉGÉTALE ═══════════ */
  var PG = [0, 0, 3, 30, 110, 150, 190, 230, 180, 60, 2, 0], TG = [27, 29, 32, 33, 31, 28, 27, 26, 27, 28, 28, 27];
  var PB = [20, 50, 130, 180, 200, 200, 220, 230, 250, 200, 50, 20];
  function champs3D() {
    var o = [], k;
    o.push({ f: "boite", c: [-150, -6, 0], d: [220, 12, 160], coul: "#C9A46A", dessus: "#E2C48F" });
    o.push({ f: "boite", c: [150, -6, 0], d: [220, 12, 160], coul: "#5D4037", dessus: "#6D4C41" });
    for (k = 0; k < 9; k++) {
      var x = -220 + (k % 3) * 70, z = -50 + Math.floor(k / 3) * 50;
      o.push({ f: "cone", c: [x, 0, z], r: 4, h: 10, coul: "#A1887F" });
      var X = 80 + (k % 3) * 70;
      o.push({ f: "cylindre", c: [X, 0, z], r: 3, h: 90, n: 6, coul: "#558B2F" });
      o.push({ f: "boite", c: [X + 10, 50, z], d: [22, 3, 5], coul: "#7CB342" });
      o.push({ f: "boite", c: [X - 10, 70, z], d: [22, 3, 5], coul: "#7CB342" });
      o.push({ f: "cylindre", c: [X + 4, 58, z + 4], r: 5, h: 18, n: 8, coul: "#FBC02D" });
    }
    o.push({ f: "sphere", c: [-150, 190, -40], r: 30, coul: "#FFB300" });
    [[120, 200], [150, 210], [180, 200], [150, 190]].forEach(function (p) { o.push({ f: "sphere", c: [p[0], p[1], -40], r: 24, coul: "#90A4AE" }); });
    [[110, 150], [140, 130], [170, 155], [195, 135]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], p[1], -40], r: 2, h: 14, n: 5, coul: "#42A5F5" }); });
    return o;
  }
  A.poser("6e-sciences-climat", {
    c: "6e", m: "sciences", rang: 1, titre: "L'influence du climat sur la production végétale", duree: 40,
    accroche: "Même semence, même jour de semis : à Bafoussam, le maïs de Tante Mireille pousse ; à Garoua, celui de Tante Aïssatou sèche sur place. Pourquoi ?",
    intro: "Deux sœurs, deux champs de maïs, deux climats : c'est ton fil rouge. À chaque partie, un indice t'aide à trancher entre trois explications.",
    objectifs: ["nommer les éléments du climat", "calculer un total de pluies et une température moyenne", "reconnaître un mois sec et un mois humide", "choisir la bonne période de semis"],
    enquete: {
      titre: "Le maïs qui n'a pas levé à Garoua",
      svg: A.svg(640, 210, "À gauche un champ sec et craquelé sous le soleil à Garoua, à droite un champ de maïs vert sous la pluie à Bafoussam",
        rect(0, 0, 320, 210, "#FFF3D6") + rect(320, 0, 320, 210, "#E3EEF7") + "<circle cx='70' cy='45' r='26' fill='#FFB300'/>" +
        rect(0, 150, 320, 60, "#D7B98A") + [40, 110, 180, 250].map(function (x) { return "<path d='M" + x + " 165l12 10l-6 12l14 8' stroke='#8D6E63' stroke-width='2' fill='none'/>" + "<path d='M" + (x + 20) + " 152l-3 -8l6 0Z' fill='#A1887F'/>"; }).join("") +
        "<ellipse cx='470' cy='40' rx='70' ry='22' fill='#90A4AE'/>" + [430, 460, 490, 520].map(function (x) { return seg(x, 66, x - 6, 84, "#42A5F5", 2); }).join("") + rect(320, 150, 320, 60, "#6D4C41") +
        [360, 410, 460, 510, 560, 600].map(function (x) { return seg(x, 150, x, 92, "#558B2F", 3) + "<path d='M" + x + " 118q16 -6 22 -18M" + x + " 106q-16 -4 -20 -16' stroke='#7CB342' stroke-width='3' fill='none'/>"; }).join("") +
        txt(160, 200, "Garoua (Nord)", { s: 12, c: "#5D4037" }) + txt(480, 200, "Bafoussam (Ouest)", { s: 12, c: "#fff" }) + A.bulle(150, 20, 150, "Semé le 10 mars…", "#F7C948")),
      legende: "Le 10 mars, les deux sœurs sèment la même variété de maïs, achetée au même magasin.",
      contexte: "<p>Tante Aïssatou habite Garoua, dans le Nord ; sa sœur Mireille habite Bafoussam, dans l'Ouest. Le <strong>10 mars</strong>, elles sèment le même jour la même variété de maïs, achetée au même magasin. Trois semaines plus tard, le champ de Bafoussam est vert ; à Garoua, rien n'a levé, et les quelques pousses ont séché. Ton cousin a recopié les relevés de la météo des deux villes.</p>",
      documents: [{ t: "Les pluies (mm) et la température (°C) à Garoua", html: tableau(["Mois"].concat(MOIS), [["Pluie"].concat(PG), ["T (°C)"].concat(TG)]) },
        { t: "Les pluies (mm) à Bafoussam", html: tableau(["Mois"].concat(MOIS), [["Pluie"].concat(PB)]) + "<p>À Bafoussam, la température reste proche de <strong>20 °C</strong> toute l'année. Le maïs a besoin d'environ <strong>500 à 800 mm</strong> d'eau pendant son cycle de <strong>4 mois</strong>, et d'une température de 20 à 30 °C.</p>" }],
      question: "Pourquoi le maïs n'a-t-il pas levé à Garoua, et quand Tante Aïssatou doit-elle semer ?",
      tache: "Compare les deux climats, repère les mois secs et humides de Garoua, puis propose une date de semis justifiée par un calcul.",
      hypotheses: ["La grand-mère : la semence de Garoua était mauvaise.", "Le cousin : il fait trop chaud à Garoua, le maïs ne peut pas y pousser.", "Toi : en mars, il ne pleut pas à Garoua ; il faut semer au début de la saison des pluies."]
    },
    parties: [
      { t: "Le climat et ses éléments",
        html: def("Climat", "Ensemble des temps qu'il fait en un lieu, observés pendant de nombreuses années. Ses principaux éléments sont la <strong>température</strong>, les <strong>précipitations</strong> (pluies), l'<strong>ensoleillement</strong> et le <strong>vent</strong>.") +
          formule("Total annuel des pluies = somme des pluies des 12 mois &nbsp;·&nbsp; Température moyenne = somme des 12 températures ÷ 12") +
          ex("Garoua", "Pluies : 0 + 0 + 3 + 30 + 110 + 150 + 190 + 230 + 180 + 60 + 2 + 0 = <strong>955 mm</strong>. Températures : 343 ÷ 12 ≈ <strong>28,6 °C</strong>.") +
          ex("Bafoussam", "Pluies : 20 + 50 + 130 + 180 + 200 + 200 + 220 + 230 + 250 + 200 + 50 + 20 = <strong>1 750 mm</strong>, presque deux fois plus qu'à Garoua.") +
          methode("Lire un relevé climatique", ["repérer l'unité (mm pour les pluies, °C pour la température) ;", "calculer le total des pluies et la moyenne des températures ;", "repérer les mois les plus pluvieux et les mois sans pluie."]) +
          astuce("1 mm de pluie, c'est 1 litre d'eau tombé sur 1 m² de sol."),
        planches: [A.pl3("Deux champs, deux climats", "Fais tourner la scène : à gauche, le champ de Garoua en mars, sol sec et craquelé sous le soleil, pousses mortes ; à droite, le champ de Bafoussam sous la pluie, maïs en épis.",
          { h: 300, rx: -20, ry: 18, echelle: 0.85, dy: 10, alt: "Un champ sec sous le soleil et un champ de maïs vert sous un nuage de pluie", objets: champs3D(),
            etiquettes: [{ p: [-150, 0, 80], t: "Garoua : sol sec" }, { p: [150, 0, 80], t: "Bafoussam : maïs" }, { p: [-150, 220, -40], t: "soleil" }, { p: [190, 215, -40], t: "nuage de pluie", cote: "d" }] })],
        fil: { html: "<p>Garoua reçoit 955 mm de pluie par an, Bafoussam 1 750 mm. La même semence a levé à Bafoussam : elle n'était donc pas mauvaise. La différence vient du climat des deux villes.</p>", verdicts: [[0, "rejetee", "La même semence a levé à Bafoussam : elle était bonne."]] },
        retenir: "Climat : température, pluies, ensoleillement, vent, observés sur des années." },
      { t: "Mois secs et mois humides",
        html: def("Mois sec, mois humide", "Un mois est <strong>sec</strong> quand les pluies (en mm) sont inférieures au double de la température (en °C). Sinon, il est <strong>humide</strong>.") +
          formule("Mois sec : P &lt; 2 × T &nbsp;·&nbsp; Mois humide : P ≥ 2 × T") +
          ex("Mars à Garoua", "P = 3 mm et 2 × T = 2 × 32 = 64 ; 3 &lt; 64 : mars est un mois <strong>sec</strong>.") +
          ex("Juin à Garoua", "P = 150 mm et 2 × T = 2 × 28 = 56 ; 150 ≥ 56 : juin est un mois <strong>humide</strong>.") +
          ex("Mars à Bafoussam", "P = 130 mm et 2 × T = 2 × 20 = 40 ; 130 ≥ 40 : mars est déjà <strong>humide</strong> à Bafoussam.") +
          attention("Un mois chaud n'est pas forcément sec : ce qui compte, c'est la pluie comparée à la chaleur, qui fait évaporer l'eau."),
        planches: [A.pl2("Le diagramme ombrothermique de Garoua", "Les barres bleues sont les pluies, la ligne rouge le double de la température. Quand la barre passe au-dessus de la ligne, le mois est humide : de mai à octobre à Garoua.", 640, 260, "Diagramme en barres des pluies de Garoua avec la courbe du double de la température",
          (function () {
            var s = seg(60, 220, 600, 220, K.GRIS, 1.5) + seg(60, 220, 60, 40, K.GRIS, 1.5) + txt(66, 34, "mm", { s: 10.5, c: K.GRIS, a: "start" }), pts = [], k;
            [0, 50, 100, 150, 200].forEach(function (v) { s += seg(56, 220 - v * 0.75, 64, 220 - v * 0.75, K.GRIS, 1.5) + txt(50, 224 - v * 0.75, String(v), { s: 10, c: K.GRIS, a: "end" }); });
            for (k = 0; k < 12; k++) {
              var x = 72 + k * 44, h = PG[k] * 0.75, hum = PG[k] >= 2 * TG[k];
              s += rect(x, 220 - h, 30, h, hum ? K.BLEU : "#90CAF9") + txt(x + 15, 236, MOIS[k], { s: 11, c: hum ? K.BLEU : K.GRIS });
              pts.push([x + 15, (220 - 2 * TG[k] * 0.75).toFixed(1)]);
            }
            s += ligne(pts, K.ROUGE, 3) + txt(600, 160, "2 × T", { s: 11, c: K.ROUGE, a: "end" }) + rect(248, 28, 264, 20, "#E3F2FD", { rx: 6 }) + txt(380, 42, "mois humides : mai à octobre", { s: 11, c: K.BLEU });
            return s;
          })())],
        fil: { html: "<p>En mars, Garoua ne reçoit que 3 mm de pluie pour une température de 32 °C : 3 &lt; 64, c'est un mois sec. Les graines ont manqué d'eau pour germer et les rares pousses ont séché. À Bafoussam, mars est déjà humide (130 ≥ 40). Ce n'est pas la chaleur seule qui gêne : c'est le manque d'eau pendant la saison sèche.</p>", verdicts: [[1, "precisee", "La chaleur n'est pas en cause seule : c'est le manque d'eau en saison sèche (mars : 3 mm)."]] },
        retenir: "Mois sec si P < 2 × T ; à Garoua, les mois humides vont de mai à octobre." },
      { t: "Le climat commande le calendrier agricole",
        html: def("Calendrier agricole", "Ensemble des dates des travaux des champs (préparation, semis, entretien, récolte), réglé sur les saisons du climat local.") +
          formule("Eau reçue pendant le cycle = somme des pluies des mois du cycle") +
          ex("Semis début juin à Garoua", "Cycle de 4 mois : juin, juillet, août, septembre. Pluie reçue : 150 + 190 + 230 + 180 = <strong>750 mm</strong>, dans l'intervalle 500 à 800 mm. Températures : 26 à 28 °C, dans l'intervalle 20 à 30 °C.") +
          ex("Semis en mars à Garoua", "Mars, avril, mai, juin : 3 + 30 + 110 + 150 = <strong>293 mm</strong> seulement, et les premières semaines sans eau du tout.") +
          methode("Choisir une date de semis", ["repérer les mois humides ;", "compter la durée du cycle de la plante ;", "vérifier que la pluie du cycle couvre son besoin ;", "semer quand les pluies sont bien installées."]) +
          attention("Au Nord, la saison des pluies est courte : on préfère des variétés à cycle court (90 à 110 jours) et des cultures adaptées comme le mil, le sorgho, le coton ou l'arachide."),
        planches: [A.pl2("Le calendrier du maïs à Garoua", "Le semis de mars tombe en saison sèche ; le semis de juin profite de quatre mois humides : 750 mm de pluie pendant le cycle.", 640, 190, "Bande des douze mois avec saison sèche en jaune et saison des pluies en bleu, et deux flèches de cycle du maïs",
          (function () {
            var s = "", k;
            for (k = 0; k < 12; k++) { var hum = PG[k] >= 2 * TG[k]; s += rect(40 + k * 48, 70, 46, 40, hum ? "#BBDEFB" : "#FFE0A3") + txt(63 + k * 48, 95, MOIS[k], { s: 12, c: hum ? K.BLEU : "#8D6E63" }); }
            s += A.fleche(112, 140, 300, 140, K.ROUGE) + txt(206, 160, "semis de mars : 293 mm", { s: 11, c: K.ROUGE });
            s += A.fleche(280, 40, 472, 40, K.VERT) + txt(376, 30, "semis de juin : 750 mm", { s: 11, c: K.VERT });
            return s + txt(150, 128, "saison sèche", { s: 10.5, c: "#8D6E63" }) + txt(400, 128, "saison des pluies", { s: 10.5, c: K.BLEU });
          })())],
        fil: { html: "<p>En semant début juin, le maïs reçoit 750 mm de pluie en quatre mois, à 26-28 °C : exactement ce dont il a besoin. Le climat de Garoua permet donc de cultiver le maïs, à condition de suivre son calendrier.</p>", verdicts: [[2, "validee", "Semis de juin : 750 mm en 4 mois, dans le besoin du maïs (500 à 800 mm)."]] },
        retenir: "On sème au début de la saison des pluies, pour que le cycle entier reçoive assez d'eau." }
    ],
    denouement: {
      titre: "Semer en juin à Garoua",
      etapes: ["La même semence a levé à Bafoussam : elle était bonne (indice 1).", "Mars est un mois sec à Garoua : 3 mm contre 2 × 32 = 64 (indice 2).", "Un semis début juin reçoit 750 mm en 4 mois (indice 3)."],
      formules: [F("Total annuel à Garoua", "0 + 0 + 3 + … + 2 + 0", "955 mm"), F("Température moyenne", "343 ÷ 12", "≈ 28,6 °C"), F("Mars", "P = 3 ; 2 × T = 64", "3 < 64 : sec"), F("Juin", "P = 150 ; 2 × T = 56", "150 ≥ 56 : humide"), F("Pluie du cycle juin-septembre", "150 + 190 + 230 + 180", "750 mm")],
      reponse: "<p>La semence n'était pas mauvaise : elle a levé à Bafoussam, où mars est déjà un mois humide (130 mm ≥ 40). À Garoua, mars est un mois sec : 3 mm de pluie pour 32 °C (3 &lt; 64). Les graines n'ont pas eu d'eau pour germer. La chaleur n'est pas le vrai problème : pendant les mois humides (mai à octobre), il fait 26 à 31 °C, ce que le maïs supporte. Tante Aïssatou doit semer <strong>début juin</strong>, quand les pluies sont installées : de juin à septembre, le maïs recevra 150 + 190 + 230 + 180 = 750 mm, dans son besoin de 500 à 800 mm.</p>",
      transfert: "<p>À Bafoussam, novembre reçoit 50 mm et décembre 20 mm, pour 20 °C. Ces mois sont-ils secs ou humides ? <em>(2 × 20 = 40 : novembre humide car 50 ≥ 40 ; décembre sec car 20 &lt; 40.)</em></p>"
    },
    apc: { situation: "Deux sœurs ont semé le même maïs le même jour, l'une à Garoua, l'autre à Bafoussam ; seul le champ de Bafoussam a levé.", tache: "Explique le rôle du climat et propose une date de semis pour Garoua, calcul à l'appui." },
    revision: ["Climat : température, pluies, ensoleillement, vent, sur de longues années.", "Total des pluies = somme des 12 mois ; température moyenne = somme ÷ 12.", "Mois sec si P < 2 × T, humide sinon.", "On sème au début de la saison des pluies ; la pluie du cycle doit couvrir le besoin de la plante."],
    exo: "<p>À Maroua, on relève : juin 80 mm et 31 °C ; juillet 180 mm et 28 °C ; août 220 mm et 27 °C ; septembre 120 mm et 28 °C. Quels mois sont humides ? Quelle pluie reçoit un sorgho semé fin juin pour un cycle de trois mois (juillet à septembre) ? <em>(Doubles des températures : 62, 56, 54 et 56 ; 80, 180, 220 et 120 sont plus grands : les quatre mois sont humides. Pluie du cycle : 180 + 220 + 120 = 520 mm.)</em></p>",
    quiz: A.qcm([
      ["Un élément du climat est :", "la température", "le relief", "la nature du sol", "Température, pluies, ensoleillement, vent."],
      ["Les pluies se mesurent en :", "millimètres", "degrés", "kilogrammes", "1 mm = 1 L d'eau par m²."],
      ["La température moyenne d'un lieu se calcule en :", "divisant la somme des 12 températures par 12", "prenant la plus forte température", "additionnant les pluies", "Moyenne."],
      ["Un mois est sec quand :", "P < 2 × T", "P > 2 × T", "T > 30 °C", "Règle du double."],
      ["À Garoua, mars (3 mm, 32 °C) est un mois :", "sec", "humide", "très pluvieux", "3 < 64."],
      ["Le total des pluies de Garoua est :", "955 mm", "1 750 mm", "343 mm", "Somme des 12 mois."],
      ["Le maïs semé en mars à Garoua n'a pas levé parce que :", "les graines ont manqué d'eau", "la semence était mauvaise", "le sol était trop froid", "Mois sec."],
      ["La meilleure date de semis du maïs à Garoua est :", "début juin", "début mars", "fin novembre", "Début de la saison des pluies."],
      ["De juin à septembre, le maïs de Garoua reçoit :", "750 mm", "293 mm", "955 mm", "150 + 190 + 230 + 180."],
      ["Au Nord, on choisit de préférence des variétés :", "à cycle court", "à cycle très long", "qui ont besoin de beaucoup d'eau", "Saison des pluies courte."]
    ])
  });

  /* ═══════════ 6e SCIENCES r2 — LE SOL ET LA PRODUCTION VÉGÉTALE ═══════════ */
  function bocal3D() {
    var o = [];
    o.push({ f: "cylindre", c: [0, 0, 0], r: 62, h: 8, n: 24, coul: "#8D6E63", dessus: "#795548", ec: [0, 0, 0] });
    o.push({ f: "cylindre", c: [0, 8, 0], r: 60, h: 32, n: 24, coul: "#E0C068", dessus: "#EBCF84", ec: [0, 10, 0] });
    o.push({ f: "cylindre", c: [0, 40, 0], r: 60, h: 16, n: 24, coul: "#A1887F", dessus: "#B09A90", ec: [0, 25, 0] });
    o.push({ f: "cylindre", c: [0, 56, 0], r: 60, h: 8, n: 24, coul: "#BF8F6A", dessus: "#CDA284", ec: [0, 40, 0] });
    o.push({ f: "cylindre", c: [0, 64, 0], r: 60, h: 70, n: 24, coul: "#B3E5FC", dessus: "#D7F0FB", ec: [0, 55, 0] });
    [[-30, 10], [10, -25], [35, 20], [-10, 30]].forEach(function (p) { o.push({ f: "sphere", c: [p[0], 138, p[1]], r: 6, coul: "#3E2723" }); });
    return o;
  }
  A.poser("6e-sciences-sol", {
    c: "6e", m: "sciences", rang: 2, titre: "L'influence du sol sur la production végétale et le choix des sols", duree: 40,
    accroche: "Trois planches du jardin scolaire, trois sols, la même semaine de semis : au bout d'un mois, le maïs mesure 12, 18 ou 35 cm. Lequel est le bon sol ?",
    intro: "Le jardin du club environnement de ton collège sert de fil rouge : trois sols, trois résultats, et trois avis à départager.",
    objectifs: ["nommer les constituants d'un sol", "calculer la part d'un constituant et le pourcentage d'eau retenue", "expliquer pourquoi un sol trop sableux ou trop argileux pousse mal", "choisir un sol selon la culture"],
    enquete: {
      titre: "Les trois planches du jardin scolaire",
      svg: A.svg(640, 200, "Trois planches de jardin : sol jaune sableux avec maïs moyen, sol gris argileux avec flaques et maïs chétif, sol noir humifère avec maïs haut",
        rect(0, 0, 640, 200, "#EEF6E8") + [[30, "#E0C068", 54, "planche 1 : sable"], [235, "#9E9E9E", 36, "planche 2 : argile"], [440, "#4E342E", 105, "planche 3 : terre noire"]].map(function (p) {
          var s = rect(p[0], 130, 170, 40, p[1]) + txt(p[0] + 85, 190, p[3], { s: 11 }), k;
          for (k = 0; k < 4; k++) { var x = p[0] + 25 + k * 40; s += seg(x, 130, x, 130 - p[2], "#558B2F", 3) + "<path d='M" + x + " " + (130 - p[2] / 2) + "q12 -4 16 -14' stroke='#7CB342' stroke-width='3' fill='none'/>"; }
          return s;
        }).join("") + "<ellipse cx='290' cy='136' rx='22' ry='4' fill='#64B5F6'/><ellipse cx='350' cy='138' rx='16' ry='3' fill='#64B5F6'/>"),
      legende: "Le jardin du club environnement : trois planches semées le même jour avec le même maïs, arrosées de la même façon.",
      contexte: "<p>Au club environnement, les élèves ont préparé trois planches avec trois sols différents : du <strong>sable</strong> du bord de la rivière, de l'<strong>argile</strong> grise du bas-fond et de la <strong>terre noire</strong> prise sous les arbres. Même maïs, même jour de semis, même arrosage. Après un mois, ils mesurent les plants et font une expérience d'arrosage.</p>",
      documents: [{ t: "La croissance après un mois", html: tableau(["Planche", "Sol", "Hauteur moyenne", "Observation"], [["1", "sableux", "18 cm", "sol sec deux heures après l'arrosage"], ["2", "argileux", "12 cm", "flaques, racines courtes et brunes"], ["3", "humifère (terre noire)", "35 cm", "sol frais, grumeleux, plein de vers"]]) },
        { t: "L'expérience des entonnoirs", html: "<p>Dans trois entonnoirs garnis de coton, on met <strong>200 g</strong> de chaque sol et on verse <strong>500 mL</strong> d'eau. Après 10 minutes, on mesure l'eau recueillie dessous : sable <strong>400 mL</strong>, argile <strong>100 mL</strong>, terre noire <strong>220 mL</strong>.</p>" }],
      question: "Quel est le meilleur sol pour le maïs, et pourquoi les deux autres donnent-ils de moins bons résultats ?",
      tache: "Calcule l'eau retenue par chaque sol, explique les hauteurs mesurées et conseille le club pour la prochaine saison.",
      hypotheses: ["Paul : le sable, léger et facile à travailler, est le meilleur sol pour toutes les cultures.", "Nadège : l'argile garde le plus d'eau ; c'est donc le meilleur sol.", "Toi : le meilleur sol garde de l'eau sans noyer les racines, grâce à un mélange de sable, d'argile et d'humus."]
    },
    parties: [
      { t: "De quoi est fait un sol ?",
        html: def("Sol", "Couche superficielle, meuble, de l'écorce terrestre, où poussent les plantes. Il contient des <strong>éléments minéraux</strong> (graviers, sable, limon, argile), de la <strong>matière organique</strong> (humus, débris de feuilles), de l'<strong>eau</strong>, de l'<strong>air</strong> et des êtres vivants (vers de terre, insectes, microbes).") +
          methode("Le test du bocal (décantation)", ["mettre un peu de sol dans un bocal, le remplir d'eau ;", "agiter fort, puis laisser reposer une journée ;", "les plus gros grains tombent les premiers : graviers, puis sable, limon et argile ;", "l'humus, léger, flotte à la surface."]) +
          formule("Part d'un constituant (%) = hauteur de sa couche ÷ hauteur totale des couches × 100") +
          ex("Le sol de la planche 3", "Couches : graviers 1 cm, sable 4 cm, limon 2 cm, argile 1 cm ; total 8 cm. Part du sable : 4 ÷ 8 × 100 = <strong>50 %</strong> ; de l'argile : 1 ÷ 8 × 100 = <strong>12,5 %</strong>.") +
          astuce("Dans le bocal, l'ordre des couches suit la taille des grains : du plus gros (en bas) au plus fin (en haut)."),
        planches: [A.pl3("Le bocal de décantation", "Fais tourner le bocal, puis écarte les couches : graviers au fond, sable, limon, argile, eau, et l'humus qui flotte.",
          { h: 320, rx: -18, ry: 20, echelle: 0.9, dy: 60, alt: "Bocal cylindrique montrant des couches de graviers, sable, limon, argile et eau avec de l'humus en surface", eclate: "Écarter les couches", objets: bocal3D(),
            etiquettes: [{ p: [62, 4, 0], t: "graviers : 1 cm", cote: "d", ec: [0, 0, 0] }, { p: [60, 24, 0], t: "sable : 4 cm", cote: "d", ec: [0, 10, 0] }, { p: [60, 48, 0], t: "limon : 2 cm", cote: "d", ec: [0, 25, 0] }, { p: [60, 60, 0], t: "argile : 1 cm", cote: "d", ec: [0, 40, 0] }, { p: [-60, 100, 0], t: "eau", cote: "g", ec: [0, 55, 0] }, { p: [-30, 140, 10], t: "humus (flotte)", cote: "g" }] })],
        fil: { html: "<p>La terre noire de la planche 3 contient 50 % de sable, 12,5 % d'argile, du limon et de l'humus : c'est un <strong>mélange</strong>. Le sable de la rivière est presque pur sable, l'argile du bas-fond presque pure argile. Les trois sols ne sont pas faits de la même façon.</p>", verdicts: [] },
        retenir: "Un sol : minéraux (graviers, sable, limon, argile) + humus + eau + air + êtres vivants." },
      { t: "Le sol, réserve d'eau et d'air",
        html: def("Perméabilité", "Facilité avec laquelle l'eau traverse un sol. Un sol <strong>perméable</strong> (sableux) laisse filer l'eau ; un sol <strong>imperméable</strong> (argileux) la retient et se gorge d'eau.") +
          formule("Eau retenue = eau versée − eau recueillie &nbsp;·&nbsp; Pourcentage retenu = eau retenue ÷ eau versée × 100") +
          ex("Les trois entonnoirs", "Sable : 500 − 400 = 100 mL, soit 100 ÷ 500 × 100 = <strong>20 %</strong>. Argile : 500 − 100 = 400 mL, soit <strong>80 %</strong>. Terre noire : 500 − 220 = 280 mL, soit <strong>56 %</strong>.") +
          attention("Les racines ont besoin d'eau, mais aussi d'<strong>air</strong> pour respirer. Dans un sol gorgé d'eau, l'air manque et les racines pourrissent (elles deviennent brunes)."),
        planches: [A.pl2("L'eau retenue par 200 g de chaque sol", "Sur 500 mL versés, le sable n'en garde que 100 mL (20 %), l'argile 400 mL (80 %) et la terre noire 280 mL (56 %) : assez d'eau, et de la place pour l'air.", 640, 250, "Trois entonnoirs au-dessus de trois éprouvettes graduées contenant 400, 100 et 220 millilitres",
          (function () {
            var s = "", D = [["sable", "#E0C068", 400, 20], ["argile", "#9E9E9E", 100, 80], ["terre noire", "#4E342E", 220, 56]];
            D.forEach(function (d, k) {
              var x = 110 + k * 200;
              s += "<path d='M" + (x - 50) + " 30h100l-40 50v20h-20v-20Z' fill='" + d[1] + "' stroke='" + K.GRIS + "'/>" + rect(x - 22, 120, 44, 100, "#fff", { st: K.GRIS }) + rect(x - 22, 220 - d[2] / 5, 44, d[2] / 5, "#64B5F6");
              s += txt(x, 214 - d[2] / 5, d[2] + " mL", { s: 11, c: K.BLEU, halo: true }) + txt(x, 22, d[0], { s: 12 }) + txt(x, 240, "retient " + d[3] + " %", { s: 12, c: d[3] === 56 ? K.VERT : K.ROUGE });
            });
            return s;
          })())],
        fil: { html: "<p>L'argile retient 80 % de l'eau : le sol reste noyé, l'air manque, les racines de la planche 2 brunissent ; le maïs n'atteint que 12 cm. Le sable n'en retient que 20 % : deux heures après l'arrosage, il est sec, et le maïs de la planche 1 a soif (18 cm). Ni « le plus léger » ni « celui qui garde le plus d'eau » n'est le meilleur.</p>", verdicts: [[0, "rejetee", "Le sable ne retient que 20 % de l'eau : le maïs y manque d'eau (18 cm)."], [1, "rejetee", "L'argile retient 80 % : racines noyées et sans air (12 cm)."]] },
        retenir: "Eau retenue = eau versée − eau recueillie ; un bon sol garde l'eau ET laisse passer l'air." },
      { t: "Choisir et améliorer un sol",
        html: def("Sol humifère", "Sol riche en <strong>humus</strong>, matière noire issue de la décomposition des feuilles, des débris végétaux et des déjections animales. L'humus colle les grains en <strong>grumeaux</strong>, retient l'eau et nourrit la plante en sels minéraux.") +
          tableau(["Type de sol", "Qualités", "Défauts", "Cultures adaptées"], [["sableux", "léger, facile à travailler, bien aéré", "sec, pauvre", "arachide, manioc"], ["argileux", "riche, garde l'eau", "lourd, asphyxiant s'il est noyé", "riz (bas-fonds), canne à sucre"], ["humifère", "garde l'eau et l'air, riche", "s'épuise sans apport", "maraîchage, maïs, cacaoyer"]]) +
          formule("Gain de croissance = hauteur obtenue − hauteur de comparaison") +
          ex("La terre noire contre l'argile", "35 − 12 = <strong>23 cm</strong> de plus en un mois ; contre le sable : 35 − 18 = <strong>17 cm</strong>.") +
          methode("Améliorer un sol", ["sol sableux : apporter du compost ou du fumier pour retenir l'eau ;", "sol argileux : ajouter du sable et du compost, faire des billons pour drainer l'eau ;", "tous les sols : couvrir le sol (paillage) et ne pas brûler les herbes, qui deviennent de l'humus."]) +
          attention("Brûler les champs détruit l'humus et les êtres vivants du sol : la terre s'appauvrit d'année en année."),
        planches: [A.pl2("La hauteur du maïs selon le sol", "Après un mois : 18 cm sur le sable, 12 cm sur l'argile, 35 cm sur la terre noire, soit 23 cm de plus que sur l'argile.", 640, 230, "Diagramme en bâtons des hauteurs de maïs : 18, 12 et 35 centimètres",
          (function () {
            var s = seg(80, 200, 580, 200, K.GRIS, 1.5) + seg(80, 200, 80, 30, K.GRIS, 1.5) + txt(86, 26, "cm", { s: 10.5, c: K.GRIS, a: "start" });
            [0, 10, 20, 30, 40].forEach(function (v) { s += seg(76, 200 - v * 4, 84, 200 - v * 4, K.GRIS, 1.5) + txt(70, 204 - v * 4, String(v), { s: 10, c: K.GRIS, a: "end" }); });
            [["sable", 18, "#E0C068"], ["argile", 12, "#9E9E9E"], ["terre noire", 35, "#4E342E"]].forEach(function (d, k) { var x = 140 + k * 150; s += rect(x, 200 - d[1] * 4, 70, d[1] * 4, d[2]) + txt(x + 35, 192 - d[1] * 4, d[1] + " cm", { s: 12 }) + txt(x + 35, 218, d[0], { s: 12 }); });
            return s;
          })())],
        fil: { html: "<p>La terre noire, mélange de sable, d'argile et d'humus, retient 56 % de l'eau, reste aérée et grumeleuse : le maïs y atteint 35 cm. Pour la prochaine saison, le club peut améliorer les deux autres planches avec du compost, et ajouter du sable à l'argile.</p>", verdicts: [[2, "validee", "Terre noire (mélange + humus) : 56 % d'eau retenue, sol aéré, maïs de 35 cm."]] },
        retenir: "Le meilleur sol est un mélange équilibré riche en humus ; on améliore un sol avec du compost." }
    ],
    denouement: {
      titre: "La terre noire, puis du compost partout",
      etapes: ["Les trois sols n'ont pas la même composition ; la terre noire est un mélange (indice 1).", "Le sable retient 20 % de l'eau, l'argile 80 %, la terre noire 56 % (indice 2).", "La terre noire donne 35 cm, soit 23 cm de plus que l'argile (indice 3)."],
      formules: [F("Part du sable (planche 3)", "4 ÷ 8 × 100", "50 %"), F("Eau retenue par le sable", "500 − 400 = 100 mL ; 100 ÷ 500 × 100", "20 %"), F("Eau retenue par l'argile", "500 − 100 = 400 mL ; 400 ÷ 500 × 100", "80 %"), F("Eau retenue par la terre noire", "500 − 220 = 280 mL ; 280 ÷ 500 × 100", "56 %"), F("Gain de croissance", "35 − 12", "23 cm")],
      reponse: "<p>Le meilleur sol pour le maïs est la <strong>terre noire humifère</strong> de la planche 3. Le sable laisse filer l'eau : il n'en retient que 20 % et se dessèche vite, le maïs a soif (18 cm). L'argile en retient 80 % : le sol reste noyé, l'air manque et les racines pourrissent (12 cm). La terre noire, mélange de sable (50 %), de limon, d'argile et d'humus, retient 56 % de l'eau tout en restant aérée : le maïs atteint 35 cm. Ni Paul ni Nadège n'avaient raison. Pour la prochaine saison, le club doit enrichir les planches 1 et 2 en compost, et alléger l'argile avec du sable.</p>",
      transfert: "<p>On verse 500 mL d'eau sur 200 g d'un sol de jardin et l'on recueille 300 mL. Quel pourcentage d'eau ce sol retient-il ? Est-il plutôt sableux ou humifère ? <em>(500 − 300 = 200 mL ; 200 ÷ 500 × 100 = 40 % : entre le sable (20 %) et la terre noire (56 %), assez sableux ; à enrichir en compost.)</em></p>"
    },
    apc: { situation: "Au jardin du collège, le même maïs semé dans trois sols différents atteint 18, 12 ou 35 cm en un mois.", tache: "Explique ces différences par la composition des sols et conseille le club pour la prochaine saison." },
    revision: ["Sol : minéraux, humus, eau, air, êtres vivants.", "Test du bocal : graviers, sable, limon, argile ; l'humus flotte.", "Part (%) = hauteur de la couche ÷ hauteur totale × 100.", "Eau retenue = eau versée − eau recueillie ; sable 20 %, argile 80 %, humifère 56 %.", "Un bon sol garde l'eau et l'air ; on l'améliore avec du compost."],
    exo: "<p>Dans un bocal, on lit : graviers 2 cm, sable 3 cm, limon 3 cm, argile 2 cm. Calcule la part de chaque constituant. Ce sol est-il plutôt sableux ou équilibré ? <em>(Total 10 cm : 20 %, 30 %, 30 %, 20 % ; sol équilibré.)</em></p>",
    quiz: A.qcm([
      ["Dans le test du bocal, le constituant qui flotte est :", "l'humus", "le sable", "le gravier", "Matière organique légère."],
      ["Au fond du bocal, on trouve :", "les graviers", "l'argile", "l'humus", "Les plus gros grains tombent d'abord."],
      ["Un sol sableux est :", "perméable", "imperméable", "toujours humide", "L'eau le traverse vite."],
      ["Sur 500 mL versés, le sable en laisse passer 400 mL. Il retient :", "20 %", "80 %", "40 %", "100 ÷ 500 × 100."],
      ["Dans un sol argileux noyé, les racines :", "manquent d'air et pourrissent", "poussent plus vite", "boivent moins", "Asphyxie."],
      ["L'humus provient :", "de la décomposition des débris végétaux et animaux", "de l'érosion des roches", "de la pluie", "Matière organique."],
      ["Une couche de sable de 4 cm sur 8 cm de couches représente :", "50 %", "4 %", "25 %", "4 ÷ 8 × 100."],
      ["Pour améliorer un sol sableux, on apporte :", "du compost", "du sable", "du sel", "Il retiendra mieux l'eau."],
      ["Le riz pousse bien :", "dans les bas-fonds argileux", "sur le sable sec", "sur les rochers", "Sol qui garde l'eau."],
      ["Brûler les herbes d'un champ :", "détruit l'humus du sol", "enrichit le sol pour toujours", "rend le sol plus argileux", "Appauvrissement."]
    ])
  });

  /* ═══════════ 6e SCIENCES r3 — LA FLEUR ET LA GRAINE ═══════════ */
  function fleur3D() {
    var o = [], P = "#FF8A65";
    o.push({ f: "cylindre", c: [0, -80, 0], r: 4, h: 80, n: 8, coul: "#558B2F" });
    o.push({ f: "cylindre", c: [0, 0, 0], r: 16, r2: 12, h: 10, n: 12, coul: "#7CB342", dessus: "#8BC34A" });
    [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(function (d) { o.push({ f: "boite", c: [d[0] * 22, 12, d[1] * 22], d: [d[0] ? 30 : 12, 3, d[1] ? 30 : 12], coul: "#689F38", ec: [d[0] * 30, -20, d[1] * 30] }); });
    [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(function (d) { o.push({ f: "boite", c: [d[0] * 40, 18, d[1] * 40], d: [d[0] ? 60 : 30, 3, d[1] ? 60 : 30], coul: P, dessus: "#FFAB91", ec: [d[0] * 70, 0, d[1] * 70] }); });
    [[12, 0], [-12, 0], [0, 12], [0, -12], [9, 9], [-9, -9]].forEach(function (d) { o.push({ f: "cylindre", c: [d[0], 18, d[1]], r: 1.5, h: 38, n: 5, coul: "#FFF59D", ec: [d[0] * 4, 40, d[1] * 4] }); o.push({ f: "sphere", c: [d[0], 58, d[1]], r: 4, coul: "#FBC02D", ec: [d[0] * 4, 40, d[1] * 4] }); });
    o.push({ f: "sphere", c: [0, 26, 0], r: 9, coul: "#AED581", ec: [0, 70, 0] });
    o.push({ f: "cylindre", c: [0, 33, 0], r: 2.5, h: 34, n: 6, coul: "#C5E1A5", ec: [0, 70, 0] });
    o.push({ f: "sphere", c: [0, 69, 0], r: 4.5, coul: "#9CCC65", ec: [0, 70, 0] });
    return o;
  }
  A.poser("6e-sciences-fleur-graine", {
    c: "6e", m: "sciences", rang: 3, titre: "La reproduction sexuée des plantes : la fleur et la graine", duree: 40,
    accroche: "Dans la cour de Mamie Ewodo, six papayers plantés le même jour : quatre croulent sous les fruits, deux n'en ont jamais porté. Faut-il couper ces deux-là ?",
    intro: "Les papayers de Mamie Ewodo, à Mbalmayo, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois explications.",
    objectifs: ["nommer les pièces d'une fleur et dire leur rôle", "distinguer fleur mâle et fleur femelle", "expliquer la pollinisation et la formation du fruit et de la graine", "calculer un taux de germination"],
    enquete: {
      titre: "Les papayers qui ne donnent rien",
      svg: A.svg(640, 220, "Six papayers dans une cour : quatre portent des papayes, deux ont de longues grappes de petites fleurs pendantes sans fruit",
        rect(0, 0, 640, 220, "#F1F8E9") + rect(0, 190, 640, 30, "#BCAAA4") +
        [60, 160, 260, 360, 460, 560].map(function (x, k) {
          var male = k === 1 || k === 4, s = rect(x - 5, 60, 10, 130, "#8D6E63", { rx: 4 });
          [-1, 1].forEach(function (d) { s += "<path d='M" + x + " 64q" + d * 30 + " -30 " + d * 52 + " -18' stroke='#558B2F' stroke-width='4' fill='none'/><ellipse cx='" + (x + d * 52) + "' cy='44' rx='20' ry='9' fill='#7CB342'/>"; });
          if (male) { [-1, 1].forEach(function (d) { s += seg(x + d * 8, 72, x + d * 22, 128, "#AED581", 2); s += [0, 1, 2, 3].map(function (j) { return "<circle cx='" + (x + d * (10 + j * 3.5)) + "' cy='" + (82 + j * 12) + "' r='3.5' fill='#FFF8E1' stroke='#FBC02D'/>"; }).join(""); }); }
          else { s += "<ellipse cx='" + (x - 9) + "' cy='86' rx='8' ry='13' fill='#FFA726'/><ellipse cx='" + (x + 9) + "' cy='92' rx='8' ry='13' fill='#9CCC65'/><ellipse cx='" + (x - 2) + "' cy='108' rx='8' ry='13' fill='#FB8C00'/>"; }
          return s + txt(x, 208, male ? "pas de fruit" : "fruits", { s: 10, c: male ? K.ROUGE : K.VERT });
        }).join("")),
      legende: "Six papayers semés le même jour, il y a deux ans, dans la cour de Mamie Ewodo à Mbalmayo.",
      contexte: "<p>Il y a deux ans, Mamie Ewodo a semé des graines d'une même papaye et repiqué <strong>six papayers</strong> dans sa cour. Aujourd'hui, quatre portent des papayes ; deux n'ont jamais porté de fruit, mais se couvrent de <strong>longues grappes pendantes de petites fleurs</strong> blanches. Le voisin conseille de les couper. Tu observes les fleurs à la loupe.</p>",
      documents: [{ t: "Ce que montre la loupe", html: tableau(["Papayers", "Fleurs", "Ce qu'on voit au centre de la fleur"], [["les 4 qui donnent des fruits", "grosses, isolées, collées au tronc", "un renflement vert (pistil) surmonté de 5 petites branches ; pas de poudre jaune"], ["les 2 sans fruits", "petites, en grappes pendantes", "10 petits filaments portant une poudre jaune (pollen) ; pas de renflement"]]) },
        { t: "La papaye ouverte", html: "<p>Une papaye coupée en deux contient environ <strong>500 graines</strong> noires. Mamie Ewodo en a semé <strong>50</strong> en pépinière : <strong>40</strong> ont germé.</p>" }],
      question: "Pourquoi deux papayers ne portent-ils jamais de fruits, et faut-il les couper ?",
      tache: "Compare les fleurs des deux sortes de papayers, explique comment se forment les fruits et les graines, et conseille Mamie Ewodo.",
      hypotheses: ["Le voisin : ces deux papayers sont malades ; il faut les couper.", "Mamie Ewodo : ils sont simplement en retard ; ils donneront des fruits plus tard.", "Toi : ce sont des papayers mâles ; leurs fleurs n'ont que des étamines, mais leur pollen permet aux papayers femelles de faire des fruits."]
    },
    parties: [
      { t: "Les pièces de la fleur",
        html: def("Fleur", "Organe de la <strong>reproduction sexuée</strong> des plantes à fleurs. De l'extérieur vers l'intérieur : les <strong>sépales</strong> (verts, protègent le bouton), les <strong>pétales</strong> (colorés, attirent les insectes), les <strong>étamines</strong> (organes mâles, produisent le <strong>pollen</strong>) et le <strong>pistil</strong> (organe femelle : ovaire contenant les <strong>ovules</strong>, style et stigmate).") +
          tableau(["Pièce", "Sexe", "Rôle"], [["étamine (filet + anthère)", "mâle", "fabrique les grains de pollen"], ["pistil (stigmate, style, ovaire)", "femelle", "reçoit le pollen ; l'ovaire contient les ovules"], ["sépales, pétales", "—", "protéger, attirer les insectes pollinisateurs"]]) +
          def("Fleur complète, fleur unisexuée", "Une fleur qui a des étamines et un pistil est <strong>hermaphrodite</strong> (hibiscus, haricot). Une fleur qui n'a que des étamines est <strong>mâle</strong> ; qui n'a qu'un pistil est <strong>femelle</strong> (papayer, maïs, palmier à huile).") +
          methode("Disséquer une fleur", ["détacher les pièces de l'extérieur vers l'intérieur ;", "les coller sur une feuille, en cercles, dans l'ordre ;", "compter chaque sorte de pièces et les nommer."]),
        planches: [A.pl3("Une fleur complète, pièce par pièce", "Fais tourner la fleur, puis écarte ses pièces : sépales verts, pétales orangés, étamines à pollen jaune, et au centre le pistil (ovaire, style, stigmate).",
          { h: 340, rx: -34, ry: 24, echelle: 1.9, dy: 40, alt: "Fleur en relief avec sépales, pétales, étamines et pistil que l'on peut écarter", eclate: "Écarter les pièces", objets: fleur3D(),
            etiquettes: [{ p: [70, 18, 0], t: "pétale", cote: "d", ec: [70, 0, 0] }, { p: [-36, 12, 0], t: "sépale", cote: "g", ec: [-30, -20, 0] }, { p: [12, 58, 0], t: "étamine (pollen)", cote: "d", ec: [48, 40, 0] }, { p: [0, 26, 0], t: "ovaire (ovules)", cote: "g", ec: [0, 70, 0] }, { p: [0, 70, 0], t: "stigmate", cote: "g", ec: [0, 70, 0] }] })],
        fil: { html: "<p>Les fleurs des deux papayers sans fruits n'ont que des étamines chargées de pollen : ce sont des fleurs <strong>mâles</strong>. Celles des quatre autres n'ont qu'un pistil : ce sont des fleurs <strong>femelles</strong>. Les deux papayers ne sont ni malades ni en retard : ils sont d'une autre sorte.</p>", verdicts: [[1, "rejetee", "Leurs fleurs n'ont pas de pistil : ils ne porteront jamais de fruits, même plus tard."]] },
        retenir: "Étamines = organes mâles (pollen) ; pistil = organe femelle (ovaire et ovules)." },
      { t: "Pollinisation et fécondation",
        html: def("Pollinisation", "Transport du pollen des étamines jusqu'au stigmate d'un pistil, par le <strong>vent</strong> ou par les <strong>animaux</strong> (abeilles, papillons, oiseaux, chauves-souris).") +
          def("Fécondation", "Union d'un grain de pollen (cellule mâle) et d'un ovule (cellule femelle), à l'intérieur de l'ovaire.") +
          formule("Ovule fécondé → graine &nbsp;·&nbsp; Ovaire → fruit") +
          ex("La papaye", "La papaye est l'ovaire grossi d'une fleur femelle ; ses 500 graines viennent de 500 ovules fécondés par 500 grains de pollen apportés des fleurs mâles par les insectes.") +
          attention("Sans pollinisation, pas de fécondation : la fleur femelle fane et tombe sans donner de fruit. Les papayers mâles sont donc indispensables."),
        planches: [A.pl2("Du pollen à la papaye", "Un insecte transporte le pollen d'une fleur mâle au stigmate d'une fleur femelle ; chaque ovule fécondé devient une graine, et l'ovaire devient le fruit.", 640, 230, "Schéma en trois étapes : fleur mâle, insecte portant du pollen, fleur femelle, puis papaye ouverte remplie de graines",
          (function () {
            var s = "<circle cx='90' cy='110' r='42' fill='#FFF8E1' stroke='#FBC02D' stroke-width='2'/>" + [0, 1, 2, 3, 4].map(function (k) { var a = k * 1.256; return seg(90, 110, 90 + 26 * Math.cos(a), 110 + 26 * Math.sin(a), "#FBC02D", 2) + "<circle cx='" + (90 + 30 * Math.cos(a)).toFixed(1) + "' cy='" + (110 + 30 * Math.sin(a)).toFixed(1) + "' r='5' fill='#FBC02D'/>"; }).join("") + txt(90, 178, "fleur mâle", { s: 12 }) + txt(90, 194, "(étamines)", { s: 10.5, c: K.GRIS });
            s += "<ellipse cx='220' cy='70' rx='14' ry='8' fill='#FFB300'/><ellipse cx='214' cy='62' rx='9' ry='6' fill='#E3F2FD' stroke='#90CAF9'/><circle cx='232' cy='70' r='3' fill='#FBC02D'/>" + A.fleche(140, 100, 200, 76, K.ORANGE) + A.fleche(240, 76, 300, 100, K.ORANGE) + txt(220, 44, "pollinisation", { s: 11, c: K.ORANGE });
            s += "<ellipse cx='350' cy='120' rx='22' ry='32' fill='#AED581'/>" + [0, 1, 2, 3, 4].map(function (k) { return seg(350, 88, 338 + k * 6, 72, "#9CCC65", 2); }).join("") + txt(350, 178, "fleur femelle", { s: 12 }) + txt(350, 194, "(pistil)", { s: 10.5, c: K.GRIS });
            s += A.fleche(390, 120, 450, 120, K.VERT) + txt(420, 108, "fécondation", { s: 10.5, c: K.VERT });
            s += "<ellipse cx='540' cy='120' rx='60' ry='40' fill='#FB8C00'/><ellipse cx='540' cy='120' rx='42' ry='24' fill='#FFE0B2'/>" + [[-20, -6], [-8, 6], [6, -8], [18, 4], [0, 0], [-14, 8], [12, 10]].map(function (p) { return "<circle cx='" + (540 + p[0]) + "' cy='" + (120 + p[1]) + "' r='3.5' fill='#212121'/>"; }).join("") + txt(540, 178, "fruit (ovaire) et graines (ovules)", { s: 11 });
            return s;
          })())],
        fil: { html: "<p>Les papayes des quatre papayers femelles se forment parce que les insectes y apportent le pollen des fleurs <strong>mâles</strong>. Couper les deux papayers mâles, ce serait priver les femelles de pollen : elles ne donneraient plus de fruits, ou très peu.</p>", verdicts: [[0, "rejetee", "Ils ne sont pas malades : leur pollen sert à faire les papayes des femelles."]] },
        retenir: "Pollinisation puis fécondation : l'ovule devient graine, l'ovaire devient fruit." },
      { t: "La graine et la germination",
        html: def("Graine", "Organe formé à partir de l'ovule fécondé. Elle contient une <strong>plantule</strong> (future plante) et des <strong>réserves</strong> (dans les cotylédons ou l'albumen), protégées par une enveloppe : les <strong>téguments</strong>.") +
          def("Germination", "Passage de la graine à la jeune plante. Elle a besoin d'<strong>eau</strong>, d'<strong>air</strong> et d'une <strong>température convenable</strong>.") +
          formule("Taux de germination (%) = nombre de graines germées ÷ nombre de graines semées × 100") +
          ex("La pépinière de Mamie Ewodo", "40 graines germées sur 50 semées : 40 ÷ 50 × 100 = <strong>80 %</strong>. Avec 500 graines par papaye, une seule papaye pourrait donner environ 500 × 80 ÷ 100 = <strong>400 jeunes papayers</strong>.") +
          methode("Montrer les conditions de la germination", ["préparer plusieurs pots avec le même nombre de graines ;", "priver chaque pot d'une seule condition (sans eau, sous l'eau donc sans air, au froid) ;", "garder un pot témoin avec eau, air et chaleur ;", "compter les graines germées après une semaine et comparer."]) +
          attention("Dans un semis de papayer, on ne sait pas à l'avance quels plants seront mâles : on repique plusieurs plants et l'on garde environ un mâle pour dix femelles."),
        planches: [A.pl2("La graine de haricot ouverte", "Sous les téguments, deux cotylédons pleins de réserves entourent la plantule, avec sa future racine (radicule) et ses premières feuilles (gemmule).", 640, 210, "Graine de haricot ouverte montrant les téguments, deux cotylédons, la radicule et la gemmule",
          "<ellipse cx='200' cy='105' rx='120' ry='72' fill='#EFEBE9' stroke='#8D6E63' stroke-width='4'/><path d='M200 35v140' stroke='#BCAAA4' stroke-width='2'/><ellipse cx='150' cy='105' rx='44' ry='58' fill='#FFF3E0' stroke='#D7CCC8'/><ellipse cx='250' cy='105' rx='44' ry='58' fill='#FFF3E0' stroke='#D7CCC8'/>" +
          "<path d='M200 70q-6 30 0 60' stroke='#7CB342' stroke-width='6' fill='none'/><path d='M200 70q-14 -8 -20 -18M200 70q12 -8 18 -18' stroke='#9CCC65' stroke-width='4' fill='none'/>" +
          A.fleche(380, 50, 222, 58, K.GRIS) + txt(390, 54, "gemmule (futures feuilles)", { s: 12, a: "start" }) + A.fleche(380, 105, 296, 105, K.GRIS) + txt(390, 109, "cotylédon (réserves)", { s: 12, a: "start" }) +
          A.fleche(380, 150, 206, 132, K.GRIS) + txt(390, 154, "radicule (future racine)", { s: 12, a: "start" }) + A.fleche(380, 185, 300, 160, K.GRIS) + txt(390, 189, "téguments (enveloppe)", { s: 12, a: "start" }))],
        fil: { html: "<p>Chaque papaye est pleine de graines : 500 ovules fécondés. Mamie Ewodo en a fait germer 40 sur 50, soit 80 %. Ses papayers se reproduisent bien… à condition de garder les mâles qui fournissent le pollen.</p>", verdicts: [[2, "validee", "Papayers mâles : étamines seules, pollen indispensable aux fleurs femelles."]] },
        retenir: "Graine = plantule + réserves + téguments ; taux de germination = germées ÷ semées × 100." }
    ],
    denouement: {
      titre: "Garder les deux papayers mâles",
      etapes: ["Les fleurs des deux papayers n'ont que des étamines : ce sont des mâles (indice 1).", "Leur pollen, transporté par les insectes, permet la fécondation des fleurs femelles (indice 2).", "Chaque papaye contient environ 500 graines ; 80 % de celles semées ont germé (indice 3)."],
      formules: [F("Formation du fruit", "ovaire de la fleur femelle", "papaye"), F("Formation des graines", "ovules fécondés", "≈ 500 graines par papaye"), F("Taux de germination", "40 ÷ 50 × 100", "80 %"), F("Jeunes plants possibles", "500 × 80 ÷ 100", "400 plants")],
      reponse: "<p>Les deux papayers sans fruits ne sont ni malades ni en retard : ce sont des papayers <strong>mâles</strong>. Leurs fleurs, en grappes pendantes, n'ont que des étamines qui fabriquent du pollen ; elles n'ont pas de pistil, donc jamais d'ovaire pour faire un fruit. Les quatre autres sont des papayers femelles : quand les insectes leur apportent le pollen des fleurs mâles, les ovules sont fécondés et deviennent des graines (environ 500 par papaye), tandis que l'ovaire grossit et devient la papaye. Il ne faut donc <strong>pas couper</strong> les deux papayers mâles : sans leur pollen, les femelles ne donneraient plus de fruits.</p>",
      transfert: "<p>Un agriculteur sème 60 graines de maïs ; 51 germent. Calcule le taux de germination. Le maïs porte en haut des fleurs mâles (panicule) et sur la tige des fleurs femelles (épis à soies) : comment le pollen arrive-t-il aux soies ? <em>(51 ÷ 60 × 100 = 85 % ; par le vent.)</em></p>"
    },
    apc: { situation: "Dans la cour de Mamie Ewodo, deux des six papayers ne portent jamais de fruits ; le voisin conseille de les couper.", tache: "Observe les fleurs, explique la formation des fruits et des graines et conseille Mamie Ewodo." },
    revision: ["Fleur : sépales, pétales, étamines (mâles, pollen), pistil (femelle, ovaire, ovules).", "Fleurs hermaphrodites, mâles ou femelles ; papayer : pieds mâles et pieds femelles.", "Pollinisation (vent, animaux) puis fécondation.", "Ovule fécondé → graine ; ovaire → fruit.", "Germination : eau, air, chaleur ; taux = germées ÷ semées × 100."],
    exo: "<p>Pour tester les conditions de la germination, on sème 20 graines de haricot dans chacun de trois pots : pot A arrosé, à 25 °C (18 graines germent) ; pot B sans eau (0) ; pot C arrosé, au réfrigérateur (1). Calcule les taux et conclus. <em>(90 %, 0 %, 5 % : il faut de l'eau et de la chaleur.)</em></p>",
    quiz: A.qcm([
      ["L'organe mâle de la fleur est :", "l'étamine", "le pistil", "le sépale", "Il produit le pollen."],
      ["Les ovules se trouvent dans :", "l'ovaire", "l'anthère", "le pétale", "Partie du pistil."],
      ["Une fleur qui n'a que des étamines est :", "mâle", "femelle", "hermaphrodite", "Pas de pistil."],
      ["La pollinisation est :", "le transport du pollen jusqu'au stigmate", "la chute des pétales", "la germination de la graine", "Par le vent ou les animaux."],
      ["Après la fécondation, l'ovaire devient :", "le fruit", "la graine", "la racine", "La papaye est un ovaire grossi."],
      ["Après la fécondation, l'ovule devient :", "la graine", "le fruit", "la fleur", "Graine."],
      ["Les papayers sans fruits de Mamie Ewodo sont :", "des papayers mâles", "des papayers malades", "des papayers trop jeunes", "Fleurs à étamines seules."],
      ["40 graines germées sur 50 semées donnent un taux de :", "80 %", "40 %", "90 %", "40 ÷ 50 × 100."],
      ["Pour germer, une graine a besoin :", "d'eau, d'air et de chaleur", "de lumière seulement", "d'engrais", "Conditions de la germination."],
      ["Les réserves de la graine de haricot sont dans :", "les cotylédons", "les téguments", "la radicule", "Elles nourrissent la plantule."]
    ])
  });

  /* ═══════════ 5e MATHÉMATIQUES r2 — DIVISIBILITÉ PAR 4 ET PAR 25 ═══════════ */
  function centaine3D() {
    var o = [], i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 25; j++) o.push({ f: "boite", c: [-240 + j * 20, 8, -30 + i * 20], d: [16, 16, 16], coul: i % 2 ? "#FFA726" : "#FB8C00", dessus: "#FFCC80", ec: [0, i * 22, 0] });
    o.push({ f: "boite", c: [0, -3, 0], d: [520, 6, 110], coul: "#8D6E63", dessus: "#A1887F" });
    return o;
  }
  A.poser("5e-maths-divisibilite-4-25", {
    c: "5e", m: "maths", rang: 2, titre: "Critères de divisibilité par 4 et par 25", duree: 35,
    accroche: "2 316 mangues à vendre par tas de 4, 1 975 oranges par sacs de 25 : Maman Ngo veut savoir, sans poser la division, s'il restera des fruits.",
    intro: "Le stand de Maman Ngo au marché de Mokolo, à Yaoundé, est ton fil rouge : trois façons de « voir » si un nombre se divise par 4 ou par 25.",
    objectifs: ["énoncer les critères de divisibilité par 4 et par 25", "les justifier par 100 = 4 × 25", "trouver le reste d'une division par 4 ou par 25 sans la poser", "résoudre un problème de partage sans reste"],
    enquete: {
      titre: "Les tas et les sacs de Maman Ngo",
      svg: A.svg(640, 200, "Un étal de marché avec des tas de quatre mangues et des sacs de vingt-cinq oranges ; une vendeuse, un garçon et une fille discutent",
        rect(0, 0, 640, 200, "#FFF8E1") + rect(20, 120, 400, 18, "#8D6E63") + rect(30, 138, 10, 50, "#6D4C41") + rect(400, 138, 10, 50, "#6D4C41") +
        [50, 110, 170, 230].map(function (x) { return "<ellipse cx='" + x + "' cy='112' rx='11' ry='8' fill='#FFB300'/><ellipse cx='" + (x + 18) + "' cy='112' rx='11' ry='8' fill='#FFA000'/><ellipse cx='" + (x + 9) + "' cy='101' rx='11' ry='8' fill='#FFCA28'/><ellipse cx='" + (x + 9) + "' cy='112' rx='4' ry='3' fill='#FFE082'/>"; }).join("") +
        [300, 360].map(function (x) { return "<path d='M" + x + " 120q-24 -2 -22 -40q22 -14 44 0q2 38 -22 40Z' fill='#E65100' opacity='.85'/>" + txt(x, 100, "25", { s: 13, c: "#fff" }); }).join("") +
        A.perso(470, 70, "#5A3A1E", "#C2185B") + A.perso(530, 82, "#6B4423", K.BLEU) + A.perso(590, 86, "#4A2E1A", K.VIOLET) +
        A.bulle(430, 14, 120, "2 316 est pair…", "#F7C948") + A.bulle(540, 40, 96, "finit par 5 ?", "#9FC5E8")),
      legende: "Au marché de Mokolo : les mangues se vendent par tas de 4, les oranges par sacs de 25.",
      contexte: "<p>Maman Ngo a reçu <strong>2 316 mangues</strong>, qu'elle vend par <strong>tas de 4</strong>, et <strong>1 975 oranges</strong>, qu'elle met en <strong>sacs de 25</strong>. Elle voudrait savoir, avant de commencer, s'il restera des fruits isolés. Son fils Junior et sa nièce Brenda donnent chacun leur méthode, et toi tu en proposes une troisième.</p>",
      documents: [{ t: "Le carnet de Maman Ngo", html: tableau(["Livraison", "Quantité", "Conditionnement"], [["mangues (lundi)", "2 316", "tas de 4"], ["mangues (mardi)", "2 318", "tas de 4"], ["oranges", "1 975", "sacs de 25"], ["citrons", "1 985", "sacs de 25"]]) }],
      question: "Peut-on savoir, sans poser la division, si 2 316, 2 318, 1 975 et 1 985 se partagent exactement par 4 ou par 25 ?",
      tache: "Trouve un critère sûr pour 4 et pour 25, applique-le aux quatre livraisons et calcule le nombre de tas ou de sacs.",
      hypotheses: ["Junior : un nombre pair est toujours divisible par 4.", "Brenda : un nombre est divisible par 25 s'il se termine par 5.", "Toi : il suffit de regarder le nombre formé par les deux derniers chiffres."]
    },
    parties: [
      { t: "Pourquoi les deux derniers chiffres ?",
        html: def("Divisible par", "Un nombre entier a est <strong>divisible</strong> par b si la division de a par b tombe juste (reste 0) : a = b × q. On dit aussi que a est un <strong>multiple</strong> de b.") +
          formule("100 = 4 × 25 &nbsp;·&nbsp; N = (nombre de centaines) × 100 + (nombre formé par les deux derniers chiffres)") +
          ex("Décomposer 2 316", "2 316 = 23 × 100 + 16. Le bloc 23 × 100 est divisible par 4 (car 100 = 4 × 25) et par 25. Tout dépend donc du « reste » <strong>16</strong>.") +
          methode("Utiliser la décomposition", ["séparer les centaines et les deux derniers chiffres : N = c × 100 + d ;", "c × 100 est toujours divisible par 4 et par 25 ;", "N est divisible par 4 (ou par 25) si et seulement si d l'est."]) +
          astuce("Une centaine se range en 4 rangées de 25, ou en 25 rangées de 4 : c'est pour cela que les centaines « ne gênent jamais »."),
        planches: [A.pl3("Une centaine = 4 rangées de 25", "Fais tourner le plateau : 100 cubes rangés en 4 rangées de 25. Écarte les rangées : 4 × 25 = 100, donc toute centaine se partage exactement en tas de 4 ou en sacs de 25.",
          { h: 280, rx: -38, ry: 14, echelle: 0.95, dy: 10, alt: "Cent cubes orange rangés en quatre rangées de vingt-cinq sur un plateau", eclate: "Écarter les rangées", objets: centaine3D(),
            etiquettes: [{ p: [-250, 16, -30], t: "rangée de 25", cote: "g" }, { p: [250, 16, 30], t: "4 rangées", cote: "d" }] })],
        fil: { html: "<p>2 316 = 23 × 100 + 16 et 2 318 = 23 × 100 + 18. Les deux nombres sont pairs, mais seul le « reste » change : 16 = 4 × 4 se partage en tas de 4, 18 non (18 = 4 × 4 + 2). Être pair ne suffit pas.</p>", verdicts: [[0, "rejetee", "2 318 est pair mais 18 = 4 × 4 + 2 : il n'est pas divisible par 4."]] },
        retenir: "100 = 4 × 25 : seuls les deux derniers chiffres décident de la divisibilité par 4 et par 25." },
      { t: "Les deux critères",
        html: def("Critère de divisibilité par 4", "Un nombre est divisible par 4 si le nombre formé par ses <strong>deux derniers chiffres</strong> est divisible par 4 (00, 04, 08, 12, …, 96).") +
          def("Critère de divisibilité par 25", "Un nombre est divisible par 25 s'il se termine par <strong>00, 25, 50 ou 75</strong>.") +
          formule("2 316 : 16 = 4 × 4 ✓ &nbsp;·&nbsp; 1 975 : 75 = 3 × 25 ✓ &nbsp;·&nbsp; 1 985 : 85 ✗") +
          ex("Les livraisons", "2 316 (16) et 2 318 (18) : seul 2 316 est divisible par 4. 1 975 (75) est divisible par 25 ; 1 985 (85) ne l'est pas, bien qu'il se termine par 5.") +
          attention("Ne confonds pas avec les critères par 2 et par 5, qui ne regardent que le dernier chiffre. Pour 4 et 25, il faut les <strong>deux</strong> derniers chiffres."),
        planches: [A.pl2("Les terminaisons de 00 à 99", "En orange : les terminaisons divisibles par 4 (25 cases) ; entourées en bleu : celles divisibles par 25 (00, 25, 50, 75). 16 et 75 en font partie, 18 et 85 non.", 640, 300, "Grille de cent cases numérotées de 00 à 99, multiples de quatre en orange, multiples de vingt-cinq entourés de bleu",
          (function () {
            var s = "", n;
            for (n = 0; n < 100; n++) {
              var x = 120 + (n % 10) * 40, y = 20 + Math.floor(n / 10) * 26, t = (n < 10 ? "0" : "") + n;
              s += rect(x, y, 38, 24, n % 4 === 0 ? "#FFCC80" : "#F5F5F5", { rx: 4, st: n % 25 === 0 ? K.BLEU : "#E0E0E0" }) + (n % 25 === 0 ? rect(x + 1, y + 1, 36, 22, "none", { rx: 4, st: K.BLEU }) : "") + txt(x + 19, y + 16, t, { s: 11, c: n === 16 || n === 75 ? K.VERT : n === 18 || n === 85 ? K.ROUGE : K.NUIT });
            }
            return s;
          })())],
        fil: { html: "<p>1 975 se termine par 75 : divisible par 25. Mais 1 985, qui se termine aussi par 5, ne l'est pas : 85 = 3 × 25 + 10. La règle de Brenda est fausse : ce sont les deux derniers chiffres qu'il faut regarder (00, 25, 50, 75).</p>", verdicts: [[1, "rejetee", "1 985 finit par 5 mais 85 n'est pas un multiple de 25."]] },
        retenir: "Par 4 : deux derniers chiffres multiples de 4. Par 25 : terminaison 00, 25, 50 ou 75." },
      { t: "Trouver le reste et résoudre un problème",
        html: def("Reste", "Le reste de la division de N par 4 (ou par 25) est le même que le reste de la division du nombre formé par ses deux derniers chiffres.") +
          formule("N ÷ 4 et (deux derniers chiffres) ÷ 4 ont le même reste") +
          ex("2 318 mangues", "18 = 4 × 4 + 2 : le reste est <strong>2</strong>. Maman Ngo fera 2 318 ÷ 4 = 579 tas et il restera 2 mangues (579 × 4 + 2 = 2 318).") +
          ex("1 985 citrons", "85 = 25 × 3 + 10 : le reste est <strong>10</strong>. 79 sacs (79 × 25 = 1 975) et 10 citrons isolés.") +
          methode("Résoudre un problème de partage", ["appliquer le critère pour savoir si le partage tombe juste ;", "si oui, effectuer la division pour trouver le nombre de parts ;", "sinon, trouver le reste par les deux derniers chiffres ;", "vérifier : parts × diviseur + reste = nombre de départ."]),
        planches: [A.pl2("Le bilan du stand", "Les deux derniers chiffres donnent la réponse avant toute division : 2 316 → 579 tas sans reste ; 1 975 → 79 sacs sans reste ; 2 318 et 1 985 laissent des fruits isolés.", 640, 210, "Tableau de quatre livraisons avec leurs deux derniers chiffres, le résultat du critère et le nombre de tas ou de sacs",
          (function () {
            var s = "", L = [["2 316", "16", "÷ 4", "oui", "579 tas"], ["2 318", "18", "÷ 4", "reste 2", "579 tas + 2"], ["1 975", "75", "÷ 25", "oui", "79 sacs"], ["1 985", "85", "÷ 25", "reste 10", "79 sacs + 10"]];
            ["nombre", "2 derniers", "partage", "exact ?", "résultat"].forEach(function (t, k) { s += txt(90 + k * 115, 28, t, { s: 12, c: K.GRIS }); });
            L.forEach(function (l, i) { var y = 50 + i * 38, ok = l[3] === "oui"; s += rect(30, y, 580, 32, ok ? "#E8F5E9" : "#FFEBEE", { rx: 6 }); l.forEach(function (t, k) { s += txt(90 + k * 115, y + 21, t, { s: 13, c: k === 3 ? (ok ? K.VERT : K.ROUGE) : K.NUIT }); }); });
            return s;
          })())],
        fil: { html: "<p>En ne regardant que 16, 18, 75 et 85, on sait tout : 2 316 donne 579 tas exactement (579 × 4 = 2 316), 1 975 donne 79 sacs exactement (79 × 25 = 1 975), et les deux autres livraisons laissent 2 mangues et 10 citrons.</p>", verdicts: [[2, "validee", "Les deux derniers chiffres suffisent : 16 et 75 conviennent, 18 et 85 non."]] },
        retenir: "Le reste par 4 ou par 25 se lit sur les deux derniers chiffres ; on vérifie toujours." }
    ],
    denouement: {
      titre: "579 tas, 79 sacs, et quelques fruits isolés",
      etapes: ["100 = 4 × 25 : seuls les deux derniers chiffres comptent ; 2 318 est pair mais 18 n'est pas multiple de 4 (indice 1).", "Par 25 : 00, 25, 50, 75 ; 1 985 finit par 5 mais 85 ne convient pas (indice 2).", "2 316 → 579 tas ; 1 975 → 79 sacs ; restes 2 et 10 pour les autres (indice 3)."],
      formules: [F("Décomposition", "2 316 = 23 × 100 + 16", "16 = 4 × 4"), F("Tas de mangues", "2 316 ÷ 4", "579 tas"), F("Sacs d'oranges", "1 975 ÷ 25", "79 sacs"), F("Reste (mardi)", "18 = 4 × 4 + 2", "reste 2"), F("Reste (citrons)", "85 = 25 × 3 + 10", "reste 10"), F("Vérification", "579 × 4 = 2 316 ; 79 × 25 = 1 975", "exact")],
      reponse: "<p>Comme 100 = 4 × 25, toute centaine se partage exactement en tas de 4 ou en sacs de 25 : seul compte le nombre formé par les deux derniers chiffres. 2 316 se termine par 16, multiple de 4 : Maman Ngo fera exactement <strong>579 tas</strong>. 2 318, bien que pair, se termine par 18 = 4 × 4 + 2 : 579 tas et 2 mangues restantes (Junior se trompait). 1 975 se termine par 75 : exactement <strong>79 sacs</strong>. 1 985, bien que terminé par 5, donne 85 = 3 × 25 + 10 : 79 sacs et 10 citrons isolés (Brenda se trompait).</p>",
      transfert: "<p>Une école reçoit 3 450 cahiers. Peut-on les répartir exactement en paquets de 25 ? en paquets de 4 ? <em>(Par 25 : 50 convient, 3 450 ÷ 25 = 138 paquets ; par 4 : 50 = 4 × 12 + 2, il resterait 2 cahiers.)</em></p>"
    },
    apc: { situation: "Au marché de Mokolo, Maman Ngo veut vendre 2 316 mangues par tas de 4 et 1 975 oranges par sacs de 25 sans qu'il reste de fruits isolés.", tache: "Utilise les critères de divisibilité pour savoir si c'est possible et calcule le nombre de tas et de sacs." },
    revision: ["a divisible par b : a = b × q, reste 0.", "100 = 4 × 25 : les centaines sont toujours divisibles par 4 et par 25.", "Par 4 : les deux derniers chiffres forment un multiple de 4.", "Par 25 : terminaison 00, 25, 50 ou 75.", "Le reste se lit sur les deux derniers chiffres ; vérifier : parts × diviseur + reste."],
    exo: "<p>Parmi 1 236 ; 4 550 ; 7 325 ; 9 100 ; 3 418, lesquels sont divisibles par 4 ? par 25 ? par les deux ? <em>(Par 4 : 1 236 ; 9 100. Par 25 : 4 550 ; 7 325 ; 9 100. Par les deux : 9 100.)</em></p>",
    quiz: A.qcm([
      ["Pour la divisibilité par 4, on regarde :", "les deux derniers chiffres", "le dernier chiffre", "la somme des chiffres", "100 est divisible par 4."],
      ["2 316 est divisible par 4 car :", "16 est un multiple de 4", "2 316 est pair", "2 + 3 + 1 + 6 = 12", "Critère par 4."],
      ["2 318 est-il divisible par 4 ?", "non, reste 2", "oui, il est pair", "oui, reste 0", "18 = 4 × 4 + 2."],
      ["Un nombre divisible par 25 se termine par :", "00, 25, 50 ou 75", "5 seulement", "0 seulement", "Multiples de 25 inférieurs à 100."],
      ["1 985 est-il divisible par 25 ?", "non", "oui, il finit par 5", "oui, il finit par 85", "85 = 3 × 25 + 10."],
      ["1 975 ÷ 25 =", "79", "75", "97", "79 × 25 = 1 975."],
      ["Pourquoi les centaines ne comptent-elles pas ?", "car 100 = 4 × 25", "car 100 est pair", "car 100 finit par 0", "Toute centaine se partage en 4 ou en 25."],
      ["Le reste de 1 985 ÷ 25 est :", "10", "5", "15", "85 − 75."],
      ["Lequel est divisible par 4 et par 25 ?", "9 100", "4 550", "1 236", "00 est multiple de 4 et de 25."],
      ["2 316 mangues en tas de 4 donnent :", "579 tas", "529 tas", "597 tas", "579 × 4 = 2 316."]
    ])
  });
})();
