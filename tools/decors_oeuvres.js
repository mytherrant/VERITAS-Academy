/* VÉRITAS — Lieux des œuvres intégrales pour les BD des leçons de français (26/12/2026).
   Même atelier que tools/decors_bd.js, chargé seulement par tools/photos_decors.cjs. */
(function () {
  'use strict';
  var S = window.VRT_DECORS3D, dehors = S.$atelier.dehors, JOUR = ['#3F8FD6', '#8CC4EC', '#DDEFF2'], VERT = { haut: 0xEAF4FF, bas: 0x7A8C4C };
  function serie(n, f) { for (var i = 0; i < n; i++) f(i); }

  /* La chambre du Balé (S.chambre_bale) est dans scenes/decors3d.js : une scène vivante s’y joue. */

  /* Le Lion et la perle, acte II : le chantier de la voie ferrée dans la forêt */
  function rails(K, A, P, larg, par, n) {
    var T = K.T, c = K.courbe(P), N = n || 60, ball = A.std({ map: A.grain('#8C8176', ['#6B6258', '#A89C8E', '#574F47', '#BDB2A4'], 5000) }), tr = K.nuee(new T.BoxGeometry(larg * 1.7, larg * .09, larg * .2), A.std({ color: 0xffffff }), N, par), i, o = new T.Color(), G = [[], []];
    var ru = [], ge = new T.BufferGeometry(), id = [], uv = [];
    for (i = 0; i <= 90; i++) { var p = c.getPointAt(i / 90), t = c.getTangentAt(i / 90), nx = -t.z, nz = t.x, w = larg * 1.15; ru.push(p.x + nx * w, p.y + .012, p.z + nz * w, p.x - nx * w, p.y + .012, p.z - nz * w); uv.push(0, i / 6, 1, i / 6); if (i < 90) id.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2); [1, -1].forEach(function (s, k) { G[k].push([p.x + nx * larg * .5 * s, p.y + larg * .16, p.z + nz * larg * .5 * s]); }); }
    ge.setAttribute('position', new T.Float32BufferAttribute(ru, 3)); ge.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); ge.setIndex(id); ge.computeVertexNormals(); ball.side = T.DoubleSide; ball.map.wrapS = ball.map.wrapT = T.RepeatWrapping; K.poser(ge, ball, 0, 0, 0, par).castShadow = false;
    for (i = 0; i < N; i++) { p = c.getPointAt((i + .5) / N); t = c.getTangentAt((i + .5) / N); tr.mettre(i, p.x, p.y + larg * .06, p.z, 1, o.set(i % 3 ? 0x7A4E2E : 0x8E5E38), 0, Math.atan2(-t.z, t.x) + Math.PI / 2, 0); } tr.fini();
    G.forEach(function (g) { K.tube(g, larg * .045, K.mat.acier(), par, { n: 160, s: 6 }); }); return c;
  }
  S.chantier_rail = function (K) {
    var A = dehors(K, { ciel: JOUR, soleil: [-14, 17, -48], lum: VERT }), T = K.T, b = K.mat.bois(0x8E5E38), i; A.laterite(); A.collines(-30, 5, 0x5F9350, 5);
    rails(K, A, [[-9, 0, -3.1], [-4, 0, -3.2], [1.6, 0, -4.4], [3.6, 0, -7.5], [3.9, 0, -14]], .62, null, 46);
    [[-7.4, -7.2, 1.45], [-3.4, -8.8, 1.6], [7.4, -6.6, 1.5], [10.6, -9.5, 1.7], [-11.5, -9.5, 1.7]].forEach(function (q, k) { A.arbre(q[0], q[1], q[2], { c: k % 2 ? 0x3F7F34 : 0x4E8F35, n: 1100, tronc: 0x5E4430 }); });
    A.feuillage([[-13, .8, -16, 2.6], [-6.5, .8, -17, 2.4], [-.6, .8, -17, 2.2], [9, .8, -17, 2.6], [14, .8, -16, 2.6]], 0x3F7F34, 1300, null, .3);
    /* souches des arbres abattus, traverses empilées, pioches et brouette */
    [[-1.2, -6.2], [.6, -7.4], [5.6, -4.8]].forEach(function (q) { K.tour([[.001, 0], [.42, 0], [.3, .16], [.28, .36], [.001, .37]], A.std({ color: 0x6E4A2E }), q[0], 0, q[1], null, 26); K.cyl(.265, .265, .02, A.std({ color: 0xDDB27A }), q[0], .375, q[1], null, 26); });
    for (i = 0; i < 9; i++) K.boite(1.7, .15, .24, b, 5 + (i / 3 | 0) * .06, .09 + (i / 3 | 0) * .16, -2.7 + (i % 3) * .3, .02);
    [-.5, .25].forEach(function (x, k) { var g = K.groupe(-1.5 + x, .36, -2.35); g.scale.setScalar(.62); g.rotation.z = k ? -.5 : .42; K.cyl(.028, .032, 1.25, b, 0, 0, 0, g, 10); var f = K.tube([[-.38, .5, 0], [0, .62, 0], [.38, .5, 0]], .035, K.mat.acier(), g, { n: 14, s: 7 }); f.scale.z = .7; });
    A.herbes(420, [-9, 9, -9, -4.6]); A.cailloux(90); return A.r;
  };

  /* Iloujinlé vu du ciel : la voie construite contourne le village (fond de l'animation du train) */
  S.iloujinle_ciel = function (K) {
    var A = dehors(K, { ciel: ['#7FA24E', '#7FA24E', '#7FA24E'], nuages: 0, lum: { haut: 0xFFFFFF, bas: 0x9AA870 } }), T = K.T, i, q = K.alea(3), g = K.groupe(0, 1.55, -5.2); if (K.scene.fog) K.scene.fog = null;
    g.rotation.x = Math.PI / 2 - .62; var sol = K.poser(new T.PlaneGeometry(40, 30), A.std({ map: A.rep(A.grain('#66803F', ['#4F6A2E', '#7F9A52', '#5A7436', '#90A864']), 9, 7) }), 0, 0, 0, g); sol.rotation.x = -Math.PI / 2; sol.castShadow = false;
    var pl = K.poser(new T.CircleGeometry(1.75, 48), A.std({ map: A.grain('#A8703F', ['#8A5730', '#C08C5C']) }), 0, .006, -.55, g); pl.rotation.x = -Math.PI / 2; pl.scale.set(1.25, .8, 1); pl.castShadow = false;
    window.VRT_CHEMIN = { c: rails(K, A, [[-7.5, .01, -.3], [-4.4, .01, -.1], [-2.6, .01, 1.15], [0, .01, 1.75], [2.6, .01, 1.15], [4.4, .01, -.1], [7.5, .01, -.3]], .2, g, 110), g: g, K: K };
    function hutte(x, z, r, c) { K.cyl(r, r * 1.03, r * 1.05, A.std({ color: c || 0xC58A55 }), x, r * .52, z, g, 28); K.poser(new T.ConeGeometry(r * 1.45, r * 1.25, 30), A.std({ map: A.rep(A.paille(), 3, 1) }), x, r * 1.62, z, g); K.boite(r * .5, r * .75, .03, K.mat.bois(0x4A2E1A), x, r * .38, z + r * 1.01, .005, g); }
    [[-1.25, -.55, .27], [-.85, -1.05, .25], [1.2, -.6, .27], [.95, -1.1, .24], [-.75, .05, .22], [.8, .05, .23]].forEach(function (h) { hutte(h[0], h[1], h[2]); }); hutte(0, -.75, .4, 0xB5613A);
    for (i = 0; i < 46; i++) { var x = (q() - .5) * 12.5, z = -3.6 + q() * 6.6, d = Math.hypot(x / 1.5, z + .55); if (d < 1.75 || (Math.abs(x) < 5 && z > .1 && z < 2.3 && Math.abs(z - (1.75 - x * x * .09)) < .75) || (Math.abs(x) >= 3.6 && Math.abs(z + .2) < .75)) continue; var s = .13 + q() * .09; K.cyl(s * .16, s * .24, s * 1.6, A.std({ color: 0x6B4A30 }), x, s * .8, z, g, 8); A.feuillage([[x, s * 2.3, z, s * 1.35], [x + s * .9, s * 1.9, z + s * .3, s]], i % 2 ? 0x4E8F35 : 0x3F7F34, 130, g, .07); }
    return A.r;
  };

  /* Au cœur des ténèbres : la Tamise au crépuscule, vue du pont de la Nellie */
  S.tamise = function (K) {
    var A = dehors(K, { ciel: ['#262B4C', '#8C5A68', '#EDA878', 1], nuages: 4, lum: { nuit: 1, c: 0xFFB27A, i: 1.6, pos: [5, 5, 7], contre: 0xFFB08A, ci: 1.2, haut: 0xB8A8D8, bas: 0x7A6460, h: .6, env: .4 }, brume: ['#B9807A', 24, 74] }), T = K.T, q = K.alea(11), b = K.mat.bois(0x7A4E2E), i;
    A.eau(90, 60, 0, .02, -30, 0x3C4868, .03);
    /* la ville : silhouettes et fenêtres allumées */
    var mur = A.std({ color: 0x2C2B40 }), feu = new T.MeshBasicMaterial({ color: 0xFFD27A });
    serie(30, function (k) { var x = -21 + k * 1.45, w = 1.1 + q() * .8, h = 1 + q() * 1.7; A.bloc(w, h, 1, mur, x, 0, -27); if (k % 3 === 0) K.poser(new T.ConeGeometry(w * .62, .8, 4), mur, x, h + .4, -27).rotation.y = .785; for (var j = 0; j < 3; j++) if (q() > .45) A.bloc(.12, .16, .04, feu, x - .3 + q() * .6, .3 + q() * (h - .6), -26.45); });
    A.bloc(.9, 5, .9, mur, 7.5, 0, -27); K.poser(new T.ConeGeometry(.75, 1.7, 4), mur, 7.5, 5.8, -27).rotation.y = .785; K.cyl(.05, .3, 1.6, mur, -9, 4.1, -27, null, 12); K.sph(1.05, mur, -9, 2.7, -27, null, 30); A.bloc(2.4, 2.4, 1, mur, -9, 0, -27);
    /* barges aux voiles tannées */
    [[-5.2, -13, 1], [4.6, -17, 1.05], [1.2, -22, .9]].forEach(function (p, k) { var g = K.groupe(p[0], .1, p[1]); g.scale.setScalar(p[2]); K.boite(2.6, .36, .7, A.std({ color: 0x3A2418 }), 0, .16, 0, .14, g); K.cyl(.04, .05, 3, b, -.1, 1.7, 0, g, 10); var f = new T.Shape(); f.moveTo(0, .5); f.lineTo(1.35, .55); f.lineTo(1.05, 2.75); f.lineTo(0, 2.45); f.lineTo(0, .5); K.poser(new T.ShapeGeometry(f), A.std({ color: k % 2 ? 0x8E3F2A : 0xA34A30, side: T.DoubleSide }), -.05, 0, .03, g); var e = new T.Shape(); e.moveTo(-.15, 2.5); e.lineTo(-1.2, .5); e.lineTo(-.15, .6); K.poser(new T.ShapeGeometry(e), A.std({ color: 0xB4573A, side: T.DoubleSide }), 0, 0, .03, g); });
    /* le pont de la Nellie : planches, lisse, cordage, fanal */
    serie(26, function (k) { K.boite(18, .1, .34, k % 2 ? b : K.mat.bois(0x6E4528), 0, .3, -3.9 + k * .36, .02); });
    K.boite(16, .1, .16, K.mat.bois(0x9A6236), 0, 1.12, -4.1, .03); serie(12, function (k) { K.cyl(.035, .045, .8, b, -7.4 + k * 1.35, .72, -4.1, null, 10); });
    K.cyl(.11, .11, .32, new T.MeshBasicMaterial({ color: 0xFFD98A }), -4.4, 1.36, -4.1, null, 18); K.cyl(.15, .15, .05, K.mat.laiton(), -4.4, 1.55, -4.1, null, 18); K.cyl(.15, .15, .05, K.mat.laiton(), -4.4, 1.19, -4.1, null, 18);
    [0, .1, .2].forEach(function (y) { var c = K.poser(new T.TorusGeometry(.34 - y * .3, .05, 8, 30), A.std({ color: 0xC9A97A }), 4.3, .42 + y, -3.1); c.rotation.x = Math.PI / 2; });
    return A.r;
  };
})();
