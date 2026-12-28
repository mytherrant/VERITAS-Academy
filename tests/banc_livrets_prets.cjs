/* Aucun livret de la 6e à la 2nde ne se vend avant d'être prêt (Jacques, 26/12/2026) : l'année entière, deux leçons
   gratuites, 1 000 F, sa couverture, sa page de vente, ses corrigés, et rien de payant dans l'aperçu public. */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const lit = p => { try { return fs.readFileSync(path.join(R, p), 'utf8'); } catch (e) { return null; } };
const cat = JSON.parse(lit('api/data/livrets_catalogue.json')).ouvrages;
const ids = Object.keys(cat).filter(k => /^livret-[a-z]+-(6e|5e|4e|2nde[a-z]*)$/.test(k));
let rouge = 0;
for (const id of ids) {
  const o = cat[id], e = [], js = lit(`livrets/extrait-${id}.js`), page = lit(`livrets/${id}.html`);
  if (o.prix !== 1000) e.push(`prix ${o.prix} F au lieu de 1000`);
  if (!js) e.push('aperçu absent');
  else {
    const d = JSON.parse(js.match(/PHILO_DOC\s*=\s*(\{[\s\S]*\})/)[1]), s = d.sections;
    const seq = new Set(); d.toc.concat(s).forEach(x => ['titre', 'sous'].forEach(c => { const m = /S[ée]quence (\d)/i.exec(x[c] || ''); if (m) seq.add(m[1]); }));
    const n = s.filter(x => x.libre && x.kind === 'chap').length;
    if (seq.size < 6) e.push(`${seq.size} séquence(s) sur 6`);
    if (n !== 2) e.push(`${n} leçon(s) gratuite(s) au lieu de 2`);
    if (s.some(x => !x.libre && x.html)) e.push('partie payante en clair dans l\'aperçu');
    if (s.some(x => x.kind === 'corrige' && x.html)) e.push('corrigé dans l\'aperçu');
  }
  if (!page) e.push('page de vente absente'); else if (/annales officielles/i.test(page)) e.push('la page promet des annales officielles');
  for (const s of ['.jpg', '_v.jpg', '_v.webp']) if (!fs.existsSync(path.join(R, `uploads/oeuvres/livret_${id}${s}`))) e.push('couverture' + s + ' absente');
  if (!lit(`livrets/cahier-${id}.html`)) e.push('lecteur absent');
  if (!lit(`livrets/corriges/${id}.html`)) e.push('corrigés absents');
  if (e.length) rouge++;
  console.log(`${e.length ? '✗' : '✓'} ${id}${e.length ? ' : ' + e.join(' ; ') : ''}`);
}
console.log(`${ids.length - rouge} livret(s) prêt(s), ${rouge} à finir.`);
process.exit(rouge ? 1 : 0);
