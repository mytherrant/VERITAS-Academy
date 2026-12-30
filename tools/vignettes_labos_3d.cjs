#!/usr/bin/env node
/* tools/vignettes_labos_3d.cjs — images du catalogue des laboratoires 3D.
     node tools/vignettes_labos_3d.cjs [lv1,lv2…]
   Rend chaque scène de chunks/labo3d*.js dans Chromium (Playwright) et écrit
   apprendre/photos/labo3d/<id>.webp (640 × 400). À relancer quand une scène change,
   puis changer le jeton ?v= des images dans apprendre/commun.js. */
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const RACINE = path.resolve(__dirname, '..'), SORTIE = path.join(RACINE, 'apprendre/photos/labo3d');
/* l'instant et les réglages les plus parlants de chaque scène */
const POSE = {
  lv1: [3], lv2: [2.2], lv3: [2, { baseVol: 51, ind: 'phe' }], lv4: [4, { phase: 2, auto: 0 }], lv5: [6], lv6: [1, { shape: 'cone', a: 3, h: 6, eau: 60 }], lv9: [2], lv10: [4], lv11: [5],
  lv12: [4], lv13: [6], lv14: [8], lv15: [4, null, 5000], lv16: [1, { auto: 0, xtan: 1.5 }], lv17: [1, { auto: 0, angle: 50 }], lv18: [3, { tourne: 0 }], lv19: [7], lv27: [18], lv28: [5],
  lv29: [3], lv30: [3], lv31: [8], lv32: [5], lv33: [6], lv40: [3], lv41: [2], lv42: [4, { phase: 3, auto: 0 }], lv44: [3], lv45: [1],
  lv50: [1.2, { a: 35 }], lv51: [1.6], lv52: [2], lv53: [2], lv54: [1.5], lv55: [4, { m: 2, l: 1, V: 1200 }], lv56: [5], lv57: [2, { Z: 11 }], lv58: [6], lv59: [4], lv60: [5], lv61: [3],
  lv62: [2.6], lv63: [7], lv64: [2, { a: 80, m: 8 }], lv65: [2], lv66: [3], lv67: [2.8], lv68: [12], lv69: [2, { t: 'h', k: -1 }], lv70: [9, { e: 7 }], lv71: [4]
};
const T = { '.js': 'text/javascript', '.css': 'text/css' };
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(q.url.split('?')[0]);
  if (u === '/v.html') { r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); return r.end('<!doctype html><style>body{margin:0;width:640px}.l3{height:400px!important}</style><div id="h"></div><script src="/chunks/labo.js"></script><script src="/chunks/labo3d.js"></script>'); }
  const f = path.join(RACINE, u);
  if (!f.startsWith(RACINE) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--enable-gpu', '--ignore-gpu-blocklist'] }), ids = process.argv[2] ? process.argv[2].split(',') : Object.keys(POSE); let ko = 0;
  fs.mkdirSync(SORTIE, { recursive: true });
  async function une(id) {
    const p = await b.newPage({ viewport: { width: 640, height: 400 }, deviceScaleFactor: 1.5 });
    try {
      await p.goto('http://127.0.0.1:' + srv.address().port + '/v.html');
      const d = await p.evaluate(async ([id, sec, regl, clic]) => {
        const i = await VRT3D.monter(document.getElementById('h'), LABO_DB.find(x => x.id === id)); if (regl) Object.assign(i.p, regl);
        if (clic) [...document.querySelectorAll('.l3-act')].filter(e => /5 000/.test(e.textContent)).forEach(e => e.click());
        i.avancer(sec); const c = document.createElement('canvas'); c.width = 640; c.height = 400; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 400);
        g.addColorStop(0, '#F7FBFF'); g.addColorStop(1, '#D3E5F9'); x.fillStyle = g; x.fillRect(0, 0, 640, 400); x.imageSmoothingQuality = 'high'; x.drawImage(i.R.domElement, 0, 0, 640, 400); return c.toDataURL('image/webp', .84);
      }, [id, ...[0, 1, 2].map(k => (POSE[id] || [3])[k] ?? null)]);
      if (!d.startsWith('data:image/webp')) throw new Error('webp non pris en charge'); fs.writeFileSync(path.join(SORTIE, id + '.webp'), Buffer.from(d.split(',')[1], 'base64'));
    } catch (e) { ko++; console.log(id, 'ÉCHEC', e.message.slice(0, 200)); }
    await p.close();
  }
  const file = ids.slice(); await Promise.all([0, 1, 2, 3].map(async () => { while (file.length) await une(file.shift()); }));
  console.log(ids.length - ko + ' vignettes sur ' + ids.length); await b.close(); srv.close(); process.exitCode = ko ? 1 : 0;
});
