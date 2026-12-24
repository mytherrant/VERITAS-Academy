/* VÉRITAS — Apprendre : labos manipulables.
   Chaque leçon déclare seulement des réglages ({type:"droites", a:1, b:2}) ; le code est ici,
   ce qui permet aux réglages d'une leçon payante de voyager avec sa suite depuis le serveur. */
(function (W) {
  "use strict";
  var BL = "#1E499B", OR = "#C24E00", NU = "#001136", GR = "#8A94A6", CL = "#DBE8FE", VE = "#0E7C86";
  function el(t, c, h) { var e = document.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function nb(x, d) { if (!isFinite(x)) return "—"; var v = Math.round(x * Math.pow(10, d == null ? 2 : d)) / Math.pow(10, d == null ? 2 : d); return String(v).replace(".", ",").replace("-", "−"); }
  function pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var r = a % b; a = b; b = r; } return a; }
  function curseur(p, lib, min, max, pas, val, cb) {
    var w = el("label", "labo-c", '<span>' + lib + ' : <b></b></span>'), i = el("input"), b = w.querySelector("b");
    i.type = "range"; i.min = min; i.max = max; i.step = pas; i.value = val; i.setAttribute("aria-label", lib);
    function maj() { b.textContent = nb(+i.value); cb(+i.value); }
    i.addEventListener("input", maj); w.appendChild(i); p.appendChild(w); b.textContent = nb(val); return i;
  }
  function plan(boite, largeur, hauteur) { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 " + largeur + " " + hauteur); s.setAttribute("role", "img"); s.setAttribute("class", "labo-s"); boite.appendChild(s); return s; }
  function txt(x, y, t, c, ta) { return '<text x="' + x + '" y="' + y + '" fill="' + (c || NU) + '" font-size="14"' + (ta ? ' text-anchor="' + ta + '"' : '') + '>' + t + '</text>'; }
  function trait(a, b, c, d, co, ep, tir) { return '<line x1="' + a + '" y1="' + b + '" x2="' + c + '" y2="' + d + '" stroke="' + (co || NU) + '" stroke-width="' + (ep || 2) + '"' + (tir ? ' stroke-dasharray="6 5"' : '') + '/>'; }
  function point(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="4.5" fill="' + (c || OR) + '"/>'; }
  /* Structure commune : curseurs au-dessus, dessin, puis lecture du résultat. */
  function cadre(b) { var c = el("div", "labo-cs"), z = el("div", "labo-z"), r = el("p", "labo-r"); b.appendChild(c); b.appendChild(z); b.appendChild(r); return { c: c, z: z, r: r }; }

  function repere(s, L, H, xm, xM, ym, yM) {
    var sx = function (x) { return 34 + (x - xm) / (xM - xm) * (L - 48); }, sy = function (y) { return H - 26 - (y - ym) / (yM - ym) * (H - 42); }, h = "";
    h += trait(sx(xm), sy(Math.max(ym, 0)), sx(xM), sy(Math.max(ym, 0)), NU, 1.5);
    h += trait(sx(Math.max(xm, 0)), sy(ym), sx(Math.max(xm, 0)), sy(yM), NU, 1.5);
    return { x: sx, y: sy, base: h };
  }

  var T = {
    pgcd: function (b, o) {
      var f = cadre(b), a = o.a || 84, d = o.b || 36;
      function etapes() {
        var x = Math.max(a, d), y = Math.min(a, d), l = [];
        if (o.mode === "euclide") { while (y) { var q = Math.floor(x / y), r = x % y; l.push(x + " = " + y + " × " + q + " + " + r); x = y; y = r; } return { l: l, v: x }; }
        while (y) { var e = x - y; l.push(x + " − " + y + " = " + e); var t = [y, e].sort(function (m, n) { return n - m; }); x = t[0]; y = t[1]; }
        return { l: l, v: x };
      }
      var n = 0;
      curseur(f.c, "a", 2, 400, 1, a, function (v) { a = v; n = 0; dess(); });
      curseur(f.c, "b", 2, 400, 1, d, function (v) { d = v; n = 0; dess(); });
      var bt = el("button", "btn-l", "Étape suivante"); bt.type = "button"; f.c.appendChild(bt);
      function dess() { var e = etapes(); f.z.innerHTML = '<ol class="labo-l">' + e.l.slice(0, n).map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ol>"; f.r.innerHTML = n >= e.l.length ? "PGCD(" + a + " ; " + d + ") = <b>" + e.v + "</b>. PPCM = <b>" + (a * d / e.v) + "</b>." : "Étape " + n + " sur " + e.l.length + "."; bt.disabled = n >= e.l.length; }
      bt.addEventListener("click", function () { n++; dess(); }); dess();
    },
    rdv: function (b, o) {
      var f = cadre(b), a = o.a || 12, d = o.b || 18;
      curseur(f.c, o.la || "Bus A : toutes les (min)", 2, 40, 1, a, function (v) { a = v; dess(); });
      curseur(f.c, o.lb || "Bus B : toutes les (min)", 2, 40, 1, d, function (v) { d = v; dess(); });
      var s = plan(f.z, 520, 110);
      function dess() {
        var p = a * d / pgcd(a, d), M = Math.max(p * 1.2, 40), X = function (t) { return 20 + t / M * 480; }, h = trait(20, 55, 500, 55, GR, 1.5);
        for (var t = 0; t <= M; t += a) h += trait(X(t), 30, X(t), 55, BL, 3);
        for (t = 0; t <= M; t += d) h += trait(X(t), 55, X(t), 80, VE, 3);
        h += point(X(p), 55) + txt(X(p), 102, p + " min", OR, "middle");
        s.innerHTML = h; f.r.innerHTML = "Prochain départ commun après <b>" + p + " minutes</b> : c'est PPCM(" + a + " ; " + d + ").";
      } dess();
    },
    thales: function (b) {
      var f = cadre(b), k = 0.5, s = plan(f.z, 420, 240);
      curseur(f.c, "Position de M sur [AB]", 0.15, 0.9, 0.05, k, function (v) { k = v; dess(); });
      function dess() {
        var A = [150, 22], B = [40, 215], C = [370, 215], M = [A[0] + k * (B[0] - A[0]), A[1] + k * (B[1] - A[1])], N = [A[0] + k * (C[0] - A[0]), A[1] + k * (C[1] - A[1])];
        s.innerHTML = '<path d="M' + A + ' L' + B + ' L' + C + ' Z" fill="' + CL + '" stroke="' + NU + '" stroke-width="2"/>' + trait(M[0], M[1], N[0], N[1], OR, 3) + txt(A[0] - 5, 16, "A") + txt(B[0] - 18, 228, "B") + txt(C[0] + 6, 228, "C") + txt(M[0] - 20, M[1], "M") + txt(N[0] + 8, N[1], "N");
        f.r.innerHTML = "AM/AB = AN/AC = MN/BC = <b>" + nb(k) + "</b> : les trois rapports restent égaux tant que (MN) // (BC).";
      } dess();
    },
    ensembles: function (b) {
      var f = cadre(b), L = [["7", 0], ["−4", 1], ["2,5", 2], ["1/3", 3], ["√2", 4], ["√16 = 4", 0], ["π", 4]], N = ["ℕ", "ℤ", "𝔻", "ℚ", "ℝ"];
      L.forEach(function (x) { var c = el("button", "btn-l", x[0]); c.type = "button"; c.addEventListener("click", function () { f.z.innerHTML = '<div class="labo-en">' + N.map(function (n, i) { return '<span class="' + (i >= x[1] ? "oui" : "") + '">' + n + "</span>"; }).join("") + "</div>"; f.r.innerHTML = "<b>" + x[0] + "</b> appartient à : " + N.slice(x[1]).join(", ") + "."; }); f.c.appendChild(c); });
      f.r.textContent = "Choisis un nombre pour voir les ensembles qui le contiennent.";
    },
    carre: function (b, o) {
      var f = cadre(b), A = o.aire || 180, pr = o.prixRouleau || 6500, lg = o.rouleau || 10, s = plan(f.z, 300, 210);
      curseur(f.c, "Aire du terrain (m²)", 25, 900, 5, A, function (v) { A = v; dess(); });
      function dess() { var c = Math.sqrt(A), C = 40 + c / 30 * 130; s.innerHTML = '<rect x="20" y="20" width="' + C + '" height="' + C + '" fill="' + CL + '" stroke="' + NU + '" stroke-width="2"/>' + txt(26 + C / 2, 16, nb(c) + " m", NU, "middle"); var P = 4 * c, n = Math.ceil(P / lg); f.r.innerHTML = "Côté √" + A + " ≈ <b>" + nb(c) + " m</b> · Périmètre ≈ <b>" + nb(P) + " m</b> · " + n + " rouleaux soit <b>" + (n * pr).toLocaleString("fr-FR") + " F</b>."; } dess();
    },
    radical: function (b, o) {
      var f = cadre(b), a = 9, d = 16;
      curseur(f.c, "a", 1, 100, 1, a, function (v) { a = v; dess(); }); curseur(f.c, "b", 1, 100, 1, d, function (v) { d = v; dess(); });
      function dess() {
        var m = o.mode;
        f.r.innerHTML = m === "quotient" ? "√" + a + " / √" + d + " = √(" + a + "/" + d + ") ≈ <b>" + nb(Math.sqrt(a / d), 3) + "</b>" :
          m === "compare" ? "(a√2)² = " + 2 * a * a + " ; (b√3)² = " + 3 * d * d + " ⇒ a√2 " + (2 * a * a > 3 * d * d ? "&gt;" : 2 * a * a < 3 * d * d ? "&lt;" : "=") + " b√3" :
          "√a + √b ≈ <b>" + nb(Math.sqrt(a) + Math.sqrt(d), 3) + "</b> ; √(a + b) ≈ <b>" + nb(Math.sqrt(a + d), 3) + "</b> ; √a × √b = √(ab) ≈ <b>" + nb(Math.sqrt(a * d), 3) + "</b>";
      } dess();
    },
    puissance: function (b) {
      var f = cadre(b), a = 10, n = 3;
      curseur(f.c, "Base", 2, 10, 1, a, function (v) { a = v; dess(); }); curseur(f.c, "Exposant", -6, 8, 1, n, function (v) { n = v; dess(); });
      function dess() { var v = Math.pow(a, n), e = Math.floor(Math.log10(v) + 1e-9), m = v / Math.pow(10, e); f.r.innerHTML = a + "<sup>" + String(n).replace("-", "−") + "</sup> = <b>" + (v >= 1 ? v.toLocaleString("fr-FR") : v.toPrecision(3).replace(".", ",")) + "</b> · notation scientifique : <b>" + nb(m, 3) + " × 10<sup>" + String(e).replace("-", "−") + "</sup></b>"; } dess();
    },
    encadre: function (b, o) {
      var f = cadre(b), v = o.val || Math.sqrt(5), n = 1;
      curseur(f.c, "Nombre de décimales", 0, 5, 1, n, function (x) { n = x; dess(); });
      function dess() { var p = Math.pow(10, n), i = Math.floor(v * p) / p, s = i + 1 / p; f.r.innerHTML = "<b>" + nb(i, n) + "</b> &lt; " + (o.nom || "√5") + " &lt; <b>" + nb(s, n) + "</b> · amplitude " + nb(1 / p, n); } dess();
    },
    droitegrad: function () { },
    intervalle: function (b) {
      var f = cadre(b), a = -2, d = 3, g = true, r = false, s = plan(f.z, 460, 70);
      curseur(f.c, "Borne gauche", -8, 8, 1, a, function (v) { a = v; dess(); }); curseur(f.c, "Borne droite", -8, 8, 1, d, function (v) { d = v; dess(); });
      var c1 = el("button", "btn-l", "Inclure / exclure à gauche"), c2 = el("button", "btn-l", "Inclure / exclure à droite"); c1.type = c2.type = "button"; f.c.appendChild(c1); f.c.appendChild(c2);
      c1.onclick = function () { g = !g; dess(); }; c2.onclick = function () { r = !r; dess(); };
      function dess() { var A = Math.min(a, d), B = Math.max(a, d), X = function (x) { return 30 + (x + 9) / 18 * 400; }; s.innerHTML = trait(20, 35, 440, 35, GR, 2) + trait(X(A), 35, X(B), 35, BL, 6) + txt(X(A), 60, nb(A), NU, "middle") + txt(X(B), 60, nb(B), NU, "middle") + txt(X(A), 26, g ? "[" : "]", OR, "middle") + txt(X(B), 26, r ? "]" : "[", OR, "middle"); f.r.innerHTML = "x ∈ <b>" + (g ? "[" : "]") + nb(A) + " ; " + nb(B) + (r ? "]" : "[") + "</b> ⇔ " + nb(A) + (g ? " ≤ " : " &lt; ") + "x" + (r ? " ≤ " : " &lt; ") + nb(B); } dess();
    },
    trigo: function (b, o) {
      var f = cadre(b), an = o.angle || 35, H = o.base || 20, s = plan(f.z, 420, 240);
      curseur(f.c, o.lib || "Angle (°)", 5, 85, 1, an, function (v) { an = v; dess(); });
      if (!o.securite) curseur(f.c, o.libB || "Distance au pied (m)", 1, 50, 1, H, function (v) { H = v; dess(); });
      function dess() {
        var r = an * Math.PI / 180, L = o.securite ? o.long : H / Math.cos(r), ad = o.securite ? o.long * Math.cos(r) : H, op = L * Math.sin(r), K = 300 / Math.max(ad, op * 1.4), x1 = 60 + ad * K, y1 = 210 - op * K;
        s.innerHTML = '<path d="M60 210 L' + x1 + ' 210 L' + x1 + " " + y1 + ' Z" fill="' + CL + '" stroke="' + NU + '" stroke-width="2"/>' + txt(70, 202, an + "°", OR) + txt((60 + x1) / 2, 228, nb(ad) + " m", NU, "middle") + txt(x1 + 8, (210 + y1) / 2, nb(op) + " m");
        var ok = o.securite ? (an >= o.securite[0] && an <= o.securite[1]) : null;
        f.r.innerHTML = "sin = <b>" + nb(Math.sin(r), 3) + "</b> · cos = <b>" + nb(Math.cos(r), 3) + "</b> · tan = <b>" + nb(Math.tan(r), 3) + "</b>" + (ok === null ? "" : ok ? " · <b style=\"color:" + VE + "\">Position sûre</b>" : " · <b style=\"color:" + OR + "\">Position dangereuse</b>");
      } dess();
    },
    valeur: function (b, o) {
      var f = cadre(b), x = o.x == null ? 2 : o.x;
      function ev(c, v) { return c.reduce(function (s, a) { return s * v + a; }, 0); }
      function ec(c) { var d = c.length - 1, t = []; c.forEach(function (a, i) { if (!a) return; var p = d - i, ab = Math.abs(a); t.push((a < 0 ? "− " : t.length ? "+ " : "") + ((ab === 1 && p) ? "" : nb(ab)) + (p ? "x" + (p > 1 ? "<sup>" + p + "</sup>" : "") : "")); }); return t.join(" ") || "0"; }
      curseur(f.c, "x", o.min == null ? -6 : o.min, o.max == null ? 6 : o.max, o.pas || 0.5, x, function (v) { x = v; dess(); });
      function dess() { var n = ev(o.num, x), d = o.den ? ev(o.den, x) : 1; f.r.innerHTML = (o.den ? "(" + ec(o.num) + ") / (" + ec(o.den) + ")" : ec(o.num)) + " pour x = " + nb(x) + " : " + (d === 0 ? '<b style="color:' + OR + '">valeur interdite</b>' : "<b>" + nb(n / d) + "</b>"); } dess();
    },
    identite: function (b) {
      var f = cadre(b), a = 5, c = 3, s = plan(f.z, 260, 240);
      curseur(f.c, "a", 1, 10, 1, a, function (v) { a = v; dess(); }); curseur(f.c, "b", 1, 10, 1, c, function (v) { c = v; dess(); });
      function dess() { var K = 200 / (a + c), A = a * K, C = c * K; s.innerHTML = '<rect x="20" y="20" width="' + A + '" height="' + A + '" fill="' + CL + '"/><rect x="' + (20 + A) + '" y="20" width="' + C + '" height="' + A + '" fill="#FFE9A8"/><rect x="20" y="' + (20 + A) + '" width="' + A + '" height="' + C + '" fill="#FFE9A8"/><rect x="' + (20 + A) + '" y="' + (20 + A) + '" width="' + C + '" height="' + C + '" fill="#CDEBE5"/><rect x="20" y="20" width="200" height="200" fill="none" stroke="' + NU + '" stroke-width="2"/>' + txt(20 + A / 2, 20 + A / 2, "a²", NU, "middle") + txt(20 + A + C / 2, 20 + A / 2, "ab", NU, "middle") + txt(20 + A / 2, 20 + A + C / 2 + 4, "ab", NU, "middle") + txt(20 + A + C / 2, 20 + A + C / 2 + 4, "b²", NU, "middle"); f.r.innerHTML = "(" + a + " + " + c + ")² = " + a * a + " + 2 × " + a + " × " + c + " + " + c * c + " = <b>" + (a + c) * (a + c) + "</b>"; } dess();
    },
    cone: function (b, o) {
      var f = cadre(b), hh = o.h || 12, r = o.r || 6, c = o.coupe || hh / 2, py = o.forme === "pyramide", s = plan(f.z, 300, 240);
      curseur(f.c, o.lib || "Hauteur de coupe depuis le sommet", 0.5, hh, 0.5, c, function (v) { c = v; dess(); });
      function dess() {
        var k = c / hh, S = [150, 20], Yb = 215, R = 110, y = S[1] + k * (Yb - S[1]), Rc = R * k, h = py
          ? '<path d="M150 20 L40 215 L260 215 Z" fill="' + CL + '" stroke="' + NU + '" stroke-width="2"/>'
          : '<path d="M150 20 L40 215 A110 18 0 0 0 260 215 Z" fill="' + CL + '" stroke="' + NU + '" stroke-width="2"/>';
        h += py ? trait(150 - Rc, y, 150 + Rc, y, OR, 4) : '<ellipse cx="150" cy="' + y + '" rx="' + Rc + '" ry="' + (18 * k) + '" fill="#FFE9A8" stroke="' + OR + '" stroke-width="2"/>';
        s.innerHTML = h;
        f.r.innerHTML = "k = <b>" + nb(k) + "</b> · " + (py ? "côté" : "rayon") + " de la section : <b>" + nb(r * k) + "</b> · aire × <b>" + nb(k * k, 3) + "</b> · volume × <b>" + nb(k * k * k, 3) + "</b>" + (o.eau ? " · soit <b>" + nb(k * k * k * 100, 1) + " %</b> du récipient" : "");
      } dess();
    },
    vecteur: function (b) {
      var f = cadre(b), k = 2, s = plan(f.z, 420, 200);
      curseur(f.c, "k", -3, 3, 0.5, k, function (v) { k = v; dess(); });
      function fl(x0, y0, x1, y1, c) { return trait(x0, y0, x1, y1, c, 3) + point(x1, y1, c); }
      function dess() { s.innerHTML = fl(210, 100, 270, 70, BL) + txt(274, 66, "u", BL) + fl(210, 130, 210 + 60 * k, 130 - 30 * k, OR) + txt(214 + 60 * k, 126 - 30 * k, nb(k) + "·u", OR); f.r.innerHTML = "k·u a la même direction que u, " + (k > 0 ? "<b>le même sens</b>" : k < 0 ? "<b>le sens contraire</b>" : "et c'est le vecteur nul") + " ; longueur multipliée par <b>" + nb(Math.abs(k)) + "</b>."; } dess();
    },
    repere: function (b, o) {
      var f = cadre(b), P = { xa: 1, ya: 2, xb: 4, yb: -2, xc: o.mode ? 3 : 0, yc: o.mode ? 4 : 0, xd: o.mode ? 6 : 0, yd: o.mode ? 6 : 0 }, s = plan(f.z, 360, 300);
      ["xa", "ya", "xb", "yb"].concat(o.mode ? ["xc", "yc"] : []).forEach(function (n) { curseur(f.c, n === "xc" ? "x de v" : n === "yc" ? "y de v" : n.toUpperCase().replace("XA", "x de A").replace("YA", "y de A").replace("XB", "x de B").replace("YB", "y de B"), -6, 6, 1, P[n], function (v) { P[n] = v; dess(); }); });
      function dess() {
        var R = repere(s, 360, 300, -7, 7, -7, 7), ux = P.xb - P.xa, uy = P.yb - P.ya, h = R.base;
        h += trait(R.x(P.xa), R.y(P.ya), R.x(P.xb), R.y(P.yb), BL, 3) + point(R.x(P.xa), R.y(P.ya), BL) + point(R.x(P.xb), R.y(P.yb), OR) + txt(R.x(P.xa) + 8, R.y(P.ya) - 6, "A") + txt(R.x(P.xb) + 8, R.y(P.yb) - 6, "B");
        if (o.mode) {
          h += trait(R.x(0), R.y(0), R.x(P.xc), R.y(P.yc), OR, 3); var val = o.mode === "colineaire" ? ux * P.yc - P.xc * uy : ux * P.xc + uy * P.yc;
          f.r.innerHTML = o.mode === "colineaire" ? "xy' − x'y = <b>" + val + "</b> : " + (val === 0 ? "<b>colinéaires</b>" : "non colinéaires") : "xx' + yy' = <b>" + val + "</b> : " + (val === 0 ? "<b>orthogonaux</b>" : "non orthogonaux");
        } else f.r.innerHTML = "Vecteur AB (<b>" + ux + " ; " + uy + "</b>) · AB = <b>" + nb(Math.sqrt(ux * ux + uy * uy)) + "</b> · Milieu (<b>" + nb((P.xa + P.xb) / 2) + " ; " + nb((P.ya + P.yb) / 2) + "</b>)";
        s.innerHTML = h;
      } dess();
    },
    inscrit: function (b) {
      var f = cadre(b), ar = 80, m = 240, s = plan(f.z, 300, 280);
      curseur(f.c, "Angle au centre (°)", 20, 170, 5, ar, function (v) { ar = v; dess(); }); curseur(f.c, "Position du sommet M", 150, 340, 5, m, function (v) { m = v; dess(); });
      function pt(d) { var r = (d - 90) * Math.PI / 180; return [150 + 110 * Math.cos(r), 140 + 110 * Math.sin(r)]; }
      function dess() { var A = pt(-ar / 2), B = pt(ar / 2), M = pt(m); s.innerHTML = '<circle cx="150" cy="140" r="110" fill="none" stroke="' + NU + '" stroke-width="2"/>' + trait(150, 140, A[0], A[1], BL, 2) + trait(150, 140, B[0], B[1], BL, 2) + trait(M[0], M[1], A[0], A[1], OR, 2) + trait(M[0], M[1], B[0], B[1], OR, 2) + point(M[0], M[1]) + txt(M[0] + 8, M[1] + 14, "M", OR) + txt(A[0] - 14, A[1] - 6, "A") + txt(B[0] + 6, B[1] - 6, "B") + point(150, 140, BL); f.r.innerHTML = "Angle au centre : <b>" + ar + "°</b> · angle inscrit en M : <b>" + nb(ar / 2) + "°</b>, où que soit M sur le grand arc."; } dess();
    },
    polygone: function (b, o) {
      var f = cadre(b), n = o.n || 6, R = o.r || 4, s = plan(f.z, 260, 260);
      curseur(f.c, "Nombre de côtés", 3, 12, 1, n, function (v) { n = v; dess(); }); curseur(f.c, "Rayon (cm)", 1, 30, 1, R, function (v) { R = v; dess(); });
      function dess() { var p = []; for (var i = 0; i < n; i++) { var a = 2 * Math.PI * i / n - Math.PI / 2; p.push((130 + 105 * Math.cos(a)) + "," + (130 + 105 * Math.sin(a))); } s.innerHTML = '<circle cx="130" cy="130" r="105" fill="none" stroke="' + GR + '" stroke-width="1.5"/><polygon points="' + p.join(" ") + '" fill="' + CL + '" stroke="' + NU + '" stroke-width="2"/>'; var t = Math.PI / n, c = 2 * R * Math.sin(t), ap = R * Math.cos(t); f.r.innerHTML = "Angle au centre : <b>" + nb(360 / n) + "°</b> · côté ≈ <b>" + nb(c) + "</b> · apothème ≈ <b>" + nb(ap) + "</b> · aire ≈ <b>" + nb(n * c * ap / 2) + "</b>."; } dess();
    },
    stats: function (b, o) {
      var f = cadre(b), cl = o.classes, ef = o.eff.slice(), s = plan(f.z, 420, 200), L = o.amplitude;
      ef.forEach(function (e, i) { curseur(f.c, "[" + cl[i] + " ; " + (cl[i] + L) + "[", 0, 40, 1, e, function (v) { ef[i] = v; dess(); }); });
      function dess() { var M = Math.max.apply(null, ef.concat(1)), N = ef.reduce(function (a, c) { return a + c; }, 0), lg = 340 / ef.length, h = "", im = ef.indexOf(M), so = 0; ef.forEach(function (e, i) { var H = e / M * 150; so += e * (cl[i] + L / 2); h += '<rect x="' + (40 + i * lg) + '" y="' + (175 - H) + '" width="' + lg + '" height="' + H + '" fill="' + (i === im ? "#FFC93C" : CL) + '" stroke="' + BL + '" stroke-width="1.5"/>' + txt(40 + i * lg, 195, cl[i], NU, "middle"); }); s.innerHTML = h + txt(40 + ef.length * lg, 195, cl[ef.length - 1] + L, NU, "middle"); f.r.innerHTML = N ? "Effectif total : <b>" + N + "</b> · classe modale : <b>[" + cl[im] + " ; " + (cl[im] + L) + "[</b> · fréquence : <b>" + nb(ef[im] / N * 100, 1) + " %</b> · moyenne ≈ <b>" + nb(so / N) + "</b>" : "Aucune valeur."; } dess();
    },
    homothetie: function (b) {
      var f = cadre(b), k = 2, s = plan(f.z, 420, 280);
      curseur(f.c, "Rapport k", -2, 3, 0.25, k, function (v) { k = v; dess(); });
      function dess() { var O = [210, 140], P = [[30, -30], [70, -20], [40, 20]], h = point(O[0], O[1], NU) + txt(O[0] - 16, O[1] + 4, "O"); h += '<polygon points="' + P.map(function (p) { return (O[0] + p[0]) + "," + (O[1] + p[1]); }).join(" ") + '" fill="' + CL + '" stroke="' + BL + '" stroke-width="2"/><polygon points="' + P.map(function (p) { return (O[0] + k * p[0]) + "," + (O[1] + k * p[1]); }).join(" ") + '" fill="#FFE9A8" fill-opacity=".7" stroke="' + OR + '" stroke-width="2"/>'; s.innerHTML = h; var a = Math.abs(k); f.r.innerHTML = (a > 1 ? "<b>Agrandissement</b>" : a < 1 && a > 0 ? "<b>Réduction</b>" : k === 0 ? "Figure réduite au point O" : "<b>Même taille</b>") + " · longueurs × <b>" + nb(a) + "</b> · aires × <b>" + nb(k * k) + "</b>" + (k < 0 ? " · figure de l'autre côté de O" : ""); } dess();
    },
    inequation: function (b) {
      var f = cadre(b), a = 2, c = -6, s = plan(f.z, 460, 70);
      curseur(f.c, "a", -5, 5, 1, a, function (v) { a = v; dess(); }); curseur(f.c, "b", -10, 10, 1, c, function (v) { c = v; dess(); });
      function dess() { var X = function (x) { return 230 + x * 20; }; if (a === 0) { s.innerHTML = ""; f.r.innerHTML = c > 0 ? "0x + " + c + " &gt; 0 est toujours vraie : S = ℝ." : "Aucune solution : S = ∅."; return; } var z = -c / a, h = trait(10, 35, 450, 35, GR, 2), d = Math.max(0, Math.min(460, X(z))); h += a > 0 ? trait(d, 35, 450, 35, BL, 6) : trait(10, 35, d, 35, BL, 6); h += txt(d, 60, nb(z), OR, "middle"); s.innerHTML = h; f.r.innerHTML = nb(a) + "x " + (c < 0 ? "− " + nb(-c) : "+ " + nb(c)) + " &gt; 0 ⇒ x " + (a > 0 ? "&gt;" : "&lt;") + " " + nb(z) + (a < 0 ? " <b>(sens changé : a est négatif)</b>" : "") + " · S = <b>" + (a > 0 ? "]" + nb(z) + " ; +∞[" : "]−∞ ; " + nb(z) + "[") + "</b>"; } dess();
    },
    droites: function (b, o) {
      var f = cadre(b), a = o.a, c = o.b, a2 = o.a2, c2 = o.b2, deux = o.a2 != null, s = plan(f.z, 440, 300), xM = o.xmax || 8, yM = o.ymax || 10, xm = o.xmin == null ? -xM : o.xmin, ym = o.ymin == null ? -yM : o.ymin;
      var pa = o.pasA || (Math.abs(a) > 20 ? 5 : 0.5), pb = o.pasB || (Math.abs(c) > 100 ? 100 : 1);
      curseur(f.c, o.la || "a", o.minA == null ? -5 : o.minA, o.maxA == null ? 5 : o.maxA, pa, a, function (v) { a = v; dess(); });
      curseur(f.c, o.lb || "b", o.minB == null ? -10 : o.minB, o.maxB == null ? 10 : o.maxB, pb, c, function (v) { c = v; dess(); });
      function dess() {
        var R = repere(s, 440, 300, xm, xM, ym, yM), h = R.base;
        function ld(p, q, col) { return trait(R.x(xm), R.y(p * xm + q), R.x(xM), R.y(p * xM + q), col, 3); }
        h += ld(a, c, BL); if (deux) h += ld(a2, c2, OR);
        var t = "y = " + nb(a) + "x " + (c < 0 ? "− " + nb(-c) : "+ " + nb(c));
        if (deux) {
          if (a === a2) t += c === c2 ? " · droites <b>confondues</b>" : " · droites <b>parallèles</b>, pas de point commun";
          else { var x = (c2 - c) / (a - a2), y = a * x + c; h += point(R.x(x), R.y(y)); t += " · intersection : <b>x = " + nb(x) + "</b>, <b>y = " + nb(y) + "</b>" + (o.conclu ? ". " + o.conclu : ""); }
        } else t += " · " + (a > 0 ? "<b>croissante</b>" : a < 0 ? "<b>décroissante</b>" : "<b>constante</b>") + " · coupe l'axe des ordonnées en <b>" + nb(c) + "</b>";
        s.innerHTML = h + txt(R.x(xM) - 8, R.y(Math.max(ym, 0)) - 8, "x") + txt(R.x(Math.max(xm, 0)) + 8, R.y(yM) + 12, "y"); f.r.innerHTML = t;
      } dess();
    },
    paliers: function (b, o) {
      var f = cadre(b), x = o.x || 15, s = plan(f.z, 440, 240);
      curseur(f.c, o.lib || "Consommation (m³)", 0, o.max || 30, 1, x, function (v) { x = v; dess(); });
      function P(v) { return v <= o.seuil ? o.p1 * v : o.p1 * o.seuil + o.p2 * (v - o.seuil); }
      function dess() { var M = o.max || 30, yM = P(M), X = function (v) { return 40 + v / M * 380; }, Y = function (v) { return 210 - v / yM * 190; }; s.innerHTML = trait(40, 210, 430, 210, NU, 1.5) + trait(40, 210, 40, 15, NU, 1.5) + trait(X(0), Y(0), X(o.seuil), Y(P(o.seuil)), BL, 3) + trait(X(o.seuil), Y(P(o.seuil)), X(M), Y(P(M)), OR, 3) + point(X(x), Y(P(x))) + txt(X(o.seuil), 228, o.seuil, NU, "middle"); f.r.innerHTML = "Pour " + x + " m³ : <b>" + P(x).toLocaleString("fr-FR") + " F</b>."; } dess();
    },
    atome: function (b, o) {
      var ELS = ["H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca"], f = cadre(b), z = o.z || 11, q = o.q || 0, s = plan(f.z, 300, 240);
      curseur(f.c, "Numéro atomique Z", 1, 20, 1, z, function (v) { z = v; dess(); }); curseur(f.c, "Charge de l'ion", -3, 3, 1, q, function (v) { q = v; dess(); });
      function dess() {
        var e = z - q, cap = [2, 8, 8, 8], h = '<circle cx="150" cy="120" r="15" fill="' + OR + '"/>' + txt(150, 125, z + "+", "#fff", "middle"), reste = e, couches = [];
        for (var i = 0; i < 4 && reste > 0; i++) { var n = Math.min(cap[i], reste); couches.push(n); reste -= n; var R = 36 + i * 26; h += '<circle cx="150" cy="120" r="' + R + '" fill="none" stroke="' + GR + '" stroke-width="1.2"/>'; for (var j = 0; j < n; j++) { var a = 2 * Math.PI * j / n; h += '<circle cx="' + (150 + R * Math.cos(a)) + '" cy="' + (120 + R * Math.sin(a)) + '" r="4.5" fill="' + BL + '"/>'; } }
        s.innerHTML = h; var c = q === 0 ? "" : (Math.abs(q) > 1 ? Math.abs(q) : "") + (q > 0 ? "+" : "−");
        f.r.innerHTML = "<b>" + ELS[z - 1] + "<sup>" + c + "</sup></b> : " + z + " protons, " + e + " électrons · couches : <b>" + couches.join(", ") + "</b>" + (q === 0 ? " · atome neutre · ligne " + couches.length + ", colonne " + (couches[couches.length - 1]) : q > 0 ? " · cation (a perdu " + q + " e⁻)" : " · anion (a gagné " + (-q) + " e⁻)");
      } dess();
    },
    calcul: function (b, o) {
      var FORM = {
        mole: { v: [["m", "Masse m (g)", 1, 200, 0.1, 21.6], ["M", "Masse molaire M (g/mol)", 1, 200, 1, 46]], r: function (x) { return "n = m / M = <b>" + nb(x.m / x.M, 3) + " mol</b>, soit environ <b>" + nb(x.m / x.M * 6.02, 2) + " × 10²³</b> entités."; } },
        conc: { v: [["n", "Quantité de soluté (mol)", 0.05, 2, 0.05, 0.5], ["V", "Volume de solution (L)", 0.1, 5, 0.1, 2]], r: function (x) { return "C = n / V = <b>" + nb(x.n / x.V, 3) + " mol/L</b>."; } },
        electrolyse: { v: [["t", "Durée (min)", 1, 60, 1, 10], ["d", "Dihydrogène par minute (cm³)", 1, 10, 1, 2]], r: function (x) { return "Dihydrogène : <b>" + nb(x.t * x.d) + " cm³</b> · dioxygène : <b>" + nb(x.t * x.d / 2) + " cm³</b>, deux fois moins."; } },
        levier: { v: [["P", "Charge (N)", 100, 2000, 50, 900], ["c", "Bras de la charge (m)", 0.1, 2, 0.1, 0.5], ["m", "Bras de l'effort (m)", 0.5, 4, 0.1, 1.5]], r: function (x) { return "Effort nécessaire : F = P × d₁ / d₂ = <b>" + nb(x.P * x.c / x.m) + " N</b>."; } },
        incline: { v: [["P", "Poids (N)", 100, 2000, 50, 800], ["h", "Hauteur (m)", 0.2, 3, 0.1, 1], ["L", "Longueur de la rampe (m)", 1, 10, 0.5, 4]], r: function (x) { return "Effort sans frottement : F = P × h / L = <b>" + nb(x.P * x.h / x.L) + " N</b>, au lieu de " + nb(x.P) + " N en soulevant."; } },
        energie: { v: [["P", "Puissance (W)", 5, 2500, 5, 1000], ["h", "Durée (h)", 0.5, 24, 0.5, 2], ["t", "Prix du kWh (F, exemple)", 50, 150, 5, 80]], r: function (x) { var e = x.P * x.h / 1000; return "E = P × t = <b>" + nb(e, 3) + " kWh</b>, soit <b>" + nb(e * 3.6, 2) + " × 10⁶ J</b> · coût : <b>" + nb(e * x.t, 0) + " F</b>."; } },
        resistor: { v: [["R", "Résistance (Ω)", 5, 200, 1, 44], ["U", "Tension (V)", 6, 230, 1, 220]], r: function (x) { var I = x.U / x.R; return "I = U / R = <b>" + nb(I) + " A</b> · P = U × I = <b>" + nb(x.U * I, 0) + " W</b>."; } },
        gravit: { v: [["m", "Masse du satellite (kg)", 100, 5000, 100, 1000], ["h", "Altitude (km)", 200, 40000, 100, 400]], r: function (x) { var d = (6371 + x.h) * 1e3; return "F = G M m / d² = <b>" + nb(6.67e-11 * 5.97e24 * x.m / (d * d), 0) + " N</b>."; } },
        champg: { v: [["h", "Altitude (km)", 0, 40000, 100, 400]], r: function (x) { var q = 6371 / (6371 + x.h); return "g = g₀ (R/(R + h))² = <b>" + nb(9.8 * q * q, 2) + " m/s²</b>."; } },
        coulomb: { v: [["a", "q₁ (µC)", 0.1, 10, 0.1, 1], ["c", "q₂ (µC)", 0.1, 10, 0.1, 1], ["d", "Distance (cm)", 1, 50, 1, 1]], r: function (x) { var d = x.d / 100; return "F = k |q₁q₂| / d² = <b>" + nb(9e9 * x.a * x.c * 1e-12 / (d * d), 2) + " N</b>."; } },
        conde: { v: [["U", "Tension (V)", 10, 2000, 10, 100], ["d", "Distance entre plaques (mm)", 1, 50, 1, 10]], r: function (x) { return "E = U / d = <b>" + nb(x.U / (x.d / 1000), 0) + " V/m</b>."; } },
        filb: { v: [["I", "Intensité (A)", 1, 50, 1, 10], ["d", "Distance au fil (cm)", 1, 50, 1, 2]], r: function (x) { return "B = 2 × 10⁻⁷ I / d = <b>" + nb(2e-7 * x.I / (x.d / 100) * 1e6, 1) + " µT</b>."; } },
        rayon: { v: [["U", "Tension accélératrice (V)", 100, 5000, 100, 1000], ["B", "Champ B (mT)", 1, 500, 1, 100]], r: function (x) { var q = 1.6e-19, m = 1.31e-25, v = Math.sqrt(2 * q * x.U / m); return "v = √(2|q|U/m) = <b>" + nb(v, 0) + " m/s</b> · R = mv / (|q|B) = <b>" + nb(m * v / (q * x.B * 1e-3), 3) + " m</b> (ion de masse 1,31 × 10⁻²⁵ kg)."; } },
        satellite: { v: [["h", "Altitude (km)", 200, 40000, 100, 35786]], r: function (x) { var r = (6371 + x.h) * 1e3, v = 6371e3 * Math.sqrt(9.8 / r), T = 2 * Math.PI * r / v; return "v = R√(g₀/(R + h)) = <b>" + nb(v, 0) + " m/s</b> · T = <b>" + nb(T / 3600, 2) + " h</b>" + (Math.abs(x.h - 35786) < 100 ? " : orbite géostationnaire." : "."); } },
        photo: { v: [["l", "Longueur d'onde (nm)", 200, 800, 5, 633], ["w", "Travail d'extraction (eV)", 1, 6, 0.1, 1.8]], r: function (x) { var E = 1240 / x.l, c = E - x.w; return "E = hc/λ = <b>" + nb(E, 3) + " eV</b> · Ec max = <b>" + nb(Math.max(c, 0), 3) + " eV</b>" + (c <= 0 ? " : pas d'émission." : "."); } },
        young: { v: [["l", "λ (nm)", 400, 800, 10, 600], ["D", "D (m)", 0.5, 3, 0.1, 1.5], ["a", "a (mm)", 0.1, 2, 0.1, 0.2]], r: function (x) { return "i = λD / a = <b>" + nb(x.l * 1e-9 * x.D / (x.a * 1e-3) * 1e3, 3) + " mm</b>."; } },
        hydrogene: { v: [["p", "Niveau de départ p", 2, 7, 1, 3], ["n", "Niveau d'arrivée n", 1, 6, 1, 2]], r: function (x) { if (x.p <= x.n) return "Pour une émission, il faut p > n."; var E = 13.6 * (1 / (x.n * x.n) - 1 / (x.p * x.p)); return "ΔE = <b>" + nb(E, 3) + " eV</b> · λ = <b>" + nb(1240 / E, 1) + " nm</b>."; } },
        incert: { v: [["x", "Mesure x", 1, 100, 1, 20], ["d", "Incertitude Δx", 0.1, 5, 0.1, 0.5]], r: function (x) { return "x = " + nb(x.x) + " ± " + nb(x.d) + " · incertitude relative : <b>" + nb(x.d / x.x * 100, 2) + " %</b>."; } },
        fort: { v: [["c", "Concentration (mol/L)", 0.0001, 0.5, 0.0001, 0.01]], r: function (x) { return "Acide fort : pH = −log C = <b>" + nb(-Math.log10(x.c), 2) + "</b> · base forte : pH = 14 + log C = <b>" + nb(14 + Math.log10(x.c), 2) + "</b> (à 25 °C)."; } },
        pka: { v: [["p", "pKa", 2, 11, 0.1, 4.8], ["b", "[base]", 0.01, 1, 0.01, 0.1], ["a", "[acide]", 0.01, 1, 0.01, 0.1]], r: function (x) { return "pH = pKa + log([base]/[acide]) = <b>" + nb(x.p + Math.log10(x.b / x.a), 2) + "</b>."; } },
        ester: { v: [["a", "Acide (mol)", 0.1, 2, 0.1, 0.6], ["l", "Alcool (mol)", 0.1, 2, 0.1, 0.6], ["r", "Rendement (%)", 5, 100, 1, 67]], r: function (x) { return "Ester obtenu : <b>" + nb(Math.min(x.a, x.l) * x.r / 100, 3) + " mol</b>."; } },
        doppler: { v: [["f", "Fréquence émise (Hz)", 100, 2000, 10, 700], ["v", "Vitesse de la source (m/s)", -60, 60, 2, 30]], r: function (x) { return "f' = f × c / (c − v) = <b>" + nb(x.f * 340 / (340 - x.v), 1) + " Hz</b> (c = 340 m/s, v > 0 si la source se rapproche)."; } },
        liaison: { v: [["z", "Protons Z", 1, 92, 1, 2], ["n", "Neutrons N", 0, 146, 1, 2], ["m", "Masse du noyau (u)", 1, 240, 0.0001, 4.0015]], r: function (x) { var d = x.z * 1.00728 + x.n * 1.00866 - x.m, A = x.z + x.n; return "Δm = <b>" + nb(d, 4) + " u</b> · El = <b>" + nb(d * 931.5, 2) + " MeV</b> · El/A = <b>" + nb(d * 931.5 / A, 2) + " MeV/nucléon</b>."; } },
        transfo: { v: [["U", "Tension primaire (V)", 110, 240, 10, 220], ["a", "Spires au primaire", 500, 4000, 100, 2200], ["c", "Spires au secondaire", 20, 1000, 10, 120]], r: function (x) { return "U₂ = U₁ × N₂ / N₁ = <b>" + nb(x.U * x.c / x.a) + " V</b>."; } }
      }, F = FORM[o.f], f = cadre(b), x = {};
      F.v.forEach(function (v) { var k = v[0], d = o.vals && o.vals[k] != null ? o.vals[k] : v[5]; x[k] = d; curseur(f.c, v[1], v[2], v[3], v[4], d, function (n) { x[k] = n; f.r.innerHTML = F.r(x); }); });
      f.r.innerHTML = F.r(x);
    },
    poulies: function (b, o) {
      var f = cadre(b), eng = o.mode === "engrenage", d1 = o.d1, d2 = o.d2, n1 = o.n1, s = plan(f.z, 440, 210), red = W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches;
      curseur(f.c, eng ? "Dents Z₁ (moteur)" : "Diamètre moteur (cm)", 8, 60, 1, d1, function (v) { d1 = v; dess(); });
      curseur(f.c, eng ? "Dents Z₂ (récepteur)" : "Diamètre récepteur (cm)", 8, 60, 1, d2, function (v) { d2 = v; dess(); });
      curseur(f.c, "Vitesse du moteur (tr/min)", 100, 3000, 50, n1, function (v) { n1 = v; dess(); });
      function roue(cx, r, dur, sens) { return '<circle cx="' + cx + '" cy="105" r="' + r + '" fill="' + CL + '" stroke="' + NU + '" stroke-width="2"/><g>' + trait(cx - r, 105, cx + r, 105, BL, 3) + trait(cx, 105 - r, cx, 105 + r, BL, 3) + (red ? "" : '<animateTransform attributeName="transform" type="rotate" from="0 ' + cx + ' 105" to="' + (sens * 360) + " " + cx + ' 105" dur="' + dur + 's" repeatCount="indefinite"/>') + "</g>"; }
      function dess() {
        var n2 = n1 * d1 / d2, K = 75 / Math.max(d1, d2), r1 = d1 * K, r2 = d2 * K, c1 = 110, c2 = eng ? c1 + r1 + r2 : 330, h = "", du = function (n) { return Math.max(0.25, Math.min(6, 400 / n)).toFixed(2); };
        if (!eng) h += trait(c1, 105 - r1, c2, 105 - r2, GR, 3) + trait(c1, 105 + r1, c2, 105 + r2, GR, 3);
        h += roue(c1, r1, du(n1), 1) + roue(c2, r2, du(n2), eng ? -1 : 1); s.innerHTML = h;
        f.r.innerHTML = "Vitesse du récepteur : <b>" + nb(n2, 0) + " tr/min</b> · rapport : <b>" + nb(d1 / d2) + "</b> · sens " + (eng ? "<b>inversé</b>" : "<b>conservé</b>") + (n2 > n1 ? " · la machine accélère" : n2 < n1 ? " · la machine ralentit" : "");
      } dess();
    },
    sinus: function (b, o) {
      var f = cadre(b), U = o.u || 311, fq = o.f || 50, s = plan(f.z, 440, 200);
      curseur(f.c, "Tension maximale (V)", 10, 400, 1, U, function (v) { U = v; dess(); }); curseur(f.c, "Fréquence (Hz)", 10, 100, 5, fq, function (v) { fq = v; dess(); });
      function dess() { var d = "", A = U / 400 * 80, cycles = fq * 0.04; for (var x = 0; x <= 400; x += 2) d += (x ? " L" : "M") + (20 + x) + " " + (100 - A * Math.sin(2 * Math.PI * cycles * x / 400)).toFixed(1); s.innerHTML = trait(20, 100, 420, 100, GR, 1.5) + trait(20, 15, 20, 185, GR, 1.5) + '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>' + txt(415, 118, "t", NU, "end"); f.r.innerHTML = "T = 1 / f = <b>" + nb(1 / fq, 3) + " s</b> · U efficace = Umax / √2 = <b>" + nb(U / Math.SQRT2) + " V</b>"; } dess();
    },
    ph: function (b) {
      var P = [["Citron", 2], ["Vinaigre", 3], ["Eau pure", 7], ["Savon", 10], ["Eau de Javel", 12]], f = cadre(b), v = 7, s = plan(f.z, 460, 70);
      var i = curseur(f.c, "pH", 0, 14, 0.5, v, function (x) { v = x; dess(); });
      P.forEach(function (p) { var c = el("button", "btn-l", p[0]); c.type = "button"; c.onclick = function () { v = p[1]; i.value = v; dess(); }; f.c.appendChild(c); });
      function dess() { var h = "", X = function (a) { return 20 + a / 14 * 420; }; for (var a = 0; a < 14; a++) h += '<rect x="' + X(a) + '" y="16" width="30" height="20" fill="hsl(' + (a / 14 * 250) + ',70%,62%)"/>'; h += point(X(v), 26, NU) + txt(X(v), 58, nb(v), NU, "middle"); s.innerHTML = h; f.r.innerHTML = "pH " + nb(v) + " : solution <b>" + (v < 7 ? "acide" : v > 7 ? "basique" : "neutre") + "</b>."; } dess();
    },
    moteur: function (b, o) {
      var Tp = [["Admission", 130, "Le piston descend, la soupape d'admission est ouverte : " + (o.diesel ? "de l'air seul entre." : "le mélange air-essence entre.")], ["Compression", 40, "Le piston remonte, les deux soupapes sont fermées : le contenu du cylindre est comprimé."], ["Combustion et détente", 130, o.diesel ? "Le gazole est injecté dans l'air très chaud : il s'enflamme seul et repousse le piston. C'est le temps moteur." : "La bougie produit une étincelle : le mélange brûle et repousse le piston. C'est le temps moteur."], ["Échappement", 40, "Le piston remonte, la soupape d'échappement est ouverte : les gaz brûlés sortent."]], f = cadre(b), k = 0, s = plan(f.z, 240, 230);
      var bt = el("button", "btn-l", "Temps suivant"); bt.type = "button"; f.c.appendChild(bt); bt.onclick = function () { k = (k + 1) % 4; dess(); };
      function dess() { var t = Tp[k], y = t[1], br = k === 2; s.innerHTML = '<rect x="70" y="20" width="100" height="150" fill="' + (br ? "#FFE9A8" : "#F4F8FF") + '" stroke="' + NU + '" stroke-width="3"/><rect x="72" y="' + y + '" width="96" height="30" fill="' + GR + '"/>' + trait(120, y + 30, 120, 215, NU, 6) + trait(85, 12, 85, 20, k === 0 ? VE : NU, 5) + trait(155, 12, 155, 20, k === 3 ? OR : NU, 5); f.r.innerHTML = "<b>" + (k + 1) + ". " + t[0] + "</b> : " + t[2]; } dess();
    },
    circuit: function (b, o) {
      var f = cadre(b), va = o.mode === "vaetvient", s1 = false, s2 = false, s = plan(f.z, 420, 120);
      function bouton(l, cb) { var c = el("button", "btn-l", l); c.type = "button"; c.onclick = cb; f.c.appendChild(c); }
      bouton(va ? "Interrupteur du bas" : "Interrupteur", function () { s1 = !s1; dess(); }); if (va) bouton("Interrupteur du haut", function () { s2 = !s2; dess(); });
      function dess() { var on = va ? s1 !== s2 : s1, h = trait(20, 60, 120, 60, OR, 3) + trait(120, 60, 165, s1 ? 60 : 32, NU, 4); if (va) h += trait(205, 60, 250, s2 ? 60 : 32, NU, 4) + trait(165, 60, 205, 60, on ? OR : GR, 3) + trait(250, 60, 310, 60, on ? OR : GR, 3); else h += trait(165, 60, 310, 60, on ? OR : GR, 3); h += '<circle cx="340" cy="60" r="28" fill="' + (on ? "#FFC93C" : "#EEF1F6") + '" stroke="' + NU + '" stroke-width="2"/>' + trait(368, 60, 410, 60, BL, 3) + txt(22, 50, "Phase", OR) + txt(412, 50, "Neutre", BL, "end"); s.innerHTML = h; f.r.innerHTML = "La lampe est <b>" + (on ? "allumée" : "éteinte") + "</b>." + (va ? " Chaque interrupteur inverse l'état de la lampe." : ""); } dess();
    },
    equilibre: function (b, o) {
      var f = cadre(b), T0 = o.reactifs.concat(o.produits), co = T0.map(function () { return 1; }), R = o.reactifs.length;
      T0.forEach(function (c, i) { curseur(f.c, "Coefficient de " + c.f, 1, 8, 1, 1, function (v) { co[i] = v; dess(); }); });
      function dess() { var g = {}, d = {}; T0.forEach(function (c, i) { var t = i < R ? g : d; Object.keys(c.at).forEach(function (a) { t[a] = (t[a] || 0) + co[i] * c.at[a]; }); }); var ok = Object.keys(g).every(function (a) { return g[a] === d[a]; }); function ec(l, dep) { return l.map(function (c, i) { var n = co[dep + i]; return (n > 1 ? n + " " : "") + c.f; }).join(" + "); } f.z.innerHTML = '<div class="labo-en"><span class="oui">' + ec(o.reactifs, 0) + " → " + ec(o.produits, R) + "</span></div>"; f.r.innerHTML = Object.keys(g).map(function (a) { return a + " : " + g[a] + " à gauche, " + (d[a] || 0) + " à droite"; }).join(" · ") + " — " + (ok ? '<b style="color:' + VE + '">équation équilibrée</b>' : '<b style="color:' + OR + '">pas encore équilibrée</b>'); } dess();
    },
    distillation: function (b) {
      var C = [["Gaz (butane, propane)", 0, 30], ["Essence", 30, 180], ["Kérosène", 180, 250], ["Gazole", 250, 350], ["Résidus (fioul lourd, bitume)", 350, 500]], f = cadre(b), t = 120, s = plan(f.z, 300, 240);
      curseur(f.c, "Température (°C)", 0, 450, 5, t, function (v) { t = v; dess(); });
      function dess() { var a = 0, h = ""; C.forEach(function (c, i) { var y = 15 + i * 42, on = t >= c[1] && t < c[2]; if (on) a = i; h += '<rect x="30" y="' + y + '" width="240" height="38" fill="' + (on ? "#FFC93C" : CL) + '" stroke="' + NU + '"/>' + txt(150, y + 24, c[0], NU, "middle"); }); s.innerHTML = h; f.r.innerHTML = "À " + t + " °C, on recueille surtout : <b>" + C[a][0] + "</b> (repères scolaires, à titre indicatif)."; } dess();
    },
    coupe: function (b) {
      var f = cadre(b), y = 60, c = false, s = plan(f.z, 420, 180);
      var bt = el("button", "btn-l", "Couper la pièce"); bt.type = "button"; f.c.appendChild(bt); bt.onclick = function () { c = !c; bt.textContent = c ? "Voir la pièce entière" : "Couper la pièce"; dess(); };
      function dess() { var def = '<defs><pattern id="hach" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="' + NU + '" stroke-width="1.2"/></pattern></defs>'; s.innerHTML = def + (c ? '<rect x="110" y="30" width="200" height="120" fill="url(#hach)" stroke="' + NU + '" stroke-width="3"/><rect x="185" y="30" width="50" height="120" fill="#fff" stroke="' + NU + '" stroke-width="2"/>' : '<rect x="110" y="30" width="200" height="120" fill="' + CL + '" stroke="' + NU + '" stroke-width="3"/>' + trait(185, 30, 185, 150, GR, 1.5, true) + trait(235, 30, 235, 150, GR, 1.5, true)); f.r.innerHTML = c ? "Les parties pleines coupées sont <b>hachurées</b>. Le trou, vide, reste blanc." : "Vue extérieure : le trou intérieur n'apparaît qu'en <b>traits interrompus</b>."; } dess();
    },
    /* choix (18/11/2026) : exercice à choix pour les leçons à verrou (données seules, sans code, transportables en JSON).
       o.items = [[phrase avec ___, [bonne, leurre, leurre…], explication]], o.suivant, o.lib */
    choix: function (b, o) {
      var f = cadre(b), i = 0, ok = 0, C = o.items || [], lib = o.lib || "Question";
      function poser() {
        var c = C[i], cs = c[1].slice().sort();
        f.z.innerHTML = "<p class='labo-r' style='font-size:16px'>" + (i + 1) + ". " + c[0].replace("___", "<b style='border-bottom:2px dashed #1E499B;padding:0 14px'>?</b>") + "</p>";
        f.c.innerHTML = ""; f.r.innerHTML = lib + " " + (i + 1) + " / " + C.length + " · score : <b>" + ok + "</b>";
        cs.forEach(function (x) {
          var bt = el("button", "btn-l", x); bt.type = "button";
          bt.onclick = function () {
            var bon = x === c[1][0]; if (bon) ok++;
            f.z.innerHTML = "<p class='labo-r' style='font-size:16px'>" + (i + 1) + ". " + c[0].replace("___", "<b style='color:" + (bon ? "#17784D" : "#C62828") + "'>" + c[1][0] + "</b>") + "</p><p class='an-note'>" + (bon ? "✔ " : "✘ ") + c[2] + "</p>";
            f.c.querySelectorAll("button").forEach(function (y) { y.disabled = true; });
            var nx = el("button", "btn-l", i + 1 < C.length ? (o.suivant || "Suivant") : "↺ Recommencer"); nx.type = "button";
            nx.onclick = function () { i = (i + 1) % C.length; if (!i) ok = 0; poser(); };
            f.c.appendChild(nx); f.r.innerHTML = lib + " " + (i + 1) + " / " + C.length + " · score : <b>" + ok + "</b>";
          };
          f.c.appendChild(bt);
        });
      }
      if (C.length) poser(); else f.r.textContent = "Aucune question.";
    },
    trier: function (b, o) {
      var f = cadre(b); o.items.forEach(function (x) { var c = el("button", "btn-l", x[0]); c.type = "button"; c.onclick = function () { f.r.innerHTML = "<b>" + x[0] + "</b> : " + x[1]; }; f.c.appendChild(c); });
      f.r.textContent = o.invite || "Choisis un élément.";
    },
    courant: function (b) {
      var S = [[0, "à peine perceptible"], [1, "picotements"], [10, "contraction des muscles : on ne peut plus lâcher"], [30, "paralysie respiratoire possible"], [75, "fibrillation cardiaque, risque mortel"]], f = cadre(b), v = 5;
      curseur(f.c, "Intensité traversant le corps (mA)", 0, 150, 1, v, function (x) { v = x; dess(); });
      function dess() { var t = S[0][1]; S.forEach(function (s) { if (v >= s[0]) t = s[1]; }); f.r.innerHTML = v + " mA : <b>" + t + "</b> (repères indicatifs)." + (v >= 30 ? ' Un disjoncteur différentiel de 30 mA coupe le circuit.' : ""); } dess();
    },
    etapes: function (b, o) {
      var f = cadre(b), k = 0, n = o.items.length, s = plan(f.z, 440, 58), bt = el("button", "btn-l", "Étape suivante"), av = el("button", "btn-l", "Étape précédente"); bt.type = av.type = "button"; f.c.appendChild(av); f.c.appendChild(bt);
      bt.onclick = function () { k = Math.min(n - 1, k + 1); dess(); }; av.onclick = function () { k = Math.max(0, k - 1); dess(); };
      function dess() { var h = trait(30, 28, 410, 28, GR, 2), X = function (i) { return n > 1 ? 30 + i * 380 / (n - 1) : 220; }; for (var i = 0; i < n; i++) h += '<circle cx="' + X(i) + '" cy="28" r="' + (i === k ? 15 : 11) + '" fill="' + (i <= k ? BL : "#EEF1F6") + '"/>' + txt(X(i), 33, i + 1, i <= k ? "#fff" : NU, "middle"); s.innerHTML = h; f.r.innerHTML = "<b>" + o.items[k][0] + "</b> : " + o.items[k][1]; bt.disabled = k === n - 1; av.disabled = k === 0; } dess();
    },
    bacteries: function (b, o) {
      var f = cadre(b), t = 2, d = o.doublement || 20, s = plan(f.z, 440, 180);
      curseur(f.c, "Durée (h)", 0, 8, 0.5, t, function (v) { t = v; dess(); });
      function N(h) { return Math.pow(2, h * 60 / d); }
      function dess() { var h = "", M = Math.log10(N(8)); for (var i = 0; i <= 16; i++) { var x = i / 2, on = x <= t, H = Math.log10(N(x)) / M * 140 + 2; h += '<rect x="' + (26 + i * 24) + '" y="' + (160 - H) + '" width="19" height="' + H + '" fill="' + (on ? BL : "#EEF1F6") + '"/>'; } s.innerHTML = h + trait(20, 160, 430, 160, NU, 1.5) + txt(430, 176, "temps", NU, "end"); var v = N(t); f.r.innerHTML = "Une bactérie qui se divise toutes les " + d + " min donne, après " + nb(t) + " h : <b>" + (v < 1e9 ? Math.round(v).toLocaleString("fr-FR") : nb(v / Math.pow(10, Math.floor(Math.log10(v))), 2) + " × 10<sup>" + Math.floor(Math.log10(v)) + "</sup>") + "</b> bactéries (échelle du graphique compressée, conditions idéales)."; } dess();
    },
    abo: function (b) {
      var G = ["AA", "AO", "BB", "BO", "AB", "OO"], f = cadre(b), p = "AO", m = "BO";
      function liste(l, v, cb) { var w = el("label", "labo-c", "<span>" + l + "</span>"), s = el("select", "labo-sel"); G.forEach(function (g) { var o = el("option", null, g); o.value = g; s.appendChild(o); }); s.value = v; s.onchange = function () { cb(s.value); }; w.appendChild(s); f.c.appendChild(w); }
      liste("Génotype du père", p, function (v) { p = v; dess(); }); liste("Génotype de la mère", m, function (v) { m = v; dess(); });
      function gr(a, c) { var s = [a, c].sort().join(""); return s === "AB" ? "AB" : (a === "A" || c === "A") ? "A" : (a === "B" || c === "B") ? "B" : "O"; }
      function dess() { var R = {}; [p[0], p[1]].forEach(function (a) { [m[0], m[1]].forEach(function (c) { var g = gr(a, c); R[g] = (R[g] || 0) + 25; }); }); f.z.innerHTML = '<div class="labo-en">' + Object.keys(R).sort().map(function (g) { return '<span class="oui">Groupe ' + g + " : " + R[g] + " %</span>"; }).join("") + "</div>"; f.r.innerHTML = "Le groupe de l'enfant dépend de l'allèle reçu de chaque parent. A et B sont codominants, O est récessif."; } dess();
    },
    caryotype: function (b) {
      var f = cadre(b), m = "f", s = plan(f.z, 460, 190);
      [["f", "Fille"], ["g", "Garçon"], ["t", "Trisomie 21"]].forEach(function (x) { var c = el("button", "btn-l", x[1]); c.type = "button"; c.onclick = function () { m = x[0]; dess(); }; f.c.appendChild(c); });
      function dess() { var h = "", tot = 0; for (var i = 1; i <= 23; i++) { var n = (i === 21 && m === "t") ? 3 : 2, col = (i - 1) % 8, li = Math.floor((i - 1) / 8), x = 18 + col * 55, y = 10 + li * 60, H = 34 - i * 0.7; tot += n; for (var j = 0; j < n; j++) { var sex = i === 23, court = sex && m === "g" && j === 1; h += '<rect x="' + (x + j * 12) + '" y="' + (y + (court ? 12 : 0)) + '" width="8" height="' + (court ? 16 : H) + '" rx="4" fill="' + (sex ? OR : i === 21 && m === "t" ? VE : BL) + '"/>'; } h += txt(x + 8, y + 50, i === 23 ? (m === "g" ? "XY" : "XX") : i, NU, "start"); } s.innerHTML = h; f.r.innerHTML = "<b>" + tot + " chromosomes</b>" + (m === "t" ? " : un chromosome 21 supplémentaire." : m === "g" ? ", avec la paire sexuelle XY." : ", avec la paire sexuelle XX."); } dess();
    },
    coeur: function (b) {
      var f = cadre(b), n = 70, v = 70, s = plan(f.z, 240, 170), red = W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches;
      curseur(f.c, "Battements par minute", 40, 180, 5, n, function (x) { n = x; dess(); }); curseur(f.c, "Volume éjecté (mL)", 40, 120, 5, v, function (x) { v = x; dess(); });
      function dess() { var d = (60 / n).toFixed(2); s.innerHTML = '<path d="M120 150 C30 95 30 28 85 28 C105 28 116 40 120 52 C124 40 135 28 155 28 C210 28 210 95 120 150Z" fill="#C24E00">' + (red ? "" : '<animateTransform attributeName="transform" type="scale" values="1;1.05;1" dur="' + d + 's" repeatCount="indefinite" additive="sum"/>') + "</path>"; f.r.innerHTML = "Débit cardiaque : <b>" + nb(n * v / 1000, 1) + " L/min</b>." + (n > 100 ? " Rythme rapide, comme après un effort." : n < 60 ? " Rythme lent." : " Rythme habituel au repos."); } dess();
    },
    oeil: function (b) {
      var f = cadre(b), m = "n", c = false, s = plan(f.z, 440, 190);
      [["n", "Œil normal"], ["m", "Myope"], ["h", "Hypermétrope"]].forEach(function (x) { var d = el("button", "btn-l", x[1]); d.type = "button"; d.onclick = function () { m = x[0]; c = false; dess(); }; f.c.appendChild(d); });
      var co = el("button", "btn-l", "Avec ou sans verre correcteur"); co.type = "button"; co.onclick = function () { c = !c; dess(); }; f.c.appendChild(co);
      function dess() { var xf = (m === "n" || c) ? 370 : m === "m" ? 335 : 405, h = '<circle cx="310" cy="95" r="70" fill="#F4F8FF" stroke="' + NU + '" stroke-width="2.5"/><path d="M370 45 A70 70 0 0 1 370 145" fill="none" stroke="' + OR + '" stroke-width="5"/>' + '<ellipse cx="256" cy="95" rx="8" ry="30" fill="' + CL + '" stroke="' + BL + '" stroke-width="2"/>'; [-22, 0, 22].forEach(function (y) { h += trait(20, 95 + y, 256, 95 + y, BL, 2) + trait(256, 95 + y, xf, 95, BL, 2); }); if (c && m !== "n") h += '<rect x="196" y="55" width="7" height="80" fill="' + VE + '"/>'; h += txt(370, 182, "rétine", OR, "middle"); s.innerHTML = h; f.r.innerHTML = c && m !== "n" ? "Le verre " + (m === "m" ? "<b>divergent</b>" : "<b>convergent</b>") + " ramène l'image sur la rétine." : m === "n" ? "L'image se forme <b>sur la rétine</b> : la vision est nette." : m === "m" ? "L'image se forme <b>devant la rétine</b> : les objets éloignés sont flous." : "L'image se forme <b>derrière la rétine</b> : les objets proches sont flous."; } dess();
    },
    seisme: function (b) {
      var f = cadre(b), M = 5, s = plan(f.z, 440, 140);
      curseur(f.c, "Magnitude", 1, 9, 0.5, M, function (v) { M = v; dess(); });
      function dess() { var d = "", A = Math.min(55, Math.pow(1.72, M)); for (var x = 0; x <= 400; x += 2) { var e = Math.exp(-Math.pow((x - 200) / 90, 2)); d += (x ? " L" : "M") + (20 + x) + " " + (70 - A * e * Math.sin(x / 5)).toFixed(1); } s.innerHTML = '<path d="' + d + '" fill="none" stroke="' + OR + '" stroke-width="2"/>'; var E = Math.pow(10, 1.5 * (M - 5)); f.r.innerHTML = "Magnitude " + nb(M) + " : énergie " + (M >= 5 ? "<b>" + nb(E, E < 10 ? 1 : 0) + " fois</b> celle d'un séisme de magnitude 5" : "bien inférieure à celle d'un séisme de magnitude 5") + ". Chaque degré entier multiplie l'énergie libérée par environ 32."; } dess();
    },
    pente: function (b) {
      var f = cadre(b), p = 35, r = 60, v = 30, s = plan(f.z, 300, 170);
      curseur(f.c, "Pente (°)", 0, 60, 5, p, function (x) { p = x; dess(); }); curseur(f.c, "Pluie (%)", 0, 100, 5, r, function (x) { r = x; dess(); }); curseur(f.c, "Végétation (%)", 0, 100, 5, v, function (x) { v = x; dess(); });
      function dess() { var q = Math.max(0, Math.min(100, p * 1.2 + r * 0.5 - v * 0.5)), y = 150 - Math.tan(p * Math.PI / 180) * 110; s.innerHTML = '<path d="M20 150 L280 150 L280 ' + Math.max(10, y) + ' Z" fill="#CDB892"/><rect x="20" y="160" width="' + (q * 2.6) + '" height="9" fill="' + (q > 66 ? OR : q > 33 ? "#E5A100" : VE) + '"/>'; f.r.innerHTML = "Risque estimé : <b>" + (q > 66 ? "élevé" : q > 33 ? "moyen" : "faible") + "</b> (modèle scolaire simplifié, qui ne remplace pas une étude de terrain)."; } dess();
    },
    chaine: function (b, o) {
      var f = cadre(b), m = o.maillons, i0 = -1;
      m.forEach(function (x, i) { var c = el("button", "btn-l", "Retirer : " + x); c.type = "button"; c.onclick = function () { i0 = i; dess(); }; f.c.appendChild(c); });
      function dess() { f.z.innerHTML = '<div class="labo-en">' + m.map(function (x, i) { return '<span class="' + (i !== i0 ? "oui" : "") + '">' + x + "</span>"; }).join(" ") + "</div>"; if (i0 < 0) { f.r.textContent = "Retire un maillon pour voir les conséquences."; return; } var av = i0 > 0 ? m[i0 - 1] : null, ap = i0 < m.length - 1 ? m[i0 + 1] : null; f.r.innerHTML = "Sans <b>" + m[i0] + "</b> : " + (ap ? ap + " manque de nourriture et diminue" : "aucun maillon au-dessus n'en dépend directement") + (av ? " ; " + av + ", moins consommé, se multiplie d'abord" : "") + ". Tout l'écosystème est déséquilibré."; } dess();
    },
    epidemie: function (b, o) {
      var f = cadre(b), R = o.r || 2.5, p = 0, s = plan(f.z, 440, 180);
      curseur(f.c, "Personnes contaminées par chaque malade", 0.5, 5, 0.1, R, function (v) { R = v; dess(); }); curseur(f.c, "Personnes protégées (%)", 0, 95, 5, p, function (v) { p = v; dess(); });
      function dess() { var e = R * (1 - p / 100), L = [], x = 10; for (var i = 0; i < 7; i++) { L.push(x); x *= e; } var M = Math.max.apply(null, L.concat(10)), h = ""; L.forEach(function (v, i) { var H = v / M * 140; h += '<rect x="' + (30 + i * 56) + '" y="' + (160 - H) + '" width="40" height="' + H + '" fill="' + (e > 1 ? OR : VE) + '"/>' + txt(50 + i * 56, 176, i + 1, NU, "middle"); }); s.innerHTML = h; f.r.innerHTML = "Chaque malade contamine en moyenne <b>" + nb(e) + "</b> personne(s) : l'épidémie " + (e > 1 ? "<b>progresse</b>" : e < 1 ? "<b>recule</b>" : "<b>stagne</b>") + ". Dernière génération : environ <b>" + Math.round(L[6]).toLocaleString("fr-FR") + "</b> cas (modèle simplifié)."; } dess();
    },
    courbe: function (b, o) {
      var FN = { ln: [Math.log, function (x) { return 1 / x; }, "ln x"], exp: [Math.exp, Math.exp, "eˣ"], sin: [Math.sin, Math.cos, "sin x"], cos: [Math.cos, function (x) { return -Math.sin(x); }, "cos x"], x2: [function (x) { return x * x; }, function (x) { return 2 * x; }, "x²"], x3: [function (x) { return x * x * x; }, function (x) { return 3 * x * x; }, "x³"], inv: [function (x) { return 1 / x; }, function (x) { return -1 / (x * x); }, "1/x"], racine: [Math.sqrt, function (x) { return 1 / (2 * Math.sqrt(x)); }, "√x"] };
      var F = FN[o.fn], f = cadre(b), xm = o.xmin, xM = o.xmax, ym = o.ymin, yM = o.ymax, x0 = o.x0 == null ? (xm + xM) / 2 : o.x0, s = plan(f.z, 440, 300), debut = o.debut == null ? xm : o.debut;
      curseur(f.c, "x₀", debut, xM, (xM - xm) / 100, x0, function (v) { x0 = v; dess(); });
      function dess() { var R = repere(s, 440, 300, xm, xM, ym, yM), h = R.base, d = "", n = 0, B = function (y) { return Math.max(ym - 1, Math.min(yM + 1, y)); }; for (var i = 0; i <= 200; i++) { var x = debut + i * (xM - debut) / 200, y = F[0](x); if (isFinite(y)) d += (n++ ? " L" : "M") + R.x(x).toFixed(1) + " " + R.y(B(y)).toFixed(1); } h += '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>'; if (o.reciproque) { var e = "", k = 0; for (i = 0; i <= 200; i++) { x = debut + i * (xM - debut) / 200; y = F[0](x); if (isFinite(y) && y >= xm && y <= xM) e += (k++ ? " L" : "M") + R.x(y).toFixed(1) + " " + R.y(x).toFixed(1); } h += '<path d="' + e + '" fill="none" stroke="' + OR + '" stroke-width="2.5"/>' + trait(R.x(Math.max(xm, ym)), R.y(Math.max(xm, ym)), R.x(Math.min(xM, yM)), R.y(Math.min(xM, yM)), GR, 1.5, true); } var y0 = F[0](x0), p = F[1](x0); if (isFinite(y0) && isFinite(p)) { h += trait(R.x(xm), R.y(B(y0 + p * (xm - x0))), R.x(xM), R.y(B(y0 + p * (xM - x0))), OR, 1.5, true) + point(R.x(x0), R.y(B(y0))); } s.innerHTML = h; f.r.innerHTML = "f(x) = " + F[2] + " · f(x₀) = <b>" + nb(y0, 3) + "</b> · coefficient directeur de la tangente : <b>" + nb(p, 3) + "</b>" + (o.reciproque ? " · en orange, la courbe réciproque" : ""); } dess();
    },
    integrale: function (b, o) {
      var F = { x2: [function (x) { return x * x; }, function (x) { return x * x * x / 3; }, "x²"], inv: [function (x) { return 1 / x; }, Math.log, "1/x"], exp: [Math.exp, Math.exp, "eˣ"], racine: [Math.sqrt, function (x) { return 2 / 3 * Math.pow(x, 1.5); }, "√x"] }[o.fn], f = cadre(b), a = o.a, c = o.b, n = o.n || 8, s = plan(f.z, 440, 280), xM = o.xmax, yM = o.ymax;
      curseur(f.c, "Borne a", o.amin, xM, 0.1, a, function (v) { a = v; dess(); }); curseur(f.c, "Borne b", o.amin, xM, 0.1, c, function (v) { c = v; dess(); }); curseur(f.c, "Nombre de rectangles", 2, 60, 1, n, function (v) { n = v; dess(); });
      function dess() { var R = repere(s, 440, 280, 0, xM, 0, yM), h = R.base, A = Math.min(a, c), B = Math.max(a, c), l = (B - A) / n, so = 0; for (var i = 0; i < n; i++) { var x = A + i * l, y = F[0](x); so += y * l; h += '<rect x="' + R.x(x).toFixed(1) + '" y="' + R.y(y).toFixed(1) + '" width="' + (R.x(x + l) - R.x(x)).toFixed(1) + '" height="' + (R.y(0) - R.y(y)).toFixed(1) + '" fill="' + CL + '" stroke="' + BL + '" stroke-width=".8"/>'; } var d = ""; for (i = 0; i <= 120; i++) { x = o.amin + i * (xM - o.amin) / 120; d += (i ? " L" : "M") + R.x(x).toFixed(1) + " " + R.y(Math.min(yM + 1, F[0](x))).toFixed(1); } h += '<path d="' + d + '" fill="none" stroke="' + OR + '" stroke-width="3"/>'; s.innerHTML = h; f.r.innerHTML = "f(x) = " + F[2] + " · somme des rectangles : <b>" + nb(so, 3) + "</b> · valeur exacte de l'intégrale : <b>" + nb(F[1](B) - F[1](A), 3) + "</b>"; } dess();
    },
    complexe: function (b, o) {
      var f = cadre(b), x = o.a == null ? 2 : o.a, y = o.b == null ? 1 : o.b, t = o.angle || 90, k = o.k || 1, s = plan(f.z, 360, 300), sim = o.mode === "similitude";
      curseur(f.c, "Partie réelle a", -5, 5, 0.5, x, function (v) { x = v; dess(); }); curseur(f.c, "Partie imaginaire b", -5, 5, 0.5, y, function (v) { y = v; dess(); });
      if (sim) { curseur(f.c, "Angle (°)", -180, 180, 15, t, function (v) { t = v; dess(); }); curseur(f.c, "Rapport k", 0.5, 2.5, 0.25, k, function (v) { k = v; dess(); }); }
      function dess() { var R = repere(s, 360, 300, -7, 7, -7, 7), h = R.base + trait(R.x(0), R.y(0), R.x(x), R.y(y), BL, 3) + point(R.x(x), R.y(y), BL) + txt(R.x(x) + 8, R.y(y) - 6, "M(z)"), m = Math.sqrt(x * x + y * y), g = Math.atan2(y, x) * 180 / Math.PI; if (sim) { var a = t * Math.PI / 180, X = k * (x * Math.cos(a) - y * Math.sin(a)), Y = k * (x * Math.sin(a) + y * Math.cos(a)); h += trait(R.x(0), R.y(0), R.x(X), R.y(Y), OR, 3) + point(R.x(X), R.y(Y)) + txt(R.x(X) + 8, R.y(Y) - 6, "M'", OR); f.r.innerHTML = "z' = a·z avec |a| = <b>" + nb(k) + "</b>, arg a = <b>" + t + "°</b> · z' ≈ <b>" + nb(X) + " + " + nb(Y) + "i</b> · |z'| = <b>" + nb(k * m) + "</b>"; } else { h += trait(R.x(0), R.y(0), R.x(x), R.y(-y), OR, 2, true) + point(R.x(x), R.y(-y)) + txt(R.x(x) + 8, R.y(-y) + 14, "conjugué", OR); f.r.innerHTML = "z = " + nb(x) + (y < 0 ? " − " + nb(-y) : " + " + nb(y)) + "i · |z| = <b>" + nb(m) + "</b> · arg z ≈ <b>" + nb(g, 1) + "°</b> · z z̄ = <b>" + nb(x * x + y * y) + "</b>"; } s.innerHTML = h; } dess();
    },
    suite: function (b, o) {
      var f = cadre(b), a = o.a, c = o.b, u = o.u0, s = plan(f.z, 440, 240);
      curseur(f.c, "a", -1.5, 1.5, 0.05, a, function (v) { a = v; dess(); }); curseur(f.c, "b", -5, 5, 0.5, c, function (v) { c = v; dess(); }); curseur(f.c, "u₀", -8, 8, 0.5, u, function (v) { u = v; dess(); });
      function dess() { var L = [u], i, h = ""; for (i = 0; i < 14; i++) L.push(a * L[i] + c); var M = Math.max.apply(null, L.map(Math.abs).concat(1)); h += trait(20, 120, 430, 120, GR, 1.5); L.forEach(function (v, k) { h += point(26 + k * 28, 120 - v / M * 100, k === 0 ? OR : BL); }); s.innerHTML = h; var lim = Math.abs(a) < 1 ? c / (1 - a) : null; f.r.innerHTML = "uₙ₊₁ = " + nb(a) + " uₙ " + (c < 0 ? "− " + nb(-c) : "+ " + nb(c)) + (lim === null ? " · la suite ne converge pas en général (|a| ≥ 1)" : " · la suite converge vers <b>" + nb(lim, 3) + "</b>") + " · u₁₄ ≈ <b>" + nb(L[14], 3) + "</b>"; } dess();
    },
    binomiale: function (b, o) {
      var f = cadre(b), n = o.n || 10, p = o.p || 0.3, s = plan(f.z, 440, 210);
      curseur(f.c, "n (épreuves)", 1, 30, 1, n, function (v) { n = v; dess(); }); curseur(f.c, "p (succès)", 0.05, 0.95, 0.05, p, function (v) { p = v; dess(); });
      function C(a, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (a - k + i) / i; return r; }
      function dess() { var L = [], M = 0, k, h = ""; for (k = 0; k <= n; k++) { var v = C(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k); L.push(v); M = Math.max(M, v); } var w = 400 / (n + 1); L.forEach(function (v, i) { var H = v / M * 160; h += '<rect x="' + (20 + i * w) + '" y="' + (185 - H) + '" width="' + Math.max(2, w - 2) + '" height="' + H + '" fill="' + BL + '"/>'; if (n <= 15 || i % 5 === 0) h += txt(20 + i * w + w / 2, 202, i, NU, "middle"); }); s.innerHTML = h; f.r.innerHTML = "E(X) = np = <b>" + nb(n * p) + "</b> · V(X) = np(1 − p) = <b>" + nb(n * p * (1 - p), 3) + "</b> · P(X = 0) = <b>" + nb(L[0], 4) + "</b>"; } dess();
    },
    arbre: function (b, o) {
      var f = cadre(b), a = o.a, x = o.x, y = o.y;
      curseur(f.c, "P(A)", 0.05, 0.95, 0.05, a, function (v) { a = v; dess(); }); curseur(f.c, "P sachant A de B", 0, 1, 0.05, x, function (v) { x = v; dess(); }); curseur(f.c, "P sachant non-A de B", 0, 1, 0.05, y, function (v) { y = v; dess(); });
      function dess() { var t = a * x + (1 - a) * y; f.r.innerHTML = "P(A ∩ B) = <b>" + nb(a * x, 4) + "</b> · P(B) = <b>" + nb(t, 4) + "</b> (probabilités totales) · P<sub>B</sub>(A) = <b>" + nb(t ? a * x / t : 0, 4) + "</b>"; } dess();
    },
    nuage: function (b, o) {
      var f = cadre(b), P = o.pts.map(function (p) { return p.slice(); }), s = plan(f.z, 440, 270);
      P.forEach(function (p, i) { curseur(f.c, "y" + (i + 1) + " (x = " + p[0] + ")", 0, o.ymax, 0.5, p[1], function (v) { p[1] = v; dess(); }); });
      function dess() { var n = P.length, sx = 0, sy = 0, sxy = 0, sxx = 0, syy = 0; P.forEach(function (p) { sx += p[0]; sy += p[1]; sxy += p[0] * p[1]; sxx += p[0] * p[0]; syy += p[1] * p[1]; }); var mx = sx / n, my = sy / n, cv = sxy / n - mx * my, vx = sxx / n - mx * mx, vy = syy / n - my * my, a = cv / vx, c = my - a * mx, r = cv / Math.sqrt(vx * vy || 1), xM = o.xmax, R = repere(s, 440, 270, 0, xM, 0, o.ymax), h = R.base + trait(R.x(0), R.y(c), R.x(xM), R.y(a * xM + c), OR, 2.5) + point(R.x(mx), R.y(my), VE); P.forEach(function (p) { h += point(R.x(p[0]), R.y(p[1]), BL); }); s.innerHTML = h; f.r.innerHTML = "G(<b>" + nb(mx) + " ; " + nb(my) + "</b>) · droite : y = <b>" + nb(a, 3) + "</b>x " + (c < 0 ? "− " + nb(-c, 3) : "+ " + nb(c, 3)) + " · r ≈ <b>" + nb(r, 3) + "</b>"; } dess();
    },
    graphe: function (b, o) {
      var f = cadre(b), n = o.n, A = o.aretes.map(function (a) { return a.concat([true]); }), s = plan(f.z, 320, 260);
      A.forEach(function (a, i) { var c = el("button", "btn-l", "Arête " + o.noms[a[0]] + o.noms[a[1]]); c.type = "button"; c.onclick = function () { a[2] = !a[2]; dess(); }; f.c.appendChild(c); });
      function pt(i) { var t = 2 * Math.PI * i / n - Math.PI / 2; return [160 + 95 * Math.cos(t), 125 + 95 * Math.sin(t)]; }
      function dess() { var d = []; for (var i = 0; i < n; i++) d.push(0); var h = "", m = 0; A.forEach(function (a) { if (!a[2]) return; m++; d[a[0]]++; d[a[1]]++; var p = pt(a[0]), q = pt(a[1]); h += trait(p[0], p[1], q[0], q[1], BL, 2.5); }); for (i = 0; i < n; i++) { var p = pt(i); h += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="15" fill="' + (d[i] % 2 ? "#FFE9A8" : CL) + '" stroke="' + NU + '"/>' + txt(p[0], p[1] + 5, o.noms[i], NU, "middle"); } s.innerHTML = h; var imp = d.filter(function (x) { return x % 2; }).length; f.r.innerHTML = "Degrés : " + d.join(", ") + " · somme = <b>" + d.reduce(function (x, y) { return x + y; }, 0) + "</b> = 2 × " + m + " arêtes · " + imp + " sommet(s) de degré impair : " + (imp === 0 ? "<b>cycle eulérien possible</b> si le graphe est connexe" : imp === 2 ? "<b>chaîne eulérienne possible</b> si le graphe est connexe" : "<b>pas de chaîne eulérienne</b>"); } dess();
    },
    dichotomie: function (b, o) {
      var f = cadre(b), a = o.a, c = o.b, k = 0, s = plan(f.z, 440, 80), g = function (x) { return x * x * x + x - 1; }, bt = el("button", "btn-l", "Couper l'intervalle en deux"); bt.type = "button"; f.c.appendChild(bt);
      bt.onclick = function () { var m = (a + c) / 2; if (g(a) * g(m) <= 0) c = m; else a = m; k++; dess(); };
      function dess() { var X = function (x) { return 30 + (x - o.a) / (o.b - o.a) * 380; }; s.innerHTML = trait(20, 35, 420, 35, GR, 2) + trait(X(a), 35, X(c), 35, OR, 7) + txt(X(a), 62, nb(a, 3), NU, "middle") + txt(X(c), 62, nb(c, 3), NU, "middle"); f.r.innerHTML = "f(x) = x³ + x − 1 : la solution α est dans <b>[" + nb(a, 4) + " ; " + nb(c, 4) + "]</b> après " + k + " étape(s), amplitude " + nb(c - a, 4) + "."; bt.disabled = k >= 14; } dess();
    },
    conique: function (b) {
      var f = cadre(b), e = 0.6, p = 2, s = plan(f.z, 440, 300);
      curseur(f.c, "Excentricité e", 0.1, 2.5, 0.05, e, function (v) { e = v; dess(); }); curseur(f.c, "Paramètre p", 0.5, 4, 0.25, p, function (v) { p = v; dess(); });
      function dess() { var R = repere(s, 440, 300, -10, 10, -8, 8), h = R.base, d = "", ouvert = false; for (var i = -179; i <= 179; i += 1) { var t = i * Math.PI / 180, q = 1 + e * Math.cos(t); if (q < 0.02) { ouvert = false; continue; } var r = e * p / q, x = r * Math.cos(t), y = r * Math.sin(t); if (Math.abs(x) > 10 || Math.abs(y) > 8) { ouvert = false; continue; } d += (ouvert ? " L" : "M") + R.x(x).toFixed(1) + " " + R.y(y).toFixed(1); ouvert = true; } h += '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>' + point(R.x(0), R.y(0)) + txt(R.x(0) + 8, R.y(0) - 8, "F", OR) + trait(R.x(p), R.y(-8), R.x(p), R.y(8), GR, 1.5, true) + txt(R.x(p) + 6, R.y(7), "D", NU); s.innerHTML = h; f.r.innerHTML = "e = <b>" + nb(e) + "</b> : c'est " + (Math.abs(e - 1) < 0.001 ? "une <b>parabole</b>" : e < 1 ? "une <b>ellipse</b>" : "une <b>hyperbole</b>") + " (MF = e × distance de M à D)."; } dess();
    },
    projectile: function (b, o) {
      var f = cadre(b), v = o.v || 20, a = o.angle || 45, s = plan(f.z, 440, 240), g = 10;
      curseur(f.c, "Vitesse initiale (m/s)", 5, 40, 1, v, function (x) { v = x; dess(); }); curseur(f.c, "Angle de tir (°)", 5, 85, 5, a, function (x) { a = x; dess(); });
      function dess() { var r = a * Math.PI / 180, P = v * v * Math.sin(2 * r) / g, H = Math.pow(v * Math.sin(r), 2) / (2 * g), K = Math.min(4, 400 / 160), K2 = 200 / 90, d = ""; for (var i = 0; i <= 80; i++) { var x = P * i / 80, y = x * Math.tan(r) - g * x * x / (2 * v * v * Math.cos(r) * Math.cos(r)); d += (i ? " L" : "M") + (20 + x * K).toFixed(1) + " " + (225 - y * K2).toFixed(1); } s.innerHTML = trait(20, 225, 430, 225, NU, 1.5) + '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>' + point(20 + P * K, 225); f.r.innerHTML = "Portée = v₀² sin 2α / g = <b>" + nb(P) + " m</b> · flèche = <b>" + nb(H) + " m</b> · durée du vol = <b>" + nb(2 * v * Math.sin(r) / g) + " s</b> (g = 10 m/s²)."; } dess();
    },
    pendule: function (b, o) {
      var f = cadre(b), L = o.l || 1, g = o.g || 9.8, s = plan(f.z, 300, 210), red = W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches;
      curseur(f.c, "Longueur L (m)", 0.1, 3, 0.1, L, function (x) { L = x; dess(); }); curseur(f.c, "g (m/s²)", 1.6, 25, 0.2, g, function (x) { g = x; dess(); });
      function dess() { var T = 2 * Math.PI * Math.sqrt(L / g), l = 50 + L * 40; s.innerHTML = trait(100, 12, 200, 12, NU, 3) + '<g>' + trait(150, 12, 150, 12 + l, NU, 2) + '<circle cx="150" cy="' + (12 + l) + '" r="11" fill="' + OR + '"/>' + (red ? "" : '<animateTransform attributeName="transform" type="rotate" values="-22 150 12;22 150 12;-22 150 12" dur="' + T.toFixed(2) + 's" repeatCount="indefinite"/>') + "</g>"; f.r.innerHTML = "T = 2π√(L/g) = <b>" + nb(T) + " s</b>. La masse n'intervient pas."; } dess();
    },
    rc: function (b, o) {
      var f = cadre(b), R = o.r || 1000, C = o.c || 100, E = o.e || 12, s = plan(f.z, 440, 220);
      curseur(f.c, "R (Ω)", 100, 10000, 100, R, function (x) { R = x; dess(); }); curseur(f.c, "C (µF)", 10, 1000, 10, C, function (x) { C = x; dess(); });
      function dess() { var t = R * C * 1e-6, d = ""; for (var i = 0; i <= 120; i++) { var x = i / 120 * 5; d += (i ? " L" : "M") + (30 + x * 78).toFixed(1) + " " + (195 - 170 * (1 - Math.exp(-x))).toFixed(1); } var yt = 195 - 170 * 0.63; s.innerHTML = trait(30, 195, 430, 195, NU, 1.5) + trait(30, 20, 30, 195, NU, 1.5) + '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>' + trait(30, yt, 108, yt, OR, 1.5, true) + trait(108, yt, 108, 195, OR, 1.5, true) + txt(108, 212, "τ", OR, "middle"); f.r.innerHTML = "τ = RC = <b>" + nb(t, 3) + " s</b> · à t = τ, le condensateur est chargé à <b>63 %</b> · charge quasi complète après 5τ, soit <b>" + nb(5 * t, 3) + " s</b>."; } dess();
    },
    resonance: function (b, o) {
      var f = cadre(b), R = o.r || 20, L = o.l || 0.1, C = o.c || 10, U = o.u || 10, s = plan(f.z, 440, 220);
      curseur(f.c, "R (Ω)", 5, 200, 5, R, function (x) { R = x; dess(); }); curseur(f.c, "L (H)", 0.02, 1, 0.02, L, function (x) { L = x; dess(); }); curseur(f.c, "C (µF)", 1, 100, 1, C, function (x) { C = x; dess(); });
      function dess() { var c = C * 1e-6, f0 = 1 / (2 * Math.PI * Math.sqrt(L * c)), fM = f0 * 2, d = "", Im = U / R; for (var i = 1; i <= 200; i++) { var v = fM * i / 200, w = 2 * Math.PI * v, Z = Math.sqrt(R * R + Math.pow(L * w - 1 / (c * w), 2)), I = U / Z; d += (i > 1 ? " L" : "M") + (30 + i * 2).toFixed(1) + " " + (195 - I / Im * 170).toFixed(1); } s.innerHTML = trait(30, 195, 430, 195, NU, 1.5) + trait(30, 20, 30, 195, NU, 1.5) + '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>' + trait(230, 25, 230, 195, OR, 1.5, true) + txt(230, 212, "f₀", OR, "middle"); f.r.innerHTML = "Résonance d'intensité à f₀ = 1 / (2π√(LC)) = <b>" + nb(f0, 1) + " Hz</b> · I max = U/R = <b>" + nb(Im, 3) + " A</b> pour U = " + U + " V."; } dess();
    },
    onde: function (b, o) {
      var f = cadre(b), F = o.f || 200, v = o.v || 0.4, k = 0, s = plan(f.z, 440, 130), bt = el("button", "btn-l", "Avancer d'un quart de période"); bt.type = "button";
      curseur(f.c, "Fréquence (Hz)", 10, 500, 10, F, function (x) { F = x; dess(); }); curseur(f.c, "Célérité (m/s)", 0.1, 340, 0.1, v, function (x) { v = x; dess(); }); f.c.appendChild(bt); bt.onclick = function () { k += Math.PI / 2; dess(); };
      function dess() { var d = ""; for (var x = 0; x <= 400; x += 2) d += (x ? " L" : "M") + (20 + x) + " " + (65 - 45 * Math.sin(x / 400 * 6 * Math.PI - k)).toFixed(1); s.innerHTML = trait(20, 65, 420, 65, GR, 1.5) + '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>'; f.r.innerHTML = "λ = v / f = <b>" + nb(v / F, 4) + " m</b> · T = 1 / f = <b>" + nb(1 / F, 4) + " s</b>."; } dess();
    },
    decroissance: function (b, o) {
      var f = cadre(b), T = o.t || 138, t = o.date || T, s = plan(f.z, 440, 220);
      curseur(f.c, "Demi-vie", 1, 500, 1, T, function (x) { T = x; dess(); }); curseur(f.c, "Date", 0, 1000, 5, t, function (x) { t = x; dess(); });
      function dess() { var M = Math.max(4 * T, t * 1.05), d = "", X = function (u) { return 30 + u / M * 400; }, r = Math.pow(2, -t / T); for (var i = 0; i <= 120; i++) { var u = M * i / 120; d += (i ? " L" : "M") + X(u).toFixed(1) + " " + (195 - 170 * Math.pow(2, -u / T)).toFixed(1); } s.innerHTML = trait(30, 195, 430, 195, NU, 1.5) + trait(30, 20, 30, 195, NU, 1.5) + '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>' + point(X(t), 195 - 170 * r); f.r.innerHTML = "λ = ln 2 / T = <b>" + nb(Math.LN2 / T, 5) + "</b> · il reste <b>" + nb(r * 100, 1) + " %</b> des noyaux à la date t."; } dess();
    },
    dosage: function (b, o) {
      var f = cadre(b), mode = o.mode || "fort", Ca = o.ca || 0.1, Va = o.va || 20, Cb = o.cb || 0.1, pKa = o.pka || 4.8, s = plan(f.z, 440, 250), V = 5;
      function ph(v) { var ve = Ca * Va / Cb, n = Ca * Va, x = Cb * v, W_ = Va + v; if (mode === "base") { if (v === 0) return 7 + 0.5 * (pKa + Math.log10(Ca)); if (x < n * 0.999) return pKa + Math.log10((n - x) / x); if (x <= n * 1.001) return 0.5 * (pKa - Math.log10(n / W_)); return -Math.log10((x - n) / W_); } if (x > n * 1.001) return 14 + Math.log10((x - n) / W_); if (mode === "fort") { if (x >= n * 0.999) return 7; return -Math.log10((n - x) / W_); } if (x >= n * 0.999) return 7 + 0.5 * (pKa + Math.log10(n / W_)); if (v === 0) return 0.5 * (pKa - Math.log10(Ca)); return pKa + Math.log10(x / (n - x)); }
      curseur(f.c, "Volume versé (mL)", 0, 40, 0.5, V, function (x) { V = x; dess(); }); if (mode !== "fort") curseur(f.c, "pKa", 2, 11, 0.1, pKa, function (x) { pKa = x; dess(); });
      function dess() { var ve = Ca * Va / Cb, X = function (v) { return 34 + v / 40 * 395; }, Y = function (p) { return 225 - p / 14 * 205; }, d = ""; for (var i = 0; i <= 400; i++) { var v = i / 10; d += (i ? " L" : "M") + X(v).toFixed(1) + " " + Y(Math.max(0, Math.min(14, ph(v)))).toFixed(1); } s.innerHTML = trait(34, 225, 430, 225, NU, 1.5) + trait(34, 20, 34, 225, NU, 1.5) + '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>' + trait(X(ve), 20, X(ve), 225, OR, 1.5, true) + point(X(V), Y(Math.max(0, Math.min(14, ph(V))))); f.r.innerHTML = "Vₑ = <b>" + nb(ve) + " mL</b> · pH à V = " + nb(V) + " mL : <b>" + nb(ph(V)) + "</b>" + (mode === "fort" ? " · à l'équivalence, pH = 7" : " · à la demi-équivalence, pH = pKa"); } dess();
    },
    cinetique: function (b, o) {
      var f = cadre(b), k = o.k || 0.2, n = o.n0 || 0.6, t = 5, s = plan(f.z, 440, 220);
      curseur(f.c, "Facteur de vitesse", 0.05, 1, 0.05, k, function (x) { k = x; dess(); }); curseur(f.c, "Date t (min)", 0, 30, 1, t, function (x) { t = x; dess(); });
      function dess() { var d = "", X = function (u) { return 30 + u / 30 * 400; }, g = function (u) { return n * (1 - Math.exp(-k * u)); }; for (var i = 0; i <= 120; i++) { var u = i / 4; d += (i ? " L" : "M") + X(u).toFixed(1) + " " + (195 - g(u) / n * 170).toFixed(1); } s.innerHTML = trait(30, 195, 430, 195, NU, 1.5) + trait(30, 20, 30, 195, NU, 1.5) + '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>' + point(X(t), 195 - g(t) / n * 170); f.r.innerHTML = "Produit formé à t = " + t + " min : <b>" + nb(g(t), 3) + " mol</b> · vitesse instantanée : <b>" + nb(k * n * Math.exp(-k * t), 4) + " mol/min</b>. Elle diminue au cours du temps."; } dess();
    },
    osmose: function (b, o) {
      var f = cadre(b), c = o.c || 20, veg = o.veg, s = plan(f.z, 300, 180), iso = o.iso || 9;
      curseur(f.c, "Concentration du milieu (g/L)", 0, 40, 1, c, function (x) { c = x; dess(); });
      var bt = el("button", "btn-l", "Cellule animale ou végétale"); bt.type = "button"; bt.onclick = function () { veg = !veg; dess(); }; f.c.appendChild(bt);
      function dess() { var hypo = c < iso, hyper = c > iso, R = 55 + (iso - c) * 1.1, h = ""; R = Math.max(26, Math.min(veg ? 62 : 80, R)); if (veg) h += '<rect x="82" y="30" width="136" height="120" rx="10" fill="none" stroke="' + VE + '" stroke-width="5"/>'; h += '<circle cx="150" cy="90" r="' + R + '" fill="' + CL + '" stroke="' + BL + '" stroke-width="2.5"/>'; s.innerHTML = h; f.r.innerHTML = "Milieu " + (hypo ? "<b>hypotonique</b> : l'eau entre, " + (veg ? "turgescence." : "gonflement puis hémolyse pour un globule rouge.") : hyper ? "<b>hypertonique</b> : l'eau sort, " + (veg ? "plasmolyse." : "aspect crénelé.") : "<b>isotonique</b> : pas de flux net d'eau."); } dess();
    },
    croisement: function (b, o) {
      var f = cadre(b), D = o.dom || "A", r = o.rec || "a", G = [D + D, D + r, r + r], p = o.p || (D + r), m = o.m || (D + r), mode = o.mode || "dominance";
      function liste(l, v, cb) { var w = el("label", "labo-c", "<span>" + l + "</span>"), s = el("select", "labo-sel"); G.forEach(function (g) { var q = el("option", null, g); q.value = g; s.appendChild(q); }); s.value = v; s.onchange = function () { cb(s.value); }; w.appendChild(s); f.c.appendChild(w); }
      liste("Parent 1", p, function (v) { p = v; dess(); }); liste("Parent 2", m, function (v) { m = v; dess(); });
      function phe(g) { var d = g.indexOf(D) >= 0, n = g.split(D).length - 1; return mode === "intermediaire" ? (n === 2 ? "phénotype " + D : n === 1 ? "intermédiaire" : "phénotype " + r) : d ? "[" + D + "]" : "[" + r + "]"; }
      function dess() { var R = {}, c = ""; c += "<tr><th></th><th>" + m[0] + "</th><th>" + m[1] + "</th></tr>"; [p[0], p[1]].forEach(function (a) { c += "<tr><th>" + a + "</th>"; [m[0], m[1]].forEach(function (e) { var g = (a === r && e === D) ? e + a : a + e; R[phe(g)] = (R[phe(g)] || 0) + 25; c += "<td>" + g + "</td>"; }); c += "</tr>"; }); f.z.innerHTML = '<div class="tab-scroll"><table>' + c + "</table></div>"; f.r.innerHTML = Object.keys(R).map(function (k) { return k + " : <b>" + R[k] + " %</b>"; }).join(" · "); } dess();
    },
    potentiel: function (b) {
      var f = cadre(b), I = 25, s = plan(f.z, 440, 230);
      curseur(f.c, "Intensité de la stimulation", 0, 40, 1, I, function (x) { I = x; dess(); });
      function V(t) { if (I < 20) return -70 + I * 0.8 * Math.exp(-Math.pow((t - 2) / 0.7, 2)); if (t < 1.4) return -70; if (t < 2.1) return -70 + 100 * Math.sin((t - 1.4) / 0.7 * Math.PI / 2); if (t < 3.2) return 30 - 110 * (t - 2.1) / 1.1; if (t < 5) return -80 + 10 * (t - 3.2) / 1.8; return -70; }
      function dess() { var Y = function (v) { return 215 - (v + 90) / 130 * 195; }, X = function (t) { return 34 + t / 8 * 395; }, d = ""; for (var i = 0; i <= 160; i++) { var t = i / 20; d += (i ? " L" : "M") + X(t).toFixed(1) + " " + Y(V(t)).toFixed(1); } s.innerHTML = trait(34, Y(-70), 430, Y(-70), GR, 1, true) + trait(34, Y(-50), 430, Y(-50), OR, 1, true) + '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>' + txt(428, Y(-50) - 6, "seuil", OR, "end"); f.r.innerHTML = I < 20 ? "Stimulation <b>infraliminaire</b> : réponse locale, pas de potentiel d'action." : "Seuil atteint : <b>potentiel d'action</b> d'amplitude constante, quelle que soit l'intensité (loi du tout ou rien)."; } dess();
    },
    glycemie: function (b) {
      var f = cadre(b), g = 60, i = 100, s = plan(f.z, 440, 220);
      curseur(f.c, "Glucides du repas (g)", 0, 120, 5, g, function (x) { g = x; dess(); }); curseur(f.c, "Efficacité de l'insuline (%)", 10, 120, 5, i, function (x) { i = x; dess(); });
      function G(t) { var pic = g / 75, rate = 0.5 * i / 100; return 1 + (t < 1 ? pic * t : pic * Math.exp(-rate * (t - 1) * 2)) + (i < 60 ? (60 - i) / 60 * 0.8 * Math.min(1, t) : 0); }
      function dess() { var X = function (t) { return 34 + t / 6 * 395; }, Y = function (v) { return 205 - (v - 0.5) / 2.6 * 190; }, d = "", mx = 0; for (var k = 0; k <= 120; k++) { var t = k / 20, v = G(t); mx = Math.max(mx, v); d += (k ? " L" : "M") + X(t).toFixed(1) + " " + Y(v).toFixed(1); } s.innerHTML = trait(34, Y(1.26), 430, Y(1.26), OR, 1, true) + txt(428, Y(1.26) - 6, "1,26 g/L", OR, "end") + '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>'; f.r.innerHTML = "Glycémie maximale ≈ <b>" + nb(mx) + " g/L</b> · retour : <b>" + nb(G(6)) + " g/L</b> après 6 h" + (G(6) >= 1.26 ? " : <b>hyperglycémie persistante</b>." : ".") + " (Modèle scolaire simplifié.)"; } dess();
    },
    parabole: function (b, o) {
      var f = cadre(b), a = o.a == null ? 1 : o.a, d = o.b == null ? -3 : o.b, c = o.c == null ? 2 : o.c, s = plan(f.z, 440, 300);
      curseur(f.c, "a", -3, 3, 0.5, a, function (v) { a = v; dess(); }); curseur(f.c, "b", -6, 6, 0.5, d, function (v) { d = v; dess(); }); curseur(f.c, "c", -6, 6, 0.5, c, function (v) { c = v; dess(); });
      function dess() { var R = repere(s, 440, 300, -6, 6, -8, 8), h = R.base, t = "", n = 0; if (a === 0) { s.innerHTML = h; f.r.innerHTML = "Avec a = 0, ce n'est plus un polynôme du second degré."; return; } for (var i = 0; i <= 200; i++) { var x = -6 + i * 12 / 200, y = a * x * x + d * x + c; if (y >= -8 && y <= 8) t += (n++ ? " L" : "M") + R.x(x).toFixed(1) + " " + R.y(y).toFixed(1); else n = 0; } h += '<path d="' + t + '" fill="none" stroke="' + BL + '" stroke-width="3"/>'; var D = d * d - 4 * a * c, m = ""; if (D > 0) { var x1 = (-d - Math.sqrt(D)) / (2 * a), x2 = (-d + Math.sqrt(D)) / (2 * a), p = Math.min(x1, x2), q = Math.max(x1, x2); if (Math.abs(p) <= 6) h += point(R.x(p), R.y(0)); if (Math.abs(q) <= 6) h += point(R.x(q), R.y(0)); m = "Deux racines : x₁ = <b>" + nb(p) + "</b> et x₂ = <b>" + nb(q) + "</b>. Le trinôme a le signe de a à l'extérieur des racines."; } else if (D === 0) { var r = -d / (2 * a); h += point(R.x(r), R.y(0)); m = "Une racine double : <b>" + nb(r) + "</b>. Le trinôme a le signe de a."; } else m = "Pas de racine réelle : le trinôme garde le signe de a."; s.innerHTML = h; f.r.innerHTML = "Δ = <b>" + nb(D) + "</b>. " + m; } dess();
    },
    barycentre: function (b, o) {
      var f = cadre(b), p = [o.a == null ? 1 : o.a, o.b == null ? 1 : o.b, o.c == null ? 1 : o.c], A = [[90, 210], [350, 210], [200, 50]], N = ["A", "B", "C"], s = plan(f.z, 440, 270);
      N.forEach(function (n, i) { curseur(f.c, "Coefficient de " + n, -3, 5, 1, p[i], function (v) { p[i] = v; dess(); }); });
      function dess() { var h = trait(A[0][0], A[0][1], A[1][0], A[1][1], GR, 1.5) + trait(A[1][0], A[1][1], A[2][0], A[2][1], GR, 1.5) + trait(A[2][0], A[2][1], A[0][0], A[0][1], GR, 1.5); A.forEach(function (P, i) { h += point(P[0], P[1], BL) + txt(P[0] + 8, P[1] - 8, N[i] + " (" + p[i] + ")"); }); var S = p[0] + p[1] + p[2]; if (S === 0) { s.innerHTML = h; f.r.innerHTML = "La somme des coefficients est nulle : <b>le barycentre n'existe pas</b>."; return; } var X = (p[0] * A[0][0] + p[1] * A[1][0] + p[2] * A[2][0]) / S, Y = (p[0] * A[0][1] + p[1] * A[1][1] + p[2] * A[2][1]) / S, v = X >= 8 && X <= 432 && Y >= 12 && Y <= 262; if (v) h += point(X, Y) + txt(X + 8, Y + 18, "G", OR); s.innerHTML = h; f.r.innerHTML = "Somme des coefficients : <b>" + S + "</b>. " + (v ? "G se déplace vers les points de plus fort coefficient." : "G sort du cadre : il existe, mais loin du triangle."); } dess();
    },
    denombre: function (b, o) {
      var f = cadre(b), n = o.n || 8, p = o.p || 3;
      curseur(f.c, "n (éléments disponibles)", 1, 12, 1, n, function (v) { n = v; if (p > n) p = n; dess(); }); curseur(f.c, "p (éléments choisis)", 1, 12, 1, p, function (v) { p = v; dess(); });
      function dess() { var A = 1, C = 1, q = Math.min(p, n); for (var i = 0; i < q; i++) { A *= n - i; C = C * (n - i) / (i + 1); } f.z.innerHTML = '<div class="tab-scroll"><table><tr><th>Situation</th><th>Formule</th><th>Nombre</th></tr><tr><td>Ordre, répétition permise</td><td>n<sup>p</sup></td><td>' + Math.pow(n, p).toLocaleString("fr-FR") + "</td></tr><tr><td>Ordre, sans répétition</td><td>Arrangements</td><td>" + (p > n ? "0" : A.toLocaleString("fr-FR")) + "</td></tr><tr><td>Sans ordre, sans répétition</td><td>Combinaisons</td><td>" + (p > n ? "0" : Math.round(C).toLocaleString("fr-FR")) + "</td></tr></table></div>"; f.r.innerHTML = p > n ? "Sans répétition, on ne peut pas choisir plus d'éléments qu'il n'y en a." : "Ordre compte ? Répétition permise ? Ces deux questions désignent la formule."; } dess();
    },
    composee: function (b, o) {
      var f = cadre(b), t = o.angle == null ? 30 : o.angle, s = plan(f.z, 360, 300), par = o.mode === "translation", d = o.d == null ? 1.5 : o.d;
      if (par) curseur(f.c, "Distance entre les axes", 0, 3, 0.5, d, function (v) { d = v; dess(); }); else curseur(f.c, "Angle entre les axes (°)", 0, 90, 5, t, function (v) { t = v; dess(); });
      function sym(P, a, x0) { var u = [Math.cos(a), Math.sin(a)], q = [P[0] - x0, P[1]], k = q[0] * u[0] + q[1] * u[1]; return [2 * k * u[0] - q[0] + x0, 2 * k * u[1] - q[1]]; }
      function dess() { var R = repere(s, 360, 300, -6, 6, -5, 5), h = R.base, M = [2.5, 1], a1 = par ? Math.PI / 2 : 0, a2 = par ? Math.PI / 2 : t * Math.PI / 180, x2 = par ? d : 0, M1 = sym(M, a1, 0), M2 = sym(M1, a2, x2), pr = function (P, c, n) { return point(R.x(P[0]), R.y(P[1]), c) + txt(R.x(P[0]) + 7, R.y(P[1]) - 7, n, c); }, ax = function (a, x0, c) { var u = [Math.cos(a) * 9, Math.sin(a) * 9]; return trait(R.x(x0 - u[0]), R.y(-u[1]), R.x(x0 + u[0]), R.y(u[1]), c, 1.5, true); }; h += '<defs><clipPath id="cpc"><rect x="34" y="16" width="312" height="258"/></clipPath></defs><g clip-path="url(#cpc)">' + ax(a1, 0, VE) + ax(a2, x2, GR) + "</g>" + pr(M, BL, "M") + pr(M1, GR, "M₁") + pr(M2, OR, "M₂"); s.innerHTML = h; f.r.innerHTML = par ? "Axes parallèles à distance " + nb(d) + " : la composée est une <b>translation</b> de longueur " + nb(2 * d) + "." : "Axes sécants formant " + t + "° : la composée est une <b>rotation</b> de centre O et d'angle " + 2 * t + "°."; } dess();
    },
    lentille: function (b, o) {
      var f = cadre(b), F = o.f == null ? 10 : o.f, A = o.oa == null ? -30 : o.oa, s = plan(f.z, 460, 220);
      curseur(f.c, "Distance focale f' (cm)", -20, 20, 1, F, function (v) { F = v; dess(); }); curseur(f.c, "Position de l'objet OA (cm)", -60, -2, 1, A, function (v) { A = v; dess(); });
      function dess() { var X = function (x) { return 230 + x * 3.5; }, Y = function (y) { return 110 - y * 6; }, h = trait(0, 110, 460, 110, GR, 1.5) + trait(230, 20, 230, 200, BL, 3), y0 = 6; if (F === 0) { s.innerHTML = h; f.r.innerHTML = "Une lentille a une distance focale non nulle."; return; } h += point(X(F), 110, VE) + point(X(-F), 110, VE) + txt(X(F), 130, "F'", VE, "middle") + trait(X(A), 110, X(A), Y(y0), NU, 3) + txt(X(A), 130, "A", NU, "middle"); var inv = 1 / F + 1 / A; if (Math.abs(inv) < 1e-9) { s.innerHTML = h; f.r.innerHTML = "Objet au foyer objet : l'image est rejetée à l'infini."; return; } var Ai = 1 / inv, g = Ai / A, yi = g * y0; h += trait(X(A), Y(y0), 230, Y(y0), OR, 1.5); if (Math.abs(Ai) < 70 && Math.abs(yi) < 16) { h += trait(X(Ai), 110, X(Ai), Y(yi), OR, 3, Ai < 0) + txt(X(Ai), 130, "A'", OR, "middle") + trait(230, Y(y0), X(Ai), Y(yi), OR, 1.5, Ai < 0) + trait(X(A), Y(y0), X(Ai), Y(yi), GR, 1, true); } s.innerHTML = h; f.r.innerHTML = "1/OA' − 1/OA = 1/f' donne OA' = <b>" + nb(Ai, 1) + " cm</b> ; γ = <b>" + nb(g, 2) + "</b> : image " + (Ai > 0 ? "réelle" : "virtuelle") + ", " + (g < 0 ? "renversée" : "droite") + (Math.abs(g) > 1 ? ", agrandie." : ", réduite.") + " Vergence C = " + nb(100 / F, 1) + " δ."; } dess();
    },
    calorimetre: function (b, o) {
      var f = cadre(b), m1 = o.m1 || 200, T1 = o.t1 == null ? 90 : o.t1, c1 = o.c1 || 450, m2 = o.m2 || 300, T2 = o.t2 == null ? 20 : o.t2, C = o.cal == null ? 80 : o.cal;
      curseur(f.c, "Masse du corps chaud (g)", 20, 1000, 10, m1, function (v) { m1 = v; dess(); }); curseur(f.c, "Température du corps chaud (°C)", 30, 400, 5, T1, function (v) { T1 = v; dess(); }); curseur(f.c, "Masse d'eau (g)", 50, 1000, 10, m2, function (v) { m2 = v; dess(); }); curseur(f.c, "Capacité du calorimètre (J/°C)", 0, 300, 10, C, function (v) { C = v; dess(); });
      function dess() { var a = m1 / 1000 * c1, e = m2 / 1000 * 4190 + C, T = (a * T1 + e * T2) / (a + e); f.z.innerHTML = '<div class="tab-scroll"><table><tr><th>Corps</th><th>Capacité (J/°C)</th><th>Température initiale</th></tr><tr><td>Corps chaud (c = ' + c1 + ' J/kg/°C)</td><td>' + nb(a, 1) + "</td><td>" + T1 + " °C</td></tr><tr><td>Eau et calorimètre</td><td>" + nb(e, 1) + "</td><td>" + T2 + " °C</td></tr></table></div>"; f.r.innerHTML = "Équilibre : chaleur cédée = chaleur reçue, θₑ = <b>" + nb(T, 1) + " °C</b>."; } dess();
    },
    fonctionnement: function (b, o) {
      var f = cadre(b), E = o.e || 12, r = o.r == null ? 2 : o.r, R = o.rc || 10, s = plan(f.z, 440, 260);
      curseur(f.c, "f.é.m. E (V)", 1, 24, 0.5, E, function (v) { E = v; dess(); }); curseur(f.c, "Résistance interne r (Ω)", 0, 10, 0.5, r, function (v) { r = v; dess(); }); curseur(f.c, "Résistance du résistor R (Ω)", 1, 50, 1, R, function (v) { R = v; dess(); });
      function dess() { var Im = E / Math.max(r, 0.5), Rr = repere(s, 440, 260, 0, Math.max(Im, 1) * 1.05, 0, 25), I = E / (R + r), U = R * I; s.innerHTML = Rr.base + trait(Rr.x(0), Rr.y(E), Rr.x(Math.min(Im, E / Math.max(r, 0.01))), Rr.y(Math.max(0, E - r * Math.min(Im, E / Math.max(r, 0.01)))), BL, 3) + trait(Rr.x(0), Rr.y(0), Rr.x(Math.min(Im, 25 / R)), Rr.y(R * Math.min(Im, 25 / R)), VE, 3) + point(Rr.x(I), Rr.y(U)); f.r.innerHTML = "Loi de Pouillet : I = E / (R + r) = <b>" + nb(I) + " A</b> ; U = <b>" + nb(U) + " V</b>. Rendement du générateur : " + nb(100 * U / E, 0) + " %."; } dess();
    },
    pile: function (b, o) {
      var f = cadre(b), C = [["Mg²⁺/Mg", -2.37], ["Al³⁺/Al", -1.66], ["Zn²⁺/Zn", -0.76], ["Fe²⁺/Fe", -0.44], ["Pb²⁺/Pb", -0.13], ["H⁺/H₂", 0], ["Cu²⁺/Cu", 0.34], ["Ag⁺/Ag", 0.8]], a = o.a == null ? 2 : o.a, c = o.c == null ? 6 : o.c;
      function liste(l, v, cb) { var w = el("label", "labo-c", "<span>" + l + "</span>"), s = el("select", "labo-sel"); C.forEach(function (k, i) { var q = el("option", null, k[0] + " (" + nb(k[1]) + " V)"); q.value = i; s.appendChild(q); }); s.value = v; s.onchange = function () { cb(+s.value); }; w.appendChild(s); f.c.appendChild(w); }
      liste("Premier couple", a, function (v) { a = v; dess(); }); liste("Second couple", c, function (v) { c = v; dess(); });
      function dess() { if (a === c) { f.z.innerHTML = ""; f.r.innerHTML = "Choisis deux couples différents."; return; } var n = C[a][1] < C[c][1] ? C[a] : C[c], p = C[a][1] < C[c][1] ? C[c] : C[a], m = function (x) { return x[0].split("/")[1]; }; f.z.innerHTML = '<p class="formule">⊖ ' + m(n) + " | " + n[0].split("/")[0] + " ‖ " + p[0].split("/")[0] + " | " + m(p) + " ⊕</p>"; f.r.innerHTML = "Pôle négatif : " + m(n) + " (oxydation). f.é.m. E = E°(+) − E°(−) = <b>" + nb(p[1] - n[1]) + " V</b>."; } dess();
    },
    travail: function (b, o) {
      var f = cadre(b), F = o.f || 50, d = o.d || 10, a = o.a == null ? 30 : o.a, s = plan(f.z, 380, 170);
      curseur(f.c, "Force F (N)", 1, 200, 1, F, function (v) { F = v; dess(); }); curseur(f.c, "Déplacement (m)", 1, 50, 1, d, function (v) { d = v; dess(); }); curseur(f.c, "Angle entre F et le déplacement (°)", 0, 180, 5, a, function (v) { a = v; dess(); });
      function dess() { var W = F * d * Math.cos(a * Math.PI / 180), k = a * Math.PI / 180; s.innerHTML = '<rect x="150" y="95" width="70" height="40" fill="' + CL + '" stroke="' + BL + '" stroke-width="2"/>' + trait(20, 135, 360, 135, GR, 2) + trait(185, 115, 185 + 90 * Math.cos(k), 115 - 90 * Math.sin(k), OR, 4) + txt(185 + 96 * Math.cos(k), 110 - 96 * Math.sin(k), "F", OR) + trait(240, 155, 340, 155, VE, 2) + txt(345, 160, "AB", VE); f.r.innerHTML = "W = F × AB × cos α = <b>" + nb(W, 1) + " J</b> : travail " + (Math.abs(W) < 1e-6 ? "nul." : W > 0 ? "moteur." : "résistant."); } dess();
    },
    piste: function (b, o) {
      var f = cadre(b), h = o.h || 2, m = o.m || 0.5, fr = o.fr == null ? 0 : o.fr, L = o.l || 4, s = plan(f.z, 420, 200);
      curseur(f.c, "Hauteur de départ h (m)", 0.5, 10, 0.5, h, function (v) { h = v; dess(); }); curseur(f.c, "Masse m (kg)", 0.1, 5, 0.1, m, function (v) { m = v; dess(); }); curseur(f.c, "Force de frottement (N)", 0, 5, 0.1, fr, function (v) { fr = v; dess(); });
      function dess() { var Ep = m * 9.8 * h, Wf = fr * L, Ec = Ep - Wf, H = 20 + h * 14; s.innerHTML = '<path d="M30 ' + (180 - H) + ' Q150 180 260 180 L400 180" fill="none" stroke="' + NU + '" stroke-width="3"/>' + point(30, 180 - H, BL) + txt(36, 172 - H, "départ", BL) + point(330, 180, OR) + txt(330, 196, "arrivée", OR, "middle"); f.r.innerHTML = Ec <= 0 ? "Les frottements absorbent toute l'énergie : le solide s'arrête avant le bas de la piste." : "Énergie potentielle : " + nb(Ep, 1) + " J ; frottements : " + nb(Wf, 1) + " J ; vitesse en bas : <b>" + nb(Math.sqrt(2 * Ec / m), 2) + " m/s</b>" + (fr === 0 ? " (énergie mécanique conservée)." : " (énergie mécanique non conservée)."); } dess();
    },
    enzyme: function (b, o) {
      var f = cadre(b), T = o.t == null ? 37 : o.t, p = o.ph == null ? 7 : o.ph, po = o.opt == null ? 7 : o.opt, s = plan(f.z, 420, 120);
      curseur(f.c, "Température (°C)", 0, 80, 1, T, function (v) { T = v; dess(); }); curseur(f.c, "pH", 1, 12, 0.5, p, function (v) { p = v; dess(); });
      function dess() { var aT = T <= 37 ? Math.exp(-Math.pow((T - 37) / 15, 2)) : T >= 60 ? 0 : 1 - (T - 37) / 23, aP = Math.exp(-Math.pow((p - po) / 1.8, 2)), a = Math.max(0, aT * aP), w = 360 * a; s.innerHTML = '<rect x="30" y="40" width="360" height="40" fill="none" stroke="' + GR + '" stroke-width="2"/><rect x="30" y="40" width="' + w.toFixed(1) + '" height="40" fill="' + VE + '"/>' + txt(30, 30, "Activité de l'enzyme : " + nb(100 * a, 0) + " %"); f.r.innerHTML = T >= 60 ? "Au-delà de 60 °C, l'enzyme est <b>dénaturée</b> : l'activité ne reprend pas au refroidissement." : T < 10 ? "Le froid <b>ralentit</b> l'enzyme sans la détruire." : Math.abs(p - po) > 3 ? "Ce pH est trop éloigné de l'optimum (" + nb(po) + ") : la protéine change de forme." : "Activité proche de l'optimum : environ 37 °C et pH " + nb(po) + "."; } dess();
    },
    photosynthese: function (b, o) {
      var f = cadre(b), L = o.l == null ? 40 : o.l, C = o.co2 == null ? 0.04 : o.co2, s = plan(f.z, 420, 120);
      curseur(f.c, "Éclairement (klux)", 0, 100, 1, L, function (v) { L = v; dess(); }); curseur(f.c, "CO₂ dans l'air (%)", 0, 0.3, 0.01, C, function (v) { C = v; dess(); });
      function dess() { var r = 100 * (L / (L + 15)) * (C / (C + 0.05)), w = 360 * r / 100; s.innerHTML = '<rect x="30" y="40" width="360" height="40" fill="none" stroke="' + GR + '" stroke-width="2"/><rect x="30" y="40" width="' + w.toFixed(1) + '" height="40" fill="' + VE + '"/>' + txt(30, 30, "Dégagement de dioxygène : " + nb(r, 0) + " unités"); var lim = L / (L + 15) < C / (C + 0.05) ? "l'éclairement" : "le CO₂"; f.r.innerHTML = L === 0 ? "Sans lumière, pas de photosynthèse : la plante ne fait que respirer." : C === 0 ? "Sans CO₂, la phase chimique s'arrête." : "Le facteur le plus limitant est ici <b>" + lim + "</b>."; } dess();
    },
    depense: function (b, o) {
      var f = cadre(b), O = o.o2 == null ? 18 : o.o2, Q = o.qr == null ? 0.85 : o.qr;
      curseur(f.c, "Dioxygène consommé (L/h)", 5, 150, 1, O, function (v) { O = v; dess(); }); curseur(f.c, "Quotient respiratoire QR", 0.7, 1, 0.01, Q, function (v) { Q = v; dess(); });
      function dess() { var E = O * 20.1, P = E * 1000 / 3600, n = Q > 0.95 ? "surtout des glucides" : Q < 0.75 ? "surtout des lipides" : "un mélange de nutriments"; f.z.innerHTML = '<p class="formule">Énergie = V(O₂) × 20,1 kJ/L</p>'; f.r.innerHTML = "Dépense : <b>" + nb(E, 0) + " kJ/h</b>, soit <b>" + nb(P, 0) + " W</b>. CO₂ rejeté : " + nb(O * Q, 1) + " L/h ; QR = " + nb(Q) + " : l'organisme oxyde " + n + "."; } dess();
    },
    menu: function (b, o) {
      var f = cadre(b), g = o.g == null ? 300 : o.g, l = o.l == null ? 70 : o.l, p = o.p == null ? 80 : o.p, B = o.besoin || 10000;
      curseur(f.c, "Glucides (g/jour)", 0, 600, 10, g, function (v) { g = v; dess(); }); curseur(f.c, "Lipides (g/jour)", 0, 200, 5, l, function (v) { l = v; dess(); }); curseur(f.c, "Protides (g/jour)", 0, 200, 5, p, function (v) { p = v; dess(); });
      function dess() { var Eg = 17 * g, El = 38 * l, Ep = 17 * p, E = Eg + El + Ep || 1; f.z.innerHTML = '<div class="tab-scroll"><table><tr><th>Nutriment</th><th>Énergie (kJ)</th><th>Part</th><th>Repère</th></tr><tr><td>Glucides</td><td>' + nb(Eg, 0) + "</td><td>" + nb(100 * Eg / E, 0) + " %</td><td>50 à 55 %</td></tr><tr><td>Lipides</td><td>" + nb(El, 0) + "</td><td>" + nb(100 * El / E, 0) + " %</td><td>30 à 35 %</td></tr><tr><td>Protides</td><td>" + nb(Ep, 0) + "</td><td>" + nb(100 * Ep / E, 0) + " %</td><td>12 à 15 %</td></tr></table></div>"; var t = Eg + El + Ep; f.r.innerHTML = "Apport total : <b>" + nb(t, 0) + " kJ</b> pour un besoin d'environ " + nb(B, 0) + " kJ : " + (t > B * 1.1 ? "apport excessif, risque de surpoids." : t < B * 0.9 ? "apport insuffisant." : "apport équilibré en quantité.") + " (Glucides et protides : 17 kJ/g ; lipides : 38 kJ/g.)"; } dess();
    },
    sismo: function (b, o) {
      var f = cadre(b), d = o.d == null ? 60 : o.d, s = plan(f.z, 300, 300);
      curseur(f.c, "Distance épicentrale (°)", 0, 180, 1, d, function (v) { d = v; dess(); });
      function dess() { var a = d * Math.PI / 180, X = 150 + 120 * Math.sin(a), Y = 150 - 120 * Math.cos(a), h = '<circle cx="150" cy="150" r="120" fill="' + CL + '" stroke="' + NU + '" stroke-width="2"/><circle cx="150" cy="150" r="66" fill="#F6E3C8" stroke="' + OR + '" stroke-width="1.5"/>' + point(150, 30, OR) + txt(156, 24, "foyer", OR) + point(X, Y, BL) + txt(X + 6, Y + 14, "station", BL); s.innerHTML = h; var P = d < 103 || d > 142, Sw = d < 103; f.r.innerHTML = (P ? "Ondes P reçues" : "Ondes P directes <b>non reçues</b> : zone d'ombre (103° à 142°), due au noyau qui dévie les ondes P") + " · " + (Sw ? "ondes S reçues." : "ondes S <b>absentes</b> : elles ne traversent pas le noyau externe liquide."); } dess();
    }
  };
  delete T.droitegrad;


  /* ═══ Nouveaux labos (21/12/2026) : chapitres dont le labo n'était qu'un calcul, un tri ou des étapes ═══
     Physique et chimie de Tle, induction et spectres de 1re, PCT de 3e, SVT de 1re et Tle.
     Chaque dessin pose un élément fixe (classe vx-fixe) ; le mouvement, quand il existe, est un calque à part. */
  var OR2 = "#FFC93C", ROSE = "#B03A6E";
  function fleche(x1, y1, x2, y2, c, ep) {
    var a = Math.atan2(y2 - y1, x2 - x1), l = 9;
    return trait(x1, y1, x2, y2, c, ep || 3) + '<path d="M' + x2 + " " + y2 + " L" + (x2 - l * Math.cos(a - 0.45)).toFixed(1) + " " + (y2 - l * Math.sin(a - 0.45)).toFixed(1) + " L" + (x2 - l * Math.cos(a + 0.45)).toFixed(1) + " " + (y2 - l * Math.sin(a + 0.45)).toFixed(1) + 'Z" fill="' + (c || NU) + '"/>';
  }
  /* Couleur approchée d'une radiation visible (380 à 780 nm) ; gris hors du visible. */
  function couleurOnde(l) {
    if (l < 380 || l > 780) return GR;
    var h = l < 440 ? 270 - (l - 380) / 60 * 30 : l < 490 ? 240 - (l - 440) / 50 * 50 : l < 510 ? 190 - (l - 490) / 20 * 50 : l < 580 ? 140 - (l - 510) / 70 * 80 : l < 645 ? 60 - (l - 580) / 65 * 55 : 0;
    return "hsl(" + h.toFixed(0) + ",85%,48%)";
  }
  function sci(v, d) { if (v === 0) return "0"; var e = Math.floor(Math.log10(Math.abs(v))), mt = v / Math.pow(10, e); return nb(mt, d == null ? 2 : d) + " × 10<sup>" + String(e).replace("-", "−") + "</sup>"; }
  function bouton(f, lib, cb) { var c = el("button", "btn-l", lib); c.type = "button"; c.onclick = cb; f.c.appendChild(c); return c; }

  var NOUVEAUX = {
    /* Tle · loi de Coulomb */
    coulomb: function (b, o) {
      var f = cadre(b), q1 = o.q1 == null ? 2 : o.q1, q2 = o.q2 == null ? -3 : o.q2, d = o.d || 30, s = plan(f.z, 440, 150);
      curseur(f.c, "Charge q₁ (µC)", -5, 5, 0.5, q1, function (v) { q1 = v; dess(); }); curseur(f.c, "Charge q₂ (µC)", -5, 5, 0.5, q2, function (v) { q2 = v; dess(); }); curseur(f.c, "Distance d (cm)", 5, 60, 1, d, function (v) { d = v; dess(); });
      function bille(x, q) { return '<circle cx="' + x + '" cy="75" r="' + (10 + Math.abs(q) * 2.4) + '" fill="' + (q > 0 ? OR : q < 0 ? BL : GR) + '"/>' + txt(x, 80, q > 0 ? "+" : q < 0 ? "−" : "0", "#fff", "middle"); }
      function dess() {
        var F = 9e9 * Math.abs(q1 * q2) * 1e-12 / Math.pow(d / 100, 2), x1 = 220 - d * 2.6, x2 = 220 + d * 2.6, L = Math.min(70, 12 + 18 * Math.log10(1 + F * 10)), att = q1 * q2 < 0, h = trait(20, 120, 420, 120, GR, 1);
        if (q1 && q2) h += att ? fleche(x1, 75, x1 + L, 75, NU) + fleche(x2, 75, x2 - L, 75, NU) : fleche(x1, 75, x1 - L, 75, NU) + fleche(x2, 75, x2 + L, 75, NU);
        s.innerHTML = h + bille(x1, q1) + bille(x2, q2) + txt(220, 140, "d = " + d + " cm", NU, "middle");
        f.r.innerHTML = !q1 || !q2 ? "Une charge nulle : aucune force électrique." : "F = k|q₁q₂| / d² = <b>" + nb(F, F < 1 ? 3 : 1) + " N</b> · les charges " + (att ? "<b>s'attirent</b> (signes contraires)." : "<b>se repoussent</b> (même signe).") + " (k = 9 × 10⁹ SI)";
      } dess();
    },
    /* Tle · gravitation, satellites */
    satellite: function (b, o) {
      var f = cadre(b), h = o.h == null ? 800 : o.h, M = o.m || 1, s = plan(f.z, 300, 300);
      curseur(f.c, "Altitude h (km)", 200, 40000, 100, h, function (v) { h = v; dess(); }); curseur(f.c, "Masse de l'astre (× masse de la Terre)", 0.1, 5, 0.1, M, function (v) { M = v; dess(); });
      function dess() {
        var G = 6.67e-11, MT = 5.97e24 * M, R = 6.37e6, r = R + h * 1000, v = Math.sqrt(G * MT / r), T = 2 * Math.PI * r / v, g = G * MT / (r * r), ro = 40 + 105 * Math.log(r / R) / Math.log(48000 / 6370);
        s.innerHTML = '<circle cx="150" cy="150" r="' + ro.toFixed(1) + '" fill="none" stroke="' + GR + '" stroke-width="1.5" stroke-dasharray="5 5"/><circle cx="150" cy="150" r="34" fill="' + CL + '" stroke="' + BL + '" stroke-width="2.5"/>' + txt(150, 155, "astre", BL, "middle") + '<circle class="vx-fixe" cx="' + (150 + ro).toFixed(1) + '" cy="150" r="7" fill="' + OR + '"/>';
        s.setAttribute("data-r", ro.toFixed(1)); s.setAttribute("data-t", T.toFixed(0));
        f.r.innerHTML = "v = √(GM / r) = <b>" + nb(v / 1000, 2) + " km/s</b> · période T = <b>" + (T < 7200 ? nb(T / 60, 0) + " min" : nb(T / 3600, 1) + " h") + "</b> · intensité du champ à cette altitude : <b>" + nb(g, 2) + " N/kg</b>." + (Math.abs(T - 86164) < 1800 && M === 1 ? " C'est l'orbite <b>géostationnaire</b>." : "");
      } dess();
    },
    /* Tle · particule chargée entre deux plaques */
    deviation: function (b, o) {
      var f = cadre(b), U = o.u || 200, v0 = o.v0 || 2e7, s = plan(f.z, 440, 220), me = 9.1e-31, e = 1.6e-19, L = 0.1, dP = 0.04;
      curseur(f.c, "Tension entre les plaques U (V)", 0, 1000, 10, U, function (v) { U = v; dess(); }); curseur(f.c, "Vitesse d'entrée v₀ (× 10⁶ m/s)", 5, 60, 1, v0 / 1e6, function (v) { v0 = v * 1e6; dess(); });
      function y(x) { return e * U / (dP * me) * x * x / (2 * v0 * v0); }
      function dess() {
        var X = function (x) { return 40 + x / L * 300; }, Y = function (yy) { return 110 - yy / (dP / 2) * 70; }, d = "", touche = null;
        for (var i = 0; i <= 60; i++) { var xx = L * i / 60, yy = y(xx); if (yy > dP / 2) { touche = xx; break; } d += (i ? " L" : "M") + X(xx).toFixed(1) + " " + Y(yy).toFixed(1); }
        var yS = y(L), sortie = touche == null, pente = e * U * L / (dP * me * v0 * v0);
        if (sortie) d += " L" + (X(L) + 80).toFixed(1) + " " + Y(yS + pente * 0.0267).toFixed(1);
        s.innerHTML = '<rect x="40" y="30" width="300" height="8" fill="' + OR + '"/><rect x="40" y="182" width="300" height="8" fill="' + BL + '"/>' + txt(346, 40, "+", OR) + txt(346, 192, "−", BL) + trait(20, 110, 430, 110, GR, 1, true) + '<path d="' + d + '" fill="none" stroke="' + NU + '" stroke-width="2.5"/>';
        s.setAttribute("data-chemin", d);
        f.r.innerHTML = U === 0 ? "Sans tension, l'électron va tout droit : mouvement rectiligne uniforme." : sortie ? "Trajectoire <b>parabolique</b> entre les plaques, déviée vers la plaque +. Déviation à la sortie : <b>" + nb(yS * 1000, 1) + " mm</b>." : "L'électron <b>heurte la plaque positive</b> : la tension est trop forte ou la vitesse trop faible.";
      } dess();
    },
    /* Tle · particule dans un champ magnétique (force de Lorentz) */
    lorentz: function (b, o) {
      var f = cadre(b), B = o.b || 2, v = o.v || 4, proton = o.proton !== false, s = plan(f.z, 300, 260);
      curseur(f.c, "Champ B (mT)", 0.5, 10, 0.5, B, function (x) { B = x; dess(); }); curseur(f.c, "Vitesse v (× 10⁶ m/s)", 0.5, 10, 0.5, v, function (x) { v = x; dess(); });
      bouton(f, "Proton ou électron", function () { proton = !proton; dess(); });
      function dess() {
        var m = proton ? 1.67e-27 : 9.1e-31, q = 1.6e-19, R = m * v * 1e6 / (q * B * 1e-3), T = 2 * Math.PI * m / (q * B * 1e-3), rp = Math.max(18, Math.min(110, 30 + 25 * Math.log10(R * (proton ? 1 : 1836) / 0.3 + 1))), h = "";
        for (var i = 0; i < 5; i++) for (var j = 0; j < 4; j++) h += txt(30 + i * 60, 30 + j * 66, "×", "#9AA6BF", "middle");
        s.innerHTML = h + '<circle cx="150" cy="130" r="' + rp.toFixed(1) + '" fill="none" stroke="' + (proton ? OR : BL) + '" stroke-width="2.5"/><circle class="vx-fixe" cx="150" cy="' + (130 + rp).toFixed(1) + '" r="7" fill="' + (proton ? OR : BL) + '"/>';
        s.setAttribute("data-r", rp.toFixed(1)); s.setAttribute("data-sens", proton ? 1 : -1);
        f.r.innerHTML = (proton ? "Proton" : "Électron") + " : rayon R = mv / (|q|B) = <b>" + (R < 1 ? nb(R * 100, 2) + " cm" : nb(R, 2) + " m") + "</b> · période T = <b>" + sci(T) + " s</b>, indépendante de v. B est rentrant (×) ; le sens de rotation dépend du signe de la charge.";
      } dess();
    },
    /* Tle · effet photoélectrique */
    photoelec: function (b, o) {
      var M = [["Césium", 1.9], ["Potassium", 2.3], ["Sodium", 2.75], ["Zinc", 4.3], ["Cuivre", 4.7]], f = cadre(b), l = o.l || 450, k = o.metal == null ? 2 : o.metal, s = plan(f.z, 440, 200);
      curseur(f.c, "Longueur d'onde λ (nm)", 200, 750, 5, l, function (v) { l = v; dess(); });
      var w = el("label", "labo-c", "<span>Métal de la cathode</span>"), sel = el("select", "labo-sel"); M.forEach(function (x, i) { var op = el("option", null, x[0] + " (W₀ = " + nb(x[1]) + " eV)"); op.value = i; sel.appendChild(op); }); sel.value = k; sel.onchange = function () { k = +sel.value; dess(); }; w.appendChild(sel); f.c.appendChild(w);
      function dess() {
        var E = 1240 / l, W0 = M[k][1], Ec = E - W0, l0 = 1240 / W0, c = couleurOnde(l);
        s.innerHTML = '<rect x="300" y="30" width="16" height="140" fill="' + GR + '"/>' + txt(308, 190, M[k][0], NU, "middle") + '<path d="M30 60 L290 100 M30 100 L290 100 M30 140 L290 100" stroke="' + c + '" stroke-width="3" fill="none" opacity=".55"/>' + txt(30, 40, "lumière " + l + " nm", c === GR ? NU : c);
        s.setAttribute("data-ec", Ec.toFixed(3)); s.setAttribute("data-c", c);
        f.r.innerHTML = "Énergie d'un photon E = hc / λ = <b>" + nb(E, 2) + " eV</b> · seuil λ₀ = <b>" + nb(l0, 0) + " nm</b> · " + (Ec > 0 ? "électrons <b>émis</b> avec Ec max = <b>" + nb(Ec, 2) + " eV</b>." : "<b>aucun électron émis</b>, même avec une lumière très intense : λ dépasse le seuil.");
      } dess();
    },
    /* Tle · fentes d'Young */
    young: function (b, o) {
      var f = cadre(b), l = o.l || 600, a = o.a || 0.5, D = o.d || 2, s = plan(f.z, 440, 150);
      curseur(f.c, "Longueur d'onde λ (nm)", 400, 750, 5, l, function (v) { l = v; dess(); }); curseur(f.c, "Distance entre les fentes a (mm)", 0.1, 2, 0.05, a, function (v) { a = v; dess(); }); curseur(f.c, "Distance à l'écran D (m)", 0.5, 4, 0.1, D, function (v) { D = v; dess(); });
      function dess() {
        var i = l * 1e-9 * D / (a * 1e-3) * 1000, c = couleurOnde(l), h = '<rect x="20" y="30" width="400" height="70" fill="#0C1530"/>', px = 400 / 30;
        for (var x = 0; x < 400; x += 2) { var mm = (x - 200) / px, I = Math.pow(Math.cos(Math.PI * mm / i), 2); if (I > 0.03) h += '<rect x="' + (20 + x) + '" y="30" width="2.2" height="70" fill="' + c + '" opacity="' + I.toFixed(2) + '"/>'; }
        h += trait(220, 108, 220 + i * px, 108, NU, 2) + txt(220 + i * px / 2, 128, "i", NU, "middle") + txt(20, 146, "écran : 30 mm de large", GR);
        s.innerHTML = h;
        f.r.innerHTML = "Interfrange i = λD / a = <b>" + nb(i, 2) + " mm</b>. Les franges s'écartent si λ ou D augmente, se resserrent si les fentes s'écartent.";
      } dess();
    },
    /* Tle · effet Doppler */
    doppler: function (b, o) {
      var f = cadre(b), v = o.v || 30, f0 = o.f0 || 440, s = plan(f.z, 440, 200), c = 340;
      curseur(f.c, "Vitesse de la source (m/s)", 0, 300, 5, v, function (x) { v = x; dess(); }); curseur(f.c, "Fréquence émise f₀ (Hz)", 100, 1000, 10, f0, function (x) { f0 = x; dess(); });
      function dess() {
        var fa = f0 * c / (c - Math.min(v, c - 1)), fr = f0 * c / (c + v);
        s.innerHTML = trait(20, 100, 420, 100, GR, 1) + txt(420, 92, "observateur A", NU, "end") + txt(20, 92, "observateur B", NU) + '<circle class="vx-fixe" cx="220" cy="100" r="8" fill="' + OR + '"/>';
        s.setAttribute("data-v", v);
        f.r.innerHTML = "Devant la source (A) : f = f₀ c / (c − v) = <b>" + nb(fa, 0) + " Hz</b>, son plus aigu · derrière (B) : f = f₀ c / (c + v) = <b>" + nb(fr, 0) + " Hz</b>, plus grave." + (v >= c ? " La source franchit le mur du son." : "");
      } dess();
    },
    /* 1re et Tle · niveaux d'énergie de l'atome d'hydrogène */
    bohr: function (b, o) {
      var f = cadre(b), nh = o.n || 3, nb2 = o.p || 2, s = plan(f.z, 440, 240);
      curseur(f.c, "Niveau de départ n", 2, 6, 1, nh, function (v) { nh = v; dess(); }); curseur(f.c, "Niveau d'arrivée p", 1, 5, 1, nb2, function (v) { nb2 = v; dess(); });
      function E(n) { return -13.6 / (n * n); }
      function dess() {
        var h = txt(436, 232, "niveaux espacés régulièrement (énergies non à l'échelle)", GR, "end"), Yn = function (n) { return 205 - (n - 1) * 36; };
        for (var n = 1; n <= 6; n++) h += trait(40, Yn(n), 250, Yn(n), n === nh || n === nb2 ? NU : GR, n === nh || n === nb2 ? 2.5 : 1) + txt(256, Yn(n) + 5, "n = " + n + " · " + nb(E(n), 2) + " eV", NU);
        if (nh <= nb2) { s.innerHTML = h; f.r.innerHTML = "Pour une <b>émission</b>, l'électron descend : choisis p plus petit que n."; s.removeAttribute("data-l"); return; }
        var dE = E(nh) - E(nb2), l = 1240 / dE, c = couleurOnde(l);
        h += fleche(120, Yn(nh), 120, Yn(nb2) - 2, c === GR ? NU : c, 3) + '<circle class="vx-fixe" cx="120" cy="' + Yn(nb2) + '" r="6" fill="' + BL + '"/>';
        s.innerHTML = h; s.setAttribute("data-y1", Yn(nh).toFixed(1)); s.setAttribute("data-y2", Yn(nb2).toFixed(1)); s.setAttribute("data-c", c === GR ? "#6B7287" : c);
        f.r.innerHTML = "Photon émis : ΔE = <b>" + nb(dE, 2) + " eV</b>, λ = hc / ΔE = <b>" + nb(l, 0) + " nm</b> · " + (l < 380 ? "ultraviolet (série de Lyman si p = 1)." : l > 780 ? "infrarouge." : "<b>lumière visible</b> (série de Balmer, p = 2).");
      } dess();
    },
    /* Tle · noyau et désintégrations */
    noyau: function (b, o) {
      var f = cadre(b), A = o.a || 226, Z = o.z || 88, mode = o.mode || "alpha", s = plan(f.z, 440, 170), NOMS = { 6: "C", 7: "N", 19: "K", 27: "Co", 28: "Ni", 38: "Sr", 39: "Y", 53: "I", 54: "Xe", 55: "Cs", 56: "Ba", 82: "Pb", 83: "Bi", 84: "Po", 86: "Rn", 88: "Ra", 90: "Th", 91: "Pa", 92: "U" };
      curseur(f.c, "Nombre de masse A", 10, 240, 1, A, function (v) { A = v; dess(); }); curseur(f.c, "Numéro atomique Z", 5, 95, 1, Z, function (v) { Z = v; dess(); });
      [["alpha", "α"], ["moins", "β⁻"], ["plus", "β⁺"]].forEach(function (x) { bouton(f, "Désintégration " + x[1], function () { mode = x[0]; dess(); }); });
      function sym(z) { return NOMS[z] || "X"; }
      function dess() {
        if (Z >= A) { s.innerHTML = ""; f.r.innerHTML = "Un noyau compte au moins autant de nucléons que de protons : A ≥ Z."; return; }
        var A2 = mode === "alpha" ? A - 4 : A, Z2 = mode === "alpha" ? Z - 2 : mode === "moins" ? Z + 1 : Z - 1, part = mode === "alpha" ? "⁴₂He" : mode === "moins" ? "⁰₋₁e" : "⁰₊₁e";
        s.innerHTML = '<circle cx="90" cy="85" r="44" fill="' + CL + '" stroke="' + BL + '" stroke-width="2.5"/>' + txt(90, 82, A + " " + sym(Z), NU, "middle") + txt(90, 102, "Z = " + Z, BL, "middle") + fleche(150, 85, 250, 85, NU) + '<circle cx="320" cy="85" r="40" fill="#F4F8FF" stroke="' + VE + '" stroke-width="2.5"/>' + txt(320, 82, A2 + " " + sym(Z2), NU, "middle") + txt(320, 102, "Z = " + Z2, VE, "middle") + '<circle class="vx-fixe" cx="200" cy="40" r="' + (mode === "alpha" ? 9 : 5) + '" fill="' + (mode === "alpha" ? OR : BL) + '"/>' + txt(200, 22, part, NU, "middle");
        s.setAttribute("data-k", mode === "alpha" ? 9 : 5);
        f.r.innerHTML = "<b>" + A + sym(Z) + "</b> (Z = " + Z + ") → <b>" + A2 + sym(Z2) + "</b> (Z = " + Z2 + ") + " + part + " · conservation : A = " + A + " = " + A2 + " + " + (mode === "alpha" ? 4 : 0) + " et Z = " + Z + " = " + Z2 + " + " + (mode === "alpha" ? 2 : mode === "moins" ? "(−1)" : "1") + ".";
      } dess();
    },
    /* Tle chimie · estérification, équilibre et rendement */
    esterif: function (b, o) {
      var f = cadre(b), na = o.a || 1, nl = o.b || 1, K = o.k || 4, s = plan(f.z, 440, 190);
      curseur(f.c, "Acide carboxylique (mol)", 0.2, 5, 0.1, na, function (v) { na = v; dess(); }); curseur(f.c, "Alcool (mol)", 0.2, 5, 0.1, nl, function (v) { nl = v; dess(); });
      function xeq() { var A = K - 1, B = -K * (na + nl), C = K * na * nl; return A === 0 ? C / -B : (-B - Math.sqrt(B * B - 4 * A * C)) / (2 * A); }
      function dess() {
        var x = xeq(), lim = Math.min(na, nl), r = x / lim, L = [["acide", na - x, OR], ["alcool", nl - x, BL], ["ester", x, VE], ["eau", x, GR]], M = Math.max(na, nl), h = "";
        L.forEach(function (t, i) { var H = t[1] / M * 120; h += '<rect class="vx-barre" x="' + (40 + i * 100) + '" y="' + (150 - H).toFixed(1) + '" width="60" height="' + H.toFixed(1) + '" fill="' + t[2] + '"/>' + txt(70 + i * 100, 170, t[0], NU, "middle") + txt(70 + i * 100, 144 - H, nb(t[1], 2), NU, "middle"); });
        s.innerHTML = trait(30, 150, 430, 150, NU, 1.5) + h;
        f.r.innerHTML = "À l'équilibre (K = " + K + ") : <b>" + nb(x, 2) + " mol</b> d'ester · rendement <b>" + nb(100 * r, 0) + " %</b>" + (na === nl ? " : les deux tiers en proportions équimolaires." : " : l'excès d'un réactif déplace l'équilibre et améliore le rendement.") + " Réaction lente, limitée, athermique.";
      } dess();
    },
    /* Tle chimie · acides et bases : pH et domaines de prédominance */
    acidebase: function (b, o) {
      var f = cadre(b), fort = o.mode === "fort", base = !!o.base, C = o.c || 0.01, pKa = o.pka || 4.8, pH = o.ph || 6, s = plan(f.z, 440, 150);
      if (fort) { curseur(f.c, "Concentration C (mol/L) : 10 puissance", -6, 0, 0.5, Math.log10(C), function (v) { C = Math.pow(10, v); dess(); }); bouton(f, "Acide fort ou base forte", function () { base = !base; dess(); }); }
      else { curseur(f.c, "pKa du couple", 1, 13, 0.1, pKa, function (v) { pKa = v; dess(); }); curseur(f.c, "pH de la solution", 0, 14, 0.1, pH, function (v) { pH = v; dess(); }); }
      function axe(p) { return 20 + p / 14 * 400; }
      function dess() {
        var h = "";
        for (var a = 0; a < 14; a++) h += '<rect x="' + axe(a) + '" y="40" width="' + (400 / 14 + 0.5).toFixed(1) + '" height="14" fill="hsl(' + (a / 14 * 250) + ',65%,62%)"/>';
        if (fort) {
          var p = base ? 14 + Math.log10(C) : -Math.log10(C); p = Math.max(0, Math.min(14, p));
          if (C < 1e-6 * 1.01) p = 7;
          s.innerHTML = h + point(axe(p), 47, NU) + txt(axe(p), 82, "pH = " + nb(p, 1), NU, "middle");
          f.r.innerHTML = (base ? "Base forte : pH = 14 + log C = " : "Acide fort : pH = − log C = ") + "<b>" + nb(p, 1) + "</b>. Diluer 10 fois fait varier le pH d'une unité, " + (base ? "vers 7 par le haut." : "vers 7 par le bas.") + " (Formule valable pour C ≥ 10⁻⁶ mol/L.)";
          return;
        }
        var acide = 100 / (1 + Math.pow(10, pH - pKa));
        h += '<rect x="20" y="70" width="' + (axe(pKa) - 20).toFixed(1) + '" height="10" fill="' + OR + '" opacity=".75"/><rect x="' + axe(pKa).toFixed(1) + '" y="70" width="' + (420 - axe(pKa)).toFixed(1) + '" height="10" fill="' + BL + '" opacity=".75"/>' + txt(axe(pKa), 100, "pKa", NU, "middle") + txt(24, 120, "AH prédomine", OR) + txt(416, 120, "A⁻ prédomine", BL, "end") + point(axe(pH), 47, NU) + txt(axe(pH), 30, "pH", NU, "middle");
        s.innerHTML = h;
        f.r.innerHTML = "pH = pKa + log([A⁻]/[AH]) · forme acide AH : <b>" + nb(acide, 1) + " %</b>, forme basique A⁻ : <b>" + nb(100 - acide, 1) + " %</b>" + (Math.abs(pH - pKa) < 0.05 ? " : <b>pH = pKa</b>, les deux formes à égalité (zone tampon)." : Math.abs(pH - pKa) <= 1 ? " : zone tampon, le pH varie peu." : ".");
      } dess();
    },
    /* 1re · induction électromagnétique */
    induction: function (b, o) {
      var f = cadre(b), N = o.n || 200, vit = o.v || 1, s = plan(f.z, 440, 190), sens = 1;
      curseur(f.c, "Nombre de spires N", 50, 1000, 50, N, function (v) { N = v; dess(); }); curseur(f.c, "Vitesse de l'aimant", 0, 3, 0.1, vit, function (v) { vit = v; dess(); });
      bouton(f, "Retourner l'aimant", function () { sens = -sens; dess(); });
      function dess() {
        var e = N * vit * 0.004, h = "";
        for (var i = 0; i < 9; i++) h += '<ellipse cx="' + (250 + i * 12) + '" cy="80" rx="6" ry="34" fill="none" stroke="' + OR + '" stroke-width="3"/>';
        h += trait(250, 114, 250, 150, NU, 2) + trait(346, 114, 346, 150, NU, 2) + trait(250, 150, 270, 150, NU, 2) + trait(326, 150, 346, 150, NU, 2) + '<circle cx="298" cy="150" r="24" fill="#F4F8FF" stroke="' + NU + '" stroke-width="2"/>' + txt(298, 186, "galvanomètre", NU, "middle");
        h += '<g class="vx-fixe"><rect x="70" y="68" width="110" height="24" fill="' + (sens > 0 ? ROSE : BL) + '"/><rect x="125" y="68" width="55" height="24" fill="' + (sens > 0 ? BL : ROSE) + '"/>' + txt(97, 85, sens > 0 ? "N" : "S", "#fff", "middle") + txt(152, 85, sens > 0 ? "S" : "N", "#fff", "middle") + "</g>" + trait(298, 150, 298, 132, NU, 2.5);
        s.innerHTML = h; s.setAttribute("data-e", (e * sens).toFixed(3)); s.setAttribute("data-v", vit);
        f.r.innerHTML = vit === 0 ? "Aimant immobile : le flux ne varie pas, <b>aucun courant induit</b>." : "Le flux varie : f.é.m. induite e = − dΦ/dt, d'ordre <b>" + nb(e, 2) + " V</b> (proportionnelle à N et à la vitesse). Le courant induit s'oppose à la cause qui lui donne naissance (loi de Lenz) : il change de sens quand l'aimant entre ou sort.";
      } dess();
    },
    /* 1re · spectres d'émission et d'absorption */
    spectre: function (b, o) {
      var R = { H: [410, 434, 486, 656], Na: [589, 589.6], Hg: [405, 436, 546, 577, 579], He: [447, 471, 492, 501, 588, 668] }, f = cadre(b), el0 = o.el || "H", mode = o.mode || "emission", s = plan(f.z, 440, 110);
      ["H", "Na", "Hg", "He"].forEach(function (x) { bouton(f, x === "H" ? "Hydrogène" : x === "Na" ? "Sodium" : x === "Hg" ? "Mercure" : "Hélium", function () { el0 = x; dess(); }); });
      bouton(f, "Émission ou absorption", function () { mode = mode === "emission" ? "absorption" : mode === "absorption" ? "continu" : "emission"; dess(); });
      function X(l) { return 20 + (l - 380) / 400 * 400; }
      function dess() {
        var h = '<rect x="20" y="20" width="400" height="50" fill="#0C1530"/>';
        if (mode !== "emission") for (var l = 380; l < 780; l += 2) h += '<rect x="' + X(l).toFixed(1) + '" y="20" width="2.2" height="50" fill="' + couleurOnde(l) + '"/>';
        if (mode !== "continu") R[el0].forEach(function (l) { h += '<rect x="' + (X(l) - 1.5).toFixed(1) + '" y="20" width="3" height="50" fill="' + (mode === "emission" ? couleurOnde(l) : "#0C1530") + '"/>'; });
        h += txt(20, 92, "380 nm", NU) + txt(420, 92, "780 nm", NU, "end");
        s.innerHTML = h;
        f.r.innerHTML = mode === "continu" ? "<b>Spectre continu</b> : un corps chaud (filament, Soleil) émet toutes les couleurs ; plus il est chaud, plus le violet est présent." : mode === "emission" ? "<b>Spectre de raies d'émission</b> : un gaz excité n'émet que certaines longueurs d'onde, propres à l'élément : sa signature." : "<b>Spectre d'absorption</b> : le même gaz, éclairé en lumière blanche, absorbe exactement les raies qu'il sait émettre.";
      } dess();
    },
    /* 3e · machines simples : le levier */
    levier: function (b, o) {
      var f = cadre(b), F2 = o.charge || 600, d2 = o.d2 || 0.5, d1 = o.d1 || 1.5, F1 = o.f1 || 150, s = plan(f.z, 440, 200);
      curseur(f.c, "Charge à soulever (N)", 100, 1500, 50, F2, function (v) { F2 = v; dess(); }); curseur(f.c, "Bras de la charge (m)", 0.2, 1.5, 0.1, d2, function (v) { d2 = v; dess(); }); curseur(f.c, "Bras de l'effort (m)", 0.2, 2.5, 0.1, d1, function (v) { d1 = v; dess(); }); curseur(f.c, "Effort exercé (N)", 50, 1500, 10, F1, function (v) { F1 = v; dess(); });
      function dess() {
        var mE = F1 * d1, mC = F2 * d2, k = 90, a = Math.max(-14, Math.min(14, (mE - mC) / Math.max(mC, mE) * 14)), x0 = 220, xa = x0 - d2 * k, xb = x0 + d1 * k;
        s.innerHTML = '<path d="M' + (x0 - 16) + ' 170 L' + (x0 + 16) + ' 170 L' + x0 + ' 140Z" fill="' + NU + '"/>' + trait(20, 170, 420, 170, GR, 1.5) + '<g transform="rotate(' + a.toFixed(1) + " " + x0 + ' 140)">' + trait(xa - 10, 140, xb + 10, 140, OR, 6) + '<rect x="' + (xa - 20) + '" y="104" width="40" height="32" fill="' + BL + '"/>' + fleche(xb, 82, xb, 132, VE, 3) + txt(xb, 76, "effort", VE, "middle") + txt(xa, 98, "charge", BL, "middle") + "</g>";
        f.r.innerHTML = "Moment de l'effort : " + nb(mE, 0) + " N·m · moment de la charge : " + nb(mC, 0) + " N·m · " + (Math.abs(mE - mC) < 0.02 * mC ? "<b>équilibre</b> : F₁ × d₁ = F₂ × d₂." : mE > mC ? "<b>la charge se soulève</b>." : "<b>l'effort ne suffit pas</b>.") + " Effort minimal : <b>" + nb(mC / d1, 0) + " N</b>. Plus le bras de l'effort est long, moins on force.";
      } dess();
    },
    /* 3e · effet Joule, puissance et énergie électriques */
    joule: function (b, o) {
      var f = cadre(b), U = o.u || 220, R = o.r || 50, t = o.t || 2, s = plan(f.z, 300, 170);
      curseur(f.c, "Tension U (V)", 6, 240, 1, U, function (v) { U = v; dess(); }); curseur(f.c, "Résistance R (Ω)", 10, 500, 5, R, function (v) { R = v; dess(); }); curseur(f.c, "Durée d'utilisation (h)", 0.5, 10, 0.5, t, function (v) { t = v; dess(); });
      function dess() {
        var I = U / R, P = U * I, E = P * t / 1000, k = Math.min(1, P / 1500);
        s.innerHTML = '<circle cx="150" cy="70" r="' + (26 + k * 30).toFixed(1) + '" fill="' + OR2 + '" opacity="' + (0.15 + 0.5 * k).toFixed(2) + '"/><circle cx="150" cy="70" r="26" fill="#FFF3CC" stroke="' + NU + '" stroke-width="2"/><path d="M138 70 q6 -12 12 0 q6 12 12 0" fill="none" stroke="' + OR + '" stroke-width="2.5"/>' + trait(140, 96, 140, 140, NU, 3) + trait(160, 96, 160, 140, NU, 3) + txt(150, 162, "P = " + nb(P, 0) + " W", NU, "middle");
        s.setAttribute("data-k", k.toFixed(2));
        f.r.innerHTML = "I = U / R = <b>" + nb(I, 2) + " A</b> · P = U × I = <b>" + nb(P, 0) + " W</b> · énergie consommée en " + nb(t) + " h : <b>" + nb(E, 2) + " kWh</b>. Toute cette énergie devient chaleur : c'est l'effet Joule.";
      } dess();
    },
    /* 3e · électrolyse de l'eau */
    electrolyse: function (b, o) {
      var f = cadre(b), I = o.i || 1, t = o.t || 10, s = plan(f.z, 300, 220);
      curseur(f.c, "Intensité du courant (A)", 0, 3, 0.1, I, function (v) { I = v; dess(); }); curseur(f.c, "Durée (min)", 0, 30, 1, t, function (v) { t = v; dess(); });
      function dess() {
        var vH = I * t * 60 / 96500 / 2 * 24, vO = vH / 2, M = 0.5, hH = Math.min(120, vH / M * 120), hO = Math.min(120, vO / M * 120);
        s.innerHTML = '<rect x="30" y="120" width="240" height="90" fill="' + CL + '"/><rect x="80" y="40" width="40" height="140" fill="none" stroke="' + NU + '" stroke-width="2.5"/><rect x="180" y="40" width="40" height="140" fill="none" stroke="' + NU + '" stroke-width="2.5"/><rect x="82" y="42" width="36" height="' + hH.toFixed(1) + '" fill="#fff"/><rect x="182" y="42" width="36" height="' + hO.toFixed(1) + '" fill="#fff"/>' + txt(100, 34, "H₂", BL, "middle") + txt(200, 34, "O₂", OR, "middle") + txt(100, 202, "cathode −", NU, "middle") + txt(200, 202, "anode +", NU, "middle");
        s.setAttribute("data-i", I);
        f.r.innerHTML = I === 0 ? "Sans courant, rien ne se passe : l'électrolyse a besoin d'un générateur." : "2 H₂O → 2 H₂ + O₂ · dihydrogène : <b>" + nb(vH * 1000, 0) + " mL</b> · dioxygène : <b>" + nb(vO * 1000, 0) + " mL</b> : toujours <b>deux fois plus</b> de dihydrogène (Vm = 24 L/mol).";
      } dess();
    },
    /* 1re chimie · chaînes carbonées : alcanes, alcènes, alcynes */
    carbone: function (b, o) {
      var NOM = ["méth", "éth", "prop", "but", "pent", "hex", "hept", "oct", "non", "déc"], f = cadre(b), n = o.n || 4, fam = o.fam || "ane", s = plan(f.z, 440, 130);
      curseur(f.c, "Nombre d'atomes de carbone n", 1, 10, 1, n, function (v) { n = v; dess(); });
      [["ane", "Alcane"], ["ene", "Alcène"], ["yne", "Alcyne"]].forEach(function (x) { bouton(f, x[1], function () { fam = x[0]; dess(); }); });
      function dess() {
        if (fam !== "ane" && n < 2) { s.innerHTML = ""; f.r.innerHTML = "Une double ou une triple liaison relie <b>deux</b> carbones : il faut n ≥ 2."; return; }
        var H = fam === "ane" ? 2 * n + 2 : fam === "ene" ? 2 * n : 2 * n - 2, w = n > 1 ? 380 / (n - 1) : 0, h = "";
        for (var i = 0; i < n; i++) { var x = 30 + i * w, y = n > 1 ? (i % 2 ? 50 : 90) : 70; if (i) { var px = 30 + (i - 1) * w, py = (i - 1) % 2 ? 50 : 90; h += trait(px, py, x, y, NU, 2.5); if (i === 1 && fam !== "ane") { h += trait(px + 4, py - 7, x + 4, y - 7, fam === "ene" ? OR : VE, 2.5); if (fam === "yne") h += trait(px - 4, py + 7, x - 4, y + 7, VE, 2.5); } } h += '<circle cx="' + x.toFixed(1) + '" cy="' + y + '" r="6" fill="' + BL + '"/>'; }
        s.innerHTML = h + txt(220, 122, "squelette carboné (un point = un atome de carbone)", GR, "middle");
        var nom = NOM[n - 1] + (fam === "ane" ? "ane" : fam === "ene" ? (n > 3 ? "-1-ène" : "ène") : (n > 3 ? "-1-yne" : "yne"));
        f.r.innerHTML = "Formule brute <b>C" + (n > 1 ? "<sub>" + n + "</sub>" : "") + "H<sub>" + H + "</sub></b> · nom : <b>" + nom.replace("éthène", "éthène (éthylène)").replace("éthyne", "éthyne (acétylène)") + "</b> · famille C<sub>n</sub>H<sub>" + (fam === "ane" ? "2n+2" : fam === "ene" ? "2n" : "2n−2") + "</sub>" + (fam === "ane" ? ", molécule saturée." : ", molécule insaturée.");
      } dess();
    },
    /* SVT · mitose et méiose */
    division: function (b, o) {
      var Ph = o.mode === "meiose" ? [["Cellule mère 2n", "Chaque chromosome est dupliqué : deux chromatides."], ["Prophase I", "Les homologues s'apparient en tétrades : des crossing-over peuvent mélanger les allèles."], ["Métaphase I", "Les paires d'homologues se placent de part et d'autre de la plaque équatoriale."], ["Anaphase I", "Les homologues se séparent : c'est la division réductionnelle."], ["Fin de méiose I", "Deux cellules à n chromosomes, encore à deux chromatides."], ["Méiose II", "Les chromatides se séparent comme dans une mitose : quatre cellules à n chromosomes."]]
        : [["Interphase", "L'ADN est dupliqué : chaque chromosome a deux chromatides."], ["Prophase", "Les chromosomes se condensent, l'enveloppe du noyau disparaît."], ["Métaphase", "Les chromosomes s'alignent sur la plaque équatoriale."], ["Anaphase", "Les chromatides sœurs se séparent et migrent vers les pôles."], ["Télophase", "Deux noyaux se reforment, la cellule se divise : deux cellules identiques à 2n."]],
        f = cadre(b), k = 0, mei = o.mode === "meiose", s = plan(f.z, 440, 200), C = [BL, OR];
      curseur(f.c, "Phase", 0, Ph.length - 1, 1, 0, function (v) { k = v; dess(); });
      function chromo(x, y, c, doubl, r) { return '<g transform="translate(' + x + " " + y + ") rotate(" + (r || 0) + ')"><rect x="-3" y="-14" width="6" height="28" rx="3" fill="' + c + '"/>' + (doubl ? '<rect x="4" y="-14" width="6" height="28" rx="3" fill="' + c + '"/>' : "") + "</g>"; }
      function dess() {
        var h = "", ph = Ph[k][0];
        if (!mei) {
          if (k <= 1) h += '<circle cx="220" cy="100" r="80" fill="#F4F8FF" stroke="' + NU + '" stroke-width="2"/>' + (k === 0 ? '<circle cx="220" cy="100" r="40" fill="' + CL + '"/>' : "") + chromo(195, 90, C[0], true, 20) + chromo(240, 110, C[0], true, -30) + chromo(215, 120, C[1], true, 60) + chromo(250, 80, C[1], true, -10);
          else if (k === 2) { h += '<circle cx="220" cy="100" r="80" fill="#F4F8FF" stroke="' + NU + '" stroke-width="2"/>' + trait(220, 22, 220, 178, GR, 1, true); [55, 85, 115, 145].forEach(function (y, i) { h += chromo(216, y, C[i % 2], true, 90); }); }
          else if (k === 3) { h += '<ellipse cx="220" cy="100" rx="110" ry="72" fill="#F4F8FF" stroke="' + NU + '" stroke-width="2"/>'; [70, 90, 110, 130].forEach(function (y, i) { h += chromo(160, y, C[i % 2], false, 90) + chromo(280, y, C[i % 2], false, 90); }); }
          else { [120, 320].forEach(function (cx) { h += '<circle cx="' + cx + '" cy="100" r="62" fill="#F4F8FF" stroke="' + NU + '" stroke-width="2"/><circle cx="' + cx + '" cy="100" r="32" fill="' + CL + '"/>' + chromo(cx - 14, 96, C[0]) + chromo(cx + 8, 104, C[1]) + chromo(cx - 4, 110, C[0], false, 40) + chromo(cx + 16, 88, C[1], false, -30); }); }
        } else {
          var cell = function (cx, cy, r) { return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#F4F8FF" stroke="' + NU + '" stroke-width="2"/>'; };
          if (k <= 1) h += cell(220, 100, 80) + (k === 0 ? chromo(195, 90, C[0], true) + chromo(215, 92, C[1], true) + chromo(245, 110, C[0], true, 30) + chromo(225, 120, C[1], true, 30) : chromo(205, 90, C[0], true) + chromo(220, 90, C[1], true) + chromo(225, 125, C[0], true, 90) + chromo(225, 112, C[1], true, 90));
          else if (k === 2) h += cell(220, 100, 80) + trait(220, 22, 220, 178, GR, 1, true) + chromo(204, 80, C[0], true) + chromo(232, 80, C[1], true) + chromo(204, 120, C[1], true) + chromo(232, 120, C[0], true);
          else if (k === 3) h += '<ellipse cx="220" cy="100" rx="110" ry="72" fill="#F4F8FF" stroke="' + NU + '" stroke-width="2"/>' + chromo(160, 80, C[0], true) + chromo(160, 120, C[1], true) + chromo(280, 80, C[1], true) + chromo(280, 120, C[0], true);
          else if (k === 4) h += cell(120, 100, 60) + cell(320, 100, 60) + chromo(112, 100, C[0], true) + chromo(132, 100, C[1], true, 30) + chromo(312, 100, C[1], true) + chromo(332, 100, C[0], true, 30);
          else [[60, 1], [160, 0], [280, 1], [380, 0]].forEach(function (p, i) { h += cell(p[0], 100, 40) + chromo(p[0] - 6, 100, C[i % 2]) + chromo(p[0] + 8, 100, C[(i + 1) % 2], false, 25); });
        }
        s.innerHTML = h;
        f.r.innerHTML = "<b>" + ph + "</b> : " + Ph[k][1];
      } dess();
    },
    /* SVT · effet de serre et bilan radiatif */
    effetserre: function (b, o) {
      var f = cadre(b), co2 = o.co2 || 420, alb = o.albedo || 30, s = plan(f.z, 440, 220);
      curseur(f.c, "CO₂ dans l'atmosphère (ppm)", 0, 1200, 10, co2, function (v) { co2 = v; dess(); }); curseur(f.c, "Albédo de la Terre (%)", 10, 60, 1, alb, function (v) { alb = v; dess(); });
      function dess() {
        var S = 1361, sig = 5.67e-8, eps = Math.min(0.95, 0.62 + 0.105 * Math.log(1 + co2 / 280)), T0 = Math.pow(S * (1 - alb / 100) / (4 * sig), 0.25), T = Math.pow(S * (1 - alb / 100) / (4 * sig * (1 - eps / 2)), 0.25), Tc = T - 273.15;
        s.innerHTML = '<rect x="0" y="170" width="440" height="50" fill="#CDB892"/><rect x="0" y="40" width="440" height="' + (20 + eps * 30).toFixed(0) + '" fill="' + CL + '" opacity=".8"/>' + txt(10, 34, "atmosphère", BL) + fleche(70, 10, 120, 168, OR2, 4) + fleche(150, 168, 190, 20, OR, 2) + txt(196, 26, "réfléchi " + alb + " %", OR) + txt(300, 196, "sol : " + nb(Tc, 1) + " °C", NU, "middle");
        s.setAttribute("data-eps", eps.toFixed(2));
        f.r.innerHTML = "Sans effet de serre, la surface serait à <b>" + nb(T0 - 273.15, 0) + " °C</b>. Avec " + co2 + " ppm de CO₂ : <b>" + nb(Tc, 1) + " °C</b> (modèle scolaire à une couche). Plus de CO₂ : l'atmosphère renvoie davantage d'infrarouge vers le sol, qui se réchauffe.";
      } dess();
    },
    /* SVT · transcription et traduction */
    traduction: function (b, o) {
      var CODE = { AUG: "Met", UUU: "Phe", UUC: "Phe", GGC: "Gly", GGA: "Gly", GCU: "Ala", GCA: "Ala", AAA: "Lys", AAG: "Lys", UGG: "Trp", CAU: "His", GAA: "Glu", GAU: "Asp", UCU: "Ser", CCA: "Pro", ACU: "Thr", UAA: "STOP", UAG: "STOP", UGA: "STOP", GUU: "Val", CUU: "Leu", UAU: "Tyr", UGU: "Cys", AGA: "Arg", CAA: "Gln", AAU: "Asn", AUU: "Ile" },
        f = cadre(b), adn = (o.adn || "TACAAACCGCGATTTACT").split(""), k = 6, mut = -1, s = plan(f.z, 460, 170), COMP = { A: "U", T: "A", G: "C", C: "G" };
      curseur(f.c, "Avancée du ribosome (codons lus)", 0, adn.length / 3, 1, k, function (v) { k = v; dess(); });
      bouton(f, "Provoquer une mutation", function () { var i = 4 + Math.floor(Math.random() * (adn.length - 6)); mut = i; var B = ["A", "T", "G", "C"].filter(function (x) { return x !== adn[i]; }); adn[i] = B[Math.floor(Math.random() * 3)]; dess(); });
      function dess() {
        var arn = adn.map(function (x) { return COMP[x]; }), w = 420 / adn.length, h = "", prot = [];
        adn.forEach(function (x, i) { h += txt(30 + i * w, 30, x, i === mut ? ROSE : NU, "middle"); h += txt(30 + i * w, 62, arn[i], i === mut ? ROSE : BL, "middle"); });
        for (var c = 0; c < adn.length / 3; c++) { var co = arn.slice(c * 3, c * 3 + 3).join(""), aa = CODE[co] || "?"; if (c < k) { prot.push(aa); h += '<rect x="' + (22 + c * 3 * w).toFixed(1) + '" y="96" width="' + (3 * w - 6).toFixed(1) + '" height="26" rx="13" fill="' + (aa === "STOP" ? GR : c % 2 ? VE : OR) + '"/>' + txt(19 + (c * 3 + 1.5) * w, 114, aa, "#fff", "middle"); if (aa === "STOP") break; } }
        h += '<g class="vx-fixe"><rect x="' + (18 + Math.min(k, adn.length / 3 - 1) * 3 * w).toFixed(1) + '" y="44" width="' + (3 * w).toFixed(1) + '" height="26" rx="8" fill="none" stroke="' + NU + '" stroke-width="2"/></g>' + txt(230, 160, "en haut le brin transcrit de l'ADN, dessous l'ARNm, puis la chaîne d'acides aminés", GR, "middle");
        s.innerHTML = h;
        f.r.innerHTML = "Protéine : <b>" + (prot.join(" – ") || "rien encore") + "</b>. Chaque codon de trois nucléotides de l'ARNm désigne un acide aminé ; AUG ouvre la lecture, UAA, UAG et UGA la ferment." + (mut >= 0 ? " Une base a muté (en rose) : compare la protéine obtenue." : "");
      } dess();
    },
    /* SVT · fonctionnement de la synapse */
    synapse: function (b, o) {
      var f = cadre(b), fq = o.f || 40, drogue = 0, s = plan(f.z, 440, 200), D = [["aucune substance", 1, 1], ["curare (bloque les récepteurs)", 1, 0], ["morphine ou alcool (freine la libération)", 0.4, 1], ["cocaïne (empêche la recapture)", 1, 1.8]];
      curseur(f.c, "Fréquence des potentiels d'action (Hz)", 0, 100, 5, fq, function (v) { fq = v; dess(); });
      var w = el("label", "labo-c", "<span>Substance présente</span>"), sel = el("select", "labo-sel"); D.forEach(function (x, i) { var op = el("option", null, x[0]); op.value = i; sel.appendChild(op); }); sel.onchange = function () { drogue = +sel.value; dess(); }; w.appendChild(sel); f.c.appendChild(w);
      function dess() {
        var lib = fq * D[drogue][1], rep = Math.min(100, lib * D[drogue][2] * 1.4), seuil = 40;
        s.innerHTML = '<path d="M20 30 L200 30 Q250 30 250 90 Q250 150 200 150 L20 150Z" fill="' + CL + '" stroke="' + BL + '" stroke-width="2"/><path d="M420 30 L300 30 Q280 90 300 150 L420 150Z" fill="#F4F8FF" stroke="' + VE + '" stroke-width="2"/>' + txt(100, 95, "neurone présynaptique", BL, "middle") + txt(360, 95, "postsynaptique", VE, "middle") + '<rect x="292" y="' + (180 - rep * 0.3).toFixed(1) + '" width="120" height="' + (rep * 0.3).toFixed(1) + '" fill="' + (rep >= seuil ? VE : GR) + '"/>' + txt(352, 196, rep >= seuil ? "message transmis" : "sous le seuil", NU, "middle");
        s.setAttribute("data-lib", lib.toFixed(1)); s.setAttribute("data-rec", D[drogue][2]);
        f.r.innerHTML = "Le message nerveux est codé en <b>fréquence</b> : plus de potentiels d'action, plus de neurotransmetteur libéré dans la fente. Effet postsynaptique : <b>" + nb(rep, 0) + " %</b>" + (rep >= seuil ? ", le neurone suivant émet à son tour." : ", trop faible pour déclencher un message.") + (drogue ? " " + D[drogue][0].replace(/^[^(]*\(/, "La substance ").replace(")", ".") : "");
      } dess();
    },
    /* SVT · respiration et fermentation chez la levure */
    levure: function (b, o) {
      var f = cadre(b), ox = o.o2 == null ? 100 : o.o2, g = o.g || 10, s = plan(f.z, 440, 190);
      curseur(f.c, "Dioxygène disponible (%)", 0, 100, 5, ox, function (v) { ox = v; dess(); }); curseur(f.c, "Glucose (mmol)", 1, 20, 1, g, function (v) { g = v; dess(); });
      function dess() {
        var r = ox / 100, gR = g * r, gF = g - gR, atp = gR * 36 + gF * 2, eth = gF * 2, co2 = gR * 6 + gF * 2, L = [["ATP", atp, OR, 380], ["CO₂", co2, BL, 130], ["éthanol", eth, VE, 50]], h = trait(30, 160, 430, 160, NU, 1.5);
        L.forEach(function (t, i) { var H = Math.min(130, t[1] / t[3] * 130); h += '<rect x="' + (60 + i * 130) + '" y="' + (160 - H).toFixed(1) + '" width="70" height="' + H.toFixed(1) + '" fill="' + t[2] + '"/>' + txt(95 + i * 130, 178, t[0], NU, "middle") + txt(95 + i * 130, 154 - H, nb(t[1], 0), NU, "middle"); });
        s.innerHTML = h; s.setAttribute("data-co2", co2.toFixed(0));
        f.r.innerHTML = (r === 1 ? "<b>Respiration</b> seule : " : r === 0 ? "<b>Fermentation alcoolique</b> seule : " : "Respiration et fermentation à la fois : ") + "<b>" + nb(atp, 0) + " ATP</b> pour " + g + " mmol de glucose. Bilan par glucose : 36 ATP par respiration (oxydation complète en CO₂ et H₂O), 2 ATP seulement par fermentation (il reste de l'éthanol, encore riche en énergie).";
      } dess();
    },
    /* SVT · le VIH : lymphocytes T4 et charge virale au fil des années */
    vih: function (b, o) {
      var f = cadre(b), t = o.t == null ? 6 : o.t, tr = o.tr || 0, s = plan(f.z, 440, 260), DEB = [Infinity, 1, 7], NOMS = ["aucun traitement", "antirétroviraux dès le dépistage (an 1)", "antirétroviraux tardifs (an 7)"];
      curseur(f.c, "Temps écoulé depuis la contamination (années)", 0, 12, 0.25, t, function (v) { t = v; dess(); });
      var w = el("label", "labo-c", "<span>Traitement</span>"), sel = el("select", "labo-sel"); NOMS.forEach(function (x, i) { var q = el("option", null, x); q.value = i; sel.appendChild(q); }); sel.value = tr; sel.onchange = function () { tr = +sel.value; dess(); }; w.appendChild(sel); f.c.appendChild(w);
      function cd4b(x) { return x < 0.25 ? 1000 - 1600 * x : x < 0.5 ? 600 + 1200 * (x - 0.25) : 900 - 65 * (x - 0.5); }
      function cvb(x) { return x < 0.15 ? 2 + 30 * x : x < 0.5 ? 6.5 - 7.1 * (x - 0.15) : 4 + Math.max(0, x - 7) * 0.3; }
      function cd4(x) { var d = DEB[tr]; return x <= d ? cd4b(x) : cd4b(d) + (850 - cd4b(d)) * (1 - Math.exp(-(x - d) / 2)); }
      function cv(x) { var d = DEB[tr]; return x <= d ? cvb(x) : cvb(d) - (cvb(d) - 1.3) * Math.min(1, (x - d) / 0.5); }
      function dess() {
        var R = repere(s, 440, 260, 0, 12, 0, 1200), h = R.base, a = "", c = "", i, x;
        for (i = 0; i <= 120; i++) { x = i / 10; a += (i ? " L" : "M") + R.x(x).toFixed(1) + " " + R.y(cd4(x)).toFixed(1); c += (i ? " L" : "M") + R.x(x).toFixed(1) + " " + R.y(cv(x) / 7 * 1200).toFixed(1); }
        h += trait(R.x(0), R.y(200), R.x(12), R.y(200), ROSE, 1.5, true) + txt(R.x(12), R.y(200) - 6, "seuil du stade sida : 200 T4/mm³", ROSE, "end");
        h += '<path d="' + a + '" fill="none" stroke="' + BL + '" stroke-width="3"/><path d="' + c + '" fill="none" stroke="' + OR + '" stroke-width="2.5"/>';
        h += txt(R.x(0.3), 26, "lymphocytes T4 (par mm³)", BL) + txt(R.x(6.2), 26, "charge virale (échelle log)", OR);
        h += '<g class="vx-fixe">' + trait(R.x(t), R.y(0), R.x(t), R.y(1200), NU, 1.5, true) + point(R.x(t), R.y(cd4(t)), BL) + point(R.x(t), R.y(cv(t) / 7 * 1200), OR) + "</g>" + txt(R.x(12), 252, "années", GR, "end");
        s.innerHTML = h;
        var n = cd4(t), v = cv(t), ph = tr && t > DEB[tr] ? (v < 1.7 ? "sous traitement, la charge virale est <b>indétectable</b>" : "le traitement fait chuter la charge virale") : t < 0.5 ? "<b>primo-infection</b> : le virus se multiplie très vite, les T4 chutent puis remontent" : n < 200 ? "<b>stade sida</b> : les défenses s'effondrent, les maladies opportunistes s'installent" : "<b>phase asymptomatique</b> : aucun signe, mais le virus détruit les T4 en silence";
        f.r.innerHTML = "À " + nb(t) + " an" + (t >= 2 ? "s" : "") + " : <b>" + nb(n, 0) + " T4/mm³</b> (normal : environ 1 000) · charge virale ≈ 10<sup>" + nb(v, 1) + "</sup> copies/mL. " + ph.charAt(0).toUpperCase() + ph.slice(1) + ".";
      } dess();
    },
    /* SVT · mémoire immunitaire : réponse primaire et secondaire */
    memoire: function (b, o) {
      var f = cadre(b), j2 = o.j == null ? 40 : o.j, s = plan(f.z, 440, 260);
      curseur(f.c, "Jour du second contact avec l'antigène", 20, 80, 1, j2, function (v) { j2 = v; dess(); });
      function ac(d) { var p = d < 5 ? 0 : 10 * Math.exp(-Math.pow((d - 14) / 5, 2)) + (d > 14 ? 1.5 * Math.exp(-(d - 14) / 25) : 0), q = d < j2 + 2 ? 0 : 100 * Math.exp(-Math.pow((d - j2 - 7) / 5, 2)) + (d > j2 + 7 ? 30 * Math.exp(-(d - j2 - 7) / 40) : 0); return p + q; }
      function dess() {
        var R = repere(s, 440, 260, 0, 100, 0, 110), h = R.base, d = "", i;
        for (i = 0; i <= 200; i++) d += (i ? " L" : "M") + R.x(i / 2).toFixed(1) + " " + R.y(Math.min(110, ac(i / 2))).toFixed(1);
        h += '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>';
        h += fleche(R.x(0), 40, R.x(0), R.y(0) - 4, OR, 2) + txt(R.x(0) + 6, 38, "1er contact", OR) + '<g class="vx-fixe">' + fleche(R.x(j2), 40, R.x(j2), R.y(0) - 4, OR, 2) + "</g>" + txt(R.x(j2) + 6, 38, "2e contact", OR);
        h += txt(R.x(1), 22, "anticorps dans le sang", BL) + txt(R.x(100), 252, "jours", GR, "end");
        s.innerHTML = h;
        f.r.innerHTML = "Réponse primaire : anticorps après environ <b>5 jours</b>, en faible quantité. Réponse secondaire : délai d'environ <b>2 jours</b>, quantité <b>dix fois plus grande</b> et plus durable. Les lymphocytes mémoire formés au premier contact expliquent la différence : c'est le principe du vaccin et de son rappel.";
      } dess();
    },
    /* SVT · énergie solaire reçue selon la latitude et la saison */
    insolation: function (b, o) {
      var f = cadre(b), la = o.lat == null ? 4 : o.lat, sa = o.saison || 0, s = plan(f.z, 440, 230), DEC = [0, 23.44, -23.44], NOMS = ["équinoxe (mars, septembre)", "solstice de juin", "solstice de décembre"];
      curseur(f.c, "Latitude (°, + au nord)", -90, 90, 1, la, function (v) { la = v; dess(); });
      var w = el("label", "labo-c", "<span>Date</span>"), sel = el("select", "labo-sel"); NOMS.forEach(function (x, i) { var q = el("option", null, x); q.value = i; sel.appendChild(q); }); sel.value = sa; sel.onchange = function () { sa = +sel.value; dess(); }; w.appendChild(sel); f.c.appendChild(w);
      function dess() {
        var de = DEC[sa], hs = 90 - Math.abs(la - de), k = Math.max(0, Math.sin(hs * Math.PI / 180)), a = (la - de) * Math.PI / 180, cx = 190, cy = 115, r = 88, px = cx - r * Math.cos(a), py = cy - r * Math.sin(a), e = (-de) * Math.PI / 180, h = "";
        h += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + CL + '" stroke="' + BL + '" stroke-width="2"/>';
        h += trait(cx - r * Math.cos(e), cy - r * Math.sin(e), cx + r * Math.cos(e), cy + r * Math.sin(e), BL, 1.2, true) + txt(cx + r * Math.cos(e) + 6, cy + r * Math.sin(e) + 4, "équateur", BL);
        h += '<path d="M' + cx + " " + cy + " L" + cx + " " + (cy + r) + " A" + r + " " + r + " 0 0 0 " + cx + " " + (cy - r) + 'Z" fill="' + NU + '" opacity=".12"/>';
        if (Math.cos(a) > 0.02) {
          var L = Math.min(150, 26 / Math.cos(a)), tx = Math.sin(a), ty = -Math.cos(a);
          h += '<g class="vx-fixe">' + fleche(10, py - 13, px - 6, py - 13, OR, 2) + fleche(10, py + 13, px - 4, py + 13, OR, 2) + "</g>";
          h += trait(px - tx * L / 2, py - ty * L / 2, px + tx * L / 2, py + ty * L / 2, OR, 5);
        }
        h += point(px, py, NU) + '<rect x="370" y="30" width="34" height="170" fill="#EEF1F6"/><rect x="370" y="' + (200 - 170 * k).toFixed(1) + '" width="34" height="' + (170 * k).toFixed(1) + '" fill="' + OR2 + '"/>' + txt(387, 220, nb(k * 100, 0) + " %", NU, "middle");
        s.innerHTML = h;
        var lieu = Math.abs(la - 4) < 1 ? " (Douala)" : Math.abs(la - 9) < 1 ? " (Garoua)" : Math.abs(la - 12) < 1 ? " (Kousséri)" : "";
        f.r.innerHTML = hs <= 0 ? "À " + la + "°" + lieu + ", le Soleil ne se lève pas ce jour-là : <b>nuit polaire</b>, aucune énergie reçue." : "À " + la + "°" + lieu + ", le Soleil culmine à <b>" + nb(hs, 0) + "°</b> au-dessus de l'horizon. Le même faisceau de rayons s'étale sur une surface " + nb(1 / k, 2) + " fois plus grande : chaque m² reçoit <b>" + nb(k * 100, 0) + " %</b> de l'énergie d'une surface face au Soleil." + (Math.abs(hs - 90) < 1 ? " Soleil au <b>zénith</b>." : "");
      } dess();
    },
    /* Chimie · oxydation ménagée des alcools et tests des composés carbonylés */
    alcools: function (b, o) {
      var A = [["éthanol", "primaire", "CH₃–CH₂–OH", "éthanal CH₃–CHO", "acide éthanoïque CH₃–COOH"], ["propan-1-ol", "primaire", "CH₃–CH₂–CH₂–OH", "propanal CH₃–CH₂–CHO", "acide propanoïque CH₃–CH₂–COOH"], ["propan-2-ol", "secondaire", "CH₃–CHOH–CH₃", "propanone CH₃–CO–CH₃"], ["butan-2-ol", "secondaire", "CH₃–CHOH–CH₂–CH₃", "butanone CH₃–CO–CH₂–CH₃"], ["2-méthylpropan-2-ol", "tertiaire", "(CH₃)₃C–OH"]],
        f = cadre(b), i = o.alcool || 0, q = o.ox == null ? 1 : o.ox, s = plan(f.z, 440, 210);
      var w = el("label", "labo-c", "<span>Alcool</span>"), sel = el("select", "labo-sel"); A.forEach(function (x, k) { var op = el("option", null, x[0] + " (" + x[1] + ")"); op.value = k; sel.appendChild(op); }); sel.value = i; sel.onchange = function () { i = +sel.value; dess(); }; w.appendChild(sel); f.c.appendChild(w);
      curseur(f.c, "Dichromate acidifié : 0 aucun, 1 en défaut, 2 en excès", 0, 2, 1, q, function (v) { q = v; dess(); });
      function dess() {
        var a = A[i], cl = a[1], p = !q || cl === "tertiaire" ? null : cl === "secondaire" ? a[3] : q === 1 ? a[3] : a[4], ald = p && cl === "primaire" && q === 1, cet = p && cl === "secondaire", aci = p && q === 2 && cl === "primaire",
          coul = !q ? "#EEF3FB" : !p ? "#E8892B" : q === 2 ? "#5E9A4E" : "#3E8E5E",
          T = [["DNPH", ald || cet, "#E9A23B", "précipité jaune-orangé"], ["Fehling", ald, "#B5452B", "précipité rouge brique"], ["Schiff", ald, "#D45B9A", "coloration rose"], ["BBT", aci, "#E2C23A", "jaune : milieu acide"]], h = "";
        h += '<path d="M60 30 L60 170 Q60 192 82 192 Q104 192 104 170 L104 30" fill="none" stroke="' + NU + '" stroke-width="2.5"/><path d="M62 90 L62 170 Q62 190 82 190 Q102 190 102 170 L102 90Z" fill="' + coul + '"/>' + txt(82, 22, "tube", GR, "middle");
        h += txt(130, 46, a[0] + " : " + a[2], NU) + fleche(130, 70, 180, 70, OR, 2) + txt(190, 75, p || (q ? "pas de réaction" : "rien n'est ajouté"), p ? BL : GR);
        T.forEach(function (t, k) { var x = 150 + k * 72; h += '<circle cx="' + x + '" cy="140" r="20" fill="' + (t[1] ? t[2] : "#EEF1F6") + '"/>' + txt(x, 178, t[0], NU, "middle"); });
        s.innerHTML = h;
        var pos = T.filter(function (t) { return t[1]; }).map(function (t) { return t[0] + " : " + t[3]; });
        f.r.innerHTML = !q ? "Ajoute l'oxydant pour lancer l'oxydation ménagée." : cl === "tertiaire" ? "Un alcool <b>tertiaire</b> ne subit pas d'oxydation ménagée : le dichromate reste <b>orange</b>." : "Le dichromate (orange) est réduit en ions Cr³⁺ (<b>vert</b>). Alcool " + cl + " → <b>" + p + "</b>." + (cl === "primaire" ? (q === 1 ? " Avec un oxydant en excès, l'aldéhyde s'oxyderait à son tour en acide carboxylique." : " En excès, l'oxydation va jusqu'à l'acide carboxylique.") : "") + " Tests positifs : " + (pos.length ? pos.join(" ; ") : "aucun") + ".";
      } dess();
    },
    /* Maths 1re · polynôme de degré 3 : racines, factorisation, signe */
    polynome: function (b, o) {
      var f = cadre(b), C = o.coef || [1, -2, -1, 2], s = plan(f.z, 440, 300), N = ["a (x³)", "b (x²)", "c (x)", "d"];
      N.forEach(function (n, k) { curseur(f.c, "Coefficient " + n, k ? -6 : -3, k ? 6 : 3, 0.5, C[k], function (v) { C[k] = v; dess(); }); });
      function P(x) { return ((C[0] * x + C[1]) * x + C[2]) * x + C[3]; }
      function racines() {
        var r = [], i, x0, x1, A = 3 * C[0], B = 2 * C[1], D = B * B - 4 * A * C[2];
        for (i = 0; i < 1600; i++) { x0 = -8 + i / 100; x1 = x0 + 0.01; var p0 = P(x0), p1 = P(x1); if (p0 === 0) r.push(x0); else if (p0 * p1 < 0) { for (var k = 0; k < 50; k++) { var m = (x0 + x1) / 2; if (P(x0) * P(m) <= 0) x1 = m; else x0 = m; } r.push((x0 + x1) / 2); } }
        if (A && D >= 0) [(-B - Math.sqrt(D)) / (2 * A), (-B + Math.sqrt(D)) / (2 * A)].forEach(function (z) { if (Math.abs(P(z)) < 1e-7 && !r.some(function (y) { return Math.abs(y - z) < 1e-3; })) r.push(z + 1e-12); });
        r.sort(function (u, v) { return u - v; });
        return r.filter(function (z, k) { return !k || Math.abs(z - r[k - 1]) > 1e-4; });
      }
      function dess() {
        var R = repere(s, 440, 300, -4, 4, -10, 10), h = R.base, d = "", i, x, r = racines(), dbl = [];
        for (i = 0; i <= 200; i++) { x = -4 + i / 25; d += (i ? " L" : "M") + R.x(x).toFixed(1) + " " + R.y(Math.max(-11, Math.min(11, P(x)))).toFixed(1); }
        h += '<path d="' + d + '" fill="none" stroke="' + BL + '" stroke-width="3"/>' + txt(R.x(4), R.y(0) - 6, "x", GR, "end");
        r.forEach(function (z) { var dd = (3 * C[0] * z + 2 * C[1]) * z + C[2]; if (Math.abs(dd) < 1e-5) dbl.push(z); if (z >= -4 && z <= 4) h += point(R.x(z), R.y(0), OR); });
        s.innerHTML = h;
        var fx = function (z) { return nb(Math.abs(z) < 1e-9 ? 0 : z, 2); }, signe = [], bornes = [-Infinity].concat(r, [Infinity]);
        for (i = 0; i < bornes.length - 1; i++) { var lo = bornes[i], hi = bornes[i + 1], m = !isFinite(lo) ? hi - 1 : !isFinite(hi) ? lo + 1 : (lo + hi) / 2; if (!isFinite(lo) && !isFinite(hi)) m = 0; signe.push((isFinite(lo) ? "après " + fx(lo) : "avant " + (isFinite(hi) ? fx(hi) : "")) + " : " + (P(m) > 0 ? "+" : "−")); }
        var ent = r.filter(function (z) { return Math.abs(z - Math.round(z)) < 1e-6; });
        f.r.innerHTML = (!C[0] ? "a = 0 : ce n'est plus un polynôme de degré 3. " : "") + (r.length ? "Racine" + (r.length > 1 ? "s" : "") + " : <b>" + r.map(fx).join(" ; ") + "</b>" + (dbl.length ? " (dont une racine <b>double</b> : la courbe touche l'axe sans le traverser)" : "") + "." : "Aucune racine réelle dans la fenêtre.") + (ent.length && C[0] ? " P(" + fx(ent[0]) + ") = 0, donc P(x) se factorise par (x " + (ent[0] < 0 ? "+ " + fx(-ent[0]) : "− " + fx(ent[0])) + ")." : "") + " Signe de P : " + signe.join(" ; ") + ".";
      } dess();
    },
    /* SVT · chronologie relative : superposition, recoupement, discordance */
    strates: function (b, o) {
      var f = cadre(b), n = o.n || 5, ev = o.ev || 0, s = plan(f.z, 440, 230), NOMS = ["aucun", "une faille", "un filon de magma", "un plissement suivi d'une érosion"], CO = ["#D8C28E", "#B9C7D9", "#C9A98A", "#E3D7B4", "#A9BFA2"], L = ["A", "B", "C", "D", "E"], id = "st" + Math.floor(Math.random() * 1e6);
      curseur(f.c, "Couches déposées", 1, 5, 1, n, function (v) { n = v; dess(); });
      var w = el("label", "labo-c", "<span>Événement après la couche C</span>"), sel = el("select", "labo-sel"); NOMS.forEach(function (x, i) { var q = el("option", null, x); q.value = i; sel.appendChild(q); }); sel.value = ev; sel.onchange = function () { ev = +sel.value; dess(); }; w.appendChild(sel); f.c.appendChild(w);
      function dess() {
        var H = 28, y0 = 200, h = "", k, e = n >= 3 ? ev : 0, ordre = [];
        for (k = 0; k < n; k++) {
          var bas = y0 - k * H, haut = bas - H, plie = e === 3 && k < 3;
          if (plie) h += '<path clip-path="url(#' + id + ')" d="M20 ' + (bas + 4) + " Q120 " + (bas - 40) + " 220 " + (bas + 4) + " T420 " + (bas + 4) + " L420 " + (haut + 4) + " Q320 " + (haut + 48) + " 220 " + (haut + 4) + " T20 " + (haut + 4) + 'Z" fill="' + CO[k] + '" stroke="' + NU + '" stroke-width="1"/>';
          else if (e === 1 && k < 3) { var xb = 250 - k * 24, xt = xb - 24; h += '<path d="M20 ' + bas + " L" + xb + " " + bas + " L" + xt + " " + haut + " L20 " + haut + 'Z" fill="' + CO[k] + '" stroke="' + NU + '" stroke-width="1"/><path d="M' + (xb + 15) + " " + (bas + 18) + " L420 " + (bas + 18) + " L420 " + (haut + 18) + " L" + (xt + 15) + " " + (haut + 18) + 'Z" fill="' + CO[k] + '" stroke="' + NU + '" stroke-width="1"/>'; }
          else h += (e === 1 && k === 3 ? '<path d="M178 ' + bas + " L420 " + bas + " L420 " + (bas + 18) + " L193 " + (bas + 18) + 'Z" fill="' + CO[3] + '"/>' : "") + '<rect x="20" y="' + haut + '" width="400" height="' + H + '" fill="' + CO[k] + '" stroke="' + NU + '" stroke-width="1"/>';
          h += txt(30, (e === 3 && k < 3 ? bas - 4 : bas - 9), L[k], NU);
          ordre.push(L[k]); if (k === 2 && e) ordre.push(NOMS[e].replace(/^une? /, "").replace(" suivi d'une ", " puis "));
        }
        if (e === 1) h += trait(266, y0 + 18, 178, y0 - 3 * H, ROSE, 3) + txt(268, y0 - 3 * H + 14, "faille", ROSE);
        if (e === 2) h += '<path d="M300 ' + (y0 + 20) + " L318 " + (y0 + 20) + " L314 " + (y0 - 3 * H) + " L304 " + (y0 - 3 * H) + 'Z" fill="#4A3F3A"/>' + txt(324, y0 - 70, "filon", NU);
        if (e === 3) h += '<clipPath id="' + id + '"><rect x="20" y="' + (y0 - 3 * H) + '" width="400" height="' + (3 * H + 30) + '"/></clipPath>' + trait(20, y0 - 3 * H, 420, y0 - 3 * H, ROSE, 2.5) + txt(416, y0 - 3 * H - 4, "surface d'érosion", ROSE, "end");
        s.innerHTML = h + trait(20, y0 + 22, 420, y0 + 22, GR, 1);
        f.r.innerHTML = "Du plus ancien au plus récent : <b>" + ordre.join(" → ") + "</b>. " + (e === 1 ? "La faille coupe A, B et C : elle leur est postérieure (principe de recoupement). Si D la recouvre sans être cassée, la faille est antérieure à D." : e === 2 ? "Le filon traverse les couches qu'il recoupe : il est plus récent qu'elles. Une couche qu'il ne traverse pas s'est déposée après lui." : e === 3 ? "A, B et C ont été plissées puis rabotées par l'érosion ; D repose dessus à plat : c'est une <b>discordance</b>, qui marque une longue interruption." : "Sans déformation, chaque couche est plus récente que celle qu'elle recouvre : c'est le principe de <b>superposition</b>.");
      } dess();
    },
    /* SVT Tle · le cycle sexuel de la femme : hormones et utérus */
    /* ── Lot 4 (23/12/2026) : tectonique, cœur et pression, géographie ── */
    /* Coupe d'une subduction : la profondeur des foyers se lit au-dessus de la plaque (tangente du pendage). */
    subduction: function (b, o) {
      var f = cadre(b), a = o.angle || 27, v = o.v || 7, t = o.t || 5, s = plan(f.z, 440, 250), id = "sb" + Math.floor(Math.random() * 1e6);
      curseur(f.c, "Vitesse de convergence (cm/an)", 2, 12, 0.5, v, function (x) { v = x; dess(); });
      curseur(f.c, "Pendage de la plaque (°)", 15, 60, 1, a, function (x) { a = x; dess(); });
      curseur(f.c, "Durée (millions d'années)", 0, 10, 0.5, t, function (x) { t = x; dess(); });
      function dess() {
        var r = a * Math.PI / 180, X0 = 110, Y0 = 62, K = 0.42, km = v * t * 10, L = 90 + km, ux = Math.cos(r), uy = Math.sin(r), e = 16, xb = X0 + ux * L * K, yb = Y0 + uy * L * K, d = L * uy, xv = X0 + 100 / Math.tan(r) * K, fond = d >= 100, h = "";
        h += '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D99A6C"/><stop offset="1" stop-color="#B4573A"/></linearGradient><clipPath id="' + id + 'c"><rect x="0" y="0" width="440" height="250" rx="12"/></clipPath></defs><g clip-path="url(#' + id + 'c)">';
        h += '<rect width="440" height="250" fill="#EAF3FA"/><rect y="62" width="440" height="190" fill="url(#' + id + ')"/>';
        h += '<path d="M0 48 H' + (X0 - 8) + ' L' + X0 + ' 62 H0Z" fill="#7FB6DA"/>';
        h += '<path d="M' + X0 + ' 62 C' + (X0 + 14) + ' 52 ' + (X0 + 26) + ' 44 ' + (X0 + 46) + ' 42 H440 V88 H' + Math.min(440, X0 + 30 / Math.tan(r)).toFixed(0) + 'Z" fill="#B7A27C"/><path d="M' + (X0 + 20) + ' 49 C' + (X0 + 28) + ' 44 ' + (X0 + 34) + ' 42 ' + (X0 + 46) + ' 42 H440 V47 H' + (X0 + 46) + 'Z" fill="#7FA66A"/>';
        h += '<path d="M0 62 H' + X0 + ' L' + xb.toFixed(1) + " " + yb.toFixed(1) + " l" + (-uy * e).toFixed(1) + " " + (ux * e).toFixed(1) + " L" + (X0 - Math.tan(r / 2) * e).toFixed(1) + " " + (62 + e) + ' H0Z" fill="#34566E"/>';
        for (var q = 30; q < L - 8; q += 38) h += '<circle cx="' + (X0 + ux * q * K).toFixed(1) + '" cy="' + (Y0 + uy * q * K + 3).toFixed(1) + '" r="3.4" fill="#FFC93C" stroke="#7A2A12" stroke-width="1"/>';
        if (fond && xv < 425) {
          h += '<path d="M' + (xv - 5) + " " + (62 + 100 * K) + " C" + (xv - 16) + " " + (52 + 60 * K) + " " + (xv - 3) + " 70 " + (xv - 3) + " 30 h6 C" + (xv + 3) + " 70 " + (xv + 16) + " " + (52 + 60 * K) + " " + (xv + 5) + " " + (62 + 100 * K) + 'Z" fill="#E4572E" opacity=".9"/>';
          h += '<path d="M' + (xv - 26) + " 42 L" + (xv - 5) + " 22 h10 L" + (xv + 26) + ' 42Z" fill="#8C6A4F"/><path d="M' + (xv - 5) + " 22 h10 l3 4 h-16Z" + '" fill="#E4572E"/>';
        }
        h += "</g>" + trait(X0, Y0, X0 + 26, Y0, "#fff", 1, true) + txt(8, 40, "océan", BL) + txt(430, 38, "continent", NU, "end") + txt(430, 240, "manteau", "#fff", "end") + txt(X0 - 6, 100, "plaque", "#fff", "end");
        s.innerHTML = h;
        f.r.innerHTML = "En " + nb(t, 1) + " million" + (t >= 2 ? "s" : "") + " d'années, <b>" + nb(km, 0) + " km</b> de plancher ont plongé (" + nb(v, 1) + " cm/an, soit " + nb(v * 10, 0) + " km par million d'années). À 200 km de la fosse, un foyer se trouve vers <b>" + nb(200 * Math.tan(r), 0) + " km</b> de profondeur." + (fond ? " Au-dessus de 100 km de profondeur, l'eau libérée fait fondre le manteau : un volcan apparaît à environ <b>" + nb(100 / Math.tan(r), 0) + " km</b> de la fosse." : " La plaque n'atteint pas encore 100 km de profondeur : pas de volcan.");
      } dess();
    },
    /* Expansion océanique : bandes d'âge et inversions magnétiques (limites : 0,78 ; 2,58 ; 3,6 Ma ; Gilbert 5,3 Ma, simplifié). */
    expansion: function (b, o) {
      var f = cadre(b), v = o.v || 3, t = o.t || 4, s = plan(f.z, 440, 210);
      curseur(f.c, "Écartement des plaques (cm/an)", 1, 12, 0.5, v, function (x) { v = x; dess(); });
      curseur(f.c, "Âge mesuré (millions d'années)", 0, 5, 0.1, t, function (x) { t = x; dess(); });
      function dess() {
        var B = [[0, 0.78, 1], [0.78, 2.58, 0], [2.58, 3.6, 1], [3.6, 5.3, 0]], K = 190 / (5.3 * 60), c = 220, h = '<rect width="440" height="210" rx="12" fill="#EAF3FA"/><rect y="34" width="440" height="60" fill="#9CC9E6"/><path d="M0 126 H440 V198 Q440 210 428 210 H12 Q0 210 0 198Z" fill="#C9683F"/>', d = v * t * 5;
        B.forEach(function (x) { [1, -1].forEach(function (g) { var x1 = c + g * x[0] * v * 5 * K, x2 = c + g * x[1] * v * 5 * K; h += '<rect x="' + Math.min(x1, x2).toFixed(1) + '" y="94" width="' + Math.abs(x2 - x1).toFixed(1) + '" height="32" fill="' + (x[2] ? "#2B3F52" : "#C9D3DC") + '" stroke="#fff" stroke-width=".6"/>'; }); });
        var lim = 5.3 * v * 5 * K; h += '<rect y="94" x="0" width="' + Math.max(0, c - lim).toFixed(1) + '" height="32" fill="#7C8B99"/><rect y="94" x="' + (c + lim).toFixed(1) + '" width="' + Math.max(0, c - lim).toFixed(1) + '" height="32" fill="#7C8B99"/>';
        h += '<path d="M' + (c - 34) + ' 94 L' + (c - 7) + ' 72 L' + c + ' 84 L' + (c + 7) + " 72 L" + (c + 34) + ' 94Z" fill="#3E5B73"/><path d="M' + (c - 14) + " 168 C" + (c - 14) + " 130 " + (c - 3) + " 120 " + c + " 84 C" + (c + 3) + " 120 " + (c + 14) + " 130 " + (c + 14) + ' 168Z" fill="#FF8A3D"/>';
        h += fleche(c - 60, 150, c - 110, 150, "#fff", 3) + fleche(c + 60, 150, c + 110, 150, "#fff", 3);
        [-1, 1].forEach(function (g) { var x = c + g * d * K; if (d > 0) h += trait(x, 52, x, 94, OR, 2, true) + point(x, 94, OR); });
        h += txt(c, 26, "dorsale", NU, "middle") + txt(12, 56, "océan", BL) + txt(12, 192, "manteau", "#fff") + (d > 0 ? txt(c, 64, nb(d * 2, 0) + " km", OR, "middle") : "");
        s.innerHTML = h;
        var B0 = B.filter(function (x) { return t >= x[0] && t < x[1]; })[0];
        f.r.innerHTML = "Un basalte âgé de " + nb(t, 1) + " Ma se trouve à <b>" + nb(d, 0) + " km</b> de l'axe, de chaque côté : deux roches nées ensemble sont séparées de <b>" + nb(d * 2, 0) + " km</b>. Son aimantation est " + (B0 && B0[2] ? "<b>normale</b> (bande sombre)." : "<b>inverse</b> (bande claire).");
      } dess();
    },
    /* Pression artérielle moyenne = débit cardiaque × résistance des artérioles (unités : L/min et mmHg·min/L). */
    tension: function (b, o) {
      var f = cadre(b), n = o.n || 70, r = o.r || 19, s = plan(f.z, 440, 210), id = "tn" + Math.floor(Math.random() * 1e6);
      curseur(f.c, "Fréquence cardiaque (battements/min)", 40, 160, 5, n, function (x) { n = x; dess(); });
      curseur(f.c, "Resserrement des artérioles", 10, 34, 1, r, function (x) { r = x; dess(); });
      function dess() {
        var Q = n * 0.07, P = Q * r, c = P > 110 ? "#C62828" : P < 65 ? "#6C5A9C" : VE, w = 30 - (r - 10) * 0.85, y = 172 - Math.min(180, P) / 180 * 140, h = '<rect width="440" height="210" rx="12" fill="#F6F9FD"/>';
        h += '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0A08E"/><stop offset=".5" stop-color="#D9573F"/><stop offset="1" stop-color="#A93A2A"/></linearGradient></defs>';
        h += '<path d="M66 128 C26 100 24 62 48 62 C58 62 64 69 66 76 C68 69 74 62 84 62 C108 62 106 100 66 128Z" fill="#C8412F" stroke="#8E2A1D" stroke-width="1.5"/>';
        h += '<path d="M92 76 H170 C200 76 200 ' + (95 - w / 2).toFixed(1) + " 226 " + (95 - w / 2).toFixed(1) + " H318 V" + (95 + w / 2).toFixed(1) + " H226 C200 " + (95 + w / 2).toFixed(1) + ' 200 114 170 114 H92Z" fill="url(#' + id + ')" stroke="#8E2A1D" stroke-width="1.2"/>';
        h += '<rect x="378" y="32" width="18" height="140" rx="9" fill="#fff" stroke="' + GR + '"/><rect x="380" y="' + y.toFixed(1) + '" width="14" height="' + (172 - y).toFixed(1) + '" rx="7" fill="' + c + '"/>';
        [65, 110].forEach(function (g) { var z = 172 - g / 180 * 140; h += trait(372, z, 402, z, NU, 1, true) + txt(368, z + 5, g, NU, "end"); });
        h += txt(66, 150, "cœur", NU, "middle") + txt(130, 136, "artère", NU, "middle") + txt(272, 136, "artériole", NU, "middle") + txt(387, 194, "mmHg", NU, "middle");
        s.innerHTML = h;
        f.r.innerHTML = "Débit : " + nb(n, 0) + " × 70 mL = <b>" + nb(Q, 1) + " L/min</b>. Pression moyenne : " + nb(Q, 1) + " × " + r + " = <b style='color:" + c + "'>" + nb(P, 0) + " mmHg</b>. " + (P > 110 ? "Trop haute : les barorécepteurs s'activent davantage, l'organisme freine le cœur et dilate les artérioles." : P < 65 ? "Trop basse : les organes, dont le cerveau, sont mal irrigués ; l'organisme accélère le cœur et resserre les artérioles." : "Zone habituelle au repos (modèle simplifié, volume éjecté fixe).");
      } dess();
    },
    /* Termes de l'échange : combien de tonnes pour acheter la même machine ? Prix choisis par l'élève, sans valeur d'actualité. */
    termes: function (b, o) {
      var f = cadre(b), p = o.p || 1500, m = o.m || 30, tr = o.tr || 0, s = plan(f.z, 440, 210), pr = o.produit || "cacao";
      curseur(f.c, "Prix du " + pr + " brut (milliers de F la tonne)", 500, 5000, 100, p, function (x) { p = x; dess(); });
      curseur(f.c, "Prix d'un tracteur importé (millions de F)", 10, 60, 1, m, function (x) { m = x; dess(); });
      curseur(f.c, "Gain de valeur si on transforme sur place (%)", 0, 150, 10, tr, function (x) { tr = x; dess(); });
      function dess() {
        var n = m * 1000 / (p * (1 + tr / 100)), k = Math.min(60, Math.ceil(n)), h = '<rect width="440" height="210" rx="12" fill="#F7F4EC"/>', i;
        for (i = 0; i < k; i++) { var x = 26 + (i % 12) * 20, y = 164 - Math.floor(i / 12) * 26; h += '<path d="M' + x + " " + y + " q8 -5 16 0 q3 10 0 20 q-8 4 -16 0 q-3 -10 0 -20Z" + '" fill="#C08A4E" stroke="#7B5226" stroke-width="1"/>' + trait(x + 5, y - 2, x + 11, y - 2, "#7B5226", 2); }
        h += fleche(276, 140, 306, 140, NU, 3) + '<rect x="330" y="118" width="58" height="26" rx="5" fill="#2F6E9B"/><path d="M364 118 V92 H392 V130" fill="none" stroke="#24506F" stroke-width="6"/><circle cx="386" cy="154" r="24" fill="#2B2F36"/><circle cx="386" cy="154" r="11" fill="#FFC93C"/><circle cx="336" cy="164" r="14" fill="#2B2F36"/><circle cx="336" cy="164" r="6" fill="#FFC93C"/>';
        h += txt(26, 30, "1 sac dessiné = 1 tonne" + (n > 60 ? " (60 au plus sont dessinés)" : ""), NU);
        s.innerHTML = h;
        f.r.innerHTML = "Il faut vendre <b>" + nb(n, 1) + " tonnes</b> de " + pr + (tr ? " transformé" : " brut") + " pour acheter un tracteur. " + (tr ? "En transformant sur place, le pays vend moins de tonnes pour le même achat." : "Si le prix du " + pr + " baisse ou si celui de la machine monte, il en faut davantage : les termes de l'échange se dégradent.") + " <small>Prix d'exercice, à régler soi-même.</small>";
      } dess();
    },
    /* Du tableau au diagramme circulaire : chaque part × 360 / total. */
    secteurs: function (b, o) {
      var f = cadre(b), D = (o.items || [["A", 40], ["B", 35], ["C", 25]]).map(function (x) { return x.slice(); }), C = ["#2F6E9B", "#B8533F", "#4F8A66", "#B27718", "#6C5A9C", "#2E8486"], M = o.max || 100, s = plan(f.z, 440, 230);
      D.forEach(function (x) { curseur(f.c, x[0], 0, M, o.pas || 1, x[1], function (v) { x[1] = v; dess(); }); });
      function dess() {
        var T = D.reduce(function (z, x) { return z + x[1]; }, 0), a = -Math.PI / 2, h = "", l = [];
        if (!T) { s.innerHTML = ""; f.r.textContent = "Donne au moins une valeur."; return; }
        D.forEach(function (x, i) {
          var g = x[1] / T * 2 * Math.PI, z = a + g, c = C[i % 6];
          if (g > 6.283) h += '<circle cx="112" cy="115" r="96" fill="' + c + '"/>';
          else if (g > 0) h += '<path d="M112 115 L' + (112 + 96 * Math.cos(a)).toFixed(1) + " " + (115 + 96 * Math.sin(a)).toFixed(1) + " A96 96 0 " + (g > Math.PI ? 1 : 0) + " 1 " + (112 + 96 * Math.cos(z)).toFixed(1) + " " + (115 + 96 * Math.sin(z)).toFixed(1) + 'Z" fill="' + c + '" stroke="#fff" stroke-width="2"/>';
          if (g > 0.35) h += txt((112 + 62 * Math.cos(a + g / 2)).toFixed(1), (120 + 62 * Math.sin(a + g / 2)).toFixed(1), nb(g * 180 / Math.PI, 0) + "°", "#fff", "middle");
          h += '<rect x="232" y="' + (30 + i * 30) + '" width="14" height="14" rx="3" fill="' + c + '"/>' + txt(254, 42 + i * 30, x[0] + " : " + nb(x[1] / T * 100, 1) + " %");
          l.push(x[0] + " : " + nb(x[1], 1) + " × 360 ÷ " + nb(T, 1) + " = <b>" + nb(x[1] / T * 360, 0) + "°</b>"); a = z;
        });
        s.innerHTML = h; f.r.innerHTML = l.join(" ; ") + ". La somme des angles fait toujours 360°.";
      } dess();
    },
    /* Chronologie à reconstruire de mémoire : [[date, événement], …] dans l'ordre. Les dates n'apparaissent qu'une fois l'événement placé. */
    chrono: function (b, o) {
      var f = cadre(b), E = o.items || [], n = E.length, k = 0, faux = 0, ordre = E.map(function (_, i) { return (i * 3 + 1) % n; });
      if (n % 3 === 0) ordre = E.map(function (_, i) { return i; }).sort(function (x, y) { return (x % 2 - y % 2) || y - x; });
      var bts = ordre.map(function (i) {
        var bt = el("button", "btn-l", E[i][1]); bt.type = "button"; f.c.appendChild(bt);
        bt.onclick = function () {
          if (i === k) { k++; bt.disabled = true; dess(k === n ? "Chronologie complète" + (faux ? ", avec " + faux + " erreur" + (faux > 1 ? "s" : "") + " : recommence pour la réussir d'une traite." : " sans une seule erreur. Bravo !") : "Juste : <b>" + E[i][0] + "</b>, " + E[i][1] + "."); }
          else { faux++; dess("Pas encore : un autre événement vient avant « " + E[i][1] + " »."); }
        };
        return bt;
      });
      var re = el("button", "btn-l", "Recommencer"); re.type = "button"; re.onclick = function () { k = 0; faux = 0; bts.forEach(function (x) { x.disabled = false; }); dess(); }; f.c.appendChild(re);
      f.r.setAttribute("aria-live", "polite");
      function dess(m) {
        f.z.innerHTML = '<ol class="labo-l">' + E.map(function (e, i) { return "<li>" + (i < k ? "<b>" + e[0] + "</b> : " + e[1] : "…") + "</li>"; }).join("") + "</ol>";
        f.r.innerHTML = (m || "Touche les événements du plus ancien au plus récent.") + (k < n ? " <small>" + k + " / " + n + " placés</small>" : "");
      } dess();
    },
    cycle: function (b, o) {
      var f = cadre(b), j = o.j || 14, g = o.g || 0, s = plan(f.z, 440, 280);
      curseur(f.c, "Jour du cycle", 1, 28, 1, j, function (v) { j = v; dess(); });
      var w = el("label", "labo-c", "<span>Fécondation</span>"), sel = el("select", "labo-sel"); ["non", "oui (début de grossesse)"].forEach(function (x, i) { var q = el("option", null, x); q.value = i; sel.appendChild(q); }); sel.value = g; sel.onchange = function () { g = +sel.value; dess(); }; w.appendChild(sel); f.c.appendChild(w);
      function gs(d, m, e) { return Math.exp(-Math.pow((d - m) / e, 2)); }
      var H = [["FSH", BL, function (d) { return 20 + 22 * gs(d, 3, 3) + 25 * gs(d, 14, 1.2); }], ["LH", VE, function (d) { return 15 + 80 * gs(d, 14, 1); }], ["œstrogènes", OR, function (d) { return 12 + 65 * gs(d, 13, 2.5) + (g && d > 20 ? 30 : 30 * gs(d, 21, 3.5)); }], ["progestérone", ROSE, function (d) { return 4 + (g && d > 21 ? 85 : 85 * gs(d, 21, 3.5)); }]];
      function endo(d) { return d <= 5 ? 20 - d * 2 : d <= 14 ? 10 + (d - 5) * 4 : g ? 52 + Math.min(8, (d - 14) * 0.8) : d < 26 ? 46 + (d - 14) * 0.6 : 52 - (d - 25) * 10; }
      function dess() {
        var R = repere(s, 440, 230, 1, 28, 0, 110), h = R.base, i, d;
        H.forEach(function (c, k) { var p = ""; for (i = 0; i <= 108; i++) { d = 1 + i / 4; p += (i ? " L" : "M") + R.x(d).toFixed(1) + " " + R.y(c[2](d)).toFixed(1); } h += '<path d="' + p + '" fill="none" stroke="' + c[1] + '" stroke-width="2.5"/>' + txt(40 + k * 100, 16, c[0], c[1]); });
        for (i = 1; i <= 28; i++) h += '<rect x="' + (R.x(i) - 5).toFixed(1) + '" y="' + (270 - endo(i) * 0.7).toFixed(1) + '" width="10" height="' + (endo(i) * 0.7).toFixed(1) + '" fill="' + (i <= 5 && !g ? "#C0392B" : "#E8B4B8") + '" opacity="' + (i === j ? 1 : 0.55) + '"/>';
        h += '<g class="vx-fixe">' + trait(R.x(j), R.y(110), R.x(j), 270, NU, 1.5, true) + "</g>" + txt(R.x(28), 228, "jours", GR, "end");
        s.innerHTML = h;
        var ph = j <= 5 && !g ? "<b>Règles</b> : la muqueuse utérine se détache, faute de progestérone." : j < 14 ? "<b>Phase folliculaire</b> : sous l'effet de la FSH, un follicule mûrit et sécrète des œstrogènes qui épaississent la muqueuse utérine." : j === 14 ? "<b>Ovulation</b> : le pic d'œstrogènes déclenche un pic de LH, qui provoque la libération de l'ovocyte." : g ? "<b>Grossesse</b> : l'embryon sécrète l'hormone hCG, qui maintient le corps jaune ; la progestérone reste élevée, les règles n'ont pas lieu." : j < 26 ? "<b>Phase lutéale</b> : le corps jaune sécrète de la progestérone ; la muqueuse devient prête à accueillir un embryon." : "<b>Fin du cycle</b> : sans fécondation, le corps jaune régresse ; la chute des hormones déclenchera les règles.";
        f.r.innerHTML = "Jour " + j + " (cycle de 28 jours) : " + ph + " En bas, l'épaisseur de la muqueuse utérine.";
      } dess();
    }
  };
  Object.keys(NOUVEAUX).forEach(function (k) { T[k] = NOUVEAUX[k]; });

  /* ═══ Enrichissement des labos (21/12/2026) ═══════════════════════════════════════════════════
     Sans toucher au dessin de chaque labo : on lit ses curseurs et on ajoute, si le type en déclare,
     (1) des valeurs prêtes à essayer, avec ce qu'elles montrent ; (2) une phrase « ce qui se passe »
     recalculée à chaque réglage ; (3) des étapes guidées qui se cochent seules (VFX.etapes) ;
     (4) un mouvement dans le dessin (un calque SVG déplacé par transform, jamais redessiné).
     Le mouvement s'arrête hors écran, onglet caché, et n'existe pas sous « réduire les animations ». */
  var CALME = !!(W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches);
  function reglages(boite) { return [].slice.call(boite.querySelectorAll(".labo-cs input[type=range], .labo-cs select")); }
  function valeurs(boite) { return reglages(boite).map(function (i) { var n = parseFloat(i.value); return isNaN(n) ? i.value : n; }); }
  function vivant(boite, fn) {
    if (CALME) return;
    var vu = true, raf = 0, t0 = null, der = 0;
    function image(t) {
      raf = 0;
      if (!vu || document.hidden || !boite.isConnected) return;
      if (t0 == null) t0 = t;
      if (t - der >= 33) { der = t; try { fn((t - t0) / 1000); } catch (e) { if (W.console) console.warn("Labo vivant", e); return; } }
      raf = requestAnimationFrame(image);
    }
    function relancer() { if (!raf && vu && !document.hidden) raf = requestAnimationFrame(image); }
    if ("IntersectionObserver" in W) new IntersectionObserver(function (es) { vu = es[0].isIntersecting; relancer(); }, { threshold: 0.1 }).observe(boite);
    document.addEventListener("visibilitychange", relancer);
    relancer();
  }
  /* Un calque mobile : créé une fois, recréé si le dessin a été réécrit par un réglage. */
  function calque(s, cle, html) {
    var g = s.querySelector('[data-vx="' + cle + '"]');
    if (!g) { s.insertAdjacentHTML("beforeend", '<g data-vx="' + cle + '">' + html + "</g>"); g = s.querySelector('[data-vx="' + cle + '"]'); }
    return g;
  }
  function placer(e, x, y, r, k) { e.setAttribute("transform", "translate(" + (+x).toFixed(1) + " " + (+y).toFixed(1) + ")" + (r ? " rotate(" + (+r).toFixed(1) + ")" : "") + (k != null ? " scale(" + (+k).toFixed(3) + ")" : "")); }
  function boucle(t, duree, pause) { var c = duree + (pause || 0.8), u = t % c; return Math.min(1, u / duree); }

  function enrichir(boite, o) {
    var P = PLUS[o.type]; if (!P) return;
    var cs = boite.querySelector(".labo-cs"), r = boite.querySelector(".labo-r"), x = null, essai = false, m = {};
    if (P.dit || P.essais) { x = el("p", "labo-x"); x.setAttribute("aria-live", "polite"); if (r) r.parentNode.insertBefore(x, r.nextSibling); else boite.appendChild(x); }
    function dire() { if (x && P.dit) { var t = P.dit(valeurs(boite), o); if (t) x.innerHTML = '<span class="labo-x-t">Ce qui se passe</span> ' + t; } }
    if (P.essais && cs) {
      var e = el("div", "labo-essais"); e.setAttribute("data-pas-onglets", "");
      e.appendChild(el("span", "labo-essais-t", "À essayer"));
      P.essais.forEach(function (s) {
        var bt = el("button", "btn-l", s.t); bt.type = "button";
        bt.addEventListener("click", function () {
          if (boite._apercu) boite._apercu.stop();
          var rg = reglages(boite);
          (typeof s.v === "function" ? s.v(o) : s.v || []).forEach(function (v, k) {
            var i = rg[k]; if (v == null || !i) return;
            if (i.tagName === "SELECT") { i.value = v; i.dispatchEvent(new Event("change", { bubbles: true })); }
            else if (W.VFX) W.VFX.glisser(i, v, 600); else { i.value = v; i.dispatchEvent(new Event("input", { bubbles: true })); }
          });
          if (s.clic) s.clic(boite);
          essai = true;
          if (x && s.x) x.innerHTML = '<span class="labo-x-t">' + s.t + "</span> " + s.x;
        });
        e.appendChild(bt);
      });
      cs.parentNode.insertBefore(e, cs.nextSibling);
    }
    var guide = null;
    if (P.guide && W.VFX) guide = W.VFX.etapes(boite, P.guide.map(function (g) { return { titre: g.t, txt: g.x, test: function () { return g.ok(valeurs(boite), m, o, boite); } }; }));
    function surReglage(ev) {
      if (ev && ev.isTrusted) essai = false;
      if (!essai) dire();
      if (guide) guide.verifier();
    }
    boite.addEventListener("input", surReglage); boite.addEventListener("change", surReglage); boite.addEventListener("click", function (ev) { if (ev.target.closest(".labo-cs button")) surReglage(ev); });
    dire();
    if (P.vit) { var s0 = boite.querySelector("svg.labo-s"); if (s0) vivant(boite, function (t) { var s = boite.querySelector("svg.labo-s"); if (s) P.vit(t, s, valeurs(boite), o, boite); }); }
  }
  /* Dans les étapes, m garde la mémoire de ce que l'élève a déjà vu (m.vu45, m.lune…). */
  function vu(m, cle, cond) { if (cond) m[cle] = true; return !!m[cle]; }

  /* ── Ce que chaque type ajoute. v = valeurs des réglages, dans l'ordre d'affichage. ── */
  function VE_(o) { return (o.ca || 0.1) * (o.va || 20) / (o.cb || 0.1); }
  function or(s) { s.classList.add("vx-on"); }
  var BALLE = '<circle r="7" fill="#FFC93C" stroke="#001136" stroke-width="1.5"/>', PT = function (c, r) { return '<circle r="' + (r || 6) + '" fill="' + (c || OR) + '"/>'; };
  var PLUS = {
    projectile: {
      essais: [{ t: "Tir à 45°", v: [20, 45], x: "À vitesse égale, 45° donne la plus grande portée : c'est l'angle qui partage au mieux la vitesse entre « avancer » et « rester en l'air »." }, { t: "30° puis 60°", v: [20, 30], x: "30° et 60° sont complémentaires : même portée, mais à 60° le projectile monte plus haut et vole plus longtemps. Essaie 60° pour comparer." }, { t: "Doubler la vitesse", v: [40, 45], x: "La portée dépend de v₀² : doubler la vitesse multiplie la portée par quatre." }],
      dit: function (v) { return v[1] === 45 ? "Angle de portée maximale." : v[1] > 45 ? "Tir en cloche : plus haut, moins loin qu'à 45°." : "Tir tendu : il reste peu de temps en l'air."; },
      guide: [{ t: "Trouve l'angle de portée maximale", x: "Fais varier l'angle de tir sans toucher à la vitesse.", ok: function (v) { return v[1] === 45; } }, { t: "Compare deux angles complémentaires", x: "Essaie 30° puis 60° : que remarques-tu sur la portée ?", ok: function (v, m) { vu(m, "a30", v[1] === 30); vu(m, "a60", v[1] === 60); return m.a30 && m.a60; } }, { t: "Teste l'effet de la vitesse", x: "Monte la vitesse à 40 m/s ou plus.", ok: function (v) { return v[0] >= 40; } }],
      vit: function (t, s, v) { var r = v[1] * Math.PI / 180, T = 2 * v[0] * Math.sin(r) / 10, u = boucle(t, Math.max(1, Math.min(3, T * 0.5)), 0.7) * T, x = v[0] * Math.cos(r) * u, y = v[0] * Math.sin(r) * u - 5 * u * u; placer(calque(s, "balle", BALLE), 20 + x * 2.5, 225 - Math.max(0, y) * 200 / 90); }
    },
    pendule: {
      essais: [{ t: "Sur la Lune", v: [null, 1.6], x: "g est six fois plus faible : la période est multipliée par √6 ≈ 2,4. Le pendule bat beaucoup plus lentement." }, { t: "Sur Jupiter", v: [null, 24.8], x: "g plus grand : le pendule oscille plus vite." }, { t: "Pendule qui bat la seconde", v: [1, 9.8], x: "Avec L ≈ 1 m sur Terre, T ≈ 2 s : chaque aller (ou retour) dure une seconde." }],
      guide: [{ t: "Quadruple la longueur", x: "Passe de 0,5 m à 2 m : la période double seulement (racine carrée).", ok: function (v, m) { vu(m, "c", v[0] <= 0.5); return m.c && v[0] >= 2; } }, { t: "Emmène le pendule sur la Lune", x: "Règle g sur 1,6 m/s².", ok: function (v) { return v[1] <= 1.7; } }]
    },
    rc: {
      essais: [{ t: "Doubler R", v: [2000, 100], x: "τ = RC double : la charge est deux fois plus lente. La forme de la courbe ne change pas, seule l'échelle de temps." }, { t: "Petit condensateur", v: [1000, 10], x: "C dix fois plus petit : charge en quelques centièmes de seconde, comme le flash d'un appareil photo qui se recharge." }],
      dit: function (v) { var t = v[0] * v[1] * 1e-6; return "Il faut environ 5τ ≈ " + nb(5 * t, 3) + " s pour charger le condensateur. Le point qui court montre la tension u_C qui monte de plus en plus lentement."; },
      guide: [{ t: "Rends la charge plus lente", x: "Augmente R ou C jusqu'à τ ≥ 1 s.", ok: function (v) { return v[0] * v[1] * 1e-6 >= 1; } }, { t: "Rends-la très rapide", x: "Descends jusqu'à τ ≤ 0,01 s.", ok: function (v) { return v[0] * v[1] * 1e-6 <= 0.01; } }],
      vit: function (t, s) { var x = boucle(t, 3, 0.8) * 5; placer(calque(s, "pt", PT(OR2, 7)), 30 + x * 78, 195 - 170 * (1 - Math.exp(-x))); }
    },
    resonance: {
      essais: [{ t: "Résistance faible", v: [5, null, null], x: "Petit R : pic aigu et haut, résonance très sélective (c'est ainsi qu'un poste radio choisit une station)." }, { t: "Résistance forte", v: [200, null, null], x: "Grand R : la courbe s'aplatit, la résonance devient floue." }],
      guide: [{ t: "Rends la résonance aiguë", x: "Descends R à 10 Ω ou moins.", ok: function (v) { return v[0] <= 10; } }, { t: "Déplace la fréquence propre", x: "Change L ou C : f₀ = 1 / (2π√(LC)) se déplace, la forme reste.", ok: function (v, m) { var k = v[1] + "|" + v[2]; if (!m.k0) m.k0 = k; return k !== m.k0; } }]
    },
    onde: {
      essais: [{ t: "Son à 340 m/s", v: [340, 340], x: "Un son de 340 Hz dans l'air a une longueur d'onde de 1 m." }, { t: "Corde lente", v: [10, 2], x: "Sur une corde, l'onde avance lentement : λ = 20 cm." }],
      dit: function () { return "Les points dorés montent et descendent sur place : c'est la <b>perturbation</b> qui avance, pas la matière."; },
      guide: [{ t: "Double la fréquence", x: "À célérité égale, la longueur d'onde est divisée par deux.", ok: function (v, m) { if (!m.f) m.f = v[0]; return v[0] >= 2 * m.f; } }],
      vit: function (t, s) { var pts = ""; for (var i = 0; i < 17; i++) pts += '<circle cx="' + (20 + i * 25) + '" cy="0" r="' + (i === 8 ? 7 : 4.5) + '" fill="' + (i === 8 ? OR2 : BL) + '"' + (i === 8 ? ' stroke="#001136" stroke-width="1.5"' : "") + "/>"; var g = calque(s, "pts", pts), ph = t * 2 * Math.PI * 0.5, p = s.querySelector("path"); if (p) p.style.opacity = ".22"; [].forEach.call(g.children, function (c, i) { c.setAttribute("transform", "translate(0 " + (65 - 45 * Math.sin(i * 25 / 400 * 6 * Math.PI - ph)).toFixed(1) + ")"); }); }
    },
    decroissance: {
      essais: [{ t: "Une demi-vie", v: function (o) { var T = Math.min(500, o.t || 138); return [T, T]; }, x: "Après une demi-vie, il reste exactement la moitié des noyaux : 50 %." }, { t: "Trois demi-vies", v: function (o) { var T = Math.min(300, o.t || 138); return [T, 3 * T]; }, x: "Après 3 demi-vies : 1/2 × 1/2 × 1/2 = 12,5 %. La décroissance ne s'arrête jamais tout à fait." }],
      dit: function () { return "Chaque pastille est un noyau : on ne sait pas lequel se désintégrera, mais on sait combien, en moyenne."; },
      vit: function (t, s, v) { var T = v[0], D = Math.max(v[1], T * 0.5), M = Math.max(4 * T, v[1] * 1.05), u = boucle(t, 3.2, 1) * D, nx = "", i; for (i = 0; i < 40; i++) nx += '<circle cx="' + (300 + (i % 10) * 12) + '" cy="' + (32 + Math.floor(i / 10) * 12) + '" r="4.5" fill="' + OR + '"/>'; var g = calque(s, "noyaux", nx); if (!s._vies) { s._vies = []; for (i = 0; i < 40; i++) s._vies.push(-Math.log(((i * 7919) % 997 + 0.5) / 997) / Math.LN2); } [].forEach.call(g.children, function (c, k) { c.style.opacity = s._vies[k] * T > u ? "1" : ".15"; }); placer(calque(s, "pt", PT(OR2, 7)), 30 + u / M * 400, 195 - 170 * Math.pow(2, -u / T)); }
    },
    cinetique: {
      essais: [{ t: "Réaction rapide", v: [0.8, null], x: "Facteur de vitesse élevé (température plus haute, catalyseur) : l'avancement final est atteint en quelques minutes." }, { t: "Réaction lente", v: [0.05, null], x: "Facteur faible : après 30 minutes, la réaction est loin d'être finie. La quantité finale, elle, ne dépend pas de la vitesse." }],
      guide: [{ t: "Cherche le temps de demi-réaction", x: "Place la date pour que la moitié du produit final soit formée.", ok: function (v) { var x = 1 - Math.exp(-v[0] * v[1]); return x > 0.45 && x < 0.55; } }],
      vit: function (t, s, v) { var u = boucle(t, 2.6, 0.8) * 30; placer(calque(s, "pt", PT(OR2, 7)), 30 + u / 30 * 400, 195 - 170 * (1 - Math.exp(-v[0] * u))); }
    },
    dosage: {
      essais: [{ t: "Avant l'équivalence", v: function (o) { return [VE_(o) / 2, null]; }, x: "Le pH varie peu : il reste du réactif titré." }, { t: "À l'équivalence", v: function (o) { return [VE_(o), null]; }, x: "Saut de pH brutal : les réactifs ont été introduits en proportions stœchiométriques. C'est là que l'indicateur coloré doit virer." }, { t: "Après l'équivalence", v: function (o) { return [Math.min(40, VE_(o) * 1.5), null]; }, x: "Le réactif titrant est en excès : le pH se stabilise de nouveau." }],
      guide: [{ t: "Repère l'équivalence", x: "Place le volume versé au milieu du saut de pH.", ok: function (v, m, o) { return Math.abs(v[0] - VE_(o)) <= 1; } }, { t: "Va au-delà", x: "Verse bien plus que le volume équivalent : que devient le pH ?", ok: function (v, m, o) { return v[0] >= VE_(o) * 1.4; } }]
    },
    lentille: {
      essais: [{ t: "Objet loin", v: [10, -60], x: "Image réelle, renversée, plus petite, près du foyer : c'est l'appareil photo." }, { t: "Objet entre F et 2F", v: [10, -15], x: "Image réelle, renversée, agrandie : c'est le projecteur." }, { t: "Objet entre F et O", v: [10, -6], x: "Image virtuelle, droite, agrandie : c'est la loupe." }, { t: "Lentille divergente", v: [-10, -30], x: "Image toujours virtuelle, droite et plus petite." }],
      guide: [{ t: "Obtiens une image agrandie et renversée", x: "Place l'objet entre 2F et F.", ok: function (v) { return v[0] > 0 && v[1] < -v[0] && v[1] > -2 * v[0]; } }, { t: "Fais une loupe", x: "Place l'objet entre le foyer et la lentille.", ok: function (v) { return v[0] > 0 && v[1] > -v[0]; } }]
    },
    calorimetre: {
      essais: [{ t: "Beaucoup d'eau", v: [null, null, 1000, null], x: "Plus il y a d'eau, moins sa température monte : la même chaleur se répartit sur une plus grande masse." }, { t: "Calorimètre parfait", v: [null, null, null, 0], x: "Capacité nulle : le calorimètre n'absorbe rien, toute la chaleur va à l'eau." }]
    },
    fonctionnement: {
      essais: [{ t: "Générateur idéal", v: [null, 0, null], x: "r = 0 : la tension aux bornes reste égale à E quel que soit le courant." }, { t: "Court-circuit", v: [null, null, 1], x: "R très faible : le courant devient grand et la tension aux bornes chute ; le générateur chauffe." }],
      guide: [{ t: "Obtiens un rendement d'au moins 90 %", x: "Choisis R grand devant r.", ok: function (v) { return v[2] / (v[2] + v[1]) >= 0.9; } }]
    },
    travail: {
      essais: [{ t: "Force perpendiculaire", v: [null, null, 90], x: "cos 90° = 0 : une force perpendiculaire au déplacement ne travaille pas (le poids d'une valise portée à l'horizontale)." }, { t: "Force qui freine", v: [null, null, 180], x: "Force opposée au déplacement : travail résistant, négatif, comme un frottement." }],
      guide: [{ t: "Annule le travail", x: "Trouve l'angle où W = 0.", ok: function (v) { return v[2] === 90; } }, { t: "Rends le travail résistant", x: "Choisis un angle au-delà de 90°.", ok: function (v) { return v[2] > 90; } }],
      vit: function (t, s) { var k = boucle(t, 2, 0.8) * 90; [0, 2, 3].forEach(function (i) { var e = s.children[i]; if (e) e.setAttribute("transform", "translate(" + k.toFixed(1) + " 0)"); }); }
    },
    piste: {
      essais: [{ t: "Sans frottement", v: [null, null, 0], x: "Énergie mécanique conservée : toute l'énergie potentielle devient énergie cinétique en bas." }, { t: "Frottements forts", v: [1, null, 5], x: "Les frottements dissipent l'énergie en chaleur : le solide peut s'arrêter avant l'arrivée." }],
      guide: [{ t: "Conserve l'énergie mécanique", x: "Supprime les frottements.", ok: function (v) { return v[2] === 0; } }, { t: "Montre que la masse ne compte pas", x: "Sans frottement, change la masse : la vitesse en bas reste la même.", ok: function (v, m) { if (v[2] !== 0) return false; if (m.m == null) m.m = v[1]; return v[1] !== m.m; } }],
      vit: function (t, s, v) { var h = v[0], Ep = v[1] * 9.8 * h, Ec = Ep - v[2] * 4, H = 20 + h * 14, fin = Ec > 0 ? 1 : 0.75, u = boucle(t, 2.4, 0.8) * fin, x, y; if (u < 0.75) { var q = u / 0.75; q = q * q; x = (1 - q) * (1 - q) * 30 + 2 * (1 - q) * q * 150 + q * q * 260; y = (1 - q) * (1 - q) * (180 - H) + 2 * (1 - q) * q * 180 + q * q * 180; } else { x = 260 + (u - 0.75) / 0.25 * 70; y = 180; } placer(calque(s, "balle", BALLE), x, y - 8); }
    },
    enzyme: {
      essais: [{ t: "Fièvre forte", v: [41, null], x: "Au-dessus de 37 °C, l'activité baisse puis l'enzyme se dénature." }, { t: "Estomac", v: [37, 2], x: "Une enzyme de l'intestin (optimum pH 7) ne fonctionne presque plus à pH 2 ; la pepsine de l'estomac, elle, y est à son optimum." }, { t: "Réfrigérateur", v: [4, 7], x: "Le froid ralentit l'enzyme sans la détruire : c'est pour cela qu'on conserve les aliments au frais." }],
      guide: [{ t: "Trouve l'optimum", x: "Règle température et pH pour une activité d'au moins 95 %.", ok: function (v, m, o) { var aT = v[0] <= 37 ? Math.exp(-Math.pow((v[0] - 37) / 15, 2)) : v[0] >= 60 ? 0 : 1 - (v[0] - 37) / 23, aP = Math.exp(-Math.pow((v[1] - (o.opt == null ? 7 : o.opt)) / 1.8, 2)); return aT * aP >= 0.95; } }, { t: "Dénature l'enzyme", x: "Dépasse 60 °C.", ok: function (v) { return v[0] >= 60; } }]
    },
    photosynthese: {
      essais: [{ t: "Nuit", v: [0, null], x: "Sans lumière, pas de photosynthèse : la plante rejette du CO₂ par sa respiration." }, { t: "Serre enrichie en CO₂", v: [80, 0.2], x: "Les maraîchers enrichissent l'air des serres en CO₂ : quand la lumière n'est plus limitante, c'est lui qui freine." }],
      guide: [{ t: "Rends la lumière limitante", x: "Garde du CO₂ et baisse l'éclairement.", ok: function (v) { return v[0] / (v[0] + 15) < v[1] / (v[1] + 0.05) && v[0] > 0; } }, { t: "Puis le CO₂", x: "Éclaire fort et baisse le CO₂.", ok: function (v) { return v[0] / (v[0] + 15) > v[1] / (v[1] + 0.05) && v[1] > 0; } }]
    },
    epidemie: {
      essais: [{ t: "Rougeole sans vaccin", v: [5, 0], x: "Un malade contamine environ 5 personnes : l'épidémie explose." }, { t: "Rougeole, 85 % vaccinés", v: [5, 85], x: "Au-delà d'environ 80 % de personnes protégées, chaque malade contamine moins d'une personne : c'est l'immunité collective." }],
      guide: [{ t: "Fais reculer l'épidémie", x: "Trouve la part de protégés à partir de laquelle chaque malade contamine moins d'une personne.", ok: function (v) { return v[0] * (1 - v[1] / 100) < 1; } }]
    },
    coeur: {
      essais: [{ t: "Au repos", v: [70, 70], x: "Environ 5 L de sang par minute : tout le sang du corps fait le tour en une minute." }, { t: "Pendant un effort", v: [160, 110], x: "Le cœur bat plus vite et plus fort : le débit peut tripler pour apporter le dioxygène aux muscles." }]
    },
    glycemie: {
      essais: [{ t: "Repas équilibré", v: [60, 100], x: "La glycémie monte puis revient vers 1 g/L grâce à l'insuline, qui fait stocker le glucose." }, { t: "Diabète", v: [90, 30], x: "Insuline peu efficace : la glycémie reste au-dessus de 1,26 g/L, seuil du diabète." }],
      guide: [{ t: "Provoque une hyperglycémie persistante", x: "Rends l'insuline peu efficace.", ok: function (v) { return v[1] <= 40; } }]
    },
    potentiel: {
      essais: [{ t: "Sous le seuil", v: [12], x: "Réponse locale, qui s'efface : pas de message propagé." }, { t: "Juste au seuil", v: [20], x: "Le potentiel d'action apparaît d'un coup, avec toute son amplitude." }, { t: "Très fort", v: [40], x: "Même amplitude : une stimulation plus forte se traduit par plus de potentiels d'action, pas par des potentiels plus grands." }],
      guide: [{ t: "Trouve le seuil", x: "Cherche la plus petite intensité qui déclenche un potentiel d'action.", ok: function (v) { return v[0] === 20; } }]
    },
    osmose: {
      essais: [{ t: "Eau pure", v: [0], x: "Milieu hypotonique : l'eau entre dans la cellule." }, { t: "Eau très salée", v: [35], x: "Milieu hypertonique : l'eau sort, la cellule se rétracte. C'est ainsi que le sel conserve le poisson." }]
    },
    parabole: {
      essais: [{ t: "Δ < 0", v: [1, 0, 3], x: "La parabole ne coupe pas l'axe des abscisses : pas de racine réelle." }, { t: "Δ = 0", v: [1, -4, 4], x: "Elle touche l'axe en un seul point : racine double x = 2." }, { t: "a négatif", v: [-1, 2, 3], x: "a < 0 : la parabole est tournée vers le bas, le sommet est un maximum." }],
      guide: [{ t: "Obtiens deux racines", x: "Règle a, b, c pour que Δ > 0.", ok: function (v) { return v[0] && v[1] * v[1] - 4 * v[0] * v[2] > 0; } }, { t: "Puis aucune", x: "Rends Δ négatif.", ok: function (v) { return v[0] && v[1] * v[1] - 4 * v[0] * v[2] < 0; } }]
    },
    suite: {
      essais: [{ t: "Suite arithmétique", v: [1, 2, 0], x: "a = 1 : on ajoute b à chaque rang, les points s'alignent." }, { t: "Suite géométrique", v: [1.2, 0, 1], x: "b = 0 : on multiplie par a à chaque rang ; avec a > 1, la suite s'envole." }, { t: "Convergence", v: [0.5, 2, -6], x: "|a| < 1 : la suite se rapproche de b / (1 − a) = 4, quel que soit u₀." }],
      guide: [{ t: "Fais converger la suite", x: "Choisis |a| < 1.", ok: function (v) { return Math.abs(v[0]) < 1; } }, { t: "Fais-la osciller", x: "Choisis a négatif.", ok: function (v) { return v[0] < 0; } }]
    },
    binomiale: {
      essais: [{ t: "Pièce équilibrée", v: [10, 0.5], x: "p = 0,5 : la loi est symétrique autour de 5." }, { t: "Événement rare", v: [30, 0.05], x: "p petit : les valeurs proches de 0 sont les plus probables." }]
    },
    trigo: {
      essais: [{ t: "Angle de 45°", v: [45, null], x: "À 45°, côté opposé et côté adjacent sont égaux : tan 45° = 1." }, { t: "Angle de 30°", v: [30, null], x: "sin 30° = 0,5 : le côté opposé est la moitié de l'hypoténuse." }]
    },
    sinus: {
      essais: [{ t: "Secteur camerounais", v: [311, 50], x: "220 V efficaces, 50 Hz : la tension maximale vaut 220 × √2 ≈ 311 V." }, { t: "Fréquence doublée", v: [null, 100], x: "La période est divisée par deux : deux fois plus d'alternances par seconde." }],
      vit: function (t, s, v) { var x = boucle(t, 3, 0.3) * 400, A = v[0] / 400 * 80; placer(calque(s, "pt", PT(OR2, 7)), 20 + x, 100 - A * Math.sin(2 * Math.PI * v[1] * 0.04 * x / 400)); }
    },
    poulies: {
      essais: [{ t: "Réducteur", v: [10, 40, null], x: "Petite poulie motrice, grande réceptrice : la vitesse est divisée par 4, la force (le couple) multipliée." }, { t: "Multiplicateur", v: [40, 10, null], x: "Grande motrice, petite réceptrice : la machine tourne quatre fois plus vite, comme le pédalier d'un vélo." }]
    },
    bacteries: {
      essais: [{ t: "8 heures", v: [8], x: "Avec un doublement toutes les 20 min, une seule bactérie en donne plus de 16 millions : d'où l'importance de la conservation au froid." }]
    },
    seisme: {
      essais: [{ t: "Magnitude 6 puis 7", v: [7], x: "Un degré de plus : environ 32 fois plus d'énergie libérée." }]
    },
    atome: {
      essais: [{ t: "Ion sodium Na⁺", v: [11, 1], x: "Le sodium perd son électron externe : il prend la structure du néon, plus stable." }, { t: "Ion chlorure Cl⁻", v: [17, -1], x: "Le chlore gagne un électron et complète sa couche externe à 8." }]
    },
    courant: {
      essais: [{ t: "Seuil du différentiel", v: [30], x: "30 mA : c'est le seuil des disjoncteurs différentiels qui protègent les personnes." }]
    },
    pente: {
      essais: [{ t: "Colline déboisée", v: [45, 80, 0], x: "Pente forte, pluie abondante, sol nu : le risque de glissement est maximal." }, { t: "Reboiser", v: [45, 80, 90], x: "Les racines tiennent le sol et l'eau s'infiltre moins vite : le risque baisse." }]
    },
    /* ── nouveaux types ── */
    coulomb: {
      essais: [{ t: "Distance divisée par 2", v: [null, null, 15], x: "La force est multipliée par 4 : elle varie comme 1 / d²." }, { t: "Deux charges positives", v: [3, 3, null], x: "Même signe : les flèches s'écartent, les charges se repoussent." }],
      guide: [{ t: "Fais-les s'attirer", x: "Donne-leur des signes contraires.", ok: function (v) { return v[0] * v[1] < 0; } }, { t: "Fais-les se repousser", x: "Même signe.", ok: function (v) { return v[0] * v[1] > 0; } }, { t: "Quadruple la force", x: "Divise la distance par deux.", ok: function (v, m) { if (!m.d) m.d = v[2]; return v[2] <= m.d / 2; } }]
    },
    satellite: {
      essais: [{ t: "Station spatiale", v: [400, 1], x: "À 400 km, l'ISS fait le tour de la Terre en 1 h 32 min, à 7,7 km/s." }, { t: "Géostationnaire", v: [35800, 1], x: "À 35 800 km, la période vaut un jour sidéral : le satellite reste au-dessus du même point de l'équateur. C'est l'orbite des satellites de télévision." }],
      dit: function () { return "Plus le satellite est haut, plus il va lentement et plus son tour est long. Sa masse n'intervient pas."; },
      guide: [{ t: "Place un satellite géostationnaire", x: "Cherche l'altitude où la période vaut environ 24 h.", ok: function (v) { var r = 6.37e6 + v[0] * 1000, T = 2 * Math.PI * Math.sqrt(r * r * r / (6.67e-11 * 5.97e24 * v[1])); return Math.abs(T - 86164) < 1800; } }],
      vit: function (t, s) { or(s); var ro = +s.getAttribute("data-r"), T = +s.getAttribute("data-t"), per = Math.max(2, Math.min(14, Math.log10(T) * 2.4)), a = t / per * 2 * Math.PI; placer(calque(s, "sat", PT(OR, 7)), 150 + ro * Math.cos(a), 150 - ro * Math.sin(a)); }
    },
    deviation: {
      essais: [{ t: "Sans tension", v: [0, null], x: "Aucun champ, aucune force : l'électron continue en ligne droite." }, { t: "Électron lent", v: [600, 10], x: "Plus l'électron est lent, plus il reste longtemps entre les plaques et plus il est dévié." }],
      guide: [{ t: "Fais heurter la plaque", x: "Augmente la tension ou baisse la vitesse.", ok: function (v) { return 1.6e-19 * v[0] / (0.04 * 9.1e-31) * 0.01 / (2 * v[1] * v[1] * 1e12) > 0.02; } }, { t: "Fais-le ressortir dévié", x: "Trouve un réglage où il sort d'entre les plaques avec une déviation visible.", ok: function (v) { var y = 1.6e-19 * v[0] / (0.04 * 9.1e-31) * 0.01 / (2 * v[1] * v[1] * 1e12); return y > 0.004 && y <= 0.02; } }],
      vit: function (t, s) { or(s); var p = s.querySelector("path"); if (!p || !p.getTotalLength) return; var L = p.getTotalLength(), q = p.getPointAtLength(boucle(t, 1.8, 0.6) * L); placer(calque(s, "e", PT(BL, 6)), q.x, q.y); }
    },
    lorentz: {
      essais: [{ t: "Champ doublé", v: [4, null], x: "Le rayon est divisé par deux : la force magnétique courbe davantage la trajectoire." }, { t: "Vitesse doublée", v: [null, 8], x: "Le rayon double… mais la durée d'un tour ne change pas : c'est le principe du cyclotron." }],
      dit: function () { return "Regarde la vitesse de rotation : elle ne dépend pas de v. Une particule plus rapide décrit un cercle plus grand dans le même temps."; },
      vit: function (t, s) { or(s); var r = +s.getAttribute("data-r"), sn = +s.getAttribute("data-sens"), a = sn * t / 3 * 2 * Math.PI - Math.PI / 2; placer(calque(s, "p", PT(sn > 0 ? OR : BL, 7)), 150 + r * Math.cos(a), 130 - r * Math.sin(a)); }
    },
    photoelec: {
      essais: [{ t: "Lumière rouge sur zinc", v: [680, 3], x: "Rien ne sort, même en éclairant très fort : chaque photon rouge n'a pas assez d'énergie. C'est ce qu'Einstein a expliqué en 1905." }, { t: "Ultraviolet sur zinc", v: [250, 3], x: "Les photons UV dépassent le travail d'extraction : des électrons jaillissent aussitôt." }],
      guide: [{ t: "Trouve le seuil du sodium", x: "Choisis le sodium et cherche la plus grande λ qui arrache encore des électrons (vers 450 nm).", ok: function (v) { return +v[1] === 2 && v[0] >= 440 && v[0] <= 452; } }],
      vit: function (t, s) { var ec = +s.getAttribute("data-ec"), c = s.getAttribute("data-c"), ph = "", i; for (i = 0; i < 3; i++) ph += '<circle r="5" fill="' + c + '"/>'; var g = calque(s, "ph", ph), el2 = calque(s, "el", PT(BL, 4) + PT(BL, 4) + PT(BL, 4)); [].forEach.call(g.children, function (e, k) { var u = boucle(t + k * 0.33, 1, 0); placer(e, 30 + 260 * u, [60, 100, 140][k] + (100 - [60, 100, 140][k]) * u); }); [].forEach.call(el2.children, function (e, k) { var u = boucle(t + k * 0.33 + 0.5, 0.6 + 0.8 / Math.sqrt(Math.max(ec, 0.05)), 0); e.style.opacity = ec > 0 ? (1 - u).toFixed(2) : "0"; placer(e, 320 + 110 * u, 80 + k * 20); }); }
    },
    young: {
      essais: [{ t: "Lumière rouge", v: [680, null, null], x: "λ plus grand : franges plus espacées." }, { t: "Lumière violette", v: [410, null, null], x: "λ plus petit : franges plus serrées. La couleur change l'interfrange." }, { t: "Fentes écartées", v: [null, 2, null], x: "Plus a est grand, plus les franges se resserrent : i est inversement proportionnel à a." }],
      guide: [{ t: "Mesure un interfrange d'au moins 4 mm", x: "Joue sur λ, a et D.", ok: function (v) { return v[0] * 1e-9 * v[2] / (v[1] * 1e-3) * 1000 >= 4; } }]
    },
    doppler: {
      essais: [{ t: "Moto qui passe", v: [30, 440], x: "Le son est plus aigu quand la moto arrive, plus grave quand elle s'éloigne." }, { t: "Avion supersonique", v: [300, null], x: "Les fronts d'onde s'entassent devant la source : près de la vitesse du son, ils forment le « mur du son »." }],
      dit: function () { return "Les cercles sont les fronts d'onde : serrés devant la source (fréquence perçue plus haute), espacés derrière."; },
      vit: function (t, s) { or(s); var v = +s.getAttribute("data-v"), cv = 70, vs = v / 340 * cv, per = 4, u = t % per, ronds = "", i; for (i = 0; i < 8; i++) ronds += '<circle r="10" fill="none" stroke="' + BL + '" stroke-width="2" vector-effect="non-scaling-stroke"/>'; var g = calque(s, "fronts", ronds), x0 = 220 - vs * per / 2; [].forEach.call(g.children, function (c, k) { var te = k * 0.5, age = u - te; if (age < 0) { c.style.opacity = "0"; return; } c.style.opacity = Math.max(0, 1 - age / 4).toFixed(2); placer(c, x0 + vs * te, 100, 0, Math.max(0.01, age * cv / 10)); }); placer(calque(s, "src", PT(OR, 8)), x0 + vs * u, 100); }
    },
    bohr: {
      essais: [{ t: "Raie rouge Hα", v: [3, 2], x: "De n = 3 à n = 2 : 656 nm, la raie rouge de l'hydrogène (série de Balmer)." }, { t: "Lyman", v: [2, 1], x: "Retour au niveau fondamental : 122 nm, dans l'ultraviolet, invisible." }],
      guide: [{ t: "Trouve les quatre raies visibles", x: "Descends vers p = 2 depuis n = 3, 4, 5 et 6.", ok: function (v, m) { if (v[1] === 2 && v[0] > 2) m["n" + v[0]] = 1; return m.n3 && m.n4 && m.n5 && m.n6; } }],
      vit: function (t, s) { or(s); var y1 = s.getAttribute("data-y1"), y2 = +s.getAttribute("data-y2"), c = s.getAttribute("data-c"); var e = calque(s, "e", PT(BL, 6)), p = calque(s, "ph", '<path d="M0 0 q5 -8 10 0 t10 0 t10 0" fill="none" stroke-width="3"/>'); if (y1 == null) { e.style.opacity = p.style.opacity = "0"; return; } y1 = +y1; var u = boucle(t, 2.2, 0.4); e.style.opacity = "1"; placer(e, 120, u < 0.4 ? y1 + (y2 - y1) * (u / 0.4) : y2); p.firstChild.setAttribute("stroke", c); p.style.opacity = u < 0.4 ? "0" : (1 - (u - 0.4) / 0.6).toFixed(2); placer(p, 130 + (u < 0.4 ? 0 : (u - 0.4) / 0.6 * 100), y2); }
    },
    noyau: {
      essais: [{ t: "Radium 226 (α)", v: [226, 88], x: "Le radium émet une particule α et devient du radon 222, un gaz radioactif." }, { t: "Carbone 14 (β⁻)", v: [14, 6], clic: function (b) { var k = b.querySelectorAll(".labo-cs button")[1]; if (k) k.click(); }, x: "Un neutron devient proton : le carbone 14 devient de l'azote 14. C'est l'horloge de la datation au carbone 14." }],
      guide: [{ t: "Vérifie la conservation", x: "Choisis un noyau et un type de désintégration : A et Z se conservent.", ok: function (v, m) { vu(m, "z", true); return v[0] > v[1]; } }],
      vit: function (t, s) { or(s); var k = +s.getAttribute("data-k") || 5, u = boucle(t, 1.4, 0.8), p = calque(s, "pa", '<circle r="' + k + '" fill="' + (k > 6 ? OR : BL) + '"/>'); p.style.opacity = (1 - u).toFixed(2); placer(p, 120 + 300 * u, 70 - 50 * u); }
    },
    esterif: {
      essais: [{ t: "Mélange équimolaire", v: [1, 1], x: "Avec K = 4, le rendement plafonne aux deux tiers : la réaction est limitée par l'hydrolyse de l'ester." }, { t: "Alcool en large excès", v: [1, 5], x: "L'excès d'alcool déplace l'équilibre : plus de 90 % de l'acide est estérifié." }],
      guide: [{ t: "Dépasse 85 % de rendement", x: "Mets un des réactifs en excès.", ok: function (v) { var a = v[0], b = v[1], B = -4 * (a + b), C = 4 * a * b, x = (-B - Math.sqrt(B * B - 12 * C)) / 6; return x / Math.min(a, b) >= 0.85; } }]
    },
    acidebase: {
      essais: [{ t: "pH = pKa", v: [4.8, 4.8], x: "Demi-équivalence : autant d'acide que de base. C'est la zone tampon, où le pH résiste aux ajouts." }, { t: "Estomac", v: [4.8, 1.5], x: "pH très inférieur au pKa : la forme acide AH prédomine presque totalement." }],
      guide: [{ t: "Fais prédominer la base", x: "Place le pH au-dessus du pKa.", ok: function (v) { return v[1] > v[0] + 0.5; } }, { t: "Mets les deux formes à égalité", x: "pH = pKa.", ok: function (v) { return Math.abs(v[1] - v[0]) < 0.05; } }]
    },
    induction: {
      essais: [{ t: "Aimant immobile", v: [null, 0], x: "Pas de variation de flux, pas de courant : l'aiguille reste au zéro." }, { t: "Mouvement rapide", v: [null, 3], x: "Plus le flux varie vite, plus la tension induite est grande : c'est le principe de l'alternateur et de la dynamo de vélo." }],
      dit: function () { return "L'aiguille dévie dans un sens quand l'aimant entre, dans l'autre quand il sort."; },
      vit: function (t, s, v) { var g = s.querySelector("g.vx-fixe"), ai = s.querySelectorAll("line"), aig = ai[ai.length - 1], vit2 = v[1], w = 2 * Math.PI * 0.3 * Math.max(vit2, 0.0001), e = +s.getAttribute("data-e"); if (!g || !aig) return; var x = vit2 ? 45 * Math.sin(w * t) : 0, a = vit2 ? Math.max(-60, Math.min(60, e * 12)) * Math.cos(w * t) : 0; g.setAttribute("transform", "translate(" + x.toFixed(1) + " 0)"); aig.setAttribute("transform", "rotate(" + a.toFixed(1) + " 298 150)"); }
    },
    spectre: { dit: function () { return "Clique un élément, puis bascule émission, absorption, spectre continu."; } },
    levier: {
      essais: [{ t: "Long bras d'effort", v: [600, 0.5, 2.5, null], x: "Avec un bras cinq fois plus long, 120 N suffisent à soulever 600 N : c'est l'avantage du pied-de-biche." }, { t: "Équilibre", v: [600, 0.5, 1.5, 200], x: "200 × 1,5 = 600 × 0,5 : les moments sont égaux, la barre reste horizontale." }],
      guide: [{ t: "Équilibre la barre", x: "Ajuste l'effort ou les bras pour que les moments soient égaux.", ok: function (v) { return Math.abs(v[3] * v[2] - v[0] * v[1]) < 0.02 * v[0] * v[1]; } }, { t: "Soulève 1 500 N avec moins de 400 N", x: "Allonge le bras de l'effort.", ok: function (v) { return v[0] >= 1500 && v[3] < 400 && v[3] * v[2] >= v[0] * v[1]; } }]
    },
    joule: {
      essais: [{ t: "Fer à repasser", v: [220, 48, 1], x: "Environ 1 000 W : une heure de repassage consomme 1 kWh." }, { t: "Ampoule de 60 W", v: [220, 805, 5], x: "Une résistance plus grande laisse passer moins de courant : moins de puissance." }],
      guide: [{ t: "Dépasse 1 000 W", x: "Baisse R ou augmente U.", ok: function (v) { return v[0] * v[0] / v[1] >= 1000; } }]
    },
    electrolyse: {
      essais: [{ t: "Courant doublé", v: [2, null], x: "Deux fois plus de courant : deux fois plus de gaz dans le même temps." }],
      dit: function (v) { return v[0] ? "Les bulles montent : du dihydrogène à la cathode, du dioxygène à l'anode, deux fois moins." : "Aucun courant : aucune bulle."; },
      vit: function (t, s, v) { var I = v[0], b = "", i; for (i = 0; i < 9; i++) b += '<circle cx="' + (i < 6 ? 92 + (i % 3) * 8 : 192 + (i % 3) * 8) + '" cy="0" r="3" fill="#fff" stroke="' + BL + '" stroke-width="1"/>'; var g = calque(s, "bul", b); [].forEach.call(g.children, function (c, k) { var u = boucle(t * Math.max(I, 0.01) * 0.8 + k * 0.37, 1, 0); c.style.opacity = I ? "1" : "0"; c.setAttribute("transform", "translate(0 " + (175 - u * 120).toFixed(1) + ")"); }); }
    },
    carbone: {
      essais: [{ t: "Butane", v: [4], x: "C₄H₁₀ : le gaz des bouteilles de cuisine." }, { t: "Octane", v: [8], x: "C₈H₁₈ : un des constituants de l'essence." }],
      guide: [{ t: "Construis le butane", x: "Quatre carbones, famille des alcanes.", ok: function (v, m, o, b) { return /C4H10/.test(b.querySelector(".labo-r").textContent); } }, { t: "Passe à l'alcène", x: "Garde quatre carbones et clique « Alcène » : deux atomes d'hydrogène disparaissent.", ok: function (v, m, o, b) { return /C4H8/.test(b.querySelector(".labo-r").textContent); } }, { t: "Construis l'acétylène", x: "Deux carbones reliés par une triple liaison.", ok: function (v, m, o, b) { return /C2H2/.test(b.querySelector(".labo-r").textContent); } }]
    },
    division: {
      essais: [{ t: "Métaphase", v: [2], x: "Les chromosomes alignés au centre : c'est le meilleur moment pour les compter et établir un caryotype." }]
    },
    effetserre: {
      essais: [{ t: "Ère préindustrielle", v: [280, 30], x: "280 ppm de CO₂ : environ 14 °C en moyenne." }, { t: "Fin du siècle, scénario haut", v: [900, 30], x: "Plusieurs degrés de plus : fonte des glaces, montée des océans, sécheresses au Sahel." }, { t: "Terre couverte de glace", v: [420, 60], x: "Un albédo élevé renvoie la lumière : la Terre se refroidit fortement." }],
      guide: [{ t: "Supprime l'effet de serre", x: "Mets le CO₂ à zéro : la Terre reste-t-elle habitable ?", ok: function (v) { return v[0] === 0; } }]
    },
    traduction: { dit: function () { return "Avance le ribosome codon par codon, puis provoque une mutation et relis la protéine."; } },
    synapse: {
      essais: [{ t: "Curare", v: [60, 1], x: "Le curare occupe les récepteurs : le neurotransmetteur est libéré mais ne fait plus effet. Les flèches empoisonnées paralysaient ainsi le gibier." }, { t: "Cocaïne", v: [40, 3], x: "La recapture est bloquée : le neurotransmetteur s'accumule et l'effet est amplifié." }],
      guide: [{ t: "Atteins le seuil", x: "Augmente la fréquence jusqu'à transmettre le message.", ok: function (v) { return +v[1] === 0 && v[0] * 1.4 >= 40; } }, { t: "Bloque la transmission", x: "Choisis une substance qui empêche le message de passer, même à fréquence élevée.", ok: function (v) { return +v[1] === 1 && v[0] >= 60; } }],
      vit: function (t, s) { var lib = +s.getAttribute("data-lib"), d = "", i; for (i = 0; i < 8; i++) d += '<circle cx="0" cy="' + (60 + i * 8) + '" r="3" fill="' + OR + '"/>'; var g = calque(s, "nt", d); [].forEach.call(g.children, function (c, k) { var u = boucle(t * (0.4 + lib / 60) + k * 0.29, 1, 0); c.style.opacity = k < Math.round(lib / 12.5) ? (1 - u * 0.6).toFixed(2) : "0"; c.setAttribute("transform", "translate(" + (248 + u * 42).toFixed(1) + " 0)"); }); }
    },
    levure: {
      essais: [{ t: "Cuve fermée", v: [0, null], x: "Sans dioxygène, la levure fermente : peu d'ATP, de l'éthanol et du CO₂. C'est le principe du vin de palme et du pain qui lève." }, { t: "Cuve aérée", v: [100, null], x: "Avec du dioxygène, la respiration rapporte 18 fois plus d'ATP par glucose : la levure se multiplie." }],
      guide: [{ t: "Produis de l'éthanol", x: "Prive la levure de dioxygène.", ok: function (v) { return v[0] <= 20; } }]
    },
    pile: {
      essais: [{ t: "Pile Daniell", v: [2, 6], x: "Zinc et cuivre : f.é.m. de 1,10 V. Le zinc s'oxyde au pôle −, les ions cuivre(II) se réduisent au pôle +." }, { t: "Protéger le fer", v: [2, 3], x: "Le zinc, plus réducteur que le fer, s'oxyde à sa place : c'est la protection par anode sacrificielle, et le principe de la tôle galvanisée." }, { t: "Argent et cuivre", v: [6, 7], x: "Un fil de cuivre plongé dans une solution de nitrate d'argent se couvre d'argent : le cuivre réduit les ions Ag⁺." }],
      dit: function (v) { return +v[0] === +v[1] ? "" : "Le métal du couple au potentiel le plus bas s'oxyde : il cède ses électrons, qui traversent le circuit extérieur vers l'autre électrode."; },
      guide: [{ t: "Monte la pile Daniell", x: "Associe les couples Zn²⁺/Zn et Cu²⁺/Cu.", ok: function (v) { return (+v[0] === 2 && +v[1] === 6) || (+v[0] === 6 && +v[1] === 2); } }, { t: "Dépasse 2 V", x: "Choisis deux couples très éloignés dans la classification.", ok: function (v) { var E = [-2.37, -1.66, -0.76, -0.44, -0.13, 0, 0.34, 0.8]; return Math.abs(E[+v[0]] - E[+v[1]]) > 2; } }]
    },
    vih: {
      essais: [{ t: "Onze ans sans traitement", v: [11, 0], x: "Les lymphocytes T4 passent sous 200 par mm³ : c'est le stade sida, où des maladies habituellement bénignes deviennent mortelles." }, { t: "Traitement dès le dépistage", v: [11, 1], x: "Sous antirétroviraux, la charge virale devient indétectable et les T4 remontent. La personne vit normalement et ne transmet plus le virus par voie sexuelle." }, { t: "Primo-infection", v: [0.25, 0], x: "Dans les premières semaines, le virus se multiplie massivement : c'est la période où la contamination est la plus facile, alors que le test peut encore être négatif." }],
      guide: [{ t: "Repère la primo-infection", x: "Place le temps dans les six premiers mois : la charge virale culmine.", ok: function (v) { return v[0] <= 0.5; } }, { t: "Évite le stade sida", x: "À 12 ans, garde les T4 au-dessus de 500 par mm³.", ok: function (v) { return v[0] >= 11.5 && +v[1] === 1; } }],
      vit: function (t, s) { var g = s.querySelector("g.vx-fixe"); if (g) g.style.opacity = (0.55 + 0.45 * Math.abs(Math.sin(t * 2))).toFixed(2); }
    },
    memoire: {
      essais: [{ t: "Rappel au bout d'un mois", v: [30], x: "Le second contact déclenche une réponse rapide et forte : c'est pourquoi un vaccin se fait souvent en plusieurs injections." }, { t: "Rappel tardif", v: [75], x: "Même longtemps après, les lymphocytes mémoire répondent vite : l'immunité dure." }]
    },
    insolation: {
      essais: [{ t: "Douala à l'équinoxe", v: [4, 0], x: "Près de l'équateur, le Soleil de midi est presque vertical : l'énergie reçue est maximale, l'air chaud s'élève et provoque des pluies." }, { t: "Tropique en juin", v: [23, 1], x: "Au solstice de juin, le Soleil est au zénith sur le tropique du Cancer." }, { t: "Pôle Nord en décembre", v: [90, 2], x: "Le pôle est dans l'ombre pendant tout le jour : c'est la nuit polaire." }],
      dit: function () { return "L'équateur reçoit plus d'énergie que les pôles : l'air chaud y monte, redescend vers 30° de latitude, où se trouvent les grands déserts, et revient vers l'équateur avec les alizés. Vents et courants marins redistribuent ainsi la chaleur."; },
      guide: [{ t: "Mets le Soleil au zénith", x: "Les rayons doivent frapper le sol à la verticale.", ok: function (v) { return Math.abs(v[0] - [0, 23.44, -23.44][+v[1]]) < 1; } }]
    },
    alcools: {
      essais: [{ t: "Éthanol, oxydant en défaut", v: [0, 1], x: "Un alcool primaire donne d'abord un aldéhyde : la liqueur de Fehling le révèle par un précipité rouge brique." }, { t: "Éthanol, oxydant en excès", v: [0, 2], x: "L'aldéhyde s'oxyde à son tour : on obtient un acide carboxylique, c'est ce qui se passe quand le vin tourne au vinaigre." }, { t: "Alcool tertiaire", v: [4, 2], x: "Le carbone fonctionnel ne porte aucun hydrogène : pas d'oxydation ménagée." }],
      guide: [{ t: "Obtiens un aldéhyde", x: "Alcool primaire, oxydant en défaut.", ok: function (v) { return +v[0] < 2 && v[1] === 1; } }, { t: "Obtiens une cétone", x: "Change de classe d'alcool.", ok: function (v) { return (+v[0] === 2 || +v[0] === 3) && v[1] >= 1; } }]
    },
    polynome: {
      essais: [{ t: "Trois racines", v: [1, -2, -1, 2], x: "P(x) = (x + 1)(x − 1)(x − 2) : la courbe traverse l'axe trois fois, le signe change à chaque racine." }, { t: "Racine double", v: [1, -3, 0, 4], x: "P(x) = (x + 1)(x − 2)² : en 2, la courbe touche l'axe sans changer de signe." }, { t: "Une seule racine", v: [1, 0, 1, 1], x: "Un polynôme de degré 3 a toujours au moins une racine réelle, et ici une seule." }],
      guide: [{ t: "Fais apparaître une racine double", x: "Règle les coefficients pour que la courbe touche l'axe sans le traverser.", ok: function (v, m, o, b) { return /double/.test(b.querySelector(".labo-r").textContent); } }]
    },
    strates: {
      essais: [{ t: "Une faille", v: [5, 1], x: "La faille casse A, B et C, mais pas D : elle s'est produite entre le dépôt de C et celui de D." }, { t: "Un filon", v: [5, 2], x: "Le magma a traversé A, B et C en remontant : le filon est plus récent que les couches qu'il recoupe." }, { t: "Une discordance", v: [5, 3], x: "Couches plissées, rabotées, puis recouvertes à plat : une longue histoire tient dans cette seule surface." }]
    },
    subduction: {
      essais: [{ t: "Nord du Chili", v: [7, 27, 5], x: "Pendage moyen d'environ 27° : à 200 km de la fosse, les foyers sont vers 100 km de profondeur, et les volcans des Andes se trouvent à cette distance." }, { t: "Plaque très inclinée", v: [7, 55, 5], x: "Comme aux Mariannes : la plaque descend presque à pic, l'arc volcanique se forme tout près de la fosse." }, { t: "Début de la plongée", v: [3, 20, 1], x: "La plaque n'a pas encore atteint la profondeur où l'eau est libérée : il y a des séismes, mais pas de volcan." }],
      guide: [{ t: "Fais apparaître le volcan", x: "La plaque doit dépasser 100 km de profondeur.", ok: function (v) { return (90 + v[0] * v[2] * 10) * Math.sin(v[1] * Math.PI / 180) >= 100; } }, { t: "Rapproche le volcan de la fosse", x: "Quel réglage déplace le volcan sans changer la vitesse ?", ok: function (v) { return v[1] >= 45; } }]
    },
    expansion: {
      essais: [{ t: "Dorsale lente (Atlantique)", v: [3, 4], x: "Environ 3 cm par an : en 4 millions d'années, les deux bords ne s'éloignent que de 120 km. La dorsale lente a un rift bien marqué." }, { t: "Dorsale rapide (Pacifique Est)", v: [12, 4], x: "Plus de 10 cm par an : les bandes d'âge sont larges, le relief est plus doux." }, { t: "Dernière inversion", v: [3, 0.8], x: "Il y a environ 0,78 million d'années, le champ magnétique s'est inversé : les basaltes plus anciens gardent l'aimantation opposée." }],
      dit: function (v) { return v[0] <= 4 ? "Expansion lente : bandes étroites." : v[0] >= 9 ? "Expansion rapide : bandes larges." : "La même bande se retrouve des deux côtés : la dorsale fabrique le plancher de façon symétrique."; },
      guide: [{ t: "Écarte les plaques de 200 km", x: "Trouve une vitesse et un âge qui conviennent.", ok: function (v) { return Math.abs(v[0] * v[1] * 10 - 200) <= 10; } }]
    },
    tension: {
      essais: [{ t: "Au repos", v: [70, 19], x: "Débit d'environ 4,9 L/min et artérioles normales : la pression moyenne est proche de 93 mmHg." }, { t: "Artérioles resserrées", v: [70, 30], x: "Le débit n'a pas changé, mais la résistance augmente : la pression monte. C'est le mécanisme le plus fréquent de l'hypertension permanente." }, { t: "Réponse du baroréflexe", v: [50, 24], x: "Face à une pression trop haute, le nerf vague ralentit le cœur et les artérioles se relâchent : la pression revient vers sa valeur de consigne." }, { t: "Effort modéré", v: [120, 12], x: "Le cœur accélère, mais les artérioles des muscles se dilatent : la pression moyenne monte peu." }],
      guide: [{ t: "Provoque une hypertension sans toucher au cœur", x: "Seules les artérioles doivent changer.", ok: function (v) { return v[0] <= 80 && v[0] * 0.07 * v[1] > 110; } }, { t: "Corrige-la", x: "Ramène la pression entre 85 et 100 mmHg.", ok: function (v, m) { var P = v[0] * 0.07 * v[1]; vu(m, "haut", P > 110); return m.haut && P >= 85 && P <= 100; } }]
    },
    termes: {
      essais: [{ t: "Le prix du produit brut chute", v: [800, 30, 0], x: "Le tracteur n'a pas changé de prix, mais il coûte bien plus de sacs : c'est la détérioration des termes de l'échange." }, { t: "La machine renchérit", v: [1500, 50, 0], x: "Même effet par l'autre bout : l'importation devient plus lourde." }, { t: "Transformer sur place", v: [1500, 30, 100], x: "En doublant la valeur de chaque tonne, le pays divise par deux la quantité à vendre." }],
      guide: [{ t: "Achète le tracteur avec 10 tonnes ou moins", x: "Trois réglages y mènent : lequel dépend du pays ?", ok: function (v) { return v[1] * 1000 / (v[0] * (1 + v[2] / 100)) <= 10; } }]
    },
    secteurs: {
      guide: [{ t: "Obtiens un angle droit", x: "Une part qui vaut le quart du total occupe 90°.", ok: function (v) { var T = v.reduce(function (a, x) { return a + (+x); }, 0); return v.some(function (x) { return Math.abs(+x / T - 0.25) < 0.006; }); } }]
    },
    cycle: {
      essais: [{ t: "Pic de LH", v: [14, 0], x: "Le pic de LH déclenche l'ovulation, environ 14 jours avant les règles suivantes." }, { t: "Phase lutéale", v: [21, 0], x: "La progestérone du corps jaune prépare la muqueuse utérine à une nidation." }, { t: "Début de grossesse", v: [27, 1], x: "L'hormone hCG de l'embryon maintient le corps jaune : la progestérone reste haute et les règles n'ont pas lieu. C'est cette hormone que détectent les tests de grossesse." }],
      guide: [{ t: "Trouve l'ovulation", x: "Cherche le jour du pic de LH.", ok: function (v) { return v[0] === 14; } }, { t: "Empêche les règles", x: "Que faut-il pour que la progestérone reste élevée au jour 28 ?", ok: function (v) { return v[0] >= 26 && +v[1] === 1; } }]
    }
  };

  /* ── Labos ajoutés aux leçons (21/12/2026) ──────────────────────────────────────────────────────
     Ces leçons n'avaient qu'un labo générique (calcul, tri, étapes). Le labo visuel s'ajoute à la
     première partie OUVERTE après la partie gratuite qui n'a encore ni labo ni animation : il ne
     touche jamais la partie gratuite (règle du build payant) ni une partie verrouillée, et n'exige
     ni reconstruction des suites ni dépôt FTP. Une leçon dont la source pose déjà ce type n'est pas
     touchée. Format : [type, réglages, identifiants…]. */
  var AJOUTS = [
    ["coulomb", {}, "tle-c-physique-r05", "tle-d-physique-r05"],
    ["deviation", {}, "tle-c-physique-r06", "tle-c-physique-r13", "tle-d-physique-r06", "tle-d-physique-r14"],
    ["satellite", {}, "tle-c-physique-r03", "tle-c-physique-r04", "tle-c-physique-r12", "tle-d-physique-r03", "tle-d-physique-r04", "tle-d-physique-r13"],
    ["lorentz", {}, "tle-c-physique-r08", "tle-c-physique-r14", "tle-d-physique-r08", "tle-d-physique-r15"],
    ["photoelec", {}, "tle-c-physique-r31", "tle-d-physique-r24"],
    ["young", {}, "tle-c-physique-r29", "tle-d-physique-r23"],
    ["doppler", {}, "tle-c-physique-r30"],
    ["bohr", {}, "tle-c-physique-r33", "1re-c-physique-r17", "1re-d-physique-r17"],
    ["noyau", {}, "tle-c-physique-r34", "tle-c-physique-r35", "tle-c-physique-r37", "tle-d-physique-r25", "tle-d-physique-r26", "tle-d-physique-r28"],
    ["esterif", {}, "tle-c-chimie-r04", "tle-d-chimie-r04"],
    ["acidebase", { mode: "fort", c: 0.01 }, "tle-c-chimie-r17", "tle-c-chimie-r18", "tle-d-chimie-r17", "tle-d-chimie-r18"],
    ["acidebase", { mode: "fort", base: true, c: 0.01 }, "tle-c-chimie-r19", "tle-d-chimie-r19"],
    ["acidebase", { pka: 4.8, ph: 6 }, "tle-c-chimie-r20", "tle-c-chimie-r21", "tle-c-chimie-r25", "tle-d-chimie-r20", "tle-d-chimie-r21", "tle-d-chimie-r25"],
    ["induction", {}, "1re-c-physique-r21", "1re-c-physique-r22", "1re-c-physique-r23", "1re-d-physique-r21", "1re-d-physique-r22", "1re-d-physique-r23"],
    ["spectre", {}, "1re-c-physique-r16", "1re-d-physique-r16"],
    ["carbone", { n: 1 }, "1re-c-chimie-r02", "1re-d-chimie-r02"],
    ["carbone", { n: 4 }, "1re-c-chimie-r01", "1re-c-chimie-r03", "1re-c-chimie-r04", "1re-d-chimie-r01", "1re-d-chimie-r03", "1re-d-chimie-r04"],
    ["levier", {}, "3e-pct-r15", "3e-pct-r16"],
    ["joule", {}, "3e-pct-r19", "3e-pct-r20", "3e-pct-r21"],
    ["electrolyse", {}, "3e-pct-r07"],
    ["division", {}, "1re-d-svt-r08"],
    ["division", { mode: "meiose" }, "tle-c-svt-r08", "tle-d-svt-r11", "tle-a-sciences-r10"],
    ["effetserre", {}, "1re-c-svt-r42", "1re-c-svt-r80", "1re-d-svt-r73", "1re-d-svt-r74"],
    ["traduction", {}, "1re-d-svt-r14", "1re-d-svt-r15", "1re-d-svt-r16", "1re-d-svt-r17"],
    ["synapse", {}, "tle-c-svt-r21", "tle-c-svt-r22", "tle-d-svt-r43", "tle-d-svt-r45", "tle-d-svt-r46"],
    ["levure", {}, "1re-c-svt-r04", "1re-c-svt-r06", "1re-c-svt-r07", "1re-d-svt-r38", "1re-d-svt-r39", "1re-d-svt-r42", "1re-d-svt-r43"],
    /* Lot 3 (21/12/2026) */
    ["pile", {}, "1re-c-chimie-r09", "1re-c-chimie-r14", "1re-c-chimie-r16", "1re-d-chimie-r09", "1re-d-chimie-r14", "1re-d-chimie-r16"],
    ["alcools", {}, "1re-c-chimie-r05", "1re-c-chimie-r06", "1re-d-chimie-r05", "1re-d-chimie-r06", "tle-c-chimie-r03", "tle-d-chimie-r03"],
    ["vih", {}, "1re-c-svt-r17", "1re-c-svt-r55", "1re-d-svt-r59", "1re-d-svt-r60", "1re-d-svt-r61", "3e-svt-r25", "3e-svt-r26", "3e-svt-r27", "tle-c-svt-r27", "tle-d-svt-r56"],
    ["memoire", {}, "3e-svt-r23", "tle-c-svt-r25", "tle-d-svt-r53"],
    ["insolation", {}, "1re-c-svt-r24", "1re-c-svt-r25", "1re-c-svt-r62", "1re-c-svt-r63", "1re-d-svt-r72", "1re-d-svt-r76", "1re-d-svt-r77", "1re-d-svt-r78", "1re-d-svt-r79"],
    ["strates", {}, "1re-c-svt-r28", "1re-c-svt-r66", "1re-c-svt-r67", "1re-d-svt-r88", "1re-d-svt-r89", "1re-d-svt-r90", "1re-d-svt-r91"],
    ["polynome", {}, "1re-c-maths-r03", "1re-c-maths-r05", "1re-d-maths-r03", "1re-d-maths-r04"],
    ["cycle", {}, "tle-d-svt-r60", "tle-d-svt-r61", "tle-d-svt-r62", "tle-d-svt-r63"]
  ];
  var PAR_LECON = {};
  AJOUTS.forEach(function (a) { for (var i = 2; i < a.length; i++) (PAR_LECON[a[i]] = PAR_LECON[a[i]] || []).push(a); });
  function rattacher(id, L) {
    var A = PAR_LECON[id]; if (!A || !L || !L.parties) return 0;
    var n = 0;
    A.forEach(function (a) {
      if (L.parties.some(function (p) { return p.labo && p.labo.type === a[0]; })) return;
      for (var k = 1; k < L.parties.length; k++) {
        var p = L.parties[k];
        if (p.verrou || p.labo || p.anim || /class=.integ/.test(p.html || "")) continue;
        var cfg = { type: a[0] }; for (var c in a[1]) cfg[c] = a[1][c];
        p.labo = cfg; n++; return;
      }
    });
    return n;
  }

  /* Aperçu en direct (21/12/2026) : le premier curseur se promène seul tant que l'élève n'y touche pas,
     et le dessin suit puisqu'il se refait à chaque « input ». Rien n'est ajouté autour du labo : une petite
     mention « en direct » dans le libellé du curseur, qui s'efface dès la prise en main. Pause hors écran,
     arrêt sous « réduire les animations ». Il faut assets/veritas-labfx.js ; sans lui, rien ne change.
     o.apercu = false le coupe ; o.apercu = n choisit le curseur n (0 par défaut). */
  function apercu(boite, o) {
    if (!W.VFX || o.apercu === false || (PLUS[o.type] && PLUS[o.type].vit && o.apercu == null)) return;
    var cs = boite.querySelectorAll(".labo-c"), c = cs[+o.apercu || 0] || cs[0], i = c && c.querySelector("input[type=range]");
    if (!i || +i.max <= +i.min) return;
    var p = el("span", "vfx-direct", "<i></i>en direct"); p.setAttribute("aria-hidden", "true");
    c.querySelector("span").appendChild(p);
    boite._apercu = W.VFX.apercu(i, { pastille: p, carte: ".labo", periode: 7000 });
  }
  function monter(boite, o) { if (!o || !T[o.type]) throw new Error("Labo inconnu : " + (o && o.type)); boite.classList.add("labo"); T[o.type](boite, o); enrichir(boite, o); apercu(boite, o); }
  W.VRT = W.VRT || {}; W.VRT.labo = { monter: monter, types: Object.keys(T), rattacher: rattacher, enrichis: Object.keys(PLUS) };
})(window);
