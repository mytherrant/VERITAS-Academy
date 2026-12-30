/* ═══════════════════════════════════════════════════════════════════════════
   VÉRITAS — Objets finement modélisés pour les planches 3D          26/12/2026
   ───────────────────────────────────────────────────────────────────────────
   Chaque objet se place par son nom dans `objets` : { f:"autocar", c:[x,y,z], t:1 }.
   c = centre de la base ; la face visible regarde −z. Les pièces d'un même objet
   peuvent s'écarter (ec) : c'est prévu ici pour l'unité centrale et le microscope.
   ═══════════════════════════════════════════════════════════════════════════ */
(function (W) {
  "use strict";
  var O = W.VRT && W.VRT.objets3d; if (!O || !O.ajouter) return;
  var PI = Math.PI, H = O.outils, ma = H.maille, METAL = 16, VERNI = 17, GOMME = 18, BOIS = 19, ECLAT = 13;
  /* tube souple : passe par les points donnés */
  function tuyau(P, R, c, q) { if (P.length > 2 && !(q && q.vif)) { P = H.lisse(H.lisse(P)); R = H.lisse(H.lisse(R.map(function (r) { return [r]; }))).map(function (r) { return r[0]; }); } return H.tuyau(P, R, c, q); }
  function a(o, q) { return Object.assign(o, q); }
  function bo(x, y, z, l, h, p, c, q) { return a({ f: "boite", c: [x, y, z], d: [l, h, p], coul: c, div: false }, q); }
  function cy(x, y, z, r, h, c, q) { return a({ f: "cylindre", c: [x, y, z], r: r, h: h, n: 24, coul: c }, q); }
  function cz(x, y, z, r, h, c, q) { return cy(x, y, z, r, h, c, a({ axe: "z" }, q)); }
  function cx(x, y, z, r, h, c, q) { return cy(x, y, z, r, h, c, a({ axe: "x" }, q)); }
  function sp(x, y, z, r, c, q) { return a({ f: "sphere", c: [x, y, z], r: r, coul: c, n: 26 }, q); }
  function to(x, y, z, pr, c, q) { return a({ f: "tour", c: [x, y, z], pr: pr, n: 32, coul: c }, q); }
  /* contour arrondi (sens direct), centré */
  function rr(l, h, r, x, y) { var P = [], i, k; r = Math.min(r, l / 2, h / 2); [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(function (q) { for (k = 0; k <= 5; k++) { i = (q[2] + k / 5) * PI / 2; P.push([(x || 0) + q[0] * (l / 2 - r) + r * Math.cos(i), (y || 0) + q[1] * (h / 2 - r) + r * Math.sin(i)]); } }); return P; }
  /* profil extrudé aux bords adoucis ; plan "xy" (épaisseur en z), "zy" (en x) ou "xz" (en y) */
  function ex(P, d, f, c, b, q) {
    q = q || {}; var pl = q.plan || "xy", n = P.length, N = P.map(function (p, i) { var u = P[(i + n - 1) % n], v = P[(i + 1) % n], e = [v[1] - u[1], u[0] - v[0]], l = Math.hypot(e[0], e[1]) || 1; return [e[0] / l, e[1] / l]; });
    function an(k, z) { return P.map(function (p, i) { var x = p[0] - N[i][0] * k, y = p[1] - N[i][1] * k; return pl === "xy" ? [x, y, z] : pl === "zy" ? [z, y, x] : [x, z, y]; }); }
    var A = [an(b, d), an(b * .3, d + b * .3), an(0, d + b), an(0, f - b), an(b * .3, f - b * .3), an(b, f)], F = [A[0].slice().reverse(), A[5]]; if (!b) { A = [an(0, d), an(0, f)]; F = [A[0].slice().reverse(), A[1]]; }
    for (var i = 0; i < A.length - 1; i++) for (var k = 0; k < n; k++) { var j = (k + 1) % n; F.push([A[i][k], A[i][j], A[i + 1][j], A[i + 1][k]]); }
    var o = ma(F, c, q); delete o.plan; return o;
  }
  /* contour fermé aux angles arrondis (Chaikin) */
  function rondir(P, k) { for (; k--;) { var Q = []; P.forEach(function (p, i) { var q = P[(i + 1) % P.length], c = Math.min(.25, 14 / (Math.hypot(q[0] - p[0], q[1] - p[1]) || 1)); Q.push([p[0] + (q[0] - p[0]) * c, p[1] + (q[1] - p[1]) * c], [q[0] - (q[0] - p[0]) * c, q[1] - (q[1] - p[1]) * c]); }); P = Q; } return P; }
  function vis(x, y, z, r, c) { return [cz(x, y, z - 1.2, r, 1.4, c || "#C7CDD6", { mat: METAL }), bo(x, y, z - 1.35, r * 1.5, r * .34, .5, "#4A515C")]; }
  /* nombre écrit sur un plan face à −z : h = hauteur des chiffres */
  var TRACE = { 0: [[[.5, 1], [.12, .82], [.08, .5], [.12, .18], [.5, 0], [.88, .18], [.92, .5], [.88, .82], [.5, 1]]], 1: [[[.22, .78], [.42, .86], [.56, 1]], [[.56, 1], [.56, .5], [.56, 0]]],
    2: [[[.1, .76], [.2, .95], [.5, 1.01], [.82, .9], [.86, .68], [.62, .42], [.3, .18], [.08, 0]], [[.08, 0], [.5, 0], [.92, 0]]], 3: [[[.12, .84], [.3, .99], [.62, .99], [.84, .82], [.76, .6], [.46, .53]], [[.46, .53], [.8, .46], [.92, .26], [.76, .05], [.44, -.02], [.14, .1], [.06, .22]]],
    4: [[[.68, 0], [.68, .5], [.68, 1]], [[.68, 1], [.38, .65], [.06, .3]], [[.06, .3], [.5, .3], [.96, .3]]], 5: [[[.84, 1], [.5, 1], [.22, 1]], [[.22, 1], [.18, .8], [.14, .56]], [[.14, .56], [.46, .66], [.8, .55], [.91, .32], [.76, .06], [.42, -.02], [.1, .12]]],
    6: [[[.8, .92], [.52, 1], [.24, .82], [.1, .48], [.14, .18], [.42, -.01], [.76, .06], [.91, .3], [.78, .54], [.46, .6], [.16, .42]]], 7: [[[.08, 1], [.5, 1], [.92, 1]], [[.92, 1], [.58, .5], [.36, 0]]],
    8: [[[.5, .54], [.2, .66], [.2, .9], [.5, 1.01], [.8, .9], [.8, .66], [.5, .54], [.14, .4], [.1, .13], [.5, -.02], [.9, .13], [.86, .4], [.5, .54]]], 9: [[[.2, .08], [.48, 0], [.76, .18], [.9, .52], [.86, .82], [.58, 1.01], [.24, .94], [.09, .7], [.22, .46], [.54, .4], [.84, .58]]] };
  function chiffres(S, t, X, Y, z, h, c) {
    var l = h * .56, p = h * .74, w = h * .075;
    t.split("").forEach(function (d, j) { (TRACE[d] || []).forEach(function (P) {
      var x0 = X + (j - (t.length - 1) / 2) * p - l / 2; P = H.lisse(H.lisse(P.map(function (q) { return [x0 + q[0] * l, Y + (q[1] - .5) * h, z]; })));
      var F = [], n = P.length, B = P.map(function (q, i) { var a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], u = b[0] - a[0], v = b[1] - a[1], k = Math.hypot(u, v) || 1; return [[q[0] - v / k * w, q[1] + u / k * w, z], [q[0] + v / k * w, q[1] - u / k * w, z]]; });
      for (var i = 0; i < n - 1; i++) F.push([B[i][0], B[i + 1][0], B[i + 1][1], B[i][1]]); S.push(ma(F, c, { double: true, mat: 14 }));
    }); });
  }
  /* étiquette enroulée sur un cylindre d'axe y ; angles comptés depuis la face avant */
  function enrouler(S, r, y0, y1, a0, a1, c) { var F = [], n = Math.max(2, Math.ceil((a1 - a0) * 10)), i, p = function (i, y) { var u = a0 + (a1 - a0) * i / n; return [r * Math.sin(u), y, -r * Math.cos(u)]; }; for (i = 0; i < n; i++) F.push([p(i, y0), p(i + 1, y0), p(i + 1, y1), p(i, y1)]); S.push(ma(F, c, { double: true, mat: 14 })); }
  /* place un objet construit à l'origine */
  function poser(L, o) {
    var t = o.t || 1, c = o.c, v = function (p) { return [c[0] + p[0] * t, c[1] + p[1] * t, c[2] + p[2] * t]; }, k = function (x) { return x * t; };
    L = L.map(function (p) {
      var q = a({}, p); if (q.c) q.c = v(q.c); if (q.d) q.d = q.d.map(k); if (q.h) q.h = k(q.h); if (q.r2) q.r2 = k(q.r2); if (q.r != null) q.r = typeof q.r === "number" ? k(q.r) : q.r.map(k);
      if (q.pr) q.pr = q.pr.map(function (u) { return u.map(k); }); if (q.faces) q.faces = q.faces.map(function (f) { return f.map(v); }); if (q.pts) q.pts = q.pts.map(v); if (q.ec) q.ec = q.ec.map(k); return q;
    });
    return o.angle ? H.tourne(L, c[0], c[2], o.angle) : L;
  }

  var FAB = {
    /* car de transport « coaster » : 260 de long, avant vers −x */
    autocar: function (o) {
      var S = [], C = o.coul || "#F2B91E", B = o.bande || "#1E499B", i, z = -45;
      /* caisse : flanc arrondi à l'avant, pavillon bombé */
      var P = [[126, 14], [128, 22], [128, 78], [125, 90], [116, 96], [-98, 96], [-110, 92], [-117, 82], [-124, 54], [-128, 44], [-129, 24], [-126, 14]].reverse();
      S.push(ex(P, -45, 45, C, 5)); S.push(ex(P.map(function (p) { return [p[0] * .985, (p[1] - 55) * .1 + 97]; }), -38, 38, "#F6F3EA", 2.4));
      S.push(bo(0, 13, 0, 236, 7, 84, "#2A2F38", { mat: GOMME }));
      [-1, 1].forEach(function (s) {
        var f = s * 45.6;
        /* vitrage continu fumé, montants fins, baguettes et bande de couleur */
        S.push(ex(rr(196, 30, 6, 20, 72), f - .8, f + .8, "#1C2B3C", .5, { mat: VERNI })); for (i = 0; i < 6; i++) S.push(bo(-46 + i * 31, 72, f + s * .7, 2.2, 30, 1.2, "#11161D", { mat: GOMME }));
        for (i = 0; i < 6; i++) S.push(bo(-61 + i * 31 + (i ? 0 : 1), 79, f + s * 1, 26, .9, .8, "#AEB8C4", { mat: METAL }));
        S.push(ex(rr(226, 7, 2, 6, 46), f - .5, f + .5, B, .3)); S.push(bo(6, 41.8, f, 226, 1, .8, "#F7F4EC")); [[-118, 20], [-1, 110], [113, 18]].forEach(function (q) { S.push(bo(q[0], 21, f, q[1], 1.8, 1.4, "#C9CFD8", { mat: METAL })); });
        S.push(bo(-96, 40, f, .7, 48, .5, "#8A6A10"), bo(-70, 40, f, .7, 48, .5, "#8A6A10"), bo(-75, 44, f + s * 1, 6, 1.6, 1.6, "#D5DAE1", { mat: METAL }));
        /* rétroviseur */
        S.push(tuyau([[-112, 74, f], [-118, 78, f + s * 7], [-118, 72, f + s * 9]], [.9, .9, .9], "#22262E", { n: 8 }), ex(rr(7, 14, 2.5, f + s * 9, 64), -120, -116.5, "#22262E", .8, { plan: "zy" }));
        /* roues : passage, pneu sculpté, jante, moyeu et écrous */
        [-84, 82].forEach(function (x) {
          S.push(cz(x, 19, s < 0 ? -45.9 : 44.7, 23, 1.2, "#15181E", { mat: GOMME })); var Z = s < 0 ? -47 : 33;
          S.push(to(x, 18, Z, [[11, 0], [15.5, 0], [17.6, 1.4], [18.2, 3.4], [18.2, 10.6], [17.6, 12.6], [15.5, 14], [11, 14]], "#1D2026", { axe: "z", mat: GOMME }));
          var J = s < 0 ? Z + .8 : Z + 13.2; S.push(to(x, 18, s < 0 ? Z + .6 : Z + 7, s < 0 ? [[0, 3.6], [5, 3.4], [8, 4.4], [10.4, 1.4], [11.6, 0], [11.6, 6]] : [[11.6, 0], [11.6, 6], [10.4, 4.8], [8, 1.8], [5, 2.8], [0, 2.6]], "#D3D8DF", { axe: "z", mat: METAL }), cz(x, 18, J - (s < 0 ? 0 : 1), 3.2, 3, "#8E97A3", { mat: METAL }));
          for (i = 0; i < 6; i++) S.push(cz(x + 6 * Math.cos(i * PI / 3), 18 + 6 * Math.sin(i * PI / 3), J + (s < 0 ? 1.2 : -1.6), 1, 1.6, "#6D7683", { mat: METAL, n: 8 }));
          for (i = 0; i < 24; i++) { var u = i * PI / 12; S.push(bo(x + 18.1 * Math.cos(u), 18 + 18.1 * Math.sin(u), Z + 7, 1.1, 1.1, 11, "#15171B", { mat: GOMME })); }
        });
      });
      /* face avant : pare-brise, calandre, phares, pare-chocs, plaque */
      var pb = function (Y0, Y1, z0, z1, e) { var X = function (y) { return y > 82 ? -117 + (y - 82) * .7 : y > 54 ? -124 + (y - 54) * .25 : -128 + (y - 44) * .4; }; return [[X(Y0) - e, Y0, z0], [X(Y0) - e, Y0, z1], [X(Y1) - e, Y1, z1], [X(Y1) - e, Y1, z0]]; };
      S.push(ma([pb(56, 82, -39, 39, .7), pb(82, 87, -39, 39, .7)], "#1B2A3A", { mat: VERNI, ferme: false }), ma([pb(56, 87, -.7, .7, 1)], "#11161D", { mat: GOMME }));
      [-16, 14].forEach(function (Z) { S.push(tuyau([[-125.5, 56, Z], [-121.5, 70, Z + 13]], [.6, .5], "#14171C", { n: 6 })); });
      S.push(ex(rr(44, 10, 3, 0, 38), -130, -128, "#20242C", .5, { plan: "zy" })); for (i = 0; i < 4; i++) S.push(bo(-130.4, 34.6 + i * 2.4, 0, 1, .9, 41, "#C9CFD8", { mat: METAL }));
      [-33, 33].forEach(function (Z) { S.push(cx(-131, 38, Z, 6.6, 3, "#C9CFD8", { mat: METAL }), cx(-131.8, 38, Z, 5.4, 1.6, "#FFF6DC", { mat: VERNI }), cx(-130.6, 28, Z * 1.13, 2.6, 2, "#F08A1C", { mat: VERNI }), bo(129, 40, Z * 1.05, 2, 12, 6, "#C9241F", { mat: VERNI })); });
      S.push(ex(rr(92, 9, 4, 0, 20), -134, -127, "#E3E7EC", 1.6, { plan: "zy", mat: METAL }), ex(rr(92, 9, 4, 0, 20), 126, 132, "#E3E7EC", 1.6, { plan: "zy", mat: METAL }), bo(-134.6, 20, 0, 1, 6, 22, "#F2A81D"));
      for (i = 0; i < 5; i++) S.push(bo(-135.2, 20, -8 + i * 4, .6, 3.2, 2, "#1A1D22"));
      /* galerie de toit et bagages : le voyage ordinaire */
      if (o.bagages !== false) {
        [-1, 1].forEach(function (s) { S.push(tuyau([[-66, 107, s * 33], [104, 107, s * 33]], [1, 1], "#B9C1CB", { n: 8, mat: METAL })); }); [-66, -24, 18, 60, 104].forEach(function (x) { S.push(tuyau([[x, 99, -33], [x, 107, -33], [x, 107, 33], [x, 99, 33]], [.9, .9, .9, .9], "#B9C1CB", { n: 8, mat: METAL })); });
        S.push(ex(rr(40, 24, 4, -40, 116), -22, 14, "#8C2F2B", 2.4), bo(-40, 122, -23, 14, 3, 2, "#E7C77A", { mat: METAL }), ex(rr(36, 20, 9, 6, 115), -24, 8, "#C9A66B", 5, { mat: 11 }), ex(rr(30, 26, 3, 44, 118), -20, 6, "#2C5E8A", 2), sp(76, 116, -8, [15, 11, 13], "#D8C08E", { mat: 11 }), sp(78, 115, 14, [13, 10, 10], "#C9AE78", { mat: 11 }));
        S.push(to(-6, 105, 22, [[0, 0], [8, 0], [9, 2], [9, 17], [7, 19], [0, 19]], "#E5B31D")); 
      }
      return poser(S, o);
    },
    /* réveil mécanique à deux cloches : centre du cadran à 70, face vers −z */
    reveil: function (o) {
      var S = [], C = o.coul || "#C4201F", CH = "#D9DEE5", i, y = 70;
      S.push(to(0, y, -24, [[58, 0], [66, 0], [69.4, 1.6], [70.4, 5], [70.4, 34], [68, 40], [60, 44], [0, 45]], C, { axe: "z", n: 64 }));
      S.push(to(0, y, -27, [[58, 5], [58.6, 1.6], [60.4, 0], [63.4, 0], [65.6, 2], [66, 5]], CH, { axe: "z", n: 64, mat: METAL }), cz(0, y, -23, 60, 1.6, "#F7F1E3", { n: 64, mat: 14 }));
      for (i = 0; i < 60; i++) { var u = i * PI / 30, g = i % 5 === 0, r = g ? 52 : 54.4, x = Math.sin(u), v = Math.cos(u), l = g ? 4.4 : 1.8, w = g ? 1.1 : .35, k = function (d, e) { return [x * (r + d) + v * e, y + v * (r + d) - x * e, -23.6]; }; S.push({ f: "poly", pts: [k(-l, -w), k(l * .5, -w), k(l * .5, w), k(-l, w)], coul: "#20242B", mat: 14 }); }
      /* douze chiffres imprimés : traits souples d'épaisseur régulière */
      for (i = 1; i <= 12; i++) { var h = i * PI / 6, e = String(i); chiffres(S, e, 41 * Math.sin(h), y + 41 * Math.cos(h), -23.9, i % 3 ? 8.4 : 11, "#1B1E24"); }
      /* aiguilles effilées : la petite sur 6, la grande sur 12 par défaut */
      function aig(h, L, w, z, c) { var u = h * PI / 6, s = Math.sin(u), v = Math.cos(u), p = function (d, e, Z) { return [s * d + v * e, y + v * d - s * e, Z]; }, P = [[-9, -w * .5], [L * .72, -w], [L, 0], [L * .72, w], [-9, w * .5]]; S.push(ma([P.map(function (q) { return p(q[0], q[1], z); }), [p(-9, 0, z - 1), p(L, 0, z - .6), p(L * .72, w, z)], [p(-9, 0, z - 1), p(L * .72, -w, z), p(L, 0, z - .6)]], c)); }
      aig(o.h == null ? 6 : o.h, 30, 2.6, -25, "#171A20"); aig(o.m == null ? 0 : o.m / 5, 45, 2, -26.4, "#171A20"); aig(8.4, 40, .5, -27.4, "#C4201F");
      S.push(cz(0, y, -29, 3.4, 3, "#E0B04A", { mat: METAL }));
      S.push(to(0, y, -28, [[60, 4], [48, 2], [30, .7], [0, 0]], "#DCEBFA", { axe: "z", op: .13, n: 40, double: true }));
      /* cloches chromées, marteau, anse, pieds */
      [-1, 1].forEach(function (s) {
        var K = H.incline([to(0, 0, 0, [[27, 0], [27.6, 1.6], [26.4, 6], [22.6, 13], [16, 18.6], [8, 21.6], [0, 22.4]], CH, { n: 48, mat: METAL }), to(0, -1, 0, [[0, 3], [20, 2.6], [25.6, .6], [27, 1]], "#8C95A1", { n: 48, mat: METAL }), cy(0, 21, 0, 3.6, 4, "#E0B04A", { mat: METAL }), cy(0, -16, 0, 2.2, 18, "#AEB6C1", { mat: METAL })], s * -30); K.forEach(function (p) { S.push(H.deplace(p, [s * 40, y + 68, -2])); });
        S.push(H.deplace(H.incline([to(0, 0, 0, [[0, 0], [3, .6], [4.6, 3], [4, 8], [5.6, 22], [0, 24]], CH, { mat: METAL })], s * 24)[0], [s * 45, 0, -2]));
      });
      S.push(tuyau([[-21, y + 90, -2], [-16, y + 104, -2], [0, y + 110, -2], [16, y + 104, -2], [21, y + 90, -2]], [2, 2.6, 3, 2.6, 2], CH, { mat: METAL, n: 16 }), cy(0, y + 68, -2, 1.7, 22, "#AEB6C1", { mat: METAL }), sp(0, y + 91, -2, [5.4, 3.6, 3.6], CH, { mat: METAL }));
      S.push(cz(-20, y + 14, 20, 6, 10, CH, { mat: METAL }), cz(20, y + 14, 20, 6, 10, CH, { mat: METAL }));
      return poser(S, o);
    },
    /* unité centrale ouvrable : mêmes écarts qu'avant, pièces détaillées ; panneau latéral à −x */
    unite: function (o) {
      var S = [], N = "#23272F", i, j, E = function (L, e) { L.forEach(function (p) { p.ec = e; S.push(p); }); };
      S.push(bo(44, 90, 0, 3, 180, 200, "#2B3038"), bo(0, 178.5, 0, 90, 3, 200, "#2B3038"), bo(0, 2.5, 0, 90, 3, 200, "#2B3038"), bo(0, 90, 98.5, 90, 178, 3, "#3A404A", { mat: METAL }));
      [[-34, -78], [34, -78], [-34, 78], [34, 78]].forEach(function (p) { S.push(cy(p[0], -4, p[1], 7, 5, "#15171B", { mat: GOMME })); });
      /* façade : cadre, grille à lamelles, lecteurs, prises, bouton lumineux */
      S.push(ex(rr(92, 180, 6, 0, 90), -106, -99, N, 2.4)); for (i = 0; i < 26; i++) S.push(bo(0, 14 + i * 3.6, -106.6, 74, 1.5, 1.4, "#0F1216", { mat: GOMME }));
      S.push(ex(rr(78, 12, 2, 0, 128), -107.6, -105, "#2F353F", .8), bo(0, 128, -107.9, 66, .7, .6, "#0E1013"), bo(28, 124.6, -108, 7, 2, 1, "#8C95A1", { mat: METAL }));
      S.push(cz(0, 156, -108.4, 7, 3, "#C9CFD8", { mat: METAL }), cz(0, 156, -109, 5.2, 1.4, "#1B1F26"), to(0, 156, -109.4, [[2.2, 0], [3, .1], [3, .5], [2.2, .5]], "#4FD0FF", { axe: "z", mat: ECLAT })); [-24, -14, 14, 24].forEach(function (x, k) { S.push(bo(x, 143, -106.8, k < 2 ? 7 : 4, 2.6, 1, k < 2 ? "#2F6DB5" : "#0E1013")); });
      /* panneau : cadre et vitre teintée */
      E([bo(-47, 90, -92, 3, 180, 12, "#2B3038"), bo(-47, 90, 92, 3, 180, 12, "#2B3038"), bo(-47, 174, 0, 3, 12, 176, "#2B3038"), bo(-47, 6, 0, 3, 12, 176, "#2B3038"), bo(-47, 90, 0, 1.6, 158, 174, "#5B7894", { op: .28 })], [-16, 0, 178]);
      /* carte mère : pistes, connecteurs, dissipateurs, condensateurs */
      var K = [bo(39, 100, 10, 2, 142, 162, "#14553A")], m = [0, 0, 0]; for (i = 0; i < 9; i++) K.push(bo(37.8, 44 + i * 13, 10 - 70 + (i % 3) * 8, .3, .5, 34 + (i * 7) % 30, "#2E8A5E")); 
      [[62, 72], [76, 72], [90, 40]].forEach(function (q, k) { K.push(bo(36, q[0] - 8, -18 + k * 3, 5, 4.4, q[1], k ? "#22262E" : "#E9ECF0")); }); [[140, -40, 16, 26], [54, 62, 26, 26], [96, 68, 12, 34]].forEach(function (q) { K.push(bo(34, q[0], q[1], 7, q[2], q[3], "#8E98A6", { mat: METAL })); for (j = 0; j < 4; j++) K.push(bo(30.4, q[0] - q[2] / 2 + (j + .5) * q[2] / 4, q[1], 2, q[2] / 9, q[3], "#AAB3BF", { mat: METAL })); });
      for (i = 0; i < 12; i++) K.push(cx(32, 150 - (i % 6) * 7, i < 6 ? 34 : -26, 2.6, 6, i % 3 ? "#1C2027" : "#C9CFD8", { mat: i % 3 ? 0 : METAL, n: 14 })); for (i = 0; i < 5; i++) K.push(bo(33, 158, 48 + i * 9, 9, 12, 7.4, ["#C9CFD8", "#2F6DB5", "#C9CFD8", "#1C2027", "#3FA66B"][i], { mat: i % 2 ? 0 : METAL })); E(K, m);
      /* processeur (support, capot nickelé gravé) et ventouse : ailettes, caloducs, pales */
      E([bo(33, 120, 0, 3, 34, 34, "#1B1F26"), bo(31, 120, 0, 2.4, 26, 26, "#C9CFD8", { mat: METAL }), bo(29.6, 123, 0, .4, 1.6, 15, "#6B7480"), bo(29.6, 118.5, 0, .4, 1.6, 11, "#6B7480")], [-30, 20, 0]);
      K = []; for (i = 0; i < 11; i++) K.push(bo(17 + i * 1.2, 120, 0, .5, 34, 34, "#D3D8DF", { mat: METAL })); [-9, 9].forEach(function (Z) { K.push(tuyau([[30, 112, Z], [22, 141, Z], [12, 141, Z]], [1.6, 1.6, 1.6], "#D07A45", { mat: METAL, n: 10 })); });
      K.push(ex(rr(37, 37, 5, 0, 120), 12, 15.6, "#1B1F26", 1, { plan: "zy" }), cx(9.4, 120, 0, 15.6, 3, "#0E1116", { mat: GOMME }), cx(6.6, 120, 0, 5.4, 4, "#2B3038"), cx(6, 120, 0, 3, 1, "#4FD0FF")); for (i = 0; i < 9; i++) { var u = i * 2 * PI / 9, p = function (r, d, x) { return [x, 120 + r * Math.cos(u + d), r * Math.sin(u + d)]; }; K.push(ma([[p(5, 0, 9), p(15, .1, 9.2), p(15, .62, 6.8), p(5, .5, 7)]], "#59626F", { double: true })); } E(K, [-60, 20, 0]);
      /* deux barrettes de mémoire : puces et contacts dorés */
      [30, 40].forEach(function (Z) { K = [bo(27, 120, Z, 14, 52, 1.8, "#143F78")]; for (i = 0; i < 6; i++) K.push(bo(26, 100 + i * 8, Z - 1.5, 9, 6, 1.4, "#15181D")); K.push(bo(33.4, 120, Z, 1.4, 48, 2.2, "#E2B24B", { mat: METAL })); E(K, [-40, 60, 0]); });
      /* alimentation : carter, grille, étiquette, faisceau de câbles */
      K = [bo(0, 154, 66, 80, 40, 56, "#9AA4B0", { mat: METAL }), cy(0, 131.6, 66, 17, 2.6, "#14171C", { mat: GOMME })]; for (i = 1; i < 5; i++) K.push(to(0, 130.6, 66, [[i * 4 - .5, 0], [i * 4 + .5, 0], [i * 4 + .5, 1], [i * 4 - .5, 1]], "#D3D8DF", { mat: METAL })); K.push(bo(-40.4, 154, 66, .8, 24, 34, "#F4F1E8"), bo(-41, 160, 62, .5, 3, 20, "#C4201F"), bo(-41, 152, 66, .5, 1.4, 26, "#59626F"), bo(-41, 148, 66, .5, 1.4, 26, "#59626F"));
      ["#E0B12C", "#C4201F", "#1B1F26", "#E07A2A", "#1B1F26"].forEach(function (c, k) { K.push(tuyau([[-10 + k * 4, 146, 38], [-12 + k * 4, 132, 26], [-4 + k * 3, 112, 24], [8 + k * 2, 98, 30]], [1.5, 1.5, 1.5, 1.4], c, { n: 8 })); }); E(K, [0, 80, 40]);
      /* disque dur : carter, plateau miroir, bras de lecture, vis */
      K = [bo(0, 26, -60, 62, 11, 46, "#4B535F", { mat: METAL }), cy(-7, 31.6, -60, 19.5, 1.4, "#EEF1F5", { n: 48, mat: METAL }), cy(-7, 32.6, -60, 6, 1.4, "#9AA4B0", { mat: METAL }), tuyau([[24, 33.4, -46], [10, 33.6, -56], [0, 33.4, -62]], [2.4, 1.6, .8], "#C9CFD8", { mat: METAL, n: 8 }), cy(24, 31.6, -46, 5, 2.4, "#C9CFD8", { mat: METAL }), bo(24, 32, -72, 11, 1, 14, "#14553A")]; [[-28, -80], [28, -80], [-28, -40], [28, -40]].forEach(function (q) { K.push(cy(q[0], 31, q[1], 1.6, 1.2, "#E2E6EB", { mat: METAL, n: 12 })); }); E(K, [-20, -10, -90]);
      return poser(S, o);
    },
    /* microscope optique : base à 0, platine à 118, oculaire vers 250 */
    microscope: function (o) {
      var S = [], C = o.coul || "#EEF0F2", N = "#1D2026", up = [0, 46, 0], K = [], i, E = function (L) { L.forEach(function (p) { p.ec = up; S.push(p); }); };
      for (i = 0; i < 48; i++) { var u = i * PI / 24, su = Math.sin(u), cu = Math.cos(u); K.push([(70 - 6 * su) * (cu < 0 ? -1 : 1) * Math.pow(Math.abs(cu), .5), 5 + 93 * (su < 0 ? -1 : 1) * Math.pow(Math.abs(su), .5)]); } S.push(ex(K, 2, 21, C, 6, { plan: "xz" })); K = []; [[-48, -66], [48, -66], [-46, 80], [46, 80]].forEach(function (q) { S.push(cy(q[0], -3, q[1], 8, 5, N, { mat: GOMME })); });
      /* potence cintrée */
      S.push(ex(rondir([[50, 16], [94, 16], [96, 60], [94, 130], [84, 176], [66, 198], [44, 200], [44, 172], [58, 160], [62, 128], [60, 70]], 3), -19, 19, C, 6, { plan: "zy" }));
      /* éclairage : lampe, diaphragme, condenseur */
      S.push(to(0, 20, -4, [[26, 0], [27, 3], [24, 10], [18, 12]], N), cy(0, 31, -4, 17, 1.6, "#FFF3C4", { mat: ECLAT }), to(0, 74, -4, [[10, 0], [17, 4], [19, 14], [15, 22], [9, 26]], "#AEB6C1", { mat: METAL }), tuyau([[18, 86, -4], [30, 86, -10]], [1.4, 1.2], "#C9CFD8", { mat: METAL, n: 8 }));
      /* platine, chariot, lame et préparation, valets */
      S.push(ex(rr(136, 112, 10, 0, -4), 108, 116, N, 2, { plan: "xz" }), cy(0, 116, -4, 9, .5, "#FFF3C4", { mat: ECLAT }), bo(0, 117.6, -4, 92, 1.6, 27, "#DDF1FA", { op: .55 }), bo(0, 118.8, -4, 20, .6, 18, "#D7B9DA", { op: .8 }), sp(0, 119, -4, [6, .6, 4], "#B2529A"), bo(-36, 118.7, -4, 17, .7, 25, "#F7F4EC"));
      [-1, 1].forEach(function (s) { S.push(cy(s * 52, 116, 22, 3.4, 5, "#C9CFD8", { mat: METAL }), tuyau([[s * 52, 120.4, 22], [s * 46, 121.6, 6], [s * 34, 119.6, -10]], [1.6, 1.5, 1.2], "#D9DEE5", { mat: METAL, n: 10 })); });
      /* vis macrométrique et micrométrique moletées */
      [-1, 1].forEach(function (s) { var X = s > 0 ? 19 : -35; S.push(cx(s > 0 ? 19 : -39, 62, 74, 16, 20, N), cx(s > 0 ? 39 : -47, 62, 74, 9, 8, "#C9CFD8", { mat: METAL })); for (i = 0; i < 28; i++) { var u = i * PI / 14; S.push(bo(X + 8, 62 + 16 * Math.cos(u), 74 + 16 * Math.sin(u), 15, 1.6, 1.6, "#2C313A", { mat: GOMME })); } });
      /* tête : boîtier, revolver, trois objectifs, tube incliné, oculaire */
      K.push(ex(rondir([[-28, 176], [66, 176], [68, 210], [48, 222], [-10, 222], [-28, 204]], 3), -23, 23, C, 6, { plan: "zy" }), to(0, 163, -4, [[12, 0], [23, 3], [25, 8], [25, 13], [22, 15]], "#C9CFD8", { mat: METAL, n: 40 }));
      [[0, -12, "#E2B24B", 34, 0], [-14, 4, "#C4201F", 24, -14], [14, 4, "#2F6DB5", 28, 14]].forEach(function (q) { var L = [to(0, -q[3], 0, [[2.6, 0], [4, 2], [6, 7], [7.4, 9], [7.4, q[3]]], "#D3D8DF", { mat: METAL, n: 28 }), cy(0, -q[3] + 13, 0, 7.6, 2.6, q[2], { n: 28 }), cy(0, -q[3] + 19, 0, 7.6, 1, "#59626F", { n: 28 })]; H.incline(L, q[4]).forEach(function (p) { K.push(H.deplace(p, [q[0], 166, q[1] + 4])); }); });
      K.push(tuyau([[0, 212, 10], [0, 232, -4], [0, 262, -26]], [17, 15, 14], C, { n: 28 }), tuyau([[0, 258, -23], [0, 270, -32]], [16.4, 16.4], "#C9CFD8", { mat: METAL, n: 28 }), tuyau([[0, 268, -30.5], [0, 288, -45], [0, 291, -47.4]], [13.6, 14.6, 12], N, { n: 28 }), sp(0, 290.6, -47, [8.4, 3, 7], "#28405E", { mat: VERNI }));
      E(K); return poser(S, o);
    },
    /* tambour à fente : tronc évidé, bouts sculptés, frises incisées ; long de 240, axe x, centre à 54 */
    tamtam: function (o) {
      var S = [], C = "#7A4720", F = "#4A2A12", i, y = 54;
      S.push(to(-122, y, 0, [[0, 6], [18, 4], [27, 0], [33, 1.6], [35.6, 6], [35.6, 14], [33.8, 17], [34.6, 60], [34.8, 122], [34.6, 184], [33.8, 227], [35.6, 230], [35.6, 238], [33, 242.4], [27, 244], [18, 240], [0, 238]], C, { axe: "x", mat: BOIS, n: 48 }));
      [-1, 1].forEach(function (s) { [92, 98].forEach(function (d) { S.push(to(s * d - 1, y, 0, [[34.6, 0], [35.4, .4], [35.4, 1.6], [34.6, 2]], F, { axe: "x", n: 48, mat: BOIS })); }); for (i = 0; i < 20; i++) { var u = i * PI / 10, v = u + PI / 20, w = u - PI / 20, p = function (g, X) { return [s * X, y + 35.1 * Math.cos(g), 35.1 * Math.sin(g)]; }; S.push(ma([[p(w, 104), p(v, 104), p(u, 111)]], i % 2 ? "#D9A95C" : "#2A160A", { double: true })); } });
      /* fente : deux ouvertures carrées reliées, lèvres d'épaisseur différente */
      S.push(ex(rr(168, 5.4, 2, 0, 0), y + 33.6, y + 35.6, "#0E0703", 0, { plan: "xz", mat: GOMME })); [-1, 1].forEach(function (s) { S.push(ex(rr(22, 17, 3, s * 76, 0), y + 32.6, y + 35.7, "#0E0703", 0, { plan: "xz", mat: GOMME })); });
      S.push(ex(rr(128, 5, 2.4, 0, -6), y + 33, y + 36.6, "#A86A34", 1, { plan: "xz", mat: BOIS }), ex(rr(128, 13, 4, 0, 10), y + 31.6, y + 37.6, "#8A5428", 2, { plan: "xz", mat: BOIS }));
      /* deux baguettes à tête de caoutchouc, posées en travers */
      [[44, 0], [70, 8]].forEach(function (q) { S.push(tuyau([[q[0], y + 38, 34], [q[0] + q[1] * .4, y + 39.6, -30], [q[0] + q[1] * .6, y + 41, -70]], [2.2, 2.5, 2.9], "#D2A56C", { mat: 20, n: 14 }), to(q[0] + q[1] * .6, y + 41, -88, [[0, 0], [5.4, 1], [7.8, 5], [8, 14], [5.6, 19], [0, 20]], "#1B1614", { axe: "z", mat: GOMME })); });
      return poser(S, o);
    },
    /* téléphone à plat, écran vers le haut ; l'affichage reste celui de la leçon (ajouté dans la scène) */
    telephone: function (o) {
      var S = [ex(rr(92, 184, 14, 0, 0), 0, 7, "#A9B2BE", 2.2, { plan: "xz", mat: METAL }), ex(rr(88.4, 180.4, 12.6, 0, 0), 6, 7.8, "#0C0F14", .6, { plan: "xz", mat: VERNI }), ex(rr(82, 170, 9, 0, 0), 7.6, 8.1, o.ecran || "#F4F8FB", 0, { plan: "xz", mat: ECLAT })];
      S.push(cy(0, 8, 78, 2.6, .5, "#0C0F14", { mat: VERNI }), cy(0, 8.4, 78, 1.2, .3, "#2C4A7A", { mat: VERNI }), bo(46.4, 3.6, 34, 1.4, 2.4, 20, "#8E98A6", { mat: METAL }), bo(-46.4, 3.6, 40, 1.4, 2.4, 12, "#8E98A6", { mat: METAL }), bo(-46.4, 3.6, 24, 1.4, 2.4, 12, "#8E98A6", { mat: METAL }));
      S.push(ex(rr(70, 13, 4, 0, 62), 8.1, 8.5, "#1E499B", 0, { plan: "xz", mat: ECLAT }), bo(-16, 8.8, 62, 26, .3, 2.6, "#FFFFFF", { mat: ECLAT }), bo(26, 8.8, 62, 6, .3, 6, "#F2B33D", { mat: ECLAT }));
      return poser(S, o);
    },
    mangue: function (o) {
      var F = [], n = 40, m = 22, i, j, P = [], V = ["#F3B52B", "#EE8F2A", "#D9562B", "#8FA63A"]; for (i = 0; i <= m; i++) { P.push([]); var t = PI * i / m; for (j = 0; j < n; j++) { var u = 2 * PI * j / n, x = -Math.cos(t), r = Math.sin(t) * (1 + .13 * x); P[i].push([x * 31 + 4 * r * Math.cos(u) * .5, 20 + 20 * r * Math.cos(u) + 4 * x * x * x, 17.5 * r * Math.sin(u) + 5 * (1 - x * x) - 2]); } }
      var G = {}; for (i = 0; i < m; i++) for (j = 0; j < n; j++) { F.push([P[i][j], P[i][(j + 1) % n], P[i + 1][(j + 1) % n], P[i + 1][j]]); }
      G = { f: "maille", faces: F, coul: "#F0A52A", teintes: function (p) { p = [(p[0] - o.c[0]) / (o.t || 1), (p[1] - o.c[1]) / (o.t || 1)]; var x = p[0] / 31, k = Math.min(1, Math.max(0, (x + .1) * .9 + (p[1] - 20) / 70)); return [240 - 26 * k, 176 - 96 * k + (x < -.7 ? 10 : 0), 42 + 4 * k]; } };
      return poser([G, tuyau([[31, 24, 0], [35, 28, 0], [37, 34, 1]], [2, 1.4, 1.2], "#6B4A26", { n: 10, mat: 4 }), ma([[[36, 32, 1], [44, 37, -5], [60, 38, -8], [48, 35, -1]], [[36, 32, 1], [48, 35, -1], [60, 38, -8], [47, 34, 6]]], "#3F8A3A", { double: true })], o);
    },
    avocat: function (o) {   /* entier, ou coupe:true pour une moitié avec son noyau */
      var P = [[0, 0], [9, .8], [17, 5], [21.6, 13], [21.4, 23], [17, 34], [12, 43], [9, 50], [5, 54.6], [0, 56]];
      if (!o.coupe) return poser(H.incline([a(to(0, 0, 0, P, "#2F4A22", { n: 40 }), { mat: 0 }), cy(0, 55, 0, 1.8, 4, "#7A5A34", { n: 10 })], 90).map(function (p) { return H.deplace(p, [28, 21, 0]); }), o);
      P = H.lisse(H.lisse(P)); var c = function (k) { return P.slice(0, -1).map(function (q) { return [q[0] * k, (q[1] - 28) * k]; }).concat(P.slice(1).reverse().map(function (q) { return [-q[0] * k, (q[1] - 28) * k]; })); };
      return poser([ex(c(1), 0, 17, "#2F4A22", 9, { plan: "xz" }), ex(c(.95), 16.6, 17.4, "#8DB04A", 0, { plan: "xz" }), ex(c(.87), 17.2, 17.8, "#E9E08F", 0, { plan: "xz" }), sp(0, 17, -9, [9.6, 8, 10], "#6B3E1C")], o);
    },
    /* ───────── deuxième lot : objets de la classe, de la santé, de la maison ───────── */
    /* balance à fléau en laiton : le plateau lourd (gauche) est en bas ; ec redresse le fléau */
    balance: function (o) {
      var S = [], L = "#DBA24A", Y = 150, D = o.penche == null ? 26 : o.penche, X = o.c[0], i;
      S.push(to(0, 0, 0, H.lisse(H.lisse([[0, 0], [47, 0], [49, 3], [45, 7], [30, 10], [16, 15], [10, 24], [7, 34]])), L, { mat: METAL, n: 56 }), to(0, 34, 0, H.lisse([[7, 0], [9.4, 3], [9.4, 7], [5.6, 11], [4.6, 40], [5.4, 78], [8, 82], [8, 88], [4.6, 92], [4, 112], [0, 113]]), L, { mat: METAL, n: 36 }));
      S.push(cz(0, Y, -7, 6.6, 14, L, { mat: METAL }), cz(0, Y, -8.4, 3, 17, "#8E6A26", { mat: METAL }), to(0, Y + 5, 0, H.lisse([[5, 0], [3, 3], [5.6, 8], [5.6, 12], [2, 17], [0, 24]]), L, { mat: METAL }));
      /* fléau : une seule barre galbée, dont chaque point suit la rotation */
      var F = [], n = 40, A = []; for (i = 0; i <= n; i++) { var u = -1 + 2 * i / n, x = u * 150, y = Y + u * D, h = 2.6 + 4.6 * Math.pow(1 - Math.abs(u), 1.4), p = 2.1; A.push([[x, y - h, -p], [x, y - h, p], [x, y + h * .8, p], [x, y + h * .8, -p]]); }
      for (i = 0; i < n; i++) for (var j = 0; j < 4; j++) F.push([A[i][j], A[i + 1][j], A[i + 1][(j + 1) % 4], A[i][(j + 1) % 4]]); F.push(A[0].slice().reverse(), A[n].slice());
      S.push(ma(F, L, { mat: METAL, double: true, ecp: function (q) { return [0, -(q[0] - X) / 150 * D, 0]; } }));
      [[-1, o.gauche || "#B3202A"], [1, o.droite || "#1F4E9E"]].forEach(function (q) {
        var x = q[0] * 150, y = Y + q[0] * D, K = [], e = [0, -q[0] * D, 0];
        K.push(sp(x, y, 0, 4, L, { mat: METAL }), to(x, y - 9, 0, [[2.4, 0], [3.4, .8], [3.4, 1.8], [2.4, 2.4]], L, { mat: METAL }), tuyau([[x, y - 2, 0], [x + 2.4, y - 6, 0], [x, y - 10, 0]], [.8, .8, .8], L, { mat: METAL, n: 8 }));
        for (i = 0; i < 3; i++) { var a1 = i * 2 * PI / 3 + .5, X1 = x + 43 * Math.cos(a1), Z1 = 43 * Math.sin(a1); for (var k = 0; k < 17; k++) { var t = (k + .5) / 17, T = function (d) { var v = t + d; return [x + (X1 - x) * v, y - 10 - 64 * v, Z1 * v]; }; K.push(tuyau([T(-.036), T(.036)], k % 2 ? [1.5, 1.5] : [.7, .7], L, { mat: METAL, n: 8, vif: true })); } }
        K.push(to(x, y - 84, 0, H.lisse(H.lisse([[0, 0], [16, 0], [32, 3], [42, 8], [46, 12], [47, 11.6], [46.4, 10.4], [42, 6], [32, 1.2], [16, -1.6], [0, -1.8]].reverse())), L, { mat: METAL, n: 56 }));
        if (o.poids !== false) K.push(sp(x, y - 67, 0, 17, q[1], { mat: 0, n: 44 }));
        K.forEach(function (p) { p.ec = e; S.push(p); });
      });
      return poser(S, o);
    },
    /* flacon de sirop en verre brun, étiquette et bouchon cannelé */
    sirop: function (o) {
      var S = [], i, V = H.lisse(H.lisse([[0, 0], [22, 0], [26, 2.4], [26, 8], [26, 60], [25.4, 68], [20, 77], [12.4, 83], [11, 88], [11, 94]]));
      S.push(to(0, 1.6, 0, H.lisse([[0, 0], [22, 0], [24, 3], [24, 54], [0, 55]]), "#2A0F04", { mat: VERNI, n: 40 }), to(0, 0, 0, V, "#6A300C", { op: .62, n: 48 }));
      S.push(to(0, 87, 0, [[0, 0], [14, 0], [14.6, 1], [14.6, 15], [13, 17.4], [0, 17.6]], "#F3F2EE", { n: 40 })); for (i = 0; i < 36; i++) { var u = i * PI / 18; S.push(cy(14.7 * Math.cos(u), 88.4, 14.7 * Math.sin(u), .62, 13, "#E4E3DE", { n: 8 })); }
      enrouler(S, 26.5, 16, 56, -1.25, 1.25, "#F8F4E8"); enrouler(S, 26.7, 46, 53, -1.25, 1.25, "#B3202A"); enrouler(S, 26.7, 26, 40, -.98, -.62, "#2E7D4A"); enrouler(S, 26.7, 30.6, 35.4, -1.16, -.44, "#2E7D4A");
      for (i = 0; i < 5; i++) enrouler(S, 26.7, 38 - i * 3.6, 39.2 - i * 3.6, -.22, i % 2 ? .7 : .95, "#565B66"); enrouler(S, 26.7, 18.4, 20.4, -1.1, .9, "#B3202A");
      return poser(S, o);
    },
    /* boîte de comprimés entrouverte et plaquette posée devant */
    comprimes: function (o) {
      var S = [bo(0, 13, 8, 92, 26, 44, "#F5F6F4"), bo(-27, 13, -14.2, 34, 22, .6, "#1E6FB8"), bo(-27, 13, -14.7, 15, 4.4, .5, "#FFFFFF"), bo(-27, 13, -14.7, 4.4, 15, .5, "#FFFFFF"), bo(17, 18, -14.2, 44, 4.4, .5, "#23324A"), bo(12, 11, -14.2, 34, 2, .5, "#8892A0"), bo(9, 7, -14.2, 28, 2, .5, "#8892A0"), bo(0, 26.2, 8, 80, .5, 9, "#1E6FB8")], K = [], i, j;
      K.push(ex(rr(66, 28, 4, 0, 0), 0, 1.1, "#C9CED6", .3, { plan: "xz", mat: METAL }));
      for (i = 0; i < 5; i++) for (j = 0; j < 2; j++) K.push(to(-25 + i * 12.5, 1, -7 + j * 14, H.lisse([[5.2, 0], [4.9, 1.8], [3.6, 3], [0, 3.4]]), "#DCE6EE", { op: .42, n: 24 }), to(-25 + i * 12.5, 1, -7 + j * 14, [[0, 0], [3.7, 0], [4, .5], [4, 1.5], [3.6, 2], [0, 2.1]], j && i === 4 ? "#C9CED6" : "#F4E9D8", { n: 22 }));
      K = H.tourne(K, 0, 0, 14); K.forEach(function (p) { S.push(H.deplace(p, [4, 0, -36])); });
      return poser(S, o);
    },
    /* thermomètre médical en verre : bulbe, colonne rouge, graduations ; long de 116, axe x */
    thermometre: function (o) {
      var S = [], i, y = 4.2;
      S.push(bo(6, y, 1.4, 88, 5, .8, "#F6F6F2"), bo(-8, y, .4, 62, 1.1, .9, "#C41E2A"), cx(-58, y, 0, 2.5, 15, "#C9CED6", { mat: METAL }), sp(-58, y, 0, [3, 2.5, 2.5], "#C9CED6", { mat: METAL }));
      for (i = 0; i <= 35; i++) S.push(bo(-32 + i * 2.2, y + (i % 5 ? 1.7 : 1.3), .7, .28, i % 5 ? 1.2 : 2.2, .5, i === 14 ? "#C41E2A" : "#2A2F38"));
      S.push(to(-44, y, 0, H.lisse([[2.4, 0], [4.2, 4], [4.2, 92], [3.6, 98], [0, 100]]), "#E6F1F7", { axe: "x", op: .3, n: 32 }));
      /* couché : les graduations regardent vers le haut */
      S = S.map(function (p) { if (p.f === "boite") { p.c = [p.c[0], y - (p.c[2]) + 0, p.c[1] - y]; p.d = [p.d[0], p.d[2], p.d[1]]; } return p; });
      return poser(S, o);
    },
    /* stéthoscope posé : pavillon, tubulure en Y, lyre et embouts */
    stethoscope: function (o) {
      var S = [], N = o.coul || "#23272E", M = "#CDD2D9";
      S.push(tuyau([[-8, 6, -44], [16, 4, -50], [44, 3.6, -34], [54, 3.6, 0], [40, 3.6, 32], [12, 3.6, 44], [-14, 3.6, 40]], [3.2, 3.4, 3.4, 3.4, 3.4, 3.4, 3.6], N, { n: 18, mat: GOMME }));
      [-1, 1].forEach(function (s) { S.push(tuyau([[-12, 3.6, 40.4], [-26, 3.6, 38 + s * 7], [-44, 3.6, 34 + s * 17], [-60, 3.6, 28 + s * 21]], [3.2, 2.8, 2.7, 2.7], N, { n: 14, mat: GOMME }), tuyau([[-58, 3.6, 28.6 + s * 20.8], [-76, 3.8, 22 + s * 22], [-92, 4.2, 16 + s * 17], [-101, 5, 12 + s * 9]], [1.7, 1.7, 1.7, 1.6], M, { n: 14, mat: METAL }), sp(-103, 5.2, 11 + s * 7, [3.6, 3.2, 3.4], "#15171B", { mat: GOMME })); });
      S.push(tuyau([[-70, 5, 24 - 21], [-64, 6.4, 26], [-70, 5, 24 + 21]], [1.1, 1.1, 1.1], M, { mat: METAL, n: 8 }));
      S.push(to(-22, 0, -40, H.lisse([[0, 0], [15, 0], [17, 1.6], [17, 4], [14.6, 5.6], [9, 6.6], [6, 9], [0, 9.6]]), M, { mat: METAL, n: 44 }), to(-22, 9, -40, H.lisse([[4, 0], [6, 1], [10.6, 5], [11, 7], [9.6, 7], [8, 5.4], [0, 4]]), M, { mat: METAL, n: 40 }), cx(-10, 6.2, -44, 2.6, 7, M, { mat: METAL }));
      return poser(S, o);
    },
    /* biberon gradué */
    biberon: function (o) {
      var S = [], i; S.push(to(0, 1.4, 0, H.lisse([[0, 0], [13, 0], [14.6, 2], [14.6, 42], [0, 42.6]]), "#FBF6E8", { n: 36 }), to(0, 0, 0, H.lisse([[0, 0], [14, 0], [16, 2], [16, 24], [15, 34], [16, 44], [16, 60], [14, 66], [12.6, 70]]), "#DDEBF3", { op: .34, n: 44 }));
      for (i = 0; i < 8; i++) enrouler(S, 16.3, 10 + i * 6, 10.8 + i * 6, -.30, i % 2 ? .05 : .28, "#2F6DB5");
      S.push(to(0, 66, 0, [[0, 0], [15.6, 0], [16.6, 1], [16.6, 9], [15, 11.4], [9, 12], [0, 12]], "#3E8FC4", { n: 40 })); for (i = 0; i < 30; i++) S.push(cy(16.6 * Math.cos(i * PI / 15), 67.4, 16.6 * Math.sin(i * PI / 15), .7, 7, "#357FB0", { n: 8 }));
      S.push(to(0, 77, 0, H.lisse(H.lisse([[11, 0], [11, 1.6], [8.6, 6], [5, 10], [4.2, 14], [4.6, 17.4], [3, 20.6], [0, 21.4]])), "#DDB083", { n: 32 }));
      return poser(S, o);
    },
    /* pagne plié : épaisseurs souples et motifs imprimés */
    pagne: function (o) {
      var S = [], i, j, C = ["#C4501A", "#D9682A", "#B84614", "#CF5A20", "#D9682A"]; for (i = 0; i < 5; i++) S.push(ex(rr(84 - (i % 2) * 2.4, 54 - (i % 3), 3, (i % 2) * .8, 0), i * 3.4, i * 3.4 + 3.5, C[i], 1.5, { plan: "xz", mat: 14 }));
      for (i = 0; i < 6; i++) for (j = 0; j < 4; j++) { var x = -34 + i * 13.6, z = -19 + j * 12.8, k = (i + j) % 2; S.push(cy(x, 17, z, 4.6, .16, k ? "#F2B93A" : "#1F3F77", { n: 20, mat: 14 }), cy(x, 17.14, z, 2.8, .14, k ? "#1F3F77" : "#F6EAD2", { n: 16, mat: 14 }), cy(x, 17.26, z, 1.1, .14, "#C4501A", { n: 10, mat: 14 })); }
      return poser(S, o);
    },
    /* livre ou cahier couché : couverture, dos rond, tranche feuilletée */
    livre: function (o) {
      var l = o.l || 70, p = o.p || 50, e = o.e || 10, C = o.coul || "#1E499B", S = [], i, n = Math.max(4, Math.round(e / 1.3));
      S.push(ex(rr(l, p, 1.4, 0, 0), 0, 1.2, C, .4, { plan: "xz" }), ex(rr(l, p, 1.4, 0, 0), e - 1.2, e, C, .4, { plan: "xz" }), ex([[-l / 2, 0], [-l / 2 + 2, 0], [-l / 2 + 2, e], [-l / 2, e], [-l / 2 - 1.8, e * .7], [-l / 2 - 1.8, e * .3]], -p / 2, p / 2, C, .3));
      for (i = 0; i < n; i++) S.push(bo(.6, 1.2 + (i + .5) * (e - 2.4) / n, 0, l - 4, (e - 2.4) / n * .82, p - 3.4, i % 2 ? "#F4EFE2" : "#E6DFCE", { mat: 14 }));
      if (o.titre !== false) S.push(bo(2, e + .1, p * .16, l * .56, .3, p * .16, "#F4EFE2", { mat: 14 }), bo(2, e + .3, p * .16, l * .4, .2, 1.2, "#3A414E", { mat: 14 }));
      return poser(S, o);
    },
    /* lampe de bureau articulée ; éclaire vers −z */
    lampe: function (o) {
      var S = [], C = o.coul || "#E3A81E", M = "#C9CED6"; S.push(to(0, 0, 0, H.lisse([[0, 0], [15, 0], [16, 1.4], [15, 3.4], [6, 5], [3, 7], [0, 7.4]]), C, { n: 40 }));
      S.push(tuyau([[0, 6, 0], [3, 40, 9]], [1.3, 1.3], M, { mat: METAL, n: 12, vif: true }), tuyau([[3, 40, 9], [0, 70, -9]], [1.3, 1.3], M, { mat: METAL, n: 12, vif: true }), cx(-1, 40, 9, 2.6, 8, "#2B3038"), cx(-4, 70, -9, 2.4, 8, "#2B3038"));
      H.incline([to(0, -17, 0, H.lisse(H.lisse([[15, 0], [14.6, 2], [9, 12], [5, 17], [4, 22], [0, 23]])), C, { n: 40, double: true }), sp(0, -11, 0, 5.4, "#FFF2C2", { mat: ECLAT })], 0).forEach(function (p) { S.push(H.deplace(p, [0, 66, -15])); });
      return poser(S, o);
    },
    /* chaise monobloc en plastique, celle des cérémonies : assise à 26, dossier ajouré */
    monobloc: function (o) {
      var S = [], C = o.coul || "#F1F2F0", i;
      S.push(ex(rondir([[-17, -17], [17, -17], [15.4, 16], [-15.4, 16]], 2), 24, 26.6, C, 1.1, { plan: "xz" }));
      [[-15, -15, -3.4, -4], [15, -15, 3.4, -4], [-13.6, 14, -3, 5], [13.6, 14, 3, 5]].forEach(function (q) { S.push(tuyau([[q[0], 25, q[1]], [q[0] + q[2], 0, q[1] + q[3]]], [2.5, 1.9], C, { n: 10, vif: true })); });
      [-1, 1].forEach(function (s) { S.push(tuyau([[s * 13.6, 25, 14.6], [s * 14.8, 44, 18], [s * 13, 60, 21]], [1.9, 1.7, 1.6], C, { n: 10 }), tuyau([[s * 16.6, 25, -13], [s * 18.4, 38, -12], [s * 18.6, 41, -4], [s * 17.4, 41.4, 8], [s * 14.8, 41.6, 17.6]], [1.6, 1.5, 1.8, 1.8, 1.5], C, { n: 10 })); });
      S.push(tuyau([[-13, 60, 21], [-7, 64.4, 21.8], [0, 65.6, 22], [7, 64.4, 21.8], [13, 60, 21]], [1.6, 2.2, 2.4, 2.2, 1.6], C, { n: 10 })); for (i = -2; i <= 2; i++) S.push(tuyau([[i * 4.8, 26, 15.4], [i * 5, 46, 18.8], [i * 4.6, 64 - Math.abs(i) * .8, 21.8]], [1.7, 1.5, 1.6], C, { n: 8 }));
      return poser(S, o);
    },
    /* fauteuil de conseil : assise et dossier capitonnés, accoudoirs de bois */
    fauteuil: function (o) {
      var S = [], C = o.coul || "#1E499B", B = "#5A3419";
      S.push(ex(rr(26, 24, 4, 0, 0), 11, 17.6, C, 2.6, { plan: "xz", mat: 14 }), ex(rr(26, 30, 5, 0, 30), 9, 14, C, 2.2, { mat: 14 }));
      [-1, 1].forEach(function (s) { S.push(tuyau([[s * 15, 0, -10], [s * 15, 22, -10], [s * 15, 24.6, -7], [s * 15, 25, 8], [s * 15, 26, 13]], [1.3, 1.3, 1.6, 1.6, 1.3], B, { mat: 20, n: 10 }), tuyau([[s * 15, 0, 14], [s * 14.6, 26, 12.6], [s * 13.6, 46, 14]], [1.3, 1.5, 1.2], B, { mat: 20, n: 10, vif: true }), bo(s * 15, 11.6, 1, 2, 3, 22, B, { mat: BOIS })); });
      S.push(bo(0, 10.4, -10.4, 29, 2.6, 2, B, { mat: BOIS })); return poser(S, o);
    },
    /* amphore attique à figures noires : hauteur 236 */
    amphore: function (o) {
      var S = [], A = "#C4682E", N = "#1B1512", R = H.lisse(H.lisse(H.lisse([[24, 0], [29, 4], [27, 9], [19, 13], [30, 24], [52, 46], [68, 78], [71, 104], [62, 132], [43, 154], [27, 170], [21.6, 186], [22.6, 206], [29, 222], [34, 228], [34, 236], [29, 237]]))), i, k;
      function rayon(y) { for (var i = 1; i < R.length; i++) if (R[i][1] >= y) { var a = R[i - 1], b = R[i], t = (y - a[1]) / (b[1] - a[1] || 1); return a[0] + (b[0] - a[0]) * t; } return 30; }
      [[0, 16, N], [16, 52, N], [52, 60, A], [60, 126, A], [126, 160, N], [160, 172, A], [172, 222, N], [222, 238, A]].forEach(function (z) { var P = [[rayon(Math.max(z[0], .1)), z[0]]].concat(R.filter(function (q) { return q[1] > z[0] + .3 && q[1] < z[1] - .3; }), [[rayon(Math.min(z[1], 236.4)), Math.min(z[1], 237)]]); if (z[0] === 0) P.unshift([0, 0]); if (z[1] > 230) P = P.concat([[27, 234], [20, 214], [19, 190], [0, 186]]); S.push(to(0, 0, 0, P, z[2], { n: 72, mat: 0 })); });
      /* motif posé sur la panse : (longueur le long du tour, hauteur) */
      function motif(L, u0, c, m) { S.push(ma(L.map(function (f) { return f.map(function (q) { var y = q[1], r = rayon(y) + .5, a = (u0 + q[0] * (m || 1)) / 70 - PI / 2; return [r * Math.cos(a), y, r * Math.sin(a)]; }); }), c, { double: true })); }
      function rec(x, y, l, h) { return [[x, y], [x + l, y], [x + l, y + h], [x, y + h]]; }
      for (i = 0; i < 40; i++) { var u = i * 11; motif([rec(u, 128, 10, 1.4), rec(u, 128, 1.6, 8), rec(u, 134.6, 8, 1.4), rec(u + 6.6, 130.8, 1.4, 5), rec(u + 3.4, 130.8, 4, 1.4)], 0, A); motif([[[u, 53], [u + 5.5, 59.4], [u + 11, 53], [u + 5.5, 55]]], 0, N); }
      S.push(to(0, 0, 0, [[rayon(62) + .5, 61.4], [rayon(63) + .5, 63]], N, { n: 72 }), to(0, 0, 0, [[rayon(122) + .5, 121.6], [rayon(124) + .5, 123.4]], N, { n: 72 }));
      /* frise : guerriers casqués, lance et bouclier rond, face à face */
      function rond(x, y, r, n) { var P = []; for (var i = 0; i < n; i++) P.push([x + r * Math.cos(i * 2 * PI / n), y + r * Math.sin(i * 2 * PI / n)]); return P; }
      for (k = 0; k < 8; k++) { var m = k % 2 ? -1 : 1, v = k * 55 + 6 * m; motif([
        [[-3, 84], [3, 84], [5, 104], [-4.6, 104]], [[-1.6, 103], [2.6, 103], [2.6, 108], [-1.6, 108]], [[-5, 78], [5, 78], [3.6, 86], [-3.6, 86]], rond(1, 109.4, 4, 12), [[-3.4, 108], [-5.4, 113], [-1, 117.4], [4.4, 116.6], [2, 113.4], [-2.4, 111]], [[4, 107], [6.6, 105.4], [4, 104.6]],
        [[.6, 79], [4.6, 79], [11, 71], [8.4, 69.6]], [[8.4, 71.4], [11, 71.4], [10, 64], [7.6, 64]], [[7.6, 64], [14, 64], [13, 65.6], [7.6, 66]], [[-4.6, 79], [-.8, 79], [-7.4, 70], [-10, 71.4]], [[-10, 71.6], [-7.4, 71.6], [-11, 64], [-13.6, 64.4]], [[-13.6, 64], [-7.6, 64], [-8, 65.4], [-13, 66]],
        [[-4, 103], [-2, 100], [-10, 97], [-11, 99.4]], [[-11, 99.4], [-9, 97], [-6, 100], [-8, 101.6]], [[22, 98.6], [29, 100.1], [22, 101.6]]].concat([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (i) { return rec(-21 + i * 4, 99.6, 4.1, 1); })), v, N, m);
        motif([rond(8, 93, 9.4, 26)], v, N, m);
        S.push(ma([rond(8, 93, 7.6, 24)].map(function (f) { return f.map(function (q) { var r = rayon(q[1]) + .8, a = (v + q[0] * m) / 70 - PI / 2; return [r * Math.cos(a), q[1], r * Math.sin(a)]; }); }), "#8E2F1C", { double: true }), ma([rond(8, 93, 3, 14)].map(function (f) { return f.map(function (q) { var r = rayon(q[1]) + 1.1, a = (v + q[0] * m) / 70 - PI / 2; return [r * Math.cos(a), q[1], r * Math.sin(a)]; }); }), "#EAD9B8", { double: true })); }
      [-1, 1].forEach(function (s) { S.push(tuyau([[s * 21, 212, 0], [s * 40, 217, 0], [s * 53, 202, 0], [s * 55, 180, 0], [s * 50, 160, 0], [s * 42, 150, 0]], [4, 4.4, 4.6, 4.6, 4.6, 5], N, { n: 18 })); });
      return poser(S, o);
    },
    /* lanterne chinoise : soie rouge à nervures, bagues dorées, pompon ; c = centre */
    lanterne: function (o) {
      var S = [], F = [], n = 96, m = 20, i, j, P = [], G = "#D2A437"; for (i = 0; i <= m; i++) { P.push([]); var t = .2 + (PI - .4) * i / m; for (j = 0; j < n; j++) { var u = j * 2 * PI / n, r = 40 * Math.pow(Math.sin(t), .8) * (1 - .045 * Math.pow(Math.abs(Math.cos(u * 8)), 6)); P[i].push([r * Math.cos(u), 34 * Math.cos(t), r * Math.sin(u)]); } }
      for (i = 0; i < m; i++) for (j = 0; j < n; j++) F.push([P[i][j], P[i][(j + 1) % n], P[i + 1][(j + 1) % n], P[i + 1][j]]); S.push(ma(F, "#C8201C"));
      for (j = 0; j < 16; j++) S.push(tuyau(P.filter(function (_, i) { return i % 4 === 0; }).map(function (q) { var p = q[(j * 6 + 3) % n]; return [p[0] * 1.012, p[1], p[2] * 1.012]; }), [.5, .5, .5, .5, .5, .5], G, { n: 6, mat: METAL }));
      S.push(to(0, 31, 0, [[14, 0], [17, 0], [17.6, 1], [17.6, 6], [16, 7.4], [0, 7.6]], G, { mat: METAL, n: 40 }), to(0, -38.6, 0, [[0, 0], [16, 0], [17.6, 1.4], [17.6, 6.4], [17, 7.4], [14, 7.4]], G, { mat: METAL, n: 40 }));
      S.push(tuyau([[0, 38, 0], [0, o.fil || 98, 0]], [.7, .7], "#7A1712", { n: 8, vif: true }), sp(0, -44, 0, 4.4, G, { mat: METAL }), to(0, -56, 0, H.lisse([[2, 0], [4.6, 2], [4.6, 6], [2, 9]]), "#C8201C"));
      for (i = 0; i < 26; i++) { var a = i * 2.39996, d = 3.4 * Math.sqrt((i + .5) / 26); S.push(tuyau([[d * .8 * Math.cos(a), -54, d * .8 * Math.sin(a)], [d * 1.2 * Math.cos(a), -72, d * 1.2 * Math.sin(a)], [d * 1.5 * Math.cos(a + .2), -88 - (i % 4), d * 1.5 * Math.sin(a + .2)]], [.55, .5, .4], i % 3 ? "#D2A437" : "#E6C25A", { n: 5 })); }
      return poser(S, o);
    },
    /* tente de cérémonie : bâche tendue sur quatre poteaux ; l × p, hauteur h */
    tente: function (o) {
      var l = o.l || 460, p = o.p || 110, h = o.h || 110, n = 48, m = 12, S = [], V = ["#1F6FC0", "#EDF1F4"], B = [[], []], i, j, k;
      function q(i, j) { var u = i / n, v = j / m, b = Math.abs(2 * v - 1); return [(u - .5) * l, h + 26 * (1 - b * b * .92) - 5 * Math.sin(u * PI * 3) * Math.sin(u * PI * 3) * (1 - b * .4) + 1.6 * Math.sin(u * 40) * b * b, (v - .5) * p]; }
      for (i = 0; i < n; i++) { k = Math.floor(i / 4) % 2; for (j = 0; j < m; j++) B[k].push([q(i, j), q(i, j + 1), q(i + 1, j + 1), q(i + 1, j)]); [0, m].forEach(function (J) { var a = q(i, J), b = q(i + 1, J), g = function (x, d) { return [x[0], x[1] - d, x[2]]; }, f = (i % 4 + .5) / 4, e = 8 + 5 * Math.sin(f * PI); B[k].push([a, b, g(b, 8 + 5 * Math.sin((i % 4 + 1) / 4 * PI)), g(a, 8 + 5 * Math.sin(i % 4 / 4 * PI))]); }); }
      [0, 1].forEach(function (k) { S.push(ma(B[k], V[k], { double: true, mat: 14 })); }); [-1, -.33, .33, 1].forEach(function (s) { [-1, 1].forEach(function (z) { S.push(cy(s * (l / 2 - 3), 0, z * (p / 2 - 1), 1.7, h + 1, "#B4BBC5", { mat: METAL })); }); });
      return poser(S, o);
    },
    /* minuterie mécanique de cuisine */
    minuterie: function (o) {
      var S = [], i; S.push(to(0, 0, 0, H.lisse([[0, 0], [15, 0], [17, 1.4], [17, 7], [15.6, 8.6]]), "#E9EAE6", { n: 48 }), to(0, 8, 0, H.lisse([[15.6, 0], [15, 3.6], [11, 5], [0, 5.4]]), "#D8562A", { n: 48 }), bo(0, 15.4, 0, 3.4, 5, 22, "#C4481F"));
      for (i = 0; i < 24; i++) S.push(H.tourne([bo(0, 5, -17, .6, i % 6 ? 2.4 : 4.6, .5, "#23272E")], 0, 0, i * 15)[0]); return poser(S, o);
    }
  };
  O.ajouter(FAB);
})(window);
