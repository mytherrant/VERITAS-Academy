/* Leçons APPROFONDIES — 6e Mathématiques, lot 2 (18/11/2026) : trois lignes de la progression qui n'avaient aucune leçon.
   - « Périmètre ou circonférence du cercle - Aire du disque » (le puits de Ngaoundéré)
   - « Tableau de proportionnalité - Coefficients de proportionnalité » (le riz du marché Mfoundi)
   - « Patron d'un cube et d'un pavé droit » (les boîtes de savon de Bafang)
   Même gabarit que 16-approfondies-premier-cycle.js : situation de vie suivie partie après partie, hypothèses tranchées,
   planches, simulation, situation résolue, entraînement au format de l'examen, quiz de 10 questions.
   Leçons NOUVELLES (VRT_L), rattachées par « cle » = début du titre officiel. Simulations déclarées en fin de fichier. */
(function () {
  "use strict";
  var NUIT = "#001136", BLEU = "#1E499B", GRIS = "#4D5163", VERT = "#17784D", ORANGE = "#C2540A";

  function txt(x, y, t, o) {
    o = o || {};
    return "<text x='" + x + "' y='" + y + "' text-anchor='" + (o.a || "middle") + "' font-size='" + (o.s || 12) + "' font-weight='" + (o.w || 700) + "' fill='" + (o.c || NUIT) + "'" + (o.i ? " font-style='italic'" : "") + ">" + t + "</text>";
  }
  function rad(id, cs) {
    var s = "<radialGradient id='" + id + "' cx='35%' cy='30%' r='75%'>";
    cs.forEach(function (c, i) { s += "<stop offset='" + (i / (cs.length - 1)).toFixed(2) + "' stop-color='" + c + "'/>"; });
    return s + "</radialGradient>";
  }
  function lin(id, cs, vertical) {
    var s = "<linearGradient id='" + id + "'" + (vertical ? " x1='0' y1='0' x2='0' y2='1'" : "") + ">";
    cs.forEach(function (c, i) { s += "<stop offset='" + (i / (cs.length - 1)).toFixed(2) + "' stop-color='" + c + "'/>"; });
    return s + "</linearGradient>";
  }
  function fleche(id, c) { return "<marker id='" + id + "' markerWidth='10' markerHeight='10' refX='7' refY='5' orient='auto'><path d='M0 1L8 5L0 9Z' fill='" + c + "'/></marker>"; }
  function svg(w, h, alt, defs, corps) {
    return "<svg viewBox='0 0 " + w + " " + h + "' role='img' aria-label='" + alt + "' font-family='Inter,Arial,sans-serif'><rect width='" + w + "' height='" + h + "' fill='#fff'/><defs>" + defs + "</defs>" + corps +
      "<text x='" + (w - 6) + "' y='" + (h - 5) + "' font-size='8' text-anchor='end' fill='#8A93A6'>Planche VÉRITAS</text></svg>";
  }
  function q(qq, bonne, f1, f2, e) { return { q: qq, r: [bonne, f1, f2], b: 0, e: e }; }
  function perso(x, y, peau, habit, bas, s) {
    bas = bas || "#2E3445";
    return "<g transform='translate(" + x + " " + y + ") scale(" + (s || 1) + ")'><ellipse cx='0' cy='84' rx='18' ry='4' fill='#001136' opacity='.18'/>" +
      "<rect x='-9' y='44' width='8' height='36' rx='3' fill='" + bas + "'/><rect x='1' y='44' width='8' height='36' rx='3' fill='" + bas + "'/>" +
      "<ellipse cx='-6' cy='81' rx='7' ry='3.5' fill='#1F2328'/><ellipse cx='6' cy='81' rx='7' ry='3.5' fill='#1F2328'/>" +
      "<path d='M-13 46L-16 18C-16 13 -12 11 -6 10H6C12 11 16 13 16 18L13 46Z' fill='" + habit + "'/>" +
      "<path d='M-15 16L-20 40' stroke='" + habit + "' stroke-width='7' stroke-linecap='round'/><path d='M15 16L20 40' stroke='" + habit + "' stroke-width='7' stroke-linecap='round'/>" +
      "<circle cx='-20' cy='42' r='3.6' fill='" + peau + "'/><circle cx='20' cy='42' r='3.6' fill='" + peau + "'/>" +
      "<rect x='-3.5' y='5' width='7' height='7' fill='" + peau + "'/><ellipse cx='0' cy='-2' rx='9' ry='10.5' fill='" + peau + "'/>" +
      "<path d='M-9 -4C-10 -14 -4 -13.5 0 -13.5S10 -14 9 -4C7 -9 -7 -9 -9 -4Z' fill='#1B1410'/></g>";
  }
  var PEAU = ["#6B4226", "#8A5A36", "#5A3620", "#7A4B2C"];
  function entrainement(a, b) { return "<div class='integ'><h3>Partie A : évaluation des ressources</h3>" + a + "<h3>Partie B : évaluation des compétences</h3>" + b + "</div>"; }

  /* ═══════════════════════ 6e — PÉRIMÈTRE DU CERCLE ET AIRE DU DISQUE ═══════════════════════ */
  function puits(x, y, s) {
    return "<g transform='translate(" + x + " " + y + ") scale(" + (s || 1) + ")'><ellipse cx='0' cy='46' rx='86' ry='14' fill='#001136' opacity='.12'/>" +
      "<path d='M-70 0V40A70 16 0 0 0 70 40V0Z' fill='url(#cpPierre)'/><ellipse cx='0' cy='0' rx='70' ry='16' fill='#9C8F80'/><ellipse cx='0' cy='0' rx='58' ry='12' fill='#2B4A5E'/>" +
      "<path d='M-70 12H70M-70 26H70' stroke='#7E7264' stroke-width='1.5' opacity='.6'/></g>";
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 6e — TABLEAU DE PROPORTIONNALITÉ ═══════════════════════ */
  function sacRiz(x, y, s) {
    return "<g transform='translate(" + x + " " + y + ") scale(" + (s || 1) + ")'><path d='M-18 0Q-22 34 -16 44H16Q22 34 18 0Z' fill='#EDE3CF' stroke='#B9A57C'/><path d='M-14 -4H14L12 4H-12Z' fill='#C62828'/>" + txt(0, 28, "1 kg", { s: 9, c: "#8A6200" }) + "</g>";
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 6e — PATRON D'UN CUBE ET D'UN PAVÉ DROIT ═══════════════════════ */
  function paveCav(x, y, L, l, h, k, coul) {
    var dx = l * k * .5, dy = -l * k * .35, a = L * k, b = h * k;
    return "<g transform='translate(" + x + " " + y + ")'><path d='M0 0H" + a + "V" + b + "H0Z' fill='" + coul[0] + "' stroke='" + NUIT + "' stroke-width='2'/><path d='M0 0L" + dx + " " + dy + "H" + (a + dx) + "L" + a + " 0Z' fill='" + coul[1] + "' stroke='" + NUIT + "' stroke-width='2'/><path d='M" + a + " 0L" + (a + dx) + " " + dy + "V" + (b + dy) + "L" + a + " " + b + "Z' fill='" + coul[2] + "' stroke='" + NUIT + "' stroke-width='2'/><path d='M0 " + b + "L" + dx + " " + (b + dy) + "H" + (a + dx) + "M" + dx + " " + (b + dy) + "V" + dy + "' fill='none' stroke='" + NUIT + "' stroke-width='1.5' stroke-dasharray='5 4'/></g>";
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ SIMULATIONS ═══════════════════════ */
  function $(el, s) { return el.querySelector(s); }
  function curseur(lib, min, max, pas, val, unite) {
    return "<label class='labo-c'><span>" + lib + " : <b data-v>" + val + "</b>" + (unite || "") + "</span><input type='range' min='" + min + "' max='" + max + "' step='" + pas + "' value='" + val + "'></label>";
  }
  function f2(n) { return n.toLocaleString("fr-FR", { maximumFractionDigits: 2 }); }

  /* Cercle : diamètre → périmètre déroulé et aire, comparés au carré qui l'entoure */
  VRT_A("6e-maths-cercle", 1, "Change le diamètre : le tour du cercle contre le tour du carré", function (el) {
    el.innerHTML = curseur("Diamètre", 0.4, 3, 0.1, 1.4, " m") + "<svg viewBox='0 0 640 200' class='an-svg' data-s></svg><p class='labo-r' data-r></p>";
    var I = $(el, "input"), V = $(el, "[data-v]"), sv = $(el, "[data-s]");
    function maj() {
      var d = +I.value, r = d / 2, k = 50, P = Math.round(3.14 * d * 100) / 100, A = Math.round(3.14 * r * r * 100) / 100, s = "";
      V.textContent = f2(d);
      s += "<rect x='" + (100 - r * k) + "' y='" + (90 - r * k) + "' width='" + (d * k) + "' height='" + (d * k) + "' fill='none' stroke='#C62828' stroke-width='2' stroke-dasharray='6 4'/><circle cx='100' cy='90' r='" + (r * k) + "' fill='#EEF4FC' stroke='" + BLEU + "' stroke-width='3'/>";
      s += "<rect x='240' y='60' width='" + Math.min(380, P * 22) + "' height='14' rx='4' fill='" + BLEU + "'/><text x='240' y='52' font-size='12' font-weight='700' fill='" + BLEU + "'>tour du cercle : " + f2(P) + " m</text>";
      s += "<rect x='240' y='120' width='" + Math.min(380, 4 * d * 22) + "' height='14' rx='4' fill='#C62828'/><text x='240' y='112' font-size='12' font-weight='700' fill='#C62828'>tour du carré : " + f2(4 * d) + " m</text>";
      sv.innerHTML = s;
      $(el, "[data-r]").innerHTML = "Périmètre = 3,14 × " + f2(d) + " ≈ <b>" + f2(P) + " m</b> · aire du disque = 3,14 × " + f2(r) + " × " + f2(r) + " ≈ <b>" + f2(A) + " m²</b> · fer : " + Math.round(P * 1500).toLocaleString("fr-FR") + " F, tôle : " + Math.round(A * 6000).toLocaleString("fr-FR") + " F.";
    }
    I.addEventListener("input", maj); maj();
  });

  /* Proportionnalité : prix au kilo, quantité, promotion qui casse la proportionnalité */
  VRT_A("6e-maths-proportionnalite", 1, "Construis le tableau : reste-t-il proportionnel ?", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:8px 18px'>" + curseur("Prix d'un kilo", 300, 900, 50, 500, " F") + curseur("Quantité cherchée", 1, 12, 1, 7, " kg") + "</div><label style='display:flex;gap:8px;align-items:center;margin:6px 0'><input type='checkbox' data-p> Promotion : 1 kg offert dès 5 kg</label><svg viewBox='0 0 640 170' class='an-svg' data-s></svg><p class='labo-r' data-r></p>";
    var I = el.querySelectorAll("input[type=range]"), V = el.querySelectorAll("[data-v]"), pr = $(el, "[data-p]"), sv = $(el, "[data-s]");
    function prix(k, p) { return pr.checked && k >= 5 ? (k - 1) * p : k * p; }
    function maj() {
      var p = +I[0].value, q = +I[1].value, s = "", ks = [1, 2, 3, 5, 8, 10], max = prix(12, p) || 1, coefs = {};
      V[0].textContent = p; V[1].textContent = q;
      ks.forEach(function (k, i) { var v = prix(k, p), h = v / max * 110, x = 40 + i * 96; coefs[(v / k).toFixed(2)] = 1;
        s += "<rect x='" + x + "' y='" + (130 - h) + "' width='54' height='" + h + "' rx='6' fill='" + (v / k === p ? "#1B998B" : "#E0475B") + "'/><text x='" + (x + 27) + "' y='150' font-size='12' text-anchor='middle' font-weight='700'>" + k + " kg</text><text x='" + (x + 27) + "' y='" + (124 - h) + "' font-size='11' text-anchor='middle' font-weight='700'>" + v.toLocaleString("fr-FR") + "</text>"; });
      sv.innerHTML = s;
      var prop = Object.keys(coefs).length === 1;
      $(el, "[data-r]").innerHTML = (prop ? "<b>Proportionnel</b> : chaque colonne × " + p + "." : "<b>Plus proportionnel</b> : le prix d'un kilo change selon la quantité (barres rouges).") + " " + q + " kg coûtent <b>" + prix(q, p).toLocaleString("fr-FR") + " F</b>.";
    }
    I[0].addEventListener("input", maj); I[1].addEventListener("input", maj); pr.addEventListener("change", maj); maj();
  });

  /* Pavé droit : dimensions → patron à l'échelle, aire totale, volume et nombre de savons */
  VRT_A("6e-maths-pave-droit", 1, "Choisis les dimensions : patron, carton et savons", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:8px 18px'>" + curseur("Longueur", 4, 28, 4, 20, " cm") + curseur("Largeur", 4, 16, 4, 12, " cm") + curseur("Hauteur", 4, 12, 4, 8, " cm") + "</div><svg viewBox='0 0 640 260' class='an-svg' data-s></svg><p class='labo-r' data-r></p>";
    var I = el.querySelectorAll("input"), V = el.querySelectorAll("[data-v]"), sv = $(el, "[data-s]");
    function maj() {
      var L = +I[0].value, l = +I[1].value, h = +I[2].value, k = Math.min(240 / (2 * l + 2 * h), 300 / (L + 2 * h)), x0 = 20, y0 = 8, s = "";
      V[0].textContent = L; V[1].textContent = l; V[2].textContent = h;
      function R(x, y, w, hh, c) { return "<rect x='" + (x0 + x * k).toFixed(1) + "' y='" + (y0 + y * k).toFixed(1) + "' width='" + (w * k).toFixed(1) + "' height='" + (hh * k).toFixed(1) + "' fill='" + c + "' stroke='#001136' stroke-width='1.5'/>"; }
      s += R(h, 0, L, l, "#FBEBCB") + R(h, l, L, h, "#F3DDB0") + R(h, l + h, L, l, "#FBEBCB") + R(h, 2 * l + h, L, h, "#F3DDB0") + R(0, 0, h, l, "#E2C285") + R(h + L, 0, h, l, "#E2C285");
      var A = 2 * (L * l + L * h + l * h), Vo = L * l * h, n = (L / 4) * (l / 4) * (h / 4);
      s += "<text x='420' y='60' font-size='15' font-weight='700' fill='#17784D'>Aire : " + A.toLocaleString("fr-FR") + " cm²</text><text x='420' y='100' font-size='15' font-weight='700' fill='#1E499B'>Volume : " + Vo.toLocaleString("fr-FR") + " cm³</text><text x='420' y='140' font-size='15' font-weight='700' fill='#C2540A'>Savons de 4 cm : " + n + "</text>";
      sv.innerHTML = s;
      $(el, "[data-r]").innerHTML = "Aire = 2 × (" + L + "×" + l + " + " + L + "×" + h + " + " + l + "×" + h + ") = <b>" + A + " cm²</b> · volume = " + L + " × " + l + " × " + h + " = <b>" + Vo + " cm³</b> · " + (L / 4) + " × " + (l / 4) + " × " + (h / 4) + " = <b>" + n + " savons</b>.";
    }
    I.forEach(function (x) { x.addEventListener("input", maj); }); maj();
  });
})();
