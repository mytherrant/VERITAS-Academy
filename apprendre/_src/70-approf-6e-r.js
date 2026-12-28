/* Classes intermédiaires — lot 9a : cultures nationales 4e r1, r2, r3 ; ECM 4e r1.
   Personnages, familles, enquêtes et prix inventés : la mention figure dans chaque leçon.
   Pages lues : everyculture.com (Cameroon : parenté, repas, éducation) ; Frontiers in Psychology 2023, 1049691 (contes nso, Kumbo) ;
   scirp.org 142239 (éducation nso) ; commisceo-global.com (usages) ; Wikipédia en anglais (Cameroonian cuisine, Ndolé, Koki) ;
   mjp.univ-perp.fr (Constitution, préambule, art. 1, 2 et 61) ; lexilogos.com (Renan, 1882) ; openfactbook.org (superficie, frontières) ; Wikipédia en anglais (Kousséri, National Day).
   Extraits seulement : convention de Montevideo 1933, art. 1 ; population (ONU, UNFPA) ; neveu utérin chez les Kom. */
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

  /* ═══════════ 4e CULTURES r1 — LA FAMILLE TRADITIONNELLE ═══════════ */
  function concession3D() {
    var M = [[0, 74, 30, "#D7A86E"], [-108, 34, 24, "#E0B984"], [108, 34, 24, "#E0B984"], [-96, -48, 20, "#C98F5A"], [96, -48, 20, "#C98F5A"]], o = solFin(330, 230, "#E8D5B0", M.map(function (m) { return [m[0], m[1], m[2] + 1, m[2] + 1]; }).concat([[0, -10, 9, 9]])), e = [0, 22, 0];
    M.forEach(function (m) { var h = m[2] * 1.5; o.push({ f: "cylindre", c: [m[0], 0, m[1]], r: m[2], h: h, n: 18, coul: m[3] }, { f: "cone", c: [m[0], h, m[1]], r: m[2] * 1.35, h: m[2] * 1.15, n: 18, coul: "#8D6E3F", ec: e }); });
    o.push({ f: "cylindre", c: [0, 0, -10], r: 8, h: 6, n: 10, coul: "#6D4C41" }, { f: "cone", c: [0, 6, -10], r: 6, h: 16, n: 8, coul: "#FB8C00", ombre: false });
    return o;
  }
  /* famille imaginaire de 18 personnes : [clé, x, y, sexe, patri, matri] ; carré = homme, rond = femme */
  var FAM = [["gm", 290, 40, "F", 0, 1], ["gp", 350, 40, "H", 1, 0], ["oncle", 110, 122, "H", 1, 1], ["", 160, 122, "F", 0, 0], ["père", 290, 122, "H", 1, 1], ["mère", 340, 122, "F", 0, 0], ["oncle", 430, 122, "H", 1, 1], ["tante", 520, 122, "F", 1, 1], ["", 570, 122, "H", 0, 0],
    ["", 75, 204, "H", 1, 0], ["", 115, 204, "F", 1, 0], ["", 155, 204, "F", 1, 0], ["", 195, 204, "H", 1, 0], ["", 275, 204, "H", 1, 0], ["Elsa", 315, 204, "F", 1, 0], ["", 355, 204, "H", 1, 0], ["", 525, 204, "F", 0, 1], ["", 565, 204, "H", 0, 1]];
  function arbreFam(k, coul) {
    var g = "#90A4AE", s = seg(290, 40, 350, 40, g, 2) + seg(320, 40, 320, 82, g, 2) + seg(110, 82, 520, 82, g, 2) + [110, 290, 430, 520].map(function (x) { return seg(x, 82, x, 122, g, 2); }).join("");
    [[110, 160, [75, 195]], [290, 340, [275, 355]], [520, 570, [525, 565]]].forEach(function (c) { var m = (c[0] + c[1]) / 2; s += seg(c[0], 122, c[1], 122, g, 2) + seg(m, 122, m, 164, g, 2) + seg(c[2][0], 164, c[2][1], 164, g, 2); for (var x = c[2][0]; x <= c[2][1]; x += 40) s += seg(x, 164, x, 204, g, 2); });
    s += FAM.map(function (p) { var f = p[k] ? coul : "#ECEFF1", t = p[k] ? coul : "#90A4AE"; return (p[3] === "H" ? rect(p[1] - 13, p[2] - 13, 26, 26, f, { st: t }) : C(p[1], p[2], 14, f, t)) + (p[0] ? txt(p[1], p[2] + 30, p[0] === "gm" ? "grand-mère" : p[0] === "gp" ? "grand-père" : p[0], { s: 11.5, a: p[0] === "gm" ? "end" : p[0] === "gp" ? "start" : "middle" }) : ""); }).join("");
    return s + rect(24, 250, 16, 16, coul) + txt(48, 263, "membres du lignage", { s: 12.5, a: "start" }) + rect(214, 250, 16, 16, "#ECEFF1", { st: "#90A4AE" }) + txt(238, 263, "autres parents", { s: 12.5, a: "start" }) + txt(610, 263, "carré : homme ; rond : femme", { s: 12.5, a: "end", c: K.GRIS });
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e CULTURES r2 — UNE CUISINE TRADITIONNELLE ═══════════ */
  function marmite3D() {
    var o = solFin(280, 190, "#D7CCC8", [[0, 0, 60, 56]]), i, a;
    for (i = 0; i < 3; i++) { a = i * 2.094 + 0.5; o.push({ f: "sphere", c: [46 * Math.cos(a), 11, 46 * Math.sin(a)], r: [17, 13, 17], coul: "#78909C" }); }
    [[-14, -12], [12, -18], [0, 8]].forEach(function (p) { o.push({ f: "cone", c: [p[0], 1, p[1]], r: 9, h: 20, n: 8, coul: "#FB8C00", ombre: false }); });
    o.push({ f: "cylindre", c: [0, 24, 0], r: 46, r2: 60, h: 54, n: 26, coul: "#6D4C41", dessus: "#4FA3D1" });
    [[-24, -20], [24, -20], [-24, 20], [24, 20]].forEach(function (p) { o.push({ f: "boite", c: [p[0], 85, p[1]], d: [38, 13, 30], coul: "#558B2F", dessus: "#7CB342", ec: [0, 22, 0] }); });
    o.push({ f: "cone", c: [0, 92, 0], r: 63, h: 20, n: 26, coul: "#90A4AE", ec: [0, 62, 0] }, { f: "sphere", c: [0, 114, 0], r: 6, coul: "#455A64", ec: [0, 62, 0], ombre: false });
    return o;
  }
  function epi(x, y, c) { var s = seg(x, y, x, y - 44, "#7CB342", 3); for (var i = 0; i < 5; i++) s += E(x - 4, y - 24 - i * 6, 4, 5, c) + E(x + 4, y - 24 - i * 6, 4, 5, c); return s; }
  function mais(x, y) { return E(x, y - 22, 9, 21, "#FDD835", "#F9A825", 1.5) + P("M" + (x - 13) + " " + (y - 6) + " Q" + (x - 14) + " " + (y - 28) + " " + (x - 5) + " " + (y - 30) + " Q" + (x - 6) + " " + (y - 12) + " " + x + " " + y + " Q" + (x + 6) + " " + (y - 12) + " " + (x + 5) + " " + (y - 30) + " Q" + (x + 14) + " " + (y - 28) + " " + (x + 13) + " " + (y - 6) + " Z", "#7CB342"); }
  function plantain(x, y) { return [0, 1, 2].map(function (i) { return P("M" + (x - 22 + i * 13) + " " + (y - 34) + " q-7 22 9 32 q9 0 8 -5 q-11 -9 -7 -28 Z", "#9CCC65", "#558B2F", 1.5); }).join(""); }
  function manioc(x, y) { return P("M" + (x - 4) + " " + (y - 40) + " q-13 20 0 40 q14 -18 4 -40 Z M" + (x + 14) + " " + (y - 36) + " q-10 18 3 36 q11 -18 2 -36 Z", "#A1746A", "#6D4C41", 1.5); }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e CULTURES r3 — ÉDUCATION, PRINCIPES MORAUX, POLITESSE ═══════════ */
  function veillee3D() {
    var o = solFin(300, 220, "#C9B79C", [[0, 0, 24, 24]]), i, a, x, z, e, c = ["#7B3F99", "#1E88E5", "#C2540A", "#17784D", "#D4A017", "#C62828"];
    for (i = 0; i < 7; i++) { a = i * 0.898; o.push({ f: "sphere", c: [20 * Math.cos(a), 5, 20 * Math.sin(a)], r: [7, 6, 7], coul: "#78909C" }); }
    o.push({ f: "cone", c: [0, 2, 0], r: 13, h: 36, n: 10, coul: "#FB8C00", ombre: false }, { f: "cone", c: [5, 2, -8], r: 7, h: 20, n: 8, coul: "#FDD835", ombre: false });
    for (i = 0; i < 6; i++) { a = Math.PI / 2 + (i - (i > 3 ? 6 : 0)) * 0.86; x = 96 * Math.cos(a); z = 70 * Math.sin(a); var g = i === 0 ? 1.3 : 1; e = [x * 0.2, 0, z * 0.2];
      o.push({ f: "cylindre", c: [x, 0, z], r: 13 * g, h: 10, n: 14, coul: "#8D6E63", ec: e }, { f: "cylindre", c: [x, 10, z], r: 12 * g, r2: 7 * g, h: 30 * g, n: 14, coul: c[i], ec: e }, { f: "sphere", c: [x, 10 + 38 * g, z], r: 9 * g, coul: "#6D4C41", ec: e, ombre: false }); }
    return o;
  }
  var QUI = [["parents", 18, "#1E499B", "45 %"], ["grands-parents", 10, "#7B3F99", "25 %"], ["frères et sœurs aînés", 6, "#17784D", "15 %"], ["voisins", 4, "#C2540A", "10 %"], ["enseignants", 2, "#546E7A", "5 %"]];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e ECM r1 — ÉTAT, NATION, PATRIE ═══════════ */
  function etat3D() { /* pays imaginaire : territoire, population, pouvoir politique */
    var o = solFin(300, 200, "#81C784", [[0, 40, 52, 30]]), e1 = [0, 26, 0], e2 = [0, 48, 0], c = ["#1E88E5", "#C2540A", "#7B3F99", "#D4A017", "#C62828", "#546E7A"], i;
    [[-150, -100, 150, -100], [150, -100, 150, 100], [-150, 100, -150, -100]].forEach(function (s) { for (var k = 0; k < 8; k++) { var u = k / 8, v = (k + 1) / 8, x1 = s[0] + (s[2] - s[0]) * u, z1 = s[1] + (s[3] - s[1]) * u, x2 = s[0] + (s[2] - s[0]) * v, z2 = s[1] + (s[3] - s[1]) * v; o.push({ f: "poly", pts: [[x1, -1, z1], [x2, -1, z2], [x2, -14, z2], [x1, -14, z1]], coul: "#6D4C41", double: true }); } });
    [[-110, -40], [-74, -72], [-34, -46], [30, -58], [74, -34], [112, -70], [-104, 20], [106, 14]].forEach(function (p, k) { i = k % 6; o.push({ f: "cylindre", c: [p[0], 0, p[1]], r: 9, r2: 5, h: 24, n: 12, coul: c[i], ec: e1 }, { f: "sphere", c: [p[0], 30, p[1]], r: 7, coul: ["#6D4C41", "#8D5524", "#5D4037"][k % 3], ec: e1, ombre: false }); });
    o.push({ f: "boite", c: [0, 5, 40], d: [100, 10, 56], coul: "#B0BEC5", dessus: "#ECEFF1", div: false, ec: e2 });
    [-36, -12, 12, 36].forEach(function (x) { o.push({ f: "cylindre", c: [x, 10, 20], r: 5, h: 34, n: 10, coul: "#ECEFF1", ec: e2 }); });
    o.push({ f: "boite", c: [0, 27, 48], d: [84, 34, 36], coul: "#CFD8DC", div: false, ec: e2 }, { f: "boite", c: [0, 48, 40], d: [100, 8, 56], coul: "#90A4AE", dessus: "#CFD8DC", div: false, ec: e2 }, { f: "cylindre", c: [0, 52, 40], r: 1.8, h: 44, n: 8, coul: "#455A64", ec: e2, ombre: false });
    [["#007A33", 0], ["#CE1126", 12], ["#FCD116", 24]].forEach(function (b) { o.push({ f: "poly", pts: [[2 + b[1], 96, 40], [14 + b[1], 96, 40], [14 + b[1], 72, 40], [2 + b[1], 72, 40]], coul: b[0], double: true, ec: e2 }); });
    [39, 41].forEach(function (z) { var p = [], j, a, q; for (j = 0; j < 10; j++) { a = j * Math.PI / 5; q = j % 2 ? 1.9 : 4.8; p.push([20 + q * Math.sin(a), 84 + q * Math.cos(a), z]); } o.push({ f: "poly", pts: p, coul: "#FCD116", double: true, ec: e2, ombre: false }); });
    return o;
  }
  function etoile(x, y, r, c) { var p = []; for (var i = 0; i < 10; i++) { var a = i * Math.PI / 5, q = i % 2 ? r * 0.4 : r; p.push((x + q * Math.sin(a)).toFixed(1) + "," + (y - q * Math.cos(a)).toFixed(1)); } return "<polygon points='" + p.join(" ") + "' fill='" + c + "'/>"; }
  function drapeau(x, y, l) { var h = l * 2 / 3, t = l / 3; return rect(x, y, t, h, "#007A33") + rect(x + t, y, t, h, "#CE1126") + rect(x + 2 * t, y, t, h, "#FCD116") + etoile(x + l / 2, y + h / 2, l * 0.11, "#FCD116"); }
  var FR = [["Nigeria", 1975], ["Tchad", 1116], ["République centrafricaine", 901], ["Congo", 494], ["Gabon", 349], ["Guinée équatoriale", 183]];
  /* (leçon intermédiaire : source privée) */
})();
