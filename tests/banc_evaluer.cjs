/* ============================================================================
   VÉRITAS — L'évaluation par lien tient-elle une vraie classe ? (03/12/2026)
   ----------------------------------------------------------------------------
   Un enseignant publie une épreuve VÉRITAS en un lien envoyé par WhatsApp ;
   ses élèves composent depuis chez eux, AVEC OU SANS COMPTE. Ce banc lève un
   vrai serveur (php -S) sur une copie de api/ + e.php, avec deux épreuves de
   banc (une séquentielle dont la suite est protégée, une annale), et vérifie :

   1. 40 élèves SANS COMPTE depuis la MÊME IP (une salle, un wifi) : aucune
      réponse 401/403/429 — LWS bannit une IP à 6 refus par minute ;
   2. une copie par élève ; reprise sur un autre appareil par le code ;
   3. sauvegarde, remise, remise DIFFÉRÉE (réseau coupé) et fin du temps ;
   4. photos (signature JPEG/PNG vérifiée, faux fichier refusé) ;
   5. le corrigé ne sort JAMAIS avant l'échéance (ni par l'élève, ni par l'aperçu
      WhatsApp) ; il sort après la clôture si l'enseignant l'a permis ;
   6. suivi, absents de la liste d'appel, notation, bilan de l'élève ;
   7. quota d'essai (2 évaluations) ; « pas encore ouverte » avant l'ouverture ;
   8. forum : la carte posée dans la classe privée survit à une synchro admin
      (PUT de db.php), le fil est verrouillé aux élèves pendant l'épreuve,
      l'enseignant n'a ses droits que dans SA classe.

   Lancer :  node tests/banc_evaluer.cjs
   ========================================================================== */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { spawn } = require('child_process');

const RACINE = path.resolve(__dirname, '..');
const PORT = 19000 + Math.floor(Math.random() * 900);
const BASE = `http://127.0.0.1:${PORT}`;
const SECRET = 'secret-banc-evaluer';

let ok = 0, ko = 0;
const t = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); c ? ok++ : ko++; };
const s256 = (pwd, user) => 'S256$' + crypto.createHash('sha256').update(pwd + '$' + user + '$2026').digest('hex');

/* ── Le bac : api/ + e.php + deux épreuves de banc ───────────────────────── */
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vrt-evaluer-'));
const WWW = path.join(dir, 'www');
fs.mkdirSync(path.join(WWW, 'api', 'data'), { recursive: true });
fs.mkdirSync(path.join(WWW, 'data'), { recursive: true });
for (const f of fs.readdirSync(path.join(RACINE, 'api'))) {
  if (/\.php$/.test(f) && f !== 'payment_config.php' && f !== 'config.php' && f !== '_evaluer_catalogue.php') fs.copyFileSync(path.join(RACINE, 'api', f), path.join(WWW, 'api', f));
}
fs.copyFileSync(path.join(RACINE, 'e.php'), path.join(WWW, 'e.php'));
fs.writeFileSync(path.join(WWW, 'api', 'payment_config.php'), `<?php
define('VRT_HMAC_KEY', 'cle-hmac-de-banc-0123456789-suffisamment-longue');
define('API_SECRET', ${JSON.stringify(SECRET)});
`);
fs.writeFileSync(path.join(WWW, 'api', '_evaluer_catalogue.php'), `<?php return [
  'banc-seq' => ['t' => 'sequentielle', 'ti' => 'Mathématiques, 3e : épreuve de banc', 'c' => '3e', 'cs' => '3e', 'm' => 'Mathématiques', 'ms' => 'maths',
    's' => 2, 'tr' => 1, 'n' => 0, 'min' => 60, 'meta' => '', 'u' => '/ressources/sequentielles/banc-seq.html', 'pub' => false, 'suite' => true,
    'l' => [['id' => 'VRT_L_M3_04', 't' => 'Théorème de Thalès']]],
  'banc-annale' => ['t' => 'annale', 'ti' => 'Mathématiques, BEPC 2019', 'c' => '3e', 'cs' => '3e', 'm' => 'Mathématiques', 'ms' => 'maths',
    's' => 0, 'tr' => 0, 'n' => 0, 'min' => 120, 'meta' => '', 'u' => '/ressources/annales/banc-annale.html', 'pub' => true, 'suite' => false, 'l' => []],
];`);
fs.mkdirSync(path.join(WWW, 'ressources', 'sequentielles'), { recursive: true });
fs.mkdirSync(path.join(WWW, 'ressources', 'annales'), { recursive: true });
fs.mkdirSync(path.join(WWW, 'uploads', 'protected', 'apprendre'), { recursive: true });
fs.writeFileSync(path.join(WWW, 'ressources', 'sequentielles', 'banc-seq.html'),
  '<html><body><div class="ax-sujet"><p>Consignes générales.</p><h3>Exercice 1 (8 points)</h3><p>Énoncé ZEBRE_SECRET un.</p></div></body></html>');
