/* Chargement léger d'Apprendre (25/12/2026). Remplace lecons.js et charge.js dans les pages :
   d'abord les titres (toutes classes, puis la classe affichée), puis la seule leçon ouverte.
   Fichiers fabriqués par tools/build_apprendre_leger.cjs. S'il en manque un, REPLI sur lecons.js et charge.js.
   <script src="leger.js?v=…" data-mode="lecon | quiz | classe | titres"></script> */
(function () {
  "use strict";
  var W = window, S = document.currentScript, mode = S.getAttribute("data-mode") || "titres", v = (/[?&]v=([^&]+)/.exec(S.src) || [])[1] || "0";
  var q = new URLSearchParams(location.search), id = q.get("id") || "", garde = null, repli = false;
  function ecrire(f) { document.write('<script src="' + f + '"><\/script>'); }
  function puis(code) { document.write("<script>" + code + "<\/script>"); }
  function lecon(k) { var L = W.VRT_LECONS; return L && Object.prototype.hasOwnProperty.call(L, k) ? L[k] : null; }
  function replier() { if (repli) return; repli = true; ecrire(S.getAttribute("data-lecons") || "lecons.js"); if (mode !== "titres") ecrire(S.getAttribute("data-charge") || "charge.js"); }
  /* même règle que charge.js : ?c=, sinon la classe de la leçon, sinon la dernière classe vue, sinon la 3e */
  function classe() {
    var c = q.get("c"), m = /^(6e|5e|4e|3e|2nde-[ac]|1re-[acd]|tle-[acd])-/.exec(id);
    if (m && (mode === "lecon" || !c)) c = m[1].replace(/^(2nde|1re|tle)-(.)/, function (x, a, b) { return (a === "tle" ? "Tle" : a) + " " + b.toUpperCase(); });
    if (!c) { try { c = JSON.parse(localStorage.getItem("vrt_app_classe") || "null"); } catch (e) { } }
    if (!c && !id) c = "3e";
    return /^(6e|5e|4e|3e|2nde [AC]|1re [ACD]|Tle [ACD])$/.test(c || "") ? c : "";
  }
  var ouvrir = mode === "lecon" ? [id] : mode === "quiz" ? (q.get("ids") || "").split(",") : [];
  W.VRT_LECONS = {};
  W.VRT_LG = {
    legeres: function (o) { for (var k in o) W.VRT_LECONS[k] = o[k]; W.VRT_LG.ok = true; },
    pleines: function (o) { ouvrir.forEach(function (k) { if (Object.prototype.hasOwnProperty.call(o, k)) W.VRT_LECONS[k] = o[k]; }); },
    /* les titres sont là : on ouvre les leçons demandées */
    suite: function () {
      if (!W.VRT_LG.ok) { replier(); return; }
      var vus = {}, src = [];
      ouvrir.forEach(function (k) {
        var L = lecon(k); if (!L || !L.f) return;
        if (!vus[L.f]) { vus[L.f] = 1; ecrire("leger/" + L.f); }
        if (mode === "lecon") src = L.src || [];
      });
      if (src.length) { puis("VRT_LG.avant()"); src.forEach(function (f) { ecrire("leger/" + f); }); puis("VRT_LG.apres()"); }
      if (mode === "lecon") ecrire("leger/s-00-carte-mentale.js?v=" + v);
      puis("VRT_LG.fin()");
    },
    /* schémas animés : les sources écrivent dans un registre à part, dont on ne garde que les fonctions */
    avant: function () { garde = W.VRT_LECONS; },
    apres: function () {
      var X = W.VRT_LECONS[id], L; W.VRT_LECONS = garde; L = lecon(id);
      if (X && L && L.parties && X !== L) X.parties.forEach(function (p, i) { if (typeof p.anim === "function" && L.parties[i]) L.parties[i].anim = p.anim; });
    },
    fin: function () { if (ouvrir.some(function (k) { var L = lecon(k); return L && !L.parties; })) replier(); }
  };
  ecrire("leger/cat.js?v=" + v);
  var c = mode === "titres" ? "" : classe();
  if (c) ecrire("leger/c-" + c.toLowerCase().replace(/\s+/g, "-") + ".js?v=" + v);
  puis("VRT_LG.suite()");
})();
