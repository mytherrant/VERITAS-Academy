/* ============================================================================
 *  VÉRITAS — Vitrine publique  ·  assets/vitrine.js
 *  © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.
 *
 *  Moteur de la page d'accueil publique. La page est PRÉ-RENDUE : les sept
 *  écrans existent en HTML dans le document, ce script ne fait que montrer,
 *  masquer et recalculer. Sans lui, la page reste lisible et indexable — ce
 *  qui n'était pas le cas de la maquette d'origine, qui exigeait React,
 *  ReactDOM et Babel (~3 Mo) depuis un CDN avant d'afficher le moindre mot.
 *
 *  Les données des régions dynamiques sont injectées dans window.VRT_DATA,
 *  extraites de la maquette à la construction (aucune ressaisie à la main).
 * ==========================================================================*/
/* ── LE PARRAINAGE MOURAIT SUR LE PAILLASSON ──────────────────────────────
   L'application remet à ses ambassadeurs un lien de la forme
   « https://veritas-school.com/?ref=VRTXXXX » — trois endroits d'app.js le
   fabriquent ainsi (fiche imprimable, partage, kit ambassadeur), et c'est
   cette adresse-là qui part sur les QR imprimés.

   Depuis qu'« / » sert la vitrine, cette adresse n'atteint plus app.js :
   `_captureReferralCode()` y est défini, la vitrine ne le charge pas. Le code
   arrivait donc, s'affichait dans la barre d'adresse — et personne ne le
   ramassait. Le filleul cliquait ensuite « Créer un compte », partait sur
   « app.html#inscription » SANS la requête, et `_processReferralOnSignup()`
   ne trouvait rien : aucune ligne de parrainage, aucune commission, aucun
   bonus, ni pour le parrain ni pour le filleul. Mesuré de bout en bout, avec
   contre-épreuve : le même code via /app.html?ref= était bien capté.

   On ramasse donc le code ici, dans la MÊME clé de session que celle qu'app.js
   relit (`_vrtRef`) et avec le MÊME motif de validation — même origine, même
   onglet, la clé survit à la navigation vers /app.html.

   Ceinture ET bretelles : on recolle aussi le code sur les liens qui mènent à
   l'application. La clé de session ne suit pas un lien ouvert dans un nouvel
   onglet, et elle n'existe pas du tout en navigation privée stricte.
   ────────────────────────────────────────────────────────────────────────── */
(function () {
  'use strict';
  var MOTIF = /^VRT[A-Z0-9]+$/i;          // miroir exact d'app.js
  var code = '';
  try {
    code = new URL(location.href).searchParams.get('ref') || '';
  } catch (e) { code = ''; }
  if (!code || !MOTIF.test(code)) return;
  code = code.toUpperCase();

  try { sessionStorage.setItem('_vrtRef', code); } catch (e) { /* stockage refusé : les liens prennent le relais */ }

  /* Les liens de la vitrine vers l'application sont posés par le HTML
     pré-rendu ET par le moteur d'écrans. On agit donc au clic, au moment où
     l'adresse est certaine, plutôt qu'une fois au chargement sur une liste
     qui n'est pas encore complète. */
  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('app.html') < 0) return;      // seule l'application sait quoi en faire
    if (/[?&]ref=/i.test(href)) return;            // déjà porté
    var d = href.indexOf('#');
    var base = d < 0 ? href : href.slice(0, d);
    var ancre = d < 0 ? '' : href.slice(d);
    a.setAttribute('href', base + (base.indexOf('?') < 0 ? '?' : '&') + 'ref=' + encodeURIComponent(code) + ancre);
  }, true);
})();

