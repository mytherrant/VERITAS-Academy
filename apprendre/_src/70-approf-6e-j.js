/* Leçons APPROFONDIES — lot 6a (23/12/2026) : 5e EPS r3, r4 ; 6e EPS r4 ; 6e Latin r3.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : leçons payantes, publiées par tools/build_apprendre_inter.cjs.
   EPS : règles de World Athletics (marche athlétique, saut en longueur, saut en hauteur) ; temps et distances des élèves inventés.
   Latin : formules authentiques seulement (Suétone, lettres de Cicéron, SPQR) ; aucune phrase latine fabriquée. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, rect = A.rect, seg = A.seg, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function perso(x, y, coul, h) { h = h || 1; return "<circle cx='" + x + "' cy='" + (y - 34 * h) + "' r='" + (8 * h) + "' fill='#8D5524'/><rect x='" + (x - 8 * h) + "' y='" + (y - 26 * h) + "' width='" + (16 * h) + "' height='" + (26 * h) + "' rx='4' fill='" + coul + "'/>"; }
  function barres(D, x0, max, larg) { return D.map(function (d, i) { var y = 22 + i * 40; return txt(x0 - 10, y + 19, d[0], { s: 12, a: "end" }) + rect(x0, y, d[1] / max * larg, 28, d[2], { rx: 5 }) + txt(x0 + 8 + d[1] / max * larg, y + 19, d[3], { s: 12, a: "start" }); }).join(""); }
  var AGE = attention("Distances, hauteurs et barèmes des épreuves scolaires varient selon la <strong>catégorie d'âge</strong> : on se réfère au règlement de la compétition.");

  /* ═══════════ 5e EPS r3 — LES ACTIVITÉS DE LOCOMOTION ═══════════ */
  var VIT = [["marche (20 m en 16 s)", 1.25, K.VERT, "1,25 m/s"], ["course longue (1 000 m en 5 min)", 3.33, K.BLEU, "3,33 m/s"], ["sprint (100 m en 15 s)", 6.67, K.ROUGE, "6,67 m/s"]];
  function podium3D() {
    return [sol(420, 200), { f: "cylindre", c: [-120, 0, 0], r: 34, h: 1.25 * 20, n: 16, coul: K.VERT }, { f: "cylindre", c: [0, 0, 0], r: 34, h: 3.33 * 20, n: 16, coul: K.BLEU }, { f: "cylindre", c: [120, 0, 0], r: 34, h: 6.67 * 20, n: 16, coul: K.ROUGE }];
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e EPS r4 — LES APPUIS FONDAMENTAUX : LA MARCHE ═══════════ */
  function pied3D() {
    return [sol(380, 200), { f: "boite", c: [-90, 10, 0], d: [70, 20, 60], coul: K.ROUGE, dessus: "#EF9A9A", ec: [-40, 20, 0] }, { f: "boite", c: [0, 8, 0], d: [110, 16, 70], coul: K.OR, dessus: "#FFE082" },
      { f: "boite", c: [95, 6, 0], d: [60, 12, 76], coul: K.VERT, dessus: "#A5D6A7", ec: [40, 20, 0] }];
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e EPS r4 — MARCHE, COURSE ET SAUT ═══════════ */
  function longueur3D() {
    return [sol(460, 200, "#C5E1A5", "#DCEDC8"), { f: "boite", c: [-120, 1, 0], d: [200, 2, 60], coul: "#E57373", dessus: "#EF9A9A" }, { f: "boite", c: [-15, 3, 0], d: [10, 3, 60], coul: "#FFFFFF", dessus: "#FFFFFF" },
      { f: "boite", c: [110, 2, 0], d: [200, 4, 100], coul: "#FFB74D", dessus: "#FFE0B2" }, { f: "boite", c: [70, 6, 10], d: [6, 6, 6], coul: K.NUIT, dessus: K.NUIT }];
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e LATIN r3 — ALPHABET, PRONONCIATION, POLITESSE ═══════════ */
  var ALPHA = "A B C D E F G H I K L M N O P Q R S T V X Y Z".split(" ");
  function lettres3D() {
    return [sol(360, 200), { f: "cylindre", c: [-90, 0, 0], r: 40, h: 184, n: 18, coul: K.BLEU }, { f: "cylindre", c: [-90, 186, 0], r: 40, h: 24, n: 18, coul: K.ROUGE, ec: [0, 50, 0] },
      { f: "cylindre", c: [90, 0, 0], r: 40, h: 168, n: 18, coul: K.NUIT }, { f: "cylindre", c: [90, 168, 0], r: 40, h: 16, n: 18, coul: K.OR, ec: [0, 30, 0] }];
  }
  /* (leçon intermédiaire : source privée) */
})();
