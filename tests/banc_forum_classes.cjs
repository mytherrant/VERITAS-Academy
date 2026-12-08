/* ============================================================================
   VÉRITAS — Chaque élève écrit-il dans SA classe virtuelle ?
   ----------------------------------------------------------------------------
   L'inscription range le niveau (« Terminale », « 1ère ») et, à part, la
   filière (« C », « A1 ») ; les classes virtuelles s'appellent « Tle C »,
   « 1ère A ». api/student_data.php comparait les noms à l'identique : un élève
   de 1ère ou de Terminale était refusé (403) dans sa propre classe, et les
   séries C et D n'avaient pas de classe du tout (11/11/2026).

   Ce banc lève un vrai serveur (php -S) sur une copie de api/ et vérifie :
   la Tle C, la 1ère A1 et la 3ème écrivent dans leur classe ; la Tle C
   publiée seulement côté client reste utilisable ; personne n'écrit dans une
   classe sœur (Tle D ≠ Tle C, Tle C ≠ Tle A) ; l'annonce reste aux enseignants.
   19/11/2026 : un rôle « enseignant » DÉCLARÉ à l'inscription n'ouvre plus le
   forum des autres classes ni les annonces ; seul l'enseignant marqué
   « équipe » par l'admin les garde (vrt_compte_equipe).
   03/12/2026 : un devoir du forum porte une heure limite que le SERVEUR fait
   respecter (ouverture, échéance, retard accepté et marqué), et les remises
   restent privées tant que la remise est possible ; l'action « submit »
   vérifie le devoir, la classe et la date limite.

   Lancer :  node tests/banc_forum_classes.cjs
   ========================================================================== */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawn } = require('child_process');

const RACINE = path.resolve(__dirname, '..');
const PORT = 19000 + Math.floor(Math.random() * 900);
const URL = `http://127.0.0.1:${PORT}/api/student_data.php`;

let ok = 0, ko = 0;
const t = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); c ? ok++ : ko++; };
const s256 = (pwd, user) => 'S256$' + crypto.createHash('sha256').update(pwd + '$' + user + '$2026').digest('hex');

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vrt-forum-'));
const WWW = path.join(dir, 'www');
fs.mkdirSync(path.join(WWW, 'api', 'data'), { recursive: true });
fs.mkdirSync(path.join(WWW, 'data'), { recursive: true });
for (const f of fs.readdirSync(path.join(RACINE, 'api'))) {
  if (/\.php$/.test(f) && f !== 'payment_config.php' && f !== 'config.php') fs.copyFileSync(path.join(RACINE, 'api', f), path.join(WWW, 'api', f));
}
fs.writeFileSync(path.join(WWW, 'api', 'payment_config.php'), `<?php
define('VRT_HMAC_KEY', 'cle-hmac-de-banc-0123456789-suffisamment-longue');
define('API_SECRET', 'secret-banc');
`);

