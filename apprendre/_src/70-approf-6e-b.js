/* Leçons APPROFONDIES — lot 1c (22/12/2026) : 6e Français r3, r4, r6 ; 5e Français r6.
   Corpus : textes inventés du quotidien, annotés (aucun texte d'auteur).
   Remplacent les versions courtes de 65-inter-6e.js / 66-inter-5e-a.js. Outils : 70-approf-00-outils.js. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function V(m, c) { return "<tspan fill='" + c + "' font-weight='800' text-decoration='underline'>" + m + "</tspan>"; }
  function feuille(titre, lignes, signature) {
    var s = rect(0, 0, 640, 200, "#FAFAF5") + rect(40, 16, 560, 172, "#fff", { st: "#D7CCC8" }) + txt(64, 42, titre, { s: 13, a: "start", w: 700 });
    lignes.forEach(function (l, i) { s += seg(60, 54 + i * 25, 580, 54 + i * 25, "#E3F2FD", 1.2) + txt(64, 70 + i * 25, l, { s: 12, a: "start", w: 500 }); });
    return s + (signature ? txt(578, 178, signature, { s: 12, a: "end" }) : "");
  }
  function bloc(x, y, z, l, h, coul, dessus, ec) { return { f: "boite", c: [x, y + h / 2, z], d: [l, h, 40], coul: coul, dessus: dessus, ec: ec }; }

  /* ═══════════ 6e FRANÇAIS r3 — L'ACCORD DU VERBE AVEC SON SUJET ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e FRANÇAIS r4 — MAJUSCULES ET MINUSCULES ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 6e FRANÇAIS r6 — LE PORTRAIT MORAL ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e FRANÇAIS r6 — LA DESCRIPTION ENRICHIE DE L'EXPRESSION DES SENTIMENTS ═══════════ */
  /* (leçon intermédiaire : source privée) */
})();
