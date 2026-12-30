#!/usr/bin/env node
/* tests/banc_compte_commun.cjs — UN COMPTE, TROIS ESPACES (28/12/2026)
   © 2024-2026 Jacques Miterand TAKOU (Mythe Errant).
     node tests/banc_compte_commun.cjs
   Vrai `php -S`, vraies API : connexion légère, jeton reconnu par Apprendre,
   l'Atelier et l'App, progression partagée sans mélange entre comptes, refus
   ordinaires en 200 (l'hébergeur bannit une adresse à six 401 par minute). */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), vm = require('vm');
const { spawn, execFileSync } = require('child_process');
const RACINE = path.resolve(__dirname, '..'), lire = f => fs.readFileSync(path.join(RACINE, f), 'utf8');
let ok = 0, ko = 0;
const dire = (b, m, d) => { b ? ok++ : ko++; console.log('  ' + (b ? '✓ ' : '✗ ') + m + (!b && d !== undefined ? '  → ' + JSON.stringify(d).slice(0, 300) : '')); };
const PORT = 8300 + (process.pid % 400), BASE = 'http://127.0.0.1:' + PORT;
const BAC = fs.mkdtempSync(path.join(os.tmpdir(), 'vrt-commun-'));
const poster = async (u, c, h) => { const r = await fetch(BASE + u, { method: 'POST', headers: Object.assign({ 'Content-Type': 'application/json' }, h || {}), body: JSON.stringify(c) }); const t = await r.text(); let j = {}; try { j = JSON.parse(t); } catch (e) { j = { brut: t.slice(0, 200) }; } return { http: r.status, j }; };
const compte = (a, c) => poster('/api/compte.php?action=' + a, c);

