#!/usr/bin/env node
/* tests/banc_oubli.cjs — MOT DE PASSE OUBLIÉ, SANS LE CENTRE (29/12/2026)
   © 2024-2026 Jacques Miterand TAKOU (Mythe Errant).
   Vrai `php -S`, faux SkySMS : le code part au numéro INSCRIT, une seule fois,
   il change le mot de passe, et une synchro d'administration ne le défait pas. */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http');
const { spawn } = require('child_process');
const RACINE = path.resolve(__dirname, '..'), lire = f => fs.readFileSync(path.join(RACINE, f), 'utf8');
let ok = 0, ko = 0;
const dire = (b, m, d) => { b ? ok++ : ko++; console.log('  ' + (b ? '✓ ' : '✗ ') + m + (!b && d !== undefined ? '  → ' + JSON.stringify(d).slice(0, 300) : '')); };
const PORT = 8800 + (process.pid % 300), BASE = 'http://127.0.0.1:' + PORT, CLE = 'banc-oubli-secret-0123456789abcdef';
const BAC = fs.mkdtempSync(path.join(os.tmpdir(), 'vrt-oubli-'));
const sms = []; let panne = false;
const faux = http.createServer((q, r) => { const p = new URL(q.url, 'http://x').searchParams; if (!panne) sms.push({ tel: p.get('phone'), m: p.get('message') }); r.setHeader('Content-Type', 'application/json'); r.end(JSON.stringify(panne ? { statut: '-5', description: 'Solde insuffisant' } : { statut: '1', ssid_sms: 'x' })); });
const api = async (a, c) => { const r = await fetch(BASE + '/api/compte.php?action=' + a, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(c) }); const t = await r.text(); try { return JSON.parse(t); } catch (e) { return { brut: t }; } };
const code = () => (sms[sms.length - 1].m.match(/\b(\d{6})\b/) || [])[1];
const vider = () => fs.rmSync(path.join(BAC, 'api', 'data', '_rate'), { recursive: true, force: true });

