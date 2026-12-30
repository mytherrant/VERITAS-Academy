#!/usr/bin/env node
/* tests/banc_oubli.cjs — MOT DE PASSE OUBLIÉ, SUR-LE-CHAMP (29/12/2026)
   © 2024-2026 Jacques Miterand TAKOU (Mythe Errant).
   Vrai `php -S`. Deux preuves, aucun message : la clé de l'appareil, la question
   secrète. Et une synchro d'administration ne défait pas le changement. */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path');
const { spawn } = require('child_process');
const RACINE = path.resolve(__dirname, '..'), lire = f => fs.readFileSync(path.join(RACINE, f), 'utf8');
let ok = 0, ko = 0;
const dire = (b, m, d) => { b ? ok++ : ko++; console.log('  ' + (b ? '✓ ' : '✗ ') + m + (!b && d !== undefined ? '  → ' + JSON.stringify(d).slice(0, 300) : '')); };
const PORT = 8800 + (process.pid % 300), BASE = 'http://127.0.0.1:' + PORT, CLE = 'banc-oubli-secret-0123456789abcdef';
const BAC = fs.mkdtempSync(path.join(os.tmpdir(), 'vrt-oubli-'));
const api = async (a, c) => { const r = await fetch(BASE + '/api/compte.php?action=' + a, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(c) }); const t = await r.text(); try { return JSON.parse(t); } catch (e) { return { brut: t }; } };
const vider = () => fs.rmSync(path.join(BAC, 'api', 'data', '_rate'), { recursive: true, force: true });

