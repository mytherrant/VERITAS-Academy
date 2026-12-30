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
    var n = pts.length, marge = 68, pas = (640 - 2 * marge) / (n - 1);   /* les textes des deux bouts restent dans le cadre */
    pts.forEach(function (p, i) {
      var x = marge + i * pas, haut = i % 2 === 0, y0 = h / 2 + 6;
      s += "<circle cx='" + x + "' cy='" + y0 + "' r='8' fill='" + (p.c || "#C2540A") + "' stroke='#fff' stroke-width='3'/>" + txt(x, haut ? y0 - 20 : y0 + 30, p.a, { s: 12.5, c: p.c || "#C2540A" });
      (p.l || []).forEach(function (l, k) { s += txt(x, haut ? y0 - 38 - (p.l.length - 1 - k) * 15 : y0 + 48 + k * 15, l, { s: 10.5, w: 550 }); });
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
  /* (leçon intermédiaire : source privée) */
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
  /* (leçon intermédiaire : source privée) */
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
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-ecm-dossier-etat-civil", 2, "L'état civil en pratique", function (el) {
    exercice(el, [["Le document qui prouve ta date de naissance : ___.", ["l'acte de naissance", "le bulletin", "la carte de cantine"], "Acte d'état civil."], ["Où déclarer une naissance ? ___", ["au centre d'état civil", "au marché", "à l'église seulement"], "Officier d'état civil."], ["Né le 10 mai, déclaré au plus tard le ___.", ["9 juin", "10 mai", "10 août"], "+ 30 jours."], ["Naissance jamais déclarée, 10 ans après : ___.", ["jugement supplétif", "c'est impossible", "aucun besoin"], "Tribunal."], ["9 élèves sans acte sur 60 = ___.", ["15 %", "9 %", "6 %"], "9 ÷ 60 × 100."], ["L'acte qui constate la mort d'une personne : ___.", ["l'acte de décès", "l'acte de mariage", "l'acte de naissance"], "Nécessaire pour la succession."]], "Question suivante", "Question");
  });
})();
