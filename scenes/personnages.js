/* ═══════════════════════════════════════════════════════════════════════════
   VÉRITAS — Personnages dessinés (trait net, vus de trois quarts)    26/12/2026
   VRT_DESSIN.perso(look, { voix, emo, pose, parle, enfant }) → groupe SVG.
   Repère : pieds en (0,0), un adulte mesure 300 unités, il regarde vers la droite.
   Même fiche `look` que les scènes : metier, tenue, habit, bas, coiffe, objet, extra…
   Le Cameroun d'abord : uniformes, blouses, kabas, boubous, pagnes, foulards.
   ═══════════════════════════════════════════════════════════════════════════ */
(function (W) {
  'use strict';
  var E = '#2A1713', nid = 0, VOL = '';
  var PEAU = { tresfonce: '#66391F', fonce: '#884D2A', brun: '#A5663A', mat: '#B27A4E', clair: '#F0BE98', pale: '#F7D2B4' };
  function rgb(h) { h = String(h).replace('#', ''); if (h.length === 3) h = h.replace(/(.)/g, '$1$1'); var n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function t(hex, f) { return '#' + rgb(hex).map(function (c) { return ('0' + Math.max(0, Math.min(255, Math.round(f < 0 ? c * (1 + f) : c + (255 - c) * f))).toString(16)).slice(-2); }).join(''); }
  function clarte(h) { var c = rgb(h); return (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255; }
  function trait(d, w, c) { return '<path d="' + d + '" fill="none" stroke="' + (c || E) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function plat(d, c, o) { return '<path d="' + d + '" fill="' + c + '"' + (o ? ' opacity="' + o + '"' : '') + '/>'; }
  /* pièce : aplat, ombres découpées dans la forme, contour */
  function pc(d, c, ombres, w) {
    var li = /^#/.test(c) ? t(c, clarte(c) > .8 ? -.45 : -.58) : E, l = ((w || 3) * .5).toFixed(2), bord = '<path d="' + d + '" fill="none" stroke="' + li + '" stroke-width="' + l + '" stroke-linejoin="round" stroke-linecap="round"/>', vol = VOL ? '<path d="' + d + '" fill="url(#' + VOL + ')"/>' : '';
    if (!ombres) return plat(d, c) + ((w || 3) > 2.3 ? vol : '') + bord;
    var id = 'vd' + (++nid); return '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath>' + plat(d, c) + '<g clip-path="url(#' + id + ')" opacity=".62">' + ombres + '</g>' + vol + bord;
  }
  function rond(x, y, r, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '"' + (w === 0 ? '' : ' stroke="' + E + '" stroke-width="' + (w || 2.4) + '"') + '/>'; }
  function membre(P, w, c) { var d = 'M' + P[0] + 'Q' + P[1] + ' ' + P[2]; return trait(d, w + 2.6, t(c, clarte(c) > .8 ? -.45 : -.58)) + trait(d, w, t(c, -.24)) + '<g transform="translate(-1 -.6)">' + trait(d, w * .8, t(c, -.1)) + trait(d, w * .5, c) + '</g>'; }
  /* tissu pagne : fleurs, soleils ou vagues, selon la couleur */
  function pagne(c, n) {
    var id = 'vp' + (++nid), l = clarte(c), a = l > .62 ? '#C2551F' : '#FFD25E', b = l > .62 ? '#1E499B' : '#FFF3C9', s = '';
    if (n % 3 === 0) { [[11, 12], [33, 34]].forEach(function (q) { for (var i = 0; i < 5; i++) s += '<ellipse cx="' + q[0] + '" cy="' + (q[1] - 4.6) + '" rx="2.9" ry="4.4" fill="' + a + '" transform="rotate(' + i * 72 + ' ' + q + ')"/>'; s += rond(q[0], q[1], 2.3, b, 0); }); }
    else if (n % 3 === 1) { [[11, 11], [33, 33]].forEach(function (q) { s += rond(q[0], q[1], 8.4, a, 0) + rond(q[0], q[1], 5.6, t(c, -.25), 0) + rond(q[0], q[1], 2.7, b, 0); }); s += rond(33, 11, 2, b, 0) + rond(11, 33, 2, b, 0); }
    else s = trait('M-4 10Q7 0 18 10T40 10T62 10', 4, a) + trait('M-4 32Q7 22 18 32T40 32T62 32', 4, a) + trait('M-4 21Q7 11 18 21T40 21T62 21', 2, b);
    return { def: '<pattern id="' + id + '" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="' + c + '"/>' + s + '</pattern>', c: 'url(#' + id + ')' };
  }
  var MAIN = {
    ouverte: ['M-5 -6C2 -9 8 -8 12 -7L25 -7C29 -6 29 -3 25 -2.4L27 -1.6C30 0 29 3 26 3.2L24 4C26 7 23 8.6 20 8L10 8C4 9 -1 8 -5 6Z', 'M16 -2.4H25M16 3H25', 'M3 -6C5 -13 9 -17 13 -16C16 -14 14 -10 11 -6'],
    poing: ['M-5 -7C4 -11 14 -10 17 -5C19 0 18 6 14 8C7 11 0 10 -5 7Z', 'M8 -3H16M8 1.4H17M8 5.6H14', ''],
    detente: ['M-5 -6C3 -9 11 -8 17 -5C23 -2 23 2 19 5C12 8 2 8 -5 6Z', 'M11 -1.6L20 -.4M11 2.4L18 3.4', 'M3 -5C7 -11 12 -10 13 -6'],
    index: ['M-5 -7C3 -10 10 -9 13 -7L29 -7C33 -6 33 -2 29 -1.6L17 -1.4C19 3 17 8 12 9C6 10 0 9 -5 7Z', 'M8 1H16M8 5H15', '']
  };
  function main(x, y, a, n, c) { var m = MAIN[n]; return '<g transform="translate(' + x + ' ' + y + ') rotate(' + a + ')">' + (m[2] ? pc(m[2], c, null, 2.6) : '') + pc(m[0], c, null, 2.8) + trait(m[1], 1, t(c, -.5)) + '</g>'; }

  /* [coude, poignet, angle de la main, forme] pour le bras gauche et le bras droit de l'image */
  var POSES = {
    repos: [[[-43, -168], [-39, -134], 84, 'detente'], [[43, -168], [39, -134], 96, 'detente']],
    parle: [[[-43, -168], [-39, -134], 84, 'detente'], [[42, -158], [70, -176], -24, 'ouverte']],
    explique: [[[-46, -160], [-18, -168], -12, 'ouverte'], [[42, -158], [70, -178], -28, 'ouverte']],
    montre: [[[-60, -172], [-30, -148], 30, 'poing'], [[46, -178], [74, -200], -30, 'index']],
    pense: [[[-44, -158], [2, -166], 0, 'detente'], [[50, -168], [28, -210], -112, 'detente']],
    joie: [[[-58, -198], [-58, -238], -100, 'ouverte'], [[58, -198], [60, -238], -76, 'ouverte']],
    triste: [[[-42, -166], [-14, -142], 20, 'detente'], [[42, -166], [16, -142], 160, 'detente']],
    peur: [[[-50, -166], [-20, -196], -60, 'ouverte'], [[50, -166], [26, -196], -110, 'ouverte']],
    fier: [[[-62, -174], [-30, -146], 30, 'poing'], [[62, -174], [32, -146], 150, 'poing']],
    colere: [[[-62, -174], [-30, -146], 30, 'poing'], [[46, -170], [70, -198], -50, 'index']],
    coeur: [[[-43, -168], [-39, -134], 84, 'detente'], [[48, -160], [8, -182], 190, 'ouverte']],
    sangle: [[[-52, -164], [-22, -184], -40, 'poing'], [[43, -168], [39, -134], 96, 'detente']],
    donne: [[[-43, -168], [-39, -134], 84, 'detente'], [[40, -152], [74, -164], -10, 'poing']]
  };
  var EMO = { joie: 'joie', fier: 'fier', triste: 'triste', colere: 'colere', peur: 'peur', surpris: 'peur', doute: 'pense', amour: 'coeur' };

  /* ── le visage, dans son propre repère : largeur 90, sommet −72, menton +63 ──
     Le modelé vient de dégradés transparents : rien n'est cerné de noir. */
  var KINK = '', SOM = '', LUM = '', ROU = '';
  function degrade(c) { var id = 'vr' + (++nid); return [id, '<radialGradient id="' + id + '"><stop offset="0" stop-color="' + c + '"/><stop offset=".45" stop-color="' + c + '" stop-opacity=".62"/><stop offset="1" stop-color="' + c + '" stop-opacity="0"/></radialGradient>']; }
  function doux(id, x, y, rx, ry, o, a) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="url(#' + id + ')" opacity="' + o + '"' + (a ? ' transform="rotate(' + a + ' ' + x + ' ' + y + ')"' : '') + '/>'; }
  function poils(d, c) { return '<path d="' + d + '" fill="' + c + '"/><path d="' + d + '" fill="url(#' + KINK + ')"/>'; }
  /* masse de cheveux crépus : bord finement irrégulier, texture, reflet */
  function touffe(x, y, rx, ry, n, c) {
    var p = [], i, a; n = Math.round(n * 1.7); for (i = 0; i < n; i++) { a = i / n * 6.2832 - 1.57; var k = 1 + (i * 7 % 5 - 2) * .012; p.push([(x + Math.cos(a) * rx * k).toFixed(1), (y + Math.sin(a) * ry * k).toFixed(1)]); }
    var r = (Math.PI * (rx + ry) / n * .62).toFixed(1), d = 'M' + p[0]; for (i = 1; i <= n; i++) d += 'A' + r + ' ' + r + ' 0 0 1 ' + p[i % n]; return poils(d + 'Z', c) + doux(LUM, x + rx * .2, y - ry * .42, rx * .7, ry * .44, .2);
  }
  function sourcil(xi, yi, xa, ya, xe, ye, w, c) { var k = xi < xe ? 1 : -1; return '<path d="M' + xi + ' ' + (yi + w * .55) + 'C' + (xi - k * .8) + ' ' + (yi - w * .1) + ' ' + (xi + k * 1.4) + ' ' + (yi - w * .55) + ' ' + (xi + k * 3) + ' ' + (yi - w * .6) + 'Q' + xa + ' ' + (ya - w * .6) + ' ' + xe + ' ' + ye + 'Q' + (xa + k) + ' ' + (ya + w * .48) + ' ' + xi + ' ' + (yi + w * .55) + 'Z" fill="' + c + '" opacity=".9"/>'; }
  /* contour du visage : mâchoire plus ou moins large, menton plus ou moins long */
  function modele(F, ma, me) { return F.replace(/(-?[\d.]+) (-?[\d.]+)/g, function (m, x, y) { x = +x; y = +y; if (y > -20) { x *= 1 + (ma - 1) * Math.min(1, (y + 20) / 60); if (y > 20) y = 20 + (y - 20) * me; } return x.toFixed(1) + ' ' + y.toFixed(1); }); }
  function autour(x, y, sx, sy, a, d, c) { return '<g transform="translate(' + (x + (d ? d[0] : 0)).toFixed(2) + ' ' + (y + (d ? d[1] : 0)).toFixed(2) + ') rotate(' + (a || 0).toFixed(1) + ') scale(' + sx.toFixed(3) + ' ' + sy.toFixed(3) + ') translate(' + -x + ' ' + -y + ')">' + c + '</g>'; }
  function visage(o) {
    var Q = o.traits, e = o.emo, c = o.peau, f = o.f, enf = o.enfant, v = o.vieux, s = '', lig = t(c, -.55), ombre = t(c, -.42), fem = f && !enf, g1 = degrade(t(c, -.55)), g2 = degrade(o.clair ? '#FFF1E2' : t(c, .52)), g3 = degrade(o.clair ? '#E2745C' : '#C2472B'), S = g1[0], H = g2[0], R = g3[0], gl = 'vr' + (++nid), cl = 'vd' + (++nid), km = o.clair ? .5 : 1;
    s += g1[1] + g2[1] + g3[1] + '<linearGradient id="' + gl + '" x1="0" y1=".2" x2="1" y2=".35"><stop offset="0" stop-color="' + t(c, -.3) + '"/><stop offset=".36" stop-color="' + c + '"/><stop offset=".72" stop-color="' + t(c, .1) + '"/><stop offset="1" stop-color="' + t(c, -.12) + '"/></linearGradient>';
    /* oreilles */
    s += '<path d="M-42 -8C-50 -13 -53 -3 -50 7C-48 15 -45 20 -40 18Z" fill="' + t(c, -.2) + '" stroke="' + lig + '" stroke-width="1"/><path d="M-47.6 -5Q-43 -5 -45 4Q-43.6 8 -46 11" fill="none" stroke="' + lig + '" stroke-width="1.3" stroke-linecap="round"/><path d="M43 -8C49 -12 51 -3 49 6C47.6 13 45.6 17 42 16Z" fill="' + t(c, -.12) + '" stroke="' + lig + '" stroke-width="1"/>';
    if (fem && Q.bijou) s += [[-46, 1], [46, -1]].map(function (q) { return Q.bijou === 1 ? '<circle cx="' + q[0] + '" cy="18" r="3" fill="#F7CB5A" stroke="#8A5A10" stroke-width=".8"/>' : '<path d="M' + q[0] + ' 17v7" stroke="#8A5A10" stroke-width="1.4"/><path d="M' + q[0] + ' 23l5 9l-5 5l-5 -5Z" fill="#2E9E8B" stroke="#F7CB5A" stroke-width="1.4"/>'; }).join('');
    else if (fem || o.boucle) s += '<circle cx="-46" cy="26" r="7.4" fill="none" stroke="#8A5A10" stroke-width="3"/><circle cx="-46" cy="26" r="7.4" fill="none" stroke="#F7CB5A" stroke-width="1.8"/><circle cx="46" cy="24" r="6.6" fill="none" stroke="#8A5A10" stroke-width="3"/><circle cx="46" cy="24" r="6.6" fill="none" stroke="#F7CB5A" stroke-width="1.8"/>'; else if (f) s += '<circle cx="-46" cy="18.6" r="2.4" fill="#F7CB5A" stroke="#8A5A10" stroke-width=".8"/><circle cx="46" cy="17" r="2.2" fill="#F7CB5A" stroke="#8A5A10" stroke-width=".8"/>';
    var F = enf ? 'M-43 -20C-46.6 8 -44 30 -31 46C-20 58 -8 62 2 62C13 62 25 57 35 45C46 30 47 8 44 -20C44 -58 24 -73 0 -73C-24 -73 -43 -58 -43 -20Z' : f ? 'M-43 -20C-45 6 -40 28 -27 46C-17 59 -7 64 2 64C12 64 21 58 31 45C42 29 45 6 44 -20C44 -58 24 -73 0 -73C-24 -73 -43 -58 -43 -20Z' : 'M-44 -20C-46 8 -43 29 -34 45C-25 59 -10 66 2 66C14 66 28 58 36 44C44 29 46 8 45 -20C45 -58 24 -73 0 -73C-24 -73 -44 -58 -44 -20Z';
    F = modele(F, Q.machoire, Q.menton);
    s += '<clipPath id="' + cl + '"><path d="' + F + '"/></clipPath><path d="' + F + '" fill="url(#' + gl + ')"/><g clip-path="url(#' + cl + ')">'
      + doux(S, -44, 14, 21, 54, .6 * km) + doux(S, 48, 18, 13, 44, .42 * km) + doux(S, 3, 72, 42, 18, .56 * km) + doux(S, -31, 32, 17, 26, (enf ? .1 : f ? .2 : .28) * km, 24) + doux(S, 37, 32, 12, 24, (enf ? .08 : f ? .16 : .22) * km, -22) + doux(S, 0, -48, 54, 15, .46 * km)
      + doux(S, -17, -7, 18, 11, .36 * km) + doux(S, 24, -7, 16, 11, .32 * km) + doux(S, -4, 11, 6, 20, .3 * km, 6) + doux(S, 4, 51.4, 13, 4, .34 * km) + doux(S, 4, 26.4, 12, 4, .3 * km)
      + doux(H, 6, -32, 25, 12, .42) + doux(H, -23, 13, 13, 6.6, .46, 20) + doux(H, 32, 12, 9, 6, .5, -20) + doux(H, 6.6, 1, 4, 19, .5) + doux(H, 4, 57, 9, 5, .3) + doux(R, -24, 20, 13, 9, enf || e === 'joie' || e === 'amour' ? .24 : .11) + doux(R, 32, 19, 9, 8, enf || e === 'joie' || e === 'amour' ? .22 : .1) + '</g><path d="' + F + '" fill="none" stroke="' + lig + '" stroke-width="1.2" opacity=".75"/>';
    /* yeux */
    var rg = e === 'peur' || e === 'surpris' ? 1.3 : e === 'joie' || e === 'amour' ? .84 : e === 'colere' || e === 'doute' ? .82 : e === 'triste' ? .88 : 1, h = (enf ? 7.4 : f ? 6.3 : 5.7) * rg, ix = e === 'doute' ? -1.6 : 1, iy = e === 'doute' ? -1.4 : e === 'triste' ? 1 : 0;
    s += '<g class="vd-yeux">'; [[-17.4, enf ? 11.4 : 10.8, -1], [23.4, enf ? 10.6 : 10, 1]].forEach(function (q) { var s0 = s; s = '';
      var x = q[0], w = q[1], k = q[2], y = -3, id = 'vd' + (++nid), xi = x - k * w, xe = x + k * w, yi = y + 1.6, ye = y - (f ? 1.6 : .8), sup = 'C' + (x - k * w * .52) + ' ' + (y - h * 1.02) + ' ' + (x + k * w * .4) + ' ' + (y - h * 1.3) + ' ' + xe + ' ' + ye, inf = 'C' + (x + k * w * .5) + ' ' + (y + h * .8) + ' ' + (x - k * w * .4) + ' ' + (y + h * .86) + ' ' + xi + ' ' + yi, d = 'M' + xi + ' ' + yi + sup + inf + 'Z', r = enf ? 6.2 : 5.3, X = x + ix, Y = y - .5 + iy;
      if (fem && !o.clair) s += doux(R, x + k * 2, y - h * 1.1, w * 1.1, h * .9, .34);
      s += '<clipPath id="' + id + '"><path d="' + d + '"/></clipPath><path d="' + d + '" fill="#F6EFE6"/><g clip-path="url(#' + id + ')"><circle cx="' + xi + '" cy="' + yi + '" r="2.6" fill="#C9766A" opacity=".7"/><circle cx="' + X + '" cy="' + Y + '" r="' + r + '" fill="' + (o.clair ? '#46769B' : '#3B1D10') + '"/><path d="M' + (X - r * .72) + ' ' + (Y + r * .3) + 'a' + r * .8 + ' ' + r * .8 + ' 0 0 0 ' + r * 1.44 + ' 0a' + r + ' ' + r * .7 + ' 0 0 1 ' + -r * 1.44 + ' 0Z" fill="' + (o.clair ? '#8DB9D6' : '#8A4B24') + '"/><circle cx="' + X + '" cy="' + Y + '" r="' + r * .48 + '" fill="#0B0504"/><circle cx="' + (X + 1.8) + '" cy="' + (Y - 2) + '" r="1.6" fill="#fff"/><circle cx="' + (X - 1.7) + '" cy="' + (Y + 1.9) + '" r=".7" fill="#fff" opacity=".6"/><path d="M' + (x - 13) + ' ' + (y - h * 1.4) + 'h26v' + h * .7 + 'h-26z" fill="#2A120A" opacity=".22"/></g>'
        + '<path d="M' + xi + ' ' + yi + sup + 'C' + (x + k * w * .4) + ' ' + (y - h * 1.3 + (f ? 2.5 : 1.8)) + ' ' + (x - k * w * .5) + ' ' + (y - h * 1.02 + (f ? 1.9 : 1.4)) + ' ' + xi + ' ' + yi + 'Z" fill="#150A07" stroke="#150A07" stroke-width="' + (f ? 1.1 : .7) + '" stroke-linejoin="round"/>' + trait('M' + xe + ' ' + ye + inf, .8, ombre)
        + '<path d="M' + (x - k * w * .84) + ' ' + (y - h * .74) + 'C' + (x - k * w * .4) + ' ' + (y - h * 1.6) + ' ' + (x + k * w * .5) + ' ' + (y - h * 1.84) + ' ' + (x + k * w * 1.1) + ' ' + (y - h * .74) + '" fill="none" stroke="' + lig + '" stroke-width="1.1" stroke-linecap="round" opacity=".8"/>';
      if (f) s += trait('M' + xe + ' ' + ye + 'q' + k * 1.8 + ' -.4 ' + k * 2.8 + ' -2.2M' + (x + k * w * .82) + ' ' + (y - h * .6) + 'q' + k * 1.4 + ' -.6 ' + k * 2 + ' -2.2', enf ? .8 : 1, '#150A07');
      if (Q.cerne) s += '<path d="M' + (x - k * w * .7) + ' ' + (y + h * 1.25) + 'Q' + x + ' ' + (y + h * 1.9) + ' ' + (x + k * w * .7) + ' ' + (y + h * 1.2) + '" fill="none" stroke="' + lig + '" stroke-width="1" opacity=".35"/>';
      s = s0 + autour(x, y, Q.oeilL, Q.oeilH, -k * Q.incline, [k * Q.ecart, Q.oeilY], s);
    });
    s += '</g><g class="vd-paup"><g transform="translate(0 ' + Q.oeilY.toFixed(1) + ')"><path d="M-31 -4C-28 -17 -9 -17 -5 -1.6C-9 9 -26 9 -31 -4Z" fill="' + t(c, -.12) + '"/><path d="M36.4 -4C33.6 -17 15 -17 11.6 -1.6C15.6 9 32 9 36.4 -4Z" fill="' + t(c, -.08) + '"/>' + trait('M-29 -1.6Q-17 6.4 -6.6 0M13 0Q23 6.4 34.4 -1.6', 1.9, '#150A07') + '</g></g>';
    if (v || o.age) s += '<g opacity="' + (v ? .62 : .3) + '">' + trait('M-31 3l-5 3M-31 -1l-6 0M37 3l4 3M37 -1l4 0M-14 -36Q4 -40 24 -35M-9 -30Q5 -33 19 -29M-25 8Q-17 11 -9 8M16 8Q23 11 31 8', 1, lig) + '</g>';
    /* sourcils */
    var b = { colere: [-10, -18, -17], triste: [-20, -18, -12], peur: [-23, -26, -17], surpris: [-22, -28, -18], doute: [-14, -19, -14, -20, -27, -17], joie: [-17.6, -23.4, -16], amour: [-18, -23.4, -16], fier: [-16, -22.6, -15.4] }[e] || [-16.6, -21.8, -15], cs = v ? '#CFC8BE' : o.poil, ep = (f ? 3.3 : 4.4) * (enf ? .88 : 1) * Q.sourcil, b2 = b.length > 3 ? b.slice(3) : b;
    s += '<g transform="translate(0 ' + (Q.oeilY + Q.sourcilY).toFixed(1) + ')">' + sourcil(-6.6 - Q.ecart * .6, b[0], -20, b[1] + Q.arche, -32 - Q.ecart * .6, b[2], ep, cs) + sourcil(13.4 + Q.ecart * .6, b2[0], 27, b2[1] + Q.arche, 37.4 + Q.ecart * .6, b2[2], ep, cs) + '</g>';
    /* nez : large, court, ailes rondes */
    s += '<g transform="translate(5.4 ' + (Q.nezY + 2).toFixed(1) + ') scale(' + Q.nezL.toFixed(3) + ' ' + Q.nezH.toFixed(3) + ') translate(-5.4 -2)">' + doux(S, -5.4, 17.6, 4.4, 5, .42 * km) + doux(S, 16, 17.4, 4, 5, .34 * km) + doux(S, 5.4, 23.6, 10, 2.6, .5 * km) + '<path d="M-6.6 20.4C-8.4 17.6 -7 14.4 -4.4 14.2M17.2 20C18.8 17.2 17.6 14.2 15.2 14.1" fill="none" stroke="' + lig + '" stroke-width="1" stroke-linecap="round" opacity=".6"/>' + doux(H, 6.2, 15.4, 5.6, 5, .6) + doux(H, -3.4, 17.4, 2, 2.2, .3) + doux(H, 14.2, 17.2, 1.8, 2, .3) + '<path d="M-3.6 21.4Q-.6 18.9 2.4 21.6Q-.6 22.9 -3.6 21.4ZM8.8 21.5Q11.8 18.8 14.6 21.1Q11.8 22.7 8.8 21.5Z" fill="' + t(c, -.72) + '"/><path d="M-6.6 20.4Q-5.4 22.8 -3.4 21.9M2.6 22Q5.6 24.6 8.6 21.9M14.4 21.6Q16.2 22.4 17.2 20" fill="none" stroke="' + lig + '" stroke-width="1" stroke-linecap="round" opacity=".8"/></g>';
    /* barbe, bouc, moustache */
    if (o.barbe) s += '<g opacity=".94">' + poils('M-44.6 -6C-45 14 -42 31 -34 45C-25 59 -10 67 2 67C14 67 28 58 36 44C43 31 46 14 45.6 -6C43 10 40 20 33 25C26 24 17 26 4 26.6C-8 26 -18 24 -25 26C-34 20 -41 10 -44.6 -6Z' + (/^(triste|colere|doute)$/.test(e) ? 'M-14 42C-9 33 -3 30.6 4 30.6C11 30.6 17 33 22 42C15 48.4 -7 48.4 -14 42Z' : /^(surpris|peur)$/.test(e) ? 'M-8 40C-8 32 -3 28.6 4 28.6C11 28.6 16 32 16 40C16 48 11 52 4 52C-3 52 -8 48 -8 40Z' : 'M-13 35C-8 47 -2 49 4 49C10 49 17 47 21 35C14 31.6 -6 31.6 -13 35Z'), o.poilB).replace(/<path/g, '<path fill-rule="evenodd"') + '</g>';
    else { if (o.bouc) s += poils('M-5 53Q4 49.6 13 53Q13 63 4 65Q-5 63 -5 53Z', o.poilB); if (o.moustache || o.bouc) s += poils('M-13.6 34.6C-11.4 28 -4 25.4 3 26.8L4 27.4L5 26.8C12 25.4 19.4 28 21.6 34C15.4 31.4 9 31 4 31.9C-1 31 -7.4 31.6 -13.6 34.6Z', o.poilB); else if (!f && !enf) s += doux(S, 4, 30, 15, 4, .3) + doux(S, 4, 56, 17, 9, .26); }
    /* bouche */
    var L1 = o.clair ? '#B4605A' : fem ? ['#8E2F37', '#7C3A2E', '#8C3449'][Q.fard] : t(c, -.3), L2 = o.clair ? '#D08078' : fem ? ['#B8474F', '#A9583F', '#B24C62'][Q.fard] : enf ? '#A9604F' : '#9C5A49', pli = !v && e !== 'joie' && e !== 'amour' ? '' : '<path d="M-17 24C-20 28 -20.6 32 -19 36M25 23.6C28 28 28.4 32 27 35.6" fill="none" stroke="' + lig + '" stroke-width="1" stroke-linecap="round" opacity="' + (v ? .5 : .28) + '"/>',
      ouv = '<path d="M-14 33.4C-6 31.6 -1 30.6 2 31.2Q4 32.2 6 31.2C9 30.6 14 31.4 22 33C18.6 46 11 49.6 4 49.6C-3 49.6 -10.6 46 -14 33.4Z" fill="' + L2 + '"/><path d="M-14 33.4C-6 31.6 -1 30.6 2 31.2Q4 32.2 6 31.2C9 30.6 14 31.4 22 33Q4 38 -14 33.4Z" fill="' + L1 + '"/><path d="M-11 35Q4 37 19.4 34.7C16 43.4 10 45.4 4 45.4C-2 45.4 -7.8 43.4 -11 35Z" fill="#3E0F10"/><path d="M-10.4 35.1Q4 37.1 18.8 34.8C16 40.8 9.6 42.2 4 42.2C-1.6 42.2 -7.4 40.8 -10.4 35.1Z" fill="#FFFDF9"/><path d="M4 36.4V42M-1.2 36.3V41.9M9.2 36.2V41.8M-5.8 35.8L-5.4 40.6M13.6 35.6L13.2 40.6" stroke="#B9A99C" stroke-width=".5" opacity=".6"/>' + doux(H, 6, 46.6, 7, 1.7, .5) + pli,
      lip = function (co, ce, y) { y = y || 0; return '<g transform="translate(0 ' + y + ')"><path d="M-10.6 ' + (36.6 + co) + 'C-5 33.2 -.6 30.8 2 31.4Q4 32.6 6 31.4C8.8 30.8 13.4 33 18.8 ' + (36.2 + co) + 'Q4 ' + (39.4 + ce) + ' -10.6 ' + (36.6 + co) + 'Z" fill="' + L1 + '"/><path d="M-9.6 ' + (37 + co) + 'Q4 ' + (39.4 + ce) + ' 17.8 ' + (36.7 + co) + 'C14 44.6 9 46.6 4 46.6C-1 46.6 -6 44.6 -9.6 ' + (37 + co) + 'Z" fill="' + L2 + '"/>' + doux(H, 5.6, 42.4, 7, 2, .62) + '<path d="M-11.4 ' + (36.2 + co * 1.3) + 'Q-6 ' + (37.8 + ce * .8) + ' 4 ' + (38.2 + ce) + 'Q14 ' + (37.8 + ce * .8) + ' 19.6 ' + (35.7 + co * 1.3) + '" fill="none" stroke="#2A0E0A" stroke-width="1.15" stroke-linecap="round" opacity=".85"/></g>'; },
      rond2 = function (rx, ry) { return '<ellipse cx="4" cy="40" rx="' + rx + '" ry="' + ry + '" fill="' + L2 + '"/><ellipse cx="4" cy="40" rx="' + (rx - 2.4) + '" ry="' + (ry - 2.2) + '" fill="#3E0F10"/><path d="M' + (5.4 - rx) + ' ' + (41 - ry * .7) + 'Q4 ' + (39 - ry * .6) + ' ' + (2.6 + rx) + ' ' + (41 - ry * .7) + 'L' + (1.4 + rx) + ' ' + (42.4 - ry * .6) + 'H' + (6.6 - rx) + 'Z" fill="#FFFDF9"/>'; };
    var fer = { triste: lip(2.6, -2.6, 1), colere: lip(1.2, -1.4), peur: rond2(9, 7), surpris: rond2(8, 9), doute: lip(.8, -.4), joie: ouv, amour: ouv, fier: lip(-1.6, 1.6) + pli }[e] || lip(-1.4, 1) + pli;
    s += autour(4, 38, Q.boucheL, Q.boucheH, 0, [0, Q.boucheY], '<g class="vd-ferme">' + fer + '</g><g class="vd-ouvre">' + ouv + '</g>');
    if (Q.grain) s += '<circle cx="' + (Q.grain === 1 ? 24 : -16) + '" cy="' + (Q.grain === 1 ? 32 : 27) + '" r="1.3" fill="' + t(c, -.7) + '"/>'; if (Q.rousseur && !o.clair) s += '<g fill="' + t(c, -.5) + '" opacity=".45">' + [[-22, 12], [-17, 15], [-12, 12], [-25, 16], [20, 12], [25, 15], [30, 12], [22, 17]].map(function (q) { return '<circle cx="' + q[0] + '" cy="' + q[1] + '" r=".9"/>'; }).join('') + '</g>'; if (Q.joues && !enf) s += doux(S, -25, 28, 6, 12, .2 * km, 22) + doux(S, 32, 27, 5, 11, .18 * km, -20);
    if (o.lunettes) s += '<g fill="#fff" fill-opacity=".1" stroke="#1B1412" stroke-width="2.2"><rect x="-31" y="-14" width="27" height="22" rx="8"/><rect x="11" y="-14" width="26" height="22" rx="8"/><path d="M-4 -5q7.5 -4 15 0M-31 -6L-44 -8M37 -6L44 -8" fill="none"/></g><path d="M-25 4L-17 -10M17 4L25 -10" stroke="#fff" stroke-width="2" opacity=".3"/>';
    return s;
  }

  /* ── cheveux, même repère que le visage : [derrière, devant] ───────────────── */
  function cheveux(n, c, o) {
    var cl = t(c, .32), or = o.elas || '#E8912A', id = 'vr' + (++nid), ligne = function (d, w) { return '<path d="' + d + '" fill="none" stroke="' + cl + '" stroke-width="' + (w || 1.1) + '" stroke-linecap="round" opacity=".55"/>'; },
      TIRE = 'M-46 4C-52 -26 -49 -58 -26 -73C-10 -82 16 -82 30 -73C52 -58 53 -26 47 2C46 -12 44 -24 38 -33C28 -45 14 -49 2 -49C-12 -49 -26 -44 -35 -33C-41 -24 -44 -12 -46 4Z',
      tire = '<path d="' + TIRE + '" fill="' + c + '"/><path d="' + TIRE + '" fill="url(#' + KINK + ')" opacity=".5"/>' + doux(LUM, 8, -64, 30, 9, .2), duvet = '<path d="M-42 -12q4 4 2 12M43 -12q-4 4 -2 11M-30 -38q3 3 7 1M34 -36q-3 3 -7 0" fill="none" stroke="' + c + '" stroke-width="1.6" stroke-linecap="round" opacity=".75"/>',
      peigne = ligne('M-40 -26C-38 -48 -20 -66 2 -76M-30 -38C-24 -56 -10 -68 4 -77M-14 -47C-8 -60 0 -70 6 -77M2 -49C4 -60 6 -70 7 -77M18 -46C16 -58 12 -70 9 -77M32 -38C26 -56 16 -68 10 -77M43 -24C40 -48 26 -66 12 -76'),
      natte = function (x0, y0, x1, y1, w, perle) { var L = Math.hypot(x1 - x0, y1 - y0), k = Math.round(L / (w * 1.15)), s = '', i; for (i = 0; i <= k; i++) { var u = i / k, x = x0 + (x1 - x0) * u + Math.sin(u * 3.1) * (x0 < 0 ? -4 : 4), y = y0 + (y1 - y0) * u; s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + w + '" ry="' + (w * .78).toFixed(1) + '" fill="' + (i % 2 ? c : t(c, .12)) + '" stroke="' + t(c, -.5) + '" stroke-width=".7" transform="rotate(' + (i % 2 ? 24 : -24) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>'; } return s + (perle ? '<circle cx="' + x1 + '" cy="' + (y1 + w) + '" r="' + w * .9 + '" fill="' + perle + '" stroke="#5A3A10" stroke-width=".8"/>' : ''); };
    /* nattes collées : rangs tressés du front vers l'arrière */
    var colle = [[-39, -25, -46, -34, -47, -52], [-29, -39, -36, -54, -28, -71], [-15, -47, -18, -62, -10, -78], [2, -49, 3, -64, 3, -81], [19, -46, 23, -62, 16, -78], [32, -38, 40, -53, 32, -70], [42, -23, 49, -34, 50, -50]].map(function (q) { var s = ''; for (var i = 0; i <= 7; i++) { var u = i / 7, a = (1 - u) * (1 - u), b = 2 * u * (1 - u), d = u * u, x = a * q[0] + b * q[2] + d * q[4], y = a * q[1] + b * q[3] + d * q[5]; s += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="4.5" ry="2.9" fill="' + t(c, i % 2 ? .06 : .17) + '" stroke="' + t(c, -.6) + '" stroke-width=".8" transform="rotate(' + (i % 2 ? 28 : -28) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"/>'; } return s; }).join('');
    switch (n) {
      case 'chignon': return [touffe(4, -96, 24, 19, 12, c), tire + peigne + duvet + '<path d="M-14 -81Q4 -88 22 -81" fill="none" stroke="' + t(or, -.35) + '" stroke-width="7" stroke-linecap="round"/><path d="M-14 -81.6Q4 -88.6 22 -81.6" fill="none" stroke="' + or + '" stroke-width="4.6" stroke-linecap="round"/>'];
      case 'chignon_bas': return [touffe(-42, 22, 13, 14, 8, c), tire + peigne + duvet];
      case 'diademe': return ['', tire + peigne + duvet + natte(-45, -34, -22, -70, 6.4) + natte(-24, -70, 28, -71, 6.6) + natte(30, -69, 49, -32, 6.2)];
      case 'tresses': return [natte(-44, 0, -56, 92, 5) + natte(-39, 8, -44, 104, 5, '#E9B63C') + natte(-34, 20, -33, 96, 4.8, '#D8433B') + natte(45, 0, 56, 90, 5) + natte(40, 10, 44, 101, 4.8, '#E9B63C'), tire + colle + duvet];
      case 'nattes': return [touffe(-42, -62, 19, 18, 11, c) + touffe(45, -62, 18, 17, 11, c), tire + ligne('M3 -49C4 -60 4 -70 4 -79', 1.6) + ligne('M-38 -28C-36 -44 -34 -54 -36 -60M-24 -42C-26 -52 -30 -58 -34 -62M-8 -48C-12 -58 -22 -64 -32 -66M42 -26C40 -44 40 -54 41 -60M30 -40C32 -52 36 -58 39 -62M14 -47C18 -58 28 -64 37 -66') + duvet + '<ellipse cx="-34" cy="-57" rx="4" ry="7" fill="' + or + '" transform="rotate(38 -34 -57)"/><ellipse cx="38" cy="-57" rx="4" ry="7" fill="' + or + '" transform="rotate(-38 38 -57)"/>'];
      case 'afro': return [touffe(2, -36, 68, 60, 21, c), poils('M-46 4C-56 -30 -48 -62 -24 -74C-8 -82 16 -82 32 -72C54 -58 56 -28 47 2C47 -12 44 -24 38 -32Q32 -36 28 -42Q20 -42 14 -47Q4 -44 -4 -47Q-12 -43 -20 -43Q-26 -37 -33 -34C-41 -26 -44 -12 -46 4Z', c) + doux(LUM, 12, -66, 36, 14, .2)];
      case 'boucles': return [touffe(-42, 14, 22, 46, 14, c) + touffe(46, 14, 20, 44, 14, c) + touffe(2, -44, 56, 44, 17, c), poils('M-46 8C-58 -26 -50 -62 -24 -74C-8 -82 18 -82 32 -72C54 -58 58 -26 48 6C47 -10 46 -22 40 -30Q30 -34 26 -44Q16 -36 8 -46Q-6 -34 -16 -42Q-24 -32 -35 -30C-42 -22 -45 -10 -46 8Z', c) + doux(LUM, 14, -62, 34, 14, .22)];
      case 'queue': return [touffe(-52, -18, 17, 32, 11, c), tire + peigne + duvet];
      case 'long': return ['<path d="M-46 -30C-62 10 -58 70 -50 104Q-26 112 -10 98L20 98Q36 110 56 100C62 66 62 8 48 -30Z" fill="' + c + '"/>' + ligne('M-52 0Q-56 50 -46 96M-44 20Q-48 60 -36 98M52 0Q58 50 50 94', 1.4), tire + ligne('M-38 -28C-36 -50 -18 -66 4 -75M-22 -44C-14 -58 0 -68 12 -74M42 -26C38 -48 26 -64 12 -74', 1.3) + doux(LUM, 6, -62, 34, 9, .3)];
      case 'carre': return ['<path d="M-46 -30C-60 0 -58 36 -50 56Q-32 64 -18 52L24 52Q40 62 54 54C60 34 60 0 48 -30Z" fill="' + c + '"/>', tire + ligne('M-38 -28C-36 -50 -18 -66 4 -75M42 -26C38 -48 26 -64 12 -74', 1.3) + doux(LUM, 6, -62, 34, 9, .3)];
      case 'perruque': return [touffe(-46, 20, 18, 52, 9, c) + touffe(48, 20, 17, 50, 9, c) + touffe(2, -50, 54, 36, 13, c), '<path d="M-46 8C-58 -30 -46 -72 2 -76C50 -72 60 -30 48 6C46 -20 36 -42 4 -46C-28 -42 -42 -20 -46 8Z" fill="' + c + '"/>' + ligne('M-30 -58q10 8 20 0M4 -62q10 8 20 0M-46 -20q6 8 12 2M36 -22q6 8 12 0', 2)];
      case 'chauve': return [doux(LUM, 8, -56, 22, 10, .3), ''];
      default: /* coupes courtes : contour net au front, dégradé sur les tempes */
        var NET = 'M-45 0C-51 -28 -49 -58 -27 -72C-10 -81 16 -81 30 -72C52 -58 53 -28 46.6 0L42.6 -4C43 -16 42 -25 39 -31L31.6 -44Q4 -51 -25 -44L-34 -31C-38 -25 -41 -16 -41.6 -4Z', haut = n === 'haut' ? touffe(3, -72, 41, 19, 15, c) : n === 'twists' ? [[-32, -62, -44], [-22, -72, -28], [-10, -79, -13], [3, -81, 1], [16, -79, 14], [28, -72, 29], [37, -61, 45]].map(function (q) { var s = ''; for (var i = 0; i < 4; i++) s += '<ellipse cx="0" cy="' + (4 - i * 5.4) + '" rx="' + (5.4 - i * .7) + '" ry="3.8" fill="' + t(c, i % 2 ? .05 : .16) + '" stroke="' + t(c, -.6) + '" stroke-width=".8" transform="rotate(' + (i % 2 ? 24 : -24) + ' 0 ' + (4 - i * 5.4) + ')"/>'; return '<g transform="translate(' + q[0] + ' ' + q[1] + ') rotate(' + q[2] + ')">' + s + '</g>'; }).join('') : '';
        return ['', '<path d="' + NET + '" fill="' + t(o.teint || c, -.3) + '"/><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="' + c + '"/><stop offset="1" stop-color="' + c + '" stop-opacity=".2"/></linearGradient><path d="' + NET + '" fill="url(#' + id + ')"' + (n === 'ras' ? ' opacity=".82"' : '') + '/><path d="' + NET + '" fill="url(#' + KINK + ')" opacity="' + (n === 'ras' ? .5 : .9) + '"/>' + haut + doux(LUM, 12, -66, 28, 9, .2)];
    }
  }
  function coiffe(n, c, L, def) {
    var o = function (x) { return plat('M-50 -330H-14C-24 -300 -24 -280 -18 -250H-50Z', t(x, -.2)); };
    switch (n) {
      case 'foulard': var p = c || '#F39C2D', w = pagne(p, 0), tx = /^#/.test(p) ? w.c : p; def.push(w.def); var ob = plat('M-60 -340H-14C-32 -310 -30 -285 -24 -262H-60Z', E, .15); return pc('M4 -318C-10 -344 12 -356 20 -338C30 -356 50 -342 34 -322C28 -314 12 -312 4 -318Z', tx, plat('M8 -330H40V-310H4Z', E, .16)) + pc('M-31 -260C-46 -288 -40 -322 -4 -328C28 -332 46 -308 35 -270C26 -284 10 -289 -4 -285C-17 -281 -25 -272 -31 -260Z', tx, ob) + trait('M-30 -272Q-16 -300 18 -320M-34 -288Q-20 -312 12 -322M-14 -282Q6 -298 26 -318M8 -287Q22 -298 32 -312', 1.9) + pc('M10 -326C12 -334 24 -334 27 -325C26 -316 13 -315 10 -326Z', t(p, .12), null, 2.4);
      case 'voile': c = c || '#EDE6D6'; return pc('M-30 -214C-42 -240 -42 -300 -4 -310C34 -314 42 -284 36 -262C38 -240 34 -224 30 -212Q34 -196 40 -186Q0 -168 -42 -184Q-36 -200 -30 -214ZM-20 -256C-20 -236 -8 -222 6 -220C20 -219 30 -236 31 -256C32 -276 22 -288 6 -288C-10 -288 -20 -276 -20 -256Z', c, plat('M-44 -310H-16C-32 -270 -30 -220 -6 -176H-50Z', t(c, -.14))).replace(/<path/g, '<path fill-rule="evenodd" clip-rule="evenodd"') + trait('M-14 -214Q8 -204 26 -214', 1.8);
      case 'chechia': c = c || '#B22222'; return pc('M-29 -272L-26 -308Q0 -318 28 -308L33 -274Q4 -292 -29 -272Z', c, o(c)) + trait('M2 -313Q-22 -312 -32 -290', 2.4, '#241010') + rond(-32, -286, 3.4, '#241010', 0);
      case 'bonnet': c = c || '#7B2D26'; return pc('M-30 -266C-36 -300 -16 -314 4 -314C26 -314 38 -298 33 -272Q4 -292 -30 -266Z', c, o(c)) + trait('M-30 -274Q2 -300 33 -280', 2.2, t(c, .55)) + trait('M-24 -290l8 -5l6 7l9 -9l8 8l9 -6l8 8', 2.2, t(c, .55));
      case 'toque': c = c || '#1E1E1E'; return pc('M-29 -270L-32 -316Q2 -328 36 -316L33 -274Q4 -292 -29 -270Z', c, o(c)) + trait('M-29 -280Q4 -300 33 -283', 4, '#FFC93C') + [-18, 0, 18].map(function (x) { return rond(x, -303, 4, '#E0483E', 1.6); }).join('');
      case 'couronne': return pc('M-29 -274L-34 -312L-18 -297L-6 -320L4 -298L18 -320L24 -298L38 -310L33 -276Q4 -293 -29 -274Z', '#F2B62E', o('#F2B62E')) + rond(3, -294, 4.4, '#D8433B', 1.8) + rond(-15, -288, 3, '#2F6FD6', 1.6) + rond(20, -290, 3, '#2F6FD6', 1.6);
      case 'casque': c = c || '#F0E8D2'; return pc('M-27 -280C-30 -312 -14 -324 4 -324C24 -324 36 -310 32 -282Z', c, o(c)) + pc('M-46 -270C-40 -288 40 -294 52 -276Q30 -284 4 -283Q-24 -282 -46 -270Z', c) + trait('M-28 -288Q4 -296 33 -290', 3.4, '#8A6A3A') + rond(4, -325, 3.4, c, 2.2);
      case 'casque_chantier': return pc('M-29 -278C-32 -312 -14 -322 4 -322C24 -322 36 -308 33 -282Z', '#F6C22F', o('#F6C22F')) + pc('M-30 -276Q8 -294 48 -280Q46 -272 34 -274Q4 -286 -30 -268Z', '#F6C22F') + trait('M-6 -320Q-10 -300 -8 -286M12 -321Q16 -302 14 -288', 2);
      case 'casquette': c = c || '#D8232F'; return pc('M-29 -274C-34 -306 -14 -322 6 -321C28 -320 38 -302 34 -278Q4 -292 -29 -274Z', c, o(c) + plat('M12 -316Q26 -310 28 -296Q22 -306 10 -310Z', t(c, .35), .7)) + trait('M2 -321Q-4 -304 -4 -288M4 -321Q22 -308 26 -286', 1.6, t(c, -.35)) + pc('M-2 -285Q22 -293 34 -284Q52 -280 56 -268Q34 -274 2 -273Q-6 -279 -2 -285Z', c, plat('M-4 -279Q30 -283 58 -268V-262H-4Z', t(c, -.22))) + rond(14, -301, 6.4, '#fff', 1.8) + trait('M10 -302h8M11 -299h6', 1.5, '#1E499B') + rond(4, -322, 2.2, c, 1.6);
      case 'chapeau': c = c || '#E0B867'; return pc('M-26 -284C-28 -316 -10 -320 4 -318C20 -320 34 -314 31 -285Z', c, o(c)) + trait('M-26 -290Q4 -300 31 -291', 6, '#7A2E2E') + pc('M-54 -268C-40 -290 46 -294 58 -274Q32 -284 4 -283Q-26 -282 -54 -268Z', c);
      case 'kepi': c = c || '#14254A'; return pc('M-28 -278L-36 -304Q0 -326 42 -304L33 -280Q4 -293 -28 -278Z', c, o(c)) + trait('M-28 -283Q4 -298 33 -285', 4.4, '#FFC93C') + pc('M-2 -284Q26 -290 46 -272Q30 -274 4 -277Z', '#1A1212') + rond(8, -301, 5, '#FFC93C', 2);
      case 'beret': c = c || '#3A4A28'; return pc('M-31 -270C-44 -292 -26 -314 8 -312C40 -310 50 -294 36 -282Q4 -294 -31 -270Z', c, o(c)) + trait('M-30 -274Q4 -298 34 -285', 3.4, t(c, -.4)) + rond(16, -299, 4.6, '#FFC93C', 2);
      case 'calot': return pc('M-26 -280L-20 -304Q4 -312 28 -304L32 -282Q4 -294 -26 -280Z', '#fff') + trait('M3 -304v10M-2 -299h10', 2.6, '#D8433B');
      case 'toque_chef': return pc('M-26 -278L-27 -300C-48 -306 -40 -332 -22 -328C-14 -346 18 -346 26 -329C44 -332 50 -308 32 -301L32 -281Q4 -294 -26 -278Z', '#fff', plat('M-50 -340H-24C-20 -310 -22 -300 -18 -276H-50Z', '#DDE3EE')) + trait('M-10 -300v-14M6 -302v-16M20 -302v-12', 1.8);
    }
    return '';
  }

  /* ── le personnage ────────────────────────────────────────────────────────── */
  function perso(L0, o) {
    o = o || {}; var M = W.VRT_METIERS || {}, L = Object.assign({}, L0.metier && M[L0.metier], L0), f = o.voix === 'f', X = L.extra || [], a = function (n) { return X.indexOf(n) >= 0; }, def = [], m = L.metier, el = m === 'eleve' || a('cartable'), enf = o.enfant == null ? el : o.enfant, s = '';
    var ha = 0; String(o.graine || (L.habit || '#2B5FA8') + L.peau + (L.bas || '') + (L.coiffe || '')).split('').forEach(function (k) { ha = (ha * 31 + k.charCodeAt(0)) % 99991; });
    var alea = function (i, a, b) { var v = Math.sin(ha * 12.9898 + i * 78.233) * 43758.5453; return a + (v - Math.floor(v)) * (b - a); }, TON = { tresfonce: ['#66391F', '#5A3321', '#6E4128'], fonce: ['#884D2A', '#7A452B', '#935833', '#80491F'], brun: ['#A5663A', '#9A5C3B', '#B27545'] }[L.peau || 'fonce'];
    var peau = TON ? TON[Math.floor(alea(1, 0, TON.length))] : PEAU[L.peau] || PEAU.fonce, clair = L.peau === 'clair' || L.peau === 'pale', gris = '#CFC9C0', poil = L.couleurCheveux || (clair ? '#6B4A2B' : '#1C1310'), ch = L.vieux ? gris : poil,  te = L.tenue || (f ? 'robe' : 'pantalon'), cf = L.coiffe, h = L.habit || '#2B5FA8', n = (h.charCodeAt(1) + h.charCodeAt(3) + h.charCodeAt(5)) || 0;
    /* la graine (le nom) donne à chacun, toujours, la même coiffure et les mêmes détails */
    if (m === 'enseignant') te = 'blouse'; if (el && te !== 'boubou') { te = f ? 'jupe' : 'pantalon'; h = '#26397A'; L.bas = '#1F2C5C'; }
    var cravate = m === 'enseignant' ? !f && ha % 3 !== 1 : !f; if (m === 'enseignant' && !L0.chemise) L.chemise = ['#A9CBEF', '#F4B9CE', '#2F4187', '#A9CBEF'][ha % 4]; if (m === 'enseignant' && !f && !L.barbe && !L.vieux && ha % 3 === 1) L.bouc = true;
    var blanche = te === 'blouse' ? (clarte(h) > .8 ? h : '#FAFBFE') : null, dessous = L.chemise || (blanche && clarte(h) <= .8 ? h : '#8DB9E8');
    var bas = L.bas || (te === 'costume' ? h : clarte(h) > .5 ? '#2B3A55' : t(h, -.4)), imp = f && !el && !blanche && te !== 'costume' && !m && L.imprime !== false && L.peau !== 'clair' && L.peau !== 'pale', tissu = h; if (imp) { var pg = pagne(h, n); def.push(pg.def); tissu = pg.c; }
    var ombre = function (c) { return plat('M10 -220C6 -170 14 -90 8 0H80V-220Z', c === tissu && imp ? E : t(c, -.2), imp && c === tissu ? .2 : 0); }, emo = o.emo || '', pose = o.pose || (o.parle ? (EMO[emo] || 'parle') : emo === 'triste' || emo === 'peur' ? EMO[emo] : 'repos'), P = POSES[pose] || POSES.repos, obj = L.objet;
    P = [P[0], P[1]]; var libre = Math.abs(P[0][1][0]) > 30 && P[0][1][1] > -150; if (el && libre) P[0] = POSES.sangle[0]; else if (libre && (obj === 'livre' || obj === 'dossier')) P[0] = [[-50, -160], [-22, -158], -8, 'poing'];
    /* volume des vêtements, texture et reflets des cheveux */
    VOL = 'vv' + (++nid); KINK = 'vk' + nid; SOM = ''; var gl = degrade('#FFFFFF'); LUM = gl[0]; def.push(gl[1] + '<linearGradient id="' + VOL + '"><stop offset="0" stop-color="#000" stop-opacity=".2"/><stop offset=".32" stop-color="#fff" stop-opacity=".1"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".26"/></linearGradient><pattern id="' + KINK + '" width="7" height="6" patternUnits="userSpaceOnUse"><path d="M.6 2.6q1.4 -2.4 2.8 -.4M4 5.4q1.4 -2.2 2.6 -.4" fill="none" stroke="' + (L.vieux ? '#8E877E' : clair ? '#fff' : '#8A7468') + '" stroke-width=".8" stroke-linecap="round" opacity="' + (clair ? .22 : .5) + '"/></pattern>');
    /* derrière */
    var homme = !f && !enf, g3 = Math.floor(alea(2, 0, 10)), type = Math.floor(alea(3, 0, 4)); /* 0 ovale, 1 rond, 2 carré, 3 long */
    var traits = { machoire: [.99, 1.05, homme ? 1.07 : 1.02, .94][type] * alea(4, .98, 1.02), menton: [1, .95, 1, 1.07][type] * (enf ? .92 : 1), large: [1, 1.04, 1.01, .95][type], long: [1, .97, .99, 1.04][type], oeilL: alea(5, .95, 1.08), oeilH: alea(6, .94, 1.12), incline: alea(7, -2, 4), ecart: alea(8, -1.6, 2), oeilY: alea(9, -1.4, 1.6) + (enf ? 3 : 0), sourcil: alea(10, .82, 1.2), sourcilY: alea(11, -2.4, 1.6), arche: alea(12, -1.8, 1.8), nezL: alea(13, .96, 1.2) * (enf ? .86 : 1), nezH: alea(14, .92, 1.08) * (enf ? .86 : 1), nezY: alea(15, -1.2, 1.4) + (enf ? 1.6 : 0), boucheL: alea(16, .9, 1.1) * (enf ? .9 : 1), boucheH: alea(17, .92, 1.14), boucheY: alea(18, -1.6, 2.4), grain: alea(19, 0, 1) > .8 ? 1 + ha % 2 : 0, rousseur: enf && alea(20, 0, 1) > .85, joues: alea(21, 0, 1) > .6, cerne: !enf && (L.vieux || alea(22, 0, 1) > .8), fard: ha % 3, bijou: Math.floor(alea(23, 0, 3)) }, corps = [alea(24, .95, 1.07) * (type === 1 ? 1.04 : 1), alea(25, .965, 1.03)];
    if (homme && !clair && !L.barbe && !L.moustache && !L.bouc && L.barbe !== false) { if (g3 < 2) L.moustache = true; else if (g3 === 2) L.barbe = true; else if (g3 === 3) L.bouc = true; } if (!enf && L.lunettes == null && alea(26, 0, 1) > .84) L.lunettes = true;
    var cf0 = L.cheveux; if (homme && !clair && (cf0 === 'court' || cf0 === 'ras' || !cf0)) cf0 = L.vieux ? ['ras', 'chauve', 'court'][ha % 3] : ['court', 'ras', 'court', 'ras', 'haut'][ha % 5];
    if (cf === 'voile') cf0 = 'ras'; else if (cf) cf0 = f ? 'chignon_bas' : 'court'; else if (!cf0 || cf0 === 'court' && f && !clair) cf0 = f ? (clair ? 'long' : enf ? ['chignon', 'nattes', 'tresses', 'diademe'] : ['diademe', 'tresses', 'boucles', 'chignon', 'afro']) : enf ? ['court', 'haut', 'twists', 'court'] : 'court'; if (typeof cf0 === 'object') cf0 = cf0[ha % cf0.length];
    L.teint = peau; var cv = cheveux(cf0, ch, L), cache = /voile|foulard/.test(cf || '');
    if (el) s += pc('M-24 -212C-46 -214 -54 -200 -54 -182L-52 -128Q-40 -120 -18 -124Z', '#3A3E4B', plat('M-60 -150H0V-110H-60Z', '#282B35')) + pc('M-52 -166Q-66 -166 -66 -152L-64 -130Q-58 -126 -50 -128Z', '#4B505F') + rond(-59, -148, 2.4, '#fff', 1.4) + trait('M-40 -212q2 -12 12 -8', 3);
    var tab = a('tablier'), mc = el && te !== 'boubou' ? '#FFFFFF' : imp ? tissu : te === 'costume' ? h : blanche || h, long = te === 'boubou' || te === 'costume' || te === 'blouse' || /policier|soldat|ouvrier|paysan|pretre|juge/.test(m || '');
    /* jambes et pieds */
    var pied = function (x, k) { return pc('M' + (x - 11) + ' -15H' + (x + 8) + 'C' + (x + 17) + ' -12 ' + (x + 25) + ' -10 ' + (x + 25) + ' -3Q' + (x + 25) + ' 1 ' + (x + 20) + ' 1H' + (x - 11) + 'Q' + (x - 14) + ' -7 ' + (x - 11) + ' -15Z', k || '#23232E') + trait('M' + (x - 11) + ' -3H' + (x + 24), 1.6, '#8E93A8'); };
    var sandale = function (x) { return pc('M' + (x - 10) + ' -14H' + (x + 7) + 'Q' + (x + 21) + ' -8 ' + (x + 21) + ' -3H' + (x - 11) + 'Z', peau, null, 2.6) + pc('M' + (x - 13) + ' -4H' + (x + 23) + 'V1H' + (x - 13) + 'Z', '#7A4A22', null, 2.4) + trait('M' + x + ' -13L' + (x + 9) + ' -5', 4.4, '#F2B62E'); };
    var nue = te === 'jupe' || te === 'robe', robeLongue = te === 'boubou' || te === 'robe' && !clair && !enf || /pretre|juge/.test(m || '');
    if (robeLongue) s += (f ? sandale(-15) + sandale(14) : pied(-15, '#4A2C18') + pied(14, '#4A2C18'));
    else if (nue) { [-14, 13].forEach(function (x) { s += pc('M' + (x - 9) + ' -84L' + (x - 7) + ' -12H' + (x + 7) + 'L' + (x + 9) + ' -84Z', peau, plat('M' + (x + 1) + ' -90h12v90h-12z', t(peau, -.2))); if (el) s += pc('M' + (x - 8) + ' -36H' + (x + 8) + 'L' + (x + 7.4) + ' -10H' + (x - 7.4) + 'Z', '#fff', null, 2.6) + trait('M' + (x - 7) + ' -30H' + (x + 7), 2, '#4A8FE0'); s += pied(x, el ? 0 : '#5A2A22'); }); }
    else { [-14, 14].forEach(function (x) { s += pied(x, m === 'paysan' ? '#3F7A4A' : 0); }); s += pc('M-27 -136L-26 -13H-3L1 -108L3 -13H27L29 -136Z', bas, plat('M-9 -120H1L-3 -10H-12ZM17 -130H32V-8H19Z', t(bas, -.24))) + trait('M1 -108V-128', 2); if (m === 'paysan') s += pc('M-28 -52H-2L-3 -10H-27Z', '#3F7A4A') + pc('M2 -52H29L28 -10H3Z', '#3F7A4A'); }
    /* bras : un seul volume effilé de l'épaule au poignet ; le contour reste ouvert à l'épaule,
       si bien que la manche prolonge le vêtement au lieu d'y être posée */
    var A = [-26, -196], B = [27, -196];
    function membreDe(S, E1, P1, W, u0, u1, coul, o1) {
      var C = [E1[0] * 1.5 - (S[0] + P1[0]) * .25, E1[1] * 1.5 - (S[1] + P1[1]) * .25], G = [], D = [], n = 14, i, ext = S[0] < 0 ? 1 : -1; o1 = o1 || {};
      for (i = 0; i <= n; i++) { var u = u0 + (u1 - u0) * i / n, a = 1 - u, x = a * a * S[0] + 2 * a * u * C[0] + u * u * P1[0], y = a * a * S[1] + 2 * a * u * C[1] + u * u * P1[1], dx = 2 * a * (C[0] - S[0]) + 2 * u * (P1[0] - C[0]), dy = 2 * a * (C[1] - S[1]) + 2 * u * (P1[1] - C[1]), L = Math.hypot(dx, dy) || 1, k = i / n * (W.length - 1), q = Math.min(W.length - 2, Math.floor(k)), v = k - q, w = (W[q] + (W[q + 1] - W[q]) * v * v * (3 - 2 * v)) / 2; G.push([x + dy / L * w * -ext, y - dx / L * w * -ext]); D.push([x - dy / L * w * -ext, y + dx / L * w * -ext]); }
      var f1 = function (T) { return T.map(function (z) { return z[0].toFixed(1) + ' ' + z[1].toFixed(1); }).join('L'); }, tour = 'M' + f1(G) + 'L' + f1(D.slice().reverse()) + 'Z', li = /^#/.test(coul) ? t(coul, clarte(coul) > .8 ? -.45 : -.58) : E, r0 = W[0] / 2;
      var s = (o1.cap === 0 ? '' : '<circle cx="' + S[0] + '" cy="' + S[1] + '" r="' + r0 + '" fill="' + coul + '"/>') + plat(tour, coul), mi = function (T, K1) { return T.map(function (z, i) { return [z[0] + (K1[i][0] - z[0]) * .42, z[1] + (K1[i][1] - z[1]) * .42]; }); };
      s += '<path d="M' + f1(D) + 'L' + f1(mi(D, G).reverse()) + 'Z" fill="' + E + '" opacity="' + (clarte(/^#/.test(coul) ? coul : '#888888') > .8 ? .1 : .2) + '"/>';
      s += trait('M' + f1(G.slice(u0 > .05 ? 0 : 0)), 1.5, li) + trait('M' + f1(D.slice(u0 > .05 ? 0 : 5)), 1.5, li); if (o1.bord) s += trait('M' + f1([G[n]]) + 'Q' + (G[n][0] + D[n][0]) / 2 + ' ' + ((G[n][1] + D[n][1]) / 2 + 2.4) + ' ' + f1([D[n]]), 1.7, li); if (o1.lisere) s += trait('M' + f1([mi(G, G)[n - 1]]) + 'L' + f1([D[n - 1]]), 2.2, o1.lisere); return s;
    }
    function bras(S, Q, d) {
      var c = mc, w = f ? [13, 12, 9.4] : enf ? [13.6, 12.4, 10] : [16.4, 14.6, 11.4], r = '<g transform="translate(' + Q[1][0] + ' ' + Q[1][1] + ') scale(' + (f || enf ? .88 : .98) + ') translate(' + -Q[1][0] + ' ' + -Q[1][1] + ')">' + main(Q[1][0], Q[1][1], Q[2], Q[3], peau) + '</g>' + membreDe(S, Q[0], Q[1], w, 0, 1, peau);
      if (long) r += robeLongue && !f ? membreDe(S, Q[0], Q[1], [23, 25, 27], 0, .88, c, { bord: 1 }) : membreDe(S, Q[0], Q[1], f ? [17, 16.6, 14] : [20.4, 18.6, 15.6], 0, .93, c, { bord: 1 });
      else r += imp && !el ? membreDe(S, Q[0], Q[1], [18, 26, 24, 17], 0, .4, c, { bord: 1 }) : membreDe(S, Q[0], Q[1], f ? [17, 18.4, 18.6] : [19, 20.6, 20.4], 0, .4, c, { bord: 1, lisere: el ? '#C9D3E6' : null });
      return '<g class="' + (d ? 'vd-brasD' : 'vd-brasG') + '">' + r + '</g>';
    }
    var gauche = bras(A, P[0], 0), devant = P[0][1][0] > -33; if (!devant) s += gauche;
    /* cou */
    s += pc('M-11 -238C-11 -222 -12 -215 -15 -211Q2 -199 19 -211C16 -215 15 -222 15 -238Z', t(peau, -.12), plat('M-14 -240H18V-220Q2 -209 -14 -222Z', t(peau, -.5)));
    /* buste et vêtement */
    var TH = 'M-34 -194C-34 -203 -29 -208 -22 -211L-11 -217Q2 -204 15 -217L25 -211C32 -208 36 -203 35 -194L31 -160L29 -128H-28L-30 -160Z', TF = 'M-30 -195C-30 -203 -26 -208 -20 -211L-10 -216Q2 -202 14 -216L22 -211C28 -208 32 -203 31 -195Q27 -178 24 -164L28 -132H-27L-23 -164Q-27 -178 -30 -195Z';
    var pull = function () { return plat('M-24 -146H27V-141H-24Z', '#fff', .92) + pc('M-13 -217L2 -170L17 -217Q2 -204 -13 -217Z', '#fff', null, 2.2) + trait('M-16 -214L2 -164L20 -214', 2.6, '#fff') + pc('M-2.6 -207H6.6L8.6 -183L2 -175L-4.6 -183Z', '#18234D', plat('M3 -207H10V-172H3Z', '#0F1736'), 2.2) + pc('M-11 -218L-21 -205L-9 -190L1 -206Z', '#fff', null, 2.5) + pc('M15 -218L24 -205L13 -190L3 -206Z', '#fff', null, 2.5) + pc('M-3 -209H7L5 -201H-1Z', '#18234D', null, 2); };
    if (robeLongue) {
      var or = L.col && /^#/.test(L.col) ? L.col : clarte(h) > .62 ? '#C98A1E' : '#F2B62E', D = f ? 'M-30 -195C-30 -203 -26 -208 -20 -211L-10 -216Q2 -202 14 -216L22 -211C28 -208 32 -203 31 -195L30 -160L44 -14Q2 0 -42 -14L-28 -160Z' : 'M-34 -194C-34 -203 -29 -208 -22 -211L-11 -217Q2 -204 15 -217L25 -211C32 -208 36 -203 35 -194L42 -16Q2 -4 -40 -16Z';
      s += pc(D, tissu, ombre(tissu) + trait('M-14 -150L-20 -16M4 -150V-10M18 -150L24 -16', 2.2, imp ? 'rgba(42,23,19,.5)' : t(h, -.32)) + (m === 'pretre' || m === 'juge' ? '' : plat(f ? 'M-50 -30Q2 -14 50 -30V10H-50Z' : 'M-50 -28Q2 -16 50 -28V6H-50Z', or) + trait(f ? 'M-50 -30Q2 -14 50 -30' : 'M-50 -28Q2 -16 50 -28', 2.2)));
      if (f && m !== 'juge') s += pc('M-30 -195C-30 -203 -26 -208 -20 -211L-10 -216Q2 -202 14 -216L22 -211C28 -208 32 -203 31 -195L28 -181Q2 -170 -26 -181Z', imp ? h : t(h, -.12)) + pc('M-29 -183Q2 -170 30 -183L31 -166Q24 -160 17 -165Q10 -157 2 -163Q-6 -157 -14 -164Q-22 -159 -29 -166Z', or) + trait('M-16 -176v7M-5 -173v7M7 -173v7M18 -176v7', 1.7, t(or, -.4));
      else if (!f && m !== 'pretre' && m !== 'juge') s += trait('M-10 -215Q2 -196 14 -215', 7) + trait('M-10 -215Q2 -196 14 -215', 3.4, or) + trait('M2 -201V-150', 8) + trait('M2 -201V-150', 4, or) + trait('M-10 -186q12 -10 12 6q0 -16 12 -6M-10 -166q12 -10 12 6q0 -16 12 -6', 2.4, or);
      if (m === 'juge') s += pc('M-8 -214H12L10 -170Q2 -164 -6 -170Z', '#fff') + trait('M-5 -200H9M-5 -188H9', 1.6, '#B9C2D3') + trait('M-24 -208L-20 -20M28 -208L24 -20', 6, '#B8232F');
      if (m === 'pretre') s += pc('M-7 -218H11V-208H-7Z', '#fff', null, 2.2) + trait('M2 -204V-24', 1.8, '#8A8A96') + trait('M2 -186v20M-5 -179h14', 4, '#FFC93C');
    } else if (te === 'robe') s += pc('M-30 -195C-30 -203 -26 -208 -20 -211L-10 -216Q2 -202 14 -216L22 -211C28 -208 32 -203 31 -195Q25 -182 23 -164L44 -66Q2 -54 -42 -66L-22 -164Q-24 -184 -27 -205Z', tissu, ombre(tissu) + trait('M-10 -150L-18 -64M12 -150L20 -64', 2, t(h, -.35))) + trait('M-22 -160Q2 -153 23 -160', 6) + trait('M-22 -160Q2 -153 23 -160', 2.8, '#fff');
    else if (te === 'jupe') {
      var b2 = bas, bp = null; if (imp) { bp = pagne(L.bas || h, n); def.push(bp.def); b2 = bp.c; }
      s += imp ? pc('M-25 -140H26L30 -30Q2 -22 -28 -30Z', b2, plat('M8 -140H34V-20H12Z', E, .18)) + trait('M10 -136Q18 -90 14 -28', 2.2) : pc('M-24 -140H25L41 -76Q2 -64 -39 -76Z', bas, plat('M-16 -140L-24 -60H-12L-8 -140ZM3 -140L4 -60H16L11 -140ZM19 -140L30 -66H46L26 -140Z', t(bas, -.28)) + trait('M-16 -140L-24 -66M-7 -140L-10 -62M4 -140V-60M12 -140L17 -62M20 -140L31 -66', 1.8));
      s += pc(TF, tissu, ombre(tissu)) + pc('M-26 -141H27L28 -130H-27Z', imp ? t(h, -.3) : t(bas, -.15)) + (imp ? '' : el ? pull() : trait('M2 -205V-142', 2) + rond(6, -186, 1.7, '#fff', 1.1) + rond(6, -168, 1.7, '#fff', 1.1) + rond(6, -152, 1.7, '#fff', 1.1) + pc('M11 -190H22V-175L16.5 -172L11 -175Z', h, null, 2) + pc('M-11 -218L-21 -204L-9 -190L2 -207Z', clarte(h) > .86 ? '#DCE6F6' : '#fff', null, 2.5) + pc('M15 -218L24 -204L13 -190L2 -207Z', clarte(h) > .86 ? '#DCE6F6' : '#fff', null, 2.5));
    } else if (blanche) {
      s += pc(TH, dessous, ombre(dessous)) + (clarte(dessous) < .4 ? [-196, -184, -172, -160].map(function (y, i) { return rond(-3 + i % 2 * 4, y, 1, '#fff', 0) + rond(7, y + 5, 1, '#fff', 0); }).join('') : '') + (cravate ? pc('M-2.6 -207H6.6L8.6 -168L2 -156L-4.6 -168Z', '#1B2750', plat('M3 -207H10V-150H3Z', '#111A3A'), 2.2) : trait('M2 -204V-76', 1.8, t(dessous, -.3)) + rond(2, -180, 1.5, '#fff', 1) + rond(2, -160, 1.5, '#fff', 1)) + pc('M-10 -218L-16 -206L-7 -194L2 -207Z', t(dessous, .12), null, 2.3) + pc('M14 -218L20 -206L11 -194L2 -207Z', t(dessous, .12), null, 2.3);
      s += pc('M-34 -194C-34 -203 -29 -208 -22 -211L-11 -217L-7 -188L-6 -74Q-20 -68 -37 -74Z', blanche, plat('M-14 -210L-10 -190V-70H-6V-210Z', t(blanche, -.13))) + pc('M35 -194C36 -203 32 -208 25 -211L15 -217L11 -188L10 -74Q24 -68 39 -74Z', blanche, plat('M24 -210H46V-60H28Z', t(blanche, -.14))) + pc('M-11 -217L-19 -200L-12 -196L-7 -182Z', blanche, null, 2.4) + pc('M15 -217L23 -200L16 -196L11 -182Z', blanche, null, 2.4) + pc('M15 -178H29V-162H15Z', blanche, null, 2.2) + trait('M19 -180v-7', 3.4, '#2F6FD6') + trait('M24 -180v-5', 3.4, '#D8433B') + pc('M-32 -124H-15V-104H-33Z', blanche, null, 2.2) + pc('M17 -124H34V-104H17Z', blanche, null, 2.2);
      if (a('stetho')) s += trait('M-12 -214Q-14 -184 0 -176Q14 -182 16 -214', 5) + trait('M-12 -214Q-14 -184 0 -176Q14 -182 16 -214', 2.2, '#4E6A94') + rond(0, -168, 6.4, '#C9D2E0');
    } else {
      s += pc(f ? TF : TH, tissu, ombre(tissu));
      if (te === 'costume') s += pc('M-10 -216L2 -168L14 -216Q2 -204 -10 -216Z', '#fff') + pc('M-2 -207H6L8 -184L2 -172L-4 -184Z', L.col || '#C0392B', null, 2.2) + pc('M-11 -217L-20 -196L-12 -190L2 -164Z', t(h, .1), null, 2.4) + pc('M15 -217L24 -196L16 -190L2 -164Z', t(h, .1), null, 2.4) + trait('M2 -164V-129', 2.2) + rond(7, -152, 2, t(h, -.5), 1) + rond(7, -141, 2, t(h, -.5), 1) + trait('M13 -186h10', 3.4, '#fff');
      else if (el) s += pull();
      else if (!imp && !L.torse) s += trait('M2 -205V-130', 2) + rond(6, -186, 1.7, '#fff', 1.1) + rond(6, -168, 1.7, '#fff', 1.1) + rond(6, -150, 1.7, '#fff', 1.1) + (el || !f ? pc('M13 -190H25V-174L19 -171L13 -174Z', h, null, 2) : '');
      if (!imp && !el && te !== 'costume') { var cc = el && clarte(h) < .86 ? '#fff' : L.col || t(h, .14); s += pc('M-11 -218L-20 -205L-9 -192L2 -207Z', cc, null, 2.5) + pc('M15 -218L23 -205L13 -192L2 -207Z', cc, null, 2.5); }
      if (!f && !el && te === 'pantalon' && !a('ceinture')) s += pc('M-28 -134H29V-126H-28Z', '#3A2418', null, 2.2);
      if (te === 'jupe' && !imp) s += pc('M-26 -141H27L28 -130H-27Z', t(bas, -.15));
      if (a('gilet')) s += pc('M-31 -206L-13 -216L-8 -190V-130H-29Z', '#F6C22F') + pc('M31 -206L17 -216L12 -190V-130H30Z', '#F6C22F') + trait('M-28 -166H-9M13 -166H29M-28 -152H-9M13 -152H29', 5, '#F2F5FA');
      if (a('ceinture')) s += pc('M-29 -138H30V-127H-29Z', '#1A1212', null, 2.2) + pc('M-4 -140H9V-125H-4Z', '#FFC93C', null, 2);
      if (a('epaulettes') || m === 'policier') s += pc('M-31 -207L-15 -214L-13 -207L-29 -200Z', '#FFC93C', null, 2.2) + pc('M31 -207L18 -214L16 -207L29 -200Z', '#FFC93C', null, 2.2);
      if (m === 'policier') s += '<g transform="translate(-24 -186)"><path d="M0 0h15v10H0z" fill="#FCD116"/><path d="M0 0h5v10H0z" fill="#007A5E"/><path d="M5 0h5v10H5z" fill="#CE1126"/><path d="M0 0h15v10H0z" fill="none" stroke="' + E + '" stroke-width="1.8"/></g>';
      if (a('badge')) s += pc('M14 -190L20 -193L26 -190V-181L20 -175L14 -181Z', '#FFC93C', null, 2);
    }
    if (tab) s += pc('M-18 -190H20L25 -84Q2 -78 -23 -84Z', m === 'cuisinier' ? '#fff' : '#F3E3BC') + trait('M-18 -190L-12 -213M20 -190L15 -213', 3.4) + pc('M-12 -138H14V-116Q2 -110 -12 -116Z', m === 'cuisinier' ? '#EDF1F7' : '#E7D09C', null, 2.2);
    if (a('croix') && m !== 'pretre') s += trait('M2 -196v18M-4 -190h12', 4, '#FFC93C'); if (a('col_romain') && m !== 'pretre') s += pc('M-7 -217H11V-208H-7Z', '#fff', null, 2);
    if (L.medaille) s += pc('M14 -194h10l-2 14h-6z', '#D8433B', null, 2) + rond(19, -174, 6, '#FFC93C', 2.2);
    if (f && !el && !blanche && m !== 'juge') s += [-9, -4.6, 0, 5, 9.6, 14].map(function (x, i) { return rond(x, -213 + [0, 4.6, 7, 7, 4.6, 0][i], 2.7, i % 2 ? '#2E9E6B' : '#FFF3C9', 1.4); }).join('');
    if (el) s += trait('M-19 -213Q-25 -186 -22 -142', 9.6) + trait('M-19 -213Q-25 -186 -22 -142', 5, '#3A3E4B');
    /* objets tenus */
    var gx = P[0][1];
    if (obj === 'livre' && !o.sansObjet) s += pc('M-46 -190L-10 -184L-14 -142L-50 -148Z', '#2E9E6B', plat('M-46 -190l8 1.4l-4 42l-8 -1.4z', '#1F7A50')) + trait('M-34 -176L-20 -174M-35 -168L-23 -166', 2.4, '#fff') + trait('M-14 -139L-50 -145', 3, '#FFF7E0');
    if (obj === 'dossier' && !o.sansObjet) s += pc('M-48 -188L-8 -182L-13 -138L-53 -144Z', '#E7B65A') + pc('M-44 -194L-8 -188L-9 -180L-46 -186Z', '#fff', null, 2.2) + trait('M-40 -172L-20 -169', 2.6, '#fff');
    if (devant) s += gauche;
    if (obj === 'houe') s += '<g>' + trait('M' + (P[0][1][0] - 4) + ' -262L' + (P[0][1][0] + 4) + ' 0', 9) + trait('M' + (P[0][1][0] - 4) + ' -262L' + (P[0][1][0] + 4) + ' 0', 4.6, '#B47A42') + pc('M' + (gx[0] - 6) + ' -266L' + (gx[0] - 36) + ' -252L' + (gx[0] - 34) + ' -238L' + (gx[0] - 4) + ' -252Z', '#AEB7C6') + '</g>' + main(gx[0] - 6, gx[1] + 4, 40, 'poing', peau);
    if (obj === 'sac' && !el && gx[1] > -150) s += trait('M' + (gx[0] - 8) + ' ' + (gx[1] + 34) + 'Q' + gx[0] + ' ' + (gx[1] + 6) + ' ' + (gx[0] + 9) + ' ' + (gx[1] + 34), 3.4) + pc('M' + (gx[0] - 17) + ' ' + (gx[1] + 32) + 'H' + (gx[0] + 18) + 'L' + (gx[0] + 21) + ' ' + (gx[1] + 72) + 'H' + (gx[0] - 20) + 'Z', '#C2551F', plat('M' + (gx[0] + 4) + ' ' + gx[1] + 'h30v90h-30z', '#9A3F12')) + trait('M' + (gx[0] - 18) + ' ' + (gx[1] + 44) + 'h37', 2.4, '#FFC93C');
    /* tête */
    var e2 = { traits: traits, emo: emo, peau: peau, f: f, enfant: enf, vieux: L.vieux, poil: clair ? poil : '#1C1310', poilB: L.vieux ? gris : poil, barbe: L.barbe, moustache: L.moustache, bouc: L.bouc, lunettes: L.lunettes, age: !enf && !f && (m === 'enseignant' || te === 'costume') && ha % 2, clair: clair, boucle: a('boucles') }, tx = { triste: 6, doute: -5, colere: 3, joie: -3, fier: -4, amour: -4 }[emo] || 0, hs = enf ? .95 : .82;
    s += '<g transform="translate(1 -221) scale(' + hs + ') rotate(' + tx + ') translate(0 218)"><g class="vd-tete"><g transform="translate(1 -260) scale(' + (.66 * traits.large).toFixed(3) + ' ' + (.66 * traits.long).toFixed(3) + ')">' + (cache ? '' : cv[0]) + visage(e2) + cv[1] + '</g>' + (cf ? coiffe(cf, L.couleurCoiffe, L, def) : '') + '</g></g>';
    s += bras(B, P[1], 1);
    if (obj === 'lettre') s += '<g transform="translate(' + (P[1][1][0] + 8) + ' ' + (P[1][1][1] - 6) + ') rotate(-14)">' + pc('M-4 -20H34V8H-4Z', '#FFF9E6', null, 2.6) + trait('M-4 -20L15 -5L34 -20', 2.2) + rond(15, -4, 3.4, '#D8433B', 1.6) + '</g>';
    if (emo === 'amour' && o.parle) s += '<g transform="translate(46 -300)">' + pc('M0 8C-16 -4 -9 -17 0 -9C9 -17 16 -4 0 8Z', '#E0483E', null, 2.4) + '</g>';
    VOL = '';
    return (def.length ? '<defs>' + def.join('') + '</defs>' : '') + '<g' + ' transform="scale(' + ((enf ? .87 : 1) * corps[0]).toFixed(3) + ' ' + ((enf ? .87 : 1) * corps[1]).toFixed(3) + ')"' + '>' + s + '</g>';
  }
  /* tenues par métier, partagées par les scènes et les BD */
  W.VRT_METIERS = W.VRT_METIERS || {
    medecin:    { tenue: 'blouse', habit: '#F4F6FA', chemise: '#7FA7D9', bas: '#2B3A55', extra: ['stetho'] },
    infirmier:  { habit: '#5AA9C9', bas: '#4B93B2', coiffe: 'calot', extra: ['badge'] },
    policier:   { habit: '#1E3A6E', bas: '#14254A', coiffe: 'kepi', couleurCoiffe: '#14254A', extra: ['badge', 'ceinture'] },
    soldat:     { habit: '#5B6B3A', bas: '#4A5830', coiffe: 'beret', couleurCoiffe: '#3A4A28', extra: ['ceinture', 'epaulettes'] },
    enseignant: { habit: '#FAFBFE', bas: '#3A3A44', tenue: 'blouse', chemise: '#8DB9E8', objet: 'livre' },
    pretre:     { tenue: 'boubou', habit: '#1A1A1A', extra: ['col_romain', 'croix'] },
    juge:       { tenue: 'boubou', habit: '#121212', extra: ['jabot'], objet: 'dossier' },
    paysan:     { habit: '#9C6B3A', bas: '#4A3A2A', coiffe: 'chapeau', objet: 'houe' },
    commercant: { habit: '#C2551F', bas: '#3A3A44', extra: ['tablier'] },
    cuisinier:  { habit: '#F4F4F4', bas: '#2B2B2B', coiffe: 'toque_chef', extra: ['tablier'] },
    eleve:      { habit: '#3F8BDC', bas: '#1E3F86', extra: ['cartable'] },
    ouvrier:    { habit: '#E07B39', bas: '#2B3A55', coiffe: 'casque_chantier', extra: ['gilet'] }
  };
  W.VRT_DESSIN = { perso: perso, pc: pc, plat: plat, trait: trait, rond: rond, teinte: t, encre: E, haut: function (L, enf) { return (enf ? 270 : 299) + (/toque|couronne|chapeau|casque|casquette|foulard/.test(L.coiffe || '') ? 24 : 0); } };
})(window);
