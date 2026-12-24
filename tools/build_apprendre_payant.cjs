#!/usr/bin/env node
/* Construit les leçons à verrou de l'espace Apprendre.
   Sources : <dossier>/*.js (appels VRT_L), HORS DÉPÔT : le dépôt est public.
   Produit :
     apprendre/apercus-<classe>.js          début public des leçons, leçons gratuites entières
     apprendre/charge.js                    charge le bon fichier selon la classe
     <ftp>/uploads/protected/apprendre/*.json   suite payante, à déposer par FTP
   Usage : node tools/build_apprendre_payant.cjs <dossier_sources> <dossier_ftp>
   Une erreur de contenu arrête tout : mieux vaut pas de build qu'une leçon cassée. */
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const [src, ftp] = process.argv.slice(2);
if (!src || !ftp) { console.error("Usage : node tools/build_apprendre_payant.cjs <sources> <ftp>"); process.exit(2); }
const RAC = path.dirname(__dirname), APP = path.join(RAC, "apprendre");

global.window = {};
eval(fs.readFileSync(path.join(APP, "progressions.js"), "utf8"));
const PROG = window.VRT_PROG;
const CARTE = {};
{ // correspondance id de matière -> intitulés MINESEC, relue dans commun.js
  const t = fs.readFileSync(path.join(APP, "commun.js"), "utf8");
  for (const m of t.matchAll(/\["([a-z]+)",\s*"[^"]+",\s*"[^"]+",\s*\[[^\]]*\],\s*(\[[^\]]*\])/g)) CARTE[m[1]] = JSON.parse(m[2]);
}

const slug = c => c.toLowerCase().replace(/\s+/g, "-");
const L = {}, err = [], APC = {}, MODULES = {};
global.VRT_L = (id, o) => { if (L[id]) err.push(`${id} : doublon`); L[id] = o; };
/* Leçon RÉÉCRITE (16/11/2026) : VRT_LR(id, o) remplace la leçon de même identifiant, quel que soit
   l'ordre de lecture des fichiers (une version approfondie remplace la version courte sans qu'il
   faille la retirer de sa source d'origine). Les QCM, situations, exercices et schémas posés par
   les autres sources s'appliquent ensuite à la nouvelle version. */
const REMPL = {};
global.VRT_LR = (ids, o) => { for (const id of [].concat(ids)) { if (REMPL[id]) err.push(`${id} : leçon réécrite en double`); REMPL[id] = JSON.parse(JSON.stringify(o)); } };
global.VRT_APC = (id, o) => { APC[id] = o; };
global.VRT_MODULES = (k, v) => { MODULES[k] = v; };
/* Exercice d'examen propre à chaque leçon (partie B) : situation chiffrée, consignes, réponse. */
const EXAM = {};
global.VRT_EXAM = (ids, o) => { for (const id of [].concat(ids)) { if (EXAM[id]) err.push(`${id} : exercice d'examen en double`); EXAM[id] = o; } };
/* Situation de vie réécrite (situation, tâche, résolution) : remplace celle de la fiche APC,
   quel que soit l'ordre de lecture des fichiers. Une situation doit donner à l'élève des données
   à exploiter : jamais « un document montre… » sans le document. */
const SIT = {};
global.VRT_SIT = (ids, o) => { for (const id of [].concat(ids)) { if (SIT[id]) err.push(`${id} : situation réécrite en double`); SIT[id] = o; } };
/* Banque de QCM au format des examens : 10 questions à 4 choix, chacune [énoncé, bonne réponse,
   leurre, leurre, leurre, explication]. La bonne réponse est rédigée en premier ; sa place tourne
   (a, b, c, d) d'une question à l'autre, pour une répartition équilibrée des lettres. */
const QCM = {};
global.VRT_QCM = (ids, liste) => { for (const id of [].concat(ids)) { if (QCM[id]) err.push(`${id} : QCM en double`); QCM[id] = liste; } };
/* Schéma ou carte posé sur une partie : VRT_ILLUS(ids, partie, légende, svg). Une partie porte un
   seul schéma ; fichier lu dans n'importe quel ordre (appliqué après la lecture de toutes les sources). */
