/* VÉRITAS · Apprendre — planches en 3D (16/11/2026)
   Un petit moteur SVG, sans bibliothèque : l'élève fait tourner l'objet au doigt ou à la souris,
   écarte les couches (vue éclatée) et lit les légendes qui suivent l'objet.

   Modèle (dans une leçon : partie.planches[i] = { type: "3d", titre, legende, modele: {...} }) :
     { h: 380,                 hauteur du dessin (largeur fixe 640)
       rx: -24, ry: 32,        orientation de départ en degrés (rx = basculer, ry = tourner)
       echelle: 1,             zoom
       eclate: "Écarter les couches",   (facultatif) curseur de vue éclatée
       objets: [ { f: "boite", c:[x,y,z], d:[l,h,p], coul:"#7FB800", ec:[0,40,0] }, ... ],
       etiquettes: [ { p:[x,y,z], t:"Épiderme", cote:"g"|"d", ec:[...] } ] }
   Formes : boite, cylindre (c = centre de la base, r, h, n), sphere (c, r ou [rx,ry,rz]),
            cone (c, r, h), poly (pts, face simple). y vers le haut. ec = déplacement en vue éclatée. */
(function (W) {
  "use strict";
  var NS = "http://www.w3.org/2000/svg", LARG = 720;

  function hex(c) { c = c.replace("#", ""); if (c.length === 3) c = c.replace(/./g, "$&$&"); var n = parseInt(c, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function teinte(rgb, k) { return "rgb(" + rgb.map(function (v) { return Math.max(0, Math.min(255, Math.round(v * k))) }).join(",") + ")"; }
  /* teinte éclairée + reflet spéculaire (mélange vers le blanc) */
  function teinteS(rgb, k, sp) { return "rgb(" + rgb.map(function (v) { var c = Math.min(255, v * k); return Math.max(0, Math.min(255, Math.round(c + (255 - c) * sp))) }).join(",") + ")"; }
  var UID = 0;
  function sous(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function vect(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function norm(a) { var l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] }); }

  /* ── Maillage : chaque forme devient une liste de faces { p:[pts], coul, ferme } ── */
  function faces(o) {
    var F = [], c = o.c || [0, 0, 0], col = hex(o.coul || "#9DB4D8"), op = o.op == null ? 1 : o.op, k, i, j;
    /* axe "x" ou "z" : un cylindre couché (rotation propre, l'orientation des faces est conservée) */
    var rot = o.axe === "x" ? function (q) { return [c[0] + (q[1] - c[1]), c[1] - (q[0] - c[0]), q[2]] }
      : o.axe === "z" ? function (q) { return [q[0], c[1] - (q[2] - c[2]), c[2] + (q[1] - c[1])] } : null;
    function moyen(q, T) { var m = [0, 0, 0]; q.forEach(function (p) { m[0] += p[0] / q.length; m[1] += p[1] / q.length; m[2] += p[2] / q.length; }); return T(m); }
    function f(pts, ferme, coul) { F.push({ p: rot ? pts.map(rot) : pts, coul: coul || col, ferme: o.double ? false : ferme !== false, op: op, trait: o.trait }); }
    if (o.f === "boite" && o.div !== false && Math.max(o.d[0], o.d[2]) > 70) {
      /* grande boîte : découpée en carreaux, sinon le tri par profondeur (peintre) la place mal
         devant ou derrière les petits objets posés dessus. Seules les faces extérieures sont émises. */
      var D = o.d, nx = Math.ceil(D[0] / 45), nz = Math.ceil(D[2] / 45), sx = D[0] / nx, sz = D[2] / nz,
        X0 = c[0] - D[0] / 2, Z0 = c[2] - D[2] / 2, Y0 = c[1] - D[1] / 2, Y1 = c[1] + D[1] / 2,
        cDes = o.dessus ? hex(o.dessus) : null, cCot = o.cote ? hex(o.cote) : null;
      for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) {
        var a0 = X0 + i * sx, a1 = a0 + sx, b0 = Z0 + j * sz, b1 = b0 + sz;
        f([[a0, Y1, b0], [a0, Y1, b1], [a1, Y1, b1], [a1, Y1, b0]], true, cDes);
        f([[a0, Y0, b0], [a1, Y0, b0], [a1, Y0, b1], [a0, Y0, b1]]);
        if (j === nz - 1) f([[a0, Y0, b1], [a1, Y0, b1], [a1, Y1, b1], [a0, Y1, b1]], true, cCot);
        if (j === 0) f([[a1, Y0, b0], [a0, Y0, b0], [a0, Y1, b0], [a1, Y1, b0]], true, cCot);
        if (i === nx - 1) f([[a1, Y0, b1], [a1, Y0, b0], [a1, Y1, b0], [a1, Y1, b1]], true, cCot);
        if (i === 0) f([[a0, Y0, b0], [a0, Y0, b1], [a0, Y1, b1], [a0, Y1, b0]], true, cCot);
      }
    } else if (o.f === "boite") {
      var d = o.d, x0 = c[0] - d[0] / 2, x1 = c[0] + d[0] / 2, y0 = c[1] - d[1] / 2, y1 = c[1] + d[1] / 2, z0 = c[2] - d[2] / 2, z1 = c[2] + d[2] / 2;
      var dessus = o.dessus ? hex(o.dessus) : null, cote = o.cote ? hex(o.cote) : null;
      f([[x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [x1, y1, z0]], true, dessus);          /* dessus */
      f([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]]);                        /* dessous */
      f([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], true, cote);            /* avant */
      f([[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]], true, cote);            /* arrière */
      f([[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], true, cote);            /* droite */
      f([[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], true, cote);            /* gauche */
    } else if (o.f === "cylindre" || o.f === "cone") {
      var n = o.n || 18, r = o.r, h = o.h, r2 = o.f === "cone" ? (o.r2 || 0.001) : (o.r2 == null ? r : o.r2), bas = [], haut = [];
      for (k = 0; k < n; k++) { var a = 2 * Math.PI * k / n; bas.push([c[0] + r * Math.cos(a), c[1], c[2] + r * Math.sin(a)]); haut.push([c[0] + r2 * Math.cos(a), c[1] + h, c[2] + r2 * Math.sin(a)]); }
      for (k = 0; k < n; k++) { var k2 = (k + 1) % n; f([bas[k], haut[k], haut[k2], bas[k2]]); }
      f(haut.slice().reverse(), true, o.dessus ? hex(o.dessus) : null); f(bas.slice());
    } else if (o.f === "sphere") {
      var R = typeof o.r === "number" ? [o.r, o.r, o.r] : o.r, nl = o.n || 14, nm = o.m || 9, P = [];
      for (i = 0; i <= nm; i++) { P.push([]); var t = Math.PI * i / nm; for (j = 0; j < nl; j++) { var u = 2 * Math.PI * j / nl; P[i].push([c[0] + R[0] * Math.sin(t) * Math.cos(u), c[1] + R[1] * Math.cos(t), c[2] + R[2] * Math.sin(t) * Math.sin(u)]); } }
      for (i = 0; i < nm; i++) for (j = 0; j < nl; j++) { var j2 = (j + 1) % nl; var qs = [P[i][j], P[i][j2], P[i + 1][j2], P[i + 1][j]]; if (o.trou && qs.every(function (q) { return o.trou([q[0] - c[0], q[1] - c[1], q[2] - c[2]]); })) continue; f(qs.filter(function (q, x, s) { return x === 0 || q.join() !== s[x - 1].join() }), true, o.teintes && moyen(qs, o.teintes)); }
    } else if (o.f === "tour") {
      /* pièce tournée : profil [[rayon, hauteur], …] ; ez aplatit la profondeur */
      var nt = o.n || 18, ez = o.ez || 1, A = o.pr.map(function (q) { var L = []; for (k = 0; k < nt; k++) { var a = 2 * Math.PI * k / nt; L.push([c[0] + q[0] * Math.cos(a), c[1] + q[1], c[2] + q[0] * ez * Math.sin(a)]); } return L; });
      for (i = 0; i < A.length - 1; i++) for (k = 0; k < nt; k++) { j = (k + 1) % nt; f([A[i][k], A[i + 1][k], A[i + 1][j], A[i][j]]); }
    } else if (o.f === "maille") {
      o.faces.forEach(function (q) { f(q, !!o.ferme, o.teintes && moyen(q, o.teintes)); });
    } else if (o.f === "poly") {
      f(o.pts.map(function (q) { return [q[0], q[1], q[2]] }), false);
    }
    return F;
  }

  /* objets détaillés : leur fichier n'est chargé que si une planche de la page s'en sert */
  var BASE = /^(boite|cylindre|cone|sphere|tour|maille|poly)$/, MODELES = /^(autocar|reveil|unite|microscope|tamtam|telephone|mangue|avocat|balance|sirop|comprimes|thermometre|stethoscope|biberon|pagne|livre|lampe|monobloc|fauteuil|amphore|lanterne|tente|minuterie|marionnette)$/, SCIENCES = /^(molecule|atome|fiole|electrolyseur|rechaud|bocal|tourdistillation|engrenage|poulie|courroie|moteuratelier|moulin|camionnette|moteur4t|moteurcc|alternateur|oscilloscope|compteur|fer|chauffeeau|portefusible|prise|appareilterre|escalier|groupe|maisonplan|gaz|piececoupee|sacpente)$/, FICHIERS = {};
  function manque(M) {
    var O = W.VRT.objets3d, k = null; if (O) M.objets.forEach(function (o) { if (!BASE.test(o.f) && O.noms.indexOf(o.f) < 0) { var f = MODELES.test(o.f) ? "modeles" : SCIENCES.test(o.f) ? "sciences" : "milieux"; if (FICHIERS[f] !== "fini") k = f; } }); return k;
  }
  function charger(f, suite) {
    var L = FICHIERS[f]; if (L) { L.push(suite); return; } L = FICHIERS[f] = [suite];
    var s = document.querySelector('script[src*="planche3d.js"]'), n = document.createElement("script"); n.src = (s ? s.getAttribute("src") : "planche3d.js").replace("planche3d.js", "planche3d-" + f + ".js");
    n.onload = n.onerror = function () { FICHIERS[f] = "fini"; L.forEach(function (g) { g(); }); }; document.head.appendChild(n);
  }
  function monter(boite, M) {
    var f = manque(M); if (f) { boite.style.minHeight = "240px"; charger(f, function () { boite.style.minHeight = ""; monter(boite, M); }); return { dessiner: function () {}, tracer: function () {} }; }
    /* objets tout faits (cocotier, case, locomotive…) : remplacés par leurs pièces */
    if (W.VRT.objets3d) M = Object.assign({}, M, { objets: W.VRT.objets3d.etendre(M.objets, M.alt) });
    var H = M.h || 380, rx = M.rx == null ? -24 : M.rx, ry = M.ry == null ? 32 : M.ry, ech = M.echelle || 1, ecl = 0, auto = false, raf = 0;
    var LUM = norm(M.lumiere || [-0.4, 0.8, -0.6]);
    /* 16/11/2026 : rendu réaliste. Une sphère de rayon unique est dessinée lisse (dégradé radial,
       reflet, ombre portée au sol) au lieu de facettes ; M.lisse = false garde les facettes. */
    var uid = "p3d" + (++UID), GR = {};
    var objets = M.objets.map(function (o) {
      var lisse = M.lisse !== false && o.f === "sphere" && typeof o.r === "number" && o.lisse !== false;
      return { o: o, F: lisse ? [] : faces(o), sph: lisse, ec: o.ec || [0, 0, 0] };
    });
    var VUE = [0, 0, -1], DEMI = norm([LUM[0] + VUE[0], LUM[1] + VUE[1], LUM[2] + VUE[2]]);
    function degrade(coul, op) {
      var cle = coul + "-" + (op == null ? 1 : op);
      if (GR[cle]) return GR[cle].id;
      var c = hex(coul), id = uid + "g" + Object.keys(GR).length;
      var fx = (50 + DEMI[0] * 34).toFixed(0), fy = (50 - DEMI[1] * 34).toFixed(0), o = op == null ? 1 : op;
      GR[cle] = { id: id, html: '<radialGradient id="' + id + '" cx="' + fx + '%" cy="' + fy + '%" r="78%" fx="' + fx + '%" fy="' + fy + '%">' +
        '<stop offset="0" stop-color="#fff" stop-opacity="' + o + '"/><stop offset=".1" stop-color="' + teinteS(c, 1.18, .45) + '" stop-opacity="' + o + '"/>' +
        '<stop offset=".42" stop-color="' + teinte(c, 1) + '" stop-opacity="' + o + '"/><stop offset=".82" stop-color="' + teinte(c, .62) + '" stop-opacity="' + o + '"/>' +
        '<stop offset="1" stop-color="' + teinte(c, .4) + '" stop-opacity="' + o + '"/></radialGradient>' };
      return id;
    }
    var marge = M.etiquettes && M.etiquettes.length ? 190 : 0, cx = LARG / 2, cy = H / 2 + (M.dy || 0);

    boite.classList.add("p3d-boite");
    boite.innerHTML = '<div class="p3d-vue"><div class="p3d-zoom" role="group" aria-label="Zoom"><button type="button" data-p3d="moins" aria-label="Dézoomer">−</button><button type="button" data-p3d="plus" aria-label="Zoomer">+</button><button type="button" data-p3d="plein" aria-label="Plein écran" title="Plein écran"><svg viewBox="0 0 24 24" width="15" height="15" class="pic" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>' +
      '<svg class="p3d-svg" viewBox="0 0 ' + LARG + ' ' + H + '" role="img" tabindex="0" aria-label="' + esc(M.alt || "Planche en trois dimensions") + ' — flèches du clavier pour tourner"></svg></div>' +
      '<div class="p3d-cmd"><button type="button" data-p3d="auto">Tourner tout seul</button><button type="button" data-p3d="face">Vue de départ</button>' +
      (M.eclate ? '<button type="button" data-p3d="jouer">' + esc(M.jouer || "Animer") + '</button>' : '') + (M.eclate ? '<label class="p3d-ecl"><span>' + esc(M.eclate) + '</span><input type="range" min="0" max="1" step="0.02" value="0"></label>' : '') +
      '<span class="p3d-aide">Fais glisser le dessin pour le tourner</span></div>';
    var svg = boite.querySelector(".p3d-svg");

    /* 25/12/2026 : rendu par la carte graphique (planche3d-gl.js), dans un canvas placé sous le SVG.
       Le SVG ne porte plus que les légendes et reçoit les gestes. Sans WebGL, il dessine tout comme avant. */
    var R3 = null, toile = null, ctx = null, essaye = false, visible = !("IntersectionObserver" in W), demande = 0, repos = 0;
    function materiel() {
      if (essaye) return; essaye = true;
      try { R3 = W.VRT.gl3d && M.gl !== false ? W.VRT.gl3d.preparer(M, faces) : null; } catch (e) { R3 = null; }
      if (!R3) return;
      toile = document.createElement("canvas"); toile.className = "p3d-toile"; toile.setAttribute("aria-hidden", "true"); toile.style.cssText = "position:absolute;pointer-events:none";
      ctx = toile.getContext("2d"); boite.classList.add("p3d-gl"); svg.parentNode.insertBefore(toile, svg); svg.parentNode.style.position = "relative";
      svg.style.setProperty("background", "none", "important"); svg.style.position = "relative";
    }
    function peindre(fin) {
      var a = svg.getBoundingClientRect(), b = svg.parentNode.getBoundingClientRect(); if (!a.width) return true;
      var k = Math.min(W.devicePixelRatio || 1, fin ? 2 : 1.5), l = Math.min(1440, Math.round(a.width * k)), h = Math.round(l * H / LARG);
      if (toile.width !== l || toile.height !== h) { toile.width = l; toile.height = h; }
      var hh = a.width * H / LARG;
      toile.style.left = (a.left - b.left) + "px"; toile.style.top = (a.top - b.top + (a.height - hh) / 2) + "px"; toile.style.width = a.width + "px"; toile.style.height = hh + "px";
      return R3.rendre(ctx, { rx: rx, ry: ry, s: ech * zoom, cx: cx, cy: cy, H: H, ecl: ecl, arc: M.arc ? M.arc * 4 * ecl * (1 - ecl) : 0, w: l, h: h, fin: fin });
    }
    function tourner(p, dec) {
      /* M.arc : les pièces déplacées décrivent une parabole (une boule sort de l'urne par le haut) */
      var lv = M.arc && (dec[0] || dec[1] || dec[2]) ? M.arc * 4 * ecl * (1 - ecl) : 0;
      var x = p[0] + dec[0] * ecl, y = p[1] + dec[1] * ecl + lv, z = p[2] + dec[2] * ecl;
      var a = ry * Math.PI / 180, b = rx * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      var x1 = x * ca - z * sa, z1 = x * sa + z * ca;          /* autour de y */
      var y2 = y * cb - z1 * sb, z2 = y * sb + z1 * cb;        /* autour de x */
      return [x1, y2, z2];
    }
    var zoom = 1;   /* 16/11/2026 : zoom (boutons, molette en plein écran, pincement) */
    function proj(q) { var s = ech * zoom * 900 / (900 + q[2]); return [cx + q[0] * s, cy - q[1] * s]; }

    /* une seule image par rafraîchissement d'écran, et rien hors de l'écran */
    function dessiner() { if (!demande && visible) demande = requestAnimationFrame(function () { demande = 0; tracer(false); }); }
    function tracer(fin) {
      var liste = [], face = Math.max(0, tourner([0, 0, 0], [0, 0, 0])[2] - tourner([0, 0, -1], [0, 0, 0])[2]); materiel(); clearTimeout(repos);
      if (R3 && !peindre(fin)) { toile.remove(); R3 = null; boite.classList.remove("p3d-gl"); svg.style.removeProperty("background"); }
      if (R3 && !fin) repos = setTimeout(function () { tracer(true); }, 140);
      if (!R3) objets.forEach(function (ob) {
        ob.F.forEach(function (fc) {
          var R = fc.p.map(function (p) { return tourner(p, ob.o.ecp ? ob.o.ecp(p) : ob.ec) });
          if (R.length < 3) return;
          var nrm = norm(vect(sous(R[1], R[0]), sous(R[2], R[0])));
          if (fc.ferme && nrm[2] > 0.02) return;                      /* face cachée (on regarde vers +z) */
          if (!fc.ferme && nrm[2] > 0) nrm = [-nrm[0], -nrm[1], -nrm[2]];
          var l = nrm[0] * LUM[0] + nrm[1] * LUM[1] + nrm[2] * LUM[2];
          var hv = -(nrm[0] * DEMI[0] + nrm[1] * DEMI[1] + nrm[2] * DEMI[2]), sp = Math.pow(Math.max(0, -hv), 30) * (fc.op < 1 ? 0.75 : 0.32);
          var k = 0.58 + 0.5 * Math.max(0, l), z = 0;
          R.forEach(function (q) { z += q[2] }); z = z / R.length - (ob.o.dev || 0) * face;
          liste.push({ z: z, d: R.map(proj), c: teinteS(fc.coul, k, sp), op: fc.op, tr: fc.trait });
        });
        if (ob.sph) {
          var o = ob.o, q = tourner(o.c, ob.ec), e = ech * zoom * 900 / (900 + q[2]), P = proj(q), r = o.r * e;
          var sol = tourner([o.c[0], o.c[1] - o.r, o.c[2]], ob.ec), Ps = proj(sol), ry = Math.max(2, r * 0.32 * Math.abs(Math.sin((rx || -20) * Math.PI / 180)) + r * 0.12);
          if (o.ombre !== false) liste.push({ z: q[2] + o.r * 0.9, html: '<ellipse cx="' + Ps[0].toFixed(1) + '" cy="' + (Ps[1] + 1).toFixed(1) + '" rx="' + (r * 0.95).toFixed(1) + '" ry="' + ry.toFixed(1) + '" fill="url(#' + uid + 'om)"/>' });
          liste.push({ z: q[2], html: '<circle cx="' + P[0].toFixed(1) + '" cy="' + P[1].toFixed(1) + '" r="' + r.toFixed(1) + '" fill="url(#' + degrade(o.coul || "#9DB4D8", o.op) + ')"/>' +
            (o.op == null || o.op >= 1 ? '<ellipse cx="' + (P[0] + DEMI[0] * r * 0.42).toFixed(1) + '" cy="' + (P[1] - DEMI[1] * r * 0.42).toFixed(1) + '" rx="' + (r * 0.22).toFixed(1) + '" ry="' + (r * 0.13).toFixed(1) + '" fill="#fff" opacity=".75" transform="rotate(-35 ' + (P[0] + DEMI[0] * r * 0.42).toFixed(1) + ' ' + (P[1] - DEMI[1] * r * 0.42).toFixed(1) + ')"/>' : '') });
        }
      });
      liste.sort(function (a, b) { return b.z - a.z });
      var h = '<defs><radialGradient id="' + uid + 'om"><stop offset="0" stop-color="#001136" stop-opacity=".32"/><stop offset="1" stop-color="#001136" stop-opacity="0"/></radialGradient>' +
        Object.keys(GR).map(function (k) { return GR[k].html }).join("") + '</defs>' + liste.map(function (P) {
        if (P.html) return P.html;
        return '<path d="M' + P.d.map(function (q) { return q[0].toFixed(1) + " " + q[1].toFixed(1) }).join("L") + 'Z" fill="' + P.c + '"' + (P.op < 1 ? ' fill-opacity="' + P.op + '"' : '') +
          (P.op < 1 && !P.tr ? ' stroke="none"/>' : ' stroke="' + (P.tr || P.c) + '" stroke-width="' + (P.tr ? 0.8 : 0.6) + '" stroke-linejoin="round"/>');
      }).join("");
      /* légendes : un trait de rappel vers la marge, espacées pour ne jamais se chevaucher */
      if (M.etiquettes && etroit()) {
        /* téléphone : des pastilles numérotées sur l'objet, la légende en clair sous le dessin */
        M.etiquettes.forEach(function (e, i) { var q = proj(tourner(e.p, e.ec || [0, 0, 0]));
          h += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="15" fill="#001136" stroke="#fff" stroke-width="3"/><text x="' + q[0].toFixed(1) + '" y="' + (q[1] + 6).toFixed(1) + '" text-anchor="middle" font-size="17" font-weight="600" fill="#fff">' + (i + 1) + '</text>'; });
      } else if (M.etiquettes && R3) {
        /* pastilles des labos : au-dessus du point, avec une petite tige ; elles s'écartent sans jamais se couvrir */
        var L = M.etiquettes.map(function (e, i) { var q = proj(tourner(e.p, e.ec || [0, 0, 0])), w = mesure(e.t) + 20; return { x: q[0], y: q[1], t: e.t, w: w, bx: Math.max(6, Math.min(LARG - w - 6, q[0] - w / 2)), by: Math.max(6, q[1] - 40) }; }).sort(function (a, b) { return b.y - a.y; });
        var bb = emprise(), larg = bb && bb[1] - bb[0];
        if (bb && L.length > 1 && larg < LARG * .6) {
          /* objet isolé : les pastilles se rangent de part et d'autre, reliées par un trait, sans rien cacher */
          var C = [[], []]; L.slice().sort(function (a, b) { return a.x - b.x; }).forEach(function (e, i, T) { var m = e.x - (bb[0] + bb[1]) / 2; e.k = Math.abs(m) > larg * .08 ? +(m > 0) : i < T.length / 2 ? 0 : 1; C[e.k].push(e); });
          C.forEach(function (K, k) {
            K.sort(function (a, b) { return a.y - b.y; }); K.forEach(function (e, i) { e.bx = k ? Math.min(LARG - e.w - 6, bb[1] + 22) : Math.max(6, bb[0] - 22 - e.w); e.by = Math.max(i ? K[i - 1].by + 31 : 6, Math.min(H - 34, e.y - 13)); });
            for (var i = K.length - 1, m = H - 32; i >= 0; i--) { K[i].by = Math.min(K[i].by, m); m = K[i].by - 31; }
          });
        } else L.forEach(function (e, i) { for (var n = 0; n < 12; n++) { var c = L.slice(0, i).filter(function (f) { return e.bx < f.bx + f.w + 6 && f.bx < e.bx + e.w + 6 && Math.abs(e.by - f.by) < 28; })[0]; if (!c) break; if (c.by - 29 > 4) e.by = c.by - 29; else { e.bx = c.bx + c.w + 7 + e.w < LARG ? c.bx + c.w + 7 : Math.max(4, c.bx - e.w - 7); e.by = c.by; } } });
        h += L.map(function (e) { return '<path d="M' + (e.k == null ? Math.max(e.bx + 10, Math.min(e.bx + e.w - 10, e.x)) : e.k ? e.bx : e.bx + e.w).toFixed(1) + " " + (e.by + (e.k == null ? 24 : 12.5)).toFixed(1) + "L" + e.x.toFixed(1) + " " + e.y.toFixed(1) + '" stroke="#6F86B8" stroke-width="1.4"/><circle cx="' + e.x.toFixed(1) + '" cy="' + e.y.toFixed(1) + '" r="2.6" fill="#1E499B"/>'; }).join("") +
          L.map(function (e) { return '<rect x="' + e.bx.toFixed(1) + '" y="' + e.by.toFixed(1) + '" width="' + e.w.toFixed(1) + '" height="25" rx="7" fill="#fff" stroke="#DCE5F5"/><text x="' + (e.bx + e.w / 2).toFixed(1) + '" y="' + (e.by + 17).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="700" fill="#142554">' + esc(e.t) + '</text>'; }).join("");
      } else if (M.etiquettes) {
        var cotes = { g: [], d: [] };
        M.etiquettes.forEach(function (e) { var q = proj(tourner(e.p, e.ec || [0, 0, 0])); cotes[e.cote === "d" ? "d" : "g"].push({ x: q[0], y: q[1], t: e.t }); });
        /* chaque légende est collée au bord (jamais rognée) ; un trait la relie à son point */
        ["g", "d"].forEach(function (s) {
          var L = cotes[s].sort(function (a, b) { return a.y - b.y }), pas = 24;
          L.forEach(function (e, i) { e.ty = Math.max(e.y, i ? L[i - 1].ty + pas : 18); });
          for (var i = L.length - 1; i >= 0; i--) { var max = i === L.length - 1 ? H - 8 : L[i + 1].ty - pas; if (L[i].ty > max) L[i].ty = max; }
          L.forEach(function (e) {
            var w = Math.min(marge - 14, e.t.length * 6.5), bx = s === "g" ? 8 : LARG - 8, fin = s === "g" ? bx + w + 6 : bx - w - 6;
            h += '<path d="M' + bx + " " + (e.ty + 5).toFixed(1) + "L" + fin + " " + (e.ty + 5).toFixed(1) + "L" + e.x.toFixed(1) + " " + e.y.toFixed(1) + '" fill="none" stroke="#001136" stroke-width="1" opacity=".7"/>' +
              '<circle cx="' + e.x.toFixed(1) + '" cy="' + e.y.toFixed(1) + '" r="3" fill="#fff" stroke="#001136" stroke-width="1.5"/>' +
              '<text x="' + bx + '" y="' + e.ty.toFixed(1) + '" text-anchor="' + (s === "g" ? "start" : "end") + '" font-size="12" font-weight="600" fill="#001136" stroke="#fff" stroke-width="3.5" stroke-linejoin="round" paint-order="stroke"' + (e.t.length * 6.5 > w ? ' textLength="' + w + '" lengthAdjust="spacingAndGlyphs"' : '') + '>' + esc(e.t) + '</text>';
          });
        });
      }
      svg.innerHTML = h;
      if (leg) leg.hidden = !etroit();
    }
    /* emprise à l'écran des objets, sans le plateau ni le sol qui les portent */
    var EB = null; function emprise() {
      if (!EB) { EB = [[1e9, 1e9, 1e9, -1e9, -1e9, -1e9], [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]]; M.objets.forEach(function (o) { if (o.f === "boite" && o.d[1] <= 14 && o.d[0] >= 200) return; var e = o.ec || [0, 0, 0]; faces(o).forEach(function (f) { f.p.forEach(function (p) { for (var i = 0; i < 3; i++) for (var j = 0; j < 2; j++) { var v = p[i] + j * e[i]; if (v < EB[j][i]) EB[j][i] = v; if (v > EB[j][i + 3]) EB[j][i + 3] = v; } }); }); }); }
      if (EB[0][0] > EB[0][3]) return null; var b = EB[0].map(function (v, i) { return v + (EB[1][i] - v) * ecl; }), x0 = 1e9, x1 = -1e9;
      for (var k = 0; k < 8; k++) { var q = proj(tourner([b[k & 1 ? 3 : 0], b[k & 2 ? 4 : 1], b[k & 4 ? 5 : 2]], [0, 0, 0]))[0]; x0 = Math.min(x0, q); x1 = Math.max(x1, q); } return [x0, x1];
    }
    var regle = null; function mesure(t) { try { regle = regle || document.createElement("canvas").getContext("2d"); regle.font = "700 12.5px " + (getComputedStyle(svg).fontFamily || "Arial"); return regle.measureText(t).width; } catch (e) { return t.length * 7; } }
    function etroit() { return boite.clientWidth > 0 && boite.clientWidth < 520; }
    var leg = null;
    if (M.etiquettes) {
      leg = document.createElement("ol"); leg.className = "p3d-leg";
      leg.innerHTML = M.etiquettes.map(function (e, i) { return "<li>" + esc(e.t.replace(/^(\d+)\. /, function (m, n) { return +n === i + 1 ? "" : m; })) + "</li>" }).join("");
      boite.insertBefore(leg, boite.querySelector(".p3d-cmd"));
      /* en mode étroit, l'objet occupe toute la largeur : on récupère la place des marges */
      if (etroit()) cx = LARG / 2;
    }
    W.addEventListener("resize", function () { dessiner() });
    W.addEventListener("beforeprint", function () { tracer(true); });
    /* cadrage : la planche est centrée et tient toujours dans le cadre au départ (avant : objets coupés sur téléphone) */
    (function cadrer() {
      var b = [1e9, 1e9, -1e9, -1e9], a0 = ecl, etr = !leg || etroit();
      function voir(p, dec) { var q = proj(tourner(p, dec)); b[0] = Math.min(b[0], q[0]); b[1] = Math.min(b[1], q[1]); b[2] = Math.max(b[2], q[0]); b[3] = Math.max(b[3], q[1]); }
      [0, 1].forEach(function (e) {
        if (e && !M.eclate) return; ecl = e;
        objets.forEach(function (ob) {
          var o = ob.o; if (o.f === "sphere") { var r = typeof o.r === "number" ? [o.r, o.r, o.r] : o.r; [[r[0], 0, 0], [0, r[1], 0], [0, 0, r[2]]].forEach(function (d) { voir([o.c[0] + d[0], o.c[1] + d[1], o.c[2] + d[2]], ob.ec); voir([o.c[0] - d[0], o.c[1] - d[1], o.c[2] - d[2]], ob.ec); }); }
          else ob.F.forEach(function (f) { f.p.forEach(function (p) { voir(p, ob.ec); }); });
        });
      });
      ecl = a0; if (b[2] <= b[0]) return;
      var k = Math.min(1.35, (LARG - (etr || W.VRT.gl3d ? 40 : 200)) / (b[2] - b[0]), (H - (W.VRT.gl3d ? 74 : 34)) / (b[3] - b[1]));
      if (!etr) k = Math.min(k, 1.12);
      ech *= k; cx = LARG / 2 - k * ((b[0] + b[2]) / 2 - cx); cy = H / 2 + (W.VRT.gl3d ? 8 : 0) - k * ((b[1] + b[3]) / 2 - cy);
    })();
    /* image à enregistrer : le rendu et les légendes dans un seul SVG */
    svg.pourImage = function () {
      tracer(true); var c = svg.cloneNode(true); if (!R3) return c;
      var i = document.createElementNS(NS, "image"); i.setAttribute("href", toile.toDataURL("image/png")); i.setAttribute("width", LARG); i.setAttribute("height", H); c.insertBefore(i, c.firstChild); return c;
    };

    /* glisser pour tourner (souris, doigt, stylet) */
    var tient = null;
    svg.addEventListener("pointerdown", function (e) { tient = [e.clientX, e.clientY]; arreter(); try { svg.setPointerCapture(e.pointerId) } catch (x) {} });
    svg.addEventListener("pointermove", function (e) {
      if (!tient) return; var k = 360 / Math.max(260, svg.getBoundingClientRect().width);
      ry += (e.clientX - tient[0]) * k; rx = Math.max(-85, Math.min(85, rx - (e.clientY - tient[1]) * k)); tient = [e.clientX, e.clientY]; dessiner();
    });
    ["pointerup", "pointercancel"].forEach(function (t) { svg.addEventListener(t, function () { tient = null }) });
    svg.addEventListener("keydown", function (e) {
      var m = { ArrowLeft: [0, -8], ArrowRight: [0, 8], ArrowUp: [-8, 0], ArrowDown: [8, 0] }[e.key]; if (!m) return;
      e.preventDefault(); arreter(); rx = Math.max(-85, Math.min(85, rx + m[0])); ry += m[1]; dessiner();
    });
    function arreter() { auto = false; cancelAnimationFrame(raf); var b = boite.querySelector('[data-p3d=auto]'); if (b) b.setAttribute("aria-pressed", "false"); }
    function boucle() { if (visible) { ry += 0.35; dessiner(); } if (auto) raf = requestAnimationFrame(boucle); }
    boite.querySelector('[data-p3d=auto]').addEventListener("click", function () { if (auto) return arreter(); auto = true; this.setAttribute("aria-pressed", "true"); boucle(); });
    boite.querySelector('[data-p3d=face]').addEventListener("click", function () { arreter(); rx = M.rx == null ? -24 : M.rx; ry = M.ry == null ? 32 : M.ry; dessiner(); });
    var cur = boite.querySelector(".p3d-ecl input");
    if (cur) cur.addEventListener("input", function () { ecl = +cur.value; dessiner(); });
    function zoomer(f) { zoom = Math.max(0.6, Math.min(3, zoom * f)); dessiner(); }
    boite.querySelector('[data-p3d=plus]').addEventListener("click", function () { zoomer(1.25); });
    boite.querySelector('[data-p3d=moins]').addEventListener("click", function () { zoomer(1 / 1.25); });
    var hote = boite.closest("figure") || boite, bPlein = boite.querySelector('[data-p3d=plein]');
    function plein(on) {
      hote.classList.toggle("p3d-plein", on); document.documentElement.classList.toggle("zoom-actif", on);
      bPlein.setAttribute("aria-label", on ? "Quitter le plein écran" : "Plein écran"); bPlein.setAttribute("aria-pressed", on ? "true" : "false");
      if (!on) zoom = 1; dessiner(); if (on) svg.focus();
    }
    bPlein.addEventListener("click", function () { plein(!hote.classList.contains("p3d-plein")); });
    W.addEventListener("keydown", function (e) { if (e.key === "Escape" && hote.classList.contains("p3d-plein")) plein(false); });
    svg.addEventListener("wheel", function (e) { if (!hote.classList.contains("p3d-plein") && !e.ctrlKey) return; e.preventDefault(); zoomer(e.deltaY < 0 ? 1.12 : 1 / 1.12); }, { passive: false });
    /* pincement à deux doigts : zoom (la rotation au doigt reste à un doigt) */
    var doigts = {}, d0 = 0, z0 = 1;
    svg.addEventListener("pointerdown", function (e) { doigts[e.pointerId] = [e.clientX, e.clientY]; var k = Object.keys(doigts); if (k.length === 2) { var a = doigts[k[0]], b = doigts[k[1]]; d0 = Math.hypot(a[0] - b[0], a[1] - b[1]); z0 = zoom; tient = null; } });
    svg.addEventListener("pointermove", function (e) { if (!doigts[e.pointerId]) return; doigts[e.pointerId] = [e.clientX, e.clientY]; var k = Object.keys(doigts); if (k.length === 2 && d0) { var a = doigts[k[0]], b = doigts[k[1]]; zoom = Math.max(0.6, Math.min(3, z0 * Math.hypot(a[0] - b[0], a[1] - b[1]) / d0)); tient = null; dessiner(); } }, true);
    ["pointerup", "pointercancel"].forEach(function (t) { svg.addEventListener(t, function (e) { delete doigts[e.pointerId]; if (Object.keys(doigts).length < 2) d0 = 0; }); });
    var jouer = boite.querySelector('[data-p3d=jouer]');
    if (jouer) jouer.addEventListener("click", function () {
      arreter(); var de = ecl, vers = ecl > 0.5 ? 0 : 1, t0 = 0, D = W.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 1500;
      (function pas(t) { if (!t0) t0 = t; var u = Math.min(1, (t - t0) / D), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        ecl = de + (vers - de) * e; if (cur) cur.value = ecl; dessiner(); if (u < 1) raf = requestAnimationFrame(pas); })(performance.now());
    });
    /* un tour de présentation quand la planche apparaît (sauf « réduire les animations ») */
    if ("IntersectionObserver" in W && !W.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      var vu = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { vu.disconnect(); var n = 0, d0 = ry; (function pas() { n++; ry = d0 + 40 * Math.sin(n / 60 * Math.PI); dessiner(); if (n < 60 && !tient) raf = requestAnimationFrame(pas); })(); } }, { threshold: 0.5 });
      vu.observe(boite);
    }
    if (!visible) new IntersectionObserver(function (es) { visible = es[es.length - 1].isIntersecting; if (visible) dessiner(); }, { rootMargin: "250px" }).observe(boite);
    dessiner();
    return { dessiner: dessiner, tracer: tracer };
  }

  W.VRT = W.VRT || {}; W.VRT.p3d = { monter: monter, faces: faces };
})(window);
