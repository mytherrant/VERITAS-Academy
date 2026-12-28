/* Dénombrement de 2nde A (rangs 26 à 28), gabarit des leçons APPROFONDIES (16/11/2026) :
   situation-problème, indices, planches 2D et 3D, dénouement. Leçons publiques (la 2nde est en libre accès). */
(function () {
  "use strict";
  var NUIT = "#001136", BLEU = "#1E499B", OR = "#FFC93C", GRIS = "#4D5163";
  var COUL = { R: ["#FFB3B3", "#E8394B", "#B0182C", "#5E0812"], V: ["#BDF2D2", "#36B37A", "#17784D", "#093D26"], B: ["#CFE0FF", "#4F86E0", "#2155B0", "#0E2A62"], J: ["#FFF1C2", "#F2C540", "#C48A0C", "#6D4A00"] };

  /* ── dessin 2D ── */
  function defs(g) {
    var s = "<defs>";
    for (var k in COUL) { var c = COUL[k]; s += "<radialGradient id='" + g + k + "' cx='35%' cy='30%' r='75%'><stop offset='0' stop-color='" + c[0] + "'/><stop offset='.28' stop-color='" + c[1] + "'/><stop offset='.72' stop-color='" + c[2] + "'/><stop offset='1' stop-color='" + c[3] + "'/></radialGradient>"; }
    s += "<linearGradient id='" + g + "verre' x1='0' x2='1'><stop offset='0' stop-color='#EAF6FB' stop-opacity='.95'/><stop offset='.45' stop-color='#D6EBF3' stop-opacity='.55'/><stop offset='1' stop-color='#9CC3D4' stop-opacity='.8'/></linearGradient>";
    s += "<linearGradient id='" + g + "bois' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#D9A86A'/><stop offset='.5' stop-color='#B9824A'/><stop offset='1' stop-color='#8A5A2D'/></linearGradient>";
    s += "<linearGradient id='" + g + "sac' x1='0' x2='1'><stop offset='0' stop-color='#F4E3C3'/><stop offset='.5' stop-color='#E2C896'/><stop offset='1' stop-color='#B8975E'/></linearGradient>";
    s += "<radialGradient id='" + g + "omb'><stop offset='0' stop-color='#001136' stop-opacity='.26'/><stop offset='1' stop-color='#001136' stop-opacity='0'/></radialGradient>";
    s += "<marker id='" + g + "fl' markerWidth='10' markerHeight='10' refX='7' refY='5' orient='auto'><path d='M0 1L8 5L0 9Z' fill='" + BLEU + "'/></marker>";
    s += "<marker id='" + g + "flo' markerWidth='10' markerHeight='10' refX='7' refY='5' orient='auto'><path d='M0 1L8 5L0 9Z' fill='#C2540A'/></marker>";
    return s + "</defs>";
  }
  function boule(g, x, y, c, lab, r) {
    r = r || 11;
    return "<ellipse cx='" + (x + 1) + "' cy='" + (y + r * .95) + "' rx='" + (r * .9) + "' ry='" + (r * .28) + "' fill='url(#" + g + "omb)'/>" +
      "<circle cx='" + x + "' cy='" + y + "' r='" + r + "' fill='url(#" + g + c + ")'/>" +
      "<ellipse cx='" + (x - r * .35) + "' cy='" + (y - r * .45) + "' rx='" + (r * .32) + "' ry='" + (r * .2) + "' fill='#fff' opacity='.7' transform='rotate(-30 " + (x - r * .35) + " " + (y - r * .45) + ")'/>" +
      (lab ? "<text x='" + x + "' y='" + (y + r * .36) + "' text-anchor='middle' font-size='" + (r * .92).toFixed(1) + "' font-weight='800' fill='#fff'>" + lab + "</text>" : "");
  }
  function fantome(x, y, r) { return "<circle cx='" + x + "' cy='" + y + "' r='" + (r || 11) + "' fill='none' stroke='#8A96A8' stroke-width='1.5' stroke-dasharray='3 3'/>"; }
  var NID = [[20, 141], [43, 141], [66, 141], [89, 141], [112, 141], [31, 119], [54, 119], [77, 119], [100, 119], [43, 97], [66, 97], [89, 97]];
  /* urne en verre : contenu = liste de [couleur, étiquette] ; caches = indices des boules sorties */
  function urne(g, tx, ty, sc, contenu, caches) {
    caches = caches || [];
    var corps = "M17 30C7 30 2 40 2 55L2 136C2 149 12 156 27 156L105 156C120 156 130 149 130 136L130 55C130 40 125 30 115 30Z", b = "";
    contenu.forEach(function (x, i) { var p = NID[i]; b += caches.indexOf(i) >= 0 ? fantome(p[0], p[1]) : boule(g, p[0], p[1], x[0], x[1]); });
    return "<g transform='translate(" + tx + " " + ty + ") scale(" + sc + ")'><ellipse cx='66' cy='158' rx='76' ry='9' fill='url(#" + g + "omb)'/>" +
      "<path d='" + corps + "' fill='url(#" + g + "verre)'/>" + b +
      "<path d='" + corps + "' fill='none' stroke='#86AEBF' stroke-width='2'/><ellipse cx='66' cy='30' rx='54' ry='8' fill='#EEF8FB' fill-opacity='.85' stroke='#86AEBF' stroke-width='2'/>" +
      "<path d='M10 52V134' stroke='#fff' stroke-width='6' stroke-linecap='round' opacity='.55'/><path d='M120 60V120' stroke='#fff' stroke-width='2.5' stroke-linecap='round' opacity='.5'/></g>";
  }
  function support(g, tx, ty, items) {
    var s = "<g transform='translate(" + tx + " " + ty + ")'><ellipse cx='" + (items.length * 20 + 2) + "' cy='44' rx='" + (items.length * 24) + "' ry='7' fill='url(#" + g + "omb)'/><rect x='0' y='14' width='" + (items.length * 40 + 4) + "' height='28' rx='8' fill='url(#" + g + "bois)' stroke='#7A4F27'/><path d='M6 20h" + (items.length * 40 - 8) + "' stroke='#F1C98F' stroke-width='1.5' opacity='.7'/>";
    items.forEach(function (it, i) { var x = 22 + i * 40; s += "<ellipse cx='" + x + "' cy='24' rx='15' ry='6' fill='#5C3818' opacity='.7'/>" + boule(g, x, 13, it[0], it[1], 13) + "<circle cx='" + x + "' cy='55' r='9' fill='" + NUIT + "'/><text x='" + x + "' y='59' text-anchor='middle' fill='#fff' font-size='11' font-weight='800'>" + (i + 1) + "</text>"; });
    return s + "</g>";
  }
  function sac(g, tx, ty, items) {
    var s = "<g transform='translate(" + tx + " " + ty + ")'><ellipse cx='45' cy='92' rx='52' ry='8' fill='url(#" + g + "omb)'/><path d='M18 22C4 40 0 62 6 78C12 92 78 92 84 78C90 62 86 40 72 22Z' fill='url(#" + g + "sac)' stroke='#8B6B37' stroke-width='2'/><path d='M22 24C30 30 60 30 68 24' fill='none' stroke='#8B6B37' stroke-width='2'/><path d='M30 26C28 14 36 8 45 8S62 14 60 26' fill='none' stroke='#A3824A' stroke-width='3'/>";
    var P = [[30, 62], [58, 62], [44, 42]];
    items.forEach(function (it, i) { s += boule(g, P[i][0], P[i][1], it[0], it[1], 13); });
    return s + "</g>";
  }
  function svg(w, h, alt, g, corps) {
    return "<svg viewBox='0 0 " + w + " " + h + "' role='img' aria-label='" + alt + "' font-family='Inter,Arial,sans-serif'><rect width='" + w + "' height='" + h + "' fill='#fff'/>" + defs(g) + corps + "<text x='" + (w - 6) + "' y='" + (h - 5) + "' font-size='8' text-anchor='end' fill='#8A93A6'>Planche VÉRITAS</text></svg>";
  }
  function txt(x, y, t, o) { o = o || {}; return "<text x='" + x + "' y='" + y + "' font-size='" + (o.s || 13) + "' font-weight='" + (o.w || 700) + "' text-anchor='" + (o.a || "middle") + "' fill='" + (o.c || NUIT) + "'>" + t + "</text>"; }

  function urne3D(contenu, sorties, cibles) {
    var o = [{ f: "boite", c: [30, -4, 0], d: [460, 8, 220], coul: "#D9C7A0", dessus: "#E3D3AE" },
      { f: "cylindre", c: [-110, 0, 0], r: 72, h: 8, n: 28, coul: "#A9D0DE", dessus: "#C9E4EE" }];
    var P = [[-140, 22, -26], [-110, 22, 30], [-80, 22, -26], [-138, 22, 28], [-82, 22, 30], [-110, 22, -2], [-124, 56, 8], [-96, 56, -12], [-110, 56, 30], [-110, 88, 0]];
    contenu.forEach(function (c, i) {
      var k = sorties.indexOf(i), b = { f: "sphere", c: P[i], r: 15, n: 12, m: 8, coul: c };
      if (k >= 0) b.ec = [cibles[k][0] - P[i][0], cibles[k][1] - P[i][1], cibles[k][2] - P[i][2]];
      o.push(b);
    });
    o.push({ f: "cylindre", c: [-110, 4, 0], r: 74, h: 150, n: 32, coul: "#CFE9F3", op: 0.2, double: true });
    o.push({ f: "cylindre", c: [-110, 150, 0], r: 77, h: 6, n: 32, coul: "#BFE1EE", op: 0.55, double: true });   /* col de l'urne */
    return o;
  }
  function plateau3D(o, n, x0) { /* support à places numérotées, à droite de l'urne */
    o.push({ f: "boite", c: [x0 + (n - 1) * 25, 8, 40], d: [n * 50 + 10, 16, 56], coul: "#B07A44", dessus: "#C98E55" });
    return o;
  }


  function q(qq, bonne, f1, f2, e) { return { q: qq, r: [bonne, f1, f2], b: 0, e: e }; }

  /* ── r26 : diagramme de Venn, tableau à double entrée ── */
  /* (leçon intermédiaire : source privée) */

  /* ── r27 : arbre de choix, arbre des parties ── */
  /* (leçon intermédiaire : source privée) */

  /* ── r28 : activité d'intégration ── */
  /* (leçon intermédiaire : source privée) */
})();
