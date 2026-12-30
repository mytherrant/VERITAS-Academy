/* Leçons APPROFONDIES — lot 13, 2nde (18/11/2026) : ℝ et ses sous-ensembles, texte théâtral, la production (2nde C),
   l'énonciation (2nde A). Même gabarit et même mécanisme que 11-approfondies-lot4.js (remplacement EN PLACE ; ordre, clé,
   fiche APC, examen et scènes conservés ; partie « Entraînement au format de l'examen » et quiz d'origine repris).
   Simulations VRT_A en fin de fichier. */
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
  function bloc(x, y, w, h, c, l1, l2, l3) {
    return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='12' fill='" + c + "'/>" + txt(x + w / 2, y + h / 2 - (l2 ? 4 : -6), l1, { s: 18, c: "#fff" }) + (l2 ? txt(x + w / 2, y + h / 2 + 16, l2, { s: 11, c: "#fff", w: 500 }) : "") + (l3 ? txt(x + w / 2, y + h + 18, l3, { s: 11, c: GRIS, w: 600 }) : "");
  }

  /* ═══════════════════════ 2nde C MATHS — ℝ ET SES SOUS-ENSEMBLES ═══════════════════════ */
  var MR_OLD = ancien("2nde-c-maths-reels");
  function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var r = a % b; a = b; b = r; } return a; }
  function champ3D() {
    var o = [], k, R = alea(30);
    o.push({ f: "boite", c: [0, -8, 0], d: [440, 8, 440], coul: "#6B4A2B", dessus: "#7A5530" });
    for (k = 0; k < 9; k++) o.push({ f: "boite", c: [-160 + k * 40, 2, 0], d: [22, 10, 340], coul: "#5D3A1E", dessus: "#4E7D2A", div: false });
    for (k = 0; k < 60; k++) o.push({ f: "sphere", c: [-160 + (k % 9) * 40 + (R() - 0.5) * 6, 14, -150 + Math.floor(k / 9) * 48 + (R() - 0.5) * 10], r: 7, coul: k % 3 ? "#3E8E3A" : "#5AA14A" });
    [[-180, -180], [180, -180], [180, 180], [-180, 180]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], 0, p[1]], r: 4, h: 50, n: 8, coul: "#8B5A2B" }); });
    for (k = 0; k <= 30; k++) { var t = k / 30; o.push({ f: "sphere", c: [-180 + 360 * t, 48, -180 + 360 * t], r: 2.4, coul: "#C62828" }); }
    [[-180, -180, 180, -180], [180, -180, 180, 180], [180, 180, -180, 180], [-180, 180, -180, -180]].forEach(function (l) { for (k = 0; k <= 20; k++) { var t = k / 20; o.push({ f: "sphere", c: [l[0] + (l[2] - l[0]) * t, 46, l[1] + (l[3] - l[1]) * t], r: 1.4, coul: "#E9E2D2" }); } });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 2nde C FRANÇAIS — LE TEXTE THÉÂTRAL ═══════════════════════ */
  var FT_OLD = ancien("2nde-c-francais-theatre");
  function scene3D() {
    var o = [], k, rideau = [0, 0, 0];
    o.push({ f: "boite", c: [0, -10, 0], d: [520, 8, 300], coul: "#3B2A1A", dessus: "#4E3A26" });
    o.push({ f: "boite", c: [0, 10, 40], d: [440, 30, 180], coul: "#6B4423", dessus: "#9C6B3C", div: false });
    o.push({ f: "boite", c: [0, 120, 130], d: [440, 190, 6], coul: "#2E6B34", div: false });
    o.push({ f: "boite", c: [-230, 120, -50], d: [16, 220, 16], coul: "#C9A227", div: false });
    o.push({ f: "boite", c: [230, 120, -50], d: [16, 220, 16], coul: "#C9A227", div: false });
    o.push({ f: "boite", c: [0, 226, -50], d: [476, 20, 16], coul: "#C9A227", div: false });
    for (k = 0; k < 6; k++) { o.push({ f: "boite", c: [-200 + k * 18, 120, -44], d: [16, 190, 6], coul: k % 2 ? "#9E1C1C" : "#B32424", div: false, ec: [-90 - k * 4, 0, 0] }); o.push({ f: "boite", c: [200 - k * 18, 120, -44], d: [16, 190, 6], coul: k % 2 ? "#9E1C1C" : "#B32424", div: false, ec: [90 + k * 4, 0, 0] }); }
    o.push({ f: "boite", c: [-90, 44, 80], d: [60, 36, 40], coul: "#8B5A2B", dessus: "#A8703A", div: false });
    [[-40, "#F7C948", "#5A3A1E"], [40, "#1E499B", "#6B4423"], [110, "#2E7D32", "#5A3A1E"]].forEach(function (a) { o.push({ f: "cylindre", c: [a[0], 26, 20], r: 10, h: 54, n: 14, coul: a[1] }); o.push({ f: "sphere", c: [a[0], 92, 20], r: 11, coul: a[2] }); });
    [-160, 0, 160].forEach(function (x) { o.push({ f: "cone", c: [x, 206, -30], r: 14, h: 18, n: 12, coul: "#2C3138" }); o.push({ f: "sphere", c: [x, 202, -30], r: 6, coul: "#FFE066" }); });
    o.forEach(function (x) { if (x.c) x.c[1] -= 70; });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 2nde C ECM — LA PRODUCTION ═══════════════════════ */
  var EP_OLD = ancien("2nde-c-ecm-production");
  function filiere3D() {
    var o = [], k;
    o.push({ f: "boite", c: [0, -10, 0], d: [600, 8, 260], coul: "#7A9A4A", dessus: "#8FB35A" });
    o.push({ f: "boite", c: [0, -5, 0], d: [600, 2, 40], coul: "#8A7A66", dessus: "#9C8C76", div: false });
    /* cacaoyers (primaire) */
    [[-240, -70], [-190, -100], [-250, -130]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], 0, p[1]], r: 5, h: 50, n: 8, coul: "#5D3A1E" }); o.push({ f: "sphere", c: [p[0], 66, p[1]], r: 26, coul: "#2E6B34" }); for (k = 0; k < 3; k++) o.push({ f: "sphere", c: [p[0] + 6 - k * 4, 26 + k * 8, p[1] + 6], r: [4, 7, 4], n: 8, m: 6, coul: k % 2 ? "#E07A1F" : "#C9A227" }); });
    /* petite usine (secondaire) */
    o.push({ f: "boite", c: [0, 30, -90], d: [120, 70, 80], coul: "#C9C1B2", dessus: "#8E96A6", div: false });
    o.push({ f: "cylindre", c: [40, 64, -110], r: 8, h: 50, n: 12, coul: "#7A6A55" });
    o.push({ f: "sphere", c: [44, 126, -110], r: 12, coul: "#E9ECEF", op: 0.5 });
    /* boutique et camion (tertiaire) */
    o.push({ f: "boite", c: [210, 25, -90], d: [100, 60, 70], coul: "#F2C94C", dessus: "#C62828", div: false });
    o.push({ f: "boite", c: [210, 30, -126], d: [60, 30, 2], coul: "#9FC5E8", div: false });
    o.push({ f: "boite", c: [-60, 14, 0], d: [70, 34, 34], coul: "#1E88E5", dessus: "#F7F7F7", div: false });
    o.push({ f: "boite", c: [-12, 10, 0], d: [26, 26, 32], coul: "#C62828", dessus: "#E8492E", div: false });
    [[-80, -18], [-80, 18], [-20, -18], [-20, 18]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], 0, p[1]], r: 7, h: 4, n: 12, axe: "z", coul: "#1F2328" }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 2nde A FRANÇAIS — L'ÉNONCIATION ═══════════════════════ */
  var FE_OLD = ancien("2nde-a-francais-enonciation");
  var MARQUES = [["Je", "pronom de 1ʳᵉ personne"], ["t'", "pronom de 2ᵉ personne"], ["ici", "déictique de lieu"], ["demain", "déictique de temps"], ["sans doute", "modalisateur"], ["!", "ponctuation expressive"]];
  function cour3D() {
    var o = [], k;
    o.push({ f: "boite", c: [0, -10, 0], d: [560, 8, 320], coul: "#C9B28A", dessus: "#D9C49C" });
    o.push({ f: "boite", c: [0, 40, 150], d: [560, 100, 20], coul: "#E9E2D2", dessus: "#C62828", div: false });
    for (k = 0; k < 6; k++) o.push({ f: "boite", c: [-220 + k * 88, 50, 139], d: [36, 46, 2], coul: "#5C6478", div: false });
    o.push({ f: "cylindre", c: [140, 0, 40], r: 4, h: 150, n: 10, coul: "#C9CED6" });
    o.push({ f: "boite", c: [150, 126, 40], d: [14, 30, 2], coul: "#007A3D", div: false });
    o.push({ f: "boite", c: [164, 126, 40], d: [14, 30, 2], coul: "#CE1126", div: false });
    o.push({ f: "boite", c: [178, 126, 40], d: [14, 30, 2], coul: "#FCD116", div: false });
    o.push({ f: "poly", pts: [[164, 132, 38.5], [166, 127, 38.5], [171, 127, 38.5], [167, 124, 38.5], [169, 119, 38.5], [164, 122, 38.5], [159, 119, 38.5], [161, 124, 38.5], [157, 127, 38.5], [162, 127, 38.5]], coul: "#FCD116" });
    o.push({ f: "boite", c: [-120, -2, 60], d: [70, 20, 40], coul: "#8E96A6", dessus: "#B8BFCC", div: false });
    o.push({ f: "boite", c: [-160, 30, 100], d: [70, 50, 4], coul: "#5D3A1E", div: false });
    o.push({ f: "boite", c: [-160, 30, 97], d: [30, 22, 1], coul: "#FBF8F2", div: false });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ SIMULATIONS ═══════════════════════ */
  VRT_A("2nde-c-maths-reels", 1, "Le testeur de décimaux : entre une fraction", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:8px 18px;align-items:end'><label class='labo-c'><span>Numérateur p</span><input type='number' value='5' data-p style='width:90px;font:inherit;padding:6px'></label><label class='labo-c'><span>Dénominateur q</span><input type='number' value='6' min='1' data-q style='width:90px;font:inherit;padding:6px'></label></div><div style='display:flex;flex-wrap:wrap;gap:6px;margin-top:8px'>" + [[5, 8], [5, 6], [7, 20], [6, 15], [1, 3], [3, 40], [11, 12]].map(function (f) { return "<button type='button' class='btn-l' data-f='" + f[0] + "/" + f[1] + "'>" + f[0] + "/" + f[1] + "</button>"; }).join("") + "</div><p class='labo-r' data-r></p>";
    var P = el.querySelector("[data-p]"), Q = el.querySelector("[data-q]");
    function facteurs(n) { var f = [], d = 2; while (n > 1) { while (n % d === 0) { f.push(d); n /= d; } d++; } return f; }
    function developpe(p, q) { var ent = Math.floor(Math.abs(p) / q), r = Math.abs(p) % q, vus = {}, ch = "", i = 0; while (r && !(r in vus) && i < 40) { vus[r] = i++; r *= 10; ch += Math.floor(r / q); r %= q; } if (!r) return (p < 0 ? "−" : "") + ent + (ch ? "," + ch : ""); var k = vus[r]; return (p < 0 ? "−" : "") + ent + "," + ch.slice(0, k) + "<span style='text-decoration:overline'>" + ch.slice(k) + "</span>…"; }
    function maj() {
      var p = parseInt(P.value, 10), q = parseInt(Q.value, 10);
      if (!q || isNaN(p)) { el.querySelector("[data-r]").textContent = "Entre deux entiers, q non nul."; return; }
      var g = pgcd(p, q), pp = p / g, qq = q / g, F = facteurs(qq), ok = F.every(function (x) { return x === 2 || x === 5; });
      el.querySelector("[data-r]").innerHTML = p + "/" + q + (g > 1 ? " = <b>" + pp + "/" + qq + "</b> (irréductible)" : " est irréductible") + " · " + qq + " = " + (F.length ? F.join(" × ") : "1") + " · " + (ok ? "<b style='color:" + VERT + "'>seulement 2 et 5 : décimal</b>" : "<b style='color:" + ROUGE + "'>facteur " + F.filter(function (x) { return x !== 2 && x !== 5; })[0] + " : non décimal</b>") + " · écriture : <b>" + developpe(pp, qq) + "</b> · plus petit ensemble : <b>" + (qq === 1 ? (pp >= 0 ? "ℕ" : "ℤ") : ok ? "𝔻" : "ℚ") + "</b>";
    }
    P.addEventListener("input", maj); Q.addEventListener("input", maj);
    el.querySelectorAll("[data-f]").forEach(function (b) { b.addEventListener("click", function () { var f = b.dataset.f.split("/"); P.value = f[0]; Q.value = f[1]; maj(); }); });
    maj();
  });
  VRT_A("2nde-c-francais-theatre", 1, "Tirade, stichomythie, monologue ou aparté ?", function (el) {
    exercice(el, [["Un valet, seul sur scène, se plaint longuement de son maître : ___", ["monologue", "aparté", "tirade"], "Seul sur scène : monologue."], ["Deux personnages échangent dix répliques d'un ou deux mots dans une dispute : ___", ["stichomythie", "tirade", "monologue"], "Répliques courtes et rapides."], ["Le prétendant glisse au public « Pas un franc… » devant le père : ___", ["aparté", "monologue", "stichomythie"], "Le public entend, pas le père."], ["Le chef du village parle sans interruption pendant une page devant tous : ___", ["tirade", "monologue", "aparté"], "Longue réplique devant d'autres personnages."], ["« LA FILLE, en colère » : les mots en italique sont… ___", ["une didascalie", "une réplique", "un aparté"], "Indication de jeu, non prononcée."]], "Cas suivant", "Cas");
  });
  VRT_A("2nde-c-ecm-production", 2, "Primaire, secondaire ou tertiaire ?", function (el) {
    exercice(el, [["Un pêcheur de Kribi : ___", ["primaire", "secondaire", "tertiaire"], "Exploitation directe de la nature."], ["Une chocolaterie à Ebolowa : ___", ["secondaire", "primaire", "tertiaire"], "Transformation de matières premières."], ["Une infirmière à l'hôpital de Garoua : ___", ["tertiaire", "primaire", "secondaire"], "Service de santé."], ["Un mineur d'or à Bétaré-Oya : ___", ["primaire", "secondaire", "tertiaire"], "Mines : primaire."], ["Une brasserie à Douala : ___", ["secondaire", "tertiaire", "primaire"], "Industrie."], ["Un chauffeur de car Douala–Yaoundé : ___", ["tertiaire", "secondaire", "primaire"], "Transport : service."], ["Un maçon sur un chantier : ___", ["secondaire", "tertiaire", "primaire"], "BTP : secondaire."], ["Une vendeuse de pagnes au marché : ___", ["tertiaire", "secondaire", "primaire"], "Commerce : service."]], "Activité suivante", "Activité");
  });
  VRT_A("2nde-a-francais-enonciation", 1, "Relève les marques de l'énonciation du billet", function (el) {
    exercice(el, MARQUES.map(function (m) { return ["Dans le billet, « " + m[0] + " » est… ___", [m[1]].concat(["pronom de 1ʳᵉ personne", "pronom de 2ᵉ personne", "déictique de lieu", "déictique de temps", "modalisateur", "ponctuation expressive"].filter(function (x) { return x !== m[1]; }).slice(0, 2)), "Réponse : " + m[1] + "."]; }), "Marque suivante", "Marque");
  });
})();
