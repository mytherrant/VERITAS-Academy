/* VÉRITAS — Apprendre : suite des leçons réservée aux abonnés.
   Le début (objectifs, première partie) est dans les fichiers publics ; le reste
   n'existe que sur le serveur et arrive par api/apprendre.php. Une réponse de refus
   ne se retente jamais : l'hébergeur bannit une IP pour trop de requêtes refusées. */
(function (W) {
  "use strict";
  var API = "/api/apprendre.php", CLE = "vrt_app_jeton";
  var CADENAS = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  function jeton() { try { return W.localStorage.getItem(CLE) || W.sessionStorage.getItem("_vrtCT") || ""; } catch (e) { return ""; } }
  function poser(t) { try { if (t) W.localStorage.setItem(CLE, t); else W.localStorage.removeItem(CLE); } catch (e) { } }
  function poste(corps) {
    return fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corps) })
      .then(function (r) { return r.json(); });
  }
  function fusionner(L, s) {
    /* les animations (VRT_A, code public) restent attachées aux parties de l'aperçu : on les reporte */
    var av = L.parties;
    L.parties = [av[0]].concat((s.parties || []).map(function (p, i) { var o = av[i + 1]; if (o && o.anim && !p.anim) { p.anim = o.anim; p.animT = o.animT; } return p; }));
    L.revision = s.revision || []; L.exo = s.exo || ""; L.quiz = s.quiz || []; L.verrou = false;
    /* leçon approfondie (16/11/2026) : la situation résolue n'existe que dans la suite payante */
    if (s.denouement) L.denouement = s.denouement;
  }

  /* cb(null) : leçon complète ; cb({raison}) : on affiche le début et le mur. */
  /* Accès réglé par l'administration (01/12/2026, DB.paywall.acces.lecons via apprendre_config.php). */
  function acces() { var a = W.VRT_APP_CFG && W.VRT_APP_CFG.acces; return (a && a.lecons) || "normal"; }
  function ouvrir(L, cb) {
    var t = jeton(), ac = acces();
    /* « Abonnés seulement » ou « Fermé » : le début offert se cache aussi (il reste
       dans le fichier public — garde-fou de vitrine, la suite reste serveur). */
    var cacher = function () { if (ac === "payant" || ac === "ferme") L.parties.forEach(function (p) { p.verrou = true; delete p.illus; }); };
    var cb0 = cb; cb = function (e) { if (e) cacher(); cb0(e); };
    if (ac === "ferme" && !t) { cb({ raison: "ferme" }); return; }
    /* « Ouvert à tous » : le serveur sert la suite sans compte. */
    if (!t && ac !== "ouvert") { cb({ raison: "connexion" }); return; }
    poste(t ? { id: L.id, token: t } : { id: L.id }).then(function (j) {
      if (j && j.ok && j.suite) {
        fusionner(L, j.suite);
        /* Pack examen : la leçon d'une autre séquence s'ouvre en RÉVISION (sans le cours entier). */
        if (j.suite.mode === "revision") L.modeRevision = true;
        cb(null); return;
      }
      if (j && j.token) poser(j.token);
      if (j && j.raison === "connexion") poser("");
      cb({ raison: (j && j.raison) || "reseau", classe: j && j.classe, classes: (j && j.classes) || [], max: j && j.max,
           matiere: j && j.matiere, matieres: (j && j.matieres) || [], maxMatieres: j && j.maxMatieres, options: (j && j.options) || [],
           sequence: j && j.sequence, trimestre: j && j.trimestre, achetees: (j && j.achetees) || [] });
    }).catch(function () { cb({ raison: "reseau" }); });
  }

  var MSG = {
    connexion: "Choisis une formule pour lire la suite. Déjà abonné ? Connecte-toi juste en dessous.",
    identifiants: "Identifiant ou mot de passe incorrect. Vérifie-les puis réessaie.",
    abonnement: "Ton compte n'a pas encore de formule active. Choisis-en une pour lire la suite.",
    non_depose: "Ta formule est bien active, mais cette leçon n'est pas encore disponible sur le serveur. Reviens un peu plus tard.",
    debit: "Trop de demandes en même temps depuis ce réseau. Réessaie dans une minute.",
    reseau: "La connexion a échoué. Vérifie ta connexion internet puis recharge la page.",
    classe_a_choisir: "",
    classe_hors_formule: "",
    matiere_a_choisir: "",
    matiere_hors_formule: "",
    sequence: "",
    ferme: "Les leçons sont momentanément fermées. Reviens un peu plus tard."
  };
  /* Packs par période (01/12/2026) : la leçon est dans une séquence que l'élève n'a pas achetée. */
  function blocSequence(etat, A) {
    var s = +etat.sequence || 0, t = +etat.trimestre || Math.ceil(s / 2), a = etat.achetees || [];
    var nt = t === 1 ? "1ᵉʳ" : t + "ᵉ";
    var deja = a.length ? " Tu as déjà " + (a.length > 1 ? "les séquences " : "la séquence ") + a.join(", ") + "." : "";
    return '<p class="mur-m">Cette leçon est au programme de la <b>séquence ' + s + '</b> (' + nt + ' trimestre).' + A.esc(deja) +
      ' Pour la lire en entier, prends le <b>pack Séquence ' + s + '</b> ou le <b>pack ' + nt + ' trimestre</b>. En classe d’examen, le <b>pack spécial examen</b> ouvre la révision de toute l’année.</p>' +
      '<p><a class="btn-l" href="/app.html#tarifs">Voir les packs</a></p>';
  }
  /* « 1re-c » → « 1re C », « tle » → « Terminale » : la classe telle que l'élève la nomme. */
  function libClasse(c) {
    c = String(c || "");
    var g = { "tle": "Terminale", "1re": "Première", "2nde": "Seconde" }[c];
    if (g) return g;
    var m = /^(2nde|1re|tle)-([a-z])$/.exec(c);
    if (m) return (m[1] === "tle" ? "Tle" : m[1]) + " " + m[2].toUpperCase();
    return c;
  }
  /* Classes de la formule (12/11/2026) : Starter et Pro en ouvrent 1, Élite 2,
     Famille 4, les formules enseignant 3, 6 ou toutes. */
  function blocClasse(etat, A) {
    var pris = (etat.classes || []).map(libClasse), n = +etat.max || 1, ici = libClasse(etat.classe);
    var liste = pris.length ? " Déjà retenue" + (pris.length > 1 ? "s" : "") + " : " + A.esc(pris.join(", ")) + "." : "";
    if (etat.raison === "classe_a_choisir") {
      var reste = n - pris.length;
      return '<p class="mur-m">Ta formule ouvre <b>' + n + ' classe' + (n > 1 ? "s" : "") + '</b>.' + liste +
        ' Ajouter la <b>' + A.esc(ici) + '</b> ? Il te restera ' + (reste - 1) + ' place' + (reste - 1 > 1 ? "s" : "") + '. Une classe retenue peut être changée après 30 jours.</p>' +
        '<p><button type="button" class="btn-l" data-mur-retenir>Ajouter la ' + A.esc(ici) + ' à ma formule</button></p>';
    }
    return '<p class="mur-m">Cette leçon est en <b>' + A.esc(ici) + '</b>, et ta formule ouvre ' + n + ' classe' + (n > 1 ? "s" : "") + '.' + liste +
      ' Pour en ajouter, passe à une formule qui en couvre plus : Élite (2 classes) ou Famille (4 enfants). Pour un enseignant : Prof 1 matière, 2 matières ou toutes matières.</p>' +
      ((etat.classes || []).length ? '<p class="mur-m">Tu as changé de classe ? Une classe retenue depuis plus de 30 jours peut être remplacée : ' +
        etat.classes.map(function (c) { return '<button type="button" class="btn-l" data-mur-liberer="' + A.esc(c) + '">Libérer la ' + A.esc(libClasse(c)) + '</button>'; }).join(" ") +
        '</p><p class="mur-m" data-mur-lib-msg hidden></p>' : '');
  }

  /* Matières de la formule enseignant (08/12/2026) : Prof 1 matière, Prof 2
     matières. Une matière ouvre toutes ses leçons, de la 6ᵉ à la Tˡᵉ. */
  var NOMS_MAT = { maths: "Mathématiques", pct: "PCT (physique-chimie)", svt: "SVT", sciences: "Sciences", francais: "Français",
    hgecm: "Histoire-géographie et ECM", anglais: "Anglais", allemand: "Allemand", espagnol: "Espagnol", italien: "Italien",
    chinois: "Chinois", arabe: "Arabe", latin: "Latin", grec: "Grec", info: "Informatique", philo: "Philosophie",
    cultures: "Cultures nationales", esf: "ESF", eps: "EPS", arts: "Arts", tm: "Travail manuel", ln: "Langues nationales" };
  function libMat(m) { return NOMS_MAT[m] || String(m || ""); }
  function blocMatiere(etat, A) {
    var pris = (etat.matieres || []).map(libMat), n = +etat.maxMatieres || 1, ici = libMat(etat.matiere);
    var liste = pris.length ? " Déjà retenue" + (pris.length > 1 ? "s" : "") + " : " + A.esc(pris.join(", ")) + "." : "";
    if (etat.raison === "matiere_a_choisir") {
      var reste = n - pris.length, opts = (etat.options && etat.options.length) ? etat.options : [etat.matiere];
      return '<p class="mur-m">Votre formule ouvre <b>' + n + ' matière' + (n > 1 ? "s" : "") + '</b>, dans toutes les classes de la 6ᵉ à la Tˡᵉ.' + liste +
        (opts.length > 1 ? ' Cette leçon de <b>' + A.esc(ici) + '</b> s\'ouvre avec la PCT ou les SVT : laquelle est votre matière ?' : ' Ajouter <b>' + A.esc(ici) + '</b> ?') +
        ' Il vous restera ' + (reste - 1) + ' place' + (reste - 1 > 1 ? "s" : "") + '. Une matière retenue peut être changée après 30 jours.</p>' +
        '<p>' + opts.map(function (o) { return '<button type="button" class="btn-l" data-mur-retenir data-mur-matiere="' + A.esc(o) + '">Ajouter ' + A.esc(libMat(o)) + ' à ma formule</button>'; }).join(" ") + '</p>';
    }
    return '<p class="mur-m">Cette leçon est en <b>' + A.esc(ici) + '</b>, et votre formule ouvre ' + n + ' matière' + (n > 1 ? "s" : "") + '.' + liste +
      ' Pour en ajouter, passez à Prof 2 matières ou Prof toutes matières.</p>' +
      ((etat.matieres || []).length ? '<p class="mur-m">Vous avez changé de matière ? Une matière retenue depuis plus de 30 jours peut être remplacée : ' +
        etat.matieres.map(function (m) { return '<button type="button" class="btn-l" data-mur-liberer-mat="' + A.esc(m) + '">Libérer ' + A.esc(libMat(m)) + '</button>'; }).join(" ") +
        '</p><p class="mur-m" data-mur-lib-msg hidden></p>' : '');
  }

  function mur(L, etat, A) {
    var fermees = L.parties.filter(function (p) { return p.verrou; });
    var form = (etat.raison === "connexion" || etat.raison === "identifiants")
      ? '<details class="mur-cx"' + (etat.raison === "identifiants" ? " open" : "") + '><summary>Déjà abonné ? Je me connecte</summary>' +
        '<form class="mur-f" data-mur-form><label>Identifiant<input name="login" autocomplete="username" required></label>' +
        '<label>Mot de passe<input name="password" type="password" autocomplete="current-password" required></label>' +
        '<button type="submit" class="btn-l">Lire la suite</button></form></details>'
      : "";   /* 14/11/2026 : replié sous l'offre, ouvert d'office après un identifiant refusé */
    return '<section class="mur" aria-label="Suite réservée aux abonnés"><p class="mur-t">' + CADENAS + (/^matiere_/.test(etat.raison) ? 'Cette matière n\'est pas encore dans votre formule' : /^classe_/.test(etat.raison) ? 'Cette classe n\'est pas encore dans ta formule' : (etat.raison === "sequence" ? 'Cette séquence n\'est pas dans tes packs' : 'La suite de cette leçon est réservée aux abonnés')) + '</p>' +
      (/^matiere_/.test(etat.raison) ? blocMatiere(etat, A) : /^classe_/.test(etat.raison) ? blocClasse(etat, A) : (etat.raison === "sequence" ? blocSequence(etat, A) : '<p class="mur-m" data-mur-msg>' + A.esc(MSG[etat.raison] || MSG.reseau) + '</p>')) +
      fermees.filter(function (p) { return p.illus; }).map(function (p) { return '<figure class="illus mur-schema">' + ((W.VRT_CM && W.VRT_CM.depuisSvg && W.VRT_CM.depuisSvg(p.illus.svg)) || p.illus.svg) + '<figcaption><b>Schéma offert</b> · ' + A.esc(p.t) + ' — ' + A.esc(p.illus.legende || "") + '</figcaption></figure>'; }).join("") +
      (fermees.length ? '<ol class="mur-l">' + fermees.map(function (p) { return '<li>' + CADENAS + A.esc(p.t) + '</li>'; }).join("") + '</ol>' : "") +
      '<p class="mur-p">Avec ' + (L.labo ? 'un labo à manipuler, ' : '') + 'un entraînement corrigé au format de l\'examen, la fiche de révision et un quiz de ' + (L.nq || 0) + ' questions corrigées.</p>' +
      (form ? form : "") + A.offre(L.c, L.m, "lecon") + '</section>';
  }

  /* Formulaire : un seul envoi à la fois, et rechargement une fois le jeton posé. */
  function brancher(racine, L) {
    [].forEach.call(racine.querySelectorAll("[data-mur-retenir]"), function (r) {
      r.addEventListener("click", function () {
        if (r.disabled) return;
        r.disabled = true;
        var q = { id: L.id, token: jeton(), retenir: true };
        if (r.getAttribute("data-mur-matiere")) q.matiere = r.getAttribute("data-mur-matiere");
        poste(q).then(function (j) {
          if (j && j.token) poser(j.token);
          W.location.reload();
        }).catch(function () { r.disabled = false; });
      });
    });
    [].forEach.call(racine.querySelectorAll("[data-mur-liberer],[data-mur-liberer-mat]"), function (b) {
      b.addEventListener("click", function () {
        if (b.disabled) return;
        b.disabled = true;
        var mat = b.getAttribute("data-mur-liberer-mat");
        var q = mat ? { action: "liberer", matiere: mat, id: L.id, token: jeton() } : { action: "liberer", classe: b.getAttribute("data-mur-liberer"), id: L.id, token: jeton() };
        poste(q).then(function (j) {
          if (j && j.ok) { W.location.reload(); return; }
          var m = racine.querySelector("[data-mur-lib-msg]");
          if (m) { m.hidden = false; m.textContent = (mat ? "Cette matière" : "Cette classe") + " a été retenue il y a moins de 30 jours : elle ne peut pas encore être remplacée."; }
          b.disabled = false;
        }).catch(function () { b.disabled = false; });
      });
    });
    var f = racine.querySelector("[data-mur-form]");
    if (!f) return;
    f.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var b = f.querySelector("button"), m = racine.querySelector("[data-mur-msg]");
      if (b.disabled) return;
      b.disabled = true;
      poste({ id: L.id, login: f.login.value.trim(), password: f.password.value }).then(function (j) {
        if (j && j.token) poser(j.token);
        if (j && j.ok) { W.location.reload(); return; }
        if (j && j.raison === "abonnement") { W.location.reload(); return; }
        m.textContent = MSG[(j && j.raison) || "reseau"] || MSG.reseau; b.disabled = false;
      }).catch(function () { m.textContent = MSG.reseau; b.disabled = false; });
    });
  }

  W.VRT = W.VRT || {};
  W.VRT.verrou = { ouvrir: ouvrir, mur: mur, brancher: brancher, CADENAS: CADENAS };
})(window);
