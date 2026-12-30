/* Leçons GRATUITES — Histoire de 6e, lot 7 (24/11/2026) : les dossiers 3 et 4, rangs 15 (l'apport de Rome) et 21
   (les pèlerinages dans les religions chrétiennes et musulmanes). Ajoute aussi le rang 11 (la religion de l'Égypte ancienne), oublié jusque-là : termine l'histoire de 6e (21 rangs sur 21). Même gabarit que 36- à 41-histoire-6e. */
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
  function apc(situation, tache) { return { module: "Histoire de 6e", famille: "Vie sociale et culturelle", agir: "Connaître le passé de l'Afrique et du Cameroun pour mieux comprendre le présent", situation: situation, tache: tache }; }
  function integ(qc, opts, bonne, rep, exo, exoRep, sit, tache, attendu) {
    return "<div class='integ'><h3>Partie A : évaluation des ressources</h3><p><strong>Question de cours.</strong> " + qc + "</p><ol type='a'>" + opts.map(function (o) { return "<li>" + o + "</li>"; }).join("") + "</ol><details><summary>Voir la réponse</summary><p><strong>" + bonne + "</strong>. " + rep + "</p></details>" +
      "<p><strong>Exercice.</strong> " + exo + "</p><details><summary>Voir la réponse</summary><p>" + exoRep + "</p></details>" +
      "<h3>Partie B : évaluation des compétences</h3><p><strong>Situation.</strong> " + sit + "</p><p><strong>Tâche.</strong> " + tache + "</p><details><summary>Voir une réponse attendue</summary><p>" + attendu + "</p></details></div>";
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







  /* ═══════════════ RANG 15 : DOSSIER 3, L'APPORT DE ROME ═══════════════ */
  function aqueduc3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [500, 6, 240], coul: "#8AA05A", dessus: "#9AB06A" }];
    o.push({ f: "boite", c: [0, 2, -90], d: [500, 4, 30], coul: "#4A8AC8", dessus: "#6FA8DC" });
    for (var i = 0; i < 6; i++) {
      var x = -200 + i * 80;
      o.push({ f: "boite", c: [x, 50, 0], d: [22, 100, 30], coul: "#C9B890", dessus: "#D8C8A0" });
      if (i < 5) o.push({ f: "boite", c: [x + 40, 112, 0], d: [80, 24, 30], coul: "#C2B080", dessus: "#D4C49A" });
    }
    o.push({ f: "boite", c: [0, 134, 0], d: [440, 20, 30], coul: "#B8A478", dessus: "#C9B890" });
    o.push({ f: "boite", c: [0, 145, 0], d: [440, 2, 14], coul: "#4A8AC8", dessus: "#6FA8DC", div: false });
    o.push({ f: "boite", c: [120, 3, 80], d: [260, 4, 34], coul: "#8A8A8A", dessus: "#A0A0A0" });
    [0, 1, 2, 3, 4].forEach(function (k) { o.push({ f: "boite", c: [10 + k * 50, 6, 80], d: [40, 2, 26], coul: "#9A9A9A", dessus: "#B4B4B4", div: false }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-rome", 2, "Lis et écris les chiffres romains", function (el) {
    exercice(el, [["XIV vaut ___.", ["14", "16", "9"], "10 + (5 − 1)."], ["XIX vaut ___.", ["19", "21", "11"], "10 + (10 − 1)."], ["2026 s'écrit ___.", ["MMXXVI", "MMXVI", "MMXXIV"], "1000 + 1000 + 10 + 10 + 5 + 1."], ["Le XXIe siècle s'écrit aussi le siècle numéro ___.", ["21", "19", "12"], "10 + 10 + 1."], ["XL vaut ___.", ["40", "60", "15"], "50 − 10."], ["MCMLX vaut ___.", ["1960", "2160", "1940"], "1000 + (1000 − 100) + 50 + 10."]], "Nombre suivant", "Nombre");
  });

  /* ═══════════════ RANG 21 : DOSSIER 4, LES PÈLERINAGES ═══════════════ */
  function chemins3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [520, 6, 280], coul: "#D8C49A", dessus: "#E6D4AA" }];
    var p1 = [[-230, -120], [-170, -90], [-130, -110], [-110, -20]], p2 = [[230, -120], [170, -90], [130, -110], [110, -20]];
    [p1, p2].forEach(function (pts, s) { for (var i = 0; i < pts.length - 1; i++) { var a = pts[i], b = pts[i + 1], cx = (a[0] + b[0]) / 2, cz = (a[1] + b[1]) / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]); o.push({ f: "boite", c: [cx, 1, cz], d: [l, 2, 10], coul: s ? "#17784D" : "#1E499B", div: false }); } pts.forEach(function (p) { o.push({ f: "cylindre", c: [p[0], 0, p[1]], r: 8, h: 14, n: 10, coul: s ? "#2E9A5B" : "#3F68B8" }); }); });
    /* destination 1 : un sanctuaire à clocher */
    o.push({ f: "boite", c: [-110, 30, 60], d: [90, 60, 60], coul: "#E8DFC9", dessus: "#C9B890" });
    o.push({ f: "boite", c: [-160, 60, 60], d: [26, 120, 26], coul: "#E0D4B8", dessus: "#C9B890" });
    o.push({ f: "poly", pts: [[-173, 120, 47], [-147, 120, 47], [-160, 150, 60]], coul: "#8B3A2A" });
    o.push({ f: "poly", pts: [[-147, 120, 47], [-147, 120, 73], [-160, 150, 60]], coul: "#6B2A1E" });
    /* destination 2 : une mosquée à coupole et minaret */
    o.push({ f: "boite", c: [110, 30, 60], d: [90, 60, 60], coul: "#E8DFC9", dessus: "#C9B890" });
    o.push({ f: "sphere", c: [110, 64, 60], r: 22, coul: "#2E9A5B" });
    o.push({ f: "cylindre", c: [170, 0, 60], r: 10, h: 100, n: 12, coul: "#E0D4B8" });
    o.push({ f: "cylindre", c: [170, 100, 60], r: 13, h: 6, n: 12, coul: "#C9B890" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-pelerinages", 1, "Chrétien ou musulman ? Retrouve le bon pèlerinage", function (el) {
    exercice(el, [["Le hajj à La Mecque est un pèlerinage ___.", ["musulman", "chrétien", "grec"], "Cinquième pilier de l'islam."], ["Le pèlerinage à Rome, près des tombeaux de Pierre et Paul, est ___.", ["chrétien", "musulman", "égyptien"], "Les apôtres de Jésus."], ["La tenue blanche simple et les tours de la Kaaba appartiennent au ___.", ["hajj", "pèlerinage de Lourdes", "Ngondo"], "Rites du pèlerinage musulman."], ["Saint-Jacques-de-Compostelle est un lieu de pèlerinage ___.", ["chrétien", "musulman", "dogon"], "En Espagne."], ["La Tabaski termine le ___.", ["hajj", "carême", "sabbat"], "Fête du sacrifice."], ["Si le hajj commence le 20 juin, l'année suivante il commence vers le ___.", ["9 juin", "1er juillet", "20 juin"], "20 − 11 = 9."]], "Question suivante", "Question");
  });

  /* ═══════════════ RANG 11 : LA RELIGION DE L'ÉGYPTE ANCIENNE ═══════════════ */
  function temple3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [500, 6, 300], coul: "#D8C49A", dessus: "#E8D8B0" }];
    [-1, 1].forEach(function (s) { o.push({ f: "poly", pts: [[s * 30, 0, -100], [s * 130, 0, -100], [s * 116, 130, -92], [s * 40, 130, -92]], coul: "#E0CDA4" }); o.push({ f: "poly", pts: [[s * 130, 0, -100], [s * 130, 0, -70], [s * 116, 130, -76], [s * 116, 130, -92]], coul: "#C9B890" }); o.push({ f: "boite", c: [s * 78, 132, -86], d: [80, 6, 14], coul: "#C9B890", dessus: "#D8C49A" }); });
    o.push({ f: "boite", c: [0, 40, -96], d: [50, 80, 4], coul: "#5A3A1E" });
    for (var i = 0; i < 4; i++) { [-50, 50].forEach(function (x) { o.push({ f: "cylindre", c: [x, 0, -30 + i * 40], r: 12, h: 90, n: 12, coul: "#E8DFC9" }); }); }
    o.push({ f: "boite", c: [0, 94, 30], d: [130, 8, 170], coul: "#C9B890", dessus: "#D8C49A" });
    [-160, 160].forEach(function (x) { o.push({ f: "poly", pts: [[x - 8, 0, -120], [x + 8, 0, -120], [x + 4, 150, -116], [x - 4, 150, -116]], coul: "#D4B370" }); o.push({ f: "poly", pts: [[x - 4, 150, -116], [x + 4, 150, -116], [x, 162, -116]], coul: "#F7C948" }); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-egypte-religion", 0, "Reconnais le dieu égyptien", function (el) {
    exercice(el, [["Le dieu à tête de faucon, protecteur du pharaon, est ___.", ["Horus", "Anubis", "Thot"], "Fils d'Osiris et d'Isis."], ["Le dieu à tête de chacal, gardien des tombes, est ___.", ["Anubis", "Horus", "Rê"], "Dieu des embaumeurs."], ["Le dieu à tête d'ibis, dieu de l'écriture, est ___.", ["Thot", "Osiris", "Rê"], "Protecteur des scribes."], ["Le dieu soleil est ___.", ["Rê", "Thot", "Osiris"], "Le plus important des dieux."], ["La déesse de la justice, dont la plume sert à peser les cœurs, est ___.", ["Maât", "Isis", "Aton"], "Elle représente l'ordre du monde."], ["Le dieu des morts, qui juge les défunts, est ___.", ["Osiris", "Horus", "Anubis"], "Roi du royaume des morts."]], "Dieu suivant", "Dieu");
  });

})();
