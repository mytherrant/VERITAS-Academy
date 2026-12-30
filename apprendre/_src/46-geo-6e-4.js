/* Leçons GRATUITES — Géographie de 6e, lot 4 (02/12/2026) : rangs 10 (les agressions contre les milieux), 11 (TD 1 :
   les agressions dans la localité), 12 (TP 5 : la gestion des déchets). Même gabarit que les lots 1 à 3. */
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
  }
  /* Évaluation au format APC des épreuves de géographie (BEPC 2026, séquentielles de 3e) : partie A (savoirs, savoir-faire)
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

  /* ═══════════════ RANG 10 : LES AGRESSIONS CONTRE LES MILIEUX ═══════════════ */
  function agression3D() {
    var o = [{ f: "boite", c: [-150, -6, 0], d: [160, 6, 220], coul: "#2F7D32", dessus: "#3E8E41" }, { f: "boite", c: [0, -6, 0], d: [140, 6, 220], coul: "#8D6E4A", dessus: "#9C7B52" }, { f: "boite", c: [150, -6, 0], d: [160, 6, 220], coul: "#E3C98E", dessus: "#EAD3A0" }];
    o = o.concat(arbre(-190, -60, 110), arbre(-130, -20, 100), arbre(-180, 40, 120), arbre(-110, 70, 90));
    [[-30, -60], [20, -20], [-20, 30], [30, 70], [0, -90]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], 0, p[1]], r: 9, h: 10, n: 10, coul: "#6B4423" }); });
    o.push({ f: "sphere", c: [40, 14, -60], r: 14, coul: "#F57C00" });
    o.push({ f: "sphere", c: [46, 30, -60], r: 9, coul: "#FFC107" });
    o.push({ f: "sphere", c: [46, 60, -60], r: 16, coul: "#9AA3AF", op: 0.6 });
    o.push({ f: "boite", c: [150, -2, 30], d: [90, 3, 60], coul: "#C9A97A", dessus: "#B89464", div: false });
    o.push({ f: "boite", c: [150, -1, 30], d: [30, 3, 20], coul: "#4FA3C8", dessus: "#4FA3C8", div: false });
    o = o.concat(arbre(190, -70, 40, "#8A9A4A"));
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-agressions-milieux", 2, "Agression ou solution ?", function (el) {
    exercice(el, [["Brûler la savane pour chasser, c'est ___.", ["une agression", "une solution", "sans effet"], "Le feu détruit la végétation."], ["Planter des arbres autour de l'école, c'est ___.", ["une solution", "une agression", "sans effet"], "Le reboisement protège le milieu."], ["Couper la mangrove pour le bois de fumage, c'est ___.", ["une agression", "une solution", "une pluie"], "Les poissons y pondent."], ["La sécheresse est une cause ___.", ["naturelle", "humaine", "industrielle"], "Le manque de pluie."], ["(1 000 − 750) ÷ 1 000 × 100 = ___.", ["25 %", "75 %", "250 %"], "Part perdue."], ["Le braconnage menace surtout ___.", ["les animaux sauvages", "les rivières", "les villes"], "Chasse illégale."]], "Situation suivante", "Situation");
  });

  /* ═══════════════ RANG 11 : TD 1, LES AGRESSIONS DANS LA LOCALITÉ ═══════════════ */
  function quartier3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [460, 6, 260], coul: "#B5834E", dessus: "#C99A63" }];
    o.push({ f: "boite", c: [0, -2, 0], d: [460, 3, 40], coul: "#6B6B6B", dessus: "#7D7D7D", div: false });
    o.push({ f: "boite", c: [0, -3, 30], d: [460, 4, 10], coul: "#5B7F95", dessus: "#4FA3C8", div: false });
    [[-170, -80, "#E8DFC9"], [-80, -80, "#F2E2B8"], [20, -80, "#E0E6EE"], [-170, 90, "#F2E2B8"], [120, 90, "#E8DFC9"]].forEach(function (b) { o.push({ f: "boite", c: [b[0], 25, b[1]], d: [60, 50, 50], coul: b[2], dessus: "#9E9E9E" }); });
    [[100, -70], [120, -90], [140, -64], [116, -50], [132, -78]].forEach(function (p, i) { o.push({ f: "sphere", c: [p[0], 8 + (i % 2) * 6, p[1]], r: 14, coul: i % 2 ? "#6D6D6D" : "#5D4037" }); });
    [[60, 32], [-40, 31], [-120, 33]].forEach(function (p) { o.push({ f: "boite", c: [p[0], 2, p[1]], d: [12, 5, 8], coul: "#ECEFF1", div: false }); });
    o = o.concat(arbre(-40, 100, 80), arbre(10, 110, 70));
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-td-agressions-localite", 2, "Traite les résultats d'une enquête", function (el) {
    exercice(el, [["12 ménages sur 40 = ___.", ["30 %", "12 %", "40 %"], "12 ÷ 40 × 100."], ["5 sur 20 = ___.", ["25 %", "5 %", "20 %"], "5 ÷ 20 × 100."], ["45 % + 30 % + 20 % + ___ = 100 %.", ["5 %", "15 %", "10 %"], "Le reste : 100 − 95."], ["4 dépôts sur 2 km = ___.", ["2 par km", "8 par km", "4 par km"], "4 ÷ 2."], ["La première étape d'un TD est d'___.", ["observer", "conclure", "proposer"], "Collecter les informations."], ["Dans un rapport, les solutions viennent ___.", ["après les constats", "avant l'observation", "au début du titre"], "Constats → causes → propositions."]], "Calcul suivant", "Calcul");
  });

  /* ═══════════════ RANG 12 : TP 5, LA GESTION DES DÉCHETS ═══════════════ */
  function tri3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [460, 6, 220], coul: "#9E9E9E", dessus: "#BDBDBD" }];
    [[-150, VERT, "#145A3A"], [-60, BLEU, "#12306B"], [30, "#F7C948", "#B8860B"]].forEach(function (b) { o.push({ f: "boite", c: [b[0], 35, -30], d: [60, 70, 60], coul: b[1], dessus: b[2] }); });
    [[140, 0, -10, 40], [150, 18, 0, 30], [130, 30, -6, 22], [146, 42, -2, 14]].forEach(function (p, i) { o.push({ f: "sphere", c: [p[0], p[1], p[2]], r: p[3], coul: i % 2 ? "#6D4C2F" : "#5D4037" }); });
    o.push({ f: "sphere", c: [128, 48, -20], r: 6, coul: "#8BC34A" });
    o.push({ f: "sphere", c: [154, 56, 6], r: 5, coul: "#FF9800" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-tp-gestion-dechets", 2, "Dans quel bac ?", function (el) {
    exercice(el, [["Des épluchures de plantain vont dans le bac ___.", ["vert", "bleu", "jaune"], "Organique : compost."], ["Un vieux cahier va dans le bac ___.", ["bleu", "vert", "jaune"], "Papier et carton."], ["Une bouteille d'eau en plastique va dans le bac ___.", ["jaune", "vert", "bleu"], "Plastiques et métaux."], ["Une pile usagée va ___.", ["dans une collecte spéciale", "dans le compost", "dans le feu"], "Déchet dangereux."], ["1,5 kg sur 2 kg = ___.", ["75 %", "15 %", "50 %"], "1,5 ÷ 2 × 100."], ["4 kg × 365 ÷ 2 = ___ de compost.", ["730 kg", "1 460 kg", "365 kg"], "Le compost perd la moitié du poids."]], "Déchet suivant", "Déchet");
  });
})();
