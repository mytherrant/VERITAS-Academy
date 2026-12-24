/* Leçons APPROFONDIES — lot 1b (22/12/2026) : 5e Sciences r1, r2, r3 ; 5e Français r4.
   Remplacent les versions courtes de 66-inter-5e-a.js / 66-inter-5e-b.js. Outils : 70-approf-00-outils.js. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function poule(x, y, s, c) { s = s || 1; c = c || "#F5F5F5"; return "<ellipse cx='" + x + "' cy='" + y + "' rx='" + 9 * s + "' ry='" + 7 * s + "' fill='" + c + "' stroke='#BDBDBD'/><circle cx='" + (x + 7 * s) + "' cy='" + (y - 6 * s) + "' r='" + 4 * s + "' fill='" + c + "' stroke='#BDBDBD'/><path d='M" + (x + 7 * s) + " " + (y - 10 * s) + "l2 -3l2 3Z' fill='#E53935'/><path d='M" + (x + 11 * s) + " " + (y - 6 * s) + "l3 1l-3 1Z' fill='#FFA000'/>"; }

  /* ═══════════ 5e SCIENCES r1 — L'ESPACE VITAL ET LA PRODUCTION ANIMALE ═══════════ */
  function poulaillers3D() {
    var o = [], i, R = function (k) { return ((k * 7919) % 97) / 97; };
    o.push({ f: "boite", c: [-160, -4, 0], d: [150, 8, 150], coul: "#BCAAA4", dessus: "#D7CCC8" });
    o.push({ f: "boite", c: [120, -4, 0], d: [212, 8, 212], coul: "#BCAAA4", dessus: "#D7CCC8" });
    for (i = 0; i < 64; i++) o.push({ f: "sphere", c: [-225 + (i % 8) * 18 + R(i) * 6, 7, -63 + Math.floor(i / 8) * 18 + R(i + 3) * 6], r: 7, coul: i % 9 ? "#FAFAFA" : "#FFE0B2" });
    for (i = 0; i < 32; i++) o.push({ f: "sphere", c: [26 + (i % 8) * 26 + R(i) * 8, 7, -86 + Math.floor(i / 8) * 46 + R(i + 5) * 10], r: 7, coul: i % 9 ? "#FAFAFA" : "#FFE0B2" });
    o.push({ f: "cylindre", c: [-160, 0, 0], r: 10, h: 14, n: 10, coul: "#FF7043" }); o.push({ f: "cylindre", c: [120, 0, 0], r: 10, h: 14, n: 10, coul: "#FF7043" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e SCIENCES r2 — LA COMPÉTITION DES ANIMAUX POUR LES RESSOURCES ═══════════ */
  function portee3D() {
    var o = [], i;
    o.push({ f: "boite", c: [0, -4, 0], d: [460, 8, 240], coul: "#D7CCC8", dessus: "#EFEBE9" });
    for (i = 0; i < 6; i++) o.push({ f: "sphere", c: [-110 + i * 50, 42, -60], r: 46, coul: "#F48FB1" });
    o.push({ f: "sphere", c: [-190, 48, -50], r: 36, coul: "#F48FB1" });
    o.push({ f: "sphere", c: [-222, 42, -40], r: 13, coul: "#EC407A" });
    for (i = 0; i < 7; i++) o.push({ f: "sphere", c: [-120 + i * 40, 4, -2], r: 5, coul: i < 3 ? "#C2185B" : "#E91E63" });
    [[-118, 1.4], [-78, 1.3], [-38, 1.3], [2, 1.0], [42, 1.0], [82, 0.75], [122, 0.75]].forEach(function (p, k) { o.push({ f: "sphere", c: [p[0], 13 * p[1], 22 + 12 * p[1]], r: 13 * p[1], coul: p[1] < 0.8 ? "#F8BBD0" : "#F06292" }); });
    [[-60, 70], [40, 80], [140, 60]].forEach(function (p) { o.push({ f: "sphere", c: [p[0], 9, p[1]], r: 9, coul: "#F8BBD0" }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e SCIENCES r3 — LA REPRODUCTION SEXUÉE CHEZ LA POULE ═══════════ */
  function oeuf3D() {
    return [
      { f: "boite", c: [0, -50, 0], d: [260, 6, 160], coul: "#D7CCC8", dessus: "#EFEBE9" },
      { f: "sphere", c: [0, 30, 0], r: 62, coul: "#F5E6D3", ec: [-150, 0, 0] },
      { f: "sphere", c: [0, 30, 0], r: 52, coul: "#E3F2FD", ec: [0, 0, 0] },
      { f: "sphere", c: [0, 30, 0], r: 28, coul: "#FFB300", ec: [140, 0, 0] },
      { f: "sphere", c: [0, 60, 0], r: 5, coul: "#E53935", ec: [140, 0, 0] },
      { f: "cylindre", c: [-44, 30, 0], r: 3, h: 16, n: 6, coul: "#FFFDE7", ec: [70, 0, 0] }
    ];
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e FRANÇAIS r4 — LE PRÉSENT ET L'IMPARFAIT DE L'INDICATIF ═══════════ */
  function V(m, c) { return "<tspan fill='" + c + "' font-weight='800' text-decoration='underline'>" + m + "</tspan>"; }
  function frise3D() {
    var o = [{ f: "boite", c: [0, -4, 0], d: [520, 8, 60], coul: "#B0BEC5", dessus: "#CFD8DC" }], i;
    for (i = 0; i < 5; i++) o.push({ f: "boite", c: [-220 + i * 44, 12 + (i % 2) * 6, 0], d: [36, 24 + (i % 2) * 12, 36], coul: "#7E57C2", dessus: "#9575CD", ec: [0, 30, 0] });
    o.push({ f: "boite", c: [80, 30, 0], d: [16, 60, 60], coul: K.ROUGE, dessus: "#E57373" });
    for (i = 0; i < 3; i++) o.push({ f: "boite", c: [140 + i * 44, 16, 0], d: [36, 32, 36], coul: K.BLEU, dessus: "#5C7FC4", ec: [0, 30, 0] });
    o.push({ f: "cylindre", c: [230, 0, 0], r: 16, h: 70, n: 12, coul: "#26A69A", dessus: "#4DB6AC" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
