/* ══════════════════════════════════════════════════════════════════════════
   ICÔNES 3D DANS L'APPLICATION (08/12/2026)
   « Harmonise la mise en page comme Apprendre, les icônes en 3D, ainsi que
   toutes les pages de app » (Jacques).

   Apprendre (apprendre/commun.js, en3d) et la vitrine (assets/vitrine.js)
   remplacent déjà leurs pictogrammes décoratifs par les illustrations de
   /assets/3d/. L'application, elle, gardait ses icônes au trait dans des
   pastilles cerclées. Ce module fait la même chose dans app.html :

   · seulement dans les PASTILLES DÉCORATIVES (en-têtes de section .acc-pill,
     cartes « ce que vous y gagnez », titres de carte, encart code ami…) ;
   · jamais dans un bouton, un lien, la navigation, les panneaux d'abonnement
     ni les puces de liste : un pictogramme d'action reste un pictogramme ;
   · une passe au chargement, puis sur ce que l'application ajoute (chaque
     rendu de page réécrit #vContent) — un seul observateur, regroupé par image.
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  if (window.__vrtIco3d) return;
  window.__vrtIco3d = true;

  var D3 = '/assets/3d/';
  var CARTE = {
    'lc-wallet': 'r-portefeuille', 'lc-coins': 'r-portefeuille', 'lc-cart': 'r-portefeuille', 'lc-shop': 'r-livres',
    'lc-graduation': 'r-diplome', 'lc-presentation': 'r-tableau', 'lc-users': 'r-groupe', 'lc-handshake': 'r-groupe',
    'lc-gift': 'r-cadeau', 'lc-sparkles': 'r-etincelles', 'lc-zap': 'r-etincelles', 'lc-star': 'r-etoile',
    'lc-chart': 'r-progres', 'lc-trending': 'r-progres', 'lc-lock': 'r-cadenas', 'lc-shield': 'r-bouclier',
    'lc-award': 'r-trophee', 'lc-trophy': 'r-trophee', 'lc-ticket': 'r-trophee', 'lc-target': 'r-cible',
    'lc-pencil': 'r-crayon', 'lc-clipboard': 'r-presse-papier', 'lc-doc': 'r-copies', 'lc-bookopen': 'r-livre-ouvert',
    'lc-book': 'r-livre', 'lc-smartphone': 'r-smartphone', 'lc-phone': 'r-smartphone', 'lc-monitor': 'r-smartphone',
    'lc-message': 'r-bulle', 'lc-mail': 'r-enveloppe', 'lc-megaphone': 'r-megaphone', 'lc-compass': 'r-boussole',
    'lc-map': 'r-globe', 'lc-globe': 'r-globe', 'lc-building': 'r-ecole', 'lc-university': 'r-ecole', 'lc-home': 'r-maison',
    'lc-brain': 'r-ampoule', 'lc-lightbulb': 'r-ampoule', 'lc-camera': 'r-palette', 'lc-play': 'r-lecture',
    'lc-tool': 'r-outils', 'lc-settings': 'r-outils', 'lc-sliders': 'r-outils', 'lc-refresh': 'r-sablier',
    'lc-clock': 'r-horloge', 'lc-calendar': 'r-calendrier', 'lc-calculator': 'r-calculatrice', 'lc-flask': 'r-chimie',
    'lc-game': 'r-manette', 'lc-qr': 'r-qr', 'lc-checkcircle': 'r-coche', 'lc-user': 'r-profil', 'lc-search': 'r-loupe',
    'lc-bulb': 'r-ampoule', 'lc-edit': 'r-crayon', 'lc-flame': 'r-flamme', 'lc-eye': 'r-loupe', 'lc-check': 'r-coche', 'lc-baby': 'r-profil', 'lc-list': 'r-presse-papier', 'lc-sun': 'r-etoile', 'lc-snowflake': 'r-etincelles', 'lc-flag': 'r-pin', 'lc-droplet': 'r-globe', 'lc-moon': 'r-horloge', 'lc-cloud': 'r-globe', 'lc-swords': 'r-bouclier', 'lc-mappin': 'r-pin', 'lc-package': 'r-cadeau', 'lc-activity': 'r-progres', 'lc-news': 'r-megaphone', 'lc-rocket': 'r-etincelles', 'lc-forum': 'r-bulle', 'lc-backpack': 'r-livres', 'lc-help': 'r-question',
    'lc-sprout': 'r-etincelles', 'lc-laptop': 'r-smartphone', 'i-sparkle': 'r-etincelles',
    /* sprite « i- » du site (mêmes correspondances que la vitrine et Apprendre) */
    'i-megaphone': 'r-megaphone', 'i-calendar': 'r-calendrier', 'i-clipboard-check': 'r-presse-papier', 'i-pen': 'r-crayon',
    'i-award': 'r-trophee', 'i-badge': 'r-trophee', 'i-message': 'r-bulle', 'i-clock': 'r-horloge', 'i-book-open': 'r-livre-ouvert',
    'i-book': 'r-livre', 'i-target': 'r-cible', 'i-globe': 'r-globe', 'i-map': 'r-globe', 'i-flask': 'r-chimie', 'i-feather': 'r-stylo',
    'i-calculator': 'r-calculatrice', 'i-compass': 'r-boussole', 'i-home': 'r-maison', 'i-gauge': 'r-progres', 'i-lock': 'r-cadenas',
    'i-lightbulb': 'r-ampoule', 'i-star': 'r-etoile', 'i-school': 'r-ecole', 'i-graduation': 'r-diplome', 'i-users': 'r-groupe',
    'i-search': 'r-loupe', 'i-play': 'r-lecture', 'i-gamepad': 'r-manette', 'i-file-text': 'r-livre', 'i-puzzle': 'r-manette',
    'i-notebook': 'r-livres', 'i-teacher': 'r-tableau', 'i-bot': 'r-mascotte', 'i-chart': 'r-progres', 'i-tool': 'r-outils',
    'i-credit-card': 'r-portefeuille', 'i-coins': 'r-portefeuille', 'i-shield': 'r-bouclier', 'i-box': 'r-cadeau'
  };
  /* Ligatures Material Symbols : app.js (_emojiToMs) remplace parfois l'émoji d'un titre par
     l'une d'elles. Dans un bandeau d'écran public, elles prennent aussi l'illustration 3D. */
  var LIGATURES = {
    sports_esports: 'r-manette', extension: 'r-manette', edit_note: 'r-crayon', edit: 'r-crayon', photo_camera: 'r-palette',
    photo_library: 'r-palette', palette: 'r-palette', explore: 'r-boussole', school: 'r-ecole', menu_book: 'r-livre-ouvert',
    book: 'r-livre', emoji_events: 'r-trophee', military_tech: 'r-trophee', workspace_premium: 'r-trophee', handshake: 'r-groupe',
    groups: 'r-groupe', newspaper: 'r-megaphone', campaign: 'r-megaphone', science: 'r-chimie', biotech: 'r-chimie',
    call: 'r-smartphone', phone_iphone: 'r-smartphone', mail: 'r-enveloppe', lightbulb: 'r-ampoule', psychology: 'r-ampoule',
    gps_fixed: 'r-cible', event: 'r-calendrier', schedule: 'r-horloge', redeem: 'r-cadeau', auto_awesome: 'r-etincelles',
    rocket_launch: 'r-etincelles', laptop: 'r-smartphone', public: 'r-globe', language: 'r-globe', map: 'r-globe',
    home: 'r-maison', search: 'r-loupe', star: 'r-etoile', lock: 'r-cadenas', account_balance_wallet: 'r-portefeuille',
    local_fire_department: 'r-flamme', calculate: 'r-calculatrice', quiz: 'r-question', help: 'r-question'
  };
  function image3d(f, px) {
    var img = document.createElement('img');
    img.className = 'i3d';
    img.src = D3 + f + '.webp';
    img.setAttribute('srcset', D3 + 'p/' + f + '.webp 64w, ' + D3 + f + '.webp 128w');
    img.setAttribute('sizes', px + 'px');
    img.width = img.height = 64;
    img.alt = ''; img.setAttribute('aria-hidden', 'true');
    img.decoding = 'async'; img.draggable = false;
    return img;
  }
  function ligaturesBandeaux(base) {
    var ms = base.querySelectorAll('.vh-app :is(.pgt, .vsec-title) :is(.material-symbols-rounded, .material-symbols-outlined, .material-icons)');
    for (var i = 0; i < ms.length; i++) {
      var g = ms[i], f = LIGATURES[(g.textContent || '').trim()];
      if (!f) continue;
      var pastille = document.createElement('span');
      pastille.className = 'vsec-ico i3d-ok';
      pastille.setAttribute('aria-hidden', 'true');
      pastille.appendChild(image3d(f, 52));
      /* le glyphe est parfois enveloppé dans un span vide : on remplace l'enveloppe */
      var cible = (g.parentNode && g.parentNode.children.length === 1 && !g.parentNode.classList.contains('vm-flux')
        && !(g.parentNode.matches && g.parentNode.matches('.pgt, .vsec-title'))) ? g.parentNode : g;
      cible.parentNode.replaceChild(pastille, cible);
    }
  }

  /* Les pastilles décoratives de l'application, et elles seules. Une pastille qui ne
     contient QUE l'icône perd son cercle (.i3d-ok) ; un en-tête qui porte aussi du texte
     (carte de catégorie) garde son habillage, seule l'icône change. */
  var PASTILLES = '.acc-pill .ic, .vgain-ic, .vfo-ami-ic, .ct-ico, .vinfo-ic, .lws-chip, .acc-ess-ic, .vmed, .med, '
    + '.vm-med, .vori-ico, .bq-pic, .vsec-ico, .lx-catcard-head, '
    /* pictogramme posé nu (sans pastille) en tête d'un titre de bandeau d'écran public */
    + '.vh-app :is(.pgt, .vsec-title, .vm-flux) > svg.vico:first-child';
  /* Les pastilles sont choisies une à une ci-dessus : une carte cliquable garde donc son illustration ;
     restent exclus la barre de navigation, les panneaux d'abonnement et les puces. */
  var HORS = 'nav, header.vrt-barre, .vpa, .vm-puce, .no3d';

  function poser(racine) {
    var base = (racine && racine.querySelectorAll) ? racine : document;
    var cibles = base.querySelectorAll(PASTILLES);
    for (var i = 0; i < cibles.length; i++) {
      var p = cibles[i];
      if (p.classList.contains('i3d-ok') || p.classList.contains('i3d-fait') || (p.closest && p.closest(HORS))) continue;
      var u = p.querySelector('svg > use');
      if (!u) continue;
      var id = (u.getAttribute('href') || u.getAttribute('xlink:href') || '').split('#')[1];
      var f = CARTE[id];
      if (!f) continue;
      var svg = u.parentNode, seule = !(p.textContent || '').trim();
      if (p === svg) {           /* svg nu : on lui donne une pastille, que la feuille dimensionne */
        var enveloppe = document.createElement('span');
        enveloppe.className = 'vsec-ico';
        enveloppe.setAttribute('aria-hidden', 'true');
        svg.parentNode.replaceChild(enveloppe, svg);
        enveloppe.appendChild(svg);
        p = enveloppe; seule = true;
      }
      var t = seule ? 64 : Math.max(26, parseInt(svg.getAttribute('width'), 10) || 26);
      var img = document.createElement('img');
      img.className = seule ? 'i3d' : 'i3d i3d-txt';
      img.src = D3 + f + '.webp';
      img.setAttribute('srcset', D3 + 'p/' + f + '.webp 64w, ' + D3 + f + '.webp 128w');
      img.setAttribute('sizes', seule ? '48px' : t + 'px');
      img.width = seule ? 64 : t; img.height = img.width;
      img.alt = ''; img.setAttribute('aria-hidden', 'true');
      img.decoding = 'async'; img.draggable = false;
      svg.parentNode.replaceChild(img, svg);
      p.classList.add(seule ? 'i3d-ok' : 'i3d-fait');
    }
  }

  /* Les bandeaux d'ouverture (.vh-hero.vh-app) étaient bleus : les correcteurs de
     contraste (theme-lws.js, veritas-medaillons.js) y ont pu écrire du blanc EN LIGNE.
     Sur le fond clair d'Apprendre, ce blanc deviendrait invisible : on le retire. */
  function eclaircirBandeaux(base) {
    var tetes = base.querySelectorAll('.vh-hero.vh-app');
    for (var i = 0; i < tetes.length; i++) {
      var els = tetes[i].querySelectorAll('*');
      for (var k = -1; k < els.length; k++) {
        var e = k < 0 ? tetes[i] : els[k], st = e.style;
        if (!st) continue;
        ['color', 'fill', '-webkit-text-fill-color'].forEach(function (p) {
          var v = (st.getPropertyValue(p) || '').replace(/\s/g, '').toLowerCase();
          if (v === '#fff' || v === '#ffffff' || v === 'white' || v === 'rgb(255,255,255)') st.removeProperty(p);
        });
        /* Médaillon devenu illustration : veritas-medaillons.js y écrit en ligne un anneau
           et un fond blancs (!important) que la feuille ne peut pas battre. */
        if (e.classList && e.classList.contains('i3d-ok')) {
          ['background', 'background-color', 'border', 'box-shadow'].forEach(function (p) { st.removeProperty(p); });
        }
      }
    }
  }

  /* 08/12/2026 — « même icônes, varie » (Jacques). Dans une même grille, deux cartes
     ne doivent pas porter la même illustration : là où une image se répète, on la
     choisit d'après le SUJET de la carte (son texte). Une carte seule, ou dont le
     texte ne dit rien de reconnaissable, garde la sienne. L'ordre compte : la
     première règle qui s'applique l'emporte. */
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
  function nomImage(img) { var m = (img.getAttribute('src') || '').match(/\/(r-[a-z-]+|ph-[a-z-]+)\.webp/); return m ? m[1] : ''; }
  var MARQUES = PASTILLES + ', .i3d-ok, .i3d-fait';
  /* Plusieurs cartes d'une même matière dans une grille (15 jeux de littérature) :
     on fait tourner des illustrations voisines plutôt que de répéter la même. */
  var FAMILLES = {
    'r-francais': ['r-francais', 'r-livre-ouvert', 'r-livre', 'r-livres'], 'r-maths': ['r-maths', 'r-calculatrice'],
    'r-stylo': ['r-stylo', 'r-crayon'], 'r-question': ['r-question', 'r-loupe'], 'r-globe': ['r-globe', 'r-pin'],
    'r-manette': ['r-manette', 'r-cible'], 'r-chimie': ['r-chimie', 'r-physique'], 'r-palette': ['r-palette', 'r-tambour'],
    'r-outils': ['r-outils', 'r-sablier'], 'r-svt': ['r-svt', 'r-loupe'], 'r-parchemin': ['r-parchemin', 'r-stylo'],
    'r-histoire': ['r-histoire', 'r-parchemin'], 'r-ampoule': ['r-ampoule', 'r-etincelles'], 'r-horloge': ['r-horloge', 'r-flamme'],
    'r-anglais': ['r-anglais', 'r-bulle']
  };
  function grilleDe(img) {
    /* la grille : premier ancêtre qui contient un AUTRE emplacement d'icône */
    var a = img.parentNode;
    while (a && a !== document.body && a.querySelectorAll(MARQUES).length < 2) a = a.parentNode;
    return (a && a !== document.body) ? a : null;
  }
  function varier(base) {
    var imgs = base.querySelectorAll('.i3d-ok > img.i3d, img.i3d-txt');
    var grilles = [], membres = [];
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.closest && img.closest('.vh-app')) continue;
      var a = grilleDe(img);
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
        groupe.forEach(function (im) {
          if (im.getAttribute('data-varie')) return;
          im.setAttribute('data-varie', '=');
          if (groupe.length < 2) return;
          var c = im; while (c.parentNode && c.parentNode !== a2) c = c.parentNode;
          var txt = (c.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 160);
          for (var r = 0; r < SUJETS.length; r++) {
            if (SUJETS[r][0].test(txt)) {
              var f = SUJETS[r][1], fam = FAMILLES[f];
              if (fam) {
                /* une illustration de la famille que la grille n'emploie pas encore, sinon la rotation */
                tours[f] = (tours[f] || 0) + 1;
                var libre = fam.filter(function (x) { return !pris[x]; })[0];
                f = libre || fam[(tours[f] - 1) % fam.length];
              } else if (f !== nm && pris[f]) {
                f = nm;          /* déjà prise par une autre carte : mieux vaut garder la sienne */
              }
              if (f !== nm) {
                pris[nm] = Math.max(0, (pris[nm] || 1) - 1); pris[f] = (pris[f] || 0) + 1;
                im.setAttribute('data-orig', nm);
                im.src = D3 + f + '.webp';
                im.setAttribute('srcset', D3 + 'p/' + f + '.webp 64w, ' + D3 + f + '.webp 128w');
                im.setAttribute('data-varie', f);
              }
              break;
            }
          }
        });
      });
    }
  }


  var attente = false;
  function planifier() {
    if (attente) return;
    attente = true;
    (window.requestAnimationFrame || setTimeout)(function () { attente = false; ligaturesBandeaux(document); poser(document); varier(document); eclaircirBandeaux(document); });
  }
  function demarrer() {
    ligaturesBandeaux(document); poser(document); varier(document); eclaircirBandeaux(document);
    try { new MutationObserver(planifier).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
  window.vrtIcones3d = poser;
})();
