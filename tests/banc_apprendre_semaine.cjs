/* Banc — la semaine de la progression (apprendre/calendrier.js, 26/11/2026).
   ① 30 semaines de cours (5 par séquence), 6 d'évaluation, vacances de Noël et de Pâques ;
   ② chaque leçon de chaque classe et matière tombe dans une semaine de cours,
      dans l'ordre de la progression ;
   ③ semaineDe() : évaluation le 26/11/2026, cours le 02/12, vacances le 23/12 ;
   ④ « à rattraper » reste vide pour un élève qui n'a rien lu (pas de « 183 leçons »).
   node tests/banc_apprendre_semaine.cjs */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..', 'apprendre');
let ok = 0, ko = 0;
const verifier = (c, msg) => { if (c) { ok++; console.log('  \x1b[32m✓\x1b[0m ' + msg); } else { ko++; console.log('  \x1b[31m✗\x1b[0m ' + msg); } };

function charger(lus) {
  const store = { 'vrt_app_lus': JSON.stringify(lus || {}) };
  /* Même contexte nu que banc_apprendre_reglages.cjs (pas de document). */
  const ctx = { location: { search: '' }, fetch: () => Promise.reject(new Error('hors ligne')),
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); } },
    sessionStorage: { getItem() { return null; }, setItem() {}, removeItem() {} },
    setTimeout() { return 0; }, clearTimeout() {} };
  ctx.window = ctx; vm.createContext(ctx);
  for (const f of ['progressions.js', 'lecons.js', 'ressources.js'].concat(fs.readdirSync(R).filter(x => /^apercus-.*\.js$/.test(x)).sort(), ['atelier.js', 'commun.js', 'calendrier.js']))
    vm.runInContext(fs.readFileSync(path.join(R, f), 'utf8'), ctx, { filename: f });
  return ctx;
}

const W = charger();
const Y = W.VRT.annee, A = W.VRT.app;
console.log('① calendrier');
verifier(Y.NB_COURS === 30, '30 semaines de cours (' + Y.NB_COURS + ')');
verifier(Y.SEMAINES.filter(w => w.type === 'eval').length === 6, '6 semaines d\'évaluation');
verifier([1, 2, 3, 4, 5, 6].every(q => Y.SEMAINES.filter(w => w.type === 'cours' && w.seq === q).length === 5), '5 semaines de cours dans chacune des 6 séquences');
verifier(Y.SEMAINES.filter(w => w.type === 'vac').length === 4, '4 semaines de vacances (Noël, Pâques)');
verifier(Y.SEMAINES.every(w => w.de.getUTCDay() === 0 && w.de.getUTCHours() === 23), 'chaque semaine commence un lundi (heure du Cameroun)');

console.log('② répartition des leçons');
let total = 0, hors = 0, desordre = 0, vides = 0;
for (const c of A.CLASSES) for (const m of A.MATIERES) {
  const P = Y.plan(c, m.id), n = P.reduce((s, w) => s + w.length, 0);
  if (!n) continue;
  total += n;
  let kPrec = -1;
  m.minesec.forEach(s => {
    let k0 = -1;
    P.forEach((w, k) => w.forEach(L => { if (L.k !== k || k < 0 || k >= Y.NB_COURS) hors++; }));
    P.flat().filter(L => (((W.VRT_PROG[c] || {})[s] || []).some(ch => ch[1].some(l => l[1] === L.o)))).forEach(L => { if (L.k < k0) desordre++; k0 = L.k; });
  });
  /* Dans chaque séquence qui a au moins 5 leçons, aucune semaine de cours vide. */
  for (let q = 1; q <= 6; q++) {
    const ks = Y.SEMAINES.filter(w => w.type === 'cours' && w.seq === q).map(w => w.k);
    /* 25/12/2026 : par intitulé MINESEC. Les options de travail manuel (artisanat, animale,
       végétale) se répartissent chacune de leur côté : leur somme ne garnit pas la séquence. */
    const titres = m.minesec.map(s => new Set(((W.VRT_PROG[c] || {})[s] || []).flatMap(ch => ch[1].map(l => l[1]))));
    const nq = Math.max(...titres.map(T => ks.reduce((x, k) => x + P[k].filter(L => T.has(L.o)).length, 0)));
    if (nq >= ks.length && ks.some(k => !P[k].length)) vides++;
  }
}
verifier(total > 3000, total + ' leçons placées');
verifier(hors === 0, 'aucune leçon hors des semaines de cours');
verifier(desordre === 0, 'l\'ordre de la progression est respecté');
verifier(vides === 0, 'dans chaque séquence garnie, aucune semaine de cours vide');

