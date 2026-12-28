#!/usr/bin/env node
/* Leçons PAYANTES des classes intermédiaires (6e, 5e, 4e, 2nde A, 2nde C) — 22/12/2026.
   Demande de Jacques : « même les leçons des classes intermédiaires sont payantes, juste quelques-unes
   gratuites pour pousser à l'abonnement, comme pour les classes d'examen ». Même règle que
   build_apprendre_payant.cjs : la PREMIÈRE leçon de chaque trimestre (par matière) reste entière ;
   les autres n'offrent que l'en-tête, la situation-problème, les objectifs et la 1re partie.

   Le dépôt est PUBLIC : le texte payant ne doit pas être dans apprendre/_src.
     <privé>/*.js   les sources COMPLÈTES (copies intégrales des fichiers de _src qui posent ou enrichissent
                    une leçon intermédiaire, et les fichiers neufs). On écrit là, jamais dans _src.
     _src/<même nom> version PUBLIQUE générée : les appels qui posent ou enrichissent une leçon
                    intermédiaire sont retirés (premier argument = identifiant « 6e-… », « 5e-… », « 4e-… »,
                    « 2nde-a-… », « 2nde-c-… », ou tableau qui en commence par un) ; VRT_A (animations) reste.
     _src/00-zz-inter-apercus.js   début public des leçons (leçons gratuites entières), GÉNÉRÉ.
     <dépôt>/uploads/protected/apprendre/<id>.json   suite payante, à déposer par FTP (servie par api/apprendre.php).
   Contrôles (bloquants) : chaîne publique = aperçus pour les leçons intermédiaires, IDENTIQUE à la chaîne
   complète pour toutes les autres ; aucun long texte d'une suite payante dans les sources publiques.
   Usage : node tools/build_apprendre_inter.cjs <dossier_privé> <dossier_dépôt> [--importer]
     --importer : première fois, copie dans <privé> les fichiers de _src concernés (sans écraser). */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const args = process.argv.slice(2), IMPORTER = args.includes("--importer");
const [PRIV, DEPOT] = args.filter(a => !a.startsWith("--"));
if (!PRIV || !DEPOT) { console.error("Usage : node tools/build_apprendre_inter.cjs <privé> <dépôt> [--importer]"); process.exit(2); }
const RAC = path.dirname(__dirname), APP = path.join(RAC, "apprendre"), SRC = path.join(APP, "_src");
const GEN = "00-zz-inter-apercus.js";
const RE_ID = /^(6e|5e|4e|2nde-[ac])-/;
const CLASSES = new Set(["6e", "5e", "4e", "2nde A", "2nde C"]);

