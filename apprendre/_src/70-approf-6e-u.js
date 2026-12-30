/* Leçons APPROFONDIES — lot 9c (24/12/2026) : 4e Latin r1, r2, r3 ; 4e Grec r1.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : leçons payantes, publiées par tools/build_apprendre_inter.cjs.
   Latin : phrases authentiques avec leur référence (Virgile, Ovide, Vulgate, Plaute, César, Suétone, Juvénal, Horace) ;
   toute phrase écrite pour l'exercice porte la mention « phrase d'exercice ». Grec : Hérodote, Histoires, V, 58.
   Situations et personnages : inventés. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, rect = A.rect, seg = A.seg, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function bulle(x, y, l, h, c, t, s) { return rect(x, y, l, h, c, { rx: 10 }) + txt(x + l / 2, y + h / 2 + 5, t, { s: s || 13, c: "#fff" }); }
  function tableauNoir(l1, l2, ref) {
    return rect(0, 0, 640, 200, "#F5F7FB") + rect(50, 24, 540, 110, "#263238", { rx: 8 }) + txt(320, 70, l1, { s: 20, c: "#fff" }) + (l2 ? txt(320, 108, l2, { s: 20, c: "#fff" }) : "") +
      txt(320, 160, ref, { s: 13, c: K.NUIT });
  }
  /* tours de blocs empilés : chaque tour = [x, couleurs des blocs de bas en haut], écartement vertical à l'éclaté */
  function tours(T, haut, larg) {
    var o = [sol(80 + T.length * (larg + 30), 150, "#ECEFF1", "#F5F5F5")];
    T.forEach(function (t) { t[1].forEach(function (c, j) { o.push({ f: "boite", c: [t[0], haut / 2 + j * haut, 0], d: [larg, haut - 4, 60], coul: c, dessus: c, ec: [0, j * 14, 0], div: false }); }); });
    return o;
  }
  var GR = function (s) { return "<span lang='grc'>" + s + "</span>"; };

  /* ═══════════ 4e LATIN r1 — L'INFECTUM DE L'INDICATIF ═══════════ */
  var CONJ = [["1re : amare", "ama-", "amabam", "amabo"], ["2e : monere", "mone-", "monebam", "monebo"], ["3e : legere", "leg-", "legebam", "legam"], ["4e : audire", "audi-", "audiebam", "audiam"]];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e LATIN r2 — LES 1re, 2e ET 3e DÉCLINAISONS ═══════════ */
  var DECL = [["Nom.", "rosa / rosae", "dominus / domini", "rex / reges"], ["Voc.", "rosa / rosae", "domine / domini", "rex / reges"], ["Acc.", "rosam / rosas", "dominum / dominos", "regem / reges"], ["Gén.", "rosae / rosarum", "domini / dominorum", "regis / regum"], ["Dat.", "rosae / rosis", "domino / dominis", "regi / regibus"], ["Abl.", "rosa / rosis", "domino / dominis", "rege / regibus"]];
  var CAS = ["#1565C0", "#6A1B9A", "#C62828", "#2E7D32", "#EF6C00", "#546E7A"];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e LATIN r3 — LES ADJECTIFS DE LA 1re CLASSE ═══════════ */
  var BONUS = [["Nom.", "bonus", "bona", "bonum"], ["Voc.", "bone", "bona", "bonum"], ["Acc.", "bonum", "bonam", "bonum"], ["Gén.", "boni", "bonae", "boni"], ["Dat.", "bono", "bonae", "bono"], ["Abl.", "bono", "bona", "bono"]];
  function accord3D() {
    return [sol(400, 200, "#ECEFF1", "#F5F5F5"), { f: "boite", c: [-120, 40, 0], d: [100, 80, 70], coul: K.BLEU, dessus: "#64B5F6", ec: [-30, 0, 0], div: false },
      { f: "boite", c: [120, 40, 0], d: [100, 80, 70], coul: K.VERT, dessus: "#81C784", ec: [30, 0, 0], div: false },
      { f: "cylindre", c: [-70, 66, 0], r: 6, h: 140, n: 10, axe: "x", coul: K.OR },
      { f: "cylindre", c: [-70, 40, 0], r: 6, h: 140, n: 10, axe: "x", coul: K.ROUGE },
      { f: "cylindre", c: [-70, 14, 0], r: 6, h: 140, n: 10, axe: "x", coul: K.VIOLET }];
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e GREC r1 — ORIGINE DE L'ALPHABET GREC ═══════════ */
  var ALPH = [["phénicien", 22, "#8D6E63", "22 lettres"], ["grec", 24, K.BLEU, "24 lettres"], ["latin (classique)", 23, K.ROUGE, "23 lettres"], ["français", 26, K.VERT, "26 lettres"], ["russe (cyrillique)", 33, K.VIOLET, "33 lettres"]];
  function alphabets3D() {
    var o = [sol(460, 160, "#ECEFF1", "#F5F5F5")];
    ALPH.forEach(function (a, i) { o.push({ f: "boite", c: [-180 + i * 90, a[1] * 2.5, 0], d: [56, a[1] * 5, 56], coul: a[2], dessus: a[2], ec: [0, 0, i % 2 ? 40 : -40] }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