console.log('③ semaine courante');
const t = s => new Date(s + 'T10:00:00+01:00');
verifier(Y.semaineDe(t('2026-11-26')).etat === 'eval', '26/11/2026 : semaine d\'évaluation (séquence 2)');
verifier(Y.semaineDe(t('2026-12-02')).etat === 'cours' && Y.semaineDe(t('2026-12-02')).w.seq === 3, '02/12/2026 : cours, séquence 3');
verifier(Y.semaineDe(t('2026-12-23')).etat === 'vac', '23/12/2026 : vacances de Noël');
verifier(Y.semaineDe(t('2027-04-01')).etat === 'vac', '01/04/2027 : vacances de Pâques');
verifier(Y.semaineDe(t('2026-08-20')).etat === 'avant' && Y.kCourant(t('2026-08-20')) === 0, 'avant la rentrée : première semaine');
verifier(Y.semaineDe(t('2027-05-10')).etat === 'cours' && Y.semaineDe(t('2027-05-10')).w.seq === 6, '10/05/2027 : cours, séquence 6');
verifier(Y.kCourant(t('2027-06-20')) === Y.NB_COURS, 'après la séquence 6 : programme bouclé');

console.log('④ retard');
const b0 = Y.bilan('3e', 'maths', t('2027-02-10'));
verifier(b0.retard.length === 0 && !b0.commence, 'élève qui n\'a rien lu : rien « à rattraper »');
const red = b0.dues[0];
if (red) {
  const W2 = charger({ [red.id]: Date.now() });
  const b1 = W2.VRT.annee.bilan('3e', 'maths', t('2027-02-10'));
  verifier(b1.commence && b1.retard.length > 0 && b1.retard.length <= 3 * 4, 'élève commencé : retard limité aux 3 dernières semaines (' + b1.retard.length + ')');
} else verifier(false, 'aucune leçon rédigée de maths 3e passée au 10/02/2027');

console.log('⑤ parité avec les packs (api/_lecons_sequences.php)');
{
  const php = fs.readFileSync(path.join(__dirname, '..', 'api', '_lecons_sequences.php'), 'utf8');
  const serveur = {};
  php.replace(/'([a-z0-9-]+)' => (\d)/g, (_, id, q) => { serveur[id] = +q; });
  const seqDeK = {};
  Y.SEMAINES.forEach(w => { if (w.type === 'cours') seqDeK[w.k] = w.seq; });
  let compare = 0, ecarts = [], francais = 0;
  for (const c of A.CLASSES) for (const m of A.MATIERES) {
    Y.plan(c, m.id).forEach(sem => sem.forEach(L => {
      if (!L.id || !(L.id in serveur) || !serveur[L.id]) return;
      compare++;
      if (m.id === 'francais') francais++;
      if (seqDeK[L.k] !== serveur[L.id]) ecarts.push(L.id + ' : semaine en séquence ' + seqDeK[L.k] + ', pack séquence ' + serveur[L.id]);
    }));
  }
  verifier(compare > 1500, compare + ' leçons rédigées comparées (dont ' + francais + ' de français)');
  verifier(francais > 50, 'le français est découpé par séquence (Atelier), plus ouvert à tout pack');
  verifier(ecarts.length === 0, 'chaque leçon tombe dans la séquence du pack qui l\'ouvre' + (ecarts.length ? ' — ' + ecarts.length + ' écarts, ex. ' + ecarts.slice(0, 3).join(' ; ') : ''));
}

console.log('\n' + ok + ' réussis, ' + ko + ' échoués');
process.exit(ko ? 1 : 0);
