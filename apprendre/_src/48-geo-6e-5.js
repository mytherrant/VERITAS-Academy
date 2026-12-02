/* Leçons GRATUITES — Géographie de 6e, lot 5 (02/12/2026) : rangs 13 (l'atmosphère), 14 (la circulation
   atmosphérique), 15 (les perturbations atmosphériques). Même gabarit que les lots 1 à 4, évaluation au format APC. */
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

  function chaine(a, b, n, coul, r) {
    var o = [], k;
    for (k = 0; k <= n; k++) o.push({ f: "sphere", c: [Math.round(a[0] + (b[0] - a[0]) * k / n), Math.round(a[1] + (b[1] - a[1]) * k / n), Math.round(a[2] + (b[2] - a[2]) * k / n)], r: k === n ? (r || 4) * 1.8 : (r || 4), coul: coul });
    return o;
  }

  /* ═══════════════ RANG 13 : L'ATMOSPHÈRE ═══════════════ */
  function couches3D() {
    var o = [{ f: "boite", c: [0, -100, 0], d: [420, 8, 200], coul: "#7FA347", dessus: "#8DB255" }];
    o.push({ f: "sphere", c: [-120, -96, 0], r: [70, 50, 50], coul: "#8D6E63" });
    o.push({ f: "boite", c: [0, -60, 0], d: [420, 72, 200], coul: "#9FC5E8", op: 0.28, div: false });
    o.push({ f: "boite", c: [0, 10, 0], d: [420, 68, 200], coul: "#B39DDB", op: 0.22, div: false });
    o.push({ f: "boite", c: [0, 14, 0], d: [420, 6, 200], coul: "#FF8A65", op: 0.55, div: false });
    o.push({ f: "boite", c: [0, 74, 0], d: [420, 60, 200], coul: "#90A4AE", op: 0.18, div: false });
    [[60, -50, -40], [80, -44, -30], [100, -50, -36]].forEach(function (p) { o.push({ f: "sphere", c: p, r: 16, coul: "#FFFFFF" }); });
    o.push({ f: "boite", c: [-10, -28, -60], d: [50, 6, 10], coul: "#ECEFF1" });
    o.push({ f: "boite", c: [-10, -28, -60], d: [12, 4, 44], coul: "#CFD8DC" });
    return o;
  }
  VRT_L("6e-geo-atmosphere", {
    c: "6e", m: "geo", cle: "L’atmosphère", titre: "L'atmosphère : composition, couches et rôle protecteur", duree: 35,
    accroche: "Dans l'avion qui la conduit de Douala à Paris, Grâce lit sur l'écran : « Altitude 11 000 m, température extérieure − 36 °C ». Au sol, il faisait 30 °C. Comment peut-il faire si froid sous le Soleil ?",
    intro: "Le vol de Grâce te sert de fil rouge : à chaque partie, un indice t'aide à trancher entre trois idées sur l'atmosphère.",
    objectifs: ["définir l'atmosphère et donner sa composition", "nommer et décrire les couches de l'atmosphère", "expliquer la baisse de la température avec l'altitude", "montrer le rôle protecteur de l'atmosphère et la nécessité de la préserver"],
    enquete: {
      titre: "Le froid au-dessus des nuages",
      svg: svg(640, 220, "Hublot d'avion au-dessus des nuages avec un écran affichant l'altitude et la température extérieure", lin("gatC", ["#5B9BD5", "#CFE6F5"], true),
        "<rect width='640' height='220' fill='url(#gatC)'/><circle cx='560' cy='44' r='24' fill='#F7C948'/>" + [[90, 170, 40], [150, 160, 34], [210, 172, 38], [400, 176, 36], [470, 166, 30]].map(function (c) { return "<circle cx='" + c[0] + "' cy='" + c[1] + "' r='" + c[2] + "' fill='#fff'/>"; }).join("") +
        "<rect x='250' y='30' width='160' height='84' rx='10' fill='#2E3445'/>" + txt(330, 60, "Altitude 11 000 m", { s: 12, c: "#9FC5E8" }) + txt(330, 86, "Extérieur : − 36 °C", { s: 12, c: "#F7C948" }) + txt(330, 106, "Sol (Douala) : 30 °C", { s: 10, c: "#fff", w: 500 }) +
        bulle(30, 30, 200, "Si froid sous le Soleil ?", "#F7C948")),
      legende: "À 11 000 m d'altitude, l'écran de l'avion affiche une température extérieure de − 36 °C.",
      contexte: "<p>Grâce pense que « plus on monte, plus on se rapproche du Soleil, donc plus il devrait faire chaud ». Son voisin croit que « l'air est le même partout autour de la Terre, jusqu'aux étoiles ». Grâce décide de vérifier dans son cours de géographie.</p>",
      documents: [{ t: "La composition de l'air", html: "<p>L'air sec est composé d'environ 78 % d'azote, 21 % d'oxygène et 1 % d'autres gaz, dont le gaz carbonique (environ 0,04 %) et la vapeur d'eau en quantité variable.</p>" },
        { t: "La température en altitude", html: "<p>Dans la couche la plus basse de l'atmosphère, la température baisse en moyenne d'environ 6 °C chaque fois que l'on monte de 1 000 m (0,6 °C tous les 100 m).</p>" }],
      question: "Qu'est-ce que l'atmosphère, comment est-elle organisée et pourquoi fait-il froid en altitude ?",
      tache: "Définis l'atmosphère, donne sa composition, décris ses couches, calcule la température à l'altitude de l'avion et explique pourquoi il faut protéger l'atmosphère.",
      hypotheses: ["Plus on monte, plus on se rapproche du Soleil, donc plus il fait chaud.", "L'air est le même partout, jusqu'aux étoiles.", "L'atmosphère est une enveloppe de gaz formée de couches ; dans la plus basse, la troposphère, la température baisse d'environ 6 °C par kilomètre."]
    },
    parties: [
      { t: "Une enveloppe de gaz autour de la Terre", html: def("Atmosphère", "Enveloppe de gaz qui entoure la Terre, retenue par la pesanteur. Elle est épaisse de plusieurs centaines de kilomètres, mais la moitié de sa masse se trouve dans les 5 premiers kilomètres.") +
          "<ul><li><strong>Composition</strong> : environ 78 % d'azote, 21 % d'oxygène, 1 % d'autres gaz (argon, gaz carbonique, vapeur d'eau…).</li><li>L'air devient de plus en plus <strong>rare</strong> (moins dense) quand on monte : en haute montagne, on s'essouffle vite.</li><li>L'air exerce une <strong>pression</strong> : environ 1 013 hectopascals (hPa) au niveau de la mer, mesurée avec un <strong>baromètre</strong>.</li></ul>" +
          formule("dans 1 000 litres d'air : azote ≈ 1 000 × 78 % = 780 L ; oxygène ≈ 1 000 × 21 % = 210 L ; autres gaz ≈ 10 L") +
          ex("Un élève respire environ 10 000 litres d'air par jour : il y puise environ 10 000 × 21 % = 2 100 litres d'oxygène.", "L'oxygène que nous respirons") +
          savais("Pendant la Course de l'espoir, au mont Cameroun, les coureurs montent jusqu'à 4 040 m : l'air y est plus rare et ils s'essoufflent beaucoup plus vite qu'à Buea."),
        planches: [P2("La composition de l'air", "L'air sec est surtout de l'azote ; l'oxygène, indispensable à la vie, en représente environ un cinquième.",
          colonnes("Composition de l'air sec", [{ t: "Azote", c: BLEU, l: ["≈ 78 %", "780 L sur 1 000 L"] }, { t: "Oxygène", c: VERT, l: ["≈ 21 %", "210 L sur 1 000 L", "nécessaire à la vie"] }, { t: "Autres gaz", c: TERRE, l: ["≈ 1 %", "argon, CO₂ (0,04 %)", "vapeur d'eau"] }], 200, "Composition de l'air sec"))],
        fil: { html: "<p>Le voisin de Grâce se trompe : l'air n'est pas le même partout. Il devient de plus en plus <strong>rare</strong> en altitude et finit par disparaître dans l'espace, où il n'y a presque plus de gaz.</p>", verdicts: [[1, "rejetee", "L'air se raréfie en altitude ; l'atmosphère a une limite."]] },
        retenir: "Atmosphère : enveloppe de gaz ; 78 % d'azote, 21 % d'oxygène, 1 % d'autres gaz ; pression ≈ 1 013 hPa au niveau de la mer." },
      { t: "Les couches de l'atmosphère", html: "<ul><li><strong>La troposphère</strong> (du sol à environ 16 km à l'équateur, 8 km aux pôles) : c'est là que se forment les nuages, la pluie, les vents ; la température y <strong>baisse</strong> avec l'altitude.</li><li><strong>La stratosphère</strong> (jusqu'à environ 50 km) : elle contient la <strong>couche d'ozone</strong>, qui filtre les rayons ultraviolets dangereux du Soleil.</li><li><strong>La mésosphère</strong> (jusqu'à environ 85 km), où brûlent les étoiles filantes.</li><li><strong>La thermosphère</strong>, au-delà, où l'air est extrêmement rare.</li></ul>" +
          def("Troposphère", "Couche la plus basse de l'atmosphère, où vivent les hommes et où se produisent presque tous les phénomènes météorologiques. La température y baisse d'environ 6 °C par kilomètre.") +
          formule("température en altitude ≈ température au sol − 6 °C × altitude (en km)") +
          ex("Au-dessus de Douala, l'avion vole à 11 km : 30 − 6 × 11 = 30 − 66 = − 36 °C. C'est bien la température affichée sur l'écran.", "Le froid à 11 000 m") +
          attention("La chaleur vient surtout du sol chauffé par le Soleil, qui réchauffe l'air par en dessous : plus on s'éloigne du sol, plus l'air est froid. Monter de quelques kilomètres ne rapproche presque pas du Soleil, qui est à 150 millions de km."),
        planches: [{ type: "3d", titre: "Les couches de l'atmosphère", legende: "Tourne la scène : au-dessus du sol et d'une montagne, la troposphère (bleu clair) contient les nuages et l'avion ; plus haut, la stratosphère (violet) abrite la couche d'ozone (bande orangée) ; au sommet, les couches supérieures, où l'air devient très rare. Les épaisseurs ne sont pas à l'échelle.", modele: { h: 340, rx: -14, ry: 24, echelle: 0.85, alt: "Empilement de couches transparentes bleue, violette et grise au-dessus d'un sol vert avec une montagne, des nuages et un avion", objets: couches3D(), etiquettes: [{ p: [180, -60, -100], t: "troposphère (nuages, avion)", cote: "d" }, { p: [180, 14, -100], t: "couche d'ozone", cote: "d" }, { p: [-180, 30, -100], t: "stratosphère", cote: "g" }, { p: [-180, 80, -100], t: "couches supérieures", cote: "g" }] } }],
        fil: { html: "<p>Grâce se trompait : en montant de 11 km, on ne se rapproche presque pas du Soleil. Dans la <strong>troposphère</strong>, la température baisse d'environ 6 °C par kilomètre : 30 − 66 = − 36 °C.</p>", verdicts: [[0, "rejetee", "Monter de 11 km ne rapproche pas du Soleil ; l'air se refroidit loin du sol."]] },
        retenir: "Troposphère (météo, − 6 °C/km), stratosphère (couche d'ozone), mésosphère, thermosphère ; à 11 km : 30 − 66 = − 36 °C." },
      { t: "Une enveloppe protectrice à préserver", html: "<ul><li>L'atmosphère nous fournit l'<strong>oxygène</strong> que nous respirons.</li><li>Elle agit comme une <strong>couverture</strong> : grâce à l'effet de serre naturel, la température moyenne de la Terre est d'environ 15 °C au lieu de − 18 °C.</li><li>La <strong>couche d'ozone</strong> filtre les ultraviolets ; l'atmosphère brûle aussi la plupart des météorites.</li><li>Les activités humaines la <strong>polluent</strong> : fumées des usines et des voitures, feux de brousse, ordures brûlées, gaz qui renforcent l'effet de serre.</li></ul>" +
          def("Effet de serre", "Phénomène naturel par lequel certains gaz de l'atmosphère (vapeur d'eau, gaz carbonique) retiennent une partie de la chaleur de la Terre. Renforcé par les activités humaines, il réchauffe la planète.") +
          formule("écart dû à l'effet de serre naturel = 15 − (− 18) = 33 °C") +
          ex("Sans effet de serre, la Terre aurait une température moyenne d'environ − 18 °C : 33 °C de moins, et presque pas de vie possible.", "Une couverture indispensable") +
          astuce("Pour retenir l'ordre des couches : « Trop Stressé, Mets ton Thé » (troposphère, stratosphère, mésosphère, thermosphère)."),
        planches: [P2("Les rôles de l'atmosphère", "Sans atmosphère, pas de vie : elle nous fait respirer, nous protège et garde la chaleur.",
          colonnes("Les rôles de l'atmosphère", [{ t: "Respirer", c: VERT, l: ["oxygène 21 %", "pour les êtres vivants"] }, { t: "Protéger", c: "#7B3F99", l: ["couche d'ozone", "contre les UV", "météorites brûlées"] }, { t: "Réchauffer", c: TERRE, l: ["effet de serre naturel", "15 °C au lieu de − 18 °C"] }, { t: "Menaces", c: ROUGE, l: ["fumées, feux", "gaz à effet de serre"] }], 210, "Les rôles de l'atmosphère"))],
        fil: { html: "<p>Grâce conclut : l'atmosphère est une <strong>enveloppe de gaz en couches</strong>, indispensable à la vie. Dans la troposphère, il fait de plus en plus froid quand on monte : à 11 km, environ − 36 °C.</p>", verdicts: [[2, "validee", "Une enveloppe de gaz en couches ; dans la troposphère, − 6 °C par kilomètre."]] },
        retenir: "Rôles : oxygène, protection (ozone), chaleur (effet de serre) ; à protéger contre les fumées et les gaz à effet de serre." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Atmosphère", "enveloppe de gaz qui entoure la Terre, retenue par la pesanteur."], ["Troposphère", "couche la plus basse de l'atmosphère, où se produisent les phénomènes météorologiques."], ["Couche d'ozone", "partie de la stratosphère qui filtre les rayons ultraviolets du Soleil."], ["Effet de serre", "phénomène par lequel certains gaz retiennent une partie de la chaleur de la Terre."]],
          cours: [["Donne la composition de l'air sec.", "Environ 78 % d'azote, 21 % d'oxygène et 1 % d'autres gaz.", "0,5 pt × 2 = 1 pt"], ["Cite les couches de l'atmosphère du bas vers le haut.", "Troposphère, stratosphère, mésosphère, thermosphère.", "0,25 pt × 4 = 1 pt"], ["Cite deux rôles de l'atmosphère.", "Fournir l'oxygène ; filtrer les ultraviolets (couche d'ozone) ; garder la chaleur (effet de serre naturel) ; brûler les météorites.", "0,5 pt × 2 = 1 pt"]],
          sf: ["À Buea (altitude ≈ 900 m), il fait 24 °C. Calcule la température approximative au sommet du mont Cameroun (4 040 m), avec une baisse de 0,6 °C tous les 100 m. Calcule ensuite le volume d'oxygène dans 500 L d'air.", "Dénivelé : 4 040 − 900 = 3 140 m ; baisse : 31,4 × 0,6 ≈ 19 °C ; température ≈ 24 − 19 = 5 °C. Oxygène : 500 × 21 % = 105 L.", "2 pts + 2 pts = 4 pts"],
          sit: "Dans ton quartier, chaque soir, des familles brûlent leurs ordures et des pneus ; une fumée noire couvre les maisons et plusieurs enfants toussent. Le club environnement de ton école prépare une campagne de sensibilisation.",
          supports: [["Les fumées", "« Les fumées des pneus et des plastiques brûlés contiennent des particules et des gaz toxiques qui irritent les poumons et polluent l'air que tout le quartier respire. »"], ["Un rôle de l'atmosphère", "L'atmosphère fournit l'oxygène nécessaire à la vie ; elle est commune à tous les habitants de la Terre."]],
          consignes: [["Présente le problème posé dans la situation.", "Les familles brûlent ordures et pneus ; les fumées polluent l'air du quartier et rendent les enfants malades."], ["Explique, à l'aide des documents, pourquoi la pollution de l'air concerne tout le monde.", "L'air est un bien commun : il fournit à tous l'oxygène nécessaire à la vie. Les fumées toxiques se répandent dans l'air que tout le quartier respire et provoquent toux et maladies respiratoires ; elles renforcent aussi l'effet de serre."], ["Rédige le message de la campagne (4 à 5 lignes) avec deux solutions.", "Habitants du quartier, l'air que nous respirons est notre bien commun ! Les fumées des pneus et des ordures brûlées empoisonnent nos enfants. Ne brûlons plus : déposons nos ordures au bac de collecte, compostons les restes de cuisine et confions les pneus usés aux récupérateurs. Respirons mieux, ensemble !"]] }), retenir: "Savoir-être : respect du bien commun et souci de la santé de tous." }
    ],
    denouement: { titre: "Le mystère du froid résolu", etapes: ["L'atmosphère est une enveloppe de gaz qui se raréfie en altitude (indice 1).", "Dans la troposphère, la température baisse d'environ 6 °C par km (indice 2).", "L'atmosphère protège la vie et doit être préservée (indice 3)."],
      formules: [F("Oxygène dans 1 000 L d'air", "1 000 × 21 %", "210 L"), F("Température à 11 km", "30 − 6 × 11", "− 36 °C"), F("Effet de serre naturel", "15 − (− 18)", "33 °C")],
      reponse: "<p>L'atmosphère est l'enveloppe de gaz qui entoure la Terre. L'air sec contient environ 78 % d'azote, 21 % d'oxygène et 1 % d'autres gaz ; il devient de plus en plus rare avec l'altitude. L'atmosphère est formée de couches : la troposphère, où se forment les nuages et la pluie, puis la stratosphère, qui abrite la couche d'ozone, la mésosphère et la thermosphère. Dans la troposphère, la température baisse d'environ 6 °C par kilomètre, car l'air est chauffé par le sol et non directement par le Soleil : à 11 km d'altitude, au-dessus de Douala où il fait 30 °C, il fait environ 30 − 66 = − 36 °C. L'atmosphère nous fait respirer, nous protège des ultraviolets et garde la chaleur grâce à l'effet de serre naturel : il faut la protéger des fumées et des gaz polluants.</p>",
      transfert: "<p>Ta localité est à quelle altitude ? Calcule la différence de température moyenne avec Douala (≈ 27 °C au niveau de la mer).</p>" },
    revision: ["<strong>Atmosphère</strong> : enveloppe de gaz autour de la Terre.", "Air sec : 78 % d'azote, 21 % d'oxygène, 1 % d'autres gaz.", "Couches : troposphère, stratosphère (ozone), mésosphère, thermosphère.", "Troposphère : météo ; − 6 °C par kilomètre.", "Pression au niveau de la mer ≈ 1 013 hPa (baromètre).", "Effet de serre naturel : 15 °C au lieu de − 18 °C."],
    exo: "<p>Un avion vole à 9 km d'altitude au-dessus de Garoua, où il fait 36 °C. Quelle est la température extérieure approximative ? <em>(36 − 6 × 9 = 36 − 54 = − 18 °C.)</em></p>",
    quiz: [q("L'atmosphère est…", "une enveloppe de gaz autour de la Terre", "une couche de roches", "un océan", "Retenue par la pesanteur."), q("Le gaz le plus abondant dans l'air est…", "l'azote", "l'oxygène", "le gaz carbonique", "Environ 78 %."), q("L'oxygène représente environ…", "21 % de l'air", "78 % de l'air", "1 % de l'air", "Un cinquième."), q("La couche où se forment les nuages est…", "la troposphère", "la stratosphère", "la thermosphère", "La plus basse."), q("La couche d'ozone se trouve dans…", "la stratosphère", "la troposphère", "le sol", "Entre 15 et 50 km environ."), q("Dans la troposphère, la température…", "baisse avec l'altitude", "monte avec l'altitude", "ne change pas", "Environ − 6 °C par km."), q("30 − 6 × 11 = …", "− 36", "24", "− 66", "Température à 11 km."), q("La pression se mesure avec…", "un baromètre", "un thermomètre", "un pluviomètre", "En hectopascals."), q("Sans effet de serre, la Terre aurait une température moyenne de…", "− 18 °C", "15 °C", "100 °C", "33 °C de moins."), q("Une source de pollution de l'air est…", "le brûlage des pneus", "la plantation d'arbres", "le compost", "Fumées toxiques.")],
    apc: apc("Une élève découvre en avion qu'il fait − 36 °C à 11 000 m d'altitude alors qu'il fait 30 °C au sol.", "Décrire l'atmosphère, sa composition et ses couches, et calculer la baisse de température avec l'altitude.")
  });
  VRT_A("6e-geo-atmosphere", 2, "Calcule la température en altitude", function (el) {
    exercice(el, [["Au sol 30 °C, à 5 km : ___.", ["0 °C", "25 °C", "− 30 °C"], "30 − 6 × 5."], ["Au sol 24 °C, à 2 km : ___.", ["12 °C", "22 °C", "48 °C"], "24 − 12."], ["Dans 200 L d'air, il y a environ ___ d'oxygène.", ["42 L", "156 L", "21 L"], "200 × 21 %."], ["La couche d'ozone est dans la ___.", ["stratosphère", "troposphère", "mésosphère"], "Elle filtre les UV."], ["Les nuages se forment dans la ___.", ["troposphère", "stratosphère", "thermosphère"], "La couche la plus basse."], ["15 − (− 18) = ___.", ["33", "− 3", "3"], "Effet de serre naturel."]], "Calcul suivant", "Calcul");
  });

  /* ═══════════════ RANG 14 : LA CIRCULATION ATMOSPHÉRIQUE ═══════════════ */
  function vents3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [380, 6, 420], coul: "#C9B46A", dessus: "#D8C27A" }];
    o.push({ f: "boite", c: [-60, -2, 140], d: [240, 3, 140], coul: "#2F7D32", dessus: "#3E8E41", div: false });
    o.push({ f: "boite", c: [-150, -2, 190], d: [80, 3, 40], coul: "#2E86AB", dessus: "#4FA3C8", div: false });
    o.push({ f: "boite", c: [60, -2, -150], d: [220, 3, 120], coul: "#E3C98E", dessus: "#EAD3A0", div: false });
    o = o.concat(chaine([-180, 30, 200], [-30, 30, 20], 8, BLEU, 4.5));
    o = o.concat(chaine([170, 40, -200], [40, 40, -40], 8, TERRE, 4.5));
    o.push({ f: "cylindre", c: [0, 0, 0], r: 3, h: 70, n: 8, coul: "#9AA3AF" });
    o.push({ f: "boite", c: [10, 70, 0], d: [30, 4, 4], coul: ROUGE });
    return o;
  }
  VRT_L("6e-geo-circulation-atmospherique", {
    c: "6e", m: "geo", cle: "La circulation atmosphérique", titre: "La circulation atmosphérique : pressions, vents, harmattan et mousson", duree: 35,
    accroche: "En décembre, à Maroua, le ciel devient gris et une fine poussière couvre tout : c'est l'harmattan. En juin, un vent humide venu du sud apporte les pluies. Pourquoi les vents changent-ils de direction selon les saisons ?",
    intro: "Les vents de Maroua te servent de fil rouge : à chaque partie, un indice t'aide à trancher entre trois explications de la circulation de l'air.",
    objectifs: ["définir la pression atmosphérique, l'anticyclone et la dépression", "expliquer la formation du vent", "décrire l'harmattan et la mousson au Cameroun", "calculer un écart de pression et une durée de déplacement de l'air"],
    enquete: {
      titre: "La poussière de décembre",
      svg: svg(640, 220, "Ville sahélienne sous un ciel gris de poussière ; à gauche en décembre, à droite en juin sous des nuages de pluie", "",
        "<rect width='320' height='220' fill='#D9C7A3'/><rect x='320' width='320' height='220' fill='#9FB8CC'/><circle cx='80' cy='50' r='20' fill='#EBD9B0'/>" + [[380, 50, 30], [430, 40, 36], [490, 52, 30], [550, 44, 34]].map(function (c) { return "<circle cx='" + c[0] + "' cy='" + c[1] + "' r='" + c[2] + "' fill='#6D7B88'/>"; }).join("") +
        [360, 390, 420, 450, 480, 510, 540, 570, 600].map(function (x) { return "<line x1='" + x + "' y1='84' x2='" + (x - 10) + "' y2='130' stroke='#4FA3C8' stroke-width='2'/>"; }).join("") +
        "<rect y='150' width='640' height='70' fill='#C9A97A'/><rect x='40' y='112' width='90' height='40' fill='#B5834E'/><rect x='420' y='112' width='90' height='40' fill='#B5834E'/>" +
        "<path d='M300 70 L200 110' stroke='#C46A2B' stroke-width='4' marker-end='url(#fv)'/><defs><marker id='fv' markerWidth='10' markerHeight='10' refX='7' refY='5' orient='auto'><path d='M0 1L8 5L0 9Z' fill='#C46A2B'/></marker><marker id='fv2' markerWidth='10' markerHeight='10' refX='7' refY='5' orient='auto'><path d='M0 1L8 5L0 9Z' fill='#1E499B'/></marker></defs>" +
        "<path d='M360 190 L460 150' stroke='#1E499B' stroke-width='4' marker-end='url(#fv2)'/>" + txt(160, 30, "Décembre : harmattan", { s: 13, c: "#6B4423" }) + txt(480, 120, "", { s: 1 }) + txt(500, 210, "Juin : mousson", { s: 13, c: "#fff" })),
      legende: "À Maroua, l'harmattan sec et poussiéreux souffle en décembre ; la mousson humide apporte les pluies en juin.",
      contexte: "<p>Moussa pense que « le vent souffle au hasard, sans raison ». Sa sœur Fadimatou croit que « le vent vient toujours de la même direction, du désert ». Leur professeur leur explique que le vent est de l'air qui se déplace selon des règles précises.</p>",
      documents: [{ t: "Deux vents du Cameroun", html: "<p>L'harmattan est un vent chaud et sec, chargé de poussière, qui souffle du nord-est, depuis le Sahara, pendant la saison sèche. La mousson est un vent humide qui souffle du sud-ouest, depuis l'océan Atlantique, pendant la saison des pluies.</p>" },
        { t: "Une règle", html: "<p>L'air se déplace toujours des zones de hautes pressions (anticyclones) vers les zones de basses pressions (dépressions). Plus l'écart de pression est grand, plus le vent est fort.</p>" }],
      question: "Comment se forment les vents et pourquoi changent-ils selon les saisons au Cameroun ?",
      tache: "Définis la pression, l'anticyclone et la dépression, explique la formation du vent, décris l'harmattan et la mousson, puis calcule un écart de pression et une durée de déplacement.",
      hypotheses: ["Le vent souffle au hasard, sans raison.", "Le vent vient toujours de la même direction, du désert.", "Le vent est de l'air qui va des hautes vers les basses pressions ; au Cameroun, l'harmattan (nord-est, sec) et la mousson (sud-ouest, humide) alternent selon les saisons."]
    },
    parties: [
      { t: "Pressions et vents", html: def("Pression atmosphérique", "Poids de l'air sur une surface, mesuré en hectopascals (hPa) avec un baromètre. Au-dessus de 1 013 hPa, on parle de hautes pressions ; en dessous, de basses pressions.") +
          "<ul><li>Un <strong>anticyclone</strong> est une zone de <strong>hautes pressions</strong> : l'air descend, le temps est souvent sec et beau.</li><li>Une <strong>dépression</strong> est une zone de <strong>basses pressions</strong> : l'air chaud monte, des nuages et des pluies se forment.</li><li>Le <strong>vent</strong> est de l'air qui se déplace des hautes pressions vers les basses pressions. On mesure sa direction avec une <strong>girouette</strong> et sa vitesse avec un <strong>anémomètre</strong>.</li></ul>" +
          formule("écart de pression = haute pression − basse pression ; ex. 1 020 − 1 005 = 15 hPa") +
          ex("Entre un anticyclone à 1 020 hPa et une dépression à 1 005 hPa, l'écart est de 15 hPa : l'air se met en mouvement de l'anticyclone vers la dépression. Avec un écart de 30 hPa, le vent serait bien plus fort.", "Un écart qui crée le vent") +
          attention("On nomme un vent d'après la direction d'où il vient : un vent du nord-est vient du nord-est et va vers le sud-ouest."),
        planches: [P2("Des hautes vers les basses pressions", "L'air descend dans l'anticyclone et monte dans la dépression ; entre les deux, il se déplace : c'est le vent.",
          colonnes("Anticyclone et dépression", [{ t: "Anticyclone", c: BLEU, l: ["hautes pressions", "> 1 013 hPa", "air qui descend", "temps sec"] }, { t: "Vent", c: GRIS, l: ["air en mouvement", "des HP vers les BP", "girouette, anémomètre"] }, { t: "Dépression", c: TERRE, l: ["basses pressions", "< 1 013 hPa", "air qui monte", "nuages, pluie"] }], 220, "Anticyclone, vent et dépression"))],
        fil: { html: "<p>Moussa se trompe : le vent ne souffle pas au hasard. C'est de l'air qui va des <strong>hautes pressions</strong> vers les <strong>basses pressions</strong>, d'autant plus fort que l'écart est grand.</p>", verdicts: [[0, "rejetee", "Le vent obéit à une règle : des hautes vers les basses pressions."]] },
        retenir: "Anticyclone = hautes pressions (sec) ; dépression = basses pressions (pluie) ; le vent va des HP vers les BP." },
      { t: "Harmattan et mousson au Cameroun", html: "<ul><li>Pendant la <strong>saison sèche</strong> (novembre à mars au Nord), de hautes pressions s'installent sur le Sahara : l'<strong>harmattan</strong> souffle du <strong>nord-est</strong>, chaud le jour, frais la nuit, très sec et chargé de poussière.</li><li>Pendant la <strong>saison des pluies</strong>, les basses pressions remontent vers le nord : la <strong>mousson</strong>, venue de l'océan Atlantique, souffle du <strong>sud-ouest</strong> et apporte l'humidité et les pluies.</li><li>La zone de rencontre entre l'air sec de l'harmattan et l'air humide de la mousson s'appelle le <strong>front intertropical</strong> (FIT) : il remonte vers le nord pendant la saison des pluies et redescend pendant la saison sèche.</li></ul>" +
          def("Mousson", "Vent humide qui souffle de l'océan vers le continent pendant la saison des pluies ; au Cameroun, il vient du sud-ouest, depuis le golfe de Guinée.") +
          formule("durée = distance ÷ vitesse ; ex. 1 500 km ÷ 30 km/h = 50 h") +
          ex("La poussière soulevée au Sahara, à environ 1 500 km de Maroua, voyage avec l'harmattan à 30 km/h : elle arrive en 1 500 ÷ 30 = 50 heures, soit un peu plus de 2 jours.", "La poussière venue du désert") +
          savais("Pendant les journées d'harmattan, la poussière réduit tellement la visibilité que des vols sont parfois annulés à l'aéroport de Maroua-Salak ; on conseille de boire beaucoup et de protéger ses yeux et ses voies respiratoires."),
        planches: [{ type: "3d", titre: "Harmattan et mousson", legende: "Tourne la scène : au fond, la zone désertique du nord ; devant, la forêt et l'océan du sud-ouest. La flèche orange figure l'harmattan, sec et poussiéreux, venu du nord-est ; la flèche bleue, la mousson humide venue de l'océan au sud-ouest. Au centre, une girouette indique la direction du vent.", modele: { h: 330, rx: -30, ry: 30, echelle: 0.8, alt: "Plateau beige avec une zone verte et une bande bleue d'un côté, une zone sableuse de l'autre, deux lignes de points orange et bleue et une girouette", objets: vents3D(), etiquettes: [{ p: [40, 40, -40], t: "harmattan (nord-est, sec)", cote: "d" }, { p: [-30, 30, 20], t: "mousson (sud-ouest, humide)", cote: "g" }, { p: [-150, 0, 190], t: "océan Atlantique", cote: "g" }, { p: [10, 72, 0], t: "girouette", cote: "d" }] } }],
        fil: { html: "<p>Fadimatou se trompe : le vent ne vient pas toujours du désert. En saison sèche, l'<strong>harmattan</strong> souffle du nord-est ; en saison des pluies, la <strong>mousson</strong> souffle du sud-ouest, depuis l'océan.</p>", verdicts: [[1, "rejetee", "Le vent change avec les saisons : harmattan du nord-est, mousson du sud-ouest."]] },
        retenir: "Harmattan : nord-est, sec, poussiéreux (saison sèche) ; mousson : sud-ouest, humide (saison des pluies) ; FIT entre les deux." },
      { t: "La circulation générale de l'air", html: "<ul><li>À l'<strong>équateur</strong>, l'air très chauffé monte : c'est une zone de basses pressions, pluvieuse.</li><li>Vers les <strong>tropiques</strong> (environ 30° de latitude), l'air redescend : hautes pressions, déserts (Sahara, Kalahari).</li><li>Entre les deux soufflent des vents réguliers, les <strong>alizés</strong>, des tropiques vers l'équateur ; l'harmattan est un alizé de l'hémisphère Nord.</li><li>Cette circulation répartit la chaleur et l'humidité sur la Terre.</li></ul>" +
          def("Alizés", "Vents réguliers qui soufflent des hautes pressions tropicales vers les basses pressions de l'équateur.") +
          ex("Le Cameroun, situé entre l'équateur (2° N) et le tropique (13° N), est traversé par cette circulation : c'est pourquoi le Sud est pluvieux presque toute l'année et le Nord connaît une longue saison sèche.", "Le Cameroun dans la circulation générale") +
          astuce("Pour retenir : « l'air chaud monte et fait pleuvoir ; l'air qui descend assèche »."),
        planches: [P2("De l'équateur au tropique", "L'air monte à l'équateur (pluies) et redescend vers les tropiques (déserts) ; les alizés ferment la boucle.",
          colonnes("La circulation générale", [{ t: "Équateur", c: VERT, l: ["air qui monte", "basses pressions", "pluies abondantes"] }, { t: "Alizés", c: GRIS, l: ["vents réguliers", "des tropiques", "vers l'équateur"] }, { t: "Tropiques (30°)", c: TERRE, l: ["air qui descend", "hautes pressions", "déserts"] }], 210, "La circulation générale de l'air"))],
        fil: { html: "<p>Le professeur conclut : le vent est de l'air qui va des <strong>hautes</strong> vers les <strong>basses pressions</strong> ; au Cameroun, l'harmattan et la mousson alternent selon le déplacement des zones de pression avec les saisons.</p>", verdicts: [[2, "validee", "Des hautes vers les basses pressions ; harmattan et mousson alternent selon les saisons."]] },
        retenir: "Équateur : basses pressions, pluies ; tropiques : hautes pressions, déserts ; alizés entre les deux." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Pression atmosphérique", "poids de l'air sur une surface, mesuré en hectopascals avec un baromètre."], ["Anticyclone", "zone de hautes pressions où l'air descend ; le temps y est souvent sec."], ["Dépression", "zone de basses pressions où l'air monte ; il s'y forme nuages et pluies."], ["Harmattan", "vent chaud et sec, chargé de poussière, qui souffle du nord-est en saison sèche."]],
          cours: [["Dans quel sens se déplace le vent ?", "Des hautes pressions (anticyclones) vers les basses pressions (dépressions).", "1 pt"], ["Cite les instruments qui mesurent la direction et la vitesse du vent.", "La girouette (direction) ; l'anémomètre (vitesse).", "0,5 pt × 2 = 1 pt"], ["Donne la direction et la nature de la mousson au Cameroun.", "Elle souffle du sud-ouest, depuis l'océan Atlantique ; c'est un vent humide qui apporte les pluies.", "0,5 pt × 2 = 1 pt"]],
          sf: ["Un anticyclone à 1 025 hPa et une dépression à 1 008 hPa sont voisins. Calcule l'écart de pression et dis dans quel sens souffle le vent. Calcule ensuite le temps mis par la poussière pour parcourir 1 200 km à 40 km/h.", "Écart : 1 025 − 1 008 = 17 hPa ; le vent souffle de l'anticyclone vers la dépression. Durée : 1 200 ÷ 40 = 30 heures.", "2 pts + 2 pts = 4 pts"],
          sit: "En janvier, pendant l'harmattan, plusieurs élèves de ton établissement à Garoua souffrent de toux, de lèvres gercées et d'yeux irrités. Le chef d'établissement demande au club santé de préparer des conseils.",
          supports: [["L'harmattan", "« Vent sec et chargé de poussière venu du Sahara, l'harmattan dessèche la peau et les muqueuses ; les écarts de température entre le jour et la nuit sont importants. »"], ["Un relevé", "À Garoua, en janvier : 35 °C l'après-midi, 17 °C au petit matin ; humidité de l'air très faible."]],
          consignes: [["Présente le problème posé dans la situation.", "Pendant l'harmattan, l'air sec et poussiéreux provoque chez les élèves toux, lèvres gercées et yeux irrités ; il faut des conseils de protection."], ["Explique l'origine de l'harmattan et calcule l'écart de température entre le jour et la nuit.", "En saison sèche, de hautes pressions s'installent sur le Sahara ; l'air va vers les basses pressions du sud : c'est l'harmattan, qui souffle du nord-est, sec et chargé de poussière. Écart : 35 − 17 = 18 °C."], ["Rédige trois conseils pour les élèves.", "1) Boire beaucoup d'eau et graisser les lèvres et la peau. 2) Se couvrir le nez et la bouche avec un foulard ou un masque dans la poussière, et protéger ses yeux. 3) Se couvrir le matin et le soir, quand il fait frais, pour éviter les rhumes."]] }), retenir: "Savoir-être : prévention et entraide face aux rigueurs du climat." }
    ],
    denouement: { titre: "Les vents de Maroua expliqués", etapes: ["Le vent va des hautes vers les basses pressions (indice 1).", "Harmattan du nord-est en saison sèche, mousson du sud-ouest en saison des pluies (indice 2).", "La circulation générale lie l'équateur et les tropiques (indice 3)."],
      formules: [F("Écart de pression", "1 020 − 1 005", "15 hPa"), F("Durée de voyage de la poussière", "1 500 km ÷ 30 km/h", "50 h"), F("Pression de référence", "niveau de la mer", "1 013 hPa")],
      reponse: "<p>Le vent est de l'air qui se déplace des zones de hautes pressions (anticyclones, où l'air descend et où le temps est sec) vers les zones de basses pressions (dépressions, où l'air monte et où se forment les pluies) ; plus l'écart de pression est grand, par exemple 1 020 − 1 005 = 15 hPa, plus le vent est fort. Au Cameroun, ces zones se déplacent avec les saisons. En saison sèche, l'harmattan, chaud, sec et poussiéreux, souffle du nord-est depuis le Sahara : la poussière, partie à 1 500 km, arrive à Maroua en 1 500 ÷ 30 = 50 heures à 30 km/h. En saison des pluies, la mousson, humide, souffle du sud-ouest depuis l'océan Atlantique et apporte les pluies. Entre les deux masses d'air, le front intertropical remonte vers le nord puis redescend. C'est pourquoi les vents de Maroua changent de direction selon les saisons.</p>",
      transfert: "<p>Observe le vent dans ta localité pendant une semaine (direction avec un ruban ou une girouette, force). Quel vent domine en ce moment ? Explique pourquoi.</p>" },
    revision: ["<strong>Pression</strong> : poids de l'air, en hPa (baromètre).", "Anticyclone = hautes pressions ; dépression = basses pressions.", "Le vent va des hautes vers les basses pressions.", "Girouette (direction), anémomètre (vitesse).", "Harmattan : nord-est, sec, poussiéreux ; mousson : sud-ouest, humide.", "Équateur : air qui monte, pluies ; tropiques : air qui descend, déserts."],
    exo: "<p>Le vent souffle à 25 km/h. Combien de temps l'air met-il pour parcourir 350 km ? <em>(350 ÷ 25 = 14 heures.)</em></p>",
    quiz: [q("Le vent va…", "des hautes vers les basses pressions", "des basses vers les hautes pressions", "au hasard", "Règle de base."), q("Un anticyclone est une zone de…", "hautes pressions", "basses pressions", "pluies", "L'air descend."), q("La pression se mesure en…", "hectopascals", "degrés", "millimètres de pluie", "Avec un baromètre."), q("La direction du vent se mesure avec…", "une girouette", "un thermomètre", "un pluviomètre", "Elle tourne avec le vent."), q("L'harmattan souffle…", "du nord-est", "du sud-ouest", "de l'est seulement", "Depuis le Sahara."), q("La mousson est un vent…", "humide", "sec et poussiéreux", "glacé", "Venu de l'océan."), q("La mousson souffle au Cameroun…", "du sud-ouest", "du nord-est", "du nord", "Depuis le golfe de Guinée."), q("1 020 − 1 005 = …", "15 hPa", "25 hPa", "2 025 hPa", "Écart de pression."), q("1 500 km ÷ 30 km/h = …", "50 h", "45 h", "500 h", "Durée de voyage de la poussière."), q("À l'équateur, l'air…", "monte et donne des pluies", "descend et assèche", "ne bouge pas", "Basses pressions.")],
    apc: apc("Des élèves de Maroua se demandent pourquoi le vent sec de décembre laisse place à un vent humide en juin.", "Expliquer la formation du vent, décrire l'harmattan et la mousson et calculer un écart de pression et une durée.")
  });
  VRT_A("6e-geo-circulation-atmospherique", 2, "Harmattan ou mousson ?", function (el) {
    exercice(el, [["Vent sec et poussiéreux du nord-est : ___.", ["harmattan", "mousson", "alizé du sud"], "Saison sèche."], ["Vent humide venu de l'océan : ___.", ["mousson", "harmattan", "sirocco"], "Saison des pluies."], ["L'air va de 1 018 hPa vers ___.", ["1 004 hPa", "1 030 hPa", "1 018 hPa"], "Vers la plus basse pression."], ["1 025 − 1 010 = ___.", ["15 hPa", "35 hPa", "5 hPa"], "Écart de pression."], ["600 km à 20 km/h = ___.", ["30 h", "12 h", "620 h"], "600 ÷ 20."], ["Pour mesurer la vitesse du vent, on utilise ___.", ["un anémomètre", "une girouette", "un baromètre"], "Ses coupelles tournent."]], "Question suivante", "Question");
  });

  /* ═══════════════ RANG 15 : LES PERTURBATIONS ATMOSPHÉRIQUES ═══════════════ */
  function orage3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [440, 6, 240], coul: "#5A7D3A", dessus: "#6B8E45" }];
    [[-40, 120, 0, 44], [10, 128, -10, 48], [60, 120, 0, 42], [-10, 154, 0, 36], [30, 162, -6, 30], [-60, 104, 10, 32], [80, 104, 10, 30]].forEach(function (p) { o.push({ f: "sphere", c: [p[0], p[1], p[2]], r: p[3], coul: "#5F6B76" }); });
    o.push({ f: "boite", c: [-20, 80, -30], d: [6, 50, 4], coul: "#FFEB3B" });
    o.push({ f: "boite", c: [-10, 40, -30], d: [6, 40, 4], coul: "#FFEB3B" });
    [[30, 70, 20], [60, 60, -20], [90, 70, 30], [0, 60, 40], [120, 50, 0], [-60, 60, -40]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], p[1] - 20, p[2]], r: 1.5, h: 22, n: 6, coul: "#4FA3C8" }); });
    o.push({ f: "boite", c: [150, 25, 40], d: [60, 50, 50], coul: "#E8DFC9", dessus: "#C62828" });
    o.push({ f: "cylindre", c: [-160, 0, 40], r: 5, h: 60, n: 8, coul: "#6B4423" });
    o.push({ f: "sphere", c: [-160, 76, 40], r: 30, coul: "#2F7D32" });
    return o;
  }
  VRT_L("6e-geo-perturbations-atmospheriques", {
    c: "6e", m: "geo", cle: "Les perturbations atmosphériques", titre: "Les perturbations atmosphériques : orages, vents violents, pluies diluviennes", duree: 35,
    accroche: "À Douala, un après-midi de mars, le ciel devient noir, le vent arrache des tôles et la foudre tombe près de l'école. Un élève propose de s'abriter sous le grand manguier. Est-ce une bonne idée ?",
    intro: "Un orage de début de saison des pluies à Douala te sert de fil rouge : à chaque partie, un indice t'aide à trancher entre trois idées sur les perturbations atmosphériques.",
    objectifs: ["définir une perturbation atmosphérique", "décrire la formation d'un orage et ses dangers", "citer les perturbations qui touchent le Cameroun et leurs conséquences", "calculer la distance d'un orage et un volume de pluie, et adopter les bons gestes de sécurité"],
    enquete: {
      titre: "L'orage sur l'école",
      svg: svg(640, 220, "Cour d'école sous un ciel noir d'orage avec un éclair, des tôles qui s'envolent et un grand manguier", "",
        "<rect width='640' height='220' fill='#4A5560'/>" + [[120, 40, 50], [200, 30, 56], [290, 44, 48], [380, 32, 54], [470, 40, 50]].map(function (c) { return "<circle cx='" + c[0] + "' cy='" + c[1] + "' r='" + c[2] + "' fill='#2E3640'/>"; }).join("") +
        "<path d='M330 70 l-20 40 h16 l-18 44 l38 -54 h-16 l14 -30Z' fill='#FFEB3B'/>" + [60, 100, 140, 180, 420, 460, 500, 540, 580].map(function (x) { return "<line x1='" + x + "' y1='90' x2='" + (x - 12) + "' y2='140' stroke='#9FC5E8' stroke-width='2'/>"; }).join("") +
        "<rect y='160' width='640' height='60' fill='#6B6B6B'/><rect x='430' y='110' width='150' height='54' fill='#E8DFC9'/><path d='M420 114l85 -26l85 26Z' fill='#9E9E9E'/><path d='M560 70 l30 -8 l4 6 l-30 8Z' fill='#9E9E9E'/>" +
        "<rect x='86' y='100' width='12' height='62' fill='#6B4423'/><circle cx='92' cy='88' r='40' fill='#2F7D32'/>" + perso(200, 112, "#5A3A1E", "#1E499B", "#2E3445") + bulle(150, 180, 320, "On s'abrite sous le manguier ?", "#F7C948")),
      legende: "À Douala, au début de la saison des pluies, un violent orage éclate au-dessus de l'école.",
      contexte: "<p>Kevin propose de « s'abriter sous le grand manguier, qui protège de la pluie ». Sa camarade Ngo Bassa pense que « l'orage est loin, puisqu'on entend le tonnerre longtemps après l'éclair ». Leur maître les fait rentrer dans la salle de classe et leur promet d'expliquer.</p>",
      documents: [{ t: "L'éclair et le tonnerre", html: "<p>L'éclair et le tonnerre se produisent en même temps. La lumière arrive presque instantanément, mais le son voyage à environ 340 mètres par seconde : on entend le tonnerre après avoir vu l'éclair. Kevin a compté 6 secondes entre les deux.</p>" },
        { t: "Une pluie diluvienne", html: "<p>Pendant l'orage, il est tombé 80 mm de pluie en deux heures. Un millimètre de pluie correspond à un litre d'eau sur chaque mètre carré.</p>" }],
      question: "Qu'est-ce qu'une perturbation atmosphérique, quels dangers présente-t-elle et comment s'en protéger ?",
      tache: "Définis une perturbation, explique la formation d'un orage, calcule la distance de l'orage et le volume d'eau tombé, puis donne les consignes de sécurité.",
      hypotheses: ["Sous un grand arbre, on est à l'abri de l'orage.", "Si le tonnerre arrive longtemps après l'éclair, l'orage est loin et sans danger.", "L'orage est une perturbation dangereuse : on calcule sa distance (environ 1 km toutes les 3 secondes) et on s'abrite dans un bâtiment, jamais sous un arbre isolé."]
    },
    parties: [
      { t: "Qu'est-ce qu'une perturbation atmosphérique ?", html: def("Perturbation atmosphérique", "Modification brutale du temps, liée au déplacement et à la rencontre de masses d'air différentes : vents violents, orages, pluies abondantes, tornades, cyclones.") +
          "<ul><li>Les perturbations naissent souvent dans les <strong>dépressions</strong>, là où l'air chaud et humide monte rapidement.</li><li>En montant, l'air se refroidit, la vapeur d'eau se condense : se forment d'immenses nuages, les <strong>cumulonimbus</strong>, hauts parfois de plus de 10 km.</li><li>Au Cameroun, les perturbations sont fréquentes au <strong>début et à la fin de la saison des pluies</strong>, quand l'air sec et l'air humide se rencontrent : on parle de <strong>tornades</strong> ou de <strong>lignes de grains</strong>.</li></ul>" +
          formule("1 mm de pluie = 1 L d'eau par m² ; volume = hauteur de pluie (mm) × surface (m²)") +
          ex("Sur la cour de l'école (2 000 m²), 80 mm de pluie représentent 80 × 2 000 = 160 000 litres d'eau, soit 160 m³ à évacuer en deux heures : de quoi inonder la cour si les caniveaux sont bouchés.", "Le volume d'une pluie diluvienne") +
          savais("Au Cameroun, on appelle souvent « tornade » le violent coup de vent qui précède l'orage en début de saison des pluies ; les vraies tornades, tourbillons très étroits et destructeurs, sont plus rares."),
        planches: [P2("Les principales perturbations", "Chaque perturbation a ses dangers ; certaines touchent le Cameroun, d'autres d'autres régions du monde.",
          colonnes("Les perturbations atmosphériques", [{ t: "Orage", c: "#5F6B76", l: ["éclairs, tonnerre", "pluie, grêle", "fréquent au Cameroun"] }, { t: "Ligne de grains", c: BLEU, l: ["vent violent", "en début de saison", "des pluies"] }, { t: "Tornade", c: TERRE, l: ["tourbillon étroit", "très destructeur"] }, { t: "Cyclone", c: ROUGE, l: ["océans tropicaux", "pas au Cameroun", "vents > 118 km/h"] }], 210, "Les perturbations atmosphériques"))],
        fil: { html: "<p>Une <strong>perturbation</strong> transforme le temps brutalement : en quelques minutes, le ciel noircit, le vent se lève et une pluie diluvienne tombe — 160 000 litres sur la seule cour de l'école.</p>", verdicts: [] },
        retenir: "Perturbation : changement brutal du temps (orage, ligne de grains, tornade, cyclone) ; 80 mm × 2 000 m² = 160 000 L." },
      { t: "L'orage et ses dangers", html: "<ul><li>Dans le cumulonimbus, les gouttes et les cristaux de glace se frottent et se chargent d'électricité : l'<strong>éclair</strong> est une énorme étincelle, le <strong>tonnerre</strong> le bruit qu'elle provoque.</li><li>La lumière arrive presque instantanément ; le son parcourt environ <strong>340 m par seconde</strong>, soit environ <strong>1 km en 3 secondes</strong>.</li><li>Dangers : la <strong>foudre</strong> (qui frappe surtout les objets hauts et isolés), les vents violents qui arrachent toits et arbres, la grêle, les inondations.</li></ul>" +
          formule("distance de l'orage ≈ nombre de secondes entre l'éclair et le tonnerre × 340 m ≈ secondes ÷ 3 (en km)") +
          ex("Kevin a compté 6 secondes : 6 × 340 = 2 040 m, soit environ 2 km. L'orage est tout proche : la foudre peut tomber à plusieurs kilomètres de l'orage.", "À quelle distance est l'orage ?") +
          attention("Ne t'abrite jamais sous un arbre isolé pendant un orage : la foudre frappe de préférence les objets hauts et isolés. Rentre dans un bâtiment ou dans une voiture fermée."),
        planches: [{ type: "3d", titre: "Un orage en relief", legende: "Tourne la scène : le cumulonimbus, nuage d'orage gris et très haut, lâche la pluie (traits bleus) et un éclair (jaune). À gauche, l'arbre isolé est un endroit dangereux, car la foudre frappe les objets hauts ; à droite, le bâtiment fermé est l'abri sûr.", modele: { h: 340, rx: -14, ry: 22, echelle: 0.78, alt: "Grand nuage gris formé de boules au-dessus d'un sol vert, avec un éclair jaune, des traits de pluie, un arbre isolé et une maison", objets: orage3D(), etiquettes: [{ p: [10, 176, -10], t: "cumulonimbus", cote: "d" }, { p: [-20, 80, -32], t: "éclair (foudre)", cote: "g" }, { p: [-160, 100, 40], t: "arbre isolé : danger", cote: "g" }, { p: [150, 52, 40], t: "bâtiment : abri sûr", cote: "d" }] } }],
        fil: { html: "<p>Kevin se trompe : sous le manguier, il serait en <strong>danger</strong>, car la foudre frappe les objets hauts et isolés. Ngo Bassa se trompe aussi : 6 secondes, c'est environ <strong>2 km</strong> ; l'orage est tout proche.</p>", verdicts: [[0, "rejetee", "Sous un arbre isolé, on risque la foudre."], [1, "rejetee", "6 s × 340 m ≈ 2 km : l'orage est proche et dangereux."]] },
        retenir: "Éclair = étincelle ; tonnerre = son ; 1 km ≈ 3 s ; distance = secondes × 340 m ; jamais sous un arbre isolé." },
      { t: "Conséquences et protection", html: "<ul><li><strong>Conséquences</strong> : maisons décoiffées, arbres et poteaux abattus, coupures d'électricité, inondations (Douala, Yaoundé, Maroua), glissements de terrain sur les pentes (Ouest, Nord-Ouest), pertes de récoltes, blessés et morts.</li><li><strong>Avant</strong> : écouter les bulletins météo, bien fixer les tôles, curer les caniveaux, ne pas construire dans les zones inondables.</li><li><strong>Pendant</strong> : rester à l'intérieur, loin des fenêtres ; débrancher les appareils électriques ; ne pas traverser une rue inondée ; ne jamais s'abriter sous un arbre isolé.</li><li><strong>Après</strong> : s'éloigner des fils électriques tombés, signaler les dégâts, aider les sinistrés.</li></ul>" +
          def("Prévention", "Ensemble des mesures prises à l'avance pour réduire les dégâts d'une catastrophe : prévisions météorologiques, constructions solides, drainage, information de la population.") +
          ex("Une rue inondée par 30 cm d'eau qui coule peut faire tomber un adulte ; il suffit de 15 cm pour qu'un enfant soit emporté : on ne traverse jamais une eau qui coule.", "Le danger des rues inondées") +
          astuce("Règle des trois gestes pendant l'orage : je rentre, je débranche, je m'éloigne des fenêtres."),
        planches: [P2("Avant, pendant, après l'orage", "Les bons gestes réduisent les risques de blessures et de dégâts.",
          colonnes("Se protéger des perturbations", [{ t: "Avant", c: BLEU, l: ["écouter la météo", "fixer les tôles", "curer les caniveaux"] }, { t: "Pendant", c: ROUGE, l: ["rester à l'intérieur", "débrancher", "pas sous un arbre"] }, { t: "Après", c: VERT, l: ["éviter les fils tombés", "signaler les dégâts", "aider les sinistrés"] }], 210, "Avant, pendant, après l'orage"))],
        fil: { html: "<p>Le maître conclut : l'orage est une <strong>perturbation dangereuse</strong>. On mesure sa distance (6 s ≈ 2 km), on s'abrite dans un bâtiment, loin des fenêtres, et jamais sous un arbre isolé.</p>", verdicts: [[2, "validee", "Orage proche (≈ 2 km) ; abri dans un bâtiment, jamais sous un arbre isolé."]] },
        retenir: "Avant : prévenir ; pendant : rentrer, débrancher, éviter les arbres ; après : éviter les fils tombés, aider." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Perturbation atmosphérique", "modification brutale du temps : vents violents, orages, pluies abondantes, tornades."], ["Cumulonimbus", "très haut nuage d'orage, qui donne éclairs, tonnerre, pluies violentes et parfois grêle."], ["Foudre", "décharge électrique entre un nuage et le sol."], ["Prévention", "mesures prises à l'avance pour réduire les dégâts d'une catastrophe."]],
          cours: [["À quelles périodes les perturbations sont-elles fréquentes au Cameroun ?", "Au début et à la fin de la saison des pluies, quand l'air sec et l'air humide se rencontrent.", "1 pt"], ["Cite deux conséquences des perturbations au Cameroun.", "Toits arrachés, arbres et poteaux abattus ; inondations ; glissements de terrain ; pertes de récoltes ; blessés.", "0,5 pt × 2 = 1 pt"], ["Pourquoi ne faut-il pas s'abriter sous un arbre isolé pendant un orage ?", "Parce que la foudre frappe de préférence les objets hauts et isolés.", "1 pt"]],
          sf: ["Tu comptes 9 secondes entre l'éclair et le tonnerre. Calcule la distance de l'orage (340 m/s). Il tombe ensuite 50 mm de pluie sur un toit de 120 m² : calcule le volume d'eau recueilli.", "Distance : 9 × 340 = 3 060 m, soit environ 3 km. Volume : 50 × 120 = 6 000 litres.", "2 pts + 2 pts = 4 pts"],
          sit: "Dans ton quartier de Douala, chaque début de saison des pluies, des vents violents arrachent des toits et les rues sont inondées. Le chef de quartier te demande d'aider à préparer une affiche de prévention.",
          supports: [["Un témoignage", "« L'an dernier, le vent a emporté les tôles de trois maisons mal fixées ; un enfant a été blessé en traversant une rue inondée. »"], ["Les données", "Il tombe parfois 100 mm de pluie en une heure ; un toit de 80 m² reçoit alors 8 000 litres d'eau."]],
          consignes: [["Présente le problème posé dans la situation.", "Les perturbations du début de saison des pluies provoquent des toits arrachés, des inondations et des blessés ; il faut informer les habitants des bons gestes."], ["Explique l'origine de ces perturbations et vérifie le calcul du document 2.", "Au début de la saison des pluies, l'air humide de la mousson rencontre l'air sec ; l'air chaud monte, forme des cumulonimbus et provoque vents violents et pluies diluviennes. Calcul : 100 mm × 80 m² = 8 000 litres : c'est juste."], ["Rédige le texte de l'affiche avec des consignes avant, pendant et après l'orage.", "AVANT : fixez bien vos tôles, curez les caniveaux, écoutez la météo. PENDANT : restez à l'intérieur, débranchez les appareils, ne vous abritez pas sous un arbre, ne traversez jamais une rue inondée. APRÈS : éloignez-vous des fils électriques tombés, signalez les dégâts au chef de quartier et aidez vos voisins sinistrés."]] }), retenir: "Savoir-être : prudence, solidarité et respect des consignes de sécurité." }
    ],
    denouement: { titre: "Personne sous le manguier", etapes: ["Une perturbation change brutalement le temps : 160 000 L sur la cour (indice 1).", "6 s entre l'éclair et le tonnerre : l'orage est à ≈ 2 km (indice 2).", "S'abriter dans un bâtiment, jamais sous un arbre isolé (indice 3)."],
      formules: [F("Distance de l'orage", "6 s × 340 m/s", "2 040 m ≈ 2 km"), F("Volume tombé sur la cour", "80 mm × 2 000 m²", "160 000 L"), F("Règle rapide", "secondes ÷ 3", "6 ÷ 3 = 2 km")],
      reponse: "<p>Une perturbation atmosphérique est une modification brutale du temps : vents violents, orages, pluies diluviennes, tornades. Au Cameroun, elles sont fréquentes au début et à la fin de la saison des pluies, quand l'air humide de la mousson rencontre l'air sec : l'air chaud monte, forme d'immenses cumulonimbus et provoque éclairs, tonnerre et averses. Kevin a compté 6 secondes entre l'éclair et le tonnerre : comme le son parcourt environ 340 m par seconde, l'orage est à 6 × 340 ≈ 2 km, donc tout proche. Sur la cour de 2 000 m², les 80 mm de pluie représentent 160 000 litres d'eau. Il ne faut surtout pas s'abriter sous le manguier, car la foudre frappe les objets hauts et isolés : il faut rentrer dans un bâtiment, débrancher les appareils, s'éloigner des fenêtres et ne jamais traverser une rue inondée.</p>",
      transfert: "<p>Lors du prochain orage, compte les secondes entre l'éclair et le tonnerre et calcule la distance de l'orage. Note aussi les gestes de sécurité que ta famille applique.</p>" },
    revision: ["<strong>Perturbation</strong> : changement brutal du temps.", "Orages dans les cumulonimbus ; fréquents en début et fin de saison des pluies.", "Éclair = étincelle ; tonnerre = son ; son ≈ 340 m/s.", "Distance de l'orage ≈ secondes × 340 m (≈ 1 km toutes les 3 s).", "1 mm de pluie = 1 L par m².", "Jamais sous un arbre isolé ; rentrer, débrancher, éviter les rues inondées."],
    exo: "<p>Tu comptes 12 secondes entre l'éclair et le tonnerre. À quelle distance est l'orage ? <em>(12 × 340 = 4 080 m, soit environ 4 km.)</em></p>",
    quiz: [q("Une perturbation atmosphérique est…", "un changement brutal du temps", "un séisme", "une éruption volcanique", "Orages, vents violents…"), q("Le nuage d'orage s'appelle…", "cumulonimbus", "cirrus", "stratus", "Très haut, en forme d'enclume."), q("Le tonnerre est…", "le bruit de l'éclair", "la lumière de l'éclair", "la pluie", "Le son arrive après la lumière."), q("Le son parcourt environ…", "340 m par seconde", "340 km par seconde", "34 m par seconde", "D'où le décalage."), q("6 s entre l'éclair et le tonnerre : l'orage est à environ…", "2 km", "6 km", "20 km", "6 × 340 m."), q("Pendant un orage, il ne faut pas…", "s'abriter sous un arbre isolé", "rentrer dans un bâtiment", "débrancher les appareils", "La foudre frappe les objets hauts."), q("1 mm de pluie correspond à…", "1 L d'eau par m²", "1 L par km²", "10 L par m²", "Définition."), q("80 mm sur 2 000 m² = …", "160 000 L", "1 600 L", "2 080 L", "80 × 2 000."), q("Au Cameroun, les perturbations sont fréquentes…", "en début et fin de saison des pluies", "en pleine saison sèche seulement", "jamais", "Rencontre air sec / air humide."), q("Les cyclones touchent…", "les océans tropicaux, pas le Cameroun", "surtout Douala", "le Sahara", "Ils naissent sur des mers très chaudes.")],
    apc: apc("Pendant un violent orage à Douala, des élèves veulent s'abriter sous un arbre et pensent que l'orage est loin.", "Expliquer la formation d'un orage, calculer sa distance et le volume de pluie, et appliquer les consignes de sécurité.")
  });
  VRT_A("6e-geo-perturbations-atmospheriques", 2, "Calcule et protège-toi", function (el) {
    exercice(el, [["3 s entre l'éclair et le tonnerre : l'orage est à environ ___.", ["1 km", "3 km", "300 m"], "3 × 340 ≈ 1 020 m."], ["15 s : environ ___.", ["5 km", "15 km", "1,5 km"], "15 ÷ 3."], ["20 mm sur 50 m² = ___.", ["1 000 L", "70 L", "100 L"], "20 × 50."], ["Pendant l'orage, on s'abrite ___.", ["dans un bâtiment", "sous un arbre isolé", "au milieu d'un champ"], "La foudre frappe les objets hauts."], ["Une rue inondée où l'eau coule : on ___.", ["ne la traverse pas", "la traverse en courant", "s'y baigne"], "Danger d'être emporté."], ["Après l'orage, devant un fil électrique tombé, on ___.", ["s'éloigne et on prévient", "le ramasse", "le touche avec un bâton mouillé"], "Danger d'électrocution."]], "Situation suivante", "Situation");
  });
})();
