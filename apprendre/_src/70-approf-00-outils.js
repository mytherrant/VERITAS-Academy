/* Outils communs des leçons APPROFONDIES des classes intermédiaires (6e, 5e, 4e, 2nde A, 2nde C), 22/12/2026.
   Gabarit validé : situation-problème (enquete) à 3 hypothèses, 3 parties (définition, formule, méthode, attention,
   à retenir, planches 2D et une planche 3D, indice « fil » qui tranche une hypothèse), dénouement par étapes avec
   formules, transfert, révision, exercice, 10 QCM. Chaque leçon REMPLACE la version courte de même identifiant.
   Les fichiers 70-approf-*.js utilisent window.VRT_AP ; celui-ci doit rester le premier (ordre alphabétique). */
window.VRT_AP = (function () {
  "use strict";
  var C = { NUIT: "#001136", BLEU: "#1E499B", GRIS: "#4D5163", VERT: "#17784D", ORANGE: "#C2540A", ROUGE: "#C62828", OR: "#D4A017", VIOLET: "#7B3F99" };
  function txt(x, y, t, o) { o = o || {}; return "<text x='" + x + "' y='" + y + "' text-anchor='" + (o.a || "middle") + "' font-size='" + (o.s || 12) + "' font-weight='" + (o.w || 700) + "' fill='" + (o.c || C.NUIT) + "'" + (o.halo ? " paint-order='stroke' stroke='#fff' stroke-width='3'" : "") + ">" + t + "</text>"; }
  function svg(w, h, alt, corps) { return "<svg viewBox='0 0 " + w + " " + h + "' role='img' aria-label='" + String(alt).replace(/'/g, "&#39;") + "' font-family='Inter,Arial,sans-serif'><rect width='" + w + "' height='" + h + "' fill='#fff'/>" + corps + "<text x='" + (w - 6) + "' y='" + (h - 5) + "' font-size='8' text-anchor='end' fill='#8A93A6'>Planche VÉRITAS</text></svg>"; }
  function pl2(titre, legende, w, h, alt, corps) { return { type: "2D", titre: titre, legende: legende, svg: svg(w, h, alt, corps) }; }
  function pl3(titre, legende, modele) { return { type: "3d", titre: titre, legende: legende, modele: modele }; }
  function F(nom, f, calcul) { return { nom: nom, f: f, calcul: calcul }; }
  function def(t, h) { return "<div class='def'><b>" + t + "</b>" + h + "</div>"; }
  function ex(t, h) { return "<div class='ex'><b>" + t + "</b>" + h + "</div>"; }
  function astuce(h) { return "<div class='astuce'><b>Astuce pour retenir</b>" + h + "</div>"; }
  function attention(h) { return "<div class='attention'><b>Attention</b>" + h + "</div>"; }
  function formule(h) { return "<p class='formule'>" + h + "</p>"; }
  function methode(t, items) { return "<div class='methode'><b>" + t + "</b><ul>" + items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul></div>"; }
  function tableau(tete, lignes) { return "<table class='donnees'><tr><th>" + tete.join("</th><th>") + "</th></tr>" + lignes.map(function (l) { return "<tr><td>" + l.join("</td><td>") + "</td></tr>"; }).join("") + "</table>"; }
  function seg(x1, y1, x2, y2, c, w, tir) { return "<path d='M" + x1 + " " + y1 + "L" + x2 + " " + y2 + "' stroke='" + (c || C.NUIT) + "' stroke-width='" + (w || 2.5) + "'" + (tir ? " stroke-dasharray='7 5'" : "") + " fill='none'/>"; }
  function ligne(pts, c, w, tir) { return "<polyline points='" + pts.map(function (p) { return p.join(","); }).join(" ") + "' fill='none' stroke='" + (c || C.NUIT) + "' stroke-width='" + (w || 2.5) + "' stroke-linejoin='round'" + (tir ? " stroke-dasharray='7 5'" : "") + "/>"; }
  function point(x, y, c, t, o) { o = o || {}; return "<circle cx='" + x + "' cy='" + y + "' r='5.5' fill='" + (c || C.ROUGE) + "' stroke='#fff' stroke-width='1.5'/>" + (t ? txt(x + (o.dx == null ? 10 : o.dx), y + (o.dy == null ? -8 : o.dy), t, { s: o.s || 12, c: c || C.ROUGE, a: o.a || "start" }) : ""); }
  function rect(x, y, w, h, f, o) { o = o || {}; return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='" + h + "' rx='" + (o.rx || 0) + "' fill='" + f + "'" + (o.st ? " stroke='" + o.st + "'" : "") + "/>"; }
  function bulle(x, y, w, t, c) { return "<rect x='" + x + "' y='" + y + "' width='" + w + "' height='28' rx='12' fill='#fff' stroke='" + (c || "#C9D2E3") + "'/>" + txt(x + w / 2, y + 19, t, { s: 11 }); }
  function perso(x, y, peau, habit) { return "<circle cx='" + x + "' cy='" + y + "' r='11' fill='" + peau + "'/><path d='M" + (x - 14) + " " + (y + 50) + "q0 -36 14 -36t14 36Z' fill='" + habit + "'/><path d='M" + (x - 6) + " " + (y + 50) + "v26M" + (x + 6) + " " + (y + 50) + "v26' stroke='#2E3445' stroke-width='5'/>"; }
  function fleche(x1, y1, x2, y2, c) {
    var a = Math.atan2(y2 - y1, x2 - x1), k = 9, p1 = [x2 - k * Math.cos(a - 0.4), y2 - k * Math.sin(a - 0.4)], p2 = [x2 - k * Math.cos(a + 0.4), y2 - k * Math.sin(a + 0.4)];
    return seg(x1, y1, x2, y2, c, 2.2) + "<path d='M" + x2 + " " + y2 + "L" + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + "L" + p2[0].toFixed(1) + " " + p2[1].toFixed(1) + "Z' fill='" + (c || C.NUIT) + "'/>";
  }
  /* QCM : [question, bonne, faux1, faux2, explication] ; la bonne réponse change de place. */
  function qcm(liste) { return liste.map(function (x, i) { var b = i % 3, r = [x[2], x[3]]; r.splice(b, 0, x[1]); return { q: x[0], r: r, b: b, e: x[4] }; }); }
  /* Remplace une leçon : garde les champs serveur de l'ancienne version (examen, scènes, clé) s'ils existent. */
  function poser(id, o) {
    var a = window.VRT_LECONS[id];
    if (a) ["c", "m", "rang", "cle", "examen", "scenes"].forEach(function (k) { if (a[k] != null && o[k] == null) o[k] = a[k]; });
    VRT_L(id, o);
  }
  return { C: C, txt: txt, svg: svg, pl2: pl2, pl3: pl3, F: F, def: def, ex: ex, astuce: astuce, attention: attention, formule: formule, methode: methode, tableau: tableau,
    seg: seg, ligne: ligne, point: point, rect: rect, bulle: bulle, perso: perso, fleche: fleche, qcm: qcm, poser: poser };
})();
