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
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e CULTURES r1 — LES CONCEPTS DE LA DIVERSITÉ CULTURELLE ═══════════ */
  var CLASSE = [14, 12, 8, 6];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e CULTURES r2 — LES AIRES FANG-BETI ET GRASSFIELD ═══════════ */
  function deuxAires3D() {
    var o = [{ f: "boite", c: [-120, -4, 0], d: [220, 8, 220], coul: "#33691E", dessus: "#558B2F" }, { f: "boite", c: [120, 6, 0], d: [220, 28, 220], coul: "#9E9D24", dessus: "#C0CA33" }], i;
    for (i = 0; i < 7; i++) o.push({ f: "cone", c: [-200 + (i % 4) * 50, 0, 60 + Math.floor(i / 4) * 40], r: 18, h: 60, coul: "#1B5E20" });
    o.push({ f: "boite", c: [-120, 20, -20], d: [90, 40, 46], coul: "#BCAAA4", dessus: "#8D6E63" }, { f: "boite", c: [-120, 48, -20], d: [100, 16, 54], coul: "#6D4C41", dessus: "#795548" });
    o = o.concat(caseRonde(120, 40, 34, 50, 70, "#D7CCC8").map(function (b) { b.c[1] += 20; return b; }));
    o = o.concat(caseRonde(60, -40, 18, 30, 36).map(function (b) { b.c[1] += 20; return b; })).concat(caseRonde(180, -40, 18, 30, 36).map(function (b) { b.c[1] += 20; return b; }));
    return o;
  }
  /* (leçon intermédiaire : source privée) */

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
  /* (leçon intermédiaire : source privée) */
})();