const ILLUS = [];
global.VRT_ILLUS = (ids, partie, legende, svg) => { for (const id of [].concat(ids)) ILLUS.push([id, partie, legende, svg]); };
/* Leçon réécrite (19/11/2026) : sa banque de QCM et son exercice d'examen REMPLACENT ceux des sources
   d'origine (VRT_QCMR, VRT_EXAMR), quel que soit l'ordre de lecture des fichiers. */
const QCMR = {}, EXAMR = {};
global.VRT_QCMR = (ids, liste) => { for (const id of [].concat(ids)) { if (QCMR[id]) err.push(`${id} : QCM de remplacement en double`); QCMR[id] = liste; } };
global.VRT_EXAMR = (ids, o) => { for (const id of [].concat(ids)) { if (EXAMR[id]) err.push(`${id} : exercice d'examen de remplacement en double`); EXAMR[id] = o; } };
const crc = s => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
function poserQcm(id, liste) {
  if (!Array.isArray(liste) || liste.length !== 10) { err.push(`${id} : il faut exactement 10 QCM (${liste && liste.length})`); return null; }
  const vus = new Set(), dep = crc(id) % 4;
  return liste.map((x, i) => {
    const [q, bonne, f1, f2, f3, e] = x || [];
    const opts = [bonne, f1, f2, f3];
    if (!q || opts.some(o => !String(o || "").trim())) err.push(`${id} : QCM ${i + 1} incomplet`);
    if (new Set(opts.map(o => String(o).trim().toLowerCase())).size !== 4) err.push(`${id} : QCM ${i + 1} a deux choix identiques`);
    if (!e || String(e).length < 15) err.push(`${id} : QCM ${i + 1} sans explication suffisante`);
    if (vus.has(q)) err.push(`${id} : QCM ${i + 1} en double`); vus.add(q);
    const b = (dep + i) % 4, r = [f1, f2, f3]; r.splice(b, 0, bonne);
    return { q, r, b, e };
  });
}
for (const f of fs.readdirSync(src).filter(x => x.endsWith(".js")).sort()) {
  try { eval(fs.readFileSync(path.join(src, f), "utf8")); } catch (e) { err.push(`${f} : ${e.message}`); }
}
for (const [id, o] of Object.entries(REMPL)) { L[id] = o; if (o.quiz && QCM[id]) delete o.quiz; }
for (const [id, liste] of Object.entries(QCM)) { if (!L[id]) { err.push(`${id} : QCM pour une leçon inconnue`); continue; } const q = poserQcm(id, liste); if (q) L[id].quiz = q; }
for (const [id, liste] of Object.entries(QCMR)) { if (!L[id]) { err.push(`${id} : QCM de remplacement pour une leçon inconnue`); continue; } const q = poserQcm(id, liste); if (q) L[id].quiz = q; }
Object.assign(EXAM, EXAMR);
for (const [id, o] of Object.entries(SIT)) {
  if (!APC[id]) { err.push(`${id} : situation réécrite pour une leçon sans fiche APC`); continue; }
  for (const k of ["situation", "tache", "resolution"]) if (!o[k]) err.push(`${id} : situation réécrite sans ${k}`);
  Object.assign(APC[id], o);
}

