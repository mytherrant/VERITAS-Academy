/* Leçons APPROFONDIES — lot 10c (24/12/2026) : 4e Maths r3 ; 4e PCT r1, r2 ; 4e SVT r1.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : leçons payantes, publiées par tools/build_apprendre_inter.cjs.
   Constantes : eau 0 °C / 100 °C (pression normale) ; éthanol −114 °C / 78 °C ; fer 1 538 °C / 2 862 °C.
   Expérience historique de van Helmont (publiée en 1648) : saule de 5 livres (≈ 2,3 kg) devenu 169 livres (≈ 76,7 kg) en 5 ans ; la terre (200 livres ≈ 90,7 kg) n'a perdu que 2 onces (≈ 57 g).
   Relevés de température, étiquette d'eau minérale, hauteurs de maïs, horaires : inventés. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, rect = A.rect, seg = A.seg, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function bulle(x, y, l, h, c, t, s) { return rect(x, y, l, h, c, { rx: 10 }) + txt(x + l / 2, y + h / 2 + 5, t, { s: s || 13, c: "#fff" }); }
  function barres(D, x0, max, larg) { return D.map(function (d, i) { var y = 22 + i * 40; return txt(x0 - 10, y + 19, d[0], { s: 12, a: "end" }) + rect(x0, y, d[1] / max * larg, 28, d[2], { rx: 5 }) + txt(x0 + 8 + d[1] / max * larg, y + 19, d[3], { s: 12, a: "start" }); }).join(""); }
  /* courbe dans un repère : P = [[x, y]…] en unités, ox/oy origine, sx/sy pixels par unité */
  function courbe(P, ox, oy, sx, sy, c) { return "<polyline points='" + P.map(function (p) { return (ox + p[0] * sx).toFixed(1) + "," + (oy - p[1] * sy).toFixed(1); }).join(" ") + "' fill='none' stroke='" + c + "' stroke-width='3'/>"; }

  /* ═══════════ 4e MATHS r3 — LE PPCM ═══════════ */
  function bus3D() {
    var o = [sol(460, 160, "#ECEFF1", "#F5F5F5"), { f: "boite", c: [0, 2, 0], d: [440, 4, 20], coul: "#90A4AE", dessus: "#B0BEC5", div: false }], m;
    for (m = 0; m <= 72; m += 12) o.push({ f: "cylindre", c: [-200 + m * 5.5, 4, -30], r: 6, h: m % 36 === 0 ? 90 : 40, n: 10, coul: m % 36 === 0 ? K.OR : K.BLEU, ec: [0, 0, -20] });
    for (m = 0; m <= 72; m += 18) o.push({ f: "cylindre", c: [-200 + m * 5.5, 4, 30], r: 6, h: m % 36 === 0 ? 90 : 40, n: 10, coul: m % 36 === 0 ? K.OR : K.VERT, ec: [0, 0, 20] });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e PCT r1 — TEMPÉRATURE DE CHANGEMENT D'ÉTAT ═══════════ */
  var RELEVE = [[0, -12], [1, -8], [2, -4], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0], [9, 2], [10, 4], [11, 6], [12, 8]];
  function becher3D() {
    var o = [sol(320, 220, "#ECEFF1", "#F5F5F5"), { f: "cylindre", c: [0, 0, 0], r: 60, h: 6, n: 18, coul: "#9E9E9E" },
      { f: "cylindre", c: [0, 6, 0], r: 52, h: 46, n: 18, coul: "#B3E5FC", ec: [0, 0, 0] }];
    [[-22, 30, -10], [18, 34, 12], [-4, 40, 20], [24, 26, -18]].forEach(function (p, i) { o.push({ f: "boite", c: p, d: [18, 18, 18], coul: "#E1F5FE", dessus: "#FFFFFF", ec: [0, 40, 0] }); });
    o.push({ f: "cylindre", c: [36, 14, 0], r: 3, h: 110, n: 8, coul: "#ECEFF1", ec: [40, 20, 0] });
    o.push({ f: "sphere", c: [36, 16, 0], r: 6, n: 10, coul: K.ROUGE, ec: [40, 20, 0] });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e PCT r2 — LA NOTION DE CORPS PUR ═══════════ */
  function trois3D() {
    var o = [sol(400, 200, "#ECEFF1", "#F5F5F5")];
    [[-120, "#E1F5FE", "#E1F5FE"], [0, "#B3E5FC", "#B3E5FC"], [120, "#8D6E63", "#BCAAA4"]].forEach(function (b, i) {
      o.push({ f: "cylindre", c: [b[0], 0, 0], r: 38, h: 8, n: 16, coul: "#9E9E9E" });
      o.push({ f: "cylindre", c: [b[0], 8, 0], r: 34, h: i === 2 ? 30 : 70, n: 16, coul: b[1], ec: [0, i * 15, 0] });
      if (i === 2) o.push({ f: "cylindre", c: [b[0], 38, 0], r: 34, h: 40, n: 16, coul: "#D7CCC8", ec: [0, 50, 0] });
    });
    return o;
  }
  var MINE = [["bicarbonates", 300, K.BLEU, "300 mg/L"], ["calcium", 80, K.VERT, "80 mg/L"], ["magnésium", 25, K.VIOLET, "25 mg/L"], ["sodium", 10, K.OR, "10 mg/L"]];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e SVT r1 — BESOINS NUTRITIFS DES VÉGÉTAUX ═══════════ */
  function mais3D() {
    var o = [sol(360, 200, "#D7CCC8", "#EFEBE9")];
    [[-80, 120, "avec"], [80, 60, "sans"]].forEach(function (p, i) {
      o.push({ f: "cylindre", c: [p[0], 0, 0], r: 34, h: 30, n: 14, coul: "#A1887F", ec: [0, -10, 0] });
      o.push({ f: "cylindre", c: [p[0], 30, 0], r: 4, h: p[1], n: 8, coul: "#7CB342" });
      [0.35, 0.6, 0.85].forEach(function (k, j) { o.push({ f: "boite", c: [p[0] + (j % 2 ? 18 : -18), 30 + p[1] * k, 0], d: [34, 3, 10], coul: i ? "#C0CA33" : "#43A047", dessus: i ? "#D4E157" : "#66BB6A", ec: [0, 0, 0] }); });
    });
    return o;
  }
  var HELM = [["saule au départ", 2.3, K.VERT, "≈ 2,3 kg"], ["saule après 5 ans", 76.7, K.VERT, "≈ 76,7 kg"], ["terre perdue", 0.057, K.ORANGE, "≈ 0,057 kg"]];
  /* (leçon intermédiaire : source privée) */
})();
