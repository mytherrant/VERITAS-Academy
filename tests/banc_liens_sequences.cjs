#!/usr/bin/env node
/* tests/banc_liens_sequences.cjs — UN LIEN ENTRE LEÇONS N'OUVRE AUCUN DROIT (24/12/2026)
     node tests/banc_liens_sequences.cjs
   Vrai php -S, base isolée, vrais liens de apprendre/liens-<classe>.js. Un compte « pack Séquence 4 » suit les liens :
   ① cible en séquence 4 de sa classe : le cours sort ; ② cible d'une autre séquence : refus « sequence », rien ne sort ;
   ③ cible d'une autre classe : refus de classe, rien ne sort ; ④ la séquence affichée sur le lien est celle du serveur ;
   ⑤ les fichiers de liens ne portent que des titres.
   12 liens par cas : au-delà, la sentinelle du serveur (_sentinel.php) demande une vérification. */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), crypto = require('crypto'), { spawn } = require('child_process');
const R = path.resolve(__dirname, '..'), BAC = fs.mkdtempSync(path.join(os.tmpdir(), 'vrt-banc-liens-'));
let ok = 0, ko = 0; const dire = (b, m, d) => { b ? ok++ : ko++; console.log('  ' + (b ? '✓ ' : '✗ ') + m + (!b && d ? '  → ' + d : '')); };
const PORT = 8800 + (process.pid % 90), BASE = 'http://127.0.0.1:' + PORT + '/api/apprendre.php', N = 4;
const SEQ = {}; for (const m of fs.readFileSync(path.join(R, 'api/_lecons_sequences.php'), 'utf8').matchAll(/'([a-z0-9-]+)' => (\d)/g)) SEQ[m[1]] = +m[2];
const lire = f => { const w = {}; new Function('window', fs.readFileSync(path.join(R, 'apprendre', f), 'utf8'))(w); return w.VRT_LIENS; };
const fichiers = fs.readdirSync(path.join(R, 'apprendre')).filter(f => /^liens-.+\.js$/.test(f)), D = {}; fichiers.forEach(f => D[f.slice(6, -3)] = lire(f));

const cibles = Object.values(D).flatMap(d => d.C);
dire(cibles.length > 1000 && cibles.every(c => c[4] === 0 || c[4] === SEQ[c[0]]), 'la séquence affichée sur chaque lien est celle du serveur (' + cibles.length + ' liens distincts)');
dire(cibles.every(c => SEQ[c[0]] >= 1 && SEQ[c[0]] <= 6), 'aucune cible sans séquence (une leçon non située s’ouvrirait à tout pack)');
dire(cibles.every(c => c.length === 5 && c[1].length < 220 && !/</.test(c[1])), 'les fichiers de liens ne portent que des titres');

for (const d of ['api/data', 'data', 'uploads/protected/apprendre']) fs.mkdirSync(path.join(BAC, d), { recursive: true });
for (const f of ['apprendre.php', '_json_boot.php', 'config_sync.php', '_auth_lib.php', '_lecons_sequences.php', '_livret_lib.php', '_notify_lib.php', '_skysms_lib.php', '_parrainage_lib.php', '_recettes_lib.php', '_sentinel.php', '_bot_log.php'])
  if (fs.existsSync(path.join(R, 'api', f))) fs.copyFileSync(path.join(R, 'api', f), path.join(BAC, 'api', f));
fs.writeFileSync(path.join(BAC, 'api/payment_config.php'), "<?php define('API_SECRET', 'banc-liens-" + process.pid + "-0123456789');\n");
const classes = ['3e', '1re-c', 'tle-a'], pwd = u => 'S256$' + crypto.createHash('sha256').update('secret123$' + u + '$2026').digest('hex');
fs.writeFileSync(path.join(BAC, 'data/veritas_db.json'), JSON.stringify({ studentAccounts: [], visitorAccounts: classes.map((c, i) => ({ id: 's' + i, user: 'seq4' + i, pwd: pwd('seq4' + i), plans: ['pack_seq' + N] })), elearning: { plans: [], abonnements: [] } }));
const depose = id => fs.writeFileSync(path.join(BAC, 'uploads/protected/apprendre/' + id + '.json'), JSON.stringify({ parties: [{ t: 'Suite', html: '<p>SECRET</p>' }], quiz: [] }));
/* Leçon commune à un niveau (« 1re-zh-… », sans série) : vrt_classe_de_lecon() la rend à toutes les classes de ce niveau,
   ce n'est donc pas une « autre classe » pour un élève de 1re C. Toute autre série reste contrôlée. */
const commune = (id, c) => !/^(2nde|1re|tle)-[a-z]-/.test(id) && /^(2nde|1re|tle)-/.test(id) && id.split('-')[0] === c.split('-')[0];
const poste = async c => (await fetch(BASE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(c) })).json();

(async () => {
  const srv = spawn('php', ['-S', '127.0.0.1:' + PORT, '-t', BAC], { cwd: BAC, stdio: 'ignore' });
  try {
    for (let i = 0; i < 60; i++) { try { await fetch(BASE); break; } catch (e) { await new Promise(s => setTimeout(s, 150)); } }
    for (let k = 0; k < classes.length; k++) {
      const c = classes[k], d = D[c], prefixe = c + '-', liens = {};
      /* tout ce qu'un élève de la séquence 4 peut cliquer : fin de cours et mots du texte */
      Object.keys(d.L).filter(i => SEQ[i] === N).forEach(i => d.L[i].forEach(x => liens[d.C[x][0]] = 1)); Object.values(d.M).forEach(m => liens[d.C[m[0]][0]] = 1);
      const t = Object.keys(liens), pas = l => l.filter((_, i) => i % Math.max(1, Math.floor(l.length / 12)) === 0).slice(0, 12);
      const dedans = pas(t.filter(i => i.startsWith(prefixe) && SEQ[i] === N)), dehors = pas(t.filter(i => i.startsWith(prefixe) && SEQ[i] !== N)), ailleurs = pas(t.filter(i => !i.startsWith(prefixe) && !commune(i, c)));
      [...dedans, ...dehors, ...ailleurs].forEach(depose);
      let r = await poste({ id: dedans[0], login: 'seq4' + k, password: 'secret123' }); const token = r.token;
      if (r.raison === 'classe_a_choisir') await poste({ id: dedans[0], token, retenir: true });
      const essai = async (l, f) => { const mal = []; for (const id of l) { const j = await poste({ id, token }); if (!f(j, id)) mal.push(id + ' ' + JSON.stringify(j).slice(0, 120)); } return mal; };
      let m = await essai(dedans, j => j.ok && /SECRET/.test(JSON.stringify(j.suite)));
      dire(dedans.length && !m.length, c + ' : ' + dedans.length + ' liens vers la séquence ' + N + ' ouvrent le cours', m[0]);
      m = await essai(dehors, (j, id) => !j.ok && j.raison === 'sequence' && j.sequence === SEQ[id] && !j.suite);
      dire(dehors.length && !m.length, c + ' : ' + dehors.length + ' liens vers une autre séquence reçoivent le message d’abonnement, rien ne sort', m[0]);
      m = await essai(ailleurs, j => !j.ok && /^classe_/.test(j.raison) && !j.suite);
      dire(ailleurs.length && !m.length, c + ' : ' + ailleurs.length + ' liens vers une autre classe restent fermés, rien ne sort', m[0]);
    }
  } finally { srv.kill(); }
  try { fs.rmSync(BAC, { recursive: true, force: true }); } catch (e) { }
  console.log('\n' + ok + ' réussis, ' + ko + ' échoués'); process.exit(ko ? 1 : 0);
})();
