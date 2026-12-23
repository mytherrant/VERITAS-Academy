/* Leçons APPROFONDIES — lot 7b (23/12/2026) : 6e ESF r2, r3 ; 5e travaux manuels r2, r3.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : publiée par tools/build_apprendre_inter.cjs.
   Repères de santé : OMS (alimentation du nourrisson ; normes de croissance, filles ; moustiquaires, fiche paludisme), CDC (sommeil du nourrisson).
   Situations, personnages, prix et poids relevés : inventés. */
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

  /* ═══════════ 6e ESF r2 — L'ESF DANS L'ENSEIGNEMENT GÉNÉRAL ═══════════ */
  function atelier3D() {
    var o = solFin(260, 150, "#D7A86E", [[-80, 10, 32, 22], [2, 12, 22, 22], [66, 34, 18, 18], [98, -34, 22, 16]]);
    o.push({ f: "boite", c: [-80, 2, 10], d: [64, 4, 44], coul: "#8D6E63", dessus: "#EFEBE9" }, { f: "boite", c: [-88, 6, 4], d: [30, 2, 6], coul: "#90A4AE", dessus: "#CFD8DC", ec: [0, 24, 0] }, { f: "boite", c: [-65, 6, 4], d: [16, 4, 7], coul: "#37474F", ec: [0, 24, 0] },
      { f: "cylindre", c: [2, 0, 12], r: 22, h: 10, n: 16, coul: "#455A64" }, { f: "cylindre", c: [2, 10, 12], r: 19, h: 26, n: 18, coul: "#B0BEC5", dessus: "#ECEFF1", ec: [0, 24, 0] }, { f: "boite", c: [2, 32, 42], d: [6, 5, 22], coul: "#37474F", ec: [0, 24, 0] },
      { f: "cylindre", c: [66, 0, 34], r: 13, r2: 18, h: 32, n: 18, coul: "#1E88E5", dessus: "#BBDEFB" },
      { f: "boite", c: [98, 13, -34], d: [42, 26, 30], coul: "#FAFAFA", dessus: "#fff" }, { f: "boite", c: [98, 13, -50], d: [18, 6, 1.5], coul: "#D32F2F", ombre: false }, { f: "boite", c: [98, 13, -50.5], d: [6, 18, 1.5], coul: "#D32F2F", ombre: false });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e ESF r3 — LA PUÉRICULTURE ═══════════ */
  /* Repères : OMS, normes de croissance (poids médian des filles) et fiche alimentation du nourrisson ; CDC, sommeil sûr. */
  function berceau3D() {
    var o = solFin(240, 170, "#EFEBE9", [[0, 0, 74, 44]]), i;
    [[-70, -40], [70, -40], [-70, 40], [70, 40]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], 0, p[1]], r: 2.5, h: 120, n: 8, coul: "#8D6E63" }); });
    o.push({ f: "boite", c: [0, 20, 0], d: [138, 14, 78], coul: "#A1887F", dessus: "#D7CCC8", div: false }, { f: "boite", c: [0, 32, 0], d: [130, 8, 70], coul: "#90CAF9", dessus: "#E3F2FD", div: false });
    o.push({ f: "sphere", c: [-32, 46, 0], r: 10, coul: "#8D5524" }, { f: "sphere", c: [0, 44, 0], r: [24, 8, 12], n: 14, m: 9, coul: "#FFF59D" }, { f: "sphere", c: [28, 41, -6], r: [10, 4, 4], n: 8, m: 6, coul: "#8D5524" }, { f: "sphere", c: [28, 41, 6], r: [10, 4, 4], n: 8, m: 6, coul: "#8D5524" });
    [[[-70, 24, -40], [70, 24, -40], [70, 120, -40], [-70, 120, -40]], [[-70, 24, 40], [70, 24, 40], [70, 120, 40], [-70, 120, 40]], [[-70, 24, -40], [-70, 24, 40], [-70, 120, 40], [-70, 120, -40]], [[70, 24, -40], [70, 24, 40], [70, 120, 40], [70, 120, -40]], [[-70, 120, -40], [70, 120, -40], [70, 120, 40], [-70, 120, 40]]].forEach(function (p) { o.push({ f: "poly", pts: p, coul: "#B3E5FC", op: 0.28, double: true, ombre: false, ec: [0, 48, 0] }); });
    return o;
  }
  function courbe() {
    var D = [[0, 3.2], [1, 4.2], [2, 5.1], [3, 5.8], [6, 7.3]], G = [[0, 3.0], [1, 3.9], [2, 4.8]], X = function (m) { return 80 + m * 70; }, Y = function (p) { return 220 - p * 25; }, s = "", i;
    for (i = 0; i <= 8; i += 2) s += seg(80, Y(i), 510, Y(i), "#ECEFF1", 1.2) + txt(70, Y(i) + 4, i, { s: 11, a: "end", c: K.GRIS });
    for (i = 0; i <= 6; i++) s += txt(X(i), 238, i, { s: 11, c: K.GRIS });
    function l(t, c, d) { return "<polyline points='" + t.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" ") + "' fill='none' stroke='" + c + "' stroke-width='3'" + (d ? " stroke-dasharray='7 5'" : "") + "/>" + t.map(function (p) { return C(X(p[0]), Y(p[1]), 4.5, c); }).join(""); }
    return s + seg(80, 220, 510, 220, K.NUIT, 2) + seg(80, 20, 80, 220, K.NUIT, 2) + l(D, K.BLEU, 1) + l(G, K.ROUGE) + txt(300, 258, "âge en mois", { s: 12, c: K.GRIS }) + txt(92, 18, "poids (kg)", { s: 12, a: "start", c: K.GRIS }) + txt(330, 62, "repère OMS (filles)", { s: 12.5, a: "end", c: K.BLEU }) + txt(246, 128, "Grâce", { s: 13, a: "start", c: K.ROUGE });
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e TM r2 — LE VOCABULAIRE DES ARTS PLASTIQUES ═══════════ */
  /* roue : positions en degrés, sens des aiguilles depuis le haut */
  var ROUE = [["jaune", "#FDD835", 0, 1], ["orange", "#FB8C00", 60, 0], ["rouge", "#E53935", 120, 1], ["violet", "#8E24AA", 180, 0], ["bleu", "#1E5AC8", 240, 1], ["vert", "#43A047", 300, 0]];
  function pt(cx, cy, r, d) { var a = (d - 90) * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function roue2D(cx, cy, r) {
    return ROUE.map(function (q) { var a = pt(cx, cy, r, q[2] - 30), b = pt(cx, cy, r, q[2] + 30), m = pt(cx, cy, r * 0.66, q[2]); return P("M" + cx + " " + cy + " L" + a[0].toFixed(1) + " " + a[1].toFixed(1) + " A" + r + " " + r + " 0 0 1 " + b[0].toFixed(1) + " " + b[1].toFixed(1) + " Z", q[1], "#fff", 3) + txt(m[0].toFixed(1), (m[1] + 5).toFixed(1), q[0], { s: 13, c: q[0] === "jaune" ? K.NUIT : "#fff" }); }).join("");
  }
  function pots3D() {
    var o = [];
    ROUE.forEach(function (q) { var a = q[2] * Math.PI / 180, x = 82 * Math.sin(a), z = 82 * Math.cos(a), h = q[3] ? 50 : 32, e = [x * 0.3, 0, z * 0.3];
      o.push({ f: "cylindre", c: [x, 0, z], r: 25, h: h - 12, n: 24, coul: "#CFD8DC", ec: e }, { f: "cylindre", c: [x, h - 12, z], r: 25, h: 12, n: 24, coul: q[1], dessus: q[1], ec: e }); });
    return o;
  }
  function panneau(x, fond, lettres, decor) { return rect(x, 24, 250, 130, fond, { rx: 4, st: "#5D4037" }) + rect(x + 40, 154, 10, 44, "#5D4037") + rect(x + 200, 154, 10, 44, "#5D4037") + (decor || "") + txt(x + 125, 82, "PROTÉGEONS", { s: 24, c: lettres }) + txt(x + 125, 114, "NOTRE FORÊT", { s: 24, c: lettres }); }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e TM r3 — TRAITS, VALEURS, HACHURES ═══════════ */
  /* hachures : droites d'angle ang (degrés), écartées de pas, tracées là où dans(x, y) est vrai */
  function hach(cx, cy, R, ang, pas, dans, w) {
    var a = ang * Math.PI / 180, ux = Math.cos(a), uy = Math.sin(a), d = "", q, t, on, x, y;
    for (q = -R; q <= R; q += pas) { on = false; for (t = -R; t <= R + 1; t += 1.5) { x = cx + t * ux - q * uy; y = cy + t * uy + q * ux; var k = t <= R && dans(x, y); if (k && !on) d += "M" + x.toFixed(1) + " " + y.toFixed(1); if (!k && on) d += "L" + (x - 1.5 * ux).toFixed(1) + " " + (y - 1.5 * uy).toFixed(1); on = k; } }
    return "<path d='" + d + "' fill='none' stroke='#263238' stroke-width='" + (w || 1.4) + "'/>";
  }
  function dansRect(x, y, l, h) { return function (a, b) { return a >= x && a <= x + l && b >= y && b <= y + h; }; }
  function casV(i, x, y, l) { /* valeurs : 0, 25, 50, 75, 100 % ; trait de 2, écart de 8 ou 4 */
    var s = i === 4 ? rect(x, y, l, l, "#263238") : rect(x, y, l, l, "#fff"), f = dansRect(x, y, l, l), c = [x + l / 2, y + l / 2];
    if (i === 1) s += hach(c[0], c[1], l, 45, 8, f, 2); if (i === 2 || i === 3) s += hach(c[0], c[1], l, 45, 4, f, 2); if (i === 3) s += hach(c[0], c[1], l, -45, 4, f, 2);
    return s + "<rect x='" + x + "' y='" + y + "' width='" + l + "' height='" + l + "' fill='none' stroke='#263238' stroke-width='1.5'/>";
  }
  function ballon(cx, cy, r) {
    function zone(dx, k) { return function (x, y) { return Math.hypot(x - cx, y - cy) < r && Math.hypot(x - cx + dx, y - cy + dx) > k * r; }; }
    return E(cx + r * 0.5, cy + r * 1.02, r * 1.05, r * 0.2, "#90A4AE") + C(cx, cy, r, "#fff", "#263238", 2) + hach(cx, cy, r, 45, 7, zone(r * 0.32, 0.8), 1.4) + hach(cx, cy, r, 45, 7, zone(r * 0.32, 1.02), 1.4).replace("<path", "<path transform='translate(2.5 -2.5)'") + hach(cx, cy, r, -45, 5, zone(r * 0.32, 1.2), 1.4);
  }
  /* (leçon intermédiaire : source privée) */
})();