for (const [id, p, legende, svg] of ILLUS) {
  const l = L[id], q = l && l.parties && l.parties[p];
  if (!q) { err.push(`${id} : schéma pour une ${l ? "partie " + p + " inexistante" : "leçon inconnue"}`); continue; }
  if (q.illus) { err.push(`${id} : la partie ${p} a déjà un schéma`); continue; }
  if (!/^<svg[\s\S]*<\/svg>$/.test(svg) || !/aria-label='/.test(svg) || /<script|\son\w+=/i.test(svg)) { err.push(`${id} : schéma SVG invalide`); continue; }
  q.illus = { legende, svg };
}
/* 14/11/2026 — audit « schémas bien affectés aux leçons concernées », puis « corrige tous les
   décalages » : un schéma posé sur la leçon (ou la partie) voisine de celle qu'il illustre est
   DÉPLACÉ vers la bonne ; un schéma hors sujet sans bonne cible est retiré ; une carte qui manque
   est reprise d'une autre leçon. Appliqué à chaque build tant que la source privée
   (62-svt-pct-schemas.js) n'est pas corrigée ; une ligne devenue inutile ne fait rien.
   [de, partie, vers, partie, motif] — vers = null : retrait ; une cible déjà illustrée est laissée. */
const ILLUS_DECALAGES = [
  ["3e-svt-r21", 1, "3e-svt-r22", 1, "phagocytose : de « La peau » vers « La réaction inflammatoire et la phagocytose › La phagocytose »"],
  ["3e-pct-r23", 1, "3e-pct-r22", 1, "distillation : de « Les pollutions » vers « Les pétroles › La distillation fractionnée »"],
  ["tle-d-physique-r11", 1, "tle-d-physique-r12", 1, "projectile : de « Mouvement rectiligne › Plan incliné » vers « Mouvement plan › Trajectoire » (rang de Tle C repris)"],
  ["1re-c-svt-r25", 1, "1re-c-svt-r24", 1, "circulation atmosphérique : des mouvements océaniques vers « Les mouvements atmosphériques › Circulation générale »"],
  ["3e-svt-r46", 0, "3e-svt-r46", 1, "Ligne du Cameroun : de « La répartition mondiale » vers « Au Cameroun »"],
  ["3e-svt-r37", 1, null, 0, "coupe du cœur hors sujet sur « Premiers secours › Donner l'alerte » (déjà en r32 et r33)"],
  ["3e-svt-r49", 1, null, 0, "Ligne du Cameroun hors sujet sur « Mouvements de terrain › Occuper le sol autrement »"]
];
for (const [de, p, vers, q, motif] of ILLUS_DECALAGES) {
  const a = L[de] && L[de].parties && L[de].parties[p];
  if (!a || !a.illus) continue;
  const b = vers && L[vers] && L[vers].parties && L[vers].parties[q];
  if (b && !b.illus) b.illus = a.illus;
  delete a.illus;
  console.log(`schéma ${vers ? "déplacé" : "retiré"} : ${de} p${p}${vers ? " → " + vers + " p" + q : ""} — ${motif}`);
}
/* [source, partie, cible, partie] : la répartition mondiale des séismes prend la carte des plaques de 1re. */
for (const [src, p, vers, q] of [["1re-c-svt-r37", 1, "3e-svt-r46", 0]]) {
  const a = L[src] && L[src].parties && L[src].parties[p], b = L[vers] && L[vers].parties && L[vers].parties[q];
  if (a && a.illus && b && !b.illus) { b.illus = a.illus; console.log(`schéma repris : ${src} p${p} → ${vers} p${q}`); }
}

/* Types de labos réellement codés dans apprendre/labo.js */
global.window.VRT = {}; global.document = {};
eval(fs.readFileSync(path.join(APP, "labo.js"), "utf8"));
const TYPES_LABO = new Set(window.VRT.labo.types);
/* Partie B : on ne répète pas la situation de vie de la leçon. On reprend celle de la
   leçon précédente de la même classe et de la même matière (révision) ; pour la première
   leçon, celle de la suivante. Une situation identique (leçons partagées) est sautée. */
const PAR_CM = {};
for (const [id, l] of Object.entries(L)) (PAR_CM[l.c + "/" + l.m] = PAR_CM[l.c + "/" + l.m] || []).push(id);
for (const k in PAR_CM) PAR_CM[k].sort((x, y) => L[x].rang - L[y].rang);
function autreSituation(id) {
  const l = L[id], a = APC[id], ids = PAR_CM[l.c + "/" + l.m], i = ids.indexOf(id);
  const ok = j => { const b = APC[ids[j]]; return b && b.situation !== a.situation && b.tache !== a.tache; };
  for (let j = i - 1; j >= 0; j--) if (ok(j)) return { b: APC[ids[j]], t: L[ids[j]].titre, avant: true };
  for (let j = i + 1; j < ids.length; j++) if (ok(j)) return { b: APC[ids[j]], t: L[ids[j]].titre, avant: false };
  return null;
}
for (const [id, l] of Object.entries(L)) {
  const a = APC[id];
  if (!a) { err.push(`${id} : pas de fiche APC (situation de vie, tâche, labo)`); continue; }
  for (const k of ["situation", "tache", "resolution", "etre", "labo"]) if (!a[k]) err.push(`${id} : APC ${k} manquant`);
  if (EXAM[id] && (!EXAM[id].situation || !Array.isArray(EXAM[id].consignes) || !EXAM[id].consignes.length || !EXAM[id].reponse)) err.push(`${id} : exercice d'examen incomplet`);
  if (a.labo && !TYPES_LABO.has(a.labo.type)) err.push(`${id} : labo inconnu ${a.labo.type}`);
  const m = (MODULES[l.c + "/" + l.m] || []).find(x => x.rangs.some(([d, f]) => l.rang >= d && l.rang <= f));
  if (!m) { err.push(`${id} : rang ${l.rang} sans module APC`); continue; }
  l.apc = { module: m.module, famille: m.famille, agir: m.agir, situation: a.situation, tache: a.tache };
  /* Champ facultatif `entr: { q: {q, r, b, e}, exo }` : question et exercice propres à l'entraînement, distincts du
     quiz et de l'exercice de la leçon. Retiré ici : il n'est écrit ni dans l'aperçu public ni dans le JSON. */
  const entr = l.entr; delete l.entr;
  if (entr && (!entr.exo || !entr.q || !entr.q.e || !(entr.q.b >= 0 && entr.q.b < (entr.q.r || []).length))) err.push(`${id} : entraînement propre incomplet`);
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const sci = ["pct", "physique", "chimie"].includes(l.m), svt = l.m === "svt" || l.m === "sciences", q0 = (entr && entr.q) || (l.quiz || [])[0] || { q: "", r: [], b: 0, e: "" };
  const ex = EXAM[id];
  const lib1 = svt ? "Évaluation des savoirs (QCM)" : sci ? "Vérification des savoirs" : "Question de cours";
  const lib2 = svt ? "Évaluation des savoir-faire" : sci ? "Application directe des savoirs" : "Exercice";
  const exoE = (entr && entr.exo) || l.exo || "", mE = /<em>([\s\S]*?)<\/em>/.exec(exoE), enonce = String(exoE).replace(/\s*<em>[\s\S]*?<\/em>/, "");
  const cons = l.m === "maths" ? "Tâche" : "Consigne", phrase = l.m === "maths" ? "À l'aide de tes connaissances mathématiques, résous cette tâche." : (svt && /^(Tle|1re)/.test(l.c) ? "Rédige un texte argumenté d'une dizaine de lignes, puis propose un slogan." : "Appuie-toi sur tes connaissances du cours et sur une démarche scientifique : observer, formuler une hypothèse, la vérifier, conclure.");
  /* Matières littéraires : pas de « Partie A / Partie B » (format APC des épreuves de sciences).
     Chaque discipline reprend la forme de SON épreuve (plateforme/minesec.js pour le français ;
     annales du dépôt pour l'anglais et la philosophie). L'histoire et la géographie GARDENT
     « évaluation des ressources / évaluation des compétences » : c'est le format de leurs épreuves
     APC (Probatoire de géographie 2023, BEPC blancs d'histoire). */
  const LETTRES = { francais: 1, anglais: 1, espagnol: 1, allemand: 1 };
  if (LETTRES[l.m]) {
    const exam = /^3e/.test(l.c) ? "BEPC" : /^1re/.test(l.c) ? "Probatoire" : /^Tle/.test(l.c) ? "Baccalauréat" : "examen";
    const pre = exam === "examen" ? "Vers l'examen" : "Vers le " + exam;
    const T = {
      francais: exam === "BEPC" ? ["Je vérifie mes acquis", "Connaissance et maniement de la langue (format du BEPC)", "Expression écrite (format du BEPC)", "Situation-problème", "Consigne"]
        : ["Je vérifie mes acquis", "Exercice de langue (format de l'épreuve : a. identification, b. analyse)", "Sujet d'entraînement (format de l'épreuve)", "Sujet", "Consigne"],
      /* Espagnol : intitulés des sujets officiels (BEPC 2025, Probatoire A4 2025, Bac A4 2024). */
      espagnol: exam === "BEPC" ? ["Compruebo mis conocimientos", "Estructuras o comunicación (formato del BEPC)", "Comprensión y redacción (formato del BEPC)", "Texto", "Consigna"]
        : exam === "Probatoire" ? ["Compruebo mis conocimientos", "Competencias lingüísticas (formato del Probatoire)", "Comentario dirigido y producción de textos (formato del Probatoire)", "Texto", "Consigna"]
        : ["Compruebo mis conocimientos", "Producción de textos : traducción (formato del Bac)", "Recepción y producción de textos (formato del Bac)", "Texto", "Consigna"],
      /* Allemand LV II : intitulés des sujets officiels (BEPC 2025 : Leseverstehen, Schriftlicher Ausdruck, Strukturen und
         Kommunikation ; Probatoire A4 2025 et Bac A4 2024-2025 : + Mediation). Tutoiement au BEPC, vouvoiement ensuite. */
      allemand: exam === "BEPC" ? ["Überprüfe dein Wissen", "Strukturen und Kommunikation (BEPC-Format)", "Leseverstehen, Mediation und Schriftlicher Ausdruck (BEPC-Format)", "Text", "Aufgabe"]
        : exam === "Probatoire" ? ["Überprüfen Sie Ihr Wissen", "Strukturen und Kommunikation (Format des Probatoire)", "Leseverstehen, Mediation und Schriftlicher Ausdruck (Format des Probatoire)", "Text", "Aufgabe"]
        : ["Überprüfen Sie Ihr Wissen", "Strukturen und Kommunikation (Format des Bac)", "Leseverstehen, Mediation und Schriftlicher Ausdruck (Format des Bac)", "Text", "Aufgabe"],
      anglais: ["Check your knowledge", "Section A: Grammar (10 marks, " + (exam === "BEPC" ? "BEPC" : exam === "Probatoire" ? "Probatoire" : "Bac") + " format)", "Section D: Composition writing (10 marks, " + (exam === "BEPC" ? "BEPC" : exam === "Probatoire" ? "Probatoire" : "Bac") + " format)", "Situation", "Task"]
    }[l.m];
    l.parties = l.parties.concat([{ t: pre, html: "<div class='integ'><h3>" + T[0] + "</h3><p>" + esc(q0.q) + "</p><ol type='a'>" + q0.r.map(x => "<li>" + esc(x) + "</li>").join("") + "</ol><details><summary>Voir la réponse</summary><p><strong>" + esc(q0.r[q0.b] || "") + "</strong>. " + esc(q0.e) + "</p></details><h3>" + T[1] + "</h3>" + enonce + (mE ? "<details><summary>Voir la réponse</summary><p>" + mE[1] + "</p></details>" : "") + (ex ? "<h3>" + (ex.titre || T[2]) + "</h3><p><strong>" + (ex.etiquette || T[3]) + ".</strong> " + ex.situation + "</p>" + ex.consignes.map((c, k) => "<p><strong>" + T[4] + (ex.consignes.length > 1 ? " " + (k + 1) : "") + ".</strong> " + c + "</p>").join("") + "<details><summary>Voir une réponse attendue</summary><p>" + ex.reponse + "</p></details>" : "") + "</div>", retenir: "Savoir-être mobilisé : " + a.etre + "." }]);
  } else if (["histoire", "geo", "ecm", "philo"].includes(l.m)) {
    /* Histoire, géographie, ECM : intitulés des épreuves APC officielles (MINESEC-OBC : Probatoire
       2023 de géographie et d'ECM ; BEPC blancs d'histoire ; Bac A4 2024 de philosophie) : « L'évaluation des ressources »
       (savoirs, savoir-faire) puis « L'évaluation de l'agir compétent », présentation sur 2 points. */
    const bepc = /^3e/.test(l.c);
    /* Sujet complet fourni par la source (documents sourcés, trois tâches, corrigé au barème) :
       affiché tel quel. */
    if (ex && ex.sujet) l.parties = l.parties.concat([{ t: "Entraînement au format de l'examen", html: "<div class='integ'>" + ex.sujet + "</div>", retenir: "Savoir-être mobilisé : " + a.etre + "." }]);
    else
    l.parties = l.parties.concat([{ t: "Entraînement au format de l'examen", html: "<div class='integ'><h3>" + (bepc ? "Partie A : la vérification des ressources" : "Première partie : l'évaluation des ressources") + "</h3><p><strong>" + (l.m === "philo" ? "Question de cours." : bepc ? "A1. Vérification des savoirs." : "Vérification des savoirs.") + "</strong> " + esc(q0.q) + "</p><ol type='a'>" + q0.r.map(x => "<li>" + esc(x) + "</li>").join("") + "</ol><details><summary>Voir la réponse</summary><p><strong>" + esc(q0.r[q0.b] || "") + "</strong>. " + esc(q0.e) + "</p></details><p><strong>" + (l.m === "philo" ? "Exercice." : bepc ? "A2. Vérification des savoir-faire." : "Vérification des savoir-faire.") + "</strong></p>" + enonce + (mE ? "<details><summary>Voir la réponse</summary><p>" + mE[1] + "</p></details>" : "") + (ex ? "<h3>" + (bepc ? "Partie B : la vérification de l'agir compétent" : "Deuxième partie : l'évaluation de l'agir compétent") + "</h3><p><strong>" + (ex.etiquette || (l.m === "philo" ? "Sujet" : "Situation-problème")) + ".</strong> " + ex.situation + "</p>" + ex.consignes.map((c, k) => "<p><strong>" + (ex.consignes.length > 1 ? "Tâche " + (k + 1) : "Consigne") + ".</strong> " + c + "</p>").join("") + "<p><em>Présentation : 2 points.</em></p><details><summary>Voir une réponse attendue</summary><p>" + ex.reponse + "</p></details>" : "") + "</div>", retenir: "Savoir-être mobilisé : " + a.etre + "." }]);
  } else
  l.parties = l.parties.concat([{ t: "Entraînement au format de l'examen", html: "<div class='integ'><h3>Partie A : évaluation des ressources</h3><p><strong>" + lib1 + ".</strong> " + esc(q0.q) + "</p><ol type='a'>" + q0.r.map(x => "<li>" + esc(x) + "</li>").join("") + "</ol><details><summary>Voir la réponse</summary><p><strong>" + esc(q0.r[q0.b] || "") + "</strong>. " + esc(q0.e) + "</p></details><p><strong>" + lib2 + ".</strong></p>" + enonce + (mE ? "<details><summary>Voir la réponse</summary><p>" + mE[1] + "</p></details>" : "") + (ex ? "<h3>Partie B : évaluation des compétences</h3>" + (svt ? "<p><strong>Compétence visée.</strong> " + m.agir + ".</p>" : "") + "<p><strong>Situation.</strong> " + ex.situation + "</p>" + ex.consignes.map((c, k) => "<p><strong>" + cons + (ex.consignes.length > 1 ? " " + (k + 1) : "") + ".</strong> " + c + "</p>").join("") + "<details><summary>Voir une réponse attendue</summary><p>" + ex.reponse + "</p></details>" : "") + "</div>", retenir: "Savoir-être mobilisé : " + a.etre + "." }]);
  const q = Math.min(a.partieLabo, l.parties.length - 1);
  if (a.partieLabo === 0) err.push(`${id} : un labo ne va pas dans la partie gratuite`);
  l.parties[q].labo = a.labo;
}

function ligneProg(l) {
  for (const s of CARTE[l.m] || []) for (const ch of ((PROG[l.c] || {})[s] || [])) for (const x of ch[1]) if (x[0] === l.rang) return { officiel: x[1], chap: ch, s };
  return null;
}
/* Schéma offert (demande de Jacques : « sur certaines leçons tu mets les schémas gratuits pour inciter
   à l'abonnement ») : une leçon payante sur deux (rang impair) garde dans son aperçu public les schémas
   et cartes de ses parties fermées ; l.schemaOffert = true / false force le choix. */
/* Le schéma offert d'une partie fermée : son schéma, sinon sa première planche 2D (une planche 3D
   a besoin du moteur et reste aux abonnés). */
function offert(p) {
  if (p.illus) return p.illus;
  const pl = (p.planches || []).find(x => x.type !== "3d" && x.svg);
  return pl ? { legende: (pl.titre ? pl.titre + ". " : "") + (pl.legende || ""), svg: pl.svg } : null;
}
function schemaOffert(l) { return l.schemaOffert === true || (l.schemaOffert !== false && (+l.rang || 0) % 2 === 1); }
function premierDuTrimestre(l) {
  const vus = new Set();
  for (const s of CARTE[l.m] || []) for (const ch of ((PROG[l.c] || {})[s] || [])) {
    if (!vus.has(ch[2])) { vus.add(ch[2]); if (ch[1][0] && ch[1][0][0] === l.rang) return true; }
  }
  return false;
}
function balise(id, html) {
  const pile = [];
  for (const m of html.matchAll(/<(\/?)([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?(\/?)>/g)) {
    const n = m[2].toLowerCase();
    if (["br", "img", "hr", "path", "circle", "line", "rect", "polyline", "polygon", "ellipse", "use"].includes(n) || m[3]) continue;
    if (m[1]) { if (pile.pop() !== n) { err.push(`${id} : balise mal fermée </${n}>`); return; } }
    else pile.push(n);
  }
  if (pile.length) err.push(`${id} : balise non fermée <${pile.pop()}>`);
}

for (const [id, l] of Object.entries(L)) {
  if (!/^[a-z0-9][a-z0-9-]{2,80}$/.test(id)) err.push(`${id} : identifiant invalide`);
  for (const k of ["c", "m", "rang", "titre", "accroche", "intro", "objectifs", "parties", "revision", "exo", "quiz"]) if (!l[k]) err.push(`${id} : ${k} manquant`);
  if (err.length && !l.parties) continue;
  if (!ligneProg(l)) err.push(`${id} : rang ${l.rang} absent de ${l.c}/${l.m}`);
  if ((l.parties || []).length < 3) err.push(`${id} : il faut au moins 3 parties`);
  if ((l.quiz || []).length < 4) err.push(`${id} : il faut au moins 4 questions`);
  (l.quiz || []).forEach((q, i) => { if (!(q.b >= 0 && q.b < q.r.length)) err.push(`${id} : quiz ${i} bonne réponse hors liste`); if (!q.e) err.push(`${id} : quiz ${i} sans explication`); });
  (l.parties || []).forEach(p => { balise(id, p.html || ""); if (p.retenir) balise(id, p.retenir); });
  balise(id, l.exo || "");
  if (!/class='def'/.test((l.parties || [{}])[0].html || "")) err.push(`${id} : la 1re partie (visible gratuitement) doit porter la définition`);
  if (!l.apc) err.push(`${id} : fiche APC absente`);
}
if (err.length) { console.error(err.join("\n")); console.error(`\n${err.length} erreur(s) : rien n'a été écrit.`); process.exit(1); }

const dest = path.join(ftp, "uploads", "protected", "apprendre");
fs.mkdirSync(dest, { recursive: true });
for (const f of fs.readdirSync(dest)) if (f.endsWith(".json")) fs.unlinkSync(path.join(dest, f));
for (const f of fs.readdirSync(APP)) if (/^apercus-.*\.js$/.test(f)) fs.unlinkSync(path.join(APP, f));

const parClasse = {}; let libres = 0, payantes = 0;
for (const [id, l] of Object.entries(L)) {
  // l.payant : force le verrou même pour la première leçon d'un trimestre (demande de Jacques :
  // « Ne fais pas trop de leçons gratuites sinon ils ne vont pas vouloir s'abonner »).
  const gratuit = !l.payant && (!!l.gratuit || premierDuTrimestre(l));
  let pub;
  if (gratuit) { pub = { ...l, gratuit: true }; libres++; }
  else {
    pub = { ...l, verrou: true, nq: l.quiz.length, revision: [], exo: "", quiz: [],
      labo: l.parties.some(p => p.labo), parties: [l.parties[0]].concat(l.parties.slice(1).map(p => Object.assign({ t: p.t, verrou: true }, schemaOffert(l) && offert(p) ? { illus: offert(p) } : {}))) };
    /* la situation-problème (enquete) reste publique : c'est l'accroche ; sa résolution est payante */
    delete pub.denouement;
    fs.writeFileSync(path.join(dest, id + ".json"), JSON.stringify(Object.assign({ parties: l.parties.slice(1), revision: l.revision, exo: l.exo, quiz: l.quiz }, l.denouement ? { denouement: l.denouement } : {})));
    payantes++;
  }
  (parClasse[l.c] = parClasse[l.c] || []).push(`VRT_L(${JSON.stringify(id)},${JSON.stringify(pub)});`);
}

const empreintes = {};
for (const [c, lignes] of Object.entries(parClasse)) {
  let corps = "/* Fichier GÉNÉRÉ par tools/build_apprendre_payant.cjs : début public des leçons. */\n" + lignes.join("\n") + "\n";
  corps = require("./compacter_apercus.cjs").compacter(corps); /* une figure par fichier, référencée par les leçons */
  fs.writeFileSync(path.join(APP, `apercus-${slug(c)}.js`), corps);
  empreintes[c] = crypto.createHash("sha1").update(corps).digest("hex").slice(0, 8);
}
const charge = `/* Fichier GÉNÉRÉ par tools/build_apprendre_payant.cjs. Charge les leçons de la classe affichée. */
(function(){var D=${JSON.stringify(empreintes)},q=new URLSearchParams(location.search),c=q.get("c"),i=q.get("id")||"",m=/^(3e|2nde-[ac]|1re-[acd]|tle-[acd])-/.exec(i);
if(m&&!c){c=m[1].replace(/^(2nde|1re|tle)-(.)/,function(x,a,b){return (a==="tle"?"Tle":a)+" "+b.toUpperCase()})}
if(!c){try{c=JSON.parse(localStorage.getItem("vrt_app_classe")||"null")}catch(e){}}
if(!c&&!i)c="3e";
if(c&&D[c])document.write('<script src="apercus-'+c.toLowerCase().replace(/\\s+/g,"-")+'.js?v='+D[c]+'"><\\/script>');})();
`;
fs.writeFileSync(path.join(APP, "charge.js"), charge);
const v = crypto.createHash("sha1").update(charge).digest("hex").slice(0, 8);
for (const p of ["index.html", "matiere.html", "lecon.html"]) {
  const f = path.join(APP, p), t = fs.readFileSync(f, "utf8"), n = t.replace(/charge\.js\?v=[0-9a-z]+/, "charge.js?v=" + v);
  if (!/charge\.js\?v=/.test(t)) { console.error(`${p} ne charge pas charge.js`); process.exit(1); }
  fs.writeFileSync(f, n);
}
console.log(`${Object.keys(L).length} leçons : ${libres} gratuites, ${payantes} à verrou.`);
for (const c of Object.keys(parClasse)) console.log(`  ${c} : ${parClasse[c].length}`);
console.log(`Dépôt FTP : ${dest}`);
