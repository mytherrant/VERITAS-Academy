/* tools/extraire_labos_premium.cjs — sort le protocole et le quiz des labos
   PAYANTS de chunks/labo.js (public) vers api/_labos_premium.php (servi par
   api/apprendre.php?action=labo, après contrôle des droits).
   Idempotent : un labo déjà extrait (verrou:true) n'est pas retouché.
     node tools/extraire_labos_premium.cjs
   La théorie reste publique : elle est déjà sur les pages /decouvrir/labos/. */
'use strict';
const fs = require('fs'), path = require('path');
const racine = path.join(__dirname, '..');
const fChunk = path.join(racine, 'chunks/labo.js'), fPhp = path.join(racine, 'api/_labos_premium.php');
global.window = {};
require(fChunk);
/* 26/12/2026 : la liste des gratuits (2 au plus par matière) vient de tools/acces_labos_scenes.cjs. */
const G = {}; const { GRATUITS } = require('./acces_labos_scenes.cjs'); Object.keys(GRATUITS.labo).forEach(m => GRATUITS.labo[m].forEach(i => { G[i] = 1; }));
window.LABO_DB.forEach(l => { l.etait = !!l.gratuit; l.gratuit = !!G[l.id]; });
const labos = window.LABO_DB.filter(l => !l.gratuit);
let ancien = {};
if (fs.existsSync(fPhp)) {
  const m = /\$VRT_LABOS_JSON = (<<<'JSON'\n)([\s\S]*?)\nJSON;/.exec(fs.readFileSync(fPhp, 'utf8'));
  if (m) ancien = JSON.parse(m[2]);
}
const contenu = Object.assign({}, ancien);
labos.forEach(l => { if (!l.verrou) contenu[l.id] = { experience: l.experience, quiz: l.quiz }; });
const rendus = window.LABO_DB.filter(l => l.gratuit && l.verrou);   // redevenus gratuits : leur contenu revient dans le module public
rendus.forEach(l => { if (!contenu[l.id]) throw new Error('contenu introuvable pour ' + l.id); l.rendu = contenu[l.id]; });
Object.keys(G).forEach(i => { delete contenu[i]; });
const php = `<?php
/**
 * api/_labos_premium.php — protocole et quiz des laboratoires PAYANTS.
 * Généré par tools/extraire_labos_premium.cjs : ne pas éditer à la main.
 * Lu par api/apprendre.php (action « labo ») après contrôle des droits ;
 * appelé directement par HTTP, il ne renvoie rien.
 */
if (basename((string) ($_SERVER['SCRIPT_FILENAME'] ?? '')) === basename(__FILE__)) { http_response_code(404); exit; }
$VRT_LABOS_JSON = <<<'JSON'
${JSON.stringify(contenu)}
JSON;
return json_decode($VRT_LABOS_JSON, true);
`;
fs.writeFileSync(fPhp, php);
// Retrait du chunk public : experience / quiz vidés, compteurs conservés pour les cartes.
let src = fs.readFileSync(fChunk, 'utf8'), n = 0;
labos.forEach(l => {
  if (l.verrou) return;
  const debut = src.indexOf('id:"' + l.id + '"');
  if (debut < 0) throw new Error('labo introuvable dans le chunk : ' + l.id);
  // fin de l'objet : prochain « {id: » ou fin du tableau
  let fin = src.indexOf('{id:"', debut + 5); if (fin < 0) fin = src.lastIndexOf('];');
  let bloc = src.slice(debut, fin);
  const avant = bloc;
  bloc = bloc.replace(/experience:\s*\[[\s\S]*?\],(\s*)quiz:\s*\[[\s\S]*?\](\s*,\s*(?:ressource|pack)\s*:)/,
    (m0, sp, suite) => 'experience:[],' + sp + 'quiz:[], verrou:true, nExp:' + l.experience.length + ', nQuiz:' + l.quiz.length + suite);
  if (bloc === avant) throw new Error('structure inattendue pour ' + l.id);
  src = src.slice(0, debut) + bloc + src.slice(fin); n++;
});
window.LABO_DB.forEach(l => {
  const debut = src.indexOf('id:"' + l.id + '"');
  let fin = src.indexOf('{id:"', debut + 5); if (fin < 0) fin = src.lastIndexOf('];');
  let bloc = src.slice(debut, fin);
  if (l.etait !== l.gratuit) {
    const av = bloc;
    bloc = l.gratuit ? bloc.replace(/gratuit:false(,plan:"[^"]*")?/, 'gratuit:true') : bloc.replace(/gratuit:true/, 'gratuit:false,plan:"Abonnés"');
    if (bloc === av) throw new Error('drapeau gratuit introuvable pour ' + l.id);
  }
  if (l.rendu) {
    const av = bloc;
    bloc = bloc.replace(/experience:\[\],(\s*)quiz:\[\], verrou:true, nExp:\d+, nQuiz:\d+/, (m, sp) => 'experience:' + JSON.stringify(l.rendu.experience) + ',' + sp + 'quiz:' + JSON.stringify(l.rendu.quiz));
    if (bloc === av) throw new Error('verrou introuvable pour ' + l.id);
  }
  src = src.slice(0, debut) + bloc + src.slice(fin);
});
fs.writeFileSync(fChunk, src);
// Vérification : le chunk se recharge et ne contient plus aucun quiz payant.
delete require.cache[require.resolve(fChunk)]; global.window = {}; require(fChunk);
const reste = window.LABO_DB.filter(l => !l.gratuit && (l.quiz.length || l.experience.length));
if (reste.length) throw new Error('contenu payant encore public : ' + reste.map(l => l.id).join(', '));
const muets = window.LABO_DB.filter(l => l.gratuit && (l.verrou || !l.quiz.length || !l.experience.length));
if (muets.length) throw new Error('labo gratuit sans contenu : ' + muets.map(l => l.id).join(', '));
console.log(n + ' labo(s) extrait(s) ; ' + Object.keys(contenu).length + ' au total dans api/_labos_premium.php');
