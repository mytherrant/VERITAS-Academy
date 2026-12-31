/* Épreuves séquentielles (ressources/sequentielles/*.html) — générateur en deux temps.

   Le dépôt est PUBLIC : le sujet complet et le corrigé n'y entrent jamais.

   1) PUBLIER (sur le poste de Jacques, sources privées) :
        node tools/sequentielles.cjs --publier <sources> <ftp>
      <sources>/<classe>/<matiere>-s<N>.html (hors dépôt, ex. apprendre_prive/sequentielles) :
        <!--meta {"classe":"3e","matiere":"mathematiques","seq":1,"duree":"2 h","coef":4} -->
        <!--sujet--> premier exercice <!--coupe--> suite du sujet <!--/sujet-->
        <!--corrige--> corrigé complet, barème inclus <!--/corrige-->
      Écrit : tools/sequentielles/<id>.html   (méta + PREMIER EXERCICE seulement : public)
              <ftp>/uploads/protected/apprendre/<id>.json   ({sujet, corrige} : à déposer par FTP)
      Le serveur (api/apprendre.php) ne sert le .json qu'à un compte dont la formule est active
      et couvre la classe : l'identifiant commence par la classe (« 3e-… », « 1re-c-… »).

   2) PAGES (ici et en CI) :
        node tools/sequentielles.cjs            → écrit les pages publiques
        node tools/sequentielles.cjs --controle → échoue si une page diffère de sa source
      Lit tools/sequentielles/*.html, écrit ressources/sequentielles/<id>.html + index.html,
      et tools/sequentielles/_liste.json (lu par build_apprendre_ressources.cjs).

   Les leçons couvertes par une séquence viennent de la progression (apprendre/progressions.js)
   découpée par les semaines officielles (tools/sequentielles/_sequences.json, relevé sur la fiche
   MINESEC 2026-2027 : un chiffre de séquence par leçon, dans l'ordre de la progression). */
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const R = path.join(__dirname, ".."), SRC = path.join(__dirname, "sequentielles"), OUT = path.join(R, "ressources/sequentielles");
const GABARIT = "ressources/methode-dictee.html";
const ARGS = process.argv.slice(2), CONTROLE = ARGS.includes("--controle"), PUBLIER = ARGS.includes("--publier");
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
let erreurs = 0; const err = m => { erreurs++; console.error("ERREUR : " + m); };
const K = require("./methodes/_commun.cjs");

// Classes d'examen d'abord (demande de Jacques, 15/11/2026). Le préfixe d'identifiant est celui que
// vrt_classe_de_lecon() reconnaît côté serveur : il décide de la classe couverte par la formule.
// Classes intermédiaires ajoutées le 22/12/2026 (6e, 5e, 4e, 2nde A, 2nde C).
const CLASSES = { "6e": "6e", "5e": "5e", "4e": "4e", "3e": "3e", "2nde A": "2nde-a", "2nde C": "2nde-c", "1re A": "1re-a", "1re C": "1re-c", "1re D": "1re-d", "Tle A": "tle-a", "Tle C": "tle-c", "Tle D": "tle-d" };
// matière : [libellé, intitulé de la progression par classe (défaut = premier), matière d'Apprendre]
const MATIERES = {
  // Au 1er cycle, le français s'évalue en trois épreuves séparées, comme au BEPC et dans les sujets de séquence réels.
  etudetexte: ["Français : étude de texte", ["Français"], "francais"],
  orthographe: ["Français : correction orthographique", ["Français"], "francais"],
  expression: ["Français : expression écrite", ["Français"], "francais"],
  francais: ["Français", ["Français"], "francais"],
  // Au 2nd cycle, deux épreuves séparées, comme dans les sujets de séquence réels (19/11/2026).
  langue: ["Français : langue française", ["Français"], "francais"],
  litterature: ["Français : littérature", ["Français"], "francais"],
  mathematiques: ["Mathématiques", ["Mathématiques"], "maths"],
  sciences: ["Sciences", ["Sciences"], "sciences"],   // 6e, 5e, 2nde A
  pct: ["Physique, chimie et technologie", ["PCT"], "pct"],
  physique: ["Physique", ["Physique"], "physique"],
  chimie: ["Chimie", ["Chimie"], "chimie"],
  svt: ["SVTEEHB", ["SVTEEHB"], "svt"],
  anglais: ["Anglais", ["Anglais"], "anglais"],
  histoire: ["Histoire", ["Histoire"], "histoire"],
  geographie: ["Géographie", ["Géographie"], "geo"],
  ecm: ["Éducation à la citoyenneté et à la morale", ["ECM"], "ecm"],
  philosophie: ["Philosophie", ["Philosophie"], "philo"],
  informatique: ["Informatique", ["Informatique", "Informatique TIC", "Informatique Fondamentale"], "info"],
  espagnol: ["Espagnol", ["Espagnol"], "espagnol"],
  allemand: ["Allemand", ["Allemand"], "allemand"],
};
const ORDRE = Object.keys(MATIERES);
// Examen blanc de fin d'année (seq = "blanc") : même chaîne, même verrou, au format de l'examen de la classe.
const BLANC = s => s === "blanc";
/* EXAMENS BLANCS DE TRIMESTRE (01/12/2026, packs par période) : seq = "t<T>-<n>",
   trois par trimestre, au format de l'examen, sur les chapitres du début de
   l'année jusqu'à la fin du trimestre T. id : <classe>-blanc-t<T>-<n>-<matière>. */
