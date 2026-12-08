#!/usr/bin/env node
/* VÉRITAS — Catalogue des épreuves de l'« évaluation par lien » (03/12/2026).
 *
 * L'enseignant ne tape pas de questions : il choisit une épreuve VÉRITAS
 * (séquentielle, examen blanc, annale) et la publie en lien. Le serveur
 * (api/evaluer.php) doit donc connaître, pour chaque épreuve, sa classe, sa
 * matière, sa durée et les leçons qu'elle évalue — sans relire 400 pages à
 * chaque requête. Ce fichier les relève dans les pages PUBLIQUES déjà
 * générées (tools/sequentielles.cjs, tools/annales.cjs) :
 *   - ressources/sequentielles/<id>.html : attributs data-* de .ax-outils,
 *     liste « Les leçons évaluées » (ul.sq-lecons) ;
 *   - ressources/annales/<id>.html + tools/annales/_liste.json.
 * Le SUJET n'est pas recopié ici : le serveur le lit dans la page publique
 * (bloc .ax-sujet) et, pour une séquentielle, complète par la suite protégée
 * (uploads/protected/apprendre/<id>.json). Rien de protégé ne passe donc par
 * ce fichier, qui est suivi par git (dépôt public).
 *
 * Sorties :
 *   api/_evaluer_catalogue.php  — tableau PHP id → fiche
 *   assets/evaluer-sujet.css    — styles des sujets (fractions, figures, en-têtes)
 * Régénéré par la CI (étape GEO), comme api/_lecons_sequences.php :
 *   node tools/evaluer_catalogue.cjs            → écrit les fichiers
 *   node tools/evaluer_catalogue.cjs --verifie  → code 1 si un fichier est périmé
 */
'use strict';
const fs = require('fs');
const path = require('path');

const R = path.resolve(__dirname, '..');
const SEQ = path.join(R, 'ressources/sequentielles');
const ANN = path.join(R, 'ressources/annales');
const SORTIE = path.join(R, 'api/_evaluer_catalogue.php');
const CSS_SORTIE = path.join(R, 'assets/evaluer-sujet.css');

