/* Leçons GRATUITES des classes intermédiaires — 4e, partie A (22/12/2026) : français, anglais, mathématiques,
   PCT, SVT, histoire, géographie, ECM. Même gabarit que 65-inter-6e.js ; aucun texte d'auteur. */
(function () {
  "use strict";
  function D(t, h) { return "<div class='def'><b>" + t + "</b>" + h + "</div>"; }
  function EX(h, t) { return "<div class='ex'><b>" + (t || "Exemple") + "</b>" + h + "</div>"; }
  function AT(h, t) { return "<div class='attention'><b>" + (t || "Attention") + "</b>" + h + "</div>"; }
  function AS(h, t) { return "<div class='astuce'><b>" + (t || "Astuce") + "</b>" + h + "</div>"; }
  function SV(h) { return "<div class='savais'><b>Le savais-tu ?</b>" + h + "</div>"; }
  function UL(a) { return "<ul><li>" + a.join("</li><li>") + "</li></ul>"; }
  function F(h) { return "<p class='formule'>" + h + "</p>"; }
  function TB(tete, lignes) {
    return "<div class='tab-scroll'><table><thead><tr><th>" + tete.join("</th><th>") + "</th></tr></thead><tbody>" +
      lignes.map(function (l) { return "<tr><td>" + l.join("</td><td>") + "</td></tr>"; }).join("") + "</tbody></table></div>";
  }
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
  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* ═══════════ ANGLAIS ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* ═══════════ MATHÉMATIQUES ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* ═══════════ PCT ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* ═══════════ SVT ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* ═══════════ HISTOIRE ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* ═══════════ GÉOGRAPHIE ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* ═══════════ ECM ═══════════ */
  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */

  /* (leçon intermédiaire : source privée) */
})();
