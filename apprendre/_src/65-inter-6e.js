/* Leçons GRATUITES des classes intermédiaires — 6e (22/12/2026).
   Pour que chaque matière de 6e ait au moins trois leçons rédigées en attendant les épreuves :
   français, anglais, informatique, langues nationales, cultures nationales, latin, sciences, EPS, arts,
   travail manuel, ESF, orientation-conseil. Rattachement par rang de la progression MINESEC 2026-2027,
   en commençant par la séquence 1. Gabarit court : situation de vie (APC), trois parties, révision,
   exercice, quiz. Aucun texte d'auteur : les exemples sont rédigés pour la leçon. */
(function () {
  "use strict";
  function D(t, h) { return "<div class='def'><b>" + t + "</b>" + h + "</div>"; }
  function EX(h, t) { return "<div class='ex'><b>" + (t || "Exemple") + "</b>" + h + "</div>"; }
  function AT(h, t) { return "<div class='attention'><b>" + (t || "Attention") + "</b>" + h + "</div>"; }
  function AS(h, t) { return "<div class='astuce'><b>" + (t || "Astuce") + "</b>" + h + "</div>"; }
  function SV(h) { return "<div class='savais'><b>Le savais-tu ?</b>" + h + "</div>"; }
  function UL(a) { return "<ul><li>" + a.join("</li><li>") + "</li></ul>"; }
  function TB(tete, lignes) {
    return "<div class='tab-scroll'><table><thead><tr><th>" + tete.join("</th><th>") + "</th></tr></thead><tbody>" +
      lignes.map(function (l) { return "<tr><td>" + l.join("</td><td>") + "</td></tr>"; }).join("") + "</tbody></table></div>";
  }
  /* q = [question, bonne réponse, leurre, leurre, explication] : la bonne réponse change de place. */
  function L(id, c, m, rang, titre, o) {
    VRT_L(id, {
      c: c, m: m, rang: rang, titre: titre, duree: o.duree || 20, accroche: o.acc, intro: o.intro, objectifs: o.obj,
      parties: o.p.map(function (p) { return { t: p[0], html: p[1], retenir: p[2] }; }),
      revision: o.rev, exo: o.exo,
      quiz: o.q.map(function (x, i) { var b = (i + rang) % 3, r = [x[2], x[3]]; r.splice(b, 0, x[1]); return { q: x[0], r: r, b: b, e: x[4] }; }),
      apc: { situation: o.sit, tache: o.tache }
    });
  }

  /* ═══════════ FRANÇAIS ═══════════ */
  /* ═══════════ ANGLAIS ═══════════ */
  /* ═══════════ INFORMATIQUE ═══════════ */
  /* ═══════════ LANGUES NATIONALES ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ CULTURES NATIONALES ═══════════ */
  /* ═══════════ LATIN ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ SCIENCES ═══════════ */
  /* ═══════════ EPS ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ ARTS ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* ═══════════ TRAVAIL MANUEL ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ ÉCONOMIE SOCIALE ET FAMILIALE ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* ═══════════ ORIENTATION-CONSEIL ═══════════ */
})();
