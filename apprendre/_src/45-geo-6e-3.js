/* Leçons GRATUITES — Géographie de 6e, lot 3 (01/12/2026) : rangs 7 (la notion d'environnement), 8 (les milieux
   bioclimatiques du Cameroun), 9 (TP 4 : le diagramme ombrothermique). Même gabarit que les lots 1 et 2. */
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

  function arbre(x, z, h, coul) {
    return [{ f: "cylindre", c: [x, 0, z], r: 4, h: h * 0.55, n: 8, coul: "#6B4423" }, { f: "sphere", c: [x, h * 0.65, z], r: h * 0.3, coul: coul || "#2F7D32" }];
  }

  /* ═══════════════ RANG 7 : LA NOTION D'ENVIRONNEMENT ═══════════════ */
  function cour3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [480, 6, 260], coul: "#B5834E", dessus: "#C99A63" }];
    o.push({ f: "boite", c: [0, -2, 90], d: [480, 3, 46], coul: "#2E86AB", dessus: "#4FA3C8", div: false });
    o.push({ f: "boite", c: [-140, 34, -50], d: [150, 68, 70], coul: "#E8DFC9", dessus: "#C62828" });
    o.push({ f: "boite", c: [-140, 20, -86], d: [24, 40, 2], coul: "#6B4423", div: false });
    o = o.concat(arbre(60, -40, 110), arbre(120, 10, 90, "#3E8E41"), arbre(170, -60, 100));
    o.push({ f: "cylindre", c: [-20, 0, -100], r: 12, h: 30, n: 12, coul: VERT });
    o.push({ f: "boite", c: [-20, 31, -100], d: [26, 3, 26], coul: "#145A3A", div: false });
    o.push({ f: "boite", c: [20, 2, -100], d: [14, 4, 10], coul: "#9AA3AF", div: false });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-notion-environnement", 2, "Classe les éléments de l'environnement", function (el) {
    exercice(el, [["Le fleuve Sanaga est un élément ___.", ["naturel non vivant", "créé par l'homme", "naturel vivant"], "L'eau ne vit pas."], ["Le manguier de la cour est un élément ___.", ["naturel vivant", "naturel non vivant", "créé par l'homme"], "Une plante vit."], ["Le pont sur le Wouri est un élément ___.", ["créé par l'homme", "naturel vivant", "naturel non vivant"], "Construit par l'homme."], ["30 élèves × 0,2 kg = ___.", ["6 kg", "60 kg", "3 kg"], "Déchets par jour."], ["Garder un sac pour le réutiliser, c'est ___.", ["réutiliser", "recycler", "réduire"], "Une deuxième vie pour l'objet."], ["Composter les restes de repas, c'est ___.", ["recycler", "réduire", "jeter"], "Ils deviennent de l'engrais."]], "Élément suivant", "Élément");
  });

  /* ═══════════════ RANG 8 : LES MILIEUX BIOCLIMATIQUES DU CAMEROUN ═══════════════ */
  function bandes3D() {
    var o = [], zones = [[-180, "#2F7D32", "#1F5E22", 5, 110], [-60, "#7FA347", "#4E7D2E", 3, 80], [60, "#C9B46A", "#6E8E3A", 2, 60], [180, "#E3C98E", "#8A9A4A", 1, 46]], k;
    zones.forEach(function (zn) {
      o.push({ f: "boite", c: [zn[0], -6, 0], d: [120, 6, 220], coul: zn[1], dessus: zn[1] });
      for (k = 0; k < zn[3]; k++) o = o.concat(arbre(zn[0] - 40 + (k % 3) * 40, -70 + Math.floor(k / 3) * 70 + (k % 2) * 30, zn[4], zn[2]));
    });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-milieux-bioclimatiques", 2, "Quel milieu bioclimatique ?", function (el) {
    exercice(el, [["Forêt dense, 2 saisons des pluies : milieu ___.", ["équatorial", "sahélien", "montagnard"], "Le Sud du Cameroun."], ["Steppe, 8 mois secs : milieu ___.", ["sahélien", "équatorial", "soudanien"], "L'Extrême-Nord."], ["Savane, une saison des pluies : milieu ___.", ["tropical soudanien", "équatorial", "sahélien"], "Adamaoua et Nord."], ["Climat frais, sols volcaniques : milieu ___.", ["montagnard", "sahélien", "équatorial"], "Hauts plateaux de l'Ouest."], ["2 000 m d'altitude : baisse de ___.", ["12 °C", "1,2 °C", "20 °C"], "20 × 0,6."], ["1 500 ÷ 750 = ___.", ["2", "20", "750"], "Rapport de deux pluies annuelles."]], "Milieu suivant", "Milieu");
  });

  /* ═══════════════ RANG 9 : TP 4, LE DIAGRAMME OMBROTHERMIQUE ═══════════════ */
  var MOIS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
  var GT = [27, 29, 32, 33, 31, 28, 27, 26, 27, 28, 28, 27], GP = [0, 0, 3, 30, 100, 140, 180, 230, 200, 70, 2, 0];
  function ombro(titre, T, P, h, alt) {
    var x0 = 70, x1 = 590, yb = h - 40, sc = 1.6, pas = (x1 - x0) / 12, s = "<rect width='640' height='" + h + "' fill='#FBF8F2'/>" + txt(320, 24, titre, { s: 14 }), i, y;
    for (i = 0; i < 12; i++) if (P[i] < 2 * T[i]) s += "<rect x='" + (x0 + i * pas) + "' y='" + (yb - 100 * sc) + "' width='" + pas + "' height='" + (100 * sc) + "' fill='#FBE3B5'/>";
    for (i = 0; i <= 5; i++) { y = yb - i * 20 * sc; s += "<line x1='" + x0 + "' y1='" + y + "' x2='" + x1 + "' y2='" + y + "' stroke='#D9DEEA'/>" + txt(x0 - 8, y + 4, String(i * 20), { s: 10, a: "end", c: BLEU, w: 600 }) + txt(x1 + 8, y + 4, String(i * 10), { s: 10, a: "start", c: ROUGE, w: 600 }); }
    s += txt(x0 - 8, yb - 100 * sc - 14, "P (mm)", { s: 10, a: "end", c: BLEU }) + txt(x1 + 8, yb - 100 * sc - 14, "T (°C)", { s: 10, a: "start", c: ROUGE });
    for (i = 0; i < 12; i++) {
      var hp = Math.min(P[i], 100) * sc, bx = x0 + i * pas + pas * 0.2;
      s += "<rect x='" + bx + "' y='" + (yb - hp) + "' width='" + pas * 0.6 + "' height='" + hp + "' fill='#4FA3C8'/>";
      if (P[i] > 100) s += "<path d='M" + bx + " " + (yb - hp) + " l" + (pas * 0.15) + " -6 l" + (pas * 0.15) + " 6 l" + (pas * 0.15) + " -6 l" + (pas * 0.15) + " 6' stroke='#1E499B' stroke-width='2' fill='none'/>" + txt(bx + pas * 0.3, yb - hp - 10, String(P[i]), { s: 9.5, c: BLEU });
      s += txt(x0 + i * pas + pas / 2, yb + 16, MOIS[i], { s: 11 });
    }
    s += "<polyline points='" + T.map(function (t, k) { return (x0 + k * pas + pas / 2) + "," + (yb - 2 * t * sc); }).join(" ") + "' fill='none' stroke='" + ROUGE + "' stroke-width='3'/>";
    T.forEach(function (t, k) { s += "<circle cx='" + (x0 + k * pas + pas / 2) + "' cy='" + (yb - 2 * t * sc) + "' r='3.5' fill='" + ROUGE + "'/>"; });
    s += "<line x1='" + x0 + "' y1='" + yb + "' x2='" + x1 + "' y2='" + yb + "' stroke='" + NUIT + "' stroke-width='1.5'/>" + "<rect x='" + x0 + "' y='" + (h - 16) + "' width='14' height='10' fill='#FBE3B5' stroke='#C2540A'/>" + txt(x0 + 20, h - 7, "mois secs (P < 2T)", { s: 10, a: "start", w: 600 }) + txt(320, 46, "au-delà de 100 mm, les barres sont coupées (valeur indiquée au-dessus)", { s: 9.5, w: 500, c: GRIS });
    return svg(640, h, alt || titre, "", s);
  }
  function station3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [440, 6, 240], coul: "#7FA347", dessus: "#8DB255" }];
    [[-60, -40], [60, -40], [-60, 40], [60, 40]].forEach(function (p) { o.push({ f: "boite", c: [p[0] * 0.5 - 90, 40, p[1] * 0.5], d: [6, 80, 6], coul: "#ECEFF1" }); });
    o.push({ f: "boite", c: [-90, 104, 0], d: [90, 48, 70], coul: "#FFFFFF", dessus: "#ECEFF1" });
    o.push({ f: "cylindre", c: [-90, 84, -36], r: 3, h: 40, n: 8, coul: "#ECEFF1" });
    o.push({ f: "cylindre", c: [-90, 90, -38], r: 2, h: 26, n: 8, coul: ROUGE });
    o.push({ f: "cylindre", c: [100, 0, 0], r: 6, h: 60, n: 10, coul: "#9AA3AF" });
    o.push({ f: "cylindre", c: [100, 60, 0], r: 22, h: 40, n: 18, coul: "#B0BEC5", op: 0.7 });
    o.push({ f: "cylindre", c: [100, 62, 0], r: 18, h: 14, n: 18, coul: "#4FA3C8" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-tp-diagramme-ombrothermique", 2, "Mois sec ou mois humide ?", function (el) {
    exercice(el, [["T = 30 °C, P = 40 mm : mois ___.", ["sec", "humide", "froid"], "40 < 60."], ["T = 25 °C, P = 120 mm : mois ___.", ["humide", "sec", "froid"], "120 ≥ 50."], ["T = 28 °C, P = 56 mm : mois ___.", ["humide", "sec", "impossible"], "56 = 2 × 28 : P ≥ 2T."], ["Sur le diagramme, 20 mm sont à la hauteur de ___.", ["10 °C", "20 °C", "40 °C"], "P = 2T."], ["(26 + 30 + 34) ÷ 3 = ___.", ["30 °C", "90 °C", "34 °C"], "Une moyenne."], ["T max 33 °C, T min 26 °C : amplitude ___.", ["7 °C", "59 °C", "29,5 °C"], "33 − 26."]], "Mois suivant", "Mois");
  });
})();
