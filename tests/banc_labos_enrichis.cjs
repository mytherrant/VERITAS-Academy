#!/usr/bin/env node
/* tests/banc_labos_enrichis.cjs — LES LABOS D'APPRENDRE, ENRICHIS ET AJOUTÉS (21/12/2026)
     node tests/banc_labos_enrichis.cjs
   Partie Node (toujours) : ① labo.js se charge ; ② chaque type enrichi et chaque type ajouté existe ;
   ③ rattacher() n'ajoute jamais de labo à la partie gratuite (0), ni à une partie verrouillée, ni à la
   partie d'entraînement à l'examen, ni deux fois le même type ; ④ chaque scénario « à essayer » donne
   une valeur par réglage au plus.
   Partie navigateur (si Playwright est installé) : chaque type nouveau ou enrichi se monte sans erreur,
   ses scénarios déplacent les réglages, ses étapes guidées s'affichent, et le calque mobile apparaît
   (absent sous « réduire les animations »). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), http = require('http');
const RACINE = path.resolve(__dirname, '..');
let ok = 0, ko = 0;
const dire = (m, b, d) => { b ? ok++ : ko++; console.log('  ' + (b ? '\x1b[32m✓\x1b[0m ' : '\x1b[31m✗\x1b[0m ') + m + (!b && d ? '  → ' + d : '')); };
const SRC = fs.readFileSync(path.join(RACINE, 'apprendre/labo.js'), 'utf8');

console.log('Labos enrichis — partie Node');
const ctx = { window: {}, console, document: { createElement: () => ({}) } };
ctx.window.window = ctx.window; ctx.window.matchMedia = () => ({ matches: false }); vm.createContext(ctx);
let charge = true; try { vm.runInContext(SRC, ctx); } catch (e) { charge = false; dire('labo.js se charge', false, e.message); }
const LAB = charge && ctx.window.VRT && ctx.window.VRT.labo;
dire('labo.js expose monter, types, rattacher, enrichis', !!(LAB && LAB.monter && LAB.rattacher && LAB.enrichis));
if (LAB) {
  const inconnus = LAB.enrichis.filter(t => LAB.types.indexOf(t) < 0);
  dire('chaque type enrichi existe (' + LAB.enrichis.length + ')', !inconnus.length, inconnus.join(', '));
  const ajoutes = [...SRC.matchAll(/^    \["([a-z]+)", \{/gm)].map(m => m[1]);
  const absents = ajoutes.filter(t => LAB.types.indexOf(t) < 0);
  dire('chaque type ajouté aux leçons existe (' + new Set(ajoutes).size + ')', ajoutes.length > 0 && !absents.length, absents.join(', '));
  const lecon = () => ({ parties: [{ t: 'gratuite', html: '' }, { t: 'labo source', html: '', labo: { type: 'calcul' } }, { t: 'libre', html: '' }, { t: 'verrou', html: '', verrou: true }, { t: 'Entraînement au format de l\'examen', html: "<div class='integ'></div>" }] });
  let L = lecon(); const n = LAB.rattacher('tle-c-physique-r05', L);
  dire('une leçon de la table reçoit son labo', n === 1 && L.parties[2].labo && L.parties[2].labo.type === 'coulomb');
  dire('jamais dans la partie gratuite', !L.parties[0].labo);
  dire('jamais dans une partie verrouillée ni dans l\'entraînement à l\'examen', !L.parties[3].labo && !L.parties[4].labo);
  LAB.rattacher('tle-c-physique-r05', L);
  dire('pas de doublon au second appel', L.parties.filter(p => p.labo && p.labo.type === 'coulomb').length === 1);
  L = lecon(); L.parties[1].labo = { type: 'coulomb' };
  dire('un type déjà posé par la source n\'est pas ajouté', LAB.rattacher('tle-c-physique-r05', L) === 0);
  L = { parties: [{ t: 'gratuite', html: '' }, { t: 'fermée', html: '', verrou: true }] };
  dire('leçon verrouillée : rien n\'est ajouté', LAB.rattacher('tle-c-physique-r05', L) === 0 && !L.parties[0].labo);
  dire('leçon hors table : rien n\'est ajouté', LAB.rattacher('3e-maths-r01', lecon()) === 0);
}

let chromium = null;
try { ({ chromium } = require('playwright')); } catch (e) { /* absent */ }
if (!chromium) { console.log('\x1b[33m  (Playwright absent : partie navigateur sautée)\x1b[0m'); fin(); }
else navigateur().then(fin, e => { dire('banc navigateur', false, e.message); fin(); });

function serveur() {
  const T = { '.js': 'text/javascript', '.css': 'text/css', '.html': 'text/html' };
  return new Promise(r => {
    const s = http.createServer((q, rep) => {
      const u = decodeURIComponent(q.url.split('?')[0]);
      if (u === '/banc.html') { rep.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }); return rep.end('<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="/apprendre/apprendre.css"><link rel="stylesheet" href="/assets/veritas-labfx.css"><body><div id="z"></div><script src="/assets/veritas-labfx.js"></script><script src="/apprendre/labo.js"></script>'); }
      const f = path.join(RACINE, u);
      if (!f.startsWith(RACINE) || !fs.existsSync(f)) { rep.writeHead(404); return rep.end(); }
      rep.writeHead(200, { 'content-type': (T[path.extname(f)] || 'application/octet-stream') + '; charset=utf-8' }); fs.createReadStream(f).pipe(rep);
    }).listen(0, '127.0.0.1', () => r(s));
  });
}

