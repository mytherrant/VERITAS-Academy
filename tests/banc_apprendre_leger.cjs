/* Chargement léger d'Apprendre (25/12/2026) : les paquets portent-ils EXACTEMENT les leçons de lecons.js et des aperçus ?
   Rejoue leger.js comme le navigateur (document.write synchrone) pour chaque leçon, puis compare avec l'ancien chargement.
   Usage : node tools/build_apprendre_leger.cjs && node tests/banc_apprendre_leger.cjs */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), R = path.join(__dirname, '..', 'apprendre');
let ok = 0, ko = 0; const dire = (b, t, d) => { if (b) ok++; else { ko++; } console.log((b ? '  ✓ ' : '  ✗ ') + t + (b || !d ? '' : ' : ' + d)); };
const cache = {}, script = f => cache[f] || (cache[f] = new vm.Script(fs.readFileSync(path.join(R, f), 'utf8'), { filename: f }));
/* l'ordre des champs est neutralisé : « anim » est rattachée après coup ; les tableaux gardent le leur */
const forme = L => JSON.stringify(L, (k, v) => typeof v === 'function' ? 'ƒ' + v : v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).sort().reduce((o, c) => { o[c] = v[c]; return o; }, {}) : v);
function charger(mode, recherche, sans) {
  const lus = []; const c = { console: { log() { }, warn() { }, error() { } }, URLSearchParams, location: { search: recherche }, localStorage: { getItem: () => null } };
  c.window = c; vm.createContext(c);
  const attr = { 'data-mode': mode, 'data-lecons': 'lecons.js', 'data-charge': 'charge.js' };
  const jouer = f => { f = f.split('?')[0]; if ((sans && sans.test(f)) || !fs.existsSync(path.join(R, f))) return; lus.push(f); script(f).runInContext(c); };
  c.document = { currentScript: { src: 'leger.js?v=1', getAttribute: k => attr[k] || null }, write(t) { file.push(t); } };
  let file = []; const vider = () => { const l = file; file = []; l.forEach(t => { const m = /<script src="([^"]+)"/.exec(t); if (m) jouer(m[1]); else vm.runInContext(t.replace(/<\/?script>/g, ''), c); vider(); }); };
  jouer('leger.js'); vider(); return { R: c.VRT_LECONS, lus, CM: c.VRT_CM };
}
const slug = c => c.toLowerCase().replace(/\s+/g, '-');
function ancien(f) { const c = { console: { log() { }, warn() { }, error() { } } }; c.window = c; vm.createContext(c); script('lecons.js').runInContext(c); if (f && fs.existsSync(path.join(R, f))) script(f).runInContext(c); return c.VRT_LECONS; }
const base = ancien(), classes = ['6e', '5e', '4e', '3e', '2nde A', '2nde C', '1re A', '1re C', '1re D', 'Tle A', 'Tle C', 'Tle D'];
let total = 0; const faux = [], lourds = [];
classes.forEach(c => {
  const V = ancien('apercus-' + slug(c) + '.js'), ids = Object.keys(V).filter(id => V[id].c === c), N = charger('classe', '?c=' + encodeURIComponent(c)).R;
  dire(Object.keys(N).filter(id => N[id].c === c).join() === ids.join(), c + ' : mêmes leçons, même ordre (' + ids.length + ')');
  const ent = ids.filter(id => ['titre', 'm', 'c', 'cle', 'rang', 'ordre', 'duree', 'nq', 'payant', 'verrou'].some(k => N[id][k] !== V[id][k]) || JSON.stringify(N[id].quiz) !== JSON.stringify(V[id].quiz || []));
  dire(!ent.length, c + ' : titres, rangs, durées, verrous et quiz offerts identiques', ent.slice(0, 5).join(' '));
  ids.forEach(id => { total++; const r = charger('lecon', '?id=' + id), o = r.R[id]; const { f, src, ...x } = o || {}; if (forme(x) !== forme(V[id]) || !r.CM) { const a = forme(x), b = forme(V[id]); let i = 0; while (a[i] === b[i] && i < b.length) i++; faux.push(id + (faux.length < 2 ? ' [' + a.slice(i - 30, i + 60) + ' ≠ ' + b.slice(i - 30, i + 60) + ']' : '')); } if (r.lus.includes('lecons.js')) lourds.push(id); });
});
dire(!faux.length, total + ' leçons ouvertes une à une : contenu, planches et animations identiques', faux.length + ' ' + faux.slice(0, 5).join(' '));
dire(!lourds.length, 'aucune ne retombe sur lecons.js', lourds.slice(0, 5).join(' '));
const q = charger('quiz', '?ids=3e-maths-r01,6e-info-ia'); dire(['3e-maths-r01', '6e-info-ia'].every(id => !base[id] && !q.R[id] || forme(q.R[id].quiz) === forme((base[id] || ancien('apercus-3e.js')[id]).quiz)), 'évaluation : quiz de deux classes à la fois');
const rep = charger('lecon', '?id=3e-svt-r32', /^leger\//); dire(rep.lus.includes('lecons.js') && rep.lus.includes('charge.js'), 'dossier leger/ absent : repli sur lecons.js et charge.js');
const rep2 = charger('lecon', '?id=3e-svt-r32', /^leger\/l-/); dire(rep2.lus.includes('lecons.js'), 'paquet manquant : repli aussi');
dire(!charger('lecon', '?id=inconnue').lus.includes('lecons.js') , 'leçon inconnue : pas de chargement lourd inutile');
console.log(ok + ' réussis, ' + ko + ' échoués'); process.exit(ko ? 1 : 0);
