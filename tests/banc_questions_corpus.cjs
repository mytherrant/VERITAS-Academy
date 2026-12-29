/* Les questions du corpus libre partent-elles de leur texte ? (28/12/2026)
   node tests/banc_questions_corpus.cjs [corpus.json]
   Verifie sans dependance ce que tools/questions_corpus.py promet : le format
   que lit l'Atelier (« 1) … 2) … »), le nombre de questions, et surtout que
   chaque expression citee figure bien dans le texte de la fiche. */
const fs = require('fs'), path = require('path');
const F = process.argv[2] || path.join(__dirname, '..', 'api', 'data', 'corpus_libre.json');
const L = JSON.parse(fs.readFileSync(F, 'utf8')), ko = [];
const net = s => String(s).replace(/[\s\u00a0]+/g, ' ');
let cites = 0, ancrees = 0;
for (const f of L) {
  const lettre = /lettre/i.test(f.group), contraction = /Contraction/.test(f.comprehension + f.exploitation);
  for (const c of ['comprehension', 'exploitation']) {
    const q = String(f[c]).split(/\s*\d\)\s*/).filter(Boolean);
    if (!contraction && q.length !== 3) ko.push(`${f.n} ${c} : ${q.length} questions au lieu de 3`);
    if (!/^1\) /.test(f[c])) ko.push(`${f.n} ${c} : format « 1) » perdu`);
    if (new Set(q).size !== q.length) ko.push(`${f.n} ${c} : question en double`);
  }
  if (lettre || contraction) continue;
  const T = net(f.text), bas = T.toLowerCase(), tout = f.comprehension + ' ' + f.exploitation;
  if (/qui dit « je »/i.test(tout) && !/(^|[^\p{L}])j(e|['’])/iu.test(T)) ko.push(`${f.n} : « Qui dit je » sans première personne`);
  if (/Transforme trois ordres|répondre \? Formule-la/.test(tout)) ko.push(`${f.n} : ancienne question inadaptée`);
  let ici = 0;
  for (const m of tout.matchAll(/« (.*?) »/g)) {
    const x = m[1].replace(/^… |…$/g, '').replace(/ ?[!?]$/, '');
    if (['je', 'Tu', 'Faut-il partir pour réussir'].includes(x)) continue;
    cites++; ici++;
    if (!bas.includes(net(x).toLowerCase())) ko.push(`${f.n} : cite « ${x} », absent du texte`);
  }
  if (ici) ancrees++; else ko.push(`${f.n} : aucune question ne cite le texte`);
}
console.log(`${L.length} fiches, ${ancrees} dont les questions citent le texte, ${cites} citations contrôlées`);

/* Elles arrivent à l'écran ? L'index livre le texte libre SANS ses questions :
   jusqu'au 28/12/2026 l'Atelier ne les redemandait jamais. On exécute ici le
   vrai _completerTexte, extrait de la page. */
async function arrivee() {
  const H = fs.readFileSync(path.join(__dirname, '..', 'plateforme', 'index.html'), 'utf8');
  const d = H.indexOf('  _sansQuestions(f){'), fin = H.indexOf('  /* Pose sur la fiche la raison', d);
  if (d < 0 || fin < 0) return ko.push('Atelier : _sansQuestions / _completerTexte introuvables');
  const essai = async (repond) => {
    let appels = 0;
    const C = new Function('fetch', 'VRT_TEXTE', 'return class{' + H.slice(d, fin) + '}')(() => { appels++; return repond(); }, { formaterDialogue: x => x });
    const c = new C(); c.state = {}; c.setState = (x, f) => f && f(); c._apiUrl = x => x; c._jeton = () => '';
    c._marquerSync = () => { c.marque = true; };
    c.all = c.base = [{ n: 10001, src: 'libre', _partiel: false, _libre: true, text: 'Le texte.' }];
    const ok = await new Promise(r => c._completerTexte(10001, r));
    if (c.all[0].comprehension) await new Promise(r => c._completerTexte(10001, r));
    return { ok, appels, f: c.all[0], marque: !!c.marque };
  };
  const bon = await essai(() => Promise.resolve({ ok: true, status: 200, json: async () => ({ ok: true, texte: { comprehension: '1) A', exploitation: '1) B', text: 'Le texte.' } }) }));
  if (!bon.ok || bon.f.comprehension !== '1) A' || bon.appels !== 1) ko.push('Atelier : les questions d’un texte libre n’arrivent pas (une seule requête attendue)');
  const panne = await essai(() => Promise.reject(new Error('réseau')));
  if (!panne.ok || panne.marque || panne.f.text !== 'Le texte.') ko.push('Atelier : sans réseau, un texte libre doit rester utilisable');
  console.log('Atelier : questions demandées à l’ouverture d’un texte libre, une seule fois');
}
arrivee().then(() => {
if (ko.length) { console.error('❌ ' + ko.length + ' défaut(s)\n' + ko.slice(0, 30).join('\n')); process.exit(1); }
console.log('✅ questions du corpus : tout est bon');
});
