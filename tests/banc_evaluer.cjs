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
define('IA_BANC_EVAL_FICHIER', ${JSON.stringify(path.join(dir, 'ia_reponse.txt'))});
`);
const IA_REP = path.join(dir, 'ia_reponse.txt');
const IA_DUMP = path.join(WWW, 'api', 'data', '_rate', 'evia_banc_dernier.json');
fs.writeFileSync(path.join(WWW, 'api', '_evaluer_catalogue.php'), `<?php return [
  'banc-seq' => ['t' => 'sequentielle', 'ti' => 'Mathématiques, 3e : épreuve de banc', 'c' => '3e', 'cs' => '3e', 'm' => 'Mathématiques', 'ms' => 'maths',
    's' => 2, 'tr' => 1, 'n' => 0, 'min' => 60, 'meta' => '', 'u' => '/ressources/sequentielles/banc-seq.html', 'pub' => false, 'suite' => true,
    'l' => [['id' => 'VRT_L_M3_04', 't' => 'Théorème de Thalès']]],
  'banc-allemand' => ['t' => 'sequentielle', 'ti' => 'Allemand, 3e : épreuve de banc', 'c' => '3e', 'cs' => '3e', 'm' => 'Allemand', 'ms' => 'allemand',
    's' => 2, 'tr' => 1, 'n' => 0, 'min' => 60, 'meta' => '', 'u' => '/ressources/sequentielles/banc-allemand.html', 'pub' => false, 'suite' => true, 'l' => []],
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
fs.writeFileSync(path.join(WWW, 'ressources', 'sequentielles', 'banc-allemand.html'),
  '<html><body><div class="ax-sujet"><h3>Exercice 1 (10 points)</h3><p>Lies den Text.</p></div></body></html>');
fs.writeFileSync(path.join(WWW, 'uploads', 'protected', 'apprendre', 'banc-allemand.json'), JSON.stringify({
  sujet: '<h3>Exercice 2 (10 points)</h3><p>Schreib.</p>', corrige: '<h3>Exercice 1</h3><p>K.</p><h3>Exercice 2</h3><p>K.</p>' }));
fs.writeFileSync(path.join(WWW, 'ressources', 'annales', 'banc-annale.html'),
  '<html><body><div class="ax-sujet"><h3>Exercice 1 (20 points)</h3><p>Annale.</p></div><div class="ax-corrige"><h3>Exercice 1</h3><p>Corrigé public.</p></div></body></html>');

const DBJ = {
  school: { nom: 'VÉRITAS' }, students: [], studentAccounts: [], grades: [], absences: [], payments: [], devoirs: [], submissions: [],
  classrooms: [], forumPosts: [], elearning: { contenus: [] }, lastModified: 1000,
  visitorAccounts: [
    { id: 'va_prof', user: 'prof.pro', nom: 'MBALLA', pre: 'Rose', pwd: s256('motdepasse', 'prof.pro'), role: 'enseignant', isTeacher: true, equipe: true },
    { id: 'va_essai', user: 'prof.essai', nom: 'ESSAI', pre: 'Jean', pwd: s256('motdepasse', 'prof.essai'), role: 'enseignant', isTeacher: true },
    { id: 'va_prof2', user: 'prof.autre', nom: 'NGO', pre: 'Paul', pwd: s256('motdepasse', 'prof.autre'), role: 'enseignant', isTeacher: true },
    // Formules enseignant PAR MATIÈRE (08/12/2026)
    { id: 'va_de', user: 'prof.allemand', nom: 'KAMGA', pre: 'Eva', pwd: s256('motdepasse', 'prof.allemand'), role: 'enseignant', isTeacher: true, plans: ['abo_profmat1_a'] },
    { id: 'va_de2', user: 'prof.allemand2', nom: 'FOTSO', pre: 'Ida', pwd: s256('motdepasse', 'prof.allemand2'), role: 'enseignant', isTeacher: true, plans: ['abo_profmat1_m'] },
    { id: 'va_mix', user: 'prof.mixte', nom: 'MIXTE', pre: 'Ada', pwd: s256('motdepasse', 'prof.mixte'), role: 'enseignant', isTeacher: true, plans: ['abo_starter_m', 'abo_profmat1_a'] },
    { id: 'va_el', user: 'eleve.compte', nom: 'ATANGANA', pre: 'Luc', pwd: s256('motdepasse', 'eleve.compte'), cls: '3ème' },
    { id: 'va_liste', user: 'eleve.liste', nom: 'ABENA', pre: 'Marie', pwd: s256('motdepasse', 'eleve.liste'), cls: '3ème' },
    { id: 'va_sm', user: 'eleve.sm', nom: 'SANS', pre: 'Matricule', pwd: s256('motdepasse', 'eleve.sm'), cls: '3ème' },
    { id: 'va_intrus', user: 'eleve.intrus', nom: 'INTRUS', pre: 'Paul', pwd: s256('motdepasse', 'eleve.intrus'), cls: '3ème' },
    ...[1, 2, 3, 4].map(i => ({ id: 'va_c' + i, user: 'eleve.c' + i, nom: 'CONCURRENT', pre: 'N' + i, pwd: s256('motdepasse', 'eleve.c' + i), cls: '3ème' }))
  ]
};
fs.writeFileSync(path.join(WWW, 'data', 'veritas_db.json'), JSON.stringify(DBJ));
const EVDIR = path.join(WWW, 'api', 'data', 'evaluer');

// QUATRE serveurs sur la même racine, requêtes réparties entre eux : un seul
// `php -S` traite les requêtes une à une, et les tests de concurrence (photo
// pendant l'autosauvegarde, élèves qui rejoignent pendant l'enregistrement de
// la liste) passaient alors sans rien prouver. Vrai sous Windows comme en CI.
const NSRV = 4;
const srvs = Array.from({ length: NSRV }, (_, i) => spawn('php', ['-S', `127.0.0.1:${PORT + i}`, '-t', WWW], { cwd: WWW, stdio: 'ignore' }));
let tour = 0;
const base = () => `http://127.0.0.1:${PORT + (tour++ % NSRV)}`;
const codes = [];   // tous les statuts HTTP vus côté élève : aucun 401/403/429 attendu
const ev = async (b) => {
  const r = await fetch(base() + '/api/evaluer.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
  codes.push(r.status);
  let j = null; try { j = await r.json(); } catch (e) {}
  return j || { ok: false, raison: 'illisible_' + r.status };
};
const sd = async (b) => {
  const r = await fetch(base() + '/api/student_data.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(b) });
  let j = null; try { j = await r.json(); } catch (e) {}
  return { code: r.status, j };
};
const JPEG = 'data:image/jpeg;base64,' + Buffer.concat([Buffer.from([0xFF, 0xD8, 0xFF, 0xE0]), Buffer.alloc(600, 7)]).toString('base64');
const FAUX = 'data:image/jpeg;base64,' + Buffer.from('<?php echo 1; ?>'.repeat(30)).toString('base64');
const lireJ = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

(async () => {
  for (let k = 0; k < NSRV; k++) for (let i = 0; i < 60; i++) { try { await fetch(`http://127.0.0.1:${PORT + k}/e.php`); break; } catch (e) { await new Promise(r => setTimeout(r, 120)); } }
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
    const JE = r.jeton;   // l'annale de l'essai : sert au quota d'Ambassa (lot 2)
    const r2 = await ev({ action: 'creer', token: PE, epreuves: ['banc-annale'] });
    t(r.ok && r2.ok, 'essai : deux annales publiées');
    r = await ev({ action: 'creer', token: PE, epreuves: ['banc-annale'] });
    t(!r.ok && r.raison === 'quota', 'quota d\'essai : la 3e évaluation est refusée');

    console.log('\n7 ter. Prof 1 matière : seules les épreuves de SA matière (08/12/2026)');
    r = await ev({ action: 'connexion', login: 'prof.allemand', password: 'motdepasse' });
    const PD = r.token;
    r = await ev({ action: 'droits', token: PD });
    t(r.ok && r.droits.formule === 'profmat1' && r.droits.evals === 10 && r.maxMatieres === 1 && r.matieres.length === 0, 'droits : Prof 1 matière, 10 évaluations, aucune matière encore retenue');
    r = await ev({ action: 'catalogue', token: PD });
    t(r.ok && !r.epreuves.find(e => e.id === 'banc-seq').verrou, 'catalogue : rien de verrouillé tant que la matière n’est pas choisie');
    r = await ev({ action: 'apercu', token: PD, id: 'banc-seq' });
    const rDr = await ev({ action: 'droits', token: PD });
    t(!r.ok && r.raison === 'matiere_a_retenir' && r.matiere === 'maths' && !r.corrige && !r.zones && rDr.matieres.length === 0,
      'place libre : l’aperçu (sujet + corrigé) n’est pas servi sans retenir la matière, et rien n’est retenu', JSON.stringify(r));
    r = await ev({ action: 'creer', token: PD, epreuves: ['banc-allemand'] });
    t(r.ok, 'publication d’une épreuve d’allemand : acceptée (l’allemand est retenu)', JSON.stringify(r));
    r = await ev({ action: 'catalogue', token: PD });
    t(r.ok && r.epreuves.find(e => e.id === 'banc-seq').verrou && r.epreuves.find(e => e.id === 'banc-seq').horsMatiere && !r.epreuves.find(e => e.id === 'banc-allemand').verrou,
      'catalogue : les maths passent « hors de vos matières », l’allemand reste ouvert');
    r = await ev({ action: 'apercu', token: PD, id: 'banc-seq' });
    t(!r.ok && r.raison === 'matiere_hors_formule' && !r.corrige, 'aperçu (et corrigé) des maths refusés au prof d’allemand');
    r = await ev({ action: 'creer', token: PD, epreuves: ['banc-seq'] });
    t(!r.ok && r.raison === 'matiere_hors_formule', 'publication des maths refusée');
    r = await ev({ action: 'connexion', login: 'prof.allemand2', password: 'motdepasse' });
    const PD2 = r.token;
    r = await ev({ action: 'creer', token: PD2, epreuves: ['banc-allemand', 'banc-seq'] });
    const rD2 = await ev({ action: 'droits', token: PD2 });
    t(!r.ok && r.raison === 'matiere_hors_formule' && rD2.matieres.length === 0, 'deux matières d’un coup pour une place : refus, et AUCUNE matière consommée');
    r = await ev({ action: 'creer', token: PD2, epreuves: ['banc-seq'] });
    t(r.ok, '… la même enseignante peut ensuite choisir les maths', JSON.stringify(r));
    r = await ev({ action: 'connexion', login: 'prof.mixte', password: 'motdepasse' });
    const PX = r.token;
    r = await ev({ action: 'creer', token: PX, epreuves: ['banc-allemand'] });
    const rX = await ev({ action: 'creer', token: PX, epreuves: ['banc-seq'] });
    t(r.ok && !rX.ok && rX.raison === 'matiere_hors_formule', 'Starter + Prof 1 matière : la place de classe de l’élève n’ouvre pas les évaluations d’une autre matière', JSON.stringify(rX));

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
    {
      // Sonder une classe nom par nom : au-delà de 20 refus par minute, plus de réponse.
      const JD = (await ev({ action: 'creer', token: P, epreuves: ['banc-annale'], duree: 60 })).jeton;
      r = await ev({ action: 'commencer', jeton: JD, nom: 'SONDE', pre: 'Cible' });
      let dj = 0, bloque = false;
      for (let i = 0; i < 24; i++) {
        r = await ev({ action: 'commencer', jeton: JD, nom: 'SONDE', pre: 'Cible' });
        if (r.raison === 'deja_commence') dj++; else if (r.raison === 'debit') { bloque = true; break; }
      }
      t(dj === 20 && bloque, '20 « déjà commencé » par minute depuis une adresse, puis plus rien');
      r = await ev({ action: 'commencer', jeton: JD, nom: 'NOUVEAU', pre: 'Nom' });
      t(!r.ok && r.raison === 'debit', 'bloqué : même un nom neuf n\'ouvre plus de copie (la réponse ne trahit rien)');
      const sv = await ev({ action: 'suivi', token: P, jeton: JD });
      t(sv.ok && sv.copies.length === 1 && sv.copies[0].refus === 20, 'l\'enseignant voit 20 ouvertures refusées sur la copie visée');
    }
    const e35 = eleves[34];
    r = await ev({ action: 'reprendre', jeton: J, nom: e35.nom, pre: e35.pre, code: 'XXXXXX' });
    t(!r.ok && r.raison === 'copie_inconnue', 'reprise avec un mauvais code → refusée, même réponse qu\'un nom inconnu (rien ne dit qui a composé)');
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

    const fph = path.join(EVDIR, 'ev_' + J, '_photos.json');
    const volAvant = fs.existsSync(fph) ? lireJ(fph).octets : 0;
    t(volAvant > 0, 'volume des photos compté pour l\'évaluation entière');
    fs.writeFileSync(fph, JSON.stringify({ octets: 4000 * 1048576 }));
    r = await ev({ action: 'photo', jeton: J, cid: e34.cid, code: e34.code, k: 'z2', data: JPEG });
    t(!r.ok && r.raison === 'photo_stockage', 'plafond de l\'évaluation atteint : photo refusée (photo_stockage, en 200)');
    fs.writeFileSync(fph, JSON.stringify({ octets: volAvant }));
    const f34 = path.join(EVDIR, 'ev_' + J, 'c_' + e34.cid + '.json');
    const c34b = lireJ(f34); t(c34b.photoOctets > 0, 'volume des photos compté aussi par copie');
    c34b.photoOctets = 12582900; fs.writeFileSync(f34, JSON.stringify(c34b));
    r = await ev({ action: 'photo', jeton: J, cid: e34.cid, code: e34.code, k: 'z2', data: JPEG });
    t(!r.ok && r.raison === 'photo_volume', 'une copie à 12 Mo ne prend plus de photo : elle ne vide pas le plafond de la classe');
    fs.unlinkSync(fph);
    r = await ev({ action: 'photo', jeton: J, cid: eleves[32].cid, code: eleves[32].code, k: 'z1', data: JPEG });
    t(r.ok && lireJ(fph).octets > volAvant, 'compteur absent : recompté depuis le disque, jamais remis à zéro');
    fs.writeFileSync(fph, JSON.stringify({ octets: 1 }));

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
    const vol0 = lireJ(fph).octets;
    await ev({ action: 'photo', jeton: J, cid: r3.cid, code: r3.code, k: 'z1', data: JPEG });
    const vol1 = lireJ(fph).octets;
    await ev({ action: 'copie_supprimer', token: P, jeton: J, cid: r3.cid });
    const disque = (function tot(d) { let n = 0; for (const x of fs.readdirSync(d, { withFileTypes: true })) n += x.isDirectory() ? tot(path.join(d, x.name)) : fs.statSync(path.join(d, x.name)).size; return n; })(path.join(WWW, 'uploads', 'protected', 'evaluer', J));
    t(vol1 > vol0 && lireJ(fph).octets === disque && disque > 0, 'copie retirée : le volume est recompté depuis le disque (dérive corrigée)');

    console.log('\n9. Lot 2 : correction préparée par Ambassa (texte et photos), jamais la note');
    {
      const JIA = (await ev({ action: 'creer', token: P, epreuves: ['banc-seq'], duree: 60 })).jeton;
      const s1 = await ev({ action: 'commencer', jeton: JIA, nom: 'MBARGA', pre: 'Sécrète', matricule: 'MAT-77' });
      await ev({ action: 'sauver', jeton: JIA, cid: s1.cid, code: s1.code, reponses: { z1: 'AB = 4 cm car Thalès' } });
      await ev({ action: 'photo', jeton: JIA, cid: s1.cid, code: s1.code, k: 'z2', data: JPEG });
      fs.writeFileSync(IA_REP, JSON.stringify({ points: 99, detail: [{ critere: 'Thalès cité', points: 2 }], lu: 'AB = 4 cm', commentaire: 'Bien vu.', confiance: 'certaine', illisible: false }));
      r = await ev({ action: 'corriger_ia', token: P, jeton: JIA, cid: s1.cid, k: 'z1' });
      t(!r.ok && r.raison === 'copie_en_cours', 'copie encore en cours : Ambassa attend la remise');
      await ev({ action: 'remettre', jeton: JIA, cid: s1.cid, code: s1.code });
      r = await ev({ action: 'corriger_ia', token: P, jeton: JIA, cid: s1.cid, k: 'z1' });
      t(r.ok && r.proposition.points === 8 && r.proposition.max === 8, 'note proposée bornée au barème de la partie (99 → 8/8)');
      t(r.ok && r.proposition.confiance === 'faible' && r.proposition.commentaire === 'Bien vu.', 'confiance inconnue ramenée à « faible » ; commentaire gardé');
      let d = lireJ(IA_DUMP);
      const envoye = d.systeme + d.textes.join('\n');
      t(/CORRIGE_TOP_SECRET un/.test(envoye) && /AB = 4 cm car Thalès/.test(envoye) && /Exercice 1/.test(envoye), 'envoyé au modèle : partie, corrigé de la partie, réponse tapée');
      t(!/MBARGA|Sécrète|MAT-77/.test(envoye), 'aucune identité envoyée (ni nom, ni prénom, ni matricule)');
      t(/<<<(COPIE_[0-9a-f]{12})\n[\s\S]*AB = 4 cm car Thalès[\s\S]*\n\1>>>/.test(envoye), 'la copie de l\'élève est bornée par un délimiteur tiré au hasard (donnée, pas consigne)');
      t(d.images === 0, 'partie sans photo : aucune image envoyée');
      let cIA = lireJ(path.join(EVDIR, 'ev_' + JIA, 'c_' + s1.cid + '.json'));
      t(cIA.ia && cIA.ia.z1 && cIA.ia.z1.points === 8 && Object.keys(cIA.points || {}).length === 0 && !cIA.valide, 'la proposition est rangée à part : aucun point posé, rien de validé');
      r = await ev({ action: 'corriger_ia', token: P, jeton: JIA, cid: s1.cid, k: 'z2' });
      d = lireJ(IA_DUMP);
      t(r.ok && d.images === 1 && d.octets > 600, 'partie photographiée : la photo de la copie part au modèle (vision)');
      r = await ev({ action: 'copie', token: P, jeton: JIA, cid: s1.cid });
      t(r.ok && r.copie.ia.z1 && r.copie.ia.z2 && r.note === null, 'l\'enseignant voit les propositions ; la note reste vide');
      r = await ev({ action: 'bilan', jeton: JIA, cid: s1.cid, code: s1.code });
      t(r.ok && !JSON.stringify(r).includes('Bien vu') && r.note === undefined, 'l\'élève ne voit rien d\'une proposition non validée');
      fs.writeFileSync(IA_REP, 'ECHEC');
      r = await ev({ action: 'corriger_ia', token: P, jeton: JIA, cid: s1.cid, k: 'z1' });
      t(!r.ok && r.raison === 'ia_indisponible' && lireJ(path.join(EVDIR, 'ev_' + JIA, 'c_' + s1.cid + '.json')).ia.z1.points === 8, 'moteur en panne : refus en 200, proposition précédente intacte');
      fs.writeFileSync(IA_REP, 'Je pense que cela vaut 5 points.');
      r = await ev({ action: 'corriger_ia', token: P, jeton: JIA, cid: s1.cid, k: 'z1' });
      t(!r.ok && r.raison === 'ia_illisible', 'réponse du modèle sans JSON : refusée, rien d\'écrit');
      fs.writeFileSync(IA_REP, '```json\n{"points": 2.6, "lu": "x", "commentaire": "", "confiance": "haute"}\n```');
      r = await ev({ action: 'corriger_ia', token: P, jeton: JIA, cid: s1.cid, k: 'z1' });
      t(r.ok && r.proposition.points === 2.5 && r.proposition.confiance === 'haute', 'JSON entouré de ``` accepté ; note arrondie au quart de point (2,6 → 2,5)');
      fs.writeFileSync(IA_REP, '{"points": 3, "detail": [{"critere": "x", "points": 1e999}, {"critere": "y", "points": -4}], "lu": ["tableau"], "commentaire": {"a": 1}, "confiance": "haute"}');
      r = await ev({ action: 'corriger_ia', token: P, jeton: JIA, cid: s1.cid, k: 'z1' });
      t(r.ok && r.proposition.detail[0].points === null && r.proposition.detail[1].points === 0 && r.proposition.lu === '' && r.proposition.commentaire === '',
        'sortie piégée (nombre infini, points négatifs, tableaux au lieu de textes) : neutralisée, la copie s\'écrit');
      const s2 = await ev({ action: 'commencer', jeton: JIA, nom: 'VIDE', pre: 'Copie' });
      await ev({ action: 'remettre', jeton: JIA, cid: s2.cid, code: s2.code });
      fs.rmSync(IA_DUMP, { force: true });
      r = await ev({ action: 'corriger_ia', token: P, jeton: JIA, cid: s2.cid, k: 'z1' });
      t(r.ok && r.proposition.vide && r.proposition.points === 0 && !fs.existsSync(IA_DUMP), 'partie sans réponse : 0 proposé sans appeler le modèle');
      r = await ev({ action: 'corriger_ia', token: P, jeton: JIA, cid: s1.cid, k: 'z9' });
      t(!r.ok && r.raison === 'zone', 'partie inconnue refusée');
      r = await ev({ action: 'connexion', login: 'prof.autre', password: 'motdepasse' });
      r = await ev({ action: 'corriger_ia', token: r.token, jeton: JIA, cid: s1.cid, k: 'z1' });
      t(!r.ok && r.raison === 'introuvable', 'un autre enseignant ne fait pas corriger les copies d\'un collègue');
      r = await ev({ action: 'suivi', token: P, jeton: JIA });
      t(r.ok && r.copies.find(x => x.cid === s1.cid).ia === 2 && r.copies.find(x => x.cid === s1.cid).nbZones === 2, 'suivi : parties proposées par copie');
      const fIdxP = path.join(EVDIR, 'ens_' + crypto.createHash('sha256').update('va_prof').digest('hex').slice(0, 24) + '.json');
      const nAvant = Object.values(Object.values(lireJ(fIdxP).ia)[0]).reduce((a, b) => a + b, 0);
      fs.writeFileSync(IA_REP, 'ECHEC');
      await ev({ action: 'corriger_ia', token: P, jeton: JIA, cid: s1.cid, k: 'z1' });
      t(Object.values(Object.values(lireJ(fIdxP).ia)[0]).reduce((a, b) => a + b, 0) === nAvant, 'appel en échec : l\'appel réservé est rendu au compteur');
      for (const ph of fs.readdirSync(path.join(WWW, 'uploads', 'protected', 'evaluer', JIA, s1.cid))) fs.unlinkSync(path.join(WWW, 'uploads', 'protected', 'evaluer', JIA, s1.cid, ph));
      r = await ev({ action: 'corriger_ia', token: P, jeton: JIA, cid: s1.cid, k: 'z2' });
      t(!r.ok && r.raison === 'photos_absentes', 'photos inscrites mais disparues du disque : signalé, pas un « 0, aucune réponse »');

      // Quota de l'essai : 10 copies par mois, comptées par COPIE.
      fs.writeFileSync(IA_REP, JSON.stringify({ points: 12, lu: 'réponse', commentaire: 'Correct.', confiance: 'moyenne' }));
      r = await ev({ action: 'droits', token: PE });
      t(r.ok && r.iaRestant === 10, 'essai : 10 copies préparées par Ambassa par mois');
      const q1 = await ev({ action: 'commencer', jeton: JE, nom: 'QUOTA', pre: 'Un' });
      await ev({ action: 'remettre', jeton: JE, cid: q1.cid, code: q1.code, reponses: { z1: 'ma réponse' } });
      r = await ev({ action: 'corriger_ia', token: PE, jeton: JE, cid: q1.cid, k: 'z1' });
      t(r.ok && r.iaRestant === 9 && r.proposition.points === 12, 'une copie préparée : il en reste 9');
      r = await ev({ action: 'corriger_ia', token: PE, jeton: JE, cid: q1.cid, k: 'z1' });
      t(r.ok && r.iaRestant === 9, 'second avis sur la même copie : non décompté');
      const fEns = path.join(EVDIR, 'ens_' + crypto.createHash('sha256').update('va_essai').digest('hex').slice(0, 24) + '.json');
      const idxE = lireJ(fEns), mois = Object.keys(idxE.ia)[0];
      for (let i = 0; i < 9; i++) idxE.ia[mois]['autre:' + i] = 1;
      fs.writeFileSync(fEns, JSON.stringify(idxE));
      const q2 = await ev({ action: 'commencer', jeton: JE, nom: 'QUOTA', pre: 'Deux' });
      await ev({ action: 'remettre', jeton: JE, cid: q2.cid, code: q2.code, reponses: { z1: 'autre réponse' } });
      r = await ev({ action: 'corriger_ia', token: PE, jeton: JE, cid: q2.cid, k: 'z1' });
      t(!r.ok && r.raison === 'quota_ia', 'quota du mois épuisé : nouvelle copie refusée (quota_ia, en 200)');
      r = await ev({ action: 'corriger_ia', token: PE, jeton: JE, cid: q1.cid, k: 'z1' });
      t(r.ok, '… une copie déjà préparée ce mois-ci reste libre');
      r = await ev({ action: 'corriger_ia', token: PE, jeton: JE, cid: q1.cid, k: 'z1' });
      const r4 = await ev({ action: 'corriger_ia', token: PE, jeton: JE, cid: q1.cid, k: 'z1' });
      t(r.ok && !r4.ok && r4.raison === 'quota_copie', '… mais plafonnée : 2 avis par partie + 2 par copie et par mois (4 pour une partie), pas de dépense sans fin');
      // Course : il reste UNE copie au quota, trois demandes partent en même temps.
      const idx2 = lireJ(fEns), m2 = Object.keys(idx2.ia)[0];
      delete idx2.ia[m2]['autre:0']; fs.writeFileSync(fEns, JSON.stringify(idx2));
      const qs = [];
      for (const n of ['A', 'B', 'C']) { const q = await ev({ action: 'commencer', jeton: JE, nom: 'COURSE', pre: n }); await ev({ action: 'remettre', jeton: JE, cid: q.cid, code: q.code, reponses: { z1: 'réponse ' + n } }); qs.push(q); }
      const rs = await Promise.all(qs.map(q => ev({ action: 'corriger_ia', token: PE, jeton: JE, cid: q.cid, k: 'z1' })));
      const rs2 = [];
      for (const [i, q] of qs.entries()) if (!rs[i].ok) rs2.push(await ev({ action: 'corriger_ia', token: PE, jeton: JE, cid: q.cid, k: 'z1' }));
      t(rs.filter(x => x.ok).length === 1 && rs.every(x => x.ok || ['occupe', 'quota_ia'].includes(x.raison)) && rs2.every(x => !x.ok && x.raison === 'quota_ia'),
        'trois demandes simultanées pour la dernière copie du quota : une seule passe (réservation sous verrou)');
      t(Object.keys(lireJ(fEns).ia[m2]).length === 10, 'compteur du mois : 10 copies, pas une de plus');
      t((lireJ(fEns).evals || []).length === 2, 'le compteur d\'Ambassa n\'a pas touché aux évaluations publiées de l\'index');
    }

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
    t(r.ok && (r.copies.find(x => x.nom === 'ELEVE1') || {}).refus === 1, 'suivi : la nouvelle tentative au nom d\'ELEVE1 est signalée sur sa copie');

    console.log('\n8 bis. Le lien n\'ouvre la classe qu\'aux élèves de la liste d\'appel');
    const JM = (await ev({ action: 'creer', token: P, epreuves: ['banc-annale'], duree: 60, classeId: CL.id })).jeton;
    const JM2 = (await ev({ action: 'creer', token: P, epreuves: ['banc-annale'], duree: 60, classeId: CL.id })).jeton;
    r = await ev({ action: 'connexion', login: 'eleve.liste', password: 'motdepasse' });
    const EL = r.token;
    const rl0 = await ev({ action: 'commencer', jeton: JM, token: EL, matricule: 'M002' });
    let cls0 = (await ev({ action: 'classe_liste', token: P })).classes.find(x => x.id === CL.id);
    t(rl0.ok && !cls0.membres.includes('va_liste') && cls0.demandesNoms.some(d => d.id === 'va_liste'), 'bon nom mais mauvais matricule : demande seulement (le nom d\'un compte se déclare librement)');
    await ev({ action: 'classe_modifier', token: P, id: CL.id, refuser: 'va_liste' });
    const rl = await ev({ action: 'commencer', jeton: J, token: EL, matricule: 'M001' });
    r = await ev({ action: 'connexion', login: 'eleve.intrus', password: 'motdepasse' });
    const EI = r.token;
    const ri = await ev({ action: 'commencer', jeton: J, token: EI, nom: 'ABENA', pre: 'Marie' });
    let cls = (await ev({ action: 'classe_liste', token: P })).classes.find(x => x.id === CL.id);
    t(rl.ok && cls.membres.includes('va_liste') && !cls.demandesNoms.some(d => d.id === 'va_liste'), 'élève de la liste (nom du compte + matricule) : entre dans la classe par le lien');
    t(ri.ok && !cls.membres.includes('va_intrus') && cls.demandesNoms.some(d => d.id === 'va_intrus'), 'autre élève, même en tapant un nom de la liste : compose, mais reste en demande');
    f = await sd({ action: 'forum_fetch', token: EI, payload: {} });
    t(f.j && f.j.ok && !(f.j.classesPrivees || []).some(x => x.id === CL.id), '… et ne voit pas le forum de la classe');
    r = await ev({ action: 'classe_modifier', token: P, id: CL.id, accepter: 'va_intrus' });
    t(r.ok && r.classe.membres.includes('va_intrus') && !(r.classe.demandes || {}).va_intrus, 'l\'enseignante accepte la demande : il entre');
    await ev({ action: 'classe_modifier', token: P, id: CL.id, retirer: 'va_liste' });
    r = await ev({ action: 'commencer', jeton: JM2, token: EL, matricule: 'M001' });
    cls = (await ev({ action: 'classe_liste', token: P })).classes.find(x => x.id === CL.id);
    t(r.ok && !cls.membres.includes('va_liste') && cls.demandesNoms.some(d => d.id === 'va_liste'), 'élève retiré par l\'enseignante : un autre lien ne le fait pas rentrer seul');
    await ev({ action: 'classe_modifier', token: P, id: CL.id, liste: 'ABENA Marie ; M001\nABSENT Total ; M999\nSANS Matricule' });
    const ESM = (await ev({ action: 'connexion', login: 'eleve.sm', password: 'motdepasse' })).token;
    r = await ev({ action: 'commencer', jeton: JM2, token: ESM });
    cls = (await ev({ action: 'classe_liste', token: P })).classes.find(x => x.id === CL.id);
    t(r.ok && !cls.membres.includes('va_sm') && cls.demandesNoms.some(d => d.id === 'va_sm'), 'ligne de liste SANS matricule : l\'élève compose mais fait une demande (le nom d\'un compte se déclare)');
    const jetons = [];
    for (const i of [1, 2, 3, 4]) jetons.push((await ev({ action: 'connexion', login: 'eleve.c' + i, password: 'motdepasse' })).token);
    // L'enregistrement part d'abord ; les élèves rejoignent PENDANT, sur les autres serveurs.
    await Promise.all([
      ev({ action: 'classe_modifier', token: P, id: CL.id, liste: 'ABENA Marie ; M001\nABSENT Total ; M999' }),
      new Promise(ok => setTimeout(ok, 60)).then(() => Promise.all(jetons.map(tk => ev({ action: 'classe_rejoindre', token: tk, code: CL.code }))))
    ]);
    cls = (await ev({ action: 'classe_liste', token: P })).classes.find(x => x.id === CL.id);
    t([1, 2, 3, 4].every(i => cls.membres.includes('va_c' + i)), 'liste enregistrée pendant que 4 élèves rejoignent : aucun n\'est effacé (classe sous verrou)');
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
    srvs.forEach(x => x.kill());
    fs.rmSync(dir, { recursive: true, force: true });
  }
  console.log(`\n${ok} contrôle(s) au vert, ${ko} au rouge.`);
  process.exit(ko ? 1 : 0);
})();