(function () {
  'use strict';

  var D = window.VRT_DATA || {};
  var G = window.VRT_TPL || {};

  /* ── INSTANT DE MOTIVATION : une citation DIFFÉRENTE à chaque visite (13/11/2026) ──
     Constaté : le visiteur voyait toujours Thomas Edison. La carte partait de
     l'index 0, ne paraissait qu'une fois par session (12 s), et la rotation
     (45 s) ne tournait qu'une fois la carte refermée. Six citations seulement,
     embarquées dans chaque page. Désormais : un répertoire élargi (celui des
     pages ajouté à celui ci-dessous, sans doublon), et un tirage au hasard qui
     évite la dernière citation montrée sur cet appareil. */
  (function () {
    var PLUS = [
      { t: 'L’éducation est l’arme la plus puissante pour changer le monde.', a: 'Nelson Mandela' },
      { t: 'Le savoir est la seule richesse qu’on peut donner sans s’appauvrir.', a: 'Proverbe africain' },
      { t: 'Celui qui ouvre une porte d’école ferme une prison.', a: 'Victor Hugo' },
      { t: 'L’excellence n’est pas un acte, c’est une habitude.', a: 'Aristote' },
      { t: 'Apprendre sans réfléchir est vain, réfléchir sans apprendre est dangereux.', a: 'Confucius' },
      { t: 'L’avenir appartient à ceux qui croient en la beauté de leurs rêves.', a: 'Eleanor Roosevelt' },
      { t: 'Seul on va plus vite, ensemble on va plus loin.', a: 'Proverbe africain' },
      { t: 'La patience est un arbre dont la racine est amère et les fruits très doux.', a: 'Proverbe africain' },
      { t: 'Le courage n’est pas l’absence de peur, mais la capacité de la vaincre.', a: 'Nelson Mandela' },
      { t: 'Tu ne peux pas changer le vent, mais tu peux ajuster tes voiles.', a: 'Proverbe marin' },
      { t: 'La discipline est le pont entre les objectifs et les résultats.', a: 'Jim Rohn' },
      { t: 'Une erreur n’est pas un échec : c’est une information.', a: 'Développement personnel' },
      { t: 'Chaque expert a d’abord été un débutant.', a: 'Développement personnel' },
      { t: 'La rivière creuse la roche non par sa force, mais par sa constance.', a: 'Proverbe' },
      { t: 'Fais de ton mieux jusqu’à ce que tu saches faire mieux. Ensuite, fais mieux.', a: 'Maya Angelou' },
      { t: 'Il n’y a pas de honte à ne pas savoir ; la honte est de ne pas vouloir apprendre.', a: 'Proverbe africain' },
      { t: 'Celui qui déplace la montagne commence par déplacer les petits cailloux.', a: 'Confucius' },
      { t: 'Instruis-toi comme si tu devais vivre toujours.', a: 'Proverbe' },
      { t: 'Le courage, c’est d’aller à l’école même les jours sans envie.', a: 'Centre VÉRITAS' },
      { t: 'Le savoir est une arme : aiguise-la un peu chaque jour.', a: 'Centre VÉRITAS' }
    ];
    var cle = function (c) { return String((c && c.t) || '').toLowerCase().replace(/[^a-zà-ÿ0-9]/g, ''); };
    var vus = {}, liste = [];
    (D.citations || []).concat(PLUS).forEach(function (c) {
      var k = cle(c); if (!k || vus[k]) return; vus[k] = 1; liste.push(c);
    });
    D.citations = liste;
  })();
  function citationAuHasard() {
    var n = (D.citations || []).length, der = -1;
    if (n < 2) return 0;
    try { der = parseInt(localStorage.getItem('vrt_cit_der'), 10); } catch (e) {}
    var i = Math.floor(Math.random() * (n - 1));
    if (!isNaN(der) && der >= 0 && der < n && i >= der) i++;   // jamais la dernière vue
    else if (isNaN(der) || der < 0 || der >= n) i = Math.floor(Math.random() * n);
    return i;
  }
  function retenirCitation(i) { try { localStorage.setItem('vrt_cit_der', String(i)); } catch (e) {} }

  var S = {
    page: 'accueil', tab: 1, filtre: 0, moyen: 0, livr: 1, qte: 1,
    langue: 'fr', theme: 'clair', plus: false, burger: false,
    ia: false, trad: false, cit: citationAuHasard(), citOn: true, copie: false,
    /* ⚠️ CE QUE LE VISITEUR ACHÈTE. Rien par défaut, et c'est volontaire.
       Le tunnel facturait 5 000 F l'unité EN DUR — `montantTotal()` ignorait
       purement et simplement le produit cliqué, le récapitulatif affichait
       « Spécial BAC — Français Tˡᵉ » quoi qu'il arrive, et la ligne envoyée au
       prestataire s'appelait « Cahier VÉRITAS ». Un cahier à 1 500 F était
       donc encaissé 5 000 F, sous un nom que le centre n'aurait pas su
       rattacher à une commande.
       `article` porte désormais le produit réellement choisi ({ titre, prix,
       … }) et TOUT le tunnel en découle. Tant qu'il vaut `null`, le montant
       vaut zéro et `payer()` s'arrête : mieux vaut un bouton qui refuse
       qu'un encaissement au hasard. */
    article: null,
    // Ce que le payeur a tapé. Survit aux re-rendus du tunnel (voir champsDuMoment).
    saisie: { vpNom: '', vpTel: '', vpTel2: '', vpMail: '', vpAdr: '', vpCodeAmi: '' },
    /* CODE AMI. `remise` et `code` viennent du SERVEUR — jamais d'un calcul
       fait ici. `base` retient le sous-total sur lequel la remise a été
       accordée : changer d'article ou de quantité la rend caduque, et elle
       tombe plutôt que d'annoncer un rabais que le serveur ne connaît plus.
       La remise porte sur les ARTICLES, jamais sur la livraison : le transport
       est une avance de frais du centre, pas une marge à partager. */
    codeAmi: { code: '', remise: 0, base: 0, ok: false, msg: '', parrain: '' }
  };

  /* ── Micro-moteur de gabarit ───────────────────────────────────────────
     Résout {{ chemin }} dans un fragment. Volontairement minimal : les
     gabarits sont générés par nous, pas saisis par un utilisateur. */
  function litter(tpl, item, alias) {
    // <sc-if value="{{ alias.prop }}"> … </sc-if> — présent dans les fragments
    // du tunnel de paiement (puce « choisi » du moyen et de la livraison).
    // Sans ce passage, la coche resterait figée sur le premier choix.
    var garde = 0;
    while (/<sc-if\b/.test(tpl) && garde++ < 50) {
      tpl = tpl.replace(/<sc-if[^>]*value="\{\{([^}]*)\}\}"[^>]*>([\s\S]*?)<\/sc-if>/,
        function (m, e, corps) {
          var parts = e.trim().split('.');
          var v = item;
          if (parts[0] !== alias) return '';
          for (var i = 1; i < parts.length; i++) { if (v == null) { v = null; break; } v = v[parts[i]]; }
          return v ? corps : '';
        });
    }
    return tpl.replace(/\{\{([^}]*)\}\}/g, function (m, e) {
      var parts = e.trim().split('.');
      if (parts[0] !== alias) return '';
      var v = item;
      for (var i = 1; i < parts.length; i++) { if (v == null) return ''; v = v[parts[i]]; }
      if (v === undefined || v === null) return '';
      return String(prixJetons(v)).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    });
  }

  /* ── UN PRIX ÉCRIT DANS UNE DONNÉE ──────────────────────────────────────
     « Abonnements — Dès 1 000 FCFA / mois » (navigation), « Inclus dès
     1 000 F » (cartes) : ces prix vivent dans des DONNÉES, pas dans le
     balisage. On ne peut donc pas y poser un `data-vrt-prix` — le moteur de
     gabarit échappe les valeurs, et la balise sortirait en toutes lettres.
     Le jour où l'administration passe la formule Starter à 1 200 F, ces
     mentions continuaient d'annoncer 1 000.
     La donnée porte donc un JETON — `{PRIX:abo_starter_m|1 000}` — remplacé
     ici par le tarif réel, et par la valeur de repli quand il n'est pas encore
     connu (premier affichage, serveur muet, lecture sans JavaScript : le
     pré-rendu du build y substitue déjà le repli). */
  function prixDe(id) {
    var pl = PRIX_MENTIONS && PRIX_MENTIONS[id];
    return (pl && pl.prix > 0 && pl.actif !== false) ? fmtPrix(pl.prix) : null;
  }
  function prixJetons(v) {
    if (typeof v !== 'string' || v.indexOf('{PRIX:') < 0) return v;
    return v.replace(/\{PRIX:([a-z0-9_]+)\|([^}]*)\}/gi, function (m, id, repli) {
      return prixDe(id) || repli;
    });
  }

  /* Remplace en place les éléments d'une région par la liste fournie. */
  function rendre(region, liste) {
    var g = G[region];
    if (!g || !liste) return;
    var anciens = document.querySelectorAll('[data-vrt-item="' + region + '"]');
    if (!anciens.length) return;
    var parent = anciens[0].parentNode;
    var apres = anciens[anciens.length - 1].nextSibling;
    for (var i = 0; i < anciens.length; i++) parent.removeChild(anciens[i]);
    var tampon = document.createElement('div');
    var html = '';
    for (var j = 0; j < liste.length; j++) html += litter(g.tpl, liste[j], g.alias);
    tampon.innerHTML = html;
    /* Les tarifs réels AVANT l'insertion : posés après, le visiteur verrait
       le prix de la maquette le temps d'une image. */
    appliquerMentionsPrix(tampon);
    while (tampon.firstChild) parent.insertBefore(tampon.firstChild, apres);
  }

  function poser(nom, valeur) {
    var el = document.querySelector('[data-vrt-val="' + nom + '"]');
    if (el) el.textContent = prixJetons(valeur);
  }

  /* ── Formatage FCFA, identique à la maquette ───────────────────────────── */
  function f(n) { return n.toLocaleString('fr-FR').replace(/ | /g, ' ') + ' F'; }

  /* ── Navigation entre les sept écrans ──────────────────────────────────── */
  function aller(page) {
    /* 03/12/2026 « #tarifs n'ouvre pas les abonnements » (Jacques) : depuis
       que les formules au mois ont été retirées (#483), l'écran « tarifs » de
       la vitrine n'a plus d'offre à montrer. Les packs (séquence, trimestre,
       examen) se vendent dans l'application : toute arrivée sur #tarifs —
       liens des pages, adresse collée, bouton du menu — y est conduite
       (pgTarifs de l'application affiche la grille des packs). */
    if (page === 'tarifs' && !/app\.html|VERITAS_v/i.test(location.pathname)) {
      location.replace('/app.html#tarifs');
      return;
    }
    /* Ce script tourne aussi sur des pages qui reprennent la barre de la
       vitrine (plan.html, constellation.html…) mais n'ont aucun écran
       [data-vp] : rien à y basculer, c'est une redirection vers l'accueil
       qu'il faut, pas un défilement interne. */
    if (!document.querySelector('[data-vp]')) {
      location.href = page === 'accueil' ? '/' : '/#' + page;
      return;
    }
    S.page = page; S.plus = false; S.burger = false;
    var secs = document.querySelectorAll('[data-vp]');
    for (var i = 0; i < secs.length; i++) {
      var actif = secs[i].getAttribute('data-vp') === page;
      if (actif) secs[i].removeAttribute('hidden'); else secs[i].setAttribute('hidden', '');
    }
    fermerMenus();
    /* ⚠️ DÉFILEMENT INSTANTANÉ, et surtout pas animé.
       Changer d'écran est une NAVIGATION : on doit arriver en haut, tout de
       suite. Avec un défilement animé, la séquence est la suivante — on est à
       5 000 px sur la boutique, on clique « Commander », l'écran du tunnel
       (plus court) s'affiche, le navigateur RABAT d'abord la position sur le
       nouveau maximum, c'est-à-dire tout en bas, puis commence à remonter.
       Pendant ces quelques centaines de millisecondes, le visiteur voit le
       pied de page — c'est exactement ce que montrait la capture de Jacques :
       un grand vide et les mentions légales, en réponse à « Commander ».
       `scroll-behavior:smooth` posé sur <html> imposait la même animation à
       cet appel : on tranche explicitement ici. */
    try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); }
    catch (e) { window.scrollTo(0, 0); }
    if (history.replaceState) history.replaceState(null, '', page === 'accueil' ? location.pathname : '#' + page);
    reveler();
    if (window.veritasTrack) window.veritasTrack('vitrine_page', { page: page });
  }

  /* Le bouton doit ANNONCER l'état qu'il vient de produire. `aria-expanded`
     est écrit une fois par le build (donc « false ») et n'était jamais
     retouché : un lecteur d'écran annonçait « réduit » y compris menu
     déployé sous les doigts. On synchronise ici, au seul endroit où les
     deux panneaux changent d'état, plutôt que dans chaque action. */
  function annoncer(sel, panneau, ouvert) {
    var btn = document.querySelector('[onclick*="' + sel + '"]');
    if (!btn) return;
    btn.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    if (!btn.getAttribute('aria-controls')) btn.setAttribute('aria-controls', panneau);
  }

  function fermerMenus() {
    var d = document.getElementById('vrtPlus');
    if (d) d.hidden = !S.plus;
    var b = document.getElementById('vrtBurger');
    if (b) b.hidden = !S.burger;
    annoncer('basculerPlus', 'vrtPlus', S.plus);
    annoncer('basculerBurger', 'vrtBurger', S.burger);
  }

  /* ── Tunnel de paiement ──────────────────────────────────────────────────
     Ce que le payeur saisit vit ICI, pas dans le DOM. `rendre()` remplace les
     nœuds à chaque changement de moyen ou de livraison : une valeur laissée
     dans l'<input> serait effacée sous les doigts du payeur au moment même
     où il choisit sa livraison. On relit donc depuis S.saisie à chaque
     rendu, et un écouteur DÉLÉGUÉ (posé une seule fois sur le document)
     enregistre les frappes — un écouteur par champ ne survivrait pas au
     remplacement des nœuds. */
  /* Le champ « Code ami » est ajouté ICI plutôt que dans VRT_DATA : il est le
     même pour les quatre moyens de paiement, et le recopier quatre fois dans un
     bloc de données de 470 Ko, c'est quatre endroits pour l'oublier. */
  var CHAMP_CODE_AMI = { champ: 'vpCodeAmi', label: 'Code ami (facultatif)',
    exemple: 'VRT…', ico: '#lc-gift', colonne: 'span 2', auto: 'off', type: 'text' };

  function champsDuMoment() {
    var liste = (D.champsPaiement[S.moyen] || []).slice();
    // L'adresse n'a de sens que si l'on livre. On ne demande pas où livrer
    // à quelqu'un qui vient retirer au centre.
    if (S.livr > 0 && D.champLivraison) liste = liste.concat(D.champLivraison);
    liste = liste.concat([CHAMP_CODE_AMI]);
    return liste.map(function (c) {
      var o = {}; for (var k in c) if (Object.prototype.hasOwnProperty.call(c, k)) o[k] = c[k];
      o.valeur = S.saisie[c.champ] || '';
      return o;
    });
  }

  function majPaiement() {
    rendre('moyensPaiement', D.moyensPaiement[S.moyen]);
    rendre('champsPaiement', champsDuMoment());
    rendre('optionsLivraison', D.optionsLivraison[S.livr]);
    var sc = D.scal['moyen' + S.moyen] || {};
    poser('titreFormulaire', sc.titreFormulaire || '');
    poser('noteSecurite', sc.noteSecurite || '');
    poser('libellePayer', sc.libellePayer || '');
    majArticle();
    majTotaux();
  }

  function majTotaux() {
    var q = S.qte, frais = fraisLivraison(), pu = prixUnitaire();
    /* La « Remise catalogue » de − 1 500 F a disparu avec le reste du décor.
       Elle se déduisait d'un sous-total de 6 500 F qui n'a jamais été le prix
       de quoi que ce soit : afficher une remise sur un prix jamais pratiqué,
       c'est annoncer une réduction qui n'existe pas. Le jour où le centre en
       accordera une vraie, elle viendra du catalogue, avec son ancien prix. */
    var lignes = [
      { libelle: 'Sous-total (' + q + ' article' + (q > 1 ? 's' : '') + ')', montant: f(pu * q), graisse: '400', couleur: '#4D5163' },
      { libelle: 'Frais de livraison', montant: frais === 0 ? 'Offerts' : f(frais), graisse: '400', couleur: '#4D5163' }
    ];
    /* La remise ne s'affiche que quand elle existe VRAIMENT, et elle vient du
       serveur — c'est exactement la règle posée plus haut à propos de l'ancienne
       « Remise catalogue » de décor : une réduction annoncée doit être une
       réduction accordée. */
    var ra = remiseAmi();
    if (ra > 0) {
      lignes.push({ libelle: 'Code ami ' + S.codeAmi.code, montant: '− ' + f(ra),
                    graisse: '600', couleur: '#007E11' });
    } else if (S.codeAmi.ok) {
      /* La remise avait été accordée pour un autre sous-total — l'acheteur a
         changé d'article ou de quantité depuis. On le DIT : une remise qui
         disparaît en silence de la colonne des totaux passe pour une erreur. */
      direCodeAmi('Le panier a changé — le code se revérifie.', false);
      S.codeAmi = { code: '', remise: 0, base: 0, ok: false, msg: '', parrain: '' };
      if (String(S.saisie.vpCodeAmi || '').trim()) setTimeout(verifierCodeAmi, 0);
    }
    rendre('lignesTotal', lignes);
    poser('quantite', String(q));
    poser('totalPayer', f(montantTotal()));
  }

  /* Le récapitulatif du tunnel : ce que le visiteur relit avant de payer.
     Il DOIT nommer le produit qu'il a cliqué — c'est la dernière occasion de
     s'apercevoir qu'on s'est trompé d'article. */
  function majArticle() {
    var a = S.article;
    poser('articleTitre', (a && a.titre) || 'Votre commande');
    poser('articleDetail', (a && a.detail) || '');
    poser('articleNote', (a && a.note) || '');
    var img = document.querySelector('[data-vrt-img="article"]');
    if (img) {
      if (a && a.couv) { img.setAttribute('src', a.couv); img.removeAttribute('hidden'); img.style.display = 'block'; }
      /* Pas de couverture connue : on n'en montre AUCUNE plutôt que celle
         d'un autre livre. La vignette du cahier de 6ᵉ posée sous n'importe
         quel titre est précisément le défaut qu'on corrige ici. */
      else { img.setAttribute('hidden', ''); img.style.display = 'none'; }
    }
  }

  /* ── Passage du jour : français / anglais ──────────────────────────────── */
  function majLangue() {
    /* Garde-fou : la bascule est masquée dès qu'un passage du serveur est en
       place, mais un appel direct à VRT.act('mettreEn') réécraserait le texte
       affiché par la traduction du Tube Digestif. */
    if (PDJ) return;
    /* Les pages du site n'embarquent que `citations` et `themeSombre` dans
       VRT_DATA : `D.scal[…]` y levait une TypeError, avalée par VRT.act. Le
       traducteur ne s'ouvrait donc jamais hors de l'accueil (30/10/2026). */
    if (!D.scal) return;
    var sc = D.scal[S.langue] || {};
    poser('passage1', sc.passage1 || '');
    poser('passage2', sc.passage2 || '');
    poser('decryptage', sc.decryptage || '');
    rendre('partages', (D.partages || {})[S.langue]);
    /* `rendre` repose les href figés au build : sans ce rappel, changer de
       langue effacerait le lien qu'on vient d'attacher. */
    majPartages();
  }

  /* Page servie par Google Traduction : https://veritas--school-com.translate.goog/… */
  function pageTraduite() { return /\.translate\.goog$/.test(location.hostname); }
  function adresseOriginale() { return 'https://veritas-school.com' + location.pathname + location.hash; }

  /* ── Thème sombre ──────────────────────────────────────────────────────── */
  /* ── MODE SOMBRE PAR INVERSION (30/10/2026) ──────────────────────────────
     Mesuré au navigateur, page par page, après défilement complet : 25 textes
     illisibles sur /corriges/, 393 sur un corrigé de séquence, 175 sur
     /parcours/, 25 sur l'accueil — bleu nuit sur bleu nuit, blanc sur blanc.
     La feuille sombre de la maquette et adapterSurfaces DEVINAIENT les
     surfaces (styles en ligne, couleur calculée) et éclaircissaient le texte
     partout : chaque page a ses propres fonds, la devinette ratait toujours
     quelque part, et les règles [data-vrt-theme="sombre"] des pages s'y
     ajoutaient en désordre.
     On ne devine plus : la page reste en CLAIR (data-vrt-theme="clair", donc
     aucune règle sombre des pages ne s'applique) et on l'inverse en entier.
     Une inversion conserve le rapport de contraste de chaque texte avec SON
     fond : ce qui était lisible en clair l'est en sombre, sur toutes les
     pages, sans une règle par page. Photos et vidéos sont ré-inversées pour
     garder leurs vraies couleurs.
     L'APPLICATION (coquille VERITAS_v1.2.html) a son propre thème sombre
     dessiné (data-theme="dark", ~200 règles dans app.css) : la bulle le pilote
     au lieu d'inverser. */
  var NUIT = 'html{filter:invert(.93) hue-rotate(180deg);background:#fff}'
    + 'img,video,picture,iframe,canvas,embed,object,'
    + '[style*="background-image:url"],[style*="background-image: url"],'
    + '[style*="background:url"],[style*="background: url"]'
    + '{filter:invert(1) hue-rotate(180deg)}'
    + 'picture img{filter:none}';
  function appliquerTheme(mode) {
    var sombre = mode === 'sombre';
    var racine = document.documentElement;
    if (typeof window.vrtToggleTheme === 'function' && racine.hasAttribute('data-theme')) {
      /* La clé est écrite dans le vocabulaire de l'application AVANT de la
         repeindre : écrite « sombre » d'abord, vrtToggleTheme lisait déjà du
         sombre et rebasculait en clair. */
      var voulu = sombre ? 'dark' : 'light';
      try { localStorage.setItem('vrt_theme', voulu); } catch (e) {}
      if (typeof window.vrtThemeSync === 'function') { try { window.vrtThemeSync(); } catch (e) {} }
      else if (racine.getAttribute('data-theme') !== voulu) { try { window.vrtToggleTheme(); } catch (e) {} }
      return;
    }
    try { localStorage.setItem('vrt_theme', mode); } catch (e) {}
    var el = document.getElementById('vrt-theme');
    if (!el) { el = document.createElement('style'); el.id = 'vrt-theme'; document.head.appendChild(el); }
    el.textContent = sombre ? NUIT : '';
    try { racine.setAttribute('data-vrt-theme', 'clair'); racine.setAttribute('data-vrt-nuit', sombre ? '1' : '0'); } catch (e) {}
    var m = document.querySelector('meta[name="theme-color"]');
    if (sombre) {
      if (!m) { m = document.createElement('meta'); m.name = 'theme-color'; document.head.appendChild(m); }
      if (!m.hasAttribute('data-vrt-clair')) m.setAttribute('data-vrt-clair', m.getAttribute('content') || '');
      m.setAttribute('content', '#0A1024');
    } else if (m && m.hasAttribute('data-vrt-clair')) {
      m.setAttribute('content', m.getAttribute('data-vrt-clair'));
    }
    adapterSurfaces(false);     // rend les fonds qu'une ancienne version aurait assombris
  }

  /* ── Le mode sombre effaçait un texte sur trois ───────────────────────────
     Mesuré sur l'accueil, avant correction : 51 textes sous le seuil de
     contraste en clair, 125 en sombre. « Élèves » s'affichait en blanc sur un
     panneau resté blanc — ratio 1,03, c'est-à-dire invisible. Le lecteur ne
     voit pas un défaut de couleur : il voit une carte vide.

     Pourquoi : la feuille sombre héritée de la maquette reconnaît les surfaces
     en cherchant une CHAÎNE dans l'attribut style — [style*="background:#fff"].
     Elle attrape donc « background:#fff » et rate « background:#FAFBFE »,
     « background: #FFF », ou tout fond posé autrement. Le texte, lui, est
     éclairci partout. D'où le blanc sur blanc.

     On ne devine plus : on LIT la couleur calculée de chaque surface, et on
     n'assombrit que celles qui sont réellement claires. Le fond d'origine est
     mis de côté pour être rendu tel quel au retour en clair — aucun aller-
     retour ne dégrade la page. Les dégradés sont laissés intacts : ils portent
     l'identité visuelle, et un dégradé n'a pas de « couleur » unique à juger. */
  function clarte(couleur) {
    var m = String(couleur || '').match(/\d+(\.\d+)?/g);
    if (!m || m.length < 3) return null;
    if (m.length > 3 && parseFloat(m[3]) < 0.5) return null;   // quasi transparent
    var v = [0, 1, 2].map(function (i) {
      var x = parseFloat(m[i]) / 255;
      return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
  }

  function adapterSurfaces(sombre) {
    var els = document.querySelectorAll('[style]');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      var enLigne = e.getAttribute('style') || '';
      if (enLigne.indexOf('gradient') >= 0) continue;          // dégradé : on ne touche pas

      if (sombre) {
        if (e.getAttribute('data-vrt-fond') !== null) continue; // déjà traité
        var fond = e.style.backgroundColor || '';
        var lf = clarte(fond);
        if (lf === null || lf < 0.6) continue;                  // pas une surface claire
        e.setAttribute('data-vrt-fond', fond);
        e.style.backgroundColor = '#132241';
        /* Le texte porté par cette surface doit suivre, sinon on remplace un
           blanc-sur-blanc par un navy-sur-navy. */
        var lt = clarte(e.style.color || getComputedStyle(e).color);
        if (lt !== null && lt < 0.5) {
          e.setAttribute('data-vrt-encre', e.style.color || '');
          e.style.color = '#EEF3FC';
        }
      } else if (e.getAttribute('data-vrt-fond') !== null) {
        e.style.backgroundColor = e.getAttribute('data-vrt-fond');
        e.removeAttribute('data-vrt-fond');
        if (e.getAttribute('data-vrt-encre') !== null) {
          e.style.color = e.getAttribute('data-vrt-encre');
          e.removeAttribute('data-vrt-encre');
        }
      }
    }
  }

  /* ── Animations (reprises de la maquette, sans le runtime) ─────────────── */
  var io = null;
  function reveler() {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) {
      var t = document.querySelectorAll('[data-reveal]');
      for (var i = 0; i < t.length; i++) { t[i].style.opacity = '1'; t[i].style.transform = 'none'; }
      return;
    }
    if (!io && 'IntersectionObserver' in window) {
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          var el = e.target, i = +(el.dataset.rdelay || 0);
          el.style.transition = 'opacity .5s ease ' + i + 'ms, transform .5s cubic-bezier(.16,1,.3,1) ' + i + 'ms';
          el.style.opacity = '1'; el.style.transform = 'none';
          io.unobserve(el);
        });
      }, { threshold: 0.12 });
    }
    if (!io) return;
    var els = document.querySelectorAll('[data-reveal]');
    for (var k = 0; k < els.length; k++) {
      var el = els[k];
      if (el.dataset.rdone) continue;
      if (el.closest('[data-vp][hidden]')) continue;
      el.dataset.rdone = '1';
      el.dataset.rdelay = String((k % 8) * 55);
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      io.observe(el);
    }
    compter();
  }

  function compter() {
    var els = document.querySelectorAll('[data-count]');
    for (var i = 0; i < els.length; i++) (function (el) {
      if (el.dataset.cdone) return;
      el.dataset.cdone = '1';
      var cible = parseInt(el.dataset.count, 10) || 0, debut = performance.now(), duree = 1100;
      if (matchMedia('(prefers-reduced-motion:reduce)').matches) { el.textContent = cible.toLocaleString('fr-FR'); return; }
      (function pas(t) {
        var p = Math.min(1, (t - debut) / duree);
        el.textContent = Math.round(cible * (1 - Math.pow(1 - p, 3))).toLocaleString('fr-FR');
        if (p < 1) requestAnimationFrame(pas);
      })(debut);
    })(els[i]);
  }

  function parallaxe() {
    var nav = document.getElementById('vrtNav');
    if (nav) nav.style.boxShadow = window.scrollY > 12 ? '0 4px 18px rgba(0,17,54,.10)' : 'none';
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var px = document.querySelectorAll('[data-parallax]');
    for (var i = 0; i < px.length; i++) {
      var el = px[i], r = el.getBoundingClientRect();
      var k = parseFloat(el.getAttribute('data-parallax')) || 0;
      el.style.transform = 'translate3d(0,' + ((window.innerHeight / 2 - (r.top + r.height / 2)) * k).toFixed(1) + 'px,0)';
    }
  }

  /* ── Barre compacte sous 1000 px ───────────────────────────────────────── */
  function mesurer() {
    var compact = window.innerWidth < 1000;
    document.documentElement.setAttribute('data-vrt-compact', compact ? '1' : '0');
    if (!compact && S.burger) { S.burger = false; fermerMenus(); }
  }

  /* ── Répartiteur d'actions ─────────────────────────────────────────────── */
  var A = {
    goAccueil: function () { aller('accueil'); },
    goElearning: function () { aller('elearning'); },
    goParents: function () { aller('parents'); },
    goEnseignants: function () { aller('enseignants'); },
    /* ── « Élèves » et « Partenaires » n'ont PAS de section de vitrine ──────
       Les quatre cartes annoncent « chacun son espace ». Trois seulement en
       avaient un : la vitrine ne compte que sept sections (accueil,
       elearning, parents, enseignants, boutique, tarifs, paiement).
       La carte « Élèves » était donc branchée sur `elearning` — un catalogue
       d'abonnements. Un élève qui clique sur « Élèves » parce qu'on lui
       promet « le programme de sa classe, les corrigés et un tuteur »
       atterrissait sur une page de vente. Signalé le 30/08/2026.
       Ces deux-là mènent au plan par profil, qui liste précisément ce qui les
       concerne : corrigés, œuvres au programme, niveaux, évaluations,
       livrets, cours et outils pour l'élève ; programmes, commissions et
       revente pour le partenaire. */
    /* ⚠️ DEUX JEUX DE CARTES, PAS UN. La vitrine porte les quatre vignettes
       « chacun son espace » (région `services`) ET, plus haut, trois grandes
       cartes illustrées Élèves / Parents / Enseignants. Corriger les
       premières le 30/08 n'a rien changé aux secondes : Jacques a signalé le
       31/08 que « Espace Élève » menait toujours au catalogue d'abonnements.
       Les quatre destinations vivent donc ici, et les six boutons y renvoient.

       Pourquoi le plan par profil plutôt que la section de la vitrine : la
       section `elearning` ne porte AUCUN lien sortant, `parents` en porte 2 et
       `enseignants` 3 — ce sont des pages de présentation. Les panneaux de
       plan.html en portent 22, 20 et 14, vers les ressources réellement
       publiées : corrigés, œuvres au programme, épreuves, cours, outils. Un
       élève à qui l'on promet « le programme de sa classe et les corrigés »
       doit atterrir sur les corrigés, pas sur une grille de tarifs. */
    goEleves: function () { location.href = '/plan.html#eleve'; },
    goParents: function () { location.href = '/plan.html#parent'; },
    goEnseignants: function () { location.href = '/plan.html#enseignant'; },
    goPartenaires: function () { location.href = '/plan.html#partenaire'; },
    /* « Lancer un quiz » (section Apprendre en jouant) : quiz, séries et badges sont dans /apprendre/. */
    goApprendre: function () { location.href = '/apprendre/'; },
    /* « Étude intégrale » (panneau bleu de l'œuvre du jour, 08/11/2026) : menait au catalogue
       d'abonnements. Il ouvre la fiche de l'œuvre du jour quand VÉRITAS en publie une, sinon la
       liste des œuvres au programme. Clés : fragments du titre, en minuscules et sans accents. */
    goEtudeOeuvre: function () {
      var ETUDES = {
        'balafon': '1ere-balafon', 'coeur des tenebres': '1ere-coeur-tenebres', 'lion et la perle': '1ere-lion-perle',
        'koum-wam': '5e-nkum-wam', 'koum wam': '5e-nkum-wam', 'poemes sauvages': '2nde-poemes-sauvages', 'tartuffe': '2nde-tartuffe',
        'tribus de capitoline': '2nde-tribus-capitoline', 'marmite de koka': '3e-marmite-koka', 'petites gouttes': '3e-petites-gouttes',
        'ville cruelle': '3e-ville-cruelle', 'attachement au sol natal': '4e-attachement-sol', 'coeur du sahel': '4e-coeur-sahel',
        'trois pretendants': '4e-trois-pretendants', 'arbre fetiche': '5e-arbre-fetiche', 'pere inconnu': '5e-pere-inconnu',
        'bimanes': '6e-bimanes', 'chants de la foret': '6e-chants-foret', 'korotoumou': '6e-contes-korotoumou',
        'ngum a jemea': 'tle-ngum-jemea', 'stances et poemes': 'tle-stances-poemes', 'vieux negre': 'tle-vieux-negro'
      };
      var t = String((typeof PDJ === 'object' && PDJ && PDJ.titre) || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, "'");
      var page = null;
      Object.keys(ETUDES).some(function (k) { if (t.indexOf(k) >= 0) { page = ETUDES[k]; return true; } return false; });
      location.href = page ? '/oeuvres/' + page + '.html' : '/oeuvres/';
    },
    goTarifs: function () { aller('tarifs'); },
    goBoutique: function () { aller('boutique'); },
    /* `commanderVedette` a été retiré avec le bloc « livre mis en avant » :
       il ouvrait le tunnel pour « Spécial BAC — Français Terminale » à
       5 000 F, un produit absent de tous les catalogues. Ne pas le rétablir
       sans un vrai article derrière. */
    m__commander: function (btn) {
      /* ⚠️ ON N'OUVRE PAS LE TUNNEL SANS SAVOIR CE QU'ON VEND.
         Ce gestionnaire se contentait de changer d'écran ; le tunnel
         reprenait alors son article et son prix écrits en dur. Il lit
         désormais le produit porté par la carte cliquée. */
      var p = produitDeLaCarte(btn);
      if (!p) {
        /* Aucun produit rattaché : la carte vient du pré-rendu de la maquette
           et le flux réel ne l'a pas encore remplacée. On envoie vers la
           devanture plutôt que vers un encaissement à l'aveugle. */
        aller('boutique');
        return;
      }
      S.article = p;
      S.qte = 1;
      /* Arrivé par le lien d'un ami, le visiteur retrouve son code déjà posé,
         et vérifié : la remise s'affiche avant qu'il n'ait rien tapé. */
      if (!String(S.saisie.vpCodeAmi || '').trim()) S.saisie.vpCodeAmi = codeAmiRetenu();
      aller('paiement');
      majPaiement();
      if (String(S.saisie.vpCodeAmi || '').trim()) verifierCodeAmi();
    },
    // Entrées de menu et cartes : la destination est portée par data-go,
    // écrit à la construction depuis la maquette.
    u__aller: destination, pm__aller: destination,
    pl__aller: destination, mm__aller: destination,
    basculerPlus: function () { S.plus = !S.plus; fermerMenus(); },
    basculerBurger: function () { S.burger = !S.burger; fermerMenus(); },
    o__aller: function (el) {
      var i = indexDe(el, 'onglets');
      if (i < 0) return;
      S.tab = i + 1;
      rendre('onglets', D.onglets[i]);
      rendre('services', D.services[i]);
      reveler();
    },
    f__aller: function (el) {
      var i = indexDe(el, 'filtres');
      if (i < 0) return;
      S.filtre = i;
      rendre('filtres', D.filtres[i]);
      /* La barre repeignait sa pastille active et s'arretait la : la grille
         restait identique au caractere pres, compteur compris. On re-rend donc
         AUSSI le catalogue et son compteur — c'est ce que le clic promet. */
      afficherManuels(i);
      var sc = D.scal && D.scal['filtre' + i];
      if (sc && sc.nbManuels !== undefined) poser('nbManuels', sc.nbManuels);
    },
    mp__choisir: function (el) {
      var i = indexDe(el, 'moyensPaiement');
      if (i < 0) return;
      S.moyen = i; majPaiement();
    },
    ol__choisir: function (el) {
      var i = indexDe(el, 'optionsLivraison');
      if (i < 0) return;
      S.livr = i; majPaiement();
    },
    ajouterArticle: function () { S.qte = Math.min(S.qte + 1, 9); majTotaux(); },
    retirerArticle: function () { S.qte = Math.max(S.qte - 1, 1); majTotaux(); },
    /* « Langue du site » (30/10/2026, choix de Jacques) : seul l'encart du
       passage du jour existait en anglais — « English » ne traduisait rien
       ailleurs. Il ouvre désormais la page traduite par Google Traduction
       (*.translate.goog) ; « Français » ramène à l'adresse d'origine. Le
       panneau ne change plus de langue à sa simple ouverture. */
    mettreFr: function () {
      S.trad = false; panneau('vrtTrad', false);
      if (pageTraduite()) { location.href = adresseOriginale(); return; }
      S.langue = 'fr'; majLangue();
    },
    mettreEn: function () {
      S.trad = false; panneau('vrtTrad', false);
      if (pageTraduite()) return;
      S.langue = 'en'; majLangue();
      if (!/^https?:$/.test(location.protocol) || /^(localhost|127\.)/.test(location.hostname)) return;
      location.href = 'https://translate.google.com/translate?sl=fr&tl=en&u=' + encodeURIComponent(location.href);
    },
    basculerTraducteur: function () {
      S.trad = !S.trad; S.ia = false;
      panneau('vrtTrad', S.trad); panneau('vrtIA', false);
    },
    basculerTheme: function () {
      S.theme = S.theme === 'clair' ? 'sombre' : 'clair';
      appliquerTheme(S.theme);
    },
    basculerIA: function () { S.ia = !S.ia; S.trad = false; panneau('vrtIA', S.ia); panneau('vrtTrad', false); if (S.ia) { majIAQuota(); var i = document.getElementById('vrtIAInput'); if (i) try { i.focus(); } catch (e) {} } },
    ouvrirIA: function () { S.ia = true; panneau('vrtIA', true); majIAQuota(); var i = document.getElementById('vrtIAInput'); if (i) try { i.focus(); } catch (e) {} },
    ambassaEnvoyer: function () { ambassaEnvoyer(); },
    ambassaSuggestion: function (el) { ambassaSuggestion(el); },
    ambassaOutil: function (el) { ambassaOutil(el); },
    nouvelleCitation: function () {
      S.cit = (S.cit + 1) % (D.citations || [{}]).length; S.citOn = true; retenirCitation(S.cit);
      var c = (D.citations && D.citations[S.cit]) || {};
      poser('citationTexte', c.t || ''); poser('citationAuteur', '— ' + (c.a || ''));
      panneau('vrtCit', true);
    },
    fermerCitation: function () {
      S.citOn = false; panneau('vrtCit', false);
      /* Le refus vaut pour la session : sans cela, la citation revenait sur
         chaque écran de la vitrine et le geste de fermeture ne servait à rien. */
      try { sessionStorage.setItem('vrt_cit_fermee', '1'); } catch (e) {}
    },
    copierPassage: function () {
      /* Le titre et l'auteur étaient écrits en dur : depuis que l'extrait tourne
         (voir chargerPassageDuJour), copier renvoyait à une œuvre qui n'était
         plus celle affichée. On copie ce que le visiteur a sous les yeux. */
      /* Le titre et l'auteur étaient composés ici, puis RECOMPOSÉS ailleurs
         pour les boutons de partage : deux textes pour un même passage, qui
         ont fini par diverger. Un seul constructeur désormais — et c'est lui
         qui attache le lien du site. */
      var txt = passageAPartager();
      var fini = function () {
        poser('texteBoutonCopie', 'Copié !');
        setTimeout(function () { poser('texteBoutonCopie', 'Copier le passage'); }, 2400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(fini, fini);
      else fini();
    },
    rien: function () {},
    actus: function (el) {
      var cat = el && el.getAttribute('data-cat');
      if (!cat) return;
      var tabs = document.querySelectorAll('.vnews-tab');
      for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle('on', tabs[i] === el);
      chargerActus(cat);
    },
    payer: payer
  };

  /* ══════════════════════════════════════════════════════════════════════
     ACTUALITÉS — MINESEC, bourses, concours
     ──────────────────────────────────────────────────────────────────────
     Source : api/news_proxy.php, qui sert déjà quatre flux publics et les
     met en cache côté serveur. Rien n'est écrit à la main ici : si le flux
     ne répond pas, le bloc reste MASQUÉ. Une rubrique « Actualités » vide
     coûte plus cher qu'une rubrique absente — elle donne l'impression d'un
     site à l'abandon, sur la page qui doit inspirer le contraire.
     ══════════════════════════════════════════════════════════════════════ */
  var actusCache = {};

  function chargerActus(cat) {
    var liste = document.getElementById('vrtNewsListe');
    var bloc = document.getElementById('vrtNews');
    if (!liste || !bloc) return;

    if (actusCache[cat]) { poserActus(actusCache[cat]); return; }

    var base = apiBase();
    if (!base) return;                       // ouvert en file:// : pas d'API
    liste.innerHTML = '<li class="vnews-vide">Chargement…</li>';
    bloc.hidden = false;

    fetch(base + '/news_proxy.php?cat=' + encodeURIComponent(cat))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        var items = (d && d.items) || [];
        actusCache[cat] = items;
        poserActus(items);
      })
      .catch(function () { poserActus([]); });
  }

  function poserActus(items) {
    var liste = document.getElementById('vrtNewsListe');
    var bloc = document.getElementById('vrtNews');
    if (!liste || !bloc) return;

    if (!items.length) {
      /* Aucun titre : on referme. Si AUCUNE catégorie n'a jamais répondu, la
         colonne disparaît et le calendrier reprend toute la largeur — la
         grille est en `1fr` dès qu'un seul enfant subsiste. */
      liste.innerHTML = '';
      bloc.hidden = true;
      return;
    }

    var html = '';
    for (var i = 0; i < items.length && i < 7; i++) {
      var it = items[i] || {};
      /* Liens SORTANTS vers la presse : `noopener` (l'onglet ouvert ne doit
         pas pouvoir réécrire le nôtre) et `nofollow` (nous ne cautionnons pas
         éditorialement des titres que nous n'avons pas écrits). */
      html += '<li><a href="' + ech(it.link || '#') + '" target="_blank" rel="noopener nofollow">'
            + '<span class="vnews-t">' + ech(it.title || '') + '</span>'
            + '<span class="vnews-m">' + ech(it.source || '') + (it.date ? ' · ' + ech(it.date) : '') + '</span>'
            + '</a></li>';
    }
    liste.innerHTML = html;
    bloc.hidden = false;
  }

  function ech(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ── La prochaine date clé ───────────────────────────────────────────────
     Le bloc est pré-rendu : la page ne peut pas savoir, à la construction,
     quel jour on est. On met donc en avant ici la PREMIÈRE échéance encore à
     venir. Si l'année scolaire est terminée — toutes les dates passées — on
     n'en souligne aucune : mettre en avant une date écoulée serait pire que
     de n'en mettre aucune. */
  function marquerProchaineDate() {
    var lignes = document.querySelectorAll('.vcle[data-jour]');
    if (!lignes.length) return;
    var t = new Date(), au = t.getFullYear() + '-'
          + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2);
    for (var i = 0; i < lignes.length; i++) {
      var j = lignes[i].getAttribute('data-jour');
      if (j && j >= au) { lignes[i].classList.add('vcle-next'); return; }
    }
  }

  /* ── Anneaux de résultats ────────────────────────────────────────────────
     Ils sont écrits REMPLIS dans le HTML (voir build_vitrine.js) : sans JS,
     ils affichent le bon taux. On ne les remet à zéro que juste avant de les
     rejouer, et seulement quand ils entrent dans l'écran — remettre à zéro un
     anneau déjà visible ferait clignoter le chiffre. */
  /* 25/10/2026 — « Les résultats ne sont plus animés comme avant » (Jacques).
     Le commentaire de la feuille promettait que « le pourcentage compte en
     même temps » que l'anneau se remplit ; rien ne le faisait. Le chiffre
     part de 0 et rejoint le taux RÉEL écrit dans la page, au rythme de
     l'anneau (1,15 s, même courbe). Il ne fabrique rien : sans JS, ou si la
     lecture échoue, le texte d'origine reste tel quel. */
  function compterTaux(anneau) {
    var b = anneau.querySelector('b');
    if (!b) return;
    var m = String(b.getAttribute('data-taux') || b.textContent).match(/^(\s*)(\d+)(\s*%.*)$/);
    if (!m) return;
    var cible = parseInt(m[2], 10), debut = performance.now(), duree = 1150;
    (function pas(t) {
      var p = Math.min(1, (t - debut) / duree);
      var e = 1 - Math.pow(1 - p, 4);            // proche de cubic-bezier(.22,1,.36,1)
      b.textContent = m[1] + Math.round(cible * e) + m[3];
      if (p < 1) requestAnimationFrame(pas);
    })(debut);
  }

  function animerAnneaux() {
    var anneaux = document.querySelectorAll('.vring');
    if (!anneaux.length || !('IntersectionObserver' in window)) return;
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;

    /* Deux temps (25/10/2026). L'anneau était remis à zéro seulement une fois
       visible au tiers : au défilement, on le voyait d'abord PLEIN, puis il
       se vidait et se remplissait — un saut. Il est désormais remis à zéro dès
       son premier pixel visible, et rejoué à partir du tiers. */
    var obs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        if (!el.classList.contains('vring-anim')) {
          el.classList.add('vring-anim');            // passe la main à la feuille : 0°
          var b0 = el.querySelector('b');
          if (b0 && /\d/.test(b0.textContent)) {
            b0.setAttribute('data-taux', b0.textContent);   // le taux réel, pour le compteur
            b0.textContent = String(b0.textContent).replace(/\d+/, '0');
          }
        }
        if (e.intersectionRatio < 0.35) return;
        // Deux images d'écart : le temps que --vr-deg:0 soit appliqué, sinon
        // la transition n'a pas d'état de départ et l'anneau saute.
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { el.classList.add('vring-on'); });
        });
        compterTaux(el);
        obs.unobserve(el);
      });
    }, { threshold: [0, 0.35] });

    for (var i = 0; i < anneaux.length; i++) obs.observe(anneaux[i]);
  }

  /* ══════════════════════════════════════════════════════════════════════
     PAIEMENT RÉEL
     ──────────────────────────────────────────────────────────────────────
     Le bouton « Payer » était un no-op : le tunnel calculait un total puis
     ne faisait rien. On rejoue ici, en autonome, le parcours que l'appli
     suit déjà (voir _payCampayProbe / _payInitCampay dans app.js) — sans
     charger app.js, qui pèse 3,4 Mo.

     CamerPay est un parcours par REDIRECTION : le payeur choisit son moyen
     et saisit ses coordonnées sur la page hébergée du prestataire. C'est
     pour cela qu'aucun numéro de carte n'est demandé ici, et qu'il ne faut
     jamais en demander : les champs « Numéro de carte / Cryptogramme » de la
     maquette sont décoratifs, et les collecter nous ferait manipuler des
     données de carte sans en avoir ni le droit ni le besoin.
     ══════════════════════════════════════════════════════════════════════ */

  /* L'ordre suit celui des moyens affichés dans le tunnel. Ces valeurs sont
     exactement celles que le serveur accepte ; toute autre chaîne fait
     répondre « Méthode inconnue ». Depuis le 25/10/2026, seuls MTN MoMo et
     Orange Money sont proposés (« garde juste Orange / MTN », Jacques). */
  var MOYENS = ['mtn_momo', 'orange_money'];

  function apiBase() {
    try { if (location.protocol.indexOf('http') === 0) return location.origin + '/api'; } catch (e) {}
    return '';
  }

  /* Référence : VT + AAMMJJ + 4 caractères. Elle sert de clé d'idempotence
     côté serveur — deux clics sur « Payer » ne créent donc pas deux
     transactions, le second récupère l'URL déjà obtenue. */
  function nouvelleRef() {
    var d = new Date(), p = function (n) { return ('0' + n).slice(-2); };
    var al = '', C = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    for (var i = 0; i < 4; i++) al += C.charAt(Math.floor(Math.random() * C.length));
    return 'VT' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + '-' + al;
  }

  /* Sonde de configuration, mise en cache 10 minutes par onglet. La clé est
     la MÊME que celle de l'application (_vrtCampayCap2) : les deux surfaces
     partagent donc le même cache et la même rotation de jeton. */
  function sonder() {
    try {
      var brut = sessionStorage.getItem('_vrtCampayCap2');
      if (brut) {
        var c = JSON.parse(brut);
        if (c && (Date.now() - c._t) < 600000) return Promise.resolve(c);
      }
    } catch (e) {}
    var base = apiBase();
    if (!base) return Promise.resolve(null);
    return fetch(base + '/payment_camerpay.php?action=config', { method: 'GET' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.ok) return null;
        d._t = Date.now();
        try { sessionStorage.setItem('_vrtCampayCap2', JSON.stringify(d)); } catch (e) {}
        return d;
      })
      .catch(function () { return null; });   // hors ligne : repli silencieux
  }

  /* Le prix unitaire vient du produit choisi, jamais d'une constante. Zéro
     quand on ne sait pas ce qu'on vend — `payer()` s'arrête alors de lui-même. */
  function prixUnitaire() {
    var a = S.article;
    var p = a && a.prix;
    return (typeof p === 'number' && isFinite(p) && p > 0) ? p : 0;
  }
  function fraisLivraison() { return [0, 1000, 2500][S.livr] || 0; }
  function sousTotalArticles() { return prixUnitaire() * S.qte; }
  /* La remise n'est valable que pour le sous-total sur lequel le serveur l'a
     accordée. Ajouter un exemplaire, changer d'article, et elle ne vaut plus :
     mieux vaut la retirer que débiter un chiffre que l'acheteur n'a pas vu. */
  function remiseAmi() {
    var c = S.codeAmi;
    if (!c.ok || c.remise <= 0) return 0;
    if (c.base !== sousTotalArticles()) return 0;
    return Math.min(c.remise, sousTotalArticles());
  }
  function montantTotal() {
    var pu = prixUnitaire();
    return pu ? sousTotalArticles() + fraisLivraison() - remiseAmi() : 0;
  }

  /* ── CODE AMI ────────────────────────────────────────────────────────────
     Le serveur honore le Code ami, mais api/payment_camerpay.php ne l'évalue
     QUE si la requête d'initiation porte la clé `code` — garde délibérée, pour
     qu'un parrain ne soit jamais rémunéré sur un rabais que le filleul n'a pas
     vu. La boutique ne l'envoyait pas : la remise promise ailleurs sur le site
     ne valait sur aucune commande de manuel.

     RÈGLE, la même que dans livrets/gate.js et dans l'Atelier : le montant
     affiché et celui envoyé au débit sortent de la MÊME réponse du serveur. Ce
     qu'on reprend ici, c'est la REMISE en francs — jamais un pourcentage
     réappliqué sur place.

     Un message qui ne vole PAS le curseur : la vérification part pendant que
     l'acheteur tape encore, et `signalerChamp` donnerait le focus au champ à
     chaque frappe. */
  function direCodeAmi(msg, ok) {
    var el = document.getElementById('vpCodeAmi');
    if (!el) return;
    var boite = el.closest ? (el.closest('label') || el.parentNode) : el.parentNode;
    var vieux = boite.querySelector('.vp-err');
    if (vieux) vieux.parentNode.removeChild(vieux);
    if (!msg) { el.style.borderColor = ''; return; }
    var p = document.createElement('span');
    p.className = 'vp-err';
    p.style.cssText = 'font:400 12.5px Poppins,sans-serif;margin-top:2px;color:' + (ok ? '#007E11' : '#B3261E');
    p.textContent = msg;
    boite.appendChild(p);
    el.style.borderColor = ok ? '#007E11' : '#B3261E';
  }

  var codeAmiJeton = 0;
  function verifierCodeAmi() {
    var brut = String(S.saisie.vpCodeAmi || '').toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 32);
    var base = sousTotalArticles();
    S.codeAmi = { code: '', remise: 0, base: 0, ok: false, msg: '', parrain: '' };
    if (!brut) { direCodeAmi('', true); majTotaux(); return; }
    if (base <= 0) { direCodeAmi('Choisissez d’abord un article.', false); majTotaux(); return; }
    var mien = ++codeAmiJeton;       // seule la DERNIÈRE frappe fait foi
    direCodeAmi('Vérification…', true);
    fetch(apiBase() + '/parrainage.php?action=verifier', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store',
      body: JSON.stringify({ code: brut, intent: 'cart', targetId: '',
        montant: base, tel: numeroNormalise(S.saisie.vpTel) })
    })
      .then(function (r) { return r.json().catch(function () { return null; }); })
      .then(function (j) {
        if (mien !== codeAmiJeton) return;                 // une frappe plus récente a suivi
        if (!j) { direCodeAmi('Réponse illisible du serveur — réessayez.', false); majTotaux(); return; }
        var remise = parseInt(j.remise, 10) || 0;
        if (!j.ok || remise <= 0) {
          direCodeAmi(String(j.message || j.error || 'Code inconnu, épuisé ou expiré.'), false);
          majTotaux(); return;
        }
        S.codeAmi = { code: String(j.code || brut), remise: remise, base: base, ok: true,
                      msg: '', parrain: String(j.parrain || '') };
        try { localStorage.setItem('vrt_code_ami', JSON.stringify({ c: S.codeAmi.code, t: Date.now() })); } catch (e) {}
        direCodeAmi('✓ Code appliqué' + (S.codeAmi.parrain ? ' (merci ' + S.codeAmi.parrain + ')' : '')
          + ' — vous économisez ' + f(remise) + '.', true);
        majTotaux();
      })
      .catch(function () {
        /* Registre injoignable : la commande continue au plein tarif plutôt que
           de s'arrêter. Un code non appliqué se rattrape ; une vente perdue non. */
        if (mien !== codeAmiJeton) return;
        direCodeAmi('Vérification impossible — vous pouvez commander au tarif normal.', false);
        majTotaux();
      });
  }

  /* Le code déjà porté par le visiteur, aux MÊMES clés qu'app.js, gate.js et
     l'Atelier : arrivé par le lien d'un ami, il le retrouve sans rien retaper. */
  function codeAmiRetenu() {
    try {
      var u = new RegExp('[?&](?:ref|code|parrain)=([A-Za-z0-9_-]{3,32})').exec(location.search);
      if (u) return u[1].toUpperCase();
    } catch (e) {}
    try { var s = sessionStorage.getItem('_vrtRef'); if (s) return String(s).toUpperCase(); } catch (e) {}
    try {
      var o = JSON.parse(localStorage.getItem('vrt_code_ami') || 'null');
      if (o && o.c && (Date.now() - (o.t || 0)) < 60 * 86400000) return String(o.c).toUpperCase();
    } catch (e) {}
    return '';
  }

  function libelleCommande() {
    var nom = (S.article && S.article.titre) || '';
    if (!nom) return '';
    return nom + ' × ' + S.qte + ' — livraison ' + ['retrait', 'Douala', 'régions'][S.livr];
  }

  /* ── Contrôle des coordonnées ───────────────────────────────────────────
     Le tunnel encaissait sans savoir QUI paie ni OÙ livrer. Ces trois règles
     sont le minimum pour qu'une commande soit exécutable :
       · un nom, pour rapprocher le versement de la commande ;
       · un numéro camerounais valide (9 chiffres, ou 12 avec l'indicatif) —
         c'est aussi celui que le serveur normalise et renvoie au prestataire
         pour préremplir sa page ;
       · une adresse dès qu'on livre, puisqu'on la facture.
     La confirmation du numéro n'est pas un ornement : un chiffre inversé sur
     un numéro Mobile Money, et le paiement part chez quelqu'un d'autre. */
  function numeroNormalise(t) {
    var n = String(t || '').replace(/[^0-9]/g, '');
    if (n.length === 12 && n.indexOf('237') === 0) n = n.slice(3);
    return n;
  }

  function verifierSaisie() {
    var v = S.saisie;
    if ((v.vpNom || '').trim().length < 3) return { champ: 'vpNom', msg: 'Indiquez le nom de la personne qui commande.' };
    var tel = numeroNormalise(v.vpTel);
    if (!/^6[0-9]{8}$/.test(tel)) return { champ: 'vpTel', msg: 'Numéro camerounais attendu : 9 chiffres commençant par 6.' };
    // Le second champ n'existe que pour Mobile Money (moyens 0 et 1).
    if (S.moyen < 2 && numeroNormalise(v.vpTel2) !== tel) {
      return { champ: 'vpTel2', msg: 'Les deux numéros ne correspondent pas.' };
    }
    if (v.vpMail && !/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v.vpMail.trim())) {
      return { champ: 'vpMail', msg: 'Adresse e-mail invalide.' };
    }
    if (S.livr > 0 && (v.vpAdr || '').trim().length < 8) {
      return { champ: 'vpAdr', msg: 'Indiquez où livrer : quartier, rue, point de repère.' };
    }
    return null;
  }

  /* Le message se pose SOUS le champ fautif, pas dans une alerte : sur
     téléphone, une alerte masque le formulaire qu'elle commente. */
  function signalerChamp(id, msg) {
    var el = document.getElementById(id);
    if (!el) { alert(msg); return; }
    var boite = el.closest('label') || el.parentNode;
    var vieux = boite.querySelector('.vp-err');
    if (vieux) vieux.parentNode.removeChild(vieux);
    var p = document.createElement('span');
    p.className = 'vp-err';
    p.setAttribute('role', 'alert');
    p.style.cssText = 'font:400 12.5px Poppins,sans-serif;color:#B3261E;margin-top:2px';
    p.textContent = msg;
    boite.appendChild(p);
    el.style.borderColor = '#B3261E';
    el.setAttribute('aria-invalid', 'true');
    try { el.focus({ preventScroll: false }); } catch (e) { el.focus(); }
  }

  function effacerErreurs() {
    var es = document.querySelectorAll('.vp-err');
    for (var i = 0; i < es.length; i++) es[i].parentNode.removeChild(es[i]);
    var ins = document.querySelectorAll('[aria-invalid="true"]');
    for (var j = 0; j < ins.length; j++) {
      ins[j].removeAttribute('aria-invalid');
      ins[j].style.borderColor = '';
    }
  }

  /* Message d'attente : la vitrine n'a pas le toast() de l'application, on
     écrit donc dans le libellé du bouton, qui est déjà une région pilotée. */
  function direAuPayeur(txt) { poser('libellePayer', txt); }

  var paiementEnCours = false;

  function payer() {
    if (paiementEnCours) return;                 // double-clic : une seule transaction
    var montant = montantTotal();
    /* Un bouton « Payer » qui ne fait rien est un bug pour celui qui le
       presse. On dit ce qui manque, et on le renvoie choisir un article —
       plutôt que de partir sur un montant par défaut, ce que faisait
       exactement la version précédente. */
    if (!(montant > 0)) {
      alert('Choisissez d’abord un ouvrage dans la boutique : le montant se calcule sur son prix.');
      aller('boutique');
      return;
    }

    /* Coordonnées AVANT tout : rien ne sert d'ouvrir une fenêtre de paiement
       pour une commande qu'on ne pourra ni rattacher à quelqu'un ni livrer. */
    effacerErreurs();
    var faute = verifierSaisie();
    if (faute) { signalerChamp(faute.champ, faute.msg); return; }

    /* ⚠️ La fenêtre DOIT s'ouvrir pendant le clic, pas dans le .then() :
       un window.open() différé est bloqué par tous les navigateurs. On ouvre
       donc vide tout de suite et on y pose l'URL quand le serveur répond. Si
       le blocage survient malgré tout, on bascule l'onglet courant plutôt
       que de laisser le payeur dans une impasse. */
    var fen = null;
    try { fen = window.open('', '_blank'); } catch (e) { fen = null; }

    paiementEnCours = true;
    var libelleInitial = (D.scal['moyen' + S.moyen] || {}).libellePayer || 'Payer';
    direAuPayeur('Ouverture du paiement sécurisé…');

    var echec = function (msg) {
      paiementEnCours = false;
      direAuPayeur(libelleInitial);
      if (fen) { try { fen.close(); } catch (e) {} }
      alert(msg + '\n\nVous pouvez aussi commander par WhatsApp au +237 697 637 739.');
    };

    sonder().then(function (cfg) {
      if (!cfg) return echec('Le paiement en ligne est momentanément indisponible.');
      if (cfg.canCollect === false) return echec('Le paiement en ligne n\'est pas ouvert pour le moment.');

      var jeton = cfg.publicInitToken || '';
      if (!jeton) return echec('Le paiement en libre-service n\'est pas activé.');

      var ref = nouvelleRef();
      var fichier = cfg.file || 'payment_camerpay.php';

      var envoyer = function (tok, second) {
        /* ⚠️ LA PRÉSENCE DE LA CLÉ `code` EST L'OPT-IN, PAS SA VALEUR.
           api/payment_camerpay.php n'évalue le parrainage que si elle existe
           (array_key_exists, même vide). On ne l'ajoute donc QUE lorsqu'une
           remise est affichée dans la colonne des totaux, et avec exactement le
           code qui l'a produite — sinon le parrain toucherait sur un rabais que
           l'acheteur n'a jamais vu. */
        var corps = {
            ref: ref,
            montant: montant,
            label: libelleCommande(),
            intent: 'cart',                 // panier : aucun accès numérique à ouvrir
            methode: MOYENS[S.moyen] || '',
            /* Ces trois-là partaient VIDES : le centre encaissait sans savoir
               qui avait payé. Le serveur les enregistre dans l'état de la
               transaction et préremplit la page du prestataire avec. */
            clientNom: (S.saisie.vpNom || '').trim(),
            clientTel: numeroNormalise(S.saisie.vpTel),
            clientEmail: (S.saisie.vpMail || '').trim(),
            /* La ligne portait « Cahier VÉRITAS » à 5 000 F, sans rapport
               avec l'article choisi : le centre recevait un versement qu'il
               ne pouvait rattacher à aucune commande précise. */
            lignes: [{ nom: (S.article && S.article.titre) || '', qte: S.qte, pu: prixUnitaire() },
                     { nom: 'Livraison ' + ['(retrait au centre)', 'Douala', 'régions'][S.livr]
                            + (S.livr > 0 ? ' — ' + (S.saisie.vpAdr || '').trim() : ''),
                       qte: 1, pu: [0, 1000, 2500][S.livr] }]
        };
        if (remiseAmi() > 0) {
          corps.code = S.codeAmi.code;
          /* L'assiette de la commission : les ARTICLES, remise déduite — pas la
             livraison, qui est une avance de frais. Le serveur la borne au
             montant payé : elle ne peut que réduire la commission. */
          corps.assiette = sousTotalArticles() - remiseAmi();
        }
        return fetch(apiBase() + '/' + fichier + '?action=init', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + tok },
          body: JSON.stringify(corps)
        })
        /* On conserve le code HTTP : un 401 ne se traite pas comme les
           autres erreurs, et .then(r => r.json()) le jetterait. */
        .then(function (r) {
          return r.json().then(
            function (j) { j._http = r.status; return j; },
            function () { return { error: 'Réponse illisible du serveur', _http: r.status }; }
          );
        })
        .then(function (data) {
          /* 401 : le cas normal n'est pas une attaque, c'est une ROTATION du
             jeton public pendant que notre sonde dormait en cache. Sans ce
             rattrapage, tout visiteur ayant ouvert la page avant la rotation
             se heurte à un mur pendant dix minutes — sur l'écran même où il
             allait payer. On purge, on re-sonde, on rejoue UNE fois. */
          if (data._http === 401 && !second) {
            try { sessionStorage.removeItem('_vrtCampayCap2'); } catch (e) {}
            return sonder().then(function (c2) {
              if (!c2 || !c2.publicInitToken) { echec('Session de paiement expirée. Rechargez la page.'); return; }
              return envoyer(c2.publicInitToken, true);
            });
          }
          if (data.error) return echec(data.error);
          if (!data.pay_url) return echec('Le serveur n\'a pas renvoyé de page de paiement.');

          if (window.veritasTrack) window.veritasTrack('paiement_init', { ref: ref, montant: montant });
          if (fen) { fen.location = data.pay_url; }
          else { location.href = data.pay_url; }   // fenêtre bloquée : on bascule l'onglet
          paiementEnCours = false;
          direAuPayeur(libelleInitial);
        });
      };

      return envoyer(jeton, false);
    }).catch(function () { echec('Le paiement n\'a pas pu être lancé.'); });
  }

  /* ══════════════════════════════════════════════════════════════════════
     RETOUR DU PAYEUR — le point le plus coûteux de toute la refonte
     ──────────────────────────────────────────────────────────────────────
     Le serveur fixe l'adresse de retour à « <site>/#paiement?ref=VT… »
     (camerpayReturnUrl, payment_camerpay.php). Tant que « / » servait
     l'application, app.js la lisait (_payResumeFromHash). Depuis que « / »
     sert la vitrine, PLUS PERSONNE ne la lit : le payeur revient de la page
     du prestataire sur l'accueil, sans un mot. Il a payé et rien ne le dit —
     alors il repaie, ou il appelle. Cela vaut pour TOUS les paiements du
     site, pas seulement ceux du panier de la vitrine.

     On rejoue donc ici, en autonome, ce que fait l'application : on interroge
     `?action=status` jusqu'à ce que le serveur tranche. L'autorité reste le
     webhook côté serveur, re-vérifié auprès du prestataire ; cet écran ne
     fait que MONTRER l'issue, il n'ouvre aucun droit.
     ══════════════════════════════════════════════════════════════════════ */
  var suiviTimer = null;

  function panneauSuivi(ref, etat, texte, couleur) {
    var el = document.getElementById('vrtSuivi');
    if (!el) {
      el = document.createElement('div');
      el.id = 'vrtSuivi';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:22px;z-index:200;'
        + 'max-width:min(560px,calc(100vw - 24px));background:#fff;border:1px solid #E4E7EF;'
        + 'border-radius:14px;box-shadow:0 18px 40px rgba(0,17,54,.16);padding:16px 18px;'
        + 'font:400 14px Poppins,sans-serif;color:#16233F';
      document.body.appendChild(el);
    }
    el.innerHTML = '';
    var t = document.createElement('div');
    t.style.cssText = 'font-weight:600;color:' + couleur + ';margin-bottom:4px';
    t.textContent = etat;
    var p = document.createElement('div');
    p.style.cssText = 'line-height:1.55;color:#4D5163';
    p.textContent = texte;
    var r = document.createElement('div');
    r.style.cssText = 'margin-top:8px;font:400 12px Poppins,sans-serif;color:#8A90A2';
    r.textContent = 'Référence : ' + ref;
    var x = document.createElement('button');
    x.type = 'button';
    x.textContent = 'Fermer';
    x.style.cssText = 'margin-top:12px;border:1px solid #E4E7EF;background:#F6F8FC;border-radius:9px;'
      + 'padding:8px 14px;font:500 13px Poppins,sans-serif;color:#16233F;cursor:pointer';
    x.onclick = function () {
      if (suiviTimer) { clearTimeout(suiviTimer); suiviTimer = null; }
      el.parentNode.removeChild(el);
    };
    el.appendChild(t); el.appendChild(p); el.appendChild(r); el.appendChild(x);
  }

  function suivrePaiement(ref) {
    var base = apiBase();
    if (!base) return;
    var essais = 0;
    panneauSuivi(ref, 'Vérification de votre paiement…',
      'La confirmation vient de l’opérateur, pas de votre navigateur : cela peut prendre quelques secondes. Ne payez pas une seconde fois.',
      '#1E499B');
    var tour = function () {
      fetch(base + '/payment_camerpay.php?action=status&ref=' + encodeURIComponent(ref))
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          var st = d && d.status;
          if (st === 'paid' || st === 'success' || st === 'confirmed') {
            panneauSuivi(ref, '✓ Paiement confirmé',
              'Merci. Le centre a bien reçu votre règlement' + (d.sandbox ? ' (mode test)' : '')
              + '. Vous recevrez votre reçu ; en cas de question, écrivez au +237 697 637 739.', '#007E11');
            return;
          }
          if (st === 'failed' || st === 'cancelled' || st === 'expired') {
            panneauSuivi(ref, 'Paiement non abouti',
              (d && d.reason ? d.reason + ' ' : '') + 'Aucun montant n’a été prélevé. Vous pouvez réessayer ou commander par WhatsApp au +237 697 637 739.',
              '#B3261E');
            return;
          }
          /* Deux minutes de patience, puis on rend la main : au-delà, c'est
             le webhook qui tranchera, et faire tourner une boucle indéfinie
             sur un forfait mobile est une impolitesse. */
          if (++essais > 24) {
            panneauSuivi(ref, 'Vérification en cours côté opérateur',
              'Votre paiement est en cours de confirmation. Notez la référence ci-dessous : si rien n’arrive d’ici une heure, envoyez-la nous sur WhatsApp au +237 697 637 739.',
              '#A84200');
            return;
          }
          suiviTimer = setTimeout(tour, 5000);
        })
        .catch(function () {
          if (++essais > 24) return;
          suiviTimer = setTimeout(tour, 5000);
        });
    };
    tour();
  }

  function lireRetourPaiement() {
    var h = String(location.hash || '');
    // Ancrage STRICT sur la forme produite par camerpayReturnUrl().
    var q = h.match(/^#?paiement\?(.+)$/);
    if (!q) return false;
    var m = ('&' + q[1]).match(/[?&]ref=([^&]+)/);
    if (!m) return false;
    var ref = '';
    try { ref = decodeURIComponent(m[1]); } catch (e) { ref = m[1]; }
    if (!ref) return false;
    // Le hash ne doit pas rouvrir l'écran à chaque F5.
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    suivrePaiement(ref);
    return true;
  }

  function destination(el) {
    var cible = el && el.getAttribute && el.getAttribute('data-go');
    if (!cible) { var p = el && el.closest && el.closest('[data-go]'); cible = p && p.getAttribute('data-go'); }
    if (cible) aller(cible);
  }

  function panneau(id, ouvert) {
    var el = document.getElementById(id);
    if (el) el.hidden = !ouvert;
  }

  /* ══════════════════════════════════════════════════════════════════════
     L'ACCUEIL OBÉIT AU PANNEAU ADMIN
     ──────────────────────────────────────────────────────────────────────
     Le panneau « Portail visiteur » édite depuis longtemps le bandeau
     défilant, le téléphone, l'e-mail, l'adresse, les partenaires. Et
     api/public_data.php les sert depuis longtemps — son propre commentaire
     dit « pour que la vitrine obéisse au panneau admin ». Personne ne les
     lisait : la vitrine est une page STATIQUE dont les données sont figées
     au build. Jacques modifiait, enregistrait, et l'accueil ne bougeait pas.
     Ce n'était pas un bug visible — c'était un fil non branché.

     Principe : AMÉLIORATION PROGRESSIVE, jamais destruction. Le HTML pré-rendu
     reste la source par défaut — la page est complète, juste et indexable sans
     JavaScript ni API. On ne fait que RECOUVRIR ce que l'admin pilote
     réellement. Si l'appel échoue, expire ou renvoie du vide, la page garde
     ses valeurs de build : une coupure réseau ne doit jamais effacer le
     téléphone du centre.

     On vise des ANCRAGES STRUCTURELS (href="tel:", href="mailto:") plutôt que
     des chaînes de texte : la maquette est régénérée à chaque build, un
     sélecteur fondé sur du texte casserait au premier mot changé.
     ══════════════════════════════════════════════════════════════════════ */

  var CLE_PUB = '_vrtPublic1';

  function chargerPublic() {
    var base = apiBase();
    if (!base) return;                    // ouvert en file:// : pas d'API

    /* Cache de session (5 min) : l'accueil est la page la plus visitée du
       site et ces données changent quelques fois par mois. Inutile de
       rappeler le serveur à chaque navigation interne. */
    try {
      var brut = sessionStorage.getItem(CLE_PUB);
      if (brut) {
        var c = JSON.parse(brut);
        if (c && (Date.now() - c.t) < 300000) { appliquerPublic(c.d); return; }
      }
    } catch (e) {}

    fetch(base + '/public_data.php', { credentials: 'omit' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        /* ⚠️ L'ÉCHEC AUSSI DOIT RETIRER LA DEVANTURE.
           `d.error` arrive vraiment : la sentinelle anti-robots répond
           « Accès automatisé refusé » à certains clients. Sans ce cas,
           `appliquerPublic` n'était pas appelée, donc `poserBoutique` non
           plus, donc les quatre cartes de démonstration du build restaient à
           l'écran — avec leur bouton « Commander ».
           Le reste de la page garde bien ses valeurs de build (c'est
           l'amélioration progressive), mais on ne PROPOSE PAS À LA VENTE un
           produit qu'on n'a pas pu confirmer. */
        if (!d || d.error) { masquerBoutique(); return; }
        try { sessionStorage.setItem(CLE_PUB, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {}
        appliquerPublic(d);
      })
      .catch(function () {
        /* Hors ligne : la page garde ses valeurs de build — sauf la boutique,
           pour la même raison. */
        masquerBoutique();
      });
  }

  /* Un numéro saisi par l'admin s'écrit « 656 720 476 » ou « +237 6 56 72 04 76 ».
     Pour un href tel: il faut la forme compacte ; à l'écran on garde la forme
     lisible telle qu'elle a été saisie. */
  function telCompact(s) {
    /* Le champ « téléphone » de l'administration contient souvent DEUX numéros
       (« 656 720 476 / 650 435 106 ») : c'est naturel à écrire, et l'affichage
       les rend très bien. Mais ne garder que les chiffres les COLLE en un seul
       nombre de dix-huit chiffres — et c'est lui qui partait dans les liens
       wa.me. Tous les boutons WhatsApp de la vitrine désignaient donc un numéro
       qui n'existe pas, sur le canal principal du centre.
       On ne retient que le PREMIER numéro : « / », « ou », une virgule ou un
       point médian séparent deux lignes, jamais un seul indicatif. */
    var brut = String(s || '').split(/\s*(?:\/|,|;|·|\bou\b)\s*/i)[0];
    var n = brut.replace(/[^0-9+]/g, '');
    if (!n) return '';
    if (n.charAt(0) !== '+' && n.length === 9) n = '+237' + n;   // national → international
    return n;
  }

  /* ── LES FORMULES ET LEURS PRIX, TELS QUE LE SERVEUR LES EXIGERA ──────────
     Les prix de Starter / Pro / Élite / Famille se règlent dans le tableau de
     bord (« Prix & calculs », 14/09/2026). Le panneau pré-rendu garde les
     valeurs du jour de la construction ; on les remplace par celles que
     `api/public_data.php` publie — c'est-à-dire celles que l'octroi exigera.
     Un prix affiché qui n'est pas le prix exigé fait refuser la vente APRÈS
     que le client a payé.
     Amélioration progressive : serveur muet ou sans formules → le pré-rendu
     reste. Une formule retirée de la vente disparaît du panneau. */
  function poserFormules(plans) {
    if (!plans || !plans.length) return;
    /* ⚠️ LES MENTIONS DE PRIX D'ABORD, ET SANS CONDITION.
       Elles étaient posées en fin de fonction, APRÈS deux sorties anticipées :
       un plan publié sans `formule`/`groupe` — ou une grille qu'on ne peut pas
       reconstituer — et « Dès 1 000 F / mois » restait le prix de la maquette
       partout sur la page, alors que le serveur venait d'annoncer l'autre.
       Une mention ne dépend que de l'identifiant du plan : elle n'a pas besoin
       de la grille, et ne doit pas tomber avec elle. */
    var parId = {};
    for (var m = 0; m < plans.length; m++) if (plans[m] && plans[m].id) parId[plans[m].id] = plans[m];
    PRIX_MENTIONS = parId;
    appliquerMentionsPrix();

    var g = {};
    for (var i = 0; i < plans.length; i++) {
      var p = plans[i];
      if (!p || !p.formule || !p.groupe || p.actif === false || !(p.prix > 0)) continue;
      g[p.groupe] = g[p.groupe] || {};
      if (!g[p.groupe][p.variante || 'mois']) g[p.groupe][p.variante || 'mois'] = p;
    }
    var groupes = Object.keys(g);
    if (!groupes.length) return;
    // « 1 000 » : espace insécable ordinaire (l'espace fine disparaît en gras).
    var fmtP = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); };
    var eco = function (m, a) {
      if (!m || !a || !(a.ancien > a.prix) || !(m.prix > 0)) return '';
      var e = a.ancien - a.prix, q = e / m.prix, r = Math.round(q);
      if (r >= 1 && Math.abs(q - r) < 0.01) return r + ' mois offert' + (r > 1 ? 's' : '');
      return '−' + Math.round(e * 100 / a.ancien) + ' %';
    };
    var poser = function (racine, champ, texte) {
      var els = racine.querySelectorAll('[data-vrt-f="' + champ + '"]');
      for (var k = 0; k < els.length; k++) {
        // « 12 000 F » : on garde le suffixe écrit dans la maquette.
        var suffixe = /\sF$/.test(els[k].textContent) ? ' F' : '';
        els[k].textContent = texte + suffixe;
      }
    };
    var ecoGlobal = '';
    var cartes = document.querySelectorAll('[data-vrt-formule]');
    for (var c = 0; c < cartes.length; c++) {
      var carte = cartes[c], fo = g[carte.getAttribute('data-vrt-formule')];
      if (!fo || !fo.mois) { carte.style.display = 'none'; continue; }
      carte.style.display = '';
      poser(carte, 'mois', fmtP(fo.mois.prix));
      var an = fo.an, boite = carte.querySelector('[data-vrt-an]'), lienAn = carte.querySelector('[data-vrt-cta="an"]');
      if (an) {
        var e = eco(fo.mois, an);
        poser(carte, 'an', fmtP(an.prix));
        var ancien = carte.querySelectorAll('[data-vrt-f="ancien"], [data-vrt-f="eco"]');
        for (var k = 0; k < ancien.length; k++) ancien[k].style.display = e ? '' : 'none';
        if (e) { poser(carte, 'ancien', fmtP(an.ancien)); poser(carte, 'eco', e); if (!ecoGlobal) ecoGlobal = e; }
        if (boite) boite.style.display = '';
        if (lienAn) lienAn.style.display = '';
      } else {
        if (boite) boite.style.display = 'none';
        if (lienAn) lienAn.style.display = 'none';
      }
    }
    var glob = document.querySelectorAll('[data-vrt-eco-global]');
    for (var x = 0; x < glob.length; x++) {
      if (ecoGlobal) glob[x].textContent = ecoGlobal; else glob[x].style.display = 'none';
    }
  }

  /* ── LES MENTIONS DE PRIX SE RÉAPPLIQUENT ────────────────────────────────
     Elles étaient posées UNE fois, à l'arrivée des tarifs. Or `rendre()`
     détruit et recrée les nœuds d'une région à chaque changement d'onglet, de
     moyen de paiement ou de filtre : la mention repeinte y redevenait le prix
     figé de la maquette, sans que rien ne le signale. On garde donc les tarifs
     connus et on les repose après chaque rendu. */
  var PRIX_MENTIONS = null;
  /* Au MODULE, pas dans poserFormules : `fmtP` y est une variable locale, et
     l'appeler d'ici lèverait une ReferenceError que `node --check` ne voit pas.
     Même rendu que la maquette : 1 200 → « 1 200 », sans suffixe. */
  function fmtPrix(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function appliquerMentionsPrix(racine) {
    if (!PRIX_MENTIONS) return;
    var mentions = (racine || document).querySelectorAll('[data-vrt-prix]');
    for (var z = 0; z < mentions.length; z++) {
      var pl = PRIX_MENTIONS[mentions[z].getAttribute('data-vrt-prix')];
      if (pl && pl.prix > 0 && pl.actif !== false) mentions[z].textContent = fmtPrix(pl.prix);
    }
  }

  function appliquerPublic(d) {
    var pi = d.publicInfo || {};
    var ec = d.school || {};

    /* ── Téléphone ─────────────────────────────────────────────────────── */
    var tel = pi.contact || ec.tel || '';
    var telC = telCompact((tel.split('/')[0] || '').trim());
    if (telC) {
      var liens = document.querySelectorAll('a[href^="tel:"]');
      for (var i = 0; i < liens.length; i++) {
        liens[i].setAttribute('href', 'tel:' + telC);
        /* On ne réécrit le libellé QUE s'il ressemble à un numéro. Certains
           liens tel: portent un texte (« Appeler le centre ») qu'il serait
           absurde de remplacer par une suite de chiffres. */
        var t = (liens[i].textContent || '').trim();
        if (/^[0-9+()\s.\-]{6,}$/.test(t)) liens[i].textContent = (tel.split('/')[0] || '').trim();
      }
    }

    /* ── WhatsApp ──────────────────────────────────────────────────────── */
    var wa = telCompact(pi.whatsapp || tel).replace(/^\+/, '');
    if (wa) {
      var was = document.querySelectorAll('a[href^="https://wa.me/"]');
      for (var j = 0; j < was.length; j++) {
        var h = was[j].getAttribute('href') || '';
        /* wa.me/?text=… sans numéro est un lien de PARTAGE (« envoyer ce
           passage à un ami ») : il ne désigne pas le centre, on n'y touche pas.
           ⚠️ Le test « indexOf('wa.me/?') === 0 » ne pouvait JAMAIS être vrai :
           l'attribut commence par « https:// ». Il était mort depuis toujours ;
           seule la seconde condition travaillait. */
        if (h.indexOf('wa.me/?') > 0) continue;
        /* Un message PRÉ-REMPLI doit survivre au remplacement du numéro.
           « Demander un devis » ouvrait WhatsApp avec la classe, la formule et
           le quartier déjà écrits ; la réécriture jetait toute la requête et
           le parent tombait sur une conversation vide, à tout retaper.
           On ne remplace donc que la partie NUMÉRO, et on garde la suite. */
        var q = h.indexOf('?');
        was[j].setAttribute('href', 'https://wa.me/' + wa + (q > 0 ? h.slice(q) : ''));
      }
    }

    /* ── E-mail ────────────────────────────────────────────────────────── */
    /* MÊME FILTRE QUE L'APPLICATION (_emailPublic, app.js), 28/10/2026, S3.
       La base porte « www.<boîte personnelle>@gmail.com » : sans filtre, cette
       adresse invalide remplaçait le contact@veritas-school.com de TOUTES les
       pages habillées (/enseignant/, CGV…) — les demandes de code enseignant
       n'arrivaient pas, et la ligne débordait à 360 px. Une adresse non
       valide ou en boîte gratuite ne remplace plus rien : la page garde la
       sienne. */
    var mail = String(pi.email || ec.email || '').trim().replace(/^(www\.)+/i, '');
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(mail)
        || /@(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|aol|icloud|gmx|mail\.ru|yandex)\./i.test(mail)) mail = '';
    if (mail) {
      var ms = document.querySelectorAll('a[href^="mailto:"]');
      for (var k = 0; k < ms.length; k++) {
        var hm = ms[k].getAttribute('href') || '';
        if (hm.indexOf('?subject=') > 0 || hm === 'mailto:') continue;   // lien de partage
        ms[k].setAttribute('href', 'mailto:' + mail);
        var tm = (ms[k].textContent || '').trim();
        if (tm.indexOf('@') > 0) ms[k].textContent = mail;
      }
    }

    /* ── Fentes nommées : data-vrt-pub="chemin.dans.la.reponse" ────────────
       Le moyen le plus simple de brancher un texte de plus : poser
       l'attribut dans la maquette, sans toucher à ce fichier. */
    var fentes = document.querySelectorAll('[data-vrt-pub]');
    for (var m = 0; m < fentes.length; m++) {
      var chemin = fentes[m].getAttribute('data-vrt-pub');
      var v = chemin.split('.').reduce(function (o, c) { return (o && o[c] != null) ? o[c] : null; }, d);
      if (v != null && String(v) !== '') fentes[m].textContent = String(v);
    }

    poserFormules(d.elearning_plans || []);
    poserBandeau(d.tickerItems || []);
    poserClassement(d.jeu || null);
    poserBoutique(d.boutique || []);
    poserChiffres(d.boutiqueChiffres || null);
    poserActivite(d.activite || []);

    /* Surcharges de contenu posees depuis le panneau admin. En DERNIER :
       les fonctions ci-dessus reconstruisent leurs propres regions, et une
       surcharge appliquee avant elles aurait ete effacee sans bruit. */
    if (window.VRT_CMS && d.accueil && !window.VRT_CMS.edition) {
      try { window.VRT_CMS.appliquer(d.accueil); } catch (e) {}
    }
  }


  /* ══════════════════════════════════════════════════════════════════════
     LA BOUTIQUE OBÉIT AU PANNEAU ADMIN
     ──────────────────────────────────────────────────────────────────────
     Même principe que le téléphone et le bandeau plus haut : le HTML
     pré-rendu reste la vérité par défaut — nine titres écrits dans la
     maquette, indexables, lisibles sans JavaScript — et on ne RECOUVRE que
     si le panneau admin a réellement publié un catalogue.

     « Réellement publié » veut dire : au moins un livre coché « visible sur
     la vitrine » dans sa fiche. C'est un opt-in, et il est délibéré : la
     base de production contient un article « TEST — Paiement 100 FCFA » et
     cinq manuels de démonstration hérités du jeu d'essai. Un défaut à
     « tout publier » les aurait mis en devanture à la place des vrais
     cahiers, le jour du déploiement, sans que personne l'ait demandé.

     Rien n'est inventé côté client : les rayons, les étiquettes, les prix,
     la disponibilité viennent de la fiche du livre. Ce que le serveur ne
     dit pas, la carte ne l'affiche pas.
     ══════════════════════════════════════════════════════════════════════ */

  /* Une teinte de fond très claire dérivée de la couleur du livre. Sert de
     fond de couverture pendant le chargement de l'image, et de fond
     permanent aux couvertures composées. */
  function paleur(hex, force) {
    var h = String(hex || '').replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    if (!/^[0-9a-f]{6}$/i.test(h)) return force > .93 ? '#F7F9FD' : '#EEF2FA';
    var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    function m(c) { return Math.round(c + (255 - c) * force); }
    return 'rgb(' + m(r) + ',' + m(g) + ',' + m(b) + ')';
  }

  /* ══ TEINTES ALTERNÉES ═══════════════════════════════════════════════════
     La MAQUETTE alterne : orange brûlé, bleu, sarcelle, violet, framboise —
     une carte se distingue de sa voisine et l'œil accroche le rayon avant le
     titre. Les DONNÉES RÉELLES écrasaient tout : `b.couleur` n'est renseigné
     sur AUCUN livre du catalogue (vérifié : 6/6 à vide), et le repli tenait
     en une seule constante. Neuf cartes alternées au build devenaient donc
     neuf cartes identiques en production — exactement le « tic de cartes
     clonées » que la charte bannit.

     Le repli tourne désormais sur la palette de la maquette. Une couleur
     posée par l'administration reste souveraine : on ne recolore que ce que
     personne n'a choisi. */
  var TEINTES_RAYON = ['#A84200', '#1E499B', '#0E7C86', '#5B4FA8', '#B03A6E'];

  /* Applique la teinte de rang `r` à une carte, avec ses deux fonds dérivés.
     `couvTeinte` suit : une couverture dessinée garderait sinon l'ancienne
     couleur pendant que l'intitulé de rayon en prend une autre. */
  function teindreCarte(c, r) {
    var t = TEINTES_RAYON[((r % TEINTES_RAYON.length) + TEINTES_RAYON.length) % TEINTES_RAYON.length];
    c.teinte = t;
    c.fondA  = paleur(t, .90);
    c.fondB  = paleur(t, .96);
    if (c.couvTeinte) c.couvTeinte = t;
    return c;
  }

  /* ══ NOUVEAUTÉS — D'APRÈS LA DATE DE MISE EN VENTE, ET ELLE SEULE ══════════
     Le badge « Nouveau » et le bandeau « Nouveautés » ne s'écrivent PAS à la
     main : une nouveauté posée à la main se périme sans que personne y pense,
     et la vitrine finit par annoncer « nouveau » un cahier de six mois. Ils
     viennent du champ `ajoute` (AAAA-MM-JJ) que le serveur tire du catalogue,
     lui-même lu dans l'historique du dépôt (tools/dates_catalogue.py) : le jour
     où l'ouvrage est réellement entré en vente.
     Passé le délai, le badge et le bandeau disparaissent seuls. Aucune date,
     ou une date illisible : jamais « nouveau ». On ne fabrique rien.

     ⚠️ QUATORZE JOURS, PAS TRENTE. Toute la boutique est entrée en vente
     entre le 26/08 et le 20/09/2026 : à trente jours, les trente et un
     ouvrages portaient « Nouveau » le 22/09 — et quand tout est nouveau, rien
     ne l'est. Deux semaines isolent ce qui vient VRAIMENT d'arriver. */
  var NOUVEAU_JOURS = 14;
  var NOUVEAUTES_MAX = 8;          // le bandeau en montre huit au plus

  function dateDe(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || ''));
    // Date LOCALE : `new Date('2026-09-20')` serait minuit UTC, donc la veille
    // au soir à l'ouest de Greenwich, et « ajouté le 19 » pour certains.
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }

  function joursDepuis(iso) {
    var d = dateDe(iso);
    if (!d) return Infinity;
    var auj = new Date(); auj.setHours(0, 0, 0, 0);
    return Math.round((auj - d) / 864e5);
  }

  function estNouveau(b) {
    var j = joursDepuis(b && b.ajoute);
    return j >= 0 && j <= NOUVEAU_JOURS;
  }

  /* Une fiche de livre du panneau admin → une carte de la grille.
     Les noms de champs sont ceux du gabarit `manuels` (voir la maquette). */
  function carteDepuisLivre(b, rang) {
    var num = !!b.numerique;
    /* `rang` vient du .map() de poserBoutique. Il donne une alternance dès le
       premier rendu ; afficherManuels() la recalcule ensuite sur le lot
       réellement affiché, pour que deux voisines à l'écran diffèrent même
       après un filtrage par rayon. */
    var autoTeinte = !b.couleur;
    var teinte = b.couleur || TEINTES_RAYON[(rang || 0) % TEINTES_RAYON.length];
    var rupture = !num && b.stock !== null && b.stock !== undefined && b.stock <= 0;

    var c = {
      /* Le livre d'origine voyage avec sa carte. `litter()` ne rend que les
         `{{ m.xxx }}` cités par le gabarit : cette clé n'atteint jamais le
         HTML, mais elle permet de retrouver le PRIX RÉEL au moment du clic,
         au lieu de la constante de 5 000 F que le tunnel appliquait. */
      __src: b,
      /* Vrai tant que l'administration n'a pas choisi de couleur : seules ces
         cartes-là sont recolorées par l'alternance. */
      __autoTeinte: autoTeinte,
      niv: b.cls || '',
      teinte: teinte,
      fondA: paleur(teinte, .90),
      fondB: paleur(teinte, .96),
      /* Rayon choisi par l'admin. À défaut, on ne devine PAS une catégorie
         éditoriale : « Littérature » pour un roman, sinon le fourre-tout
         honnête « Catalogue ». Inventer « Spécial examen » d'après un titre
         rangerait des livres au mauvais rayon sans que personne le voie. */
      categorie: b.rayon || (b.genre === 'roman' ? 'Littérature' : 'Catalogue'),
      /* Priorité : la rupture (on ne vend pas ce qu'on ne livre pas), puis
         l'étiquette choisie par l'administration, puis « Nouveau » si la date
         de mise en vente le dit. */
      etiquette: rupture ? 'Rupture' : (b.etiquette || (estNouveau(b) ? 'Nouveau' : '')),
      etiquetteFond: rupture ? '#8C2F39'
                   : (!b.etiquette && estNouveau(b) ? '#007E11' : '#A84200'),
      titre: b.titre || '',
      type: b.desc || (b.auteur ? 'de ' + b.auteur : ''),
      prix: f(b.prix || 0),
      exos: b.pages ? (b.pages + ' pages' + (b.chaps ? ' · ' + b.chaps + ' chapitres' : '')) : '',
      /* ⚠️ LA CARTE TAISAIT L'ESSAI GRATUIT SUR LES LIVRES NUMÉRIQUES.
         Elle écrivait « lecture en ligne, sans téléchargement » dès que le
         livre était numérique, et ne parlait d'aperçu que pour le PAPIER. Or
         c'est le numérique qui en offre un : « Le Tube digestif » publie
         dix pages gratuites, sa fiche porte bien « Feuilleter un extrait
         gratuit » — et la devanture n'en disait pas un mot. Le visiteur
         devait ouvrir la fiche pour découvrir qu'il pouvait lire avant de
         payer, c'est-à-dire au moment précis où il avait déjà décidé.

         L'essai passe donc en premier, avec son CHIFFRE quand on l'a : « 10
         pages offertes » convainc là où « aperçu disponible » n'engage à
         rien. Le confort de lecture recule en second — il rassure, il ne
         vend pas. */
      mention: (function () {
        var n = Math.max(0, parseInt(b.pagesOffertes || 0, 10) || 0);
        if (n > 0) return n + ' pages offertes avant d’acheter';
        if (b.apercu) return 'extrait gratuit avant d’acheter';
        return num ? 'lecture en ligne, sans téléchargement' : '';
      })(),
      format: num ? 'ebook' : 'papier',
      formatNom: num ? 'E-book' : 'Papier',
      formatCls: num ? 'vbq-fmt-ebook' : 'vbq-fmt-papier'
    };

    /* Le bouton. Un livre numérique s'OUVRE (sa fiche porte l'aperçu
       gratuit) ; un livre papier se COMMANDE ; un livre en rupture n'offre
       ni l'un ni l'autre — on n'envoie personne vers un tunnel de paiement
       pour un article qu'on ne peut pas livrer. */
    /* ⚠️ UN PRODUIT QUI PORTE SA PROPRE PORTE L'EMPORTE.
       Les cahiers interactifs entrent depuis le 30/08 dans le même flux que
       les manuels — une seule devanture, classée par rayon. Mais leur
       parcours d'achat n'est pas celui d'un livre : ils ouvrent un CODE
       D'ACCÈS émis au paiement confirmé, et cela se passe sur leur page
       (livrets/cahier.html), pas dans la fiche « livre » de l'application.
       Sans ce cas, la carte aurait pointé `app.html#livre?id=livret:6e` —
       une fiche qui n'existe pas, puisque le cahier ne vit pas dans
       `DB.books`. Un lien mort au bout d'une devanture unifiée aurait annulé
       tout le bénéfice de l'unification. */
    /* ⚠️ CES TROIS BRANCHES S'EXCLUAIENT, ET AUCUNE NE VENDAIT.
       « Commander » ne s'affichait que sur `c.papier`, c'est-à-dire sur un
       livre NON numérique et non lié. Or les vingt-neuf produits du catalogue
       sont numériques : la devanture entière n'offrait que « Lire en ligne »,
       et le seul chemin vers le paiement passait par un écran qui réclame un
       code d'accès — celui qu'on obtient APRÈS avoir payé. D'où les messages du
       14/09 : « aucun paiement n'est accepté », « on me demande le code ».

       LE BOUTON D'ACHAT DOIT MENER AU TUNNEL QUI SAIT LIVRER, et ils ne se
       valent pas :
         · cahiers et livrets → leur propre page, `?achat=1` (intent `livret`,
           le serveur émet un code d'accès au paiement confirmé) ;
         · livre papier → le panier de la vitrine (intent `cart`), qui est fait
           pour une livraison physique ;
         · livre numérique → sa fiche dans l'application, où l'aperçu gratuit
           précède l'achat (intent `digitalbook`).
       Brancher un cahier sur le panier de la vitrine aurait encaissé 1 500 F
       avec des frais de livraison et n'aurait ouvert AUCUN accès : `cart`
       n'active que les sous-lignes portant leur propre intent, et la vitrine
       n'en envoie aucune. */
    if (b.url) {
      c.lien = b.url;
      c.acheter = b.url + (b.url.indexOf('?') >= 0 ? '&' : '?') + 'achat=1';
    } else if (num) {
      c.lien = 'app.html#livre?id=' + encodeURIComponent(b.id);
      /* La fiche porte l'aperçu gratuit ET le bouton d'achat. « Commander »
         y mène donc aussi — mais avec `achat=1`, qui ouvre le paiement dès
         l'arrivée (cf. le routeur d'ancres d'app.js). Sans ce paramètre, le
         seul livre numérique du catalogue demandait un clic de plus que les
         vingt-huit cahiers : « Commander » puis, sur la fiche, « Payer
         maintenant ». Un parcours à part pour un seul produit. */
      c.acheter = c.lien + '&achat=1';
    } else if (!rupture) {
      c.papier = true;
    }

    /* La couverture, dans le même ordre de préséance que la maquette. */
    if (b.couv) {
      c.couv = b.couv;
    } else if (num || b.genre === 'roman') {
      c.couvRoman = true; c.couvTeinte = teinte;
      c.couvRTitre = b.titre || '';
      c.couvRAut = b.auteur || '';
      c.couvRMention = b.genre === 'roman' ? 'roman' : '';
    } else {
      c.couvCahier = true; c.couvTeinte = teinte;
      /* La ligne du haut porte l'auteur — sauf quand l'auteur EST le centre :
         la couverture signe déjà « Centre VÉRITAS » en bas, et l'afficher
         deux fois sur 300 px de haut fait lire une erreur, pas une marque. */
      c.couvHaut = /v[ée]ritas/i.test(b.auteur || '') ? '' : (b.auteur || '');
      c.couvTitre = b.titre || '';
      c.couvNiv = b.cls || '';
      c.couvRuban = '';           // rien à promettre qui ne soit dans la fiche
    }
    return c;
  }

  /* Les pastilles de filtre, reconstruites d'après le catalogue reçu :
     un rayon sans titre n'apparaît pas, et le format ne s'affiche que si
     les deux existent. Mêmes règles qu'au build — c'est voulu : deux
     logiques de filtrage finiraient par diverger. */
  function filtresDepuisCartes(cartes) {
    var vus = [], i;
    for (i = 0; i < cartes.length; i++) {
      var r = cartes[i].categorie;
      if (r && vus.indexOf(r) < 0) vus.push(r);
    }
    var base = [{ cle: '', nom: 'Tout le catalogue', ico: '#lc-basket' }];
    for (i = 0; i < vus.length; i++) base.push({ cle: vus[i], nom: vus[i], ico: '#lc-book' });
    var papier = false, ebook = false;
    for (i = 0; i < cartes.length; i++) {
      if (cartes[i].format === 'ebook') ebook = true; else papier = true;
    }
    if (papier && ebook) {
      base.push({ cle: '@papier', nom: 'Livres papier', ico: '#lc-shop' });
      base.push({ cle: '@ebook', nom: 'Lecture en ligne', ico: '#lc-bookopen' });
    }
    return base;
  }

  function filtrer(cartes, cle) {
    if (!cle) return cartes;
    if (cle.charAt(0) === '@') {
      var fmt = cle.slice(1);
      return cartes.filter(function (c) { return c.format === fmt; });
    }
    return cartes.filter(function (c) { return c.categorie === cle; });
  }

  /* Retire la devanture et tout ce qui la commente. On vise la SECTION
     entière — cartes, pastilles de filtre et bandeau de chiffres — parce que
     laisser « 9 manuels · à partir de 3 500 F » au-dessus d'une grille vide
     serait un mensonge de plus, pas un de moins.
     `data-vp="boutique"` est la section de la vitrine ; les cartes vivent dans
     les gabarits `manuels`. On masque, on ne supprime pas : un rappel de
     `poserBoutique` avec de vrais livres doit pouvoir tout ramener. */
  function masquerBoutique() {
    var vus = [];
    var sec = document.querySelector('[data-vp="boutique"]');
    if (sec) vus.push(sec);
    var liens = document.querySelectorAll('[data-go="boutique"]');
    for (var i = 0; i < liens.length; i++) vus.push(liens[i]);
    for (var j = 0; j < vus.length; j++) {
      try { vus[j].setAttribute('hidden', ''); vus[j].style.display = 'none'; } catch (e) {}
    }
  }

  /* ── Du bouton cliqué au produit réel ────────────────────────────────────
     Le gabarit des cartes est figé au build : on ne peut pas y ajouter un
     `data-ref` sans reconstruire toute la page. On s'appuie donc sur ce que
     le moteur garantit déjà — `rendre()` pose UN nœud `data-vrt-item` par
     entrée de la liste, dans l'ordre. Le rang du nœud cliqué est donc le rang
     du livre dans le lot affiché.
     `sourcesAffichees` est rempli par `poserBoutique` en même temps que la
     grille : tant qu'il est vide, c'est que la grille montre encore le
     pré-rendu de la maquette, et aucun achat ne doit partir. */
  var sourcesAffichees = [];

  function produitDeLaCarte(btn) {
    if (!btn || !sourcesAffichees.length) return null;
    var cartes = document.querySelectorAll('[data-vrt-item="manuels"]');
    for (var i = 0; i < cartes.length; i++) {
      if (cartes[i] === btn || cartes[i].contains(btn)) {
        var b = sourcesAffichees[i];
        if (!b || !(b.prix > 0)) return null;
        var det = [];
        if (b.cls) det.push(b.cls);
        if (b.pages) det.push(b.pages + ' pages');
        return {
          id: b.id || '', titre: b.titre || '', prix: b.prix,
          detail: det.join(' · '),
          /* Une mention n'est portée que si le flux l'affirme. */
          note: b.apercu ? 'Aperçu gratuit avant achat' : '',
          couv: b.couv || ''
        };
      }
    }
    return null;
  }

  function poserBoutique(livres) {
    /* ⚠️ UN PRODUIT N'OBÉIT PAS À LA MÊME RÈGLE QU'UN NUMÉRO DE TÉLÉPHONE.
       Le principe de cette page est l'amélioration progressive : si l'API ne
       répond pas, on garde les valeurs figées au build. C'est juste pour le
       téléphone du centre — une coupure réseau ne doit pas l'effacer.

       C'est FAUX pour la boutique. Aucun livre ne porte `vitrine:true` en
       production, donc `livres` arrive vide, donc on ne touchait à rien — et
       les quatre cartes de DÉMONSTRATION du build restaient à l'écran :
       « Spécial BEPC », « Spécial Probatoire », « Spécial BAC », « Cahier
       d'exercices 2ⁿᵈᵉ », avec leurs pastilles « BEST-SELLER » et « LE PLUS
       VENDU », leurs comptes d'exercices, leurs prix de 3 500 à 5 000 F, et
       un bouton « Commander » qui ouvre le tunnel de paiement.

       Un visiteur pouvait donc commander et payer un manuel qui n'existe dans
       AUCUN catalogue — ni catalogue_livres.json (un seul livre), ni
       livrets_catalogue.json (quinze cahiers). Le centre aurait encaissé sans
       rien pouvoir livrer.

       Un téléphone périmé est une gêne ; un produit fantôme est une commande
       qu'on ne peut pas honorer. Quand la liste réelle est vide, on RETIRE la
       devanture au lieu de la laisser mentir. */
    if (!livres || !livres.length) { masquerBoutique(); return; }
    if (!G.manuels || !G.filtres) { masquerBoutique(); return; }

    /* À LA UNE : les nouveautés passent en tête, la plus récente d'abord ; le
       reste garde l'ordre du catalogue. Tri STABLE fait à la main — tous les
       navigateurs encore en circulation au Cameroun ne garantissent pas
       celui de `Array.prototype.sort`. */
    var neufs = [], autres = [];
    for (var k = 0; k < livres.length; k++) (estNouveau(livres[k]) ? neufs : autres).push(livres[k]);
    neufs.sort(function (a, b) { return String(b.ajoute).localeCompare(String(a.ajoute)); });
    livres = neufs.concat(autres);
    // Le bandeau est un plus : s'il échoue, la boutique doit s'afficher quand même.
    try { poserNouveautes(neufs); } catch (e) {}

    var cartes = livres.map(carteDepuisLivre);
    var cats = filtresDepuisCartes(cartes);

    /* On réécrit les tableaux pré-calculés au build : le clic sur une
       pastille (f__aller) continue de fonctionner sans le savoir. */
    D.manuels = []; D.filtres = []; D.scal = D.scal || {};
    for (var i = 0; i < cats.length; i++) {
      var lot = filtrer(cartes, cats[i].cle);
      D.manuels.push(lot);
      D.scal['filtre' + i] = { nbManuels: String(lot.length) };
      D.filtres.push(cats.map(function (x, j) {
        return {
          nom: x.nom, ico: x.ico,
          fond: j === i ? '#FFF3E4' : '#fff',
          bord: j === i ? '#A84200' : '#E4E7EF',
          texte: j === i ? '#A84200' : '#4D5163',
          graisse: j === i ? '600' : '400'
        };
      }));
    }

    var actif = Math.min(Math.max(S.filtre || 0, 0), cats.length - 1);
    S.filtre = actif;
    rendre('filtres', D.filtres[actif]);
    afficherManuels(actif);
    poser('nbManuels', String(D.manuels[actif].length));
  }

  /* ══ LE BANDEAU « NOUVEAUTÉS » ═══════════════════════════════════════════
     Au-dessus des rayons : ce qui est entré en vente ces trente derniers
     jours, le plus récent d'abord, avec sa date. C'est ce qui dit, au premier
     coup d'œil, que la boutique VIT — à condition que ce soit vrai : aucun
     titre récent, aucun bandeau. Un « Nouveautés » vide ou recyclé se
     retournerait contre le vendeur.
     Construit en DOM, jamais en innerHTML : les titres viennent du catalogue,
     et un titre avec un chevron n'a pas à devenir du balisage. */
  function poserNouveautes(neufs) {
    var ancien = document.getElementById('vbq-neufs');
    if (ancien && ancien.parentNode) ancien.parentNode.removeChild(ancien);
    if (!neufs || !neufs.length) return;
    var total = neufs.length;
    neufs = neufs.slice(0, NOUVEAUTES_MAX);
    var grille = document.querySelector('[data-vp="boutique"] .vbq-grid');
    var hote = grille && grille.parentNode;
    if (!hote) return;

    if (!document.getElementById('vbq-neufs-css')) {
      var st = document.createElement('style');
      st.id = 'vbq-neufs-css';
      st.textContent =
        /* 18/12/2026 (Jacques) : « trop d'espace en haut, couverture trop
           petite, trop d'encadrés — il faut que ça fonde dans le décor ».
           Plus de boîte orangée autour du bandeau, plus de cadre autour de
           chaque titre : la couverture, agrandie, porte seule la carte. */
        '[data-vp="boutique"] section:has(#vbq-neufs){padding-top:14px!important}'
        + '#vbq-neufs{margin:0 0 26px;padding:0;background:none;border:0}'
        + '#vbq-neufs .vn-h{display:flex;align-items:baseline;gap:4px 12px;flex-wrap:wrap;margin:0 0 12px}'
        + '#vbq-neufs .vn-t{font:700 20px Poppins,sans-serif;color:#001136;margin:0;display:flex;align-items:center;gap:9px}'
        + '#vbq-neufs .vn-p{display:inline-block;width:9px;height:9px;border-radius:50%;background:#007E11;'
        + 'box-shadow:0 0 0 0 rgba(0,126,17,.45);animation:vnP 2.2s ease-out infinite}'
        + '@keyframes vnP{0%{box-shadow:0 0 0 0 rgba(0,126,17,.45)}70%{box-shadow:0 0 0 9px rgba(0,126,17,0)}100%{box-shadow:0 0 0 0 rgba(0,126,17,0)}}'
        + '@media (prefers-reduced-motion:reduce){#vbq-neufs .vn-p{animation:none}}'
        + '#vbq-neufs .vn-s{font:400 13.5px Poppins,sans-serif;color:#6E7385}'
        + '#vbq-neufs .vn-l{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;'
        + 'padding:4px 2px 10px;-webkit-overflow-scrolling:touch;scrollbar-width:thin}'
        + '#vbq-neufs .vn-c{flex:0 0 270px;scroll-snap-align:start;display:flex;gap:14px;align-items:center;'
        + 'background:none;border:0;border-radius:0;padding:0;text-decoration:none;color:inherit;transition:transform .18s}'
        + '#vbq-neufs .vn-c:hover,#vbq-neufs .vn-c:focus-visible{transform:translateY(-2px)}'
        + '#vbq-neufs .vn-i{flex:0 0 96px;height:128px;border-radius:8px;background:#F3E7D8 center/cover no-repeat;'
        + 'box-shadow:0 10px 22px -12px rgba(0,17,54,.45)}'
        + '#vbq-neufs .vn-x{min-width:0;display:flex;flex-direction:column;gap:3px}'
        + '#vbq-neufs .vn-b{align-self:flex-start;font:700 10.5px Poppins,sans-serif;letter-spacing:.5px;text-transform:uppercase;'
        + 'color:#007E11;background:none;padding:0}'
        + '#vbq-neufs .vn-n{font:600 14.5px/1.3 Poppins,sans-serif;color:#001136;display:-webkit-box;-webkit-line-clamp:3;'
        + '-webkit-box-orient:vertical;overflow:hidden}'
        + '#vbq-neufs .vn-d{font:400 12px Poppins,sans-serif;color:#6E7385}'
        + '#vbq-neufs .vn-m{font:700 14px Poppins,sans-serif;color:#A84200}'
        + '@media (max-width:620px){#vbq-neufs .vn-c{flex-basis:82%}}';
      document.head.appendChild(st);
    }

    var bloc = document.createElement('section');
    bloc.id = 'vbq-neufs';
    bloc.setAttribute('aria-labelledby', 'vbq-neufs-t');
    var h = document.createElement('div'); h.className = 'vn-h';
    var t = document.createElement('h2'); t.className = 'vn-t'; t.id = 'vbq-neufs-t';
    var p = document.createElement('span'); p.className = 'vn-p'; p.setAttribute('aria-hidden', 'true');
    t.appendChild(p); t.appendChild(document.createTextNode('Nouveautés'));
    var s = document.createElement('span'); s.className = 'vn-s';
    s.textContent = total + (total > 1 ? ' titres entrés' : ' titre entré')
      + ' en boutique ces ' + NOUVEAU_JOURS + ' derniers jours';
    h.appendChild(t); h.appendChild(s); bloc.appendChild(h);

    var liste = document.createElement('div'); liste.className = 'vn-l';
    for (var i = 0; i < neufs.length; i++) {
      var b = neufs[i], c = carteDepuisLivre(b, i);
      var a = document.createElement('a');
      a.className = 'vn-c';
      a.href = c.lien || c.acheter || '#boutique';
      var img = document.createElement('span'); img.className = 'vn-i';
      // La VIGNETTE (460 px) plutôt que la couverture pleine : le bandeau en
      // affiche une dizaine, et la page se charge souvent en 3G.
      var couv = String(b.couv || '');
      if (couv) img.style.backgroundImage = 'url("' + couv.replace(/(\/livret_[a-z0-9-]+)\.jpg(\?|$)/, '$1_v.jpg$2').replace(/"/g, '') + '")';
      var x = document.createElement('span'); x.className = 'vn-x';
      var bd = document.createElement('span'); bd.className = 'vn-b';
      var j = joursDepuis(b.ajoute);
      bd.textContent = j === 0 ? 'Aujourd’hui' : (j === 1 ? 'Hier' : 'Nouveau');
      var n = document.createElement('span'); n.className = 'vn-n'; n.textContent = b.titre || '';
      var d = document.createElement('span'); d.className = 'vn-d';
      var dd = dateDe(b.ajoute);
      d.textContent = 'En boutique depuis le ' + (dd ? dd.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) : '');
      var pr = document.createElement('span'); pr.className = 'vn-m'; pr.textContent = b.prix > 0 ? f(b.prix) : '';
      x.appendChild(bd); x.appendChild(n); x.appendChild(d); if (b.prix > 0) x.appendChild(pr);
      a.appendChild(img); a.appendChild(x);
      liste.appendChild(a);
    }
    bloc.appendChild(liste);

    // Avant la barre des rayons : c'est la première chose qu'on voit.
    var barre = hote.firstElementChild;
    hote.insertBefore(bloc, barre && barre !== grille ? barre : grille);
  }

  /* Le SEUL endroit qui dessine la grille. Il tient `sourcesAffichees` à jour
     dans le même geste : une grille redessinée sans ses sources laisserait
     `produitDeLaCarte` lire le rang d'une carte dans le lot précédent — et
     donc facturer le prix du voisin. Changer de rayon suffisait à décaler
     tout le tableau. */
  function afficherManuels(i) {
    var lot = (D.manuels && D.manuels[i]) || null;
    if (!lot) { sourcesAffichees = []; return; }

    /* L'alternance se rejoue sur le lot RÉELLEMENT AFFICHÉ, pas sur le
       catalogue entier. Un filtre par rayon prélève un sous-ensemble : teinté
       au rang global, « Littérature » pouvait sortir quatre cartes de la même
       couleur d'affilée — l'alternance existait dans les données et ne se
       voyait pas à l'écran. Les lots partagent leurs objets de carte, d'où la
       teinture juste avant `rendre` plutôt qu'une fois pour toutes. */
    for (var r = 0; r < lot.length; r++) {
      if (lot[r] && lot[r].__autoTeinte) teindreCarte(lot[r], r);
    }

    rendre('manuels', lot);
    sourcesAffichees = lot.map(function (c) { return c.__src || null; });
  }

  /* Les chiffres du bandeau. Le build en pose déjà de VRAIS (comptés sur le
     catalogue de la maquette) ; l'admin les remplace dès qu'il publie le
     sien. Zéro n'écrase jamais : un catalogue vide côté serveur doit laisser
     la page telle qu'elle est, pas afficher « 0 titres au catalogue ». */
  function poserChiffres(ch) {
    if (!ch) return;
    if (ch.titres > 0) {
      var t = document.querySelector('[data-vrt-nb="titres"]');
      if (t) t.textContent = String(ch.titres);
    }
    if (ch.prixMoyen > 0) {
      var p = document.querySelector('[data-vrt-nb="prixMoyen"]');
      if (p) p.textContent = f(Math.round(ch.prixMoyen / 100) * 100);
    }
  }

  /* ══════════════════════════════════════════════════════════════════════
     PREUVE SOCIALE — DES VENTES RÉELLES, OU RIEN
     ──────────────────────────────────────────────────────────────────────
     Les bulles « Cécile F. — Bafoussam vient d'acheter un livre, il y a
     1 h » sont efficaces pour une raison précise : le visiteur les croit.
     Elles ne valent donc que si elles sont vraies. Celles-ci sont
     alimentées par api/public_data.php, qui ne remonte que des commandes au
     statut PAYÉ — jamais une intention d'achat, jamais un exemple.

     Conséquence assumée : tant que la base ne contient aucune vente,
     AUCUNE bulle ne s'affiche. C'est la même règle que le podium du
     panneau « Apprendre en jouant » et que les taux de réussite : le trou
     doit se voir comme un trou.

     Le cycle s'arrête après un passage complet. Une boucle infinie finit
     par montrer deux fois la même vente au même visiteur — et c'est
     exactement à ce moment-là qu'il comprend que c'est un décor.
     ══════════════════════════════════════════════════════════════════════ */

  function ilYA(ts) {
    var s = Math.max(0, Math.floor(Date.now() / 1000) - (ts || 0));
    if (s < 90) return "à l'instant";
    var m = Math.round(s / 60);       if (m < 60) return 'il y a ' + m + ' min';
    var h = Math.round(s / 3600);     if (h < 24) return 'il y a ' + h + ' h';
    var j = Math.round(s / 86400);    if (j < 7)  return 'il y a ' + j + ' j';
    var sem = Math.round(s / 604800);
    return 'il y a ' + sem + ' semaine' + (sem > 1 ? 's' : '');
  }

  function poserActivite(liste) {
    if (!liste || !liste.length) return;            // base vide : rien, jamais
    if (document.getElementById('vrtVente')) return;

    var boite = document.createElement('div');
    boite.id = 'vrtVente';
    boite.className = 'vrt-vente';
    boite.setAttribute('role', 'status');
    boite.setAttribute('aria-live', 'polite');
    boite.hidden = true;
    document.body.appendChild(boite);

    var i = 0, minuteur = null;
    var doux = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function echapper(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function fermer() {
      boite.classList.remove('on');
      if (minuteur) { clearTimeout(minuteur); minuteur = null; }
      setTimeout(function () { boite.hidden = true; }, doux ? 0 : 320);
    }

    function suivante() {
      if (i >= liste.length) { fermer(); return; }   // un seul passage
      var v = liste[i++];
      var qui = v.qui || 'Un parent';
      var ou = v.ou ? ' — ' + echapper(v.ou) : '';
      var quoi = v.quoi ? '<b>' + echapper(v.quoi) + '</b>' : 'un ouvrage du catalogue';
      boite.innerHTML =
        '<span class="vrt-vente-ic" aria-hidden="true">'
        + '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><use href="#lc-basket"></use></svg>'
        + '</span>'
        + '<span class="vrt-vente-tx">'
        +   '<b class="vrt-vente-qui">' + echapper(qui) + ou + '</b>'
        +   '<span class="vrt-vente-quoi">vient de commander ' + quoi + '</span>'
        +   '<small class="vrt-vente-quand">' + echapper(ilYA(v.quand)) + '</small>'
        + '</span>'
        + '<button type="button" class="vrt-vente-x" aria-label="Masquer">&times;</button>';
      boite.querySelector('.vrt-vente-x').onclick = function () { i = liste.length; fermer(); };
      boite.hidden = false;
      requestAnimationFrame(function () { boite.classList.add('on'); });
      minuteur = setTimeout(function () {
        boite.classList.remove('on');
        minuteur = setTimeout(suivante, 4200);
      }, 6500);
    }

    // Jamais dès l'arrivée : une bulle qui saute à la figure avant que la
    // page soit lue est perçue comme une publicité, pas comme une preuve.
    setTimeout(suivante, 9000);
  }

  /* ── Tableau d'honneur du panneau « Apprendre en jouant » ───────────────
     Le podium de la maquette était FICTIF : « Terminale A4 · Douala — 2 480
     pts » était écrit en dur. On ne remplace pas un faux classement par un
     autre : tant qu'aucun score réel n'est enregistré, le bloc est retiré et
     seule demeure l'invitation à jouer — qui stimule autant, sans rien
     affirmer. Dès les premiers points, il apparaît de lui-même, sans
     redéploiement.

     Le classement est agrégé par CLASSE côté serveur, jamais par élève : il
     est public, et nommer un mineur avec son score n'a pas à l'être. */
  function poserClassement(jeu) {
    var hote = document.getElementById('vrtPodium');
    var liste = (jeu && jeu.classement) ? jeu.classement : [];

    if (!liste.length) { if (hote) hote.hidden = true; return; }
    if (!hote) return;

    var med = ['#C9A227', '#9AA3B8', '#B0764A'];
    var html = '';
    for (var i = 0; i < liste.length; i++) {
      var l = liste[i];
      html += '<li class="vpod-l">'
        + '<span class="vpod-r" style="background:' + (med[i] || '#9AA3B8') + '">' + (l.rang || (i + 1)) + '</span>'
        + '<span class="vpod-n">' + txt(l.libelle) + '</span>'
        + '<span class="vpod-p">' + txt(nombre(l.pts)) + ' pts</span></li>';
    }
    var ol = hote.querySelector('.vpod-list');
    if (ol) ol.innerHTML = html;
    hote.hidden = false;
  }

  /* Échappement : ces libellés viennent de la base, donc d'une saisie. On ne
     construit jamais de HTML avec une chaîne non filtrée. */
  function txt(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function nombre(n) {
    return (parseInt(n, 10) || 0).toLocaleString('fr-FR').replace(/ | /g, ' ');
  }

  /* ── Bandeau d'annonces ────────────────────────────────────────────────
     L'admin gère ces messages depuis « Bandeau défilant » ; ils n'étaient
     affichés NULLE PART sur l'accueil. On crée la barre à la demande : s'il
     n'y a aucun message, aucun élément n'est inséré — une barre vide est
     pire que pas de barre, elle donne l'impression d'un site en panne. */
  function poserBandeau(items) {
    var vus = [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var txt = (typeof it === 'string') ? it : (it && (it.texte || it.text || it.msg || it.titre) || '');
      var actif = (typeof it === 'object' && it && it.actif === false) ? false : true;
      if (txt && actif) vus.push(String(txt));
    }
    var barre = document.getElementById('vrtAnnonce');
    if (!vus.length) { if (barre) barre.parentNode.removeChild(barre); return; }

    if (!barre) {
      barre = document.createElement('div');
      barre.id = 'vrtAnnonce';
      barre.setAttribute('role', 'status');
      barre.className = 'vann';
      var hote = document.querySelector('header') || document.body;
      if (hote.parentNode && hote.nextSibling) hote.parentNode.insertBefore(barre, hote.nextSibling);
      else document.body.insertBefore(barre, document.body.firstChild);
    }
    barre.innerHTML = '<span class="vann-p" aria-hidden="true">'
      + '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">'
      + '<path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg></span>'
      + '<span class="vann-x"></span>';
    var zone = barre.querySelector('.vann-x');
    var n = 0;
    var montrer = function () {
      zone.textContent = vus[n % vus.length];
      /* Relancer l'animation : retirer puis reposer la classe ne suffit pas,
         le navigateur regroupe les deux dans le même cycle de style. */
      zone.style.animation = 'none';
      void zone.offsetWidth;
      zone.style.animation = '';
      n++;
    };
    montrer();
    if (vus.length > 1) {
      clearInterval(window._vrtAnnInt);
      window._vrtAnnInt = setInterval(montrer, 5200);
    }
  }

  /* ══════════════════════════════════════════════════════════════════════
     L'EXTRAIT DU JOUR CHANGE VRAIMENT DE JOUR
     ──────────────────────────────────────────────────────────────────────
     Constat de Jacques : « depuis que c'est en ligne, rien n'a changé ».
     C'était exact, et pour deux raisons distinctes :

       1. la DATE (« Extrait du 15 août ») est calculée par le transpileur au
          moment de la construction. Elle se fige donc au jour du déploiement
          et ne repart qu'au déploiement suivant ;
       2. le PASSAGE vient de la maquette : un extrait unique du Tube Digestif,
          écrit en dur, en français et en anglais.

     L'application possède pourtant depuis longtemps un vrai moteur de passage
     du jour (app.js, _pdjLoad) branché sur api/rag.php?src=oeuvres&daily=1 —
     l'index des œuvres au programme, tirage DÉTERMINISTE par jour de l'année,
     donc le même extrait pour tout le monde le même jour. La vitrine ne le
     lisait pas. On la branche sur cette source-là, pas sur une nouvelle.

     Principe inchangé (voir chargerPublic) : AMÉLIORATION PROGRESSIVE. Le
     passage de la maquette RESTE dans le HTML — la page est complète, juste et
     indexable sans JavaScript, et une coupure réseau ne vide pas l'encart. Le
     serveur ne fait que le recouvrir.

     La bascule Français / English DISPARAÎT quand le serveur répond, et ce
     n'est pas un oubli : le corpus ne sert que du français, garder le bouton
     promettrait une traduction qui n'existe pas.

     Le décryptage, lui, est RÉÉCRIT par Ambassa pour le passage du jour (voir
     chargerDecryptage). C'était le seul choix honnête : celui de la maquette
     commente Le Tube Digestif, l'afficher sous un autre extrait publierait une
     analyse fausse sous le nom d'un enseignant. Le masquer laissait un blanc ;
     le faire écrire par le tuteur rend l'encart entier vivant.
     ══════════════════════════════════════════════════════════════════════ */

  var PDJ = null;            // passage servi par le serveur ; null = maquette

  function jourDeLAnnee() {
    var d = new Date();
    return Math.floor((d - new Date(d.getFullYear(), 0, 1)) / 86400000);
  }

  function motsDe(t) { return String(t || '').trim().split(/\s+/).filter(Boolean).length; }

  /* Nettoyage repris MOT POUR MOT de app.js (_pdjCleanExtract) : ce n'est pas
     de la duplication gratuite, c'est la même règle appliquée à la même source.
     Elle porte une correction née en production — un extrait qui commence en
     cours de phrase est recadré sur la phrase suivante, MAIS si ce recadrage
     ampute le texte on garde l'original et on marque l'entrée par « […] ».
     Sans ce garde-fou, un passage sans point interne se réduisait à son dernier
     mot. Le texte de l'auteur reste mot pour mot dans tous les cas. */
  function nettoyerExtrait(txt, maxLen) {
    /* Les SAUTS DE LIGNE sont du texte, pas de la mise en forme : dans un
       roman comme au théâtre, ils portent les répliques. Un « \s+ → ' ' »
       appliqué ici recollait tout un dialogue en un seul paragraphe —
         « Elle a pas pu partir toute seule. - Ça que non ! elle n'a pas de
           pieds ! - À moins que quelqu'un l'ait chipée ! »
       alors que Calixthe Beyala a écrit une réplique par ligne. On ne réduit
       donc que les espaces HORIZONTAUX, et l'affichage rend les retours
       (white-space:pre-line, posé par poserTexte). */
    txt = String(txt || '')
      .replace(/^[﻿«»"'\s]+|[«»"'\s]+$/g, '')
      .replace(/\r\n?/g, '\n')
      .replace(/[ \t ]+/g, ' ')
      .replace(/ *\n */g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
    if (!txt) return '';
    if (!/^[A-ZÀ-ÖØ-Þ«—0-9]/.test(txt)) {
      var origine = txt;
      var m = txt.match(/[.!?…][»"')\s]*\s([A-ZÀ-ÖØ-Þ«—])/);
      if (m) txt = txt.slice(txt.indexOf(m[0]) + m[0].length - 1).trim();
      else { var cm = txt.search(/[A-ZÀ-ÖØ-Þ«—]/); if (cm > 0) txt = txt.slice(cm).trim(); }
      if (motsDe(txt) < 70 || txt.length < origine.length * 0.6) txt = '[…] ' + origine;
    }
    maxLen = maxLen || 620;
    if (txt.length > maxLen) {
      var cut = txt.slice(0, maxLen);
      var e = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '),
                       cut.lastIndexOf('… '), cut.lastIndexOf('.»'), cut.lastIndexOf('!»'), cut.lastIndexOf('?»'));
      txt = (e > maxLen * 0.5) ? txt.slice(0, e + 1).trim() : (cut.trim() + '…');
    }
    return txt;
  }

  /* Le cadre attend DEUX paragraphes (19 px puis 15,5 px). On coupe sur une
     frontière de phrase proche du milieu ; sans point exploitable, tout part
     dans le premier et le second reste vide — jamais une phrase tranchée. */
  function couperEnDeux(txt) {
    var cible = Math.floor(txt.length * 0.58), meilleur = -1;
    var re = /[.!?…][»"')]*\s/g, m;
    while ((m = re.exec(txt)) !== null) {
      var fin = m.index + m[0].length;
      if (fin >= txt.length - 20) break;
      if (meilleur < 0 || Math.abs(fin - cible) < Math.abs(meilleur - cible)) meilleur = fin;
    }
    if (meilleur < 40) return [txt, ''];
    return [txt.slice(0, meilleur).trim(), txt.slice(meilleur).trim()];
  }

  /* Titres du corpus : ce sont des noms de FICHIERS indexés. Même toilette que
     dans l'application (_pdjCleanTitle) — extension, mentions de bibliothèque
     et pseudonymes en @ n'ont rien à faire sous une citation. */
  function titrePropre(t) {
    t = String(t || '').replace(/\.(docx|epub|pdf|txt|md|html?)$/i, '');
    t = t.split(/\s--\s/)[0];
    t = t.replace(/@\w+/g, '').replace(/\((Z-Library|best)\)/gi, '').replace(/\s*\(\s*\)\s*/g, ' ');
    return t.replace(/\s{2,}/g, ' ').trim();
  }

  /* « Œuvre au programme MINESEC » et « Anonyme » sont des étiquettes de
     l'index, pas des auteurs. On ne les fait pas passer pour une signature. */
  function auteurPropre(a) {
    a = String(a || '').trim();
    if (!a || a === 'Anonyme' || a.indexOf('programme') >= 0) return '';
    return a;
  }

  /* Réécrit UN paramètre d'URL sans toucher aux autres. Les liens de partage
     portent le passage encodé dans text= ou body= : ils doivent désigner
     l'extrait réellement affiché, sans quoi le destinataire reçoit un texte
     qu'il ne retrouvera nulle part sur la page. */
  function remplacerParam(url, cle, valeur) {
    var re = new RegExp('([?&]' + cle + '=)[^&]*');
    return re.test(url) ? url.replace(re, '$1' + encodeURIComponent(valeur)) : url;
  }

  /* ── CE QUI CIRCULE DOIT RAMENER ────────────────────────────────────────
     Le passage partagé ne portait que « Passage du jour · VÉRITAS ». Or son
     usage réel, c'est le groupe WhatsApp de parents ou d'élèves : il y
     voyageait sans aucune adresse. Le meilleur contenu gratuit de la vitrine
     circulait donc en ne ramenant personne, et celui qui le recevait n'avait
     aucun moyen de remonter à la source — ni de lire la suite.

     Un seul constructeur, pour que la copie et les quatre boutons de partage
     ne puissent pas diverger : c'est exactement ainsi que le titre et l'auteur
     s'étaient désynchronisés quand l'extrait s'est mis à tourner.

     Facebook reste à part, et c'est voulu : il ne transporte qu'une URL (`u=`)
     dont il compose lui-même l'aperçu — y glisser le texte le casserait. Il
     porte donc déjà le lien, par construction. */
  function lienSite() {
    try {
      var o = String(location.origin || '');
      if (o.indexOf('http') === 0) return o + '/';
    } catch (e) {}
    return 'https://veritas-school.com/';   // ouvert en file://, ou origine illisible
  }

  function passageAPartager() {
    var corps, signature;
    if (PDJ) {
      corps = PDJ.texte || '';
      signature = (PDJ.titre || '') + (PDJ.auteur ? ', ' + PDJ.auteur : '');
    } else {
      /* Repli de maquette : le passage figé au build, tant que le serveur n'a
         pas répondu. Il se partage comme l'autre — sinon le lien manquerait
         précisément aux visiteurs des connexions les plus lentes. */
      var sc = (D.scal && D.scal[S.langue]) || {};
      corps = ((sc.passage1 || '') + ' ' + (sc.passage2 || '')).trim();
      signature = 'Le Tube Digestif, Alobwed’Epie';
    }
    /* COURTE CITATION (contre-expertise du 28/10/2026, S4). Le passage
       entier partait dans le message : illisible dans une conversation, et
       la reproduction d'un long extrait d'œuvre sous droits. On garde
       l'amorce (160 signes au plus, coupés sur un mot) ; la suite se lit
       sur la page, que le lien ouvre. */
    corps = String(corps || '').replace(/\s+/g, ' ').trim();
    if (corps.length > 160) {
      var coupe = corps.slice(0, 160);
      var esp = coupe.lastIndexOf(' ');
      corps = (esp > 100 ? coupe.slice(0, esp) : coupe).replace(/[\s,;:.—–-]+$/, '') + '…';
    }
    return '« ' + corps + ' »\n— ' + signature
         + '\nPassage du jour · VÉRITAS\n' + lienSite();
  }

  function majPartages(citation) {
    if (citation === undefined) citation = passageAPartager();
    var liens = document.querySelectorAll('[data-vrt-item="partages"]');
    for (var i = 0; i < liens.length; i++) {
      var h = liens[i].getAttribute('href') || '';
      /* Le partage Facebook ne transporte qu'une URL (u=) : le réseau compose
         lui-même son aperçu. Rien à réécrire, et surtout pas l'adresse. */
      if (h.indexOf('facebook.com/sharer') >= 0) continue;
      h = remplacerParam(h, 'text', citation);
      h = remplacerParam(h, 'body', citation);
      liens[i].setAttribute('href', h);
    }
  }

  /* Comme poser(), mais le texte GARDE ses retours à la ligne. Les styles de
     l'encart sont écrits en ligne dans la page (elle est pré-rendue) : on pose
     donc white-space ici plutôt que d'ajouter une feuille pour un mot-clé. */
  function poserTexte(nom, valeur) {
    var el = document.querySelector('[data-vrt-val="' + nom + '"]');
    if (!el) return;
    el.textContent = valeur;
    el.style.whiteSpace = 'pre-line';
  }

  /* ── La couverture répétait ce que la citation venait de dire ────────────
     À droite du passage, le panneau d'œuvre affichait la couverture avec le
     titre dessus, puis le titre en dessous, puis « Œuvre au programme » — et
     la citation, elle, portait déjà ce même titre et sa mention. Quatre fois
     la même information sur un seul écran.
     On retire la colonne de couverture SEULEMENT. Le badge de niveau, les
     arguments (« Résumé par chapitre », « Fiches personnages »…) et le bouton
     d'étude restent : eux ne répètent rien. */
  function masquerCouverture() {
    var nom = document.querySelector('[data-vrt-val="couvNom"]');
    var lab = document.querySelector('[data-vrt-val="couvLabel"]');
    if (!nom || !lab) return;
    var e = nom.parentElement;
    while (e && !e.contains(lab)) { e = e.parentElement; }
    /* Garde-fou : si la maquette change et que le premier ancêtre commun
       devient l'encart entier, on ne masque rien plutôt que d'effacer la
       moitié de l'écran. La couverture tient dans ~300 px de haut. */
    if (e && e.getBoundingClientRect().height < 420) { e.hidden = true; }
  }

  function appliquerPassage(p) {
    var txt = nettoyerExtrait(p.extrait, 620);
    var titre = titrePropre(p.titre);
    var auteur = auteurPropre(p.auteur);
    /* Plancher identique à celui de l'application : sous 70 mots, ce n'est plus
       un passage, c'est une bribe. On garde alors celui de la maquette. */
    if (!titre || motsDe(txt) < 70) return;

    var duo = couperEnDeux(txt);
    poserTexte('passage1', duo[0]);
    poserTexte('passage2', duo[1]);

    /* ── Un seul extrait, une seule taille ────────────────────────────────
       La maquette prévoyait deux paragraphes hiérarchisés : une accroche en
       19 px, un commentaire en 15,5 px, et deux bruns différents. Le cadre
       sert désormais UN extrait continu, simplement coupé en deux pour tenir
       la place — la phrase qui suit le point n'a aucune raison d'être plus
       petite et plus pâle que celle qui précède. À l'écran, cela se lit comme
       deux textes différents, dont le second serait une note de bas de page.
       Le second bloc adopte donc la taille, l'interligne et l'encre du
       premier. */
    var a = document.querySelector('[data-vrt-val="passage1"]');
    var b = document.querySelector('[data-vrt-val="passage2"]');
    if (a && b && duo[1]) {
      var sa = getComputedStyle(a);
      b.style.fontSize = sa.fontSize;
      b.style.lineHeight = sa.lineHeight;
      b.style.color = sa.color;
    }

    /* La SIGNATURE d'abord, le titre en dessous. L'index range les 115 œuvres
       sous « Œuvre au programme MINESEC » — une étiquette de collection : la
       ligne d'auteur affichait donc le titre, et un extrait d'Assèze
       l'Africaine ne portait le nom de Calixthe Beyala nulle part. Le serveur
       tient désormais la vraie signature (api/_oeuvres_auteurs.php) ; quand
       elle n'est pas établie, on retombe sur le titre seul plutôt que
       d'inventer un nom. */
    poser('passageAuteur', auteur || titre);
    poser('passageSource', auteur ? titre : 'Œuvre au programme MINESEC');
    masquerCouverture();

    /* La couverture perd sa mention « Étude d'œuvre … VÉRITAS » : le centre
       publie un cahier d'étude pour quatre œuvres, pas pour les cent seize du
       corpus. Annoncer le contraire vendrait un produit qui n'existe pas. */
    poser('couvLabel', 'Œuvre au programme');
    poser('couvTitre', titre);
    poser('couvAuteur', auteur);
    poser('couvClasse', 'Programme MINESEC');
    poser('couvNom', titre);
    poser('couvSous', auteur ? auteur + ' · œuvre au programme' : 'Œuvre au programme');

    var zl = document.querySelector('[data-vrt-zone="langue"]');
    if (zl) zl.hidden = true;

    PDJ = { texte: txt, titre: titre, auteur: auteur };
    majPartages();          // compose depuis PDJ, lien du site compris
    chargerDecryptage(PDJ);
  }

  /* ── Le décryptage du jour, écrit par Ambassa ───────────────────────────
     Même appel que l'application (app.js, _pdjLoadExpl) : même prompt, même
     clé `shared:'pdj'`. Ce dernier point est l'essentiel — le serveur génère
     l'analyse UNE FOIS PAR JOUR et la sert à tout le monde SANS décompter le
     moindre quota. Mettre une IA sur une page publique sans cette clé, c'est
     un appel payant par visiteur ; avec elle, c'est un appel par jour.

     Trois précautions reprises de l'application, chacune née d'une panne :
       · cache localStorage par JOUR + titre — on ne rappelle pas le serveur à
         chaque navigation interne ;
       · délai maximal de 22 s (AbortController) : la chaîne IA peut enchaîner
         plusieurs moteurs, l'encart ne doit pas rester en attente indéfinie ;
       · les nœuds sont RE-CHERCHÉS dans les callbacks, jamais capturés avant
         l'appel — écrire dans un nœud détaché n'affiche rien.
     Si l'IA ne répond pas, le bloc se retire : mieux vaut pas d'analyse qu'une
     analyse qui ne parle pas du texte affiché. */
  function chargerDecryptage(p) {
    var zone = document.querySelector('[data-vrt-zone="decryptage"]');
    var cible = document.querySelector('[data-vrt-val="decryptage"]');
    if (!zone || !cible) return;

    var cle = 'vrt_vit_pdj_' + new Date().toISOString().slice(0, 10) + '_'
            + String(p.titre || '').replace(/[^a-z0-9]/gi, '').slice(0, 30);
    try {
      var garde = localStorage.getItem(cle);
      if (garde) { cible.textContent = garde; return; }
    } catch (e) {}

    var base = apiBase();
    if (!base) { zone.hidden = true; return; }

    cible.textContent = 'Le Professeur Ambassa relit ce passage…';

    var ac = ('AbortController' in window) ? new AbortController() : null;
    var fini = false;
    var poserTexte = function (t) {
      if (fini) return; fini = true;
      var z = document.querySelector('[data-vrt-zone="decryptage"]');
      var c = document.querySelector('[data-vrt-val="decryptage"]');
      if (!z || !c) return;
      if (t) { c.textContent = t; try { localStorage.setItem(cle, t); } catch (e) {} }
      else { z.hidden = true; }
    };
    var minuteur = setTimeout(function () { try { ac && ac.abort(); } catch (e) {} poserTexte(''); }, 22000);

    fetch(base + '/ia_proxy.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'omit',
      signal: ac ? ac.signal : undefined,
      body: JSON.stringify({
        prompt: 'Passage de l\'œuvre "' + p.titre + '"' + (p.auteur ? ' de ' + p.auteur : '')
              + ' (programme MINESEC camerounais) :\n« ' + p.texte.substring(0, 700) + ' »\n\n'
              + 'Écris une MINI-ANALYSE de 2 ou 3 phrases, au ton IRONIQUE, RÉALISTE, COMIQUE et '
              + 'DIDACTIQUE (un prof drôle, mordant et lucide qui adore son texte et le ramène au réel) : '
              + 'fais comprendre ce qui se joue, situe brièvement le moment ou la partie dans l\'œuvre '
              + 'UNIQUEMENT si tu en es sûr (sinon n\'invente AUCUN numéro de chapitre), et TERMINE par '
              + 'une question taquine qui donne furieusement envie de lire la suite. '
              /* ── Le décryptage reste LITTÉRAIRE (27/08/2026) ──────────────
                 Sur un extrait du « Rêve du pêcheur » de Hemley Boum, l'analyse
                 publiée en page d'accueil commentait « l'art subtil de la
                 "vérité officielle" à la camerounaise », un commandant de
                 gendarmerie « d'une délicatesse de bulldozer », une justice qui
                 « a pris la tangente », et mettait « bonne gouvernance » entre
                 guillemets ironiques.
                 Ce n'est pas un dérapage du moteur : c'est ce que la consigne
                 juste au-dessus DEMANDE — « mordant et lucide qui […] le ramène
                 au réel ». Or ce texte change chaque matin, personne ne le relit
                 avant publication, et un centre scolaire qui dépend d'agréments
                 publiait ainsi, sans le savoir, un commentaire sur les forces de
                 l'ordre de son propre pays.
                 On garde le ton — c'est lui qui fait lire l'encart — et on borne
                 le SUJET. Les deux copies du prompt (ici et app.js,
                 _pdjLoadExpl) portent la même garde : n'en corriger qu'une
                 laisserait la page d'accueil exposée. */
              + 'Restreins-toi STRICTEMENT au littéraire : ce que l\'auteur fabrique, les procédés, '
              + 'les personnages, la situation, le style, l\'enjeu du passage. N\'écris RIEN sur '
              + 'l\'actualité, la politique, le gouvernement, l\'administration, la police, la '
              + 'gendarmerie, la justice, la corruption ni sur une personnalité réelle — même si le '
              + 'texte y fait allusion, et même pour plaisanter : commente l\'ÉCRITURE, jamais le pays. '
              + 'Aucun spoiler. '
              + 'Réponds en FRANÇAIS.',
        sysPrompt: 'Tu es le Professeur Ambassa : prof de français camerounais drôle, ironique, '
                 + 'cultivé, jamais ennuyeux. Tu parles de LITTÉRATURE et de rien d\'autre : jamais '
                 + 'de politique, d\'actualité, d\'institutions ni de personnes réelles. '
                 + 'Tu réponds TOUJOURS en français.',
        userId: 'pdj', plan: 'anon', shared: 'pdj'
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (d) { clearTimeout(minuteur); poserTexte((d && d.text) ? String(d.text).trim() : ''); })
      .catch(function () { clearTimeout(minuteur); poserTexte(''); });
  }

  function chargerPassageDuJour() {
    /* La date ne dépend d'aucun serveur : on la corrige TOUJOURS, y compris
       hors ligne. À elle seule elle règle le « rien n'a changé » le plus
       visible — l'encart affichait la date du dernier déploiement. */
    poser('dateDuJour', new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }));

    /* Le doublon de couverture part TOUJOURS, serveur joignable ou non : sinon
       un visiteur hors ligne garderait la couverture figée de la maquette
       (Le Tube Digestif) à côté d'une citation qui parle d'autre chose. */
    masquerCouverture();

    var base = apiBase();
    if (!base) return;                      // ouvert en file:// : pas d'API

    /* Le jour de l'année voyage dans l'URL comme CLÉ DE CACHE : les réponses
       sont servies avec une longue durée de vie, et sans lui un visiteur de
       retour relirait celle de la veille. Le serveur, lui, tire sur sa propre
       date — le paramètre ne décide de rien. */
    fetch(base + '/rag.php?src=oeuvres&daily=1&j=' + jourDeLAnnee(), { credentials: 'omit' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.ok || !d.passages || !d.passages.length) return;
        appliquerPassage(d.passages[0] || {});
      })
      .catch(function () { /* hors ligne : l'encart garde le passage du build */ });
  }

  function indexDe(el, region) {
    var item = el && el.closest('[data-vrt-item="' + region + '"]');
    if (!item) return -1;
    var tous = document.querySelectorAll('[data-vrt-item="' + region + '"]');
    return Array.prototype.indexOf.call(tous, item);
  }

  /* ══════════════════════════════════════════════════════════════════════
     PROFESSEUR AMBASSA — le tuteur IA, sur l'accueil (v1.19.30)
     ──────────────────────────────────────────────────────────────────────
     Le widget de l'accueil était une MAQUETTE MORTE : le bouton « Envoyer »
     appelait VRT.act('rien'). On le branche ici sur le VRAI proxy serveur
     (api/ia_proxy.php) — le même que l'application. La clé IA reste côté
     serveur ; le client n'envoie qu'un prompt. Le serveur borne déjà les
     coûts (rate-limit par IP 15/min · 300/jour · plafond global). Ce compteur
     hebdomadaire local n'est qu'un garde-fou d'INTERFACE pour honorer la
     promesse « 3 questions offertes / semaine » et inviter à s'abonner ;
     l'anti-abus réel est côté serveur.
     ══════════════════════════════════════════════════════════════════════ */
  var IA_MAX_SEM = 3;          // questions offertes/semaine (aligné sur la copie)
  var iaEnCours = false;       // anti double-soumission

  function iaSemaineCle() {
    var d = new Date();
    var jour1 = new Date(d.getFullYear(), 0, 1);
    var sem = Math.ceil((((d - jour1) / 86400000) + jour1.getDay() + 1) / 7);
    return 'vrt_ia_sem_' + d.getFullYear() + '_' + sem;
  }
  function iaQuotaRestant() {
    try { var n = parseInt(localStorage.getItem(iaSemaineCle()) || '0', 10) || 0; return Math.max(0, IA_MAX_SEM - n); }
    catch (e) { return IA_MAX_SEM; }
  }
  function iaQuotaConsommer() {
    try { var k = iaSemaineCle(); var n = parseInt(localStorage.getItem(k) || '0', 10) || 0; localStorage.setItem(k, String(n + 1)); }
    catch (e) {}
  }
  function jetonCompte() {
    try { return window._vrtContentToken || sessionStorage.getItem('_vrtCT') || ''; } catch (e) { return ''; }
  }
  function majIAQuota() {
    var el = document.getElementById('vrtIAQuota');
    if (!el) return;
    var r = iaQuotaRestant();
    el.textContent = r > 0
      ? ('Il te reste ' + r + ' question' + (r > 1 ? 's' : '') + ' cette semaine · 30/jour avec le plan Pro')
      : 'Questions offertes épuisées pour cette semaine · passe au plan Pro pour 30/jour';
  }
  function iaBulle(role, texte) {
    var msgs = document.getElementById('vrtIAMsgs');
    if (!msgs) return null;
    var el = document.createElement('div');
    if (role === 'user') {
      el.style.cssText = 'align-self:flex-end;max-width:85%;background:linear-gradient(135deg,#7C6BD6,#5B4FA8);color:#fff;border-radius:12px;border-bottom-right-radius:4px;padding:10px 13px;font:400 13.5px/1.6 Poppins,sans-serif;text-wrap:pretty;white-space:pre-wrap';
    } else {
      el.style.cssText = 'align-self:flex-start;max-width:92%;background:#fff;border:1px solid #EFF2F7;color:#4D5163;border-radius:12px;border-top-left-radius:4px;padding:11px 14px;font:400 13.5px/1.65 Poppins,sans-serif;text-wrap:pretty;white-space:pre-wrap';
    }
    el.textContent = texte; // JAMAIS innerHTML pour du texte IA → aucune injection possible
    msgs.appendChild(el);
    msgs.scrollTop = msgs.scrollHeight;
    return el;
  }
  function iaBulleQuota() {
    // Message de mur d'abonnement — contenu FIXE (aucune donnée utilisateur),
    // innerHTML sûr : on veut un lien cliquable vers les tarifs.
    var msgs = document.getElementById('vrtIAMsgs');
    if (!msgs) return;
    var el = document.createElement('div');
    el.style.cssText = 'align-self:stretch;background:linear-gradient(135deg,#FFF7ED,#FEF3E7);border:1px solid #FCD9B6;color:#7A4B1E;border-radius:12px;padding:12px 14px;font:400 13px/1.6 Poppins,sans-serif;text-wrap:pretty';
    el.innerHTML = 'Tu as utilisé tes <b>3 questions offertes de la semaine</b>. '
      + 'Le Professeur Ambassa répond sans limite (30/jour) avec un abonnement. '
      + '<button type="button" onclick="VRT.act(\'goTarifs\',this,event)" style="margin-top:8px;background:#5B4FA8;color:#fff;border:0;border-radius:9px;padding:8px 14px;font:600 12.5px Poppins,sans-serif;cursor:pointer">Voir les abonnements →</button>';
    msgs.appendChild(el);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function ambassaEnvoyer() {
    var input = document.getElementById('vrtIAInput');
    if (!input) return;
    var q = (input.value || '').trim();
    if (!q || iaEnCours) return;
    if (q.length > 2000) q = q.slice(0, 2000);

    var base = apiBase();
    if (!base) { // ouvert en file:// ou hors ligne : pas d'API joignable
      iaBulle('bot', '⚠️ Le tuteur a besoin d\'une connexion Internet. Ouvre le site en ligne pour discuter avec le Professeur Ambassa.');
      return;
    }
    if (iaQuotaRestant() <= 0) { input.value = ''; iaBulleQuota(); return; }

    input.value = '';
    iaBulle('user', q);
    iaEnCours = true;
    var send = document.getElementById('vrtIASend');
    if (send) { send.disabled = true; send.style.opacity = '.55'; send.style.cursor = 'default'; }
    var bot = iaBulle('bot', '…'); // indicateur d'attente
    if (bot) bot.setAttribute('aria-busy', 'true');

    // Un outil actif (quiz, fiche, correction, méthode) CADRE la question ;
    // l'élève, lui, ne tape que son sujet.
    var envoi = (iaOutil && IA_OUTILS[iaOutil]) ? (IA_OUTILS[iaOutil].p + q) : q;

    fetch(base + '/ia_proxy.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      /* Jeton de compte (30/10/2026) : sans lui, un élève CONNECTÉ dans
         l'application tombait ici au palier anonyme — 2 questions par jour
         et par IP — puis lisait « essais épuisés ». L'application le range
         en sessionStorage (_vrtCT, voir _contentToken d'app.js) : même
         origine, même onglet, la page le lit. ia_proxy.php le vérifie. */
      body: JSON.stringify({ prompt: envoi, plan: 'anon', userId: '', token: jetonCompte() })
    })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, j: j }; }, function () { return { ok: r.ok, status: r.status, j: {} }; }); })
      .then(function (res) {
        iaEnCours = false;
        if (send) { send.disabled = false; send.style.opacity = ''; send.style.cursor = 'pointer'; }
        var j = res.j || {};
        if (bot) bot.removeAttribute('aria-busy');
        if (res.ok && j.text && !/legacy text API|deprecat/i.test(j.text)) {
          if (bot) bot.textContent = j.text;
          iaQuotaConsommer();
          majIAQuota();
        } else if (res.status === 429) {
          if (bot) bot.textContent = '⚠️ ' + (j.error || 'Trop de questions d\'un coup — patiente une minute puis réessaie.');
        } else if (bot) {
          bot.textContent = j.error
            ? ('⚠️ ' + j.error)
            : '⚠️ Le Professeur Ambassa est momentanément indisponible. Réessaie dans un instant.';
        }
      })
      .catch(function () {
        iaEnCours = false;
        if (send) { send.disabled = false; send.style.opacity = ''; send.style.cursor = 'pointer'; }
        if (bot) { bot.removeAttribute('aria-busy'); bot.textContent = '⚠️ Connexion interrompue. Vérifie ta connexion et réessaie.'; }
      });
  }
  function ambassaSuggestion(el) {
    var input = document.getElementById('vrtIAInput');
    if (!input || !el) return;
    input.value = (el.textContent || '').trim();
    ambassaEnvoyer();
  }

  /* Les OUTILS d'Ambassa (quiz, fiche, correction, méthode). Le tuteur de
     l'application sait faire tout cela ; sur l'accueil, on expose les mêmes
     usages en cadrant le prompt — même proxy, même quota, aucune clé exposée.
     Le mode reste actif jusqu'à ce qu'on en change : on l'annonce dans le fil
     pour que l'élève sache à quoi il parle. */
  var IA_OUTILS = {
    quiz:     { l: 'Quiz',     ph: 'Sur quel chapitre veux-tu un quiz ?',      an: 'Mode Quiz — dis-moi le chapitre et ta classe, je te prépare 5 questions.',
                p: 'Prépare un QUIZ de 5 questions (QCM à 4 options, une seule correcte) conforme au programme MINESEC sur : ' },
    fiche:    { l: 'Fiche',    ph: 'Quelle notion veux-tu réviser ?',          an: 'Mode Fiche — donne-moi la notion, je fais une fiche de révision.',
                p: 'Rédige une FICHE DE RÉVISION synthétique (définitions, points-clés, méthode, exemple, piège d\'examen) conforme au programme MINESEC sur : ' },
    corriger: { l: 'Corriger', ph: 'Colle ta réponse ou ta copie…',            an: 'Mode Correction — colle ta réponse, je corrige avec le barème.',
                p: 'CORRIGE la production suivante selon les grilles harmonisées MINESEC : donne une note indicative, les critères, ce qui est réussi, ce qui doit être repris, puis un conseil de méthode. Production de l\'élève : ' },
    methode:  { l: 'Méthode',  ph: 'Quel exercice te bloque ?',                an: 'Mode Méthode — dis-moi l\'exercice, je donne la démarche (pas la réponse).',
                p: 'Explique la MÉTHODE pas à pas (la démarche, pas la réponse toute faite) pour traiter : ' }
  };
  var iaOutil = '';
  function ambassaOutil(el) {
    var k = el && el.getAttribute ? el.getAttribute('data-outil') : '';
    var o = IA_OUTILS[k];
    if (!o) return;
    iaOutil = k;
    var input = document.getElementById('vrtIAInput');
    if (input) { input.placeholder = o.ph; try { input.focus(); } catch (e) {} }
    // Marquer visuellement l'outil actif.
    var barre = el.parentNode ? el.parentNode.querySelectorAll('[data-outil]') : [];
    for (var i = 0; i < barre.length; i++) {
      var on = barre[i] === el;
      barre[i].style.background = on ? '#5B4FA8' : '#fff';
      barre[i].style.color = on ? '#fff' : '#5B4FA8';
      barre[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    iaBulle('bot', o.an);
  }

  window.VRT = {
    act: function (nom, el, ev) {
      if (ev && ev.preventDefault) ev.preventDefault();
      var fn = A[nom];
      if (fn) fn(el, ev);
    },
    etat: S
  };

  /* ── Démarrage ─────────────────────────────────────────────────────────── */
  function demarrer() {
    /* Le lien du site est attaché AU PREMIER RENDU, pas quand l'extrait du
       jour arrive. Les href de partage sont figés au build, sans adresse : si
       l'on attendait la réponse du serveur, tout visiteur qui partage avant
       elle — ou dont le serveur ne répond pas — ferait circuler un passage
       anonyme. chargerPassageDuJour() rappellera cette fonction avec le texte
       réel ; d'ici là, le repli de maquette porte déjà le lien. */
    majPartages();
    mesurer();
    window.addEventListener('resize', mesurer);
    window.addEventListener('scroll', parallaxe, { passive: true });
    parallaxe();
    reveler();
    marquerProchaineDate();
    animerAnneaux();
    /* Les actualités partent APRÈS le premier rendu : elles viennent d'un flux
       externe (via notre proxy), elles ne doivent pas retarder d'une
       milliseconde l'affichage de la page. L'onglet MINESEC est celui qui
       ouvre — c'est la source officielle. */
    setTimeout(function () { chargerActus('minesec'); }, 400);

    /* Les données du panneau admin arrivent après le premier rendu, pour la
       même raison que les actualités : rien de ce qui vient du réseau ne doit
       retarder l'affichage. La page reste juste et complète sans elles. */
    setTimeout(chargerPublic, 260);

    /* L'extrait du jour part avec le même retard et pour la même raison : la
       page est déjà juste sans lui. */
    setTimeout(chargerPassageDuJour, 300);

    try {
      var t = localStorage.getItem('vrt_theme');
      /* « dark » : la valeur qu'écrit l'APPLICATION sous la même clé. Sans
         elle, un thème sombre choisi dans l'application redevenait clair en
         revenant sur la vitrine (17/10/2026). */
      if (t === 'sombre' || t === 'dark') { S.theme = 'sombre'; appliquerTheme('sombre'); }
    } catch (e) {}

    /* Le tunnel est pré-rendu dans le document avec les champs de la maquette :
       sans identifiant, donc illisibles, et pour l'un des moyens seulement.
       Un payeur les remplissait puis se voyait répondre « indiquez votre
       nom » sur le champ qu'il venait de remplir. On les remplace dès le
       démarrage par les champs réels — l'écran est caché à ce moment-là,
       personne ne voit le remplacement. */
    try { majPaiement(); } catch (e) {}

    /* Entrée = envoyer sa question au Professeur Ambassa. Écouteur délégué au
       document : le champ #vrtIAInput est pré-rendu (panneau simplement caché),
       mais la délégation reste robuste aux re-rendus éventuels. */
    document.addEventListener('keydown', function (e) {
      if (e.target && e.target.id === 'vrtIAInput' && e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        ambassaEnvoyer();
      }
    });

    /* Frappes du tunnel : un SEUL écouteur, délégué au document. Les champs
       sont détruits et recréés à chaque changement de moyen ou de livraison ;
       un écouteur posé sur l'élément ne leur survivrait pas. */
    var minuteurCodeAmi = null;
    document.addEventListener('input', function (e) {
      var id = e.target && e.target.id;
      if (id && Object.prototype.hasOwnProperty.call(S.saisie, id)) {
        S.saisie[id] = e.target.value;
        var boite = e.target.closest ? e.target.closest('label') : null;
        var err = boite && boite.querySelector('.vp-err');
        if (err) { err.parentNode.removeChild(err); e.target.style.borderColor = ''; e.target.removeAttribute('aria-invalid'); }
        /* Le code se vérifie au SERVEUR, donc pas à chaque frappe : on attend
           que la saisie se pose. Sans ce délai, taper « VRT7K2M9Q » lancerait
           neuf requêtes, et LWS ferme le site à six mauvaises par minute. */
        if (id === 'vpCodeAmi') {
          if (minuteurCodeAmi) clearTimeout(minuteurCodeAmi);
          minuteurCodeAmi = setTimeout(verifierCodeAmi, 550);
        }
      }
    });

    // Retour du prestataire de paiement — AVANT le routage d'écran : le hash
    // « #paiement?ref=… » ne désigne pas un écran, il porte une issue.
    var retour = lireRetourPaiement();

    // Écran d'arrivée depuis l'ancre (#tarifs, #boutique…)
    var h = retour ? '' : (location.hash || '').replace('#', '');
    if (h && document.querySelector('[data-vp="' + h + '"]')) aller(h);

    /* Le hash était lu UNE SEULE FOIS, au démarrage. Conséquence : un lien
       <a href="#tarifs"> changeait l'adresse sans changer d'écran — le
       visiteur cliquait, l'URL bougeait, la page restait. C'est ce qui
       obligeait à renvoyer ces liens vers app.html, et donc ce qui
       fabriquait la « double interface ». Avec cette écoute, une ancre
       interne devient un vrai lien : elle fonctionne au clic, au bouton
       Retour du navigateur, et quand on la colle dans la barre d'adresse. */
    window.addEventListener('hashchange', function () {
      // Certains navigateurs mobiles réécrivent le hash sans recharger : le
      // retour de paiement peut donc arriver ici plutôt qu'au démarrage.
      if (lireRetourPaiement()) return;
      var n = (location.hash || '').replace('#', '');
      // Changer de page referme la citation : elle ne suit pas l'élève dans un jeu ou une leçon.
      if (n && n !== 'accueil') { try { panneau('vrtCit', false); } catch (e) {} }
      if (!n) { if (S.page !== 'accueil') aller('accueil'); return; }
      if (n === S.page) return;                                   // déjà là : ne pas re-rendre
      if (document.querySelector('[data-vp="' + n + '"]')) aller(n);
    });

    /* ── La citation doit se montrer TOUTE SEULE ──────────────────────────
       Le panneau #vrtCit naît `hidden` et n'était ouvert que par le bouton
       « nouvelle citation ». Or personne ne clique un bouton pour demander à
       être motivé : la rotation tournait donc dans le vide, sur un panneau que
       le visiteur ne voyait jamais.
       On l'ouvre au bout de quelques secondes — le temps que la page se pose
       et que la lecture commence — puis la rotation prend le relais.
       Le refus est respecté : `fermerCitation` met citOn à false, et on retient
       ce choix pour la session afin de ne pas revenir à chaque écran. */
    var CLE_CIT = 'vrt_cit_fermee';
    try { if (sessionStorage.getItem(CLE_CIT)) S.citOn = false; } catch (e) {}
    /* Un instant, pas un panneau permanent : il paraît, se lit, s'efface.
       Douze secondes suffisent aux plus longues des citations (celle d'Edison
       fait 92 caractères) et laissent le temps de la relire une fois. Passé ce
       délai il disparaît de lui-même — le bouton « nouvelle citation » reste là
       pour qui en veut une autre. */
    var DUREE_CIT = 12000;
    if (S.citOn && (D.citations || []).length) {
      setTimeout(function () {
        if (!S.citOn) return;                       // fermée entre-temps
        /* 12/11/2026 : sur l'ACCUEIL seulement. Ouverte au-dessus d'un jeu,
           d'une leçon ou de l'application, elle recouvrait ce que l'élève
           faisait (capture de Jacques, Calcul mental sur téléphone). */
        var ici = (location.hash || '').replace('#', '');
        if ((ici && ici !== 'accueil') || /app\.html|VERITAS_v/i.test(location.pathname)) return;
        var c = (D.citations && D.citations[S.cit]) || {};
        poser('citationTexte', c.t || ''); poser('citationAuteur', '— ' + (c.a || ''));
        retenirCitation(S.cit);
        panneau('vrtCit', true);
        setTimeout(function () {
          /* On ne touche PAS à citOn : le visiteur n'a rien refusé, la
             citation a simplement fini son temps. Mettre citOn à false
             empêcherait le bouton de la rouvrir. */
          panneau('vrtCit', false);
          // Une fois par session : elle ne revient pas sur chaque page visitée.
          try { sessionStorage.setItem(CLE_CIT, '1'); } catch (e) {}
        }, DUREE_CIT);
      }, 6000);
    }

    // Rotation des citations, comme dans la maquette : toutes les 45 s.
    setInterval(function () {
      if (!S.citOn) return;
      S.cit = (S.cit + 1) % (D.citations || [{}]).length;
      var c = (D.citations && D.citations[S.cit]) || {};
      poser('citationTexte', c.t || ''); poser('citationAuteur', '— ' + (c.a || ''));
    }, 45000);

    // Fermer les menus au clic extérieur.
    document.addEventListener('click', function (e) {
      /* 26/11/2026 — #vrtPlusWrap n'existe sur aucune page : tout clic, y
         compris sur le bouton « Plus » lui-même, refermait le panneau aussitôt
         ouvert (seul le survol l'affichait). Le panneau est désormais une
         fenêtre (module « PLUS » en fin de fichier) : on épargne le bouton,
         la fenêtre et le lien du menu téléphone qui l'ouvre. Le clic sur le
         fond assombri est traité par le module lui-même. */
      if (S.plus && !e.target.closest('#vrtPlusWrap, #vrtPlus, [onclick*="basculerPlus"], [data-vmd-ouvrir]')) { S.plus = false; fermerMenus(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      S.plus = S.burger = S.ia = S.trad = false;
      fermerMenus(); panneau('vrtIA', false); panneau('vrtTrad', false);
    });
    /* 29/10/2026 — Le panneau « Plus » se ferme quand la page défile. Ouvert
       au survol, il restait posé sur le contenu tant que la souris ne bougeait
       pas. La classe .vrt-defile, posée le temps du défilement, suspend aussi
       l'ouverture au survol (règle dans vitrine.html et veritas-habillage.css). */
    var minuterieDefile = 0;
    window.addEventListener('scroll', function () {
      if (S.plus) { S.plus = false; fermerMenus(); }
      document.documentElement.classList.add('vrt-defile');
      clearTimeout(minuterieDefile);
      minuterieDefile = setTimeout(function () {
        document.documentElement.classList.remove('vrt-defile');
      }, 400);
    }, { passive: true });
    enTetePage();
    enTeteApp();
  }

  /* 29/10/2026 — En-tête de page unique (chantier design, point 9). Les pages
     de veritas-refonte.css (œuvres, « Découvrir »…) commençaient par un simple
     <h1> dans la colonne de texte : aucun en-tête, quand toutes les autres
     pages en ont un. Ce titre et son chapeau passent dans le même en-tête
     maillé que le reste du site (style .vh-hero, veritas-habillage.css).
     Le contenu ne change pas : deux nœuds déplacés, rien d'ajouté sinon la
     mention « Centre VÉRITAS » que portent les autres en-têtes. */
  /* 29/10/2026 — « Corrige le conflit entre vitrine et app, surtout au niveau
     du design » (Jacques). Les écrans publics de l'application (épreuves,
     partenariat, cagnotte, trophées, certificats…) ouvraient sur un titre posé
     à plat — pictogramme à gauche, titre à droite, chapeau en italique gris —
     quand toute la vitrine ouvre sur l'en-tête maillé. Le premier titre de
     l'écran passe dans ce même en-tête (.vh-hero), avec une ou deux lignes de
     chapeau. L'application réécrit #vContent à chaque navigation : un
     MutationObserver refait le geste, une fois par image au plus. Le texte
     n'est pas touché (les titres servent de clés à la traduction anglaise). */
  function enTeteApp() {
    var zone = document.getElementById('vContent');
    if (!zone || !document.getElementById('VISITOR')) return;
    var prevu = false;
    function poser() {
      prevu = false;
      if (zone.querySelector('.vh-hero')) return;
      var t = zone.querySelector('.pgt, .vsec-title');
      if (!t || !t.offsetWidth) return;
      // Seulement un titre d'OUVERTURE : pas un intertitre au milieu de l'écran.
      if (t.getBoundingClientRect().top - zone.getBoundingClientRect().top > 260) return;
      var tete = document.createElement('header');
      tete.className = 'vh-hero vh-app';
      t.parentNode.insertBefore(tete, t);
      tete.appendChild(t);
      for (var n = 0; n < 2; n++) {
        var s = tete.nextElementSibling, txt = s ? s.textContent.trim() : '';
        if (!s || !/^(P|DIV)$/.test(s.tagName) || !txt || txt.length > 260
            || s.querySelector('button,a,input,select,img,table,ul,ol,.pgt,.vsec-title')) break;
        tete.appendChild(s);
      }
    }
    poser();
    new MutationObserver(function () {
      if (!prevu) { prevu = true; requestAnimationFrame(poser); }
    }).observe(zone, { childList: true, subtree: true });
  }

  function enTetePage() {
    if (!document.querySelector('link[href*="veritas-refonte.css"],link[href*="veritas-pages.css"]')) return;
    if (document.querySelector('link[data-vrt-epreuve], nav.vrt-outil')) return;   // épreuve imprimable, outil
    if (document.querySelector('header.top, .eh, .vh-hero')) return;
    // 1. Un <header> nu qui porte le titre (corrigés STI) : il devient l'en-tête.
    var nu = document.querySelector('body > header:not([class]):not(.vrt-hab)');
    if (nu && nu.querySelector('h1')) { nu.classList.add('vh-hero'); return; }
    // 2. Le titre dans la colonne de texte : page simple, fiche (carte), page
    //    juridique (fil d'Ariane avant le titre).
    var h1 = document.querySelector('.wrap h1');
    if (!h1) return;
    var wrap = h1.closest('.wrap'), cadre = h1.parentNode;
    if (cadre !== wrap && !(cadre.parentNode === wrap && /^(ARTICLE|DIV)$/.test(cadre.tagName))) return;
    // Seulement un titre d'OUVERTURE : il ne doit avoir devant lui qu'un fil
    // d'Ariane ou une étiquette.
    for (var a = h1.previousElementSibling; a; a = a.previousElementSibling)
      if (!a.matches('.crumb,.badge,.kicker')) return;
    if (cadre !== wrap)
      for (var c = cadre.previousElementSibling; c; c = c.previousElementSibling)
        if (!c.matches('.crumb, .nav')) return;   // fil d'Ariane, onglets de niveau
    var tete = document.createElement('header');
    tete.className = 'vh-hero';
    var etiquette = h1.previousElementSibling;
    if (etiquette && etiquette.matches('.badge,.kicker')) tete.appendChild(etiquette);
    else {
      var marque = document.createElement('span');
      marque.className = 'badge';
      marque.textContent = 'Centre VÉRITAS';
      tete.appendChild(marque);
    }
    var chapeau = h1.nextElementSibling;
    tete.appendChild(h1);
    if (chapeau && /^(P|DIV)$/.test(chapeau.tagName) && chapeau.textContent.trim().length < 340
        && !chapeau.querySelector('img,table,ul,ol,form,input,button,iframe,video'))
      tete.appendChild(chapeau);
    wrap.parentNode.insertBefore(tete, wrap);
  }


  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();

/* ============================================================================
 *  BARRE DE RECHERCHE DE L'ACCUEIL  (v1.19.20)
 *
 *  L'accueil portait une vraie barre de recherche (v1.17, `acc-rech`, branchée
 *  sur mRecherche + index de 35 Ko). Elle vivait dans le rendu de l'accueil de
 *  l'APPLICATION — supprimé en v1.19.16. L'accueil, c'est désormais la vitrine,
 *  et il n'y restait qu'une loupe dans la barre du haut : une icône que l'on
 *  découvre au survol, pas un champ où l'on tape.
 *
 *  La vitrine est une page statique : elle ne charge pas app.js et n'a donc pas
 *  accès à mRecherche. Le champ transmet la requête par l'ancre
 *  (/app.html#recherche?q=…), motif déjà en service pour #livre?id=… ; app.js
 *  la relit et préremplit la modale au lieu de l'ouvrir vide.
 *
 *  Écrit ici, et non dans vitrine.html, parce que ce dernier est REGÉNÉRÉ par
 *  tools/build_vitrine.js depuis la maquette : une injection au runtime survit
 *  à toute reconstruction.
 * ==========================================================================*/
(function () {
  'use strict';

  var SUGGESTIONS = ['Ville cruelle', 'BEPC maths', 'Le Cid', 'équations', 'Probatoire français'];

  function lancer(q) {
    q = String(q || '').trim();
    // Sans requête, on ouvre quand même la recherche : l'utilisateur veut chercher.
    location.href = '/app.html#recherche' + (q ? '?q=' + encodeURIComponent(q) : '');
  }

  function construire() {
    var accueil = document.querySelector('[data-vp="accueil"]');
    if (!accueil || accueil.querySelector('.vrt-rech')) return;      // idempotent
    var h1 = accueil.querySelector('h1');
    if (!h1) return;
    var apres = h1.nextElementSibling;                                // le sous-titre
    if (!apres) return;

    var form = document.createElement('form');
    form.className = 'vrt-rech';
    form.setAttribute('role', 'search');
    form.innerHTML =
      '<label class="vrt-rech-box">'
      +   '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6E7385" '
      +        'stroke-width="2" stroke-linecap="round" aria-hidden="true"><use href="#lc-search"></use></svg>'
      +   '<input type="search" id="vrtRechQ" autocomplete="off" '
      +          'aria-label="Rechercher une ressource sur VÉRITAS" '
      +          'placeholder="Chercher une œuvre, une matière, un sujet d\'examen…">'
      + '</label>'
      + '<button type="submit">Chercher</button>';

    /* « Souvent cherché » retiré le 08/11/2026 (demande de Jacques) : la barre de recherche suffit. */

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var el = document.getElementById('vrtRechQ');
      lancer(el ? el.value : '');
    });

    apres.parentNode.insertBefore(form, apres.nextSibling);
  }

  /* Les deux boutons « Rechercher » de la maquette appelaient VRT.act('rien') —
     un gestionnaire qui, comme son nom l'indique, ne faisait rien. Un champ qui
     ne répond pas est pire qu'un champ absent : on croit que le site n'a rien. */
  function reparerBoutonsMorts() {
    document.querySelectorAll('[onclick*="VRT.act(\'rien\'"]').forEach(function (btn) {
      btn.removeAttribute('onclick');
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        var bloc = btn.closest('div, section') || document;
        var champ = bloc.querySelector('input[type="text"], input[type="search"]');
        lancer(champ ? champ.value : '');
      });
    });
  }

  /* Style injecté ici : la vitrine n'a AUCUNE feuille externe (tout est en
     ligne dans le document généré). Le poser depuis le script garde le
     composant d'un seul tenant — markup, comportement et apparence. */
  function poserStyle() {
    if (document.getElementById('vrt-rech-css')) return;
    var st = document.createElement('style');
    st.id = 'vrt-rech-css';
    st.textContent = [
      '.vrt-rech{display:flex;gap:10px;flex-wrap:wrap;max-width:560px;margin:0 0 14px}',
      '.vrt-rech-box{flex:1;min-width:240px;display:flex;align-items:center;gap:10px;',
        'background:#fff;border:1px solid #E4E7EF;border-radius:10px;padding:12px 15px;',
        'transition:border-color .18s,box-shadow .18s}',
      '.vrt-rech-box:focus-within{border-color:#1E499B;box-shadow:0 0 0 3px rgba(30,73,155,.13)}',
      '.vrt-rech-box svg{flex:0 0 auto}',
      '.vrt-rech input{border:0;outline:0;flex:1;min-width:0;background:transparent;',
        'font:400 15px Poppins,sans-serif;color:#001136}',
      '.vrt-rech input::-webkit-search-cancel-button{cursor:pointer}',
      '.vrt-rech button[type=submit]{padding:12px 24px;border:0;border-radius:10px;',
        'background:#1E499B;color:#fff;font:600 15px Poppins,sans-serif;cursor:pointer;',
        'transition:background .18s,transform .18s}',
      '.vrt-rech button[type=submit]:hover{background:#0C2A6A;transform:translateY(-1px)}',
      '.vrt-rech button[type=submit]:active{transform:translateY(0)}',
      '.vrt-rech-sug{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 24px;',
        'font:400 13px Poppins,sans-serif;color:#6E7385}',
      '.vrt-rech-sug button{border:1px solid #E4E7EF;background:#fff;border-radius:100px;',
        'padding:5px 13px;font:500 13px Poppins,sans-serif;color:#1E499B;cursor:pointer;',
        'transition:background .18s,border-color .18s}',
      '.vrt-rech-sug button:hover{background:#F0F4FB;border-color:#DBE8FE}',
      /* Confort de lecture sur petit écran : le bouton passe pleine largeur
         plutôt que de comprimer le champ à quelques caractères. */
      '@media (max-width:560px){',
        '.vrt-rech{gap:8px}',
        '.vrt-rech-box{min-width:100%}',
        '.vrt-rech button[type=submit]{width:100%}',
        '.vrt-rech input{font-size:16px}',   /* 16px : évite le zoom auto iOS */
        '.vrt-rech-sug{margin-bottom:20px}',
      '}',
      '@media (prefers-reduced-motion:reduce){',
        '.vrt-rech *{transition:none!important;transform:none!important}',
      '}'
    ].join('');
    document.head.appendChild(st);
  }

  function demarrer() { try { poserStyle(); construire(); reparerBoutonsMorts(); } catch (e) {} }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();

/* ============================================================================
 *  TROIS DÉFAUTS DE L'ACCUEIL  (v1.19.20)
 *
 *  1. « Découvrir » menait TOUJOURS à la boutique. `rendre()` clone un gabarit
 *     pris sur la première carte du document — gabarit dont le lien vaut
 *     `#boutique` en dur. Toutes les cartes de tous les onglets en héritaient :
 *     « Répétitions au centre — dès 15 000 F/mois » ouvrait les cahiers, qui ne
 *     disent pas un mot des répétitions. Les données (VRT_DATA) ne portent aucun
 *     champ de destination : on route donc sur le SENS de la carte.
 *
 *  2. Le panneau d'actualités DISPARAISSAIT au premier échec du flux.
 *     `poserActus([])` fait `bloc.hidden = true` : une coupure réseau d'une
 *     seconde effaçait la colonne MINESEC pour toute la visite. Le flux est sain
 *     en production (12 titres au contrôle) — c'est la fragilité qu'on corrige.
 *
 *  3. Le prix de chaque carte prenait la teinte de la carte : bleu ici, orange
 *     là, sur deux cartes voisines de la même famille. Un prix n'est pas un
 *     accent décoratif — il se lit toujours de la même façon.
 * ==========================================================================*/
(function () {
  'use strict';

  /* ── 1 · Destination réelle de « Découvrir » ─────────────────────────────
     Table par mot-clé du TITRE de la carte. Une carte non listée garde son
     lien d'origine : on ne casse jamais ce qui marchait déjà. */
  /* 18/10/2026 — les quatre cartes d'ACCOMPAGNEMENT menaient à #parents, une
     page qui ne dit pas un mot des répétitions et n'offre aucun moyen de les
     demander : « Découvrir » sur « Répétitions à domicile » était une
     impasse. Elles ouvrent désormais le formulaire de devis de
     l'application (#devis), la formule déjà choisie (?f=…). */
  /* 18/10/2026 — cinq cartes n'avaient AUCUNE route et gardaient le lien du
     gabarit, #boutique : « Découvrir » sur Professeur Ambassa, Support
     WhatsApp, Espace Parents, Classes virtuelles ou Bulletins blancs ouvrait
     la boutique de manuels. Et « Concours blancs » était happé par le motif
     `cours` (sous-chaîne de « concours ») vers l'e-learning. Les entrées
     précises passent donc AVANT les génériques. « !nom » = une action de la
     vitrine (VRT.act), pas une adresse. */
  var ROUTES = [
    [/concours blanc|bulletins? blanc|classes? virtuelle/i, '#tarifs'],
    [/ambassa|tuteur/i,                             '!ouvrirIA'],
    [/whatsapp/i,                                   'https://wa.me/237697637739'],
    [/espace parent/i,                              '#parents'],
    /* 29/10/2026 — /app.html#devis chargeait toute l'application (~6 s) pour
       un formulaire qui, de surcroît, ne quittait pas le navigateur du
       visiteur. La page légère poste à api/demandes.php. */
    [/domicile/i,                                   '/decouvrir/devis.html?f=domicile'],
    [/rattrapage/i,                                 '/decouvrir/devis.html?f=rattrapage'],
    [/pr[ée]paration.*examen/i,                     '/decouvrir/devis.html?f=examens'],
    [/r[ée]p[ée]tition|soutien/i,                   '/decouvrir/devis.html?f=centre'],
    [/certificat|attestation/i,                    '/app.html#verifier-certificat'],
    [/orientation|s[ée]rie/i,                      '/app.html#orientation'],
    [/cagnotte/i,                                  '/app.html#cagnotte'],
    [/troph[ée]e|palmar[èe]s/i,                    '/app.html#trophees'],
    [/[ée]preuve|annale|bepc|probatoire|\bbac\b/i, '/app.html#epreuves'],
    [/corrig[ée]/i,                                '/corriges/'],
    [/cours|s[ée]quence|œuvre|oeuvre|labo|jeu|quiz|e-?learning/i, '#elearning'],
    [/manuel|cahier|boutique|livre/i,              '#boutique'],
    [/abonnement|tarif|formule|pack/i,             '#tarifs']
  ];

  function carteDe(el) {
    var n = el;
    for (var i = 0; n && i < 6; i++, n = n.parentElement) {
      if (n.querySelector && n.querySelector('h3')) return n;
      if (n.getAttribute && n.getAttribute('data-vrt-item')) return n;
    }
    return null;
  }

  function destination(titre) {
    for (var i = 0; i < ROUTES.length; i++) if (ROUTES[i][0].test(titre)) return ROUTES[i][1];
    return null;
  }

  document.addEventListener('click', function (ev) {
    /* Hors de la vitrine (pages statiques habillées par
       tools/habiller_pages.py), un lien « Découvrir » est écrit par la page
       elle-même, vers sa vraie destination : on ne le détourne pas. */
    if (!document.querySelector('[data-vp]')) return;
    var a = ev.target && ev.target.closest ? ev.target.closest('a') : null;
    if (!a || !/^\s*D[ée]couvrir/i.test(a.textContent || '')) return;
    /* 29/10/2026 — La table ROUTES date du temps où les cartes n'avaient pas
       de destination. build_vitrine.js leur en écrit une désormais (champ
       `dest`), et ROUTES la court-circuitait : « Œuvres au programme »
       (oeuvres/) ouvrait l'e-learning verrouillé, « Mon cahier en ligne »
       (livrets/) la boutique, « Orientation » (parcours/) chargeait toute
       l'application, « Espace Parents » (plan.html#parent) la présentation.
       Un lien vers une vraie page est donc suivi tel quel ; seuls les liens
       internes (#…) ou vides passent encore par la table. */
    var hrefCarte = a.getAttribute('href') || '';
    if (hrefCarte && hrefCarte.charAt(0) !== '#' && !/^(javascript|https?|mailto|tel):/i.test(hrefCarte)) return;
    var carte = carteDe(a);
    var h3 = carte ? carte.querySelector('h3') : null;
    var titre = h3 ? (h3.textContent || '') : (carte ? carte.textContent || '' : '');
    var cible = destination(titre);
    if (!cible) return;                       // rien de mieux à proposer : on laisse
    ev.preventDefault();
    if (cible.charAt(0) === '!') {            // une action de la vitrine
      try { window.VRT.act(cible.slice(1), a, ev); } catch (e) {}
      return;
    }
    if (/^https?:/.test(cible)) { window.open(cible, '_blank', 'noopener'); return; }
    if (cible.charAt(0) === '#' && window.VRT && typeof window.VRT.act === 'function') {
      location.hash = cible;                  // écran interne de la vitrine
      var page = cible.slice(1);
      var secs = document.querySelectorAll('[data-vp="' + page + '"]');
      if (secs.length) { try { window.VRT.act('go' + page.charAt(0).toUpperCase() + page.slice(1), a, ev); } catch (e) {} }
      if (location.hash !== cible) location.hash = cible;
    } else {
      location.href = cible;
    }
  }, true);

  /* ── 2 · Le panneau d'actualités ne s'efface plus en silence ──────────── */
  function filetActus() {
    var bloc = document.getElementById('vrtNews');
    if (!bloc || !bloc.hidden) return;
    var liste = document.getElementById('vrtNewsListe');
    if (!liste) return;
    bloc.hidden = false;
    liste.innerHTML =
      '<li class="vnews-vide" style="font:400 14px/1.6 Poppins,sans-serif;color:#4D5163">'
      + 'Les actualités officielles ne répondent pas pour l\'instant. '
      + '<a href="https://www.minesec.gov.cm" target="_blank" rel="noopener nofollow" '
      + 'style="color:#1E499B;font-weight:600">Consulter le site du MINESEC</a>'
      + '</li>';
  }
  var bloc = document.getElementById('vrtNews');
  if (bloc && window.MutationObserver) {
    new MutationObserver(function () { filetActus(); })
      .observe(bloc, { attributes: true, attributeFilter: ['hidden'] });
  }
  setTimeout(filetActus, 4000);   // et un contrôle après le premier chargement

  /* ── 3 · Le prix se lit partout de la même façon ──────────────────────── */
  (function harmoniserPrix() {
    var st = document.createElement('style');
    st.id = 'vrt-prix-css';
    st.textContent =
      '[data-vrt-item] [style*="font:600 14px Poppins"],'
      + '[data-vrt-item] [style*="font:600 14px Poppins,sans-serif"]{'
      + 'color:#1E499B !important}';
    document.head.appendChild(st);
  })();
})();

/* ══════════════════════════════════════════════════════════════════════════
   CONTENU DE LA VITRINE PILOTÉ PAR LE PANNEAU ADMIN — fentes automatiques
   ──────────────────────────────────────────────────────────────────────────
   Le mécanisme `data-vrt-pub` demandait qu'on POSE une fente dans la maquette,
   au build, pour chaque champ à rendre modifiable. Deux fentes existaient ;
   tout le reste de l'accueil — titres, chiffres, images, paragraphes — était
   figé, et Jacques ne pouvait rien y changer sans rouvrir le code.

   Ici, aucune fente à poser : la page s'inventorie elle-même. Chaque feuille
   de texte et chaque image reçoit une CLÉ dérivée de sa position dans l'arbre
   (pas de son contenu : changer le texte ne change pas la clé), et le panneau
   admin n'a qu'à écrire `DB.accueil.slots[clé]` pour recouvrir la valeur.

   Trois propriétés tenues :
   1. AMÉLIORATION PROGRESSIVE. Le HTML pré-rendu reste la valeur par défaut.
      Sans JavaScript, hors ligne, ou si l'API ne répond pas, la page reste
      juste et indexable. Une surcharge ne fait que RECOUVRIR.
   2. CLÉS STABLES. Le chemin ignore les régions dynamiques (`data-vrt-item`,
      bandeau, podium) : que la boutique serve 3 ou 30 cartes, les clés des
      éléments qui suivent ne bougent pas. Sans cela, publier un manuel aurait
      déplacé silencieusement toutes les surcharges du bas de page.
   3. UN SEUL PARCOURS. L'inventaire (ce que l'admin voit) et l'application
      (ce que le visiteur voit) appellent la MÊME fonction. Ils ne peuvent pas
      diverger — c'est la seule façon d'éviter qu'une clé listée dans le
      panneau ne corresponde à rien sur la page.

   Le mode édition (`?vrt-cms=1` dans une iframe de même origine) n'écrit
   jamais : il inventorie, il prévisualise, et il signale les clics. Toute
   écriture passe par le panneau admin et la synchronisation habituelle.
   ══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* Balises de mise en forme : leur présence n'empêche pas le parent d'être
     une fente. Un <p>Bonjour <b>Jacques</b></p> est UNE fente de texte, pas
     deux — sinon « Bonjour » resterait inéditable. */
  var ENLIGNE = { B: 1, I: 1, EM: 1, STRONG: 1, SPAN: 1, U: 1, SMALL: 1, BR: 1,
                  SUP: 1, SUB: 1, MARK: 1, ABBR: 1, CODE: 1, S: 1, WBR: 1 };
  var HORS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, IFRAME: 1, CANVAS: 1, TEMPLATE: 1,
               SVG: 1, USE: 1, PATH: 1, DEFS: 1, SYMBOL: 1, CIRCLE: 1, RECT: 1,
               LINE: 1, POLYGON: 1, POLYLINE: 1, G: 1, TITLE: 1, OPTION: 1 };
  /* Identifiants des blocs remplis par le code : leur contenu est calculé
     (classement, annonces, actualités), le recouvrir n'aurait pas de sens et
     la surcharge serait effacée au premier rafraîchissement. */
  var IDS_HORS = { vrtAnnonce: 1, vrtPodium: 1, vrtNewsListe: 1, vrtNews: 1 };

  function exclu(el) {
    if (!el || el.nodeType !== 1) return true;
    if (HORS[el.tagName]) return true;
    if (el.id && IDS_HORS[el.id]) return true;
    if (!el.hasAttribute) return true;
    return el.hasAttribute('data-vrt-item')      // région rendue par rendre()
        || el.hasAttribute('data-vrt-val')       // valeur posée par poser()
        || el.hasAttribute('data-vrt-pub')       // fente nommée, déjà pilotée
        || el.hasAttribute('data-vrt-nb')        // chiffre compté par le serveur
        || el.hasAttribute('data-vrt-cms-off');  // exclusion explicite
  }

  /* FNV-1a 32 bits — court, stable, sans dépendance. On ne cherche pas une
     empreinte cryptographique : juste une clé compacte et reproductible. */
  function empreinte(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 0x01000193) >>> 0; }
    return h.toString(36);
  }

  /* Chemin d'un élément : suite de « BALISE + rang parmi les frères de même
     balise », en IGNORANT les frères exclus. C'est ce dernier point qui rend
     la clé insensible au nombre d'articles publiés dans la boutique. */
  function chemin(el) {
    var bouts = [], n = el;
    while (n && n.nodeType === 1 && n !== document.body && n.parentNode) {
      var freres = n.parentNode.children, rang = 0;
      for (var k = 0; k < freres.length; k++) {
        if (freres[k] === n) break;
        if (freres[k].tagName === n.tagName && !exclu(freres[k])) rang++;
      }
      bouts.push(n.tagName + rang);
      n = n.parentNode;
    }
    return bouts.reverse().join('>');
  }

  /* Une feuille de texte : elle porte du texte et ne contient que de la mise
     en forme. Sa surcharge remplace le texte ENTIER (la mise en forme
     intérieure est perdue) — le panneau admin le dit à qui édite. */
  function feuilleTexte(el) {
    var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!t || t.length > 900) return false;
    for (var i = 0; i < el.children.length; i++) {
      if (!ENLIGNE[el.children[i].tagName]) return false;
    }
    return true;
  }

  function genre(el) {
    if (exclu(el)) return null;
    if (el.tagName === 'IMG') return 'image';
    if (feuilleTexte(el)) return 'texte';
    return null;
  }

  /* LE parcours — un seul, partagé par l'inventaire et l'application. */
  function parcourir(fn) {
    var pile = [document.body];
    while (pile.length) {
      var n = pile.pop();
      if (!n || n.nodeType !== 1) continue;
      if (exclu(n)) continue;
      var g = genre(n);
      if (g) { fn(n, g); continue; }   // une fente ne se subdivise pas
      for (var i = n.children.length - 1; i >= 0; i--) pile.push(n.children[i]);
    }
  }

  /* Index complet : élément → clé. Les collisions d'empreinte (rarissimes,
     mais possibles) sont levées par un suffixe d'ordre de parcours, qui est
     déterministe. On ne laisse jamais deux fentes partager une clé : l'une
     recouvrirait l'autre sans que personne comprenne pourquoi. */
  function indexer() {
    var liste = [], vus = {};
    parcourir(function (el, g) {
      var c = empreinte(chemin(el));
      if (vus[c] == null) { vus[c] = 0; } else { vus[c]++; c = c + '_' + vus[c]; }
      liste.push({ el: el, genre: g, cle: c });
    });
    return liste;
  }

  /* Libellé de section : le premier titre au-dessus de la fente. Sert à
     regrouper mille fentes en une trentaine de blocs lisibles. */
  function bloc(el) {
    var n = el;
    while (n && n !== document.body) {
      if (n.tagName === 'SECTION' || n.tagName === 'HEADER' || n.tagName === 'FOOTER'
          || (n.hasAttribute && n.hasAttribute('data-vp'))) {
        var t = n.querySelector('h1,h2,h3');
        var lib = t ? (t.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60) : '';
        if (lib) return lib;
        if (n.hasAttribute && n.hasAttribute('data-vp')) return 'Écran ' + n.getAttribute('data-vp');
      }
      n = n.parentNode;
    }
    return 'Page';
  }

  function page(el) {
    var n = el;
    while (n && n !== document.body) {
      if (n.hasAttribute && n.hasAttribute('data-vp')) return n.getAttribute('data-vp');
      n = n.parentNode;
    }
    return 'commun';
  }

  function valeurDe(el, g) {
    return g === 'image' ? (el.getAttribute('src') || '')
                         : (el.textContent || '').replace(/\s+/g, ' ').trim();
  }

  /* Table des surcharges → application. Accepte `{cle:'texte'}` comme
     `{cle:{v:'texte'}}` : le panneau écrit la forme longue, une reprise à la
     main reste possible en forme courte. */
  function lireSurcharge(s) {
    if (s == null) return null;
    if (typeof s === 'string') return s;
    if (typeof s === 'object' && s.v != null) return String(s.v);
    return null;
  }

  var derniereApplication = null;   // ce qu'on a réellement posé, pour l'aperçu

  function appliquer(acc) {
    var slots = (acc && acc.slots) || null;
    if (!slots) return 0;
    var n = 0;
    var idx = indexer();
    for (var i = 0; i < idx.length; i++) {
      var v = lireSurcharge(slots[idx[i].cle]);
      if (v == null || v === '') continue;
      var el = idx[i].el;
      if (idx[i].genre === 'image') {
        if (el.getAttribute('src') === v) continue;
        el.setAttribute('src', v);
        el.removeAttribute('srcset');
      } else {
        if (el.textContent === v) continue;
        el.textContent = v;
      }
      n++;
    }
    derniereApplication = slots;
    return n;
  }

  window.VRT_CMS = {
    /* En mode edition, la page reste la MAQUETTE NUE : le panneau admin
       envoie lui-meme le brouillon a previsualiser. Sans cela l'inventaire
       renverrait les valeurs deja surchargees comme si elles etaient celles
       d'origine, et il n'y aurait plus aucun moyen de revenir en arriere. */
    edition: false,
    appliquer: appliquer,
    inventaire: function () {
      var idx = indexer(), out = [];
      for (var i = 0; i < idx.length; i++) {
        var el = idx[i].el;
        out.push({
          cle: idx[i].cle,
          genre: idx[i].genre,
          page: page(el),
          bloc: bloc(el),
          balise: el.tagName.toLowerCase(),
          /* `defaut` est ce qui est ÉCRIT DANS LA MAQUETTE. Si une surcharge
             est déjà posée, le texte affiché n'est plus le défaut — on rend
             donc les deux, et le panneau sait dire « la maquette a changé
             sous votre surcharge ». */
          valeur: valeurDe(el, idx[i].genre).slice(0, 900),
          forme: idx[i].genre === 'texte' && el.children.length > 0
        });
      }
      return out;
    }
  };

  /* ── MODE ÉDITION — inventaire et aperçu pour le panneau admin ──────────
     Actif seulement dans une iframe de MÊME ORIGINE, avec `?vrt-cms=1`. Il
     ne modifie jamais la base : il répond à des questions et signale les
     clics. L'écriture reste au panneau admin, qui est déjà authentifié. */
  (function modeEdition() {
    if (location.search.indexOf('vrt-cms=1') < 0) return;
    var encadre = false;
    try { encadre = window.parent && window.parent !== window && window.parent.location.origin === location.origin; }
    catch (e) { encadre = false; }   // origine différente : on ne fait rien
    if (!encadre) return;
    window.VRT_CMS.edition = true;

    var st = document.createElement('style');
    st.textContent =
      '[data-cms-actif]{outline:2px dashed rgba(30,73,155,.55) !important;outline-offset:2px;cursor:pointer !important}'
      + '[data-cms-actif]:hover{outline:2px solid #1E499B !important;background:rgba(255,201,60,.22) !important}'
      + '[data-cms-vise]{outline:3px solid #E8A33D !important;background:rgba(255,201,60,.34) !important}';
    document.head.appendChild(st);

    var index = [];
    function marquer() {
      for (var i = 0; i < index.length; i++) index[i].el.removeAttribute('data-cms-actif');
      index = indexer();
      for (var j = 0; j < index.length; j++) index[j].el.setAttribute('data-cms-actif', index[j].cle);
    }

    function versParent(msg) {
      try { window.parent.postMessage(msg, location.origin); } catch (e) {}
    }

    document.addEventListener('click', function (ev) {
      var n = ev.target;
      while (n && n !== document.body && !(n.hasAttribute && n.hasAttribute('data-cms-actif'))) n = n.parentNode;
      if (!n || n === document.body) return;
      ev.preventDefault(); ev.stopPropagation();
      for (var i = 0; i < index.length; i++) index[i].el.removeAttribute('data-cms-vise');
      n.setAttribute('data-cms-vise', '1');
      versParent({ type: 'vrt-cms-clic', cle: n.getAttribute('data-cms-actif') });
    }, true);

    window.addEventListener('message', function (ev) {
      if (ev.origin !== location.origin || !ev.data) return;
      var d = ev.data;
      if (d.type === 'vrt-cms-demande') {
        marquer();
        versParent({ type: 'vrt-cms-inventaire', items: window.VRT_CMS.inventaire() });
      } else if (d.type === 'vrt-cms-apercu') {
        appliquer({ slots: d.slots || {} });
        marquer();
      } else if (d.type === 'vrt-cms-viser') {
        for (var i = 0; i < index.length; i++) {
          if (index[i].cle !== d.cle) { index[i].el.removeAttribute('data-cms-vise'); continue; }
          index[i].el.setAttribute('data-cms-vise', '1');
          try { index[i].el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
        }
      } else if (d.type === 'vrt-cms-page') {
        try { window.VRT.act('go' + d.page.charAt(0).toUpperCase() + d.page.slice(1)); } catch (e) {}
        setTimeout(marquer, 60);
      }
    });

    /* Le panneau peut demander l'inventaire avant que la page ait fini de se
       remplir ; on annonce donc qu'on est prêt, et on répond aussi aux
       demandes ultérieures. */
    setTimeout(function () { marquer(); versParent({ type: 'vrt-cms-pret' }); }, 700);
  })();
})();

