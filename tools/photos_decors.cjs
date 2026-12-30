/* Photographie les décors 3D des scènes vers assets/decors/*.webp
   Fond affiché avant le chargement du volume, sans WebGL, et dans les BD des leçons.
   Lieux propres aux BD : tools/decors_bd.js et tools/decors_oeuvres.js. node tools/photos_decors.cjs [nom[:ambiance] …]   (playwright requis) */
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), M = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css' }, L = process.argv.slice(2);
const s = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]); if (u === '/') { r.writeHead(200, { 'content-type': 'text/html;charset=utf-8' }); return r.end('<!doctype html><div id=h style="width:1280px;height:720px;position:relative"></div>'); } fs.readFile(path.join(R, u), (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': (M[path.extname(u)] || 'application/octet-stream') + ';charset=utf-8' }); r.end(b); }); }).listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1280, height: 720 } }); p.on('pageerror', e => console.log('ERREUR', e.message));
  await p.goto('http://127.0.0.1:' + s.address().port + '/'); for (const f of ['chunks/labo3d.js', 'scenes/decors3d.js', 'scenes/personnages.js', 'scenes/scene3d.js', 'tools/decors_bd.js', 'tools/decors_oeuvres.js']) await p.addScriptTag({ url: '/' + f });
  await p.evaluate(async () => { window.I = await VRT_SCENE3D.monter(document.getElementById('h'), {}, {}); });
  const noms = L.length ? L : await p.evaluate(() => Object.keys(VRT_DECORS3D).filter(n => n[0] !== '$')); fs.mkdirSync(path.join(R, 'assets/decors'), { recursive: true });
  for (const x of noms) { const [n, a] = x.split(':'), u = await p.evaluate(([n, a]) => new Promise(ok => { const i = new Image(); i.onload = () => { const c = document.createElement('canvas'); c.width = 1280; c.height = 720; c.getContext('2d').drawImage(i, 0, 0); ok(c.toDataURL('image/webp', .78)); }; I.photo(n, a); setTimeout(() => { i.src = I.photo(n, a); }, /place|marche/.test(n) ? 700 : 30); }), [n, a]); const d = Buffer.from(u.split(',')[1], 'base64'); fs.writeFileSync(path.join(R, 'assets/decors', n + (a ? '-' + a : '') + '.webp'), d); console.log(x, Math.round(d.length / 1024) + ' Ko'); }
  process.exit();
});
