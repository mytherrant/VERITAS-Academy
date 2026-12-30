/* Leçons APPROFONDIES — lot 2c (22/12/2026) : 5e Informatique r4, r5 ; 5e Géographie r2, r3.
   Remplacent les versions courtes de 66-inter-5e-a.js / 66-inter-5e-b.js. Outils : 70-approf-00-outils.js.
   Géographie : chiffres mondiaux arrondis (ordre de grandeur, vers 2023), signalés comme tels. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }

  /* ═══════════ 5e INFORMATIQUE r4 — APPRENDRE À ÉCHANGER AVEC UNE IA ═══════════ */
  var BRIQUES = [["tâche", "Explique-moi…", K.BLEU], ["sujet précis", "l'addition de 1/3 et 1/4", K.VIOLET], ["niveau", "pour un élève de 5e", K.VERT], ["format", "en 3 étapes avec un exemple", K.ORANGE], ["limites", "sans faire mon exercice", K.ROUGE]];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e INFORMATIQUE r5 — LA TYPOLOGIE DES PÉRIPHÉRIQUES ═══════════ */
  function poste3D() {
    var o = [sol(480, 300, "#BCAAA4", "#D7CCC8"), { f: "boite", c: [0, 20, 0], d: [460, 6, 220], coul: "#8D6E63", dessus: "#A1887F" },
      { f: "boite", c: [0, 60, -60], d: [50, 80, 90], coul: "#455A64", dessus: "#546E7A" }];
    var P = [[-170, -60, K.BLEU, [26, 14, 50], 30], [-120, 40, K.BLEU, [60, 6, 24], 26], [120, -70, K.ORANGE, [90, 60, 8], 56], [170, 40, K.ORANGE, [50, 30, 40], 38], [-40, 70, K.VIOLET, [40, 34, 40], 40], [70, 70, K.VERT, [20, 8, 30], 27]];
    P.forEach(function (p) { o.push({ f: "boite", c: [p[0], p[4], p[1]], d: p[3], coul: p[2], dessus: "#ECEFF1", ec: [p[0] * 0.4, 30, p[1] * 0.5] }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e GÉOGRAPHIE r2 — TP : CALCULER LES INDICATEURS DÉMOGRAPHIQUES ═══════════ */
  function colonnes3D() {
    var o = [sol(460, 240)], D = [[-110, 36, K.BLEU], [-60, 9, K.ROUGE], [-10, 27, K.VERT], [70, 25, K.BLEU], [120, 10, K.ROUGE], [170, 15, K.VERT]];
    D.forEach(function (d) { o.push({ f: "boite", c: [d[0], d[1] * 2.5, 0], d: [40, d[1] * 5, 40], coul: d[2], dessus: "#ECEFF1" }); });
    o.push({ f: "boite", c: [-60, 1, 60], d: [170, 2, 14], coul: "#FFB300", dessus: "#FFCA28" }, { f: "boite", c: [120, 1, 60], d: [170, 2, 14], coul: "#90A4AE", dessus: "#B0BEC5" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e GÉOGRAPHIE r3 — L'INÉGALE RÉPARTITION DE LA POPULATION MONDIALE ═══════════ */
  function relief3D() {
    var o = [], i, R = function (k) { var x = Math.sin(k * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
    o.push({ f: "boite", c: [-130, -4, 0], d: [220, 8, 220], coul: "#689F38", dessus: "#8BC34A" }, { f: "boite", c: [130, -4, 0], d: [220, 8, 220], coul: "#E0B26B", dessus: "#F3D19C" });
    o.push({ f: "cone", c: [-190, 0, 80], r: 28, h: 34, coul: "#558B2F" }, { f: "cylindre", c: [-60, 0, -50], r: 30, h: 2, n: 18, coul: "#4FC3F7" });
    for (i = 0; i < 46; i++) o.push({ f: "boite", c: [-220 + R(i) * 180, 6, -90 + R(i + 11) * 180], d: [8, 12, 8], coul: i % 4 ? "#ECEFF1" : "#FFCC80", dessus: "#B71C1C" });
    for (i = 0; i < 3; i++) o.push({ f: "boite", c: [80 + i * 50, 6, -40 + i * 40], d: [8, 12, 8], coul: "#ECEFF1", dessus: "#B71C1C" });
    o.push({ f: "cone", c: [180, 0, 70], r: 40, h: 20, coul: "#E6B566" }, { f: "cone", c: [100, 0, 80], r: 30, h: 14, coul: "#E6B566" }, { f: "sphere", c: [150, 150, -80], r: 20, coul: "#FFB300" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