/* ══ BANDEAU ROUGE « MODE DE PAIEMENT » (21/09/2026) ═══════════════════════
   CamerPay ne répond plus : on encaisse par code marchand MTN MoMo / Orange
   Money, au nom de VERITAS EDUCATION, et l'accès s'ouvre dès que le paiement
   est vu. Ce bandeau l'annonce EN HAUT DE PAGE pour rassurer avant l'achat.

   Il ne porte AUCUN numéro écrit ici : il les lit dans la sonde du serveur
   (api/payment_camerpay.php?action=config, bloc `manuel`). Deux conséquences
   voulues : les numéros n'existent qu'à un endroit servi aux pages publiques,
   et le bandeau DISPARAÎT tout seul le jour où la passerelle est rallumée
   (`horsService` redevient faux) — personne n'aura à penser à le retirer.
   Le même bloc vit dans assets/vitrine.js et livrets/gate.js. */
(function bandeauPaiement() {
  if (typeof document === 'undefined' || !window.fetch) return;
  var ID = 'vrt-bandeau-paiement';
  function esc(t) {
    return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function poser(m) {
    if (document.getElementById(ID) || !document.body) return;
    var d = document.createElement('div');
    d.id = ID;
    d.setAttribute('role', 'note');
    d.style.cssText = 'background:#B91C1C;color:#fff;font:600 13.5px/1.5 system-ui,-apple-system,sans-serif;'
      + 'padding:9px 16px;text-align:center;position:relative;z-index:50';
    var lignes = [];
    if (m.momo && m.momo.codeMarchand) lignes.push('MTN MoMo : code marchand <strong>' + esc(m.momo.codeMarchand) + '</strong>');
    if (m.orange && m.orange.codeMarchand) lignes.push('Orange Money : code marchand <strong>' + esc(m.orange.codeMarchand) + '</strong>');
    d.innerHTML = '<span aria-hidden="true" style="display:inline-block;width:9px;height:9px;border-radius:50%;background:#fff;margin-right:6px;vertical-align:1px"></span><strong>Paiement :</strong> ' + lignes.join(' · ')
      + ' — au nom de <strong>' + esc(m.titulaire || 'VERITAS EDUCATION') + '</strong>.'
      + '<br><span style="font-weight:500">Votre accès ou votre code est activé dès que nous avons vu votre paiement, '
      + 'au plus tard sous 24 h. Gardez votre référence.</span>';
    document.body.insertBefore(d, document.body.firstChild);
  }
  function lancer() {
    // Cache de session : une requête par onglet, pas une par page vue.
    var c = null;
    try { c = JSON.parse(sessionStorage.getItem('vrtBandeauPay') || 'null'); } catch (e) {}
    if (c && Date.now() - (c.t || 0) < 10 * 60 * 1000) { if (c.m) poser(c.m); return; }
    fetch('/api/payment_camerpay.php?action=config', { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        var m = (j && j.horsService && j.manuel) ? j.manuel : null;
        try { sessionStorage.setItem('vrtBandeauPay', JSON.stringify({ t: Date.now(), m: m })); } catch (e) {}
        if (m) poser(m);
      })
      .catch(function () { /* hors ligne : pas de bandeau, rien de cassé */ });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lancer);
  else lancer();
})();

/* ── « ALLER AU CONTENU » ET CIBLES TACTILES DU PIED (26/10/2026) ──────────
   Audit du 21/10 : aucune page n'offrait de lien d'évitement — au clavier ou
   au lecteur d'écran, il fallait traverser la barre, le menu « Plus » et le
   bandeau avant d'atteindre le texte. Et les liens du pied (CGV,
   Confidentialité, Contact) faisaient 25 px de haut au téléphone, pour 44
   visés. Posé ICI parce que ce script est chargé par la vitrine, l'application
   et les pages habillées : les blocs de barre et de pied, eux, sont recopiés
   de vitrine.html par build_plan.py et vérifiés à l'identique.
   Cible : le titre de la page (chaque page publique a un seul <h1>) ; à
   défaut, ce qui suit immédiatement la barre. */
(function () {
  'use strict';
  function poser() {
    if (document.getElementById('vrtSkip')) return;
    var st = document.createElement('style');
    st.textContent =
      '#vrtSkip{position:absolute;left:-9999px;top:8px;z-index:1000;padding:12px 18px;border-radius:10px;' +
      'background:#001136;color:#fff;font:600 15px Poppins,system-ui,sans-serif;text-decoration:none;' +
      'box-shadow:0 6px 22px rgba(0,17,54,.35)}' +
      '#vrtSkip:focus{left:12px;outline:3px solid #FFC93C;outline-offset:2px}' +
      'footer a.vh50{display:inline-flex;align-items:center;min-height:44px}';
    document.head.appendChild(st);
    var lien = document.createElement('a');
    lien.id = 'vrtSkip';
    lien.href = '#';
    lien.textContent = 'Aller au contenu';
    lien.addEventListener('click', function (e) {
      e.preventDefault();
      /* L'Atelier (plateforme/) n'a pas de <h1> une fois rendu, et derrière
         sa barre viennent d'abord des <style>/<script> : on cherche le premier
         élément VISIBLE, pas le premier frère. */
      var vu = function (x) { return x && x.getBoundingClientRect().height > 0; };
      var cible = [].slice.call(document.querySelectorAll('h1')).filter(vu)[0] ||
        [].slice.call(document.querySelectorAll('main,[role=main]')).filter(vu)[0];
      var nav = document.getElementById('vrtNav');
      for (var x = nav && nav.nextElementSibling; !cible && x; x = x.nextElementSibling) {
        if (!/^(STYLE|SCRIPT|LINK|TEMPLATE)$/.test(x.tagName) && vu(x)) cible = x;
      }
      cible = cible || document.body;
      if (!cible.hasAttribute('tabindex')) cible.setAttribute('tabindex', '-1');
      cible.focus();
      if (cible.scrollIntoView) cible.scrollIntoView({ block: 'start' });
    });
    document.body.insertBefore(lien, document.body.firstChild);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poser);
  else poser();
})();

/* ============================================================================
 *  « PLUS » EN FENÊTRE, AVEC RECHERCHE  (26/11/2026)
 *
 *  Jacques : « fais la même chose ici pour ne plus surcharger l'interface en
 *  gardant mes couleurs » — modèle : le panneau « Plus » de TchouSkou (tous
 *  les écrans dans une fenêtre, regroupés par thème, un champ de recherche,
 *  un titre et quelques mots par entrée, sans vignette).
 *
 *  Le panneau #vrtPlus de la barre s'ouvrait au SURVOL en pleine largeur :
 *  22 entrées, 22 pastilles d'icônes, cinq colonnes, et il recouvrait la page
 *  dès que la souris passait sur « Plus ». Au téléphone, les mêmes 22 entrées
 *  allongeaient le menu burger de tout l'écran.
 *
 *  Ce module LIT les entrées déjà écrites dans la page (build_vitrine.js puis
 *  habiller_pages.py : une seule source, la table MENU) et les repose dans
 *  une fenêtre centrée. Rien n'est retiré : chaque lien garde son href, chaque
 *  bouton son onclick et son data-go. Le nouveau conteneur reprend
 *  l'identifiant #vrtPlus : fermerMenus() et aria-controls continuent de le
 *  piloter sans changement.
 *
 *  Les couleurs restent celles du menu : une teinte par profil (bleu, sarcelle,
 *  framboise, cuivre, violet), texte #001136, fond blanc. Le thème sombre
 *  passe par l'inversion globale de la page : aucune règle propre ici.
 * ==========================================================================*/
(function () {
  'use strict';
  var TEINTES = [
    ['#1E499B', '#EEF3FC'], ['#0E7C86', '#E9F5F3'], ['#B03A6E', '#FBEEF3'],
    ['#A84200', '#FFF4E8'], ['#5B4FA8', '#F1EEF9']
  ];

  function sansAccent(s) {
    s = String(s || '').toLowerCase();
    return s.normalize ? s.normalize('NFD').replace(/[̀-ͯ]/g, '') : s;
  }

  function poserStyle() {
    if (document.getElementById('vmdStyle')) return;
    var st = document.createElement('style');
    st.id = 'vmdStyle';
    st.textContent = [
      /* (3,2,0) : bat la règle de survol `*:has(> #vrtPlus):hover > #vrtPlus[hidden]`
         (2,2,0), qui viserait <body> une fois la fenêtre posée à sa racine. */
      '#vrtPlus#vrtPlus#vrtPlus.vmd[hidden]{display:none!important}',
      '#vrtPlus.vmd{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;',
        'padding:24px;background:rgba(0,17,54,.42);-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);',
        'animation:vmdFond .18s ease-out;font-family:Poppins,system-ui,sans-serif}',
      '.vmd-c{position:relative;width:100%;max-width:1060px;max-height:min(86vh,860px);display:flex;flex-direction:column;',
        'background:#fff;border-radius:18px;box-shadow:0 30px 80px rgba(0,17,54,.28);overflow:hidden;',
        'animation:vmdCarte .22s cubic-bezier(.22,1,.36,1)}',
      '.vmd-h{padding:26px 32px 18px;border-bottom:1px solid #E7EBF3}',
      '.vmd-h h2{margin:0 0 6px;font:600 26px/1.2 Poppins,system-ui,sans-serif;color:#001136}',
      '.vmd-h p{margin:0 0 16px;font:400 14.5px/1.5 Poppins,system-ui,sans-serif;color:#5A6275}',
      '.vmd-x{position:absolute;top:18px;right:18px;width:40px;height:40px;border:0;border-radius:50%;background:transparent;',
        'color:#001136;cursor:pointer;display:flex;align-items:center;justify-content:center}',
      '.vmd-x:hover,.vmd-x:focus-visible{background:#EEF3FC;outline:none}',
      '.vmd-r{position:relative}',
      '.vmd-r svg{position:absolute;left:16px;top:50%;transform:translateY(-50%);color:#6E7385;pointer-events:none}',
      '.vmd-r input{width:100%;box-sizing:border-box;height:52px;padding:0 16px 0 46px;border:1px solid #D5DCEA;border-radius:12px;',
        'font:400 16px Poppins,system-ui,sans-serif;color:#001136;background:#fff;outline:none;transition:border-color .15s,box-shadow .15s}',
      '.vmd-r input::placeholder{color:#8A90A0}',
      '.vmd-r input:focus{border-color:#1E499B;box-shadow:0 0 0 3px rgba(30,73,155,.14)}',
      /* Colonnes « journal » et non grille : le groupe Élève (une entrée) ne
         doit pas laisser un trou de la hauteur du groupe Parent (sept). */
      '.vmd-b{flex:1 1 auto;min-height:0;overflow:auto;overscroll-behavior:contain;padding:18px 32px 28px}',
      /* Les colonnes vivent DANS la zone qui défile : posées sur elle, une
         hauteur bornée envoyait les groupes en trop dans des colonnes
         débordant sur le côté (au téléphone, seul « Élève » restait visible). */
      '.vmd-cols{columns:2;column-gap:44px}',
      '.vmd-g{min-width:0;margin-bottom:14px;break-inside:avoid;-webkit-column-break-inside:avoid}',
      '.vmd-g[hidden]{display:none}',
      '.vmd-t{margin:10px 0 6px;padding:0 12px;font:600 12.5px Poppins,system-ui,sans-serif;letter-spacing:.09em;text-transform:uppercase;color:var(--vt)}',
      '.vmd-t small{margin-left:8px;font:400 12.5px Poppins,system-ui,sans-serif;letter-spacing:0;text-transform:none;color:#8A90A0}',
      '.vmd-i{display:block;width:100%;box-sizing:border-box;margin:0;padding:9px 12px;border:0;border-radius:10px;background:none;',
        'text-align:left;text-decoration:none;cursor:pointer;color:#001136;font:inherit;line-height:1.45;transition:background .15s}',
      '.vmd-i[hidden]{display:none}',
      '.vmd-i:hover,.vmd-i:focus-visible{background:var(--vf);outline:none}',
      '.vmd-i:focus-visible{box-shadow:0 0 0 2px var(--vt) inset}',
      '.vmd-n{font:500 16px Poppins,system-ui,sans-serif;color:#001136;margin-right:10px}',
      '.vmd-d{font:400 13.5px Poppins,system-ui,sans-serif;color:#6E7385}',
      '.vmd-l{display:inline-block;margin-left:8px;vertical-align:-1px;color:#5B4FA8}',
      '.vmd-v{column-span:all;margin:24px 0;text-align:center;font:400 15px Poppins,system-ui,sans-serif;color:#5A6275}',
      '.vmd-v[hidden]{display:none}',
      '.vmd-k{display:inline-flex;align-items:center;margin-left:8px;padding:1px 8px;border-radius:999px;background:#EEF3FC;',
        'color:#1E499B;font:600 11.5px/1.6 Poppins,system-ui,sans-serif}',
      'html.vmd-ouvert,html.vmd-ouvert body{overflow:hidden!important}',
      /* Téléphone : la fenêtre prend l'écran ; le menu burger ne porte plus que
         l'entrée « Toutes les rubriques » au lieu de 22 lignes. */
      '.vmn.vmn-mob{display:none!important}',
      '.vmd-o{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;box-sizing:border-box;margin-top:6px;',
        'padding:12px 14px;border:1px solid #DCE3F0;border-radius:12px;background:#fff;cursor:pointer;',
        'font:500 15px Poppins,system-ui,sans-serif;color:#001136;text-align:left}',
      /* `.vrt-hab button` (habillage) remet le padding des boutons à zéro. */
      '#vrtBurger button.vmd-o.vmd-o{padding:12px 14px!important;margin-top:6px!important}',
      '.vmd-o:hover,.vmd-o:focus-visible{background:#EEF3FC;outline:none}',
      '@media (max-width:760px){',
        '#vrtPlus.vmd{padding:0;align-items:stretch}',
        '.vmd-c{max-height:none;height:100%;border-radius:0}',
        '.vmd-h{padding:20px 16px 14px}',
        '.vmd-h h2{font-size:22px}',
        '.vmd-x{top:12px;right:8px}',
        '.vmd-b{padding:10px 16px 28px}',
        '.vmd-cols{columns:1}',
        '.vmd-n{display:block;margin:0}',
      '}',
      '@keyframes vmdFond{from{opacity:0}to{opacity:1}}',
      '@keyframes vmdCarte{from{opacity:0;transform:translateY(10px) scale(.985)}to{opacity:1;transform:none}}',
      '@media (prefers-reduced-motion:reduce){#vrtPlus.vmd,.vmd-c{animation:none}.vmd-i,.vmd-r input{transition:none}}'
    ].join('');
    document.head.appendChild(st);
  }

  function fermer() {
    var S = window.VRT && window.VRT.etat;
    if (S && S.plus) { window.VRT.act('basculerPlus'); }
    else { var f = document.getElementById('vrtPlus'); if (f) f.hidden = true; }
  }
  function ouvrir() {
    var S = window.VRT && window.VRT.etat;
    if (S) { S.burger = false; S.plus = false; window.VRT.act('basculerPlus'); }
    else { var f = document.getElementById('vrtPlus'); if (f) f.hidden = false; }
  }

  function construire() {
    var ancien = document.getElementById('vrtPlus');
    if (!ancien || ancien.classList.contains('vmd')) return;
    var cols = ancien.querySelectorAll('.vmn-col');
    if (!cols.length) return;

    var corps = document.createElement('div');
    corps.className = 'vmd-b';
    var grille = document.createElement('div');
    grille.className = 'vmd-cols';
    corps.appendChild(grille);
    var total = 0;
    [].forEach.call(cols, function (col, k) {
      var t = TEINTES[k % TEINTES.length];
      var g = document.createElement('section');
      g.className = 'vmd-g';
      g.style.setProperty('--vt', t[0]);
      g.style.setProperty('--vf', t[1]);
      var titre = col.querySelector('.vmn-t');
      var sous = titre && titre.querySelector('small');
      var nomGroupe = titre ? (titre.firstChild && titre.firstChild.nodeType === 3 ? titre.firstChild.nodeValue : titre.textContent) : '';
      var h = document.createElement('h3');
      h.className = 'vmd-t';
      h.textContent = String(nomGroupe).trim();
      if (sous) { var sm = document.createElement('small'); sm.textContent = sous.textContent.trim(); h.appendChild(sm); }
      g.appendChild(h);
      [].forEach.call(col.querySelectorAll('.vmn-i'), function (e) {
        var x = e.querySelector('.vmn-x');
        var d = x && x.querySelector('small');
        var nom = x ? (x.firstChild && x.firstChild.nodeType === 3 ? x.firstChild.nodeValue : x.textContent) : e.textContent;
        var n = e.cloneNode(false);          // garde href, onclick, data-go, type
        n.className = 'vmd-i';
        n.removeAttribute('style');
        var sn = document.createElement('span'); sn.className = 'vmd-n'; sn.textContent = String(nom).trim(); n.appendChild(sn);
        if (d) { var sd = document.createElement('span'); sd.className = 'vmd-d'; sd.textContent = d.textContent.trim(); n.appendChild(sd); }
        if (e.querySelector('.vmn-l')) {
          var l = document.createElement('span'); l.className = 'vmd-l'; l.title = 'Réservé aux membres inscrits';
          l.innerHTML = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg><span class="vsr">Réservé aux membres inscrits</span>';
          n.appendChild(l);
        }
        n.setAttribute('data-vmd-cle', sansAccent(nomGroupe + ' ' + n.textContent));
        g.appendChild(n);
        total++;
      });
      grille.appendChild(g);
    });
    var vide = document.createElement('p');
    vide.className = 'vmd-v'; vide.hidden = true;
    vide.textContent = 'Aucune rubrique ne correspond. Essayez un autre mot, ou ouvrez le plan du site.';
    corps.appendChild(vide);

    var f = document.createElement('div');
    f.id = 'vrtPlus';
    f.className = 'vmd';
    f.hidden = true;
    f.setAttribute('role', 'dialog');
    f.setAttribute('aria-modal', 'true');
    f.setAttribute('aria-labelledby', 'vmdTitre');
    f.innerHTML = '<div class="vmd-c">'
      + '<div class="vmd-h">'
      +   '<h2 id="vmdTitre">Plus</h2>'
      +   '<p>Toutes les rubriques (' + total + '), regroupées par profil. Rien n’a été retiré : les plus utiles restent dans la barre.</p>'
      +   '<div class="vmd-r"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'
      +   '<input type="search" id="vmdRech" autocomplete="off" placeholder="Rechercher une rubrique (orientation, abonnement, corrigés…)" aria-label="Rechercher une rubrique"></div>'
      +   '<button type="button" class="vmd-x" aria-label="Fermer"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>'
      + '</div></div>';
    f.firstChild.appendChild(corps);

    ancien.parentNode.removeChild(ancien);
    document.body.appendChild(f);

    var champ = f.querySelector('#vmdRech');
    var entrees = f.querySelectorAll('.vmd-i');
    var groupes = f.querySelectorAll('.vmd-g');
    function filtrer() {
      var mots = sansAccent(champ.value).split(/\s+/).filter(Boolean);
      var vus = 0;
      [].forEach.call(entrees, function (e) {
        var cle = e.getAttribute('data-vmd-cle');
        var ok = mots.every(function (m) { return cle.indexOf(m) >= 0; });
        e.hidden = !ok; if (ok) vus++;
      });
      [].forEach.call(groupes, function (g) { g.hidden = !g.querySelector('.vmd-i:not([hidden])'); });
      vide.hidden = vus > 0;
    }
    champ.addEventListener('input', filtrer);
    champ.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      var premier = f.querySelector('.vmd-i:not([hidden])');
      if (premier) { e.preventDefault(); premier.click(); }
    });
    f.querySelector('.vmd-x').addEventListener('click', fermer);
    f.addEventListener('click', function (e) {
      if (e.target === f) { fermer(); return; }
      if (e.target.closest && e.target.closest('.vmd-i')) setTimeout(fermer, 0);
    });
    /* Tabulation tenue dans la fenêtre. */
    f.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var foc = [].filter.call(f.querySelectorAll('input,button,a[href]'), function (x) { return !x.hidden && x.offsetParent !== null; });
      if (!foc.length) return;
      var a = foc[0], z = foc[foc.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    });

    var retour = null;
    new MutationObserver(function () {
      var ouvert = !f.hidden;
      document.documentElement.classList.toggle('vmd-ouvert', ouvert);
      if (ouvert) {
        retour = document.activeElement;
        champ.value = ''; filtrer();
        f.querySelector('.vmd-b').scrollTop = 0;
        /* Au doigt, on ne fait pas surgir le clavier sur toute la liste. */
        var tactile = window.matchMedia && window.matchMedia('(pointer:coarse)').matches;
        setTimeout(function () { (tactile ? f.querySelector('.vmd-x') : champ).focus(); }, 30);
      } else if (retour && retour.focus && f.contains(document.activeElement)) {
        try { retour.focus(); } catch (e) {}
      }
    }).observe(f, { attributes: true, attributeFilter: ['hidden'] });

    /* Le bouton « Plus » de la barre annonce le nombre de rubriques. */
    var btn = document.querySelector('[onclick*="basculerPlus"]');
    if (btn && !btn.querySelector('.vmd-k')) {
      var k = document.createElement('span');
      k.className = 'vmd-k'; k.textContent = String(total);
      k.setAttribute('aria-label', total + ' rubriques');
      var chevron = btn.querySelector('svg');
      if (chevron) chevron.style.display = 'none';
      btn.appendChild(k);
      btn.setAttribute('aria-haspopup', 'dialog');
    }

    /* Menu téléphone : une entrée à la place des 22. */
    var burger = document.getElementById('vrtBurger');
    if (burger && !burger.querySelector('[data-vmd-ouvrir]')) {
      var o = document.createElement('button');
      o.type = 'button'; o.className = 'vmd-o'; o.setAttribute('data-vmd-ouvrir', '');
      o.innerHTML = '<span>Toutes les rubriques</span><span class="vmd-k">' + total + '</span>';
      o.addEventListener('click', function (e) { e.preventDefault(); ouvrir(); });
      burger.appendChild(o);
    }
  }

  function demarrer() { try { poserStyle(); construire(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();

/* ============================================================================
 *  ICÔNES 3D DES PAGES DE COURS SUR LES PAGES HABILLÉES  (02/12/2026)
 *
 *  « Sur les autres pages, harmonise les icônes, numérotations, 3D » (Jacques).
 *  Les pages de cours d'Apprendre affichent des illustrations 3D (assets/3d/,
 *  WebP 128 px) là où les pages habillées gardaient l'icône au trait du sprite.
 *  Même substitution qu'apprendre/commun.js (en3d, tables M3D et I3D — À GARDER
 *  ÉGALES) : chaque <svg><use href="…#id"> dont l'id a son illustration devient
 *  l'image 3D, à la même taille. La barre, les menus, le pied et les bulles
 *  gardent leurs pictogrammes d'interface ; l'accueil (vitrine) et l'application
 *  ne sont pas touchés (« conserve l'accueil », Jacques). Les coches (i-check),
 *  flèches et pictos d'action restent au trait : ce ne sont pas des illustrations.
 * ==========================================================================*/
(function () {
  'use strict';
  if (!document.querySelector('link[href*="veritas-habillage.css"]')) return;
  if (/app\.html|VERITAS_v/i.test(location.pathname)) return;
  var D3 = '/assets/3d/';
  var M3D = { 'm-francais': 'r-francais', 'm-anglais': 'r-anglais', 'm-maths': 'r-maths', 'm-pct': 'r-physique', 'm-pct-violet': 'r-physique',
    'm-pct-orange': 'r-chimie', 'm-svt': 'r-svt', 'm-histoire': 'r-histoire', 'm-geo': 'r-globe', 'm-ecm': 'r-ecm', 'm-philo': 'r-parchemin',
    'm-info': 'r-info', 'm-langues-bleu': 'r-allemand', 'm-langues-orange': 'r-espagnol', 'm-langues-vert': 'r-italien',
    'm-langues': 'r-chinois', 'm-langues-teal': 'r-arabe', 'm-lcn': 'r-tambour', 'm-lcn-violet': 'r-couronne',
    'm-antique': 'r-antique', 'm-antique-teal': 'r-bouclier', 'm-eps': 'r-ballon', 'm-arts': 'r-palette', 'm-tm': 'r-outils',
    'm-esf': 'r-marmite', 'm-orient': 'r-boussole', 'p-eleve': 'r-profil', 'p-parent': 'r-maison', 'p-enseignant': 'r-ecole' };
  var I3D = { 'i-megaphone': 'r-megaphone', 'i-calendar': 'r-calendrier', 'i-clipboard-check': 'r-presse-papier', 'i-pen': 'r-crayon',
    'i-award': 'r-trophee', 'i-badge': 'r-trophee', 'i-message': 'r-bulle', 'i-clock': 'r-horloge', 'i-book-open': 'r-livre-ouvert',
    'i-book': 'r-livre', 'i-target': 'r-cible', 'i-globe': 'r-globe', 'i-map': 'r-globe', 'i-flask': 'r-chimie', 'i-feather': 'r-stylo',
    'i-calculator': 'r-calculatrice', 'i-compass': 'r-boussole', 'i-home': 'r-maison', 'i-annales': 'r-copies', 'i-gauge': 'r-progres',
    'i-key': 'r-cadenas', 'i-lock': 'r-cadenas', 'i-lightbulb': 'r-ampoule', 'i-star': 'r-etoile', 'i-school': 'r-ecole',
    'i-graduation': 'r-diplome', 'i-users': 'r-groupe', 'i-search': 'r-loupe', 'i-play': 'r-lecture', 'i-gamepad': 'r-manette',
    'i-file-text': 'r-livre', 'i-puzzle': 'r-manette',
    'i-notebook': 'r-livres', 'i-backpack': 'r-diplome', 'i-scan': 'r-qr', 'i-type': 'r-lecture', 'i-teacher': 'r-tableau',
    'i-bot': 'r-mascotte', 'i-volume': 'r-smartphone', 'i-chart': 'r-progres',
    /* pictogrammes « lc- » de l'habillage, quand ils illustrent un contenu */
    'lc-graduation': 'r-diplome', 'lc-bookopen': 'r-livre-ouvert', 'lc-book': 'r-livre', 'lc-target': 'r-cible', 'lc-compass': 'r-boussole',
    'lc-brain': 'r-ampoule', 'lc-trophy': 'r-trophee', 'lc-award': 'r-trophee', 'lc-calendar': 'r-calendrier', 'lc-gift': 'r-cadeau',
    'lc-megaphone': 'r-megaphone', 'lc-users': 'r-groupe', 'lc-qr': 'r-qr', 'lc-shop': 'r-livres', 'lc-wallet': 'r-portefeuille',
    'lc-calculator': 'r-calculatrice', 'lc-sparkles': 'r-etincelles',
    'lc-checkcircle': 'r-coche', 'lc-coins': 'r-portefeuille', 'lc-trending': 'r-progres', 'lc-game': 'r-manette',
    'lc-globe': 'r-globe', 'lc-monitor': 'r-smartphone', 'lc-doc': 'r-copies', 'lc-map': 'r-globe', 'lc-university': 'r-ecole',
    'lc-swords': 'r-bouclier', 'lc-clock': 'r-horloge', 'lc-users': 'r-groupe', 'lc-clipboard': 'r-presse-papier',
    'lc-handshake': 'r-groupe', 'lc-presentation': 'r-tableau',
    /* 03/12/2026 : pictogrammes restés au trait, relevés page par page sur la prod */
    'i-grid': 'r-tableau', 'i-steps': 'r-progres', 'i-eye': 'r-loupe', 'i-scale': 'r-ecm', 'i-tool': 'r-outils',
    'i-refresh': 'r-sablier', 'i-warning': 'r-ampoule', 'i-credit-card': 'r-smartphone', 'i-shield': 'r-bouclier',
    'i-briefcase': 'r-outils', 'i-box': 'r-cadeau', 'lc-chart': 'r-progres', 'lc-flask': 'r-chimie', 'lc-play': 'r-lecture' };
  /* 03/12/2026 « mets les icônes plus réalistes » (Jacques) : là où l'icône
     représente des PERSONNES, l'illustration photographique (ph-*) remplace le
     personnage 3D, recadrée en rond. */
  var PHOTOS = { 'i-users': 'ph-equipe', 'lc-users': 'ph-equipe', 'lc-handshake': 'ph-partenaires', 'i-teacher': 'ph-enseignant',
    'lc-presentation': 'ph-enseignant', 'i-backpack': 'ph-eleve', 'p-eleve': 'ph-eleve', 'p-parent': 'ph-parents', 'p-enseignant': 'ph-enseignant' };
  /* Dans un TITRE de profil (plan du site), l'icône devient l'illustration du profil. */
  var PROFILS = { 'lc-graduation': 'ph-eleve', 'lc-users': 'ph-parents', 'lc-presentation': 'ph-enseignant', 'lc-handshake': 'ph-partenaires', 'lc-globe': 'ph-centre' };
  var HORS = 'nav, footer, header.vrt-barre, #vrtPlus, #vrtBurger, .vmn, .vmd, [id^="vrtIA"], [id^="vrtTrad"], .no3d, button[aria-label], .vrt-bulle';
  function poser(racine) {
    (racine || document).querySelectorAll('svg > use').forEach(function (u) {
      var h = u.getAttribute('href') || u.getAttribute('xlink:href') || '', id = h.split('#')[1], s = u.parentNode,
          impose = s && s.getAttribute && s.getAttribute('data-3d'), f = impose || M3D[id] || I3D[id];
      /* La coche n'est une illustration que dans un médaillon (« Les corrigés en ligne ») ; dans une liste, elle reste un pictogramme. */
      if (!f && (id === 'i-check' || id === 'lc-checkcircle') && s && s.parentNode && s.parentNode.matches && s.parentNode.matches('.ic,.ico,.disc,.med,.medaillon')) f = 'r-coche';
      if (!f || !s || !s.parentNode || u.id || (s.closest && s.closest(HORS))) return;
      var titre = s.closest && s.closest('h2') && PROFILS[id];
      if (titre) f = PROFILS[id];
      var photo = !titre && !impose && PHOTOS[id];
      if (photo) f = photo;
      var t = parseInt(s.getAttribute('width'), 10) || Math.round(s.getBoundingClientRect().width) || 24;
      t = Math.max(18, Math.round(t * 1.15));     /* le dessin 3D a de l'air autour : un cran plus grand */
      var im = document.createElement('img');
      im.className = 'i3d ' + (titre ? 'i3d-profil ' : '') + (photo ? 'i3d-photo ' : '') + (s.getAttribute('class') || '');
      /* 08/12/2026 : variante 64 px (/assets/3d/p/) quand elle suffit — la taille est fixée en ligne ci-dessous */
      im.srcset = D3 + 'p/' + f + '.webp 64w, ' + D3 + f + '.webp 128w'; im.sizes = t + 'px';
      im.src = D3 + f + '.webp'; im.width = t; im.height = t; im.alt = ''; im.setAttribute('aria-hidden', 'true');
      im.decoding = 'async'; im.loading = 'eager'; im.draggable = false;
      im.style.cssText = 'width:' + t + 'px;height:' + t + 'px;object-fit:contain;vertical-align:middle';
      s.parentNode.replaceChild(im, s);
    });
  }
  function demarrer() { try { poser(); setTimeout(function () { poser(); }, 1500); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
  else demarrer();
})();

/* ============================================================================
 *  AVATAR DU PROF. AMBASSA DANS LA BULLE IA  (02/12/2026)
 *  « Change l'avatar IA » (Jacques) : la bulle flottante portait un cerveau
 *  violet ; elle prend la photo du Prof. Ambassa, comme dans Apprendre (point
 *  doré, liseré or). Le bouton et son comportement ne changent pas.
 * ==========================================================================*/
(function () {
  'use strict';
  function poser() {
    var b = document.querySelector('button[aria-label="Professeur Ambassa"]');
    if (!b || b.getAttribute('data-avatar')) return;
    b.setAttribute('data-avatar', '1');
    b.innerHTML = '<img src="/assets/ambassa-avatar.webp" alt="" width="56" height="56" loading="eager" style="width:100%;height:100%;border-radius:50%;object-fit:cover;display:block">'
      + '<span aria-hidden="true" style="position:absolute;right:2px;bottom:2px;width:13px;height:13px;border-radius:50%;background:#FFC93C;border:2px solid #fff"></span>';
    b.style.background = '#fff';
    b.style.padding = '0';
    b.style.boxShadow = '0 10px 26px rgba(0,17,54,.22),0 0 0 2px #FFC93C';
    b.style.position = b.style.position || 'relative';
    b.style.overflow = 'visible';
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poser); else poser();
  setTimeout(poser, 1200);
})();

/* ============================================================================
 *  ILLUSTRATIONS 3D VARIÉES DANS UNE MÊME GRILLE  (08/12/2026)
 *  « Même icônes, varie » (Jacques) : charge le module partagé
 *  assets/varier3d.js, avec la version de ce fichier-ci — la CI la recalcule
 *  d'après le contenu de TOUS les assets, varier3d.js compris : une
 *  modification du module change donc l'URL, jamais de vieux cache.
 * ==========================================================================*/
(function () {
  'use strict';
  if (window.vrtVarier3d || document.querySelector('script[src*="/assets/varier3d.js"]')) return;
  var moi = document.currentScript || document.querySelector('script[src*="/assets/vitrine.js"]');
  var v = ((moi && moi.src) || '').split('?v=')[1] || '1';
  var s = document.createElement('script');
  s.src = '/assets/varier3d.js?v=' + v; s.defer = true;
  (document.head || document.documentElement).appendChild(s);
})();
