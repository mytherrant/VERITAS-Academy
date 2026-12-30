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
  /* (leçon intermédiaire : source privée) */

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
  /* (leçon intermédiaire : source privée) */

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
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e MATHÉMATIQUES r2 — DIVISIBILITÉ PAR 4 ET PAR 25 ═══════════ */
  function centaine3D() {
    var o = [], i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 25; j++) o.push({ f: "boite", c: [-240 + j * 20, 8, -30 + i * 20], d: [16, 16, 16], coul: i % 2 ? "#FFA726" : "#FB8C00", dessus: "#FFCC80", ec: [0, i * 22, 0] });
    o.push({ f: "boite", c: [0, -3, 0], d: [520, 6, 110], coul: "#8D6E63", dessus: "#A1887F" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
