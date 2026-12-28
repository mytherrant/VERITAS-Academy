#!/usr/bin/env node
/* tests/banc_recherche_lecon.cjs — « CHERCHER UNE LEÇON » TROUVE-T-IL ? (28/12/2026)
   © 2024-2026 Jacques Miterand TAKOU (Mythe Errant).
   À lancer APRÈS tools/build_apprendre_leger.cjs, qui fabrique l'index. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.resolve(__dirname, '..'), lire = f => fs.readFileSync(path.join(R, f), 'utf8');
let ok = 0, ko = 0; const dire = (b, m, d) => { b ? ok++ : ko++; console.log('  ' + (b ? '✓ ' : '✗ ') + m + (!b && d !== undefined ? '  → ' + JSON.stringify(d).slice(0, 400) : '')); };
const j = JSON.parse(lire('apprendre/leger/recherche.json'));
dire(j.l.length > 2000 && j.l.every(x => x[0] && x[1] && j.c[x[2]] && j.m[x[3]]), j.l.length + ' leçons indexées, chacune avec sa classe et sa matière');
dire(!/"html"|<p>|"quiz"/.test(JSON.stringify(j)), 'des titres seulement : rien du contenu réservé aux abonnés');
const src = lire('assets/recherche-lecon.js'); let classe = '';
const w = { location: { pathname: '/' }, Date, Promise, JSON, RegExp, String, fetch: () => Promise.resolve({ ok: true, json: () => Promise.resolve(j) }) };
w.window = w; w.localStorage = { getItem: () => JSON.stringify(classe) }; w.document = { readyState: 'complete', querySelectorAll: () => [], querySelector: () => null, addEventListener() { } };
vm.createContext(w); vm.runInContext(src.replace('_chercher: chercher', '_charger: charger, _chercher: chercher'), w);
w.VRT_RECHERCHE._charger().then(L => {
  const q = s => w.VRT_RECHERCHE._chercher(L, s), p = s => q(s).slice(0, 5).map(x => x.c + ' · ' + x.m + ' · ' + x.t);
  const cas = (s, f, m) => { const r = q(s); dire(r.length && f(r), '« ' + s + ' » : ' + (m || (r[0] && r[0].t)), p(s)); };
  const pl = w.VRT_RECHERCHE._plat;
  cas('équation 3e', r => r.every(x => x.c === '3e') && /equation/.test(pl(r[0].t)));
  cas('équations 4e', r => /equation/.test(pl(r[0].t)), 'aucune en 4e : on montre les autres classes');
  cas('thales', r => /thales/.test(pl(r[0].t)));
  cas('PROPOSITION relative', r => /relative/.test(pl(r[0].t)));
  cas('theatre', r => /theatr/.test(pl(r[0].t)), '« théâtral » convient, sans accent');
  cas('maths 3eme', r => r.every(x => x.c === '3e' && x.m === 'Mathématiques'), 'la matière et la classe suffisent');
  cas('terminale d svt', r => r.every(x => x.c === 'Tle D'), 'toutes les SVT de Tle D');
  cas('la cellule', r => /cellule/.test(pl(r[0].t)));
  classe = 'Tle D'; cas('photosynthèse', r => true); classe = '';
  dire(q('zzzqqq').length === 0, 'un mot inconnu ne rend rien');
  const noms = q('philosophie').map(x => x.t + x.m + x.c.replace(/ .$/, '')); dire(new Set(noms).size === noms.length, 'une même leçon ne sort qu’une fois par niveau');
  dire(/data-recherche-lecon/.test(lire('vitrine.html')) && /recherche-lecon\.js/.test(lire('vitrine.html')), 'la barre est dans la vitrine');
  dire(/data-recherche-lecon/.test(lire('apprendre/index.html')) && /recherche-lecon\.js/.test(lire('apprendre/commun.js')), 'et dans Apprendre');
  console.log('\n' + ok + ' OK, ' + ko + ' KO'); process.exit(ko ? 1 : 0);
}).catch(e => { console.error(e); process.exit(1); });
