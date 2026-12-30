/* ═══════════════════════════════════════════════════════════════════════════
   VÉRITAS — Situations pour les planches 3D : étapes et dates 26/12/2026
   ───────────────────────────────────────────────────────────────────────────
   sentier : une méthode en n étapes devient un sentier de colline ; route : une frise devient
   une route de terre jalonnée de bornes. planche3d.js les pose à la place des anciens cylindres.
   ═══════════════════════════════════════════════════════════════════════════ */
(function (W) {
  "use strict";
  var O = W.VRT && W.VRT.objets3d; if (!O || !O.ajouter) return;
  var PI = Math.PI, H = O.outils, ma = H.maille, BOIS = 19, VERNI = 17, METAL = 16, MAT = 14, HERBE = 6, TERRE = 8, ECORCE = 4;
  function a(o, q) { return Object.assign(o, q); }
  function bo(x, y, z, l, h, p, c, q) { return a({ f: "boite", c: [x, y, z], d: [l, h, p], coul: c }, q); }
  function cy(x, y, z, r, h, c, q) { return a({ f: "cylindre", c: [x, y, z], r: r, h: h, n: 16, coul: c }, q); }
  function des(g) { var s = g * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  /* chiffres peints à la main : traits épais, face à −z */
  var TR = { 0: [[0, -.5], [-.3, -.3], [-.32, 0], [-.3, .3], [0, .5], [.3, .3], [.32, 0], [.3, -.3], [0, -.5]], 1: [[-.2, .3], [.05, .5], [.05, -.5]], 2: [[-.3, .28], [-.12, .5], [.16, .48], [.3, .26], [.2, .02], [-.32, -.5], [.32, -.5]], 3: [[-.28, .4], [0, .5], [.26, .36], [.22, .12], [-.04, .04], [.26, -.08], [.3, -.32], [.04, -.5], [-.3, -.4]], 4: [[.12, -.5], [.12, .5], [-.34, -.16], [.34, -.16]], 5: [[.28, .5], [-.24, .5], [-.28, .08], [.06, .14], [.3, -.06], [.28, -.34], [.02, -.5], [-.3, -.4]], 6: [[.22, .5], [-.14, .2], [-.3, -.16], [-.18, -.46], [.12, -.5], [.3, -.26], [.2, .02], [-.08, .04], [-.28, -.14]], 7: [[-.32, .5], [.32, .5], [-.1, -.5]], 8: [[0, .04], [-.24, .22], [-.18, .46], [.18, .46], [.24, .22], [0, .04], [-.3, -.18], [-.22, -.48], [.22, -.48], [.3, -.18], [0, .04]], 9: [[-.22, -.5], [.14, -.2], [.3, .16], [.18, .46], [-.12, .5], [-.3, .26], [-.2, -.02], [.08, -.04], [.28, .14]] };
  function ecrit(t, x, y, z, h, c, q) { var F = [], e = h * .075, pas = h * .82; t = String(t); x -= pas * (t.length - 1) / 2; t.split("").forEach(function (k, n) { var P = TR[k]; if (k === ".") P = [[0, -.5], [0, -.4]]; if (!P) return; if (!/[147.]/.test(k)) P = H.lisse(P.map(function (p) { return [p[0], p[1], 0]; })); P.forEach(function (p, i) { if (!i) return; var u = P[i - 1], X = p[0] - u[0], Y = p[1] - u[1], m = Math.hypot(X, Y) || 1, nx = -Y / m * e, ny = X / m * e, dx = X / m * e * .6, dy = Y / m * e * .6, A = [x + n * pas + u[0] * h - dx, y + u[1] * h - dy], B = [x + n * pas + p[0] * h + dx, y + p[1] * h + dy]; F.push([[A[0] - nx, A[1] - ny, z], [B[0] - nx, B[1] - ny, z], [B[0] + nx, B[1] + ny, z], [A[0] + nx, A[1] + ny, z]]); }); }); return ma(F, c, a({ double: true, mat: MAT }, q)); }
  function decoupe(P, z0, z1, c, q) { var F = [P.map(function (p) { return [p[0], p[1], z0]; }), P.map(function (p) { return [p[0], p[1], z1]; }).reverse()], n = P.length; for (var i = 0; i < n; i++) { var A = P[i], B = P[(i + 1) % n]; F.push([[A[0], A[1], z0], [A[0], A[1], z1], [B[0], B[1], z1], [B[0], B[1], z0]]); } return ma(F, c, a({ double: true }, q)); }
  function ordinateur(x, y, z) { var S = [bo(x, y + 1.6, z, 46, 3, 30, "#AEB6BF", { mat: METAL, div: false }), bo(x, y + 3.4, z + 2, 40, .6, 17, "#20242B", { div: false })], F = [[[x - 22, y + 3, z + 14], [x + 22, y + 3, z + 14], [x + 22, y + 33, z + 21], [x - 22, y + 33, z + 21]]], E = [[[x - 20, y + 5, z + 14.1], [x + 20, y + 5, z + 14.1], [x + 20, y + 31.4, z + 20.2], [x - 20, y + 31.4, z + 20.2]]], L = []; for (var i = 0; i < 5; i++) { var h = 27 - i * 4.4, w = [30, 22, 26, 14, 20][i], d = (h - 5) / 26.4 * 6.1 + 13.9; L.push([[x - 17, y + h, z + d], [x - 17 + w, y + h, z + d], [x - 17 + w, y + h + 1.7, z + d + .36], [x - 17, y + h + 1.7, z + d + .36]]); } S.push(ma(F, "#6A727C", { double: true, mat: METAL }), ma(E, "#12325E", { double: true, mat: VERNI, dev: 20 }), ma(L, "#9FD4FF", { double: true, mat: 13, dev: 30 })); return S; }

  O.ajouter({
    /* c = pied du sentier à gauche ; n étapes, larg de long, haut de dénivelé ; coul = [couleur des écriteaux] */
    sentier: function (o) {
      var S = [], n = o.n, L = o.larg || 420, p = L / n, dh = (o.haut || 110) / Math.max(1, n - 1), g = des(n + (o.g || 1)), i, F = [], G = [], C = [], Pi = [], x0 = o.c[0], y0 = o.c[1], z0 = o.c[2];
      for (i = 0; i < n; i++) { var x = x0 + p * (i + .5), h = 12 + i * dh; S.push(bo(x, y0 + h / 2, z0 - 8, p, h, 84, "#A8673F", { mat: TERRE, div: false }), bo(x + .5, y0 + h + .6, z0 - 8, p - 1, 1.4, 84, "#C98B5A", { mat: TERRE, div: false }));
        /* rondin de retenue et ses piquets */
        S.push({ f: "cylindre", c: [x - p / 2 + 1.5, y0 + h - 2.4, z0 - 51], r: 3.4, h: 86, n: 14, axe: "z", coul: "#7A5234", mat: ECORCE }); [-40, 24].forEach(function (z) { S.push(cy(x - p / 2 - 2.6, y0 + h - Math.min(h, dh + 2), z0 + z, 1.5, Math.min(h, dh + 2) + 1, "#5E3F28", { mat: ECORCE })); });
        for (var k = 0; k < 3; k++) { var r = 1.6 + g() * 2; Pi.push([x + (g() - .5) * p * .8, y0 + h + 1 + r * .3, z0 - 44 + g() * 74, r]); }
        /* écriteau de bois peint, numéroté */
        var w = Math.min(40, p * .62), yy = y0 + h + 44; S.push(cy(x, y0 + h, z0 + 26, 2, 56, "#7A5234", { mat: ECORCE }), bo(x, yy, z0 + 23.4, w, 27, 2.6, "#B9824E", { mat: BOIS, div: false, dev: 10 }), bo(x, yy, z0 + 21.8, w - 5, 22, 1, (o.coul || [])[i] || "#1E499B", { mat: MAT, div: false, dev: 20 }), ecrit(i + 1, x, yy, z0 + 21, 15, "#FFFFFF", { dev: 30 })); }
      Pi.forEach(function (q) { S.push({ f: "sphere", c: [q[0], q[1], q[2]], r: [q[3] * 1.3, q[3] * .8, q[3]], n: 7, m: 5, coul: g() > .5 ? "#9C8F82" : "#B7A995", ombre: false }); });
      /* flanc de colline herbeux derrière */
      var N = 26, M = 7, R = []; for (i = 0; i <= N; i++) { R.push([]); var u = i / N, X = x0 - 14 + (L + (o.reste || 0) + 28) * u, hh = 10 + dh * Math.max(0, Math.min(n - 1, (X - x0) / p - .3)); for (k = 0; k <= M; k++) { var v = k / M; R[i].push([X, y0 + (k ? hh + 26 * Math.sin(v * PI * .75) + (g() - .5) * 3 : hh), z0 + 34 + v * 92]); } }
      for (i = 0; i < N; i++) for (k = 0; k < M; k++) F.push([R[i][k], R[i + 1][k], R[i + 1][k + 1], R[i][k + 1]]); S.push(ma(F, "#7E9C48", { double: true, mat: HERBE }));
      for (i = 0; i < N; i++) { G.push([R[i][M], R[i + 1][M], [R[i + 1][M][0], y0, R[i + 1][M][2]], [R[i][M][0], y0, R[i][M][2]]]); } [0, N].forEach(function (i) { var P = R[i].slice(); P.push([P[M][0], y0, P[M][2]], [P[0][0], y0, P[0][2]]); G.push(P); }); S.push(ma(G, "#8C5B38", { double: true, mat: TERRE }));
      if (o.reste) S.push(bo(x0 + L + o.reste / 2, y0 + (12 + (n - 1) * dh) / 2, z0 - 8, o.reste, 12 + (n - 1) * dh, 84, "#A8673F", { mat: TERRE, div: false }), bo(x0 + L + o.reste / 2, y0 + 12 + (n - 1) * dh + .6, z0 - 8, o.reste, 1.4, 84, "#7E9C48", { mat: HERBE, div: false }));
      return S;
    },
    /* route de terre et bornes ; ans = [année ou ""], coul = [couleur des têtes de borne] */
    route: function (o) {
      var n = o.ans.length, L = o.larg || 460, p = L / n, S = [], x0 = o.c[0] - L / 2, y = o.c[1], z = o.c[2], g = des(n), i, k, F = [], w = Math.min(44, p * .74), h = 54;
      S.push(bo(o.c[0], y - 5, z + 10, L + 116, 10, 190, "#7E9C48", { mat: HERBE })); for (i = 0; i < 24; i++) { var A = function (j) { var X = x0 - 58 + (L + 116) * j / 24; return [X, Math.sin(j * .55) * 3]; }, u = A(i), v = A(i + 1); F.push([[u[0], y + .7, z - 62 + u[1]], [v[0], y + .7, z - 62 + v[1]], [v[0], y + .7, z - 6 + v[1]], [u[0], y + .7, z - 6 + u[1]]]); } S.push(ma(F, "#BC7347", { double: true, mat: TERRE }));
      var T = []; [-46, -24].forEach(function (d) { for (i = 0; i < 24; i++) { var A = function (j) { return [x0 - 58 + (L + 116) * j / 24, Math.sin(j * .55) * 3]; }, u = A(i), v = A(i + 1); T.push([[u[0], y + 1, z + d + u[1]], [v[0], y + 1, z + d + v[1]], [v[0], y + 1, z + d + 7 + v[1]], [u[0], y + 1, z + d + 7 + u[1]]]); } }); S.push(ma(T, "#A35F38", { double: true, mat: TERRE }));
      for (i = 0; i < n; i++) { var x = x0 + p * (i + .5), P = [[x - w / 2, y], [x + w / 2, y]], Q = []; for (k = 0; k <= 14; k++) { var t = PI * k / 14; P.push([x + w / 2 * Math.cos(t), y + h * .62 + h * .36 * Math.sin(t)]); } for (k = 0; k <= 14; k++) { t = PI * k / 14; Q.push([x + (w / 2 + .5) * Math.cos(t), y + h * .62 + (h * .36 + .5) * Math.sin(t)]); }
        S.push(bo(x, y + 1.5, z + 26, w + 7, 3, 25, "#B9B3A6", { mat: MAT, div: false }), decoupe(P, z + 18, z + 34, "#F4F1E8", { mat: MAT }), decoupe(Q, z + 17.4, z + 34.6, o.coul[i] || "#C0392B", { mat: MAT, dev: 10 })); if (o.ans[i]) S.push(ecrit(o.ans[i], x, y + h * .36, z + 17.2, Math.min(13, w * .27), "#1D2433", { dev: 24 })); }
      return S;
    },
    /* portable posé sur une table ; c = pied de la table */
    postetravail: function (o) { var t = o.h || 46, x = o.c[0], y = o.c[1], z = o.c[2], S = [bo(x, y + t - 2, z, 92, 4, 48, "#A9713F", { mat: BOIS, div: false })]; [-1, 1].forEach(function (i) { [-1, 1].forEach(function (k) { S.push(bo(x + i * 41, y + t / 2 - 2, z + k * 19, 5, t - 4, 5, "#7E5130", { mat: BOIS, div: false })); }); }); return S.concat(ordinateur(x, y + t, z)); }
  });
})(window);
