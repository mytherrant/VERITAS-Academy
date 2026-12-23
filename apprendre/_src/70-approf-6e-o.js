/* Leçons APPROFONDIES — lot 7c (24/12/2026) : 6e travaux manuels r4 ; 5e travaux manuels r5 ; 4e travaux manuels r4, r5.
   SOURCE PRIVÉE (apprendre_prive/sources_inter) : leçons payantes, publiées par tools/build_apprendre_inter.cjs.
   Formats de papier : norme ISO 216 (A4 = 21 × 29,7 cm). Situations, personnages, dimensions d'objets et prix : inventés. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, rect = A.rect, seg = A.seg, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function bulle(x, y, l, h, c, t, s) { return rect(x, y, l, h, c, { rx: 10 }) + txt(x + l / 2, y + h / 2 + 5, t, { s: s || 13, c: "#fff" }); }
  function barres(D, x0, max, larg) { return D.map(function (d, i) { var y = 22 + i * 40; return txt(x0 - 10, y + 19, d[0], { s: 12, a: "end" }) + rect(x0, y, d[1] / max * larg, 28, d[2], { rx: 5 }) + txt(x0 + 8 + d[1] / max * larg, y + 19, d[3], { s: 12, a: "start" }); }).join(""); }
  function perso(x, y, coul) { return "<circle cx='" + x + "' cy='" + (y - 40) + "' r='9' fill='#8D5524'/><rect x='" + (x - 9) + "' y='" + (y - 30) + "' width='18' height='30' rx='4' fill='" + coul + "'/>"; }

  /* ═══════════ 6e TM r4 — LES NOTIONS DE DESSIN ═══════════ */
  function kiosque3D() {
    return [sol(360, 260, "#C5E1A5", "#DCEDC8"), { f: "boite", c: [0, 4, 0], d: [200, 8, 150], coul: "#BDBDBD", dessus: "#E0E0E0" },
      { f: "boite", c: [-90, 60, -65], d: [10, 104, 10], coul: "#8D6E63", dessus: "#A1887F" }, { f: "boite", c: [90, 60, -65], d: [10, 104, 10], coul: "#8D6E63", dessus: "#A1887F" },
      { f: "boite", c: [-90, 60, 65], d: [10, 104, 10], coul: "#8D6E63", dessus: "#A1887F" }, { f: "boite", c: [90, 60, 65], d: [10, 104, 10], coul: "#8D6E63", dessus: "#A1887F" },
      { f: "cone", c: [0, 112, 0], r: 140, h: 60, n: 4, coul: K.ROUGE, ec: [0, 50, 0] }];
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 5e TM r5 — LE MATÉRIEL DE DESSIN ═══════════ */
  var TROUSSE = [["compas", 1000, K.ROUGE, "1 000 F"], ["équerre", 300, K.BLEU, "300 F"], ["règle 30 cm", 250, K.VERT, "250 F"], ["rapporteur", 200, K.ORANGE, "200 F"], ["crayon HB", 100, K.GRIS, "100 F"], ["gomme", 100, K.VIOLET, "100 F"]];
  function table3D() {
    return [sol(420, 260, "#D7CCC8", "#EFEBE9"), { f: "boite", c: [0, 4, 0], d: [300, 8, 200], coul: "#A1887F", dessus: "#FAFAFA" },
      { f: "boite", c: [-60, 10, -60], d: [200, 4, 22], coul: "#BBDEFB", dessus: "#E3F2FD", ec: [0, 20, -30] }, { f: "boite", c: [60, 10, 30], d: [80, 4, 80], coul: "#C8E6C9", dessus: "#E8F5E9", ec: [30, 20, 20] },
      { f: "cylindre", c: [-80, 8, 50], r: 3, h: 70, n: 8, coul: K.GRIS, ec: [-30, 30, 20] }, { f: "cone", c: [-80, 78, 50], r: 7, h: 14, n: 8, coul: K.ROUGE, ec: [-30, 30, 20] },
      { f: "cylindre", c: [110, 10, -60], r: 30, h: 4, n: 18, coul: "#FFE0B2", ec: [30, 20, -20] }];
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e TM r4 — LES MATÉRIELS ET LEUR UTILITÉ ═══════════ */
  var PINC = [["brosse plate large", 3, K.BLEU, "3 cm : fonds, ciel"], ["brosse moyenne", 1.5, K.VERT, "1,5 cm : collines"], ["pinceau rond fin", 0.3, K.ROUGE, "0,3 cm : détails"]];
  function chevalet3D() {
    return [sol(340, 240, "#D7CCC8", "#EFEBE9"), { f: "boite", c: [-70, 90, 20], d: [8, 180, 8], coul: "#8D6E63", dessus: "#A1887F" }, { f: "boite", c: [70, 90, 20], d: [8, 180, 8], coul: "#8D6E63", dessus: "#A1887F" },
      { f: "boite", c: [0, 90, 70], d: [8, 180, 8], coul: "#6D4C41", dessus: "#8D6E63" }, { f: "boite", c: [0, 56, 14], d: [170, 8, 20], coul: "#8D6E63", dessus: "#A1887F" },
      { f: "boite", c: [0, 116, 10], d: [100, 120, 4], coul: "#BCAAA4", dessus: "#D7CCC8", ec: [0, 0, -40], div: false }, { f: "boite", c: [0, 116, 6], d: [92, 112, 4], coul: "#FAFAFA", dessus: "#FFFFFF", ec: [0, 0, -70], div: false },
      { f: "cylindre", c: [120, 0, -60], r: 30, h: 3, n: 18, coul: "#FFE0B2", ec: [30, 0, -20] }];
  }
  /* (leçon intermédiaire : source privée) */

  /* ═══════════ 4e TM r5 — LES MATÉRIAUX ET LEUR UTILITÉ ═══════════ */
  var COUCHES = [["châssis (bois)", "#8D6E63", "matériel"], ["toile (coton ou jute)", "#F5F5DC", "matériau"], ["enduit (gesso)", "#FFFFFF", "matériau"], ["peinture", "#64B5F6", "matériau"], ["vernis", "#FFF59D", "matériau"]];
  function couches3D() {
    var o = [sol(340, 260, "#ECEFF1", "#F5F5F5")];
    COUCHES.forEach(function (c, i) { o.push({ f: "boite", c: [0, 6 + i * 8, 0], d: [200 - i * 6, 6, 150 - i * 6], coul: c[1], dessus: c[1], ec: [0, i * 22, 0], div: false }); });
    return o;
  }
  var BUDG = [["toile de coton achetée", 4000, K.ROUGE, "4 000 F"], ["jute + colle d'amidon", 1000, K.VERT, "1 000 F"]];
  /* (leçon intermédiaire : source privée) */
})();
