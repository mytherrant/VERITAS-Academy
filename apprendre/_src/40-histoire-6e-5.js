/* Leçons GRATUITES — Histoire de 6e, lot 5 (24/11/2026) : rangs 20 (expansion de l'islam en Afrique), 13 (dossier :
   le travail des métaux), 7 (TD : les civilisations du Néolithique au Cameroun). Même gabarit que 36- à 39-histoire-6e. */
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
  function apc(situation, tache) { return { module: "Histoire de 6e", famille: "Vie sociale et culturelle", agir: "Connaître le passé de l'Afrique et du Cameroun pour mieux comprendre le présent", situation: situation, tache: tache }; }
  function integ(qc, opts, bonne, rep, exo, exoRep, sit, tache, attendu) {
    return "<div class='integ'><h3>Partie A : évaluation des ressources</h3><p><strong>Question de cours.</strong> " + qc + "</p><ol type='a'>" + opts.map(function (o) { return "<li>" + o + "</li>"; }).join("") + "</ol><details><summary>Voir la réponse</summary><p><strong>" + bonne + "</strong>. " + rep + "</p></details>" +
      "<p><strong>Exercice.</strong> " + exo + "</p><details><summary>Voir la réponse</summary><p>" + exoRep + "</p></details>" +
      "<h3>Partie B : évaluation des compétences</h3><p><strong>Situation.</strong> " + sit + "</p><p><strong>Tâche.</strong> " + tache + "</p><details><summary>Voir une réponse attendue</summary><p>" + attendu + "</p></details></div>";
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





  /* ═══════════════ RANG 20 : L'EXPANSION DE L'ISLAM EN AFRIQUE ═══════════════ */
  function djingareyber3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [500, 6, 280], coul: "#D8B47A", dessus: "#E6C48A" }];
    o.push({ f: "boite", c: [0, 30, 20], d: [340, 60, 180], coul: "#B5834E", dessus: "#C9965E" });
    o.push({ f: "boite", c: [-60, 66, 20], d: [180, 12, 140], coul: "#A97A48", dessus: "#BE8C56" });
    /* le minaret en tronc de pyramide, avec ses poutres de bois (toron) qui dépassent */
    o.push({ f: "poly", pts: [[110, 0, -50], [170, 0, -50], [158, 120, -38], [122, 120, -38]], coul: "#B07A46" });
    o.push({ f: "poly", pts: [[170, 0, -50], [170, 0, 10], [158, 120, -2], [158, 120, -38]], coul: "#9A6A3A" });
    o.push({ f: "poly", pts: [[110, 0, -50], [110, 0, 10], [122, 120, -2], [122, 120, -38]], coul: "#A87444" });
    o.push({ f: "boite", c: [140, 126, -20], d: [36, 12, 36], coul: "#9A6A3A", dessus: "#B07A46" });
    [20, 45, 70, 95].forEach(function (y) { [118, 132, 146, 160].forEach(function (x) { o.push({ f: "boite", c: [x, y, -54], d: [3, 3, 12], coul: "#5A3A1E" }); }); });
    [-140, -100, -60, -20, 20, 60].forEach(function (x) { o.push({ f: "boite", c: [x, 40, -72], d: [3, 3, 12], coul: "#5A3A1E" }); });
    /* une caravane : dromadaires stylisés */
    [[-200, -110], [-160, -118]].forEach(function (p) { o.push({ f: "boite", c: [p[0], 22, p[1]], d: [34, 14, 12], coul: "#C9A06E" }); o.push({ f: "sphere", c: [p[0], 32, p[1]], r: 8, coul: "#C9A06E" }); o.push({ f: "boite", c: [p[0] + 22, 34, p[1]], d: [6, 22, 6], coul: "#C9A06E" }); [-12, 12].forEach(function (dx) { o.push({ f: "boite", c: [p[0] + dx, 8, p[1]], d: [4, 16, 4], coul: "#A07850" }); }); });
    o.push({ f: "boite", c: [-90, 6, -120], d: [30, 12, 18], coul: "#F4F1EA", dessus: "#FBF8F2" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-islam-afrique", 1, "Suis la caravane : retrouve chaque étape", function (el) {
    exercice(el, [["Les caravanes apportent au sud du Sahara surtout du ___.", ["sel", "or", "manioc"], "Le sel manque dans les pays du sud."], ["Les pays du sud vendent surtout de l'___.", ["or", "eau", "sel"], "L'or du Soudan est célèbre."], ["La grande ville de savoir du Mali est ___.", ["Tombouctou", "Kairouan", "Garoua"], "Avec ses mosquées et ses bibliothèques."], ["Le royaume musulman du lac Tchad est le ___.", ["Kanem-Bornou", "Ghana", "Mali"], "Voisin du Nord-Cameroun."], ["Le fondateur de l'émirat de l'Adamaoua est ___.", ["Modibo Adama", "Mansa Moussa", "Ezana"], "La région porte son nom."], ["Une caravane qui parcourt 900 km à 30 km par jour met ___ jours.", ["30", "27", "90"], "900 ÷ 30 = 30."]], "Étape suivante", "Étape");
  });

  /* ═══════════════ RANG 13 : DOSSIER 2, LE TRAVAIL DES MÉTAUX ═══════════════ */
  function forge3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [480, 6, 260], coul: "#8B6B4A", dessus: "#A0805A" }];
    o.push({ f: "cylindre", c: [-120, 0, 0], r: 40, h: 90, n: 16, coul: "#9A5A34" });
    o.push({ f: "cylindre", c: [-120, 90, 0], r: 22, h: 30, n: 14, coul: "#8A4A2A" });
    o.push({ f: "cylindre", c: [-120, 118, 0], r: 10, h: 12, n: 12, coul: "#F7A94A" });
    o.push({ f: "boite", c: [-120, 14, -42], d: [24, 24, 6], coul: "#E8842C", dessus: "#F7C948" });
    [-60, -10].forEach(function (x) { o.push({ f: "cylindre", c: [x, 0, -90], r: 18, h: 16, n: 14, coul: "#6B4423" }); o.push({ f: "cylindre", c: [x, 16, -90], r: 16, h: 4, n: 14, coul: "#C9A06E" }); o.push({ f: "boite", c: [(x - 120) / 2, 6, -60], d: [Math.abs(x + 120), 5, 5], coul: "#5A3A1E" }); });
    o.push({ f: "boite", c: [100, 20, -10], d: [30, 40, 30], coul: "#4D5163", dessus: "#5A6070" });
    o.push({ f: "boite", c: [100, 46, -10], d: [60, 12, 26], coul: "#3B4252", dessus: "#55555E" });
    o.push({ f: "boite", c: [140, 62, -10], d: [44, 4, 6], coul: "#6B4423" });
    o.push({ f: "boite", c: [164, 62, -10], d: [12, 10, 12], coul: "#3B4252" });
    o.push({ f: "boite", c: [-150, 6, 90], d: [60, 12, 34], coul: "#2E3445", dessus: "#3F3F48" });
    o.push({ f: "boite", c: [100, 4, 70], d: [40, 8, 6], coul: "#55555E" });
    o.push({ f: "boite", c: [130, 4, 84], d: [8, 8, 40], coul: "#55555E" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-metaux", 1, "Fabrique une houe : remets les étapes dans l'ordre", function (el) {
    exercice(el, [["Première étape : ___ le minerai de fer.", ["extraire", "forger", "vendre"], "On le ramasse ou on le creuse."], ["Deuxième étape : préparer le ___.", ["charbon de bois", "sel", "bronze"], "Il fournit la chaleur."], ["Troisième étape : fondre dans le ___.", ["fourneau", "moule de cire", "grenier"], "Vers 1 200 °C, avec les soufflets."], ["Il en sort une ___ de fer mêlée de scories.", ["loupe", "statue", "pièce de monnaie"], "Un bloc irrégulier."], ["Quatrième étape : ___ sur l'enclume.", ["forger", "fondre", "couler"], "Le forgeron martèle le fer chaud."], ["15 kg de minerai donnent 3 kg de fer : rendement de ___.", ["20 %", "15 %", "45 %"], "3 ÷ 15 × 100 = 20 %."]], "Étape suivante", "Étape");
  });

  /* ═══════════════ RANG 7 : TD 3, LES CIVILISATIONS DU NÉOLITHIQUE AU CAMEROUN ═══════════════ */
  function fouille3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [500, 6, 300], coul: "#7A9A4A", dessus: "#8AAA5A" }];
    o.push({ f: "boite", c: [0, -2, 0], d: [300, 4, 200], coul: "#A0784E", dessus: "#B08A5E" });
    for (var i = 0; i <= 3; i++) { o.push({ f: "boite", c: [-150 + i * 100, 4, 0], d: [2, 2, 200], coul: "#F4F1EA", div: false }); }
    for (var j = 0; j <= 2; j++) { o.push({ f: "boite", c: [0, 4, -100 + j * 100], d: [300, 2, 2], coul: "#F4F1EA", div: false }); }
    [[-150, -100], [150, -100], [-150, 100], [150, 100], [-50, -100], [50, -100]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], 0, p[1]], r: 3, h: 22, n: 8, coul: "#C62828" }); });
    o.push({ f: "cylindre", c: [-100, -20, -50], r: 30, h: 20, n: 16, coul: "#6B4A2E" });
    o.push({ f: "cylindre", c: [-100, 0, -50], r: 12, h: 18, n: 12, coul: "#A0522D" });
    o.push({ f: "boite", c: [0, 4, -50], d: [22, 8, 12], coul: "#5A5A5A", dessus: "#7A7A7A" });
    o.push({ f: "boite", c: [100, 4, 50], d: [40, 6, 26], coul: "#8A8A8A", dessus: "#A8A8A8" });
    o.push({ f: "sphere", c: [10, 6, 50], r: 6, coul: "#3B2A1E" });
    o.push({ f: "sphere", c: [24, 6, 56], r: 5, coul: "#3B2A1E" });
    o.push({ f: "boite", c: [190, 10, -130], d: [30, 20, 20], coul: "#C9A06E", dessus: "#E0C080" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-td-neolithique-cameroun", 0, "Présente le document : nature, date, lieu, sujet", function (el) {
    exercice(el, [["La photo d'une hache polie est un document de nature ___.", ["iconographique", "orale", "écrite"], "Une image."], ["Le compte rendu des fouilles d'Obobogo est un document ___.", ["écrit", "oral", "iconographique"], "Un texte."], ["Les vestiges d'Obobogo ont environ ___.", ["3 000 ans", "300 ans", "30 000 ans"], "Villages d'agriculteurs."], ["Obobogo se trouve près de ___.", ["Yaoundé", "Garoua", "Kribi"], "Dans le Centre du Cameroun."], ["Pour justifier une information, j'écris ___.", ["(doc. 2)", "« je pense »", "rien"], "On cite le document."], ["Une meule prouve une activité ___.", ["agricole", "de chasse", "de pêche"], "On y écrase les graines."]], "Question suivante", "Question");
  });
})();
