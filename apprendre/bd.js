/* VÉRITAS — BD des leçons (26/12/2026).
   Les leçons gardent leurs planches d'origine (textes, bulles, ordre des cases) ; ce module
   redessine à l'affichage le décor (photos des lieux 3D, assets/decors) et les personnages
   (scenes/personnages.js). Si un fichier manque, la planche d'origine reste telle quelle. */
(function () {
  'use strict';
  var V = 's20261231a', NS = 'http://www.w3.org/2000/svg', charge = null, n = 0;
  var LIEU = { '#CFE8F5': 'rue', '#FFE7B3': 'plage', '#F3E3C7': 'cuisine', '#FCE9C8': 'marche', '#2B2F5C': 'nuit', '#2E3445': 'studio', '#EAF0F7': 'journal', '#DFF1F7': 'sante', '#2B1D2E': 'theatre', '#BDE3F7': 'plage', '#EEF2F7': 'bureau', '#BFE3F5': 'stade', '#CDEBF7': 'stade', '#BFE6F5': 'chutes', '#CDE7F0': 'lac', '#D6ECF7': 'mont' };
  var ECOLE = /^(classe|cour|biblio|journal)$/;
  function perso() { return charge || (charge = window.VRT_DESSIN ? Promise.resolve() : new Promise(function (ok, ko) { var s = document.createElement('script'); s.src = '../scenes/personnages.js?v=' + V; s.onload = ok; s.onerror = ko; document.head.appendChild(s); })); }
  function a(e, k) { return e.getAttribute(k) || ''; }
  function hache(s) { var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 99991; return h; }
  function estPerso(g) { var f = g.firstElementChild; return g.tagName === 'g' && f && f.tagName === 'ellipse' && a(f, 'cy') === '2' && a(f, 'rx') === '26'; }

  /* ancien personnage → fiche du nouveau */
  function fiche(g, lieu, cle) {
    var P = [].slice.call(g.children), a2 = function (r) { return P.filter(function (e) { return r.test(e.tagName + ' ' + (a(e, 'd') || [a(e, 'cx') || a(e, 'x'), a(e, 'cy') || a(e, 'y'), a(e, 'r') || a(e, 'rx') || a(e, 'width')].join(' '))); })[0]; };
    var t = /translate\(([-\d.]+)[ ,]([-\d.]+)\) scale\(([-\d.]+)/.exec(a(g, 'transform')), buste = a2(/^path M-19 -50L-21 -86/), c = buste ? a(buste, 'fill') : '#1E499B', motif = /url/.test(c), pt = motif && g.querySelector('pattern'), jupe = !!a2(/^path M-18 -50L-24 -4/), foulard = a2(/^path M-17 -118C-19 -142/), tresses = !!a2(/^path M-12 -134V-148/), cravate = !!a2(/^rect -2 -84 4/), gris = !!a2(/^path M-15 -116C-15 -124/), casq = a2(/^path M-16 -126C-15 -140/), lun = !!a2(/^circle -6 -119 5/), croix = !!a2(/^path M-21 -86L-19 -48H19/), canne = !!a2(/^path M-?26 -60L/), livre = !!a2(/^rect 22 -72 22/), afro = !!a2(/^ellipse 0 -131 20/), peau = a(a2(/^ellipse 0 -118 15/) || g, 'fill');
    if (pt) c = a(pt.querySelector('rect'), 'fill');
    var petit = Math.abs(+t[3]) < .9, f = jupe || tresses || !!foulard, L = { peau: { '#3E2A14': 'tresfonce', '#4A2E18': 'fonce', '#4A3018': 'fonce', '#5A3A1E': 'fonce', '#6B4423': 'brun' }[peau] || 'fonce', lunettes: lun }, prof = !motif && !gris && (cravate || foulard && jupe || lun && (c === '#4D5163' || !ECOLE.test(lieu) && !tresses));
    if (croix) L.metier = 'medecin';
    else if (c === '#E8F1FB') L.metier = tresses || jupe ? 'infirmier' : 'medecin';
    else if (prof && ECOLE.test(lieu)) { L.metier = 'enseignant'; }
    else if (prof && foulard) { L.habit = c; }
    else if (prof) { L.tenue = 'costume'; L.habit = c === '#1E499B' ? '#22305A' : c; }
    else if (gris || canne) { L.vieux = true; L.tenue = 'boubou'; L.habit = c === '#F4F1EA' ? '#F1E7CF' : c; L.barbe = !f; if (!f) L.coiffe = 'chechia'; }
    else if (motif || foulard) { L.habit = c; if (!f) L.tenue = 'boubou'; }
    else if (/stade/.test(lieu)) { L.habit = c; L.tenue = 'pantalon'; L.imprime = false; if (f) L.tenue = 'jupe'; L.bas = '#1F2C5C'; }
    else if (petit && !ECOLE.test(lieu)) { L.habit = c; L.imprime = false; L.tenue = f ? 'jupe' : 'pantalon'; L.bas = '#2B3A67'; }
    else if (casq && !ECOLE.test(lieu)) { if (lieu === 'lac') L.metier = 'ouvrier'; else { L.habit = c; L.bas = '#2B3A55'; } }
    else L.metier = 'eleve';
    if (foulard && L.metier !== 'enseignant' && L.metier !== 'medecin') { L.coiffe = 'foulard'; L.couleurCoiffe = a(foulard, 'fill') === '#C62828' ? '#D9483B' : a(foulard, 'fill') === '#1E499B' ? '#2F6FD6' : '#F39C2D'; }
    if (casq && !gris && L.metier !== 'ouvrier') { L.coiffe = 'casquette'; L.couleurCoiffe = a(casq, 'fill') === '#F4F1EA' ? '#F4B9CE' : a(casq, 'fill') === '#1F2328' ? '#26397A' : a(casq, 'fill'); }
    if (afro && f) L.cheveux = 'afro'; if (livre && L.metier === 'enseignant') L.objet = 'livre';
    /* expression et geste */
    var haut = a2(/^circle -?34 -122 5/) , deux = a2(/^circle -34 -122 5/) && a2(/^circle 34 -122 5/), loin = a2(/^circle -?(54 -96|50 -72) 5/), menton = a2(/^circle -22 -58 5/);
    var emo = a2(/^circle -6 -120 3/) || a2(/^ellipse 0 -107 3/) ? 'surpris' : a2(/^path M-6 -106Q0 -111/) ? 'triste' : a2(/^path M-10 -127L-3 -124/) ? 'colere' : a2(/^path M-6 -108H6/) ? 'doute' : '', parle = !!a2(/^ellipse 0 -108 4/);
    var pose = deux ? 'joie' : haut ? (emo === 'colere' ? 'colere' : 'montre') : loin ? 'explique' : menton ? 'pense' : parle ? 'parle' : emo === 'triste' ? 'triste' : 'repos', gauche = a2(/^circle -(34 -122|54 -96|50 -72) 5/) && !a2(/^circle (34 -122|50 -72) 5/);
    var enf = L.metier === 'eleve' ? true : petit && !L.vieux, sc = L.metier === 'eleve' ? (petit ? .9 : 1.04) : petit ? .92 : 1;
    /* fiche écrite dans la planche (data-look) : la tenue exacte d'un personnage d'œuvre */
    var lk = a(g, 'data-look'); if (lk) { L = JSON.parse(lk); f = !!L.f; enf = !!L.enf; cle = L.nom || cle; sc = enf ? 1.04 : 1; }
    return { x: +t[1], s: sc, enf: enf, L: L, f: f, emo: emo, parle: parle, pose: pose, gauche: !!gauche, graine: L.nom || cle + c + peau + (f ? 'f' : 'h') + (lun ? 'l' : ''), fond: +t[2] };
  }
  function fond(lieu, k, w, h, h0, pres) {
    var nuit = lieu === 'nuit', z = 1.06 + (h0 + k * 7) % 4 * .08 + (pres ? .42 : 0), H = h * z, W = H * 16 / 9, jeu = Math.max(0, W - w), dx = -jeu * [.5, .22, .74, .38, .62][(h0 + k) % 5], src = '../assets/decors/' + (nuit ? 'village' : lieu) + '.webp?v=' + V, miroir = /^(classe|rue|cuisine|plage|theatre|chantier_rail)$/.test(lieu) && (h0 >> 2) % 2;
    var s = '<image href="' + src + '" x="' + dx.toFixed(1) + '" y="' + (pres ? (h - H) * .72 : h - H).toFixed(1) + '" width="' + W.toFixed(1) + '" height="' + H.toFixed(1) + '" preserveAspectRatio="none"' + (miroir ? ' transform="translate(' + w + ' 0) scale(-1 1)"' : '') + '/>';
    if (nuit) s += '<rect width="' + w + '" height="' + h + '" fill="#101A4C" opacity=".62"/><circle cx="' + (w - 34) + '" cy="30" r="13" fill="#FFF3C9"/><circle cx="' + (w - 39) + '" cy="27" r="11" fill="#1C2A60"/>' + [30, 88, 150, 206, 118].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (12 + i * 17 % 40) + '" r="1.3" fill="#fff"/>'; }).join('');
    return s;
  }
  function refaire(svg) {
    if (svg.dataset.vrt) return; svg.dataset.vrt = '1';
    var D = window.VRT_DESSIN, h0 = hache(a(svg, 'aria-label')), tout = (a(svg, 'aria-label') + ' ' + svg.textContent).toLowerCase(), cases = [].slice.call(svg.querySelectorAll('g[clip-path]')).filter(function (g) { return [].some.call(g.children, estPerso); });
    var salle = /tableau|classe|cours|professeur|exercice|craie/.test(tout) ? 'classe' : ['classe', 'biblio', 'cour'][h0 % 3]; if (/bibliothèque|lecture|roman|livre/.test(tout) && h0 % 2) salle = 'biblio';
    cases.forEach(function (g, k) {
      var E = [].slice.call(g.children), r = E[0], w = +a(r, 'width'), h = +a(r, 'height'), i0 = E.findIndex(estPerso), dec = E.slice(0, i0), col = a(r, 'fill').toUpperCase(), lieu = a(g, 'data-lieu') || (col === '#FFE7B3' && !/ngondo|pirogue|plage|fleuve|océan/.test(tout) ? 'village' : LIEU[col] || (col === '#F4EFE4' ? (/^#fff/i.test(a(E[1] || r, 'fill')) ? 'mairie' : salle) : null)), gens = E.filter(estPerso);
      var F = gens.map(function (p) { return fiche(p, lieu || 'classe', a(svg, 'aria-label').slice(0, 12)); }), T = document.createElementNS(NS, 'g');
      /* place libre sous les bulles : personne n'a le visage caché */
      var bas = 0; E.slice(i0).forEach(function (e) { if (e.tagName === 'rect' && a(e, 'fill') === '#fff' && +a(e, 'height') > 14) bas = Math.max(bas, +a(e, 'y') + +a(e, 'height')); });
      var pied = lieu ? h - 7 : F[0].fond, base = Math.min(.47, F.reduce(function (m, f) { return Math.min(m, (pied - bas - 7) / (D.haut(f.L, f.enf) * f.s)); }, .47)); if (lieu) base = Math.max(.27, base); else base = Math.min(base, .4);
      /* plans rapprochés : on voit les visages, comme dans une vraie BD */
      var pres = lieu && h - bas > 96 && (F.length === 1 ? k > 0 : k % 2) ? (F.length === 1 ? .8 : .64) : 0; if (pres) { base = pres; pied = bas + 9 + F.reduce(function (m, f) { return Math.max(m, D.haut(f.L, f.enf) * f.s); }, 0) * base; if (pied < h - 7) { pied = h - 7; pres = 0; } }
      var s = lieu ? fond(lieu, k, w, h, h0, pres) : '', milieu = w / 2;
      F.forEach(function (f, i) {
        var e = base * f.s, autre = F.length > 1 ? F[i ? 0 : 1].x : null, sens = autre != null ? (autre >= f.x ? 1 : -1) : f.gauche ? -1 : f.x > milieu + 20 ? -1 : 1;
        f.haut = pied - D.haut(f.L, f.enf) * e; s += '<ellipse cx="' + f.x + '" cy="' + pied + '" rx="' + 58 * e + '" ry="' + 12 * e + '" fill="#1E0F08" opacity=".3"/><g transform="translate(' + f.x + ' ' + pied + ') scale(' + (sens * e).toFixed(4) + ' ' + e.toFixed(4) + ')">' + D.perso(f.L, { voix: f.f ? 'f' : 'h', enfant: f.enf, emo: f.emo, pose: f.pose, graine: f.graine }).replace(/<g class="vd-(paup|ouvre)">/g, function (m, q) { return '<g' + (q === (f.parle && !f.emo ? 'zz' : 'ouvre') || q === 'paup' ? ' display="none"' : '') + '>'; }).replace('<g class="vd-ferme">', '<g' + (f.parle && !f.emo ? ' display="none"' : '') + '>') + '</g>';
      });
      /* nom et rôle du personnage d'œuvre (data-look : titre) */
      if (F.length < 3) F.forEach(function (f) { if (!f.L.titre) return; var u = f.L.titre.split(', '), l = Math.max(u[0].length * 6.6, (u[1] || '').length * 5.3) + 18, H = u[1] ? 32 : 20, x = Math.max(6, Math.min(w - 32 - l, f.x - l / 2)), T = function (y, t, z, g) { return '<text x="' + (x + l / 2).toFixed(1) + '" y="' + (h - y) + '" text-anchor="middle" font-size="' + z + '" font-weight="' + g + '" fill="#fff" font-family="Inter,Arial">' + t + '</text>'; }; s += '<rect x="' + x.toFixed(1) + '" y="' + (h - H - 5) + '" width="' + l.toFixed(1) + '" height="' + H + '" rx="9" fill="#001136" fill-opacity=".86"/>' + (u[1] ? T(23.5, u[0], 12, 800) + T(10.5, u[1], 10.5, 600) : T(11, u[0], 12, 800)); });
      T.innerHTML = s; (lieu ? dec : []).concat(gens).forEach(function (e) { if (e !== gens[0]) e.remove(); }); g.replaceChild(T, gens[0]);
      /* la pointe de chaque bulle s'arrête au-dessus de la tête qui parle */
      E.slice(i0).forEach(function (e) { if (e.tagName === 'circle' && a(e, 'fill') === '#fff' && +a(e, 'r') < 6 && !e.firstElementChild) { var cx = +a(e, 'cx'), u = F.slice().sort(function (p, q) { return Math.abs(p.x - cx) - Math.abs(q.x - cx); })[0]; if (+a(e, 'cy') > u.haut - 3) e.remove(); return; } var m = e.tagName === 'path' && /^M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)Z$/.exec(a(e, 'd')); if (!m) return; var x = +m[3], q = F.slice().sort(function (u, v) { return Math.abs(u.x - x) - Math.abs(v.x - x); })[0], y = Math.max(+m[2] + 8, Math.min(q.haut - 2, +m[4])); var b0 = +m[1], b1 = +m[5], R = e.nextElementSibling, W = R && R.nextElementSibling, d = b1 - b0; if (y - m[2] < 26) d = Math.min(d, 18); /* pointe courte : base étroite, sinon elle s'écrase en trait */
        /* la base de la pointe glisse sous la bulle jusqu'à la tête qui parle ; le filet blanc qui l'ouvre la suit */
        if (R && R.tagName === 'rect' && +m[2] === +m[6]) { var g0 = +a(R, 'x') + 18, g1 = +a(R, 'x') + +a(R, 'width') - 18 - d, X = Math.max(g0, Math.min(g1, q.x - d / 2)), f = W && W.tagName === 'path' && /^M[\d.]+ ([\d.]+)H[\d.]+$/.exec(a(W, 'd')); if (g1 > g0 && f) { b0 = X; b1 = X + d; x = Math.max(b0 - 14, Math.min(b1 + 14, q.x)); W.setAttribute('d', 'M' + (b0 + 1).toFixed(1) + ' ' + f[1] + 'H' + (b1 - 1).toFixed(1)); } }
        e.setAttribute('d', 'M' + b0.toFixed(1) + ' ' + m[2] + 'L' + x.toFixed(1) + ' ' + y.toFixed(1) + 'L' + b1.toFixed(1) + ' ' + m[6] + 'Z'); });
      /* « ? » ou « ! » seul en tête de ligne : il rejoint la fin de la ligne d'avant */
      E.slice(i0).forEach(function (e) { var p = e.previousElementSibling, m = e.tagName === 'text' && p && p.tagName === 'text' && a(p, 'x') === a(e, 'x') && !e.firstElementChild && !p.firstElementChild && /^([?!:;»])(?:\s+(\S[\s\S]*))?$/.exec(e.textContent); if (m) { p.textContent += '\u00a0' + m[1]; e.textContent = m[2] || ''; } });
    });
    svg.querySelectorAll('text[font-family*="Comic"]').forEach(function (t) { t.setAttribute('font-family', 'Poppins,Inter,Arial,sans-serif'); }); n++;
  }
  function voir() { var L = document.querySelectorAll('svg.bd:not([data-vrt])'); if (!L.length) return; perso().then(function () { L.forEach(function (s) { try { refaire(s); } catch (e) { if (window.console) console.warn('BD', e); } }); }, function () { /* planche d'origine */ }); }
  window.VRT_BD = { voir: voir };
  if (window.MutationObserver) new MutationObserver(voir).observe(document.documentElement, { childList: true, subtree: true });
  voir();
})();
