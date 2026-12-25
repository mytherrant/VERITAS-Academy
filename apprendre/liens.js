/* Fichier GÉNÉRÉ par tools/build_apprendre_liens.cjs depuis tools/liens_apprendre/affichage.js.
   Liens d'une leçon à l'autre : un bloc « Fais le lien » en fin de cours et quelques mots cliquables dans le texte.
   Un lien n'ouvre AUCUN droit : il mène à lecon.html, où le serveur vérifie de nouveau la formule, la classe et la
   séquence (api/apprendre.php) ; hors de ses packs, l'élève lit le message d'abonnement. */
(function (W) {
  "use strict";
  var D = {"6e":"49c5e0a9","3e":"a77896f8","tle-a":"bee82dc8","1re-a":"b6fd2024","4e":"31ca1c46","5e":"331d28d8","tle-c":"51547a2a","tle-d":"b70ae6ad","2nde-c":"463487e7","2nde-a":"99306788","1re-c":"25d56343","1re-d":"923292b0"}, RANG = { "6e": 0, "5e": 1, "4e": 2, "3e": 3, "2nde": 4, "1re": 5, "Tle": 6 };
  var SCIENCE = /^(maths|info|physique|pct|chimie|svt|sciences)$/, LETTRES = /^(francais|philo)$/, LANGUE = /^(anglais|allemand|espagnol|italien|chinois|arabe|latin|grec|ln)$/;
  function rang(c) { return RANG[String(c).split(" ")[0]]; }
  function etiquette(x, L) {
    var d = rang(x[3]) - rang(L.c);
    if (d < 0) return "À revoir d'abord";
    if (d > 0) return "Pour aller plus loin";
    return x[2] === L.m ? "Sur le même thème" : "Dans une autre matière";
  }
  function acces(x) { return x[4] ? "Séquence " + x[4] : "Offerte"; }
  function bloc(T, id, L, A) {
    var l = (T.L[id] || []).map(function (i, k) { var x = T.C[i]; return { x: x, o: (rang(x[3]) < rang(L.c) ? 0 : rang(x[3]) > rang(L.c) ? 3 : x[2] === L.m ? 1 : 2) * 10 + k }; }).sort(function (a, b) { return a.o - b.o; }).map(function (y) { return y.x; });
    if (!l.length) return null;
    var s = document.createElement("section"); s.className = "liees";
    var avant = "", h = "<h2>Fais le lien</h2>";
    l.forEach(function (x) {
      var m = A.PAR_ID[x[2]] || { nom: x[2] }, e = etiquette(x, L);
      if (e !== avant) { h += (avant ? "</ul>" : "") + "<p>" + e + "</p><ul>"; avant = e; }
      h += '<li><a href="lecon.html?id=' + x[0] + '">' + A.esc(x[1]) + "</a> <span>" + A.esc(m.nom) + ", " + A.esc(x[3]) + ", " + acces(x).toLowerCase() + "</span></li>";
    });
    s.innerHTML = h + "</ul>";
    return s;
  }
  /* Au plus 2 mots par partie et 8 par leçon ; une notion n'est liée qu'une fois, jamais vers la leçon ouverte. */
  function mots(T, id, L, racine) {
    if (LANGUE.test(L.m)) return 0;
    var pris = {}, n = 0;
    (T.N[id] || "").split(" ").forEach(function (k) { pris[k] = 1; });
    var liste = Object.keys(T.M).filter(function (w) { var x = T.M[w]; return !pris[x[1]] && T.C[x[0]][0] !== id && (x[2] !== 1 || SCIENCE.test(L.m)) && (x[2] !== 2 || LETTRES.test(L.m)); })
      .sort(function (a, b) { return b.length - a.length; });
    if (!liste.length) return 0;
    var ech = function (w) { w = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/'/g, "['’]"); return w.charAt(0) === w.charAt(0).toLowerCase() ? "[" + w.charAt(0) + w.charAt(0).toUpperCase() + "]" + w.slice(1) : w; };
    var re = new RegExp("(^|[^A-Za-zÀ-ÿœŒ0-9-])(" + liste.map(ech).join("|") + ")(?![A-Za-zÀ-ÿœŒ0-9-])");
    var cle = {}; liste.forEach(function (w) { cle[w.toLowerCase()] = w; });
    [].forEach.call(racine.querySelectorAll('[data-panneau="cours"] .partie[id]'), function (p) {
      var reste = 2, noeuds = [], w = document.createTreeWalker(p, 4), t;
      while ((t = w.nextNode())) if (t.nodeValue.length > 12 && !t.parentNode.closest("a,button,svg,h1,h2,h3,h4,th,figure,summary,details,code,pre,.anim,.katex,.mjx-container,math,.pl-t")) noeuds.push(t);
      for (var i = 0; i < noeuds.length && reste && n < 8; i++) {
        t = noeuds[i]; var m = re.exec(t.nodeValue); if (!m) continue;
        var x = T.M[cle[m[2].replace(/’/g, "'").toLowerCase()]]; if (!x || pris[x[1]]) { if (x) { var suite = t.splitText(m.index + m[0].length); noeuds.splice(i + 1, 0, suite); } continue; }
        pris[x[1]] = 1; reste--; n++;
        var c = T.C[x[0]], a = document.createElement("a"), d = t.splitText(m.index + m[1].length), f = d.splitText(m[2].length);
        a.className = "lien-l"; a.href = "lecon.html?id=" + c[0]; a.title = "Leçon : " + c[1] + " (" + c[3] + ", " + acces(c).toLowerCase() + ")"; a.textContent = m[2];
        d.parentNode.replaceChild(a, d); noeuds.splice(i + 1, 0, f);
      }
    });
    return n;
  }
  function monter(id, L, racine, A) {
    var c = L.c.toLowerCase().replace(/\s+/g, "-"); if (!D[c]) return;
    var s = document.createElement("script"); s.src = "liens-" + c + ".js?v=" + D[c]; s.async = true;
    s.onload = function () {
      var T = W.VRT_LIENS, nav = racine.querySelector("nav.suite"), b; if (!T) return;
      try { b = bloc(T, id, L, A); if (b && nav) nav.parentNode.insertBefore(b, nav); mots(T, id, L, racine); } catch (e) { if (W.console) console.warn("Liens", id, e); }
    };
    document.head.appendChild(s);
  }
  W.VRT = W.VRT || {}; W.VRT.liens = { monter: monter };
})(window);
