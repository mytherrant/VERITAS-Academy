/* ============================================================================
   VÉRITAS — Interro express (16/12/2026)
   ----------------------------------------------------------------------------
   L'enseignant choisit une leçon d'Apprendre ; ses élèves répondent par lien ;
   le serveur corrige seul. Le banc lève quatre vrais serveurs PHP et vérifie :
   1. la bonne réponse ne sort jamais pendant l'interro (ni au commencement, ni
      au bilan d'un élève déjà sorti) ; elle sort à la clôture ;
   2. la note vient des réponses, quel que soit le mélange de chaque copie ;
   3. une copie jamais envoyée est notée au temps écoulé ;
   4. pause et +5 min : classe et élève, l'échéance suit, la remise automatique
      d'un téléphone en retard d'une nouvelle est refusée ;
   5. bilan ciblé : LA leçon manquée d'abord, avec sa séquence ;
   6. relance : questions neuves d'abord, progrès des seuls élèves présents deux fois ;
   7. quotas, leçon non déposée, interro d'un autre, aucune réponse 401/403/429.

   Lancer :  node tests/banc_interro.cjs            (--garder : laisse le serveur levé)
   ========================================================================== */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawn } = require('child_process');

const R = path.resolve(__dirname, '..');
const GARDER = process.argv.includes('--garder');
const PORT = GARDER ? 18765 : 20000 + Math.floor(Math.random() * 900);
let ok = 0, ko = 0;
const t = (c, m, d) => { console.log((c ? '  ✓ ' : '  ✗ ') + m + (c || !d ? '' : '  ' + JSON.stringify(d).slice(0, 400))); c ? ok++ : ko++; };
const s256 = (p, u) => 'S256$' + crypto.createHash('sha256').update(p + '$' + u + '$2026').digest('hex');

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vrt-interro-'));
const W = path.join(dir, 'www');
for (const d of ['api/data', 'data', 'uploads/protected/apprendre', 'enseignant', 'assets', 'campus']) fs.mkdirSync(path.join(W, d), { recursive: true });
for (const f of fs.readdirSync(path.join(R, 'api'))) if (/\.php$/.test(f) && !['payment_config.php', 'config.php', '_interro_lecons.php', '_interro_quiz.php'].includes(f)) fs.copyFileSync(path.join(R, 'api', f), path.join(W, 'api', f));
fs.copyFileSync(path.join(R, 'e.php'), path.join(W, 'e.php'));
if (GARDER) {
  fs.copyFileSync(path.join(R, 'enseignant/evaluations.html'), path.join(W, 'enseignant/evaluations.html'));
  for (const f of fs.readdirSync(path.join(R, 'assets'))) if (/^evaluer|logo-96/.test(f)) fs.copyFileSync(path.join(R, 'assets', f), path.join(W, 'assets', f));
  fs.cpSync(path.join(R, 'assets/3d'), path.join(W, 'assets/3d'), { recursive: true });
  fs.copyFileSync(path.join(R, 'campus/qrcode.js'), path.join(W, 'campus/qrcode.js'));
  fs.copyFileSync(path.join(R, 'api/_interro_lecons.php'), path.join(W, 'api/_interro_lecons.php'));
  fs.copyFileSync(path.join(R, 'api/_interro_quiz.php'), path.join(W, 'api/_interro_quiz.php'));
} else {
  const f = (t, m, s, n, g) => `['t'=>'${t}','c'=>'3e','m'=>'${m}','s'=>${s},'n'=>${n}${g ? ",'g'=>1" : ''}]`;
  fs.writeFileSync(path.join(W, 'api/_interro_lecons.php'), `<?php return ['matieres'=>['maths'=>'Mathématiques','svt'=>'SVT'],'lecons'=>[
    '3e-maths-thales'=>${f('Thalès', 'maths', 2, 10)}, '3e-maths-offerte'=>${f('Calcul littéral', 'maths', 1, 5, 1)}, '3e-svt-absente'=>${f('Absente', 'svt', 3, 10)}]];`);
  fs.writeFileSync(path.join(W, 'api/_interro_quiz.php'), `<?php return ['3e-maths-offerte'=>[${[0, 1, 2, 3, 4].map((i) => `['q'=>'Offerte ${i}','r'=>['O${i}a','O${i}JUSTE','O${i}c'],'b'=>1,'e'=>'EXPL_O${i}']`).join(',')}]];`);
}
/* Suite payante, telle que déposée par FTP. La bonne réponse se reconnaît à son texte. */
const quizT = Array.from({ length: 10 }, (_, i) => ({ q: 'Question T' + i, r: ['T' + i + 'JUSTE', 'T' + i + 'b', 'T' + i + 'c', 'T' + i + 'd'], b: 0, e: 'EXPL_T' + i }));
fs.writeFileSync(path.join(W, 'uploads/protected/apprendre/3e-maths-thales.json'), JSON.stringify({ parties: [], quiz: quizT }));
fs.writeFileSync(path.join(W, 'api/payment_config.php'), "<?php\ndefine('VRT_HMAC_KEY','cle-hmac-de-banc-0123456789-suffisamment-longue');\ndefine('API_SECRET','secret-banc');\n");
const cpt = (id, user, nom, pre, plus) => ({ id, user, nom, pre, pwd: s256('motdepasse', user), ...plus });
fs.writeFileSync(path.join(W, 'data/veritas_db.json'), JSON.stringify({
  school: {}, students: [], studentAccounts: [], classrooms: [], forumPosts: [], elearning: { contenus: [] }, lastModified: 1,
  visitorAccounts: [cpt('va_p', 'prof.libre', 'MBALLA', 'Rose', { role: 'enseignant', isTeacher: true }), cpt('va_q', 'prof.autre', 'NGO', 'Paul', { role: 'enseignant', isTeacher: true }), cpt('va_e', 'eleve', 'ELEVE', 'Luc', { cls: '3ème' })]
}));
const EV = path.join(W, 'api/data/evaluer');
const srvs = Array.from({ length: GARDER ? 1 : 4 }, (_, i) => spawn('php', ['-S', `127.0.0.1:${PORT + i}`, '-t', W], { cwd: W, stdio: 'ignore' }));
let tour = 0; const codes = new Set();
const ev = async (b) => {
  const r = await fetch(`http://127.0.0.1:${PORT + (tour++ % srvs.length)}/api/evaluer.php`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
  codes.add(r.status); const x = await r.text(); try { return JSON.parse(x); } catch (e) { return { ok: false, raison: 'illisible', brut: x.slice(0, 300) }; }
};
const lireJ = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const ecrJ = (f, j) => fs.writeFileSync(f, JSON.stringify(j));
const fC = (J, cid) => path.join(EV, 'ev_' + J, 'c_' + cid + '.json');
/* Répond juste aux $n premières questions, faux aux autres, d'après le TEXTE des choix. */
const repondre = (zones, n) => { const r = {}; zones.forEach((z, i) => { const b = z.choix.findIndex((c) => /JUSTE/.test(c)); r[z.k] = String(i < n ? b : (b + 1) % z.choix.length); }); return r; };
const passer = async (J, nom, n) => {
  const c = await ev({ action: 'commencer', jeton: J, nom, pre: 'Test' });
  const x = await ev({ action: 'remettre', jeton: J, cid: c.cid, code: c.code, reponses: repondre(c.zones, n) });
  return { ...c, remise: x };
};

(async () => {
  for (let k = 0; k < srvs.length; k++) for (let i = 0; i < 80; i++) { try { await fetch(`http://127.0.0.1:${PORT + k}/e.php`); break; } catch (e) { await new Promise((r) => setTimeout(r, 120)); } }
  if (GARDER) { console.log(`Serveur : http://127.0.0.1:${PORT}/enseignant/evaluations.html  (prof.libre / motdepasse, dossier ${dir})`); return; }
  try {
    const P = (await ev({ action: 'connexion', login: 'prof.libre', password: 'motdepasse' })).token;
    const Q = (await ev({ action: 'connexion', login: 'prof.autre', password: 'motdepasse' })).token;
    const E = (await ev({ action: 'connexion', login: 'eleve', password: 'motdepasse' })).token;

    console.log('\nL\'enseignant, sans formule');
    let r = await ev({ action: 'droits', token: P });
    t(r.interrosRestant === 20 && r.restant === 2, '20 interros par mois, à part des 2 évaluations d\'essai', r);
    r = await ev({ action: 'interro_lecons', token: P, c: '3e' });
    t(r.ok && r.lecons.length === 2 && !r.lecons.some((l) => l.id === '3e-svt-absente'), 'une leçon dont le quiz n\'est pas déposé n\'est pas proposée', r);
    r = await ev({ action: 'interro_lecons', token: P, id: '3e-maths-thales' });
    t(r.classe === '3e', 'arrivée depuis une leçon : sa classe est retrouvée');
    r = await ev({ action: 'interro_lecons', token: E, c: '3e' });
    t(!r.ok && r.raison === 'formule', 'un compte élève n\'y entre pas', r);
    r = await ev({ action: 'interro_apercu', token: P, id: '3e-maths-thales' });
    t(r.ok && r.questions.length === 10, 'aperçu des questions');
    r = await ev({ action: 'interro_creer', token: P, lecons: ['3e-svt-absente'] });
    t(!r.ok && r.raison === 'non_depose', 'leçon non déposée : refus clair', r);
    r = await ev({ action: 'interro_creer', token: P, lecons: ['3e-maths-../../x'] });
    t(!r.ok && r.raison === 'lecon_inconnue', 'identifiant forgé : refus');

    console.log('\n1-2. Les élèves répondent');
    r = await ev({ action: 'interro_creer', token: P, lecons: ['3e-maths-thales', '3e-maths-offerte'], questions: 10, duree: 10 });
    const J = r.jeton; t(r.ok && r.evaluation.type === 'interro' && r.evaluation.nbQuestions === 10, 'interro sur deux leçons, 10 questions', r);
    const page = await (await fetch(`http://127.0.0.1:${PORT}/e.php?j=${J}`)).text();
    t(/og:title" content="Interro express de mathématiques/.test(page) && !/JUSTE/.test(page), 'aperçu WhatsApp : interro express, aucune réponse');
    const c1 = await ev({ action: 'commencer', jeton: J, nom: 'UN', pre: 'Test' });
    t(c1.ok && c1.zones.length === 10 && !/EXPL_|"bonne"|"lecon"|"b"/.test(JSON.stringify(c1)), 'l\'élève reçoit 10 questions, sans réponse ni explication ni leçon', c1);
    const ordres = new Set(), rangs = new Set();
    const lot = await Promise.all(Array.from({ length: 12 }, (_, i) => ev({ action: 'commencer', jeton: J, nom: 'LOT' + i, pre: 'Test' })));
    lot.forEach((c) => { ordres.add(c.zones.map((z) => z.k).join()); c.zones.forEach((z) => rangs.add(z.choix.findIndex((x) => /JUSTE/.test(x)))); });
    t(lot.every((c) => c.ok) && ordres.size > 8 && rangs.size >= 3, 'questions et choix mélangés pour chaque élève');
    r = await ev({ action: 'remettre', jeton: J, cid: c1.cid, code: c1.code, reponses: repondre(c1.zones, 7), points: { z1: 99 }, note: 20 });
    t(r.ok, 'envoi');
    r = await ev({ action: 'bilan', jeton: J, cid: c1.cid, code: c1.code });
    t(r.note === 14 && r.justes === 7 && r.total === 10, '7 justes sur 10 : 14/20, tout de suite', r);
    t(r.reponsesVisibles === false && !/EXPL_|"bonne"/.test(JSON.stringify(r)) && !/JUSTE/.test(JSON.stringify(r)) && r.questions.filter((q) => q.juste).length === 7, 'avant la clôture : ni bonne réponse (même la sienne), ni explication');
    r = await ev({ action: 'remettre', jeton: J, cid: c1.cid, code: c1.code, reponses: repondre(c1.zones, 10) });
    t(!r.ok && r.raison === 'deja_remise', 'pas de second envoi');
    const faux = await ev({ action: 'commencer', jeton: J, nom: 'FORGE', pre: 'Test' });
    const rf = {}; faux.zones.forEach((z) => { rf[z.k] = '99'; }); rf.z1 = '-1'; rf.z2 = 'JUSTE'; rf.z3 = '1e0';
    await ev({ action: 'remettre', jeton: J, cid: faux.cid, code: faux.code, reponses: rf });
    r = await ev({ action: 'bilan', jeton: J, cid: faux.cid, code: faux.code });
    t(r.note === 0 && r.questions.every((q) => q.vide), 'réponses forgées : 0, sans erreur', r);

    console.log('\n5. Bilan ciblé');
    const c5 = await ev({ action: 'commencer', jeton: J, nom: 'CIBLE', pre: 'Test' }), r5 = repondre(c5.zones, 10);
    c5.zones.filter((z) => /Question T/.test(z.html)).slice(0, 3).forEach((z) => { r5[z.k] = String((+r5[z.k] + 1) % 4); });
    await ev({ action: 'remettre', jeton: J, cid: c5.cid, code: c5.code, reponses: r5 });
    r = await ev({ action: 'bilan', jeton: J, cid: c5.cid, code: c5.code });
    const L = r.leconsInterro;
    t(L[0].id === '3e-maths-thales' && L[0].ok === 2 && L[0].tot === 5 && L[0].seq === 2 && !L[0].offerte && L[1].ok === 5 && L[1].offerte, 'la leçon manquée vient d\'abord, avec sa séquence', L);

    console.log('\n3. Copie jamais envoyée');
    const c3 = lot[0]; await ev({ action: 'sauver', jeton: J, cid: c3.cid, code: c3.code, reponses: repondre(c3.zones, 4) });
    r = await ev({ action: 'bilan', jeton: J, cid: c3.cid, code: c3.code });
    t(r.ok && r.note === undefined, 'pas de note tant qu\'il compose');
    let f = fC(J, c3.cid), j = lireJ(f); j.fin = Math.floor(Date.now() / 1000) - 200; ecrJ(f, j);
    r = await ev({ action: 'bilan', jeton: J, cid: c3.cid, code: c3.code });
    t(r.note === 8, 'temps écoulé : la dernière sauvegarde est notée (4 sur 10)', r);

    r = await ev({ action: 'remettre', jeton: J, cid: c3.cid, code: c3.code, reponses: repondre(c3.zones, 10) });
    t(!r.ok && r.raison === 'deja_remise' && (await ev({ action: 'bilan', jeton: J, cid: c3.cid, code: c3.code })).note === 8, 'bilan lu = copie remise : pas de réponses corrigées après coup', r);

    console.log('\n4. Pause et minutes ajoutées');
    const a = lot[1], b = lot[2];
    r = await ev({ action: 'temps', token: Q, jeton: J, pause: true });
    t(!r.ok && r.raison === 'introuvable', 'un autre enseignant ne touche pas au temps');
    const finA = (await ev({ action: 'pouls', jeton: J, cid: a.cid, code: a.code })).fin;
    r = await ev({ action: 'temps', token: P, jeton: J, cid: a.cid, minutes: 5 });
    const p1 = await ev({ action: 'pouls', jeton: J, cid: a.cid, code: a.code }), p2 = await ev({ action: 'pouls', jeton: J, cid: b.cid, code: b.code });
    t(r.ok && r.copies === 1 && p1.fin === finA + 300 && p2.fin < p1.fin - 200, '+5 min pour un seul élève', [r, p1, p2]);
    r = await ev({ action: 'temps', token: P, jeton: J, pause: true });
    const pp = await ev({ action: 'pouls', jeton: J, cid: b.cid, code: b.code });
    t(r.ok && r.evaluation.pause && pp.pause === true, 'pause de la classe : l\'élève l\'apprend', pp);
    r = await ev({ action: 'commencer', jeton: J, nom: 'PENDANT', pre: 'Pause' });
    t(!r.ok && r.raison === 'en_pause', 'personne ne commence pendant la pause');
    /* La pause dure depuis 20 min, et le temps de l'élève serait fini sans elle. */
    const now = Math.floor(Date.now() / 1000);
    f = fC(J, b.cid); j = lireJ(f); j.pauseDepuis = now - 1200; j.fin = now - 1000; ecrJ(f, j);
    r = await ev({ action: 'remettre', jeton: J, cid: b.cid, code: b.code, reponses: {}, auto: true });
    t(!r.ok && r.raison === 'temps_ajoute' && r.pause === true && !lireJ(f).remise, 'la remise automatique d\'un téléphone en retard d\'une nouvelle est refusée', r);
    r = await ev({ action: 'temps', token: P, jeton: J, pause: false });
    const apres = await ev({ action: 'pouls', jeton: J, cid: b.cid, code: b.code });
    t(r.ok && !r.evaluation.pause && !apres.pause && Math.abs(apres.fin - apres.maintenant - 200) < 8, 'reprise : le temps de la pause est rendu (200 s restantes)', apres);
    j = lireJ(f); j.pauseDepuis = now - 9000; j.fin = now - 8800; ecrJ(f, j);
    r = await ev({ action: 'suivi', token: P, jeton: J });
    t(r.copies.find((x) => x.cid === b.cid).etat === 'temps_ecoule', 'une pause oubliée expire après deux heures');
    /* L'échéance suit le temps ajouté. */
    const fe = path.join(EV, 'ev_' + J + '.json'); j = lireJ(fe); j.echeance = now + 60; ecrJ(fe, j);
    r = await ev({ action: 'temps', token: P, jeton: J, cid: a.cid, minutes: 5 });
    t(r.evaluation.echeance >= finA + 600, 'l\'échéance recule avec le temps ajouté (les réponses ne sortent pas trop tôt)', r.evaluation);
    /* Échéance passée, un élève encore en pause : les sortis n'ont pas les réponses. */
    const garde = fs.readFileSync(fe, 'utf8'); j = JSON.parse(garde); j.echeance = now - 5; ecrJ(fe, j);
    r = await ev({ action: 'bilan', jeton: J, cid: c1.cid, code: c1.code });
    t(r.ok && r.evaluation.etat === 'close' && r.reponsesVisibles === false && !/JUSTE|EXPL_/.test(JSON.stringify(r)), 'échéance passée mais un élève compose encore : réponses retenues', r);
    fs.writeFileSync(fe, garde);
    r = await ev({ action: 'temps', token: P, jeton: J, minutes: 500 });
    t(!r.ok && r.raison === 'minutes', 'pas plus de 30 minutes à la fois');
    r = await ev({ action: 'noter', token: P, jeton: J, cid: c1.cid, points: { _total: 10 }, valider: true });
    t(!r.ok && r.raison === 'interro_auto', 'pas de note à la main sur une interro');

    console.log('\nRésultats de la classe');
    r = await ev({ action: 'suivi', token: P, jeton: J });
    const q = r.resultats.questions, finis = r.copies.filter((x) => x.etat !== 'en_cours').length;
    t(q.length === 10 && q.every((x) => x.tot === finis && /JUSTE/.test(x.bonne)) && r.resultats.lecons.length === 2, 'réussite par question et par leçon', r.resultats.lecons);
    t(r.copies.find((x) => x.cid === c3.cid).note === 8, 'la copie jamais envoyée a sa note au tableau');
    r = await ev({ action: 'liste', token: P });
    t(r.evaluations[0].type === 'interro' && r.evaluations[0].notees === finis, 'liste : copies notées comptées');
    r = await ev({ action: 'exporter', token: P, jeton: J });
    t(/"UN";"Test".*"14";"oui"/.test(r.csv), 'export des notes', r.csv);

    console.log('\n1. Les réponses sortent à la clôture');
    await ev({ action: 'clore', token: P, jeton: J });
    r = await ev({ action: 'bilan', jeton: J, cid: c1.cid, code: c1.code });
    t(r.reponsesVisibles && r.questions.every((x) => /JUSTE/.test(x.bonne) && /EXPL_/.test(x.expl)), 'bonnes réponses et explications après la clôture');
    r = await ev({ action: 'bilan', jeton: J, cid: a.cid, code: a.code });
    t(r.ok && !/JUSTE|EXPL_/.test(JSON.stringify(r)), '… mais pas à l\'élève qui compose encore', r);

    console.log('\n6. Relancer');
    r = await ev({ action: 'interro_creer', token: P, lecons: ['3e-maths-thales'], questions: 5 });
    const J1 = r.jeton; await passer(J1, 'ALPHA', 1); await passer(J1, 'BETA', 4); await passer(J1, 'ABSENT', 0);
    r = await ev({ action: 'interro_relancer', token: Q, jeton: J1 });
    t(!r.ok && r.raison === 'introuvable', 'un autre enseignant ne relance pas');
    r = await ev({ action: 'interro_relancer', token: P, jeton: J1 });
    const J2 = r.jeton, q1 = lireJ(path.join(EV, 'ev_' + J1, 'sujet_interro.json')), q2 = lireJ(path.join(EV, 'ev_' + J2, 'sujet_interro.json'));
    t(r.ok && !q2.zones.some((z) => q1.zones.some((y) => y.html === z.html)), 'cinq questions neuves, aucune déjà posée');
    await passer(J2, 'Alpha', 4); await passer(J2, 'BETA', 4); await passer(J2, 'NOUVEAU', 5);
    r = await ev({ action: 'suivi', token: P, jeton: J2 });
    t(r.evaluation.passage === 2, 'la relance porte le numéro de son passage');
    t(r.progres && r.progres.eleves === 2 && r.progres.mieux === 1 && r.progres.avant === 10 && r.progres.apres === 16, 'progrès : 10 puis 16, sur les deux élèves présents aux deux', r.progres);

    console.log('\n8. Enseignant-partenaire et mesure du pilote');
    const http = async (u, b, h) => { const x = await fetch(`http://127.0.0.1:${PORT}/api/${u}`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...h }, body: JSON.stringify(b) }); return { code: x.status, ...(await x.json().catch(() => ({}))) }; };
    const cle = { Authorization: 'Bearer secret-banc' };
    const np = await http('plateforme.php?action=partenaires', { op: 'creer', nom: 'M. Banc', tel: '690000001', code: 'PROF-BANC' }, cle);
    const ent = await http('plateforme.php?action=reprise', { code: np.reprise });
    r = await ev({ action: 'droits', token: ent.token });
    t(np.ok && ent.ok && r.ok && r.interrosRestant === 20, 'le code de reprise d\'un partenaire (sans mot de passe) ouvre les interros', [np, ent.ok, r]);
    const va = await passer(J1, 'CLIC', 2);
    const avantClic = lireJ(fC(J1, va.cid)).clics;
    for (const quoi of ['lecon', 'pack', 'pack', 'autre', ['x']]) await ev({ action: 'clic', jeton: J1, cid: va.cid, code: va.code, quoi });
    t(!avantClic && Object.keys(lireJ(fC(J1, va.cid)).clics).join() === 'lecon,pack', 'clics du bilan comptés une fois, valeurs inconnues ignorées');
    r = await ev({ action: 'clic', jeton: J1, cid: va.cid, code: 'FAUX99', quoi: 'pack' });
    t(!r.ok && r.raison === 'copie_inconnue', 'pas de clic sans le code de la copie');
    await ev({ action: 'interro_creer', token: ent.token, lecons: ['3e-maths-thales'] });
    const pil = await http('evaluer.php', { action: 'interro_pilote' }, cle), sans = await http('evaluer.php', { action: 'interro_pilote' });
    const mb = (pil.enseignants || [])[0] || {};
    t(pil.ok && pil.enseignants.length === 1 && mb.interros === 3 && mb.relances === 1 && mb.retour === true && mb.lecon === 1 && mb.pack === 1, 'usage par enseignant ; une interro sans élève ne compte pas', pil);
    t(!sans.ok && sans.code === 401, 'ces chiffres exigent la clé du centre', sans);

    console.log('\n7. Garde-fous');
    const fi = path.join(EV, 'ens_' + crypto.createHash('sha256').update('va_p').digest('hex').slice(0, 24) + '.json');
    j = lireJ(fi); while (j.evals.filter((x) => x.type === 'interro').length < 19) j.evals.push({ jeton: 'x', cree: now, type: 'interro' }); ecrJ(fi, j);
    const deux = await Promise.all([1, 2, 3].map(() => ev({ action: 'interro_creer', token: P, lecons: ['3e-maths-offerte'], questions: 5 })));
    t(deux.filter((x) => x.ok).length === 1 && deux.filter((x) => x.raison === 'quota_interro').length === 2, 'quota : trois créations simultanées pour une place, une seule passe', deux.map((x) => x.raison || 'ok'));
    r = await ev({ action: 'droits', token: P });
    t(r.restant === 2 && r.interrosRestant === 0, 'les interros n\'entament pas les évaluations', r);
    let refus = 0; for (let i = 0; i < 15; i++) { r = await ev({ action: 'interro_apercu', token: P, id: '3e-maths-thales' }); if (r.raison === 'apercus_jour') refus++; }
    t(refus === 1, 'aperçus bornés à 15 par jour sans formule', refus);
    t(![401, 403, 429, 500].some((c) => codes.has(c)), 'aucune réponse 401/403/429/500 — vues : ' + [...codes].join(','));
  } catch (e) { t(false, 'exception : ' + (e && e.stack || e)); } finally { srvs.forEach((x) => x.kill()); try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) { /* Windows garde un fichier ouvert */ } }
  console.log(`\n${ok} contrôle(s) au vert, ${ko} au rouge.`);
  process.exit(ko ? 1 : 0);
})();
