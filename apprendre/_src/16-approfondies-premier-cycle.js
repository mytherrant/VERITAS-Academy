/* Leçons APPROFONDIES — premier cycle, lot 1 (17/11/2026) : critères de divisibilité (6e), PGCD (5e),
   décomposition en facteurs premiers (4e). Même gabarit que 11-approfondies-lot4.js : situation de vie suivie partie
   après partie, hypothèses tranchées, planches 2D et 3D, simulation, situation résolue, quiz de 10 questions.
   Remplacement EN PLACE des versions courtes (05-sciences-2.js, 06-premieres-lecons.js) : même identifiant, même rang,
   fiche APC et « examen » repris. Les simulations sont déclarées à la fin du fichier (VRT_A). */
(function () {
  "use strict";
  var NUIT = "#001136", BLEU = "#1E499B", GRIS = "#4D5163", VERT = "#17784D", ORANGE = "#C2540A";

  /* ── outils de dessin 2D ── */
  function txt(x, y, t, o) {
    o = o || {};
    return "<text x='" + x + "' y='" + y + "' text-anchor='" + (o.a || "middle") + "' font-size='" + (o.s || 12) + "' font-weight='" + (o.w || 700) + "' fill='" + (o.c || NUIT) + "'" + (o.i ? " font-style='italic'" : "") + ">" + t + "</text>";
  }
  function lin(id, cs, vertical) {
    var s = "<linearGradient id='" + id + "'" + (vertical ? " x1='0' y1='0' x2='0' y2='1'" : "") + ">";
    cs.forEach(function (c, i) { s += "<stop offset='" + (i / (cs.length - 1)).toFixed(2) + "' stop-color='" + c + "'/>"; });
    return s + "</linearGradient>";
  }
  function rad(id, cs) {
    var s = "<radialGradient id='" + id + "' cx='35%' cy='30%' r='75%'>";
    cs.forEach(function (c, i) { s += "<stop offset='" + (i / (cs.length - 1)).toFixed(2) + "' stop-color='" + c + "'/>"; });
    return s + "</radialGradient>";
  }
  function omb(id) { return "<radialGradient id='" + id + "'><stop offset='0' stop-color='#001136' stop-opacity='.28'/><stop offset='1' stop-color='#001136' stop-opacity='0'/></radialGradient>"; }
  function fleche(id, c) { return "<marker id='" + id + "' markerWidth='10' markerHeight='10' refX='7' refY='5' orient='auto'><path d='M0 1L8 5L0 9Z' fill='" + c + "'/></marker>"; }
  function svg(w, h, alt, defs, corps) {
    return "<svg viewBox='0 0 " + w + " " + h + "' role='img' aria-label='" + alt + "' font-family='Inter,Arial,sans-serif'><rect width='" + w + "' height='" + h + "' fill='#fff'/><defs>" + defs + "</defs>" + corps +
      "<text x='" + (w - 6) + "' y='" + (h - 5) + "' font-size='8' text-anchor='end' fill='#8A93A6'>Planche VÉRITAS</text></svg>";
  }
  function alea(g) { return function () { g = (g * 16807) % 2147483647; return (g - 1) / 2147483646; }; }
  function ancien(id) { return window.VRT_LECONS[id]; }
  function remplacer(id, o) {
    var a = ancien(id);
    if (a) ["apc", "examen", "rang", "cle", "scenes"].forEach(function (k) { if (a[k] != null && o[k] == null) o[k] = a[k]; });
    VRT_L(id, o);
    if (a) o.ordre = a.ordre;
  }
  function q(qq, bonne, f1, f2, e) { return { q: qq, r: [bonne, f1, f2], b: 0, e: e }; }
  function partie(old, i) { return old && old.parties[i] ? old.parties[i].html : ""; }
  /* silhouette debout (y = centre de la tête), environ 92 px de haut */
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

  /* ═══════════════════════ 6e MATHS — LES CRITÈRES DE DIVISIBILITÉ ═══════════════════════ */
  var V_OLD = ancien("6e-maths-divisibilite");
  /* un beignet doré (2D) */
  function beignet(id, x, y, r) {
    return "<g transform='translate(" + x + " " + y + ")'><ellipse cx='0' cy='" + (r * .7) + "' rx='" + r + "' ry='" + (r * .28) + "' fill='url(#" + id + "o)'/><circle r='" + r + "' fill='url(#" + id + "b)'/><circle cx='" + (-r * .3) + "' cy='" + (-r * .35) + "' r='" + (r * .28) + "' fill='#fff' opacity='.35'/></g>";
  }
  function defsBeignet(id) { return rad(id + "b", ["#F6C66A", "#D98A2B", "#9A5418"]) + omb(id + "o"); }
  /* un sachet transparent fermé, avec n beignets visibles */
  function sachet(id, x, y, n, lab) {
    var s = "<g transform='translate(" + x + " " + y + ")'><path d='M4 10Q0 60 6 86H70Q76 60 72 10Z' fill='#EAF4FB' fill-opacity='.85' stroke='#8FB3CF'/><path d='M14 6h48l-4 8H18z' fill='#C62828'/>", i;
    for (i = 0; i < Math.min(n, 10); i++) s += beignet(id, 18 + (i % 3) * 20, 30 + Math.floor(i / 3) * 16, 8);
    return s + (lab ? txt(38, 102, lab, { s: 11.5, c: GRIS }) : "") + "</g>";
  }
  /* boulier 3D : une tige par chiffre de 1 260, autant de perles que la valeur du chiffre */
  function boulier3D() {
    var o = [], chiffres = [1, 2, 6, 0], coul = ["#C62828", "#1E499B", "#17784D", "#8A93A6"], i, k;
    o.push({ f: "boite", c: [0, -8, 0], d: [460, 14, 150], coul: "#7A4A22", dessus: "#A8703A" });
    o.push({ f: "boite", c: [-215, 90, 0], d: [16, 190, 24], coul: "#8A5A2D", dessus: "#B07A43" });
    o.push({ f: "boite", c: [215, 90, 0], d: [16, 190, 24], coul: "#8A5A2D", dessus: "#B07A43" });
    o.push({ f: "boite", c: [0, 188, 0], d: [446, 12, 24], coul: "#8A5A2D", dessus: "#B07A43" });
    for (i = 0; i < 4; i++) {
      var x = -150 + i * 100;
      o.push({ f: "cylindre", c: [x, 0, 0], r: 3, h: 182, n: 10, coul: "#C9CDD4", dessus: "#E3E6EA" });
      for (k = 0; k < chiffres[i]; k++) o.push({ f: "sphere", c: [x, 14 + k * 26, 0], r: 12.5, coul: coul[i], ec: [0, k * 6, 0] });
    }
    return o;
  }

  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 5e MATHS — LE PGCD DE DEUX ENTIERS ═══════════════════════ */
  var P_OLD = ancien("5e-maths-pgcd");
  /* sol de la classe (360 × 240 cm) pavé de dalles carrées de côté c, vu de dessus ; échelle k px / cm */
  function sol2D(x, y, c, k, lab) {
    var W = 360 * k, H = 240 * k, s = "<g transform='translate(" + x + " " + y + ")'><rect width='" + W + "' height='" + H + "' fill='#F3EEE6' stroke='" + NUIT + "' stroke-width='2'/>", i, j, nx = 360 / c, ny = 240 / c;
    for (i = 0; i < Math.ceil(nx); i++) for (j = 0; j < Math.ceil(ny); j++) {
      var w = Math.min(c, 360 - i * c) * k, h = Math.min(c, 240 - j * c) * k, coupe = w < c * k - 0.1 || h < c * k - 0.1;
      s += "<rect x='" + (i * c * k).toFixed(1) + "' y='" + (j * c * k).toFixed(1) + "' width='" + w.toFixed(1) + "' height='" + h.toFixed(1) + "' fill='" + (coupe ? "#F6C9B8" : ((i + j) % 2 ? "#D7C4A3" : "#E8D9BC")) + "' stroke='#9E8763' stroke-width='1'/>";
    }
    return s + (lab ? txt(W / 2, H + 18, lab, { s: 12.5 }) : "") + "</g>";
  }
  function carrelage3D() {
    var o = [], c = 120, i, j;
    o.push({ f: "boite", c: [0, -10, 0], d: [400, 10, 280], coul: "#8F8A80", dessus: "#B9B3A8", div: false });
    for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) {
      o.push({ f: "boite", c: [-120 + i * c, 0, -60 + j * c], d: [c - 4, 6, c - 4], coul: "#B79A6E", dessus: (i + j) % 2 ? "#D7C4A3" : "#EADCBF", div: false, ec: [0, 30 + (i + j) * 18, 0] });
    }
    return o;
  }

  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 4e MATHS — DÉCOMPOSITION EN PRODUIT DE FACTEURS PREMIERS ═══════════════════════ */
  var F_OLD = ancien("4e-maths-facteurs-premiers");
  /* une formation rectangulaire de n rangées de m élèves (2D, vue de dessus) */
  function formation2D(x, y, n, m, pas, coul) {
    var s = "<g transform='translate(" + x + " " + y + ")'>", i, j;
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) s += "<circle cx='" + (j * pas).toFixed(1) + "' cy='" + (i * pas).toFixed(1) + "' r='" + (pas * 0.36).toFixed(1) + "' fill='" + coul + "'/>";
    return s + "</g>";
  }
  /* défilé 3D : 18 rangées de 20 élèves (casquettes et chemises) */
  function defile3D() {
    var o = [], i, j, n = 18, m = 20, e = 18;
    o.push({ f: "boite", c: [0, -6, 0], d: [m * e + 60, 6, n * e + 60], coul: "#7E8A6A", dessus: "#9AA884" });
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) {
      var x = (j - (m - 1) / 2) * e, z = (i - (n - 1) / 2) * e, ec = [0, 0, (i - (n - 1) / 2) * 3];
      o.push({ f: "cylindre", c: [x, 0, z], r: 5, h: 16, n: 8, coul: i % 2 ? "#2F6DB5" : "#F2F4F7", dessus: "#E3E6EA", ec: ec });
      o.push({ f: "sphere", c: [x, 21, z], r: 4.6, coul: "#6B4226", ec: ec });
    }
    o.push({ f: "boite", c: [0, 26, -(n * e) / 2 - 50], d: [160, 52, 20], coul: "#C62828", dessus: "#E04848" });
    return o;
  }

  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ SIMULATIONS ═══════════════════════ */
  function $(el, s) { return el.querySelector(s); }
  function curseur(lib, min, max, pas, val, unite) {
    return "<label class='labo-c'><span>" + lib + " : <b data-v>" + val + "</b>" + (unite || "") + "</span><input type='range' min='" + min + "' max='" + max + "' step='" + pas + "' value='" + val + "'></label>";
  }

  /* Divisibilité : emballer les beignets en sachets de b */
  VRT_A("6e-maths-divisibilite", 0, "Emballe les beignets : reste-t-il quelque chose ?", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:8px 18px'>" + curseur("Beignets", 10, 1500, 1, 1260) + curseur("Beignets par sachet", 2, 12, 1, 9) + "</div><svg viewBox='0 0 640 120' class='an-svg' data-s></svg><p class='labo-r' data-r></p>";
    var I = el.querySelectorAll("input"), V = el.querySelectorAll("[data-v]"), sv = $(el, "[data-s]");
    function crit(a, b) {
      var u = a % 10, som = String(a).split("").reduce(function (x, c) { return x + (+c); }, 0);
      if (b === 2) return "dernier chiffre " + u + (u % 2 ? " (impair)" : " (pair)");
      if (b === 5) return "dernier chiffre " + u;
      if (b === 10) return "dernier chiffre " + u;
      if (b === 3 || b === 9) return "somme des chiffres " + som;
      return "pas de critère au programme : on pose la division";
    }
    function maj() {
      var a = +I[0].value, b = +I[1].value, qq = Math.floor(a / b), r = a % b, s = "<defs>" + rad("dsb", ["#F6C66A", "#D98A2B", "#9A5418"]) + "</defs>", k, n = Math.min(qq, 28);
      V[0].textContent = a; V[1].textContent = b;
      for (k = 0; k < n; k++) s += "<rect x='" + (8 + (k % 15) * 42) + "' y='" + (8 + Math.floor(k / 15) * 44) + "' width='36' height='38' rx='7' fill='#EAF4FB' stroke='#8FB3CF'/><circle cx='" + (26 + (k % 15) * 42) + "' cy='" + (27 + Math.floor(k / 15) * 44) + "' r='9' fill='url(#dsb)'/>";
      for (k = 0; k < r; k++) s += "<circle cx='" + (16 + k * 22) + "' cy='108' r='8' fill='url(#dsb)'/>";
      sv.innerHTML = s + (qq > n ? "<text x='632' y='108' font-size='12' font-weight='700' text-anchor='end' fill='" + GRIS + "'>… " + qq + " sachets en tout</text>" : "");
      $(el, "[data-r]").innerHTML = (r ? "<b>" + a + " n'est pas divisible par " + b + "</b> : il reste " + r + " beignet" + (r > 1 ? "s" : "") + "." : "<b>" + a + " est divisible par " + b + "</b> : " + qq + " sachets, reste 0.") + " Critère : " + crit(a, b) + ".";
    }
    I[0].addEventListener("input", maj); I[1].addEventListener("input", maj); maj();
  });

  /* PGCD : choisir la taille des dalles */
  VRT_A("5e-maths-pgcd", 0, "Choisis la taille des dalles", function (el) {
    var T = [10, 20, 30, 40, 45, 60, 72, 80, 90, 120, 180, 240];
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:6px' data-b>" + T.map(function (t) { return "<button type='button' class='btn-l' data-t='" + t + "'>" + t + " cm</button>"; }).join("") + "</div><svg viewBox='0 0 640 290' class='an-svg' data-s></svg><p class='labo-r' data-r>Touche une taille de dalle.</p>";
    var sv = $(el, "[data-s]");
    function maj(c) {
      sv.innerHTML = sol2D(140, 10, c, 1).replace("<g transform='translate(140 10)'>", "<g transform='translate(140 10) scale(1)'>");
      el.querySelectorAll("[data-t]").forEach(function (b) { b.classList.toggle("on", +b.getAttribute("data-t") === c); b.setAttribute("aria-pressed", +b.getAttribute("data-t") === c ? "true" : "false"); });
      var ok = 360 % c === 0 && 240 % c === 0, n = ok ? (360 / c) * (240 / c) : 0;
      $(el, "[data-r]").innerHTML = ok ? "<b>" + c + " cm tombe juste</b> : " + (360 / c) + " × " + (240 / c) + " = " + n + " dalles, " + (n * 1500).toLocaleString("fr-FR") + " F de pose." + (c === 120 ? " <b>C'est le PGCD : la plus grande dalle possible.</b>" : " Une dalle plus grande tomberait-elle juste ?")
        : "<b>" + c + " cm ne tombe pas juste</b> : " + (360 % c ? "360 = " + c + " × " + Math.floor(360 / c) + " + " + (360 % c) : "") + (360 % c && 240 % c ? " et " : "") + (240 % c ? "240 = " + c + " × " + Math.floor(240 / c) + " + " + (240 % c) : "") + ". Les dalles roses seraient à couper.";
    }
    el.querySelectorAll("[data-t]").forEach(function (b) { b.addEventListener("click", function () { maj(+b.getAttribute("data-t")); }); });
    maj(60);
  });

  /* Facteurs premiers : l'arbre d'un nombre au choix et ses dispositions */
  VRT_A("4e-maths-facteurs-premiers", 1, "Décompose un nombre : l'arbre se construit tout seul", function (el) {
    el.innerHTML = curseur("Nombre d'élèves", 2, 600, 1, 360) + "<svg viewBox='0 0 640 120' class='an-svg' data-s></svg><p class='labo-r' data-r></p>";
    var I = $(el, "input"), V = $(el, "[data-v]"), sv = $(el, "[data-s]"), SUP = { 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
    function maj() {
      var n = +I.value, x = n, d = 2, f = [], steps = [], s = "";
      V.textContent = n;
      while (x > 1) { if (x % d === 0) { steps.push([x, d]); f.push(d); x /= d; } else d++; }
      steps.forEach(function (st, k) {
        var xx = 14 + k * 70; if (xx > 600) return;
        s += "<rect x='" + xx + "' y='18' width='60' height='34' rx='8' fill='#fff' stroke='" + BLEU + "'/><text x='" + (xx + 30) + "' y='41' font-size='14' font-weight='700' text-anchor='middle' fill='" + NUIT + "'>" + st[0] + "</text>";
        s += "<circle cx='" + (xx + 30) + "' cy='84' r='16' fill='" + VERT + "'/><text x='" + (xx + 30) + "' y='89' font-size='13' font-weight='700' text-anchor='middle' fill='#fff'>" + st[1] + "</text><path d='M" + (xx + 30) + " 52V68' stroke='#9AA4B6' stroke-width='2'/>";
      });
      sv.innerHTML = s;
      var c = {}; f.forEach(function (p) { c[p] = (c[p] || 0) + 1; });
      var ecr = Object.keys(c).map(function (p) { return p + (c[p] > 1 ? (SUP[c[p]] || "^" + c[p]) : ""); }).join(" × ");
      var nd = Object.keys(c).reduce(function (a, p) { return a * (c[p] + 1); }, 1);
      var pres = 1; for (var k = 1; k * k <= n; k++) if (n % k === 0) pres = k;
      $(el, "[data-r]").innerHTML = "<b>" + n + " = " + (f.length === 1 ? n + " (nombre premier)" : ecr) + "</b> · " + nd + " diviseurs, donc " + nd + " dispositions · la plus proche du carré : <b>" + pres + " rangées de " + (n / pres) + "</b>" + (f.length === 1 ? " · un nombre premier ne se range qu'en une seule ligne !" : "");
    }
    I.addEventListener("input", maj); maj();
  });
})();
