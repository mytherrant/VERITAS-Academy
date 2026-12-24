/* Classes intermédiaires — lot 8a : TM 4e r2 ; ESF 4e r1, r3, r6.
   Prix, budgets et questionnaires inventés pour l'exercice.
   Repères de santé, pages lues : TeachMePhysiology (cycle, phases, hormones), NHS (règles, ovulation, puberté),
   Cleveland Clinic (appareil masculin, torsion du testicule), Manuel MSD (puberté des garçons) ;
   cycles et règles de l'adolescente, seuils de consultation : PubMed 35527220 (résumé). */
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

  /* ═══════════ 4e TM r2 — IMPORTANCE DU TRAVAIL MANUEL, MODULES ═══════════ */
  var ETAPES = [["étude", 2, "#1E499B"], ["préparation", 3, "#17784D"], ["réalisation", 6, "#C2540A"], ["finition", 2, "#7B3F99"], ["présentation", 1, "#D4A017"]];
  function clair(h) { return "#" + [1, 3, 5].map(function (i) { return Math.round(parseInt(h.substr(i, 2), 16) * 0.5 + 127).toString(16); }).join(""); } /* dessus des blocs : même teinte, éclaircie */
  function escalier3D() {
    var o = solFin(300, 130, "#ECEFF1", ETAPES.map(function (e, i) { return [-104 + i * 52, 0, 26, 32]; }));
    ETAPES.forEach(function (e, i) { var h = 20 + i * 20; o.push({ f: "boite", c: [-104 + i * 52, h / 2, 0], d: [50, h, 60], coul: e[2], dessus: clair(e[2]), ec: [(i - 2) * 9, 0, 0] }); });
    o.push({ f: "boite", c: [104, 117, 0], d: [30, 34, 6], coul: "#8D6E63", dessus: "#A1887F", ec: [18, 0, 0] }, { f: "boite", c: [104, 117, -4], d: [24, 28, 2], coul: "#64B5F6", ombre: false, ec: [18, 0, 0] });
    return o;
  }
  function cadre(x, y, s) { return rect(x, y, 60 * s, 46 * s, "#8D6E63", { rx: 2 }) + rect(x + 5 * s, y + 5 * s, 50 * s, 36 * s, "#90CAF9") + P("M" + (x + 5 * s) + " " + (y + 41 * s) + " L" + (x + 22 * s) + " " + (y + 20 * s) + " L" + (x + 36 * s) + " " + (y + 34 * s) + " L" + (x + 44 * s) + " " + (y + 26 * s) + " L" + (x + 55 * s) + " " + (y + 41 * s) + " Z", "#558B2F"); }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e ESF r1 — NOTIONS SUR L'ESF ═══════════ */
  function piliers3D() {
    var o = solFin(280, 150, "#DCEDC8", [[0, 0, 110, 45]]), e = [0, 26, 0], n = [["#17784D", -72], ["#1E499B", 0], ["#C2540A", 72]];
    o.push({ f: "boite", c: [0, 6, 0], d: [220, 12, 90], coul: "#B0BEC5", dessus: "#ECEFF1", div: false });
    n.forEach(function (c) { o.push({ f: "cylindre", c: [c[1], 12, 0], r: 15, h: 74, n: 18, coul: c[0] }, { f: "boite", c: [c[1], 89, 0], d: [42, 6, 42], coul: "#CFD8DC" }); });
    [[[-112, -46], [112, -46], [0, -46]], [[112, 46], [-112, 46], [0, 46]]].forEach(function (p) { o.push({ f: "poly", pts: [[p[0][0], 94, p[0][1]], [p[1][0], 94, p[1][1]], [0, 138, p[2][1]]], coul: "#D4A017", double: true, ec: e }); });
    o.push({ f: "poly", pts: [[-112, 94, -46], [0, 138, -46], [0, 138, 46], [-112, 94, 46]], coul: "#FFD54F", double: true, ec: e }, { f: "poly", pts: [[112, 94, -46], [112, 94, 46], [0, 138, 46], [0, 138, -46]], coul: "#C79100", double: true, ec: e });
    return o;
  }
  function ampoule(x, y, c, h) { return C(x, y, 24, c, K.GRIS) + rect(x - 10, y + 22, 20, 8, "#90A4AE") + rect(x - 8, y + 30, 16, 6, "#607D8B") + (h ? P("M" + (x - 10) + " " + (y + 4) + " l5 -10 l5 10 l5 -10 l5 10", "none", K.ORANGE, 2) : P("M" + (x - 10) + " " + (y - 2) + " h20 M" + (x - 10) + " " + (y + 5) + " h20", "none", "#78909C", 2)); }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e ESF r3 — LE CYCLE MENSTRUEL ═══════════ */
  var PH = [["règles", 1, 5, "#C62828"], ["avant l'ovulation", 6, 13, "#1E88E5"], ["ovulation", 14, 14, "#F9A825"], ["après l'ovulation", 15, 28, "#7B3F99"]];
  function phaseDe(j) { return PH.filter(function (p) { return j >= p[1] && j <= p[2]; })[0]; }
  function roue28(cx, cy, R, r) {
    var s = "", j, a, b, p; function pt(q, t) { return (cx + q * Math.sin(t)).toFixed(1) + " " + (cy - q * Math.cos(t)).toFixed(1); }
    for (j = 1; j <= 28; j++) { a = (j - 1) * Math.PI / 14; b = j * Math.PI / 14; p = phaseDe(j);
      s += P("M" + pt(R, a) + " A" + R + " " + R + " 0 0 1 " + pt(R, b) + " L" + pt(r, b) + " A" + r + " " + r + " 0 0 0 " + pt(r, a) + " Z", p[3], "#fff", 1.5);
      var m = (a + b) / 2, q = (R + r) / 2; s += txt((cx + q * Math.sin(m)).toFixed(1), (cy - q * Math.cos(m) + 4).toFixed(1), j, { s: 11, c: j === 14 ? K.NUIT : "#fff" }); }
    return s;
  }
  function paroi3D() { /* trois morceaux de paroi de l'utérus : muscle identique, muqueuse d'épaisseur différente */
    var o = solFin(320, 130, "#ECEFF1", [[-100, 0, 36, 32], [0, 0, 36, 32], [100, 0, 36, 32]]);
    [[-100, 8, "#E57373"], [0, 38, "#F48FB1"], [100, 58, "#EC407A"]].forEach(function (b, i) {
      o.push({ f: "boite", c: [b[0], 20, 0], d: [68, 40, 60], coul: "#8D4B4B", dessus: "#A1605F" }, { f: "boite", c: [b[0], 40 + b[1] / 2, 0], d: [68, b[1], 60], coul: b[2], dessus: "#FCE4EC", ec: [0, 22, 0] });
      if (i) [-22, 0, 22].forEach(function (x) { o.push({ f: "poly", pts: [[b[0] + x - 3, 44, -30.6], [b[0] + x + 3, 44, -30.6], [b[0] + x + 3, 38 + b[1], -30.6], [b[0] + x - 3, 38 + b[1], -30.6]], coul: "#FFF3E0", double: true, ec: [0, 22, 0] }); });
    });
    return o;
  }
  function courbeH(f, c) { var t = []; for (var j = 1; j <= 28; j += 0.5) t.push((60 + (j - 1) * 19).toFixed(1) + "," + (186 - 140 * f(j)).toFixed(1)); return "<polyline points='" + t.join(" ") + "' fill='none' stroke='" + c + "' stroke-width='3.5' stroke-linejoin='round'/>"; }
  function cloche(j, m, l) { return Math.exp(-(j - m) * (j - m) / (2 * l * l)); }
  /* calendrier : règles commencées le 26 novembre ; prochaines attendues entre le 22 et le 27 décembre */
  function calDec(x0, y0) {
    var s = ["L", "M", "M", "J", "V", "S", "D"].map(function (d, i) { return txt(x0 + 24 + i * 50, y0, d, { s: 12, c: K.GRIS }); }).join("");
    for (var j = 1; j <= 31; j++) { var k = j, x = x0 + (k % 7) * 50, y = y0 + 10 + Math.floor(k / 7) * 34, ov = j >= 6 && j <= 17, rg = j >= 22 && j <= 27;
      s += rect(x, y, 47, 31, rg ? (j === 24 ? "#C62828" : "#EF9A9A") : ov ? "#FFE082" : "#F5F7FB", { rx: 4 }) + txt(x + 23, y + 20, j, { s: 13, c: j === 24 ? "#fff" : K.NUIT }); }
    return s;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e ESF r6 — L'APPAREIL GÉNITAL MASCULIN ═══════════ */
  function spermato3D() { /* schéma très grossi : tête, pièce intermédiaire, flagelle ondulé */
    var o = [], i, e = [34, 0, 0], a, b, f = function (t) { return [10 + t * 130, 70 + 16 * Math.sin(t * 9.4) * Math.min(1, t * 3), 0]; };
    o.push({ f: "sphere", c: [-92, 70, 0], r: [34, 22, 16], coul: "#5C9BE0", ec: [-26, 0, 0], ombre: false }, { f: "sphere", c: [-96, 70, -4], r: [17, 12, 13], coul: "#1E499B", ec: [-26, 24, 0], ombre: false });
    o.push({ f: "cylindre", axe: "x", c: [-59, 70, 0], r: 9, r2: 7, h: 68, n: 14, coul: "#F9A825", ombre: false });
    for (i = 0; i < 16; i++) { a = f(i / 16); b = f((i + 1) / 16); o = o.concat(barre3(a, b, 3.2 - i * 0.12, "#90A4AE", 1, e)); }
    return o;
  }
  var SIGNES = [["10 ans", 2], ["11 ans", 5], ["12 ans", 7], ["13 ans", 4], ["14 ans", 2]];
  /* (leçon intermédiaire : source privée) */
})();
