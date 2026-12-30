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
  /* (leçon intermédiaire : source privée) */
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
  /* (leçon intermédiaire : source privée) */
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
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-geo-perturbations-atmospheriques", 2, "Calcule et protège-toi", function (el) {
    exercice(el, [["3 s entre l'éclair et le tonnerre : l'orage est à environ ___.", ["1 km", "3 km", "300 m"], "3 × 340 ≈ 1 020 m."], ["15 s : environ ___.", ["5 km", "15 km", "1,5 km"], "15 ÷ 3."], ["20 mm sur 50 m² = ___.", ["1 000 L", "70 L", "100 L"], "20 × 50."], ["Pendant l'orage, on s'abrite ___.", ["dans un bâtiment", "sous un arbre isolé", "au milieu d'un champ"], "La foudre frappe les objets hauts."], ["Une rue inondée où l'eau coule : on ___.", ["ne la traverse pas", "la traverse en courant", "s'y baigne"], "Danger d'être emporté."], ["Après l'orage, devant un fil électrique tombé, on ___.", ["s'éloigne et on prévient", "le ramasse", "le touche avec un bâton mouillé"], "Danger d'électrocution."]], "Situation suivante", "Situation");
  });
})();
