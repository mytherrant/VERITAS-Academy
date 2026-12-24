/* Classes intermédiaires — lot 8b : orientation 4e r2, r3, r6 ; EPS 4e r5.
   Questionnaires, carnets, emplois du temps et chronos inventés pour l'exercice.
   Sources : H. Gardner (Frames of Mind, 1983 ; mise au point de 2013 « multiple intelligences are not learning styles », Harvard) ;
   C. André et F. Lelord (estime de soi) ; CDC et AASM (sommeil : 8 à 10 h de 13 à 18 ans) ; Dunlosky et al. 2013 (révisions espacées, se tester) ;
   La Feuille d'érable, canada.ca (filières énergétiques, récupération : 80 % après 1 min, 92 % après 3 min). */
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

  /* ═══════════ 4e ORIENTATION r2 — TYPES D'INTELLIGENCE ═══════════ */
  var IM = [["linguistique", 5, "#1E499B"], ["logico-mathématique", 6, "#C2540A"], ["spatiale", 11, "#17784D"], ["musicale", 4, "#7B3F99"], ["corporelle", 7, "#C62828"], ["interpersonnelle", 10, "#D4A017"], ["intrapersonnelle", 6, "#546E7A"], ["naturaliste", 7, "#558B2F"]];
  function clair(h) { return "#" + [1, 3, 5].map(function (i) { return Math.round(parseInt(h.substr(i, 2), 16) * 0.5 + 127).toString(16); }).join(""); } /* dessus des blocs : même teinte, éclaircie */
  function tours3D() { /* derrière : les quatre scores les plus hauts ; devant : les plus bas */
    var o, pos = [[0, -36, -108], [1, -36, -36], [3, -36, 36], [6, -36, 108], [4, 36, -108], [2, 36, -36], [5, 36, 36], [7, 36, 108]];
    o = solFin(300, 150, "#E8EAF6", pos.map(function (p) { return [p[2], p[1], 20, 20]; }));
    pos.forEach(function (p) { var h = IM[p[0]][1] * 9; o.push({ f: "boite", c: [p[2], h / 2, p[1]], d: [36, h, 36], coul: IM[p[0]][2], dessus: clair(IM[p[0]][2]), ec: [0, 0, p[1] < 0 ? -26 : 12] }); });
    return { o: o, p: pos };
  }
  function radar(cx, cy, R, D, max, c) {
    function pt(i, r) { var a = i * 2 * Math.PI / D.length; return (cx + r * Math.sin(a)).toFixed(1) + "," + (cy - r * Math.cos(a)).toFixed(1); }
    var s = [3, 6, 9, 12].map(function (g) { return "<polygon points='" + D.map(function (d, i) { return pt(i, R * g / max); }).join(" ") + "' fill='none' stroke='#CFD8DC' stroke-width='1.2'/>"; }).join("");
    s += D.map(function (d, i) { var q = pt(i, R).split(","); return seg(cx, cy, q[0], q[1], "#CFD8DC", 1.2); }).join("");
    s += "<polygon points='" + D.map(function (d, i) { return pt(i, R * d[1] / max); }).join(" ") + "' fill='" + c + "' fill-opacity='0.25' stroke='" + c + "' stroke-width='3'/>";
    return s + D.map(function (d, i) { var a = i * 2 * Math.PI / D.length, x = cx + (R + 12) * Math.sin(a), y = cy - (R + 14) * Math.cos(a), sn = Math.sin(a), q = pt(i, R * d[1] / max).split(","); return C(q[0], q[1], 4, c) + txt(x.toFixed(1), (y + 5).toFixed(1), d[0] + " " + d[1], { s: 12.5, a: sn > 0.1 ? "start" : sn < -0.1 ? "end" : "middle" }); }).join("");
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e ORIENTATION r3 — L'ESTIME DE SOI ═══════════ */
  function arbre3D() {
    var o = solFin(280, 170, "#DCEDC8", [[0, 0, 26, 26]]), e = [0, 16, 0], b = "#8D6E63";
    [[-1, -0.5], [1, -0.5], [-0.8, 0.8], [0.8, 0.8], [0, -1]].forEach(function (d) { o = o.concat(barre3([d[0] * 10, 14, d[1] * 10], [d[0] * 74, 3, d[1] * 46], 4, "#6D4C41", 4)); });
    o.push({ f: "cylindre", c: [0, 0, 0], r: 17, r2: 11, h: 74, n: 16, coul: b });
    o.push({ f: "sphere", c: [0, 118, 10], r: [58, 40, 40], coul: "#66BB6A", ec: e }, { f: "sphere", c: [-42, 100, -4], r: [32, 26, 28], coul: "#43A047", ec: e }, { f: "sphere", c: [42, 100, -4], r: [32, 26, 28], coul: "#43A047", ec: e });
    [[-24, 128, -28], [14, 112, -32], [34, 138, -14], [-52, 102, -34], [52, 96, -34]].forEach(function (f) { o.push({ f: "sphere", c: f, r: 8, coul: "#FB8C00", ec: e, ombre: false }); });
    return o;
  }
  function boucle(cx, cy, T, c) { /* quatre étapes en cercle */
    var p = [[cx, cy - 78], [cx + 82, cy], [cx, cy + 78], [cx - 82, cy]];
    return p.map(function (a, i) { var b = p[(i + 1) % 4], dx = b[0] - a[0], dy = b[1] - a[1]; return A.fleche(a[0] + dx * 0.3, a[1] + dy * 0.36, a[0] + dx * 0.7, a[1] + dy * 0.66, c, 2.5); }).join("") + p.map(function (a, i) { return rect(a[0] - 66, a[1] - 18, 132, 36, "#fff", { st: c, rx: 9 }) + txt(a[0], a[1] + 5, T[i], { s: 12.5 }); }).join("");
  }
  var SEM = [["semaine 1", 8, 1], ["semaine 2", 7, 3], ["semaine 3", 8, 4], ["semaine 4", 8, 6]];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e ORIENTATION r6 — GESTION DU TEMPS SCOLAIRE ═══════════ */
  var H24 = [["sommeil", 9, "#3949AB"], ["cours", 7, "#1E88E5"], ["repas, toilette", 2, "#8D6E63"], ["trajet", 1, "#78909C"], ["tâches à la maison", 1, "#C2540A"], ["temps libre", 4, "#43A047"]];
  function cubes3D() { /* 24 cubes = 24 heures, 6 colonnes × 4 rangées ; le temps libre avance */
    var L = [], o = [], i, x, z; H24.forEach(function (h) { for (var k = 0; k < h[1]; k++) L.push(h); });
    for (i = 0; i < 24; i++) { x = -105 + (i % 6) * 42; z = 63 - Math.floor(i / 6) * 42; o.push({ f: "boite", c: [x, 18, z], d: [36, 36, 36], coul: L[i][2], ec: L[i][0] === "temps libre" ? [6, 0, -30] : [0, 0, 0] }); }
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e EPS r5 — EFFORTS DE COURTE DURÉE ═══════════ */
  var TR = [[10, 2.4], [20, 3.9], [30, 5.2], [40, 6.5], [50, 7.8], [60, 9.2]];
  var VT = TR.map(function (t, i) { return 10 / (t[1] - (i ? TR[i - 1][1] : 0)); });
  function virg(x, n) { return x.toFixed(n).replace(".", ","); }
  var VC = ["#F9A825", "#FB8C00", "#1E88E5", "#1E88E5", "#1E88E5", "#8E24AA"];
  function sprint3D() {
    var o = solFin(330, 96, "#D8623E", TR.map(function (t, i) { return [-125 + i * 50, 0, 19, 19]; }));
    VT.forEach(function (v, i) { o.push({ f: "boite", c: [-125 + i * 50, v * 6, 0], d: [34, v * 12, 34], coul: VC[i], dessus: clair(VC[i]), ec: [(i - 2.5) * 6, 0, 0] }); });
    return o;
  }
  function membre(p, c, w) { return "<polyline points='" + p.map(function (q) { return q.join(","); }).join(" ") + "' fill='none' stroke='" + c + "' stroke-width='" + w + "' stroke-linejoin='round' stroke-linecap='round'/>"; }
  function coureur(x, D, c) { /* D : tête, épaule, hanche, jambe avant (genou, pied), jambe arrière, bras avant (coude, main), bras arrière */
    function m(q) { return [x + q[0], q[1]]; }
    return membre([m(D.h), m(D.jr[0]), m(D.jr[1])], "#6D4C41", 8) + membre([m(D.e), m(D.br[0]), m(D.br[1])], "#6D4C41", 6) + membre([m(D.e), m(D.h)], c, 15) + membre([m(D.h), m(D.ja[0]), m(D.ja[1])], "#8D5524", 8) + membre([m(D.e), m(D.ba[0]), m(D.ba[1])], "#8D5524", 6) + C(x + D.t[0], D.t[1], 11, "#8D5524");
  }
  var POSES = [
    { t: [122, 134], e: [104, 122], h: [62, 110], ja: [[90, 146], [72, 176]], jr: [[52, 154], [26, 176]], ba: [[108, 150], [110, 176]], br: [[102, 150], [104, 176]] },
    { t: [116, 86], e: [100, 100], h: [70, 130], ja: [[102, 134], [92, 160]], jr: [[52, 152], [28, 176]], ba: [[118, 114], [130, 98]], br: [[78, 98], [66, 114]] },
    { t: [92, 58], e: [86, 76], h: [80, 122], ja: [[110, 112], [106, 142]], jr: [[80, 150], [66, 176]], ba: [[104, 94], [120, 80]], br: [[66, 92], [54, 110]] },
    { t: [112, 68], e: [100, 82], h: [78, 124], ja: [[108, 126], [112, 156]], jr: [[76, 152], [54, 174]], ba: [[84, 100], [66, 108]], br: [[80, 94], [60, 98]] }];
  /* (leçon intermédiaire : source privée) */
})();
