#!/usr/bin/env node
/* tools/auteur_couvertures_examen.cjs — nom de l'auteur sur les couvertures des livrets d'examen d'anglais et de SVT
   (noms donnés par Jacques le 28/12/2026). À lancer UNE fois sur la couverture sans auteur, donc après
   tools/couvertures.py ; ensuite : vignettes. Repart de l'image de origin/master pour ne jamais écrire deux fois le nom.
     node tools/auteur_couvertures_examen.cjs */
'use strict';
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const R = path.join(__dirname, '..');
const A = { 'anglais-3e': 'Augustin TCHAKOUNTE', 'anglais-1': 'Augustin TCHAKOUNTE', 'anglais-tle': 'Augustin TCHAKOUNTE', 'svt-3e': 'YOPA Pagnol', 'svt-1d': 'YOPA Pagnol', 'svt-tled': 'YOPA Pagnol' };
(async () => {
  const b = await require('playwright').chromium.launch(), p = await b.newPage({ viewport: { width: 990, height: 1400 } });
  for (const [id, nom] of Object.entries(A)) {
    const f = 'uploads/oeuvres/livret_livret-' + id + '.jpg', img = execFileSync('git', ['show', 'origin/master:' + f], { cwd: R, maxBuffer: 1e8 });
    await p.setContent(`<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@700;800&display=block" rel="stylesheet"><style>body{margin:0}canvas{display:block}p{position:absolute;right:79px;top:1249px;margin:0;font:700 18px/27px Poppins}b{font-weight:800;letter-spacing:1px;margin-right:9px}</style><canvas id="c" width="990" height="1400"></canvas><p><b>AUTEUR</b>${nom}</p>`, { waitUntil: 'networkidle' });
    const ok = await p.evaluate(async src => {
      const i = new Image(); i.src = src; await i.decode(); const x = c.getContext('2d'); x.drawImage(i, 0, 0);
      /* teinte la plus dense d'une zone de texte : l'étiquette « CE LIVRET », puis une ligne de la liste */
      const teinte = (X, Y, L, H) => { const d = x.getImageData(X, Y, L, H).data; const s = []; for (let k = 0; k < d.length; k += 4) s.push([d[k] + d[k + 1] + d[k + 2], d[k], d[k + 1], d[k + 2]]); s.sort((a, b) => a[0] - b[0]); return 'rgb(' + s[Math.floor(s.length * .1)].slice(1).join() + ')'; };
      document.querySelector('p').style.color = teinte(97, 1288, 220, 16); document.querySelector('b').style.color = teinte(80, 1255, 100, 16);
      await document.fonts.ready; return i.width === 990 && document.fonts.check('700 18px Poppins');
    }, 'data:image/jpeg;base64,' + img.toString('base64'));
    if (!ok) throw Error(id + ' : image ou police inattendue');
    await p.screenshot({ path: path.join(R, f), type: 'jpeg', quality: 90 }); console.log('✓', id, nom);
  }
  await b.close();
})();
