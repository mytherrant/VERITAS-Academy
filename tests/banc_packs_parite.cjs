#!/usr/bin/env node
/* tests/banc_packs_parite.cjs — les packs par période : même catalogue des deux côtés,
   même prix effectif (promotions, soldes, plancher à 50 %).
     node tests/banc_packs_parite.cjs
   Client : _packsDefaut() et _planPrix() extraits d'app.js. Serveur : vrt_plans_packs()
   et vrt_plan_prix_effectif() appelés par php. */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const R = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(R, 'app.js'), 'utf8');
let ok = 0, ko = 0;
const t = (titre, c, d) => { if (c) { ok++; console.log('  ✓ ' + titre); } else { ko++; console.log('  ✗ ' + titre + (d ? '\n      ' + d : '')); } };
function extraire(debut) {
  const i = app.indexOf(debut); if (i < 0) return '';
  let n = 0, j = app.indexOf('{', i);
  for (let k = j; k < app.length; k++) { if (app[k] === '{') n++; else if (app[k] === '}' && --n === 0) return app.slice(i, k + 1); }
  return '';
}
const src = extraire('function _packsDefaut(){') + '\n' + extraire('function _planPrix(plan){');
t('_packsDefaut et _planPrix lisibles dans app.js', src.length > 200);
const php = (code) => execFileSync('php', ['-r', 'chdir(' + JSON.stringify(R) + '); ' + code], { encoding: 'utf8' });
const serveur = JSON.parse(php('require "api/_auth_lib.php"; echo json_encode(array_values(vrt_plans_packs()), JSON_UNESCAPED_UNICODE);'));
const auj = new Date(Date.now() + 3600000).toISOString().slice(0, 10);
const cas = [
  { tarifs: null, plan: {} },
  { tarifs: null, plan: { promoPrix: 1200 } },
  { tarifs: null, plan: { promoPct: 20, promoFin: '2099-01-01' } },
  { tarifs: null, plan: { promoPrix: 10 } },
  { tarifs: null, plan: { promoPrix: 1000, promoFin: '2000-01-01' } },
  { tarifs: { soldesPacks: { actif: true, pct: 30, debut: auj, fin: '2099-12-31', libelle: 'Soldes' } }, plan: {} },
  { tarifs: { soldesPacks: { actif: true, pct: 30 } }, plan: { promoPrix: 1400 } }
];
const client = new Function('DB', src + '\nreturn { defs: _packsDefaut(), prix: function(p){ return _planPrix(p); } };');
const js = client({}).defs;
t('10 packs de chaque côté', js.length === 10 && serveur.length === 10, 'js=' + js.length + ' serveur=' + serveur.length);
const cle = (p) => [p.id, p.prix, p.duree, p.packType, p.packN, JSON.stringify(p.sequences), JSON.stringify(p.planTags), p.nom].join('|');
t('mêmes identifiants, prix, durées, séquences, étiquettes et noms', js.map(cle).join('\n') === serveur.map(cle).join('\n'),
  js.map(cle).filter((x, i) => x !== cle(serveur[i] || {})).join(' ; '));
cas.forEach((c, i) => {
  ['pack_seq2', 'pack_examen'].forEach((id) => {
    const base = Object.assign({}, js.find((p) => p.id === id), c.plan);
    const pj = client({ tarifs: c.tarifs || {} }).prix(base).prix;
    const ps = +php('require "api/_auth_lib.php"; echo vrt_plan_prix_effectif(json_decode(' + JSON.stringify(JSON.stringify(base)) + ', true), json_decode(' + JSON.stringify(JSON.stringify({ tarifs: c.tarifs || [] })) + ', true))["prix"];');
    t('cas ' + (i + 1) + ' ' + id + ' : même prix effectif (' + pj + ')', pj === ps, 'client=' + pj + ' serveur=' + ps);
  });
});
console.log('\n' + ok + ' réussis, ' + ko + ' échoué(s)');
process.exit(ko ? 1 : 0);
