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
  /* (leçon intermédiaire : source privée) */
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
  /* (leçon intermédiaire : source privée) */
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
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-ecm-le-mariage", 2, "Vrai ou faux sur le mariage", function (el) {
    exercice(el, [["Le mariage civil est célébré par ___.", ["l'officier d'état civil", "le chef de quartier", "le directeur d'école"], "À la mairie."], ["Sans le « oui » libre de la future épouse, le mariage est ___.", ["impossible", "valable", "facultatif"], "Libre consentement."], ["La remise de la dot fait partie du mariage ___.", ["coutumier", "civil", "religieux"], "Tradition."], ["Le livret de famille s'obtient après le mariage ___.", ["civil", "coutumier", "religieux"], "Document d'état civil."], ["21 couples sur 30 = ___.", ["70 %", "21 %", "30 %"], "21 ÷ 30 × 100."], ["Les devoirs des époux : respect, fidélité, secours et ___.", ["assistance", "obéissance aveugle", "silence"], "R.F.S.A."]], "Question suivante", "Question");
  });
})();
