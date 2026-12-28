/* Classes intermédiaires — lot 9b, 1re partie : ECM 4e r2, r5 ; EPS 4e r2, r4.
   Personnages, enquêtes, relevés et montants inventés : la mention figure dans chaque leçon.
   Pages lues : mjp.univ-perp.fr (Constitution, art. 1, 5 à 13, 15, 25, 31, 34, texte consolidé après la loi du 14 avril 2026) ;
   presse sur cette loi : journalducameroun.com (n° 2026/002, art. 5, 6, 7, 10, 53, 66), afrik.com, tchadinfos.com, allafrica.com ;
   Wikipédia en anglais (drapeau, armoiries, hymne ; table des couloirs de « Running track ») ; OMS (activité physique ; 60 min par jour) ;
   CDC (test de la parole). Extraits seulement : American Heart Association et Mayo Clinic (échauffement) ;
   plan de marquage IAAF 2008 (84,390 m ; rayons 36,500 et 36,800 m) ; prc.cm (numéro de la loi). */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, rect = A.rect, seg = A.seg, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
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
  function P(d, f, c, w) { return "<path d='" + d + "' fill='" + (f || "none") + "' stroke='" + (c || "none") + "' stroke-width='" + (w || 2) + "' stroke-linejoin='round' stroke-linecap='round'/>"; }
  function C(x, y, r, f, c, w) { return "<circle cx='" + x + "' cy='" + y + "' r='" + r + "' fill='" + f + "'" + (c ? " stroke='" + c + "' stroke-width='" + (w || 2) + "'" : "") + "/>"; }
  function E(x, y, a, b, f, c, w, rot) { return "<ellipse cx='" + x + "' cy='" + y + "' rx='" + a + "' ry='" + b + "' fill='" + f + "'" + (c ? " stroke='" + c + "' stroke-width='" + (w || 2) + "'" : "") + (rot ? " transform='rotate(" + rot + " " + x + " " + y + ")'" : "") + "/>"; }
  function num(x, y, n, c) { return C(x, y, 10, c || K.NUIT, "#fff", 1.5) + txt(x, y + 4, n, { s: 11, c: "#fff" }); }
  /* barre de section carrée entre deux points a et b */
  function barre3(a, b, e, c, n, ec) {
    var o = [], j, k; n = n || 3;
    for (j = 0; j < n; j++) { var A0 = [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * j / n; }), B0 = [0, 1, 2].map(function (i) { return a[i] + (b[i] - a[i]) * (j + 1) / n; });
      var S = Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? [[0, -e, -e], [0, e, -e], [0, e, e], [0, -e, e]] : [[-e, 0, -e], [e, 0, -e], [e, 0, e], [-e, 0, e]];
      for (k = 0; k < 4; k++) { var u = S[k], v = S[(k + 1) % 4]; o.push({ f: "poly", pts: [[A0[0] + u[0], A0[1] + u[1], A0[2] + u[2]], [A0[0] + v[0], A0[1] + v[1], A0[2] + v[2]], [B0[0] + v[0], B0[1] + v[1], B0[2] + v[2]], [B0[0] + u[0], B0[1] + u[1], B0[2] + u[2]]], coul: c, double: true, ec: ec }); } }
    return o;
  }

  function sources(t) { return "<p><small><em>Sources consultées : " + t + "</em></small></p>"; }
  function etoile(x, y, r, c) { var p = []; for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5, q = i % 2 ? r * 0.4 : r; p.push((x + q * Math.sin(a)).toFixed(1) + "," + (y - q * Math.cos(a)).toFixed(1)); } return "<polygon points='" + p.join(" ") + "' fill='" + c + "'/>"; }
  /* e : 0 sans étoile, 1 étoile au centre, 2 deux étoiles dans la bande verte */
  function drapeau(x, y, l, e) { var h = l * 2 / 3, t = l / 3; return rect(x, y, t, h, "#007A33") + rect(x + t, y, t, h, "#CE1126") + rect(x + 2 * t, y, t, h, "#FCD116") + (e === 1 ? etoile(x + l / 2, y + h / 2, l * 0.11, "#FCD116") : e === 2 ? etoile(x + t / 2, y + h * 0.18, l * 0.07, "#FCD116") + etoile(x + t / 2, y + h * 0.42, l * 0.07, "#FCD116") : ""); }

  /* ═══════════ 4e ECM r2 — LES SYMBOLES NATIONAUX ═══════════ */
  function drapeau3D() {
    var o = solFin(300, 130, "#D7CCC8", [[-104, 0, 15, 15]]), i;
    o.push({ f: "boite", c: [-104, 6, 0], d: [28, 12, 28], coul: "#90A4AE", dessus: "#B0BEC5", div: false }, { f: "cylindre", c: [-104, 12, 0], r: 4, h: 190, n: 10, coul: "#78909C" }, { f: "sphere", c: [-104, 206, 0], r: 7, coul: "#D4A017", ombre: false });
    [["#0CA84E", -68, 0], ["#F0283C", -8, 18], ["#FFE040", 52, 36]].forEach(function (b) { o.push({ f: "boite", c: [b[1], 132, 0], d: [60, 120, 6], coul: b[0], div: false, ec: [b[2], 0, 0] }); });
    [-3.6, 3.6].forEach(function (z) { var p = []; for (i = 0; i < 10; i++) { var a = i * Math.PI / 5, q = i % 2 ? 8 : 20; p.push([-8 + q * Math.sin(a), 132 + q * Math.cos(a), z]); } o.push({ f: "poly", pts: p, coul: "#FFE040", double: true, ombre: false, ec: [18, 0, z < 0 ? -26 : 0] }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e ECM r5 — LE POUVOIR EXÉCUTIF ═══════════ */
  function executif3D() {
    var o = solFin(320, 200, "#CFD8DC", [[0, 0, 131, 66]]), c = ["#1E88E5", "#C2540A", "#17784D", "#7B3F99", "#D4A017", "#C62828"], i, e1 = [0, 26, 0], e2 = [0, 54, 0];
    o.push({ f: "boite", c: [0, 5, 0], d: [260, 10, 130], coul: "#90A4AE", dessus: "#B0BEC5", div: false });
    [36, -36].forEach(function (z, r) { for (i = 0; i < 6; i++) o.push({ f: "boite", c: [-105 + i * 42, 25, z], d: [28, 30, 34], coul: c[(i + r * 3) % 6], div: false }); });
    o.push({ f: "boite", c: [0, 45, 0], d: [170, 10, 96], coul: "#17784D", dessus: "#4CAF7D", div: false, ec: e1 }, { f: "cylindre", c: [0, 50, -14], r: 14, r2: 8, h: 30, n: 14, coul: "#0F5A39", ec: e1 }, { f: "sphere", c: [0, 88, -14], r: 9, coul: "#8D5524", ec: e1, ombre: false });
    o.push({ f: "boite", c: [0, 103, 0], d: [100, 10, 70], coul: "#1E499B", dessus: "#4A74C4", div: false, ec: e2 }, { f: "cylindre", c: [0, 108, 0], r: 16, r2: 9, h: 34, n: 14, coul: "#12326F", ec: e2 }, { f: "sphere", c: [0, 151, 0], r: 10, coul: "#6D4C41", ec: e2, ombre: false });
    return o;
  }
  function hemicycle() {
    var p = [], r, i, n; for (r = 0; r < 6; r++) { n = 20 + r * 4; for (i = 0; i < n; i++) { var a = Math.PI * i / (n - 1); p.push([a, 320 - (92 + r * 24) * Math.cos(a), 236 - (92 + r * 24) * Math.sin(a)]); } }
    return p.sort(function (u, v) { return u[0] - v[0] || u[1] - v[1]; }).map(function (q, k) { return C(q[1].toFixed(1), q[2].toFixed(1), 5, k < 120 ? K.VERT : "#CFD8DC"); }).join("");
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e EPS r2 — LES CONCEPTS-CLÉS DE L'EPS ═══════════ */
  function terrain3D() {
    var o = solFin(340, 230, "#A5D6A7", [[-98, -56, 50, 17], [98, -56, 16, 16]]), i, e = ["#E53935", "#FB8C00", "#FDD835"];
    for (i = 0; i < 5; i++) o.push({ f: "cone", c: [-140 + i * 28, 0, 66 + (i % 2) * 22], r: 8, h: 22, n: 12, coul: "#FB8C00" });
    [40, 84, 128].forEach(function (x) { o = o.concat(barre3([x, 0, 58], [x, 26, 58], 1.8, "#546E7A", 1), barre3([x, 0, 96], [x, 26, 96], 1.8, "#546E7A", 1), barre3([x, 27, 56], [x, 27, 98], 2.6, "#EF5350", 2)); });
    o.push({ f: "boite", c: [-98, 4, -56], d: [98, 8, 32], coul: "#1E88E5", dessus: "#64B5F6", div: false, ec: [0, 0, 0] });
    o.push({ f: "sphere", c: [-98, 24, -56], r: 9, coul: "#6D4C41", ombre: false });
    o = o.concat(barre3([-92, 14, -56], [-58, 12, -56], 7, "#C2540A", 2));
    o.push({ f: "boite", c: [98, 14, -56], d: [30, 28, 30], coul: "#8D6E63", dessus: "#BCAAA4", div: false }, { f: "cylindre", c: [92, 28, -56], r: 5, h: 18, n: 10, coul: "#29B6F6" }, { f: "cylindre", c: [106, 28, -56], r: 5, h: 18, n: 10, coul: "#29B6F6" });
    return o;
  }
  var POULS = [["au repos", 72, "#1E499B"], ["fin de l'échauffement", 120, "#C2540A"], ["plein effort", 168, "#C62828"], ["5 min après", 96, "#17784D"]];
  var SEM = [["lun.", 70], ["mar.", 40], ["mer.", 90], ["jeu.", 30], ["ven.", 65], ["sam.", 80], ["dim.", 45]];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e EPS r4 — LA PISTE D'ATHLÉTISME ═══════════ */
  /* même longueur d'arc pour quatre couloirs d'un virage (décalage agrandi) */
  var RV = [70, 90, 110, 130], CV = ["#C62828", "#C2540A", "#D4A017", "#1E499B"];
  function virage3D() {
    var o = [], dz = -62;
    function pt(r, a, y) { return [r * Math.cos(a), y || 0, r * Math.sin(a) + dz]; }
    function arc(r1, r2, a1, a2, c, ec, y) { var n = Math.max(1, Math.round((a2 - a1) / 0.13)); for (var i = 0; i < n; i++) { var u = a1 + (a2 - a1) * i / n, v = a1 + (a2 - a1) * (i + 1) / n; o.push({ f: "poly", pts: [pt(r1, u, y), pt(r1, v, y), pt(r2, v, y), pt(r2, u, y)], coul: c, ec: ec, double: true }); } }
    arc(8, 54, 0, Math.PI, "#81C784"); arc(54, 59, 0, Math.PI, "#ECEFF1", null, 5);
    RV.forEach(function (r, k) {
      var d = Math.PI - Math.PI * 70 / r, ec = [0, k * 16, 0];
      if (d > 0.01) arc(r - 9.4, r + 9.4, 0, d, "#E0B8A8", ec);
      arc(r - 9.4, r + 9.4, d, Math.PI, CV[k], ec);
      var p = pt(r, d + 0.06);
      o.push({ f: "cylindre", c: [p[0], 1, p[2]], r: 6, r2: 4, h: 20, n: 10, coul: "#263238", ec: ec }, { f: "sphere", c: [p[0], 26, p[2]], r: 6, coul: "#6D4C41", ec: ec, ombre: false });
    });
    return o;
  }
  var DEC = [0, 7.04, 14.70, 22.37, 30.03, 37.70, 45.36, 53.03];
  function v2(n) { return n.toFixed(2).replace(".", ","); }
  /* (leçon intermédiaire : source privée) */
})();
