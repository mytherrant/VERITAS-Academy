/* Classes intermédiaires — lot 9b, 2e partie : arts 4e r1, r2, r3.
   Personnages, spectacles et relevés inventés : la mention figure dans chaque leçon.
   Pages lues : ich.unesco.org (Mvet Oyeng, 2025 ; Nguon, 2023) ; carolventura.com (fonte à la cire perdue à Foumban) ;
   Wikipédia en anglais (Hornbostel–Sachs, Mvet, Bikutsi, Makossa, Bamum people) ; Wikipédia en français (côté cour et côté jardin).
   Extraits seulement : metmuseum.org et southwales.ac.uk (fondeurs bamoun). Masses volumiques arrondies : cire 0,95, bronze 8,8 g/cm³ (ordres de grandeur). */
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

  function etoile2(x, y, r) { var p = []; for (var i = 0; i < 16; i++) { var a = i * Math.PI / 8, q = i % 2 ? r * 0.5 : r; p.push((x + q * Math.sin(a)).toFixed(1) + "," + (y - q * Math.cos(a)).toFixed(1)); } return "<polygon points='" + p.join(" ") + "' fill='#FFB300'/>"; }

  /* ═══════════ 4e ARTS r1 — INTRODUCTION AUX ARTS PLASTIQUES ═══════════ */
  function cire3D() { /* quatre étapes de la cire perdue, de gauche à droite */
    var X = [-138, -46, 46, 138], o = solFin(380, 150, "#D7CCC8", X.map(function (x) { return [x, 0, 37, 37]; })), up = [0, 34, 0];
    X.forEach(function (x) { o.push({ f: "cylindre", c: [x, 0, 0], r: 36, h: 6, n: 22, coul: "#78909C", dessus: "#B0BEC5" }); });
    function cloche(x, c, e) { o.push({ f: "cylindre", c: [x, 6, 0], r: 25, r2: 14, h: 44, n: 20, coul: c, ec: e }, { f: "sphere", c: [x, 56, 0], r: 8, coul: c, ec: e, ombre: false }); }
    o.push({ f: "cylindre", c: [X[0], 6, 0], r: 19, r2: 10, h: 38, n: 18, coul: "#6D4C41" }); cloche(X[0], "#FFD54F", up);
    o.push({ f: "cylindre", c: [X[1], 6, 0], r: 33, r2: 27, h: 62, n: 20, coul: "#A1746A" }, { f: "cylindre", c: [X[1], 68, 0], r: 7, r2: 14, h: 14, n: 14, coul: "#8D5F55" });
    o.push({ f: "cylindre", c: [X[2], 6, 0], r: 33, r2: 27, h: 62, n: 20, coul: "#C2563A" }, { f: "cylindre", c: [X[2], 68, 0], r: 7, r2: 14, h: 14, n: 14, coul: "#FF7043", dessus: "#FFCA28" }, { f: "cylindre", c: [X[2], 83, 0], r: 3.5, h: 34, n: 8, coul: "#FFB300", ec: [0, 14, 0], ombre: false });
    cloche(X[3], "#E0A526", null);
    [[-27, -20, -9, -7], [25, -22, 9, -8], [4, -31, 0, -13]].forEach(function (d) { o.push({ f: "boite", c: [X[3] + d[0], 11, d[1]], d: [14, 10, 5], coul: "#A1746A", div: false, ec: [d[2], 0, d[3]] }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e ARTS r2 — INTRODUCTION AUX ARTS MUSICAUX ═══════════ */
  function mvet3D() {
    var o = solFin(400, 130, "#D7CCC8", [[-120, 0, 15, 15], [0, 0, 19, 19], [120, 0, 15, 15]]), u = [0, 22, 0], i;
    [[-120, 26], [0, 34], [120, 26]].forEach(function (c) { o.push({ f: "sphere", c: [c[0], c[1], 0], r: c[1], n: 18, coul: "#D9A441" }); });
    o.push({ f: "cylindre", c: [-180, 74, 0], r: 7, h: 360, n: 14, axe: "x", coul: "#A1784F" });
    o.push({ f: "boite", c: [0, 106, 0], d: [7, 52, 10], coul: "#5D4037", div: false, ec: u });
    for (i = 0; i < 4; i++) { var y = 92 + i * 12, x = 88 + i * 24; o = o.concat(barre3([-x, 83, 0], [0, y, 0], 0.9, "#263238", 3, u), barre3([0, y, 0], [x, 83, 0], 0.9, "#263238", 3, u)); }
    return o;
  }
  function onde(x, y, l, a, n, c) { var d = "M" + x + " " + y, i; for (i = 1; i <= 80; i++) d += " L" + (x + l * i / 80).toFixed(1) + " " + (y - a * Math.sin(2 * Math.PI * n * i / 80)).toFixed(1); return P(d, "none", c, 3); }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e ARTS r3 — INTRODUCTION AUX ARTS SCÉNIQUES ═══════════ */
  function theatre3D() {
    var o = solFin(340, 270, "#546E7A", [[0, 82, 131, 51]]), e = [0, 0, -26], c = ["#1E88E5", "#C2540A", "#17784D", "#7B3F99", "#D4A017"], i, j;
    o.push({ f: "boite", c: [0, 9, 82], d: [260, 18, 100], coul: "#8D6E63", dessus: "#C8A27C" });
    o.push({ f: "boite", c: [0, 64, 130], d: [200, 92, 4], coul: "#90CAF9", div: false });
    [-116, 116].forEach(function (x) { [100, 58].forEach(function (z) { o.push({ f: "boite", c: [x, 64, z], d: [26, 92, 5], coul: "#B71C1C", div: false }); }); });
    [[-40, 78, "#FFB300", 1], [44, 66, "#8E24AA", 1]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], 18, p[1]], r: 12, r2: 7, h: 34, n: 14, coul: p[2] }, { f: "sphere", c: [p[0], 61, p[1]], r: 9, coul: "#6D4C41", ombre: false }); });
    for (j = 0; j < 3; j++) for (i = 0; i < 5; i++) { var x = -96 + i * 48 + (j % 2) * 12, z = -20 - j * 40; o.push({ f: "cylindre", c: [x, 0, z], r: 10, r2: 7, h: 18, n: 10, coul: c[(i + j * 2) % 5], ec: e }, { f: "sphere", c: [x, 24, z], r: 7, coul: ["#6D4C41", "#8D5524", "#5D4037"][(i + j) % 3], ec: e, ombre: false }); }
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
