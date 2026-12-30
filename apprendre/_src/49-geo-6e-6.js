/* Leçons GRATUITES — Géographie de 6e, lot 6 (03/12/2026) : rangs 16 (dossier 1 : les perturbations au Cameroun),
   17 (TP 6 : les mécanismes de la pluie), 18 (les changements climatiques). Même gabarit, évaluation au format APC. */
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
  function epingle(x, z, coul, h) { return [{ f: "cylindre", c: [x, 0, z], r: 2.5, h: h || 40, n: 8, coul: "#5D4037" }, { f: "sphere", c: [x, (h || 40) + 8, z], r: 9, coul: coul }]; }

  /* ═══════════════ RANG 16 : DOSSIER 1, LES PERTURBATIONS AU CAMEROUN ═══════════════ */
  function carteDossier3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [300, 6, 440], coul: "#E8DFC9", dessus: "#F2EAD6" }];
    o.push({ f: "boite", c: [0, -2, 150], d: [260, 3, 130], coul: "#2F7D32", dessus: "#3E8E41", div: false });
    o.push({ f: "boite", c: [0, -2, 10], d: [240, 3, 140], coul: "#7FA347", dessus: "#8DB255", div: false });
    o.push({ f: "boite", c: [10, -2, -140], d: [170, 3, 130], coul: "#E3C98E", dessus: "#EAD3A0", div: false });
    o.push({ f: "boite", c: [-140, -3, 180], d: [30, 4, 90], coul: "#4FA3C8", dessus: "#4FA3C8", div: false });
    o = o.concat(epingle(-100, 170, BLEU, 40), epingle(-80, 70, VERT, 50), epingle(40, -170, TERRE, 36), epingle(20, 150, ROUGE, 44));
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-dossier-perturbations-cameroun", 2, "Classe les documents du dossier", function (el) {
    exercice(el, [["« Toits arrachés à Bafoussam en mars » : ___.", ["vents violents", "vents de sable", "sécheresse"], "Début de la saison des pluies."], ["« Quartier inondé à Douala en août » : ___.", ["inondation", "harmattan", "séisme"], "Fortes pluies."], ["« Vols annulés à Maroua en janvier » : ___.", ["vent de sable", "inondation", "glissement"], "Harmattan."], ["9 alertes sur 30 = ___.", ["30 %", "9 %", "39 %"], "9 ÷ 30 × 100."], ["15 toits × 20 tôles × 5 000 F = ___.", ["1 500 000 F", "150 000 F", "40 000 F"], "15 × 20 × 5 000."], ["Avant d'utiliser un document, on vérifie ___.", ["sa source et sa date", "sa couleur", "sa taille"], "Fiabilité."]], "Document suivant", "Document");
  });

  /* ═══════════════ RANG 17 : TP 6, LES MÉCANISMES DE LA PLUIE ═══════════════ */
  function cycleEau3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [460, 6, 220], coul: "#7FA347", dessus: "#8DB255" }];
    o.push({ f: "boite", c: [-160, -2, 0], d: [140, 3, 220], coul: "#2E86AB", dessus: "#4FA3C8", div: false });
    [[160, 22, 140, 0], [120, 20, 110, 22], [80, 20, 80, 42], [40, 18, 40, 61]].forEach(function (b) { o.push({ f: "boite", c: [130, b[3], 0], d: [b[0], b[1], b[2]], coul: "#8D6E63", dessus: "#A1887F" }); });
    o.push({ f: "sphere", c: [-200, 170, -40], r: 22, coul: "#F7C948" });
    o = o.concat(chaine([-160, 10, 0], [-90, 110, 0], 6, "#9FC5E8", 3.5));
    [[60, 130, 0, 26], [90, 140, -10, 30], [120, 128, 6, 24], [40, 120, 10, 20]].forEach(function (p) { o.push({ f: "sphere", c: [p[0], p[1], p[2]], r: p[3], coul: "#ECEFF1" }); });
    [[70, 90, 0], [95, 85, -10], [120, 92, 8], [55, 84, 10]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], p[1] - 20, p[2]], r: 1.5, h: 22, n: 6, coul: BLEU }); });
    o = o.concat(chaine([10, 4, 30], [-80, 2, 30], 6, BLEU, 3));
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-tp-mecanismes-pluie", 2, "Pluie et pluviomètre", function (el) {
    exercice(el, [["L'eau de mer chauffée par le Soleil : ___.", ["évaporation", "condensation", "infiltration"], "Elle devient vapeur."], ["La buée sur une vitre froide : ___.", ["condensation", "évaporation", "ruissellement"], "La vapeur redevient liquide."], ["Pluie sur le versant du mont Cameroun face à la mer : pluie ___.", ["de relief", "de convection", "frontale"], "L'air monte le long de la montagne."], ["Entonnoir 2 fois plus large, lecture 60 mm : pluie réelle ___.", ["15 mm", "30 mm", "120 mm"], "60 × 0,25."], ["25 mm sur 80 m² = ___.", ["2 000 L", "105 L", "200 L"], "25 × 80."], ["Orage de l'après-midi après une journée très chaude : pluie de ___.", ["convection", "relief", "front"], "Le sol chauffé fait monter l'air."]], "Question suivante", "Question");
  });

  /* ═══════════════ RANG 18 : LES CHANGEMENTS CLIMATIQUES ═══════════════ */
  function climat3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [460, 6, 220], coul: "#A1887F", dessus: "#BCAAA4" }];
    o.push({ f: "boite", c: [-150, 40, -20], d: [60, 80, 50], coul: "#78909C", dessus: "#90A4AE" });
    o.push({ f: "cylindre", c: [-140, 80, -20], r: 9, h: 60, n: 10, coul: "#B0BEC5" });
    [[-138, 128, -20, 14], [-126, 146, -16, 17], [-110, 166, -10, 20]].forEach(function (p) { o.push({ f: "sphere", c: [p[0], p[1], p[2]], r: p[3], coul: "#616161", op: 0.75 }); });
    [[-40, -30], [-10, 20], [20, -50], [40, 30]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], 0, p[1]], r: 9, h: 10, n: 10, coul: "#6B4423" }); });
    o.push({ f: "boite", c: [110, 12, 40], d: [56, 18, 28], coul: ROUGE, dessus: "#E57373" });
    o.push({ f: "cylindre", c: [180, 0, -40], r: 14, h: 130, n: 14, coul: "#ECEFF1", op: 0.6 });
    o.push({ f: "cylindre", c: [180, 0, -40], r: 8, h: 104, n: 12, coul: ROUGE });
    o.push({ f: "sphere", c: [180, 4, -40], r: 18, coul: ROUGE });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-changements-climatiques", 2, "Adaptation ou atténuation ?", function (el) {
    exercice(el, [["Creuser des demi-lunes pour retenir l'eau : ___.", ["adaptation", "atténuation", "pollution"], "Réduire les dégâts de la sécheresse."], ["Installer des panneaux solaires au lieu d'un groupe électrogène : ___.", ["atténuation", "adaptation", "aucun effet"], "Moins de gaz émis."], ["Construire hors des zones inondables : ___.", ["adaptation", "atténuation", "déforestation"], "Réduire les dégâts des inondations."], ["(400 − 320) ÷ 320 × 100 = ___.", ["25 %", "80 %", "20 %"], "80 ÷ 320 × 100."], ["4 L d'essence × 2,3 kg = ___.", ["9,2 kg", "6,3 kg", "92 kg"], "CO₂ émis."], ["Abattre une forêt pour faire du charbon : ___.", ["aggrave le réchauffement", "atténue le réchauffement", "adapte le climat"], "Moins d'arbres, plus de CO₂."]], "Geste suivant", "Geste");
  });
})();
