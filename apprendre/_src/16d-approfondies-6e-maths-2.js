/* Leçons APPROFONDIES — 6e Mathématiques, lot 3 (18/11/2026) : trois lignes de la progression qui n'avaient aucune leçon.
   - « Numérateur, dénominateur, fractions égales » (le jus de foléré du CES de Mora)
   - « Notions d'angle ou de secteur angulaire » (l'horloge de l'école de Kribi)
   - « Points symétriques par rapport à une droite » (le motif ndop de Bamenda)
   Même gabarit et mêmes outils de dessin que 16c-approfondies-6e-maths.js. Simulations en fin de fichier. */
(function () {
  "use strict";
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


  /* ═══════════════════════ 6e — FRACTIONS : NUMÉRATEUR, DÉNOMINATEUR, FRACTIONS ÉGALES ═══════════════════════ */
  function bidon(x, y, h, part, n, col, lab) {
    var s = "<g transform='translate(" + x + " " + y + ")'><rect x='0' y='0' width='70' height='" + h + "' rx='10' fill='#F4F7FC' stroke='" + NUIT + "' stroke-width='2.5'/>", i, hp = h / n;
    for (i = 0; i < n; i++) s += "<rect x='2' y='" + (h - (i + 1) * hp + 1).toFixed(1) + "' width='66' height='" + (hp - 2).toFixed(1) + "' rx='4' fill='" + (i < part ? col : "transparent") + "' opacity='.85'/>" + (i ? "<path d='M0 " + (h - i * hp).toFixed(1) + "H70' stroke='" + NUIT + "' stroke-width='1' stroke-dasharray='4 3'/>" : "");
    return s + "<rect x='22' y='-12' width='26' height='14' rx='4' fill='" + NUIT + "'/>" + (lab ? txt(35, h + 22, lab, { s: 15, c: col }) : "") + "</g>";
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 6e — LES ANGLES ═══════════════════════ */
  function horloge(cx, cy, r, h, m) {
    var s = "<circle cx='" + cx + "' cy='" + cy + "' r='" + r + "' fill='#fff' stroke='" + NUIT + "' stroke-width='3'/>", i;
    for (i = 0; i < 12; i++) { var a = i * Math.PI / 6; s += "<path d='M" + (cx + r * .82 * Math.sin(a)).toFixed(1) + " " + (cy - r * .82 * Math.cos(a)).toFixed(1) + "L" + (cx + r * .94 * Math.sin(a)).toFixed(1) + " " + (cy - r * .94 * Math.cos(a)).toFixed(1) + "' stroke='" + NUIT + "' stroke-width='" + (i % 3 ? 1.5 : 3) + "'/>"; }
    var ah = (h % 12 + m / 60) * Math.PI / 6, am = m * Math.PI / 30;
    s += "<path d='M" + cx + " " + cy + "L" + (cx + r * .5 * Math.sin(ah)).toFixed(1) + " " + (cy - r * .5 * Math.cos(ah)).toFixed(1) + "' stroke='#C62828' stroke-width='5' stroke-linecap='round'/>";
    s += "<path d='M" + cx + " " + cy + "L" + (cx + r * .78 * Math.sin(am)).toFixed(1) + " " + (cy - r * .78 * Math.cos(am)).toFixed(1) + "' stroke='" + BLEU + "' stroke-width='3.5' stroke-linecap='round'/><circle cx='" + cx + "' cy='" + cy + "' r='4' fill='" + NUIT + "'/>";
    return s;
  }
  function typeAngle(d) { return d === 0 ? "nul" : d < 90 ? "aigu" : d === 90 ? "droit" : d < 180 ? "obtus" : d === 180 ? "plat" : "rentrant"; }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 6e — SYMÉTRIE ORTHOGONALE ═══════════════════════ */
  function grille(x, y, n, m, c) { var s = "", i; for (i = 0; i <= n; i++) s += "<path d='M" + (x + i * c) + " " + y + "V" + (y + m * c) + "' stroke='#DCE3EF'/>"; for (i = 0; i <= m; i++) s += "<path d='M" + x + " " + (y + i * c) + "H" + (x + n * c) + "' stroke='#DCE3EF'/>"; return s; }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ SIMULATIONS ═══════════════════════ */
  function $(el, s) { return el.querySelector(s); }
  function curseur(lib, min, max, pas, val, unite) {
    return "<label class='labo-c'><span>" + lib + " : <b data-v>" + val + "</b>" + (unite || "") + "</span><input type='range' min='" + min + "' max='" + max + "' step='" + pas + "' value='" + val + "'></label>";
  }
  /* Fractions : deux fractions côte à côte, comparées en litres */
  VRT_A("6e-maths-fractions", 1, "Compare deux fractions du bidon de 12 L", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:6px 18px'>" + curseur("Numérateur A", 0, 12, 1, 3) + curseur("Dénominateur A", 1, 12, 1, 4) + curseur("Numérateur B", 0, 12, 1, 6) + curseur("Dénominateur B", 1, 12, 1, 8) + "</div><svg viewBox='0 0 640 170' class='an-svg' data-s></svg><p class='labo-r' data-r></p>";
    var I = el.querySelectorAll("input"), V = el.querySelectorAll("[data-v]"), sv = $(el, "[data-s]");
    function maj() {
      var a = +I[0].value, b = +I[1].value, c = +I[2].value, d = +I[3].value; if (a > b) { a = b; I[0].value = a; } if (c > d) { c = d; I[2].value = c; }
      [a, b, c, d].forEach(function (v, k) { V[k].textContent = v; });
      sv.innerHTML = bidon(150, 20, 120, a, b, "#C2185B", a + "/" + b) + bidon(420, 20, 120, c, d, "#7B2CBF", c + "/" + d);
      var la = 12 * a / b, lb = 12 * c / d, f = function (x) { return x.toLocaleString("fr-FR", { maximumFractionDigits: 2 }); };
      $(el, "[data-r]").innerHTML = a + "/" + b + " de 12 L = <b>" + f(la) + " L</b> · " + c + "/" + d + " de 12 L = <b>" + f(lb) + " L</b> · " + (Math.abs(la - lb) < 1e-9 ? "<b>fractions égales</b> : " + a + " × " + d + " = " + b + " × " + c + " = " + (a * d) + "." : la > lb ? "A est plus grand." : "B est plus grand.");
    }
    I.forEach(function (x) { x.addEventListener("input", maj); }); maj();
  });
  /* Angles : l'heure → l'angle, son type, et le dessin */
  VRT_A("6e-maths-angles", 1, "Choisis l'heure : quel angle font les aiguilles ?", function (el) {
    el.innerHTML = curseur("Heure", 0, 11, 1, 4, " h") + "<svg viewBox='0 0 640 200' class='an-svg' data-s></svg><p class='labo-r' data-r></p>";
    var I = $(el, "input"), V = $(el, "[data-v]"), sv = $(el, "[data-s]");
    function maj() {
      var h = +I.value, a = h * 30, pa = a > 180 ? 360 - a : a;
      V.textContent = h;
      var s = horloge(150, 100, 80, h, 0), cx = 420, cy = 150, r = pa * Math.PI / 180;
      s += "<path d='M" + cx + " " + cy + "H" + (cx + 140) + "' stroke='#001136' stroke-width='3'/><path d='M" + cx + " " + cy + "L" + (cx + 140 * Math.cos(r)).toFixed(1) + " " + (cy - 140 * Math.sin(r)).toFixed(1) + "' stroke='#C62828' stroke-width='3'/>";
      if (pa > 0 && pa !== 90) s += "<path d='M" + (cx + 40) + " " + cy + "A40 40 0 0 0 " + (cx + 40 * Math.cos(r)).toFixed(1) + " " + (cy - 40 * Math.sin(r)).toFixed(1) + "' fill='none' stroke='#1E499B' stroke-width='3'/>";
      if (pa === 90) s += "<path d='M" + (cx + 18) + " " + cy + "V" + (cy - 18) + "H" + cx + "' fill='none' stroke='#1E499B' stroke-width='3'/>";
      sv.innerHTML = s;
      $(el, "[data-r]").innerHTML = "À " + h + " h : " + h + " × 30° = " + a + "°" + (a > 180 ? ", soit le petit angle 360° − " + a + "° = " + pa + "°" : "") + " · angle <b>" + typeAngle(pa) + "</b>.";
    }
    I.addEventListener("input", maj); maj();
  });
  /* Symétrie : place un point, vois son symétrique */
  VRT_A("6e-maths-symetrie-axiale", 0, "Déplace le point A : où est son symétrique ?", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:6px 18px'>" + curseur("Distance à l'axe", -12, 12, 1, -6, " carreaux") + curseur("Hauteur", 1, 8, 1, 4) + "</div><svg viewBox='0 0 640 220' class='an-svg' data-s></svg><p class='labo-r' data-r></p>";
    var I = el.querySelectorAll("input"), V = el.querySelectorAll("[data-v]"), sv = $(el, "[data-s]");
    function maj() {
      var dx = +I[0].value, y = +I[1].value, c = 20, ax = 320, py = 200 - y * c, x = ax + dx * c, x2 = ax - dx * c;
      V[0].textContent = dx; V[1].textContent = y;
      var s = grille(40, 20, 28, 9, 20) + "<path d='M320 10V210' stroke='#C62828' stroke-width='3'/>";
      s += "<path d='M" + x + " " + py + "H" + x2 + "' stroke='#1E499B' stroke-width='2' stroke-dasharray='5 4'/><circle cx='" + x + "' cy='" + py + "' r='7' fill='#1E499B'/><circle cx='" + x2 + "' cy='" + py + "' r='7' fill='#17784D'/>";
      s += "<text x='" + x + "' y='" + (py - 12) + "' font-size='14' font-weight='700' text-anchor='middle'>A</text><text x='" + x2 + "' y='" + (py - 12) + "' font-size='14' font-weight='700' text-anchor='middle' fill='#17784D'>A'</text>";
      sv.innerHTML = s;
      $(el, "[data-r]").innerHTML = dx === 0 ? "A est sur l'axe : <b>il est son propre symétrique</b>." : "A est à " + Math.abs(dx) + " carreau" + (Math.abs(dx) > 1 ? "x" : "") + " " + (dx < 0 ? "à gauche" : "à droite") + " de l'axe : A' est à <b>" + Math.abs(dx) + " carreau" + (Math.abs(dx) > 1 ? "x" : "") + " " + (dx < 0 ? "à droite" : "à gauche") + "</b>, à la même hauteur. [AA'] mesure " + (2 * Math.abs(dx)) + " carreaux et l'axe le coupe en son milieu, à angle droit.";
    }
    I.forEach(function (x) { x.addEventListener("input", maj); }); maj();
  });
})();
