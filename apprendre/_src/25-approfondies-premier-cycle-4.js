/* Leçons APPROFONDIES — lot 17, 6e (18/11/2026) : origine du latin, jours et mois en latin, branches des arts, piste
   d'athlétisme. Même gabarit et même mécanisme que 11-approfondies-lot4.js (remplacement EN PLACE ; schémas d'origine (illus)
   repris ; quiz portés à 10 questions). Simulations VRT_A en fin (la partie 1 de 6e-eps-piste garde son animation de 91-animations-2.js). */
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
  function ill(old, i) { return old && old.parties[i] ? old.parties[i].illus : undefined; }
  function bloc(x, y, w, h, c, l1, l2) {
    return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='10' fill='" + c + "'/>" + txt(x + w / 2, y + h / 2 - (l2 ? 3 : -5), l1, { s: 14, c: "#fff" }) + (l2 ? txt(x + w / 2, y + h / 2 + 14, l2, { s: 10, c: "#fff", w: 500 }) : "");
  }

  /* ═══════════════════════ 6e LATIN — ORIGINE ET IMPORTANCE ═══════════════════════ */
  var LO_OLD = ancien("6e-la-origine");
  function aqueduc3D() {
    var o = [], k;
    o.push({ f: "boite", c: [0, -6, 0], d: [520, 8, 200], coul: "#7A6A4A", dessus: "#9DB36A" });
    o.push({ f: "boite", c: [0, -2, 0], d: [520, 3, 40], coul: "#2F6EA5", dessus: "#4A90C2", div: false });
    for (k = 0; k < 7; k++) o.push({ f: "boite", c: [-210 + k * 70, 40, 0], d: [22, 84, 30], coul: "#C9B28A", dessus: "#D9C49C" });
    o.push({ f: "boite", c: [0, 90, 0], d: [470, 16, 32], coul: "#BFA67A", dessus: "#D9C49C" });
    for (k = 0; k < 13; k++) o.push({ f: "boite", c: [-216 + k * 36, 120, 0], d: [14, 44, 26], coul: "#C9B28A", dessus: "#D9C49C" });
    o.push({ f: "boite", c: [0, 148, 0], d: [470, 12, 28], coul: "#BFA67A", dessus: "#D9C49C" });
    o.push({ f: "boite", c: [0, 158, 0], d: [470, 8, 22], coul: "#A89270", dessus: "#A89270", div: false });
    o.push({ f: "boite", c: [0, 162.5, 0], d: [460, 1, 12], coul: "#5BA3D9", dessus: "#7FB9E2", div: false });
    return o;
  }
  var RACINES = [["aquarium", "aqua", "l'eau"], ["territoire", "terra", "la terre"], ["manuel", "manus", "la main"], ["solaire", "sol", "le soleil"], ["maternel", "mater", "la mère"], ["nocturne", "nox, noctis", "la nuit"], ["vitamine", "vita", "la vie"], ["pédestre", "pes, pedis", "le pied"]];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 6e LATIN — LES JOURS ET LES MOIS ═══════════════════════ */
  var LJ_OLD = ancien("6e-la-jours");
  var ASTRES = [["Lune", "lundi", "dies Lunae", 12, "#C9CED6"], ["Mars", "mardi", "dies Martis", 10, "#C1440E"], ["Mercure", "mercredi", "dies Mercurii", 8, "#9C8F80"], ["Jupiter", "jeudi", "dies Iovis", 24, "#D8B98E"], ["Vénus", "vendredi", "dies Veneris", 12, "#E8D29A"], ["Saturne", "samedi", "dies Saturni", 20, "#D9C27A"], ["Soleil", "dimanche", "dies Solis", 34, "#F7B733"]];
  var MOIS = ["Ianuarius", "Februarius", "Martius", "Aprilis", "Maius", "Iunius", "Iulius", "Augustus", "September", "October", "November", "December"];
  function astres3D() {
    var o = [];
    o.push({ f: "boite", c: [0, -40, 0], d: [600, 4, 140], coul: "#101828", dessus: "#1B2540" });
    ASTRES.forEach(function (a, i) {
      var x = -252 + i * 84, yb = (i % 2 ? 70 : 0); o.push({ f: "sphere", c: [x, a[3] - 30 + yb, 0], r: a[3], coul: a[4] }); if (yb) o.push({ f: "cylindre", c: [x, -38, 0], r: 1.2, h: yb + 8, n: 6, coul: "#3A4A6A" });
      if (a[0] === "Saturne") o.push({ f: "cylindre", c: [x, a[3] - 31 + yb, 0], r: a[3] * 1.9, h: 1.5, n: 24, coul: "#B8A16A" });
      if (a[0] === "Jupiter") [-8, 0, 8].forEach(function (d) { o.push({ f: "cylindre", c: [x, a[3] - 30 + yb + d - 1.5, 0], r: Math.sqrt(a[3] * a[3] - d * d) + 0.4, h: 3, n: 24, coul: "#B07A4A" }); });
    });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 6e ARTS — LES BRANCHES DES ARTS ═══════════════════════ */
  var AB_OLD = ancien("6e-arts-branches");
  function balafon3D() {
    var o = [], k;
    o.push({ f: "boite", c: [0, -6, 0], d: [420, 6, 200], coul: "#8B6B4A", dessus: "#A68A5E" });
    [-40, 40].forEach(function (z) { o.push({ f: "boite", c: [0, 60, z], d: [330, 8, 8], coul: "#5D3A1E" }); });
    [-160, 160].forEach(function (x) { [-40, 40].forEach(function (z) { o.push({ f: "boite", c: [x, 28, z], d: [8, 60, 8], coul: "#5D3A1E" }); }); });
    for (k = 0; k < 12; k++) {
      var x = -143 + k * 26, L = 100 - k * 4.5;
      o.push({ f: "boite", c: [x, 68, 0], d: [20, 5, L], coul: "#8B4A1E", dessus: "#A65A28" });
      o.push({ f: "sphere", c: [x, 38 - (12 - k) * 0.6, 0], r: 15 - k * 0.6, coul: "#D9B77A" });
    }
    [[60, -80], [100, -84]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], 78, p[1]], r: 1.6, h: 70, n: 6, axe: "z", coul: "#C9A06E" }); o.push({ f: "sphere", c: [p[0], 78, p[1] + 72], r: 6, coul: "#2B1D12" }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 6e EPS — LA PISTE D'ATHLÉTISME ═══════════════════════ */
  var EP_OLD = ancien("6e-eps-piste");
  var PI = { L: 84.39, R0: 36.5, W: 1.22 };
  function Rmes(i) { return i === 1 ? PI.R0 + 0.3 : PI.R0 + (i - 1) * PI.W + 0.2; }
  function stade3D() {
    var o = [], K = 3, cx = PI.L / 2 * K, n = 12;
    function ring(r1, r2, coul) {
      var k, a0, a1;
      [-1, 1].forEach(function (s) {
        o.push({ f: "poly", pts: [[-cx, 0, s * r1 * K], [cx, 0, s * r1 * K], [cx, 0, s * r2 * K], [-cx, 0, s * r2 * K]], coul: coul });
        for (k = 0; k < n; k++) {
          var C = s * cx, d = s > 0 ? 1 : -1;
          var p = function (r, a) { return [C + d * r * K * Math.sin(a), 0, r * K * Math.cos(a)]; };
          var b0 = k * Math.PI / n, b1 = b0 + Math.PI / n;
          o.push({ f: "poly", pts: [p(r1, b0), p(r1, b1), p(r2, b1), p(r2, b0)], coul: coul });
        }
      });
    }
    var k;
    o.push({ f: "boite", c: [0, -4, 0], d: [cx * 2 + 2 * (PI.R0 + 14) * K, 4, 2 * (PI.R0 + 14) * K], coul: "#5E7D3A", dessus: "#6E9B45" });
    for (k = 0; k < 8; k++) { var r1 = PI.R0 + k * PI.W, r2 = r1 + PI.W; ring(r1 + 0.06, r2 - 0.06, "#B5442C"); ring(r2 - 0.06, r2 + 0.06, "#F4F1EA"); }
    ring(PI.R0 - 0.1, PI.R0 + 0.06, "#F4F1EA");
    ring(PI.R0 + 8 * PI.W + 0.06, PI.R0 + 8 * PI.W + 2.5, "#B5442C");
    o.push({ f: "boite", c: [cx, 0.6, -(PI.R0 + 4 * PI.W) * K], d: [2, 0.6, 8 * PI.W * K], coul: "#F4F1EA", div: false });
    o.push({ f: "boite", c: [cx, 10, -(PI.R0 + 8 * PI.W + 4) * K], d: [3, 20, 3], coul: "#1F2328" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ SIMULATIONS ═══════════════════════ */
  VRT_A("6e-la-origine", 2, "D'où vient ce mot ? Retrouve la racine latine", function (el) {
    exercice(el, RACINES.map(function (r) { return ["« " + r[0] + " » vient du latin ___", [r[1] + " (" + r[2] + ")"].concat(RACINES.filter(function (x) { return x[1] !== r[1]; }).slice(0, 2).map(function (x) { return x[1] + " (" + x[2] + ")"; })), "« " + r[0] + " » contient " + r[1] + ", " + r[2] + "."]; }), "Mot suivant", "Mot");
  });
  VRT_A("6e-la-jours", 1, "Fais commencer l'année en mars ou en janvier", function (el) {
    el.innerHTML = "<div style='display:flex;gap:8px;flex-wrap:wrap'><button type='button' class='btn-l' data-d='2'>Année romaine primitive (début en mars)</button><button type='button' class='btn-l' data-d='0'>Notre calendrier (début en janvier)</button></div><div data-g style='margin:8px 0'></div><p class='labo-r' data-r></p>";
    function maj(d) {
      var s = "<rect width='480' height='160' fill='#FBF8F2'/>", k;
      for (k = 0; k < 12; k++) { var m = (k + d) % 12, x = 10 + k * 38.5, sp = m >= 8; s += "<rect x='" + x + "' y='30' width='35' height='90' rx='6' fill='" + (sp ? "#7A1F1F" : "#DCE6F2") + "'/>" + txt(x + 17.5, 52, String(k + 1), { s: 15, c: sp ? "#fff" : BLEU }) + "<text x='" + (x + 22) + "' y='112' font-size='10' font-weight='700' fill='" + (sp ? "#fff" : NUIT) + "' transform='rotate(-90 " + (x + 22) + " 112)'>" + MOIS[m] + "</text>"; }
      s += txt(240, 20, d ? "L'année commence en Martius : September est le 7ᵉ mois" : "L'année commence en Ianuarius : September devient le 9ᵉ mois", { s: 12, c: d ? "#7A1F1F" : BLEU }) + txt(240, 146, "septem 7 · octo 8 · novem 9 · decem 10", { s: 11, c: GRIS, w: 600 });
      el.querySelector("[data-g]").innerHTML = "<svg viewBox='0 0 480 160' style='max-width:540px;width:100%' role='img' aria-label='Douze mois numérotés selon le mois de début de l’année'>" + s + "</svg>";
      el.querySelector("[data-r]").innerHTML = d ? "Début en mars : <b>September = 7ᵉ</b>, October = 8ᵉ, November = 9ᵉ, December = 10ᵉ : les noms correspondent aux nombres." : "Début en janvier : les mêmes noms glissent de <b>deux rangs</b> ; September devient le <b>9ᵉ</b> mois.";
    }
    el.querySelectorAll("[data-d]").forEach(function (b) { b.addEventListener("click", function () { maj(+b.dataset.d); }); });
    maj(2);
  });
  VRT_A("6e-arts-branches", 2, "Quel jury ? Classe chaque œuvre", function (el) {
    exercice(el, [["Une statuette en bronze de Foumban : arts ___", ["plastiques", "musicaux", "scéniques"], "On la regarde : matière façonnée."], ["Un air de balafon : arts ___", ["musicaux", "plastiques", "scéniques"], "L'œuvre est la musique."], ["Un conte de la tortue dit devant la classe : arts ___", ["scéniques", "musicaux", "plastiques"], "Un spectacle de parole."], ["Un pagne ndop tissé et teint : arts ___", ["plastiques", "scéniques", "musicaux"], "Arts textiles."], ["Une danse bikutsi : arts ___", ["scéniques", "plastiques", "musicaux"], "Spectacle du corps (avec musique)."], ["Une photographie du palais du sultan : arts ___", ["plastiques", "musicaux", "scéniques"], "Une image à regarder."], ["Une chorale qui chante l'hymne : arts ___", ["musicaux", "scéniques", "plastiques"], "Chant."], ["Une pièce de théâtre du club : arts ___", ["scéniques", "plastiques", "musicaux"], "Joué devant un public."]], "Œuvre suivante", "Œuvre");
  });
  VRT_A("6e-eps-piste", 1, "Calcule le décalage des départs", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:8px 18px;align-items:end'><div style='display:flex;gap:6px'><button type='button' class='btn-l' data-c='200'>200 m</button><button type='button' class='btn-l' data-c='400'>400 m</button></div><label class='labo-c'><span>Couloir : <b data-lv>8</b></span><input type='range' min='1' max='8' value='8' data-l></label></div><div data-g style='margin:8px 0'></div><p class='labo-r' data-r></p>";
    var course = 200, Lc = el.querySelector("[data-l]");
    function maj() {
      var c = +Lc.value, K = 3.1, cy = 165, cx1 = 320 - PI.L / 2 * K, cx2 = 320 + PI.L / 2 * K, s = "<rect width='640' height='330' fill='#6E9B45'/>", k;
      function stadeP(r) { r *= K; return "M" + cx1 + " " + (cy - r) + "H" + cx2 + "A" + r + " " + r + " 0 0 1 " + cx2 + " " + (cy + r) + "H" + cx1 + "A" + r + " " + r + " 0 0 1 " + cx1 + " " + (cy - r) + "Z"; }
      s += "<path d='" + stadeP(PI.R0 + 8 * PI.W + 1) + "' fill='#B5442C'/><path d='" + stadeP(PI.R0) + "' fill='#5E9E4E'/>";
      for (k = 0; k <= 8; k++) s += "<path d='" + stadeP(PI.R0 + k * PI.W) + "' fill='none' stroke='#F4F1EA' stroke-width='1.2'/>";
      s += "<path d='M" + cx2 + " " + (cy + PI.R0 * K) + "V" + (cy + (PI.R0 + 8 * PI.W) * K) + "' stroke='#fff' stroke-width='4'/>" + txt(cx2 + 6, cy + (PI.R0 + 10 * PI.W) * K + 6, "arrivée", { s: 11, c: "#fff", a: "start" });
      function pos(i, longueur) { var R = Rmes(i), d = longueur, P = [], t; if (course === 200) { var th = Math.PI * (R - Rmes(1)) / R; for (t = th; t <= Math.PI + 1e-9; t += 0.05) P.push([cx1 - R * K * Math.sin(t), cy - R * K * Math.cos(t)]); P.push([cx1, cy + R * K], [cx2, cy + R * K]); return { th: th, P: P, start: [cx1 - R * K * Math.sin(th), cy - R * K * Math.cos(th), th, cx1, -1] }; } var th2 = 2 * Math.PI * (R - Rmes(1)) / R; for (t = th2; t <= Math.PI + 1e-9; t += 0.05) P.push([cx2 + R * K * Math.sin(t), cy + R * K * Math.cos(t)]); P.push([cx2, cy - R * K], [cx1, cy - R * K]); for (t = 0; t <= Math.PI + 1e-9; t += 0.05) P.push([cx1 - R * K * Math.sin(t), cy - R * K * Math.cos(t)]); P.push([cx2, cy + R * K]); return { th: th2, P: P, start: [cx2 + R * K * Math.sin(th2), cy + R * K * Math.cos(th2), th2, cx2, 1] }; }
      for (k = 1; k <= 8; k++) { var p = pos(k), a = p.start[2], rin = (PI.R0 + (k - 1) * PI.W) * K, rout = rin + PI.W * K; var x1 = course === 200 ? cx1 - rin * Math.sin(a) : cx2 + rin * Math.sin(a), y1 = course === 200 ? cy - rin * Math.cos(a) : cy + rin * Math.cos(a), x2 = course === 200 ? cx1 - rout * Math.sin(a) : cx2 + rout * Math.sin(a), y2 = course === 200 ? cy - rout * Math.cos(a) : cy + rout * Math.cos(a); s += "<path d='M" + x1.toFixed(1) + " " + y1.toFixed(1) + "L" + x2.toFixed(1) + " " + y2.toFixed(1) + "' stroke='" + (k === c ? "#F7C948" : "#fff") + "' stroke-width='" + (k === c ? 4 : 2) + "'/>"; }
      var pc = pos(c); s += "<path d='" + pc.P.map(function (q, i) { return (i ? "L" : "M") + q[0].toFixed(1) + " " + q[1].toFixed(1); }).join("") + "' stroke='#F7C948' stroke-width='3' fill='none' stroke-dasharray='8 5'/><circle cx='" + pc.start[0].toFixed(1) + "' cy='" + pc.start[1].toFixed(1) + "' r='6' fill='#F7C948' stroke='#1F2328'/>";
      s += txt(320, cy - 6, course + " m · couloir " + c, { s: 16, c: "#fff" }) + txt(320, cy + 16, "trait jaune : le trajet du coureur", { s: 11, c: "#fff", w: 500 });
      el.querySelector("[data-lv]").textContent = c;
      el.querySelector("[data-g]").innerHTML = "<svg viewBox='0 0 640 330' style='max-width:640px;width:100%' role='img' aria-label='Vue de dessus de la piste avec les départs décalés'>" + s + "</svg>";
      var nv = course === 200 ? 1 : 2, dec = nv * Math.PI * (Rmes(c) - Rmes(1));
      el.querySelector("[data-r]").innerHTML = "Rayon de course du couloir " + c + " : <b>" + Rmes(c).toFixed(2).replace(".", ",") + " m</b> (couloir 1 : 36,80 m) · " + (c === 1 ? "pas de décalage" : "virage" + (nv > 1 ? "s" : "") + " plus long" + (nv > 1 ? "s" : "") + " de " + nv + " × π × (" + Rmes(c).toFixed(2).replace(".", ",") + " − 36,80) ≈ <b>" + dec.toFixed(1).replace(".", ",") + " m</b> → départ avancé d'autant") + " · distance courue : <b>" + course + " m</b> pour tous. Sans décalage, le couloir " + c + " courrait <b>" + (course + dec).toFixed(1).replace(".", ",") + " m</b>.";
    }
    el.querySelectorAll("[data-c]").forEach(function (b) { b.addEventListener("click", function () { course = +b.dataset.c; maj(); }); });
    Lc.addEventListener("input", maj); maj();
  });
})();
