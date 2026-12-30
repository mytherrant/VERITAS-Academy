/* Leçons GRATUITES — Histoire de 6e, lot 3 (24/11/2026) : rangs 12 (Méroé, Kouch, Axoum), 14 (la Grèce antique),
   16 (la Chine). Même gabarit que 36- et 37-histoire-6e : situation-problème résolue en étapes et formules,
   2 planches 2D, 1 planche 3D, simulation, entraînement, quiz de 10. */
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



  /* ═══════════════ RANG 12 : MÉROÉ, KOUCH, AXOUM ═══════════════ */
  function meroe3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [500, 6, 280], coul: "#D8B47A", dessus: "#E6C48A" }];
    function pyr(x, z, s, h, c1, c2) {
      var A = [x - s, 0, z - s], B = [x + s, 0, z - s], C = [x + s, 0, z + s], D = [x - s, 0, z + s], T = [x, h, z];
      o.push({ f: "poly", pts: [A, B, T], coul: c1 }); o.push({ f: "poly", pts: [B, C, T], coul: c2 }); o.push({ f: "poly", pts: [C, D, T], coul: c2 }); o.push({ f: "poly", pts: [D, A, T], coul: c1 });
      o.push({ f: "boite", c: [x, 10, z - s - 10], d: [s * 0.9, 20, 16], coul: c2, dessus: c1 });
    }
    pyr(-150, 40, 34, 110, "#B5834E", "#9A6A3A"); pyr(-60, 70, 28, 92, "#B5834E", "#9A6A3A"); pyr(20, 30, 38, 124, "#C08A52", "#A0703E");
    o.push({ f: "cylindre", c: [150, 0, -40], r: 22, h: 46, n: 14, coul: "#7A4A2A" });
    o.push({ f: "cylindre", c: [150, 46, -40], r: 10, h: 10, n: 12, coul: "#E8842C" });
    o.push({ f: "boite", c: [190, 8, -80], d: [50, 16, 30], coul: "#2E3445", dessus: "#4D5163" });
    o.push({ f: "boite", c: [120, 4, -110], d: [70, 8, 26], coul: "#3F3F48", dessus: "#55555E" });
    o.push({ f: "boite", c: [0, 2, -130], d: [500, 4, 30], coul: "#3F78B8", dessus: "#5A93D0" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-meroe-axoum", 1, "Kouch, Méroé ou Axoum ? Retrouve le bon royaume", function (el) {
    exercice(el, [["Les rois qui conquièrent l'Égypte au VIIIe siècle av. J.-C. viennent de ___.", ["Kouch", "Axoum", "Méroé"], "Ils forment la XXVe dynastie."], ["La ville entourée de collines de scories de fer est ___.", ["Méroé", "Axoum", "Napata"], "L'industrie du fer y était importante."], ["Le royaume qui frappe des pièces d'or et commerce avec l'Inde est ___.", ["Axoum", "Kouch", "Méroé"], "Par le port d'Adoulis."], ["Les reines puissantes appelées candaces gouvernaient ___.", ["Méroé", "Axoum", "l'Égypte"], "Kandake, la reine."], ["Les stèles géantes d'un seul bloc de pierre se trouvent à ___.", ["Axoum", "Méroé", "Napata"], "Elles marquent les tombes royales."], ["Le roi chrétien Ezana règne sur ___.", ["Axoum", "Kouch", "Méroé"], "Vers 350 apr. J.-C."]], "Indice suivant", "Royaume");
  });

  /* ═══════════════ RANG 14 : LA GRÈCE ANTIQUE ═══════════════ */
  function temple3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [480, 6, 280], coul: "#B8A88A", dessus: "#CFC2A6" }];
    o.push({ f: "boite", c: [0, 6, 0], d: [340, 12, 180], coul: "#E8E2D4", dessus: "#F2EDE2" });
    o.push({ f: "boite", c: [0, 18, 0], d: [320, 12, 160], coul: "#E0D9C8", dessus: "#ECE6D8" });
    for (var i = 0; i < 8; i++) { o.push({ f: "cylindre", c: [-140 + i * 40, 24, -70], r: 9, h: 100, n: 12, coul: "#F2EDE2" }); o.push({ f: "cylindre", c: [-140 + i * 40, 24, 70], r: 9, h: 100, n: 12, coul: "#E6E0D2" }); }
    [-30, 30].forEach(function (z) { o.push({ f: "cylindre", c: [-140, 24, z], r: 9, h: 100, n: 12, coul: "#ECE6D8" }); o.push({ f: "cylindre", c: [140, 24, z], r: 9, h: 100, n: 12, coul: "#E6E0D2" }); });
    o.push({ f: "boite", c: [0, 130, 0], d: [320, 12, 160], coul: "#DCD4C2", dessus: "#E8E2D4" });
    o.push({ f: "poly", pts: [[-160, 136, -80], [160, 136, -80], [0, 172, -80]], coul: "#E8E2D4" });
    o.push({ f: "poly", pts: [[-160, 136, 80], [160, 136, 80], [0, 172, 80]], coul: "#D4CCB8" });
    o.push({ f: "poly", pts: [[-160, 136, -80], [0, 172, -80], [0, 172, 80], [-160, 136, 80]], coul: "#C9A660" });
    o.push({ f: "poly", pts: [[160, 136, -80], [0, 172, -80], [0, 172, 80], [160, 136, 80]], coul: "#B8954F" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-grece", 1, "Citoyen ou non ? Qui vote à Athènes ?", function (el) {
    exercice(el, [["Périclès, homme libre né de parents athéniens, ___ à l'Ecclésia.", ["vote", "ne vote pas", "vote seulement en temps de guerre"], "Il est citoyen."], ["Aspasie, une femme d'Athènes, ___ à l'Ecclésia.", ["ne vote pas", "vote", "vote une fois par an"], "Les femmes sont exclues."], ["Un marchand venu de Milet, installé à Athènes (métèque), ___.", ["ne vote pas", "vote", "préside l'assemblée"], "Les étrangers sont exclus."], ["Un esclave qui travaille dans les mines ___.", ["ne vote pas", "vote", "vote s'il est riche"], "Les esclaves n'ont aucun droit politique."], ["30 000 citoyens sur 300 000 habitants, c'est ___ des habitants.", ["10 %", "30 %", "3 %"], "30 000 ÷ 300 000 × 100."], ["Le conseil de 500 citoyens tirés au sort s'appelle la ___.", ["Boulè", "Pnyx", "polis"], "Elle prépare les lois."]], "Personne suivante", "Personne");
  });

  /* ═══════════════ RANG 16 : LA CHINE ═══════════════ */
  function muraille3D() {
    var o = [{ f: "boite", c: [0, -6, 0], d: [520, 6, 260], coul: "#6F8F4A", dessus: "#86A85C" }];
    for (var k = 0; k < 7; k++) {
      var x = -210 + k * 70, y = Math.sin(k * 0.9) * 18 + 20;
      o.push({ f: "boite", c: [x, y / 2, 0], d: [72, y + 40, 34], coul: "#9A8A72", dessus: "#B8A88A" });
      o.push({ f: "boite", c: [x - 28, y / 2 + 26, -16], d: [8, 10, 4], coul: "#8A7A62" });
      o.push({ f: "boite", c: [x + 28, y / 2 + 26, -16], d: [8, 10, 4], coul: "#8A7A62" });
    }
    [-210, 0, 210].forEach(function (x) { o.push({ f: "boite", c: [x, 50, 0], d: [52, 80, 52], coul: "#8A7A62", dessus: "#A0907A" }); o.push({ f: "poly", pts: [[x - 34, 90, -34], [x + 34, 90, -34], [x, 120, 0]], coul: "#8B3A2A" }); o.push({ f: "poly", pts: [[x + 34, 90, -34], [x + 34, 90, 34], [x, 120, 0]], coul: "#6B2A1E" }); });
    o.push({ f: "boite", c: [140, 4, -100], d: [40, 8, 16], coul: "#F4F1EA", dessus: "#FBF8F2" });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
  VRT_A("6e-histoire-chine", 2, "Invention chinoise ou pas ? Trie les objets", function (el) {
    exercice(el, [["Le papier de ton cahier est une invention ___.", ["chinoise", "grecque", "égyptienne"], "Perfectionné vers 105 apr. J.-C."], ["Le papyrus est une invention ___.", ["égyptienne", "chinoise", "grecque"], "Ne confonds pas papier et papyrus."], ["La boussole est une invention ___.", ["chinoise", "grecque", "méroïtique"], "Une aiguille aimantée qui indique le nord."], ["La démocratie est une invention ___.", ["grecque", "chinoise", "égyptienne"], "Née à Athènes."], ["La soie est une invention ___.", ["chinoise", "égyptienne", "grecque"], "Tirée du cocon du ver à soie."], ["Le calendrier de 365 jours vient d'abord de l'Égypte ___.", ["ancienne", "de Qin", "de Sparte"], "12 × 30 + 5 jours."]], "Objet suivant", "Objet");
  });
})();
