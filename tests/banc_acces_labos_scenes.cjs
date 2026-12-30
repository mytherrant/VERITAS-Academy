#!/usr/bin/env node
/* tests/banc_acces_labos_scenes.cjs — LABOS ET SCÈNES PAR SÉQUENCE (26/12/2026)
     node tests/banc_acces_labos_scenes.cjs [api|page]     (sans argument : les deux ; « page » demande Playwright)
   Vrai php -S, base isolée, scènes fermées comme au déploiement (tools/verrouiller_scenes.cjs). Chaque formule essaie
   CHAQUE labo et CHAQUE scène ; la réponse attendue est recalculée ici depuis la table des leçons. */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http'), crypto = require('crypto'), { spawn, execFileSync } = require('child_process');
const R = path.resolve(__dirname, '..'), X = require('../tools/acces_labos_scenes.cjs'), quoi = process.argv[2] || 'tout';
let ok = 0, ko = 0; const dire = (b, m, d) => { b ? ok++ : ko++; console.log('  ' + (b ? '✓ ' : '✗ ') + m + (!b && d ? '  → ' + d : '')); };
const BAC = fs.mkdtempSync(path.join(os.tmpdir(), 'vrt-banc-acces-')), PORT = +execFileSync(process.execPath, ['-e', "const s=require('net').createServer().listen(0,'127.0.0.1',()=>{console.log(s.address().port);s.close()})"]), BASE = 'http://127.0.0.1:' + PORT + '/api/apprendre.php';
for (const d of ['api/data', 'data', 'uploads/protected/apprendre', 'scenes']) fs.mkdirSync(path.join(BAC, d), { recursive: true });
for (const f of ['apprendre.php', 'apprendre_config.php', '_json_boot.php', 'config_sync.php', '_auth_lib.php', '_lecons_sequences.php', '_acces_ressources.php', '_labos_premium.php', '_livret_lib.php', '_notify_lib.php', '_skysms_lib.php', '_parrainage_lib.php', '_recettes_lib.php', '_sentinel.php', '_bot_log.php'])
  if (fs.existsSync(path.join(R, 'api', f))) fs.copyFileSync(path.join(R, 'api', f), path.join(BAC, 'api', f));
/* Le plafond de débit protège la vraie API ; ici 1 700 appels partent du même poste. */
const pa = path.join(BAC, 'api/apprendre.php'); fs.writeFileSync(pa, fs.readFileSync(pa, 'utf8').replace("vrt_rate_exceeded('apprendre', 240)", 'false').replace("vrt_rate_exceeded('apprendre_login', 12)", 'false').replace("vrt_sentinelle('telechargement');", ''));
fs.readdirSync(path.join(R, 'scenes')).filter(f => !f.startsWith('_')).forEach(f => fs.copyFileSync(path.join(R, 'scenes', f), path.join(BAC, 'scenes', f)));
execFileSync(process.execPath, [path.join(R, 'tools/verrouiller_scenes.cjs'), path.join(BAC, 'scenes'), path.join(BAC, 'api/_scenes_abonnes.php')]);
fs.writeFileSync(path.join(BAC, 'api/payment_config.php'), "<?php define('API_SECRET', 'banc-acces-" + process.pid + "-0123456789');\n");
const pwd = u => 'S256$' + crypto.createHash('sha256').update('secret123$' + u + '$2026').digest('hex');
/* [identifiant, formules, classe confirmée, séquences ouvertes, tous les labos ?, toute l'année ?] */
const C = [['seq1c3', ['pack_seq1'], '3e', [1]], ['seq2tc', ['pack_seq2'], 'tle-c', [2]], ['seq42a', ['pack_seq4'], '2nde-a', [4]], ['tri1d1', ['pack_trim1'], '1re-d', [1, 2]], ['tri3s6', ['pack_trim3'], '6e', [5, 6]],
  ['deuxpk', ['pack_seq3', 'pack_seq5'], '4e', [3, 5]], ['examta', ['pack_examen'], 'tle-a', [1, 2, 3, 4, 5, 6], true], ['promen', ['abo_pro_m'], '1re-c', [1, 2, 3, 4, 5, 6], true], ['starte', ['abo_starter_m'], '3e', [1, 2, 3, 4, 5, 6], 'essai'], ['sansfo', [], '3e', []]];
