/* Leçons APPROFONDIES — lot 14, 2nde A (18/11/2026) : ℝ et ses sous-ensembles, disciplines affinitaires de l'histoire,
   définitions de la philosophie, lecture des cartes. Même gabarit et même mécanisme que 11-approfondies-lot4.js (remplacement
   EN PLACE ; ordre, clé, fiche APC, examen et scènes conservés ; partie « Entraînement au format de l'examen » et quiz
   d'origine repris). Simulations VRT_A en fin de fichier. */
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
  function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var r = a % b; a = b; b = r; } return a; }
  function facteurs(n) { var f = [], d = 2; while (n > 1) { while (n % d === 0) { f.push(d); n /= d; } d++; } return f; }
  function developpe(p, q) { var ent = Math.floor(Math.abs(p) / q), r = Math.abs(p) % q, vus = {}, ch = "", i = 0; while (r && !(r in vus) && i < 40) { vus[r] = i++; r *= 10; ch += Math.floor(r / q); r %= q; } var e = String(ent).replace(/\B(?=(\d{3})+(?!\d))/g, " "); if (!r) return (p < 0 ? "−" : "") + e + (ch ? "," + ch : ""); var k = vus[r]; return (p < 0 ? "−" : "") + e + "," + ch.slice(0, k) + "<span style='text-decoration:overline'>" + ch.slice(k) + "</span>…"; }
  function milliers(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  /* motif de pagne wax */
  function wax(id, fond, a, b) { return "<pattern id='" + id + "' width='22' height='22' patternUnits='userSpaceOnUse'><rect width='22' height='22' fill='" + fond + "'/><circle cx='11' cy='11' r='7' fill='" + a + "'/><circle cx='11' cy='11' r='3' fill='" + b + "'/><path d='M0 0l5 5M22 0l-5 5M0 22l5 -5M22 22l-5 -5' stroke='" + a + "' stroke-width='2'/></pattern>"; }

  /* ═══════════════════════ 2nde A MATHS — ℝ ET SES SOUS-ENSEMBLES ═══════════════════════ */
  var AR_OLD = ancien("2nde-a-maths-reels");
  function pagne3D() {
    var o = [], k, C = ["#E8A33D", "#1E499B", "#C62828", "#2E7D32"];
    o.push({ f: "boite", c: [0, -20, 0], d: [300, 20, 300], coul: "#8B5A2B", dessus: "#A06A38" });
    [[-130, -130], [130, -130], [130, 130], [-130, 130]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], -130, p[1]], r: 7, h: 100, n: 10, coul: "#6B4423" }); });
    for (k = 0; k < 25; k++) { var i = k % 5, j = Math.floor(k / 5); o.push({ f: "boite", c: [-80 + i * 40, -9, -80 + j * 40], d: [40, 2, 40], coul: C[(i + j) % 4], dessus: C[(i + 2 * j) % 4], div: false }); }
    for (k = 0; k <= 28; k++) { var t = k / 28; o.push({ f: "sphere", c: [-100 + 200 * t, -5, -100 + 200 * t], r: 2.6, coul: "#FBF8F2" }); }
    o.push({ f: "boite", c: [60, -6, -130], d: [120, 1, 12], coul: "#F7C948", dessus: "#F7C948", div: false });
    for (k = 0; k < 7; k++) o.push({ f: "boite", c: [6 + k * 18, -5, -126], d: [1.5, 1, 6], coul: "#1F2328", div: false });
    o.push({ f: "boite", c: [-118, -6, 60], d: [6, 2, 60], coul: "#9AA3AF", dessus: "#C9CED6", div: false });
    o.push({ f: "boite", c: [-108, -6, 60], d: [6, 2, 60], coul: "#9AA3AF", dessus: "#C9CED6", div: false });
    o.push({ f: "cylindre", c: [-122, -7, 100], r: 9, r2: 9, h: 3, n: 14, coul: "#1F2328" });
    o.push({ f: "cylindre", c: [-104, -7, 100], r: 9, r2: 9, h: 3, n: 14, coul: "#1F2328" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 2nde A HISTOIRE — LES DISCIPLINES AFFINITAIRES ═══════════════════════ */
  var HD_OLD = ancien("2nde-a-histoire-disciplines");
  function fouille3D() {
    var o = [], k, R = alea(77);
    [[105, 30, "#3B2A1E", "#4E7D2A"], [65, 50, "#B5651D", null], [10, 60, "#8C8577", null], [-40, 40, "#6E6A63", null]].forEach(function (c) { o.push({ f: "boite", c: [0, c[0], 0], d: [360, c[1], 140], coul: c[2], dessus: c[3] || c[2], div: false }); });
    for (k = 0; k < 4; k++) o.push({ f: "boite", c: [-150 + k * 34, 108, -71], d: [12, 6, 2], coul: "#2F80ED", div: false });
    for (k = 0; k < 10; k++) o.push({ f: "sphere", c: [-60 + R() * 120, 52 + R() * 26, -72], r: 3.2, coul: k % 2 ? "#1E6FD9" : "#F7C948" });
    for (k = 0; k < 7; k++) o.push({ f: "boite", c: [-140 + k * 34 + R() * 10, 2 + R() * 22, -72], d: [18 + R() * 8, 8, 3], coul: "#A0522D", dessus: "#B8693A", div: false });
    for (k = 0; k < 9; k++) o.push({ f: "sphere", c: [40 + R() * 110, 4 + R() * 26, -72], r: 4.2, coul: "#1B1410" });
    for (k = 0; k < 8; k++) o.push({ f: "boite", c: [192, -50 + k * 25 + 12.5, -66], d: [8, 25, 4], coul: k % 2 ? "#FBF8F2" : "#C62828", div: false });
    o.push({ f: "boite", c: [-210, 128, -40], d: [6, 4, 50], coul: "#6B4423", div: false });
    o.push({ f: "boite", c: [-210, 128, -76], d: [16, 2, 24], coul: "#9AA3AF", dessus: "#C9CED6", div: false });
    o.push({ f: "boite", c: [150, 124, 30], d: [60, 8, 40], coul: "#C9B28A", dessus: "#E9DFCF", div: false });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 2nde A PHILOSOPHIE — QU'EST-CE QUE LA PHILOSOPHIE ? ═══════════════════════ */
  var PD_OLD = ancien("2nde-a-philo-definitions");
  function palabre3D() {
    var o = [], k, R = alea(11);
    o.push({ f: "cylindre", c: [0, -6, 0], r: 230, h: 6, n: 30, coul: "#B88A5A", dessus: "#C9A06E" });
    o.push({ f: "cylindre", c: [0, 0, 0], r: 26, r2: 18, h: 150, n: 14, coul: "#6B4A2B" });
    [[-40, 150, 0], [40, 150, 10], [0, 150, -40], [0, 150, 40]].forEach(function (b) { o.push({ f: "cylindre", c: [b[0] * 0.3, 140, b[2] * 0.3], r: 7, r2: 4, h: 40, n: 8, coul: "#5D3A1E" }); });
    for (k = 0; k < 22; k++) { var a = k * 2.4, d = 30 + R() * 110; o.push({ f: "sphere", c: [Math.cos(a) * d, 175 + R() * 45, Math.sin(a) * d], r: 34 + R() * 16, coul: ["#2E6B2A", "#3E8E3A", "#356F2E"][k % 3] }); }
    var H = [["#7B3F99", "#5A3A1E"], ["#C62828", "#6B4423"], ["#1E499B", "#4A2E1A"], ["#E8A33D", "#5A3A1E"], ["#2E7D32", "#6B4423"], ["#F4F1EA", "#4A2E1A"]];
    for (k = 0; k < 6; k++) {
      var t = Math.PI / 2 + k * Math.PI / 3, x = Math.cos(t) * 120, z = -Math.sin(t) * 120;
      o.push({ f: "cylindre", c: [x, 0, z], r: 12, h: 18, n: 10, coul: "#8B5A2B", dessus: "#A06A38" });
      o.push({ f: "cylindre", c: [x, 18, z], r: 11, r2: 8, h: 32, n: 10, coul: H[k][0] });
      o.push({ f: "sphere", c: [x, 58, z], r: 9, coul: H[k][1] });
    }
    o.push({ f: "boite", c: [0, -1, -60], d: [70, 2, 40], coul: "#C9B28A", dessus: "#D9C49C", div: false });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ 2nde A GÉOGRAPHIE — LIRE UNE CARTE ═══════════════════════ */
  var GC_OLD = ancien("2nde-a-geo-cartes");
  function quartier3D() {
    var o = [], k, R = alea(5);
    o.push({ f: "boite", c: [0, -8, 0], d: [520, 8, 400], coul: "#7A6A4A", dessus: "#9DB36A" });
    o.push({ f: "boite", c: [-225, -3, 0], d: [70, 4, 400], coul: "#2F6EA5", dessus: "#4A90C2", div: false });
    for (k = 0; k < 14; k++) o.push({ f: "sphere", c: [-178 + R() * 14, 6, -190 + k * 29], r: [12, 9, 12], coul: k % 2 ? "#2E6B2A" : "#3E7D32" });
    o.push({ f: "boite", c: [-110, -2, -40], d: [110, 2, 320], coul: "#7FB2D9", dessus: "#A9CDE8", div: false });
    o.push({ f: "boite", c: [0, -2, 0], d: [14, 2, 400], coul: "#6F737C", dessus: "#8E939C", div: false });
    o.push({ f: "boite", c: [40, -2, -60], d: [400, 2, 14], coul: "#6F737C", dessus: "#8E939C", div: false });
    [-140, -100, -60].forEach(function (x, i) { [-175, -135, -20, 20, 70, 120].forEach(function (z, j) { o.push({ f: "boite", c: [x, 10, z], d: [24, 20, 22], coul: "#E9E2D2", dessus: (i + j) % 3 ? "#9AA3AF" : "#B5651D" }); }); });
    [40, 80, 120].forEach(function (x, i) { [-175, -135, -20].forEach(function (z, j) { o.push({ f: "boite", c: [x, 10, z], d: [24, 20, 22], coul: "#E9E2D2", dessus: (i + j) % 2 ? "#9AA3AF" : "#B5651D" }); }); });
    o.push({ f: "cone", c: [150, -4, 120], r: 110, h: 60, n: 20, coul: "#8C9A5A" });
    o.push({ f: "boite", c: [150, 70, 120], d: [70, 24, 34], coul: "#F4E7C8", dessus: "#C62828" });
    o.push({ f: "cylindre", c: [192, 56, 120], r: 1.6, h: 44, n: 6, coul: "#C9CED6" });
    o.push({ f: "boite", c: [204, 94, 120], d: [24, 14, 1], coul: "#F7C948", div: false });
    o.push({ f: "cylindre", c: [-80, 0, -95], r: 16, h: 14, n: 14, coul: "#C2540A", dessus: "#E8A33D" });
    for (k = 0; k <= 18; k++) { var t = k / 18; o.push({ f: "sphere", c: [-80 + 230 * t, 18 + 44 * Math.max(0, (t - 0.45) / 0.55), -95 + 215 * t], r: 3, coul: ROUGE }); }
    o.push({ f: "cylindre", c: [220, 0, -170], r: 26, h: 3, n: 20, coul: "#FBF8F2" });
    o.push({ f: "boite", c: [220, 5, -158], d: [6, 2, 24], coul: "#C62828", div: false });
    o.push({ f: "boite", c: [220, 5, -182], d: [6, 2, 24], coul: "#1F2328", div: false });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════════════════ SIMULATIONS ═══════════════════════ */
  VRT_A("2nde-a-maths-reels", 1, "Partage la tontine : décimal ou pas, et combien en francs ?", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:8px 18px;align-items:end'><label class='labo-c'><span>Caisse (F)</span><input type='number' value='100000' min='1' step='500' data-c style='width:120px;font:inherit;padding:6px'></label><label class='labo-c'><span>Membres : <b data-nv>6</b></span><input type='range' min='2' max='16' value='6' data-n></label></div><div data-v style='display:flex;flex-wrap:wrap;gap:4px;margin:10px 0'></div><p class='labo-r' data-r></p>";
    var C = el.querySelector("[data-c]"), N = el.querySelector("[data-n]");
    function maj() {
      var c = Math.max(1, parseInt(C.value, 10) || 0), n = parseInt(N.value, 10), g = pgcd(c, n), p = c / g, qq = n / g, F = facteurs(qq), ok = F.every(function (x) { return x === 2 || x === 5; }), part = Math.floor(c / n), reste = c - part * n, k, v = "";
      el.querySelector("[data-nv]").textContent = n;
      for (k = 0; k < n; k++) v += "<span style='display:inline-flex;flex-direction:column;align-items:center;padding:4px 6px;border-radius:8px;background:" + ["#E8A33D", "#1E499B", "#C62828", "#2E7D32"][k % 4] + ";color:#fff;font-size:12px;font-weight:700'>👗<span>" + milliers(part) + " F</span></span>";
      el.querySelector("[data-v]").innerHTML = v + (reste ? "<span style='align-self:center;padding:4px 8px;border:2px dashed #4D5163;border-radius:8px;font-size:12px;font-weight:700'>caisse : " + reste + " F</span>" : "");
      el.querySelector("[data-r]").innerHTML = milliers(c) + " ÷ " + n + " = " + (g > 1 ? milliers(p) + "/" + qq + " = " : "") + "<b>" + developpe(p, qq) + "</b> · " + (qq === 1 ? "<b style='color:" + VERT + "'>entier : partage exact</b>" : "dénominateur " + qq + " = " + F.join(" × ") + " · " + (ok ? "<b style='color:" + VERT + "'>décimal</b>" : "<b style='color:" + ROUGE + "'>rationnel non décimal</b>")) + " · en francs : <b>" + milliers(part) + " F</b> chacune" + (reste ? ", <b>" + reste + " F</b> restent en caisse" : ", rien en caisse");
    }
    C.addEventListener("input", maj); N.addEventListener("input", maj); maj();
  });
  VRT_A("2nde-a-histoire-disciplines", 2, "Datation au carbone 14 : règle le pourcentage restant", function (el) {
    el.innerHTML = "<label class='labo-c'><span>Carbone 14 restant : <b data-pv>88</b> %</span><input type='range' min='1' max='100' step='0.5' value='88' data-p style='width:260px'></label><div style='display:flex;flex-wrap:wrap;gap:6px;margin:8px 0'>" + [[88, "charbon de Mbalmayo"], [50, "une demi-vie"], [25, "deux demi-vies"], [3, "abri ancien"]].map(function (b) { return "<button type='button' class='btn-l' data-b='" + b[0] + "'>" + b[0] + " % · " + b[1] + "</button>"; }).join("") + "</div><div data-g></div><p class='labo-r' data-r></p>";
    var P = el.querySelector("[data-p]"), T = 5730, TM = 30000, X = function (t) { return 50 + t / TM * 400; }, Y = function (p) { return 170 - p * 1.5; };
    var courbe = "", t; for (t = 0; t <= TM; t += 300) courbe += (t ? "L" : "M") + X(t).toFixed(1) + " " + Y(100 * Math.pow(0.5, t / T)).toFixed(1);
    function maj() {
      var p = parseFloat(P.value), age = Math.round(T * Math.log(100 / p) / Math.LN2 / 10) * 10, an = 2026 - age, s = "<rect width='470' height='200' fill='#FBF8F2'/><path d='M50 20V170H455' stroke='" + NUIT + "' stroke-width='2' fill='none'/>", k;
      for (k = 0; k <= 5; k++) s += "<path d='M" + X(k * T) + " 170v5' stroke='" + NUIT + "'/>" + txt(X(k * T), 188, k ? milliers(k * T) : "0", { s: 9, c: GRIS, w: 600 });
      [100, 50, 25].forEach(function (v) { s += txt(44, Y(v) + 4, v + " %", { s: 9, a: "end", c: GRIS, w: 600 }) + "<path d='M50 " + Y(v) + "H455' stroke='#E3E7EF' stroke-dasharray='3 3'/>"; });
      s += "<path d='" + courbe + "' stroke='" + VERT + "' stroke-width='3' fill='none'/>";
      var x = Math.min(X(age), 455), y = Y(p);
      s += "<path d='M50 " + y + "H" + x + "V170' stroke='" + ROUGE + "' stroke-dasharray='4 3' fill='none'/><circle cx='" + x + "' cy='" + y + "' r='6' fill='" + ROUGE + "' stroke='#fff' stroke-width='2'/>" + txt(250, 16, "années écoulées depuis la mort de l'arbre", { s: 10, c: GRIS, w: 600 });
      el.querySelector("[data-pv]").textContent = String(p).replace(".", ",");
      el.querySelector("[data-g]").innerHTML = "<svg viewBox='0 0 470 200' style='max-width:520px;width:100%' role='img' aria-label='Courbe de décroissance du carbone 14'>" + s + "</svg>";
      el.querySelector("[data-r]").innerHTML = "Âge ≈ 5 730 × log₂(100 / " + String(p).replace(".", ",") + ") ≈ <b>" + milliers(age) + " ans</b> · " + (age > TM ? "au-delà du graphique · " : "") + "date ≈ <b>" + (an > 0 ? "an " + an : milliers(-an + 1) + " av. J.-C.") + "</b>";
    }
    P.addEventListener("input", maj);
    el.querySelectorAll("[data-b]").forEach(function (b) { b.addEventListener("click", function () { P.value = b.dataset.b; maj(); }); });
    maj();
  });
  VRT_A("2nde-a-philo-definitions", 1, "Opinion ou question philosophique ?", function (el) {
    exercice(el, [["« Les filles n'aiment pas les maths. » C'est… ___", ["une opinion", "une question philosophique", "un fait vérifié"], "Généralisation sans preuve : une opinion (doxa)."], ["« Qu'est-ce qui rend une loi juste ? » C'est… ___", ["une question philosophique", "une opinion", "un fait vérifié"], "Question sur une notion fondamentale : la justice."], ["« Yaoundé est la capitale du Cameroun. » C'est… ___", ["un fait vérifié", "une opinion", "une question philosophique"], "Vérifiable : un fait."], ["« Tout le monde sait que l'argent fait le bonheur. » C'est… ___", ["une opinion", "un fait vérifié", "une question philosophique"], "« Tout le monde sait » : formule typique de l'opinion."], ["« Le bonheur dépend-il de l'argent ? » C'est… ___", ["une question philosophique", "une opinion", "un fait vérifié"], "Elle appelle des arguments, pas un simple avis."], ["« Doit-on toujours obéir à ses parents ? » C'est… ___", ["une question philosophique", "un fait vérifié", "une opinion"], "Question sur le devoir et la liberté."], ["« Les élèves de série A ne trouvent jamais de travail. » C'est… ___", ["une opinion", "un fait vérifié", "une question philosophique"], "« Jamais » : un contre-exemple suffit à la réfuter."]], "Phrase suivante", "Phrase");
  });
  VRT_A("2nde-a-geo-cartes", 1, "Mesure sur la carte, trouve la distance réelle", function (el) {
    el.innerHTML = "<div style='display:flex;flex-wrap:wrap;gap:8px 18px;align-items:end'><label class='labo-c'><span>Échelle</span><select data-e style='font:inherit;padding:6px'>" + [10000, 25000, 50000, 200000, 500000].map(function (d) { return "<option value='" + d + "'>1/" + milliers(d) + "</option>"; }).join("") + "</select></label><label class='labo-c'><span>Sur la carte : <b data-dv>3,5</b> cm</span><input type='range' min='0.5' max='15' step='0.5' value='3.5' data-d style='width:220px'></label></div><div data-g style='margin:10px 0'></div><p class='labo-r' data-r></p>";
    var E = el.querySelector("[data-e]"), D = el.querySelector("[data-d]");
    function nb(x) { return milliers(Math.round(x * 1000) / 1000).replace(".", ","); }
    function maj() {
      var e = parseInt(E.value, 10), d = parseFloat(D.value), cm = d * e, m = cm / 100, km = m / 1000, px = d * 28;
      el.querySelector("[data-dv]").textContent = String(d).replace(".", ",");
      var s = "<rect width='470' height='70' fill='#F3EFE2'/><rect x='10' y='40' width='" + (15 * 28 + 10) + "' height='22' fill='#F7C948' stroke='#B8860B'/>", k;
      for (k = 0; k <= 15; k++) s += "<path d='M" + (15 + k * 28) + " 40v" + (k % 5 ? 8 : 13) + "' stroke='#1F2328'/>" + (k % 5 ? "" : txt(15 + k * 28, 60, String(k), { s: 9, c: "#1F2328", w: 600 }));
      s += "<circle cx='15' cy='22' r='7' fill='#E8A33D' stroke='#fff' stroke-width='2'/><rect x='" + (8 + px) + "' y='15' width='14' height='14' fill='#C62828' stroke='#fff' stroke-width='2'/><path d='M15 22H" + (8 + px) + "' stroke='#C62828' stroke-width='3' stroke-dasharray='6 4'/>";
      el.querySelector("[data-g]").innerHTML = "<svg viewBox='0 0 470 70' style='max-width:520px;width:100%' role='img' aria-label='Règle graduée en centimètres sous un trajet du marché au refuge'>" + s + "</svg>";
      el.querySelector("[data-r]").innerHTML = String(d).replace(".", ",") + " cm × " + milliers(e) + " = <b>" + nb(cm) + " cm</b> = <b>" + nb(m) + " m</b> = <b>" + nb(km) + " km</b>" + (m < 2000 ? " · à pied (5 km/h) : environ <b>" + Math.max(1, Math.round(m / 83)) + " min</b>" : " · à pied : environ <b>" + nb(Math.round(km / 5 * 10) / 10) + " h</b>");
    }
    E.addEventListener("change", maj); D.addEventListener("input", maj); maj();
  });
})();
