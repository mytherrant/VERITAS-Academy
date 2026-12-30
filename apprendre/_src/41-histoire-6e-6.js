/* Leçons GRATUITES — Histoire de 6e, lot 6 (24/11/2026) : les TD 1, 2 et 4, rangs 3 (le comptage du temps dans la
   localité), 5 (les mythes de la création), 9 (les symboles du pouvoir traditionnel). Même gabarit que 36- à 40-histoire-6e. */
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






  /* ═══════════════ RANG 3 : TD 1, LE COMPTAGE DU TEMPS DANS LA LOCALITÉ ═══════════════ */
  function ombre3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [460, 6, 280], coul: "#C9A06E", dessus: "#D8B47A" }];
    for (var k = 0; k < 8; k++) { var a = Math.PI * (0.1 + 0.8 * k / 7); o.push({ f: "boite", c: [Math.cos(a) * -160, 2, Math.sin(a) * -160 + 60], d: [10, 4, 10], coul: "#5A5A5A" }); }
    o.push({ f: "cylindre", c: [0, 0, 60], r: 4, h: 110, n: 10, coul: "#6B4423" });
    o.push({ f: "poly", pts: [[-3, 1, 60], [3, 1, 60], [120, 1, 150], [114, 1, 156]], coul: "#3B2A1E" });
    o.push({ f: "sphere", c: [-170, 140, -40], r: 22, coul: "#F7C948" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-td-temps-localite", 2, "Transforme les repères en dates", function (el) {
    exercice(el, [["« L'année de l'indépendance du Cameroun » correspond à ___.", ["1960", "1884", "1948"], "Indépendance du Cameroun sous administration française, le 1er janvier 1960."], ["« Trois lunes plus tard » représente environ ___.", ["88 jours", "21 jours", "365 jours"], "3 × 29,5 ≈ 88."], ["« Deux générations avant moi » (né en 2014), c'est vers ___.", ["1954-1964", "2000", "1800"], "2 × 25 à 2 × 30 = 50 à 60 ans."], ["Né en 1955, j'ai en 2026 ___.", ["71 ans", "61 ans", "81 ans"], "2026 − 1955."], ["Pour vérifier un récit, je cherche une ___.", ["ancre écrite", "chanson", "rumeur"], "Archives, journal, registre."], ["L'ombre la plus courte de la journée indique ___.", ["midi", "minuit", "le matin"], "Le soleil est au plus haut."]], "Repère suivant", "Repère");
  });

  /* ═══════════════ RANG 5 : TD 2, LES MYTHES DE LA CRÉATION ═══════════════ */
  function colline3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [480, 6, 280], coul: "#2E6FA8", dessus: "#4A8AC8" }];
    var n = 12, cx = 0, cz = 20, r = 110, h = 90;
    for (var k = 0; k < n; k++) { var a = 2 * Math.PI * k / n, b = 2 * Math.PI * (k + 1) / n; o.push({ f: "poly", pts: [[cx + Math.cos(a) * r, 0, cz + Math.sin(a) * r], [cx, h, cz], [cx + Math.cos(b) * r, 0, cz + Math.sin(b) * r]], coul: k % 2 ? "#6B8F3A" : "#7FA44A" }); }
    o.push({ f: "sphere", c: [-150, 130, -20], r: 22, coul: "#F7C948" });
    o.push({ f: "boite", c: [-170, 2, -100], d: [60, 4, 30], coul: "#6FA8DC", dessus: "#9FC3E8" });
    o.push({ f: "boite", c: [160, 2, 110], d: [80, 4, 24], coul: "#6FA8DC", dessus: "#9FC3E8" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-td-mythes-creation", 1, "Mythe, conte ou science ? Classe chaque phrase", function (el) {
    exercice(el, [["« Atoum surgit sur la colline sortie de l'océan Noun. » C'est un ___.", ["mythe", "conte", "fait scientifique"], "Récit sacré des origines, Égypte."], ["« La Tortue trompa le Léopard et gagna la course. » C'est un ___.", ["conte", "mythe", "fait scientifique"], "Récit pour divertir et instruire."], ["« La Terre s'est formée il y a environ 4,5 milliards d'années. » C'est un ___.", ["fait scientifique", "mythe", "conte"], "Mesuré par les scientifiques."], ["« Amma façonna la terre avec de l'argile. » C'est un ___.", ["mythe", "conte", "fait scientifique"], "Mythe des Dogon du Mali."], ["« Le Lièvre partagea la viande avec ruse. » C'est un ___.", ["conte", "mythe", "fait scientifique"], "Les animaux rusés des contes."], ["« En six jours, Dieu créa le ciel et la terre. » C'est un récit ___.", ["religieux des origines", "scientifique", "de conte"], "Bible, livre de la Genèse."]], "Phrase suivante", "Phrase");
  });

  /* ═══════════════ RANG 9 : TD 4, LES SYMBOLES DU POUVOIR TRADITIONNEL ═══════════════ */
  function trone3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [460, 6, 260], coul: "#8B6B4A", dessus: "#A68A5E" }];
    o.push({ f: "boite", c: [0, 4, 0], d: [300, 8, 160], coul: "#5A3A1E", dessus: "#C62828" });
    o.push({ f: "cylindre", c: [-40, 8, 0], r: 34, h: 50, n: 16, coul: "#1E499B" });
    o.push({ f: "cylindre", c: [-40, 58, 0], r: 38, h: 8, n: 16, coul: "#F7C948" });
    o.push({ f: "boite", c: [-40, 100, 34], d: [70, 80, 8], coul: "#C2540A", dessus: "#F7C948" });
    [-1, 1].forEach(function (s) { o.push({ f: "boite", c: [-40 + s * 40, 76, 10], d: [8, 26, 40], coul: "#17784D", dessus: "#F7C948" }); });
    o.push({ f: "cylindre", c: [90, 8, 30], r: 24, h: 70, n: 14, coul: "#8B4A2A" });
    o.push({ f: "cylindre", c: [90, 78, 30], r: 25, h: 4, n: 14, coul: "#E8DFC9" });
    o.push({ f: "boite", c: [80, 12, -50], d: [70, 6, 40], coul: "#C9A06E", dessus: "#E0B848" });
    [-12, 0, 12].forEach(function (dx) { o.push({ f: "sphere", c: [80 + dx * 2, 18, -50 + dx], r: 5, coul: "#3B2A1E" }); });
    o.push({ f: "boite", c: [-140, 30, -40], d: [6, 60, 6], coul: "#6B4423" });
    o.push({ f: "poly", pts: [[-140, 60, -40], [-150, 92, -40], [-140, 100, -40], [-130, 92, -40]], coul: "#F4F1EA" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-td-symboles-pouvoir", 1, "Que signifie ce symbole ? Retrouve son sens", function (el) {
    exercice(el, [["La peau de léopard, réservée au chef, signifie ___.", ["la force", "la pauvreté", "la pluie"], "Le léopard est le « roi de la forêt »."], ["Le trône perlé montre ___.", ["la place du roi au-dessus des autres", "le prix des perles", "le marché"], "Seul le roi s'y assoit."], ["Le chasse-mouches signifie ___.", ["l'autorité", "la chasse", "le jeu"], "Le pouvoir de commander."], ["Le parasol du lamido signifie ___.", ["la dignité et la protection", "le soleil", "le commerce"], "Au Nord-Cameroun."], ["Le grand tambour d'appel sert à ___.", ["rassembler le peuple sur ordre du chef", "danser seulement", "faire pleuvoir"], "Il porte la voix du chef."], ["La double couronne est un symbole du ___.", ["pharaon", "lamido", "fon"], "Union de la Haute et de la Basse-Égypte."]], "Symbole suivant", "Symbole");
  });
})();