(async () => {
  await new Promise(s => faux.listen(0, '127.0.0.1', s));
  fs.mkdirSync(path.join(BAC, 'data'), { recursive: true });
  fs.cpSync(path.join(RACINE, 'api'), path.join(BAC, 'api'), { recursive: true, filter: s => !/_rate|_oubli$|_progression|payment_config\.php$|[\\/]config\.php$/.test(s) });
  fs.writeFileSync(path.join(BAC, 'api', 'payment_config.php'), `<?php define('API_SECRET','${CLE}'); define('SKYSMS_USER','u'); define('SKYSMS_PASSWORD','p'); define('SKYSMS_API_BASE','http://127.0.0.1:${faux.address().port}');\n`);
  const base = path.join(BAC, 'data', 'veritas_db.json'), db = () => JSON.parse(fs.readFileSync(base, 'utf8'));
  const V = (id, user, tel, plus) => Object.assign({ id, user, tel, pwd: 'S256$' + 'a'.repeat(64), plans: [], statut: 'actif', role: 'eleve' }, plus || {});
  const depart = { school: { nom: 'VÉRITAS' }, students: [{ id: 's1', nom: 'X', tel: '', ptel: '+237 6 90 00 00 01' }], admins: [{ user: 'chef', pwd: 'S256$' + 'b'.repeat(64) }], superAdmin: { user: 'patron', pwd: 'S256$' + 'b'.repeat(64) },
    studentAccounts: [{ id: 'c1', eid: 's1', user: 'VRT-001', pwd: 'S256$' + 'a'.repeat(64) }],
    visitorAccounts: [V('v1', 'awa', '697 11 22 33'), V('v2', 'paul', '237697112233'), V('v3', 'sans', ''), V('v4', 'exclu', '697445566', { statut: 'suspendu' }), V('v5', 'lea', '690000009'), V('v6', 'marc', '690000010')], lastModified: 1000 };
  fs.writeFileSync(base, JSON.stringify(depart));
  const srv = spawn('php', ['-d', 'sendmail_path=/bin/false', '-S', '127.0.0.1:' + PORT, '-t', BAC], { cwd: BAC, stdio: 'ignore' });
  try {
    for (let i = 0; i < 60; i++) { try { await fetch(BASE + '/api/compte.php'); break; } catch (e) { await new Promise(s => setTimeout(s, 150)); } }

    console.log('\n① Le code part au numéro inscrit');
    const a = await api('oubli', { login: 'AWA', tel: '699999999' });
    dire(a.ok && /^[a-f0-9]{32}$/.test(a.dem) && sms.length === 1 && sms[0].tel === '697112233', 'SMS au numéro du compte, pas à celui de la requête', [a, sms]);
    dire(!JSON.stringify(a).includes(code()) && sms[0].m.length <= 160 && /awa/.test(sms[0].m), 'le code ne sort que par SMS, en un seul message', sms[0]);
    const fic = fs.readdirSync(path.join(BAC, 'api', 'data', '_oubli')).filter(f => /json$/.test(f)).map(f => fs.readFileSync(path.join(BAC, 'api', 'data', '_oubli', f), 'utf8')).join();
    dire(!fic.includes(code()), 'le serveur ne garde que son empreinte');
    const e = await api('oubli', { login: 'VRT-001' });
    dire(e.ok && sms[1] && sms[1].tel === '690000001', 'pour un élève du centre, au parent', sms[1]);
    const n = sms.length;
    const x = await api('oubli', { login: 'inconnu' }), ad = await api('oubli', { login: 'chef' }), su = await api('oubli', { login: 'patron' }), ex = await api('oubli', { login: 'exclu' });
    dire(x.ok && x.dem && ad.ok && su.ok && ex.ok && sms.length === n, 'inconnu, administrateur ou suspendu : même réponse, aucun SMS', [x, ad, su, ex]);
    const sa = await api('oubli', { login: 'sans' });
    dire(!sa.ok && sa.raison === 'envoi', 'un compte sans numéro est prévenu au lieu d’attendre', sa);

    console.log('\n② Le changement');
    const c1 = sms[0].m.match(/\d{6}/)[0], mauvais = c1 === '000000' ? '111111' : '000000';
    dire((await api('oubli_valider', { dem: a.dem, code: mauvais, password: 'nouveau-1' })).raison === 'code', 'un mauvais code est refusé');
    dire((await api('oubli_valider', { dem: a.dem, code: c1, password: '123' })).raison === 'saisie', 'un mot de passe trop court aussi, sans perdre le code');
    dire((await api('oubli_valider', { dem: e.dem, code: c1, password: 'nouveau-1' })).raison === 'code', 'le code d’un autre ne sert pas');
    const v = await api('oubli_valider', { dem: a.dem, code: c1, password: 'nouveau-1' });
    dire(v.ok && v.user === 'awa', 'le bon code change le mot de passe', v);
    const cx = await api('connexion', { login: 'awa', password: 'nouveau-1' });
    dire(cx.ok, 'on se connecte avec le nouveau');
    dire(!(await api('oubli_valider', { dem: a.dem, code: c1, password: 'encore-1' })).ok, 'le code ne sert qu’une fois');
    dire(db().visitorAccounts[0].pwd.startsWith('$2y$') && db().visitorAccounts[1].pwd === depart.visitorAccounts[1].pwd, 'un seul compte est touché');

    console.log('\n③ Une famille, un numéro, plusieurs comptes');
    vider(); const fa = await api('oubli', { login: '+237 697 11 22 33' }), c2 = code();
    const ch = await api('oubli_valider', { dem: fa.dem, code: c2, password: 'nouveau-2' });
    dire(ch.raison === 'choix' && ch.comptes.join() === 'awa,paul', 'les comptes ne sont listés qu’après le bon code', ch);
    dire(!(await api('oubli_valider', { dem: fa.dem, code: c2, password: 'nouveau-2', compte: 'VRT-001' })).ok, 'on ne peut pas viser un compte hors de la liste');
    dire((await api('oubli_valider', { dem: fa.dem, code: c2, password: 'nouveau-2', compte: 'paul' })).ok && (await api('connexion', { login: 'paul', password: 'nouveau-2' })).ok, 'le compte choisi est changé');
    dire(!(await api('moi', { token: cx.token })).raison, 'l’autre compte reste connecté');

    console.log('\n④ Les limites');
    vider(); const l = await api('oubli', { login: 'lea' }), c3 = code(), z = c3 === '000000' ? '111111' : '000000';
    for (let i = 0; i < 5; i++) await api('oubli_valider', { dem: l.dem, code: z, password: 'nouveau-3' });
    dire(!(await api('oubli_valider', { dem: l.dem, code: c3, password: 'nouveau-3' })).ok, 'après cinq erreurs, même le bon code est mort');
    vider(); for (let i = 0; i < 3; i++) await api('oubli', { login: 'lea' });
    const nb = sms.length, pl = await api('oubli', { login: 'lea' });
    dire(pl.raison === 'plafond' && sms.length === nb, 'quatre SMS par jour et par numéro, pas un de plus', pl);
    vider(); const m = await api('oubli', { login: 'marc' }), c4 = code(), fm = path.join(BAC, 'api', 'data', '_oubli', m.dem + '.json'), om = JSON.parse(fs.readFileSync(fm)); om.exp = 1; fs.writeFileSync(fm, JSON.stringify(om));
    dire(!(await api('oubli_valider', { dem: m.dem, code: c4, password: 'nouveau-4' })).ok, 'un code expiré est refusé');
    panne = true; dire((await api('oubli', { login: 'marc' })).raison === 'envoi', 'SMS en panne : on le dit'); panne = false;

    console.log('\n⑤ La synchro de l’administration');
    const pousser = d => fetch(BASE + '/api/db.php', { method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + CLE }, body: JSON.stringify(d) }).then(r => r.status);
    const h = await pousser(Object.assign({}, depart, { lastModified: Date.now() }));
    dire(h === 200 && (await api('connexion', { login: 'awa', password: 'nouveau-1' })).ok, 'une copie d’avant ne ramène pas l’ancien mot de passe', h);
    const jeune = db(); jeune.visitorAccounts[0].pwd = 'S256$' + 'c'.repeat(64); await pousser(jeune);
    dire(db().visitorAccounts[0].pwd === 'S256$' + 'c'.repeat(64), 'à jour, l’administrateur peut toujours le changer');
  } finally { srv.kill(); faux.close(); fs.rmSync(BAC, { recursive: true, force: true }); }

  console.log('\n⑥ La page et l’App');
  const pg = lire('compte/compte-page.js'), app = lire('app.js');
  dire(!/Personnel du centre/.test(pg), 'le lien « Personnel du centre » a disparu');
  dire(/gesteAdmin\(\$\("h1"\)\)/.test(pg) && /direct=1#administration/.test(pg) && /administration:'_ouvrirAdminAncre'/.test(app) && /_ouvrirAdminAncre = function/.test(app), 'trois touches sur le titre mènent au formulaire d’administration');
  console.log('\n' + ok + ' OK, ' + ko + ' KO'); process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
