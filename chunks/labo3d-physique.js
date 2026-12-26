/* VÉRITAS — Laboratoires en 3D : physique, chimie, électrotechnique.
   Le mode d'emploi d'une scène est en tête de labo3d.js. Mêmes lois et mêmes
   grandeurs que les simulations en plan de labo.js. */
(function (W) {
  'use strict';
  var S = W.VRT3D_SCENES = W.VRT3D_SCENES || {};

  /* Point à la distance d (en unités) le long d'une ligne brisée. */
  function ligne(P) {
    var L = [0]; for (var i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]));
    var n = L[L.length - 1];
    return { n: n, a: function (d) { d = ((d % n) + n) % n; var i = 1; while (L[i] < d) i++; var k = (d - L[i - 1]) / (L[i] - L[i - 1] || 1), a = P[i - 1], b = P[i]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; } };
  }
  /* cadran : aiguille + échelle */
  function cadran(K, x, z, lettre) {
    var T = K.T, g = K.groupe(x, 0, z); K.boite(1.15, .95, .5, K.mat.laque(0xF7F9FC), 0, .5, 0, .1, g); K.boite(1.15, .16, .54, K.mat.laque(0x142554), 0, .1, 0, .06, g);
    var t = K.tex(256, 176, function (c, w, h) { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#142554'; c.lineWidth = 4; c.beginPath(); c.arc(w / 2, h * .92, 112, Math.PI * 1.2, Math.PI * 1.8); c.stroke(); for (var i = 0; i <= 10; i++) { var a = Math.PI * (1.2 + .06 * i), l = i % 5 ? 12 : 24; c.beginPath(); c.moveTo(w / 2 + Math.cos(a) * 112, h * .92 + Math.sin(a) * 112); c.lineTo(w / 2 + Math.cos(a) * (112 - l), h * .92 + Math.sin(a) * (112 - l)); c.stroke(); } c.fillStyle = '#1E499B'; c.font = '700 44px Roboto,sans-serif'; c.textAlign = 'center'; c.fillText(lettre, w / 2, h * .8); });
    var f = new T.Mesh(new T.PlaneGeometry(.96, .66), new T.MeshBasicMaterial({ map: t, toneMapped: false })); f.position.set(0, .56, .256); g.add(f);
    var pv = K.groupe(0, .29, .275, g), ai = K.boite(.022, .42, .012, K.mat.laque(0xD8433B), 0, .21, 0, .004, pv); ai.castShadow = false;
    g.aiguille = function (k) { pv.rotation.z = (.3 - .6 * K.borne(k, 0, 1)) * Math.PI; }; return g;
  }

  /* ═══ CIRCUIT ÉLECTRIQUE (lv1, et lv40 en anglais) ═══════════════════════ */
  function circuit(K, lv) {
    var T = K.T, en = lv.cat === 'english', M = K.mat, tr = function (f, a) { return en ? a : f; };
    K.boite(7, .18, 4.9, M.bois(), 0, .09, 0, .08);
    var Y = .3, fil = M.laque(0xD8433B, .4), filN = M.laque(0x22325F, .4);
    /* pile */
    var pile = K.groupe(-2.7, .18, 0); K.boite(1, .22, 2.3, M.laque(0x24345C), 0, .11, 0, .06, pile);
    [-.27, .27].forEach(function (x, i) { var c = K.cyl(.24, .24, 1.75, M.laque(i ? 0x1E499B : 0x142554, .3), x, .42, 0, pile); c.rotation.x = Math.PI / 2; var d = K.cyl(.243, .243, .42, M.laiton(), x, .42, i ? .62 : -.62, pile); d.rotation.x = Math.PI / 2; var e = K.cyl(.09, .09, .12, M.acier(), x, .42, i ? .92 : -.92, pile); e.rotation.x = Math.PI / 2; });
    K.etiq('+', [-2.7, .95, -1], { or: 1, nu: 1 }); K.etiq('−', [-2.7, .95, 1], { nu: 1 });
    var eU = K.etiq('', [-2.7, 1, 0]);
    /* lampes */
    function lampe(nom) {
      var g = K.groupe(0, .18, 0); K.cyl(.46, .52, .2, M.laque(0xF7F9FC), 0, .1, 0, g); K.cyl(.2, .24, .34, M.laiton(), 0, .37, 0, g); for (var i = 0; i < 4; i++) K.tore(.215, .02, M.laiton(), 0, .26 + i * .075, 0, g).rotation.x = Math.PI / 2;
      var b = K.groupe(0, .2, 0, g); K.tour([[.17, .34], [.19, .48], [.3, .66], [.42, .88], [.45, 1.08], [.4, 1.28], [.27, 1.43], [.1, 1.5], [.001, 1.505]], M.verre(0xEAF3FF, .2), 0, 0, 0, b);
      var fm = M.lumiere(0xFFB733, 0); K.tube([[-.13, .36, 0], [-.12, .72, 0], [-.15, .95, 0], [-.08, 1.05, .03], [-.03, .95, 0], [.03, 1.05, -.03], [.08, .95, 0], [.15, .98, 0], [.12, .72, 0], [.13, .36, 0]], .013, fm, b, { s: 8, n: 60 });
      var h = K.halo(0xFFC247, 2.6, b); h.position.y = 1; var L = new T.PointLight(0xFFC05A, 0, 5, 1.6); L.position.y = 1.1; b.add(L);
      g.et = K.etiq(nom, b, { dec: [0, 1.75, 0] }); g.bulbe = b;
      g.briller = function (P) { var k = P > 0 ? K.borne(.5 + Math.log10(P) / 3, .04, 1) : 0; fm.emissiveIntensity = k * 4; fm.color.setHSL(.09, 1, .15 + k * .5); h.material.opacity = k * .95; h.scale.setScalar(1.2 + k * 2.4); L.intensity = k * 9; };
      return g;
    }
    var A = lampe('L₁'), B = lampe('L₂');
    /* interrupteur à couteau */
    var it = K.groupe(-1.4, .18, -1.7); K.boite(1.15, .12, .5, M.laque(0x24345C), 0, .06, 0, .04, it); [-.42, .42].forEach(function (x) { K.boite(.1, .28, .2, M.laiton(), x, .24, 0, .02, it); }); var lame = K.groupe(-.42, .32, 0, it); K.boite(.92, .05, .12, M.cuivre(), .42, 0, 0, .015, lame); K.cyl(.07, .07, .3, M.laque(0xD8433B), .9, .1, 0, lame);
    var am = cadran(K, -.95, 1.72, 'A'); am.position.y = .18;
    /* fils : un jeu par montage */
    var G = [K.groupe(), K.groupe()], y = Y, zh = -1.7, zb = 1.7;
    function trace(P, m, g) { K.fil(P, .042, m, g); }
    [0, 1].forEach(function (i) { var g = G[i]; trace([[-2.7, y + .3, -1], [-2.7, y, zh], [-1.85, y, zh]], fil, g); trace([[-1.4, y, zb], [-2.7, y, zb], [-2.7, y + .3, 1]], filN, g); });
    trace([[-.95, y, zh], [.2, y, zh]], fil, G[0]); trace([[.8, y, zh], [2.6, y, zh], [2.6, y, -.3]], fil, G[0]); trace([[2.6, y, .3], [2.6, y, zb], [-.5, y, zb]], filN, G[0]);
    trace([[-.95, y, zh], [2.6, y, zh], [2.6, y, -.3]], fil, G[1]); trace([[.6, y, zh], [.6, y, -.3]], fil, G[1]); trace([[2.6, y, .3], [2.6, y, zb], [-.5, y, zb]], filN, G[1]); trace([[.6, y, .3], [.6, y, zb]], filN, G[1]);
    var j1 = K.sph(.09, M.laiton(), .6, y, zh, G[1]), j2 = K.sph(.09, M.laiton(), .6, y, zb, G[1]);
    var e = y + .1, serie = ligne([[-2.7, e, 0], [-2.7, e, zh], [2.6, e, zh], [2.6, e, zb], [-2.7, e, zb], [-2.7, e, 0]]), b1 = ligne([[-2.7, e, 0], [-2.7, e, zh], [.6, e, zh], [.6, e, zb], [-2.7, e, zb], [-2.7, e, 0]]), b2 = serie;
    var N = 34, el = K.nuee(new T.SphereGeometry(.062, 14, 10), M.lumiere(0x4FA3FF, .9), N * 2), d1 = 0, d2 = 0;
    function calc(p) {
      var F = p.inter === 1, a = p.l1 === 1, r = { I: 0, I1: 0, I2: 0, U1: 0, U2: 0, Req: Infinity };
      if (p.mode === 'serie') { r.Req = a ? p.R1 + p.R2 : Infinity; if (F && a) { r.I = r.I1 = r.I2 = p.U / r.Req; r.U1 = p.R1 * r.I; r.U2 = p.R2 * r.I; } }
      else { r.Req = a ? p.R1 * p.R2 / (p.R1 + p.R2) : p.R2; if (F) { r.I1 = a ? p.U / p.R1 : 0; r.I2 = p.U / p.R2; r.I = r.I1 + r.I2; r.U1 = a ? p.U : 0; r.U2 = p.U; } }
      return r;
    }
    function mA(x) { return x >= 1 ? K.nb(x, 2) + ' A' : K.nb(x * 1000, x < .01 ? 1 : 0) + ' mA'; }
    var pos = 0, lm = 0, dv = 0;
    return {
      p: { U: 12, R1: 40, R2: 40, mode: 'serie', inter: 1, l1: 1 }, r: 4.8, vue: [.12, .85, 1], cible: [0, .35, 0], socle: 4.9,
      ctl: [['c', 'mode', tr('Montage', 'Circuit'), [['serie', tr('En série', 'Series')], ['parallele', tr('En dérivation', 'Parallel')]]], ['c', 'inter', tr('Interrupteur', 'Switch'), [[1, tr('Fermé', 'Closed')], [0, tr('Ouvert', 'Open')]]], ['c', 'l1', tr('Lampe L₁', 'Lamp L₁'), [[1, tr('Vissée', 'In place')], [0, tr('Dévissée', 'Removed')]]], ['r', 'U', tr('Tension de la pile', 'Battery voltage'), 1, 24, 1, 'V'], ['r', 'R1', tr('Résistance de L₁', 'Resistance of L₁'), 10, 500, 10, 'Ω'], ['r', 'R2', tr('Résistance de L₂', 'Resistance of L₂'), 10, 500, 10, 'Ω']],
      essais: [[tr('Dévisser une lampe en série', 'Remove one lamp in series'), { mode: 'serie', inter: 1, l1: 0 }], [tr('La même panne en dérivation', 'The same fault in parallel'), { mode: 'parallele', inter: 1, l1: 0 }], [tr('Deux lampes différentes', 'Two different lamps'), { mode: 'serie', inter: 1, l1: 1, R1: 20, R2: 100 }]],
      maj: function (p, t, dt) {
        var c = calc(p), par = p.mode === 'parallele', k = dt ? Math.min(1, dt * 6) : 1; pos += ((par ? 1 : 0) - pos) * k; lm += ((p.inter ? 0 : 1) - lm) * k; dv += ((p.l1 ? 0 : 1) - dv) * k;
        G[0].visible = pos < .5; G[1].visible = pos >= .5; j1.visible = j2.visible = true;
        A.position.set(K.mel(.5, .6, pos), .18, K.mel(zh, 0, pos)); B.position.set(2.6, .18, 0); A.bulbe.position.y = .2 + dv * 1.1; A.bulbe.rotation.y = dv * 9; lame.rotation.z = lm * .85;
        A.briller(c.U1 * c.I1); B.briller(c.U2 * c.I2); am.aiguille(c.I > 0 ? .12 + .88 * K.borne((Math.log10(c.I) + 3) / 3.4, 0, 1) : 0);
        d1 -= dt * K.borne(c.I1 > 0 ? 1.1 + Math.log10(c.I1) * .38 : 0, 0, 2) * 1.5; d2 -= dt * K.borne(c.I2 > 0 ? 1.1 + Math.log10(c.I2) * .38 : 0, 0, 2) * 1.5;
        for (var i = 0; i < N; i++) { var a = serie.a(d2 + i * serie.n / N), b = par ? b1.a(d1 + i * b1.n / N) : [0, -50, 0]; el.mettre(i, a[0], a[1], a[2], 1); el.mettre(N + i, b[0], b[1], b[2], par && p.l1 ? 1 : 0); } el.fini();
        eU.txt(K.nb(p.U, 0) + ' V'); A.et.txt('L₁ · ' + (c.U1 ? K.nb(c.U1, 1) + ' V' : '0 V')); B.et.txt('L₂ · ' + (c.U2 ? K.nb(c.U2, 1) + ' V' : '0 V'));
      },
      lire: function (p) { var c = calc(p); return [[tr('Intensité de la pile', 'Battery current'), mA(c.I)], ['I₁', mA(c.I1)], ['I₂', mA(c.I2)], [tr('Résistance équivalente', 'Equivalent resistance'), isFinite(c.Req) ? K.nb(c.Req, 1) + ' Ω' : tr('circuit coupé', 'open circuit')], [tr('Puissance', 'Power'), K.nb(p.U * c.I, 2) + ' W']]; },
      dire: function (p) {
        if (!p.inter) return tr('L’interrupteur est ouvert : la boucle est coupée, aucun courant ne circule.', 'The switch is open: the loop is broken and no current flows.');
        if (!p.l1) return p.mode === 'serie' ? tr('En série, il n’y a qu’un seul chemin : une lampe dévissée éteint tout le circuit.', 'In series there is one single path: removing one lamp turns everything off.') : tr('En dérivation, chaque lampe a sa propre branche : L₂ continue de briller sans L₁. C’est le montage de la maison.', 'In parallel each lamp has its own branch: L₂ keeps shining without L₁. This is how homes are wired.');
        return p.mode === 'serie' ? tr('En série, la même intensité traverse les deux lampes et la tension de la pile se partage : U = U₁ + U₂.', 'In series the same current flows through both lamps and the voltage is shared: V = V₁ + V₂.') + (p.R1 !== p.R2 ? tr(' La plus grande résistance reçoit la plus grande part, donc elle brille plus.', ' The larger resistance takes the larger share, so it glows more.') : '') : tr('En dérivation, chaque lampe reçoit toute la tension et les intensités s’ajoutent : I = I₁ + I₂.', 'In parallel each lamp gets the full voltage and the currents add up: I = I₁ + I₂.');
      }
    };
  }
  S.lv1 = circuit; S.lv40 = circuit;

  /* ═══ FORCES ET MOUVEMENT (lv2) ══════════════════════════════════════════ */
  S.lv2 = function (K) {
    var T = K.T, M = K.mat, g = 9.81, x = 0, v = 0, pause = 0, X0 = -3.1, L = 6.2;
    K.boite(8, .24, 2, M.bois(), 0, .12, 0, .06); K.boite(8, .05, .1, M.laiton(), 0, .26, .86, .02);
    for (var i = 0; i <= 10; i++) { K.boite(.02, .012, i % 5 ? .16 : .3, M.laque(0x142554), X0 + i * L / 10, .247, .66, .002).castShadow = false; if (i % 5 === 0) K.etiq(i + ' m', [X0 + i * L / 10, .2, 1.05], { nu: 1, dec: [0, -.32, 0] }); }
    var bl = K.groupe(0, .24, 0), co = K.boite(1, 1, 1, M.brosse(0x9FB1CC), 0, .5, 0, .05, bl), cr = K.tore(.09, .025, M.acier(), .56, .5, 0, bl), ban = K.boite(1.01, .16, 1.01, M.laque(0x1E499B), 0, .5, 0, .02, bl);
    var F = K.fleche(0xFFB300, .065), f = K.fleche(0xD8433B, .055), P = K.fleche(0x142554, .055), R = K.fleche(0x2E9E6B, .055), eF = K.etiq('F', [0, 0, 0], { nu: 1 }), ef = K.etiq('f', [0, 0, 0], { nu: 1 }), eP = K.etiq('P', [0, 0, 0], { nu: 1 }), eR = K.etiq('R', [0, 0, 0], { nu: 1 });
    function bilan(p) { var N = p.mass * g, fm = p.friction * N, ft = v > .001 ? fm : Math.min(p.force, fm); return { N: N, fm: fm, ft: ft, a: v > .001 || p.force > fm ? (p.force - fm) / p.mass : 0 }; }
    function repart() { x = 0; v = 0; pause = 0; }
    return {
      p: { mass: 2, force: 10, friction: .3 }, raz: repart, change: function (p, c) { if (!c) repart(); }, r: 4.9, rh: 2.7, vue: [.25, .35, 1], cible: [0, .55, 0], socle: 4.9,
      ctl: [['r', 'force', 'Force de traction F', 0, 50, 1, 'N'], ['r', 'mass', 'Masse du bloc', .5, 10, .5, 'kg'], ['r', 'friction', 'Coefficient de frottement', 0, 1, .05, ''], ['a', 'Remettre au départ', repart]],
      essais: [['Un sol sans frottement', { friction: 0, force: 4, mass: 2 }], ['Pousser sans réussir', { friction: .6, force: 20, mass: 5 }], ['Doubler la masse', { friction: .1, force: 20, mass: 8 }]],
      maj: function (p, t, dt) {
        var b = bilan(p); if (pause > 0) { pause -= dt; if (pause <= 0) repart(); } else { v = Math.max(0, v + b.a * dt); x += v * dt; if (x >= 10) { x = 10; v = 0; pause = 1.1; } }
        b = bilan(p); var s = .5 + .42 * Math.cbrt(p.mass), h = s * .8, X = X0 + x * L / 10; bl.position.x = X; co.scale.set(s, h, s); co.position.y = h / 2; ban.scale.set(s, 1, s); ban.position.y = h / 2; cr.position.set(s / 2 + .07, h / 2, 0);
        var q = function (n) { return n ? .35 + Math.min(2, n / 34) : 0; }, y = .24 + h / 2;
        F.viser([X + s / 2 + .14, y, 0], [1, 0, 0], q(p.force)); f.viser([X - s / 2, .34, 0], [-1, 0, 0], q(b.ft)); R.viser([X, .24 + h, 0], [0, 1, 0], q(b.N)); P.viser([X, y, s / 2 + .1], [0, -1, 0], Math.min(q(b.N), y + 0)); P.visible = false; P.viser([X + .001, y + 0, s / 2 + .14], [0, -1, 0], Math.min(y - .05, q(b.N)));
        eF.vis(p.force > 0).a([X + s / 2 + .2 + q(p.force), y + .15, 0]).txt('Traction ' + K.nb(p.force, 0) + ' N'); ef.vis(b.ft > 0).a([X - s / 2 - q(b.ft), .46, 0]).txt('Frottement ' + K.nb(b.ft, 1) + ' N'); eR.a([X, .24 + h + q(b.N), 0]).txt('Réaction ' + K.nb(b.N, 0) + ' N'); eP.a([X + .1, .3, s / 2 + .5]).txt('Poids ' + K.nb(b.N, 0) + ' N');
      },
      lire: function (p) { var b = bilan(p); return [['Accélération', K.nb(b.a, 2) + ' m/s²'], ['Vitesse', K.nb(v, 1) + ' m/s'], ['Force résultante', K.nb(v > 0 || b.a ? p.force - b.fm : 0, 1) + ' N'], ['Distance', K.nb(x, 1) + ' m']]; },
      dire: function (p) { var b = bilan(p); if (!p.force && v < .01) return 'Sans traction, le poids et la réaction du sol s’annulent : le bloc reste au repos.'; if (!b.a && v < .01) return 'La traction ne dépasse pas le frottement maximal (' + K.nb(b.fm, 1) + ' N) : le bloc ne bouge pas, les forces se compensent.'; return !p.friction ? 'Sans frottement, toute la traction accélère le bloc : a = F / m.' : b.a < 0 ? 'Le frottement l’emporte sur la traction : le bloc ralentit jusqu’à l’arrêt.' : 'Deuxième loi de Newton : a = (F − f) / m = (' + K.nb(p.force, 0) + ' − ' + K.nb(b.fm, 1) + ') / ' + K.nb(p.mass, 1) + '. Plus la masse est grande, plus l’accélération est faible.'; }
    };
  };

  /* ═══ OPTIQUE : RÉFRACTION (lv9) ═════════════════════════════════════════ */
  S.lv9 = function (K) {
    var T = K.T, M = K.mat, Y = .52, Rd = 3.3;
    K.cyl(Rd + .25, Rd + .32, .22, M.laque(0x24345C), 0, .11, 0, null, 96);
    var t = K.tex(1024, 1024, function (x, w) {
      var c = w / 2; x.fillStyle = '#FBFCFE'; x.beginPath(); x.arc(c, c, c, 0, 7); x.fill(); x.translate(c, c); x.strokeStyle = '#142554'; x.fillStyle = '#142554'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '600 26px Roboto,sans-serif';
      for (var i = 0; i < 360; i += 2) { var a = i * Math.PI / 180, l = i % 10 ? 14 : 30; x.lineWidth = i % 10 ? 1.5 : 3; x.beginPath(); x.moveTo(Math.cos(a) * c * .985, Math.sin(a) * c * .985); x.lineTo(Math.cos(a) * (c * .985 - l), Math.sin(a) * (c * .985 - l)); x.stroke(); if (i % 10 === 0) { var n = i % 180; n = n > 90 ? 180 - n : n; x.save(); x.translate(Math.cos(a) * c * .87, Math.sin(a) * c * .87); x.rotate(a + Math.PI / 2); x.fillText(n, 0, 0); x.restore(); } }
      x.setLineDash([16, 12]); x.lineWidth = 3; x.strokeStyle = '#1E499B'; x.beginPath(); x.moveTo(-c * .8, 0); x.lineTo(c * .8, 0); x.stroke(); x.setLineDash([]); x.lineWidth = 2; x.globalAlpha = .4; x.beginPath(); x.moveTo(0, -c * .8); x.lineTo(0, c * .8); x.stroke();
    });
    var d = K.poser(new T.CircleGeometry(Rd, 96), new T.MeshStandardMaterial({ map: t, roughness: .5 }), 0, .225, 0); d.rotation.x = -Math.PI / 2; d.castShadow = false;
    /* demi-cylindre de verre, face plane en x = 0 */
    var sh = new T.Shape(); sh.absarc(0, 0, 1.75, -Math.PI / 2, Math.PI / 2, false); sh.lineTo(0, -1.75);
    var vm = M.verre(0x9CCBF5, .4), ve = K.poser(new T.ExtrudeGeometry(sh, { depth: .55, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 3, curveSegments: 60 }), vm, 0, .81, 0); ve.rotation.x = Math.PI / 2;
    var las = K.groupe(0, 0, 0), co = K.boite(1, .42, .5, M.laque(0x1B2744), -3.45, Y, 0, .08, las); K.cyl(.13, .13, .16, M.laiton(), -2.9, Y, 0, las).rotation.z = Math.PI / 2; K.boite(.5, .03, .2, M.lumiere(0xD8433B, .8), -3.45, Y + .22, 0, .01, las);
    function faisceau(c) { var g = K.groupe(), m = new T.MeshBasicMaterial({ color: c, transparent: true, toneMapped: false }), h = new T.MeshBasicMaterial({ color: c, transparent: true, opacity: .25, depthWrite: false, toneMapped: false }), a = K.cyl(.028, .028, 1, m, 0, .5, 0, g, 12), b = K.cyl(.085, .085, 1, h, 0, .5, 0, g, 12); a.castShadow = a.receiveShadow = false; a.renderOrder = b.renderOrder = 3; g.entre = function (p, q, k) { g.visible = k > .012; var P = K.v(p), Q = K.v(q), D = Q.clone().sub(P); g.position.copy(P); g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), D.clone().normalize()); g.scale.set(1, D.length(), 1); m.opacity = .25 + .75 * k; h.opacity = .3 * k; }; return g; }
    var fi = faisceau(0xFF3B30), fr = faisceau(0xFF3B30), ft = faisceau(0xFF3B30), im = K.halo(0xFF7A66, .6), e1 = K.etiq('', [0, 0, 0], { nu: 1 }), e2 = K.etiq('', [0, 0, 0], { or: 1, nu: 1 }), e3 = K.etiq('', [0, 0, 0], { nu: 1 }), eN = K.etiq('normale', [-1.6, .3, 0], { nu: 1 });
    function calc(p) { var a = p.sens === 'air' ? 1 : p.n2, b = p.sens === 'air' ? p.n2 : 1, i = p.angle * Math.PI / 180, s = a / b * Math.sin(i); if (s >= 1) return { tot: true, R: 1, i: i }; var r = Math.asin(s), ci = Math.cos(i), cr = Math.cos(r), rs = (a * ci - b * cr) / (a * ci + b * cr), rp = (a * cr - b * ci) / (a * cr + b * ci); return { r: r, i: i, R: (rs * rs + rp * rp) / 2 }; }
    function lim(p) { return Math.asin(1 / p.n2) * 180 / Math.PI; }
    return {
      p: { angle: 45, n2: 1.5, sens: 'air' }, r: 4.4, vue: [-.12, 1.25, 1], cible: [0, .3, 0], socle: 4.7,
      ctl: [['r', 'angle', 'Angle d’incidence i', 0, 89, 1, '°'], ['r', 'n2', 'Indice du bloc n', 1, 2.5, .05, ''], ['c', 'sens', 'Le laser arrive par', [['air', 'l’air'], ['verre', 'le verre']]]],
      essais: [['Eau (n = 1,33)', { n2: 1.35, sens: 'air', angle: 50 }], ['Diamant (n = 2,4)', { n2: 2.4, sens: 'air', angle: 50 }], ['Réflexion totale', { n2: 1.5, sens: 'verre', angle: 50 }]],
      maj: function (p) {
        var c = calc(p), s = p.sens === 'air' ? 1 : -1, ci = Math.cos(c.i), si = Math.sin(c.i), L = 2.85, O = [0, Y, 0]; las.rotation.y = s > 0 ? -c.i : Math.PI - c.i; var src = [-s * ci * L, Y, -s * si * L];
        fi.entre(src, O, 1); var rf = [-s * ci * 3.1, Y, s * si * 3.1]; fr.entre(O, rf, c.tot ? 1 : Math.sqrt(c.R)); e1.a([src[0] * .62, Y + .1, src[2] * .62]).txt('i = ' + p.angle + '°'); e3.a([rf[0] * .85, Y + .1, rf[2] * .85]).txt(c.tot ? 'Réflexion totale' : 'Rayon réfléchi').vis(p.angle > 6);
        ft.visible = false; e2.vis(!c.tot); if (!c.tot) { var q = [s * Math.cos(c.r) * 3.1, Y, s * Math.sin(c.r) * 3.1]; ft.entre(O, q, Math.sqrt(1 - c.R)); e2.a([q[0] * .8, Y + .12, q[2] * .8]).txt('r = ' + K.nb(c.r * 57.2958, 1) + '°'); }
        im.position.set(0, Y, 0); vm.opacity = .22 + (p.n2 - 1) * .2;
      },
      lire: function (p) { var c = calc(p); return [['Angle réfracté', c.tot ? 'aucun' : K.nb(c.r * 57.2958, 1) + '°'], ['Lumière réfléchie', K.nb(c.R * 100, 0) + ' %'], ['Vitesse dans le bloc', K.nb(3e5 / p.n2 / 1000, 0) + ' 000 km/s'], ['Angle limite verre → air', p.n2 > 1 ? K.nb(lim(p), 1) + '°' : '—']]; },
      dire: function (p) { var c = calc(p); if (c.tot) return 'L’angle dépasse l’angle limite (' + K.nb(lim(p), 1) + '°) : plus aucun rayon ne sort du verre. C’est le principe de la fibre optique.'; if (!p.angle) return 'Le rayon arrive perpendiculairement à la surface : il n’est pas dévié.'; if (p.n2 === 1) return 'Même indice des deux côtés : la lumière traverse sans changer de direction.'; return p.sens === 'air' ? 'En entrant dans un milieu plus réfringent, le rayon se rapproche de la normale : 1 × sin i = n × sin r.' : 'En sortant vers l’air, le rayon s’écarte de la normale : n × sin i = 1 × sin r.'; }
    };
  };

  /* ═══ CHALEUR ET TEMPÉRATURE (lv10) ══════════════════════════════════════ */
  S.lv10 = function (K) {
    var T = K.T, M = K.mat, al = K.alea(11), N = 70, B = [], Rr = 1.28, Hh = 2.7, y0 = .82, q = 0;
    K.boite(3.6, .5, 3.4, M.laque(0x24345C), 0, .25, 0, .1); var pl = M.lumiere(0xFF5A2A, 0); pl.color.set(0x3B4256); K.cyl(1.45, 1.45, .1, pl, 0, .56, 0); K.cyl(.16, .16, .1, M.laiton(), 1.15, .28, 1.73).rotation.x = Math.PI / 2; var vo = M.lumiere(0xFFC93C, 1); K.sph(.06, vo, -1.2, .28, 1.71);
    K.cyl(1.44, 1.44, .16, M.acier(), 0, .7, 0); K.tour([[1.38, 0], [1.42, .05], [1.42, Hh - .05], [1.38, Hh]], M.verre(0xDCEBFA, .2), 0, y0 - .04, 0); K.cyl(1.46, 1.46, .16, M.acier(), 0, y0 + Hh + .04, 0); K.cyl(.14, .14, .3, M.laiton(), .7, y0 + Hh + .25, 0);
    for (var i = 0; i < N; i++) { var a = al() * 7, r = al() * 1.1, u = al() * 2 - 1, f = al() * 7, w = Math.sqrt(1 - u * u); B.push({ p: [Math.cos(a) * r, .15 + al() * (Hh - .3), Math.sin(a) * r], v: [w * Math.cos(f), u, w * Math.sin(f)], k: .6 + al() * .8 }); }
    var bi = K.nuee(new T.SphereGeometry(.105, 20, 14), M.laque(0xffffff, .3), N), col = new T.Color();
    /* thermomètre */
    K.tour([[.001, 0], [.2, .03], [.27, .18], [.2, .36], [.13, .46], [.13, 3.5], [.09, 3.62], [.001, 3.65]], M.verre(0xEAF3FF, .3), 2.5, .15, 0); var rg = M.laque(0xD8433B, .25); K.sph(.2, rg, 2.5, .33, 0); var cl = K.cyl(.06, .06, 1, rg, 2.5, 1, 0, null, 20); K.boite(.5, .1, .5, M.laque(0x24345C), 2.5, .08, 0, .04); for (i = 0; i <= 8; i++) K.boite(i % 2 ? .1 : .2, .012, .012, M.laque(0x142554), 2.7, .75 + i * .33, .02, .003).castShadow = false;
    var eT = K.etiq('', [2.5, 2, 0], { or: 1 }); K.etiq('Gaz enfermé', [0, 3.95, 0]);
    function Tf(p) { return p.T + q / p.mc; }
    return {
      p: { T: 300, Q: 0, mc: 100 }, raz: function () { q = 0; }, r: 4, vue: [.35, .3, 1], cible: [.4, 1.9, 0],
      ctl: [['r', 'T', 'Température de départ', 100, 800, 10, 'K'], ['r', 'Q', 'Chaleur apportée Q', 0, 5000, 100, 'J'], ['r', 'mc', 'Capacité m × c', 10, 500, 10, 'J/K']],
      essais: [['Chauffer un petit corps', { T: 300, Q: 5000, mc: 20 }], ['La même chaleur, un gros corps', { T: 300, Q: 5000, mc: 500 }], ['Un gaz très froid', { T: 100, Q: 0, mc: 100 }]],
      maj: function (p, t, dt) {
        q += (p.Q - q) * (dt ? Math.min(1, dt * 1.2) : 1); var Te = Tf(p), vit = 1.5 * Math.sqrt(Te / 300), ch = K.borne(p.Q / 5000, 0, 1), h = K.borne((Te - 100) / 900, 0, 1); pl.emissiveIntensity = ch * 1.8; vo.emissiveIntensity = p.Q ? 2 : .1;
        col.setHSL(.6 * (1 - h), .8, .55);
        B.forEach(function (b, i) { for (var j = 0; j < 3; j++) b.p[j] += b.v[j] * b.k * vit * dt; var d = Math.hypot(b.p[0], b.p[2]); if (d > Rr - .1) { var nx = b.p[0] / d, nz = b.p[2] / d, s = b.v[0] * nx + b.v[2] * nz; if (s > 0) { b.v[0] -= 2 * s * nx; b.v[2] -= 2 * s * nz; } b.p[0] = nx * (Rr - .1); b.p[2] = nz * (Rr - .1); } if (b.p[1] < .1) { b.p[1] = .1; b.v[1] = Math.abs(b.v[1]); } if (b.p[1] > Hh - .12) { b.p[1] = Hh - .12; b.v[1] = -Math.abs(b.v[1]); } bi.mettre(i, b.p[0], y0 + b.p[1], b.p[2], 1, col); }); bi.fini();
        var H = .2 + 2.75 * h; cl.scale.y = H; cl.position.y = .45 + H / 2; eT.a([2.5, .5 + H, 0]).txt(K.nb(Te - 273, 0) + ' °C');
      },
      lire: function (p) { var Te = Tf(p); return [['Température finale', K.nb(Te, 0) + ' K'], ['Élévation ΔT', '+' + K.nb(q / p.mc, 1) + ' K'], ['Chaleur reçue', K.nb(q, 0) + ' J'], ['Vitesse moyenne des particules', '× ' + K.nb(Math.sqrt(Te / 300), 2)]]; },
      dire: function (p) { return p.Q ? 'Q = m × c × ΔT : avec une capacité de ' + p.mc + ' J/K, ' + p.Q + ' J élèvent la température de ' + K.nb(p.Q / p.mc, 1) + ' K. Plus le corps est « gros », moins il s’échauffe.' : 'La température mesure l’agitation des particules : plus il fait chaud, plus elles vont vite et frappent les parois.'; }
    };
  };

  /* ═══ TITRAGE ACIDE-BASE (lv3, et lv41 en anglais) ═══════════════════════ */
  function titrage(K, lv) {
    var T = K.T, M = K.mat, en = lv.cat === 'english', tr = function (f, a) { return en ? a : f; }, cou = new T.Color(), auto = false, gt = 0, niv = 0;
    /* agitateur magnétique */
    K.boite(2.3, .42, 2.1, M.laque(0xF4F7FB), 0, .21, 0, .1); K.cyl(.85, .85, .06, M.brosse(), 0, .45, 0); K.cyl(.14, .14, .1, M.laque(0x1E499B), .7, .22, 1.06).rotation.x = Math.PI / 2; K.sph(.045, M.lumiere(0x36D07A, 1.6), -.75, .22, 1.05);
    /* erlenmeyer */
    var y0 = .5, pr = [[.001, .02], [.98, .02], [1.06, .08], [1.05, .2], [.36, 1.42], [.32, 1.5], [.32, 1.95], [.38, 2]]; K.tour(pr, M.verre(0xDCEBFA, .24), 0, y0, 0);
    var lm = M.liquide(0xffffff, .8), liq = K.poser(new T.BufferGeometry(), lm, 0, y0, 0); function ray(h) { return h < .2 ? 1.0 : 1.0 - (h - .2) * .565; }
    function remplir(h) { if (Math.abs(h - niv) < .004) return; niv = h; liq.geometry.dispose(); var a = [new T.Vector2(.001, .05), new T.Vector2(.99, .06)]; for (var i = 1; i <= 8; i++) a.push(new T.Vector2(ray(h * i / 8) - .015, Math.max(.07, h * i / 8))); a.push(new T.Vector2(.001, h)); liq.geometry = new T.LatheGeometry(a, 56); }
    var bar = K.poser(new T.CapsuleGeometry(.05, .4, 6, 14), M.laque(0xF7F9FC), 0, y0 + .1, 0); bar.rotation.z = Math.PI / 2; var bg = K.groupe(0, 0, 0); bg.add(bar);
    /* burette */
    var st = K.statif(-2, -.55, 6, null); st.pince(3.6, 2, 1); st.pince(5, 2, 1);
    var bz = -.85; K.cyl(.165, .165, 3, M.verre(0xEAF3FF, .28), 0, 4.55, 0); K.cyl(.045, .03, .5, M.verre(0xEAF3FF, .5), 0, 2.72, 0); var rb = K.cyl(.07, .07, .42, M.laque(0x1E499B), 0, 3.03, 0); rb.rotation.x = Math.PI / 2; K.boite(.1, .36, .06, M.laque(0x1E499B), 0, 3.03, .23, .02);
    K.boite(.3, .3, .3, M.laque(0x24345C), 0, 3.6, -.1, .05).visible = false; var base = M.liquide(0x8CC4F2, .75), lb = K.cyl(.14, .14, 1, base, 0, 4.5, 0); for (var i = 0; i <= 10; i++) { var k = K.tore(.168, .006, M.laque(0x142554), 0, 3.25 + i * .26, 0, null, i % 5 ? 1.2 : 2.6); k.rotation.x = Math.PI / 2; k.castShadow = false; }
    var go = K.sph(.05, M.liquide(0x8CC4F2, .95), 0, 2.4, 0, null, 16), on = K.tore(.12, .012, M.verre(0xffffff, .6), 0, 1, 0); on.rotation.x = Math.PI / 2; on.castShadow = false;
    /* pH-mètre et courbe */
    var ec = K.ecran(2.5, 1.75, courbe, 2.55, 1.75, .1); ec.rotation.y = -.28; K.cyl(.05, .07, .8, M.acier(), 2.55, .45, .05); K.cyl(.5, .55, .1, M.laque(0x24345C), 2.55, .05, .05); K.cyl(.045, .045, 1.9, M.laque(0x1B2744), .22, 1.95, 0, null, 20).rotation.z = -.06; K.tube([[.28, 2.9, 0], [.6, 3.4, 0], [1.6, 2.9, -.1], [2.2, 1.6, -.15]], .025, M.gomme());
    K.etiq(tr('Burette : base', 'Burette: HCl'), [0, 6.05, 0]); K.etiq(tr('Acide + indicateur', 'NaOH + indicator'), [-1.05, 1, .3], { dec: [-.3, 0, 0] });
    var V0 = en ? 25 : 50, VM = en ? 50 : 100, UV = en ? ' cm³' : ' mL';
    function pHde(p, V) { var a = (en ? V : V0) * p.acidConc / 1000, b = (en ? V0 : V) * p.baseConc / 1000, vt = (V0 + V) / 1000, d = (b - a) / vt, h = (-d + Math.sqrt(d * d + 4e-14)) / 2; if (d > 0) h = 1e-14 / ((d + Math.sqrt(d * d + 4e-14)) / 2); return K.borne(-Math.log10(h), 0, 14); }
    function veq(p) { return en ? V0 * p.baseConc / p.acidConc : V0 * p.acidConc / p.baseConc; }
    function courbe(x, w, h, p) {
      var X = function (v) { return 70 + v / VM * (w - 100); }, Y = function (v) { return h - 52 - v / 14 * (h - 90); }; x.strokeStyle = 'rgba(255,255,255,.13)'; x.lineWidth = 2; x.fillStyle = '#9DB4DB'; x.font = '500 22px Roboto,sans-serif'; x.textAlign = 'right';
      [0, 7, 14].forEach(function (v) { x.beginPath(); x.moveTo(70, Y(v)); x.lineTo(w - 30, Y(v)); x.stroke(); x.fillText(v, 58, Y(v) + 8); }); x.textAlign = 'center'; [0, VM / 2, VM].forEach(function (v) { x.fillText(v, X(v), h - 20); }); x.textAlign = 'right'; x.fillText(UV.trim(), w - 8, h - 20); x.textAlign = 'left'; x.fillText('pH', 84, 34);
      x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = 3; x.beginPath(); for (var v = 0; v <= VM; v += .25) x.lineTo(X(v), Y(pHde(p, v))); x.stroke(); x.strokeStyle = '#FFC93C'; x.lineWidth = 6; x.beginPath(); for (v = 0; v <= p.baseVol; v += .25) x.lineTo(X(v), Y(pHde(p, v))); x.stroke(); var q = pHde(p, p.baseVol); x.fillStyle = '#FFC93C'; x.beginPath(); x.arc(X(p.baseVol), Y(q), 10, 0, 7); x.fill(); x.font = '700 46px Roboto,sans-serif'; x.textAlign = 'right'; x.fillText('pH ' + K.nb(q, 2), w - 30, 60);
    }
    var IND = { bbt: function (h) { return h < 6 ? [0xF2C21B, .85] : h < 7.6 ? [0x3FA65A, .85] : [0x2D6FD2, .85]; }, phe: function (h) { return h < 8.2 ? [0xE4F0FA, .5] : [0xE5418F, h < 10 ? .45 + (h - 8.2) * .22 : .85]; }, hel: function (h) { return h < 3.1 ? [0xD93A2E, .85] : h < 4.4 ? [0xEE8A2B, .85] : [0xF2C21B, .85]; } };
    var der = '';
    return {
      p: { baseVol: 0, acidConc: .1, baseConc: en ? .08 : .1, ind: en ? 'phe' : 'bbt' }, raz: function () { auto = false; }, r: 4.5, rh: 3.75, vue: [.12, .16, 1], cible: [.4, 2.95, 0], socle: 4.4,
      ctl: [['r', 'baseVol', tr('Base versée', 'Acid added'), 0, VM, en ? .1 : .5, UV.trim()], ['c', 'ind', tr('Indicateur coloré', 'Indicator'), [['bbt', tr('BBT', 'Bromothymol')], ['phe', tr('Phénolphtaléine', 'Phenolphthalein')], ['hel', tr('Hélianthine', 'Methyl orange')]]], ['r', 'acidConc', tr('Concentration de l’acide', 'HCl concentration'), .01, en ? .5 : 1, .01, en ? 'mol/dm³' : 'mol/L'], ['r', 'baseConc', tr('Concentration de la base', 'NaOH concentration'), .01, en ? .5 : 1, .01, en ? 'mol/dm³' : 'mol/L'], ['a', tr('Verser goutte à goutte', 'Add drop by drop'), function (p) { auto = !auto; if (auto && p.baseVol >= VM) p.baseVol = 0; }, function () { return auto ? tr('Fermer le robinet', 'Close the tap') : tr('Verser goutte à goutte', 'Add drop by drop'); }]],
      essais: en ? [['Just before the end-point', { acidConc: .1, baseConc: .08, baseVol: 19.9 }], ['The end-point (20.0 cm³)', { acidConc: .1, baseConc: .08, baseVol: 20 }], ['A stronger alkali', { acidConc: .1, baseConc: .16, baseVol: 0 }]] : [[tr('Juste avant l’équivalence', 'Just before equivalence'), { acidConc: .1, baseConc: .1, baseVol: 49.5 }], [tr('Juste après', 'Just after'), { acidConc: .1, baseConc: .1, baseVol: 50.5 }], [tr('Une base deux fois plus concentrée', 'Base twice as concentrated'), { acidConc: .1, baseConc: .2, baseVol: 25 }]],
      maj: function (p, t, dt) {
        if (auto && dt) { var d = Math.abs(p.baseVol - veq(p)); p.baseVol = Math.min(VM, p.baseVol + dt * (d < 3 ? 1 : 5) * VM / 100); if (p.baseVol >= VM) auto = false; }
        var h = pHde(p, p.baseVol), c = IND[p.ind](h), k = dt ? Math.min(1, dt * 7) : 1; lm.color.lerp(cou.set(c[0]), k); lm.opacity += (c[1] - lm.opacity) * k; remplir(.5 + p.baseVol * .0065);
        var H = 2.75 * (1 - p.baseVol / VM) + .02; lb.scale.y = H; lb.position.y = 3.2 + H / 2; bg.rotation.y = t * 9; rb.rotation.z = auto ? 1.57 : 0;
        gt = auto ? (gt + dt * 2.4) % 1 : 0; go.visible = auto; var bas = y0 + niv; go.position.y = 2.45 - (2.45 - bas) * gt * gt; on.visible = auto && gt < .5; on.position.y = bas + .01; on.scale.setScalar(.4 + gt * 3); on.material.opacity = .6 * (1 - gt * 2);
        var s = [p.baseVol.toFixed(1), p.acidConc, p.baseConc].join(); if (s !== der) { der = s; ec.dessiner(p); }
      },
      lire: function (p) { return [['pH', K.nb(pHde(p, p.baseVol), 2)], [tr('Volume versé', 'Volume added'), K.nb(p.baseVol, 1) + UV], [tr('Volume à l’équivalence', 'Equivalence volume'), veq(p) <= VM ? K.nb(veq(p), 1) + UV : '> ' + VM + UV], [tr('Acide restant', 'NaOH left'), K.nb(Math.max(0, en ? V0 * p.baseConc - p.baseVol * p.acidConc : V0 * p.acidConc - p.baseVol * p.baseConc), 2) + ' mmol']]; },
      dire: function (p) { var d = p.baseVol - veq(p); return Math.abs(d) < (en ? .06 : .26) ? tr('Équivalence : l’acide et la base ont réagi en quantités égales. Pour un acide fort et une base forte, le pH vaut 7.', 'End-point: the pink just disappears. Moles of HCl = moles of NaOH, so C(NaOH) = C(HCl) × V(HCl) ÷ 25.0.') : d < 0 ? (d > -3 ? tr('Le saut de pH approche : quelques gouttes suffisent à tout changer. Verse lentement.', 'The pH jump is near: a few drops change everything. Go slowly.') : tr('L’acide est encore en excès : le pH monte à peine à chaque ajout de base.', 'NaOH is still in excess: the solution stays pink and the pH hardly falls.')) : tr('La base est en excès : la solution est devenue basique.', 'Too much acid: you have passed the end-point. Refill and repeat to get concordant titres.'); }
    };
  }
  S.lv3 = titrage; S.lv41 = titrage;

  /* ═══ OXYDORÉDUCTION ET COMBUSTION (lv11) ════════════════════════════════ */
  S.lv11 = function (K) {
    var T = K.T, M = K.mat, G = [K.groupe(), K.groupe(), K.groupe()], al = K.alea(5), c1 = new T.Color(), c2 = new T.Color();
    function becher(g, x, cou, h) { K.tour([[.001, .02], [1.05, .02], [1.12, .1], [1.12, 2.1], [1.18, 2.16]], M.verre(0xDCEBFA, .22), x, .05, 0, g); var m = M.liquide(cou, .72); K.tour([[.001, .05], [1.03, .05], [1.09, .12], [1.09, h], [.001, h]], m, x, .06, 0, g); return m; }
    /* 1. lame de zinc dans le sulfate de cuivre */
    var bl = becher(G[0], 0, 0x1F7FE0, 1.55), zn = K.boite(.55, 2.6, .07, M.brosse(0xA9B2BF), 0, 1.75, 0, .02, G[0]), nd = 150, D = [], cu = K.nuee(new T.IcosahedronGeometry(.075, 0), M.mat(0xB3562B, .8), nd, G[0]); for (var i = 0; i < nd; i++) D.push([(al() - .5) * .55, .5 + al() * 1.05, al() < .5 ? .05 : -.05, .5 + al() * .9, al()]);
    var NI = 16, io = K.nuee(new T.SphereGeometry(.09, 18, 12), M.laque(0xffffff, .3), NI * 2, G[0]), el = K.nuee(new T.SphereGeometry(.04, 10, 8), M.lumiere(0xFFC93C, 1), 8, G[0]), IO = []; for (i = 0; i < NI; i++) IO.push([al(), al(), al() * 7]);
    /* 2. clou dans l'acide chlorhydrique */
    var vf = becher(G[1], 0, 0xE6EEF5, 1.55), cl = K.groupe(0, .2, 0, G[1]), cm = M.brosse(0x6E7686); K.cyl(.11, .11, 1.7, cm, 0, .95, 0, cl); K.cyl(.26, .26, .08, cm, 0, 1.84, 0, cl); K.poser(new T.ConeGeometry(.11, .3, 24), cm, 0, -.03, 0, cl).rotation.x = Math.PI; cl.rotation.z = .42; cl.position.x = .42;
    var nb = 46, bu = K.nuee(new T.SphereGeometry(.05, 14, 10), M.verre(0xffffff, .65), nb, G[1]), BU = []; for (i = 0; i < nb; i++) BU.push([al(), al(), al(), .5 + al()]);
    /* 3. bec Bunsen */
    var b = G[2]; K.cyl(.85, .95, .16, M.laque(0x24345C), 0, .08, 0, b); K.cyl(.17, .2, 1.5, M.laiton(), 0, .9, 0, b); K.cyl(.23, .23, .26, M.acier(), 0, .55, 0, b); K.tube([[.15, .3, 0], [1, .22, .2], [2, .1, 1], [3.4, .1, 1.4]], .08, M.laque(0xE8833A, .5), b); var fl = K.flamme(0, 1.62, 0, 2, b), hal = K.halo(0x6FB2FF, 3, b); hal.position.set(0, 2.4, 0); hal.material.opacity = .5; var pl = new T.PointLight(0x7FB6FF, 6, 6); pl.position.set(0, 2.5, 0); b.add(pl);
    function mol(tp) { var g = K.groupe(0, 0, 0, b), n = { c: M.laque(0x2B3145, .3), o: M.laque(0xD8433B, .3), h: M.laque(0xF7F9FC, .3) }; if (tp === 'ch4') { K.sph(.2, n.c, 0, 0, 0, g, 24); [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]].forEach(function (v) { K.sph(.12, n.h, v[0] * .14, v[1] * .14, v[2] * .14, g, 18); }); } else if (tp === 'o2') { K.sph(.17, n.o, -.12, 0, 0, g, 22); K.sph(.17, n.o, .12, 0, 0, g, 22); } else if (tp === 'co2') { K.sph(.19, n.c, 0, 0, 0, g, 22); K.sph(.16, n.o, -.26, 0, 0, g, 22); K.sph(.16, n.o, .26, 0, 0, g, 22); } else { K.sph(.18, n.o, 0, 0, 0, g, 22); K.sph(.11, n.h, -.15, -.1, 0, g, 18); K.sph(.11, n.h, .15, -.1, 0, g, 18); } return g; }
    var RE = [mol('ch4'), mol('o2'), mol('o2')], PR = [mol('co2'), mol('h2o'), mol('h2o')];
    var E = [[K.etiq('Lame de zinc', [0, 3.1, 0]), K.etiq('Ions Cu²⁺ (bleus)', [-1.15, 1.3, .3], { dec: [-.4, 0, 0] }), K.etiq('Dépôt de cuivre', [.3, .75, .5], { dec: [.9, 0, 0], or: 1 })], [K.etiq('Clou en fer', [-.4, 2.25, 0]), K.etiq('Dihydrogène H₂', [.3, 2.35, 0], { dec: [.7, 0, 0], or: 1 })], [K.etiq('CH₄ + 2 O₂', [-1.9, 1.5, 0]), K.etiq('CO₂ + 2 H₂O', [1.9, 3.5, 0], { or: 1 })]];
    return {
      p: { reaction: 0, av: 0 }, change: function (p, c) { if (c === 'reaction') p.av = 0; }, r: 3.5, rh: 2.6, vue: [.2, .24, 1], cible: [0, 1.65, 0], socle: 3.6,
      ctl: [['c', 'reaction', 'Réaction', [[0, 'Zinc et ions cuivre'], [1, 'Fer et acide'], [2, 'Combustion du méthane']]], ['r', 'av', 'Avancement', 0, 100, 1, '%']],
      essais: [['Début de la réaction', { av: 0 }], ['Réaction terminée', { av: 100 }]],
      maj: function (p, t, dt) {
        var a, i; p.av = Math.min(100, p.av + dt * 5); a = p.av / 100; G.forEach(function (g, i) { g.visible = i === p.reaction; }); E.forEach(function (l, i) { l.forEach(function (e) { e.vis(i === p.reaction); }); });
        if (p.reaction === 0) {
          bl.color.copy(c1.set(0x1F7FE0)).lerp(c2.set(0xE3EDF5), a); bl.opacity = .75 - a * .4; zn.scale.z = 1 - a * .45; D.forEach(function (d, i) { var s = K.borne(a * 1.6 - d[4] * .6, 0, 1); cu.mettre(i, d[0], d[1], d[2] * (1 + s), s * d[3], null, i, i * 2, 0); }); cu.fini();
          IO.forEach(function (o, i) { var u = (o[1] + t * .16) % 1, r = K.mel(.95, .12, u), an = o[2] + t * .2, vis = i / NI < 1 - a * .9 ? 1 : 0; io.mettre(i, Math.cos(an) * r, .35 + o[0] * 1.15, Math.sin(an) * r * (r > .4 ? 1 : .6), vis, 0x2D7FE8); var r2 = K.mel(.12, .95, u), v2 = i / NI < a + .1 && a < .99 || i / NI < a * .8 ? 1 : 0; io.mettre(NI + i, Math.cos(an + 2) * r2, .35 + o[0] * 1.15, Math.sin(an + 2) * r2, v2, 0xAEB8C6); }); io.fini();
          for (i = 0; i < 8; i++) { var y = (i / 8 + t * .3) % 1; el.mettre(i, (i % 2 ? .12 : -.12), .5 + y * 1.1, .1, a < 1 ? 1 : 0); } el.fini();
        } else if (p.reaction === 1) {
          vf.color.copy(c1.set(0xEAF0F5)).lerp(c2.set(0xA9D8A2), a); cl.scale.set(1 - a * .3, 1, 1 - a * .3); BU.forEach(function (q, i) { var k = (q[2] + t * q[3] * .55) % 1, y = .2 + q[0] * 1.2, x = .42 - (y - .2) * .44 * 1, h = y + k * (1.75 - y); bu.mettre(i, x + Math.sin(k * 9 + i) * .05 + (q[1] - .5) * .3, h, (q[1] - .5) * .34, a < 1 ? (.5 + k) * q[3] : 0); }); bu.fini();
        } else {
          fl.vivre(t); var k = (t * .3) % 1; RE.forEach(function (m, i) { var u = Math.min(1, k * 2); m.visible = k < .5; m.position.set(K.mel(-2.2 + i * .1, 0, u), K.mel(1 + i * .55, 2.3, u), Math.sin(i * 2) * .5 * (1 - u)); m.rotation.set(t + i, t * 1.4, 0); }); PR.forEach(function (m, i) { var u = Math.max(0, k * 2 - 1); m.visible = k >= .5; m.position.set(K.mel(0, 2 + i * .05, u), K.mel(2.4, 2.6 + i * .6, u), Math.sin(i * 2) * .5 * u); m.rotation.set(t, t * 1.2 + i, 0); }); hal.scale.setScalar(3 + .25 * Math.sin(t * 13));
        }
      },
      lire: function (p) { return [[['Oxydation', 'Zn → Zn²⁺ + 2 e⁻'], ['Réduction', 'Cu²⁺ + 2 e⁻ → Cu']], [['Oxydation', 'Fe → Fe²⁺ + 2 e⁻'], ['Réduction', '2 H⁺ + 2 e⁻ → H₂']], [['Bilan', 'CH₄ + 2 O₂ → CO₂ + 2 H₂O'], ['Énergie libérée', '890 kJ/mol']]][p.reaction].concat([['Avancement', K.nb(p.av, 0) + ' %']]); },
      dire: function (p) { return ['Le zinc cède deux électrons à chaque ion Cu²⁺ : du cuivre rouge se dépose sur la lame et la couleur bleue disparaît.', 'Le fer cède ses électrons aux ions H⁺ : le clou est rongé, du dihydrogène se dégage et la solution verdit (ions Fe²⁺).', 'Le carbone passe du nombre d’oxydation −4 à +4. Le méthane est le réducteur, le dioxygène l’oxydant ; la flamme bleue signale une combustion complète.'][p.reaction]; }
    };
  };

  /* ═══ FISSION ET FUSION (lv30) ═══════════════════════════════════════════ */
  S.lv30 = function (K) {
    var T = K.T, M = K.mat, al = K.alea(21), PR = 0xD8433B, NE = 0x4C7BD0, geo = new T.SphereGeometry(.17, 20, 14), pts = [];
    for (var i = 0; i < 120; i++) { var y = 1 - 2 * (i + .5) / 120, a = i * 2.39996, r = Math.sqrt(1 - y * y), R = .95 * Math.cbrt((i % 4 + 1.2) / 4.4); pts.push([Math.cos(a) * r * R, y * R, Math.sin(a) * r * R, al() < .39]); }
    /* de quel fragment vient chaque nucléon : la gauche donne le krypton, la droite le baryum, chacun redevenant une boule */
    pts.sort(function (a, b) { return a[0] - b[0]; }); [[0, 47], [47, 73]].forEach(function (f) { for (var j = 0; j < f[1]; j++) { var y = 1 - 2 * (j + .5) / f[1], a = j * 2.39996, r = Math.sqrt(1 - y * y), R = (f[1] < 60 ? .72 : .84) * Math.cbrt((j % 3 + 1.2) / 3.4); pts[f[0] + j].push(Math.cos(a) * r * R, y * R, Math.sin(a) * r * R); } });
    var nu = K.nuee(geo, M.laque(0xffffff, .28), 120), ne = K.nuee(geo, M.laque(0xffffff, .28), 8), ha = K.halo(0xFFC247, 5), Y = 2.1; ha.position.set(0, Y, 0); var on = K.tore(1, .03, M.lumiere(0xFFC93C, 1.5), 0, Y, 0); on.material.transparent = true; on.castShadow = false;
    var e = [K.etiq('', [0, 0, 0]), K.etiq('', [0, 0, 0]), K.etiq('', [0, 0, 0], { or: 1 })], c = 0;
    return {
      p: { mode: 'fission', ralenti: 1 }, change: function (p, k) { if (k === 'mode' || !k) c = 0; }, r: 4.3, rh: 2.5, vue: [.25, .22, 1], cible: [0, 1.9, 0],
      ctl: [['c', 'mode', 'Réaction', [['fission', 'Fission de l’uranium 235'], ['fusion', 'Fusion deutérium-tritium']]], ['r', 'ralenti', 'Vitesse de l’animation', .3, 2, .1, '×'], ['a', 'Relancer', function () { c = 0; }]],
      maj: function (p, t, dt) {
        c = (c + dt * p.ralenti * .16) % 1; var k = c, i, fx = p.mode === 'fission', tr = Math.sin(t * 30) * .012, f, s;
        if (fx) {
          f = K.borne((k - .3) / .12, 0, 1); s = K.borne((k - .4) / .55, 0, 1); var de = K.doux(f) * .75 + s * 2.1;
          pts.forEach(function (q, i) { var g = i < 47 ? -1 : 1, x = q[0], w = f < 1 && k > .24 ? tr * 2 : tr; if (f > 0 || s > 0) { var kk = K.doux(f); x = K.mel(q[0], q[4], kk); nu.mettre(i, x + g * de + w * (i % 3 - 1), Y + K.mel(q[1], q[5], kk), K.mel(q[2], q[6], kk), 1, q[3] ? PR : NE); } else nu.mettre(i, x + w * (i % 3 - 1), Y + q[1] + w, q[2], 1, q[3] ? PR : NE); });
          for (i = 0; i < 8; i++) ne.mettre(i, 0, -50, 0, 0); if (k < .26) ne.mettre(0, K.mel(-4.2, -.9, k / .26), Y, 0, 1, NE); if (s > 0) [[.2, 1.5, .7], [-.15, -1.2, 1.1], [.35, .5, -1.7]].forEach(function (v, i) { ne.mettre(i + 1, v[0] * s * 2, Y + v[1] * s * 1.3, v[2] * s * 2, 1, NE); });
          e[0].txt(s > 0 ? 'Krypton 92' : 'Neutron').a(s > 0 ? [-de, Y + 1, 0] : [K.mel(-4.2, -.9, Math.min(1, k / .26)), Y + .2, 0]).vis(k < .25 || s > .1); e[1].txt(s > 0 ? 'Baryum 141' : 'Uranium 235').a([s > 0 ? de : 0, Y + 1.05, 0]).vis(k < .3 || s > .1); e[2].txt('3 neutrons + 200 MeV').a([0, Y - 1.4, 0]).vis(s > .25);
        } else {
          f = K.doux(k / .38); s = K.borne((k - .45) / .5, 0, 1); for (i = 0; i < 120; i++) nu.mettre(i, 0, -50, 0, 0); var x1 = K.mel(-3.3, -.18, f), x2 = K.mel(3.3, .2, f), z = 1.7;
          var A = [[0, .1, 0, PR], [0, -.2, .05, NE]], B = [[0, .16, 0, PR], [.16, -.14, 0, NE], [-.16, -.14, .05, NE]];
          if (s <= 0) { A.forEach(function (q, i) { ne.mettre(i, x1 + q[0], Y + q[1] * z + tr, q[2] * z, z, q[3]); }); B.forEach(function (q, i) { ne.mettre(2 + i, x2 + q[0] * z, Y + q[1] * z - tr, q[2] * z, z, q[3]); }); for (i = 5; i < 8; i++) ne.mettre(i, 0, -50, 0, 0); }
          else { [[-.15, .15, 0, PR], [.17, .13, .12, NE], [-.1, -.17, .12, NE], [.12, -.12, -.15, PR]].forEach(function (q, i) { ne.mettre(i, -s * 1.1 + q[0] * z, Y + q[1] * z, q[2] * z, z, q[3]); }); ne.mettre(4, s * 3.8, Y + s * .7, 0, z, NE); }
          e[0].txt(s > 0 ? 'Hélium 4' : 'Deutérium ²H').a([s > 0 ? -s * 1.1 : x1, Y + .75, 0]).vis(k < .34 || s > .1); e[1].txt(s > 0 ? 'Neutron' : 'Tritium ³H').a([s > 0 ? s * 3.8 : x2, Y + .7 + s * .4, 0]).vis(k < .34 || s > .1); e[2].txt('17,6 MeV libérés').a([0, Y - 1.2, 0]).vis(s > .2);
        }
        nu.fini(); ne.fini(); var ec = K.borne((k - (fx ? .38 : .4)) / .35, 0, 1); ha.material.opacity = ec > 0 ? (1 - ec) * .95 : 0; ha.scale.setScalar(2 + ec * 7); on.visible = ec > 0 && ec < 1; on.scale.setScalar(.6 + ec * 3); on.material.opacity = 1 - ec; on.rotation.x = Math.PI / 2;
      },
      lire: function (p) { return p.mode === 'fission' ? [['Énergie par noyau', '≈ 200 MeV'], ['Neutrons libérés', '3'], ['Bilan des masses', '235 + 1 = 141 + 92 + 3']] : [['Énergie par réaction', '17,6 MeV'], ['Produits', 'hélium 4 + neutron'], ['Température nécessaire', '≈ 100 millions de °C']]; },
      dire: function (p) { return p.mode === 'fission' ? 'Un neutron lent casse le noyau d’uranium en deux noyaux plus légers. Les trois neutrons libérés peuvent casser d’autres noyaux : c’est la réaction en chaîne, contrôlée dans une centrale.' : 'Deux noyaux légers fusionnent en un noyau d’hélium. Il faut une température énorme pour vaincre la répulsion entre leurs protons : c’est ce qui fait briller le Soleil.'; }
    };
  };

  /* ═══ SYNTHÈSE D'UN ESTER À REFLUX (lv31) ════════════════════════════════ */
  S.lv31 = function (K) {
    var T = K.T, M = K.mat, al = K.alea(9), KE = [4, 2.25, .005], h0 = 0, der = '';
    K.statif(-1.7, -.35, 6.2).pince(3.05, 1.7, 1); var s2 = K.statif(-1.7, -.35, .1); s2.visible = false; K.cyl(.032, .032, 1.7, M.acier(), -.85, 5, -.65, null, 16).rotation.z = Math.PI / 2;
    /* chauffe-ballon */
    K.tour([[.001, 0], [1.25, 0], [1.35, .1], [1.35, .95], [1.22, 1.08], [1.05, 1.02], [.9, .62], [.5, .35], [.001, .28]], M.laque(0xF4F7FB), 0, .02, 0); K.cyl(.16, .16, .12, M.laque(0x1E499B), .35, .45, 1.34).rotation.x = Math.PI / 2; var vo = M.lumiere(0xFF6A3D, 1.5); K.sph(.05, vo, -.3, .45, 1.34);
    var y = 1.42; K.tour([[.001, -1.03], [.4, -.95], [.75, -.7], [.98, -.25], [1, .05], [.88, .5], [.6, .82], [.3, 1], [.24, 1.12], [.24, 1.6], [.3, 1.64]], M.verre(0xDCEBFA, .22), 0, y, 0); var lm = M.liquide(0xF3D98B, .75); K.tour([[.001, -1], [.38, -.92], [.72, -.68], [.94, -.25], [.96, .02], [.93, .18], [.001, .18]], lm, 0, y, 0);
    /* réfrigérant à eau */
    var c0 = 3.05; K.cyl(.17, .17, 2.9, M.verre(0xEAF3FF, .3), 0, c0 + 1.45, 0); K.tour([[.2, 0], [.44, .14], [.46, .25], [.46, 2.15], [.44, 2.26], [.2, 2.4]], M.verre(0x9CCBF5, .3), 0, c0 + .2, 0); K.cyl(.43, .43, 1.95, M.liquide(0x7CC0F5, .22), 0, c0 + 1.4, 0);
    [[.4, 0x5BA3E6], [2.3, 0xD8433B]].forEach(function (q) { K.cyl(.07, .07, .4, M.verre(0xEAF3FF, .5), .62, c0 + q[0], 0).rotation.z = Math.PI / 2; K.tube([[.78, c0 + q[0], 0], [1.3, c0 + q[0] - .1, .1], [1.7, c0 + q[0] - 1.2, -.4], [1.9, .3, -1.6]], .075, M.laque(q[1], .5)); });
    var nb = 34, bu = K.nuee(new T.SphereGeometry(.055, 12, 10), M.verre(0xffffff, .6), nb), va = K.nuee(new T.SphereGeometry(.07, 12, 10), M.verre(0xffffff, .5), 16), gt = K.nuee(new T.SphereGeometry(.045, 12, 10), M.liquide(0xF3D98B, .95), 5), B = []; for (var i = 0; i < nb; i++) B.push([al() * 7, Math.sqrt(al()) * .75, al(), .6 + al()]);
    var ec = K.ecran(2.7, 1.9, courbe, 2.65, 1.75, .9); ec.rotation.y = -.35; K.cyl(.05, .07, .8, M.acier(), 2.65, .4, .85); K.cyl(.5, .55, .1, M.laque(0x24345C), 2.65, .05, .85);
    K.etiq('Eau froide', [1.35, c0 + .2, .1], { dec: [.5, 0, 0] }); K.etiq('Réfrigérant', [0, c0 + 2.95, 0]); K.etiq('Acide + alcool + H₂SO₄', [-.95, 1.5, .4], { dec: [-.6, 0, 0] });
    function rend(n, k) { var a = 0, b = Math.min(1, n); for (var i = 0; i < 60; i++) { var m = (a + b) / 2; (m * m / ((1 - m) * (n - m) + 1e-12) < k) ? a = m : b = m; } return a; }
    function xe(p) { return p.eau ? Math.min(.99, p.classe === 2 ? .35 : .98) : rend(p.exces, KE[p.classe]); } function xt(p, h) { return xe(p) * (1 - Math.exp(-[.7, .5, .16][p.classe] * h * (p.cata ? 1 : .08))); }
    function courbe(x, w, h, p) { var X = function (v) { return 74 + v / 10 * (w - 104); }, Y = function (v) { return h - 52 - v * (h - 120); }; x.font = '500 22px Roboto,sans-serif'; x.fillStyle = '#9DB4DB'; x.strokeStyle = 'rgba(255,255,255,.13)'; x.lineWidth = 2; [0, .5, 1].forEach(function (v) { x.beginPath(); x.moveTo(74, Y(v)); x.lineTo(w - 30, Y(v)); x.stroke(); x.textAlign = 'right'; x.fillText(v * 100 + ' %', 68, Y(v) + 8); }); x.textAlign = 'center'; [0, 5, 10].forEach(function (v) { x.fillText(v + ' h', X(v), h - 20); }); var e = xe(p); x.setLineDash([12, 10]); x.strokeStyle = '#5BA3E6'; x.beginPath(); x.moveTo(74, Y(e)); x.lineTo(w - 30, Y(e)); x.stroke(); x.setLineDash([]); x.strokeStyle = '#FFC93C'; x.lineWidth = 6; x.beginPath(); for (var v = 0; v <= h0; v += .1) x.lineTo(X(v), Y(xt(p, v))); x.stroke(); x.fillStyle = '#FFC93C'; x.font = '700 38px Roboto,sans-serif'; x.textAlign = 'right'; x.fillText('Rendement ' + Math.round(xt(p, h0) * 100) + ' %', w - 30, 48); }
    return {
      p: { exces: 1, classe: 0, eau: 0, cata: 1 }, raz: function () { h0 = 0; }, change: function () { h0 = 0; }, r: 4.4, rh: 3.7, vue: [.15, .14, 1], cible: [.6, 3.05, 0], socle: 4.4,
      ctl: [['r', 'exces', 'Alcool pour 1 mol d’acide', 1, 5, .5, 'mol'], ['c', 'classe', 'Classe de l’alcool', [[0, 'Primaire'], [1, 'Secondaire'], [2, 'Tertiaire']]], ['c', 'cata', 'Catalyseur H₂SO₄', [[1, 'Avec'], [0, 'Sans']]], ['c', 'eau', 'Eau formée', [[0, 'Laissée'], [1, 'Retirée']]]],
      essais: [['Mélange équimolaire', { exces: 1, classe: 0, eau: 0, cata: 1 }], ['Un grand excès d’alcool', { exces: 5, classe: 0, eau: 0, cata: 1 }], ['Sans catalyseur', { exces: 1, classe: 0, eau: 0, cata: 0 }]],
      maj: function (p, t, dt) {
        h0 = Math.min(10, h0 + dt * .7); B.forEach(function (b, i) { var k = (b[2] + t * b[3] * .6) % 1, r = b[1] * Math.sqrt(k * .8 + .2); bu.mettre(i, Math.cos(b[0]) * r, y - .85 + k, Math.sin(b[0]) * r, (.4 + k * .8) * b[3]); }); bu.fini();
        for (var i = 0; i < 16; i++) { var k = (i / 16 + t * .16) % 1; va.mettre(i, Math.sin(i * 5 + t * 2) * .09, y + .5 + k * 2.9, Math.cos(i * 3 + t) * .09, (1 - k) * 1.1); } va.fini(); for (i = 0; i < 5; i++) { k = (i / 5 + t * .35) % 1; gt.mettre(i, .13 * (i % 2 ? 1 : -1), c0 + 1.9 - k * k * 3.2, 0, 1); } gt.fini();
        var s = [h0.toFixed(1), p.exces, p.classe, p.eau, p.cata].join(); if (s !== der) { der = s; ec.dessiner(p); }
      },
      lire: function (p) { var x = xt(p, h0); return [['Temps de chauffage', K.nb(h0, 1) + ' h'], ['Ester formé', K.nb(x, 2) + ' mol'], ['Rendement à l’équilibre', Math.round(xe(p) * 100) + ' %'], ['Acide restant', K.nb(1 - x, 2) + ' mol']]; },
      dire: function (p) { return p.eau ? 'Retirer l’eau empêche la réaction inverse (hydrolyse) : l’équilibre se déplace vers l’ester.' : !p.cata ? 'Sans acide sulfurique, la réaction est très lente. Le catalyseur accélère, mais ne change pas l’équilibre final.' : p.exces > 1 ? 'Un excès d’alcool déplace l’équilibre dans le sens de la formation de l’ester.' : 'Acide + alcool ⇌ ester + eau : la réaction est lente et limitée. Le chauffage à reflux l’accélère sans perdre de réactif, car les vapeurs se condensent et retombent.'; }
    };
  };

  /* ═══ DÉMARRAGE ÉTOILE-TRIANGLE (lv44) ═══════════════════════════════════ */
  S.lv44 = function (K) {
    var T = K.T, M = K.mat, m = K.groupe(-1, .3, .5), an = 0, w = 0, tp = 0, der = '';
    K.boite(4.6, .24, 2.6, M.laque(0x24345C), -1, .14, .5, .06); var bl = M.laque(0x1E5FB5, .35), co = K.groupe(0, 1.15, 0, m); co.rotation.z = Math.PI / 2;
    K.cyl(.92, .92, 2.3, bl, 0, 0, 0, co); for (var i = 0; i < 30; i++) { var a = i * Math.PI / 15; if (i > 5 && i < 9) continue; var f = K.boite(.2, 2.15, .05, bl, Math.cos(a) * 1, 0, Math.sin(a) * 1, .015, co); f.rotation.y = -a; }
    K.cyl(.98, .8, .28, bl, 0, -1.28, 0, co); K.cyl(1.02, 1.02, .5, M.laque(0x142554), 0, 1.36, 0, co); for (i = 0; i < 4; i++) { var tg = K.tore(.3 + i * .18, .014, M.acier(), 0, 1.62, 0, co); tg.rotation.x = Math.PI / 2; } K.boite(.35, .3, 2, bl, -.75, .05, 0, .05, m); K.boite(.35, .3, 2, bl, .75, .05, 0, .05, m);
    var ax = K.groupe(1.4, 1.15, 0, m); var ar = K.cyl(.15, .15, .9, M.acier(), .35, 0, 0, ax); ar.rotation.z = Math.PI / 2; var vo = K.groupe(.62, 0, 0, ax); vo.rotation.y = Math.PI / 2; K.tore(.62, .09, M.laque(0xFFC93C, .3), 0, 0, 0, vo); K.cyl(.2, .2, .26, M.brosse(), 0, 0, 0, vo).rotation.x = Math.PI / 2; for (i = 0; i < 5; i++) { var r = K.boite(.09, .5, .08, M.brosse(), Math.cos(i * 1.2566) * .38, Math.sin(i * 1.2566) * .38, 0, .02, vo); r.rotation.z = i * 1.2566 - Math.PI / 2; }
    /* plaque à bornes : les barrettes changent de place */
    var pb = K.groupe(0, 2.12, .1, m); K.boite(1.35, .34, .95, bl, 0, .1, 0, .05, pb); K.boite(1.2, .05, .8, M.laque(0x1B2744), 0, .28, 0, .02, pb); var bo = []; for (i = 0; i < 6; i++) { var bx = (i % 3 - 1) * .38, bz = i < 3 ? -.2 : .2; K.cyl(.055, .055, .16, M.laiton(), bx, .36, bz, pb, 20); bo.push([bx, bz]); }
    var bE = K.groupe(0, 0, 0, pb), bT = K.groupe(0, 0, 0, pb); K.boite(.88, .03, .1, M.cuivre(), 0, .4, -.2, .01, bE); [-1, 0, 1].forEach(function (q) { K.boite(.1, .03, .52, M.cuivre(), q * .38, .4, 0, .01, bT); });
    /* contacteurs */
    K.boite(3.1, 2.1, .12, M.laque(0xDCE5F1), 2.55, 1.75, -1.75, .05); [1.2, 3.9].forEach(function (x) { K.cyl(.05, .05, 1, M.acier(), x, .5, -1.75, null, 16); });
    var KM = ['KM1 ligne', 'KM2 étoile', 'KM3 triangle'].map(function (n, i) { var g = K.groupe(1.6 + i * .95, 1, -1.3), l = M.lumiere([0x36D07A, 0xFFC93C, 0x5BA3E6][i], 0); K.boite(.82, 1.35, .75, M.laque(0xF4F7FB), 0, .72, 0, .06, g); K.boite(.5, .42, .12, M.laque(0x24345C), 0, .78, .4, .03, g); K.sph(.07, l, 0, 1.22, .38, g, 20); for (var j = -1; j < 2; j++) K.cyl(.05, .05, .06, M.laiton(), j * .25, 1.41, 0, g, 16); g.l = l; g.pal = K.boite(.28, .16, .1, M.laque(0xD8433B), 0, .78, .46, .02, g); K.etiq(n.split(' ')[0] + '<br>' + n.split(' ')[1], [g.position.x, 2.5, g.position.z], { nu: 1 }); return g; });
    [-1, 0, 1].forEach(function (j) { K.tube([[1.6 + j * .25, .15, -1.2], [1 + j * .1, .2, -.9 + j * .1], [0, .5, -.75 + j * .1], [-1 + j * .2, 2.42, .3]], .05, M.laque([0x7A4B2A, 0x22283A, 0x8A94A6][j + 1], .5)); });
    var ec = K.ecran(2, 1.42, schema, 2.6, .98, 2); ec.rotation.y = -.35; ec.rotation.x = -.12; K.cyl(.05, .07, .4, M.acier(), 2.6, .2, 1.95); K.cyl(.4, .45, .1, M.laque(0x24345C), 2.6, .05, 1.95);
    K.etiq('Moteur asynchrone triphasé', [-2.4, .55, 1.5], { nu: 1 }); K.etiq('Barrettes', [-1, 2.75, .6], { or: 1 });
    function phase(p) { return p.etat === 0 ? 0 : p.etat === 3 ? 2 : p.etat; } function vit(p) { return phase(p) === 2 ? 1 : phase(p) === 1 ? .82 : 0; }
    function It(p) { var f = phase(p); if (!f) return 0; var g = 1 - w; return f === 2 ? 1 + 6 * K.borne(g * 2.2, 0, 1) : (.55 + 1.7 * K.borne(g, 0, 1)); }
    function schema(x, W, H, f, I) { var cx = W * .36, cy = H * .55, R = 130, P = [0, 1, 2].map(function (i) { var a = -Math.PI / 2 + i * 2.0944; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R]; }), C = ['#E8833A', '#5BA3E6', '#36D07A']; function bob(a, b, c) { var dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy); x.strokeStyle = f ? c : '#5A6684'; x.lineWidth = 7; x.lineJoin = 'round'; x.beginPath(); x.moveTo(a[0], a[1]); for (var i = 0; i <= 60; i++) { var k = i / 60, s = k > .2 && k < .8 ? Math.sin((k - .2) / .6 * Math.PI * 8) * 15 : 0; x.lineTo(a[0] + dx * k - dy / L * s, a[1] + dy * k + dx / L * s); } x.stroke(); } if (f === 2) [0, 1, 2].forEach(function (i) { bob(P[i], P[(i + 1) % 3], C[i]); }); else [0, 1, 2].forEach(function (i) { bob(P[i], [cx, cy], C[i]); }); x.fillStyle = '#fff'; P.forEach(function (q, i) { x.beginPath(); x.arc(q[0], q[1], 11, 0, 7); x.fill(); }); x.textAlign = 'left'; x.font = '700 34px Roboto,sans-serif'; x.fillStyle = '#FFC93C'; x.fillText(['À l’arrêt', 'Étoile', 'Triangle'][f], W * .66, 110); x.font = '500 25px Roboto,sans-serif'; x.fillStyle = '#C9D8F2'; x.fillText(['—', '230 V', '400 V'][f] + ' par', W * .66, 165); x.fillText('enroulement', W * .66, 198); x.fillText('I = ' + K.nb(I, 1) + ' In', W * .66, 260); }
    return {
      p: { etat: 0 }, raz: function () { w = 0; tp = 0; }, change: function (p, c) { if (c === 'etat') tp = 0; }, r: 4.7, rh: 2.6, vue: [.22, .42, 1], cible: [.4, 1, 0], socle: 4.9,
      ctl: [['c', 'etat', 'Couplage', [[0, 'Arrêt'], [1, 'Étoile'], [2, 'Triangle']]], ['a', 'Lancer la séquence automatique', function (p) { p.etat = 1; p.seq = 1; tp = 0; w = 0; }]],
      maj: function (p, t, dt) {
        tp += dt; if (p.seq && p.etat === 1 && tp > 5) { p.etat = 2; p.seq = 0; tp = 0; } var f = phase(p), v = vit(p); w += (v - w) * Math.min(1, dt * (f === 2 ? 1.1 : f === 1 ? .7 : .6)); an += w * dt * 14; vo.rotation.z = an; ar.rotation.x = an;
        bE.visible = f !== 2; bT.visible = f === 2; [f > 0, f === 1, f === 2].forEach(function (o, i) { KM[i].l.emissiveIntensity = o ? 2.4 : .05; KM[i].pal.position.z = o ? .42 : .48; }); m.position.y = .3 + (w > .05 ? Math.sin(t * 70) * .002 : 0); var I = It(p), s = f + '|' + I.toFixed(1); if (s !== der) { der = s; ec.dessiner(f, I); }
      },
      lire: function (p) { var f = phase(p); return [['Tension par enroulement', ['0 V', '230 V', '400 V'][f]], ['Courant de ligne', K.nb(It(p), 1) + ' × In'], ['Vitesse', K.nb(w * 1450, 0) + ' tr/min'], ['Contacteurs fermés', ['aucun', 'KM1 + KM2', 'KM1 + KM3'][f]]]; },
      dire: function (p) { return p.etat === 1 ? 'Démarrage en étoile : chaque enroulement ne reçoit que U/√3 = 230 V. Le courant de démarrage et le couple sont divisés par 3.' + (p.seq ? ' Passage en triangle dans ' + Math.max(0, Math.ceil(5 - tp)) + ' s.' : '') : p.etat === 2 ? (w < .8 ? 'Couplage direct en triangle : l’appel de courant est très fort, jusqu’à 7 fois le courant nominal.' : 'Couplage triangle : pleine tension de 400 V, le moteur donne sa puissance nominale.') : 'KM2 et KM3 ne doivent jamais se fermer ensemble : ce serait un court-circuit entre phases. Un verrouillage électrique et mécanique l’empêche.'; }
    };
  };
})(window);
