#!/usr/bin/env node
/* Couverture des leçons d'Apprendre dans les classes d'examen (3e, 1re A/C/D, Tle A/C/D).
   Lit apprendre/progressions.js (VRT_PROG), apprendre/lecons.js (leçons libres) et apprendre/apercus-*.js
   (leçons à verrou : début public ; la suite est servie par api/apprendre.php), rattache chaque leçon à son
   rang par la même règle que commun.js (rang, sinon intitulé « cle »), puis classe chaque rang :
     rédigée       une leçon existe (libre ou à verrou) ;
     non-leçon     séance d'intégration, d'évaluation, de remédiation, compte rendu, confrontation des productions… ;
     doublon       même intitulé qu'un autre rang déjà rédigé de la même classe et matière (progression répétée) ;
     lecture       lecture méthodique ou suivie numérotée (« texte 3 ») : séance sur un texte choisi par le professeur ;
     manquante     vraie leçon du programme sans cours.
   Une leçon rédigée est CONFORME au modèle des leçons approfondies (lecon.html, 16/11/2026) si elle porte une
   situation-problème (L.enquete) résolue par des indices (p.fil) ; sinon elle est « à aligner ».
   Usage : node tools/couverture_lecons_examen.cjs [sortie.md]   (défaut : COUVERTURE_LECONS_EXAMEN.md)
   Outil de travail, hors déploiement. */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const RAC = path.join(__dirname, '..'), A = path.join(RAC, 'apprendre');
const SORTIE = process.argv[2] || path.join(RAC, 'COUVERTURE_LECONS_EXAMEN.md');
const lire = f => fs.readFileSync(f, 'utf8');
const norm = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
const cle = s => norm(s).replace(/[^a-z0-9]+/g, ' ').trim();

const doc = { write() {}, createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }), head: { appendChild() {} },
  querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, getElementById: () => null, documentElement: { style: {} } };
const win = { VRT_LECONS: {}, location: { search: '' }, addEventListener() {} };
win.window = win; win.document = doc;
const ctx = vm.createContext(Object.assign(win, { localStorage: { getItem: () => null, setItem() {} }, URLSearchParams, console }));
vm.runInContext(lire(path.join(A, 'progressions.js')), ctx);
vm.runInContext(lire(path.join(A, 'lecons.js')), ctx);
const LIBRES = new Set(Object.keys(win.VRT_LECONS));
for (const f of fs.readdirSync(A).filter(f => /^apercus-.*\.js$/.test(f)).sort()) vm.runInContext(lire(path.join(A, f)), ctx, { filename: f });
const L = win.VRT_LECONS, PROG = win.VRT_PROG;
const com = lire(path.join(A, 'commun.js'));
const MATIERES = vm.runInNewContext(com.match(/var MATIERES = (\[[\s\S]*?\n\s*\])\.map/)[1]).map(a => ({ id: a[0], nom: a[1], minesec: a[4] }));
const EXAM = ['3e', '1re A', '1re C', '1re D', 'Tle A', 'Tle C', 'Tle D'];

const par = {};
for (const id of Object.keys(L)) {
  const o = L[id]; if (!EXAM.includes(o.c)) continue;
  const m = MATIERES.find(x => x.id === o.m); if (!m) continue;
  const p = PROG[o.c] || {}; let ok = false;
  m.minesec.forEach(s => (p[s] || []).forEach(ch => ch[1].forEach(l => {
    if (!ok && (o.rang ? l[0] === o.rang : o.cle && norm(l[1]).indexOf(norm(o.cle)) >= 0)) {
      ok = true; (par[o.c + '|' + o.m + '|' + l[0]] = par[o.c + '|' + o.m + '|' + l[0]] || []).push(id);
    }
  })));
}
const R = [];
for (const c of EXAM) for (const m of MATIERES) {
  const p = PROG[c] || {};
  m.minesec.forEach(s => (p[s] || []).forEach(ch => ch[1].forEach(l => {
    const ids = par[c + '|' + m.id + '|' + l[0]] || [];
    R.push({ c, m: m.id, nom: m.nom, chap: ch[0], tri: ch[2] || '', rang: l[0], titre: String(l[1]).trim(), ids, libre: ids.some(i => LIBRES.has(i)) });
  })));
}
const NON = /integration activities|evaluation|remediation|compte ?rendu|confrontation des productions|negociation du projet|controle de lecture|^titres des lecons|analyse de la tache|activites augurales|bilan (du|de l)/;
const LM = /lecture methodique|texte ouvroir|^lecture suivie|expose n/;
for (const o of R) {
  if (o.ids.length) { o.etat = 'rédigée'; o.conforme = o.ids.some(i => L[i].enquete && (L[i].parties || []).some(p => p.fil)); continue; }
  const t = cle(o.titre);
  const meme = R.find(x => x.c === o.c && x.m === o.m && x.ids.length && cle(x.titre) === t);
  if (NON.test(t)) o.etat = 'non-leçon';
  else if (meme) { o.etat = 'doublon'; o.renvoi = meme.rang; }
  else if (LM.test(t)) o.etat = 'lecture';
  else o.etat = 'manquante';
}

