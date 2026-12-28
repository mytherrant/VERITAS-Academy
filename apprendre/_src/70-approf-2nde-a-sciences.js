/* Leçon APPROFONDIE (validée le 22/12/2026, ex-leçon-test) : 2nde A Sciences r3.
   Gabarit : apprendre_prive/sources/a1-approfondies-1re-cd-maths-1.js (enquête à 3 hypothèses, 3 parties avec
   définition, formule, méthode, attention, à retenir, planches 2D et une planche 3D, fil qui revient à l'enquête,
   dénouement par étapes avec formules, transfert, révision, exercice, 10 QCM) + une animation VRT_A.
   Remplace la version courte de 2nde-a-sciences-facteurs-production (apprendre/_src/68-inter-2nde-a-c.js).
   À placer APRÈS 68-inter-2nde-a-c.js dans apprendre/_src pour être construite. */
(function () {
  "use strict";
  var NUIT = "#001136", BLEU = "#1E499B", GRIS = "#4D5163", VERT = "#17784D", ORANGE = "#C2540A", ROUGE = "#C62828";
  function txt(x, y, t, o) { o = o || {}; return "<text x='" + x + "' y='" + y + "' text-anchor='" + (o.a || "middle") + "' font-size='" + (o.s || 12) + "' font-weight='" + (o.w || 700) + "' fill='" + (o.c || NUIT) + "'>" + t + "</text>"; }
  function svg(w, h, alt, corps) { return "<svg viewBox='0 0 " + w + " " + h + "' role='img' aria-label='" + String(alt).replace(/'/g, "&#39;") + "' font-family='Inter,Arial,sans-serif'><rect width='" + w + "' height='" + h + "' fill='#fff'/>" + corps + "<text x='" + (w - 6) + "' y='" + (h - 5) + "' font-size='8' text-anchor='end' fill='#8A93A6'>Planche VÉRITAS</text></svg>"; }
  function pl2(titre, legende, w, h, alt, corps) { return { type: "2D", titre: titre, legende: legende, svg: svg(w, h, alt, corps) }; }
  function F(nom, f, calcul) { return { nom: nom, f: f, calcul: calcul }; }
  function def(t, h) { return "<div class='def'><b>" + t + "</b>" + h + "</div>"; }
  function ex(t, h) { return "<div class='ex'><b>" + t + "</b>" + h + "</div>"; }
  function astuce(h) { return "<div class='astuce'><b>Astuce pour retenir</b>" + h + "</div>"; }
  function attention(h) { return "<div class='attention'><b>Attention</b>" + h + "</div>"; }
  function formule(h) { return "<p class='formule'>" + h + "</p>"; }
  function methode(t, items) { return "<div class='methode'><b>" + t + "</b><ul>" + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul></div>"; }
  function seg(x1, y1, x2, y2, c, w, tir) { return "<path d='M" + x1 + " " + y1 + "L" + x2 + " " + y2 + "' stroke='" + (c || NUIT) + "' stroke-width='" + (w || 2.5) + "'" + (tir ? " stroke-dasharray='7 5'" : "") + " fill='none'/>"; }
  function ligne(pts, c, w, tir) { return "<polyline points='" + pts.map(function (p) { return p.join(","); }).join(" ") + "' fill='none' stroke='" + (c || NUIT) + "' stroke-width='" + (w || 2.5) + "' stroke-linejoin='round'" + (tir ? " stroke-dasharray='7 5'" : "") + "/>"; }
  function point(x, y, c, t, o) { o = o || {}; return "<circle cx='" + x + "' cy='" + y + "' r='5.5' fill='" + (c || ROUGE) + "' stroke='#fff' stroke-width='1.5'/>" + (t ? txt(x + (o.dx == null ? 10 : o.dx), y + (o.dy == null ? -8 : o.dy), t, { s: o.s || 12, c: c || ROUGE, a: o.a || "start" }) : ""); }
  function bulle(x, y, w, t, c) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='28' rx='12' fill='#fff' stroke='" + (c || "#C9D2E3") + "'/>" + txt(x + w / 2, y + 19, t, { s: 11 }); }
  function perso(x, y, peau, habit) { return "<circle cx='" + x + "' cy='" + y + "' r='11' fill='" + peau + "'/><path d='M" + (x - 14) + " " + (y + 50) + "q0 -36 14 -36t14 36Z' fill='" + habit + "'/><path d='M" + (x - 6) + " " + (y + 50) + "v26M" + (x + 6) + " " + (y + 50) + "v26' stroke='#2E3445' stroke-width='5'/>"; }
  /* QCM : la bonne réponse change de place d'une question à l'autre */
  function qcm(liste) { return liste.map(function (x, i) { var b = i % 3, r = [x[2], x[3]]; r.splice(b, 0, x[1]); return { q: x[0], r: r, b: b, e: x[4] }; }); }

  /* Rendement modèle de l'essai (t/ha) : utilisé par la planche 2D et par l'animation.
     d = dose de NPK en kg/ha ; eau = plafond fixé par l'eau (21 t/ha en saison sèche, 44 t/ha irrigué). */
  function rendement(d, irrigue) {
    var engrais = 18 + 27 * (1 - Math.exp(-d / 220)), plafond = irrigue ? 44 : 21, exces = d > 600 ? 1 - 0.00000015 * (d - 600) * (d - 600) : 1;
    return Math.min(engrais, plafond) * exces;
  }

  /* ── planche 3D : les quatre parcelles de l'essai ── */
  function parcelles3D() {
    var o = [], P = [["A", -270, 26, 0, false], ["B", -90, 40, 1, false], ["C", 90, 78, 1, true], ["D", 270, 36, 2, false]];
    P.forEach(function (p) {
      var x0 = p[1], h = p[2];
      o.push({ f: "boite", c: [x0, -6, 0], d: [150, 12, 110], coul: "#6B4423", dessus: "#8B5A2B" });
      [-40, 0, 40].forEach(function (dx) {
        [-30, 30].forEach(function (dz) {
          o.push({ f: "cylindre", c: [x0 + dx, 0, dz], r: 2.5, h: h, n: 6, coul: "#3E7B2E" });
          o.push({ f: "sphere", c: [x0 + dx, h, dz], r: 8 + h / 8, coul: p[3] === 2 ? "#9E9D24" : "#2E7D32" });
          if (h > 34) o.push({ f: "sphere", c: [x0 + dx + 10, h - 6, dz + 10], r: 6.5, coul: "#FF1744" });
          if (h > 60) { o.push({ f: "sphere", c: [x0 + dx - 10, h - 14, dz + 9], r: 6.5, coul: "#FF1744" }); o.push({ f: "sphere", c: [x0 + dx + 2, h - 22, dz + 12], r: 6, coul: "#FF1744" }); }
        });
      });
      if (p[4]) [-30, 30].forEach(function (dz) { o.push({ f: "boite", c: [x0, 2, dz + 10], d: [140, 3, 3], coul: "#263238" }); });
      if (p[3]) o.push({ f: "boite", c: [x0 - 62, 6, 48], d: [14, 12, 10], coul: p[3] === 2 ? ORANGE : "#F4F1EA", dessus: "#E0E0E0" });
    });
    return o;
  }

  /* (leçon intermédiaire : source privée) */

  /* Animation : l'élève règle la dose de NPK et l'irrigation, et voit le rendement et le facteur limitant. */
  VRT_A("2nde-a-sciences-facteurs-production", 2, "Règle l'engrais et l'eau, observe la récolte", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:10px 20px;align-items:end'><label class='labo-c'><span>Dose de NPK : <b data-dv>500</b> kg/ha</span><input type='range' min='0' max='1000' step='25' value='500' data-d style='width:220px'></label>" +
      "<label class='labo-c' style='display:flex;gap:6px;align-items:center'><input type='checkbox' data-i> goutte-à-goutte</label></div><div data-g style='margin-top:10px'></div><p data-r style='margin:8px 0 0'></p>";
    var D = el.querySelector("[data-d]"), I = el.querySelector("[data-i]");
    function maj() {
      var d = +D.value, irr = I.checked, r = rendement(d, irr), kg = Math.round(r * 10), sec = rendement(d, false), s = "", k;
      el.querySelector("[data-dv]").textContent = d;
      s += "<rect width='470' height='120' fill='#F3EFE2'/><rect x='20' y='" + (110 - r * 2.2).toFixed(1) + "' width='70' height='" + (r * 2.2).toFixed(1) + "' fill='" + (irr ? BLEU : ROUGE) + "'/>" + txt(55, (104 - r * 2.2).toFixed(1), String(Math.round(r * 10) / 10).replace(".", ",") + " t/ha", { s: 11 });
      for (k = 0; k < Math.min(30, Math.round(kg / 15)); k++) s += "<circle cx='" + (130 + (k % 15) * 22) + "' cy='" + (40 + Math.floor(k / 15) * 30) + "' r='9' fill='" + ROUGE + "'/>";
      s += txt(300, 108, "récolte sur 100 m² : " + kg + " kg", { s: 12 });
      el.querySelector("[data-g]").innerHTML = "<svg viewBox='0 0 470 120' style='max-width:520px;width:100%' role='img' aria-label='Barre de rendement et tomates récoltées'>" + s + "</svg>";
      var lim = !irr && sec >= 20.9 ? "l'<b>eau</b> est le facteur limitant : ajoute du goutte-à-goutte." : d > 600 ? "<b>excès d'engrais</b> : la récolte baisse et le sol se sale." : d < 400 ? "les <b>sels minéraux</b> limitent : la dose est trop faible." : "bon équilibre eau-engrais.";
      el.querySelector("[data-r]").innerHTML = "R = " + String(Math.round(r * 10) / 10).replace(".", ",") + " t/ha · gain par rapport au témoin : " + Math.round((r - 18) / 18 * 100) + " % · " + lim;
    }
    D.addEventListener("input", maj); I.addEventListener("change", maj); maj();
  });
})();
