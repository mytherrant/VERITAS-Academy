/* ═══════════════════════════════════════════════════════════════════════════
   VÉRITAS — Paysages, climat et environnement pour les planches 3D 26/12/2026
   ───────────────────────────────────────────────────────────────────────────
   Objets nommés, comme dans planche3d-modeles.js : { f:"volcan", c:[x,y,z] }.
   c = centre de la base ; la face visible regarde −z ; le nord des cartes est au fond (+z).
   Contour, fleuves et continents : Natural Earth (domaine public), contour simplifié à 5 km.
   ═══════════════════════════════════════════════════════════════════════════ */
(function (W) {
  "use strict";
  var O = W.VRT && W.VRT.objets3d; if (!O || !O.ajouter) return;
  var PI = Math.PI, H = O.outils, ma = H.maille, METAL = 16, VERNI = 17, GOMME = 18, BOIS = 19, ECLAT = 13, VAPEUR = 15, TERRE = 8;
  function a(o, q) { return Object.assign(o, q); }
  function bo(x, y, z, l, h, p, c, q) { return a({ f: "boite", c: [x, y, z], d: [l, h, p], coul: c, div: false }, q); }
  function cy(x, y, z, r, h, c, q) { return a({ f: "cylindre", c: [x, y, z], r: r, h: h, n: 24, coul: c }, q); }
  function sp(x, y, z, r, c, q) { return a({ f: "sphere", c: [x, y, z], r: r, coul: c, n: 24, ombre: false }, q); }
  function to(x, y, z, pr, c, q) { return a({ f: "tour", c: [x, y, z], pr: pr, n: 28, coul: c }, q); }
  function tube(P, R, c, q) { return H.tuyau(P, R, c, a({ n: 8 }, q)); }
  function des(g) { var s = g * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function rvb(c) { var n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function mix(p, q, t) { t = Math.max(0, Math.min(1, t)); return [0, 1, 2].map(function (i) { return p[i] + (q[i] - p[i]) * t; }); }
  function pas(u, v, x) { x = Math.max(0, Math.min(1, (x - u) / (v - u))); return x * x * (3 - 2 * x); }
  function hex(c) { return "#" + c.map(function (v) { return ("0" + Math.max(0, Math.min(255, Math.round(v))).toString(16)).slice(-2); }).join(""); }
  /* bruit doux, toujours le même au même endroit */
  function al(x, z) { var s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453; return s - Math.floor(s); }
  function br(x, z) { var i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (al(i, j) * (1 - u) + al(i + 1, j) * u) * (1 - v) + (al(i, j + 1) * (1 - u) + al(i + 1, j + 1) * u) * v; }
  function brr(x, z) { return br(x, z) * .6 + br(x * 2.1 + 5, z * 2.1) * .28 + br(x * 4.3, z * 4.3 + 9) * .12; }
  /* pavé ajouté à une liste de faces : beaucoup de petites pièces en un seul objet ; inc = inclinaison autour de x */
  function pave(F, x, y, z, l, h, p, inc) {
    var ca = Math.cos(inc || 0), sa = Math.sin(inc || 0), P = []; [-1, 1].forEach(function (i) { [-1, 1].forEach(function (j) { [-1, 1].forEach(function (k) { var Y = j * h / 2, Z = k * p / 2; P.push([x + i * l / 2, y + Y * ca - Z * sa, z + Y * sa + Z * ca]); }); }); });
    [[0, 1, 3, 2], [4, 6, 7, 5], [0, 4, 5, 1], [2, 3, 7, 6], [0, 2, 6, 4], [1, 5, 7, 3]].forEach(function (f) { F.push(f.map(function (i) { return P[i]; })); });
  }
  /* surface tendue entre des contours successifs (même nombre de points) */
  function peau(R, c, q, ouvert) { var F = [], n = R[0].length, i, k; for (i = 0; i < R.length - 1; i++) for (k = 0; k < n; k++) { var j = (k + 1) % n; F.push([R[i][k], R[i + 1][k], R[i + 1][j], R[i][j]]); } F.push(R[0].slice()); if (!ouvert) F.push(R[R.length - 1].slice().reverse()); return ma(F, c, q); }
  function rr(l, p, r, x, y, z) { var P = [], k; [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(function (q) { for (k = 0; k <= 4; k++) { var t = (q[2] + k / 4) * PI / 2; P.push([x + q[0] * (l / 2 - r) + r * Math.cos(t), y, z + q[1] * (p / 2 - r) + r * Math.sin(t)]); } }); return P; }
  /* place un objet construit à l'origine, à l'échelle t, tourné de angle */
  function poser(L, o) {
    var t = o.t || 1, c = o.c, v = function (p) { return [c[0] + p[0] * t, c[1] + p[1] * t, c[2] + p[2] * t]; }, k = function (x) { return x * t; };
    L = L.map(function (p) {
      var q = a({}, p), T = q.teintes; if (q.c) q.c = v(q.c); if (q.d) q.d = q.d.map(k); if (q.h) q.h = k(q.h); if (q.r2) q.r2 = k(q.r2); if (q.r != null) q.r = typeof q.r === "number" ? k(q.r) : q.r.map(k);
      if (q.pr) q.pr = q.pr.map(function (u) { return u.map(k); }); if (q.faces) q.faces = q.faces.map(function (f) { return f.map(v); }); if (q.ec) q.ec = q.ec.map(k);
      if (T) q.teintes = function (p) { return T([(p[0] - c[0]) / t, (p[1] - c[1]) / t, (p[2] - c[2]) / t]); }; return q;
    });
    return o.angle ? H.tourne(L, c[0], c[2], o.angle) : L;
  }
  function autre(nom, o) { return O.fab[nom](o); }

  /* ── bloc de terrain : dessus en relief, flancs en couches (sol, sous-sol, roche) ──
     q : x0, x1, z0, z1, nx, nz, bas, h(x, z), teinte(x, y, z), couches [[épaisseur, couleur]…], coupe(x, z) → profondeurs */
  function terrain(q) {
    var S = [], F = [], nx = q.nx, nz = q.nz, P = [], i, j, k, G;
    for (i = 0; i <= nx; i++) { P.push([]); for (j = 0; j <= nz; j++) { var x = q.x0 + (q.x1 - q.x0) * i / nx, z = q.z0 + (q.z1 - q.z0) * j / nz; P[i].push([x, Math.max(q.bas + .5, q.h(x, z)), z]); } }
    for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) F.push([P[i][j], P[i][j + 1], P[i + 1][j + 1], P[i + 1][j]]);
    S.push(ma(F, q.coul || "#7FA347", { mat: q.mat || TERRE, teintes: function (p) { return q.teinte(p[0], p[1], p[2]); } }));
    var B = []; for (i = 0; i <= nx; i++) B.push(P[i][0]); for (j = 1; j <= nz; j++) B.push(P[nx][j]); for (i = nx - 1; i >= 0; i--) B.push(P[i][nz]); for (j = nz - 1; j > 0; j--) B.push(P[0][j]);
    var C = q.couches || [[4, "#5B4028"], [12, "#8A6038"], [999, "#9C8468"]], d = B.map(function () { return 0; });
    C.forEach(function (c) {
      G = []; var e = B.map(function (p, i) { return d[i] + c[0] * (.8 + .4 * br(p[0] * .03 + 7, p[2] * .03)); }), y = function (i, D) { return [B[i][0], Math.max(q.bas, B[i][1] - D[i]), B[i][2]]; };
      for (k = 0; k < B.length; k++) { var m = (k + 1) % B.length, u = [y(m, e), y(k, e), y(k, d), y(m, d)]; if (u[2][1] - u[1][1] > .02 || u[3][1] - u[0][1] > .02) G.push(u); }
      if (G.length) S.push(ma(G, c[1], { mat: TERRE })); d = e;
    });
    return S;
  }
  /* ruban posé sur un relief (rivière, route, lave) */
  function ruban(P, l, h, c, q) { P = H.lisse(H.lisse(P)); var F = [], n = P.length, B = P.map(function (p, i) { var u = P[Math.max(0, i - 1)], v = P[Math.min(n - 1, i + 1)], x = v[0] - u[0], z = v[1] - u[1], m = Math.hypot(x, z) || 1, w = (typeof l === "function" ? l(i / (n - 1)) : l) / 2; return [-1, -.4, .4, 1].map(function (s) { var X = p[0] - z / m * w * s, Z = p[1] + x / m * w * s; return [X, h(X, Z) + ((q && q.ep) || .8) * (1 - s * s * .7), Z]; }); });
    for (var i = 0; i < n - 1; i++) for (var k = 0; k < 3; k++) F.push([B[i][k], B[i][k + 1], B[i + 1][k + 1], B[i + 1][k]]); q = a({ double: true }, q); delete q.ep; return ma(F, c, q); }
  /* flèche en volume le long d'une courbe */
  function fleche(o) {
    var P = o.p; while (P.length < 12) P = H.lisse(P); var r = o.r || 3, n = P.length, L = [0], i; for (i = 1; i < n; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]));
    var T = L[n - 1], C = T - r * 5.2, A = [], R = [], at = function (s) { for (var i = 1; i < n - 1 && L[i] < s; i++); var t = (s - L[i - 1]) / (L[i] - L[i - 1] || 1); return P[i].map(function (v, k) { return P[i - 1][k] + (v - P[i - 1][k]) * t; }); };
    for (i = 0; i <= 14; i++) { A.push(at(C * i / 14)); R.push(r * (.55 + .45 * i / 14)); } A.push(at(C + .05)); R.push(r * 2.3); A.push(at(T)); R.push(.05);
    return [H.tuyau(A, R, o.coul || "#1E63C8", { n: 14, op: o.op })];
  }
  /* bouffées de vapeur ou de fumée qui montent et s'élargissent */
  function panache(x, y, z, h, r0, r1, n, c0, c1, pente, g) {
    var S = [], f = des(g || 5), i; for (i = 0; i < n; i++) { var u = i / (n - 1), r = (r0 + (r1 - r0) * Math.pow(u, .8)) * (.75 + f() * .5), e = r1 * .55 * u; S.push(sp(x + (pente || 0) * u * u + (f() - .5) * 2 * e, y + h * u + (f() - .5) * r * .5, z + (f() - .5) * 2 * e, [r * 1.1, r * .95, r], hex(mix(rvb(c0), rvb(c1), u + (f() - .5) * .3)), { mat: VAPEUR, op: .95 - .4 * u })); } return S;
  }

  /* ── cartes : longitude et latitude × 100 ── */
  var CMR = "1132,217 997,217 981,227 996,308 993,327 964,354 979,364 964,359 955,382 966,375 960,379 962,388 974,382 968,389 976,396 962,399 976,414 961,402 948,411 952,397 944,403 948,392 934,392 933,403 922,397 898,409 893,453 884,464 887,455 880,460 880,454 865,474 872,451 851,453 860,488 879,515 890,560 883,568 885,583 933,630 969,653 977,677 1012,699 1021,688 1050,688 1060,711 1083,695 1091,678 1104,674 1110,645 1125,643 1151,661 1154,685 1187,708 1175,727 1202,758 1201,770 1219,796 1225,842 1240,849 1238,860 1256,861 1277,876 1290,924 1285,936 1320,954 1326,980 1323,1005 1344,1015 1354,1062 1376,1102 1394,1125 1417,1124 1462,1154 1454,1171 1467,1218 1449,1234 1419,1237 1412,1281 1442,1308 1458,1275 1482,1264 1490,1215 1505,1209 1512,1156 1502,1118 1513,1054 1568,999 1473,992 1417,998 1395,964 1435,917 1507,862 1556,769 1543,739 1522,725 1477,632 1439,604 1448,591 1462,587 1462,550 1452,528 1465,519 1472,462 1500,440 1509,412 1519,405 1504,403 1509,389 1609,286 1609,251 1621,222 1610,217 1607,198 1616,174 1603,171 1601,177 1571,193 1548,198 1534,192 1515,204 1508,198 1493,200 1487,210 1476,207 1456,221 1444,213 1330,216 1325,227 1313,229 1277,224 1167,232 1135,230 1132,217", FLEUVES = [["1313,493 1295,500 1260,493 1208,453 1199,460 1166,436 1138,450 1107,418 1052,403 1044,411 1026,386 1016,387 998,365 982,363"],["1352,778 1372,788 1370,805 1393,816 1401,838 1391,853 1399,878 1374,896 1351,934 1314,919 1280,939 1254,924 1229,951 1192,949"],["1550,777 1566,776 1575,783 1587,841 1629,864 1626,946 1582,976 1580,988 1514,1052 1502,1118 1514,1153 1505,1209"],[]], TERRES = "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf-AP_gAAAAAAAAAAAAAAAAAAAAAAA_______AAAAAgAADAAAAAAAAAAAACN_-____wAB_gAAAAB8AAAAAAAAAAASS74f___gAAYAAAEAAHwAAAAAAAAAAPjvwAf__4AAAAADgAP_4AGAAAAAAAD-328AP__gAAAAAEBb___8DgAAgDwACXw3_wH__gAAAYAED_______wAgf____xdjwH__AAAP_iC__________8P______h-H_gAAAf_7___________M______9l8D8AeAA-_f___________CP_____xgcB4AIAH9_____________Af_____gHgA4AAAP5___________PwAHgP___gH0AAAAAH4__________yIAACQD___8H-AAAAGC5_________8A8AAAAA____v_gAAAODr_________wA4AAAAAf___v_wAAAbn__________-AwAAAAAP_____wAAADf__________9AgAAAAAD____-YAAAD___________9AAAAAAAD____8AAAAB___________5AAAAAAAD____-AAAAB_f4ff______wAAAAAAAD____gAAAAP5nwPP______hAAAAAAAD____AAAAAfif3_n_____-CAAAAAAAD___-AAAAAfCLf_n____-MCAAAAAAAB___8AAAAAOeAP_______mOAAAAAAAB___8AAAAAH-AA_______E8AAAAAAAAf__wAAAAAP_iB_______hgAAAAAAAAP__wAAAAAf_7________gAAAAAAAAAH_AwAAAAAf____f_____gAAAAAAAAAH_AQAAAAB___-_n_____AAAAAAAAAAC-AAAAAAD_____g_____AAAAAAAAAAAeAYAAAAD____f_D___8gAAAAAAAAAAeEEAAAAD____v_B_z_QAAAAAAAAAAAPMBwAAAD____v-A_B-gAAAAAAAAAAAD8AAAAAD____34A-B_AgAAAAAAAAAAAPAAAAAH____3wAcAfggAAAAAAAAAAADAAAAAH____-AAcAXgQAAAAAAAAAAABDYAAAD____9wAMATAIAAAAAAAAAAAA3_AAAB_____gAKAQAIAAAAAAAAAAAAH_gAAA_____gACAICIAAAAAAAAAAAAH_8AAAfH___AAAAsHAAAAAAAAAAAAAH_-AAAAB__-AAAAUOAAAAAAAAAAAAAP_-AAAAB__8AAAAc-SAAAAAAAAAAAAP__gAAAD__4AAAAMekgAAAAAAAAAAAf__8AAAB__wAAAAGdgfAAAAAAAAAAAf___AAAA__wAAAACAAPkAAAAAAAAAAP___gAAA__wAAAABwAHwAAAAAAAAAAH___AAAA__wAAAAADQCQAAAAAAAAAAH___AAAAf_wAAAAAAAAAAAAAAAAAAAD__-AAAA__4gAAAAABxAAAAAAAAAAAD__-AAAA__5gAAAAAPxgAAAAAAAAAAA__-AAAA__zgAAAAAf_gAAAAAAAAAAAf_8AAAA__DgAAAAAf_wAAAAAAAAAAAf_8AAAAf_DAAAAAD__4CAAAAAAAAAAf_4AAAAf_DAAAAAH__4AAAAAAAAAAA__AAAAAf-CAAAAAH__8AAAAAAAAAAA__AAAAAf-AAAAAAH__-AAAAAAAAAAA_-AAAAAP8AAAAAAH__-AAAAAAAAAAA_-AAAAAH4AAAAAAD__-AAAAAAAAAAA_8AAAAAHwAAAAAAD4f8AAAAAAAAAAA_4AAAAAAAAAAAAACAH4AAAAAAAAAAB_wAAAAAAAAAAAAAAAD4AEAAAAAAAAB_gAAAAAAAAAAAAAAAAAAGAAAAAAAAB-AAAAAAAAAAAAAAAAAQAMAAAAAAAAB8AAAAAAAAAAAAAAAAAQAYAAAAAAAAB4AAAAAAAAAAAAAAAAAAAwAAAAAAAAB4AAAAAAAAAAAAAAAAAAAgAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAABwgAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAfAA_____AAAAAAAAAAAAuAAAAAAAAP_-P______wAAAAAAAAAA-AAAAu_____8________gAAAAAAD-B_AAAD_______________AAAAP_____-AAAH______________4AABz______gAAf_______________9AAE______8gBw________________-AAAf_______HH________________4AA5___________________________g__________________________________________________________________________________________";
  function pts(s) { return s.split(" ").map(function (p) { p = p.split(","); return [p[0] / 100, p[1] / 100]; }); }
  var B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  function terreEn(i, j) { i = (i % 180 + 180) % 180; j = Math.max(0, Math.min(89, j)); var k = j * 180 + i; return B64.indexOf(TERRES[Math.floor(k / 6)]) >> (5 - k % 6) & 1; }
  function terre(lo, la) { var x = (lo + 180) / 2 - .5, y = (90 - la) / 2 - .5, i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; return (terreEn(i, j) * (1 - u) + terreEn(i + 1, j) * u) * (1 - v) + (terreEn(i, j + 1) * (1 - u) + terreEn(i + 1, j + 1) * u) * v; }
  /* teinte d'un point du globe : océan, forêts, savanes, déserts, glaces */
  function dansContour(x, y, P) { var r = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) r = !r; return r; }
  function peauTerre(lo, la) {
    var t = terre(lo, la), b = br(lo * .12 + 40, la * .12 + 40), A = Math.abs(la), mer = mix([22, 78, 138], [38, 118, 176], pas(.05, .45, t));
    var sec = Math.exp(-Math.pow((A - 23) / 9, 2)) * (lo > -20 && lo < 75 || la < 0 && lo > 112 || lo < -95 && la > 0 ? 1 : .35), v = mix([54, 122, 58], [214, 184, 122], sec * 1.25 + (b - .5) * .35); v = mix(v, [120, 140, 92], pas(42, 60, A)); v = mix(v, [240, 246, 250], pas(64, 73, A + (b - .5) * 8));
    var c = mix(mer, v, pas(.36, .64, t)); return mix(c, [238, 245, 250], pas(76, 82, A + (b - .5) * 6));
  }
  function alt(lo, la) {
    var B = [[1.6, 480], [3, 640], [5, 700], [6, 900], [7, 1120], [7.6, 1020], [8.2, 430], [9, 240], [10, 380], [11, 340], [13.2, 285]], i = 0, g = function (x, y, h, s, t) { return h * Math.exp(-Math.pow((lo - x) / s, 2) - Math.pow((la - y) / (t || s), 2)); };
    while (i < B.length - 2 && la > B[i + 1][0]) i++; var h = B[i][1] + (B[i + 1][1] - B[i][1]) * pas(B[i][0], B[i + 1][0], la);
    var cote = la < 4 ? 9.75 : la < 5 ? 9.75 - (la - 4) * 1.2 : 8.5; h *= pas(cote, cote + (la < 5 ? 1.2 : .9), lo) * .97 + .03;
    return h + g(9.17, 4.2, 3900, .17) + g(10.1, 5.7, 1150, .55, .8) + g(9.9, 5, 900, .22) + g(13.8, 10.6, 620, .28, .45) + g(12.5, 8.5, 1100, .22, .3) + g(13.6, 7.1, 260, .9, .3) + (brr(lo * 2.2, la * 2.2) - .5) * (90 + h * .28);
  }
  function vegetation(lo, la, y) {
    var C = [[2, [32, 92, 46]], [4.6, [44, 110, 52]], [5.8, [104, 146, 66]], [7.4, [138, 162, 78]], [9, [184, 176, 98]], [10.6, [214, 192, 130]], [12, [228, 208, 156]]], i = 0, L = la + (br(lo * 1.4, la * 1.4) - .5) * 1.1; while (i < C.length - 2 && L > C[i + 1][0]) i++;
    var c = mix(C[i][1], C[i + 1][1], (L - C[i][0]) / (C[i + 1][0] - C[i][0])); c = mix(c, [142, 118, 84], pas(1300, 2500, y) * .75); return mix(c, [96, 84, 78], pas(2500, 3600, y));
  }

  var FAB = {
    /* maquette en relief du Cameroun : k = unités par degré ; reliefs exagérés 14 fois environ */
    cameroun: function (o) {
      var c = o.c, k = o.k || 34, ep = o.ep || 9, ex = o.relief || .0115, P = pts(CMR), X = function (lo) { return c[0] + (lo - 12.35) * k; }, Z = function (la) { return c[2] + (la - 7.39) * k; }, S = [], F = [], i, j, m = .2;
      function dans(x, y) { return dansContour(x, y, P); }
      function haut(p) { return [X(p[0]), c[1] + ep + Math.max(0, alt(p[0], p[1])) * ex, Z(p[1])]; }
      /* carreaux découpés exactement sur la frontière */
      function rogner(Q, ax, v, s) { var R = []; Q.forEach(function (p, i) { var q = Q[(i + 1) % Q.length], u = (p[ax] - v) * s >= 0, w = (q[ax] - v) * s >= 0; if (u) R.push(p); if (u !== w) { var t = (v - p[ax]) / (q[ax] - p[ax]); R.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }); return R; }
      for (i = 0; i < 40; i++) { var x0 = 8.3 + i * m, col = rogner(rogner(P, 0, x0, 1), 0, x0 + m, -1); if (col.length < 3) continue; for (j = 0; j < 58; j++) { var y0 = 1.6 + j * m, bord = P.some(function (p, n) { var q = P[(n + 1) % P.length]; return Math.min(p[0], q[0]) <= x0 + m && Math.max(p[0], q[0]) >= x0 && Math.min(p[1], q[1]) <= y0 + m && Math.max(p[1], q[1]) >= y0; }); var f = bord ? rogner(rogner(col, 1, y0, 1), 1, y0 + m, -1) : dans(x0 + m / 2, y0 + m / 2) ? [[x0, y0], [x0 + m, y0], [x0 + m, y0 + m], [x0, y0 + m]] : []; if (f.length > 2) F.push(f.map(haut).reverse()); } }
      S.push(ma(F, "#5B8E45", { mat: TERRE, teintes: function (p) { var lo = (p[0] - c[0]) / k + 12.35, la = (p[2] - c[2]) / k + 7.39; return vegetation(lo, la, (p[1] - c[1] - ep) / ex); } }));
      var G = [[], []]; P.forEach(function (p, n) { var q = P[(n + 1) % P.length], n2 = Math.max(1, Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / .2)); for (var t = 0; t < n2; t++) { var A = [p[0] + (q[0] - p[0]) * t / n2, p[1] + (q[1] - p[1]) * t / n2], B = [p[0] + (q[0] - p[0]) * (t + 1) / n2, p[1] + (q[1] - p[1]) * (t + 1) / n2], a1 = haut(A), b1 = haut(B), ya = c[1] + ep * .62; G[0].push([a1, b1, [b1[0], ya, b1[2]], [a1[0], ya, a1[2]]]); G[1].push([[a1[0], ya, a1[2]], [b1[0], ya, b1[2]], [b1[0], c[1], b1[2]], [a1[0], c[1], a1[2]]]); } });
      S.push(ma(G[0], "#8A6038", { mat: TERRE, double: true }), ma(G[1], "#6B4B30", { mat: TERRE, double: true }));
      if (o.fleuves !== false) FLEUVES.forEach(function (R) { R.forEach(function (r) { var Q = pts(r).filter(function (p) { return dans(p[0], p[1]); }); if (Q.length > 2) S.push(ruban(Q.map(function (p) { return [X(p[0]), Z(p[1])]; }), k * .075, function (x, z) { return haut([(x - c[0]) / k + 12.35, (z - c[2]) / k + 7.39])[1] + .5; }, "#2F86C4", { mat: 14 })); }); });
      (o.epingles || []).forEach(function (e) { var p = haut(e), t = e[3] || 34; S.push(tube([p, [p[0], p[1] + t, p[2]]], .9, "#D5DAE1", { mat: METAL }), sp(p[0], p[1] + t + 4, p[2], 5.4, e[2], { mat: VERNI }), to(p[0], p[1] - .5, p[2], [[3.4, 0], [3.4, 1.2], [0, 1.3]], e[2])); });
      return S;
    },
    /* ── astres et cartes ── */
    /* étoile lumineuse, surface granuleuse */
    astre: function (o) { var c = o.c, r = o.r || 50; return [sp(c[0], c[1], c[2], [r, r, r], "#FFC23A", { n: 72, mat: ECLAT, teintes: function (p) { var x = (p[0] - c[0]) / r, y = (p[1] - c[1]) / r, z = (p[2] - c[2]) / r, b = brr(x * 5 + z * 3.1 + 9, y * 5 - z * 2.3 + 4), q = pas(.25, .75, b), bord = Math.pow(1 - Math.min(1, Math.max(0, Math.hypot(x, y) > 1 ? 0 : 1 - Math.hypot(x, y))), 3); return mix(mix([255, 214, 92], [250, 160, 38], q), [240, 128, 26], bord * .35); } })]; },
    /* Lune : mers sombres et cratères */
    lune: function (o) { var c = o.c, r = o.r || 14, g = des(12), K = [], i; for (i = 0; i < 26; i++) { var u = g() * 2 - 1, t = g() * 6.283, s = Math.sqrt(1 - u * u); K.push([s * Math.cos(t), u, s * Math.sin(t), .08 + g() * .16]); } return [sp(c[0], c[1], c[2], [r, r, r], "#C9CACB", { n: 84, mat: 14, teintes: function (p) { var x = (p[0] - c[0]) / r, y = (p[1] - c[1]) / r, z = (p[2] - c[2]) / r, q = pas(.5, .68, brr(x * 2.2 + 3, y * 2.2 + z * 1.7 + 8)), T = mix([206, 206, 204], [128, 130, 136], q); K.forEach(function (k) { var d = Math.hypot(x - k[0], y - k[1], z - k[2]) / k[3]; if (d < 1.25) T = mix(T, d < .8 ? [146, 146, 148] : [232, 232, 228], d < .8 ? .55 : .6 * (1.25 - d) / .45); }); return T; } })]; },
    /* planisphère de Mercator déroulé (roule : enroulé en cylindre de rayon r) ; même échelle que le globe de rayon r */
    planisphere: function (o) {
      var c = o.c, r = o.r || 50, lo0 = o.lon == null ? 12 : o.lon, La = 72, M = function (la) { return Math.log(Math.tan(PI / 4 + la * PI / 360)); }, H2 = M(La) * r, nx = 120, ny = 60, F = [], i, j, S = [];
      function pt(u, v, e) { var lo = (u - .5) * 2 * PI, y = c[1] + (v * 2 - 1) * H2, q = r + (e || 0); return o.roule ? [c[0] + q * Math.sin(lo), y, c[2] - q * Math.cos(lo)] : [c[0] + lo * r, y, c[2] - (e || 0)]; }
      for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) F.push([pt(i / nx, j / ny), pt(i / nx, (j + 1) / ny), pt((i + 1) / nx, (j + 1) / ny), pt((i + 1) / nx, j / ny)]);
      S.push(ma(F, "#3E8CC4", a({ double: true, mat: 14, teintes: function (p) { var lo = o.roule ? Math.atan2(p[0] - c[0], c[2] - p[2]) : (p[0] - c[0]) / r, la = Math.atan(Math.sinh((p[1] - c[1]) / r)) * 180 / PI; return peauTerre((lo * 180 / PI + lo0 + 540) % 360 - 180, la); } }, o.roule ? { op: o.op || .34 } : {})));
      var G = []; function trait(A, n) { for (var t = 0; t < n; t++) { var P = A(t / n), Q = A((t + 1) / n), D = A.v ? [.7, 0] : [0, .7]; G.push([P, Q, [Q[0] + D[0], Q[1] + D[1], Q[2]], [P[0] + D[0], P[1] + D[1], P[2]]]); } }
      for (i = 0; i <= 12; i++) { var m = function (t) { return pt(i / 12, t, 1.2); }; m.v = 1; trait(m, 1); } [-60, -30, 0, 30, 60].forEach(function (la) { var v = (M(la) / M(La) + 1) / 2; trait(function (t) { return pt(t, v, 1.2); }, o.roule ? 48 : 1); });
      S.push(ma(G, "#F4F7FA", { double: true, mat: 14 })); return S;
    },
    /* carte dépliée du Cameroun sur une table : plis marqués */
    carte: function (o) {
      var c = o.c, l = o.l || 120, p = o.p || 90, n = 72, m = Math.round(n * p / l), F = [], i, j, k = p / 12.6, P = pts(CMR);
      function y(u, v) { var a = Math.abs((u * 4) % 1 - .5) * 2, b = Math.abs((v * 2) % 1 - .5) * 2; return c[1] + .5 + 1.3 * (1 - Math.abs(a)) * .8 + .5 * (1 - b); }
      for (i = 0; i < n; i++) for (j = 0; j < m; j++) { var q = function (a, b) { return [c[0] + (a / n - .5) * l, y(a / n, b / m), c[2] + (b / m - .5) * p]; }; F.push([q(i, j), q(i, j + 1), q(i + 1, j + 1), q(i + 1, j)]); }
      var S = [ma(F, "#EFE8D2", { double: true, mat: 14, teintes: function (v) { var lo = (v[0] - c[0]) / k + 12.35, la = (v[2] - c[2]) / k + 7.39, bx = Math.abs(v[0] - c[0]) > l / 2 - 3 || Math.abs(v[2] - c[2]) > p / 2 - 3; if (bx) return [250, 247, 238]; if (dansContour(lo, la, P)) return mix(vegetation(lo, la, 0), [255, 255, 255], .18); return lo < 9.6 && la < 4.4 && la < 4.4 ? [150, 200, 226] : [239, 230, 206]; } })];
      var B = P.concat([P[0]]).map(function (g) { return [c[0] + (g[0] - 12.35) * k, c[2] + (g[1] - 7.39) * k]; }); S.push(ruban(B, .9, function () { return c[1] + 2.4; }, "#7A3B2A", { mat: 14 })); return S;
    },
    /* boussole : boîtier de laiton, cadran, aiguille rouge vers le nord (+z) */
    boussole: function (o) {
      var S = [to(0, 0, 0, [[0, 0], [15, 0], [16.4, 1.4], [16.4, 6], [14.6, 6.4], [14.2, 4.6]], "#C99A35", { mat: METAL, n: 40 }), cy(0, 3.8, 0, 14.3, .8, "#FBF9F1", { n: 40 }), cy(0, 4.6, 0, 1.2, 2, "#C99A35", { mat: METAL })], F = [], i; for (i = 0; i < 24; i++) { var t = i * PI / 12, r0 = i % 6 ? 11.6 : 9.4, w = i % 6 ? .02 : .05; F.push([[r0 * Math.cos(t - w), 4.9, r0 * Math.sin(t - w)], [13.4 * Math.cos(t - w), 4.9, 13.4 * Math.sin(t - w)], [13.4 * Math.cos(t + w), 4.9, 13.4 * Math.sin(t + w)], [r0 * Math.cos(t + w), 4.9, r0 * Math.sin(t + w)]]); }
      S.push(ma(F, "#2A2E36", { double: true }), ma([[[-2, 6.2, 0], [0, 6.2, 11], [2, 6.2, 0]]], "#D32F2F", { double: true, mat: VERNI }), ma([[[-2, 6.2, 0], [0, 6.2, -11], [2, 6.2, 0]]], "#DDE2E8", { double: true, mat: METAL }), to(0, 3, 18.6, [[1.6, 0], [3, 1.4], [1.6, 2.8]], "#C99A35", { mat: METAL })); return poser(S, o);
    },
    /* globe terrestre : vrais continents ; coupe = quartier ouvert vers l'avant, enveloppes visibles */
    globe: function (o) {
      var c = o.c, r = o.r || 60, lo0 = o.lon == null ? 12 : o.lon, inc = (o.axe == null ? 0 : o.axe) * PI / 180, ca = Math.cos(inc), sa = Math.sin(inc), S = [];
      function geo(p) { var x = p[0] - c[0], y = p[1] - c[1], z = p[2] - c[2], X = x * ca + y * sa, Y = -x * sa + y * ca, m = Math.hypot(X, Y, z) || 1; var lo = (Math.atan2(X, -z) * 180 / PI + lo0 + 540) % 360 - 180, T = peauTerre(lo, Math.asin(Math.max(-1, Math.min(1, Y / m))) * 180 / PI);
        if (o.fuseaux) { var q = Math.round(lo / 15); T = q === 0 ? mix(T, [30, 140, 70], .62) : q === 1 ? mix(T, [214, 38, 38], .62) : mix(T, q % 2 ? [255, 205, 70] : [255, 255, 255], .3); }
        if (o.jour) { var d = (x * o.jour[0] + z * o.jour[1]) / m / Math.hypot(o.jour[0], o.jour[1]); T = mix(mix(T, [8, 14, 34], .8), T, pas(-.12, .14, d)); }
        return T; }
      /* point du globe à partir de sa longitude et de sa latitude, e au-dessus de la surface */
      function lieu(lo, la, e) { var u = (lo - lo0) * PI / 180, v = la * PI / 180, R = r + (e || 0), X = R * Math.cos(v) * Math.sin(u), Y = R * Math.sin(v), z = -R * Math.cos(v) * Math.cos(u); return [c[0] + X * ca - Y * sa, c[1] + X * sa + Y * ca, c[2] + z]; }
      (o.lignes || []).forEach(function (l) { var P = [], i, N = 64; for (i = 0; i <= N; i++) P.push(l[0] === "lat" ? lieu(-180 + 360 * i / N, l[1], r * .009) : lieu(l[1], -90 + 180 * i / N, r * .009)); S.push(tube(P, l[3] || r * .012, l[2], { mat: 14, n: 6 })); });
      if (o.fuseaux) for (var f = 0; f < 24; f++) { var Q = []; for (var g = 0; g <= 32; g++) Q.push(lieu(7.5 + 15 * f, -90 + 180 * g / 32, r * .006)); S.push(tube(Q, r * .006, "#FFFFFF", { mat: 14, n: 5 })); }
      (o.reperes || []).forEach(function (q) { var A = lieu(q[0], q[1], 0), B = lieu(q[0], q[1], q[3] || r * .16); S.push(tube([A, B], r * .012, "#DDE3EA", { mat: METAL }), sp(B[0], B[1], B[2], r * .05, q[2], { mat: VERNI })); });
      if (o.tige) S.push(tube([lieu(0, -90, r * .42), lieu(0, 90, r * .42)], r * .034, "#C62828", { mat: METAL }));
      if (o.pied) { var A = []; for (var h = 0; h <= 20; h++) A.push(lieu(lo0 + 90, -90 + 180 * h / 20, r * .1)); S.push(tube(A, r * .045, "#C99A35", { mat: METAL }), tube([lieu(0, 90, 0), lieu(0, 90, r * .12)], r * .04, "#C99A35", { mat: METAL }), tube([lieu(0, -90, 0), lieu(0, -90, r * .12)], r * .04, "#C99A35", { mat: METAL }), to(c[0], c[1] - r * 1.5, c[2], [[0, 0], [r * .62, 0], [r * .6, r * .08], [r * .2, r * .14], [r * .07, r * .24], [r * .07, r * .42]], "#6B4527", { mat: BOIS })); }
      var tr = o.coupe ? function (d) { return d[0] > -.001 && d[2] < .001; } : null;   /* directions ôtées : le quart avant droit */
      S.push(sp(c[0], c[1], c[2], [r, r, r], "#2F7FBF", { n: o.n || (r > 50 ? 168 : r > 24 ? 96 : 56), m: 24, mat: 14, teintes: geo, trou: tr, ec: o.coupe ? [-r * .75, 0, r * .45] : undefined }));
      if (!o.coupe) return S;
      /* flancs de la coupe : secteurs teintés, du centre vers la surface */
      function flanc(r0, r1, c0, c1, ec) { [0, 1].forEach(function (q) { var F = [], n = 28, N = 5, p = function (R, t) { var u = R * Math.sin(t), v = R * Math.cos(t); return q ? [c[0] + u, c[1] + v, c[2]] : [c[0], c[1] + v, c[2] - u]; }; for (var i = 0; i < n; i++) for (var j = 0; j < N; j++) { var A = r0 + (r1 - r0) * j / N, B = r0 + (r1 - r0) * (j + 1) / N, s = PI * i / n, t = PI * (i + 1) / n; F.push([p(A, s), p(B, s), p(B, t), p(A, t)]); }
        S.push(ma(F, c1, { double: true, mat: TERRE, ec: ec, teintes: function (p) { return mix(rvb(c0), rvb(c1), (Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]) - r0) / (r1 - r0) + (br(p[0] * .12 + p[2] * .12, p[1] * .12) - .5) * .35); } })); }); }
      var E = [-r * .75, 0, r * .45], N1 = [r * .62, 0, -r * .62], N2 = [r * 1.15, 0, -r * 1.15], rm = r * .965, re = r * .546, ri = r * .192;
      flanc(rm, r, "#5A3B28", "#8A6244", E); S.push(sp(c[0], c[1], c[2], [rm, rm, rm], "#7A3A24", { n: 64, trou: tr, mat: TERRE }));
      flanc(re, rm, "#E8622A", "#9E3420"); S.push(sp(c[0], c[1], c[2], [re, re, re], "#F29A2E", { n: 56, trou: tr, ec: N1, mat: VERNI })); flanc(ri, re, "#FFC23E", "#F08A22", N1); S.push(sp(c[0], c[1], c[2], ri, "#FFE680", { ec: N2, mat: ECLAT, n: 48 }));
      return S;
    },

    /* ── végétation ── */
    /* grand arbre de la forêt dense : fût élancé, contreforts, houppier en hauteur */
    grandarbre: function (o) {
      var c = o.c, h = o.h || 130, e = h / 130, g = des(o.g || Math.round(Math.abs(c[0] * 3 + c[2])) + 3), x = c[0], y = c[1], z = c[2], S = [tube([[x, y, z], [x + e, y + 40 * e, z], [x - e, y + 78 * e, z], [x, y + 104 * e, z]], [6 * e, 4.4 * e, 3.8 * e, 2.4 * e], "#A08466", { mat: 4, n: 12 })], i, F = [];
      for (i = 0; i < 5; i++) { var t = i * 1.257 + g() * .4, q = function (R, Y, w) { return [x + Math.cos(t) * R * e - Math.sin(t) * w * e, y + Y * e, z + Math.sin(t) * R * e + Math.cos(t) * w * e]; }; F.push([q(3, 26, 0), q(12, 0, 1.3), q(3, 0, 2)], [q(3, 26, 0), q(3, 0, -2), q(12, 0, -1.3)], [q(3, 26, 0), q(12, 0, -1.3), q(12, 0, 1.3)]); } S.push(ma(F, "#977A5C", { mat: 4 }));
      for (i = 0; i < 4; i++) { t = i * 1.571 + g(); S.push(tube([[x, y + (72 + i * 5) * e, z], [x + Math.cos(t) * 12 * e, y + (88 + i * 3) * e, z + Math.sin(t) * 12 * e], [x + Math.cos(t) * 23 * e, y + (97 + i * 2) * e, z + Math.sin(t) * 23 * e]], [2.4 * e, 1.7 * e, .8 * e], "#94785A", { mat: 4 })); }
      [[0, 114, 0, 20], [-21, 104, 6, 17], [20, 106, -5, 17], [4, 103, 20, 16], [-3, 102, -20, 16], [-13, 114, -12, 14], [15, 115, 11, 14]].forEach(function (q, i) { S.push(sp(x + (q[0] + g() * 5 - 2) * e, y + q[1] * e, z + q[2] * e, [q[3] * e, q[3] * .62 * e, q[3] * e], ["#2F6B33", "#3B7C3A", "#28602F"][i % 3], { mat: 14, feu: true })); });
      return S;
    },
    /* acacia de savane : houppier étalé en parasol */
    acacia: function (o) {
      var c = o.c, h = o.h || 70, e = h / 70, x = c[0], y = c[1], z = c[2], g = des(o.g || Math.round(Math.abs(c[0] + c[2] * 5)) + 9), V = o.coul || "#7C9440", S = [tube([[x, y, z], [x + 2 * e, y + 16 * e, z], [x - e, y + 30 * e, z]], [3.6 * e, 2.7 * e, 2.3 * e], "#6F4D30", { mat: 4 })], i;
      for (i = 0; i < 5; i++) { var t = i * 1.257 + g() * .5, R = (19 + g() * 7) * e; S.push(tube([[x - e, y + 28 * e, z], [x + Math.cos(t) * R * .5, y + 44 * e, z + Math.sin(t) * R * .5], [x + Math.cos(t) * R, y + 56 * e, z + Math.sin(t) * R]], [2 * e, 1.3 * e, .6 * e], "#6F4D30", { mat: 4 }), sp(x + Math.cos(t) * R, y + (59 + g() * 4) * e, z + Math.sin(t) * R, [15 * e, 4.8 * e, 14 * e], V, { mat: 14, feu: true })); }
      S.push(sp(x, y + 64 * e, z, [18 * e, 5.4 * e, 17 * e], hex(mix(rvb(V), [255, 255, 200], .12)), { mat: 14, feu: true })); return S;
    },
    /* touffes d'herbes hautes dispersées dans un rectangle l × p */
    herbes: function (o) {
      var c = o.c, g = des(o.g || 4), F = [], n = o.n || 40, h = o.h || 9, i, k; for (i = 0; i < n; i++) { var x = c[0] + (g() - .5) * o.l, z = c[2] + (g() - .5) * o.p, m = 7; for (k = 0; k < m; k++) { var t = g() * 6.283, l = h * (.6 + g() * .7), w = h * .055, b = h * .42 * g(), u = Math.cos(t), v = Math.sin(t); F.push([[x - v * w, c[1], z + u * w], [x + v * w, c[1], z - u * w], [x + u * b * .5 + v * w * .6, c[1] + l * .65, z + v * b * .5 - u * w * .6], [x + u * b * 1.2, c[1] + l, z + v * b * 1.2]]); } }
      var C = rvb(o.coul || "#B9A255"), y = c[1]; return [ma(F, o.coul || "#B9A255", { mat: 14, double: true, teintes: function (p) { return mix(C.map(function (v) { return v * .55; }), C.map(function (v) { return v * 1.12; }), (p[1] - y) / h); } })];
    },
    /* souche fraîchement coupée : cernes et racines ; r = rayon */
    souche: function (o) {
      var c = o.c, r = o.r || 10, h = o.h || r * 1.1, x = c[0], y = c[1], z = c[2], g = des(Math.round(Math.abs(x * 5 + z)) + 2), S = [to(x, y, z, [[r * 1.35, 0], [r * 1.08, h * .35], [r, h]], "#6E4A2E", { mat: 4 }), cy(x, y + h - .6, z, r * .97, .9, "#DDB27A", { mat: 14 })], i;
      [.84, .66, .48, .3].forEach(function (k) { S.push(to(x, y + h + .35, z, [[r * k, 0], [r * k + r * .035, .1], [r * k + r * .07, 0]], "#A9763F", { mat: 14 })); });
      for (i = 0; i < 5; i++) { var t = i * 1.257 + g(); S.push(tube([[x + Math.cos(t) * r * .8, y + h * .35, z + Math.sin(t) * r * .8], [x + Math.cos(t) * r * 1.5, y + h * .12, z + Math.sin(t) * r * 1.5], [x + Math.cos(t) * r * 2.1, y - .5, z + Math.sin(t) * r * 2.1]], [r * .3, r * .2, r * .06], "#6E4A2E", { mat: 4 })); } return S;
    },
    /* grume couchée ; l = longueur, r = rayon */
    grume: function (o) { var c = o.c, r = o.r || 9, l = o.l || 90, L = [cy(-l / 2, r, 0, r, l, "#7E5738", { axe: "x", mat: 4, dessus: "#E0B57D" })]; [-1, 1].forEach(function (s) { [.7, .42].forEach(function (k) { L.push(to(s * (l / 2 + .2) - (s > 0 ? 0 : .3), r, 0, [[r * k, 0], [r * k + r * .05, .15], [r * k + r * .1, 0]], "#A9763F", { axe: "x", mat: 14 })); }); }); return poser(L, o); },
    /* feu : langues de flamme, braises, bois ; h = hauteur */
    feu: function (o) {
      var c = o.c, h = o.h || 40, g = des(o.g || 6), S = [], n = o.n || 9, R = o.r || h * .42, y = c[1], i; for (i = 0; i < 5; i++) { var t = i * 1.3; S.push(tube([[c[0] - Math.cos(t) * R, y + 1.5, c[2] - Math.sin(t) * R], [c[0] + Math.cos(t) * R, y + 4 + i, c[2] + Math.sin(t) * R]], [h * .055, h * .045], "#2B1C14", { mat: 4 })); }
      for (i = 0; i < n; i++) { t = i * 2.4; var d = R * .75 * Math.sqrt(i / n), k = (1 - .55 * d / R) * (.75 + g() * .4), P = [], Q = [], j, w = g() * 6; for (j = 0; j <= 7; j++) { var u = j / 7; P.push([c[0] + Math.cos(t) * d + Math.sin(u * 4 + w) * h * .07 * u, y + h * k * u, c[2] + Math.sin(t) * d + Math.cos(u * 3.4 + w) * h * .06 * u]); Q.push(Math.max(.1, h * .17 * k * Math.pow(Math.sin(PI * Math.min(1, .16 + u * .84)), .8) * (1 - u * .35))); }
        S.push(tube(P, Q, "#FF9A1F", { mat: ECLAT, n: 9, teintes: function (p) { var v = (p[1] - y) / h, m = Math.hypot(p[0] - c[0], p[2] - c[2]) / R; return mix(mix([255, 236, 130], [255, 158, 32], v * 1.6 + m * .4), [226, 58, 18], v * 1.5 - .55 + m * .25); } })); }
      return o.fumee === false ? S : S.concat(panache(c[0], y + h * 1.05, c[2], h * (o.haut || 1.9), h * .16, h * .5, 16, "#4B4744", "#B9B5B2", h * .7, 3));
    },
    fumee: function (o) { return panache(o.c[0], o.c[1], o.c[2], o.h || 60, o.r || 5, o.l || 18, o.n || 18, o.bas || "#55585E", o.haut || "#C9CCD2", o.pente == null ? 24 : o.pente, o.g); },

    /* ── ciel ── */
    /* cumulonimbus : base sombre et plate, tour bourgeonnante, enclume ; c = centre de la base */
    orage: function (o) {
      var c = o.c, l = o.l || 170, h = o.h || 130, g = des(8), S = [], i; function p(x, y, z, r) { var u = (y - c[1]) / h; S.push(sp(x, y, z, [r * 1.2, r * .9, r], hex(mix([78, 86, 100], [240, 243, 248], pas(-.05, .75, u + (g() - .5) * .22))), { mat: VAPEUR, op: .98 })); }
      for (i = 0; i < 26; i++) { var t = i * 2.4, d = Math.sqrt((i + .5) / 26); p(c[0] + Math.cos(t) * d * l * .4, c[1] + 8 + g() * h * .1, c[2] + Math.sin(t) * d * l * .22, l * (.12 + g() * .04)); }
      for (i = 0; i < 30; i++) { var u = i / 30; t = i * 2.4; d = Math.sqrt(g()) * (1 - .2 * u); p(c[0] + Math.cos(t) * d * l * .26, c[1] + h * (.14 + .6 * u), c[2] + Math.sin(t) * d * l * .17, l * (.115 + g() * .04)); }
      for (i = 0; i < 26; i++) { u = (i + .5) / 26 * 2 - 1; p(c[0] + u * l * .5 + l * .06, c[1] + h * (.80 + .06 * Math.abs(u) + g() * .06), c[2] + (g() - .5) * l * .26, l * (.13 - .075 * Math.abs(u) + g() * .02)); } return S;
    },
    /* rideau de pluie dans un volume l × h × p, légèrement penché */
    pluie: function (o) { var c = o.c, g = des(o.g || 11), F = [], n = o.n || 170, i, v = o.vent == null ? .12 : o.vent; for (i = 0; i < n; i++) { var x = c[0] + (g() - .5) * o.l, y = c[1] + g() * o.h, z = c[2] + (g() - .5) * o.p, L = 8 + g() * 7, w = .42; if (y + L > c[1] + o.h) y = c[1] + o.h - L; F.push([[x - w, y, z], [x + w, y, z], [x + w + v * L, y + L, z], [x - w + v * L, y + L, z]], [[x, y, z - w], [x, y, z + w], [x + v * L, y + L, z + w], [x + v * L, y + L, z - w]]); } return [ma(F, o.coul || "#4C93D6", { double: true, mat: 14 })]; },
    /* éclair ramifié de c (sol) à c + h */
    eclair: function (o) { var c = o.c, h = o.h || 90, g = des(o.g || 13), S = []; function br1(x, y, z, d, r, n) { var P = [[x, y, z]], i; for (i = 1; i <= n; i++) P.push([x + d * i / n + (g() - .5) * h * .13, y - h * .125 * i, z + (g() - .5) * h * .05]); var R = P.map(function (_, i) { return r * (1 - .55 * i / n); }), F = []; for (i = 0; i < n; i++) F.push(tube([P[i], P[i + 1]], [R[i], R[i + 1]], "#FFDC38", { mat: ECLAT, n: 6 })); S.push.apply(S, F); return P; }
      var P = br1(c[0], c[1] + h, c[2], 0, h * .024, 7); S.push(tube([P[7], c], [h * .011, h * .008], "#FFDC38", { mat: ECLAT, n: 6 })); br1(P[2][0], P[2][1], P[2][2], h * .34, h * .013, 3); br1(P[4][0], P[4][1], P[4][2], -h * .3, h * .01, 3); return S; },
    fleche: fleche, ligne: function (o) { return [tube(o.p, o.r || 1, o.coul || "#7E8894", { mat: 14, n: 6 })]; },
    /* avion de ligne, nez vers −x ; envergure et longueur ≈ 100·t */
    avion: function (o) {
      var S = [], B = "#F4F6F9", V = o.coul || "#1B7A43", i, F = []; S.push(to(-50, 0, 0, H.lisse(H.lisse([[0, 0], [2.6, 2.2], [4.4, 7], [5.2, 14], [5.2, 66], [4.6, 76], [2.6, 90], [.8, 99], [0, 100]])), B, { axe: "x", n: 32 }));
      function aile(P, y0, y1, e, c) { var n = P.length, A = P.map(function (p) { return [p[0], y0 + (y1 - y0) * p[2] + e * (1 - p[2] * .6), p[1]]; }), D = P.map(function (p) { return [p[0], y0 + (y1 - y0) * p[2] - e * (1 - p[2] * .6), p[1]]; }), G = [A.slice(), D.slice().reverse()]; for (var i = 0; i < n; i++) { var j = (i + 1) % n; G.push([A[i], D[i], D[j], A[j]]); } return ma(G, c, { double: true }); }
      [-1, 1].forEach(function (s) { S.push(aile([[-10, s * 4, 0], [8, s * 48, 1], [13, s * 48, 1], [12, s * 4, 0]], -2, 3, .9, "#D9DEE6"), aile([[36, s * 2, 0], [44, s * 17, 1], [48, s * 17, 1], [46, s * 2, 0]], 1.4, 2.6, .5, "#D9DEE6"), to(-8, -4, s * 17, H.lisse([[2, 0], [2.7, 1.4], [2.7, 8], [1.4, 12]]), "#B9C1CB", { axe: "x", mat: METAL }), to(-8.2, -4, s * 17, [[0, 1], [2, .4]], "#20242B", { axe: "x" }));
        for (i = 0; i < 17; i++) pave(F, -34 + i * 3.6, 1.6, s * 5, 1.3, 1.5, .5); });
      S.push(ma(F, "#22324A", { mat: VERNI }), aile([[34, 0, 0], [46, 0, 0], [49, 0, 0], [46.5, 0, 0]], 0, 0, .1, V)); [-.5, .5].forEach(function (z) { S.push(ma([[[33, 4, z], [46, 3, z], [50, 19, z], [45, 19, z]]], V, { double: true })); }); S.push(ma([[[33, 4, -.5], [33, 4, .5], [45, 19, .5], [45, 19, -.5]], [[46, 3, -.5], [46, 3, .5], [50, 19, .5], [50, 19, -.5]], [[45, 19, -.5], [45, 19, .5], [50, 19, .5], [50, 19, -.5]]], V, { double: true }));
      S.push(ma([[[-46.4, 2.6, -2.6], [-46.4, 2.6, 2.6], [-43.4, 4.9, 2], [-43.4, 4.9, -2]]], "#22324A", { double: true, mat: VERNI })); return poser(S, o);
    },
    satellite: function (o) { var S = [bo(0, 0, 0, 14, 14, 14, "#D9B45A", { mat: METAL }), to(0, 7, 0, H.lisse([[1, 0], [7, 3], [9, 6]]), "#EDF1F5", { double: true }), tube([[0, 7, 0], [0, 15, 0]], .5, "#AAB2BD")]; [-1, 1].forEach(function (s) { S.push(bo(s * 11, 0, 0, 8, 1.4, 1.4, "#AAB2BD", { mat: METAL })); for (var i = 0; i < 3; i++) S.push(bo(s * (22 + i * 13), 0, 0, 12, 14, .8, "#1D3F86", { mat: VERNI }), bo(s * (22 + i * 13), 0, 0, 12.8, 14.8, .5, "#C9D0D8")); }); return poser(S, o); },
    /* ballon-sonde et sa nacelle */
    ballonsonde: function (o) { return poser([to(0, 34, 0, H.lisse([[0, 0], [3, 1], [12, 14], [14, 24], [11, 34], [0, 38]]), "#F6F2EA", { mat: VERNI }), tube([[0, 34, 0], [0, 7, 0]], .4, "#6B7480"), bo(0, 4, 0, 8, 7, 7, "#F0F2F5"), bo(0, 4, -3.6, 5, 3, .5, "#D8562A")], o); },

    /* ── station météo ── */
    /* abri à persiennes, porte ouverte vers le lecteur : thermomètres à l'intérieur */
    abrimeteo: function (o) {
      var S = [], F = [], B = "#F7F8F6", i, P = []; [-1, 1].forEach(function (x) { [-1, 1].forEach(function (z) { pave(P, x * 25, 33, z * 17, 4, 66, 4); }); pave(P, x * 25, 26, 0, 2.4, 3, 34); }); pave(P, 0, 26, 17, 50, 3, 2.4); pave(P, 0, 67, 0, 60, 3, 42);
      /* montants et lames inclinées */
      [-1, 1].forEach(function (x) { [-1, 1].forEach(function (z) { pave(P, x * 28, 87, z * 19, 3.6, 38, 3.6); }); }); pave(P, 0, 105.5, 19, 60, 3, 3); pave(P, 0, 105.5, -19, 60, 3, 3); [-1, 1].forEach(function (x) { pave(P, x * 28, 105.5, 0, 3, 3, 40); });
      for (i = 0; i < 11; i++) { var y = 71 + i * 3.1; pave(F, 0, y, 19, 53, .8, 4.4, -.7); } S.push(ma(P, B, { ferme: true }), ma(F, B, { ferme: true })); F = [];
      for (i = 0; i < 11; i++) { y = 71 + i * 3.1; pave(F, 0, y, 27.5, 35, .8, 4.4, -.7); pave(F, 0, y, -27.5, 35, .8, 4.4, .7); } S = S.concat(H.tourne([ma(F, B, { ferme: true })], 0, 0, 90));
      /* deux vantaux ouverts */
      [-1, 1].forEach(function (s) { var V = [], K = []; pave(V, s * 13, 87, 0, 26, 36, 1); K = []; pave(K, s * 1.6, 87, 0, 3, 37, 2.6); pave(K, s * 25, 87, 0, 3, 37, 2.6); pave(K, s * 13, 104, 0, 26, 3, 2.6); pave(K, s * 13, 70, 0, 26, 3, 2.6); V = []; for (var j = 0; j < 10; j++) pave(V, s * 13, 73 + j * 3.1, 0, 21, .8, 3.8, .7); H.tourne([ma(K, B, { ferme: true }), ma(V, B, { ferme: true })], 0, 0, s * -28).forEach(function (q) { q.faces = q.faces.map(function (f) { return f.map(function (p) { return [p[0] + s * 29, p[1], p[2] - 20]; }); }); S.push(q); }); });
      /* double toit incliné vers l'arrière */
      F = []; pave(F, 0, 109, 1, 66, 2, 48, -.06); pave(F, 0, 114.5, 1, 74, 2.4, 56, -.09); S.push(ma(F, B, { ferme: true })); F = []; [-24, 24].forEach(function (x) { pave(F, x, 111.7, 0, 3, 4, 40); }); S.push(ma(F, "#DFE3E6", { ferme: true }));
      /* thermomètres à maximum et minimum, planchette graduée */
      S.push(bo(0, 87, 6, 40, 3, 2, "#C8B28A"), bo(0, 78, 6, 40, 3, 2, "#C8B28A")); [[-9, "#D32F2F", .62], [9, "#2B62B5", .4]].forEach(function (q) { S.push(bo(q[0], 86, 4, 8, 32, 1.4, "#FFFDF6"), cy(q[0], 73, 2.4, 1.15, 28, "#E9F2F6", { op: .5 }), cy(q[0], 73, 2.4, .75, 27 * q[2], q[1], { mat: VERNI }), sp(q[0], 72.4, 2.4, 2, q[1], { mat: VERNI })); var G = []; for (var j = 0; j < 12; j++) pave(G, q[0] + 2.4, 76 + j * 2, 3.2, j % 4 ? 1.4 : 2.6, .35, .2); S.push(ma(G, "#2A2F38")); });
      return poser(S, o);
    },
    /* pluviomètre : entonnoir de zinc, éprouvette graduée, piquet ; eau = part remplie */
    pluviometre: function (o) {
      var S = [bo(0, 25, 4, 6, 56, 5, "#8A6038", { mat: 20 }), to(0, 34, -7, [[8.6, 0], [8.6, 30], [9.4, 30.6], [9.4, 36], [8.8, 36], [8.8, 31.5], [1, 24]], "#E4E9EE", { double: true, mat: VERNI }), to(0, 33, -7, [[0, 0], [8.6, 0]], "#9AA3AD", { mat: METAL }), bo(0, 48, 1.4, 19, 2.4, 1.6, "#7C858F", { mat: METAL }), bo(0, 38, 1.4, 19, 2.4, 1.6, "#7C858F", { mat: METAL })], q = o.eau == null ? .45 : o.eau, F = [], j;
      /* éprouvette posée à côté, pour lire les millimètres */
      S.push(cy(24, 0, -8, 7, 2, "#DDE6EC", { op: .75 }), cy(24, 2, -8, 4, 34, "#DCEBF3", { op: .32 }), cy(24, 2.4, -8, 3.6, 33 * q, "#3C8FD0", { op: .85 })); for (j = 0; j < 15; j++) pave(F, 24, 5 + j * 2, -12.1, j % 5 ? 2.4 : 4.6, .4, .3); S.push(ma(F, "#1F3350")); return poser(S, o);
    },
    /* girouette et croix des quatre directions ; angle = d'où vient le vent */
    girouette: function (o) { var S = [cy(0, 0, 0, 1.5, 62, "#8E97A3", { mat: METAL }), to(0, 0, 0, [[6, 0], [6, 2], [2, 5]], "#6B7480"), tube([[-13, 48, 0], [13, 48, 0]], .8, "#8E97A3", { mat: METAL }), tube([[0, 48, -13], [0, 48, 13]], .8, "#8E97A3", { mat: METAL })], V = [tube([[-20, 60, 0], [16, 60, 0]], .9, "#C62828"), ma([[[-29, 60, 0], [-19, 64.5, 0], [-19, 55.5, 0]], [[14, 60, 0], [20, 69, 0], [29, 69, 0], [24, 60, 0], [29, 51, 0], [20, 51, 0]]], "#C62828", { double: true })]; [[-13, 0], [13, 0], [0, -13], [0, 13]].forEach(function (p) { S.push(sp(p[0], 48, p[1], 1.6, "#1E499B")); }); S.push(sp(0, 62, 0, 2.2, "#E0B04A", { mat: METAL })); return poser(S.concat(H.tourne(V, 0, 0, o.vent || 0)), a({}, a(o, { angle: 0 }))); },

    /* ── ville, école, pollution ── */
    /* taxi jaune ; avant vers −x, 100 de long */
    taxi: function (o) {
      var S = [], C = o.coul || "#F4BE1C", N = "#1A222D", i, bas = [[-49, 9], [-50, 14], [-49, 20], [-44, 23], [-24, 26], [30, 27], [46, 26], [49.5, 22], [50, 13], [48, 9]], hau = [[-23, 25.5], [-11, 38], [-6, 39.6], [16, 39.8], [22, 38.6], [35, 26.5]];
      function ext(P, z, zr, c, q) { for (var k = 0; k < 1; k++) P = H.lisse(P); var n = P.length, R = [[-z, .955], [-z * .97, .985], [-z * .86, 1], [z * .86, 1], [z * .97, .985], [z, .955]].map(function (r) { return P.map(function (p) { var k = zr ? 1 - (p[1] - 25) / 14 * .16 : 1; return [p[0] * (.5 + r[1] / 2), 17 + (p[1] - 17) * r[1], r[0] * k]; }); }), F = []; for (var i = 0; i < R.length - 1; i++) for (var k = 0; k < n; k++) { var j = (k + 1) % n; F.push([R[i][k], R[i + 1][k], R[i + 1][j], R[i][j]]); } F.push(R[0].slice(), R[5].slice().reverse()); return ma(F, c, a({ double: true }, q)); }
      S.push(ext(bas, 20, false, C, { mat: VERNI }), ext(hau, 18.6, true, C, { mat: VERNI }));
      [-1, 1].forEach(function (s) { var w = function (P) { return P.map(function (p) { return [p[0], p[1], s * 18.9 * (1 - (p[1] - 25) / 14 * .155)]; }); }; S.push(ma([w([[-18.5, 27.5], [-9.5, 36.8], [2, 37.2], [2, 27.5]]), w([[4.5, 27.5], [4.5, 37.2], [17, 37.2], [28.5, 27.8]])], N, { double: true, mat: VERNI }));
        S.push(bo(-1, 17, s * 20.1, 78, 1, .5, "#1E1E1E"), bo(-2, 23.4, s * 20, 6, 1.2, 1, "#E8ECF0", { mat: METAL }), bo(20, 23.4, s * 20, 6, 1.2, 1, "#E8ECF0", { mat: METAL }), bo(3, 18, s * 20, .5, 16, .5, "#8A6A10"), sp(-17, 28.5, s * 22, [2.6, 2, 2.6], C), bo(-49, 18.6, s * 14, 2.6, 5, 8, "#FFF7DD", { mat: VERNI }), bo(49.4, 20, s * 14.5, 2, 5, 7, "#C4231E", { mat: VERNI }));
        [-31, 31].forEach(function (x) { S.push(to(x, 9.5, s > 0 ? 13.5 : -21, [[0, 0], [8.5, 0], [9.5, 1.2], [9.5, 6.4], [8.5, 7.5], [0, 7.5]], "#17191D", { axe: "z", mat: GOMME }), to(x, 9.5, s > 0 ? 20.4 : -21.5, [[0, 0], [5.4, 0], [6, 1], [6, 1.1], [0, 1.1]], "#8D96A1", { axe: "z", mat: METAL })); }); });
      S.push(ma([[[-21.8, 27.3, -15.6], [-21.8, 27.3, 15.6], [-12.4, 37.1, 14], [-12.4, 37.1, -14]], [[33.8, 28, -15.6], [33.8, 28, 15.6], [23.6, 37.6, 14], [23.6, 37.6, -14]]], N, { double: true, mat: VERNI }), bo(-50, 13, 0, 2.6, 5, 38, "#2A2F38"), bo(50, 13, 0, 2.6, 5, 38, "#2A2F38"), bo(-50.4, 19, 0, 1.6, 3.6, 18, "#20242B"), bo(-51.6, 12.6, 0, .6, 3.6, 11, "#F2F2F0"), bo(3, 41.6, 0, 7, 4, 15, "#FFF9E8"), bo(3, 41.6, -7.6, 5, 2.4, .4, "#C62828")); return poser(S, o);
    },
    /* bac roulant de tri, couvercle ouvert ; dedans : "organique", "papier" ou "plastique" */
    bac: function (o) {
      var S = [], C = o.coul || "#2E7D32", s = rvb(C).map(function (v) { return v * .8; }), R = []; [[2, 40, 34], [4, 42, 36], [66, 54, 48], [68, 58, 52], [71, 58, 52], [71, 53, 47], [40, 47, 41]].forEach(function (q) { R.push(rr(q[1], q[2], 5, 0, q[0], (q[2] - 34) * .12)); }); S.push(peau(R, C)); var F = []; [-14, 0, 14].forEach(function (x) { pave(F, x, 34, -21.8, 2, 46, 2, .11); }); S.push(ma(F, hex(s)), bo(0, 44, -23.4, 24, 18, .8, "#F7F9FB"));
      /* pictogramme : trois flèches */
      [0, 1, 2].forEach(function (i) { var t = i * 2.094 + .5, P = []; for (var k = 0; k <= 4; k++) P.push([6 * Math.cos(t + k * .38), 44 + 6 * Math.sin(t + k * .38), -24.2]); S.push(H.tuyau(P, [.9, .9, .9, 2, .1], C, { n: 6 })); });
      /* couvercle rabattu en arrière, poignée, roues */
      var L = H.tourne([], 0, 0, 0), K = [rr(58, 52, 6, 0, 0, 0), rr(58, 52, 6, 0, 2.5, 0), rr(50, 44, 6, 0, 5, 0)].map(function (Q) { return Q.map(function (p) { var u = p[2] + 26, v = p[1]; return [p[0], 71 + Math.sin(1.95) * u - Math.cos(1.95) * -v * -1, 27 - Math.cos(1.95) * u + v * Math.sin(1.95) * .9]; }); }); S.push(peau(K, hex(s), { double: true })); S.push(tube([[-20, 66, 29], [-20, 66, 34], [20, 66, 34], [20, 66, 29]], 1.6, "#22262D"));
      [-1, 1].forEach(function (x) { S.push(to(x > 0 ? 20 : -26, 7, 20, [[0, 0], [6, 0], [7.4, 1.2], [7.4, 4.8], [6, 6], [0, 6]], "#1B1D21", { axe: "x", mat: GOMME })); });
      S = S.concat(contenu(o.dedans, 0, 62, 1, 20)); return poser(S, o);
    },
    /* bidon ou demi-fût servant de poubelle */
    poubelle: function (o) { var C = o.coul || "#2C7A46"; return poser([to(0, 0, 0, [[0, 0], [12, 0], [12.4, 1], [12.2, 10], [12.9, 11], [12.2, 12], [12.2, 22], [12.9, 23], [12.2, 24], [12.4, 33], [13.2, 34], [12.4, 35], [11.4, 34], [11.2, 26], [0, 26]], C, { mat: VERNI, n: 32 })].concat(contenu("tout", 0, 28, 0, 8)), o); },
    /* déchets épars ou en tas : l × p, h = hauteur du tas (0 : à plat) */
    ordures: function (o) {
      var c = o.c, g = des(o.g || 21), S = [], n = o.n || 18, h = o.h || 0, T = ["sac", "bouteille", "carton", "sac", "boite", "papier", "sac", "peau", "bouteille", "sachet"]; if (h) S = S.concat(FAB.tas({ c: c, r: Math.min(o.l, o.p) * .52, h: h * .8, ez: o.p / Math.min(o.l, o.p), ex: o.l / Math.min(o.l, o.p), coul: "#5C4A3A", clair: "#8E7B66" }));
      for (var i = 0; i < n; i++) { var t = i * 2.4 + g(), d = Math.sqrt((i + .3) / n), y = h ? h * .78 * Math.pow(Math.max(0, 1 - d * d), 1) : 0; S = S.concat(dechet(T[i % T.length], c[0] + Math.cos(t) * d * o.l * .48, c[1] + y, c[2] + Math.sin(t) * d * o.p * .48, (o.t || 1) * (.8 + g() * .4), g() * 360, i)); } return S;
    },
    /* tas de matière meuble : bosse irrégulière */
    tas: function (o) { var c = o.c, F = [], n = 34, m = 9, r = o.r, h = o.h, P = [], i, j, A = rvb(o.coul || "#4A3322"), B = rvb(o.clair || "#7A5636"); for (i = 0; i <= m; i++) { P.push([]); for (j = 0; j < n; j++) { var t = 2 * PI * j / n, u = i / m, R = r * u * (1 + .14 * (br(Math.cos(t) * 2 + 9, Math.sin(t) * 2 + 9) - .5) * 2), x = Math.cos(t) * R * (o.ex || 1), z = Math.sin(t) * R * (o.ez || 1); P[i].push([c[0] + x, c[1] + (i === m ? 0 : h * Math.pow(Math.cos(u * PI / 2), 1.15) * (.8 + .4 * brr(x * .09 + 3, z * .09))), c[2] + z]); } } for (i = 0; i < m; i++) for (j = 0; j < n; j++) { var k = (j + 1) % n; F.push(i ? [P[i][j], P[i][k], P[i + 1][k], P[i + 1][j]] : [P[0][0], P[1][k], P[1][j]]); } return [ma(F, o.coul || "#4A3322", { mat: o.mat || TERRE, teintes: function (p) { return mix(A, B, brr(p[0] * .22, p[2] * .22) * 1.5 - .3); } })]; },
    /* casier à compost en planches, une face basse ouverte */
    compost: function (o) {
      var S = [], F = [], i; for (i = 0; i < 5; i++) { pave(F, 0, 5 + i * 10, 30, 78, 7, 2.4); [-1, 1].forEach(function (x) { pave(F, x * 39, 5 + i * 10, 0, 2.4, 7, 60); }); if (i < 2) pave(F, 0, 5 + i * 10, -30, 78, 7, 2.4); } S.push(ma(F, "#B98A55", { mat: 19, ferme: true })); [-1, 1].forEach(function (x) { [-1, 1].forEach(function (z) { S.push(bo(x * 36.5, 27, z * 27.5, 5, 56, 5, "#8A6038", { mat: 20 })); }); });
      S = S.concat(FAB.tas({ c: [0, 12, 0], r: 31, h: 33, ex: 1.15, ez: .88 }), [bo(0, 7, 0, 74, 12, 56, "#4A3322", { mat: TERRE })]); [["peau", -14, 34, -13], ["peau", 9, 39, -8], ["feuille", 20, 29, -13], ["feuille", -4, 41, 4], ["orange", 16, 31, -17], ["orange", -22, 27, -12], ["oeuf", 2, 36, -18], ["feuille", -10, 30, -21], ["oeuf", -5, 34, -17]].forEach(function (q, i) { S = S.concat(dechet(q[0], q[1], q[2], q[3], 1.15, i * 67, i)); }); return poser(S, o);
    },
    /* usine : ateliers de brique à toits en dents de scie, deux cheminées baguées */
    usine: function (o) {
      var S = [], F = [], V = [], T = [], i; S.push(bo(0, 21, 0, 110, 42, 62, "#B5694A", { mat: 12 }), bo(0, 2, 0, 114, 4, 66, "#8D8A84", { mat: 10 })); for (i = 0; i < 4; i++) { var x = -55 + i * 27.5; T.push([[x, 42, -31], [x, 42, 31], [x, 58, 31], [x, 58, -31]], [[x, 58, -32], [x, 58, 32], [x + 27.5, 42, 32], [x + 27.5, 42, -32]], [[x, 42, -31], [x, 58, -31], [x + 27.5, 42, -31]], [[x, 42, 31], [x + 27.5, 42, 31], [x, 58, 31]]); pave(V, x - .5, 50, 0, 1, 11, 54); }
      S.push(ma(T, "#8E979F", { double: true, mat: 9 }), ma(V, "#A9CDE0", { mat: VERNI })); V = []; for (i = 0; i < 5; i++) { pave(F, -44 + i * 17, 26, -31.4, 12, 16, 1); pave(V, -44 + i * 17, 26, -31.9, 10, 14, 1); } S.push(ma(F, "#E9E2D3", { ferme: true }), ma(V, "#2F4760", { mat: VERNI, ferme: true }), bo(43, 15, -31.6, 18, 26, 1.6, "#5B6672", { mat: 3 }), cy(76, 4, 6, 15, 40, "#C5CCD4", { mat: METAL }), to(76, 44, 6, [[15, 0], [9, 5], [0, 6]], "#AEB6BF", { mat: METAL }), tube([[55, 34, 6], [66, 34, 6]], 2, "#8E97A3", { mat: METAL }));
      [[-34, 128], [-8, 112]].forEach(function (q, k) { var h = q[1] - 40; S.push(to(q[0], 40, 12, [[7.4, 0], [5, h], [5.6, h], [5.6, h + 3], [3.8, h + 3]], "#D9D4CB", { n: 28 })); [.74, .9].forEach(function (u) { S.push(to(q[0], 40 + h * u, 12, [[7.45 - 2.4 * u, 0], [7.35 - 2.4 * u - .2, h * .075]], "#C4342B", { n: 28 })); }); if (o.fumee !== false) S = S.concat(panache(q[0], q[1] + 4, 12, 58, 4.4, 15, 20, "#55575C", "#A9ACB2", 34, 5 + k)); }); return poser(S, o);
    },
    /* thermomètre mural géant : planchette, tube, graduation ; n = niveau de 0 à 1 */
    thermogeant: function (o) { var S = [], F = [], i, n = o.n == null ? .72 : o.n; S.push(bo(0, 62, 2, 34, 124, 5, "#F4EFE2"), bo(0, 62, 4, 38, 128, 4, "#8A6038", { mat: 20 }), cy(0, 20, -3, 4, 92, "#E3EEF4", { op: .4 }), sp(0, 112, -3, 4, "#E3EEF4", { op: .4 }), cy(0, 20, -3, 2.7, 92 * n, "#D32F2F", { mat: VERNI }), sp(0, 16, -3, 8.4, "#D32F2F", { mat: VERNI, ombre: true })); for (i = 0; i <= 20; i++) [-1, 1].forEach(function (s) { pave(F, s * (i % 5 ? 8 : 9.5), 28 + i * 4, -.7, i % 5 ? 4 : 7, .8, .4); }); S.push(ma(F, "#2A2F38"), bo(-10, -6, 4, 4, 14, 4, "#6B4B30"), bo(10, -6, 4, 4, 14, 4, "#6B4B30")); return poser(S, o); },
    /* mât et drapeau du Cameroun, flottant */
    drapeau: function (o) { var h = o.h || 110, S = [cy(0, 0, 0, 1.6, h, "#D5DAE1", { mat: METAL }), sp(0, h + 1.5, 0, 2.6, "#E0B04A", { mat: METAL }), to(0, 0, 0, [[9, 0], [9, 4], [6, 4], [6, 8], [2, 8]], "#CFC5B5")], L = 54, K = 36, F = [[], [], []], n = 24, p = function (u, v) { return [1.6 + u * L * .97, h - 3 - v * K - u * 3, 5 * u * Math.sin(u * 7.5 + v * .8)]; }, i, j; for (i = 0; i < n; i++) for (j = 0; j < 6; j++) F[Math.floor(i * 3 / n)].push([p(i / n, j / 6), p((i + 1) / n, j / 6), p((i + 1) / n, (j + 1) / 6), p(i / n, (j + 1) / 6)]);
      ["#007A5E", "#CE1126", "#FCD116"].forEach(function (c, k) { S.push(ma(F[k], c, { double: true, mat: 14 })); }); [-.45, .45].forEach(function (e) { var P = [], G = [], m = p(.5, .5); for (i = 0; i < 10; i++) { var t = i * PI / 5, R = i % 2 ? 2.4 : 6; P.push([(Math.sin(t) * R) / (L * .97), -Math.cos(t) * R / K]); } var pt = function (q) { var r = p(.5 + q[0], .5 + q[1]); r[2] += e; return r; }; for (i = 0; i < 10; i++) G.push([pt([0, 0]), pt(P[i]), pt(P[(i + 1) % 10])]); S.push(ma(G, "#FCD116", { double: true, mat: 14 })); }); return poser(S, o); },
    /* caniveau de béton à ciel ouvert, l de long, eau sale au fond ; c = centre, au niveau du sol */
    caniveau: function (o) { var l = o.l, S = []; [-1, 1].forEach(function (s) { S.push(bo(0, -5, s * 9, l, 13, 3, "#B4B0A8", { mat: 14 })); }); S.push(bo(0, -11.5, 0, l, 2, 18, "#8E8A82"), bo(0, -7.2, 0, l, 1.6, 15, "#5D6B52", { mat: VERNI })); return poser(S, o); },

    /* ── vie quotidienne ── */
    /* moto-taxi ; avant vers −x, 84 de long ; conducteur et passager en option */
    moto: function (o) {
      var C = o.coul || "#B3262B", N = "#1B1D21", S = [], i; [-29, 27].forEach(function (x) { S.push(to(x, 13, -2.6, [[9.6, 0], [12, .4], [13, 2.6], [12, 4.8], [9.6, 5.2], [9.6, 0]], N, { axe: "z", mat: GOMME, n: 36 }), to(x, 13, -2, [[8.6, 0], [9.8, 0], [9.8, 4], [8.6, 4], [8.6, 0]], "#C9D0D8", { axe: "z", mat: METAL, n: 36 }), cy(x, 13, -3, 2, 6, "#9AA3AD", { axe: "z", mat: METAL })); var F = []; for (i = 0; i < 14; i++) { var t = i * PI / 7; F.push([[x, 13, 0], [x + 9 * Math.cos(t - .025), 13 + 9 * Math.sin(t - .025), i % 2 ? 1 : -1], [x + 9 * Math.cos(t + .025), 13 + 9 * Math.sin(t + .025), i % 2 ? 1 : -1]]); } S.push(ma(F, "#C9D0D8", { double: true })); });
      [-3.6, 3.6].forEach(function (z) { S.push(tube([[-29, 13, z], [-24, 26, z], [-19, 40, z]], 1.1, "#C9D0D8", { mat: METAL }), tube([[27, 13, z], [18, 27, z]], 1.4, "#C9D0D8", { mat: METAL }), tube([[27, 13, z], [4, 14, z]], 1.2, N)); });
      S.push(tube([[-19, 38, 0], [-8, 26, 0], [-4, 13, 0], [8, 12, 0]], 1.5, N), tube([[-18, 37, 0], [0, 31, 0], [22, 29, 0]], 1.5, N), sp(-3, 18, 0, [7, 6.4, 5], "#8B939D", { mat: METAL }), to(-7, 22, 0, [[3.8, 0], [4.6, 1], [3.8, 2], [4.6, 3], [3.8, 4], [4.6, 5], [3.4, 6]], "#A9B1BB", { mat: METAL }), tube([[-9, 18, -4], [-6, 10, -6], [8, 10, -6.4], [32, 14, -6.4]], [1.1, 1.3, 1.6, 2.2], "#C9D0D8", { mat: METAL }));
      S.push(sp(-7.5, 36, 0, [10.5, 5.6, 5.4], C, { mat: VERNI }), ma([[[26, 31, -4], [26, 31, 4], [38, 34, 3], [38, 34, -3]], [[26, 27, -4], [26, 31, -4], [38, 34, -3]], [[26, 27, 4], [38, 34, 3], [26, 31, 4]]], C, { double: true, mat: VERNI }), sp(38, 32, 0, [1.6, 2, 3], "#D32F2F", { mat: VERNI }), peau([[2, 35, 34], [5, 40, 38.4], [16, 36, 36], [36, 35, 37]].map(function (q) { var P = []; for (var k = 0; k < 12; k++) { var t = k * PI / 6; P.push([q[0], q[1] - 1.5 + 2.4 * Math.sin(t), 5 * Math.cos(t)]); } return P; }), "#22242A", { mat: GOMME, double: true }));
      S.push(sp(-24, 41, 0, [4, 4.6, 4.6], N), cy(-28.4, 41, 0, 3.8, 1.4, "#FFF4D0", { axe: "x", mat: VERNI }), tube([[-15, 47, -12], [-19, 44.6, -5], [-19, 44.6, 5], [-15, 47, 12]], [.9, .9, .9, .9], "#C9D0D8", { mat: METAL }), ma([[[-40, 22, -2.8], [-40, 22, 2.8], [-29, 27, 2.8], [-29, 27, -2.8]], [[-29, 27, -2.8], [-29, 27, 2.8], [-18, 23, 2.8], [-18, 23, -2.8]]], C, { double: true, mat: VERNI }));
      if (o.conducteur !== false) { S = S.concat(H.tourne(FABR("personne", { c: [6, 12.5, 0], t: .74, assis: true, bras: "tend", habit: "#F08A1E", bas: "#2C3E66" }), 6, 0, 90)); S.push(sp(6, 47.5, 0, [5.8, 5.4, 5.4], "#1E499B", { mat: VERNI }), ma([[[.8, 45, -4], [.8, 45, 4], [2, 48.6, 4], [2, 48.6, -4]]], "#22324A", { double: true, mat: VERNI })); }
      if (o.passager) S = S.concat(H.tourne(FABR("personne", { c: [21, 14, 0], t: .72, assis: true, habit: "#F4F6F9", bas: "#24407A", chignon: true }), 21, 0, 90)); return poser(S, o);
    },
    /* étal du marché : table, parasol, régimes de plantains, tas de tomates, bassines ; vendeuse derrière */
    etal: function (o) {
      var S = FAB.grandetable({ c: [0, 0, 0], l: 96, p: 40, h: 34 }), g = des(5), i, k; var V = [[], []], n = 16, R = 62, y = 96; for (i = 0; i < n; i++) { var p = function (j, r) { var t = 2 * PI * j / n; return [8 + Math.cos(t) * r, y + 17 * (1 - r * r / (R * R)), 12 + Math.sin(t) * r]; }; for (k = 0; k < 4; k++) V[i % 4 < 2 ? 0 : 1].push([p(i, R * k / 4), p(i, R * (k + 1) / 4), p(i + 1, R * (k + 1) / 4), p(i + 1, R * k / 4)]); V[i % 4 < 2 ? 0 : 1].push([p(i, R), p(i + 1, R), p(i + 1, R).map(function (v, a) { return a === 1 ? v - 6 : v; }), p(i, R).map(function (v, a) { return a === 1 ? v - 6 : v; })]); }
      S.push(ma(V[0], o.parasol || "#C9362E", { double: true, mat: 14 }), ma(V[1], "#F6EFDC", { double: true, mat: 14 }), cy(8, 0, 26, 1.5, 114, "#D5DAE1", { mat: METAL }), bo(0, 34.6, 0, 97, .8, 41, "#E9D9B0"));
      /* régimes de plantains : doigts en couronnes autour de la hampe */
      [[-36, -4], [-20, 6]].forEach(function (q) { S.push(tube([[q[0], 36, q[1]], [q[0] + 2, 60, q[1]]], [1.6, 1.2], "#7C8F3A", { mat: 4 })); for (var l = 0; l < 4; l++) for (var d = 0; d < 7; d++) { var t = d * .9 + l * .4, C = Math.cos(t), Z = Math.sin(t), r = 7.4 - l * .9, Y = 38 + l * 5.4; S.push(tube([[q[0] + C * 1.6, Y, q[1] + Z * 1.6], [q[0] + C * r * .75, Y + .6, q[1] + Z * r * .75], [q[0] + C * r, Y + 5, q[1] + Z * r]], [1.1, 1.9, .5], (d + l) % 4 ? "#6F9A34" : "#C9B53A", { n: 7 })); } });
      [[-2, -8], [13, -8]].forEach(function (q) { [[0, 0, 0], [5, 0, 0], [-5, 0, 0], [0, 0, 5], [0, 0, -5], [2.6, 4, 2], [-2.6, 4, 0], [2, 4, -3], [0, 7.4, 0]].forEach(function (d) { S.push(sp(q[0] + d[0], 37.6 + d[1], q[1] + d[2], 2.9, g() > .2 ? "#D83A22" : "#E8702A", { mat: VERNI, n: 14 })); }); });
      S.push(to(34, 35, -4, [[0, 0], [8, 0], [12, 8], [12.8, 8], [12.6, 9], [11.4, 8.6], [8, 1.4], [0, 1.4]], "#2C6FB5", { mat: VERNI, double: true })); for (i = 0; i < 16; i++) { var t = i * 2.4, d = 9 * Math.sqrt((i + .5) / 16); S.push(sp(34 + d * Math.cos(t), 43 + 3 * (1 - d / 9), -4 + d * Math.sin(t), [2.6, 1.8, 1.8], i % 3 ? "#D9A441" : "#C98A2C", { n: 10 })); }
      if (o.vendeuse !== false) S = S.concat(FABR("personne", { c: [4, 0, 34], t: .96, robe: true, habit: "#1E7A52", coiffe: "foulard", foulard: "#E0A02A" })); return poser(S, o);
    },
    /* zébu du Nord : bosse, cornes en lyre ; tête vers −x */
    zebu: function (o) {
      var S = [], C = o.coul || "#E9E1D2", D = hex(rvb(C).map(function (v) { return v * .72; })); function an(x, y, ry, rz, z) { var P = []; for (var k = 0; k < 20; k++) { var t = 2 * PI * k / 20; P.push([x, y + ry * Math.sin(t), (z || 0) + rz * Math.cos(t)]); } return P; }
      S.push(peau([an(31, 40, 3, 3), an(29, 40, 8, 7), an(20, 39, 11, 9.4), an(6, 37, 12, 10.6), an(-8, 38, 12.4, 10), an(-18, 41, 12, 8), an(-26, 46, 9, 5.4), an(-33, 51, 6.6, 4.4), an(-38, 54, 5, 3.6)], C, { mat: 14, double: true }), sp(-13, 53.5, 0, [7.4, 6.4, 5], C, { mat: 14 }));
      S.push(H.tuyau(H.lisse([[-35, 57, 0], [-41, 54.5, 0], [-47, 49, 0], [-52, 44.6, 0]]), [3, 4.4, 4.8, 4.2, 3.7, 3.2, 2.4], C, { n: 14, mat: 14 }), sp(-52, 44.4, 0, [2, 2.4, 2.7], "#3A2E2A"), ma([[[-20, 32, 0], [-30, 40, 0], [-36, 48, 0], [-29, 36, 0], [-20, 25, 0]]], D, { double: true, mat: 14 }));
      [-1, 1].forEach(function (s) { S.push(sp(-43, 54, s * 3.6, .9, "#120D0B"), ma([[[-37.5, 56, s * 3.4], [-34, 55, s * 11], [-37, 52, s * 9.6]]], D, { double: true }), H.tuyau(H.lisse([[-37.4, 59, s * 2.4], [-36, 64, s * 8], [-36, 72, s * 10.6], [-38, 81, s * 7]]), [1.7, 1.6, 1.5, 1.3, 1.1, .8, .2], "#4A4038", { n: 9 }));
        [[-18, 0, 1], [23, 1, 0]].forEach(function (q) { var x = q[0] + s * 2.2, z = s * 5.4; S.push(H.tuyau(H.lisse([[x, 33, z], [x + (q[1] ? 2.4 : 0), 20, z], [x + (q[1] ? -1 : .6), 13, z], [x, 3, z]]), [5, 3.6, 2.4, 2.1, 1.9, 1.6, 1.5], C, { n: 11, mat: 14 }), to(x - .6, 0, z, [[2.4, 0], [2, 3.4]], "#2C2420", { n: 10 }), cy(x - .6, 0, z, 2.3, .6, "#2C2420", { n: 10 })); }); });
      S.push(H.tuyau(H.lisse([[31, 44, 0], [34, 36, 1], [33.4, 24, 1.4], [33.8, 17, 1.4]]), [1.1, .9, .8, .7, .7, 1.6, .3], D, { n: 7 })); return poser(S, o);
    },
    /* poteau électrique en bois, traverse et isolateurs */
    poteau: function (o) { var h = o.h || 120, S = [tube([[0, 0, 0], [0, h, 0]], [2.6, 1.8], "#6E5138", { mat: 4, n: 12 }), bo(0, h - 9, 0, 3, 3, 30, "#5B4430"), cy(3.4, 26, 0, .1, .1, "#000000")]; S.pop(); [-12, 0, 12].forEach(function (z) { S.push(to(0, h - 7.5, z, [[1.2, 0], [1.9, 1.4], [1.2, 2.4], [1.9, 3.6], [.8, 5]], "#E9EDF1", { n: 12 })); }); return poser(S, o); },
    /* tableau noir et craie ; texte figuré par des lignes */
    tableau: function (o) { var S = [bo(0, 62, 0, 130, 58, 2, "#22382F", { mat: 14 })], F = [], G = [], i; [[0, 92, 136, 4], [0, 32, 136, 4]].forEach(function (q) { pave(F, q[0], q[1], -.6, q[2], q[3], 4); }); [-66, 66].forEach(function (x) { pave(F, x, 62, -.6, 4, 60, 4); }); pave(F, 0, 30, -4, 100, 1.6, 8); for (i = 0; i < 5; i++) pave(G, -22 + (i ? 0 : 14), 82 - i * 9, -1.4, i ? 62 - (i * 13) % 24 : 50, i ? .9 : 1.5, .3); S.push(ma(F, "#9A6233", { ferme: true, mat: 19 }), ma(G, "#EDF1EE"), cy(-20, 31, -5, .7, 6, "#FFFFFF", { axe: "x" })); return poser(S, o); },
    /* table-banc d'écolier à deux places */
    tablebanc: function (o) { var S = [], F = [], G = []; pave(F, 0, 34, -8, 84, 3, 24, .1); pave(F, 0, 20, 20, 84, 2.6, 15); pave(F, 0, 25, -7, 78, 1.6, 18); [-1, 1].forEach(function (x) { pave(G, x * 36, 17, -8, 4, 33, 4); pave(G, x * 36, 10, 20, 4, 20, 4); pave(G, x * 36, 6, 6, 4, 4, 30); }); S.push(ma(F, "#B07A45", { mat: 19, ferme: true }), ma(G, "#7E5130", { mat: 20, ferme: true }), bo(-18, 36.6, -8, 13, 1, 17, "#F5F3EA"), bo(20, 36.8, -8, 12, 1.6, 16, "#2C6FB5")); return poser(S, o); },

    /* ── classe et secours ── */
    /* table de bois massive, 4 pieds ; l × p, h = hauteur du plateau */
    grandetable: function (o) { var l = o.l || 150, p = o.p || 84, h = o.h || 72, S = [bo(0, h - 3, 0, l, 6, p, "#A9713F", { mat: 19 })], F = []; [-1, 1].forEach(function (x) { [-1, 1].forEach(function (z) { pave(F, x * (l / 2 - 7), (h - 6) / 2, z * (p / 2 - 7), 9, h - 6, 9); }); pave(F, x * (l / 2 - 7), h - 11, 0, 5, 10, p - 22); }); pave(F, 0, h - 11, p / 2 - 7, l - 22, 10, 5); S.push(ma(F, "#7E5130", { mat: 20, ferme: true })); return poser(S, o); },
    /* élève accroupi qui protège sa tête, tourné vers −x */
    eleveabri: function (o) {
      var K = O.fab.personne({ c: [0, 0, 0], buste: true, bras: "tete", habit: o.habit || "#F4F6F9", peau: "#7A4A2E" }); K = H.tourne(K, 0, 0, 90); K = H.incline(K, o.penche || 62); K = K.map(function (p) { return H.deplace(p, [34, 4, 0]); });
      var B = "#24407A", P = "#7A4A2E"; [-1, 1].forEach(function (s) { K.push(tube(H.lisse([[2, 21, s * 4], [-5, 15, s * 5.4], [-13, 6, s * 5.8]]), [5.4, 5.4, 5.2, 4.8, 4.2], B, { n: 14 }), tube(H.lisse([[-13, 5.4, s * 5.8], [-3, 4, s * 5.6], [9, 3.4, s * 5.4]]), [3.8, 3.6, 3.2, 2.8, 2.3], P, { n: 12 }), sp(13, 3, s * 5.4, [5, 2.4, 2.4], "#2A2320")); }); K.push(sp(3, 21, 0, [8, 7.4, 9], B)); return poser(K, o);
    },
    /* fenêtre à nacos dans son mur : l × h, baie sombre, lames de verre */
    nacos: function (o) { var l = o.l || 90, h = o.h || 70, y = o.y || 60, S = [], F = [], i; [-1, 1].forEach(function (s) { pave(F, s * l / 2, y, 0, 4, h + 4, 6); }); pave(F, 0, y, 0, 3, h, 6); pave(F, 0, y + h / 2, 0, l + 4, 4, 6); pave(F, 0, y - h / 2, -2, l + 10, 4, 11); S.push(ma(F, "#8A6038", { mat: 20, ferme: true }), bo(0, y, 3, l, h, 1, "#BFE0F2")); F = []; var n = Math.round(h / 9); for (i = 0; i < n; i++) [-1, 1].forEach(function (s) { pave(F, s * l / 4, y - h / 2 + 5.5 + i * (h - 7) / (n - 1), -1.6, l / 2 - 5, .8, 9.4, -.75); }); S.push(ma(F, "#9CCBE4", { mat: VERNI, op: .72, ferme: true })); return poser(S, o); },
    /* trousse de secours, bouteille d'eau, lampe torche */
    kit: function (o) { var S = [peau([rr(50, 26, 4, 0, 0, 0), rr(52, 28, 4, 0, 2, 0), rr(52, 28, 4, 0, 30, 0), rr(48, 24, 4, 0, 33, 0)], "#1F8A4C", { mat: VERNI }), bo(0, 18, 0, 52.6, 1, 28.6, "#12603A"), bo(0, 13, -14.3, 17, 5.4, .8, "#FFFFFF"), bo(0, 13, -14.4, 5.4, 17, .8, "#FFFFFF"), tube([[-10, 32, 0], [-10, 39, 0], [10, 39, 0], [10, 32, 0]], 1.6, "#22262D"), bo(-15, 24, -14.4, 6, 6, 1.4, "#D5DAE1", { mat: METAL }), bo(15, 24, -14.4, 6, 6, 1.4, "#D5DAE1", { mat: METAL })]; S = S.concat(dechet("eau", 42, 0, 2, 2.3, 0, 0)); S.push(cy(-62, 4.6, -12, 3.4, 20, "#C62828", { axe: "x", mat: VERNI }), to(-67, 4.6, -12, [[5.4, 0], [5.4, 3], [3.4, 6]], "#C62828", { axe: "x" }), cy(-67.4, 4.6, -12, 4.6, .8, "#FFF4C2", { axe: "x", mat: ECLAT })); return poser(S, o); },

    /* ── blocs-diagrammes ── */
    /* volcan en coupe : c = centre au niveau de la plaine ; le lecteur voit la section */
    volcan: function (o) {
      var c = o.c, S = [], x0 = c[0] - 230, x1 = c[0] + 230, z0 = c[2] - 60, z1 = c[2] + 150, bas = c[1] - 92, X = c[0] - 45, Zc = z0, HH = 122, R = 158, y0 = c[1], k, F, i, n = 96;
      function cone(x, z) { var d = Math.hypot(x - X, z - Zc), u = Math.max(0, 1 - d / R), h = HH * Math.pow(u, 1.55), rc = 17; if (d < rc) h = Math.min(h, HH * Math.pow(1 - rc / R, 1.55) - 13 * (1 - Math.pow(d / rc, 2))); return h; }
      function ravin(x, z) { var t = Math.atan2(z - Zc, x - X), d = Math.hypot(x - X, z - Zc), u = 1 - d / R; return u > 0 ? (brr(t * 7 + 20, d * .012) - .5) * 15 * Math.min(1, u * 5) * Math.min(1, (d - 14) / 26 > 0 ? (d - 14) / 26 : 0) : 0; }
      function h(x, z) { var d = Math.hypot(x - X, z - Zc); return y0 + cone(x, z) + ravin(x, z) * Math.min(1, (z - z0) / 14) + (brr(x * .02 + 3, z * .02 + 3) - .5) * 5 * pas(R * .8, R * 1.1, d) * Math.min(1, (z - z0) / 10); }
      S = S.concat(terrain({ x0: x0, x1: x1, z0: z0, z1: z1, nx: n, nz: 44, bas: bas, h: h, couches: [[5, "#4F3A26"], [26, "#8F6D4C"], [34, "#7C6455"], [999, "#6A5A54"]], teinte: function (x, y, z) { var u = (y - y0) / HH, b = brr(x * .05, z * .05); return mix(mix(mix([86, 132, 60], [122, 150, 70], b), [96, 78, 62], pas(.12, .42, u + (b - .5) * .3)), [66, 58, 56], pas(.45, .85, u + (b - .5) * .25)); } }));
      /* section du cône : coulées et cendres en alternance, parallèles aux pentes */
      var L = ["#6B4A3A", "#A07A5C", "#5A4038", "#B08A66", "#664636", "#9A7356"], N = L.length; for (k = 0; k < N; k++) { F = []; for (i = 0; i < n; i++) { var p = function (j, q) { var x = X - R + 2 * R * j / n, b = cone(x, z0), g = Math.abs(x - X) < 22 ? HH * Math.pow(1 - 22 / R, 1.55) : b; return [x, y0 + Math.min(b, (k || q === 0 && k ? g : b) * 1) * (1 - q / N) - q * 1.2 * (b > 0 ? 1 : 0), z0 - .9]; }; if (cone(X - R + 2 * R * i / n, z0) + cone(X - R + 2 * R * (i + 1) / n, z0) > .4) F.push([p(i, k), p(i + 1, k), p(i + 1, k + 1), p(i, k + 1)]); } S.push(ma(F, L[k], { mat: TERRE, double: true })); }
      /* chambre magmatique et cheminée, incandescentes, bordées de roche cuite */
      function tache(kx, ky, e, col, chaud) { var P = [], G = [], m = 48, cx = X, cy0 = bas + 38; for (var i = 0; i < m; i++) { var t = 2 * PI * i / m; P.push([cx + Math.cos(t) * kx * (1 + .1 * Math.sin(3 * t + 1) + .05 * Math.sin(5 * t)), cy0 + Math.sin(t) * ky * (1 + .1 * Math.sin(2 * t)), z0 - e]); } for (i = 0; i < m; i++) for (var r = 0; r < 4; r++) { var s = function (p, u) { return [cx + (p[0] - cx) * u, cy0 + (p[1] - cy0) * u, p[2]]; }; G.push([s(P[i], r / 4), s(P[(i + 1) % m], r / 4), s(P[(i + 1) % m], (r + 1) / 4), s(P[i], (r + 1) / 4)]); } S.push(ma(G, col, chaud ? { mat: ECLAT, double: true, teintes: function (p) { var d = Math.hypot((p[0] - cx) / kx, (p[1] - cy0) / ky); return mix([255, 214, 92], [222, 62, 18], pas(.15, 1, d + (br(p[0] * .1, p[1] * .1) - .5) * .5)); } } : { mat: TERRE, double: true })); }
      function conduit(w, e, col, chaud) { var y1 = y0 + HH * Math.pow(1 - 17 / R, 1.55) - 11, yb = bas + 50, G = []; for (var i = 0; i < 16; i++) { var q = function (u) { var y = yb + (y1 - yb) * u, l = w * (1.35 - .55 * u + .1 * Math.sin(u * 14)) + (u > .92 && chaud ? (u - .92) * 70 : 0), x = X + 3 * Math.sin(u * 6) * (1 - u); return [[x - l, y, z0 - e], [x, y, z0 - e], [x + l, y, z0 - e]]; }, A = q(i / 16), B = q((i + 1) / 16); G.push([A[0], A[1], B[1], B[0]], [A[1], A[2], B[2], B[1]]); } S.push(ma(G, col, chaud ? { mat: ECLAT, double: true, teintes: function (p) { return mix([255, 196, 70], [232, 84, 22], Math.min(1, Math.abs(p[0] - X) / w)); } } : { mat: TERRE, double: true })); }
      tache(82, 31, 1.6, "#4A2A20"); conduit(9.5, 1.8, "#4A2A20"); tache(74, 25, 2.4, "#E8541C", true); conduit(5.4, 2.6, "#F2701E", true);
      /* lac de lave du cratère et coulée sur le flanc droit */
      var W0 = [[X + 13, Zc + 7], [X + 30, Zc + 12], [X + 55, Zc + 17], [X + 80, Zc + 30], [X + 104, Zc + 34], [X + 128, Zc + 46], [X + 150, Zc + 50]]; S.push(ruban(W0, function (t) { return 11 + 13 * t; }, h, "#3A2622", { mat: TERRE, ep: 2.2 }), ruban(W0, function (t) { return 6.5 + 7 * t * (1.2 - t); }, h, "#FF6A1C", { mat: ECLAT, ep: 3.6, teintes: function (p) { return mix([255, 190, 60], [214, 48, 16], pas(10, 170, p[0] - X) + (br(p[0] * .13, p[2] * .13) - .5) * .7); } }));
      S = S.concat(panache(X, y0 + HH * .86, Zc + 10, 92, 9, 36, 34, "#3B3A3D", "#A5A5A9", 60, 4)); var g = des(17); for (i = 0; i < 12; i++) S.push(sp(X + (g() - .5) * 62, y0 + HH * .9 + g() * 34, Zc + 6 + (g() - .5) * 26, 1.4 + g() * 1.6, "#FF7A22", { mat: ECLAT, n: 10 }));
      /* village menacé au pied du volcan : maisons de tôle, case, arbres, piste */
      if (o.village !== false) {
        var ps = function (x, z) { return [c[0] + x, h(c[0] + x, c[2] + z) - 1.2, c[2] + z]; }; S = S.concat(FABR("maison", { c: ps(166, 14), l: 56, p: 32, h: 20, toit: "#9A5A44" }), FABR("maison", { c: ps(138, 92), l: 50, p: 30, h: 19, toit: "#8E979F", mur: "#E9D2A4" }), FABR("case", { c: ps(196, 70), r: 13, h: 15, jarre: false }));
        [[112, 118, 34], [208, 112, 38], [214, 30, 32], [-190, 60, 40], [-206, 104, 34], [-150, 122, 36], [60, 132, 32]].forEach(function (q, i) { S = S.concat(FABR("arbre", { c: ps(q[0], q[1]), h: q[2], g: i + 2 })); }); S.push(ruban([[c[0] + 122, c[2] - 58], [c[0] + 146, c[2] - 26], [c[0] + 150, c[2] + 40], [c[0] + 172, c[2] + 56], [c[0] + 229, c[2] + 52]], 9, h, "#B08050", { mat: TERRE, ep: 1 }));
      }
      return S;
    },
    /* bloc de paysage : océan à gauche, plaine, rivière, montagne à droite */
    littoral: function (o) {
      var c = o.c, y0 = c[1], x0 = c[0] - 235, x1 = c[0] + 235, z0 = c[2] - 105, z1 = c[2] + 115, S, riv = function (x) { return c[2] - 28 + 26 * Math.sin((x - c[0]) * .028 + .6) * pas(-150, 60, x - c[0]) ; };
      function h(x, z) { var X = x - c[0], Z = z - c[2], b = brr(X * .017 + 11, Z * .017 + 11), m = pas(20, 175, X) * (62 + 78 * Math.exp(-Math.pow((X - 165) / 52, 2) - Math.pow((Z - 22) / 62, 2))) * (.72 + .56 * b), s = pas(-85, -145, X + 14 * Math.sin(Z * .035)) * -30, y = 5 + (b - .5) * 5 + m * pas(-140, 40, Z) * .94 + m * .06; y = y * pas(-160, -92, X + 14 * Math.sin(Z * .035)) + s; var d = Math.abs(z - riv(x)), v = pas(20, 4, d) * pas(-150, -110, X); return y0 + y - v * Math.min(3.4 + m * .05, 7); }
      S = terrain({ x0: x0, x1: x1, z0: z0, z1: z1, nx: 84, nz: 42, bas: y0 - 44, h: h, couches: [[5, "#5B4028"], [14, "#A06D3C"], [999, "#8D7B68"]], teinte: function (x, y, z) { var Y = y - y0, b = brr(x * .045, z * .045), v = mix(mix([72, 128, 52], [116, 154, 70], b), [48, 98, 48], pas(14, 40, Y) * .7); v = mix([224, 200, 146], v, pas(2.2, 5.2, Y + (b - .5) * 2)); return mix(v, [122, 106, 90], pas(72, 118, Y + (b - .5) * 34)); } });
      S.push(ma([[[x0, y0, z0], [x0, y0, z1], [c[0] - 84, y0, z1], [c[0] - 84, y0, z0]]], "#2E8FC0", { mat: 5, double: true }), ma((function () { var F = [], i; for (i = 0; i < 24; i++) { var u = x0 + i * 6.3, v = u + 6.3, a0 = Math.min(y0, h(u, z0)), b0 = Math.min(y0, h(v, z0)); F.push([[u, a0, z0 - .6], [v, b0, z0 - .6], [v, y0, z0 - .6], [u, y0, z0 - .6]]); a0 = Math.min(y0, h(u, z1)); b0 = Math.min(y0, h(v, z1)); F.push([[u, a0, z1 + .6], [v, b0, z1 + .6], [v, y0, z1 + .6], [u, y0, z1 + .6]]); } for (i = 0; i < 20; i++) { var p = z0 + i * 11, q = p + 11; F.push([[x0 - .6, Math.min(y0, h(x0, p)), p], [x0 - .6, Math.min(y0, h(x0, q)), q], [x0 - .6, y0, q], [x0 - .6, y0, p]]); } return F; })(), "#2478A8", { double: true, mat: VERNI }));
      var P = [], i; for (i = 0; i <= 12; i++) { var x = c[0] - 122 + i * 21; P.push([x, riv(x)]); } S.push(ruban(P, function (t) { return 11 - 7 * t; }, function (x, z) { return Math.max(y0 + .1, h(x, riv(x)) + .9); }, "#3C97CB", { mat: 5, ep: .5 }));
      [[-30, 50, 40], [-48, 76, 36], [-8, 84, 44], [22, 62, 40], [12, 34, 34], [-62, 30, 30], [40, 88, 42], [66, 72, 36], [88, 96, 34]].forEach(function (q, i) { S = S.concat(FABR("arbre", { c: [c[0] + q[0], h(c[0] + q[0], c[2] + q[1]) - 1, c[2] + q[1]], h: q[2], g: i + 2 })); }); S = S.concat(FABR("cocotier", { c: [c[0] - 84, h(c[0] - 84, c[2] + 58) - 1, c[2] + 58], h: 46, pente: -8 }), FABR("cocotier", { c: [c[0] - 78, h(c[0] - 78, c[2] - 62) - 1, c[2] - 62], h: 40, pente: -7 })); return S;
    },
    /* dorsale océanique : deux plaques qui s'écartent, magma au centre ; continents aux deux bouts */
    dorsale: function (o) {
      var c = o.c, y0 = c[1], S = [], z0 = c[2] - 95, z1 = c[2] + 95, bas = y0 - 74, E = 26;
      function fond(X) { var d = Math.abs(X); return y0 - 26 + 17 * Math.exp(-Math.pow(d / 62, 1.3)) - 9 * Math.exp(-Math.pow(d / 9, 2)) + 50 * pas(150, 192, d); }
      [-1, 1].forEach(function (s) {
        var ec = [s * E, 0, 0], x0 = s < 0 ? c[0] - 232 : c[0] + 5, x1 = s < 0 ? c[0] - 5 : c[0] + 232, h = function (x, z) { var X = x - c[0], d = Math.abs(X); return fond(X) + (brr(X * .03 + 7 * s, z * .03) - .5) * (4 + 10 * pas(170, 200, d)) + 3 * Math.sin(X * .5) * Math.exp(-Math.pow(d / 70, 2)) * .8; };
        terrain({ x0: x0, x1: x1, z0: z0, z1: z1, nx: 46, nz: 30, bas: bas + 36, h: h, couches: [[5, "#4A443F"], [15, "#6C6058"], [999, "#8A5C44"]], teinte: function (x, y, z) { var X = Math.abs(x - c[0]), b = brr(x * .05, z * .05), v = mix([86, 80, 78], [112, 104, 96], b); v = mix(v, [206, 186, 142], pas(138, 164, X)); return mix(v, mix([64, 124, 54], [122, 154, 74], b), pas(y0 + .5, y0 + 5, y)); } }).forEach(function (p) { p.ec = ec; S.push(p); });
        /* océan translucide au-dessus du fond */
        var e0 = s < 0 ? c[0] - 176 : c[0] + 1, F = [], i, n = 26, X = function (i) { return c[0] + s * (1 + 175 * i / n); }; for (i = 0; i < n; i++) [[z0, -.4], [z1, .4]].forEach(function (z) { F.push([[X(i), Math.min(y0, h(X(i), z[0])), z[0] + z[1]], [X(i + 1), Math.min(y0, h(X(i + 1), z[0])), z[0] + z[1]], [X(i + 1), y0, z[0] + z[1]], [X(i), y0, z[0] + z[1]]]); }); F.push([[X(0), y0, z0], [X(0), y0, z1], [X(n), y0, z1], [X(n), y0, z0]]); S.push(ma(F, "#3B9BD0", { op: .34, double: true, ec: ec }));
        for (i = 0; i < 6; i++) { var x = c[0] + s * (196 + (i % 3) * 13), z = c[2] - 66 + i * 27; FABR("arbre", { c: [x, h(x, z) - 1, z], h: 24 + (i % 3) * 5, g: i + 3 }).forEach(function (p) { p.ec = ec; S.push(p); }); }
        fleche({ p: [[c[0] + s * 40, y0 + 22, c[2] - 60], [c[0] + s * 128, y0 + 22, c[2] - 60]], r: 4, coul: "#1E63C8" }).forEach(function (p) { p.ec = ec; S.push(p); });
      });
      /* manteau : chaud au centre, courants montants */
      var G = [], nx = 40, i, j; for (i = 0; i < nx; i++) for (j = 0; j < 5; j++) { var p = function (i, j) { return [c[0] - 232 + 464 * i / nx, bas + 36 * j / 5, z0]; }; G.push([p(i + 1, j), p(i, j), p(i, j + 1), p(i + 1, j + 1)]); G.push([p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)].map(function (q) { return [q[0], q[1], z1]; })); } for (i = 0; i < nx; i++) { var q = function (i, z, y) { return [c[0] - 232 + 464 * i / nx, y, z]; }; G.push([q(i, z0, bas + 36), q(i, z1, bas + 36), q(i + 1, z1, bas + 36), q(i + 1, z0, bas + 36)]); } [-1, 1].forEach(function (s) { G.push([[c[0] + s * 232, bas, z0], [c[0] + s * 232, bas, z1], [c[0] + s * 232, bas + 36, z1], [c[0] + s * 232, bas + 36, z0]]); });
      S.push(ma(G, "#D9502A", { mat: TERRE, double: true, teintes: function (p) { return mix([255, 158, 54], [188, 60, 32], pas(10, 150, Math.abs(p[0] - c[0]) + (brr(p[0] * .03, p[1] * .05 + p[2] * .03) - .5) * 80)); } }));
      /* magma qui remonte dans la fente */
      G = []; for (i = 0; i < 12; i++) { var u = i / 12, v = (i + 1) / 12, w = function (u) { return 26 * Math.pow(1 - u, 1.7) + 4.6; }, Y = function (u) { return bas + 30 + (y0 - 19 - bas - 30) * u; }; [z0 - 1, z1 + 1].forEach(function (z) { G.push([[c[0] - w(u), Y(u), z], [c[0] + w(u), Y(u), z], [c[0] + w(v), Y(v), z], [c[0] - w(v), Y(v), z]]); }); [-1, 1].forEach(function (s) { G.push([[c[0] + s * w(u), Y(u), z0 - 1], [c[0] + s * w(u), Y(u), z1 + 1], [c[0] + s * w(v), Y(v), z1 + 1], [c[0] + s * w(v), Y(v), z0 - 1]]); }); } G.push([[c[0] - 4.6, y0 - 19, z0 - 1], [c[0] - 4.6, y0 - 19, z1 + 1], [c[0] + 4.6, y0 - 19, z1 + 1], [c[0] + 4.6, y0 - 19, z0 - 1]]);
      S.push(ma(G, "#FF7A1E", { mat: ECLAT, double: true, teintes: function (p) { return mix([255, 214, 92], [240, 92, 24], Math.abs(p[0] - c[0]) / 22 + (br(p[0] * .1, p[2] * .08 + p[1] * .1) - .5) * .6); } })); return S;
    },
    /* mare qui se retire : eau, vase, croûte craquelée */
    mare: function (o) { var c = o.c, S = [], r = o.r || 46, e = .62, D = function (R, y, col, q) { var P = [], k; for (k = 0; k < 40; k++) { var t = 2 * PI * k / 40, m = R * (1 + .1 * Math.sin(3 * t + 1) + .07 * Math.sin(5 * t + 2)); P.push([c[0] + Math.cos(t) * m, c[1] + y, c[2] + Math.sin(t) * m * e]); } var F = P.map(function (p, i) { return [[c[0], c[1] + y, c[2]], P[(i + 1) % 40], p]; }); return ma(F, col, a({ double: true }, q)); }; S.push(D(r, .5, "#B69468", { mat: 10 }), D(r * .66, .9, "#8A6C48", { mat: TERRE }), D(r * .42, 1.3, "#5D94A8", { mat: 5 })); return S; },
    /* dunes basses de sable */
    dune: function (o) { return FAB.tas({ c: o.c, r: o.r || 40, h: o.h || 12, ex: o.ex || 1.7, ez: o.ez || .8, coul: "#DDBB7E", clair: "#F0D7A2", mat: 7 }); }
  };
  function FABR(n, o) { return O.fab[n](o); }
  /* petits déchets reconnaissables, posés au sol */
  function dechet(k, x, y, z, t, ang, i) {
    var L; if (k === "sac") L = [to(0, 0, 0, H.lisse([[0, 0], [8, .4], [10.4, 5], [8.4, 11], [2.4, 15], [1.8, 16.6], [4, 20], [2.8, 19.4], [0, 17]]), i % 3 ? "#23262C" : "#2F5FA8", { mat: VERNI, n: 12, ez: .84 })];
    else if (k === "bouteille") L = [to(-9, 3.2, 0, H.lisse([[0, 0], [3, .3], [3.2, 2], [2.8, 6], [3.2, 9], [3, 13], [1.2, 16.4], [1.1, 18]]), i % 2 ? "#9FD0E8" : "#A8D8B4", { axe: "x", op: .62, n: 16 }), cy(8.8, 3.2, 0, 1.5, 1.6, "#1E63C8", { axe: "x" })];
    else if (k === "eau") L = [to(0, 0, 0, H.lisse([[0, 0], [3, .3], [3.2, 2], [2.9, 6], [3.2, 9], [3, 13], [1.2, 16.4], [1.1, 18]]), "#9FD0E8", { op: .55, n: 20 }), cy(0, 18, 0, 1.5, 1.6, "#1E63C8"), cy(0, 5, 0, 3.25, 5, "#2F7FC4", { r2: 3.25 })];
    else if (k === "carton") L = [bo(0, 5, 0, 17, 10, 13, "#B98B56"), bo(0, 10.2, 0, 2.6, .5, 13.2, "#D8C08E"), ma([[[-8.5, 10, -6.5], [8.5, 10, -6.5], [8.5, 13, -11], [-8.5, 13, -11]]], "#A97C4A", { double: true })];
    else if (k === "boite") L = [cy(-5, 3, 0, 3, 10, i % 2 ? "#C62828" : "#D5DAE1", { axe: "x", mat: METAL, dessus: "#D5DAE1" })];
    else if (k === "papier") L = [sp(0, 2.6, 0, [3.6, 2.6, 3.2], "#F4F1E8", { n: 8 }), ma([[[4, .6, -5], [13, 1.2, -4], [12, .5, 4], [3, 1.4, 4]]], "#F7F5EE", { double: true })];
    else if (k === "peau") L = [0, 1, 2, 3].map(function (j) { var u = j * 1.571 + .4, C = Math.cos(u), Z = Math.sin(u); return tube([[0, 5, 0], [C * 4, 4.6, Z * 4], [C * 8.4, 1.6, Z * 8.4], [C * 11.6, .7, Z * 11.6]], [1.2, 1.7, 1.6, .5], j % 2 ? "#E8C22E" : "#D6AE22", { n: 7 }); }).concat([tube([[0, 4.6, 0], [.6, 8, .4]], [1.3, .8], "#7A5A20", { n: 6 })]);
    else if (k === "feuille") L = [ma([[[-8, .6, 0], [-2, 1.6, -3.4], [0, 2.4, 0]], [[-2, 1.6, -3.4], [8, .8, 0], [0, 2.4, 0]], [[8, .8, 0], [-2, 1.6, 3.4], [0, 2.4, 0]], [[-2, 1.6, 3.4], [-8, .6, 0], [0, 2.4, 0]]], i % 2 ? "#5E9A3C" : "#8A7A2E", { double: true, mat: 14 })];
    else if (k === "orange") L = [to(0, 0, 0, H.lisse([[0, 0], [2.6, .6], [4, 3], [3.8, 4]]), "#F08A1E", { n: 16 }), to(0, 3.4, 0, [[0, 0], [3.4, .4], [3.8, .6]], "#FBE3B0", { n: 16 })];
    else if (k === "oeuf") L = [to(0, 0, 0, H.lisse([[0, 0], [2, .4], [3, 2.4], [2.8, 4]]), "#F3E3CC", { n: 14, double: true })];
    else L = [ma([[[-6, .5, -5], [5, 1.2, -6], [7, .6, 4], [-4, 1.6, 6]], [[-6, .5, -5], [-4, 1.6, 6], [-9, 1, 3]]], i % 2 ? "#E8EDF2" : "#F4C6CF", { double: true })];
    L = poser(L, { c: [x, y, z], t: t }); return ang ? H.tourne(L, x, z, ang) : L;
  }
  function contenu(k, x, y, z, r) { var T = { organique: ["peau", "feuille", "orange", "oeuf", "peau", "feuille"], papier: ["papier", "carton", "papier", "papier"], plastique: ["bouteille", "boite", "bouteille", "sachet", "bouteille", "boite"], tout: ["papier", "bouteille", "peau"] }[k] || [], S = []; T.forEach(function (n, i) { var t = i * 2.4, d = r * .62 * Math.sqrt((i + .4) / T.length); S = S.concat(dechet(n, x + Math.cos(t) * d, y + 2 + (1 - d / r) * 7, z + Math.sin(t) * d * .8, 1.25 * r / 20 + .15, i * 73, i)); }); if (k !== "tout") S.push(cy(x, y - 14, z, r * 1.02, 15, k === "organique" ? "#5B4028" : "#C9CED6", { mat: TERRE })); return S; }
  O.ajouter(FAB);
})(window);
