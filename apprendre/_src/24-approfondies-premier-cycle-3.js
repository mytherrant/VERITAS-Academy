/* Leçons APPROFONDIES — lot 16, 4e et 6e (18/11/2026) : tons des langues nationales (4e), carte linguistique, intelligence
   artificielle, composants de l'ordinateur (6e). Même gabarit et même mécanisme que 11-approfondies-lot4.js (remplacement EN PLACE ;
   ordre, clé, scènes conservés ; schémas d'origine (illus) repris ; quiz portés à 10 questions). Simulations VRT_A en fin. */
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
  var CMR = [[8.6, 4.6], [9.3, 6.0], [10.1, 6.9], [11.1, 6.5], [11.8, 7.1], [12.3, 8.4], [13.0, 9.4], [13.6, 10.2], [14.1, 11.2], [14.6, 12.0], [14.1, 13.0], [14.6, 13.1], [15.0, 12.0], [15.1, 10.8], [15.6, 10.0], [14.4, 9.9], [14.9, 8.7], [15.5, 7.5], [14.6, 6.3], [14.5, 5.0], [15.0, 4.1], [16.1, 3.0], [16.2, 2.2], [15.0, 1.9], [13.3, 2.2], [11.3, 2.2], [9.8, 2.3], [9.8, 3.0], [9.5, 3.9], [9.0, 4.0]];
  function dedans(x, y) { var c = false, i, j; for (i = 0, j = CMR.length - 1; i < CMR.length; j = i++) { var a = CMR[i], b = CMR[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
  var FAM = { bantou: ["#2E7D32", "langues bantoues"], grass: ["#C2540A", "langues des Grassfields"], adam: ["#B8860B", "langues adamawa-oubanguiennes"], tchad: ["#7B3F99", "langues tchadiques"] };
  function famille(lon, lat) { if (lat > 10) return "tchad"; if (lon < 11.6 && lat > 5 && lat < 7.3) return "grass"; if (lat > 6.4 || (lon > 13.4 && lat > 3.6)) return "adam"; return "bantou"; }

  /* ═══════════════════════ 4e LANGUES NATIONALES — LES TONS ═══════════════════════ */
  var LT_OLD = ancien("4e-ln-tons");
  var TONS = [["haut", "á", [260, 260]], ["bas", "à", [150, 150]], ["moyen", "ā", [200, 200]], ["montant", "ǎ", [150, 270]], ["descendant", "â", [270, 150]]];
  function nkul3D() {
    var o = [], k;
    [-80, 80].forEach(function (x) { o.push({ f: "boite", c: [x, 10, 0], d: [16, 20, 90], coul: "#5D3A1E", dessus: "#6B4423" }); });
    o.push({ f: "boite", c: [0, -4, 0], d: [320, 8, 160], coul: "#8B6B4A", dessus: "#A68A5E" });
    o.push({ f: "cylindre", c: [-120, 54, 0], r: 34, h: 240, n: 22, axe: "x", coul: "#7A4A1E" });
    o.push({ f: "boite", c: [0, 88.5, 0], d: [160, 1.5, 7], coul: "#1F140C", div: false });
    o.push({ f: "boite", c: [0, 88.6, -12], d: [150, 1, 14], coul: "#9C6A3A", div: false });
    o.push({ f: "boite", c: [0, 88.6, 12], d: [150, 1, 14], coul: "#6B4423", div: false });
    for (k = 0; k < 2; k++) { o.push({ f: "cylindre", c: [40 + k * 30, 96, -70], r: 2.5, h: 70, n: 6, axe: "z", coul: "#C9A06E" }); o.push({ f: "sphere", c: [40 + k * 30, 96, -76], r: 7, coul: "#3B2416" }); }
    o.push({ f: "cylindre", c: [-120, 54, 0], r: 34.4, h: 2, n: 22, axe: "x", coul: "#5D3A1E" });
    o.push({ f: "cylindre", c: [118, 54, 0], r: 34.4, h: 2, n: 22, axe: "x", coul: "#5D3A1E" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 6e LANGUES NATIONALES — LA CARTE LINGUISTIQUE ═══════════════════════ */
  var LC_OLD = ancien("6e-ln-carte");
  function maquetteCMR() {
    var o = [], lon, lat, P = 0.42, K = 40, X = function (l) { return (l - 12.3) * K; }, Z = function (l) { return (l - 7.4) * K; };
    o.push({ f: "boite", c: [0, -10, 0], d: [380, 6, 500], coul: "#5B8FB0", dessus: "#9CC3DD" });
    for (lat = 1.9; lat < 13.2; lat += P) for (lon = 8.6; lon < 16.3; lon += P) {
      if (!dedans(lon + P / 2, lat + P / 2)) continue;
      var f = famille(lon + P / 2, lat + P / 2);
      o.push({ f: "boite", c: [X(lon + P / 2), -2, Z(lat + P / 2)], d: [P * K - 1, 10, P * K - 1], coul: "#7A6A55", dessus: FAM[f][0], div: false });
    }
    [["ewondo", 11.5, 3.87, "bantou"], ["duala", 9.7, 4.05, "bantou"], ["ghomálá'", 10.42, 5.48, "grass"], ["mbum", 13.58, 7.32, "adam"], ["mafa", 13.8, 10.8, "tchad"], ["gbaya", 14.6, 5.2, "adam"]].forEach(function (v) { o.push({ f: "cylindre", c: [X(v[1]), 3, Z(v[2])], r: 1.6, h: 34, n: 6, coul: "#4D5163" }); o.push({ f: "sphere", c: [X(v[1]), 40, Z(v[2])], r: 6, coul: "#F7C948" }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 6e INFORMATIQUE — L'INTELLIGENCE ARTIFICIELLE ═══════════════════════ */
  var IA_OLD = ancien("6e-info-ia");
  function telephone3D() {
    var o = [];
    o.push({ f: "boite", c: [0, -8, 0], d: [360, 10, 220], coul: "#6B4423", dessus: "#8B5A2B" });
    o.push({ f: "boite", c: [0, 6, 0], d: [90, 6, 180], coul: "#1F2328", dessus: "#2A2F36" });
    o.push({ f: "boite", c: [0, 9.2, 4], d: [80, 0.6, 150], coul: "#BFE3C8", dessus: "#DDEFE3", div: false });
    o.push({ f: "boite", c: [0, 9.6, 40], d: [60, 0.4, 60], coul: "#F2B33D", dessus: "#F2B33D", div: false });
    o.push({ f: "boite", c: [0, 9.6, -40], d: [60, 0.4, 16], coul: "#2E7D32", dessus: "#2E7D32", div: false });
    o.push({ f: "cylindre", c: [0, 9, 82], r: 4, h: 1.2, n: 12, coul: "#0B0D10" });
    o.push({ f: "sphere", c: [110, 18, 30], r: [30, 22, 20], coul: "#F2B33D" });
    o.push({ f: "sphere", c: [128, 14, 50], r: [8, 6, 6], coul: "#E07A2A" });
    o.push({ f: "sphere", c: [-120, 18, 40], r: [20, 24, 28], coul: "#3E6B2A" });
    o.push({ f: "sphere", c: [-115, 14, -40], r: [18, 22, 26], coul: "#4E7D2A" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 6e INFORMATIQUE — LES COMPOSANTS DE BASE ═══════════════════════ */
  var CO_OLD = ancien("6e-info-composants");
  function pc3D() {
    var o = [];
    o.push({ f: "boite", c: [0, -6, 0], d: [300, 6, 260], coul: "#8E96A6", dessus: "#B8BFCC" });
    o.push({ f: "boite", c: [44, 90, 0], d: [4, 180, 200], coul: "#2B2F36", div: false });
    o.push({ f: "boite", c: [0, 179, 0], d: [92, 4, 200], coul: "#2B2F36", div: false });
    o.push({ f: "boite", c: [0, 0, 0], d: [92, 4, 200], coul: "#2B2F36", div: false });
    o.push({ f: "boite", c: [0, 90, 100], d: [92, 180, 4], coul: "#2B2F36", div: false });
    o.push({ f: "boite", c: [0, 90, -102], d: [92, 180, 4], coul: "#1F2328", dessus: "#3A3F47", div: false });
    o.push({ f: "cylindre", c: [0, 150, -105], r: 5, h: 2, n: 12, axe: "z", coul: "#4FC3F7" });
    o.push({ f: "boite", c: [-48, 90, 0], d: [4, 180, 200], coul: "#3A3F47", dessus: "#4A505A", div: false, ec: [-90, 0, 0] });
    o.push({ f: "boite", c: [38, 100, 10], d: [4, 140, 160], coul: "#1E6B3A", div: false, ec: [40, 0, 0] });
    o.push({ f: "boite", c: [32, 120, 0], d: [8, 26, 26], coul: "#B8BFCC", dessus: "#D8DDE5", ec: [-30, 20, 0] });
    o.push({ f: "cylindre", c: [28, 120, 0], r: 16, h: 10, n: 16, axe: "x", coul: "#4D5163", ec: [-60, 20, 0] });
    [0, 1].forEach(function (k) { o.push({ f: "boite", c: [32, 120, 30 + k * 10], d: [8, 50, 4], coul: "#1E499B", dessus: "#2F6DB5", ec: [-40, 60, 0] }); });
    o.push({ f: "boite", c: [0, 156, 70], d: [80, 40, 50], coul: "#5C6478", dessus: "#6F7788", ec: [0, 80, 40] });
    o.push({ f: "boite", c: [0, 30, -60], d: [60, 14, 44], coul: "#9AA3AF", dessus: "#C9CED6", ec: [-20, -10, -90] });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ SIMULATIONS ═══════════════════════ */
  VRT_A("4e-ln-tons", 2, "Écoute les cinq tons, puis reconnais-les à l'oreille", function (el) {
    var ctx = null, cible = -1, ok = 0, n = 0;
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:6px'>" + TONS.map(function (t, i) { return "<button type='button' class='btn-l' data-t='" + i + "'>🔊 b" + t[1].slice(-1) + " · " + t[0] + "</button>"; }).join("") + "</div><div data-g style='margin:8px 0'></div><div style='display:flex;flex-wrap:wrap;gap:6px;align-items:center'><button type='button' class='btn-l' data-j>🎲 Devine un ton</button><span data-c style='display:flex;gap:6px;flex-wrap:wrap'></span></div><p class='labo-r' data-r>Clique sur un ton pour l'entendre et voir sa courbe.</p>";
    function jouer(i) {
      var f = TONS[i][2], AC = window.AudioContext || window.webkitAudioContext;
      try {
        if (AC) { ctx = ctx || new AC(); var o = ctx.createOscillator(), g = ctx.createGain(), t0 = ctx.currentTime; o.type = "triangle"; o.frequency.setValueAtTime(f[0], t0); o.frequency.linearRampToValueAtTime(f[1], t0 + 0.5); g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.25, t0 + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.6); o.connect(g); g.connect(ctx.destination); o.start(t0); o.stop(t0 + 0.62); }
      } catch (e) { }
    }
    function courbe(i, cache) {
      var s = "<rect width='470' height='120' fill='#FBF8F2'/>" + [[30, "haut"], [60, "moyen"], [90, "bas"]].map(function (l) { return "<path d='M60 " + l[0] + "H450' stroke='#E3E7EF'/>" + txt(54, l[0] + 4, l[1], { s: 10, a: "end", c: GRIS, w: 600 }); }).join("");
      if (i >= 0 && !cache) { var Y = function (f) { return 90 - (f - 150) / 110 * 60; }, f = TONS[i][2]; s += "<path d='M120 " + Y(f[0]).toFixed(1) + "L390 " + Y(f[1]).toFixed(1) + "' stroke='" + (f[0] === f[1] ? "#A84200" : "#0E7C86") + "' stroke-width='7' stroke-linecap='round'/>" + txt(255, 114, "b" + TONS[i][1].slice(-1) + " — ton " + TONS[i][0], { s: 12 }); }
      else if (cache) s += txt(255, 66, "? Écoute bien…", { s: 16, c: GRIS });
      el.querySelector("[data-g]").innerHTML = "<svg viewBox='0 0 470 120' style='max-width:520px;width:100%' role='img' aria-label='Courbe mélodique du ton'>" + s + "</svg>";
    }
    el.querySelectorAll("[data-t]").forEach(function (b) { b.addEventListener("click", function () { var i = +b.dataset.t; jouer(i); courbe(i); el.querySelector("[data-r]").innerHTML = "Ton <b>" + TONS[i][0] + "</b>, noté <b>" + TONS[i][1] + "</b>."; }); });
    el.querySelector("[data-j]").addEventListener("click", function () {
      cible = Math.floor(Math.random() * TONS.length); jouer(cible); courbe(-1, true);
      el.querySelector("[data-c]").innerHTML = TONS.map(function (t, i) { return "<button type='button' class='btn-l' data-v='" + i + "'>" + t[1] + "</button>"; }).join("") + "<button type='button' class='btn-l' data-re>🔁 Réécouter</button>";
      el.querySelector("[data-re]").addEventListener("click", function () { jouer(cible); });
      el.querySelectorAll("[data-v]").forEach(function (b) { b.addEventListener("click", function () { var v = +b.dataset.v; n++; if (v === cible) ok++; courbe(cible); el.querySelector("[data-r]").innerHTML = (v === cible ? "✔ Bravo : " : "✘ Non : c'était ") + "le ton <b>" + TONS[cible][0] + "</b> (" + TONS[cible][1] + "). Score : <b>" + ok + " / " + n + "</b>"; el.querySelector("[data-c]").innerHTML = ""; }); });
      el.querySelector("[data-r]").textContent = "Quel ton as-tu entendu ?";
    });
    courbe(-1);
  });
  VRT_A("6e-ln-carte", 1, "À quelle famille appartient cette langue ?", function (el) {
    exercice(el, [["L'ewondo (Centre) est une langue… ___", ["bantoue", "tchadique", "des Grassfields"], "Comme le bulu, le duala, le basaa."], ["Le ghomálá' (Ouest) est une langue… ___", ["des Grassfields", "bantoue", "tchadique"], "Comme le medumba, le fe'efe'e."], ["Le mafa (Extrême-Nord) est une langue… ___", ["tchadique", "bantoue", "adamawa-oubanguienne"], "Comme le giziga."], ["Le mbum (Adamaoua) est une langue… ___", ["adamawa-oubanguienne", "tchadique", "des Grassfields"], "Comme le gbaya."], ["Le duala (Littoral) est une langue… ___", ["bantoue", "des Grassfields", "adamawa-oubanguienne"], "Famille bantoue, aire sawa."], ["Le fulfulde (Nord) est une langue… ___", ["atlantique", "bantoue", "tchadique"], "Langue des Peuls, véhiculaire au Nord."], ["Le lamnso' (Nord-Ouest) est une langue… ___", ["des Grassfields", "tchadique", "bantoue"], "Parlée par les Nso."], ["Le bulu (Sud) est une langue… ___", ["bantoue", "adamawa-oubanguienne", "des Grassfields"], "Proche de l'ewondo."]], "Langue suivante", "Langue");
  });
  VRT_A("6e-info-ia", 2, "Quand les exemples sont mal choisis : l’IA se trompe", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:8px 18px;align-items:end'><label class='labo-c'><span>Exemples d'entraînement : <b data-nv>20</b></span><input type='range' min='2' max='60' step='2' value='20' data-n></label><label class='labo-c' style='flex-direction:row;align-items:center;gap:6px'><input type='checkbox' data-b> <span>exemples mal choisis (seulement des mangues bien jaunes)</span></label></div><div data-g style='margin:8px 0'></div><p class='labo-r' data-r></p>";
    var N = el.querySelector("[data-n]"), B = el.querySelector("[data-b]");
    function fruits(nb, graine, biais) { var R = alea(graine), L = [], k; for (k = 0; k < nb; k++) { var m = k % 2 === 0, x, y; do { x = m ? 0.62 + (R() - 0.5) * 0.6 : 0.3 + (R() - 0.5) * 0.4; } while (m && biais && x < 0.8); y = m ? 0.4 + (R() - 0.5) * 0.36 : 0.62 + (R() - 0.5) * 0.36; L.push([Math.min(0.97, Math.max(0.03, x)), Math.min(0.97, Math.max(0.03, y)), m]); } return L; }
    var TEST = fruits(80, 999, false);
    function maj() {
      var n = +N.value, biais = B.checked, T = fruits(n, 7, biais), cm = [0, 0, 0], ca = [0, 0, 0];
      T.forEach(function (f) { var c = f[2] ? cm : ca; c[0] += f[0]; c[1] += f[1]; c[2]++; });
      cm = [cm[0] / cm[2], cm[1] / cm[2]]; ca = [ca[0] / ca[2], ca[1] / ca[2]];
      function predit(f) { return Math.hypot(f[0] - cm[0], f[1] - cm[1]) < Math.hypot(f[0] - ca[0], f[1] - ca[1]); }
      var bons = TEST.filter(function (f) { return predit(f) === f[2]; }).length, X = function (v) { return 40 + v * 400; }, Y = function (v) { return 20 + v * 160; }, s = "<rect width='470' height='210' fill='#FBF8F2'/>", gx, gy;
      for (gx = 0; gx < 40; gx++) for (gy = 0; gy < 16; gy++) { var p = [(gx + 0.5) / 40, (gy + 0.5) / 16]; s += "<rect x='" + X(gx / 40) + "' y='" + Y(gy / 16) + "' width='10.2' height='10.2' fill='" + (predit(p) ? "#FCE9B8" : "#DCEBD5") + "'/>"; }
      TEST.forEach(function (f) { var ok = predit(f) === f[2]; s += "<ellipse cx='" + X(f[0]).toFixed(1) + "' cy='" + Y(f[1]).toFixed(1) + "' rx='" + (f[2] ? 7 : 5) + "' ry='" + (f[2] ? 5 : 7) + "' fill='" + (f[2] ? "#F2B33D" : "#3E6B2A") + "' opacity='.35'" + (ok ? "" : " stroke='" + ROUGE + "' stroke-width='2.5' stroke-opacity='1'") + "/>"; });
      T.forEach(function (f) { s += "<ellipse cx='" + X(f[0]).toFixed(1) + "' cy='" + Y(f[1]).toFixed(1) + "' rx='" + (f[2] ? 8 : 6) + "' ry='" + (f[2] ? 6 : 8) + "' fill='" + (f[2] ? "#F2B33D" : "#3E6B2A") + "' stroke='#1F2328'/>"; });
      s += "<path d='M40 192H440' stroke='" + NUIT + "'/>" + txt(40, 205, "vert", { s: 10, a: "start", c: GRIS }) + txt(440, 205, "jaune", { s: 10, a: "end", c: GRIS }) + txt(240, 205, "couleur de la peau →", { s: 10, c: GRIS, w: 600 }) + txt(452, 30, "rond", { s: 10, a: "start", c: GRIS }) + txt(452, 176, "allongé", { s: 10, a: "start", c: GRIS });
      el.querySelector("[data-nv]").textContent = n;
      el.querySelector("[data-g]").innerHTML = "<svg viewBox='0 0 490 210' style='max-width:540px;width:100%' role='img' aria-label='Nuage de fruits classés par l’IA selon la couleur et la forme'>" + s + "</svg>";
      el.querySelector("[data-r]").innerHTML = "Fruits foncés = exemples d'entraînement ; fruits pâles = 80 fruits nouveaux à reconnaître ; fond jaune = l'IA dit « mangue », fond vert = « avocat ». Réussite : <b style='color:" + (bons >= 72 ? VERT : ROUGE) + "'>" + bons + " / 80</b>" + (80 - bons ? " · erreurs entourées de rouge" : "") + (biais ? " · les mangues vertes sont prises pour des avocats !" : "");
    }
    N.addEventListener("input", maj); B.addEventListener("change", maj); maj();
  });
  VRT_A("6e-info-composants", 2, "Révise : entrée, sortie ou stockage ?", function (el) {
    exercice(el, [["Le clavier est un périphérique… ___", ["d'entrée", "de sortie", "de stockage"], "On tape : l'information va vers l'ordinateur."], ["L'écran est un périphérique… ___", ["de sortie", "d'entrée", "de stockage"], "Il affiche ce que l'ordinateur envoie."], ["La souris est un périphérique… ___", ["d'entrée", "de sortie", "de stockage"], "Elle envoie mouvements et clics."], ["L'imprimante est un périphérique… ___", ["de sortie", "d'entrée", "de stockage"], "Elle reçoit le document à imprimer."], ["Le micro est un périphérique… ___", ["d'entrée", "de sortie", "de stockage"], "Il capte ta voix."], ["Les haut-parleurs sont des périphériques… ___", ["de sortie", "d'entrée", "de stockage"], "Ils diffusent le son."], ["Le scanner est un périphérique… ___", ["d'entrée", "de sortie", "de stockage"], "Il numérise un document vers l'ordinateur."], ["La clé USB sert surtout… ___", ["de stockage", "d'entrée", "de sortie"], "Elle conserve des fichiers."]], "Périphérique suivant", "Périphérique");
  });
})();
