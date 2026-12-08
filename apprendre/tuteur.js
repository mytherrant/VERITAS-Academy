/* VÉRITAS — Apprendre : le tuteur IA (Prof. Ambassa) au pied de chaque leçon.
   L'élève pose une question sur la leçon qu'il lit ; la question part vers
   api/ia_proxy.php avec le texte de la leçon (ce que l'élève voit, rien de plus)
   et le jeton du compte, sa place dans la progression MINESEC (déjà vu / à venir),
   ses objectifs et sa compétence APC. Le serveur ajoute le calibrage de la classe
   et de la matière (ia_calibrage_tuteur). Le SERVEUR fixe aussi le quota du jour d'après la formule
   (table des droits, vrt_droits_formules) : 2 questions par jour sans compte,
   5 avec un compte gratuit ou Starter, 30 en Pro, 100 en Élite et Famille,
   40 / 80 / 150 pour les formules enseignant. Rien n'est compté ici : un
   compteur dans le navigateur se remet à zéro d'un clic.
   Une réponse de refus (429) ne se retente jamais : l'hébergeur bannit une IP
   à six refus par minute, et une classe entière partage une IP. */
(function (W) {
  "use strict";
  var API = "/api/ia_proxy.php", MAXQ = 600, MAXCTX = 7000;
  var PALIERS = { anon: "sans compte", free: "compte gratuit", starter: "Starter", pro: "Pro", elite: "Élite", famille: "Famille",
    prof3: "Prof 3 classes", prof6: "Prof 6 classes", proftout: "Prof toutes matières", profmat1: "Prof 1 matière", profmat2: "Prof 2 matières", teach: "Enseignant", admin: "Administration" };
  var IDEES = ["Explique-moi cette leçon autrement", "Donne-moi un exemple tiré de la vie au Cameroun", "Pose-moi un petit exercice et corrige-le"];

  function jeton() { try { return W.localStorage.getItem("vrt_app_jeton") || W.sessionStorage.getItem("_vrtCT") || ""; } catch (e) { return ""; } }

  /* Texte brut d'un fragment HTML de la leçon (formules et schémas SVG exclus). */
  function texte(html) {
    var d = document.createElement("div");
    d.innerHTML = String(html || "");
    [].forEach.call(d.querySelectorAll("svg,script,style"), function (n) { n.remove(); });
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  }

  /* La leçon telle que l'élève la voit : un abonné envoie la leçon entière,
     un visiteur seulement le début public — le tuteur ne livre pas la suite payante. */
  function contexte(L, M) {
    var t = ["LEÇON : " + L.titre, "CLASSE : " + L.c, "MATIÈRE : " + (M && M.nom || L.m)];
    if (L.chap) t.push("CHAPITRE : " + L.chap);
    if (L.objectifs) t.push("OBJECTIFS : " + L.objectifs.map(texte).join(" ; "));
    if (L.intro) t.push(texte(L.intro));
    (L.parties || []).forEach(function (p) {
      if (p.verrou) return;
      t.push("— " + p.t + " — " + texte(p.html) + (p.retenir ? " À retenir : " + texte(p.retenir) : ""));
    });
    if (!L.verrou && L.revision && L.revision.length) t.push("FICHE DE RÉVISION : " + L.revision.map(texte).join(" ; "));
    var s = t.join("\n");
    return s.length > MAXCTX ? s.slice(0, MAXCTX) + "…" : s;
  }

  /* PLACE DE LA LEÇON DANS LA PROGRESSION HARMONISÉE (VRT_PROG, MINESEC) :
     les leçons déjà vues (ce que l'élève est censé savoir) et celles qui
     suivent (à ne pas supposer acquises). Les séances d'intégration,
     d'évaluation et de remédiation ne sont pas des notions : on les saute. */
  var PAS_NOTION = /int[ée]gration|[ée]valuation|r[ée]m[ée]diation|revision|révision/i;
  function progression(L, M) {
    var out = { avant: [], apres: [], chap: L.chap || "", officiel: L.officiel || "", rang: L.n && L.n < 900 ? L.n : 0 };
    if (!out.rang || !M || !M.minesec) return out;
    var P = (W.VRT_PROG || {})[L.c] || {}, liste = [];
    M.minesec.some(function (cle) {
      var t = [];
      (P[cle] || []).forEach(function (ch) { (ch[1] || []).forEach(function (l) { t.push({ n: l[0], t: String(l[1] || ""), ch: ch[0] }); }); });
      if (t.some(function (x) { return x.n === out.rang; })) { liste = t; return true; }
      return false;
    });
    var i = -1;
    liste.forEach(function (x, k) { if (i < 0 && x.n === out.rang) i = k; });
    if (i < 0) return out;
    function court(x) { return x.t.length > 110 ? x.t.slice(0, 110) + "…" : x.t; }
    out.avant = liste.slice(0, i).filter(function (x) { return !PAS_NOTION.test(x.t); }).slice(-6).map(court);
    out.apres = liste.slice(i + 1).filter(function (x) { return !PAS_NOTION.test(x.t); }).slice(0, 3).map(court);
    return out;
  }

  /* Consignes PROPRES À LA LEÇON. Le niveau de la classe, l'examen visé et les
     critères de la matière sont ajoutés par le serveur (ia_calibrage_tuteur). */
  function consignes(L, M) {
    var pg = progression(L, M), t = [];
    t.push("TUTEUR DE LEÇON — espace Apprendre de VÉRITAS.");
    t.push("Tu réponds à un élève de " + L.c + " qui lit la leçon « " + L.titre + " » (" + (M && M.nom || L.m) + ").");
    t.push("PROGRAMME (progression harmonisée MINESEC) :");
    if (pg.chap) t.push("• Module / chapitre : " + pg.chap);
    if (pg.officiel) t.push("• Leçon " + pg.rang + " de la progression : " + pg.officiel);
    if (L.objectifs && L.objectifs.length) t.push("• Objectifs : à la fin, l'élève sait " + L.objectifs.map(texte).join(" ; ") + ".");
    if (L.apc) t.push("• Compétence visée (APC) — situation de vie : " + texte(L.apc.situation) + " Tâche : " + texte(L.apc.tache));
    t.push("PROGRESSION :");
    t.push(pg.avant.length ? "• Déjà vu cette année (prérequis utilisables) : " + pg.avant.join(" | ") : "• Début de la progression de la matière : ne suppose aucun acquis de cette année.");
    if (pg.apres.length) t.push("• À venir (ne pas supposer acquis) : " + pg.apres.join(" | "));
    t.push("RÈGLES :");
    t.push("• Appuie-toi d'abord sur le texte de la leçon fourni en contexte : mêmes définitions, mêmes notations, même vocabulaire.");
    t.push("• Tutoiement bienveillant ; termine par une courte question ou un mini-défi pour vérifier que l'élève a compris.");
    t.push("• Si la question sort de la leçon ou de l'école, réponds brièvement puis ramène l'élève à la leçon.");
    t.push("• Mise en forme simple : paragraphes, listes « - », **gras** pour les mots-clés. Pas de tableau, pas de LaTeX : écris les formules en clair (x², √, ≤).");
    return t.join("\n");
  }

  /* L'échange précédent accompagne la question suivante (« explique encore »,
     « et pour la question 2 ? ») : sans lui, le tuteur repart de zéro. */
  function avecSuite(question, dernier) {
    if (!dernier) return question;
    var r = String(dernier.r || "");
    return "ÉCHANGE PRÉCÉDENT — l'élève : « " + dernier.q.slice(0, 300) + " » ; toi : « " + (r.length > 700 ? r.slice(0, 700) + "…" : r) + " »\n\n" +
      "NOUVELLE QUESTION DE L'ÉLÈVE : " + question;
  }

  /* Rendu SÛR de la réponse : tout est échappé, puis seuls **gras**, listes et paragraphes sont rétablis. */
  function rendu(s, esc) {
    var lignes = esc(String(s || "").trim()).split(/\n/), out = [], liste = false;
    lignes.forEach(function (l) {
      l = l.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/^#{1,4}\s*/, "");
      var m = /^\s*(?:[-•*]|\d+[.)])\s+(.*)$/.exec(l);
      if (m) { if (!liste) { out.push("<ul>"); liste = true; } out.push("<li>" + m[1] + "</li>"); return; }
      if (liste) { out.push("</ul>"); liste = false; }
      if (l.trim()) out.push("<p>" + l + "</p>");
    });
    if (liste) out.push("</ul>");
    return out.join("");
  }

  function libQuota(q) {
    if (!q || typeof q.limit !== "number") return "";
    var nom = PALIERS[q.tier] || q.tier || "";
    if (q.limit < 0) return "Questions illimitées (" + nom + ").";
    var reste = Math.max(0, q.limit - (q.used || 0));
    return "Il te reste " + reste + " question" + (reste > 1 ? "s" : "") + " aujourd'hui sur " + q.limit + " (" + nom + ").";
  }

  /* ════════ PROF. AMBASSA EN BOUTON FLOTTANT (26/11/2026) ════════
     « L'IA doit s'afficher en bouton flottant et connecté » (Jacques).
     Le tuteur ne vivait qu'au pied de la page leçon. Il est désormais sur
     TOUTES les pages d'Apprendre : une bulle en bas à droite (la photo du
     Prof. Ambassa, un point vert quand l'élève est connecté), qui ouvre un
     panneau de discussion. Les questions partent vers api/ia_proxy.php avec
     le jeton du compte, comme avant : le serveur fixe le quota selon la
     formule. Contexte envoyé :
       · sur une leçon : la leçon telle que l'élève la voit (contexte()) et sa
         place dans la progression (consignes()), inchangés ;
       · ailleurs : la classe, la matière de la page s'il y en a une, et les
         leçons que la progression prévoit cette semaine (calendrier.js). */
  var CTX = null, PANNEAU = null, A0 = null, FIL = [], BLOQUE = false;

  function pageCtx() {
    var A = A0, u = new URLSearchParams(W.location.search), c = u.get("c") || (A && A.lire ? A.lire("classe", "") : "");
    if (A && A.CLASSES && A.CLASSES.indexOf(c) < 0) c = "";
    var m = u.get("m"), M = m && A && A.PAR_ID ? A.PAR_ID[m] : null;
    return { c: c, M: M };
  }
  function semaine(c, M) {
    var Y = W.VRT && W.VRT.annee, A = A0;
    if (!c || !Y || !Y.plan || !A) return [];
    var k = Y.kCourant(), out = [];
    (M ? [M] : A.MATIERES).forEach(function (m) { ((Y.plan(c, m.id) || [])[k] || []).slice(0, M ? 6 : 2).forEach(function (L) { out.push(m.nom + " : " + L.t); }); });
    return out.slice(0, 24);
  }
  function consignesPage(c, M) {
    var t = ["TUTEUR DE L'ESPACE APPRENDRE — VÉRITAS."];
    t.push(c ? "Tu réponds à un élève de " + c + (M ? ", en " + M.nom : "") + " (programme camerounais, progression harmonisée MINESEC)." : "Tu réponds à un élève du secondaire camerounais (programme MINESEC). Demande-lui sa classe si elle compte pour la réponse.");
    var s = semaine(c, M);
    if (s.length) t.push("CETTE SEMAINE, la progression prévoit : " + s.join(" | "));
    t.push("RÈGLES :");
    t.push("• Explique simplement, avec un exemple tiré de la vie au Cameroun quand c'est utile ; tutoiement bienveillant.");
    t.push("• Termine par une courte question ou un mini-défi pour vérifier que l'élève a compris.");
    t.push("• Si la question sort de l'école, réponds brièvement puis ramène l'élève à ses leçons.");
    t.push("• Mise en forme simple : paragraphes, listes « - », **gras** pour les mots-clés. Pas de tableau, pas de LaTeX : écris les formules en clair (x², √, ≤).");
    return t.join("\n");
  }

  function etatConnexion() {
    var ok = !!jeton();
    return ok ? '<span class="amb-st ok"><i></i>Connecté · tes questions comptent sur ta formule</span>'
      : '<span class="amb-st"><i></i>Sans compte : 2 questions par jour · <a href="/app.html#connexion">Se connecter</a></span>';
  }

  function construire() {
    if (PANNEAU || !A0) return;
    var esc = A0.esc;
    var b = document.createElement("button");
    b.type = "button"; b.className = "amb-bulle"; b.setAttribute("aria-haspopup", "dialog"); b.setAttribute("aria-controls", "ambPanneau");
    b.innerHTML = '<img src="/assets/ambassa-avatar.webp" alt="" width="52" height="52" loading="eager"><span class="amb-pt' + (jeton() ? ' ok' : '') + '" aria-hidden="true"></span>' +
      '<span class="amb-lib"><b>Prof. Ambassa</b><small>Une question ?</small></span>';
    b.setAttribute("aria-label", "Poser une question au Prof. Ambassa, ton tuteur IA");
    var p = document.createElement("div");
    p.id = "ambPanneau"; p.className = "amb-p"; p.hidden = true; p.setAttribute("role", "dialog"); p.setAttribute("aria-labelledby", "ambT");
    p.innerHTML = '<div class="amb-h"><img src="/assets/ambassa-avatar.webp" alt="" width="44" height="44"><div><b id="ambT">Prof. Ambassa</b><small>Ton tuteur IA · <span class="amb-sur"></span></small></div>' +
      '<button type="button" class="amb-x" aria-label="Fermer">' + '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>' +
      '<div class="amb-etat"></div>' +
      '<div class="amb-fil" aria-live="polite"><div class="amb-m amb-ia"><p>Bonjour ! Pose-moi ta question : je t\'explique autrement, avec un exemple ou un exercice corrigé.</p></div></div>' +
      '<div class="amb-idees">' + IDEES.map(function (i) { return '<button type="button" data-idee>' + esc(i) + '</button>'; }).join("") + '</div>' +
      '<form class="amb-f" novalidate><label class="vsr" for="ambQ">Ta question</label><textarea id="ambQ" rows="2" maxlength="' + MAXQ + '" placeholder="Écris ta question…"></textarea>' +
      '<button type="submit" class="amb-go" aria-label="Envoyer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>' +
      '<p class="amb-pied">Réponses générées par une IA : vérifie-les avec ton cours.</p>';
    document.body.appendChild(b); document.body.appendChild(p);
    PANNEAU = p;
    b.addEventListener("click", function () { basculer(!(!p.hidden)); });
    p.querySelector(".amb-x").addEventListener("click", function () { basculer(false); });
    W.addEventListener("keydown", function (e) { if (e.key === "Escape" && !p.hidden) basculer(false); });
    [].forEach.call(p.querySelectorAll("[data-idee]"), function (x) { x.addEventListener("click", function () { var q = p.querySelector("textarea"); q.value = x.textContent; q.focus(); }); });
    p.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); envoyer(); });
    p.querySelector("textarea").addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); envoyer(); } });
  }
  function basculer(ouvrir) {
    if (!PANNEAU) return;
    PANNEAU.hidden = !ouvrir;
    document.documentElement.classList.toggle("amb-ouvert", ouvrir);
    if (ouvrir) {
      var c = CTX ? CTX.L.c : pageCtx().c, M = CTX ? CTX.M : pageCtx().M;
      PANNEAU.querySelector(".amb-sur").textContent = CTX ? "sur « " + CTX.L.titre + " »" : (c ? c + (M ? " · " + M.nom : "") : "toutes les matières");
      PANNEAU.querySelector(".amb-etat").innerHTML = etatConnexion();
      var q = PANNEAU.querySelector("textarea"); if (q && !BLOQUE) setTimeout(function () { q.focus(); }, 30);
    }
  }
  function bulleMsg(html, cl) {
    var f = PANNEAU.querySelector(".amb-fil"), d = document.createElement("div");
    d.className = "amb-m " + cl; d.innerHTML = html; f.appendChild(d); f.scrollTop = f.scrollHeight; return d;
  }
  function envoyer() {
    var A = A0, esc = A.esc, q = PANNEAU.querySelector("textarea"), go = PANNEAU.querySelector(".amb-go"), question = q.value.trim();
    if (go.disabled || BLOQUE) return;
    if (question.length < 3) { q.focus(); return; }
    PANNEAU.querySelector(".amb-idees").hidden = true;
    bulleMsg('<p>' + esc(question) + '</p>', "amb-moi");
    var att = bulleMsg('<p class="amb-att">Le Prof. Ambassa réfléchit…</p>', "amb-ia");
    q.value = ""; go.disabled = true;
    var pc = pageCtx(), c = CTX ? CTX.L.c : pc.c, M = CTX ? CTX.M : pc.M, dernier = FIL[FIL.length - 1] || null;
    var corps = { prompt: avecSuite(question.slice(0, MAXQ), dernier), sysPrompt: CTX ? consignes(CTX.L, CTX.M) : consignesPage(c, M),
      ragContext: CTX ? contexte(CTX.L, CTX.M) : semaine(c, M).join("\n"), action: "apprendre_tuteur", classe: c || "", matiere: M ? M.id : (CTX ? CTX.L.m : ""),
      userId: "", plan: jeton() ? "compte" : "anon" };
    var t = jeton(); if (t) corps.token = t;
    fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corps) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { code: r.status, j: j || {} }; }); })
      .then(function (o) {
        var j = o.j;
        if (o.code === 200 && j.text) {
          att.innerHTML = rendu(j.text, esc);
          FIL.push({ q: question, r: j.text });
          var lq = j.cached ? "Réponse déjà validée par un enseignant : elle ne compte pas dans ton quota." : libQuota(j.quota);
          if (lq) PANNEAU.querySelector(".amb-etat").innerHTML = etatConnexion() + '<span class="amb-q">' + esc(lq) + '</span>';
          return;
        }
        if (o.code === 429) {
          BLOQUE = /quota|essais/i.test(j.error || "");
          att.className = "amb-m amb-ia amb-ko";
          att.innerHTML = '<p>' + esc(j.error || "Trop de questions d'un coup. Attends une minute avant de recommencer.") + '</p>' +
            (BLOQUE ? '<p><a class="amb-ab" href="/app.html#tarifs">' + (jeton() ? "Passer à une formule supérieure" : "Créer mon compte gratuit") + '</a></p>' : '');
          if (BLOQUE) { q.disabled = true; q.placeholder = "Ton quota de questions est épuisé pour aujourd'hui."; }
          return;
        }
        att.className = "amb-m amb-ia amb-ko";
        att.innerHTML = '<p>' + esc(j.error || "Le Prof. Ambassa est momentanément indisponible. Réessaie dans quelques instants.") + '</p>';
      })
      .catch(function () { att.className = "amb-m amb-ia amb-ko"; att.innerHTML = "<p>La connexion a échoué. Vérifie ta connexion internet puis réessaie.</p>"; })
      .then(function () { go.disabled = BLOQUE; });
  }

  /* Page leçon : le bandeau au pied de la leçon ouvre la bulle, avec la leçon pour contexte. */
  function monter(racine, L, M, A) {
    if (!L) return;
    A0 = A0 || A; CTX = { L: L, M: M }; construire();
    if (!racine) return;
    var sec = document.createElement("section");
    sec.className = "tuteur";
    sec.setAttribute("aria-labelledby", "tuteurT");
    sec.innerHTML =
      '<div class="tuteur-t"><img src="../assets/ambassa-avatar.webp" alt="" width="44" height="44" loading="lazy">' +
      '<div><h2 id="tuteurT">Une question sur la leçon ?</h2><p>Le Prof. Ambassa, ton tuteur IA, t\'explique autrement, avec un exemple ou un exercice corrigé.</p>' +
      '<button type="button" class="oi-a tuteur-ouvrir" aria-controls="ambPanneau">Poser ma question au Prof. Ambassa <span aria-hidden="true">›</span></button></div></div>';
    racine.appendChild(sec);
    sec.querySelector(".tuteur-ouvrir").addEventListener("click", function () { basculer(true); });
  }

  /* Toutes les autres pages : la bulle seule, contexte de la page. */
  function demarrer() { if (!A0 && W.VRT && W.VRT.app) A0 = W.VRT.app; try { construire(); } catch (e) {} }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer); else setTimeout(demarrer, 0);

  W.VRT = W.VRT || {};
  W.VRT.tuteur = { monter: monter, contexte: contexte, consignes: consignes, progression: progression, avecSuite: avecSuite, rendu: rendu, libQuota: libQuota, ouvrir: function () { basculer(true); } };
})(window);
