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
  function colonnes(titre, cols, h, alt) {
    var W = 640, n = cols.length, w = (W - 30 - (n - 1) * 12) / n, s = "<rect width='640' height='" + h + "' fill='#FBF8F2'/>" + txt(320, 28, titre, { s: 15 });
    cols.forEach(function (c, i) {
      var x = 15 + i * (w + 12);
      s += "<rect x='" + x + "' y='44' width='" + w + "' height='" + (h - 58) + "' rx='12' fill='#fff' stroke='" + c.c + "' stroke-width='2'/><rect x='" + x + "' y='44' width='" + w + "' height='34' rx='11' fill='" + c.c + "'/>" + txt(x + w / 2, 66, c.t, { s: 13.5, c: "#fff" });
      c.l.forEach(function (l, k) { s += txt(x + 10, 100 + k * 23, l, { s: 11.5, a: "start", w: l.charAt(0) === "→" ? 800 : 550, c: l.charAt(0) === "→" ? c.c : NUIT }); });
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
    var n = pts.length, pas = 580 / (n - 1);
    pts.forEach(function (p, i) {
      var x = 30 + i * pas, haut = i % 2 === 0, y0 = h / 2 + 6;
      s += "<circle cx='" + x + "' cy='" + y0 + "' r='8' fill='" + (p.c || "#C2540A") + "' stroke='#fff' stroke-width='3'/>" + txt(x, haut ? y0 - 20 : y0 + 30, p.a, { s: 12.5, c: p.c || "#C2540A" });
      (p.l || []).forEach(function (l, k) { s += txt(x, haut ? y0 - 38 - k * 15 : y0 + 48 + k * 15, l, { s: 10.5, w: 550 }); });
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
  VRT_L("6e-geo-notion-environnement", {
    c: "6e", m: "geo", cle: "La notion de l’environnement", titre: "La notion d'environnement : ses éléments et ses liens avec l'homme", duree: 30,
    accroche: "Au lycée de Limbe, le club « Environnement » prépare la journée de salubrité. Un élève dit : « L'environnement, c'est la forêt ; notre cour n'a rien à voir. » A-t-il raison ?",
    intro: "La journée de salubrité d'un lycée de Limbe te sert de fil rouge : à chaque partie, un indice t'aide à trancher entre trois idées sur l'environnement.",
    objectifs: ["définir l'environnement", "distinguer les éléments naturels et les éléments créés par l'homme", "expliquer les liens entre l'homme et son environnement", "calculer des quantités simples liées à la gestion de l'environnement"],
    enquete: {
      titre: "La cour du lycée, est-ce l'environnement ?",
      svg: svg(640, 220, "Cour de lycée à Limbe au bord de la mer avec des élèves qui ramassent des déchets près d'une poubelle verte", lin("geC", ["#D6ECF5", "#EEF3E2"], true),
        "<rect width='640' height='220' fill='url(#geC)'/><path d='M0 120 Q200 110 400 122 T640 116 V140 H0Z' fill='#4FA3C8'/><rect y='140' width='640' height='80' fill='#C99A63'/>" +
        "<rect x='60' y='88' width='150' height='60' fill='#E8DFC9'/><path d='M50 92l85 -34l85 34Z' fill='#C62828'/>" + txt(135, 126, "LYCÉE", { s: 11 }) +
        "<rect x='520' y='118' width='8' height='40' fill='#6B4423'/><circle cx='524' cy='104' r='26' fill='#2F7D32'/><rect x='420' y='150' width='24' height='30' fill='#17784D'/>" +
        perso(300, 106, "#5A3A1E", "#1E499B", "#2E3445") + perso(370, 112, "#6B4423", "#F7C948", "#2E3445") + "<rect x='396' y='170' width='14' height='8' fill='#9AA3AF'/>" +
        bulle(170, 14, 300, "L'environnement, c'est la forêt seulement !", "#F7C948")),
      legende: "Au lycée de Limbe, près de la mer, les élèves du club Environnement préparent la journée de salubrité.",
      contexte: "<p>Pour la journée de salubrité, Ewane pense que « l'environnement, c'est seulement la forêt et les animaux sauvages ; notre cour n'en fait pas partie ». Ngozi croit que « l'environnement, c'est la nature, et l'homme n'y change rien ». Leur professeure leur demande de faire l'inventaire de tout ce qui les entoure et de calculer les déchets produits par la classe.</p>",
      documents: [{ t: "Une définition", html: "<p>L'environnement est l'ensemble des éléments naturels et humains qui entourent un être vivant et avec lesquels il est en relation.</p>" },
        { t: "Les déchets de la classe", html: "<p>Chacun des 50 élèves de la classe jette en moyenne 0,2 kg de déchets par jour au lycée (emballages, papiers, restes de nourriture).</p>" }],
      question: "Qu'est-ce que l'environnement et quels liens l'homme a-t-il avec lui ?",
      tache: "Définis l'environnement, classe ses éléments, explique comment l'homme l'utilise et le transforme, puis calcule les déchets de la classe.",
      hypotheses: ["L'environnement, c'est seulement la forêt et les animaux sauvages.", "L'environnement, c'est la nature, et l'homme ne le modifie pas.", "L'environnement est tout ce qui nous entoure, naturel ou construit ; l'homme l'utilise, le transforme et doit le protéger."]
    },
    parties: [
      { t: "Qu'est-ce que l'environnement ?", html: def("Environnement", "Ensemble des éléments naturels (air, eau, sol, relief, climat, végétation, animaux) et des éléments créés par l'homme (maisons, routes, champs, écoles) qui nous entourent et avec lesquels nous sommes en relation.") +
          "<ul><li>L'environnement existe à toutes les échelles : la salle de classe, la cour, le quartier, la ville, le pays, la planète.</li><li>Il comprend des éléments <strong>vivants</strong> (plantes, animaux, hommes) et <strong>non vivants</strong> (air, eau, roches, sol).</li><li>Ces éléments sont <strong>liés</strong> : l'arbre a besoin du sol et de l'eau ; il donne de l'ombre, de l'oxygène et abrite des oiseaux.</li></ul>" +
          ex("Dans la cour du lycée de Limbe, on trouve des éléments naturels (la mer, l'air marin, les manguiers, le sol) et des éléments humains (les bâtiments, la poubelle, la clôture, l'allée cimentée).", "L'environnement du lycée") +
          savais("Le 5 juin est la Journée mondiale de l'environnement ; au Cameroun, elle est souvent l'occasion de campagnes de plantation d'arbres et de nettoyage des quartiers."),
        planches: [P2("Les éléments de l'environnement", "L'environnement associe des éléments naturels et des éléments créés par l'homme ; ensemble, ils forment notre cadre de vie.",
          colonnes("Les éléments de l'environnement", [{ t: "Naturels non vivants", c: BLEU, l: ["air, eau", "sol, roches", "relief, climat"] }, { t: "Naturels vivants", c: VERT, l: ["plantes", "animaux", "micro-organismes"] }, { t: "Créés par l'homme", c: TERRE, l: ["maisons, écoles", "routes, ponts", "champs, usines"] }], 210, "Les éléments de l'environnement"))],
        fil: { html: "<p>Ewane se trompe : l'environnement n'est pas seulement la forêt. La cour du lycée, avec ses arbres, son sol, ses bâtiments et la mer toute proche, est aussi un <strong>environnement</strong>.</p>", verdicts: [[0, "rejetee", "L'environnement est tout ce qui nous entoure, y compris la cour du lycée."]] },
        retenir: "Environnement : éléments naturels (vivants et non vivants) + éléments créés par l'homme, à toutes les échelles." },
      { t: "L'homme utilise et transforme son environnement", html: "<ul><li>L'homme <strong>utilise</strong> les ressources de l'environnement : l'eau pour boire et cultiver, le bois pour construire et cuisiner, le sol pour l'agriculture, les poissons de la mer.</li><li>Il le <strong>transforme</strong> : il défriche la forêt pour les champs, construit des villes et des routes, creuse des carrières.</li><li>Ces transformations peuvent être <strong>positives</strong> (reboisement, jardins, assainissement) ou <strong>négatives</strong> (déchets, pollution, déforestation).</li></ul>" +
          def("Ressource naturelle", "Élément de la nature que l'homme utilise pour vivre : eau, sol, bois, poissons, minerais. Certaines se renouvellent (bois, poissons), à condition de ne pas les épuiser ; d'autres non (pétrole, minerais).") +
          formule("déchets de la classe par jour = nombre d'élèves × déchets par élève = 50 × 0,2 kg = 10 kg") +
          ex("En 5 jours de classe : 10 × 5 = 50 kg par semaine. Sur 36 semaines de cours : 50 × 36 = 1 800 kg, soit près de 2 tonnes de déchets pour une seule classe en une année.", "Le poids des déchets de la classe") +
          attention("Jeter les déchets dans la rigole ou dans la mer ne les fait pas disparaître : ils bouchent les caniveaux, provoquent des inondations et tuent les poissons."),
        planches: [{ type: "3d", titre: "La cour du lycée, un environnement", legende: "Tourne la scène : la cour du lycée réunit des éléments naturels (le sol, les arbres, la mer au fond) et des éléments créés par l'homme (le bâtiment au toit rouge, la poubelle verte). Le déchet gris resté par terre montre l'action négative de l'homme ; la poubelle, son action positive.", modele: { h: 330, rx: -20, ry: 24, echelle: 0.85, alt: "Sol brun avec une bande bleue de mer, un bâtiment au toit rouge, trois arbres, une poubelle verte et un petit déchet gris", objets: cour3D(), etiquettes: [{ p: [-140, 72, -50], t: "bâtiment (créé par l'homme)", cote: "g" }, { p: [60, 110, -40], t: "arbres (naturels, vivants)", cote: "d" }, { p: [-20, 34, -100], t: "poubelle", cote: "g" }, { p: [200, 0, 90], t: "la mer (naturelle)", cote: "d" }] } }],
        fil: { html: "<p>Ngozi se trompe : l'homme modifie beaucoup son environnement. La classe produit à elle seule <strong>10 kg de déchets par jour</strong> ; mal gérés, ils salissent la cour, les caniveaux et la mer.</p>", verdicts: [[1, "rejetee", "L'homme transforme fortement son environnement, en bien ou en mal."]] },
        retenir: "L'homme utilise les ressources et transforme l'environnement ; 50 élèves × 0,2 kg = 10 kg de déchets par jour." },
      { t: "Protéger l'environnement", html: "<ul><li>Protéger l'environnement, c'est préserver un cadre de vie sain pour aujourd'hui et pour les générations futures : c'est le <strong>développement durable</strong>.</li><li>Gestes simples : jeter les déchets dans la poubelle, trier, réduire les emballages, économiser l'eau, planter et entretenir des arbres.</li><li>L'État protège aussi l'environnement : parcs nationaux (Waza, Korup, Campo-Ma'an), lois sur les forêts, interdiction des emballages plastiques non biodégradables depuis 2014.</li></ul>" +
          def("Développement durable", "Développement qui répond aux besoins des hommes d'aujourd'hui sans empêcher les générations futures de répondre aux leurs.") +
          formule("règle des 3 R : Réduire, Réutiliser, Recycler") +
          ex("Si la classe trie ses déchets et que la moitié (papiers, restes) est compostée ou recyclée, elle n'envoie plus que 10 ÷ 2 = 5 kg par jour à la décharge.", "L'effet du tri") +
          astuce("Avant de jeter, pose-toi trois questions : puis-je m'en passer (réduire) ? le réutiliser ? le recycler ?"),
        planches: [P2("Les 3 R", "Trois gestes pour réduire la quantité de déchets et protéger l'environnement.",
          colonnes("La règle des 3 R", [{ t: "Réduire", c: BLEU, l: ["moins", "d'emballages", "gourde réutilisable"] }, { t: "Réutiliser", c: VERT, l: ["bouteilles,", "sacs, cahiers", "une deuxième vie"] }, { t: "Recycler", c: TERRE, l: ["trier papier,", "plastique, restes", "compost"] }], 210, "La règle des 3 R"))],
        fil: { html: "<p>La professeure conclut : l'environnement est <strong>tout ce qui nous entoure</strong>, naturel ou construit ; l'homme l'utilise et le transforme, et il doit le protéger. La journée de salubrité est un geste pour l'environnement.</p>", verdicts: [[2, "validee", "L'environnement est tout ce qui nous entoure ; l'homme le transforme et doit le protéger."]] },
        retenir: "Protéger l'environnement : 3 R (réduire, réutiliser, recycler) ; parcs nationaux ; développement durable." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Environnement", "ensemble des éléments naturels et humains qui nous entourent et avec lesquels nous sommes en relation."], ["Ressource naturelle", "élément de la nature que l'homme utilise pour vivre (eau, bois, sol, poissons)."], ["Développement durable", "développement qui répond aux besoins actuels sans compromettre ceux des générations futures."], ["Déchet", "objet ou reste dont on se débarrasse après usage."]],
          cours: [["Cite deux éléments naturels non vivants et deux éléments créés par l'homme.", "Naturels non vivants : l'air, l'eau, le sol, le relief. Créés par l'homme : les maisons, les routes, les ponts, les champs.", "0,25 pt × 4 = 1 pt"], ["Que signifie la règle des 3 R ?", "Réduire, réutiliser, recycler.", "1 pt"], ["Cite deux parcs nationaux du Cameroun.", "Waza, Korup, Campo-Ma'an, la Bénoué, Lobéké.", "0,5 pt × 2 = 1 pt"]],
          sf: ["Un quartier de 2 000 habitants produit 0,5 kg de déchets par habitant et par jour. Calcule la quantité produite en une semaine, puis la quantité évitée si 60 % sont compostés ou recyclés.", "2 000 × 0,5 = 1 000 kg par jour ; × 7 = 7 000 kg = 7 tonnes par semaine. Quantité évitée : 7 000 × 60 % = 4 200 kg.", "2 pts + 2 pts = 4 pts"],
          sit: "Dans ton quartier, les habitants jettent leurs déchets dans le caniveau. À chaque grosse pluie, la rue est inondée et les enfants tombent souvent malades. Le club environnement te demande d'écrire au chef de quartier.",
          supports: [["Une observation", "« Le caniveau principal est bouché par des sachets, des bouteilles et des restes de nourriture ; l'eau de pluie déborde dans les maisons. »"], ["Un chiffre", "Sur 50 familles du quartier, 30 jettent leurs ordures dans le caniveau, faute de bac à proximité."]],
          consignes: [["Présente le problème posé dans la situation.", "Les déchets jetés dans le caniveau le bouchent : la rue est inondée à chaque pluie et la santé des habitants est menacée."], ["Calcule la part des familles qui jettent leurs ordures dans le caniveau et donne deux conséquences.", "30 ÷ 50 × 100 = 60 % des familles. Conséquences : inondations des maisons ; maladies (paludisme, choléra) dues à l'eau stagnante et aux ordures."], ["Rédige le message au chef de quartier, avec deux propositions.", "Monsieur le chef de quartier, 60 % des familles jettent leurs ordures dans le caniveau, faute de bac : il est bouché et la rue est inondée à chaque pluie, ce qui rend nos enfants malades. Nous proposons d'installer deux bacs à ordures et d'organiser une journée de salubrité chaque mois pour curer les caniveaux. Respectueusement."]] }), retenir: "Savoir-être : responsabilité envers son cadre de vie et respect du bien commun." }
    ],
    denouement: { titre: "La journée de salubrité a un sens", etapes: ["L'environnement, c'est tout ce qui nous entoure, même la cour (indice 1).", "L'homme l'utilise et le transforme : 10 kg de déchets par jour (indice 2).", "Il doit le protéger : 3 R, tri, plantations (indice 3)."],
      formules: [F("Déchets par jour", "50 × 0,2 kg", "10 kg"), F("Déchets par an", "10 kg × 5 j × 36 semaines", "1 800 kg"), F("Après tri", "10 kg ÷ 2", "5 kg à la décharge par jour")],
      reponse: "<p>L'environnement est l'ensemble des éléments naturels (air, eau, sol, relief, climat, plantes, animaux) et des éléments créés par l'homme (bâtiments, routes, champs) qui nous entourent. Il existe à toutes les échelles, de la salle de classe à la planète : la cour du lycée de Limbe en fait donc partie. L'homme utilise les ressources de son environnement et le transforme, en bien comme en mal : la classe de 50 élèves produit 50 × 0,2 = 10 kg de déchets par jour, soit environ 1 800 kg par année scolaire. Pour protéger l'environnement, chacun peut appliquer la règle des 3 R (réduire, réutiliser, recycler) : en triant, la classe n'enverrait que 5 kg par jour à la décharge.</p>",
      transfert: "<p>Fais l'inventaire de l'environnement de ta maison : classe en trois colonnes ses éléments naturels non vivants, naturels vivants et créés par l'homme. Propose deux gestes pour le protéger.</p>" },
    revision: ["<strong>Environnement</strong> : tout ce qui nous entoure, naturel ou créé par l'homme.", "Éléments naturels non vivants (air, eau, sol) et vivants (plantes, animaux).", "Éléments créés par l'homme : maisons, routes, champs.", "L'homme utilise les ressources et transforme l'environnement.", "Règle des 3 R : réduire, réutiliser, recycler.", "Développement durable : penser aux générations futures."],
    exo: "<p>Un arbre planté par le club absorbe environ 25 kg de gaz carbonique par an. Combien en absorbent 40 arbres ? <em>(40 × 25 = 1 000 kg, soit 1 tonne par an.)</em></p>",
    quiz: [q("L'environnement comprend…", "les éléments naturels et ceux créés par l'homme", "seulement la forêt", "seulement les animaux", "Tout ce qui nous entoure."), q("L'eau, l'air et le sol sont des éléments…", "naturels non vivants", "créés par l'homme", "vivants", "Ils ne naissent pas et ne meurent pas."), q("Une route est un élément…", "créé par l'homme", "naturel", "vivant", "Construit par l'homme."), q("Une ressource naturelle est…", "un élément de la nature utilisé par l'homme", "un déchet", "une usine", "Eau, bois, poissons…"), q("50 élèves × 0,2 kg = …", "10 kg", "100 kg", "1 kg", "Déchets de la classe par jour."), q("La règle des 3 R signifie…", "réduire, réutiliser, recycler", "ranger, rire, rêver", "remplir, rouler, rentrer", "Trois gestes contre les déchets."), q("Le développement durable pense…", "aux générations futures", "seulement à aujourd'hui", "seulement aux villes", "Ne pas épuiser les ressources."), q("Un parc national du Cameroun est…", "Waza", "Mvog-Mbi", "Bonanjo", "Dans l'Extrême-Nord."), q("Les déchets dans les caniveaux provoquent…", "des inondations", "de la pluie", "des récoltes", "L'eau ne s'écoule plus."), q("La Journée mondiale de l'environnement a lieu le…", "5 juin", "1er janvier", "20 mai", "Chaque année.")],
    apc: apc("Un club d'élèves pense que l'environnement se limite à la forêt et que l'homme ne le modifie pas.", "Définir l'environnement, classer ses éléments, calculer les déchets produits et proposer des gestes de protection.")
  });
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
  VRT_L("6e-geo-milieux-bioclimatiques", {
    c: "6e", m: "geo", cle: "les milieux bioclimatiques du Cameroun", titre: "Les milieux bioclimatiques du Cameroun, de la forêt au Sahel", duree: 35,
    accroche: "Junior, de Douala, va passer les vacances chez son oncle à Maroua. Il emporte son parapluie et ses vêtements de pluie « comme à Douala ». A-t-il bien préparé sa valise ?",
    intro: "Le voyage de Junior de Douala à Maroua, en passant par Bafoussam et Ngaoundéré, te sert de fil rouge : à chaque partie, un indice t'aide à trancher entre trois idées sur les climats du Cameroun.",
    objectifs: ["définir un milieu bioclimatique", "nommer et localiser les grands milieux bioclimatiques du Cameroun", "relier climat, végétation et activités humaines", "calculer des écarts de pluies et l'effet de l'altitude sur la température"],
    enquete: {
      titre: "Le parapluie de Junior",
      svg: svg(640, 220, "Un bus de voyage traverse le Cameroun de la forêt verte au sud jusqu'à la savane sèche au nord", lin("gbC", ["#D6E9F5", "#F6EBD5"], false),
        "<rect width='640' height='220' fill='url(#gbC)'/><rect y='150' width='160' height='70' fill='#2F7D32'/><rect x='160' y='150' width='160' height='70' fill='#7FA347'/><rect x='320' y='150' width='160' height='70' fill='#C9B46A'/><rect x='480' y='150' width='160' height='70' fill='#E3C98E'/>" +
        [30, 70, 110, 140].map(function (x) { return "<circle cx='" + x + "' cy='132' r='22' fill='#1F5E22'/>"; }).join("") + "<circle cx='230' cy='138' r='16' fill='#4E7D2E'/><circle cx='400' cy='142' r='12' fill='#6E8E3A'/><circle cx='580' cy='144' r='9' fill='#8A9A4A'/>" +
        "<rect x='250' y='168' width='120' height='34' rx='8' fill='#F7C948'/><circle cx='275' cy='204' r='8' fill='#2E3445'/><circle cx='345' cy='204' r='8' fill='#2E3445'/>" +
        txt(80, 214, "Douala", { s: 11, c: "#fff" }) + txt(540, 200, "Maroua", { s: 11 }) + "<path d='M40 40 q20 -14 40 0' stroke='#9AA3AF' fill='none'/>" + [44, 56, 68].map(function (x) { return "<line x1='" + x + "' y1='46' x2='" + (x - 4) + "' y2='60' stroke='#4FA3C8' stroke-width='2'/>"; }).join("") +
        "<circle cx='590' cy='44' r='22' fill='#F7C948'/>" + bulle(170, 20, 300, "Parapluie, comme à Douala ?", "#F7C948")),
      legende: "De Douala, au sud, à Maroua, à l'Extrême-Nord, le bus de Junior traverse des paysages de plus en plus secs.",
      contexte: "<p>Junior pense qu'« il pleut partout au Cameroun autant qu'à Douala ». Sa sœur Marie croit que « le climat dépend seulement de la distance à la mer ». Leur oncle de Maroua leur envoie quelques chiffres et les invite à comparer les régions traversées.</p>",
      documents: [{ t: "Pluies annuelles", html: "<p>Douala : environ 4 000 mm par an. Bafoussam : environ 1 800 mm. Ngaoundéré : environ 1 500 mm. Maroua : environ 800 mm.</p>" },
        { t: "Altitude et température", html: "<p>En montagne, la température baisse d'environ 0,6 °C chaque fois que l'on monte de 100 m. Douala est presque au niveau de la mer (environ 27 °C en moyenne) ; Bafoussam est à environ 1 450 m d'altitude.</p>" }],
      question: "Quels sont les grands milieux bioclimatiques du Cameroun et qu'est-ce qui les distingue ?",
      tache: "Définis un milieu bioclimatique, décris les grands milieux du Cameroun du sud au nord, explique le rôle de l'altitude, puis calcule des écarts de pluies et de températures.",
      hypotheses: ["Il pleut partout au Cameroun autant qu'à Douala.", "Le climat dépend seulement de la distance à la mer.", "Le Cameroun a plusieurs milieux bioclimatiques : de plus en plus secs du sud au nord, et plus frais en altitude."]
    },
    parties: [
      { t: "Climat, végétation : la notion de milieu bioclimatique", html: def("Milieu bioclimatique", "Espace caractérisé par un type de climat (températures, pluies, saisons) et par la végétation et les êtres vivants qui s'y adaptent.") +
          "<ul><li>Le <strong>climat</strong> est l'ensemble des conditions de l'atmosphère (températures, pluies, vents) observées sur une longue durée, au moins 30 ans. Il ne faut pas le confondre avec le <strong>temps</strong> qu'il fait un jour donné.</li><li>La <strong>végétation</strong> dépend surtout de la quantité de pluie et de la durée de la saison sèche.</li><li>Au Cameroun, il fait chaud presque partout : ce qui change le plus d'une région à l'autre, ce sont les <strong>pluies</strong> et la <strong>longueur de la saison sèche</strong>.</li></ul>" +
          formule("écart des pluies = 4 000 mm (Douala) ÷ 800 mm (Maroua) = 5 : il pleut 5 fois plus à Douala") +
          ex("« Aujourd'hui il pleut à Maroua » décrit le temps. « À Maroua, la saison sèche dure environ 7 mois » décrit le climat.", "Temps ou climat ?") +
          attention("Une averse en saison sèche ne change pas le climat d'une région : le climat se mesure sur de nombreuses années."),
        planches: [P2("Du sud au nord, de moins en moins de pluie", "Les pluies diminuent fortement quand on va de la côte vers l'Extrême-Nord.",
          colonnes("Pluies annuelles (mm)", [{ t: "Douala", c: "#1F5E22", l: ["≈ 4 000 mm", "côte, forêt"] }, { t: "Bafoussam", c: "#4E7D2E", l: ["≈ 1 800 mm", "hauts plateaux"] }, { t: "Ngaoundéré", c: "#6E8E3A", l: ["≈ 1 500 mm", "Adamaoua, savane"] }, { t: "Maroua", c: TERRE, l: ["≈ 800 mm", "Sahel, steppe"] }], 200, "Pluies annuelles du sud au nord"))],
        fil: { html: "<p>Junior se trompe : il ne pleut pas partout comme à Douala. À Maroua, il tombe environ <strong>5 fois moins</strong> de pluie, et la saison sèche dure plus de la moitié de l'année.</p>", verdicts: [[0, "rejetee", "Les pluies diminuent du sud au nord : 4 000 mm à Douala, 800 mm à Maroua."]] },
        retenir: "Milieu bioclimatique = climat + végétation ; au Cameroun, les pluies diminuent du sud au nord (Douala ÷ Maroua = 5)." },
      { t: "Les grands milieux du sud au nord", html: "<table class='donnees'><thead><tr><th>Milieu</th><th>Où ?</th><th>Climat</th><th>Végétation</th></tr></thead><tbody><tr><td><strong>Équatorial</strong></td><td>Sud, Centre, Est, Littoral</td><td>chaud et très humide ; plus de 1 500 mm ; 2 saisons des pluies et 2 saisons sèches</td><td>forêt dense, mangrove sur la côte</td></tr><tr><td><strong>Tropical humide (soudanien)</strong></td><td>Adamaoua, Nord</td><td>1 000 à 1 500 mm ; une saison des pluies et une saison sèche</td><td>savane arborée et boisée</td></tr><tr><td><strong>Sahélien</strong></td><td>Extrême-Nord</td><td>moins de 900 mm ; saison sèche de 7 à 9 mois</td><td>steppe à épineux, herbes courtes</td></tr></tbody></table>" +
          def("Savane et steppe", "La savane est une formation d'herbes hautes parsemée d'arbres ; la steppe, plus sèche, a des herbes courtes et des arbustes épineux.") +
          ex("Dans le milieu équatorial, les paysans cultivent le cacao et le café et ramassent le bois ; dans le milieu soudanien, ils élèvent des bovins et cultivent le coton ; dans le milieu sahélien, ils cultivent le mil et le sorgho.", "Des activités adaptées au milieu") +
          savais("Debundscha, au pied du mont Cameroun, reçoit environ 10 000 mm de pluie par an : c'est l'un des endroits les plus pluvieux du monde."),
        planches: [{ type: "3d", titre: "Du sud au nord, la végétation change", legende: "Tourne la scène : de gauche à droite, quatre bandes de sol figurent le voyage du sud au nord. La forêt dense (beaucoup de grands arbres) laisse la place à la savane arborée, puis à la savane plus claire et enfin à la steppe sahélienne, presque sans arbres. Moins il pleut, moins les arbres sont nombreux et grands.", modele: { h: 330, rx: -22, ry: 18, echelle: 0.8, alt: "Quatre bandes de sol du vert foncé au beige, avec de moins en moins d'arbres de gauche à droite", objets: bandes3D(), etiquettes: [{ p: [-180, 110, -70], t: "forêt dense (sud)", cote: "g" }, { p: [-60, 70, -70], t: "savane arborée", cote: "g" }, { p: [60, 50, -70], t: "savane claire (Nord)", cote: "d" }, { p: [180, 36, -70], t: "steppe (Extrême-Nord)", cote: "d" }] } }],
        fil: { html: "<p>En voyageant, Junior voit défiler la <strong>forêt</strong>, puis la <strong>savane</strong>, puis la <strong>steppe</strong> : chaque milieu a ses pluies, sa végétation et ses activités.</p>", verdicts: [] },
        retenir: "Équatorial (forêt, > 1 500 mm) ; tropical soudanien (savane, 1 000-1 500 mm) ; sahélien (steppe, < 900 mm)." },
      { t: "Le rôle de l'altitude : le milieu montagnard", html: "<ul><li>Sur les <strong>hauts plateaux de l'Ouest et du Nord-Ouest</strong> et sur l'<strong>Adamaoua</strong>, l'altitude rafraîchit le climat : c'est le <strong>milieu montagnard</strong>.</li><li>La température baisse d'environ <strong>0,6 °C tous les 100 m</strong>.</li><li>Les montagnes reçoivent souvent plus de pluie (les nuages se refroidissent en montant) : le relief compte autant que la distance à la mer.</li><li>Climat frais, sols volcaniques fertiles : forte densité de population et cultures variées (maraîchage, café arabica, pomme de terre).</li></ul>" +
          formule("baisse de température = (altitude ÷ 100) × 0,6 °C") +
          ex("Bafoussam (1 450 m) : 1 450 ÷ 100 × 0,6 ≈ 8,7 °C de moins qu'au niveau de la mer. 27 − 8,7 ≈ 18 °C : il fait bien plus frais qu'à Douala.", "Plus frais à Bafoussam") +
          astuce("Pour retrouver les milieux : « au sud la forêt, au nord la steppe, en haut la fraîcheur »."),
        planches: [P2("Monter, c'est se rafraîchir", "La température baisse d'environ 0,6 °C tous les 100 m : les régions d'altitude sont plus fraîches.",
          colonnes("Altitude et température moyenne", [{ t: "Douala (≈ 10 m)", c: ROUGE, l: ["≈ 27 °C", "chaud et humide"] }, { t: "Bafoussam (1 450 m)", c: VERT, l: ["≈ 27 − 8,7", "≈ 18 °C, frais"] }, { t: "Mont Cameroun (4 040 m)", c: BLEU, l: ["≈ 27 − 24", "≈ 3 °C au sommet"] }], 200, "Altitude et température moyenne"))],
        fil: { html: "<p>Marie se trompe aussi : la distance à la mer ne suffit pas. Bafoussam n'est pas loin de la côte, mais l'<strong>altitude</strong> y rend le climat frais. Junior refait sa valise : un pull pour Bafoussam, un chapeau et de l'eau pour Maroua.</p>", verdicts: [[1, "rejetee", "L'altitude compte aussi : Bafoussam est plus frais à cause de ses 1 450 m."], [2, "validee", "Du sud au nord, de plus en plus sec ; en altitude, plus frais."]] },
        retenir: "Milieu montagnard : plus frais (− 0,6 °C / 100 m), plus pluvieux, fertile et très peuplé." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Climat", "ensemble des conditions de l'atmosphère (températures, pluies, vents) observées sur une longue durée."], ["Milieu bioclimatique", "espace caractérisé par un type de climat et par la végétation qui s'y adapte."], ["Savane", "formation d'herbes hautes parsemée d'arbres."], ["Steppe", "formation d'herbes courtes et d'arbustes épineux, en milieu sec."]],
          cours: [["Cite les trois grands milieux bioclimatiques du Cameroun, du sud au nord.", "Le milieu équatorial ; le milieu tropical soudanien ; le milieu sahélien.", "1 pt"], ["Quelle est la végétation du milieu équatorial ? Combien a-t-il de saisons ?", "La forêt dense ; deux saisons des pluies et deux saisons sèches.", "0,5 pt × 2 = 1 pt"], ["De combien la température baisse-t-elle en moyenne quand on monte de 100 m ?", "D'environ 0,6 °C.", "1 pt"]],
          sf: ["Ngaoundéré est à environ 1 100 m d'altitude. Calcule la baisse de température due à l'altitude. Calcule ensuite combien de fois il pleut plus à Douala (4 000 mm) qu'à Ngaoundéré (1 500 mm).", "1 100 ÷ 100 × 0,6 = 6,6 °C de moins qu'au niveau de la mer. 4 000 ÷ 1 500 ≈ 2,7 fois plus de pluie à Douala.", "2 pts + 2 pts = 4 pts"],
          sit: "Ton cousin de Bertoua veut créer un élevage de bovins. Il hésite entre la forêt du Sud, près de chez lui, et les plateaux de l'Adamaoua. Il te demande conseil.",
          supports: [["Deux milieux", "Sud forestier : climat équatorial chaud et très humide, plus de 1 500 mm de pluie, forêt dense, mouche tsé-tsé fréquente. Adamaoua : climat tropical d'altitude, plus frais, savanes herbeuses, environ 1 500 mm de pluie avec une longue saison sèche."], ["Une activité", "Les bovins ont besoin de vastes pâturages d'herbe et souffrent de la maladie du sommeil transmise par la mouche tsé-tsé."]],
          consignes: [["Présente le problème posé dans la situation.", "Le cousin doit choisir le milieu le plus favorable à l'élevage bovin, entre la forêt du Sud et les savanes de l'Adamaoua."], ["Compare les deux milieux (climat, végétation) à l'aide des documents.", "Le Sud est chaud, très humide et couvert de forêt dense, avec beaucoup de mouches tsé-tsé ; l'Adamaoua, plus frais grâce à l'altitude, est couvert de savanes d'herbe, avec moins de tsé-tsé."], ["Conseille ton cousin et justifie ton choix.", "Je lui conseille l'Adamaoua : ses vastes savanes offrent de bons pâturages, son altitude le rend plus frais et la mouche tsé-tsé y est moins présente. La forêt dense du Sud convient mieux au cacao et au café qu'aux bovins."]] }), retenir: "Savoir-être : adaptation à son milieu et respect de la diversité des régions." }
    ],
    denouement: { titre: "La valise est refaite", etapes: ["Du sud au nord, les pluies diminuent : 4 000 → 800 mm (indice 1).", "Forêt, savane, steppe : chaque milieu a sa végétation (indice 2).", "En altitude, il fait plus frais : Bafoussam ≈ 18 °C (indice 3)."],
      formules: [F("Rapport des pluies", "4 000 ÷ 800", "5 fois plus à Douala"), F("Baisse due à l'altitude", "1 450 ÷ 100 × 0,6", "≈ 8,7 °C"), F("Température de Bafoussam", "27 − 8,7", "≈ 18 °C")],
      reponse: "<p>Un milieu bioclimatique associe un climat et la végétation qui s'y adapte. Au Cameroun, la chaleur est présente presque partout, mais les pluies diminuent du sud au nord : environ 4 000 mm à Douala, 1 500 mm à Ngaoundéré, 800 mm à Maroua, soit 5 fois moins qu'à Douala. On distingue ainsi le milieu équatorial du Sud (forêt dense, deux saisons des pluies), le milieu tropical soudanien de l'Adamaoua et du Nord (savane, une saison des pluies) et le milieu sahélien de l'Extrême-Nord (steppe, longue saison sèche). Sur les hauts plateaux, l'altitude rafraîchit le climat : à Bafoussam, 1 450 m, il fait environ 27 − 8,7 ≈ 18 °C en moyenne. Junior doit donc emporter un pull pour Bafoussam et des vêtements légers, un chapeau et de l'eau pour Maroua.</p>",
      transfert: "<p>Dans quel milieu bioclimatique se trouve ta localité ? Décris son climat, sa végétation et une activité adaptée à ce milieu.</p>" },
    revision: ["<strong>Milieu bioclimatique</strong> : un climat + sa végétation.", "Climat (longue durée) ≠ temps (un jour).", "Équatorial (Sud) : forêt dense, plus de 1 500 mm, 4 saisons.", "Tropical soudanien (Adamaoua, Nord) : savane, 2 saisons.", "Sahélien (Extrême-Nord) : steppe, moins de 900 mm.", "Montagnard (Ouest) : − 0,6 °C tous les 100 m."],
    exo: "<p>Le sommet du mont Cameroun est à 4 040 m. Calcule la baisse de température par rapport au niveau de la mer. <em>(4 040 ÷ 100 × 0,6 ≈ 24 °C ; il fait environ 27 − 24 = 3 °C au sommet.)</em></p>",
    quiz: [q("Un milieu bioclimatique associe…", "un climat et une végétation", "une ville et une route", "un fleuve et un pont", "Bio = vivant."), q("La forêt dense se trouve surtout…", "dans le Sud", "dans l'Extrême-Nord", "au Sahel", "Milieu équatorial."), q("Le milieu sahélien a une végétation de…", "steppe", "forêt dense", "mangrove", "Herbes courtes et épineux."), q("Douala reçoit environ…", "4 000 mm de pluie par an", "400 mm", "40 000 mm", "Côte très pluvieuse."), q("4 000 ÷ 800 = …", "5", "50", "3 200", "Rapport des pluies Douala / Maroua."), q("La température baisse d'environ … tous les 100 m.", "0,6 °C", "6 °C", "60 °C", "Effet de l'altitude."), q("Le milieu équatorial a…", "deux saisons des pluies et deux saisons sèches", "une seule saison", "neuf mois secs", "Quatre saisons."), q("L'Adamaoua est favorable…", "à l'élevage bovin", "au cacao", "à la pêche en mer", "Savanes d'altitude."), q("Le climat se mesure sur…", "au moins 30 ans", "un jour", "une semaine", "Le temps, c'est un jour."), q("Un endroit très pluvieux du Cameroun est…", "Debundscha", "Kousseri", "Maroua", "Environ 10 000 mm par an.")],
    apc: apc("Un élève de Douala prépare un voyage jusqu'à Maroua en croyant qu'il pleut partout comme chez lui.", "Décrire et localiser les milieux bioclimatiques du Cameroun et calculer les écarts de pluie et l'effet de l'altitude.")
  });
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
  VRT_L("6e-geo-tp-diagramme-ombrothermique", {
    c: "6e", m: "geo", cle: "TP 4 : Diagramme ombrothermique", titre: "TP 4 : construire et lire un diagramme ombrothermique", duree: 40,
    accroche: "À Garoua, la coopérative de coton veut savoir combien de mois de pluie elle aura pour cultiver. Le technicien lui donne un tableau de températures et de pluies. Comment le transformer en un graphique clair ?",
    intro: "Les données de la station météo de Garoua te servent de fil rouge : à chaque partie, un indice t'aide à trancher entre trois manières de lire un climat.",
    objectifs: ["calculer la température moyenne annuelle, l'amplitude thermique et le total des pluies", "construire un diagramme ombrothermique avec l'échelle P = 2T", "repérer les mois secs et les mois humides", "en déduire le type de climat et ses conséquences pour l'agriculture"],
    enquete: {
      titre: "Le calendrier du coton",
      svg: svg(640, 220, "Champ de coton à Garoua avec une station météo et deux agriculteurs consultant un tableau", lin("goC", ["#E6F0F8", "#F4ECD8"], true),
        "<rect width='640' height='220' fill='url(#goC)'/><rect y='140' width='640' height='80' fill='#C9A97A'/>" + [0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return "<circle cx='" + (300 + i * 40) + "' cy='150' r='9' fill='#4E7D2E'/><circle cx='" + (304 + i * 40) + "' cy='144' r='4' fill='#fff'/>"; }).join("") +
        "<rect x='60' y='86' width='60' height='40' fill='#fff' stroke='#9AA3AF'/><rect x='70' y='126' width='4' height='26' fill='#ECEFF1'/><rect x='106' y='126' width='4' height='26' fill='#ECEFF1'/><rect x='150' y='112' width='12' height='40' fill='#9AA3AF'/><rect x='144' y='100' width='24' height='14' fill='#B0BEC5'/>" +
        perso(220, 92, "#5A3A1E", "#7B3F99", "#2E3445") + "<rect x='238' y='112' width='34' height='26' fill='#fff' stroke='#9AA3AF'/>" + bulle(300, 30, 300, "Combien de mois de pluie ?", "#F7C948")),
      legende: "Près d'un champ de coton de Garoua, la station météo relève chaque mois la température et les pluies.",
      contexte: "<p>Aminatou, membre de la coopérative, pense qu'« il suffit de regarder le total des pluies de l'année : 955 mm, c'est assez pour cultiver toute l'année ». Son voisin croit qu'« un mois est humide dès qu'il tombe un peu de pluie ». Le technicien propose de construire un diagramme ombrothermique pour trancher.</p>",
      documents: [{ t: "Les relevés de Garoua", html: "<table class='donnees'><thead><tr><th>Mois</th>" + MOIS.map(function (m) { return "<th>" + m + "</th>"; }).join("") + "</tr></thead><tbody><tr><td>T (°C)</td>" + GT.map(function (t) { return "<td>" + t + "</td>"; }).join("") + "</tr><tr><td>P (mm)</td>" + GP.map(function (p) { return "<td>" + p + "</td>"; }).join("") + "</tr></tbody></table>" },
        { t: "La règle de Gaussen", html: "<p>Un mois est sec quand ses précipitations, en millimètres, sont inférieures au double de sa température, en degrés : P < 2T.</p>" }],
      question: "Comment construire et lire un diagramme ombrothermique pour connaître la saison des pluies ?",
      tache: "Calcule les caractéristiques du climat de Garoua, construis le diagramme avec l'échelle P = 2T, compte les mois secs et conseille la coopérative.",
      hypotheses: ["Le total des pluies de l'année suffit : avec 955 mm, on peut cultiver toute l'année.", "Un mois est humide dès qu'il tombe un peu de pluie.", "Un mois est sec quand P < 2T : le diagramme montre une saison des pluies de 6 mois et une saison sèche de 6 mois à Garoua."]
    },
    parties: [
      { t: "Calculer les caractéristiques d'un climat", html: "<ul><li>La <strong>température moyenne annuelle</strong> est la somme des 12 températures mensuelles divisée par 12.</li><li>L'<strong>amplitude thermique annuelle</strong> est l'écart entre le mois le plus chaud et le mois le plus froid.</li><li>Le <strong>total des précipitations</strong> est la somme des pluies des 12 mois.</li></ul>" +
          formule("T moyenne = (27 + 29 + 32 + 33 + 31 + 28 + 27 + 26 + 27 + 28 + 28 + 27) ÷ 12 = 343 ÷ 12 ≈ 28,6 °C") +
          formule("amplitude = 33 (avril) − 26 (août) = 7 °C ; total P = 0 + 0 + 3 + 30 + 100 + 140 + 180 + 230 + 200 + 70 + 2 + 0 = 955 mm") +
          def("Précipitations", "Eau qui tombe de l'atmosphère (pluie, grêle), mesurée en millimètres avec un pluviomètre : 1 mm correspond à 1 litre d'eau sur 1 m².") +
          ex("En août, il tombe 230 mm à Garoua : 230 litres d'eau sur chaque mètre carré du champ de coton.", "Les millimètres de pluie") +
          astuce("Pour l'amplitude, cherche d'abord le maximum et le minimum dans la ligne des températures, puis fais la soustraction."),
        planches: [{ type: "3d", titre: "La station météo", legende: "Tourne la scène : à gauche, l'abri météorologique blanc, sur pieds, protège le thermomètre (rouge) du soleil direct et de la pluie ; à droite, le pluviomètre recueille l'eau de pluie, que l'on mesure chaque jour en millimètres. Ces relevés, faits pendant de nombreuses années, permettent de construire le diagramme ombrothermique.", modele: { h: 330, rx: -18, ry: 24, echelle: 0.9, alt: "Petite cabane blanche sur quatre pieds avec un thermomètre rouge, et un cylindre gris contenant de l'eau bleue", objets: station3D(), etiquettes: [{ p: [-90, 130, 0], t: "abri météo", cote: "g" }, { p: [-90, 100, -40], t: "thermomètre", cote: "g" }, { p: [100, 82, 0], t: "pluviomètre", cote: "d" }] } }],
        fil: { html: "<p>Aminatou se trompe : 955 mm, c'est un total. Il ne dit pas <strong>quand</strong> la pluie tombe. À Garoua, presque toute l'eau tombe de mai à octobre ; de novembre à mars, il ne pleut presque pas.</p>", verdicts: [[0, "rejetee", "Le total ne dit pas la répartition : presque toute la pluie tombe de mai à octobre."]] },
        retenir: "T moyenne = somme ÷ 12 ≈ 28,6 °C ; amplitude = 33 − 26 = 7 °C ; total P = 955 mm." },
      { t: "Construire le diagramme", html: "<div class='methode'><b>Construire un diagramme ombrothermique</b><ol><li>Trace l'axe horizontal des <strong>12 mois</strong>, de janvier à décembre.</li><li>Trace à gauche l'axe des <strong>précipitations</strong> (mm) et à droite celui des <strong>températures</strong> (°C), avec <strong>P = 2T</strong> : 20 mm à la même hauteur que 10 °C.</li><li>Représente les précipitations par des <strong>barres bleues</strong>.</li><li>Représente les températures par une <strong>courbe rouge</strong> reliant les points placés au milieu de chaque mois.</li><li>Donne un <strong>titre</strong> (lieu), une <strong>légende</strong> et la <strong>source</strong>.</li></ol></div>" +
          def("Diagramme ombrothermique", "Graphique qui associe les précipitations (barres) et les températures (courbe) de chaque mois d'un lieu, avec une échelle où P = 2T ; il permet de voir d'un coup d'œil les mois secs et les mois humides.") +
          attention("Si tu oublies la règle P = 2T pour les échelles, la comparaison entre barres et courbe ne veut plus rien dire."),
        planches: [P2("Diagramme ombrothermique de Garoua", "Barres bleues : précipitations ; courbe rouge : températures ; échelle P = 2T. Les mois sur fond orangé sont secs : la barre reste sous la courbe.", ombro("Garoua : précipitations et températures", GT, GP, 300, "Diagramme ombrothermique de Garoua : barres de pluie de mai à octobre, courbe des températures entre 26 et 33 °C, six mois secs de novembre à avril"))],
        fil: { html: "<p>Le voisin se trompe : en avril, il tombe 30 mm de pluie, mais la barre reste sous la courbe (30 < 2 × 33 = 66). Le mois est <strong>sec</strong> : un peu de pluie ne suffit pas à faire un mois humide.</p>", verdicts: [[1, "rejetee", "Avril reçoit 30 mm, mais 30 < 2 × 33 = 66 : c'est un mois sec."]] },
        retenir: "Diagramme : barres P (gauche, mm), courbe T (droite, °C), échelle P = 2T, titre, légende, source." },
      { t: "Lire le diagramme et conseiller", html: "<ul><li>Un mois est <strong>sec</strong> quand <strong>P < 2T</strong> : la barre est sous la courbe.</li><li>Un mois est <strong>humide</strong> quand <strong>P ≥ 2T</strong> : la barre dépasse la courbe.</li><li>À Garoua : mois humides de <strong>mai à octobre</strong> (6 mois) ; mois secs de <strong>novembre à avril</strong> (6 mois).</li><li>Une seule saison des pluies et une seule saison sèche, une forte chaleur toute l'année : c'est un <strong>climat tropical soudanien</strong>.</li></ul>" +
          formule("octobre : 70 ≥ 2 × 28 = 56 → humide ; avril : 30 < 2 × 33 = 66 → sec") +
          ex("La coopérative doit semer le coton en mai-juin, au début des pluies, pour que les plants profitent des 6 mois humides ; la récolte se fait en saison sèche, de novembre à janvier.", "Le calendrier agricole") +
          savais("Le diagramme ombrothermique a été mis au point par le botaniste Henri Gaussen, d'où le nom de « règle de Gaussen » pour P = 2T."),
        planches: [P2("Mois secs, mois humides à Garoua", "En comparant P et 2T mois par mois, on obtient le calendrier des saisons.",
          colonnes("Les saisons de Garoua", [{ t: "Saison sèche", c: TERRE, l: ["novembre → avril", "6 mois", "P < 2T", "récolte, élevage"] }, { t: "Saison des pluies", c: BLEU, l: ["mai → octobre", "6 mois", "P ≥ 2T", "semis, cultures"] }], 220, "Les saisons de Garoua"))],
        fil: { html: "<p>Le technicien conclut : avec la règle <strong>P < 2T</strong>, le diagramme montre 6 mois humides (mai à octobre) et 6 mois secs à Garoua. La coopérative semera le coton dès les premières pluies de mai.</p>", verdicts: [[2, "validee", "P < 2T : 6 mois secs et 6 mois humides ; semis en mai."]] },
        retenir: "Mois sec : P < 2T ; mois humide : P ≥ 2T ; Garoua : 6 mois humides (mai-octobre), climat tropical soudanien." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Diagramme ombrothermique", "graphique qui associe les précipitations (barres) et les températures (courbe) de chaque mois, avec l'échelle P = 2T."], ["Amplitude thermique", "écart entre la température du mois le plus chaud et celle du mois le plus froid."], ["Précipitations", "eau qui tombe de l'atmosphère, mesurée en millimètres avec un pluviomètre."], ["Mois sec", "mois où les précipitations sont inférieures au double de la température (P < 2T)."]],
          cours: [["Énonce la règle de Gaussen.", "Un mois est sec quand P < 2T ; il est humide quand P ≥ 2T.", "1 pt"], ["Comment représente-t-on les précipitations et les températures sur le diagramme ?", "Les précipitations par des barres (axe de gauche, en mm) ; les températures par une courbe (axe de droite, en °C).", "0,5 pt × 2 = 1 pt"], ["Quel type de climat a une seule saison des pluies et environ 6 mois secs ?", "Le climat tropical soudanien.", "1 pt"]],
          sf: ["À Maroua, en juillet, T = 28 °C et P = 160 mm ; en octobre, T = 29 °C et P = 40 mm. Dis si chaque mois est sec ou humide. Calcule l'amplitude thermique d'une ville où le mois le plus chaud fait 33 °C et le plus froid 26 °C.", "Juillet : 160 ≥ 2 × 28 = 56, humide. Octobre : 40 < 2 × 29 = 58, sec. Amplitude : 33 − 26 = 7 °C.", "2 pts + 2 pts = 4 pts"],
          sit: "Le maire d'une commune du Nord veut organiser une grande foire agricole en plein air et hésite entre juillet et décembre. Il te demande de l'aider avec les relevés de la station météo de Garoua.",
          supports: [["Relevés de Garoua", "Juillet : T = 27 °C, P = 180 mm. Décembre : T = 27 °C, P = 0 mm. Total annuel : 955 mm, dont presque tout de mai à octobre."], ["La règle de Gaussen", "Un mois est sec quand ses précipitations, en mm, sont inférieures au double de sa température, en °C."]],
          consignes: [["Présente le problème posé dans la situation.", "Le maire doit choisir le mois de la foire en plein air : il faut savoir lequel, de juillet ou de décembre, est en saison sèche."], ["Applique la règle de Gaussen à juillet et à décembre.", "Juillet : 180 ≥ 2 × 27 = 54, mois humide (pleine saison des pluies). Décembre : 0 < 54, mois sec."], ["Rédige ton conseil au maire en le justifiant.", "Monsieur le Maire, je vous conseille décembre : c'est un mois sec (0 mm de pluie), alors que juillet reçoit 180 mm. En décembre, les routes seront praticables, la foire ne sera pas gâchée par les averses, et les récoltes de coton et de céréales seront disponibles à la vente."]] }), retenir: "Savoir-être : rigueur dans le traitement des données et sens de l'anticipation." }
    ],
    denouement: { titre: "Le calendrier de la coopérative est prêt", etapes: ["Moyenne 28,6 °C, amplitude 7 °C, total 955 mm (indice 1).", "Diagramme avec P = 2T : barres et courbe (indice 2).", "P < 2T de novembre à avril : 6 mois secs ; semis en mai (indice 3)."],
      formules: [F("Température moyenne", "343 ÷ 12", "≈ 28,6 °C"), F("Amplitude thermique", "33 − 26", "7 °C"), F("Total des pluies", "0 + 0 + 3 + 30 + 100 + 140 + 180 + 230 + 200 + 70 + 2 + 0", "955 mm"), F("Mois secs", "P < 2T", "novembre à avril : 6 mois")],
      reponse: "<p>Pour connaître le climat de Garoua, on calcule d'abord ses caractéristiques : température moyenne annuelle 343 ÷ 12 ≈ 28,6 °C, amplitude thermique 33 − 26 = 7 °C et total des précipitations 955 mm. On construit ensuite le diagramme ombrothermique : les mois en abscisse, les précipitations en barres bleues sur l'axe de gauche, les températures en courbe rouge sur l'axe de droite, avec l'échelle P = 2T. Un mois est sec quand ses précipitations sont inférieures au double de sa température (P < 2T) : la barre reste alors sous la courbe. À Garoua, les mois de mai à octobre sont humides et ceux de novembre à avril sont secs : 6 mois de pluie et 6 mois de saison sèche, sous une forte chaleur. C'est un climat tropical soudanien. La coopérative doit donc semer le coton en mai, au début de la saison des pluies, et récolter en saison sèche.</p>",
      transfert: "<p>Avec les relevés de ta localité (ou de Yaoundé : T entre 23 et 26 °C ; P de 20 mm en janvier à 290 mm en octobre), construis le diagramme ombrothermique et compte les mois secs.</p>" },
    revision: ["<strong>Diagramme ombrothermique</strong> : barres P (mm) + courbe T (°C).", "Échelle : P = 2T (20 mm à la hauteur de 10 °C).", "T moyenne = somme des 12 mois ÷ 12.", "Amplitude = T maximale − T minimale.", "Mois sec : P < 2T ; mois humide : P ≥ 2T.", "Garoua : 28,6 °C, 955 mm, 6 mois secs : climat tropical soudanien."],
    exo: "<p>À Yaoundé, en janvier, T = 24 °C et P = 20 mm ; en mars, T = 25 °C et P = 140 mm. Ces mois sont-ils secs ou humides ? <em>(Janvier : 20 < 48, sec. Mars : 140 ≥ 50, humide.)</em></p>",
    quiz: [q("Un diagramme ombrothermique représente…", "les pluies et les températures de chaque mois", "la population d'une ville", "le relief d'une région", "Ombro = pluie, thermo = chaleur."), q("Les précipitations sont représentées par…", "des barres", "une courbe", "des points seulement", "Barres bleues."), q("Les températures sont représentées par…", "une courbe", "des barres", "un camembert", "Courbe rouge."), q("L'échelle du diagramme respecte…", "P = 2T", "P = T", "T = 2P", "Règle de Gaussen."), q("Un mois est sec quand…", "P < 2T", "P > 2T", "T < 20 °C", "La barre est sous la courbe."), q("343 ÷ 12 ≈ …", "28,6 °C", "34,3 °C", "12 °C", "Température moyenne de Garoua."), q("L'amplitude thermique de Garoua est…", "7 °C", "33 °C", "59 °C", "33 − 26."), q("Le total des pluies de Garoua est…", "955 mm", "230 mm", "9 550 mm", "Somme des 12 mois."), q("Avril à Garoua (T = 33, P = 30) est un mois…", "sec", "humide", "froid", "30 < 66."), q("Garoua a un climat…", "tropical soudanien", "équatorial", "montagnard", "6 mois secs, une saison des pluies.")],
    apc: apc("Une coopérative agricole veut connaître la durée de la saison des pluies à partir des relevés de la station météo.", "Calculer les caractéristiques d'un climat, construire un diagramme ombrothermique et repérer les mois secs avec P < 2T.")
  });
  VRT_A("6e-geo-tp-diagramme-ombrothermique", 2, "Mois sec ou mois humide ?", function (el) {
    exercice(el, [["T = 30 °C, P = 40 mm : mois ___.", ["sec", "humide", "froid"], "40 < 60."], ["T = 25 °C, P = 120 mm : mois ___.", ["humide", "sec", "froid"], "120 ≥ 50."], ["T = 28 °C, P = 56 mm : mois ___.", ["humide", "sec", "impossible"], "56 = 2 × 28 : P ≥ 2T."], ["Sur le diagramme, 20 mm sont à la hauteur de ___.", ["10 °C", "20 °C", "40 °C"], "P = 2T."], ["(26 + 30 + 34) ÷ 3 = ___.", ["30 °C", "90 °C", "34 °C"], "Une moyenne."], ["T max 33 °C, T min 26 °C : amplitude ___.", ["7 °C", "59 °C", "29,5 °C"], "33 − 26."]], "Mois suivant", "Mois");
  });
})();
