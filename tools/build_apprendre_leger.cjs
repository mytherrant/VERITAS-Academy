#!/usr/bin/env node
/* Chargement léger d'Apprendre (25/12/2026, Jacques : « la taille risque de ralentir le site »).
   Avant : chaque page de leçon chargeait lecons.js (3,3 Mo) et les aperçus de toute la classe (jusqu'à 6 Mo).
   Produit apprendre/leger/ (NON versionné : fabriqué par la CI juste avant le dépôt, jamais périmé) :
     recherche.json      titres de TOUTES les leçons, pour la barre « Chercher une leçon » (assets/recherche-lecon.js) ;
     cat.js              titres et rangs des leçons de lecons.js, toutes classes ;
     c-<classe>.js       titres, rangs et quiz offerts d'une classe ;
     l-<classe>-<n>.js   leçons entières, par paquets d'environ 150 Ko ;
     s-<source>.js       sources _src des schémas animés et de la carte mentale.
   Les sources (lecons.js, apercus-*.js) ne changent pas. apprendre/leger.js charge le tout, avec repli sur elles.
   Usage : node tools/build_apprendre_leger.cjs */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), crypto = require("crypto");
const A = path.join(__dirname, "..", "apprendre"), D = path.join(A, "leger"), S = path.join(A, "_src"), PAQUET = 150 * 1024;
const lire = f => fs.readFileSync(f, "utf8"), h = s => crypto.createHash("md5").update(s).digest("hex").slice(0, 8);
const slug = c => c.toLowerCase().replace(/\s+/g, "-");
const MUET = { log() {}, warn() {}, error() {} };
function registre(textes) { const c = { console: MUET }; c.window = c; vm.createContext(c); textes.forEach(t => vm.runInContext(t, c)); return c.VRT_LECONS; }
const base = lire(path.join(A, "lecons.js")), LB = registre([base]);
const ap = {}; fs.readdirSync(A).filter(f => /^apercus-.*\.js$/.test(f)).forEach(f => { ap[f.slice(8, -3)] = lire(path.join(A, f)); });
const sources = fs.readdirSync(S).filter(f => f.endsWith(".js")).sort(), T = {}; sources.forEach(f => { T[f] = lire(path.join(S, f)); });

/* Schémas animés : ce sont des fonctions, elles restent dans leurs sources. On relève les sources de chaque leçon et on VÉRIFIE. */
const anim = L => (L && L.parties || []).map(p => typeof p.anim === "function" ? p.anim + "|" + p.animT : "").join("§").replace(/§+$/, ""); /* une partie sans schéma ajoutée à la fin (entraînement) ne compte pas */
function sourcesDe(id, L) {
  if (!anim(L).replace(/§/g, "")) return null;
  const l = ["00-noyau.js"].concat(sources.filter(f => f !== "00-noyau.js" && T[f].includes('"' + id + '"')));
  let ok = false; try { ok = anim(registre(l.map(f => T[f]))[id]) === anim(L); } catch (e) { }
  if (!ok) throw new Error(id + " : schéma animé non reproduit depuis _src (lecons.js est-il à jour ?)");
  return l;
}
const LOURD = ["parties", "enquete", "apc", "objectifs", "intro", "accroche", "denouement", "agir", "revision", "exo"];
function leger(L, avecQuiz) { const o = {}; Object.keys(L).forEach(k => { if (!LOURD.includes(k) && (k !== "quiz" || avecQuiz)) o[k] = L[k]; }); if (!o.quiz) o.quiz = []; return o; }

fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true });
const trouvables = [];
const servies = new Set(["00-carte-mentale.js"]), cat = {}, classes = [...new Set(Object.values(LB).map(L => L.c))]; let n = 0, paquets = 0, max = 0;
Object.keys(ap).forEach(s => { const c = Object.values(registre([base, ap[s]])).map(L => L.c).find(c => slug(c) === s); if (c && !classes.includes(c)) classes.push(c); });
classes.forEach(c => {
  const s = slug(c), R = ap[s] ? registre([base, ap[s]]) : LB, ids = Object.keys(R).filter(id => R[id].c === c), idx = {};
  ids.sort((a, b) => R[a].m < R[b].m ? -1 : R[a].m > R[b].m ? 1 : (R[a].rang || 0) - (R[b].rang || 0) || (R[a].ordre || 0) - (R[b].ordre || 0));
  let lot = {}, poids = 0, k = 0;
  const vider = () => {
    if (!poids) return; const t = "VRT_LG.pleines(" + JSON.stringify(lot) + ");\n", f = "l-" + s + "-" + (++k) + ".js";
    fs.writeFileSync(path.join(D, f), t); Object.keys(lot).forEach(id => { idx[id].f = f + "?v=" + h(t); }); paquets++; max = Math.max(max, t.length); lot = {}; poids = 0;
  };
  ids.forEach(id => {
    const t = JSON.stringify(R[id]); if (poids && poids + t.length > PAQUET) vider();
    lot[id] = JSON.parse(t); poids += t.length; idx[id] = leger(R[id], true); n++;
    const src = sourcesDe(id, R[id]); if (src) { src.forEach(f => servies.add(f)); idx[id].src = src.map(f => "s-" + f + "?v=" + h(T[f])); }
  });
  vider(); ids.forEach(id => trouvables.push([id, R[id]]));
  /* l'ordre d'écriture d'origine est conservé : il départage des leçons de même rang */
  const o = {}; Object.keys(R).forEach(id => { if (idx[id]) o[id] = idx[id]; });
  fs.writeFileSync(path.join(D, "c-" + s + ".js"), "VRT_LG.legeres(" + JSON.stringify(o) + ");\n");
  Object.keys(LB).forEach(id => { if (LB[id].c === c) { cat[id] = leger(LB[id], false); cat[id].f = idx[id].f; if (idx[id].src) cat[id].src = idx[id].src; } });
});
const oc = {}; Object.keys(LB).forEach(id => { oc[id] = cat[id]; });
fs.writeFileSync(path.join(D, "cat.js"), "VRT_LG.legeres(" + JSON.stringify(oc) + ");\n");
/* Index de recherche : [id, titre, n° de classe, n° de matière, chapitre]. Titres seulement : rien du contenu réservé. */
const NOMS = {}, src = fs.readFileSync(path.join(A, "commun.js"), "utf8"); src.replace(/^\s*\["([a-z0-9-]+)", "([^"]+)", "m-/gm, (x, i, n) => { NOMS[i] = n; });
const cr = [], mr = [], rang = (t, v) => { let i = t.indexOf(v); return i < 0 ? t.push(v) - 1 : i; };
const lr = trouvables.filter(x => x[1].titre).map(([id, L]) => [id, L.titre.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").trim(), rang(cr, L.c), rang(mr, NOMS[L.m] || L.m)].concat(L.cle && L.cle !== L.titre ? [String(L.cle).slice(0, 60)] : []));
if (lr.length < 1000) throw new Error("index de recherche trop court : " + lr.length + " leçons");
fs.writeFileSync(path.join(D, "recherche.json"), JSON.stringify({ c: cr, m: mr, l: lr }));
servies.forEach(f => fs.writeFileSync(path.join(D, "s-" + f), T[f]));
console.log(`leger/ : ${n} leçons, ${classes.length} classes, ${paquets} paquets (le plus gros : ${Math.round(max / 1024)} Ko), ${servies.size} sources`);
