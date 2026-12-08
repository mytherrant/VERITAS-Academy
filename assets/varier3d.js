/* ══════════════════════════════════════════════════════════════════════════
   VARIER LES ILLUSTRATIONS 3D D'UNE MÊME GRILLE (08/12/2026)
   « Même icônes, varie » (Jacques). Deux cartes voisines ne doivent pas porter
   la même illustration. Là où une image se répète dans une grille :
     1. on la choisit d'après le SUJET de la carte (son texte) — table SUJETS ;
     2. sinon on fait tourner des illustrations voisines — table FAMILLES ;
     3. une image déjà prise par une autre carte de la grille n'est pas reprise.
   Une carte seule dans sa grille garde son image. Les photographies (ph-*), la
   navigation, les en-têtes et .no3d ne sont jamais touchés.

   Un seul module pour toutes les surfaces :
     · l'application (assets/icones3d-app.js l'appelle avec ses pastilles) ;
     · les pages statiques (assets/vitrine.js le charge) ;
     · Apprendre (apprendre/commun.js le charge).
   window.vrtVarier3d(racine, marques) — marques : sélecteur des EMPLACEMENTS
   d'icône qui délimitent une grille (par défaut, les images 3D elles-mêmes).
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.vrtVarier3d) return;
  var D3 = '/assets/3d/';
  var HORS = 'nav, footer, header, .vh-app, .vmn, .vmd, .no3d, .vpa, [id^="vrtIA"]';
  var SUJETS = [
    /* d'abord les cartes précises (accueil connecté, e-learning), puis les sujets généraux */
    [/constellation/i, 'r-etoile'], [/orientation|fili[èe]res/i, 'r-boussole'], [/mati[èe]res, coefficients|coefficient|moyenne/i, 'r-calculatrice'],
    [/passage du jour|extrait d/i, 'r-livre-ouvert'], [/progression|communaut/i, 'r-progres'],
    [/[ée]tude en groupe|room/i, 'r-groupe'], [/partenariat/i, 'r-megaphone'],
    [/s[ée]quentielles?/i, 'r-calendrier'], [/ressources bac\b|baccalaur/i, 'r-diplome'], [/ressources probatoire|probatoire \(/i, 'r-sablier'], [/ressources bepc|\bbepc \(/i, 'r-cible'], [/informations pratiques/i, 'r-calendrier'],
    [/ressources cap|cycle court/i, 'r-livres'], [/[ée]lectri|[ée]lectroni/i, 'r-info'], [/civil|agricult/i, 'r-maison'],
    [/travaux pratiques|fiches de tp/i, 'r-chimie'], [/m[ée]cani/i, 'r-outils'],
    [/^\s*diamant/i, 'r-etincelles'], [/^\s*bronze/i, 'r-etoile'], [/^\s*argent/i, 'r-trophee'], [/^\s*or(\b|\d)/i, 'r-couronne'],
    /* calendrier, photos, espace enseignant */
    [/bilinguisme/i, 'r-bulle'], [/commonwealth/i, 'r-anglais'], [/francophonie/i, 'r-francais'],
    [/personnels? administratif/i, 'r-presse-papier'], [/anciens sujets/i, 'r-sablier'],
    [/installations/i, 'r-ecole'], [/administrateurs connect/i, 'r-cadenas'], [/p[âa]ques/i, 'r-cadeau'], [/langue maternelle/i, 'r-tambour'], [/lavage des mains|hygi[èe]ne/i, 'r-svt'],
    [/universit|grande[s]? [ée]cole/i, 'r-loupe'], [/librairie|point de vente/i, 'r-livres'],
    [/chef d'[ée]tablissement/i, 'r-ecole'], [/parent|famille/i, 'r-maison'], [/enseignant|professeur/i, 'r-tableau'],
    [/vrai\s*\/?\s*faux/i, 'r-question'], [/pendu|devinette|[ée]nigme/i, 'r-question'],
    [/anglais|english|irr[ée]gulier|gce/i, 'r-anglais'], [/chimi|p[ée]riodique/i, 'r-chimie'],
    [/svt|anatomie|g[ée]n[ée]tique|biolog/i, 'r-svt'], [/physique|formules? de/i, 'r-physique'],
    [/g[ée]ograph|capitale|r[ée]gions?\b/i, 'r-globe'], [/histoire|frise|dates-cl/i, 'r-histoire'],
    [/math|[ée]quation|multiplication|d[ée]riv[ée]|calcul|nombre/i, 'r-maths'],
    [/orthograph|conjugaison|participe|vocabulaire|rh[ée]torique|grammaire|mots/i, 'r-stylo'],
    [/m[ée]moire|associations?/i, 'r-ampoule'], [/strat[ée]gie|bataille|morpion|puissance/i, 'r-manette'],
    [/r[ée]flexe|[ée]clair|rapidit/i, 'r-horloge'], [/logique|taquin|grille/i, 'r-outils'],
    [/po[èe]me|po[ée]sie|stances|chant/i, 'r-parchemin'], [/th[ée][âa]tre|tartuffe|antigone|huis clos|sc[èe]ne/i, 'r-palette'],
    [/roman|[œo]euvre|litt[ée]ra|auteur/i, 'r-francais'],
    [/g[ée]nie|m[ée]cani|[ée]lectri|civil|travaux pratiques|\bTP\b/i, 'r-outils'], [/\barts\b|mode|esth[ée]ti/i, 'r-palette'],
    [/tertiaire|gestion|commerce|compta/i, 'r-portefeuille'], [/\bcours\b/i, 'r-livre-ouvert'],
    [/\bbac\b|probatoire|bepc|\bcap\b|examen|[ée]preuve/i, 'r-copies'], [/quiz/i, 'r-question']
  ];
  var FAMILLES = {
    'r-francais': ['r-francais', 'r-livre-ouvert', 'r-livre', 'r-livres'], 'r-maths': ['r-maths', 'r-calculatrice'],
    'r-stylo': ['r-stylo', 'r-crayon'], 'r-question': ['r-question', 'r-loupe'], 'r-globe': ['r-globe', 'r-pin'],
    'r-manette': ['r-manette', 'r-cible'], 'r-chimie': ['r-chimie', 'r-physique'], 'r-palette': ['r-palette', 'r-tambour'],
    'r-outils': ['r-outils', 'r-sablier'], 'r-svt': ['r-svt', 'r-loupe'], 'r-parchemin': ['r-parchemin', 'r-stylo'],
    'r-histoire': ['r-histoire', 'r-parchemin'], 'r-ampoule': ['r-ampoule', 'r-etincelles'], 'r-horloge': ['r-horloge', 'r-flamme'],
    'r-anglais': ['r-anglais', 'r-bulle'],
    /* familles de repli : cartes sans sujet reconnaissable (classes, œuvres, étapes) */
    'r-diplome': ['r-diplome', 'r-livres', 'r-crayon', 'r-stylo'], 'r-trophee': ['r-trophee', 'r-couronne', 'r-etoile'],
    'r-livre-ouvert': ['r-livre-ouvert', 'r-livre', 'r-livres', 'r-parchemin'], 'r-livre': ['r-livre', 'r-livres', 'r-livre-ouvert'],
    'r-copies': ['r-copies', 'r-presse-papier', 'r-calendrier', 'r-sablier'], 'r-progres': ['r-progres', 'r-cible', 'r-calculatrice', 'r-etoile'],
    'r-cible': ['r-cible', 'r-crayon', 'r-stylo', 'r-copies'], 'r-ecm': ['r-ecm', 'r-bouclier'], 'r-calendrier': ['r-calendrier', 'r-horloge'],
    'r-antique': ['r-antique', 'r-parchemin'], 'r-tambour': ['r-tambour', 'r-palette'], 'r-presse-papier': ['r-presse-papier', 'r-calendrier'],
    'r-bulle': ['r-bulle', 'r-question'], 'r-smartphone': ['r-smartphone', 'r-info'], 'r-boussole': ['r-boussole', 'r-cible']
  };
  function nomImage(img) { var m = (img.getAttribute('src') || '').match(/\/(r-[a-z-]+|ph-[a-z-]+)\.webp/); return m ? m[1] : ''; }
  function grilleDe(img, marques) {
    /* la grille : premier ancêtre qui contient un AUTRE emplacement d'icône */
    var a = img.parentNode;
    while (a && a !== document.body && a.querySelectorAll(marques).length < 2) a = a.parentNode;
    return (a && a !== document.body) ? a : null;
  }
  function poserImage(im, f) {
    im.src = D3 + f + '.webp';
    im.setAttribute('srcset', D3 + 'p/' + f + '.webp 64w, ' + D3 + f + '.webp 128w');
    im.setAttribute('data-varie', f);
  }
  function varier(base, marques) {
    base = (base && base.querySelectorAll) ? base : document;
    marques = marques || 'img.i3d';
    var imgs = base.querySelectorAll('img.i3d[src*="/assets/3d/r-"]');
    var grilles = [], membres = [];
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.closest && img.closest(HORS)) continue;
      var a = grilleDe(img, marques);
      if (!a) continue;
      var x = grilles.indexOf(a);
      if (x < 0) { grilles.push(a); membres.push([]); x = grilles.length - 1; }
      membres[x].push(img);
    }
    for (var g = 0; g < grilles.length; g++) {
      var a2 = grilles[g], liste = membres[g], parNom = {};
      if (!liste.some(function (im) { return !im.getAttribute('data-varie'); })) continue;
      var tours = {}, pris = {};
      liste.forEach(function (im) { var k = nomImage(im); pris[k] = (pris[k] || 0) + 1; });
      liste.forEach(function (im) { var nm = im.getAttribute('data-orig') || nomImage(im); (parNom[nm] = parNom[nm] || []).push(im); });
      Object.keys(parNom).forEach(function (nm) {
        var groupe = parNom[nm];
        groupe.forEach(function (im, rang) {
          if (im.getAttribute('data-varie')) return;
          im.setAttribute('data-varie', '=');
          if (groupe.length < 2) return;
          var c = im; while (c.parentNode && c.parentNode !== a2) c = c.parentNode;
          var txt = (c.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 160);
          var f = null;
          for (var r = 0; r < SUJETS.length; r++) if (SUJETS[r][0].test(txt)) { f = SUJETS[r][1]; break; }
          if (!f) {
            /* aucun sujet reconnu : la première carte garde son image, les suivantes tournent */
            if (rang === 0 || !FAMILLES[nm]) return;
            f = nm;
          }
          var fam = FAMILLES[f];
          if (fam) {
            tours[f] = (tours[f] || 0) + 1;
            var libre = fam.filter(function (y) { return !pris[y]; })[0];
            f = libre || fam[(tours[f] - 1) % fam.length];
          } else if (f !== nm && pris[f]) {
            f = nm;          /* déjà prise par une autre carte : mieux vaut garder la sienne */
          }
          if (f !== nm) {
            pris[nm] = Math.max(0, (pris[nm] || 1) - 1); pris[f] = (pris[f] || 0) + 1;
            im.setAttribute('data-orig', nm);
            poserImage(im, f);
          }
        });
      });
    }
  }
  window.vrtVarier3d = varier;

  /* Pages qui chargent ce module sans l'appeler (statiques, Apprendre) : il se règle seul,
     après la pose des illustrations, puis sur ce que la page ajoute. */
  var attente = null;
  function plus_tard() { clearTimeout(attente); attente = setTimeout(function () { varier(document); }, 250); }
  function demarrer() {
    if (window.__vrtVarierManuel) return;     /* l'application l'appelle elle-même */
    plus_tard();
    setTimeout(function () { varier(document); }, 1900);   /* après la 2ᵉ passe de vitrine.js (1,5 s) */
    try { new MutationObserver(plus_tard).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();