const TRI = s => /^t[1-3]-[1-3]$/.test(String(s));
const EXB = s => BLANC(s) || TRI(s);
const triT = s => +String(s)[1], triN = s => +String(s)[3];
const ORD_T = ["", "1ᵉʳ", "2ᵉ", "3ᵉ"];
const TRIM_LIB = { "premier trimestre": 1, "deuxième trimestre": 2, "troisième trimestre": 3 };
const nomTri = s => "Examen blanc n° " + triN(s) + " du " + ORD_T[triT(s)] + " trimestre";
const idDe = (classe, mat, seq) => CLASSES[classe] + "-" + (BLANC(seq) ? "blanc" : TRI(seq) ? "blanc-" + seq : "seq" + seq) + "-" + mat;
const EXAMEN = c => /^3e/.test(c) ? "BEPC" : /^1re/.test(c) ? "Probatoire" : "Baccalauréat";
const PRIX_UNITE = 150;   // achat à l'unité, sans compte (api : vrt_prix_catalogue « sequentielle »)
const minutes = d => { const m = /(\d+)\s*h(?:\s*(\d+))?|(\d+)\s*min/.exec(String(d || "")); return m ? (m[1] ? +m[1] * 60 + (+m[2] || 0) : +m[3]) : 120; };

// --- Progression découpée en séquences ---
global.window = {};
eval(fs.readFileSync(path.join(R, "apprendre/progressions.js"), "utf8"));
const PROG = window.VRT_PROG;
const SEQ = JSON.parse(fs.readFileSync(path.join(SRC, "_sequences.json"), "utf8"));
eval(fs.readFileSync(path.join(R, "apprendre/atelier.js"), "utf8"));
const ATELIER = window.VRT_ATELIER || {};
const sansAccent = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
/* Sans relevé de la fiche dans _sequences.json (classes intermédiaires) : la règle de
   tools/lecons_sequences.cjs, celle qui ouvre les leçons côté serveur. Dans un trimestre T,
   la première moitié des leçons est la séquence 2T-1, la seconde 2T ; le français suit
   le découpage de l'Atelier (un chiffre par chapitre). À garder ÉGALE à sequencesDe(). */
function seqParTrimestre(classe, nom) {
  const chaps = PROG[classe][nom], parT = { 1: [], 2: [], 3: [] }, seq = {};
  const TR = { "premier trimestre": 1, "deuxieme trimestre": 2, "troisieme trimestre": 3 };
  let t = 0;
  chaps.forEach(ch => { const lu = TR[sansAccent(ch[2] || "")]; if (lu) t = lu; if (t) (ch[1] || []).forEach(l => parT[t].push(l[0])); });
  [1, 2, 3].forEach(T => { const m = Math.ceil(parT[T].length / 2); parT[T].forEach((r, i) => { seq[r] = i < m ? 2 * T - 1 : 2 * T; }); });
  const at = ATELIER[classe];
  if (!Object.keys(seq).length && nom === "Français" && at && Array.isArray(at.seq))
    chaps.forEach((ch, i) => { const s = at.seq[i]; if (s) (ch[1] || []).forEach(l => { seq[l[0]] = s; }); });
  return seq;
}
/* Leçons d'une séquence. La fiche en ligne compte parfois quelques lignes de plus que la progression
   (lignes vides filtrées au build) : on rapporte alors chaque leçon à sa place proportionnelle. Une
   fiche datée au trimestre seulement (séquences 1, 3, 5) voit chaque trimestre coupé en deux. */
// Classes intermédiaires : une leçon répétée dans la progression (anglais 6e : liste recopiée deux fois) ne s'affiche qu'une fois.
const uniq = a => a.filter((l, i) => a.findIndex(x => sansAccent(x[1]) === sansAccent(l[1])) === i);
function leconsDe(classe, mat, seq) {
  const noms = MATIERES[mat][1], nom = noms.find(n => PROG[classe] && PROG[classe][n]);
  if (!nom) return null;
  const L = PROG[classe][nom].flatMap(c => c[1]);
  let s = String((SEQ[classe] || {})[nom] || "").split("").map(Number);
  if (!s.length) { const q = seqParTrimestre(classe, nom); return Object.keys(q).length ? uniq(L.filter(l => q[l[0]] === seq)) : null; }
  for (let i = 1; i < s.length; i++) if (s[i] < s[i - 1]) s[i] = s[i - 1];   // dates en désordre : jamais de retour en arrière
  for (const t of [1, 3, 5]) {   // trimestre daté d'un seul bloc → deux séquences
    const ix = s.map((v, i) => v === t || v === t + 1 ? i : -1).filter(i => i >= 0);
    if (ix.length > 1 && ix.every(i => s[i] === t)) ix.slice(Math.ceil(ix.length / 2)).forEach(i => (s[i] = t + 1));
  }
  const de = k => s[Math.min(s.length - 1, Math.floor(k * s.length / L.length))];
  return L.filter((l, k) => de(k) === seq);
}

// Aide à la rédaction : node tools/sequentielles.cjs --lecons "3e" 1 → leçons de chaque matière.
if (ARGS[0] === "--lecons") {
  for (const m of ORDRE) { const L = leconsDe(ARGS[1], m, +ARGS[2]); if (L && L.length) console.log("## " + m + "\n" + L.map(l => "  " + l[0] + ". " + l[1]).join("\n")); }
  process.exit(0);
}

const lireSource = (t, nom) => {
  const m = t.match(/^<!--meta\s*([\s\S]*?)-->/); if (!m) { err(nom + " : méta absente"); return null; }
  let meta; try { meta = JSON.parse(m[1]); } catch (e) { err(nom + " : méta illisible " + e.message); return null; }
  const bloc = k => { const b = t.match(new RegExp("<!--" + k + "-->([\\s\\S]*?)<!--/" + k + "-->")); return b ? b[1].trim() : ""; };
  return { meta, bloc };
};
// Tableaux d'épreuve : traits pleins et en-têtes grisés écrits dans chaque cellule, pour que le tableau
// garde son quadrillage partout (page publique, suite chargée derrière le verrou, impression).
const tableaux = h => h.replace(/<table>/g, '<table class="sq-tab" style="border-collapse:collapse;margin:10px auto 16px;max-width:100%">')
  .replace(/<th>/g, '<th style="border:1px solid #333;padding:6px 10px;background:#EEF1F6;text-align:center;vertical-align:middle">')
  .replace(/<td>([\s\S]*?)<\/td>/g, (m, c) => '<td style="border:1px solid #333;padding:6px 10px;vertical-align:middle;text-align:' + (c.replace(/<[^>]+>/g, "").length > 40 ? "left" : "center") + '">' + c + '</td>');
