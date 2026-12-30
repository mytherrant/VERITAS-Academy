#!/usr/bin/env node
/* tools/acces_labos_scenes.cjs — quel pack ouvre quel labo, quelle scène ? (26/12/2026)
 *
 * Décision de Jacques : « 1 ou maxi 2 [gratuits] par matière ; ils doivent se rattacher aux
 * abonnements séquentiels selon les leçons correspondantes, même chose pour les scènes vivantes ».
 *   - GRATUITS : la liste ci-dessous, contrôlée (2 au plus par matière) ;
 *   - tout le reste s'ouvre avec la formule, dans la classe et la séquence de ses leçons.
 * Sources : tools/apprendre_carte.cjs (labo → leçons), SCENE.programme de chaque scène, la carte
 * SCENES ci-dessous pour les scènes qui ne citent pas de numéro, et apprendre/progressions.js
 * (séquence officielle en 3e position de chaque leçon ; français : apprendre/atelier.js).
 * Séquence 0 : leçon que la progression ne situe pas. Le serveur l'ouvre à tout pack de la classe.
 *
 * Sorties : api/_acces_ressources.php (le verrou), apprendre/acces.js (les étiquettes des cartes).
 *   node tools/acces_labos_scenes.cjs            écrit
 *   node tools/acces_labos_scenes.cjs --verifie  code 1 si un fichier est périmé
 *   node tools/acces_labos_scenes.cjs --liste    montre le rattachement
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const R = path.join(__dirname, '..'), lire = f => fs.readFileSync(path.join(R, f), 'utf8');
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
['apprendre/progressions.js', 'apprendre/atelier.js', 'chunks/labo.js', 'apprendre/lecons.js'].forEach(f => vm.runInContext(lire(f), ctx, { filename: f }));
const P = ctx.window.VRT_PROG, AT = ctx.window.VRT_ATELIER || {}, LABOS = ctx.window.LABO_DB;
const CARTE = require('./apprendre_carte.cjs');

/* Les gratuits sont la VITRINE : pris d'abord parmi ce qui illustre une leçon gratuite (lecons.js et apercus-*.js, sans verrou). */
exports.GRATUITS = {
  labo: { 'Physique': ['lv9', 'lv61'], 'Chimie': ['lv3', 'lv57'], 'SVT': ['lv5', 'lv28'], 'Mathématiques': ['lv67', 'lv16'], 'Géographie': ['lv7', 'lv18'],
    'Informatique': ['lv19'], 'GCE': ['lv40'], 'Enseignement technique': ['lv44'] },
  scene: { 'Français': ['ville-cruelle-deux-cents-kilos', 'tartuffe-sous-la-table'], 'Philosophie': ['tle-philo-passion-raison'], 'Histoire': ['histoire-douala-1884'],
    'Géographie': ['3e-geo-mangrove-douala'], 'ECM': ['3e-ecm-election-proportionnelle'], 'Anglais': ['3e-anglais-at-the-restaurant'], 'Allemand': ['3e-allemand-der-schulweg'],
    'Espagnol': ['3e-espagnol-en-el-medico'], 'Italien': ['1re-italien-fuga-dei-cervelli'], 'Chinois': ['1re-chinois-yundong-bi'], 'Arabe': ['tle-arabe-yawm-al-mara'],
    'Mathématiques': ['3e-maths-thales-hauteur-manguier'], 'Physique-Chimie': ['2nde-chimie-ph-savonnerie'], 'SVT': ['tle-svt-drepanocytose-conseil'],
    'Langues nationales': ['1re-langues-nationales-singulier-pluriel'], 'Cultures nationales': ['tle-cultures-funerailles-tradition-modernite'],
    'Orientation-conseil': ['tle-orientation-choisir-sa-filiere'] }
};
/* Leçon gratuite → scènes qui l'illustrent, quand la scène cite une autre leçon que la sienne. */
const VITRINE = {
  '3e-pct-ph': ['2nde-chimie-ph-savonnerie'], '3e-ecm-democratie': ['3e-ecm-election-proportionnelle'],
  '3e-svt-ressemblances': ['tle-svt-drepanocytose-conseil'], '3e-svt-adn': ['tle-svt-drepanocytose-conseil'], '3e-en-articles': ['3e-anglais-at-the-restaurant'],
  '1re-it-accordo': ['1re-italien-fuga-dei-cervelli'], '1re-zh-budan': ['1re-chinois-yundong-bi'], '1re-zh-ruguo': ['1re-chinois-yundong-bi'], '1re-c-philo-definitions': ['philo-socrate-courage'], '1re-d-philo-definitions': ['philo-socrate-courage'],
  '2nde-a-ln-nom-affixes': ['1re-langues-nationales-singulier-pluriel'], '5e-ln-syntagme-nominal': ['1re-langues-nationales-singulier-pluriel'],
  '2nde-a-orientation-nouvelles-matieres': ['tle-orientation-choisir-sa-filiere']
};