/* ───────────── Lexeur JS minimal (chaînes, gabarits, commentaires, regex) ───────────── */
function lexer(s) {
  const T = []; let i = 0;
  const prevSig = () => T.length ? T[T.length - 1] : null;
  const reOk = () => { const p = prevSig(); if (!p) return true; if (p.t === "p") return !/^[)\]}]$/.test(p.v); if (p.t === "id") return /^(return|typeof|case|in|of|new|delete|void|throw|else|do)$/.test(p.v); return false; };
  function chaine(q) { let j = i + 1; while (j < s.length && s[j] !== q) { if (s[j] === "\\") j++; j++; } return j + 1; }
  function gabarit(j) { j++; while (j < s.length && s[j] !== "`") { if (s[j] === "\\") { j += 2; continue; } if (s[j] === "$" && s[j + 1] === "{") { j = expr(j + 2); continue; } j++; } return j + 1; }
  function expr(j) { // jusqu'à la } fermante, en sautant chaînes et gabarits imbriqués
    let d = 1;
    while (j < s.length) {
      const c = s[j];
      if (c === "'" || c === '"') { let k = j + 1; while (k < s.length && s[k] !== c) { if (s[k] === "\\") k++; k++; } j = k + 1; continue; }
      if (c === "`") { j = gabarit(j); continue; }
      if (c === "{") d++; else if (c === "}") { d--; if (!d) return j + 1; }
      j++;
    }
    return j;
  }
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === "/" && s[i + 1] === "/") { while (i < s.length && s[i] !== "\n") i++; continue; }
    if (c === "/" && s[i + 1] === "*") { const k = s.indexOf("*/", i + 2); i = k < 0 ? s.length : k + 2; continue; }
    if (c === "'" || c === '"') { const e = chaine(c); T.push({ t: "str", s: i, e, v: s.slice(i + 1, e - 1) }); i = e; continue; }
    if (c === "`") { const e = gabarit(i); T.push({ t: "tpl", s: i, e }); i = e; continue; }
    if (c === "/" && reOk()) { let j = i + 1, cl = false; while (j < s.length) { if (s[j] === "\\") { j += 2; continue; } if (s[j] === "[") cl = true; else if (s[j] === "]") cl = false; else if (s[j] === "/" && !cl) break; else if (s[j] === "\n") break; j++; } j++; while (/[a-z]/i.test(s[j] || "")) j++; T.push({ t: "re", s: i, e: j }); i = j; continue; }
    if (/[A-Za-z_$]/.test(c)) { let j = i + 1; while (/[\w$]/.test(s[j] || "")) j++; T.push({ t: "id", s: i, e: j, v: s.slice(i, j) }); i = j; continue; }
    if (/[0-9]/.test(c)) { let j = i + 1; while (/[\w.]/.test(s[j] || "")) j++; T.push({ t: "num", s: i, e: j }); i = j; continue; }
    T.push({ t: "p", s: i, e: i + 1, v: c }); i++;
  }
  return T;
}
/* Retire les appels-instructions dont le 1er argument désigne une leçon intermédiaire (VRT_A excepté). */
function depouiller(s) {
  const T = lexer(s), coupes = [];
  for (let k = 0; k < T.length; k++) {
    const t = T[k], p = T[k - 1];
    if (t.t !== "id" || (p && !(p.t === "p" && /^[;{}]$/.test(p.v)))) continue;
    let j = k, nom = t.v;
    while (T[j + 1] && T[j + 1].v === "." && T[j + 2] && T[j + 2].t === "id") { j += 2; nom += "." + T[j].v; }
    if (!T[j + 1] || T[j + 1].v !== "(" || nom === "VRT_A" || /^(function|if|for|while|switch|return)$/.test(t.v)) continue;
    const a = T[j + 2], b = T[j + 3];
    const vise = (a && a.t === "str" && RE_ID.test(a.v)) || (a && a.v === "[" && b && b.t === "str" && RE_ID.test(b.v));
    if (!vise) continue;
    let d = 0, m = j + 1;
    for (; m < T.length; m++) { const v = T[m].v; if (T[m].t === "p") { if (v === "(" || v === "[" || v === "{") d++; else if (v === ")" || v === "]" || v === "}") { d--; if (!d) break; } } }
    let fin = T[m].e; if (T[m + 1] && T[m + 1].v === ";") fin = T[m + 1].e;
    coupes.push([t.s, fin, nom]); k = m;
  }
  let out = s;
  for (const [a, b] of coupes.reverse()) out = out.slice(0, a) + "/* (leçon intermédiaire : source privée) */" + out.slice(b);
  return { out, n: coupes.length };
}

/* ───────────── Évaluation d'une chaîne de sources (comme lecons.js dans le navigateur) ───────────── */
function evaluer(fichiers) {
  const ctx = { window: {}, console };
  ctx.window.window = ctx.window; vm.createContext(ctx);
  vm.runInContext(fichiers.map(([, t]) => t + "\n;").join("\n"), ctx, { filename: "chaine.js" });
  return ctx.window.VRT_LECONS;
}
const sansFn = o => JSON.parse(JSON.stringify(o, (k, v) => (typeof v === "function" || k === "ordre" || k === "anim" || k === "animT") ? undefined : v));

/* ───────────── Règle des leçons offertes (identique à build_apprendre_payant.cjs) ───────────── */
global.window = {};
eval(fs.readFileSync(path.join(APP, "progressions.js"), "utf8"));
const PROG = window.VRT_PROG, CARTE = {};
{ const t = fs.readFileSync(path.join(APP, "commun.js"), "utf8");
  for (const m of t.matchAll(/\["([a-z]+)",\s*"[^"]+",\s*"[^"]+",\s*\[[^\]]*\],\s*(\[[^\]]*\])/g)) CARTE[m[1]] = JSON.parse(m[2]); }
function premierDuTrimestre(l) {
  const vus = new Set();
  for (const s of CARTE[l.m] || []) for (const ch of ((PROG[l.c] || {})[s] || [])) {
    if (!vus.has(ch[2])) { vus.add(ch[2]); if (ch[1][0] && ch[1][0][0] === l.rang) return true; }
  }
  return false;
}