const equilibre = (h, nom) => {
  const ouv = (h.match(/<(table|p|ul|ol|li|tr|td|th|strong|em|span|sup|sub|div)[\s>]/g) || []).length, fer = (h.match(/<\/(table|p|ul|ol|li|tr|td|th|strong|em|span|sup|sub|div)>/g) || []).length;
  if (ouv !== fer) err(nom + " : balises déséquilibrées (" + ouv + " ouvertes, " + fer + " fermées)");
};
const verifMeta = (meta, nom) => {
  if (!CLASSES[meta.classe]) err(nom + " : classe inconnue " + meta.classe);
  if (!MATIERES[meta.matiere]) err(nom + " : matière inconnue " + meta.matiere);
  if (!EXB(meta.seq) && !(meta.seq >= 1 && meta.seq <= 6)) err(nom + " : séquence hors de 1..6 (ou « blanc », ou « t1-1 » … « t3-3 »)");
  if (!meta.duree) err(nom + " : durée absente");
};

// --- 1) Publier depuis les sources privées ---
if (PUBLIER) {
  const [src, ftp] = ARGS.filter(a => !a.startsWith("--"));
  if (!src || !ftp) { console.error("Usage : node tools/sequentielles.cjs --publier <sources> <ftp>"); process.exit(2); }
  const dFtp = path.join(ftp, "uploads/protected/apprendre"); fs.mkdirSync(dFtp, { recursive: true });
  let n = 0;
  for (const c of fs.readdirSync(src).filter(d => fs.statSync(path.join(src, d)).isDirectory())) {
    for (const f of fs.readdirSync(path.join(src, c)).filter(f => /^[a-z]+-(s\d|blanc|t[1-3]-[1-3])\.html$/.test(f)).sort()) {
      const nom = c + "/" + f, s = lireSource(fs.readFileSync(path.join(src, c, f), "utf8"), nom); if (!s) continue;
      const { meta, bloc } = s; verifMeta(meta, nom);
      const sujet = bloc("sujet"), corrige = bloc("corrige"), k = sujet.indexOf("<!--coupe-->");
      if (k < 0) { err(nom + " : marque <!--coupe--> absente (fin du premier exercice)"); continue; }
      const debut = sujet.slice(0, k).trim(), suite = sujet.slice(k + 12).trim();
      if (debut.length < 200) err(nom + " : premier exercice trop court");
      if (suite.length < 300) err(nom + " : suite du sujet vide ou tronquée");
      if (corrige.length < 400) err(nom + " : corrigé vide ou tronqué");
      [["début", debut], ["suite", suite], ["corrigé", corrige]].forEach(([q, h]) => equilibre(h, nom + " (" + q + ")"));
      const id = idDe(meta.classe, meta.matiere, meta.seq);
      if (f !== meta.matiere + "-" + (BLANC(meta.seq) ? "blanc" : TRI(meta.seq) ? meta.seq : "s" + meta.seq) + ".html" || CLASSES[meta.classe] !== c) err(nom + " : nom de fichier ou dossier ≠ méta");
      // Ce qui reste visible : combien d'exercices et de points attendent derrière le verrou.
      // Langues : « Exercise / Ejercicio / Übung » et « SECTION / Teil » comptent comme exercices et parties.
      const nEx = (suite.match(/<strong>(Exercice|Exercise|Ejercicio|Übung|Aufgabe)\b/g) || []).length;
      const parts = (suite.match(/<h3[^>]*>\s*(PARTIE|SECTION|PARTE|TEIL) [A-Z0-9]+\b/gi) || []).map(x => (/SECTION/i.test(x) ? "la section " : "la partie ") + x.match(/[A-Z0-9]+$/i)[0]);
      // Sans « Exercice » numéroté (histoire, géographie, ECM) : ce qui précède le premier titre de partie est la fin de la partie en cours.
      const finA = !nEx && suite.split(/<h3[\s>]/)[0].replace(/<[^>]+>/g, "").trim().length > 40 ? "la suite de la première partie" : "";
      // Ni exercice numéroté ni partie lettrée (français, langues) : les titres de la suite, tels quels.
      if (!parts.length && !nEx) (suite.match(/<h3[^>]*>[\s\S]*?<\/h3>/g) || []).forEach(h => {
        const t = h.replace(/<[^>]+>/g, "").replace(/\s*[/(].*$/, "").trim();
        if (t) parts.push("« " + t.replace(/^([IVX]+\.\s*)?(.)(.*)$/, (m, r, a, b) => (r || "") + a + b.toLowerCase()) + " »");
      });
      const liste = parts.length > 1 ? parts.slice(0, -1).join(", ") + " et " + parts[parts.length - 1] : parts.join("");
      const reste = [nEx ? nEx + " autre" + (nEx > 1 ? "s exercices" : " exercice") : finA, liste].filter(Boolean).join(", ");
      if (!reste) err(nom + " : impossible de décrire la suite (ni « Exercice », ni « PARTIE »)");
      const pub = "<!--meta " + JSON.stringify(Object.assign({}, meta, { reste })) + " -->\n<!--debut-->\n" + tableaux(debut) + "\n<!--/debut-->\n";
      if (erreurs) continue;
      fs.writeFileSync(path.join(SRC, id + ".html"), pub);
      fs.writeFileSync(path.join(dFtp, id + ".json"), JSON.stringify({ sujet: tableaux(suite), corrige: tableaux(corrige) }));
      n++;
    }
  }
  if (erreurs) { console.error(erreurs + " erreur(s)."); process.exit(1); }
  console.log("Publiées : " + n + " épreuve(s). Fichiers à déposer par FTP : " + dFtp);
}

// --- 2) Pages publiques ---
const AX_JS = fs.readFileSync(path.join(__dirname, "annales/_annales.js"), "utf8").replace(/\r/g, "");
const AX_V = crypto.createHash("sha1").update(AX_JS).digest("hex").slice(0, 8);
const JS_V = crypto.createHash("sha1").update(fs.readFileSync(path.join(R, "tools/methodes/_methode.js"), "utf8").replace(/\r/g, "")).digest("hex").slice(0, 8);
const CSS = fs.readFileSync(path.join(R, "tools/methodes/_methode.css"), "utf8").trim() + "\n" + fs.readFileSync(path.join(__dirname, "annales/_annales.css"), "utf8").trim() + "\n" + fs.readFileSync(path.join(SRC, "_sequentielles.css"), "utf8").trim();

const epreuves = [];
/* Aperçu PDF compilé (tools/latex/sequentielles_pdf.cjs --apercu) : présent dans le dépôt, publié avec le site. */
const apercuDe = e => !e.prot && fs.existsSync(path.join(OUT, "apercu", e.id + ".pdf"));
/* Matières dont le texte d'appui est protégé (voir plus bas, epreuves.push). */
const PROTEGE = m => MATIERES[m] && (MATIERES[m][2] === "francais" || /^(philosophie|anglais|allemand|espagnol)$/.test(m));
/* Garde l'en-tête et environ le premier tiers du texte, coupé en fin de phrase ; le reste est remplacé
   par un avis. Le bloc gardé est enveloppé dans .sq-texte-coupe, que la page remplace par le texte complet après achat. */
function tronque(h) {
  const P = [...h.matchAll(/<p\b[^>]*>[\s\S]*?<\/p>/g)];
  if (!P.length) return h;
  const txt = s => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  const total = P.reduce((n, m) => n + txt(m[0]).length, 0), but = Math.max(260, Math.round(total * .3));
  let n = 0, fin = P[0].index, coupe = "";
  for (const m of P) {
    const l = txt(m[0]).length;
    if (n + l <= but) { n += l; fin = m.index + m[0].length; continue; }
    const ouv = m[0].match(/^<p\b[^>]*>/)[0], corps = txt(m[0]), reste = but - n;
    const k = corps.slice(0, reste).search(/[.!?…»][^.!?…»]*$/);
    if (k > 40) coupe = ouv + corps.slice(0, k + 1).replace(/&/g, "&amp;").replace(/</g, "&lt;") + " […]</p>";
    break;
  }
  const debutGarde = h.slice(0, fin), pile = [];
  for (const m of debutGarde.matchAll(/<(\/?)([a-z0-9]+)\b[^>]*?(\/?)>/gi)) {
    const nom = m[2].toLowerCase(); if (m[3] || /^(br|hr|img|input|meta|link|wbr)$/.test(nom)) continue;
    if (m[1]) { const i = pile.lastIndexOf(nom); if (i >= 0) pile.splice(i); } else pile.push(nom);
  }
  const fermer = pile.reverse().map(x => "</" + x + ">").join("");
  return '<div class="sq-texte-coupe">' + debutGarde + coupe + fermer +
    '<p class="sq-coupe"><b>La suite du texte et les consignes</b> s\u2019ouvrent avec l\u2019épreuve : abonnement, ou achat à l\u2019unité.</p></div>';
}
const enteteDe = e => { const m = /<div class="sq-entete">([\s\S]*?)<\/div>/.exec(e.debut); return m ? [...m[1].matchAll(/<span>([\s\S]*?)<\/span>/g)].map(x => x[1].replace(/<[^>]+>/g, "").trim()).filter(Boolean) : []; };
for (const f of fs.readdirSync(SRC).filter(f => /^[a-z0-9-]+-(seq\d|blanc(?:-t[1-3]-[1-3])?)-[a-z]+\.html$/.test(f)).sort()) {
  const s = lireSource(fs.readFileSync(path.join(SRC, f), "utf8"), f); if (!s) continue;
  const { meta, bloc } = s; verifMeta(meta, f);
  const id = idDe(meta.classe, meta.matiere, meta.seq);
  if (f !== id + ".html") err(f + " : nom ≠ " + id + ".html");
  const debut = bloc("debut"); if (debut.length < 200) err(f + " : premier exercice vide");
  if (/<!--coupe-->|<!--corrige-->|<!--sujet-->/.test(fs.readFileSync(path.join(SRC, f), "utf8"))) err(f + " : la source publique contient la suite ou le corrigé");
  equilibre(debut, f);
  // « lecons » (rangs de la progression) corrige une fiche mal datée, comme celle du français de 3e.
  const toutes = meta.lecons && leconsDe(meta.classe, meta.matiere, 0) !== null ? PROG[meta.classe][MATIERES[meta.matiere][1].find(n => PROG[meta.classe][n])].flatMap(c => c[1]) : null;
  // Examen blanc : tout le programme de l'année, présenté par chapitre (rang 0).
  // Examen blanc de trimestre : les chapitres du début de l'année jusqu'à la fin du trimestre (un chapitre sans trimestre suit le précédent).
  const chapitres = jusqua => { const n = MATIERES[meta.matiere][1].find(x => PROG[meta.classe] && PROG[meta.classe][x]);
    if (!n) return null;
    let t = 1;
    return PROG[meta.classe][n].filter(c => { t = TRIM_LIB[String(c[2] || "").toLowerCase()] || t; return !jusqua || t <= jusqua; })
      .map(c => [0, c[0]]).filter((c, i, a) => c[1] && a.findIndex(y => y[1] === c[1]) === i); };
  const lecons = BLANC(meta.seq) ? chapitres() : TRI(meta.seq) ? chapitres(triT(meta.seq)) : toutes ? meta.lecons.map(r => toutes.find(l => l[0] === r) || (err(f + " : rang " + r + " absent de la progression"), null)).filter(Boolean) : leconsDe(meta.classe, meta.matiere, meta.seq);
  if (!lecons || !lecons.length) err(f + " : aucune leçon de la progression pour cette séquence");
  /* 31/12/2026 (Jacques) : en français et en philosophie, le texte d'appui EST presque toute l'épreuve
     (consignes semblables d'une épreuve à l'autre). La page publique n'en montre que le début ; le texte
     complet part dans la partie payante (clé « texte », ajoutée par VERITAS_DEPOT_UNIQUE/compiler_depot.py). */
  const prot = PROTEGE(meta.matiere);
  epreuves.push({ id, meta, debut: prot ? tronque(debut) : debut, prot, lecons: lecons || [], page: "ressources/sequentielles/" + id + ".html" });
}

function habiller(html, page, titre, description, ld) {
  const url = "https://veritas-school.com/" + page, d = esc(description), t = esc(titre);
  const rep = (re, v, nom) => { if (!re.test(html)) err(page + " : balise introuvable " + nom); html = html.replace(re, () => v); };
  rep(/<title>[\s\S]*?<\/title>/, "<title>" + t + "</title>", "title");
  rep(/<meta name="description" content="[^"]*">/, '<meta name="description" content="' + d + '">', "description");
  rep(/<link rel="canonical" href="[^"]*">/, '<link rel="canonical" href="' + url + '">', "canonical");
  rep(/<meta property="og:title" content="[^"]*">/, '<meta property="og:title" content="' + t + '">', "og:title");
  rep(/<meta property="og:description" content="[^"]*">/, '<meta property="og:description" content="' + d + '">', "og:description");
  rep(/<meta property="og:url" content="[^"]*">/, '<meta property="og:url" content="' + url + '">', "og:url");
  rep(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '<script type="application/ld+json">' + JSON.stringify(Object.assign({ "@context": "https://schema.org", inLanguage: "fr", url, publisher: { "@type": "Organization", name: "Centre VÉRITAS", url: "https://veritas-school.com" } }, ld)) + "</script>", "ld+json");
  rep(/<style id="vrt-methode">[\s\S]*?<\/style>/, '<style id="vrt-methode">' + CSS + "</style>", "style vrt-methode");
  return html;
}
function article(badge, h1, chapo, parties, cta, opts) {
  opts = opts || {};
  const som = '<aside class="mx-sommaire" aria-label="Sommaire"><p>Sommaire</p><ol class="mx-ol">' + parties.map(([id, ti], k) => '<li><a href="#' + id + '">' + (k + 1) + ". " + ti + "</a></li>").join("") +
    '</ol><div class="mx-lu"><span id="mxLu">Lecture : 0 %</span><div class="mx-barre"><i id="mxBar"></i></div></div></aside>';
  const nav = '<nav class="mx-som" aria-label="Sommaire">' + parties.map(([id, ti]) => '<a href="#' + id + '">' + ti + "</a>").join("") + "</nav>";
  const corps = parties.map(([id, ti, h], k) => '<section class="partie" id="' + id + '"><h2><span class="mx-num">' + (k + 1) + '</span><span class="mx-txt">' + ti + "</span></h2>" + h + "</section>\n").join("");
  return '<div class="mx-grille" id="mx" data-vh-ignore="1">' + som + '<article class="card mx">\n' + (opts.tete || '<span class="badge">' + esc(badge) + "</span>\n<h1>" + esc(h1) + "</h1>\n" +
    '<p class="mx-chapo">' + chapo + "</p>\n") + nav + "\n" + corps + (opts.fin || "") + cta + "\n</article></div>" + '<script src="/ressources/methode.js?v=' + JS_V + '" defer></script>';
}
const RE_ART = /<div class="mx-grille"[^>]*>[\s\S]*?<\/article><\/div>(?:<script src="\/ressources\/methode\.js\?v=[0-9a-f]+" defer><\/script>)?/;
const GAB = fs.readFileSync(path.join(R, GABARIT), "utf8");
if (!RE_ART.test(GAB)) err(GABARIT + " : article des fiches introuvable");
const ecrites = [], identiques = [];
function ecrire(page, html) {
  const f = path.join(R, page), avant = fs.existsSync(f) ? fs.readFileSync(f, "utf8") : null;
  if (avant === html) { identiques.push(page); return; }
  if (CONTROLE) { err(page + " : diffère de sa source (relancer node tools/sequentielles.cjs)"); return; }
  fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); ecrites.push(page);
}
const ICO_PDF = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4M5 21h14"/></svg>';
const ICO_DIR = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>';
const ICO_CLE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';

