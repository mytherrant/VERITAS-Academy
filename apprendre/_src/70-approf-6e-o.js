/* Leçons APPROFONDIES — lot 7c (24/12/2026) : 6e travaux manuels r4 ; 5e travaux manuels r5 ; 4e travaux manuels r4, r5.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : leçons payantes, publiées par tools/build_apprendre_inter.cjs.
   Formats de papier : norme ISO 216 (A4 = 21 × 29,7 cm). Situations, personnages, dimensions d'objets et prix : inventés. */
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
  function P(d, f, c, w) { return "<path d='" + d + "' fill='" + (f || "none") + "' stroke='" + (c || "none") + "' stroke-width='" + (w || 2) + "' stroke-linejoin='round' stroke-linecap='round'/>"; }
  function C(x, y, r, f, c, w) { return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "' fill='" + f + "'" + (c ? " stroke='" + c + "' stroke-width='" + (w || 2) + "'" : "") + "/>"; }
  function E(x, y, a, b, f, c, w, rot) { return "<ellipse cx='" + x + "' cy='" + y + "' rx='" + a + "' ry='" + b + "' fill='" + f + "'" + (c ? " stroke='" + c + "' stroke-width='" + (w || 2) + "'" : "") + (rot ? " transform='rotate(" + rot + " " + x + " " + y + ")'" : "") + "/>"; }
  /* barre de section carrée entre deux points a et b */
  function barre3(a, b, e, c, n, ec) {
    var o = [], j, k; n = n || 3;
    for (j = 0; j < n; j++) { var A0 = [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * j / n; }), B0 = [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * (j + 1) / n; });
      var S = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? [[0, -e, -e], [0, e, -e], [0, e, e], [0, -e, e]] : [[-e, 0, -e], [e, 0, -e], [e, 0, e], [-e, 0, e]];
      for (k = 0; k < 4; k++) { var u = S[k], v = S[(k + 1) % 4]; o.push({ f: "poly", pts: [[A0[0] + u[0], A0[1] + u[1], A0[2] + u[2]], [A0[0] + v[0], A0[1] + v[1], A0[2] + v[2]], [B0[0] + v[0], B0[1] + v[1], B0[2] + v[2]], [B0[0] + u[0], B0[1] + u[1], B0[2] + u[2]]], coul: c, double: true, ec: ec }); } }
    return o;
  }
  function bulle(x, y, l, h, c, t, s) { return rect(x, y, l, h, c, { rx: 10 }) + txt(x + l / 2, y + h / 2 + 5, t, { s: s || 13, c: "#fff" }); }
  function barres(D, x0, max, larg) { return D.map(function (d, i) { var y = 22 + i * 40; return txt(x0 - 10, y + 19, d[0], { s: 12, a: "end" }) + rect(x0, y, d[1] / max * larg, 28, d[2], { rx: 5 }) + txt(x0 + 8 + d[1] / max * larg, y + 19, d[3], { s: 12, a: "start" }); }).join(""); }
  function perso(x, y, coul) { return "<circle cx='" + x + "' cy='" + (y - 40) + "' r='9' fill='#8D5524'/><rect x='" + (x - 9) + "' y='" + (y - 30) + "' width='18' height='30' rx='4' fill='" + coul + "'/>"; }

  /* ═══════════ 6e TM r4 — LES NOTIONS DE DESSIN ═══════════ */
  function kiosque3D() { /* 50 unités = 1 m : 200 de large, 150 de haut */
    var o = solFin(300, 220, "#C5E1A5", [[0, 0, 100, 75]]).concat([{ f: "boite", c: [0, 4, 0], d: [200, 8, 150], coul: "#BDBDBD", dessus: "#E0E0E0", div: false }]), e = [0, 24, 0], t = 100;
    [[-84, -60], [84, -60], [-84, 60], [84, 60]].forEach(function (p) { o.push({ f: "boite", c: [p[0], (8 + t) / 2, p[1]], d: [10, t - 8, 10], coul: "#8D6E63", dessus: "#A1887F" }); });
    [[[-100, -75], [100, -75]], [[100, -75], [100, 75]], [[100, 75], [-100, 75]], [[-100, 75], [-100, -75]]].forEach(function (c, i) { o.push({ f: "poly", pts: [[c[0][0], t, c[0][1]], [c[1][0], t, c[1][1]], [0, 150, 0]], coul: i % 2 ? "#D84343" : K.ROUGE, double: true, ec: e }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e TM r5 — LE MATÉRIEL DE DESSIN ═══════════ */
  var TROUSSE = [["compas", 1000, K.ROUGE, "1 000 F"], ["équerre", 300, K.BLEU, "300 F"], ["règle 30 cm", 250, K.VERT, "250 F"], ["rapporteur", 200, K.ORANGE, "200 F"], ["crayon HB", 100, K.GRIS, "100 F"], ["gomme", 100, K.VIOLET, "100 F"], ["taille-crayon", 50, K.OR, "50 F"]];
  function table3D() { /* feuille au sol ; équerre triangulaire, rapporteur en demi-disque, compas à deux branches */
    var o = solFin(330, 220, "#FFF8E1", [[-36, -80, 70, 12], [100, 40, 42, 42], [-90, 65, 52, 28], [26, 30, 32, 6]]), i, a, b, e;
    function plaque(pts, y, c, ec) { o.push({ f: "poly", pts: pts.map(function (p) { return [p[0], y, p[1]]; }), coul: c, double: true, ec: ec }); }
    o.push({ f: "boite", c: [-36, 2, -80], d: [136, 4, 20], coul: "#64B5F6", dessus: "#90CAF9", div: false, ec: [-10, 16, -16] });
    e = [24, 16, -10]; plaque([[60, 0], [140, 0], [140, 16], [82, 16]], 4, "#66BB6A", e); plaque([[124, 16], [140, 16], [140, 80], [124, 64]], 4, "#66BB6A", e); plaque([[60, 0], [82, 16], [124, 58], [124, 64], [140, 80]], 4, "#43A047", e);
    e = [-10, 16, 16]; for (i = 0; i < 12; i++) { a = Math.PI * i / 12; b = Math.PI * (i + 1) / 12; plaque([[-90, 40], [-90 + 50 * Math.cos(a), 40 + 50 * Math.sin(a)], [-90 + 50 * Math.cos(b), 40 + 50 * Math.sin(b)]], 4, i % 2 ? "#FFB74D" : "#FFE0B2", e); }
    e = [0, 24, 10];
    function branche(x1, x2, y1, y2, z, c, n) { for (var j = 0; j < n; j++) { var u = j / n, v = (j + 1) / n, xa = x1 + (x2 - x1) * u, xb = x1 + (x2 - x1) * v, ya = y1 + (y2 - y1) * u, yb = y1 + (y2 - y1) * v; [[0, -3], [0, 3]].forEach(function (q) { o.push({ f: "poly", pts: [[xa - 3, ya, z + q[1]], [xa + 3, ya, z + q[1]], [xb + 3, yb, z + q[1]], [xb - 3, yb, z + q[1]]], coul: c, double: true, ec: e }); }); [-3, 3].forEach(function (q) { o.push({ f: "poly", pts: [[xa + q, ya, z - 3], [xa + q, ya, z + 3], [xb + q, yb, z + 3], [xb + q, yb, z - 3]], coul: c, double: true, ec: e }); }); } }
    branche(0, 26, 4, 84, 30, "#90A4AE", 4); branche(52, 26, 4, 84, 30, "#E53935", 4); o.push({ f: "cylindre", c: [26, 84, 30], r: 5, h: 16, n: 10, coul: "#455A64", ec: e });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e TM r4 — LES MATÉRIELS ET LEUR UTILITÉ ═══════════ */
  var PINC = [["brosse plate large", 3, K.BLEU, "3 cm : fonds, ciel"], ["brosse moyenne", 1.5, K.VERT, "1,5 cm : collines"], ["pinceau rond fin", 0.3, K.ROUGE, "0,3 cm : détails"]];
  function chevalet3D() { /* trépied ; châssis (quatre baguettes) puis toile peinte, 50 × 40 cm */
    var o = solFin(260, 200, "#EFEBE9", [[-112, -50, 28, 20]]), b = "#8D6E63", e1 = [0, 0, -26], e2 = [0, 0, -62];
    o = o.concat(barre3([-62, 0, -10], [-14, 176, 14], 4, b, 5), barre3([62, 0, -10], [14, 176, 14], 4, b, 5), barre3([0, 0, 78], [0, 172, 18], 4, "#6D4C41", 5), barre3([-70, 56, -8], [70, 56, -8], 5, "#6D4C41", 4));
    o = o.concat(barre3([-58, 66, -8], [58, 66, -8], 4, "#D7A86E", 3, e1), barre3([-58, 146, -8], [58, 146, -8], 4, "#D7A86E", 3, e1), barre3([-54, 66, -8], [-54, 146, -8], 4, "#D7A86E", 2, e1), barre3([54, 66, -8], [54, 146, -8], 4, "#D7A86E", 2, e1));
    function q(x0, x1, y0, y1, c, z) { o.push({ f: "poly", pts: [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], coul: c, double: true, ec: e2 }); }
    q(-60, 60, 62, 88, "#9CCC65", -14); q(-60, 60, 88, 108, "#558B2F", -14); q(-60, 60, 108, 150, "#90CAF9", -14);
    o.push({ f: "poly", pts: [[-60, 106, -15], [-20, 126, -15], [16, 106, -15]], coul: "#689F38", double: true, ec: e2 }, { f: "poly", pts: [[0, 106, -15], [34, 120, -15], [60, 106, -15]], coul: "#7CB342", double: true, ec: e2 });
    o.push({ f: "cylindre", c: [-112, 0, -50], r: 24, h: 3, n: 20, coul: "#D7A86E", dessus: "#FFE0B2" }); [["#E53935", -10, 6], ["#1E5AC8", 6, 10], ["#FDD835", 10, -6]].forEach(function (c) { o.push({ f: "sphere", c: [-112 + c[1], 5, -50 + c[2]], r: [5, 3, 5], n: 8, m: 5, coul: c[0], ombre: false }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e TM r5 — LES MATÉRIAUX ET LEUR UTILITÉ ═══════════ */
  var COUCHES = [["châssis (bois)", "#8D6E63", "matériel"], ["toile (coton ou jute)", "#D7B98A", "matériau"], ["enduit (gesso)", "#FAFAFA", "matériau"], ["peinture", "#64B5F6", "matériau"], ["vernis", "#FFF59D", "matériau"]];
  function couches3D() { /* coupe en escalier : chaque couche laisse voir la précédente */
    var o = [], e = [0, 0, 0], x;
    o = o.concat(barre3([-120, 0, -60], [120, 0, -60], 6, "#8D6E63", 4), barre3([-120, 0, 60], [120, 0, 60], 6, "#8D6E63", 4)); [-114, 114].forEach(function (x) { o.push({ f: "boite", c: [x, 0, 0], d: [12, 12, 108], coul: "#8D6E63", dessus: "#A1887F" }); });
    COUCHES.slice(1).forEach(function (c, i) { var x0 = -96 + i * 50, n = 4 - i, k; for (k = 0; k < n; k++) o.push({ f: "boite", c: [x0 + 25 + k * 50, 9 + i * 6, 0], d: [50, 5, 132], coul: c[1], dessus: c[1], ombre: i === 0, ec: [0, (i + 1) * 13, 0], div: false }); });
    return o;
  }
  var BUDG = [["toile de coton achetée", 4000, K.ROUGE, "4 000 F"], ["jute + colle d'amidon", 1000, K.VERT, "1 000 F"]];
  /* (leçon intermédiaire : source privée) */
})();
