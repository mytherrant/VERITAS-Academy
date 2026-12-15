#!/usr/bin/env node
/* VÉRITAS — Interro express (16/12/2026) : les leçons interrogeables.
 *
 * L'enseignant choisit une leçon d'Apprendre ; le serveur (api/evaluer.php) tire
 * les questions de SON quiz. Il lui faut donc, côté serveur :
 *   - api/_interro_lecons.php : leçon → titre, classe, matière, séquence,
 *     nombre de questions, offerte ou non ;
 *   - api/_interro_quiz.php : le quiz des leçons OFFERTES (il est déjà public
 *     dans apprendre/lecons.js). Celui d'une leçon payante n'est JAMAIS écrit ici
 *     (dépôt public) : le serveur le lit dans uploads/protected/apprendre/<id>.json.
 *
 * Régénéré par la CI avant le dépôt, après tools/lecons_sequences.cjs.
 *   node tools/interro_lecons.cjs            → écrit les deux fichiers
 *   node tools/interro_lecons.cjs --verifie  → code 1 s'ils sont périmés
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const R = path.join(__dirname, '..');
const A = (f) => path.join(R, 'apprendre', f);
const SORTIE = path.join(R, 'api', '_interro_lecons.php');
const SORTIE_Q = path.join(R, 'api', '_interro_quiz.php');

const ctx = { window: {}, console };
ctx.window.window = ctx.window;
vm.createContext(ctx);
vm.runInContext('var VRT_L, VRT_A;', ctx);
vm.runInContext(fs.readFileSync(A('lecons.js'), 'utf8')
  .replace(/^function VRT_L\(/m, 'VRT_L = function(').replace(/^function VRT_A\(/m, 'VRT_A = function('), ctx, { filename: 'lecons.js' });
fs.readdirSync(path.join(R, 'apprendre')).filter((f) => /^apercus-.*\.js$/.test(f)).sort()
  .forEach((f) => vm.runInContext(fs.readFileSync(A(f), 'utf8'), ctx, { filename: f }));

const mBloc = fs.readFileSync(A('commun.js'), 'utf8').match(/var MATIERES = (\[[\s\S]*?\])\.map\(/);
if (!mBloc) { console.error('MATIERES introuvable dans apprendre/commun.js'); process.exit(2); }
const NOMS = {};
vm.runInNewContext(mBloc[1]).forEach((a) => { NOMS[a[0]] = a[1]; });

const seqs = {};
for (const m of fs.readFileSync(path.join(R, 'api', '_lecons_sequences.php'), 'utf8').matchAll(/'([a-z0-9-]+)' => (\d)/g)) seqs[m[1]] = +m[2];

const LE = ctx.window.VRT_LECONS || {};
const texte = (s) => String(s == null ? '' : s).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
const valide = (q) => q && texte(q.q) && Array.isArray(q.r) && q.r.length > 1 && Number.isInteger(q.b) && q.b >= 0 && q.b < q.r.length;

const fiches = {}, quiz = {};
let offertes = 0;
/* Même ordre que dans Apprendre : le rang officiel, puis l'ordre d'écriture. */
const ids = Object.keys(LE);
const rang = {}; ids.forEach((id, i) => { const L = LE[id]; rang[id] = [+(L.rang || L.n || L.ordre || 9999) || 9999, i]; });
ids.sort((a, b) => rang[a][0] - rang[b][0] || rang[a][1] - rang[b][1]).forEach((id) => {
  if (!/^[a-z0-9][a-z0-9-]{2,80}$/.test(id)) return;
  const L = LE[id], pub = (L.quiz || []).filter(valide), n = pub.length || +L.nq || 0;
  if (n < 4 || !NOMS[L.m] || !L.c) return;   // pas assez de questions pour une interrogation
  fiches[id] = { t: texte(L.titre), c: L.c, m: L.m, s: seqs[id] || 0, n: n };
  if (pub.length) {
    fiches[id].g = 1; offertes++;
    quiz[id] = pub.map((q) => ({ q: q.q, r: q.r, b: q.b, e: q.e || '' }));
  }
});

function enPhp(v) {
  if (Array.isArray(v)) return '[' + v.map(enPhp).join(',') + ']';
  if (v && typeof v === 'object') return '[' + Object.keys(v).map((k) => enPhp(k) + '=>' + enPhp(v[k])).join(',') + ']';
  if (typeof v === 'number') return String(v);
  return "'" + String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
}
const garde = "if (realpath((string) ($_SERVER['SCRIPT_FILENAME'] ?? '')) === __FILE__) { http_response_code(404); exit; }\n";
const php = '<?php\n/* GÉNÉRÉ par tools/interro_lecons.cjs — NE PAS ÉDITER À LA MAIN.\n'
  + '   Leçons d\'Apprendre interrogeables (Interro express, api/evaluer.php).\n'
  + '   t : titre ; c : classe ; m : matière ; s : séquence (0 = non située) ;\n'
  + '   n : nombre de questions du quiz ; g : leçon offerte (quiz public). */\n' + garde
  + "return ['matieres' => " + enPhp(NOMS) + ",\n'lecons' => [\n" + Object.keys(fiches).map((id) => enPhp(id) + '=>' + enPhp(fiches[id]) + ',\n').join('')
  + ']];\n';
const phpQ = '<?php\n/* GÉNÉRÉ par tools/interro_lecons.cjs — NE PAS ÉDITER À LA MAIN.\n'
  + '   Quiz des leçons OFFERTES seulement (déjà publics dans apprendre/lecons.js). */\n' + garde
  + 'return [\n' + Object.keys(quiz).map((id) => enPhp(id) + '=>' + enPhp(quiz[id]) + ',\n').join('') + '];\n';

if (process.argv.includes('--verifie')) {
  const lire = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n') : '');
  const perimes = [[SORTIE, php], [SORTIE_Q, phpQ]].filter(([f, c]) => lire(f) !== c).map(([f]) => path.relative(R, f));
  if (perimes.length) { console.error('✗ périmé : ' + perimes.join(', ') + ' — relancer node tools/interro_lecons.cjs'); process.exit(1); }
  console.log('✓ leçons interrogeables à jour (' + Object.keys(fiches).length + ')');
} else {
  fs.writeFileSync(SORTIE, php);
  fs.writeFileSync(SORTIE_Q, phpQ);
  console.log('✓ ' + Object.keys(fiches).length + ' leçons interrogeables, dont ' + offertes + ' offertes (quiz public)');
}
