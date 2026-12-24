#!/usr/bin/env node
/* Liens entre leçons d'Apprendre : chaque leçon renvoie vers ce qu'il faut revoir avant, vers les autres matières et vers la suite.
   Entrée : tools/liens_apprendre/notions.txt   notion | matières | expression du titre | mots du texte
   Sortie : apprendre/liens-<classe>.js (générés, un par classe : la page n'en charge qu'un) ; et apprendre/liens.js (liens_apprendre/affichage.js + versions)
   Contenu : L { leçon : [cibles] }, C [ [id, titre, matière, classe, séquence (0 = offerte)] ], M { mot : [cible, notion, famille] }, N { leçon : notions }
   Usage : node tools/build_apprendre_liens.cjs [--controle] [--liste] */
const fs = require("fs"), path = require("path"), vm = require("vm");
const A = path.join(__dirname, "..", "apprendre"), err = [], LANGUES = /^(anglais|allemand|espagnol|italien|chinois|arabe|latin|grec|ln)$/;
/* commun.js range les leçons dans le programme (rang et chapitre) : même calcul que la page */
const coffre = { getItem() { return null; }, setItem() {}, removeItem() {} }, ctx = { location: { search: "" }, fetch: () => Promise.reject(new Error("hors ligne")), setTimeout() { return 0; }, clearTimeout() {}, localStorage: coffre, sessionStorage: coffre };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ["progressions.js", "lecons.js", "ressources.js", ...fs.readdirSync(A).filter(f => /^apercus-.*\.js$/.test(f)).sort(), "atelier.js", "commun.js"]) vm.runInContext(fs.readFileSync(path.join(A, f), "utf8"), ctx, { filename: f });
const V = ctx.VRT_LECONS, ids = Object.keys(V), rang = c => ({ "6e": 0, "5e": 1, "4e": 2, "3e": 3, "2nde": 4, "1re": 5, "Tle": 6 })[c.split(" ")[0]], serie = c => c.split(" ")[1] || "";
const EXCLU = /entraînement|présentation du programme|évaluation diagnostique|^rappels|^intégration|bilan de départ|^exercice/i;
const NOT = [], debut = t => { let p = 0, a = [""]; for (const x of t) { if (x === "(") p++; if (x === ")") p--; if (x === "|" && !p) a.push(""); else a[a.length - 1] += x; } return new RegExp(a.map(x => "(?<![a-zà-ÿœ])(?:" + x + ")").join("|"), "i"); };
/* séquence de chaque leçon : affichée sur le lien ; l'accès, lui, est décidé par api/apprendre.php quand la page s'ouvre */
const SEQ = {}; for (const m of fs.readFileSync(path.join(A, "..", "api", "_lecons_sequences.php"), "utf8").matchAll(/'([a-z0-9-]+)' => (\d)/g)) SEQ[m[1]] = +m[2];
fs.readFileSync(path.join(__dirname, "liens_apprendre", "notions.txt"), "utf8").split(/\r?\n/).filter(l => l.trim() && l[0] !== "#").forEach(l => {
  const c = l.split(" | ").map(x => x.trim()); if (c.length !== 4) return err.push("4 champs attendus : " + l);
  if (NOT.some(n => n.k === c[0])) return err.push("notion en double : " + c[0]);
  NOT.push({ k: c[0], m: c[1].split(" "), re: debut(c[2]), mots: c[3] === "-" ? [] : c[3].split("|") });
});
/* notions de chaque leçon, puis mots rares du titre (même matière seulement) */
const N = {}, I = {}, vide = new Set("les des une dans par pour avec sur aux est son ses qui que leur leurs entre quelques notion notions généralités introduction ".split(" ")), mots = t => new Set((t.toLowerCase().match(/[a-zà-ÿœα-ωℂℝ]{3,}/g) || []).filter(x => !vide.has(x)).map(x => x.replace(/s$/, "")));
const df = {}, W = {};
ids.forEach(i => { const l = V[i]; N[i] = NOT.filter(n => (n.m.includes(l.m) || n.m[0] === "*") && n.re.test(l.titre)).map(n => n.k); N[i].forEach(k => (I[k] = I[k] || []).push(i)); W[i] = mots(l.titre); W[i].forEach(x => { const k = l.m + x; df[k] = (df[k] || 0) + 1; }); });
const par = {}; ids.forEach(i => (par[V[i].m] = par[V[i].m] || []).push(i));
const poids = (m, x) => Math.log(par[m].length / df[m + x]), norme = i => Math.sqrt([...W[i]].reduce((s, x) => s + poids(V[i].m, x) ** 2, 0)) || 1, NO = {}; ids.forEach(i => NO[i] = norme(i));
const simi = (a, b) => { let s = 0; W[a].forEach(x => { if (W[b].has(x)) s += poids(V[a].m, x) ** 2; }); return s / NO[a] / NO[b]; };
const racine = t => t.toLowerCase().replace(/[^a-zà-ÿœ0-9]+/g, " ").trim().split(" ").slice(0, 4).join(" ");
const libre = i => V[i].parties.every(p => p.html);
/* une leçon d'une autre série du même niveau n'apporte rien si la série de l'élève l'a déjà */
const proche = (a, b) => { const x = V[a].c, y = V[b].c; return serie(x) && serie(y) ? (serie(x) === serie(y) ? 1 : 0) : 1; };
function liens(a) {
  const l = V[a], ra = rang(l.c), S = new Map();
  N[a].forEach(k => I[k].forEach(b => { if (b !== a) S.set(b, (S.get(b) || 0) + 1 + 2 / Math.sqrt(I[k].length)); }));
  par[l.m].forEach(b => { if (b === a) return; const s = simi(a, b); if (s > (LANGUES.test(l.m) ? .55 : .42)) S.set(b, (S.get(b) || 0) + 2 * s); });
  const T = [...S].filter(([b]) => !EXCLU.test(V[b].titre) && racine(V[b].titre) !== racine(l.titre) | rang(V[b].c) !== ra)
    .filter(([b]) => !(rang(V[b].c) === ra && V[b].c !== l.c && par[V[b].m].some(i => V[i].c === l.c)))
    .map(([b, s]) => ({ b, d: Math.sign(rang(V[b].c) - ra), autre: V[b].m !== l.m, s: s + .6 * proche(a, b) + (V[b].m === l.m ? .3 * simi(a, b) : 0) + (libre(b) ? .15 : 0) - .1 * Math.abs(rang(V[b].c) - ra) }))
    .sort((x, y) => y.s - x.s || (x.b < y.b ? -1 : 1));
  const pris = [], vu = new Set([racine(l.titre) + l.c]);
  const prendre = (f, n) => { for (const t of T) { if (!n) break; const q = racine(V[t.b].titre); if (pris.includes(t.b) || vu.has(q) || !f(t)) continue; vu.add(q); pris.push(t.b); n--; } };
  prendre(t => t.d < 0 && !t.autre, 1); prendre(t => t.autre && t.d <= 0, 1); prendre(t => t.d > 0, 1); prendre(t => t.d === 0, 2); prendre(() => 1, 5 - pris.length);
  /* une leçon d'intégration, de rappel ou de pratique renvoie aux leçons qu'elle mobilise : celles qui la précèdent */
  if (pris.length < 3 && (EXCLU.test(l.titre) || /^(td|tp|dossier)\b/i.test(l.titre))) {
    const v = par[l.m].filter(b => V[b].c === l.c && V[b].n < l.n && !EXCLU.test(V[b].titre)).sort((x, y) => V[y].n - V[x].n);
    v.slice(0, 5).forEach(b => { const q = racine(V[b].titre); if (pris.length < 3 && !pris.includes(b) && !vu.has(q)) { vu.add(q); pris.push(b); } });
  }
  /* rien trouvé ou presque : le même chapitre, ou le même genre de séance (« Reading: … »), sans répéter la précédente et la suivante */
  if (pris.length < 3) {
    const g = (l.titre.match(/^([^:]{3,40}) ?:/) || [])[1], v = par[l.m].filter(b => V[b].c === l.c).sort((x, y) => V[x].n - V[y].n), p = v.indexOf(a);
    const f = v.filter((b, i) => Math.abs(i - p) > 1 && !EXCLU.test(V[b].titre)).map(b => [b, (l.chap && V[b].chap === l.chap ? 2 : 0) + (g && V[b].titre.startsWith(g) ? 1 : 0) + simi(a, b)]).filter(x => x[1] >= .35).sort((x, y) => y[1] - x[1] || Math.abs(v.indexOf(x[0]) - p) - Math.abs(v.indexOf(y[0]) - p));
    f.slice(0, 6).forEach(x => { const q = racine(V[x[0]].titre); if (pris.length < 3 && !pris.includes(x[0]) && !vu.has(q)) { vu.add(q); pris.push(x[0]); } });
  }
  return pris.slice(0, 5);
}
/* mots du texte : la meilleure leçon de la notion, dans la classe de l'élève d'abord */
const cible = (k, c, m) => (I[k] || []).filter(i => !EXCLU.test(V[i].titre) && !/^(td|tp|dossier)\b/i.test(V[i].titre)).map(i => { const d = rang(V[i].c) - rang(c); return [i, (V[i].c === c ? 5 : d < 0 ? 3 + d * .3 : d > 0 ? 1.5 - d * .3 : 0)]; }).filter(x => x[1] > 0);
const slug = c => c.toLowerCase().replace(/\s+/g, "-"), classes = [...new Set(ids.map(i => V[i].c))], sorties = {}, nb = {};
const net = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
classes.forEach(c => {
  const C = [], ix = {}, L = {}, M = {}, Nn = {}, k = i => { if (!(i in ix)) { ix[i] = C.length; C.push([i, V[i].titre, V[i].m, V[i].c, libre(i) ? 0 : SEQ[i]]); } return ix[i]; };
  ids.filter(i => V[i].c === c).forEach(i => { const p = liens(i); nb[p.length] = (nb[p.length] || 0) + 1; if (p.length) L[i] = p.map(k); });
  NOT.forEach(n => n.mots.forEach(w => {
    const t = cible(n.k, c); if (!t.length) return;
    /* le mot figure dans le titre : c'est la leçon qui en parle le mieux */
    t.forEach(x => { if (net(V[x[0]].titre).includes(net(w))) x[1] += 1.5; }); t.sort((x, y) => y[1] - x[1] || V[x[0]].titre.length - V[y[0]].titre.length || (x[0] < y[0] ? -1 : 1));
    if (M[w]) return err.push("mot en double : " + w); M[w] = [k(t[0][0]), n.k, /^(maths|info|physique|pct|chimie)$/.test(n.m[0]) ? 1 : n.m[0] === "francais" ? 2 : 0];
  }));
  ids.filter(i => V[i].c === c && N[i].length).forEach(i => Nn[i] = N[i].join(" "));
  sorties["liens-" + slug(c) + ".js"] = "/* Fichier GÉNÉRÉ par tools/build_apprendre_liens.cjs : ne pas modifier à la main. */\nwindow.VRT_LIENS=" + JSON.stringify({ C, L, M, N: Nn }) + ";\n";
});
const sommes = {}; Object.keys(sorties).forEach(f => sommes[f.slice(6, -3)] = require("crypto").createHash("md5").update(sorties[f]).digest("hex").slice(0, 8));
sorties["liens.js"] = fs.readFileSync(path.join(__dirname, "liens_apprendre", "affichage.js"), "utf8").replace(/\r/g, "").replace("/*VERSIONS*/{}", JSON.stringify(sommes));
ids.forEach(i => { if (!SEQ[i]) err.push(i + " : leçon sans séquence"); });
[...new Set(err)].length && (console.log([...new Set(err)].join("\n")), process.exit(1));
if (process.argv.includes("--liste")) ids.forEach(i => console.log(i + " = " + V[i].titre + " > " + liens(i).map(b => V[b].c + " " + V[b].m + " : " + V[b].titre).join(" || ")));
const verifie = process.argv.includes("--controle"); let ko = 0;
Object.entries(sorties).forEach(([f, s]) => { const p = path.join(A, f); if (verifie) { if (!fs.existsSync(p) || fs.readFileSync(p, "utf8") !== s) { console.log(f + " n'est pas à jour"); ko++; } } else fs.writeFileSync(p, s); });
if (ko) process.exit(1);
console.log(ids.length + " leçons, liens par leçon : " + JSON.stringify(nb) + " ; " + Object.entries(sorties).map(([f, s]) => f.slice(6, -3) + " " + Math.round(s.length / 1024) + " Ko").join(", "));
