/* Leçons GRATUITES — Géographie de 6e, lot 1 (24/11/2026) : rangs 1 (la géographie), 2 (notre planète la Terre),
   3 (TP 1 : localiser un lieu sur la carte). Aucune leçon n'existait en géographie de 6e. Même gabarit que les leçons
   d'histoire de 6e : situation-problème résolue en étapes et formules, 2 planches 2D, 1 planche 3D, simulation,
   entraînement au format de l'examen, quiz de 10. */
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
  function q(qq, bonne, f1, f2, e) { return { q: qq, r: [bonne, f1, f2], b: 0, e: e }; }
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
  function def(t, h) { return "<div class='def'><b>" + t + "</b>" + h + "</div>"; }
  function formule(h) { return "<p class='formule'>" + h + "</p>"; }
  function ex(h, t) { return "<div class='ex'><b>" + (t || "Exemple") + "</b>" + h + "</div>"; }
  function astuce(h, t) { return "<div class='astuce'><b>" + (t || "Astuce") + "</b>" + h + "</div>"; }
  function attention(h, t) { return "<div class='attention'><b>" + (t || "Attention") + "</b>" + h + "</div>"; }
  function savais(h) { return "<div class='savais'><b>Le savais-tu ?</b>" + h + "</div>"; }
  function F(nom, f, calcul) { return { nom: nom, f: f, calcul: calcul }; }
  /* lignes trop longues pour leur case : passage à la ligne (largeur estimée d'après la taille du texte) */
  function plier(l, larg, s) { var m = Math.max(8, Math.floor(larg / (s * .5))), R = [], c = ""; if (l.length <= m) return [l]; l.replace(/([«→≈]) /g, "$1\u00a0").replace(/ ([»?!:;])/g, "\u00a0$1").split(" ").forEach(function (w) { if (c && (c + " " + w).length > m) { R.push(c); c = w; } else c = c ? c + " " + w : w; }); R.push(c); return R; }
  function colonnes(titre, cols, h, alt) {
    var W = 640, n = cols.length, w = (W - 30 - (n - 1) * 12) / n, s = "<rect width='640' height='" + h + "' fill='#FBF8F2'/>" + txt(320, 28, titre, { s: 15 });
    cols.forEach(function (c, i) {
      var x = 15 + i * (w + 12);
      s += "<rect x='" + x + "' y='44' width='" + w + "' height='" + (h - 58) + "' rx='12' fill='#fff' stroke='" + c.c + "' stroke-width='2'/><rect x='" + x + "' y='44' width='" + w + "' height='34' rx='11' fill='" + c.c + "'/>" + txt(x + w / 2, 66, c.t, { s: Math.min(13.5, (w - 10) / (c.t.length * .56)), c: "#fff" });
      var G = c.l.map(function (l) { return plier(l, w - 2 * 10, 11.5); }), nb = 0; G.forEach(function (g) { nb += g.length - .38 * (g.length - 1); });
      var pas = Math.min(23, (h - 122) / Math.max(1, nb - 1)), y = 100;
      G.forEach(function (g, k) { var fl = c.l[k].charAt(0) === "→"; g.forEach(function (l, j) { s += txt(x + 10 + (fl && j ? 12 : 0), y, l, { s: Math.min(11.5, (w - 10 - 6 - (fl && j ? 12 : 0)) / (l.length * .54)), a: "start", w: fl ? 800 : 550, c: fl ? c.c : NUIT }); y += j < g.length - 1 ? pas * .62 : pas; }); });
    });
    return svg(640, h, alt || titre, "", s);
  }
  function P2(titre, legende, s) { return { type: "2D", titre: titre, legende: legende, svg: s }; }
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
  function apc(situation, tache) { return { module: "Géographie de 6e", famille: "Vie sociale et culturelle", agir: "Se situer dans l'espace et comprendre son milieu pour mieux l'habiter et le protéger", situation: situation, tache: tache }; }
  function integ(qc, opts, bonne, rep, exo, exoRep, sit, tache, attendu) {
    return "<div class='integ'><h3>Partie A : évaluation des ressources</h3><p><strong>Question de cours.</strong> " + qc + "</p><ol type='a'>" + opts.map(function (o) { return "<li>" + o + "</li>"; }).join("") + "</ol><details><summary>Voir la réponse</summary><p><strong>" + bonne + "</strong>. " + rep + "</p></details>" +
      "<p><strong>Exercice.</strong> " + exo + "</p><details><summary>Voir la réponse</summary><p>" + exoRep + "</p></details>" +
      "<h3>Partie B : évaluation des compétences</h3><p><strong>Situation.</strong> " + sit + "</p><p><strong>Tâche.</strong> " + tache + "</p><details><summary>Voir une réponse attendue</summary><p>" + attendu + "</p></details></div>";
  }  /* Évaluation au format APC des épreuves de géographie (BEPC 2026, séquentielles de 3e) : partie A (savoirs, savoir-faire)
     et partie B (situation-problème, supports, trois consignes notées), avec barème et corrigé. */
  function evalApc(o) {
    function det(r) { return "<details><summary>Voir la réponse</summary><p>" + r + "</p></details>"; }
    var s = "<div class='integ'><h3>Partie A : la vérification des ressources (9 points)</h3><p><strong>A1. La vérification des savoirs</strong></p>" +
      "<p>1. <strong>Définitions</strong> : " + o.defs.map(function (d) { return d[0]; }).join(" ; ") + ". <em>(0,5 pt × " + o.defs.length + " = " + (o.defs.length * 0.5).toString().replace(".", ",") + " pts)</em></p>" + det(o.defs.map(function (d) { return "<strong>" + d[0] + "</strong> : " + d[1]; }).join("<br>")) +
      o.cours.map(function (c, i) { return "<p>" + (i + 2) + ". " + c[0] + " <em>(" + c[2] + ")</em></p>" + det(c[1]); }).join("") +
      "<p><strong>A2. La vérification des savoir-faire</strong></p><p>" + o.sf[0] + " <em>(" + o.sf[2] + ")</em></p>" + det(o.sf[1]) +
      "<h3>Partie B : la vérification de l'agir compétent (9 points)</h3><p><strong>Situation-problème.</strong> " + o.sit + "</p>" +
      o.supports.map(function (d, i) { return "<p><strong>Document " + (i + 1) + " : " + d[0] + "</strong><br>" + d[1] + "</p>"; }).join("") +
      "<p><strong>Consigne</strong> : effectue les tâches suivantes.</p>" + o.consignes.map(function (c, i) { return "<p>" + (i + 1) + ". " + c[0] + " <em>(3 pts)</em></p>" + det(c[1]); }).join("") +
      "<p><em>Présentation : 2 points.</em></p></div>";
    return s;
  }
  function frise(titre, pts, h, alt) {
    var s = "<rect width='640' height='" + h + "' fill='#FBF8F2'/>" + txt(320, 28, titre, { s: 15 }) + "<line x1='30' y1='" + (h / 2 + 6) + "' x2='610' y2='" + (h / 2 + 6) + "' stroke='#1E499B' stroke-width='4' stroke-linecap='round'/>";
    var n = pts.length, marge = 68, pas = (640 - 2 * marge) / (n - 1);   /* les textes des deux bouts restent dans le cadre */
    pts.forEach(function (p, i) {
      var x = marge + i * pas, haut = i % 2 === 0, y0 = h / 2 + 6;
      s += "<circle cx='" + x + "' cy='" + y0 + "' r='8' fill='" + (p.c || "#C2540A") + "' stroke='#fff' stroke-width='3'/>" + txt(x, haut ? y0 - 20 : y0 + 30, p.a, { s: 12.5, c: p.c || "#C2540A" });
      (p.l || []).forEach(function (l, k) { s += txt(x, haut ? y0 - 38 - (p.l.length - 1 - k) * 15 : y0 + 48 + k * 15, l, { s: 10.5, w: 550 }); });
    });
    return svg(640, h, alt || titre, "", s);
  }
  /* ═══════════════ RANG 1 : LA GÉOGRAPHIE ═══════════════ */
  function bureauGeo3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [460, 6, 240], coul: "#8B6B4A", dessus: "#A68A5E" }];
    o.push({ f: "boite", c: [0, 60, 0], d: [380, 10, 170], coul: "#6B4423", dessus: "#8A5A33" });
    [[-180, -75], [180, -75], [-180, 75], [180, 75]].forEach(function (p) { o.push({ f: "boite", c: [p[0], 28, p[1]], d: [10, 56, 10], coul: "#5A3A1E" }); });
    o.push({ f: "cylindre", c: [-120, 65, 10], r: 20, h: 6, n: 14, coul: "#3B4252" });
    o.push({ f: "boite", c: [-120, 80, 10], d: [4, 24, 4], coul: "#3B4252" });
    o.push({ f: "sphere", c: [-120, 118, 10], r: 32, coul: "#2E86AB" });
    o.push({ f: "sphere", c: [-128, 126, -20], r: 12, coul: "#5A9A3A" });
    o.push({ f: "boite", c: [40, 66, -10], d: [150, 2, 100], coul: "#F4EDD8", dessus: "#F4EDD8" });
    o.push({ f: "boite", c: [20, 68, -20], d: [60, 1, 40], coul: "#9AC48A", dessus: "#9AC48A", div: false });
    o.push({ f: "boite", c: [70, 68, 10], d: [40, 1, 2], coul: "#2E86AB", dessus: "#2E86AB", div: false });
    o.push({ f: "cylindre", c: [140, 65, 50], r: 18, h: 8, n: 16, coul: "#B07A00" });
    o.push({ f: "boite", c: [140, 74, 50], d: [2, 1, 26], coul: "#C62828", div: false });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-la-geographie", 2, "Calcule les distances avec l'échelle", function (el) {
    exercice(el, [["À 1/10 000, 3 cm sur la carte représentent ___.", ["300 m", "30 m", "3 km"], "3 × 10 000 = 30 000 cm = 300 m."], ["À 1/50 000, 2 cm représentent ___.", ["1 km", "100 m", "10 km"], "2 × 50 000 = 100 000 cm = 1 km."], ["À 1/100 000, 7 cm représentent ___.", ["7 km", "700 m", "70 km"], "1 cm = 1 km."], ["À 1/25 000, 4 cm représentent ___.", ["1 km", "250 m", "4 km"], "4 × 25 000 = 100 000 cm = 1 km."], ["Le relief est un sujet de géographie ___.", ["physique", "humaine", "économique"], "Le milieu naturel."], ["Le commerce au marché est un sujet de géographie ___.", ["humaine", "physique", "climatique"], "Les activités des hommes."]], "Calcul suivant", "Calcul");
  });
  /* ═══════════════ RANG 2 : NOTRE PLANÈTE LA TERRE ═══════════════ */
  function terreSoleil3D() {
    var o = [];
    o.push({ f: "sphere", c: [-190, 0, 30], r: 54, coul: "#F7C948" });
    o.push({ f: "sphere", c: [60, 0, 0], r: 46, coul: "#2E86AB" });
    [[38, 18, -32], [78, -20, -32], [52, -10, -40], [96, 14, -14], [30, 38, -10]].forEach(function (p, i) {
      o.push({ f: "sphere", c: p, r: i === 2 ? 14 : 12, coul: "#5A9A3A" });
    });
    o.push({ f: "sphere", c: [60, 48, -4], r: 10, coul: "#F4F6F8" });
    o.push({ f: "sphere", c: [60, -48, -4], r: 10, coul: "#F4F6F8" });
    o.push({ f: "sphere", c: [170, 30, -30], r: 13, coul: "#B0B6BE" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-notre-planete-terre", 2, "Teste tes connaissances sur la Terre", function (el) {
    exercice(el, [["La Terre est la ___ planète à partir du Soleil.", ["3e", "1re", "5e"], "Mercure, Vénus, puis la Terre."], ["2 × 3,14 × 6 370 km ≈ ___.", ["40 000 km", "20 000 km", "6 370 km"], "C'est la circonférence de la Terre."], ["71 % de 510 millions de km² ≈ ___.", ["362 millions de km²", "148 millions de km²", "71 millions de km²"], "0,71 × 510 ≈ 362."], ["Le plus grand continent est ___.", ["l'Asie", "l'Afrique", "l'Europe"], "Environ 44 millions de km²."], ["Le satellite naturel de la Terre est ___.", ["la Lune", "le Soleil", "Mars"], "Il tourne autour de la Terre."], ["150 000 000 km ÷ 300 000 km/s = ___.", ["500 s", "50 s", "5 000 s"], "Soit environ 8 min 20 s."]], "Question suivante", "Question");
  });

  /* ═══════════════ RANG 3 : TP 1, LOCALISER UN LIEU SUR LA CARTE ═══════════════ */
  function globeRepere3D() {
    var R = 92, cy = 0, o = [{ f: "sphere", c: [0, cy, 0], r: R, coul: "#9FC5E8" }], k, a;
    for (k = 0; k < 24; k++) {
      a = k * Math.PI / 12;
      o.push({ f: "sphere", c: [Math.round((R + 2) * Math.sin(a)), cy, Math.round(-(R + 2) * Math.cos(a))], r: 3.5, coul: ROUGE });
    }
    for (k = -5; k <= 5; k++) {
      a = k * Math.PI / 12;
      o.push({ f: "sphere", c: [0, Math.round(cy + (R + 2) * Math.sin(a)), Math.round(-(R + 2) * Math.cos(a))], r: 3.5, coul: VERT });
    }
    var la = 6 * Math.PI / 180, lo = 12 * Math.PI / 180;
    o.push({ f: "sphere", c: [Math.round((R + 5) * Math.cos(la) * Math.sin(lo)), Math.round(cy + (R + 5) * Math.sin(la)), Math.round(-(R + 5) * Math.cos(la) * Math.cos(lo))], r: 8, coul: "#F7C948" });
    o.push({ f: "sphere", c: [0, cy + R + 4, 0], r: 6, coul: NUIT });
    o.push({ f: "sphere", c: [0, cy - R - 4, 0], r: 6, coul: NUIT });
    return o;
  }
  function quadrillage(titre, h, alt) {
    var y0 = 46, hh = h - 90, w = hh * 9 / 13, x0 = 320 - w / 2, s = "<rect width='640' height='" + h + "' fill='#FBF8F2'/>" + txt(320, 26, titre, { s: 15 }), i, x, y;
    s += "<rect x='" + x0 + "' y='" + y0 + "' width='" + w + "' height='" + hh + "' fill='#EAF3EA' stroke='#9AA3AF'/>";
    for (i = 0; i <= 9; i++) { x = x0 + i * w / 9; s += "<line x1='" + x + "' y1='" + y0 + "' x2='" + x + "' y2='" + (y0 + hh) + "' stroke='#9AA3AF' stroke-width='1'/>" + txt(x, y0 + hh + 16, (8 + i) + "° E", { s: 10, w: 600, c: GRIS }); }
    for (i = 0; i <= 6; i++) { y = y0 + hh - (1 + 2 * i) * hh / 13; s += "<line x1='" + x0 + "' y1='" + y + "' x2='" + (x0 + w) + "' y2='" + y + "' stroke='#9AA3AF' stroke-width='1'/>" + txt(x0 - 8, y + 4, (2 + 2 * i) + "° N", { s: 10, w: 600, c: GRIS, a: "end" }); }
    function pt(lat, lon, nom, c, d) {
      var px = x0 + (lon - 8) * w / 9, py = y0 + hh - (lat - 1) * hh / 13;
      return "<circle cx='" + px + "' cy='" + py + "' r='6' fill='" + c + "' stroke='#fff' stroke-width='2'/>" + txt(px + (d || 10), py + 4, nom, { s: 11, a: d < 0 ? "end" : "start", c: c, halo: true });
    }
    /* vrai contour du Cameroun (VRT_CARTE) sous le quadrillage */
    s += "<path d='" + VRT_CARTE.chemin([VRT_CARTE.pays], function (l) { return x0 + (l - 8) * w / 9; }, function (l) { return y0 + hh - (l - 1) * hh / 13; }) + "' fill='#8FBF8F' fill-opacity='.45' stroke='#3E7A4B' stroke-width='1.6' stroke-linejoin='round'/>";
    s += pt(3.87, 11.52, "Yaoundé", BLEU, 10) + pt(4.05, 9.7, "Douala", ROUGE, -10) + pt(9.3, 13.4, "Garoua", VERT, 10) + pt(10.6, 14.3, "Maroua", TERRE, 10);
    s += "<path d='M600 70 v-26 m-7 10 l7 -10 l7 10' stroke='" + NUIT + "' stroke-width='3' fill='none'/>" + txt(600, 88, "N", { s: 13 });
    return svg(640, h, alt || titre, "", s);
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-tp-localiser-lieu", 2, "Trouve les coordonnées et les distances", function (el) {
    exercice(el, [["La latitude de l'équateur est ___.", ["0°", "90°", "180°"], "C'est le parallèle de départ."], ["Yaoundé (3° 52′ N) est dans l'hémisphère ___.", ["Nord", "Sud", "Ouest"], "N = Nord."], ["Une ville à 13° E est à l'___ du méridien de Greenwich.", ["est", "ouest", "nord"], "E = Est."], ["Le méridien de Greenwich passe près de ___.", ["Londres", "Yaoundé", "Dakar"], "En Angleterre."], ["3° de latitude ≈ ___.", ["333 km", "33 km", "3 330 km"], "3 × 111 = 333 km."], ["Garoua est au ___ de Yaoundé.", ["nord", "sud", "ouest"], "Sa latitude est plus grande."]], "Question suivante", "Question");
  });
})();
