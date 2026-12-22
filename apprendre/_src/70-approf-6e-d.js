/* Leçons APPROFONDIES — lot 2b (22/12/2026) : 5e Anglais r2, r3 ; 6e Informatique r2 ; 5e Informatique r3.
   Anglais rédigé en anglais, informatique en français, comme les versions courtes remplacées
   (66-inter-5e-a.js, 65-inter-6e.js, 66-inter-5e-b.js). Outils : 70-approf-00-outils.js. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function watch(h) { return "<div class='attention'><b>Watch out</b>" + h + "</div>"; }
  function tip(h) { return "<div class='astuce'><b>Memory tip</b>" + h + "</div>"; }
  function V(m, c) { return "<tspan fill='" + c + "' font-weight='800' text-decoration='underline'>" + m + "</tspan>"; }
  function eleve(x, z, coul, t, y0) { t = t || 1; y0 = y0 || 0; return [{ f: "cylindre", c: [x, y0, z], r: 13 * t, r2: 9 * t, h: 46 * t, n: 12, coul: coul }, { f: "sphere", c: [x, y0 + 58 * t, z], r: 12 * t, coul: "#6D4C41" }]; }
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#BCAAA4", dessus: c2 || "#D7CCC8" }; }

  /* ═══════════ 5e ANGLAIS r2 — THE SIMPLE PAST ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e ANGLAIS r3 — VOCABULARY: MEETING AND INTRODUCING PEOPLE ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e INFORMATIQUE r2 — IMPORTANCE ET USAGES DE L'IA ═══════════ */
  function champ3D() {
    var o = [sol(480, 280, "#8D6E63", "#A1887F")], i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) { var x = -170 + i * 80, z = -80 + j * 70, malade = (i + j) % 3 === 0; o.push({ f: "cylindre", c: [x, 0, z], r: 3, h: 40, n: 6, coul: "#33691E" }); o.push({ f: "sphere", c: [x, 46, z], r: 15, coul: malade ? "#9E9D24" : "#43A047" }); o.push({ f: "sphere", c: [x + 8, 30, z + 6], r: 5, coul: "#E53935" }); }
    o.push({ f: "boite", c: [170, 70, 60], d: [40, 76, 6], coul: "#263238", dessus: "#37474F" }, { f: "boite", c: [170, 72, 64], d: [32, 60, 2], coul: "#80DEEA", dessus: "#80DEEA" });
    return o.concat(eleve(200, 100, "#5D4037", 1.2));
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e INFORMATIQUE r3 — AVANTAGES, INCONVÉNIENTS ET USAGE RESPONSABLE DE L'IA ═══════════ */
  function filtre3D() {
    return [sol(360, 220, "#CFD8DC", "#ECEFF1"),
      { f: "cylindre", c: [0, 140, 0], r: 60, r2: 60, h: 14, n: 24, coul: K.BLEU, dessus: "#5C7FC4", ec: [0, 50, 0] },
      { f: "cylindre", c: [0, 95, 0], r: 60, h: 14, n: 24, coul: K.VERT, dessus: "#66BB6A", ec: [0, 20, 0] },
      { f: "cylindre", c: [0, 50, 0], r: 60, h: 14, n: 24, coul: K.ORANGE, dessus: "#FFB74D", ec: [0, -10, 0] },
      { f: "sphere", c: [0, 200, 0], r: 12, coul: "#ECEFF1", ec: [0, 80, 0] }, { f: "sphere", c: [-24, 180, 10], r: 9, coul: K.ROUGE, ec: [-40, 80, 0] },
      { f: "cylindre", c: [0, 0, 0], r: 40, h: 22, n: 20, coul: "#FFF8E1", dessus: "#FFECB3" }];
  }
  /* (leçon intermédiaire : source privée) */
})();
