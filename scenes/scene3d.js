/* ═══════════════════════════════════════════════════════════════════════════
   VÉRITAS — Scènes vivantes : mise en scène                        26/12/2026
   ───────────────────────────────────────────────────────────────────────────
   scene.js garde la main (texte, jauges, questions). Ce module ne fait que jouer :
     VRT_SCENE3D.monter(plateau, distribution, { nom, tete, texte, perdu }) → Promise
     inst.jouer({ decor, amb, presents, parle, pense, emo, coupe })
   Les décors sont en volume (decors3d.js, three.js des laboratoires) ; les personnages
   sont dessinés (personnages.js) et posés dans la perspective du décor : même caméra,
   même lumière, ombre portée calculée par le soleil de la scène.
   Sans WebGL 2, ou le temps du chargement : la photo du décor (assets/decors) sert de fond.
   ═══════════════════════════════════════════════════════════════════════════ */
(function (W) {
  'use strict';
  var D = document, T, CALME = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function borne(x, a, b) { return x < a ? a : x > b ? b : x; }

  /* ── Personnages dessinés, posés dans l'image ─────────────────────────────── */
  var M = 170;   /* unités de dessin par mètre */
  var FOULE = ['#C2551F', '#2E7D8C', '#7B2D8E', '#D9A02E', '#2F8F5B', '#B8324A'];
  function hache(s) { var h = 7; s = String(s || ''); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 99991; return h; }
  /* fiche → options de dessin : voix, âge, et teinte de peau variée quand la fiche ne la dit pas */
  function fiche(p) {
    var q = W.VRT_PERSO && W.VRT_PERSO.genre ? W.VRT_PERSO.genre(p) : { g: 'h', age: 'adulte' }, L = Object.assign({}, p.look), h = hache(p.nom);
    if (!L.peau) L.peau = ['fonce', 'brun', 'tresfonce'][h % 3];
    if (q.age === 'jeune' && !L.metier && !L.tenue) L.metier = 'eleve';
    return { L: L, voix: q.g, jeune: q.age === 'jeune' && (L.metier === 'eleve' || (L.extra || []).indexOf('cartable') >= 0 || /élève|lycéen|schüler|\bstudent\b/i.test(p.nom || '')), h: h };
  }
  function troupe(hote, dist, opt) {
    var V = W.VRT_DESSIN, C = D.createElement('div'), P = {}, ordre = Object.keys(dist), etat = { presents: {}, tot: 1 }; C.className = 'sc-gens'; C.setAttribute('aria-hidden', 'true');
    function acteur(k) {
      if (P[k]) return P[k]; var a = fiche(dist[k]), g = dist[k].groupe; a.groupe = g; a.k = k; a.vb = g ? [-230, 460] : [-130, 260]; a.el = D.createElement('div'); a.el.className = 'vs-p'; a.el.style.setProperty('--d', (a.h % 40) / 10 + 's');
      a.el.innerHTML = '<svg viewBox="' + a.vb[0] + ' -385 ' + a.vb[1] + ' 410"><ellipse class="vs-sol" cx="0" cy="0" rx="' + (g ? 120 : 52) + '" ry="12"/><g class="vs-c"></g></svg>'; a.svg = a.el.firstChild; a.c = a.svg.lastChild; a.x = a.z = 0; C.appendChild(a.el); return (P[k] = a);
    }
    function dessine(a, o) {
      var cle = JSON.stringify(o); if (cle === a.cle) return; a.cle = cle; var s = '';
      if (a.groupe) [[-86, -16], [84, -20]].forEach(function (q, i) { var L = Object.assign({}, a.L, { objet: null, lunettes: !i && a.h % 2 === 0, vieux: false }); if (L.metier !== 'eleve' && !/policier|soldat|ouvrier/.test(L.metier || '')) { L.habit = FOULE[(a.h + i * 2 + 1) % 6]; if (L.coiffe === 'couronne') L.coiffe = null; } if (!/clair|pale/.test(L.peau)) L.peau = ['tresfonce', 'brun', 'fonce'][(a.h + i) % 3]; s += '<g transform="translate(' + q + ') scale(.95)">' + V.perso(L, { graine: a.k + i, voix: dist[a.k].voix ? a.voix : i ? 'f' : 'h', enfant: a.jeune, emo: o.emo, pose: 'repos' }) + '</g>'; });
      a.c.innerHTML = s + V.perso(a.L, { graine: dist[a.k].nom, voix: a.voix, enfant: a.jeune, emo: o.emo, parle: o.parle, pose: o.pose });
    }
    var T2 = { C: C, P: P, etat: etat, ordre: ordre,
      jouer: function (s, coupe) {
        Object.assign(etat, s); var ici = ordre.filter(function (k) { return etat.presents[k]; }), n = ici.length, e = n > 6 ? .74 : n > 4 ? .88 : 1.04, tot = 0, xs = []; ici.forEach(function (k) { var w = dist[k].groupe ? 1.6 : 1; xs.push(tot + w * e / 2); tot += w * e; }); etat.tot = tot; etat.n = n;
        ici.forEach(function (k, i) {
          var a = acteur(k), moi = k === etat.parle, neuf = !a.la; a.xb = xs[i] - tot / 2; a.zb = n > 2 && i % 2 ? -.34 : 0; if (moi) a.zb += .12;
          var qui = etat.parle && etat.presents[etat.parle] ? xs[ici.indexOf(etat.parle)] - tot / 2 : null, sens = qui != null && !moi ? (qui >= a.xb ? 1 : -1) : a.xb > .02 ? -1 : 1;
          if (moi && !etat.meme) a.tour = (a.tour || 0) + 1; dessine(a, { emo: moi ? etat.emo || '' : a.humeur || '', parle: moi ? 1 : 0, pose: moi ? (etat.pense ? 'pense' : etat.emo ? undefined : ['parle', 'explique', 'montre'][(a.tour || 0) % 3]) : undefined }); if (moi) a.humeur = /triste|peur|colere/.test(etat.emo || '') ? etat.emo : ''; else if (!etat.meme) a.humeur = '';
          a.el.className = 'vs-p' + (moi ? ' parle' : '') + (moi && etat.pense ? ' muet' : ''); a.c.style.transform = 'scaleX(' + sens + ')'; if (neuf) { a.la = true; a.el.style.display = ''; a.z = a.zb; a.x = coupe || CALME ? a.xb : a.xb + (a.xb < 0 ? -2.6 : 2.6); }
        });
        ordre.forEach(function (k) { if (P[k] && !etat.presents[k]) { P[k].la = false; P[k].el.style.display = 'none'; } });
      },
      /* proj(x, z) → { x, y, k } : point au sol en pixels, k pixels par mètre à cette profondeur */
      poser: function (dt, w, h, proj) {
        var L = [], faits = [], u = dt ? 1 - Math.exp(-dt * 4.2) : 1, q = etat.parle && etat.presents[etat.parle] ? P[etat.parle] : null;
        ordre.forEach(function (k) { var a = P[k]; if (!a || !etat.presents[k]) return; var dx = a.xb - a.x; a.x += dx * u; a.z += (a.zb - a.z) * u; a.el.classList.toggle('marche', Math.abs(dx) > .12 && !CALME);
          var o = proj(a.x, a.z), e = o.k / M; if (!a.e || Math.abs(e / a.e - 1) > .035) { a.e = e; a.svg.style.width = (a.vb[1] * e).toFixed(1) + 'px'; a.svg.style.height = (410 * e).toFixed(1) + 'px'; } a.el.style.transform = 'translate(' + (o.x + a.vb[0] * e).toFixed(2) + 'px,' + (o.y - 385 * e).toFixed(2) + 'px) scale(' + (e / a.e).toFixed(4) + ')'; a.el.style.zIndex = Math.round(100 + a.z * 50); a.px = o.x; a.py = o.y; a.ph = V.haut(a.L, a.jeune) * e; L.push({ k: k, x: o.x, y: o.y + 11 * e + 3 }); });
        L.sort(function (a, b) { return (b.k === etat.parle) - (a.k === etat.parle) || a.x - b.x; }); L.forEach(function (o) { var el = opt.nom && opt.nom(o.k); if (!el) return; var c = el.lastElementChild, lw = c.offsetWidth, lh = c.offsetHeight; if (!lw) return; var hors = o.x < -20 || o.x > w + 20, x = borne(o.x - lw / 2, 4, Math.max(4, w - lw - 4)), y = Math.min(o.y, h - lh - 4), t = 0; while (t++ < 4 && faits.some(function (f) { return x < f[0] + f[2] + 3 && x + lw + 3 > f[0] && y < f[1] + lh + 1 && y + lh + 1 > f[1]; })) y += lh + 2; if (y > h - lh - 2) hors = o.k !== etat.parle; el.style.visibility = hors ? 'hidden' : ''; if (!hors) { el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)'; faits.push([x, y, lw]); } });
        if (opt.tete) { if (q) opt.tete(q.px, q.py - q.ph); else opt.tete(null); }
      },
      muet: function () { var a = P[etat.parle]; if (a) a.el.classList.add('muet'); }
    };
    return T2;
  }

  /* ── Sans 3D : photo du décor, prise par la même caméra (tools/photos_decors.cjs) ── */
  var PHOTO = { w: 1280, h: 720, sol: .872, metre: .34 };   /* pieds à 87,2 % de la hauteur ; 1 m = 34 % */
  function fixe(hote, dist, opt) {
    var tr = opt.troupe || troupe(hote, dist, opt), F = D.createElement('div'), der = null, raf = 0, avant = 0; F.className = 'sc-photo'; hote.insertBefore(F, hote.firstChild); if (!tr.C.parentNode) hote.insertBefore(tr.C, F.nextSibling); hote.classList.add('sc-3d');
    function rendre(dt) { var w = hote.clientWidth, h = hote.clientHeight; if (!w || !h) return; var S = Math.max(w / PHOTO.w, h / PHOTO.h), H = PHOTO.h * S, etroit = w < 640, q = tr.etat.parle && tr.P[tr.etat.parle], k = Math.min(H * PHOTO.metre, (h - (opt.texte ? opt.texte() : 0) - 70) / 2.12, w / (etroit ? 2.1 : Math.max(3.2, tr.etat.tot + .6))), l = Math.max(0, tr.etat.tot / 2 + .3 - w / k / 2), cx = q && etroit ? borne(q.xb, -l, l) : 0, y = Math.min(h - 40, h - (1 - PHOTO.sol) * H + (H * PHOTO.metre - k) * .12); tr.poser(dt, w, h, function (x, z) { return { x: w / 2 + (x - cx) * k, y: y + z * k * .22, k: k * (1 + z * .06) }; }); }
    function image(ms) { raf = 0; var dt = Math.min(.05, avant ? (ms - avant) / 1000 : .016); avant = ms; rendre(dt); if (tr.ordre.some(function (k) { var a = tr.P[k]; return a && tr.etat.presents[k] && Math.abs(a.x - a.xb) > .004; })) raf = requestAnimationFrame(image); else avant = 0; }
    var tai = W.ResizeObserver && new ResizeObserver(function () { rendre(0); }); if (tai) tai.observe(hote);
    return { etat: tr.etat, troupe: tr, jouer: function (s) { var c = s.decor !== der; if (c) { der = s.decor; F.style.backgroundImage = 'url("' + (opt.racine || '../') + 'assets/decors/' + der + '.webp?v=' + V + '")'; } hote.setAttribute('data-jour', s.amb || ''); tr.jouer(s, c || s.coupe); if (CALME || c) rendre(0); else if (!raf) raf = requestAnimationFrame(image); }, muet: tr.muet, detruire: function () { cancelAnimationFrame(raf); if (tai) tai.disconnect(); F.remove(); } };
  }

  /* ── Mise en scène en volume ──────────────────────────────────────────────── */
  var V = 's20261228b';
  var AMB = { nuit: [.34, 0x9DB6FF, .5], deuil: [.5, 0xC9BEE6, .6], orage: [.42, 0xAEBEE0, .55], aube: [.85, 0xFFC58A, .85], chaleur: [1.15, 0xFFE2AE, 1.05] };
  function monter(hote, dist, opt) {
    opt = opt || {}; if (!W.VRT3D || !W.VRT3D.possible()) return Promise.reject(new Error('WebGL 2 absent'));
    return W.VRT3D.moteur().then(function (m) { T = m; return batir(hote, dist, opt); });
  }
  function batir(hote, dist, opt) {
    var petit = Math.min(screen.width, screen.height) < 700, dens = Math.min(W.devicePixelRatio || 1, petit ? 1.6 : 1.75), R = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }), C = R.domElement;
    R.setPixelRatio(dens); R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.05; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; C.className = 'sc-3d-toile'; C.setAttribute('aria-hidden', 'true');
    var scene = new T.Scene(), pm = new T.PMREMGenerator(R), env = pm.fromScene(new T.RoomEnvironment(), .04), cam = new T.PerspectiveCamera(28, 2, .1, 160); scene.environment = env.texture; pm.dispose();
    var cle = new T.DirectionalLight(0xffffff, 2.4), contre = new T.DirectionalLight(0xffffff, .8), hemi = new T.HemisphereLight(0xffffff, 0x8a7a66, .6), proj = new T.PointLight(0xFFF1DC, 0, 7, 1.6); cle.castShadow = true; cle.shadow.mapSize.setScalar(petit ? 1024 : 2048); cle.shadow.radius = 4; cle.shadow.bias = -.0005; cle.shadow.normalBias = .025; var so = cle.shadow.camera; so.left = so.bottom = -8; so.right = so.top = 8; so.near = 1; so.far = 40; scene.add(cle, cle.target, contre, hemi, proj);
    var tr = opt.troupe || troupe(hote, dist, opt), P = tr.P, etat = tr.etat, ordre = tr.ordre, dec = null, decNom = null, t = 0, raf = 0, avant = 0, vivant = true, vu = true, cx = 0, cd = 0, prem = true;
    var or = new T.Mesh(new T.RingGeometry(.3, .37, 48), new T.MeshBasicMaterial({ color: 0xFFC93C, transparent: true, opacity: .85, depthWrite: false })); or.rotation.x = -Math.PI / 2; scene.add(or);
    /* silhouettes invisibles : elles ne servent qu'à porter l'ombre des personnages au sol */
    var OMB = {}, mo = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), gT = new T.SphereGeometry(.2, 16, 12), gB = new T.LatheGeometry([[.001, .55], [.24, .56], [.2, .9], [.24, 1.18], [.07, 1.3], [.001, 1.3]].map(function (q) { return new T.Vector2(q[0], q[1]); }), 16), gR = new T.LatheGeometry([[.001, .04], [.3, .05], [.2, .95], [.24, 1.18], [.07, 1.3], [.001, 1.3]].map(function (q) { return new T.Vector2(q[0], q[1]); }), 16), gJ = new T.CylinderGeometry(.075, .07, .6, 10);
    function silhouette(a) { if (OMB[a.k]) return OMB[a.k]; var g = new T.Group(), rb = /boubou|robe/.test(a.L.tenue || '') || a.voix === 'f' && !a.jeune, n = a.groupe ? [0, -.5, .5] : [0]; n.forEach(function (d) { [[rb ? gR : gB, 0, 0], [gT, 0, 1.52]].concat(rb ? [] : [[gJ, -.09, .3], [gJ, .09, .3]]).forEach(function (q) { var m = new T.Mesh(q[0], mo); m.position.set(q[1] + d, q[2], 0); m.castShadow = true; g.add(m); }); }); if (a.jeune) g.scale.setScalar(.9); scene.add(g); return (OMB[a.k] = g); }
    function decor(nom) {
      if (nom === decNom) return; decNom = nom; if (dec) { scene.remove(dec.g); vider(dec.g); }
      var g = new T.Group(); scene.add(g); var K = W.VRT3D.trousse(g, null), f = (W.VRT_DECORS3D || {})[nom] || W.VRT_DECORS3D.village; K.petit = petit; dec = Object.assign({ g: g, K: K }, f(K)); situation(); lumieres();
    }
    function situation() { if (dec && W.VRT_DECORS3D.$situation) W.VRT_DECORS3D.$situation(dec, etat.amb || ''); }
    function vider(g) { g.traverse(function (o) { if (o.geometry && !o.geometry.partage) o.geometry.dispose(); [].concat(o.material || []).forEach(function (m) { if (m.map && !m.map.partage) m.map.dispose(); m.dispose(); }); }); }
    function lumieres() {
      var l = dec.lum || {}, a = AMB[etat.amb] || [1, null, 1], c = new T.Color(l.c == null ? 0xFFF3DC : l.c); if (a[1]) c.lerp(new T.Color(a[1]), dec.dedans ? .35 : .7); if (l.nuit && etat.amb === 'nuit') a = [1, null, 1];
      var pos = l.pos || [-6, 9, 7]; cle.position.set(pos[0], pos[1], pos[2]); cle.color.copy(c); cle.intensity = (l.i == null ? 2.5 : l.i) * a[0]; contre.position.set(-pos[0], 4, -5); contre.color.set(l.contre || 0xCFE2FF); contre.intensity = (l.ci == null ? .8 : l.ci) * a[2]; hemi.color.set(l.haut || 0xffffff); hemi.groundColor.set(l.bas || 0xB08A5E); hemi.intensity = (l.h == null ? .7 : l.h) * a[2]; scene.environmentIntensity = (l.env == null ? .5 : l.env) * a[2];
      if (dec.ciel) dec.ciel.material.color.setScalar(l.nuit ? 1 : Math.min(1, a[0] * 1.05)); scene.fog = dec.brume ? { isFog: true, name: '', color: new T.Color(dec.brume[0]).multiplyScalar(l.nuit ? 1 : Math.min(1, a[0] * 1.05)), near: dec.brume[1], far: dec.brume[2] } : null; proj.color.set(l.p || 0xFFF1DC); proj.intensity = a[0] < .6 || l.i < 1.4 ? 7 : 2.2;
      /* les personnages prennent la lumière du lieu */
      var b = borne(.62 + .38 * Math.min(1, cle.intensity / 2.1), .68, 1), chaud = c.r - c.b; tr.C.style.filter = b < .97 || Math.abs(chaud) > .3 ? 'brightness(' + b.toFixed(2) + ') saturate(' + (.8 + b * .2).toFixed(2) + ')' + (chaud > .3 ? ' sepia(' + Math.min(.3, chaud * .34).toFixed(2) + ')' : '') : ''; hote.setAttribute('data-jour', etat.amb || '');
    }
    var v3 = new T.Vector3(), lw = 0, lh = 0;
    function camera(dt) {
      var w = hote.clientWidth, h = hote.clientHeight; if (!w || !h) return false; if (w !== lw || h !== lh) { lw = w; lh = h; R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); dt = 0; }
      var tg = Math.tan(cam.fov * Math.PI / 360), tous = Math.max(1.3, (etat.tot || 1) / 2 + .3), q = etat.parle && P[etat.parle] && etat.presents[etat.parle] ? P[etat.parle].xb : null, etroit = cam.aspect < 1.25, L = etroit ? Math.min(tous, q == null ? 2.1 : 1.45) : tous, marge = Math.max(0, tous - L);
      /* place réservée au texte en haut de l'image : la tête reste sous la bulle */
      var place = borne(((opt.texte ? opt.texte() : 0) + 58) / h, .2, .67), d = Math.max(L / (tg * cam.aspect), 1.84 / (.87 - place) / 2 / tg, 1.32 / tg), fx = q == null ? 0 : etroit ? borne(q, -marge, marge) : q * .16; if (prem || !dt) { cx = fx; cd = d; prem = false; } else { cx += (fx - cx) * (1 - Math.exp(-dt * 2.4)); cd += (d - cd) * (1 - Math.exp(-dt * 1.8)); }
      var hv = cd * tg; cam.updateMatrixWorld(); var der = CALME ? 0 : Math.sin(t * .16) * .22; cam.position.set(cx + der, hv * .74 + .3, cd); cam.lookAt(cx, hv * .74, 0); return true;
    }
    function sol(x, z) { v3.set(x, 0, z).project(cam); var px = (v3.x + 1) / 2 * lw, py = (1 - v3.y) / 2 * lh; v3.set(x, 1, z).project(cam); return { x: px, y: py, k: py - (1 - v3.y) / 2 * lh }; }
    function dessiner(dt) {
      t += dt; if (!dec || !camera(dt)) return; cam.updateMatrixWorld(); if (dec.maj) dec.maj(t, dt); tr.poser(dt, lw, lh, sol);
      ordre.forEach(function (k) { var a = P[k]; if (!a) return; var g = silhouette(a); g.visible = !!etat.presents[k]; g.position.set(a.x, 0, a.z); });
      var q = etat.parle && etat.presents[etat.parle] && P[etat.parle]; or.visible = !!q; if (q) { or.position.set(q.x, .012, q.z); proj.position.set(q.x + .5, 2.5, 2.4); } else proj.position.set(0, 2.6, 3); R.render(scene, cam);
    }
    var lent = 0, nb = 0;
    function image(ms) { raf = 0; if (!vivant || !vu) return; raf = requestAnimationFrame(image); var brut = (ms - avant) / 1000, dt = borne(brut, 0, .05); avant = ms; dessiner(dt); if (++nb > 12 && nb < 500) { lent = Math.max(0, lent + (brut > .045 ? 1 : -.5)); if (lent > 14) { lent = 0; if (dens > 1) { dens = 1; R.setPixelRatio(1); lw = 0; } else if (cle.castShadow) { cle.castShadow = false; } } } }
    function lancer() { if (!vivant || !vu) return; if (CALME) { dessiner(0); return; } if (!raf) { avant = performance.now(); raf = requestAnimationFrame(image); } }
    function cache() { vu = !D.hidden; lancer(); } D.addEventListener('visibilitychange', cache);
    var obs = W.IntersectionObserver && new IntersectionObserver(function (e) { vu = e[e.length - 1].isIntersecting && !D.hidden; lancer(); }); if (obs) obs.observe(hote);
    var tai = W.ResizeObserver && new ResizeObserver(function () { if (CALME) dessiner(0); }); if (tai) tai.observe(hote);
    var inst = {
      R: R, scene: scene, cam: cam, etat: etat, acteurs: P, toile: C,
      jouer: function (s) { var amb = etat.amb !== s.amb, coupe = s.coupe || !decNom || s.decor !== decNom; tr.jouer(s, coupe); decor(s.decor); if (amb) { situation(); lumieres(); } if (coupe) prem = true; lancer(); },
      muet: tr.muet, troupe: tr,
      photo: function (nom, amb, large) { etat.presents = {}; etat.parle = null; etat.amb = amb || ''; decor(nom); situation(); lumieres(); or.visible = false; lw = PHOTO.w; lh = PHOTO.h; R.setPixelRatio(1); R.setSize(lw, lh, false); cam.aspect = lw / lh; var tg = Math.tan(cam.fov * Math.PI / 360), d = 1 / (2 * tg * PHOTO.metre), y0 = (PHOTO.sol - .5) / PHOTO.metre; cam.position.set(0, y0 + .28, d); cam.lookAt(0, y0, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); if (dec.maj) dec.maj(1.4, .016); R.render(scene, cam); return C.toDataURL('image/png'); },
      avancer: function (n) { for (var i = 0; i < n * 20; i++) { t += .05; if (dec.maj) dec.maj(t, .05); camera(.05); tr.poser(.05, lw, lh, sol); } dessiner(.016); },
      detruire: function () { if (!vivant) return; vivant = false; cancelAnimationFrame(raf); if (obs) obs.disconnect(); if (tai) tai.disconnect(); D.removeEventListener('visibilitychange', cache); vider(scene); env.dispose(); R.dispose(); R.forceContextLoss(); C.remove(); }
    };
    C.addEventListener('webglcontextlost', function (e) { e.preventDefault(); if (vivant) { inst.detruire(); if (opt.perdu) opt.perdu(); } });
    return inst;
  }
  W.VRT_SCENE3D = { monter: monter, fixe: fixe, fiche: fiche, troupe: troupe, PHOTO: PHOTO };
})(window);