// Ordre d'affichage : séquences 1 à 6, puis l'examen blanc.
// Un examen blanc de trimestre se range après les deux séquences de son trimestre.
const rang = q => BLANC(q) ? 99 : TRI(q) ? 2 * triT(q) + triN(q) / 10 : +q;
const nomSeq = q => BLANC(q) ? "Examen blanc" : TRI(q) ? "Blanc T" + triT(q) + " n° " + triN(q) : "Séquence " + q;
for (const e of epreuves) {
  const { meta } = e, lib = MATIERES[meta.matiere][0], tri = TRI(meta.seq), blanc = BLANC(meta.seq) || tri, exam = EXAMEN(meta.classe);
  const triTxt = tri ? nomTri(meta.seq) : "";
  const soeurs = epreuves.filter(x => x.meta.classe === meta.classe && x.meta.matiere === meta.matiere).sort((a, b) => rang(a.meta.seq) - rang(b.meta.seq));
  const seqs = '<div class="ax-annees">' + soeurs.map(x => x === e ? "<span>" + nomSeq(x.meta.seq) + "</span>" : '<a href="/' + x.page + '">' + nomSeq(x.meta.seq) + "</a>").join("") + "</div>";
  const titre = tri ? lib + ", " + meta.classe + " : " + triTxt.charAt(0).toLowerCase() + triTxt.slice(1) : blanc ? lib + ", " + meta.classe + " : examen blanc de fin d'année" : lib + ", " + meta.classe + " : épreuve de la séquence " + meta.seq;
  const description = tri
    ? triTxt + " de " + lib.toLowerCase() + " en " + meta.classe + " (Cameroun), au format du " + exam + ", sur le programme jusqu'au " + ORD_T[triT(meta.seq)] + " trimestre, avec corrigé et barème."
    : blanc
    ? "Examen blanc de " + lib.toLowerCase() + " en " + meta.classe + " (Cameroun), au format du " + exam + ", sur le programme de l'année, avec corrigé et barème."
    : "Épreuve séquentielle de " + lib.toLowerCase() + " en " + meta.classe + " (Cameroun, séquence " + meta.seq + ", progression MINESEC 2026-2027) au format APC, avec corrigé et barème.";
  const outils = '<div class="ax-outils" data-suite="1" data-prix="' + PRIX_UNITE + '" data-id="' + esc(e.id) + '" data-titre="' + esc(titre) + '" data-min="' + minutes(meta.duree) + '" data-meta="' + esc([tri ? triTxt + " (format " + exam + ")" : blanc ? "Examen blanc (format " + exam + ")" : "Évaluation de la séquence " + meta.seq, meta.classe, "Durée : " + meta.duree, meta.coef ? "Coefficient : " + meta.coef : ""].filter(Boolean).join(" · ")) + '">' +
    '<button type="button" class="ax-btn" data-a="pdf">' + ICO_PDF + "<span>Télécharger en PDF</span></button>" +
    '<button type="button" class="ax-btn ax-plein" data-a="direct">' + ICO_DIR + "<span>Composer en direct</span></button>" +
    '<span class="ax-abo">Abonnés, ou ' + PRIX_UNITE + ' F l\'épreuve</span></div>';
  const fiche = '<div class="ax-meta"><span><b>Classe</b> ' + esc(meta.classe) + "</span><span><b>" + (blanc ? "Format" : "Séquence") + "</b> " + (blanc ? exam : meta.seq) + "</span><span><b>Durée</b> " + esc(meta.duree) + "</span>" + (meta.coef ? "<span><b>Coefficient</b> " + esc(meta.coef) + "</span>" : "") + "</div>" +
    (tri ? "<p>Les chapitres évalués, du début de l'année à la fin du " + ORD_T[triT(meta.seq)] + " trimestre :</p>" : blanc ? "<p>Le programme de l'année, chapitre par chapitre, comme à l'examen :</p>" : "<p>Les leçons évaluées, dans l'ordre de la progression nationale 2026-2027 :</p>") +
    '<ul class="sq-lecons">' + e.lecons.map(l => "<li>" + esc(l[1]) + "</li>").join("") + "</ul>" +
    (soeurs.length > 1 ? "<p>Les autres épreuves de l'année :</p>" + seqs : "");
  const reste = meta.reste || "la suite du sujet";
  const verrou = '<div class="sq-verrou"><p><b>La suite :</b> ' + reste + ", le corrigé détaillé avec son barème, le téléchargement en PDF et la composition en direct. " +
    "Elle s'ouvre avec un abonnement, ou sans compte pour <b>" + PRIX_UNITE + " F</b> l'épreuve et son corrigé (MTN MoMo, Orange Money).</p>" +
    '<div class="sq-verrou-act"><button type="button" class="ax-btn ax-plein" data-a="acheter">' + ICO_CLE + '<span>Acheter cette épreuve : ' + PRIX_UNITE + ' F</span></button>' +
    '<button type="button" class="ax-btn" data-a="suite"><span>Je suis abonné</span></button></div></div>';
  const parties = [
    ["epreuve", "L'épreuve", outils + fiche],
    ["sujet", "Le sujet", (meta.note ? '<div class="ax-avert">' + meta.note + "</div>" : "") + (apercuDe(e)
      /* 22/12/2026 : le sujet s'affiche en PDF LaTeX (aperçu public : en-tête et partie offerte), avec le zoom ;
         le même texte reste dans la page, replié, pour les petits écrans et les moteurs de recherche. */
      ? '<div class="sq-pdf" data-apercu="/ressources/sequentielles/apercu/' + e.id + '.pdf"><p class="sq-pdf-att">Chargement du sujet en PDF…</p></div>' +
        '<details class="sq-texte"><summary>Lire le sujet en texte</summary><div class="ax-sujet">' + e.debut + "</div></details>"
      : '<div class="ax-sujet">' + e.debut + "</div>") + verrou],
    ["corrige", "Le corrigé", '<div id="sqCorrige"><p class="sq-cadenas">Le corrigé s\'affiche ici dès que la suite du sujet est ouverte.</p></div>'],
    ["sources", "Sources", "<ul><li>" + (blanc ? "Programme : progression harmonisée MINESEC 2026-2027 ; format : épreuves officielles du " + exam : "Leçons : progression harmonisée MINESEC 2026-2027, sous-système francophone") +
      "</li><li>Sujet et corrigé : les enseignants de VÉRITAS, " + (blanc ? "au format de l'examen" : "au format des évaluations APC") + "</li></ul>"],
  ];
  const cta = '<a class="cta" href="/ressources/sequentielles/">Toutes les épreuves séquentielles et les examens blancs<small>Par classe, par matière et par séquence</small></a>';
  /* POUR RÉVISER (01/12/2026, demande de Jacques) : chaque épreuve renvoie au livret
     VÉRITAS de la matière (achat) et aux packs par période (abonnement). Adresses
     STABLES : le français du collège a son cahier en ligne ; les autres livrets
     s'ouvrent par le catalogue filtré, qui reste valable quand ils y entrent. */
  const cl = CLASSES[meta.classe], fr = MATIERES[meta.matiere][2] === "francais";
  const livret = fr && /^3e$/.test(meta.classe) ? { h: "/livrets/3e.html", t: "Mon cahier de français 3ᵉ" }
    : { h: "/livrets/?c=" + encodeURIComponent(cl) + "&m=" + encodeURIComponent(meta.matiere), t: "Le livret VÉRITAS de " + lib.replace(/^Français : .*/, "français").toLowerCase().replace(/^svteehb$/, "SVTEEHB") + " · " + meta.classe };
  parties.splice(3, 0, ["reviser", "Pour réviser",
    "<p>Cette épreuve suit le programme du livret VÉRITAS de la matière : cours résumés, méthodes, exercices et épreuves corrigées, chapitre par chapitre.</p>" +
    '<a class="cta" href="' + esc(livret.h) + '">' + esc(livret.t) + "<small>Le livret de la classe, avec ses corrigés : à feuilleter, puis à acheter en ligne</small></a>" +
    '<a class="cta" href="/app.html#tarifs">Toutes les épreuves et leurs corrigés avec un pack<small>Séquence 1 500 F · trimestre 3 000 F · pack spécial examen 5 000 F, valables jusqu’au 31 juillet</small></a>']);
  const badge = tri ? "Examen blanc · " + meta.classe + " · " + ORD_T[triT(meta.seq)] + " trimestre · n° " + triN(meta.seq) : blanc ? "Examen blanc · " + meta.classe + " · format " + exam : "Épreuve séquentielle · " + meta.classe + " · Séquence " + meta.seq;
  const chapo = tri ? "Un examen blanc complet, au format et au barème du " + exam + ", sur tout ce qui a été vu jusqu'au " + ORD_T[triT(meta.seq)] + " trimestre. Le premier exercice est ouvert à tous."
    : blanc ? "Un examen blanc complet de fin d'année, au format et au barème du " + exam + ". Le premier exercice est ouvert à tous."
    : "Une épreuve de séquence sur les leçons de la progression nationale, au format des évaluations APC. Le premier exercice est ouvert à tous.";
  // En-tête carte, plan de temps, séquences voisines, autres matières de la séquence (17/11/2026).
  const mat = MATIERES[meta.matiere][2];
  const tete = K.entete({ mat, badge, titre, chapo,
    ligne: "<b>" + esc(lib) + "</b> · " + esc(meta.classe) + " · " + (tri ? ORD_T[triT(meta.seq)] + " trimestre, format du " + exam : blanc ? "format du " + exam : "séquence " + meta.seq),
    puces: [["horloge", esc(meta.duree)], meta.coef && ["coef", "Coefficient " + esc(meta.coef)], e.lecons.length && ["liste", e.lecons.length + (blanc ? " chapitres" : " leçon" + (e.lecons.length > 1 ? "s" : "") + " évaluée" + (e.lecons.length > 1 ? "s" : ""))], ["libre", "1er exercice gratuit", "#sujet"], ["chrono", "Composer en direct", "#epreuve"]] });
  parties[0][2] += K.planTemps(minutes(meta.duree));
  const k = soeurs.indexOf(e), prec = soeurs[k - 1], suiv = soeurs[k + 1];
  const autres = epreuves.filter(x => x.meta.classe === meta.classe && String(x.meta.seq) === String(meta.seq) && x !== e)
    .sort((a, b) => ORDRE.indexOf(a.meta.matiere) - ORDRE.indexOf(b.meta.matiere))
    .map(x => ({ u: "/" + x.page, mat: MATIERES[x.meta.matiere][2], ti: MATIERES[x.meta.matiere][0].replace(/^Français : /, "") }));
  const fin = K.suite(prec && { u: "/" + prec.page, mot: blanc ? "Séquence précédente" : "Épreuve précédente", ti: nomSeq(prec.meta.seq) + " · " + lib },
    suiv && { u: "/" + suiv.page, mot: BLANC(suiv.meta.seq) ? "Fin d'année" : "Épreuve suivante", ti: nomSeq(suiv.meta.seq) + " · " + lib }) +
    K.voisins((tri ? "Les autres matières de cet examen blanc" : blanc ? "Les autres examens blancs" : "Les autres épreuves de la séquence " + meta.seq) + " en " + meta.classe, autres);
  let html = GAB.replace(RE_ART, () => article(badge, titre, chapo, parties, cta, { tete, fin }));
  html = html.replace(/(<script src="\/ressources\/methode\.js\?v=[0-9a-f]+" defer><\/script>)/, m => m + '<script src="/ressources/annales/annales.js?v=' + AX_V + '" defer></script>');
  html = habiller(html, e.page, titre + " | VÉRITAS", description, { "@type": "LearningResource", name: titre, description, educationalLevel: meta.classe, learningResourceType: blanc ? "Examen blanc" : "Évaluation séquentielle", about: lib, isAccessibleForFree: false });
  ecrire(e.page, html);
}