(async () => {
  fs.mkdirSync(path.join(BAC, 'data'), { recursive: true });
  fs.cpSync(path.join(RACINE, 'api'), path.join(BAC, 'api'), { recursive: true, filter: s => !/_rate|_oubli$|_progression|payment_config\.php$|[\\/]config\.php$/.test(s) });
  fs.writeFileSync(path.join(BAC, 'api', 'payment_config.php'), `<?php define('API_SECRET','${CLE}'); \n`);
  const base = path.join(BAC, 'data', 'veritas_db.json'), db = () => JSON.parse(fs.readFileSync(base, 'utf8'));
  const depart = { school: { nom: 'VÉRITAS' }, students: [], admins: [{ user: 'chef', pwd: 'S256$' + 'b'.repeat(64) }], superAdmin: { user: 'patron', pwd: 'S256$' + 'b'.repeat(64) }, studentAccounts: [], visitorAccounts: [], lastModified: 1000 };
  fs.writeFileSync(base, JSON.stringify(depart));
  const srv = spawn('php', ['-S', '127.0.0.1:' + PORT, '-t', BAC], { cwd: BAC, stdio: 'ignore' });
  try {
    for (let i = 0; i < 60; i++) { try { await fetch(BASE + '/api/compte.php'); break; } catch (e) { await new Promise(s => setTimeout(s, 150)); } }

    const ins = (user, plus) => api('inscription', Object.assign({ user, motDePasse: 'ancien-' + user, nom: 'T', pre: user, tel: '697000000', role: 'eleve' }, plus || {}));
    await ins('awa', { question: 2, reponse: 'Bafoussam, Djéleng' }); await ins('paul', { question: 1, reponse: 'Ma' }); await ins('lea', { question: 6, reponse: 'papillon' });
    const cpt = u => db().visitorAccounts.find(a => a.user === u);
    const val = c => api('oubli_valider', c);

    console.log('\n① Le téléphone qui connaît le compte');
    const c1 = await api('connexion', { login: 'awa', password: 'ancien-awa' });
    dire(c1.ok && c1.cle && c1.compte.secours === true && !JSON.stringify(c1).includes('$2y$'), 'la connexion remet une clé d’appareil, sans rien dévoiler', c1);
    dire(!(await api('moi', { token: c1.cle })).ok && (await val({ cle: c1.token, password: 'nouveau-1' })).raison === 'cle', 'la clé n’ouvre pas de session, le jeton de session ne sert pas de clé');
    dire((await val({ cle: c1.cle.slice(0, -4) + 'AAAA', password: 'nouveau-1' })).raison === 'cle', 'une clé forgée est refusée');
    dire((await val({ cle: c1.cle, password: '123' })).raison === 'saisie', 'un mot de passe trop court aussi');
    const v = await val({ cle: c1.cle, password: 'nouveau-1', login: 'lea' });
    dire(v.ok && v.user === 'awa' && (await api('connexion', { login: 'awa', password: 'nouveau-1' })).ok && !(await api('connexion', { login: 'awa', password: 'ancien-awa' })).ok, 'le mot de passe change, pour CE compte seulement', v);
    dire((await val({ cle: c1.cle, password: 'encore-1' })).raison === 'cle' && (await api('moi', { token: c1.token })).raison === 'session', 'l’ancienne clé et les autres sessions tombent');
    dire((await api('connexion', { login: 'lea', password: 'ancien-lea' })).ok, 'les autres comptes ne bougent pas');

    console.log('\n② La question secrète');
    const q = await api('oubli_question', { login: 'AWA' });
    dire(q.ok && /mère/.test(q.question) && !/afoussam/.test(JSON.stringify(q)), 'le serveur rend la question, jamais la réponse', q);
    dire(!/afoussam/i.test(fs.readFileSync(base, 'utf8')), 'la réponse n’est gardée qu’en empreinte');
    dire((await val({ login: 'awa', reponse: 'Douala', password: 'nouveau-2' })).raison === 'reponse', 'une mauvaise réponse est refusée');
    dire((await val({ login: 'awa', reponse: ' BAFOUSSAM djeleng', password: 'nouveau-2' })).ok && (await api('connexion', { login: 'awa', password: 'nouveau-2' })).ok, 'accents, majuscules et ponctuation ne comptent pas');
    dire((await api('oubli_question', { login: 'paul' })).raison === 'aucune' && (await val({ login: 'paul', reponse: '', password: 'nouveau-3' })).raison === 'aucune', 'sans question enregistrée, rien ne s’ouvre');
    dire((await api('oubli_question', { login: 'chef' })).raison === 'inconnu' && (await val({ login: 'patron', reponse: 'x', password: 'nouveau-3' })).raison === 'inconnu', 'les comptes d’administration ne passent pas par ici');
    vider();
    for (let i = 0; i < 5; i++) await val({ login: 'lea', reponse: 'faux' + i, password: 'nouveau-3' });
    dire((await val({ login: 'lea', reponse: 'papillon', password: 'nouveau-3' })).raison === 'plafond', 'cinq essais par jour, pas un de plus');

    console.log('\n③ Un compte plus ancien pose sa question');
    const p = await api('connexion', { login: 'paul', password: 'ancien-paul' });
    dire(p.compte.secours === false && (await api('secours', { token: 'x.y', question: 1, reponse: 'Marie' })).raison === 'session', 'il faut être connecté');
    dire((await api('secours', { token: p.token, question: 1, reponse: 'a' })).raison === 'saisie' && (await api('secours', { token: p.token, question: 9, reponse: 'Marie' })).raison === 'saisie', 'réponse trop courte ou question inconnue : refus');
    dire((await api('secours', { token: p.token, question: 1, reponse: 'Marie' })).ok && (await api('moi', { token: p.token })).compte.secours === true, 'la question est enregistrée, la session continue');

    console.log('\n④ La synchro de l’administration');
    const pousser = d => fetch(BASE + '/api/db.php', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + CLE }, body: JSON.stringify(d) }).then(r => r.status);
    const vieille = db(); vieille.lastModified = Date.now();
    vieille.visitorAccounts.forEach(a => { a.pwd = 'S256$' + 'a'.repeat(64); delete a.pwdAt; delete a.secours; delete a.tokenVer; });
    const h = await pousser(vieille);
    dire(h === 200 && (await api('connexion', { login: 'awa', password: 'nouveau-2' })).ok && !!cpt('paul').secours, 'une copie d’avant ne ramène ni l’ancien mot de passe, ni l’absence de question', h);
    const jeune = db(); jeune.visitorAccounts.find(a => a.user === 'awa').pwd = 'S256$' + 'c'.repeat(64); await pousser(jeune);
    dire(cpt('awa').pwd === 'S256$' + 'c'.repeat(64), 'à jour, l’administrateur peut toujours le changer');
  } finally { srv.kill(); fs.rmSync(BAC, { recursive: true, force: true, maxRetries: 20, retryDelay: 150 }); }

  console.log('\n⑤ La page et l’App');
  const pg = lire('compte/compte-page.js'), app = lire('app.js');
  const Q1 = [...lire('api/compte.php').match(/OUB_QUESTIONS = \[([\s\S]*?)\];/)[1].matchAll(/=> '([^']+)'/g)].map(m => m[1]).join('|'), Q2 = JSON.parse('[' + pg.match(/QUESTIONS = \[([\s\S]*?)\];/)[1] + ']').join('|');
  dire(Q1 === Q2 && Q1.split('|').length === 6, 'les questions sont les mêmes des deux côtés', [Q1, Q2]);
  dire(/pose\(CLE, null\)/.test(lire('assets/compte.js')), 'se déconnecter efface la clé de l’appareil');
  dire(!/Personnel du centre/.test(pg), 'le lien « Personnel du centre » a disparu');
  dire(/gesteAdmin\(\$\("h1"\)\)/.test(pg) && /direct=1#administration/.test(pg) && /administration:'_ouvrirAdminAncre'/.test(app) && /_ouvrirAdminAncre = function/.test(app), 'trois touches sur le titre mènent au formulaire d’administration');
  console.log('\n' + ok + ' OK, ' + ko + ' KO'); process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
