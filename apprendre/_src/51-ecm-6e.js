/* Leçons GRATUITES — ECM (Éducation à la citoyenneté et à la morale) de 6e, lot 1 (09/12/2026) : rangs 1 (la notion
   d'éducation à la citoyenneté), 2 (la famille), 3 (le mariage). Même gabarit que la géographie de 6e, évaluation APC. */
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

  /* ═══════════════ RANG 1 : LA NOTION D'ÉDUCATION À LA CITOYENNETÉ ═══════════════ */
  function mat3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [440, 6, 240], coul: "#C99A63", dessus: "#D8AE78" }];
    o.push({ f: "boite", c: [0, 2, 0], d: [70, 10, 70], coul: "#B0BEC5", dessus: "#CFD8DC" });
    o.push({ f: "cylindre", c: [0, 6, 0], r: 3, h: 170, n: 10, coul: "#90A4AE" });
    o.push({ f: "boite", c: [36, 160, 0], d: [22, 40, 3], coul: "#007A33" });
    o.push({ f: "boite", c: [58, 160, 0], d: [22, 40, 3], coul: "#CE1126" });
    o.push({ f: "boite", c: [80, 160, 0], d: [22, 40, 3], coul: "#FCD116" });
    o.push({ f: "sphere", c: [58, 160, -3], r: 5, coul: "#FCD116" });
    [[-120, -60], [-80, -60], [-40, -60], [40, -60], [80, -60], [120, -60]].forEach(function (p, i) {
      o.push({ f: "cylindre", c: [p[0], 0, p[1]], r: 9, h: 34, n: 10, coul: i % 2 ? "#1E499B" : "#17784D" });
      o.push({ f: "sphere", c: [p[0], 44, p[1]], r: 9, coul: "#5A3A1E" });
    });
    return o;
  }
  VRT_L("6e-ecm-notion-citoyennete", {
    c: "6e", m: "ecm", cle: "La notion d’Education à la Citoyenneté", titre: "La notion d'éducation à la citoyenneté : être citoyen au Cameroun", duree: 30,
    accroche: "Lundi matin, au CES de Mbalmayo, pendant le lever des couleurs, Junior continue de bavarder et de marcher. « Ce n'est qu'un drapeau », dit-il. Est-ce vraiment « seulement un drapeau » ?",
    intro: "Le lever des couleurs d'un CES de Mbalmayo te sert de fil rouge : à chaque partie, un indice t'aide à trancher entre trois idées sur la citoyenneté.",
    objectifs: ["définir la citoyenneté, le citoyen et le civisme", "distinguer les droits et les devoirs du citoyen", "reconnaître les symboles de l'État du Cameroun et le respect qui leur est dû", "expliquer pourquoi l'école éduque à la citoyenneté"],
    enquete: {
      titre: "Le lever des couleurs",
      svg: svg(640, 220, "Cour d'un collège au moment du lever des couleurs : élèves en rang devant le mât, un élève qui continue de marcher", lin("geC", ["#DDEBF5", "#F1E7D6"], true),
        "<rect width='640' height='220' fill='url(#geC)'/><rect y='150' width='640' height='70' fill='#C99A63'/><rect x='318' y='30' width='5' height='124' fill='#90A4AE'/>" +
        "<rect x='323' y='34' width='18' height='34' fill='#007A33'/><rect x='341' y='34' width='18' height='34' fill='#CE1126'/><rect x='359' y='34' width='18' height='34' fill='#FCD116'/><path d='M350 46 l2 5 h5 l-4 3 l2 5 l-5 -3 l-5 3 l2 -5 l-4 -3 h5Z' fill='#FCD116'/>" +
        [120, 160, 200, 240, 400, 440, 480].map(function (x, i) { return perso(x, 108, i % 2 ? "#6B4423" : "#5A3A1E", i % 3 ? "#1E499B" : "#17784D", "#2E3445"); }).join("") + perso(570, 112, "#5A3A1E", "#C62828", "#2E3445") +
        bulle(430, 12, 200, "Ce n'est qu'un drapeau !", "#F7C948")),
      legende: "Au CES de Mbalmayo, les élèves sont au garde-à-vous pendant le lever des couleurs ; Junior, en rouge, continue de marcher.",
      contexte: "<p>Junior pense que « le drapeau n'est qu'un morceau de tissu, et la citoyenneté, c'est une affaire d'adultes qui votent ». Sa camarade Nadège croit que « être citoyen, c'est seulement avoir des droits : l'État doit tout nous donner ». Leur professeur d'ECM leur explique ce que signifie être citoyen, dès la 6e.</p>",
      documents: [{ t: "Les symboles de l'État", html: "<p>Le drapeau du Cameroun est vert, rouge et jaune, avec une étoile jaune au centre de la bande rouge. La devise est « Paix – Travail – Patrie ». L'hymne national commence par « Ô Cameroun, berceau de nos ancêtres ».</p>" },
        { t: "Un âge à retenir", html: "<p>Au Cameroun, on peut s'inscrire sur les listes électorales et voter à partir de 20 ans.</p>" }],
      question: "Qu'est-ce que la citoyenneté et pourquoi l'apprend-on dès l'école ?",
      tache: "Définis la citoyenneté et le civisme, distingue droits et devoirs, présente les symboles de l'État, puis calcule à partir de quelle année tu pourras voter.",
      hypotheses: ["Le drapeau n'est qu'un tissu ; la citoyenneté ne concerne que les adultes qui votent.", "Être citoyen, c'est seulement avoir des droits.", "La citoyenneté, c'est appartenir à une nation avec des droits et des devoirs ; elle s'apprend dès l'enfance, par le respect des symboles, des lois et des autres."]
    },
    parties: [
      { t: "Citoyen, citoyenneté, civisme", html: def("Citoyen", "Membre d'un État, qui a des droits (protection, éducation, vote à partir de 20 ans…) et des devoirs (respecter les lois, payer l'impôt, défendre la patrie…).") +
          "<ul><li>La <strong>citoyenneté</strong> est le lien qui unit une personne à son État : on est citoyen camerounais par la nationalité.</li><li>Le <strong>civisme</strong> est l'attitude du bon citoyen : respecter les lois, les biens publics et les autres, participer à la vie de la communauté.</li><li>L'<strong>éducation à la citoyenneté</strong> apprend à l'élève à connaître ses droits et ses devoirs, à respecter les institutions et à vivre ensemble.</li></ul>" +
          formule("année où l'on peut voter = année de naissance + 20 ; ex. 2014 + 20 = 2034") +
          ex("Un élève de 6e né en 2014 pourra voter à partir de 2034 ; mais il est déjà citoyen aujourd'hui : il a des droits (aller à l'école, être protégé) et des devoirs (respecter le règlement, les autres, les biens publics).", "Citoyen dès l'enfance") +
          savais("Le mot « citoyen » vient du latin <em>civis</em>, qui désignait l'habitant libre d'une cité, avec des droits et des devoirs."),
        planches: [P2("Le citoyen : droits et devoirs", "Être citoyen, c'est à la fois recevoir des droits et accomplir des devoirs.",
          colonnes("Droits et devoirs du citoyen", [{ t: "Droits", c: BLEU, l: ["éducation, santé", "protection de la loi", "vote (dès 20 ans)"] }, { t: "Devoirs", c: ROUGE, l: ["respecter les lois", "payer l'impôt", "défendre la patrie"] }, { t: "Civisme", c: VERT, l: ["respect des autres", "des biens publics", "participation"] }], 210, "Droits et devoirs du citoyen"))],
        fil: { html: "<p>Nadège se trompe : être citoyen, ce n'est pas seulement avoir des <strong>droits</strong>. Chaque droit va avec des <strong>devoirs</strong> : l'école gratuite est un droit, respecter le règlement et le matériel de l'école est un devoir.</p>", verdicts: [[1, "rejetee", "Le citoyen a des droits ET des devoirs."]] },
        retenir: "Citoyen : membre d'un État avec droits et devoirs ; civisme : attitude du bon citoyen ; on vote dès 20 ans." },
      { t: "Les symboles de l'État du Cameroun", html: "<ul><li>Le <strong>drapeau</strong> : trois bandes verticales vert, rouge, jaune, avec une étoile jaune au centre de la bande rouge.</li><li>L'<strong>hymne national</strong> : « Ô Cameroun, berceau de nos ancêtres ».</li><li>La <strong>devise</strong> : « Paix – Travail – Patrie ».</li><li>Les <strong>armoiries</strong> et le <strong>sceau</strong> de l'État.</li><li>Ces symboles représentent la nation tout entière : on leur doit le <strong>respect</strong>. Pendant le lever ou la descente des couleurs et pendant l'hymne, on s'arrête, on se tient droit et on se tait.</li></ul>" +
          def("Symbole de l'État", "Signe officiel (drapeau, hymne, devise, armoiries) qui représente la nation et rassemble tous les citoyens.") +
          ex("Au CES de Mbalmayo, chaque lundi, le lever des couleurs rassemble les 600 élèves : tous s'arrêtent, se mettent au garde-à-vous et chantent l'hymne. Ce geste montre qu'ils forment une même communauté, au-delà de leurs différences.", "Le sens du lever des couleurs") +
          attention("Manquer de respect au drapeau ou à l'hymne n'est pas un simple oubli : c'est manquer de respect à la nation et à tous ceux qui la composent."),
        planches: [{ type: "3d", titre: "Le lever des couleurs", legende: "Tourne la scène : au centre de la cour, le mât porte le drapeau vert, rouge, jaune à l'étoile jaune. Devant, les élèves sont alignés au garde-à-vous. Le lever des couleurs rassemble chaque semaine toute la communauté scolaire autour du symbole de la nation.", modele: { h: 330, rx: -16, ry: 22, echelle: 0.85, alt: "Cour avec un mât portant un drapeau vert, rouge et jaune et une rangée d'élèves", objets: mat3D(), etiquettes: [{ p: [58, 182, 0], t: "drapeau du Cameroun", cote: "d" }, { p: [0, 90, 0], t: "mât", cote: "g" }, { p: [-80, 54, -60], t: "élèves au garde-à-vous", cote: "g" }] } }],
        fil: { html: "<p>Junior se trompe : le drapeau n'est pas « qu'un tissu ». C'est un <strong>symbole de l'État</strong> qui représente toute la nation ; pendant le lever des couleurs, on s'arrête, on se tient droit et on se tait.</p>", verdicts: [[0, "rejetee", "Le drapeau est un symbole de la nation ; on lui doit le respect."]] },
        retenir: "Symboles : drapeau (vert-rouge-jaune, étoile), hymne, devise « Paix – Travail – Patrie », armoiries ; on les respecte." },
      { t: "Pourquoi éduquer à la citoyenneté dès l'école ?", html: "<ul><li>L'école est une <strong>petite société</strong> : on y apprend à vivre avec des personnes différentes, à respecter des règles (le règlement intérieur) et à prendre des responsabilités (délégué de classe, club).</li><li>L'éducation à la citoyenneté prépare l'élève à devenir un <strong>adulte responsable</strong>, qui vote, travaille, respecte les lois et participe au développement du pays.</li><li>Elle apprend aussi les valeurs du <strong>vivre-ensemble</strong> : tolérance, solidarité, respect de la diversité des cultures du Cameroun.</li></ul>" +
          def("Vivre-ensemble", "Capacité des membres d'une société à vivre en paix malgré leurs différences de langue, de religion, de région ou d'opinion.") +
          formule("part des élèves qui respectent le lever des couleurs = élèves au garde-à-vous ÷ total × 100 ; ex. 570 ÷ 600 × 100 = 95 %") +
          ex("Le club ECM a compté 570 élèves au garde-à-vous sur 600 lors du lever des couleurs : 95 %. L'objectif de la classe est d'atteindre 100 %, en expliquant le sens du geste aux 30 élèves distraits.", "Mesurer le civisme dans l'établissement") +
          astuce("Pour retenir : « Le citoyen connaît ses droits, accomplit ses devoirs et respecte les symboles. »"),
        planches: [P2("De l'élève au citoyen", "L'école prépare, pas à pas, l'enfant à devenir un citoyen responsable.",
          frise("De l'élève au citoyen", [{ a: "Élève", l: ["règlement"], c: BLEU }, { a: "Délégué", l: ["responsabilité"], c: VERT }, { a: "Jeune", l: ["engagement"], c: TERRE }, { a: "20 ans", l: ["vote"], c: ROUGE }], 220, "Frise : élève, délégué, jeune engagé, citoyen qui vote à 20 ans"))],
        fil: { html: "<p>Le professeur conclut : la <strong>citoyenneté</strong> lie chaque Camerounais à sa nation, avec des droits et des devoirs ; elle s'apprend dès l'école, par le respect des règles, des autres et des symboles de l'État.</p>", verdicts: [[2, "validee", "Droits et devoirs, respect des symboles ; la citoyenneté s'apprend dès l'enfance."]] },
        retenir: "L'école, petite société : règlement, responsabilités, vivre-ensemble ; elle prépare le citoyen de demain." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Citoyen", "membre d'un État, qui a des droits et des devoirs."], ["Civisme", "attitude du bon citoyen, qui respecte les lois, les biens publics et les autres."], ["Symbole de l'État", "signe officiel qui représente la nation (drapeau, hymne, devise, armoiries)."], ["Vivre-ensemble", "capacité à vivre en paix malgré les différences."]],
          cours: [["Décris le drapeau du Cameroun.", "Trois bandes verticales vert, rouge, jaune, avec une étoile jaune au centre de la bande rouge.", "1 pt"], ["Donne la devise du Cameroun.", "« Paix – Travail – Patrie ».", "1 pt"], ["Cite un droit et un devoir de l'élève.", "Droit : aller à l'école, être protégé, être respecté. Devoir : respecter le règlement intérieur, les enseignants, les camarades et le matériel.", "0,5 pt × 2 = 1 pt"]],
          sf: ["Un élève est né en 2013 : en quelle année pourra-t-il voter ? Dans un collège, 456 élèves sur 480 respectent le lever des couleurs : calcule ce pourcentage.", "2013 + 20 = 2033. 456 ÷ 480 × 100 = 95 %.", "2 pts + 2 pts = 4 pts"],
          sit: "Dans ton collège, pendant le lever des couleurs du lundi, plusieurs élèves continuent de bavarder, de manger ou de courir. Le surveillant général demande au club ECM de mener une campagne pour que tous respectent ce moment.",
          supports: [["Un constat", "« Lundi dernier, sur 500 élèves, 60 n'étaient pas au garde-à-vous pendant l'hymne. »"], ["Un rappel", "Le drapeau, l'hymne et la devise sont des symboles de l'État : ils représentent la nation tout entière."]],
          consignes: [["Présente le problème posé dans la situation.", "Pendant le lever des couleurs, des élèves manquent de respect aux symboles de l'État ; il faut les sensibiliser."], ["Calcule la part des élèves qui ne respectent pas ce moment et explique pourquoi il faut le respecter.", "60 ÷ 500 × 100 = 12 % des élèves. Il faut respecter ce moment, car le drapeau et l'hymne représentent la nation : les respecter, c'est respecter tous les Camerounais et montrer qu'on appartient à une même communauté."], ["Rédige le message de la campagne (4 à 5 lignes).", "Chers camarades, le lundi, pendant le lever des couleurs, le drapeau vert-rouge-jaune et l'hymne représentent notre nation tout entière. Arrêtons-nous, tenons-nous droits et chantons ensemble « Ô Cameroun, berceau de nos ancêtres ». Respecter nos symboles, c'est respecter nos familles, nos camarades et notre pays. Paix – Travail – Patrie !"]] }), retenir: "Savoir-être : respect des symboles de l'État et sens de l'appartenance nationale." }
    ],
    denouement: { titre: "Plus qu'un drapeau", etapes: ["Le citoyen a des droits et des devoirs (indice 1).", "Le drapeau est un symbole de l'État, qu'on respecte (indice 2).", "La citoyenneté s'apprend dès l'école (indice 3)."],
      formules: [F("Année du premier vote", "année de naissance + 20", "2014 + 20 = 2034"), F("Civisme mesuré", "570 ÷ 600 × 100", "95 %")],
      reponse: "<p>La citoyenneté est le lien qui unit une personne à son État. Le citoyen camerounais a des droits — aller à l'école, être protégé par la loi, voter à partir de 20 ans — et des devoirs : respecter les lois, payer l'impôt, défendre la patrie, respecter les autres et les biens publics. Le civisme est l'attitude de celui qui accomplit ces devoirs. Le drapeau vert-rouge-jaune à l'étoile jaune, l'hymne « Ô Cameroun, berceau de nos ancêtres », la devise « Paix – Travail – Patrie » et les armoiries sont les symboles de l'État : ils représentent toute la nation, et on leur doit le respect. Junior se trompe donc : ce n'est pas « qu'un drapeau ». La citoyenneté s'apprend dès l'école, petite société où l'on respecte un règlement, prend des responsabilités et apprend à vivre ensemble ; un élève né en 2014 votera en 2034, mais il est citoyen dès aujourd'hui.</p>",
      transfert: "<p>Dresse la liste de trois droits et trois devoirs que tu as à l'école et à la maison. Propose une règle de vie qui permettrait de mieux vivre ensemble dans ta classe.</p>" },
    revision: ["<strong>Citoyen</strong> : membre d'un État, avec des droits et des devoirs.", "<strong>Civisme</strong> : attitude du bon citoyen.", "Drapeau vert-rouge-jaune, étoile jaune ; hymne « Ô Cameroun, berceau de nos ancêtres ».", "Devise : « Paix – Travail – Patrie ».", "On vote au Cameroun à partir de 20 ans.", "L'école prépare au vivre-ensemble et à la citoyenneté."],
    exo: "<p>Ta sœur est née en 2009. En quelle année a-t-elle pu voter pour la première fois ? <em>(2009 + 20 = 2029.)</em></p>",
    quiz: [q("Un citoyen est…", "un membre d'un État, avec des droits et des devoirs", "seulement un adulte qui vote", "un étranger", "Dès l'enfance."), q("Le civisme, c'est…", "l'attitude du bon citoyen", "un jeu", "une matière de sport", "Respect des lois et des autres."), q("Le drapeau du Cameroun est…", "vert, rouge, jaune avec une étoile jaune", "bleu, blanc, rouge", "vert et blanc", "Étoile au centre du rouge."), q("La devise du Cameroun est…", "Paix – Travail – Patrie", "Liberté – Égalité – Fraternité", "Unité – Progrès", "Sur les documents officiels."), q("L'hymne national commence par…", "« Ô Cameroun, berceau de nos ancêtres »", "« Allons enfants »", "« Debout Congolais »", "Chanté au lever des couleurs."), q("Au Cameroun, on vote à partir de…", "20 ans", "16 ans", "30 ans", "Âge électoral."), q("2014 + 20 = …", "2034", "2024", "2044", "Premier vote."), q("Pendant l'hymne, on…", "s'arrête et se tient droit", "court", "mange", "Respect du symbole."), q("Respecter le règlement de l'école est…", "un devoir", "un droit", "facultatif", "Devoir de l'élève."), q("570 ÷ 600 × 100 = …", "95 %", "57 %", "60 %", "Civisme mesuré.")],
    apc: apc("Pendant le lever des couleurs, un élève continue de marcher en disant que « ce n'est qu'un drapeau ».", "Définir la citoyenneté et le civisme, distinguer droits et devoirs et expliquer le respect dû aux symboles de l'État.")
  });
  VRT_A("6e-ecm-notion-citoyennete", 2, "Droit, devoir ou symbole ?", function (el) {
    exercice(el, [["Aller à l'école est un ___.", ["droit", "devoir", "symbole"], "Droit à l'éducation."], ["Respecter le matériel de la classe est un ___.", ["devoir", "droit", "symbole"], "Bien commun."], ["« Paix – Travail – Patrie » est la ___.", ["devise", "hymne", "drapeau"], "Devise nationale."], ["Le drapeau vert-rouge-jaune est un ___.", ["symbole de l'État", "droit", "devoir"], "Il représente la nation."], ["Né en 2015, premier vote en ___.", ["2035", "2025", "2033"], "2015 + 20."], ["Pendant l'hymne, je ___.", ["m'arrête et me tiens droit", "continue à jouer", "parle à mon voisin"], "Respect."]], "Question suivante", "Question");
  });

  /* ═══════════════ RANG 2 : LA FAMILLE ═══════════════ */
  function famille3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [440, 6, 240], coul: "#C99A63", dessus: "#D8AE78" }];
    o.push({ f: "boite", c: [0, 40, 60], d: [200, 80, 60], coul: "#E8DFC9", dessus: "#C62828" });
    function p(x, z, h, coul) { o.push({ f: "cylindre", c: [x, 0, z], r: h / 5, h: h * 0.7, n: 10, coul: coul }); o.push({ f: "sphere", c: [x, h * 0.7 + h / 6, z], r: h / 6, coul: "#5A3A1E" }); }
    p(-150, -40, 60, "#9E9E9E"); p(-115, -40, 60, "#7B3F99");
    p(-40, -40, 66, "#1E499B"); p(-5, -40, 62, "#C62828");
    p(60, -40, 44, "#17784D"); p(90, -40, 40, "#F9A825"); p(118, -40, 34, "#1E499B");
    p(170, -40, 62, "#00897B");
    return o;
  }
  VRT_L("6e-ecm-la-famille", {
    c: "6e", m: "ecm", cle: "La Famille", titre: "La famille : formes, membres et rôles", duree: 30,
    accroche: "Pour un devoir d'ECM, Aïcha doit dessiner sa famille. Chez elle, à Ngaoundéré, vivent ses parents, ses deux frères, sa grand-mère et un oncle. Sa voisine Sandrine, elle, vit seule avec sa mère. « Ce n'est pas une vraie famille », dit un camarade. A-t-il raison ?",
    intro: "Le dessin de famille d'Aïcha te sert de fil rouge : à chaque partie, un indice t'aide à trancher entre trois idées sur la famille.",
    objectifs: ["définir la famille", "distinguer les différentes formes de famille au Cameroun", "construire et lire un arbre généalogique", "décrire les rôles des membres de la famille"],
    enquete: {
      titre: "Le dessin de famille",
      svg: svg(640, 220, "Deux dessins d'enfant : une grande famille devant une maison, et une mère avec sa fille", lin("gfC", ["#F3EDE2", "#E6EEF7"], true),
        "<rect width='640' height='220' fill='url(#gfC)'/><rect x='30' y='30' width='340' height='170' rx='8' fill='#fff' stroke='#9AA3AF'/><rect x='400' y='30' width='210' height='170' rx='8' fill='#fff' stroke='#9AA3AF'/>" +
        [60, 100, 140, 180, 220, 260, 300].map(function (x, i) { return perso(x, 96 + (i > 3 ? 14 : 0), i % 2 ? "#6B4423" : "#5A3A1E", ["#9E9E9E", "#1E499B", "#C62828", "#17784D", "#F9A825", "#1E499B", "#00897B"][i], "#2E3445"); }).join("") +
        perso(480, 96, "#5A3A1E", "#7B3F99", "#2E3445") + perso(530, 112, "#6B4423", "#F9A825", "#2E3445") + txt(200, 52, "La famille d'Aïcha", { s: 11 }) + txt(505, 52, "La famille de Sandrine", { s: 11 })),
      legende: "À gauche, la famille d'Aïcha (parents, frères, grand-mère, oncle) ; à droite, celle de Sandrine, qui vit avec sa mère.",
      contexte: "<p>Un camarade affirme qu'« une vraie famille, c'est forcément un papa, une maman et leurs enfants ». Un autre pense que « la famille, ce sont seulement les gens qui habitent sous le même toit ». La professeure d'ECM leur demande de comparer les dessins de la classe.</p>",
      documents: [{ t: "Une définition", html: "<p>La famille est un groupe de personnes unies par des liens de parenté (le sang), d'alliance (le mariage) ou d'adoption.</p>" },
        { t: "Les dessins de la classe", html: "<p>Sur 40 élèves, 14 vivent dans une famille nucléaire (parents et enfants), 20 dans une famille élargie (avec grands-parents, oncles, tantes, cousins) et 6 dans une famille monoparentale (un seul parent).</p>" }],
      question: "Qu'est-ce qu'une famille et quelles formes peut-elle prendre ?",
      tache: "Définis la famille, distingue ses formes, construis un arbre généalogique, calcule la répartition des familles de la classe et présente les rôles de chacun.",
      hypotheses: ["Une vraie famille, c'est forcément un papa, une maman et leurs enfants.", "La famille, ce sont seulement les gens qui habitent sous le même toit.", "La famille est un groupe uni par la parenté, l'alliance ou l'adoption ; elle peut être nucléaire, élargie ou monoparentale, et tous ses membres ont des rôles."]
    },
    parties: [
      { t: "Qu'est-ce qu'une famille ?", html: def("Famille", "Groupe de personnes unies par des liens de parenté (le sang), d'alliance (le mariage) ou d'adoption, qui se doivent assistance et respect.") +
          "<ul><li>Les <strong>liens de sang</strong> unissent les parents et leurs enfants, les frères et sœurs, les grands-parents et les petits-enfants.</li><li>Les <strong>liens d'alliance</strong> naissent du mariage : l'épouse, l'époux, les beaux-parents.</li><li>L'<strong>adoption</strong> crée aussi un lien de famille, reconnu par la loi.</li><li>La famille est la <strong>cellule de base</strong> de la société : c'est là que l'enfant reçoit ses premières valeurs.</li></ul>" +
          ex("La grand-mère d'Aïcha (lien de sang), sa tante par alliance, épouse de son oncle (lien de mariage) et un cousin adopté par cet oncle (lien d'adoption) font tous partie de sa famille.", "Trois sortes de liens") +
          savais("Au Cameroun, on dit souvent « mon frère » ou « ma sœur » à un cousin ou à un ami du village : dans de nombreuses cultures, la famille élargie compte autant que la famille proche."),
        planches: [P2("Trois sortes de liens familiaux", "On fait partie d'une famille par le sang, par le mariage ou par l'adoption.",
          colonnes("Les liens familiaux", [{ t: "Le sang", c: ROUGE, l: ["parents, enfants", "frères, sœurs", "grands-parents"] }, { t: "L'alliance", c: BLEU, l: ["époux, épouse", "beaux-parents", "beaux-frères"] }, { t: "L'adoption", c: VERT, l: ["enfant adopté", "reconnu par la loi"] }], 210, "Les liens familiaux"))],
        fil: { html: "<p>Le deuxième camarade se trompe : la famille ne se limite pas aux gens qui vivent sous le même toit. Le cousin qui habite au village ou la tante qui vit à Douala font aussi partie de la famille, par le <strong>sang</strong> ou l'<strong>alliance</strong>.</p>", verdicts: [[1, "rejetee", "La famille dépasse le toit : liens de sang, d'alliance et d'adoption."]] },
        retenir: "Famille : groupe uni par le sang, l'alliance (mariage) ou l'adoption ; cellule de base de la société." },
      { t: "Les formes de famille", html: "<ul><li>La <strong>famille nucléaire</strong> (ou restreinte) : le père, la mère et leurs enfants.</li><li>La <strong>famille élargie</strong> (ou étendue) : elle comprend aussi les grands-parents, oncles, tantes, cousins… Elle est très répandue au Cameroun.</li><li>La <strong>famille monoparentale</strong> : un seul parent vit avec ses enfants (après un décès, un divorce, une séparation…).</li><li>La <strong>famille polygamique</strong> : un homme, plusieurs épouses et leurs enfants ; elle est reconnue par la loi camerounaise si elle a été choisie lors du mariage civil.</li><li>La <strong>famille recomposée</strong> : un parent, son nouveau conjoint et les enfants de l'un et de l'autre.</li></ul>" +
          formule("part d'une forme de famille = nombre d'élèves concernés ÷ total × 100 ; élargie : 20 ÷ 40 × 100 = 50 % ; nucléaire : 14 ÷ 40 × 100 = 35 % ; monoparentale : 6 ÷ 40 × 100 = 15 %") +
          ex("Dans la classe d'Aïcha, la moitié des élèves (50 %) vivent dans une famille élargie, comme elle ; 35 % dans une famille nucléaire ; 15 % dans une famille monoparentale, comme Sandrine. Toutes sont de vraies familles.", "Les familles de la classe") +
          attention("Aucune forme de famille n'est « fausse » : ce qui fait la famille, ce sont les liens et le respect mutuel, pas le nombre de parents à la maison."),
        planches: [{ type: "3d", titre: "Une famille élargie devant la concession", legende: "Tourne la scène : devant la maison familiale, de gauche à droite, les grands-parents, les parents, les trois enfants, puis un oncle. C'est une famille élargie, comme celle d'Aïcha : trois générations vivent ensemble.", modele: { h: 330, rx: -14, ry: 20, echelle: 0.85, alt: "Maison au toit rouge et huit personnages de tailles différentes alignés devant", objets: famille3D(), etiquettes: [{ p: [-132, 74, -40], t: "grands-parents", cote: "g" }, { p: [-22, 80, -40], t: "parents", cote: "g" }, { p: [90, 54, -40], t: "enfants", cote: "d" }, { p: [170, 76, -40], t: "oncle", cote: "d" }] } }],
        fil: { html: "<p>Le premier camarade se trompe : « papa, maman et les enfants », c'est seulement la famille <strong>nucléaire</strong>. La famille de Sandrine, <strong>monoparentale</strong>, et celle d'Aïcha, <strong>élargie</strong>, sont de vraies familles.</p>", verdicts: [[0, "rejetee", "Il existe plusieurs formes de famille : nucléaire, élargie, monoparentale, polygamique, recomposée."]] },
        retenir: "Formes : nucléaire, élargie, monoparentale, polygamique, recomposée ; classe d'Aïcha : 50 % élargie, 35 % nucléaire, 15 % monoparentale." },
      { t: "L'arbre généalogique et les rôles de chacun", html: "<ul><li>L'<strong>arbre généalogique</strong> représente les membres d'une famille et leurs liens, de génération en génération.</li><li>Chaque personne a 2 parents, 4 grands-parents, 8 arrière-grands-parents : le nombre d'ancêtres <strong>double</strong> à chaque génération.</li><li>Les <strong>parents</strong> nourrissent, protègent, éduquent et soignent leurs enfants ; les <strong>enfants</strong> respectent et aident leurs parents ; les <strong>grands-parents</strong> transmettent la langue, les traditions et l'histoire de la famille.</li></ul>" +
          def("Génération", "Ensemble des membres d'une famille qui ont à peu près le même âge et le même rang (les grands-parents, les parents, les enfants…) ; l'écart entre deux générations est d'environ 25 à 30 ans.") +
          formule("nombre d'ancêtres d'une génération = 2 × nombre de la génération précédente : 2 → 4 → 8 → 16") +
          ex("Aïcha a 2 parents, 4 grands-parents et 8 arrière-grands-parents : en remontant 4 générations, elle compte 2 + 4 + 8 + 16 = 30 ancêtres directs.", "Remonter son arbre") +
          astuce("Dans un arbre généalogique, on place les plus anciens en haut et les plus jeunes en bas, chaque couple relié par un trait horizontal et ses enfants par des traits verticaux."),
        planches: [P2("L'arbre généalogique d'Aïcha", "À chaque génération en remontant, le nombre d'ancêtres double.",
          colonnes("Les générations d'Aïcha", [{ t: "Arrière-grands-parents", c: GRIS, l: ["8 personnes"] }, { t: "Grands-parents", c: TERRE, l: ["4 personnes", "dont sa grand-mère"] }, { t: "Parents", c: BLEU, l: ["2 personnes", "+ oncles, tantes"] }, { t: "Aïcha", c: VERT, l: ["et ses 2 frères", "(même génération)"] }], 200, "Les générations de la famille d'Aïcha"))],
        fil: { html: "<p>La professeure conclut : la <strong>famille</strong> est un groupe uni par le sang, l'alliance ou l'adoption ; elle prend plusieurs formes, toutes respectables, et chacun de ses membres a un rôle. La famille de Sandrine est une vraie famille.</p>", verdicts: [[2, "validee", "Parenté, alliance, adoption ; plusieurs formes ; des rôles pour chacun."]] },
        retenir: "Arbre généalogique : 2 parents, 4 grands-parents, 8 arrière-grands-parents ; parents : nourrir, protéger, éduquer ; enfants : respect et aide." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Famille", "groupe de personnes unies par la parenté, l'alliance ou l'adoption."], ["Famille nucléaire", "famille formée du père, de la mère et de leurs enfants."], ["Famille élargie", "famille qui comprend aussi les grands-parents, oncles, tantes, cousins."], ["Famille monoparentale", "famille où un seul parent vit avec ses enfants."]],
          cours: [["Cite les trois sortes de liens qui créent une famille.", "Le sang (parenté), l'alliance (mariage), l'adoption.", "1 pt"], ["Cite trois formes de famille.", "Nucléaire, élargie, monoparentale (aussi : polygamique, recomposée).", "0,25 pt × 3 + 0,25 = 1 pt"], ["Donne un rôle des parents et un devoir des enfants.", "Parents : nourrir, protéger, éduquer, soigner. Enfants : respecter et aider leurs parents.", "0,5 pt × 2 = 1 pt"]],
          sf: ["Dans une classe de 50 élèves, 25 vivent dans une famille élargie, 18 dans une famille nucléaire et 7 dans une famille monoparentale. Calcule les pourcentages. Combien d'arrière-arrière-grands-parents a une personne ?", "Élargie : 25 ÷ 50 × 100 = 50 % ; nucléaire : 36 % ; monoparentale : 14 % (total 100 %). Arrière-arrière-grands-parents : 2 × 8 = 16.", "2 pts + 2 pts = 4 pts"],
          sit: "Dans ta classe, un élève se moque de Paul, qui vit avec sa grand-mère depuis le décès de ses parents : « Tu n'as pas de vraie famille ! » Paul est triste. Le professeur principal te demande d'intervenir.",
          supports: [["Une définition", "« La famille est un groupe de personnes unies par des liens de parenté, d'alliance ou d'adoption, qui se doivent assistance et respect. »"], ["Un constat", "Dans la classe, sur 40 élèves, 9 ne vivent pas avec leurs deux parents."]],
          consignes: [["Présente le problème posé dans la situation.", "Un élève se moque de Paul, qui vit avec sa grand-mère, en disant qu'il n'a pas de vraie famille ; Paul est blessé."], ["Montre, à l'aide des documents, que Paul a une vraie famille, et calcule la part des élèves qui ne vivent pas avec leurs deux parents.", "Paul et sa grand-mère sont unis par un lien de parenté (le sang) et elle prend soin de lui : c'est une famille. 9 ÷ 40 × 100 = 22,5 % des élèves de la classe ne vivent pas avec leurs deux parents : c'est fréquent et cela ne rend pas leur famille moins vraie."], ["Rédige ce que tu dirais au camarade moqueur (4 à 5 lignes).", "Ta moquerie est injuste et blessante. Une famille, ce sont des personnes unies par le sang, le mariage ou l'adoption, qui s'aident et se respectent : Paul et sa grand-mère forment une vraie famille. Dans notre classe, près d'un élève sur quatre ne vit pas avec ses deux parents. Respectons toutes les familles et excuse-toi auprès de Paul."]] }), retenir: "Savoir-être : respect de toutes les familles et solidarité envers les camarades." }
    ],
    denouement: { titre: "Toutes de vraies familles", etapes: ["La famille : sang, alliance, adoption (indice 1).", "Formes nucléaire, élargie, monoparentale… : 50 %, 35 %, 15 % (indice 2).", "Arbre généalogique et rôles de chacun (indice 3)."],
      formules: [F("Familles élargies de la classe", "20 ÷ 40 × 100", "50 %"), F("Familles monoparentales", "6 ÷ 40 × 100", "15 %"), F("Ancêtres sur 4 générations", "2 + 4 + 8 + 16", "30")],
      reponse: "<p>La famille est un groupe de personnes unies par des liens de parenté, d'alliance (le mariage) ou d'adoption, qui se doivent assistance et respect ; c'est la cellule de base de la société. Elle prend plusieurs formes : nucléaire (père, mère, enfants), élargie (avec grands-parents, oncles, tantes, cousins), monoparentale (un seul parent), polygamique ou recomposée. Dans la classe d'Aïcha, 50 % des élèves vivent dans une famille élargie, 35 % dans une famille nucléaire et 15 % dans une famille monoparentale : toutes sont de vraies familles, et le camarade a donc tort à propos de Sandrine. L'arbre généalogique montre les liens entre les générations : chacun a 2 parents, 4 grands-parents, 8 arrière-grands-parents. Dans la famille, les parents nourrissent, protègent et éduquent ; les enfants respectent et aident ; les grands-parents transmettent la langue et les traditions.</p>",
      transfert: "<p>Construis l'arbre généalogique de ta famille sur trois générations (tes grands-parents, tes parents, toi et tes frères et sœurs). Indique la forme de ta famille et le rôle de deux de ses membres.</p>" },
    revision: ["<strong>Famille</strong> : liens de sang, d'alliance, d'adoption.", "Formes : nucléaire, élargie, monoparentale, polygamique, recomposée.", "Toutes les formes de famille sont respectables.", "Arbre généalogique : 2, 4, 8, 16 ancêtres par génération.", "Parents : nourrir, protéger, éduquer ; enfants : respecter et aider.", "Grands-parents : transmettre langue, traditions, histoire."],
    exo: "<p>Sur 30 élèves, 12 vivent dans une famille nucléaire. Quel pourcentage cela représente-t-il ? <em>(12 ÷ 30 × 100 = 40 %.)</em></p>",
    quiz: [q("La famille est un groupe uni par…", "le sang, l'alliance ou l'adoption", "seulement le même toit", "le même métier", "Trois sortes de liens."), q("Une famille nucléaire comprend…", "le père, la mère et leurs enfants", "les grands-parents seulement", "tout le village", "Famille restreinte."), q("Une famille élargie comprend aussi…", "grands-parents, oncles, tantes, cousins", "les voisins", "les enseignants", "Très répandue au Cameroun."), q("Une famille monoparentale a…", "un seul parent", "deux parents", "aucun enfant", "Après un décès, une séparation…"), q("Le mariage crée un lien…", "d'alliance", "de sang", "d'adoption", "Époux, beaux-parents."), q("20 ÷ 40 × 100 = …", "50 %", "20 %", "40 %", "Familles élargies."), q("Chaque personne a … grands-parents.", "4", "2", "8", "Le nombre double."), q("Les grands-parents transmettent…", "la langue et les traditions", "les devoirs de maths", "rien", "Mémoire de la famille."), q("Une famille avec un seul parent est…", "une vraie famille", "une fausse famille", "interdite", "Toutes les formes sont respectables."), q("Dans un arbre généalogique, les plus anciens sont…", "en haut", "en bas", "à droite", "Convention.")],
    apc: apc("Un élève affirme qu'une famille sans papa et maman réunis n'est pas une vraie famille.", "Définir la famille, distinguer ses formes, construire un arbre généalogique et respecter toutes les familles.")
  });
  VRT_A("6e-ecm-la-famille", 2, "Quelle forme de famille ?", function (el) {
    exercice(el, [["Papa, maman et trois enfants : famille ___.", ["nucléaire", "élargie", "monoparentale"], "Famille restreinte."], ["Maman seule avec deux enfants : famille ___.", ["monoparentale", "nucléaire", "polygamique"], "Un seul parent."], ["Grands-parents, parents, oncles et cousins ensemble : famille ___.", ["élargie", "nucléaire", "recomposée"], "Plusieurs générations."], ["Lien entre une épouse et sa belle-mère : ___.", ["alliance", "sang", "adoption"], "Par le mariage."], ["15 sur 60 élèves = ___.", ["25 %", "15 %", "40 %"], "15 ÷ 60 × 100."], ["Arrière-grands-parents d'une personne : ___.", ["8", "4", "16"], "2 × 4."]], "Famille suivante", "Famille");
  });

  /* ═══════════════ RANG 3 : LE MARIAGE ═══════════════ */
  function mairie3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [440, 6, 240], coul: "#BDBDBD", dessus: "#E0E0E0" }];
    o.push({ f: "boite", c: [0, 30, 40], d: [160, 8, 60], coul: "#8A5A33", dessus: "#A1887F" });
    [[-70, 20], [70, 20], [-70, 60], [70, 60]].forEach(function (p) { o.push({ f: "boite", c: [p[0], 13, p[1]], d: [6, 26, 6], coul: "#6B4423" }); });
    o.push({ f: "boite", c: [30, 35, 40], d: [40, 2, 28], coul: "#FFFFFF" });
    o.push({ f: "boite", c: [-30, 38, 40], d: [24, 8, 16], coul: "#1E499B" });
    function p(x, z, h, coul) { o.push({ f: "cylindre", c: [x, 0, z], r: h / 5, h: h * 0.7, n: 10, coul: coul }); o.push({ f: "sphere", c: [x, h * 0.7 + h / 6, z], r: h / 6, coul: "#5A3A1E" }); }
    p(0, 90, 64, "#212121");
    p(-30, -30, 62, "#263238"); p(5, -30, 60, "#FFFFFF");
    p(-120, -30, 58, "#17784D"); p(120, -30, 58, "#C62828");
    o.push({ f: "boite", c: [-24, 80, 118], d: [24, 40, 3], coul: "#007A33" }); o.push({ f: "boite", c: [0, 80, 118], d: [24, 40, 3], coul: "#CE1126" }); o.push({ f: "boite", c: [24, 80, 118], d: [24, 40, 3], coul: "#FCD116" }); o.push({ f: "sphere", c: [0, 80, 116], r: 5, coul: "#FCD116" });
    return o;
  }
  VRT_L("6e-ecm-le-mariage", {
    c: "6e", m: "ecm", cle: "Le Mariage", titre: "Le mariage : formes, conditions et effets", duree: 30,
    accroche: "La grande sœur d'Ebenezer se marie samedi à la mairie de Bafang, puis à l'église, après la cérémonie coutumière du mois dernier. « Pourquoi trois mariages ? », demande Ebenezer. Lequel compte vraiment aux yeux de la loi ?",
    intro: "Le mariage de la sœur d'Ebenezer te sert de fil rouge : à chaque partie, un indice t'aide à trancher entre trois idées sur le mariage.",
    objectifs: ["définir le mariage", "distinguer le mariage civil, coutumier et religieux", "connaître les conditions du mariage, dont le libre consentement", "décrire les effets du mariage : droits et devoirs des époux, actes d'état civil"],
    enquete: {
      titre: "Pourquoi trois cérémonies ?",
      svg: svg(640, 220, "Trois scènes : une cérémonie coutumière dans une concession, une salle de mairie avec l'officier d'état civil, une église", lin("gmaC", ["#F3EDE2", "#E6EEF7"], true),
        "<rect width='640' height='220' fill='url(#gmaC)'/><rect x='20' y='40' width='190' height='160' rx='8' fill='#F2E2B8'/><rect x='225' y='40' width='190' height='160' rx='8' fill='#E0E6EE'/><rect x='430' y='40' width='190' height='160' rx='8' fill='#EDE7F6'/>" +
        txt(115, 60, "Coutumier", { s: 12 }) + txt(320, 60, "Civil (mairie)", { s: 12 }) + txt(525, 60, "Religieux", { s: 12 }) +
        perso(85, 112, "#5A3A1E", "#7B3F99", "#2E3445") + perso(140, 112, "#6B4423", "#C62828", "#2E3445") + "<rect x='280' y='150' width='80' height='10' fill='#8A5A33'/>" + perso(300, 112, "#5A3A1E", "#263238", "#2E3445") + perso(345, 112, "#6B4423", "#FFFFFF", "#2E3445") +
        "<path d='M525 70 v20 m-8 -12 h16' stroke='#7B3F99' stroke-width='3'/>" + perso(505, 116, "#5A3A1E", "#263238", "#2E3445") + perso(550, 116, "#6B4423", "#FFFFFF", "#2E3445") + bulle(200, 6, 240, "Lequel compte pour la loi ?", "#F7C948")),
      legende: "Les trois cérémonies du mariage de la sœur d'Ebenezer : coutumière, civile et religieuse.",
      contexte: "<p>Ebenezer pense que « le vrai mariage, c'est la fête coutumière avec la dot ; le reste est inutile ». Son cousin croit que « les parents peuvent marier leur fille à qui ils veulent, même si elle refuse ». Leur oncle, officier d'état civil à la mairie, leur explique ce que dit la loi.</p>",
      documents: [{ t: "Le rôle de l'officier d'état civil", html: "<p>À la mairie, l'officier d'état civil célèbre le mariage, demande à chacun des futurs époux s'il veut se marier, puis dresse l'acte de mariage. Le couple reçoit un acte de mariage et peut demander un livret de famille.</p>" },
        { t: "Une enquête de la classe", html: "<p>Sur 40 élèves interrogés, 28 disent que leurs parents sont mariés à la mairie ; les 12 autres, seulement à la coutume ou à l'église, ou non mariés.</p>" }],
      question: "Qu'est-ce que le mariage, quelles sont ses formes, ses conditions et ses effets ?",
      tache: "Définis le mariage, distingue ses trois formes, explique la condition du libre consentement, calcule la part des mariages civils de l'enquête et décris les effets du mariage.",
      hypotheses: ["Le vrai mariage, c'est la cérémonie coutumière ; le reste est inutile.", "Les parents peuvent marier leurs enfants sans leur accord.", "Le mariage est l'union d'un homme et d'une femme, librement consentie ; seul le mariage civil, célébré par l'officier d'état civil, produit tous ses effets aux yeux de la loi."]
    },
    parties: [
      { t: "Qu'est-ce que le mariage ? Ses trois formes", html: def("Mariage", "Union légale d'un homme et d'une femme, librement consentie, qui crée entre eux des droits et des devoirs et fonde une famille.") +
          "<ul><li>Le <strong>mariage coutumier</strong> : il se fait selon les traditions de la communauté, souvent avec la remise de la <strong>dot</strong> à la famille de la mariée.</li><li>Le <strong>mariage civil</strong> : il est célébré à la mairie (ou au centre d'état civil) par l'<strong>officier d'état civil</strong>, qui dresse l'<strong>acte de mariage</strong>.</li><li>Le <strong>mariage religieux</strong> : il est célébré à l'église, au temple ou à la mosquée, selon la foi des époux.</li><li>Au Cameroun, beaucoup de couples font les trois cérémonies ; mais c'est le <strong>mariage civil</strong> qui produit tous ses effets aux yeux de la loi (acte de mariage, protection des époux et des enfants).</li></ul>" +
          formule("part des parents mariés civilement = 28 ÷ 40 × 100 = 70 %") +
          ex("Dans l'enquête de la classe, 70 % des élèves ont des parents mariés à la mairie ; pour les 30 % restants, la loi protège moins bien l'épouse et les enfants (succession, pension) que si le mariage avait été enregistré à l'état civil.", "Ce que révèle l'enquête") +
          savais("La dot est une tradition importante dans de nombreuses cultures camerounaises : elle honore la famille de la mariée et scelle l'alliance entre les deux familles. Elle fera l'objet du TD de la leçon suivante."),
        planches: [P2("Trois formes de mariage", "Les trois cérémonies se complètent ; seule la mairie donne au mariage tous ses effets juridiques.",
          colonnes("Les formes du mariage", [{ t: "Coutumier", c: TERRE, l: ["selon la tradition", "remise de la dot", "union des familles"] }, { t: "Civil", c: BLEU, l: ["à la mairie", "officier d'état civil", "acte de mariage"] }, { t: "Religieux", c: "#7B3F99", l: ["église, temple", "ou mosquée", "selon la foi"] }], 210, "Les trois formes du mariage"))],
        fil: { html: "<p>Ebenezer se trompe : la cérémonie coutumière est précieuse, mais c'est le <strong>mariage civil</strong>, célébré par l'officier d'état civil, qui produit tous ses effets aux yeux de la loi.</p>", verdicts: [[0, "rejetee", "La coutume compte, mais la loi reconnaît pleinement le mariage civil."]] },
        retenir: "Mariage : union légale, librement consentie ; formes coutumière, civile, religieuse ; le mariage civil produit tous les effets juridiques." },
      { t: "Les conditions du mariage", html: "<ul><li>Le <strong>consentement libre</strong> des deux futurs époux : chacun doit dire « oui » de lui-même, devant l'officier d'état civil.</li><li>Un <strong>âge minimal</strong> fixé par la loi : on ne marie pas des enfants.</li><li>L'absence de <strong>lien de parenté</strong> proche entre les futurs époux (on ne se marie pas avec son frère, sa sœur, son cousin germain selon les règles…).</li><li>Les <strong>pièces d'état civil</strong> (actes de naissance, certificats) et la <strong>publication</strong> du projet de mariage, pour que toute personne qui connaîtrait un empêchement puisse le signaler.</li></ul>" +
          def("Mariage forcé", "Mariage imposé à une personne sans son libre consentement. Au Cameroun, la loi punit le fait de contraindre une personne à se marier (Code pénal de 2016).") +
          ex("Si une jeune fille de Bafang refuse le mari choisi par sa famille, l'officier d'état civil ne peut pas célébrer le mariage : sans son « oui » libre, il n'y a pas de mariage.", "Pas de mariage sans « oui »") +
          attention("Le mariage précoce et le mariage forcé privent souvent les jeunes filles d'école et mettent leur santé en danger. Une élève menacée doit en parler à un adulte de confiance, au chef d'établissement ou aux services sociaux."),
        planches: [{ type: "3d", titre: "Le mariage civil à la mairie", legende: "Tourne la scène : derrière la table, l'officier d'état civil (en noir) célèbre le mariage, avec le drapeau du Cameroun derrière lui ; sur la table, le registre d'état civil et le livret de famille. Devant, les deux époux disent librement « oui » ; de chaque côté, leurs témoins.", modele: { h: 330, rx: -16, ry: 24, echelle: 0.85, alt: "Table en bois avec un registre et un livret bleu, un officier derrière, deux mariés et deux témoins devant, un drapeau vert", objets: mairie3D(), etiquettes: [{ p: [0, 66, 90], t: "officier d'état civil", cote: "d" }, { p: [30, 38, 40], t: "registre d'état civil", cote: "d" }, { p: [-12, 60, -30], t: "les époux disent « oui »", cote: "g" }, { p: [-120, 60, -30], t: "témoin", cote: "g" }] } }],
        fil: { html: "<p>Le cousin se trompe : les parents ne peuvent pas marier leurs enfants contre leur volonté. Le <strong>libre consentement</strong> des deux époux est la première condition du mariage, et le mariage forcé est puni par la loi.</p>", verdicts: [[1, "rejetee", "Le libre consentement est obligatoire ; le mariage forcé est puni par la loi."]] },
        retenir: "Conditions : libre consentement, âge minimal légal, absence de parenté proche, pièces d'état civil et publication." },
      { t: "Les effets du mariage", html: "<ul><li>Les époux se doivent mutuellement <strong>respect, fidélité, secours et assistance</strong>.</li><li>Ils contribuent ensemble aux <strong>charges du ménage</strong> et à l'<strong>éducation des enfants</strong>.</li><li>Le mariage civil donne un <strong>acte de mariage</strong> et permet d'obtenir un <strong>livret de famille</strong>, où sont inscrits les naissances des enfants : ces documents protègent les droits de l'épouse, de l'époux et des enfants (filiation, succession, allocations).</li><li>Le mariage crée des liens d'<strong>alliance</strong> entre les deux familles.</li></ul>" +
          def("Livret de famille", "Document remis aux époux après le mariage civil, où sont inscrits le mariage, puis les naissances (et les décès) des membres de la famille.") +
          ex("Grâce à l'acte de mariage et au livret de famille, la sœur d'Ebenezer et ses futurs enfants seront protégés : en cas de décès de son mari, elle pourra faire valoir ses droits à la succession.", "Pourquoi passer par la mairie ?") +
          astuce("Pour retenir les devoirs des époux : « R.F.S.A. » — Respect, Fidélité, Secours, Assistance."),
        planches: [P2("Les effets du mariage civil", "Le mariage crée des droits et des devoirs, et des documents qui protègent toute la famille.",
          colonnes("Les effets du mariage", [{ t: "Entre époux", c: ROUGE, l: ["respect, fidélité", "secours, assistance"] }, { t: "Pour les enfants", c: VERT, l: ["éducation", "filiation protégée"] }, { t: "Documents", c: BLEU, l: ["acte de mariage", "livret de famille"] }, { t: "Familles", c: TERRE, l: ["liens d'alliance", "solidarité"] }], 200, "Les effets du mariage"))],
        fil: { html: "<p>L'oncle conclut : le <strong>mariage</strong> est l'union libre d'un homme et d'une femme ; les cérémonies coutumière et religieuse ont leur valeur, mais seul le <strong>mariage civil</strong> donne l'acte de mariage et la pleine protection de la loi.</p>", verdicts: [[2, "validee", "Union librement consentie ; le mariage civil produit tous les effets juridiques."]] },
        retenir: "Effets : respect, fidélité, secours, assistance ; charges et éducation partagées ; acte de mariage et livret de famille." },
      { t: "Entraînement au format de l'examen", html: evalApc({ defs: [["Mariage", "union légale d'un homme et d'une femme, librement consentie."], ["Mariage civil", "mariage célébré à la mairie par l'officier d'état civil."], ["Dot", "biens remis à la famille de la mariée lors du mariage coutumier."], ["Livret de famille", "document où sont inscrits le mariage et les naissances de la famille."]],
          cours: [["Cite les trois formes de mariage pratiquées au Cameroun.", "Le mariage coutumier, le mariage civil, le mariage religieux.", "1 pt"], ["Quelle est la première condition du mariage ?", "Le libre consentement des deux futurs époux.", "1 pt"], ["Cite deux devoirs des époux.", "Respect, fidélité, secours, assistance ; contribuer aux charges du ménage et à l'éducation des enfants.", "0,5 pt × 2 = 1 pt"]],
          sf: ["Dans une enquête, 36 élèves sur 48 disent que leurs parents sont mariés civilement. Calcule ce pourcentage, puis le nombre d'élèves dont les parents ne le sont pas.", "36 ÷ 48 × 100 = 75 % ; 48 − 36 = 12 élèves.", "2 pts + 2 pts = 4 pts"],
          sit: "Ta camarade Halima, 14 ans, élève de 6e, t'annonce en pleurant que sa famille veut la marier pendant les vacances à un homme qu'elle ne connaît pas. Elle veut continuer ses études.",
          supports: [["La loi", "Le mariage exige le libre consentement des deux époux ; la loi camerounaise punit le fait de contraindre une personne à se marier."], ["Une conséquence", "« Les filles mariées très jeunes quittent souvent l'école et courent de grands risques pour leur santé. »"]],
          consignes: [["Présente le problème posé dans la situation.", "Halima, 14 ans, risque d'être mariée de force pendant les vacances, sans son consentement, et de devoir quitter l'école."], ["Montre, à l'aide des documents, pourquoi ce projet est contraire à la loi et dangereux pour Halima.", "Sans son libre consentement, il ne peut pas y avoir de mariage : contraindre Halima à se marier est puni par la loi. De plus, un mariage si précoce l'obligerait à quitter l'école et mettrait sa santé en danger."], ["Propose deux actions concrètes pour aider Halima.", "1) L'accompagner pour en parler à un adulte de confiance : le professeur principal, le conseiller d'orientation ou le chef d'établissement, qui peut alerter les services sociaux. 2) Expliquer avec elle à sa famille, avec l'aide de l'école, l'importance de ses études et ce que dit la loi sur le libre consentement."]] }), retenir: "Savoir-être : respect du libre choix de chacun et solidarité envers les camarades en danger." }
    ],
    denouement: { titre: "Trois cérémonies, un seul acte de mariage", etapes: ["Trois formes : coutumier, civil, religieux ; 70 % de mariages civils dans l'enquête (indice 1).", "Pas de mariage sans libre consentement (indice 2).", "Le mariage civil donne l'acte de mariage et le livret de famille (indice 3)."],
      formules: [F("Parents mariés civilement", "28 ÷ 40 × 100", "70 %"), F("Autres situations", "100 % − 70 %", "30 %")],
      reponse: "<p>Le mariage est l'union légale d'un homme et d'une femme, librement consentie, qui fonde une famille. Au Cameroun, il prend trois formes, souvent réunies : le mariage coutumier, selon les traditions et avec la dot ; le mariage civil, célébré à la mairie par l'officier d'état civil ; le mariage religieux, à l'église, au temple ou à la mosquée. C'est le mariage civil qui produit tous ses effets aux yeux de la loi : dans l'enquête de la classe, 70 % des parents sont mariés civilement. La première condition du mariage est le libre consentement des deux époux : personne ne peut être marié de force, et la loi punit le mariage forcé ; il faut aussi l'âge légal, l'absence de parenté proche et les pièces d'état civil. Le mariage crée des devoirs entre les époux — respect, fidélité, secours, assistance —, les charge ensemble de l'éducation des enfants et leur donne un acte de mariage et un livret de famille, qui protègent toute la famille.</p>",
      transfert: "<p>Demande à tes parents ou à un adulte de ta famille quelles cérémonies de mariage ils ont faites et quels documents ils ont reçus. Explique ce que chaque document apporte à la famille.</p>" },
    revision: ["<strong>Mariage</strong> : union légale d'un homme et d'une femme, librement consentie.", "Trois formes : coutumier (dot), civil (mairie), religieux.", "Le mariage civil produit tous les effets juridiques.", "Conditions : consentement libre, âge légal, pas de parenté proche, pièces d'état civil.", "Le mariage forcé est puni par la loi.", "Effets : respect, fidélité, secours, assistance ; acte de mariage, livret de famille."],
    exo: "<p>Sur 25 couples d'un quartier, 15 sont mariés civilement. Quel pourcentage cela représente-t-il ? <em>(15 ÷ 25 × 100 = 60 %.)</em></p>",
    quiz: [q("Le mariage est…", "une union librement consentie", "une obligation imposée par les parents", "un contrat entre deux villages seulement", "Libre consentement."), q("Le mariage civil est célébré…", "à la mairie par l'officier d'état civil", "au marché", "à l'école", "Centre d'état civil."), q("La dot appartient surtout au mariage…", "coutumier", "civil", "religieux", "Tradition."), q("Le mariage qui produit tous les effets juridiques est…", "le mariage civil", "le mariage coutumier seul", "la fête", "Acte de mariage."), q("La première condition du mariage est…", "le libre consentement des époux", "la richesse", "l'accord du village seulement", "Chacun dit « oui »."), q("Le mariage forcé est…", "puni par la loi", "autorisé", "obligatoire", "Code pénal."), q("Après le mariage civil, on peut obtenir…", "un livret de famille", "un bulletin scolaire", "un permis de conduire", "Naissances inscrites."), q("Les époux se doivent…", "respect, fidélité, secours, assistance", "rien", "de l'argent seulement", "R.F.S.A."), q("28 ÷ 40 × 100 = …", "70 %", "28 %", "40 %", "Mariages civils de l'enquête."), q("Une élève menacée de mariage forcé doit…", "en parler à un adulte de confiance", "se taire", "quitter l'école", "Aide et protection.")],
    apc: apc("Un élève s'interroge sur les trois cérémonies du mariage de sa sœur et sur la valeur de chacune aux yeux de la loi.", "Définir le mariage, distinguer ses formes, expliquer ses conditions (dont le libre consentement) et ses effets.")
  });
  VRT_A("6e-ecm-le-mariage", 2, "Vrai ou faux sur le mariage", function (el) {
    exercice(el, [["Le mariage civil est célébré par ___.", ["l'officier d'état civil", "le chef de quartier", "le directeur d'école"], "À la mairie."], ["Sans le « oui » libre de la future épouse, le mariage est ___.", ["impossible", "valable", "facultatif"], "Libre consentement."], ["La remise de la dot fait partie du mariage ___.", ["coutumier", "civil", "religieux"], "Tradition."], ["Le livret de famille s'obtient après le mariage ___.", ["civil", "coutumier", "religieux"], "Document d'état civil."], ["21 couples sur 30 = ___.", ["70 %", "21 %", "30 %"], "21 ÷ 30 × 100."], ["Les devoirs des époux : respect, fidélité, secours et ___.", ["assistance", "obéissance aveugle", "silence"], "R.F.S.A."]], "Question suivante", "Question");
  });
})();
