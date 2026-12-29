/* VÉRITAS — le compte commun à Apprendre, à l'Atelier et à l'App (28/12/2026).
   © 2024-2026 Jacques Miterand TAKOU (Mythe Errant).
   Un seul jeton, celui que le SERVEUR émet (vrt_issue_token, 7 jours) :
     localStorage.vrt_app_jeton   partagé par les trois espaces
     sessionStorage._vrtCT        copie que l'App et l'Atelier lisent déjà
     localStorage.vrt_compte      nom, classe, formules : pour l'affichage SEULEMENT,
                                  aucun droit n'en dépend (le serveur tranche toujours)
   Dans Apprendre : pastille « Se connecter / prénom » et progression partagée
   entre appareils (liste fermée ; « Mes notes » et les codes restent ici). */
(function () {
  "use strict";
  var W = window, D = document, K = "vrt_app_jeton", P = "vrt_compte", CLE = "vrt_cle", API = "/api/compte.php?action=";
  if (W.VRT_COMPTE) return;
  function ls(k) { try { return W.localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function pose(k, v) { try { if (v == null || v === "") W.localStorage.removeItem(k); else W.localStorage.setItem(k, v); } catch (e) { } }
  function ss(k) { try { return W.sessionStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function poseS(k, v) { try { if (v) W.sessionStorage.setItem(k, v); else W.sessionStorage.removeItem(k); } catch (e) { } }
  function json(t, d) { try { return JSON.parse(t) || d; } catch (e) { return d; } }
  /* Charge du jeton : lue pour l'affichage et l'échéance, jamais comme preuve. */
  function charge(t) {
    try {
      var b = String(t).split("."); if (b.length !== 2) return null;
      var c = atob(b[0].replace(/-/g, "+").replace(/_/g, "/"));
      return JSON.parse(decodeURIComponent(c.split("").map(function (x) { return "%" + ("0" + x.charCodeAt(0).toString(16)).slice(-2); }).join("")));
    } catch (e) { return null; }
  }
  function valable(t) { var c = t && charge(t); return !!(c && c.u && c.exp * 1000 > Date.now()); }
  function jeton() {
    var a = ls(K), b = ss("_vrtCT");
    if (valable(a)) return a;
    if (valable(b)) { pose(K, b); return b; }
    return "";
  }
  function utilisateur() { var c = charge(jeton()); return c ? String(c.u).toLowerCase() : ""; }
  function compte() { var c = json(ls(P), null), u = utilisateur(); return u && c && String(c.user).toLowerCase() === u ? c : null; }
  function dire() { try { W.dispatchEvent(new Event("vrt-compte")); } catch (e) { } }
  function poser(t, c) {
    if (!valable(t)) return false;
    pose(K, t); poseS("_vrtCT", t);
    if (c) { c.vu = Date.now(); pose(P, JSON.stringify(c)); classeParDefaut(c); }
    dire(); return true;
  }
  /* Quitter = partout. Le jeton d'invité de l'Atelier (« inv. ») n'est pas un compte : il reste. */
  function quitter() {
    pose(K, null); pose(P, null); pose(CLE, null); poseS("_vrtCT", ""); poseS("VERITAS_SES", "");
    if (ls("minesec_token").slice(0, 4) !== "inv.") pose("minesec_token", null);
    dire();
  }
  function demander(action, corps, garder) {
    var o = { method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store", body: JSON.stringify(corps) };
    if (garder && o.body.length < 60000) o.keepalive = true;
    return fetch(API + action, o).then(function (r) { return r.json(); });
  }
  function recu(j) {
    if (j && j.ok) { poser(j.token, j.compte); if (j.cle) pose(CLE, j.cle); return j; }
    if (j && j.raison === "session") { pose(K, null); pose(P, null); poseS("_vrtCT", ""); dire(); }
    return j;
  }
  var enVol = null;
  /* Profil frais : au plus une fois toutes les dix minutes, sauf demande expresse. */
  function moi(force) {
    var t = jeton(), c = compte();
    if (!t) return Promise.resolve(null);
    if (!force && c && Date.now() - (c.vu || 0) < 600000) return Promise.resolve(c);
    if (enVol) return enVol;
    enVol = demander("moi", { token: t }).then(recu).then(function () { enVol = null; return compte(); }, function () { enVol = null; return compte(); });
    return enVol;
  }
  /* Clé d'appareil : reste après l'expiration de la session, pour changer un mot de
     passe oublié sans message. Ne donne accès à rien d'autre ; « quitter » l'efface. */
  function cle() { var t = ls(CLE); return valable(t) ? { cle: t, user: String(charge(t).u) } : null; }
  function connecter(login, mdp) { return demander("connexion", { login: login, password: mdp }).then(recu); }

  /* Classe du compte (« 1ère », « A4 (Lettres-Langues) ») → classe d'Apprendre (« 1re A »). */
  function classeApprendre(c) {
    var n = String((c && c.cls) || "").toLowerCase(), s = String((c && c.serie) || "").trim().charAt(0).toUpperCase(), m;
    if ((m = /^([3-6])\s*(e|è|ème|eme)/.exec(n))) return m[1] + "e";
    var der = / ([acd])\d?$/.exec(n); if (der) s = der[1].toUpperCase();
    if (/technique|année/.test(n)) return "";
    if (/^2nde/.test(n)) return s === "A" || s === "C" ? "2nde " + s : "";
    if (/^1(è|e|é)?re/.test(n)) return /[ACD]/.test(s) ? "1re " + s : "";
    if (/^(terminale|tle)/.test(n)) return /[ACD]/.test(s) ? "Tle " + s : "";
    return "";
  }
  function classeParDefaut(c) {
    if (c.role !== "eleve" || ls("vrt_app_classe")) return;
    var k = classeApprendre(c); if (k) pose("vrt_app_classe", JSON.stringify(k));
  }

  /* ── PROGRESSION D'APPRENDRE ─────────────────────────────────────────── */
  var SIMPLES = ["lus", "xp_lecons", "xp_jours", "xp_quiz", "badges", "xp", "defi_ok", "quiz", "labos", "evalSem", "jours"],
      DATES = ["classe", "niveau", "edt", "edtFait", "objectif", "derniere"], A = "vrt_app_", timer = 0, envoi = false, encore = false;
  function photo() { var o = {}; SIMPLES.concat(DATES).forEach(function (k) { o[k] = ls(A + k); }); return o; }
  function synchroniser(garder) {
    var t = jeton(), u = utilisateur(); if (!t) return Promise.resolve(false);
    if (envoi) { encore = true; return Promise.resolve(false); }
    envoi = true; clearTimeout(timer);
    /* Téléphone partagé : la progression d'un AUTRE compte ne se verse jamais dans celui-ci. */
    var maitre = ls(A + "_proprio");
    if (maitre && maitre !== u) { SIMPLES.concat(DATES, ["_maj"]).forEach(function (k) { pose(A + k, null); }); var c = compte(); if (c) classeParDefaut(c); }
    pose(A + "_proprio", u);
    var avant = photo(), maj = json(ls(A + "_maj"), {}), d = {};
    SIMPLES.forEach(function (k) { if (avant[k]) d[k] = json(avant[k], null); });
    DATES.forEach(function (k) { if (avant[k]) d[k] = { v: json(avant[k], null), t: maj[k] || 1 }; });
    return demander("progression", { token: t, donnees: d }, garder).then(function (j) {
      if (!j || !j.ok) { recu(j); return false; }
      if (jeton() && j.user && j.user.toLowerCase() !== utilisateur()) return false;   // on a changé de compte entre-temps
      poser(j.token);
      var r = j.donnees || {}, neuf = !avant.lus && r.lus && Object.keys(r.lus).length;
      maj = json(ls(A + "_maj"), {});
      SIMPLES.forEach(function (k) { if (r[k] != null && ls(A + k) === avant[k]) pose(A + k, JSON.stringify(r[k])); });
      DATES.forEach(function (k) { if (r[k] && ls(A + k) === avant[k]) { pose(A + k, JSON.stringify(r[k].v)); maj[k] = r[k].t; } });
      pose(A + "_maj", JSON.stringify(maj));
      try { W.dispatchEvent(new CustomEvent("vrt-progression", { detail: { neuf: !!neuf } })); } catch (e) { }
      return true;
    }).catch(function () { return false; }).then(function (ok) { envoi = false; if (encore) { encore = false; bientot(); } return ok; });
  }
  function bientot() { if (!jeton()) return; clearTimeout(timer); timer = setTimeout(synchroniser, 8000); }

  W.VRT_COMPTE = { jeton: jeton, utilisateur: utilisateur, compte: compte, poser: poser, quitter: quitter, moi: moi, connecter: connecter, cle: cle,
    classeApprendre: classeApprendre, synchroniser: synchroniser, bientot: bientot };

  /* ── DANS APPRENDRE : la pastille, puis la progression ───────────────── */
  if (!/^\/apprendre\//.test(W.location.pathname)) return;
  function pastille() {
    var z = D.querySelector("header.top .top-d"); if (!z) return;
    var a = z.querySelector(".vrt-moi");
    if (!a) {
      a = D.createElement("a"); a.className = "vrt-moi"; z.appendChild(a);
      a.style.cssText = "display:inline-flex;align-items:center;gap:7px;min-height:40px;font-weight:700;font-size:15px;color:#1E499B;text-decoration:none;white-space:nowrap";
      a.innerHTML = '<img src="/assets/3d/r-profil.webp" width="28" height="28" alt="" style="width:28px;height:28px;object-fit:contain"><span></span>';
      /* Au téléphone, l'en-tête d'une leçon est déjà plein : le compte s'ouvre depuis l'accueil d'Apprendre. */
      var s = D.createElement("style"); s.textContent = "@media (max-width:640px){header.top .top-d:has(.vue) .vrt-moi{display:none!important}}@media (max-width:480px){header.top .top-d:has(.serie:not([hidden])) .vrt-moi span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}"; D.head.appendChild(s);
    }
    var c = compte(), ici = W.location.pathname + W.location.search;
    a.lastChild.textContent = jeton() ? ((c && (c.pre || c.nom)) || "Mon compte").split(" ")[0].slice(0, 14) : "Se connecter";
    a.title = jeton() ? "Mon compte" : "Se connecter"; a.href = jeton() ? "/compte/" : "/compte/#connexion?retour=" + encodeURIComponent(ici);
  }
  var modifie = false;
  function lancer() {
    pastille(); W.addEventListener("vrt-compte", pastille); W.addEventListener("storage", function (e) { if (e.key === K || e.key === P) pastille(); });
    if (!jeton()) return;
    moi().then(pastille);
    synchroniser().then(function (ok) {
      /* Appareil neuf : la page a été dessinée sans progression ; on la redessine UNE fois. */
      if (ok && /\/apprendre\/(index\.html)?$/.test(W.location.pathname) && neufVu && !ss("_vrtProgVue")) { poseS("_vrtProgVue", "1"); W.location.reload(); }
    });
  }
  var neufVu = false;
  W.addEventListener("vrt-progression", function (e) { if (e.detail && e.detail.neuf) neufVu = true; });
  W.addEventListener("vrt-progression-ecrite", function () { modifie = true; bientot(); });
  D.addEventListener("visibilitychange", function () { if (D.hidden && modifie) { modifie = false; synchroniser(true); } });
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", lancer); else lancer();
})();