/* Scènes sans numéro de leçon : [classes, intitulé MINESEC, motif des leçons | null = non située]. */
const T3 = 'Tle A,Tle C,Tle D', S1 = '1re C,1re D', ST = 'Tle C,Tle D';
const oe = (c, m) => [[c, 'Français', m]];
const SCENES = {
  '1re-chimie-toles-corrosion': [[S1, 'Chimie', /couple oxydant|classification électro|corrosion/i]],
  '1re-physique-dynamo-velo': [[S1, 'Physique', /flux magn|induction électro|courant alternatif/i]],
  'tle-physique-datation-pirogue': [[ST, 'Physique', /réactions nucléaires$|radioactive - loi/i]],
  'tle-svt-drepanocytose-conseil': [[ST, 'SVTEEHB', /monohybridisme|autosomique|risque génétique|nouveaux allèles/i]],
  'tle-svt-massage-cardiaque': [['Tle D', 'SVTEEHB', /arrêt cardiaque/i]],
  'tle-svt-mont-cameroun-alerte': [['Tle D', 'SVTEEHB', /catastrophes naturelles/i]],
  'allemand-erste-begegnung': [['4e', 'Allemand', /^saluer|dialogue sur la famille/i]],
  'anglais-at-the-market': [['6e', 'Anglais', /buying and selling|inside a market/i]],
  'ecm-conseil-des-delegues': [['5e', 'ECM', /délégu|école|établissement|scolaire/i], ['4e', 'ECM', /milieu scolaire/i]],
  'espagnol-donde-esta': [['4e', 'Espagnol', /situ|localis|ubica|lieu|dónde|estar/i]],
  'histoire-douala-1884': [['4e', 'Histoire', /cameroun|colon|partage/i], ['3e', 'Histoire', /cameroun allemand|germano/i]],
  'philo-socrate-courage': [[T3, 'Philosophie', /philosophie antique|socrate|vertu|morale|courage|liberté/i]],
  // Français : les titres des leçons nomment parfois l'œuvre ; sinon la scène suit la classe (séquence 0).
  'arbre-fetiche-iroko': oe('5e', /arbre f[ée]tiche/i), 'arbre-fetiche-la-toupie': oe('5e', /arbre f[ée]tiche/i),
  'nkoum-wam-huitieme-notable': oe('5e', /wam/i), 'nkoum-wam-six-candidats': oe('5e', /wam/i),
  'pere-inconnu-deux-papas': oe('5e', /p[èe]re inconnu/i), 'pere-inconnu-je-suis-ton-pere': oe('5e', /p[èe]re inconnu/i),
  'attachement-democratie': oe('4e', /attachement/i), 'attachement-sol-natal-vautours': oe('4e', /attachement/i),
  'coeur-du-sahel-deux-filles': oe('4e', /c(oe|œ)ur du sahel/i), 'coeur-du-sahel-une-journee': oe('4e', /c(oe|œ)ur du sahel/i),
  'trois-pretendants-a-vendre': oe('4e', /prétendants/i), 'trois-pretendants-le-sorcier': oe('4e', /prétendants/i),
  'marmite-koka-mbala': oe('3e', /marmite/i), 'marmite-le-roi-et-ses-morts': oe('3e', /marmite/i),
  'petites-gouttes-la-porte': oe('3e', /petites gouttes/i), 'petites-gouttes-le-hibou': oe('3e', /petites gouttes/i),
  'ville-cruelle-deux-cents-kilos': oe('3e', /ville cruelle/i), 'ville-cruelle-koume-odilia': oe('3e', /ville cruelle/i),
  'bimanes-dans-la-foret': oe('6e', /bimanes/i), 'bimanes-le-savon': oe('6e', /bimanes/i),
  'chants-foret-course-truquee': oe('6e', /chants? de la for/i), 'chants-foret-poutre-d-eau': oe('6e', /chants? de la for/i),
  'korotoumou-hyene-impatiente': oe('6e', /korotoumou/i), 'korotoumou-le-miel': oe('6e', /korotoumou/i),
  'capitoline-l-enterrement': oe('2nde A,2nde C', /capitoline/i), 'capitoline-la-lettre': oe('2nde A,2nde C', /capitoline/i),
  'tartuffe-le-pauvre-homme': oe('2nde A,2nde C', /tartuffe/i), 'tartuffe-sous-la-table': oe('2nde A,2nde C', /tartuffe/i),
  'poemes-sauvages-grand-bassam': oe('2nde A,2nde C', /poèmes sauvages|œuvre poétique/i), 'poemes-sauvages-la-mosquee-bleue': oe('2nde A,2nde C', /poèmes sauvages|œuvre poétique/i),
  'balafon-lettres-a-mes-amis': oe('1re A', /balafon/i), 'balafon-marcinelle': oe('1re A', /balafon/i),
  'lion-perle-la-dot': oe('1re A,1re C,1re D', /lion et la perle/i), 'lion-perle-la-machine-a-timbres': oe('1re A,1re C,1re D', /lion et la perle/i),
  'tenebres-le-mensonge': oe('1re A,1re C,1re D', /t[ée]n[èe]bres/i), 'tenebres-les-tricoteuses': oe('1re A,1re C,1re D', /t[ée]n[èe]bres/i),
  'stances-je-me-croyais-poete': oe('Tle A', /stances/i), 'stances-le-savant-et-le-poete': oe('Tle A', /stances/i),
  'vieux-negre-cercle-de-chaux': oe(T3, /vieux n[èe]gre/i), 'vieux-negre-la-nuit-en-cellule': oe(T3, /vieux n[èe]gre/i),
  'ngum-la-mallette': oe(T3, /ngum/i), 'ngum-le-refus-de-fuir': oe(T3, /ngum/i)
};

