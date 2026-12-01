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
  VRT_L("6e-geo-agressions-milieux", {
    c: "6e", m: "geo", cle: "les agressions contre les milieux bioclimatiques du Cameroun", titre: "Les agressions contre les milieux bioclimatiques du Cameroun", duree: 35,
    accroche: "Le grand-père d'Abba raconte qu'à Kousseri, dans sa jeunesse, le lac Tchad arrivait presque au village. Aujourd'hui, il faut marcher des heures pour voir l'eau. Qui a « volé » le lac ?",
    intro: "Le récit d'un grand-père de l'Extrême-Nord te sert de fil rouge : à chaque partie, un indice t'aide à trancher entre trois explications de la dégradation des milieux.",
    objectifs: ["définir une agression contre le milieu", "citer les principales agressions dans chaque milieu bioclimatique du Cameroun", "distinguer causes naturelles et causes humaines", "mesurer une dégradation avec un pourcentage et proposer des solutions"],
    enquete: {
      titre: "Le lac qui recule",
      svg: svg(640, 220, "Un grand-père et son petit-fils devant une plaine sèche ; au loin, une mince bande d'eau ; à gauche, des souches d'arbres", lin("gaC", ["#F8E6C4", "#F1DDB2"], true),
        "<rect width='640' height='220' fill='url(#gaC)'/><circle cx='560' cy='46' r='26' fill='#F7C948'/><rect y='130' width='640' height='90' fill='#D9BE88'/><path d='M380 126 Q500 118 640 124 V132 H380Z' fill='#4FA3C8'/>" +
        [40, 90, 140].map(function (x) { return "<rect x='" + x + "' y='150' width='16' height='10' fill='#6B4423'/>"; }).join("") + "<path d='M180 160 l10 -20 l10 20Z' fill='#8A9A4A'/>" +
        perso(250, 92, "#4A2E18", "#ECEFF1", "#9AA3AF") + perso(310, 112, "#5A3A1E", "#C62828", "#2E3445") + bulle(150, 16, 320, "Avant, l'eau arrivait jusqu'ici…", "#F7C948")),
      legende: "Près de Kousseri, le grand-père d'Abba montre l'endroit où arrivait autrefois l'eau du lac Tchad.",
      contexte: "<p>Abba pense que « le recul du lac, c'est la volonté de Dieu ou le manque de chance ; l'homme n'y est pour rien ». Son cousin croit au contraire que « seuls les hommes abîment la nature ; le climat ne change pas ». Leur professeur leur propose d'étudier les agressions contre les milieux du Cameroun et leurs causes.</p>",
      documents: [{ t: "Le lac Tchad", html: "<p>La surface du lac Tchad est passée d'environ 25 000 km² dans les années 1960 à environ 2 500 km² aujourd'hui, à cause de sécheresses répétées, mais aussi des prélèvements d'eau pour l'irrigation.</p>" },
        { t: "La forêt", html: "<p>Dans le Sud, des forêts sont abattues pour le bois d'exportation, de nouveaux champs et le bois de chauffe ; dans le Nord, les feux de brousse et le surpâturage dénudent les sols.</p>" }],
      question: "Quelles sont les agressions contre les milieux du Cameroun, leurs causes et leurs conséquences ?",
      tache: "Définis une agression, décris celles de chaque milieu, distingue causes naturelles et humaines, calcule le recul du lac Tchad et propose des solutions.",
      hypotheses: ["Le recul du lac est une fatalité ; l'homme n'y est pour rien.", "Seuls les hommes abîment la nature ; le climat ne joue aucun rôle.", "Les milieux sont agressés à la fois par des causes naturelles (sécheresses) et surtout par des actions humaines (déforestation, feux, surpâturage, pollution), que l'on peut limiter."]
    },
    parties: [
      { t: "Qu'est-ce qu'une agression contre le milieu ?", html: def("Agression contre le milieu", "Action, naturelle ou humaine, qui dégrade un milieu : elle détruit la végétation, appauvrit les sols, pollue l'air ou l'eau, ou fait disparaître des espèces.") +
          "<ul><li><strong>Causes naturelles</strong> : sécheresses, irrégularité des pluies, vents violents, érosion par les fortes pluies.</li><li><strong>Causes humaines</strong> : coupe abusive du bois, défrichements, feux de brousse, surpâturage, braconnage, pollution par les déchets et les produits chimiques.</li><li>Les deux se combinent : une sécheresse est plus grave quand les arbres ont déjà été coupés.</li></ul>" +
          formule("recul en % = (surface ancienne − surface actuelle) ÷ surface ancienne × 100 = (25 000 − 2 500) ÷ 25 000 × 100 = 90 %") +
          ex("Le lac Tchad a perdu environ 90 % de sa surface en une soixantaine d'années : il ne reste qu'environ un dixième du lac des années 1960.", "Mesurer le recul du lac Tchad") +
          attention("Une cause naturelle n'excuse pas les actions humaines : quand la pluie manque, prélever encore plus d'eau ou couper plus de bois aggrave la situation."),
        planches: [P2("Causes naturelles et causes humaines", "Les agressions contre les milieux ont deux types de causes, souvent combinées.",
          colonnes("Les causes des agressions", [{ t: "Causes naturelles", c: BLEU, l: ["sécheresses", "pluies irrégulières", "vents, érosion"] }, { t: "Causes humaines", c: ROUGE, l: ["coupe du bois, feux", "surpâturage, braconnage", "déchets, pollution"] }], 200, "Les causes des agressions"))],
        fil: { html: "<p>Abba se trompe : le recul du lac n'est pas une simple fatalité. Les sécheresses jouent un rôle, mais les <strong>prélèvements d'eau</strong> et la destruction de la végétation par l'homme l'ont aggravé. Le lac a perdu environ 90 % de sa surface.</p>", verdicts: [[0, "rejetee", "L'homme y est pour beaucoup : prélèvements d'eau, déforestation, surpâturage."]] },
        retenir: "Agression = dégradation du milieu ; causes naturelles + causes humaines ; lac Tchad : − 90 % de surface." },
      { t: "Les agressions dans chaque milieu", html: "<table class='donnees'><thead><tr><th>Milieu</th><th>Agressions principales</th><th>Conséquences</th></tr></thead><tbody><tr><td>Équatorial (Sud, Est)</td><td>exploitation forestière abusive, défrichement agricole, braconnage</td><td>disparition des forêts et des animaux (gorilles, éléphants), érosion des sols</td></tr><tr><td>Littoral</td><td>coupe de la mangrove, déchets plastiques, pollution industrielle</td><td>moins de poissons, inondations, eaux sales</td></tr><tr><td>Soudanien et sahélien (Nord, Extrême-Nord)</td><td>feux de brousse, surpâturage, coupe du bois de chauffe</td><td>désertification, sols nus, recul du lac Tchad</td></tr><tr><td>Montagnard (Ouest)</td><td>cultures sur les pentes fortes, déboisement</td><td>glissements de terrain, érosion, sources taries</td></tr></tbody></table>" +
          def("Désertification", "Transformation progressive de terres en zones désertiques, à cause des sécheresses et surtout des actions humaines qui détruisent la végétation (feux, surpâturage, coupe du bois).") +
          ex("Un troupeau trop nombreux broute toute l'herbe ; le sol nu est emporté par le vent et la pluie ; plus rien ne repousse : la désertification avance.", "Le cercle de la désertification") +
          savais("Le Cameroun a créé de nombreuses aires protégées, comme le parc national de Waza (savane du Nord), de Lobéké (forêt de l'Est) ou de la Bénoué, pour protéger les milieux et leurs animaux."),
        planches: [{ type: "3d", titre: "Un milieu agressé", legende: "Tourne la scène : à gauche, la forêt intacte ; au centre, la forêt abattue, dont il ne reste que des souches, et un feu de brousse avec sa fumée ; à droite, un sol nu et sableux, où une mare rétrécie et un arbuste isolé montrent l'avancée de la désertification.", modele: { h: 330, rx: -20, ry: 20, echelle: 0.82, alt: "Bande verte boisée, bande brune avec des souches et un feu, bande beige sableuse avec une petite mare", objets: agression3D(), etiquettes: [{ p: [-180, 120, 40], t: "forêt intacte", cote: "g" }, { p: [20, 10, -20], t: "souches (déforestation)", cote: "g" }, { p: [46, 76, -60], t: "feu de brousse", cote: "d" }, { p: [150, 2, 30], t: "mare qui rétrécit", cote: "d" }] } }],
        fil: { html: "<p>En comparant les milieux, Abba voit que chaque région subit ses propres agressions : la forêt est abattue au Sud, la mangrove coupée sur la côte, la savane brûlée et surpâturée au Nord.</p>", verdicts: [] },
        retenir: "Sud : déforestation, braconnage ; côte : mangrove coupée, déchets ; Nord : feux, surpâturage, désertification ; Ouest : érosion des pentes." },
      { t: "Lutter contre les agressions", html: "<ul><li><strong>Reboiser</strong> et protéger les arbres : opération « Sahel vert » dans l'Extrême-Nord, plantations d'arbres dans les écoles.</li><li><strong>Lutter contre les feux de brousse</strong> et organiser le pâturage.</li><li><strong>Économiser le bois de chauffe</strong> : foyers améliorés, gaz domestique.</li><li><strong>Gérer les déchets</strong> et réduire le plastique.</li><li><strong>Protéger</strong> les parcs nationaux et lutter contre le braconnage.</li></ul>" +
          formule("bois économisé = consommation × part économisée ; ex. 10 kg/jour × 40 % = 4 kg/jour") +
          ex("Une famille de Maroua brûle 10 kg de bois par jour. Avec un foyer amélioré qui en économise 40 %, elle n'en brûle plus que 6 kg : 4 kg × 365 = 1 460 kg de bois épargnés par an, soit environ un arbre et demi.", "L'effet d'un foyer amélioré") +
          astuce("Pour chaque agression, cherche le geste contraire : couper → planter ; brûler → protéger ; jeter → trier."),
        planches: [P2("Des solutions pour chaque agression", "À chaque agression correspond une solution, individuelle ou collective.",
          colonnes("Agressions et solutions", [{ t: "Déforestation", c: VERT, l: ["→ reboiser", "→ foyers améliorés"] }, { t: "Feux, surpâturage", c: TERRE, l: ["→ pare-feux", "→ organiser l'élevage"] }, { t: "Déchets, pollution", c: BLEU, l: ["→ trier, recycler", "→ moins de plastique"] }, { t: "Braconnage", c: ROUGE, l: ["→ parcs nationaux", "→ écogardes"] }], 200, "Agressions et solutions"))],
        fil: { html: "<p>Le cousin se trompe aussi : le climat joue un rôle, avec les sécheresses. Mais les agressions humaines sont les plus nombreuses, et on peut les <strong>limiter</strong> : reboisement, foyers améliorés, lutte contre les feux et le braconnage.</p>", verdicts: [[1, "rejetee", "Le climat compte aussi : les sécheresses aggravent la dégradation."], [2, "validee", "Causes naturelles et surtout humaines, qu'on peut limiter par des actions concrètes."]] },
        retenir: "Solutions : reboiser, foyers améliorés, lutte contre les feux, tri des déchets, parcs nationaux ; 10 kg × 40 % = 4 kg de bois épargnés par jour." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Désertification", "transformation progressive de terres en zones désertiques, à cause des sécheresses et surtout des actions humaines qui détruisent la végétation."], ["Surpâturage", "excès de bétail sur un pâturage, qui détruit l'herbe plus vite qu'elle ne repousse."], ["Braconnage", "chasse ou pêche illégale, sans autorisation ou d'espèces protégées."], ["Reboisement", "plantation d'arbres sur un espace déboisé."]],
          cours: [["Cite deux agressions contre le milieu équatorial du Cameroun.", "La coupe abusive du bois (exploitation forestière) ; le braconnage ; le défrichement agricole.", "0,5 pt × 2 = 1 pt"], ["Donne deux causes naturelles de la dégradation des milieux.", "Les sécheresses ; l'irrégularité des pluies ; l'érosion par les vents ou les fortes pluies.", "0,5 pt × 2 = 1 pt"], ["Cite deux parcs nationaux du Cameroun.", "Waza, Bénoué, Lobéké, Korup, Campo-Ma'an.", "0,5 pt × 2 = 1 pt"]],
          sf: ["La surface du lac Tchad est passée d'environ 25 000 km² à environ 2 500 km². Calcule le pourcentage de surface perdue, puis indique sur un fond de carte du Cameroun la région où se trouve le lac.", "(25 000 − 2 500) ÷ 25 000 × 100 = 90 % de surface perdue. Le lac Tchad se trouve à l'extrême nord du Cameroun, dans la région de l'Extrême-Nord, à la frontière avec le Tchad, le Nigeria et le Niger.", "2 pts + 2 pts = 4 pts"],
          sit: "Tu es membre du club environnement de ton établissement. Chaque année, en saison sèche, les jeunes de ton village allument des feux de brousse pour chasser les rats. Le responsable du club te demande de préparer un message pour la radio communautaire.",
          supports: [["Les effets des feux de brousse", "« Les feux répétés détruisent l'herbe et les jeunes arbres, tuent la petite faune et laissent le sol nu ; le vent et les premières pluies emportent alors la terre fertile. »"], ["Un chiffre", "Un village perd chaque année par le feu environ 300 ha de brousse sur les 1 200 ha qui l'entourent."]],
          consignes: [["Présente le problème posé dans la situation.", "Les jeunes du village allument chaque année des feux de brousse pour chasser ; ces feux dégradent le milieu (végétation détruite, sols nus, érosion) : il faut les convaincre d'arrêter."], ["Relève deux conséquences des feux de brousse et calcule la part de brousse brûlée chaque année.", "Conséquences : destruction de l'herbe et des jeunes arbres, sols nus emportés par le vent et la pluie (désertification). Part brûlée : 300 ÷ 1 200 × 100 = 25 % de la brousse chaque année."], ["Rédige le message à lire à la radio communautaire (5 à 6 lignes).", "Chers jeunes, les feux de brousse détruisent chaque année le quart de notre brousse : l'herbe qui nourrit nos troupeaux, les jeunes arbres et les petits animaux. Le sol nu est emporté par le vent et la pluie, nos champs s'appauvrissent et la désertification avance ; le feu peut aussi brûler des cases et des greniers. Chassons autrement et protégeons notre brousse : elle nourrit nos familles."]] }), retenir: "Savoir-être : responsabilité envers la nature et respect des générations futures." }
    ],
    denouement: { titre: "Le lac n'a pas été « volé » par hasard", etapes: ["Une agression dégrade le milieu ; le lac a perdu 90 % de sa surface (indice 1).", "Chaque milieu a ses agressions : déforestation, feux, surpâturage, pollution (indice 2).", "Causes naturelles et humaines ; des solutions existent (indice 3)."],
      formules: [F("Recul du lac Tchad", "(25 000 − 2 500) ÷ 25 000 × 100", "90 %"), F("Bois économisé par jour", "10 kg × 40 %", "4 kg"), F("Bois économisé par an", "4 kg × 365", "1 460 kg")],
      reponse: "<p>Une agression contre le milieu est une action qui le dégrade. Au Cameroun, chaque milieu en subit : déforestation et braconnage dans la forêt du Sud, coupe de la mangrove et déchets sur la côte, feux de brousse, surpâturage et coupe du bois au Nord, érosion des pentes à l'Ouest. Les causes sont à la fois naturelles (sécheresses, pluies irrégulières) et surtout humaines. Le lac Tchad en est un exemple frappant : sa surface est passée d'environ 25 000 km² à 2 500 km², soit un recul de 90 %, à cause des sécheresses aggravées par les prélèvements d'eau et la destruction de la végétation. On peut lutter contre ces agressions : reboiser, utiliser des foyers améliorés (une famille économise ainsi environ 1 460 kg de bois par an), combattre les feux de brousse et le braconnage, trier les déchets et protéger les parcs nationaux.</p>",
      transfert: "<p>Cite une agression contre le milieu que tu observes près de chez toi, sa cause et deux solutions possibles.</p>" },
    revision: ["<strong>Agression</strong> : action qui dégrade un milieu.", "Causes naturelles (sécheresses) et humaines (coupe, feux, surpâturage, pollution).", "Sud : déforestation, braconnage ; côte : mangrove, déchets.", "Nord : feux de brousse, surpâturage, désertification.", "Lac Tchad : environ − 90 % de surface depuis les années 1960.", "Solutions : reboiser, foyers améliorés, parcs nationaux, tri des déchets."],
    exo: "<p>Un troupeau de 200 bœufs pâture sur une parcelle qui ne peut en nourrir que 150. De combien le troupeau dépasse-t-il la capacité, en pourcentage ? <em>(50 ÷ 150 × 100 ≈ 33 % de trop.)</em></p>",
    quiz: [q("Une agression contre le milieu…", "le dégrade", "le protège", "le reboise", "Elle détruit végétation, sols, eaux…"), q("La désertification touche surtout…", "le Nord et l'Extrême-Nord", "la forêt du Sud", "la côte", "Feux, surpâturage, sécheresses."), q("Le surpâturage, c'est…", "trop de bétail sur un pâturage", "trop de pluie", "trop d'arbres", "L'herbe ne repousse plus."), q("La mangrove est menacée surtout…", "sur la côte", "au Sahel", "en montagne", "Littoral."), q("Le lac Tchad a perdu environ…", "90 % de sa surface", "10 %", "50 %", "25 000 → 2 500 km²."), q("Une cause naturelle d'agression est…", "la sécheresse", "le braconnage", "les feux allumés par l'homme", "Le manque de pluie."), q("Un foyer amélioré permet…", "d'économiser le bois", "de brûler plus de bois", "de chasser", "Moins de déforestation."), q("Le braconnage est…", "la chasse illégale", "une culture", "une pluie", "Il menace éléphants et gorilles."), q("Waza est…", "un parc national", "une ville côtière", "un fleuve", "Dans l'Extrême-Nord."), q("10 kg × 40 % = …", "4 kg", "40 kg", "0,4 kg", "Bois économisé par jour.")],
    apc: apc("Des élèves de l'Extrême-Nord se demandent pourquoi le lac Tchad a reculé et si l'homme en est responsable.", "Identifier les agressions contre les milieux du Cameroun, leurs causes, mesurer une dégradation et proposer des solutions.")
  });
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
  VRT_L("6e-geo-td-agressions-localite", {
    c: "6e", m: "geo", cle: "TD 1 : Les agressions contre les milieux bioclimatiques de la localité", titre: "TD 1 : enquêter sur les agressions contre le milieu de sa localité", duree: 40,
    accroche: "Au CES de Nkolbisson, à Yaoundé, la classe de 6e doit présenter au maire un rapport sur les problèmes d'environnement du quartier. Par où commencer une vraie enquête ?",
    intro: "L'enquête d'une classe de Nkolbisson te sert de fil rouge : à chaque partie, un indice t'aide à trancher entre trois manières de mener un travail dirigé de géographie.",
    objectifs: ["observer et décrire les agressions contre le milieu de sa localité", "mener une petite enquête et traiter ses résultats en pourcentages", "représenter les résultats par un graphique", "proposer des solutions réalistes dans un court rapport"],
    enquete: {
      titre: "Le rapport pour le maire",
      svg: svg(640, 220, "Rue d'un quartier de Yaoundé avec un dépôt d'ordures sauvage, un caniveau bouché et des élèves qui prennent des notes", lin("gtC", ["#DDEBF5", "#F1E7D6"], true),
        "<rect width='640' height='220' fill='url(#gtC)'/><rect y='140' width='640' height='80' fill='#C99A63'/><rect y='160' width='640' height='18' fill='#6B6B6B'/><rect y='178' width='640' height='8' fill='#5B7F95'/>" +
        "<rect x='40' y='86' width='110' height='54' fill='#E8DFC9'/><path d='M30 90l65 -30l65 30Z' fill='#9E9E9E'/><rect x='460' y='92' width='120' height='48' fill='#F2E2B8'/><path d='M450 96l70 -28l70 28Z' fill='#C62828'/>" +
        [[350, 150, 16, "#5D4037"], [372, 146, 14, "#6D6D6D"], [392, 152, 12, "#5D4037"], [360, 136, 10, "#6D6D6D"]].map(function (c) { return "<circle cx='" + c[0] + "' cy='" + c[1] + "' r='" + c[2] + "' fill='" + c[3] + "'/>"; }).join("") +
        perso(220, 94, "#5A3A1E", "#1E499B", "#2E3445") + perso(280, 98, "#6B4423", "#17784D", "#2E3445") + "<rect x='236' y='116' width='22' height='16' fill='#fff' stroke='#9AA3AF'/>" + bulle(180, 16, 300, "Comment prouver ce qu'on voit ?", "#F7C948")),
      legende: "Dans une rue de Nkolbisson, deux élèves de 6e observent un dépôt d'ordures sauvage et un caniveau bouché.",
      contexte: "<p>Pour le rapport, Ondoa propose d'« écrire simplement que le quartier est sale, tout le monde le sait ». Sa camarade Mbarga veut « recopier un texte trouvé sur internet sur la pollution en Afrique ». Leur professeur leur rappelle qu'un TD de géographie se fait sur le terrain : observer, enquêter, compter, représenter, proposer.</p>",
      documents: [{ t: "Les résultats de l'enquête", html: "<p>La classe a interrogé 40 ménages du quartier sur ce qu'ils font de leurs ordures : 18 les donnent au camion de ramassage, 12 les jettent dans un dépôt sauvage ou un caniveau, 8 les brûlent, 2 les compostent.</p>" },
        { t: "Les observations", html: "<p>Sur 500 m de rue, les élèves ont compté 3 dépôts d'ordures sauvages et 2 caniveaux bouchés ; après chaque grosse pluie, la rue est inondée.</p>" }],
      question: "Comment mener une enquête sur les agressions contre le milieu de sa localité et en tirer des propositions ?",
      tache: "Observe et décris les agressions du quartier, traite les résultats de l'enquête en pourcentages, construis un graphique et rédige des propositions pour le maire.",
      hypotheses: ["Il suffit d'écrire que le quartier est sale : tout le monde le sait.", "Il suffit de recopier un texte général sur la pollution en Afrique.", "Il faut observer sur le terrain, enquêter, calculer des pourcentages, représenter les résultats et proposer des solutions adaptées au quartier."]
    },
    parties: [
      { t: "Observer et décrire sur le terrain", html: "<div class='methode'><b>Préparer l'observation</b><ol><li>Délimite l'espace étudié : une rue, un quartier, les abords de l'école.</li><li>Prépare une <strong>grille d'observation</strong> : type d'agression, lieu, nombre, gravité.</li><li>Sur le terrain, <strong>note</strong>, <strong>compte</strong>, fais un croquis ou des photos.</li><li>Localise chaque agression sur un plan simple du quartier.</li></ol></div>" +
          def("Travail dirigé (TD)", "Exercice pratique où l'élève, guidé par le professeur, collecte et analyse lui-même des informations (observation, enquête, documents) pour répondre à une question.") +
          formule("densité des dépôts sauvages = nombre de dépôts ÷ longueur de rue = 3 ÷ 0,5 km = 6 dépôts par km") +
          ex("Dans la grille, la classe note : dépôts d'ordures sauvages (3), caniveaux bouchés (2), arbres abattus le long de la rivière (5), fumées de déchets brûlés (observées 4 soirs sur 5).", "Une grille d'observation remplie") +
          attention("Respecte toujours les habitants : présente-toi, explique le but scolaire de l'enquête et ne photographie personne sans son accord."),
        planches: [{ type: "3d", titre: "Le croquis en relief du quartier", legende: "Tourne la scène : une rue goudronnée traverse le quartier, longée par un caniveau (bleu) où traînent des déchets (petits blocs blancs). À droite, un dépôt d'ordures sauvage forme un tas au bord des maisons ; à l'arrière, deux arbres. C'est ce que la classe repère et localise pendant l'observation.", modele: { h: 330, rx: -24, ry: 22, echelle: 0.82, alt: "Quartier en maquette avec une rue grise, un caniveau bleu, des maisons, un tas d'ordures et deux arbres", objets: quartier3D(), etiquettes: [{ p: [120, 22, -70], t: "dépôt d'ordures sauvage", cote: "d" }, { p: [-40, 6, 31], t: "caniveau bouché par des déchets", cote: "g" }, { p: [-170, 52, -80], t: "maisons", cote: "g" }, { p: [-40, 90, 100], t: "arbres", cote: "d" }] } }],
        fil: { html: "<p>Ondoa se trompe : « le quartier est sale » n'est pas une preuve. Avec la grille, la classe peut <strong>compter et localiser</strong> : 3 dépôts sauvages sur 500 m, soit 6 par kilomètre, et 2 caniveaux bouchés.</p>", verdicts: [[0, "rejetee", "Une affirmation vague ne prouve rien : il faut observer, compter et localiser."]] },
        retenir: "Observer : grille, comptage, croquis, localisation ; 3 dépôts ÷ 0,5 km = 6 dépôts par km." },
      { t: "Traiter et représenter les résultats de l'enquête", html: "<ul><li>Une <strong>enquête</strong> consiste à interroger un échantillon d'habitants avec les mêmes questions.</li><li>On traite les réponses en <strong>pourcentages</strong> pour pouvoir les comparer.</li><li>On les représente par un <strong>diagramme en barres</strong> ou un diagramme circulaire, avec un titre et une source.</li></ul>" +
          formule("pourcentage = effectif ÷ total × 100 ; ramassage : 18 ÷ 40 × 100 = 45 % ; dépôt sauvage ou caniveau : 12 ÷ 40 × 100 = 30 % ; brûlage : 8 ÷ 40 × 100 = 20 % ; compost : 2 ÷ 40 × 100 = 5 %") +
          ex("Vérification : 45 + 30 + 20 + 5 = 100 %. La moitié des ménages (30 % + 20 % = 50 %) agresse le milieu en jetant ou en brûlant ses ordures.", "Lire les résultats") +
          astuce("Vérifie toujours que la somme de tes pourcentages fait 100 % : sinon, il y a une erreur de calcul."),
        planches: [P2("Que font les ménages de leurs ordures ?", "Résultats de l'enquête auprès de 40 ménages de Nkolbisson, traités en pourcentages.",
          svg(640, 260, "Diagramme en barres : ramassage 45 %, dépôt sauvage ou caniveau 30 %, brûlage 20 %, compost 5 %", "", "<rect width='640' height='260' fill='#FBF8F2'/>" + txt(320, 26, "Devenir des ordures de 40 ménages (en %)", { s: 14 }) +
            "<line x1='90' y1='220' x2='600' y2='220' stroke='" + NUIT + "' stroke-width='1.5'/>" + [0, 10, 20, 30, 40, 50].map(function (v) { var y = 220 - v * 3.2; return "<line x1='90' y1='" + y + "' x2='600' y2='" + y + "' stroke='#D9DEEA'/>" + txt(80, y + 4, v + " %", { s: 10, a: "end", w: 600, c: GRIS }); }).join("") +
            [["ramassage", 45, VERT], ["dépôt / caniveau", 30, ROUGE], ["brûlage", 20, TERRE], ["compost", 5, BLEU]].map(function (b, i) { var x = 120 + i * 120, hh = b[1] * 3.2; return "<rect x='" + x + "' y='" + (220 - hh) + "' width='70' height='" + hh + "' fill='" + b[2] + "'/>" + txt(x + 35, 214 - hh, b[1] + " %", { s: 12, c: b[2] }) + txt(x + 35, 238, b[0], { s: 11 }); }).join("") + txt(90, 254, "Source : enquête de la classe de 6e", { s: 9, a: "start", w: 500, c: GRIS })))],
        fil: { html: "<p>Mbarga se trompe : un texte général sur l'Afrique ne décrit pas Nkolbisson. Les chiffres de <strong>l'enquête du quartier</strong> montrent que 50 % des ménages jettent ou brûlent leurs ordures : c'est la vraie situation locale.</p>", verdicts: [[1, "rejetee", "Un texte général ne remplace pas les données recueillies dans la localité."]] },
        retenir: "Pourcentage = effectif ÷ total × 100 ; la somme fait 100 % ; diagramme avec titre et source." },
      { t: "Expliquer et proposer : le rapport", html: "<div class='methode'><b>Rédiger un court rapport</b><ol><li><strong>Introduction</strong> : le lieu, la date, la question étudiée.</li><li><strong>Constats</strong> : les agressions observées, avec les chiffres et le graphique.</li><li><strong>Causes et conséquences</strong> : pourquoi ? quels effets sur la santé et le milieu ?</li><li><strong>Propositions</strong> : des solutions précises, réalistes, avec qui doit agir.</li><li><strong>Conclusion</strong> : une phrase qui résume et engage.</li></ol></div>" +
          def("Rapport", "Texte court et organisé qui présente les résultats d'une observation ou d'une enquête et propose des solutions à un responsable.") +
          ex("Causes : bacs à ordures trop éloignés, passage irrégulier du camion. Conséquences : caniveaux bouchés, inondations, moustiques, paludisme, fumées toxiques. Propositions : deux bacs supplémentaires, une journée mensuelle de salubrité, une campagne de sensibilisation des élèves dans les familles.", "Le cœur du rapport") +
          savais("Au Cameroun, les communes sont chargées de la salubrité ; dans plusieurs villes, des associations de quartier collectent les ordures et fabriquent du compost vendu aux maraîchers."),
        planches: [P2("Les étapes d'un TD de géographie", "Du terrain au rapport, chaque étape prépare la suivante.",
          frise("Les étapes du TD", [{ a: "Observer", l: ["grille"], c: BLEU }, { a: "Enquêter", l: ["40 ménages"], c: VERT }, { a: "Calculer", l: ["en %"], c: TERRE }, { a: "Représenter", l: ["graphique"], c: "#7B3F99" }, { a: "Proposer", l: ["rapport"], c: ROUGE }], 220, "Frise des cinq étapes du TD : observer, enquêter, calculer, représenter, proposer"))],
        fil: { html: "<p>Le professeur conclut : un TD réussi suit toutes les étapes, de l'observation au rapport. La classe remet au maire un rapport chiffré, avec un graphique et trois propositions concrètes.</p>", verdicts: [[2, "validee", "Observer, enquêter, calculer, représenter et proposer : c'est la démarche du TD."]] },
        retenir: "Rapport : introduction, constats chiffrés, causes et conséquences, propositions, conclusion." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Travail dirigé (TD)", "exercice pratique où l'élève, guidé par le professeur, collecte et analyse lui-même des informations."], ["Enquête", "série de questions posées de la même façon à un échantillon de personnes."], ["Dépôt sauvage", "tas d'ordures abandonné hors des lieux prévus pour la collecte."], ["Salubrité", "état de propreté d'un lieu, favorable à la santé."]],
          cours: [["Cite les cinq étapes d'un TD de géographie.", "Observer, enquêter, calculer, représenter, proposer.", "0,2 pt × 5 = 1 pt"], ["Donne deux conséquences des caniveaux bouchés par les déchets.", "Les inondations ; la prolifération des moustiques (paludisme) ; les mauvaises odeurs et les maladies.", "0,5 pt × 2 = 1 pt"], ["Cite deux éléments obligatoires d'un graphique.", "Un titre ; une source (et une légende ou des axes gradués).", "0,5 pt × 2 = 1 pt"]],
          sf: ["Sur 50 ménages interrogés, 20 donnent leurs ordures au camion, 15 les jettent dans un caniveau, 10 les brûlent et 5 les compostent. Calcule les pourcentages et construis un diagramme en barres.", "Camion : 20 ÷ 50 × 100 = 40 % ; caniveau : 30 % ; brûlage : 20 % ; compost : 10 % (total 100 %). Diagramme : 4 barres de hauteurs 40, 30, 20 et 10 sur un axe gradué de 0 à 50 %, avec un titre et la source « enquête de la classe ».", "2 pts + 2 pts = 4 pts"],
          sit: "Dans la cour de ton établissement, les élèves jettent leurs emballages par terre ; la cour est sale après chaque récréation. Le chef d'établissement demande à ta classe un court rapport avec des propositions.",
          supports: [["Une observation", "Après trois récréations, la classe a compté en moyenne 120 emballages par terre, dont 90 près des vendeuses de beignets."], ["Une enquête", "Sur 30 élèves interrogés, 21 disent jeter leurs emballages par terre « parce qu'il n'y a pas de poubelle à côté »."]],
          consignes: [["Présente le problème posé dans la situation.", "La cour de l'établissement est salie par les emballages jetés par terre à chaque récréation : il faut comprendre pourquoi et proposer des solutions."], ["Calcule deux pourcentages utiles à partir des documents et explique la cause principale.", "Part des emballages près des vendeuses : 90 ÷ 120 × 100 = 75 %. Élèves qui disent manquer de poubelles : 21 ÷ 30 × 100 = 70 %. Cause principale : il n'y a pas de poubelles près des points de vente."], ["Rédige deux propositions précises pour le chef d'établissement.", "1) Installer deux poubelles près des vendeuses de beignets, là où se trouvent 75 % des emballages. 2) Organiser un roulement des classes pour l'entretien de la cour, avec une récompense mensuelle pour la classe la plus propre, et une campagne d'affiches réalisée par les élèves."]] }), retenir: "Savoir-être : esprit d'initiative, travail en équipe et respect des personnes interrogées." }
    ],
    denouement: { titre: "Le rapport est remis au maire", etapes: ["Observer et compter : 6 dépôts sauvages par km (indice 1).", "Enquêter et calculer : 50 % des ménages jettent ou brûlent (indice 2).", "Expliquer et proposer dans un rapport (indice 3)."],
      formules: [F("Densité des dépôts", "3 ÷ 0,5 km", "6 dépôts par km"), F("Ménages qui jettent", "12 ÷ 40 × 100", "30 %"), F("Ménages qui brûlent", "8 ÷ 40 × 100", "20 %"), F("Pratiques nuisibles", "30 % + 20 %", "50 % des ménages")],
      reponse: "<p>Pour étudier les agressions contre le milieu de sa localité, on suit la démarche du travail dirigé. On observe d'abord le terrain avec une grille : à Nkolbisson, la classe a compté 3 dépôts d'ordures sauvages sur 500 m de rue, soit 6 par kilomètre, et 2 caniveaux bouchés. On mène ensuite une enquête auprès des habitants et on traite les réponses en pourcentages : sur 40 ménages, 45 % donnent leurs ordures au camion, 30 % les jettent dans un dépôt sauvage ou un caniveau, 20 % les brûlent et 5 % les compostent ; la moitié des ménages agresse donc le milieu. On représente ces résultats par un diagramme en barres avec un titre et une source. Enfin, on rédige un rapport qui expose les constats, les causes (bacs trop éloignés, ramassage irrégulier), les conséquences (inondations, paludisme, fumées) et des propositions concrètes : bacs supplémentaires, journée de salubrité mensuelle, sensibilisation des familles.</p>",
      transfert: "<p>Mène la même enquête auprès de 10 familles de ton entourage : calcule les pourcentages et compare-les avec ceux de Nkolbisson.</p>" },
    revision: ["<strong>TD</strong> : l'élève collecte et analyse lui-même des informations.", "Observer : grille, comptage, croquis, localisation.", "Enquêter : mêmes questions à un échantillon d'habitants.", "Pourcentage = effectif ÷ total × 100 ; somme = 100 %.", "Représenter : diagramme avec titre et source.", "Rapport : constats, causes, conséquences, propositions."],
    exo: "<p>Sur 60 ménages, 21 brûlent leurs ordures. Quel pourcentage cela représente-t-il ? <em>(21 ÷ 60 × 100 = 35 %.)</em></p>",
    quiz: [q("Un TD de géographie commence par…", "l'observation du terrain", "la conclusion", "le graphique", "Collecter les informations."), q("Une grille d'observation sert à…", "noter et compter de façon organisée", "dessiner une carte du monde", "faire un calcul d'heure", "Type, lieu, nombre, gravité."), q("18 ménages sur 40 représentent…", "45 %", "18 %", "40 %", "18 ÷ 40 × 100."), q("La somme des pourcentages d'une enquête fait…", "100 %", "50 %", "40 %", "Sinon, il y a une erreur."), q("3 dépôts sur 0,5 km font…", "6 dépôts par km", "1,5 dépôt par km", "3 dépôts par km", "3 ÷ 0,5."), q("Un graphique doit avoir…", "un titre et une source", "seulement des couleurs", "aucun texte", "Pour être lu et vérifié."), q("Les caniveaux bouchés provoquent…", "des inondations", "la sécheresse", "des séismes", "L'eau ne s'écoule plus."), q("Un rapport se termine par…", "des propositions et une conclusion", "une liste de prénoms", "un QCM", "Il s'adresse à un responsable."), q("Avant d'interroger un habitant, il faut…", "se présenter et expliquer le but", "le photographier", "lui demander de l'argent", "Respect des personnes."), q("La salubrité d'une ville relève surtout…", "de la commune", "de l'école seule", "des touristes", "Avec l'aide des habitants.")],
    apc: apc("Une classe doit présenter au maire un rapport sur les problèmes d'environnement de son quartier.", "Observer, enquêter, calculer des pourcentages, représenter les résultats et proposer des solutions dans un rapport.")
  });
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
  VRT_L("6e-geo-tp-gestion-dechets", {
    c: "6e", m: "geo", cle: "TP 5 : La gestion des déchets", titre: "TP 5 : la gestion des déchets, trier, composter, réduire", duree: 40,
    accroche: "À Ngaoundéré, la famille de Hadja jette chaque jour un grand seau d'ordures. Sa mère dit qu'« il n'y a rien à faire, les ordures sont les ordures ». Hadja veut lui prouver que deux tiers de ce seau peuvent devenir de l'engrais pour le jardin.",
    intro: "Le seau d'ordures d'une famille de Ngaoundéré te sert de fil rouge : à chaque partie, un indice t'aide à trancher entre trois manières de traiter les déchets.",
    objectifs: ["définir un déchet et classer les déchets ménagers", "calculer la composition des déchets d'une famille", "expliquer le tri, le compostage et le recyclage", "proposer un plan de gestion des déchets à la maison et à l'école"],
    enquete: {
      titre: "Le seau de la famille de Hadja",
      svg: svg(640, 220, "Cour d'une maison de Ngaoundéré avec un seau d'ordures, trois bacs de couleur et un petit jardin", lin("gdC", ["#E8F1E2", "#F3E9D6"], true),
        "<rect width='640' height='220' fill='url(#gdC)'/><rect y='150' width='640' height='70' fill='#C99A63'/><rect x='30' y='80' width='160' height='70' fill='#E8DFC9'/><path d='M20 84l90 -36l90 36Z' fill='#6B4423'/>" +
        "<path d='M240 122 h50 l-6 40 h-38Z' fill='#9AA3AF'/><circle cx='256' cy='118' r='8' fill='#8BC34A'/><circle cx='272' cy='116' r='7' fill='#FF9800'/><rect x='262' y='108' width='10' height='8' fill='#fff'/>" +
        "<rect x='420' y='120' width='40' height='44' fill='" + VERT + "'/><rect x='470' y='120' width='40' height='44' fill='" + BLEU + "'/><rect x='520' y='120' width='40' height='44' fill='#F7C948'/>" +
        [580, 600, 620].map(function (x) { return "<path d='M" + x + " 160 q4 -18 0 -26 q-4 8 0 26Z' fill='#5A9A3A'/>"; }).join("") +
        perso(330, 98, "#5A3A1E", "#7B3F99", "#2E3445") + bulle(200, 16, 330, "Deux tiers peuvent devenir de l'engrais !", "#F7C948")),
      legende: "Dans la cour de sa maison à Ngaoundéré, Hadja compare le seau d'ordures de la famille et trois bacs de tri.",
      contexte: "<p>La mère de Hadja pense que « les ordures sont les ordures : on les jette ou on les brûle, il n'y a rien d'autre à faire ». Son frère croit que « brûler les ordures est la meilleure solution : elles disparaissent ». Hadja, en 6e, propose de peser et de trier les déchets pendant une semaine avant de décider.</p>",
      documents: [{ t: "La pesée de la semaine", html: "<p>La famille produit en moyenne 3 kg de déchets par jour : 2 kg de restes de cuisine et d'épluchures, 0,3 kg de papiers et cartons, 0,4 kg de plastiques, 0,3 kg de verre, de métal et d'autres déchets.</p>" },
        { t: "Le compost", html: "<p>Les restes organiques mis en tas et retournés régulièrement se transforment en deux à trois mois en compost, un engrais naturel ; ils perdent environ la moitié de leur poids.</p>" }],
      question: "Comment réduire et mieux gérer les déchets d'une famille ?",
      tache: "Classe les déchets de la famille, calcule leur composition en pourcentages, explique le tri, le compost et les dangers du brûlage, puis propose un plan de gestion.",
      hypotheses: ["Il n'y a rien à faire : on jette les ordures, c'est tout.", "Brûler les ordures est la meilleure solution, car elles disparaissent.", "En triant, on peut composter les déchets organiques (deux tiers du seau), recycler une partie du reste et réduire beaucoup ce qui part à la décharge."]
    },
    parties: [
      { t: "Classer les déchets et calculer leur composition", html: def("Déchet", "Tout objet ou reste dont on veut se débarrasser après usage. Un déchet biodégradable (épluchures, papier) se décompose naturellement ; un déchet non biodégradable (plastique, verre, métal) reste des dizaines, voire des centaines d'années dans la nature.") +
          "<ul><li><strong>Déchets organiques</strong> : restes de repas, épluchures, feuilles.</li><li><strong>Papiers et cartons</strong>.</li><li><strong>Plastiques</strong> : sachets, bouteilles, emballages.</li><li><strong>Verre, métal</strong> et <strong>déchets dangereux</strong> (piles, produits chimiques, médicaments).</li></ul>" +
          formule("part organique = 2 ÷ 3 × 100 ≈ 67 % ; plastiques = 0,4 ÷ 3 × 100 ≈ 13 % ; papiers = 0,3 ÷ 3 × 100 = 10 % ; verre, métal, autres = 10 %") +
          ex("Les deux tiers (environ 67 %) du seau de la famille sont des déchets organiques : ils peuvent être compostés au lieu d'être jetés.", "La composition du seau") +
          savais("Un sachet plastique met plusieurs centaines d'années à se dégrader ; c'est pourquoi le Cameroun a interdit en 2014 les emballages plastiques non biodégradables de faible épaisseur."),
        planches: [P2("La composition du seau d'ordures", "Plus des deux tiers des déchets de la famille sont organiques et peuvent être compostés.",
          colonnes("Composition des 3 kg de déchets quotidiens", [{ t: "Organiques", c: VERT, l: ["2 kg", "≈ 67 %", "→ compost"] }, { t: "Plastiques", c: "#B8860B", l: ["0,4 kg", "≈ 13 %", "→ réduire, recycler"] }, { t: "Papiers, cartons", c: BLEU, l: ["0,3 kg", "10 %", "→ recycler"] }, { t: "Verre, métal, autres", c: GRIS, l: ["0,3 kg", "10 %", "→ réutiliser, collecter"] }], 210, "Composition des déchets quotidiens de la famille"))],
        fil: { html: "<p>La mère de Hadja se trompe : les ordures ne se valent pas toutes. La pesée montre que <strong>67 %</strong> du seau est organique et peut devenir du compost ; une autre partie peut être recyclée.</p>", verdicts: [[0, "rejetee", "Trier permet de composter 67 % du seau et de recycler une partie du reste."]] },
        retenir: "Déchets : organiques, papiers, plastiques, verre, métal, dangereux ; part organique = 2 ÷ 3 ≈ 67 %." },
      { t: "Trier, composter, recycler : la chaîne de gestion", html: "<div class='methode'><b>Organiser le tri à la maison</b><ol><li>Prévois trois contenants : <strong>vert</strong> pour l'organique, <strong>bleu</strong> pour papiers et cartons, <strong>jaune</strong> pour plastiques et métaux.</li><li>Mets les restes organiques dans un <strong>tas de compost</strong> au fond de la cour ; retourne-le chaque semaine et garde-le humide.</li><li>Réutilise les bouteilles et les sacs ; confie papiers, plastiques et métaux aux récupérateurs ou aux points de collecte.</li><li>Garde à part les piles et les médicaments périmés : ils sont dangereux.</li></ol></div>" +
          def("Compostage", "Transformation naturelle des déchets organiques en compost, un engrais riche, grâce à l'action des micro-organismes et des vers de terre.") +
          formule("organique par an = 2 kg × 365 = 730 kg ; compost obtenu ≈ 730 ÷ 2 ≈ 365 kg") +
          ex("Avec 365 kg de compost par an, Hadja peut fertiliser le petit jardin de légumes de la famille sans acheter d'engrais chimique.", "Du seau au jardin") +
          astuce("Couleurs du tri : vert comme les feuilles (organique), bleu comme le papier d'écolier, jaune pour les emballages."),
        planches: [{ type: "3d", titre: "Les bacs de tri et le compost", legende: "Tourne la scène : trois bacs de couleur reçoivent les déchets triés (vert : organiques ; bleu : papiers et cartons ; jaune : plastiques et métaux). À droite, le tas de compost, où les épluchures se transforment en engrais en quelques mois.", modele: { h: 320, rx: -18, ry: 22, echelle: 0.9, alt: "Trois bacs verts, bleus et jaunes sur un sol gris, et un tas brun de compost avec des épluchures", objets: tri3D(), etiquettes: [{ p: [-150, 72, -30], t: "bac vert : organique", cote: "g" }, { p: [-60, 72, -30], t: "bac bleu : papiers", cote: "g" }, { p: [30, 72, -30], t: "bac jaune : plastiques, métaux", cote: "d" }, { p: [146, 56, -2], t: "tas de compost", cote: "d" }] } }],
        fil: { html: "<p>Avec le tri, la famille ne jette plus tout ensemble : l'organique va au <strong>compost</strong> (365 kg d'engrais par an), les papiers et les plastiques vont au recyclage.</p>", verdicts: [] },
        retenir: "Tri en trois bacs ; compost : 730 kg d'organique par an → environ 365 kg d'engrais ; piles et médicaments à part." },
      { t: "Ne pas brûler : réduire ce qui reste", html: "<ul><li><strong>Brûler</strong> les ordures ne les fait pas disparaître : elles se transforment en <strong>fumées toxiques</strong> (surtout les plastiques), dangereuses pour les poumons, et en cendres polluantes.</li><li>Les dépôts sauvages attirent les rats, les mouches et les moustiques : paludisme, choléra, typhoïde.</li><li>La meilleure solution reste de <strong>réduire</strong> les déchets à la source : acheter en vrac, refuser les sachets inutiles, réparer.</li></ul>" +
          formule("reste à la décharge = 3 kg − 2 kg (compost) − 0,3 kg (papiers recyclés) = 0,7 kg par jour ; baisse = (3 − 0,7) ÷ 3 × 100 ≈ 77 %") +
          ex("Grâce au tri et au compost, la famille de Hadja ne jette plus que 0,7 kg par jour au lieu de 3 kg : ses ordures à la décharge baissent d'environ 77 %.", "Le résultat du plan de Hadja") +
          attention("Ne brûle jamais de plastique, de pneus ou de piles : leurs fumées contiennent des substances qui provoquent des maladies respiratoires et des cancers."),
        planches: [P2("De 3 kg à 0,7 kg par jour", "En triant, en compostant et en recyclant, la famille réduit d'environ 77 % les déchets envoyés à la décharge.",
          colonnes("Avant et après le plan de Hadja", [{ t: "Avant", c: ROUGE, l: ["3 kg par jour", "tout jeté ou brûlé", "fumées, rats"] }, { t: "Après", c: VERT, l: ["0,7 kg à la décharge", "2 kg compostés", "0,3 kg recyclés"] }, { t: "Bilan", c: BLEU, l: ["≈ − 77 %", "365 kg d'engrais", "par an"] }], 200, "Avant et après le plan de gestion des déchets"))],
        fil: { html: "<p>Le frère de Hadja se trompe : brûler les ordures les transforme en <strong>fumées toxiques</strong>. Hadja conclut : trier, composter, recycler et réduire fait baisser de 77 % les déchets jetés, sans rien brûler.</p>", verdicts: [[1, "rejetee", "Brûler crée des fumées toxiques ; les déchets ne disparaissent pas."], [2, "validee", "Trier, composter, recycler : 3 kg → 0,7 kg par jour, soit − 77 %."]] },
        retenir: "Ne pas brûler (fumées toxiques) ; réduire à la source ; 3 kg → 0,7 kg par jour = − 77 %." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Déchet", "objet ou reste dont on se débarrasse après usage."], ["Biodégradable", "qui se décompose naturellement grâce aux micro-organismes."], ["Compost", "engrais naturel obtenu par la décomposition des déchets organiques."], ["Recyclage", "transformation d'un déchet en matière première pour fabriquer un nouvel objet."]],
          cours: [["Cite deux déchets non biodégradables.", "Le sachet ou la bouteille en plastique ; la canette en métal ; le verre.", "0,5 pt × 2 = 1 pt"], ["Donne deux dangers du brûlage des ordures.", "Les fumées toxiques (maladies respiratoires) ; les cendres polluantes ; les risques d'incendie.", "0,5 pt × 2 = 1 pt"], ["Associe chaque bac à ses déchets : vert, bleu, jaune.", "Vert : déchets organiques ; bleu : papiers et cartons ; jaune : plastiques et métaux.", "1 pt"]],
          sf: ["Une famille produit 3 kg de déchets par jour, dont 2 kg organiques et 0,3 kg de papiers. Calcule la part organique en pourcentage, puis la masse jetée chaque jour si elle composte l'organique et recycle les papiers.", "Part organique : 2 ÷ 3 × 100 ≈ 67 %. Masse jetée : 3 − 2 − 0,3 = 0,7 kg par jour, soit une baisse d'environ 77 %.", "2 pts + 2 pts = 4 pts"],
          sit: "Le chef de ton établissement veut installer un coin compost et des bacs de tri, mais certains enseignants pensent que « cela ne sert à rien ». Il te demande de l'aider à les convaincre.",
          supports: [["Les déchets de l'école", "L'établissement compte 600 élèves, qui produisent en moyenne 0,1 kg de déchets chacun par jour, dont 60 % de déchets organiques."], ["Le compost", "« En deux à trois mois, les restes organiques mis en tas et retournés deviennent un engrais naturel ; ils perdent environ la moitié de leur poids. »"]],
          consignes: [["Présente le problème posé dans la situation.", "L'école produit beaucoup de déchets non triés ; le chef d'établissement veut installer un coin compost et des bacs de tri, mais doit convaincre des enseignants sceptiques."], ["Calcule la masse de déchets de l'école, la masse compostable par jour et le compost obtenu en une semaine de 5 jours.", "600 × 0,1 = 60 kg par jour ; 60 × 60 % = 36 kg compostables par jour ; 36 × 5 = 180 kg par semaine, soit environ 180 ÷ 2 = 90 kg de compost par semaine."], ["Rédige un court argumentaire (4 à 5 lignes) pour convaincre les enseignants.", "Chers collègues, notre école produit 60 kg de déchets par jour, dont 36 kg de restes organiques que nous jetons ou brûlons. En les compostant, nous obtiendrions environ 90 kg d'engrais par semaine pour le jardin scolaire, sans fumées toxiques ni dépôts sales. Les bacs de tri éduquent aussi les élèves aux bons gestes, qu'ils rapporteront dans leurs familles."]] }), retenir: "Savoir-être : sens des responsabilités et esprit d'économie." }
    ],
    denouement: { titre: "Le seau de Hadja a fondu", etapes: ["Trier : 67 % du seau est organique (indice 1).", "Composter : 730 kg par an → 365 kg d'engrais (indice 2).", "Ne pas brûler, réduire : 3 kg → 0,7 kg par jour, − 77 % (indice 3)."],
      formules: [F("Part organique", "2 ÷ 3 × 100", "≈ 67 %"), F("Organique par an", "2 kg × 365", "730 kg"), F("Compost obtenu", "730 ÷ 2", "≈ 365 kg"), F("Baisse des déchets jetés", "(3 − 0,7) ÷ 3 × 100", "≈ 77 %")],
      reponse: "<p>Un déchet est un objet ou un reste dont on se débarrasse ; certains sont biodégradables (restes de cuisine, papier), d'autres non (plastique, verre, métal), et d'autres dangereux (piles, médicaments). La pesée de la famille de Hadja montre que sur 3 kg de déchets par jour, 2 kg, soit environ 67 %, sont organiques. En triant ses déchets dans trois bacs, la famille peut composter ces restes : 2 × 365 = 730 kg par an, qui donnent environ 365 kg de compost pour le jardin, et confier papiers et plastiques au recyclage. Brûler les ordures n'est pas une solution, car les fumées, surtout celles des plastiques, sont toxiques. Avec le tri, le compost et le recyclage, la famille ne jette plus que 0,7 kg par jour : ses déchets à la décharge baissent d'environ 77 %.</p>",
      transfert: "<p>Pèse ou estime pendant trois jours les déchets de ta famille, classe-les en quatre catégories, calcule leur part en pourcentages et propose un plan de tri.</p>" },
    revision: ["<strong>Déchet</strong> : ce dont on se débarrasse après usage.", "Biodégradables (organique, papier) et non biodégradables (plastique, verre, métal).", "Tri en trois bacs : vert (organique), bleu (papier), jaune (plastique, métal).", "Compost : engrais naturel à partir des restes organiques.", "Ne pas brûler : fumées toxiques ; dépôts sauvages : maladies.", "Famille de Hadja : 67 % d'organique ; 3 kg → 0,7 kg par jour (− 77 %)."],
    exo: "<p>Un quartier produit 5 000 kg de déchets par jour, dont 65 % d'organique. Combien de kilogrammes pourrait-il composter chaque jour ? <em>(5 000 × 0,65 = 3 250 kg.)</em></p>",
    quiz: [q("Un déchet biodégradable est…", "une épluchure de banane", "une bouteille en plastique", "une canette", "Il se décompose naturellement."), q("Le compost est…", "un engrais naturel", "un plastique", "un produit toxique", "Fait de restes organiques."), q("2 kg sur 3 kg représentent environ…", "67 %", "23 %", "50 %", "2 ÷ 3 × 100."), q("Le bac vert reçoit…", "les déchets organiques", "les piles", "le verre", "Comme les feuilles."), q("Brûler le plastique produit…", "des fumées toxiques", "de l'engrais", "de l'eau propre", "Danger pour les poumons."), q("Les piles usagées sont…", "des déchets dangereux", "du compost", "des déchets organiques", "À collecter à part."), q("2 kg × 365 = …", "730 kg", "365 kg", "73 kg", "Organique par an."), q("Réduire les déchets, c'est…", "en produire moins à la source", "les brûler", "les cacher", "Ex. refuser les sachets inutiles."), q("Les dépôts sauvages attirent…", "rats, mouches et moustiques", "des touristes", "des poissons", "Risques de maladies."), q("De 3 kg à 0,7 kg, la baisse est d'environ…", "77 %", "23 %", "30 %", "(3 − 0,7) ÷ 3 × 100.")],
    apc: apc("Une famille jette ou brûle tous ses déchets sans les trier.", "Classer les déchets, calculer leur composition, expliquer le tri et le compostage et proposer un plan de gestion chiffré.")
  });
  VRT_A("6e-geo-tp-gestion-dechets", 2, "Dans quel bac ?", function (el) {
    exercice(el, [["Des épluchures de plantain vont dans le bac ___.", ["vert", "bleu", "jaune"], "Organique : compost."], ["Un vieux cahier va dans le bac ___.", ["bleu", "vert", "jaune"], "Papier et carton."], ["Une bouteille d'eau en plastique va dans le bac ___.", ["jaune", "vert", "bleu"], "Plastiques et métaux."], ["Une pile usagée va ___.", ["dans une collecte spéciale", "dans le compost", "dans le feu"], "Déchet dangereux."], ["1,5 kg sur 2 kg = ___.", ["75 %", "15 %", "50 %"], "1,5 ÷ 2 × 100."], ["4 kg × 365 ÷ 2 = ___ de compost.", ["730 kg", "1 460 kg", "365 kg"], "Le compost perd la moitié du poids."]], "Déchet suivant", "Déchet");
  });
})();
