#!/usr/bin/env node
/* VÉRITAS — Leçon → séquence (01/12/2026).
 *
 * Les packs « Séquence N » et « Trimestre N » n'ouvrent que les leçons de leur
 * période. Le serveur (api/apprendre.php) doit donc savoir, pour chaque leçon,
 * dans quelle séquence de l'année elle tombe. Ce fichier le calcule depuis les
 * MÊMES sources que les pages :
 *   - apprendre/progressions.js : chaque chapitre porte son trimestre
 *     (« Premier trimestre », …) ; chaque leçon officielle son rang ;
 *   - apprendre/lecons.js + apprendre/apercus-*.js : les leçons rédigées et
 *     leur clé de rattachement (L.cle = début du titre officiel, ou L.rang) ;
 *   - la table MATIERES d'apprendre/commun.js (matière → intitulés MINESEC).
 * Le rattachement est celui de commun.js (fonction rattacher) : à garder égal.
 *
 * Règle : la séquence officielle écrite dans la progression (dates des fiches MINESEC,
 * tools/sequences_minesec.py). Matières sans dates sûres : dans un trimestre T, les leçons officielles de la matière sont
 * coupées en deux moitiés dans l'ordre de la progression : la première moitié
 * est la séquence 2T-1, la seconde la séquence 2T. Un chapitre sans trimestre
 * hérite de celui du chapitre précédent. Une leçon introuvable vaut 0 : le
 * serveur l'ouvre alors à tout pack (on ne ferme pas une leçon qu'on ne sait
 * pas situer).
 *
 * Sortie : api/_lecons_sequences.php (tableau PHP id → séquence).
 * Régénéré par la CI avant le dépôt (lecons.js bouge souvent).
 *   node tools/lecons_sequences.cjs            → écrit le fichier
 *   node tools/lecons_sequences.cjs --verifie  → code 1 si le fichier est périmé
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const RACINE = path.join(__dirname, '..');
const A = (f) => path.join(RACINE, 'apprendre', f);
const SORTIE = path.join(RACINE, 'api', '_lecons_sequences.php');

const ctx = { window: {}, console };
ctx.window.window = ctx.window;
vm.createContext(ctx);
const charger = (f) => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });

charger(A('progressions.js'));
/* 02/12/2026 : le français n'a AUCUN trimestre dans la progression (12 classes) :
   ses leçons valaient 0 (ouvertes à tout pack). L'Atelier aligne chaque chapitre
   de français sur sa séquence (apprendre/atelier.js) : on prend ce découpage. */
charger(A('atelier.js'));
/* lecons.js déclare VRT_L ; les aperçus l'appellent. */
vm.runInContext('var VRT_L, VRT_A;', ctx);
const lecons = fs.readFileSync(A('lecons.js'), 'utf8')
  .replace(/^window\.VRT_LECONS\s*=\s*\{\};/m, 'window.VRT_LECONS = window.VRT_LECONS || {};');
