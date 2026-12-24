/* Leçons APPROFONDIES — lot 6c (23/12/2026) : 5e Arts r5, r7 ; 6e Arts r1, r2.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : leçons payantes, publiées par tools/build_apprendre_inter.cjs.
   Situations, personnages, mesures et inventaires : inventés pour l'exercice. */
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
  function ell(cx, cy, rx, ry, c, f, w) { return "<ellipse cx='" + cx + "' cy='" + cy + "' rx='" + rx + "' ry='" + ry + "' fill='" + (f || "none") + "' stroke='" + c + "' stroke-width='" + (w || 2) + "'/>"; }
  function arbre(x, y, h, c) { return rect(x - h * 0.06, y - h * 0.4, h * 0.12, h * 0.4, "#6D4C41") + "<circle cx='" + x + "' cy='" + (y - h * 0.62) + "' r='" + (h * 0.3) + "' fill='" + (c || K.VERT) + "'/>"; }

  /* ═══════════ 5e ARTS r5 — DESSINER LES OBJETS DOMESTIQUES ═══════════ */
  function marmite3D() {
    return solFin(400, 240, "#EFEBE9", [[-60, 0, 42, 42], [70, 12, 70, 38]]).concat([{ f: "cylindre", c: [-60, 0, 0], r: 60, h: 80, n: 22, coul: "#546E7A" },
      { f: "boite", c: [-134, 60, 0], d: [30, 12, 26], coul: "#FFB300", dessus: "#FFD54F", ec: [-30, 0, 0] }, { f: "boite", c: [14, 60, 0], d: [30, 12, 26], coul: "#FFB300", dessus: "#FFD54F", ec: [30, 0, 0] },
      { f: "boite", c: [70, 1, 12], d: [140, 2, 76], coul: "#8D6E63", dessus: "#8D6E63" }, { f: "sphere", c: [-185, 150, -20], r: 14, n: 12, coul: "#FFC107", ombre: false }]);
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e ARTS r7 — DESSINER UN PAYSAGE ═══════════ */
  function plans3D() {
    return [sol(460, 300, "#90CAF9", "#BBDEFB"), { f: "boite", c: [0, 30, 110], d: [440, 60, 10], coul: "#9FA8DA", dessus: "#C5CAE9", ec: [0, 0, 50] },
      { f: "boite", c: [0, 22, 30], d: [440, 44, 10], coul: "#81C784", dessus: "#A5D6A7", ec: [0, 0, 0] }, { f: "boite", c: [0, 14, -60], d: [440, 28, 10], coul: K.VERT, dessus: "#66BB6A", ec: [0, 0, -50] },
      { f: "cylindre", c: [-150, 28, -60], r: 6, h: 40, n: 8, coul: "#6D4C41" }, { f: "sphere", c: [-150, 80, -60], r: 26, n: 12, coul: "#2E7D32" }];
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e ARTS r1 — PRÉSENTATION DES ARTS PLASTIQUES ═══════════ */
  var EXPO = [["dessins", 16, K.BLEU, "16 (40 %)"], ["peintures", 10, K.ROUGE, "10 (25 %)"], ["sculptures", 6, K.ORANGE, "6 (15 %)"], ["poteries", 5, K.VERT, "5 (12,5 %)"], ["objets décorés", 3, K.VIOLET, "3 (7,5 %)"]];
  function atelier3D() {
    return solFin(420, 220, "#CFD8DC", [[-100, 0, 35, 35], [100, 0, 35, 35]]).concat([{ f: "boite", c: [-100, 15, 0], d: [70, 30, 70], coul: "#ECEFF1", dessus: "#FFFFFF" }, { f: "boite", c: [-100, 70, 0], d: [50, 80, 40], coul: "#8D6E63", dessus: "#A1887F" },
      { f: "boite", c: [-100, 125, 0], d: [30, 22, 26], coul: "#A1887F", dessus: "#BCAAA4", ec: [-34, 4, 0] }, { f: "boite", c: [100, 15, 0], d: [70, 30, 70], coul: "#ECEFF1", dessus: "#FFFFFF" },
      { f: "cylindre", c: [100, 30, 0], r: 26, h: 30, n: 16, coul: "#BF5B2C" }, { f: "cylindre", c: [100, 60, 0], r: 20, h: 22, n: 16, coul: "#D27D4B", ec: [0, 14, 0] }, { f: "cylindre", c: [100, 82, 0], r: 12, h: 14, n: 16, coul: "#E0A070", ec: [0, 28, 0] }]);
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e ARTS r2 — PRÉSENTATION DES ARTS MUSICAUX ═══════════ */
  var FAM = [["tam-tam", "percussions"], ["balafon", "percussions"], ["maracas", "percussions"], ["flûte", "vents"], ["guitare", "cordes"]];
  function balafon3D() {
    var o = [sol(440, 220, "#D7CCC8", "#EFEBE9"), { f: "boite", c: [0, 40, -40], d: [400, 6, 10], coul: "#5D4037", dessus: "#6D4C41" }, { f: "boite", c: [0, 40, 40], d: [400, 6, 10], coul: "#5D4037", dessus: "#6D4C41" }];
    for (var i = 0; i < 8; i++) {
      var l = 110 - i * 8, x = -175 + i * 50;
      o.push({ f: "boite", c: [x, 46, 0], d: [34, 6, l], coul: "#A1887F", dessus: "#D7CCC8", ec: [0, 30, 0] });
      o.push({ f: "sphere", c: [x, 20, 0], r: 22 - i * 1.2, n: 12, coul: "#C8A165" });
    }
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
