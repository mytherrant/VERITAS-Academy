#!/usr/bin/env node
/* tests/banc_semaine_atelier.cjs — MA SEMAINE et LE CASIER PERSONNEL (28/12/2026)
   © 2024-2026 Jacques Miterand TAKOU (Mythe Errant).
     node tests/banc_semaine_atelier.cjs
   ① chaque leçon des 33 progressions trouve un modèle qui existe, de son cycle ;
   ② vrai `php -S` : le travail d'un enseignant SANS équipe passe d'un appareil
     à l'autre, sans se perdre ni se mêler à celui d'un autre compte. */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path');
const { spawn } = require('child_process');
const RACINE = path.resolve(__dirname, '..'), P = f => path.join(RACINE, f);
let ok = 0, ko = 0;
const dire = (b, m, d) => { b ? ok++ : ko++; console.log('  ' + (b ? '✓ ' : '✗ ') + m + (!b && d !== undefined ? '  → ' + JSON.stringify(d).slice(0, 400) : '')); };
const S = require(P('plateforme/semaine.js'));
const X = require(P('plateforme/progressions.js')), PR = X.classes ? X : globalThis.VRT_PROGRESSIONS;
const Y = require(P('plateforme/minesec.js')), M = Y.gabarits ? Y : globalThis.MINESEC;

console.log('\n① De l’intitulé au modèle');
const gab = {}; M.gabarits.forEach(g => { gab[g.id] = g; });
const faux = [], cles = new Set(), sales = []; let n = 0, vides = 0;
for (const c of PR.classes) for (const { seq, w } of S.semaines(c)) {
  const L = S.lecons(c.id, seq, w);
  if (!L.length && w.type !== 'evaluation' && (w.contenus || []).length) vides++;
  for (const l of L) {
    n++;
    const g = gab[l.gabarit];
    if (!g || (g.cycle !== 'tous' && g.cycle !== S.cycle(c.id))) faux.push([c.id, l.titre, l.gabarit]);
    if (cles.has(l.cle)) faux.push(['clé en double', l.cle]); cles.add(l.cle);
    if (/\(\s*\d\s*h\s*\)$|^[-•]|  /i.test(l.titre)) sales.push(l.titre);
  }
}
dire(n > 1500 && !faux.length, n + ' leçons ont chacune un modèle de leur cycle et une clé unique', faux.slice(0, 5));
dire(!vides, 'aucune semaine de cours ne s’affiche vide', vides);
dire(!sales.length, 'les intitulés sont nets : ni durée, ni puce', sales.slice(0, 5));
[['Les expansions du nom (1h)', 'esg-6', 'langue'], ['Lecture méthodique N°1 1h', 'esg-4', 'lecture'], ['L’exposé oral : présenter un exposé', 'esg-3', 'eo'],
 ['La description : décrire un objet (1H)', 'esg-6', 'ee'], ['L Arbre fétiche de Jean Pliya : activités augurales', 'esg-5', 'suivie'],
 ['Tartuffe : Lecture méthodique 3', 'esg-seconde-litteraire', 'lecture2'], ['Contraction de texte : rédaction du résumé (1h)', 'esg-premiere-scientifique', 'resume'],
 ['Contraction de texte : rédaction de l’analyse (lh)', 'esg-terminale-litteraire', 'analyse'], ['Commentaire composé : rédaction de l’introduction', 'esg-terminale-litteraire', 'commentaire'],
 ['Dissertation : Analyse du sujet (1 h)', 'esg-terminale-litteraire', 'dissertation'], ['Le CV : structure externe (1 h)', 'est-terminale-ses', 'ecritsPro'],
 ['Les abréviations : troncation, contraction', 'esg-seconde-litteraire', 'langue2'], ['Le Lion et la perle : Négociation du projet d’étude', 'esg-premiere-litteraire', 'augurales']
].forEach(([t, c, g]) => dire(S.gabarit(t, c) === g, '« ' + S.nettoyer(t) + ' » → ' + g, S.gabarit(t, c)));
dire(S.nettoyer('Apprentissa ge de l’intégratio n') === 'Apprentissage de l’intégration', 'les mots coupés à l’import sont recollés', S.nettoyer('Apprentissa ge de l’intégratio n'));
dire(S.duree('Le récit (1h)') === '1 h' && S.duree('Le CV (lh)') === '1 h' && S.duree('Le récit') === '', 'la durée est lue dans l’intitulé');

[['3e', 'esg-3', 2], ['4e - 3e', 'esg-3', 1], ['6e - 5e', 'esg-3', 0], ['1ere - Tle', 'esg-terminale-litteraire', 1], ['2nde', 'esg-terminale-litteraire', 0],
 ['Tle F/AF/CI - STT', 'est-terminale-ses', 2], ['5e', 'est-2-annee-ti', 2], ['—', 'esg-3', 0]
].forEach(([n, c, v]) => dire(S.accord(n, c) === v, 'texte « ' + n + ' » pour ' + c + ' : ' + ['écarté', 'ensuite', 'd’abord'][v], S.accord(n, c)));

