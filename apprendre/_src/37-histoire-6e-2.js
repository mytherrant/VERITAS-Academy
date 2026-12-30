/* Leçons GRATUITES — Histoire de 6e, lot 2 (20/11/2026) : rangs 6 (Néolithique), 8 (Égypte, société structurée),
   10 (avancées scientifiques et techniques de l'Égypte). Même gabarit que 36-histoire-6e.js : situation-problème
   résolue en étapes et formules, 2 planches 2D, 1 planche 3D, simulation, entraînement, quiz de 10. */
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


  /* ═══════════════ RANG 6 : LA CIVILISATION DU NÉOLITHIQUE ═══════════════ */
  function case3D(x, z, r, h, mur, toit) {
    var o = [{ f: "cylindre", c: [x, 0, z], r: r, h: h, n: 14, coul: mur }], n = 10;
    for (var k = 0; k < n; k++) {
      var a = 2 * Math.PI * k / n, b = 2 * Math.PI * (k + 1) / n;
      o.push({ f: "poly", pts: [[x + Math.cos(a) * (r + 6), h, z + Math.sin(a) * (r + 6)], [x, h + r * 1.1, z], [x + Math.cos(b) * (r + 6), h, z + Math.sin(b) * (r + 6)]], coul: k % 2 ? toit : "#B08A4A" });
    }
    return o;
  }
  function village3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [480, 6, 280], coul: "#8A9A5B", dessus: "#9AAA6B" }];
    o = o.concat(case3D(-120, 40, 34, 40, "#B5834E", "#C9A65A"), case3D(-20, 80, 30, 36, "#A97A48", "#C9A65A"), case3D(-150, -50, 18, 30, "#8B6B4A", "#B08A4A"));
    [0, 1, 2, 3].forEach(function (k) { o.push({ f: "boite", c: [120, 4, -80 + k * 34], d: [150, 8, 14], coul: "#6B4423", dessus: "#3E7A2E" }); });
    o.push({ f: "boite", c: [60, 6, -110], d: [36, 12, 22], coul: "#C9C2B0", dessus: "#D8D2C0" });
    o.push({ f: "cylindre", c: [40, 0, 20], r: 12, h: 18, n: 12, coul: "#A0522D" });
    o.push({ f: "cylindre", c: [64, 0, 30], r: 9, h: 14, n: 12, coul: "#C46A2B" });
    o.push({ f: "boite", c: [160, 18, 90], d: [44, 22, 16], coul: "#6B4423" });
    o.push({ f: "sphere", c: [184, 30, 90], r: 9, coul: "#6B4423" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-neolithique", 1, "Paléolithique ou Néolithique ? Trie les inventions", function (el) {
    exercice(el, [["Une hache de pierre polie pour défricher appartient au ___.", ["Néolithique", "Paléolithique", "Moyen Âge"], "La pierre polie caractérise le Néolithique."], ["Un groupe nomade qui suit le gibier vit au ___.", ["Paléolithique", "Néolithique", "XXe siècle"], "Chasseurs-cueilleurs nomades."], ["Une jarre en terre cuite pour garder le mil date du ___.", ["Néolithique", "Paléolithique", "temps des dinosaures"], "La poterie sert à conserver les récoltes."], ["Un biface taillé appartient au ___.", ["Paléolithique", "Néolithique", "Néolithique tardif"], "Pierre taillée."], ["Un grenier rempli après la récolte montre un ___.", ["surplus", "nomadisme", "fossile"], "Récolte − consommation > 0."], ["Garder des chèvres dans un enclos, c'est l'___.", ["élevage", "cueillette", "chasse"], "Une invention du Néolithique."]], "Invention suivante", "Invention");
  });

  /* ═══════════════ RANG 8 : L'ÉGYPTE, UNE SOCIÉTÉ STRUCTURÉE ═══════════════ */
  function pyramideSociale3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [460, 6, 260], coul: "#D8C49A", dessus: "#E8D8B0" }];
    var n = [["#8B6B4A", "#A6885E", 380], ["#B07A00", "#C9962A", 300], ["#7B3F99", "#9A5FB8", 220], ["#1E499B", "#3F68B8", 140], ["#C9962A", "#F7C948", 70]];
    n.forEach(function (c, i) { o.push({ f: "boite", c: [0, 18 + i * 36, 0], d: [c[2], 36, c[2] * 0.55], coul: c[0], dessus: c[1] }); });
    o.push({ f: "boite", c: [-200, 10, -110], d: [40, 20, 24], coul: "#5A8A3A", dessus: "#6FA04A" });
    o.push({ f: "boite", c: [200, 4, -110], d: [60, 8, 20], coul: "#4A8AC8", dessus: "#6FA8DC" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-egypte-societe", 2, "Monte la pyramide sociale : place chaque personnage", function (el) {
    exercice(el, [["Au sommet de la pyramide sociale se trouve ___.", ["le pharaon", "le scribe", "le paysan"], "Roi-dieu, il a tous les pouvoirs."], ["Le premier ministre qui dirige l'administration est ___.", ["le vizir", "le soldat", "le potier"], "Il aide le pharaon à gouverner."], ["Celui qui compte les sacs de blé de l'impôt est ___.", ["le scribe", "le prêtre", "l'esclave"], "Il sait lire, écrire et compter."], ["Le groupe le plus nombreux, à la base, ce sont ___.", ["les paysans", "les nobles", "les prêtres"], "Ils cultivent les terres du Nil."], ["Un prisonnier de guerre ramené en Égypte devient souvent ___.", ["esclave", "vizir", "pharaon"], "Les esclaves étaient peu nombreux."], ["Pendant la crue, les paysans travaillent souvent ___.", ["aux grands chantiers", "dans leurs champs inondés", "à la chasse au lion"], "Les champs sont sous l'eau : c'est la corvée."]], "Personnage suivant", "Personnage");
  });

  /* ═══════════════ RANG 10 : AVANCÉES SCIENTIFIQUES ET TECHNIQUES ═══════════════ */
  function kheops3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [500, 6, 300], coul: "#D8C49A", dessus: "#E8D8B0" }], s = 120, h = 150, z0 = 20;
    var A = [-s, 0, z0 - s], B = [s, 0, z0 - s], C = [s, 0, z0 + s], D = [-s, 0, z0 + s], T = [0, h, z0];
    o.push({ f: "poly", pts: [A, B, T], coul: "#E0C080" }); o.push({ f: "poly", pts: [B, C, T], coul: "#C9A660" }); o.push({ f: "poly", pts: [C, D, T], coul: "#B8954F" }); o.push({ f: "poly", pts: [D, A, T], coul: "#D4B370" });
    o.push({ f: "boite", c: [0, 2, -130], d: [500, 4, 36], coul: "#3F78B8", dessus: "#5A93D0" });
    o.push({ f: "boite", c: [-190, 20, -100], d: [6, 40, 6], coul: "#6B4423" });
    o.push({ f: "poly", pts: [[-220, 34, -100], [-160, 52, -100], [-160, 48, -100], [-220, 30, -100]], coul: "#8B6B4A" });
    o.push({ f: "cylindre", c: [-220, 14, -100], r: 6, h: 10, n: 10, coul: "#A0522D" });
    o.push({ f: "boite", c: [190, 10, -80], d: [30, 20, 30], coul: "#C9A660", dessus: "#E0C080" });
    o.push({ f: "boite", c: [160, 6, -60], d: [26, 12, 26], coul: "#C9A660", dessus: "#E0C080" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-egypte-sciences", 1, "Calcule comme un scribe égyptien", function (el) {
    exercice(el, [["L'année égyptienne : 12 × 30 + 5 = ___ jours.", ["365", "360", "350"], "12 mois de 30 jours, plus 5 jours de fête."], ["Un champ de 20 coudées sur 15 coudées a une aire de ___ coudées carrées.", ["300", "35", "3 000"], "Aire = longueur × largeur."], ["Partager 10 pains entre 5 ouvriers : chacun reçoit ___ pains.", ["2", "5", "50"], "10 ÷ 5 = 2 (problème du papyrus Rhind)."], ["Une équipe pose 200 blocs par jour pendant 10 jours : ___ blocs.", ["2 000", "210", "20 000"], "200 × 10."], ["De la pyramide de Khéops (2560 av. J.-C.) à 2026, il s'est écoulé ___ ans.", ["4 585", "534", "4 586"], "2 560 + 2 026 − 1 = 4 585."], ["Une corde à nœuds de côtés 3, 4 et 5 forme un angle ___.", ["droit", "aigu", "plat"], "Le triangle 3-4-5 est rectangle."]], "Calcul suivant", "Calcul");
  });
})();