vm.runInContext(lecons.replace(/^function VRT_L\(/m, 'VRT_L = function(').replace(/^function VRT_A\(/m, 'VRT_A = function('), ctx, { filename: 'lecons.js' });
fs.readdirSync(path.join(RACINE, 'apprendre')).filter((f) => /^apercus-.*\.js$/.test(f)).sort()
  .forEach((f) => charger(A(f)));

/* MATIERES de commun.js : [id, nom, icône, teintes, intitulés MINESEC, scènes] */
const commun = fs.readFileSync(A('commun.js'), 'utf8');
const mBloc = commun.match(/var MATIERES = (\[[\s\S]*?\])\.map\(/);
if (!mBloc) { console.error('MATIERES introuvable dans apprendre/commun.js'); process.exit(2); }
const MATIERES = vm.runInNewContext(mBloc[1]);
const MINESEC = {};
MATIERES.forEach((a) => { MINESEC[a[0]] = a[4]; });

const PROG = ctx.window.VRT_PROG || {};
const LE = ctx.window.VRT_LECONS || {};
const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
const TRIM = { 'premier trimestre': 1, 'deuxieme trimestre': 2, 'troisieme trimestre': 3 };

/* Séquence de chaque rang officiel, par classe et intitulé de matière. */
const cacheSeq = {};
function sequencesDe(classe, intitule) {
  const k = classe + '|' + intitule;
  if (cacheSeq[k]) return cacheSeq[k];
  const chaps = ((PROG[classe] || {})[intitule]) || [];
  /* 25/12/2026 : séquence officielle écrite dans la progression par tools/sequences_minesec.py. */
  const dates = {};
  chaps.forEach((ch) => (ch[1] || []).forEach((l) => { if (l[2]) dates[l[0]] = l[2]; }));
  if (Object.keys(dates).length) return (cacheSeq[k] = dates);
  const parT = { 1: [], 2: [], 3: [] };
  let t = 0;
  chaps.forEach((ch) => {
    const lu = TRIM[norm(ch[2] || '')];
    if (lu) t = lu;
    if (!t) return;
    (ch[1] || []).forEach((l) => parT[t].push(l[0]));
  });
  const seq = {};
  [1, 2, 3].forEach((T) => {
    const rangs = parT[T];
    const moitie = Math.ceil(rangs.length / 2);
    rangs.forEach((r, i) => { seq[r] = i < moitie ? 2 * T - 1 : 2 * T; });
  });
  /* Règle à garder ÉGALE à sequencesDe() d'apprendre/calendrier.js (« Ma semaine »). */
  const at = (ctx.window.VRT_ATELIER || {})[classe];
  if (!Object.keys(seq).length && intitule === 'Français' && at && Array.isArray(at.seq)) {
    chaps.forEach((ch, i) => { const s = at.seq[i]; if (s) (ch[1] || []).forEach((l) => { seq[l[0]] = s; }); });
  }
  return (cacheSeq[k] = seq);
}

const table = {};
let situees = 0, inconnues = 0;
Object.keys(LE).sort().forEach((id) => {
  const L = LE[id];
  let s = 0;
  const intitules = MINESEC[L.m] || [];
  if (L && (L.cle || L.rang)) {
    const p = PROG[L.c] || {};
    for (const intitule of intitules) {
      for (const ch of (p[intitule] || [])) {
        for (const l of ch[1] || []) {
          if (L.rang ? l[0] === L.rang : norm(l[1]).indexOf(norm(L.cle)) >= 0) {
            s = sequencesDe(L.c, intitule)[l[0]] || 0;
            break;
          }
        }
        if (s) break;
      }
      if (s) break;
    }
  }
  if (!/^[a-z0-9][a-z0-9-]{2,80}$/.test(id)) return;
  table[id] = s;
  if (s) situees++; else inconnues++;
});

let php = "<?php\n// FICHIER GÉNÉRÉ par tools/lecons_sequences.cjs — ne pas éditer à la main.\n"
  + "// Leçon d'Apprendre → séquence de l'année (1 à 6 ; 0 = non située, ouverte à tout pack).\n"
  + "return [\n";
Object.keys(table).forEach((id) => { php += "    '" + id + "' => " + table[id] + ",\n"; });
php += "];\n";

if (process.argv.includes('--verifie')) {
  const actuel = fs.existsSync(SORTIE) ? fs.readFileSync(SORTIE, 'utf8').replace(/\r\n/g, '\n') : '';
  if (actuel !== php) { console.error('api/_lecons_sequences.php est périmé : relancez node tools/lecons_sequences.cjs'); process.exit(1); }
  console.log('✓ api/_lecons_sequences.php à jour (' + situees + ' leçons situées, ' + inconnues + ' non situées)');
  process.exit(0);
}
fs.writeFileSync(SORTIE, php);
console.log('✓ api/_lecons_sequences.php : ' + situees + ' leçons situées, ' + inconnues + ' non situées');
const parS = {};
Object.values(table).forEach((s) => { parS[s] = (parS[s] || 0) + 1; });
console.log('  répartition par séquence :', JSON.stringify(parS));
