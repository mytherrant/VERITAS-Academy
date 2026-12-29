/* Page /compte/ — connexion, inscription, abonnement, mon compte (28/12/2026).
   © 2024-2026 Jacques Miterand TAKOU (Mythe Errant).
   Adresses : /compte/#connexion · #oubli · #inscription · #inscription-enseignant · #inscription-parent
              #abonnement · #abonnement?plan=<id>[&ref=CODE] · (rien) = mon compte
   « retour=/chemin » ramène à la page d'où l'on vient (ce site seulement).
   L'argent : mêmes appels que l'Atelier (payment_camerpay.php, payment_manuel.php).
   Rien de ce qui est affiché ici n'ouvre un droit : le serveur revérifie le prix
   avant le débit, et lui seul accorde la formule. */
(function () {
  "use strict";
  var W = window, C = W.VRT_COMPTE, M = document.getElementById("m"), WA = "237697637739";
  /* Mêmes listes que l'App (_AMBASSA_SYS) : tests/banc_compte_commun.cjs le vérifie. */
  var SYS = W.VRT_SYS = {
    fr_gen: { n: "Francophone, général", c: ["6ème", "5ème", "4ème", "3ème", "2nde", "1ère", "Terminale"], s: ["A1 (Lettres-Latin)", "A4 (Lettres-Langues)", "C", "D", "E", "TI"] },
    fr_tech: { n: "Francophone, technique", c: ["1ère année", "2ème année", "3ème année", "4ème année (CAP)", "2nde technique", "1ère technique (Probatoire)", "Terminale technique (BAC)"], s: ["F1 (Fabrication mécanique)", "F2 (Électronique)", "F3 (Électrotechnique)", "F4/BA (Génie civil)", "F5 (Froid et climatisation)", "F6 (Génie chimique)", "MA/MEM (Mécanique auto)", "STT-ACA (Secrétariat)", "STT-CG (Comptabilité-Gestion)", "STT-ACC (Commerce)", "STT-FIG (Finances-Info. de gestion)", "STT-SES (Sc. éco. et sociales)", "ESF"] },
    en_gen: { n: "Anglophone, general (GCE)", c: ["Form 1", "Form 2", "Form 3", "Form 4", "Form 5 (O Level)", "Lower Sixth", "Upper Sixth (A Level)"], s: ["Arts", "Science"] },
    en_tech: { n: "Anglophone, technical", c: ["Year 1", "Year 2", "Year 3", "Year 4 (ITC)", "Form 5 Technical", "Lower Sixth Technical", "Upper Sixth Technical (ATC)"], s: ["Accounting (ACC)", "Marketing (MKT)", "Secretarial Admin. & Communication (SAC)", "Taxation & Information Mgt Systems (TIMS)", "Home Economics (HEC)", "Automobile", "Civil Engineering", "Electrical Power Systems", "Electronics", "Manufacturing Mechanics", "Metal Works & Industrial Piping", "Plumbing & Hydraulic Installations", "Surveying", "Wood Cabinet-Making", "Clothing Industry", "HVAC"] }
  };
  var SECOND = /2nde|1[èe]re|Terminale|Lower Sixth|Upper Sixth|Form 5|technique|ITC|ATC|Year 4/i, PETIT = /6[eè]|5[eè]|4[eè]|3[eè]|Form [1-4]|Year [1-3]/i;
  var suivi = 0, plansP = null;

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function $(s) { return M.querySelector(s); }
  function f(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); }
  function adresse() {
    var h = W.location.hash.replace(/^#/, ""), i = h.indexOf("?"), q = {};
    if (i >= 0) h.slice(i + 1).split("&").forEach(function (kv) { var p = kv.split("="); try { q[p[0]] = decodeURIComponent(p.slice(1).join("=")); } catch (e) { } });
    return { vue: i >= 0 ? h.slice(0, i) : h, q: q };
  }
  /* Un chemin de CE site, rien d'autre : ni « //ailleurs », ni « javascript: ». */
  function retour() { var r = adresse().q.retour || ""; return /^\/(?![\/\\])[^\s\\]*$/.test(r) ? r : ""; }
  function aller(vue, q) {
    var a = adresse().q, s = [];
    q = q || {}; ["retour", "plan", "ref"].forEach(function (k) { var v = q[k] !== undefined ? q[k] : a[k]; if (v) s.push(k + "=" + encodeURIComponent(v)); });
    var h = "#" + vue + (s.length ? "?" + s.join("&") : "");
    if (W.location.hash === h) dessiner(); else W.location.hash = h;
  }
  function msg(t, ok) { var e = $(".msg"); if (!e) return; e.className = "msg " + (ok ? "ok" : "ko"); e.textContent = t || ""; }
  function occupe(b, t) { if (!b) return; if (t) { b.dataset.t = b.textContent; b.textContent = t; b.disabled = true; } else { b.textContent = b.dataset.t || b.textContent; b.disabled = false; } }
  function voirMdp() {
    [].forEach.call(M.querySelectorAll(".pw button"), function (b) { b.onclick = function () { var i = b.parentNode.querySelector("input"), v = i.type === "password"; i.type = v ? "text" : "password"; b.textContent = v ? "Masquer" : "Afficher"; }; });
  }
  function codeAmi() {
    var q = adresse().q.ref; if (q) return net(q);
    try { var o = JSON.parse(localStorage.getItem("vrt_code_ami") || "null"); if (o && o.c && Date.now() - (o.t || 0) < 60 * 864e5) return net(o.c); } catch (e) { }
    return "";
  }
  function net(c) { return String(c || "").toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 32); }
  /* Après connexion ou inscription : la formule choisie, la page d'où l'on vient, ou mon compte. */
  function apres() { var a = adresse(); if (a.q.plan) return aller("abonnement"); var r = retour(); if (r) W.location.href = r; else aller("compte", { retour: "" }); }

  /* ── CONNEXION ── */
  function vueConnexion() {
    M.innerHTML = '<h1>Se connecter</h1><p class="ch">Un seul compte pour Apprendre, l’Atelier de Français et votre espace VÉRITAS.</p>' +
      '<form><label>Identifiant ou matricule<input name="u" autocomplete="username" autocapitalize="none" spellcheck="false" required></label>' +
      '<label class="pw">Mot de passe<input name="p" type="password" autocomplete="current-password" required><button type="button">Afficher</button></label>' +
      '<button class="or">Me connecter</button><p class="msg ko" role="alert"></p></form>' +
      '<p>Pas encore de compte ? <button class="li" data-v="inscription">Créer mon compte gratuit</button></p>' +
      '<p><button class="li" data-v="oubli">Mot de passe oublié ?</button></p>';
    gesteAdmin($("h1"));
    voirMdp();
    $("form").onsubmit = function (e) {
      e.preventDefault(); var b = $(".or"); msg(""); occupe(b, "Connexion…");
      C.connecter(this.u.value.trim(), this.p.value).then(function (j) { occupe(b); if (j && j.ok) apres(); else msg((j && j.error) || "Connexion impossible. Réessayez."); },
        function () { occupe(b); msg("Serveur injoignable. Vérifiez votre connexion internet."); });
    };
  }

  /* Accès administration : trois touches rapides sur le titre « Se connecter »
     (le geste vivait sur l'ancien écran de l'App, que cette page remplace).
     Il n'ouvre qu'un formulaire : le mot de passe reste exigé là-bas. */
  function gesteAdmin(h) {
    var n = 0, t = 0; h.style.cssText = "cursor:default;user-select:none;-webkit-user-select:none;touch-action:manipulation";
    h.addEventListener("click", function () { clearTimeout(t); t = setTimeout(function () { n = 0; }, 900); if (++n >= 3) { n = 0; W.location.href = "/app.html?direct=1#administration"; } });
  }

  /* ── MOT DE PASSE OUBLIÉ : tout de suite, sans SMS ni WhatsApp ── */
  /* Mêmes numéros que OUB_QUESTIONS (api/compte.php) : tests/banc_oubli.cjs le vérifie. */
  var QUESTIONS = ["Quel est le prénom de votre grand-mère maternelle ?", "Où est née votre mère (village ou quartier) ?", "Quel surnom vous donnait-on enfant ?", "Quel est le nom de votre premier maître d’école ?", "Quel plat détestiez-vous étant petit ?", "Quel est votre mot secret ?"];
  function champsSecours() {
    return '<label>Question secrète <small>(si vous oubliez votre mot de passe)</small><select name="q">' + QUESTIONS.map(function (x, i) { return '<option value="' + (i + 1) + '">' + x + '</option>'; }).join("") + '</select></label>' +
      '<label>Votre réponse<input name="rep" autocomplete="off" minlength="3" maxlength="60" required></label>';
  }
  function oubli(action, corps) { return fetch("/api/compte.php?action=" + action, { method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store", body: JSON.stringify(corps) }).then(function (r) { return r.json(); }); }
  var NOUVEAU = '<label class="pw">Nouveau mot de passe <small>(6 caractères au moins)</small><input name="p" type="password" autocomplete="new-password" minlength="6" maxlength="200" required><button type="button">Afficher</button></label><button class="or">Changer mon mot de passe</button><p class="msg ko" role="alert"></p>';
  function vueOubli(autre) {
    var k = autre === true ? null : C.cle(), login = "", F;
    M.innerHTML = '<h1>Mot de passe oublié</h1>' + (k ? '<p class="ch">Ce téléphone reconnaît votre compte <b>' + esc(k.user) + '</b>. Choisissez un nouveau mot de passe.</p><form>' + NOUVEAU + '</form><p><button class="li" data-autre>Ce n’est pas mon compte</button></p>'
      : '<p class="ch">Répondez à votre question secrète pour choisir un nouveau mot de passe.</p><form><label>Identifiant ou matricule<input name="u" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="64" required></label><div data-suite></div><div data-un><button class="or">Continuer</button><p class="msg ko" role="alert"></p></div></form>') +
      '<p class="min" data-aide hidden>Essayez sur le téléphone où vous vous connectez d’habitude : il vous reconnaîtra. Sinon, <a href="https://wa.me/' + WA + '?text=' + encodeURIComponent("Bonjour VÉRITAS, j'ai oublié mon mot de passe. Mon identifiant : ") + '" target="_blank" rel="noopener">écrivez au centre</a>.</p>' +
      '<p><button class="li" data-v="connexion">Revenir à la connexion</button></p>';
    voirMdp(); F = $("form"); if (k) $("[data-autre]").onclick = function () { vueOubli(true); };
    function refus(b, j) {
      occupe(b); msg((j && j.error) || "Demande impossible. Réessayez.");
      if (j && /aucune|reponse|plafond/.test(j.raison)) $("[data-aide]").hidden = false;
    }
    F.onsubmit = function (e) {
      e.preventDefault(); var b = $(".or"); msg("");
      if (!k && !login) {
        var u = F.u.value.trim(); if (!u) return; occupe(b, "Un instant…");
        return oubli("oubli_question", { login: u }).then(function (j) {
          if (!j || !j.ok) return refus(b, j);
          login = u; F.u.readOnly = true; $("[data-un]").remove(); $("[data-aide]").hidden = true;
          $("[data-suite]").innerHTML = '<label>' + esc(j.question) + '<input name="rep" autocomplete="off" maxlength="60" required></label>' + NOUVEAU; voirMdp(); F.rep.focus();
        }).catch(function () { occupe(b); msg("Serveur injoignable. Vérifiez votre connexion internet."); });
      }
      var p = F.p.value; occupe(b, "Un instant…");
      oubli("oubli_valider", k ? { cle: k.cle, password: p } : { login: login, reponse: F.rep.value, password: p }).then(function (j) {
        if (j && j.ok) return C.connecter(j.user, p).then(function (r) { if (r && r.ok) apres(); else aller("connexion"); });
        if (j && j.raison === "cle") { vueOubli(true); return msg(j.error); }
        refus(b, j);
      }).catch(function () { occupe(b); msg("Serveur injoignable. Vérifiez votre connexion internet."); });
    };
  }
  /* Comptes d'avant le 29/12/2026 : ils posent leur question ici, une fois. */
  function poserSecours() {
    var F = $("[data-secours]"); if (!F) return;
    F.onsubmit = function (e) {
      e.preventDefault(); var b = F.querySelector(".or"), z = F.querySelector(".msg"); z.textContent = ""; occupe(b, "Un instant…");
      oubli("secours", { token: C.jeton(), question: F.q.value, reponse: F.rep.value }).then(function (j) {
        occupe(b); if (j && j.ok) { F.innerHTML = '<p class="msg ok">Question enregistrée.</p>'; C.moi(true); } else z.textContent = (j && j.error) || "Réessayez.";
      }).catch(function () { occupe(b); z.textContent = "Serveur injoignable. Réessayez."; });
    };
  }

  /* ── INSCRIPTION ── */
  function vueInscription(role) {
    if (["enseignant", "parent"].indexOf(role) < 0) role = "eleve";
    M.innerHTML = '<h1>Créer mon compte</h1><p class="ch">Gratuit, en une minute. Il servira partout : Apprendre, l’Atelier et votre espace.</p><form>' +
      '<fieldset class="roles" aria-label="Je suis">' + [["eleve", "Élève"], ["enseignant", "Enseignant"], ["parent", "Parent"]].map(function (r) {
        return '<label><input type="radio" name="r" value="' + r[0] + '"' + (r[0] === role ? " checked" : "") + '><img src="/assets/3d/ph-' + (r[0] === "parent" ? "parents" : r[0]) + '.webp" width="56" height="56" alt="">' + r[1] + '</label>'; }).join("") + '</fieldset>' +
      '<div class="duo"><label>Prénom<input name="pre" autocomplete="given-name" maxlength="80" required></label><label>Nom<input name="nom" autocomplete="family-name" maxlength="80" required></label></div>' +
      '<div data-r="eleve"><label>Enseignement<select name="sys">' + Object.keys(SYS).map(function (k) { return '<option value="' + k + '">' + SYS[k].n + '</option>'; }).join("") + '</select></label>' +
      '<div class="duo"><label>Classe<select name="cls"></select></label><label data-serie>Série ou filière<select name="serie"></select></label></div></div>' +
      '<div data-r="enseignant"><label>Matière enseignée<input name="disc" maxlength="60" placeholder="Français, Maths, SVT…"></label></div>' +
      '<div data-r="parent"><label>Matricule de l’enfant <small>(facultatif, pour suivre ses notes)</small><input name="mat" maxlength="30" autocapitalize="characters" placeholder="VRT-001"></label></div>' +
      '<label>Numéro WhatsApp <small data-petit>(celui d’un parent, pour un élève de 6ᵉ à 3ᵉ)</small><input name="tel" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" placeholder="6 97 63 77 39" required></label>' +
      '<label>Identifiant <small>(lettres, chiffres, point ou tiret, sans espace)</small><input name="user" autocomplete="username" autocapitalize="none" spellcheck="false" minlength="3" maxlength="32" pattern="[A-Za-z0-9._\\-]{3,32}" required></label>' +
      '<label class="pw">Mot de passe <small>(6 caractères au moins)</small><input name="pwd" type="password" autocomplete="new-password" minlength="6" maxlength="200" required><button type="button">Afficher</button></label>' +
      champsSecours() + '<label>Code ami <small>(facultatif)</small><input name="ami" maxlength="32" autocapitalize="characters" value="' + esc(codeAmi()) + '"></label>' +
      '<button class="or">Créer mon compte</button><p class="msg ko" role="alert"></p>' +
      '<p class="min">En créant votre compte, vous acceptez les <a href="/legal/cgv.html" target="_blank" rel="noopener">conditions générales de vente</a> et la <a href="/legal/confidentialite.html" target="_blank" rel="noopener">politique de confidentialité</a>.</p></form>' +
      '<p>Déjà un compte ? <button class="li" data-v="connexion">Je me connecte</button></p>' +
      '<p class="min"><a href="/app.html?direct=1#inscription-auteur">Devenir auteur</a> · <a href="/app.html?direct=1#inscription-partenaire">Devenir partenaire</a></p>';
    voirMdp();
    var F = $("form"), touche = false;
    function options(sel, l, vide) { var v = sel.value; sel.innerHTML = (vide ? '<option value="">Choisir</option>' : "") + l.map(function (x) { return "<option>" + esc(x) + "</option>"; }).join(""); if (l.indexOf(v) >= 0) sel.value = v; }
    function serie() { var on = F.r.value === "eleve" && SECOND.test(F.cls.value); $("[data-serie]").hidden = !on; F.serie.required = on; $("[data-petit]").hidden = !(F.r.value === "eleve" && PETIT.test(F.cls.value)); }
    function parcours() { var s = SYS[F.sys.value]; options(F.cls, s.c); options(F.serie, s.s, true); serie(); }
    function profil() { [].forEach.call(M.querySelectorAll("[data-r]"), function (d) { d.hidden = d.getAttribute("data-r") !== F.r.value; }); F.disc.required = F.r.value === "enseignant"; serie(); }
    parcours(); profil();
    F.sys.onchange = parcours; F.cls.onchange = serie; [].forEach.call(F.r, function (x) { x.onchange = profil; });
    F.user.oninput = function () { touche = true; };
    /* Identifiant proposé : prenom.nom, que l'on peut changer. */
    F.pre.onchange = F.nom.onchange = function () { if (touche || !F.pre.value || !F.nom.value) return; F.user.value = (F.pre.value.trim().split(/\s+/)[0] + "." + F.nom.value.trim().split(/\s+/)[0]).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9._-]/g, "").slice(0, 32); };
    F.onsubmit = function (e) {
      e.preventDefault(); if (F.dataset.enCours) return;
      var tel = F.tel.value.replace(/\D/g, ""); if (tel.length < 9) { msg("Numéro WhatsApp incomplet."); F.tel.focus(); return; }
      var r = F.r.value, el = r === "eleve", sy = F.sys.value.split("_"), se = el && F.serie.required ? F.serie.value : "", cl = el ? F.cls.value : "", b = $(".or"), u = F.user.value.trim(), p = F.pwd.value;
      var corps = { user: u, motDePasse: p, nom: F.nom.value.trim(), pre: F.pre.value.trim(), tel: F.tel.value.trim(), question: F.q.value, reponse: F.rep.value, cls: cl, serie: se, role: r, codeParrain: net(F.ami.value) };
      if (el) corps.profil = { sys: sy[0], ens: sy[1], cls: cl, serie: se };
      if (r === "enseignant") corps.discipline = F.disc.value.trim();
      if (r === "parent") corps.childMat = F.mat.value.trim();
      F.dataset.enCours = "1"; msg(""); occupe(b, "Création du compte…");
      fetch("/api/compte.php?action=inscription", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corps) }).then(function (x) { return x.json(); }).then(function (j) {
        if (!j || !j.ok) throw new Error((j && j.error) || "Inscription impossible. Réessayez.");
        return C.connecter(u, p).then(function (k) { if (k && k.ok) apres(); else { aller("connexion"); setTimeout(function () { msg("Compte créé. Connectez-vous.", true); }, 60); } });
      }).catch(function (x) { msg(/fetch|network|json/i.test(x.message) ? "Serveur injoignable. Vérifiez votre connexion, puis réessayez." : x.message); }).then(function () { delete F.dataset.enCours; occupe(b); });
    };
  }

  /* ── MON COMPTE ── */
  function vueCompte() {
    if (!C.jeton()) return vueConnexion();
    function peindre(c) {
      if (!c) { M.innerHTML = '<p class="att">Ouverture de votre compte…</p>'; return; }
      var ens = c.role === "enseignant", k = C.classeApprendre(c);
      var P = [["/apprendre/" + (k ? "?c=" + encodeURIComponent(k) : ""), "r-livre-ouvert", "Apprendre", ens ? "les leçons à projeter et à faire lire" : c.role === "parent" ? "les leçons de votre enfant" : "mes leçons, mes quiz, ma progression", "#0E7C86"],
        ["/plateforme/", "r-copies", "Atelier de Français", "composer une épreuve, préparer un cours", "#1E499B"],
        ["/app.html?espace=1", "r-maison", "Mon espace VÉRITAS", c.role === "parent" ? "notes, absences et paiements" : "documents, classes virtuelles, bulletins", "#B84700"]];
      if (ens) P = [P[1], P[0], P[2]]; else P = [P[0], P[2]].concat(c.role === "eleve" ? [] : [P[1]]);
      M.innerHTML = '<h1>Bonjour ' + esc((c.pre || c.nom || c.user).split(" ")[0]) + '</h1><p class="ch">' + esc([{ eleve: "Élève", enseignant: "Enseignant", parent: "Parent", partenaire: "Partenaire" }[c.role] || "", c.cls, c.serie].filter(Boolean).join(" · ")) + '</p>' +
        (c.attente ? '<p class="msg ko">Votre inscription attend son paiement. <a href="/app.html?espace=1">La terminer</a></p>' : "") +
        '<div class="portes">' + P.map(function (p) { return '<a href="' + esc(p[0]) + '" style="--c:' + p[4] + '"><img src="/assets/3d/' + p[1] + '.webp" width="48" height="48" alt="" style="object-fit:contain"><span><b>' + p[2] + '</b><small>' + p[3] + '</small></span></a>'; }).join("") + '</div>' +
        abos(c, ens) +
        (c.secours === false ? '<h2>Si vous oubliez votre mot de passe</h2><form data-secours>' + champsSecours() + '<button class="or">Enregistrer ma question</button><p class="msg ko" role="alert"></p></form>' : "") +
        '<p style="margin-top:34px"><button class="li" data-quitter>Me déconnecter</button></p>';
      poserSecours();
      $("[data-quitter]").onclick = function () { C.quitter(); aller("connexion", { retour: "", plan: "" }); };
    }
    peindre(C.compte());
    C.moi(true).then(function (c) { if (vueEnCours !== "compte") return; if (c) peindre(c); else if (!C.jeton()) aller("connexion"); else M.innerHTML = '<p class="msg ko">Serveur injoignable. Actualisez la page.</p>'; });
  }

  /* Apprendre et l'Atelier : un seul compte, mais DEUX abonnements. L'un n'ouvre pas l'autre. */
  function abos(c, ens) {
    function de(e) { return c.plans.filter(function (p) { return (p.espace || "apprendre") === e; }); }
    function liste(L) { return '<p>' + L.map(function (p) { return '<b>' + esc(p.nom) + '</b> : actif'; }).join("<br>") + '</p>'; }
    var a = de("apprendre"), t = de("atelier");
    var A = '<h2>Abonnement Apprendre</h2>' + (a.length ? liste(a) + '<p><button class="li" data-v="abonnement">Voir les autres formules</button></p>'
      : '<p>Aucune formule active. Les leçons gratuites restent ouvertes.</p><p><button class="or" data-v="abonnement">Choisir une formule Apprendre</button></p>');
    var T = '<h2>Abonnement Atelier de Français</h2>' + (t.length ? liste(t) : '<p>Aucune formule active. L’Atelier s’essaie gratuitement.</p>') + '<p><a class="li" href="/plateforme/#abo">Voir les formules de l’Atelier</a></p>';
    return ens ? A + T : A + (t.length ? T : "");
  }

  /* ── ABONNEMENT ── */
  function plans() {
    return plansP || (plansP = fetch("/api/public_data.php", { credentials: "omit" }).then(function (r) { return r.json(); }).then(function (j) {
      return ((j && j.elearning_plans) || []).filter(function (p) { return p && p.id && +p.prix > 0 && p.actif !== false; });
    }).catch(function (e) { plansP = null; throw e; }));
  }
  function prix(p) { return +((p.promo && p.promo.prix) || p.prix); }
  function unite(p) { return p.pack ? "jusqu’au 31 juillet" : p.variante === "an" || p.duree === "annuel" ? "pour l’année" : "par mois"; }
  function panne() { M.className = ""; M.innerHTML = '<h1>Abonnement</h1><p class="msg ko">Les tarifs ne se chargent pas. Vérifiez votre connexion.</p><p><button class="or" data-r>Réessayer</button></p>'; $("[data-r]").onclick = dessiner; }
  function vueFormules() {
    M.innerHTML = '<h1>Abonnement Apprendre</h1><p class="att">Chargement des tarifs…</p>';
    plans().then(function (L) {
      if (vueEnCours !== "abonnement") return;
      var c = C.compte(), pub = (c && { enseignant: "enseignant", parent: "parent" }[c.role]) || adresse().q.pour || "eleve", T = { eleve: "Élève", enseignant: "Enseignant", parent: "Famille" };
      var auj = new Date(Date.now() + 36e5).toISOString().slice(0, 10), fins = ["2026-10-16", "2026-11-27", "2027-01-22", "2027-03-05", "2027-04-30", "2027-06-11"], n = 1;
      fins.forEach(function (d, i) { if (auj > d) n = Math.min(6, i + 2); });
      M.className = "large";
      (function liste() {
        /* Packs : la séquence et le trimestre EN COURS d'abord ; les autres restent à la suite. */
        var V = L.filter(function (p) { return (p.public || "eleve") === pub; }), rang = function (p) { return p.packType === "seq" ? (p.packN === n ? 2 : 10 + p.packN) : p.packType === "trim" ? (p.packN === Math.ceil(n / 2) ? 1 : 20 + p.packN) : p.packType ? 0 : p.variante === "an" ? 4 : 3; };
        V.sort(function (a, b) { return rang(a) - rang(b) || prix(a) - prix(b); });
        var K = ["#B2316E", "#1E499B", "#0E7C86", "#5B4FA8", "#007E11", "#B84700"], carte = function (p, i) {
          return '<section class="plan" style="--c:' + K[i % 6] + '"><h3>' + esc(p.nom) + '</h3><span class="min">' + esc(p.cible || "") + '</span><div class="px">' + (prix(p) < +p.prix ? '<s>' + f(p.prix) + '</s> ' : "") + f(prix(p)) + ' F <small>' + unite(p) + '</small></div><ul>' +
            (p.avantages || []).slice(0, 6).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul><button class="or" data-p="' + esc(p.id) + '">Choisir</button></section>'; };
        var tete = pub === "eleve" ? V.filter(function (p) { return rang(p) < 10; }) : V, reste = V.filter(function (p) { return tete.indexOf(p) < 0; });
        M.innerHTML = '<h1>Abonnement Apprendre</h1><p class="ch">Leçons, quiz, épreuves et tuteur. Paiement par MTN MoMo ou Orange Money.</p>' +
          '<p>' + Object.keys(T).map(function (k) { return '<button class="li" data-pub="' + k + '"' + (k === pub ? ' aria-current="true" style="color:var(--m);text-decoration:none"' : "") + '>' + T[k] + '</button>'; }).join(" &nbsp; ") + '</p>' +
          (pub === "enseignant" ? '<p style="margin:18px 0 26px"><b>Vous composez des épreuves de français ?</b> L’Atelier de Français a son propre abonnement. <a class="li" href="/plateforme/#abo">Voir les formules de l’Atelier</a></p>' : "") +
          (V.length ? '<div class="plans">' + tete.map(carte).join("") + '</div>' : '<p>Aucune formule en vente pour ce profil.</p>') +
          (reste.length ? '<details style="margin-top:28px"><summary class="li">Les autres séquences et trimestres</summary><div class="plans" style="margin-top:18px">' + reste.map(carte).join("") + '</div></details>' : "");
        [].forEach.call(M.querySelectorAll("[data-pub]"), function (b) { b.onclick = function () { pub = b.getAttribute("data-pub"); liste(); }; });
        [].forEach.call(M.querySelectorAll("[data-p]"), function (b) { b.onclick = function () { aller("abonnement", { plan: b.getAttribute("data-p") }); }; });
      })();
    }).catch(panne);
  }
  function vuePaiement(id) {
    M.innerHTML = '<h1>Mon abonnement</h1><p class="att">Préparation…</p>';
    plans().then(function (L) {
      if (vueEnCours !== "abonnement") return;
      var p = L.filter(function (x) { return x.id === id; })[0];
      if (!p) { M.innerHTML = '<h1>Cette formule n’est plus proposée</h1><p><button class="or" data-tout>Voir les formules en vente</button></p>'; $("[data-tout]").onclick = function () { aller("abonnement", { plan: "" }); }; return; }
      var resume = '<div class="res"><span><strong>' + esc(p.nom) + '</strong><br><span class="min">' + 'Apprendre · ' + esc(p.cible || "") + ' · ' + unite(p) + '</span></span><b data-m>' + f(prix(p)) + ' F</b></div>';
      /* Une formule s'ouvre SUR UN COMPTE : sans lui, l'octroi serait « sans titulaire ». */
      if (!C.jeton()) {
        M.innerHTML = '<h1>Presque fini</h1>' + resume + '<p>La formule s’ouvre sur votre compte : c’est lui qui garde vos accès sur tous vos appareils.</p><p><button class="or" data-v="inscription">Créer mon compte gratuit</button></p><p><button class="li" data-v="connexion">J’ai déjà un compte</button></p><p><button class="li" data-tout>Changer de formule</button></p>';
        $("[data-tout]").onclick = function () { aller("abonnement", { plan: "" }); }; return;
      }
      C.moi().then(function (c) {
        if (vueEnCours !== "abonnement") return;
        if (!c || !c.id) { if (!C.jeton()) return aller("connexion"); return panne(); }
        payer(p, c, resume);
      });
    }).catch(panne);
  }
  function payer(p, c, resume) {
    var base = prix(p), montant = base, code = "", cap = null, enf = p.enfantsMax | 0;
    M.innerHTML = '<h1>Payer ma formule</h1>' + resume + '<form><label>Numéro qui paie <small>(MTN MoMo ou Orange Money)</small><input name="tel" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" value="' + esc(c.tel) + '" required></label>' +
      '<label>Code ami <small>(facultatif)</small><input name="ami" maxlength="32" autocapitalize="characters" value="' + esc(codeAmi()) + '"></label><p class="min" data-ami></p>' +
      (enf ? '<label>Identifiants des enfants <small>(jusqu’à ' + enf + ', séparés par une virgule ; chacun a son compte gratuit)</small><input name="enf"></label>' : "") +
      '<button class="or">Payer ' + f(base) + ' F</button><p class="msg ko" role="alert"></p></form><p class="min">Compte : ' + esc((c.pre + " " + c.nom).trim() || c.user) + '. Reçu numéroté après le paiement.</p><p><button class="li" data-tout>Changer de formule</button></p>';
    $("[data-tout]").onclick = function () { aller("abonnement", { plan: "" }); };
    var F = $("form"), b = $(".or"), verif = null;
    function afficher() { b.textContent = "Payer " + f(montant) + " F"; $("[data-m]").textContent = f(montant) + " F"; }
    /* La remise se vérifie AVANT de payer : on n'envoie que le montant affiché. */
    function verifier() {
      var k = net(F.ami.value), z = $("[data-ami]"); code = ""; montant = base; afficher();
      if (!k) { z.textContent = ""; return (verif = Promise.resolve()); }
      z.textContent = "Vérification du code…";
      return (verif = fetch("/api/parrainage.php?action=verifier", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + C.jeton() }, cache: "no-store", body: JSON.stringify({ code: k, intent: "subscription", targetId: p.id, montant: base, tel: F.tel.value.replace(/\D/g, "") }) })
        .then(function (r) { return r.json(); }).then(function (j) {
          if (net(F.ami.value) !== k) return;
          if (j && j.ok && +j.remise > 0 && +j.montant > 0 && +j.montant < base) { code = net(j.code || k); montant = +j.montant; afficher(); z.textContent = "Code appliqué : vous économisez " + f(j.remise) + " F."; try { localStorage.setItem("vrt_code_ami", JSON.stringify({ c: code, t: Date.now() })); } catch (e) { } }
          else z.textContent = (j && (j.message || j.error)) || "Code inconnu : le tarif normal s’applique.";
        }).catch(function () { z.textContent = "Vérification impossible : le tarif normal s’applique."; }));
    }
    function sonder() { return fetch("/api/payment_camerpay.php?action=config", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) { cap = j || {}; return cap; }); }
    F.ami.onchange = verifier; verifier(); sonder().catch(function () { });
    F.onsubmit = function (e) {
      e.preventDefault(); if (F.dataset.enCours) return;
      var tel = F.tel.value.replace(/\D/g, "").replace(/^237(?=\d{9}$)/, "");
      if (!/^6\d{8}$/.test(tel)) { msg("Numéro invalide : 9 chiffres, il commence par 6."); F.tel.focus(); return; }
      F.dataset.enCours = "1"; msg("");
      /* La fenêtre s'ouvre PENDANT le clic, sinon le navigateur la bloque. */
      var fen = null; if (!cap || cap.flow !== "manuel") { try { fen = W.open("", "_blank"); } catch (x) { } }
      occupe(b, "Un instant…");
      function fin(t) { if (fen) { try { fen.close(); } catch (x) { } } delete F.dataset.enCours; occupe(b); afficher(); if (t) msg(t); }
      var attendu = montant;
      Promise.resolve(verif).then(function () {
        if (montant !== attendu) { fin("Le montant vient de changer : " + f(montant) + " F. Vérifiez, puis touchez « Payer »."); return; }
        var ref = "CPTE" + Date.now().toString(36).toUpperCase() + alea(6);
        var corps = { ref: ref, montant: montant, label: "Abonnement " + p.nom, intent: "subscription", targetId: p.id, accountId: c.id, clientNom: (c.pre + " " + c.nom).trim(), clientTel: tel };
        if (code) corps.code = code;
        if (enf && F.enf.value.trim()) corps.beneficiaires = F.enf.value.split(/[,;\s]+/).filter(Boolean).slice(0, enf);
        function demarrer(reprise) {
          return (cap ? Promise.resolve(cap) : sonder()).then(function () {
            if (cap.flow === "manuel" || cap.horsService) return manuel();
            if (!cap.canCollect || !cap.publicInitToken || (cap.file && cap.file !== "payment_camerpay.php")) { fin(); W.location.href = "/app.html?direct=1#abonnement?plan=" + encodeURIComponent(p.id); return; }
            return fetch("/api/payment_camerpay.php?action=init", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + cap.publicInitToken }, body: JSON.stringify(corps) })
              .then(function (r) { return r.json().then(function (j) { return [r.status, j]; }); }).then(function (x) {
                var j = x[1] || {}, url = String(j.pay_url || "");
                if (x[0] === 401 && !reprise) { cap = null; return demarrer(true); }   // le jeton public a tourné
                if (j.horsService) return manuel();
                if (x[0] > 201 || !/^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1)[:\/])/i.test(url)) { fin(j.error || "Le paiement n’a pas pu être lancé. Rien n’a été débité."); return; }
                retenir(ref, p.id);
                if (fen && !fen.closed) { fen.location.href = url; attente(ref, p, url); } else W.location.href = url;
              });
          });
        }
        function manuel() {
          return fetch("/api/payment_manuel.php?action=declarer", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corps) }).then(function (r) { return r.json(); }).then(function (j) {
            if (!j || !j.ok) { fin((j && j.error) || "La commande n’a pas été enregistrée. Ne payez pas : réessayez."); return; }
            if (fen) { try { fen.close(); } catch (x) { } }
            retenir(ref, p.id); attenteManuel(ref, p, j.montant || montant, (cap && cap.manuel) || {});
          });
        }
        return demarrer(false);
      }).catch(function () { fin("Serveur de paiement injoignable. Rien n’a été débité."); });
    };
  }
  function alea(n) { var A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", s = "", b = new Uint8Array(n); try { crypto.getRandomValues(b); } catch (e) { for (var i = 0; i < n; i++) b[i] = Math.random() * 256; } for (var k = 0; k < n; k++) s += A[b[k] % 32]; return s; }
  function retenir(ref, plan) { try { localStorage.setItem("vrt_compte_paie", JSON.stringify({ ref: ref, plan: plan, t: Date.now() })); } catch (e) { } }
  function retenu() { try { var o = JSON.parse(localStorage.getItem("vrt_compte_paie") || "null"); return o && Date.now() - o.t < 7 * 864e5 && /^[A-Z0-9]{8,40}$/.test(o.ref) ? o : null; } catch (e) { return null; } }
  function oublier() { try { localStorage.removeItem("vrt_compte_paie"); } catch (e) { } }
  function attente(ref, p, url) {
    vueEnCours = "attente";
    M.innerHTML = '<h1>Terminez le paiement</h1><p>La page de paiement est ouverte dans un autre onglet. Validez avec votre code secret, puis revenez ici.</p><p class="att" data-e>En attente de la confirmation…</p><p><a class="or" href="' + esc(url) + '" target="_blank" rel="noopener">Rouvrir la page de paiement</a></p><p class="min">Référence : ' + esc(ref) + '. Si vous avez déjà payé, ne payez pas une seconde fois : l’accès s’ouvre dès que l’opérateur confirme.</p>';
    suivre(ref, 5000);
  }
  function attenteManuel(ref, p, m, info) {
    vueEnCours = "attente"; var mo = info.momo || {}, or = info.orange || {};
    M.innerHTML = '<h1>Payez par code marchand</h1><p class="ch">Commande enregistrée. Envoyez exactement <b>' + f(m) + ' F</b> à ' + esc(info.titulaire || "VERITAS EDUCATION") + '.</p><div class="code"><p>MTN MoMo : composez ' + esc(mo.ussd || "*126#") + ', code marchand <b>' + esc(mo.codeMarchand || "") + '</b></p><p>Orange Money : composez ' + esc(or.ussd || "#150#") + ', code marchand <b>' + esc(or.codeMarchand || "") + '</b></p></div>' +
      '<p class="att" data-e>En attente de la confirmation…</p><p><a class="or" target="_blank" rel="noopener" href="https://wa.me/' + WA + '?text=' + encodeURIComponent("Bonjour VÉRITAS, j'ai payé " + m + " F pour " + p.nom + ". Référence : " + ref) + '">J’ai payé : prévenir sur WhatsApp</a></p><p class="min">Référence : ' + esc(ref) + '. L’accès s’ouvre dès que le paiement est vu, au plus tard sous 24 h. Vous pouvez fermer cette page.</p>';
    suivre(ref, 15000);
  }
  function suivre(ref, pas) {
    clearInterval(suivi); var essais = 0;
    function voir() {
      if (vueEnCours !== "attente") { clearInterval(suivi); return; }
      if (++essais > 240) { clearInterval(suivi); return; }
      fetch("/api/payment_camerpay.php?action=status&ref=" + encodeURIComponent(ref), { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
        if (vueEnCours !== "attente") return; var e = $("[data-e]"), s = String(j.status || "").toLowerCase();
        if (s === "paid") {
          clearInterval(suivi); oublier();
          return C.moi(true).then(function () {
            M.innerHTML = '<h1>Paiement confirmé</h1><p class="msg ok">' + (j.granted === false ? "Paiement reçu. L’activation est en cours : si l’accès n’apparaît pas d’ici quelques minutes, écrivez-nous au 697 63 77 39 avec la référence " + esc(ref) + "." : "Votre formule Apprendre est active.") + '</p><p><a class="or" href="' + esc(retour() || "/compte/") + '" data-fin>Continuer</a></p>';
            if (!retour()) $("[data-fin]").onclick = function (x) { x.preventDefault(); aller("compte", { plan: "" }); };
          });
        }
        if (s === "failed" || s === "cancelled" || s === "underpaid") {
          clearInterval(suivi); oublier(); if (e) { e.className = "msg ko"; e.textContent = s === "underpaid" ? "Montant incomplet. Écrivez-nous au 697 63 77 39 avec la référence " + ref + "." : "Paiement refusé" + (j.reason ? " : " + j.reason : "") + ". Vous pouvez recommencer."; }
        }
      }).catch(function () { });
    }
    suivi = setInterval(voir, pas); voir();
  }
  document.addEventListener("visibilitychange", function () { if (!document.hidden && vueEnCours === "attente") { var o = retenu(); if (o) suivre(o.ref, 5000); } });

  /* ── ROUTAGE ── */
  var vueEnCours = "";
  function dessiner() {
    var a = adresse(), v = a.vue; clearInterval(suivi); M.className = "";
    vueEnCours = v.split("-")[0] === "inscription" ? "inscription" : v === "abonnement" || v === "connexion" || v === "oubli" ? v : "compte";
    /* Retour de la page de paiement (même onglet), ou commande restée ouverte. */
    if (vueEnCours === "compte" && C.jeton() && !dessiner.vu) { var o = retenu(); if (o) reprendre(o); }
    dessiner.vu = true;
    if (vueEnCours === "connexion") vueConnexion(); else if (vueEnCours === "oubli") vueOubli(); else if (vueEnCours === "inscription") vueInscription(v.slice(12)); else if (vueEnCours === "abonnement") a.q.plan ? vuePaiement(a.q.plan) : vueFormules(); else vueCompte();
    document.title = { connexion: "Se connecter", oubli: "Mot de passe oublié", inscription: "Créer mon compte", abonnement: "Abonnement", compte: "Mon compte" }[vueEnCours] + " · VÉRITAS";
    W.scrollTo(0, 0);
  }
  function reprendre(o) { fetch("/api/payment_camerpay.php?action=status&ref=" + encodeURIComponent(o.ref), { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) { if (String(j.status).toLowerCase() === "paid") { oublier(); C.moi(true).then(function () { if (vueEnCours === "compte") vueCompte(); }); } }).catch(function () { }); }
  M.addEventListener("click", function (e) { var b = e.target.closest("[data-v]"); if (b) aller(b.getAttribute("data-v")); });
  W.addEventListener("hashchange", dessiner);
  dessiner();
})();
