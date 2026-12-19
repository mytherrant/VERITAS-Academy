/* ============================================================================
   VÉRITAS — Battle d'Apprendre (18/12/2026)
   ----------------------------------------------------------------------------
   Lève deux vrais serveurs PHP et vérifie :
   1. classes ouvertes, pseudo refusé, code de gain rendu une seule fois ;
   2. la bonne réponse ne sort jamais avant la remise (ni au commencement, ni à
      la reprise), le score vient des réponses quel que soit le mélange ;
   3. une seule tentative par semaine ; reprise d'une battle commencée ;
   4. classement : score puis temps ; podium primé dès 5/10 ; pseudo seul affiché ;
   5. cumul du mois, semaine dernière, vérification d'un code par l'équipe ;
   6. aucune réponse 401/403/429 aux élèves ; rien de personnel stocké.
   Lancer :  node tests/banc_battle.cjs
   ========================================================================== */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawn, execFileSync } = require('child_process');

const R = path.resolve(__dirname, '..');
const PORT = 21000 + Math.floor(Math.random() * 900);
let ok = 0, ko = 0;
const t = (c, m, d) => { console.log((c ? '  ✓ ' : '  ✗ ') + m + (c || d === undefined ? '' : '  ' + JSON.stringify(d).slice(0, 400))); c ? ok++ : ko++; };

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'vrt-battle-'));
const W = path.join(dir, 'www');
for (const d of ['api/data', 'data']) fs.mkdirSync(path.join(W, d), { recursive: true });
for (const f of fs.readdirSync(path.join(R, 'api'))) if (/\.php$/.test(f) && !['payment_config.php', 'config.php', '_interro_lecons.php', '_interro_quiz.php'].includes(f)) fs.copyFileSync(path.join(R, 'api', f), path.join(W, 'api', f));
/* Deux classes : 3e (payante, 2 leçons offertes de 8 questions) et 6e (une seule leçon de 5 : fermée). */
const lec = (c, m, s, n) => `['t'=>'Leçon ${c} ${m}','c'=>'${c}','m'=>'${m}','s'=>${s},'n'=>${n},'g'=>1]`;
fs.writeFileSync(path.join(W, 'api/_interro_lecons.php'), `<?php return ['matieres'=>['maths'=>'Mathématiques','svt'=>'SVT'],'lecons'=>[
  '3e-maths-a'=>${lec('3e', 'maths', 1, 8)}, '3e-svt-b'=>${lec('3e', 'svt', 2, 8)}, '3e-maths-payante'=>['t'=>'P','c'=>'3e','m'=>'maths','s'=>1,'n'=>10],
  '6e-maths-c'=>${lec('6e', 'maths', 1, 5)}]];`);
const quiz = (p, n) => '[' + Array.from({ length: n }, (_, i) => `['q'=>'${p === 'A' && i === 0 ? "D\\'après le document 1, " : ''}${p} Q${i}','r'=>['${p}${i}a','${p}${i}JUSTE','${p}${i}c','${p}${i}d'],'b'=>1,'e'=>'EXPL_${p}${i}']`).join(',') + ']';
fs.writeFileSync(path.join(W, 'api/_interro_quiz.php'), `<?php return ['3e-maths-a'=>${quiz('A', 8)},'3e-svt-b'=>${quiz('B', 8)},'6e-maths-c'=>${quiz('C', 5)}];`);
fs.writeFileSync(path.join(W, 'api/payment_config.php'), "<?php\ndefine('VRT_HMAC_KEY','cle-hmac-de-banc-0123456789-suffisamment-longue');\ndefine('API_SECRET','secret-banc-battle');\n");
fs.writeFileSync(path.join(W, 'data/veritas_db.json'), JSON.stringify({ school: {}, students: [], visitorAccounts: [], lastModified: 1 }));
const BD = path.join(W, 'api/data/battle');

const srvs = [0, 1].map((i) => spawn('php', ['-S', `127.0.0.1:${PORT + i}`, '-t', W], { cwd: W, stdio: 'ignore' }));
let tour = 0; const codes = new Set();
const bt = async (b, h = {}) => {
  const r = await fetch(`http://127.0.0.1:${PORT + (tour++ % 2)}/api/battle.php`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...h }, body: JSON.stringify(b) });
  if (!h.Authorization) codes.add(r.status);
  const x = await r.text(); try { return JSON.parse(x); } catch (e) { return { ok: false, raison: 'illisible', brut: x.slice(0, 300) }; }
};
const ADM = { Authorization: 'Bearer secret-banc-battle' };
/* Répond juste aux $n premières questions, d'après le TEXTE des choix. */
const reponses = (qs, n) => qs.map((q, i) => { const b = q.r.findIndex((x) => /JUSTE/.test(x)); return i < n ? b : (b + 1) % q.r.length; });
const jouer = async (pseudo, n, attente = 0) => {
  const c = await bt({ action: 'commencer', classe: '3e', pseudo });
  if (attente) await new Promise((r) => setTimeout(r, attente));
  const r = await bt({ action: 'remettre', classe: '3e', pid: c.pid, code: c.code, reponses: reponses(c.questions, n) });
  return { c, r };
};

