/* VÉRITAS — Effets des labos, scènes et quiz (v0.1, 21/12/2026). Utilisé par apprendre/labo.js (aperçu en direct)
   et scenes/scene.js (retour de quiz, score). Les étapes guidées et le bandeau de score sont prêts, pas encore branchés.
   Les battles restent volontairement sans animation (temps et données).
   Écrit en ES5 comme labo.js et scene.js. Aucune dépendance.

   L'idée centrale : les 83 labos de labo.js redessinent déjà leur SVG à chaque
   événement « input » de leurs curseurs. Il suffit donc de PILOTER ces curseurs
   (valeur + événement) pour que tout labo existant s'anime, sans toucher à son
   code de dessin. C'est ce que font apercu() et glisser().

   API (window.VFX) :
     apercu(input, opts)        promène un curseur seul jusqu'à ce que l'élève le touche
     glisser(input, cible, ms)  amène un curseur à une valeur en douceur
     compter(el, de, a, ms, d)  fait défiler un nombre (virgule française)
     etapes(boite, liste)       étapes guidées qui se cochent seules → {verifier()}
     bonne(el) / mauvaise(el)   retour de quiz (pop + étincelles / secousse)
     eclats(el, n)              étincelles or et bleu depuis un élément
     score(boite, opts)         bandeau de score + barre d'XP
*/
(function (W, D) {
  "use strict";
  var calme = W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(t, c, h) { var e = D.createElement(t); if (c) e.className = c; if (h != null) e.innerHTML = h; return e; }
  function nb(x, d) { var p = Math.pow(10, d || 0); return String(Math.round(x * p) / p).replace(".", ",").replace("-", "−"); }
  function lisse(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; } // ease-in-out cubique
  function poser(input, v) {
    var pas = +input.step || 1, min = +input.min || 0;
    input.value = Math.round((v - min) / pas) * pas + min;
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }
  /* Visible à l'écran ET onglet au premier plan : sinon on ne calcule rien. */
  function surveiller(cible, cb) {
    var vu = true;
    if ("IntersectionObserver" in W) {
      new IntersectionObserver(function (es) { vu = es[0].isIntersecting; cb(vu && !D.hidden); }, { threshold: .15 }).observe(cible);
    }
    D.addEventListener("visibilitychange", function () { cb(vu && !D.hidden); });
  }

  /* ── 1. Aperçu en direct ───────────────────────────────────────────────
     Le curseur fait des allers-retours (sinusoïde) entre min et max.
     30 images/s suffisent : labo.js réécrit le SVG en entier à chaque input,
     et sur un téléphone d'entrée de gamme 60/s serait du gaspillage. */
  function apercu(input, o) {
    o = o || {};
    var min = o.de != null ? o.de : +input.min, max = o.a != null ? o.a : +input.max;
    var periode = o.periode || 7000, ips = o.ips || 30, pastille = o.pastille || null;
    var actif = !calme, enVue = true, t0 = null, der = 0, raf = 0, fini = false;
    if (calme) return { stop: function () {} };
    input.classList.add("vfx-auto", "vfx-auto-on");
    function image(t) {
      raf = 0;
      if (!actif || !enVue || fini) return;
      if (t0 == null) t0 = t - periode / 4; // on part du milieu, pas du minimum
      if (t - der >= 1000 / ips) {
        der = t;
        var ph = ((t - t0) % periode) / periode, k = .5 - .5 * Math.cos(ph * 2 * Math.PI);
        poser(input, min + (max - min) * k);
      }
      raf = requestAnimationFrame(image);
    }
    function relancer() { if (!raf && actif && enVue && !fini) raf = requestAnimationFrame(image); }
    function stop() {
      fini = true; actif = false; input.classList.remove("vfx-auto-on");
      if (pastille) pastille.classList.add("is-off");
      ["pointerdown", "keydown", "touchstart", "focus"].forEach(function (ev) { input.removeEventListener(ev, stop); });
    }
    ["pointerdown", "keydown", "touchstart", "focus"].forEach(function (ev) { input.addEventListener(ev, stop, { passive: true }); });
    surveiller(input.closest(o.carte || "*") || input, function (v) { enVue = v; relancer(); });
    relancer();
    return { stop: stop };
  }

  /* ── 2. Glisser vers une valeur (scénarios, boutons « essayer 4 poulies ») ── */
  function glisser(input, cible, ms) {
    var dep = +input.value, t0 = null;
    if (calme || !ms) { poser(input, cible); return; }
    (function image(t) {
      if (t0 == null) t0 = t;
      var k = Math.min(1, (t - t0) / ms);
      poser(input, dep + (cible - dep) * lisse(k));
      if (k < 1) requestAnimationFrame(image);
    })(performance.now());
  }

  /* ── 3. Compteur ── */
  function compter(e, de, a, ms, d) {
    if (calme) { e.textContent = nb(a, d); return; }
    var t0 = null; ms = ms || 700;
    // Onglet en arrière-plan : rAF ne tourne plus, on garantit la valeur finale.
    setTimeout(function () { e.textContent = nb(a, d); }, ms + 120);
    requestAnimationFrame(function image(t) {
      if (t0 == null) t0 = t;
      var k = Math.min(1, (t - t0) / ms);
      e.textContent = nb(de + (a - de) * (1 - Math.pow(1 - k, 3)), d);
      if (k < 1) requestAnimationFrame(image);
    });
  }

  /* ── 4. Étapes guidées ─────────────────────────────────────────────────
     liste = [{ titre, txt, test: function(){ return bool } }]
     Appeler verifier() après chaque changement de curseur. Les étapes se
     valident dans l'ordre : on ne coche pas l'étape 3 avant la 2. */
  var COCHE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  function etapes(boite, liste, quandFini) {
    var w = el("section", "vfx-etapes"), n = liste.length, faites = 0;
    w.setAttribute("aria-label", "Étapes d'expérimentation guidées");
    w.innerHTML = '<p class="vfx-etapes-t">Étapes guidées <b>0 / ' + n + '</b></p><div class="vfx-prog"><i></i></div>';
    var cpt = w.querySelector("b"), barre = w.querySelector(".vfx-prog i"), lignes = [];
    var vivant = el("p"); vivant.setAttribute("aria-live", "polite"); vivant.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)";
    liste.forEach(function (s, k) {
      var l = el("div", "vfx-etape " + (k ? "is-attente" : "is-courante"),
        '<span class="vfx-coche">' + COCHE + '</span><p><strong>Étape ' + (k + 1) + ' · ' + s.titre + '</strong>' + s.txt + '</p>');
      lignes.push(l); w.appendChild(l);
    });
    w.appendChild(vivant); boite.appendChild(w);
    function verifier() {
      if (faites >= n) return;
      // Tant qu'un aperçu automatique tourne, ce n'est pas l'élève qui manipule.
      if (boite.ownerDocument.querySelector(".vfx-auto-on")) return;
      var s = liste[faites];
      if (!s.test()) return;
      var l = lignes[faites];
      l.classList.remove("is-courante", "is-attente"); l.classList.add("is-ok");
      eclats(l.querySelector(".vfx-coche"), 10);
      faites++;
      cpt.textContent = faites + " / " + n;
      barre.style.transform = "scaleX(" + faites / n + ")";
      vivant.textContent = "Étape " + faites + " validée.";
      if (faites < n) { lignes[faites].classList.remove("is-attente"); lignes[faites].classList.add("is-courante"); }
      else if (quandFini) quandFini();
    }
    return { verifier: verifier, faites: function () { return faites; } };
  }

  /* ── 5. Retour de quiz ── */
  function rejouer(e, c) { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); }
  function bonne(e) { rejouer(e, "vfx-bon"); eclats(e, 18); }
  function mauvaise(e) { rejouer(e, "vfx-faux"); if (navigator.vibrate && (!navigator.userActivation || navigator.userActivation.hasBeenActive)) navigator.vibrate(35); }

  var COULEURS = ["#FFC93C", "#FFD96B", "#1E499B", "#5B84CB", "#F0B31E"];
  function eclats(e, n) {
    if (calme || !e) return;
    var r = e.getBoundingClientRect(), c = el("div", "vfx-eclats");
    c.style.transform = "translate(" + (r.left + r.width / 2) + "px," + (r.top + r.height / 2) + "px)";
    for (var i = 0; i < (n || 16); i++) {
      var a = (i / n) * 2 * Math.PI + Math.random() * .5, d = 36 + Math.random() * 46, p = el("i", "vfx-eclat");
      p.style.cssText = "background:" + COULEURS[i % COULEURS.length] + ";--x:" + Math.cos(a) * d + "px;--y:" + (Math.sin(a) * d - 14) + "px;--r:" + (Math.random() * 360 - 180) + "deg;--d:" + (560 + Math.random() * 300) + "ms" + (i % 3 ? "" : ";border-radius:50%");
      c.appendChild(p);
    }
    D.body.appendChild(c);
    setTimeout(function () { c.remove(); }, 1000);
  }

  /* ── 6. Bandeau de score ──
     opts = { bons, total, xp, xpAvant, xpMax, titre, sous } */
  function score(boite, o) {
    var w = el("div", "vfx-score");
    w.setAttribute("role", "status");
    w.innerHTML = '<span class="vfx-score-n">0</span><div class="vfx-score-x"><strong>' + (o.titre || "") + '</strong><span>' + (o.sous || "") + '</span>'
      + '<div class="vfx-xp" aria-hidden="true"><i></i></div></div>' + (o.xp ? '<span class="vfx-xp-gain">+' + o.xp + ' XP</span>' : "");
    boite.innerHTML = ""; boite.appendChild(w);
    var n = w.querySelector(".vfx-score-n"), bar = w.querySelector(".vfx-xp i");
    n.innerHTML = "<span>0</span>/" + o.total;
    compter(n.firstChild, 0, o.bons, 600);
    var max = o.xpMax || 100, av = Math.min(1, (o.xpAvant || 0) / max), ap = Math.min(1, ((o.xpAvant || 0) + (o.xp || 0)) / max);
    bar.style.transition = "none"; bar.style.transform = "scaleX(" + av + ")";
    requestAnimationFrame(function () { requestAnimationFrame(function () { bar.style.transition = ""; bar.style.transform = "scaleX(" + ap + ")"; }); });
    if (o.bons / o.total >= .66) setTimeout(function () { eclats(n, 24); }, calme ? 0 : 500);
    return w;
  }

  W.VFX = { apercu: apercu, glisser: glisser, compter: compter, etapes: etapes, bonne: bonne, mauvaise: mauvaise, eclats: eclats, score: score };
})(window, document);
