/* VÉRITAS · Apprendre — rendu des planches 3D par la carte graphique (25/12/2026)
   Jacques : « améliorer le rendu de mes animations 3D, alléger le plus possible ».
   Sans bibliothèque. Un seul contexte WebGL pour toute la page, recopié dans le canvas de chaque planche.
   Rendu aligné sur les labos 3D : studio clair, matières lisses, arêtes adoucies, plateau gradué, ombres douces.
   Tourner une planche ne coûte qu'un envoi de matrice : la géométrie reste sur la carte graphique.
   Sans WebGL, preparer() renvoie null et planche3d.js garde son dessin SVG. */
(function (W) {
  "use strict";
  var LARG = 720, PAS = 48, gl = null, toile = null, P = {}, cibles = {}, version = 0, OMB = [2048, 1024, 512], REL = false;
  /* finesse selon l'appareil : 0 pleine, 1 moyenne, 2 légère ; elle baisse seule si le dessin est trop lent */
  var QUAL = 0, essais = 0, lents = 0, fige = false;

  /* ───────── Géométrie ───────── */
  function hex(c) { c = c.replace("#", ""); if (c.length === 3) c = c.replace(/./g, "$&$&"); var n = parseInt(c, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function sous(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function vect(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function scal(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function norm(a) { var l = Math.sqrt(scal(a, a)) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  /* normale de Newell : juste même pour un polygone creux ; même sens que vect(p1-p0, p2-p0) */
  function normale(p) { var n = [0, 0, 0]; for (var i = 0; i < p.length; i++) { var c = vect(p[i], p[(i + 1) % p.length]); n[0] += c[0]; n[1] += c[1]; n[2] += c[2]; } return norm(n); }
  /* découpe en triangles (oreilles), pour les polygones creux de plus de 4 points */
  function triangles(p, n) {
    var I = p.map(function (_, i) { return i; }), T = [], garde = 400;
    if (p.length === 3) return [[0, 1, 2]];
    function signe(a, b, c) { return scal(vect(sous(p[b], p[a]), sous(p[c], p[a])), n); }
    while (I.length > 3 && garde--) {
      var fait = false;
      for (var k = 0; k < I.length; k++) {
        var a = I[(k + I.length - 1) % I.length], b = I[k], c = I[(k + 1) % I.length];
        if (signe(a, b, c) <= 0) continue;
        if (I.some(function (q) { return q !== a && q !== b && q !== c && signe(a, b, q) > 0 && signe(b, c, q) > 0 && signe(c, a, q) > 0; })) continue;
        T.push([a, b, c]); I.splice(k, 1); fait = true; break;
      }
      if (!fait) I.splice(0, 1);
    }
    if (I.length === 3) T.push(I);
    return T;
  }
  /* boîte aux arêtes adoucies : chaque coin a trois sommets, un par face ; les normales font l'arrondi */
  function boite(o, pose) {
    var c = o.c, d = o.d, m = Math.min(d[0], d[1], d[2]), b = Math.min(3.4, m * .2), h = [d[0] / 2, d[1] / 2, d[2] / 2], col = hex(o.coul || "#9DB4D8"), des = o.dessus ? hex(o.dessus) : col, cot = o.cote ? hex(o.cote) : col;
    function s(x, y, z, a) { var g = [x, y, z], n = [0, 0, 0]; n[a] = g[a]; return { p: [0, 1, 2].map(function (i) { return c[i] + g[i] * (h[i] - (i === a ? 0 : b)); }), n: n }; }
    function teinte(a, v) { return a === 1 && v > 0 ? des : a === 1 ? col : cot; }
    [0, 1, 2].forEach(function (a) { var e = (a + 1) % 3, f = (a + 2) % 3; [-1, 1].forEach(function (v) {
      function q(i, j) { var g = [0, 0, 0]; g[a] = v; g[e] = i; g[f] = j; return s(g[0], g[1], g[2], a); }
      pose([q(-1, -1), q(1, -1), q(1, 1), q(-1, 1)], teinte(a, v));
      [-1, 1].forEach(function (w) {   /* arête entre la face a et la face e */
        function k(t, u) { var g = [0, 0, 0]; g[a] = v; g[e] = w; g[f] = t; return s(g[0], g[1], g[2], u); }
        pose([k(-1, a), k(1, a), k(1, e), k(-1, e)], a === 1 ? teinte(1, v) : e === 1 ? teinte(1, w) : cot);
        if (a === 0) [-1, 1].forEach(function (t) { pose([s(v, w, t, 0), s(v, w, t, 1), s(v, w, t, 2)], w > 0 ? des : cot); });
      });
    }); });
  }
  /* cylindre ou tronc de cône aux bords adoucis */
  function rondin(o, pose) {
    var r = o.r, R = o.f === "cone" ? (o.r2 || 0) : (o.r2 == null ? r : o.r2), h = o.h, n = rond(o.n || 18, Math.max(r, R)), b = Math.min(2.6, h * .22, Math.max(r, R) * .22), l = Math.hypot(h, r - R), nr = h / l, ny = (r - R) / l, col = hex(o.coul || "#9DB4D8"), des = o.dessus ? hex(o.dessus) : col, c = o.c;
    var ba = Math.min(b, r * .6), bh = Math.min(b, R * .6), A = [[0, 0, 0, -1, col], [r - ba, 0, 0, -1, col], [r - ba * (r - R) / h * .5, ba, nr, ny, col], [R + bh * (r - R) / h * .5, h - bh, nr, ny, col], [R - bh, h, 0, 1, des], [0, h, 0, 1, des]];
    if (R < .05) A = A.slice(0, 3).concat([[0, h, nr, ny, col]]);
    function v(q, k) { var t = 2 * Math.PI * k / n, x = Math.cos(t), z = Math.sin(t), p = [q[0] * x, q[1], q[0] * z], m = [q[2] * x, q[3], q[2] * z]; if (o.axe === "x") { p = [p[1], -p[0], p[2]]; m = [m[1], -m[0], m[2]]; } else if (o.axe === "z") { p = [p[0], -p[2], p[1]]; m = [m[0], -m[2], m[1]]; } return { p: [c[0] + p[0], c[1] + p[1], c[2] + p[2]], n: m }; }
    for (var i = 0; i < A.length - 1; i++) for (var k = 0; k < n; k++) { var a = v(A[i], k), a2 = v(A[i], k + 1), d = v(A[i + 1], k), d2 = v(A[i + 1], k + 1); pose(A[i][0] < .01 ? [a, d, d2] : A[i + 1][0] < .01 ? [a, d, a2] : [a, d, d2, a2], i > 2 ? A[i + 1][4] : A[i][4]); }
  }
  /* tirage régulier : la même planche donne toujours les mêmes brins */
  function des(g) { return function () { g = (g * 16807 + 11) % 2147483647; return g / 2147483647; }; }
  /* gazon : des brins plantés sur le dessus, sauf là où un objet est posé */
  function gazon(o, M, faces, pose) {
    var x0 = o.c[0] - o.d[0] / 2, z0 = o.c[2] - o.d[2] / 2, y = o.c[1] + o.d[1] / 2, L = o.d[0], P = o.d[2], n = Math.min(9000, Math.round(L * P / 7)), g = des(Math.round(L * 7 + P) + 3), C = hex(o.dessus || o.coul), Z = [], u = Math.sqrt(L * P / n);
    M.objets.forEach(function (q) {
      if (q === o || q.eclat) return; var e = q.ec || [0, 0, 0]; if (e[1] < 0) return;
      if (q.f === "boite") { if (q.c[1] - q.d[1] / 2 < y + 5 && q.c[1] + q.d[1] / 2 > y + .05) Z.push([q.c[0] - q.d[0] / 2, q.c[0] + q.d[0] / 2, q.c[2] - q.d[2] / 2, q.c[2] + q.d[2] / 2]); return; }
      faces(q).forEach(function (f) { var a = [1e9, -1e9, 1e9, -1e9], b = 1e9; f.p.forEach(function (v) { a[0] = Math.min(a[0], v[0]); a[1] = Math.max(a[1], v[0]); a[2] = Math.min(a[2], v[2]); a[3] = Math.max(a[3], v[2]); b = Math.min(b, v[1]); }); if (b < y + 4 && b > y - 12) Z.push(a); });
    });
    /* grille d'occupation : un seul passage par brin */
    var gx = 160, gz = Math.max(8, Math.min(160, Math.round(160 * P / L))), T = new Uint8Array(gx * gz);
    Z.forEach(function (a) { for (var i = Math.max(0, Math.floor((a[0] - x0 - 1) / L * gx)); i <= Math.min(gx - 1, (a[1] - x0 + 1) / L * gx); i++) for (var j = Math.max(0, Math.floor((a[2] - z0 - 1) / P * gz)); j <= Math.min(gz - 1, (a[3] - z0 + 1) / P * gz); j++) T[j * gx + i] = 1; });
    for (var i = 0; i < n; i++) {
      var a = g(), b = g(); if (T[Math.floor(b * gz) * gx + Math.floor(a * gx)]) continue;
      var x = x0 + 1 + a * (L - 2), z = z0 + 1 + b * (P - 2), t = g() * 6.283, h = Math.min(6.4, 2.2 + u * .5) * (.55 + g() * .9), w = Math.min(.62, .22 + u * .09), c = Math.cos(t) * w, d = Math.sin(t) * w, m = (g() - .5) * h * .9, q = (g() - .5) * h * .9, k = .72 + g() * .5, sec = g() < .12 ? 34 : 0, N = norm([m * .12, 1, q * .12 - .25]);
      pose([{ p: [x - c, y - .2, z - d], n: N }, { p: [x + c, y - .2, z + d], n: N }, { p: [x + m, y + h, z + q], n: N }], [[C[0] * .42, C[1] * .44, C[2] * .36], [C[0] * .42, C[1] * .44, C[2] * .36], [Math.min(255, C[0] * k + sec), Math.min(255, C[1] * k + sec * .5), C[2] * k * .8]]);
    }
  }
  /* feuillage : un cœur sombre et des feuilles en losange, plus claires vers le haut */
  function feuilles(o, R, pose, part) {
    var g = des(Math.round(Math.abs(o.c[0] * 3 + o.c[1] * 5 + o.c[2] * 7)) + 17), r = (R[0] + R[1] + R[2]) / 3, n = Math.max(24, Math.round(Math.min(420, Math.max(90, Math.round(r * 17))) * part)), l = Math.max(1.5, r * .15) / Math.sqrt(Math.max(part, .3)), C = hex(o.coul);
    for (var i = 0; i < n; i++) {
      var v = 1 - 2 * (i + .5) / n, u = i * 2.39996, q = Math.sqrt(1 - v * v), D = [q * Math.cos(u), v, q * Math.sin(u)], e = .82 + g() * .26, A = norm([D[0] + (g() - .5) * 1.5, D[1] + (g() - .5) * 1.5 - .35, D[2] + (g() - .5) * 1.5]), B = norm(vect(A, [g() - .5, g() - .5, g() - .5])), N = norm([D[0] * .8 + (g() - .5) * .7, D[1] * .8 + .25 + (g() - .5) * .7, D[2] * .8 + (g() - .5) * .7]), k = (.62 + .3 * (v * .5 + .5)) * (.8 + g() * .45), P = [0, 1, 2].map(function (j) { return o.c[j] + D[j] * R[j] * e; }), z = l * (.75 + g() * .6);
      var K = [C[0] * k + (g() < .1 ? 26 : 0), Math.min(255, C[1] * k * 1.04), C[2] * k * .8], f = function (a, b) { return { p: [0, 1, 2].map(function (j) { return P[j] + A[j] * z * a + B[j] * z * b; }), n: N }; };
      pose([f(-1, 0), f(-.1, .46), f(1.1, 0), f(-.1, -.46)], [K, K, K, K]);
    }
  }
  function rond(n, r) { return Math.max(n, r < 3 ? 10 : r < 9 ? 16 : r < 30 ? 28 : 44); }

  /* tas de sommets : 15 nombres par sommet dans un tableau typé qui double au besoin */
  function tas() { return { a: new Float64Array(15 * 512), n: 0 }; }
  function construire(M, faces) {
    var nb = 0, S = tas(), clairs = [], B0 = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], B1 = B0.slice(), pts = [];
    var nFeu = 0, coutS = 0;
    /* budget par scène : au-delà, feuilles et sphères se partagent un nombre fixe de facettes */
    function vert(o, c) { return o.feu || (o.mat === 14 || o.mat === 6) && c[1] > c[0] * 1.15 && c[1] > c[2] * 1.15; }
    function fin(o, g) { return o.mat === 15 ? 12 : rond(o.n > 14 ? o.n : 8, g); }
    M.objets.forEach(function (o) { if (o.f !== "sphere") return; var R = typeof o.r === "number" ? [o.r, o.r, o.r] : o.r, g = Math.max(R[0], R[1], R[2]), n; if (vert(o, hex(o.coul || "#9DB4D8"))) { nFeu += Math.min(420, Math.max(90, (R[0] + R[1] + R[2]) / 3 * 17)); n = 12; } else n = fin(o, g); coutS += n * n * 3.6; });
    var partF = Math.min(1, 7000 / (nFeu || 1)), partS = Math.min(1, Math.sqrt(110000 / (coutS || 1)));
    function sommet(D, p, n, c, op, ec, k, ron) {
      if (D.n + 15 > D.a.length) { var g = new Float64Array(D.a.length * 2); g.set(D.a); D.a = g; }
      var a = D.a, q = D.n, i, x; D.n += 15;
      a[q] = p[0]; a[q + 1] = p[1]; a[q + 2] = p[2]; a[q + 3] = n[0]; a[q + 4] = n[1]; a[q + 5] = n[2]; a[q + 6] = c[0]; a[q + 7] = c[1]; a[q + 8] = c[2]; a[q + 9] = op; a[q + 10] = ec[0]; a[q + 11] = ec[1]; a[q + 12] = ec[2]; a[q + 13] = k; a[q + 14] = ron;
      for (i = 0; i < 3; i++) { x = p[i]; if (x < B0[i]) B0[i] = x; if (x > B0[i + 3]) B0[i + 3] = x; x += ec[i]; if (x < B1[i]) B1[i] = x; if (x > B1[i + 3]) B1[i + 3] = x; }
    }
    M.objets.forEach(function (o, k) {
      k = k + 8192 * (o.eclat ? 13 : o.mat || 0); var op = o.op == null ? 1 : o.op, ec = o.ec || [0, 0, 0], D = op < 1 ? tas() : S, col = hex(o.coul || "#9DB4D8"), i, j;
      if (o.f === "sphere") {
        var R = typeof o.r === "number" ? [o.r, o.r, o.r] : o.r, g = Math.max(R[0], R[1], R[2]), nl = fin(o, g), nm;
        if (vert(o, col)) { nl = 12; feuilles(o, R, function (v, K) { for (var q = 2; q < v.length; q++) [0, q - 1, q].forEach(function (w) { sommet(D, v[w].p, v[w].n, K[w], op, ec, k, 1); }); }, partF); R = R.map(function (x) { return x * .84; }); col = col.map(function (x) { return x * .5; }); }
        nl = Math.max(8, Math.round(nl * partS));
        nm = Math.max(5, Math.round(nl * .6));
        var grille = [], pt = function (i, j) { var t = Math.PI * i / nm, u = 2 * Math.PI * j / nl, d = [Math.sin(t) * Math.cos(u), Math.cos(t), Math.sin(t) * Math.sin(u)]; var p = [o.c[0] + R[0] * d[0], o.c[1] + R[1] * d[1], o.c[2] + R[2] * d[2]]; return { p: p, d: d, k: o.teintes ? o.teintes(p) : col, n: norm([d[0] / R[0], d[1] / R[1], d[2] / R[2]]) }; };
        for (i = 0; i <= nm; i++) for (j = 0; j <= nl; j++) grille.push(pt(i, j));
        for (i = 0; i < nm; i++) for (j = 0; j < nl; j++) {
          var e = i * (nl + 1) + j, a = grille[e], b = grille[e + 1], c = grille[e + nl + 2], d = grille[e + nl + 1]; if (o.trou && o.trou(a.d) && o.trou(b.d) && o.trou(c.d) && o.trou(d.d)) continue;
          (i === 0 ? [a, c, d] : i === nm - 1 ? [a, b, c] : [a, b, c, a, c, d]).forEach(function (v) { sommet(D, v.p, v.n, v.k, op, ec, k, 1); });
        }
      } else if (o.f === "boite" || ((o.f === "cylindre" || o.f === "cone") && (o.n || 18) >= 8)) {
        if (o.mat === 6 && o.f === "boite") { gazon(o, M, faces, function (v, K) { v.forEach(function (w, q) { sommet(D, w.p, w.n, K[q], op, ec, k, 1); }); }); if (!o.cote) o = Object.assign({}, o, { cote: "#7A5638" }); }
        (o.f === "boite" ? boite : rondin)(o, function (v, cc) { for (var q = 2; q < v.length; q++) [v[0], v[q - 1], v[q]].forEach(function (w) { sommet(D, w.p, w.n, cc, op, ec, k, 1); }); });
      } else {
        var o2 = {}; for (i in o) o2[i] = o[i]; o2.div = false;
        if (o.f === "tour" && (o.n || 18) >= 8) o2.n = rond(o.n || 18, o.pr.reduce(function (m, q) { return Math.max(m, q[0]); }, 0));
        var F = faces(o2).filter(function (f) { return f.p.length > 2; }), N = F.map(function (f) { return normale(f.p); }), V = {}, Q = F.map(function (f) { var n = [0, 0, 0]; f.p.forEach(function (p, i) { var c = vect(p, f.p[(i + 1) % f.p.length]); n[0] += c[0]; n[1] += c[1]; n[2] += c[2]; }); return Math.sqrt(scal(n, n)) + 1e-6; });   /* les grandes faces restent planes, les chanfreins font l'arrondi */
        var cle = function (p) { return p[0].toFixed(2) + "," + p[1].toFixed(2) + "," + p[2].toFixed(2); };
        F.forEach(function (f, q) { f.p.forEach(function (p) { var c = cle(p); (V[c] = V[c] || []).push(q); }); });
        F.forEach(function (f, q) {
          var ns = f.p.map(function (p) { var s = [0, 0, 0]; V[cle(p)].forEach(function (r) { if (scal(N[r], N[q]) > .74) { var k = Q[r]; s[0] += N[r][0] * k; s[1] += N[r][1] * k; s[2] += N[r][2] * k; } }); return norm(s); });
          triangles(f.p, N[q]).forEach(function (t) { t.forEach(function (v) { sommet(D, f.p[v], o.pli ? o.pli(ns[v]) : ns[v], o.teintes ? o.teintes(f.p[v]) : f.coul, op, o.ecp ? o.ecp(f.p[v]) : ec, f.ferme ? k : -k - 1, scal(ns[v], N[q]) < .9995 ? 1 : 0); }); });
        });
      }
      if (op < 1 && D.n) { var m = [0, 0, 0]; for (i = 0; i < D.n; i += 15) { m[0] += D.a[i]; m[1] += D.a[i + 1]; m[2] += D.a[i + 2]; } var z = 15 / D.n; clairs.push({ D: D, c: [m[0] * z, m[1] * z, m[2] * z], ec: ec }); }
    });
    var tot = S.n / 15; clairs.forEach(function (c) { c.deb = tot; c.n = c.D.n / 15; tot += c.n; });
    /* la scène a-t-elle un sol à elle ? (dalles plates, au plus bas, couvrant l'essentiel de l'emprise) */
    function porte() { var A = 0, R = 0; M.objets.forEach(function (o) { if (o.f === "boite" && !o.ec && o.d[1] < 40 && o.c[1] - o.d[1] / 2 < B0[1] + 22) A += o.d[0] * o.d[2]; else if (o.f === "cylindre" && !o.axe && !o.ec && o.h < 20 && o.r > 60 && o.c[1] < B0[1] + 22) { A += 4 * o.r * o.r; R += 4 * o.r * o.r; } }); return A > (B0[3] - B0[0]) * (B0[5] - B0[2]) * .55 ? (R > A / 2 ? 2 : 1) : 0; }
    var buf = new ArrayBuffer(tot * PAS), f32 = new Float32Array(buf), u8 = new Uint8Array(buf), pas = PAS / 4, v = 0;
    [S].concat(clairs.map(function (c) { return c.D; })).forEach(function (T) {
      for (var i = 0, D = T.a; i < T.n; i += 15, v++) {
        var q = v * pas, r; for (r = 0; r < 6; r++) f32[q + r] = D[i + r];
        for (r = 0; r < 3; r++) u8[v * PAS + 24 + r] = D[i + 6 + r]; u8[v * PAS + 27] = Math.round(D[i + 9] * 255);
        f32[q + 7] = D[i + 10]; f32[q + 8] = D[i + 11]; f32[q + 9] = D[i + 12]; f32[q + 10] = D[i + 13]; f32[q + 11] = D[i + 14];
      }
    });
    clairs.forEach(function (c) { delete c.D; });
    return { buf: buf, opaque: S.n / 15, clairs: clairs, B0: B0, B1: B1, nb: M.objets.length, socle: porte() };
  }

  /* ───────── Programmes ───────── */
  var TETE = "attribute vec3 aP,aN;attribute vec4 aC;attribute vec3 aE;attribute float aK,aR;uniform float uE,uA,uNb;uniform vec3 uT;uniform vec2 uW;" +
    "vec3 place(){float b=step(.001,dot(abs(aE),vec3(1.)));vec3 e=uT.z>.5?vec3(aE.x*uT.x-aE.z*uT.y,aE.y*uE,aE.x*uT.y+aE.z*uT.x):aE*uE;return aP+e+vec3(0.,b*uA,0.);}" +
    /* une pièce qui tourne emporte sa normale : la lumière reste juste */
    "vec3 nor(){return uT.z>.5&&dot(abs(aE),vec3(1.))>.001?vec3(aN.x*uW.x-aN.z*uW.y,aN.y,aN.x*uW.y+aN.z*uW.x):aN;}";
  /* même caméra que le dessin SVG : z vers le fond, perspective 900 */
  var CAM = "uniform mat3 uR;uniform vec4 uV;uniform vec2 uZ;vec4 cam(vec3 q){float d=max(900.+q.z,20.),w=d/900.;float z=(uZ.y+uZ.x)/(uZ.y-uZ.x)*d-2.*uZ.y*uZ.x/(uZ.y-uZ.x);return vec4(uV.x*w+q.x*uV.z,uV.y*w+q.y*uV.w,z/900.,w);}";
  var EMB = "vec3 emb(float v){vec3 e=fract(v*vec3(1.,255.,65025.));return e-vec3(e.yz/255.,0.);}float deb(vec3 c){return dot(c,vec3(1.,1./255.,1./65025.));}";
  var FP = "#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n";
  var SRC = {
    ombre: [TETE + "uniform mat4 uL;varying float vZ;void main(){vec4 p=uL*vec4(place(),1.);vZ=p.z*.5+.5;gl_Position=p;}", FP + EMB + "varying float vZ;void main(){gl_FragColor=vec4(emb(clamp(vZ,0.,.9999)),1.);}"],
    teinte: [TETE + CAM + "uniform mat4 uL;varying vec3 vN,vW,vV,vP;varying vec4 vC,vL;varying float vM,vR;void main(){vR=aR;vP=aP;vM=floor(abs(aK)/8192.);vec3 p=place(),q=uR*p;vec3 n=nor();vN=uR*n;vW=n;vC=aC;vV=vec3(q.xy,q.z+900.);vL=vec4((uL*vec4(p+normalize(n)*1.2,1.)).xyz*.5+.5,aK<0.?1.:0.);gl_Position=cam(q);gl_Position.z-=mod(abs(aK),8192.)/max(uNb,400.)*.0011*gl_Position.w;}",
      "#ifdef RELIEF\n#extension GL_OES_standard_derivatives:enable\n#endif\n" + FP + EMB + "uniform sampler2D uO;uniform vec3 uS;uniform mat3 uQ;varying vec3 vN,vW,vV,vP;varying vec4 vC,vL;varying float vM,vR;" +
      /* pénombre : nette au contact, floue loin de l'objet */
      "float ombre(float nl){vec2 t=vL.xy;if(t.x<0.||t.y<0.||t.x>1.||t.y>1.)return 1.;float b=.0028+.007*(1.-nl),k=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.283,m=0.,n=0.,s=0.;" +
      "for(int i=0;i<10;i++){float a=float(i)*2.39996+k,r=.016*sqrt((float(i)+.5)/10.);float z=deb(texture2D(uO,t+r*vec2(cos(a),sin(a))).rgb);if(z<vL.z-b){m+=z;n+=1.;}}if(n<.5)return 1.;" +
      "float r=clamp((vL.z-m/n)*.075,.0011,.016);b+=r*.35;for(int i=0;i<22;i++){float a=float(i)*2.39996+k,q=r*sqrt((float(i)+.5)/22.);s+=step(vL.z-b,deb(texture2D(uO,t+q*vec2(cos(a),sin(a))).rgb));}return s/22.;}" +
      "float al1(float x){return fract(sin(x*127.1)*4375.5453);}float al2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*4375.5453);}" +
      "float trait(float x,float pas,float e){float d=abs(fract(x/pas)-.5)*pas;return 1.-smoothstep(e*.5,e,d);}" +
      "float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(al2(i),al2(i+vec2(1.,0.)),f.x),mix(al2(i+vec2(0.,1.)),al2(i+1.),f.x),f.y);}" +
      /* la pièce que les surfaces reflètent : fenêtre à petits bois à gauche, porte claire à droite, plafond, murs, sol sombre ; g = rugosité */
      "float cadre(vec2 p,vec2 t,float e){vec2 d=smoothstep(t+e,t-e,abs(p));return d.x*d.y;}" +
      "vec3 studio(vec3 r,float y,float g){vec3 d=normalize(vec3(r.x,y,r.z));float e=.02+g*.75;" +
      "vec3 k=mix(vec3(.13,.115,.10),vec3(.46,.49,.54),smoothstep(-.06-e,.10+e,d.y));k=mix(k,vec3(.86,.89,.95),smoothstep(.45-e,.75+e*.4,d.y));" +
      "k*=1.-(.55-.5*min(g*1.6,1.))*smoothstep(.16+e,-.02,d.y)*smoothstep(-.30-e,-.02,d.y)*(.5+.5*smoothstep(-.3,.3,sin(atan(d.x,d.z)*5.+1.)));" +
      "vec3 f=normalize(vec3(-.70,.46,-.55));float c=dot(d,f);if(c>.05){vec3 u=normalize(cross(vec3(0.,1.,0.),f)),w=cross(f,u);vec2 p=vec2(dot(d,u),dot(d,w))/c;float a=cadre(p,vec2(.52,.62),e),b=1.-(1.-smoothstep(.02,.02+e*.5,min(abs(p.x),abs(p.y-.1))))*(1.-min(g*2.2,1.));k=mix(k,vec3(3.9,3.85,3.7)*(1.-g*.45),a*b);}" +
      "f=normalize(vec3(.86,.22,-.46));c=dot(d,f);if(c>.05){vec3 u=normalize(cross(vec3(0.,1.,0.),f)),w=cross(f,u);vec2 p=vec2(dot(d,u),dot(d,w))/c;k=mix(k,vec3(1.35,1.55,1.9)*(1.-g*.35),cadre(p,vec2(.20,.60),e));}return k;}" +
      /* grains dispersés : un par carreau, présents avec la probabilité q */
      "float grain(vec2 p,float t,float q,vec2 f){vec2 c=floor(p/t);if(al2(c)>q)return 0.;vec2 d=(fract(p/t)-.25-.5*vec2(al2(c+7.),al2(c+13.)))*f;return 1.-smoothstep(.13,.2,length(d));}" +
      /* matière : assombrissement (x) et éclaircissement (y), dessinés comme au trait */
      "vec2 matiere(vec3 w){vec2 h=abs(w.y)>.6?vP.xz:abs(w.x)>abs(w.z)?vP.zy:vP.xy;float m=vM;" +
      "if(m<1.5){vec2 t=normalize(vec2(-w.z,w.x)+1e-4);float u=atan(w.z,w.x)*46.+dot(vP.xz,t)*.35,g=vP.y+2.2*al1(floor(u*.8));float a=al1(floor(u*1.1)+floor(g/9.)*17.);return vec2(.34*step(.80,a)+.4*trait(g,9.,.9),.22*step(a,.16));}" +
      "if(m<2.5)return vec2(.55*trait(vP.y,7.5,.9)+.22*step(.86,al2(vec2(floor(h.x/14.),floor(vP.y*1.1)))),0.);" +
      "if(m<3.5){float x=abs(w.x)>.6?vP.z:vP.x;return vec2(.55*trait(x,6.5,.8),0.);}" +
      "if(m<4.5)return vec2(.5*trait(vP.y+1.2*sin(vP.x*.8+vP.z*.6),7.,1.1),.12*step(.6,fract(vP.y/7.)));" +
      "if(m<5.5){float v=h.y+2.6*sin(h.x*.09)+1.2*sin(h.x*.21+h.y*.05);float k=trait(v,17.,1.5)*step(.52,al2(vec2(floor(h.x/34.),floor(v/17.+.5))));return vec2(0.,.35*k*bruit(h*.2)+.10*bruit(vec2(h.x*.03,h.y*.12)));}" +
      "if(m<6.5)return vec2(.85*bruit(h*1.9)*bruit(h*.55+3.)+.35*bruit(h*.06),.30*bruit(h*1.3+9.)*bruit(h*2.7));" +
      "if(m<7.5)return vec2(.30*bruit(h*2.3)*bruit(h*.4)+.16*bruit(h*.05),.14*bruit(h*1.7+5.));" +
      "if(m<8.5)return vec2(.45*bruit(h*1.6)*bruit(h*.3)+.25*bruit(h*.045+2.),.18*bruit(h*2.4+7.));" +
      "if(m<9.5)return vec2(.30*trait(vP.x,8.,1.5),.16*trait(vP.x+4.,8.,1.6));" +
      "if(m<10.5){vec2 c=h/6.5,f=fract(c)-.5;float a=al2(floor(c));return vec2(.5*smoothstep(.36,.46,length(f*vec2(1.,1.+.3*a)))+.2*step(.7,a),.25*step(a,.25));}" +
      "if(m<11.5)return vec2(.22*max(trait(vP.x+vP.y,3.4,.8),trait(vP.x-vP.y,3.4,.8)),0.);" +
      "if(m<12.5){float l=floor(vP.y/6.);return vec2(.4*max(trait(vP.y+3.,6.,.8),trait(h.x+6.*mod(l,2.)+vP.y*0.,12.,.8)),0.);}if(m>18.5){vec2 p=abs(w.y)>.6?vP.xz:abs(w.x)>.6?vP.zy:vP.xy;if(m>19.5)p=p.yx;float a=bruit(vec2(p.x*.018,p.y*.16)),b=bruit(vec2(p.x*.05,p.y*1.5)),c=bruit(vec2(p.x*.16,p.y*3.4)),k=.5+.5*sin((p.y*.22+a*5.)*3.);return vec2(.42*k*a+.38*b*b+.18*c,.10*a);}return vec2(0.);}" +
      "void main(){vec3 n=normalize(vN),v=-normalize(vV),w=normalize(vW);float f=dot(n,v);if(f<0.){if(vC.a<.99&&vL.w<.5)discard;n=-n;w=-w;f=-f;}" +
      /* studio : ciel clair, lumière principale, contre-jour, reflet doux ; calcul en lumière linéaire */
      "vec3 c=vC.rgb;vec2 m=vec2(0.),hh=abs(w.y)>.6?vP.xz:abs(w.x)>abs(w.z)?vP.zy:vP.xy;if(vM>.5&&vM<12.5||vM>18.5)m=matiere(w);" +
      /* relief : les creux dessinés par la matière accrochent la lumière ; une laque garde un grain infime */
      "float us=bruit(hh*.11+3.)*.6+bruit(hh*.43)*.4;\n#ifdef RELIEF\n" +
      "{float ht=vM>18.5?(m.y-m.x)*.35:vM>.5&&vM<4.5?-m.x*1.5:vM>5.5&&vM<12.5?(m.y-m.x)*(vM<6.5?.3:1.1):vM>13.5&&vM<14.5||vM>17.5&&vM<18.5?bruit(hh*1.3)*.05:vM>15.5&&vM<16.5?bruit(hh*vec2(.5,5.))*.012:bruit(hh*.9)*.05;" +
      "vec3 sx=dFdx(vV),sy=dFdy(vV),r1=cross(sy,n),r2=cross(n,sx);float dt=dot(sx,r1);vec3 gr=sign(dt)*(dFdx(ht)*r1+dFdy(ht)*r2);float gm=length(gr),mx=abs(dt)*.75;if(gm>mx)gr*=mx/gm;n=normalize(abs(dt)*n-gr);f=max(dot(n,v),.02);}\n#endif\n" +
      "float nl=max(dot(n,uS),0.),o=nl>0.?ombre(nl):0.;" +
      "c=pow(c,vec3(2.2));c*=1.-m.x*.5;c+=(1.-c)*m.y*.35;" +
      /* métal 16, vernis noir 17, gomme 18, bois 19 et 20, eau 5 ; le reste : laque ou matière mate */
      "float me=vM>15.5&&vM<16.5?1.:0.,mt=vM>.5&&vM<12.5&&!(vM>4.5&&vM<5.5)||vM>13.5&&vM<14.5||vM>17.5&&vM<18.5?1.:0.,bo=vM>18.5?1.:0.,ve=vM>16.5&&vM<17.5||vM>4.5&&vM<5.5?1.:0.;" +
      "if(vM>4.5&&vM<5.5)n=normalize(n+.10*(vec3(bruit(vP.xz*vec2(.05,.14)),0.,bruit(vP.xz*vec2(.06,.16)+7.))-vec3(.5,0.,.5)));" +
      "float g=mix(.34,.07,ve);g=mix(g,.15,me);g=mix(g,.42,bo);g=mix(g,.8,mt);g=clamp(g+(us-.5)*(me>.5?.10:.16),.05,1.);c*=.94+.12*us;" +
      "vec3 h=normalize(uS+v),rf=2.*dot(n,v)*n-v;float ry=(rf*uQ).y,nh=max(dot(n,h),0.),fr=pow(1.-clamp(f,0.,1.),5.),a2=g*g*g*g+.0004,dn=nh*nh*(a2-1.)+1.,D=min(a2/(3.1416*dn*dn),40.);" +
      /* ciel de la pièce en haut, rebond chaud du sol en bas, contre-jour bleuté */
      "float wy=(n*uQ).y;vec3 amb=mix(vec3(.20,.165,.13),vec3(.50,.55,.64),smoothstep(-1.,1.,wy))+vec3(.12,.16,.24)*max(dot(n,normalize(vec3(.8,.15,-.35))),0.)+vec3(.16,.155,.14)*max(dot(n,normalize(vec3(-.7,.4,-.55))),0.),dif=c*(amb+vec3(1.52,1.40,1.22)*nl*o),q;" +
      "vec3 st=studio(rf,ry,g);float oc=mix(.5,1.,o)*mix(.55,1.,smoothstep(-.9,.2,wy));" +
      "if(me>.5)q=c*st*1.12*oc+dif*.10+mix(c,vec3(1.),.35)*D*.10*nl*o;" +
      "else{float F=(1.-mt)*(.04+mix(.42,.9,ve)*fr);F*=mix(1.,.55,bo);q=dif*(1.-F)+st*F*oc*(1.+ve*.5)+(1.-mt)*D*.055*nl*o*vec3(1.,.97,.92)+mt*c*fr*.2;}" +
      /* feuillage et herbe : la lumière traverse un peu la feuille */
      "if(vC.g>vC.r*1.15&&vC.g>vC.b*1.15&&(vM>5.5&&vM<6.5||vM>13.5&&vM<14.5))q+=c*vec3(.9,1.,.35)*.28*o;" +
      "if(vM>12.5&&vM<13.5)q=c*1.15;" +
      /* vapeur 15 : bords effilochés, dessous plus sombre */
      "if(vM>14.5&&vM<15.5){float b=bruit(vP.xy*.10+vP.z*.07)*.55+bruit(vP.zy*.23+4.)*.3+bruit(vP.xy*.5)*.15;q=c*mix(vec3(.42,.45,.52),vec3(1.12),smoothstep(-.9,.8,wy*.8+(b-.5)*1.1+.35*nl));q=min(q,1.);q=pow(q,vec3(1./2.2));float al=vC.a*smoothstep(.22,.74,f*(.45+b*1.05));gl_FragColor=vec4(q*al,al);return;}" +
      /* développement photo : contraste doux, blancs retenus */
      "q*=.80;q=clamp(q*(2.51*q+.03)/(q*(2.43*q+.59)+.14),0.,1.);q=mix(vec3(dot(q,vec3(.3,.59,.11))),q,.90);q=pow(clamp(q,0.,1.),vec3(1./2.2));" +
      "float al=vC.a;if(al<.99){al=clamp(al*.8+(1.-al*.8)*pow(1.-f,2.2)*.75,0.,1.);}gl_FragColor=vec4(min(q,1.)*al,al);}"],
    fond: [TETE + CAM + "varying vec4 vF;void main(){vec3 q=uR*place();vec3 n=uR*nor();if(n.z>0.)n=-n;if(abs(aK)>114688.&&abs(aK)<122880.)n=vec3(0.,0.,-1.);vF=vec4(n.xy*.5+.5,(q.z+900.-uZ.x)/(uZ.y-uZ.x),0.);gl_Position=cam(q);gl_Position.z-=mod(abs(aK),8192.)/max(uNb,400.)*.0011*gl_Position.w;}",
      FP + "varying vec4 vF;void main(){float d=clamp(vF.z,0.,.998);float h=floor(d*255.);gl_FragColor=vec4(vF.xy,h/255.,fract(d*255.));}"],
    /* ombre au sol : la vraie silhouette portée, très adoucie, plus un contact sous l'objet (rectangle sous un socle, ovale sinon) */
    sol: ["attribute vec2 aQ;" + CAM + "uniform mat4 uL;uniform vec4 uG;uniform vec3 uH;varying vec2 vQ;varying vec3 vS;void main(){vQ=aQ*(uG.zw*1.25+uH.y*15.);vec3 p=vec3(uG.x+vQ.x,uH.x,uG.y+vQ.y);vS=(uL*vec4(p,1.)).xyz*.5+.5;gl_Position=cam(uR*p);}",
      FP + EMB + "uniform sampler2D uO;uniform vec4 uG;uniform vec3 uH;uniform float uB;varying vec2 vQ;varying vec3 vS;void main(){vec2 d=abs(vQ)-uG.zw*.96;float s=length(max(d,0.))+min(max(d.x,d.y),0.);if(uB>1.5)s=length(vQ)-uG.z*.96;float a=1.-smoothstep(-uH.y*.25,uH.y,s);" +
      "if(uB<.5){float l=length(vQ/(uG.zw*.72+uH.y*.5));a=(1.-smoothstep(.25,1.,l))*.42;}" +
      "float b=0.;for(int i=0;i<20;i++){float t=float(i)*2.39996,u=.017*sqrt((float(i)+.5)/20.);vec2 q=vS.xy+u*vec2(cos(t),sin(t));if(q.x>.005&&q.y>.005&&q.x<.995&&q.y<.995)b+=1.-step(min(vS.z,1.)-.004,deb(texture2D(uO,q).rgb));}" +
      "a=max(a*a,uB>.5?0.:b/20.*.85);gl_FragColor=vec4(vec3(.05,.10,.24)*a*uH.z,a*uH.z);}"],
    fin: ["attribute vec2 aQ;varying vec2 vU;void main(){vU=aQ*.5+.5;gl_Position=vec4(aQ,0.,1.);}",
      FP + "uniform sampler2D uC,uF;uniform vec2 uT;uniform vec3 uM;varying vec2 vU;" +
      "vec3 lit(vec2 u){vec4 f=texture2D(uF,u);return vec3(f.xy,f.z>.9985?1e4:(f.z+f.w/255.)*uM.x);}" +
      "void main(){vec4 c=texture2D(uC,vU);vec3 m=lit(vU);float e=0.,o=0.;vec2 t=uT*uM.y;" +
      "vec3 g=lit(vU-vec2(t.x,0.)),d=lit(vU+vec2(t.x,0.)),b=lit(vU-vec2(0.,t.y)),h=lit(vU+vec2(0.,t.y));" +
      "float s=uM.x*.006;e=max(smoothstep(s,s*2.5,g.z+d.z-2.*m.z),smoothstep(s,s*2.5,b.z+h.z-2.*m.z));" +
      "if(m.z<9e3){float k=max(length(g.xy-d.xy)*step(max(g.z,d.z),9e3),length(b.xy-h.xy)*step(max(b.z,h.z),9e3));e=max(e*.0+smoothstep(s,s*2.5,g.z+d.z-2.*m.z)*.6,smoothstep(.3,.6,k)*.5);" +
      "for(int i=0;i<16;i++){float a=float(i)*2.39996,r=uM.z*.62*sqrt(float(i)+.6);vec2 q=vec2(cos(a),sin(a))*r*uT;float z1=lit(vU+q).z,z2=lit(vU-q).z,x=m.z-(z1+z2)*.5;float l=uM.x*.03;o+=x>0.?smoothstep(uM.x*.0008,l*.5,x)*(1.-smoothstep(l,l*2.5,x)):0.;}}" +
      "c.rgb*=1.-min(o/16.,1.)*.40;if(m.z<9e3)c.rgb*=1.-e*.10;gl_FragColor=c;}"]
  };
  var ATT = { aP: 0, aN: 1, aC: 2, aE: 3, aK: 4, aR: 5, aQ: 0 };
  function programme(s) {
    var p = gl.createProgram();
    [gl.VERTEX_SHADER, gl.FRAGMENT_SHADER].forEach(function (t, i) { var h = gl.createShader(t); gl.shaderSource(h, (REL ? "#define RELIEF 1\n" : "") + s[i]); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); });
    for (var a in ATT) if (s[0].indexOf(a) > 0) gl.bindAttribLocation(p, ATT[a], a);
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p));
    var u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0; for (var i = 0; i < n; i++) { var nom = gl.getActiveUniform(p, i).name; u[nom] = gl.getUniformLocation(p, nom); }
    return { p: p, u: u };
  }
  function cible(nom, w, h, lisse) {
    var c = cibles[nom]; if (c && c.w === w && c.h === h) return c;
    if (c) { gl.deleteTexture(c.t); gl.deleteRenderbuffer(c.r); gl.deleteFramebuffer(c.f); }
    c = cibles[nom] = { w: w, h: h, t: gl.createTexture(), r: gl.createRenderbuffer(), f: gl.createFramebuffer() };
    gl.bindTexture(gl.TEXTURE_2D, c.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    [[gl.TEXTURE_MIN_FILTER, lisse ? gl.LINEAR : gl.NEAREST], [gl.TEXTURE_MAG_FILTER, lisse ? gl.LINEAR : gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]].forEach(function (x) { gl.texParameteri(gl.TEXTURE_2D, x[0], x[1]); });
    gl.bindRenderbuffer(gl.RENDERBUFFER, c.r); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
    gl.bindFramebuffer(gl.FRAMEBUFFER, c.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, c.t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, c.r);
    return c;
  }
  function ouvrir() {
    if (gl && !gl.isContextLost()) return true;
    try {
      toile = document.createElement("canvas"); toile.width = toile.height = 16;
      gl = toile.getContext("webgl", { alpha: true, antialias: false, depth: false, premultipliedAlpha: true, preserveDrawingBuffer: true });
      if (!gl) return false;
      cibles = {}; REL = !!gl.getExtension("OES_standard_derivatives"); for (var k in SRC) P[k] = programme(SRC[k]);
      P.plan = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, P.plan); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      version++; return true;
    } catch (e) { gl = null; if (W.console) console.warn("Rendu 3D", e.message); return false; }
  }

  /* ───────── Rendu d'une planche ───────── */
  function preparer(M, faces) {
    if (!ouvrir()) return null;
    var G = construire(M, faces), tampon = null, v = 0;
    if (!G.buf.byteLength) return null;
    function lier(s) {
      gl.useProgram(s.p); gl.bindBuffer(gl.ARRAY_BUFFER, tampon);
      [[0, 3, gl.FLOAT, false, 0], [1, 3, gl.FLOAT, false, 12], [2, 4, gl.UNSIGNED_BYTE, true, 24], [3, 3, gl.FLOAT, false, 28], [4, 1, gl.FLOAT, false, 40], [5, 1, gl.FLOAT, false, 44]].forEach(function (a) { gl.enableVertexAttribArray(a[0]); gl.vertexAttribPointer(a[0], a[1], a[2], a[3], PAS, a[4]); });
    }
    function plan(s) { gl.useProgram(s.p); for (var i = 1; i < 6; i++) gl.disableVertexAttribArray(i); gl.bindBuffer(gl.ARRAY_BUFFER, P.plan); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }

    /* o : { rx, ry (degrés), s (échelle), cx, cy, H, ecl, arc, w, h (pixels du canvas), fin (netteté) } */
    function rendre(ctx, o) {
      if (!ouvrir()) return false;
      if (v !== version) { tampon = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, tampon); gl.bufferData(gl.ARRAY_BUFFER, G.buf, gl.STATIC_DRAW); v = version; }
      var mes = !fige && essais < 12, t0 = mes && W.performance ? performance.now() : 0, ss = Math.min((o.fin ? [2, 1.4, 1] : [1.25, 1, .75])[QUAL], 2600 / o.w), w = Math.round(o.w * ss), h = Math.round(o.h * ss), i;
      var a = o.ry * Math.PI / 180, b = o.rx * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      var R = [ca, -sa * sb, sa * cb, 0, cb, sb, -sa, -ca * sb, ca * cb];
      var e = o.ecl, B = G.B0.map(function (x, k) { return x + (G.B1[k] - x) * e; }); B[4] += o.arc || 0;
      var C = [(B[0] + B[3]) / 2, (B[1] + B[4]) / 2, (B[2] + B[5]) / 2], Ry = Math.max(20, .5 * Math.sqrt(Math.pow(B[3] - B[0], 2) + Math.pow(B[4] - B[1], 2) + Math.pow(B[5] - B[2], 2)) * 1.03);
      var zc = C[0] * R[2] + C[1] * R[5] + C[2] * R[8] + 900, zn = Math.max(20, zc - Ry), zf = Math.max(zn + 10, zc + Ry * (G.socle ? 1.08 : 1.7));
      /* lumière : azimut lié au regard, hauteur liée au sol ; les ombres tournent avec la planche */
      var lv = [-.50, 1.05, -.62], L = norm([lv[0] * ca + lv[2] * sa, lv[1], -lv[0] * sa + lv[2] * ca]);
      var S = [L[0] * R[0] + L[1] * R[3] + L[2] * R[6], L[0] * R[1] + L[1] * R[4] + L[2] * R[7], L[0] * R[2] + L[1] * R[5] + L[2] * R[8]];
      var X = norm(vect([0, 1, 0], L)), Y = vect(L, X), k = 1 / Ry;
      var ML = [X[0] * k, Y[0] * k, -L[0] * k, 0, X[1] * k, Y[1] * k, -L[1] * k, 0, X[2] * k, Y[2] * k, -L[2] * k, 0, -scal(X, C) * k, -scal(Y, C) * k, scal(L, C) * k, 1];
      var V = [o.cx / LARG * 2 - 1, 1 - o.cy / o.H * 2, o.s * 2 / LARG, o.s * 2 / o.H];
      function commun(s) {
        gl.useProgram(s.p); var u = s.u;
        if (u.uE) gl.uniform1f(u.uE, e); if (u.uA) gl.uniform1f(u.uA, o.arc || 0); if (u.uT) gl.uniform3f(u.uT, o.tour ? o.tour[0] : 0, o.tour ? o.tour[1] : 0, o.tour ? 1 : 0); if (u.uW) gl.uniform2f(u.uW, o.tour ? o.tour[2] : 1, o.tour ? o.tour[3] : 0); if (u.uNb) gl.uniform1f(u.uNb, G.nb);
        if (u.uR) gl.uniformMatrix3fv(u.uR, false, R); if (u.uV) gl.uniform4fv(u.uV, V); if (u.uZ) gl.uniform2f(u.uZ, zn, zf);
        if (u.uL) gl.uniformMatrix4fv(u.uL, false, ML); if (u.uS) gl.uniform3fv(u.uS, S); if (u.uQ) gl.uniformMatrix3fv(u.uQ, false, R);
      }
      gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.activeTexture(gl.TEXTURE0);
      var tO = cible("ombre", OMB[QUAL], OMB[QUAL]), tC = cible("teinte", w, h, true), tF = cible("fond", w, h);
      function vers(c, r, v2, b2, a2) { gl.bindTexture(gl.TEXTURE_2D, null); gl.bindFramebuffer(gl.FRAMEBUFFER, c.f); gl.viewport(0, 0, c.w, c.h); gl.clearColor(r, v2, b2, a2); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); }
      vers(tO, 1, 1, 1, 1); commun(P.ombre); lier(P.ombre); gl.drawArrays(gl.TRIANGLES, 0, G.opaque);
      vers(tF, .5, .5, 1, 1); commun(P.fond); lier(P.fond); gl.drawArrays(gl.TRIANGLES, 0, G.opaque);
      vers(tC, 0, 0, 0, 0); gl.bindTexture(gl.TEXTURE_2D, tO.t); commun(P.teinte); gl.uniform1i(P.teinte.u.uO, 0); lier(P.teinte); gl.drawArrays(gl.TRIANGLES, 0, G.opaque);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
      if (o.rx < -4 && M.ombre !== false) {
        gl.bindTexture(gl.TEXTURE_2D, tO.t); commun(P.sol); gl.uniform1i(P.sol.u.uO, 0); gl.uniform1f(P.sol.u.uB, G.socle); var fl = Math.max(8, .05 * Ry); gl.uniform4f(P.sol.u.uG, C[0], C[2], (B[3] - B[0]) / 2, (B[5] - B[2]) / 2); gl.uniform3f(P.sol.u.uH, B[1] - .6, fl, .3 * Math.min(1, (-o.rx - 4) / 10)); plan(P.sol);
      }
      if (G.clairs.length) {
        G.clairs.forEach(function (c) { c.z = (c.c[0] + c.ec[0] * e) * R[2] + (c.c[1] + c.ec[1] * e) * R[5] + (c.c[2] + c.ec[2] * e) * R[8]; });
        commun(P.teinte); lier(P.teinte); G.clairs.slice().sort(function (p, q) { return q.z - p.z; }).forEach(function (c) { gl.drawArrays(gl.TRIANGLES, c.deb, c.n); });
      }
      gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
      if (toile.width < w || toile.height < h) { toile.width = Math.max(toile.width, w); toile.height = Math.max(toile.height, h); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, w, h); commun(P.fin);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tF.t); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tC.t);
      gl.uniform1i(P.fin.u.uC, 0); gl.uniform1i(P.fin.u.uF, 1); gl.uniform2f(P.fin.u.uT, 1 / w, 1 / h); gl.uniform3f(P.fin.u.uM, zf - zn, Math.max(.6, w / 1250), w / 130); plan(P.fin);
      if (gl.isContextLost()) return false;
      ctx.clearRect(0, 0, o.w, o.h); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
      ctx.drawImage(toile, 0, toile.height - h, w, h, 0, 0, o.w, o.h);
      if (t0) {   /* lire un pixel oblige la carte à finir ; le tout premier dessin prépare les programmes, il ne compte pas */
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); if (essais++ && performance.now() - t0 > (o.fin ? 320 : 70) && ++lents > 1 && QUAL < 2) { QUAL++; lents = 0; essais = 1; }
      }
      return true;
    }
    return { rendre: rendre, B0: G.B0, B1: G.B1, libre: function () { if (tampon && gl) gl.deleteBuffer(tampon); tampon = null; v = 0; } };
  }
  W.VRT = W.VRT || {}; W.VRT.gl3d = { preparer: preparer, qualite: function (n) { if (n != null) { QUAL = n; fige = true; } return QUAL; } };
})(window);
