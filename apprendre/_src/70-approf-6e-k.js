/* Leçons APPROFONDIES — lot 6b (23/12/2026) : 5e Latin r2, r3, r4 ; 5e Arts r3.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : leçons payantes, publiées par tools/build_apprendre_inter.cjs.
   Latin : phrases authentiques avec leur référence (César, Horace, Virgile, Cicéron, Tite-Live, Juvénal, Vulgate, Descartes) ;
   toute phrase écrite pour l'exercice porte la mention « phrase d'exercice ». Situations et personnages : inventés. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, rect = A.rect, seg = A.seg, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  /* sol en petits carreaux, interrompu sous les objets posés (trous = [x, z, demi-largeur, demi-profondeur]) :
     sinon le tri par profondeur du moteur 3D dessine des carreaux par-dessus le bas des objets. */
  function solFin(l, p, c, trous) {
    var o = [], X = [], Z = [], i, j; trous = trous || [];
    function bornes(d, k, r) { var t = [], n = Math.round(d / 20); for (var q = 0; q <= n; q++) t.push(-d / 2 + q * d / n); trous.forEach(function (h) { t.push(h[k] - h[r], h[k] + h[r]); }); return t.sort(function (a, b) { return a - b; }); }
    X = bornes(l, 0, 2); Z = bornes(p, 1, 3);
    for (i = 0; i < X.length - 1; i++) for (j = 0; j < Z.length - 1; j++) {
      var a = X[i], b = X[i + 1], u = Z[j], v = Z[j + 1], mx = (a + b) / 2, mz = (u + v) / 2;
      if (b - a < 0.5 || v - u < 0.5 || trous.some(function (h) { return Math.abs(mx - h[0]) < h[2] && Math.abs(mz - h[1]) < h[3]; })) continue;
      o.push({ f: "poly", pts: [[a, 0, u], [a, 0, v], [b, 0, v], [b, 0, u]], coul: c });
    }
    return o;
  }
  function bulle(x, y, l, h, c, t, s) { return rect(x, y, l, h, c, { rx: 10 }) + txt(x + l / 2, y + h / 2 + 5, t, { s: s || 13, c: "#fff" }); }
  function barres(D, x0, max, larg) { return D.map(function (d, i) { var y = 22 + i * 40; return txt(x0 - 10, y + 19, d[0], { s: 12, a: "end" }) + rect(x0, y, d[1] / max * larg, 28, d[2], { rx: 5 }) + txt(x0 + 8 + d[1] / max * larg, y + 19, d[3], { s: 12, a: "start" }); }).join(""); }
  var EXO = " <small>(phrase d'exercice)</small>";

  /* ═══════════ 5e LATIN r2 — ESSE ET SES COMPOSÉS (INFECTUM) ═══════════ */
  var ESSE = [["1re sg.", "sum", "eram", "ero"], ["2e sg.", "es", "eras", "eris"], ["3e sg.", "est", "erat", "erit"], ["1re pl.", "sumus", "eramus", "erimus"], ["2e pl.", "estis", "eratis", "eritis"], ["3e pl.", "sunt", "erant", "erunt"]];
  function temps3D() {
    var o = solFin(420, 220, "#CFD8DC", [[-120, 0, 45, 30], [0, 0, 45, 30], [120, 0, 45, 30]]);
    [[K.BLEU, -120], [K.VERT, 0], [K.OR, 120]].forEach(function (t, j) { for (var i = 0; i < 6; i++) o.push({ f: "boite", c: [t[1], 10 + i * 22, 0], d: [90, 18, 60], coul: t[0], dessus: "#ECEFF1", ec: [0, i * 6, j * 20 - 20] }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e LATIN r3 — LES DIVINITÉS ROMAINES ═══════════ */
  var DIEUX = [["Jupiter", "roi des dieux, ciel", "foudre, aigle", "Zeus"], ["Junon", "mariage, épouse de Jupiter", "paon", "Héra"], ["Neptune", "mer", "trident", "Poséidon"], ["Mars", "guerre", "lance, casque", "Arès"], ["Vénus", "amour, beauté", "colombe", "Aphrodite"], ["Minerve", "sagesse, artisans", "chouette", "Athéna"], ["Mercure", "messager, commerce", "caducée, sandales ailées", "Hermès"], ["Vulcain", "feu, forge", "marteau", "Héphaïstos"], ["Cérès", "moissons", "épis de blé", "Déméter"], ["Vesta", "foyer", "feu sacré", "Hestia"]];
  var PLANETES = [["Mercure", 1, K.GRIS], ["Vénus", 1, K.OR], ["Terre", 0, K.BLEU], ["Mars", 1, K.ROUGE], ["Jupiter", 1, K.ORANGE], ["Saturne", 1, K.OR], ["Uranus", 0, K.VERT], ["Neptune", 1, K.BLEU]];
  /* Attributs dessinés, centrés sur (0, 0), environ 50 × 50 */
  function trait(d, c, w) { return "<path d='" + d + "' fill='none' stroke='" + c + "' stroke-width='" + (w || 3) + "' stroke-linecap='round' stroke-linejoin='round'/>"; }
  function plein(d, c, b) { return "<path d='" + d + "' fill='" + c + "'" + (b ? " stroke='" + b + "' stroke-width='1.5' stroke-linejoin='round'" : "") + "/>"; }
  function oeil(x, y, r) { return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "' fill='#fff' stroke='#4E342E' stroke-width='1'/><circle cx='" + x + "' cy='" + y + "' r='" + r * 0.5 + "' fill='#001136'/>"; }
  var ATTRIBUTS = {
    foudre: plein("M6 -25 L-14 3 L-3 3 L-9 25 L15 -7 L4 -7 L14 -25 Z", "#FFC107", "#B26A00"),
    paon: [-72, -48, -24, 0, 24, 48, 72].map(function (a) { return "<g transform='rotate(" + a + " 0 14)'><path d='M0 14 L0 -14' stroke='#2E7D32' stroke-width='2'/><ellipse cx='0' cy='-17' rx='6' ry='8' fill='#43A047'/><circle cx='0' cy='-18' r='3.4' fill='#FFC107'/><circle cx='0' cy='-18' r='1.8' fill='#0D47A1'/></g>"; }).join("") + "<ellipse cx='0' cy='15' rx='7' ry='10' fill='#1565C0'/><circle cx='0' cy='0' r='5' fill='#1565C0'/>" + plein("M-2 1 L2 1 L0 6 Z", "#FFB300") + "<circle cx='-2' cy='-1' r='0.9' fill='#fff'/><circle cx='2' cy='-1' r='0.9' fill='#fff'/>",
    trident: trait("M0 26 L0 -20 M-13 -18 L-13 -8 Q-13 0 0 0 Q13 0 13 -8 L13 -18", "#546E7A", 4) + plein("M0 -27 L5 -18 L-5 -18 Z M-13 -25 L-8 -16 L-18 -16 Z M13 -25 L18 -16 L8 -16 Z", "#546E7A"),
    lance: trait("M22 25 L22 -14", "#6D4C41", 3.5) + plein("M22 -27 L27 -13 L17 -13 Z", "#78909C") + plein("M-22 12 L-22 -2 Q-20 -18 -5 -18 Q10 -18 11 -2 L11 4 L2 4 L2 14 L-5 18 L-5 4 L-13 4 L-13 18 Z", "#B0BEC5", "#455A64") + plein("M-27 0 Q-25 -26 -4 -26 Q8 -26 13 -14 Q4 -21 -5 -20 Q-20 -19 -22 0 Z", "#C62828"),
    colombe: plein("M-26 6 Q-14 -2 -4 -2 Q4 -4 8 -10 Q14 -18 21 -12 L27 -10 L21 -7 Q20 10 4 13 Q-8 15 -14 10 L-27 14 Z", "#FAFAFA", "#607D8B") + plein("M-6 0 Q-14 -14 -8 -25 Q4 -18 8 -2 Z", "#ECEFF1", "#607D8B") + plein("M21 -12 L28 -10 L21 -7 Z", "#FFB300") + "<circle cx='16' cy='-11' r='1.5' fill='#001136'/>",
    chouette: plein("M-15 -20 L-9 -15 Q0 -19 9 -15 L15 -20 Q20 -4 16 10 Q10 24 0 24 Q-10 24 -16 10 Q-20 -4 -15 -20 Z", "#A1887F", "#4E342E") + "<ellipse cx='0' cy='11' rx='9' ry='11' fill='#EFEBE9'/>" + oeil(-7, -7, 6.5) + oeil(7, -7, 6.5) + plein("M-3 -3 L3 -3 L0 4 Z", "#FFB300") + trait("M-5 25 L-5 27 M5 25 L5 27", "#FFB300", 3),
    caducée: trait("M0 26 L0 -20", "#8D6E63", 3.5) + trait("M0 24 Q-12 17 0 10 Q14 3 0 -4 Q-10 -9 -7 -14", "#2E7D32", 2.8) + trait("M0 24 Q12 17 0 10 Q-14 3 0 -4 Q10 -9 7 -14", "#1565C0", 2.8) + plein("M0 -17 Q-10 -28 -24 -23 Q-18 -16 -10 -15 Z M0 -17 Q10 -28 24 -23 Q18 -16 10 -15 Z", "#ECEFF1", "#607D8B") + "<circle cx='0' cy='-22' r='4' fill='#FFC107'/>",
    marteau: "<g transform='rotate(-35)'>" + rect(-3, -12, 6, 38, "#8D6E63", { rx: 2 }) + rect(-17, -24, 34, 15, "#546E7A", { rx: 3 }) + "</g>",
    épis: [-22, 0, 22].map(function (a) { return "<g transform='rotate(" + a + " 0 26)'>" + trait("M0 26 L0 -14", "#B8860B", 2) + [0, 1, 2, 3].map(function (i) { return "<ellipse cx='-4' cy='" + (-15 + i * 7) + "' rx='2.8' ry='4.6' transform='rotate(-25 -4 " + (-15 + i * 7) + ")' fill='#E0A82E'/><ellipse cx='4' cy='" + (-15 + i * 7) + "' rx='2.8' ry='4.6' transform='rotate(25 4 " + (-15 + i * 7) + ")' fill='#E0A82E'/>"; }).join("") + "<ellipse cx='0' cy='-20' rx='2.8' ry='5' fill='#E0A82E'/></g>"; }).join(""),
    feu: plein("M0 -26 Q16 -8 14 4 Q13 14 0 14 Q-13 14 -14 3 Q-14 -5 -7 -10 Q-6 -3 -2 -4 Q3 -12 0 -26 Z", "#E65100") + plein("M1 -8 Q8 1 7 7 Q5 13 0 13 Q-6 13 -7 7 Q-6 2 -3 1 Q1 0 1 -8 Z", "#FFC107") + plein("M-20 15 L20 15 L13 25 L-13 25 Z", "#8D6E63")
  };
  var CLE_ATTR = ["foudre", "paon", "trident", "lance", "colombe", "chouette", "caducée", "marteau", "épis", "feu"];
  function systeme3D() {
    var o = [sol(480, 160, "#263238", "#37474F"), { f: "sphere", c: [-215, 22, 0], r: 22, n: 14, coul: "#FFC107" }];
    PLANETES.forEach(function (p, i) { o.push({ f: "sphere", c: [-160 + i * 50, 14, 0], r: i === 4 || i === 5 ? 15 : 9, n: 12, coul: p[2] }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e LATIN r4 — LES CAS ET LES FONCTIONS ═══════════ */
  var CAS = [["nominatif", "sujet, attribut", "rosa", K.NUIT], ["vocatif", "apostrophe", "rosa", K.VIOLET], ["accusatif", "COD", "rosam", K.ROUGE], ["génitif", "complément du nom", "rosae", K.VERT], ["datif", "complément d'attribution", "rosae", K.OR], ["ablatif", "compléments circonstanciels", "rosā", K.BLEU]];
  function cas3D() {
    var o = solFin(460, 180, "#CFD8DC");
    CAS.forEach(function (c, i) { o.push({ f: "boite", c: [-175 + i * 70, 20, 0], d: [56, 40, 56], coul: c[3], dessus: "#ECEFF1", ec: [0, 0, (i % 2 ? 1 : -1) * 30] }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e ARTS r3 — LES ARTS SCÉNIQUES ═══════════ */
  var ZONES = [["lointain cour", "lointain centre", "lointain jardin"], ["milieu cour", "centre", "milieu jardin"], ["face cour", "face centre", "face jardin"]];
  function scene3D() {
    var o = solFin(440, 260, "#6D4C41", [[0, 0, 150, 100], [-160, 70, 12, 20], [160, 70, 12, 20]]).concat([{ f: "boite", c: [0, 6, 0], d: [300, 12, 200], coul: "#8D6E63", dessus: "#BCAAA4" }, { f: "boite", c: [0, 50, 96], d: [300, 80, 8], coul: K.ROUGE, dessus: "#EF9A9A" },
      { f: "boite", c: [-160, 45, 70], d: [24, 90, 40], coul: "#B71C1C", dessus: "#EF9A9A", ec: [-30, 0, 0] }, { f: "boite", c: [160, 45, 70], d: [24, 90, 40], coul: "#B71C1C", dessus: "#EF9A9A", ec: [30, 0, 0] }]);
    for (var i = 0; i < 3; i++) o.push({ f: "cylindre", c: [-90 + i * 90, 12, -40], r: 10, h: 40, n: 10, coul: [K.BLEU, K.VERT, K.OR][i] });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