/* ---------- Progression : leçon → séquence ---------- */
const lecons = (c, mt) => { const o = []; ((P[c] || {})[mt] || []).forEach((ch, i) => (ch[1] || []).forEach(l => o.push({ n: l[0], t: String(l[1]), s: l[2] || (mt === 'Français' && ((AT[c] || {}).seq || [])[i]) || 0 }))); return o; };
const slug = c => c.toLowerCase().replace(' ', '-');
/* Identifiants de matière de commun.js : ceux que lit vrt_matiere_famille(). */
const COM = vm.runInNewContext(lire('apprendre/commun.js').match(/var MATIERES = (\[[\s\S]*?\])\.map\(/)[1]);
const MID = {}, PAR = {}; COM.forEach(a => { PAR[a[0]] = a[4]; a[4].forEach(x => { if (!MID[x]) MID[x] = a[0]; }); });
const dejaDit = [], alerte = m => { if (dejaDit.indexOf(m) < 0) dejaDit.push(m); };

function relever(acc, c, mid, ls) {
  const k = slug(c) + '|' + mid; acc[k] = acc[k] || { s: new Set(), t: [] };
  ls.forEach(l => { acc[k].s.add(l.s); acc[k].n = (acc[k].n || []).concat(l.n); acc[k].t.push(l.n + '. ' + l.t.slice(0, 60)); });
}
const rendre = acc => Object.keys(acc).map(k => { const [c, m] = k.split('|'), s = [...acc[k].s].sort(); return { c, m, s, n: acc[k].n || [], t: acc[k].t }; });

/* ---------- Labos ---------- */
const table = { labo: {}, scene: {} };
LABOS.forEach(l => {
  const acc = {};
  (CARTE.labos[l.id] || []).forEach(([cs, m, rangs, mot]) => cs.split(',').forEach(c => {
    const L = [].concat(...(PAR[m] || []).map(x => lecons(c, x)));
    const pris = L.filter(x => (rangs ? rangs.indexOf(x.n) >= 0 : true) && mot.test(x.t));
    if (!pris.length) alerte(l.id + ' : rien en ' + c + '/' + m);
    relever(acc, c, m, pris);
  }));
  table.labo[l.id] = rendre(acc);
});

/* ---------- Scènes : mêmes règles que tools/controle_scenes_programme.cjs ---------- */
const src = lire('tools/controle_scenes_programme.cjs');
const outils = vm.runInNewContext('(function(P){' + ['const MAT=', 'function classes', 'const norm=', 'const STOP=', 'const mots=', 'function sim'].map(d => src.split('\n').find(l => l.startsWith(d))).join('\n') + '\nreturn {MAT:MAT,classes:classes,sim:sim}})')(P);
const nums = s => { const o = []; s.replace(/(\d+)\s*[-–à]\s*(\d+)|(\d+)/g, (_, a, b, c) => { if (a) for (let i = +a; i <= +b; i++) o.push(i); else o.push(+c); }); return o; };
const DOSSIER = path.join(R, 'scenes');
exports.lireScene = h => { const m = h.match(/<script>\s*(window\.SCENE\s*=[\s\S]*?)<\/script>/); if (!m) return null; const x = { window: {} }; vm.runInNewContext(m[1], x); return x.window.SCENE; };
const discipline = {}, decor = {};
fs.readdirSync(DOSSIER).filter(f => /^[^_].*\.html$/.test(f)).sort().forEach(f => {
  const S = exports.lireScene(fs.readFileSync(path.join(DOSSIER, f), 'utf8')); if (!S) return;
  const id = f.replace('.html', ''), acc = {}; discipline[id] = S.discipline; decor[id] = S.decor;
  if (SCENES[id]) {
    SCENES[id].forEach(([cs, mt, mot]) => cs.split(',').forEach(c => {
      const pris = lecons(c, mt).filter(x => mot.test(x.t));
      relever(acc, c, MID[mt], pris.length ? pris : [{ n: '-', t: '(non située)', s: 0 }]);
    }));
  } else {
    const re = /\b(le[cç]ons?|lessons?|TD|TP|dossiers?|s[ée]ances?|titles?|titres?)\s*(\d[\d\s,\-–à]*(?:(?:et|and)\s+[\d\s\-–]+)?)\s*(?:\(([^)]*)\))?/gi; let r;
    while ((r = re.exec(S.programme || ''))) {
      const lab = r[1].toLowerCase(), num = nums(r[2]), parRang = /^le/.test(lab);
      const et = /^dossier/.test(lab) ? 'dossier' : /^s/.test(lab) ? 'séance' : /^tit/.test(lab) ? 'title' : lab;
      outils.classes(S.niveau).forEach(c => (outils.MAT[S.discipline] || []).forEach(mt => {
        const pris = lecons(c, mt).filter(x => { if (parRang) return num.indexOf(x.n) >= 0; const m = x.t.match(/^\s*(TD|TP|Dossier|Séance|Title|Titre)\s*N?°?\s*(\d+)/i); return m && m[1].toLowerCase().replace('titre', 'title') === et && num.indexOf(+m[2]) >= 0; });
        if (pris.length && (id === 'tle-cultures-tam-tam-parleur' || !r[3] || outils.sim(r[3], pris.map(x => x.t).join(' / ')) >= .3)) relever(acc, c, MID[mt], pris);
      }));
    }
  }
  table.scene[id] = rendre(acc);
  if (!table.scene[id].length) alerte('scène ' + id + ' : aucune leçon trouvée');
});

