#!/usr/bin/env node
/* tests/banc_labos_3d.cjs — LES LABORATOIRES EN 3D (25/12/2026)
     node tests/banc_labos_3d.cjs [node|ordi|mobile|repli|app]   (sans argument : tout)
   Partie Node : chaque labo 3D existe, a sa vignette, et la même liste sert partout.
   Partie navigateur : la simulation s'ouvre avant la théorie, chaque scène se monte sans
   erreur, chaque « à essayer » passe, rien ne déborde au téléphone, et sans WebGL le
   schéma 2D prend le relais. */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), vm = require('vm');
const RACINE = path.resolve(__dirname, '..'), lire = f => fs.readFileSync(path.join(RACINE, f), 'utf8'), QUOI = process.argv[2] || '';
let ok = 0, ko = 0; const dire = (m, b, d) => { b ? ok++ : ko++; if (!b || !QUOI) console.log('  ' + (b ? '✓ ' : '✗ ') + m + (!b && d ? '  → ' + d : '')); };
const ctx = { console, document: { createElement: () => ({ getContext: () => null }), currentScript: null, addEventListener() {} }, addEventListener() {}, matchMedia: () => ({ matches: false }) }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(lire('chunks/labo.js'), ctx); vm.runInContext(lire('chunks/labo3d.js'), ctx);
['physique', 'physique2', 'chimie', 'vivant', 'terre', 'maths', 'outils'].forEach(b => vm.runInContext(lire('chunks/labo3d-' + b + '.js'), ctx));
const IDS = ctx.VRT3D.ids, DB = ctx.LABO_DB;
if (!QUOI || QUOI === 'node') {
  dire('chaque labo 3D est au catalogue', IDS.every(i => DB.some(l => l.id === i)));
  dire('chaque labo 3D a sa scène', IDS.every(i => typeof ctx.VRT3D_SCENES[i] === 'function'), IDS.filter(i => !ctx.VRT3D_SCENES[i]).join());
  dire('chaque labo 3D a sa vignette', IDS.every(i => fs.existsSync(path.join(RACINE, 'apprendre/photos/labo3d', i + '.webp'))));
  const re = /\/(\^lv\(.*?\)\$)\//; ['app.js', 'apprendre/commun.js'].forEach(f => { const m = re.exec(lire(f)); dire('liste des cartes illustrées à jour dans ' + f, !!m && DB.every(l => new RegExp(m[1]).test(l.id) && fs.existsSync(path.join(RACINE, 'apprendre/photos/labo3d', l.id + '.webp')))); });
}
let chromium; try { ({ chromium } = require('playwright')); } catch (e) { console.log('  (Playwright absent : partie navigateur sautée)'); }
const fin = () => { console.log(`\n${ok} réussis, ${ko} échoués`); process.exitCode = ko ? 1 : 0; };
if (!chromium || QUOI === 'node') fin(); else navigateur().then(fin, e => { dire('navigateur', false, e.stack); fin(); });
async function navigateur() {
  const T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.png': 'image/png' };
  /* apprendre/leger/ est fabriqué au déploiement : sans lui, la page se replie sur lecons.js (des dizaines de Mo). Ici, un catalogue vide suffit. */
  const srv = http.createServer((q, r) => { if (q.url.indexOf('/leger/cat.js') > 0) { r.writeHead(200, { 'content-type': 'text/javascript' }); return r.end('VRT_LG.legeres({});'); } const f = path.join(RACINE, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(RACINE) || !fs.existsSync(f) || fs.statSync(f).isDirectory() || f.endsWith('.php')) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': (T[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8' }); fs.createReadStream(f).pipe(r); });
  await new Promise(r => srv.listen(0, '127.0.0.1', r)); const U = 'http://127.0.0.1:' + srv.address().port, GPU = ['--use-gl=angle', '--enable-gpu', '--ignore-gpu-blocklist'];
  const veut = x => !QUOI || QUOI === x, libres = DB.filter(l => l.gratuit && IDS.includes(l.id)).map(l => l.id), b = await chromium.launch({ args: GPU });
  async function page(o) { const c = await (o.nav || b).newContext({ viewport: o.v, isMobile: !!o.m, hasTouch: !!o.m, reducedMotion: o.calme ? 'reduce' : 'no-preference' }), p = await c.newPage(); p.setDefaultTimeout(120000); p.setDefaultNavigationTimeout(120000); p.er = []; p.on('pageerror', e => p.er.push(e.message)); await p.route(u => !u.href.startsWith(U), r => r.abort()); return p; }
  async function lot(ids, f) { const q = ids.slice(); await Promise.all([0, 1, 2].map(async () => { while (q.length) { const i = q.shift(); try { await f(i); } catch (e) { dire(i, false, e.message.slice(0, 250)); } } })); }
  const attend = p => p.waitForSelector('#labo3d .l3 canvas', { timeout: 120000 });
  if (veut('ordi')) await lot(libres, async id => {
    const p = await page({ v: { width: 1280, height: 800 } }); await p.goto(U + '/apprendre/labo.html?id=' + id, { waitUntil: 'domcontentloaded' }); await attend(p);
    const r = await p.evaluate(async () => { const t = document.querySelector('.formats button'), ess = document.querySelectorAll('.l3-ess button'); for (const e of ess) { e.click(); await new Promise(r => setTimeout(r, 60)); } const lu = [...document.querySelectorAll('.l3-lit b')].map(e => e.textContent).join('|'); return { t: t.textContent + t.getAttribute('aria-selected'), lu, dire: document.querySelector('.l3-dire').textContent, haut: document.querySelector('.l3').getBoundingClientRect().top }; });
    dire(id + ' : simulation 3D ouverte en premier', r.t === 'Simulationtrue' && r.haut < 420, JSON.stringify(r)); dire(id + ' : lectures et explication valides', r.lu.length > 0 && !/NaN|undefined|Infinity/.test(r.lu + r.dire) && r.dire.length > 20, r.lu + ' / ' + r.dire);
    await p.click('[data-t=theorie]'); dire(id + ' : la théorie suit, la scène est libérée', await p.evaluate(() => !document.querySelector('.l3 canvas') && document.querySelector('#panneau').textContent.length > 80)); dire(id + ' : aucune erreur', !p.er.length, p.er.join(' | ')); await p.context().close();
  });
  if (veut('mobile')) await lot(libres, async id => { const p = await page({ v: { width: 375, height: 740 }, m: 1, calme: 1 }); await p.goto(U + '/apprendre/labo.html?id=' + id, { waitUntil: 'domcontentloaded' }); await attend(p); const r = await p.evaluate(() => ({ l: document.documentElement.scrollWidth, petits: [...document.querySelectorAll('.l3-hote button')].filter(e => { const q = e.getBoundingClientRect(); return q.width && q.height < 30; }).map(e => e.textContent) })); dire(id + ' : téléphone, rien ne déborde, boutons assez grands', r.l <= 376 && !r.petits.length && !p.er.length, JSON.stringify(r) + p.er.join()); await p.context().close(); });
  if (veut('repli')) { const n = await chromium.launch({ args: ['--disable-gpu', '--disable-3d-apis'] }), p = await page({ nav: n, v: { width: 1000, height: 800 } }); await p.goto(U + '/apprendre/labo.html?id=lv67', { waitUntil: 'domcontentloaded' }); await p.waitForSelector('#laboCnv'); await p.waitForTimeout(400); dire('sans WebGL : le schéma 2D prend le relais', await p.evaluate(() => !!window._sim._draw && !document.querySelector('.l3')) && !p.er.length, p.er.join()); await n.close();
    const q = await page({ v: { width: 1000, height: 800 } }); await q.route('**/three-veritas*', r => r.abort()); await q.goto(U + '/apprendre/labo.html?id=lv67', { waitUntil: 'domcontentloaded' }); await q.waitForSelector('#laboCnv', { timeout: 120000 }); dire('module 3D injoignable : le schéma 2D prend le relais', true); }
  if (veut('app')) {
    const p = await page({ v: { width: 1280, height: 900 } }); await p.goto(U + '/VERITAS_v1.2.html#presentation', { waitUntil: 'domcontentloaded' }); await p.waitForFunction(() => typeof showLabosVirtuels === 'function' && typeof _vc === 'function', null, { timeout: 120000 }); await p.waitForTimeout(2500); p.er.length = 0;
    await p.evaluate(() => { if (typeof go === 'function') try { go('VISITOR'); } catch (e) { /* pas de session */ } showLabosVirtuels(); }); await p.waitForSelector('.lvx-card', { timeout: 120000 }); const im = await p.evaluate(async () => { const l = [...document.querySelectorAll('.lvx-img')]; l.forEach(i => i.loading = 'eager'); await Promise.all(l.map(i => i.decode().catch(() => 0))); return l.filter(i => i.naturalWidth).length; }); dire('application : ' + im + ' cartes illustrées', im === DB.length);
    if (process.env.CAPTURE) await p.screenshot({ path: process.env.CAPTURE + '/app_cat.png' }); await p.evaluate(() => lancerLabo('lv67')); await attend(p); await p.waitForTimeout(500); dire('application : la simulation 3D s\'ouvre en premier', await p.evaluate(() => document.getElementById('laboPlan').hidden && !!window._labo3d)); if (process.env.CAPTURE) await p.screenshot({ path: process.env.CAPTURE + '/app_labo.png' });
    await p.evaluate(() => { window._laboTab = 'theorie'; _lancerLaboComplet(window._laboDBItem); }); dire('application : la scène est libérée en changeant d\'onglet', await p.evaluate(() => !window._labo3d && !document.querySelector('.l3 canvas'))); dire('application : aucune erreur', !p.er.length, p.er.slice(0, 4).join(' | '));
  }
  await b.close(); srv.close();
}