/* ── Markdown ── */
const ETATS = ['rédigée', 'non-leçon', 'doublon', 'lecture', 'manquante'];
const agg = {};
for (const o of R) { const k = o.c + '|' + o.m; const a = agg[k] = agg[k] || { c: o.c, nom: o.nom, tot: 0 }; a.tot++; a[o.etat] = (a[o.etat] || 0) + 1; }
for (const o of R) if (o.etat === 'rédigée' && !o.conforme) agg[o.c + '|' + o.m].aligner = (agg[o.c + '|' + o.m].aligner || 0) + 1;
const tot = {}; for (const e of ETATS) tot[e] = R.filter(o => o.etat === e).length;
const nAl = R.filter(o => o.etat === 'rédigée' && !o.conforme).length;
const esc = s => String(s).replace(/\|/g, '\\|').replace(/\s+/g, ' ');
const court = (s, n) => { s = esc(s); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
let md = `# Couverture des leçons d'Apprendre — classes d'examen\n\n` +
  `Généré par \`node tools/couverture_lecons_examen.cjs\` à partir de \`apprendre/progressions.js\` (progression harmonisée MINESEC 2026-2027), ` +
  `\`apprendre/lecons.js\` (leçons libres) et \`apprendre/apercus-*.js\` (leçons à verrou). Une leçon à verrou compte comme rédigée : ` +
  `son début est public et sa suite est servie aux abonnés par \`api/apprendre.php\` (fichiers déposés par FTP).\n\n` +
  `Classes : ${EXAM.join(', ')}. Rangs du programme : **${R.length}**.\n\n` +
  `| État | Rangs | Sens |\n|---|---:|---|\n` +
  `| rédigée | ${tot['rédigée']} | un cours existe (libre ou à verrou) |\n` +
  `| non-leçon | ${tot['non-leçon']} | intégration, évaluation, remédiation, compte rendu, confrontation des productions : séance de classe sans cours propre |\n` +
  `| doublon | ${tot.doublon} | même intitulé qu'un rang déjà rédigé (la progression répète la ligne) |\n` +
  `| lecture | ${tot.lecture} | lecture méthodique ou suivie numérotée (« texte 3 ») : le texte est choisi par le professeur |\n` +
  `| manquante | ${tot['manquante']} | vraie leçon du programme sans cours |\n\n` +
  `Parmi les ${tot['rédigée']} rangs rédigés, **${nAl} sont à aligner** : leur leçon n'a pas encore la structure des leçons approfondies (situation-problème résolue par indices, planches 2D/3D, dénouement chiffré).\n\n` +
  `## Tableau par classe et par matière\n\n| Classe | Matière | Rangs | Rédigées | Non-leçons | Doublons | Lectures | **Manquantes** | **À aligner** |\n|---|---|---:|---:|---:|---:|---:|---:|---:|\n`;
for (const a of Object.values(agg)) md += `| ${a.c} | ${a.nom} | ${a.tot} | ${a['rédigée'] || 0} | ${a['non-leçon'] || 0} | ${a.doublon || 0} | ${a.lecture || 0} | **${a['manquante'] || 0}** | **${a.aligner || 0}** |\n`;
md += `\n## Détail, rang par rang\n\nPour chaque classe et chaque matière : le rang, l'intitulé officiel (abrégé), l'état et l'identifiant de la leçon (L = libre, V = à verrou).\n`;
for (const c of EXAM) {
  md += `\n### ${c}\n`;
  for (const a of Object.values(agg).filter(a => a.c === c)) {
    const lignes = R.filter(o => o.c === c && o.nom === a.nom);
    md += `\n<details><summary>${a.nom} — ${a['rédigée'] || 0} rédigées sur ${a.tot} rangs, ${a['manquante'] || 0} manquantes</summary>\n\n| Rang | Intitulé | État | Leçon |\n|---:|---|---|---|\n`;
    for (const o of lignes) md += `| ${o.rang} | ${court(o.titre, 80)} | ${o.etat}${o.etat === 'rédigée' && !o.conforme ? ', à aligner' : ''}${o.renvoi ? ' (rang ' + o.renvoi + ')' : ''} | ${o.ids.length ? o.ids.map(i => i + (LIBRES.has(i) ? ' (L)' : ' (V)')).join(', ') : ''} |\n`;
    md += `\n</details>\n`;
  }
}
fs.writeFileSync(SORTIE, md);
console.log(`${R.length} rangs : ` + ETATS.map(e => `${e} ${tot[e]}`).join(', ') + `, à aligner ${nAl}` + ` → ${path.relative(RAC, SORTIE)}`);
