#!/usr/bin/env node
/* tools/vignettes_scenes.cjs — image de chaque scène montrée dans une leçon gratuite (26/12/2026) :
   la vraie scène, personnages en place, sans bulle. Écrit apprendre/photos/scenes/<scène>.webp (640 × 360).
     node tools/vignettes_scenes.cjs [scène…]      Playwright requis. */
'use strict';
const fs = require('fs'), path = require('path'), http = require('http'), { chromium } = require('playwright');
const R = path.resolve(__dirname, '..'), X = require('./acces_labos_scenes.cjs'), D = path.join(R, 'apprendre/photos/scenes');
const liste = process.argv.length > 2 ? process.argv.slice(2) : [...new Set([].concat(...Object.values(X.vitrine)))];
const TY = { html: 'text/html', js: 'text/javascript', css: 'text/css', webp: 'image/webp' };
(async () => {
  fs.mkdirSync(D, { recursive: true });
  const srv = http.createServer((q, s) => fs.readFile(path.join(R, decodeURIComponent(q.url.split('?')[0])), (e, b) => { s.writeHead(e ? 404 : 200, { 'Content-Type': TY[q.url.split('?')[0].split('.').pop()] || 'application/octet-stream' }); s.end(e ? '' : b); }));
  await new Promise(r => srv.listen(0, r)); const nav = await chromium.launch({ args: ['--use-gl=angle', '--enable-gpu', '--ignore-gpu-blocklist'] }); let mal = 0; const file = liste.slice();
  const un = async () => { for (let id; (id = file.shift());) {
    const p = await nav.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
    try {
      await p.goto('http://127.0.0.1:' + srv.address().port + '/scenes/' + id + '.html'); await p.waitForFunction(() => window.VRT_SCENE_REL && window.VRT_SCENE_REL.R, null, { timeout: 25000 });
      /* la première étape où deux personnages au moins sont en scène */
      for (let k = 0; k < 14; k++) { if (await p.evaluate(() => [...document.querySelectorAll('[id^="p-"]')].filter(e => { const s = getComputedStyle(e); return s.display !== 'none' && s.visibility !== 'hidden' && +s.opacity > .2 && e.offsetWidth; }).length) >= 2 || !(await p.locator('#bSuiv').isEnabled())) break; await p.click('#bSuiv'); await p.waitForTimeout(700); }
      await p.waitForTimeout(1200);
      await p.addStyleTag({ content: '#phy,.sc-bulle,.sc-nom,.sc-cartel,.sc-lieu,.sc-objet,#objet{visibility:hidden!important}' });
      const b = await p.locator('.sc-plateau').screenshot({ type: 'png' });
      const w = await p.evaluate(async u => { const i = new Image(); i.src = u; await i.decode(); const c = document.createElement('canvas'); c.width = 640; c.height = 360; const h = Math.min(i.height, i.width * 9 / 16) * .74, l = h * 16 / 9; c.getContext('2d').drawImage(i, (i.width - l) / 2, (i.height - h) * .82, l, h, 0, 0, 640, 360); return c.toDataURL('image/webp', .82); }, 'data:image/png;base64,' + b.toString('base64'));
      fs.writeFileSync(path.join(D, id + '.webp'), Buffer.from(w.split(',')[1], 'base64'));
    } catch (e) { mal++; console.error(id + ' : ' + e.message.split('\n')[0]); }
    await p.close();
  } };
  await Promise.all([un(), un()]); await nav.close(); srv.close();
  console.log(liste.length - mal + '/' + liste.length + ' vignettes'); process.exit(mal ? 1 : 0);
})();
