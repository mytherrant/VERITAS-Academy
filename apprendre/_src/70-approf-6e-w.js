/* Leçons APPROFONDIES — lot 10b (24/12/2026) : 4e Anglais r1, r3, r5 ; 4e Maths r2.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : leçons payantes, publiées par tools/build_apprendre_inter.cjs.
   Anglais : leçons rédigées en anglais ; dialogues et rapports inventés ; aucune phrase en langue nationale.
   Ngondo : fête du peuple sawa à Douala, au bord du Wouri, en fin d'année ; course de pirogues et plongée rituelle.
   Situations, personnages et quantités : inventés. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, rect = A.rect, seg = A.seg, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function bulle(x, y, l, h, c, t, s) { return rect(x, y, l, h, c, { rx: 10 }) + txt(x + l / 2, y + h / 2 + 5, t, { s: s || 13, c: "#fff" }); }
  function doc(lignes) { return "<p>" + lignes.map(function (l, i) { return "<strong>" + "❶❷❸❹❺❻"[i] + "</strong> " + l; }).join("<br>") + "</p>"; }
  function gens(x, z, coul, ec) { return [{ f: "cylindre", c: [x, 0, z], r: 7, h: 30, n: 8, coul: coul, ec: ec }, { f: "sphere", c: [x, 38, z], r: 7, n: 8, coul: "#8D5524", ec: ec }]; }

  /* ═══════════ 4e ANGLAIS r1 — PEOPLE AT CULTURAL EVENTS ═══════════ */
  function ngondo3D() {
    var o = [sol(440, 300, "#C5E1A5", "#DCEDC8"), { f: "boite", c: [0, 1, -70], d: [440, 2, 150], coul: "#1976D2", dessus: "#42A5F5", div: false },
      { f: "boite", c: [-90, 8, -80], d: [120, 10, 20], coul: "#6D4C41", dessus: "#8D6E63", ec: [0, 0, -30] }, { f: "boite", c: [90, 8, -40], d: [120, 10, 20], coul: "#5D4037", dessus: "#795548", ec: [0, 0, -30] },
      { f: "boite", c: [100, 50, 90], d: [110, 6, 60], coul: K.ROUGE, dessus: "#EF5350", ec: [0, 30, 0] }, { f: "boite", c: [52, 22, 66], d: [6, 50, 6], coul: "#8D6E63", dessus: "#A1887F" }, { f: "boite", c: [148, 22, 66], d: [6, 50, 6], coul: "#8D6E63", dessus: "#A1887F" }];
    [[-120, -80], [-90, -80], [-60, -80], [60, -40], [90, -40], [120, -40]].forEach(function (p) { o = o.concat(gens(p[0], p[1], K.OR, [0, 0, -30])); });
    [[80, 95], [120, 95]].forEach(function (p) { o = o.concat(gens(p[0], p[1], K.VIOLET)); });
    [[-140, 60], [-110, 80], [-80, 60]].forEach(function (p) { o = o.concat(gens(p[0], p[1], K.VERT, [-20, 0, 20])); });
    return o;
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e ANGLAIS r3 — CULTURAL VOCABULARY ═══════════ */
  function stand3D() {
    return [sol(380, 240, "#D7CCC8", "#EFEBE9"), { f: "boite", c: [0, 40, 0], d: [260, 8, 120], coul: "#8D6E63", dessus: "#FFF8E1", div: false },
      { f: "boite", c: [-110, 18, -45], d: [8, 36, 8], coul: "#6D4C41", dessus: "#795548" }, { f: "boite", c: [110, 18, -45], d: [8, 36, 8], coul: "#6D4C41", dessus: "#795548" },
      { f: "boite", c: [-110, 18, 45], d: [8, 36, 8], coul: "#6D4C41", dessus: "#795548" }, { f: "boite", c: [110, 18, 45], d: [8, 36, 8], coul: "#6D4C41", dessus: "#795548" },
      { f: "cylindre", c: [-80, 44, 0], r: 22, h: 50, n: 14, coul: "#8D6E63", ec: [-30, 30, 0] }, { f: "cylindre", c: [-80, 94, 0], r: 23, h: 3, n: 14, coul: "#FFE0B2", ec: [-30, 30, 0] },
      { f: "boite", c: [0, 64, -10], d: [44, 40, 10], coul: "#4E342E", dessus: "#5D4037", ec: [0, 40, 0] },
      { f: "sphere", c: [80, 62, 10], r: 18, n: 12, coul: "#C8A165", ec: [30, 30, 0] }];
  }
  var MOTS = [["events", 5, K.BLEU, "5 words"], ["people", 4, K.VIOLET, "4 words"], ["objects", 8, K.OR, "8 words"], ["actions", 7, K.VERT, "7 words"], ["heritage", 4, K.ROUGE, "4 words"]];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e ANGLAIS r5 — RELATIVE PRONOUNS ═══════════ */
  function joint3D() {
    return [sol(420, 180, "#ECEFF1", "#F5F5F5"), { f: "boite", c: [-120, 30, 0], d: [130, 60, 60], coul: K.BLEU, dessus: "#64B5F6", div: false, ec: [-30, 0, 0] },
      { f: "boite", c: [120, 30, 0], d: [130, 60, 60], coul: K.VERT, dessus: "#81C784", div: false, ec: [30, 0, 0] },
      { f: "boite", c: [0, 30, 0], d: [90, 40, 40], coul: K.OR, dessus: "#FFE082", div: false, ec: [0, 50, 0] }];
  }
  var PRON = [["who", "people (subject)", K.BLEU], ["whom", "people (object)", K.VIOLET], ["which", "things, animals", K.VERT], ["that", "people or things", K.ORANGE], ["whose", "possession + noun", K.ROUGE]];
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e MATHS r2 — LE PGCD ═══════════ */
  function dalles3D() {
    var o = [sol(320, 240, "#ECEFF1", "#F5F5F5")], i, j;
    for (i = 0; i < 7; i++) for (j = 0; j < 5; j++) o.push({ f: "boite", c: [-126 + i * 42, 4, -84 + j * 42], d: [40, 8, 40], coul: (i + j) % 2 ? "#90A4AE" : "#CFD8DC", dessus: (i + j) % 2 ? "#B0BEC5" : "#ECEFF1", div: false, ec: [0, (i + j) % 2 ? 24 : 0, 0] });
    return o;
  }
  /* (leçon intermédiaire : source privée) */
})();
