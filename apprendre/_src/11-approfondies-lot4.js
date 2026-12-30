/* Leçons APPROFONDIES — lot 4 (17/11/2026) : aimants (4e), osmose (Tle D), expérience de Rutherford et mesure (2nde C),
   division euclidienne (5e). Gabarit de 07-lecons-approfondies.js : situation de vie suivie partie après partie,
   hypothèses tranchées, planches 2D et 3D, labo ou simulation, situation résolue (denouement), quiz de 10 questions.
   Ces leçons remplacent EN PLACE les versions courtes des fichiers 05 et 06 (même identifiant, même rang dans la
   liste ; fiche APC et « examen » repris). Les simulations sont déclarées à la fin du fichier (VRT_A). */
(function () {
  "use strict";
  var NUIT = "#001136", BLEU = "#1E499B", GRIS = "#4D5163", ROUGE = "#D9472B", VERT = "#17784D", NS = "http://www.w3.org/2000/svg";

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
  /* générateur pseudo-aléatoire à graine fixe : les dessins (et les pages statiques) restent identiques d'une construction à l'autre */
  function alea(g) { return function () { g = (g * 16807) % 2147483647; return (g - 1) / 2147483646; }; }
  /* une mangue mûre (2D) */
  function mangue(id, x, y, r, a) {
    return "<g transform='translate(" + x + " " + y + ") rotate(" + (a || 0) + ")'><ellipse cx='1' cy='" + (r * .9) + "' rx='" + (r * .9) + "' ry='" + (r * .25) + "' fill='url(#" + id + "o)'/><ellipse rx='" + r + "' ry='" + (r * .78) + "' fill='url(#" + id + "m)'/>" +
      "<ellipse cx='" + (-r * .35) + "' cy='" + (-r * .3) + "' rx='" + (r * .3) + "' ry='" + (r * .16) + "' fill='#fff' opacity='.55' transform='rotate(-25)'/><path d='M" + (r * .85) + " " + (-r * .25) + "l" + (r * .3).toFixed(1) + " " + (-r * .3).toFixed(1) + "' stroke='#5B3A12' stroke-width='" + (r > 7 ? 1.4 : 1) + "' fill='none'/></g>";
  }
  function defsMangue(id) { return rad(id + "m", ["#FFE07A", "#F7B32B", "#E07A1F", "#7A9A2E"]) + omb(id + "o"); }

  /* reprendre une leçon existante : même rang dans la liste, fiche APC et lien d'examen conservés */
  function ancien(id) { return window.VRT_LECONS[id]; }
  function remplacer(id, o) {
    var a = ancien(id);
    if (a) ["apc", "examen", "rang", "cle"].forEach(function (k) { if (a[k] != null && o[k] == null) o[k] = a[k]; });
    VRT_L(id, o);
    if (a) o.ordre = a.ordre;
  }
  function q(qq, bonne, f1, f2, e) { return { q: qq, r: [bonne, f1, f2], b: 0, e: e }; }

  /* ═══════════════════════ 4e PCT — LES AIMANTS ET LEURS PÔLES ═══════════════════════ */
  /* champ d'un aimant droit (pôle N en (xn, yn), pôle S en (xs, ys)) : somme de deux « charges magnétiques » */
  function champ(px, py, xn, yn, xs, ys) {
    var dx = px - xn, dy = py - yn, d = Math.pow(dx * dx + dy * dy, 1.5) + 1e-6, ex = dx / d, ey = dy / d;
    dx = px - xs; dy = py - ys; d = Math.pow(dx * dx + dy * dy, 1.5) + 1e-6; ex -= dx / d; ey -= dy / d;
    return [ex, ey];
  }
  function aimant2D(id, x, y, L, H) {
    return "<ellipse cx='" + (x + L / 2) + "' cy='" + (y + H + 6) + "' rx='" + (L * .55) + "' ry='7' fill='url(#" + id + "o)'/>" +
      "<rect x='" + x + "' y='" + y + "' width='" + (L / 2) + "' height='" + H + "' rx='5' fill='url(#" + id + "r)'/><rect x='" + (x + L / 2) + "' y='" + y + "' width='" + (L / 2) + "' height='" + H + "' rx='5' fill='url(#" + id + "b)'/>" +
      "<rect x='" + (x + 6) + "' y='" + (y + 4) + "' width='" + (L - 12) + "' height='" + (H * .22) + "' rx='3' fill='#fff' opacity='.32'/>" +
      txt(x + L / 4, y + H / 2 + 7, "N", { s: 20, c: "#fff", w: 800 }) + txt(x + 3 * L / 4, y + H / 2 + 7, "S", { s: 20, c: "#fff", w: 800 });
  }
  function defsAimant(id) { return lin(id + "r", ["#F2836B", "#D9472B", "#9E2A14"], true) + lin(id + "b", ["#6E9BEA", "#1E499B", "#0E2A62"], true) + omb(id + "o"); }
  function boussole2D(x, y, ang, r) {
    r = r || 13;
    return "<g transform='translate(" + x + " " + y + ")'><circle r='" + (r + 2) + "' fill='#C9CFDD'/><circle r='" + r + "' fill='#FDFCF7' stroke='#8E96A6'/><g transform='rotate(" + ang.toFixed(1) + ")'><path d='M0 " + (-r + 2) + "L3.6 0L-3.6 0Z' fill='" + ROUGE + "'/><path d='M0 " + (r - 2) + "L3.6 0L-3.6 0Z' fill='#5C6478'/></g><circle r='1.8' fill='" + NUIT + "'/></g>";
  }
  var PLANCHE_SPECTRE = (function () {
    var id = "ai1", W = 640, H = 330, xn = 250, xs = 390, y0 = 165, s = "", R = alea(20261117), i;
    s += "<rect x='12' y='12' width='616' height='306' rx='14' fill='#F7F3EA' stroke='#E3DCCB'/>";
    for (i = 0; i < 2300; i++) {
      var px = 24 + R() * 592, py = 24 + R() * 282;
      if ((px > 222 && px < 418 && py > 141 && py < 189) || (py < 46 && px > 130 && px < 510)) continue;
      var e = champ(px, py, xn, y0, xs, y0), n = Math.sqrt(e[0] * e[0] + e[1] * e[1]), l = 3.2 + Math.min(4.5, n * 9000), ux = e[0] / n, uy = e[1] / n;
      var op = Math.max(0.18, Math.min(0.95, n * 26000));
      s += "<path d='M" + (px - ux * l).toFixed(1) + " " + (py - uy * l).toFixed(1) + "L" + (px + ux * l).toFixed(1) + " " + (py + uy * l).toFixed(1) + "' stroke='#2E2F36' stroke-opacity='" + op.toFixed(2) + "' stroke-width='1.3' stroke-linecap='round'/>";
    }
    s += aimant2D(id, 222, 141, 196, 48);
    [[120, 70], [520, 70], [320, 60], [120, 262], [520, 262], [320, 272], [70, 165], [570, 165]].forEach(function (p) {
      var e = champ(p[0], p[1], xn, y0, xs, y0); s += boussole2D(p[0], p[1], Math.atan2(e[1], e[0]) * 180 / Math.PI + 90, 14);
    });
    s += "<rect x='130' y='16' width='380' height='24' rx='12' fill='#fff' fill-opacity='.92' stroke='#E3DCCB'/>" + txt(320, 33, "Limaille de fer saupoudrée sur un carton posé sur l'aimant", { s: 12.5, c: GRIS, w: 600 });
    return svg(W, H, "Spectre magnétique d un aimant droit : la limaille de fer dessine des lignes qui vont du pôle Nord au pôle Sud ; les aiguilles des boussoles suivent ces lignes", defsAimant(id), s);
  })();

  function aimant3D() {
    var o = [], xn = -55, xs = 55, k;
    o.push({ f: "boite", c: [0, -6, 0], d: [470, 10, 320], coul: "#7A4A22", dessus: "#A8703A" });
    o.push({ f: "boite", c: [-45, 2, 0], d: [90, 22, 34], coul: "#D9472B", div: false });
    o.push({ f: "boite", c: [45, 2, 0], d: [90, 22, 34], coul: "#1E499B", div: false });
    for (k = 0; k < 12; k++) {
      var a = 2 * Math.PI * k / 12, cx = 150 * Math.cos(a), cz = 110 * Math.sin(a), e = champ(cx, cz, xn, 0, xs, 0), n = Math.sqrt(e[0] * e[0] + e[1] * e[1]), ux = e[0] / n, uz = e[1] / n, L = 15, w = 4, h = 9, ec = [0, 34, 0];
      o.push({ f: "cylindre", c: [cx, 0, cz], r: 19, h: 6, n: 20, coul: "#B08D57", dessus: "#FBF6E9", ec: ec });
      o.push({ f: "poly", pts: [[cx + ux * L, h, cz + uz * L], [cx - uz * w, h, cz + ux * w], [cx + uz * w, h, cz - ux * w]], coul: "#D9472B", ec: ec });
      o.push({ f: "poly", pts: [[cx - ux * L, h, cz - uz * L], [cx + uz * w, h, cz - ux * w], [cx - uz * w, h, cz + ux * w]], coul: "#E8ECF1", ec: ec });
      o.push({ f: "cylindre", c: [cx, h, cz], r: 2, h: 1.5, n: 8, coul: "#B08D57", ec: ec });
    }
    [[-150, 0, 120], [170, 0, -120], [0, 0, 140]].forEach(function (p, i) { o.push({ f: "cylindre", c: p, r: 2.2, h: 40, n: 6, axe: "x", coul: "#7F8794" }); });
    return o;
  }

  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ Tle D SVT — LES ÉCHANGES D'EAU (OSMOSE) ═══════════════════════ */
  function globule(id, x, y, k, lab) {
    /* k = 1 normal, k > 1 gonflé (sphérique), k = 0 éclaté (fantôme), k < 1 ratatiné (crénelé) */
    var s = "<g transform='translate(" + x + " " + y + ")'><ellipse cy='46' rx='42' ry='6' fill='url(#" + id + "o)'/>";
    if (k === 0) {
      s += "<circle r='38' fill='#F6C9C0' fill-opacity='.35' stroke='#C26A5A' stroke-width='1.6' stroke-dasharray='5 5'/>";
      for (var i = 0; i < 9; i++) { var a = i * 0.7; s += "<circle cx='" + (52 * Math.cos(a)).toFixed(1) + "' cy='" + (52 * Math.sin(a)).toFixed(1) + "' r='2.4' fill='#C2412F' opacity='.6'/>"; }
    } else if (k < 1) {
      var d = "";
      for (var j = 0; j <= 28; j++) { var b = 2 * Math.PI * j / 28, r = (j % 2 ? 22 : 29); d += (j ? "L" : "M") + (r * Math.cos(b) * 1.15).toFixed(1) + " " + (r * Math.sin(b)).toFixed(1); }
      s += "<path d='" + d + "Z' fill='url(#" + id + "g)' stroke='#9E2A14' stroke-width='1.5' stroke-linejoin='round'/>";
    } else if (k > 1) {
      s += "<circle r='40' fill='url(#" + id + "g)' stroke='#B4321E' stroke-width='1.6'/><ellipse cx='-12' cy='-14' rx='12' ry='7' fill='#fff' opacity='.35'/>";
    } else {
      s += "<ellipse rx='40' ry='30' fill='url(#" + id + "g)' stroke='#B4321E' stroke-width='1.6'/><ellipse rx='20' ry='12' fill='#C2412F' opacity='.45'/><ellipse cx='-14' cy='-14' rx='11' ry='5' fill='#fff' opacity='.4'/>";
    }
    return s + txt(0, 72, lab[0], { s: 12.5, c: NUIT }) + txt(0, 88, lab[1], { s: 11, w: 500, c: GRIS }) + "</g>";
  }
  function cellule3D() {
    var o = [];
    o.push({ f: "boite", c: [0, -8, 0], d: [520, 8, 220], coul: "#DDE4EE", dessus: "#EEF2F7" });
    /* cellule turgescente (à gauche) */
    o.push({ f: "boite", c: [-125, 0, 0], d: [190, 110, 120], coul: "#4CAF50", op: 0.18, div: false, ec: [0, 120, 0] });
    o.push({ f: "sphere", c: [-125, 55, 0], r: [86, 50, 54], n: 28, m: 16, coul: "#8E3B8C", op: 0.7 });
    o.push({ f: "sphere", c: [-195, 30, 30], r: 13, coul: "#6B4C9A" });
    /* cellule plasmolysée (à droite) */
    o.push({ f: "boite", c: [125, 0, 0], d: [190, 110, 120], coul: "#4CAF50", op: 0.18, div: false, ec: [0, 120, 0] });
    o.push({ f: "sphere", c: [125, 50, 0], r: [62, 38, 40], n: 28, m: 16, coul: "#BFE6B8", op: 0.45 });
    o.push({ f: "sphere", c: [125, 50, 0], r: [36, 24, 26], n: 24, m: 14, coul: "#5E1F5C", op: 0.85 });
    o.push({ f: "sphere", c: [85, 45, 22], r: 10, coul: "#6B4C9A" });
    return o;
  }
  var PLANCHE_FRITES = (function () {
    var id = "os4", X = function (c) { return 70 + c / 0.6 * 520; }, Y = function (p) { return 160 - p * 10.5; }, s = "", P = [[0, 12], [0.1, 7.5], [0.2, 3.2], [0.3, -0.6], [0.4, -4.1], [0.5, -8], [0.6, -11]], i;
    for (i = 0; i <= 6; i++) s += "<path d='M" + X(i / 10) + " 30V292' stroke='#E3E8F1'/>" + txt(X(i / 10), 310, String(i / 10).replace(".", ","), { s: 11, w: 500, c: GRIS });
    for (i = -12; i <= 12; i += 4) s += "<path d='M70 " + Y(i) + "H600' stroke='#E3E8F1'/>" + txt(62, Y(i) + 4, (i > 0 ? "+" : i < 0 ? "−" : "") + Math.abs(i), { s: 11, w: 500, c: GRIS, a: "end" });
    s += "<path d='M70 " + Y(0) + "H604' stroke='" + NUIT + "' stroke-width='1.6' marker-end='url(#" + id + "f)'/><path d='M70 296V24' stroke='" + NUIT + "' stroke-width='1.6' marker-end='url(#" + id + "f)'/>";
    s += "<rect x='70' y='30' width='" + (X(0.28) - 70) + "' height='" + (Y(0) - 30) + "' fill='#DCEBFF' opacity='.55'/><rect x='" + X(0.28) + "' y='" + Y(0) + "' width='" + (600 - X(0.28)) + "' height='" + (292 - Y(0)) + "' fill='#FCE4E0' opacity='.55'/>";
    s += txt(160, 52, "milieu hypotonique : la frite gagne de l'eau", { s: 11.5, c: BLEU, a: "start" }) + txt(360, 270, "milieu hypertonique : elle en perd", { s: 11.5, c: "#A31238", a: "start" });
    s += "<path d='M" + X(-0.0) + " " + Y(11.5) + "L" + X(0.6) + " " + Y(-11.3) + "' stroke='#C2540A' stroke-width='2.4' stroke-dasharray='7 5'/>";
    P.forEach(function (p) { s += "<circle cx='" + X(p[0]) + "' cy='" + Y(p[1]) + "' r='5.5' fill='" + BLEU + "' stroke='#fff' stroke-width='1.6'/>"; });
    s += "<circle cx='" + X(0.28) + "' cy='" + Y(0) + "' r='8' fill='none' stroke='#C2540A' stroke-width='2.4'/><path d='M" + X(0.28) + " " + Y(0) + "V292' stroke='#C2540A' stroke-dasharray='4 4'/>" + txt(X(0.28) + 6, 286, "≈ 0,28 mol/L", { s: 12.5, c: "#C2540A", a: "start" });
    s += txt(335, 330, "concentration de la solution de saccharose (mol/L)", { s: 12, c: NUIT }) + "<text transform='translate(22 160) rotate(-90)' text-anchor='middle' font-size='12' font-weight='700' fill='" + NUIT + "'>variation de masse (%)</text>";
    return svg(640, 340, "Graphique : la variation de masse des frites de pomme de terre diminue quand la concentration augmente et s annule vers 0,28 mol par litre", fleche(id + "f", NUIT), s);
  })();

  remplacer("tle-svt-osmose", {
    c: "Tle D", m: "svt", titre: "Les échanges d'eau entre la cellule et son milieu", duree: 35,
    accroche: "De l'eau distillée dans une perfusion ? L'infirmière-major dit non. Les légumes du marché expliquent pourquoi.",
    intro: "Un stage à l'hôpital et un étal du marché te servent de fil rouge : à chaque partie, un indice t'aide à trancher entre trois idées.",
    objectifs: ["définir l'osmose et les milieux hypo-, iso- et hypertoniques", "prévoir et expliquer le comportement d'une cellule animale (hémolyse)", "décrire turgescence et plasmolyse d'une cellule végétale", "déterminer expérimentalement la concentration isotonique d'un tissu"],
    enquete: {
      titre: "La perfusion et les légumes de Sandaga",
      svg: (function () {
        var id = "ossc", s = "<rect width='640' height='220' fill='#F3F8FC'/><rect x='0' y='170' width='640' height='50' fill='#E4E9F0'/>";
        s += "<rect x='60' y='30' width='6' height='150' fill='#9AA3B2'/><path d='M40 30h50' stroke='#9AA3B2' stroke-width='5'/><rect x='70' y='38' width='40' height='64' rx='8' fill='url(#" + id + "fl)' stroke='#8EA9C1'/><path d='M90 102v40c0 20 40 20 40 40' fill='none' stroke='#8EA9C1' stroke-width='3'/>" + txt(90, 72, "?", { s: 22, c: BLEU });
        s += "<rect x='140' y='120' width='70' height='14' rx='4' fill='#C7D3E3'/>" + txt(175, 156, "perfusion", { s: 11.5, c: GRIS, w: 600 });
        s += "<rect x='330' y='118' width='260' height='16' rx='3' fill='#A97D50'/><path d='M350 134v40M570 134v40' stroke='#8E6A3E' stroke-width='7'/>";
        [0, 1, 2, 3].forEach(function (i) { var x = 360 + i * 32; s += "<path d='M" + x + " 118c-6-40 4-62 10-70c6 8 16 30 10 70Z' fill='" + (i % 2 ? "#2E8B3E" : "#3FA34D") + "' stroke='#1C6B2A'/>"; });
        s += "<g fill='#5A9BD8' opacity='.8'><circle cx='370' cy='40' r='2.5'/><circle cx='392' cy='30' r='2'/><circle cx='410' cy='44' r='2.5'/><circle cx='430' cy='34' r='2'/></g>";
        [0, 1, 2].forEach(function (i) { var x = 510 + i * 22; s += "<ellipse cx='" + x + "' cy='110' rx='10' ry='7' fill='#D9F0C8' stroke='#7DAA55' transform='rotate(" + (i * 20 - 15) + " " + x + " 110)'/>"; });
        s += "<g fill='#fff' stroke='#C9CFDD'><circle cx='520' cy='92' r='2'/><circle cx='534' cy='86' r='1.6'/><circle cx='546' cy='94' r='2'/></g>";
        s += txt(400, 205, "ndolè aspergé d'eau", { s: 11.5, c: "#1C6B2A", w: 600 }) + txt(535, 205, "concombre salé", { s: 11.5, c: "#5B7A2E", w: 600 });
        return svg(640, 220, "À gauche, une perfusion avec un flacon d eau distillée ; à droite, un étal du marché : bottes de ndolè aspergées d eau et tranches de concombre salées", lin(id + "fl", ["#EAF4FB", "#CFE3F3"], true), s);
      })(),
      legende: "À Douala : le service de pédiatrie de l'hôpital Laquintinie, puis l'étal de la mère de Brenda au marché Sandaga.",
      contexte: "<p>Brenda, élève infirmière en stage dans un hôpital de Douala, doit poser une perfusion à un enfant déshydraté. Le flacon de <strong>sérum physiologique</strong> est fini ; elle propose de le remplacer par de l'<strong>eau distillée</strong>, « puisque c'est l'eau la plus pure ». L'infirmière-major l'arrête net : « Tu veux faire éclater ses globules rouges ? »</p><p>Le soir, au marché Sandaga, Brenda voit sa mère <strong>asperger d'eau</strong> ses bottes de ndolè pour qu'elles restent fermes, tandis que la voisine <strong>sale</strong> des tranches de concombre qui ramollissent et rendent leur eau.</p>",
      documents: [
        { t: "L'étiquette du sérum physiologique", html: "<p>Solution de chlorure de sodium à <strong>9 g/L</strong> (0,9 %), stérile, pour perfusion. <em>Même concentration en substances dissoutes que le plasma sanguin.</em></p>" },
        { t: "Expérience des frites de pomme de terre (TP du lycée de Bonabéri)", html: "<table class='donnees'><tr><th>Saccharose (mol/L)</th><td>0</td><td>0,1</td><td>0,2</td><td>0,3</td><td>0,4</td><td>0,5</td><td>0,6</td></tr><tr><th>Variation de masse (%)</th><td>+12</td><td>+7,5</td><td>+3,2</td><td>−0,6</td><td>−4,1</td><td>−8</td><td>−11</td></tr></table><p>Frites de même taille pesées avant et après 1 h dans chaque solution.</p>" }
      ],
      question: "Pourquoi l'eau distillée serait-elle dangereuse dans le sang, alors que l'eau rend les légumes fermes et que le sel les ramollit ?",
      tache: "Rédige pour Brenda, en dix lignes, une explication unique valable pour le sang et pour les légumes, en t'appuyant sur les deux documents.",
      hypotheses: [
        "L'eau distillée, très pure, ne peut faire de mal à aucune cellule.",
        "Le sel « brûle » les légumes, comme le ferait un acide.",
        "L'eau traverse les membranes vers le milieu le plus concentré : trop d'eau fait éclater les globules rouges, et le sel retire l'eau des légumes."
      ]
    },
    parties: [
      { t: "L'osmose, un mouvement d'eau", html:
        "<div class='def'><b>Définition</b>L'<strong>osmose</strong> est le passage de l'<strong>eau</strong> à travers une membrane <strong>semi-perméable</strong> (perméable à l'eau, pas aux substances dissoutes), du milieu le <strong>moins concentré</strong> vers le milieu le <strong>plus concentré</strong>.</div>" +
        "<ul><li>Milieu <strong>hypotonique</strong> : moins concentré que la cellule → l'eau <strong>entre</strong>.</li><li>Milieu <strong>isotonique</strong> : même concentration → pas de mouvement net.</li><li>Milieu <strong>hypertonique</strong> : plus concentré → l'eau <strong>sort</strong>.</li></ul>" +
        "<div class='astuce'><b>Pour ne pas se tromper</b>L'eau « suit » les substances dissoutes : elle va là où il y en a le plus, comme pour les diluer.</div>",
        planches: [{ type: "2D", titre: "L'osmomètre de Dutrochet", legende: "Un entonnoir fermé par une membrane semi-perméable (boyau, cellophane) contient de l'eau sucrée ; il plonge dans de l'eau pure. L'eau entre dans l'entonnoir, plus concentré : le liquide monte dans le tube de h.", svg: (function () {
          var id = "os1", s = "";
          s += "<rect x='150' y='190' width='340' height='130' rx='10' fill='url(#" + id + "eau)' stroke='#8EA9C1' stroke-width='2'/><path d='M150 210H490' stroke='#fff' stroke-width='2' opacity='.6'/>";
          s += "<path d='M240 170L280 250H360L400 170Z' fill='url(#" + id + "suc)' stroke='#6D8299' stroke-width='2'/><rect x='312' y='40' width='16' height='132' fill='url(#" + id + "suc)' stroke='#6D8299' stroke-width='1.5'/><path d='M312 172v-132M328 172v-132' stroke='#6D8299'/>";
          s += "<path d='M240 170H312M328 170H400' stroke='#6D8299' stroke-width='2'/><rect x='278' y='248' width='84' height='6' rx='2' fill='#C2540A'/>";
          s += "<path d='M300 92H340' stroke='" + NUIT + "' stroke-dasharray='3 3'/><path d='M300 150H340' stroke='" + NUIT + "' stroke-dasharray='3 3'/><path d='M350 150V92' stroke='" + NUIT + "' stroke-width='1.5' marker-end='url(#" + id + "f)' marker-start='url(#" + id + "f)'/>" + txt(362, 126, "h", { s: 15, a: "start" });
          var R = alea(5); for (var i = 0; i < 26; i++) { var x = 270 + R() * 100, y = 186 + R() * 58; if (Math.abs(x - 320) > 40 + (y - 186) * -0.55 + 20) continue; s += "<circle cx='" + x.toFixed(0) + "' cy='" + y.toFixed(0) + "' r='3.2' fill='#E39B2E'/>"; }
          [[290, 300], [320, 304], [350, 300]].forEach(function (p) { s += "<path d='M" + p[0] + " " + p[1] + "L" + (320 + (p[0] - 320) * 0.4) + " 266' fill='none' stroke='" + BLEU + "' stroke-width='2.4' marker-end='url(#" + id + "b)'/>"; });
          s += txt(140, 250, "eau pure", { s: 12.5, c: BLEU, a: "end" }) + txt(420, 160, "eau sucrée", { s: 12.5, c: "#B8741A", a: "start" }) + txt(500, 214, "membrane", { s: 12, c: "#C2540A", a: "start" }) + txt(500, 230, "semi-perméable", { s: 12, c: "#C2540A", a: "start" }) + "<path d='M496 218L364 250' stroke='#C2540A'/>";
          s += "<g transform='translate(520 60)'><circle r='3.2' fill='#E39B2E'/>" + txt(10, 4, "saccharose", { s: 11, w: 500, a: "start", c: GRIS }) + "<path d='M-6 24h20' stroke='" + BLEU + "' stroke-width='2.2' marker-end='url(#" + id + "b)'/>" + txt(20, 28, "eau", { s: 11, w: 500, a: "start", c: GRIS }) + "</g>";
          return svg(640, 340, "Osmomètre : un entonnoir d eau sucrée fermé par une membrane plonge dans de l eau pure ; le niveau monte dans le tube", lin(id + "eau", ["#E2F1FB", "#BFDDF2"], true) + lin(id + "suc", ["#FFF4D6", "#F9DFA0"], true) + fleche(id + "f", NUIT) + fleche(id + "b", BLEU), s);
        })() }],
        fil: { html: "<p>L'eau distillée ne contient presque aucune substance dissoute : face à des cellules, elle est le milieu <strong>le plus hypotonique</strong> qui soit. L'eau va donc entrer massivement dans les cellules. « Pure » ne veut pas dire « sans danger ».</p>" },
        retenir: "Osmose : l'eau traverse la membrane du moins concentré vers le plus concentré." },

      { t: "La cellule animale : le globule rouge", html:
        "<p>Le globule rouge est en équilibre dans une solution de chlorure de sodium à environ <strong>9 g/L</strong> : elle est <strong>isotonique</strong> au plasma. C'est le sérum physiologique.</p>" +
        "<ul><li>En milieu <strong>hypotonique</strong>, l'eau entre : le globule gonfle, devient sphérique puis sa membrane se rompt et l'hémoglobine s'échappe : c'est l'<strong>hémolyse</strong>.</li><li>En milieu <strong>hypertonique</strong>, l'eau sort : le globule se <strong>ratatine</strong> et se hérisse (aspect crénelé).</li></ul>" +
        "<div class='attention'><b>À l'hôpital</b>Une perfusion doit toujours être <strong>isotonique</strong> au plasma (sérum physiologique à 9 g/L, sérum glucosé à 50 g/L). Une perfusion d'eau distillée provoquerait une hémolyse massive.</div>",
        planches: [{ type: "2D", titre: "Un globule rouge dans trois milieux", legende: "Vus au microscope : à 9 g/L, le disque biconcave est intact ; dans l'eau salée à 20 g/L, il se ratatine ; à 3 g/L, il gonfle en sphère ; dans l'eau distillée, il éclate et l'hémoglobine se répand.", svg: (function () {
          var id = "os2", s = "";
          s += globule(id, 90, 110, 0.5, ["20 g/L", "hypertonique"]) + globule(id, 245, 110, 1, ["9 g/L", "isotonique"]) + globule(id, 400, 110, 1.3, ["3 g/L", "hypotonique"]) + globule(id, 555, 110, 0, ["eau distillée", "hémolyse"]);
          s += "<path d='M40 30H600' stroke='url(#" + id + "dg)' stroke-width='10' stroke-linecap='round'/>" + txt(40, 22, "plus concentré", { s: 11, w: 600, a: "start", c: "#A31238" }) + txt(600, 22, "moins concentré", { s: 11, w: 600, a: "end", c: BLEU });
          return svg(640, 220, "Quatre globules rouges : ratatiné à 20 grammes par litre, normal à 9, gonflé à 3, éclaté dans l eau distillée", rad(id + "g", ["#F9B9AA", "#E25D45", "#B4321E", "#7A1A0C"]) + omb(id + "o") + lin(id + "dg", ["#E8394B", "#F2C2C9", "#CFE0FF", "#4F86E0"]), s);
        })() }],
        fil: { html: "<p>Injectée dans une veine, l'eau distillée dilue brutalement le plasma autour des globules rouges : l'eau y entre, ils gonflent et éclatent. L'infirmière-major a raison : il faut une solution <strong>isotonique</strong>, à 9 g/L.</p>", verdicts: [[0, "rejetee", "L'eau distillée est fortement hypotonique : elle fait éclater les globules rouges (hémolyse)."]] },
        retenir: "Globule rouge : hémolyse en milieu hypotonique, ratatinement en milieu hypertonique, intact à 9 g/L de NaCl." },

      { t: "La cellule végétale : turgescence et plasmolyse", html:
        "<p>La cellule végétale est entourée d'une <strong>paroi</strong> rigide de cellulose et contient une grande <strong>vacuole</strong>. La paroi l'empêche d'éclater.</p>" +
        "<ul><li>En milieu <strong>hypotonique</strong>, la vacuole se remplit et pousse le cytoplasme contre la paroi : la cellule est <strong>turgescente</strong>, ferme.</li><li>En milieu <strong>hypertonique</strong>, la vacuole se vide, le cytoplasme se rétracte et la membrane se décolle de la paroi : c'est la <strong>plasmolyse</strong> ; le tissu devient mou.</li></ul>" +
        "<div class='methode'><b>Observer la plasmolyse au microscope</b><ol><li>Prélève un fragment d'épiderme d'oignon rouge (vacuoles colorées).</li><li>Monte-le dans l'eau : cellules turgescentes, vacuoles violettes pleines.</li><li>Remplace l'eau par de l'eau très salée : en quelques minutes, les vacuoles se contractent et se décollent des parois.</li><li>Remets de l'eau pure : la turgescence revient (déplasmolyse).</li></ol></div>",
        planches: [{ type: "3d", titre: "Deux cellules d'épiderme d'oignon rouge", legende: "À gauche, une cellule turgescente : la vacuole violette remplit la cellule. À droite, une cellule plasmolysée : la vacuole s'est contractée et le cytoplasme s'est décollé de la paroi. Le curseur soulève les parois.",
          modele: { h: 360, rx: -26, ry: 24, echelle: 0.9, alt: "Deux cellules végétales en trois dimensions, l une turgescente, l autre plasmolysée", eclate: "Soulever les parois", jouer: "Soulever les parois", objets: cellule3D(),
            etiquettes: [{ p: [-125, 60, 0], t: "Vacuole pleine" }, { p: [-125, 112, 0], t: "Paroi (cellulose)", ec: [0, 120, 0] }, { p: [125, 50, 0], t: "Vacuole contractée", cote: "d" }, { p: [175, 70, 30], t: "Cytoplasme décollé", cote: "d" }] } }],
        labo: { type: "osmose", veg: true, c: 4 },
        fil: { html: "<p>L'eau aspergée sur le ndolè est hypotonique : elle entre dans les cellules des feuilles, les vacuoles se remplissent, les cellules deviennent <strong>turgescentes</strong> et les feuilles fermes. Le sel crée autour des tranches de concombre un milieu <strong>hypertonique</strong> : l'eau sort des cellules (c'est elle qui coule dans l'assiette), elles se plasmolysent, le concombre ramollit. Aucune « brûlure » : un simple mouvement d'eau.</p>", verdicts: [[1, "rejetee", "Le sel ne brûle pas : il rend le milieu hypertonique et l'eau quitte les cellules (plasmolyse)."], [2, "validee", "Une seule loi, l'osmose, explique la perfusion et les légumes."]] },
        retenir: "Cellule végétale : turgescence en milieu hypotonique, plasmolyse en milieu hypertonique." },

      { t: "Mesurer la concentration des cellules", html:
        "<p>On peut trouver la concentration du contenu des cellules d'un tissu en cherchant la solution dans laquelle il ne gagne ni ne perd d'eau.</p>" +
        "<div class='methode'><b>Exploiter l'expérience des frites</b><ol><li>Calcule pour chaque solution la variation de masse en % : (m<sub>finale</sub> − m<sub>initiale</sub>) ÷ m<sub>initiale</sub> × 100.</li><li>Trace la variation de masse en fonction de la concentration.</li><li>Lis la concentration pour laquelle la variation est <strong>nulle</strong> : c'est la concentration <strong>isotonique</strong> au contenu des cellules.</li></ol></div>",
        planches: [{ type: "2D", titre: "Variation de masse des frites selon la concentration", legende: "Les points du document 2 s'alignent presque. La droite coupe l'axe horizontal vers 0,28 mol/L : c'est la concentration du contenu des cellules de pomme de terre.", svg: PLANCHE_FRITES }],
        fil: { html: "<p>Sous 0,28 mol/L, les frites gagnent de l'eau (milieu hypotonique) ; au-dessus, elles en perdent (hypertonique). C'est la preuve chiffrée que le sens du mouvement d'eau ne dépend que de la <strong>différence de concentration</strong> entre la cellule et son milieu.</p>", verdicts: [[2, "validee", "Le gain ou la perte d'eau change de signe à la concentration isotonique."]] },
        retenir: "Concentration isotonique = celle pour laquelle la masse du tissu ne varie pas." }
    ],
    denouement: {
      titre: "Une seule loi pour la perfusion et les légumes",
      etapes: [
        "L'eau traverse les membranes du moins concentré vers le plus concentré (indice 1).",
        "Eau distillée : hypotonique, hémolyse des globules rouges ; d'où le sérum à 9 g/L (indice 2).",
        "Légumes arrosés : turgescence ; légumes salés : plasmolyse (indice 3).",
        "Les frites changent de comportement autour de 0,28 mol/L : la concentration décide (indice 4)."
      ],
      reponse: "<p>L'eau traverse les membranes cellulaires par osmose, du milieu le moins concentré en substances dissoutes vers le plus concentré. L'eau distillée ne contient presque rien de dissous : injectée dans le sang, elle serait fortement hypotonique ; l'eau entrerait dans les globules rouges qui gonfleraient puis éclateraient (hémolyse). C'est pourquoi on perfuse une solution isotonique au plasma, le sérum physiologique à 9 g/L. Les cellules végétales obéissent à la même loi, mais leur paroi les empêche d'éclater : l'eau aspergée sur le ndolè entre dans les cellules, qui deviennent turgescentes, et les feuilles restent fermes ; le sel rend le milieu hypertonique autour du concombre, l'eau sort des cellules, qui se plasmolysent, et le concombre ramollit. L'expérience des frites le confirme : elles gagnent de l'eau sous 0,28 mol/L de saccharose et en perdent au-dessus.</p>",
      transfert: "<p>Pour conserver le poisson, les femmes de Kribi le salent abondamment avant de le fumer. En t'appuyant sur l'osmose, explique en cinq lignes pourquoi le sel empêche les bactéries de se développer.</p>"
    },
    revision: [
      "<strong>Osmose</strong> : passage de l'eau à travers une membrane semi-perméable, du moins concentré vers le plus concentré.",
      "Milieux <strong>hypo-</strong>, <strong>iso-</strong>, <strong>hypertonique</strong> : l'eau entre, ne bouge pas, sort.",
      "Globule rouge : <strong>hémolyse</strong> (hypo), ratatinement (hyper), intact à <strong>9 g/L</strong> de NaCl.",
      "Perfusion : toujours <strong>isotonique</strong> au plasma.",
      "Cellule végétale : <strong>turgescence</strong> (hypo), <strong>plasmolyse</strong> (hyper) ; la paroi empêche l'éclatement.",
      "Concentration isotonique d'un tissu : variation de masse nulle (frites : ≈ 0,28 mol/L)."
    ],
    exo: "<p>Des cellules d'épiderme d'oignon rouge sont placées dans des solutions de saccharose à 0,1 ; 0,3 et 0,6 mol/L. La concentration isotonique de ces cellules est 0,35 mol/L. Décris et explique ce qu'on observe au microscope dans chaque cas. <em>(0,1 et 0,3 : hypotoniques, cellules turgescentes ; 0,6 : hypertonique, plasmolyse.)</em></p>",
    quiz: [
      q("Dans de l'eau distillée, un globule rouge…", "gonfle puis éclate", "se ratatine", "ne change pas", "Milieu hypotonique : l'eau entre, hémolyse."),
      q("La plasmolyse s'observe en milieu…", "hypertonique", "hypotonique", "isotonique", "La vacuole perd son eau."),
      q("L'eau se déplace vers le milieu…", "le plus concentré", "le moins concentré", "le plus chaud", "C'est la définition de l'osmose."),
      q("Le sérum physiologique contient…", "9 g/L de chlorure de sodium", "90 g/L de chlorure de sodium", "de l'eau distillée", "Il est isotonique au plasma."),
      q("Pourquoi une cellule végétale n'éclate-t-elle pas en milieu hypotonique ?", "sa paroi rigide la retient", "sa vacuole est vide", "elle n'a pas de membrane", "Elle devient turgescente."),
      q("Une membrane semi-perméable laisse passer…", "l'eau mais pas les substances dissoutes", "toutes les substances", "rien du tout", "D'où le mouvement de l'eau seule."),
      q("Des tranches de concombre salées ramollissent car…", "leurs cellules perdent de l'eau", "le sel les brûle", "elles gagnent de l'eau", "Milieu hypertonique : plasmolyse."),
      q("Une frite qui garde la même masse est dans un milieu…", "isotonique", "hypotonique", "hypertonique", "Pas de mouvement net d'eau."),
      q("Une salade arrosée redevient croquante grâce à…", "la turgescence de ses cellules", "la plasmolyse", "l'hémolyse", "Ses vacuoles se remplissent."),
      q("Le contenu des cellules de pomme de terre équivaut à environ…", "0,28 mol/L de saccharose", "0 mol/L", "0,6 mol/L", "Variation de masse nulle vers 0,28 mol/L.")
    ]
  });

  /* ═══════════════════════ 2nde C CHIMIE — L'EXPÉRIENCE DE RUTHERFORD ═══════════════════════ */
  var R_OLD = ancien("2nde-c-chimie-rutherford");
  function feuille3D() {
    var o = [], k, R = alea(1911);
    o.push({ f: "boite", c: [0, -70, 0], d: [520, 8, 340], coul: "#3C4253", dessus: "#4B5266" });
    o.push({ f: "boite", c: [-215, -10, 0], d: [70, 70, 70], coul: "#6E7681", dessus: "#8A929C" });
    o.push({ f: "sphere", c: [-205, 0, 0], r: 7, coul: "#F2994A" });
    o.push({ f: "cylindre", c: [-180, 0, 0], r: 1.6, h: 175, n: 6, axe: "x", coul: "#FF7A45" });
    o.push({ f: "boite", c: [0, 0, 0], d: [2, 120, 120], coul: "#D4AF37", div: false });
    o.push({ f: "cylindre", c: [0, -50, 0], r: 230, h: 100, n: 48, coul: "#9BE3B0", op: 0.12, double: true });
    /* éclairs sur l'écran : nombreux en face, quelques-uns déviés, un rare vers l'arrière */
    for (k = 0; k < 26; k++) { var a = (R() - 0.5) * 0.25, y = (R() - 0.5) * 60; o.push({ f: "sphere", c: [229 * Math.cos(a), y, 229 * Math.sin(a)], r: 3.2, coul: "#C8FF6A" }); }
    [0.55, -0.7, 0.95, -1.2, 1.6].forEach(function (a) { o.push({ f: "sphere", c: [229 * Math.cos(a), (R() - 0.5) * 40, 229 * Math.sin(a)], r: 3.6, coul: "#C8FF6A" }); });
    o.push({ f: "sphere", c: [229 * Math.cos(2.7), 8, 229 * Math.sin(2.7)], r: 4.5, coul: "#E9FF9E" });
    /* trajectoires en pointillés : une déviée, une renvoyée */
    for (k = 1; k < 14; k++) o.push({ f: "sphere", c: [k * 15, 0, k * k * 0.9], r: 1.5, coul: "#FF7A45" });
    for (k = 1; k < 14; k++) o.push({ f: "sphere", c: [229 * Math.cos(2.7) * k / 14, 8 * k / 14, 229 * Math.sin(2.7) * k / 14], r: 1.5, coul: "#FFB347" });
    return o;
  }
  var PLANCHE_ZOOM_OR = (function () {
    var id = "ru2", s = "<rect x='12' y='12' width='616' height='296' rx='14' fill='#0F1830'/>", i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) {
      var cx = 230 + i * 62 + (j % 2) * 31, cy = 60 + j * 66;
      s += "<circle cx='" + cx + "' cy='" + cy + "' r='31' fill='url(#" + id + "nu)'/><circle cx='" + cx + "' cy='" + cy + "' r='2.6' fill='#FFD54A'/>";
    }
    function traj(d, c) { s += "<path d='" + d + "' fill='none' stroke='" + (c || "#FF8A50") + "' stroke-width='2.2' stroke-dasharray='1 0' marker-end='url(#" + id + "f)'/>"; }
    [42, 92, 160, 228, 284].forEach(function (y) { traj("M30 " + y + "H600"); });
    traj("M30 199H272Q300 201 326 214L600 270");
    traj("M30 128H250Q262 128 252 134L40 196", "#FFD54A");
    s += txt(46, 34, "particules α", { s: 12, c: "#FFB38A", a: "start" }) + txt(420, 296, "noyau d'or (agrandi 1 000 fois : il serait invisible)", { s: 11.5, w: 600, c: "#FFE08A" }) + txt(560, 34, "nuage électronique", { s: 11.5, w: 600, c: "#A9C4FF", a: "end" });
    return svg(640, 320, "Zoom sur la feuille d or : des atomes presque vides, chacun avec un noyau minuscule ; presque toutes les particules alpha passent tout droit, une est déviée, une rebondit", "<radialGradient id='" + id + "nu'><stop offset='0' stop-color='#7C9BEF' stop-opacity='.42'/><stop offset='.7' stop-color='#3A5BB8' stop-opacity='.2'/><stop offset='1' stop-color='#3A5BB8' stop-opacity='.05'/></radialGradient>" + fleche(id + "f", "#FF8A50"), s);
  })();

  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 5e MATHS — LA DIVISION EUCLIDIENNE ═══════════════════════ */
  var D_OLD = ancien("5e-maths-division-euclidienne");
  function cagette2D(id, x, y, n) {
    var s = "<g transform='translate(" + x + " " + y + ")'><ellipse cx='60' cy='70' rx='64' ry='7' fill='url(#" + id + "o)'/><rect x='0' y='8' width='120' height='58' rx='4' fill='url(#" + id + "bo)' stroke='#7A4F27'/>", i;
    for (i = 0; i < Math.min(n, 24); i++) s += mangue(id, 12 + (i % 8) * 13.7, 18 + Math.floor(i / 8) * 13, 7.5, (i * 37) % 50 - 25);
    s += "<rect x='0' y='38' width='120' height='9' fill='url(#" + id + "bo)' stroke='#7A4F27' opacity='.95'/><rect x='0' y='54' width='120' height='12' rx='3' fill='url(#" + id + "bo)' stroke='#7A4F27'/><path d='M4 42h112' stroke='#F1C98F' opacity='.6'/>";
    return s + "</g>";
  }
  function defsCagette(id) { return defsMangue(id) + lin(id + "bo", ["#E2B57A", "#C08850", "#8A5A2D"], true); }
  function cagettes3D() {
    var o = [], i, j, k, R = alea(250);
    o.push({ f: "boite", c: [0, -6, 0], d: [600, 8, 330], coul: "#8C6A45", dessus: "#B08A5E" });
    for (i = 0; i < 10; i++) {
      var col = i % 5, et = Math.floor(i / 5), cx = -200 + col * 100, cz = -50, cy = et * 46, ec = [0, et * 50, et * 40];
      [[0, 0, 0, 90, 4, 64], [0, 18, -30, 90, 32, 4], [0, 18, 30, 90, 32, 4], [-43, 18, 0, 4, 32, 64], [43, 18, 0, 4, 32, 64]].forEach(function (b) {
        o.push({ f: "boite", c: [cx + b[0], cy + b[1], cz + b[2]], d: [b[3], b[4], b[5]], coul: "#C9A576", dessus: "#E3C79C", div: false, ec: ec });
      });
      for (j = 0; j < 24; j++) { k = j % 12; o.push({ f: "sphere", c: [cx - 33 + (k % 6) * 13.2, cy + 28 + Math.floor(j / 12) * 10, cz - 18 + Math.floor(k / 6) * 26 + (R() - 0.5) * 6], r: 6.6, coul: ["#F4B63F", "#E98B2A", "#8DB33A", "#D9542B", "#F7CF4A"][Math.floor(R() * 5)], ec: ec }); }
    }
    o.push({ f: "cylindre", c: [150, 0, 100], r: 48, r2: 58, h: 22, n: 24, coul: "#2F6DB5", dessus: "#4C8AD0" });
    for (j = 0; j < 10; j++) { var a = j * 0.63, rr = j < 6 ? 30 : 10; o.push({ f: "sphere", c: [150 + rr * Math.cos(a), 26 + (j < 6 ? 0 : 10), 100 + rr * Math.sin(a)], r: 7, coul: ["#F4B63F", "#E98B2A", "#8DB33A", "#D9542B"][j % 4] }); }
    return o;
  }

  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 2nde C PHYSIQUE — MESURER ET ESTIMER L'ERREUR ═══════════════════════ */
  var M_OLD = ancien("2nde-c-physique-mesure");
  function piedCoulisse3D() {
    var o = [], i;
    o.push({ f: "boite", c: [0, -14, 0], d: [560, 6, 220], coul: "#6B4A2B", dessus: "#94693F" });
    o.push({ f: "boite", c: [10, 0, 0], d: [420, 6, 34], coul: "#C3C9D2", dessus: "#E3E7ED", div: false });
    for (i = 0; i <= 40; i++) o.push({ f: "boite", c: [-190 + i * 9.5, 3.4, -10 + (i % 5 ? 4 : 0)], d: [0.9, 0.6, i % 5 ? 8 : 16], coul: "#1B2233", div: false });
    o.push({ f: "boite", c: [-205, 0, 40], d: [14, 6, 120], coul: "#B5BCC7", dessus: "#D8DDE4", div: false });
    var ec = [44, 0, 0];
    o.push({ f: "boite", c: [-180, 0, 40], d: [14, 6, 120], coul: "#B5BCC7", dessus: "#D8DDE4", div: false, ec: ec });
    o.push({ f: "boite", c: [-140, 4, 0], d: [90, 12, 44], coul: "#9DA5B2", dessus: "#C6CCD6", div: false, ec: ec });
    for (i = 0; i <= 10; i++) o.push({ f: "boite", c: [-175 + i * 8.55, 10.4, 16], d: [0.8, 0.6, i % 5 ? 6 : 10], coul: "#1B2233", div: false, ec: ec });
    o.push({ f: "cylindre", c: [-192.5, 0, 70], r: 11, h: 30, n: 24, coul: "#B87333", dessus: "#D99A5B" });
    return o;
  }
  var PLANCHE_CIBLES = (function () {
    var id = "me2", s = "", R = alea(42);
    function cible(cx, lab, sous, dx, dy, sig) {
      var t = "<g transform='translate(" + cx + " 140)'>";
      [80, 60, 40, 20].forEach(function (r, i) { t += "<circle r='" + r + "' fill='" + (i % 2 ? "#fff" : "#EEF3FC") + "' stroke='#9FB3D8'/>"; });
      t += "<circle r='4' fill='" + ROUGE + "'/>";
      for (var k = 0; k < 9; k++) { var x = dx + (R() - 0.5) * 2 * sig, y = dy + (R() - 0.5) * 2 * sig; t += "<circle cx='" + x.toFixed(1) + "' cy='" + y.toFixed(1) + "' r='4.6' fill='" + BLEU + "' stroke='#fff' stroke-width='1.2'/>"; }
      return t + txt(0, 112, lab, { s: 13 }) + txt(0, 130, sous, { s: 11, w: 500, c: GRIS }) + "</g>";
    }
    s += cible(110, "fidèle et juste", "petite erreur aléatoire, pas de biais", 0, 0, 9) + cible(320, "fidèle mais fausse", "erreur systématique", 34, -26, 9) + cible(530, "dispersée", "grande erreur aléatoire", 0, 0, 46);
    s += txt(320, 26, "Centre rouge = valeur vraie ; points bleus = mesures répétées", { s: 12, c: GRIS, w: 600 });
    return svg(640, 290, "Trois cibles : mesures groupées au centre ; mesures groupées mais décalées (erreur systématique) ; mesures dispersées (erreur aléatoire)", "", s);
  })();

  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ SIMULATIONS (VRT_A) ═══════════════════════ */
  function $(el, s) { return el.querySelector(s); }
  function curseur(lib, min, max, pas, val, unite) {
    return "<label class='labo-c'><span>" + lib + " : <b data-v>" + val + "</b>" + (unite || "") + "</span><input type='range' min='" + min + "' max='" + max + "' step='" + pas + "' value='" + val + "'></label>";
  }
  function moinsAnimer() { try { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } }

  /* Rutherford : faisceau de particules α sur une feuille d'or (modèle de Rutherford ou de Thomson) */
  VRT_A("2nde-c-chimie-rutherford", 0, "Bombarde la feuille d'or et compte les éclairs", function (el) {
    el.innerHTML = "<canvas width='640' height='300' style='width:100%;height:auto;display:block;border-radius:12px;background:#0B1226' aria-label='Simulation : des particules alpha traversent une feuille d or'></canvas>" +
      "<div class='labo-cs' style='display:flex;flex-wrap:wrap;gap:8px;margin-top:10px'><button type='button' class='btn-l' data-go>Lancer le faisceau</button><button type='button' class='btn-l' data-mod>Modèle : Rutherford</button>" + curseur("Taille du noyau (agrandie)", 2, 10, 1, 4, "") + "</div>" +
      "<p class='labo-r' data-res></p><p class='an-note'>Le noyau est dessiné des milliers de fois trop gros pour être visible : dans la réalité, environ 1 particule sur 10 000 seulement rebondit. Passe au modèle de Thomson (charge positive étalée) : plus aucun rebond.</p>";
    var cv = $(el, "canvas"), ctx = cv.getContext("2d"), W = 640, H = 300, dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
    var thomson = false, rn = 4, V0 = 4.2, P = [], N = [], cpt = { t: 0, d: 0, r: 0 }, raf = 0, actif = false, i, j;
    function d0() { return rn * 0.12; }
    for (i = 0; i < 2; i++) for (j = 0; j < 6; j++) N.push([312 + i * 26, 30 + j * 48 + i * 24]);
    var inp = $(el, "input"), res = $(el, "[data-res]");
    inp.addEventListener("input", function () { rn = +inp.value; $(el, "[data-v]").textContent = rn; dessine(); });
    $(el, "[data-mod]").addEventListener("click", function () { thomson = !thomson; this.textContent = "Modèle : " + (thomson ? "Thomson" : "Rutherford"); cpt = { t: 0, d: 0, r: 0 }; P = []; dessine(); });
    $(el, "[data-go]").addEventListener("click", function () { actif = !actif; this.textContent = actif ? "Pause" : "Lancer le faisceau"; if (actif) boucle(); else cancelAnimationFrame(raf); });
    function nouveau() { P.push({ x: 0, y: 14 + Math.random() * (H - 28), vx: V0, vy: 0, tr: [], fin: false }); }
    /* Coulomb : distance minimale d'approche de face d0 = 2k / v0² ; Thomson : même charge étalée dans une boule de rayon R0 */
    function avance(p, T) {
      var k = d0() * V0 * V0 / 2, t = 0, R0 = 16;
      while (t < T) {
        var ax = 0, ay = 0, dmin = 1e9;
        N.forEach(function (n) {
          var dx = p.x - n[0], dy = p.y - n[1], d = Math.sqrt(dx * dx + dy * dy) + 1e-9, f;
          dmin = Math.min(dmin, d);
          f = thomson ? (d < R0 ? k * d / (R0 * R0 * R0) : k / (d * d)) : k / (d * d);
          ax += f * dx / d; ay += f * dy / d;
        });
        var dt = Math.max(0.002, Math.min(1, 0.08 * dmin / V0, T - t));
        p.vx += ax * dt; p.vy += ay * dt; p.x += p.vx * dt; p.y += p.vy * dt; t += dt;
      }
      p.tr.push([p.x, p.y]); if (p.tr.length > 70) p.tr.shift();
      if (p.x < -4 || p.x > W + 4 || p.y < -4 || p.y > H + 4) {
        p.fin = true; var ang = Math.abs(Math.atan2(p.vy, p.vx)) * 180 / Math.PI;
        if (ang > 90) cpt.r++; else if (ang > 10) cpt.d++; else cpt.t++;
      }
    }
    function dessine() {
      ctx.fillStyle = "rgba(11,18,38,1)"; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(242,201,76,.16)"; ctx.fillRect(292, 0, 64, H);
      N.forEach(function (n) {
        if (thomson) { var g = ctx.createRadialGradient(n[0], n[1], 1, n[0], n[1], 16); g.addColorStop(0, "rgba(255,120,90,.55)"); g.addColorStop(1, "rgba(255,120,90,.08)"); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(n[0], n[1], 16, 0, 7); ctx.fill(); }
        else { ctx.fillStyle = "rgba(120,150,230,.10)"; ctx.beginPath(); ctx.arc(n[0], n[1], 16, 0, 7); ctx.fill(); ctx.fillStyle = "#FFD54A"; ctx.shadowColor = "#FFD54A"; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(n[0], n[1], rn * 0.5, 0, 7); ctx.fill(); ctx.shadowBlur = 0; }
      });
      P.forEach(function (p) {
        for (var k = 1; k < p.tr.length; k++) { ctx.strokeStyle = "rgba(255,138,80," + (k / p.tr.length * 0.8).toFixed(2) + ")"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(p.tr[k - 1][0], p.tr[k - 1][1]); ctx.lineTo(p.tr[k][0], p.tr[k][1]); ctx.stroke(); }
        ctx.fillStyle = "#FFB38A"; ctx.beginPath(); ctx.arc(p.x, p.y, 2.4, 0, 7); ctx.fill();
      });
      var tot = cpt.t + cpt.d + cpt.r;
      res.innerHTML = "Particules arrivées : <b>" + tot + "</b> · traversent (moins de 10°) : <b>" + cpt.t + "</b> · déviées : <b>" + cpt.d + "</b> · renvoyées vers l'arrière : <b>" + cpt.r + "</b>";
    }
    function boucle() {
      if (Math.random() < 0.6) nouveau();
      P.forEach(function (p) { avance(p, 2); });
      P = P.filter(function (p) { return !p.fin; });
      dessine(); if (actif) raf = requestAnimationFrame(boucle);
    }
    dessine();
    if (moinsAnimer()) $(el, "[data-go]").textContent = "Lancer le faisceau (animation)";
  });

  /* Division euclidienne : ranger a mangues dans des cagettes de b */
  VRT_A("5e-maths-division-euclidienne", 0, "Range les mangues dans les cagettes", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:8px 18px'>" + curseur("Mangues (a)", 1, 300, 1, 250) + curseur("Mangues par cagette (b)", 2, 30, 1, 24) + "</div><svg viewBox='0 0 640 260' class='an-svg' data-s></svg><p class='labo-r' data-r></p>";
    var I = el.querySelectorAll("input"), V = el.querySelectorAll("[data-v]"), sv = $(el, "[data-s]"), id = "dvA";
    function maj() {
      var a = +I[0].value, b = +I[1].value, qq = Math.floor(a / b), r = a - b * qq, s = "<defs>" + defsMangue(id) + "</defs>", k, max = Math.min(qq, 24), col = 8;
      V[0].textContent = a; V[1].textContent = b;
      for (k = 0; k < max; k++) {
        var x = 8 + (k % col) * 66, y = 8 + Math.floor(k / col) * 60;
        s += "<rect x='" + x + "' y='" + y + "' width='60' height='52' rx='6' fill='#E2B57A' stroke='#8A5A2D'/><rect x='" + (x + 4) + "' y='" + (y + 4) + "' width='52' height='44' rx='4' fill='#C08850' opacity='.45'/>";
        var cc = Math.ceil(Math.sqrt(b * 1.3)), rr = Math.ceil(b / cc), dm = Math.min(46 / cc, 40 / rr);
        for (var m = 0; m < b; m++) s += "<circle cx='" + (x + 7 + dm / 2 + (m % cc) * dm).toFixed(1) + "' cy='" + (y + 6 + dm / 2 + Math.floor(m / cc) * dm).toFixed(1) + "' r='" + (dm * 0.42).toFixed(1) + "' fill='url(#" + id + "m)'/>";
      }
      if (qq > max) s += "<text x='540' y='" + (8 + Math.ceil(max / col) * 60 + 4) + "' font-size='13' font-weight='700' fill='" + GRIS + "'>… et " + (qq - max) + " de plus</text>";
      var y0 = 8 + Math.ceil(max / col) * 60 + (qq > max ? 10 : 0);
      for (k = 0; k < r; k++) s += mangue(id, 20 + (k % 30) * 20, y0 + 30 + Math.floor(k / 30) * 18, 8, k * 31);
      sv.setAttribute("viewBox", "0 0 640 " + (y0 + 34 + Math.ceil(r / 30) * 18));
      s += "<text x='8' y='" + (y0 + 14) + "' font-size='12' font-weight='700' fill='#C2540A'>" + (r ? "reste : " + r + " mangue" + (r > 1 ? "s" : "") : "reste : 0 (b divise a)") + "</text>";
      sv.innerHTML = s;
      $(el, "[data-r]").innerHTML = "<b>" + a + " = " + b + " × " + qq + " + " + r + "</b> avec " + r + " &lt; " + b + " · quotient : <b>" + qq + "</b> cagette" + (qq > 1 ? "s" : "") + " pleine" + (qq > 1 ? "s" : "") + " · reste : <b>" + r + "</b>" + (r ? " · pour tout transporter : <b>" + (qq + 1) + "</b> cagettes" : "");
    }
    I[0].addEventListener("input", maj); I[1].addEventListener("input", maj); maj();
  });

  /* Pied à coulisse : lire un vernier au 1/10 de mm */
  VRT_A("2nde-c-physique-mesure", 0, "Lis le pied à coulisse, puis vérifie ta lecture", function (el) {
    el.innerHTML = "<svg viewBox='0 0 640 190' class='an-svg' data-s></svg><div style='display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:8px'><button type='button' class='btn-l' data-n>Nouvel objet</button><label class='labo-c'><span>Ta lecture (mm)</span><input type='text' inputmode='decimal' size='6' data-l style='font:inherit;padding:6px 8px;border:1px solid #C9D2E3;border-radius:8px'></label><button type='button' class='btn-l' data-v>Vérifier</button></div><p class='labo-r' data-r>Lis les millimètres avant le zéro du vernier, puis cherche le trait du vernier aligné avec la règle.</p>";
    var sv = $(el, "[data-s]"), L = 23.7, K = 14;   /* 14 px par mm */
    function dessine() {
      var x0 = 40, s = "<defs>" + lin("pcR", ["#EEF1F5", "#C3C9D2"], true) + lin("pcV", ["#DDE2E9", "#A9B1BD"], true) + "</defs>";
      s += "<rect x='20' y='40' width='600' height='46' rx='4' fill='url(#pcR)' stroke='#7F8794'/>";
      for (var m = 0; m <= 41; m++) { var x = x0 + m * K; if (x > 615) break; var h = m % 10 ? (m % 5 ? 12 : 18) : 24; s += "<path d='M" + x + " 86V" + (86 - h) + "' stroke='#1B2233' stroke-width='1.2'/>"; if (m % 10 === 0) s += "<text x='" + x + "' y='56' font-size='12' font-weight='700' text-anchor='middle' fill='#1B2233'>" + m / 10 + "</text>"; }
      
      var xv = x0 + L * K;
      s += "<rect x='" + (xv - 18) + "' y='86' width='" + (10 * 0.9 * K + 40) + "' height='44' rx='4' fill='url(#pcV)' stroke='#7F8794'/>";
      for (var v = 0; v <= 10; v++) { var xx = xv + v * 0.9 * K; s += "<path d='M" + xx.toFixed(1) + " 86V" + (v % 5 ? 98 : 104) + "' stroke='#1B2233' stroke-width='1.2'/>"; if (v % 5 === 0) s += "<text x='" + xx.toFixed(1) + "' y='118' font-size='11' font-weight='700' text-anchor='middle' fill='#1B2233'>" + v + "</text>"; }
      s += "<rect x='20' y='86' width='16' height='80' fill='#B5BCC7' stroke='#7F8794'/><rect x='" + (xv - 18) + "' y='130' width='16' height='36' fill='#B5BCC7' stroke='#7F8794'/>";
      s += "<rect x='36' y='136' width='" + (xv - 18 - 36) + "' height='26' rx='13' fill='url(#pcCu)'/>";
      sv.innerHTML = s.replace("</defs>", lin("pcCu", ["#F0B27A", "#B87333", "#7A4A1E"], true) + "</defs>");
    }
    function nouveau() { L = Math.round((8 + Math.random() * 28) * 10) / 10; $(el, "[data-l]").value = ""; $(el, "[data-r]").textContent = "Nouvel objet serré entre les becs : à toi de lire."; dessine(); }
    $(el, "[data-n]").addEventListener("click", nouveau);
    $(el, "[data-v]").addEventListener("click", function () {
      var u = parseFloat(String($(el, "[data-l]").value).replace(",", ".")), ent = Math.floor(L + 1e-9), dix = Math.round((L - ent) * 10);
      $(el, "[data-r]").innerHTML = isNaN(u) ? "Écris un nombre, par exemple 23,7." : Math.abs(u - L) < 0.05 ? "<b>Exact : " + String(L).replace(".", ",") + " mm.</b> " + ent + " mm avant le zéro, et le trait " + dix + " du vernier est aligné." : "Pas tout à fait. Lecture correcte : <b>" + String(L).replace(".", ",") + " mm</b> (" + ent + " mm entiers, trait n° " + dix + " du vernier aligné).";
    });
    dessine();
  });

  /* Pesées répétées : moyenne et incertitude ; balance tarée ou non */
  VRT_A("2nde-c-physique-mesure", 2, "Pèse le sac autant de fois que tu veux", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:8px'><button type='button' class='btn-l' data-p>Peser le sac</button><button type='button' class='btn-l' data-b>Balance : celle de Samuel (tarée)</button><button type='button' class='btn-l' data-z>Effacer</button></div><svg viewBox='0 0 640 150' class='an-svg' data-s></svg><p class='labo-r' data-r>Appuie plusieurs fois sur « Peser le sac ».</p>";
    var M = [], com = false, sv = $(el, "[data-s]"), R = alea(7);
    function gauss() { var u = R() || 0.5, v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    function X(m) { return 40 + (m - 23.5) / 2 * 560; }
    function maj() {
      var s = "<path d='M30 100H620' stroke='" + NUIT + "' stroke-width='1.5'/>", k;
      for (k = 0; k <= 20; k++) { var m = 23.5 + k * 0.1; s += "<path d='M" + X(m) + " 100v" + (k % 5 ? 6 : 10) + "' stroke='" + NUIT + "'/>"; if (k % 5 === 0) s += "<text x='" + X(m) + "' y='124' font-size='11' text-anchor='middle' fill='" + GRIS + "'>" + m.toFixed(1).replace(".", ",") + "</text>"; }
      s += "<path d='M" + X(25) + " 30V100' stroke='#A31238' stroke-dasharray='4 4'/><text x='" + X(25) + "' y='24' font-size='11' font-weight='700' text-anchor='middle' fill='#A31238'>étiquette : 25 kg</text>";
      var cnt = {};
      M.forEach(function (m) { var key = m.toFixed(1); cnt[key] = (cnt[key] || 0) + 1; s += "<circle cx='" + X(m) + "' cy='" + (96 - cnt[key] * 9) + "' r='4.2' fill='" + (com ? ROUGE : BLEU) + "'/>"; });
      if (M.length) {
        var moy = M.reduce(function (a, b) { return a + b; }, 0) / M.length, dg = Math.max.apply(null, M.map(function (m) { return Math.abs(m - moy); }));
        s += "<rect x='" + X(moy - dg) + "' y='132' width='" + (X(moy + dg) - X(moy - dg)) + "' height='8' rx='4' fill='#C2540A' opacity='.5'/><path d='M" + X(moy) + " 128V144' stroke='#C2540A' stroke-width='2.5'/>";
        $(el, "[data-r]").innerHTML = M.length + " pesée" + (M.length > 1 ? "s" : "") + " · moyenne : <b>" + moy.toFixed(2).replace(".", ",") + " kg</b> · plus grand écart : <b>" + dg.toFixed(1).replace(".", ",") + " kg</b> · résultat : <b>m = (" + moy.toFixed(1).replace(".", ",") + " ± " + Math.max(0.1, dg).toFixed(1).replace(".", ",") + ") kg</b>" + (com ? " · ⚠️ balance non tarée : toutes les valeurs sont décalées de +0,8 kg (erreur systématique)." : "");
      } else $(el, "[data-r]").textContent = "Appuie plusieurs fois sur « Peser le sac ».";
      sv.innerHTML = s;
    }
    $(el, "[data-p]").addEventListener("click", function () { var m = Math.round((24.2 + Math.max(-0.2, Math.min(0.2, gauss() * 0.11)) + (com ? 0.8 : 0)) * 10) / 10; M.push(m); maj(); });
    $(el, "[data-b]").addEventListener("click", function () { com = !com; M = []; this.textContent = "Balance : " + (com ? "celle du commerçant (0,8 kg à vide)" : "celle de Samuel (tarée)"); maj(); });
    $(el, "[data-z]").addEventListener("click", function () { M = []; maj(); });
    maj();
  });
})();
