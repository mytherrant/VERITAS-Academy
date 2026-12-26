/* ═══════════════════════════════════════════════════════════════════════════
   VÉRITAS — Laboratoires en 3D : le studio (moteur commun)          25/12/2026
   ───────────────────────────────────────────────────────────────────────────
   Un labo 3D = une fonction dans l'une des trois bibliothèques de scènes
   (labo3d-physique.js, labo3d-vivant.js, labo3d-maths.js), chargée à la demande.
   Elle reçoit la trousse K (matériaux, formes, étiquettes, écrans) et rend :
     p      réglages de départ          ctl    curseurs, choix et actions
     maj    (p, t, dt) → anime          lire   (p) → [[libellé, valeur], …]
     dire   (p) → « Ce qui se passe »   essais [[libellé, {réglages}], …]
     vue    [x, y, z] sens du regard    r      rayon à cadrer   cible [x, y, z]
   Hôtes : apprendre/labo.html et app.js (_lancerLaboComplet).
   Sans WebGL 2, ou si le module ne vient pas, monter() rejette : l'hôte garde
   alors la simulation en plan de chunks/labo.js. Rien ne dépend de la 3D.
   Bibliothèque : three.js r170 (MIT), servie par nous (assets/vendor).
   ═══════════════════════════════════════════════════════════════════════════ */
