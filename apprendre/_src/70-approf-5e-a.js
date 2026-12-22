/* Leçons APPROFONDIES — lot 1b (22/12/2026) : 5e Sciences r1, r2, r3 ; 5e Français r4.
   Remplacent les versions courtes de 66-inter-5e-a.js / 66-inter-5e-b.js. Outils : 70-approf-00-outils.js. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function poule(x, y, s, c) { s = s || 1; c = c || "#F5F5F5"; return "<ellipse cx='" + x + "' cy='" + y + "' rx='" + 9 * s + "' ry='" + 7 * s + "' fill='" + c + "' stroke='#BDBDBD'/><circle cx='" + (x + 7 * s) + "' cy='" + (y - 6 * s) + "' r='" + 4 * s + "' fill='" + c + "' stroke='#BDBDBD'/><path d='M" + (x + 7 * s) + " " + (y - 10 * s) + "l2 -3l2 3Z' fill='#E53935'/><path d='M" + (x + 11 * s) + " " + (y - 6 * s) + "l3 1l-3 1Z' fill='#FFA000'/>"; }

  /* ═══════════ 5e SCIENCES r1 — L'ESPACE VITAL ET LA PRODUCTION ANIMALE ═══════════ */
  function poulaillers3D() {
    var o = [], i, R = function (k) { return ((k * 7919) % 97) / 97; };
    o.push({ f: "boite", c: [-160, -4, 0], d: [150, 8, 150], coul: "#BCAAA4", dessus: "#D7CCC8" });
    o.push({ f: "boite", c: [120, -4, 0], d: [212, 8, 212], coul: "#BCAAA4", dessus: "#D7CCC8" });
    for (i = 0; i < 64; i++) o.push({ f: "sphere", c: [-225 + (i % 8) * 18 + R(i) * 6, 7, -63 + Math.floor(i / 8) * 18 + R(i + 3) * 6], r: 7, coul: i % 9 ? "#FAFAFA" : "#FFE0B2" });
    for (i = 0; i < 32; i++) o.push({ f: "sphere", c: [26 + (i % 8) * 26 + R(i) * 8, 7, -86 + Math.floor(i / 8) * 46 + R(i + 5) * 10], r: 7, coul: i % 9 ? "#FAFAFA" : "#FFE0B2" });
    o.push({ f: "cylindre", c: [-160, 0, 0], r: 10, h: 14, n: 10, coul: "#FF7043" }); o.push({ f: "cylindre", c: [120, 0, 0], r: 10, h: 14, n: 10, coul: "#FF7043" });
    return o;
  }
  A.poser("5e-sciences-espace-vital", {
    c: "5e", m: "sciences", rang: 1, titre: "L'influence de l'espace vital sur la production animale", duree: 40,
    accroche: "Deux bandes de 200 poussins, même race, même aliment : six semaines plus tard, l'une a donné 303 kg de viande, l'autre 427 kg. Pourtant, la seconde avait deux fois moins de poulets par mètre carré.",
    intro: "Les deux poulaillers de l'oncle Tchinda, à Bafang, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois explications.",
    objectifs: ["définir l'espace vital d'un animal d'élevage", "calculer une densité, un taux de mortalité et une production totale", "expliquer les effets du surpeuplement", "appliquer une norme d'élevage"],
    enquete: {
      titre: "Les deux poulaillers de l'oncle Tchinda",
      svg: A.svg(640, 200, "Deux poulaillers vus de haut : un petit, bondé de poulets, et un grand où les poulets ont de la place",
        rect(0, 0, 640, 200, "#F3EFE2") + rect(30, 40, 180, 130, "#D7CCC8", { st: "#8D6E63" }) + rect(300, 25, 300, 160, "#D7CCC8", { st: "#8D6E63" }) +
        (function () { var s = "", i; for (i = 0; i < 70; i++) s += poule(44 + (i % 10) * 17, 54 + Math.floor(i / 10) * 17, 0.8); for (i = 0; i < 24; i++) s += poule(325 + (i % 8) * 36, 50 + Math.floor(i / 8) * 50, 0.9); return s; })() +
        txt(120, 190, "poulailler A : 12,5 m²", { s: 11 }) + txt(450, 197, "poulailler B : 25 m²", { s: 11 })),
      legende: "À Bafang, l'oncle Tchinda a installé deux bandes de 200 poussins de chair le même jour.",
      contexte: "<p>L'oncle Tchinda élève des poulets de chair. Le même jour, il installe <strong>200 poussins</strong> dans le poulailler A (<strong>12,5 m²</strong>) et <strong>200 poussins</strong> dans le poulailler B (<strong>25 m²</strong>). Même race, même aliment, mêmes vaccins, mêmes abreuvoirs. Au bout de <strong>6 semaines</strong>, il compte et pèse ses poulets.</p>",
      documents: [{ t: "Le bilan de la sixième semaine", html: tableau(["Poulailler", "Surface", "Poussins", "Morts", "Poids moyen"], [["A", "12,5 m²", "200", "22", "1,7 kg"], ["B", "25 m²", "200", "6", "2,2 kg"]]) + "<p>Dans le poulailler A, la litière était humide et sentait fort ; des poulets se piquaient les plumes.</p>" },
        { t: "La fiche du technicien d'élevage", html: "<p>En climat chaud, on recommande au plus <strong>8 à 10 poulets de chair par m²</strong> en fin de bande.</p>" }],
      question: "Pourquoi le poulailler B, moins rempli, a-t-il produit plus de viande que le poulailler A ?",
      tache: "Calcule la densité, la mortalité et la production de chaque poulailler, puis conseille l'oncle pour sa prochaine bande.",
      hypotheses: ["L'oncle : plus on met de poulets sur une surface, plus on gagne.", "Le vendeur de provende : la différence vient de l'aliment.", "Toi : les poulets du poulailler A manquaient d'espace vital ; serrés, ils ont moins grandi et plus souffert."]
    },
    parties: [
      { t: "L'espace vital et la densité",
        html: def("Espace vital", "Surface (ou volume, pour les poissons) dont un animal a besoin pour se déplacer, se nourrir, se reposer et vivre sans stress.") +
          formule("Densité = nombre d'animaux ÷ surface &nbsp;(animaux par m²)") +
          ex("Les deux poulaillers", "A : 200 ÷ 12,5 = <strong>16 poulets/m²</strong>. B : 200 ÷ 25 = <strong>8 poulets/m²</strong>. A est deux fois plus peuplé que B, et dépasse la norme de 8 à 10 par m².") +
          methode("Contrôler un élevage", ["mesurer la surface (longueur × largeur) ;", "compter les animaux ;", "calculer la densité et la comparer à la norme de l'espèce."]) +
          tableau(["Animal (élevage)", "Densité conseillée"], [["poulets de chair (climat chaud)", "8 à 10 par m²"], ["poules pondeuses au sol", "5 à 6 par m²"], ["lapins à l'engraissement", "environ 1 cage de 0,5 m² pour 2 à 3 lapins"], ["tilapias en étang", "2 à 3 poissons par m²"]]),
        planches: [A.pl3("Deux densités", "Fais tourner les deux poulaillers : à gauche, 16 poulets par m² se touchent autour de la mangeoire ; à droite, 8 par m² circulent librement.",
          { h: 290, rx: -40, ry: 16, echelle: 0.95, dy: 20, alt: "Deux enclos vus en relief, l'un serré de petites boules blanches, l'autre plus clairsemé", objets: poulaillers3D(),
            etiquettes: [{ p: [-160, 0, 80], t: "A : 16 par m²" }, { p: [120, 0, 110], t: "B : 8 par m²", cote: "d" }, { p: [120, 14, 0], t: "mangeoire" }] })],
        fil: { html: "<p>Les deux bandes ont reçu le même aliment : la différence ne peut pas venir de la provende. Ce qui change, c'est la densité : 16 poulets par m² en A, 8 en B.</p>", verdicts: [[1, "rejetee", "Même aliment dans les deux poulaillers : seule la densité change (16 contre 8 par m²)."]] },
        retenir: "Densité = nombre d'animaux ÷ surface ; on la compare à la norme de l'espèce." },
      { t: "Les effets du surpeuplement",
        html: def("Surpeuplement", "Situation où la densité dépasse l'espace vital de l'espèce. Les animaux se disputent la nourriture, l'eau et la place ; la chaleur, l'humidité et les gaz (ammoniac des fientes) augmentent ; les maladies se transmettent plus vite.") +
          formule("Taux de mortalité (%) = nombre de morts ÷ nombre de départ × 100") +
          ex("Les deux bandes", "A : 22 ÷ 200 × 100 = <strong>11 %</strong>. B : 6 ÷ 200 × 100 = <strong>3 %</strong>. Près de quatre fois plus de pertes dans le poulailler surpeuplé.") +
          tableau(["Effet du surpeuplement", "Conséquence"], [["accès difficile à la mangeoire", "les plus faibles mangent moins, grandissent moins"], ["chaleur et litière humide", "stress, gaz irritants, maladies respiratoires"], ["contacts permanents", "picage, blessures, contagion"]]) +
          attention("Un animal stressé mange moins et dépense son énergie à se défendre : il grossit moins, même avec un bon aliment."),
        planches: [A.pl2("Mortalité et poids moyen", "À gauche, le taux de mortalité : 11 % en A, 3 % en B. À droite, le poids moyen : 1,7 kg en A, 2,2 kg en B.", 640, 230, "Deux diagrammes en bâtons comparant la mortalité et le poids moyen des deux poulaillers",
          (function () {
            var s = seg(60, 190, 290, 190, K.GRIS, 1.5) + seg(350, 190, 580, 190, K.GRIS, 1.5) + txt(175, 24, "mortalité (%)", { s: 12 }) + txt(465, 24, "poids moyen (kg)", { s: 12 });
            [["A", 11, K.ROUGE], ["B", 3, K.VERT]].forEach(function (d, k) { var x = 100 + k * 100, h = d[1] * 11; s += rect(x, 190 - h, 60, h, d[2]) + txt(x + 30, 182 - h, d[1] + " %", { s: 12 }) + txt(x + 30, 208, d[0], { s: 12 }); });
            [["A", 1.7, K.ROUGE], ["B", 2.2, K.VERT]].forEach(function (d, k) { var x = 390 + k * 100, h = d[1] * 60; s += rect(x, 190 - h, 60, h, d[2]) + txt(x + 30, 182 - h, String(d[1]).replace(".", ",") + " kg", { s: 12 }) + txt(x + 30, 208, d[0], { s: 12 }); });
            return s;
          })())],
        fil: { html: "<p>Dans le poulailler A, 11 % des poussins sont morts, contre 3 % en B, et les survivants pèsent 1,7 kg au lieu de 2,2 kg. La litière humide, l'odeur forte et le picage montrent que les poulets serrés ont souffert du surpeuplement.</p>", verdicts: [[2, "precisee", "Mortalité 11 % contre 3 %, poids 1,7 kg contre 2,2 kg : le surpeuplement nuit."]] },
        retenir: "Le surpeuplement augmente la mortalité et freine la croissance." },
      { t: "Produire plus en respectant l'espace vital",
        html: def("Production totale", "Quantité de produit (viande, œufs, poisson) obtenue par une bande d'animaux.") +
          formule("Production totale = nombre d'animaux vivants × poids moyen") +
          ex("Les deux bandes", "A : 200 − 22 = 178 poulets × 1,7 kg = <strong>302,6 kg</strong>. B : 200 − 6 = 194 poulets × 2,2 kg = <strong>426,8 kg</strong>, soit 124,2 kg de plus avec la même quantité de poussins.") +
          methode("Respecter l'espace vital", ["calculer le nombre maximal d'animaux : surface × densité conseillée ;", "prévoir assez de mangeoires et d'abreuvoirs ;", "aérer le bâtiment et changer la litière humide ;", "séparer les animaux par taille (allotement)."]) +
          ex("Le nombre maximal pour A", "12,5 m² × 8 = <strong>100 poulets</strong> (au plus 12,5 × 10 = 125)."),
        planches: [A.pl2("La viande produite par chaque bande", "Avec les mêmes 200 poussins, le poulailler B produit 426,8 kg de viande, contre 302,6 kg pour le poulailler surpeuplé.", 640, 200, "Deux barres horizontales : 302,6 kilogrammes pour A et 426,8 kilogrammes pour B",
          rect(120, 50, 302.6, 40, K.ROUGE, { rx: 6 }) + txt(110, 76, "A", { s: 14, a: "end" }) + txt(130 + 302.6, 76, "302,6 kg", { s: 12, a: "start" }) +
          rect(120, 120, 426.8, 40, K.VERT, { rx: 6 }) + txt(110, 146, "B", { s: 14, a: "end" }) + txt(126, 146, "426,8 kg", { s: 12, c: "#fff", a: "start" }) + txt(320, 190, "+ 124,2 kg pour la bande qui avait de la place", { s: 12, c: K.VERT }))],
        fil: { html: "<p>Entasser les poulets n'a rien rapporté : le poulailler A a produit 302,6 kg, le poulailler B 426,8 kg. Pour sa prochaine bande, l'oncle doit mettre au plus 100 poulets dans le poulailler A (12,5 × 8), ou agrandir.</p>", verdicts: [[0, "rejetee", "A : 302,6 kg ; B : 426,8 kg. Plus de poulets au m² n'a pas donné plus de viande."], [2, "validee", "Respecter l'espace vital (8 par m²) donne la meilleure production."]] },
        retenir: "Production totale = vivants × poids moyen : respecter l'espace vital produit plus." }
    ],
    denouement: {
      titre: "100 poulets au plus dans le poulailler A",
      etapes: ["Même aliment ; densité 16 par m² en A, 8 en B (indice 1).", "Mortalité 11 % contre 3 % ; poids 1,7 kg contre 2,2 kg (indice 2).", "Production 302,6 kg contre 426,8 kg (indice 3)."],
      formules: [F("Densité de A", "200 ÷ 12,5", "16 par m²"), F("Densité de B", "200 ÷ 25", "8 par m²"), F("Mortalité de A", "22 ÷ 200 × 100", "11 %"), F("Production de A", "178 × 1,7", "302,6 kg"), F("Production de B", "194 × 2,2", "426,8 kg"), F("Effectif maximal de A", "12,5 × 8", "100 poulets")],
      reponse: "<p>L'aliment n'est pas en cause : il était le même dans les deux poulaillers. Le poulailler A abritait 16 poulets par m², deux fois la norme de 8 à 10 ; le poulailler B, 8 par m². Serrés, les poulets de A se sont disputé la mangeoire, ont souffert de la chaleur, de la litière humide et du picage : 11 % sont morts (3 % en B) et les survivants ne pèsent que 1,7 kg (2,2 kg en B). Résultat : 302,6 kg de viande en A contre 426,8 kg en B. L'oncle doit respecter l'espace vital : au plus 12,5 × 8 = 100 poulets dans le poulailler A.</p>",
      transfert: "<p>Un étang de 300 m² reçoit 1 500 tilapias. Calcule la densité. Est-elle conforme à la norme de 2 à 3 poissons par m² ? Combien de poissons faudrait-il au plus ? <em>(1 500 ÷ 300 = 5 par m², trop ; au plus 300 × 3 = 900 poissons.)</em></p>"
    },
    apc: { situation: "Deux bandes de 200 poussins nourris pareil ont donné 303 kg et 427 kg de viande : la plus productive avait deux fois moins de poulets par m².", tache: "Calcule densités, mortalités et productions, puis conseille l'éleveur." },
    revision: ["Espace vital : place nécessaire à un animal pour vivre sans stress.", "Densité = nombre d'animaux ÷ surface.", "Mortalité (%) = morts ÷ départ × 100.", "Production totale = vivants × poids moyen.", "Surpeuplement : compétition, chaleur, maladies, moins de croissance."],
    exo: "<p>Un clapier de 6 m² contient 30 lapins ; 3 meurent en un mois et les 27 autres pèsent en moyenne 2 kg. Calcule la densité, la mortalité et la production totale. <em>(5 lapins/m² ; 10 % ; 54 kg.)</em></p>",
    quiz: A.qcm([
      ["L'espace vital est :", "la place dont un animal a besoin pour vivre sans stress", "la nourriture d'un animal", "la durée de vie d'un animal", "Définition."],
      ["La densité se calcule par :", "nombre d'animaux ÷ surface", "surface ÷ poids", "nombre de morts ÷ surface", "Animaux par m²."],
      ["200 poulets sur 12,5 m² donnent une densité de :", "16 par m²", "8 par m²", "25 par m²", "200 ÷ 12,5."],
      ["En climat chaud, on conseille pour les poulets de chair :", "8 à 10 par m²", "20 à 25 par m²", "1 par m²", "Norme."],
      ["22 morts sur 200 poussins donnent une mortalité de :", "11 %", "22 %", "2,2 %", "22 ÷ 200 × 100."],
      ["Un effet du surpeuplement est :", "la contagion plus rapide des maladies", "une croissance plus rapide", "une litière plus sèche", "Contacts permanents."],
      ["La production totale se calcule par :", "vivants × poids moyen", "morts × poids moyen", "surface × poids", "Viande produite."],
      ["178 poulets de 1,7 kg donnent :", "302,6 kg", "178 kg", "426,8 kg", "178 × 1,7."],
      ["Pourquoi l'aliment n'explique-t-il pas la différence ?", "il était le même dans les deux poulaillers", "il était meilleur en A", "les poulets n'en mangeaient pas", "Une seule variable change."],
      ["Combien de poulets au plus sur 12,5 m² à 8 par m² ?", "100", "200", "64", "12,5 × 8."]
    ])
  });

  /* ═══════════ 5e SCIENCES r2 — LA COMPÉTITION DES ANIMAUX POUR LES RESSOURCES ═══════════ */
  function portee3D() {
    var o = [], i;
    o.push({ f: "boite", c: [0, -4, 0], d: [460, 8, 240], coul: "#D7CCC8", dessus: "#EFEBE9" });
    for (i = 0; i < 6; i++) o.push({ f: "sphere", c: [-110 + i * 50, 42, -60], r: 46, coul: "#F48FB1" });
    o.push({ f: "sphere", c: [-190, 48, -50], r: 36, coul: "#F48FB1" });
    o.push({ f: "sphere", c: [-222, 42, -40], r: 13, coul: "#EC407A" });
    for (i = 0; i < 7; i++) o.push({ f: "sphere", c: [-120 + i * 40, 4, -2], r: 5, coul: i < 3 ? "#C2185B" : "#E91E63" });
    [[-118, 1.4], [-78, 1.3], [-38, 1.3], [2, 1.0], [42, 1.0], [82, 0.75], [122, 0.75]].forEach(function (p, k) { o.push({ f: "sphere", c: [p[0], 13 * p[1], 22 + 12 * p[1]], r: 13 * p[1], coul: p[1] < 0.8 ? "#F8BBD0" : "#F06292" }); });
    [[-60, 70], [40, 80], [140, 60]].forEach(function (p) { o.push({ f: "sphere", c: [p[0], 9, p[1]], r: 9, coul: "#F8BBD0" }); });
    return o;
  }
  A.poser("5e-sciences-competition", {
    c: "5e", m: "sciences", rang: 2, titre: "La compétition des animaux pour les ressources", duree: 40,
    accroche: "Douze porcelets nés la même nuit : trois semaines plus tard, les uns pèsent 6 kg, les autres à peine 3,5 kg. Ils ont pourtant la même mère.",
    intro: "La portée de la truie de Mme Biloa, à Obala, est ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois explications.",
    objectifs: ["définir la compétition intraspécifique et interspécifique", "citer les ressources que les animaux se disputent", "calculer un gain de poids et un gain journalier", "proposer des moyens de limiter la compétition en élevage"],
    enquete: {
      titre: "Les petits porcelets de Mme Biloa",
      svg: A.svg(640, 200, "Une truie couchée allaite des porcelets ; les plus gros tètent à l'avant, les plus petits attendent derrière",
        rect(0, 0, 640, 200, "#F3EFE2") + rect(0, 160, 640, 40, "#D7CCC8") + "<ellipse cx='330' cy='120' rx='190' ry='45' fill='#F48FB1'/><circle cx='130' cy='108' r='40' fill='#F48FB1'/><circle cx='112' cy='98' r='4' fill='#3E2723'/><ellipse cx='94' cy='118' rx='12' ry='9' fill='#EC407A'/>" +
        [[200, 1.3], [240, 1.3], [280, 1.2], [320, 1], [360, 1], [400, 0.9]].map(function (p) { return "<ellipse cx='" + p[0] + "' cy='" + (162 - 10 * p[1]) + "' rx='" + 16 * p[1] + "' ry='" + 10 * p[1] + "' fill='#F06292'/>"; }).join("") +
        [[470, 0.7], [510, 0.7], [560, 0.75]].map(function (p) { return "<ellipse cx='" + p[0] + "' cy='170' rx='" + 16 * p[1] + "' ry='" + 10 * p[1] + "' fill='#F8BBD0'/>"; }).join("") + A.bulle(450, 120, 130, "et nous ?", "#F8BBD0")),
      legende: "À Obala, la truie de Mme Biloa a mis bas douze porcelets la même nuit.",
      contexte: "<p>La truie de Mme Biloa a donné naissance à <strong>12 porcelets</strong>. Elle possède <strong>14 tétines</strong> ; celles de l'avant donnent plus de lait que celles de l'arrière. Dès le premier jour, les porcelets les plus vigoureux se bousculent pour les tétines avant. Trois semaines plus tard, Mme Biloa pèse sa portée.</p>",
      documents: [{ t: "Les pesées", html: tableau(["Groupe", "Nombre", "Poids à la naissance", "Poids à 21 jours"], [["porcelets « forts » (tétines avant)", "6", "1,5 kg", "6,0 kg"], ["porcelets moyens", "3", "1,3 kg", "4,8 kg"], ["porcelets « faibles » (tétines arrière ou sans tétine fixe)", "3", "1,1 kg", "3,5 kg"]]) },
        { t: "Dans la cour", html: "<p>Les poules et les canards de Mme Biloa mangent dans la même mangeoire de 2 m ; les canards, plus gros, en chassent souvent les poules.</p>" }],
      question: "Pourquoi trois porcelets grandissent-ils deux fois moins vite que les autres, et que peut faire Mme Biloa ?",
      tache: "Calcule les gains de poids, explique la compétition entre les porcelets et propose des solutions d'élevage.",
      hypotheses: ["Le voisin : les petits porcelets sont malades.", "Mme Biloa : la truie n'a pas assez de tétines pour tous.", "Toi : les porcelets se disputent les tétines les plus riches ; les plus faibles perdent cette compétition et boivent moins de lait."]
    },
    parties: [
      { t: "Qu'est-ce que la compétition ?",
        html: def("Compétition", "Lutte entre des êtres vivants pour une même <strong>ressource</strong> disponible en quantité limitée : nourriture, eau, abri, place, lumière, partenaire.") +
          def("Intraspécifique, interspécifique", "La compétition est <strong>intraspécifique</strong> entre individus de la même espèce (porcelets d'une portée) et <strong>interspécifique</strong> entre espèces différentes (canards et poules à la même mangeoire).") +
          formule("Gain de poids = poids final − poids initial") +
          ex("Les porcelets forts et faibles", "Forts : 6,0 − 1,5 = <strong>4,5 kg</strong> en 21 jours. Faibles : 3,5 − 1,1 = <strong>2,4 kg</strong>. Moyens : 4,8 − 1,3 = <strong>3,5 kg</strong>.") +
          methode("Repérer une compétition", ["identifier la ressource limitée (ici : le lait des tétines avant) ;", "repérer les individus qui se la disputent ;", "comparer leur croissance ou leur survie."]),
        planches: [A.pl3("La portée au moment de la tétée", "Fais tourner la scène : les six plus gros porcelets occupent les tétines avant (rose foncé), les plus petits restent à l'arrière ou cherchent une place.",
          { h: 290, rx: -28, ry: -162, echelle: 0.95, dy: 30, alt: "Une truie couchée en relief et des porcelets de tailles différentes alignés contre son ventre", objets: portee3D(),
            etiquettes: [{ p: [-175, 70, -50], t: "tête de la truie", cote: "g" }, { p: [-78, 26, 40], t: "tétines avant : porcelets forts", cote: "g" }, { p: [122, 12, 32], t: "tétines arrière : faibles", cote: "d" }] })],
        fil: { html: "<p>Les faibles ont gagné 2,4 kg en trois semaines, les forts 4,5 kg. Ils sont nés de la même mère, la même nuit, et aucun ne montre de signe de maladie (ni diarrhée, ni toux) : ils sont simplement moins vigoureux à la naissance (1,1 kg contre 1,5 kg).</p>", verdicts: [[0, "rejetee", "Pas de signe de maladie : ils sont plus légers à la naissance et grandissent moins."]] },
        retenir: "Compétition : lutte pour une ressource limitée, dans une espèce ou entre espèces." },
      { t: "Ce que la compétition change",
        html: def("Ressource limitée", "Une ressource est limitée quand il n'y en a pas assez, ou pas de la même qualité, pour tous les individus. Les plus forts s'en emparent ; les plus faibles en reçoivent moins.") +
          formule("Gain journalier (g/jour) = gain de poids (en g) ÷ nombre de jours") +
          ex("Gains journaliers", "Forts : 4 500 ÷ 21 ≈ <strong>214 g/jour</strong>. Faibles : 2 400 ÷ 21 ≈ <strong>114 g/jour</strong>, presque deux fois moins.") +
          ex("Les tétines", "14 tétines pour 12 porcelets : il y en a assez en nombre. Mais les tétines avant sont plus riches ; ce sont elles que les porcelets se disputent.") +
          attention("La compétition peut être <strong>cachée</strong> : il suffit qu'une partie de la ressource soit meilleure (tétines avant, place près de la mangeoire, endroit frais) pour que les plus forts la monopolisent."),
        planches: [A.pl2("Le gain journalier de chaque groupe", "Les porcelets forts gagnent environ 214 g par jour, les moyens 167 g, les faibles 114 g : la compétition pour les tétines avant creuse l'écart.", 640, 220, "Diagramme en bâtons des gains journaliers : 214, 167 et 114 grammes par jour",
          (function () {
            var s = seg(80, 190, 580, 190, K.GRIS, 1.5) + seg(80, 190, 80, 30, K.GRIS, 1.5) + txt(86, 26, "g/jour", { s: 10.5, c: K.GRIS, a: "start" });
            [0, 50, 100, 150, 200].forEach(function (v) { s += seg(76, 190 - v * 0.7, 84, 190 - v * 0.7, K.GRIS, 1.5) + txt(70, 194 - v * 0.7, String(v), { s: 10, c: K.GRIS, a: "end" }); });
            [["forts", 214, "#F06292"], ["moyens", 167, "#F48FB1"], ["faibles", 114, "#F8BBD0"]].forEach(function (d, k) { var x = 140 + k * 150, h = d[1] * 0.7; s += rect(x, 190 - h, 70, h, d[2], { st: "#C2185B" }) + txt(x + 35, 182 - h, d[1] + " g", { s: 12 }) + txt(x + 35, 208, d[0], { s: 12 }); });
            return s;
          })())],
        fil: { html: "<p>Il y a 14 tétines pour 12 porcelets : le nombre suffit. Mais les tétines avant donnent plus de lait, et les plus vigoureux les occupent dès le premier jour. Les faibles gagnent 114 g par jour au lieu de 214 g : ils perdent la compétition pour le meilleur lait.</p>", verdicts: [[1, "precisee", "14 tétines pour 12 : assez en nombre, mais pas de même qualité ; les avant sont disputées."]] },
        retenir: "Gain journalier = gain (g) ÷ jours ; la compétition avantage les plus forts." },
      { t: "Limiter la compétition en élevage",
        html: def("Allotement", "Regroupement des animaux par taille ou par âge, pour que les plus faibles ne soient pas écartés par les plus forts.") +
          formule("Longueur de mangeoire = nombre d'animaux × place par animal") +
          ex("La mangeoire de la cour", "20 poules × 10 cm + 8 canards × 15 cm = 200 + 120 = <strong>320 cm</strong> : il faudrait 3,20 m de mangeoire au lieu de 2 m, ou deux mangeoires séparées.") +
          methode("Réduire la compétition", ["porcelets : placer les plus petits aux tétines avant pendant les premiers jours, donner un complément de lait, puis de la provende dès la 2ᵉ semaine ;", "volailles : assez de mangeoires et d'abreuvoirs, séparer les espèces ;", "tous élevages : respecter l'espace vital, grouper les animaux par taille."]) +
          attention("Dans la nature, la compétition élimine souvent les plus faibles ; en élevage, l'éleveur intervient pour que toute la portée grandisse."),
        planches: [A.pl2("Deux mangeoires plutôt qu'une", "Avec une seule mangeoire de 2 m, les canards chassent les poules. Il faut 20 × 10 + 8 × 15 = 320 cm de mangeoire, ou deux mangeoires séparées.", 640, 200, "À gauche une seule mangeoire disputée par des poules et des canards, à droite deux mangeoires séparées",
          rect(40, 110, 200, 16, "#8D6E63", { rx: 4 }) + txt(140, 150, "1 mangeoire de 2 m", { s: 12, c: K.ROUGE }) + [60, 100, 140, 180, 220].map(function (x, k) { return k % 2 ? "<ellipse cx='" + x + "' cy='96' rx='14' ry='9' fill='#FFF59D' stroke='#F9A825'/>" : poule(x, 98, 1); }).join("") + poule(70, 60, 1) + poule(200, 64, 1) +
          rect(330, 110, 130, 16, "#8D6E63", { rx: 4 }) + rect(490, 110, 120, 16, "#8D6E63", { rx: 4 }) + [350, 380, 410, 440].map(function (x) { return poule(x, 98, 1); }).join("") + [510, 550, 590].map(function (x) { return "<ellipse cx='" + x + "' cy='96' rx='14' ry='9' fill='#FFF59D' stroke='#F9A825'/>"; }).join("") +
          txt(395, 150, "poules", { s: 12, c: K.VERT }) + txt(550, 150, "canards", { s: 12, c: K.VERT }) + txt(470, 180, "2 mangeoires : chacun mange", { s: 12, c: K.VERT }))],
        fil: { html: "<p>Les trois petits porcelets perdent la compétition pour les tétines avant. Mme Biloa peut les placer aux tétines avant les premiers jours, leur donner un complément de lait, puis de la provende tôt. Dans la cour, il faut 3,20 m de mangeoire ou deux mangeoires séparées pour les poules et les canards.</p>", verdicts: [[2, "validee", "Les faibles perdent la compétition pour le meilleur lait (114 g/jour contre 214)."]] },
        retenir: "L'éleveur limite la compétition : allotement, mangeoires suffisantes, aide aux plus faibles." }
    ],
    denouement: {
      titre: "Aider les trois petits à gagner leur place",
      etapes: ["Les faibles ne sont pas malades : plus légers à la naissance, ils gagnent 2,4 kg contre 4,5 kg (indice 1).", "14 tétines pour 12, mais les tétines avant, plus riches, sont disputées : 114 g/jour contre 214 (indice 2).", "Placer les petits aux tétines avant, compléter, séparer les espèces à la mangeoire (indice 3)."],
      formules: [F("Gain des forts", "6,0 − 1,5", "4,5 kg"), F("Gain des faibles", "3,5 − 1,1", "2,4 kg"), F("Gain journalier des forts", "4 500 ÷ 21", "≈ 214 g/jour"), F("Gain journalier des faibles", "2 400 ÷ 21", "≈ 114 g/jour"), F("Longueur de mangeoire", "20 × 10 + 8 × 15", "320 cm")],
      reponse: "<p>Les trois petits porcelets ne sont pas malades : nés plus légers (1,1 kg), ils perdent la <strong>compétition intraspécifique</strong> pour les tétines avant, les plus riches en lait. La truie a pourtant 14 tétines pour 12 porcelets : le nombre suffit, mais pas la qualité. Résultat : les faibles gagnent environ 114 g par jour, contre 214 g pour les forts. Mme Biloa doit les placer aux tétines avant les premiers jours, leur donner un complément de lait puis de la provende. Dans la cour, la <strong>compétition interspécifique</strong> entre canards et poules se règle avec 3,20 m de mangeoire ou deux mangeoires séparées.</p>",
      transfert: "<p>Un chevreau passe de 2,5 kg à 8,8 kg en 42 jours ; son jumeau, de 2,1 kg à 5,4 kg. Calcule leurs gains journaliers. Que soupçonnes-tu ? <em>(6 300 ÷ 42 = 150 g/jour ; 3 300 ÷ 42 ≈ 79 g/jour ; le second perd la compétition pour le lait de la mère.)</em></p>"
    },
    apc: { situation: "Dans une portée de douze porcelets, trois grandissent deux fois moins vite que les autres, alors qu'ils ont la même mère.", tache: "Explique ce retard par la compétition, chiffres à l'appui, et propose des solutions d'élevage." },
    revision: ["Compétition : lutte pour une ressource limitée.", "Intraspécifique (même espèce), interspécifique (espèces différentes).", "Gain = poids final − poids initial ; gain journalier = gain ÷ jours.", "La compétition peut porter sur la qualité de la ressource.", "Allotement, mangeoires suffisantes, aide aux plus faibles."],
    exo: "<p>Dans un étang, des tilapias et des carpes mangent les mêmes granulés. Quel type de compétition est-ce ? Un tilapia passe de 20 g à 230 g en 70 jours : calcule son gain journalier. <em>(Interspécifique ; 210 ÷ 70 = 3 g/jour.)</em></p>",
    quiz: A.qcm([
      ["La compétition est une lutte pour :", "une ressource limitée", "un territoire illimité", "une saison", "Nourriture, eau, place…"],
      ["Entre porcelets d'une même portée, la compétition est :", "intraspécifique", "interspécifique", "inexistante", "Même espèce."],
      ["Entre canards et poules à la mangeoire, la compétition est :", "interspécifique", "intraspécifique", "parasitaire", "Espèces différentes."],
      ["Un porcelet passe de 1,5 kg à 6,0 kg. Son gain est :", "4,5 kg", "7,5 kg", "4 kg", "6,0 − 1,5."],
      ["2 400 g gagnés en 21 jours donnent environ :", "114 g/jour", "214 g/jour", "50 g/jour", "2 400 ÷ 21."],
      ["La truie a 14 tétines pour 12 porcelets. Les petits grandissent moins car :", "les tétines avant, plus riches, sont prises par les forts", "il n'y a pas assez de tétines", "ils sont malades", "Qualité de la ressource."],
      ["Regrouper les animaux par taille s'appelle :", "l'allotement", "la vaccination", "le sevrage", "Limite la compétition."],
      ["20 poules × 10 cm + 8 canards × 15 cm =", "320 cm", "200 cm", "280 cm", "200 + 120."],
      ["Pour aider les porcelets faibles, l'éleveur peut :", "les placer aux tétines avant", "les séparer de leur mère", "réduire leur nourriture", "Intervenir dès les premiers jours."],
      ["Une ressource que les animaux se disputent :", "l'eau", "la couleur du ciel", "l'âge", "Nourriture, eau, abri, partenaire."]
    ])
  });

  /* ═══════════ 5e SCIENCES r3 — LA REPRODUCTION SEXUÉE CHEZ LA POULE ═══════════ */
  function oeuf3D() {
    return [
      { f: "boite", c: [0, -50, 0], d: [260, 6, 160], coul: "#D7CCC8", dessus: "#EFEBE9" },
      { f: "sphere", c: [0, 30, 0], r: 62, coul: "#F5E6D3", ec: [-150, 0, 0] },
      { f: "sphere", c: [0, 30, 0], r: 52, coul: "#E3F2FD", ec: [0, 0, 0] },
      { f: "sphere", c: [0, 30, 0], r: 28, coul: "#FFB300", ec: [140, 0, 0] },
      { f: "sphere", c: [0, 60, 0], r: 5, coul: "#E53935", ec: [140, 0, 0] },
      { f: "cylindre", c: [-44, 30, 0], r: 3, h: 16, n: 6, coul: "#FFFDE7", ec: [70, 0, 0] }
    ];
  }
  A.poser("5e-sciences-reproduction-poule", {
    c: "5e", m: "sciences", rang: 3, titre: "La reproduction sexuée chez la poule", duree: 40,
    accroche: "Sous la même poule, dans le même nid, six œufs de la cour et six œufs du marché : 21 jours plus tard, cinq poussins… tous issus des œufs de la cour.",
    intro: "La couvée de Mamie Ngono, à Ebolowa, est ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois explications.",
    objectifs: ["décrire les organes reproducteurs du coq et de la poule", "expliquer la fécondation interne et la formation de l'œuf", "décrire les parties de l'œuf et le développement du poussin", "calculer des taux de fécondité et d'éclosion et une date d'éclosion"],
    enquete: {
      titre: "Les œufs du marché qui n'ont rien donné",
      svg: A.svg(640, 200, "Une poule couve dans un nid de paille ; à côté, des œufs marqués d'une croix au crayon et des œufs non marqués ; cinq poussins sont nés",
        rect(0, 0, 640, 200, "#FFF8E1") + "<ellipse cx='200' cy='150' rx='120' ry='30' fill='#D4A017'/>" + "<ellipse cx='200' cy='112' rx='70' ry='48' fill='#8D6E63'/><circle cx='262' cy='80' r='24' fill='#8D6E63'/><path d='M268 58l5 -9l5 9Z' fill='#E53935'/><path d='M284 80l12 4l-12 4Z' fill='#FFA000'/><circle cx='266' cy='76' r='3' fill='#212121'/>" +
        [380, 420, 460, 500, 540, 580].map(function (x, k) { return "<ellipse cx='" + x + "' cy='" + (k < 3 ? 70 : 140) + "' rx='15' ry='20' fill='#FAF3E3' stroke='#BCAAA4'/>" + (k < 3 ? seg(x - 6, 64, x + 6, 76, "#616161", 1.5) + seg(x + 6, 64, x - 6, 76, "#616161", 1.5) : ""); }).join("") +
        txt(420, 30, "œufs du marché (croix)", { s: 11 }) + txt(500, 184, "œufs de la cour", { s: 11 }) +
        [90, 120, 300, 330, 150].map(function (x) { return "<circle cx='" + x + "' cy='180' r='9' fill='#FFEB3B'/><circle cx='" + (x + 6) + "' cy='174' r='5' fill='#FFEB3B'/>"; }).join("")),
      legende: "Le 3 mars, Mamie Ngono met à couver sa poule Blanche sur douze œufs, dont six achetés au marché, marqués d'une croix.",
      contexte: "<p>Mamie Ngono veut agrandir son poulailler. Le <strong>3 mars</strong>, elle place sous sa poule Blanche <strong>6 œufs de sa cour</strong>, où vivent un coq et cinq poules, et <strong>6 œufs achetés au marché</strong>, pondus deux jours plus tôt dans une ferme de poules pondeuses, qu'elle marque d'une croix au crayon. Au 7ᵉ jour, son petit-fils les examine à la lampe torche (le <strong>mirage</strong>).</p>",
      documents: [{ t: "Le mirage du 7ᵉ jour et l'éclosion", html: tableau(["Œufs", "Au mirage (jour 7)", "Éclosion (jour 21)"], [["6 œufs de la cour", "6 œufs montrent une tache sombre et des vaisseaux", "5 poussins"], ["6 œufs du marché", "6 œufs restent clairs, seul le jaune se devine", "aucun poussin"]]) },
        { t: "La ferme de poules pondeuses", html: "<p>Dans les élevages de pondeuses, les poules vivent <strong>sans coq</strong> : elles pondent un œuf presque chaque jour sans accouplement.</p>" }],
      question: "Pourquoi les œufs du marché n'ont-ils donné aucun poussin, alors qu'ils étaient sous la même poule ?",
      tache: "Explique comment se forme un poussin, interprète le mirage et calcule les taux de fécondité et d'éclosion.",
      hypotheses: ["La voisine : les œufs du marché étaient trop vieux.", "Le petit-fils : Blanche est une mauvaise couveuse.", "Toi : les œufs du marché n'ont pas été fécondés, car les pondeuses vivent sans coq ; sans fécondation, pas de poussin."]
    },
    parties: [
      { t: "Les organes reproducteurs et la fécondation",
        html: def("Appareil reproducteur", "Le <strong>coq</strong> possède deux testicules qui produisent les <strong>spermatozoïdes</strong>. La <strong>poule</strong> n'a qu'un ovaire fonctionnel (le gauche), qui produit les <strong>ovules</strong> (les futurs jaunes), et un long conduit, l'<strong>oviducte</strong>, où se forme l'œuf.") +
          def("Fécondation interne", "Lors de l'accouplement, le coq dépose ses spermatozoïdes dans l'oviducte de la poule. Un spermatozoïde s'unit à l'ovule en haut de l'oviducte : l'œuf est alors <strong>fécondé</strong>. La fécondation a lieu à l'intérieur du corps de la femelle.") +
          formule("Spermatozoïde (coq) + ovule (poule) → cellule-œuf → embryon → poussin") +
          ex("Les deux sortes d'œufs", "Les œufs de la cour viennent de poules qui vivent avec un coq : ils peuvent être fécondés. Les œufs du marché viennent de pondeuses sans coq : ils ne le sont jamais.") +
          attention("Une poule pond sans coq : l'œuf de consommation n'est pas fécondé. Le coq n'est nécessaire que pour obtenir des poussins."),
        planches: [A.pl2("Le trajet de l'ovule dans l'oviducte", "L'ovule quitte l'ovaire, est fécondé en haut de l'oviducte, puis reçoit le blanc, les membranes et enfin la coquille, en 24 heures environ.", 640, 220, "Schéma de l'ovaire et de l'oviducte de la poule avec les étapes de formation de l'œuf",
          (function () {
            var s = "<circle cx='80' cy='80' r='38' fill='#FFE082'/>" + [[70, 70], [92, 76], [78, 94], [62, 88]].map(function (p) { return "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='9' fill='#FFB300'/>"; }).join("") + txt(80, 140, "ovaire", { s: 12 });
            s += "<path d='M120 80C200 30 260 160 340 100S480 40 560 120' stroke='#F8BBD0' stroke-width='26' fill='none' stroke-linecap='round'/>";
            [[160, 66, "fécondation", K.ROUGE], [270, 112, "blanc", K.BLEU], [400, 70, "membranes", K.VIOLET], [520, 108, "coquille", "#8D6E63"]].forEach(function (p) { s += "<circle cx='" + p[0] + "' cy='" + p[1] + "' r='8' fill='#FFB300' stroke='" + p[3] + "' stroke-width='3'/>" + txt(p[0], p[1] + 44, p[2], { s: 11.5, c: p[3] }); });
            return s + txt(340, 205, "oviducte : environ 24 heures de l'ovaire à la ponte", { s: 12, c: K.GRIS }) + "<ellipse cx='600' cy='150' rx='16' ry='21' fill='#FAF3E3' stroke='#BCAAA4'/>" + txt(600, 190, "ponte", { s: 11 });
          })())],
        fil: { html: "<p>Les œufs du marché ont été pondus deux jours avant la couvaison : ils étaient frais. Mais ils viennent de poules qui vivent sans coq : aucun spermatozoïde n'a pu rencontrer leur ovule.</p>", verdicts: [[0, "rejetee", "Pondus deux jours plus tôt : ils étaient frais."]] },
        retenir: "Fécondation interne : spermatozoïde du coq + ovule de la poule dans l'oviducte." },
      { t: "L'œuf, réserve et abri de l'embryon",
        html: def("Parties de l'œuf", "De l'extérieur vers l'intérieur : la <strong>coquille</strong> calcaire, percée de pores ; les <strong>membranes coquillières</strong> et la <strong>chambre à air</strong> ; le <strong>blanc</strong> (albumen, réserve d'eau et de protéines) ; le <strong>jaune</strong> (vitellus, réserve de nourriture), maintenu par les <strong>chalazes</strong> ; et sur le jaune, le <strong>germe</strong> (disque germinatif), d'où naît l'embryon s'il est fécondé.") +
          methode("Le mirage", ["dans le noir, placer l'œuf contre une lampe ;", "œuf clair, sans vaisseaux : non fécondé (ou embryon mort très tôt) ;", "tache sombre et réseau de vaisseaux sanguins : embryon vivant ;", "retirer les œufs clairs pour ne pas qu'ils pourrissent sous la poule."]) +
          formule("Taux de fécondité (%) = œufs fécondés ÷ œufs mis à couver × 100") +
          ex("La couvée de Blanche", "Œufs de la cour : 6 ÷ 6 × 100 = <strong>100 %</strong>. Œufs du marché : 0 ÷ 6 × 100 = <strong>0 %</strong>. Sur toute la couvée : 6 ÷ 12 × 100 = <strong>50 %</strong>."),
        planches: [A.pl3("L'œuf, couche par couche", "Fais tourner l'œuf, puis écarte ses couches : la coquille, le blanc, et le jaune portant le germe rouge, retenu par les chalazes.",
          { h: 300, rx: -18, ry: 20, echelle: 1.1, dy: 20, alt: "Œuf en relief dont on écarte la coquille, le blanc et le jaune avec son germe", eclate: "Écarter les couches", objets: oeuf3D(),
            etiquettes: [{ p: [-62, 30, 0], t: "coquille", cote: "g", ec: [-150, 0, 0] }, { p: [0, 82, 0], t: "blanc (albumen)", cote: "g" }, { p: [28, 30, 0], t: "jaune (vitellus)", cote: "d", ec: [140, 0, 0] }, { p: [0, 65, 0], t: "germe", cote: "d", ec: [140, 0, 0] }, { p: [-44, 46, 0], t: "chalaze", cote: "g", ec: [70, 0, 0] }] })],
        fil: { html: "<p>Au mirage, les 6 œufs de la cour montrent un embryon (tache sombre et vaisseaux) : taux de fécondité 100 %. Les 6 œufs du marché restent clairs : 0 %. Ils étaient sous la même poule, dans le même nid : Blanche les a couvés de la même façon, mais il n'y avait pas d'embryon dedans.</p>", verdicts: [[1, "rejetee", "Sous la même poule, les œufs de la cour ont donné 5 poussins : Blanche couve bien."]] },
        retenir: "Le germe donne l'embryon ; le jaune et le blanc le nourrissent ; le mirage repère les œufs fécondés." },
      { t: "L'incubation et l'éclosion",
        html: def("Incubation", "Période pendant laquelle l'œuf fécondé est maintenu au chaud (vers <strong>37,5 °C</strong>) par la poule ou une couveuse, et retourné plusieurs fois par jour. Chez la poule, elle dure <strong>21 jours</strong>.") +
          formule("Date d'éclosion = date de mise à couver + 21 jours &nbsp;·&nbsp; Taux d'éclosion (%) = poussins nés ÷ œufs fécondés × 100") +
          ex("La couvée de Blanche", "Mise à couver le 3 mars : éclosion vers le <strong>24 mars</strong> (3 + 21). Taux d'éclosion : 5 ÷ 6 × 100 ≈ <strong>83 %</strong>.") +
          tableau(["Jour", "Étape du développement"], [["1 à 4", "le cœur bat, les vaisseaux sanguins se forment"], ["7", "embryon visible au mirage"], ["10 à 14", "plumes, bec, pattes"], ["19 à 21", "le poussin perce la chambre à air, puis la coquille avec son diamant"]]) +
          attention("Un œuf fécondé ne se développe qu'au chaud : un œuf fécondé gardé au réfrigérateur ne donnera jamais de poussin."),
        planches: [A.pl2("Le calendrier de la couvée", "Du 3 mars (mise à couver) au 24 mars (éclosion) : mirage au 7ᵉ jour, développement du poussin, puis éclosion au 21ᵉ jour.", 640, 180, "Frise de vingt et un jours avec le mirage au jour sept et l'éclosion au jour vingt et un",
          (function () {
            var s = seg(40, 90, 600, 90, K.GRIS, 3), k;
            for (k = 0; k <= 21; k++) { var x = 40 + k * 26.6; s += seg(x, 84, x, 96, K.GRIS, 1.5) + (k % 7 === 0 ? txt(x, 116, "J" + k, { s: 11, c: K.GRIS }) : ""); }
            s += A.point(40, 90, K.BLEU, "3 mars : mise à couver", { dy: -16, dx: -6 }) + A.point(226, 90, K.VIOLET, "J7 : mirage", { dy: -16, dx: -30 }) + A.point(599, 90, K.VERT, "24 mars : éclosion", { dy: -16, dx: -110 });
            return s + txt(320, 150, "37,5 °C, œufs retournés plusieurs fois par jour", { s: 12, c: K.ORANGE });
          })())],
        fil: { html: "<p>Les 6 œufs fécondés de la cour ont donné 5 poussins le 24 mars, soit 83 % d'éclosion. Les œufs du marché, non fécondés, ne pouvaient rien donner, même au chaud pendant 21 jours.</p>", verdicts: [[2, "validee", "Œufs du marché : 0 % de fécondité (pondeuses sans coq) ; œufs de la cour : 5 poussins."]] },
        retenir: "Incubation : 21 jours à 37,5 °C ; date d'éclosion = mise à couver + 21 jours." }
    ],
    denouement: {
      titre: "Des œufs de la cour, et un coq",
      etapes: ["Les œufs du marché étaient frais, mais issus de pondeuses sans coq (indice 1).", "Au mirage : 100 % de fécondité pour la cour, 0 % pour le marché, sous la même poule (indice 2).", "Éclosion le 24 mars : 5 poussins sur 6 œufs fécondés, soit 83 % (indice 3)."],
      formules: [F("Fécondité (cour)", "6 ÷ 6 × 100", "100 %"), F("Fécondité (marché)", "0 ÷ 6 × 100", "0 %"), F("Fécondité (couvée)", "6 ÷ 12 × 100", "50 %"), F("Date d'éclosion", "3 mars + 21 jours", "24 mars"), F("Taux d'éclosion", "5 ÷ 6 × 100", "≈ 83 %")],
      reponse: "<p>Les œufs du marché n'étaient ni trop vieux (pondus deux jours avant) ni mal couvés (ils étaient sous Blanche, avec ceux de la cour). Ils venaient d'une ferme de poules pondeuses qui vivent <strong>sans coq</strong> : leur ovule n'a jamais été fécondé par un spermatozoïde. Le mirage le confirme : ils sont restés clairs (0 % de fécondité), alors que les 6 œufs de la cour montraient un embryon (100 %). Après 21 jours d'incubation, les œufs de la cour ont donné 5 poussins le 24 mars, soit 83 % d'éclosion. Pour agrandir son poulailler, Mamie Ngono doit faire couver des œufs de poules qui vivent avec un coq.</p>",
      transfert: "<p>Une couveuse reçoit 40 œufs le 10 avril. Au mirage, 34 sont fécondés ; 30 poussins naissent. Calcule les taux de fécondité et d'éclosion et la date d'éclosion. <em>(34 ÷ 40 × 100 = 85 % ; 30 ÷ 34 × 100 ≈ 88 % ; le 1ᵉʳ mai.)</em></p>"
    },
    apc: { situation: "Sous la même poule, six œufs de la cour ont donné cinq poussins, mais six œufs achetés au marché n'ont rien donné.", tache: "Explique la formation du poussin, interprète le mirage et calcule les taux de fécondité et d'éclosion." },
    revision: ["Coq : testicules, spermatozoïdes ; poule : un ovaire, ovules, oviducte.", "Fécondation interne dans l'oviducte ; une poule pond aussi sans coq.", "Œuf : coquille, membranes, chambre à air, blanc, jaune, chalazes, germe.", "Mirage : vaisseaux = embryon ; œuf clair = non fécondé.", "Incubation 21 jours à 37,5 °C ; fécondité = fécondés ÷ couvés × 100 ; éclosion = poussins ÷ fécondés × 100."],
    exo: "<p>Une poule couve 14 œufs à partir du 15 juin. Au mirage, 2 œufs sont clairs ; 11 poussins éclosent. Calcule les taux de fécondité et d'éclosion et donne la date d'éclosion. <em>(12 ÷ 14 × 100 ≈ 86 % ; 11 ÷ 12 × 100 ≈ 92 % ; le 6 juillet.)</em></p>",
    quiz: A.qcm([
      ["Chez la poule, la fécondation est :", "interne", "externe", "inutile pour pondre", "Elle a lieu dans l'oviducte."],
      ["Les spermatozoïdes sont produits par :", "les testicules du coq", "l'ovaire de la poule", "la coquille", "Organes mâles."],
      ["Une poule sans coq :", "pond des œufs non fécondés", "ne pond jamais", "pond des œufs fécondés", "Œufs de consommation."],
      ["L'embryon se développe à partir :", "du germe", "de la coquille", "de la chambre à air", "Disque germinatif sur le jaune."],
      ["Le jaune de l'œuf est :", "une réserve de nourriture", "l'embryon", "une membrane", "Vitellus."],
      ["Au mirage, un œuf clair sans vaisseaux est :", "non fécondé", "sur le point d'éclore", "fécondé", "Pas d'embryon."],
      ["L'incubation chez la poule dure :", "21 jours", "9 jours", "40 jours", "Trois semaines."],
      ["Mise à couver le 3 mars, l'éclosion a lieu vers le :", "24 mars", "13 mars", "3 avril", "3 + 21."],
      ["6 œufs fécondés sur 12 couvés donnent un taux de fécondité de :", "50 %", "6 %", "100 %", "6 ÷ 12 × 100."],
      ["5 poussins pour 6 œufs fécondés donnent un taux d'éclosion d'environ :", "83 %", "50 %", "60 %", "5 ÷ 6 × 100."]
    ])
  });

  /* ═══════════ 5e FRANÇAIS r4 — LE PRÉSENT ET L'IMPARFAIT DE L'INDICATIF ═══════════ */
  function V(m, c) { return "<tspan fill='" + c + "' font-weight='800' text-decoration='underline'>" + m + "</tspan>"; }
  function frise3D() {
    var o = [{ f: "boite", c: [0, -4, 0], d: [520, 8, 60], coul: "#B0BEC5", dessus: "#CFD8DC" }], i;
    for (i = 0; i < 5; i++) o.push({ f: "boite", c: [-220 + i * 44, 12 + (i % 2) * 6, 0], d: [36, 24 + (i % 2) * 12, 36], coul: "#7E57C2", dessus: "#9575CD", ec: [0, 30, 0] });
    o.push({ f: "boite", c: [80, 30, 0], d: [16, 60, 60], coul: K.ROUGE, dessus: "#E57373" });
    for (i = 0; i < 3; i++) o.push({ f: "boite", c: [140 + i * 44, 16, 0], d: [36, 32, 36], coul: K.BLEU, dessus: "#5C7FC4", ec: [0, 30, 0] });
    o.push({ f: "cylindre", c: [230, 0, 0], r: 16, h: 70, n: 12, coul: "#26A69A", dessus: "#4DB6AC" });
    return o;
  }
  A.poser("5e-fr-present-imparfait", {
    c: "5e", m: "francais", rang: 4, titre: "Le présent et l'imparfait de l'indicatif", duree: 40,
    accroche: "« Quand j'étais petit, je vais au champ avec mon grand-père… » : la lettre de Junior a fait sourire sa cousine. Qu'est-ce qui cloche ?",
    intro: "La lettre que Junior envoie à sa cousine Awa, corrigée en rouge par son professeur, est ton corpus et ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["reconnaître le présent et l'imparfait et leurs terminaisons", "distinguer les emplois du présent et de l'imparfait", "former l'imparfait à partir du radical de « nous » au présent", "corriger un récit qui mélange les temps"],
    enquete: {
      titre: "La lettre de Junior à sa cousine",
      svg: A.svg(640, 200, "Une lettre manuscrite avec des verbes soulignés en rouge et en bleu par le professeur",
        rect(0, 0, 640, 200, "#FAFAF5") + rect(40, 20, 560, 165, "#fff", { st: "#D7CCC8" }) + [50, 75, 100, 125, 150].map(function (y) { return seg(60, y, 580, y, "#E3F2FD", 1.5); }).join("") +
        txt(70, 45, "Chère Awa,", { s: 13, a: "start", w: 600 }) + txt(70, 70, "Quand j'étais petit, je " + V("vais", K.ROUGE) + " au champ avec mon grand-père.", { s: 12, a: "start", w: 500 }) +
        txt(70, 95, "Il " + V("se levait", K.BLEU) + " tôt et il " + V("chantait", K.BLEU) + ". Aujourd'hui, je " + V("vis", K.VERT) + " en ville.", { s: 12, a: "start", w: 500 }) +
        txt(70, 120, "Le soleil " + V("se lève", K.VERT) + " à l'est, c'est mon grand-père qui me l'a appris.", { s: 12, a: "start", w: 500 }) +
        txt(70, 145, "Hier, pendant que je " + V("lisais", K.BLEU) + " ta lettre, il " + V("pleuvait", K.BLEU) + " fort.", { s: 12, a: "start", w: 500 }) + txt(560, 172, "Junior", { s: 12, a: "end", w: 600 })),
      legende: "La lettre de Junior : en rouge, l'erreur relevée par le professeur ; en bleu, des imparfaits ; en vert, des présents.",
      contexte: "<p>Junior, élève de 5e à Bertoua, écrit à sa cousine Awa pour lui raconter ses souvenirs du village. Son professeur de français a souligné les verbes : en <strong>rouge</strong> une erreur, en <strong>bleu</strong> les imparfaits, en <strong>vert</strong> les présents. Junior ne comprend pas pourquoi « je vais » est faux alors que « je vis » est juste.</p>",
      documents: [{ t: "Le corpus annoté", html: "<p>❶ Quand j'<strong>étais</strong> petit, je <span style='color:#C62828'><strong>vais</strong></span> au champ avec mon grand-père. <em>(rouge : temps incorrect)</em><br>❷ Il <strong>se levait</strong> tôt et il <strong>chantait</strong>. <em>(bleu : habitudes passées)</em><br>❸ Aujourd'hui, je <strong>vis</strong> en ville. <em>(vert : fait actuel)</em><br>❹ Le soleil <strong>se lève</strong> à l'est. <em>(vert : vérité générale)</em><br>❺ Hier, pendant que je <strong>lisais</strong> ta lettre, il <strong>pleuvait</strong> fort. <em>(bleu : action en cours dans le passé, décor)</em></p>" },
        { t: "Les questions de Junior", html: "<p>« Pourquoi “le soleil se lève” est-il au présent alors que c'est mon grand-père qui me l'a appris il y a longtemps ? Et comment trouver la bonne terminaison de l'imparfait ? »</p>" }],
      question: "Quand emploie-t-on le présent, quand emploie-t-on l'imparfait, et comment corriger la phrase ❶ ?",
      tache: "Observe les phrases annotées, trouve la règle d'emploi de chaque temps et la formation de l'imparfait, puis corrige la lettre.",
      hypotheses: ["Junior : l'imparfait sert pour tout ce qui est passé, le présent pour ce qui se passe maintenant.", "Sa sœur : le présent ne peut parler que du moment où l'on parle ; « le soleil se lève » est donc une faute.", "Awa : le présent sert aussi aux vérités générales et aux habitudes actuelles ; l'imparfait décrit le passé (décor, habitudes, actions en cours) et se forme sur le radical de « nous »."]
    },
    parties: [
      { t: "Observer : présent et imparfait dans la lettre",
        html: "<p><strong>Observe le corpus annoté.</strong> 1. Relève les verbes soulignés en bleu : à quelle époque renvoient-ils ? 2. Relève les verbes en vert : renvoient-ils tous au moment où Junior écrit ? 3. Dans la phrase ❶, quelle époque indique « Quand j'étais petit » ? 4. Formule toi-même la règle avant de lire la suite.</p>" +
          def("Le présent de l'indicatif", "Il exprime une action qui se déroule au moment où l'on parle (« je <strong>vis</strong> en ville »), une <strong>habitude actuelle</strong> (« je <strong>vais</strong> au collège à pied ») ou une <strong>vérité générale</strong>, toujours vraie (« le soleil <strong>se lève</strong> à l'est »).") +
          def("L'imparfait de l'indicatif", "Il exprime, dans le passé, une <strong>habitude</strong> (« il <strong>se levait</strong> tôt »), une <strong>description</strong> ou un décor (« il <strong>pleuvait</strong> fort »), une <strong>action en cours</strong> (« pendant que je <strong>lisais</strong> »).") +
          astuce("Pour choisir, cherche l'indicateur de temps : « aujourd'hui, maintenant, toujours » appellent le présent ; « quand j'étais petit, autrefois, chaque jour (dans le passé) » appellent l'imparfait."),
        planches: [A.pl3("La frise du temps de la lettre", "Fais tourner la frise : à gauche, les blocs violets du passé raconté à l'imparfait ; le mur rouge marque le moment où Junior écrit ; à droite, les blocs bleus du présent ; la colonne verte, toujours debout, représente les vérités générales.",
          { h: 280, rx: -24, ry: 20, echelle: 0.95, dy: 20, alt: "Frise en relief avec des blocs violets pour le passé, un mur rouge pour le moment présent, des blocs bleus et une colonne verte", eclate: "Soulever les blocs", objets: frise3D(),
            etiquettes: [{ p: [-176, 40, 0], t: "passé : imparfait (habitudes, décor)", cote: "g", ec: [0, 30, 0] }, { p: [80, 62, 0], t: "moment où j'écris", cote: "g" }, { p: [184, 34, 0], t: "présent (actuel)", cote: "d", ec: [0, 30, 0] }, { p: [230, 72, 0], t: "vérité générale", cote: "d" }] })],
        fil: { html: "<p>Les verbes en bleu renvoient au passé ; les verbes en vert ne renvoient pas tous au moment présent : « le soleil se lève » est vrai hier, aujourd'hui et demain. Le présent n'est donc pas réservé au moment où l'on parle.</p>", verdicts: [[1, "rejetee", "« Le soleil se lève à l'est » est une vérité générale : le présent est correct."]] },
        retenir: "Présent : maintenant, habitude actuelle, vérité générale. Imparfait : habitude, décor, action en cours dans le passé." },
      { t: "Former l'imparfait",
        html: "<p><strong>Observe :</strong> nous <em>chant</em>ons → il <em>chant</em>ait ; nous <em>finiss</em>ons → il <em>finiss</em>ait ; nous <em>pren</em>ons → je <em>pren</em>ais. Que remarques-tu sur le début du verbe ?</p>" +
          def("Formation de l'imparfait", "On prend le <strong>radical de la 1ʳᵉ personne du pluriel du présent</strong> (« nous ») et on ajoute les terminaisons, les mêmes pour tous les verbes : <strong>-ais, -ais, -ait, -ions, -iez, -aient</strong>.") +
          formule("Imparfait = radical de « nous » au présent + -ais, -ais, -ait, -ions, -iez, -aient") +
          tableau(["Personne", "chanter (nous chant-ons)", "finir (nous finiss-ons)", "lire (nous lis-ons)"], [["je", "chantais", "finissais", "lisais"], ["tu", "chantais", "finissais", "lisais"], ["il, elle", "chantait", "finissait", "lisait"], ["nous", "chantions", "finissions", "lisions"], ["vous", "chantiez", "finissiez", "lisiez"], ["ils, elles", "chantaient", "finissaient", "lisaient"]]) +
          attention("Seul <strong>être</strong> fait exception : j'<strong>étais</strong>, tu étais, il était, nous étions… Et n'oublie pas le <strong>i</strong> de « nous chantions » : il distingue l'imparfait du présent « nous chantons »."),
        planches: [A.pl2("La fabrique de l'imparfait", "Le radical vient de « nous » au présent ; on lui ajoute la terminaison de l'imparfait, la même pour tous les verbes.", 640, 200, "Schéma : nous finissons, on garde finiss, on ajoute la terminaison ait, on obtient il finissait",
          rect(30, 70, 170, 50, "#EDE7F6", { rx: 10 }) + txt(115, 101, "nous finiss|ons", { s: 15, c: K.VIOLET }) + A.fleche(205, 95, 250, 95, K.GRIS) +
          rect(255, 70, 110, 50, "#E3F2FD", { rx: 10 }) + txt(310, 101, "finiss-", { s: 15, c: K.BLEU }) + txt(392, 101, "+", { s: 20 }) +
          rect(415, 70, 80, 50, "#FFF3E0", { rx: 10 }) + txt(455, 101, "-ait", { s: 15, c: K.ORANGE }) + A.fleche(500, 95, 530, 95, K.GRIS) + txt(585, 101, "il finissait", { s: 14, c: K.VERT }) +
          txt(320, 160, "-ais, -ais, -ait, -ions, -iez, -aient", { s: 14, c: K.ORANGE }) + txt(320, 40, "radical de « nous » au présent", { s: 12, c: K.GRIS }))],
        fil: { html: "<p>« Lisais », « pleuvait », « se levait », « chantait » ont tous les terminaisons -ais, -ait. La phrase ❶ commence par « Quand j'étais petit » : elle raconte une habitude passée. Il faut donc l'imparfait : nous all-ons → j'<strong>allais</strong>.</p>", verdicts: [[0, "precisee", "Le passé n'appelle pas toujours l'imparfait seul, mais ici l'habitude passée l'exige : j'allais."]] },
        retenir: "Imparfait = radical de « nous » + -ais, -ais, -ait, -ions, -iez, -aient (sauf être : j'étais)." },
      { t: "Corriger un récit qui mélange les temps",
        html: methode("Vérifier les temps d'un texte", ["repérer les indicateurs de temps (hier, autrefois, aujourd'hui, toujours) ;", "pour chaque verbe, se demander : maintenant ? habitude actuelle ? vérité générale ? ou passé (habitude, décor, action en cours) ?", "vérifier la terminaison avec la formule de l'imparfait ;", "relire le paragraphe : un souvenir raconté reste au passé du début à la fin."]) +
          ex("La phrase ❶ corrigée", "« Quand j'étais petit, j'<strong>allais</strong> au champ avec mon grand-père. Il se levait tôt et il chantait. » L'habitude passée est à l'imparfait ; « Aujourd'hui, je vis en ville » reste au présent ; « Le soleil se lève à l'est » reste au présent de vérité générale.") +
          formule("aller : nous all-ons → j'allais ; voir : nous voy-ons → je voyais ; faire : nous fais-ons → je faisais") +
          attention("Ne confonds pas « il chantait » (imparfait, -ait) et « il chantera » (futur) ou « il chanta » (passé simple, que tu étudieras plus tard).") +
          astuce("Relis ton texte à voix haute en remplaçant le verbe par « il était » : si cela sonne juste, c'est l'imparfait qu'il faut."),
        planches: [A.pl2("La lettre corrigée", "La seule correction : « je vais » devient « j'allais » ; les deux présents restent justes, l'un pour le fait actuel, l'autre pour la vérité générale.", 640, 190, "Tableau de cinq phrases de la lettre avec le temps employé et la raison",
          (function () {
            var s = "", L = [["❶ j'allais (et non je vais)", "imparfait", "habitude passée"], ["❷ se levait, chantait", "imparfait", "habitudes passées"], ["❸ je vis", "présent", "fait actuel"], ["❹ se lève", "présent", "vérité générale"], ["❺ lisais, pleuvait", "imparfait", "action en cours, décor"]];
            L.forEach(function (l, i) { var y = 18 + i * 32; s += rect(30, y, 580, 28, i === 0 ? "#FFEBEE" : (l[1] === "présent" ? "#E8F5E9" : "#EDE7F6"), { rx: 6 }) + txt(44, y + 19, l[0], { s: 12.5, a: "start" }) + txt(380, y + 19, l[1], { s: 12.5, c: l[1] === "présent" ? K.VERT : K.VIOLET }) + txt(600, y + 19, l[2], { s: 12, c: K.GRIS, a: "end" }); });
            return s;
          })())],
        fil: { html: "<p>Awa avait raison : le présent sert pour le fait actuel (« je vis en ville ») et pour la vérité générale (« le soleil se lève ») ; l'imparfait sert pour les souvenirs, habitudes et décors du passé. La lettre est juste dès qu'on écrit « j'allais ».</p>", verdicts: [[2, "validee", "Présent : actuel et vérités générales ; imparfait : passé décrit, habituel, en cours ; formé sur « nous »."]] },
        retenir: "Un souvenir se raconte à l'imparfait ; le présent garde ses emplois actuels et généraux." }
    ],
    denouement: {
      titre: "« Quand j'étais petit, j'allais au champ »",
      etapes: ["« Le soleil se lève » est une vérité générale : le présent ne parle pas que du moment présent (indice 1).", "Imparfait = radical de « nous » + -ais… : nous all-ons → j'allais (indice 2).", "Habitude passée à l'imparfait, fait actuel et vérité générale au présent (indice 3)."],
      formules: [F("Imparfait d'aller", "nous all|ons → all- + -ais", "j'allais"), F("Imparfait de finir", "nous finiss|ons → finiss- + -ait", "il finissait"), F("Imparfait de lire", "nous lis|ons → lis- + -ais", "je lisais"), F("Exception", "être", "j'étais, il était")],
      reponse: "<p>La phrase ❶ raconte une habitude du passé, annoncée par « Quand j'étais petit » : le verbe doit être à l'<strong>imparfait</strong>. On le forme sur le radical de « nous » au présent : nous all-ons → j'<strong>allais</strong>. Les autres verbes sont justes : « se levait », « chantait », « lisais », « pleuvait » sont des imparfaits d'habitude, d'action en cours ou de décor ; « je vis » est un présent de fait actuel ; « le soleil se lève » est un présent de <strong>vérité générale</strong>, vrai à toutes les époques, même si le grand-père l'a appris à Junior il y a longtemps. Junior se trompait en réservant le présent au moment où l'on parle, et sa sœur aussi.</p>",
      transfert: "<p>Mets les verbes entre parenthèses au temps qui convient : « Autrefois, les enfants du village (puiser) l'eau à la source. Aujourd'hui, une borne-fontaine (se trouver) au centre du village. L'eau (bouillir) à 100 °C. » <em>(puisaient : habitude passée ; se trouve : fait actuel ; bout : vérité générale.)</em></p>"
    },
    apc: { situation: "Dans une lettre à sa cousine, Junior mélange le présent et l'imparfait en racontant ses souvenirs du village.", tache: "Explique les emplois des deux temps et la formation de l'imparfait, puis corrige la lettre." },
    revision: ["Présent : action actuelle, habitude actuelle, vérité générale.", "Imparfait : habitude, description, action en cours dans le passé.", "Imparfait = radical de « nous » au présent + -ais, -ais, -ait, -ions, -iez, -aient.", "Exception : être → j'étais.", "Les indicateurs de temps guident le choix."],
    exo: "<p>Écris cinq lignes pour raconter une journée habituelle de ton enfance, à l'imparfait, puis deux lignes au présent sur ta vie actuelle. Souligne les imparfaits en bleu et les présents en vert, comme le professeur de Junior.</p>",
    quiz: A.qcm([
      ["« Le soleil se lève à l'est » : ce présent exprime :", "une vérité générale", "une habitude passée", "une action future", "Toujours vrai."],
      ["« Quand j'étais petit, j'... au champ » :", "allais", "vais", "irai", "Habitude passée : imparfait."],
      ["Les terminaisons de l'imparfait sont :", "-ais, -ais, -ait, -ions, -iez, -aient", "-e, -es, -e, -ons, -ez, -ent", "-rai, -ras, -ra, -rons, -rez, -ront", "Mêmes pour tous les verbes."],
      ["L'imparfait se forme sur le radical :", "de « nous » au présent", "de l'infinitif seul", "de « je » au futur", "nous finiss-ons → finissait."],
      ["L'imparfait de « finir » à la 3ᵉ personne du singulier est :", "il finissait", "il finait", "il finira", "nous finiss-ons."],
      ["« Il pleuvait fort » exprime :", "un décor dans le passé", "une vérité générale", "un ordre", "Description."],
      ["Le verbe qui fait exception à la formation de l'imparfait est :", "être", "avoir", "aller", "j'étais."],
      ["« Aujourd'hui, je vis en ville » est au :", "présent", "imparfait", "futur", "Fait actuel."],
      ["« Nous chantions » se distingue de « nous chantons » par :", "le i de l'imparfait", "le s final", "l'accent", "Terminaison -ions."],
      ["« Autrefois, les enfants (puiser) l'eau » :", "puisaient", "puisent", "puiseront", "Habitude passée."]
    ])
  });
})();
