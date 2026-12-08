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
    'lc-brain': 'r-ampoule', 'lc-lightbulb': 'r-ampoule', 'lc-camera': 'r-lecture', 'lc-play': 'r-lecture',
    'lc-tool': 'r-outils', 'lc-settings': 'r-outils', 'lc-sliders': 'r-outils', 'lc-refresh': 'r-sablier',
    'lc-clock': 'r-horloge', 'lc-calendar': 'r-calendrier', 'lc-calculator': 'r-calculatrice', 'lc-flask': 'r-chimie',
    'lc-game': 'r-manette', 'lc-qr': 'r-qr', 'lc-checkcircle': 'r-coche', 'lc-user': 'r-profil', 'lc-search': 'r-loupe',
    'lc-bulb': 'r-ampoule', 'lc-edit': 'r-crayon', 'lc-flame': 'r-flamme', 'lc-eye': 'r-loupe', 'lc-check': 'r-coche',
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
  /* Les pastilles décoratives de l'application, et elles seules. Une pastille qui ne
     contient QUE l'icône perd son cercle (.i3d-ok) ; un en-tête qui porte aussi du texte
     (carte de catégorie) garde son habillage, seule l'icône change. */
  var PASTILLES = '.acc-pill .ic, .vgain-ic, .vfo-ami-ic, .ct-ico, .vinfo-ic, .lws-chip, .acc-ess-ic, .vmed, .med, '
    + '.vm-med, .vori-ico, .bq-pic, .vsec-ico, .lx-catcard-head';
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

  var attente = false;
  function planifier() {
    if (attente) return;
    attente = true;
    (window.requestAnimationFrame || setTimeout)(function () { attente = false; poser(document); });
  }
  function demarrer() {
    poser(document);
    try { new MutationObserver(planifier).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
  window.vrtIcones3d = poser;
})();