(async () => {
  for (let k = 0; k < 2; k++) for (let i = 0; i < 80; i++) { try { await fetch(`http://127.0.0.1:${PORT + k}/api/battle.php`); break; } catch (e) { await new Promise((r) => setTimeout(r, 120)); } }
  try {
    console.log('\n1. Classes, pseudo, code');
    let r = await bt({ action: 'resume', classe: '6e' });
    t(!r.ok && r.raison === 'classe' && r.classes.join() === '3e', 'une classe sans 10 questions offertes n\'a pas de battle', r);
    r = await bt({ action: 'resume', classe: '3e' });
    t(r.ok && r.participants === 0 && r.nbQ === 10 && r.prix.semaine.length === 3 && /pack trimestre/.test(r.prix.mois), 'tableau vide, prix annoncés (3e : pack trimestre au mois)', r);
    r = await bt({ action: 'commencer', classe: '3e', pseudo: 'ab' });
    t(!r.ok && r.raison === 'pseudo', 'pseudo trop court refusé');
    r = await bt({ action: 'commencer', classe: '3e', pseudo: 'Le Veritas admin' });
    t(!r.ok && r.raison === 'pseudo', 'pseudo réservé refusé');
    r = await bt({ action: 'commencer', classe: '3e', pseudo: 'X', code: 'ABCDEFGHJK' });
    t(!r.ok && r.raison === 'code', 'code inconnu : refus, pas de second joueur créé en silence');

    console.log('\n2. Questions sans réponse, score venu des réponses');
    const c1 = await bt({ action: 'commencer', classe: '3e', pseudo: 'Étoile du Wouri' });
    t(c1.ok && /^[A-Z2-9]{10}$/.test(c1.code) && c1.questions.length === 10, 'commencement : 10 questions et un code de gain', c1);
    t(!/EXPL_|"b"|"bonne"|"l"\s*:/.test(JSON.stringify(c1)) && !/payante|P Q/.test(JSON.stringify(c1)), 'ni bonne réponse, ni explication, ni leçon payante dans les questions');
    t(new Set(c1.questions.map((q) => q.q)).size === 10, '10 questions distinctes');
    const sem0 = fs.readdirSync(BD).find((f) => /^s_/.test(f));
    const res0 = JSON.parse(fs.readFileSync(path.join(BD, sem0), 'utf8')).reserve;
    t(res0.length === 15 && !res0.some((x) => x.l === '3e-maths-a' && x.i === 0), 'une question qui renvoie au document de la leçon est écartée', res0.length);
    const rangs = new Set(c1.questions.map((q) => q.r.findIndex((x) => /JUSTE/.test(x))));
    t(rangs.size > 1, 'les choix sont mélangés (la bonne réponse ne tombe pas toujours au même rang)');
    const rp = await bt({ action: 'commencer', classe: '3e', code: c1.code });
    t(rp.ok && rp.pid === c1.pid && rp.code === '' && rp.questions.map((q) => q.q).join() === c1.questions.map((q) => q.q).join(), 'reprise : mêmes questions, code non renvoyé', rp);
    r = await bt({ action: 'remettre', classe: '3e', pid: c1.pid, code: 'ABCDEFGHJK', reponses: [] });
    t(!r.ok && r.raison === 'code', 'remise avec un autre code : refus');
    const x1 = await bt({ action: 'remettre', classe: '3e', pid: c1.pid, code: c1.code, reponses: reponses(c1.questions, 7) });
    t(x1.ok && x1.score === 7, 'score calculé par le serveur : 7/10', x1);
    t(x1.correction.length === 10 && x1.correction.filter((q) => !q.ok).every((q) => /JUSTE/.test(q.bonne) && /^EXPL_/.test(q.e)), 'après la remise : correction, bonne réponse et explication');
    t(x1.correction.every((q) => /^3e-(maths-a|svt-b)$/.test(q.l)) && x1.lecons['3e-maths-a'], 'chaque question renvoie à sa leçon');
    r = await bt({ action: 'commencer', classe: '3e', code: c1.code });
    t(!r.ok && r.raison === 'deja', 'une seule tentative compte par semaine', r);
    r = await bt({ action: 'remettre', classe: '3e', pid: c1.pid, code: c1.code, reponses: reponses(c1.questions, 10) });
    t(!r.ok && r.raison === 'deja', 'pas de seconde remise');

    console.log('\n3. Classement');
    const j2 = await jouer('Lion indomptable', 9);
    const j3 = await jouer('Sanaga', 7, 1100);
    const j4 = await jouer('Mont Cameroun', 4);
    const j5 = await jouer('Kribi', 7);
    t(j2.r.score === 9 && j4.r.score === 4, 'scores 9 et 4', [j2.r.score, j4.r.score]);
    r = await bt({ action: 'resume', classe: '3e', code: c1.code });
    t(r.participants === 5 && r.top[0].pseudo === 'Lion indomptable', '1er : le meilleur score', r.top);
    const sept = r.top.filter((x) => x.s === 7);
    t(sept.length === 3 && sept[sept.length - 1].pseudo === 'Sanaga', 'à score égal, le plus lent passe derrière', sept);
    t(r.top[4].pseudo === 'Mont Cameroun' && r.moi && r.moi.s === 7 && r.moi.moi === true, 'le dernier est en bas ; ma ligne est rendue', r.moi);
    t(r.top.filter((x) => x.moi).length === 1 && Object.keys(r.top[0]).sort().join() === 'moi,pseudo,rang,s,t', 'le tableau ne montre que rang, pseudo, score, temps');
    t(r.mois.top[0].pseudo === 'Lion indomptable' && r.mois.moi && r.mois.moi.n === 1, 'cumul du mois', r.mois);
    t(r.historique && Object.values(r.historique)[0].s === 7, 'mes semaines jouées');
    const brut = fs.readdirSync(BD).map((f) => fs.readFileSync(path.join(BD, f), 'utf8')).join('');
    t(!brut.includes(c1.code) && !/127\.0\.0\.1/.test(brut), 'ni le code de gain ni l\'adresse IP ne sont stockés');

    console.log('\n4. L\'équipe');
    r = await (await fetch(`http://127.0.0.1:${PORT}/api/battle.php`, { method: 'POST', body: JSON.stringify({ action: 'gagnants' }) })).json().catch(() => ({}));
    t(r.ok === undefined || r.error, 'sans clé : refusé');
    r = await bt({ action: 'verifier', code: j2.c.code }, ADM);
    t(r.ok && r.trouve && r.pseudo === 'Lion indomptable' && r.gains.length === 1 && r.gains[0].rang === 1, 'vérification d\'un code : le gagnant est reconnu', r);
    r = await bt({ action: 'verifier', code: j4.c.code }, ADM);
    t(r.ok && r.gains.length === 0, '4/10 : sous le seuil, pas de prix');
    const semaine = (await bt({ action: 'resume', classe: '3e' })).semaine;
    r = await bt({ action: 'gagnants', semaine }, ADM);
    t(r.ok && r.classes[0].podium.length === 3 && r.classes[0].podium[0].prix === 'Un livret VÉRITAS de ta classe offert', 'liste des gagnants de la semaine', r);

    console.log('\n5. Semaines et mois (fonctions)');
    const php = `<?php define('VRT_BATTLE_DIR', ${JSON.stringify(BD)}); $_SERVER['SCRIPT_FILENAME']='x';
      require ${JSON.stringify(path.join(W, 'api/_evaluer_lib.php'))}; require ${JSON.stringify(path.join(W, 'api/_evaluer_interro.php'))}; require ${JSON.stringify(path.join(W, 'api/_battle_lib.php'))};
      $t = (new DateTimeImmutable('2026-12-27 23:30', bt_tz()))->getTimestamp();
      echo json_encode([bt_semaine($t), bt_semaine($t + 3600), bt_mois('2026-W53'), bt_mois('2027-W05'), bt_sem_prec('2027-W01'), date('c', bt_fin('2026-W52')), bt_seq((new DateTimeImmutable('2026-12-18', bt_tz()))->getTimestamp()), bt_pseudo('  Ma   Belle ')]);`;
    fs.writeFileSync(path.join(dir, 'f.php'), php);
    const f = JSON.parse(execFileSync('php', [path.join(dir, 'f.php')], { encoding: 'utf8' }));
    t(f[0] === '2026-W52' && f[1] === '2026-W53', 'la semaine change le lundi à minuit, heure de Douala', f);
    t(f[2] === '2026-12' && f[3] === '2027-02' && f[4] === '2026-W53', 'le mois d\'une semaine est celui de son jeudi', f);
    t(/^2026-12-27T22:59:59/.test(f[5]) || /2026-12-27T23:59:59\+01:00/.test(f[5]), 'fin de semaine : dimanche 23:59:59', f[5]);
    t(f[6] === 3 && f[7] === 'Ma Belle', 'séquence en cours, pseudo nettoyé', f);

    t(![401, 403, 429].some((c) => codes.has(c)), 'aucune réponse 401/403/429 aux élèves', [...codes]);
  } catch (e) { t(false, 'exception : ' + e.stack); }
  srvs.forEach((s) => s.kill());
  try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) { }
  console.log(`\n${ok} ✓  ${ko} ✗`);
  process.exit(ko ? 1 : 0);
})();