// Les classes publiées par l'administration : les 7 classes par défaut, sans série scientifique.
const salons = (k) => [
  { id: 'ch_gen_' + k, nom: 'Général' }, { id: 'ch_ann_' + k, nom: 'Annonces', teacherOnly: true },
  { id: 'ch_fr_' + k, nom: 'Français' }, { id: 'ch_math_' + k, nom: 'Mathématiques' }, { id: 'ch_sc_' + k, nom: 'Sciences' }
];
const classe = (nom) => { const k = nom.replace(/[^a-z0-9]/gi, '').toLowerCase(); return { id: 'cls_' + k, nom, channels: salons(k), membres: [] }; };
const DBJ = {
  // Fiche du centre pour l'élève de 3ème : c'est elle, pas le compte, qui donne la classe d'un devoir.
  students: [{ id: 'va_3e', nom: 'TROIS', pre: 'Ième', cls: '3ème' }], grades: [], absences: [], payments: [], submissions: [], studentAccounts: [],
  devoirs: [
    { id: 'dv_ok', cls: '3ème', titre: 'Exercices', dateLimit: new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10) },
    { id: 'dv_4e', cls: '4ème', titre: 'Autre classe', dateLimit: new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10) },
    { id: 'dv_tard', cls: '3ème', titre: 'Passé', dateLimit: new Date(Date.now() - 3 * 86400000).toISOString().slice(0, 10) },
    { id: 'dv_fr', cls: '3ème', titre: 'Date à la française', dateLimit: new Date(Date.now() - 3 * 86400000).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }) }
  ],
  classrooms: ['6ème', '5ème', '4ème', '3ème', '2nde', '1ère A', 'Tle A'].map(classe),
  forumPosts: [],
  visitorAccounts: [
    { id: 'va_tc', user: 'tle.c', pwd: s256('motdepasse', 'tle.c'), cls: 'Terminale', serie: 'C' },
    { id: 'va_td', user: 'tle.d', pwd: s256('motdepasse', 'tle.d'), cls: 'Terminale', serie: 'D' },
    { id: 'va_pa', user: 'pre.a1', pwd: s256('motdepasse', 'pre.a1'), cls: '1ère', serie: 'A1' },
    { id: 'va_3e', user: 'troisieme', pwd: s256('motdepasse', 'troisieme'), cls: '3ème' },
    { id: 'va_3b', user: 'troisieme.b', pwd: s256('motdepasse', 'troisieme.b'), cls: '3ème' },
    { id: 'va_pd', user: 'prof.declare', pwd: s256('motdepasse', 'prof.declare'), role: 'enseignant', isTeacher: true },
    { id: 'va_pe', user: 'prof.equipe', pwd: s256('motdepasse', 'prof.equipe'), role: 'enseignant', isTeacher: true, equipe: true }
  ],
  elearning: { contenus: [] }
};
fs.writeFileSync(path.join(WWW, 'data', 'veritas_db.json'), JSON.stringify(DBJ));

const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WWW], { stdio: 'ignore' });
const post = async (b) => {
  const r = await fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
  let j = null; try { j = await r.json(); } catch (e) {}
  return { code: r.status, j };
};
const jeton = async (login) => { const r = await post({ action: 'fetch', login, password: 'motdepasse' }); return r.j && r.j.token; };
const ecrire = (token, classroomId, channelId) => post({ action: 'forum_post', token, payload: { classroomId, channelId, contenu: 'Bonjour la classe' } });
const FDB = path.join(WWW, 'data', 'veritas_db.json');
const changerPost = (id, fn) => { const d = JSON.parse(fs.readFileSync(FDB, 'utf8')); fn(d.forumPosts.find(p => p.id === id)); fs.writeFileSync(FDB, JSON.stringify(d)); };
const dla = (ts) => new Date((ts + 3600) * 1000).toISOString().slice(0, 16);   // « YYYY-MM-DDTHH:MM » à Douala
const maintenant = () => Math.floor(Date.now() / 1000);
const devoir = (token, extra) => post({ action: 'forum_post', token, payload: Object.assign({ classroomId: 'cls_3me', channelId: 'ch_gen_3me', type: 'devoir', titre: 'Devoir', contenu: 'Faire les exercices 1 à 4' }, extra || {}) });
const rendre = (token, replyTo, contenu) => post({ action: 'forum_post', token, payload: { classroomId: 'cls_3me', channelId: 'ch_gen_3me', contenu: contenu || 'Ma copie', replyTo } });
const fil = async (token, id) => { const r = await post({ action: 'forum_fetch', token, payload: {} }); return ((r.j && r.j.posts) || []).find(p => p.id === id); };
const classes = async (token) => { const r = await post({ action: 'forum_fetch', token, payload: {} }); return (r.j && r.j.classrooms) || []; };