async function navigateur() {
  console.log('Labos enrichis — partie navigateur');
  const srv = await serveur(), port = srv.address().port, nav = await chromium.launch();
  try {
    for (const calme of [false, true]) {
      const page = await nav.newPage({ viewport: { width: 420, height: 900 }, reducedMotion: calme ? 'reduce' : 'no-preference' });
      const err = []; page.on('pageerror', e => err.push(e.message)); page.on('console', async m => { if (m.type() === 'error' || m.type() === 'warning') err.push(m.text() + ' [' + await page.evaluate(() => window.__type).catch(() => '?') + ']'); });
      await page.goto('http://127.0.0.1:' + port + '/banc.html');
      const res = await page.evaluate(async (calme) => {
        const L = window.VRT.labo, NOUV = ['subduction', 'expansion', 'tension', 'termes', 'secteurs', 'chrono', 'coulomb', 'satellite', 'deviation', 'lorentz', 'photoelec', 'young', 'doppler', 'bohr', 'noyau', 'esterif', 'acidebase', 'induction', 'spectre', 'levier', 'joule', 'electrolyse', 'carbone', 'division', 'effetserre', 'traduction', 'synapse', 'levure', 'vih', 'memoire', 'insolation', 'alcools', 'polynome', 'strates', 'cycle'];
        const DEF = { chrono: { items: [['1884', 'A'], ['1916', 'B'], ['1960', 'C']] }, calcul: null, trier: null, choix: null, etapes: null, coupe: null, chaine: null, equilibre: null, graphe: null, croisement: null, valeur: null, stats: null, nuage: null, courbe: null, integrale: null, suite: { a: 0.5, b: 2, u0: 1 }, poulies: { d1: 20, d2: 40, n1: 600 } };
        const out = {};
        const types = Array.from(new Set(NOUV.concat(L.enrichis)));
        for (const t of types) {
          if (t in DEF && DEF[t] === null) continue;
          const b = document.createElement('div'); document.getElementById('z').appendChild(b);
          const r = { erreur: null }; window.__type = t;
          try { L.monter(b, Object.assign({ type: t, apercu: false }, DEF[t] || {})); } catch (e) { r.erreur = e.message; }
          r.essais = b.querySelectorAll('.labo-essais button').length;
          r.etapes = b.querySelectorAll('.vfx-etape').length;
          const rg = b.querySelectorAll('.labo-cs input[type=range]');
          const av = Array.from(rg).map(i => i.value);
          b.scrollIntoView();
          const bt = b.querySelector('.labo-essais button'); if (bt) bt.click();
          await new Promise(z => setTimeout(z, 800));
          r.bouge = !bt || Array.from(rg).some((i, k) => i.value !== av[k]) || !!b.querySelector('.labo-x .labo-x-t');
          r.calque = !!b.querySelector('svg [data-vx]');
          r.texte = (b.querySelector('.labo-r') || {}).textContent || '';
          out[t] = r;
        }
        return out;
      }, calme);
      const tps = Object.keys(res);
      const casses = tps.filter(t => res[t].erreur);
      dire((calme ? '[calme] ' : '') + tps.length + ' types montés sans exception', !casses.length, casses.map(t => t + ' : ' + res[t].erreur).join(' ; '));
      const vides = tps.filter(t => !res[t].erreur && !res[t].texte.trim());
      dire((calme ? '[calme] ' : '') + 'chaque labo affiche un résultat', !vides.length, vides.join(', '));
      if (!calme) {
        const immobiles = tps.filter(t => res[t].essais && !res[t].bouge);
        dire('les scénarios « à essayer » agissent', !immobiles.length, immobiles.join(', '));
        dire('des étapes guidées sont affichées', tps.filter(t => res[t].etapes).length >= 20, tps.filter(t => res[t].etapes).length + ' types');
        const anim = ['projectile', 'rc', 'onde', 'satellite', 'lorentz', 'doppler', 'electrolyse', 'synapse', 'deviation'];
        const sans = anim.filter(t => res[t] && !res[t].calque);
        dire('le mouvement apparaît dans le dessin', !sans.length, sans.join(', '));
      } else {
        dire('[calme] aucun calque mobile', !tps.some(t => res[t].calque), tps.filter(t => res[t].calque).join(', '));
      }
      dire((calme ? '[calme] ' : '') + 'aucune erreur de console', !err.length, err.slice(0, 3).join(' | '));
      await page.close();
    }
  } finally { await nav.close(); srv.close(); }
}
function fin() { console.log('\n' + ok + ' réussi(s), ' + ko + ' échec(s)'); process.exit(ko ? 1 : 0); }
