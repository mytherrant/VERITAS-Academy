/* Leçons APPROFONDIES — lot 2a (22/12/2026) : 6e Anglais r1, r2, r3 ; 5e Anglais r1.
   Rédigées en anglais, comme les versions courtes qu'elles remplacent (65-inter-6e.js / 66-inter-5e-a.js).
   Corpus : dialogues et notes inventés, annotés. Outils : 70-approf-00-outils.js. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode, F = A.F, tableau = A.tableau;
  function watch(h) { return "<div class='attention'><b>Watch out</b>" + h + "</div>"; }
  function tip(h) { return "<div class='astuce'><b>Memory tip</b>" + h + "</div>"; }
  function V(m, c) { return "<tspan fill='" + c + "' font-weight='800' text-decoration='underline'>" + m + "</tspan>"; }
  /* un élève en 3D : corps (cylindre) + tête (sphère) */
  function eleve(x, z, coul, taille) { var t = taille || 1; return [{ f: "cylindre", c: [x, 0, z], r: 13 * t, r2: 9 * t, h: 46 * t, n: 12, coul: coul }, { f: "sphere", c: [x, 58 * t, z], r: 12 * t, coul: "#6D4C41" }]; }
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#BCAAA4", dessus: c2 || "#D7CCC8" }; }
  function dialogue(lignes) {
    var s = rect(0, 0, 640, 200, "#F5F7FB");
    lignes.forEach(function (l, i) { var g = i % 2 === 0, y = 16 + i * 36; s += rect(g ? 20 : 220, y, 400, 30, g ? "#E3F2FD" : "#FFF8E1", { rx: 14, st: g ? "#90CAF9" : "#FFE082" }) + txt(g ? 34 : 234, y + 20, l, { s: 12, a: "start", w: 500 }); });
    return s;
  }

  /* ═══════════ 6e ANGLAIS r1 — INTRODUCING YOURSELF AND OTHERS ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e ANGLAIS r2 — PERSONAL AND POSSESSIVE PRONOUNS ═══════════ */
  function boite3D() {
    return [sol(420, 240, "#CFD8DC", "#ECEFF1"),
      { f: "boite", c: [0, 30, 0], d: [200, 60, 120], coul: "#A1887F", dessus: "#BCAAA4" },
      { f: "boite", c: [-60, 80, 0], d: [70, 50, 26], coul: K.BLEU, dessus: "#5C7FC4", ec: [-110, 60, 0] },
      { f: "cylindre", c: [10, 64, -20], r: 18, h: 22, n: 14, coul: K.ROUGE, dessus: "#E57373", ec: [0, 90, -40] },
      { f: "boite", c: [60, 70, 20], d: [90, 6, 16], coul: "#FFB300", dessus: "#FFCA28", ec: [130, 50, 40] },
      { f: "boite", c: [20, 72, 30], d: [36, 20, 28], coul: K.VERT, dessus: "#66BB6A", ec: [40, 70, 110] }];
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e ANGLAIS r3 — MAKING NEW ACQUAINTANCES ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e ANGLAIS r1 — MEETING AND INTRODUCING PEOPLE ═══════════ */
  /* (leçon intermédiaire : source privée) */
})();
