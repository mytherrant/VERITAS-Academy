/* Leçons APPROFONDIES — lot 5a (23/12/2026) : 5e Orientation r3, r7 ; 6e Langues nationales r2 ; 5e EPS r2.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : leçons payantes, publiées par tools/build_apprendre_inter.cjs.
   Établissements, effectifs, règlement et sondages : situations inventées pour l'exemple. Aucune phrase en langue nationale. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function perso(x, y, coul, h) { h = h || 1; return "<circle cx='" + x + "' cy='" + (y - 34 * h) + "' r='" + (8 * h) + "' fill='#8D5524'/><rect x='" + (x - 8 * h) + "' y='" + (y - 26 * h) + "' width='" + (16 * h) + "' height='" + (26 * h) + "' rx='4' fill='" + coul + "'/>"; }
  function barres(D, x0, max, larg) { return D.map(function (d, i) { var y = 26 + i * 38; return txt(x0 - 10, y + 18, d[0], { s: 12, a: "end" }) + rect(x0, y, d[1] / max * larg, 26, d[2], { rx: 5 }) + txt(x0 + 6 + d[1] / max * larg, y + 18, d[3] || String(d[1]), { s: 12, a: "start" }); }).join(""); }

  /* ═══════════ 5e ORIENTATION r3 — LA STRUCTURE DE L'ÉTABLISSEMENT ═══════════ */
  function organigramme3D() {
    var o = [sol(440, 240)];
    o.push({ f: "boite", c: [0, 75, 40], d: [90, 30, 40], coul: K.NUIT, dessus: "#5C6BC0", ec: [0, 30, 0] });
    [[-150, K.BLEU], [-50, K.ROUGE], [50, K.OR], [150, K.VERT]].forEach(function (p) { o.push({ f: "boite", c: [p[0], 35, -20], d: [80, 26, 36], coul: p[1], dessus: "#ECEFF1", ec: [p[0] * 0.2, 12, 0] }); o.push({ f: "cylindre", c: [p[0] * 0.5, 50, 10], r: 2, h: 22, n: 6, coul: "#90A4AE" }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e ORIENTATION r7 — LE RÈGLEMENT INTÉRIEUR ═══════════ */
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
  function piste3D() {
    var o = [sol(460, 260, "#8BC34A", "#AED581")], i;
    for (i = -5; i <= 5; i++) { o.push({ f: "boite", c: [i * 20, 1, -92], d: [20, 2, 36], coul: "#E57373", dessus: "#EF9A9A" }, { f: "boite", c: [i * 20, 1, 92], d: [20, 2, 36], coul: "#E57373", dessus: "#EF9A9A" }); }
    for (i = 1; i < 16; i++) { var a = -Math.PI / 2 + i * Math.PI / 16; [-1, 1].forEach(function (s) { o.push({ f: "boite", c: [s * (110 + Math.cos(a) * 92), 1, Math.sin(a) * 92], d: [24, 2, 24], coul: "#E57373", dessus: "#EF9A9A" }); }); }
    o.push({ f: "boite", c: [60, 3, 92], d: [4, 3, 36], coul: "#FFFFFF", dessus: "#FFFFFF" }, { f: "boite", c: [-40, 3, -92], d: [30, 3, 36], coul: "#FFF176", dessus: "#FFF59D" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
