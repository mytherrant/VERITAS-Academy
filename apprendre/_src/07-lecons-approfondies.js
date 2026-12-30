/* Leçons APPROFONDIES (16/11/2026) — le gabarit qui doit battre SchoolMouv :
   • enquete : une situation-problème camerounaise STRUCTURÉE (contexte, documents chiffrés, problème,
     tâche, hypothèses) ;
   • chaque partie fait avancer la résolution : p.fil = { html, verdicts: [[hypothèse, "rejetee"|"validee"|"precisee", note]] } ;
   • p.planches : planches 2D (svg) et 3D (modele, moteur planche3d.js, l'élève fait tourner l'objet) ;
   • denouement : étapes du raisonnement, réponse rédigée, situation de transfert.
   Ces trois leçons remplacent les versions courtes (3e-maths-thales, 4e-svt-photosynthese, 3e-geo-mangrove). */
(function () {
  /* petits générateurs de modèles 3D (déterministes : même dessin à chaque chargement) */
  function feuille3D() {
    var o = [], x, z, i;
    o.push({ f: "boite", c: [0, 74, 0], d: [360, 10, 200], coul: "#CFEAA6", dessus: "#E4F5C8", ec: [0, 95, 0] });
    for (x = -162; x <= 162; x += 36) for (z = -80; z <= 80; z += 40)
      o.push({ f: "cylindre", c: [x, 10, z], r: 14, h: 58, n: 10, coul: "#3F8F2A", dessus: "#67B341", ec: [0, 48, 0] });
    for (i = 0; i < 18; i++) {
      x = -150 + (i % 6) * 58 + ((i * 37) % 18 - 9); z = -70 + Math.floor(i / 6) * 70 + ((i * 23) % 16 - 8);
      if (Math.abs(x - 50) < 30) x += 46;
      o.push({ f: "sphere", c: [x, -24 + ((i * 13) % 12 - 6), z], r: 17, n: 8, m: 4, coul: "#93C96F" });
    }
    o.push({ f: "cylindre", axe: "z", c: [50, -28, -100], r: 21, h: 200, n: 14, coul: "#D9E7B2", dessus: "#B9D58A" });
    o.push({ f: "cylindre", axe: "z", c: [50, -28, -101], r: 9, h: 202, n: 10, coul: "#5B8DD6", dessus: "#3E6FB8" });
    o.push({ f: "boite", c: [0, -56, 0], d: [360, 10, 200], coul: "#CFEAA6", ec: [0, -65, 0] });
    [[-120, -40], [-20, 50], [120, -20], [-150, 60]].forEach(function (s) {
      o.push({ f: "sphere", c: [s[0] - 7, -62, s[1]], r: [7, 4, 13], n: 8, m: 4, coul: "#2F7D22", ec: [0, -65, 0] });
      o.push({ f: "sphere", c: [s[0] + 7, -62, s[1]], r: [7, 4, 13], n: 8, m: 4, coul: "#2F7D22", ec: [0, -65, 0] });
    });
    return o;
  }
  function chloroplaste3D() {
    var o = [{ f: "sphere", c: [0, 0, 0], r: [170, 66, 90], n: 18, m: 10, coul: "#9BD67A", op: 0.3, double: true }], g, k;
    var G = [[-110, -10, 10], [-60, 8, -40], [-20, -6, 35], [30, 10, -20], [75, -8, 30], [115, 4, -15], [0, -22, -55]];
    G.forEach(function (p) { for (k = 0; k < 5; k++) o.push({ f: "cylindre", c: [p[0], p[1] - 18 + k * 8, p[2]], r: 19, h: 5, n: 12, coul: "#2E8B3A", dessus: "#4FB35A" }); });
    for (g = 0; g < G.length - 1; g++) { var a = G[g], b = G[g + 1]; o.push({ f: "boite", c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], d: [Math.abs(a[0] - b[0]) + 6, 2, 8], coul: "#58A85F" }); }
    o.push({ f: "sphere", c: [70, 30, 45], r: [22, 13, 16], n: 10, m: 6, coul: "#F3EFE2" });
    return o;
  }
  function mat3D() {
    /* échelle : 26 unités pour 1 m. Mât 9,60 m, ombre 6,40 m ; manche 1,20 m, ombre 0,80 m. */
    var o = [{ f: "boite", c: [-20, -3, 0], d: [460, 6, 240], coul: "#D9C7A0", dessus: "#E3D3AE" }];
    o.push({ f: "boite", c: [-40, 26, 105], d: [320, 52, 36], coul: "#F1E6CF", dessus: "#B5523B", cote: "#E6D7B8" });    /* le bâtiment des classes */
    [-160, -100, -40, 20, 80].forEach(function (x) { o.push({ f: "poly", pts: [[x, 16, 86.5], [x + 30, 16, 86.5], [x + 30, 40, 86.5], [x, 40, 86.5]], coul: "#5B8DD6" }); });
    o.push({ f: "boite", c: [-100, 4, 0], d: [36, 8, 36], coul: "#BFB8AA", dessus: "#D6D0C4" });                       /* socle */
    o.push({ f: "cylindre", c: [-100, 8, 0], r: 3.5, h: 242, n: 10, coul: "#C9CED8", dessus: "#E4E7ED" });           /* le mât */
    o.push({ f: "poly", pts: [[-97, 250, 0], [-77, 250, 0], [-77, 216, 0], [-97, 216, 0]], coul: "#1F8A4C" });         /* vert */
    o.push({ f: "poly", pts: [[-77, 250, 0], [-57, 250, 0], [-57, 216, 0], [-77, 216, 0]], coul: "#C0392B" });         /* rouge */
    o.push({ f: "poly", pts: [[-57, 250, 0], [-37, 250, 0], [-37, 216, 0], [-57, 216, 0]], coul: "#F2C200" });         /* jaune */
    o.push({ f: "poly", pts: [[-67, 239, 0.4], [-65.2, 234.5, 0.4], [-60.5, 234.5, 0.4], [-64.2, 231.5, 0.4], [-62.8, 227, 0.4], [-67, 229.8, 0.4], [-71.2, 227, 0.4], [-69.8, 231.5, 0.4], [-73.5, 234.5, 0.4], [-68.8, 234.5, 0.4]], coul: "#F2C200" });
    o.push({ f: "cylindre", c: [45, 0, 0], r: 2.5, h: 31, n: 8, coul: "#7A4A1E" });                                     /* manche à balai */
    o.push({ f: "poly", pts: [[-100, 0.6, -9], [66, 0.6, -2], [66, 0.6, 2], [-100, 0.6, 9]], coul: "#5E5A52", op: 0.5 });
    o.push({ f: "poly", pts: [[45, 1.2, -3], [66, 1.2, -1], [66, 1.2, 1], [45, 1.2, 3]], coul: "#2E2B26", op: 0.8 });
    o.push({ f: "poly", pts: [[-100, 250, -1.2], [66, 0, -1.2], [66, 0, 1.2], [-100, 250, 1.2]], coul: "#F2B705", op: 0.9 });
    o.push({ f: "sphere", c: [-190, 215, -20], r: 15, n: 10, m: 6, coul: "#FFC93C" });
    return o;
  }
  function estuaire3D() {
    var o = [], i, x, z;
    o.push({ f: "boite", c: [-120, -14, 0], d: [200, 28, 220], coul: "#B98E5A", dessus: "#C9B07E", cote: "#8E6A3E" });       /* terre ferme : la ville */
    o.push({ f: "boite", c: [70, -22, 0], d: [180, 12, 220], coul: "#7A6248", dessus: "#6F5A44", cote: "#5C4A38" });      /* vase */
    o.push({ f: "boite", c: [215, -24, 0], d: [110, 8, 220], coul: "#5C4A38" });
    o.push({ f: "boite", c: [125, -13, 0], d: [290, 3, 220], coul: "#5AA4D8", op: 0.5 });   /* eau de marée haute */
    for (i = 0; i < 6; i++) { x = -190 + (i % 3) * 55; z = -70 + Math.floor(i / 3) * 120; o.push({ f: "boite", c: [x, 14, z], d: [34, 28 + (i * 7) % 20, 34], coul: "#E8E3DA", dessus: "#C0392B" }); }
    for (i = 0; i < 12; i++) {
      x = 10 + (i % 4) * 42 + ((i * 17) % 12); z = -85 + Math.floor(i / 4) * 80 + ((i * 29) % 20 - 10);
      o.push({ f: "cone", c: [x, -16, z], r: 10, r2: 2, h: 16, n: 6, coul: "#6B3E1F" });            /* racines-échasses */
      o.push({ f: "cylindre", c: [x, 0, z], r: 3, h: 22, n: 6, coul: "#6B3E1F" });
      o.push({ f: "sphere", c: [x, 34, z], r: [24, 15, 24], n: 8, m: 4, coul: "#2F8A3B" });
    }
    o.push({ f: "sphere", c: [140, -17, 20], r: [9, 3, 4], n: 8, m: 4, coul: "#FFC93C" });
    o.push({ f: "sphere", c: [100, -17, -40], r: [7, 3, 3], n: 8, m: 4, coul: "#FFC93C" });
    return o;
  }

  /* ════════════════════ SVT 4e — LA PRODUCTION DE LA MATIÈRE VÉGÉTALE ════════════════════ */
  /* (leçon intermédiaire : source privée) */

  /* ════════════════════ MATHS 3e — THALÈS ════════════════════ */
  VRT_L("3e-maths-thales", {
    c: "3e", m: "maths", cle: "Propriété directe de Thalès", titre: "La propriété de Thalès dans le triangle", duree: 35,
    accroche: "Lundi, levée des couleurs : la corde du drapeau a cassé. Combien en acheter ? Un manche à balai et deux ombres suffisent.",
    intro: "Une seule situation te suit toute la leçon : à chaque partie, tu fais un pas de plus vers la hauteur du mât du drapeau de ton collège.",
    objectifs: ["reconnaître une configuration de Thalès (triangles emboîtés ou papillon)", "écrire l'égalité des trois rapports dans le bon ordre", "calculer une longueur inaccessible", "utiliser la réciproque pour prouver un parallélisme"],
    enquete: {
      titre: "La corde du drapeau a cassé",
      svg: "<svg viewBox='0 0 640 250' role='img' aria-label='Cour du collège : le mât du drapeau, un élève tient un manche à balai, les deux ombres se terminent au même point'><rect width='640' height='250' fill='#EAF4FF'/><circle cx='600' cy='36' r='20' fill='#FFC93C'/><rect x='0' y='120' width='640' height='86' fill='#F1E6CF'/><path d='M0 120h640' stroke='#B5523B' stroke-width='10'/><g fill='#5B8DD6'><rect x='30' y='145' width='46' height='32'/><rect x='120' y='145' width='46' height='32'/><rect x='420' y='145' width='46' height='32'/><rect x='510' y='145' width='46' height='32'/></g><rect x='560' y='140' width='34' height='66' fill='#8E6A3E'/><text x='300' y='140' text-anchor='middle' font-size='11' fill='#8E6A3E' font-weight='600'>COLLÈGE — CLASSES DE 3e</text><rect y='204' width='640' height='46' fill='#D9C7A0'/><rect x='180' y='196' width='30' height='10' fill='#BFB8AA'/><path d='M195 198V30' stroke='#AEB4C0' stroke-width='5'/><path d='M195 34h22v26h-22z' fill='#1F8A4C'/><path d='M217 34h22v26h-22z' fill='#C0392B'/><path d='M239 34h22v26h-22z' fill='#F2C200'/><path d='M228 41l2 5h5l-4 3 2 5-5-3-5 3 2-5-4-3h5z' fill='#F2C200'/><path d='M196 60v138' stroke='#7A4A1E' stroke-width='1.2' stroke-dasharray='3 3'/><path d='M195 30L470 204' stroke='#F2B705' stroke-width='2.5' stroke-dasharray='8 5'/><path d='M195 204h275' stroke='#4D4A44' stroke-width='6' opacity='.4'/><path d='M436 204v-22' stroke='#7A4A1E' stroke-width='4'/><g><circle cx='420' cy='166' r='8' fill='#6B4A2A'/><path d='M413 176h14l3 18h-20z' fill='#E9EEF6'/><path d='M411 193h18v12h-18z' fill='#1E3A6E'/><path d='M427 180l9 4' stroke='#6B4A2A' stroke-width='3'/></g><g><circle cx='520' cy='178' r='8' fill='#6B4A2A'/><path d='M513 188h14l3 18h-20z' fill='#E9EEF6'/><path d='M511 205h18v4h-18z' fill='#1E3A6E'/><path d='M500 212h60' stroke='#C0392B' stroke-width='2'/><text x='500' y='226' font-size='10' fill='#C0392B'>double-décamètre</text></g><g font-size='12' font-weight='600' fill='#001136'><text x='120' y='26'>mât du drapeau</text><text x='388' y='158'>Ahmadou</text><text x='536' y='172'>Brenda</text><text x='268' y='242'>ombre du mât : 6,40 m</text></g></svg>",
      legende: "Croquis de la cour, sans souci d'échelle. Les rayons du soleil sont parallèles entre eux.",
      contexte: "<p>Lundi matin, à la levée des couleurs, la corde du drapeau de ton collège a cassé net. Le surveillant général doit en racheter à la quincaillerie : il faut <strong>deux fois la hauteur du mât</strong> (la corde fait l'aller et le retour), plus un mètre pour les nœuds. Personne ne connaît la hauteur du mât, et personne ne va y grimper.</p><p>Le professeur de maths propose à la 3e de trouver la réponse pendant la récréation de 10 h, par grand soleil. Ahmadou tient un <strong>manche à balai bien vertical</strong> dans la cour, à l'endroit exact où le bout de son ombre touche le bout de l'ombre du mât. Brenda mesure au double-décamètre.</p>",
      documents: [
        { t: "Les mesures de Brenda", html: "<table class='donnees'><tr><td>Hauteur du manche à balai</td><td>1,20 m</td></tr><tr><td>Ombre du manche</td><td>0,80 m</td></tr><tr><td>Ombre du mât (du pied au bout)</td><td>6,40 m</td></tr></table>" },
        { t: "Ce que disent les camarades", html: "<p><strong>Ahmadou :</strong> « 6,40 m d'ombre, donc 6,40 m de mât. C'est tout. »</p><p><strong>Kevin :</strong> « Impossible sans connaître l'angle du soleil : il faut la trigonométrie. »</p><p><strong>Brenda :</strong> « Le manche et le mât sont éclairés par le même soleil : leur ombre doit être proportionnelle à leur hauteur. »</p>" }
      ],
      question: "Quelle est la hauteur du mât, et combien de mètres de corde le surveillant doit-il acheter ?",
      tache: "Modélise la situation par une figure, justifie la propriété utilisée, calcule la hauteur du mât, puis la longueur de corde à acheter.",
      hypotheses: [
        "Le mât est aussi haut que son ombre : 6,40 m (Ahmadou).",
        "On ne peut pas conclure sans connaître l'angle des rayons du soleil (Kevin).",
        "Le rapport hauteur / ombre est le même pour le manche et pour le mât (Brenda)."
      ]
    },
    parties: [
      { t: "Modéliser : la configuration de Thalès", html:
        "<p>Pour résoudre un problème concret, on commence par le <strong>traduire en figure</strong>. Nommons les points : <strong>S</strong> le sommet du mât, <strong>A</strong> son pied, <strong>E</strong> le bout commun des deux ombres, <strong>B</strong> le haut du manche à balai et <strong>P</strong> son pied.</p>" +
        "<ul><li>Les points E, P, A sont alignés (sur le sol) ; E, B, S aussi (sur le rayon de soleil).</li><li>Le manche [PB] et le mât [AS] sont tous deux <strong>verticaux</strong>, donc <strong>parallèles</strong>.</li></ul>" +
        "<div class='def'><b>Configuration de Thalès</b>Deux droites sécantes en un point (ici E), coupées par deux droites <strong>parallèles</strong> (ici (PB) et (AS)). On obtient deux triangles « emboîtés » : le petit EPB et le grand EAS.</div>" +
        "<div class='attention'><b>Condition indispensable</b>Sans parallélisme, pas de Thalès. C'est pour cela qu'Ahmadou tient le manche <strong>bien vertical</strong>, comme le mât (vérifie-le avec un fil à plomb : un caillou au bout d'une ficelle).</div>",
        planches: [
          { type: "3d", titre: "La scène en trois dimensions", legende: "Tourne la cour : le rayon de soleil, le sol, le manche et le mât sont dans un même plan vertical. Vu de face, il ne reste qu'une figure plane : deux triangles emboîtés.",
            modele: { h: 420, rx: -12, ry: 34, echelle: 0.95, dy: 120, alt: "Cour du collège en trois dimensions : mât du drapeau, manche à balai, ombres et rayon de soleil", objets: mat3D(),
              etiquettes: [
                { p: [-100, 250, 0], t: "S : haut du mât" },
                { p: [-100, 0, 0], t: "A : pied du mât" },
                { p: [-67, 233, 0], t: "Le drapeau" },
                { p: [45, 31, 0], t: "B : haut du manche", cote: "d" },
                { p: [45, 0, 0], t: "P : pied du manche", cote: "d" },
                { p: [66, 0, 0], t: "E : bout des deux ombres", cote: "d" },
                { p: [-17, 125, 0], t: "Rayon de soleil", cote: "d" }
              ] } },
          { type: "Figure", titre: "Le modèle géométrique", legende: "Sans souci d'échelle. Petit triangle EPB, grand triangle EAS, sommet commun E.", svg:
            "<svg viewBox='0 0 640 240' role='img' aria-label='Triangle EAS rectangle en A avec le segment PB parallèle à AS'><rect width='640' height='240' fill='#fff'/><path d='M80 210H560L80 30Z' fill='#EEF3FC' stroke='#001136' stroke-width='2.5' stroke-linejoin='round'/><path d='M488 210V57' stroke='#fff' stroke-width='0'/><path d='M488 210L560 210L488 183Z' fill='#FFC93C' fill-opacity='.55'/><path d='M488 210v-27' stroke='#C0392B' stroke-width='3'/><path d='M80 196h14v14' fill='none' stroke='#001136'/><path d='M488 196h-12v14' fill='none' stroke='#C0392B'/><g font-size='16' font-weight='600' fill='#001136'><text x='62' y='28'>S</text><text x='62' y='228'>A</text><text x='566' y='228'>E</text><text x='480' y='228'>P</text><text x='478' y='176'>B</text></g><g font-size='12.5' fill='#1E499B'><text x='290' y='232'>EA = 6,40 m</text><text x='506' y='202'>0,8</text><text x='452' y='200'>1,2</text><text x='40' y='126' fill='#C0392B' font-weight='600'>h = ?</text></g></svg>" }
        ],
        fil: { html: "<p>La situation est modélisée : E est le sommet commun, P ∈ [EA], B ∈ [ES], et (PB) // (AS). C'est exactement une configuration de Thalès. On n'a besoin d'<strong>aucun angle</strong> : seulement du parallélisme.</p>", verdicts: [[1, "rejetee", "Le parallélisme du manche et du mât suffit ; aucun angle n'est nécessaire."]] },
        retenir: "Modéliser d'abord : nommer les points, repérer le sommet commun et les deux parallèles." },

      { t: "La propriété de Thalès", html:
        "<div class='def'><b>Propriété (Thalès)</b>Si les points E, P, A d'une part et E, B, S d'autre part sont alignés dans cet ordre, et si (PB) // (AS), alors les longueurs des triangles EPB et EAS sont <strong>proportionnelles</strong> :</div>" +
        "<p class='formule'>EP / EA = EB / ES = PB / AS</p>" +
        "<div class='astuce'><b>Méthode sûre</b>Écris les côtés du <strong>petit triangle en haut</strong>, ceux du <strong>grand en bas</strong>, en partant toujours du <strong>sommet commun</strong> E, et en suivant l'ordre : côté sur la 1re droite, côté sur la 2e droite, côté parallèle.</div>" +
        "<p>On peut aussi le voir comme un <strong>tableau de proportionnalité</strong> : chaque longueur du grand triangle s'obtient en multipliant celle du petit par un même coefficient k (un agrandissement).</p>" +
        "<table class='donnees'><tr><th>Petit triangle EPB</th><td>EP = 0,8</td><td>PB = 1,2</td></tr><tr><th>Grand triangle EAS</th><td>EA = 6,4</td><td>AS = ?</td></tr></table>",
        planches: [{ type: "Figure", titre: "Petit triangle, grand triangle : le même dessin agrandi", legende: "EAS est un agrandissement de EPB de coefficient k = 6,4 ÷ 0,8 = 8.", svg:
          "<svg viewBox='0 0 640 200' role='img' aria-label='Le petit triangle EPB et le grand triangle EAS côte à côte, coefficient 8'><rect width='640' height='200' fill='#fff'/><path d='M40 170h60l-60-75z' fill='#FFE7A3' stroke='#001136' stroke-width='2'/><g font-size='13' fill='#001136'><text x='60' y='190'>0,8</text><text x='8' y='138'>1,2</text></g><path d='M130 120h90' stroke='#1E499B' stroke-width='2.5'/><path d='M220 120l-12-7v14z' fill='#1E499B'/><text x='132' y='108' font-size='14' font-weight='600' fill='#1E499B'>× 8</text><path d='M260 180h360L260 20z' fill='#EEF3FC' stroke='#001136' stroke-width='2'/><g font-size='13' fill='#001136'><text x='420' y='196'>6,4</text><text x='254' y='70' text-anchor='end' fill='#C0392B' font-weight='600'>? = 1,2 × 8</text></g></svg>" }],

        fil: { html: "<p>Pour le mât, la propriété donne : EP / EA = PB / AS, soit 0,8 / 6,4 = 1,2 / AS. Brenda avait raison : le rapport ombre / hauteur est <strong>le même</strong> pour le manche et pour le mât (0,8 / 1,2 = 6,4 / AS).</p>", verdicts: [[2, "validee", "C'est exactement ce que dit la propriété de Thalès : les longueurs sont proportionnelles."]] },
        retenir: "Petit triangle sur grand triangle, sommet commun en premier : EP/EA = EB/ES = PB/AS." },

      { t: "Calculer la longueur inaccessible", html:
        "<p>On ne garde que <strong>les deux rapports utiles</strong> : celui qui contient l'inconnue et celui dont on connaît les deux longueurs.</p>" +
        "<div class='ex'><b>Rédaction modèle</b>Les points E, P, A sont alignés, ainsi que E, B, S. Les droites (PB) et (AS) sont parallèles (toutes deux verticales). D'après la propriété de Thalès : EP / EA = PB / AS, soit 0,8 / 6,4 = 1,2 / AS. Par produit en croix : AS = 6,4 × 1,2 ÷ 0,8 = <strong>9,6 m</strong>.</div>" +
        "<div class='attention'><b>Piège classique</b>Écrire 0,8 / 1,2 = AS / 6,4 mélange les deux triangles dans un même rapport : on obtient environ 4,3 m, un résultat faux. Chaque rapport compare un côté du petit triangle au côté <strong>correspondant</strong> du grand.</div>" +
        "<h3>Vérifier la vraisemblance</h3><p>Le mât dépasse nettement le toit des classes (environ 4 m) : 9,6 m, c'est la hauteur d'un immeuble de trois étages, c'est plausible. Et 9,6 ≠ 6,4 : la hauteur n'est égale à l'ombre que si le soleil est exactement à 45° au-dessus de l'horizon.</p>",
        fil: { html: "<p>Le mât mesure <strong>9,6 m</strong>, soit 3,2 m de plus que son ombre. Ahmadou se trompait : à 10 h, le soleil est déjà haut, plus haut que 45°, et les ombres sont plus courtes que les objets. Corde à acheter : 2 × 9,6 + 1 = <strong>20,2 m</strong>, donc 21 m pour être tranquille.</p>", verdicts: [[0, "rejetee", "AS = 9,6 m alors que l'ombre mesure 6,4 m."]] },
        retenir: "Deux rapports seulement, puis un produit en croix, puis un contrôle de vraisemblance." },

      { t: "La configuration papillon et la réciproque", html:
        "<h3>Le papillon</h3><p>Thalès fonctionne aussi quand les deux triangles sont <strong>opposés par le sommet</strong> : les points sont alignés dans l'ordre M, E, A et N, E, S, avec (MN) // (AS). L'égalité est la même : EM / EA = EN / ES = MN / AS.</p>" +
        "<h3>La réciproque : prouver un parallélisme</h3><div class='def'><b>Réciproque</b>Si E, P, A et E, B, S sont alignés <strong>dans le même ordre</strong> et si EP / EA = EB / ES, alors (PB) et (AS) sont <strong>parallèles</strong>.</div>" +
        "<div class='ex'><b>Exemple</b>Sur le portail du collège, deux barres de fer partent du même coin E. Pour vérifier qu'une traverse [PB] est parallèle au montant [AS], on mesure : EP = 3 dm, EA = 7,5 dm, EB = 4 dm, ES = 10 dm. 3 / 7,5 = 0,4 et 4 / 10 = 0,4 : les rapports sont égaux et l'ordre est le même, donc les droites sont parallèles.</div>" +
        "<div class='astuce'><b>Astuce</b>On calcule les deux rapports <strong>séparément</strong>, puis on compare. Si les rapports sont différents, on conclut grâce à la propriété directe (sa contraposée) que les droites <strong>ne sont pas</strong> parallèles.</div>",
        planches: [{ type: "Figure", titre: "Triangles emboîtés et papillon", legende: "Dans les deux cas : un sommet commun E, deux droites parallèles, des longueurs proportionnelles.", svg:
          "<svg viewBox='0 0 640 210' role='img' aria-label='Configuration emboîtée à gauche, configuration papillon à droite'><rect width='640' height='210' fill='#fff'/><path d='M40 180h220L40 30z' fill='#EEF3FC' stroke='#001136' stroke-width='2'/><path d='M150 180L150 105' stroke='#C0392B' stroke-width='3'/><g font-size='14' font-weight='600' fill='#001136'><text x='24' y='26'>S</text><text x='24' y='198'>A</text><text x='264' y='198'>E</text><text x='145' y='197'>P</text><text x='154' y='102'>B</text></g><text x='66' y='198' font-size='12' fill='#1E499B'>emboîtés</text><path d='M360 40v140L480 110z' fill='#EEF3FC' stroke='#001136' stroke-width='2'/><path d='M480 110L600 70v80z' fill='#FFE7A3' stroke='#001136' stroke-width='2'/><path d='M600 70v80' stroke='#C0392B' stroke-width='3'/><g font-size='14' font-weight='600' fill='#001136'><text x='344' y='40'>S</text><text x='344' y='190'>A</text><text x='474' y='100'>E</text><text x='606' y='160'>M</text><text x='606' y='70'>N</text></g><text x='450' y='206' font-size='12' fill='#1E499B'>papillon</text></svg>" }],
        fil: { html: "<p>Le lendemain, le ciel est couvert : plus d'ombre. Brenda vérifie autrement, par une visée. Allongée dans la cour à 24 m du pied du mât, l'œil au ras du sol, elle tient sa règle de 30 cm bien verticale à 75 cm de son œil : la règle cache exactement le mât. Son œil est le sommet commun de deux triangles emboîtés : 0,75 / 24 = 0,3 / AS, d'où AS = 9,6 m. Deux méthodes, un même résultat : la réponse est fiable.</p>", verdicts: [[2, "validee", "Une seconde configuration de Thalès, sans ombre, confirme 9,6 m."]] },
        retenir: "Propriété directe : calculer une longueur. Réciproque : prouver un parallélisme (rapports égaux et même ordre)." }
    ],
    denouement: {
      titre: "Le mât mesure 9,6 m : il faut 21 m de corde",
      etapes: [
        "Modéliser : E, P, A alignés ; E, B, S alignés ; manche et mât verticaux donc (PB) // (AS) (indice 1).",
        "Appliquer Thalès : EP / EA = PB / AS (indice 2).",
        "Calculer : 0,8 / 6,4 = 1,2 / AS, donc AS = 6,4 × 1,2 ÷ 0,8 = 9,6 m (indice 3).",
        "Contrôler par une visée : 0,75 / 24 = 0,3 / AS donne aussi 9,6 m (indice 4).",
        "Répondre à la question posée : corde = 2 × 9,6 + 1 = 20,2 m, on achète 21 m."
      ],
      reponse: "<p>Dans le triangle EAS, P ∈ [EA] et B ∈ [ES]. Le manche à balai et le mât sont verticaux, donc (PB) // (AS). D'après la propriété de Thalès : EP / EA = PB / AS, c'est-à-dire 0,8 / 6,4 = 1,2 / AS. D'où AS = 6,4 × 1,2 ÷ 0,8 = 9,6. Le mât mesure <strong>9,6 m</strong>. La corde fait l'aller et le retour : 2 × 9,6 = 19,2 m, plus 1 m pour les nœuds, soit 20,2 m. Monsieur le surveillant, achetez <strong>21 m de corde</strong>.</p>",
      transfert: "<p>Pendant le camp de vacances à Dschang, les scouts veulent tendre une corde au-dessus de la Menoua sans traverser. Sur leur rive, ils repèrent un arbre en face (point R), plantent des piquets et obtiennent un papillon : EM = 4 m, MN = 3 m, EA = 20 m, avec (MN) // (AR). Fais la figure, puis calcule la largeur AR de la rivière. Quelle longueur de corde prévoir s'il faut 2 m de plus de chaque côté pour l'attacher ?</p>"
    },
    revision: [
      "Configuration : un <strong>sommet commun</strong>, deux droites sécantes, deux droites <strong>parallèles</strong>.",
      "Égalité : <strong>EP/EA = EB/ES = PB/AS</strong> (petit triangle en haut, grand en bas).",
      "Deux formes : triangles <strong>emboîtés</strong> ou <strong>papillon</strong>.",
      "Calcul : garder deux rapports, faire un <strong>produit en croix</strong>, contrôler la vraisemblance.",
      "Réciproque : rapports égaux <strong>et</strong> points dans le même ordre ⇒ droites parallèles.",
      "Rapports différents ⇒ droites non parallèles.",
      "Application : mesurer la hauteur d'un mât, d'un arbre ou d'un bâtiment avec un bâton et deux ombres (rayons du soleil parallèles)."
    ],
    exo: "<p>Dans un triangle EFG, R ∈ [EF] et S ∈ [EG] avec (RS) // (FG). ER = 4 cm, EF = 10 cm, EG = 15 cm, FG = 12 cm. Calcule ES et RS. <em>(Réponses : ES = 6 cm ; RS = 4,8 cm.)</em></p>",
    quiz: [
      { q: "Quelle condition est obligatoire pour appliquer Thalès dans ABC avec M ∈ [AB] et N ∈ [AC] ?", r: ["(MN) parallèle à (BC)", "AM = AN", "ABC rectangle"], b: 0, e: "Sans parallélisme, les rapports ne sont pas égaux." },
      { q: "AM = 2, AB = 6, BC = 9. Combien vaut MN ?", r: ["3", "4,5", "27"], b: 0, e: "2/6 = MN/9, donc MN = 9 × 2 ÷ 6 = 3." },
      { q: "Quelle égalité est juste (M ∈ [AB], N ∈ [AC], (MN) // (BC)) ?", r: ["AM/AB = AN/AC", "AM/AN = AB/BC", "AB/AM = AC/MN"], b: 0, e: "Petit triangle sur grand triangle, côtés correspondants." },
      { q: "Un bâton de 1 m fait une ombre de 0,5 m ; un poteau fait une ombre de 4 m. Sa hauteur ?", r: ["8 m", "2 m", "4,5 m"], b: 0, e: "0,5/4 = 1/h, donc h = 8 m." },
      { q: "Dans l'enquête du mât, pourquoi (PB) // (AS) ?", r: ["Le manche et le mât sont tous deux verticaux", "Les ombres ont la même longueur", "Le soleil est à 45°"], b: 0, e: "Deux droites verticales sont parallèles." },
      { q: "Quelle égalité est fausse pour le mât ?", r: ["0,8 / 1,2 = AS / 6,4", "0,8 / 6,4 = 1,2 / AS", "1,2 / AS = 0,8 / 6,4"], b: 0, e: "Elle mélange les deux triangles dans un même rapport." },
      { q: "Dans la configuration papillon, les deux triangles…", r: ["sont opposés par le sommet commun", "ont un côté commun", "sont toujours rectangles"], b: 0, e: "Les points sont alignés de part et d'autre de E." },
      { q: "EP = 3, EA = 7,5, EB = 4, ES = 10, même ordre. Les droites (PB) et (AS) sont…", r: ["parallèles", "sécantes", "on ne peut pas savoir"], b: 0, e: "3/7,5 = 0,4 = 4/10 : la réciproque s'applique." },
      { q: "EP/EA = 0,4 et EB/ES = 0,5. On conclut que…", r: ["(PB) et (AS) ne sont pas parallèles", "(PB) et (AS) sont parallèles", "le triangle est isocèle"], b: 0, e: "Si elles étaient parallèles, les rapports seraient égaux." },
      { q: "Le mât mesure 9,6 m. Combien de corde faut-il (aller-retour + 1 m de nœuds) ?", r: ["20,2 m", "10,6 m", "19,2 m"], b: 0, e: "2 × 9,6 + 1 = 20,2 m." }
    ],
    examen: { t: "Thalès au BEPC : sujets corrigés", href: "/corriges/" }
  });

  /* ════════════════════ GÉOGRAPHIE 3e — LA MANGROVE ════════════════════ */
  VRT_L("3e-geo-mangrove", {
    c: "3e", m: "geo", cle: "La mangrove", titre: "Dossier : la mangrove", duree: 30,
    scenes: ["3e-geo-mangrove-douala"],
    accroche: "Raser une forêt de vase pour construire : bonne affaire pour le quartier, ou catastrophe pour les pêcheurs ?",
    intro: "Une étude de cas te guide de bout en bout : un projet immobilier menace la mangrove d'un quartier de pêcheurs de Douala. À toi de rendre un avis argumenté.",
    objectifs: ["localiser et décrire la mangrove camerounaise", "expliquer ses fonctions écologiques et économiques", "identifier les menaces et leurs acteurs", "argumenter et proposer des solutions d'aménagement durable"],
    enquete: {
      titre: "Le chef de quartier de Youpwe demande votre avis",
      contexte: "<p>Le samedi, tu accompagnes ton oncle Ebongue, pêcheur à <strong>Youpwe</strong>, quartier de pêcheurs au bord du Wouri, à Douala. Pendant qu'il répare ses filets, il se plaint : « Avant, je remplissais deux bassines de crevettes. Aujourd'hui, à peine une. » Sa voisine, Mama Ngo'o, qui fume le poisson pour le vendre au marché, ajoute que l'eau est entrée dans sa cuisine à la dernière grande marée.</p><p>Au même moment, un promoteur propose au chef de quartier de <strong>raser 10 hectares de mangrove</strong> pour construire des logements et un petit port de plaisance. Il promet du travail et des routes. Le chef, qui sait que tu es au club environnement de ton collège, te demande un avis écrit avant la réunion du conseil.</p>",
      documents: [
        { t: "Le relevé de la coopérative (données de l'exercice)", html: "<table class='donnees'><tr><th>Année</th><th>Mangrove proche (ha)</th><th>Crevettes débarquées (t/an)</th></tr><tr><td>2014</td><td>60</td><td>42</td></tr><tr><td>2019</td><td>48</td><td>33</td></tr><tr><td>2024</td><td>38</td><td>25</td></tr></table>", source: "Chiffres fictifs, construits pour l'exercice." },
        { t: "La parole de Mama Ngo'o, fumeuse de poisson", html: "<p>« Pour fumer le poisson, il nous faut du bois. Le bois de palétuvier brûle longtemps et donne un bon goût. Si on nous l'interdit, avec quoi allons-nous travailler ? »</p>" },
        { t: "Ce que dit le promoteur", html: "<p>« La mangrove, c'est de la vase et des moustiques. Nous allons remblayer, assainir et créer de la valeur. »</p>" }
      ],
      question: "Faut-il autoriser la destruction de 10 hectares de mangrove à Youpwe ?",
      tache: "Rédige pour le chef de quartier un avis argumenté de huit à dix lignes, appuyé sur les documents et sur la leçon, avec au moins deux propositions concrètes.",
      hypotheses: [
        "La baisse des crevettes s'explique uniquement par la surpêche, la mangrove n'y est pour rien.",
        "La mangrove n'est que de la vase inutile : la raser ne coûterait rien au quartier.",
        "On peut concilier les besoins des habitants (bois, logement) et la protection de la mangrove."
      ]
    },
    parties: [
      { t: "Une forêt entre terre et mer", html:
        "<p>La <strong>mangrove</strong> est une forêt littorale des régions tropicales. Elle pousse dans la <strong>zone de balancement des marées</strong>, là où l'eau douce des fleuves se mélange à l'eau de mer : une eau <strong>saumâtre</strong>.</p>" +
        "<ul><li>Ses arbres, les <strong>palétuviers</strong>, supportent le sel et l'immersion deux fois par jour.</li><li>Ils tiennent dans la vase grâce à des <strong>racines-échasses</strong> arquées ; certains respirent par des racines dressées hors de la vase.</li><li>Le sol est une <strong>vase</strong> molle, pauvre en dioxygène, riche en débris végétaux.</li></ul>" +
        "<p>Au Cameroun, la mangrove borde surtout l'<strong>estuaire du Wouri</strong> autour de Douala, l'embouchure de la Sanaga et la région du <strong>Rio del Rey</strong> au nord-ouest, près du Nigeria.</p>",
        planches: [
          { type: "Croquis", titre: "Douala et la mangrove de l'estuaire du Wouri", legende: "Croquis simplifié, sans échelle : la ville s'étend sur la terre ferme, la mangrove occupe les rives basses et les îles de l'estuaire.", svg:
            "<svg viewBox='0 0 640 300' role='img' aria-label='Croquis de l estuaire du Wouri : Douala, Bonabéri, mangrove, golfe de Guinée'><rect width='640' height='300' fill='#F6F1E6'/><path d='M0 300V230c80-10 140 20 220 10s130-50 200-40 120 30 220 10v90z' fill='#9CCBEA'/><path d='M300 0c10 40-10 80 10 120s50 60 40 100' stroke='#9CCBEA' stroke-width='26' fill='none'/><path d='M300 0c10 40-10 80 10 120s50 60 40 100' stroke='#7DB8E0' stroke-width='2' fill='none'/><g fill='#3E9E4E' fill-opacity='.75'><path d='M250 140c20-10 40 0 50 20s10 50-10 60-50 0-60-20 0-50 20-60z'/><path d='M360 160c30-6 60 10 70 30s-10 40-40 40-50-20-50-40 0-26 20-30z'/><path d='M200 220c30-6 70 0 90 10l-10 14c-30-6-60-8-90-6z'/><path d='M420 214c30 0 60 6 80 16l-10 10c-24-6-50-10-74-10z'/><ellipse cx='330' cy='250' rx='40' ry='12'/></g><g fill='#D8C6A6' stroke='#B39B70'><path d='M370 40c40-10 90 0 110 30s10 70-20 80-70-10-90-30-30-70 0-80z'/><path d='M180 60c30-10 60 0 70 20s0 50-30 50-50-10-50-30 0-34 10-40z'/></g><g font-size='13' font-weight='600' fill='#001136'><text x='392' y='96'>DOUALA</text><text x='180' y='96'>Bonabéri</text><text x='318' y='30' fill='#1E499B'>Wouri</text><text x='260' y='286' fill='#1E499B'>golfe de Guinée (océan Atlantique)</text><text x='310' y='254' font-size='11'>Manoka</text></g><circle cx='372' cy='150' r='5' fill='#C0392B'/><text x='382' y='154' font-size='12' font-weight='600' fill='#C0392B'>Youpwe</text><g font-size='11.5'><rect x='470' y='14' width='14' height='10' fill='#3E9E4E' fill-opacity='.75'/><text x='490' y='23' fill='#001136'>mangrove</text><rect x='470' y='32' width='14' height='10' fill='#D8C6A6'/><text x='490' y='41' fill='#001136'>espace urbanisé</text><circle cx='477' cy='55' r='4' fill='#C0392B'/><text x='490' y='59' fill='#001136'>étude de cas</text></g><path d='M600 120v-30M600 90l-6 12h12z' fill='#001136' stroke='#001136' stroke-width='2'/><text x='595' y='138' font-size='12' font-weight='600'>N</text></svg>" },
          { type: "3d", titre: "Bloc-diagramme : de la ville au chenal", legende: "Tourne le bloc : la ville sur la terre ferme, la vase couverte à marée haute, les palétuviers sur leurs racines-échasses, les jeunes poissons abrités entre les racines.",
            modele: { h: 360, rx: -26, ry: 24, echelle: 1.15, dy: 20, alt: "Bloc-diagramme en trois dimensions d une mangrove au bord d une ville", objets: estuaire3D(),
              etiquettes: [
                { p: [-190, 30, -70], t: "Ville sur la terre ferme" },
                { p: [-20, -26, 110], t: "Vase (sol de la mangrove)" },
                { p: [52, 40, -5], t: "Palétuviers", cote: "d" },
                { p: [94, -12, 75], t: "Racines-échasses", cote: "d" },
                { p: [140, -17, 20], t: "Jeunes poissons abrités", cote: "d" },
                { p: [240, -12, 60], t: "Eau saumâtre de marée", cote: "d" }
              ] } }
        ],
        fil: { html: "<p>Youpwe est au cœur de la mangrove de l'estuaire du Wouri. Ce que le promoteur appelle « de la vase » est un milieu vivant original, adapté au sel et aux marées : on ne peut pas le juger sans savoir à quoi il sert.</p>", verdicts: [[1, "precisee", "La « vase » est le sol d'une forêt adaptée aux marées ; reste à savoir à quoi elle sert."]] },
        retenir: "Mangrove = forêt de palétuviers à racines-échasses, dans la vase, en eau saumâtre de marée." },

      { t: "Pourquoi la mangrove est précieuse", html:
        "<h3>Une nurserie pour la pêche</h3><p>Entre les racines, l'eau calme et riche en nourriture abrite les <strong>alevins</strong> (jeunes poissons), les crevettes et les crabes. Beaucoup d'espèces pêchées au large passent leur jeunesse dans la mangrove : c'est une <strong>frayère</strong> et une <strong>nurserie</strong>.</p>" +
        "<h3>Un rempart pour la côte</h3><p>Les racines freinent les vagues et retiennent la vase : la mangrove <strong>protège le littoral</strong> contre l'érosion et amortit les grandes marées et les tempêtes. Là où elle disparaît, l'eau avance et inonde les habitations basses.</p>" +
        "<h3>Des ressources pour les riverains</h3><p>Pêche, bois de chauffe et de construction, plantes médicinales, miel : des milliers de familles de l'estuaire en vivent.</p>" +
        "<h3>Un puits de carbone</h3><p>Ses arbres et surtout sa vase stockent beaucoup de <strong>carbone</strong> : détruire une mangrove relâche ce carbone dans l'atmosphère et aggrave le réchauffement climatique.</p>" +
        "<div class='def'><b>Notion</b>On appelle <strong>services écosystémiques</strong> les bienfaits gratuits qu'un milieu naturel rend aux sociétés : production (poisson, bois), protection (contre l'érosion), régulation (du climat).</div>",
        planches: [{ type: "Graphique", titre: "Mangrove et crevettes à Youpwe (document 1)", legende: "Les deux courbes baissent ensemble : un indice fort de lien, à confirmer par ce qu'on sait du rôle de nurserie.", svg:
          "<svg viewBox='0 0 640 250' role='img' aria-label='Graphique : la surface de mangrove et les crevettes débarquées baissent ensemble de 2014 à 2024'><rect width='640' height='250' fill='#fff'/><path d='M70 30v180h500' stroke='#001136' stroke-width='1.5' fill='none'/><g stroke='#E3E8F1'><path d='M70 165h500M70 120h500M70 75h500'/></g><g font-size='11.5' fill='#636A80'><text x='40' y='214'>0</text><text x='34' y='124'>30</text><text x='34' y='34'>60</text><text x='118' y='230'>2014</text><text x='300' y='230'>2019</text><text x='482' y='230'>2024</text></g><path d='M135 30L318 66L500 96' stroke='#2F8A3B' stroke-width='3.5' fill='none'/><path d='M135 84L318 111L500 135' stroke='#C0392B' stroke-width='3.5' fill='none'/><g fill='#2F8A3B'><circle cx='135' cy='30' r='5'/><circle cx='318' cy='66' r='5'/><circle cx='500' cy='96' r='5'/></g><g fill='#C0392B'><circle cx='135' cy='84' r='5'/><circle cx='318' cy='111' r='5'/><circle cx='500' cy='135' r='5'/></g><g font-size='12.5' font-weight='600'><text x='512' y='92' fill='#2F8A3B'>mangrove (ha)</text><text x='512' y='140' fill='#C0392B'>crevettes (t/an)</text></g></svg>" }],
        fil: { html: "<p>En dix ans, la mangrove proche a perdu 22 ha (−37 %) et les débarquements de crevettes 17 t (−40 %). Les deux baisses vont ensemble, et on sait pourquoi : les crevettes grandissent dans la mangrove. La surpêche peut aggraver la situation, mais elle n'explique pas tout. Quant aux inondations, elles s'expliquent par la disparition du rempart de racines.</p>", verdicts: [[0, "rejetee", "Les crevettes baissent au même rythme que la mangrove, leur nurserie."], [1, "rejetee", "La mangrove nourrit la pêche, protège les maisons des marées et stocke du carbone."]] },
        retenir: "Nurserie de la pêche, rempart contre la mer, ressources pour les familles, puits de carbone." },

      { t: "Les menaces et leurs acteurs", html:
        "<p>Une étude de géographie identifie toujours <strong>qui</strong> agit, <strong>pourquoi</strong>, et avec <strong>quelles conséquences</strong>.</p>" +
        "<table class='donnees'><tr><th>Menace</th><th>Acteurs</th><th>Pourquoi</th></tr><tr><td>Coupe du bois de palétuvier</td><td>Fumeuses et fumeurs de poisson, vendeurs de bois</td><td>Besoin d'un combustible abondant et bon marché</td></tr><tr><td>Remblai et construction</td><td>Promoteurs, ménages, pouvoirs publics</td><td>Croissance très rapide de Douala, manque de terrains</td></tr><tr><td>Déchets et pollution</td><td>Ménages, industries, port</td><td>Collecte insuffisante, rejets dans le Wouri</td></tr></table>" +
        "<div class='attention'><b>Attention</b>Les acteurs ne sont pas des « méchants » : la fumeuse de poisson (document 2) a un vrai besoin économique. Une bonne solution doit répondre à ce besoin, sinon elle ne sera pas appliquée.</div>",
        fil: { html: "<p>À Youpwe, deux menaces se cumulent : la coupe de bois pour le fumage et le projet de remblai. Interdire sans proposer d'alternative pénaliserait Mama Ngo'o et les autres fumeuses ; laisser faire détruirait la ressource dont vit ton oncle.</p>", verdicts: [[2, "precisee", "Il faut répondre aux besoins réels : combustible pour le fumage, logements pour une ville qui grandit."]] },
        retenir: "Menaces : bois de fumage, urbanisation par remblai, pollution. Chaque menace a des acteurs et des raisons." },

      { t: "Protéger en développant : les solutions", html:
        "<ul><li><strong>Fumoirs améliorés</strong> : fermés, ils consomment beaucoup moins de bois pour la même quantité de poisson et protègent la santé des fumeuses (moins de fumée inhalée).</li><li><strong>Reboisement</strong> de palétuviers par les communautés, sur les zones dégradées.</li><li><strong>Plan d'urbanisme</strong> : construire sur la terre ferme, interdire le remblai des zones inondables (qui seraient d'ailleurs dangereuses pour les futurs habitants).</li><li><strong>Aires protégées</strong> et cogestion avec les pêcheurs : zones de repos où l'on ne pêche pas pendant la reproduction.</li><li><strong>Collecte des déchets</strong> et sensibilisation.</li></ul>" +
        "<div class='def'><b>Notion</b>Le <strong>développement durable</strong> répond aux besoins d'aujourd'hui sans compromettre ceux des générations futures. Il concilie l'économie, la société et l'environnement.</div>",
        fil: { html: "<p>Il existe une voie qui concilie tout le monde : des logements sur la terre ferme plutôt que dans la mangrove, des fumoirs améliorés pour réduire la coupe de bois, un reboisement par la coopérative. Le quartier garde sa pêche, sa protection contre la mer, et se développe.</p>", verdicts: [[2, "validee", "Fumoirs améliorés, reboisement et constructions sur la terre ferme concilient les besoins."]] },
        retenir: "Développement durable : fumoirs améliorés, reboisement, urbanisme hors zones inondables, aires protégées." }
    ],
    denouement: {
      titre: "Notre avis : non au remblai, oui à un projet durable",
      etapes: [
        "La mangrove de Youpwe est un milieu vivant de l'estuaire du Wouri, pas une vase inutile (indice 1).",
        "Elle sert de nurserie : sa disparition explique en grande partie la baisse des crevettes ; elle protège aussi les maisons des marées (indice 2).",
        "Les menaces ont des acteurs aux besoins réels : combustible, logement (indice 3).",
        "Des solutions durables existent et répondent à ces besoins (indice 4)."
      ],
      reponse: "<p>Monsieur le Chef, nous vous conseillons de refuser la destruction des 10 hectares de mangrove. Entre 2014 et 2024, la mangrove proche a reculé de 37 % et les crevettes débarquées de 40 % : cette forêt est la nurserie des crevettes et des jeunes poissons dont vivent les pêcheurs. Elle protège aussi les maisons des grandes marées ; la remblayer exposerait le quartier aux inondations. Nous comprenons le besoin de logements et le travail des fumeuses de poisson. Nous proposons donc de construire sur la terre ferme, d'équiper les fumeuses de fumoirs améliorés qui consomment moins de bois, et de reboiser les zones abîmées avec la coopérative. Ainsi, Youpwe se développera sans perdre sa richesse.</p>",
      transfert: "<p>À Kribi, l'extension du port en eau profonde attire de nouveaux habitants près de l'embouchure de la Lobé. Une association veut protéger les zones humides du littoral. En réutilisant la démarche de la leçon (acteurs, fonctions, menaces, solutions), rédige trois arguments qu'elle pourrait présenter à la mairie.</p>"
    },
    revision: [
      "<strong>Mangrove</strong> : forêt littorale tropicale de <strong>palétuviers</strong>, dans la vase, en eau <strong>saumâtre</strong> de marée.",
      "Au Cameroun : estuaire du <strong>Wouri</strong> (Douala), embouchure de la Sanaga, <strong>Rio del Rey</strong>.",
      "Racines-échasses : tenir dans la vase, freiner les vagues, abriter les alevins.",
      "Fonctions : <strong>nurserie</strong> de la pêche, <strong>protection</strong> du littoral, ressources, <strong>puits de carbone</strong>.",
      "Menaces : bois de <strong>fumage</strong>, <strong>urbanisation</strong> par remblai, pollution.",
      "Solutions : <strong>fumoirs améliorés</strong>, reboisement, urbanisme hors zones inondables, aires protégées.",
      "Démarche géographique : acteurs, raisons, conséquences, solutions durables."
    ],
    exo: "<p>Rédige une affiche de sensibilisation (un titre, un slogan, trois phrases) destinée aux pêcheurs de l'estuaire du Wouri, pour les convaincre de participer au reboisement de la mangrove.</p>",
    quiz: [
      { q: "Comment s'appellent les arbres de la mangrove ?", r: ["Les palétuviers", "Les baobabs", "Les fromagers"], b: 0, e: "Ils supportent le sel et l'immersion." },
      { q: "L'eau de la mangrove est…", r: ["saumâtre : mélange d'eau douce et d'eau de mer", "uniquement de l'eau de pluie", "de l'eau de mer pure"], b: 0, e: "Fleuve et marée se mélangent dans l'estuaire." },
      { q: "Le principal estuaire à mangrove du Cameroun se trouve…", r: ["autour de Douala, sur le Wouri", "à Garoua, sur la Bénoué", "à Bertoua"], b: 0, e: "L'estuaire du Wouri est bordé de mangroves." },
      { q: "Pourquoi dit-on que la mangrove est une nurserie ?", r: ["Les jeunes poissons et crevettes y grandissent à l'abri", "On y plante des arbres en pépinière", "Les oiseaux y pondent seulement"], b: 0, e: "Les racines abritent les alevins." },
      { q: "Que se passe-t-il pour les maisons quand la mangrove disparaît ?", r: ["Elles sont plus exposées aux marées et à l'érosion", "Elles sont mieux protégées", "Rien ne change"], b: 0, e: "Les racines freinaient les vagues." },
      { q: "D'après le document 1, de combien les crevettes ont-elles baissé entre 2014 et 2024 ?", r: ["D'environ 40 %", "D'environ 10 %", "Elles ont augmenté"], b: 0, e: "De 42 à 25 t : −17 t, soit environ 40 %." },
      { q: "Pourquoi coupe-t-on le bois de palétuvier ?", r: ["Pour fumer le poisson", "Pour fabriquer du papier", "Pour exporter des meubles"], b: 0, e: "C'est un combustible apprécié des fumeuses." },
      { q: "Quelle solution répond au besoin des fumeuses tout en protégeant la mangrove ?", r: ["Les fumoirs améliorés", "L'interdiction totale de fumer le poisson", "Le remblai de la mangrove"], b: 0, e: "Ils consomment beaucoup moins de bois." },
      { q: "Détruire une mangrove aggrave le réchauffement climatique car…", r: ["le carbone stocké dans les arbres et la vase est relâché", "les palétuviers produisent du CO₂ en poussant", "la vase refroidit l'air"], b: 0, e: "La mangrove est un puits de carbone." },
      { q: "Le développement durable cherche à concilier…", r: ["l'économie, la société et l'environnement", "seulement l'économie", "seulement la nature"], b: 0, e: "Ce sont ses trois piliers." }
    ]
  });
})();