(function (W) {
  'use strict';
  var D = document, SRC = (D.currentScript && D.currentScript.src) || '';
  var BASE = SRC.replace(/chunks\/labo3d\.js.*$/, ''), VER = (SRC.split('?')[1] || '');
  var OU = {
    lv1: 'physique', lv2: 'physique', lv9: 'physique', lv10: 'physique', lv30: 'physique', lv40: 'physique', lv44: 'physique',
    lv3: 'physique', lv11: 'physique', lv31: 'physique', lv41: 'physique',
    lv4: 'vivant', lv5: 'vivant', lv12: 'vivant', lv13: 'vivant', lv14: 'vivant', lv27: 'vivant', lv28: 'vivant', lv42: 'vivant',
    lv6: 'maths', lv15: 'maths', lv16: 'maths', lv17: 'maths', lv18: 'maths', lv19: 'maths', lv29: 'maths', lv32: 'maths', lv33: 'maths', lv45: 'maths',
    lv50: 'physique2', lv51: 'physique2', lv52: 'physique2', lv53: 'physique2', lv54: 'physique2', lv55: 'physique2', lv56: 'physique2',
    lv57: 'chimie', lv58: 'chimie', lv59: 'chimie', lv60: 'chimie', lv61: 'chimie',
    lv62: 'terre', lv63: 'terre', lv64: 'terre', lv65: 'maths', lv66: 'terre',
    lv67: 'outils', lv68: 'outils', lv69: 'outils', lv70: 'outils', lv71: 'outils'
  };
  var COUL = { navy: 0x142554, bleu: 0x1E499B, ciel: 0x5BA3E6, or: 0xFFC93C, orange: 0xE8833A, rouge: 0xD8433B, vert: 0x2E9E6B, violet: 0x6C56A6, rose: 0xE0699B, blanc: 0xF7F9FC, gris: 0x9AA6B8 };
  var SCENES = W.VRT3D_SCENES = W.VRT3D_SCENES || {};
  var T = null, attente = {};

  function script(nom) {
    return attente[nom] || (attente[nom] = new Promise(function (ok, ko) {
      var s = D.createElement('script'); s.src = BASE + 'chunks/labo3d-' + nom + '.js' + (VER ? '?' + VER : ''); s.async = true;
      s.onload = ok; s.onerror = function () { delete attente[nom]; s.remove(); ko(new Error('scènes 3D absentes : ' + nom)); };
      D.head.appendChild(s);
    }));
  }
  function moteur() {
    return T ? Promise.resolve(T) : import(new URL(BASE + 'assets/vendor/three-0.170/three-veritas.min.js', location.href).href).then(function (m) { T = m; return m; });
  }
  function webgl() { try { return !!D.createElement('canvas').getContext('webgl2'); } catch (e) { return false; } }
  var CALME = W.matchMedia && W.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var VIRG = ',';   /* point décimal dans les labos en anglais */
  function nb(x, d) { if (!isFinite(x)) return '—'; return x.toFixed(d == null ? 1 : d).replace('.', VIRG).replace(/^-/, '−'); }
  function borne(x, a, b) { return x < a ? a : x > b ? b : x; }
  function el(t, c, h) { var e = D.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }

  /* ── Habillage (fond de studio clair, points, or en accent) ───────────────── */
  var CSS = '.l3{position:relative;border-radius:18px;overflow:hidden;isolation:isolate;background-color:#F3F8FE;height:clamp(330px,56vw,540px);user-select:none;-webkit-user-select:none}' +
    '.l3::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(60% 55% at 50% 52%,#fff 0,rgba(255,255,255,0) 100%),radial-gradient(#BCD0EA 1px,transparent 1.4px) 0 0/22px 22px,linear-gradient(180deg,#F7FBFF,#DDEBFA)!important}' +
    '.l3 canvas{display:block;width:100%!important;height:100%!important;cursor:grab;touch-action:pan-y;outline:0}.l3 canvas:active{cursor:grabbing}.l3 canvas:focus-visible{box-shadow:inset 0 0 0 3px #1E499B}' +
    '.l3-et{position:absolute;inset:0;pointer-events:none;overflow:hidden}' +
    '.l3-e{position:absolute;left:0;top:0;white-space:nowrap;font:600 13px/1.25 var(--sans,Roboto,"Segoe UI",sans-serif);color:#142554;background:rgba(255,255,255,.93);padding:4px 9px;border-radius:8px;box-shadow:0 2px 10px rgba(20,37,84,.14);will-change:transform}' +
    '.l3-e::after{content:"";position:absolute;left:50%;top:100%;width:1.5px;height:12px;background:#1E499B;opacity:.55}.l3-e.nu::after{display:none}' +
    '.l3-e.or{background:#142554;color:#FFC93C}.l3-e.or::after{background:#142554}' +
    '.l3-outils{position:absolute;right:12px;top:12px;display:flex;gap:6px;z-index:2}.l3-outils button{display:grid;place-items:center;width:40px;height:40px;padding:0;border:0;border-radius:12px;background:rgba(255,255,255,.94);color:#142554;box-shadow:0 2px 10px rgba(20,37,84,.13);cursor:pointer}.l3-outils button:hover{background:#142554;color:#FFC93C}.l3-outils svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.l3-aide{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);font:500 13px var(--sans,Roboto,sans-serif);color:#3B4F7C;background:rgba(255,255,255,.8);border-radius:999px;padding:4px 12px;pointer-events:none;transition:opacity .5s;white-space:nowrap}' +
    '.l3-lit{display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:4px 18px;margin:16px 0 0}.l3-lit div{min-width:0}.l3-lit span{display:block;font:500 13px/1.3 var(--sans,Roboto,sans-serif);color:#5A6684}.l3-lit b{display:block;font:700 21px/1.3 var(--sans,Roboto,sans-serif);color:#142554;font-variant-numeric:tabular-nums}' +
    '.l3-ctl{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px 28px;margin:18px 0 0;align-items:end}.l3-c{display:block;font:500 15px/1.3 var(--sans,Roboto,sans-serif);color:#142554;min-width:0}.l3-c>span{display:flex;justify-content:space-between;gap:10px;margin-bottom:8px}.l3-c b{font-weight:700;color:#1E499B;font-variant-numeric:tabular-nums}' +
    '.l3-c input[type=range]{-webkit-appearance:none;appearance:none;display:block;width:100%;height:26px;margin:0;background:none;cursor:pointer}.l3-c input::-webkit-slider-runnable-track{height:6px;border-radius:6px;background:linear-gradient(90deg,#1E499B var(--v,50%),#D3DFF0 var(--v,50%))}.l3-c input::-webkit-slider-thumb{-webkit-appearance:none;width:24px;height:24px;margin-top:-9px;border-radius:50%;background:#fff;border:6px solid #1E499B;box-shadow:0 2px 8px rgba(20,37,84,.3)}.l3-c input::-moz-range-track{height:6px;border-radius:6px;background:#D3DFF0}.l3-c input::-moz-range-progress{height:6px;border-radius:6px;background:#1E499B}.l3-c input::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:#fff;border:6px solid #1E499B}.l3-c input:focus-visible{outline:3px solid #FFC93C;outline-offset:2px;border-radius:8px}' +
    '.l3-seg{display:flex;flex-wrap:wrap;gap:3px;background:#E6EEF9;border-radius:12px;padding:3px}.l3-seg button{flex:1 1 auto;min-height:38px;border:0;border-radius:9px;background:none;padding:7px 12px;font:600 14px var(--sans,Roboto,sans-serif);color:#1E499B;cursor:pointer}.l3-seg button[aria-pressed=true]{background:#142554;color:#fff}' +
    '.l3-act{min-height:44px;border:0;border-radius:12px;background:#FFC93C;color:#142554;padding:10px 18px;font:700 15px var(--sans,Roboto,sans-serif);cursor:pointer}.l3-act:hover{background:#F2B91E}' +
    '.l3-dire{margin:18px 0 0;padding:0;font:400 16px/1.6 var(--sans,Roboto,sans-serif);color:#2B3552;min-height:3.2em}' +
    '.l3-ess{display:flex;flex-wrap:wrap;gap:4px 18px;align-items:baseline;margin:14px 0 0;font:500 14px var(--sans,Roboto,sans-serif);color:#5A6684}.l3-ess button{border:0;background:none;padding:6px 0;font:600 15px var(--sans,Roboto,sans-serif);color:#1E499B;text-decoration:underline;text-decoration-color:#B9CBE8;text-underline-offset:4px;cursor:pointer}.l3-ess button:hover{text-decoration-color:currentColor}' +
    '.l3-hote:fullscreen,.l3-hote.plein{background:#F3F8FE;overflow:auto;padding:0 18px 18px}.l3-hote.plein{position:fixed;inset:0;z-index:1000}.l3-hote:fullscreen .l3,.l3-hote.plein .l3{height:72vh;margin:0 -18px;border-radius:0}' +
    '@media(max-width:640px){.l3{height:min(96vw,62vh);min-height:320px}.l3-e{font-size:12px;padding:3px 7px}.l3-aide{font-size:12px}.l3-lit{grid-template-columns:repeat(2,1fr)}.l3-lit b{font-size:19px}}';
  function habiller() { if (D.getElementById('l3-css')) return; var s = el('style'); s.id = 'l3-css'; s.textContent = CSS; D.head.appendChild(s); }

  var IC = { pause: '<path d="M8 5v14M16 5v14"/>', lire: '<path d="M7 4.5v15l12-7.5z"/>', raz: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/>', plus: '<path d="M12 6v12M6 12h12"/>', moins: '<path d="M6 12h12"/>', plein: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>' };
  function ic(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; }

  /* ── La trousse donnée à chaque scène ─────────────────────────────────────── */
  function trousse(scene, calque) {
    var K = { T: T, C: COUL, scene: scene, nb: nb, borne: borne, etiquettes: [], ecrans: [], calme: CALME };
    var V = function (a) { return a && a.isVector3 ? a : new T.Vector3(a[0], a[1], a[2]); }; K.v = V;
    var std = function (o) { return new T.MeshStandardMaterial(o); }, phy = function (o) { return new T.MeshPhysicalMaterial(o); };
    K.mat = {
      acier: function (c) { return std({ color: c || 0xE4EAF2, metalness: .62, roughness: .24 }); },
      brosse: function (c) { return std({ color: c || 0xCBD4E0, metalness: .45, roughness: .42 }); },
      laiton: function () { return std({ color: 0xF0BC48, metalness: .62, roughness: .24 }); },
      cuivre: function () { return std({ color: 0xDD8148, metalness: .62, roughness: .26 }); },
      laque: function (c, r) { return phy({ color: c, roughness: r == null ? .38 : r, clearcoat: .7, clearcoatRoughness: .2 }); },
      mat: function (c, r) { return std({ color: c, roughness: r == null ? .75 : r }); },
      gomme: function (c) { return std({ color: c || 0x22283A, roughness: .85 }); },
      verre: function (c, o) { return phy({ color: c || 0xDCEBFA, roughness: .04, metalness: 0, transparent: true, opacity: o || .22, side: T.DoubleSide, depthWrite: false, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 1.9, specularIntensity: 1 }); },
      liquide: function (c, o) { return phy({ color: c, roughness: .1, transparent: true, opacity: o || .78, clearcoat: 1, clearcoatRoughness: .05, side: T.DoubleSide, depthWrite: false }); },
      chair: function (c, o) { return phy({ color: c, roughness: .42, clearcoat: .55, clearcoatRoughness: .35, sheen: .5, sheenRoughness: .5, sheenColor: new T.Color(0xffffff), transparent: o != null, opacity: o == null ? 1 : o, depthWrite: o == null }); },
      lumiere: function (c, i) { return std({ color: c, emissive: c, emissiveIntensity: i == null ? 1.4 : i, roughness: .5 }); },
      bois: function (c) { return std({ color: c || 0xffffff, map: K.bois(), roughness: .58 }); }
    };
    K.bois = function () {
      if (K._bois) return K._bois;
      return (K._bois = K.tex(512, 256, function (x, w, h) {
        x.fillStyle = '#D9B58A'; x.fillRect(0, 0, w, h);
        for (var i = 0; i < 90; i++) { var y = i / 90 * h + Math.sin(i * 7.3) * 3; x.strokeStyle = 'rgba(' + (120 + i % 5 * 9) + ',78,40,' + (.06 + (i * 37 % 10) / 70) + ')'; x.lineWidth = 1 + (i * 13 % 4) * .6; x.beginPath(); for (var u = 0; u <= w; u += 16) x.lineTo(u, y + Math.sin(u / 90 + i * .4) * 5 + Math.sin(u / 37 + i) * 1.4); x.stroke(); }
      }));
    };
    K.tex = function (w, h, f) { var c = D.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t; };
    K.poser = function (geo, mat, x, y, z, parent) { var m = new T.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); var clair = mat.transparent; m.castShadow = !clair; m.receiveShadow = !clair; (parent || scene).add(m); return m; };
    K.groupe = function (x, y, z, parent) { var g = new T.Group(); g.position.set(x || 0, y || 0, z || 0); (parent || scene).add(g); return g; };
    K.boite = function (w, h, d, mat, x, y, z, r, par) { return K.poser(new T.RoundedBoxGeometry(w, h, d, 4, Math.min(r == null ? .06 : r, w / 2.01, h / 2.01, d / 2.01)), mat, x, y, z, par); };
    K.cyl = function (a, b, h, mat, x, y, z, par, seg) { return K.poser(new T.CylinderGeometry(a, b, h, seg || 48), mat, x, y, z, par); };
    K.sph = function (r, mat, x, y, z, par, s) { return K.poser(new T.SphereGeometry(r, s || 40, (s || 40) * .7 | 0), mat, x, y, z, par); };
    K.tore = function (R, r, mat, x, y, z, par, arc) { return K.poser(new T.TorusGeometry(R, r, 18, 72, arc || Math.PI * 2), mat, x, y, z, par); };
    K.tour = function (pts, mat, x, y, z, par, seg) { return K.poser(new T.LatheGeometry(pts.map(function (q) { return new T.Vector2(q[0], q[1]); }), seg || 64), mat, x, y, z, par); };
    K.courbe = function (pts, ferme, tens) { return new T.CatmullRomCurve3(pts.map(V), !!ferme, tens == null ? 'centripetal' : 'catmullrom', tens == null ? .5 : tens); };
    K.tube = function (pts, r, mat, par, o) { o = o || {}; var c = pts.getPointAt ? pts : K.courbe(pts, o.ferme, o.tens); return K.poser(new T.TubeGeometry(c, o.n || Math.max(24, (pts.length || 8) * 12), r, o.s || 14, !!o.ferme), mat, 0, 0, 0, par); };
    /* fil coudé : coins arrondis entre des points en ligne brisée */
    K.fil = function (pts, r, mat, par) {
      var c = [], P = pts.map(V), k = .16;
      P.forEach(function (p, i) { if (!i || i === P.length - 1) { c.push(p); return; } var a = P[i - 1].clone().sub(p), b = P[i + 1].clone().sub(p); c.push(p.clone().add(a.setLength(Math.min(k, a.length() / 2))), p.clone().add(a.clone().add(b.clone().setLength(a.length())).multiplyScalar(.25)), p.clone().add(b.setLength(Math.min(k, b.length() / 2)))); });
      return K.tube(new T.CatmullRomCurve3(c, false, 'catmullrom', .15), r, mat, par, { n: c.length * 10, s: 10 });
    };
    /* flèche de force : .viser(origine, direction, longueur) */
    K.fleche = function (c, e, par) {
      var g = K.groupe(0, 0, 0, par), m = K.mat.laque(c, .3); e = e || .055;
      var f = K.cyl(e, e, 1, m, 0, .5, 0, g, 20), p = K.poser(new T.ConeGeometry(e * 2.7, e * 6, 28), m, 0, 1, 0, g), hy = new T.Vector3(0, 1, 0);
      g.viser = function (o, d, L) { g.visible = L > .03; if (!g.visible) return; var t = Math.min(e * 6, L * .5); g.position.copy(V(o)); g.quaternion.setFromUnitVectors(hy, V(d).clone().normalize()); f.scale.y = Math.max(.001, L - t); f.position.y = (L - t) / 2; p.scale.setScalar(t / (e * 6)); p.position.y = L - t / 2; };
      return g;
    };
    /* étiquette HTML accrochée à un point ou à un objet */
    K.etiq = function (txt, ou, o) {
      o = o || {}; var d = el('div', 'l3-e' + (o.or ? ' or' : '') + (o.nu ? ' nu' : '')); d.setAttribute('data-vh-ignore', ''); d.innerHTML = txt; calque.appendChild(d);
      var e = { d: d, ou: ou && ou.isObject3D ? ou : V(ou), dec: V(o.dec || [0, 0, 0]), voir: true, haut: o.nu ? 0 : 14, _t: txt, _p: new T.Vector3(), txt: function (s) { if (s !== e._t) { e._t = s; d.innerHTML = s; e.l = 0; } return e; }, vis: function (b) { e.voir = !!b; return e; }, a: function (q) { e.ou = q.isObject3D ? q : V(q); return e; } };
      K.etiquettes.push(e); return e;
    };
    /* écran d'instrument : dessin 2D net sur une dalle, redessiné à la demande */
    K.ecran = function (w, h, dessin, x, y, z, par, px) {
      var g = K.groupe(x, y, z, par), c = D.createElement('canvas'); c.width = px || 640; c.height = Math.round(c.width * h / w); var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4;
      K.boite(w + .16, h + .16, .12, K.mat.laque(0x1B2744, .35), 0, 0, 0, .07, g);
      var f = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: t, toneMapped: false })); f.position.z = .062; g.add(f);
      g.dessiner = function () { var q = c.getContext('2d'); q.clearRect(0, 0, c.width, c.height); q.fillStyle = '#0F1C3D'; q.fillRect(0, 0, c.width, c.height); q.font = '600 26px Roboto,"Segoe UI",sans-serif'; q.textAlign = 'left'; q.setLineDash([]); dessin.apply(null, [q, c.width, c.height].concat([].slice.call(arguments))); t.needsUpdate = true; };
      return g;
    };
    /* halo lumineux (ampoule, impact, flamme) */
    K.halo = function (c, taille, par) {
      if (!K._halo) K._halo = K.tex(128, 128, function (x) { var g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); });
      var s = new T.Sprite(new T.SpriteMaterial({ map: K._halo, color: c, transparent: true, depthWrite: false })); s.scale.setScalar(taille); (par || scene).add(s); return s;
    };
    /* nuée de n petits objets identiques : .mettre(i, x, y, z, taille[, couleur]) puis .fini() */
    K.nuee = function (geo, mat, n, par) {
      var m = new T.InstancedMesh(geo, mat, n), o = new T.Object3D(), c = new T.Color(); m.castShadow = !mat.transparent; m.frustumCulled = false; (par || scene).add(m);
      m.mettre = function (i, x, y, z, s, col, rx, ry, rz) { o.position.set(x, y, z); if (s && s.length) o.scale.set(s[0], s[1], s[2]); else o.scale.setScalar(s == null ? 1 : s || 1e-5); o.rotation.set(rx || 0, ry || 0, rz || 0); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (col != null) m.setColorAt(i, c.set(col)); };
      m.fini = function () { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; };
      for (var i = 0; i < n; i++) m.mettre(i, 0, -50, 0, 0); m.fini(); return m;
    };
    /* flamme de brûleur */
    K.flamme = function (x, y, z, h, par, c1, c2) {
      var g = K.groupe(x, y, z, par), f = [[1, c1 || 0x3F7FF0, .4], [.62, c2 || 0x8FD0FF, .75]].map(function (q) { var m = new T.Mesh(new T.LatheGeometry([[.001, 0], [.16, .06], [.2, .22], [.13, .55], [.05, .85], [.001, 1]].map(function (a) { return new T.Vector2(a[0] * q[0], a[1] * h * q[0]); }), 28), new T.MeshBasicMaterial({ color: q[1], transparent: true, opacity: q[2], depthWrite: false })); g.add(m); return m; });
      g.vivre = function (t) { f.forEach(function (m, i) { m.scale.set(1 + .06 * Math.sin(t * 17 + i), 1 + .08 * Math.sin(t * 13 + i * 2) + .04 * Math.sin(t * 29), 1 + .06 * Math.cos(t * 19)); }); }; return g;
    };
    K.socle = function (R) {
      R = R || 4.5; var g = K.groupe(0, 0, 0);
      K.tour([[.001, -.34], [R * .97, -.34], [R, -.3], [R, -.07], [R - .02, -.025], [R - .07, 0], [.001, 0]], K.mat.laque(0xF4F7FB, .42), 0, 0, 0, g, 128).castShadow = false;
      K.tore(R + .005, .028, K.mat.laiton(), 0, -.18, 0, g).rotation.x = Math.PI / 2;
      var t = K.tex(1024, 1024, function (x, w) {
        var c = w / 2; x.translate(c, c); x.strokeStyle = '#1E499B'; x.globalAlpha = .4; x.lineWidth = 2; [.955, .86].forEach(function (k) { x.beginPath(); x.arc(0, 0, c * k, 0, 7); x.stroke(); });
        for (var i = 0; i < 120; i++) { var a = i * Math.PI / 60, l = i % 10 ? .018 : .045; x.globalAlpha = i % 10 ? .3 : .6; x.lineWidth = i % 10 ? 2 : 3.5; x.beginPath(); x.moveTo(Math.cos(a) * c * .945, Math.sin(a) * c * .945); x.lineTo(Math.cos(a) * c * (.945 - l), Math.sin(a) * c * (.945 - l)); x.stroke(); }
      });
      var d = new T.Mesh(new T.CircleGeometry(R - .08, 96), new T.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false })); d.rotation.x = -Math.PI / 2; d.position.y = .004; g.add(d);
      var o = K.halo(0x3E5C93, 1); g.remove(o); scene.remove(o);
      var ombre = new T.Mesh(new T.PlaneGeometry(R * 2.9, R * 2.9), new T.MeshBasicMaterial({ map: K._halo, color: 0x5478B0, transparent: true, opacity: .5, depthWrite: false })); ombre.rotation.x = -Math.PI / 2; ombre.position.y = -.36; g.add(ombre);
      return g;
    };
    /* statif de laboratoire : pied, tige, pince à la hauteur h */
    K.statif = function (x, z, H, par) { var g = K.groupe(x, 0, z, par); K.boite(1.5, .12, 1, K.mat.laque(0x24345C, .4), 0, .06, 0, .05, g); K.cyl(.05, .05, H, K.mat.acier(), 0, H / 2, -.3, g, 24); g.pince = function (h, L, sens) { var s = sens || 1; K.boite(.2, .2, .2, K.mat.laque(COUL.bleu), 0, h, -.3, .04, g); var b = K.cyl(.032, .032, L, K.mat.acier(), s * L / 2, h, -.3, g, 16); b.rotation.z = Math.PI / 2; }; return g; };
    /* interpolation douce */
    K.doux = function (x) { x = borne(x, 0, 1); return x * x * (3 - 2 * x); };
    K.mel = function (a, b, x) { return a + (b - a) * x; };
    /* hasard reproductible : une scène a toujours la même allure */
    K.alea = function (g) { var s = g || 7; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
    /* volume organique : anneaux [x, y, z, demi-largeur, demi-épaisseur] lissés le long d'un axe ;
       ref = direction de l'épaisseur. Membres, os, muscles, doigts. */
    K.loft = function (R, mat, par, o) {
      o = o || {}; var n = o.n || 6, seg = o.s || 36, ref = V(o.ref || [0, 0, 1]), P = [], i, j, k; function cr(a, b, c, d, t) { return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); }
      for (i = 0; i < R.length - 1; i++) for (j = 0; j < n + (i === R.length - 2 ? 1 : 0); j++) { var a = R[Math.max(0, i - 1)], b = R[i], c = R[i + 1], d = R[Math.min(R.length - 1, i + 2)], q = []; for (k = 0; k < 5; k++) q.push(cr(a[k], b[k], c[k], d[k], j / n)); q[3] = Math.max(.002, q[3]); q[4] = Math.max(.002, q[4]); P.push(q); }
      var pos = [], uv = [], ix = [], N = P.length, t = new T.Vector3(), u = new T.Vector3(), v = new T.Vector3();
      for (i = 0; i < N; i++) { var A = P[Math.max(0, i - 1)], B = P[Math.min(N - 1, i + 1)], C = P[i]; t.set(B[0] - A[0], B[1] - A[1], B[2] - A[2]).normalize(); u.copy(ref).addScaledVector(t, -ref.dot(t)).normalize(); v.crossVectors(t, u); for (j = 0; j <= seg; j++) { var f = j / seg * Math.PI * 2, x = Math.cos(f) * C[3], z = Math.sin(f) * C[4]; pos.push(C[0] + v.x * x + u.x * z, C[1] + v.y * x + u.y * z, C[2] + v.z * x + u.z * z); uv.push(j / seg, i / (N - 1)); if (i < N - 1 && j < seg) { k = i * (seg + 1) + j; ix.push(k, k + seg + 1, k + 1, k + 1, k + seg + 1, k + seg + 2); } } }
      [0, N - 1].forEach(function (e) { var c = pos.length / 3; pos.push(P[e][0], P[e][1], P[e][2]); uv.push(.5, e ? 1 : 0); for (j = 0; j < seg; j++) { k = e * (seg + 1) + j; if (e) ix.push(c, k + 1, k); else ix.push(c, k, k + 1); } });
      var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); var nr = g.attributes.normal; for (i = 0; i < N; i++) { j = i * (seg + 1); k = j + seg; t.set(nr.getX(j) + nr.getX(k), nr.getY(j) + nr.getY(k), nr.getZ(j) + nr.getZ(k)).normalize(); nr.setXYZ(j, t.x, t.y, t.z); nr.setXYZ(k, t.x, t.y, t.z); }
      mat.side = T.DoubleSide; return K.poser(g, mat, 0, 0, 0, par);
    };
    /* fibres d'un muscle : rouge au milieu, tendon nacré aux bouts */
    K.fibres = function () { return K._fib || (K._fib = K.tex(512, 512, function (x, w, h) { var g = x.createLinearGradient(0, 0, 0, h), al = K.alea(91); [[0, '#F3E9D6'], [.1, '#EAD2BD'], [.2, '#C4564A'], [.5, '#A8322E'], [.8, '#C4564A'], [.9, '#EAD2BD'], [1, '#F3E9D6']].forEach(function (s) { g.addColorStop(s[0], s[1]); }); x.fillStyle = g; x.fillRect(0, 0, w, h); for (var i = 0; i < 230; i++) { var u = al() * w, d = (al() - .5) * 26; x.strokeStyle = al() < .55 ? 'rgba(80,10,12,' + (.1 + al() * .2) + ')' : 'rgba(255,205,190,' + (.08 + al() * .2) + ')'; x.lineWidth = 1 + al() * 2.6; x.beginPath(); x.moveTo(u, h * .06); x.quadraticCurveTo(u + d, h / 2, u, h * .94); x.stroke(); } })); };
    K.muscle = function () { return phy({ map: K.fibres(), roughness: .4, clearcoat: .6, clearcoatRoughness: .3 }); };
    K.osseux = function () { return phy({ color: 0xF1E6CC, roughness: .52, clearcoat: .25, clearcoatRoughness: .5 }); };
    /* lot de petites pièces identiques de matière, dessinées en une fois : [l, h, p, x, y, z] */
    K.lot = function (mat, L, par) { var m = K.nuee(new T.BoxGeometry(1, 1, 1), mat, L.length, par); L.forEach(function (q, i) { m.mettre(i, q[3], q[4], q[5], [q[0], q[1], q[2]]); }); m.fini(); return m; };
    /* tête de vis fendue, tournée vers la caméra */
    K.vis = function (x, y, z, r, par) { r = r || .05; var g = K.groupe(x, y, z, par); K.cyl(r, r * 1.1, r * .7, K.mat.acier(), 0, 0, 0, g, 20).rotation.x = Math.PI / 2; K.boite(r * 1.5, r * .24, .01, K.mat.gomme(), 0, 0, r * .36, .002, g).rotation.z = x * 7 + y * 3; return g; };
    /* gazon, roche : grain peint une seule fois */
    K.grain = function (base, cs, n, w, h) { return K.tex(w || 1024, h || 512, function (x, W, H) { var al = K.alea(17); x.fillStyle = base; x.fillRect(0, 0, W, H); for (var i = 0; i < (n || 5000); i++) { x.fillStyle = cs[i % cs.length]; x.globalAlpha = .1 + al() * .3; x.beginPath(); x.ellipse(al() * W, al() * H, 1 + al() * 7, 1 + al() * 3, al() * 3, 0, 7); x.fill(); } }); };
    /* déformer une géométrie point par point */
    K.modeler = function (geo, f) { var p = geo.attributes.position, v = new T.Vector3(); for (var i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); f(v); p.setXYZ(i, v.x, v.y, v.z); } p.needsUpdate = true; geo.computeVertexNormals(); return geo; };
    return K;
  }

  /* ── Montage d'un labo dans la page ───────────────────────────────────────── */
  function monter(hote, lv, opt) {
    VIRG = lv.cat === 'english' ? '.' : ',';
    opt = opt || {};
    if (!OU[lv.id]) return Promise.reject(new Error('pas de scène 3D'));
    if (!webgl()) return Promise.reject(new Error('WebGL 2 absent'));
    habiller();
    return Promise.all([moteur(), script(OU[lv.id])]).then(function () {
      if (!SCENES[lv.id]) throw new Error('scène inconnue : ' + lv.id);
      return batir(hote, lv, opt);
    });
  }

  function batir(hote, lv, opt) {
    hote.innerHTML = ''; hote.classList.add('l3-hote');
    var en = lv.cat === 'english', MOT = en ? { d: 'Drag to turn the experiment', p: 'Pause', l: 'Play', r: 'Restart', f: 'Full screen', e: 'Try this:', z: 'Zoom in', y: 'Zoom out' } : { d: 'Fais glisser pour tourner autour', p: 'Pause', l: 'Lecture', r: 'Recommencer', f: 'Plein écran', e: 'À essayer :', z: 'Rapprocher', y: 'Éloigner' };
    var cadre = el('div', 'l3'), calque = el('div', 'l3-et'), outils = el('div', 'l3-outils'), aide = el('div', 'l3-aide', MOT.d), lit = el('div', 'l3-lit'), ctl = el('div', 'l3-ctl'), dire = el('p', 'l3-dire'), ess = el('div', 'l3-ess');
    cadre.setAttribute('data-vh-ignore', ''); lit.setAttribute('aria-live', 'off');
    var R = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    var petit = Math.min(screen.width, screen.height) < 700, dens = Math.min(W.devicePixelRatio || 1, petit ? 1.75 : 2);
    R.setPixelRatio(dens); R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1.06; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
    var C = R.domElement; C.tabIndex = 0; C.setAttribute('role', 'img'); C.setAttribute('aria-label', (en ? '3D simulation: ' : 'Simulation en 3D : ') + lv.titre);
    cadre.appendChild(C); cadre.appendChild(calque); cadre.appendChild(aide); cadre.appendChild(outils);
    [cadre, lit, ctl, dire, ess].forEach(function (x) { hote.appendChild(x); });

    var scene = new T.Scene(), pm = new T.PMREMGenerator(R), env = pm.fromScene(new T.RoomEnvironment(), .035); scene.environment = env.texture; scene.environmentIntensity = .62; pm.dispose();
    var cam = new T.PerspectiveCamera(28, 2, .1, 120), cle = new T.DirectionalLight(0xFFF6E8, 2.5), bleu = new T.DirectionalLight(0xBBD8FF, .9);
    cle.position.set(-5, 10, 6.5); cle.castShadow = true; cle.shadow.mapSize.setScalar(petit ? 1024 : 2048); cle.shadow.radius = 5; cle.shadow.bias = -.0004; cle.shadow.normalBias = .03;
    var so = cle.shadow.camera; so.left = so.bottom = -7; so.right = so.top = 7; so.near = 1; so.far = 26; bleu.position.set(7, 4, -5); scene.add(cle, bleu, new T.HemisphereLight(0xffffff, 0xC7D8EE, .45));

    var K = trousse(scene, calque), S = SCENES[lv.id](K, lv), p = Object.assign({}, S.p), t = 0, marche = !CALME, vivant = true, visible = true, raf = 0, avant = 0, r = S.r || 4.9;
    if (S.socle !== false) K.socle(S.socle || 4.5);
    var orb = new T.OrbitControls(cam, C); orb.enablePan = false; orb.enableZoom = false; orb.enableDamping = true; orb.dampingFactor = .08; orb.rotateSpeed = .7; orb.minPolarAngle = .15; orb.maxPolarAngle = S.dessous ? 2.6 : 1.52; orb.target.copy(K.v(S.cible || [0, 1.3, 0])); C.style.touchAction = 'pan-y';
    var zoom = 1, sens = K.v(S.vue || [.35, .42, 1]).clone().normalize();
    function cadrer(garder) {
      var w = cadre.clientWidth, h = cadre.clientHeight; if (!w || !h) return;
      R.setSize(w, h, false); cam.aspect = w / h;
      var v = cam.fov * Math.PI / 360, hz = Math.atan(Math.tan(v) * cam.aspect), d = Math.max((S.rh || r * .74) / Math.sin(v), r / Math.sin(hz)) / zoom;
      var dir = garder ? cam.position.clone().sub(orb.target).normalize() : sens.clone(); cam.position.copy(orb.target).addScaledVector(dir, d); cam.updateProjectionMatrix(); orb.update(); sale = true;
    }
    var sale = true; orb.addEventListener('change', function () { sale = true; }); orb.addEventListener('start', function () { aide.style.opacity = 0; });

    /* outils */
    function outil(n, lib, f) { var b = el('button', '', ic(n)); b.type = 'button'; b.setAttribute('aria-label', lib); b.title = lib; b.onclick = f; outils.appendChild(b); return b; }
    var bp = outil(marche ? 'pause' : 'lire', marche ? MOT.p : MOT.l, function () { inst.basculer(); });
    outil('raz', MOT.r, function () { inst.raz(); }); outil('moins', MOT.y, function () { zoom = borne(zoom / 1.2, .7, 2.2); cadrer(true); }); outil('plus', MOT.z, function () { zoom = borne(zoom * 1.2, .7, 2.2); cadrer(true); });
    outil('plein', MOT.f, function () {
      if (D.fullscreenElement) { D.exitFullscreen(); return; }
      if (hote.classList.contains('plein')) { hote.classList.remove('plein'); return; }
      if (hote.requestFullscreen) hote.requestFullscreen().catch(function () { hote.classList.add('plein'); }); else hote.classList.add('plein');
    });
    C.addEventListener('keydown', function (e) {
      var a = { ArrowLeft: [-.14, 0], ArrowRight: [.14, 0], ArrowUp: [0, -.1], ArrowDown: [0, .1] }[e.key]; if (!a) return; e.preventDefault();
      var q = cam.position.clone().sub(orb.target), ph = borne(Math.acos(q.y / q.length()) + a[1], orb.minPolarAngle, orb.maxPolarAngle), th = Math.atan2(q.x, q.z) + a[0], L = q.length(); cam.position.copy(orb.target).add(new T.Vector3(Math.sin(ph) * Math.sin(th), Math.cos(ph), Math.sin(ph) * Math.cos(th)).multiplyScalar(L)); orb.update(); aide.style.opacity = 0; sale = true;
    });

    /* réglages */
    var maj = [];
    function change(cle, v) { p[cle] = v; if (S.change) S.change(p, cle, inst); rafraichir(true); }
    (S.ctl || []).forEach(function (c) {
      var g, b;
      if (c[0] === 'r') { /* ['r', clé, libellé, min, max, pas, unité | fonction] */
        g = el('label', 'l3-c', '<span>' + c[2] + ' <b></b></span>'); b = el('input'); b.type = 'range'; b.min = c[3]; b.max = c[4]; b.step = c[5]; b.setAttribute('aria-label', c[2]); g.appendChild(b);
        var vu = g.querySelector('b'), dec = String(c[5]).indexOf('.') < 0 ? 0 : String(c[5]).split('.')[1].length;
        b.addEventListener('input', function () { change(c[1], +b.value); });
        maj.push(function () { if (D.activeElement !== b || +b.value !== p[c[1]]) b.value = p[c[1]]; b.style.setProperty('--v', (p[c[1]] - c[3]) / (c[4] - c[3]) * 100 + '%'); var s = typeof c[6] === 'function' ? c[6](p[c[1]], p) : nb(p[c[1]], dec) + (c[6] ? ' ' + c[6] : ''); if (vu.textContent !== s) { vu.textContent = s; b.setAttribute('aria-valuetext', s); } });
      } else if (c[0] === 'c') { /* ['c', clé, libellé, [[valeur, texte], …]] */
        g = el('div', 'l3-c', '<span>' + c[2] + '</span>'); var sg = el('div', 'l3-seg'); sg.setAttribute('role', 'group'); sg.setAttribute('aria-label', c[2]); g.appendChild(sg);
        c[3].forEach(function (o) { var x = el('button', '', o[1]); x.type = 'button'; x.onclick = function () { change(c[1], o[0]); }; sg.appendChild(x); maj.push(function () { x.setAttribute('aria-pressed', p[c[1]] === o[0]); }); });
      } else { g = el('button', 'l3-act', c[1]); g.type = 'button'; g.onclick = function () { c[2](p, inst); if (!marche) inst.basculer(); rafraichir(true); }; if (typeof c[3] === 'function') maj.push(function () { var s = c[3](p); if (g.textContent !== s) g.textContent = s; }); }
      ctl.appendChild(g);
    });
    if (S.essais && S.essais.length) { ess.appendChild(el('span', '', MOT.e)); S.essais.forEach(function (e) { var b = el('button', '', e[0]); b.type = 'button'; b.onclick = function () { Object.assign(p, e[1]); if (S.change) S.change(p, null, inst); if (!marche) inst.basculer(); rafraichir(true); }; ess.appendChild(b); }); }
    var dLit = '', dDire = '', prochain = 0;
    function rafraichir(tout) {
      maj.forEach(function (f) { f(); });
      var h = (S.lire ? S.lire(p, t) : []).map(function (x) { return '<div><span>' + x[0] + '</span><b>' + x[1] + '</b></div>'; }).join(''); if (h !== dLit) { dLit = h; lit.innerHTML = h; }
      var s = S.dire ? S.dire(p, t) : ''; if (s !== dDire) { dDire = s; dire.innerHTML = s; }
      if (tout) sale = true;
    }

    /* étiquettes : projection à l'écran */
    var q = new T.Vector3();
    function placer() {
      var w = cadre.clientWidth, h = cadre.clientHeight;
      K.etiquettes.forEach(function (e) {
        var vu = e.voir && !(e.ou.isObject3D && !affiche(e.ou));
        if (vu) { if (e.ou.isObject3D) e.ou.getWorldPosition(q); else q.copy(e.ou); q.add(e.dec).project(cam); vu = q.z < 1 && Math.abs(q.x) < 1.15 && Math.abs(q.y) < 1.15; }
        if (e._v !== vu) { e._v = vu; e.d.style.visibility = vu ? '' : 'hidden'; } if (!vu) return;
        if (!e.l) { e.l = e.d.offsetWidth; e.h = e.d.offsetHeight; }
        var x = borne((q.x + 1) / 2 * w - e.l / 2, 4, w - e.l - 4), y = borne((1 - q.y) / 2 * h - e.h - e.haut, 4, h - e.h - 4); e.d.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      });
    }
    function affiche(o) { while (o) { if (!o.visible) return false; o = o.parent; } return true; }

    /* boucle : ne dessine que si l'expérience est à l'écran et que quelque chose change */
    var lent = 0, vus = 0;
    function image(ms) {
      raf = 0; if (!vivant || !visible) return; raf = requestAnimationFrame(image);
      var brut = (ms - avant) / 1000 || .016, dt = borne(brut, 0, .05); avant = ms;
      if (marche) { t += dt; S.maj(p, t, dt, inst); sale = true; } else if (sale) S.maj(p, t, 0, inst);
      orb.update(); if (!sale) return; sale = false;
      if (ms > prochain) { prochain = ms + 140; rafraichir(); }
      R.render(scene, cam); placer();
      /* téléphone modeste : on allège la définition, puis les ombres, plutôt que de saccader */
      if (marche && ++vus > 12 && vus < 400) { lent += brut > .045 ? 1 : -.5; if (lent < 0) lent = 0; if (lent > 14) { lent = 0; if (dens > 1) { dens = 1; R.setPixelRatio(1); cadrer(true); } else if (R.shadowMap.enabled) { R.shadowMap.enabled = false; cle.castShadow = false; scene.traverse(function (o) { if (o.material) o.material.needsUpdate = true; }); } } }
    }
    function relancer() { if (!raf && vivant && visible) { avant = performance.now(); sale = true; raf = requestAnimationFrame(image); } }

    var inst = {
      p: p, K: K, scene: scene, cam: cam, R: R,
      basculer: function () { marche = !marche; bp.innerHTML = ic(marche ? 'pause' : 'lire'); bp.setAttribute('aria-label', marche ? MOT.p : MOT.l); bp.title = marche ? MOT.p : MOT.l; relancer(); },
      raz: function () { Object.keys(p).forEach(function (k) { delete p[k]; }); Object.assign(p, S.p); t = 0; zoom = 1; if (S.raz) S.raz(p); if (S.change) S.change(p, null, inst); cadrer(); if (!marche) inst.basculer(); rafraichir(true); },
      temps: function (x) { if (x != null) t = x; return t; },
      /* pour les vignettes et le banc : avancer de n secondes sans attendre */
      avancer: function (n) { for (var i = 0; i < n * 30; i++) { t += 1 / 30; S.maj(p, t, 1 / 30, inst); } rafraichir(true); R.render(scene, cam); placer(); },
      detruire: function () {
        if (!vivant) return; vivant = false; cancelAnimationFrame(raf); if (vueur) vueur.disconnect(); if (taille) taille.disconnect(); D.removeEventListener('visibilitychange', cache); orb.dispose();
        scene.traverse(function (o) { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach(function (m) { if (m.map) m.map.dispose(); m.dispose(); }); }); env.dispose(); R.dispose(); R.forceContextLoss(); hote.innerHTML = ''; hote.classList.remove('l3-hote', 'plein');
      }
    };
    function cache() { visible = !D.hidden; relancer(); } D.addEventListener('visibilitychange', cache);
    C.addEventListener('webglcontextlost', function (e) { e.preventDefault(); if (vivant && opt.perdu) { inst.detruire(); opt.perdu(); } });
    var vueur = W.IntersectionObserver && new IntersectionObserver(function (e) { visible = e[e.length - 1].isIntersecting && !D.hidden; if (!C.isConnected) { inst.detruire(); return; } relancer(); }); if (vueur) vueur.observe(cadre);
    var taille = W.ResizeObserver && new ResizeObserver(function () { cadrer(true); relancer(); });
    if (S.change) S.change(p, null, inst); cadrer(); S.maj(p, 0, 0, inst); rafraichir(true); if (taille) taille.observe(cadre); relancer();
    return inst;
  }

  W.VRT3D = { moteur: moteur, trousse: trousse, a: function (id) { return !!OU[id]; }, possible: webgl, monter: monter, ids: Object.keys(OU), scenes: SCENES };
})(window);
