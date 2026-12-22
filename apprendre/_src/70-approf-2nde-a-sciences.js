/* Leçon APPROFONDIE (validée le 22/12/2026, ex-leçon-test) : 2nde A Sciences r3.
   Gabarit : apprendre_prive/sources/a1-approfondies-1re-cd-maths-1.js (enquête à 3 hypothèses, 3 parties avec
   définition, formule, méthode, attention, à retenir, planches 2D et une planche 3D, fil qui revient à l'enquête,
   dénouement par étapes avec formules, transfert, révision, exercice, 10 QCM) + une animation VRT_A.
   Remplace la version courte de 2nde-a-sciences-facteurs-production (apprendre/_src/68-inter-2nde-a-c.js).
   À placer APRÈS 68-inter-2nde-a-c.js dans apprendre/_src pour être construite. */
(function () {
  "use strict";
  var NUIT = "#001136", BLEU = "#1E499B", GRIS = "#4D5163", VERT = "#17784D", ORANGE = "#C2540A", ROUGE = "#C62828";
  function txt(x, y, t, o) { o = o || {}; return "<text x='" + x + "' y='" + y + "' text-anchor='" + (o.a || "middle") + "' font-size='" + (o.s || 12) + "' font-weight='" + (o.w || 700) + "' fill='" + (o.c || NUIT) + "'>" + t + "</text>"; }
  function svg(w, h, alt, corps) { return "<svg viewBox='0 0 " + w + " " + h + "' role='img' aria-label='" + String(alt).replace(/'/g, "&#39;") + "' font-family='Inter,Arial,sans-serif'><rect width='" + w + "' height='" + h + "' fill='#fff'/>" + corps + "<text x='" + (w - 6) + "' y='" + (h - 5) + "' font-size='8' text-anchor='end' fill='#8A93A6'>Planche VÉRITAS</text></svg>"; }
  function pl2(titre, legende, w, h, alt, corps) { return { type: "2D", titre: titre, legende: legende, svg: svg(w, h, alt, corps) }; }
  function F(nom, f, calcul) { return { nom: nom, f: f, calcul: calcul }; }
  function def(t, h) { return "<div class='def'><b>" + t + "</b>" + h + "</div>"; }
  function ex(t, h) { return "<div class='ex'><b>" + t + "</b>" + h + "</div>"; }
  function astuce(h) { return "<div class='astuce'><b>Astuce pour retenir</b>" + h + "</div>"; }
  function attention(h) { return "<div class='attention'><b>Attention</b>" + h + "</div>"; }
  function formule(h) { return "<p class='formule'>" + h + "</p>"; }
  function methode(t, items) { return "<div class='methode'><b>" + t + "</b><ul>" + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul></div>"; }
  function seg(x1, y1, x2, y2, c, w, tir) { return "<path d='M" + x1 + " " + y1 + "L" + x2 + " " + y2 + "' stroke='" + (c || NUIT) + "' stroke-width='" + (w || 2.5) + "'" + (tir ? " stroke-dasharray='7 5'" : "") + " fill='none'/>"; }
  function ligne(pts, c, w, tir) { return "<polyline points='" + pts.map(function (p) { return p.join(","); }).join(" ") + "' fill='none' stroke='" + (c || NUIT) + "' stroke-width='" + (w || 2.5) + "' stroke-linejoin='round'" + (tir ? " stroke-dasharray='7 5'" : "") + "/>"; }
  function point(x, y, c, t, o) { o = o || {}; return "<circle cx='" + x + "' cy='" + y + "' r='5.5' fill='" + (c || ROUGE) + "' stroke='#fff' stroke-width='1.5'/>" + (t ? txt(x + (o.dx == null ? 10 : o.dx), y + (o.dy == null ? -8 : o.dy), t, { s: o.s || 12, c: c || ROUGE, a: o.a || "start" }) : ""); }
  function bulle(x, y, w, t, c) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='28' rx='12' fill='#fff' stroke='" + (c || "#C9D2E3") + "'/>" + txt(x + w / 2, y + 19, t, { s: 11 }); }
  function perso(x, y, peau, habit) { return "<circle cx='" + x + "' cy='" + y + "' r='11' fill='" + peau + "'/><path d='M" + (x - 14) + " " + (y + 50) + "q0 -36 14 -36t14 36Z' fill='" + habit + "'/><path d='M" + (x - 6) + " " + (y + 50) + "v26M" + (x + 6) + " " + (y + 50) + "v26' stroke='#2E3445' stroke-width='5'/>"; }
  /* QCM : la bonne réponse change de place d'une question à l'autre */
  function qcm(liste) { return liste.map(function (x, i) { var b = i % 3, r = [x[2], x[3]]; r.splice(b, 0, x[1]); return { q: x[0], r: r, b: b, e: x[4] }; }); }

  /* Rendement modèle de l'essai (t/ha) : utilisé par la planche 2D et par l'animation.
     d = dose de NPK en kg/ha ; eau = plafond fixé par l'eau (21 t/ha en saison sèche, 44 t/ha irrigué). */
  function rendement(d, irrigue) {
    var engrais = 18 + 27 * (1 - Math.exp(-d / 220)), plafond = irrigue ? 44 : 21, exces = d > 600 ? 1 - 0.00000015 * (d - 600) * (d - 600) : 1;
    return Math.min(engrais, plafond) * exces;
  }

  /* ── planche 3D : les quatre parcelles de l'essai ── */
  function parcelles3D() {
    var o = [], P = [["A", -270, 26, 0, false], ["B", -90, 40, 1, false], ["C", 90, 78, 1, true], ["D", 270, 36, 2, false]];
    P.forEach(function (p) {
      var x0 = p[1], h = p[2];
      o.push({ f: "boite", c: [x0, -6, 0], d: [150, 12, 110], coul: "#6B4423", dessus: "#8B5A2B" });
      [-40, 0, 40].forEach(function (dx) {
        [-30, 30].forEach(function (dz) {
          o.push({ f: "cylindre", c: [x0 + dx, 0, dz], r: 2.5, h: h, n: 6, coul: "#3E7B2E" });
          o.push({ f: "sphere", c: [x0 + dx, h, dz], r: 8 + h / 8, coul: p[3] === 2 ? "#9E9D24" : "#2E7D32" });
          if (h > 34) o.push({ f: "sphere", c: [x0 + dx + 10, h - 6, dz + 10], r: 6.5, coul: "#FF1744" });
          if (h > 60) { o.push({ f: "sphere", c: [x0 + dx - 10, h - 14, dz + 9], r: 6.5, coul: "#FF1744" }); o.push({ f: "sphere", c: [x0 + dx + 2, h - 22, dz + 12], r: 6, coul: "#FF1744" }); }
        });
      });
      if (p[4]) [-30, 30].forEach(function (dz) { o.push({ f: "boite", c: [x0, 2, dz + 10], d: [140, 3, 3], coul: "#263238" }); });
      if (p[3]) o.push({ f: "boite", c: [x0 - 62, 6, 48], d: [14, 12, 10], coul: p[3] === 2 ? ORANGE : "#F4F1EA", dessus: "#E0E0E0" });
    });
    return o;
  }

  VRT_L("2nde-a-sciences-facteurs-production", {
    c: "2nde A", m: "sciences", rang: 3, titre: "L'influence de certains facteurs sur la production végétale", duree: 40,
    accroche: "Même engrais, même semence, mêmes tomates : à Foumbot, une parcelle donne 420 kg et sa voisine 210 kg. Qu'est-ce qui manquait ?",
    intro: "L'essai de tomates de l'oncle Njoya, à Foumbot, est ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois explications.",
    objectifs: ["citer les facteurs dont dépend la production végétale", "calculer un rendement et un gain de rendement", "définir et repérer un facteur limitant", "expliquer pourquoi un excès d'engrais ne sert à rien, voire nuit"],
    enquete: {
      titre: "L'essai de tomates de l'oncle Njoya",
      svg: svg(640, 220, "Quatre parcelles de tomates de hauteurs différentes, un tuyau de goutte-à-goutte sur la troisième, l'oncle, le voisin et une lycéenne qui discutent",
        "<rect width='640' height='220' fill='#EAF3FB'/><circle cx='590' cy='36' r='22' fill='#F7C948'/><path d='M0 150Q160 120 320 140T640 132V220H0Z' fill='#7A9A3A'/>" +
        [[10, 26, "A"], [120, 36, "B"], [230, 64, "C"], [340, 32, "D"]].map(function (p) {
          var s = "<rect x='" + p[0] + "' y='160' width='95' height='40' fill='#6B4423'/>" + txt(p[0] + 47, 214, "parcelle " + p[2], { s: 10, c: "#fff" }), k;
          for (k = 0; k < 4; k++) { var X = p[0] + 14 + k * 22; s += seg(X, 160, X, 160 - p[1], "#3E7B2E", 2.5) + "<circle cx='" + X + "' cy='" + (160 - p[1]) + "' r='" + (7 + p[1] / 9) + "' fill='" + (p[2] === "D" ? "#9E9D24" : "#2E7D32") + "'/>" + (p[1] > 34 ? "<circle cx='" + (X + 5) + "' cy='" + (166 - p[1]) + "' r='3' fill='" + ROUGE + "'/>" : ""); }
          return s;
        }).join("") + seg(230, 174, 325, 174, "#263238", 3) +
        perso(612, 112, "#5A3A1E", BLEU) + perso(576, 118, "#6B4423", ORANGE) + perso(540, 124, "#4A2E1A", "#7B3F99") +
        bulle(505, 40, 120, "Plus d'engrais !", "#F7C948") + bulle(470, 74, 90, "Et l'eau ?", "#9FC5E8")),
      legende: "Foumbot, en pleine saison sèche : quatre parcelles de 100 m² plantées le même jour avec la même variété de tomates.",
      contexte: "<p>L'oncle Njoya cultive des tomates à Foumbot. Pour savoir si l'engrais vaut son prix, il partage son terrain en <strong>quatre parcelles de 100 m²</strong>, plantées le même jour avec la même variété, en pleine saison sèche. Sa nièce Aïcha, en 2nde A, note tout dans un cahier.</p>",
      documents: [{ t: "Le cahier d'Aïcha", html: "<table class='donnees'><tr><th>Parcelle</th><th>Traitement</th><th>Récolte</th></tr><tr><td>A</td><td>rien (témoin), pluie seule</td><td>180 kg</td></tr><tr><td>B</td><td>5 kg de NPK, pluie seule</td><td>210 kg</td></tr><tr><td>C</td><td>5 kg de NPK + goutte-à-goutte</td><td>420 kg</td></tr><tr><td>D</td><td>10 kg de NPK (double dose), pluie seule</td><td>205 kg, feuilles jaunies aux bords</td></tr></table>" },
        { t: "La météo de la saison", html: "<p>De décembre à février : <strong>18 mm</strong> de pluie en tout, alors qu'un plant de tomate a besoin d'environ <strong>4 mm d'eau par jour</strong>.</p>" }],
      question: "Pourquoi l'engrais seul a-t-il si peu augmenté la récolte, et que faut-il conseiller à l'oncle ?",
      tache: "Calcule le rendement de chaque parcelle, compare-les, repère le facteur limitant et propose un conseil chiffré.",
      hypotheses: ["L'oncle : l'engrais est la clé ; s'il a peu agi, c'est qu'il était de mauvaise qualité.", "Le voisin Moussa : plus on met d'engrais, plus on récolte ; il faut doubler la dose.", "Aïcha : en saison sèche, c'est l'eau qui manque ; tant qu'elle manque, l'engrais ne peut presque rien."]
    },
    parties: [
      { t: "Les facteurs de la production végétale",
        html: def("Production végétale", "Quantité de matière végétale fabriquée par les plantes grâce à la photosynthèse. Elle dépend de facteurs du milieu : la <strong>lumière</strong>, le <strong>dioxyde de carbone</strong> (CO₂), la <strong>température</strong>, l'<strong>eau</strong> et les <strong>sels minéraux</strong> (azote N, phosphore P, potassium K…).") +
          def("Rendement", "Production obtenue par unité de surface. En agriculture, on l'exprime en tonnes par hectare (t/ha) :") +
          formule("R = P ÷ S &nbsp;&nbsp;(P en tonnes, S en hectares ; 1 ha = 10 000 m²)") +
          ex("Parcelle A (témoin)", "S = 100 m² = 0,01 ha ; P = 180 kg = 0,18 t. Donc R = 0,18 ÷ 0,01 = <strong>18 t/ha</strong>.") +
          methode("Comparer des parcelles d'essai", ["une seule chose change d'une parcelle à l'autre (la variable) ;", "une parcelle <strong>témoin</strong> ne reçoit aucun traitement ;", "on ramène chaque récolte à la même unité (t/ha) avant de comparer."]) +
          astuce("Pour passer des m² aux ha, divise par 10 000 : 100 m² = 0,01 ha."),
        planches: [{ type: "3d", titre: "Les quatre parcelles de l'essai", legende: "Fais tourner le terrain : A (témoin), B (engrais), C (engrais + goutte-à-goutte, tuyaux noirs), D (double dose, feuillage jauni). Les plants de C sont les plus hauts et portent le plus de tomates.",
          modele: { h: 300, rx: -24, ry: 14, echelle: 0.86, dy: 6, alt: "Quatre parcelles de terre portant chacune six plants de tomates de hauteurs différentes ; des tuyaux de goutte-à-goutte sur la troisième",
            objets: parcelles3D(),
            etiquettes: [{ p: [-270, 0, 60], t: "A : témoin" }, { p: [-90, 0, 60], t: "B : engrais" }, { p: [90, 75, 0], t: "C : engrais + eau" }, { p: [270, 0, 60], t: "D : double dose", cote: "d" }] } }],
        fil: { html: "<p>Ramenées à l'hectare, les récoltes donnent : A = 18 t/ha, B = 0,21 ÷ 0,01 = <strong>21 t/ha</strong>, C = 0,42 ÷ 0,01 = <strong>42 t/ha</strong>, D = <strong>20,5 t/ha</strong>. Le même engrais (B et C) donne 21 ou 42 t/ha selon qu'il y a de l'eau ou non : ce n'est donc pas sa qualité qui est en cause.</p>", verdicts: [[0, "rejetee", "Même engrais en B et en C : 21 t/ha contre 42 t/ha. L'engrais n'est pas mauvais."]] },
        retenir: "Rendement R = P ÷ S, en t/ha ; on compare toujours à une parcelle témoin." },
      { t: "Le facteur limitant",
        html: def("Facteur limitant", "Facteur présent en quantité insuffisante qui fixe le niveau de la production, quels que soient les autres. Augmenter un autre facteur ne sert presque à rien tant que le facteur limitant n'est pas corrigé : c'est la <strong>loi du minimum</strong>.") +
          formule("Gain de rendement = (R − R<sub>témoin</sub>) ÷ R<sub>témoin</sub> × 100") +
          ex("Parcelles B et C", "B : (21 − 18) ÷ 18 × 100 ≈ <strong>17 %</strong>. C : (42 − 18) ÷ 18 × 100 ≈ <strong>133 %</strong>. L'apport d'eau multiplie l'effet de l'engrais.") +
          ex("Le besoin en eau", "Sur 90 jours, un plant a besoin d'environ 4 × 90 = 360 mm d'eau ; la saison n'en a apporté que 18 mm, soit 5 % du besoin. L'eau est de loin le facteur le plus insuffisant.") +
          attention("Le facteur limitant n'est pas toujours le même : en saison des pluies à Foumbot, ce peut être l'azote du sol ou la lumière sous un ciel couvert."),
        planches: [pl2("Le tonneau de la loi du minimum", "Chaque douelle est un facteur. L'eau ne monte pas plus haut que la douelle la plus courte : en saison sèche, c'est l'eau qui fixe la récolte, même si l'engrais (douelle N-P-K) est haut.", 640, 260, "Tonneau à douelles de hauteurs différentes ; l'eau déborde au niveau de la plus courte, marquée eau",
          (function () {
            var s = "<ellipse cx='320' cy='230' rx='150' ry='18' fill='#E0D3BD'/>", D = [["lumière", 190], ["CO₂", 180], ["chaleur", 175], ["N-P-K", 160], ["eau", 70], ["sol", 170]], k;
            s += "<rect x='182' y='" + (230 - 100) + "' width='276' height='100' fill='#64B5F6' opacity='.55'/>" + seg(182, 130, 458, 130, BLEU, 2, true) + txt(480, 134, "niveau de récolte", { s: 11, c: BLEU, a: "start" });
            for (k = 0; k < D.length; k++) { var x = 185 + k * 46, h = D[k][1]; s += "<rect x='" + x + "' y='" + (230 - h) + "' width='40' height='" + h + "' rx='4' fill='" + (D[k][0] === "eau" ? "#E57373" : "#B98C4E") + "' stroke='#6B4423'/>" + txt(x + 20, 230 - h - 8, D[k][0], { s: 11, c: D[k][0] === "eau" ? ROUGE : NUIT }); }
            s += "<path d='M182 130q-20 6 -26 40' stroke='#64B5F6' stroke-width='5' fill='none'/>" + txt(110, 190, "ça déborde ici", { s: 11, c: BLEU });
            return s;
          })())],
        fil: { html: "<p>L'engrais seul n'apporte que 17 % de récolte en plus, l'engrais avec de l'eau 133 % : en saison sèche, l'<strong>eau</strong> est le facteur limitant. Tant qu'elle manque, les stomates se ferment, la photosynthèse ralentit et l'azote, le phosphore et le potassium restent inutilisés dans le sol.</p>", verdicts: [[2, "validee", "Gain : 17 % avec l'engrais seul, 133 % avec engrais + eau. L'eau était le facteur limitant."]] },
        retenir: "Le facteur le plus insuffisant fixe la production : on le corrige en premier." },
      { t: "La dose d'engrais : ni trop peu, ni trop",
        html: def("Dose optimale", "Quantité d'engrais au-delà de laquelle le rendement n'augmente plus. Au-delà, un <strong>excès</strong> brûle les racines (le sol devient trop salé), gaspille l'argent et pollue les rivières.") +
          formule("Dose par hectare = dose sur la parcelle ÷ S &nbsp;: 5 kg ÷ 0,01 ha = 500 kg/ha") +
          ex("Parcelle D", "10 kg sur 0,01 ha, soit 1 000 kg/ha : 20,5 t/ha, moins que B (21 t/ha) qui en a reçu deux fois moins. Les bords jaunis des feuilles sont des brûlures d'excès d'engrais.") +
          methode("Lire une courbe de réponse à l'engrais", ["décrire les phases : hausse, plateau, éventuelle baisse ;", "repérer le plateau : un autre facteur est devenu limitant ;", "lire la dose à partir de laquelle la courbe ne monte plus : c'est la dose optimale."]) +
          attention("Le plateau dépend des autres facteurs : avec le goutte-à-goutte, il monte (l'eau n'est plus limitante) et la dose utile peut être plus élevée."),
        planches: [pl2("Le rendement selon la dose de NPK", "En saison sèche (courbe rouge), le rendement plafonne vers 21 t/ha dès 150 kg/ha : l'eau limite. Avec le goutte-à-goutte (courbe bleue), le plafond monte à 42 t/ha pour 500 kg/ha. Au-delà de 600 kg/ha, l'excès fait baisser la récolte.", 640, 260, "Deux courbes de rendement en fonction de la dose d'engrais, l'une plafonnant à vingt et une tonnes, l'autre montant à quarante-deux tonnes",
          (function () {
            var X = function (d) { return 70 + d * 0.5; }, Y = function (r) { return 220 - r * 4; }, sec = [], irr = [], d;
            for (d = 0; d <= 1000; d += 25) { sec.push([X(d).toFixed(1), Y(rendement(d, false)).toFixed(1)]); irr.push([X(d).toFixed(1), Y(rendement(d, true)).toFixed(1)]); }
            var s = seg(70, 220, 590, 220, GRIS, 1.5) + seg(70, 220, 70, 30, GRIS, 1.5) + txt(596, 224, "dose (kg/ha)", { s: 10.5, c: GRIS, a: "start" }) + txt(76, 26, "R (t/ha)", { s: 10.5, c: GRIS, a: "start" });
            [0, 250, 500, 750, 1000].forEach(function (v) { s += seg(X(v), 216, X(v), 224, GRIS, 1.5) + txt(X(v), 238, String(v), { s: 10, c: GRIS }); });
            [10, 20, 30, 40].forEach(function (v) { s += seg(66, Y(v), 74, Y(v), GRIS, 1.5) + txt(60, Y(v) + 4, String(v), { s: 10, c: GRIS, a: "end" }); });
            s += ligne(sec, ROUGE, 3) + ligne(irr, BLEU, 3);
            s += point(X(0), Y(18), GRIS, "A", { dx: 8, dy: 16 }) + point(X(500), Y(21), ROUGE, "B", { dy: 18 }) + point(X(500), Y(rendement(500, true)), BLEU, "C") + point(X(1000), Y(20.5), ORANGE, "D", { dx: -18, dy: 18 });
            return s;
          })())],
        fil: { html: "<p>La parcelle D a reçu 1 000 kg/ha de NPK, deux fois la dose de B, et a donné 20,5 t/ha, un peu <strong>moins</strong> que B. Doubler l'engrais n'a rien rapporté : l'eau limitait déjà, et l'excès a brûlé les feuilles. L'argent du second sac est perdu.</p>", verdicts: [[1, "rejetee", "Double dose (D) : 20,5 t/ha, moins que B (21 t/ha). Au-delà de l'optimum, l'excès nuit."]] },
        retenir: "Au-delà de la dose optimale, l'engrais ne sert plus et peut nuire." }
    ],
    denouement: {
      titre: "Le conseil d'Aïcha : d'abord l'eau, puis la bonne dose",
      etapes: ["Ramenés à l'hectare, les rendements sont 18, 21, 42 et 20,5 t/ha (indice 1).", "Le gain passe de 17 % (engrais seul) à 133 % (engrais + eau) : l'eau est le facteur limitant (indice 2).", "Doubler la dose (D) n'apporte rien et brûle les feuilles (indice 3)."],
      formules: [
        F("Surface", "100 m² ÷ 10 000", "0,01 ha"),
        F("Rendement de A", "R = P ÷ S = 0,18 ÷ 0,01", "18 t/ha"),
        F("Rendements de B, C, D", "0,21 ÷ 0,01 ; 0,42 ÷ 0,01 ; 0,205 ÷ 0,01", "21 ; 42 ; 20,5 t/ha"),
        F("Gain de B", "(21 − 18) ÷ 18 × 100", "≈ 17 %"),
        F("Gain de C", "(42 − 18) ÷ 18 × 100", "≈ 133 %"),
        F("Dose de B", "5 kg ÷ 0,01 ha", "500 kg/ha")
      ],
      reponse: "<p>Les rendements sont de 18 t/ha pour le témoin A, 21 t/ha avec l'engrais seul (B), 42 t/ha avec l'engrais et le goutte-à-goutte (C) et 20,5 t/ha avec la double dose (D). Le même engrais donne 21 ou 42 t/ha selon l'eau disponible : il n'est donc pas de mauvaise qualité (l'oncle se trompait). En saison sèche, la pluie n'a couvert que 5 % du besoin des plants : l'<strong>eau est le facteur limitant</strong>, et tant qu'elle manque l'engrais ne fait gagner que 17 % (Aïcha avait raison). Doubler la dose (D) n'apporte rien et brûle les feuilles : au-delà de l'optimum, l'engrais est gaspillé (Moussa se trompait). Conseil : installer d'abord l'irrigation, puis garder la dose de 500 kg/ha de NPK ; la récolte passe de 180 à 420 kg sur 100 m².</p>",
      transfert: "<p>Sur une parcelle de 250 m² irriguée mais sans engrais, une voisine récolte 600 kg de tomates. Calcule son rendement et le gain par rapport au témoin A. Quel facteur est sans doute limitant chez elle ? <em>(R = 0,6 ÷ 0,025 = 24 t/ha ; gain ≈ 33 % ; les sels minéraux, puisque l'eau ne manque plus.)</em></p>"
    },
    apc: { situation: "Deux parcelles de tomates voisines, à Foumbot, reçoivent le même engrais en saison sèche, mais l'une produit deux fois plus que l'autre.", tache: "Calcule les rendements, repère le facteur limitant et propose un conseil chiffré au producteur." },
    revision: ["Facteurs de la production végétale : lumière, CO₂, température, eau, sels minéraux.", "Rendement R = P ÷ S, en t/ha (1 ha = 10 000 m²).", "Gain = (R − R témoin) ÷ R témoin × 100.", "Facteur limitant : le plus insuffisant fixe la production (loi du minimum).", "Au-delà de la dose optimale, l'engrais est gaspillé et peut nuire."],
    exo: "<p>Un champ de maïs de 2 500 m² produit 1,5 t sans engrais et 2,4 t avec 125 kg de NPK. Calcule les deux rendements, le gain en pourcentage et la dose de NPK par hectare. <em>(6 t/ha et 9,6 t/ha ; gain 60 % ; 500 kg/ha.)</em></p>",
    quiz: qcm([
      ["100 m² correspondent à :", "0,01 ha", "0,1 ha", "1 ha", "1 ha = 10 000 m²."],
      ["Le rendement d'une parcelle de 0,01 ha qui produit 0,18 t est :", "18 t/ha", "1,8 t/ha", "180 t/ha", "R = 0,18 ÷ 0,01."],
      ["Un facteur limitant est :", "le facteur le plus insuffisant", "le facteur le plus abondant", "toujours l'engrais", "Loi du minimum."],
      ["En saison sèche à Foumbot, le facteur limitant de l'essai est :", "l'eau", "la lumière", "le CO₂", "La pluie couvre 5 % du besoin."],
      ["Le gain de rendement de C (42 t/ha) par rapport à A (18 t/ha) est d'environ :", "133 %", "24 %", "57 %", "(42 − 18) ÷ 18 × 100."],
      ["Une parcelle témoin sert à :", "comparer avec les parcelles traitées", "recevoir le plus d'engrais", "remplacer l'irrigation", "Elle ne reçoit aucun traitement."],
      ["Doubler la dose d'engrais au-delà de l'optimum :", "n'augmente plus le rendement et peut nuire", "double toujours la récolte", "remplace l'eau", "Parcelle D."],
      ["5 kg d'engrais sur 0,01 ha correspondent à :", "500 kg/ha", "50 kg/ha", "5 000 kg/ha", "5 ÷ 0,01."],
      ["Sur une courbe de réponse, le plateau signifie :", "qu'un autre facteur est devenu limitant", "que la plante est morte", "que l'engrais est de mauvaise qualité", "Changement de facteur limitant."],
      ["Quand l'eau manque, les stomates :", "se ferment et la photosynthèse ralentit", "s'ouvrent davantage", "absorbent l'engrais", "Limiter les pertes d'eau."]
    ])
  });

  /* Animation : l'élève règle la dose de NPK et l'irrigation, et voit le rendement et le facteur limitant. */
  VRT_A("2nde-a-sciences-facteurs-production", 2, "Règle l'engrais et l'eau, observe la récolte", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:10px 20px;align-items:end'><label class='labo-c'><span>Dose de NPK : <b data-dv>500</b> kg/ha</span><input type='range' min='0' max='1000' step='25' value='500' data-d style='width:220px'></label>" +
      "<label class='labo-c' style='display:flex;gap:6px;align-items:center'><input type='checkbox' data-i> goutte-à-goutte</label></div><div data-g style='margin-top:10px'></div><p data-r style='margin:8px 0 0'></p>";
    var D = el.querySelector("[data-d]"), I = el.querySelector("[data-i]");
    function maj() {
      var d = +D.value, irr = I.checked, r = rendement(d, irr), kg = Math.round(r * 10), sec = rendement(d, false), s = "", k;
      el.querySelector("[data-dv]").textContent = d;
      s += "<rect width='470' height='120' fill='#F3EFE2'/><rect x='20' y='" + (110 - r * 2.2).toFixed(1) + "' width='70' height='" + (r * 2.2).toFixed(1) + "' fill='" + (irr ? BLEU : ROUGE) + "'/>" + txt(55, (104 - r * 2.2).toFixed(1), String(Math.round(r * 10) / 10).replace(".", ",") + " t/ha", { s: 11 });
      for (k = 0; k < Math.min(30, Math.round(kg / 15)); k++) s += "<circle cx='" + (130 + (k % 15) * 22) + "' cy='" + (40 + Math.floor(k / 15) * 30) + "' r='9' fill='" + ROUGE + "'/>";
      s += txt(300, 108, "récolte sur 100 m² : " + kg + " kg", { s: 12 });
      el.querySelector("[data-g]").innerHTML = "<svg viewBox='0 0 470 120' style='max-width:520px;width:100%' role='img' aria-label='Barre de rendement et tomates récoltées'>" + s + "</svg>";
      var lim = !irr && sec >= 20.9 ? "l'<b>eau</b> est le facteur limitant : ajoute du goutte-à-goutte." : d > 600 ? "<b>excès d'engrais</b> : la récolte baisse et le sol se sale." : d < 400 ? "les <b>sels minéraux</b> limitent : la dose est trop faible." : "bon équilibre eau-engrais.";
      el.querySelector("[data-r]").innerHTML = "R = " + String(Math.round(r * 10) / 10).replace(".", ",") + " t/ha · gain par rapport au témoin : " + Math.round((r - 18) / 18 * 100) + " % · " + lim;
    }
    D.addEventListener("input", maj); I.addEventListener("change", maj); maj();
  });
})();
