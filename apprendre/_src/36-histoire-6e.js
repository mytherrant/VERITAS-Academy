/* Leçons GRATUITES — Histoire de 6e (19/11/2026), demande de Jacques : « Continue l'enrichissement des leçons »,
   « rassure-toi que c'est illustré et que les situations-problèmes sont résolues, les étapes, cartes mentales ».
   Rangs 1, 2, 4 de la progression (aucune leçon n'existait). Gabarit approfondi complet : situation-problème avec
   hypothèses et indices, situation résolue en étapes et formules, 2 planches 2D, 1 planche 3D, simulation,
   entraînement au format de l'examen (évaluation des ressources / des compétences). */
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

  /* ═══════════════ RANG 1 : INTRODUCTION À L'ÉTUDE DE L'HISTOIRE ═══════════════ */
  function table3D() {
    var o = [];
    o.push({ f: "boite", c: [0, -6, 0], d: [460, 6, 240], coul: "#8B6B4A", dessus: "#A68A5E" });
    o.push({ f: "boite", c: [0, 66, 0], d: [380, 10, 170], coul: "#6B4423", dessus: "#8A5A33" });
    [[-180, -75], [180, -75], [-180, 75], [180, 75]].forEach(function (p) { o.push({ f: "boite", c: [p[0], 30, p[1]], d: [10, 60, 10], coul: "#5A3A1E" }); });
    o.push({ f: "boite", c: [-130, 80, -30], d: [70, 16, 90], coul: "#1E499B", dessus: "#F4F1EA" });
    o.push({ f: "cylindre", c: [-30, 71, -40], r: 22, h: 48, n: 14, coul: "#A0522D" });
    o.push({ f: "cylindre", c: [-30, 119, -40], r: 15, h: 6, n: 14, coul: "#7A3E1E" });
    o.push({ f: "cylindre", c: [70, 71, -30], r: 20, h: 40, n: 14, coul: "#C9A06E" });
    o.push({ f: "cylindre", c: [70, 111, -30], r: 21, h: 3, n: 14, coul: "#E8DFC9" });
    o.push({ f: "boite", c: [150, 72, 30], d: [60, 2, 44], coul: "#FBF8F2", dessus: "#E0D8C8" });
    o.push({ f: "boite", c: [150, 74, 30], d: [44, 1, 28], coul: "#4D5163", div: false });
    o.push({ f: "boite", c: [10, 72, 50], d: [120, 2, 30], coul: "#F7C948", dessus: "#F7C948" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-introduction", 1, "Quel type de source ? Classe chaque trace du passé", function (el) {
    exercice(el, [["Un chant que les anciens chantent depuis des générations est une source ___.", ["orale", "écrite", "matérielle"], "Transmis de bouche à oreille."], ["Une lettre écrite en 1915 par un instituteur est une source ___.", ["écrite", "orale", "iconographique"], "Un texte."], ["Une jarre retrouvée dans la terre est une source ___.", ["matérielle", "orale", "écrite"], "Un objet étudié par l'archéologue."], ["Une peinture sur la paroi d'un rocher est une source ___.", ["iconographique", "écrite", "orale"], "Une image."], ["Un registre de naissances de la mairie est une source ___.", ["écrite", "matérielle", "orale"], "Un document écrit."], ["Un bracelet en bronze ancien est une source ___.", ["matérielle", "iconographique", "orale"], "Un objet."]], "Trace suivante", "Trace");
  });

  /* ═══════════════ RANG 2 : DOSSIER 1, LES VESTIGES HISTORIQUES ═══════════════ */
  function coupe3D() {
    var o = [], couches = [["#7A5530", "#8A6A40"], ["#A0784E", "#B08A5E"], ["#C9A06E", "#D8B47A"], ["#8B6B4A", "#9A7A58"]];
    couches.forEach(function (c, i) { o.push({ f: "boite", c: [0, 20 + i * 40, 0], d: [420, 40, 160], coul: c[0], dessus: c[1] }); });
    o.push({ f: "boite", c: [0, 182, 0], d: [420, 4, 160], coul: "#5A8A3A", dessus: "#6FA04A" });
    /* objets posés sur la face avant de la tranchée (z < −80) pour rester visibles */
    o.push({ f: "cylindre", c: [-120, 90, -94], r: 14, h: 28, n: 12, coul: "#A0522D" });
    o.push({ f: "cylindre", c: [-120, 118, -94], r: 9, h: 4, n: 12, coul: "#7A3E1E" });
    o.push({ f: "sphere", c: [50, 62, -92], r: 10, coul: "#EFE8D8" });
    o.push({ f: "boite", c: [84, 58, -90], d: [44, 7, 8], coul: "#EFE8D8" });
    o.push({ f: "poly", pts: [[118, 8, -88], [170, 22, -88], [160, 36, -88], [114, 30, -88]], coul: "#C8C8C8" });
    o.push({ f: "boite", c: [-30, 150, -88], d: [40, 12, 8], coul: "#E0B040" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-vestiges", 2, "Fouille la coupe : date chaque objet par sa couche", function (el) {
    exercice(el, [["Un outil de pierre trouvé à 2 m de profondeur est ___ qu'une poterie trouvée à 1 m.", ["plus ancien", "plus récent", "du même âge"], "Plus profond = plus ancien."], ["Une canette en métal trouvée à 10 cm est ___.", ["très récente", "très ancienne", "préhistorique"], "Près de la surface : récent."], ["Un charbon qui garde la moitié de son carbone 14 a environ ___.", ["5 730 ans", "57 ans", "57 300 ans"], "Une demi-vie : ≈ 5 730 ans."], ["Un os qui garde le quart de son carbone 14 a environ ___.", ["11 460 ans", "2 865 ans", "5 730 ans"], "Deux demi-vies : 5 730 × 2."], ["Pour qu'un vestige garde sa valeur, il faut noter ___ où il se trouvait.", ["la profondeur", "le prix", "la couleur du ciel"], "Sa position dans le sol permet de le dater."], ["Une découverte archéologique doit être signalée au ___.", ["musée ou à la mairie", "marché", "touriste"], "Elle appartient au patrimoine national."]], "Objet suivant", "Objet");
  });

  /* ═══════════════ RANG 4 : LES PREMIERS HOMMES ET LEUR MODE DE VIE ═══════════════ */
  function campement3D() {
    var o = [];
    o.push({ f: "boite", c: [0, -6, 0], d: [480, 6, 260], coul: "#8A9A5B", dessus: "#9AAA6B" });
    [[-130, 40], [120, 60]].forEach(function (p) {
      o.push({ f: "poly", pts: [[p[0] - 50, 0, p[1] - 40], [p[0], 90, p[1]], [p[0] + 50, 0, p[1] - 40]], coul: "#8B6B4A" });
      o.push({ f: "poly", pts: [[p[0] + 50, 0, p[1] - 40], [p[0], 90, p[1]], [p[0] + 50, 0, p[1] + 40]], coul: "#7A5A3A" });
      o.push({ f: "poly", pts: [[p[0] - 50, 0, p[1] - 40], [p[0], 90, p[1]], [p[0] - 50, 0, p[1] + 40]], coul: "#9A7A58" });
    });
    [0, 1, 2, 3, 4, 5].forEach(function (k) { var a = k * Math.PI / 3; o.push({ f: "sphere", c: [Math.cos(a) * 26, 6, -60 + Math.sin(a) * 26], r: 7, coul: "#7A7A7A" }); });
    o.push({ f: "cylindre", c: [0, 0, -60], r: 14, h: 26, n: 10, coul: "#E8842C" });
    o.push({ f: "cylindre", c: [0, 26, -60], r: 7, h: 18, n: 10, coul: "#F7C948" });
    o.push({ f: "poly", pts: [[160, 4, -70], [182, 20, -70], [170, 30, -70], [150, 16, -70]], coul: "#6B6B6B" });
    o.push({ f: "boite", c: [-60, 4, -100], d: [70, 6, 10], coul: "#6B4423" });
    o.push({ f: "sphere", c: [-170, 10, -90], r: 10, coul: "#C62828" });
    o.push({ f: "sphere", c: [-150, 10, -96], r: 9, coul: "#C62828" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-premiers-hommes", 0, "Place chaque ancêtre sur la frise du temps", function (el) {
    exercice(el, [["Les grands dinosaures ont disparu il y a environ ___.", ["66 millions d'années", "7 millions d'années", "300 000 ans"], "Bien avant les premiers hominidés."], ["Toumaï, trouvé au Tchad, vivait il y a environ ___.", ["7 millions d'années", "66 millions d'années", "3 000 ans"], "L'un des plus anciens ancêtres connus."], ["Lucy, l'australopithèque d'Éthiopie, vivait il y a environ ___.", ["3,2 millions d'années", "300 ans", "66 millions d'années"], "Elle était déjà bipède."], ["Homo habilis fabrique les premiers outils il y a environ ___.", ["2,4 millions d'années", "7 millions d'années", "2 400 ans"], "Des galets taillés."], ["Homo sapiens apparaît il y a environ ___.", ["300 000 ans", "3 millions d'années", "30 ans"], "Notre espèce."], ["Entre la fin des dinosaures et Toumaï, il s'est écoulé ___.", ["59 millions d'années", "73 millions d'années", "6 millions d'années"], "66 − 7 = 59."]], "Ancêtre suivant", "Frise");
  });
})();