fs.writeFileSync(path.join(WWW, 'uploads', 'protected', 'apprendre', 'banc-seq.json'), JSON.stringify({
  sujet: '<h3>Exercice 2 (12 points)</h3><p>Énoncé deux, protégé.</p>',
  corrige: '<h3>Exercice 1</h3><p>CORRIGE_TOP_SECRET un.</p><h3>Exercice 2</h3><p>CORRIGE_TOP_SECRET deux.</p>'
}));
fs.writeFileSync(path.join(WWW, 'ressources', 'annales', 'banc-annale.html'),
  '<html><body><div class="ax-sujet"><h3>Exercice 1 (20 points)</h3><p>Annale.</p></div><div class="ax-corrige"><h3>Exercice 1</h3><p>Corrigé public.</p></div></body></html>');

const DBJ = {
  school: { nom: 'VÉRITAS' }, students: [], studentAccounts: [], grades: [], absences: [], payments: [], devoirs: [], submissions: [],
  classrooms: [], forumPosts: [], elearning: { contenus: [] }, lastModified: 1000,
  visitorAccounts: [
    { id: 'va_prof', user: 'prof.pro', nom: 'MBALLA', pre: 'Rose', pwd: s256('motdepasse', 'prof.pro'), role: 'enseignant', isTeacher: true, equipe: true },
    { id: 'va_essai', user: 'prof.essai', nom: 'ESSAI', pre: 'Jean', pwd: s256('motdepasse', 'prof.essai'), role: 'enseignant', isTeacher: true },
    { id: 'va_prof2', user: 'prof.autre', nom: 'NGO', pre: 'Paul', pwd: s256('motdepasse', 'prof.autre'), role: 'enseignant', isTeacher: true },
    { id: 'va_el', user: 'eleve.compte', nom: 'ATANGANA', pre: 'Luc', pwd: s256('motdepasse', 'eleve.compte'), cls: '3ème' }
  ]
};
fs.writeFileSync(path.join(WWW, 'data', 'veritas_db.json'), JSON.stringify(DBJ));
const EVDIR = path.join(WWW, 'api', 'data', 'evaluer');

