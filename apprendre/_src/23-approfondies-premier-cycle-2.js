/* Leçons APPROFONDIES — lot 15, 5e et 4e (18/11/2026) : subordonnée relative, Pygmées et Sao, croissance de la population (5e),
   alphabet grec (4e). Même gabarit et même mécanisme que 11-approfondies-lot4.js (remplacement EN PLACE ; ordre, clé, fiche APC,
   examen et scènes conservés ; partie « Entraînement au format de l'examen » et quiz d'origine repris). Simulations VRT_A en fin. */
(function () {
  "use strict";
  var NUIT = "#001136", BLEU = "#1E499B", GRIS = "#4D5163", VERT = "#17784D", ROUGE = "#C62828", TERRE = "#C46A2B";

  function txt(x, y, t, o) {
    o = o || {};
    return "<text x='" + x + "' y='" + y + "' text-anchor='" + (o.a || "middle") + "' font-size='" + (o.s || 12) + "' font-weight='" + (o.w || 700) + "' fill='" + (o.c || NUIT) + "'" + (o.i ? " font-style='italic'" : "") + (o.halo ? " stroke='#fff' stroke-width='3' paint-order='stroke'" : "") + ">" + t + "</text>";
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
  function fleche(id, c) { return "<marker id='" + id + "' markerWidth='10' markerHeight='10' refX='7' refY='5' orient='auto'><path d='M0 1L8 5L0 9Z' fill='" + c + "'/></marker>"; }
  function svg(w, h, alt, defs, corps) {
    return "<svg viewBox='0 0 " + w + " " + h + "' role='img' aria-label='" + alt + "' font-family='Inter,Arial,sans-serif'><rect width='" + w + "' height='" + h + "' fill='#fff'/><defs>" + defs + "</defs>" + corps +
      "<text x='" + (w - 6) + "' y='" + (h - 5) + "' font-size='8' text-anchor='end' fill='#8A93A6'>Planche VÉRITAS</text></svg>";
  }
  function ancien(id) { return window.VRT_LECONS[id]; }
  function remplacer(id, o) {
    var a = ancien(id);
    if (a) ["apc", "examen", "rang", "cle", "scenes"].forEach(function (k) { if (a[k] != null && o[k] == null) o[k] = a[k]; });
    VRT_L(id, o);
    if (a) o.ordre = a.ordre;
  }
  function q(qq, bonne, f1, f2, e) { return { q: qq, r: [bonne, f1, f2], b: 0, e: e }; }
  function partie(old, i) { return old && old.parties[i] ? old.parties[i].html : ""; }
  function bulle(x, y, w, t, c) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='30' rx='12' fill='#fff' stroke='" + (c || "#C9D2E3") + "'/>" + txt(x + w / 2, y + 20, t, { s: 11.5 }); }
  function perso(x, y, peau, habit, bas) {
    bas = bas || "#2E3445";
    return "<g transform='translate(" + x + " " + y + ")'><ellipse cx='0' cy='84' rx='18' ry='4' fill='#001136' opacity='.18'/>" +
      "<rect x='-9' y='44' width='8' height='36' rx='3' fill='" + bas + "'/><rect x='1' y='44' width='8' height='36' rx='3' fill='" + bas + "'/>" +
      "<ellipse cx='-6' cy='81' rx='7' ry='3.5' fill='#1F2328'/><ellipse cx='6' cy='81' rx='7' ry='3.5' fill='#1F2328'/>" +
      "<path d='M-13 46L-16 18C-16 13 -12 11 -6 10H6C12 11 16 13 16 18L13 46Z' fill='" + habit + "'/>" +
      "<path d='M-15 16L-20 40' stroke='" + habit + "' stroke-width='7' stroke-linecap='round'/><path d='M15 16L20 40' stroke='" + habit + "' stroke-width='7' stroke-linecap='round'/>" +
      "<circle cx='-20' cy='42' r='3.6' fill='" + peau + "'/><circle cx='20' cy='42' r='3.6' fill='" + peau + "'/>" +
      "<rect x='-3.5' y='5' width='7' height='7' fill='" + peau + "'/><ellipse cx='0' cy='-2' rx='9' ry='10.5' fill='" + peau + "'/>" +
      "<path d='M-9 -4C-10 -14 -4 -13.5 0 -13.5S10 -14 9 -4C7 -9 -7 -9 -9 -4Z' fill='#1B1410'/><ellipse cx='-9' cy='-1' rx='1.8' ry='3' fill='" + peau + "'/><ellipse cx='9' cy='-1' rx='1.8' ry='3' fill='" + peau + "'/></g>";
  }
  /* portrait en buste (arbre généalogique) */
  function portrait(x, y, peau, habit, cheveux, age) {
    var s = "<g transform='translate(" + x + " " + y + ")'><circle r='30' fill='#F4EFE4' stroke='#C9A576' stroke-width='3'/><clipPath id='pc" + x + "_" + y + "'><circle r='28'/></clipPath><g clip-path='url(#pc" + x + "_" + y + ")'>";
    s += "<path d='M-26 32C-26 14 -14 10 0 10S26 14 26 32Z' fill='" + habit + "'/><rect x='-4' y='2' width='8' height='10' fill='" + peau + "'/><ellipse cy='-6' rx='11' ry='13' fill='" + peau + "'/>";
    s += age === "vieux" ? "<path d='M-11 -10C-12 -20 -4 -21 0 -21S12 -20 11 -10C9 -14 -9 -14 -11 -10Z' fill='#D8D8D8'/>" : age === "femme" ? "<path d='M-13 -6C-15 -24 15 -24 13 -6C12 -14 -12 -14 -13 -6Z' fill='" + cheveux + "'/><path d='M-13 -14h26v-6c-6 -6 -20 -6 -26 0Z' fill='" + habit + "'/>" : "<path d='M-11 -10C-12 -20 -4 -21 0 -21S12 -20 11 -10C9 -14 -9 -14 -11 -10Z' fill='" + cheveux + "'/>";
    s += "<circle cx='-4' cy='-6' r='1.4' fill='#1B1410'/><circle cx='4' cy='-6' r='1.4' fill='#1B1410'/><path d='M-3 2q3 2 6 0' stroke='#1B1410' fill='none'/></g></g>";
    return s;
  }
  /* boucle d'exercice générique : [phrase avec ___, [bonne, autres…], explication] */
  function exercice(el, C, suivant, lib) {
    var i = 0, ok = 0;
    el.innerHTML = "<p class='labo-r' data-q style='font-size:16px'></p><div style='display:flex;gap:8px;flex-wrap:wrap' data-c></div><p class='an-note' data-e></p><p class='labo-r' data-s></p>";
    function $(s) { return el.querySelector(s); }
    function poser() {
      var c = C[i];
      $("[data-q]").innerHTML = (i + 1) + ". " + c[0].replace("___", "<b style='border-bottom:2px dashed #1E499B;padding:0 14px'>?</b>");
      $("[data-e]").textContent = ""; $("[data-s]").innerHTML = lib + " " + (i + 1) + " / " + C.length + " · score : <b>" + ok + "</b>";
      $("[data-c]").innerHTML = c[1].slice().sort().map(function (x) { return "<button type='button' class='btn-l' data-v='" + x + "'>" + x + "</button>"; }).join("");
      el.querySelectorAll("[data-v]").forEach(function (b) {
        b.addEventListener("click", function () {
          var bon = b.dataset.v === c[1][0]; if (bon) ok++;
          $("[data-q]").innerHTML = (i + 1) + ". " + c[0].replace("___", "<b style='color:" + (bon ? VERT : ROUGE) + "'>" + c[1][0] + "</b>");
          $("[data-e]").innerHTML = (bon ? "✔ " : "✘ ") + c[2];
          el.querySelectorAll("[data-v]").forEach(function (x) { x.disabled = true; });
          var nx = document.createElement("button"); nx.type = "button"; nx.className = "btn-l"; nx.textContent = i + 1 < C.length ? suivant : "↺";
          nx.addEventListener("click", function () { i = (i + 1) % C.length; if (!i) ok = 0; poser(); });
          $("[data-c]").appendChild(nx);
          $("[data-s]").innerHTML = lib + " " + (i + 1) + " / " + C.length + " · score : <b>" + ok + "</b>";
        });
      });
    }
    poser();
  }

  function alea(g) { return function () { g = (g * 16807) % 2147483647; return (g - 1) / 2147483646; }; }
  function bloc(x, y, w, h, c, l1, l2) {
    return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='10' fill='" + c + "'/>" + txt(x + w / 2, y + h / 2 - (l2 ? 3 : -5), l1, { s: 14, c: "#fff" }) + (l2 ? txt(x + w / 2, y + h / 2 + 14, l2, { s: 10, c: "#fff", w: 500 }) : "");
  }
  /* case à toit conique (3D) */
  function case3D(o, x, z, r, h, toit, mur, y0) {
    y0 = y0 || 0;
    o.push({ f: "cylindre", c: [x, y0, z], r: r, h: h, n: 14, coul: mur || "#B5793F" });
    o.push({ f: "cone", c: [x, y0 + h, z], r: r * 1.25, h: r * 1.3, n: 14, coul: toit || "#8A6E4B" });
  }
  function bonhomme3D(o, x, z, habit, peau, y0) {
    y0 = y0 || 0;
    o.push({ f: "cylindre", c: [x, y0, z], r: 7, r2: 5, h: 26, n: 10, coul: habit });
    o.push({ f: "sphere", c: [x, y0 + 32, z], r: 6, coul: peau || "#5A3A1E" });
  }

  /* ═══════════════════════ 5e FRANÇAIS — LA SUBORDONNÉE RELATIVE ═══════════════════════ */
  var SR_OLD = ancien("5e-francais-subordonnee-relative");
  function bandjoun3D() {
    var o = [], k, R = alea(17);
    o.push({ f: "boite", c: [0, -8, 0], d: [520, 8, 380], coul: "#7A5530", dessus: "#6E9B45" });
    o.push({ f: "boite", c: [0, 40, 60], d: [110, 80, 110], coul: "#6B3A1E", dessus: "#6B3A1E" });
    o.push({ f: "cone", c: [0, 80, 60], r: 92, h: 150, n: 4, coul: "#8A6E4B" });
    [-40, -14, 14, 40].forEach(function (x) { o.push({ f: "cylindre", c: [x, 0, 2], r: 5, h: 78, n: 8, coul: "#4A2E1A" }); o.push({ f: "boite", c: [x, 40, 0], d: [6, 50, 2], coul: "#C62828", div: false }); });
    o.push({ f: "boite", c: [0, 22, 4], d: [22, 44, 2], coul: "#2B1D12", div: false });
    [[-160, 90], [160, 110], [-150, -40]].forEach(function (p) { o.push({ f: "boite", c: [p[0], 22, p[1]], d: [50, 44, 50], coul: "#8B5A2B", dessus: "#8B5A2B" }); o.push({ f: "cone", c: [p[0], 44, p[1]], r: 42, h: 64, n: 4, coul: "#9C7D52" }); });
    for (k = 0; k < 10; k++) { var x = 170 + (R() - 0.5) * 80, z = -110 + (R() - 0.5) * 90; o.push({ f: "cylindre", c: [x, 0, z], r: 4, h: 40, n: 6, coul: "#5D3A1E" }); o.push({ f: "sphere", c: [x, 52, z], r: 22 + R() * 8, coul: k % 2 ? "#2E6B2A" : "#3E7D32" }); }
    [[-40, -130], [10, -130], [60, -130]].forEach(function (p, i) { o.push({ f: "boite", c: [p[0], 14, p[1]], d: [40, 2, 28], coul: "#9AA3AF", dessus: "#B8BFCC", div: false }); [-16, 16].forEach(function (dx) { [-12, 12].forEach(function (dz) { o.push({ f: "cylindre", c: [p[0] + dx, 0, p[1] + dz], r: 1.6, h: 14, n: 6, coul: "#6B4423" }); }); }); o.push({ f: "boite", c: [p[0], 4, p[1]], d: [34, 8, 20], coul: "#8B5A2B", dessus: ["#E8A33D", "#C62828", "#3E8E3A"][i], div: false }); });
    bonhomme3D(o, -20, -100, "#7B3F99"); bonhomme3D(o, 40, -100, "#E8A33D", "#6B4423");
    o.push({ f: "boite", c: [0, -3, -60], d: [30, 2, 120], coul: "#B88A5A", dessus: "#C9A06E", div: false });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 5e HISTOIRE — LES PYGMÉES ET LES SAO ═══════════════════════ */
  var PS_OLD = ancien("5e-histoire-pygmees-sao");
  var CMR = [[8.6, 4.6], [9.3, 6.0], [10.1, 6.9], [11.1, 6.5], [11.8, 7.1], [12.3, 8.4], [13.0, 9.4], [13.6, 10.2], [14.1, 11.2], [14.6, 12.0], [14.1, 13.0], [14.6, 13.1], [15.0, 12.0], [15.1, 10.8], [15.6, 10.0], [14.4, 9.9], [14.9, 8.7], [15.5, 7.5], [14.6, 6.3], [14.5, 5.0], [15.0, 4.1], [16.1, 3.0], [16.2, 2.2], [15.0, 1.9], [13.3, 2.2], [11.3, 2.2], [9.8, 2.3], [9.8, 3.0], [9.5, 3.9], [9.0, 4.0]];
  function butte3D() {
    var o = [], k, R = alea(23);
    o.push({ f: "boite", c: [0, -8, 0], d: [560, 6, 420], coul: "#3E6E8E", dessus: "#5B8FB0" });
    o.push({ f: "cone", c: [0, -5, 20], r: 190, r2: 130, h: 34, n: 24, coul: "#9C7A4E" });
    o.push({ f: "cylindre", c: [0, 29, 20], r: 130, h: 2, n: 24, coul: "#B89466", dessus: "#C9A87A" });
    [[-60, 60], [40, 90], [70, 0], [-30, -20], [-90, -30]].forEach(function (p, i) { case3D(o, p[0], p[1], 20 - (i % 2) * 3, 30, "#A68A5E", "#B07A44", 31); });
    for (k = 0; k < 3; k++) { o.push({ f: "cylindre", c: [20 + k * 26, 31, -70], r: 9, r2: 11, h: 20, n: 12, coul: "#A0522D" }); o.push({ f: "cylindre", c: [20 + k * 26, 51, -70], r: 11, r2: 6, h: 8, n: 12, coul: "#8B4513" }); }
    for (k = 0; k < 14; k++) { var a = R() * 6.28, d = 210 + R() * 40; o.push({ f: "cylindre", c: [Math.cos(a) * d, -5, Math.sin(a) * d * 0.9], r: 2, h: 18 + R() * 10, n: 5, coul: "#6E8B3D" }); }
    o.push({ f: "boite", c: [-180, -2, -150], d: [50, 4, 14], coul: "#5D3A1E", dessus: "#7A5530" });
    bonhomme3D(o, -180, -150, "#C9B28A", "#4A2E1A");
    bonhomme3D(o, -40, -60, "#E9DFCF", "#4A2E1A", 31);
    return o;
  }
  var CIRE = [
    ["1. Modèle en cire", "On sculpte la statuette dans la cire d'abeille.", function () { return "<path d='M0 40c-14 0 -16 -30 -6 -38c-8 -8 -4 -22 6 -22s14 14 6 22c10 8 8 38 -6 38Z' fill='#E8C46A' stroke='#B8902A'/>"; }],
    ["2. Moule en argile", "On recouvre la cire d'argile, en laissant un trou (l'entonnoir).", function () { return "<path d='M-30 46h60v-62q-30 -30 -60 0Z' fill='#A0522D'/><path d='M0 40c-14 0 -16 -30 -6 -38c-8 -8 -4 -22 6 -22s14 14 6 22c10 8 8 38 -6 38Z' fill='#E8C46A' opacity='.55'/><path d='M-6 -40h12l-4 10h-4Z' fill='#8B4513'/>"; }],
    ["3. Chauffe : la cire fond", "Au feu, l'argile durcit ; la cire fond et s'écoule : elle est « perdue ».", function () { return "<path d='M-30 46h60v-62q-30 -30 -60 0Z' fill='#A0522D'/><path d='M0 40c-14 0 -16 -30 -6 -38c-8 -8 -4 -22 6 -22s14 14 6 22c10 8 8 38 -6 38Z' fill='#3B2416'/><path d='M-3 -40q-3 -14 0 -22' stroke='#E8C46A' stroke-width='4'/><path d='M-40 62q10 -24 20 0q10 -24 20 0q10 -24 20 0q10 -24 20 0' fill='#F28C28'/>"; }],
    ["4. Coulée du bronze", "On verse le bronze fondu (cuivre + étain, plus de 1 000 °C) dans le vide.", function () { return "<path d='M-30 46h60v-62q-30 -30 -60 0Z' fill='#A0522D'/><path d='M0 40c-14 0 -16 -30 -6 -38c-8 -8 -4 -22 6 -22s14 14 6 22c10 8 8 38 -6 38Z' fill='#F2A33A'/><path d='M14 -64l-14 22' stroke='#F2A33A' stroke-width='5'/><path d='M8 -72h26l-4 12h-18Z' fill='#5C6478'/>"; }],
    ["5. On casse le moule", "Après refroidissement, on brise l'argile : la statuette de bronze apparaît.", function () { return "<path d='M-34 46l10 -18l8 18ZM20 46l10 -22l8 22Z' fill='#A0522D'/><path d='M0 40c-14 0 -16 -30 -6 -38c-8 -8 -4 -22 6 -22s14 14 6 22c10 8 8 38 -6 38Z' fill='#B87333' stroke='#7A4A1E'/><circle cx='-3' cy='-16' r='1.6' fill='#3B2416'/><circle cx='3' cy='-16' r='1.6' fill='#3B2416'/>"; }]];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 5e GÉOGRAPHIE — LA CROISSANCE DE LA POPULATION ═══════════════════════ */
  var CP_OLD = ancien("5e-geo-croissance-population");
  var PYR = [15.5, 14, 12.5, 11, 9.5, 8, 7, 5.5, 4.5, 3.5, 3, 2.2, 1.6, 1.1, 0.8, 0.7];
  function pyramide3D() {
    var o = [];
    o.push({ f: "boite", c: [0, -6, 0], d: [420, 6, 120], coul: "#C9B28A", dessus: "#E9DFCF" });
    PYR.forEach(function (p, i) { var w = p * 11; o.push({ f: "boite", c: [-w / 2 - 3, 7 + i * 14, 0], d: [w, 12, 40], coul: "#2F6DB5", dessus: "#4A90C2" }); o.push({ f: "boite", c: [w / 2 + 3, 7 + i * 14, 0], d: [w, 12, 40], coul: "#C2540A", dessus: "#E8A33D" }); });
    o.push({ f: "boite", c: [0, 112, 0], d: [2, 224, 2], coul: "#1F2328", div: false });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 4e GREC — L'ALPHABET GREC ═══════════════════════ */
  var GA_OLD = ancien("4e-gr-alphabet");
  var TRAITS = {
    "Α": [[0, 0, 15, 40], [15, 40, 30, 0], [7, 16, 23, 16]], "Η": [[0, 0, 0, 40], [30, 0, 30, 40], [0, 20, 30, 20]], "Ν": [[0, 0, 0, 40], [0, 40, 30, 0], [30, 0, 30, 40]], "Θ": "o", "Ρ": [[0, 0, 0, 40], [0, 40, 22, 40], [22, 40, 28, 33], [28, 33, 28, 27], [28, 27, 22, 20], [22, 20, 0, 20]]
  };
  function stele3D() {
    var o = [];
    o.push({ f: "boite", c: [0, -110, 0], d: [380, 20, 140], coul: "#8C8577", dessus: "#A39D90" });
    o.push({ f: "boite", c: [0, 10, 0], d: [320, 220, 34], coul: "#E7E1D4", dessus: "#F2EEE4" });
    o.push({ f: "boite", c: [0, 126, 0], d: [340, 14, 40], coul: "#D8D1C2", dessus: "#E7E1D4" });
    function point(x, y) { o.push({ f: "sphere", c: [x, y, -17.5], r: 2.4, coul: "#5C564C" }); }
    function mot(m, x0, y0, s) {
      m.split("").forEach(function (L, i) {
        var bx = x0 + i * 46 * s, T = TRAITS[L];
        if (T === "o") { var k; for (k = 0; k < 28; k++) { var a = k / 28 * 6.283; point(bx + (15 + 14 * Math.cos(a)) * s, y0 + (20 + 20 * Math.sin(a)) * s); } T = [[8, 20, 22, 20]]; }
        T.forEach(function (t) { var L2 = Math.hypot(t[2] - t[0], t[3] - t[1]), n = Math.max(2, Math.round(L2 / 3.4)), k; for (k = 0; k <= n; k++) point(bx + (t[0] + (t[2] - t[0]) * k / n) * s, y0 + (t[1] + (t[3] - t[1]) * k / n) * s); });
      });
    }
    mot("ΑΘΗΝΑ", -110, 30, 1);
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ SIMULATIONS ═══════════════════════ */
  VRT_A("5e-francais-subordonnee-relative", 1, "Qui, que, dont ou où ? Complète la lettre", function (el) {
    exercice(el, [["Le chef ___ je t'ai parlé habite la chefferie.", ["dont", "que", "où"], "Je t'ai parlé du chef : « de… » → dont."], ["Le marché ___ les femmes vont ouvre le samedi.", ["où", "que", "dont"], "Les femmes vont au marché : lieu → où."], ["Mon village, ___ s'appelle Bandjoun, est sur une colline.", ["qui", "que", "dont"], "Le village s'appelle… : sujet → qui."], ["Les masques ___ nous portons sont célèbres.", ["que", "qui", "où"], "Nous portons les masques : COD → que."], ["Le jour ___ je suis né, il pleuvait.", ["où", "que", "dont"], "Temps → où."], ["Le pagne ___ ma mère est fière vient de Foumban.", ["dont", "que", "où"], "Elle est fière du pagne → dont."], ["Le griot ___ chante ce soir vient de Foumban.", ["qui", "que", "dont"], "Le griot chante : sujet → qui."], ["La rivière ___ nous nous baignons est fraîche.", ["où", "que", "qui"], "Nous nous baignons dans la rivière : lieu → où."]], "Phrase suivante", "Phrase");
  });
  VRT_A("5e-histoire-pygmees-sao", 1, "Coule une statuette de bronze à la cire perdue", function (el) {
    var i = 0;
    el.innerHTML = "<div data-g></div><p class='labo-r' data-r></p><div style='display:flex;gap:8px;flex-wrap:wrap'><button type='button' class='btn-l' data-av>Étape suivante ▶</button><button type='button' class='btn-l' data-ra>↺ Recommencer</button></div>";
    function maj() {
      var s = "<rect width='470' height='170' fill='#F4EDE1'/><rect y='140' width='470' height='30' fill='#8B6B4A'/>";
      CIRE.forEach(function (c, k) { s += "<rect x='" + (12 + k * 92) + "' y='148' width='80' height='14' rx='7' fill='" + (k <= i ? "#B87333" : "#D8CFC0") + "'/>"; });
      s += "<g transform='translate(235 76)'>" + CIRE[i][2]() + "</g>";
      el.querySelector("[data-g]").innerHTML = "<svg viewBox='0 0 470 170' style='max-width:520px;width:100%' role='img' aria-label='Étape de la fonte du bronze à la cire perdue'>" + s + "</svg>";
      el.querySelector("[data-r]").innerHTML = "<b>" + CIRE[i][0] + "</b> — " + CIRE[i][1];
      el.querySelector("[data-av]").disabled = i === CIRE.length - 1;
    }
    el.querySelector("[data-av]").addEventListener("click", function () { if (i < CIRE.length - 1) { i++; maj(); } });
    el.querySelector("[data-ra]").addEventListener("click", function () { i = 0; maj(); });
    maj();
  });
  VRT_A("5e-geo-croissance-population", 1, "Règle natalité et mortalité, observe la population grandir", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:8px 18px'><label class='labo-c'><span>Natalité : <b data-nv>36</b> ‰</span><input type='range' min='8' max='50' value='36' data-n></label><label class='labo-c'><span>Mortalité : <b data-mv>9</b> ‰</span><input type='range' min='5' max='30' value='9' data-m></label></div><div data-g style='margin-top:8px'></div><p class='labo-r' data-r></p>";
    var N = el.querySelector("[data-n]"), M = el.querySelector("[data-m]"), P0 = 400000;
    function maj() {
      var n = +N.value, m = +M.value, t = (n - m) / 1000, s = "<rect width='470' height='190' fill='#FBF8F2'/><path d='M50 15V160H455' stroke='" + NUIT + "' stroke-width='2' fill='none'/>", k, d = "", Pmax = 1600000;
      el.querySelector("[data-nv]").textContent = n; el.querySelector("[data-mv]").textContent = m;
      [400000, 800000, 1200000, 1600000].forEach(function (v) { var y = 160 - v / Pmax * 140; s += "<path d='M50 " + y + "H455' stroke='#E3E7EF'/>" + txt(46, y + 4, (v / 1000) + " k", { s: 9, a: "end", c: GRIS, w: 600 }); });
      for (k = 0; k <= 50; k += 10) s += txt(50 + k * 8, 176, (2026 + k) + "", { s: 9, c: GRIS, w: 600 });
      for (k = 0; k <= 50; k++) { var P = P0 * Math.pow(1 + t, k); d += (k ? "L" : "M") + (50 + k * 8) + " " + Math.max(10, 160 - P / Pmax * 140).toFixed(1); }
      s += "<path d='" + d + "' stroke='" + (t > 0 ? ROUGE : VERT) + "' stroke-width='3' fill='none'/>";
      el.querySelector("[data-g]").innerHTML = "<svg viewBox='0 0 470 190' style='max-width:520px;width:100%' role='img' aria-label='Projection de la population de la commune sur 50 ans'>" + s + "</svg>";
      var P20 = Math.round(P0 * Math.pow(1 + t, 20) / 1000) * 1000;
      el.querySelector("[data-r]").innerHTML = "Accroissement naturel = " + n + " − " + m + " = <b>" + (n - m) + " ‰</b> = <b>" + String((n - m) / 10).replace(".", ",") + " %</b> par an · " + (t > 0 ? "doublement en ≈ <b>" + Math.round(Math.log(2) / Math.log(1 + t)) + " ans</b> · " : t < 0 ? "la population diminue · " : "population stable · ") + "dans 20 ans : <b>" + P20.toLocaleString("fr-FR") + "</b> habitants";
    }
    N.addEventListener("input", maj); M.addEventListener("input", maj); maj();
  });
  VRT_A("4e-gr-alphabet", 1, "Lis les mots grecs : choisis la bonne transcription", function (el) {
    exercice(el, [["ΑΘΗΝΑ se lit… ___", ["Athêna", "Athhna", "Atena"], "Θ = th, Η = ê."], ["ΑΚΡΟΠΟΛΙΣ se lit… ___", ["Akropolis", "Akpopolis", "Akropolix"], "Ρ = r, Σ = s."], ["Χαῖρε (bonjour) se lit… ___", ["khaïré", "xaïpé", "kaïré"], "Χ = kh, ρ = r."], ["ΦΩΣ (lumière) se lit… ___", ["phôs", "fos", "pôs"], "Φ = ph, Ω = ô long, Σ = s."], ["ΨΥΧΗ (âme) se lit… ___", ["psukhê", "puxh", "psikh"], "Ψ = ps, Υ = u, Χ = kh, Η = ê."], ["ΛΟΓΟΣ (parole) se lit… ___", ["logos", "loyos", "lorox"], "Γ = g dur, Σ = s."], ["ΒΙΟΣ (vie) se lit… ___", ["bios", "biox", "vios"], "Β = b."], ["ΔΗΜΟΣ (peuple) se lit… ___", ["dêmos", "dhmos", "demox"], "Δ = d, Η = ê."]], "Mot suivant", "Mot");
  });
})();
