/* Leçons GRATUITES — ECM de 6e, lot 2 (09/12/2026) : rangs 4 (TD 1 : la cérémonie de dot), 5 (droits et devoirs des
   membres d'une famille), 6 (dossier 1 : l'état civil). Même gabarit que le lot 1 (51-ecm-6e.js), évaluation APC. */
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
  function apc(situation, tache) { return { module: "Éducation à la citoyenneté de 6e", famille: "Vie familiale et sociale", agir: "Vivre en citoyen responsable dans sa famille, à l'école et dans la société", situation: situation, tache: tache }; }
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

  function pers(o, x, z, h, coul) { o.push({ f: "cylindre", c: [x, 0, z], r: h / 5, h: h * 0.7, n: 10, coul: coul }); o.push({ f: "sphere", c: [x, h * 0.7 + h / 6, z], r: h / 6, coul: "#5A3A1E" }); }

  /* ═══════════════ RANG 4 : TD 1, LA CÉRÉMONIE DE DOT AU CAMEROUN ═══════════════ */
  function dot3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [440, 6, 240], coul: "#C99A63", dessus: "#D8AE78" }];
    o.push({ f: "boite", c: [0, 6, 20], d: [200, 12, 80], coul: "#7B3F99", dessus: "#9C6BB5" });
    [[-70, 20], [-40, 20], [-10, 20]].forEach(function (p) { o.push({ f: "cylindre", c: [p[0], 12, p[1]], r: 6, h: 30, n: 10, coul: "#2E7D32" }); });
    o.push({ f: "boite", c: [40, 24, 20], d: [50, 24, 34], coul: "#F9A825", dessus: "#FBC02D" });
    o.push({ f: "cylindre", c: [85, 12, 30], r: 16, h: 18, n: 14, coul: "#8D6E63" });
    o.push({ f: "boite", c: [85, 32, 10], d: [30, 4, 22], coul: "#ECEFF1" });
    pers(o, -150, -60, 64, "#1E499B"); pers(o, -110, -60, 60, "#455A64");
    pers(o, 110, -60, 62, "#C62828"); pers(o, 150, -60, 58, "#7B3F99");
    pers(o, 0, -90, 56, "#F9A825");
    return o;
  }
  VRT_L("6e-ecm-td-dot", {
    c: "6e", m: "ecm", cle: "TD1 : La cérémonie de dot au Cameroun", titre: "TD 1 : la cérémonie de dot au Cameroun", duree: 40,
    accroche: "Samedi, Florence a assisté à la dot de sa cousine à Bertoua. Lundi, en classe, un camarade lance : « La dot, c'est quand la famille vend sa fille ! » Florence n'est pas d'accord. Qui a raison ?",
    intro: "Le débat né d'une cérémonie de dot à Bertoua te sert de fil rouge : à chaque partie, un indice t'aide à trancher entre trois idées sur la dot.",
    objectifs: ["définir la dot et décrire les étapes d'une cérémonie", "expliquer le sens et les valeurs de la dot", "distinguer la dot et le mariage civil", "repérer les dérives de la dot et proposer des attitudes responsables"],
    enquete: {
      titre: "« On vend sa fille ? »",
      svg: svg(640, 220, "Cour d'une concession pendant une cérémonie de dot : deux familles face à face, des présents sur une natte", lin("gdtC", ["#F8E6C4", "#F1DDB2"], true),
        "<rect width='640' height='220' fill='url(#gdtC)'/><rect y='150' width='640' height='70' fill='#C99A63'/><rect x='240' y='150' width='160' height='30' fill='#7B3F99'/>" +
        [255, 275, 295].map(function (x) { return "<rect x='" + x + "' y='128' width='12' height='24' rx='3' fill='#2E7D32'/>"; }).join("") + "<rect x='320' y='132' width='34' height='20' fill='#F9A825'/><ellipse cx='375' cy='146' rx='16' ry='8' fill='#8D6E63'/>" +
        perso(80, 104, "#5A3A1E", "#1E499B", "#2E3445") + perso(130, 104, "#4A2E18", "#455A64", "#2E3445") + perso(510, 104, "#6B4423", "#C62828", "#2E3445") + perso(560, 104, "#5A3A1E", "#7B3F99", "#2E3445") +
        txt(105, 210, "famille du marié", { s: 10 }) + txt(535, 210, "famille de la mariée", { s: 10 }) + bulle(180, 16, 290, "La dot, c'est vendre sa fille ?", "#F7C948")),
      legende: "À Bertoua, la famille du futur marié présente la dot à la famille de la future mariée.",
      contexte: "<p>Un camarade pense que « la dot, c'est le prix de la fille : on l'achète ». Un autre croit qu'« une femme n'est pas vraiment mariée tant que la dot n'est pas payée, même après la mairie ». Le professeur d'ECM organise un travail dirigé : interroger des parents, comparer les pratiques et en débattre.</p>",
      documents: [{ t: "Un témoignage", html: "<p>« Chez nous, la dot honore la famille de la mariée et la remercie de l'avoir élevée. Les deux familles mangent et boivent ensemble : désormais, elles sont alliées. » (un chef de famille de Bertoua)</p>" },
        { t: "La liste présentée", html: "<p>La famille du marié a apporté des boissons, des pagnes, des ustensiles de cuisine et une somme d'argent ; l'ensemble a coûté environ 450 000 F. Le futur marié gagne 150 000 F par mois.</p>" }],
      question: "Qu'est-ce que la dot, quel est son sens et quelles sont ses limites ?",
      tache: "Décris les étapes de la cérémonie, explique le sens de la dot, distingue-la du mariage civil, calcule son poids dans le budget du marié et propose une attitude responsable.",
      hypotheses: ["La dot est le prix d'achat de la fille.", "Sans dot payée, il n'y a pas de mariage, même après la mairie.", "La dot est une tradition d'alliance et de reconnaissance entre deux familles ; elle ne remplace pas le mariage civil et ne doit pas devenir un commerce."]
    },
    parties: [
      { t: "La cérémonie de dot : définition et étapes", html: def("Dot", "Ensemble de biens (boissons, pagnes, ustensiles, bétail, argent…) que la famille du futur époux remet à la famille de la future épouse lors du mariage coutumier, pour l'honorer et sceller l'alliance entre les deux familles.") +
          "<div class='methode'><b>Les grandes étapes (elles varient selon les cultures)</b><ol><li><strong>La demande</strong> : la famille du jeune homme « frappe à la porte » de la famille de la jeune fille.</li><li><strong>La présentation</strong> : la jeune fille est présentée et donne publiquement son accord.</li><li><strong>La liste</strong> : la famille de la jeune fille indique ce qu'elle attend.</li><li><strong>La remise</strong> : la famille du jeune homme apporte la dot ; on la vérifie devant les deux familles.</li><li><strong>La fête</strong> : repas, danses et bénédictions des anciens scellent l'alliance.</li></ol></div>" +
          ex("À Bertoua, la cousine de Florence a été appelée devant les deux familles ; on lui a demandé si elle acceptait le jeune homme ; elle a répondu « oui » en lui servant à boire. Sans ce consentement, la cérémonie s'arrête.", "Le moment du consentement") +
          savais("Au Cameroun, plus de 250 groupes ethniques ont chacun leurs façons de célébrer la dot : chèvres et sel chez certains peuples, pagnes et boissons chez d'autres, objets symboliques ailleurs. Mais partout, elle unit deux familles."),
        planches: [{ type: "3d", titre: "La remise de la dot", legende: "Tourne la scène : sur la natte violette, les présents de la dot — bouteilles, pagnes (bloc jaune), un panier et des ustensiles. À gauche, la famille du marié ; à droite, celle de la mariée ; au centre, la future épouse, dont l'accord est indispensable.", modele: { h: 330, rx: -16, ry: 20, echelle: 0.85, alt: "Natte violette avec des bouteilles vertes, des pagnes jaunes et un panier, deux personnages de chaque côté et un personnage au centre", objets: dot3D(), etiquettes: [{ p: [-40, 44, 20], t: "boissons", cote: "g" }, { p: [40, 38, 20], t: "pagnes", cote: "d" }, { p: [-130, 70, -60], t: "famille du marié", cote: "g" }, { p: [130, 70, -60], t: "famille de la mariée", cote: "d" }, { p: [0, 58, -90], t: "la future épouse consent", cote: "d" }] } }],
        fil: { html: "<p>Le premier camarade se trompe : la dot n'est pas un achat. La jeune fille donne publiquement son <strong>accord</strong> ; la dot <strong>honore</strong> sa famille et <strong>unit</strong> deux familles.</p>", verdicts: [[0, "rejetee", "La dot honore et unit deux familles ; elle n'achète personne."]] },
        retenir: "Dot : biens remis à la famille de la mariée ; étapes : demande, présentation (consentement), liste, remise, fête." },
      { t: "Le sens de la dot et sa place face à la loi", html: "<ul><li>La dot exprime la <strong>reconnaissance</strong> envers la famille qui a élevé la jeune fille.</li><li>Elle <strong>scelle l'alliance</strong> entre deux familles, qui se doivent désormais aide et respect.</li><li>Elle donne une <strong>valeur sociale</strong> au mariage aux yeux de la communauté.</li><li>Mais la dot <strong>n'est pas une condition</strong> du mariage civil : un mariage célébré à la mairie par l'officier d'état civil est valable, que la dot ait été versée ou non.</li></ul>" +
          def("Alliance", "Lien créé entre deux familles par le mariage de deux de leurs membres ; il entraîne des devoirs d'entraide et de respect.") +
          ex("Un couple marié à la mairie de Bertoua, dont la dot n'a pas encore été versée, est légalement marié : l'épouse et les enfants sont protégés par la loi. La dot peut être célébrée plus tard, selon la coutume.", "Mairie et dot : deux choses distinctes") +
          attention("Garder la dot, si un mariage échoue, ne donne à personne le droit de retenir une femme contre sa volonté : la liberté des personnes passe avant toute coutume."),
        planches: [P2("Ce que la dot est, ce qu'elle n'est pas", "Comprendre la dot, c'est en garder le sens et en refuser les dérives.",
          colonnes("Le sens de la dot", [{ t: "Ce qu'elle est", c: VERT, l: ["reconnaissance", "alliance des familles", "fête, partage"] }, { t: "Ce qu'elle n'est pas", c: ROUGE, l: ["un achat", "une condition", "du mariage civil"] }, { t: "Ce qui prime", c: BLEU, l: ["le consentement", "la loi", "la dignité"] }], 210, "Le sens de la dot"))],
        fil: { html: "<p>Le deuxième camarade se trompe : la dot n'est pas une condition du mariage aux yeux de la loi. Le <strong>mariage civil</strong> est valable même sans dot ; la dot a une valeur coutumière et sociale.</p>", verdicts: [[1, "rejetee", "Le mariage civil est valable sans dot ; la dot a une valeur coutumière."]] },
        retenir: "Sens : reconnaissance, alliance, valeur sociale ; la dot n'est pas une condition du mariage civil." },
      { t: "Les dérives de la dot et l'attitude responsable", html: "<ul><li><strong>Dot exorbitante</strong> : des listes trop lourdes ruinent le jeune couple ou empêchent des mariages.</li><li><strong>Marchandisation</strong> : considérer la jeune fille comme une marchandise, réclamer plus selon ses diplômes ou sa beauté.</li><li><strong>Mariage forcé ou précoce</strong> arrangé autour d'une dot : il est interdit par la loi.</li><li>Une <strong>attitude responsable</strong> : une dot symbolique et raisonnable, fixée en dialogue, qui respecte le consentement et la dignité de la femme.</li></ul>" +
          formule("poids de la dot en mois de salaire = coût de la dot ÷ salaire mensuel ; 450 000 ÷ 150 000 = 3 mois") +
          ex("La dot de la cousine de Florence a coûté 3 mois de salaire au jeune marié ; s'il avait dû payer 1 500 000 F, cela aurait représenté 10 mois de salaire, et le couple aurait commencé sa vie endetté.", "Une dot raisonnable") +
          astuce("Pour juger une coutume, pose deux questions : respecte-t-elle la liberté de chacun ? respecte-t-elle la dignité de chacun ? Si oui, elle enrichit la vie commune."),
        planches: [P2("Le TD : enquêter sur la dot", "Les étapes du travail dirigé pour étudier une coutume avec respect et esprit critique.",
          frise("La démarche du TD", [{ a: "Interroger", l: ["les anciens"], c: BLEU }, { a: "Comparer", l: ["les cultures"], c: VERT }, { a: "Calculer", l: ["le coût"], c: TERRE }, { a: "Débattre", l: ["le sens"], c: ROUGE }], 220, "Frise des étapes du TD : interroger, comparer, calculer, débattre"))],
        fil: { html: "<p>Le professeur conclut : la <strong>dot</strong> est une tradition d'alliance et de reconnaissance entre deux familles, fondée sur le consentement de la jeune fille ; elle ne remplace pas le mariage civil et ne doit jamais devenir un commerce.</p>", verdicts: [[2, "validee", "Tradition d'alliance, avec consentement ; distincte du mariage civil ; sans dérives commerciales."]] },
        retenir: "Dérives : dot exorbitante, marchandisation, mariage forcé ; attitude : dot raisonnable, consentement, dignité ; 450 000 ÷ 150 000 = 3 mois." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Dot", "biens remis par la famille du futur époux à celle de la future épouse lors du mariage coutumier."], ["Alliance", "lien créé entre deux familles par le mariage."], ["Mariage coutumier", "mariage célébré selon les traditions de la communauté."], ["Consentement", "accord libre donné par une personne."]],
          cours: [["Cite trois étapes d'une cérémonie de dot.", "La demande, la présentation (consentement de la jeune fille), la remise de la dot, la fête.", "0,25 pt × 3 + 0,25 = 1 pt"], ["Donne deux significations de la dot.", "La reconnaissance envers la famille de la mariée ; l'alliance entre les deux familles ; une valeur sociale du mariage.", "0,5 pt × 2 = 1 pt"], ["La dot est-elle une condition du mariage civil ? Justifie.", "Non : le mariage célébré à la mairie par l'officier d'état civil est valable même sans dot.", "1 pt"]],
          sf: ["Une famille réclame une dot de 1 200 000 F à un jeune homme qui gagne 120 000 F par mois. Calcule le nombre de mois de salaire nécessaires. Calcule ensuite ce que représenterait une dot réduite à 360 000 F.", "1 200 000 ÷ 120 000 = 10 mois de salaire. Dot réduite : 360 000 ÷ 120 000 = 3 mois.", "2 pts + 2 pts = 4 pts"],
          sit: "Ton grand frère veut épouser une jeune femme qu'il aime. La famille de celle-ci réclame une dot très élevée, qu'il ne peut pas payer ; les deux jeunes gens sont découragés et pensent renoncer.",
          supports: [["Un témoignage", "« La dot n'a jamais été un prix : elle honore une famille et unit deux familles. Quand on la rend trop lourde, on l'éloigne de son sens. » (un ancien)"], ["La loi", "Le mariage civil, célébré à la mairie, est valable avec ou sans dot ; il exige le libre consentement des deux époux."]],
          consignes: [["Présente le problème posé dans la situation.", "Une dot trop élevée empêche deux jeunes qui s'aiment de se marier ; ils pensent renoncer."], ["Explique, à l'aide des documents, le vrai sens de la dot et ce que dit la loi.", "La dot honore la famille de la mariée et unit deux familles ; elle n'est pas un prix. La loi ne l'exige pas : le mariage civil est valable avec ou sans dot, pourvu que les deux époux consentent librement."], ["Propose deux solutions pour aider le couple.", "1) Demander à un ancien respecté ou au chef de famille d'ouvrir le dialogue entre les deux familles pour fixer une dot raisonnable et symbolique. 2) Célébrer d'abord le mariage civil à la mairie, qui protège le couple, et organiser la dot plus tard, selon leurs moyens."]] }), retenir: "Savoir-être : respect des traditions, esprit critique et dignité de la personne." }
    ],
    denouement: { titre: "Florence avait raison", etapes: ["La dot : demande, consentement, remise, fête (indice 1).", "Reconnaissance et alliance ; pas une condition du mariage civil (indice 2).", "Refuser les dérives : 450 000 F = 3 mois de salaire, c'est raisonnable (indice 3)."],
      formules: [F("Poids de la dot", "450 000 ÷ 150 000", "3 mois de salaire"), F("Dot exorbitante", "1 500 000 ÷ 150 000", "10 mois de salaire")],
      reponse: "<p>La dot est l'ensemble des biens que la famille du futur époux remet à celle de la future épouse lors du mariage coutumier. La cérémonie suit plusieurs étapes, variables selon les cultures du Cameroun : la demande, la présentation de la jeune fille, qui donne publiquement son accord, la liste, la remise de la dot et la fête qui scelle l'alliance. La dot n'est donc pas un achat : elle exprime la reconnaissance envers la famille qui a élevé la jeune fille et unit deux familles. Elle n'est pas non plus une condition du mariage aux yeux de la loi : le mariage civil est valable avec ou sans dot. Il faut en refuser les dérives — dot exorbitante, marchandisation, mariage forcé — et préférer une dot raisonnable, fixée en dialogue : celle de la cousine de Florence a coûté 450 000 F, soit 3 mois de salaire du marié.</p>",
      transfert: "<p>Interroge un parent ou un ancien sur la façon dont la dot se fait dans ta culture : étapes, présents, sens. Compare avec un camarade d'une autre région et présente une ressemblance et une différence.</p>" },
    revision: ["<strong>Dot</strong> : biens remis à la famille de la mariée lors du mariage coutumier.", "Étapes : demande, présentation et consentement, liste, remise, fête.", "Sens : reconnaissance, alliance des familles, valeur sociale.", "La dot n'est pas une condition du mariage civil.", "Dérives : dot exorbitante, marchandisation, mariage forcé.", "Attitude responsable : dot raisonnable, consentement, dignité."],
    exo: "<p>Une dot coûte 600 000 F et le futur marié gagne 200 000 F par mois. Combien de mois de salaire représente-t-elle ? <em>(600 000 ÷ 200 000 = 3 mois.)</em></p>",
    quiz: [q("La dot est remise…", "par la famille du futur époux à celle de la future épouse", "par l'État", "par l'école", "Mariage coutumier."), q("La dot appartient au mariage…", "coutumier", "civil", "scolaire", "Tradition."), q("Pendant la cérémonie, la jeune fille…", "donne publiquement son accord", "n'a rien à dire", "doit se cacher", "Consentement."), q("La dot sert surtout à…", "honorer une famille et unir deux familles", "acheter une femme", "payer l'État", "Alliance."), q("Sans dot, le mariage civil est…", "valable", "nul", "interdit", "La loi ne l'exige pas."), q("Une dot exorbitante…", "peut ruiner le jeune couple", "est obligatoire", "est conseillée", "Dérive."), q("450 000 ÷ 150 000 = …", "3", "30", "300", "Mois de salaire."), q("Le mariage forcé autour d'une dot est…", "interdit par la loi", "autorisé", "obligatoire", "Libre consentement."), q("Les pratiques de dot au Cameroun…", "varient selon les cultures", "sont partout identiques", "n'existent plus", "Plus de 250 groupes."), q("Une attitude responsable, c'est…", "une dot raisonnable fixée en dialogue", "une dot la plus chère possible", "refuser tout dialogue", "Dignité et consentement.")],
    apc: apc("Après une cérémonie de dot, un élève affirme que la dot revient à vendre sa fille.", "Décrire la cérémonie de dot, expliquer son sens et sa place face à la loi, et repérer ses dérives.")
  });
  VRT_A("6e-ecm-td-dot", 2, "Le sens de la dot", function (el) {
    exercice(el, [["La dot est remise à la famille de ___.", ["la future épouse", "l'officier d'état civil", "l'école"], "Mariage coutumier."], ["Le moment indispensable de la cérémonie : ___.", ["le consentement de la jeune fille", "le prix le plus élevé", "le silence de la mariée"], "Sans accord, pas de mariage."], ["Un mariage à la mairie sans dot est ___.", ["valable", "interdit", "nul"], "La loi ne l'exige pas."], ["Réclamer plus selon les diplômes de la fille : ___.", ["une dérive", "une bonne pratique", "une obligation"], "Marchandisation."], ["300 000 F pour un salaire de 100 000 F : ___.", ["3 mois", "30 mois", "1 mois"], "300 000 ÷ 100 000."], ["La dot crée entre deux familles une ___.", ["alliance", "dette éternelle", "rivalité"], "Entraide et respect."]], "Question suivante", "Question");
  });

  /* ═══════════════ RANG 5 : LES DROITS ET LES DEVOIRS DES MEMBRES D'UNE FAMILLE ═══════════════ */
  function taches3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [440, 6, 240], coul: "#C99A63", dessus: "#D8AE78" }];
    o.push({ f: "boite", c: [0, 40, 80], d: [260, 80, 50], coul: "#E8DFC9", dessus: "#C62828" });
    o.push({ f: "cylindre", c: [-140, 0, -20], r: 18, h: 22, n: 14, coul: "#1E499B" });
    o.push({ f: "boite", c: [140, 18, -20], d: [50, 36, 30], coul: "#8A5A33", dessus: "#A1887F" });
    o.push({ f: "boite", c: [140, 38, -20], d: [30, 4, 20], coul: "#FFFFFF" });
    pers(o, -100, -40, 54, "#7B3F99"); pers(o, -60, -40, 62, "#1E499B");
    pers(o, 60, -40, 50, "#F9A825"); pers(o, 100, -40, 48, "#17784D");
    o.push({ f: "boite", c: [0, 60, 0], d: [6, 120, 6], coul: "#9AA3AF" });
    o.push({ f: "boite", c: [0, 118, 0], d: [160, 4, 6], coul: "#9AA3AF" });
    o.push({ f: "boite", c: [-70, 104, 0], d: [40, 6, 30], coul: BLEU });
    o.push({ f: "boite", c: [70, 104, 0], d: [40, 6, 30], coul: ROUGE });
    return o;
  }
  VRT_L("6e-ecm-droits-devoirs-famille", {
    c: "6e", m: "ecm", cle: "Les Droits et les Devoirs des membres d’une famille", titre: "Les droits et les devoirs des membres d'une famille", duree: 30,
    accroche: "À Edéa, Brenda fait la vaisselle, la lessive, la cuisine et garde ses petits frères ; son grand frère Patrick, lui, regarde la télévision. Depuis la rentrée, les notes de Brenda baissent. Est-ce juste ?",
    intro: "La situation de Brenda, à Edéa, te sert de fil rouge : à chaque partie, un indice t'aide à trancher entre trois idées sur les droits et les devoirs dans la famille.",
    objectifs: ["citer les droits et les devoirs des parents et des enfants", "expliquer que chaque droit s'accompagne d'un devoir", "repérer les situations injustes ou dangereuses dans la famille", "proposer une répartition équitable des tâches"],
    enquete: {
      titre: "Brenda fait tout",
      svg: svg(640, 220, "Cuisine familiale : une fille porte une bassine de linge et surveille deux petits enfants ; un garçon regarde la télévision", lin("gddC", ["#F3EDE2", "#E6EEF7"], true),
        "<rect width='640' height='220' fill='url(#gddC)'/><rect y='160' width='640' height='60' fill='#B5834E'/><rect x='470' y='90' width='110' height='70' rx='6' fill='#2E3445'/><rect x='478' y='98' width='94' height='54' fill='#4FA3C8'/>" +
        perso(150, 104, "#5A3A1E", "#F9A825", "#2E3445") + "<ellipse cx='150' cy='96' rx='30' ry='8' fill='#1E499B'/>" + perso(90, 130, "#6B4423", "#17784D", "#2E3445") + perso(210, 132, "#6B4423", "#C62828", "#2E3445") +
        perso(410, 110, "#4A2E18", "#1E499B", "#2E3445") + bulle(40, 16, 260, "Toujours moi qui fais tout…", "#F7C948") + bulle(360, 30, 160, "Moi, je me repose.", "#9FC5E8")),
      legende: "À Edéa, Brenda fait la lessive et garde ses petits frères pendant que Patrick regarde la télévision.",
      contexte: "<p>Patrick pense que « les tâches de la maison, c'est pour les filles ; les garçons ont le droit de se reposer ». La mère de Brenda croit que « les enfants n'ont que des devoirs ; les droits, c'est pour les adultes ». La professeure d'ECM aide la classe à y voir clair.</p>",
      documents: [{ t: "La semaine de Brenda", html: "<p>Brenda consacre 21 heures par semaine aux tâches de la maison et seulement 4 heures à ses devoirs. Patrick consacre 2 heures aux tâches et 8 heures à ses devoirs.</p>" },
        { t: "Un principe", html: "<p>Dans la famille, chacun a des droits et des devoirs : les parents protègent, nourrissent, soignent et éduquent leurs enfants ; les enfants respectent leurs parents et participent à la vie de la maison, selon leur âge et leurs forces.</p>" }],
      question: "Quels sont les droits et les devoirs de chacun dans la famille ?",
      tache: "Présente les droits et devoirs des parents et des enfants, calcule la répartition des tâches entre Brenda et Patrick, repère l'injustice et propose une répartition équitable.",
      hypotheses: ["Les tâches de la maison sont pour les filles ; les garçons ont le droit de se reposer.", "Les enfants n'ont que des devoirs ; les droits, c'est pour les adultes.", "Parents et enfants ont des droits et des devoirs ; les tâches se partagent équitablement entre filles et garçons, sans empêcher les études."]
    },
    parties: [
      { t: "Les droits et les devoirs des parents", html: "<ul><li><strong>Devoirs des parents</strong> : déclarer la naissance de l'enfant à l'état civil ; le nourrir, le loger, l'habiller ; le soigner ; l'envoyer à l'école ; le protéger contre la violence ; l'éduquer aux valeurs.</li><li><strong>Droits des parents</strong> : être respectés et obéis dans les règles justes qu'ils fixent ; être aidés par leurs enfants ; être soutenus par eux dans la vieillesse ou la maladie.</li><li>Les parents exercent ensemble l'<strong>autorité parentale</strong>, dans l'intérêt de l'enfant.</li></ul>" +
          def("Autorité parentale", "Ensemble des droits et des devoirs que la loi donne aux parents pour protéger leur enfant, veiller à sa santé, à sa sécurité, à son éducation, jusqu'à sa majorité.") +
          ex("Les parents de Brenda doivent veiller à ce qu'elle ait le temps d'étudier : l'envoyer à l'école ne suffit pas, il faut aussi lui permettre de réussir.", "Un devoir des parents") +
          attention("L'autorité parentale n'autorise pas la violence : frapper, humilier ou priver un enfant de nourriture n'est pas éduquer. La loi protège l'enfant contre les maltraitances."),
        planches: [P2("Devoirs et droits des parents", "L'autorité parentale est un ensemble de devoirs exercés dans l'intérêt de l'enfant.",
          colonnes("Les parents", [{ t: "Devoirs", c: BLEU, l: ["déclarer la naissance", "nourrir, loger, soigner", "scolariser, protéger"] }, { t: "Droits", c: VERT, l: ["respect", "aide des enfants", "soutien dans la vieillesse"] }], 200, "Devoirs et droits des parents"))],
        fil: { html: "<p>Les parents ont des <strong>devoirs</strong> envers leurs enfants : les nourrir, les soigner, les scolariser et leur laisser le temps d'étudier. Les parents de Brenda doivent veiller à ce qu'elle puisse réussir à l'école.</p>", verdicts: [] },
        retenir: "Parents : déclarer, nourrir, loger, soigner, scolariser, protéger, éduquer ; droit au respect et à l'aide des enfants." },
      { t: "Les droits et les devoirs des enfants", html: "<ul><li><strong>Droits de l'enfant</strong> : avoir un nom et une nationalité (acte de naissance) ; être nourri, soigné, logé ; aller à l'école ; être protégé de la violence et de l'exploitation ; jouer et se reposer ; être écouté.</li><li><strong>Devoirs de l'enfant</strong> : respecter ses parents et les aînés ; obéir aux règles justes de la famille ; participer aux tâches selon son âge et ses forces ; étudier ; aider ses parents âgés ou malades.</li><li>Les droits sont les <strong>mêmes</strong> pour les filles et pour les garçons ; les devoirs aussi.</li></ul>" +
          def("Équité", "Juste répartition qui donne à chacun selon ses besoins et ses forces, sans favoriser personne pour son sexe ou son rang.") +
          formule("part des tâches = heures de tâches de la personne ÷ total des heures de tâches × 100 ; Brenda : 21 ÷ (21 + 2) × 100 ≈ 91 %") +
          ex("Brenda fait environ 91 % des tâches et n'étudie que 4 heures par semaine, deux fois moins que Patrick (8 heures). Cette répartition est injuste : elle prive Brenda de son droit à l'éducation.", "La répartition actuelle") +
          savais("La Convention internationale des droits de l'enfant (1989), ratifiée par le Cameroun, reconnaît notamment le droit à l'éducation, au repos et aux loisirs, et la protection contre le travail qui nuit à la scolarité."),
        planches: [{ type: "3d", titre: "La balance des tâches", legende: "Tourne la scène : devant la maison, la famille ; à gauche, la bassine de lessive, à droite, la table de devoirs. La balance au centre rappelle que les tâches doivent être partagées équitablement entre filles et garçons, pour que chacun ait le temps d'étudier.", modele: { h: 330, rx: -16, ry: 20, echelle: 0.85, alt: "Maison, quatre personnages, une bassine bleue, une table avec un cahier et une balance à deux plateaux bleu et rouge", objets: taches3D(), etiquettes: [{ p: [-140, 22, -20], t: "tâches de la maison", cote: "g" }, { p: [140, 40, -20], t: "temps des devoirs", cote: "d" }, { p: [0, 122, 0], t: "équité", cote: "d" }] } }],
        fil: { html: "<p>Patrick se trompe : les tâches ne sont pas « pour les filles ». Garçons et filles ont les <strong>mêmes droits et les mêmes devoirs</strong> ; Brenda, qui fait 91 % des tâches, est privée de son droit à l'éducation.</p>", verdicts: [[0, "rejetee", "Filles et garçons ont les mêmes devoirs ; les tâches se partagent."]] },
        retenir: "Enfants : droit à un nom, aux soins, à l'école, à la protection, au repos ; devoirs : respect, obéissance aux règles justes, participation, études." },
      { t: "Vers une répartition équitable", html: "<div class='methode'><b>Répartir les tâches équitablement</b><ol><li>Fais la <strong>liste</strong> des tâches et leur durée par semaine.</li><li>Tiens compte de l'<strong>âge</strong> et des <strong>forces</strong> de chacun.</li><li>Partage-les sans distinction entre filles et garçons.</li><li>Vérifie que chacun garde le temps d'<strong>étudier</strong> et de se <strong>reposer</strong>.</li></ol></div>" +
          formule("répartition équitable de 23 h entre deux aînés ≈ 23 ÷ 2 ≈ 11,5 h chacun") +
          ex("Si Brenda et Patrick se partagent les 23 heures de tâches, chacun en fait environ 11,5 : Brenda récupère près de 10 heures par semaine pour étudier ou se reposer.", "Le nouveau planning de la famille") +
          astuce("Un tableau des tâches affiché dans la cuisine, avec un roulement chaque semaine, évite les disputes et rend visible le partage."),
        planches: [P2("Avant et après le partage", "Une répartition équitable rend du temps d'étude à Brenda sans surcharger Patrick.",
          colonnes("La semaine de Brenda et Patrick", [{ t: "Avant", c: ROUGE, l: ["Brenda : 21 h de tâches", "Patrick : 2 h", "Brenda ≈ 91 %"] }, { t: "Après", c: VERT, l: ["Brenda : ≈ 11,5 h", "Patrick : ≈ 11,5 h", "50 % chacun"] }, { t: "Gain", c: BLEU, l: ["≈ 10 h par semaine", "pour étudier", "et se reposer"] }], 200, "Avant et après le partage des tâches"))],
        fil: { html: "<p>La mère de Brenda se trompe aussi : les enfants ont des <strong>droits</strong>, dont celui d'étudier et de se reposer. La professeure conclut : chacun a des droits et des devoirs, et les tâches se partagent équitablement.</p>", verdicts: [[1, "rejetee", "Les enfants ont aussi des droits : éducation, protection, repos."], [2, "validee", "Droits et devoirs pour tous ; partage équitable sans distinction de sexe."]] },
        retenir: "Équité : tâches partagées selon l'âge et les forces, sans distinction fille / garçon ; 23 h ÷ 2 ≈ 11,5 h chacun." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Droit", "ce que chacun peut exiger ou faire, garanti par la loi ou la morale."], ["Devoir", "ce que chacun doit faire envers les autres."], ["Autorité parentale", "ensemble des droits et devoirs des parents pour protéger et éduquer leur enfant."], ["Équité", "juste répartition selon les besoins et les forces de chacun."]],
          cours: [["Cite deux devoirs des parents envers leurs enfants.", "Déclarer la naissance, nourrir, loger, soigner, scolariser, protéger, éduquer.", "0,5 pt × 2 = 1 pt"], ["Cite deux droits et deux devoirs de l'enfant.", "Droits : nom, soins, école, protection, repos. Devoirs : respecter ses parents, obéir aux règles justes, participer aux tâches, étudier.", "0,25 pt × 4 = 1 pt"], ["Les filles et les garçons ont-ils les mêmes droits et devoirs ?", "Oui, les mêmes droits et les mêmes devoirs.", "1 pt"]],
          sf: ["Dans une famille, Aminatou fait 18 heures de tâches par semaine et son frère 6 heures. Calcule la part d'Aminatou dans les tâches, puis le nombre d'heures de chacun si les tâches étaient partagées à égalité.", "18 ÷ (18 + 6) × 100 = 75 %. À égalité : 24 ÷ 2 = 12 heures chacun.", "2 pts + 2 pts = 4 pts"],
          sit: "Ta voisine de 12 ans ne va plus à l'école : sa famille l'envoie vendre des beignets au marché toute la journée. Elle te confie qu'elle aimerait retourner en classe.",
          supports: [["Un droit", "« Tout enfant a droit à l'éducation et doit être protégé contre tout travail qui nuit à sa scolarité ou à sa santé. » (d'après la Convention des droits de l'enfant)"], ["Un devoir des parents", "Les parents doivent scolariser leurs enfants et veiller à leur santé et à leur sécurité."]],
          consignes: [["Présente le problème posé dans la situation.", "Une fille de 12 ans est retirée de l'école pour vendre des beignets toute la journée : elle est privée de son droit à l'éducation."], ["Montre, à l'aide des documents, quels droits de la fillette ne sont pas respectés et quel devoir les parents oublient.", "Son droit à l'éducation et à la protection contre un travail qui nuit à sa scolarité ne sont pas respectés ; ses parents oublient leur devoir de la scolariser et de veiller sur sa sécurité."], ["Propose deux actions pour l'aider.", "1) En parler à un adulte de confiance (parent, enseignant, chef de quartier) pour qu'il discute avec sa famille de l'importance de l'école. 2) Avec l'école, signaler la situation aux services sociaux, qui peuvent accompagner la famille pour que la fillette retourne en classe ; elle pourrait aider au commerce seulement après l'école, sans nuire à ses études."]] }), retenir: "Savoir-être : sens de la justice, solidarité et égalité entre filles et garçons." }
    ],
    denouement: { titre: "Un planning plus juste pour Brenda", etapes: ["Les parents ont des devoirs : nourrir, soigner, scolariser (indice 1).", "Les enfants ont des droits et des devoirs, filles comme garçons : Brenda fait 91 % des tâches (indice 2).", "Partage équitable : 11,5 h chacun (indice 3)."],
      formules: [F("Part de Brenda", "21 ÷ (21 + 2) × 100", "≈ 91 %"), F("Partage équitable", "23 ÷ 2", "≈ 11,5 h chacun"), F("Temps rendu à Brenda", "21 − 11,5", "≈ 10 h par semaine")],
      reponse: "<p>Dans la famille, chacun a des droits et des devoirs. Les parents doivent déclarer la naissance de l'enfant, le nourrir, le loger, le soigner, le scolariser, le protéger et l'éduquer ; ils ont droit au respect et à l'aide de leurs enfants. Les enfants ont droit à un nom, aux soins, à l'école, à la protection et au repos ; ils doivent respecter leurs parents, obéir à leurs règles justes, participer aux tâches selon leur âge et étudier. Ces droits et ces devoirs sont les mêmes pour les filles et les garçons. Or Brenda fait 21 heures de tâches sur 23, soit environ 91 %, et n'étudie que 4 heures : c'est injuste et contraire à son droit à l'éducation. En partageant équitablement, chacun des deux aînés ferait environ 11,5 heures, et Brenda retrouverait près de 10 heures par semaine pour étudier et se reposer.</p>",
      transfert: "<p>Dresse le tableau des tâches de ta maison et de leur durée par semaine. Propose une répartition équitable entre les membres de ta famille, en tenant compte de l'âge de chacun.</p>" },
    revision: ["Parents : déclarer la naissance, nourrir, loger, soigner, scolariser, protéger.", "Parents : droit au respect et à l'aide des enfants.", "Enfants : droit au nom, aux soins, à l'école, à la protection, au repos.", "Enfants : respect, obéissance aux règles justes, participation, études.", "Mêmes droits et devoirs pour filles et garçons.", "Équité : partager selon l'âge et les forces."],
    exo: "<p>Une famille compte 30 heures de tâches par semaine, partagées entre 3 enfants. Combien d'heures chacun fait-il si le partage est égal ? <em>(30 ÷ 3 = 10 heures.)</em></p>",
    quiz: [q("Déclarer la naissance d'un enfant est un devoir…", "des parents", "de l'enfant", "de l'école", "Acte de naissance."), q("Aller à l'école est…", "un droit de l'enfant", "un privilège des garçons", "interdit", "Droit à l'éducation."), q("Respecter ses parents est…", "un devoir de l'enfant", "un droit des voisins", "facultatif", "Devoir."), q("Les tâches de la maison sont…", "à partager entre filles et garçons", "réservées aux filles", "réservées aux adultes", "Équité."), q("21 ÷ (21 + 2) × 100 ≈ …", "91 %", "21 %", "50 %", "Part de Brenda."), q("L'autorité parentale autorise…", "à protéger et éduquer, sans violence", "à frapper", "à priver de nourriture", "Intérêt de l'enfant."), q("Un enfant a droit…", "au repos et aux loisirs", "au travail toute la journée", "à rien", "Convention des droits de l'enfant."), q("23 ÷ 2 ≈ …", "11,5", "21", "2", "Partage équitable."), q("Un enfant retiré de l'école pour travailler…", "est privé d'un droit", "fait son devoir", "est protégé", "Droit à l'éducation."), q("Aider ses parents âgés est…", "un devoir des enfants", "interdit", "un droit de l'État", "Solidarité familiale.")],
    apc: apc("Une élève fait presque toutes les tâches de la maison pendant que son frère se repose, et ses notes baissent.", "Présenter les droits et devoirs des membres de la famille, repérer une injustice et proposer une répartition équitable des tâches.")
  });
  VRT_A("6e-ecm-droits-devoirs-famille", 2, "Droit ou devoir ?", function (el) {
    exercice(el, [["Aller à l'école, pour l'enfant : ___.", ["un droit", "un devoir seulement", "rien"], "Droit à l'éducation (et devoir d'étudier)."], ["Soigner son enfant malade, pour les parents : ___.", ["un devoir", "un droit", "facultatif"], "Devoir des parents."], ["Respecter ses parents, pour l'enfant : ___.", ["un devoir", "un droit", "interdit"], "Devoir."], ["Être protégé contre la violence, pour l'enfant : ___.", ["un droit", "un devoir", "un privilège"], "Droit."], ["16 h de tâches pour 2 enfants à égalité : ___.", ["8 h chacun", "16 h chacun", "4 h chacun"], "16 ÷ 2."], ["Faire la vaisselle, c'est pour ___.", ["les filles et les garçons", "les filles seulement", "les garçons seulement"], "Équité."]], "Question suivante", "Question");
  });

  /* ═══════════════ RANG 6 : DOSSIER 1, LES ÉTATS CIVILS ═══════════════ */
  function etatcivil3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [440, 6, 240], coul: "#BDBDBD", dessus: "#E0E0E0" }];
    o.push({ f: "boite", c: [-40, 30, 40], d: [180, 8, 70], coul: "#8A5A33", dessus: "#A1887F" });
    [[-120, 15], [40, 15], [-120, 65], [40, 65]].forEach(function (p) { o.push({ f: "boite", c: [p[0], 13, p[1]], d: [6, 26, 6], coul: "#6B4423" }); });
    o.push({ f: "boite", c: [-80, 40, 40], d: [50, 10, 36], coul: "#1E499B", dessus: "#3D6BC4" });
    o.push({ f: "boite", c: [-10, 35, 40], d: [36, 2, 26], coul: "#FFFFFF" });
    o.push({ f: "cylindre", c: [30, 34, 40], r: 6, h: 14, n: 10, coul: "#C62828" });
    o.push({ f: "boite", c: [160, 50, 60], d: [70, 100, 50], coul: "#78909C", dessus: "#90A4AE" });
    [20, 50, 80].forEach(function (y) { o.push({ f: "boite", c: [160, y, 34], d: [60, 2, 2], coul: "#37474F", div: false }); });
    pers(o, -40, 100, 62, "#212121");
    pers(o, -40, -40, 60, "#7B3F99"); pers(o, -5, -40, 26, "#F9A825");
    return o;
  }
  VRT_L("6e-ecm-dossier-etat-civil", {
    c: "6e", m: "ecm", cle: "Dossier1 : Les Etats civils", titre: "Dossier 1 : l'état civil et ses actes (naissance, mariage, décès)", duree: 40,
    accroche: "Pour s'inscrire au concours d'entrée dans un lycée technique, Moïse doit fournir un acte de naissance. Mais ses parents n'ont jamais déclaré sa naissance. « Sans papier, tu n'existes pas pour l'administration », lui dit le secrétaire. Comment est-ce possible ?",
    intro: "Le problème de Moïse, à Ngaoundéré, te sert de fil rouge : à chaque partie, un indice t'aide à trancher entre trois idées sur l'état civil.",
    objectifs: ["définir l'état civil et ses trois actes principaux", "décrire comment et où déclarer une naissance", "expliquer l'importance de l'acte de naissance tout au long de la vie", "constituer un dossier et calculer des délais et des proportions"],
    enquete: {
      titre: "Moïse n'a pas d'acte de naissance",
      svg: svg(640, 220, "Bureau d'un secrétariat d'établissement : un élève et sa mère devant un secrétaire qui montre un formulaire", lin("gecC", ["#E6EEF7", "#F3EDE2"], true),
        "<rect width='640' height='220' fill='url(#gecC)'/><rect y='160' width='640' height='60' fill='#BDBDBD'/><rect x='300' y='110' width='220' height='14' fill='#8A5A33'/><rect x='320' y='124' width='8' height='40' fill='#6B4423'/><rect x='490' y='124' width='8' height='40' fill='#6B4423'/>" +
        "<rect x='380' y='96' width='60' height='16' fill='#fff' stroke='#9AA3AF'/>" + txt(410, 108, "Acte ?", { s: 9, c: ROUGE }) + perso(450, 66, "#4A2E18", "#212121", "#2E3445") +
        perso(160, 104, "#5A3A1E", "#7B3F99", "#2E3445") + perso(220, 118, "#6B4423", "#1E499B", "#2E3445") + bulle(20, 16, 300, "Sans papier, tu n'existes pas !", "#F7C948")),
      legende: "Au secrétariat d'un établissement de Ngaoundéré, Moïse et sa mère découvrent qu'il leur manque un acte de naissance.",
      contexte: "<p>La mère de Moïse pense que « l'acte de naissance, c'est un simple papier, on peut s'en passer ». Moïse croit que « c'est trop tard : comme sa naissance n'a pas été déclarée à temps, il ne pourra jamais avoir d'acte ». Le club ECM décide de constituer un dossier sur l'état civil pour l'exposition de l'école.</p>",
      documents: [{ t: "La déclaration de naissance", html: "<p>Toute naissance doit être déclarée au centre d'état civil du lieu de naissance dans un délai fixé par la loi (30 jours). Passé ce délai, on peut encore obtenir un acte grâce à un jugement, dit jugement supplétif, rendu par le tribunal.</p>" },
        { t: "L'enquête de la classe", html: "<p>Sur 45 élèves de la classe, 6 n'avaient pas d'acte de naissance au début de l'année.</p>" }],
      question: "Qu'est-ce que l'état civil, à quoi servent ses actes et comment les obtenir ?",
      tache: "Définis l'état civil et ses actes, explique la déclaration de naissance et ses délais, calcule la part des élèves sans acte et propose une solution pour Moïse.",
      hypotheses: ["L'acte de naissance n'est qu'un simple papier, on peut s'en passer.", "Si la naissance n'a pas été déclarée à temps, on ne pourra jamais avoir d'acte.", "L'acte de naissance prouve l'identité de chacun et ouvre l'accès aux droits ; même en retard, on peut l'obtenir par un jugement supplétif."]
    },
    parties: [
      { t: "L'état civil et ses trois actes", html: def("État civil", "Service public qui enregistre les grands événements de la vie des personnes (naissance, mariage, décès) et ensemble des informations qui identifient une personne : nom, prénoms, date et lieu de naissance, filiation, situation de famille.") +
          "<ul><li>L'<strong>acte de naissance</strong> : il indique le nom, les prénoms, la date et le lieu de naissance, le sexe et les noms des parents.</li><li>L'<strong>acte de mariage</strong> : il constate l'union de deux époux devant l'officier d'état civil.</li><li>L'<strong>acte de décès</strong> : il constate la mort d'une personne ; il est nécessaire pour la succession.</li><li>Ces actes sont dressés par l'<strong>officier d'état civil</strong> (maire, adjoint, chef de centre) dans un <strong>centre d'état civil</strong>, et inscrits dans des <strong>registres</strong> conservés.</li></ul>" +
          ex("La famille de Moïse a reçu un acte de mariage lors du mariage civil de ses parents, mais personne n'est allé déclarer la naissance de Moïse : il n'existe aucun registre où son nom est inscrit.", "Un oubli lourd de conséquences") +
          savais("Au Cameroun, le Bureau national de l'état civil (BUNEC) organise et modernise l'état civil, notamment par l'informatisation des registres."),
        planches: [{ type: "3d", titre: "Au centre d'état civil", legende: "Tourne la scène : derrière le bureau, l'officier d'état civil (en noir) ; sur la table, le registre bleu où sont inscrits les actes, une feuille d'acte et le tampon rouge officiel ; à droite, l'armoire où les registres sont conservés. Devant, une mère vient déclarer la naissance de son bébé.", modele: { h: 330, rx: -16, ry: 22, echelle: 0.85, alt: "Bureau en bois avec un registre bleu, une feuille et un tampon rouge, une armoire grise, un officier derrière et une mère avec un enfant devant", objets: etatcivil3D(), etiquettes: [{ p: [-40, 66, 100], t: "officier d'état civil", cote: "g" }, { p: [-80, 46, 40], t: "registre", cote: "g" }, { p: [30, 48, 40], t: "tampon officiel", cote: "d" }, { p: [160, 102, 60], t: "registres conservés", cote: "d" }] } }],
        fil: { html: "<p>L'<strong>état civil</strong> enregistre la naissance, le mariage et le décès de chaque personne. Sans déclaration, le nom de Moïse ne figure dans aucun registre : pour l'administration, il n'a pas d'identité prouvée.</p>", verdicts: [] },
        retenir: "État civil : actes de naissance, de mariage, de décès ; dressés par l'officier d'état civil, conservés dans des registres." },
      { t: "Déclarer une naissance, et rattraper un oubli", html: "<div class='methode'><b>Déclarer une naissance</b><ol><li>Le père, la mère ou une personne présente à la naissance se rend au <strong>centre d'état civil</strong> du lieu de naissance.</li><li>Il présente la <strong>déclaration de naissance</strong> remise par la maternité ou le centre de santé, et les pièces d'identité des parents.</li><li>L'officier d'état civil dresse l'<strong>acte</strong> dans le registre et remet une copie.</li><li>Délai : <strong>30 jours</strong> après la naissance.</li></ol></div>" +
          def("Jugement supplétif", "Décision du tribunal qui remplace un acte d'état civil manquant (naissance non déclarée à temps) ; elle permet ensuite d'établir l'acte au centre d'état civil.") +
          formule("date limite de déclaration = date de naissance + 30 jours ; né le 3 mars → déclaré au plus tard le 2 avril") +
          ex("Pour Moïse, il n'est pas trop tard : ses parents peuvent demander au tribunal un jugement supplétif, avec des témoins de sa naissance ; l'acte sera ensuite établi au centre d'état civil.", "La solution pour Moïse") +
          attention("Un acte d'état civil est un document officiel : le falsifier (changer un âge, un nom) est un délit puni par la loi."),
        planches: [P2("Déclarer à temps ou rattraper", "Déclarer dans les 30 jours est simple ; après, il faut passer par le tribunal.",
          colonnes("Obtenir un acte de naissance", [{ t: "Dans les 30 jours", c: VERT, l: ["centre d'état civil", "déclaration de la maternité", "acte dressé"] }, { t: "Après le délai", c: TERRE, l: ["tribunal", "témoins", "jugement supplétif"] }, { t: "Ensuite", c: BLEU, l: ["acte au centre", "copies pour", "l'école, la CNI"] }], 210, "Obtenir un acte de naissance"))],
        fil: { html: "<p>Moïse se trompe : il n'est pas trop tard. Après le délai de 30 jours, un <strong>jugement supplétif</strong> du tribunal permet d'obtenir l'acte de naissance.</p>", verdicts: [[1, "rejetee", "Même en retard, le jugement supplétif permet d'obtenir l'acte."]] },
        retenir: "Déclarer dans les 30 jours au centre d'état civil ; après : jugement supplétif ; falsifier un acte est un délit." },
      { t: "À quoi sert l'acte de naissance ?", html: "<ul><li>Il prouve l'<strong>identité</strong> (nom, âge) et la <strong>nationalité</strong>.</li><li>Il est exigé pour s'inscrire à l'école et aux <strong>examens officiels</strong> (CEP, BEPC, baccalauréat), aux concours, pour obtenir la <strong>carte nationale d'identité</strong> et le passeport.</li><li>Il est nécessaire pour se <strong>marier</strong>, voter, obtenir un emploi, toucher un héritage.</li><li>Il protège l'enfant : un enfant enregistré est mieux protégé contre le travail précoce, le mariage précoce et la traite.</li></ul>" +
          formule("part des élèves sans acte = 6 ÷ 45 × 100 ≈ 13,3 %") +
          ex("Dans la classe de Moïse, environ 13 % des élèves n'avaient pas d'acte de naissance en début d'année : sans régularisation, ils ne pourraient pas s'inscrire au BEPC en 3e.", "Un problème qui concerne toute la classe") +
          astuce("Garde toujours plusieurs copies certifiées de ton acte de naissance en lieu sûr, et une photo sur le téléphone d'un parent : en cas de perte ou d'incendie, c'est précieux."),
        planches: [P2("L'acte de naissance, tout au long de la vie", "Du premier jour à l'âge adulte, l'acte de naissance ouvre l'accès aux droits.",
          frise("L'acte de naissance au fil de la vie", [{ a: "Naissance", l: ["déclaration"], c: VERT }, { a: "École", l: ["inscription"], c: BLEU }, { a: "Examens", l: ["CEP, BEPC"], c: TERRE }, { a: "CNI", l: ["identité"], c: "#7B3F99" }, { a: "Adulte", l: ["vote"], c: ROUGE }], 220, "Frise : naissance, école, examens, carte d'identité, vie adulte"))],
        fil: { html: "<p>La mère de Moïse se trompe : l'acte de naissance n'est pas « un simple papier ». Il prouve l'identité et ouvre l'accès à l'école, aux examens, à la carte d'identité et à tous les droits du citoyen.</p>", verdicts: [[0, "rejetee", "L'acte de naissance prouve l'identité et ouvre l'accès aux droits."], [2, "validee", "Il prouve l'identité ; même en retard, on l'obtient par jugement supplétif."]] },
        retenir: "Acte de naissance : identité, nationalité ; exigé pour l'école, les examens, la CNI, le mariage, le vote ; 6 ÷ 45 ≈ 13,3 % d'élèves sans acte." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["État civil", "service qui enregistre la naissance, le mariage et le décès des personnes."], ["Acte de naissance", "document officiel qui prouve l'identité, la date et le lieu de naissance et la filiation."], ["Officier d'état civil", "personne chargée de dresser les actes d'état civil."], ["Jugement supplétif", "décision du tribunal qui remplace un acte d'état civil manquant."]],
          cours: [["Cite les trois principaux actes d'état civil.", "L'acte de naissance, l'acte de mariage, l'acte de décès.", "1 pt"], ["Où et dans quel délai déclare-t-on une naissance ?", "Au centre d'état civil du lieu de naissance, dans les 30 jours.", "0,5 pt × 2 = 1 pt"], ["Cite deux situations où l'acte de naissance est exigé.", "Inscription à l'école ou aux examens (BEPC), carte nationale d'identité, passeport, mariage, emploi.", "0,5 pt × 2 = 1 pt"]],
          sf: ["Un bébé est né le 12 juin : jusqu'à quelle date peut-on déclarer sa naissance (30 jours) ? Dans une école de 360 élèves, 27 n'ont pas d'acte de naissance : calcule ce pourcentage.", "12 juin + 30 jours = 12 juillet. 27 ÷ 360 × 100 = 7,5 %.", "2 pts + 2 pts = 4 pts"],
          sit: "Dans ton village, plusieurs familles n'ont pas déclaré la naissance de leurs enfants, faute de temps ou parce que le centre d'état civil est loin. Le chef du village demande au club ECM de ton école de l'aider à sensibiliser les parents.",
          supports: [["Un constat", "Sur 80 enfants du village, 20 n'ont pas d'acte de naissance."], ["Une règle", "La naissance doit être déclarée dans les 30 jours ; après, il faut un jugement supplétif du tribunal."]],
          consignes: [["Présente le problème posé dans la situation.", "Beaucoup d'enfants du village n'ont pas d'acte de naissance, faute de déclaration ; ils risquent d'être privés de leurs droits."], ["Calcule la part des enfants sans acte et explique les conséquences pour eux.", "20 ÷ 80 × 100 = 25 % des enfants. Sans acte, ils ne pourront pas s'inscrire aux examens (CEP, BEPC), obtenir une carte d'identité, se marier légalement ni faire valoir leurs droits ; ils sont aussi moins protégés contre les abus."], ["Rédige un message de sensibilisation pour les parents (4 à 5 lignes).", "Chers parents, déclarer la naissance de votre enfant dans les 30 jours au centre d'état civil, c'est lui donner un nom et une existence officielle. Sans acte de naissance, il ne pourra ni passer ses examens, ni avoir de carte d'identité. Si le délai est passé, ne vous découragez pas : le tribunal peut délivrer un jugement supplétif. Ensemble, inscrivons tous nos enfants !"]] }), retenir: "Savoir-être : sens des responsabilités et respect des procédures officielles." }
    ],
    denouement: { titre: "Moïse aura son acte", etapes: ["L'état civil enregistre naissance, mariage, décès (indice 1).", "Déclaration dans les 30 jours ; sinon, jugement supplétif (indice 2).", "L'acte ouvre l'accès à l'école, aux examens, à la CNI ; 13,3 % d'élèves concernés (indice 3)."],
      formules: [F("Date limite de déclaration", "3 mars + 30 jours", "2 avril"), F("Élèves sans acte", "6 ÷ 45 × 100", "≈ 13,3 %")],
      reponse: "<p>L'état civil est le service public qui enregistre les grands événements de la vie — naissance, mariage, décès — dans des registres tenus par l'officier d'état civil. L'acte de naissance prouve l'identité, l'âge, la filiation et la nationalité de chacun ; il est exigé pour s'inscrire à l'école et aux examens comme le BEPC, obtenir la carte nationale d'identité, se marier, voter ou hériter : ce n'est donc pas « un simple papier ». Une naissance doit être déclarée au centre d'état civil dans les 30 jours ; un enfant né le 3 mars doit être déclaré au plus tard le 2 avril. Pour Moïse, il n'est pas trop tard : ses parents peuvent demander au tribunal un jugement supplétif, puis faire établir l'acte au centre d'état civil. Dans sa classe, 6 élèves sur 45, soit environ 13,3 %, étaient dans le même cas : un dossier du club ECM peut aider toutes ces familles.</p>",
      transfert: "<p>Vérifie avec tes parents que tu possèdes une copie de ton acte de naissance. Relève les informations qu'il contient et explique à quoi sert chacune.</p>" },
    revision: ["<strong>État civil</strong> : enregistre naissance, mariage, décès.", "Actes dressés par l'officier d'état civil, conservés dans des registres.", "Déclaration de naissance : centre d'état civil, dans les 30 jours.", "Après le délai : jugement supplétif du tribunal.", "Acte de naissance exigé pour l'école, les examens, la CNI, le mariage.", "Falsifier un acte est un délit."],
    exo: "<p>Un enfant est né le 20 août. Jusqu'à quelle date sa naissance doit-elle être déclarée ? <em>(20 août + 30 jours = 19 septembre.)</em></p>",
    quiz: [q("L'état civil enregistre…", "la naissance, le mariage et le décès", "les notes scolaires", "les récoltes", "Trois actes principaux."), q("L'acte de naissance est dressé par…", "l'officier d'état civil", "le directeur d'école", "le médecin seul", "Au centre d'état civil."), q("On déclare une naissance dans un délai de…", "30 jours", "1 an", "5 ans", "Délai légal."), q("Après le délai, on obtient l'acte grâce…", "à un jugement supplétif", "à un certificat scolaire", "à rien", "Tribunal."), q("L'acte de naissance est exigé pour…", "s'inscrire au BEPC", "acheter du pain", "jouer au football", "Examens officiels."), q("Falsifier un acte d'état civil est…", "un délit", "autorisé", "conseillé", "Puni par la loi."), q("6 ÷ 45 × 100 ≈ …", "13,3 %", "6 %", "45 %", "Élèves sans acte."), q("Le registre d'état civil sert à…", "conserver les actes", "noter les absences", "compter l'argent", "Archives officielles."), q("Un enfant sans acte de naissance…", "est moins protégé et privé de droits", "a plus de droits", "ne change rien", "Identité non prouvée."), q("Le BUNEC est…", "le Bureau national de l'état civil", "une école", "un examen", "Organise l'état civil.")],
    apc: apc("Un élève ne peut pas s'inscrire à un concours parce que sa naissance n'a jamais été déclarée.", "Définir l'état civil et ses actes, expliquer la déclaration de naissance et le jugement supplétif, et montrer l'importance de l'acte de naissance.")
  });
  VRT_A("6e-ecm-dossier-etat-civil", 2, "L'état civil en pratique", function (el) {
    exercice(el, [["Le document qui prouve ta date de naissance : ___.", ["l'acte de naissance", "le bulletin", "la carte de cantine"], "Acte d'état civil."], ["Où déclarer une naissance ? ___", ["au centre d'état civil", "au marché", "à l'église seulement"], "Officier d'état civil."], ["Né le 10 mai, déclaré au plus tard le ___.", ["9 juin", "10 mai", "10 août"], "+ 30 jours."], ["Naissance jamais déclarée, 10 ans après : ___.", ["jugement supplétif", "c'est impossible", "aucun besoin"], "Tribunal."], ["9 élèves sans acte sur 60 = ___.", ["15 %", "9 %", "6 %"], "9 ÷ 60 × 100."], ["L'acte qui constate la mort d'une personne : ___.", ["l'acte de décès", "l'acte de mariage", "l'acte de naissance"], "Nécessaire pour la succession."]], "Question suivante", "Question");
  });
})();
