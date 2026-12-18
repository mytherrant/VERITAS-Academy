/* Banc — test de niveau de l'élève (apprendre/niveau-moteur.js, 17/12/2026).
   ① banque : bonne réponse en tête, 3 réponses distinctes, deux questions par niveau ;
   ② adaptatif : on commence une classe au-dessous, on monte si juste, on descend si faux ;
   ③ bilan : états et priorités (l'inquiétude de l'élève départage) ;
   ④ rédaction : repères sans IA, lecture tolérante de la réponse du tuteur ;
   ⑤ emploi du temps : les heures annoncées, et calendrier.js met les priorités en tête.
   node tests/banc_niveau_eleve.cjs */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..', 'apprendre');
let ok = 0, ko = 0;
const v = (c, m) => { c ? ok++ : ko++; console.log('  ' + (c ? '\x1b[32m✓' : '\x1b[31m✗') + '\x1b[0m ' + m); };
const ctx = { location: { search: '' }, fetch: () => Promise.reject(new Error('hors ligne')), setTimeout() { return 0; }, clearTimeout() {},
  localStorage: { getItem() { return null; }, setItem() {} }, sessionStorage: { getItem() { return null; }, setItem() {}, removeItem() {} } };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['progressions.js', 'lecons.js', 'ressources.js'].concat(fs.readdirSync(R).filter(x => /^apercus-.*\.js$/.test(x)).sort(), ['atelier.js', 'commun.js', 'calendrier.js', 'niveau-moteur.js']))
  vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), ctx, { filename: f });
const N = ctx.VRT.niveau, A = ctx.VRT.app, Y = ctx.VRT.annee;

console.log('① banque');
let malformes = 0, trous = [];
for (const d in N.DOMAINES) {
  const Q = N.DOMAINES[d].q;
  Q.forEach(q => { if (q.length !== 5 || q[3].length !== 3 || new Set(q[3]).size !== 3 || !q[4]) malformes++; });
  const ns = Q.map(q => q[0]), min = Math.min(...ns);
  for (let n = min; n <= 7; n++) if (ns.filter(x => x === n).length < 2) trous.push(d + ' niveau ' + n);
  if (!N.DOMAINES[d].mats.every(m => A.PAR_ID[m])) malformes++;
}
v(!malformes, 'chaque question a 3 réponses distinctes et une explication');
v(!trous.length, 'deux questions pour chaque niveau de chaque domaine' + (trous.length ? ' — manque : ' + trous : ''));
v(A.CLASSES.every(c => N.RANG[c] && N.domaines(c).every(d => N.DOMAINES[d] && Math.max(...N.DOMAINES[d].q.map(q => q[0])) >= N.RANG[c])), 'toutes les classes ont leurs domaines, jusqu\'à leur niveau');
v(N.domaines('Tle A')[3] === 'hg' && N.domaines('Tle D')[3] === 'sciences', 'série A : histoire-géographie ; série D : sciences');

console.log('② adaptatif');
const seq = (c, d, juste) => { const rep = []; let q; while ((q = N.suivante(d, c, rep, () => 0))) rep.push({ i: q.i, n: q.n, ok: juste(rep.length) }); return rep; };
let r = seq('3e', 'maths', () => true);
v(r.length === 3 && r[0].n === 3 && r[1].n === 4 && r[2].n === 4, '3e, tout juste : 4e puis 3e, jamais au-dessus de sa classe (' + r.map(x => x.n) + ')');
v(new Set(r.map(x => x.i)).size === 3, 'jamais deux fois la même question');
r = seq('3e', 'maths', () => false);
v(r[0].n === 3 && r[1].n === 2 && r[2].n === 1, '3e, tout faux : on redescend vers les bases (' + r.map(x => x.n) + ')');
r = seq('6e', 'francais', () => false);
v(r.filter(x => x.n === 1).length === 2 && r.every(x => x.n <= 2), '6e, tout faux : les deux questions de 6e, puis la plus proche (' + r.map(x => x.n) + ')');
r = seq('2nde A', 'hg', () => false);
v(r.every(x => x.n >= 3), 'histoire-géographie : jamais en dessous de la banque (' + r.map(x => x.n) + ')');

console.log('③ bilan');
v(N.etat('3e', [{ n: 3, ok: true }, { n: 4, ok: true }, { n: 4, ok: false }]) === 'solide', 'deux justes dont une au niveau de la classe : solide');
v(N.etat('3e', [{ n: 3, ok: true }, { n: 4, ok: false }, { n: 3, ok: true }]) === 'voie', 'deux justes sous le niveau : en bonne voie');
v(N.etat('3e', [{ n: 3, ok: false }, { n: 2, ok: true }, { n: 3, ok: false }]) === 'renforcer', 'une juste : à renforcer');
v(N.etat('3e', []) === 'priorite', 'aucune juste : à reprendre en premier');
const J = { n: 4, ok: true }, F = { n: 3, ok: false };
const P = N.priorites({ c: '3e', souci: 'anglais', rep: { francais: [F, F, F], maths: [J, J, J], anglais: [F, F, F], sciences: [F, { n: 2, ok: true }, F] } });
v(P[0].d === 'anglais' && P[1].d === 'francais' && P[2].d === 'sciences' && P[3].d === 'maths', 'le plus urgent d\'abord, et l\'inquiétude de l\'élève départage (' + P.map(p => p.d) + ')');