/* ---------- Gratuits : contrôle de la règle ---------- */
const gratuit = { labo: {}, scene: {} };
Object.keys(exports.GRATUITS).forEach(t => Object.keys(exports.GRATUITS[t]).forEach(m => {
  const l = exports.GRATUITS[t][m]; if (l.length > 2) alerte(t + ' ' + m + ' : plus de 2 gratuits');
  l.forEach(i => { if (!table[t][i]) alerte(t + ' gratuit inconnu : ' + i); gratuit[t][i] = m; });
}));
LABOS.forEach(l => { if (!!l.gratuit !== !!gratuit.labo[l.id]) alerte(l.id + ' : gratuit = ' + !!l.gratuit + ' dans chunks/labo.js, ' + !!gratuit.labo[l.id] + ' dans la liste'); });

/* ---------- Leçon gratuite → scènes à montrer ---------- */
/* lecons.js peut contenir aussi l'aperçu de leçons payantes (verrou) : elles ne sont pas la vitrine. */
fs.readdirSync(path.join(R, 'apprendre')).filter(f => /^apercus-.*\.js$/.test(f)).sort().forEach(f => vm.runInContext(lire('apprendre/' + f), ctx, { filename: f }));
const TOUTES = ctx.window.VRT_LECONS, LE = {}; Object.keys(TOUTES).forEach(i => { const L = TOUTES[i]; if (!L.verrou && !(L.parties || []).some(p => p && p.verrou)) LE[i] = L; });
const vitrine = {}, offertes = {}, net = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
Object.keys(LE).forEach(id => {
  const L = LE[id], l = [].concat(...(PAR[L.m] || []).map(x => lecons(L.c, x))).find(x => L.rang ? x.n === L.rang : net(x.t).indexOf(net(L.cle)) >= 0);
  offertes[id] = l ? l.s : 0;
  const o = (VITRINE[id] || []).concat(L.scenes || []).filter((s, i, a) => table.scene[s] && a.indexOf(s) === i);
  if (l) Object.keys(table.scene).forEach(s => { if (o.indexOf(s) < 0 && table.scene[s].some(x => x.c === slug(L.c) && x.m === L.m && x.n.indexOf(l.n) >= 0)) o.push(s); });
  o.sort((a, b) => !!gratuit.scene[b] - !!gratuit.scene[a]);
  if (o.length) vitrine[id] = o.slice(0, 2);
});
Object.keys(VITRINE).forEach(id => { if (!TOUTES[id]) alerte('vitrine : leçon gratuite inconnue ' + id); else if (!LE[id]) console.log('  vitrine : ' + id + ' est devenue payante, à remplacer'); VITRINE[id].forEach(s => { if (!table.scene[s]) alerte('vitrine : scène inconnue ' + s); }); });
exports.vitrine = vitrine; exports.lecons = LE;
exports.table = table; exports.gratuit = gratuit; exports.discipline = discipline;

