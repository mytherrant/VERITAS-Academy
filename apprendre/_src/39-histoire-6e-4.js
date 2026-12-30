/* Leçons GRATUITES — Histoire de 6e, lot 4 (24/11/2026) : rangs 17 (judaïsme et christianisme), 18 (expansion du
   christianisme en Afrique), 19 (l'islam). Traitement historique, factuel et respectueux de toutes les croyances ;
   situations de vivre-ensemble au Cameroun. Même gabarit que 36- à 38-histoire-6e. */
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




  /* ═══════════════ RANG 17 : LE JUDAÏSME ET LE CHRISTIANISME ═══════════════ */
  function livres3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [460, 6, 240], coul: "#8B6B4A", dessus: "#A68A5E" }];
    o.push({ f: "boite", c: [0, 60, 0], d: [380, 10, 170], coul: "#6B4423", dessus: "#8A5A33" });
    [[-180, -75], [180, -75], [-180, 75], [180, 75]].forEach(function (p) { o.push({ f: "boite", c: [p[0], 28, p[1]], d: [10, 56, 10], coul: "#5A3A1E" }); });
    o.push({ f: "cylindre", c: [-130, 66, -20], r: 13, h: 70, n: 14, coul: "#6B4423" });
    o.push({ f: "cylindre", c: [-70, 66, -20], r: 13, h: 70, n: 14, coul: "#6B4423" });
    o.push({ f: "boite", c: [-100, 90, -32], d: [60, 46, 2], coul: "#F2E6C8", dessus: "#F2E6C8" });
    o.push({ f: "boite", c: [40, 72, -20], d: [80, 12, 60], coul: "#7A1E2E", dessus: "#F4F1EA" });
    o.push({ f: "boite", c: [40, 79, -20], d: [74, 2, 54], coul: "#F4F1EA", dessus: "#F4F1EA" });
    o.push({ f: "boite", c: [140, 70, 30], d: [50, 8, 70], coul: "#1E499B", dessus: "#3F68B8" });
    o.push({ f: "boite", c: [140, 78, 30], d: [46, 8, 66], coul: "#17784D", dessus: "#2E9A5B" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-judaisme-christianisme", 2, "Judaïsme ou christianisme ? Range chaque élément", function (el) {
    exercice(el, [["La synagogue est le lieu de prière du ___.", ["judaïsme", "christianisme", "polythéisme grec"], "On y lit la Torah."], ["Les Évangiles appartiennent au ___.", ["christianisme", "judaïsme", "polythéisme égyptien"], "Ils racontent la vie de Jésus."], ["Le sabbat est le jour de repos du ___.", ["judaïsme", "christianisme", "culte de Rê"], "Du vendredi soir au samedi soir."], ["Les apôtres Pierre et Paul diffusent le ___.", ["christianisme", "judaïsme", "culte de Zeus"], "Dans l'Empire romain."], ["Croire en Zeus, Athéna et Apollon, c'est du ___.", ["polythéisme", "monothéisme", "judaïsme"], "Plusieurs dieux."], ["Le judaïsme et le christianisme sont deux religions ___.", ["monothéistes", "polythéistes", "sans dieu"], "Elles croient en un seul Dieu."]], "Élément suivant", "Élément");
  });

  /* ═══════════════ RANG 18 : L'EXPANSION DU CHRISTIANISME EN AFRIQUE ═══════════════ */
  function lalibela3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [500, 6, 300], coul: "#A0603A", dessus: "#B8744A" }];
    /* le sol de roche autour de la fosse */
    o.push({ f: "boite", c: [0, 40, -120], d: [500, 80, 60], coul: "#9A5A34", dessus: "#B06A40" });
    o.push({ f: "boite", c: [0, 40, 120], d: [500, 80, 60], coul: "#9A5A34", dessus: "#B06A40" });
    o.push({ f: "boite", c: [-210, 40, 0], d: [80, 80, 180], coul: "#9A5A34", dessus: "#B06A40" });
    o.push({ f: "boite", c: [210, 40, 0], d: [80, 80, 180], coul: "#9A5A34", dessus: "#B06A40" });
    /* l'église en croix taillée dans la roche */
    o.push({ f: "boite", c: [0, 34, 0], d: [180, 68, 56], coul: "#C47A4A", dessus: "#D48A5A" });
    o.push({ f: "boite", c: [0, 34, 0], d: [56, 68, 180], coul: "#BE7444", dessus: "#D48A5A" });
    o.push({ f: "boite", c: [0, 72, 0], d: [130, 6, 20], coul: "#A0603A", dessus: "#A0603A", div: false });
    o.push({ f: "boite", c: [0, 72, 0], d: [20, 6, 130], coul: "#A0603A", dessus: "#A0603A", div: false });
    [-60, 60].forEach(function (x) { o.push({ f: "boite", c: [x, 40, -29], d: [12, 18, 2], coul: "#5A2E1A" }); });
    o.push({ f: "boite", c: [0, 16, -91], d: [18, 30, 2], coul: "#5A2E1A" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-christianisme-afrique", 2, "Place chaque étape sur la frise du christianisme africain", function (el) {
    exercice(el, [["L'Église copte se développe en ___.", ["Égypte", "Éthiopie", "au Cameroun"], "Dès le Ier-IIe siècle, autour d'Alexandrie."], ["Le roi Ezana se convertit vers ___.", ["350", "1491", "1845"], "Royaume d'Axoum."], ["Les églises taillées dans la roche se trouvent à ___.", ["Lalibela", "Douala", "Hippone"], "En Éthiopie, XIIe-XIIIe siècle."], ["Le roi du Kongo est baptisé en ___.", ["1491", "350", "1890"], "Après l'arrivée des Portugais."], ["Alfred Saker ouvre une mission à Douala en ___.", ["1845", "1491", "1958"], "Puis il fonde Victoria en 1858."], ["Les pallottins catholiques arrivent au Cameroun en ___.", ["1890", "1845", "350"], "À Marienberg."]], "Étape suivante", "Étape");
  });

  /* ═══════════════ RANG 19 : L'ISLAM ═══════════════ */
  function mosquee3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [480, 6, 280], coul: "#D8C49A", dessus: "#E8D8B0" }];
    o.push({ f: "boite", c: [0, 20, -10], d: [400, 40, 220], coul: "#E8DFC9", dessus: "#F2EBDA" });
    o.push({ f: "boite", c: [0, 42, -10], d: [320, 6, 140], coul: "#D8C49A", dessus: "#E0CDA4" });
    o.push({ f: "boite", c: [0, 60, 70], d: [320, 80, 60], coul: "#E0D4B8", dessus: "#C9B890" });
    o.push({ f: "cylindre", c: [0, 100, 70], r: 26, h: 20, n: 16, coul: "#C9B890" });
    o.push({ f: "sphere", c: [0, 124, 70], r: 24, coul: "#B8A070" });
    o.push({ f: "boite", c: [0, 70, -110], d: [56, 140, 56], coul: "#E0D4B8", dessus: "#C9B890" });
    o.push({ f: "boite", c: [0, 152, -110], d: [44, 24, 44], coul: "#D4C6A6", dessus: "#C9B890" });
    o.push({ f: "boite", c: [0, 176, -110], d: [30, 24, 30], coul: "#C9B890", dessus: "#B8A070" });
    [-40, 0, 40].forEach(function (x) { o.push({ f: "boite", c: [x, 36, 39], d: [18, 34, 2], coul: "#6B4423" }); });
    o.push({ f: "cylindre", c: [-110, 45, -40], r: 18, h: 8, n: 14, coul: "#8A7A62" });
    o.push({ f: "cylindre", c: [-110, 50, -40], r: 14, h: 4, n: 14, coul: "#5A93D0" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-islam", 2, "Calcule comme sur le calendrier de l'Hégire", function (el) {
    exercice(el, [["L'Hégire a lieu en ___.", ["622", "570", "632"], "Point de départ du calendrier musulman."], ["Une année lunaire dure environ ___ jours.", ["354", "365", "300"], "12 mois lunaires."], ["L'écart entre l'année solaire et l'année lunaire est d'environ ___ jours.", ["11", "30", "1"], "365 − 354 = 11."], ["En 2026, l'année musulmane est environ ___.", ["1448", "1404", "2026"], "(2026 − 622) × 33 ÷ 32."], ["Mahomet avait environ ___ ans lors de l'Hégire.", ["52", "62", "22"], "622 − 570 = 52."], ["Le cinquième pilier de l'islam est le ___.", ["pèlerinage à La Mecque", "jeûne", "Coran"], "Le hajj, une fois dans sa vie si on le peut."]], "Calcul suivant", "Calcul");
  });
})();
