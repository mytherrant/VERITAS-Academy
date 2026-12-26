/* VÉRITAS — laboratoires 3D : chimie   26/12/2026
   lv57 atome, lv58 eau (électrolyse et synthèse), lv59 pile Daniell, lv60 vitesse de réaction, lv61 états de l'eau.
   Même contrat que labo3d-physique.js (voir labo3d.js). */
(function (W) {
  'use strict';
  var S = W.VRT3D_SCENES = W.VRT3D_SCENES || {}, PI = Math.PI;
  function tableau(K, w, h, x, y, z, f) { var e = K.ecran(w, h, f, x, y, z), b = y - h / 2 - .08; [-w * .4, w * .4].forEach(function (d) { K.cyl(.045, .045, b, K.mat.acier(), x + d, b / 2, z - .04, null, 16); }); return e; }
  function becher(K, x, z, R, H, par) { var v = K.mat.verre(); K.tour([[.001, .05], [R - .06, .05], [R, .12], [R, H], [R + .05, H + .04]], v, x, 0, z, par, 72); K.tore(R + .05, .02, K.mat.verre(0xffffff, .5), x, H + .04, z, par).rotation.x = PI / 2; }
  function axes(x, w, h, tx, ty) { x.strokeStyle = 'rgba(157,182,232,.25)'; x.lineWidth = 1.5; for (var i = 1; i < 5; i++) { x.beginPath(); x.moveTo(74, 50 + i * (h - 110) / 5); x.lineTo(w - 26, 50 + i * (h - 110) / 5); x.stroke(); } x.strokeStyle = '#9DB6E8'; x.lineWidth = 3; x.beginPath(); x.moveTo(74, 44); x.lineTo(74, h - 60); x.lineTo(w - 24, h - 60); x.stroke(); x.fillStyle = '#9DB6E8'; x.font = '500 24px Roboto,sans-serif'; x.textAlign = 'left'; x.fillText(ty, 20, 32); x.textAlign = 'right'; x.fillText(tx, w - 24, h - 22); }

  /* ── lv57 · L'atome et la classification ──────────────────────────────────── */
  var EL = [['H', 'Hydrogène', 1], ['He', 'Hélium', 4], ['Li', 'Lithium', 7], ['Be', 'Béryllium', 9], ['B', 'Bore', 11], ['C', 'Carbone', 12], ['N', 'Azote', 14], ['O', 'Oxygène', 16], ['F', 'Fluor', 19], ['Ne', 'Néon', 20], ['Na', 'Sodium', 23], ['Mg', 'Magnésium', 24], ['Al', 'Aluminium', 27], ['Si', 'Silicium', 28], ['P', 'Phosphore', 31], ['S', 'Soufre', 32], ['Cl', 'Chlore', 35], ['Ar', 'Argon', 40], ['K', 'Potassium', 39], ['Ca', 'Calcium', 40]];
  function couches(n) { var r = []; [2, 8, 8, 2].forEach(function (m) { if (n > 0) { r.push(Math.min(m, n)); n -= m; } }); return r; }
  var ION = { 1: 1, 3: 1, 4: 2, 11: 1, 12: 2, 13: 3, 19: 1, 20: 2, 7: -3, 8: -2, 9: -1, 15: -3, 16: -2, 17: -1 };
  S.lv57 = function (K) {
    var T = K.T, M = K.mat, C = K.groupe(-.7, 1.95, 0), q = K.alea(11), N = [], i, der = '';
    var pr = K.nuee(new T.SphereGeometry(.125, 24, 18), M.laque(0xD8433B), 20, C), ne = K.nuee(new T.SphereGeometry(.125, 24, 18), M.laque(0x8C99B4), 22, C), el = K.nuee(new T.SphereGeometry(.085, 24, 18), M.laque(0x2F6FD6, .2), 20, C), or = [0, 1, 2, 3].map(function (k) { return K.tore(.72 + k * .4, .011, M.laiton(), 0, 0, 0, C); });
    for (i = 0; i < 42; i++) { var y = 1 - (i + .5) / 21, a = i * 2.39996; N.push([Math.cos(a) * Math.sqrt(1 - y * y), y, Math.sin(a) * Math.sqrt(1 - y * y), q()]); }
    K.tour([[.001, 0], [.6, 0], [.62, .06], [.12, .14], [.05, .3], [.04, .42], [.001, .42]], M.acier(), -.7, 0, 0);
    var tab = tableau(K, 2.5, 1.25, 2.1, 1.75, -.7, function (x, w, h, Z) { var P = [[1, 0, 0], [2, 7, 0]]; for (var k = 3; k <= 20; k++) P.push([k, k <= 10 ? (k - 3) : k <= 18 ? k - 11 : k - 19, k <= 10 ? 1 : k <= 18 ? 2 : 3]); x.textAlign = 'center'; P.forEach(function (e) { var X = 24 + e[1] * 75, Y = 22 + e[2] * 72, on = e[0] === Z, g = [2, 10, 18].indexOf(e[0]) >= 0; x.fillStyle = on ? '#FFC93C' : g ? '#4A3E86' : '#24407F'; x.fillRect(X, Y, 69, 66); x.fillStyle = on ? '#142554' : '#fff'; x.font = '700 32px Roboto,sans-serif'; x.fillText(EL[e[0] - 1][0], X + 34, Y + 48); x.font = '500 15px Roboto,sans-serif'; x.fillText(e[0], X + 14, Y + 18); }); });
    var eN = K.etiq('', [-.7, 1.95, 0], { or: 1, dec: [0, .52, 0] }), eC = ['K', 'L', 'M', 'N'].map(function (n) { return K.etiq(n, [0, 0, 0], { nu: 1 }); });
    function ch(p) { return p.e && ION[p.Z] ? ION[p.Z] : 0; }
    return {
      p: { Z: 8, e: 0 }, r: 3.9, rh: 2.4, vue: [-.1, .22, 1], cible: [.45, 1.75, 0],
      ctl: [['r', 'Z', 'Numéro atomique Z', 1, 20, 1, ''], ['c', 'e', 'Je regarde', [[0, 'l’atome'], [1, 'son ion']]]],
      essais: [['Le sodium et son ion', { Z: 11, e: 1 }], ['Le chlore et son ion', { Z: 17, e: 1 }], ['Un gaz noble : le néon', { Z: 10, e: 0 }]],
      maj: function (p, t) {
        var Z = p.Z, A = EL[Z - 1][2], n = A - Z, R = A < 2 ? 0 : .115 * Math.cbrt(A) * 1.05, k, cp = 0, cn = 0; for (k = 0; k < 42; k++) { if (k >= A) continue; var v = N[Math.floor(k * 42 / A)], r = A < 5 ? .13 : R * (k % 3 === 2 ? .45 : 1), prot = (cp / Z <= cn / Math.max(1, n) && cp < Z) || cn >= n; if (A === 1) r = 0; (prot ? pr : ne).mettre(prot ? cp++ : cn++, v[0] * r, v[1] * r, v[2] * r, 1); } for (k = Z; k < 20; k++) pr.mettre(k, 0, -50, 0, 0); for (k = n; k < 22; k++) ne.mettre(k, 0, -50, 0, 0); pr.fini(); ne.fini();
        var L = couches(Z - ch(p)), id = 0; or.forEach(function (o, c) { o.visible = c < L.length; eC[c].vis(c < L.length).a([-.7 + (.72 + c * .4) * .72, 1.95 - (.72 + c * .4) * .72, .05]); for (var j = 0; j < (L[c] || 0); j++) { var a = j / L[c] * 2 * PI + t * (1.1 - c * .2), ra = .72 + c * .4; el.mettre(id++, Math.cos(a) * ra, Math.sin(a) * ra, 0, 1); } }); for (; id < 20; id++) el.mettre(id, 0, -50, 0, 0); el.fini(); C.rotation.y = Math.sin(t * .3) * .18;
        eN.txt(EL[Z - 1][1] + (ch(p) ? ' (ion)' : '')); if (der !== Z) { der = Z; tab.dessiner(Z); }
      },
      lire: function (p) { var Z = p.Z, c = ch(p), a = Math.abs(c), L = couches(Z - c); return [['Noyau', Z + ' p, ' + (EL[Z - 1][2] - Z) + ' n'], ['Électrons', String(Z - c)], ['Couches', L.length ? L.map(function (n, i) { return 'KLMN'[i] + n; }).join(' ') : 'aucune'], ['Symbole', EL[Z - 1][0] + (c ? '<sup>' + (a > 1 ? a : '') + (c > 0 ? '+' : '−') + '</sup>' : '')]]; },
      dire: function (p) { var Z = p.Z, c = ION[Z], v = couches(Z).pop(); if ([2, 10, 18].indexOf(Z) >= 0) return 'La couche externe est saturée : ce gaz noble est très stable et ne forme pas d’ion.'; if (p.e && c) return EL[Z - 1][1] + ' ' + (c > 0 ? 'perd ' + c : 'gagne ' + -c) + ' électron' + (Math.abs(c) > 1 ? 's' : '') + (Z === 1 ? ' : il ne reste que le noyau, un proton.' : ' et prend la même structure électronique qu’un gaz noble. Le noyau, lui, ne change pas.'); if (p.e) return 'Le ' + EL[Z - 1][1].toLowerCase() + ' ne forme pas d’ion simple courant : il partage ses électrons dans des liaisons covalentes.'; return 'Le noyau contient Z protons, entouré de Z électrons. Ici ' + v + ' électron' + (v > 1 ? 's' : '') + ' sur la couche externe : ce nombre fixe la colonne dans la classification. Les cercles sont un modèle, un électron n’a pas de trajectoire précise ; le vrai noyau est environ 100 000 fois plus petit que l’atome.'; }
    };
  };

  /* ── lv58 · L'eau : électrolyse et synthèse ───────────────────────────────── */
  S.lv58 = function (K) {
    var T = K.T, M = K.mat, q = K.alea(3), VH = 0, B = [], i, br = 0, ap = K.groupe(0, 0, 0);
    K.boite(1.9, .16, 1.3, M.laque(0x24345C), -1.1, .08, 0, .05); K.tour([[.001, .18], [.75, .18], [.82, .3], [.82, 1.15], [.88, 1.18]], M.verre(), -1.1, 0, 0); K.cyl(.79, .74, .76, M.liquide(0x9CCBEF, .42), -1.1, .6, 0, null, 64).castShadow = false;
    var tb = [-1.42, -.78].map(function (x, k) { K.tour([[.17, .5], [.17, 2.55], [.12, 2.66], [.001, 2.7]], M.verre(0xE4F0FB, .3), x, 0, 0); K.cyl(.035, .035, .55, M.acier(0xB9C2D0), x, .62, 0, null, 16); K.fil([[x, .36, 0], [x, .13, 0], [x, .13, .75], [k ? .9 : .5, .13, .75], [k ? .9 : .5, .35, .75]], .028, M.gomme(k ? 0xD8433B : 0x22283A), ap); return K.cyl(.15, .15, 1, M.liquide(0x9CCBEF, .5), x, 1.5, 0, null, 32); });
    for (i = 0; i <= 8; i++) [-1.42, -.78].forEach(function (x) { K.boite(i % 2 ? .06 : .1, .008, .01, M.mat(0x142554), x + .13, 2.6 - i * .22, .13, .002).castShadow = false; });
    K.boite(1.2, .8, .7, M.laque(0x24345C), .75, .42, .3, .08, ap); var ec = K.ecran(.8, .36, function (x, w, h, a) { x.textAlign = 'center'; x.fillStyle = '#FFC93C'; x.font = '700 150px Roboto,sans-serif'; x.fillText(a, w / 2, h * .72); }, .75, .52, .67, ap);
    var bu = K.nuee(new T.SphereGeometry(.026, 10, 8), M.verre(0xffffff, .7), 70); for (i = 0; i < 70; i++) B.push([i % 3 ? 0 : 1, q(), q() * .2 - .1, q() * .2 - .1, .6 + q() * .7]);
    /* synthèse : le dihydrogène brûle, l'eau se dépose sur un verre froid */
    var sy = K.groupe(1.1, 0, 0), fl = K.flamme(0, .95, 0, .5, sy, 0x7FB6FF, 0xD9ECFF); K.cyl(.05, .05, .9, M.laiton(), 0, .5, 0, sy); K.cyl(.32, .36, .08, M.laque(0x24345C), 0, .04, 0, sy); K.tour([[.55, 1.5], [.55, 2.35], [.5, 2.45], [.001, 2.47]], M.verre(), 0, 0, 0, sy); var gt = K.nuee(new T.SphereGeometry(.04, 12, 10), M.liquide(0x6FB3EA, .85), 60, sy);
    var eH = K.etiq('Dihydrogène', [-1.42, 2.72, 0]), eO = K.etiq('Dioxygène', [-.78, 2.72, 0], { dec: [.35, 0, 0] }), eG = K.etiq('Générateur', [.75, .84, .3], { nu: 1 }), eW = K.etiq('Eau formée', [1.1, 2.45, 0], { or: 1 }), der = '';
    var MOL = K.groupe(0, 0, 0); function mol(t, x, y, z, s) { var g = K.groupe(x, y, z, MOL), r = M.laque(0xD8433B), w = M.laque(0xF4F7FB); if (t === 'eau') { K.sph(.17, r, 0, 0, 0, g); K.sph(.11, w, -.16, -.1, 0, g); K.sph(.11, w, .16, -.1, 0, g); } else [-1, 1].forEach(function (d) { K.sph(t === 'h' ? .11 : .17, t === 'h' ? w : r, d * (t === 'h' ? .085 : .13), 0, 0, g); }); return g; }
    [['eau', 2.55, 2.4], ['eau', 2.55, 1.95], ['h', 3.75, 2.55], ['h', 3.75, 2.2], ['o', 3.75, 1.78]].forEach(function (e) { mol(e[0], e[1], e[2], 0); }); var fe = K.fleche(0x142554, .03, MOL), eM = K.etiq('2 H₂O', [2.55, 1.6, 0], { nu: 1 }), eN = K.etiq('2 H₂ + O₂', [3.75, 1.45, 0], { nu: 1 });
    function I(p) { return p.m ? 0 : Math.max(0, (p.U - 1.7) / (p.s ? 12 : 90)); }
    return {
      p: { m: 0, U: 9, s: 1 }, raz: function () { VH = br = 0; }, change: function (p, c) { if (c === 'm') { VH = br = 0; } }, r: 3.7, rh: 2.05, vue: [.05, .2, 1], cible: [.95, 1.4, 0],
      ctl: [['c', 'm', 'Expérience', [[0, 'électrolyse'], [1, 'synthèse']]], ['r', 'U', 'Tension du générateur', 0, 12, .5, 'V'], ['c', 's', 'Dans l’eau', [[1, 'un peu de soude'], [0, 'presque rien']]]],
      essais: [['Tension trop faible', { m: 0, U: 1.5, s: 1 }], ['Eau presque pure', { m: 0, U: 9, s: 0 }], ['Refaire de l’eau', { m: 1 }]],
      maj: function (p, t, dt) {
        var cur = I(p), i; if (!dt && !VH && !p.m) VH = 14; if (p.m) br = Math.min(1, br + dt * .12 + (dt ? 0 : .5)); else VH = Math.min(48, VH + cur * dt * 6.9);
        [VH, VH / 2].forEach(function (v, k) { var h = Math.max(.05, 2.05 - v * .035); tb[k].scale.y = h; tb[k].position.y = .52 + h / 2; });
        for (i = 0; i < 70; i++) { var b = B[i], a = (b[1] + t * b[4] * .8) % 1, x = b[0] ? -.78 : -1.42, vis = cur > .005 && i < 12 + cur * 80 && VH < 48; bu.mettre(i, x + b[2] * .9, .7 + a * (tb[b[0]].position.y + tb[b[0]].scale.y / 2 - .72), b[3] * .9, vis ? 1 : 0); } bu.fini();
        sy.visible = !!p.m; fl.vivre(t); for (i = 0; i < 60; i++) { var u = i * 2.4, y = 1.58 + (i * 37 % 60) / 60 * .8, c = br * 1.3 - i / 60; gt.mettre(i, Math.cos(u) * .53, y - Math.max(0, c - .8) * .3, Math.sin(u) * .53, K.borne(c * 1.4, 0, 1)); } gt.fini(); eW.vis(!!p.m && br > .2); eG.vis(!p.m); eH.vis(!p.m); eO.vis(!p.m); ap.visible = !p.m;
        fe.viser(p.m ? [3.45, 2.15, 0] : [2.9, 2.15, 0], [p.m ? -1 : 1, 0, 0], .5); if (der !== p.U + '' + p.m) { der = p.U + '' + p.m; ec.dessiner(p.m ? '0 V' : K.nb(p.U, 1) + ' V'); }
      },
      lire: function (p) { return p.m ? [['On brûle', '2 volumes de H₂'], ['avec', '1 volume de O₂'], ['On obtient', 'de l’eau'], ['Énergie', 'libérée']] : [['Intensité', K.nb(I(p) * 1000, 0) + ' mA'], ['Dihydrogène', K.nb(VH, 1) + ' mL'], ['Dioxygène', K.nb(VH / 2, 1) + ' mL'], ['Rapport des volumes', VH > .5 ? '2 pour 1' : '…']]; },
      dire: function (p) { return p.m ? 'Synthèse de l’eau : le dihydrogène brûle dans le dioxygène, 2 H₂ + O₂ → 2 H₂O. De la buée se dépose sur le verre froid. Expérience de professeur : le mélange des deux gaz détone.' : I(p) < .001 ? 'Rien ne se passe : il faut environ 1,7 V au moins pour décomposer l’eau.' : !p.s ? 'L’eau presque pure conduit très mal le courant : la réaction est très lente. Un peu de soude apporte des ions et la rend visible.' : 'Le courant décompose l’eau : 2 H₂O → 2 H₂ + O₂. Le dihydrogène se dégage à la cathode (borne −), le dioxygène à l’anode (borne +), avec deux fois moins de volume. Le temps est accéléré 60 fois.'; }
    };
  };

  /* ── lv59 · La pile Daniell ───────────────────────────────────────────────── */
  S.lv59 = function (K) {
    var T = K.T, M = K.mat, q = K.alea(5), us = 0, G = { Zn: [-.76, 2, 0xAEB7C6, 0xE8F2FA], Fe: [-.44, 2, 0x7D838F, 0xBFE0BE] }, D = { Cu: [.34, 2, 0xDD8148, 0x3E8FDB], Ag: [.8, 1, 0xEDF1F6, 0xE8F2FA] };
    K.boite(5, .12, 2, M.bois(0xC99B66), 0, .06, 0, .05); var P = K.groupe(0, .12, 0); becher(K, -1.25, 0, .8, 1.35, P); becher(K, 1.25, 0, .8, 1.35, P);
    var lg = M.liquide(0xE8F2FA, .5), ld = M.liquide(0x3E8FDB, .6); K.cyl(.77, .74, .95, lg, -1.25, .62, 0, P, 64).castShadow = false; K.cyl(.77, .74, .95, ld, 1.25, .62, 0, P, 64).castShadow = false;
    var mg = M.acier(0xAEB7C6), md = M.acier(0xDD8148), ag = K.boite(.34, 1.7, .06, mg, -1.5, 1.08, 0, .015, P), ad = K.boite(.34, 1.7, .06, md, 1.5, 1.08, 0, .015, P);
    K.tube([[-.85, .5, 0], [-.85, 1.35, 0], [-.6, 1.72, 0], [0, 1.8, 0], [.6, 1.72, 0], [.85, 1.35, 0], [.85, .5, 0]], .1, M.liquide(0xF2E7C4, .8), P);
    var ec = K.ecran(1.3, .6, function (x, w, h, a, b) { x.textAlign = 'center'; x.fillStyle = '#FFC93C'; x.font = '700 150px Roboto,sans-serif'; x.fillText(a, w / 2, h * .6); x.fillStyle = '#9DB6E8'; x.font = '500 40px Roboto,sans-serif'; x.fillText(b, w / 2, h * .88); }, 0, 2.95, -.3); K.cyl(.05, .05, 2.6, M.acier(), 0, 1.35, -.75, null, 16); K.boite(.3, .1, .5, M.acier(), 0, 2.62, -.5, .03);
    var f1 = [[-1.5, 2.05, 0], [-1.5, 2.95, 0], [-.72, 2.95, -.2]], f2 = [[.72, 2.95, -.2], [1.5, 2.95, 0], [1.5, 2.05, 0]]; K.fil(f1, .03, M.gomme(0x22283A)); K.fil(f2, .03, M.gomme(0xD8433B));
    var el = K.nuee(new T.SphereGeometry(.05, 14, 10), M.lumiere(0xFFC93C, .9), 14), ci = K.nuee(new T.SphereGeometry(.05, 14, 10), M.laque(0xD98A3A), 26), an = K.nuee(new T.SphereGeometry(.05, 14, 10), M.laque(0x7A5CC2), 12), c1 = K.courbe(f1), c2 = K.courbe(f2);
    var eg = K.etiq('', [-1.5, 2.1, 0], { dec: [-.35, 0, 0] }), ed = K.etiq('', [1.5, 2.1, 0], { dec: [.35, 0, 0] }), eS = K.etiq('Pont salin', [0, 1.98, 0], { nu: 1 }), eE = K.etiq('Électrons →', [-1.5, 3.05, 0], { or: 1 }), sg = K.etiq('', [-1.25, .3, .85], { nu: 1 }), sd = K.etiq('', [1.25, .3, .85], { nu: 1 }), der = '';
    function E(p) { var g = G[p.g], d = D[p.d]; return d[0] + .06 / d[1] * Math.log10(p.c) - g[0]; }
    return {
      p: { g: 'Zn', d: 'Cu', c: 1, f: 1 }, raz: function () { us = 0; }, change: function (p, c) { if (c === 'g' || c === 'd') us = 0; }, r: 3.5, rh: 2.2, vue: [.05, .24, 1], cible: [0, 1.65, 0],
      ctl: [['c', 'g', 'Borne négative', [['Zn', 'zinc'], ['Fe', 'fer']]], ['c', 'd', 'Borne positive', [['Cu', 'cuivre'], ['Ag', 'argent']]], ['r', 'c', 'Concentration à droite', .1, 2, .1, 'mol/L'], ['c', 'f', 'Circuit', [[1, 'fermé'], [0, 'ouvert']]]],
      essais: [['La pile Daniell', { g: 'Zn', d: 'Cu', c: 1, f: 1 }], ['Fer et cuivre', { g: 'Fe', d: 'Cu', c: 1, f: 1 }], ['Zinc et argent', { g: 'Zn', d: 'Ag', c: 1, f: 1 }]],
      maj: function (p, t, dt) {
        if (p.f) us = Math.min(1, us + dt * .025); var g = G[p.g], d = D[p.d], i; mg.color.setHex(g[2]); lg.color.setHex(g[3]); md.color.setHex(d[2]); ld.color.setHex(d[3]); ld.opacity = p.d === 'Cu' ? (.28 + .3 * Math.min(1, p.c)) * (1 - us * .3) : .5; ag.scale.set(1 - us * .5, 1, 1 - us * .4); ad.scale.set(1 + us * .35, 1, 1 + us * 2.2);
        for (i = 0; i < 14; i++) { var u = (i / 7 + t * .22) % 1, v = i < 7 ? c1.getPointAt(u) : c2.getPointAt(u); el.mettre(i, v.x, v.y, v.z, p.f ? 1 : 0); } el.fini();
        for (i = 0; i < 26; i++) { var a = (i * .137 + t * .12) % 1, z = Math.sin(i * 2.3) * .4, gauche = i < 13; if (gauche) ci.mettre(i, -1.35 + a * .55, .45 + (i * 31 % 13) / 13 * .65, z, p.f ? 1 - a * .4 : 0, g[2]); else ci.mettre(i, 1.02 + a * .4, .45 + (i * 31 % 13) / 13 * .65, z, p.f && a < .95 ? 1 : 0, d[2]); } ci.fini();
        for (i = 0; i < 12; i++) { var b = (i / 12 + t * .07) % 1, X = .85 - b * 1.7, Y = 1.35 + .52 * Math.sin(b * PI) - (b < .06 || b > .94 ? .2 : 0); an.mettre(i, X, Y, .02, p.f ? .8 : 0); } an.fini();
        var ig = p.g === 'Zn' ? 'Zn' : 'Fe', ch = p.d === 'Cu' ? 'Cu²⁺' : 'Ag⁺'; eg.txt((p.g === 'Zn' ? 'Zinc' : 'Fer') + ' (−)'); ed.txt((p.d === 'Cu' ? 'Cuivre' : 'Argent') + ' (+)'); sg.txt(ig + '²⁺ et SO₄²⁻'); sd.txt(ch + (p.d === 'Cu' ? ' et SO₄²⁻' : ' et NO₃⁻')); eE.vis(!!p.f); var s = K.nb(E(p), 2) + ' V'; if (s !== der) { der = s; ec.dessiner(s, 'voltmètre'); }
      },
      lire: function (p) { return [['Tension de la pile', K.nb(E(p), 2) + ' V'], ['Au pôle −', p.g + ' → ' + p.g + '²⁺ + 2 e⁻'], ['Au pôle +', p.d === 'Cu' ? 'Cu²⁺ + 2 e⁻ → Cu' : 'Ag⁺ + e⁻ → Ag'], ['Électrons', p.f ? 'de − vers +' : 'à l’arrêt']]; },
      dire: function (p) { return !p.f ? 'Circuit ouvert : il y a bien une tension entre les bornes, mais aucun électron ne circule, donc la réaction s’arrête.' : 'Le ' + (p.g === 'Zn' ? 'zinc' : 'fer') + ' s’oxyde : la lame s’amincit et donne ses électrons. Ils passent par le fil et réduisent les ions ' + (p.d === 'Cu' ? 'cuivre' : 'argent') + ', qui se déposent sur l’autre lame. Le pont salin laisse passer les ions et garde les solutions neutres. Plus les deux métaux sont éloignés dans la classification, plus la tension est grande.'; }
    };
  };

  /* ── lv60 · La vitesse d'une réaction ─────────────────────────────────────── */
  S.lv60 = function (K) {
    var T = K.T, M = K.mat, q = K.alea(9), t0 = 0, N = 44, A = [], i, tr = -1;
    K.boite(2.7, .14, 2.7, M.laque(0x24345C), -1.35, .07, 0, .06); [[-1.35, 1.32, -1.2, 2.5, 2.36, .03], [-2.6, 1.32, 0, .03, 2.36, 2.4], [-.1, 1.32, 0, .03, 2.36, 2.4], [-1.35, 1.32, 1.2, 2.5, 2.36, .03], [-1.35, 2.5, 0, 2.5, .03, 2.4]].forEach(function (b) { K.boite(b[3], b[4], b[5], M.verre(0xDCEBFA, .14), b[0], b[1], b[2], .01); });
    for (i = 0; i < 2 * N; i++) A.push({ x: q() * 2.2 - 1.1, y: q() * 2 + .1, z: q() * 2 - 1, a: q() * 2 - 1, b: q() * 2 - 1, c: q() * 2 - 1, f: 0 });
    var sa = K.nuee(new T.SphereGeometry(.09, 20, 14), M.laque(0x2F6FD6), N), sb = K.nuee(new T.SphereGeometry(.09, 20, 14), M.laque(0xF2B62E), N), sc = K.nuee(new T.SphereGeometry(.1, 20, 14), M.laque(0x2E9E6B), 2 * N), ec = K.nuee(new T.IcosahedronGeometry(1, 1), M.lumiere(0xFFE9A8, 1.6), 8), cat = K.nuee(new T.IcosahedronGeometry(.13, 0), M.acier(0x5A4A6E), 10), E = [], thermo = K.groupe(-3.05, .14, .9);
    K.cyl(.09, .09, 1.9, M.verre(0xffffff, .35), 0, 1, 0, thermo, 24); K.sph(.15, M.laque(0xD8433B), 0, .1, 0, thermo); var me = K.cyl(.05, .05, 1, M.laque(0xD8433B), 0, .6, 0, thermo, 16);
    var tab = tableau(K, 2.7, 1.6, 1.75, 1.75, -.5, function (x, w, h, p, k, t) { axes(x, w, h, 'temps (s)', 'Produit formé (%)'); var X = function (s) { return 74 + s / 120 * (w - 100); }, Y = function (v) { return h - 60 - v * (h - 110); }; x.textAlign = 'center'; x.fillStyle = '#9DB6E8'; x.font = '500 20px Roboto,sans-serif'; [30, 60, 90, 120].forEach(function (s) { x.fillText(s, X(s) - 6, h - 38); }); function tra(m, col, w2, dash) { x.setLineDash(dash || []); x.strokeStyle = col; x.lineWidth = w2; x.beginPath(); for (var s = 0; s <= m; s += 1) x.lineTo(X(s), Y(k * s / (1 + k * s))); x.stroke(); x.setLineDash([]); } tra(120, 'rgba(255,201,60,.35)', 3, [8, 8]); tra(Math.min(120, t), '#FFC93C', 6); var h2 = 1 / k; if (h2 < 120) { x.strokeStyle = '#7FD6AE'; x.lineWidth = 2; x.setLineDash([5, 6]); x.beginPath(); x.moveTo(74, Y(.5)); x.lineTo(X(h2), Y(.5)); x.lineTo(X(h2), h - 60); x.stroke(); x.setLineDash([]); x.fillStyle = '#7FD6AE'; x.textAlign = 'left'; x.font = '600 24px Roboto,sans-serif'; x.fillText('demi-réaction', X(h2) + 8, h - 74); } });
    function k(p) { return .1 * Math.exp(-(50000 - (p.k ? 5000 : 0)) / 8.314 / (p.T + 273) + 50000 / 8.314 / 298) * p.c; } function av(p) { var v = k(p) * t0; return v / (1 + v); }
    function relance() { t0 = 0; tr = -1; A.forEach(function (o) { o.f = 0; }); }
    K.etiq('Réactifs A et B, produit C', [-1.35, 2.56, 0]);
    return {
      p: { T: 25, c: .3, k: 0 }, raz: relance, change: relance, r: 3.65, rh: 2, vue: [.05, .25, 1], cible: [0, 1.35, 0],
      ctl: [['r', 'T', 'Température', 5, 65, 5, '°C'], ['r', 'c', 'Concentration de départ', .1, .6, .05, 'mol/L'], ['c', 'k', 'Catalyseur', [[0, 'sans'], [1, 'avec']]]],
      essais: [['Au réfrigérateur', { T: 5, c: .3, k: 0 }], ['On chauffe', { T: 55, c: .3, k: 0 }], ['Avec un catalyseur', { T: 25, c: .3, k: 1 }]],
      maj: function (p, t, dt) {
        if (!dt && !t0) t0 = 18; t0 = Math.min(125, t0 + dt * 5); var v = .55 * Math.sqrt((p.T + 273) / 298) * (1 + (p.T - 25) / 70), n = Math.round(N * (.25 + p.c / .6 * .75)), fin = Math.round(av(p) * n), i;
        A.forEach(function (o) { ['x', 'y', 'z'].forEach(function (e, j) { var s = 'abc'[j], b = j === 1 ? [.12, 2.2] : j ? [-1.05, 1.05] : [-1.1, 1.1]; o[e] += o[s] * v * dt * 1.4; if (o[e] < b[0] || o[e] > b[1]) { o[s] *= -1; o[e] = K.borne(o[e], b[0], b[1]); } }); });
        for (i = 0; i < N; i++) { var a = A[i], b = A[i + N], on = i < n, c = i < fin; if (c && !a.f) { a.f = 1; E.push([a.x, a.y, a.z, t]); if (E.length > 8) E.shift(); } sa.mettre(i, a.x - 1.35, a.y + .14, a.z, on && !c ? 1 : 0); sb.mettre(i, b.x - 1.35, b.y + .14, b.z, on && !c ? 1 : 0); sc.mettre(2 * i, a.x - 1.35, a.y + .14, a.z, on && c ? 1 : 0); sc.mettre(2 * i + 1, a.x - 1.21, a.y + .2, a.z, on && c ? .8 : 0); } sa.fini(); sb.fini(); sc.fini();
        for (i = 0; i < 8; i++) { var e = E[i], u = e ? t - e[3] : 9; ec.mettre(i, e ? e[0] - 1.35 : 0, e ? e[1] + .14 : 0, e ? e[2] : 0, dt && u < .5 ? .1 + u * .3 : 0); } ec.fini(); for (i = 0; i < 10; i++) cat.mettre(i, -2.35 + (i % 5) * .5, .24, i < 5 ? -.5 : .5, p.k ? 1 : 0, null, i, i * 2); cat.fini();
        me.scale.y = .2 + p.T / 65 * 1.3; me.position.y = .12 + me.scale.y / 2; if (Math.floor(t0 * 2) !== tr) { tr = Math.floor(t0 * 2); tab.dessiner(p, k(p), t0); }
      },
      lire: function (p) { var h = 1 / k(p); return [['Temps écoulé', K.nb(Math.min(t0, 120), 0) + ' s'], ['Produit formé', K.nb(av(p) * 100, 0) + ' %'], ['Demi-réaction', K.nb(h, h < 10 ? 1 : 0) + ' s'], ['Vitesse de départ', K.nb(k(p) * p.c * 1000, 1) + ' mmol/L/s']]; },
      dire: function (p) { return p.k ? 'Le catalyseur accélère la réaction en lui offrant un chemin plus facile. Il est retrouvé intact à la fin et ne change pas la quantité finale de produit.' : p.T > 40 ? 'Quand on chauffe, les particules vont plus vite : les chocs sont plus nombreux et surtout plus efficaces. C’est pour cela que les aliments se gâtent vite à la chaleur.' : p.T < 15 ? 'Au froid, les chocs efficaces deviennent rares : la réaction est ralentie. C’est le principe du réfrigérateur.' : 'A + B → C : pour réagir, A et B doivent se rencontrer avec assez d’énergie. Change la température, la concentration ou ajoute un catalyseur, puis compare les temps de demi-réaction.'; }
    };
  };

  /* ── lv61 · Les changements d'état de l'eau ───────────────────────────────── */
  S.lv61 = function (K) {
    var T = K.T, M = K.mat, q = K.alea(4), en = 0, tr = -1, N = 64, G = [], i, H = [];
    var br = K.groupe(-1.7, 0, 0); K.cyl(.5, .56, .2, M.laque(0x24345C), 0, .1, 0, br); K.cyl(.16, .18, .45, M.acier(), 0, .38, 0, br); var fl = K.flamme(0, .58, 0, .5, br); [0, 1, 2].forEach(function (k) { var a = k * 2.09 + .5; K.cyl(.03, .03, 1.15, M.acier(0x5A6684), Math.cos(a) * .72, .57, Math.sin(a) * .72, br, 12); }); K.tore(.72, .035, M.acier(0x5A6684), 0, 1.15, 0, br).rotation.x = PI / 2; K.boite(1.5, .03, 1.5, M.acier(0xC9CFDA), 0, 1.18, 0, .01, br);
    var be = K.groupe(-1.7, 1.17, 0); becher(K, 0, 0, .68, 1.35, be); var li = K.cyl(.64, .62, 1, M.liquide(0x8CC6EE, .6), 0, .5, 0, be, 56), gl = K.nuee(new T.RoundedBoxGeometry(.36, .36, .36, 3, .06), new T.MeshPhysicalMaterial({ color: 0xDDF1FF, roughness: .12, transparent: true, opacity: .8, clearcoat: 1 }), 10, be), bu = K.nuee(new T.SphereGeometry(.05, 12, 8), M.verre(0xffffff, .6), 30, be), va = []; for (i = 0; i < 9; i++) { var h = K.halo(0xE9F1FA, .6, be); h.material.opacity = 0; va.push(h); }
    K.cyl(.035, .035, 1.9, M.verre(0xffffff, .5), .42, 1.1, .1, be, 16); var me = K.cyl(.02, .02, 1, M.laque(0xD8433B), .42, .6, .1, be, 10); K.sph(.055, M.laque(0xD8433B), .42, .2, .1, be);
    /* loupe : les molécules */
    var lo = K.groupe(.35, 1.75, .3); K.tore(.78, .06, M.laiton(), 0, 0, 0, lo); var dq = K.poser(new T.CircleGeometry(.78, 64), new T.MeshBasicMaterial({ color: 0xEAF4FE }), 0, 0, -.12, lo); dq.castShadow = false; K.cyl(.055, .055, 1.05, M.bois(0x9A5E36), 0, -1.3, 0, lo); for (i = 0; i < 26; i++) { G.push([q() * 2 - 1, q() * 2 - 1, q() * 6.3, q() * 6.3]); } var mo = K.nuee(new T.SphereGeometry(.085, 20, 14), M.laque(0xD8433B), 26, lo), mh = K.nuee(new T.SphereGeometry(.05, 14, 10), M.laque(0xF4F7FB), 52, lo);
    var tab = tableau(K, 2.3, 1.45, 2.55, 1.75, -.6, function (x, w, h, L, u, Te) { axes(x, w, h, 'temps', 'Température (°C)'); var X = function (v) { return 74 + v * (w - 100); }, Y = function (v) { return h - 60 - (v + 20) / 145 * (h - 110); }; x.fillStyle = '#9DB6E8'; x.font = '500 20px Roboto,sans-serif'; x.textAlign = 'right'; [0, 50, 100].forEach(function (v) { x.fillText(v, 66, Y(v) + 7); }); x.lineWidth = 3; x.strokeStyle = 'rgba(255,201,60,.35)'; x.beginPath(); L.forEach(function (q) { x.lineTo(X(q[0]), Y(q[1])); }); x.stroke(); x.strokeStyle = '#FFC93C'; x.lineWidth = 6; x.beginPath(); for (var i = 0; i < L.length; i++) { if (L[i][0] <= u) x.lineTo(X(L[i][0]), Y(L[i][1])); else break; } x.lineTo(X(u), Y(Te)); x.stroke(); x.fillStyle = '#fff'; x.beginPath(); x.arc(X(u), Y(Te), 9, 0, 7); x.fill(); });
    var eT = K.etiq('', [-1.7, 3.35, 0], { or: 1 }), eS = K.etiq('', [.35, 2.75, .3]);
    function Eb(p) { return { 0: 100, 1400: 95, 4000: 87 }[p.h]; }
    /* énergie en J/g : glace, fusion, eau, ébullition */
    function pas(p) { var e = Eb(p); return [42, 334, 4.18 * e, 2260]; }
    function etat(p) { var L = pas(p), e = en, i = 0; while (i < 3 && e >= L[i]) e -= L[i++]; e = Math.min(e, L[i]); return { i: i, f: e / L[i], T: i === 0 ? -20 + e / 2.1 : i === 1 ? 0 : i === 2 ? e / 4.18 : Eb(p) }; }
    function courbe(p) { var L = pas(p), s = L[0] + L[1] + L[2] + L[3], a = 0; return [[0, -20], [a += L[0] / s, 0], [a += L[1] / s, 0], [a += L[2] / s, Eb(p)], [1, Eb(p)]]; }
    var tot = function (p) { return pas(p).reduce(function (a, b) { return a + b; }, 0); };
    return {
      p: { P: 500, m: 200, h: 0 }, raz: function () { en = 0; tr = -1; }, change: function (p, c) { if (c === 'h') en = Math.min(en, tot(p)); tr = -1; }, r: 3.7, rh: 2.1, vue: [.02, .2, 1], cible: [.6, 1.7, 0],
      ctl: [['r', 'P', 'Puissance du brûleur', 0, 1000, 50, 'W'], ['r', 'm', 'Masse de glace', 50, 400, 50, 'g'], ['c', 'h', 'Où est-on ?', [[0, 'Douala, 0 m'], [1400, 'Bafoussam, 1 400 m'], [4000, 'haut du Mont Cameroun']]], ['b', 'Fusion', function () { en = 180; tr = -1; }], ['b', 'Ébullition', function (p) { en = 42 + 334 + 4.18 * 100 + 300; tr = -1; }]],
      essais: [['Chauffer fort', { P: 1000, m: 200 }], ['Deux fois plus de glace', { P: 500, m: 400 }], ['En haute montagne', { P: 500, m: 200, h: 4000 }]],
      maj: function (p, t, dt) {
        if (!dt && !en) en = 180; en = Math.min(tot(p) * .97, en + p.P / p.m * dt * 40); var s = etat(p), i, n = Math.max(2, Math.round(p.m / 40)), fonte = s.i === 0 ? 1 : s.i === 1 ? 1 - s.f : 0, plein = .25 + p.m / 400 * .75, niv = (s.i === 0 ? .02 : s.i === 1 ? s.f : s.i === 2 ? 1 : 1 - s.f * .9) * plein; fl.visible = p.P > 0; fl.scale.setScalar(.55 + p.P / 1400); fl.vivre(t);
        li.scale.y = Math.max(.02, niv); li.position.y = .13 + niv / 2; for (i = 0; i < 10; i++) { var e = Math.pow(fonte, .45), col = i % 4, et = i >> 2; gl.mettre(i, [-.2, .22, -.18, .2][col], Math.max(.13 + .18 * e + et * .37 * e, s.i ? .13 + niv - .06 : 0), [-.2, -.18, .22, .2][col], i < n ? e : 0, null, 0, i * .5); } gl.fini();
        var bo = s.i === 3 && p.P > 0; for (i = 0; i < 30; i++) { var a = (i * .37 + t * (.6 + i % 5 * .12)) % 1; bu.mettre(i, Math.cos(i * 2.4) * .5 * Math.sqrt(i / 30), .15 + a * niv, Math.sin(i * 2.4) * .5 * Math.sqrt(i / 30), bo && i < 6 + p.P / 40 ? .5 + a : 0); } bu.fini(); va.forEach(function (v, k) { var a = (k / 9 + t * .22) % 1; v.position.set(Math.sin(k * 2 + t * .7) * .25, 1.3 + a * 1.1, 0); v.scale.setScalar(.5 + a * .9); v.material.opacity = bo ? .5 * Math.sin(a * PI) : 0; });
        me.scale.y = .1 + (s.T + 20) / 125 * 1.4; me.position.y = .2 + me.scale.y / 2;
        /* molécules : rangées, serrées en désordre, dispersées */
        var gaz = s.i === 3 ? K.doux(s.f * 6) : 0, liq = s.i === 0 ? 0 : s.i === 1 ? s.f : 1, am = .012 + (s.T + 20) / 120 * .03; G.forEach(function (g, k) { var c = k % 5, r = k / 5 | 0, x = -.42 + c * .21 + (r % 2) * .1, y = -.42 + r * .18, xl = x + Math.sin(t * .9 + g[2]) * .1, yl = y * .92 - .06 + Math.cos(t * .8 + g[3]) * .08, a = t * (.9 + k % 4 * .2) + g[2], xg = Math.sin(a) * .62, yg = Math.sin(a * 1.37 + g[3]) * .62, d = Math.hypot(xg, yg); if (d > .64) { xg *= .64 / d; yg *= .64 / d; } var fd = K.doux(K.borne(liq * 1.6 - k / 44, 0, 1)); x = K.mel(x, xl, fd) + Math.sin(t * 21 + k) * am; y = K.mel(y, yl, fd) + Math.cos(t * 19 + k * 2) * am; var cache = gaz * (k % 2 ? 1 : 0); x = K.mel(x, xg, gaz); y = K.mel(y, yg, gaz); if (r > 4) cache = 1; mo.mettre(k, x, y, 0, 1 - cache); var o = fd * (g[2] + t * .8); [-.9, .9].forEach(function (b, j) { mh.mettre(2 * k + j, x + Math.sin(b + o) * .1, y - Math.cos(b + o) * .1, .02, 1 - cache); }); }); mo.fini(); mh.fini();
        eT.txt(K.nb(s.T, 0) + ' °C'); eS.txt(['Solide : molécules rangées', 'Fusion : la glace fond', 'Liquide : elles glissent', 'Vapeur : elles se dispersent'][s.i]); var u = en / tot(p); if (Math.floor(u * 300) !== tr) { tr = Math.floor(u * 300); tab.dessiner(courbe(p), u, s.T); }
      },
      lire: function (p) { var s = etat(p); return [['Température', K.nb(s.T, 0) + ' °C'], ['État', ['glace', 'glace + eau', 'eau liquide', 'eau + vapeur'][s.i]], ['Énergie reçue', K.nb(en * p.m / 1000, 0) + ' kJ'], ['L’eau bout à', Eb(p) + ' °C']]; },
      dire: function (p) { var s = etat(p); return p.P === 0 ? 'Sans chauffage, rien ne change ici : la simulation ne compte pas la chaleur de la pièce.' : s.i === 1 ? 'Pendant la fusion, la température reste à 0 °C : toute la chaleur sert à défaire l’ordre du solide. C’est un palier.' : s.i === 3 ? 'L’eau bout à ' + Eb(p) + ' °C et y reste, même si on chauffe plus fort : elle s’évapore seulement plus vite.' + (p.h ? ' En altitude, la pression est plus basse, donc l’eau bout moins chaud : le haricot met plus longtemps à cuire.' : '') : 'La chaleur agite les molécules : la température monte. Observe la courbe, elle s’arrête de monter à chaque changement d’état. La masse, elle, ne change pas quand la glace fond. Le temps est accéléré 40 fois.'; }
    };
  };
})(window);
