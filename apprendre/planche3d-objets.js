/* VÉRITAS · Apprendre — objets tout faits pour les planches 3D (26/12/2026)
   Jacques : « le train, la case, les cocotiers… pour que les apprenants s'identifient facilement ».
   Une planche écrit { f:"cocotier", c:[x,y,z], h:120 } ; etendre() le remplace par ses pièces.
   L'avant d'un objet regarde vers -z (le lecteur), sauf la locomotive et les wagons, qui roulent vers -x.
   Matières (mat) : 1 chaume, 2 planches couchées, 3 planches debout, 4 écorce, 5 eau, 6 herbe, 7 sable,
   8 terre battue, 9 tôle, 10 cailloux, 11 jute, 12 briques, 14 feuillage. */
(function (W) {
  "use strict";
  var PI = Math.PI, BOIS = "#9A6233", BOIS2 = "#7C4A24", FER = "#2E343C", FER2 = "#454D58", LAITON = "#E0B04A", PEAU = "#9C6240";
  function hasard(g) { var s = g * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function b(x, y, z, l, h, p, coul, o) { return Object.assign({ f: "boite", c: [x, y, z], d: [l, h, p], coul: coul, div: false }, o); }
  function cy(x, y, z, r, h, coul, o) { return Object.assign({ f: "cylindre", c: [x, y, z], r: r, h: h, n: 18, coul: coul }, o); }
  function sp(x, y, z, r, coul, o) { return Object.assign({ f: "sphere", c: [x, y, z], r: r, coul: coul, ombre: false }, o); }
  /* pièce tournée : profil [[rayon, hauteur], …] autour d'un axe */
  function to(x, y, z, pr, coul, o) { return Object.assign({ f: "tour", c: [x, y, z], pr: pr, n: 18, coul: coul }, o); }
  function ma(faces, coul, o) { return Object.assign({ f: "maille", faces: faces, coul: coul }, o); }
  /* tuyau le long d'une suite de points, rayon variable */
  function tuyau(P, R, coul, o) { var ref = null;   /* repère transporté le long du tube : pas de torsion aux coudes */
    var n = (o && o.n) || 14, A = P.map(function (p, i) {
      var q = P[Math.min(i + 1, P.length - 1)], r = P[Math.max(i - 1, 0)], d = [q[0] - r[0], q[1] - r[1], q[2] - r[2]], l = Math.hypot(d[0], d[1], d[2]) || 1; d = d.map(function (v) { return v / l; });
      var u = ref || (Math.abs(d[1]) > .9 ? [0, 0, 1] : [0, 1, 0]), a = [u[1] * d[2] - u[2] * d[1], u[2] * d[0] - u[0] * d[2], u[0] * d[1] - u[1] * d[0]], m = Math.hypot(a[0], a[1], a[2]); a = a.map(function (v) { return v / m; });
      var c = [d[1] * a[2] - d[2] * a[1], d[2] * a[0] - d[0] * a[2], d[0] * a[1] - d[1] * a[0]]; ref = c; var ro = typeof R === "number" ? R : R[i], T = [];
      for (var k = 0; k < n; k++) { var t = 2 * PI * k / n; T.push([0, 1, 2].map(function (j) { return p[j] + ro * (Math.cos(t) * a[j] + Math.sin(t) * c[j]); })); } return T;
    }), F = [];
    for (var i = 0; i < A.length - 1; i++) for (var k = 0; k < n; k++) { var k2 = (k + 1) % n; F.push([A[i][k], A[i][k2], A[i + 1][k2], A[i + 1][k]]); }
    F.push(A[0].slice().reverse(), A[A.length - 1]);
    return ma(F, coul, o);
  }
  /* pièces inclinées de deg degrés dans le plan de face, autour de l'origine ; puis déplacées */
  function incline(L, deg) {
    var a = deg * PI / 180, ca = Math.cos(a), sa = Math.sin(a); return L.map(function (o) { var q = Object.assign({}, o); q.faces = W.VRT.p3d.faces(Object.assign({}, o, { n: Math.max(o.n || 18, 24) })).map(function (f) { return f.p.map(function (p) { return [p[0] * ca - p[1] * sa, p[0] * sa + p[1] * ca, p[2]]; }); }); q.f = "maille"; ["c", "axe", "pr", "d", "r", "r2", "h", "n"].forEach(function (k) { delete q[k]; }); return q; });
  }
  function deplace(o, d) { var q = Object.assign({}, o); if (!q.faces) { q.c = q.c.map(function (v, i) { return v + d[i]; }); return q; } q.faces = o.faces.map(function (f) { return f.map(function (p) { return [p[0] + d[0], p[1] + d[1], p[2] + d[2]]; }); }); return q; }
  function ton(c, k) { return "#" + rvb(c).map(function (v) { return ("0" + Math.min(255, Math.round(v * k)).toString(16)).slice(-2); }).join(""); }
  /* courbe souple (Catmull-Rom) passant par les points donnés, deux pas par intervalle */
  function lisse(P) {
    var R = [], n = P.length; for (var i = 0; i < n - 1; i++) { var p = P[Math.max(0, i - 1)], q = P[i], r = P[i + 1], s = P[Math.min(n - 1, i + 2)]; R.push(q); R.push(q.map(function (v, k) { return (9 * ((v || 0) + (r[k] || 0)) - (p[k] || 0) - (s[k] || 0)) / 16; })); }
    R.push(P[n - 1]); return R;
  }
  function tourne(L, x, z, deg) {   /* fait pivoter des pièces en maille autour de (x, z) */
    var a = deg * PI / 180, ca = Math.cos(a), sa = Math.sin(a), t = function (p) { var X = p[0] - x, Z = p[2] - z; return [x + X * ca - Z * sa, p[1], z + X * sa + Z * ca]; };
    return L.map(function (o) {
      var q = Object.assign({}, o);
      if (q.faces) q.faces = q.faces.map(function (f) { return f.map(t); });
      else if (q.pts) q.pts = q.pts.map(t);
      else if (q.f === "boite") { q.f = "maille"; q.faces = W.VRT.p3d.faces(o).map(function (f) { return f.p.map(t); }); q.ferme = true; delete q.d; delete q.c; }
      else if (q.axe) { q.faces = W.VRT.p3d.faces(o).map(function (f) { return f.p.map(t); }); q.f = "maille"; q.ferme = true; delete q.axe; delete q.c; }
      else q.c = t(q.c);
      return q;
    });
  }

  var FAB = {
    cocotier: function (o) {
      var c = o.c, h = o.h || 110, g = hasard(o.g || Math.round(Math.abs(c[0] * 7 + c[2] * 3)) + 1), px = o.pente == null ? h * .16 : o.pente, P = [], R = [], i, S = [], e = h / 110;
      for (i = 0; i <= 12; i++) { var t = i / 12; P.push([c[0] + px * t * t, c[1] + h * t, c[2]]); R.push((5.6 - 2.3 * t + 3.2 * Math.pow(1 - t, 7)) * e); }
      S.push(tuyau(P, R, "#B08457", { mat: 4, n: 12 }));
      var T = P[12], NB = 9, L = h * .6;
      for (i = 0; i < NB; i++) {
        var a = 2 * PI * i / NB + g() * .35, lo = L * (.88 + g() * .22), haut = .26 + (i % 3) * .10 + g() * .06, chute = .34 - (i % 3) * .13 + g() * .1, ca = Math.cos(a), sa = Math.sin(a), n = 7, F = [];
        var axe = function (s) { return [T[0] + ca * lo * s * (1 - .1 * s), T[1] + 2 * e + lo * (haut * Math.sin(PI * Math.min(1, s * 1.1)) * 1.1 - chute * s * s), T[2] + sa * lo * s * (1 - .1 * s)]; };
        /* une palme : un limbe continu près de la nervure, puis des folioles pointues */
        var bord = function (s, d, q) { var m = axe(s), la = lo * .215 * Math.sin(PI * (.16 + .78 * s)) * q; return [m[0] - d * sa * la, m[1] - la * .42, m[2] + d * ca * la]; };
        for (var k = 0; k < n; k++) {
          var s0 = .03 + .95 * k / n, s1 = .03 + .95 * (k + 1) / n, sm = Math.min(1.04, s1 + .035);
          [-1, 1].forEach(function (d) { var f = [axe(s0), axe(s1), bord(s1, d, .5), bord(s0, d, .5)], h = [bord(s0, d, .5), bord(s1, d, .5), bord(sm, d, 1.05)]; if (d < 0) { f.reverse(); h.reverse(); } F.push(f, h); });
        }
        F.push([axe(.94), [axe(1)[0] - sa * 1.5, axe(1)[1], axe(1)[2] + ca * 1.5], axe(1.1)]);
        S.push(ma(F, i % 2 ? "#46A84C" : "#35924A", { mat: 14 }), tuyau([0, .2, .4, .6, .8, .98].map(axe), [1.5, 1.3, 1.1, .9, .7, .4].map(function (r) { return r * e; }), "#8FAE4B", { n: 5 }));
      }
      [[4, 0], [-3, 3.4], [-2.5, -4], [1.5, -4.6]].forEach(function (q, j) { S.push(sp(T[0] + q[0] * e, T[1] - 3.6 * e, T[2] + q[1] * e, [3.5 * e, 4.2 * e, 3.5 * e], j % 2 ? "#8A5A2B" : "#7FA83B")); });
      return S;
    },
    "case": function (o) {
      var c = o.c, r = o.r || 60, h = o.h || 60, x = c[0], y = c[1], z = c[2], e = r / 60, mur = o.mur || "#CF9560", pa = o.toit || "#DDB45F", th = o.ht || r * 1.25, S = [], i;
      S.push(cy(x, y, z, r * 1.07, 5 * e, "#A8744A", { n: 28, mat: 8 }), cy(x, y + 4 * e, z, r, h, mur, { n: 28, mat: 8 }));
      /* frise peinte en triangles, comme sur les cases du Nord et de l'Ouest */
      var F = [], G = [], nt = r < 26 ? 0 : 26; for (i = 0; i < nt; i++) { var q = function (k, hh) { var a = 2 * PI * k / nt; return [x + (r + .7) * Math.cos(a), y + hh, z + (r + .7) * Math.sin(a)]; }; (i % 2 ? F : G).push([q(i, h * .74), q(i + .5, h * .9), q(i + 1, h * .74)]); }
      if (nt) S.push(ma(F, "#7A2E1F"), ma(G, "#F4E6CC"));
      /* chevrons, puis toit de chaume à quatre rangs */
      for (i = 0; r >= 26 && i < 16; i++) { var a = 2 * PI * i / 16, R1 = r * 1.3; S.push(tuyau([[x + Math.cos(a) * r * .9, y + h + 6 * e, z + Math.sin(a) * r * .9], [x + Math.cos(a) * R1, y + h - 5 * e, z + Math.sin(a) * R1]], 1.5 * e, BOIS2, { n: 5 })); }
      var B = r * 1.42, y0 = y + h - 5 * e, rang = 4;
      for (i = 0; i < rang; i++) { var t0 = i / rang, t1 = (i + 1.12) / rang, ra = B * (1 - t0 * .93), rb = Math.max(1.5 * e, B * (1 - t1 * .93)); S.push(to(x, y0 + th * t0, z, [[ra * .97 - 3 * e, -1 * e], [ra + 1.2 * e, -3.2 * e], [ra, 1.5 * e], [rb, th * (t1 - t0)]], i % 2 ? "#CFA24E" : pa, { n: 32, mat: 1 })); }
      S.push(to(x, y0 + th * .93, z, [[r * .13, 0], [r * .16, 5 * e], [r * .1, 9 * e], [r * .13, 13 * e], [r * .02, 24 * e]], "#B5863A", { mat: 1 }), cy(x, y0 + th * .93 + 8 * e, z, r * .125, 3 * e, "#6B4523"));
      /* porte : encadrement, vantail de planches, seuil */
      var lp = r * .5, hp = h * .72, zp = z - r;
      S.push(b(x, y + 4 * e + hp / 2, zp + 1 * e, lp + 9 * e, hp + 9 * e, 9 * e, "#E9D2A4"), b(x, y + 4 * e + hp / 2 - 2 * e, zp - 2 * e, lp, hp, 6 * e, BOIS, { mat: 3 }), b(x - lp * .3, y + hp * .52, zp - 5.6 * e, 2.6 * e, 7 * e, 1.6 * e, "#2A1815"), b(x, y + 2 * e, zp - 9 * e, lp + 14 * e, 4 * e, 14 * e, "#B98A5A"));
      if (o.jarre !== false) S = S.concat(FAB.jarre({ c: [x + r * .95, y, z - r * .85], h: 26 * e }), FAB.jarre({ c: [x + r * 1.3, y, z - r * .55], h: 18 * e, coul: "#8E4A2B" }));
      return S;
    },
    jarre: function (o) {
      var h = o.h || 24, k = h / 24, c = o.c, col = o.coul || "#B5613A";
      return [to(c[0], c[1], c[2], [[5 * k, 0], [9.5 * k, 6 * k], [10.5 * k, 12 * k], [7 * k, 18.5 * k], [4.8 * k, 20.5 * k], [6.4 * k, 24 * k], [5 * k, 24 * k], [3.6 * k, 20.5 * k]], col), to(c[0], c[1], c[2], [[10.3 * k, 13.2 * k], [9.6 * k, 15 * k]], "#F0D9A8", { n: 18 })];
    },
    roue: function (o) {   /* roue de chemin de fer, à plat dans le plan (x, y), épaisseur vers +z */
      var c = o.c, r = o.r, ep = o.ep || 5, n = o.rayons || 10, S = [], F = [], i, col = o.coul || "#B3262B";
      S.push(to(c[0], c[1], c[2], [[r * .8, 0], [r, 0], [r, ep], [r * .8, ep], [r * .8, 0]], FER2, { axe: "z", n: 24 }), cy(c[0], c[1], c[2] - .8, r * .24, ep + 1.6, col, { axe: "z" }));
      for (i = 0; i < n; i++) { var a = 2 * PI * i / n, w = r * .055, dx = Math.cos(a), dy = Math.sin(a), p = function (R, s, z) { return [c[0] + dx * R - dy * w * s, c[1] + dy * R + dx * w * s, c[2] + z]; }, A = r * .15, B = r * .84, z0 = ep * .2, z1 = ep * .8;
        F.push([p(A, -1, z0), p(A, 1, z0), p(B, 1, z0), p(B, -1, z0)], [p(A, 1, z1), p(A, -1, z1), p(B, -1, z1), p(B, 1, z1)], [p(A, 1, z0), p(A, 1, z1), p(B, 1, z1), p(B, 1, z0)], [p(A, -1, z1), p(A, -1, z0), p(B, -1, z0), p(B, -1, z1)]); }
      S.push(ma(F, col)); return S;
    },
    essieu: function (o) { var c = o.c, e = o.e || 22, r = o.r; return [cy(c[0], c[1], c[2] - e, r * .13, 2 * e, FER2, { axe: "z" })].concat(FAB.roue({ c: [c[0], c[1], c[2] - e - 2.5], r: r, coul: o.coul, rayons: o.rayons }), FAB.roue({ c: [c[0], c[1], c[2] + e - 2.5], r: r, coul: o.coul, rayons: o.rayons })); },
    voie: function (o) {   /* ballast, traverses et rails, dessus du rail à y = c[1] */
      var c = o.c, l = o.l || 580, S = [ma((function () { var a = l / 2, y = c[1], z = c[2], F = [], P = [[-46, -11], [-36, -5], [36, -5], [46, -11]]; for (var i = 0; i < 3; i++) F.push([[c[0] - a, y + P[i][1], z + P[i][0]], [c[0] - a, y + P[i + 1][1], z + P[i + 1][0]], [c[0] + a, y + P[i + 1][1], z + P[i + 1][0]], [c[0] + a, y + P[i][1], z + P[i][0]]]); [-1, 1].forEach(function (s) { F.push(P.map(function (p) { return [c[0] + s * a, y + p[1], z + p[0]]; })); }); return F; })(), "#A79A88", { mat: 10 })], n = Math.round(l / 23);
      for (var i = 0; i < n; i++) S.push(b(c[0] - l / 2 + 12 + i * (l - 24) / (n - 1), c[1] - 5, c[2], 9, 4, 66, "#7B4F2C", { dessus: "#8E5E36" }));
      [-22, 22].forEach(function (z) { S.push(b(c[0], c[1] - 2.8, c[2] + z, l, 1.6, 6, "#6F7885"), b(c[0], c[1] - 1, c[2] + z, l, 3, 3, "#9AA4B2", { dessus: "#DDE3EA" })); });
      return S;
    },
    locomotive: function (o) {   /* c = [x, dessus du rail, z] ; longueur 150, avant vers -x */
      var x = o.c[0], y = o.c[1], z = o.c[2], N = o.coul || "#2F6B4F", R = "#B3262B", S = [], a = y + 41, i, s;
      S.push(b(x, y + 21, z, 142, 7, 34, R), b(x - 6, y + 26.5, z, 130, 3, 56, FER));
      /* chaudière, boîte à fumée, cerclages de laiton */
      S.push(cy(x - 52, a, z, 17, 74, N, { axe: "x", n: 28 }), cy(x - 72, a, z, 17.8, 20, FER, { axe: "x", n: 28 }));
      [-51, -28, -5, 18].forEach(function (d) { S.push(cy(x + d, a, z, 17.7, 2, LAITON, { axe: "x", n: 28 })); });
      S.push(cy(x - 74.5, a, z, 13.5, 3, FER2, { axe: "x", n: 24 }), cy(x - 76.5, a, z, 3, 2.5, LAITON, { axe: "x" }), b(x - 75.6, a, z, 1.6, 3, 24, "#6B7480"));
      S.push(b(x - 70, y + 31, z, 14, 8, 24, FER));
      /* cheminée évasée, dôme de vapeur, sablière, sifflet */
      S.push(to(x - 62, a + 15, z, [[8, 0], [5.6, 4], [5.2, 18], [9.5, 27], [9.5, 31], [6.8, 31], [5.4, 26]], FER), to(x - 62, a + 41.5, z, [[9.9, 0], [9.9, 2.6]], LAITON), to(x - 35, a + 14, z, [[9.5, 0], [8, 4], [8, 10], [6.4, 15], [2.6, 17.6], [.1, 18]], LAITON), to(x - 12, a + 14, z, [[8, 0], [7, 3], [7, 9], [4, 12.6], [.1, 13]], N), cy(x + 6, a + 15, z, 1.4, 9, LAITON), cy(x + 6, a + 23, z, 2.6, 2.4, LAITON));
      /* fanal */
      S.push(b(x - 73, a + 21, z, 9, 11, 11, FER2), cy(x - 79.5, a + 21, z, 4.6, 3, "#FFE58A", { axe: "x" }));
      /* cabine ouverte : tablier, montants, toit bombé */
      var X0 = x + 24, X1 = x + 62;
      S.push(b(x + 43, y + 39, z, 38, 24, 52, N), b(x + 43, y + 50, z, 39.5, 2, 53.5, LAITON));
      [X0 + 2, X1 - 2].forEach(function (p) { [-24, 24].forEach(function (q) { S.push(b(p, y + 63, z + q, 4, 26, 4, N)); }); });
      S.push(b(X0 + 1.5, y + 63, z, 3, 26, 46, N), b(X0 - .4, y + 65, z - 13, 1.6, 12, 11, "#BFE3F5"), b(X0 - .4, y + 65, z + 13, 1.6, 12, 11, "#BFE3F5"), b(x + 42, y + 38, z - 26.6, 22, 11, 1.2, LAITON), b(x + 42, y + 38, z - 27.2, 19, 8, 1.2, R));
      var F = [], n = 10, r0 = 46, w = 31; for (i = 0; i < n; i++) { var p = function (k, d) { var u = -w + 2 * w * k / n; return [d < 0 ? X0 - 5 : X1 + 6, y + 76 + 9 * (1 - u * u / (w * w)) + (Math.abs(d) > 1 ? -3 : 0), z + u]; }; F.push([p(i, -1), p(i + 1, -1), p(i + 1, 1), p(i, 1)], [p(i, -2), p(i, 2), p(i + 1, 2), p(i + 1, -2)], [p(i, -1), p(i, -2), p(i + 1, -2), p(i + 1, -1)], [p(i, 1), p(i + 1, 1), p(i + 1, 2), p(i, 2)]); } S.push(ma(F, FER2));
      /* roues, bielles, cylindres */
      [-34, -4, 26].forEach(function (d) { S = S.concat(FAB.essieu({ c: [x + d, y + 15, z], r: 15, rayons: 12, coul: R })); });
      S = S.concat(FAB.essieu({ c: [x - 60, y + 8.5, z], r: 8.5, rayons: 8, coul: R }), FAB.essieu({ c: [x + 54, y + 8.5, z], r: 8.5, rayons: 8, coul: R }));
      for (s = -1; s < 2; s += 2) S.push(b(x - 4, y + 10, z + s * 27.4, 66, 3.6, 2, "#C9D0D8"), cy(x - 34, y + 10, z + s * 27.4 - 2, 2.6, 4, LAITON, { axe: "z" }), cy(x - 4, y + 10, z + s * 27.4 - 2, 2.6, 4, LAITON, { axe: "z" }), cy(x + 26, y + 10, z + s * 27.4 - 2, 2.6, 4, LAITON, { axe: "z" }), cy(x - 72, y + 17, z + s * 25, 7.4, 22, N, { axe: "x" }), cy(x - 73.5, y + 17, z + s * 25, 5, 25, LAITON, { axe: "x" }), b(x - 40, y + 16, z + s * 26, 24, 2, 2, "#C9D0D8"));
      /* traverse de tampons et chasse-corps */
      S.push(b(x - 76, y + 20, z, 4, 11, 56, R)); [-17, 17].forEach(function (q) { S.push(cy(x - 85, y + 20, z + q, 2, 8, FER2, { axe: "x" }), cy(x - 87, y + 20, z + q, 5.2, 2.4, FER, { axe: "x" })); });
      S.push(ma([[[x - 78, y + 14, z - 22], [x - 78, y + 14, z + 22], [x - 90, y + 3, z]], [[x - 78, y + 14, z - 22], [x - 90, y + 3, z], [x - 78, y + 3, z - 22]], [[x - 78, y + 14, z + 22], [x - 78, y + 3, z + 22], [x - 90, y + 3, z]]], FER2));
      if (o.fumee !== false) for (i = 0; i < 26; i++) { var u = i / 25, f = hasard(i + 3), d = (f() - .5) * (4 + 22 * u); S.push(sp(x - 60 + 74 * u * u + d, a + 50 + 66 * Math.pow(u, .7) + (f() - .5) * 14 * u, z + (f() - .5) * 20 * u, (5 + 13 * u) * (.8 + f() * .4), i % 3 ? "#F2F4F7" : "#DDE3EA", { mat: 15, op: .92 - .5 * u, n: 20 })); }
      return S;
    },
    wagon: function (o) {   /* plateau à ridelles ; charge : "sacs", "bois" ou rien */
      var x = o.c[0], y = o.c[1], z = o.c[2], l = o.l || 100, S = [], g = hasard(Math.abs(Math.round(x)) + 3), col = o.coul || "#A96A35", H = 24, i;
      S.push(b(x, y + 17, z, l, 5, 40, FER), b(x, y + 21, z, l + 2, 3, 56, BOIS2, { mat: 3 }));
      [-27, 27].forEach(function (q) { S.push(b(x, y + 22 + H / 2, z + q, l, H, 3, col, { mat: 2 })); for (i = 0; i < 4; i++) S.push(b(x - l / 2 + 4 + i * (l - 8) / 3, y + 20 + H / 2, z + q * 1.075, 4, H + 4, 2, FER2)); });
      [-1, 1].forEach(function (s) { S.push(b(x + s * (l / 2 - 1.5), y + 22 + H / 2, z, 3, H, 54, col, { mat: 2 }), b(x + s * (l / 2 + 5), y + 17, z, 10, 3, 4, FER2)); [-17, 17].forEach(function (q) { S.push(cy(x + s * (l / 2 + 3) - 3, y + 18, z + q, 3.6, 6, FER2, { axe: "x" })); }); });
      [-.3, .3].forEach(function (k) { S = S.concat(FAB.essieu({ c: [x + k * l, y + 10, z], r: 10, rayons: 8, coul: "#5B636E" })); });
      if (o.charge === "sacs") [[-.32, -13, 0], [0, -13, 0], [.32, -13, 0], [-.32, 13, 0], [0, 13, 0], [.32, 13, 0], [-.17, -8, 1], [.17, -8, 1], [-.17, 12, 1], [.17, 12, 1], [0, 1, 2]].forEach(function (s) { S = S.concat(FAB.sac({ c: [x + s[0] * l + g() * 3, y + 37 + s[2] * 13, z + s[1]], couche: true })); });
      if (o.charge === "bois") [[-17, 0], [0, 0], [17, 0], [-8.5, 1], [8.5, 1]].forEach(function (s) { S.push(cy(x - l * .56, y + 34 + s[1] * 15, z + s[0], 8.4, l * 1.12, "#8A5A34", { axe: "x", mat: 4, dessus: "#E2B77C" })); });
      return S;
    },
    sac: function (o) {   /* sac de jute, debout ou couché */
      var c = o.c, k = o.t || 1, col = o.coul || "#D9B981";
      if (o.couche) return [sp(c[0], c[1], c[2], [16.5 * k, 8.6 * k, 11.5 * k], col, { mat: 11 }), to(c[0] + 14.5 * k, c[1] + .5, c[2], [[4 * k, 0], [2 * k, 3 * k], [4.4 * k, 7 * k], [3 * k, 7 * k]], "#C6A369", { axe: "x", n: 10 }), cy(c[0] + 16.6 * k, c[1] + .5, c[2], 2.6 * k, 1.8 * k, "#8E4A2B", { axe: "x" })];
      return [to(c[0], c[1], c[2], [[9 * k, 0], [12.5 * k, 4 * k], [13 * k, 14 * k], [10.5 * k, 23 * k], [3.4 * k, 28 * k], [6 * k, 33 * k], [4 * k, 33 * k]], col, { mat: 11 }), cy(c[0], c[1] + 27 * k, c[2], 4 * k, 2.2 * k, "#8E4A2B")];
    },
    maison: function (o) {   /* c = centre au sol ; l, p, h ; toit à deux pentes en tôle ; croix : rouge au fronton */
      var x = o.c[0], y = o.c[1], z = o.c[2], l = o.l || 190, p = o.p || 100, h = o.h || 58, mur = o.mur || "#F6EAD2", T = o.toit || "#C9423A", S = [], zf = z - p / 2, i, nv = o.fenetres || 2, q = Math.min(1, h / 36, l / (nv > 2 ? 160 : 90)), d = 13 * q, ht = o.ht || h * .62;
      S.push(b(x, y + 3, z, l + 10 * q, 6, p + 10 * q, "#B9AE9E", { mat: 10 }), b(x, y + 6 + h / 2, z, l, h, p, mur), b(x, y + 6 + 5 * q, z, l + 1, 10 * q, p + 1, o.bas || "#5B8DB8"));
      /* pignons et toit */
      [-1, 1].forEach(function (s) { S.push(ma([[[x + s * l / 2, y + 6 + h, z - p / 2], [x + s * l / 2, y + 6 + h, z + p / 2], [x + s * l / 2, y + 6 + h + ht, z]]], mur)); });
      var Y = y + 6 + h, k = (p / 2 + d) / (p / 2), X = l / 2 + d, e = 3.4 * q, f = Y + ht, bas = f - ht * k;
      [-1, 1].forEach(function (s) { var u = z + s * (p / 2 + d), A = [x - X, f, z], B = [x + X, f, z], C = [x + X, bas, u], D = [x - X, bas, u], m = function (q) { return [q[0], q[1] + e, q[2]]; }; S.push(ma([[m(A), m(B), m(C), m(D)], [A, B, C, D], [m(D), m(C), C, D], [m(A), m(D), D, A], [m(B), B, C, m(C)]], T, { mat: 9 })); });
      S.push(b(x, f + e, z, 2 * X, 3 * q, 7 * q, "#8F2B26"));
      /* porte et fenêtres */
      S.push(b(x, y + 6 + h * .37, zf - .5 * q, 30 * q, h * .74, 3 * q, "#FFFFFF"), b(x, y + 5.5 + h * .35, zf - 1.8 * q, 24 * q, h * .69, 3 * q, o.porte || "#1E499B", { mat: 3 }), sp(x + 8 * q, y + 6 + h * .33, zf - 4 * q, 1.7 * q, LAITON), b(x, y + 2, zf - 13 * q, 44 * q, 4, 16 * q, "#CFC5B5"));
      for (i = 0; i < nv; i++) { var u = (i < nv / 2 ? -1 : 1) * (l * (nv > 2 ? .18 + .2 * (i % (nv / 2)) : .3)); S.push(b(x + u, y + 6 + h * .56, zf - .5 * q, 32 * q, 27 * q, 3 * q, "#FFFFFF"), b(x + u, y + 6 + h * .56, zf - 1.6 * q, 27 * q, 22 * q, 3 * q, "#8CCBEA"), b(x + u, y + 6 + h * .56, zf - 2.6 * q, 2 * q, 22 * q, 3 * q, "#FFFFFF"), b(x + u, y + 6 + h * .56, zf - 2.6 * q, 27 * q, 2 * q, 3 * q, "#FFFFFF"), b(x + u, y + 6 + h * .56 - 15 * q, zf - 3 * q, 36 * q, 3 * q, 6 * q, "#CFC5B5")); }
      if (o.croix) { var ye = Y - 1, zc = zf - 15.5; S.push(b(x, ye + 13, zc, 34, 30, 3, "#FFFFFF"), b(x, ye + 13, zc - 1.6, 21, 7, 2, "#D32F2F"), b(x, ye + 13, zc - 1.6, 7, 21, 2, "#D32F2F")); }
      return S;
    },
    pirogue: function (o) {   /* pirogue taillée dans un tronc ; c = milieu, sur l'eau ; voile et pagayeur en option */
      var x = o.c[0], y = o.c[1], z = o.c[2], l = o.l || 200, n = 14, w = o.w || 17, F = [], G = [], S = [], i, C = o.coul || "#8E5629";
      function sec(i, k) { var t = 2 * i / n - 1, e = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(t), 2.6))), lev = 17 * Math.pow(Math.abs(t), 3.2), W2 = Math.max(1.2, w * e) * k, h0 = y - 5 + lev * .8 + (k < 1 ? 5 : 0), h1 = y + 9 + lev; return [[-1, h1], [-.82, (h0 + h1) / 2 - 1], [-.36, h0], [.36, h0], [.82, (h0 + h1) / 2 - 1], [1, h1]].map(function (q) { return [x + t * l / 2, q[1], z + q[0] * W2]; }); }
      for (i = 0; i < n; i++) { var A = sec(i, 1), B = sec(i + 1, 1), a = sec(i, .82), d = sec(i + 1, .82); for (var k = 0; k < 5; k++) { F.push([A[k], A[k + 1], B[k + 1], B[k]]); G.push([a[k], d[k], d[k + 1], a[k + 1]]); } [0, 5].forEach(function (k) { F.push([A[k], a[k], d[k], B[k]]); }); }
      S.push(ma(F, C, { mat: 2 }), ma(G, "#6B3F1D", { mat: 2 }));
      [-.28, .3].forEach(function (t) { S.push(b(x + t * l, y + 7, z, 9, 2.4, w * 1.75, "#C08A4E")); });
      if (o.voile) { var m = x - l * .06; S.push(cy(m, y, z, 1.8, 92, BOIS2), tuyau([[m, y + 84, z], [m + 62, y + 20, z]], 1.2, BOIS2, { n: 5 })); var V = []; for (i = 0; i < 6; i++) { var t0 = i / 6, t1 = (i + 1) / 6, P = function (t, v) { var L = 58 * t * v; return [m + 2 + L, y + 82 - 62 * t, z + 9 * Math.sin(PI * v) * Math.sin(PI * Math.min(1, t * 1.05))]; }; for (k = 0; k < 4; k++) V.push([P(t0, k / 4), P(t0, (k + 1) / 4), P(t1, (k + 1) / 4), P(t1, k / 4)]); } S.push(ma(V, "#FFF6E2")); }
      if (o.pagayeur) S = S.concat(FAB.personne({ c: [x + l * .3, y + 3, z], t: .82 * Math.min(1, l / 200), habit: "#E08A2E", bas: "#24477F", assis: true, bras: "pagaie" }));
      return S;
    },
    personne: function (o) {   /* t = taille (1 : 78 de haut) ; robe, jupe, coiffe ("foulard"), chignon, assis, buste, bras : "bas", "salut", "tend", "pagaie", "tete" ; angle en degrés */
      var x = o.c[0], y = o.c[1], z = o.c[2], t = o.t || 1, pe = o.peau || PEAU, H = o.habit || "#3D85D6", B = o.bas || "#2C3E66", S = [], as = o.assis ? -17 : 0, cl = ton(pe, 1.14), fo = ton(pe, .74), chv = "#1D1512", a = function (q) { return [x + q[0] * t, y + q[1] * t, z + q[2] * t]; };
      function sph(X, Y, Z, r, c, q) { var p = a([X, Y, Z]); S.push(sp(p[0], p[1], p[2], (Array.isArray(r) ? r : [r, r, r]).map(function (v) { return v * t; }), c, q || { n: Math.max.apply(null, [].concat(r)) > 3 ? 26 : 12 })); }
      function tub(P, R, c, q) { var L = FIN < 1 ? function (v) { return v; } : lisse, w = Object.assign({}, q); w.n = Math.max(6, Math.round((w.n || 14) * FIN)); S.push(tuyau(L(P).map(a), L(R.map(function (r) { return [r * t]; })).map(function (r) { return r[0]; }), c, w)); }
      /* étoffe ou corps : anneaux [hauteur, demi-largeur, demi-profondeur, avance, plis] reliés en surface lisse */
      function gaine(A, c, np) {
        var n = Math.round((np ? 40 : 24) * (np ? Math.max(FIN, .7) : FIN)), F = [], L = (FIN < 1 ? A : lisse(A)).map(function (r) { var T = []; for (var k = 0; k < n; k++) { var u = 2 * PI * k / n, m = 1 + (r[4] || 0) * Math.cos((np || 1) * u + .6); T.push(a([r[1] * m * Math.cos(u), r[0] + as, (r[3] || 0) + r[2] * m * Math.sin(u)])); } return T; });
        for (var i = 0; i < L.length - 1; i++) for (var k = 0; k < n; k++) { var j = (k + 1) % n; F.push([L[i][k], L[i + 1][k], L[i + 1][j], L[i][j]]); }
        F.push(L[0], L[L.length - 1].slice().reverse()); S.push(ma(F, c));
      }
      /* jambes et chaussures : appui sur une jambe, l'autre un peu en avant */
      if (o.buste) { } else if (o.robe) [-3.6, 3.8].forEach(function (X, i) { sph(X, 1.6, -3.4 - i, [2.2, 1.6, 4.2], fo); });
      else if (o.assis) [-4, 4].forEach(function (X) { tub([[X * .9, 36 + as, 0], [X, 35 + as, -8], [X, 34 + as, -16], [X, 26 + as, -18], [X, 17 + as, -17]], [4.4, 4.2, 3.7, 2.9, 2.2], B); });
      else [[-1, 0], [1, -2.2]].forEach(function (q) { var s = q[0], v = q[1], j = o.jupe ? pe : B, k = o.jupe ? .8 : 1; tub([[s * 3.2, 37, 0], [s * 3.7, 29, -.6 + v * .3], [s * 4, 20, -.8 + v * .7], [s * 4.2, 11, v * .9 + .3], [s * 4.3, 3, v + .4]], [4.2, 3.9 * k, 3.1 * k, 2.8 * k, 2.4 * k], j); sph(s * 4.6, 1.9, v - 1.6, [2.3, 1.9, 4.9], "#2A2320"); sph(s * 4.6, .7, v - 1.6, [2.45, .8, 5.1], "#E9E4DA"); });
      if (o.robe) gaine([[3, 11.6, 9.4, 0, .06], [12, 10.4, 8.2, 0, .055], [24, 8.8, 6.8, .2, .04], [34, 7.9, 6, .4, .02], [41, 7, 5.2, .2, 0], [48, 7.4, 5.4, -.4, 0], [54, 7.9, 4.8, 0, 0], [58, 6.6, 3.7, .4, 0], [60.4, 3.2, 2.9, .5, 0]], H, 9);
      else gaine([[35.4, 8.3, 5.6, .2, .012], [39, 7.8, 5.3, .2, .008], [43, 6.7, 4.7, 0, 0], [49, 7.6, 5.2, -.2, 0], [54, 8.3, 4.9, 0, 0], [58, 7, 3.8, .4, 0], [60.6, 3.2, 2.9, .5, 0]], H, 7);
      if (o.robe) gaine([[3, 11.8, 9.6, 0, .06], [5.6, 11.6, 9.4, 0, .06]], o.lisere || "#F2B233", 9);
      if (!o.robe && !o.jupe && !o.buste) gaine([[31.6, 3, 3, .2, 0], [33, 6.6, 4.6, .2, 0], [36, 7.2, 5, .2, 0], [38, 7.1, 4.9, .2, 0]], B);
      if (o.jupe) gaine([[20, 9.4, 7.8, 0, .05], [28, 8.9, 7, 0, .03], [36, 8.3, 5.9, .2, 0], [40, 7.9, 5.5, .2, 0]], B, 9);
      gaine([[59.2, 3.5, 3.3, .5, 0], [61, 3, 2.9, .5, 0]], o.robe ? o.lisere || "#F2B233" : ton(H, 1.18));   /* col */
      tub([[0, 57 + as, .6], [0, 61 + as, .5], [0, 65 + as, .2]], [2.9, 2.4, 2.5], pe);
      /* tête : crâne, mâchoire, joues ; traits fins */
      var y0 = 70 + as; gaine([[-7, .7, .8, -1.6], [-6.3, 2.3, 2.5, -1.3], [-4.5, 3.7, 4.1, -.8], [-2, 4.7, 5.05, -.3], [.8, 5.2, 5.6, .15], [3.5, 4.9, 5.3, .5], [5.6, 3.2, 3.6, .6], [6.5, .7, .8, .6]].map(function (q) { return [q[0] + 70, q[1], q[2], q[3], 0]; }), pe);
      [-1, 1].forEach(function (s) {
        sph(s * 5.2, y0 - .3, .6, [.8, 1.6, 1.1], fo); sph(s * 2, y0 + .3, -4.62, [1.1, .66, .72], "#F3ECE4"); sph(s * 1.95, y0 + .3, -5.12, [.58, .6, .32], "#1B100C"); tub([[s * .95, y0 + .5, -5.05], [s * 2, y0 + 1.05, -5.12], [s * 3.1, y0 + .45, -4.55]], [.2, .26, .16], "#2A1610", { n: 6 });
        tub([[s * .95, y0 + 1.9, -5.4], [s * 2, y0 + 2.4, -5.15], [s * 3.15, y0 + 1.95, -4.6]], [.24, .3, .14], chv, { n: 6 });
      });
      tub([[0, y0 + 1.2, -5.3], [0, y0 - .4, -5.9], [0, y0 - 1.2, -6.1]], [.45, .62, .85], cl, { n: 10 }); sph(-.75, y0 - 1.35, -5.6, [.6, .5, .6], pe); sph(.75, y0 - 1.35, -5.6, [.6, .5, .6], pe);
      tub([[-1.75, y0 - 2.95, -4.75], [-.6, y0 - 3.3, -5.2], [.6, y0 - 3.3, -5.2], [1.75, y0 - 2.95, -4.75]], [.18, .5, .5, .18], "#8C3B34", { n: 8 });
      if (o.coiffe === "foulard") { var f = o.foulard || "#F2B233"; sph(0, y0 + 3.9, 1.3, [5.9, 4.4, 6.2], f); tub([[-5.2, y0 + 2.6, 1], [-3.4, y0 + 3.3, -3.9], [0, y0 + 3.6, -5.2], [3.4, y0 + 3.3, -3.9], [5.2, y0 + 2.6, 1]], [.9, 1.1, 1.2, 1.1, .9], ton(f, .86), { n: 8 }); sph(-2.2, y0 + 8.3, .4, [3, 1.9, 1.6], f); sph(2.4, y0 + 8.6, .6, [3, 2.1, 1.6], ton(f, .92)); sph(0, y0 + 7.7, 0, [1.3, 1.3, 1.3], ton(f, .8)); }
      else if (o.coiffe === "toque" || o.coiffe === "casque") {   /* toque de chef, casque colonial */
        var cs = o.coiffe === "casque", ct = o.foulard || (cs ? "#F0E8D2" : "#241A18"), q0 = a([0, y0 + 2.2, 1]), pc = function (L) { return L.map(function (u) { return [u[0] * t, u[1] * t]; }); };
        sph(0, y0 + 1.6, 1.5, [5.7, 4.2, 5.6], o.vieux ? "#CFC9C0" : chv);
        S.push(to(q0[0], q0[1], q0[2], pc(cs ? [[9.6, 0], [9.8, .5], [6.4, 1.5], [6.1, 3.6], [4.4, 6], [1.4, 7.2], [0, 7.4]] : [[5.9, 0], [6.3, .3], [6.5, 6.6], [6, 7.2], [0, 7.4]]), ct, { n: 26 }));
        if (!cs) S.push(to(q0[0], q0[1], q0[2], pc([[6.35, 1], [6.6, 1.2], [6.6, 2.2], [6.4, 2.4]]), "#E0B04A", { n: 26 }));
      }
      else { sph(0, y0 + 2.5, 1.3, [5.75, 5.1, 5.7], chv); if (o.chignon || o.robe) { sph(0, y0 + 7.8, 2.4, [2.9, 2.6, 2.9], chv); } }
      if ((o.chignon || o.robe) && !/toque|casque/.test(o.coiffe || "")) [-1, 1].forEach(function (s) { sph(s * 5.5, y0 - 2.3, .3, .55, "#E9B12F"); });
      /* bras souples, manche courte, main avec pouce */
      var Q = o.bras || "bas", E = 56 + as;
      [-1, 1].forEach(function (s) {
        var P = Q === "salut" && s > 0 ? [[7.3, E, .3], [11, E - 4.5, -.8], [14, E - 6, -2.4], [15, E + 1, -4], [14.4, E + 8, -4.8]] : Q === "tend" && s > 0 ? [[7.3, E, .3], [9.2, E - 6, -1], [9.6, E - 10.5, -4], [8.8, E - 9.6, -10], [7.8, E - 8, -15]] : Q === "tete" ? [[s * 7.3, E, .3], [s * 11.4, E + 2, -2.6], [s * 12.2, E + 9, -2.4], [s * 8.4, E + 16, .8], [s * 4.4, E + 19.5, 3]] : Q === "pagaie" ? [[s * 7.3, E, .3], [s * 9.6, E - 5, -3], [s * 10, E - 8, -7], [s * 9.6, E - 6 + s * 3, -10], [10, E - 4 + s * 6, -13]] : [[s * 7.3, E, .3], [s * 9.4, E - 6, .6], [s * 10.1, E - 12, .6], [s * 9.9, E - 18, -1.2], [s * 9.2, E - 23 + (s > 0 ? 1.4 : 0), -3.4]];
        tub(P.slice(1), [2.5, 2.1, 1.9, 1.35], pe); var q = P[4], r = P[3], d = [q[0] - r[0], q[1] - r[1], q[2] - r[2]], l = Math.hypot(d[0], d[1], d[2]); d = d.map(function (v) { return v / l; });
        tub([q, [q[0] + d[0] * 2.2, q[1] + d[1] * 2.2, q[2] + d[2] * 2.2], [q[0] + d[0] * 4.6, q[1] + d[1] * 4.6, q[2] + d[2] * 4.6 - .4]], [1.4, 1.75, .8], pe, { n: 10 }); tub([[q[0] + d[0], q[1] + d[1], q[2] + d[2]], [q[0] + d[0] * 2.4 - s * 1.1, q[1] + d[1] * 2.4, q[2] + d[2] * 2.4 - 1.3]], [.75, .5], pe, { n: 8 });
        var m = lisse(P); tub([[s * 5.2, E - .4, .3], [s * 7, E - 1.6, .3], m[2], m[3], [(m[3][0] + m[4][0]) / 2, (m[3][1] + m[4][1]) / 2, (m[3][2] + m[4][2]) / 2]], [2.6, 3.3, 3.3, 3.2, 3.3], H, { n: 18 });
      });
      if (Q === "pagaie") { tub([[10, E + 14, -14], [10, E - 34, -14]], [.9, .9], BOIS2, { n: 8 }); sph(10, E - 40, -14, [1, 9, 3.6], BOIS); }
      return o.angle ? tourne(S, x, z, o.angle) : S;
    },
    /* nuage : des bouffées de vapeur qui se fondent ; c = centre, l = largeur */
    nuage: function (o) {
      var c = o.c, l = o.l || 120, g = hasard(o.g || 7), S = [], i; for (i = 0; i < 30; i++) { var u = (i + .5) / 30 * 2 - 1, k = Math.sqrt(1 - u * u * .86), r = l * (.09 + .10 * k) * (.8 + g() * .4); S.push(sp(c[0] + u * l * .42, c[1] + (g() - .3) * l * .17 * k, c[2] + (g() - .5) * l * .26 * k, [r * 1.25, r * .86, r], "#" + rvb(o.coul || "#E9EEF5").map(function (v) { return Math.round(Math.min(250, v * (.86 + .34 * (i % 5) / 4))).toString(16).padStart(2, "0"); }).join(""), { mat: 15, op: .96, n: 24 })); }
      return S;
    },
    /* fil tendu de c (bas) à c + v ; ec = déplacement du haut, le bas reste en place */
    fil: function (o) {
      var c = o.c, v = o.v, e = o.ec || [0, 0, 0], F = tuyau([c, [c[0] + v[0] / 2, c[1] + v[1] / 2, c[2] + v[2] / 2], [c[0] + v[0], c[1] + v[1], c[2] + v[2]]], o.r || .8, o.coul || "#D8D2C4", { n: 8 });
      F.ecp = function (p) { var t = (p[1] - c[1]) / v[1]; return [e[0] * t, e[1] * t, e[2] * t]; }; return [F];
    },
    arbre: function (o) {
      var c = o.c, h = o.h || 100, e = h / 100, g = hasard(o.g || Math.round(Math.abs(c[0] + 2 * c[2])) + 5), V = o.coul ? [o.coul, o.coul, o.coul] : ["#4F8C3C", "#649F45", "#417A34"], S = [tuyau([[c[0], c[1], c[2]], [c[0] + e, c[1] + 26 * e, c[2]], [c[0], c[1] + 56 * e, c[2]]], [8 * e, 5 * e, 4.4 * e], "#8A5A34", { mat: 4 })];
      S.push(tuyau([[c[0], c[1] + 36 * e, c[2]], [c[0] + 20 * e, c[1] + 60 * e, c[2] - 3 * e]], [3.4 * e, 2 * e], "#8A5A34", { mat: 4 }), tuyau([[c[0], c[1] + 40 * e, c[2]], [c[0] - 18 * e, c[1] + 62 * e, c[2] + 4 * e]], [3.2 * e, 2 * e], "#8A5A34", { mat: 4 }));
      /* houppier : bouquets inégaux, plus sombres dessous */
      [[0, 84, 0, 19], [-20, 72, 5, 16], [21, 73, -3, 17], [3, 70, -18, 16], [-3, 71, 18, 16], [-12, 92, -7, 14], [14, 92, 6, 14], [-31, 64, -5, 11], [32, 64, 6, 11], [-14, 63, -15, 12], [16, 62, 14, 12], [1, 102, 1, 11]].forEach(function (q, i) { S.push(sp(c[0] + q[0] * e + g() * 4 * e, c[1] + q[1] * e, c[2] + q[2] * e, [q[3] * e, q[3] * .8 * e, q[3] * e], V[i % 3], { mat: 14, feu: true })); });
      return S;
    },
    rocher: function (o) {
      var c = o.c, r = o.r || 16, g = hasard(o.g || Math.round(Math.abs(c[0] * 3 + c[1] + c[2])) + 7), P = [], i, j, F = [], n = 7, m = 4;
      for (i = 0; i <= m; i++) { P.push([]); var t = PI * i / m; for (j = 0; j < n; j++) { var u = 2 * PI * j / n + i * .4, k = i % m ? .82 + g() * .32 : 1; P[i].push([c[0] + r * k * Math.sin(t) * Math.cos(u) * 1.15, c[1] + r * .8 * Math.cos(t) * k, c[2] + r * k * Math.sin(t) * Math.sin(u)]); } }
      for (i = 0; i < m; i++) for (j = 0; j < n; j++) { var q = (j + 1) % n; if (i < m - 1) F.push([P[i][j], P[i + 1][q], P[i + 1][j]]); if (i) F.push([P[i][j], P[i][q], P[i + 1][q]]); }
      return [ma(F, o.coul || "#8C8A88")];
    },
    soleil: function (o) {
      var c = o.c, r = o.r || 28, S = [sp(c[0], c[1], c[2], r, "#FFCB3D", { eclat: true })], F = []; for (var i = 0; i < 12; i++) { var a = PI * i / 6, w = .13, R1 = r * 1.18, R2 = r * (i % 2 ? 1.5 : 1.72); F.push([[c[0] + R1 * Math.cos(a - w), c[1] + R1 * Math.sin(a - w), c[2]], [c[0] + R1 * Math.cos(a + w), c[1] + R1 * Math.sin(a + w), c[2]], [c[0] + R2 * Math.cos(a), c[1] + R2 * Math.sin(a), c[2]]]); }
      S.push(ma(F, "#FFB01F", { eclat: true })); return S;
    }
  };

  /* Les planches plus anciennes dessinent une case par un cylindre et un cône, un arbre par un tronc et une boule,
     un bonhomme par un cylindre et une tête : on reconnaît ces paires et on pose l'objet détaillé, à la même taille. */
  var VILLAGE = /\bcases?\b|village|hutte|chaume|paille|concession|quartier|campement|chefferie/i;
  var EAU = /\b(eaux?|mer|rivières?|lacs?|fleuves?|océan|plage|côte|littoral|étang|port|sea|river|lake|ocean|beach)\b/i;
  function rvb(c) { c = String(c || "").replace("#", ""); var n = parseInt(c.length === 3 ? c.replace(/./g, "$&$&") : c, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  /* ancienne silhouette « boule sur cube » : la tête et le buste deviennent une vraie personne, debout sur le socle */
  function buste(o, q, sol, i, as) {
    var t = o.f === "sphere" ? o : q, b = t === o ? q : o; if (!b || !t || t.f !== "sphere" || b.f !== "boite" || typeof t.r !== "number" || t.r < 5 || t.r > 24 || b.op < 1 || String(t.ec || "") !== String(b.ec || "")) return null;
    var c = rvb(t.coul); if (!(c[0] > c[1] * 1.15 && c[1] > c[2] && c[0] < 190) || Math.abs(t.c[0] - b.c[0]) > 2 || Math.abs(t.c[2] - b.c[2]) > 6) return null;
    var h = b.c[1] + b.d[1] / 2, g = t.c[1] - t.r; if (Math.abs(g - h) > t.r * 1.1 || b.d[0] < t.r * 1.3 || b.d[0] > t.r * 4.5 || b.d[1] < t.r || b.d[1] > t.r * 6) return null;
    var H = t.c[1] + t.r - sol, e = H / (as ? 61 : 78), k = t.r / 5.6 / e; if (e < .35 || k > 2.4 || k < .6) { sol = b.c[1] - b.d[1] / 2; if (k < .6 || sol < 0) return null; e = t.r / 5.6; sol = t.c[1] + t.r - 78 * e; return null; }
    return { f: "personne", c: [t.c[0], sol, t.c[2]], t: e, habit: b.coul, peau: ["#8A5534", "#7A4A2E", "#9A6240"][i % 3], assis: as, bras: as ? "tend" : "bas", jupe: !as && i % 4 === 1, chignon: i % 4 === 1, bas: "#2C3E66", ec: t.ec };
  }
  var ARBRE = /arbre|feuillage|forêt|savane|bosquet|buisson/i;
  function reconnaitre(o, q, alt, i) {
    if (!q || !o.c || !q.c || o.f !== "cylindre" || o.axe || q.axe || o.op < 1 || q.op < 1 || String(o.ec || "") !== String(q.ec || "") || Math.abs(o.c[0] - q.c[0]) > 2 || Math.abs(o.c[2] - q.c[2]) > 2) return null;
    var haut = o.c[1] + o.h, a = rvb(o.coul), b = rvb(q.coul), brun = function (v) { return v[0] > v[1] && v[1] >= v[2] && v[0] < 215; };
    if (q.f === "cone" && !q.r2 && o.r2 == null && VILLAGE.test(alt) && o.r >= 9 && o.h / o.r > .5 && o.h / o.r < 2.4 && Math.abs(q.c[1] - haut) < 4 && q.r > o.r * 1.04 && q.r < o.r * 1.7) return { f: "case", c: o.c, r: o.r, h: o.h, ht: q.h * 1.05, mur: o.coul, toit: q.coul, jarre: false, ec: o.ec };
    if (q.f !== "sphere" || typeof q.r !== "number") return null;
    var H = q.c[1] + q.r - o.c[1];
    if (brun(a) && b[1] > b[0] * (ARBRE.test(alt) ? 1.02 : 1.15) && b[1] > b[2] && o.r < q.r * .5 && q.r / H > .2 && q.r / H < .46 && q.c[1] > haut - q.r) return { f: "arbre", c: o.c, h: H, coul: q.coul, g: i + 1, ec: o.ec };
    if (o.r2 && o.r2 < o.r && brun(b) && b[0] < 175 && o.h / o.r > 2.4 && o.h / o.r < 5.5 && q.r / o.r > .6 && q.r / o.r < 1.15 && q.c[1] - haut > 0 && q.c[1] - haut < q.r * 1.4) return { f: "personne", c: o.c, t: H / 78, habit: o.coul, peau: ["#8A5534", "#7A4A2E", "#9A6240"][i % 3], robe: i % 2 === 0, coiffe: i % 4 === 0 ? "foulard" : "", bas: "#2B3A5E", ec: o.ec };
    return null;
  }
  /* une foule n'a pas besoin du détail d'un personnage seul */
  var FIN = 1;
  function etendre(L, alt) {
    FIN = 1; var R = passe(L, alt), n = 0; R.forEach(function (o) { if (o.faces) n += o.faces.length; });
    if (n > 26000) { FIN = .5; R = passe(L, alt); FIN = 1; } return R;
  }
  function passe(L, alt) {
    var B = L.filter(function (o) { return o.f === "boite" && o.d; }), S0 = L[0] && L[0].f === "boite" && L[0].d[1] <= 16 ? L[0] : null, u = 0, w = 0;
    /* quelques planches ont été écrites avec la base des boîtes au lieu de leur centre : pieds de table et sièges s'y détachaient */
    if (S0) B.slice(1).forEach(function (o, k) { if (Math.abs(o.c[1] - o.d[1] / 2 - S0.c[1] - S0.d[1] / 2) < 1.5) u++; else if (o.d[1] >= 10 && B.slice(0, k + 1).some(function (q) { return (q === S0 || Math.abs(q.c[0] - o.c[0]) * 2 < q.d[0] && Math.abs(q.c[2] - o.c[2]) * 2 < q.d[2]) && Math.abs(o.c[1] - q.c[1] - q.d[1]) < 2.5; })) w++; });
    if (S0 && !u && w > 1) /*BASE*/ L = L.map(function (o) { return o.f === "boite" ? Object.assign({}, o, { c: [o.c[0], o.c[1] + o.d[1] / 2, o.c[2]] }) : o; });
    var sol = S0 ? L[0].c[1] + L[0].d[1] / 2 : 0;
    var R = []; for (var i = 0; i < L.length; i++) {
      var o = L[i], v = reconnaitre(o, L[i + 1], alt || "", i) || (S0 && buste(o, L[i + 1], sol, i, /passager|assis/i.test(alt || ""))), n = 0; if (v) { o = v; i++; }
      /* case dont le toit est fait de triangles réunis au même sommet */
      else if (o.f === "cylindre" && !o.axe && o.r2 == null && VILLAGE.test(alt || "")) {
        var s = L[i + 1] && L[i + 1].pts && L[i + 1].pts[1], cle = String(s); if (s && Math.abs(s[0] - o.c[0]) < 1 && Math.abs(s[2] - o.c[2]) < 1) while (L[i + 1 + n] && L[i + 1 + n].pts && String(L[i + 1 + n].pts[1]) === cle) n++;
        if (n > 7) { o = { f: "case", c: o.c, r: o.r, h: o.h, ht: (s[1] - o.c[1] - o.h) * 1.05, mur: o.coul, toit: L[i + 1].coul, jarre: false }; i += n; }
      }
      if (!FAB[o.f]) {
        /* matière évidente : socle d'herbe, plan d'eau, toit de chaume */
        if (!o.mat && o.f === "boite" && o.d[1] <= 16 && o.d[0] > 200 && o.d[2] > 30) { var t = rvb(o.dessus || o.coul), herbe = t[1] > t[0] * 1.03 && t[1] > t[2] * 1.25, eau = t[2] > t[0] * 1.35 && t[2] > 120 && EAU.test(alt || ""), bois = t[0] > t[1] * 1.18 && t[1] > t[2] * 1.18 && t[0] < 215 && t[0] - t[1] < 75 && !/sol\b|terre|sable|village|piste|route|champ|parcelle|pépinière|marché/i.test(alt || ""); if (herbe || eau || bois) o = Object.assign({}, o, { mat: herbe ? 6 : eau ? 5 : 19 }); }
        else if (!o.mat && o.op == null && o.f === "sphere" && o.r >= 12 && ARBRE.test(alt || "")) { t = rvb(o.coul); if (t[1] > t[0] * 1.02 && t[1] > t[2] * 1.15) o = Object.assign({}, o, { mat: 14, feu: true }); }
        else if (!o.mat && o.op == null && o.f === "boite") { t = rvb(o.dessus || o.coul); if (t[0] > t[1] * 1.18 && t[1] > t[2] * 1.18 && t[0] < 215 && t[1] - t[2] < 90 && t[0] - t[1] < 75) o = Object.assign({}, o, { mat: o.d[1] > o.d[0] && o.d[1] > o.d[2] || o.d[2] > o.d[0] * 1.6 ? 20 : 19 }); }
        else if (!o.mat && o.f === "cone" && !o.r2 && VILLAGE.test(alt || "")) { t = rvb(o.coul); if (t[0] > t[1] && t[1] > t[2]) o = Object.assign({}, o, { mat: 1 }); }
        else if (!o.mat && o.op == null && (o.f === "cylindre" || o.f === "cone")) { t = rvb(o.coul); var x = Math.max(t[0], t[1], t[2]), y = Math.min(t[0], t[1], t[2]); if (x - y < 26 && x > 150 && x < 226) o = Object.assign({}, o, { mat: 16 }); else if (x - y < 22 && x < 60) o = Object.assign({}, o, { mat: 18 }); }
        R.push(o); continue;
      }
      var P = FAB[o.f](o); if (o.tourne) P = tourne(P, o.c[0], o.c[2], o.tourne);
      P.forEach(function (p) { if (o.ec) p.ec = o.ec; R.push(p); });
    } return R;
  }
  W.VRT = W.VRT || {}; W.VRT.objets3d = { etendre: etendre, fab: FAB, noms: Object.keys(FAB),
    ajouter: function (L) { for (var k in L) FAB[k] = L[k]; W.VRT.objets3d.noms = Object.keys(FAB); },
    outils: { lisse: lisse, tuyau: tuyau, maille: ma, tourne: tourne, incline: incline, deplace: deplace } };
})(window);