console.log('\n② Le casier personnel, d’un appareil à l’autre');
const PORT = 8800 + (process.pid % 300), BASE = 'http://127.0.0.1:' + PORT, BAC = fs.mkdtempSync(path.join(os.tmpdir(), 'vrt-perso-'));
const req = async (u, o) => { const r = await fetch(BASE + u, o); const t = await r.text(); try { return { http: r.status, j: JSON.parse(t) }; } catch (e) { return { http: r.status, j: { brut: t.slice(0, 200) } }; } };
const poster = (u, c, t) => req(u, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, t ? { Authorization: 'Bearer ' + t } : {}), body: JSON.stringify(c) });
const lire = t => req('/api/plateforme.php?action=perso', { headers: t ? { Authorization: 'Bearer ' + t } : {} });
const envoyer = (t, etat) => poster('/api/plateforme.php?action=perso', { etat }, t);
(async () => {
  fs.mkdirSync(path.join(BAC, 'data'), { recursive: true });
  fs.cpSync(P('api'), path.join(BAC, 'api'), { recursive: true, filter: s => !/_rate|_progression|_atelier_perso|payment_config\.php$|[\\/]config\.php$/.test(s) });
  fs.writeFileSync(path.join(BAC, 'api', 'payment_config.php'), "<?php define('API_SECRET', 'banc-perso-secret-0123456789');\n");
  fs.writeFileSync(path.join(BAC, 'data', 'veritas_db.json'), JSON.stringify({ school: { nom: 'VÉRITAS' }, students: [], studentAccounts: [], visitorAccounts: [], lastModified: 1000 }));
  const srv = spawn('php', ['-S', '127.0.0.1:' + PORT, '-t', BAC], { cwd: BAC, stdio: 'ignore' });
  try {
    for (let i = 0; i < 60; i++) { try { await fetch(BASE + '/api/compte.php'); break; } catch (e) { await new Promise(s => setTimeout(s, 150)); } }
    const ouvrir = async u => { await poster('/api/compte.php?action=inscription', { user: u, motDePasse: 'secret-' + u, nom: 'TEST', pre: u, tel: '697000000', role: 'enseignant', discipline: 'Français' });
      return (await poster('/api/compte.php?action=connexion', { login: u, password: 'secret-' + u })).j; };
    const paul = await ouvrir('paul'), awa = await ouvrir('awa'), A = paul.token, moi = paul.compte.id, t0 = Date.now() - 60000;
    dire((await lire(A)).j.etat === null, 'un casier neuf est vide');
    const cours = (id, titre, le) => ({ id, title: titre, ownerId: moi, status: 'brouillon', inLibrary: false, updatedAt: le, lecon: 'esg-3|3|1|x', pret: true });
    const e1 = await envoyer(A, { cours: [cours('k1', 'Le mode subjonctif', t0)], epreuves: [{ id: 'e10', title: 'Séquence 3', ownerId: moi, status: 'brouillon', updatedAt: t0 }], msgs: { x: [1] }, prefsComptes: { [moi]: { mesClasses: ['esg-3'], le: 50 } } });
    dire(e1.http === 200 && e1.j.revision === 1, 'le téléphone envoie son travail', e1);
    let r = (await lire(A)).j.etat;
    dire(r && r.contenu.cours[0].title === 'Le mode subjonctif' && r.contenu.cours[0].pret === true && r.contenu.epreuves.length === 1, 'l’ordinateur le retrouve : cours, coche « prêt », épreuve', r);
    dire(r.contenu.prefsComptes[moi].mesClasses[0] === 'esg-3' && !r.contenu.msgs, 'les classes suivent ; les discussions n’y entrent pas', r.contenu);
    await envoyer(A, { cours: [cours('k2', 'La lettre', t0 + 5)], prefsComptes: { [moi]: { mesClasses: ['esg-6'], le: 10 } } });
    r = (await lire(A)).j.etat;
    dire(r.contenu.cours.length === 2 && r.contenu.epreuves.length === 1, 'un poste qui ignore un cours ne l’efface pas', r.contenu.cours);
    dire(r.contenu.prefsComptes[moi].mesClasses[0] === 'esg-3', 'une liste de classes plus ancienne ne gagne pas', r.contenu.prefsComptes);
    await envoyer(A, { cours: [cours('k1', 'Vieille version', t0 - 999)] });
    dire((await lire(A)).j.etat.contenu.cours.find(c => c.id === 'k1').title === 'Le mode subjonctif', 'la version la plus récente gagne');
    await envoyer(A, { epSuppr: { e10: Date.now() } });
    dire((await lire(A)).j.etat.contenu.epreuves.length === 0, 'un brouillon supprimé l’est partout');
    dire((await lire(awa.token)).j.etat === null, 'un autre compte ne voit rien');
    dire((await lire('')).http === 401 && (await lire(A.slice(0, -4) + 'AAAA')).http === 401, 'sans jeton valable, rien ne sort');
    const inv = (await poster('/api/plateforme.php?action=invite', {})).j.token;
    dire(!inv || (await lire(inv)).http === 403, 'un accès d’appareil n’ouvre pas de casier');
    const dos = path.join(BAC, 'api/data/_atelier_perso'), f = fs.readdirSync(dos).filter(x => /json$/.test(x));
    dire(fs.existsSync(path.join(dos, '.htaccess')) && f.length === 1 && !f[0].includes(moi), 'le casier est fermé au web et ne porte pas l’identifiant', f);
    fs.writeFileSync(path.join(dos, f[0]), '{abime');
    dire((await envoyer(A, { cours: [] })).http === 503 && fs.readFileSync(path.join(dos, f[0]), 'utf8') === '{abime', 'un fichier abîmé n’est jamais écrasé');
  } finally { srv.kill(); fs.rmSync(BAC, { recursive: true, force: true, maxRetries: 20, retryDelay: 150 }); }
  console.log('\n  ' + ok + ' réussis, ' + ko + ' échoués\n'); process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
