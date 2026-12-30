/* ═══════════════════════════════════════════════════════════════════════════
   VÉRITAS — Le vivant pour les planches 3D : cellules, microbes, organes 26/12/2026
   ───────────────────────────────────────────────────────────────────────────
   Objets nommés : { f:"coeur", c:[x,y,z], t:1 }. c = centre de l'objet, sauf mention contraire ;
   la face visible regarde −z. Fichier chargé par planche3d.js seulement si une planche s'en sert.
   ═══════════════════════════════════════════════════════════════════════════ */
(function (W) {
  "use strict";
  var O = W.VRT && W.VRT.objets3d; if (!O || !O.ajouter) return;
  var PI = Math.PI, H = O.outils, ma = H.maille, METAL = 16, VERNI = 17, BOIS = 19, MAT = 14, VERRE = { op: .2, mat: VERNI, double: true };
  function a(o, q) { return Object.assign(o, q); }
  function sp(x, y, z, r, c, q) { return a({ f: "sphere", c: [x, y, z], r: r, coul: c, n: 24, ombre: false }, q); }
  function to(x, y, z, pr, c, q) { return a({ f: "tour", c: [x, y, z], pr: pr, n: 40, coul: c }, q); }
  function cy(x, y, z, r, h, c, q) { return a({ f: "cylindre", c: [x, y, z], r: r, h: h, n: 32, coul: c }, q); }
  function bo(x, y, z, l, h, p, c, q) { return a({ f: "boite", c: [x, y, z], d: [l, h, p], coul: c, div: false }, q); }
  function des(g) { var s = g * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  function doux(P) { return H.lisse(H.lisse(P)); }
  function souple(P, R, c, q) { var n = P.length; return H.tuyau(doux(P), doux((typeof R === "number" ? P.map(function () { return R; }) : R).map(function (r) { return [r]; })).map(function (r) { return Math.max(.05, r[0]); }), c, a({ n: 12 }, q)); }
  /* le mat 14 dessine du feuillage sur les verts : une pièce verte et lisse prend le vernis */
  function vert(p) { if (p.mat !== MAT || !p.coul) return p; var n = parseInt(p.coul.slice(1), 16), g = n >> 8 & 255; return g > (n >> 16 & 255) * 1.15 && g > (n & 255) * 1.15 ? a(a({}, p), { mat: VERNI }) : p; }
  function poser(L, o) { var t = o.t || 1, c = o.c, v = function (p) { return [c[0] + p[0] * t, c[1] + p[1] * t, c[2] + p[2] * t]; }, k = function (x) { return x * t; };
    L = L.map(function (p) { var q = a({}, vert(p)); if (q.c) q.c = v(q.c); if (q.d) q.d = q.d.map(k); if (q.h) q.h = k(q.h); if (q.r != null) q.r = typeof q.r === "number" ? k(q.r) : q.r.map(k); if (q.pr) q.pr = q.pr.map(function (u) { return u.map(k); }); if (q.faces) q.faces = q.faces.map(function (f) { return f.map(v); }); if (q.ec) q.ec = q.ec.map(k); return q; }); return o.angle ? H.tourne(L, c[0], c[2], o.angle) : L; }
  function avec(L, ec) { L.forEach(function (p) { p.ec = ec; }); return L; }
  function ton(c, k) { var n = parseInt(c.slice(1), 16); return "#" + [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (v) { return ("0" + Math.max(0, Math.min(255, Math.round(v * k))).toString(16)).slice(-2); }).join(""); }
  /* surface p(u, v), u et v de 0 à 1 ; garde(centre) = false ouvre une fenêtre dans la surface */
  function nappe(p, nu, nv, c, q, garde) { var P = [], F = [], i, j; if (O.leger) { nu = Math.max(4, Math.round(nu * .55)); nv = Math.max(8, Math.round(nv * .55)); } for (i = 0; i <= nu; i++) { P.push([]); for (j = 0; j <= nv; j++) P[i].push(p(i / nu, j / nv)); } for (i = 0; i < nu; i++) for (j = 0; j < nv; j++) { var f = [P[i][j], P[i + 1][j], P[i + 1][j + 1], P[i][j + 1]]; if (!garde) F.push(f); else if (garde.f) { f = net(f, [garde.f(i / nu, j / nv), garde.f((i + 1) / nu, j / nv), garde.f((i + 1) / nu, (j + 1) / nv), garde.f(i / nu, (j + 1) / nv)]); if (f.length > 2) F.push(f); } else if (garde((i + .5) / nu, (j + .5) / nv)) F.push(f); } return ma(F, c, a({ double: true }, q)); }
  /* bord net d'une ouverture : la facette est coupée là où k change de signe (on garde k ≥ 0) */
  function net(f, k) { var R = [], n = f.length; for (var i = 0; i < n; i++) { var j = (i + 1) % n; if (k[i] >= 0) R.push(f[i]); if ((k[i] >= 0) !== (k[j] >= 0)) { var A = i < j ? i : j, B = i < j ? j : i, t = k[A] / (k[A] - k[B]); R.push([0, 1, 2].map(function (m) { return f[A][m] + (f[B][m] - f[A][m]) * t; })); } } return R; }
  function bosses(x, y, z) { return Math.sin(x * 1.7 + y * 2.3) * Math.cos(y * 1.9 - z * 2.1) * .5 + Math.sin(z * 2.7 + x * 1.3 + 1) * .5; }
  /* sphère bosselée ; r nombre ou [rx, ry, rz], b = hauteur des bosses, f = leur finesse */
  function masse(x, y, z, r, b, f, c, q, garde) { r = typeof r === "number" ? [r, r, r] : r; return nappe(function (u, v) { var t = PI * u, w = 2 * PI * v, X = Math.sin(t) * Math.cos(w), Y = Math.cos(t), Z = Math.sin(t) * Math.sin(w), m = 1 + b * bosses(X * f * .5, Y * f * .5, Z * f * .5); return [x + r[0] * X * m, y + r[1] * Y * m, z + r[2] * Z * m]; }, (q && q.nu) || (r[0] < 16 ? 14 : 30), (q && q.nv) || (r[0] < 16 ? 20 : 48), c, q, garde); }
  /* n directions régulières sur une sphère */
  function semis(n) { var L = []; for (var i = 0; i < n; i++) { var y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), t = i * 2.39996; L.push([r * Math.cos(t), y, r * Math.sin(t)]); } return L; }
  /* tuyau épais autour de l'axe x : rayons ri(x), re(x), secteur d0→d1 (90° = arrière, 270° = devant, 0° = haut) */
  function gaine(x0, x1, ri, re, d0, d1, c, q, bis) { var F = [], n = Math.max(4, Math.round((x1 - x0) / 7)), m = Math.max(10, Math.round((d1 - d0) / 8)), P = function (i, j, k) { var x = x0 + (x1 - x0) * i / n, t = (d0 + (d1 - d0) * j / m) * PI / 180, r = (k ? re : ri)(x, t), X = x + (bis && i === n ? bis * Math.cos(t) : 0); return [X, r * Math.cos(t), r * Math.sin(t)]; }, i, j;
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) F.push([P(i, j, 1), P(i, j + 1, 1), P(i + 1, j + 1, 1), P(i + 1, j, 1)], [P(i, j, 0), P(i + 1, j, 0), P(i + 1, j + 1, 0), P(i, j + 1, 0)]);
    [0, n].forEach(function (i) { for (j = 0; j < m; j++) F.push([P(i, j, 0), P(i, j, 1), P(i, j + 1, 1), P(i, j + 1, 0)]); }); if (d1 - d0 < 359) [0, m].forEach(function (j) { for (i = 0; i < n; i++) F.push([P(i, j, 0), P(i, j, 1), P(i + 1, j, 1), P(i + 1, j, 0)]); }); return ma(F, c, a({ double: true }, q)); }
  function k(v) { return function () { return v; }; }
  /* profil d'une hématie : disque creusé des deux côtés */
  function profilHematie(r) { var P = [], i, u, e, m = r > 30 ? 22 : r > 12 ? 11 : 6; for (i = 0; i <= m; i++) { u = Math.sin(PI / 2 * i / m); e = .5 * r * Math.sqrt(Math.max(0, 1 - u * u)) * (.207 + 2.003 * u * u - 1.123 * u * u * u * u); P.push([u * r, -e]); } return P.concat(P.slice(0, -1).reverse().map(function (p) { return [p[0], -p[1]]; })); }
  function hematie(x, y, z, r, dir, c) { var P = profilHematie(r), n = P.length - 1, rx = dir[0], rz = dir[1]; return nappe(function (u, v) { var q = P[Math.round(u * n)], t = 2 * PI * v, X = q[0] * Math.cos(t), Y = q[1], Z = q[0] * Math.sin(t), Y1 = Y * Math.cos(rx) - Z * Math.sin(rx), Z1 = Y * Math.sin(rx) + Z * Math.cos(rx); return [x + X * Math.cos(rz) - Y1 * Math.sin(rz), y + X * Math.sin(rz) + Y1 * Math.cos(rz), z + Z1]; }, n, r > 30 ? 48 : r > 12 ? 22 : 13, c || "#C62F2B", { mat: r > 30 ? MAT : null }); }

  O.ajouter({
    /* chromosome : c = centromère ; h = longueur, s = part au-dessus du centromère ; coul ; allele : [{ y (−1…1), coul }] ;
       une = true : une seule chromatide ; bout = [part du bras du bas, couleur] : fragment échangé ; plat = true : posé à plat sur une table */
    chromosome: function (o) {
      var L = o.h || 120, s = o.s || .42, r = L * .062 + 1.6, S = [], C = o.coul || "#3D6FD1", cote = o.une ? [0] : [-1, 1], haut = L * s, bas = L * (1 - s);
      cote.forEach(function (d) {
        var e = r * 1.12 * (o.serre || 1), P = [[d * e * 1.75, haut, 0], [d * e * 1.6, haut * .8, 0], [d * e * 1.32, haut * .45, 0], [d * e * .72, haut * .1, 0], [d * e * .62, 0, 0], [d * e * .72, -bas * .09, 0], [d * e * 1.35, -bas * .4, 0], [d * e * 1.7, -bas * .78, 0], [d * e * 1.95, -bas, 0]], Q = L < 90 ? H.lisse(P) : doux(P), n = Q.length, R = Q.map(function (p, i) { var t = i / (n - 1), y = p[1], b = Math.min(1, Math.sqrt(Math.min(i, n - 1 - i) / (L < 90 ? 1.5 : 2.6) + .04)), c = 1 - .36 * Math.exp(-y * y / (r * r * 1.6)); return r * b * c * (1 + .035 * Math.sin(t * 70)); });
        if (o.bout) { var m = 0; while (m < n - 2 && Q[m][1] > -bas * o.bout[0]) m++; S.push(H.tuyau(Q.slice(0, m + 1), R.slice(0, m + 1), C, { n: 18, mat: MAT }), H.tuyau(Q.slice(m), R.slice(m), o.bout[1], { n: 18, mat: MAT })); } else S.push(H.tuyau(Q, R, C, { n: L < 90 ? 11 : 18, mat: MAT }));
        /* bandes de coloration, un peu plus sombres */
        [.62, .3, -.22, -.42, -.7].forEach(function (y, i) { bande(y, i % 2 ? .045 : .03, ton(o.bout && y < -o.bout[0] ? o.bout[1] : C, .8), 1.012); });
        (o.allele || []).forEach(function (q) { bande(q.y, .055, q.coul, 1.07); });
        function bande(y, w, c, m) { var Y = y > 0 ? y * haut : y * bas, A = [], B = []; for (var j = 0; j <= 4; j++) { var yy = Y + (j / 2 - 1) * w * L, k = 0; while (k < n - 2 && Q[k + 1][1] > yy) k++; var u = (Q[k][1] - yy) / (Q[k][1] - Q[k + 1][1] || 1); A.push([Q[k][0] + (Q[k + 1][0] - Q[k][0]) * u, yy, 0]); B.push((R[k] + (R[k + 1] - R[k]) * u) * m); } S.push(H.tuyau(A, B, c, { n: L < 90 ? 11 : 18, mat: MAT })); }
      });
      S.push(sp(0, 0, 0, [r * (o.une ? .8 : 1.15), r * .62, r * .86], o.centro || "#F2B233", { mat: MAT }));
      if (o.plat) S = S.map(function (p) { p = p.faces ? p : a({ f: "maille", faces: W.VRT.p3d.faces(p).map(function (f) { return f.p; }) }, { coul: p.coul, mat: MAT }); return a(a({}, p), { faces: p.faces.map(function (f) { return f.map(function (q) { return [q[0], q[2] * .55 + r * .55, q[1]]; }); }) }); });
      return poser(S, o);
    },
    /* globule rouge ; r ; rx, rz = inclinaisons en degrés ; antigenes : [couleur], na = nombre ; coupe */
    hematie: function (o) {
      var r = o.r || 60, rx = (o.rx || 0) * PI / 180, rz = (o.rz || 0) * PI / 180, S = [hematie(0, 0, 0, r, [rx, rz], o.coul)], ag = o.antigenes || [], P = profilHematie(r);
      if (o.drepano) S = [nappe(function (u, v) { var x = 2 * u - 1, w = Math.sqrt(1 - Math.pow(Math.abs(x), 2.6)), t = 2 * PI * v; return [x * r * 1.3, (1 - x * x) * r * .62 - r * .36 + w * r * .3 * Math.cos(t), w * r * .24 * Math.sin(t)]; }, 26, 18, o.coul || "#A8262A", { mat: MAT })];
      semis(o.na || 46).forEach(function (d, i) { if (!ag.length) return; var e = Math.hypot(d[0], d[2]), t = Math.atan2(d[2], d[0]), u = Math.pow(e, .8), k = 0, h = 9; if (Math.abs(d[1]) > .995) return; while (k < P.length / 2 - 2 && P[k + 1][0] < u * r) k++; var y = P[k][1], q = [u * r * Math.cos(t), d[1] > 0 ? -y : y, u * r * Math.sin(t)], n = [d[0] * (u > .9 ? 1 : .25), d[1] > 0 ? 1 : -1, d[2] * (u > .9 ? 1 : .25)]; if (u > .9) n[1] = d[1] * 1.4; var m = Math.hypot(n[0], n[1], n[2]), b = n.map(function (v) { return v / m; }), f = q.map(function (v, j) { return v + b[j] * h; }), c = ag[i % ag.length], ec = b.map(function (v) { return v * 26; });
        S.push(a(H.tuyau([q, f], [1.2, 1.2], "#E8D9C8", { n: 6 }), { ec: ec }), sp(f[0], f[1], f[2], [4.4, 4.4, 4.4], c, { n: 12, mat: MAT, ec: ec })); });
      return poser(S, o);
    },
    /* cellule à noyau : r, coul, noyau : couleur ; poils = replis de surface ; recepteurs : couleur */
    cellule: function (o) {
      var r = o.r || 60, S = [], n = o.noyau || "#6B3FA0", g = des(o.g || 4);
      S.push(masse(r * .1, 0, r * .08, [r * .68, r * .66, r * .64], .045, 5, n, { mat: MAT }));
      if (!o.simple) for (var i = 0; i < 16; i++) { var d = semis(16)[i]; S.push(sp(d[0] * r * .86, d[1] * r * .84, d[2] * r * .86, [2 + g() * 2.6, 2 + g() * 2, 3], i % 3 ? "#D98C6A" : "#8FB7DE", { n: 10, mat: MAT })); }
      S.push(masse(0, 0, 0, r, .03, 8, o.coul || "#BFD3EE", { op: .34, mat: VERNI, nu: 34, nv: 52 }));
      if (o.recepteurs) semis(o.nr || 40).forEach(function (d) { S.push(H.tuyau([d.map(function (v) { return v * r * .98; }), d.map(function (v) { return v * (r + 6); })], [1.3, 1.3], o.recepteurs, { n: 6 })); [-1, 1].forEach(function (s) { var p = d.map(function (v) { return v * (r + 6); }), t = [-d[1], d[0], .2 * s]; S.push(H.tuyau([p, p.map(function (v, j) { return v + d[j] * 5 + t[j] * s * 4; })], [1.3, 1.5], o.recepteurs, { n: 6 })); }); });
      return poser(S, o);
    },
    /* virus : r, coul (enveloppe), pointes, np ; coupe = true : enveloppe ouverte, capside et ARN visibles */
    virus: function (o) {
      var r = o.r || 50, S = [], C = o.coul || "#D9B24A", K = o.pointes || "#2F9E5B", gr = r / 50, bord = function (d) { return Math.max(d[2] + .16, -.62 - d[0], -.5 - d[1]); }, dedans = function (d) { return o.coupe && bord(d) < 0; };
      var g = o.coupe ? { f: function (u, v) { var t = PI * u, w = 2 * PI * v; return bord([Math.sin(t) * Math.cos(w), Math.cos(t), Math.sin(t) * Math.sin(w)]); } } : null;
      S.push(masse(0, 0, 0, r, .022, 9, C, { mat: MAT, nu: 40, nv: 64 }, g)); if (o.coupe) S.push(masse(0, 0, 0, r * .9, 0, 1, ton(C, .72), { mat: MAT, nu: 40, nv: 64 }, g));
      semis(o.np || 46).forEach(function (d) { if (dedans(d.map(function (v, i) { return v * (i === 2 ? .92 : 1.05); }))) return; var p = d.map(function (v) { return v * r * .97; }), q = d.map(function (v) { return v * (r + 8 * gr); }), ec = o.ecart ? d.map(function (v) { return v * o.ecart; }) : null, L = [H.tuyau([p, q], [1.7 * gr, 1.5 * gr], ton(K, .8), { n: 7 })], u = Math.abs(d[1]) < .9 ? [-d[2], 0, d[0]] : [1, 0, 0], m = Math.hypot(u[0], u[1], u[2]); u = u.map(function (v) { return v / m; }); var w = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]];
        for (var j = 0; j < 3; j++) { var t = 2 * PI * j / 3; L.push(sp(q[0] + (u[0] * Math.cos(t) + w[0] * Math.sin(t)) * 2.5 * gr, q[1] + (u[1] * Math.cos(t) + w[1] * Math.sin(t)) * 2.5 * gr, q[2] + (u[2] * Math.cos(t) + w[2] * Math.sin(t)) * 2.5 * gr, 3.3 * gr, K, { n: 11, mat: VERNI })); } if (ec) avec(L, ec); S = S.concat(L); });
      if (o.coupe) { /* capside conique, elle-même ouverte devant, deux brins d'ARN en hélice */
        S.push(nappe(function (u, v) { var y = -r * .62 + u * r * 1.24, q = u < .16 ? Math.sin(u / .16 * PI / 2) * .2 : u > .84 ? Math.cos((u - .84) / .16 * PI / 2) * .42 : .2 + (u - .16) / .68 * .22, t = 2 * PI * v; return [q * r * Math.cos(t), y, q * r * Math.sin(t)]; }, 22, 40, o.capside || "#7C6BB5", { mat: MAT }, function (u, v) { return !(v > .57 && v < .93 && u > .12 && u < .93); }));
        [0, PI].forEach(function (f, i) { var P = []; for (var j = 0; j <= 60; j++) { var u = j / 60, q = (.1 + .2 * u) * r * .82; P.push([q * Math.cos(u * 22 + f), -r * .46 + u * r * .94, q * Math.sin(u * 22 + f) * .8]); } S.push(H.tuyau(P, 1.7 * gr, i ? "#F08A3C" : "#D8352E", { n: 8, mat: MAT })); }); }
      return poser(S, o);
    },
    /* bactérie en bâtonnet : l, r, coul, flagelles, inc = inclinaison dans le plan (degrés) ; coccus si l = 0 */
    bacterie: function (o) {
      var l = o.l == null ? 60 : o.l, r = o.r || 14, C = o.coul || "#3E9B63", S = [], g = des(o.g || 3), i, inc = (o.inc || 0) * PI / 180;
      S.push(nappe(function (u, v) { var t = PI * u, x = -Math.cos(t), w = 2 * PI * v, q = Math.pow(Math.sin(t), .62), X = x * (l / 2 + r * .2) , m = 1 + .03 * bosses(X * .16, q * 3 * Math.cos(w), 3 * Math.sin(w)); return [X, q * r * Math.cos(w) * m, q * r * Math.sin(w) * m]; }, l < 26 ? 14 : 34, l < 26 ? 12 : 24, C, { mat: MAT }));
      
      for (i = 0; i < (o.flagelles || 0); i++) { var y = (g() - .5) * r, z = (g() - .5) * r, P = [], L = 40 + g() * 20; for (var j = 0; j <= 9; j++) P.push([l / 2 + r * .1 + L * j / 9, y + (j ? Math.sin(j * 1.5 + i) * 4.5 : 0) + j * (i - 1) * 1.4, z + (j ? Math.cos(j * 1.5 + i) * 3 : 0)]); S.push(souple(P, .8, ton(C, .7), { n: 6 })); }
      if (o.cils) semis(60).forEach(function (d) { var X = d[0] * l * .46, m = Math.hypot(d[1], d[2]) || 1; S.push(H.tuyau([[X, d[1] / m * r * .9, d[2] / m * r * .9], [X + 2, d[1] / m * (r + 6), d[2] / m * (r + 6)]], [.5, .2], ton(C, .75), { n: 5 })); });
      if (inc) S = S.map(function (p) { return a(a({}, p), { faces: p.faces.map(function (f) { return f.map(function (q) { return [q[0] * Math.cos(inc) - q[1] * Math.sin(inc), q[0] * Math.sin(inc) + q[1] * Math.cos(inc), q[2]]; }); }) }); });
      return poser(S.filter(function (p) { return p.faces.length > 1; }), o);
    },
    /* hématie ratatinée en milieu trop salé (échinocyte) : courtes pointes arrondies ; r = rayon */
    hematiecrenelee: function (o) {
      var r = o.r || 40, B = semis(26); return poser([nappe(function (u, v) { var t = PI * u, w = 2 * PI * v, X = Math.sin(t) * Math.cos(w), Y = Math.cos(t), Z = Math.sin(t) * Math.sin(w), m = .84; B.forEach(function (d) { var k = X * d[0] + Y * d[1] + Z * d[2]; if (k > .9) m += .26 * Math.pow((k - .9) / .1, 1.7); }); return [r * m * X, r * m * Y * .92, r * m * Z]; }, 72, 96, o.coul || "#A8262A", { mat: MAT })], o);
    },
    /* levure qui bourgeonne */
    levure: function (o) { return poser([masse(0, 0, 0, [30, 34, 30], .02, 4, "#E6CF97", { mat: MAT, op: .72 }), sp(2, -4, 2, 12, "#A9713F", { mat: MAT }), sp(-10, 12, 4, 8, "#F6EBCB", { mat: MAT }), masse(24, 31, 0, [16, 17, 16], .02, 4, "#EAD6A3", { mat: MAT, op: .8 }), sp(24, 31, 1, 5.4, "#B98350", { mat: MAT }), masse(-26, 25, 6, 8, .02, 4, "#EAD6A3", { mat: MAT })], o); },
    /* anticorps en Y : deux chaînes lourdes, deux légères ; antigenes : couleur ; ecart = recul de l'antigène au curseur */
    anticorps: function (o) {
      var S = [], C = o.coul || "#2F63C6", C2 = o.coul2 || "#8FB4EE", E = o.ecart || 46;
      function dom(x, y, z, c, an) { var ca = Math.cos(an), sa = Math.sin(an); S.push(nappe(function (u, v) { var t = PI * u, w = 2 * PI * v, X = Math.sin(t) * Math.cos(w), Y = Math.cos(t), Z = Math.sin(t) * Math.sin(w), m = 1 + .07 * bosses(X * 1.6 + x, Y * 1.6 + y, Z * 1.6), p = [X * 13.5 * m, Y * 18 * m]; return [x + p[0] * ca - p[1] * sa, y + p[0] * sa + p[1] * ca, z + Z * 13 * m]; }, 22, 32, c, { mat: VERNI })); }
      [-1, 1].forEach(function (s) { dom(s * 10.5, -88, s * 3, C, s * .06); dom(s * 10.5, -56, -s * 3, C, -s * .06); S.push(souple([[s * 8, -42, 0], [s * 7, -28, s * 3], [s * 13, -14, 0], [s * 21, -4, 0]], [3.4, 2.8, 2.8, 3.6], ton(C, .85)));
        /* bras : axe à 45° */
        var u = [s * .72, .69], n = [-.69 * s, .72]; [[24, C], [60, o.site || "#F2A33C"]].forEach(function (q, i) { var x = s * 12 + u[0] * q[0], y = -10 + u[1] * q[0]; dom(x + n[0] * 11, y + n[1] * 11, 0, i ? ton(C, 1.12) : C, -s * .806); dom(x - n[0] * 11, y - n[1] * 11, 0, i ? ton(C2, 1.05) : C2, -s * .806); }); S.push(H.tuyau([[s * 20, -4, 0], [s * 25, 2, 0]], [4, 4], ton(C, .85)));
        /* site de fixation : creux coloré au bout du bras */
        var bx = s * 12 + u[0] * 78, by = -10 + u[1] * 78; [-1, 1].forEach(function (j) { S.push(sp(bx + n[0] * j * 9, by + n[1] * j * 9, 0, [5.4, 5.4, 9], "#F2A33C", { mat: MAT })); });
        if (o.antigenes) { var ec = [s * E * .72, E * .69, 0], ax = s * 12 + u[0] * 103, ay = -10 + u[1] * 103; S.push(a(masse(ax, ay, 0, 19, .1, 3, o.antigenes, { mat: MAT }), { ec: ec }), a(sp(ax - u[0] * 19, ay - u[1] * 19, 0, [7, 7, 8], ton(o.antigenes, .8), { mat: MAT }), { ec: ec })); } });
      return poser(S, o);
    },
    /* vaisseaux ouverts suivant x : genre "artere", "veine", "capillaire" ; l = longueur ; c = milieu */
    vaisseau: function (o) {
      var l = o.l || 220, S = [], g = des(5), i, G = o.genre || "artere", D = l / 2, a0 = o.ferme ? 0 : -42, a1 = o.ferme ? 360 : 222;
      function sang(n, r, R, x0, x1) { var c = G === "veine" ? "#9E2A3E" : "#C8322C"; for (i = 0; i < n; i++) { var t = g() * 2 * PI, q = Math.sqrt(g()) * r; S.push(hematie(x0 + (x1 - x0) * (i + g() * .8) / n, q * Math.cos(t) * .8, q * Math.sin(t), R, [g() * 3, g() * 3], c)); } }
      if (G === "capillaire") { S.push(gaine(-D, D, k(11.4), k(13), -30, 210, "#E9A29A", { mat: MAT })); for (i = 0; i < 4; i++) { var x = -D + l * (i + .5) / 4; S.push(sp(x, 12.6 * Math.cos(1 + i), 12.6 * Math.sin(1 + i * .3), [9, 2.4, 5], "#7C4FA8", { mat: MAT })); } [-1, -.5, 0, .5, 1].forEach(function (u) { S.push(gaine(u * D * .98 - .5, u * D * .98 + .5, k(11.2), k(13.5), -30, 210, "#C97870", { mat: MAT })); }); for (i = 0; i < 6; i++) S.push(hematie(-D + l * (i + .5) / 6, 0, 0, 9.4, [.1, 1.35], "#C8322C")); return poser(S, o); }
      var ar = G === "artere", ri = o.plaque ? function (x, t) { var b = Math.exp(-Math.pow((x - (o.px || 0)) / 46, 2)); return 25 - 0 * b; } : ar ? k(22) : function (x, t) { return 27 * (1 + .07 * Math.cos(2 * t) + .04 * Math.sin(x * .05)); }, e = ar ? [2, 15, 5] : [1.4, 4.4, 4], R = function (n) { return function (x, t) { var s = ri(x, t); for (var j = 0; j < n; j++) s += e[j]; return s; }; };
      /* couches décalées comme sur une coupe d'anatomie */
      S.push(gaine(-D, D, ri, R(1), a0, a1, "#F3C9BE", { mat: MAT }), gaine(-D, D - 14, R(1), R(2), a0, a1, ar ? "#C4524A" : "#B9707E", { mat: MAT }), gaine(-D, D - 32, R(2), R(3), a0, a1, ar ? "#EBB3A0" : "#D9A9B4", { mat: MAT }));
      if (ar) for (i = 0; i < 9; i++) S.push(gaine(-D + 6 + i * (l - 40) / 9, -D + 7.6 + i * (l - 40) / 9, R(1), function (x, t) { return R(1)(x, t) + 15.25; }, a0, a1, "#A93E38", { mat: MAT }));
      if (!ar && o.valvule !== false) [-1, 1].forEach(function (s) { /* valvule en nid d'hirondelle */ S.push(nappe(function (u, v) { var w = (v - .5) * PI * .92, x = -14 + u * 44; return [x, s * (26 * Math.cos(w) * (1 - u) + 2.4 * u * (1 + Math.cos(w))), 26 * Math.sin(w) * (1 - .12 * u)]; }, 10, 18, "#F6DCCB", { mat: MAT })); });
      if (o.plaque) { /* athérome : dépôt jaune bosselé sur la paroi du bas, puis caillot */
        var pq = function (x, d) { var u = (x + 76) / 152, w = Math.max(0, Math.sin(PI * (d - 88) / 190)), b = Math.pow(Math.max(0, Math.sin(PI * u)), .8); return 25.2 - b * w * (29 + 3 * bosses(x * .05, d * .02, 1)); }, pp = function (x, d, q) { var t = d * PI / 180; return [x, q * Math.cos(t), q * Math.sin(t)]; };
        S.push(nappe(function (u, v) { var x = -76 + u * 152, d = 88 + v * 133; return pp(x, d, pq(x, d)); }, 40, 26, "#EBC25A", { mat: MAT }), nappe(function (u, v) { var x = -76 + u * 152, q = pq(x, 221); return pp(x, 221, q + (25.2 - q) * v); }, 40, 4, "#F4DC94", { mat: MAT }), masse(-22, -13, -14, [9, 5, 2.4], .1, 3, "#FFF3C9", { mat: MAT }), masse(24, -13.5, -13.6, [10, 4.6, 2.4], .1, 3, "#FFF3C9", { mat: MAT }));
        var K = [masse(4, 13, 0, [27, 12.5, 20], .12, 5, "#7A1520", { mat: MAT })]; for (i = 0; i < 7; i++) K.push(souple([[-20 + g() * 10, 6 + g() * 14, -16], [0, 6 + g() * 14, -20.5], [26 - g() * 8, 6 + g() * 14, -14]], .7, "#E9C9A8", { n: 5 })); avec(K, o.eject || [0, 74, -10]); S = S.concat(K); sang(17, 17, 7.2, -D + 6, -62); sang(3, 12, 7.2, 90, D - 8); }
      else sang(o.nb || (ar ? 13 : 14), ar ? 13 : 17, 7.2, -D + 6, D - 8);
      return poser(S, o);
    },
    /* cœur humain entier, vu de face : la droite du sujet est à gauche de l'image */
    coeur: function (o) {
      var S = [], R1 = "#B23A35", R2 = "#C44A41", BL = "#3F64B0", RO = "#D2453C", eO = [0, 34, 0], eV = [0, 74, 0];
      function vide(p, r, d, c) { var u = d[0], v = d[1], F = []; for (var i = 0; i < 20; i++) { var t = 2 * PI * i / 20; F.push([p[0] - v * Math.cos(t) * r + u * 1, p[1] + u * Math.cos(t) * r + v * 1, p[2] + Math.sin(t) * r]); } return ma([F], ton(c, .38), { double: true, mat: MAT }); }
      /* masse des ventricules : anneaux obliques, pointe en bas à droite de l'image */
      var an = [[46, -2, 30, 27], [38, -3, 45, 38], [24, -2, 54, 46], [6, 2, 57, 48], [-14, 8, 54, 45], [-34, 15, 46, 38], [-52, 22, 34, 28], [-66, 28, 20, 17], [-74, 31, 8, 7], [-76, 32, 1, 1]], L = doux(an);
      S.push(nappe(function (u, v) { var q = L[Math.round(u * (L.length - 1))], t = 2 * PI * v, x = Math.cos(t), z = Math.sin(t), sil = 1 - .05 * Math.exp(-Math.pow((x + (-.12 - q[0] * .004)) * 6, 2)) * (z < 0 ? 1 : 0) + .012 * bosses(x * 3, q[0] * .08, z * 3); return [q[1] + q[2] * x * sil, q[0] + x * 6, q[3] * z * sil]; }, L.length - 1, 64, R1, { mat: VERNI }));
      /* sillon, graisse et coronaires posés sur la surface avant */
      function surf(x, y, h) { var i = 0; while (i < L.length - 2 && L[i + 1][0] > y) i++; var q = L[i], w = L[i + 1], m = (q[0] - y) / (q[0] - w[0] || 1), cx = q[1] + (w[1] - q[1]) * m, a1 = q[2] + (w[2] - q[2]) * m, b1 = q[3] + (w[3] - q[3]) * m, u = Math.max(-.98, Math.min(.98, (x - cx) / a1)); return [x, y + u * 6, -b1 * Math.sqrt(1 - u * u) - h]; }
      function sil(P, R, c, h) { S.push(souple(P.map(function (p) { return surf(p[0], p[1], h); }), R, c, { mat: VERNI })); }
      sil([[12, 34], [10, 18], [12, 0], [17, -20], [23, -40], [28, -58]], [4.4, 3.8, 3.4, 3, 2.4, 1.2], "#E8C06A", -1.8); sil([[14, 34], [11, 18], [13, 0], [18, -20], [24, -40], [29, -60]], [2.3, 2.1, 1.9, 1.6, 1.2, .5], "#D6342E", 1); sil([[8, 33], [6, 17], [8, -1], [13, -21], [20, -42]], [1.7, 1.6, 1.4, 1.2, .5], "#4467B2", 1.2);
      sil([[11, 12], [24, 4], [35, -10], [40, -24]], [1.7, 1.5, 1.1, .4], "#D6342E", .6); sil([[15, -8], [26, -20], [33, -36]], [1.4, 1.1, .4], "#D6342E", .6); sil([[9, 6], [-6, -2], [-18, -14]], [1.4, 1, .4], "#D6342E", .6); sil([[-34, 30], [-42, 16], [-43, 0], [-36, -14], [-22, -28]], [2.4, 2.2, 1.9, 1.5, .5], "#D6342E", .4); sil([[14, -22], [2, -32], [-6, -40]], [1.1, .8, .3], "#4467B2", .6);
      /* oreillettes : auricules plissées */
      var OG = [masse(-38, 50, 2, [26, 27, 27], .05, 6, "#A8403F", { mat: VERNI }), masse(-22, 47, -22, [16, 12, 10], .12, 5, "#B34B47", { mat: VERNI }), masse(36, 50, 10, [23, 21, 24], .05, 5, "#BF4B42", { mat: VERNI }), masse(38, 41, -14, [14, 10, 11], .13, 5, "#CB5A4F", { mat: VERNI })]; S = S.concat(avec(OG, eO));
      /* veines caves (bleu : sang pauvre en dioxygène), veines pulmonaires (rouge) */
      var V = [souple([[-40, 58, 6], [-41, 82, 6], [-40, 112, 5]], [11, 10.5, 10.5], BL, { n: 20, mat: VERNI }), vide([-40, 112, 5], 8, [0, 1], BL), souple([[46, 58, 18], [62, 60, 22], [80, 62, 22]], [7, 6.4, 6.4], RO, { n: 16, mat: VERNI }), vide([80, 62, 22], 4.6, [1, 0], RO), souple([[46, 47, 20], [62, 44, 24], [79, 42, 25]], [7, 6.2, 6.2], RO, { n: 16, mat: VERNI }), vide([79, 42, 25], 4.4, [1, 0], RO)], VI = [souple([[-40, 34, 16], [-42, 10, 18], [-42, -34, 18]], [11.5, 11, 11], BL, { n: 20, mat: VERNI })]; S = S.concat(avec(V, eO), avec(VI, eO));
      /* aorte et ses trois branches ; artère pulmonaire devant */
      var A = [souple([[-8, 40, 0], [-12, 66, -2], [-9, 90, 0], [4, 106, 6], [20, 106, 14], [31, 92, 20], [33, 70, 24]], [14, 13.6, 13, 12.6, 12, 11, 10.5], RO, { n: 22, mat: VERNI })]; [[-7, 100, 2, -14, 128], [5, 110, 6, 4, 134], [17, 110, 12, 21, 132]].forEach(function (q, i) { A.push(souple([[q[0], q[1] - 6, q[2]], [(q[0] + q[3]) / 2, (q[1] + q[4]) / 2, q[2]], [q[3], q[4], q[2]]], i ? 4 : 5, RO, { n: 14, mat: VERNI }), vide([q[3], q[4], q[2]], i ? 2.8 : 3.6, [0, 1], RO)); });
      var T = [souple([[12, 34, -22], [15, 54, -20], [20, 72, -11], [25, 84, 1]], [14.5, 13, 12, 11], BL, { n: 22, mat: VERNI }), souple([[18, 78, -6], [36, 86, 0], [58, 88, 4]], [9.4, 8.4, 7.8], BL, { n: 18, mat: VERNI }), vide([58, 88, 4], 5.8, [1, 0], BL), souple([[22, 80, 4], [0, 82, 16], [-34, 84, 22], [-60, 84, 20]], [9, 8, 7.8, 7.6], BL, { n: 18, mat: VERNI }), vide([-60, 84, 20], 5.6, [-1, 0], BL)]; S = S.concat(avec(A, eV), avec(T, eV)); if (o.couche) S = S.map(function (p) { return a(a({}, p), { ec: null, faces: p.faces.map(function (f) { return f.map(function (q) { return [q[0], 48 - q[2], q[1]]; }); }) }); }); return poser(S, o);
    },
    /* œil : cornée vers −x, nerf optique vers +x ; r = rayon ; coupe : fenêtre ouverte devant ; foyer = abscisse où se croisent les rayons */
    oeil: function (o) {
      var r = o.r || 80, S = [], K = o.ecart === false ? 0 : 1;
      function coque(R, c, q, u0) { var g = o.coupe ? function (u, v) { var d = v * 360, t = u0 + (PI - u0) * u; return !(d > 196 && d < 338 && t > .74 && t < 2.92); } : null; return nappe(function (u, v) { var t = u0 + (PI - u0) * u, w = 2 * PI * v; return [-R * Math.cos(t), R * Math.sin(t) * Math.cos(w), R * Math.sin(t) * Math.sin(w)]; }, 40, 60, c, q, g); }
      S.push(coque(r, "#F2EEE6", { mat: VERNI }, .6), coque(r * .962, "#7A3B33", { mat: MAT }, .62), coque(r * .93, "#E58B5A", { mat: MAT }, .9));
      var g2 = des(3); for (var i = 0; i < 9; i++) { var f = i * .7 + .3, P = [], Q = []; for (var j = 0; j <= 5; j++) { var t = PI - .1 - j * .22, w = f + Math.sin(j * 1.3 + i) * .16; P.push([-r * .925 * Math.cos(t), r * .925 * Math.sin(t) * Math.cos(w), r * .925 * Math.sin(t) * Math.sin(w)]); Q.push([-r * 1.004 * Math.cos(1 + j * .16), r * 1.004 * Math.sin(1 + j * .16) * Math.cos(w), r * 1.004 * Math.sin(1 + j * .16) * Math.sin(w)]); } if (!o.coupe || Math.sin(f) > -.2) S.push(souple(P, [1.2, 1, .9, .7, .5, .3], "#B3312B", { n: 6 })); if (!o.coupe || Math.sin(f) > -.2) S.push(souple(Q, [.25, .4, .5, .6, .7, .8], "#D96A62", { n: 5 })); }
      /* nerf optique : gaine et fibres */
      S.push(souple([[r * .95, 0, 0], [r * 1.12, -2, 0], [r * 1.42, -7, 0]], [r * .15, r * .145, r * .14], "#E9C772", { n: 20, mat: MAT, ec: [46 * K, 0, 0] })); for (i = 0; i < 7; i++) { var q = i ? r * .08 : 0; S.push(cy(r * 1.42, -7 + q * Math.cos(i), q * Math.sin(i), r * .03, 1.6, "#B98A3A", { axe: "x", n: 10, ec: [46 * K, 0, 0] })); }
      /* cornée bombée, iris strié percé de la pupille, cristallin */
      var X = -r * .825; S.push(nappe(function (u, v) { var t = u * .86, w = 2 * PI * v, R = r * .74; return [-r * 1.13 + R * (1 - Math.cos(t)), R * Math.sin(t) * Math.cos(w), R * Math.sin(t) * Math.sin(w)]; }, 12, 44, "#CFE6F5", { op: .3, mat: VERNI, ec: [-78 * K, 0, 0] }));
      var I = ["#5A3318", "#7B4A24"], ri = r * .56, rp = r * (o.pupille || .2); [0, 1].forEach(function (c) { var F = []; for (i = 0; i < 72; i++) { if (i % 2 !== c) continue; var u = 2 * PI * i / 72, v = 2 * PI * (i + 1) / 72, p = function (R, t, x) { return [x, R * Math.cos(t), R * Math.sin(t)]; }; F.push([p(rp, u, X - 3), p(ri, u, X + 1), p(ri, v, X + 1), p(rp, v, X - 3)], [p(rp, u, X - 1), p(rp, v, X - 1), p(ri, v, X + 4), p(ri, u, X + 4)]); } S.push(ma(F, I[c], { double: true, mat: MAT, ec: [-44 * K, 0, 0] })); });
      if (!o.coupe) S.push(cy(X + 1.5, 0, 0, rp * 1.05, .8, "#0B0B0D", { axe: "x", ec: [-44 * K, 0, 0] }));
      S.push(sp(-r * .6, 0, 0, [r * .2, r * .4, r * .4], "#E4F0F4", { op: .55, mat: VERNI, n: 32, ec: [-16 * K, 0, 0] })); [-1, 1].forEach(function (s) { S.push(a(masse(-r * .68, s * r * .56, r * .06, [r * .14, r * .1, r * .2], .1, 5, "#8C4A40", { mat: MAT }), { ec: [0, 0, 0] })); });
      if (o.foyer != null) [-1, 1].forEach(function (s) { var y = r * .22 * s, zz = -1, fin = r * .9, yf = -(y * (fin - o.foyer) / (o.foyer + r * .6)); S.push(H.tuyau([[-r * 2.1, y, zz], [-r * .62, y, zz], [o.foyer, 0, zz], [fin, yf, zz]], [1.3, 1.3, 1.3, 1.3], "#FFD23C", { n: 8, mat: 13 })); });
      return poser(S, o);
    },
    /* bloc de peau en coupe : l, p ; c = centre ; nerf = true : un nerf et son corpuscule du toucher ; plaie : gravier, bactéries, globules blancs */
    peau: function (o) {
      var l = o.l || 250, p = o.p || 130, S = [], n = 60, g = des(8), D = l / 2, Z = p / 2, i, up = [0, 52, 0], dn = [0, -40, 0], PL = o.plaie;
      var e0 = function (x, z) { var y = 52 + 1.6 * Math.sin(x * .16 + (z || 0) * .09) + 1.2 * Math.sin((z || 0) * .2 - x * .05); return PL ? y - 50 * Math.exp(-Math.pow(x / 17, 4)) * (z == null || z < Z * 2 ? 1 : 0) : y; }, e1 = function (x) { return Math.min(28 + 6.5 * Math.sin(x * .24), PL ? 1e3 : 1e3); }, e2 = function (x) { return -34 + 5 * Math.sin(x * .05 + 1) + 2 * Math.sin(x * .13); }, bas = k(-72);
      function couche(h, b, c, q, garde) { var F = []; for (i = 0; i < n; i++) { var x = -D + l * i / n, y = -D + l * (i + 1) / n; if (garde && !garde((x + y) / 2)) continue; F.push([[x, b(x), -Z], [x, h(x), -Z], [y, h(y), -Z], [y, b(y), -Z]], [[x, b(x), Z], [y, b(y), Z], [y, h(y), Z], [x, h(x), Z]]); if (q && q.des !== false) for (var j = 0; j < 8; j++) { var u = -Z + p * j / 8, v = -Z + p * (j + 1) / 8; F.push([[x, h(x, u), u], [x, h(x, v), v], [y, h(y, v), v], [y, h(y, u), u]]); } F.push([[x, b(x), -Z], [y, b(y), -Z], [y, b(y), Z], [x, b(x), Z]]); } [-D, D].forEach(function (x) { F.push([[x, b(x), -Z], [x, b(x), Z], [x, h(x), Z], [x, h(x), -Z]]); }); if (garde) [-17, 17].forEach(function (x) { F.push([[x, b(x), -Z], [x, b(x), Z], [x, h(x), Z], [x, h(x), -Z]]); }); return ma(F, c, a({ double: true, mat: MAT }, q)); }
      /* hypoderme et ses lobules de graisse */
      S.push(couche(e2, bas, "#EFC665", { ec: dn })); for (i = 0; i < 46; i++) { var X = -D + 9 + (i % 16) * (l - 18) / 15 + (i > 15 ? 5 : 0), Y = -46 - Math.floor(i / 16) * 10; if (X < D - 3) S.push(masse(X, Y, -Z + 1, [8.4, 6, 3.4], .08, 3, i % 3 ? "#F7D985" : "#F3CE70", { mat: MAT, nu: 8, nv: 12, ec: dn })); }
      S.push(couche(e1, e2, "#DB8E84", {})); for (i = 0; i < 26; i++) { X = -D + 8 + g() * (l - 34); Y = -24 + g() * 40; S.push(souple([[X, Y, -Z - .5], [X + 8, Y + 3 - g() * 6, -Z - .7], [X + 18, Y, -Z - .5]], .7, "#EDB4A8", { n: 5 })); }
      var trou = PL ? function (x) { return Math.abs(x) > 17; } : null; S.push(couche(function (x, z) { return e0(x, z) - 6; }, e1, "#8A5236", { ec: up }, trou), couche(PL ? function (x, z) { return Math.max(e0(x, z), 0); } : e0, function (x) { return e0(x) - 6; }, "#B57C55", { ec: up }, trou));
      /* capillaires du derme */
      S.push(souple([[-D, -12, -Z - 1], [-70, -8, -Z - 2], [-30, -14, -Z - 2], [20, -7, -Z - 2], [70, -13, -Z - 2], [D, -9, -Z - 1]], 4.4, "#C22F2B", { mat: VERNI }), souple([[-D, -22, -Z - 1], [-60, -19, -Z - 2], [0, -24, -Z - 2], [60, -20, -Z - 2], [D, -22, -Z - 1]], 4.6, "#3F62AE", { mat: VERNI })); [-96, -62, 56, 92].forEach(function (x) { S.push(souple([[x - 5, -10, -Z - 2], [x - 5, 8, -Z - 1.6], [x, 19, -Z - 1.6], [x + 5, 8, -Z - 1.6], [x + 5, -19, -Z - 2]], [2, 1.5, 1.4, 1.5, 2], "#C8433E", { n: 8, mat: VERNI })); });
      if (o.nerf) { S.push(souple([[D, -30, -Z - 3], [96, -31, -Z - 4], [78, -22, -Z - 6], [74, 0, -Z - 5], [76, 16, -Z - 4]], [2.6, 2.6, 2.3, 1.8, 1.4], "#F2DC3A", { n: 9, mat: VERNI }), souple([[78, -22, -Z - 6], [64, -6, -Z - 6], [60, 12, -Z - 4]], [1.8, 1.4, .7], "#F2DC3A", { n: 8, mat: VERNI }), masse(76, 21, -Z - 3, [4.4, 7, 4], .1, 6, "#F7EFA6", { mat: MAT })); }
      if (!PL) { /* glande sudoripare, poil et son bulbe */
        var Q = []; for (i = 0; i <= 34; i++) { var t = i * .75; Q.push([46 + Math.cos(t) * (9 - i * .1), -26 + Math.sin(t * .93) * 7 + i * .1, -Z - 3 + Math.sin(t) * 2.4]); } S.push(H.tuyau(Q, 2.4, "#5E8FD0", { n: 8, mat: VERNI })); Q = []; for (i = 0; i <= 20; i++) Q.push([46 + Math.sin(i * .9) * 2.6 * (i > 9 ? 1 : .3), -20 + i * 2.35, -Z - 2]); S.push(H.tuyau(Q, 1.7, "#5E8FD0", { n: 8, mat: VERNI })); S.push(a(souple([[46, 27, -Z - 1.4], [44, 38, -Z - 1.4], [47, 46, -Z - 1.4], [46, 53, -Z - .4]], 1.6, "#5E8FD0", { n: 8, mat: VERNI }), { ec: up }));
        [[-34, 1], [-6, .9]].forEach(function (q) { S.push(souple([[q[0], -28, -Z - 1], [q[0] + 4, 0, -Z - 1], [q[0] + 8, 28, -Z - 1]], [6, 4.4, 3.8], "#A86B4B", { mat: MAT }), sp(q[0], -29, -Z - 1, [7, 7, 5], "#8D553A", { mat: MAT }), souple([[q[0], -24, -Z - 4.6], [q[0] + 4, 0, -Z - 4.4], [q[0] + 8, 28, -Z - 3.6], [q[0] + 13, 60, -Z - 2], [q[0] + 24, 92 * q[1], -Z]], [1.9, 1.7, 1.6, 1.3, .3], "#1E1512", { n: 8 }), masse(q[0] - 12, 8, -Z - 1, [7, 9, 4], .1, 4, "#F0D489", { mat: MAT })); }); }
      else { var gr = [masse(1, 32, -Z + 22, [17, 19, 17], .16, 3, "#8E8A83", { mat: 10 })]; S = S.concat(gr); for (i = 0; i < 9; i++) S = S.concat(O.fab.bacterie({ c: [-26 + (i * 7) % 54, 4 + (i * 5) % 17, -Z - 3], l: 9, r: 2.5, coul: "#2A8F6E", inc: i * 47 })); [[-50, 2], [-34, -2], [32, 0], [48, 6], [6, -4]].forEach(function (q) { S.push(masse(q[0], q[1], -Z - 3, 6, .12, 5, "#F4F1F8", { mat: MAT, nu: 12, nv: 16 }), sp(q[0] - 1.5, q[1] + 1, -Z - 7, [2.6, 2, 2], "#7A4BB0"), sp(q[0] + 2, q[1] - 1, -Z - 7, [2.2, 2.2, 2], "#7A4BB0")); }); S.push(souple([[-18, 24, -Z - 1], [-16, 6, -Z - 2], [-6, 0, -Z - 2], [8, 1, -Z - 2], [17, 8, -Z - 2], [18, 24, -Z - 1]], 1.6, "#A81F22", { mat: VERNI })); }
      return poser(S, o);
    },
    /* boîte de Pétri ; colonies : [[x, z, r, coul]] ; tapis : couleur ; disques : [[x, z, rayon clair]] ; couvercle */
    petri: function (o) {
      var r = o.r || 100, S = [to(0, 0, 0, [[0, 0], [r, 0], [r, 18], [r - 2, 18], [r - 2, 2], [0, 2]], "#DCEBF2", { op: .3, mat: VERNI, n: 64 }), cy(0, 2, 0, r - 2.6, 8, o.gelose || "#E3C47E", { n: 64, mat: VERNI })], g = des(6), D = o.disques || [];
      if (o.tapis) { S.push(cy(0, 10, 0, r - 5, .7, o.tapis, { n: 64, mat: MAT })); D.forEach(function (d) { if (d[2]) S.push(cy(d[0], 10.7, d[1], d[2], .5, "#D9B466", { n: 44, mat: VERNI })); S.push(cy(d[0], 11, d[1], 7.5, 1.8, "#FBFBF8", { n: 26, mat: MAT })); }); for (var i = 0; i < 260; i++) { var t = g() * 6.283, q = Math.sqrt(g()) * (r - 8), x = q * Math.cos(t), z = q * Math.sin(t); if (D.some(function (d) { return Math.hypot(x - d[0], z - d[1]) < Math.max(d[2], 8) + 1; })) continue; S.push(sp(x, 10.8, z, [1.4 + g(), .7, 1.4 + g()], ton(o.tapis, .86 + g() * .24), { n: 7 })); } }
      (o.colonies || []).forEach(function (d) { S.push(sp(d[0], 10, d[1], [d[2], d[2] * .42, d[2]], d[3] || "#F4EEDC", { n: 22, mat: VERNI })); });
      if (o.couvercle) S.push(a(to(0, 14, 0, [[0, 11], [r + 3, 11], [r + 3, 0], [r + 1.4, 0], [r + 1.4, 9.6], [0, 9.6]], "#DCEBF2", { op: .16, mat: VERNI, n: 64 }), { ec: [0, 60, 0] })); return poser(S, o);
    },
    /* carte de groupage : puits : [["agglutine" | "lisse"]…] */
    cartegroupage: function (o) {
      var S = [bo(0, 2, 0, 330, 4, 120, "#FBFBF8", { mat: MAT }), bo(0, 4.2, 47, 330, .6, 18, "#1E499B", { mat: MAT }), bo(0, 4.2, -52, 200, .5, 1.4, "#B9C0CB"), bo(0, 4.2, -44, 200, .5, 1.4, "#B9C0CB")], g = des(11);
      (o.puits || ["agglutine", "lisse", "agglutine"]).forEach(function (q, i) { var x = (i - 1) * 104, j; S.push(to(x, 4, 4, [[39, 0], [40, 1.6], [38, 1.6], [37, 0]], ["#4E86D8", "#E8C33C", "#A9B2BE"][i], { mat: VERNI, n: 48 }));
        if (q === "lisse") S.push(sp(x, 4.4, 4, [33, 3.4, 31], "#B4231F", { n: 34, mat: VERNI })); else { S.push(sp(x, 4.2, 4, [33, 2, 31], "#EFC9C2", { n: 34, mat: VERNI, op: .8 })); for (j = 0; j < 46; j++) { var t = g() * 6.283, u = Math.sqrt(g()) * 27, s = 1.8 + g() * 3.6; S.push(masse(x + u * Math.cos(t), 6, 4 + u * Math.sin(t), [s * 1.25, s * .7, s], .18, 4, j % 3 ? "#A81D1B" : "#8C1517", { mat: MAT, nu: 7, nv: 10 })); } } });
      return poser(S, o);
    },
    /* tube à essai sur portoir ; niveaux : [{ h, coul, op }] de bas en haut ; adn = hauteur des filaments ; baguette */
    tubeessai: function (o) {
      var h = o.h || 170, r = o.r || 20, S = [], y = r, el = o.portoir === false ? 0 : 1, k0 = [0, 46, 0]; function fond(R, H1) { var P = []; for (var i = 0; i <= 8; i++) P.push([R * Math.sin(PI / 2 * i / 8), r - R * Math.cos(PI / 2 * i / 8)]); P.push([R, H1]); return P; }
      (o.niveaux || []).reduce(function (b, n, i) { var R = r - 2, P = i ? [[0, b], [R, b], [R, b + n.h], [0, b + n.h]] : fond(R, n.h).concat([[0, n.h]]); S.push(to(0, 0, 0, P, n.coul, { op: n.op || .7, mat: VERNI, double: true })); return b + n.h; }, 0);
      if (o.adn) { var g = des(9), L = []; for (var i = 0; i < 26; i++) { var P = [], t = g() * 6.28, q = 3 + g() * 9; for (var j = 0; j <= 7; j++) P.push([q * Math.cos(t + j * .8) * (1 - j * .06), o.adn - 6 + j * (3 + g() * 3.4), q * Math.sin(t + j * .8) * (1 - j * .06)]); L.push(souple(P, .55, i % 4 ? "#FFFFFF" : "#E9EEF6", { n: 5, mat: MAT })); } S = S.concat(avec(L, k0)); }
      if (o.baguette) S.push(a(souple([[1, o.adn || 40, 0], [5, h, 0], [10, h + 70, 0]], 2.2, "#BFD9E6", { op: .62, mat: VERNI }), { ec: k0 }));
      S.push(to(0, 0, 0, fond(r, h).concat([[r + 3, h + 1], [r + 3, h + 3], [r - 1, h + 2]]), "#D6E8F0", VERRE));
      if (el) { [0, h * .62].forEach(function (Y, i) { var F = [], m = 30; if (!i) { S.push(bo(0, -5, 0, 150, 8, 56, "#B98350", { mat: BOIS })); return; } var W1 = 75, Z = 28; for (var j = 0; j < m; j++) { var u = 2 * PI * j / m, v = 2 * PI * (j + 1) / m, R = r + 3, bord = function (t) { var c = Math.cos(t), s = Math.sin(t), e = Math.min(W1 / Math.max(1e-4, Math.abs(c)), Z / Math.max(1e-4, Math.abs(s))); return [c * e, s * e]; }, A = bord(u), B = bord(v); [Y, Y + 6].forEach(function (yy) { F.push([[R * Math.cos(u), yy, R * Math.sin(u)], [A[0], yy, A[1]], [B[0], yy, B[1]], [R * Math.cos(v), yy, R * Math.sin(v)]]); }); F.push([[A[0], Y, A[1]], [A[0], Y + 6, A[1]], [B[0], Y + 6, B[1]], [B[0], Y, B[1]]], [[R * Math.cos(u), Y, R * Math.sin(u)], [R * Math.cos(v), Y, R * Math.sin(v)], [R * Math.cos(v), Y + 6, R * Math.sin(v)], [R * Math.cos(u), Y + 6, R * Math.sin(u)]]); } S.push(ma(F, "#C08A55", { mat: BOIS, double: true })); }); [-1, 1].forEach(function (s) { S.push(bo(s * 71, h * .32, 0, 8, h * .66, 40, "#A9713F", { mat: BOIS })); }); }
      return poser(S, o);
    },
    /* acétabulaire, algue d'une seule cellule ; c = pied ; chapeau "ombrelle" ou "rayons" ; couleurs séparées pour la greffe */
    acetabulaire: function (o) {
      var S = [], P = o.pied || "#2F8F4E", T = o.tige || "#8CC63F", C = o.coulchapeau || P, g = des(4), i, e1 = [0, 30, 0], e2 = [0, 66, 0]; for (i = 0; i < 9; i++) { var t = i * .7, l = 20 + g() * 16; S.push(souple([[0, 14, 0], [l * .45 * Math.cos(t), 7, l * .45 * Math.sin(t)], [l * .8 * Math.cos(t + .2), 1, l * .8 * Math.sin(t + .2)], [l * Math.cos(t + .4), -9 - g() * 7, l * Math.sin(t + .4)]], [5, 3.6, 2.2, .5], P, { mat: MAT })); }
      S.push(souple([[0, 6, 0], [0, 20, 0], [0, 40, 0]], [8, 6, 4.6], P, { mat: MAT, op: .8 }), sp(0, 12, -2, 5.4, "#C62828", { mat: MAT }), sp(0, 12, -7.4, [4, 4, 2], "#E24B45", { mat: VERNI }), a(souple([[0, 40, 0], [2, 80, 0], [-1, 120, 0], [0, 160, 0]], 4.2, T, { mat: MAT }), { ec: e1 }));
      var n = 34, F = [], G = []; if (o.chapeau === "rayons") for (i = 0; i < 15; i++) { t = 2 * PI * i / 15; S.push(a(souple([[4 * Math.cos(t), 160, 4 * Math.sin(t)], [22 * Math.cos(t), 167, 22 * Math.sin(t)], [48 * Math.cos(t), 170, 48 * Math.sin(t)], [56 * Math.cos(t), 169, 56 * Math.sin(t)]], [2.4, 4.4, 5.6, 1.5], C, { mat: MAT, n: 10 }), { ec: e2 })); }
      else { S.push(a(nappe(function (u, v) { var t = 2 * PI * v, q = 3 + 53 * u; return [q * Math.cos(t), 160 + 13 * Math.sin(u * 1.5) - 3 * u * u + 1.5 * u * Math.cos(n * t), q * Math.sin(t)]; }, 12, n * 6, C, { mat: MAT }), { ec: e2 })); }
      S.push(a(sp(0, 162, 0, [6, 4, 6], C, { mat: MAT }), { ec: e2 })); return poser(S, o);
    },
    /* lit de bois garni d'un pagne ; moustiquaire : true ; ec de la moustiquaire = leve */
    lit: function (o) {
      var S = [], B = "#8A5530", i, L = 180, P = 100; [-1, 1].forEach(function (x) { [-1, 1].forEach(function (z) { S.push(to(x * 88, 0, z * 46, [[4, 0], [4.6, 6], [3.6, 9], [4.6, 13], [4.6, x > 0 ? 58 : 44], [3, x > 0 ? 61 : 47], [5, x > 0 ? 65 : 51], [0, x > 0 ? 69 : 55]], B, { n: 16, mat: BOIS })); }); S.push(bo(x * 88, x > 0 ? 42 : 34, 0, 4, x > 0 ? 28 : 16, 90, B, { mat: BOIS })); }); [-1, 1].forEach(function (z) { S.push(bo(0, 22, z * 46, 172, 9, 4, B, { mat: BOIS })); });
      function coussin(x, y, z, l, h, p, c, q) { return nappe(function (u, v) { var t = PI * u - PI / 2, w = 2 * PI * v, f = function (s, e) { return (s < 0 ? -1 : 1) * Math.pow(Math.abs(s), e); }; return [x + l / 2 * f(Math.cos(t), .3) * f(Math.cos(w), .3), y + h / 2 * f(Math.sin(t), .7), z + p / 2 * f(Math.cos(t), .3) * f(Math.sin(w), .3)]; }, 16, 48, c, q); }
      S.push(coussin(0, 33, 0, 172, 20, 88, "#EDE8DC", { mat: MAT }), coussin(66, 47, 0, 30, 13, 62, "#FFFFFF", { mat: MAT }), nappe(function (u, v) { var x = -86 + u * 118, t = (v - .5) * 2, z = t * 52, y = 43.8 + .7 * Math.sin(u * 26 + v * 9) * .8; if (Math.abs(z) > 44) { y -= (Math.abs(z) - 44) * 2.1; z = (z < 0 ? -1 : 1) * (45 + .6 * Math.sin(u * 40)); } return [x, y, z]; }, 40, 40, "#C9562C", { mat: MAT })); for (i = 0; i < 5; i++) S.push(nappe(function (u, v) { return [-76 + i * 24 + u * 7, 45.1, -43 + v * 86]; }, 2, 30, i % 2 ? "#F2C14A" : "#1E499B", { mat: MAT }));
      if (o.moustiquaire) { var e = o.leve ? [0, o.leve, 0] : null, M = nappe(function (u, v) { var w = 2 * PI * v, f = function (s) { return (s < 0 ? -1 : 1) * Math.pow(Math.abs(s), .42); }, q = Math.pow(u, .72), pli = 1 + .035 * Math.sin(v * 2 * PI * 34) * (1 - Math.abs(u - .5)), X = (15 * Math.cos(w) * (1 - q) + 95 * f(Math.cos(w)) * q) * pli, Z = (15 * Math.sin(w) * (1 - q) + 52 * f(Math.sin(w)) * q) * pli; return [X, 200 - 172 * u, Z]; }, 26, 204, "#EAF3F6", { op: .34, mat: MAT }); S.push(e ? a(M, { ec: e }) : M); var K = [to(0, 199, 0, [[14, 0], [15.5, 1.5], [14, 3], [12.5, 1.5], [14, 0]], "#1E499B", { mat: VERNI }), H.tuyau([[0, 201, 0], [0, 232, 0]], 1, "#5B616B"), H.tuyau([[-14, 201, 0], [0, 212, 0], [14, 201, 0]], .8, "#5B616B")]; S = S.concat(e ? avec(K, e) : K); }
      return poser(S, o);
    },
    /* anophèle posé, corps oblique (45°) ; t = 1 : 40 de long, très agrandi */
    anophele: function (o) {
      var S = [], N = "#4A3A2C", i; S.push(souple([[16, 16, 0], [8, 9, 0], [0, 2, 0], [-6, -4, 0]].map(function (p) { return [p[0], p[1] + 10, 0]; }), [.8, 2.2, 2.6, 2.4], N, { mat: MAT }), sp(-8, 5, 0, [5, 5, 4.4], "#5C4836", { mat: MAT }), sp(-14.6, .6, 0, 2.9, N, { mat: MAT }), souple([[-16, -.4, 0], [-21, -5, 0], [-26, -10, 0]], [.9, .6, .3], "#231A13", { n: 6 })); [-1, 1].forEach(function (s) { S.push(sp(-15.6, 1.4, s * 1.9, 1.4, "#7A1F1B"), souple([[-16, 0, s], [-20, -1.6, s * 2.4], [-24, -6, s * 2.6]], .35, N, { n: 5 }), ma([[[-6, 10, s * 1.6], [4, 19, s * 3.6], [15, 27, s * 5.4], [20, 28.6, s * 5], [17, 24, s * 2.4], [6, 13, s * 1]]], "#D9D2C4", { double: true, op: .62, mat: VERNI })); [[9, 18, s * 4.4], [14, 23, s * 4.2], [4, 15.6, s * 3]].forEach(function (p) { S.push(sp(p[0], p[1] + .4, p[2] + s * .2, [1.7, 1.2, .4], "#2B2018", { n: 8 })); });
        [[-11, -22, -12], [-8, 0, 16], [-5, 16, 13]].forEach(function (q, i) { S.push(souple([[q[0], 3, s * 2.4], [q[0] + q[1] * .3, 12 - i * 2, s * 11], [q[0] + q[1] * .7, 0, s * 17], [q[0] + q[1], -12, s * 21]], [.8, .6, .45, .3], N, { n: 5 })); }); }); return poser(S, o);
    },
    /* cellules ouvertes devant ; c = centre. celluleanimale : r, coul, simple = noyau seul ; cellulevegetale : l, h, p,
       chloro: false (épiderme d'oignon), complet = réticulum et Golgi, ecp = levée de la paroi, eco = sortie des organites */
    celluleanimale: function (o) {
      var r = o.r || 80, S = [], C = o.coul || "#F0B9A6", e = o.eco || 0;
      S.push(masse(0, 0, 0, r, .03, 5, C, { mat: MAT, nu: 40, nv: 64 }, devant(-.3)), masse(0, 0, 0, r * .955, .03, 5, ton(C, 1.08), { mat: MAT, nu: 40, nv: 64 }, devant(-.3)));
      S.push(to(0, 0, 0, [[0, -r * .1], [r * .9, -r * .1], [r * .9, r * .02], [0, r * .02]], ton(C, 1.12), { axe: "z", n: 56, op: .5, mat: VERNI }));
      return poser(S.concat(noyau(r * .06, r * .04, -r * .26, r * .33, e), o.simple ? grains(r * .72, r * .2, 14) : mito(-r * .5, r * .36, -r * .24, r * .2, 35, [-e, e * .5, -e * .6]).concat(mito(r * .52, -r * .4, -r * .24, r * .19, -30, [e, -e * .5, -e * .6]), mito(-r * .18, -r * .6, -r * .24, r * .17, 8, [0, -e, -e * .6]), golgi(r * .5, r * .36, -r * .24, r * .24, [e, e * .6, -e * .6]), reticulum(-r * .38, -r * .1, -r * .22, r * .3, [-e, -e * .2, -e * .6]))), o);
    },
    cellulevegetale: function (o) {
      var l = (o.l || 220) / 2, h = (o.h || 150) / 2, p = (o.p || 90) / 2, e = o.eco || 0, ep = o.ecp || [0, 0, 0], S = [], g = devant(-.3), oignon = o.chloro === false, MU = oignon ? "#C9B26A" : "#5E9B3C";
      S.push(a(pave(l, h, p, MU, { mat: VERNI }, g), { ec: ep }), a(pave(l * .965, h * .95, p * .95, ton(MU, 1.22), { mat: VERNI }, g), { ec: ep }), pave(l * .94, h * .915, p * .92, "#DDE8B4", { mat: MAT }, g));
      S.push(a(pave(l * .56, h * .6, p * .5, "#8CC3E6", { op: .5, mat: VERNI }), { }));
      S = S.concat(noyau(l * .7, h * .38, -p * .42, h * .27, e));
      if (oignon) return poser(S, o);
      [[-.72, .56, 20], [-.76, -.1, 80], [-.5, -.74, -8], [.12, -.76, 6], [.0, .77, -4], [.76, -.3, 85]].forEach(function (q, i) { S = S.concat(chloroplaste(l * q[0], h * q[1], -p * .42, h * .2, q[2], i ? [e * q[0], e * q[1], -e * .3] : [-e * .8, e * .7, -e * .6])); });
      S = S.concat(mito(-l * .4, h * .76, -p * .44, h * .13, -8, [-e * .2, e, -e * .6]), mito(l * .66, -h * .72, -p * .44, h * .13, 12, [e * .7, -e, -e * .6]));
      if (o.complet) S = S.concat(golgi(l * .42, h * .74, -p * .46, h * .17, [e * .5, e * 1.1, -e * .6]), reticulum(-l * .8, -h * .52, -p * .4, h * .2, [-e, -e * .8, -e * .6]));
      return poser(S, o);
    },
    /* ADN en double hélice droite, axe vertical ; h, r, seq = "ATGC…" du brin 1 ; ouvre = écart des deux brins au curseur */
    adn: function (o) {
      var h = o.h || 260, r = o.r || 44, Q = (o.seq || "ATGCCGTAAGCTTACGGATCCAT").split(""), n = Q.length, pas = h / n, S = [], K = { A: "#3FA35B", T: "#D9493A", G: "#F0B429", C: "#3D6FD1" }, V = { A: "T", T: "A", G: "C", C: "G" }, w = o.ouvre || 0, sil = 2.45;
      function pt(i, f, q) { var t = i * 2 * PI / 10.5 + f; return [q * Math.cos(t), -h / 2 + (i + .5) * pas, q * Math.sin(t)]; }
      [0, sil].forEach(function (f, k) { var P = [], s = k ? 1 : -1, ec = [s * w, 0, 0]; for (var i = -1; i <= n * 3; i++) P.push(pt(i / 3 - .2, f, r)); S.push(a(H.tuyau(P, r * .1, k ? "#8E9BB3" : "#5F6F8C", { n: 12, mat: VERNI }), { ec: ec }));
        Q.forEach(function (b, i) { var A = pt(i, f, r), B = pt(i, k ? 0 : sil, r), m = A.map(function (v, j) { return (v + B[j]) / 2; }), j0 = A.map(function (v, j) { return v + (m[j] - v) * .985; }); S.push(a(H.tuyau([A, j0], r * .085, K[k ? V[b] : b], { n: 9, mat: MAT }), { ec: ec }), a(sp(A[0], A[1], A[2], r * .135, k ? "#7886A1" : "#4B5A76", { n: 12, mat: VERNI }), { ec: ec })); }); });
      return poser(S, o);
    },
    /* macrophage ouvert devant ; pseudopodes vers +x refermés sur une bactérie ; ecb = recul de la bactérie */
    macrophage: function (o) {
      var r = o.r || 90, C = o.coul || "#C9B6E4", S = [], g = devant(-.34);
      S.push(masse(0, 0, 0, [r, r * .92, r * .8], .075, 7, C, { mat: MAT, nu: 44, nv: 70 }, g), masse(0, 0, 0, [r * .95, r * .87, r * .75], .075, 7, ton(C, 1.1), { mat: MAT, nu: 44, nv: 70 }, g));
      S.push(to(0, 0, 0, [[0, 0], [r * .84, 0], [r * .84, r * .08], [0, r * .08]], ton(C, 1.16), { axe: "z", n: 56, op: .55, mat: VERNI }));
      [1, -1].forEach(function (s) { S.push(souple([[r * .86, s * r * .4, 6], [r * 1.08, s * r * .6, -2], [r * 1.5, s * r * .56, -6], [r * 1.82, s * r * .2, -4]], [r * .27, r * .22, r * .16, r * .07], C, { n: 20, mat: MAT })); });
      S.push(souple([[-r * .9, r * .36, 6], [-r * 1.12, r * .52, 0], [-r * 1.28, r * .5, 4]], [r * .2, r * .11, r * .04], C, { n: 16, mat: MAT }), souple([[-r * .76, -r * .58, 6], [-r * .98, -r * .84, 0], [-r * 1.2, -r * .9, 4]], [r * .2, r * .1, r * .04], C, { n: 16, mat: MAT }));
      /* noyau en rein */
      S.push(nappe(function (u, v) { var t = PI * u, w = 2 * PI * v, y = Math.cos(t), q = Math.sin(t), b = .25 * (1 - y * y) - .1; return [-r * .46 + r * (.23 * q * Math.cos(w) + b * .55), r * (.02 + .43 * y), -r * .22 + r * .2 * q * Math.sin(w)]; }, 34, 40, "#7A52B3", { mat: MAT }), sp(-r * .3, r * .1, -r * .4, r * .06, "#4B2A80", { mat: MAT }));
      S.push(sp(r * .3, -r * .3, -r * .2, r * .22, "#E9DDF6", { op: .5, mat: VERNI }), sp(r * .3, -r * .3, -r * .2, [r * .13, r * .07, r * .07], "#2A8F6E", { mat: MAT }));
      [[.02, .4], [.3, .3], [-.04, -.5], [.04, -.12], [.46, .02], [-.12, .62]].forEach(function (q) { S.push(sp(q[0] * r, q[1] * r, -r * .2, r * .062, "#D2453C", { n: 14, mat: VERNI })); });
      return poser(S, o);
    }
  });
  /* ── organites ── */
  function devant(z) { return { f: function (u, v) { return Math.sin(PI * u) * Math.sin(2 * PI * v) - z; } }; }
  function pave(l, h, p, c, q, g) { function s(v, k) { return Math.sign(v) * Math.pow(Math.abs(v), k); } return nappe(function (u, v) { var t = PI * u, w = 2 * PI * v, X = s(Math.sin(t), .32) * s(Math.cos(w), .32), Y = s(Math.cos(t), .32), Z = s(Math.sin(t), .32) * s(Math.sin(w), .32); return [l * X, h * Y, p * Z]; }, 44, 72, c, q, g); }
  function noyau(x, y, z, r, e) { return avec([masse(x, y, z, r, .025, 5, "#7A52B3", { mat: MAT }), sp(x - r * .3, y + r * .25, z - r * .72, r * .3, "#4B2A80", { mat: MAT })], [e * .5, e * .8, -e * .8]); }
  function grains(R, r, n) { var g = des(11), L = []; for (var i = 0; i < n; i++) { var t = i * 2.4, q = R * Math.sqrt((i + .5) / n); if (Math.hypot(q * Math.cos(t), q * Math.sin(t)) < r * 2.2) continue; L.push(sp(q * Math.cos(t), q * Math.sin(t), -r * .5, r * (.1 + g() * .1), "#D98C6A", { n: 10, mat: MAT })); } return L; }
  function tourne(L, x, y, d) { var c = Math.cos(d * PI / 180), s = Math.sin(d * PI / 180), f = function (q) { var X = q[0] - x, Y = q[1] - y; return [x + X * c - Y * s, y + X * s + Y * c, q[2]]; }; return L.map(function (p) { return a(a({}, p), p.faces ? { faces: p.faces.map(function (F) { return F.map(f); }) } : { c: f(p.c) }); }); }
  function ellipse(x, y, z, A, B, C, c, q, g) { return nappe(function (u, v) { var t = PI * u, w = 2 * PI * v; return [x - A * Math.cos(t), y + B * Math.sin(t) * Math.cos(w), z + C * Math.sin(t) * Math.sin(w)]; }, 18, 28, c, q, g); }
  /* mitochondrie ouverte sur ses crêtes */
  function mito(x, y, z, r, d, ec) { var g = devant(-.42), L = [ellipse(x, y, z, r * 1.55, r * .8, r * .8, "#C8603A", { mat: MAT }, g), ellipse(x, y, z + r * .1, r * 1.42, r * .66, r * .6, "#F3B98C", { mat: MAT })], P = []; for (var i = 0; i <= 14; i++) P.push([x - r * 1.1 + i * r * 2.2 / 14, y + (i % 2 ? 1 : -1) * r * .5 * Math.sin(PI * (i + 1) / 16), z - r * .52]); L.push(H.tuyau(doux(P), r * .07, "#A8431F", { n: 7, mat: MAT })); return avec(tourne(L, x, y, d), ec); }
  /* chloroplaste ouvert sur ses piles de thylakoïdes */
  function chloroplaste(x, y, z, r, d, ec) { var g = devant(-.42), L = [ellipse(x, y, z, r * 1.6, r * .85, r * .8, "#3E8E3A", { mat: VERNI }, g), ellipse(x, y, z + r * .1, r * 1.46, r * .7, r * .6, "#A9D27A", { mat: VERNI })]; [-.85, -.28, .28, .85].forEach(function (u) { for (var k = -1; k <= 1; k++) L.push(ellipse(x + u * r, y + k * r * .22, z - r * .46, r * .23, r * .09, r * .16, "#1F6B2C", { mat: VERNI })); }); return avec(tourne(L, x, y, d), ec); }
  /* appareil de Golgi : saccules empilés et vésicules */
  function golgi(x, y, z, r, ec) { var L = [], i; for (i = 0; i < 4; i++) L.push(souple([[x - r * (1 - i * .08), y + (i - 1.5) * r * .3 + r * .24, z], [x, y + (i - 1.5) * r * .3 - r * .06, z - r * .1], [x + r * (1 - i * .08), y + (i - 1.5) * r * .3 + r * .24, z]], [r * .13, r * .09, r * .13], i % 2 ? "#F2C14E" : "#E0A02E", { n: 10, mat: MAT })); [[-1.15, .75], [1.2, .7], [.3, -.95], [-.5, -.85]].forEach(function (q) { L.push(sp(x + q[0] * r, y + q[1] * r, z - r * .1, r * .13, "#F2C14E", { n: 12, mat: MAT })); }); return avec(L, ec); }
  /* réticulum granuleux : feuillets sinueux et ribosomes */
  function reticulum(x, y, z, r, ec) { var L = [], i, j; for (i = 0; i < 3; i++) { var P = []; for (j = 0; j <= 6; j++) P.push([x + (i - 1) * r * .42 + Math.sin(j * 1.25) * r * .13, y - r + j * r / 3, z]); P = doux(P); L.push(H.tuyau(P, r * .1, "#5B8FCB", { n: 9, mat: MAT })); P.forEach(function (p, k) { if (k % 3 === 1) L.push(sp(p[0] + (k % 2 ? 1 : -1) * r * .12, p[1], z - r * .07, r * .05, "#23406F", { n: 8, mat: MAT })); }); } return avec(L, ec); }
  /* ── coques coupées net par un plan : centre, demi-axes, plan zc (−1…1), épaisseur e, couleurs dehors, dedans, tranche ; m(angle) = contour ── */
  function coque(x, y, z, A, B, C, zc, e, c, di, tr, m, q) {
    var P = function (A, B, C) { return function (u, v) { var t = PI * u, w = 2 * PI * v, X = -A * Math.cos(t), Y = B * Math.sin(t) * Math.cos(w), k = m ? m(Math.atan2(Y / B, X / A)) : 1; return [x + X * k, y + Y * k, z + C * Math.sin(t) * Math.sin(w)]; }; }, z2 = zc * C / (C - e), a1 = Math.sqrt(1 - zc * zc), a2 = Math.sqrt(1 - z2 * z2), nu = A < 40 ? 18 : 34, nv = A < 40 ? 28 : 56;
    return [nappe(P(A, B, C), nu, nv, c, a({ mat: MAT }, q), devant(zc)), nappe(P(A - e, B - e, C - e), nu, nv, di, a({ mat: MAT }, q), devant(z2)), nappe(function (u, v) { var t = 2 * PI * v, s1 = (A - e) * a2, s2 = (B - e) * a2, X = Math.cos(t) * (s1 + (A * a1 - s1) * u), Y = Math.sin(t) * (s2 + (B * a1 - s2) * u), k = m ? m(Math.atan2(Y / B, X / A)) : 1; return [x + X * k, y + Y * k, z + zc * C]; }, 1, nv, tr || c, { mat: MAT })];
  }
  /* devant transparent de la coque, qui se soulève */
  function capot(x, y, z, A, B, C, zc, c, ec) { return [nappe(function (u, v) { var t = PI * u, w = 2 * PI * v; return [x - A * Math.cos(t), y + B * Math.sin(t) * Math.cos(w), z + C * Math.sin(t) * Math.sin(w)]; }, 26, 44, c, { mat: VERNI, op: .24, ec: ec }, { f: function (u, v) { return zc - Math.sin(PI * u) * Math.sin(2 * PI * v); } })]; }
  function bouge(L, d) { return L.map(function (p) { return a(a({}, p), { faces: p.faces.map(function (f) { return f.map(function (q) { return [q[0] + d[0], q[1] + d[1], q[2] + d[2]]; }); }) }); }); }
  function fleche(P, r, c, q) { var n = P.length, A = P[n - 2], B = P[n - 1], l = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), t = 1 - Math.min(.8, r * 5 / l), M = A.map(function (v, i) { return v + (B[i] - v) * t; }); return H.tuyau(P.slice(0, -1).concat([M, M.map(function (v, i) { return v + (B[i] - v) * .02; }), B]), P.slice(0, -1).map(function () { return r; }).concat([r, r * 2.5, .1]), c, a({ n: 12, mat: MAT }, q)); }
  var BASES = { A: "#3FA35B", T: "#D9493A", U: "#E8822E", G: "#F0B429", C: "#3D6FD1" }, FACE = { A: "T", T: "A", G: "C", C: "G", U: "A" }, ARN = { A: "U", T: "A", G: "C", C: "G", U: "A" };
  /* brin à plat : montant suivant y(x), bases tournées vers le bas (s = −1) ou le haut (s = 1) */
  function brin(X, Y, z, seq, s, l, c, q) { var L = [H.tuyau(X.map(function (x, i) { return [x, Y[i], z]; }), 3.4, c, { n: 12, mat: VERNI })]; seq.split("").forEach(function (b, i) { L.push(sp(X[i], Y[i], z, 5, ton(c, .8), { n: 14, mat: VERNI }), cy(X[i], Y[i] + (s < 0 ? -l : 0), z, 4, l, BASES[b], { n: 16, mat: MAT })); }); return q ? avec(L, q) : L; }
  function contour(g, k) { return function (t) { return 1 + (k || .03) * (Math.sin(3 * t + g) + .6 * Math.sin(5 * t + 2 * g)); }; }
  /* follicule coupé : r ; antre = cavité ; ovocyte décalé sur son pédicule */
  function follicule(x, y, z, r, antre) { var L = coque(x, y, z, r, r, r, -.05, r * (antre ? .24 : .3), "#C9789B", antre ? "#CFE6F3" : "#EFC3D2", "#8E4C86"); if (antre) L.push(sp(x - r * .4, y - r * .32, z, r * .3, "#8E4C86", { mat: MAT })); L.push(sp(x - (antre ? r * .38 : 0), y - (antre ? r * .3 : 0), z - r * .16, r * (antre ? .2 : .42), "#F6D77A", { mat: MAT }), sp(x - (antre ? r * .36 : 0), y - (antre ? r * .28 : 0), z - r * (antre ? .32 : .52), r * (antre ? .08 : .15), "#7A52B3", { n: 14, mat: MAT })); return L; }
  O.ajouter({
    /* mitochondrie ouverte ; l = demi-longueur ; capot = levée de la membrane externe, devant */
    mitochondrie: function (o) {
      var l = o.l || 150, h = l * .46, p = l * .42, zc = -.3, S = coque(0, 0, 0, l, h, p, zc, l * .022, "#B9502F", "#D9774E", "#8F3A20").concat(coque(0, 0, 0, l * .945, h * .885, p * .885, zc * 1.13, l * .022, "#E89A6A", "#F7CFA9", "#C4622F")), i, n = 9;
      for (i = 0; i < n; i++) { var x = (-.74 + 1.48 * i / (n - 1)) * l, H1 = h * .86 * Math.sqrt(1 - x * x / (l * l * .8) - .06), s = i % 2 ? 1 : -1, b = H1 * .72, P = bouge([pave(l * .034, b, p * .3, "#E07B45", { mat: MAT })], [x, s * (H1 - b), -p * .02]); S = S.concat(P); }
      for (i = 0; i < 26; i++) { var u = -.8 + 1.6 * ((i * .618) % 1), w = -.5 + ((i * .377) % 1); S.push(sp(u * l, w * h * 1.1 * Math.sqrt(1 - u * u), -p * .02, l * .011, "#8F4A9E", { n: 10, mat: MAT })); }
      if (o.capot) S = S.concat(capot(0, 0, 0, l, h, p, zc, "#D9774E", o.capot));
      return poser(S, o);
    },
    /* grand chloroplaste ouvert ; l = demi-longueur ; capot = levée de l'enveloppe */
    chloroplaste: function (o) {
      var l = o.l || 150, h = l * .46, p = l * .42, zc = -.3, S = coque(0, 0, 0, l, h, p, zc, l * .02, "#2F7D34", "#5BA84A", "#225E28", null, { mat: VERNI }).concat(coque(0, 0, 0, l * .95, h * .89, p * .89, zc * 1.12, l * .02, "#5BA84A", "#CDE8A6", "#2F7D34", null, { mat: VERNI })), z = -p * .12;
      [[-.66, -.06, 4], [-.36, .3, 5], [-.3, -.34, 5], [.02, .02, 7], [.34, .36, 5], [.36, -.32, 5], [.68, .04, 4]].forEach(function (g, k) { var x = g[0] * l, y = g[1] * h, i, n = g[2], e = l * .036, r = l * .11; for (i = 0; i < n; i++) S.push(to(x, y + (i - n / 2) * e, z, [[0, 0], [r * .9, 0], [r, e * .25], [r, e * .55], [r * .9, e * .8], [0, e * .8]], i % 2 ? "#1F6B2C" : "#2E8B3A", { n: 30, mat: VERNI })); });
      [[-.66, -.06, -.36, .28], [-.36, .24, .02, .06], [-.3, -.34, .02, -.02], [.02, .1, .34, .36], [.02, -.08, .36, -.32], [.36, -.26, .68, .04], [-.3, -.42, .36, -.42]].forEach(function (g) { S.push(nappe(function (u, v) { var t = u * u * (3 - 2 * u); return [(g[0] + (g[2] - g[0]) * u) * l, (g[1] + (g[3] - g[1]) * t) * h, z + (v - .5) * l * .12]; }, 14, 2, "#3E9A48", { mat: VERNI })); });
      [[-.52, .52], [.12, -.6], [.56, -.46]].forEach(function (g) { S.push(sp(g[0] * l, g[1] * h, z, [l * .05, l * .026, l * .03], "#F6F1DC", { mat: MAT })); });
      if (o.capot) S = S.concat(capot(0, 0, 0, l, h, p, zc, "#5BA84A", o.capot));
      return poser(S, o);
    },
    /* ribosome sur un ARN messager, ouvert devant. arnm = "AUG…" (5' à gauche) ; p = numéro du codon du site P (0…) ;
       arnt : [{ k: codon, aa: couleur, ec, aaec }] ; chaine : [couleurs] ; ecart = séparation des sous-unités ; avance = pas du ribosome */
    ribosome: function (o) {
      var q = o.arnm || "AUGGUGCACUAA", n = q.length, b = o.b || 14, x = function (i) { return (i - (n - 1) / 2) * b; }, X = [], i, xc = x(3 * (o.p || 0) + 2.5), S, e = o.ecart || 0, d = o.avance || 0, g = devant(-.12);
      for (i = -1; i <= n; i++) X.push(x(i)); S = [H.tuyau(X.map(function (v) { return [v, 0, 0]; }), 3.2, "#C2477F", { n: 12, mat: VERNI })];
      q.split("").forEach(function (c, i) { S.push(cy(x(i), 0, 0, 3.8, 12, BASES[c], { n: 16, mat: MAT })); });
      (o.arnt || []).forEach(function (t) { var u = x(3 * t.k + 1), T = "#2A9D9A", L = [H.tuyau(doux([[u - b, 25, 0], [u - b * .5, 28.5, 0], [u, 29.5, 0], [u + b * .5, 28.5, 0], [u + b, 25, 0]]), 3.4, T, { n: 10, mat: MAT }), souple([[u, 28, 0], [u - 3, 42, 0], [u + 3, 56, 0], [u, 72, 0]], [6, 5, 5.4, 4], T, { n: 14, mat: MAT }), masse(u - 9, 52, 0, [7, 5, 5], .03, 4, ton(T, 1.18), { mat: MAT }), masse(u + 9, 52, 0, [7, 5, 5], .03, 4, ton(T, 1.18), { mat: MAT })];
        for (var j = 0; j < 3; j++) L.push(cy(u + (j - 1) * b, 12.4, 0, 3.8, 12, BASES[ARN[q[3 * t.k + j]]], { n: 16, mat: MAT })); S = S.concat(t.ec ? avec(L, t.ec) : L); if (t.aa) { i = sp(u, 82, 0, 10.5, t.aa, { n: 26, mat: VERNI }); S.push(t.aaec ? a(i, { ec: t.aaec }) : i); } });
      if (o.chaine) { var P = [], u0 = x(3 * (o.p || 0) + 1); o.chaine.forEach(function (c, i) { var k = i + 1, y = 82 + (k < 4 ? k * 18 : 54 + (k - 3) * 3), z = -2, v = u0 - 5 * Math.sin(k * 1.1) - (k > 3 ? (k - 3) * 18 : 0); P.push([v, y, z]); S.push(sp(v, y, z, 10, c, { n: 24, mat: VERNI })); }); S.push(H.tuyau([[u0, 82, 0]].concat(P), 2.4, "#6B7280", { n: 8, mat: MAT })); }
      var G = [masse(xc, 70, 4, [66, 62, 46], .05, 5, "#5E86C4", { mat: MAT, nu: 40, nv: 64 }, g), masse(xc, 70, 4, [60, 56, 41], .05, 5, "#A9C1E6", { mat: MAT, nu: 40, nv: 64 }, g), masse(xc - 44, 112, 10, [15, 20, 15], .05, 5, "#5E86C4", { mat: MAT }), masse(xc + 46, 108, 10, [16, 15, 14], .05, 5, "#5E86C4", { mat: MAT })], R = [masse(xc, -21, 2, [60, 16, 34], .07, 6, "#8CA9D6", { mat: MAT }), masse(xc - 42, -10, 12, [20, 12, 18], .05, 5, "#8CA9D6", { mat: MAT })];
      if (e || d) { avec(G, [d, e, 0]); avec(R, [d, -e * .7, 0]); } return poser(S.concat(G, R), o);
    },
    /* deux brins d'ADN écartés et l'ARN messager. brin = brin transcrit lu de 3' (gauche) vers 5' ; arn = recul de l'ARN au départ (se place au curseur) ;
       sortie = déplacement de l'ARN déjà placé ; poly = glissement de l'ARN polymérase */
    transcription: function (o) {
      var q = o.brin || "TACCCAGTAACT", n = q.length, b = o.b || 21, X = q.split("").map(function (c, i) { return (i - (n - 1) / 2) * b; }), Z = function (v) { return X.map(function () { return v; }); }, d = o.arn || [0, 0, 0], c1 = q.replace(/./g, function (c) { return FACE[c]; }), m = q.replace(/./g, function (c) { return ARN[c]; }), S = brin(X, Z(0), 0, q, 1, 17, "#5F6F8C");
      S = S.concat(brin(X, X.map(function (x, i) { return 72 + 30 * Math.sin(PI * i / (n - 1)); }), 0, c1, -1, 17, "#8E9BB3"));
      S = S.concat(brin(X.map(function (x) { return x + d[0]; }), Z(35 + d[1]), d[2], m, -1, 17, "#C2477F", o.arn ? d.map(function (v) { return -v; }) : o.sortie));
      if (o.poly) S.push(a(masse(o.px || 0, 34, 6, [44, 62, 30], .05, 5, "#F0912E", { op: .36, mat: VERNI }), { ec: o.poly }));
      return poser(S, o);
    },
    /* noyau ouvert devant, enveloppe percée de pores ; r */
    noyauouvert: function (o) { var r = o.r || 120, S = coque(0, 0, 0, r * 1.25, r, r, -.12, r * .05, "#8E6BC0", "#D9CBEF", "#6B4AA3"); semis(60).forEach(function (d) { if (d[2] < .06) return; S.push(sp(d[0] * r * 1.22, d[1] * r * .975, d[2] * r * .975, [r * .045, r * .045, r * .045], "#4B2A80", { n: 12, mat: MAT })); }); return poser(S, o); },
    /* échelle d'ADN à plat, faite de perles, qui se torsade au curseur ; h, r, seq */
    echelleadn: function (o) {
      var q = (o.seq || "ATGCCGTAACG").split(""), n = q.length, h = o.h || 230, r = o.r || 42, pas = h / n, S = []; function per(x, y, i, R, c) { var t = (i - (n - 1) / 2) * 2 * PI / 10.5, X = x * Math.cos(t), Z = x * Math.sin(t); S.push(sp(x, y, 0, R, c, { n: 12, mat: VERNI, ec: [X - x, 0, Z] })); }
      for (var i = 0; i < n * 5; i++) { var k = i / 5 - .4, y = -h / 2 + (k + .5) * pas; per(-r, y, k, 5.4, "#5F6F8C"); per(r, y, k, 5.4, "#8E9BB3"); }
      q.forEach(function (c, i) { var y = -h / 2 + (i + .5) * pas; for (var j = 1; j <= 8; j++) { var x = r - 1 - j * (r - 2) / 8.6; per(-x, y, i, 3.8, BASES[c]); per(x, y, i, 3.8, BASES[FACE[c]]); } }); return poser(S, o);
    },
    /* épi de maïs de F2, dans ses spathes ; h ; ecart = écartement des rangs ; 9 jaunes lisses, 3 jaunes ridés, 3 blancs lisses, 1 blanc ridé */
    epimais: function (o) {
      var R = 14, N = 24, h = o.h || 220, S = [], g = des(5), T = [], i, j, K = ["#F2B21F", "#D08F14", "#F7F0DC", "#D9CDAE"], prof = function (u) { return 31 * Math.pow(Math.max(0, 1 - Math.pow(u, 5)), .5) * (.9 + .1 * Math.sin(PI * u)); };
      for (i = 0; i < R * N; i++) T.push(i < R * N * 9 / 16 ? 0 : i < R * N * 12 / 16 ? 1 : i < R * N * 15 / 16 ? 2 : 3); for (i = T.length - 1; i > 0; i--) { j = Math.floor(g() * (i + 1)); var x = T[i]; T[i] = T[j]; T[j] = x; }
      S.push(to(0, -h / 2, 0, [0, .2, .4, .6, .8, .92, 1].map(function (u) { return [Math.max(.1, prof(u) - 5), u * h]; }), "#E9D9B0", { n: 28, mat: MAT }));
      for (i = 0; i < R; i++) { var t = 2 * PI * i / R, er = [Math.cos(t), Math.sin(t)], G = [[], [], [], []]; for (j = 0; j < N; j++) { var u = (j + .5) / N, q = prof(u), k = T[i * N + j], ride = k % 2, nu = O.leger ? 4 : 6, nv = O.leger ? 6 : 10, P = []; for (var m = 0; m <= nu; m++) { P.push([]); for (var w = 0; w <= nv; w++) { var A = PI * m / nu, B = 2 * PI * w / nv, a1 = Math.cos(A), a2 = Math.sin(A) * Math.cos(B), a3 = Math.sin(A) * Math.sin(B), f = ride ? .8 + .17 * Math.sin(B * 3 + j) * Math.sin(A * 2.2 + i) : 1, rr = q + a1 * (ride ? 4.8 : 7.4) * f, tt = a2 * Math.max(2, q * .222) * f, yy = a3 * h / N * .52 * f; P[m].push([er[0] * rr - er[1] * tt, -h / 2 + u * h + yy, er[1] * rr + er[0] * tt]); } } for (m = 0; m < nu; m++) for (w = 0; w < nv; w++) G[k].push([P[m][w], P[m + 1][w], P[m + 1][w + 1], P[m][w + 1]]); }
        G.forEach(function (F, k) { if (F.length) S.push(ma(F, K[k], { double: true, mat: k % 2 ? MAT : VERNI, ec: o.ecart ? [er[0] * o.ecart, 0, er[1] * o.ecart] : null })); }); }
      [.2, 1.5, 2.7, 3.9, 5.1].forEach(function (t, i) { S.push(nappe(function (u, v) { var e = (v - .5) * 1.5 * Math.pow(1 - u, .7) , q = 15 + 34 * Math.sin(u * 1.75) + u * u * 16; return [q * Math.cos(t + e), -h / 2 - 28 + u * (104 - i * 7), q * Math.sin(t + e)]; }, 18, 8, i % 2 ? "#8FB04A" : "#A5C25C", { mat: VERNI })); }); S.push(souple([[0, -h / 2 - 48, 0], [1, -h / 2 - 34, 0], [0, -h / 2 - 8, 0]], [7, 9, 14], "#93AE52", { mat: VERNI }));
      return poser(S, o);
    },
    /* tronçon d'axone ouvert devant : double couche de phospholipides, canaux à Na⁺ (vert) et à K⁺ (violet) ; ions = course des ions au curseur */
    axone: function (o) {
      var l = (o.l || 340) / 2, r = 74, S = [gaine(-l, l, k(r - 9), k(r - 5.5), -28, 208, "#F1DDB0", { mat: MAT }), gaine(-l, l, k(r - 4.5), k(r - 1), -28, 208, "#F1DDB0", { mat: MAT })], i, e = o.ions || 0;
      [-28, 208].forEach(function (d) { var t = d * PI / 180; for (i = 0; i <= 44; i++) [r, r - 10].forEach(function (q) { S.push(sp(-l + i * l / 22, q * Math.cos(t), q * Math.sin(t), 3.7, "#D98C5A", { n: 10, mat: VERNI })); }); });
      for (i = 0; i <= 26; i++) { var t = (-28 + i * 236 / 26) * PI / 180; [-l, l].forEach(function (x) { [r, r - 10].forEach(function (q) { S.push(sp(x, q * Math.cos(t), q * Math.sin(t), 3.7, "#D98C5A", { n: 10, mat: VERNI })); }); }); }
      function canal(x, c, ion, s) { S.push(to(x, r - 20, 0, [[7, 0], [15, -3], [19, 3], [16, 11], [16, 19], [20, 27], [15, 32], [7, 29], [6, 15], [7, 0]], c, { n: 34, mat: VERNI, double: true })); [s > 0 ? 38 : -4, s > 0 ? 58 : -24, s > 0 ? 84 : -46].forEach(function (y, i) { S.push(sp(x + (i - 1) * (i === 1 ? 0 : 7), r - 6 + y - (s > 0 ? 0 : 16), i === 1 ? -4 : 2, 5.6, ion, { n: 18, mat: VERNI, ec: e ? [0, -s * e, 0] : null })); }); }
      canal(-l * .62, "#2F9E5B", "#F2C230", 1); canal(-l * .18, "#2F9E5B", "#F2C230", 1); canal(l * .28, "#7B4FB8", "#B48AE0", -1); canal(l * .7, "#7B4FB8", "#B48AE0", -1); return poser(S, o);
    },
    /* globule blanc translucide ; genre "lymphocyte", "granulocyte", "monocyte", "souche" ; r ; plat = étalé sur une lame */
    globuleblanc: function (o) {
      var r = o.r || 30, S = [], C = o.coul || { lymphocyte: "#BFD3EE", granulocyte: "#F3CFC9", monocyte: "#D5DBE6", souche: "#F0C48E" }[o.genre || "lymphocyte"], N = o.noyau || "#6B3FA0", g = des(8), i;
      if (o.genre === "granulocyte") { var P = [[-.42, .16], [-.12, -.3], [.36, -.12], [.3, .36]]; P.forEach(function (p) { S.push(masse(p[0] * r, p[1] * r, 0, [r * .27, r * .25, r * .24], .05, 5, N, { mat: MAT })); }); S.push(H.tuyau(doux(P.map(function (p) { return [p[0] * r, p[1] * r, 0]; })), r * .08, N, { n: 8, mat: MAT })); semis(34).forEach(function (d) { S.push(masse(d[0] * r * .78, d[1] * r * .78, d[2] * r * .7, r * .045, 0, 1, "#D0587A", { mat: MAT, nu: 5, nv: 8 })); }); }
      else if (o.genre === "monocyte") S.push(nappe(function (u, v) { var t = PI * u, w = 2 * PI * v, y = Math.cos(t), q = Math.sin(t), b = .4 * (1 - y * y) - .22; return [r * (.3 * q * Math.cos(w) - b), r * .64 * y, r * .34 * q * Math.sin(w)]; }, 26, 30, N, { mat: MAT }));
      else S.push(masse(0, 0, 0, r * (o.genre === "souche" ? .56 : .72), .04, 5, N, { mat: MAT }));
      S.push(masse(0, 0, 0, r, o.genre === "monocyte" ? .06 : .03, 6, C, { op: .4, mat: VERNI })); if (o.plat) S = S.map(function (p) { return a(a({}, p), { faces: p.faces.map(function (f) { return f.map(function (q) { return [q[0], q[2] * .22, q[1]]; }); }) }); });
      return poser(S, o);
    },
    /* thymus à deux lobes ; c = centre ; t = 1 : 60 de haut */
    thymus: function (o) { return poser([-1, 1].map(function (s) { return masse(s * 13, s * 2, 0, [15, 30, 12], .1, 7, s < 0 ? "#E3A59B" : "#DB978D", { mat: MAT }); }).concat([masse(0, 6, 1, [8, 12, 8], .08, 6, "#DFA096", { mat: MAT })]), o); },
    /* os long ouvert devant sur la moelle rouge ; l */
    osmoelle: function (o) { var l = (o.l || 130) / 2, re = function (x) { var u = Math.abs(x) / l; return 24 + 13 * Math.pow(u, 5); }, S = [gaine(-l, l, function (x) { return re(x) - 6; }, re, -42, 222, "#EFE4C8", { mat: MAT }), H.tuyau(Array.apply(0, Array(15)).map(function (q, i) { return [-l * .97 + i * l * 1.94 / 14, 0, 4]; }), Array.apply(0, Array(15)).map(function (q, i) { return re(-l * .97 + i * l * 1.94 / 14) - 7; }), "#B5302B", { n: 26, mat: MAT })], g = des(4); for (var i = 0; i < 40; i++) { var x = (g() - .5) * l * 1.8, t = (g() - .5) * 2.2, q = re(x) - 7; S.push(sp(x, q * Math.sin(t), 4 - q * Math.cos(t), 2.2 + g() * 1.6, i % 3 ? "#D9574E" : "#F1D9A8", { n: 10, mat: MAT })); } return poser(S, o); },
    fleche3: function (o) { return [fleche(o.pts.length > 2 ? doux(o.pts) : o.pts, o.r || 2.4, o.coul || "#5B6473", o.ec ? { ec: o.ec } : {})]; },
    /* leucocyte qui se faufile dans la paroi (y = 0) : bulbe au-dessus, col étroit, bulbe au-dessous */
    leucocytepasse: function (o) {
      var P = [[0, 34], [11, 32], [19, 24], [20, 15], [12, 7], [6.5, 1], [6.5, -5], [13, -12], [23, -22], [25, -33], [18, -43], [8, -47], [0, -48]], q = doux(P); return poser([souple([[-4, 19, 0], [3, 8, 0], [0, -4, 0], [4, -16, 0], [-6, -28, 0], [8, -32, 0]], [8, 6, 2.6, 6, 8.5, 8], "#6B3FA0", { n: 14, mat: MAT }), nappe(function (u, v) { var p = q[Math.round(u * (q.length - 1))], t = 2 * PI * v, k = 1 + .05 * Math.sin(3 * t + p[1] * .1); return [Math.max(0, p[0]) * Math.cos(t) * k, p[1], Math.max(0, p[0]) * Math.sin(t) * k]; }, q.length - 1, 34, "#9DBDE8", { op: .5, mat: VERNI })], o);
    },
    /* plasmocyte ouvert : noyau excentré « en rayons de roue », réticulum granuleux en lames, Golgi ; l = demi-longueur */
    plasmocyte: function (o) {
      var l = o.l || 130, h = l * .74, p = l * .6, S = coque(0, 0, 0, l, h, p, -.2, l * .025, "#A9BFE6", "#DCE7F8", "#7F9BD0", contour(1, .02)), i, j, z = -p * .1, x0 = -l * .5, R = l * .34;
      S.push(sp(x0, 0, z, [R, R, R * .8], "#7A52B3", { mat: MAT, n: 40 }), sp(x0, 0, z - R * .74, R * .17, "#4B2A80", { mat: MAT })); for (i = 0; i < 8; i++) { var t = i * PI / 4 + .2; S.push(masse(x0 + R * .62 * Math.cos(t), R * .62 * Math.sin(t), z - R * .56, [R * .17, R * .17, R * .12], .08, 4, "#4B2A80", { mat: MAT })); }
      for (i = 0; i < 6; i++) { var rr = R * 1.28 + i * l * .125, A = Math.min(1.15, Math.asin(Math.min(.95, h * .74 / rr))), P = []; for (j = 0; j <= 16; j++) { var a1 = -A + 2 * A * j / 16; P.push([x0 + rr * Math.cos(a1) * 1.04, rr * Math.sin(a1), z + p * .05]); } P = P.filter(function (q) { return q[0] * q[0] / (l * l) + q[1] * q[1] / (h * h) < .76; }); if (P.length < 3) continue; S.push(nappe(function (u, v) { var q = P[Math.round(u * (P.length - 1))]; return [q[0], q[1], q[2] - l * .1 + v * l * .3]; }, P.length - 1, 2, "#E08A35", { mat: MAT }), H.tuyau(P.map(function (q) { return [q[0], q[1], q[2] - l * .1]; }), l * .021, "#C96F1E", { n: 9, mat: MAT })); P.forEach(function (q, m) { S.push(sp(q[0] + (m % 2 ? 1 : -1) * l * .028, q[1], q[2] - l * .115, l * .014, "#5A2F10", { n: 8, mat: MAT })); }); }
      return poser(S.concat(golgi(x0 + R * .1, R * 1.5, z, l * .12, null)), o);
    },
    /* encéphale coupé (profil tourné à gauche), hypothalamus bleu et hypophyse violette ; t = 1 : 190 de large */
    encephale: function (o) {
      function pli(X, Y, Z) { return Math.pow(Math.abs(Math.sin(X * 5.5 + 2.2 * Math.sin(Y * 4 + Z * 3)) * Math.cos(Y * 5 + 1.8 * Math.sin(X * 3.4 - Z * 4))), .45); }
      function lobe(x, y, z, r, c, f, b) { return nappe(function (u, v) { var t = PI * u, w = 2 * PI * v, X = Math.sin(t) * Math.cos(w), Y = Math.cos(t), Z = Math.sin(t) * Math.sin(w), m = 1 - b + b * f(X, Y, Z), pl = Y < 0 ? .72 : 1; return [x + r[0] * X * m, y + r[1] * Y * m * pl, z + r[2] * Z * m]; }, 54, 90, c, { mat: MAT }); }
      var S = [lobe(0, 20, 14, [94, 62, 52], "#E8B7A6", pli, .1), lobe(-8, -14, 20, [44, 24, 34], "#DFA997", pli, .1), lobe(58, -28, 16, [36, 24, 32], "#D69C8C", function (X, Y) { return Math.pow(Math.abs(Math.sin(Y * 13 + X * 1.5)), .5); }, .08), souple([[8, -6, 0], [18, -34, 2], [26, -62, 4], [30, -96, 4]], [18, 16, 12, 9], "#EBCDB4", { n: 22, mat: MAT })];
      S.push(masse(-22, -20, -24, [17, 12, 13], .04, 5, "#3D7BD9", { mat: VERNI }), souple([[-26, -28, -24], [-29, -38, -24], [-31, -46, -24]], [5, 3, 4], "#6F7FCB", { mat: VERNI }), masse(-32, -52, -24, [11, 9, 10], .03, 5, "#8A4FC0", { mat: VERNI })); return poser(S, o);
    },
    /* testicule et épididyme ; t = 1 : 80 de haut */
    testicule: function (o) { return poser([masse(0, 0, 0, [28, 38, 26], .015, 4, "#E7B3A8", { mat: VERNI }), souple([[6, 40, 4], [24, 32, 6], [32, 8, 6], [28, -18, 6], [16, -36, 4]], [9, 9, 6, 5, 4], "#C98272", { n: 16, mat: VERNI }), souple([[16, -36, 4], [32, -30, 10], [38, 0, 12], [36, 36, 12], [34, 66, 12]], [3.6, 3.2, 3, 3, 3], "#D9A48F", { n: 10, mat: VERNI }), souple([[-10, -31, -17], [-4, -12, -25.6], [3, 10, -25.4], [2, 30, -16]], [.6, 1.1, 1.1, .6], "#B23A35", { n: 7, mat: MAT }), souple([[-4, -12, -25.4], [-13, 2, -23], [-15, 14, -20.6]], [.9, .8, .4], "#B23A35", { n: 6, mat: MAT })], o); },
    /* ovaire ouvert : follicules de plus en plus gros, follicule mûr, corps jaune ; eject = sortie de l'ovocyte */
    ovaire: function (o) {
      var S = coque(0, 0, 0, 150, 96, 74, -.12, 9, "#E3A2A6", "#F6D3D0", "#C97F86", contour(.6, .018)), z = -8, i; [[-126, 14], [-121, 34], [-128, -8], [-108, 50], [-116, -28]].forEach(function (p) { S.push(sp(p[0], p[1], z, 5, "#EFC3D2", { mat: MAT }), sp(p[0], p[1], z - 4, 2.6, "#F6D77A", { n: 12, mat: MAT })); });
      S = S.concat(follicule(-88, 56, z, 11), follicule(-58, 64, z, 16), follicule(-14, 58, z, 24, true), follicule(66, 48, z, 38, true));
      /* corps jaune, puis corps blanc */
      S.push(nappe(function (u, v) { var t = PI * u, w = 2 * PI * v, m = 1 + .1 * Math.abs(Math.sin(4.5 * w)) * Math.sin(t); return [72 + 33 * Math.sin(t) * Math.cos(w) * m, -40 + 28 * Math.sin(t) * Math.sin(w) * m, z + 6 - 22 * Math.cos(t) * -1]; }, 20, 60, "#F2B01E", { mat: MAT }), masse(72, -40, z - 15, [12, 9, 4], .12, 6, "#B5483A", { mat: MAT }), masse(-8, -62, z, [15, 10, 9], .1, 6, "#F6EFE6", { mat: MAT }));
      [[[-150, -20, 0], [-90, -14, z], [-40, 6, z], [0, 2, z]], [[-90, -14, z], [-50, -34, z], [10, -28, z]], [[-40, 6, z], [-46, 24, z], [-34, 36, z]]].forEach(function (P, i) { S.push(souple(P, [4, 3, 2.4, 1], "#C5312D", { n: 8, mat: VERNI }), souple(P.map(function (p) { return [p[0], p[1] - 8, p[2] + 2]; }), [4, 3, 2.4, 1], "#3F64B0", { n: 8, mat: VERNI })); });
      if (o.eject) S = S.concat(avec([sp(108, 84, z, 8, "#F6D77A", { mat: MAT }), sp(108, 84, z - 6, 3, "#7A52B3", { n: 12, mat: MAT })].concat(semis(22).map(function (d) { return sp(108 + d[0] * 11, 84 + d[1] * 11, z + d[2] * 11 + 2, 2.6, "#C9789B", { n: 9, mat: MAT }); })), o.eject));
      return poser(S, o);
    },
    /* îlot de Langerhans : cellules β vertes au centre, α orange autour, capillaires ; ecart */
    ilot: function (o) {
      var S = [], e = o.ecart || 0, D = 27, i, j, m, g = des(3), V = []; for (i = -4; i <= 4; i++) for (j = -4; j <= 4; j++) for (m = -3; m <= 3; m++) { var x = (i + (j & 1) * .5 + (m & 1) * .5) * D, y = (j * .87 + (m & 1) * .29) * D, z = m * .82 * D, q = Math.hypot(x, y, z * 1.15); if (q > 92 || z < -30) continue; V.push([x + (g() - .5) * 5, y + (g() - .5) * 5, z + (g() - .5) * 5, q]); }
      V.forEach(function (p, i) { var al = p[3] > 74, c = al ? "#E98A2B" : "#3C9E57", ec = e ? [p[0] * e, p[1] * e, p[2] * e] : null, d = p[2] < 0 || al; S.push(masse(p[0], p[1], p[2], [D * .53, D * .53, D * .5], .05, 4, i % 2 ? c : ton(c, 1.1), { mat: VERNI, ec: ec, nu: 12, nv: 18 })); if (d) S.push(sp(p[0] + 2, p[1] + 2, p[2] - D * .4, D * .17, al ? "#8A4310" : "#17522A", { n: 12, mat: MAT, ec: ec })); });
      [[[-130, 46, -30], [-70, 30, -44], [-20, 44, -46], [30, 22, -48], [80, 34, -42], [134, 20, -28]], [[-20, 44, -46], [-34, 4, -48], [-10, -30, -48], [30, -52, -44], [60, -104, -26]], [[30, 22, -48], [28, -12, -49], [30, -52, -44]]].forEach(function (P) { S.push(souple(P, 4.2, "#C5312D", { n: 12, mat: VERNI })); }); return poser(S, o);
    },
    /* villosités intestinales : celle du milieu est ouverte sur ses capillaires et son chylifère ; sort = sortie des vaisseaux */
    villosites: function (o) {
      var S = [], E = "#E79A90", D = o.sort || null, prof = function (u, H1, r) { return [u < .74 ? r * (1.18 - .24 * u) : r * Math.sqrt(Math.max(0, 1 - Math.pow((u - .74) / .26, 2))) * 1.002, u * H1]; };
      function doigt(x, z, H1, r, ouvert) { [0, 1].forEach(function (d) { if (d && !ouvert) return; S.push(nappe(function (u, v) { var p = prof(u, H1 - d * 5, r - d * 7), t = 2 * PI * v, m = d ? 1 : 1 + .022 * Math.sin(t * 16) * Math.sin(u * 60); return [x + p[0] * m * Math.cos(t), p[1], z + p[0] * m * Math.sin(t)]; }, 44, 64, d ? "#F9D5CB" : E, { mat: MAT }, ouvert ? { f: function (u, v) { return Math.max(Math.cos((v - .75) * 2 * PI) < .52 ? 1 : -1, u - .9, .06 - u) > 0 ? 1 : -1; } } : null)); }); }
      doigt(-118, 6, 150, 34); doigt(118, 6, 142, 34); doigt(-60, 62, 146, 32); doigt(62, 62, 150, 32); doigt(0, 0, 176, 44, true);
      var L = [souple([[-13, -26, 2], [-20, 30, -8], [-21, 90, -8], [-14, 136, -6], [0, 152, -6]], [5, 4, 3.4, 2.6, 2.2], "#D0342C", { n: 12, mat: VERNI }), souple([[14, -26, 2], [21, 30, -8], [21, 90, -8], [14, 136, -6], [0, 152, -6]], [5.4, 4.4, 3.8, 3, 2.2], "#3F64B0", { n: 12, mat: VERNI })]; [24, 46, 68, 90, 112].forEach(function (y, i) { L.push(souple([[-20, y, -8], [-8, y + 9, -17], [8, y + 3, -17], [20, y + 12, -8]], 1.7, i % 2 ? "#A8434F" : "#8E4C86", { n: 8, mat: VERNI })); });
      S = S.concat(D ? avec(L, D) : L); S.push(a(souple([[0, -26, 8], [0, 30, 4], [0, 90, 3], [0, 128, 3]], [6.4, 7.4, 7.6, 5.4], "#F2C230", { n: 16, mat: VERNI }), D ? { ec: [-D[0], D[1], D[2]] } : {}));
      S.push(bo(0, -8, 24, 330, 18, 124, "#E9A79C", { mat: MAT }), bo(0, -26, 24, 330, 18, 124, "#F3C9BE", { mat: MAT }), bo(0, -41, 24, 330, 12, 124, "#B9544E", { mat: MAT })); return poser(S, o);
    },
    /* cellule sécrétrice du pancréas : noyau à gauche, réticulum, Golgi, grains de sécrétion qui sortent à droite ; sortie = course des vésicules */
    cellulesecretrice: function (o) {
      var l = 160, h = 92, p = 70, S = coque(0, 0, 0, l, h, p, -.2, 5, "#E9B7A2", "#FBE6DA", "#C98D74", contour(2, .02)), z = -10, e = o.sortie || 0; S = S.concat(noyau(-98, 4, z, 37, 0));
      S = S.concat(tourne(reticulum(-28, 0, z - 2, 46, null), -28, 0, 0), tourne(golgi(40, 0, z - 4, 34, null), 40, 0, 90)); S = S.concat(mito(-22, 66, z, 11, 6, null), mito(-40, -67, z, 11, -8, null));
      [[78, 26, 6.5], [84, -20, 7], [102, 8, 8], [112, 34, 8.5], [116, -26, 8.5], [134, 4, 9]].forEach(function (q, i) { S.push(sp(q[0], q[1], z - 6, q[2], "#D9662B", { mat: VERNI, ec: e ? [e * (i > 4 ? 1.35 : i > 2 ? .5 : .28), 0, 0] : null })); }); return poser(S, o);
    },
    /* lambeau d'épiderme et stomate, posé à plat (y = 0) ; ouvre = recul des cellules de garde */
    stomate: function (o) {
      var W1 = 150, D1 = 98, S = [bo(0, -16, 0, W1 * 2, 14, D1 * 2, "#8FAE6A", { mat: VERNI })], G = [], i, j, g = des(12), e = o.ouvre || 0, el = function (x, z) { return Math.hypot(x / 47, z / 66); };
      for (i = 0; i < 6; i++) for (j = 0; j < 5; j++) { var x = (i - 2.5) * 54 + (j % 2 ? 13 : -13) + (g() - .5) * 16, z = (j - 2) * 42 + (g() - .5) * 12; if (el(x, z) > 1.12) G.push([x, z]); }
      G.forEach(function (c, n) { var B = []; for (var k = 0; k < 48; k++) { var t = 2 * PI * k / 48, dx = Math.cos(t), dz = Math.sin(t), q = Math.min(dx > 0 ? (W1 - c[0]) / dx : dx < 0 ? (-W1 - c[0]) / dx : 999, dz > 0 ? (D1 - c[1]) / dz : dz < 0 ? (-D1 - c[1]) / dz : 999); G.forEach(function (d) { var ux = d[0] - c[0], uz = d[1] - c[1], s = dx * ux + dz * uz; if (d !== c && s > 0) q = Math.min(q, (ux * ux + uz * uz) / 2 / s); }); for (var s = 0; s < q; s += 1) if (el(c[0] + dx * s, c[1] + dz * s) < 1) { q = s; break; } B.push(Math.max(2, q - 1.3)); }
        S.push(nappe(function (u, v) { var k = Math.round(v * 48) % 48, t = 2 * PI * k / 48, q = B[k] * Math.min(1, u * 1.02); return [c[0] + q * Math.cos(t), -8 + 11 * Math.pow(Math.max(0, 1 - Math.pow(u, 5)), .5), c[1] + q * Math.sin(t)]; }, 12, 48, n % 3 ? "#DDE8BE" : "#D2E0AE", { mat: VERNI })); });
      S.push(bo(0, -8.5, 0, 92, .8, 124, "#1D3318", { mat: MAT })); [-1, 1].forEach(function (s) { var P = [[s * 5, 1, -52], [s * 17, 2, -44], [s * 25, 3, -22], [s * 26, 3, 0], [s * 25, 3, 22], [s * 17, 2, 44], [s * 5, 1, 52]], L = [souple(P, [9, 14, 17.5, 18.5, 17.5, 14, 9], "#5FA83F", { n: 26, mat: VERNI })]; [-36, -20, -4, 12, 28].forEach(function (z, i) { L.push(sp(s * (24 + (i % 2) * 7), 3 + 15.5 - (i % 2) * 2, z, [5, 3.6, 6.4], "#1F6B2C", { mat: VERNI })); }); if (e) avec(L, [s * e, 0, 0]); S = S.concat(L); });
      return poser(S, o);
    },
    /* utérus ouvert et fœtus tête en bas ; sortie = [déplacement du fœtus, du cordon, du placenta] */
    grossesse: function (o) {
      var K = "#9A6242", E = o.sortie || [null, null, null], m = function (t) { return 1 + .1 * Math.max(0, -Math.sin(t)) * Math.pow(Math.max(0, -Math.sin(t)), 6); }, S = coque(0, 14, 0, 118, 138, 92, -.1, 15, "#C65A5E", "#F3BDB9", "#A8393F", m), f, i;
      S.push(gaine(-34, 4, k(5), k(26), 0, 180, "#C65A5E", { mat: MAT })); S[S.length - 1] = a(S[S.length - 1], { faces: S[S.length - 1].faces.map(function (F) { return F.map(function (p) { return [p[1], -146 + p[0], p[2] * .8]; }); }) });
      /* placenta en disque contre le fond de l'utérus */
      var P = [masse(-52, 104, 8, [46, 15, 40], .05, 5, "#8E1F2A", { mat: MAT, nu: 40, nv: 64 })]; P = tourne(P, -52, 104, 24); S = S.concat(E[2] ? avec(P, E[2]) : P);
      var C = [], u, Q = doux([[-52, 98, -4], [-76, 68, -20], [-82, 34, -30], [-62, 10, -32], [-34, 7, -18], [-10, 13, -8], [14, 18, -5]]); [0, 2.1, 4.2].forEach(function (d, j) { C.push(H.tuyau(Q.map(function (p, i) { return [p[0] + 3.4 * Math.cos(i * .7 + d), p[1] + 3.4 * Math.sin(i * .7 + d), p[2] + 2 * Math.sin(i * .7 + d)]; }), j ? 2.4 : 3.2, j ? "#C5312D" : "#4C6FBF", { n: 9, mat: VERNI })); }); S = S.concat(E[1] ? avec(C, E[1]) : C);
      /* fœtus de profil, dos à droite, tête en bas, genoux repliés, mains près du visage ; des boules aux articulations ferment les membres */
      var T = { mat: MAT }, al = Math.atan2(-.8, .6), bl = function (x, y, z, r) { return sp(x, y, z, r, K, T); };
      f = [souple([[2, 62, 0], [24, 56, 0], [37, 30, 0], [35, 0, 0], [22, -24, 0], [8, -44, 0]], [20, 26, 27, 25, 18, 14], K, { n: 28, mat: MAT }), masse(4, 61, 0, [21, 19, 23], .008, 3, K, T), masse(-6, -60, 0, [40, 36, 33], .006, 3, K, { mat: MAT, nu: 34, nv: 54 }), masse(-26, -46, 0, [18, 19, 22], .006, 3, K, { mat: MAT, nu: 24, nv: 36 }), masse(-32, -33, 0, [10, 8, 11], .006, 3, K, T),
        masse(-43.5, -51, 0, [5.6, 6.4, 5.4], .01, 3, K, T), sp(-43, -41.6, 0, [3.4, 2, 6.4], "#8A4A3C", T), sp(-42, -38.4, 0, [3.4, 2.2, 5.8], "#8A4A3C", T), masse(8, -53, -30.5, [6, 9, 4], .05, 5, ton(K, .92), T), masse(9, -52.5, -33.6, [3, 5, 1.6], .05, 5, ton(K, .72), T)];
      [-1, 1].forEach(function (s) { f.push(sp(-32, -57.6, s * 22, [6, 5, 4.6], ton(K, 1.04), T), H.tuyau(doux([[-37.6, -57.4, s * 23.6], [-34.4, -55.6, s * 26.2], [-29.6, -55.4, s * 26.6], [-26.4, -57, s * 25.6]]), .9, "#3A2118", { n: 6, mat: MAT })); });
      /* cheveux : une calotte qui épouse l'arrière du crâne */
      f.push(nappe(function (u, v) { var w = 2 * PI * v, t = u * (1.12 + .05 * Math.sin(5 * w) + .03 * Math.sin(11 * w)), e = 1.035 - .045 * Math.pow(u, 6), X = Math.cos(t), Y = Math.sin(t) * Math.cos(w), c = Math.cos(al), q = Math.sin(al); return [-6 + 40 * e * (X * c - Y * q), -60 + 36 * e * (X * q + Y * c), 33 * e * Math.sin(t) * Math.sin(w)]; }, 18, 60, "#3B2A21", T));
      [-1, 1].forEach(function (s) { var z = s * 16, h = s < 0 ? 0 : 5; f.push(souple([[4, 62, s * 11], [-22, 48, s * 17], [-43, 28 + h, z]], [16, 13.5, 9.6], K, { n: 20, mat: MAT }), bl(-43, 28 + h, z, 10), souple([[-43, 28 + h, z], [-29, 42 + h, s * 19], [-21, 62 + h, z]], [9.4, 8.4, 5.6], K, { n: 18, mat: MAT }), bl(-21, 63 + h, z, 6), masse(-30, 69 + h, z, [13, 5.4, 6], .02, 3, K, T)); for (i = 0; i < 5; i++) f.push(bl(-42 + Math.abs(i - 1) * .7, 70 + h, z + s * (i - 2) * 2.3, i ? 1.9 : 2.5));
        f.push(bl(23, -10, s * 20, 10.5), souple([[23, -10, s * 20], [8, 1, s * 29], [-8, 0, s * 31]], [10, 8.4, 7], K, { n: 18, mat: MAT }), bl(-8, 0, s * 31, 7), souple([[-8, 0, s * 31], [-24, -12, s * 27], [-34, -21, s * 19]], [6.8, 5.8, 4.4], K, { n: 16, mat: MAT }), masse(-38, -24.5, s * 17, [6.4, 6, 5], .02, 3, K, T)); for (i = 0; i < 4; i++) f.push(souple([[-41, -21.5 - i * 1.9, s * (18.5 - i)], [-45, -23.4 - i * 1.9, s * (16 - i)], [-43, -26 - i * 1.6, s * (13 - i)]], [1.8, 1.7, 1.3], K, { n: 8, mat: MAT })); });
      return poser(S.concat(E[0] ? avec(f, E[0]) : f), o);
    },
    /* artère en coupe, face à nous ; k = part bouchée (0…1) ; r */
    arterecoupe: function (o) {
      var r = o.r || 48, K = o.k || 0, Z = 26, S = [], ri = r * .7, bd = function (t) { var c = Math.cos(t - 2.2); return ri * (1 - K * 1.25 * Math.pow((1 + c) / 2, 1.5)); };
      function anneau(f1, f2, c, q) { var F = [], n = 56, P = function (f, j, z) { var t = 2 * PI * j / n, d = f(t); return [d * Math.cos(t), d * Math.sin(t), z]; }; for (var j = 0; j < n; j++) { F.push([P(f1, j, -Z), P(f2, j, -Z), P(f2, j + 1, -Z), P(f1, j + 1, -Z)], [P(f1, j, Z), P(f1, j + 1, Z), P(f2, j + 1, Z), P(f2, j, Z)], [P(f2, j, -Z), P(f2, j, Z), P(f2, j + 1, Z), P(f2, j + 1, -Z)], [P(f1, j, -Z), P(f1, j + 1, -Z), P(f1, j + 1, Z), P(f1, j, Z)]); } S.push(ma(F, c, a({ double: true, mat: MAT }, q))); }
      anneau(k(ri * 1.06), k(r), "#C9544B"); anneau(k(ri), k(ri * 1.07), "#F3C1B4"); if (K) anneau(function (t) { return Math.max(1, bd(t)); }, k(ri), "#EFC659"); S.push(ma([Array.apply(0, Array(56)).map(function (q, j) { var t = 2 * PI * j / 56, d = Math.max(1, bd(t)); return [d * Math.cos(t), d * Math.sin(t), -Z + 9]; })], "#A3151B", { double: true, mat: VERNI }));
      var g = des(9), i; for (i = 0; i < 40; i++) { var t = g() * 6.283, d = Math.sqrt(g()) * (bd(t) - 7); if (d < 1) continue; var H1 = hematie(d * Math.cos(t), d * Math.sin(t), -Z + 6, 5.6, [1.2 + g(), g() * 3]); S.push(H1); if (i > 24) break; } return poser(S, o);
    }
  });
})(window);
