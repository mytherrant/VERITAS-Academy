/* Apprendre — schémas lisibles sur téléphone (26/12/2026).
   Un schéma dessiné pour 640 unités de large tient dans 310 px : ses étiquettes tombaient à 5 px.
   1. les étiquettes grandissent, tant qu'elles ne se touchent pas, restent dans le cadre et dans leur case ;
   2. si cela ne suffit pas, le schéma s'élargit et se fait glisser au doigt.
   Rien n'est réécrit dans le dessin : seulement la taille du texte et la largeur affichée.
   Les cartes mentales et les planches 3D ont leur propre présentation : elles ne sont pas touchées. */
(function (W, D) {
  "use strict";
  if (W.VRT_SCHEMAS) return;
  var CIBLE = "figure.illus svg, .anim-c svg", LISIBLE = 11, LARGE = 760, attente = 0;

  function style() {
    var s = D.createElement("style"); s.id = "schemasCss";
    s.textContent = ".sch-glisse{overflow-x:auto;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;border-radius:12px}" +
      ".sch-glisse>svg{display:block;max-width:none!important;max-height:none!important}" +
      ".sch-aide{display:block;margin:6px 0 0;font:500 13px/1.4 var(--sans,sans-serif);color:#4D5163;text-align:center}" +
      /* réglages des activités : le libellé au-dessus, le curseur dessous, deux par ligne quand la place le permet */
      ".anim-c label.labo-c{display:inline-flex;flex-direction:column;gap:2px;vertical-align:top;box-sizing:border-box;width:calc(50% - 16px);min-width:220px;max-width:100%;margin:0 14px 10px 0;font-size:15px;line-height:1.45}" +
      ".anim-c label.labo-c input[type=range]{width:100%;height:30px;margin:0;accent-color:#1E499B}" +
      ".anim-c label.labo-c select,.anim-c label.labo-c input[type=number],.anim-c label.labo-c input[type=text]{max-width:100%;min-height:40px}" +
      ".anim-c label.labo-c:has(input[type=checkbox]){display:flex;flex-direction:row;align-items:flex-start;gap:8px;width:auto}" +
      "@media(max-width:520px){.anim-c label.labo-c{width:100%;margin-right:0}" +
      /* les boutons ne recouvrent plus ni le titre ni la légende */
      "html body figure.illus .btn-img,html body .anim .btn-img{position:static!important;display:flex;width:max-content;margin:8px auto 0;opacity:1!important}" +
      "html body figure.planche .pl-t{padding-right:46px}}";
    D.head.appendChild(s);
  }
  function boite(t) { try { var b = t.getBBox(); return b.width ? { x: b.x, y: b.y, X: b.x + b.width, Y: b.y + b.height, h: b.height } : null; } catch (e) { return null; } }
  function rel(b, m, n) { /* boîte d'un élément dans le repère du schéma */
    var P = [[b.x, b.y], [b.X, b.y], [b.x, b.Y], [b.X, b.Y]].map(function (p) { return [m.a * p[0] + m.c * p[1] + m.e, m.b * p[0] + m.d * p[1] + m.f]; });
    var x = P.map(function (p) { return p[0]; }), y = P.map(function (p) { return p[1]; });
    return { x: Math.min.apply(0, x), X: Math.max.apply(0, x), y: Math.min.apply(0, y), Y: Math.max.apply(0, y) };
  }
  /* recouvrement de deux étiquettes ; la boîte d'un texte dépasse les lettres : on en retire le haut et le bas */
  function commun(a, b) { var u = (a.Y - a.y) * .17, v = (b.Y - b.y) * .17; return Math.max(0, Math.min(a.X, b.X) - Math.max(a.x, b.x) + 2) * Math.max(0, Math.min(a.Y - u, b.Y - v) - Math.max(a.y + u, b.y + v)); }
  function dans(a, b, m) { return a.x >= b.x - m && a.X <= b.X + m && a.y >= b.y - m && a.Y <= b.Y + m; }

  /* téléphone : les marges vides autour du dessin sont rognées (cadre d'affichage seulement) */
  function rogner(svg, vb) {
    if (svg._rogne) return; svg._rogne = true;
    if (!svg.closest("figure.illus") || /<animate|animation|@keyframes/.test(svg.innerHTML)) return;
    var inv = svg.getScreenCTM(); if (!inv) return; inv = inv.inverse(); var U = null, signe = null;
    Array.prototype.forEach.call(svg.querySelectorAll("rect,circle,ellipse,path,line,polyline,polygon,text,image,use"), function (e) {
      if (e.closest("defs,clipPath,mask,pattern,marker,symbol")) return;
      if (e.tagName === "text" && /^Planche VÉRITAS/.test(e.textContent.trim())) { signe = e; return; }
      var b, m = e.getScreenCTM(); try { b = e.getBBox(); } catch (x) { return; } if (!m || !(b.width || b.height)) return;
      b = rel({ x: b.x, y: b.y, X: b.x + b.width, Y: b.y + b.height }, inv.multiply(m));
      if (e.tagName === "rect" && b.X - b.x >= vb.width * .97 && b.Y - b.y >= vb.height * .97) return;      /* fond */
      U = U ? { x: Math.min(U.x, b.x), y: Math.min(U.y, b.y), X: Math.max(U.X, b.X), Y: Math.max(U.Y, b.Y) } : b;
    });
    if (!U) return; var d = 12, x = Math.max(vb.x, U.x - d), y = Math.max(vb.y, U.y - d), X = Math.min(vb.x + vb.width, U.X + d), Y = Math.min(vb.y + vb.height, U.Y + d);
    if (X - x < vb.width * .3 || Y - y < 20 || (X - x > vb.width * .93 && Y - y > vb.height * .85)) return;
    if (signe) signe.style.display = "none";
    svg.setAttribute("viewBox", [x, y, X - x, Y - y].map(function (v) { return +v.toFixed(1); }).join(" "));
  }

  function regler(svg) {
    if (svg.closest(".cm,.p3d,[data-p3d],button,a") || svg.querySelector(".cm-large")) return;
    var vb = svg.viewBox && svg.viewBox.baseVal; if (!vb || !vb.width) return;
    var glisse = svg.parentNode.classList.contains("sch-glisse") ? svg.parentNode : null, hote = glisse || svg.parentNode;
    var cs = getComputedStyle(hote), dispo = hote.clientWidth - (glisse ? 0 : parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight));
    var r0 = svg.getBoundingClientRect(); if (dispo < 120 || r0.width < 90) return;
    if (dispo < 560) rogner(svg, vb);
    var etat = svg._sch; if (etat && etat.dispo !== dispo) { etat = null; svg.style.width = ""; svg.style.minWidth = ""; }
    if (!etat) etat = svg._sch = { dispo: dispo, f: 9, l: 0 };
    var inv = svg.getScreenCTM(); if (!inv) return; inv = inv.inverse();
    var T = [], textes = svg.querySelectorAll("text");
    Array.prototype.forEach.call(textes, function (t) {
      t.style.fontSize = ""; if (!t.textContent.trim()) return;
      var u = parseFloat(getComputedStyle(t).fontSize), m = t.getScreenCTM(), b = boite(t); if (!m || !b) return;
      m = inv.multiply(m); var e = Math.hypot(m.a, m.b);
      if (/^Planche VÉRITAS/.test(t.textContent.trim())) return;       /* la signature reste discrète */
      T.push({ t: t, u: u, e: e, m: m, b: rel(b, m), bloc: t.querySelectorAll("tspan[dy],tspan[y]").length > 1 });
    });
    if (!T.length) return;
    var k = Math.min(dispo / vb.width, 1.6), petit = Math.min.apply(0, T.map(function (q) { return q.u * q.e; })) * k;
    var veut = LISIBLE / petit; if (veut <= 1.02 && !etat.l) return;
    /* la case qui contient l'étiquette : elle ne doit pas en sortir */
    var cases = []; Array.prototype.forEach.call(svg.querySelectorAll("rect,circle,ellipse"), function (c) {
      var b = boite(c), m = c.getScreenCTM(); if (b && m && b.X - b.x < vb.width * .8) cases.push(rel(b, inv.multiply(m)));
    });
    T.forEach(function (q) { q.c = null; cases.forEach(function (c) { if (dans(q.b, c, 1) && (!q.c || (c.X - c.x) * (c.Y - c.y) < (q.c.X - q.c.x) * (q.c.Y - q.c.y))) q.c = c; }); });
    var cadre = { x: vb.x, y: vb.y, X: vb.x + vb.width, Y: vb.y + vb.height };
    function essai(f) {
      T.forEach(function (q) { var g = Math.min(f, LISIBLE * 1.1 / (q.u * q.e * k)); if (q.bloc) g = Math.min(g, 1.12); q.g = Math.max(1, g); q.t.style.fontSize = q.g > 1 ? (q.u * q.g).toFixed(2) + "px" : ""; });
      T.forEach(function (q) { var b = boite(q.t); q.n = b ? rel(b, q.m) : q.b; });
      return T.every(function (q, i) {
        if (q.g > 1 && ((dans(q.b, cadre, 0) && !dans(q.n, cadre, 0)) || (q.c && !dans(q.n, q.c, 0)))) return false;
        for (var j = i + 1; j < T.length; j++) { var p = T[j], v = commun(q.n, p.n); if (v > commun(q.b, p.b) + .015 * Math.min((q.n.X - q.n.x) * (q.n.Y - q.n.y), (p.n.X - p.n.x) * (p.n.Y - p.n.y))) return false; }
        return true;
      });
    }
    var f = Math.min(veut, etat.f, 2.4); while (f > 1.03 && !essai(f)) f = f > 1.12 ? f - .1 : 1; if (f <= 1.03) essai(f = 1);
    etat.f = Math.max(f, 1);
    var reste = Math.min.apply(0, T.map(function (q) { return q.u * q.e * Math.max(1, q.g); })) * k;
    if (dispo < 560 && reste < 9.5) etat.l = Math.max(etat.l, Math.min(LARGE, Math.round(dispo * 10 / reste)));
    if (etat.l > dispo * 1.06) {
      if (!glisse) {
        glisse = D.createElement("div"); glisse.className = "sch-glisse"; glisse.tabIndex = 0; glisse.setAttribute("role", "group"); glisse.setAttribute("aria-label", "Schéma large : fais-le glisser");
        svg.parentNode.insertBefore(glisse, svg); glisse.appendChild(svg);
        var aide = D.createElement("span"); aide.className = "sch-aide"; aide.textContent = "Fais glisser le schéma pour tout voir"; glisse.parentNode.insertBefore(aide, glisse.nextSibling);
      }
      svg.style.width = etat.l + "px"; svg.style.minWidth = etat.l + "px";
    }
  }

  function passer() { attente = 0; Array.prototype.forEach.call(D.querySelectorAll(CIBLE), function (s) { try { regler(s); } catch (e) { if (W.console) console.warn("Schéma", e); } }); }
  function demander() { if (!attente) attente = setTimeout(passer, 60); }
  function demarrer() {
    style(); passer();
    /* contenu ajouté après coup (partie déverrouillée) ou redessiné par une activité */
    if (W.MutationObserver) new MutationObserver(function (L) {
      for (var i = 0; i < L.length; i++) { var c = L[i].target; if (c.closest && (c.closest(".anim-c,figure.illus") || c.querySelector("figure.illus,.anim-c"))) return demander(); }
    }).observe(D.body, { childList: true, subtree: true });
    var l = W.innerWidth; W.addEventListener("resize", function () { if (W.innerWidth !== l) { l = W.innerWidth; demander(); } });
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(demander);
  }
  W.VRT_SCHEMAS = { passer: passer };
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", demarrer); else demarrer();
})(window, document);
