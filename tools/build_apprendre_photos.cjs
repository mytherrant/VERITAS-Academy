#!/usr/bin/env node
/* Photothèque d'Apprendre : vraies photos libres de droits, une seule fois chacune, pour toutes les matières.
   Entrées : tools/photos_apprendre/banque.txt   code | légende | question | réponse
             « code@de » reprend l'image « code » avec une légende dans la langue du cours (de, es, en, it)
             tools/photos_apprendre/credits.json { code: { aut, lic, lurl, page, w, h } } (fiche Wikimedia Commons ; « dessin VERITAS » pour les écrans de photos_apprendre/ecrans.cjs ;
             captures Microsoft : fenêtre entière, non modifiée, sans nom de compte, « Used with permission from Microsoft »)
             tools/photos_apprendre/lecons.txt   clé de leçon | [partie:]code …   ou   matières ~ expression du titre | codes
   La clé est l'identifiant de la leçon ; « 1re-histoire-x » vaut pour 1re-a, 1re-c et 1re-d. Partie 0 = première partie.
   Sortie : apprendre/photos.js (généré, ne pas modifier) ; images : apprendre/photos/<code>.webp (55 Ko au plus).
   Usage : node tools/build_apprendre_photos.cjs [--controle] */
const fs = require("fs"), path = require("path"), vm = require("vm");
const R = path.join(__dirname, ".."), D = path.join(__dirname, "photos_apprendre"), A = path.join(R, "apprendre"), MAX = 55 * 1024;
const lignes = f => fs.readFileSync(path.join(D, f), "utf8").split(/\r?\n/).filter(l => l.trim() && l[0] !== "#").map(l => l.split(" | ").map(x => x.trim()));
const cr = JSON.parse(fs.readFileSync(path.join(D, "credits.json"), "utf8")), err = [], B = {}, L = {}, vus = new Set();
const LIBRE = /^(public domain|cc0|cc by(-sa)? [\d.]+|cc-by(-sa)?-[\d.]+|no restrictions|ogl|usage libre|attribution$|l?gpl|mpl|fal$|dessin veritas$|création originale$|used with permission from microsoft$)/i;
lignes("banque.txt").forEach(l => {
  const [c, leg, q, r] = l, i = c.split("@")[0], x = cr[i], img = path.join(A, "photos", i + ".webp");
  if (l.length !== 4) return err.push(c + " : 4 champs attendus");
  if (B[c]) err.push(c + " : en double");
  if (!x) return err.push(c + " : sans crédit");
  /* Exception unique (31/12/2026) : les couvertures des œuvres au programme (codes cv-), déjà publiées sur les pages d'œuvres,
     citées dans les leçons qui étudient le paratexte. Toute autre image doit rester sous licence libre. */
  if (!LIBRE.test(x.lic) && !(c.indexOf("cv-") === 0 && /^couverture citée/i.test(x.lic))) err.push(c + " : licence non libre ou inconnue « " + x.lic + " »");
  if (!fs.existsSync(img)) err.push(c + " : image absente"); else if (fs.statSync(img).size > MAX) err.push(c + " : trop lourde");
  if (/—/.test(l.join())) err.push(c + " : tiret long");
  B[c] = [leg, q, r, x.aut || "", x.lic, x.lurl || "", x.page.replace("https://commons.wikimedia.org/wiki/", ""), x.w, x.h];
});
const ctx = { console, VRT: {}, VRT_LECONS: {} }; ctx.window = ctx; vm.createContext(ctx);
for (const f of ["lecons.js", ...fs.readdirSync(A).filter(f => /^apercus-.*\.js$/.test(f)).sort()]) vm.runInContext(fs.readFileSync(path.join(A, f), "utf8"), ctx, { filename: f });
const cle = id => id.replace(/^(1re|tle|2nde)-[acd]-/, "$1-"), ids = {};
Object.entries(ctx.VRT_LECONS).forEach(([id, l]) => { [id, cle(id)].forEach(k => { ids[k] = Math.max(ids[k] || 0, (l.parties || []).length); }); });
const REGLES = [], placer = (v, n, qui) => { const l = v.split(/\s+/).map(x => { const m = x.match(/^(?:(\d+):)?(.+)$/), p = +(m[1] || 0); if (!B[m[2]]) err.push(qui + " : photo inconnue " + m[2]); if (n && p >= n) err.push(qui + " : partie " + p + " absente"); return [p, m[2]]; }); if (l.length > 6) err.push(qui + " : plus de 6 photos"); return l; };
lignes("lecons.txt").forEach(x => {
  const r = x[0].match(/^([a-z ]+) ~ (.+)$/), v = x[1] || "";
  if (r) return REGLES.push({ m: r[1].split(" "), re: new RegExp(r[2], "i"), v, n: 0, t: x[0] });
  if (!(x[0] in ids)) return err.push("leçon inconnue " + x[0]); if (L[x[0]]) err.push("leçon répétée " + x[0]);
  L[x[0]] = placer(v, ids[x[0]], x[0]);
});
/* règles par titre : la dernière partie (entraînement à l'examen) ne reçoit jamais de photo */
Object.entries(ctx.VRT_LECONS).forEach(([id, l]) => {
  if (L[id] || L[cle(id)]) return; const r = REGLES.find(r => r.m.includes(l.m) && r.re.test(l.titre)); if (!r) return; r.n++; if (r.v === "-") return;
  const n = (l.parties || []).length, p = placer(r.v, 0, id).filter(x => x[0] < Math.max(1, n - 1)); if (p.length) L[id] = p;
});
REGLES.filter(r => !r.n).forEach(r => console.log("règle sans leçon : " + r.t));
Object.values(L).forEach(l => l.forEach(x => vus.add(x[1])));
/* même photos pour toutes les séries : une seule entrée */
Object.keys(L).forEach(id => { const k = cle(id); if (k === id) return; const f = Object.keys(ctx.VRT_LECONS).filter(i => cle(i) === k); if (f.every(i => L[i] && JSON.stringify(L[i]) === JSON.stringify(L[id]))) { const v = L[id]; f.forEach(i => delete L[i]); L[k] = v; } });
if (process.argv.includes("--liste")) Object.entries(ctx.VRT_LECONS).forEach(([id, l]) => { const p = L[id] || L[cle(id)]; if (p) console.log(id + " = " + l.titre.slice(0, 60) + " > " + p.map(x => x.join(":")).join(" ")); });
const reste = Object.keys(B).filter(c => !vus.has(c));
const js = '/* Fichier GÉNÉRÉ par tools/build_apprendre_photos.cjs : ne pas modifier à la main. */\n(function(W){"use strict";\nvar B=' + JSON.stringify(B) + ',\nL=' + JSON.stringify(L) + ';\n' +
`function e(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function figure(c){var b=B[c],g=c.split("@")[1],n;if(!b)return"";n=g==="en"||/^(What|Who|Why|How|Where|When|Which|Is|Are|Do|Does|Did|Can)\\b/.test(b[1])?["Picture: ","resized","Look: "]:g==="es"||/^¿/.test(b[1])?["Imagen: ","reducida","Observa: "]:g==="de"||/^(Was|Wer|Wie|Wo|Warum|Wann|Welche[rsnm]?|Woher|Wohin|Woraus|Womit)\\b/.test(b[1])?["Bild: ","verkleinert","Schau: "]:["Image : ","réduite","Observe : "];
return'<figure class="illus photo"><img class="photo-i" src="/apprendre/photos/'+c.split("@")[0]+'.webp" width="'+b[7]+'" height="'+b[8]+'" alt="'+e(b[0])+'" loading="lazy" decoding="async"><figcaption>'+e(b[0])+'<small>'+(b[4]==="dessin VERITAS"?"Dessin VERITAS":n[0]+e(b[3]||"auteur inconnu")+", "+(b[5]?'<a href="'+e(b[5])+'" target="_blank" rel="noopener license">'+e(b[4])+"</a>":e(b[4]))+(b[6]?', <a href="https://commons.wikimedia.org/wiki/'+e(b[6])+'" target="_blank" rel="noopener">Wikimedia Commons</a>'+", "+n[1]:""))+'</small></figcaption></figure><details class="photo-obs"><summary>'+n[2]+e(b[1])+"</summary><p>"+e(b[2])+"</p></details>"}
function pour(id){return L[id]||L[id.replace(/^(1re|tle|2nde)-[acd]-/,"$1-")]||[]}
/* La première photo d'une partie l'ouvre, les suivantes la ferment. Une partie fermée (abonnés) n'en reçoit pas. */
function rattacher(id,l){if(!l||l.photosOk)return;l.photosOk=1;var n={};pour(id).forEach(function(x){var p=l.parties&&l.parties[x[0]];if(!p||!p.html)return;if(n[x[0]])p.html+=figure(x[1]);else p.html=figure(x[1])+p.html;n[x[0]]=1})}
W.VRT=W.VRT||{};W.VRT.photos={rattacher:rattacher,pour:pour,figure:figure}})(window);
`;
const S = path.join(A, "photos.js");
try { new Function(js); } catch (e) { err.push("photos.js illisible : " + e.message); }
if (process.argv.includes("--controle")) { if (!fs.existsSync(S) || fs.readFileSync(S, "utf8") !== js) err.push("photos.js n'est pas à jour"); }
if (err.length) { console.log(err.join("\n")); console.log(err.length + " erreur(s)"); process.exit(1); }
if (!process.argv.includes("--controle")) fs.writeFileSync(S, js);
let n = 0; Object.keys(ctx.VRT_LECONS).forEach(id => { if (L[id] || L[cle(id)]) n++; });
console.log(Object.keys(B).length + " photos, " + n + " leçons illustrées, photos.js " + Math.round(js.length / 1024) + " Ko" + (reste.length ? " ; en réserve : " + reste.join(" ") : ""));
