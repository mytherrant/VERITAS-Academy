#!/usr/bin/env node
/* tests/banc_scenes_3d.cjs — SCÈNES VIVANTES EN 3D, TEXTES SUR L'IMAGE (25/12/2026)
     node tests/banc_scenes_3d.cjs [tranche/total] [mobile] | repli
   Parcourt toutes les étapes de chaque scène : la 3D se monte, le décor existe en volume,
   chaque parole est dans une bulle sur l'image, entière, sans cacher la tête de celui qui
   parle, et chaque récit dans son cartouche. « repli » : sans WebGL, les dessins restent. */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const R = path.resolve(__dirname, '..'), arg = process.argv.slice(2), mobile = arg.includes('mobile'), repli = arg.includes('repli'), tr = (arg.find(a => /^\d+\/\d+$/.test(a)) || '1/1').split('/').map(Number);
const T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2' };
let pages = fs.readdirSync(R + '/scenes').filter(f => /^[^_].*\.html$/.test(f) && /window\.SCENE\s*=/.test(fs.readFileSync(R + '/scenes/' + f, 'utf8'))).filter((f, i) => i % tr[1] === tr[0] - 1); if (repli) pages = pages.slice(0, 2);
const srv = http.createServer((q, r) => { const f = path.join(R, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(R) || !fs.existsSync(f) || fs.statSync(f).isDirectory() || f.endsWith('.php')) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': (T[path.extname(f)] || 'application/octet-stream') + ';charset=utf-8' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch({ args: repli ? ['--disable-gpu', '--disable-3d-apis'] : ['--use-gl=angle', '--enable-gpu', '--ignore-gpu-blocklist'] }), U = 'http://127.0.0.1:' + srv.address().port; let ko = 0, etapes = 0; const n = pages.length;
  async function une(f) {
    const c = await b.newContext({ viewport: mobile ? { width: 375, height: 760 } : { width: 1200, height: 850 }, isMobile: mobile }), p = await c.newPage(), er = []; p.setDefaultTimeout(120000); p.setDefaultNavigationTimeout(120000); p.on('pageerror', e => er.push(e.message)); await p.route(u => !u.href.startsWith(U), r => r.abort()); await p.addInitScript(() => localStorage.setItem('vrt_scene_auto', 'non'));
    try {
      await p.goto(U + '/scenes/' + f, { waitUntil: 'domcontentloaded' }); if (!repli) await p.waitForFunction(() => window.VRT_SCENE_REL && window.VRT_SCENE_REL.R, null, { timeout: 120000 }); else await p.waitForTimeout(1500);
      const r = await p.evaluate(repli => {
        const E = window.SCENE.etapes, pb = [], $ = i => document.getElementById(i), rel = window.VRT_SCENE_REL, pl = document.querySelector('.sc-plateau');
        if (repli && (!rel || rel.R || !pl.querySelector('.sc-photo') || !pl.querySelector('.sc-gens svg'))) pb.push('les dessins de secours manquent');
        for (let i = 0; i < E.length; i++) {
          const e = E[i], sur = /^(dit|pense|vers|recit|remarque)$/.test(e.t); if (rel && rel.R) { if (!VRT_DECORS3D[rel.etat.decor]) pb.push('décor sans volume : ' + rel.etat.decor); rel.etat.coupe = 1; rel.jouer(Object.assign({}, rel.etat, { coupe: true })); rel.avancer(.4); }
          const phy = $('phy'), a = phy.getBoundingClientRect(), o = pl.getBoundingClientRect(); if (phy.hidden === sur) pb.push(i + ' : texte pas à sa place (' + e.t + ')');
          if (sur) { if (a.left < o.left - 1 || a.right > o.right + 1 || a.bottom > o.bottom || a.top < o.top + 20) pb.push(i + ' : bulle hors de l’image'); if (rel && rel.R && rel.etat.parle && !/sans-queue/.test(phy.className)) { const q = rel.acteurs[rel.etat.parle], y = q.py - q.ph + q.ph * .07; if (a.bottom - o.top > y + 4) pb.push(i + ' : la bulle cache le visage (' + Math.round(a.bottom - o.top - y) + ' px, ' + e.txt.length + ' signes)'); } }
          if (document.documentElement.scrollWidth > innerWidth + 1) pb.push(i + ' : la page déborde'); if (i < E.length - 1) { const op = [...document.querySelectorAll('.sc-opt:not(:disabled)')]; if (!$('bulle').hidden && op.length) op[0].click(); if ($('bSuiv').disabled) return { pb, i: i + 1, fin: e.t }; const n = $('compteur').textContent; $('bSuiv').click(); if ($('compteur').textContent === n) $('bSuiv').click(); /* un premier clic peut ne finir que l'écriture */ }
        } return { pb, i: E.length };
      }, repli); etapes += r.i; const m = r.pb.concat(er); if (m.length) { ko++; console.log('✗ ' + f + '\n    ' + m.slice(0, 4).join('\n    ')); }
    } catch (e) { ko++; console.log('✗ ' + f + ' : ' + e.message.slice(0, 200)); } await c.close();
  }
  await Promise.all([0, 1].map(async () => { while (pages.length) await une(pages.shift()); })); console.log(n - ko + ' scènes sur ' + n + ' conformes, ' + etapes + ' étapes jouées' + (mobile ? ' (téléphone)' : '')); await b.close(); srv.close(); process.exitCode = ko ? 1 : 0;
});
