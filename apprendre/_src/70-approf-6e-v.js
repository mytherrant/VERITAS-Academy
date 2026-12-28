/* Leçons APPROFONDIES — lot 10a (24/12/2026) : 4e Grec r3 ; 4e Français r2, r3, r4.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : leçons payantes, publiées par tools/build_apprendre_inter.cjs.
   Français : extraits recopiés mot pour mot de api/data/corpus_minesec.json (n° 3369 Camara Laye, 41 Marie NDiaye,
   2568 Angélique Villeneuve, 7 Scholastique Mukasonga, 35 Marie-Léontine Tsibinda, 2676 Patrice Nganang, 2940 Malick Fall,
   2574 Robin Josserand). Toute phrase écrite pour l'exercice porte la mention « phrase d'exercice ».
   Athènes : dimensions du Parthénon arrondies (stylobate ≈ 69,5 m × 30,9 m, 8 × 17 colonnes) ; nombre de citoyens = estimation.
   Situations, personnages et prix : inventés. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, rect = A.rect, seg = A.seg, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function bulle(x, y, l, h, c, t, s) { return rect(x, y, l, h, c, { rx: 10 }) + txt(x + l / 2, y + h / 2 + 5, t, { s: s || 13, c: "#fff" }); }
  function barres(D, x0, max, larg) { return D.map(function (d, i) { var y = 22 + i * 40; return txt(x0 - 10, y + 19, d[0], { s: 12, a: "end" }) + rect(x0, y, d[1] / max * larg, 28, d[2], { rx: 5 }) + txt(x0 + 8 + d[1] / max * larg, y + 19, d[3], { s: 12, a: "start" }); }).join(""); }
  function cite(t, ref) { return "<blockquote>« " + t + " »<br><cite>" + ref + "</cite></blockquote>"; }
  var GR = function (s) { return "<span lang='grc'>" + s + "</span>"; };

  /* ═══════════ 4e GREC r3 — ATHÈNES LA BELLE ═══════════ */
  function acropole3D() {
    var o = [sol(440, 300, "#C5E1A5", "#DCEDC8"), { f: "boite", c: [0, 30, 0], d: [320, 60, 200], coul: "#BCAAA4", dessus: "#D7CCC8", div: false },
      { f: "boite", c: [0, 66, 0], d: [210, 12, 100], coul: "#E0E0E0", dessus: "#F5F5F5", div: false, ec: [0, 0, 0] },
      { f: "boite", c: [0, 128, 0], d: [210, 10, 100], coul: "#ECEFF1", dessus: "#FAFAFA", div: false, ec: [0, 60, 0] },
      { f: "cone", c: [0, 133, 0], r: 60, h: 18, n: 4, coul: "#EFEBE9", ec: [0, 60, 0] }];
    var i, x, z;
    for (i = 0; i < 8; i++) { x = -96 + i * 27.4; o.push({ f: "cylindre", c: [x, 72, -44], r: 5, h: 51, n: 8, coul: "#FAFAFA" }); o.push({ f: "cylindre", c: [x, 72, 44], r: 5, h: 51, n: 8, coul: "#FAFAFA" }); }
    for (i = 1; i < 16; i++) { z = -44 + i * 5.5; if (i % 3) continue; o.push({ f: "cylindre", c: [-96, 72, z], r: 5, h: 51, n: 8, coul: "#FAFAFA" }); o.push({ f: "cylindre", c: [96, 72, z], r: 5, h: 51, n: 8, coul: "#FAFAFA" }); }
    return o;
  }
  var POP = [["habitants (estimation)", 300000, K.GRIS, "≈ 300 000"], ["citoyens (estimation)", 40000, K.BLEU, "≈ 40 000"], ["places de la Pnyx", 6000, K.OR, "≈ 6 000"]];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e FRANÇAIS r2 — LES COMPARATIFS ═══════════ */
  var REG = [["régime de Mama Ngo", 3000, K.ORANGE, "3 000 F"], ["régime de Mama Bilé", 2500, K.VERT, "2 500 F"], ["régime de Mama Ewané", 2500, K.BLEU, "2 500 F"]];
  function regimes3D() {
    return [sol(380, 200, "#D7CCC8", "#EFEBE9"),
      { f: "cylindre", c: [-110, 0, 0], r: 34, h: 120, n: 14, coul: K.ORANGE, ec: [-30, 0, 0] }, { f: "cylindre", c: [0, 0, 0], r: 30, h: 100, n: 14, coul: K.VERT },
      { f: "cylindre", c: [110, 0, 0], r: 30, h: 100, n: 14, coul: K.BLEU, ec: [30, 0, 0] }];
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e FRANÇAIS r3 — HOMOPHONES LEXICAUX ═══════════ */
  function eglise3D() {
    return [sol(380, 280, "#ECEFF1", "#F5F5F5"), { f: "boite", c: [0, 4, 30], d: [180, 8, 220], coul: "#D7CCC8", dessus: "#EFEBE9", div: false },
      { f: "boite", c: [0, 12, 120], d: [140, 8, 50], coul: K.OR, dessus: "#FFE082", div: false, ec: [0, 30, 30] },
      { f: "boite", c: [0, 30, 130], d: [50, 28, 18], coul: "#8D6E63", dessus: "#A1887F", ec: [0, 30, 30] },
      { f: "cylindre", c: [-70, 8, 40], r: 14, h: 46, n: 12, coul: "#6D4C41", ec: [-40, 20, 0] },
      { f: "boite", c: [-30, 16, -20], d: [40, 16, 14], coul: "#A1887F", dessus: "#BCAAA4" }, { f: "boite", c: [30, 16, -20], d: [40, 16, 14], coul: "#A1887F", dessus: "#BCAAA4" },
      { f: "boite", c: [-30, 16, -50], d: [40, 16, 14], coul: "#A1887F", dessus: "#BCAAA4" }, { f: "boite", c: [30, 16, -50], d: [40, 16, 14], coul: "#A1887F", dessus: "#BCAAA4" }];
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e FRANÇAIS r4 — DÉCRIRE UN LIEU ═══════════ */
  function plage3D() {
    return [sol(420, 320, "#1565C0", "#1E88E5"), { f: "boite", c: [0, 2, 90], d: [420, 4, 140], coul: "#FFE082", dessus: "#FFF3C4", div: false, ec: [0, 0, 30] },
      { f: "sphere", c: [-130, 14, 10], r: 22, n: 10, coul: "#757575" }, { f: "sphere", c: [-100, 10, 24], r: 14, n: 10, coul: "#616161" },
      { f: "cylindre", c: [150, 4, 110], r: 5, h: 90, n: 8, coul: "#8D6E63" }, { f: "cone", c: [150, 94, 110], r: 34, h: 14, n: 7, coul: K.VERT },
      { f: "boite", c: [60, 10, -120], d: [90, 16, 22], coul: "#455A64", dessus: "#607D8B", ec: [0, 0, -40] }, { f: "boite", c: [80, 26, -120], d: [26, 16, 18], coul: "#ECEFF1", dessus: "#FAFAFA", ec: [0, 0, -40] }];
  }
  var PLAN = [["1. au premier plan", 5, K.OR, "5 lignes"], ["2. plus loin", 5, K.BLEU, "5 lignes"], ["3. à l'horizon", 5, K.VIOLET, "5 lignes"]];
  /* (leçon intermédiaire : source privée) */
})();
