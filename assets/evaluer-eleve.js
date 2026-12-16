/* VÉRITAS — Évaluation par lien : la page de l'élève (03/12/2026).
 * © 2024-2026 Jacques Miterand TAKOU (Mythe Errant). Tous droits réservés.
 *
 * L'élève compose SANS COMPTE (nom, prénom, matricule) — ou connecté, s'il en a
 * un. Le serveur tient le chronomètre ; ce script garde TOUT dans le téléphone
 * (localStorage) et l'envoie dès que le réseau le permet : une coupure ne fait
 * rien perdre. Le code de reprise permet de continuer sur un autre appareil.
 */
(function () {
  'use strict';
  var C = window.VRT_EVAL || {};
  var API = C.api || '/api/evaluer.php';
  var racine = document.getElementById('ev');
  var cleLocale = 'vrt_ev_' + C.jeton;
  var S = null;            // état de la composition en cours
  var EV = null;           // fiche publique de l'évaluation
  var decalage = 0;        // horloge serveur − horloge du téléphone (secondes)
  var minuterie = null, sauveur = null, pouls = null, sale = false, envoiEnCours = false;
  var iq = 0;              // interro express : question affichée

  /* ── Outils ─────────────────────────────────────────────────────────── */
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
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(id) { return document.getElementById(id); }
  /* Pictogrammes au trait (charte VÉRITAS : aucun émoji). */
  var ICO = { photo: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', go: '<path d="M8 5l11 7-11 7z"/>' };
  function ico(n) { return '<svg class="ev-ico" viewBox="0 0 24 24" aria-hidden="true">' + ICO[n] + '</svg>'; }
  function maintenant() { return Math.floor(Date.now() / 1000) + decalage; }
  function lireLocal() { try { return JSON.parse(localStorage.getItem(cleLocale) || 'null'); } catch (e) { return null; } }
  function ecrireLocal() { try { localStorage.setItem(cleLocale, JSON.stringify(S)); } catch (e) { /* stockage plein : le serveur a la dernière sauvegarde */ } }
  /* « Composer sans compte » ne DÉCONNECTE pas : le jeton sert aussi à l'espace
     enseignant et à Apprendre, sur le même navigateur. On l'ignore, c'est tout. */
  var sansCompte = false;
  function jetonCompte() { if (sansCompte) return ''; try { return localStorage.getItem('vrt_app_jeton') || ''; } catch (e) { return ''; } }
  function api(corps) {
    return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps), credentials: 'same-origin' })
      .then(function (r) { return r.json(); });
  }
  function duree(min) { return min >= 60 ? Math.floor(min / 60) + ' h' + (min % 60 ? ' ' + String(min % 60).padStart(2, '0') : '') : min + ' min'; }
  function dateLongue(t) {
    return new Date(t * 1000).toLocaleString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  }
  function hms(s) {
    s = Math.max(0, Math.floor(s));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return (h ? h + ' h ' : '') + String(m).padStart(2, '0') + ' min ' + String(x).padStart(2, '0');
  }
  var RAISONS = {
    lien_invalide: "Ce lien d'évaluation n'existe pas ou n'est plus disponible. Vérifie le lien envoyé par ton enseignant.",
    pas_ouverte: "L'évaluation n'est pas encore ouverte.", close: "L'évaluation est close : il n'est plus possible de composer.",
    identite: 'Écris ton nom et ton prénom.', matricule: 'Ton enseignant demande ton matricule.', groupe: 'Choisis ton groupe.',
    deja_commence: "Tu as déjà commencé cette évaluation. Reprends-la avec ton code de reprise (lien juste en dessous).",
    complet: "Le nombre maximal de copies est atteint pour cette évaluation. Préviens ton enseignant.",
    copie_inconnue: 'Copie introuvable : vérifie ton nom, ton prénom, ton matricule et ton code.', code_faux: 'Ce code de reprise ne correspond pas.',
    temps_ecoule: 'Le temps de composition est écoulé.', deja_remise: 'Ta copie est déjà remise.', debit: 'Trop de demandes en même temps : réessaie dans quelques secondes.',
    identifiants: 'Identifiant ou mot de passe incorrect.', indisponible: 'Le serveur est momentanément indisponible. Réessaie.',
    photo_taille: 'Photo trop lourde ou illisible.', photo_format: 'Seules les photos JPEG et PNG sont acceptées.', photo_nombre: 'Nombre maximal de photos atteint.', photo_volume: 'Ta copie a atteint la limite de photos (12 Mo) : écris la suite au clavier.', photo_stockage: 'Les photos de cette évaluation ont atteint leur limite : écris ta réponse au clavier, ou préviens ton enseignant.',
    en_pause: 'Ton enseignant a mis la classe en pause : réessaie dès la reprise.', temps_ajoute: 'Ton enseignant t\'a donné du temps en plus : continue.',
    code_inconnu: 'Ce code de classe est inconnu.', connexion: 'Connecte-toi d\'abord à ton compte VÉRITAS.'
  };
  function msgRaison(r) { return RAISONS[r && r.raison] || (r && r.error) || 'Une erreur est survenue.'; }
  function afficher(html) { racine.innerHTML = html; window.scrollTo(0, 0); }
  function interro() { return !!EV && EV.type === 'interro'; }
  function pl(n, mot) { return n + ' ' + mot + (n > 1 ? 's' : ''); }

  /* ── 1. La fiche « Avant de commencer » ──────────────────────────────── */
  function ouvrir() {
    if (!C.jeton) { if (C.classe) return rejoindre(); return afficher('<div class="ev-carte"><h1>Lien invalide</h1><p>' + RAISONS.lien_invalide + '</p></div>'); }
    api({ action: 'ouvrir', jeton: C.jeton }).then(function (r) {
      if (!r.ok) return afficher('<div class="ev-carte"><h1>Lien invalide</h1><p>' + esc(msgRaison(r)) + '</p></div>');
      EV = r.evaluation; decalage = (EV.maintenant || 0) - Math.floor(Date.now() / 1000);
      $('evBarreTitre').textContent = EV.matiere + ' · ' + EV.classe;
      var loc = lireLocal();
      if (loc && loc.cid && loc.code) {
        if (loc.remise) return accuse(loc);
        return reprendreLocal(loc);
      }
      fiche();
    }).catch(function () {
      var loc = lireLocal();
      if (loc && loc.cid && loc.zones) { S = loc; EV = loc.evaluation || EV; composer(true); return; }
      afficher('<div class="ev-carte"><h1>Pas de réseau</h1><p>Impossible de joindre VÉRITAS. Vérifie ta connexion puis recharge la page.</p><button class="ev-btn" onclick="location.reload()">Réessayer</button></div>');
    });
  }

  function fiche(message) {
    var e = EV, tok = jetonCompte();
    var etat = e.etat === 'a_venir' ? '<p class="ev-alerte ev-info">Ouverture le <b>' + esc(dateLongue(e.ouverture)) + '</b>. <span id="evAttente"></span></p>'
      : e.etat === 'close' ? '<p class="ev-alerte ev-erreur">Évaluation close.</p>' : '';
    var groupes = e.groupes && e.groupes.length ? '<label>Groupe *<select id="evGroupe"><option value="">Choisir</option>' + e.groupes.map(function (g) { return '<option>' + esc(g) + '</option>'; }).join('') + '</select></label>' : '';
    afficher(
      '<div class="ev-carte ev-entete">' + tete(matiere(e.matiere)[1], esc(e.matiere) + ' · ' + esc(e.classe), esc(e.titre), tonMat(e.matiere), 'h1') + '<p class="ev-sous">' + esc(e.enseignant) + '</p>'
      + '<p class="ev-pastille">' + (interro() ? pl(e.nbQuestions, 'question') + ' · ' : '') + duree(e.duree) + ' par élève, à partir de ton clic sur « Commencer »</p></div>'
      + etat + (message ? '<p class="ev-alerte ev-erreur">' + esc(message) + '</p>' : '')
      + '<div class="ev-carte">' + tete('r-presse-papier', 'Consignes', 'Avant de commencer', ton(5)) + '<dl class="ev-dl">'
      + '<dt>Matière</dt><dd>' + esc(e.matiere) + '</dd><dt>Classe</dt><dd>' + esc(e.classe) + '</dd>'
      + '<dt>Durée</dt><dd>' + duree(e.duree) + '</dd><dt>À rendre avant</dt><dd>' + esc(dateLongue(e.echeance)) + '</dd></dl>'
      + (e.consignes ? '<p class="ev-consignes"><b>Consignes :</b> ' + esc(e.consignes) + '</p>' : '')
      + (e.nbSujets > 1 ? '<p class="ev-note">Il y a plusieurs sujets : tu recevras l\'un d\'eux au hasard.</p>' : '')
      + (interro() ? '<p class="ev-alerte ev-attention">Ton temps démarre dès que tu cliques sur « Commencer » et continue même si tu quittes la page. Tu reçois ta note tout de suite après l\'envoi.</p></div>'
        : '<p class="ev-alerte ev-attention"><b>Attention :</b> dès que tu cliques sur « Commencer », ton temps démarre. Il continue même si tu quittes la page ou si ton téléphone s\'éteint. Prépare ta copie, ton stylo et ton matricule.</p></div>')
      + '<div class="ev-carte">' + tete('r-profil', 'Ta copie', 'Qui es-tu ?', ton(0))
      + (tok ? '<p class="ev-note">Tu es connecté à ton compte VÉRITAS : ta copie y sera rattachée. <a href="#" id="evDeco">Composer sans compte</a></p>'
             : '<p class="ev-note">Pas besoin de compte : ton nom suffit. <a href="#" id="evCx">J\'ai un compte VÉRITAS</a> (facultatif)</p>')
      + '<div class="ev-grille"><label>Nom *<input id="evNom" autocomplete="family-name" maxlength="60"></label><label>Prénom *<input id="evPre" autocomplete="given-name" maxlength="60"></label>'
      + groupes + '<label>Matricule' + (e.matricule ? ' *' : ' (facultatif)') + '<input id="evMat" maxlength="30" autocapitalize="characters"></label></div>'
      + '<button class="ev-btn ev-principal" id="evGo"' + (e.etat !== 'ouverte' ? ' disabled' : '') + '>' + ico('go') + (interro() ? 'Commencer l\'interro' : 'Commencer l\'évaluation') + '</button>'
      + '<p class="ev-lien-bas"><a href="#" id="evReprise">J\'ai déjà commencé (sur ce téléphone ou un autre) : reprendre avec mon code</a></p></div>'
      + erratumsHtml(e.erratums)
    );
    if (e.etat === 'a_venir') attendreOuverture();
    var go = $('evGo'); if (go) go.onclick = commencer;
    $('evReprise').onclick = function (ev) { ev.preventDefault(); formReprise(); };
    var cx = $('evCx'); if (cx) cx.onclick = function (ev) { ev.preventDefault(); formConnexion(fiche); };
    var dc = $('evDeco'); if (dc) dc.onclick = function (ev) { ev.preventDefault(); sansCompte = true; fiche(); };
  }
  function attendreOuverture() {
    var f = function () {
      var el = $('evAttente'); if (!el) return;
      var reste = EV.ouverture - maintenant();
      if (reste <= 0) { EV.etat = 'ouverte'; return fiche(); }
      el.textContent = 'Encore ' + hms(reste) + '.';
      setTimeout(f, 1000);
    };
    f();
  }
  function erratumsHtml(l) {
    if (!l || !l.length) return '';
    return '<div class="ev-alerte ev-attention" id="evErratums"><b>Message de ton enseignant :</b><ul>' + l.map(function (x) { return '<li>' + esc(x.texte) + '</li>'; }).join('') + '</ul></div>';
  }

  function formConnexion(retour) {
    afficher('<div class="ev-carte">' + tete('r-cadenas', 'Facultatif', 'Connexion à ton compte VÉRITAS', ton(2)) + '<p class="ev-note">Facultatif : sans compte, tu peux composer avec ton nom.</p>'
      + '<label>Identifiant<input id="evLogin" autocomplete="username"></label><label>Mot de passe<input id="evPass" type="password" autocomplete="current-password"></label>'
      + '<p id="evCxMsg" class="ev-alerte ev-erreur" hidden></p><button class="ev-btn ev-principal" id="evCxGo">Me connecter</button>'
      + '<p class="ev-lien-bas"><a href="#" id="evCxRetour">← Retour</a> · <a href="/app.html#inscription" target="_blank" rel="noopener">Créer un compte gratuit</a></p></div>');
    $('evCxRetour').onclick = function (e) { e.preventDefault(); retour(); };
    $('evCxGo').onclick = function () {
      api({ action: 'connexion', login: $('evLogin').value, password: $('evPass').value }).then(function (r) {
        if (!r.ok) { var m = $('evCxMsg'); m.hidden = false; m.textContent = msgRaison(r); return; }
        try { localStorage.setItem('vrt_app_jeton', r.token); } catch (x) {}
        retour();
      }).catch(function () { var m = $('evCxMsg'); m.hidden = false; m.textContent = 'Pas de réseau.'; });
    };
  }

  /* ── 2. Commencer / reprendre ────────────────────────────────────────── */
  function identite() {
    return { nom: ($('evNom') || {}).value || '', pre: ($('evPre') || {}).value || '', matricule: ($('evMat') || {}).value || '', groupe: ($('evGroupe') || {}).value || '' };
  }
  function commencer() {
    var id = identite();
    if (!jetonCompte() && (!id.nom.trim() || !id.pre.trim())) return fiche(RAISONS.identite);
    if (!interro() && !confirm('Ton temps de ' + duree(EV.duree) + ' démarre maintenant. Commencer ?')) return;
    var b = $('evGo'); b.disabled = true; b.textContent = 'Ouverture du sujet…';
    api({ action: 'commencer', jeton: C.jeton, nom: id.nom, pre: id.pre, matricule: id.matricule, groupe: id.groupe, token: jetonCompte() }).then(function (r) {
      if (!r.ok) {
        if (r.raison === 'deja_commence') return formReprise(RAISONS.deja_commence, id);
        return fiche(msgRaison(r));
      }
      demarrer(r, id, r.code, true);
    }).catch(function () { fiche('Pas de réseau : le sujet n\'a pas pu être ouvert. Ton temps n\'a PAS démarré. Réessaie.'); });
  }
  function demarrer(r, id, code, nouveau) {
    decalage = r.maintenant - Math.floor(Date.now() / 1000);
    var loc = lireLocal() || {};
    S = { cid: r.cid, code: code, fin: r.fin, ident: id, zones: r.zones, intro: r.intro, evaluation: r.evaluation || EV,
          reponses: Object.assign({}, r.reponses || {}, loc.cid === r.cid ? (loc.reponses || {}) : {}),
          photos: r.photos || {}, sorties: loc.cid === r.cid ? (loc.sorties || 0) : 0, sujetLettre: r.sujetLettre, remise: r.remise || 0,
          pause: !!r.pause, reste: r.fin - r.maintenant };
    EV = S.evaluation;
    ecrireLocal();
    if (S.remise) return accuse(S);
    composer(false, nouveau);
  }
  function reprendreLocal(loc) {
    api({ action: 'reprendre', jeton: C.jeton, nom: loc.ident.nom, pre: loc.ident.pre, matricule: loc.ident.matricule, code: loc.code, token: jetonCompte() }).then(function (r) {
      if (!r.ok) { try { localStorage.removeItem(cleLocale); } catch (x) {} return fiche(msgRaison(r)); }
      demarrer(r, loc.ident, loc.code, false);
    }).catch(function () { S = loc; composer(true); });
  }
  function formReprise(message, id) {
    id = id || {};
    afficher('<div class="ev-carte">' + tete('r-horloge', 'Code de reprise', 'Reprendre ma composition', ton(1)) + '<p class="ev-note">Écris la même identité qu\'au démarrage et le code de reprise affiché pendant ta composition. Le temps n\'a pas été arrêté.</p>'
      + (message ? '<p class="ev-alerte ev-attention">' + esc(message) + '</p>' : '')
      + '<div class="ev-grille"><label>Nom<input id="evNom" value="' + esc(id.nom || '') + '"></label><label>Prénom<input id="evPre" value="' + esc(id.pre || '') + '"></label>'
      + '<label>Matricule<input id="evMat" value="' + esc(id.matricule || '') + '"></label><label>Code de reprise<input id="evCode" maxlength="8" autocapitalize="characters" placeholder="ex. K7P2QX"></label></div>'
      + '<p id="evRpMsg" class="ev-alerte ev-erreur" hidden></p><button class="ev-btn ev-principal" id="evRpGo">Reprendre</button>'
      + '<p class="ev-lien-bas"><a href="#" id="evRpRetour">← Retour</a></p></div>');
    $('evRpRetour').onclick = function (e) { e.preventDefault(); fiche(); };
    $('evRpGo').onclick = function () {
      var i = identite(), code = $('evCode').value;
      api({ action: 'reprendre', jeton: C.jeton, nom: i.nom, pre: i.pre, matricule: i.matricule, code: code, token: jetonCompte() }).then(function (r) {
        if (!r.ok) { var m = $('evRpMsg'); m.hidden = false; m.textContent = msgRaison(r); return; }
        demarrer(r, i, code.toUpperCase().replace(/[^A-Z0-9]/g, ''), false);
      }).catch(function () { var m = $('evRpMsg'); m.hidden = false; m.textContent = 'Pas de réseau.'; });
    };
  }

  /* ── 3. Composer ─────────────────────────────────────────────────────── */
  function composer(horsLigne, nouveau) {
    if (interro()) return composerInterro(horsLigne);
    var z = S.zones || [];
    var html = '<div class="ev-carte ev-code"><span>Ton code de reprise</span><b>' + esc(S.code) + '</b><small>Note-le sur ta copie : il te sert à reprendre sur un autre téléphone et à voir ta note.</small></div>'
      + '<div id="evErrZone">' + erratumsHtml(EV && EV.erratums) + '</div>'
      + (S.sujetLettre ? '<p class="ev-pastille">Sujet ' + esc(S.sujetLettre) + '</p>' : '')
      + (String(S.intro || '').replace(/<[^>]*>/g, '').trim() || /<(svg|img)/.test(S.intro || '') ? '<article class="ev-carte ev-sujet"><div class="ax-sujet">' + S.intro + '</div></article>' : '');
    z.forEach(function (x) {
      var ph = (S.photos[x.k] || []);
      html += '<section class="ev-zone" data-k="' + x.k + '"><div class="ev-zone-sujet card mx"><div class="ax-sujet">' + x.html + '</div></div>'
        + '<div class="ev-reponse"><label for="evR_' + x.k + '">Ta réponse — ' + esc(x.label) + (x.pts && !/point|pts?|marks?/i.test(x.label) ? ' <small>(' + String(x.pts).replace('.', ',') + ' pt)</small>' : '') + '</label>'
        + '<textarea id="evR_' + x.k + '" data-k="' + x.k + '" rows="6" placeholder="Écris ta réponse ici, ou photographie ta copie ci-dessous.">' + esc(S.reponses[x.k] || '') + '</textarea>'
        + '<div class="ev-photos" id="evP_' + x.k + '">' + ph.map(function (f, i) { return '<span class="ev-photo-ok">Photo ' + (i + 1) + ' envoyée</span>'; }).join('') + '</div>'
        + '<label class="ev-btn ev-second ev-photo-btn">' + ico('photo') + 'Photographier ma copie<input type="file" accept="image/*" capture="environment" data-k="' + x.k + '" hidden></label></div></section>';
    });
    html += '<div class="ev-carte ev-fin"><p class="ev-note">Relis-toi. Quand tu remets ta copie, tu ne peux plus la modifier.</p><button class="ev-btn ev-principal" id="evRemettre">' + ico('ok') + 'Remettre ma copie</button><p class="ev-etat" id="evEtat"></p></div>';
    afficher(html);
    $('evChrono').hidden = false;
    racine.addEventListener('input', function (e) {
      var k = e.target.getAttribute && e.target.getAttribute('data-k');
      if (k && e.target.tagName === 'TEXTAREA') { S.reponses[k] = e.target.value; sale = true; ecrireLocal(); etat('Modifications à enregistrer…'); }
    });
    racine.addEventListener('change', function (e) {
      if (e.target.type === 'file' && e.target.files && e.target.files[0]) { envoyerPhoto(e.target.getAttribute('data-k'), e.target.files[0]); e.target.value = ''; }
    });
    $('evRemettre').onclick = function () { if (confirm('Remettre ta copie maintenant ? Tu ne pourras plus la modifier.')) remettre(false); };
    if (nouveau) alert('Ton code de reprise : ' + S.code + '\n\nNote-le sur ta copie. Il te sert à reprendre sur un autre téléphone et à voir ta note.');
    etat(horsLigne ? 'Hors ligne : tes réponses sont gardées sur ce téléphone.' : 'Prêt. Tes réponses s\'enregistrent toutes seules.');
    horloges();
  }
  /* Chronomètre, sauvegarde, et « pouls » : une lecture légère qui apporte les
     pauses, les minutes ajoutées et les messages de l'enseignant. */
  function horloges() {
    clearInterval(minuterie); minuterie = setInterval(tic, 1000); tic();
    clearInterval(sauveur); sauveur = setInterval(function () { if (sale) sauver(); }, 20000);
    clearInterval(pouls); pouls = setInterval(battre, (interro() ? 14000 : 30000) + Math.floor(Math.random() * 2000));
    voilePause();
  }
  function arreterHorloges() { clearInterval(minuterie); clearInterval(sauveur); clearInterval(pouls); voilePause(true); }
  function battre() {
    if (!S || S.remise || document.hidden) return;
    api({ action: 'pouls', jeton: C.jeton, cid: S.cid, code: S.code }).then(function (r) {
      if (!r.ok || !S || S.remise) return;
      if (r.remise) { S.remise = r.remise; ecrireLocal(); arreterHorloges(); return accuse(S); }
      majTemps(r);
    }).catch(function () { /* hors ligne : le chronomètre local continue */ });
  }
  function majTemps(r) {
    decalage = r.maintenant - Math.floor(Date.now() / 1000);
    var avant = S.fin, etaitEnPause = S.pause;
    S.fin = r.fin; S.pause = !!r.pause; S.reste = r.fin - r.maintenant;
    if (!S.pause && !etaitEnPause && r.fin - avant >= 50) avis('Ton enseignant t\'a donné ' + pl(Math.round((r.fin - avant) / 60), 'minute') + ' de plus.');
    if (r.erratums && r.erratums.length && (!EV.erratums || r.erratums.length > EV.erratums.length)) {
      EV.erratums = r.erratums; var z = $('evErrZone'); if (z) z.innerHTML = erratumsHtml(r.erratums);
      alert('Message de ton enseignant : ' + r.erratums[r.erratums.length - 1].texte);
    }
    ecrireLocal(); voilePause(); tic();
  }
  function avis(t) {
    var a = document.createElement('p'); a.className = 'ev-avis'; a.setAttribute('role', 'status'); a.textContent = t;
    document.body.appendChild(a); setTimeout(function () { a.remove(); }, 6000);
  }
  /* En pause : le temps s'arrête et le sujet est masqué. */
  function voilePause(fin) {
    var v = $('evPause'), actif = !fin && S && S.pause && !S.remise;
    racine.style.display = actif ? 'none' : '';
    if (!actif) { if (v) v.remove(); return; }
    if (v) return;
    v = document.createElement('div'); v.id = 'evPause'; v.className = 'ev-page';
    v.innerHTML = '<div class="ev-carte ev-recue" role="status">' + i3d('r-sablier', 72) + '<h1>Pause</h1><p>Ton enseignant a arrêté le temps. Tes réponses sont gardées. La page reprend toute seule.</p></div>';
    racine.parentNode.insertBefore(v, racine);
  }

  /* ── Interro express : une question à la fois, puis la vérification ───── */
  function composerInterro(horsLigne) {
    iq = 0;
    for (var i = 0; i < S.zones.length; i++) if (!repondu(S.zones[i].k)) { iq = i; break; }
    $('evChrono').hidden = false;
    question();
    if (horsLigne) etat('Hors ligne : tes réponses sont gardées sur ce téléphone.');
    horloges();
  }
  function repondu(k) { return S.reponses[k] != null && S.reponses[k] !== ''; }
  function question() {
    var n = S.zones.length, z = S.zones[iq], faits = S.zones.filter(function (x) { return repondu(x.k); }).length;
    racine.innerHTML = '<div id="evErrZone">' + erratumsHtml(EV && EV.erratums) + '</div>'
      + '<div class="ev-iq-tete"><b>Question ' + (iq + 1) + ' sur ' + n + '</b><span>' + pl(faits, 'réponse') + '</span></div>'
      + '<div class="ev-iq-barre" role="progressbar" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + faits + '" aria-label="Questions répondues"><i style="width:' + Math.round(100 * faits / n) + '%"></i></div>'
      + '<section class="ev-carte ev-iq" style="' + tonMat(EV.matiere) + '"><h1 id="evQ" tabindex="-1">' + z.html + '</h1><div role="radiogroup" aria-labelledby="evQ">'
      + z.choix.map(function (c, j) { var o = S.reponses[z.k] === String(j); return '<button type="button" role="radio" class="ev-iq-c" aria-checked="' + o + '" tabindex="' + (o || (!repondu(z.k) && j === 0) ? 0 : -1) + '" data-j="' + j + '"><i aria-hidden="true">' + 'ABCDEFGH'.charAt(j) + '</i><span>' + c + '</span></button>'; }).join('') + '</div></section>'
      + '<div class="ev-iq-nav">' + (iq ? '<button type="button" class="ev-btn ev-second" id="iqP">Précédente</button>' : '') + '<button type="button" class="ev-btn ev-principal" id="iqS">' + (iq < n - 1 ? (repondu(z.k) ? 'Suivante' : 'Passer') : 'Vérifier mes réponses') + '</button></div>'
      + '<p class="ev-etat" id="evEtat"></p><p class="ev-lien-bas">Ton code de reprise : <b>' + esc(S.code) + '</b></p>';
    var bs = racine.querySelectorAll('.ev-iq-c');
    Array.prototype.forEach.call(bs, function (b) {
      b.onclick = function () { choisir(z, b.getAttribute('data-j')); };
      b.onkeydown = function (e) {
        var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return;
        e.preventDefault(); choisir(z, String((+b.getAttribute('data-j') + d + bs.length) % bs.length));
      };
    });
    if ($('iqP')) $('iqP').onclick = function () { iq--; question(); viser(); };
    $('iqS').onclick = function () { if (iq < n - 1) { iq++; question(); viser(); } else verifier(); };
  }
  function viser() { window.scrollTo(0, 0); var t = $('evQ'); if (t) t.focus({ preventScroll: true }); }
  function choisir(z, j) {
    S.reponses[z.k] = j; sale = true; ecrireLocal(); question();
    var b = racine.querySelector('.ev-iq-c[aria-checked="true"]'); if (b) b.focus({ preventScroll: true });
  }
  function verifier() {
    var vides = S.zones.filter(function (x) { return !repondu(x.k); }).length;
    afficher('<div id="evErrZone">' + erratumsHtml(EV && EV.erratums) + '</div><div class="ev-carte">' + tete('r-coche', 'Avant d\'envoyer', vides ? 'Il reste ' + pl(vides, 'question') + ' sans réponse' : 'Tu as répondu à tout', vides ? ton(5) : ton(4), 'h1')
      + '<p class="ev-note">Touche une question pour la revoir. Après l\'envoi, tu ne peux plus rien changer.</p><div class="ev-iq-recap">'
      + S.zones.map(function (z, i) { var o = repondu(z.k); return '<button type="button" data-i="' + i + '" class="' + (o ? 'fait' : '') + '" aria-label="Question ' + (i + 1) + (o ? ', répondue' : ', sans réponse') + '">' + (i + 1) + '</button>'; }).join('') + '</div>'
      + '<button class="ev-btn ev-principal" id="evRemettre">Envoyer mes réponses</button><p class="ev-etat" id="evEtat" role="status"></p></div>');
    Array.prototype.forEach.call(racine.querySelectorAll('[data-i]'), function (b) { b.onclick = function () { iq = +b.getAttribute('data-i'); question(); viser(); }; });
    $('evRemettre').onclick = function () { remettre(false); };
  }
  function etat(t) { var e = $('evEtat'); if (e) e.textContent = t; var c = $('evChrono'); if (c) c.title = t; }
  function tic() {
    var reste = S.pause ? S.reste : S.fin - maintenant();
    var c = $('evChrono');
    if (c) { c.textContent = S.pause ? 'En pause' : hms(reste); c.className = 'ev-chrono' + (!S.pause && reste < (interro() ? 60 : 300) ? ' ev-urgent' : ''); }
    if (S.pause) return;
    if (reste <= 0 && !S.remise && !S.remiseEnAttente) { clearInterval(minuterie); remettre(true); }
  }
  /* Les sorties de l'onglet sont COMPTÉES et montrées à l'enseignant, jamais bloquées. */
  document.addEventListener('visibilitychange', function () {
    if (!S || S.remise || !S.zones) return;
    if (document.hidden) { S.sorties = (S.sorties || 0) + 1; ecrireLocal(); sale = true; sauver(); }
  });
  window.addEventListener('online', function () { if (S && S.remiseEnAttente) remettre(S.remiseEnAttente === 'auto'); else if (S && sale) sauver(); });

  function sauver() {
    if (!S || envoiEnCours || S.remise) return Promise.resolve();
    envoiEnCours = true; sale = false;
    return api({ action: 'sauver', jeton: C.jeton, cid: S.cid, code: S.code, reponses: S.reponses, sorties: S.sorties || 0 }).then(function (r) {
      envoiEnCours = false;
      if (!r.ok) { if (r.raison === 'temps_ecoule') return remettre(true); etat(msgRaison(r)); sale = true; return; }
      majTemps(r);
      etat('Enregistré à ' + new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }));
    }).catch(function () { envoiEnCours = false; sale = true; etat('Hors ligne : tes réponses sont gardées sur ce téléphone et partiront au retour du réseau.'); });
  }
  function remettre(auto) {
    if (!S || S.remise) return;
    var b = $('evRemettre'), lib = interro() ? 'Envoyer mes réponses' : 'Remettre ma copie';
    if (b) { b.disabled = true; b.textContent = interro() ? 'Envoi…' : 'Envoi de ta copie…'; }
    if (!S.remiseLocale) S.remiseLocale = Math.floor(Date.now() / 1000);
    api({ action: 'remettre', jeton: C.jeton, cid: S.cid, code: S.code, reponses: S.reponses, sorties: S.sorties || 0, auto: !!auto, remiseLocale: S.remiseLocale }).then(function (r) {
      if (!r.ok && r.raison !== 'deja_remise') { if (b) { b.disabled = false; b.textContent = lib; }
        /* Temps fini ICI, mais arrêté ou prolongé par l'enseignant : on continue. */
        if (r.raison === 'temps_ajoute') { S.remiseLocale = 0; S.remiseEnAttente = null; majTemps(r); if (!S.remise) horloges(); return; }
        etat(msgRaison(r)); return; }
      arreterHorloges();
      S.remise = r.remise || maintenant(); S.numero = r.numero || S.numero; S.remiseEnAttente = null; ecrireLocal();
      accuse(S, auto);
    }).catch(function () {
      S.remiseEnAttente = auto ? 'auto' : 'eleve'; ecrireLocal();
      if (b) { b.disabled = false; b.textContent = lib; }
      etat('Pas de réseau : ta copie est gardée sur ce téléphone et sera remise automatiquement dès le retour du réseau (heure de remise notée : ' + new Date(S.remiseLocale * 1000).toLocaleTimeString('fr-FR') + '). Ne ferme pas cette page.');
    });
  }

  /* Photo de la copie : réduite DANS le téléphone (≈ 1 600 px, ≈ 250 Ko) avant l'envoi. */
  function envoyerPhoto(k, fichier) {
    var zone = $('evP_' + k);
    var tag = document.createElement('span'); tag.className = 'ev-photo-encours'; tag.textContent = 'Envoi…'; zone.appendChild(tag);
    var img = new Image(), url = URL.createObjectURL(fichier);
    img.onload = function () {
      var max = 1600, w = img.naturalWidth, h = img.naturalHeight, f = Math.min(1, max / Math.max(w, h));
      var cv = document.createElement('canvas'); cv.width = Math.round(w * f); cv.height = Math.round(h * f);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url);
      var q = 0.72, data = cv.toDataURL('image/jpeg', q);
      while (data.length > 700000 && q > 0.35) { q -= 0.1; data = cv.toDataURL('image/jpeg', q); }
      var essai = function (n) {
        api({ action: 'photo', jeton: C.jeton, cid: S.cid, code: S.code, k: k, data: data }).then(function (r) {
          if (!r.ok) { tag.className = 'ev-photo-ko'; tag.textContent = '' + msgRaison(r); return; }
          S.photos = r.photos; ecrireLocal();
          tag.className = 'ev-photo-ok'; tag.textContent = 'Photo ' + (S.photos[k] || []).length + ' envoyée';
        }).catch(function () {
          if (n < 5) { tag.textContent = 'Réseau faible, nouvel essai…'; setTimeout(function () { essai(n + 1); }, 4000 * (n + 1)); }
          else { tag.className = 'ev-photo-ko'; tag.textContent = 'Échec de l\'envoi : réessaie quand le réseau revient.'; }
        });
      };
      essai(0);
    };
    img.onerror = function () { tag.className = 'ev-photo-ko'; tag.textContent = 'Image illisible'; };
    img.src = url;
  }

  /* ── 4. Accusé de réception et bilan ─────────────────────────────────── */
  function accuse(s, auto) {
    S = S || s;   // lien rouvert après l'envoi : la copie vient du téléphone
    $('evChrono').hidden = true;
    if (interro()) { afficher((auto ? '<p class="ev-alerte ev-info">Le temps est écoulé : tes réponses sont parties toutes seules.</p>' : '') + '<div id="evBilanZone"><p class="ev-chargement">Correction…</p></div>'); return bilanInterro(); }
    afficher('<div class="ev-carte ev-recue">' + i3d('r-coche', 72) + '<h1>Copie reçue</h1><p>' + (auto ? 'Le temps est écoulé : ta copie a été remise automatiquement.' : 'Ta copie est bien arrivée chez ton enseignant.') + '</p>'
      + (s.numero ? '<p class="ev-pastille">Copie n° ' + s.numero + ' · ' + new Date((s.remise || 0) * 1000).toLocaleString('fr-FR') + '</p>' : '')
      + '<div class="ev-code"><span>Ton code pour voir ta note</span><b>' + esc(s.code) + '</b><small>Reviens sur ce même lien : ta note et tes leçons à revoir s\'afficheront après la correction.</small></div>'
      + '<button class="ev-btn ev-second" id="evBilan">Voir mon bilan</button></div><div id="evBilanZone"></div>');
    $('evBilan').onclick = bilan;
    bilan();
  }
  var APPRENDRE = { mathematiques: 'maths', geographie: 'geo', informatique: 'info', philosophie: 'philo', langue: 'francais', litterature: 'francais',
    etudetexte: 'francais', expression: 'francais', orthographe: 'francais', 'langue-francaise': 'francais', 'correction-orthographique': 'francais',
    'etude-de-texte': 'francais', 'expression-ecrite': 'francais' };
  function bilan() {
    var zone = $('evBilanZone'); if (!zone || !S) return;
    api({ action: 'bilan', jeton: C.jeton, cid: S.cid, code: S.code }).then(function (r) {
      if (!r.ok) { zone.innerHTML = '<p class="ev-alerte ev-erreur">' + esc(msgRaison(r)) + '</p>'; return; }
      var h = '';
      if (r.note == null) h += '<div class="ev-carte">' + tete('r-sablier', 'Résultat', 'Ta note', ton(5)) + '<p class="ev-note">Ta copie n\'est pas encore corrigée. Reviens plus tard sur ce lien.</p></div>';
      else {
        h += '<div class="ev-carte">' + tete('r-trophee', 'Résultat', 'Ta note : <span class="ev-note20">' + String(r.note).replace('.', ',') + '/20</span>', ton(4));
        if (r.commentaires && r.commentaires._general) h += '<p class="ev-consignes">' + esc(r.commentaires._general) + '</p>';
        h += '<ul class="ev-detail">' + (r.zones || []).map(function (z) {
          var p = r.points && r.points[z.k]; var com = r.commentaires && r.commentaires[z.k];
          return '<li><b>' + esc(z.label) + '</b>' + (p != null ? ' : ' + String(p).replace('.', ',') + (z.pts ? '/' + String(z.pts).replace('.', ',') : '') : '') + (com ? '<br><small>' + esc(com) + '</small>' : '') + '</li>';
        }).join('') + '</ul>';
        if (r.lecons && r.lecons.length) {
          var m = APPRENDRE[r.matiere] || r.matiere;
          h += '<h3>Les leçons de cette épreuve</h3><p class="ev-note">Revois en priorité celles des exercices où tu as perdu des points.</p><ul class="ev-lecons">'
            + r.lecons.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ul>'
            + '<a class="ev-btn ev-principal" href="/apprendre/matiere.html?c=' + encodeURIComponent(r.classeCat || '') + '&m=' + encodeURIComponent(m) + '">Réviser ces leçons dans Apprendre</a>';
        }
        h += '</div>';
      }
      if (r.corrige) h += '<details class="ev-carte"><summary><b>Le corrigé</b></summary><div class="card mx"><div class="ax-sujet">' + r.corrige + '</div></div></details>';
      zone.innerHTML = h;
    }).catch(function () { zone.innerHTML = '<p class="ev-alerte ev-erreur">Pas de réseau.</p>'; });
  }

  /* Bilan CIBLÉ : la note, la leçon à reprendre (celle-là, pas la matière), et le
     pack de SA séquence — au moment où l'élève sait ce qui lui manque. */
  function bilanInterro() {
    var zone = $('evBilanZone'); if (!zone || !S) return;
    api({ action: 'bilan', jeton: C.jeton, cid: S.cid, code: S.code }).then(function (r) {
      if (!r.ok) { zone.innerHTML = '<p class="ev-alerte ev-erreur">' + esc(msgRaison(r)) + '</p>'; return; }
      if (r.note == null) { zone.innerHTML = '<div class="ev-carte"><p>Tes réponses ne sont pas encore corrigées. Recharge cette page dans un instant.</p></div>'; return; }
      var revoir = (r.leconsInterro || []).filter(function (l) { return l.ok < l.tot; }), faible = revoir[0];
      var lien = function (l) { return '/apprendre/lecon.html?id=' + encodeURIComponent(l.id); };
      var pack = revoir.filter(function (l) { return !l.offerte && l.seq > 0; })[0] || revoir.filter(function (l) { return l.seq > 0; })[0];
      var h = '<div class="ev-carte ev-recue">' + i3d(faible ? 'r-progres' : 'r-trophee', 72) + '<p class="ev-sur">' + esc(EV.titre) + '</p><h1 class="ev-iq-note">' + String(r.note).replace('.', ',') + '<small>/20</small></h1>'
        + '<p>' + pl(r.justes, 'bonne') + ' réponse' + (r.justes > 1 ? 's' : '') + ' sur ' + r.total + '.' + (faible ? '' : ' Sans faute : cette leçon est acquise.') + '</p></div>';
      if (faible) {
        h += '<div class="ev-carte">' + tete('r-cible', 'À revoir', revoir.length > 1 ? 'Les leçons à reprendre' : 'La leçon à reprendre', tonMat(EV.matiere))
          + '<ul class="ev-iq-revoir">' + revoir.map(function (l, i) {
            return '<li><div><b>' + esc(l.t) + '</b><small>' + l.ok + ' sur ' + l.tot + '</small></div><a class="ev-btn ' + (i ? 'ev-second' : 'ev-principal') + '" data-clic="lecon" href="' + lien(l) + '">Revoir la leçon</a></li>';
          }).join('') + '</ul></div>';
        if (pack) h += '<div class="ev-carte" id="evPack">' + tete('r-livres', 'Séquence ' + pack.seq, 'Toutes les leçons de ta séquence', ton(2))
          + '<p>' + (pack.offerte ? 'Cette leçon est gratuite. Le pack Séquence ' + pack.seq + ' ouvre aussi toutes les autres leçons de la séquence dans ta classe : cours' : 'Le pack Séquence ' + pack.seq + ' ouvre en entier cette leçon et toutes celles de la séquence dans ta classe : cours') + ', exercices, fiches de révision et quiz. Valable jusqu\'au 31 juillet.</p>'
          + '<a class="ev-btn ev-second" data-clic="pack" href="/app.html#abonnement?plan=pack_seq' + pack.seq + '">Prendre le pack à <span id="evPrix">1 500</span> F</a></div>';
      }
      h += '<details class="ev-carte"' + (r.reponsesVisibles ? ' open' : '') + '><summary><b>Tes réponses</b></summary>'
        + (r.reponsesVisibles ? '' : '<p class="ev-note">' + (EV.corrigePublic ? 'Les bonnes réponses s\'affichent ici quand l\'interro est close, le ' + esc(dateLongue(r.evaluation.echeance)) + ' au plus tard.' : 'Ton enseignant donnera les bonnes réponses en classe.') + '</p>')
        + '<ol class="ev-iq-rep">' + r.questions.map(function (q) {
          return '<li><p>' + q.html + '</p><p class="' + (q.juste ? 'ok' : 'ko') + '"><b>' + (q.juste ? 'Juste' : q.vide ? 'Sans réponse' : 'Faux') + '</b>' + (q.choisi == null ? '' : ' · ' + q.choisi) + '</p>'
            + (q.bonne != null && !q.juste ? '<p><b>Réponse :</b> ' + q.bonne + '</p>' : '') + (q.expl ? '<p class="ev-note">' + q.expl + '</p>' : '') + '</li>';
        }).join('') + '</ol></details>'
        + '<p class="ev-lien-bas">Pour revoir ce bilan : ce même lien, avec ton code <b>' + esc(S.code) + '</b></p>'
        + (r.evaluation.etat === 'ouverte' ? '<p class="ev-lien-bas"><button type="button" class="ev-btn ev-second ev-petit" id="evAutre">Un autre élève répond sur ce téléphone</button></p>' : '');
      zone.innerHTML = h;
      if ($('evAutre')) $('evAutre').onclick = function () {
        if (!confirm('As-tu noté ton code ' + S.code + ' ? Il te servira à revoir ton bilan.')) return;
        try { localStorage.removeItem(cleLocale); } catch (x) { /* navigation privée */ }
        S = null; fiche();
      };
      if (pack) ajusterPack(pack.seq);
      Array.prototype.forEach.call(zone.querySelectorAll('[data-clic]'), function (a) {
        a.addEventListener('click', function () {   // keepalive : la page change aussitôt
          fetch('/api/evaluer.php', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'clic', jeton: C.jeton, cid: S.cid, code: S.code, quoi: a.getAttribute('data-clic') }) }).catch(function () { /* simple mesure */ });
        });
      });
    }).catch(function () { zone.innerHTML = '<p class="ev-alerte ev-erreur">Pas de réseau : tes réponses sont bien arrivées. <a href="" id="evRe">Afficher ma note</a></p>'; $('evRe').onclick = function (e) { e.preventDefault(); bilanInterro(); }; });
  }
  /* Le prix EXIGÉ aujourd'hui ; et aucun pack proposé à qui l'a déjà. */
  function ajusterPack(seq) {
    fetch('/api/public_data.php', { credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (j) {
      var p = ((j && j.elearning_plans) || []).filter(function (x) { return x && x.id === 'pack_seq' + seq; })[0], e = $('evPrix'), v = p && +((p.promo && p.promo.prix) || p.prix);
      if (e && v > 0) e.textContent = String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    }).catch(function () { /* prix du catalogue */ });
    var t = jetonCompte(); if (!t) return;
    fetch('/api/apprendre.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'droits', id: 'droits', token: t }) }).then(function (r) { return r.json(); }).then(function (j) {
      var p = (j && j.ok && j.periode) || {}, z = $('evPack');
      if (z && (p.toutes || p.revision || (p.seq || []).indexOf(seq) >= 0)) z.remove();
    }).catch(function () { /* sans réponse, le pack reste proposé */ });
  }

  /* ── Rejoindre la classe d'un enseignant (/e/?c=CODE) ────────────────── */
  function rejoindre() {
    $('evBarreTitre').textContent = 'Rejoindre une classe';
    if (!jetonCompte()) {
      afficher('<div class="ev-carte">' + tete('r-groupe', 'Forum de classe', 'Rejoindre la classe', ton(2), 'h1') + '<p>Code : <b>' + esc(C.classe) + '</b></p><p class="ev-note">La classe de ton enseignant vit dans le forum VÉRITAS : connecte-toi (ou crée un compte gratuit) pour la rejoindre. Pour composer une évaluation, le lien envoyé par ton enseignant suffit, même sans compte.</p>'
        + '<button class="ev-btn ev-principal" id="evRjCx">Me connecter</button> <a class="ev-btn ev-second" href="/app.html#inscription">Créer un compte</a></div>');
      $('evRjCx').onclick = function () { formConnexion(rejoindre); };
      return;
    }
    api({ action: 'classe_rejoindre', code: C.classe, token: jetonCompte() }).then(function (r) {
      if (!r.ok) return afficher('<div class="ev-carte"><h1>Rejoindre la classe</h1><p class="ev-alerte ev-erreur">' + esc(msgRaison(r)) + '</p></div>');
      afficher('<div class="ev-carte ev-recue"><h1>Bienvenue dans « ' + esc(r.classe.nom) + ' »</h1><p>Classe de ' + esc(r.classe.enseignant) + '. Les évaluations et les annonces de la classe t\'attendent dans le forum.</p>'
        + '<a class="ev-btn ev-principal" href="/app.html#classes?c=' + encodeURIComponent(r.classe.id) + '">Ouvrir le forum de la classe</a></div>');
    }).catch(function () { afficher('<div class="ev-carte"><p>Pas de réseau.</p></div>'); });
  }

  ouvrir();
})();