(async () => {
  for (let i = 0; i < 50; i++) { try { await fetch(URL); break; } catch (e) { await new Promise(r => setTimeout(r, 100)); } }
  try {
    const tc = await jeton('tle.c'), td = await jeton('tle.d'), pa = await jeton('pre.a1'), e3 = await jeton('troisieme');
    t(!!(tc && td && pa && e3), 'les quatre comptes se connectent');

    console.log('\n1. Terminale + filière C → Tle C (classe ajoutée côté client, pas encore publiée)');
    t((await classes(tc)).indexOf('cls_tlec') >= 0, 'forum_fetch annonce la Tle C');
    let r = await ecrire(tc, 'cls_tlec', 'ch_gen_tlec');
    t(r.code === 200 && r.j && r.j.ok, 'un message dans « Général » de la Tle C passe');
    r = await ecrire(tc, 'cls_tlec', 'ch_svt_tlec');
    t(r.code === 200 && r.j && r.j.ok, '… et dans le salon SVT des séries scientifiques');
    r = await ecrire(tc, 'cls_tlea', 'ch_gen_tlea');
    t(r.code === 403, 'pas dans la Tle A (classe sœur)');
    r = await ecrire(tc, 'cls_tlec', 'ch_ann_tlec');
    t(r.code === 403, 'les annonces restent aux enseignants');

    console.log('\n2. Terminale + filière D → jamais la Tle C');
    r = await ecrire(td, 'cls_tlec', 'ch_gen_tlec');
    t(r.code === 403, 'une Tle D n’écrit pas dans la Tle C');
    t((await classes(td)).indexOf('cls_tled') >= 0, 'elle a sa Tle D');

    console.log('\n3. 1ère + filière A1 → 1ère A (classe publiée)');
    t((await classes(pa)).indexOf('cls_1rea') >= 0, 'forum_fetch annonce la 1ère A');
    r = await ecrire(pa, 'cls_1rea', 'ch_gen_1rea');
    t(r.code === 200 && r.j && r.j.ok, 'le message passe (403 avant le correctif)');

    console.log('\n4. Collège : inchangé');
    r = await ecrire(e3, 'cls_3me', 'ch_gen_3me');
    t(r.code === 200 && r.j && r.j.ok, 'la 3ème écrit dans la 3ème');
    r = await ecrire(e3, 'cls_4me', 'ch_gen_4me');
    t(r.code === 403, '… et pas dans la 4ème');

    console.log('\n5. Enseignants : déclaré ≠ équipe du centre');
    const pd = await jeton('prof.declare'), pe = await jeton('prof.equipe');
    t(!!(pd && pe), 'les deux enseignants se connectent');
    r = await ecrire(pd, 'cls_3me', 'ch_gen_3me');
    t(r.code === 403, 'un rôle « enseignant » déclaré n’écrit pas dans la 3ème');
    r = await ecrire(pd, 'cls_3me', 'ch_ann_3me');
    t(r.code === 403, '… ni dans ses annonces');
    r = await ecrire(pe, 'cls_3me', 'ch_ann_3me');
    t(r.code === 200 && r.j && r.j.ok, 'l’enseignant de l’équipe publie une annonce en 3ème');
    r = await ecrire(pe, 'cls_tlea', 'ch_gen_tlea');
    t(r.code === 200 && r.j && r.j.ok, '… et écrit dans la Tle A');

    console.log('\n6. Devoirs du forum : l\'heure limite est tenue par le serveur');
    const e3b = await jeton('troisieme.b');
    r = await devoir(pe, {});
    t(r.code === 400, 'un devoir sans heure limite est refusé');
    r = await devoir(pe, { echeance: dla(maintenant() - 600) });
    t(r.code === 400, 'un devoir dont l\'heure limite est passée est refusé');
    r = await devoir(pe, { echeance: '2026-02-30T18:00' });
    t(r.code === 400, 'une date impossible est refusée');
    r = await devoir(e3, { echeance: dla(maintenant() + 86400) });
    t(r.code === 403 || (r.j && r.j.post && r.j.post.type !== 'devoir'), 'un élève ne publie pas de devoir');
    r = await devoir(pe, { echeance: dla(maintenant() + 2 * 86400), retardAccepte: false });
    const D1 = r.j && r.j.post && r.j.post.id;
    t(r.code === 200 && D1 && r.j.post.echeance > maintenant(), 'devoir publié avec son heure limite (entier Unix)');
    r = await devoir(pe, { echeance: dla(maintenant() + 3 * 86400), ouverture: dla(maintenant() + 86400) });
    const D2 = r.j && r.j.post && r.j.post.id;
    t(r.code === 200 && D2, 'devoir avec ouverture différée publié');
    r = await rendre(e3, D2);
    t(r.code === 423, 'avant l\'ouverture, la remise est refusée');
    r = await rendre(e3, D1, 'Copie de A');
    t(r.code === 200, 'avant l\'heure limite, l\'élève rend son devoir');
    r = await rendre(e3b, D1, 'Copie de B');
    t(r.code === 200 && r.j.post.replies.length === 1 && r.j.post.replies[0].contenu === 'Copie de B', 'la réponse renvoyée à B ne contient que SA copie');
    let p1 = await fil(e3, D1);
    t(p1 && p1.replies.length === 1 && p1.replies[0].contenu === 'Copie de A' && p1.nbRemises === 2, 'A ne voit pas la copie de B (mais le nombre de remises)');
    p1 = await fil(pe, D1);
    t(p1 && p1.replies.length === 2, 'l\'enseignant voit les deux copies');
    changerPost(D1, p => { p.echeance = maintenant() - 120; });
    r = await rendre(e3b, D1, 'Trop tard');
    t(r.code === 423 && /close/i.test((r.j && r.j.error) || ''), 'après l\'heure limite, la remise est refusée (423)');
    const ridA = (await fil(e3, D1)).replies.find(x => x.contenu === 'Copie de A').id;
    r = await post({ action: 'forum_delete', token: e3, payload: { postId: D1, replyId: ridA } });
    t(r.code === 423, 'après l\'heure limite, l\'élève ne retire plus sa copie');
    p1 = await fil(e3, D1);
    t(p1 && p1.replies.length === 2, 'remise close : les copies deviennent visibles à la classe');
    changerPost(D1, p => { p.retardAccepte = true; });
    r = await rendre(e3b, D1, 'En retard');
    const rt = r.j && r.j.post && r.j.post.replies.find(x => x.contenu === 'En retard');
    t(r.code === 200 && rt && rt.retard === true && rt.retardMin >= 2, 'retard accepté : la remise passe, marquée en retard');
    p1 = await fil(e3, D1);
    t(p1 && p1.replies.every(x => x.auteurId !== 'va_3b'), 'retard accepté : les copies redeviennent privées');
    r = await post({ action: 'forum_echeance', token: e3, payload: { postId: D1, echeance: dla(maintenant() + 86400) } });
    t(r.code === 403, 'un élève ne déplace pas l\'heure limite');
    r = await post({ action: 'forum_echeance', token: pe, payload: { postId: D1, echeance: dla(maintenant() + 86400), retardAccepte: false } });
    t(r.code === 200 && r.j.post.echeance > maintenant() && r.j.post.retardAccepte === false, 'l\'enseignant prolonge l\'heure limite');
    r = await rendre(e3b, D1, 'Après prolongation');
    t(r.code === 200 && !r.j.post.replies.find(x => x.contenu === 'Après prolongation').retard, 'après prolongation, la remise passe à l\'heure');

    console.log('\n7. Devoirs classiques (submit) : devoir, classe, date limite');
    // Le banc a déjà fait ~40 écritures cette minute depuis 127.0.0.1 : plafond anti-bourrage (40/min) remis à zéro.
    for (const x of fs.readdirSync(path.join(WWW, 'api', 'data', '_rate'))) if (/^stud_/.test(x)) fs.unlinkSync(path.join(WWW, 'api', 'data', '_rate', x));
    r = await post({ action: 'submit', token: e3, payload: { dvid: 'dv_ok', texte: 'ok' } });
    t(r.code === 200 && r.j.ok, 'devoir de sa classe, dans les temps : remis');
    r = await post({ action: 'submit', token: e3, payload: { dvid: 'dv_4e', texte: 'x' } });
    t(r.code === 403, 'devoir d\'une autre classe : refusé');
    r = await post({ action: 'submit', token: e3, payload: { dvid: 'dv_tard', texte: 'x' } });
    t(r.code === 423, 'date limite passée : refusé');
    r = await post({ action: 'submit', token: e3, payload: { dvid: 'inconnu', texte: 'x' } });
    t(r.code === 404, 'devoir inconnu : refusé');
    r = await post({ action: 'submit', token: e3, payload: { dvid: 'dv_fr', texte: 'x' } });
    t(r.code === 423, 'date limite écrite « jj/mm/aaaa », passée : refusé aussi');
    r = await post({ action: 'submit', token: e3b, payload: { dvid: 'dv_ok', texte: 'x' } });
    t(r.code === 403, 'élève sans fiche du centre (classe seulement déclarée) : refusé');
  } finally {
    srv.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  }
  console.log(`\n${ok} contrôle(s) au vert, ${ko} au rouge.`);
  process.exit(ko ? 1 : 0);
})();
