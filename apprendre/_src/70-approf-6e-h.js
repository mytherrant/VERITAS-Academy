/* Leçons APPROFONDIES — lot 5a (23/12/2026) : 5e Orientation r3, r7 ; 6e Langues nationales r2 ; 5e EPS r2.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : leçons payantes, publiées par tools/build_apprendre_inter.cjs.
   Établissements, effectifs, règlement et sondages : situations inventées pour l'exemple. Aucune phrase en langue nationale. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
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
  function perso(x, y, coul, h) { h = h || 1; return "<circle cx='" + x + "' cy='" + (y - 34 * h) + "' r='" + (8 * h) + "' fill='#8D5524'/><rect x='" + (x - 8 * h) + "' y='" + (y - 26 * h) + "' width='" + (16 * h) + "' height='" + (26 * h) + "' rx='4' fill='" + coul + "'/>"; }
  function barres(D, x0, max, larg) { return D.map(function (d, i) { var y = 26 + i * 38; return txt(x0 - 10, y + 18, d[0], { s: 12, a: "end" }) + rect(x0, y, d[1] / max * larg, 26, d[2], { rx: 5 }) + txt(x0 + 6 + d[1] / max * larg, y + 18, d[3] || String(d[1]), { s: 12, a: "start" }); }).join(""); }

  /* ═══════════ 5e ORIENTATION r3 — LA STRUCTURE DE L'ÉTABLISSEMENT ═══════════ */
  function organigramme3D() {
    var o = solFin(440, 240, "#CFD8DC");
    o.push({ f: "boite", c: [0, 75, 40], d: [90, 30, 40], coul: K.NUIT, dessus: "#5C6BC0", ec: [0, 30, 0] });
    [[-150, K.BLEU], [-50, K.ROUGE], [50, K.OR], [150, K.VERT]].forEach(function (p) { o.push({ f: "boite", c: [p[0], 35, -20], d: [80, 26, 36], coul: p[1], dessus: "#ECEFF1", ec: [p[0] * 0.2, 12, 0] }); o.push({ f: "cylindre", c: [p[0] * 0.5, 50, 10], r: 2, h: 22, n: 6, coul: "#90A4AE" }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e ORIENTATION r7 — LE RÈGLEMENT INTÉRIEUR ═══════════ */
  var ICONES = [
    "<circle r='27' fill='#fff' stroke='#C62828' stroke-width='4'/>" + [0, 90, 180, 270].map(function (a) { return "<path d='M0 -23 V-19' stroke='#001136' stroke-width='2.5' transform='rotate(" + a + ")'/>"; }).join("") + "<path d='M0 0 V-13' stroke='#001136' stroke-width='4' stroke-linecap='round' transform='rotate(227.5)'/><path d='M0 0 V-19' stroke='#C62828' stroke-width='3' stroke-linecap='round' transform='rotate(210)'/><circle r='3' fill='#001136'/>",
    "<path d='M-21 8 V0 A21 21 0 0 1 21 0 V8' fill='none' stroke='#001136' stroke-width='4'/><rect x='-27' y='4' width='12' height='22' rx='5' fill='#D4A017'/><rect x='15' y='4' width='12' height='22' rx='5' fill='#D4A017'/>",
    "<path d='M-10 -27 L-28 -15 L-22 -2 L-15 -6 L-15 17 L-6 13 L0 26 L8 14 L15 20 L15 -6 L22 -2 L28 -15 L10 -27 L0 -17 Z' fill='#BBDEFB' stroke='#1E499B' stroke-width='2' stroke-linejoin='round'/><path d='M0 -17 V22' stroke='#1E499B' stroke-width='1.5'/><circle cx='4' cy='-8' r='1.6' fill='#1E499B'/><circle cx='4' cy='4' r='1.6' fill='#1E499B'/>",
    "<path d='M-28 -22 H28 V10 H-6 L-18 24 L-16 10 H-28 Z' fill='#FFE0B2' stroke='#C2540A' stroke-width='2.5' stroke-linejoin='round'/><text y='1' text-anchor='middle' font-size='20' font-weight='800' fill='#C2540A'>! ! !</text>"
  ];
  function balance3D() {
    return [sol(400, 200), { f: "cylindre", c: [0, 0, 0], r: 8, h: 110, n: 10, coul: "#6D4C41" }, { f: "boite", c: [0, 112, 0], d: [300, 8, 14], coul: "#8D6E63", dessus: "#A1887F" },
      { f: "cylindre", c: [-130, 70, 0], r: 46, r2: 46, h: 6, n: 18, coul: K.BLEU }, { f: "cylindre", c: [130, 70, 0], r: 46, r2: 46, h: 6, n: 18, coul: K.VERT },
      { f: "boite", c: [-130, 86, 0], d: [40, 26, 30], coul: "#90CAF9", dessus: "#E3F2FD" }, { f: "boite", c: [130, 86, 0], d: [40, 26, 30], coul: "#A5D6A7", dessus: "#E8F5E9" }];
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e LANGUES NATIONALES r2 — LA SITUATION GÉOGRAPHIQUE DE QUELQUES LANGUES ═══════════ */
  var VILLES = [["Douala", "Littoral", "duala, basaá", K.BLEU, -150, 40], ["Bafoussam", "Ouest", "ghomálá', fe'efe'e", K.VERT, -60, -30], ["Ngaoundéré", "Adamaoua", "fulfulde, mbum", K.OR, 50, 10], ["Maroua", "Extrême-Nord", "fulfulde, mafa, tupuri", K.ORANGE, 150, -60]];
  function carte3D() {
    var o = [sol(440, 280, "#C5E1A5", "#DCEDC8")];
    VILLES.forEach(function (v, i) { o.push({ f: "cylindre", c: [v[4], 0, v[5]], r: 16, h: 18 + i * 8, n: 12, coul: v[3] }); });
    return o;
  }
  var SONDAGE = [["langue de l'Ouest", 14, K.VERT], ["langue du Centre-Sud", 10, K.BLEU], ["langue du Littoral", 6, K.VIOLET], ["langue du Nord", 4, K.OR], ["aucune", 6, K.GRIS]];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e EPS r2 — LA PISTE D'ATHLÉTISME : MARQUAGE ET SIGNALISATIONS ═══════════ */
  /* Piste : cellules exactes entre deux anneaux (pelouse, piste, dégagement), sans superposition. */
  function piste3D() {
    var o = [], N = [], i, X = [110, 85, 62, 58, 30, 0, -25, -55, -85, -110];
    function deg(cx, a0) { for (i = 0; i <= 12; i++) { var a = (a0 + i * 15) * Math.PI / 180; N.push({ cx: cx, a: a }); } }
    deg(110, -90);                                                    /* virage droit, de z < 0 à z > 0 */
    X.slice(1, -1).forEach(function (x) { N.push({ cx: x, a: Math.PI / 2 }); });      /* ligne droite z > 0 */
    deg(-110, 90);                                                    /* virage gauche */
    X.slice(1, -1).reverse().forEach(function (x) { N.push({ cx: x, a: -Math.PI / 2 }); });  /* ligne droite z < 0 */
    function pt(n, r) { return [n.cx + r * Math.cos(n.a), 0, r * Math.sin(n.a)]; }
    N.forEach(function (n, k) {
      var m = N[(k + 1) % N.length]; if (n.cx === m.cx && Math.abs(n.a - m.a) < 1e-9) return;
      var h = Math.abs(Math.sin(n.a) - 1) < 1e-9 && Math.abs(Math.sin(m.a) - 1) < 1e-9, b = Math.abs(Math.sin(n.a) + 1) < 1e-9 && Math.abs(Math.sin(m.a) + 1) < 1e-9;
      var arr = h && n.cx === 62, zone = b && n.cx === -55;
      [[0, 37, "#AED581"], [37, 74, "#9CCC65"], [74, 110, arr ? "#FFFFFF" : zone ? "#FDD835" : "#E57373"], [110, 134, "#AED581"]].forEach(function (c) {
        var P = [pt(n, c[0]), pt(n, c[1]), pt(m, c[1]), pt(m, c[0])]; if (c[0] === 0 && n.cx === m.cx) P = [pt(n, 0), pt(n, c[1]), pt(m, c[1])];
        o.push({ f: "poly", pts: P, coul: c[2] });
      });
    });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