const srv = spawn('php', ['-S', `127.0.0.1:${PORT}`, '-t', WWW], { cwd: WWW, stdio: 'ignore' });
const codes = [];   // tous les statuts HTTP vus côté élève : aucun 401/403/429 attendu
const ev = async (b) => {
  const r = await fetch(BASE + '/api/evaluer.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
  codes.push(r.status);
  let j = null; try { j = await r.json(); } catch (e) {}
  return j || { ok: false, raison: 'illisible_' + r.status };
};
const sd = async (b) => {
  const r = await fetch(BASE + '/api/student_data.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
  let j = null; try { j = await r.json(); } catch (e) {}
  return { code: r.status, j };
};
const JPEG = 'data:image/jpeg;base64,' + Buffer.concat([Buffer.from([0xFF, 0xD8, 0xFF, 0xE0]), Buffer.alloc(600, 7)]).toString('base64');
const FAUX = 'data:image/jpeg;base64,' + Buffer.from('<?php echo 1; ?>'.repeat(30)).toString('base64');
const lireJ = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

(async () => {
  for (let i = 0; i < 60; i++) { try { await fetch(BASE + '/e.php'); break; } catch (e) { await new Promise(r => setTimeout(r, 120)); } }
  try {
    console.log('\nPréparation : l\'enseignant se connecte, crée sa classe');
    let r = await ev({ action: 'connexion', login: 'prof.pro', password: 'motdepasse' });
    const P = r.token; t(r.ok && !!P && r.enseignant, 'connexion de l\'enseignante (équipe)');

    console.log('\n7 bis. Essai gratuit : annales seulement (le rôle « enseignant » se déclare librement)');
    r = await ev({ action: 'connexion', login: 'prof.essai', password: 'motdepasse' });
    const PE = r.token;
    r = await ev({ action: 'droits', token: PE });
    t(r.ok && r.droits.essai && r.restant === 2, 'droits : essai, 2 évaluations');
    r = await ev({ action: 'apercu', token: PE, id: 'banc-seq' });
    t(!r.ok && r.raison === 'formule_prof', 'essai : pas d\'aperçu (ni corrigé) d\'une séquentielle payante');
    r = await ev({ action: 'creer', token: PE, epreuves: ['banc-seq'] });
    t(!r.ok && r.raison === 'formule_prof', 'essai : pas de publication d\'une séquentielle');
    r = await ev({ action: 'catalogue', token: PE });
    t(r.ok && r.epreuves.find(e => e.id === 'banc-seq').verrou === true && r.epreuves.find(e => e.id === 'banc-annale').verrou === false, 'catalogue : séquentielle marquée « formule Prof »');
    r = await ev({ action: 'creer', token: PE, epreuves: ['banc-annale'] });
    const r2 = await ev({ action: 'creer', token: PE, epreuves: ['banc-annale'] });
    t(r.ok && r2.ok, 'essai : deux annales publiées');
    r = await ev({ action: 'creer', token: PE, epreuves: ['banc-annale'] });
    t(!r.ok && r.raison === 'quota', 'quota d\'essai : la 3e évaluation est refusée');
    r = await ev({ action: 'apercu', token: P, id: 'banc-seq' });
    t(r.ok && r.zones.length === 2 && r.baremeDetecte === 20, 'aperçu : 1re partie publique + suite protégée = 2 zones, 20 points');
    r = await ev({ action: 'classe_creer', token: P, nom: '3e B', liste: 'ABENA Marie ; M001\nABSENT Total ; M999' });
    const CL = r.classe; t(r.ok && /^clp_/.test(CL.id) && CL.code.length === 6 && CL.liste.length === 2, 'classe privée créée, code à 6 caractères, liste d\'appel');

    console.log('\n7. « Pas encore ouverte » avant l\'ouverture');
    const dans1h = Date.now() + 3600e3;
    r = await ev({ action: 'creer', token: P, epreuves: ['banc-seq'], ouverture: dans1h, echeance: dans1h + 86400e3, duree: 60 });
    const JF = r.jeton; t(r.ok && JF.length === 16, 'évaluation future publiée');
    r = await ev({ action: 'commencer', jeton: JF, nom: 'TÔT', pre: 'Trop' });
    t(!r.ok && r.raison === 'pas_ouverte', 'commencer avant l\'ouverture → pas_ouverte');

    console.log('\nL\'évaluation de la classe (corrigé montré après l\'échéance)');
    r = await ev({ action: 'creer', token: P, epreuves: ['banc-seq'], duree: 60, echeance: Date.now() + 2 * 86400e3, classeId: CL.id,
      corrigePublic: true, bareme: 20, consignes: 'Rédigez proprement.' });
    const J = r.jeton; t(r.ok && r.forum === true, 'publiée, carte posée dans le forum de la classe');

    console.log('\n5. L\'aperçu WhatsApp (e.php) ne montre ni sujet ni corrigé');
    const page = await (await fetch(BASE + '/e.php?j=' + J)).text();
    t(/property="og:title" content="Évaluation de mathématiques · 3e B"/.test(page), 'og:title porte la matière et la classe');
    t(/Sans compte : ton nom suffit/.test(page), 'og:description annonce : sans compte');
    t(!/ZEBRE_SECRET|CORRIGE_TOP_SECRET/.test(page), 'aucun mot du sujet ni du corrigé dans la page');

    console.log('\n1. 40 élèves sans compte, même IP');
    const eleves = [];
    for (let i = 1; i <= 40; i++) {
      r = await ev({ action: 'commencer', jeton: J, nom: 'ELEVE' + i, pre: 'Prénom' + i });
      if (r.ok) eleves.push({ cid: r.cid, code: r.code, nom: 'ELEVE' + i, pre: 'Prénom' + i, zones: r.zones });
    }
    t(eleves.length === 40, '40 copies ouvertes');
    t(eleves.every(e => e.zones.length === 2 && !JSON.stringify(e.zones).includes('CORRIGE_TOP_SECRET')), 'chacun reçoit 2 zones, jamais le corrigé');
    let sauves = 0;
    for (const e of eleves) { r = await ev({ action: 'sauver', jeton: J, cid: e.cid, code: e.code, reponses: { z1: 'AB = 4 cm', z2: 'x = 3' }, sorties: 1 }); if (r.ok) sauves++; }
    t(sauves === 40, '40 sauvegardes');
    let remises = 0;
    for (const e of eleves.slice(0, 30)) { r = await ev({ action: 'remettre', jeton: J, cid: e.cid, code: e.code, reponses: { z1: 'AB = 4 cm' } }); if (r.ok && r.mode === 'eleve') remises++; }
    t(remises === 30, '30 remises par les élèves');
    t(!codes.some(c => c === 401 || c === 403 || c === 429), 'aucune réponse 401/403/429 (pas de bannissement LWS) — statuts vus : ' + [...new Set(codes)].join(','));

    console.log('\n2. Une copie par élève, reprise par le code');
    r = await ev({ action: 'commencer', jeton: J, nom: 'eleve1', pre: 'PRÉNOM1' });
    t(!r.ok && r.raison === 'deja_commence', 'même nom (casse, accents) → deja_commence');
    const e35 = eleves[34];
    r = await ev({ action: 'reprendre', jeton: J, nom: e35.nom, pre: e35.pre, code: 'XXXXXX' });
    t(!r.ok && r.raison === 'code_faux', 'reprise avec un mauvais code → refusée');
    r = await ev({ action: 'reprendre', jeton: J, nom: e35.nom, pre: e35.pre, code: e35.code.toLowerCase() });
    t(r.ok && r.cid === e35.cid && r.reponses.z1 === 'AB = 4 cm', 'reprise avec le code (minuscules acceptées) : réponses retrouvées');
    r = await ev({ action: 'remettre', jeton: J, cid: eleves[0].cid, code: eleves[0].code });
    t(!r.ok && r.raison === 'deja_remise', 'une copie remise ne se remet pas deux fois');

    console.log('\n4. Photos');
    r = await ev({ action: 'photo', jeton: J, cid: e35.cid, code: e35.code, k: 'z2', data: JPEG });
    t(r.ok && /^z2_.+\.jpg$/.test(r.f), 'photo JPEG acceptée');
    const fPhoto = r.f;
    r = await ev({ action: 'photo', jeton: J, cid: e35.cid, code: e35.code, k: 'z2', data: FAUX });
    t(!r.ok && r.raison === 'photo_format', 'faux JPEG (contenu PHP) refusé');
    r = await ev({ action: 'photo', jeton: J, cid: e35.cid, code: e35.code, k: 'z9', data: JPEG });
    t(!r.ok && r.raison === 'zone', 'zone inconnue refusée');
    const img = await fetch(BASE + '/api/evaluer.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'photo_voir', token: P, jeton: J, cid: e35.cid, f: fPhoto }) });
    t(img.headers.get('content-type') === 'image/jpeg' && (await img.arrayBuffer()).byteLength === 604, 'l\'enseignant voit la photo');
    t(!fs.existsSync(path.join(WWW, 'api', 'data', 'evaluer', 'ev_' + J, fPhoto)) && fs.existsSync(path.join(WWW, 'uploads', 'protected', 'evaluer', J, e35.cid, fPhoto)), 'la photo est rangée sous uploads/protected');

    const e34 = eleves[33];
    await Promise.all([
      ev({ action: 'photo', jeton: J, cid: e34.cid, code: e34.code, k: 'z1', data: JPEG }),
      ...Array.from({ length: 6 }, () => ev({ action: 'sauver', jeton: J, cid: e34.cid, code: e34.code, reponses: { z1: 'en même temps' } }))
    ]);
    const c34 = lireJ(path.join(EVDIR, 'ev_' + J, 'c_' + e34.cid + '.json'));
    t((c34.photos.z1 || []).length === 1, 'photo envoyée pendant l\'autosauvegarde : conservée (copie sous verrou)');

    console.log('\n3. Fin du temps et remise différée');
    const e36 = eleves[35], f36 = path.join(EVDIR, 'ev_' + J, 'c_' + e36.cid + '.json');
    let c = lireJ(f36); c.fin = Math.floor(Date.now() / 1000) - 600; fs.writeFileSync(f36, JSON.stringify(c));
    r = await ev({ action: 'sauver', jeton: J, cid: e36.cid, code: e36.code, reponses: { z1: 'trop tard' } });
    t(!r.ok && r.raison === 'temps_ecoule', 'sauvegarde après fin + 2 min → temps_ecoule');
    r = await ev({ action: 'remettre', jeton: J, cid: e36.cid, code: e36.code, reponses: { z1: 'écrit hors ligne' }, remiseLocale: c.fin });
    t(r.ok && r.mode === 'differee', 'remise après coupure réseau → reçue, marquée « différée »');

    r = await ev({ action: 'commencer', jeton: J, nom: 'VICTIME', pre: 'Usurpée' });
    const usurpe = r.cid;
    r = await ev({ action: 'copie_supprimer', token: P, jeton: J, cid: usurpe });
    const r3 = await ev({ action: 'commencer', jeton: J, nom: 'VICTIME', pre: 'Usurpée' });
    t(r.ok && r3.ok && r3.cid !== usurpe, 'copie usurpée retirée : la vraie élève recommence sous son nom');
    await ev({ action: 'copie_supprimer', token: P, jeton: J, cid: r3.cid });

    console.log('\n8. Forum de la classe');
    r = await ev({ action: 'connexion', login: 'eleve.compte', password: 'motdepasse' });
    const E = r.token; t(r.ok && !!E, 'l\'élève à compte se connecte');
    r = await ev({ action: 'classe_rejoindre', token: E, code: CL.code.toLowerCase() });
    t(r.ok && r.classe.id === CL.id, 'il rejoint la classe par son code');
    let f = await sd({ action: 'forum_fetch', token: E, payload: {} });
    const carte = f.j && (f.j.posts || []).find(p => p.type === 'evaluation' && p.evalJeton === J);
    t(f.j && f.j.ok && (f.j.classesPrivees || []).some(x => x.id === CL.id) && !!carte, 'forum_fetch : la classe privée et la carte d\'évaluation');
    t(carte && carte.fichierUrl === '/e/' + J, 'la carte porte le lien /e/<jeton>');
    const k = CL.id.slice(4);
    f = await sd({ action: 'forum_post', token: E, payload: { classroomId: CL.id, channelId: 'ch_eval_' + k, contenu: 'Réponse ?', replyTo: carte.id } });
    t(f.code === 423, 'fil verrouillé aux élèves pendant l\'épreuve (423)');
    f = await sd({ action: 'forum_post', token: E, payload: { classroomId: CL.id, channelId: 'ch_gen_' + k, contenu: 'Bonjour madame' } });
    t(f.code === 200 && f.j.ok, 'l\'élève écrit dans « Général » de la classe');
    f = await sd({ action: 'forum_post', token: E, payload: { classroomId: CL.id, channelId: 'ch_ann_' + k, contenu: 'Annonce pirate' } });
    t(f.code === 403, 'pas d\'annonce par un élève');
    f = await sd({ action: 'forum_post', token: P, payload: { classroomId: CL.id, channelId: 'ch_ann_' + k, titre: 'Rappel', contenu: 'Composez avant vendredi', type: 'annonce' } });
    t(f.code === 200 && f.j.ok && f.j.post && f.j.post.auteurType === 'enseignant', 'l\'enseignante publie une annonce dans SA classe');
    f = await sd({ action: 'forum_post', token: P, payload: { classroomId: 'cls_3me', channelId: 'ch_ann_3me', contenu: 'Hors de ma classe' } });
    t(f.code === 403, '… mais pas dans les classes de la plateforme');
    r = await ev({ action: 'connexion', login: 'prof.autre', password: 'motdepasse' });
    const P2 = r.token;
    r = await ev({ action: 'suivi', token: P2, jeton: J });
    t(!r.ok && r.raison === 'introuvable', 'un autre enseignant ne voit pas les copies');
    const put = await fetch(BASE + '/api/db.php', { method: 'PUT', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + SECRET },
      body: JSON.stringify(Object.assign({}, DBJ, { forumPosts: [], lastModified: Date.now() })) });
    const base = lireJ(path.join(WWW, 'data', 'veritas_db.json'));
    t(put.status === 200 && (base.forumPosts || []).some(p => p.evalJeton === J), 'la carte survit à une synchro admin (PUT db.php, forumPosts vide)');

    console.log('\n6. Suivi, notation, bilan ; 5. corrigé après l\'échéance seulement');
    r = await ev({ action: 'commencer', jeton: J, token: E });
    t(r.ok, 'l\'élève à compte compose (identité tirée du compte)');
    r = await ev({ action: 'suivi', token: P, jeton: J });
    t(r.ok && r.copies.length === 41 && r.copies.filter(x => x.etat !== 'en_cours').length === 31, 'suivi : 41 copies, 31 remises');
    t(r.ok && r.absents.length === 2 && r.absents.some(a => a.m === 'M999'), 'liste d\'appel : les 2 élèves sans copie sont signalés');
    const e1 = eleves[0];
    r = await ev({ action: 'bilan', jeton: J, cid: e1.cid, code: e1.code });
    t(r.ok && r.note === undefined && r.corrige === undefined, 'bilan avant correction : ni note ni corrigé');
    r = await ev({ action: 'noter', token: P, jeton: J, cid: e1.cid, points: { z1: 6, z2: '9,5' }, commentaires: { _general: 'Bien' }, valider: true });
    t(r.ok && r.note === 15.5 && r.valide, 'notation par partie : 6 + 9,5 = 15,5/20');
    r = await ev({ action: 'bilan', jeton: J, cid: e1.cid, code: e1.code });
    t(r.ok && r.note === 15.5 && r.lecons.length === 1 && r.corrige === undefined, 'bilan : note et leçons à revoir, corrigé toujours caché (épreuve ouverte)');
    r = await ev({ action: 'erratum', token: P, jeton: J, texte: 'Exercice 2 : lire 3 cm.' });
    t(r.ok, 'erratum publié');
    r = await ev({ action: 'sauver', jeton: J, cid: eleves[39].cid, code: eleves[39].code, reponses: {} });
    t(r.ok && r.erratums.length === 1, 'l\'élève qui compose reçoit l\'erratum');
    r = await ev({ action: 'clore', token: P, jeton: J });
    t(r.ok && r.evaluation.etat === 'close', 'évaluation close');
    r = await ev({ action: 'bilan', jeton: J, cid: e1.cid, code: e1.code });
    t(r.ok && /CORRIGE_TOP_SECRET/.test(r.corrige || ''), 'après la clôture, le corrigé sort (l\'enseignant l\'a permis)');
    const e38 = eleves[37];
    r = await ev({ action: 'bilan', jeton: J, cid: e38.cid, code: e38.code });
    t(r.ok && r.corrige === undefined, '… mais pas à un élève dont le temps court encore (clôture manuelle)');
    const e39 = eleves[38], f39 = path.join(EVDIR, 'ev_' + J, 'c_' + e39.cid + '.json');
    c = lireJ(f39); c.fin = Math.floor(Date.now() / 1000) - 600; fs.writeFileSync(f39, JSON.stringify(c));
    r = await ev({ action: 'bilan', jeton: J, cid: e39.cid, code: e39.code });
    const triche = await ev({ action: 'remettre', jeton: J, cid: e39.cid, code: e39.code, reponses: { z1: 'copié du corrigé' } });
    t(r.ok && /CORRIGE_TOP_SECRET/.test(r.corrige || '') && triche.ok && lireJ(f39).reponses.z1 === 'AB = 4 cm', 'remise tardive après lecture du corrigé : les réponses ne changent plus');
    r = await ev({ action: 'commencer', jeton: J, nom: 'RETARD', pre: 'Tard' });
    t(!r.ok && r.raison === 'close', 'plus de nouvelle copie après la clôture');
    f = await sd({ action: 'forum_post', token: E, payload: { classroomId: CL.id, channelId: 'ch_eval_' + k, contenu: 'Merci !', replyTo: carte.id } });
    t(f.code === 200 && f.j.ok, 'le fil rouvre aux élèves après l\'échéance');
    r = await ev({ action: 'publier_resultats', token: P, jeton: J });
    t(r.ok && r.moyenne === 15.5, 'résultats publiés : moyenne dans le fil');
    r = await ev({ action: 'exporter', token: P, jeton: J });
    t(r.ok && r.csv.charCodeAt(0) === 0xFEFF && r.csv.split('\r\n').length >= 42, 'export CSV (BOM, une ligne par copie)');
  } catch (e) {
    t(false, 'exception : ' + (e && e.stack || e));
  } finally {
    srv.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  }
  console.log(`\n${ok} contrôle(s) au vert, ${ko} au rouge.`);
  process.exit(ko ? 1 : 0);
})();