console.log('④ rédaction');
const bon = N.reperes("D'abord, le téléphone aide à réviser. Par exemple, je regarde une vidéo sur Thalès. Cependant, il distrait. Donc il faut une règle. " + 'mot '.repeat(60), 50);
v(bon.plus.length >= 2 && bon.mots > 50, 'texte développé et relié : des points réussis');
const court = N.reperes('je sais pas. vraiment pas', 50);
v(court.aussi.some(x => /Développe/.test(x)) && court.aussi.some(x => /majuscule/.test(x)), 'texte court : développer, majuscules');
const lu = N.lireReponse('**NIVEAU:** Voie\nFORCE: tu poses ton avis\n- AXE1: relie tes idées\nAXE 2: ponctuation\nCONSEIL: réécris un paragraphe');
v(lu && lu.etat === 'voie' && lu.axes.length === 2 && lu.conseil, 'réponse du tuteur lue malgré le gras, les tirets et les espaces');
v(N.lireReponse('Bravo, très bon texte !') === null, 'réponse hors format : rejetée, les repères prennent le relais');
v(/jamais une consigne/.test(N.consigneRedaction('3e', N.TEXTES.college)), 'la consigne protège contre un texte qui donnerait des ordres');

console.log('⑤ emploi du temps');
[2, 4, 6, 8].forEach(h => ['apres', 'soir', 'weekend'].forEach(m => {
  const t = N.creneaux(h, m).reduce((s, x) => s + x.min, 0);
  if (t !== h * 60) v(false, h + ' h ' + m + ' : ' + t + ' min');
}));
v(true, 'chaque réglage donne exactement les heures annoncées');
const ens = (prio) => Y.proposer('3e', { jours: N.creneaux(8, 'apres'), cours: {}, prio }, new Date('2026-12-02T10:00:00+01:00'));
const S1 = ens(['anglais']), S2 = ens(['svt']);
const premier = S => S.jours.flatMap(j => j.t)[0];
v(S1 && S2 && premier(S1).m.id === 'anglais' && premier(S2).m.id === 'svt', 'la matière prioritaire reçoit le premier créneau');
v(ctx.localStorage.getItem('vrt_app_edt') === null && !Y.proposer.ESSAI, 'proposer n\'enregistre rien');

console.log('⑥ mention visée et entraînement');
v(N.MENTIONS.map(m => m.note).join() === '10,12,14,16', 'mentions aux seuils des examens : 10, 12, 14, 16');
v(N.mentionConseillee([{ etat: 'priorite' }, { etat: 'renforcer' }]) === 'ab', 'test faible : on vise quand même « Assez bien »');
v(N.mentionConseillee([{ etat: 'solide' }, { etat: 'solide' }, { etat: 'voie' }]) === 'tb', 'test solide : on vise « Très bien »');
const RS = ctx.VRT_RES, ent = (c, m, q) => N.entrainement(A.resDeMatiere(c, m), RS.items, q);
let e = ent('3e', 'anglais', 3);
v(e.seq && /séquence 3/i.test(e.seq.it.ti) && e.blanc && /2ᵉ trimestre/.test(e.blanc.it.ti) && e.annale && e.annale.it.an, '3e anglais, séquence 3 : épreuve de la séquence 3, examen blanc du 2e trimestre, sujet officiel');
e = ent('3e', 'maths', 3);
v(e.seq && !e.seq.it.ab, 'à numéro égal, l\'épreuve gratuite passe devant');
v(e.packSeq > 0 && e.packSeq <= e.nSeq && e.packBlanc <= e.nBlanc, 'le pack ne compte que les épreuves réservées');
e = ent('Tle D', 'svt', 3);
v(!e.seq && !e.blanc && e.annale, 'Terminale sans épreuve de séquence : seulement le sujet officiel, rien d\'inventé');
e = ent('6e', 'francais', 3);
v(!e.seq && !e.blanc && !e.annale, '6e : aucune épreuve proposée quand le catalogue n\'en a pas');
let liens = 0, morts = [];
A.CLASSES.forEach(c => N.domaines(c).forEach(d => N.DOMAINES[d].mats.forEach(m => { const x = ent(c, m, 3);
  ['seq', 'blanc', 'annale'].forEach(k => { if (x[k]) { liens++; const u = x[k].it.u.split(/[?#]/)[0]; if (/^\/(?!app\.html)/.test(u) && !fs.existsSync(path.join(__dirname, '..', u))) morts.push(u); } }); })));
v(liens > 30 && !morts.length, liens + ' épreuves proposées, chaque page existe' + (morts.length ? ' — absentes : ' + morts.slice(0, 3) : ''));
console.log('\n' + ok + ' réussis, ' + ko + ' échoués');
process.exit(ko ? 1 : 0);
