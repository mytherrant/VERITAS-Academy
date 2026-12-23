/* Leçons APPROFONDIES — lot 7a (23/12/2026) : 5e ESF r1, r2, r4 ; 6e ESF r1.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : publiée par tools/build_apprendre_inter.cjs.
   Repères de santé : StatPearls NBK470297 (utérus), PubMed 35527220 (cycles 21-45 j, 3-7 j, consultation), CDC (hygiène), Cleveland Clinic (4-6 h), Manuels MSD (puberté).
   Situations, personnages, prix et budgets : inventés. */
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

  /* ═══════════ 5e ESF r1 — LES BESOINS DE LA FAMILLE ═══════════ */
  var BUDGET = [["nourriture et eau", 60000, K.VERT, "60 000 F (40 %)"], ["loyer", 30000, K.BLEU, "30 000 F (20 %)"], ["école et transport", 24000, K.VIOLET, "24 000 F (16 %)"], ["santé et hygiène", 9000, K.ROUGE, "9 000 F (6 %)"], ["électricité", 9000, K.OR, "9 000 F (6 %)"], ["loisirs", 3000, K.ORANGE, "3 000 F (2 %)"], ["épargne", 15000, K.NUIT, "15 000 F (10 %)"]];
  function besoins3D() {
    var N = [[130, "physiologiques", "#17784D", "#66BB6A"], [104, "sécurité", "#1E499B", "#64B5F6"], [78, "éducation", "#7B3F99", "#BA68C8"], [52, "sociaux", "#D4A017", "#FFE082"], [26, "loisirs", "#C2540A", "#FFB74D"]];
    var o = solFin(360, 220, "#CFD8DC", [[0, 0, 65, 65]]);
    N.forEach(function (n, i) { o.push({ f: "boite", c: [0, 13 + i * 26, 0], d: [n[0], 26, n[0]], coul: n[2], dessus: n[3], ec: [0, i * 8, 0] }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e ESF r1 — NOTIONS SUR L'ESF ═══════════ */
  var TACHES = [["cuisine et repas", 16, K.VERT, "16 h (40 %)"], ["soins au bébé et à la grand-mère", 10, K.ROUGE, "10 h (25 %)"], ["ménage et décoration", 6, K.BLEU, "6 h (15 %)"], ["lessive et couture", 4, K.VIOLET, "4 h (10 %)"], ["hygiène et santé", 2, K.OR, "2 h (5 %)"], ["budget et achats", 2, K.ORANGE, "2 h (5 %)"]];
  function maison3D() {
    var o = solFin(420, 240, "#C5E1A5", [[0, 0, 105, 30]]), D = [["#43A047", -70, 30], ["#1E499B", 0, 30], ["#C2540A", 70, 30], ["#C62828", -70, 90], ["#7B3F99", 0, 90], ["#D4A017", 70, 90]];
    D.forEach(function (d) { o.push({ f: "boite", c: [d[1], d[2], 0], d: [66, 56, 60], coul: d[0], dessus: "#ECEFF1", ec: [d[1] * 0.55, d[2] > 60 ? 12 : 0, 0] }); });
    o.push({ f: "poly", pts: [[-116, 120, -40], [116, 120, -40], [92, 156, 0], [-92, 156, 0]], coul: "#A1887F", ec: [0, 24, 0] }, { f: "poly", pts: [[-116, 120, 40], [-92, 156, 0], [92, 156, 0], [116, 120, 40]], coul: "#8D6E63", ec: [0, 24, 0] },
      { f: "poly", pts: [[-116, 120, -40], [-92, 156, 0], [-116, 120, 40]], coul: "#BCAAA4", ec: [0, 24, 0] }, { f: "poly", pts: [[116, 120, -40], [116, 120, 40], [92, 156, 0]], coul: "#BCAAA4", ec: [0, 24, 0] });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e ESF r2 — L'ANATOMIE DE L'APPAREIL GÉNITAL FÉMININ ═══════════ */
  /* Schéma de face, commun à deux planches ; n = true ajoute les numéros. */
  function schemaF(n) {
    var trompe = "M374 98 Q430 66 486 84 Q520 94 522 116", rose = "#F8BBD0", bord = "#AD1457", s = "";
    [0, 1].forEach(function (g) {
      s += "<g" + (g ? " transform='translate(640 0) scale(-1 1)'" : "") + ">" + P(trompe, "none", bord, 15) + P(trompe, "none", rose, 11) + P(trompe, "none", bord, 2.5) +
        P("M512 112 L502 130 M519 114 L514 134 M526 114 L528 133 M532 111 L541 128", "none", bord, 4) + E(476, 138, 25, 15, "#FFE0B2", "#C2540A", 2, -12) + C(466, 138, 4, "#FFB74D") + C(480, 142, 5, "#FFB74D") + C(488, 132, 3.5, "#FFB74D") + "</g>";
    });
    s += P("M298 210 L292 284 L348 284 L342 210 Z", "#FCE4EC", bord) + P("M258 92 Q320 60 382 92 Q388 142 344 188 L342 216 L298 216 L296 188 Q252 142 258 92 Z", rose, bord) + P("M284 104 Q320 94 356 104 Q346 142 324 180 L323 216 L317 216 L316 180 Q294 142 284 104 Z", "#C2185B", "none");
    if (n) s += [[476, 138, 1], [430, 80, 2], [320, 126, 3], [320, 201, 4], [320, 256, 5]].map(function (q) { return num(q[0], q[1], q[2]); }).join("");
    return s;
  }
  function appareil3D() {
    var o = [], i;
    o.push({ f: "sphere", c: [0, 92, 0], r: [46, 40, 26], n: 20, m: 12, coul: "#EC407A" }, { f: "cylindre", c: [0, 38, 0], r: 15, r2: 24, h: 26, n: 16, coul: "#D81B60" }, { f: "cylindre", c: [0, -26, 0], r: 18, h: 60, n: 16, coul: "#F8BBD0", ec: [0, -30, 0] });
    [-1, 1].forEach(function (s) {
      for (i = 0; i < 9; i++) o.push({ f: "sphere", c: [s * (46 + i * 11), 112 + 14 * Math.sin(i / 8 * Math.PI) - (i > 6 ? (i - 6) * 7 : 0), 0], r: i > 6 ? 8 + (i - 6) * 1.5 : 7, coul: "#F06292", ombre: false, ec: [s * 24, 14, 0] });
      o.push({ f: "sphere", c: [s * 112, 74, 0], r: [21, 13, 13], n: 14, m: 9, coul: "#FFB74D", ec: [s * 50, -14, 0] });
    });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e ESF r4 — HYGIÈNE ET CYCLES ═══════════ */
  function trousse3D() {
    var o = solFin(420, 240, "#CFD8DC"), i;
    o.push({ f: "boite", c: [0, 8, 0], d: [180, 12, 110], coul: K.VIOLET, dessus: "#E1BEE7", div: false });
    [-1, 1].forEach(function (s) { o.push({ f: "boite", c: [s * 92, 17, 0], d: [5, 30, 110], coul: K.VIOLET, dessus: "#CE93D8", ec: [s * 24, 0, 0] }, { f: "boite", c: [0, 17, s * 57], d: [189, 30, 5], coul: "#8E24AA", dessus: "#CE93D8", div: false, ec: [0, 0, s * 24] }); });
    for (i = 0; i < 2; i++) o.push({ f: "boite", c: [-55, 21 + i * 12, 0], d: [52, 10, 80], coul: "#F8BBD0", dessus: "#FCE4EC", ec: [-14, 26 + i * 12, -10] });
    o.push({ f: "boite", c: [6, 24, 0], d: [48, 18, 60], coul: "#90CAF9", dessus: "#BBDEFB", ec: [0, 34, 0] }, { f: "boite", c: [60, 22, -18], d: [38, 16, 28], coul: "#81C784", dessus: "#A5D6A7", ec: [14, 26, -14] }, { f: "boite", c: [60, 18, 24], d: [40, 6, 40], coul: "#FFE082", dessus: "#FFF8E1", ec: [14, 34, 14] });
    return o;
  }
  function calendrier() {
    var s = "", J = ["L", "M", "M", "J", "V", "S", "D"], i;
    /* mois de 31 jours commençant un lundi ; règles du 3 au 7 ; prochaines attendues le 31 (3 + 28) */
    for (i = 0; i < 7; i++) s += txt(66 + i * 52, 22, J[i], { s: 12, c: K.GRIS });
    for (i = 1; i <= 31; i++) { var x = 42 + ((i - 1) % 7) * 52, y = 30 + Math.floor((i - 1) / 7) * 36, r = i >= 3 && i <= 7, f = i === 31; s += rect(x, y, 48, 32, r ? K.ROUGE : f ? K.OR : "#ECEFF1", { rx: 5 }) + txt(x + 24, y + 21, i, { s: 13, c: r || f ? "#fff" : K.NUIT }); }
    return s + rect(430, 40, 18, 18, K.ROUGE, { rx: 3 }) + txt(456, 54, "règles : 5 jours", { s: 12.5, a: "start" }) + rect(430, 72, 18, 18, K.OR, { rx: 3 }) + txt(456, 86, "prochaines règles", { s: 12.5, a: "start" }) + txt(430, 126, "du 3 au 31 :", { s: 12.5, a: "start" }) + txt(430, 146, "31 − 3 = 28 jours", { s: 14, a: "start", c: K.BLEU }) + txt(430, 176, "Un cycle va d'un 1er jour", { s: 12, a: "start" }) + txt(430, 193, "au 1er jour suivant.", { s: 12, a: "start" });
  }
  /* (leçon intermédiaire : source privée) */
})();
