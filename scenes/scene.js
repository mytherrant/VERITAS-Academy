/* Scènes vivantes — VÉRITAS
 * Lecteur de scènes dialoguées, avec décors animés, émotions, jauges et ateliers.
 * Chaque page pose window.SCENE puis charge decors.js et ce fichier.
 *
 * Étapes (S.etapes) :
 *   recit · dit · pense · vers     — texte ; `cite` = extrait authentique, mot pour mot
 *   question                        — choix noté (options[].ok)
 *   choix                           — « Et si… ? » : l'élève décide pour un personnage
 *   remarque                        — analyse
 *   atelier                         — ordre · tri · monnaie · chemin · vote · balance
 * Clés communes : entre, sort, decor, ambiance, jauges {id: valeur}, emo, objet {i, lib}
 * Les répliques sont écrites pour la leçon ; seule une étape portant `cite`
 * reproduit le texte de l'auteur. */
(function(){
  'use strict';
  var MOI = (document.currentScript && document.currentScript.src) || 'scene.js';
  /* ACCÈS RÉGLÉ PAR L'ADMINISTRATION (01/12/2026) — DB.paywall.acces.scenes,
     servi par /api/apprendre_config.php : « ferme » masque la scène à tous,
     « payant » la réserve aux comptes qui ont une formule ou un pack (droits
     lus sur api/apprendre.php). Garde-fou de vitrine : le texte reste dans la page. */
  (function accesScenes(){
    if(window.VRT_ACCES_SCENE_VU){ return; } window.VRT_ACCES_SCENE_VU = 1;
    function voile(titre, texte, lien){
      var v = document.createElement('div');
      v.setAttribute('role', 'dialog');
      v.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#F6F8FC;display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;font-family:Poppins,Arial,sans-serif';
      v.innerHTML = '<div style="max-width:460px"><h1 style="font-size:1.4rem;color:#142554;margin:0 0 12px">' + titre + '</h1>'
        + '<p style="font-size:1rem;line-height:1.6;color:#334155;margin:0 0 18px">' + texte + '</p>'
        + (lien ? '<a href="' + lien + '" style="display:inline-block;background:#142554;color:#fff;padding:11px 18px;border-radius:9px;text-decoration:none;font-weight:700">Voir les packs</a>' : '')
        + '</div>';
      (document.body || document.documentElement).appendChild(v);
    }
    function appliquer(){
      var a = (window.VRT_APP_CFG && window.VRT_APP_CFG.acces && window.VRT_APP_CFG.acces.scenes) || 'normal';
      if(a === 'ferme') return voile('Scène momentanément fermée', 'Les scènes vivantes reviennent très vite.', '');
      if(a !== 'payant') return;
      var t = ''; try{ t = localStorage.getItem('vrt_app_jeton') || ''; }catch(e){}
      var refus = function(){ voile('Scène réservée aux abonnés', 'Cette scène fait partie des packs VÉRITAS. Choisis la séquence, le trimestre ou le pack examen qui te convient.', '/app.html#tarifs'); };
      if(!t) return refus();
      fetch('/api/apprendre.php', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ action:'droits', id:'scene-acces', token:t }) })
        .then(function(r){ return r.json(); })
        .then(function(j){ if(!(j && j.ok && j.droits && ((j.droits.groupes || []).length || j.droits.classes === -1))) refus(); })
        .catch(function(){});
    }
    if(window.VRT_APP_CFG) return appliquer();
    var sc = document.createElement('script');
    sc.src = '/api/apprendre_config.php';
    sc.onload = appliquer;
    (document.head || document.documentElement).appendChild(sc);
  })();
  var S = window.SCENE;
  /* SCÈNE D'ABONNÉS (26/12/2026) : la page publique ne porte que les premières étapes (S.verrou).
     Avec un jeton, on demande la suite au serveur, puis ce fichier est rejoué sur la scène entière. */
  function demanderSuite(corps){
    corps.action = 'scene'; corps.id = S.verrou.id;
    return fetch('/api/apprendre.php', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(corps) })
      .then(function(r){ return r.json(); })
      .then(function(j){
        if(j && j.token){ try{ localStorage.setItem('vrt_app_jeton', j.token); }catch(e){} }
        return j || {};
      });
  }
  function rejouer(){ var s = document.createElement('script'); s.src = MOI; document.head.appendChild(s); }
  function jeton(){ try{ return localStorage.getItem('vrt_app_jeton') || ''; }catch(e){ return ''; } }
  if(S && S.verrou && !S.verrou.vu && jeton() && window.fetch){
    S.verrou.vu = 1;
    demanderSuite({ token: jeton() }).then(function(j){
      if(j.ok && j.scene){ window.SCENE = j.scene; } else { S.verrou.refus = j; }
      rejouer();
    }).catch(function(){ S.verrou.refus = { raison:'reseau' }; rejouer(); });
    return;
  }
  // Sans SCENE, le fichier sert de bibliothèque : window.VRT_PERSO.iso(perso) rend un personnage.
  if(!S){ S = { etapes: [], personnages: {} }; window.VRT_SANS_SCENE = true; }

  var AVERT_OEUVRE = 'Scène imaginée d’après l’œuvre pour la leçon : les répliques ne sont pas de l’auteur. '
    + 'Seuls les passages marqués « Extrait de l’œuvre » sont cités mot pour mot.';
  var AVERT_LIBRE = 'Dialogue fictif écrit pour la leçon. Les faits et les dates cités sont exacts.';
  var EMO = { colere:'colere', joie:'joie', triste:'triste', peur:'peur', surpris:'aide', fier:'fier', amour:'amour', doute:'doute' };

  var etapes = S.etapes || [];
  // Les pages écrivent la bonne réponse en tête : on la fait tourner d'une question à l'autre
  // (2e place, puis 3e, puis 1re…), toujours au même endroit d'un chargement à l'autre.
  (function(){
    var n = 1;
    etapes.filter(function(e){ return e.t === 'question'; }).concat(S.quiz || []).forEach(function(q){
      var o = q.options || [], k = o.findIndex(function(x){ return x.ok; });
      if(k < 0 || o.length < 2 || q._place){ return; }
      var bon = o.splice(k, 1)[0];
      o.splice(n++ % (o.length + 1), 0, bon);
      q._place = true;
    });
  })();
  var persos = S.personnages || {};
  var ordre = Object.keys(persos);
  var jauges = S.jauges || [];
  var i = 0, auto = false, voix = false, role = '';
  var reponses = {};             // index d'étape -> {ok, k, fait}
  /* Effets (21/12/2026) : retour animé des réponses et score qui défile, posés sur les éléments
     de la scène sans rien ajouter autour. Kit commun aux labos : /assets/veritas-labfx.* (chargé
     ici pour ne pas toucher aux 117 pages). S'il ne charge pas, la scène marche comme avant. */
  var CALME = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  (function(){
    if(window.VFX || document.getElementById('vfxJs')){ return; }
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/assets/veritas-labfx.css?v=20261221a'; document.head.appendChild(l);
    var j = document.createElement('script'); j.id = 'vfxJs'; j.src = '/assets/veritas-labfx.js?v=20261221a'; j.async = true; document.head.appendChild(j);
  })();
  function effet(b, ok){ if(!window.VFX || !b){ return; } if(ok){ VFX.bonne(b); } else { VFX.mauvaise(b); } }
  var frappe = null, minuterie = null, presentsAvant = {};

  function esc(s){
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function $(id){ return document.getElementById(id); }
  // Sous le personnage, au téléphone, seul le nom tient : « Mme Elame, guide d’une ONG » → « Mme Elame ».
  // p.court le fixe à la main (noms bilingues) ; le nom complet reste dans la bulle et au survol.
  function nomCourt(p){
    if(p.court){ return p.court; }
    var n = String(p.nom || '').split(/,\s/)[0], m = n.match(/^(.*?)\s*\((.+)\)$/);
    // « 王老师 (M. Wang) » → « M. Wang » ; « Le père externe (le Ngrafi) » → « Le père externe »
    if(m){ n = /[A-Za-zÀ-ÿ]/.test(m[1]) ? m[1] : m[2]; }
    return n.charAt(0).toUpperCase() + n.slice(1);
  }
  function estClair(hex){
    var h = String(hex || '').replace('#', ''); if(h.length === 3){ h = h.replace(/(.)/g, '$1$1'); }
    var n = parseInt(h, 16); if(isNaN(n)){ return false; }
    return (0.299 * (n >> 16 & 255) + 0.587 * (n >> 8 & 255) + 0.114 * (n & 255)) > 170;
  }
  function couleurLisible(p){ var c = p && p.couleur; return c && !estClair(c) ? c : '#1E499B'; }
  function initiales(nom){
    var m = String(nom).replace(/^(M\.|Mme|Le|La|Les|L’|Père|Madame|Monsieur)\s+/i, '').trim();
    return m.charAt(0).toUpperCase();
  }
  function cle(){ return 'vrt_scene_' + (S.id || location.pathname); }
  function lire(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function ecrire(k, v){ try{ localStorage.setItem(k, v); return true; }catch(e){ return false; } }
  /* Thème clair (défaut, celui de la vitrine) ou sombre, au choix de l'élève (13/11/2026).
     Mémorisé pour toutes les scènes. La scène illustrée garde ses couleurs : seule
     la page autour (onglets, cartes, texte, quiz, laboratoire) change. */
  var CLE_THEME = 'vrt_scene_theme', CLE_AUTO = 'vrt_scene_auto';
  function theme(){ return lire(CLE_THEME) === 'sombre' ? 'sombre' : 'clair'; }
  function majTheme(){
    var sombre = theme() === 'sombre', b = document.getElementById('bTheme');
    document.documentElement.setAttribute('data-scene-theme', sombre ? 'sombre' : 'clair');
    if(b){
      b.innerHTML = ico(sombre ? 'soleil' : 'lune') + (sombre ? 'Thème clair' : 'Thème sombre');
      b.setAttribute('aria-label', sombre ? 'Passer en thème clair' : 'Passer en thème sombre');
      b.setAttribute('aria-pressed', sombre ? 'true' : 'false');
    }
  }
  if(theme() === 'sombre'){ document.documentElement.setAttribute('data-scene-theme', 'sombre'); }
  function melange(a){ a = a.slice(); for(var k = a.length - 1; k > 0; k--){ var j = Math.floor(Math.random() * (k + 1)), t = a[k]; a[k] = a[j]; a[j] = t; } return a; }

  /* ---------- Avatars dessinés ----------
   * p.look = { peau, cheveux, couleurCheveux, habit, col, barbe, moustache, vieux, lunettes, coiffe, couleurCoiffe }
   * peau : fonce | brun | mat | clair
   * cheveux : court | ras | long | tresses | chignon | boucles | perruque | aucun
   * coiffe : couronne | casque | foulard | bonnet | toque | voile | kepi | chechia */
  var PEAUX = { tresfonce:'#3B2414', fonce:'#5C3A21', brun:'#8D5524', mat:'#C68642', clair:'#F1C9A5', pale:'#F7DCCB' };
  function avatar(p){
    var L = p.look || {}, peau = PEAUX[L.peau] || PEAUX.brun;
    var ch = L.vieux ? '#D9D9D9' : (L.couleurCheveux || (L.peau === 'clair' ? '#6B4A2B' : '#1E1410'));
    var habit = L.habit || '#2B3A67', s = '';
    var cheveux = L.cheveux || 'court';
    if(cheveux === 'long' || cheveux === 'perruque'){ s += '<path d="M17 30 Q16 14 32 12 Q48 14 47 30 L49 48 L15 48 Z" fill="' + ch + '"/>'; }
    if(cheveux === 'tresses'){ s += '<path d="M19 28 L17 46 M45 28 L47 46" stroke="' + ch + '" stroke-width="4" stroke-linecap="round"/>'; }
    s += '<path d="M10 64 Q12 46 32 45 Q52 46 54 64 Z" fill="' + habit + '"/>';
    s += '<rect x="28" y="36" width="8" height="9" rx="3" fill="' + peau + '"/>';
    if(L.col){ s += '<path d="M27 46 L32 52 L37 46" fill="none" stroke="' + L.col + '" stroke-width="2"/>'; }
    if(L.medaille){ s += '<circle cx="24" cy="54" r="3.2" fill="#E8B923" stroke="#A97F10" stroke-width=".8"/><path d="M22.5 49 L24 51 L25.5 49" stroke="#C0392B" stroke-width="2" fill="none"/>'; }
    s += '<ellipse cx="32" cy="28" rx="11" ry="12.5" fill="' + peau + '"/>';
    if(cheveux === 'court' || cheveux === 'long' || cheveux === 'tresses'){ s += '<path d="M21 26 Q21 14 32 14.5 Q43 14 43 26 Q38 19 32 19.5 Q26 19 21 26 Z" fill="' + ch + '"/>'; }
    if(cheveux === 'ras'){ s += '<path d="M21.5 24 Q22 15 32 15 Q42 15 42.5 24 Q37 18.5 32 18.5 Q27 18.5 21.5 24 Z" fill="' + ch + '" opacity=".85"/>'; }
    if(cheveux === 'boucles'){ s += '<path d="M20 26 Q17 13 32 12 Q47 13 44 26 Q42 18 32 18 Q22 18 20 26 Z" fill="' + ch + '"/><circle cx="21" cy="21" r="3" fill="' + ch + '"/><circle cx="43" cy="21" r="3" fill="' + ch + '"/>'; }
    if(cheveux === 'chignon'){ s += '<circle cx="32" cy="12" r="5" fill="' + ch + '"/><path d="M21 26 Q21 14 32 14.5 Q43 14 43 26 Q38 19 32 19.5 Q26 19 21 26 Z" fill="' + ch + '"/>'; }
    if(cheveux === 'perruque'){ s += '<path d="M20 28 Q18 13 32 13 Q46 13 44 28 Q40 18 32 18.5 Q24 18 20 28 Z" fill="' + ch + '"/><circle cx="19" cy="34" r="4" fill="' + ch + '"/><circle cx="45" cy="34" r="4" fill="' + ch + '"/><circle cx="18" cy="41" r="4" fill="' + ch + '"/><circle cx="46" cy="41" r="4" fill="' + ch + '"/>'; }
    s += '<circle cx="27.8" cy="28" r="1.3" fill="#1A1210"/><circle cx="36.2" cy="28" r="1.3" fill="#1A1210"/>';
    s += '<path d="M25.5 24.6 Q27.8 23.6 30 24.4 M34 24.4 Q36.2 23.6 38.5 24.6" stroke="' + (L.vieux ? '#BDBDBD' : '#1A1210') + '" stroke-width=".9" fill="none" stroke-linecap="round"/>';
    if(L.vieux){ s += '<path d="M24.5 31.5 Q26 32.5 27 31.8 M37 31.8 Q38 32.5 39.5 31.5" stroke="rgba(0,0,0,.25)" stroke-width=".7" fill="none"/>'; }
    if(L.barbe){ s += '<path d="M22 30 Q22 42 32 42.5 Q42 42 42 30 Q40 37 32 37.5 Q24 37 22 30 Z" fill="' + ch + '"/>'; }
    if(L.moustache){ s += '<path d="M28 33.2 Q32 31.6 36 33.2" stroke="' + ch + '" stroke-width="1.8" fill="none" stroke-linecap="round"/>'; }
    s += '<ellipse class="sc-bouche" cx="32" cy="34.6" rx="2.6" ry="1" fill="#5A2626"/>';
    if(L.lunettes){ s += '<g fill="none" stroke="#222" stroke-width="1"><circle cx="27.8" cy="28" r="3.2"/><circle cx="36.2" cy="28" r="3.2"/><path d="M31 28 L33 28"/></g>'; }
    var cf = L.coiffe, cc = L.couleurCoiffe;
    if(cf === 'couronne'){ s += '<path d="M22 18 L22 11 L26.5 15 L32 8.5 L37.5 15 L42 11 L42 18 Z" fill="#E8B923" stroke="#A97F10" stroke-width=".8"/>'; }
    if(cf === 'casque'){ s += '<path d="M18 21 Q19 9 32 8.5 Q45 9 46 21 Z" fill="' + (cc || '#E9E3CF') + '"/><rect x="15" y="20" width="34" height="3" rx="1.5" fill="' + (cc || '#D8D0B6') + '"/>'; }
    if(cf === 'foulard'){ s += '<path d="M19.5 25 Q18 10 32 9.5 Q46 10 44.5 25 Q40 17.5 32 17.5 Q24 17.5 19.5 25 Z" fill="' + (cc || '#C0397C') + '"/><path d="M41 12 Q49 9 47 18 Q44 14 41 15 Z" fill="' + (cc || '#C0397C') + '"/>'; }
    if(cf === 'bonnet'){ s += '<path d="M20 22 Q20 9 32 9 Q44 9 44 22 Z" fill="' + (cc || '#7B2D26') + '"/>'; }
    if(cf === 'chechia'){ s += '<path d="M22 21 L23 11 Q32 8 41 11 L42 21 Z" fill="' + (cc || '#B22222') + '"/>'; }
    if(cf === 'toque'){ s += '<rect x="22" y="7" width="20" height="13" rx="2" fill="' + (cc || '#1E1E1E') + '"/><rect x="18" y="18.5" width="28" height="3" rx="1.5" fill="' + (cc || '#1E1E1E') + '"/>'; }
    if(cf === 'kepi'){ s += '<path d="M21 20 L22 11 L42 11 L43 20 Z" fill="' + (cc || '#2F3B2F') + '"/><path d="M20 20 L44 20 L46 23 L20 23 Z" fill="#111"/>'; }
    if(cf === 'voile'){ s += '<path d="M18 30 Q17 10 32 10 Q47 10 46 30 L48 48 L16 48 Z" fill="' + (cc || '#EDE6D6') + '" opacity=".95"/><ellipse cx="32" cy="28.5" rx="10" ry="11.5" fill="' + peau + '"/><circle cx="27.8" cy="28" r="1.3" fill="#1A1210"/><circle cx="36.2" cy="28" r="1.3" fill="#1A1210"/><ellipse class="sc-bouche" cx="32" cy="34.6" rx="2.6" ry="1" fill="#5A2626"/>'; }
    if(p.groupe){ s = '<g opacity=".75" transform="translate(-13 6) scale(.8)">' + s + '</g><g opacity=".75" transform="translate(25 6) scale(.8)">' + s + '</g>' + s; }
    return '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="cl-' + p._k + '"><circle cx="32" cy="32" r="32"/></clipPath></defs>'
      + '<g clip-path="url(#cl-' + p._k + ')"><rect width="64" height="64" fill="' + esc(p.couleur || '#4C6FBF') + '"/>' + s + '</g></svg>';
  }

  /* ---------- Icônes au trait (style du jeu d'icônes du site : 24 × 24, trait 1,75) ---------- */
  var IC = {
    soleil: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    scene: '<path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"/><path d="m6.2 5.3 3.1 3.9"/><path d="m12.4 3.4 3.1 4"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    labo: '<path d="M10 2v7.5a2 2 0 0 1-.2.9L4.7 20.5a1 1 0 0 0 .9 1.5h12.8a1 1 0 0 0 .9-1.5l-5.1-10.1a2 2 0 0 1-.2-.9V2"/><path d="M8.5 2h7"/><path d="M7 16h10"/>',
    quiz: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    aide: '<circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    voix: '<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
    muet: '<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>',
    pause: '<path d="M8 5v14M16 5v14"/>',
    lecture: '<polygon points="6 3 20 12 6 21 6 3"/>',
    gauche: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    droite: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    haut: '<path d="M12 19V5"/><path d="m5 12 7-7 7 7"/>',
    rejouer: '<path d="M3 12a9 9 0 1 0 9-9 9.8 9.8 0 0 0-6.7 2.7L3 8"/><path d="M3 3v5h5"/>',
    comparer: '<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
    colere: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    joie: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
    triste: '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>',
    peur: '<path d="m21.7 18-8-14a2 2 0 0 0-3.5 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    fier: '<circle cx="12" cy="8" r="6"/><path d="M15.5 12.9 17 22l-5-3-5 3 1.5-9.1"/>',
    amour: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
    doute: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
    livre: '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
    document: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
    cle: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
    lettre: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-9 5.7a2 2 0 0 1-2 0L2 7"/>',
    bateau: '<path d="M22 18H2a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4Z"/><path d="M21 14 10 2 3 14h18Z"/><path d="M10 2v16"/>',
    plume: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    flamme: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.1-2.1-.2-4.1 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    telephone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>',
    bourse: '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    fruit: '<path d="M12 21c1.5 0 2.8 1 4 1 3 0 6-8 6-12.2A4.9 4.9 0 0 0 17 5c-2.2 0-4 1.4-5 2-1-.6-2.8-2-5-2a4.9 4.9 0 0 0-5 4.8C2 14 5 22 8 22c1.2 0 2.5-1 4-1Z"/><path d="M10 2c1 .5 2 2 2 5"/>',
    gateau: '<path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/>',
    joyau: '<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
    pieces: '<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.3 18"/><path d="M7 6h1v4"/>',
    vase: '<path d="M8 2h8"/><path d="M9 2v3c-2.5 1.5-4 4-4 7a7 7 0 0 0 14 0c0-3-1.5-5.5-4-7V2"/>',
    couronne: '<path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z"/><path d="M5 20h14"/>',
    groupe: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/>',
    personne: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    balance: '<path d="m16 16 3-8 3 8c-.9.6-1.9 1-3 1s-2.1-.4-3-1Z"/><path d="m2 16 3-8 3 8c-.9.6-1.9 1-3 1s-2.1-.4-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    oeil: '<path d="M9.9 4.2A9 9 0 0 1 12 4c7 0 10 8 10 8a13 13 0 0 1-1.7 2.7"/><path d="M6.6 6.6A13.5 13.5 0 0 0 2 12s3 8 10 8a9.7 9.7 0 0 0 5.4-1.6"/><path d="m2 2 20 20"/>',
    porte: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    nuage: '<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z"/>',
    porteVoix: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
    ecole: '<path d="m4 6 8-4 8 4"/><path d="m18 10 4 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8l4-2"/><path d="M14 22v-4a2 2 0 0 0-4 0v4"/><path d="M18 5v17"/><path d="M6 5v17"/>',
    lune: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
    panier: '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h3l2.7 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>',
    bouee: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="m4.9 4.9 4.3 4.3"/><path d="m14.8 9.2 4.3-4.3"/><path d="m14.8 14.8 4.3 4.3"/><path d="m9.2 14.8-4.3 4.3"/>',
    vagues: '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
    de: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M16 8h.01"/><path d="M8 8h.01"/><path d="M8 16h.01"/><path d="M16 16h.01"/><path d="M12 12h.01"/>',
    course: '<circle cx="13" cy="4" r="2"/><path d="m7 21 3-6 3 3 3-6"/><path d="M6 12l3-4 4 1 3 3h3"/>',
    statue: '<path d="M3 22h18"/><path d="M6 18V11"/><path d="M10 18V11"/><path d="M14 18V11"/><path d="M18 18V11"/><path d="m12 2 8 5H4z"/>',
    diplome: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    poing: '<path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.4l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"/>',
    signature: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'
  };
  var EMOJI_IC = { '📖':'livre', '🤔':'aide', '🤐':'muet', '👑':'couronne', '🤝':'groupe', '🙈':'oeil', '🚪':'porte', '🐐':'pieces', '🦁':'couronne', '🙏':'amour',
    '⚖️':'balance', '🛶':'bateau', '🌫️':'nuage', '🗣️':'porteVoix', '👥':'groupe', '✉️':'lettre', '👴':'personne', '📜':'document', '✍️':'plume', '🏫':'ecole',
    '📢':'porteVoix', '🔇':'muet', '😴':'lune', '🛒':'panier', '😠':'colere', '🛟':'bouee', '🌊':'vagues', '🎲':'de', '🏃':'course', '🗿':'statue', '🌙':'lune',
    '👩‍🏫':'personne', '🧒':'personne', '🎓':'diplome', '✊':'poing', '🕯️':'flamme', '🔥':'flamme', '🍍':'fruit', '🥭':'fruit', '👛':'bourse', '📱':'telephone',
    '🎂':'gateau', '🐘':'joyau', '🗝️':'cle', '🏅':'fier', '🏺':'vase', '📄':'document', '🕯':'flamme' };
  function ico(nom, cls){
    var p = IC[nom] || IC[EMOJI_IC[nom]];
    if(!p){ return ''; }
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }

  /* ---------- Personnages dessinés : personnages.js fait le trait, VRT_METIERS habille ---------- */
  function teinte(hex, f){
    var h = String(hex).replace('#', '');
    if(h.length === 3){ h = h.replace(/(.)/g, '$1$1'); }
    var n = parseInt(h, 16), r = n >> 16 & 255, g = n >> 8 & 255, b = n & 255;
    function m(c){ return Math.round(f < 0 ? c * (1 + f) : c + (255 - c) * f); }
    return 'rgb(' + m(r) + ',' + m(g) + ',' + m(b) + ')';
  }
  function iso(p){ // un personnage en pied, prêt à poser dans une page
    var f = window.VRT_SCENE3D.fiche(p), V = window.VRT_DESSIN;
    return '<svg class="iso" viewBox="-78 -350 156 368" aria-hidden="true"><ellipse class="iso-socle" cx="0" cy="0" rx="54" ry="14"/>' + V.perso(f.L, { graine: p.nom, voix: f.voix, enfant: f.jeune, emo: p.emo || '', pose: p.pose || 'repos' }) + '</svg>';
  }

  /* ---------- Squelette ---------- */
  var SUR_IMAGE = { dit: 'dit', vers: 'dit vers', pense: 'pense', recit: 'recit', remarque: 'note' };
  function construire(){
    document.title = S.titre + ' — Scènes vivantes | VÉRITAS';
    var sur = [S.discipline, S.niveau, S.oeuvre ? S.oeuvre + (S.auteur ? ' · ' + S.auteur : '') : ''].filter(Boolean).join(' · ');
    // la première moitié de la distribution regarde à droite, la seconde à gauche : ils se font face
    var troupe = ordre.map(function(k, n){
      var p = persos[k]; p._k = k;
      return '<div class="sc-perso absent' + (n >= ordre.length / 2 ? ' face-g' : '') + '" id="p-' + esc(k) + '">'
        + '<div class="sc-avatar" aria-hidden="true">' + (p.look || p.groupe ? iso(p) : '<span class="sc-init" style="background:' + esc(p.couleur || '#1E499B') + '">' + esc(p.init || initiales(p.nom)) + '</span>') + '</div>'
        + '<div class="sc-nom" title="' + esc(p.nom) + '">' + esc(nomCourt(p)) + '</div></div>';
    }).join('');
    var options = ordre.map(function(k){ return '<option value="' + esc(k) + '">' + esc(persos[k].nom) + '</option>'; }).join('');
    var jg = jauges.map(function(j){
      return '<div class="sc-j" id="j-' + esc(j.id) + '"><div class="sc-j-l"><span>' + esc(j.nom) + '</span><b>0</b></div>'
        + '<div class="sc-j-t"><i style="background:' + esc(j.couleur || 'var(--v-or)') + ';transform:scaleX(0)"></i></div></div>';
    }).join('');

    document.body.innerHTML =
      '<div class="sc-marque"><div class="sc-marque-in"><a href="index.html"><img src="../assets/veritas-logo.png" alt="" width="38" height="38"><b>VÉRITAS</b></a>'
      + '<i class="sc-sep"></i><span>Scènes vivantes</span></div></div>'
      + '<main class="sc-wrap">'
      + '<header class="sc-tete"><a class="sc-retour" href="index.html" aria-label="Toutes les scènes">' + ico('gauche') + '</a>'
      + '<div><div class="sc-sur">' + esc(sur) + '</div><h1 class="sc-titre">' + esc(S.titre) + '</h1></div></header>'
      + '<p class="sc-avert">' + esc(S.avertissement || (S.oeuvre ? AVERT_OEUVRE : AVERT_LIBRE)) + '</p>'
      + '<nav class="sc-onglets" role="tablist">'
      +   '<button class="sc-onglet on" role="tab" aria-selected="true" data-vue="scene">' + ico('scene') + 'La scène</button>'
      +   (S.labo ? '<button class="sc-onglet" role="tab" aria-selected="false" data-vue="labo">' + ico('labo') + 'Laboratoire</button>' : '')
      +   (S.fiche ? '<button class="sc-onglet" role="tab" aria-selected="false" data-vue="oeuvre">' + ico('livre') + 'L’œuvre</button>' : '')
      +   '<button class="sc-onglet" data-modal="quiz">' + ico('quiz') + 'Quiz</button>'
      +   '<button class="sc-onglet" data-modal="guide">' + ico('aide') + 'Guide</button>'
      +   '<button class="sc-onglet sc-theme" id="bTheme" type="button"></button>'
      + '</nav>'
      + '<section id="vueLabo" class="sc-labo" hidden></section>'
      + (S.fiche ? '<section id="vueOeuvre" class="sc-fiche" hidden></section>' : '')
      + '<div id="vueScene">'
      + '<section class="sc-scene" aria-label="Scène">'
      +   '<div class="sc-plateau"><div class="sc-decor" id="decor"></div><div class="sc-amb" id="amb"></div>'
      +   '<div class="sc-lieu"><span><b>Lieu</b> · <span id="lieu"></span></span><span id="moment"></span></div>'
      +   '<div id="objet"></div><div class="sc-troupe">' + troupe + '</div><div class="sc-phy" id="phy" aria-live="polite" hidden></div></div>'
      +   (jg ? '<div class="sc-jauges">' + jg + '</div>' : '')
      +   '<div class="sc-bulle" id="bulle" aria-live="polite" hidden></div>'
      + '</section>'
      + '<div class="sc-barre"><i id="barre"></i></div>'
      + '<div class="sc-cmd">'
      +   '<button class="sc-btn" id="bPrec" aria-label="Étape précédente">' + ico('gauche') + '<span class="lib">Retour</span></button>'
      +   '<button class="sc-btn" id="bVoix" aria-pressed="false" title="Lecture à voix haute">' + ico('voix') + '<span class="lib">Lire</span></button>'
      +   '<button class="sc-btn" id="bAuto" aria-pressed="false" ></button>'
      +   '<span class="sc-compteur" id="compteur"></span>'
      +   '<button class="sc-btn principal" id="bSuiv">Suivant</button>'
      + '</div>'
      + '<label class="sc-role">Jouer un rôle en classe :<select id="role"><option value="">— personne —</option>' + options + '</select></label>'
      + '<details class="sc-panneau"><summary><b>Objectif et texte de la scène</b></summary>'
      +   '<p class="sc-objectif">' + esc(S.objectif || '') + '</p>' + (S.programme ? '<p class="sc-prog"><b>Au programme</b> · ' + esc(S.programme) + '</p>' : '') + '<div class="sc-script" id="scriptTxt"></div></details>'
      + '<section class="sc-panneau sc-bilan" id="bilan" hidden></section>'
      + '</div>'
      + '</main>'
      + '<div class="sc-modal" id="modal" hidden><div class="sc-modal-in" role="dialog" aria-modal="true" aria-labelledby="modalT"><button class="sc-fermer" id="modalX" aria-label="Fermer">×</button><div id="modalC"></div></div></div>';

    majTheme();
    $('bTheme').onclick = function(){ ecrire(CLE_THEME, theme() === 'sombre' ? 'clair' : 'sombre'); majTheme(); };
    document.querySelectorAll('.sc-onglet[data-vue], .sc-onglet[data-modal]').forEach(function(b){
      b.onclick = function(){
        if(b.getAttribute('data-modal')){ ouvrirModal(b.getAttribute('data-modal')); return; }
        var v = b.getAttribute('data-vue');
        document.querySelectorAll('.sc-onglet[data-vue]').forEach(function(o){ var on = o === b; o.classList.toggle('on', on); o.setAttribute('aria-selected', on ? 'true' : 'false'); });
        $('vueScene').hidden = v !== 'scene';
        $('vueLabo').hidden = v !== 'labo';
        if($('vueOeuvre')){ $('vueOeuvre').hidden = v !== 'oeuvre'; }
        if(v === 'labo'){ taire(); clearTimeout(minuterie); LABO.ouvrir(); }
        if(v === 'oeuvre'){ taire(); clearTimeout(minuterie); ficheOeuvre(); }
      };
    });
    $('modalX').onclick = fermerModal;
    $('modal').onclick = function(ev){ if(ev.target === this){ fermerModal(); } };
    document.addEventListener('keydown', function(ev){ if(ev.key === 'Escape' && !$('modal').hidden){ fermerModal(); } });

    $('bPrec').onclick = function(){ aller(i - 1); };
    $('bSuiv').onclick = suivant;
    $('bAuto').onclick = function(){
      auto = !auto; ecrire(CLE_AUTO, auto ? 'oui' : 'non'); majAuto();
      if(!auto){ clearTimeout(minuterie); }
      else if($('bilan').hidden && !frappe && !bloque()){ suivant(); } // reprise : l'élève vient de lire, on enchaîne tout de suite
      else { planifier(); }
    };
    auto = veutAuto(); majAuto();
    $('bVoix').onclick = function(){ voix = !voix; marquer(this, voix); if(voix){ parler(etapes[i]); } else { taire(); } };
    if(!('speechSynthesis' in window)){ $('bVoix').hidden = true; }
    $('role').onchange = function(){ role = this.value; afficher(true); };
    document.addEventListener('keydown', function(e){
      if($('vueScene').hidden || !$('modal').hidden){ return; }
      if(e.target && /^(TEXTAREA|SELECT|INPUT|BUTTON)$/.test(e.target.tagName) && e.key === ' '){ return; }
      if(e.target && /^(TEXTAREA|SELECT|INPUT)$/.test(e.target.tagName)){ return; }
      if(e.key === 'ArrowRight' || e.key === ' '){ e.preventDefault(); suivant(); }
      else if(e.key === 'ArrowLeft'){ e.preventDefault(); aller(i - 1); }
    });
    $('scriptTxt').innerHTML = etapes.map(function(e){
      if(e.t === 'dit' || e.t === 'pense' || e.t === 'vers'){
        var p = persos[e.qui] || {nom: e.qui || ''};
        var c = couleurLisible(p);
        return '<p class="sc-l"><span class="sc-pp" style="background:' + c + '">' + esc(initiales(p.nom)) + '</span><span><b style="color:' + c + '">' + esc(p.nom) + '</b>' + (e.jeu ? ' <i>(' + esc(e.jeu) + ')</i>' : '') + (e.t === 'pense' ? ' <i>(en pensée)</i>' : '') + ' — ' + esc(e.txt) + '</span></p>';
      }
      if(e.t === 'recit'){ return '<p class="sc-l r"><span class="sc-pp rc">' + ico('livre') + '</span><span>' + esc(e.txt) + '</span></p>'; }
      if(e.t === 'question' || e.t === 'choix'){ return '<p class="sc-l q"><span class="sc-pp qc">?</span><span>' + esc(e.q) + '</span></p>'; }
      return '';
    }).join('');
  }
  /* Lecture automatique (23/12/2026) : la scène se joue seule dès l'ouverture, comme les simulations.
     L'élève peut mettre en pause, son choix est retenu sur l'appareil. Sous « réduire les animations »,
     rien ne démarre sans lui. Les questions, choix et ateliers attendent toujours sa réponse. */
  function veutAuto(){ var v = lire(CLE_AUTO); return v ? v === 'oui' : !CALME; }
  function majAuto(){
    var b = $('bAuto'); marquer(b, auto);
    b.innerHTML = ico(auto ? 'pause' : 'lecture') + '<span class="lib">' + (auto ? 'Pause' : 'Lecture') + '</span>';
    b.title = auto ? 'Mettre la lecture automatique en pause' : 'Jouer la scène automatiquement';
    b.setAttribute('aria-label', 'Lecture automatique');
  }
  function marquer(b, on){ b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); }

  /* ---------- État rejoué jusqu'à l'étape n ---------- */
  function etat(n){
    var st = { pr:{}, decor:S.decor, amb:S.ambiance || '', lieu:S.lieu || '', moment:S.moment || '', j:{} };
    jauges.forEach(function(j){ st.j[j.id] = j.val || 0; });
    for(var k = 0; k <= n; k++){
      var e = etapes[k];
      (e.entre || []).forEach(function(q){ st.pr[q] = true; });
      if(e.qui && e.t !== 'choix'){ st.pr[e.qui] = true; }
      if(k < n){ (e.sort || []).forEach(function(q){ st.pr[q] = false; }); }
      if(e.decor){ st.decor = e.decor; }
      if(e.ambiance != null){ st.amb = e.ambiance; }
      if(e.lieu){ st.lieu = e.lieu; }
      if(e.moment){ st.moment = e.moment; }
      // un atelier ne fait bouger les jauges qu'une fois réussi
      if(e.jauges && (e.t !== 'atelier' || k in reponses)){ for(var id in e.jauges){ st.j[id] = e.jauges[id]; } }
      var r = reponses[k];
      if(r && e.options && e.options[r.k] && e.options[r.k].jauges){
        var jj = e.options[r.k].jauges;
        for(var id2 in jj){ st.j[id2] = Math.max(0, Math.min(100, (st.j[id2] || 0) + jj[id2])); }
      }
    }
    return st;
  }

  /* ---------- Navigation ---------- */
  function bloque(){
    var e = etapes[i];
    if(!e){ return false; }
    if(e.t === 'question' || e.t === 'choix' || e.t === 'atelier'){ return !(i in reponses); }
    return false;
  }
  function suivant(){
    if(frappe){ finirFrappe(); return; }
    if(bloque()){ return; }
    if(i >= etapes.length - 1){ montrerBilan(); return; }
    aller(i + 1);
  }
  function aller(n){
    if(n < 0 || n >= etapes.length){ return; }
    i = n;
    $('bilan').hidden = true;
    afficher();
  }

  function afficher(memeEtape){
    var e = etapes[i], st = etat(i);
    finirFrappe(true); taire(); clearTimeout(minuterie);
    // ambiance (le lieu est joué par scene3d.js)
    var amb = $('amb');
    amb.className = 'sc-amb' + (st.amb ? ' ' + st.amb + ' on' : '');
    amb.innerHTML = st.amb === 'orage' ? '<div class="sc-pluie"></div><div class="sc-eclair"></div>' : '';
    $('lieu').textContent = st.lieu; $('moment').textContent = st.moment;
    // accessoire
    $('objet').innerHTML = e.objet ? '<div class="sc-objet">' + ico(e.objet.i)  + esc(e.objet.lib || '') + '</div>' : '';
    // personnages
    var parle = (e.t === 'dit' || e.t === 'pense' || e.t === 'vers') ? e.qui : null;
    ordre.forEach(function(k){
      var el = $('p-' + k), etait = !!presentsAvant[k];
      el.className = 'sc-perso' + (ordre.indexOf(k) >= ordre.length / 2 ? ' face-g' : '') + (st.pr[k] ? ' present' : ' absent')
        + (st.pr[k] && !etait && !memeEtape ? ' arrive' : '')
        + (parle === k ? ' parle' + (e.t === 'pense' ? ' muet' : '') : '')
        + (parle === k && e.emo ? ' emo-' + e.emo : '')
        + (role === k ? ' toi' : '');
      var b = el.querySelector('.sc-emo'); if(b){ b.remove(); }
      if(parle === k && e.emo && EMO[e.emo]){ el.insertAdjacentHTML('afterbegin', '<span class="sc-emo" aria-hidden="true">' + ico(EMO[e.emo]) + '</span>'); }
    });
    presentsAvant = st.pr;
    // jauges
    jauges.forEach(function(j){
      var el = $('j-' + j.id); if(!el){ return; }
      var v = Math.round(st.j[j.id] || 0), b = el.querySelector('b'), ancien = +b.textContent;
      b.textContent = v;
      el.querySelector('i').style.transform = 'scaleX(' + (v / 100) + ')';
      el.classList.remove('bouge'); if(v !== ancien){ void el.offsetWidth; el.classList.add('bouge'); }
    });
    // bulle
    var h = '';
    if(e.t === 'dit' || e.t === 'pense' || e.t === 'vers'){
      var p = persos[e.qui] || {nom: e.qui || ''};
      h = '<div class="sc-bulle-qui"><b>' + esc(p.nom) + '</b>'
        + (e.t === 'pense' ? '<span class="sc-jeu">en pensée</span>' : '')
        + (e.jeu ? '<span class="sc-jeu">' + esc(e.jeu) + '</span>' : '')
        + (role && role === e.qui ? '<span class="sc-badge">À toi de lire</span>' : '') + '</div>'
        + '<div class="sc-texte' + (e.t === 'pense' ? ' pensee' : '') + (e.t === 'vers' ? ' vers' : '') + '" id="txt"' + (/^ar/.test(p.langue || S.langue || '') ? ' dir="rtl" lang="ar"' : '') + '></div>'
        + langues(e)
        + (e.cite ? '<span class="sc-cite">' + esc(e.cite) + '</span>' : '');
    } else if(e.t === 'recit'){
      h = '<div class="sc-texte recit" id="txt"></div>' + langues(e) + (e.cite ? '<span class="sc-cite">' + esc(e.cite) + '</span>' : '');
    } else if(e.t === 'remarque'){
      h = '<div class="sc-remarque"><h3 class="sc-h3">' + esc(e.titre || 'Ce que la scène montre') + '</h3><div class="sc-texte">' + esc(e.txt) + '</div></div>';
    } else if(e.t === 'question' || e.t === 'choix'){
      h = '<div><h3 class="sc-h3">' + (e.t === 'choix' ? 'Et si… ? À toi de décider' : 'Arrêt sur image') + '</h3><p class="sc-q">' + esc(e.q) + '</p><div class="sc-options">'
        + e.options.map(function(o, k){ return '<button class="sc-opt" data-k="' + k + '">' + esc(o.txt) + '</button>'; }).join('')
        + '</div><div id="retourQ"></div></div>';
    } else if(e.t === 'atelier'){
      h = '<div class="sc-atelier"><h3 class="sc-h3">' + esc(e.titre || 'Atelier') + '</h3><p class="sc-consigne">' + esc(e.consigne || '') + '</p><div id="zone"></div><div id="retourQ"></div></div>';
    }
    /* paroles, pensées, récit et explications : sur l'image (25/12/2026). Questions, choix et ateliers : dessous */
    var sur = SUR_IMAGE[e.t], phy = $('phy');
    phy.className = 'sc-phy' + (sur ? ' ' + sur : ''); phy.hidden = !sur; $('bulle').hidden = !!sur;
    phy.innerHTML = sur ? h : ''; $('bulle').innerHTML = sur ? '' : h; phy.scrollTop = 0;
    if(sur && e.txt){ reserver(phy, e.txt); }
    mettreEnScene(st, parle, e, memeEtape);
    placerBulle();
    if(e.t === 'question' || e.t === 'choix'){ brancherQuestion(e); }
    if(e.t === 'atelier' && ATELIERS[e.mode]){ ATELIERS[e.mode](e, $('zone')); }
    if($('txt')){ taper(e.txt); }
    $('barre').style.transform = 'scaleX(' + ((i + 1) / etapes.length) + ')';
    $('compteur').textContent = (i + 1) + ' / ' + etapes.length;
    $('bPrec').disabled = i === 0;
    majSuivant();
    if(voix && !(role && e.qui === role)){ parler(e); }
    if(auto){ planifier(); }
  }
  function majSuivant(){
    $('bSuiv').disabled = bloque();
    $('bSuiv').innerHTML = (i >= etapes.length - 1 ? (S.verrou ? 'La suite' : 'Bilan') : 'Suivant') + ico('droite');
  }
  function valider(ok, k, txt, classe){
    if(!(i in reponses)){ reponses[i] = { ok: !!ok, k: k }; }
    var r = $('retourQ');
    if(r && txt){ r.className = 'sc-retour-q' + (classe ? ' ' + classe : ''); r.innerHTML = txt; }
    afficherJauges();
    majSuivant();
    if(auto){ planifier(); }
  }

  /* ---------- Effet machine à écrire ---------- */
  function taper(txt){
    var el = $('txt'); txt = insec(txt);
    if(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches){ el.textContent = txt; taireBouche(); return; }
    var t0 = 0, vit = 60;
    frappe = { el: el, txt: txt, raf: 0 };
    function pas(ts){
      if(!frappe){ return; }
      if(!t0){ t0 = ts; }
      var n = Math.min(txt.length, Math.floor((ts - t0) / 1000 * vit));
      el.textContent = txt.slice(0, n);
      if(n < txt.length){ frappe.raf = requestAnimationFrame(pas); } else { frappe = null; taireBouche(); }
    }
    frappe.raf = requestAnimationFrame(pas);
  }
  function finirFrappe(silence){
    if(!frappe){ return; }
    cancelAnimationFrame(frappe.raf);
    if(!silence){ frappe.el.textContent = frappe.txt; taireBouche(); }
    frappe = null;
  }
  function taireBouche(){ var el = document.querySelector('.sc-perso.parle'); if(el){ el.classList.add('muet'); } if(rel){ rel.muet(); } }

  /* ---------- Questions et choix ---------- */
  function brancherQuestion(e){
    var boutons = document.querySelectorAll('.sc-opt');
    function montrer(k){
      var o = e.options[k];
      boutons.forEach(function(b, j){
        b.disabled = true;
        if(e.t === 'choix'){ if(j === k){ b.classList.add('choisi'); } }
        else if(e.options[j].ok){ b.classList.add('ok'); }
        else if(j === k){ b.classList.add('ko'); }
      });
      if(e.t === 'choix'){
        return '<b>Conséquence. </b>' + esc(o.consequence || '') + (e.oeuvre ? '<div class="sc-oeuvre"><b>Dans l’œuvre : </b>' + esc(e.oeuvre) + '</div>' : '');
      }
      return '<b>' + (o.ok ? 'Juste. ' : 'Pas tout à fait. ') + '</b>' + esc(o.retour || e.explication || '');
    }
    boutons.forEach(function(b){
      b.onclick = function(){
        var k = +b.getAttribute('data-k'), o = e.options[k];
        var txt = montrer(k);
        if(e.t !== 'choix'){ effet(b, o.ok); }
        valider(e.t === 'choix' ? true : o.ok, k, txt, e.t === 'choix' ? 'neutre' : (o.ok ? '' : 'faux'));
        if(e.t === 'choix'){ afficherJauges(); }
      };
    });
    if(i in reponses){
      var t = montrer(reponses[i].k), o = e.options[reponses[i].k], r = $('retourQ');
      r.className = 'sc-retour-q' + (e.t === 'choix' ? ' neutre' : (o.ok ? '' : ' faux')); r.innerHTML = t;
    }
  }
  function afficherJauges(){
    var st = etat(i);
    jauges.forEach(function(j){
      var el = $('j-' + j.id); if(!el){ return; }
      var v = Math.round(st.j[j.id] || 0), b = el.querySelector('b');
      if(+b.textContent !== v){ el.classList.remove('bouge'); void el.offsetWidth; el.classList.add('bouge'); }
      b.textContent = v; el.querySelector('i').style.transform = 'scaleX(' + (v / 100) + ')';
    });
  }

  /* ---------- Ateliers ---------- */
  function fini(e){ return i in reponses; }
  var ATELIERS = {
    // Remettre dans l'ordre : e.items (ordre juste)
    ordre: function(e, z){
      var pris = [], essais = 0, items = e.items, tir = melange(items.map(function(_, k){ return k; }));
      if(fini(e)){ pris = items.map(function(_, k){ return k; }); }
      function rendre(etatCases){
        z.innerHTML = '<div class="sc-puces">' + tir.map(function(k){
            return '<button class="sc-puce' + (pris.indexOf(k) >= 0 ? ' prise' : '') + '" data-k="' + k + '">' + esc(items[k]) + '</button>'; }).join('') + '</div>'
          + '<div class="sc-frise">' + items.map(function(_, n){
            var k = pris[n];
            return '<div class="sc-case' + (k == null ? ' vide' : '') + (etatCases ? ' ' + etatCases[n] : '') + '" data-n="' + n + '">' + (k == null ? 'Touche une étiquette…' : esc(items[k])) + '</div>'; }).join('') + '</div>'
          + (fini(e) ? '' : '<div class="sc-actions"><button class="sc-mini or" id="aVerif">Vérifier</button><button class="sc-mini" id="aVider">Recommencer</button>' + (essais >= 2 ? '<button class="sc-mini" id="aSol">Voir la solution</button>' : '') + '</div>');
        z.querySelectorAll('.sc-puce').forEach(function(b){ b.onclick = function(){ if(pris.length < items.length){ pris.push(+b.getAttribute('data-k')); rendre(); } }; });
        z.querySelectorAll('.sc-case').forEach(function(c){ c.onclick = function(){ if(fini(e)){ return; } var n = +c.getAttribute('data-n'); if(pris[n] != null){ pris.splice(n, 1); rendre(); } }; });
        var v = $('aVerif');
        if(v){ v.onclick = function(){
          if(pris.length < items.length){ $('retourQ').className = 'sc-retour-q faux'; $('retourQ').innerHTML = '<b>Il manque des étapes. </b>Place toutes les étiquettes.'; return; }
          essais++;
          var etats = pris.map(function(k, n){ return k === n ? 'ok' : 'ko'; }), bons = etats.filter(function(s){ return s === 'ok'; }).length;
          if(bons === items.length){ rendre(etats); valider(essais === 1, 0, '<b>Bravo. </b>' + esc(e.bravo || 'L’ordre est juste.'), ''); }
          else { rendre(etats); $('retourQ').className = 'sc-retour-q faux'; $('retourQ').innerHTML = '<b>' + bons + ' / ' + items.length + ' bien placées. </b>Touche une case rouge pour la retirer, puis recommence.'; }
        }; }
        var vd = $('aVider'); if(vd){ vd.onclick = function(){ pris = []; rendre(); }; }
        var so = $('aSol'); if(so){ so.onclick = function(){ pris = items.map(function(_, k){ return k; }); rendre(items.map(function(){ return 'ok'; })); valider(false, 0, '<b>Solution. </b>' + esc(e.bravo || ''), 'neutre'); }; }
      }
      rendre(fini(e) ? items.map(function(){ return 'ok'; }) : null);
    },
    // Classer : e.cats [..], e.items [{txt, cat}]
    tri: function(e, z){
      var choix = {};
      if(fini(e)){ e.items.forEach(function(it, k){ choix[k] = it.cat; }); }
      function rendre(corr){
        z.innerHTML = '<div class="sc-tri">' + e.items.map(function(it, k){
            var c = corr ? (choix[k] === it.cat ? ' ok' : ' ko') : '';
            return '<div class="sc-tri-l' + c + '"><span>' + esc(it.txt) + '</span>' + e.cats.map(function(cat, n){
              return '<button class="sc-mini' + (choix[k] === n ? ' sel' : '') + '" data-k="' + k + '" data-n="' + n + '">' + esc(cat) + '</button>'; }).join('') + '</div>'; }).join('') + '</div>'
          + (fini(e) ? '' : '<div class="sc-actions"><button class="sc-mini or" id="aVerif">Vérifier</button></div>');
        z.querySelectorAll('.sc-tri-l .sc-mini').forEach(function(b){ b.onclick = function(){ if(fini(e)){ return; } choix[b.getAttribute('data-k')] = +b.getAttribute('data-n'); rendre(); }; });
        var v = $('aVerif');
        if(v){ v.onclick = function(){
          var n = Object.keys(choix).length, bons = e.items.filter(function(it, k){ return choix[k] === it.cat; }).length;
          if(n < e.items.length){ $('retourQ').className = 'sc-retour-q faux'; $('retourQ').innerHTML = '<b>Classe toutes les phrases. </b>'; return; }
          rendre(true);
          if(bons === e.items.length){ valider(!e._essai, 0, '<b>Bravo. </b>' + esc(e.bravo || ''), ''); }
          else { e._essai = true; $('retourQ').className = 'sc-retour-q faux'; $('retourQ').innerHTML = '<b>' + bons + ' / ' + e.items.length + '. </b>Corrige les lignes en rouge.'; }
        }; }
      }
      rendre(fini(e));
    },
    // Payer une somme : e.cible, e.pieces [valeurs], e.devise
    monnaie: function(e, z){
      var tas = [];
      function total(){ return tas.reduce(function(a, b){ return a + b; }, 0); }
      function rendre(){
        z.innerHTML = '<div class="sc-caisse"><span>' + esc(e.libelle || 'Tu donnes') + '</span><b>' + total() + ' ' + esc(e.devise || 'F') + '</b></div>'
          + '<div class="sc-pieces">' + e.pieces.map(function(v){ return '<button class="sc-piece' + (v >= 500 && e.billets ? ' billet' : '') + '" data-v="' + v + '" aria-label="' + v + '">' + v + '</button>'; }).join('') + '</div>'
          + '<div class="sc-plateau-pieces">' + tas.map(function(v){ return '<span>' + v + '</span>'; }).join('') + '</div>'
          + (fini(e) ? '' : '<div class="sc-actions"><button class="sc-mini or" id="aVerif">Payer</button><button class="sc-mini" id="aVider">Reprendre</button></div>');
        z.querySelectorAll('.sc-piece').forEach(function(b){ b.onclick = function(){ if(fini(e)){ return; } tas.push(+b.getAttribute('data-v')); rendre(); }; });
        var v = $('aVerif');
        if(v){ v.onclick = function(){
          var t = total();
          if(t === e.cible){ valider(!e._essai, 0, '<b>Exact. </b>' + esc(e.bravo || ''), ''); rendre(); }
          else { e._essai = true; $('retourQ').className = 'sc-retour-q faux'; $('retourQ').innerHTML = '<b>' + (t > e.cible ? 'Trop : ' : 'Pas assez : ') + t + ' ' + esc(e.devise || 'F') + '. </b>' + esc(e.aide || ''); }
        }; }
        var vd = $('aVider'); if(vd){ vd.onclick = function(){ tas = []; rendre(); }; }
      }
      if(fini(e)){ tas = [e.cible]; }
      rendre();
    },
    // Suivre un itinéraire : e.plan (lignes de texte : # mur, . couloir, B but, D départ, lettres = salles)
    chemin: function(e, z){
      function libCommande(t){ return String(t).replace(/[\u2190-\u21FF\u2794-\u27BF\u2B00-\u2BFF]\uFE0F?/g, '').trim(); }
      var P = e.plan, H = P.length, W = P[0].length, C = 40, x, y, dir = e.dir || 0; // 0 N, 1 E, 2 S, 3 O
      var bx, by, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
      P.forEach(function(l, r){ for(var c = 0; c < W; c++){ if(l[c] === 'D'){ x = c; y = r; } if(l[c] === 'B'){ bx = c; by = r; } } });
      var x0 = x, y0 = y, d0 = dir;
      // Une lettre étiquetée (hors D et B) est une salle : on ne la traverse pas.
      function salle(ch){ return ch !== 'B' && ch !== 'D' && !!(e.etiquettes && e.etiquettes[ch]); }
      function libre(c, r){ return r >= 0 && r < H && c >= 0 && c < W && P[r][c] !== '#' && !salle(P[r][c]); }
      function dessin(){
        var s = '<svg class="sc-carte" viewBox="0 0 ' + (W * C) + ' ' + (H * C) + '" role="img" aria-label="Plan">', vu = {};
        P.forEach(function(l, r){ for(var c = 0; c < W; c++){
          var ch = l[c], X = c * C, Y = r * C;
          if(ch === '#'){ s += '<rect x="' + X + '" y="' + Y + '" width="' + C + '" height="' + C + '" fill="#142554"/>'; }
          else if(salle(ch)){ s += '<rect x="' + X + '" y="' + Y + '" width="' + C + '" height="' + C + '" fill="#4C6FBF"/>'; }
          else { s += '<rect x="' + X + '" y="' + Y + '" width="' + C + '" height="' + C + '" fill="' + (ch === 'B' ? '#FFC93C' : '#F4F6FB') + '" stroke="#DDE3EF"/>'; }
        } });
        P.forEach(function(l, r){ for(var c = 0; c < W; c++){
          var ch = l[c];
          if(e.etiquettes && e.etiquettes[ch] && !vu[ch]){
            vu[ch] = 1;
            var n = 1; while(c + n < W && l[c + n] === ch){ n++; }
            s += '<text x="' + ((c + n / 2) * C) + '" y="' + (r * C + C / 2 + 4) + '" text-anchor="middle" font-size="10" font-weight="700" fill="' + (salle(ch) ? '#fff' : '#142554') + '">' + esc(e.etiquettes[ch]) + '</text>';
          }
        } });
        s += '<g class="pion" id="pion" style="transform:translate(' + (x * C + C / 2) + 'px,' + (y * C + C / 2) + 'px)"><g id="pionR" style="transform:rotate(' + (dir * 90) + 'deg);transition:transform .35s"><circle r="13" fill="#C2551F" stroke="#fff" stroke-width="3"/><path d="M0 -9 L6 3 L-6 3 Z" fill="#fff"/></g></g></svg>';
        return s;
      }
      function rendre(){
        z.innerHTML = dessin() + (fini(e) ? '' : '<div class="sc-actions">' + e.commandes.map(function(c, k){ return '<button class="sc-mini' + (k === 0 ? ' or' : '') + '" data-a="' + c.act + '">' + ico({ avance: 'haut', gauche: 'gauche', droite: 'droite' }[c.act]) + esc(libCommande(c.lib)) + '</button>'; }).join('') + '<button class="sc-mini" id="aVider">' + ico('rejouer') + 'Départ</button></div>');
        z.querySelectorAll('[data-a]').forEach(function(b){ b.onclick = function(){ agir(b.getAttribute('data-a')); }; });
        var vd = $('aVider'); if(vd){ vd.onclick = function(){ x = x0; y = y0; dir = d0; e._essai = true; rendre(); }; }
      }
      function agir(a){
        if(a === 'gauche'){ dir = (dir + 3) % 4; }
        else if(a === 'droite'){ dir = (dir + 1) % 4; }
        else if(a === 'avance'){
          var nx = x + DX[dir], ny = y + DY[dir];
          if(libre(nx, ny)){ x = nx; y = ny; } else { $('retourQ').className = 'sc-retour-q faux'; $('retourQ').innerHTML = '<b>' + esc(e.mur || 'Un mur !') + '</b>'; }
        }
        $('pion').style.transform = 'translate(' + (x * C + C / 2) + 'px,' + (y * C + C / 2) + 'px)';
        $('pionR').style.transform = 'rotate(' + (dir * 90) + 'deg)';
        if(x === bx && y === by){ valider(!e._essai, 0, '<b>' + esc(e.bravo || 'Arrivé !') + '</b>', ''); setTimeout(rendre, 500); }
      }
      if(fini(e)){ x = bx; y = by; }
      rendre();
    },
    // Voter : e.options, e.classe (voix des autres)
    vote: function(e, z){
      function rendre(k){
        var voix = e.classe.slice(); if(k != null){ voix[k]++; }
        var tot = voix.reduce(function(a, b){ return a + b; }, 0), max = Math.max.apply(null, voix);
        z.innerHTML = '<div class="sc-options">' + e.options.map(function(o, n){ return '<button class="sc-opt' + (k === n ? ' choisi' : '') + '" data-k="' + n + '"' + (k != null ? ' disabled' : '') + '>' + esc(o) + '</button>'; }).join('') + '</div>'
          + (k != null ? '<div class="sc-urne">' + e.options.map(function(o, n){ return '<div class="sc-urne-l">' + esc(o) + ' — <b>' + voix[n] + ' voix</b>' + (voix[n] === max ? ' ' + ico('fier') : '') + '<div class="sc-urne-t"><i data-v="' + (voix[n] / tot) + '"></i></div></div>'; }).join('') + '</div>' : '');
        z.querySelectorAll('.sc-opt').forEach(function(b){ b.onclick = function(){ var n = +b.getAttribute('data-k'); rendre(n); valider(true, n, '<b>Résultat. </b>' + esc(e.bilan || ''), 'neutre'); }; });
        requestAnimationFrame(function(){ requestAnimationFrame(function(){ z.querySelectorAll('.sc-urne-t i').forEach(function(b){ b.style.transform = 'scaleX(' + b.getAttribute('data-v') + ')'; }); }); });
      }
      rendre(fini(e) ? reponses[i].k : null);
    },
    // Balance d'arguments : e.cotes [g, d], e.args [{txt, cote, poids}]
    balance: function(e, z){
      var pose = {};
      if(fini(e)){ e.args.forEach(function(a, k){ pose[k] = a.cote; }); }
      function poids(c){ var s = 0; e.args.forEach(function(a, k){ if(pose[k] === c){ s += (a.poids || 1); } }); return s; }
      function rendre(corr){
        var g = poids(0), d = poids(1), ang = Math.max(-14, Math.min(14, (d - g) * 4));
        var rad = ang * Math.PI / 180, dyG = -Math.sin(rad) * 150, dyD = Math.sin(rad) * 150;
        z.innerHTML = '<svg class="sc-balance" viewBox="0 0 440 200" aria-hidden="true">'
          + '<rect x="212" y="60" width="16" height="120" rx="4" fill="#142554"/><rect x="160" y="176" width="120" height="12" rx="6" fill="#142554"/>'
          + '<g class="fleau" style="transform:rotate(' + ang + 'deg)"><rect x="60" y="55" width="320" height="10" rx="5" fill="#C9982E"/></g>'
          + '<circle cx="220" cy="60" r="10" fill="#FFC93C"/>'
          + '<g class="plat" style="transform:translateY(' + dyG + 'px)"><path d="M70 64 L50 120 M70 64 L90 120" stroke="#8a7a50" stroke-width="2"/><path d="M36 120 L104 120 Q70 150 36 120 Z" fill="#FFC93C"/><text x="70" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">' + esc(e.cotes[0]) + ' · ' + g + '</text></g>'
          + '<g class="plat" style="transform:translateY(' + dyD + 'px)"><path d="M370 64 L350 120 M370 64 L390 120" stroke="#8a7a50" stroke-width="2"/><path d="M336 120 L404 120 Q370 150 336 120 Z" fill="#FFC93C"/><text x="370" y="168" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">' + esc(e.cotes[1]) + ' · ' + d + '</text></g>'
          + '</svg><div class="sc-tri">' + e.args.map(function(a, k){
            var c = corr ? (pose[k] === a.cote ? ' ok' : ' ko') : '';
            return '<div class="sc-tri-l' + c + '"><span>' + esc(a.txt) + '</span>' + e.cotes.map(function(cote, n){ return '<button class="sc-mini' + (pose[k] === n ? ' sel' : '') + '" data-k="' + k + '" data-n="' + n + '">' + esc(cote) + '</button>'; }).join('') + '</div>'; }).join('') + '</div>'
          + (fini(e) ? '' : '<div class="sc-actions"><button class="sc-mini or" id="aVerif">Vérifier</button></div>');
        z.querySelectorAll('.sc-tri-l .sc-mini').forEach(function(b){ b.onclick = function(){ if(fini(e)){ return; } pose[b.getAttribute('data-k')] = +b.getAttribute('data-n'); rendre(); }; });
        var v = $('aVerif');
        if(v){ v.onclick = function(){
          if(Object.keys(pose).length < e.args.length){ $('retourQ').className = 'sc-retour-q faux'; $('retourQ').innerHTML = '<b>Place tous les arguments sur la balance.</b>'; return; }
          var bons = e.args.filter(function(a, k){ return pose[k] === a.cote; }).length;
          rendre(true);
          if(bons === e.args.length){ valider(!e._essai, 0, '<b>Bravo. </b>' + esc(e.bravo || ''), ''); }
          else { e._essai = true; $('retourQ').className = 'sc-retour-q faux'; $('retourQ').innerHTML = '<b>' + bons + ' / ' + e.args.length + '. </b>Corrige les lignes en rouge.'; }
        }; }
      }
      rendre(fini(e));
    }
  };

  // Scènes de langue : prononciation (pinyin, translittération) et traduction repliée, pour chercher le sens avant de le lire
  function langues(e){
    return (e.pron ? '<div class="sc-pron">' + esc(e.pron) + '</div>' : '')
      + (e.trad ? '<details class="sc-trad"><summary>Traduction</summary><p>' + esc(e.trad) + '</p></details>' : '');
  }

  /* ---------- Voix et défilement ---------- */
  /* Voix alternées : chaque personnage reçoit sa voix, déduite de son allure (femme ou homme, aîné, élève),
     et sa hauteur propre, pour rester reconnaissable même quand l'appareil n'a qu'une voix installée.
     p.voix = 'f' | 'h' et p.age = 'jeune' | 'adulte' | 'aine' forcent le choix. Le récit a sa voix à lui. */
  var VOIX_F = /hortense|julie|denise|eloise|brigitte|coralie|jacqueline|josephine|amelie|amélie|sylvie|vivienne|celeste|céleste|yvette|ariane|charline|audrey|aurelie|aurélie|marie|virginie|zira|hazel|susan|sonia|libby|maisie|mia|aria|jenny|samantha|karen|serena|emma|ava|hedda|katja|amala|seraphina|helena|laura|elvira|sabina|paulina|monica|female|femme|woman/i;
  var VOIX_H = /paul|henri|claude|remy|rémy|jerome|jérôme|alain|yves|antoine|fabrice|maurice|gerard|gérard|guillaume|nicolas|mathieu|david|mark|george|ryan|guy|thomas|daniel|alex|stefan|conrad|killian|pablo|alvaro|álvaro|raul|raúl|jorge|\bmale|homme|\bman\b/i;
  var voixAttrib = {}, tourVoix = 0;
  function profilVoix(p){
    var L = p.look || {}, g = p.voix === 'f' || p.voix === 'h' ? p.voix : null;
    if(!g){
      g = /^(La |Mme|Madame|Mère|Grand-mère|Tante|Reine|Princesse|Sœur|Mademoiselle|Mlle|Frau)/i.test(p.nom || '')
        || L.tenue === 'robe' || L.tenue === 'jupe' || /^(chignon|tresses|queue)$/.test(L.cheveux || '') || /^(foulard|voile)$/.test(L.coiffe || '') ? 'f' : 'h';
    }
    var age = p.age || (L.vieux ? 'aine' : (L.metier === 'eleve' || /élève|lycéen|apprenti|jeunes filles|frérot|\b1\d ans\b/i.test(p.nom || '')) ? 'jeune' : 'adulte');
    return { g: g, age: age };
  }
  function voixDispo(lang){
    var pre = String(lang).slice(0, 2).toLowerCase();
    return speechSynthesis.getVoices().filter(function(v){ return String(v.lang).toLowerCase().replace('_', '-').indexOf(pre) === 0; });
  }
  function reglerVoix(cle, p, lang){
    // une attribution par personnage et par langue, stable pendant toute la scène
    var k = cle + '|' + lang;
    if(voixAttrib[k]){ return voixAttrib[k]; }
    var toutes = voixDispo(lang);
    var r = { voix: null, pitch: 1, rate: S.debit || 0.95 };
    if(cle === '_recit'){
      // le récit : une voix posée, de préférence une que les personnages n'utilisent pas
      r.voix = toutes.filter(function(v){ return !VOIX_F.test(v.name) && VOIX_H.test(v.name); })[0] || toutes[0] || null;
      r.pitch = 0.95; r.rate = (S.debit || 0.95) - 0.03;
    } else {
      var pr = profilVoix(p), rang = ordre.indexOf(cle);
      var meme = toutes.filter(function(v){ return pr.g === 'f' ? VOIX_F.test(v.name) : VOIX_H.test(v.name); });
      var pool = meme.length ? meme : toutes;
      // deux personnages du même genre prennent deux voix différentes quand l'appareil en a plusieurs
      var memesAvant = ordre.slice(0, Math.max(rang, 0)).filter(function(c){ return profilVoix(persos[c]).g === pr.g; }).length;
      r.voix = pool.length ? pool[memesAvant % pool.length] : null;
      var base = pr.g === 'f' ? (meme.length ? 1.05 : 1.3) : (meme.length ? 0.95 : 0.75);
      if(pr.age === 'aine'){ base -= 0.12; r.rate -= 0.07; }
      if(pr.age === 'jeune'){ base += 0.15; r.rate += 0.05; }
      // un léger écart propre à chacun : deux voix identiques restent distinctes à l'oreille
      base += ((memesAvant % 3) - 1) * 0.08;
      r.pitch = Math.max(0.4, Math.min(1.8, base));
    }
    voixAttrib[k] = r;
    return r;
  }
  if('speechSynthesis' in window && speechSynthesis.addEventListener){
    speechSynthesis.addEventListener('voiceschanged', function(){ voixAttrib = {}; });
  }
  function parler(e){
    if(!voix || !e || !('speechSynthesis' in window)){ return; }
    var t = e.t === 'question' || e.t === 'choix' ? e.q : (e.t === 'atelier' ? e.consigne : e.txt);
    if(!t){ return; }
    var u = new SpeechSynthesisUtterance(t);
    var parole = e.t === 'dit' && e.qui && persos[e.qui];
    u.lang = (e.t === 'question' || e.t === 'choix' || e.t === 'atelier' || e.t === 'remarque') ? (S.langueConsignes || 'fr-FR')
      : e.t === 'recit' ? (S.langueRecit || S.langue || 'fr-FR')
      : ((e.qui && persos[e.qui] && persos[e.qui].langue) || S.langue || 'fr-FR');
    var r = reglerVoix(parole ? e.qui : '_recit', parole ? persos[e.qui] : null, u.lang);
    if(r.voix){ u.voice = r.voix; }
    u.pitch = r.pitch; u.rate = r.rate;
    var tour = ++tourVoix, etape = i;
    // en défilement automatique, on passe à la suite à la fin de la réplique, pas au bout d'un minuteur
    u.onend = function(){ if(tour === tourVoix && auto && etape === i){ clearTimeout(minuterie); minuterie = setTimeout(function(){ if(auto && etape === i && !bloque()){ suivant(); } }, 700); } };
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }
  function taire(){ tourVoix++; if('speechSynthesis' in window){ speechSynthesis.cancel(); } }
  /* La scène attend quand l'élève regarde ailleurs : autre onglet, fenêtre ouverte, laboratoire,
     ou page descendue sous la scène (lecture du texte intégral). */
  function ailleurs(){
    if(document.hidden || $('vueScene').hidden || !$('modal').hidden){ return true; }
    if(document.querySelector('#bulle .sc-trad[open]')){ return true; } // il lit la traduction
    var c = document.querySelector('.sc-scene').getBoundingClientRect(); return c.bottom < 0 || c.top > window.innerHeight;
  }
  /* Temps de lecture de ce qui est affiché : texte, traduction, source, retour de la réponse.
     Le chinois n'a pas d'espaces : deux signes comptent pour un mot. */
  function motsVisibles(){
    var e = etapes[i], r = $('retourQ'), t = i in reponses && r && r.textContent ? r.textContent
      : (e.txt || e.q || '') + ' ' + [].map.call($('bulle').querySelectorAll('.sc-h3, .sc-cite, .sc-pron'), function(x){ return x.textContent; }).join(' ');
    var cjk = (t.match(/[\u3400-\u9fff]/g) || []).length;
    return t.replace(/[\u3400-\u9fff]/g, ' ').split(/\s+/).filter(Boolean).length + cjk / 2;
  }
  function avancer(){
    if(!auto){ return; }
    if(ailleurs()){ minuterie = setTimeout(function(){ if(ailleurs()){ avancer(); } else { planifier(); } }, 600); return; }
    if(frappe){ finirFrappe(); planifier(); return; }
    suivant();
  }
  function planifier(){
    clearTimeout(minuterie);
    if(bloque()){ return; }
    var e = etapes[i], mots = motsVisibles(), aToi = role && e.qui === role;
    var lu = voix && 'speechSynthesis' in window && !aToi;
    // voix active : la fin de la réplique fait avancer ; ce minuteur long n'est qu'un filet si elle ne se signale pas
    minuterie = setTimeout(avancer, lu ? Math.max(9000, mots * 900) : Math.max(3200, 1200 + mots * (aToi ? 600 : 400)));
  }

  /* ---------- Fin de l'extrait : ce que le pack ouvre ---------- */
  function montrerOffre(){
    taire(); clearTimeout(minuterie); auto = false; majAuto();
    var V = S.verrou, R = V.refus || {}, bl = $('bilan'), cl = (V.l[0] || [''])[0], seqs = [];
    try{ var ma = (JSON.parse(localStorage.getItem('vrt_app_classe') || '""') || '').toLowerCase().replace(' ', '-'); V.l.forEach(function(x){ if(x[0] === ma){ cl = ma; } }); }catch(e){}
    V.l.forEach(function(x){ if(x[0] === cl){ seqs = x[1]; } });
    if(R.raison === 'sequence' && R.sequences){ seqs = R.sequences; }
    var nom = function(c){ return c.replace(/-([a-d])$/, function(_, l){ return ' ' + l.toUpperCase(); }).replace('tle', 'Tle'); };
    var pack = seqs.length ? 'pack Séquence ' + seqs[0] : 'pack de ta séquence';
    var dit = {
      sequence: 'Ton pack ouvre une autre séquence. Celle-ci s’ouvre avec le ' + pack + '.',
      classe_hors_formule: 'Cette scène est au programme d’une autre classe que celle de ta formule.',
      matiere_hors_formule: 'Cette scène appartient à une matière que ta formule n’ouvre pas.',
      reseau: 'La connexion a manqué. Recharge la page pour continuer.',
      identifiants: 'Identifiant ou mot de passe incorrect. Vérifie-les puis réessaie.',
      debit: 'Trop de demandes en même temps. Réessaie dans une minute.', ferme: 'Les scènes vivantes reviennent très vite.'
    }[R.raison] || 'La suite s’ouvre avec le ' + pack + (cl ? ' de ' + nom(cl) : '') + ', en même temps que les leçons et les labos 3D de la séquence.';
    var h = '<h2>La suite est pour les abonnés</h2><p class="sc-objectif">Il reste ' + (V.n - etapes.length) + ' étapes' + (V.quiz ? ', un quiz de ' + V.quiz + ' questions' : '') + ' et le bilan à garder. ' + esc(dit) + '</p>';
    if(R.raison === 'classe_a_choisir'){
      h = '<h2>Ta formule ouvre cette scène</h2><p class="sc-objectif">Elle prend la place d’une classe dans ta formule. Choisis la tienne.</p><div class="sc-cmd">'
        + R.classes.map(function(c){ return '<button class="sc-btn principal" data-classe="' + esc(c) + '">' + esc(nom(c)) + '</button>'; }).join('') + '</div>';
    } else {
      h += '<div class="sc-cmd" style="margin-top:12px"><a class="sc-btn principal" href="/app.html#' + (seqs.length ? 'abonnement?plan=pack_seq' + seqs[0] : 'tarifs') + '" style="text-decoration:none">' + (seqs.length ? 'Prendre le pack Séquence ' + seqs[0] : 'Voir les packs') + ico('droite') + '</a><a class="sc-btn" href="index.html" style="text-decoration:none">Scènes gratuites</a></div>';
      if(!jeton() || R.raison === 'connexion' || R.raison === 'identifiants'){
        h += '<details class="sc-cx"' + (R.raison === 'identifiants' ? ' open' : '') + '><summary>Déjà abonné ? Je me connecte</summary><form id="scCx"><label>Identifiant<input name="login" autocomplete="username" required></label>'
          + '<label>Mot de passe<input name="password" type="password" autocomplete="current-password" required></label><button class="sc-btn principal">Ouvrir la scène</button></form></details>';
      }
    }
    h += '<p class="sc-note-enr" id="scMsg" role="status"></p>';
    bl.innerHTML = h; bl.hidden = false; bl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var suite = function(corps){
      $('scMsg').textContent = 'Un instant…';
      demanderSuite(corps).then(function(j){
        if(j.ok && j.scene){ window.location.reload(); return; }
        V.refus = j; montrerOffre();
      }).catch(function(){ $('scMsg').textContent = 'La connexion a manqué. Réessaie.'; });
    };
    [].forEach.call(bl.querySelectorAll('[data-classe]'), function(b){ b.onclick = function(){ suite({ token: jeton(), retenir: 1, classe: b.getAttribute('data-classe') }); }; });
    var f = $('scCx'); if(f){ f.onsubmit = function(ev){ ev.preventDefault(); suite({ login: f.login.value.trim(), password: f.password.value }); }; }
  }

  /* ---------- Bilan ---------- */
  function montrerBilan(){
    if(S.verrou){ return montrerOffre(); }
    taire(); clearTimeout(minuterie); auto = false; majAuto();
    var notes = etapes.map(function(e, k){ return (e.t === 'question' || (e.t === 'atelier' && e.mode !== 'vote')) ? k : -1; }).filter(function(k){ return k >= 0; });
    var bons = notes.filter(function(k){ return reponses[k] && reponses[k].ok; }).length;
    var pct = notes.length ? Math.round(bons / notes.length * 100) : 100;
    var titre = pct >= 85 ? 'Lecteur d’or' : pct >= 60 ? 'Lecteur attentif' : 'En chemin';
    var B = S.bilan || {};
    var h = '<h2>Bilan de la scène</h2>'
      + (notes.length ? '<div class="sc-medaille"><div class="rond">' + pct + '%</div><p><b>' + titre + '</b><br>' + bons + ' réussite' + (bons > 1 ? 's' : '') + ' du premier coup sur ' + notes.length + ' arrêts sur image et ateliers.</p></div>' : '')
      + (B.retenir && B.retenir.length ? '<h3 class="sc-h3">À retenir</h3><ul class="sc-puces-c">' + B.retenir.map(function(r){ return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' : '')
      + (S.fiche && S.fiche.accroche ? '<div class="sc-suite"><h3 class="sc-h3">La suite est dans le livre</h3><p>' + esc(S.fiche.accroche) + '</p>'
          + '<button class="sc-btn" id="bVersOeuvre">' + ico('livre') + 'Découvrir l’œuvre</button></div>' : '')
      + suitePaire()
      + (B.ecrire ? '<h3 class="sc-h3">À toi d’écrire</h3><p class="sc-objectif">' + esc(B.ecrire) + '</p>'
          + '<textarea id="redac" placeholder="Écris ici. Ton texte reste sur cet appareil."></textarea><div class="sc-note-enr" id="noteEnr"></div>' : '')
      + '<div class="sc-cmd" style="margin-top:12px"><button class="sc-btn" id="bRejouer">' + ico('rejouer') + 'Rejouer</button>'
      + '<a class="sc-btn principal" href="index.html" style="text-decoration:none">Autres scènes' + ico('droite') + '</a></div>';
    var bl = $('bilan');
    bl.innerHTML = h; bl.hidden = false;
    bl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    afficherPrix();
    if($('bVersOeuvre')){ $('bVersOeuvre').onclick = function(){ var o = document.querySelector('.sc-onglet[data-vue=oeuvre]'); if(o){ o.click(); window.scrollTo({ top: 0, behavior: 'smooth' }); } }; }
    $('bRejouer').onclick = function(){ reponses = {}; etapes.forEach(function(e){ delete e._essai; }); presentsAvant = {}; auto = veutAuto(); majAuto(); aller(0); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    var ta = $('redac');
    if(ta){
      ta.value = lire(cle()) || '';
      var t;
      ta.oninput = function(){
        clearTimeout(t);
        t = setTimeout(function(){ $('noteEnr').textContent = ecrire(cle(), ta.value) ? 'Enregistré sur cet appareil.' : 'Impossible d’enregistrer ici : copie ton texte avant de quitter.'; }, 500);
      };
    }
  }

  /* ---------- Laboratoire (simulation libre) ----------
   * S.labo = { titre, intro, persos:[clés], curseurs:[{id, nom, val, bas, haut, lecture:{bas, milieu, haut}}],
   *   scenarios:[{nom, icone, valeurs}] (le premier = « comme dans l'œuvre »),
   *   liens:[{a, b, type, lib, base, poids:{id: coef}}],
   *   issue: function(v) → {niveau:'ok'|'moyen'|'ko', badge, recit, apres, themes:[…]} } */
  var COUL_LIEN = { confiance:'#D99A00', amour:'#D6336C', conflit:'#D43F2E', domination:'#7B5CD6', alliance:'#1F9D5B', peur:'#E07B39' };

  /* ---------- « Pour aller plus loin » : une ressource gratuite, une payante ----------
     S.suite = { gratuit: { lib, txt, href }, payant: { lib, txt, href } } (facultatif).
     Par défaut : œuvre → corrigés en accès libre + cahier de l'œuvre ; autre matière → parcours + abonnement.
     Le prix n'est jamais écrit ici : il est lu au catalogue du serveur, celui que l'encaissement applique. */
  function suitePaire(){
    var su = S.suite || {}, F = S.fiche || {};
    var g = su.gratuit || (S.oeuvre
      ? { lib: 'Les corrigés des cahiers', txt: 'Des milliers d’exercices de français corrigés, séquence par séquence.', href: '../corriges/' }
      : { lib: 'Mon parcours', txt: 'Calcule ta moyenne et prépare ton orientation, du BEPC au BAC.', href: '../parcours/' });
    var p = su.payant || (F.cahier
      ? { lib: F.cahier.lib, txt: 'Toute l’œuvre étudiée : lectures suivies, exercices, cartes mentales. Tu écris dedans, ton enseignant lit ta copie.', href: F.cahier.href }
      : { lib: 'L’abonnement VÉRITAS', txt: 'Épreuves corrigées de ta classe et Prof. Ambassa, l’IA qui explique chaque erreur.', href: '../app.html#tarifs' });
    function carte(r, payant){
      return '<a class="sc-res' + (payant ? ' payant' : '') + '" href="' + esc(r.href) + '">'
        + '<span class="sc-res-badge">' + (payant ? ico('cle') + '<span class="sc-res-prix">Payant</span>' : ico('porte') + 'Gratuit') + '</span>'
        + '<b>' + esc(r.lib) + '</b><span>' + esc(r.txt) + '</span>'
        + '<em>' + (payant ? 'Débloquer' : 'Ouvrir') + ico('droite') + '</em></a>';
    }
    return '<div class="sc-plus"><h3 class="sc-h3">Pour aller plus loin</h3>'
      + '<p class="sc-plus-acc">Cette scène est offerte. La suite se joue dans l’application : une ressource libre pour t’entraîner, une autre pour aller jusqu’au bout.</p>'
      + '<div class="sc-res-paire">' + carte(g, false) + carte(p, true) + '</div></div>';
  }
  var prixLu = null;
  function afficherPrix(){
    var lien = document.querySelector('.sc-res.payant'), m = lien && lien.getAttribute('href').match(/livrets\/(oeuvres?-[a-z0-9-]+)\.html/);
    if(!m){ return; }
    var poser = function(px){ document.querySelectorAll('.sc-res.payant .sc-res-prix').forEach(function(s){ s.textContent = px.toLocaleString('fr-FR') + ' F'; }); };
    if(prixLu){ return poser(prixLu); }
    fetch('/api/livret.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{"action":"catalogue"}', cache: 'no-store' })
      .then(function(r){ return r.ok ? r.json() : null; })
      .then(function(j){
        var o = j && j.ok && Array.isArray(j.ouvrages) && j.ouvrages.filter(function(x){ return String(x.slug) === m[1]; })[0];
        var px = o && parseInt(o.prix, 10);
        if(px > 0){ prixLu = px; poser(px); }
      })
      .catch(function(){});
  }
  /* ---------- Onglet « L’œuvre » ----------
     S.fiche = { resume, personnages: [{ nom, role, cle? }], reperes: [..], themes: [..], cahier: { lib, href } }
     Un personnage qui porte « cle » reprend l’avatar de la distribution de la scène. */
  function ficheOeuvre(){
    var F = S.fiche, z = $('vueOeuvre');
    if(!F || z.getAttribute('data-fait')){ return; }
    var gens = (F.personnages || []).map(function(g, k){
      var p = g.cle && persos[g.cle];
      var vis = p && (p.look || p.groupe) ? iso(Object.assign({}, p, { _k: 'f' + k })) : '<span class="sc-init" style="background:' + esc((p && p.couleur) || '#1E499B') + '">' + esc(initiales(g.nom)) + '</span>';
      return '<li class="sc-f-perso"><div class="sc-f-av" aria-hidden="true">' + vis + '</div><div><b>' + esc(g.nom) + '</b><span>' + esc(g.role) + '</span></div></li>';
    }).join('');
    z.innerHTML = '<h2 class="sc-f-titre">' + esc(S.oeuvre || S.titre) + (S.auteur ? ' <small>' + esc(S.auteur) + '</small>' : '') + '</h2>'
      + (F.accroche ? '<p class="sc-f-accroche">' + ico('aide') + '<span>' + esc(F.accroche) + '</span></p>' : '')
      + (F.resume ? '<h3 class="sc-h3">En quelques mots</h3><p class="sc-objectif">' + esc(F.resume) + '</p>' : '')
      + (gens ? '<h3 class="sc-h3">Les personnages</h3><ul class="sc-f-gens">' + gens + '</ul>' : '')
      + (F.aLire && F.aLire.length ? '<h3 class="sc-h3">À ne pas manquer en lisant</h3><ul class="sc-f-alire">' + F.aLire.map(function(a){ return '<li><b>' + esc(a.ou) + '</b><span>' + esc(a.pourquoi) + '</span></li>'; }).join('') + '</ul>' : '')
      + (F.siTuAimes ? '<p class="sc-f-aimes"><b>Si tu aimes…</b> ' + esc(F.siTuAimes) + '</p>' : '')
      + (F.reperes && F.reperes.length ? '<h3 class="sc-h3">Repères</h3><ul class="sc-f-liste sc-puces-c">' + F.reperes.map(function(r){ return '<li>' + esc(r) + '</li>'; }).join('') + '</ul>' : '')
      + (F.themes && F.themes.length ? '<h3 class="sc-h3">Thèmes</h3><div class="sc-f-themes">' + F.themes.map(function(t){ return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' : '')
      + suitePaire();
    z.setAttribute('data-fait', '1');
    afficherPrix();
  }

  var LABO = {
    v: null, cote: false, pret: false,
    ouvrir: function(){
      var L = S.labo; if(!L){ return; }
      if(!this.pret){ this.v = this.depart(); this.construire(); this.pret = true; }
      this.maj();
    },
    depart: function(){ var v = {}; S.labo.curseurs.forEach(function(c){ v[c.id] = c.val; }); return v; },
    construire: function(){
      var L = S.labo, self = this;
      var keys = L.persos || ordre;
      $('vueLabo').innerHTML =
        '<div class="sc-labo-tete"><h2>' + esc(L.titre || 'Laboratoire des personnages') + '</h2><p>' + esc(L.intro || '') + '</p>'
        + '<ol class="sc-etapes-l"><li>Choisis un scénario</li><li>Bouge les curseurs</li><li>Lis ce qui change dans l’histoire</li></ol>'
        + '<div class="sc-scenarios">' + (L.scenarios || []).map(function(s, k){ return '<button class="sc-scen" data-k="' + k + '">' + (s.icone ? ico(s.icone) : '') + esc(s.nom) + '</button>'; }).join('') + '</div></div>'
        + '<div class="sc-labo-grille">'
        +   '<div class="sc-l-col"><h3 class="sc-h3">Réglages <button class="sc-lien" id="lReset">' + ico('rejouer') + 'Réinitialiser</button></h3>'
        +     L.curseurs.map(function(c){
                return '<div class="sc-curseur"><div class="sc-c-l"><b>' + esc(c.nom) + '</b><output id="o-' + esc(c.id) + '"></output></div>'
                  + '<input type="range" min="0" max="100" step="1" id="r-' + esc(c.id) + '" aria-label="' + esc(c.nom) + '">'
                  + '<div class="sc-c-b"><span>' + esc(c.bas || '') + '</span><span>' + esc(c.haut || '') + '</span></div></div>';
              }).join('')
        +   '</div>'
        +   '<div class="sc-l-col sc-l-centre"><div class="sc-l-badge" id="lBadge"></div>'
        +     '<svg class="sc-reseau" id="lRes" viewBox="0 0 420 330" role="img" aria-label="Réseau des personnages"></svg>'
        +     '<div class="sc-legende">' + Object.keys(COUL_LIEN).filter(function(t){ return (L.liens || []).some(function(l){ return l.type === t; }); }).map(function(t){ return '<span><i style="background:' + COUL_LIEN[t] + '"></i>' + esc({ confiance:'confiance', amour:'amour', conflit:'conflit', domination:'domination', alliance:'alliance', peur:'peur' }[t]) + '</span>'; }).join('') + '</div>'
        +     '<button class="sc-mini" id="lCote" aria-pressed="false">' + ico('comparer') + 'Côte à côte avec l’œuvre</button><div id="lCoteZ"></div>'
        +   '</div>'
        +   '<div class="sc-l-col"><h3 class="sc-h3">Ce qui se passe</h3><div id="lIssue"></div><h3 class="sc-h3">Lecture des réglages</h3><div id="lLect"></div><h3 class="sc-h3">Et après ?</h3><p class="sc-l-apres" id="lApres"></p></div>'
        + '</div>';
      // positions des personnages sur une ellipse
      var n = keys.length, svgP = '';
      this.pos = {};
      keys.forEach(function(k, j){
        var ang = -Math.PI / 2 + j * 2 * Math.PI / n;
        self.pos[k] = { x: 210 + Math.cos(ang) * 150, y: 165 + Math.sin(ang) * 115 };
      });
      var liens = (L.liens || []).map(function(l, j){
        var a = self.pos[l.a], b = self.pos[l.b]; if(!a || !b){ return ''; }
        return '<line id="lk' + j + '" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + COUL_LIEN[l.type || 'confiance'] + '" stroke-linecap="round"/>'
          + '<text id="lt' + j + '" x="' + ((a.x + b.x) / 2) + '" y="' + ((a.y + b.y) / 2 - 6) + '" text-anchor="middle" class="sc-l-lib">' + esc(l.lib || '') + '</text>';
      }).join('');
      keys.forEach(function(k){
        var p = persos[k], q = self.pos[k]; if(!p){ return; }
        svgP += '<g class="sc-noeud" id="nd-' + esc(k) + '" style="transform:translate(' + q.x + 'px,' + q.y + 'px)"><circle r="33" fill="' + esc(p.couleur || '#1E499B') + '"/>'
          + (p.look || p.groupe ? avatar(Object.assign({}, p, { _k: 'l' + k })).replace('<svg ', '<svg x="-31" y="-31" width="62" height="62" ')
              : '<text y="8" text-anchor="middle" class="sc-l-init">' + esc(p.init || initiales(p.nom)) + '</text>')
          + '<text y="50" text-anchor="middle" class="sc-l-nom">' + esc(p.nom.split(',')[0]) + '</text></g>';
      });
      $('lRes').innerHTML = liens + svgP;
      L.curseurs.forEach(function(c){
        var r = $('r-' + c.id);
        r.oninput = function(){ self.jeton = null; self.v[c.id] = +r.value; self.marquerScen(-1); self.maj(); };
      });
      document.querySelectorAll('.sc-scen').forEach(function(b){
        b.onclick = function(){ var s = L.scenarios[+b.getAttribute('data-k')], cible = self.depart(); /* chaque scénario repart des réglages de départ */ for(var id in s.valeurs){ cible[id] = s.valeurs[id]; } self.marquerScen(+b.getAttribute('data-k')); self.glisser(cible); };
      });
      $('lReset').onclick = function(){ self.marquerScen(-1); self.glisser(self.depart()); };
      $('lCote').onclick = function(){ self.cote = !self.cote; marquer(this, self.cote); self.maj(); };
    },
    /* Les curseurs et les liens du réseau glissent vers les nouveaux réglages (0,6 s) au lieu de sauter :
       on voit ce que le scénario change. Le récit et le badge ne se réécrivent qu'à l'arrivée. */
    glisser: function(cible){
      var self = this, dep = Object.assign({}, this.v), t0 = null, jeton = {};
      this.jeton = jeton;
      if(CALME){ this.v = cible; this.maj(); return; }
      function image(t){
        if(self.jeton !== jeton){ return; }
        if(t0 == null){ t0 = t; }
        var k = Math.min(1, (t - t0) / 600), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        for(var id in cible){ self.v[id] = Math.round((dep[id] == null ? cible[id] : dep[id]) + (cible[id] - (dep[id] == null ? cible[id] : dep[id])) * e); }
        if(k < 1){ self.majCurseurs(); requestAnimationFrame(image); } else { self.v = cible; self.maj(); }
      }
      requestAnimationFrame(image);
    },
    majCurseurs: function(){
      var L = S.labo, v = this.v, self = this;
      L.curseurs.forEach(function(c){
        $('r-' + c.id).value = v[c.id];
        $('o-' + c.id).textContent = v[c.id];
        $('r-' + c.id).style.setProperty('--p', v[c.id] + '%');
      });
      (L.liens || []).forEach(function(l, j){
        var f = self.force(l, v), ln = $('lk' + j);
        if(ln){ ln.setAttribute('stroke-width', (1 + f * 10).toFixed(1)); ln.setAttribute('opacity', (.12 + f * .88).toFixed(2)); }
      });
    },
    marquerScen: function(k){ document.querySelectorAll('.sc-scen').forEach(function(b, j){ b.classList.toggle('on', j === k); }); },
    force: function(l, v){
      var f = l.base == null ? .5 : l.base;
      for(var id in (l.poids || {})){ f += l.poids[id] * ((v[id] || 0) / 100); }
      return Math.max(0, Math.min(1, f));
    },
    maj: function(){
      var L = S.labo, v = this.v, self = this;
      L.curseurs.forEach(function(c){
        $('r-' + c.id).value = v[c.id];
        $('o-' + c.id).textContent = v[c.id];
        $('r-' + c.id).style.setProperty('--p', v[c.id] + '%');
      });
      (L.liens || []).forEach(function(l, j){
        var f = self.force(l, v), ln = $('lk' + j), tx = $('lt' + j);
        if(!ln){ return; }
        ln.setAttribute('stroke-width', (1 + f * 10).toFixed(1));
        ln.setAttribute('opacity', (.12 + f * .88).toFixed(2));
        if(tx){ tx.setAttribute('opacity', f > .35 ? 1 : 0); }
      });
      var is = L.issue(v) || {};
      var b = $('lBadge');
      b.className = 'sc-l-badge ' + (is.niveau || 'moyen');
      b.textContent = is.badge || '';
      b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse');
      $('lIssue').innerHTML = '<p class="sc-l-recit">' + esc(is.recit || '') + '</p>'
        + (is.themes && is.themes.length ? '<div class="sc-l-themes">' + is.themes.map(function(t){ return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' : '');
      $('lLect').innerHTML = L.curseurs.filter(function(c){ return c.lecture; }).map(function(c){
        var x = v[c.id], t = x >= 65 ? c.lecture.haut : x <= 35 ? c.lecture.bas : (c.lecture.milieu || '');
        return t ? '<div class="sc-l-carte"><b>' + esc(c.nom) + ' · ' + x + '</b><p>' + esc(t) + '</p></div>' : '';
      }).join('');
      $('lApres').textContent = is.apres || '';
      // côte à côte
      var z = $('lCoteZ');
      if(this.cote && L.scenarios && L.scenarios[0]){
        var ref = Object.assign(this.depart(), L.scenarios[0].valeurs), r = L.issue(ref) || {};
        // même issue : on ne répète pas deux fois le même texte
        z.innerHTML = r.badge === is.badge
          ? '<div class="sc-cote"><div class="pareil"><h4>Dans l’œuvre et dans ton scénario</h4><span class="sc-l-badge ' + (r.niveau || 'moyen') + '">' + esc(r.badge || '') + '</span><p>Même issue que dans l’œuvre. Bouge un curseur ou choisis un « Et si… ? » pour voir une autre histoire.</p></div></div>'
          : '<div class="sc-cote"><div><h4>Dans l’œuvre</h4><span class="sc-l-badge ' + (r.niveau || 'moyen') + '">' + esc(r.badge || '') + '</span><p>' + esc(r.recit || '') + '</p></div>'
            + '<div><h4>Ton scénario</h4><span class="sc-l-badge ' + (is.niveau || 'moyen') + '">' + esc(is.badge || '') + '</span><p>' + esc(is.recit || '') + '</p></div></div>';
      } else { z.innerHTML = ''; }
    }
  };

  /* ---------- Quiz et guide (fenêtres) ---------- */
  function questionsQuiz(){
    if(S.quiz && S.quiz.length){ return S.quiz; }
    return etapes.filter(function(e){ return e.t === 'question'; }).map(function(e){ return { q: e.q, options: e.options }; });
  }
  function ouvrirModal(quoi){
    var c = $('modalC');
    if(quoi === 'guide'){
      c.innerHTML = '<h2 id="modalT">Mode d’emploi</h2>'
        + '<ol class="sc-guide"><li><b>' + ico('scene') + 'La scène</b> se joue toute seule. « Pause » l’arrête, « Lecture » la relance ; « Suivant », la flèche → ou la barre d’espace passent à la réplique suivante. Les personnages entrent, réagissent, et les <b>jauges</b> évoluent avec l’histoire.</li>'
        + '<li><b>Arrêts sur image</b> et <b>ateliers</b> (remettre dans l’ordre, classer, peser des arguments…) bloquent la suite jusqu’à ta réponse.</li>'
        + '<li><b>Et si… ?</b> Tu décides à la place d’un personnage, tu vois la conséquence, puis ce qui se passe vraiment dans l’œuvre.</li>'
        + (S.labo ? '<li><b>' + ico('labo') + 'Le laboratoire</b> : règle les traits des personnages avec les curseurs ; le réseau des relations, l’issue et l’analyse changent en direct. Essaie les scénarios tout prêts et compare « côte à côte » avec l’œuvre.</li>' : '')
        + '<li><b>' + ico('quiz') + 'Le quiz</b> : cinq questions pour vérifier ce que tu as retenu.</li>'
        + '<li><b>En classe</b> : « Jouer un rôle » désigne un élève pour lire les répliques d’un personnage  ; le bouton « Lire » lit le texte à voix haute.</li></ol>'
        + (S.guide ? '<p class="sc-objectif">' + esc(S.guide) + '</p>' : '')
        + '<p class="sc-avert">' + esc(S.avertissement || (S.oeuvre ? AVERT_OEUVRE : AVERT_LIBRE)) + '</p>'
        + '<button class="sc-btn principal" id="mOk">J’ai compris</button>';
      $('modal').hidden = false; $('mOk').onclick = fermerModal; $('mOk').focus();
      return;
    }
    var Q = questionsQuiz(), k = 0, bons = 0;
    function poser(){
      if(k >= Q.length){
        c.innerHTML = '<h2 id="modalT">Résultat du quiz</h2><div class="sc-medaille"><div class="rond">' + bons + '/' + Q.length + '</div><p><b>' + (bons === Q.length ? 'Sans faute !' : bons >= Q.length / 2 ? 'Bien joué.' : 'Rejoue la scène et réessaie.') + '</b></p></div>'
          + '<div class="sc-actions"><button class="sc-mini or" id="mRe">' + ico('rejouer') + 'Recommencer</button><button class="sc-mini" id="mFin">Fermer</button></div>';
        $('mRe').onclick = function(){ k = 0; bons = 0; poser(); }; $('mFin').onclick = fermerModal;
        var rond = c.querySelector('.sc-medaille .rond');
        if(window.VFX && rond){ rond.innerHTML = '<span>0</span>/' + Q.length; VFX.compter(rond.firstChild, 0, bons, 600); if(bons / Q.length >= .6){ setTimeout(function(){ VFX.eclats(rond, 24); }, CALME ? 0 : 450); } }
        return;
      }
      var q = Q[k];
      c.innerHTML = '<h2 id="modalT">Quiz · question ' + (k + 1) + ' / ' + Q.length + '</h2><p class="sc-q">' + esc(q.q) + '</p><div class="sc-options">'
        + q.options.map(function(o, j){ return '<button class="sc-opt" data-j="' + j + '">' + esc(o.txt) + '</button>'; }).join('') + '</div><div id="mRet"></div>';
      c.querySelectorAll('.sc-opt').forEach(function(b){
        b.onclick = function(){
          var j = +b.getAttribute('data-j'), o = q.options[j];
          if(o.ok){ bons++; }
          c.querySelectorAll('.sc-opt').forEach(function(x, n){ x.disabled = true; if(q.options[n].ok){ x.classList.add('ok'); } else if(n === j){ x.classList.add('ko'); } });
          effet(b, o.ok);
          $('mRet').innerHTML = '<div class="sc-retour-q' + (o.ok ? '' : ' faux') + '"><b>' + (o.ok ? 'Juste. ' : 'Non. ') + '</b>' + esc(o.retour || '') + '</div><div class="sc-actions"><button class="sc-mini or" id="mSuiv">' + (k + 1 < Q.length ? 'Question suivante' : 'Voir le résultat') + ico('droite') + '</button></div>';
          $('mSuiv').onclick = function(){ k++; poser(); }; $('mSuiv').focus();
        };
      });
    }
    poser();
    $('modal').hidden = false;
  }
  function fermerModal(){ $('modal').hidden = true; }

  /* ---------- Texte sur l'image ---------- */
  /* La bulle prend tout de suite sa taille finale : elle ne grandit pas pendant que le texte s'écrit. */
  function insec(t){ return String(t).replace(/ ([?!:;»%])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); }   // pas de « ? » seul en début de ligne
  function reserver(phy, txt){
    var t = $('txt'); if(!t){ return; }
    phy.style.width = t.style.minHeight = '';
    t.textContent = insec(txt); var l = phy.offsetWidth, h = t.offsetHeight;
    phy.style.width = Math.ceil(l) + 1 + 'px'; t.style.minHeight = h + 'px'; t.textContent = '';
  }
  var tete = null;   // tête de celui qui parle, en pixels dans le plateau (donnée par scene3d.js)
  function placerBulle(){
    var phy = $('phy'), pl = phy.parentNode; if(phy.hidden || !pl.clientWidth){ return; }
    var w = pl.clientWidth, h = pl.clientHeight, lw = phy.offsetWidth, lh = phy.offsetHeight, haut = $('objet').firstChild ? 90 : 40, q = null;
    if(phy.classList.contains('dit') || phy.classList.contains('pense')){
      q = tete;
      if(!rel){ var a = pl.querySelector('.sc-perso.parle .sc-avatar'); if(a){ var r = a.getBoundingClientRect(), o = pl.getBoundingClientRect(); q = { x: r.left - o.left + r.width / 2, y: r.top - o.top + r.height * .12 }; } }
    }
    var x = q ? Math.max(8, Math.min(w - lw - 8, q.x - lw / 2 + (q.x < w / 2 ? 1 : -1) * Math.min(60, lw * .15))) : (w - lw) / 2;
    var y = q ? Math.max(haut, q.y - lh - 20) : haut;
    phy.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
    if(q){ phy.style.setProperty('--qx', Math.max(26, Math.min(lw - 26, q.x - x)).toFixed(1) + 'px'); }
    phy.classList.toggle('sans-queue', !q);
  }

  /* ---------- La scène : décor en volume, personnages dessinés (scene3d.js) ---------- */
  /* La photo du décor s'affiche tout de suite ; le volume la remplace dès qu'il est prêt.
     Sans WebGL 2, en économie de données ou si un fichier manque, la photo reste. */
  var rel = null, der = null, V3D = 's20261226e';
  function mettreEnScene(st, parle, e, meme){
    der = { decor: st.decor, amb: st.amb, presents: st.pr, parle: parle, pense: e.t === 'pense', emo: e.emo || '', meme: !!meme };
    if(rel){ rel.jouer(der); }
  }
  function charger(src){ return new Promise(function(ok, ko){ var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = function(){ ko(new Error(src)); }; document.head.appendChild(s); }); }
  function monterScene(){
    var pl = document.querySelector('.sc-plateau'), o = {
      nom: function(k){ return $('p-' + k); },
      tete: function(x, y){ tete = x == null ? null : { x: x, y: y }; placerBulle(); },
      texte: function(){ var p = $('phy'); return p.hidden ? 0 : p.offsetHeight + ($('objet').firstChild ? 84 : 34); }
    }, S3 = window.VRT_SCENE3D, photo = rel = window.VRT_SCENE_REL = S3.fixe(pl, persos, o);
    o.troupe = rel.troupe;
    if(!window.Promise || !document.createElement('canvas').getContext('webgl2') || navigator.connection && navigator.connection.saveData){ return; }
    o.perdu = function(){ rel = window.VRT_SCENE_REL = S3.fixe(pl, persos, o); if(der){ rel.jouer(Object.assign({}, der, { meme: true })); } };
    Promise.all([charger('../chunks/labo3d.js?v=' + V3D), charger('decors3d.js?v=' + V3D)]).then(function(){ return S3.monter(pl, persos, o); }).then(function(inst){
      pl.insertBefore(inst.toile, pl.firstChild); rel = window.VRT_SCENE_REL = inst; photo.detruire();
      if(der){ inst.jouer(Object.assign({}, der, { meme: true, coupe: true })); if(!frappe){ inst.muet(); } }
    }).catch(function(){ /* la photo reste */ });
  }

  window.VRT_PERSO = { iso: iso, avatar: avatar, icone: ico, metiers: window.VRT_METIERS, genre: profilVoix };
  if(window.VRT_SANS_SCENE){ return; }
  construire();
  if(S.texte){ document.body.insertAdjacentHTML('beforeend', S.texte); }
  monterScene();
  aller(0);
  window.addEventListener('resize', placerBulle);
  // la bulle tombe souvent sous le bas de l'écran : la page glisse une fois jusqu'à la scène, si l'élève n'a pas déjà bougé
  setTimeout(function(){
    if(!auto || i || window.scrollY || $('vueScene').hidden || !$('modal').hidden || document.querySelector('.sc-cmd').getBoundingClientRect().bottom <= window.innerHeight){ return; }
    document.querySelector('.sc-scene').scrollIntoView({ behavior: CALME ? 'auto' : 'smooth', block: 'start' });
  }, 1200);
})();
