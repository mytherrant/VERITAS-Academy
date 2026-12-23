/* Leçons APPROFONDIES — lot 6b (23/12/2026) : 5e Latin r2, r3, r4 ; 5e Arts r3.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : leçons payantes, publiées par tools/build_apprendre_inter.cjs.
   Latin : phrases authentiques avec leur référence (César, Horace, Virgile, Cicéron, Tite-Live, Juvénal, Vulgate, Descartes) ;
   toute phrase écrite pour l'exercice porte la mention « phrase d'exercice ». Situations et personnages : inventés. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, rect = A.rect, seg = A.seg, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function bulle(x, y, l, h, c, t, s) { return rect(x, y, l, h, c, { rx: 10 }) + txt(x + l / 2, y + h / 2 + 5, t, { s: s || 13, c: "#fff" }); }
  function barres(D, x0, max, larg) { return D.map(function (d, i) { var y = 22 + i * 40; return txt(x0 - 10, y + 19, d[0], { s: 12, a: "end" }) + rect(x0, y, d[1] / max * larg, 28, d[2], { rx: 5 }) + txt(x0 + 8 + d[1] / max * larg, y + 19, d[3], { s: 12, a: "start" }); }).join(""); }
  var EXO = " <small>(phrase d'exercice)</small>";

  /* ═══════════ 5e LATIN r2 — ESSE ET SES COMPOSÉS (INFECTUM) ═══════════ */
  var ESSE = [["1re sg.", "sum", "eram", "ero"], ["2e sg.", "es", "eras", "eris"], ["3e sg.", "est", "erat", "erit"], ["1re pl.", "sumus", "eramus", "erimus"], ["2e pl.", "estis", "eratis", "eritis"], ["3e pl.", "sunt", "erant", "erunt"]];
  function temps3D() {
    var o = [sol(420, 220)];
    [[K.BLEU, -120], [K.VERT, 0], [K.OR, 120]].forEach(function (t, j) { for (var i = 0; i < 6; i++) o.push({ f: "boite", c: [t[1], 10 + i * 22, 0], d: [90, 18, 60], coul: t[0], dessus: "#ECEFF1", ec: [0, i * 6, j * 20 - 20] }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e LATIN r3 — LES DIVINITÉS ROMAINES ═══════════ */
  var DIEUX = [["Jupiter", "roi des dieux, ciel", "foudre, aigle", "Zeus"], ["Junon", "mariage, épouse de Jupiter", "paon", "Héra"], ["Neptune", "mer", "trident", "Poséidon"], ["Mars", "guerre", "lance, casque", "Arès"], ["Vénus", "amour, beauté", "colombe", "Aphrodite"], ["Minerve", "sagesse, artisans", "chouette", "Athéna"], ["Mercure", "messager, commerce", "caducée, sandales ailées", "Hermès"], ["Vulcain", "feu, forge", "marteau", "Héphaïstos"], ["Cérès", "moissons", "épis de blé", "Déméter"], ["Vesta", "foyer", "feu sacré", "Hestia"]];
  var PLANETES = [["Mercure", 1, K.GRIS], ["Vénus", 1, K.OR], ["Terre", 0, K.BLEU], ["Mars", 1, K.ROUGE], ["Jupiter", 1, K.ORANGE], ["Saturne", 1, K.OR], ["Uranus", 0, K.VERT], ["Neptune", 1, K.BLEU]];
  function systeme3D() {
    var o = [sol(480, 160, "#263238", "#37474F"), { f: "sphere", c: [-215, 22, 0], r: 22, n: 14, coul: "#FFC107" }];
    PLANETES.forEach(function (p, i) { o.push({ f: "sphere", c: [-160 + i * 50, 14, 0], r: i === 4 || i === 5 ? 15 : 9, n: 12, coul: p[2] }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e LATIN r4 — LES CAS ET LES FONCTIONS ═══════════ */
  var CAS = [["nominatif", "sujet, attribut", "rosa", K.NUIT], ["vocatif", "apostrophe", "rosa", K.VIOLET], ["accusatif", "COD", "rosam", K.ROUGE], ["génitif", "complément du nom", "rosae", K.VERT], ["datif", "complément d'attribution", "rosae", K.OR], ["ablatif", "compléments circonstanciels", "rosā", K.BLEU]];
  function cas3D() {
    var o = [sol(460, 180)];
    CAS.forEach(function (c, i) { o.push({ f: "boite", c: [-175 + i * 70, 20, 0], d: [56, 40, 56], coul: c[3], dessus: "#ECEFF1", ec: [0, 0, (i % 2 ? 1 : -1) * 30] }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e ARTS r3 — LES ARTS SCÉNIQUES ═══════════ */
  var ZONES = [["lointain cour", "lointain centre", "lointain jardin"], ["milieu cour", "centre", "milieu jardin"], ["face cour", "face centre", "face jardin"]];
  function scene3D() {
    var o = [sol(440, 260, "#5D4037", "#6D4C41"), { f: "boite", c: [0, 6, 0], d: [300, 12, 200], coul: "#8D6E63", dessus: "#BCAAA4" }, { f: "boite", c: [0, 50, 96], d: [300, 80, 8], coul: K.ROUGE, dessus: "#EF9A9A" },
      { f: "boite", c: [-160, 45, 70], d: [24, 90, 40], coul: "#B71C1C", dessus: "#EF9A9A", ec: [-30, 0, 0] }, { f: "boite", c: [160, 45, 70], d: [24, 90, 40], coul: "#B71C1C", dessus: "#EF9A9A", ec: [30, 0, 0] }];
    for (var i = 0; i < 3; i++) o.push({ f: "cylindre", c: [-90 + i * 90, 12, -40], r: 10, h: 40, n: 10, coul: [K.BLEU, K.VERT, K.OR][i] });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
