/* Leçons GRATUITES — Géographie de 6e, lot 2 (25/11/2026) : rangs 4 (la Terre en mouvement), 5 (TP 2 : le calcul
   de l'heure), 6 (TP 3 : les formes de représentation de la Terre). Même gabarit que le lot 1 (43-geo-6e.js). */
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

  /* ═══════════════ RANG 4 : LA TERRE, UNE PLANÈTE EN MOUVEMENT ═══════════════ */
  function orbite3D() {
    var o = [{ f: "sphere", c: [0, 0, 0], r: 46, coul: "#F7C948" }], k, a, R = 190;
    for (k = 0; k < 28; k++) {
      a = k * 2 * Math.PI / 28;
      o.push({ f: "sphere", c: [Math.round(R * Math.cos(a)), 0, Math.round(R * Math.sin(a))], r: 3, coul: "#9AA3AF" });
    }
    [[-R, 0], [R, 0]].forEach(function (p) {
      o.push({ f: "sphere", c: [p[0], 0, p[1]], r: 24, coul: "#2E86AB" });
      for (k = -4; k <= 4; k++) {
        if (k === 0) continue;
        o.push({ f: "sphere", c: [p[0] + Math.round(k * 9 * Math.sin(0.41)), Math.round(k * 9 * Math.cos(0.41)), p[1]], r: 2.6, coul: ROUGE });
      }
    });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-terre-mouvement", 2, "Rotation ou révolution ?", function (el) {
    exercice(el, [["Le jour et la nuit sont dus à la ___.", ["rotation", "révolution", "pluie"], "La Terre tourne sur elle-même."], ["L'année est due à la ___.", ["révolution", "rotation", "Lune"], "Un tour autour du Soleil."], ["4 × 6 h = ___.", ["24 h", "12 h", "36 h"], "Un jour de plus tous les 4 ans."], ["2032 est-elle bissextile ? ___", ["oui", "non", "on ne peut pas savoir"], "2032 ÷ 4 = 508, sans reste."], ["40 000 km ÷ 24 h ≈ ___.", ["1 670 km/h", "167 km/h", "960 km/h"], "Vitesse de rotation à l'équateur."], ["Le Soleil semble se coucher à l'___.", ["ouest", "est", "nord"], "La Terre tourne d'ouest en est."]], "Question suivante", "Question");
  });

  /* ═══════════════ RANG 5 : TP 2, LE CALCUL DE L'HEURE ═══════════════ */
  function fuseaux3D() {
    var o = [{ f: "sphere", c: [0, 0, 0], r: 90, coul: "#9FC5E8" }], k, a, R = 104;
    for (k = 0; k < 24; k++) {
      a = k * Math.PI / 12;
      o.push({ f: "boite", c: [Math.round(R * Math.sin(a)), 0, Math.round(-R * Math.cos(a))], d: [24, 16, 10], coul: k === 1 ? ROUGE : (k === 0 ? VERT : (k % 2 ? "#F7C948" : "#FFFFFF")) });
    }
    o.push({ f: "sphere", c: [0, 94, 0], r: 6, coul: NUIT });
    o.push({ f: "sphere", c: [0, -94, 0], r: 6, coul: NUIT });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-tp-calcul-heure", 2, "Calcule l'heure", function (el) {
    exercice(el, [["45° de différence de longitude = ___.", ["3 h", "45 min", "4 h 30"], "45 ÷ 15 = 3."], ["10° de différence = ___.", ["40 min", "10 min", "1 h"], "10 × 4 min."], ["12 h à Yaoundé (UTC + 1) = ___ à Dakar (UTC).", ["11 h", "13 h", "12 h"], "Dakar est à l'ouest."], ["12 h à Yaoundé = ___ à Nairobi (UTC + 3).", ["14 h", "10 h", "15 h"], "Nairobi est à l'est : + 2 h."], ["8 h à New York (UTC − 5) = ___ au Cameroun.", ["14 h", "2 h", "13 h"], "+ 6 h."], ["Un lieu à l'ouest de Greenwich est ___.", ["en retard", "en avance", "à la même heure"], "Il voit le Soleil plus tard."]], "Calcul suivant", "Calcul");
  });

  /* ═══════════════ RANG 6 : TP 3, LES FORMES DE REPRÉSENTATION DE LA TERRE ═══════════════ */
  function projection3D() {
    var o = [{ f: "sphere", c: [-120, 0, 0], r: 70, coul: "#2E86AB" }];
    [[-150, 20, -52], [-96, -18, -58], [-120, 44, -50], [-80, 30, -48]].forEach(function (p) { o.push({ f: "sphere", c: p, r: 16, coul: "#5A9A3A" }); });
    o.push({ f: "cylindre", c: [-120, -90, 0], r: 74, h: 180, n: 24, coul: "#F7C948", op: 0.25 });
    o.push({ f: "boite", c: [130, 0, 0], d: [200, 120, 6], coul: "#2E86AB" });
    [[90, 20, -4, 36, 30], [150, -14, -4, 46, 44], [170, 36, -4, 30, 26], [96, -30, -4, 20, 22], [130, 52, -4, 80, 14]].forEach(function (p) { o.push({ f: "boite", c: [p[0], p[1], p[2]], d: [p[3], p[4], 2], coul: "#5A9A3A", div: false }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-tp-representations-terre", 2, "Globe, planisphère ou carte ?", function (el) {
    exercice(el, [["Pour voir toute la Terre d'un coup d'œil, on utilise ___.", ["un planisphère", "un globe", "un plan"], "Toute la Terre à plat."], ["Pour connaître les vraies formes des continents, on utilise ___.", ["un globe", "un planisphère de Mercator", "un croquis"], "Il ne déforme pas."], ["Pour trouver une rue de Douala, on utilise ___.", ["un plan à grande échelle", "un planisphère", "un globe"], "Beaucoup de détails."], ["30,3 ÷ 2,2 ≈ ___.", ["14", "3", "28"], "Afrique / Groenland."], ["1/10 000 000 est une ___ échelle.", ["petite", "grande", "moyenne"], "Grand dénominateur."], ["Au 1/10 000 000, 12 cm représentent ___.", ["1 200 km", "120 km", "12 km"], "12 × 100 km."]], "Question suivante", "Question");
  });
})();