(async () => {
  fs.mkdirSync(path.join(BAC, 'data'), { recursive: true });
  fs.cpSync(path.join(RACINE, 'api'), path.join(BAC, 'api'), { recursive: true, filter: s => !/_rate|_progression|payment_config\.php$|[\\/]config\.php$/.test(s) });
  fs.writeFileSync(path.join(BAC, 'api', 'payment_config.php'), "<?php define('API_SECRET', 'banc-commun-secret-0123456789');\n");
  const base = path.join(BAC, 'data', 'veritas_db.json');
  fs.writeFileSync(base, JSON.stringify({ school: { nom: 'VÉRITAS' }, students: [], studentAccounts: [], visitorAccounts: [], lastModified: 1000 }));
  const srv = spawn('php', ['-S', '127.0.0.1:' + PORT, '-t', BAC], { cwd: BAC, stdio: 'ignore' });
  try {
    for (let i = 0; i < 60; i++) { try { await fetch(BASE + '/api/compte.php'); break; } catch (e) { await new Promise(s => setTimeout(s, 150)); } }
    const ins = async (user, role, plus) => compte('inscription', Object.assign({ user, motDePasse: 'secret-' + user, nom: 'TEST', pre: user, tel: '697000000', role }, plus || {}));
    dire((await ins('awa', 'eleve', { cls: '1ère', serie: 'D' })).http === 201, 'un élève s’inscrit');
    dire((await ins('paul', 'enseignant', { discipline: 'Français' })).http === 201, 'un enseignant s’inscrit');

    console.log('\n① Connexion légère');
    const c = await compte('connexion', { login: 'AWA', password: 'secret-awa' });
    dire(c.http === 200 && c.j.ok && c.j.token.split('.').length === 2, 'identifiant et mot de passe rendent un jeton', c);
    dire(c.j.compte && c.j.compte.cls === '1ère' && c.j.compte.role === 'eleve' && c.j.compte.plans.length === 0, 'le profil suit : classe, rôle, aucune formule', c.j.compte);
    dire(!/pwd|S256|\$2y/.test(JSON.stringify(c.j)), 'aucune empreinte de mot de passe ne sort');
    const m = await compte('connexion', { login: 'awa', password: 'faux' }), n = await compte('connexion', { login: 'inconnu', password: 'faux' });
    dire(m.http === 200 && m.j.ok === false && m.j.error === n.j.error, 'un refus répond 200, sans dire quels comptes existent', [m, n]);
    const T = c.j.token, forge = T.slice(0, -4) + 'AAAA';
    dire((await compte('moi', { token: forge })).j.raison === 'session', 'un jeton forgé est refusé');

    console.log('\n② Le même jeton ouvre les trois espaces');
    const at = await poster('/api/plateforme.php?action=session', { jeton: T });
    dire(at.j.ok && at.j.compte.id === c.j.compte.id, 'l’Atelier reconnaît le compte', at);
    const ap = await poster('/api/apprendre.php', { action: 'droits', id: '3e-maths-r01', token: T });
    dire(ap.j.ok === true, 'Apprendre reconnaît le compte', ap);
    const app = await poster('/api/student_data.php', { action: 'fetch', token: T });
    dire(app.j.ok && app.j.account.id === c.j.compte.id && app.j.account.role === 'eleve', 'l’App reconnaît le compte', app);
    dire((await compte('moi', { token: at.j.token })).j.ok, 'et le jeton rendu par l’Atelier vaut ici');

    console.log('\n③ Une formule payée se voit partout');
    execFileSync('php', ['-r', `require ${JSON.stringify(path.join(BAC, 'api', '_auth_lib.php'))}; $db=json_decode(file_get_contents(${JSON.stringify(base)}),true); foreach($db['visitorAccounts'] as &$a) if($a['user']==='awa') $a['plans']=['pack_examen']; file_put_contents(${JSON.stringify(base)}, json_encode($db));`]);
    const p = await compte('moi', { token: T });
    dire(p.j.ok && p.j.compte.plans.length === 1 && /EXAMEN/i.test(p.j.compte.plans[0].nom), 'le compte annonce la formule par son nom', p.j.compte && p.j.compte.plans);

    dire(p.j.compte.plans[0].espace === 'apprendre' && (await poster('/api/plateforme.php?action=session', { jeton: T })).j.droit.motif !== 'abonnement', 'une formule Apprendre n’ouvre pas l’abonnement de l’Atelier');
    execFileSync('php', ['-r', `$db=json_decode(file_get_contents(${JSON.stringify(base)}),true); foreach($db['visitorAccounts'] as &$a) if($a['user']==='paul') $a['plans']=['ens']; file_put_contents(${JSON.stringify(base)}, json_encode($db));`]);
    const e = (await compte('connexion', { login: 'paul', password: 'secret-paul' })).j, eAt = (await poster('/api/plateforme.php?action=session', { jeton: e.token })).j, eAp = (await poster('/api/apprendre.php', { action: 'droits', id: '3e-maths-r01', token: e.token })).j;
    dire(e.compte.plans[0].espace === 'atelier' && eAt.droit.motif === 'abonnement' && !eAp.droits.classes, 'une formule Atelier n’ouvre pas les leçons d’Apprendre', [e.compte.plans, eAt.droit, eAp.droits]);

    console.log('\n④ Progression partagée entre deux appareils');
    await compte('progression', { token: T, donnees: { lus: { 'l-1': 100 }, xp: 50, quiz: { q1: [3, 5] }, jours: ['2026-12-01'], classe: { v: '1re D', t: 1000 }, notes: { secret: 1 }, manuels: { c: 'CODE' } } });
    const g = await compte('progression', { token: T, donnees: { lus: { 'l-2': 200 }, xp: 30, quiz: { q1: [5, 5] }, jours: ['2026-12-02'], classe: { v: 'Tle D', t: 2000 } } });
    const d = g.j.donnees || {};
    dire(d.lus && d.lus['l-1'] && d.lus['l-2'], 'les leçons lues s’ajoutent', d);
    dire(d.xp === 50 && d.quiz.q1[0] === 5 && d.jours.length === 2, 'le meilleur score et tous les jours sont gardés', d);
    dire(d.classe.v === 'Tle D', 'le réglage le plus récent gagne');
    dire(!d.notes && !d.manuels, 'les notes personnelles et les codes ne partent pas', d);
    const vieux = await compte('progression', { token: T, donnees: { classe: { v: '6e', t: 1500 }, lus: { '<img src=x>': 5 }, xp: 'abc' } });
    dire(vieux.j.donnees.classe.v === 'Tle D' && !Object.keys(vieux.j.donnees.lus).some(k => k.includes('<')) && vieux.j.donnees.xp === 50, 'une copie ancienne ou une saisie piégée ne change rien', vieux.j.donnees);
    const T2 = (await compte('connexion', { login: 'paul', password: 'secret-paul' })).j.token;
    dire(Object.keys((await compte('progression', { token: T2 })).j.donnees).length === 0, 'un autre compte ne voit rien de tout cela');
    dire((await compte('progression', { token: 'x.y', donnees: { xp: 9 } })).j.raison === 'session', 'sans jeton valable, rien ne s’écrit');
  } finally { srv.kill(); fs.rmSync(BAC, { recursive: true, force: true, maxRetries: 20, retryDelay: 150 }); }

  console.log('\n⑤ Les pages disent la même chose');
  const app = lire('app.js'), i = app.indexOf('window._AMBASSA_SYS = {'), w = {};
  vm.runInNewContext(app.slice(i, app.indexOf('\n};', i) + 3), { window: w });
  const pg = lire('compte/compte-page.js'), a = pg.indexOf('W.VRT_SYS = {'), S = vm.runInNewContext('(' + pg.slice(a + 12, pg.indexOf('\n  };', a) + 4).replace(/;$/, '') + ')');
  dire(Object.keys(w._AMBASSA_SYS).every(k => JSON.stringify(w._AMBASSA_SYS[k].classes) === JSON.stringify(S[k].c) && JSON.stringify(w._AMBASSA_SYS[k].series.slice(1)) === JSON.stringify(S[k].s)), 'mêmes classes et mêmes séries que l’App');
  const at = (lire('api/plateforme.php').match(/function plat_plans_atelier\(\): array\s*\{[\s\S]*?return \[([^\]]+)\]/) || [])[1] || '', cp = (lire('api/compte.php').match(/\$atelier = \[([^\]]+)\]/) || [])[1] || '';
  dire(at && at.replace(/[' ]/g, '') === cp.split(',').map(x => (x.match(/'(\w+)' =>/) || [])[1]).filter(Boolean).join(','), 'les formules de l’Atelier sont les mêmes des deux côtés', [at, cp]);
  dire(/intent: "subscription"/.test(pg) && /accountId: c\.id/.test(pg), 'l’abonnement part avec son titulaire');
  dire(/"\/api\/payment_camerpay\.php\?action=init"/.test(pg) && /publicInitToken/.test(pg) && /payment_manuel\.php\?action=declarer/.test(pg), 'mêmes caisses que l’Atelier');
  const v = f => (lire(f).match(/assets\/compte\.js\?v=([\w]+)/) || [])[1], vs = ['compte/index.html', 'apprendre/commun.js', 'VERITAS_v1.2.html', 'plateforme/index.html'].map(v);
  dire(vs[0] && vs.every(x => x === vs[0]), 'les quatre espaces demandent la même version du script', vs);
  dire(/location\.replace\('\/compte\/#'/.test(lire('VERITAS_v1.2.html')) && /direct=1/.test(lire('VERITAS_v1.2.html')), 'l’App renvoie vers la page légère, avec une porte pour le personnel');
  dire((app.match(/VRT_COMPTE\.quitter\(\)/g) || []).length >= 1 && /VRT_COMPTE\.quitter\(\)/.test(lire('plateforme/index.html')), 'se déconnecter vaut partout');
  console.log('\n' + ok + ' OK, ' + ko + ' KO'); process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
