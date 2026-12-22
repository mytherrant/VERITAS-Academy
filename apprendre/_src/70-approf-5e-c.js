/* Leçons APPROFONDIES — lot 3a (22/12/2026) : 5e Histoire r2, r4 ; 5e ECM r1, r3.
   Remplacent les versions courtes de 66-inter-5e-*.js. Outils : 70-approf-00-outils.js.
   Faits historiques repris des versions courtes validées ; dates données au siècle quand elles sont discutées. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function bonhomme(x, z, coul, t) { t = t || 1; return [{ f: "cylindre", c: [x, 0, z], r: 7 * t, r2: 5 * t, h: 24 * t, n: 12, coul: coul }, { f: "sphere", c: [x, 31 * t, z], r: 7 * t, coul: "#8D5524" }]; }

  /* ═══════════ 5e HISTOIRE r2 — LES VAGUES DE MIGRATIONS AU CAMEROUN ═══════════ */
  var GROUPES = [["Soudanais", "Nord, Extrême-Nord, Adamaoua", "Peuls, Mafa, Tupuri, Massa, Kotoko", K.ORANGE], ["Semi-Bantou", "Ouest, Nord-Ouest", "Bamiléké, Bamoun, Tikar", K.VIOLET], ["Bantou", "Sud, Centre, Est, Littoral", "Beti-Fang, Bassa, Duala, Maka", K.VERT]];
  A.poser("5e-hist-migrations", {
    c: "5e", m: "histoire", rang: 2, titre: "Les vagues de migrations au Cameroun", duree: 45,
    accroche: "« Nos ancêtres ont traversé la Sanaga sur le dos d'un serpent », affirme le grand-père d'Essomba. Le professeur d'histoire, lui, parle de migration. Et si les deux disaient vrai ?",
    intro: "Le récit du grand-père d'Essomba, comparé à ce que les historiens savent des déplacements de peuples, est ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["identifier les trois grands groupes de peuplement", "expliquer les causes des migrations", "situer quelques migrations célèbres dans le temps et l'espace", "distinguer une légende d'un fait historique, et voir ce qu'elle garde"],
    enquete: {
      titre: "Le serpent de la Sanaga",
      svg: A.svg(640, 200, "Un fleuve traversé par une file de personnes portant des paniers, avec un grand serpent formant un pont",
        rect(0, 0, 640, 200, "#E8F5E9") + "<path d='M0 110Q160 80 320 112T640 100V150Q480 160 320 140T0 150Z' fill='#4FC3F7'/>" +
        "<path d='M120 120Q220 96 320 124T520 118' stroke='#6D4C41' stroke-width='14' fill='none' stroke-linecap='round'/><circle cx='522' cy='118' r='12' fill='#6D4C41'/>" +
        [150, 200, 250, 300, 350, 400, 450].map(function (x, i) { var y = 104 + Math.sin(i) * 6; return "<circle cx='" + x + "' cy='" + (y - 22) + "' r='6' fill='#8D5524'/><rect x='" + (x - 5) + "' y='" + (y - 16) + "' width='10' height='16' fill='" + [K.ORANGE, K.BLEU, K.VERT][i % 3] + "'/>"; }).join("") +
        txt(320, 30, "rive nord", { s: 12 }) + txt(320, 186, "rive sud : vers le Centre et le Sud", { s: 12 }) + txt(90, 96, "Sanaga", { s: 13, c: K.BLEU })),
      legende: "Le récit raconté au village : un serpent géant sert de pont aux Beti pour franchir la Sanaga.",
      contexte: "<p>Essomba, élève de 5e à Mbalmayo, écoute son grand-père : les ancêtres beti, poursuivis par des ennemis, seraient arrivés au bord de la Sanaga ; un serpent géant se serait allongé d'une rive à l'autre pour les faire passer. Le professeur d'histoire, lui, explique qu'entre le XVIIIe et le XIXe siècle, les Beti-Fang ont migré vers le sud et franchi la Sanaga, poussés notamment par les Vute et les Peuls.</p>",
      documents: [{ t: "Ce que disent les historiens", html: tableau(["Peuple", "Migration", "Époque"], [["Beti-Fang", "descente vers le sud, traversée de la Sanaga", "XVIIIe-XIXe siècle"], ["Peuls", "installation au Nord, puis jihad de Modibo Adama", "début du XIXe siècle"], ["Bamoun", "royaume fondé par Nchare Yen, venu du pays tikar", "fin du XIVe siècle selon la tradition"], ["Duala", "installation sur l'estuaire du Wouri", "avant l'arrivée des Européens"]]) }],
      question: "Le récit du serpent est-il faux, et pourquoi les peuples du Cameroun se sont-ils déplacés ?",
      tache: "Identifie les grands groupes de peuplement, explique les causes des migrations et dis ce que garde la légende.",
      hypotheses: ["Essomba : le récit est une invention sans valeur ; il n'y a jamais eu de traversée.", "Sa cousine : les peuples du Cameroun ont toujours vécu là où ils sont aujourd'hui.", "Le professeur : les peuples sont arrivés par vagues pour des raisons précises ; la légende garde, à sa manière, le souvenir d'un passage réel."]
    },
    parties: [
      { t: "Les grands groupes de peuplement",
        html: def("Migration", "Déplacement d'un groupe humain qui quitte une région pour s'installer durablement dans une autre.") +
          tableau(["Groupe", "Régions", "Exemples de peuples"], GROUPES.map(function (g) { return g.slice(0, 3); })) +
          "<p>Les <strong>Pygmées</strong> (Baka, Bagyeli…) dans la forêt et les <strong>Sao</strong> au bord du lac Tchad sont considérés comme les plus anciens occupants.</p>" +
          formule("Nord : Soudanais · Ouest : semi-Bantou · Sud : Bantou") +
          attention("Ces groupes sont définis par les <strong>langues</strong> et les cultures, pas par une « race ». Ils se sont mêlés au cours des siècles."),
        planches: [A.pl3("La carte des peuplements en relief", "Fais tourner la maquette, puis lance les migrations : chaque bloc coloré est une zone de peuplement, et les personnages se déplacent vers leur région d'installation.",
          { h: 320, rx: -32, ry: 18, echelle: 0.85, dy: 30, alt: "Maquette en relief du Cameroun découpée en trois zones colorées avec des personnages", eclate: "Lancer les migrations",
            objets: [sol(300, 520, "#BCAAA4", "#D7CCC8"), { f: "boite", c: [30, 4, 170], d: [140, 8, 160], coul: K.ORANGE, dessus: "#FFCC80" }, { f: "boite", c: [-60, 4, 10], d: [120, 8, 140], coul: K.VIOLET, dessus: "#CE93D8" }, { f: "boite", c: [40, 4, -150], d: [220, 8, 180], coul: K.VERT, dessus: "#A5D6A7" }]
              .concat(bonhomme(80, 120, "#E65100")).concat(bonhomme(-60, 20, "#6A1B9A")).concat(bonhomme(20, 40, "#2E7D32"))
              .map(function (o, i) { if (i === 8 || i === 9) o.ec = [20, 0, -180]; return o; }),
            etiquettes: [{ p: [30, 10, 170], t: "Nord : Soudanais", cote: "d" }, { p: [-60, 10, 10], t: "Ouest : semi-Bantou", cote: "g" }, { p: [40, 10, -150], t: "Sud : Bantou", cote: "d" }, { p: [20, 70, 40], t: "Beti : traversée vers le sud", cote: "d", ec: [20, 0, -180] }] })],
        fil: { html: "<p>Les historiens retrouvent dans les langues et les traditions la trace de peuples venus d'ailleurs : les Beti-Fang sont descendus vers le sud, les Peuls sont arrivés au Nord, les Bamoun viennent du pays tikar. Les peuples n'ont donc pas toujours vécu là où ils sont aujourd'hui.</p>", verdicts: [[1, "rejetee", "Beti-Fang, Peuls, Bamoun : de nombreux peuples sont arrivés par vagues."]] },
        retenir: "Trois groupes : Soudanais au Nord, semi-Bantou à l'Ouest, Bantou au Sud." },
      { t: "Pourquoi migrer ?",
        html: tableau(["Cause", "Exemple"], [["guerres et razzias", "le jihad peul pousse des peuples vers les montagnes ou vers le sud"], ["recherche de terres fertiles et de pâturages", "éleveurs peuls à la recherche de pâturages"], ["conflits de succession", "un prince écarté part fonder son propre royaume (Nchare Yen)"], ["catastrophes", "sécheresse, famine, épidémie"], ["commerce", "les Duala sur l'estuaire, intermédiaires avec les Européens"]]) +
          methode("Expliquer une migration", ["qui part ? (le peuple) ;", "d'où, vers où ? (les régions) ;", "quand ? (le siècle) ;", "pourquoi ? (la cause : fuir, chercher, fonder, commercer)."]) +
          ex("La migration beti", "Qui ? les Beti-Fang. D'où, vers où ? du nord de la Sanaga vers le Centre et le Sud. Quand ? XVIIIe-XIXe siècle. Pourquoi ? pressés par les Vute et les Peuls : <strong>fuir la guerre</strong>.") +
          formule("XIXe siècle = années 1801 à 1900 · siècle = centaine d'années + 1"),
        planches: [A.pl2("Les causes qui poussent et qui attirent", "Certaines causes poussent à partir (guerre, famine), d'autres attirent ailleurs (terres, commerce).", 640, 210, "Schéma avec à gauche les causes qui poussent à partir et à droite celles qui attirent",
          rect(30, 40, 220, 140, "#FFEBEE", { rx: 12, st: K.ROUGE }) + txt(140, 64, "ce qui pousse à partir", { s: 13, c: K.ROUGE }) + ["guerres, razzias", "conflits de succession", "sécheresse, famine"].map(function (t, i) { return txt(140, 96 + i * 26, t, { s: 12, w: 500 }); }).join("") +
          rect(390, 40, 220, 140, "#E8F5E9", { rx: 12, st: K.VERT }) + txt(500, 64, "ce qui attire ailleurs", { s: 13, c: K.VERT }) + ["terres fertiles", "pâturages", "lieux de commerce"].map(function (t, i) { return txt(500, 96 + i * 26, t, { s: 12, w: 500 }); }).join("") +
          A.fleche(260, 110, 380, 110, K.NUIT) + txt(320, 100, "migration", { s: 12.5 }))],
        fil: { html: "<p>Les Beti fuyaient la guerre : c'est exactement ce que dit le récit du grand-père (« poursuivis par des ennemis »). Le serpent n'est pas un fait, mais le passage du fleuve sous la menace en est un.</p>", verdicts: [[0, "precisee", "Le serpent n'est pas un fait, mais la fuite et le passage de la Sanaga en sont."]] },
        retenir: "On migrait pour fuir la guerre, chercher des terres ou commercer." },
      { t: "Quelques migrations célèbres et leurs légendes",
        html: tableau(["Peuple", "Ce que dit l'histoire", "Ce que garde la tradition"], [["Peuls", "au début du XIXe siècle, Modibo Adama mène le jihad et fonde l'émirat de l'Adamaoua", "la mémoire des conquêtes et des lamidats"], ["Beti-Fang", "descente vers le sud, traversée de la Sanaga (XVIIIe-XIXe siècle)", "le serpent qui sert de pont"], ["Bamoun", "royaume fondé par Nchare Yen, venu du pays tikar", "la fondation par un prince parti de chez les siens"], ["Duala", "installation sur l'estuaire du Wouri, commerce avec les Européens", "les ancêtres fondateurs venus par l'eau"]]) +
          def("Légende de migration", "Récit transmis oralement qui raconte l'arrivée d'un peuple avec des éléments merveilleux. Elle n'est pas un document exact, mais elle garde le <strong>souvenir</strong> d'un événement réel (un départ, une traversée, une fondation).") +
          methode("Lire une légende en historien", ["repérer l'élément merveilleux (le serpent) ;", "repérer ce qui est vraisemblable (fuite, fleuve, date approximative) ;", "comparer avec d'autres sources (langues, traditions voisines, écrits)."]) +
          astuce("Pour retenir les trois groupes du nord au sud : <strong>So</strong>udanais, <strong>Se</strong>mi-Bantou, <strong>Ba</strong>ntou : « So-Se-Ba », du haut vers le bas de la carte."),
        planches: [A.pl2("Une frise des migrations", "Repères approximatifs : la fondation du royaume bamoun, la descente des Beti, le jihad d'Adama.", 640, 190, "Frise chronologique du XIVe au XIXe siècle avec trois repères",
          (function () {
            var s = seg(40, 100, 610, 100, K.NUIT, 3), i;
            for (i = 0; i <= 6; i++) { var x = 40 + i * 95; s += seg(x, 94, x, 106, K.NUIT, 2) + txt(x, 124, (1300 + i * 100) + "", { s: 11, c: K.GRIS }); }
            s += rect(40 + 95 * 0.9, 84, 95 * 0.2, 32, K.VIOLET, { rx: 4 }) + txt(40 + 95, 70, "Bamoun : Nchare Yen", { s: 11.5, c: K.VIOLET }) + txt(40 + 95, 56, "(fin XIVe, tradition)", { s: 10.5, c: K.GRIS });
            s += rect(40 + 95 * 4, 90, 95 * 2, 20, "#A5D6A7", { rx: 4 }) + txt(410, 150, "Beti-Fang : traversée de la Sanaga (XVIIIe-XIXe)", { s: 11.5, c: K.VERT });
            s += rect(40 + 95 * 5.05, 84, 12, 32, K.ORANGE, { rx: 3 }) + txt(40 + 95 * 5.1, 70, "jihad d'Adama (début XIXe)", { s: 11.5, c: K.ORANGE });
            return s;
          })())],
        fil: { html: "<p>Le professeur avait raison : les peuples sont arrivés par vagues, pour fuir la guerre ou chercher des terres, et la légende du serpent garde à sa manière le souvenir d'une vraie traversée de la Sanaga sous la menace.</p>", verdicts: [[2, "validee", "Vagues de migrations aux causes précises ; la légende garde la mémoire d'un fait réel."]] },
        retenir: "Une légende de migration n'est pas exacte, mais elle garde la mémoire d'un fait réel." }
    ],
    denouement: {
      titre: "Le grand-père et le professeur disaient vrai, chacun à sa façon",
      etapes: ["Les peuples du Cameroun sont arrivés par vagues : Soudanais au Nord, semi-Bantou à l'Ouest, Bantou au Sud (indice 1).", "Les Beti fuyaient la guerre, comme le dit le récit (indice 2).", "Le serpent est merveilleux, mais la traversée de la Sanaga est réelle (indice 3)."],
      formules: [F("Groupes de peuplement", "Nord + Ouest + Sud", "Soudanais, semi-Bantou, Bantou"), F("Migration beti", "XVIIIe-XIXe siècle", "années 1701 à 1900"), F("Jihad d'Adama", "début du XIXe siècle", "début des années 1800"), F("Lire une légende", "merveilleux + vraisemblable + autres sources", "fait historique")],
      reponse: "<p>Le récit du serpent n'est pas un document exact, mais il n'est pas « sans valeur » : c'est une <strong>légende de migration</strong>. Elle garde le souvenir d'un fait réel que confirment les historiens : entre le XVIIIe et le XIXe siècle, les <strong>Beti-Fang</strong> sont descendus vers le sud et ont <strong>franchi la Sanaga</strong>, poussés par les Vute et les Peuls. Les peuples du Cameroun sont arrivés par <strong>vagues</strong> (Soudanais au Nord, semi-Bantou à l'Ouest, Bantou au Sud), après les Pygmées et les Sao, pour <strong>fuir la guerre</strong>, <strong>chercher des terres</strong>, <strong>fonder un royaume</strong> ou <strong>commercer</strong>.</p>",
      transfert: "<p>Analyse en historien ce récit inventé : « Les ancêtres du village sont venus de l'est en suivant un oiseau blanc, après une grande famine. » Que garde la légende, et quel élément est merveilleux ? <em>(Fait vraisemblable : départ vers l'ouest après une famine ; merveilleux : l'oiseau guide ; à vérifier avec d'autres sources.)</em></p>"
    },
    apc: { situation: "Un grand-père raconte que ses ancêtres ont traversé la Sanaga sur le dos d'un serpent ; le professeur parle de migration.", tache: "Explique ce que l'histoire sait des migrations au Cameroun et ce que garde la légende." },
    revision: ["Premiers occupants : Pygmées et Sao.", "Trois groupes : Soudanais (Nord), semi-Bantou (Ouest), Bantou (Sud).", "Causes : guerres, terres, conflits de succession, catastrophes, commerce.", "Adama et le jihad peul ; traversée de la Sanaga par les Beti ; Nchare Yen fonde le royaume bamoun.", "Une légende de migration garde la mémoire d'un fait réel."],
    exo: "<p>Classe ces peuples dans leur groupe : Bassa, Bamiléké, Tupuri, Duala, Bamoun, Peuls. Puis indique une cause de migration pour les Beti. <em>(Bantou : Bassa, Duala ; semi-Bantou : Bamiléké, Bamoun ; Soudanais : Tupuri, Peuls ; Beti : fuir la pression des Vute et des Peuls.)</em></p>",
    quiz: A.qcm([
      ["Les plus anciens occupants du Cameroun sont :", "les Pygmées et les Sao", "les Peuls", "les Duala", "Avant les migrations."],
      ["Les Peuls, Tupuri et Mafa appartiennent au groupe :", "soudanais", "bantou", "semi-bantou", "Nord du pays."],
      ["Les Bamiléké et les Bamoun sont :", "semi-Bantou", "Soudanais", "Bantou", "Ouest du pays."],
      ["Les Beti-Fang, Bassa et Duala sont :", "Bantou", "Soudanais", "semi-Bantou", "Sud du pays."],
      ["Le jihad peul du début du XIXe siècle est mené par :", "Modibo Adama", "Nchare Yen", "Rudolf Duala Manga Bell", "Émirat de l'Adamaoua."],
      ["Le royaume bamoun est fondé par :", "Nchare Yen", "Modibo Adama", "un roi duala", "Venu du pays tikar."],
      ["Les Beti-Fang ont franchi :", "la Sanaga", "le Wouri", "la Bénoué", "Descente vers le sud."],
      ["Une cause fréquente de migration :", "fuir la guerre", "aller à l'école", "voter", "Guerres et razzias."],
      ["Le XIXe siècle correspond aux années :", "1801 à 1900", "1901 à 2000", "1701 à 1800", "Siècle = centaine + 1."],
      ["Une légende de migration :", "garde le souvenir d'un fait réel", "est un document exact", "n'a aucune valeur", "Merveilleux + mémoire."]
    ])
  });

  /* ═══════════ 5e HISTOIRE r4 — SOCIÉTÉS ÉTATIQUES ET SOCIÉTÉS ÉGALITAIRES ═══════════ */
  function chefferie3D() {
    var o = [sol(520, 260, "#BCAAA4", "#D7CCC8")];
    o.push({ f: "boite", c: [-130, 10, 0], d: [180, 20, 140], coul: "#A1887F", dessus: "#BCAAA4" }, { f: "boite", c: [-130, 30, 0], d: [120, 20, 90], coul: "#8D6E63", dessus: "#A1887F" }, { f: "boite", c: [-130, 50, 0], d: [60, 20, 50], coul: "#6D4C41", dessus: "#8D6E63" });
    o = o.concat(bonhomme(-130, 0, K.OR).map(function (b) { b.c = [b.c[0], b.c[1] + 60, b.c[2]]; return b; }));
    [[-170, -20], [-90, -20], [-170, 20], [-90, 20]].forEach(function (p) { o = o.concat(bonhomme(p[0], p[1], K.VIOLET, 0.8).map(function (b) { b.c = [b.c[0], b.c[1] + 40, b.c[2]]; return b; })); });
    [[-200, -55], [-160, -60], [-120, -60], [-80, -55], [-60, 40]].forEach(function (p) { o = o.concat(bonhomme(p[0], p[1], K.GRIS, 0.75).map(function (b) { b.c = [b.c[0], b.c[1] + 20, b.c[2]]; return b; })); });
    var i; for (i = 0; i < 7; i++) { var a = i / 7 * 2 * Math.PI; o = o.concat(bonhomme(130 + Math.cos(a) * 60, Math.sin(a) * 60, i === 0 ? K.VERT : "#26A69A", 0.85)); }
    o.push({ f: "cylindre", c: [130, 0, 0], r: 16, h: 6, n: 14, coul: "#FF7043" });
    return o;
  }
  A.poser("5e-hist-societes", {
    c: "5e", m: "histoire", rang: 4, titre: "Les sociétés étatiques et les sociétés égalitaires du Cameroun", duree: 45,
    accroche: "Tchoupo raconte que dans son village de l'Ouest, le fo décide et que les notables exécutent. Ngo Bassong répond que chez ses ancêtres bassa, « il n'y avait pas de roi ». L'un des deux ment-il ?",
    intro: "Le débat entre Tchoupo et Ngo Bassong pendant la préparation d'un exposé est ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["définir société étatique et société égalitaire", "décrire l'organisation de chacune", "donner des exemples au Cameroun", "comparer les deux modèles sans les hiérarchiser"],
    enquete: {
      titre: "Un fo ou pas de roi ?",
      svg: A.svg(640, 200, "À gauche, une pyramide du pouvoir avec un chef au sommet ; à droite, un cercle de personnes assises en palabre",
        rect(0, 0, 640, 200, "#FFF8E1") + "<path d='M60 180L170 40L280 180Z' fill='#D7CCC8' stroke='#8D6E63'/>" + txt(170, 72, "fo", { s: 13, c: K.NUIT }) + txt(170, 120, "notables", { s: 12 }) + txt(170, 164, "population", { s: 12 }) + seg(110, 140, 230, 140, "#8D6E63", 1) + seg(136, 100, 204, 100, "#8D6E63", 1) +
        "<circle cx='470' cy='110' r='64' fill='none' stroke='" + K.VERT + "' stroke-dasharray='5 5'/>" + [0, 1, 2, 3, 4, 5, 6].map(function (i) { var a = i / 7 * 2 * Math.PI; return "<circle cx='" + (470 + Math.cos(a) * 64).toFixed(1) + "' cy='" + (110 + Math.sin(a) * 64).toFixed(1) + "' r='11' fill='" + K.VERT + "'/>"; }).join("") + txt(470, 115, "palabre", { s: 13, c: K.VERT }) +
        txt(170, 24, "chez Tchoupo (Ouest)", { s: 12 }) + txt(470, 24, "chez Ngo Bassong (Sanaga-Maritime)", { s: 12 })),
      legende: "Deux façons d'organiser le pouvoir avant la colonisation.",
      contexte: "<p>Tchoupo et Ngo Bassong préparent un exposé sur l'organisation politique ancienne du Cameroun. Tchoupo décrit la chefferie de son village : un <strong>fo</strong>, des <strong>notables</strong>, des sociétés coutumières, des règles strictes. Ngo Bassong affirme que chez les Bassa, autrefois, les décisions se prenaient en <strong>palabre</strong>, sous l'autorité des aînés de chaque lignage. Un camarade lance : « Une société sans roi, c'est le désordre. »</p>",
      documents: [{ t: "Fiche du professeur", html: tableau(["Peuple", "Qui décide ?", "Administration, impôts, armée ?"], [["Bamoun", "le roi (mfon) et sa cour", "oui"], ["Lamidat peul", "le lamido", "oui"], ["Chefferie bamiléké", "le fo et ses notables", "oui"], ["Beti", "les aînés des lignages", "non"], ["Bassa", "les aînés, en palabre", "non"], ["Mafa (monts Mandara)", "chefs de famille et de quartier", "non"]]) }],
      question: "Tchoupo et Ngo Bassong peuvent-ils avoir raison tous les deux, et une société sans roi est-elle forcément désordonnée ?",
      tache: "Définis les deux types de société, classe les exemples et compare leurs organisations.",
      hypotheses: ["Tchoupo : tous les peuples du Cameroun avaient un roi ; Ngo Bassong se trompe.", "Le camarade : une société sans roi n'a ni règles ni autorité, c'est le désordre.", "Le professeur : il existait deux modèles, l'un centralisé autour d'un chef, l'autre où l'autorité est partagée entre aînés et lignages, chacun avec ses règles."]
    },
    parties: [
      { t: "La société étatique",
        html: def("Société étatique (centralisée)", "Société dirigée par un <strong>chef unique</strong> (roi, sultan, lamido, fo) qui détient l'essentiel du pouvoir sur un territoire, avec une <strong>administration</strong>, une <strong>armée</strong> et des <strong>impôts</strong> ou tributs.") +
          tableau(["Exemple", "Chef", "Organisation"], [["royaume bamoun", "le mfon (roi)", "cour, notables, armée, palais de Foumban"], ["chefferies bamiléké", "le fo (ou fon)", "notables, sociétés coutumières, serviteurs"], ["lamidats peuls", "le lamido", "conseillers, collecteurs de l'impôt, cavaliers"], ["sultanat du Mandara, royaumes kotoko", "le sultan, le roi", "cour, armée, villes fortifiées"]]) +
          formule("Étatique = un chef central + une administration + une hiérarchie") +
          ex("Chez Tchoupo", "Le fo décide, les notables l'entourent et exécutent, les sociétés coutumières font respecter les règles : c'est une société <strong>étatique</strong>."),
        planches: [A.pl3("Deux organisations en relief", "Fais tourner la maquette : à gauche, la pyramide d'une chefferie (le chef en or au sommet, les notables, puis la population) ; à droite, le cercle d'une palabre autour du feu, où les aînés sont au même niveau.",
          { h: 320, rx: -26, ry: 20, echelle: 0.9, dy: 30, alt: "Une pyramide à trois étages avec des personnages, et un cercle de personnages autour d'un feu", objets: chefferie3D(),
            etiquettes: [{ p: [-130, 100, 0], t: "le chef (fo, roi, lamido)", cote: "g" }, { p: [-170, 70, 20], t: "notables, conseillers", cote: "g" }, { p: [-200, 40, -55], t: "population", cote: "g" }, { p: [130, 10, 0], t: "palabre autour du feu", cote: "d" }, { p: [190, 40, 0], t: "aînés des lignages, au même niveau", cote: "d" }] })],
        fil: { html: "<p>La fiche du professeur montre des chefs centraux chez les Bamoun, les Bamiléké et les Peuls, mais pas chez les Beti, les Bassa ou les Mafa. Tous les peuples du Cameroun n'avaient donc pas de roi : Ngo Bassong ne se trompe pas.</p>", verdicts: [[0, "rejetee", "Beti, Bassa, Mafa n'avaient pas de chef central : tous les peuples n'avaient pas de roi."]] },
        retenir: "Étatique : un chef central, une administration, une hiérarchie." },
      { t: "La société égalitaire",
        html: def("Société égalitaire (lignagère, segmentaire)", "Société <strong>sans pouvoir central</strong>, où l'autorité est partagée entre <strong>chefs de lignage</strong>, <strong>aînés</strong> et conseils de village.") +
          def("Lignage", "Ensemble des descendants d'un même ancêtre connu. Le chef de lignage est en général l'aîné.") +
          tableau(["Exemple", "Qui a l'autorité ?", "Comment décide-t-on ?"], [["Beti", "le chef de lignage (aîné)", "en conseil des aînés"], ["Bassa", "les aînés", "en palabre"], ["Maka, Bakweri", "chefs de famille et de lignage", "en assemblée"], ["Mafa, Mofou (Nord)", "chefs de famille et de quartier", "en conseil"]]) +
          attention("« Égalitaire » ne veut pas dire <strong>sans règle</strong> : l'âge, le mérite, la parole donnée et les interdits y comptent beaucoup. Les conflits sont réglés par les aînés, avec des sanctions."),
        planches: [A.pl2("Le règlement d'un conflit sans roi", "Chez les Bassa, un conflit de champ est réglé en palabre : chacun parle, les aînés écoutent, puis décident ensemble.", 640, 210, "Trois étapes d'une palabre : exposer, discuter, décider",
          (function () {
            var s = "", E = [["1. exposer", ["chaque partie", "présente sa version"], K.BLEU], ["2. discuter", ["témoins et aînés", "prennent la parole"], K.VIOLET], ["3. décider", ["les aînés tranchent :", "sanction ou réconciliation"], K.VERT]];
            E.forEach(function (e, i) { var x = 20 + i * 210; s += rect(x, 50, 190, 110, "#fff", { rx: 12, st: e[2] }) + txt(x + 95, 84, e[0], { s: 14, c: e[2] }) + txt(x + 95, 114, e[1][0], { s: 11.5, w: 500 }) + txt(x + 95, 132, e[1][1], { s: 11.5, w: 500 }); if (i < 2) s += A.fleche(x + 192, 105, x + 208, 105, K.GRIS); });
            return s + txt(320, 190, "des règles, une autorité (les aînés), des sanctions", { s: 12.5, c: K.NUIT });
          })())],
        fil: { html: "<p>Sans roi, les sociétés beti ou bassa avaient bien une autorité (les aînés), des règles et des sanctions. Le camarade se trompe : une société égalitaire n'est pas une société désordonnée.</p>", verdicts: [[1, "rejetee", "Aînés, règles, palabre et sanctions : une société égalitaire est organisée."]] },
        retenir: "Égalitaire : autorité partagée entre aînés et lignages ; décision en palabre." },
      { t: "Comparer les deux modèles",
        html: tableau(["Critère", "Société étatique", "Société égalitaire"], [["pouvoir", "centralisé", "dispersé, partagé"], ["chef", "roi, sultan, lamido, fo", "aîné, chef de lignage"], ["décision", "par le chef et sa cour", "en palabre, en conseil"], ["administration, impôts", "oui", "non"], ["exemples", "Bamoun, Bamiléké, lamidats, Mandara", "Beti, Bassa, Maka, Mafa"]]) +
          methode("Classer une société", ["y a-t-il un chef unique pour tout le territoire ?", "existe-t-il une administration, une armée, un impôt ?", "si oui : étatique ; si l'autorité revient aux aînés de chaque lignage : égalitaire."]) +
          ex("Les six peuples de la fiche", "Étatiques : Bamoun, lamidat peul, chefferie bamiléké (3 sur 6). Égalitaires : Beti, Bassa, Mafa (3 sur 6).") +
          astuce("<strong>É</strong>tatique = <strong>É</strong>lévation (une pyramide) ; é<strong>g</strong>alitaire = <strong>g</strong>rand cercle (la palabre)."),
        planches: [A.pl2("Le classement des six peuples", "Trois peuples à pouvoir centralisé, trois à pouvoir partagé.", 640, 200, "Deux colonnes : sociétés étatiques et sociétés égalitaires avec trois peuples chacune",
          rect(30, 30, 270, 150, "#FFF8E1", { rx: 12, st: K.OR }) + txt(165, 56, "étatiques (pyramide)", { s: 13.5, c: "#B26A00" }) + ["Bamoun (mfon)", "lamidat peul (lamido)", "chefferie bamiléké (fo)"].map(function (t, i) { return txt(165, 92 + i * 28, t, { s: 12.5, w: 500 }); }).join("") +
          rect(340, 30, 270, 150, "#E8F5E9", { rx: 12, st: K.VERT }) + txt(475, 56, "égalitaires (cercle)", { s: 13.5, c: K.VERT }) + ["Beti (aînés)", "Bassa (palabre)", "Mafa (chefs de famille)"].map(function (t, i) { return txt(475, 92 + i * 28, t, { s: 12.5, w: 500 }); }).join(""))],
        fil: { html: "<p>Le professeur avait raison : il existait deux modèles d'organisation, chacun avec ses règles. Tchoupo décrit une société étatique, Ngo Bassong une société égalitaire : tous deux disent vrai.</p>", verdicts: [[2, "validee", "Deux modèles, centralisé et partagé, chacun avec ses règles."]] },
        retenir: "Les deux modèles ont des règles, des valeurs et des sanctions." }
    ],
    denouement: {
      titre: "Deux camarades, deux modèles, deux vérités",
      etapes: ["Tous les peuples n'avaient pas de roi : Beti, Bassa, Mafa n'en avaient pas (indice 1).", "Sans roi, l'autorité des aînés, la palabre et les sanctions organisent la société (indice 2).", "Étatique chez Tchoupo, égalitaire chez Ngo Bassong : les deux ont raison (indice 3)."],
      formules: [F("Société étatique", "chef central + administration + hiérarchie", "Bamoun, Bamiléké, lamidats"), F("Société égalitaire", "aînés + lignages + palabre", "Beti, Bassa, Mafa"), F("Peuples étatiques de la fiche", "3 sur 6", "la moitié"), F("Peuples égalitaires de la fiche", "3 sur 6", "la moitié")],
      reponse: "<p>Tchoupo et Ngo Bassong ont raison tous les deux. Avant la colonisation, certains peuples vivaient dans des <strong>sociétés étatiques</strong> : un chef unique (fo, mfon, lamido, sultan), entouré de notables, avec une administration, une armée et des impôts (Bamoun, chefferies bamiléké, lamidats peuls, Mandara). D'autres vivaient dans des <strong>sociétés égalitaires</strong> : pas de pouvoir central, l'autorité revient aux <strong>aînés des lignages</strong> et les décisions se prennent en <strong>palabre</strong> (Beti, Bassa, Maka, Mafa). Une société sans roi n'est pas désordonnée : elle a ses règles, ses valeurs et ses sanctions.</p>",
      transfert: "<p>Classe ces éléments : lamido, palabre, impôt, chef de lignage, armée royale, conseil des aînés, palais. <em>(étatique : lamido, impôt, armée royale, palais ; égalitaire : palabre, chef de lignage, conseil des aînés.)</em></p>"
    },
    apc: { situation: "Un élève décrit la chefferie de son village ; une camarade affirme que chez ses ancêtres, il n'y avait pas de roi.", tache: "Explique pourquoi les deux affirmations peuvent être vraies." },
    revision: ["Société étatique : pouvoir centralisé autour d'un chef.", "Exemples : Bamoun, Bamiléké, lamidats, Mandara.", "Société égalitaire : autorité des aînés et des lignages.", "Exemples : Beti, Bassa, Maka, Mafa.", "Décision par le chef ou en palabre ; règles et sanctions dans les deux cas."],
    exo: "<p>Pour chaque élément, indique le type de société : lamido, palabre, impôts, chef de lignage, armée royale. <em>(étatique : lamido, impôts, armée ; égalitaire : palabre, chef de lignage.)</em></p>",
    quiz: A.qcm([
      ["Une société étatique a :", "un chef central et une administration", "aucune règle", "seulement des aînés", "Pouvoir centralisé."],
      ["Le chef d'une chefferie bamiléké s'appelle :", "le fo", "le lamido", "le sultan", "Fo ou fon."],
      ["Le lamido dirige :", "un lamidat peul", "un lignage bassa", "un village beti", "Nord du pays."],
      ["Une société égalitaire est dirigée par :", "les aînés des lignages", "un roi", "un gouverneur", "Autorité partagée."],
      ["Chez les Bassa, on décidait :", "en palabre", "par décret royal", "par tirage au sort", "Discussion collective."],
      ["Un lignage est :", "l'ensemble des descendants d'un même ancêtre", "une armée", "un impôt", "Définition."],
      ["Le royaume bamoun est une société :", "étatique", "égalitaire", "sans règles", "Le mfon et sa cour."],
      ["Les Beti étaient organisés en société :", "égalitaire", "étatique", "coloniale", "Chefs de lignage."],
      ["« Égalitaire » signifie :", "sans pouvoir central, mais avec des règles", "sans aucune règle", "avec un roi", "Attention au mot."],
      ["L'impôt et l'armée royale caractérisent :", "la société étatique", "la société égalitaire", "la palabre", "Administration."]
    ])
  });

  /* ═══════════ 5e ECM r1 — LES MANIFESTATIONS DE L'INTÉGRATION NATIONALE ═══════════ */
  var REG = ["Adamaoua", "Centre", "Est", "Extrême-Nord", "Littoral", "Nord", "Nord-Ouest", "Ouest", "Sud", "Sud-Ouest"];
  var COULS = [K.ORANGE, K.BLEU, K.VERT, "#8D6E63", "#00838F", "#F9A825", K.VIOLET, K.ROUGE, "#2E7D32", "#5C6BC0"];
  A.poser("5e-ecm-integration", {
    c: "5e", m: "ecm", rang: 1, titre: "Les manifestations de l'intégration nationale au Cameroun", duree: 40,
    accroche: "Dans la 5e B du lycée de Nkolbisson, 60 élèves venus des dix régions. À la question « Qu'est-ce qui nous unit ? », un élève répond : « Rien, à part la sonnerie. »",
    intro: "L'enquête que mène la 5e B pour la fête de l'Unité, avec son sondage et ses observations, est ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["définir l'intégration nationale", "relever ses manifestations dans la vie quotidienne", "exploiter un petit sondage (pourcentages)", "proposer des actions pour la renforcer"],
    enquete: {
      titre: "La classe aux dix régions",
      svg: A.svg(640, 200, "Une salle de classe vue de haut avec des élèves de dix couleurs différentes assis ensemble",
        rect(0, 0, 640, 200, "#F5F7FB") + rect(40, 20, 560, 18, "#263238", { rx: 4 }) + txt(320, 34, "Fête de l'Unité : qu'est-ce qui nous unit ?", { s: 11.5, c: "#fff" }) +
        (function () { var s = "", i; for (i = 0; i < 30; i++) { var x = 70 + (i % 10) * 52, y = 66 + Math.floor(i / 10) * 44; s += rect(x - 18, y + 10, 36, 10, "#BCAAA4", { rx: 2 }) + "<circle cx='" + x + "' cy='" + y + "' r='9' fill='" + COULS[(i * 3) % 10] + "'/>"; } return s; })()),
      legende: "Une couleur par région d'origine : les élèves des dix régions sont mélangés dans la classe.",
      contexte: "<p>Pour la fête de l'Unité, le professeur d'ECM de la 5e B (60 élèves, originaires des <strong>dix régions</strong>) demande : « Qu'est-ce qui montre que le Cameroun est uni ? » Un élève répond : « Rien, chacun reste avec les siens. » Une autre : « L'unité, c'est que tout le monde soit pareil. » La classe décide de faire un sondage.</p>",
      documents: [{ t: "Le sondage de la 5e B (60 élèves)", html: tableau(["Question", "Oui"], [["J'ai un ami proche originaire d'une autre région", "51"], ["J'aime un plat d'une autre région que la mienne", "48"], ["Je connais quelques mots d'une langue d'une autre région", "36"], ["Ma famille compte un mariage entre deux régions", "33"], ["J'ai soutenu les Lions indomptables lors du dernier match", "57"]]) }],
      question: "L'intégration nationale existe-t-elle vraiment dans la classe et dans le pays, et en quoi consiste-t-elle ?",
      tache: "Définis l'intégration nationale, exploite le sondage et relève au moins quatre de ses manifestations.",
      hypotheses: ["Un élève : il n'y a aucune intégration, chacun reste avec les gens de sa région.", "Une élève : l'intégration, c'est que tout le monde abandonne sa langue et sa culture pour être pareil.", "Le professeur : l'intégration, c'est l'unité dans la diversité ; elle se voit dans des faits quotidiens qu'on peut observer et mesurer."]
    },
    parties: [
      { t: "Qu'est-ce que l'intégration nationale ?",
        html: def("Intégration nationale", "Processus par lequel les différentes composantes d'un pays (peuples, régions, religions, langues) s'unissent pour former une seule nation, <strong>dans le respect de leurs différences</strong>.") +
          "<p>Le Cameroun compte plus de 250 peuples et dix régions. Sa devise : <strong>Paix – Travail – Patrie</strong>.</p>" +
          formule("Intégration = unité + respect des différences (unité dans la diversité)") +
          attention("S'intégrer ne veut pas dire <strong>renoncer</strong> à sa langue ou à sa culture : on garde son identité et on partage ce qui est commun."),
        planches: [A.pl3("Les dix piliers d'une même maison", "Fais tourner la maquette : dix piliers de couleurs différentes (les dix régions) portent un même toit (la nation). Chaque pilier garde sa couleur, mais aucun ne tient le toit seul.",
          { h: 320, rx: -24, ry: 22, echelle: 0.9, dy: 40, alt: "Dix piliers colorés disposés en cercle qui portent un même toit en disque", eclate: "Écarter les piliers",
            objets: [sol(360, 360)].concat(REG.map(function (r, i) { var a = i / 10 * 2 * Math.PI; return { f: "cylindre", c: [Math.cos(a) * 110, 0, Math.sin(a) * 110], r: 14, h: 110, n: 12, coul: COULS[i], ec: [Math.cos(a) * 60, 0, Math.sin(a) * 60] }; }))
              .concat([{ f: "cylindre", c: [0, 110, 0], r: 140, h: 12, n: 30, coul: K.VERT, ec: [0, 60, 0] }, { f: "cone", c: [0, 122, 0], r: 130, h: 50, coul: K.OR, ec: [0, 60, 0] }]),
            etiquettes: [{ p: [0, 172, 0], t: "la nation : Paix – Travail – Patrie", cote: "d", ec: [0, 60, 0] }, { p: [110, 60, 0], t: "une région = un pilier", cote: "d", ec: [60, 0, 0] }, { p: [-110, 60, 0], t: "chacun garde sa couleur", cote: "g", ec: [-60, 0, 0] }] })],
        fil: { html: "<p>L'intégration n'exige pas que chacun abandonne sa langue ou sa culture : c'est l'unité <strong>dans</strong> la diversité. Les dix piliers gardent leur couleur et portent ensemble le même toit.</p>", verdicts: [[1, "rejetee", "S'intégrer n'est pas renoncer à sa culture : c'est l'unité dans la diversité."]] },
        retenir: "Intégration nationale : unité dans la diversité." },
      { t: "Mesurer l'intégration : le sondage de la classe",
        html: formule("Pourcentage = nombre de « oui » ÷ effectif total × 100") +
          ex("Le sondage de la 5e B", "Ami d'une autre région : 51 ÷ 60 × 100 = <strong>85 %</strong>. Plat d'une autre région : 48 ÷ 60 × 100 = <strong>80 %</strong>. Mots d'une autre langue : 36 ÷ 60 × 100 = <strong>60 %</strong>. Mariage entre régions dans la famille : 33 ÷ 60 × 100 = <strong>55 %</strong>. Soutien aux Lions : 57 ÷ 60 × 100 = <strong>95 %</strong>.") +
          methode("Exploiter un sondage", ["calculer le pourcentage de chaque réponse ;", "ranger du plus fort au plus faible ;", "conclure prudemment : un sondage de 60 élèves décrit la classe, pas tout le pays ;", "repérer le point faible (ici, les langues : 60 %)."]) +
          attention("Un sondage dans une classe donne une <strong>indication</strong>, pas une preuve pour tout le Cameroun."),
        planches: [A.pl2("Les résultats du sondage", "Cinq barres, une par question : toutes dépassent la moitié de la classe.", 640, 220, "Diagramme en barres horizontales des cinq réponses du sondage en pourcentage",
          (function () {
            var s = "", D = [["soutien aux Lions", 95], ["ami d'une autre région", 85], ["plat d'une autre région", 80], ["mots d'une autre langue", 60], ["mariage entre régions", 55]];
            D.forEach(function (d, i) { var y = 24 + i * 38; s += txt(200, y + 18, d[0], { s: 12, a: "end" }) + rect(210, y, d[1] * 3.6, 26, i < 3 ? K.VERT : K.ORANGE, { rx: 5 }) + txt(216 + d[1] * 3.6, y + 18, d[1] + " %", { s: 12, a: "start" }); });
            return s + seg(210 + 180, 18, 210 + 180, 210, K.GRIS, 1, true) + txt(390, 214, "50 %", { s: 10.5, c: K.GRIS });
          })())],
        fil: { html: "<p>85 % des élèves ont un ami proche d'une autre région, 95 % ont soutenu les Lions : l'affirmation « chacun reste avec les siens » est démentie par la classe elle-même.</p>", verdicts: [[0, "rejetee", "85 % ont un ami d'une autre région, 95 % soutiennent les Lions."]] },
        retenir: "Pourcentage = « oui » ÷ total × 100 ; un sondage de classe est une indication." },
      { t: "Les manifestations et mon rôle",
        html: tableau(["Domaine", "Manifestation"], [["famille", "mariages entre personnes de régions différentes"], ["école", "élèves de toutes origines dans les mêmes classes"], ["langues", "deux langues officielles (français, anglais) et langues véhiculaires"], ["symboles", "drapeau, hymne, devise, fête nationale du 20 mai"], ["sport", "tout le pays soutient les Lions indomptables"], ["travail", "affectation des fonctionnaires dans toutes les régions"], ["culture", "cuisines et musiques partagées (ndolè, achu, bikutsi, makossa)"]]) +
          methode("Renforcer l'intégration dans sa classe", ["respecter les camarades d'autres régions et refuser les moqueries tribales ;", "apprendre quelques mots d'autres langues ;", "organiser une journée culturelle (plats, danses, contes) ;", "former des groupes de travail mélangés."]) +
          "<p>Le <strong>20 mai</strong> commémore le référendum de 1972 qui a créé l'État unitaire.</p>" +
          astuce("L'intégration se voit là où l'on vit chaque jour : à la <strong>maison</strong> (mariages), à l'<strong>école</strong>, au <strong>stade</strong>, au <strong>travail</strong> et à <strong>table</strong>."),
        planches: [A.pl2("L'intégration au quotidien", "Sept domaines de la vie quotidienne où l'intégration se voit, autour de la devise nationale.", 640, 220, "Étoile de sept domaines reliés à la devise Paix Travail Patrie",
          (function () {
            var s = "", D = ["famille", "école", "langues", "symboles", "sport", "travail", "culture"];
            D.forEach(function (d, i) { var a = -Math.PI / 2 + i / 7 * 2 * Math.PI, x = 320 + Math.cos(a) * 230, y = 110 + Math.sin(a) * 86; s += seg(320, 110, x, y, "#CFD8DC", 2) + rect(x - 48, y - 14, 96, 28, COULS[i * 1 + 1], { rx: 14 }) + txt(x, y + 5, d, { s: 12, c: "#fff" }); });
            return s + rect(240, 92, 160, 36, K.NUIT, { rx: 18 }) + txt(320, 115, "Paix – Travail – Patrie", { s: 12, c: "#fff" });
          })())],
        fil: { html: "<p>Le professeur avait raison : l'intégration, c'est l'unité dans la diversité, et elle se voit dans des faits mesurables (amitiés, plats, langues, mariages, sport) et dans les symboles communs. La 5e B peut améliorer son point faible : les langues.</p>", verdicts: [[2, "validee", "Unité dans la diversité, visible dans des faits quotidiens qu'on peut mesurer."]] },
        retenir: "Mariages, écoles, langues, symboles, sport, travail, culture : l'intégration se vit au quotidien." }
    ],
    denouement: {
      titre: "Ce qui unit la 5e B (et le pays)",
      etapes: ["L'intégration n'est pas l'uniformité, c'est l'unité dans la diversité (indice 1).", "Le sondage montre 85 % d'amitiés entre régions et 95 % de soutien aux Lions (indice 2).", "Elle se voit dans la famille, l'école, les langues, les symboles, le sport, le travail, la culture (indice 3)."],
      formules: [F("Ami d'une autre région", "51 ÷ 60 × 100", "85 %"), F("Plat d'une autre région", "48 ÷ 60 × 100", "80 %"), F("Mots d'une autre langue", "36 ÷ 60 × 100", "60 %"), F("Soutien aux Lions", "57 ÷ 60 × 100", "95 %")],
      reponse: "<p>L'intégration nationale existe : c'est le processus par lequel les peuples, régions, religions et langues du Cameroun forment une seule nation <strong>dans le respect de leurs différences</strong>. Personne ne doit abandonner sa culture. Dans la 5e B, elle se mesure : <strong>85 %</strong> des élèves ont un ami d'une autre région, <strong>80 %</strong> aiment un plat d'une autre région, <strong>95 %</strong> ont soutenu les Lions ; le point faible, ce sont les langues (<strong>60 %</strong>). Dans le pays, elle se manifeste par les mariages entre régions, l'école, les deux langues officielles, les symboles (drapeau, hymne, devise, fête du 20 mai), le sport, les affectations et les cultures partagées.</p>",
      transfert: "<p>Dans une classe de 50 élèves, 42 ont un ami d'une autre région et 20 connaissent des mots d'une autre langue. Calcule les pourcentages et propose une action pour le point faible. <em>(84 % ; 40 % ; ex. : un « mot du jour » dans une langue différente chaque semaine.)</em></p>"
    },
    apc: { situation: "Pour la fête de l'Unité, une classe d'élèves venus des dix régions se demande ce qui montre que le Cameroun est uni.", tache: "Relève au moins quatre manifestations de l'intégration nationale et exploite un sondage." },
    revision: ["Intégration nationale : union des peuples dans une même nation, dans le respect des différences.", "Devise : Paix – Travail – Patrie.", "Manifestations : mariages, écoles, langues, fête du 20 mai, symboles, sport, affectations, cultures partagées.", "Pourcentage = « oui » ÷ total × 100.", "Chacun doit respecter les autres et refuser le tribalisme."],
    exo: "<p>Cite trois actions concrètes que ta classe pourrait organiser pour renforcer l'intégration nationale, et dis laquelle répond au point faible du sondage de la 5e B. <em>(Ex. : journée culturelle, groupes mélangés, mot du jour dans une autre langue : cette dernière répond au point faible, les langues.)</em></p>",
    quiz: A.qcm([
      ["L'intégration nationale, c'est :", "l'unité dans la diversité", "l'abandon de sa culture", "la séparation des régions", "Définition."],
      ["La devise du Cameroun est :", "Paix – Travail – Patrie", "Liberté – Égalité – Fraternité", "Unité – Progrès – Justice", "Symbole national."],
      ["La fête nationale a lieu le :", "20 mai", "1er janvier", "11 février", "Référendum de 1972."],
      ["Le Cameroun compte :", "dix régions", "huit régions", "douze régions", "Régions."],
      ["51 élèves sur 60 représentent :", "85 %", "51 %", "90 %", "51 ÷ 60 × 100."],
      ["57 élèves sur 60 représentent :", "95 %", "57 %", "75 %", "57 ÷ 60 × 100."],
      ["Un sondage dans une classe :", "donne une indication", "prouve tout pour le pays", "est inutile", "Prudence."],
      ["Une manifestation de l'intégration :", "un mariage entre deux régions", "une moquerie tribale", "le repli sur sa région", "Famille."],
      ["Les langues officielles du Cameroun sont :", "le français et l'anglais", "le français seul", "l'ewondo et le fulfulde", "Bilinguisme."],
      ["S'intégrer, c'est :", "garder son identité et partager ce qui est commun", "oublier sa langue", "rester entre soi", "Unité dans la diversité."]
    ])
  });

  /* ═══════════ 5e ECM r3 — LES ENTRAVES À L'INTÉGRATION NATIONALE ═══════════ */
  function arbre3D() {
    var o = [sol(420, 260)], niv = [[0], [-140, -70, 0, 70, 140]], y = [130, 70];
    o.push({ f: "sphere", c: [0, 130, 40], r: 16, coul: K.ROUGE });
    niv[1].forEach(function (x) { o.push({ f: "sphere", c: [x, 70, 0], r: 11, coul: "#EF5350", ec: [x * 0.3, 0, -30] }); });
    var i; for (i = 0; i < 25; i++) o.push({ f: "sphere", c: [-168 + i * 14, 18, -50 + (i % 5) * 8], r: 6, coul: "#FFCDD2", ec: [(-168 + i * 14) * 0.3, 0, -70] });
    return o;
  }
  A.poser("5e-ecm-entraves", {
    c: "5e", m: "ecm", rang: 3, titre: "Les entraves à l'intégration nationale", duree: 40,
    accroche: "Lundi matin, un message circule sur le groupe de la classe : « Les gens de telle région sont tous des voleurs. » Mbarga le transfère à 5 amis « juste pour rire ». Le soir, une centaine de personnes l'ont reçu.",
    intro: "Le trajet de ce message, depuis le groupe de la 5e A jusqu'à des inconnus, est ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["identifier les entraves à l'intégration nationale", "expliquer leurs conséquences", "calculer la propagation d'un message partagé", "proposer des solutions et réagir face à un discours de haine"],
    enquete: {
      titre: "Le message du lundi",
      svg: A.svg(640, 200, "Un téléphone affichant un message insultant envers une région, avec des flèches de partage vers d'autres téléphones",
        rect(0, 0, 640, 200, "#F5F7FB") + rect(250, 20, 140, 160, "#263238", { rx: 16 }) + rect(260, 36, 120, 128, "#ECEFF1", { rx: 6 }) + rect(268, 52, 104, 50, "#FFCDD2", { rx: 8 }) + txt(320, 72, "« Les gens de telle", { s: 10.5 }) + txt(320, 88, "région sont tous… »", { s: 10.5 }) + txt(320, 130, "transféré 5 fois", { s: 11, c: K.ROUGE }) +
        [60, 140, 500, 580].map(function (x, i) { return rect(x - 22, 70, 44, 70, "#455A64", { rx: 8 }) + A.fleche(i < 2 ? 248 : 392, 100, i < 2 ? x + 24 : x - 24, 104, K.ROUGE); }).join("")),
      legende: "Un message insultant envers une région, transféré « pour rire ».",
      contexte: "<p>Sur le groupe de la 5e A, un message affirme : « Les gens de telle région sont tous des voleurs. » Mbarga le transfère à 5 amis ; chacun le transfère à 5 autres, et ainsi de suite. Mbarga se défend : « C'est juste une blague, ça ne fait de mal à personne. » Ateba, originaire de la région visée, ne vient pas en classe le lendemain.</p>",
      documents: [{ t: "Ce que dit la loi", html: "<p>Au Cameroun, la loi punit l'outrage tribal et les discours de haine, y compris lorsqu'ils sont diffusés sur internet et les réseaux sociaux.</p>" },
        { t: "Les avis", html: "<p>Mbarga : « Ce n'est qu'une blague. » Un camarade : « Le seul responsable, c'est celui qui a écrit le message ; ceux qui transfèrent n'y sont pour rien. »</p>" }],
      question: "En quoi ce message nuit-il à l'intégration nationale, et qui est responsable de sa diffusion ?",
      tache: "Identifie l'entrave, calcule la propagation du message, explique ses conséquences et propose une bonne réaction.",
      hypotheses: ["Mbarga : ce n'est qu'une blague, sans conséquence.", "Un camarade : seul l'auteur est responsable ; transférer, ce n'est rien.", "La professeure : c'est un discours de haine fondé sur un préjugé ; chaque partage le multiplie, donc chacun peut l'arrêter."]
    },
    parties: [
      { t: "Les principales entraves",
        html: tableau(["Entrave", "Définition", "Exemple"], [["tribalisme", "préférer et favoriser les gens de sa tribu, mépriser les autres", "refuser un camarade dans son groupe à cause de son origine"], ["népotisme", "favoriser sa famille dans l'attribution des postes", "recruter son neveu au lieu du meilleur candidat"], ["régionalisme", "défendre les intérêts de sa région au détriment des autres", "ne voter que pour un « fils du terroir »"], ["repli identitaire", "refuser tout contact avec les autres groupes", "ne fréquenter que les gens de sa région"], ["discours de haine", "paroles qui incitent au mépris ou à la violence contre un groupe", "le message du lundi"], ["préjugés, stéréotypes", "idées toutes faites sur un peuple", "« ils sont tous des voleurs »"]]) +
          def("Préjugé (ou stéréotype)", "Idée toute faite, appliquée à <strong>tout un groupe</strong> sans le connaître. Le mot « tous » en est souvent le signal.") +
          attention("Une « blague » qui insulte tout un peuple reste un <strong>préjugé</strong> : elle blesse des personnes réelles, comme Ateba."),
        planches: [A.pl2("Six entraves, un même effet", "Toutes les entraves séparent les Camerounais au lieu de les unir.", 640, 210, "Six cases d'entraves reliées à un mur qui sépare deux groupes",
          (function () {
            var s = "", E = ["tribalisme", "népotisme", "régionalisme", "repli identitaire", "discours de haine", "préjugés"];
            E.forEach(function (e, i) { var x = 20 + (i % 3) * 140, y = 30 + Math.floor(i / 3) * 80; s += rect(x, y, 128, 50, i === 4 || i === 5 ? K.ROUGE : "#EF9A9A", { rx: 10 }) + txt(x + 64, y + 30, e, { s: 12, c: i === 4 || i === 5 ? "#fff" : K.NUIT }); });
            s += rect(470, 30, 20, 130, "#8D6E63") + "<circle cx='450' cy='70' r='10' fill='" + K.BLEU + "'/><circle cx='450' cy='110' r='10' fill='" + K.BLEU + "'/><circle cx='512' cy='70' r='10' fill='" + K.VERT + "'/><circle cx='512' cy='110' r='10' fill='" + K.VERT + "'/>" + txt(480, 186, "un mur entre les groupes", { s: 12, c: K.ROUGE });
            return s;
          })())],
        fil: { html: "<p>« Tous des voleurs » applique une idée toute faite à un peuple entier : c'est un préjugé, et le diffuser est un discours de haine. Ateba, absent le lendemain, montre que la « blague » a fait du mal.</p>", verdicts: [[0, "rejetee", "C'est un préjugé diffusé, donc un discours de haine ; Ateba en a souffert."]] },
        retenir: "Tribalisme, népotisme, régionalisme, repli identitaire, discours de haine, préjugés." },
      { t: "Comment un message se multiplie",
        html: formule("Si chaque personne transfère à 5 autres : nouvelles personnes à l'étape n = 5ⁿ · total = 1 + 5 + 25 + 125 + …") +
          ex("Le message de Mbarga", "Étape 1 : 5 personnes. Étape 2 : 5 × 5 = 25. Étape 3 : 25 × 5 = 125. Après 3 étapes, avec Mbarga : 1 + 5 + 25 + 125 = <strong>156 personnes</strong>. À l'étape 4, 625 nouvelles personnes : plus de 780 au total.") +
          ex("Si Mbarga n'avait pas transféré", "Sa branche s'arrête à lui : <strong>155 personnes</strong> de moins auraient reçu le message par lui.") +
          methode("Calculer une propagation", ["noter le nombre de partages par personne (ici 5) ;", "multiplier par ce nombre à chaque étape ;", "additionner toutes les étapes pour le total."]) +
          attention("Chaque personne qui transfère devient un <strong>diffuseur</strong> : la loi peut aussi poursuivre ceux qui relaient un discours de haine."),
        planches: [A.pl3("L'arbre de propagation", "Fais tourner l'arbre, puis déploie-le : une boule rouge (Mbarga), 5 à l'étape 1, 25 à l'étape 2. Chaque niveau est 5 fois plus grand que le précédent.",
          { h: 300, rx: -22, ry: 18, echelle: 0.95, dy: 20, alt: "Arbre de boules rouges sur trois niveaux : 1, puis 5, puis 25", eclate: "Déployer l'arbre", objets: arbre3D(),
            etiquettes: [{ p: [0, 148, 40], t: "Mbarga : 1", cote: "d" }, { p: [140, 82, 0], t: "étape 1 : 5", cote: "d", ec: [42, 0, -30] }, { p: [168, 26, -18], t: "étape 2 : 25", cote: "d", ec: [50, 0, -70] }, { p: [-168, 26, -50], t: "étape 3 : 125 (non dessinées)", cote: "g", ec: [-50, 0, -70] }] })],
        fil: { html: "<p>Sans les partages, le message serait resté sur un seul téléphone. Avec 5 transferts par personne, il atteint 156 personnes en 3 étapes. Ceux qui transfèrent sont donc responsables de sa diffusion, pas seulement l'auteur.</p>", verdicts: [[1, "rejetee", "Chaque transfert multiplie le message par 5 : 156 personnes en 3 étapes."]] },
        retenir: "Un message partagé se multiplie : 1 + 5 + 25 + 125 = 156 en 3 étapes." },
      { t: "Conséquences et solutions",
        html: tableau(["Conséquences", "Solutions"], [["méfiance et conflits entre communautés", "éduquer à la tolérance dès l'école"], ["injustice : le mérite n'est plus récompensé", "récompenser le mérite, pas l'origine"], ["violences, parfois graves", "appliquer la loi contre les discours de haine"], ["frein au développement du pays", "multiplier les échanges entre régions"], ["souffrance des personnes visées", "ne pas relayer, soutenir la victime, signaler"]]) +
          methode("Réagir face à un message de haine", ["ne pas le transférer (on arrête la chaîne) ;", "dire calmement que ce message est un préjugé ;", "soutenir la personne visée ;", "signaler le message à un adulte, à l'administration ou à la plateforme."]) +
          ex("Le message réécrit", "« Dans chaque région, il y a des gens honnêtes et des gens malhonnêtes. Jugeons les personnes sur leurs actes, pas sur leur origine. »") +
          astuce("Avant de transférer, trois questions : <strong>Est-ce vrai ? Est-ce utile ? Est-ce bienveillant ?</strong> Un seul « non » : on ne partage pas."),
        planches: [A.pl2("Le filtre des trois questions", "Le message du lundi échoue aux trois questions : on ne le partage pas, on le signale.", 640, 200, "Trois portes successives : vrai, utile, bienveillant, avec une croix rouge sur chaque porte",
          (function () {
            var s = rect(20, 80, 100, 40, "#FFCDD2", { rx: 8 }) + txt(70, 105, "le message", { s: 12 }), Q = ["Est-ce vrai ?", "Est-ce utile ?", "Est-ce bienveillant ?"];
            Q.forEach(function (q, i) { var x = 160 + i * 140; s += rect(x, 50, 110, 100, "#ECEFF1", { rx: 10, st: K.GRIS }) + txt(x + 55, 76, q, { s: 11.5 }) + "<path d='M" + (x + 40) + " 95l30 30M" + (x + 70) + " 95l-30 30' stroke='" + K.ROUGE + "' stroke-width='5'/>"; s += A.fleche(x - 30, 100, x - 4, 100, K.GRIS); });
            return s + txt(380, 180, "trois « non » : on ne partage pas, on signale", { s: 12.5, c: K.ROUGE });
          })())],
        fil: { html: "<p>La professeure avait raison : le message est un discours de haine fondé sur un préjugé, chaque partage le multiplie par 5, et chacun peut arrêter la chaîne en refusant de transférer et en signalant.</p>", verdicts: [[2, "validee", "Préjugé, discours de haine, propagation par 5 : chacun peut arrêter la chaîne."]] },
        retenir: "Ne pas relayer la haine est déjà un acte citoyen." }
    ],
    denouement: {
      titre: "Une « blague » qui atteint 156 personnes",
      etapes: ["Le message est un préjugé (« tous ») : c'est un discours de haine qui blesse Ateba (indice 1).", "Chaque transfert multiplie le message : 156 personnes en 3 étapes (indice 2).", "On ne relaie pas, on soutient la victime, on signale (indice 3)."],
      formules: [F("Étape 2", "5 × 5", "25 personnes"), F("Étape 3", "25 × 5", "125 personnes"), F("Total après 3 étapes", "1 + 5 + 25 + 125", "156 personnes"), F("Évité si Mbarga ne transfère pas", "156 − 1", "155 personnes")],
      reponse: "<p>Le message « tous des voleurs » est un <strong>préjugé</strong> qui vise un peuple entier : le diffuser est un <strong>discours de haine</strong>, une entrave à l'intégration nationale, comme le tribalisme, le népotisme, le régionalisme ou le repli identitaire. Ce n'est pas « juste une blague » : Ateba en a souffert, et ce genre de message crée méfiance, conflits et parfois violences. La responsabilité n'est pas seulement celle de l'auteur : avec 5 transferts par personne, le message atteint <strong>1 + 5 + 25 + 125 = 156 personnes</strong> en trois étapes. En refusant de transférer, Mbarga aurait évité 155 de ces personnes. La bonne réaction : ne pas relayer, dire que c'est un préjugé, soutenir Ateba et signaler le message.</p>",
      transfert: "<p>Un message moqueur est transféré par chaque personne à 3 autres. Combien de personnes l'auront reçu après 4 étapes, auteur compris ? Réécris-le en message d'unité. <em>(1 + 3 + 9 + 27 + 81 = 121 personnes.)</em></p>"
    },
    apc: { situation: "Un message insultant envers les habitants d'une région circule sur le groupe de la classe ; plusieurs élèves le transfèrent en riant.", tache: "Montre en quoi ce message nuit à l'intégration nationale et dis comment réagir." },
    revision: ["Entraves : tribalisme, népotisme, régionalisme, repli identitaire, discours de haine, préjugés.", "Préjugé : idée toute faite sur tout un groupe (« tous »).", "Propagation : 1 + 5 + 25 + 125 = 156 en 3 étapes.", "Conséquences : conflits, injustice, violences, retard du développement.", "Solutions : tolérance, mérite, loi, ne pas relayer, signaler."],
    exo: "<p>Réécris le message de la situation pour en faire un message d'unité, puis calcule combien de personnes auraient reçu ton message d'unité après 2 étapes si chacun le transférait à 4 amis. <em>(1 + 4 + 16 = 21 personnes.)</em></p>",
    quiz: A.qcm([
      ["Favoriser sa famille pour un emploi, c'est :", "du népotisme", "du civisme", "de l'intégration", "Népotisme."],
      ["Mépriser les gens qui ne sont pas de sa tribu, c'est :", "du tribalisme", "du patriotisme", "de la tolérance", "Tribalisme."],
      ["« Ils sont tous des voleurs » est :", "un préjugé", "une information vérifiée", "un proverbe", "Idée toute faite."],
      ["Un message transféré à 5 personnes, chacune à 5 autres, touche à l'étape 2 :", "25 nouvelles personnes", "10 personnes", "5 personnes", "5 × 5."],
      ["Total après 3 étapes (1 + 5 + 25 + 125) :", "156", "125", "31", "Somme des étapes."],
      ["Transférer un discours de haine :", "fait de soi un diffuseur", "n'engage à rien", "est obligatoire", "Responsabilité."],
      ["Une conséquence des entraves :", "la méfiance entre communautés", "plus d'unité", "plus de justice", "Divisions."],
      ["Une bonne réaction face à un message de haine :", "ne pas le relayer et le signaler", "le partager pour rire", "l'aimer", "Arrêter la chaîne."],
      ["Défendre sa région au détriment des autres, c'est :", "du régionalisme", "de l'intégration", "du civisme", "Régionalisme."],
      ["Récompenser le mérite plutôt que l'origine est :", "une solution", "une entrave", "un préjugé", "Justice."]
    ])
  });
})();