// --- Index ---
(function index() {
  if (!epreuves.length) return;
  const page = "ressources/sequentielles/index.html";
  /* 22/12/2026 (Jacques : « ainsi présenté, il n'y a aucun attrait ») : plus de tableau de liens. Pour chaque
     classe, un bloc par séquence puis par examen blanc ; chaque épreuve se montre par l'en-tête de sa copie
     (évaluation, matière, durée, coefficient), avec ce qui est offert et ce qui s'achète. */
  const carte = e => {
    const T = K.teinte(MATIERES[e.meta.matiere][2]), en = enteteDe(e);
    return '<a class="sq-c" href="/' + e.page + '" style="--c:' + T[2] + ';--cp:' + T[3] + '"><span class="sq-cm">' + K.icoMat(T[1], 20) + esc(MATIERES[e.meta.matiere][0].replace(/^Français : /, "Français · ")) + "</span>" +
      '<span class="sq-cf"><b>' + esc(en[0] || nomSeq(e.meta.seq)) + "</b>" + (en[1] ? "<span>" + esc(en[1]) + "</span>" : "") + (en[2] ? "<i>" + esc(en[2]) + "</i>" : "") + "</span>" +
      '<span class="sq-cp"><span class="o">1er exercice offert</span><span class="x">' + PRIX_UNITE + " F · ou avec un pack</span></span></a>";
  };
  const groupes = xs => {
    const G = [];
    for (let q = 1; q <= 6; q++) { const ys = xs.filter(e => String(e.meta.seq) === String(q)); if (ys.length) G.push(["Séquence " + q, ys]); }
    for (let t = 1; t <= 3; t++) { const ys = xs.filter(e => TRI(e.meta.seq) && triT(e.meta.seq) === t); if (ys.length) G.push(["Examens blancs du " + ORD_T[t] + " trimestre", ys]); }
    const fa = xs.filter(e => BLANC(e.meta.seq)); if (fa.length) G.push(["Examen blanc de fin d'année", fa]);
    return G;
  };
  const tri = (a, b) => ORDRE.indexOf(a.meta.matiere) - ORDRE.indexOf(b.meta.matiere) || rang(a.meta.seq) - rang(b.meta.seq);
  const parties = Object.keys(CLASSES).map(c => {
    const xs = epreuves.filter(e => e.meta.classe === c).sort(tri); if (!xs.length) return null;
    return [CLASSES[c], c, '<p class="sq-int">' + xs.length + " épreuves avec corrigé et barème. Le premier exercice de chacune est offert ; la suite s'ouvre pour " + PRIX_UNITE + ' F l\'épreuve ou avec un pack.</p>' +
      groupes(xs).map((g, k) => '<details class="sq-bloc"' + (k === 0 ? " open" : "") + '><summary><b>' + esc(g[0]) + "</b><em>" + g[1].length + " épreuve" + (g[1].length > 1 ? "s" : "") + '</em></summary><div class="sq-g">' + g[1].map(carte).join("") + "</div></details>").join("")];
  }).filter(Boolean);
  parties.push(["methode", "Comment s'en servir", "<p>Chaque épreuve de séquence porte sur les leçons de la séquence, dans l'ordre de la progression nationale ; l'examen blanc de fin d'année reprend le format et le barème du BEPC, du Probatoire ou du BAC. " +
    "Le premier exercice est ouvert à tous. La suite, le corrigé avec son barème, le PDF à imprimer et la composition en direct s'ouvrent avec un abonnement, ou sans compte pour " + PRIX_UNITE + " F l'épreuve.</p>" +
    "<p>Les sujets officiels des années passées restent gratuits : voir les annales corrigées.</p>"]);
  const titre = "Épreuves séquentielles et examens blancs corrigés";
  const description = "Épreuves de séquence 1 à 6 et examens blancs de fin d'année (Cameroun, progression MINESEC 2026-2027) de la 6e à la Tle, avec corrigé et barème.";
  parties[0][2] = '<div class="sq-offre"><p><b>Le premier exercice de chaque épreuve est offert</b>, en PDF avec le zoom. La suite, le corrigé et son barème, le PDF à imprimer : <b>' + PRIX_UNITE + ' F l\'épreuve</b> (MTN MoMo, Orange Money), ou toutes les épreuves d\'une période avec un pack.</p><a class="ax-btn ax-plein" href="/app.html#tarifs">Voir les packs</a></div>' + parties[0][2];
  let html = GAB.replace(RE_ART, () => article("Épreuves séquentielles", titre, "Une épreuve par séquence, par classe et par matière, et un examen blanc de fin d'année au format de l'examen.", parties, '<a class="cta" href="/ressources/annales/">Annales corrigées (gratuites)<small>Les derniers sujets officiels du BEPC, du Probatoire et du BAC</small></a>'));
  html = habiller(html, page, titre + " | VÉRITAS", description, { "@type": "CollectionPage", name: titre, description });
  ecrire(page, html);
})();

