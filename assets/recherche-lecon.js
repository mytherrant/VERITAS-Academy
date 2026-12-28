/* VÉRITAS — « Chercher une leçon » (28/12/2026). © 2024-2026 Jacques Miterand TAKOU (Mythe Errant).
   Barre posée dans <div data-recherche-lecon></div> (vitrine, accueil d'Apprendre) ;
   loupe dans l'en-tête des autres pages d'Apprendre.
   L'index (titres seulement, apprendre/leger/recherche.json, fabriqué par
   tools/build_apprendre_leger.cjs) ne descend qu'au premier toucher du champ. */
(function () {
  "use strict";
  var W = window, D = document; if (W.VRT_RECHERCHE) return;
  var INDEX = null, N = 0;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function plat(s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/œ/g, "oe").replace(/[^a-z0-9]+/g, " ").trim(); }
  function maClasse() { try { return JSON.parse(localStorage.getItem("vrt_app_classe") || '""') || ""; } catch (e) { return ""; } }
  function charger() {
    if (INDEX) return INDEX;
    /* Un jeton par jour : le fichier change avec les leçons, sans version à tenir à la main. */
    INDEX = fetch("/apprendre/leger/recherche.json?j=" + new Date().toISOString().slice(0, 10)).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) {
      return j.l.map(function (x) { var c = j.c[x[2]], m = j.m[x[3]]; return { id: x[0], t: x[1], c: c, m: m, p: " " + plat(x[1]) + " ", q: " " + plat(m + " " + (SYN[plat(m)] || "") + " " + (x[4] || "")) + " " }; });
    }).catch(function (e) { INDEX = null; throw e; });
    return INDEX;
  }
  var SYN = { mathematiques: "maths math", "physique chimie techno": "pct physique chimie technologie", histoire: "hist", geographie: "geo", philosophie: "philo", informatique: "info tic", anglais: "english", ecm: "education civique citoyennete morale", esf: "economie sociale familiale", "sciences de la vie et de la terre": "svt biologie" };
  /* « 3e », « 3eme », « tle d », « terminale c », « 1ere a », « 2nde » → filtre de classe ; le reste = mots cherchés. */
  function lire(q) {
    var s = " " + plat(q) + " ", c = null;
    s = s.replace(/ ([3-6]) ?(?:e|eme|ieme) /, function (x, n) { c = [n + "e"]; return " "; });
    if (!c) s = s.replace(/ (terminale|tle|premiere|1 ?ere|1 ?re|seconde|2 ?nde|2nd)(?: ([acd]))?(?= )/, function (x, n, l) {
      var b = /^t/.test(n) ? "Tle" : /^(1|p)/.test(n) ? "1re" : "2nde"; c = l ? [b + " " + l.toUpperCase()] : ["A", "C", "D"].map(function (y) { return b + " " + y; }); return " "; });
    return { c: c, mots: s.trim() ? s.trim().split(" ").filter(function (m) { return !/^(l|d|le|la|les|de|du|des|un|une|et|en|a|au|aux|lecon|lecons|cours|sur)$/.test(m); }) : [] };
  }
  /* Rien trouvé ? On assouplit : fin des mots longs (« théâtre » → « théâtral »), puis la classe. */
  function chercher(L, q) {
    var r = lire(q), R = trier(L, q, r); if (R.length || !r.mots.length) return R;
    var c = { c: r.c, mots: r.mots.map(function (m) { return m.length > 5 ? m.slice(0, m.length > 8 ? -3 : -2) : m; }) };
    R = trier(L, q, c); if (R.length || !r.c) return R;
    R = trier(L, q, { c: null, mots: r.mots }); return R.length ? R : trier(L, q, { c: null, mots: c.mots });
  }
  function trier(L, q, r) {
    var mienne = maClasse(), vus = {}, R = [], entier = plat(q);
    if (!r.mots.length && !r.c) return [];
    L.forEach(function (x) {
      if (r.c && r.c.indexOf(x.c) < 0) return;
      var s = 0, i, m, k;
      for (i = 0; i < r.mots.length; i++) {
        m = r.mots[i];
        if ((k = x.p.indexOf(" " + m + " ")) >= 0) s += 12; else if ((k = x.p.indexOf(" " + m)) >= 0) s += 9;
        else if (m.length > 3 && x.p.indexOf(" " + m.replace(/(s|x)$/, "")) >= 0) s += 8;   // « équations » trouve « équation »
        else if (x.q.indexOf(" " + m) >= 0) s += 4; else if (m.length > 3 && x.p.indexOf(m) >= 0) s += 3; else return;
        if (k === 0) s += 4;
      }
      if (entier && x.p.trim() === entier) s += 20;
      if (x.c === mienne) s += 7;
      R.push([s - x.p.length / 200, x]);
    });
    R.sort(function (a, b) { return b[0] - a[0]; });
    /* Même leçon en Tle A, C et D : une ligne, celle de la classe de l'élève d'abord. */
    return R.filter(function (y) { var k = y[1].p + y[1].m + y[1].c.replace(/ .$/, ""); if (vus[k]) return false; return (vus[k] = true); }).map(function (y) { return y[1]; });
  }
  function surligner(t, mots) {
    if (!mots.length) return esc(t);
    return String(t).split(/([A-Za-zÀ-ÿœŒ0-9]+)/).map(function (b, i) { var p = plat(b); return i % 2 && mots.some(function (m) { return p.indexOf(m.length > 5 ? m.slice(0, -2) : m.replace(/(s|x)$/, "")) === 0; }) ? "<b>" + esc(b) + "</b>" : esc(b); }).join("");
  }
  var CSS = ".vrl{position:relative;font-family:Roboto,Poppins,'Segoe UI',Arial,sans-serif;text-align:left;max-width:680px}.vrl *{box-sizing:border-box}" +
    ".vrl-c{display:flex;align-items:center;gap:10px;height:54px;padding:0 6px 0 16px;border:2px solid #1E499B;border-radius:999px;background:#fff}.vrl-c:focus-within{box-shadow:0 0 0 4px rgba(30,73,155,.18)}" +
    ".vrl-c svg{flex:none;color:#1E499B}.vrl input{flex:1;min-width:0;border:0!important;outline:0!important;box-shadow:none!important;background:none!important;padding:0!important;margin:0!important;height:100%;font:400 17px Roboto,Poppins,'Segoe UI',Arial,sans-serif;color:#001136}.vrl input::placeholder{color:#5b6577}.vrl input::-webkit-search-cancel-button{display:none}" +
    ".vrl-b{flex:none;height:42px;padding:0 20px;border:0;border-radius:999px;background:#FFC93C;color:#001136;font:700 16px Roboto,Poppins,'Segoe UI',Arial,sans-serif;cursor:pointer}" +
    ".vrl-r{position:absolute;z-index:60;left:0;right:0;top:calc(100% + 6px);margin:0;padding:6px;list-style:none;background:#fff;border-radius:18px;box-shadow:0 18px 50px rgba(0,17,54,.24);max-height:min(62vh,460px);overflow-y:auto}.vrl-r[hidden]{display:none}" +
    ".vrl-r li{margin:0;padding:0;list-style:none}.vrl-r a{display:block;padding:10px 14px;border-radius:12px;color:#001136;text-decoration:none;font-size:16px;line-height:1.35}.vrl-r a:hover,.vrl-r [aria-selected=true] a{background:#EDF2FB}.vrl-r a b{color:#1E499B;font-weight:700}.vrl-r small{display:block;font-size:14px;color:#4a5568;margin-top:1px}.vrl-r p{margin:0;padding:10px 14px;font-size:15px;color:#4a5568}" +
    ".vrl-l{display:inline-grid;place-items:center;width:42px;height:42px;border:0;background:none;color:#1E499B;cursor:pointer;padding:0}" +
    ".vrl-f{position:fixed;inset:0;z-index:9990;background:rgba(0,17,54,.45);padding:14px}.vrl-f .vrl{margin:0 auto}.vrl-f .vrl-r{max-height:calc(100vh - 110px);max-height:calc(100dvh - 110px)}" +
    "@media (max-width:480px){.vrl-c{height:52px;padding-left:14px}.vrl-b{width:42px;padding:0;font-size:0}.vrl-b::after{content:'\\2192';font-size:20px}}@media print{.vrl,.vrl-l{display:none}}";
  function style() { if (D.getElementById("vrl-css")) return; var s = D.createElement("style"); s.id = "vrl-css"; s.textContent = CSS; D.head.appendChild(s); }
  var LOUPE = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';
  function barre(z) {
    if (z.firstChild) return; style(); var n = ++N, sel = -1, tour = 0, res = [];
    z.innerHTML = '<form class="vrl" role="search"><div class="vrl-c">' + LOUPE + '<input type="search" autocomplete="off" spellcheck="false" enterkeyhint="search" role="combobox" aria-expanded="false" aria-autocomplete="list" aria-controls="vrl' + n + '" aria-label="Chercher une leçon" placeholder="Chercher une leçon"><button class="vrl-b">Chercher</button></div><ul class="vrl-r" id="vrl' + n + '" role="listbox" aria-label="Leçons trouvées" hidden></ul></form>';
    var F = z.firstChild, I = F.querySelector("input"), U = F.querySelector("ul"), cadre = z.closest(".hero-g");   // ce cadre coupe ce qui dépasse
    function ouvrir(o) { U.hidden = !o; if (cadre) cadre.style.overflow = o ? "visible" : ""; I.setAttribute("aria-expanded", o ? "true" : "false"); if (!o) { sel = -1; I.removeAttribute("aria-activedescendant"); } }
    function marquer(i) { sel = i; [].forEach.call(U.children, function (li, k) { li.setAttribute("aria-selected", k === i ? "true" : "false"); if (k === i) { I.setAttribute("aria-activedescendant", li.id); li.scrollIntoView({ block: "nearest" }); } }); }
    function partout(q) { return "/app.html#recherche?q=" + encodeURIComponent(q); }
    function ligne(k, h, corps) { return '<li role="option" aria-selected="false" id="vrl' + n + "-" + k + '"><a tabindex="-1" href="' + esc(h) + '">' + corps + "</a></li>"; }
    function chercherIci() {
      var q = I.value.trim(), t = ++tour; if (plat(q).length < 2) { ouvrir(false); return Promise.resolve(); }
      return charger().then(function (L) {
        if (t !== tour) return; res = chercher(L, q); var mots = lire(q).mots, p = res.slice(0, 8);
        U.innerHTML = p.map(function (x, k) { return ligne(k, "/apprendre/lecon.html?id=" + encodeURIComponent(x.id), surligner(x.t, mots) + "<small>" + esc(x.c + " · " + x.m) + "</small>"); }).join("") +
          ligne(p.length, partout(q), (p.length ? "" : "Aucune leçon ne porte ce titre. ") + "Chercher « " + esc(q) + " » dans tout le site<small>œuvres, corrigés, épreuves, documents</small>");
        sel = -1; ouvrir(true);
      }).catch(function () { if (t !== tour) return; res = []; U.innerHTML = ligne(0, partout(q), "Chercher « " + esc(q) + " » dans tout le site"); ouvrir(true); });
    }
    I.addEventListener("focus", function () { charger().catch(function () { }); if (I.value.trim()) chercherIci(); });
    I.addEventListener("input", chercherIci);
    I.addEventListener("keydown", function (e) {
      var m = U.children.length;
      if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !U.hidden && m) { e.preventDefault(); marquer(e.key === "ArrowDown" ? (sel + 1) % m : (sel <= 0 ? m : sel) - 1); }
      else if (e.key === "Escape" && !U.hidden) { e.preventDefault(); e.stopPropagation(); ouvrir(false); }
    });
    F.addEventListener("submit", function (e) {
      e.preventDefault(); if (!I.value.trim()) { I.focus(); return; }
      var choix = sel; chercherIci().then(function () { var a = U.children[choix < 0 ? 0 : choix]; if (a) W.location.href = a.querySelector("a").href; });
    });
    D.addEventListener("pointerdown", function (e) { if (!F.contains(e.target)) ouvrir(false); });
    return I;
  }
  /* Loupe : la même barre, posée par-dessus la page. */
  function loupe(z) {
    if (z.querySelector(".vrl-l")) return; style(); var b = D.createElement("button"); b.type = "button"; b.className = "vrl-l"; b.setAttribute("aria-label", "Chercher une leçon"); b.title = "Chercher une leçon"; b.innerHTML = LOUPE;
    z.insertBefore(b, z.firstChild);
    b.onclick = function () {
      var f = D.createElement("div"); f.className = "vrl-f"; f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true"); f.setAttribute("aria-label", "Chercher une leçon"); f.innerHTML = "<div></div>"; D.body.appendChild(f);
      function fermer() { f.remove(); b.focus(); }
      f.addEventListener("pointerdown", function (e) { if (e.target === f) { e.preventDefault(); fermer(); } }); f.addEventListener("keydown", function (e) { if (e.key === "Escape") fermer(); });
      barre(f.firstChild).focus();
    };
  }
  W.VRT_RECHERCHE = { barre: barre, loupe: loupe, _lire: lire, _chercher: chercher, _plat: plat };
  function poser() {
    var Z = D.querySelectorAll("[data-recherche-lecon]"); [].forEach.call(Z, barre);
    var h = D.querySelector("header.top .top-d"); if (!Z.length && h && /^\/apprendre\//.test(W.location.pathname)) {
      /* Leçon au téléphone : l'en-tête est plein (série, Enseignant / Élève) ; la loupe suit le fil d'Ariane. */
      var f = D.querySelector(".ariane"), plein = h.querySelector(".vue") && W.matchMedia && W.matchMedia("(max-width:640px)").matches;
      if (!plein) loupe(h); else if (f) { loupe(f); f.querySelector(".vrl-l").style.cssText = "float:right;margin:-8px -6px 0 8px"; }
    }
  }
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", poser); else poser();
})();
