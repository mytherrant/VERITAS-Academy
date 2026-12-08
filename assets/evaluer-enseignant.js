/* VÉRITAS — Évaluation par lien : l'espace de l'enseignant (03/12/2026).
 * © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.
 *
 * L'enseignant choisit une épreuve VÉRITAS (séquentielle, examen blanc,
 * annale), la publie en UN lien à envoyer par WhatsApp, suit les copies en
 * direct et corrige en ligne, corrigé en regard. Les élèves composent AVEC OU
 * SANS COMPTE : le lien reste toujours ouvert à qui l'a reçu. Rattacher
 * l'évaluation à une classe ajoute seulement la carte dans le forum de la
 * classe (élèves inscrits) — jamais une obligation de compte.
 */
(function () {
  'use strict';
  var API = (window.VRT_EVAL || {}).api || '/api/evaluer.php';
  var racine = document.getElementById('ens');
  var DROITS = null, CATALOGUE = null, CLASSES = null;
  var vueSuivi = null, minuterie = null;
  var choix = [];          // épreuves retenues (1 à 3 : sujets A, B, C)
  var aPartager = null;    // évaluation tout juste publiée : son panneau s'ouvre sur la liste
  var PREP = null;         // préparation en lot par Ambassa : { j, fait, total, texte, actif, arret }

  /* ── Outils ─────────────────────────────────────────────────────────── */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(id) { return document.getElementById(id); }
  function jeton() { try { return localStorage.getItem('vrt_app_jeton') || ''; } catch (e) { return ''; } }
  function poserJeton(t) { try { if (t) localStorage.setItem('vrt_app_jeton', t); else localStorage.removeItem('vrt_app_jeton'); } catch (e) { /* navigation privée */ } }
  function api(corps) {
    corps.token = jeton();
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps), credentials: 'same-origin' })
      .then(function (r) { return r.json(); });
  }
  function apiBlob(corps) {
    corps.token = jeton();
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps), credentials: 'same-origin' })
      .then(function (r) { var t = r.headers.get('Content-Type') || ''; if (!r.ok || t.indexOf('image/') !== 0) throw new Error('photo'); return r.blob(); });
  }
  function duree(min) { return min >= 60 ? Math.floor(min / 60) + ' h' + (min % 60 ? ' ' + String(min % 60).padStart(2, '0') : '') : min + ' min'; }
  function date(t) { return t ? new Date(t * 1000).toLocaleString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—'; }
  function heure(t) { return t ? new Date(t * 1000).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '—'; }
  function note(n) { return n == null ? '—' : String(Math.round(n * 100) / 100).replace('.', ','); }
  /* Valeur d'un <input type="datetime-local"> (heure du téléphone) ↔ millisecondes. */
  function versChamp(ms) { var d = new Date(ms - new Date(ms).getTimezoneOffset() * 60000); return d.toISOString().slice(0, 16); }
  var RAISONS = {
    connexion: 'Connectez-vous avec votre compte enseignant VÉRITAS.', identifiants: 'Identifiant ou mot de passe incorrect.',
    formule: "Les évaluations par lien sont incluses dans les formules Prof. Votre compte n'en a pas encore.",
    quota: 'Vous avez atteint le nombre d\'évaluations de votre formule pour ce mois.', epreuves: 'Choisissez de 1 à 3 épreuves.',
    epreuve_inconnue: 'Épreuve inconnue.', page_absente: "La page de cette épreuve est introuvable.",
    non_depose: "La suite de cette épreuve n'est pas encore déposée sur le serveur : choisissez-en une autre.",
    classe_inconnue: 'Classe introuvable.', introuvable: 'Évaluation introuvable.', aucune_note: "Aucune copie n'est encore validée.",
    debit: 'Trop de demandes : réessayez dans quelques secondes.', indisponible: 'Le serveur est momentanément indisponible.',
    nom: 'Donnez un nom à la classe.', trop_de_classes: 'Nombre maximal de classes atteint (30).', texte: 'Écrivez le texte.',
    copie_inconnue: 'Copie introuvable.', formule_prof: "Cette épreuve est réservée aux formules Prof. L'essai porte sur les annales corrigées.", photo_inconnue: 'Photo introuvable.',
    quota_ia: "Vous avez utilisé les corrections préparées par Ambassa de votre formule pour ce mois. Vous pouvez toujours corriger vous-même.",
    ia_indisponible: "Ambassa est momentanément indisponible. Réessayez dans quelques minutes, ou corrigez vous-même.",
    ia_illisible: "La réponse d'Ambassa était inexploitable. Réessayez.", copie_en_cours: "L'élève compose encore : attendez la remise, ou ramassez la copie.",
    bareme_zone: "Cette partie n'a pas de barème détecté : notez-la vous-même.", zone: 'Partie introuvable.',
    occupe: 'Ambassa termine une autre copie : réessayez dans un instant.', quota_copie: "Cette copie a déjà reçu tous les avis d'Ambassa permis pour ce mois.",
    photos_absentes: 'Les photos de cette partie sont introuvables sur le serveur : corrigez-la vous-même.',
    matiere_hors_formule: "Cette épreuve est dans une matière que votre formule ne couvre pas. Passez à Prof 2 matières ou Prof toutes matières.",
    matiere_a_retenir: "Cet aperçu montre le corrigé : il retient d'abord la matière de l'épreuve dans votre formule.",
    matiere_a_choisir:"Les épreuves de Sciences s'ouvrent avec la PCT ou les SVT : publiez d'abord une épreuve de votre matière."
  };
  var CONFIANCE = { haute: 'lecture sûre', moyenne: 'à vérifier', faible: 'à vérifier de près' };
  /* ── Style Apprendre (08/12/2026, demande de Jacques) : icônes 3D d'Apprendre,
     une couleur par matière, en-têtes à surtitre coloré. Aucun émoji. ─────── */
  var TONS = [['#1E499B', '#EDF2FB'], ['#0E7C86', '#E9F5F6'], ['#5B4FA8', '#F0EDF9'], ['#B03A6E', '#FBEFF4'], ['#007E11', '#EAF6EC'], ['#C24E00', '#FDF1E8']];
  var MATIERES = [ /* [motif, illustration, couleur, teinte] — couleurs des pages Apprendre */
    [/math/i, 'r-maths', '#0E7C86', '#DDF2F4'], [/fran/i, 'r-francais', '#1E499B', '#EDF2FB'], [/anglais|english/i, 'r-anglais', '#B03A6E', '#FBEFF4'],
    [/chimie/i, 'r-chimie', '#5B4FA8', '#F0EDF9'], [/physique|pct|techno/i, 'r-physique', '#5B4FA8', '#F0EDF9'], [/svt|vie et de la terre|biolog/i, 'r-svt', '#007E11', '#EAF6EC'],
    [/histoire/i, 'r-histoire', '#C24E00', '#FDF1E8'], [/g[ée]o/i, 'r-globe', '#0E7C86', '#E9F5F6'], [/ecm|civique|citoyen/i, 'r-ecm', '#1E499B', '#EDF2FB'],
    [/philo/i, 'r-parchemin', '#5B4FA8', '#F0EDF9'], [/info/i, 'r-info', '#1E499B', '#EDF2FB'], [/allemand/i, 'r-allemand', '#B03A6E', '#FBEFF4'],
    [/espagnol/i, 'r-espagnol', '#C24E00', '#FDF1E8']
  ];
  function matiere(nom) { for (var i = 0; i < MATIERES.length; i++) if (MATIERES[i][0].test(nom || '')) return MATIERES[i]; return [null, 'r-copies', '#1E499B', '#EDF2FB']; }
  function ton(i) { var t = TONS[i % TONS.length]; return '--k:' + t[0] + ';--cp:' + t[1]; }
  function tonMat(nom) { var m = matiere(nom); return '--k:' + m[2] + ';--cp:' + m[3]; }
  function i3d(nom, t) { return '<img class="ev-i3d" src="/assets/3d/' + nom + '.webp" width="' + t + '" height="' + t + '" alt="" aria-hidden="true" decoding="async" draggable="false">'; }
  /* En-tête de section : illustration, surtitre en couleur, titre souligné du dégradé VÉRITAS. */
  function tete(nom, sur, titre, style, h) {
    h = h || 'h2';
    return '<div class="ev-vt" style="' + style + '">' + i3d(nom, 46) + '<div class="ev-vt-x">' + (sur ? '<small>' + sur + '</small>' : '') + '<' + h + '>' + titre + '</' + h + '></div></div>';
  }
  function msg(r) { return RAISONS[r && r.raison] || (r && r.error) || 'Une erreur est survenue.'; }
  function alerte(texte, type) { return '<div class="ev-alerte ev-' + (type || 'erreur') + '" role="alert">' + texte + '</div>'; }
  function afficher(html) { racine.innerHTML = html; }
  function arreterSuivi() { if (minuterie) { clearInterval(minuterie); minuterie = null; } vueSuivi = null; }
  function copier(texte, bouton) {
    var fini = function () { if (bouton) { var a = bouton.textContent; bouton.textContent = 'Copié'; setTimeout(function () { bouton.textContent = a; }, 1600); } };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(texte).then(fini, function () { window.prompt('Copiez :', texte); });
    else { window.prompt('Copiez :', texte); }
  }
  function telecharger(nom, contenu, type) {
    var url = URL.createObjectURL(new Blob([contenu], { type: type }));
    var a = document.createElement('a'); a.href = url; a.download = nom; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1000);
  }

  /* ── 0. Connexion ───────────────────────────────────────────────────── */
  function demarrer() {
    if (!jeton()) return connexion();
    api({ action: 'droits' }).then(function (r) {
      if (!r.ok && r.raison === 'connexion') { poserJeton(''); return connexion(); }
      if (!r.ok && r.raison === 'formule') return sansFormule();
      if (!r.ok) return afficher(alerte(esc(msg(r))));
      DROITS = r;
      var qui = $('evQui'); qui.hidden = false; qui.textContent = r.nom;
      onglets('liste');
    }).catch(function () { afficher(alerte('Réseau indisponible. Rechargez la page.')); });
  }
  function connexion(erreur) {
    afficher('<div class="ev-carte ev-entete" style="max-width:460px;margin:20px auto">'
      + tete('r-ecole', 'Évaluations par lien', 'Espace enseignant', ton(0), 'h1') + '<p class="ev-sous">Évaluations par lien : vos élèves composent depuis chez eux, vous corrigez en ligne.</p>'
      + (erreur ? alerte(esc(erreur)) : '')
      + '<form id="fCx" class="ev-grille" style="grid-template-columns:1fr">'
      + '<label>Identifiant, e-mail ou téléphone<input id="cxL" autocomplete="username" required></label>'
      + '<label>Mot de passe<input id="cxP" type="password" autocomplete="current-password" required></label>'
      + '<button class="ev-btn ev-principal" type="submit">Se connecter</button></form>'
      + '<p class="ev-note">Pas encore de compte enseignant ? <a href="/app.html#inscription">Créez-le</a>, puis choisissez une <a href="/app.html#tarifs">formule Prof</a>. Deux évaluations d\'essai sont offertes.</p></div>');
    $('fCx').onsubmit = function (e) {
      e.preventDefault();
      api({ action: 'connexion', login: $('cxL').value.trim(), password: $('cxP').value }).then(function (r) {
        if (!r.ok) return connexion(msg(r));
        poserJeton(r.token);
        demarrer();
      }).catch(function () { connexion('Réseau indisponible.'); });
    };
  }
  function sansFormule() {
    afficher('<div class="ev-carte ev-entete">' + tete('r-diplome', 'Formules Prof', 'Évaluations par lien', ton(2), 'h1') + alerte(RAISONS.formule, 'info')
      + '<p>Les formules Prof incluent les évaluations par lien : 10 par mois (Prof 3 matières), 25 (Prof 6), illimitées (Prof toutes matières). Un compte enseignant a droit à 2 évaluations d\'essai.</p>'
      + '<p><a class="ev-btn ev-principal" href="/app.html#tarifs">Voir les formules</a></p>'
      + '<p class="ev-lien-bas"><button class="ev-btn ev-second ev-petit" id="bDecx">Changer de compte</button></p></div>');
    $('bDecx').onclick = function () { poserJeton(''); connexion(); };
  }

  /* ── Onglets ────────────────────────────────────────────────────────── */
  function onglets(vue, arg) {
    arreterSuivi();
    var quota = DROITS.restant < 0 ? 'Évaluations illimitées' : DROITS.restant + ' évaluation' + (DROITS.restant > 1 ? 's' : '') + ' restante' + (DROITS.restant > 1 ? 's' : '') + (DROITS.droits.essai ? ' (essai)' : ' ce mois');
    afficher('<nav class="ev-onglets" aria-label="Rubriques">'
      + ['liste:Mes évaluations:r-copies:0', 'nouvelle:Nouvelle évaluation:r-crayon:5', 'classes:Mes classes:r-groupe:2'].map(function (o) {
        var p = o.split(':'); return '<button type="button" data-v="' + p[0] + '" style="' + ton(+p[3]) + '" aria-pressed="' + (p[0] === vue) + '">' + i3d(p[2], 26) + p[1] + '</button>';
      }).join('') + '<a class="ev-onglet-lien" href="/apprendre/#pour-enseignants" title="Les leçons de vos classes, à projeter ou à ajouter au manuel de la classe">Préparer la leçon dans Apprendre</a>' + '<span class="ev-pastille" style="margin-left:auto">' + esc(quota) + '</span></nav><div id="vue"></div>');
    Array.prototype.forEach.call(racine.querySelectorAll('.ev-onglets button'), function (b) { b.onclick = function () { onglets(b.getAttribute('data-v')); }; });
    ({ liste: liste, nouvelle: nouvelle, classes: classes, suivi: suivi })[vue](arg);
  }
  function pts(z) { return z.pts && !/point|pts?\b|marks?/i.test(z.label) ? ' · ' + note(z.pts) + ' pts' : ''; }
  function zone(html) { $('vue').innerHTML = html; window.scrollTo(0, 0); }
  function rafraichirDroits() { return api({ action: 'droits' }).then(function (r) { if (r.ok) DROITS = r; }); }

  /* ── 1. Mes évaluations ─────────────────────────────────────────────── */
  function liste() {
    zone('<p class="ev-chargement">Chargement des évaluations…</p>');
    api({ action: 'liste' }).then(function (r) {
      if (!r.ok) return zone(alerte(esc(msg(r))));
      if (!r.evaluations.length) { zone('<div class="ev-carte">' + tete('r-copies', 'Mes évaluations', 'Aucune évaluation pour l\'instant', ton(0)) + '<p>Choisissez une épreuve VÉRITAS de votre classe et de votre matière : vous recevez un lien à envoyer par WhatsApp.</p><p class="ev-note">Avant l\'évaluation, les leçons de la séquence sont dans <a href="/apprendre/#pour-enseignants">Apprendre</a> : à projeter en classe ou à ajouter au manuel de la classe.</p><button class="ev-btn ev-principal" id="bNv">Créer ma première évaluation</button></div>'); $('bNv').onclick = function () { onglets('nouvelle'); }; return; }
      zone('<div class="ev-liste">' + r.evaluations.map(function (e) {
        return '<article class="ev-carte ev-eval" style="' + tonMat(e.matiere) + '"><div class="ev-ligne"><div class="ev-eval-t">' + i3d(matiere(e.matiere)[1], 44) + '<div><span class="ev-badge ev-b-' + e.etat + '">' + ({ a_venir: 'À venir', ouverte: 'Ouverte', close: 'Close' })[e.etat] + '</span>'
          + (e.classeForum ? ' <span class="ev-badge ev-b-a_venir">Forum de classe</span>' : '')
          + '<h3 style="margin:6px 0 2px">' + esc(e.titre) + '</h3><p class="ev-note" style="margin:0">' + esc(e.classe) + ' · ' + duree(e.duree) + (e.nbSujets > 1 ? ' · ' + e.nbSujets + ' sujets' : '') + ' · jusqu\'au ' + esc(date(e.echeance)) + '</p></div></div>'
          + '<div class="ev-actions"><button class="ev-btn ev-principal ev-petit" style="width:auto" data-suivi="' + e.jeton + '">Suivre et corriger</button><button class="ev-btn ev-second ev-petit" data-partage="' + e.jeton + '">Partager</button></div></div>'
          + '<p class="ev-compte">' + e.copies + ' copie' + (e.copies > 1 ? 's' : '') + ' · ' + e.remises + ' remise' + (e.remises > 1 ? 's' : '') + ' · ' + e.enCours + ' en cours · ' + e.notees + ' corrigée' + (e.notees > 1 ? 's' : '') + '</p></article>';
      }).join('') + '</div>');
      var parJeton = {}; r.evaluations.forEach(function (e) { parJeton[e.jeton] = e; });
      Array.prototype.forEach.call($('vue').querySelectorAll('[data-suivi]'), function (b) { b.onclick = function () { onglets('suivi', b.getAttribute('data-suivi')); }; });
      Array.prototype.forEach.call($('vue').querySelectorAll('[data-partage]'), function (b) { b.onclick = function () { partage(parJeton[b.getAttribute('data-partage')]); }; });
      if (aPartager) { partage(aPartager.e, aPartager.forum); aPartager = null; }
    }).catch(function () { zone(alerte('Réseau indisponible.')); });
  }

  /* ── 2. Nouvelle évaluation ─────────────────────────────────────────── */
  var TYPES = { sequentielle: 'Épreuve séquentielle', blanc_trimestre: 'Examen blanc de trimestre', blanc: 'Examen blanc', annale: 'Annale corrigée' };
  function chargerCatalogue() {
    if (CATALOGUE) return Promise.resolve(CATALOGUE);
    return api({ action: 'catalogue' }).then(function (r) { if (!r.ok) throw r; CATALOGUE = r.epreuves; return CATALOGUE; });
  }
  function chargerClasses() {
    return api({ action: 'classe_liste' }).then(function (r) { CLASSES = r.ok ? r.classes : []; return CLASSES; });
  }
  function nouvelle() {
    choix = [];
    zone('<p class="ev-chargement">Chargement des épreuves VÉRITAS…</p>');
    Promise.all([chargerCatalogue(), chargerClasses()]).then(function () {
      var niveaux = []; CATALOGUE.forEach(function (e) { (e.cc || [e.c]).forEach(function (c) { if (niveaux.indexOf(c) < 0) niveaux.push(c); }); });
      var ordre = ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle'];
      niveaux.sort(function (a, b) { var ia = ordre.findIndex(function (o) { return a.indexOf(o) === 0; }), ib = ordre.findIndex(function (o) { return b.indexOf(o) === 0; }); return ia - ib || a.localeCompare(b, 'fr'); });
      zone('<div class="ev-carte">' + tete('r-livre', 'Étape 1', 'L\'épreuve', ton(0)) + '<p class="ev-sous">Les épreuves VÉRITAS de votre classe et de votre matière, avec leur corrigé. Choisissez-en 1, ou 2 à 3 pour donner des sujets différents à des élèves voisins (A, B, C).</p>'
        + '<div class="ev-grille"><label>Classe<select id="fCl"><option value="">Choisir…</option>' + niveaux.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('') + '</select></label>'
        + '<label>Matière<select id="fMa" disabled><option value="">Choisir la classe d\'abord</option></select></label>'
        + '<label>Type<select id="fTy"><option value="">Tous</option>' + Object.keys(TYPES).map(function (t) { return '<option value="' + t + '">' + TYPES[t] + '</option>'; }).join('') + '</select></label>'
        + '<label>Rechercher<input id="fRe" placeholder="séquence 2, BEPC 2019…"></label></div>'
        + '<div id="choixListe" class="ev-choix"></div><div id="choixFaits"></div></div><div id="apercu"></div><div id="reglages"></div>');
      $('fCl').onchange = function () {
        var c = this.value, ms = [];
        CATALOGUE.forEach(function (e) { if ((e.cc || [e.c]).indexOf(c) >= 0 && ms.indexOf(e.m) < 0) ms.push(e.m); });
        ms.sort(function (a, b) { return a.localeCompare(b, 'fr'); });
        $('fMa').disabled = !c; $('fMa').innerHTML = '<option value="">Toutes</option>' + ms.map(function (m) { return '<option>' + esc(m) + '</option>'; }).join('');
        filtrer();
      };
      $('fMa').onchange = filtrer; $('fTy').onchange = filtrer; $('fRe').oninput = filtrer;
      filtrer(); dessinerChoix();
    }).catch(function (r) { zone(alerte(esc(msg(r)))); });
  }
  function filtrer() {
    var c = $('fCl').value, m = $('fMa').value, t = $('fTy').value, q = $('fRe').value.trim().toLowerCase();
    if (!c && !q) { $('choixListe').innerHTML = '<p class="ev-note">Choisissez une classe pour voir ses épreuves.</p>'; return; }
    var l = CATALOGUE.filter(function (e) {
      return (!c || (e.cc || [e.c]).indexOf(c) >= 0) && (!m || e.m === m) && (!t || e.t === t) && (!q || (e.ti + ' ' + e.m + ' ' + e.c + ' ' + (e.ex || '') + ' ' + (e.an || '')).toLowerCase().indexOf(q) >= 0);
    });
    var trop = l.length > 120; l = l.slice(0, 120);
    $('choixListe').innerHTML = l.length ? l.map(function (e) {
      if (e.verrou) return e.horsMatiere
        ? '<button type="button" disabled aria-disabled="true" title="Hors des matières de votre formule"><b>' + esc(e.ti) + '</b><small>Hors de vos matières · ' + esc(TYPES[e.t] || e.t) + '</small></button>'
        : '<button type="button" disabled aria-disabled="true" title="Réservée aux formules Prof"><b>' + esc(e.ti) + '</b><small>Formule Prof · ' + esc(TYPES[e.t] || e.t) + '</small></button>';
      return '<button type="button" data-id="' + esc(e.id) + '" aria-pressed="' + (choix.indexOf(e.id) >= 0) + '"><b>' + esc(e.ti) + '</b><small>' + esc(TYPES[e.t] || e.t) + ' · ' + duree(e.min) + (e.nl ? ' · ' + e.nl + ' leçon' + (e.nl > 1 ? 's' : '') + ' évaluée' + (e.nl > 1 ? 's' : '') : '') + (e.pub ? ' · corrigé public' : '') + '</small></button>';
    }).join('') + (trop ? '<p class="ev-note">Affinez la recherche : seules les 120 premières épreuves sont affichées.</p>' : '') : '<p class="ev-note">Aucune épreuve pour ce choix.</p>';
    Array.prototype.forEach.call($('choixListe').querySelectorAll('button[data-id]'), function (b) {
      b.onclick = function () {
        var id = b.getAttribute('data-id'), i = choix.indexOf(id);
        if (i >= 0) choix.splice(i, 1); else if (choix.length < 3) choix.push(id); else return window.alert('Trois sujets au plus (A, B, C).');
        b.setAttribute('aria-pressed', String(choix.indexOf(id) >= 0));
        dessinerChoix();
      };
    });
  }
  function fiche(id) { for (var i = 0; i < CATALOGUE.length; i++) if (CATALOGUE[i].id === id) return CATALOGUE[i]; return null; }
  function dessinerChoix() {
    var f = $('choixFaits');
    if (!choix.length) { f.innerHTML = ''; $('reglages').innerHTML = ''; $('apercu').innerHTML = ''; return; }
    var annale = choix.some(function (id) { var e = fiche(id); return e && e.pub; });
    f.innerHTML = '<h3>Retenu' + (choix.length > 1 ? 's' : '') + '</h3><ol>' + choix.map(function (id, i) {
      var e = fiche(id); return '<li>' + (choix.length > 1 ? '<b>Sujet ' + 'ABC'[i] + '</b> · ' : '') + esc(e ? e.ti : id) + ' <button class="ev-btn ev-second ev-petit" data-ap="' + esc(id) + '">Aperçu et corrigé</button></li>';
    }).join('') + '</ol>'
      + (annale ? alerte('<b>Annale :</b> son corrigé est public sur VÉRITAS (et ailleurs). Un élève peut le retrouver pendant la composition : préférez une épreuve séquentielle ou un examen blanc pour une évaluation notée.', 'attention') : '');
    Array.prototype.forEach.call(f.querySelectorAll('[data-ap]'), function (b) { b.onclick = function () { apercu(b.getAttribute('data-ap')); }; });
    reglages();
  }
  var NOMS_MAT = { maths: 'mathématiques', pct: 'PCT', svt: 'SVT', francais: 'français', hgecm: 'histoire-géographie et ECM', philo: 'philosophie', info: 'informatique' };
  function nomMat(m) { return NOMS_MAT[m] || m; }
  function apercu(id, plus) {
    var a = $('apercu');
    a.innerHTML = '<div class="ev-carte"><p class="ev-chargement">Assemblage du sujet…</p></div>';
    var corps = { action: 'apercu', id: id };
    if (plus) { corps.retenir = true; corps.matiere = plus; }
    api(corps).then(function (r) {
      if (!r.ok && r.raison === 'matiere_a_retenir' && !plus) {
        /* Matière encore libre : l'aperçu (sujet + corrigé) la retient, après accord. */
        var opts = r.options && r.options.length ? r.options : [r.matiere];
        var m = opts[0];
        if (opts.length > 1) {
          var rep = window.prompt('Cette épreuve de Sciences s\'ouvre avec la PCT ou les SVT. Tapez la matière à retenir : ' + opts.map(nomMat).join(' ou '), nomMat(opts[0]));
          if (rep == null) { a.innerHTML = ''; return; }
          rep = rep.trim().toLowerCase();
          m = opts.filter(function (o) { return o === rep || nomMat(o).toLowerCase() === rep; })[0];
          if (!m) { a.innerHTML = alerte('Matière non reconnue : choisissez ' + esc(opts.map(nomMat).join(' ou ')) + '.'); return; }
        }
        var reste = (r.maxMatieres || 0) - (r.matieres || []).length;
        if (!window.confirm('Ouvrir cet aperçu retient « ' + nomMat(m) + ' » dans votre formule (' + reste + ' place' + (reste > 1 ? 's' : '') + ' libre' + (reste > 1 ? 's' : '') + ', libérable après 30 jours). Continuer ?')) { a.innerHTML = ''; return; }
        apercu(id, m); return;
      }
      if (!r.ok) { a.innerHTML = alerte(esc(msg(r))); return; }
      a.innerHTML = '<div class="ev-carte"><div class="ev-ligne"><h2>' + esc(r.fiche.ti) + '</h2><button class="ev-btn ev-second ev-petit" id="bFermeAp">Fermer l\'aperçu</button></div>'
        + '<p class="ev-note">Ce que verra l\'élève, découpé en ' + r.zones.length + ' partie' + (r.zones.length > 1 ? 's' : '') + ' de réponse. Barème détecté : ' + note(r.baremeDetecte) + ' pt' + (r.baremeDetecte > 1 ? 's' : '') + '.</p>'
        + '<div class="ax-sujet">' + r.intro + '</div>'
        + r.zones.map(function (z) { return '<section class="ev-zone"><p class="ev-note">' + esc(z.label) + pts(z) + '</p><div class="ax-sujet">' + z.html + '</div></section>'; }).join('')
        + '<details class="ev-carte"><summary><b>Corrigé</b> (jamais montré aux élèves avant l\'échéance)</summary><div class="ax-corrige">' + r.corrige + '</div></details></div>';
      $('bFermeAp').onclick = function () { a.innerHTML = ''; };
      a.scrollIntoView({ behavior: 'smooth' });
      var bar = $('rBa'); if (bar && !bar.dataset.touche && r.baremeDetecte > 0 && choix[0] === id) bar.value = r.baremeDetecte;
    });
  }
  function reglages() {
    var e0 = fiche(choix[0]) || {};
    if ($('rDu')) return;      // déjà affichés : on garde ce que l'enseignant a saisi
    var langues = /anglais|english|allemand|espagnol|italien|chinois|arabe/i.test(e0.m || '');
    var ouv = Date.now(), ech = ouv + 7 * 86400000;
    $('reglages').innerHTML = '<div class="ev-carte">' + tete('r-calendrier', 'Étape 2', 'Les réglages', ton(5))
      + '<div class="ev-grille">'
      + '<label>Titre vu par les élèves<input id="rTi" maxlength="150" value="' + esc(e0.ti || '') + '"></label>'
      + '<label>Durée de composition (minutes)<input id="rDu" type="number" min="5" max="480" value="' + (e0.min || 60) + '"></label>'
      + '<label>Ouverture<input id="rOu" type="datetime-local" value="' + versChamp(ouv) + '"></label>'
      + '<label>À rendre avant le<input id="rEc" type="datetime-local" value="' + versChamp(ech) + '"></label>'
      + '<label>Classe rattachée (forum)<select id="rCl"><option value="">Aucune : lien seul</option>' + (CLASSES || []).filter(function (c) { return !c.archivee; }).map(function (c) { return '<option value="' + esc(c.id) + '">' + esc(c.nom) + ' · ' + c.nbMembres + ' inscrit' + (c.nbMembres > 1 ? 's' : '') + '</option>'; }).join('') + '</select></label>'
      + '<label>Noté sur<input id="rBa" type="number" min="1" max="200" step="0.5" value="' + (langues ? 40 : 20) + '"></label>'
      + '<label>Groupes (facultatif, séparés par des virgules)<input id="rGr" placeholder="Groupe 1, Groupe 2"></label>'
      + '<label>Signature<input id="rSi" maxlength="80" value="' + esc(DROITS.nom || '') + '"></label>'
      + '</div>'
      + '<label style="flex-direction:row;align-items:center;gap:8px"><input type="checkbox" id="rMa" style="width:auto"> Exiger le matricule</label>'
      + '<label style="flex-direction:row;align-items:center;gap:8px;margin-top:6px"><input type="checkbox" id="rCo" style="width:auto"> Montrer le corrigé aux élèves après l\'échéance</label>'
      + '<label style="margin-top:10px">Consignes (facultatif)<textarea id="rCs" maxlength="1500" style="min-height:80px" placeholder="Calculatrice non programmable autorisée. Rédigez sur une feuille, puis photographiez-la."></textarea></label>'
      + alerte('Le lien reste ouvert aux élèves <b>sans compte</b> : leur nom, leur prénom (et le matricule si vous l\'exigez) suffisent. Une classe rattachée ajoute en plus la carte de l\'évaluation dans le forum de vos élèves inscrits.', 'info')
      + '<div id="rErr"></div><button class="ev-btn ev-principal" id="bPub">Publier et obtenir le lien</button></div>';
    $('rBa').oninput = function () { this.dataset.touche = '1'; };
    $('bPub').onclick = publier;
  }
  function publier() {
    var b = $('bPub'), ou = new Date($('rOu').value).getTime(), ec = new Date($('rEc').value).getTime();
    if (!choix.length) return;
    if (!(ec > ou)) { $('rErr').innerHTML = alerte("L'échéance doit suivre l'ouverture."); return; }
    var cl = $('rCl').value, nomCl = cl ? $('rCl').selectedOptions[0].textContent.split(' · ')[0] : '';
    b.disabled = true; b.textContent = 'Publication…';
    api({ action: 'creer', epreuves: choix, titre: $('rTi').value.trim(), duree: +$('rDu').value, ouverture: ou, echeance: ec,
      classeId: cl, classe: nomCl, bareme: +$('rBa').value, groupes: $('rGr').value, signature: $('rSi').value.trim(),
      matricule: $('rMa').checked, corrigePublic: $('rCo').checked, consignes: $('rCs').value.trim() }).then(function (r) {
      b.disabled = false; b.textContent = 'Publier et obtenir le lien';
      if (!r.ok) { $('rErr').innerHTML = alerte(esc(msg(r)) + (r.raison === 'quota' ? ' <a href="/app.html#tarifs">Changer de formule</a>' : '')); return; }
      aPartager = { e: Object.assign({ lien: r.lien }, r.evaluation), forum: r.forum };
      rafraichirDroits().then(function () { onglets('liste'); });
    }).catch(function () { b.disabled = false; b.textContent = 'Publier et obtenir le lien'; $('rErr').innerHTML = alerte('Réseau indisponible.'); });
  }

  /* ── Partage : WhatsApp, lien, QR code ──────────────────────────────── */
  function messageWhatsApp(e) {
    return 'Bonjour à tous. Évaluation de ' + e.matiere.toLowerCase() + ' (' + e.classe + ').\n'
      + 'Durée : ' + duree(e.duree) + ' dès que vous cliquez sur « Commencer ».\n'
      + (e.ouverture > Date.now() / 1000 + 60 ? 'Ouverture : ' + date(e.ouverture) + '.\n' : '')
      + 'À rendre avant le ' + date(e.echeance) + '.\n'
      + 'Pas besoin de compte : votre nom et votre prénom suffisent' + (e.matricule ? ', avec votre matricule' : '') + '.\n'
      + 'Notez bien le code de reprise affiché au début : il permet de continuer sur un autre téléphone.\n'
      + e.lien;
  }
  function partage(e, forum) {
    if (!e) return;
    var txt = messageWhatsApp(e);
    var fen = document.createElement('div');
    fen.className = 'ev-carte ev-entete';
    fen.innerHTML = '<div class="ev-ligne">' + tete('r-megaphone', 'Partager', 'Envoyer le lien aux élèves', ton(4)) + '<button class="ev-btn ev-second ev-petit" data-x>Fermer</button></div>'
      + (forum ? alerte('La carte de l\'évaluation est publiée dans le forum de la classe.', 'info') : '')
      + '<p><input readonly value="' + esc(e.lien) + '" onclick="this.select()"></p>'
      + '<div class="ev-actions"><a class="ev-btn ev-principal" style="width:auto" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(txt) + '">Envoyer par WhatsApp</a>'
      + '<button class="ev-btn ev-second" data-cl>Copier le lien</button><button class="ev-btn ev-second" data-cm>Copier le message</button></div>'
      + '<h3>Message prêt à coller</h3><pre class="ev-rep-bloc" style="font:inherit">' + esc(txt) + '</pre>'
      + '<h3>QR code (à projeter ou à imprimer)</h3><div class="ev-qr" data-qr><span class="ev-note">Préparation du QR code…</span></div>';
    $('vue').insertBefore(fen, $('vue').firstChild);
    window.scrollTo(0, 0);
    fen.querySelector('[data-x]').onclick = function () { fen.remove(); };
    fen.querySelector('[data-cl]').onclick = function () { copier(e.lien, this); };
    fen.querySelector('[data-cm]').onclick = function () { copier(txt, this); };
    dessinerQR(fen.querySelector('[data-qr]'), e.lien);
  }
  function dessinerQR(cible, texte) {
    var faire = function () {
      try { var q = window.qrcode(0, 'M'); q.addData(texte); q.make(); cible.innerHTML = q.createSvgTag({ cellSize: 6, margin: 4, scalable: true }); var s = cible.querySelector('svg'); if (s) { s.setAttribute('width', '220'); s.setAttribute('height', '220'); } }
      catch (x) { cible.innerHTML = '<span class="ev-note">QR code indisponible : partagez le lien.</span>'; }
    };
    if (window.qrcode) return faire();
    var s = document.createElement('script'); s.src = '/campus/qrcode.js'; s.onload = faire;
    s.onerror = function () { cible.innerHTML = '<span class="ev-note">QR code indisponible : partagez le lien.</span>'; };
    document.head.appendChild(s);
  }

  /* ── 3. Suivi en direct et correction ───────────────────────────────── */
  var ETATS = { en_cours: 'En cours', remise: 'Remise', temps_ecoule: 'Temps écoulé' };
  function suivi(j) {
    vueSuivi = j;
    zone('<p class="ev-chargement">Chargement des copies…</p>');
    var tirer = function () {
      if (vueSuivi !== j) return;
      api({ action: 'suivi', jeton: j }).then(function (r) { if (vueSuivi === j) dessinerSuivi(j, r); }).catch(function () { /* nouvel essai au prochain tour */ });
    };
    tirer();
    minuterie = setInterval(function () { if (!document.hidden) tirer(); }, 15000);
  }
  function chiffre(nom, n, libelle, i) { return '<div style="' + ton(i) + '">' + i3d(nom, 30) + '<b>' + n + '</b><span>' + libelle + '</span></div>'; }
  function dessinerSuivi(j, r) {
    if (!r.ok) return zone(alerte(esc(msg(r))));
    var e = r.evaluation, c = r.copies;
    var enCours = c.filter(function (x) { return x.etat === 'en_cours'; }).length, valides = c.filter(function (x) { return x.valide; });
    var notes = valides.map(function (x) { return x.note; }).filter(function (n) { return n != null; });
    var moy = notes.length ? notes.reduce(function (a, b) { return a + b; }, 0) / notes.length : null;
    var ouvert = document.activeElement && document.activeElement.id === 'errTx' ? $('errTx').value : null;
    zone('<div class="ev-carte ev-entete"><div class="ev-ligne"><div>' + tete(matiere(e.matiere)[1], '<span class="ev-badge ev-b-' + e.etat + '">' + ({ a_venir: 'À venir', ouverte: 'Ouverte', close: 'Close' })[e.etat] + '</span> ' + esc(e.matiere || ''), esc(e.titre), tonMat(e.matiere))
      + '<p class="ev-note" style="margin:0">' + esc(e.classe) + ' · ' + duree(e.duree) + ' · ouverte le ' + esc(date(e.ouverture)) + ' · jusqu\'au ' + esc(date(e.echeance)) + ' · noté sur ' + note(e.bareme) + ' (ramené sur 20)</p></div>'
      + '<div class="ev-actions"><button class="ev-btn ev-second ev-petit" id="bPart">Partager</button><button class="ev-btn ev-second ev-petit" id="bCsv">Exporter (Excel)</button></div></div>'
      + (e.annale ? alerte('Annale : le corrigé est public en ligne.', 'attention') : '') + '</div>'
      + '<div class="ev-chiffres">' + chiffre('r-copies', c.length, 'copies (max. ' + e.maxCopies + ')', 0) + chiffre('r-sablier', enCours, 'en cours', 5)
      + chiffre('r-coche', c.length - enCours, 'remises', 4) + chiffre('r-trophee', valides.length, 'corrigées', 2)
      + chiffre('r-progres', note(moy), 'moyenne /20', 1) + (r.absents.length ? chiffre('r-groupe', r.absents.length, 'absents de la liste', 3) : '') + '</div>'
      + (c.length ? '<div class="ev-table-wrap"><table class="ev-table"><thead><tr><th>Élève</th><th>État</th><th>Début</th><th>Remise</th><th>Réponses</th><th>Sorties</th><th>Note /20</th><th></th></tr></thead><tbody>'
        + c.map(function (x) {
          return '<tr><td><b>' + esc(x.nom) + '</b> ' + esc(x.pre) + (x.matricule ? '<br><small>' + esc(x.matricule) + '</small>' : '') + (x.groupe ? '<br><small>' + esc(x.groupe) + '</small>' : '') + (e.nbSujets > 1 ? '<br><small>Sujet ' + esc(x.sujet) + '</small>' : '') + '</td>'
            + '<td>' + ETATS[x.etat] + (x.mode === 'differee' ? '<br><small>envoi différé (réseau)</small>' : x.mode === 'auto' ? '<br><small>fin du temps</small>' : '') + '</td>'
            + '<td>' + heure(x.debut) + '</td><td>' + (x.remise ? heure(x.remise) : '—') + '</td>'
            + '<td>' + x.repondues + (x.photos ? ' · ' + x.photos + ' photo' + (x.photos > 1 ? 's' : '') : '') + '</td>'
            + '<td>' + (x.sorties ? '<span title="Nombre de fois où l\'élève a quitté la page">' + x.sorties + '</span>' : '0') + (x.appareils > 1 ? '<br><small>' + x.appareils + ' appareils</small>' : '') + (x.refus ? '<br><small title="Quelqu\'un a tenté d\'ouvrir une nouvelle copie à ce nom : l\'élève sur un autre appareil, ou un autre élève">' + x.refus + ' ouverture' + (x.refus > 1 ? 's' : '') + ' refusée' + (x.refus > 1 ? 's' : '') + ' à ce nom</small>' : '') + '</td>'
            + '<td>' + note(x.note) + (x.valide ? ' · validée' : '') + (x.ia && !x.valide ? '<br><small>Ambassa : ' + x.ia + '/' + x.nbZones + ' partie' + (x.nbZones > 1 ? 's' : '') + ' proposée' + (x.ia > 1 ? 's' : '') + '</small>' : '') + '</td><td><div class="ev-actions"><button class="ev-btn ev-second ev-petit" data-cid="' + esc(x.cid) + '">Corriger</button><button class="ev-btn ev-danger ev-petit" data-sup="' + esc(x.cid) + '" title="Copie ouverte au nom d\'un autre, ou copie de test">Retirer</button></div></td></tr>';
        }).join('') + '</tbody></table></div>' : '<div class="ev-carte"><p>Aucune copie pour l\'instant. La page se met à jour toute seule toutes les 15 secondes.</p></div>')
      + (aPreparer(c).length || (PREP && PREP.j === j) ? '<div class="ev-carte">' + tete('r-mascotte', 'Prof. Ambassa', 'Correction préparée par Ambassa', ton(2), 'h3')
        + '<p class="ev-note" style="margin-top:0">Ambassa lit chaque copie remise, texte et photos, la compare au corrigé VÉRITAS et propose une note par partie. Rien n\'est validé sans vous : vous reprenez ou modifiez chaque proposition dans la copie.'
        + (DROITS && DROITS.iaRestant >= 0 ? ' Il vous reste <b>' + DROITS.iaRestant + '</b> copie' + (DROITS.iaRestant > 1 ? 's' : '') + ' à préparer ce mois-ci.' : '') + '</p>'
        + '<div class="ev-actions">' + (PREP && PREP.j === j && PREP.actif ? '<button class="ev-btn ev-second ev-petit" id="bIaStop">Arrêter</button>'
          : aPreparer(c).length ? '<button class="ev-btn ev-second ev-petit" id="bIaLot">Préparer ' + aPreparer(c).length + ' copie' + (aPreparer(c).length > 1 ? 's' : '') + ' remise' + (aPreparer(c).length > 1 ? 's' : '') + '</button>' : '')
        + '<span class="ev-note" id="iaPrep" aria-live="polite">' + (PREP && PREP.j === j ? esc(PREP.texte) : '') + '</span></div></div>' : '')
      + (r.absents.length ? '<details class="ev-carte"><summary><b>' + r.absents.length + ' élève' + (r.absents.length > 1 ? 's' : '') + ' de la liste d\'appel sans copie</b></summary><ul>' + r.absents.map(function (a) { return '<li>' + esc(a.n) + (a.m ? ' · ' + esc(a.m) : '') + '</li>'; }).join('') + '</ul></details>' : '')
      + '<div class="ev-carte">' + tete('r-megaphone', 'Erratum, clôture, résultats', 'Pendant l\'épreuve', ton(5), 'h3') + '<label>Erratum (affiché aux élèves en train de composer' + (e.classeForum ? ' et dans le forum' : '') + ')<textarea id="errTx" maxlength="600" style="min-height:60px"></textarea></label>'
      + '<div class="ev-actions" style="margin-top:8px"><button class="ev-btn ev-second ev-petit" id="bErr">Publier l\'erratum</button>'
      + (e.etat === 'close' ? '<button class="ev-btn ev-second ev-petit" id="bRouv">Rouvrir 24 h</button>' : '<button class="ev-btn ev-second ev-petit" id="bClore">Clore maintenant</button>')
      + '<button class="ev-btn ev-second ev-petit" id="bRes"' + (valides.length ? '' : ' disabled') + '>Publier les résultats</button>'
      + '<button class="ev-btn ev-danger ev-petit" id="bSup">Supprimer</button></div>'
      + (e.erratums.length ? '<ul class="ev-note">' + e.erratums.map(function (x) { return '<li>' + heure(x.t) + ' · ' + esc(x.texte) + '</li>'; }).join('') + '</ul>' : '')
      + '<p class="ev-note">« Publier les résultats » écrit la moyenne de la classe' + (e.classeForum ? ' dans le forum' : '') + ' ; chaque élève retrouve sa note et ses leçons à revoir avec le même lien et son code de reprise.</p></div>');
    if (ouvert !== null) { $('errTx').value = ouvert; $('errTx').focus(); }
    $('bPart').onclick = function () { partage(e); };
    $('bCsv').onclick = function () { api({ action: 'exporter', jeton: j }).then(function (x) { if (x.ok) telecharger(x.fichier, x.csv, 'text/csv;charset=utf-8'); else window.alert(msg(x)); }); };
    $('bErr').onclick = function () { var t = $('errTx').value.trim(); if (!t) return; api({ action: 'erratum', jeton: j, texte: t }).then(function (x) { if (!x.ok) return window.alert(msg(x)); $('errTx').value = ''; suiviRafraichir(j); }); };
    if ($('bClore')) $('bClore').onclick = function () { if (window.confirm('Clore maintenant ? Les élèves en train de composer ne pourront plus envoyer de réponses.')) api({ action: 'clore', jeton: j }).then(function () { suiviRafraichir(j); }); };
    if ($('bRouv')) $('bRouv').onclick = function () { api({ action: 'rouvrir', jeton: j, heures: 24 }).then(function () { suiviRafraichir(j); }); };
    $('bRes').onclick = function () { api({ action: 'publier_resultats', jeton: j }).then(function (x) { window.alert(x.ok ? 'Moyenne publiée : ' + note(x.moyenne) + '/20 sur ' + x.notees + ' copie(s).' : msg(x)); }); };
    $('bSup').onclick = function () { if (window.confirm('Supprimer cette évaluation ? Le lien ne fonctionnera plus.')) api({ action: 'supprimer', jeton: j }).then(function () { onglets('liste'); }); };
    if ($('bIaLot')) $('bIaLot').onclick = function () { preparerLot(j, aPreparer(c)); };
    if ($('bIaStop')) $('bIaStop').onclick = function () { if (PREP) { PREP.arret = true; this.disabled = true; this.textContent = 'Arrêt après la partie en cours…'; } };
    var cids = c.map(function (x) { return x.cid; });
    Array.prototype.forEach.call($('vue').querySelectorAll('[data-cid]'), function (b) { b.onclick = function () { corriger(j, b.getAttribute('data-cid'), cids); }; });
    Array.prototype.forEach.call($('vue').querySelectorAll('[data-sup]'), function (b) {
      b.onclick = function () { if (window.confirm('Retirer cette copie ? Ses réponses et ses photos sont effacées ; l\'élève pourra recommencer sous son nom.')) api({ action: 'copie_supprimer', jeton: j, cid: b.getAttribute('data-sup') }).then(function (x) { if (!x.ok) window.alert(msg(x)); suiviRafraichir(j); }); };
    });
  }
  function suiviRafraichir(j) { api({ action: 'suivi', jeton: j }).then(function (r) { if (vueSuivi === j) dessinerSuivi(j, r); }); }

  /* ── Lot 2 : correction préparée par Ambassa ────────────────────────────
     Une partie par appel (texte et photos lus par le serveur). La proposition
     n'est jamais la note : l'enseignant la reprend, la modifie, puis valide. */
  function aPreparer(c) { return c.filter(function (x) { return x.etat !== 'en_cours' && !x.valide && x.ia < x.nbZones; }); }
  function attendre(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }
  /** Prépare les parties ks d'une copie, l'une après l'autre. Résout {ok} ou le refus qui arrête. */
  function iaParties(j, cid, ks, chaque, arreter) {
    var i = 0, essais = 0;
    function suivante() {
      if (i >= ks.length) return Promise.resolve({ ok: true });
      if (arreter && arreter()) return Promise.resolve({ ok: false, arret: true });
      var k = ks[i];
      return api({ action: 'corriger_ia', jeton: j, cid: cid, k: k }).then(function (x) {
        if (typeof x.iaRestant === 'number' && DROITS) DROITS.iaRestant = x.iaRestant;
        if (!x.ok && (x.raison === 'debit' || x.raison === 'occupe') && essais < 4) { essais++; return attendre(x.raison === 'occupe' ? 6000 : 20000).then(suivante); }
        essais = 0; i++;
        if (!x.ok && (x.raison === 'bareme_zone' || x.raison === 'photos_absentes' || x.raison === 'quota_copie')) return suivante();   // cette partie reste à l'enseignant
        if (!x.ok) return x;
        if (chaque) chaque(k, x.proposition, i, ks.length);
        return suivante();
      });
    }
    return suivante();
  }
  function preparerLot(j, liste) {
    if (PREP && PREP.actif) return;
    PREP = { j: j, fait: 0, total: liste.length, texte: '', actif: true, arret: false };
    var p = PREP, i = 0;
    var maj = function (t) { p.texte = t; var s = $('iaPrep'); if (s && vueSuivi === j) s.textContent = t; };
    var fin = function (t) { p.actif = false; maj(t); if (vueSuivi === j) suiviRafraichir(j); };
    var bilan = function () { return p.fait + ' copie' + (p.fait > 1 ? 's' : '') + ' préparée' + (p.fait > 1 ? 's' : ''); };
    function suivante() {
      if (p.arret) return fin('Arrêté : ' + bilan() + '.');
      if (i >= liste.length) return fin(bilan() + '. Ouvrez chaque copie pour reprendre les propositions et valider.');
      var x = liste[i++];
      maj('Copie ' + i + ' sur ' + liste.length + ' : ' + x.nom + ' ' + x.pre + '…');
      return api({ action: 'copie', jeton: j, cid: x.cid }).then(function (r) {
        if (!r.ok) return suivante();
        var ia = r.copie.ia || {};
        var ks = r.zones.map(function (z) { return z.k; }).filter(function (k) { return !ia[k]; });
        return iaParties(j, x.cid, ks, function (k, pr, n, tot) { maj('Copie ' + i + ' sur ' + liste.length + ' : ' + x.nom + ' ' + x.pre + ', partie ' + n + ' sur ' + tot + '…'); },
          function () { return p.arret; }).then(function (res) {
          if (res.ok) { p.fait++; return suivante(); }
          if (res.arret) return suivante();
          if (['quota_ia', 'ia_indisponible', 'formule', 'connexion', 'debit'].indexOf(res.raison) >= 0) return fin(msg(res) + ' (' + bilan() + '.)');
          return suivante();   // copie à part (en cours, introuvable) : on passe à la suivante
        });
      });
    }
    maj('Préparation…');
    suivante().catch(function () { fin('Réseau indisponible : ' + bilan() + '.'); });
  }
  function blocIA(p) {
    if (!p) return '';
    return '<div class="ev-ligne" style="align-items:center"><p style="margin:0"><b>Proposition d\'Ambassa : ' + note(p.points) + ' / ' + note(p.max) + (p.cible === '_total' ? ' (note globale)' : '') + '</b> <span class="ev-note">· '
      + (p.vide ? 'aucune réponse' : esc(CONFIANCE[p.confiance] || '') + (p.photos ? ' · ' + p.photos + ' photo' + (p.photos > 1 ? 's' : '') + ' lue' + (p.photos > 1 ? 's' : '') : '')) + '</span></p>'
      + '<button type="button" class="ev-btn ev-second ev-petit" data-reprendre>Reprendre</button></div>'
      + (p.illisible ? '<p class="ev-note" style="margin:6px 0 0">Copie difficile à lire : vérifiez la photo avant de reprendre.</p>' : '')
      + (p.photosEcartees ? '<p class="ev-note" style="margin:6px 0 0">' + p.photosEcartees + ' page' + (p.photosEcartees > 1 ? 's' : '') + ' trop lourde' + (p.photosEcartees > 1 ? 's' : '') + ' pour être lue' + (p.photosEcartees > 1 ? 's' : '') + ' : regardez-la' + (p.photosEcartees > 1 ? 's' : '') + ' vous-même.</p>' : '')
      + (p.commentaire ? '<p style="margin:6px 0 0">' + esc(p.commentaire) + '</p>' : '')
      + (p.detail && p.detail.length ? '<ul class="ev-note" style="margin:6px 0 0">' + p.detail.map(function (d) { return '<li>' + esc(d.critere) + (d.points != null ? ' : ' + note(d.points) : '') + '</li>'; }).join('') + '</ul>' : '')
      + (p.lu ? '<details style="margin-top:6px"><summary class="ev-note">Ce qu\'Ambassa a lu</summary><div class="ev-rep-bloc">' + esc(p.lu) + '</div></details>' : '');
  }

  function corriger(j, cid, cids) {
    arreterSuivi();
    zone('<p class="ev-chargement">Chargement de la copie…</p>');
    api({ action: 'copie', jeton: j, cid: cid }).then(function (r) {
      if (!r.ok) return zone(alerte(esc(msg(r))));
      var c = r.copie, acquis = c.points || {}, com = c.commentaires || {}, i = cids.indexOf(cid), ia = c.ia || {};
      var toutesIA = function () { return r.zones.every(function (z) { return ia[z.k]; }); };
      var totalZones = r.zones.reduce(function (a, z) { return a + (z.pts || 0); }, 0);
      zone('<div class="ev-carte ev-entete"><div class="ev-ligne"><div>' + tete('r-profil', 'Copie', esc(c.nom) + ' ' + esc(c.pre), ton(0)) + '<p class="ev-note" style="margin:0">'
        + (c.matricule ? esc(c.matricule) + ' · ' : '') + (c.groupe ? esc(c.groupe) + ' · ' : '') + (c.sujetLettre ? 'Sujet ' + esc(c.sujetLettre) + ' · ' : '') + ETATS[r.etat] + ' · ' + (c.sorties || 0) + ' sortie(s) de page</p></div>'
        + '<div class="ev-actions"><button class="ev-btn ev-second ev-petit" id="bRet">← Toutes les copies</button>'
        + (i > 0 ? '<button class="ev-btn ev-second ev-petit" id="bPrec">Précédente</button>' : '') + (i >= 0 && i < cids.length - 1 ? '<button class="ev-btn ev-second ev-petit" id="bSuiv">Suivante</button>' : '') + '</div></div></div>'
        + '<div class="ev-carte ev-ambassa"><div class="ev-actions" style="align-items:center">' + i3d('r-mascotte', 40)
        + '<button class="ev-btn ev-second ev-petit" id="cIa"' + (r.etat === 'en_cours' ? ' disabled title="L\'élève compose encore"' : '') + '>' + (toutesIA() ? 'Demander un second avis à Ambassa' : 'Préparer la correction avec Ambassa') + '</button>'
        + '<button class="ev-btn ev-second ev-petit" id="cIaTout"' + (Object.keys(ia).length ? '' : ' hidden') + '>Reprendre toutes les propositions</button>'
        + '<span class="ev-note" id="cIaEtat" aria-live="polite"></span></div>'
        + '<p class="ev-note" style="margin:8px 0 0">Ambassa lit le texte et les photos de la copie, sans le nom de l\'élève, et propose une note par partie d\'après le corrigé VÉRITAS. La note ne change que si vous reprenez la proposition.</p></div>'
        + (r.intro ? '<details class="ev-carte"><summary>Texte et documents du sujet</summary><div class="ax-sujet">' + r.intro + '</div></details>' : '')
        + r.zones.map(function (z) {
          var ph = (c.photos && c.photos[z.k]) || [], corr = r.corrigeZones[z.k] || '';
          return '<section class="ev-zone"><h3 style="margin-top:0">' + esc(z.label) + pts(z) + '</h3>'
            + '<details><summary class="ev-note">Énoncé</summary><div class="ax-sujet">' + z.html + '</div></details>'
            + '<div class="ev-correction" style="margin-top:8px"><div><p class="ev-note" style="margin:0 0 4px">Réponse de l\'élève</p><div class="ev-rep-bloc">' + (esc((c.reponses || {})[z.k] || '') || '<i class="ev-note">Pas de texte.</i>') + '</div>'
            + (ph.length ? '<div class="ev-photos-ens" data-ph="' + esc(z.k) + '">' + ph.map(function (f) { return '<p class="ev-note" data-f="' + esc(f) + '">Photo en chargement…</p>'; }).join('') + '</div>' : '') + '</div>'
            + '<div><p class="ev-note" style="margin:0 0 4px">Corrigé</p><div class="ev-corr-bloc ax-corrige">' + (corr || '<i class="ev-note">Voir le corrigé complet en bas de page.</i>') + '</div></div></div>'
            + '<div class="ev-ia" data-ia="' + esc(z.k) + '">' + blocIA(ia[z.k]) + '</div>'
            + '<div class="ev-pts" style="margin-top:8px"><label style="flex-direction:row;align-items:center;gap:6px">Points<input type="number" min="0" step="0.25" data-p="' + esc(z.k) + '" value="' + (acquis[z.k] != null ? acquis[z.k] : '') + '"' + (z.pts ? ' max="' + z.pts + '"' : '') + '></label>' + (z.pts ? '<span class="ev-note">/ ' + note(z.pts) + '</span>' : '') + '</div>'
            + '<label style="margin-top:6px">Commentaire<textarea data-c="' + esc(z.k) + '" maxlength="1500" style="min-height:50px">' + esc(com[z.k] || '') + '</textarea></label></section>';
        }).join('')
        + '<details class="ev-carte"><summary><b>Corrigé complet</b></summary><div class="ax-corrige">' + r.corrige + '</div></details>'
        + '<div class="ev-carte ev-barre-bas"><div class="ev-grille">'
        + '<label>Note globale (facultatif : remplace la somme des parties)<input id="cTot" type="number" min="0" step="0.25" value="' + (acquis._total != null ? acquis._total : '') + '" placeholder="sur ' + note(r.bareme) + '"></label>'
        + '<label>Appréciation générale<input id="cGen" maxlength="1500" value="' + esc(com._general || '') + '"></label></div>'
        + '<p style="margin:0 0 8px">Note : <b id="cNote">' + note(r.note) + '</b>/20 <span class="ev-note">(somme des parties ' + note(totalZones) + ' pts détectés, ramenée du barème ' + note(r.bareme) + ')</span></p>'
        + '<div class="ev-actions">' + (r.etat === 'en_cours' ? '<button class="ev-btn ev-second" id="cRem">Ramasser la copie</button>' : '')
        + '<button class="ev-btn ev-second" id="cEnr">Enregistrer</button><button class="ev-btn ev-principal" style="width:auto" id="cVal">' + (c.valide ? 'Validée — enregistrer' : 'Valider la correction') + '</button></div></div>');
      $('bRet').onclick = function () { onglets('suivi', j); };
      if ($('bPrec')) $('bPrec').onclick = function () { enregistrer(false).then(function () { corriger(j, cids[i - 1], cids); }); };
      if ($('bSuiv')) $('bSuiv').onclick = function () { enregistrer(false).then(function () { corriger(j, cids[i + 1], cids); }); };
      Array.prototype.forEach.call($('vue').querySelectorAll('[data-ph]'), function (bloc) {
        Array.prototype.forEach.call(bloc.querySelectorAll('[data-f]'), function (p) {
          apiBlob({ action: 'photo_voir', jeton: j, cid: cid, f: p.getAttribute('data-f') }).then(function (b) {
            var u = URL.createObjectURL(b), img = document.createElement('img');
            img.src = u; img.alt = 'Photo de la copie'; img.onclick = function () { window.open(u, '_blank'); };
            p.replaceWith(img);
          }).catch(function () { p.textContent = 'Photo illisible.'; });
        });
      });
      function enregistrer(valider, remettre) {
        var p = {}, cm = {};
        Array.prototype.forEach.call($('vue').querySelectorAll('[data-p]'), function (x) { p[x.getAttribute('data-p')] = x.value; });
        Array.prototype.forEach.call($('vue').querySelectorAll('[data-c]'), function (x) { cm[x.getAttribute('data-c')] = x.value; });
        p._total = $('cTot').value; cm._general = $('cGen').value;
        var corps = { action: 'noter', jeton: j, cid: cid, points: p, commentaires: cm };
        if (valider !== null) corps.valider = valider || !!c.valide;
        if (remettre) corps.remettre = true;
        return api(corps).then(function (x) { if (!x.ok) { window.alert(msg(x)); throw x; } $('cNote').textContent = note(x.note); c.valide = x.valide; return x; });
      }
      /* Reprendre une proposition = la recopier dans les champs ; rien n'est
         enregistré avant « Enregistrer » ou « Valider ». */
      function reprendre(k) {
        var p = ia[k]; if (!p) return;
        if (p.cible === '_total') $('cTot').value = p.points;
        else { var ch = $('vue').querySelector('[data-p="' + k + '"]'); if (ch) ch.value = p.points; }
        var tc = $('vue').querySelector('[data-c="' + k + '"]');
        if (tc && !tc.value.trim() && p.commentaire && !p.vide) tc.value = p.commentaire;
      }
      function dessinerIA(k) {
        var bloc = $('vue').querySelector('[data-ia="' + k + '"]'); if (!bloc) return;
        bloc.innerHTML = blocIA(ia[k]);
        var b = bloc.querySelector('[data-reprendre]');
        if (b) b.onclick = function () { reprendre(k); b.textContent = 'Reprise'; setTimeout(function () { b.textContent = 'Reprendre'; }, 1500); };
      }
      r.zones.forEach(function (z) { dessinerIA(z.k); });
      $('cIaTout').onclick = function () { Object.keys(ia).forEach(reprendre); this.textContent = 'Propositions reprises : vérifiez, puis validez'; };
      $('cIa').onclick = function () {
        var b = this, second = toutesIA();
        var ks = r.zones.map(function (z) { return z.k; }).filter(function (k) { return second || !ia[k]; });
        b.disabled = true; $('cIaEtat').textContent = 'Ambassa lit la copie…';
        iaParties(j, cid, ks, function (k, p, n, tot) {
          ia[k] = p; dessinerIA(k); $('cIaTout').hidden = false;
          $('cIaEtat').textContent = n < tot ? 'Partie ' + n + ' sur ' + tot + ' lue…' : '';
        }).then(function (res) {
          b.disabled = false; b.textContent = toutesIA() ? 'Demander un second avis à Ambassa' : 'Préparer la correction avec Ambassa';
          $('cIaEtat').textContent = res.ok ? 'Propositions prêtes' + (DROITS && DROITS.iaRestant >= 0 ? ' · ' + DROITS.iaRestant + ' copie(s) restante(s) ce mois-ci' : '') + '.' : msg(res);
        }).catch(function () { b.disabled = false; $('cIaEtat').textContent = 'Réseau indisponible.'; });
      };
      $('cEnr').onclick = function () { var b = this; enregistrer(null).then(function () { b.textContent = 'Enregistré'; setTimeout(function () { b.textContent = 'Enregistrer'; }, 1500); }); };
      $('cVal').onclick = function () { enregistrer(true).then(function () { if (i >= 0 && i < cids.length - 1) corriger(j, cids[i + 1], cids); else onglets('suivi', j); }); };
      if ($('cRem')) $('cRem').onclick = function () { if (window.confirm('Ramasser la copie ? L\'élève ne pourra plus la modifier.')) enregistrer(null, true).then(function () { corriger(j, cid, cids); }); };
    }).catch(function () { zone(alerte('Réseau indisponible.')); });
  }

  /* ── 4. Mes classes (forum privé, liste d'appel) ────────────────────── */
  function classes() {
    zone('<p class="ev-chargement">Chargement des classes…</p>');
    chargerClasses().then(function (l) {
      zone('<div class="ev-carte">' + tete('r-groupe', 'Mes classes', 'Créer une classe', ton(2)) + '<p class="ev-sous">Vos élèves la rejoignent avec un code : ils y trouvent vos évaluations, vos annonces et le forum de la classe. Les élèves sans compte composent quand même par le lien.</p>'
        + '<div class="ev-grille"><label>Nom<input id="nNom" maxlength="80" placeholder="3e B — Lycée de Deïdo"></label><label>Établissement (facultatif)<input id="nEt" maxlength="80"></label></div>'
        + '<button class="ev-btn ev-principal" id="bCree" style="width:auto">Créer la classe</button></div>'
        + (l.filter(function (c) { return !c.archivee; }).map(function (c) {
          var lien = location.origin + '/e/?c=' + c.code;
          return '<article class="ev-carte"><div class="ev-ligne"><div><h2 style="margin:0">' + esc(c.nom) + '</h2><p class="ev-note" style="margin:0">' + esc(c.etab || '') + '</p></div>'
            + '<div class="ev-code" style="border-radius:10px;padding:6px 14px"><span>Code de la classe</span><b>' + esc(c.code) + '</b></div></div>'
            + '<div class="ev-actions" style="margin:10px 0"><a class="ev-btn ev-wa ev-petit" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent('Rejoignez la classe « ' + c.nom + ' » sur VÉRITAS (évaluations, annonces, forum) : ' + lien + '\nCode : ' + c.code) + '">Inviter par WhatsApp</a>'
            + '<button class="ev-btn ev-second ev-petit" data-copie="' + esc(lien) + '">Copier le lien d\'invitation</button><button class="ev-btn ev-second ev-petit" data-code="' + esc(c.id) + '">Nouveau code</button></div>'
            + ((c.demandesNoms || []).length ? '<div class="ev-alerte ev-attention"><b>' + c.demandesNoms.length + ' demande' + (c.demandesNoms.length > 1 ? 's' : '') + ' d\'entrée</b> — venue' + (c.demandesNoms.length > 1 ? 's' : '') + ' d\'un lien d\'évaluation, hors de votre liste d\'appel.<ul>' + c.demandesNoms.map(function (m) { return '<li>' + esc(m.nom) + ' <button class="ev-btn ev-second ev-petit" data-acc="' + esc(c.id) + '" data-m="' + esc(m.id) + '">Accepter</button> <button class="ev-btn ev-danger ev-petit" data-ref="' + esc(c.id) + '" data-m="' + esc(m.id) + '">Refuser</button></li>'; }).join('') + '</ul></div>' : '')
            + '<details><summary>' + c.nbMembres + ' élève' + (c.nbMembres > 1 ? 's' : '') + ' inscrit' + (c.nbMembres > 1 ? 's' : '') + ' dans le forum</summary><ul>' + c.membresNoms.map(function (m) { return '<li>' + esc(m.nom) + ' <button class="ev-btn ev-danger ev-petit" data-ret="' + esc(c.id) + '" data-m="' + esc(m.id) + '">Retirer</button></li>'; }).join('') + '</ul></details>'
            + '<details><summary>Liste d\'appel (' + (c.liste || []).length + ') — pour repérer les absents</summary><p class="ev-note">Une ligne par élève : « NOM Prénom ; matricule ». Collez-la depuis Excel ou WhatsApp. Avec le matricule, l\'élève inscrit qui compose par le lien entre seul dans la classe ; sans matricule, il fait une demande que vous acceptez.</p>'
            + '<textarea data-liste="' + esc(c.id) + '">' + esc((c.liste || []).map(function (e) { return e.n + (e.m ? ' ; ' + e.m : ''); }).join('\n')) + '</textarea>'
            + '<button class="ev-btn ev-second ev-petit" data-enr="' + esc(c.id) + '">Enregistrer la liste</button></details>'
            + '<p style="margin:8px 0 0"><button class="ev-btn ev-danger ev-petit" data-arch="' + esc(c.id) + '">Archiver la classe</button></p></article>';
        }).join('')));
      $('bCree').onclick = function () {
        var n = $('nNom').value.trim(); if (!n) return window.alert(RAISONS.nom);
        api({ action: 'classe_creer', nom: n, etab: $('nEt').value.trim() }).then(function (x) { if (!x.ok) return window.alert(msg(x)); classes(); });
      };
      var modifier = function (corps) { corps.action = 'classe_modifier'; return api(corps).then(function (x) { if (!x.ok) window.alert(msg(x)); return x; }); };
      Array.prototype.forEach.call($('vue').querySelectorAll('[data-copie]'), function (b) { b.onclick = function () { copier(b.getAttribute('data-copie'), b); }; });
      Array.prototype.forEach.call($('vue').querySelectorAll('[data-code]'), function (b) { b.onclick = function () { if (window.confirm('Remplacer le code ? L\'ancien ne marchera plus (les élèves déjà inscrits restent).')) modifier({ id: b.getAttribute('data-code'), nouveauCode: true }).then(classes); }; });
      Array.prototype.forEach.call($('vue').querySelectorAll('[data-ret]'), function (b) { b.onclick = function () { modifier({ id: b.getAttribute('data-ret'), retirer: b.getAttribute('data-m') }).then(classes); }; });
      Array.prototype.forEach.call($('vue').querySelectorAll('[data-acc]'), function (b) { b.onclick = function () { modifier({ id: b.getAttribute('data-acc'), accepter: b.getAttribute('data-m') }).then(classes); }; });
      Array.prototype.forEach.call($('vue').querySelectorAll('[data-ref]'), function (b) { b.onclick = function () { modifier({ id: b.getAttribute('data-ref'), refuser: b.getAttribute('data-m') }).then(classes); }; });
      Array.prototype.forEach.call($('vue').querySelectorAll('[data-enr]'), function (b) {
        b.onclick = function () { var id = b.getAttribute('data-enr'); modifier({ id: id, liste: $('vue').querySelector('[data-liste="' + id + '"]').value }).then(function (x) { if (x.ok) { b.textContent = 'Enregistrée (' + x.classe.liste.length + ')'; } }); };
      });
      Array.prototype.forEach.call($('vue').querySelectorAll('[data-arch]'), function (b) { b.onclick = function () { if (window.confirm('Archiver cette classe ? Son forum disparaît pour les élèves.')) modifier({ id: b.getAttribute('data-arch'), archiver: true }).then(classes); }; });
    });
  }

  demarrer();
})();
