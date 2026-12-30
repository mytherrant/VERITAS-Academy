#!/usr/bin/env node
/* tools/verrouiller_scenes.cjs — au DÉPLOIEMENT, retire des pages publiques la suite des scènes
 * réservées aux abonnés (26/12/2026) et la range côté serveur (api/_scenes_abonnes.php, servie par
 * api/apprendre.php action « scene » après contrôle de la formule, de la classe et de la séquence).
 * Les pages du dépôt restent entières : les bancs, le catalogue et le validateur les lisent.
 *   node tools/verrouiller_scenes.cjs deploy/scenes deploy/api/_scenes_abonnes.php
 * Idempotent. Échoue si une scène d'abonnés garde sa suite, son quiz ou son bilan. */
'use strict';
const fs = require('fs'), path = require('path');
const { gratuit, table, lireScene } = require('./acces_labos_scenes.cjs');
const { texteBloc, poser } = require('./scenes_statiques.js');
const [dossier, sortie] = process.argv.slice(2);
if (!dossier || !sortie) { console.error('usage : verrouiller_scenes.cjs <dossier des scènes> <fichier PHP>'); process.exit(2); }
const VUES = 4;   // étapes jouées avant l'offre : le lieu, les personnages, le problème

let ancien = {};
if (fs.existsSync(sortie)) { const m = /<<<'JSON'\n([\s\S]*?)\nJSON;/.exec(fs.readFileSync(sortie, 'utf8')); if (m) ancien = JSON.parse(m[1]); }
const out = Object.assign({}, ancien); let n = 0;
Object.keys(table.scene).forEach(id => {
  if (gratuit.scene[id]) { delete out[id]; return; }
  const f = path.join(dossier, id + '.html'); let page = fs.readFileSync(f, 'utf8');
  const S = lireScene(page); if (S.verrou) { if (!out[id]) throw new Error(id + ' : page fermée sans suite au serveur'); return; }
  const texte = (page.match(/<!-- scene-texte -->([\s\S]*?)<!-- \/scene-texte -->/) || [])[1] || '';
  out[id] = Object.assign({}, S, { texte: texte.trim() });
  /* L'extrait s'arrête avant la première question : jamais une demande sans réponse possible. */
  const E = S.etapes, q = E.findIndex(e => /^(question|choix|atelier)$/.test(e.t)), k = Math.max(2, Math.min(VUES, q < 0 ? VUES : q));
  const X = {};
  ['id', 'discipline', 'niveau', 'titre', 'decor', 'ambiance', 'lieu', 'moment', 'objectif', 'programme', 'jauges', 'personnages', 'langue', 'langueRecit', 'langueConsignes', 'avertissement', 'oeuvre', 'auteur'].forEach(c => { if (S[c] !== undefined) X[c] = S[c]; });
  X.etapes = E.slice(0, k);
  X.verrou = { id: id, n: E.length, quiz: (S.quiz || []).length, l: table.scene[id].map(x => [x.c, x.s.filter(Boolean)]) };
  page = page.replace(/<script>\s*window\.SCENE\s*=[\s\S]*?<\/script>/, () => '<script>\nwindow.SCENE = ' + JSON.stringify(X).replace(/</g, '\\u003c') + ';\n</script>');
  const t = texteBloc(X, id + '.html').replace(/<\/article>/, () => '<p><b>La suite de la scène est réservée aux abonnés.</b> <a href="/app.html#tarifs">Voir les packs</a></p></article>');
  page = poser(page, '<!-- scene-texte -->', '<!-- /scene-texte -->', t, '</body>');
  page = page.replace('"isAccessibleForFree":true', '"isAccessibleForFree":false');
  /* Contrôle : aucun passage de la suite ne reste dans la page. */
  const restes = E.slice(k).map(e => e.txt || e.q || e.consigne || '').concat((S.quiz || []).map(q => q.q), ((S.bilan || {}).retenir || [])).filter(x => x && x.length > 25);
  const brut = page.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\\"/g, '"');
  const vus = JSON.stringify(X) + texte.slice(0, 0);
  const fuite = restes.find(x => brut.indexOf(x) >= 0 && vus.indexOf(JSON.stringify(x).slice(1, -1)) < 0);
  if (fuite) throw new Error(id + ' : la suite est encore publique → « ' + fuite.slice(0, 80) + ' »');
  fs.writeFileSync(f, page); n++;
});
const json = JSON.stringify(out); if (/^JSON;/m.test(json)) throw new Error('délimiteur dans le contenu');
fs.writeFileSync(sortie, `<?php
/** Suite des scènes d'abonnés. Généré au déploiement par tools/verrouiller_scenes.cjs.
 *  Lu par api/apprendre.php (action « scene ») ; appelé directement, il ne renvoie rien. */
if (basename((string) ($_SERVER['SCRIPT_FILENAME'] ?? '')) === basename(__FILE__)) { http_response_code(404); exit; }
$VRT_SCENES_JSON = <<<'JSON'
${json}
JSON;
return json_decode($VRT_SCENES_JSON, true);
`);
console.log(n + ' scène(s) fermée(s) ; ' + Object.keys(out).length + ' suites au serveur, ' + Object.keys(gratuit.scene).length + ' scènes gratuites entières');