// --- Liste pour Apprendre ---
(function liste() {
  const f = path.join(SRC, "_liste.json");
  const L = epreuves.slice().sort((a, b) => ORDRE.indexOf(a.meta.matiere) - ORDRE.indexOf(b.meta.matiere) || rang(a.meta.seq) - rang(b.meta.seq))
    .map(e => ({ id: e.id, classe: e.meta.classe, m: e.meta.matiere, mat: MATIERES[e.meta.matiere][2], matiere: MATIERES[e.meta.matiere][0], seq: e.meta.seq, rangs: e.lecons.map(l => l[0]), u: "/" + e.page }));
  const json = JSON.stringify(L, null, 1) + "\n";
  if (fs.existsSync(f) && fs.readFileSync(f, "utf8") === json) return;
  if (CONTROLE) return err("tools/sequentielles/_liste.json : à régénérer");
  fs.writeFileSync(f, json);
})();

if (fs.existsSync(OUT)) fs.readdirSync(OUT).filter(x => /\.html$/.test(x) && x !== "index.html").forEach(x => {
  if (epreuves.some(e => e.page === "ressources/sequentielles/" + x)) return;
  if (CONTROLE) return err("ressources/sequentielles/" + x + " : page sans source");
  fs.unlinkSync(path.join(OUT, x)); console.log("retirée : ressources/sequentielles/" + x);
});

if (erreurs) { console.error(erreurs + " erreur(s)."); process.exit(1); }
console.log("Séquentielles : " + epreuves.length + " épreuves, " + ecrites.length + " page(s) écrite(s), " + identiques.length + " inchangée(s).");