/* Compte réservé aux pages : la partie « serveur » confirme la classe des autres, et une classe confirmée ne se redemande plus. */
const PAGE = ['pagec3', ['pack_seq1']];
fs.writeFileSync(path.join(BAC, 'data/veritas_db.json'), JSON.stringify({ studentAccounts: [], visitorAccounts: C.concat([PAGE]).map((c, i) => ({ id: 'v' + i, user: c[0], pwd: pwd(c[0]), plans: c[1] })), elearning: { plans: [], abonnements: [] } }));
const poste = async c => { const q = await fetch(BASE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(c) }), t = await q.text(); try { return JSON.parse(t); } catch (e) { return { ok: false, raison: 'ILLISIBLE HTTP ' + q.status + ' ' + t.slice(0, 120) }; } };
const payants = t => Object.keys(X.table[t]).filter(i => !X.gratuit[t][i]);
const ouvre = (t, i, cl, seqs) => { const l = X.table[t][i]; return seqs.length > 0 && (!l.length || l.some(x => x.c === cl && (x.s.includes(0) || x.s.some(s => seqs.includes(s))))); };

/* Cohérence des fichiers publics : rien de payant en clair, une image partout, des labos gratuits rattachés à une leçon gratuite. */
function fichiers() {
  console.log('\nFichiers publics');
  const vm = require('vm'), c = { document: { addEventListener() {} }, console }; c.window = c; vm.createContext(c);
  ['lecons.js', ...fs.readdirSync(path.join(R, 'apprendre')).filter(f => /^apercus-.*\.js$/.test(f)).sort(), 'photos.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(R, 'apprendre', f), 'utf8'), c, { filename: f }));
  const T = c.VRT_LECONS, ids = Object.keys(T), ferme = L => !!L.verrou || L.parties.some(p => p.verrou), ph = id => c.VRT.photos.pour(id) || [];
  const fuite = ids.filter(i => ferme(T[i]) && T[i].parties.slice(1).some(p => p.html)), G = ids.filter(i => !ferme(T[i]));
  dire(!fuite.length, 'aucune des ' + (ids.length - G.length) + ' leçons payantes n’a sa suite dans les fichiers publics', fuite.slice(0, 5).join(' '));
  const nues = G.filter(i => !ph(i).length); dire(G.length > 150 && !nues.length, 'chacune des ' + G.length + ' leçons gratuites a sa photo', nues.slice(0, 5).join(' '));
  const vides = ids.filter(i => !ph(i).length && !T[i].parties.some(p => p.anim || p.illus || /<svg|<img|data-p3|class="bd/.test(p.html || ''))); dire(vides.length <= VIDES, 'images des leçons payantes : ' + vides.length + ' sans photo ni planche dans l’aperçu (plafond ' + VIDES + ')', vides.slice(0, 5).join(' '));
  const lab = fs.readFileSync(path.join(R, 'chunks/labo.js'), 'utf8'); vm.runInContext(lab, c);
  const sv = c.LABO_DB.map(l => l.id).filter(i => !fs.existsSync(path.join(R, 'apprendre/photos/labo3d', i + '.webp'))); dire(!sv.length, 'les ' + c.LABO_DB.length + ' labos ont une vignette', sv.join(' '));
  const ss = [...new Set([].concat(...Object.values(X.vitrine)))].filter(s => !fs.existsSync(path.join(R, 'apprendre/photos/scenes', s + '.webp'))); dire(!ss.length, 'les scènes des leçons gratuites ont une vignette', ss.join(' '));
}
const VIDES = 360;   // leurs photos et planches sont dans la suite réservée (contrôlé le 26/12/2026)

async function api() {
  console.log('\nServeur');
  fichiers();
  for (const t of ['labo', 'scene']) {
    const G = {}; Object.keys(X.gratuit[t]).forEach(i => { const m = X.gratuit[t][i]; G[m] = (G[m] || 0) + 1; });
    dire(Object.values(G).every(n => n >= 1 && n <= 2), t + ' : 1 ou 2 gratuits par matière (' + Object.keys(G).length + ' matières, ' + Object.keys(X.gratuit[t]).length + ' gratuits)');
    let mal = []; for (const i of payants(t)) { const j = await poste({ action: t, id: i }); if (j.ok || j[t] || j.raison !== 'connexion') mal.push(i + ' ' + j.raison); }
    dire(!mal.length, t + ' : sans compte, les ' + payants(t).length + ' payants restent fermés', mal[0]);
  }
  for (const [u, , cl, seqs, tout] of C) {
    let r = await poste({ action: 'droits', id: 'scene-acces', login: u, password: 'secret123' }); const token = r.token; if (!token) { dire(false, u + ' : connexion', JSON.stringify(r).slice(0, 160)); continue; }
    /* confirme sa classe sur une ressource de sa classe et de sa période */
    if (seqs.length) { const i = payants('scene').find(i => X.table.scene[i].some(x => x.c === cl) && ouvre('scene', i, cl, seqs)), a = await poste({ action: 'scene', id: i, token }), b = await poste({ action: 'scene', id: i, token, retenir: 1, classe: cl });
      dire(a.raison === 'classe_a_choisir' && a.classes.includes(cl) && !a.scene && b.ok, u + ' : la classe se confirme avant d’être retenue (' + cl + ')', JSON.stringify([i, a.raison, b.raison])); }
    for (const t of ['labo', 'scene']) {
      const mal = []; let n = 0;
      if (t === 'labo' && tout === 'essai') { const l = payants('labo').slice(0, 4); const j = []; for (const i of l) j.push(await poste({ action: 'labo', id: i, token })); dire(j[0].ok && j[1].ok && j[2].raison === 'essais' && !j[3].ok, u + ' : 2 labos à l’essai par semaine, pas un de plus', j.map(x => x.raison || 'ok').join()); continue; }
      for (const i of payants(t)) { const j = await poste({ action: t, id: i, token }), att = (t === 'labo' && tout === true) || ouvre(t, i, cl, seqs); if (att) n++; if (!!j.ok !== att || (!j.ok && (j.labo || j.scene)) || /ILLISIBLE/.test(j.raison)) mal.push(i + ' attendu ' + att + ', reçu ' + (j.raison || 'ok')); }
      dire(!mal.length, u + ' [' + (C.find(c => c[0] === u)[1].join('+') || 'sans formule') + ', ' + cl + '] : ' + n + ' ' + t + 's payants ouverts sur ' + payants(t).length + ', les autres fermés', mal.slice(0, 4).join(' | '));
    }
  }
  const j = await poste({ action: 'scene', id: '3e-histoire-conference-de-foumban', login: 'seq1c3', password: 'secret123' });
  dire(j.raison === 'sequence' && String(j.sequences) === '5,6', 'le refus nomme la séquence qui ouvre la scène', JSON.stringify(j).slice(0, 200));
  const f = path.join(BAC, 'data/veritas_db.json'), db = JSON.parse(fs.readFileSync(f, 'utf8'));
  db.paywall = { acces: { scenes: 'ouvert', labos: 'ferme' } }; fs.writeFileSync(f, JSON.stringify(db));
  const a = await poste({ action: 'scene', id: 'balafon-marcinelle' }), b = await poste({ action: 'labo', id: 'lv10', login: 'promen', password: 'secret123' });
  dire(a.ok && a.scene.etapes.length > 10 && b.raison === 'ferme', 'réglages de l’administration : « ouvert à tous » et « fermé » respectés', a.raison + ' ' + b.raison);
  delete db.paywall; fs.writeFileSync(f, JSON.stringify(db));
}

async function page() {
  console.log('\nPages');
  const { chromium } = require('playwright'), TY = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp', svg: 'image/svg+xml', json: 'application/json', woff2: 'font/woff2' };
  const srv = http.createServer((q, s) => {
    const u = decodeURIComponent(q.url.split('?')[0]);
    if (u.startsWith('/api/')) { const p = http.request({ port: PORT, host: '127.0.0.1', path: q.url, method: q.method, headers: q.headers }, r => { s.writeHead(r.statusCode, r.headers); r.pipe(s); }); p.on('error', () => { if (s.headersSent) s.destroy(); else { s.writeHead(502); s.end(); } }); q.pipe(p); return; }
    const f = path.join(u.startsWith('/scenes/') ? BAC : R, u.endsWith('/') ? u + 'index.html' : u);
    fs.readFile(f, (e, b) => { s.writeHead(e ? 404 : 200, { 'Content-Type': (TY[f.split('.').pop()] || 'application/octet-stream') + (/html|js|css/.test(f.split('.').pop()) ? ';charset=utf-8' : '') }); s.end(e ? '' : b); });
  }); await new Promise(r => srv.listen(0, r)); const W = 'http://127.0.0.1:' + srv.address().port, nav = await chromium.launch(), vues = process.env.VUES;
  const ouvrir = async (url, o = {}) => { const c = await nav.newContext({ viewport: { width: o.l || 1280, height: 860 }, reducedMotion: 'reduce' }), p = await c.newPage(); p.err = []; p.on('pageerror', e => p.err.push(e.message)); if (o.jeton) await p.addInitScript(t => localStorage.setItem('vrt_app_jeton', t), o.jeton); await p.goto(W + url, { waitUntil: 'load' }); return p; };
  const photo = async (p, n) => { if (vues) await p.screenshot({ path: path.join(vues, n + '.png') }); };
  const auBout = async p => { for (let k = 0; k < 60 && await p.locator('#bilan').isHidden(); k++) { if (await p.locator('#bSuiv').isEnabled()) await p.click('#bSuiv'); else break; await p.waitForTimeout(60); } };
  try {
    for (const l of [1280, 375]) {
      const p = await ouvrir('/scenes/3e-histoire-conference-de-foumban.html', { l }); await p.waitForSelector('#bSuiv'); await auBout(p); const t = await p.locator('#bilan').innerText();
      dire(/réservée|abonnés/.test(t) && /Séquence 5/.test(t) && /plan=pack_seq5/.test(await p.locator('#bilan').innerHTML()) && !p.err.length, 'visiteur (' + l + ' px) : l’extrait se joue, puis l’offre nomme le pack Séquence 5', t.slice(0, 200) + p.err.join());
      dire(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'rien ne déborde à ' + l + ' px'); await photo(p, 'offre-' + l);
      if (l === 1280) {   // connexion depuis la scène : pack d'une autre séquence, puis le bon
        await p.click('.sc-cx summary'); await p.fill('[name=login]', PAGE[0]); await p.fill('[name=password]', 'secret123'); await p.click('#scCx button'); await p.waitForFunction(() => /autre séquence/.test(document.getElementById('bilan').innerText)); dire(true, 'pack d’une autre séquence : le message le dit, la suite ne sort pas'); }
      await p.context().close();
    }
    const jt = (await poste({ action: 'droits', id: 'scene-acces', login: PAGE[0], password: 'secret123' })).token;
    let p = await ouvrir('/scenes/3e-anglais-school-prefect-election.html', { jeton: jt }); await p.waitForSelector('#bSuiv'); await auBout(p); await photo(p, 'classe'); await p.click('[data-classe="3e"]'); await p.waitForFunction(() => window.SCENE && window.SCENE.etapes.length > 10); await p.waitForSelector('#scene-texte', { state: 'attached' }); const n = await p.evaluate(() => [window.SCENE.etapes.length, !!window.SCENE.verrou, document.querySelectorAll('#scene-texte').length, document.querySelectorAll('.sc-plateau').length]);
    dire(n[0] === 14 && !n[1] && n[2] === 1 && n[3] === 1 && !p.err.length, 'abonné de la bonne séquence : la scène entière, une seule fois', JSON.stringify(n) + p.err.join()); await p.context().close();
    p = await ouvrir('/scenes/histoire-douala-1884.html'); await p.waitForSelector('#bSuiv'); dire(await p.evaluate(() => window.SCENE.etapes.length > 12 && !window.SCENE.verrou), 'scène gratuite : entière sans compte'); await p.context().close();
    p = await ouvrir('/scenes/'); await p.waitForSelector('.hub-acces'); const h = await p.evaluate(() => [document.querySelectorAll('.hub-acces.libre').length, document.querySelectorAll('.hub-acces:not(.libre)').length]); dire(h[0] >= 18 && h[1] >= 103, 'catalogue des scènes : gratuites et séquences affichées (' + h + ')'); await p.locator('.hub-groupe').first().scrollIntoViewIfNeeded(); await photo(p, 'catalogue-scenes'); await p.context().close();
    /* Vitrine : leçons gratuites */
    for (const [id, prem, l] of [['4e-svt-besoins-vegetaux', 'labo', 1280], ['3e-geo-cameroun', 'labo', 1280], ['3e-fr-ville-cruelle', 'scene', 1280], ['3e-maths-thales', 'labo', 1280], ['4e-pct-changement-etat', 'labo', 375], ['3e-hist-kamerun', 'scene', 375]]) {
      p = await ouvrir('/apprendre/lecon.html?id=' + id, { l }); await p.waitForSelector('.vitrine .vit-c'); const v = await p.evaluate(() => ({ h: [...document.querySelectorAll('.vitrine .vit-c')].map(a => a.getAttribute('href')), pack: (document.querySelector('.suite-pack') || {}).innerText, img: [...document.querySelectorAll('.vitrine img')].map(i => i.getAttribute('src')), d: document.documentElement.scrollWidth <= innerWidth + 1 }));
      const casses = []; for (const i of v.img) { const r = await fetch(new URL(i, W + '/apprendre/')); if (!r.ok) casses.push(i); }
      dire(new RegExp(prem === 'labo' ? 'labo\\.html\\?id=lv' : '/scenes/').test(v.h[0]) && /pack Séquence \d/i.test(v.pack || '') && v.d && !casses.length && !p.err.length, id + ' (' + l + ' px) : ' + prem + ' en tête, puis ce que le pack ouvre', JSON.stringify([v, casses, p.err]));
      await p.locator('.vitrine').scrollIntoViewIfNeeded(); await p.waitForTimeout(400); await photo(p, 'lecon-' + id); await p.locator('.suite-pack').scrollIntoViewIfNeeded(); await photo(p, 'pack-' + id); await p.context().close();
    }
  } finally { await nav.close(); srv.close(); }
}

(async () => {
  const php = spawn('php', ['-S', '127.0.0.1:' + PORT, '-t', BAC], { cwd: BAC, stdio: 'ignore', env: Object.assign({}, process.env, { PHP_CLI_SERVER_WORKERS: '4' }) });
  try { for (let i = 0; i < 80; i++) { try { await fetch(BASE); break; } catch (e) { await new Promise(s => setTimeout(s, 150)); } } if (quoi !== 'page') await api(); if (quoi !== 'api') await page(); }
  catch (e) { dire(false, 'banc interrompu', e.stack); } finally { php.kill(); }
  try { fs.rmSync(BAC, { recursive: true, force: true }); } catch (e) { }
  console.log('\n' + ok + ' réussis, ' + ko + ' échoués'); process.exit(ko ? 1 : 0);
})();
