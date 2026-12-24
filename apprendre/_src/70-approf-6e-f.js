/* Leçons APPROFONDIES — lot 4a (22/12/2026) : 5e Cultures nationales r1, r2, r3 ; 6e Langues nationales r1.
   Remplacent les versions courtes de 65-inter-6e.js et 66-inter-5e-*.js. Outils : 70-approf-00-outils.js. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function bonhomme(x, z, coul, t, y0) { t = t || 1; y0 = y0 || 0; return [{ f: "cylindre", c: [x, y0, z], r: 7 * t, r2: 5 * t, h: 24 * t, n: 12, coul: coul }, { f: "sphere", c: [x, y0 + 31 * t, z], r: 7 * t, coul: "#8D5524" }]; }
  function perso(x, y, coul, h) { h = h || 1; return "<circle cx='" + x + "' cy='" + (y - 34 * h) + "' r='" + (8 * h) + "' fill='#8D5524'/><rect x='" + (x - 8 * h) + "' y='" + (y - 26 * h) + "' width='" + (16 * h) + "' height='" + (26 * h) + "' rx='4' fill='" + coul + "'/>"; }

  /* ═══════════ 5e CULTURES r1 — LA POLITESSE DANS LA SOCIÉTÉ TRADITIONNELLE ═══════════ */
  var REGLES = ["saluer le premier l'aîné", "s'incliner devant un notable", "recevoir à deux mains", "dire « papa », « tonton », pas le prénom", "ne pas couper la parole", "offrir l'eau au visiteur"];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e CULTURES r2 — LES DROITS DES INDIVIDUS DANS LA SOCIÉTÉ TRADITIONNELLE ═══════════ */
  function champ3D(parts, coul) {
    var o = [sol(440, 260, "#A1887F", "#BCAAA4")], i, n = parts.length, larg = 360 / n;
    for (i = 0; i < n; i++) o.push({ f: "boite", c: [-180 + larg * (i + 0.5), 4, 0], d: [larg - 4, 8, 180], coul: parts[i], dessus: parts[i] === "#EF6C00" ? "#FFB74D" : "#9CCC65", ec: [(i - (n - 1) / 2) * 24, 0, 0] });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e CULTURES r3 — LES DEVOIRS DES INDIVIDUS DANS LA SOCIÉTÉ TRADITIONNELLE ═══════════ */
  function route3D() {
    var o = [sol(520, 240, "#689F38", "#8BC34A")], i;
    for (i = 0; i < 4; i++) o.push({ f: "boite", c: [-195 + i * 130, 2, 0], d: [126, 4, 60], coul: i < 3 ? "#A1887F" : "#33691E", dessus: i < 3 ? "#BCAAA4" : "#558B2F", ec: [(i - 1.5) * 20, 0, 0] });
    for (i = 0; i < 10; i++) o.push({ f: "cone", c: [70 + (i % 5) * 26, 2, -18 + Math.floor(i / 5) * 30], r: 10, h: 26, coul: "#2E7D32", ec: [30, 0, 0] });
    [-220, -170, -90, -40, 40].forEach(function (x, k) { o = o.concat(bonhomme(x, -50 + (k % 2) * 8, [K.BLEU, K.ORANGE, K.VIOLET][k % 3], 0.9)); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e LANGUES NATIONALES r1 — LES NOTIONS DE LA DIVERSITÉ LINGUISTIQUE ═══════════ */
  function marche3D() {
    var o = [sol(440, 300, "#BCAAA4", "#D7CCC8"), { f: "cylindre", c: [0, 0, 0], r: 44, h: 8, n: 24, coul: K.OR, dessus: "#FFE082" }];
    [[-140, -80, K.VERT], [140, -80, K.VIOLET], [-140, 80, K.BLEU], [140, 80, K.ORANGE]].forEach(function (g) {
      o.push({ f: "cylindre", c: [g[0], 0, g[1]], r: 40, h: 4, n: 20, coul: g[2], ec: [g[0] * 0.3, 0, g[1] * 0.3] });
      o = o.concat(bonhomme(g[0] - 14, g[1], g[2], 0.8).concat(bonhomme(g[0] + 14, g[1], g[2], 0.8)).map(function (b) { b.ec = [g[0] * 0.3, 0, g[1] * 0.3]; return b; }));
    });
    o = o.concat(bonhomme(-12, 0, K.ROUGE, 0.8, 8)).concat(bonhomme(12, 0, K.NUIT, 0.8, 8));
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