const dec = (s) => String(s || '')
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&apos;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const attr = (html, nom) => { const m = html.match(new RegExp('\\s' + nom + '="([^"]*)"')); return m ? dec(m[1]) : ''; };
const texte = (h) => dec(String(h).replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

/* Classe lisible depuis le préfixe d'identifiant : 3e, 1re-a → 1re A, tle-c → Tle C. */
function classeLisible(slug) {
  const m = String(slug).match(/^(\d)(e|re)(?:-([a-z]+))?$/) || String(slug).match(/^(tle|2nde)(?:-([a-z]+))?$/);
  if (!m) return slug;
  if (m[1] === 'tle' || m[1] === '2nde') return (m[1] === 'tle' ? 'Tle' : '2nde') + (m[2] ? ' ' + m[2].toUpperCase() : '');
  return m[1] + m[2] + (m[3] ? ' ' + m[3].toUpperCase() : '');
}

const fiches = {};

/* ── Épreuves séquentielles et examens blancs ───────────────────────────── */
for (const f of fs.readdirSync(SEQ).filter((x) => /\.html$/.test(x) && x !== 'index.html').sort()) {
  const html = fs.readFileSync(path.join(SEQ, f), 'utf8');
  const tag = (html.match(/<div class="ax-outils"[^>]*>/) || [''])[0];
  const id = attr(tag, 'data-id');
  if (!id || id + '.html' !== f) continue;
  const m = id.match(/^(.+?)-(seq(\d)|blanc(?:-t(\d)-(\d))?)-([a-z0-9-]+)$/);
  if (!m) continue;
  const titre = attr(tag, 'data-titre');
  const lecons = [];
  const ul = html.match(/<ul class="sq-lecons">([\s\S]*?)<\/ul>/);
  if (ul) for (const li of ul[1].match(/<li>[\s\S]*?<\/li>/g) || []) { const t = texte(li); if (t && !/^Activités d'intégration$/i.test(t)) lecons.push(t); }
  const type = m[3] ? 'sequentielle' : (m[4] ? 'blanc_trimestre' : 'blanc');
  fiches[id] = {
    t: type,
    ti: titre,
    c: classeLisible(m[1]),
    cs: m[1],
    m: (titre.split(',')[0] || m[6]).trim(),
    ms: m[6],
    s: m[3] ? Number(m[3]) : (m[4] ? Number(m[4]) * 2 : 0),       // séquence (un blanc de trimestre T clôt la séquence 2T)
    tr: m[4] ? Number(m[4]) : (m[3] ? Math.ceil(Number(m[3]) / 2) : 0),
    n: m[5] ? Number(m[5]) : 0,                                     // n° du sujet blanc (A, B, C d'une même période)
    min: Number(attr(tag, 'data-min')) || 60,
    meta: attr(tag, 'data-meta'),
    u: '/ressources/sequentielles/' + f,
    pub: false,                                                     // corrigé protégé
    suite: attr(tag, 'data-suite') === '1',                         // sujet complété par uploads/protected/apprendre/<id>.json
    l: lecons,
  };
}

/* ── Annales (corrigé PUBLIC : l'enseignant en est averti) ──────────────── */
const liste = JSON.parse(fs.readFileSync(path.join(R, 'tools/annales/_liste.json'), 'utf8'));
for (const a of liste) {
  const f = path.join(ANN, a.id + '.html');
  if (!fs.existsSync(f)) continue;
  const html = fs.readFileSync(f, 'utf8');
  const tag = (html.match(/<div class="ax-outils"[^>]*>/) || [''])[0];
  const classes = String(a.classes || '').split(',').map((s) => s.trim()).filter(Boolean);
  fiches[a.id] = {
    t: 'annale',
    ti: attr(tag, 'data-titre') || (a.matiere + ' — ' + a.nomExamen + ' ' + a.annee),
    c: classes[0] || '',
    cs: '',
    cc: classes,                                                    // une annale peut servir à plusieurs classes (1re C, 1re D)
    m: a.matiere,
    ms: a.m,
    s: 0, tr: 0, n: 0,
    ex: a.nomExamen, an: a.annee, se: a.serie || '',
    min: Number(attr(tag, 'data-min')) || 120,
    meta: attr(tag, 'data-meta'),
    u: a.u,
    pub: true,
    suite: false,
    l: [],
  };
}

/* ── Écriture ────────────────────────────────────────────────────────────── */
function enPhp(v, ind) {
  const pad = '  '.repeat(ind);
  if (Array.isArray(v)) return '[' + v.map((x) => enPhp(x, ind + 1)).join(', ') + ']';
  if (v && typeof v === 'object') {
    return '[\n' + Object.keys(v).map((k) => pad + '  ' + enPhp(k, 0) + ' => ' + enPhp(v[k], ind + 1)).join(',\n') + '\n' + pad + ']';
  }
  if (typeof v === 'number') return String(v);
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  return "'" + String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
}
const ids = Object.keys(fiches).sort();
const tri = {}; for (const id of ids) tri[id] = fiches[id];
const php = '<?php\n'
  + '/* GÉNÉRÉ par tools/evaluer_catalogue.cjs — NE PAS ÉDITER À LA MAIN.\n'
  + '   Épreuves VÉRITAS publiables en « évaluation par lien » (api/evaluer.php).\n'
  + '   t : sequentielle | blanc_trimestre | blanc | annale ; c : classe ; m : matière ;\n'
  + '   s : séquence ; tr : trimestre ; n : n° du sujet blanc ; min : durée ; u : page publique ;\n'
  + '   pub : corrigé public (annales) ; suite : sujet complété par la partie protégée ; l : leçons évaluées. */\n'
  + "if (realpath((string) ($_SERVER['SCRIPT_FILENAME'] ?? '')) === __FILE__) { http_response_code(404); exit; }\n"
  + 'return ' + enPhp(tri, 0) + ';\n';

const css = '/* GÉNÉRÉ par tools/evaluer_catalogue.cjs depuis tools/annales/_annales.css et\n'
  + '   tools/sequentielles/_sequentielles.css — styles des sujets dans la page /e/ et\n'
  + '   l\'espace enseignant. NE PAS ÉDITER À LA MAIN. */\n'
  + fs.readFileSync(path.join(R, 'tools/annales/_annales.css'), 'utf8').trim() + '\n'
  + fs.readFileSync(path.join(R, 'tools/sequentielles/_sequentielles.css'), 'utf8').trim() + '\n';

const verifie = process.argv.includes('--verifie') || process.argv.includes('--controle');
const lire = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n') : '');
if (verifie) {
  const perimes = [[SORTIE, php], [CSS_SORTIE, css]].filter(([f, c]) => lire(f) !== c).map(([f]) => path.relative(R, f));
  if (perimes.length) { console.error('✗ périmé : ' + perimes.join(', ') + ' — relancer node tools/evaluer_catalogue.cjs'); process.exit(1); }
  console.log('✓ catalogue des évaluations à jour (' + ids.length + ' épreuves)');
} else {
  fs.writeFileSync(SORTIE, php);
  fs.writeFileSync(CSS_SORTIE, css);
  const parType = {}; for (const id of ids) parType[tri[id].t] = (parType[tri[id].t] || 0) + 1;
  console.log('✓ ' + ids.length + ' épreuves → ' + path.relative(R, SORTIE) + ' ' + JSON.stringify(parType));
}
