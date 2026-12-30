/* Leçons GRATUITES — Géographie de 6e, lot 7 (03/12/2026) : rangs 19 (structure interne du globe), 20 (mouvements des
   plaques), 21 (conséquences de l'instabilité de l'écorce), 22 (dossier 2 : que faire en cas de séisme ou d'éruption).
   Dernier lot : le programme de géographie de 6e est complet (rangs 1 à 22). Évaluation au format APC. */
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
  function chaine(a, b, n, coul, r) {
    var o = [], k;
    for (k = 0; k <= n; k++) o.push({ f: "sphere", c: [Math.round(a[0] + (b[0] - a[0]) * k / n), Math.round(a[1] + (b[1] - a[1]) * k / n), Math.round(a[2] + (b[2] - a[2]) * k / n)], r: k === n ? (r || 4) * 1.8 : (r || 4), coul: coul });
    return o;
  }
  /* ═══════════════ RANG 19 : LA STRUCTURE INTERNE DU GLOBE ═══════════════ */
  function globeCoupe3D() {
    return [
      { f: "sphere", c: [0, 0, 0], r: 120, coul: "#8D6E63", op: 0.22, ec: [0, 0, -90] },
      { f: "sphere", c: [0, 0, 0], r: 112, coul: "#E64A19", op: 0.35, ec: [0, 0, -60] },
      { f: "sphere", c: [0, 0, 0], r: 62, coul: "#FFA000", op: 0.6, ec: [0, 0, -30] },
      { f: "sphere", c: [0, 0, 0], r: 26, coul: "#FFF176" }
    ];
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-structure-interne-globe", 2, "Les enveloppes et la chaleur", function (el) {
    exercice(el, [["L'enveloppe liquide est le ___.", ["noyau externe", "manteau", "noyau interne"], "Fer et nickel fondus."], ["Nous vivons sur la ___.", ["croûte", "graine", "manteau"], "Enveloppe superficielle."], ["Surface 25 °C, à 300 m : ___.", ["34 °C", "28 °C", "325 °C"], "25 + 3 × 3."], ["Surface 20 °C, à 1 km : ___.", ["50 °C", "23 °C", "320 °C"], "20 + 10 × 3."], ["2 900 − 40 = ___ km d'épaisseur de manteau.", ["2 860", "2 940", "290"], "Soustraction."], ["L'ordre de la surface au centre : ___.", ["croûte, manteau, noyau", "noyau, manteau, croûte", "manteau, croûte, noyau"], "De l'extérieur vers l'intérieur."]], "Question suivante", "Question");
  });

  /* ═══════════════ RANG 20 : LES MOUVEMENTS DES PLAQUES ═══════════════ */
  function plaques3D() {
    var o = [{ f: "boite", c: [0, -40, 0], d: [460, 40, 200], coul: "#E64A19", dessus: "#FF7043" }];
    o.push({ f: "boite", c: [-125, 0, 0], d: [200, 30, 200], coul: "#8D6E63", dessus: "#A1887F", ec: [-30, 0, 0] });
    o.push({ f: "boite", c: [125, 0, 0], d: [200, 30, 200], coul: "#6D4C41", dessus: "#8D6E63", ec: [30, 0, 0] });
    o.push({ f: "boite", c: [0, -6, 0], d: [40, 26, 200], coul: "#FF5722", dessus: "#FFAB91" });
    o.push({ f: "sphere", c: [0, 14, 0], r: [16, 10, 90], coul: "#BF360C" });
    o = o.concat(chaine([-60, 34, -60], [-180, 34, -60], 6, BLEU, 4));
    o = o.concat(chaine([60, 34, -60], [180, 34, -60], 6, BLEU, 4));
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-mouvements-plaques", 2, "Quel mouvement ? Quelle durée ?", function (el) {
    exercice(el, [["Deux plaques s'écartent au milieu de l'Atlantique : ___.", ["divergence", "convergence", "coulissage"], "Dorsale."], ["Une plaque océanique plonge sous une autre : ___.", ["subduction", "divergence", "dérive"], "Convergence."], ["Deux plaques glissent côte à côte : ___.", ["coulissage", "collision", "rift"], "Failles."], ["4 cm/an pendant 500 ans = ___.", ["20 m", "2 m", "200 m"], "2 000 cm."], ["Pour 1 m à 2 cm/an : ___.", ["50 ans", "2 ans", "200 ans"], "100 ÷ 2."], ["La Ligne du Cameroun est une chaîne de ___.", ["volcans", "fleuves", "déserts"], "Du mont Cameroun aux Mandara."]], "Question suivante", "Question");
  });

  /* ═══════════════ RANG 21 : LES CONSÉQUENCES DE L'INSTABILITÉ DE L'ÉCORCE ═══════════════ */
  function volcan3D() {
    var o = [{ f: "boite", c: [0, -10, 0], d: [460, 10, 240], coul: "#5A7D3A", dessus: "#6B8E45" }];
    [[220, 20, 200, 0], [170, 20, 160, 20], [120, 20, 120, 40], [80, 18, 80, 59], [50, 16, 50, 76]].forEach(function (b) { o.push({ f: "boite", c: [-40, b[3], 0], d: [b[0], b[1], b[2]], coul: "#6D4C41", dessus: "#8D6E63" }); });
    o.push({ f: "cylindre", c: [-40, -10, 0], r: 8, h: 96, n: 10, coul: "#FF5722", op: 0.85 });
    o.push({ f: "sphere", c: [-40, -40, 0], r: [70, 20, 50], coul: "#E64A19", op: 0.8 });
    [[-36, 100, 0, 14], [-30, 122, -6, 18], [-24, 148, -4, 22]].forEach(function (p) { o.push({ f: "sphere", c: [p[0], p[1], p[2]], r: p[3], coul: "#757575", op: 0.8 }); });
    o = o.concat(chaine([-30, 74, -26], [10, 2, -80], 6, "#FF7043", 4));
    o.push({ f: "boite", c: [150, 20, 40], d: [50, 40, 40], coul: "#E8DFC9", dessus: "#C62828" });
    o.push({ f: "boite", c: [160, -2, -60], d: [90, 4, 6], coul: "#212121", div: false });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-instabilite-ecorce", 2, "Volcans et séismes", function (el) {
    exercice(el, [["Le réservoir de magma sous le volcan : ___.", ["chambre magmatique", "cratère", "épicentre"], "En profondeur."], ["Lave fluide qui coule : éruption ___.", ["effusive", "explosive", "sismique"], "Coulées."], ["Magnitude 8 contre 6 : amplitude × ___.", ["100", "2", "20"], "10 × 10."], ["6 km/s × 30 s = ___.", ["180 km", "36 km", "1 800 km"], "Distance."], ["Sols fertiles de l'Ouest : conséquence ___.", ["positive", "négative", "nulle"], "Héritage volcanique."], ["Gaz du lac Nyos : conséquence ___.", ["négative", "positive", "sans effet"], "Catastrophe de 1986."]], "Question suivante", "Question");
  });

  /* ═══════════════ RANG 22 : DOSSIER 2, QUE FAIRE EN CAS DE SÉISME OU D'ÉRUPTION ═══════════════ */
  function abri3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [440, 6, 240], coul: "#BDBDBD", dessus: "#E0E0E0" }];
    o.push({ f: "boite", c: [-60, 46, 0], d: [140, 6, 80], coul: "#8A5A33", dessus: "#A1887F" });
    [[-120, -30], [0, -30], [-120, 30], [0, 30]].forEach(function (p) { o.push({ f: "boite", c: [p[0], 21, p[1]], d: [8, 46, 8], coul: "#6B4423" }); });
    o.push({ f: "sphere", c: [-60, 18, 0], r: 16, coul: "#5A3A1E" });
    o.push({ f: "boite", c: [-60, 6, 0], d: [30, 14, 20], coul: BLEU });
    o.push({ f: "boite", c: [140, 30, -60], d: [70, 60, 6], coul: "#9FC5E8", op: 0.5 });
    o.push({ f: "boite", c: [140, 4, 70], d: [60, 8, 40], coul: VERT, dessus: "#43A047" });
    o.push({ f: "boite", c: [140, 14, 70], d: [20, 12, 6], coul: "#FFFFFF" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-dossier-seisme-eruption", 2, "Le bon réflexe", function (el) {
    exercice(el, [["La terre tremble pendant le cours : ___.", ["je m'abrite sous la table", "je cours dans l'escalier", "je vais à la fenêtre"], "Se baisser, s'abriter, s'agripper."], ["La secousse est finie : ___.", ["je sors calmement vers le point de rassemblement", "je prends l'ascenseur", "je reste sous le préau"], "Sans courir."], ["La Protection civile ordonne l'évacuation pour une éruption : ___.", ["je pars par l'itinéraire indiqué", "je vais filmer la lave", "j'attends chez moi"], "Obéir aux autorités."], ["Des cendres tombent : ___.", ["je protège mon nez et ma bouche", "je respire normalement dehors", "je bois l'eau de la citerne"], "Masque ou tissu humide."], ["600 élèves, 3 sorties, 1 élève/s : ___.", ["200 s", "1 800 s", "60 s"], "600 ÷ 3."], ["Eau pour 5 personnes, 3 jours : ___.", ["45 L", "15 L", "9 L"], "3 × 5 × 3."]], "Situation suivante", "Situation");
  });
})();