/* ---------- Sorties ---------- */
if (require.main === module) {
  if (process.argv.includes('--liste')) {
    ['labo', 'scene'].forEach(t => Object.keys(table[t]).forEach(i => console.log((gratuit[t][i] ? '* ' : '  ') + i + ' → ' + (table[t][i].map(x => x.c + '/' + x.m + ' S' + x.s.join('')).join(' ; ') || '(aucune leçon)'))));
  }
  let php = "<?php\n// FICHIER GÉNÉRÉ par tools/acces_labos_scenes.cjs — ne pas éditer à la main.\n// Labo ou scène → true (gratuit) ou liste de [classe, matière, séquences] ; [] = sans leçon, ouvert à toute formule.\nreturn [\n";
  const court = { l: {}, s: {}, f: vitrine, o: offertes, d: {} };
  [].concat(...Object.values(vitrine)).forEach(s => { court.d[s] = decor[s]; });
  ['labo', 'scene'].forEach(t => {
    php += "  '" + t + "' => [\n";
    Object.keys(table[t]).sort().forEach(i => {
      const g = gratuit[t][i], l = table[t][i];
      php += "    '" + i + "' => " + (g ? 'true' : '[' + l.map(x => "['" + x.c + "','" + x.m + "',[" + x.s.join(',') + ']]').join(',') + ']') + ',\n';
      court[t[0]][i] = g ? 1 : l.map(x => [x.c, x.s.filter(Boolean)]);
    });
    php += '  ],\n';
  });
  php += '];\n';
  const js = '/* GÉNÉRÉ par tools/acces_labos_scenes.cjs — étiquettes des cartes ; le verrou est au serveur (api/_acces_ressources.php).\n   l : labos, s : scènes ; 1 = gratuit, sinon [[classe, séquences], …]. f : leçon gratuite → ses scènes ;\n   o : leçon gratuite → sa séquence ; d : décor de ces scènes. */\nwindow.VRT_ACCES=' + JSON.stringify(court) + ';\n'
    + '/* « Séquence 2 », « Séquences 2 et 3 », ou « Abonnés » ; dans la classe demandée si elle est concernée. */\n'
    + 'window.VRT_ACCES.dire=function(t,id,classe){var a=(this[t]||{})[id];if(a===1)return "Gratuit";if(!a||!a.length)return "Abonnés";'
    + 'var c=String(classe||"").toLowerCase().replace(" ","-"),l=a.filter(function(x){return x[0]===c||(c&&x[0].indexOf(c+"-")===0)}),s=[];(l.length?l:a).forEach(function(x){x[1].forEach(function(n){if(s.indexOf(n)<0)s.push(n)})});s.sort();'
    + 'return !s.length||s.length>3?"Abonnés":(s.length>1?"Séquences ":"Séquence ")+(s.length>1?s.slice(0,-1).join(", ")+" et "+s[s.length-1]:s[0])};\n';
  /* Le module des labos porte la même table (l'application ne charge pas apprendre/). */
  const chunk = lire('chunks/labo.js').replace(/\n\/\* ACCÈS[\s\S]*$/, '\n').replace(/\n+$/, '\n')
    + '\n/* ACCÈS : GÉNÉRÉ par tools/acces_labos_scenes.cjs. */\n' + js.slice(js.indexOf('window.VRT_ACCES=')).replace('window.VRT_ACCES=' + JSON.stringify(court), 'window.VRT_ACCES=window.VRT_ACCES||' + JSON.stringify({ l: court.l }));
  let perime = 0;
  [['api/_acces_ressources.php', php], ['apprendre/acces.js', js], ['chunks/labo.js', chunk]].forEach(([f, t]) => {
    const a = fs.existsSync(path.join(R, f)) ? lire(f).replace(/\r\n/g, '\n') : '';
    if (a === t) return; perime++;
    if (process.argv.includes('--verifie')) console.error(f + ' est périmé : relancez node tools/acces_labos_scenes.cjs'); else fs.writeFileSync(path.join(R, f), t);
  });
  dejaDit.forEach(m => console.error('ERREUR : ' + m));
  const nb = t => Object.keys(table[t]).length;
  console.log(nb('labo') + ' labos dont ' + Object.keys(gratuit.labo).length + ' gratuits, ' + nb('scene') + ' scènes dont ' + Object.keys(gratuit.scene).length + ' gratuites' + (perime ? ' ; ' + perime + ' fichier(s) ' + (process.argv.includes('--verifie') ? 'périmé(s)' : 'écrit(s)') : ' ; à jour'));
  if (dejaDit.length || (perime && process.argv.includes('--verifie'))) process.exit(1);
}
