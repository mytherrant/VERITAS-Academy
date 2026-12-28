/* Leçons APPROFONDIES — lot 3a (22/12/2026) : 5e Histoire r2, r4 ; 5e ECM r1, r3.
   Remplacent les versions courtes de 66-inter-5e-*.js. Outils : 70-approf-00-outils.js.
   Faits historiques repris des versions courtes validées ; dates données au siècle quand elles sont discutées. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function bonhomme(x, z, coul, t) { t = t || 1; return [{ f: "cylindre", c: [x, 0, z], r: 7 * t, r2: 5 * t, h: 24 * t, n: 12, coul: coul }, { f: "sphere", c: [x, 31 * t, z], r: 7 * t, coul: "#8D5524" }]; }

  /* ═══════════ 5e HISTOIRE r2 — LES VAGUES DE MIGRATIONS AU CAMEROUN ═══════════ */
  var GROUPES = [["Soudanais", "Nord, Extrême-Nord, Adamaoua", "Peuls, Mafa, Tupuri, Massa, Kotoko", K.ORANGE], ["Semi-Bantou", "Ouest, Nord-Ouest", "Bamiléké, Bamoun, Tikar", K.VIOLET], ["Bantou", "Sud, Centre, Est, Littoral", "Beti-Fang, Bassa, Duala, Maka", K.VERT]];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e HISTOIRE r4 — SOCIÉTÉS ÉTATIQUES ET SOCIÉTÉS ÉGALITAIRES ═══════════ */
  function chefferie3D() {
    var o = [sol(520, 260, "#BCAAA4", "#D7CCC8")];
    o.push({ f: "boite", c: [-130, 10, 0], d: [180, 20, 140], coul: "#A1887F", dessus: "#BCAAA4" }, { f: "boite", c: [-130, 30, 0], d: [120, 20, 90], coul: "#8D6E63", dessus: "#A1887F" }, { f: "boite", c: [-130, 50, 0], d: [60, 20, 50], coul: "#6D4C41", dessus: "#8D6E63" });
    o = o.concat(bonhomme(-130, 0, K.OR).map(function (b) { b.c = [b.c[0], b.c[1] + 60, b.c[2]]; return b; }));
    [[-170, -20], [-90, -20], [-170, 20], [-90, 20]].forEach(function (p) { o = o.concat(bonhomme(p[0], p[1], K.VIOLET, 0.8).map(function (b) { b.c = [b.c[0], b.c[1] + 40, b.c[2]]; return b; })); });
    [[-200, -55], [-160, -60], [-120, -60], [-80, -55], [-60, 40]].forEach(function (p) { o = o.concat(bonhomme(p[0], p[1], K.GRIS, 0.75).map(function (b) { b.c = [b.c[0], b.c[1] + 20, b.c[2]]; return b; })); });
    var i; for (i = 0; i < 7; i++) { var a = i / 7 * 2 * Math.PI; o = o.concat(bonhomme(130 + Math.cos(a) * 60, Math.sin(a) * 60, i === 0 ? K.VERT : "#26A69A", 0.85)); }
    o.push({ f: "cylindre", c: [130, 0, 0], r: 16, h: 6, n: 14, coul: "#FF7043" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e ECM r1 — LES MANIFESTATIONS DE L'INTÉGRATION NATIONALE ═══════════ */
  var REG = ["Adamaoua", "Centre", "Est", "Extrême-Nord", "Littoral", "Nord", "Nord-Ouest", "Ouest", "Sud", "Sud-Ouest"];
  var COULS = [K.ORANGE, K.BLEU, K.VERT, "#8D6E63", "#00838F", "#F9A825", K.VIOLET, K.ROUGE, "#2E7D32", "#5C6BC0"];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e ECM r3 — LES ENTRAVES À L'INTÉGRATION NATIONALE ═══════════ */
  function arbre3D() {
    var o = [sol(420, 260)], niv = [[0], [-140, -70, 0, 70, 140]], y = [130, 70];
    o.push({ f: "sphere", c: [0, 130, 40], r: 16, coul: K.ROUGE });
    niv[1].forEach(function (x) { o.push({ f: "sphere", c: [x, 70, 0], r: 11, coul: "#EF5350", ec: [x * 0.3, 0, -30] }); });
    var i; for (i = 0; i < 25; i++) o.push({ f: "sphere", c: [-168 + i * 14, 18, -50 + (i % 5) * 8], r: 6, coul: "#FFCDD2", ec: [(-168 + i * 14) * 0.3, 0, -70] });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