/* ───────────── 1. Sources privées ───────────── */
fs.mkdirSync(PRIV, { recursive: true });
const lus = f => fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n");
if (IMPORTER) {
  let n = 0;
  for (const f of fs.readdirSync(SRC).filter(x => x.endsWith(".js") && x !== GEN)) {
    const t = lus(path.join(SRC, f));
    if (!/["'](6e|5e|4e|2nde-[ac])-[a-z0-9]/.test(t) || f === "00-noyau.js") continue;
    if (fs.existsSync(path.join(PRIV, f))) continue;
    fs.writeFileSync(path.join(PRIV, f), t); n++;
  }
  console.log(`importés dans le privé : ${n} fichier(s)`);
}
const PRIVES = fs.readdirSync(PRIV).filter(x => x.endsWith(".js")).sort();
if (!PRIVES.length) { console.error("Aucune source privée : lancer d'abord avec --importer."); process.exit(1); }

/* ───────────── 2. Chaîne complète ───────────── */
const noms = [...new Set(fs.readdirSync(SRC).filter(x => x.endsWith(".js") && x !== GEN).concat(PRIVES))].sort();
const complet = noms.map(f => [f, PRIVES.includes(f) ? lus(path.join(PRIV, f)) : lus(path.join(SRC, f))]);
const F = evaluer(complet);
const err = [];
const inter = Object.keys(F).filter(id => CLASSES.has(F[id].c) || RE_ID.test(id));
/* Quiz : la bonne réponse ne doit pas rester à la même place dans toute la leçon (lecon.html ne mélange pas les
   choix). Quand toutes les questions ont le même « b », on la déplace à la place (crc(id) + i) % nombre de choix,
   les leurres gardant leur ordre. Déterministe ; le texte de la bonne réponse est vérifié inchangé. */
const crc = t => { let h = 0; for (const c of t) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const POSITION = /\b(réponse|choix|option|proposition)\s+[abcdABCD1-4]\b|\b(première|deuxième|troisième|quatrième|dernière)\s+(réponse|proposition|option)/i;
let repartis = 0;
for (const id of inter) {
  const q = F[id].quiz || [];
  q.forEach((x, i) => { if (POSITION.test(x.e || "")) err.push(`${id} : l'explication de la question ${i + 1} cite une position`); });
  if (q.length < 2 || new Set(q.map(x => x.b)).size > 1) continue;
  q.forEach((x, i) => {
    const bonne = x.r[x.b], autres = x.r.filter((_, k) => k !== x.b), nb = (crc(id) + i) % x.r.length;
    autres.splice(nb, 0, bonne); x.r = autres; x.b = nb;
    if (x.r[x.b] !== bonne) err.push(`${id} : question ${i + 1}, bonne réponse altérée`);
  });
  repartis++;
}
for (const id of inter) { const q = F[id].quiz || []; if (q.length > 2 && new Set(q.map(x => x.b)).size === 1) err.push(`${id} : bonne réponse toujours à la même place`); }
for (const id of inter) if (!RE_ID.test(id)) err.push(`${id} : classe ${F[id].c} mais identifiant sans préfixe de classe (le dépouillement ne le verrait pas)`);

/* ───────────── 3. Aperçus + suites ───────────── */
const lignes = [], suites = {}; let libres = 0, payantes = 0;
for (const id of inter.sort((a, b) => F[a].ordre - F[b].ordre)) {
  const l = sansFn(F[id]);
  let pub;
  if (!l.payant && (l.gratuit || premierDuTrimestre(l))) { pub = Object.assign({}, l, { gratuit: true }); libres++; }
  else {
    const parties = l.parties || [];
    if (parties.length < 2) err.push(`${id} : moins de deux parties, rien à réserver`);
    pub = Object.assign({}, l, { verrou: true, nq: (l.quiz || []).length, revision: [], exo: "", quiz: [],
      parties: [parties[0]].concat(parties.slice(1).map(p => ({ t: p.t, verrou: true }))) });
    delete pub.denouement;
    suites[id] = Object.assign({ parties: parties.slice(1), revision: l.revision || [], exo: l.exo || "", quiz: l.quiz || [] }, l.denouement ? { denouement: l.denouement } : {});
    payantes++;
  }
  lignes.push(`VRT_L(${JSON.stringify(id)},${JSON.stringify(pub)});`);
}
const gen = "/* Fichier GÉNÉRÉ par tools/build_apprendre_inter.cjs : début public des leçons des classes intermédiaires\n" +
  "   (6e, 5e, 4e, 2nde A, 2nde C). Leçons gratuites entières ; les autres : suite réservée aux abonnés (api/apprendre.php).\n" +
  "   Ne pas modifier : les sources complètes sont hors dépôt (apprendre_prive/sources_inter). */\n" + lignes.join("\n") + "\n";

/* ───────────── 4. Versions publiques des fichiers privés ───────────── */
const publics = {}; let coupes = 0;
for (const f of PRIVES) { const r = depouiller(lus(path.join(PRIV, f))); publics[f] = r.out; coupes += r.n; }

/* ───────────── 5. Contrôles ───────────── */
const chainePub = noms.map(f => [f, PRIVES.includes(f) ? publics[f] : lus(path.join(SRC, f))]);
chainePub.splice(chainePub.findIndex(([f]) => f > GEN), 0, [GEN, gen]);
let G;
try { G = evaluer(chainePub); } catch (e) { err.push(`chaîne publique : ${e.message}`); }
if (G) {
  const attendu = {}; for (const ln of lignes) { const m = /^VRT_L\(("[^"]+"),([\s\S]*)\);$/.exec(ln); attendu[JSON.parse(m[1])] = JSON.parse(m[2]); }
  for (const id of Object.keys(F)) {
    const a = JSON.stringify(sansFn(G[id] || {})), b = JSON.stringify(attendu[id] ? attendu[id] : sansFn(F[id]));
    if (a !== b) err.push(`${id} : la chaîne publique diffère de l'attendu (${attendu[id] ? "aperçu" : "leçon d'une autre classe"}) — un appel non dépouillé ?`);
  }
  for (const id of Object.keys(G)) if (!F[id]) err.push(`${id} : n'existe que dans la chaîne publique`);
  /* animations : chaque partie animée de la chaîne complète l'est aussi dans la publique */
  for (const id of inter) (F[id].parties || []).forEach((p, i) => { if (p.anim && !((G[id].parties || [])[i] || {}).anim) err.push(`${id} : animation de la partie ${i + 1} perdue`); });
  /* fuites : aucun long texte d'une suite payante dans les sources publiques */
  const brut = chainePub.map(([, t]) => t).join("\n").replace(/\\(.)/g, "$1");
  const brutN = brut.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const textes = o => { const r = []; JSON.stringify(o, (k, v) => { if (typeof v === "string" && v.length >= 60 && !/^<svg|^data:/.test(v)) r.push(v); return v; }); return r; };
  /* un texte déjà dans l'aperçu (rappel de la 1re partie) ou commun à plusieurs leçons (gabarit) n'est pas une fuite */
  const norm = t => t.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 50);
  const apercuN = gen.replace(/\\(.)/g, "$1").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  const freq = {}; for (const s of Object.values(suites)) for (const b of new Set(textes(s).map(norm))) freq[b] = (freq[b] || 0) + 1;
  /* Textes publics par ailleurs, vérifiés le 22/12/2026 : l'animation (VRT_A, publique) de la leçon sur le judaïsme
     reprend une phrase de sa réponse ; l'exercice de la relative est partagé avec la leçon gratuite 3e-fr-relative. */
  const TOLERES = ["Le judaïsme et le christianisme sont deux religion", "La subordonnée relative est complément de l'antécé"];
  let fuites = 0;
  for (const [id, s] of Object.entries(suites)) for (const t of textes(s)) {
    const bout = norm(t);
    if (bout.length >= 40 && freq[bout] < 3 && !apercuN.includes(bout) && !TOLERES.includes(bout) && brutN.includes(bout)) { if (fuites++ < (+process.env.FUITES || 12)) err.push(`${id} : fuite possible « ${bout} »`); }
  }
  if (fuites > 12) err.push(`… ${fuites} fuites possibles au total`);
}
if (err.length) { console.error(err.join("\n")); console.error(`\n${err.length} erreur(s) : rien n'a été écrit.`); process.exit(1); }

/* ───────────── 6. Écritures ───────────── */
fs.writeFileSync(path.join(SRC, GEN), gen);
for (const f of PRIVES) fs.writeFileSync(path.join(SRC, f), publics[f]);
const dest = path.join(DEPOT, "uploads", "protected", "apprendre");
fs.mkdirSync(dest, { recursive: true });
for (const [id, s] of Object.entries(suites)) fs.writeFileSync(path.join(dest, id + ".json"), JSON.stringify(s));
fs.writeFileSync(path.join(PRIV, "_complet.json"), JSON.stringify(Object.fromEntries(inter.map(id => [id, sansFn(F[id])]))));
console.log(`quiz répartis : ${repartis} leçon(s)`);
console.log(`${inter.length} leçons intermédiaires : ${libres} gratuites, ${payantes} à verrou ; ${coupes} appels retirés de ${PRIVES.length} fichiers publics.`);
console.log(`Suites : ${dest}`);
