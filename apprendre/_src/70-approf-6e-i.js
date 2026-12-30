/* Leçons APPROFONDIES — lot 5b (23/12/2026) : 5e Langues nationales r1, r2, r3.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : leçons payantes, publiées par tools/build_apprendre_inter.cjs.
   Toutes les formes en basaá sont recopiées de L. M. Hyman, « Basaá (A.43) », dans D. Nurse et G. Philippson (dir.),
   The Bantu Languages, Londres, Routledge, 2003, p. 257-282 (tableaux 1 à 7 et § 3.7). Aucune forme inventée ;
   seule la notation du préfixe change : le signe ≠ de Hyman est rendu par un tiret. Personnages et situations : inventés. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  var SOURCE = "<p class='source'><small>Exemples en basaá d'après L. M. Hyman, <em>Basaá (A.43)</em>, 2003 (dans <em>The Bantu Languages</em>, Routledge, p. 257-282). Les accents notent les tons ; le tiret sépare le préfixe de la base.</small></p>";
  function sol(l, p) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: "#CFD8DC", dessus: "#ECEFF1" }; }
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

  /* ═══════════ 5e LN r1 — LE SYNTAGME NOMINAL COMPLEXE ═══════════ */
  var SN = [["dínuní", "nom noyau", "oiseaux", K.NUIT], ["cêm", "possessif", "à moi", K.VIOLET], ["dihíndí", "adjectif", "noirs", K.VERT], ["dítân", "numéral", "cinq", K.OR], ["tíní", "démonstratif", "ces", K.ROUGE]];
  function train3D() {
    var o = [sol(480, 160)];
    SN.forEach(function (w, i) { o.push({ f: "boite", c: [-190 + i * 95, 22 + (i ? 0 : 8), 0], d: [80, i ? 44 : 60, 60], coul: w[3], dessus: "#ECEFF1", ec: [0, 0, i ? 30 + i * 6 : 0] }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e LN r2 — LA BASE ET LES AFFIXES NOMINAUX ═══════════ */
  var PAIRES = [["li-pa", "ma-pa", "forêt", "5/6"], ["hi-nuní", "di-nuní", "oiseau", "19/13"], ["tɔ́ŋ", "bi-tɔ́ŋ", "corne", "7/8"], ["m-pék", "mi-m-pék", "sac", "3/4"], ["j-ǐs", "m-ǐs", "œil", "5/6"], ["y-ɔ̌m", "gw-ɔ̌m", "chose", "7/8"]];
  function mot3D() {
    return solFin(420, 300, "#CFD8DC", [[-70, 0, 45, 35], [50, 0, 75, 35], [-70, -110, 45, 20]]).concat([{ f: "boite", c: [-70, 27, 0], d: [90, 50, 70], coul: K.OR, dessus: "#FFE082", ec: [-60, 0, 0] }, { f: "boite", c: [50, 27, 0], d: [150, 50, 70], coul: K.BLEU, dessus: "#90CAF9" },
      { f: "boite", c: [-70, 27, -110], d: [90, 50, 40], coul: K.ROUGE, dessus: "#EF9A9A", ec: [-60, 0, -20] }]);
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e LN r3 — LE SINGULIER ET LE PLURIEL DES NOMS ═══════════ */
  var GENRES = [["1/2", 7, "m-ut / ɓ-ot (personne)", K.NUIT], ["3/4", 6, "m-pék / mi-m-pék (sac)", K.BLEU], ["3a/6", 6, "koo / ma-koo (jambe)", K.VIOLET], ["5/6", 7, "li-pa / ma-pa (forêt)", K.VERT], ["7/8", 6, "tɔ́ŋ / bi-tɔ́ŋ (corne)", K.OR], ["9/10", 8, "tók / tók (cuillère)", K.ROUGE], ["9/6", 6, "n-dáp / ma-n-dáp (maison)", K.ORANGE], ["19/13", 8, "hi-sí / di-sí (terre)", K.GRIS]];
  function genres3D() {
    var o = [sol(480, 160)];
    GENRES.forEach(function (g, i) { o.push({ f: "cylindre", c: [-196 + i * 56, 0, 0], r: 18, h: g[1] * 14, n: 14, coul: g[3] }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
