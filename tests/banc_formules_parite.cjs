#!/usr/bin/env node
/* tests/banc_formules_parite.cjs — les formules (élève, famille, enseignant) :
   même catalogue des deux côtés.
     node tests/banc_formules_parite.cjs
   Client : _formulesDefaut() extrait d'app.js. Serveur : vrt_plans_formules()
   appelé par php. Un prix, un nom, un avantage ou un retrait de la vente changé
   d'un seul côté rougit ici : la carte annoncerait un prix que le serveur
   refuserait (ou l'inverse). Ajouté le 08/12/2026 avec les formules enseignant
   par matière ; le commentaire d'app.js le citait déjà sans qu'il existe. */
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
const src = extraire('function _formulesDefaut(){');
t('_formulesDefaut lisible dans app.js', src.length > 200);
const client = new Function(src + '\nreturn _formulesDefaut();')();
const serveur = JSON.parse(execFileSync('php', ['-r', 'chdir(' + JSON.stringify(R) + '); define("VRT_CLASSES_DIR", sys_get_temp_dir()); require "api/_auth_lib.php"; echo json_encode(vrt_plans_formules(), JSON_UNESCAPED_UNICODE);'], { encoding: 'utf8' }));

const ids = [...new Set([...client.map(p => p.id), ...Object.keys(serveur)])];
const absents = ids.filter(id => !client.find(p => p.id === id) || !serveur[id]);
t(`les mêmes ${ids.length} formules des deux côtés`, !absents.length, absents.join(', '));
const ecarts = [];
for (const id of ids) {
  const c = client.find(p => p.id === id), s = serveur[id];
  if (!c || !s) continue;
  for (const k of ['nom', 'prix', 'ancien', 'cible', 'public', 'duree', 'populaire', 'avantages', 'planTags', 'grille', 'enfantsMax']) {
    if (JSON.stringify(c[k]) !== JSON.stringify(s[k])) ecarts.push(`${id}.${k} : ${JSON.stringify(c[k])} ≠ ${JSON.stringify(s[k])}`);
  }
  if ((c.enVente === false) !== (s.enVente === false)) ecarts.push(`${id}.enVente : ${c.enVente} ≠ ${s.enVente}`);
}
t('prix, noms, avantages et retraits de la vente identiques', !ecarts.length, ecarts.join('\n      '));

// Formules enseignant par matière (décision de Jacques, 08/12/2026).
const prix = id => (serveur[id] || {}).prix;
t('Prof 1 matière : 15 000 F l’année', prix('abo_profmat1_a') === 15000);
t('Prof 2 matières : 20 000 F l’année', prix('abo_profmat2_a') === 20000);
t('Prof toutes matières : 50 000 F l’année', prix('abo_proftout_a') === 50000);
t('Prof 3 / 6 classes : hors vente des deux côtés', ['abo_prof3_m', 'abo_prof3_a', 'abo_prof6_m', 'abo_prof6_a']
  .every(id => serveur[id] && serveur[id].enVente === false && client.find(p => p.id === id).enVente === false));

console.log(`\n${ok} réussis, ${ko} échoué(s)`);
process.exit(ko ? 1 : 0);
