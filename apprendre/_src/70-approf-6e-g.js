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
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e ORIENTATION r2 — LES ACTIVITÉS DE FORMATION DU SERVICE D'ORIENTATION ═══════════ */
  function seance3D() {
    var o = [sol(460, 200)], i;
    for (i = 0; i < 4; i++) { var x = -165 + i * 110; o.push({ f: "boite", c: [x, 25, 0], d: [64, 50, 50], coul: K.VERT, dessus: "#A5D6A7", ec: [0, i * 6, 0] }, { f: "boite", c: [x + 55, 8, 0], d: [30, 16, 50], coul: K.ORANGE, dessus: "#FFCC80", ec: [0, i * 6, 0] }); }
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e ORIENTATION r3 — LES SERVICES ADAPTÉS AUX ÉLÈVES ═══════════ */
  var SERVICES = [["infirmerie", "#E53935", -150, -50], ["surveillance générale", K.NUIT, -40, -60], ["bibliothèque", K.VIOLET, 80, -55], ["économat", K.OR, 170, 30], ["orientation-conseil", K.VERT, -150, 60]];
  function college3D() {
    var o = [sol(460, 300, "#CFD8DC", "#ECEFF1"), { f: "boite", c: [10, 1, 10], d: [200, 2, 80], coul: "#A5D6A7", dessus: "#C8E6C9" }];
    SERVICES.forEach(function (s, i) { o.push({ f: "boite", c: [s[2], 22 + (i % 2) * 6, s[3]], d: [80, 44 + (i % 2) * 12, 56], coul: s[1], dessus: "#ECEFF1", ec: [s[2] * 0.25, 20, s[3] * 0.25] }); });
    o.push({ f: "cylindre", c: [20, 0, 10], r: 7, r2: 5, h: 24, n: 12, coul: K.BLEU }, { f: "sphere", c: [20, 31, 10], r: 7, coul: "#8D5524" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e ORIENTATION r1 — PRÉSENTATION DU SERVICE D'ORIENTATION ═══════════ */
  var AVANT = [6, 8, 7], APRES = [9, 11, 10];
  function progres3D() {
    var o = [sol(460, 200)], i;
    for (i = 0; i < 3; i++) { o.push({ f: "boite", c: [-170 + i * 50, AVANT[i] * 5, 0], d: [36, AVANT[i] * 10, 50], coul: "#EF9A9A", dessus: "#FFCDD2" }); o.push({ f: "boite", c: [50 + i * 50, APRES[i] * 5, 0], d: [36, APRES[i] * 10, 50], coul: K.VERT, dessus: "#A5D6A7" }); }
    o.push({ f: "boite", c: [-20, 50, -40], d: [400, 1, 2], coul: K.GRIS, dessus: K.GRIS });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
