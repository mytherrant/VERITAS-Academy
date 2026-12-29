#!/usr/bin/env node
/* Rétablit auteur, œuvre et type des fiches du corpus (28/12/2026).
   Table : tools/corpus_attributions.json. Une fiche est reconnue au DÉBUT DE SON
   TEXTE et à son ancienne référence, jamais à son seul numéro : la même table
   sert donc au corpus libre (dans le dépôt) et au corpus privé du serveur.
   Relancer ne change plus rien.

   Usage : node tools/preciser_corpus.cjs chemin/corpus.json [--ecrire | --verifier]
   Sans option : affiche seulement. --verifier : échoue s'il reste une correction.
   ⚠️ Corpus privé : travailler sur la copie du SERVEUR (voir corriger_fiches_corpus.cjs). */
'use strict';
const fs = require('fs'), path = require('path');
const [chemin, option] = process.argv.slice(2);
if (!chemin) { console.error('Usage : node tools/preciser_corpus.cjs <corpus.json> [--ecrire|--verifier]'); process.exit(2); }
const table = JSON.parse(fs.readFileSync(path.join(__dirname, 'corpus_attributions.json'), 'utf8'));
const brut = fs.readFileSync(chemin, 'utf8'), items = JSON.parse(brut);
const par = new Map(table.map(t => [t.debut, t]));
/* Types relus un à un (29/12/2026) : poèmes, scènes et récits rangés sous
   « injonctif » ou « explicatif ». Seuls les cas clairs sont dans la table. */
const types = new Map(JSON.parse(fs.readFileSync(path.join(__dirname, 'corpus_types.json'), 'utf8')).map(t => [t.debut, t]));
let n = 0;
for (const it of items) {
  const y = types.get(String(it.text || '').slice(0, 70));
  if (y && it.type === y.avant) { console.log('n°' + it.n + ' : ' + y.avant + '  →  ' + y.apres); it.type = y.apres; n++; }
  const t = par.get(String(it.text || '').slice(0, 70));
  if (!t || it.author !== t.auteurAvant || it.title !== t.titreAvant) continue;
  const auteur = t.auteur || it.author;
  console.log('n°' + it.n + ' : ' + it.author + ', ' + it.title + '  →  ' + auteur + ', ' + t.titre);
  it.author = auteur; it.title = t.titre; it.reference = auteur + ', ' + t.titre; n++;
}
console.log(n + ' correction(s) ' + (option === '--ecrire' ? 'écrite(s).' : 'à faire.'));
if (option === '--ecrire' && n) fs.writeFileSync(chemin, JSON.stringify(items) + (/\n$/.test(brut) ? '\n' : ''));
if (option === '--verifier' && n) process.exit(1);
