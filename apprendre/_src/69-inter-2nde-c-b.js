/* Leçons GRATUITES des classes intermédiaires — 2nde C, partie B (22/12/2026) : histoire, ECM, informatique,
   travail manuel, orientation. Les rangs choisis évitent de doubler les leçons de la 2nde A. Même gabarit que 65-inter-6e.js. */
(function () {
  "use strict";
  function D(t, h) { return "<div class='def'><b>" + t + "</b>" + h + "</div>"; }
  function EX(h, t) { return "<div class='ex'><b>" + (t || "Exemple") + "</b>" + h + "</div>"; }
  function AT(h, t) { return "<div class='attention'><b>" + (t || "Attention") + "</b>" + h + "</div>"; }
  function AS(h, t) { return "<div class='astuce'><b>" + (t || "Astuce") + "</b>" + h + "</div>"; }
  function SV(h) { return "<div class='savais'><b>Le savais-tu ?</b>" + h + "</div>"; }
  function UL(a) { return "<ul><li>" + a.join("</li><li>") + "</li></ul>"; }
  function TB(tete, lignes) {
    return "<div class='tab-scroll'><table><thead><tr><th>" + tete.join("</th><th>") + "</th></tr></thead><tbody>" +
      lignes.map(function (l) { return "<tr><td>" + l.join("</td><td>") + "</td></tr>"; }).join("") + "</tbody></table></div>";
  }
  function L(id, c, m, rang, titre, o) {
    VRT_L(id, {
      c: c, m: m, rang: rang, titre: titre, duree: o.duree || 25, accroche: o.acc, intro: o.intro, objectifs: o.obj,
      parties: o.p.map(function (p) { return { t: p[0], html: p[1], retenir: p[2] }; }),
      revision: o.rev, exo: o.exo,
      quiz: o.q.map(function (x, i) { var b = (i + rang) % 3, r = [x[2], x[3]]; r.splice(b, 0, x[1]); return { q: x[0], r: r, b: b, e: x[4] }; }),
      apc: { situation: o.sit, tache: o.tache }
    });
  }
  var C = "2nde C";

  /* ═══════════ HISTOIRE ═══════════ */
  L("2nde-c-hist-disciplines-affinitaires", C, "histoire", 1, "Les disciplines affinitaires de l'histoire", {
    acc: "Archéologue, ethnologue, linguiste : l'historien n'enquête jamais seul.",
    intro: "L'histoire étudie le passé des sociétés humaines à partir de sources. Pour les périodes sans écriture, très importantes en Afrique, elle s'appuie sur d'autres disciplines, dites affinitaires ou auxiliaires, qui apportent leurs méthodes et leurs données.",
    obj: ["définir l'histoire et ses sources", "présenter les principales disciplines affinitaires", "expliquer leur apport à l'histoire de l'Afrique"],
    sit: "Un camarade affirme que l'Afrique n'a pas d'histoire avant l'arrivée des Européens parce qu'il n'y avait pas d'écrits.",
    tache: "Montre, à partir des disciplines affinitaires, qu'on peut reconstituer ce passé.",
    p: [
      ["L'histoire et ses sources", D("Histoire", "Science qui étudie le passé des sociétés humaines à partir de sources critiquées.") +
        TB(["Type de source", "Exemples"], [["Écrites", "chroniques, archives, manuscrits de Tombouctou, récits de voyageurs"], ["Orales", "généalogies, récits des griots, chants, proverbes"], ["Matérielles", "outils, poteries, ruines, ossements"], ["Iconographiques", "peintures rupestres, gravures, photographies"]]),
        "Sources écrites, orales, matérielles, iconographiques."],
      ["Les disciplines affinitaires", TB(["Discipline", "Objet", "Apport"], [["Archéologie", "vestiges matériels mis au jour par des fouilles", "outils, habitats, datation des sites"], ["Ethnologie / anthropologie", "cultures et sociétés vivantes", "organisation sociale, rites, techniques"], ["Linguistique", "langues et leur évolution", "migrations des peuples (par exemple l'expansion bantoue)"], ["Paléontologie", "fossiles", "origine et évolution de l'homme"], ["Géographie", "milieux", "contraintes et ressources des sociétés"], ["Numismatique, épigraphie", "monnaies, inscriptions", "économie, pouvoir politique"]]),
        "Archéologie, ethnologie, linguistique, paléontologie…"],
      ["L'apport à l'histoire africaine", UL(["la <strong>tradition orale</strong>, critiquée et recoupée, conserve la mémoire de royaumes et de migrations ;", "l'<strong>archéologie</strong> révèle des sites anciens (Shum Laka dans les Grassfields) ;", "la <strong>linguistique</strong> montre que les langues bantoues sont parties de la région du Cameroun-Nigeria."]) +
        SV("L'historien burkinabè Joseph Ki-Zerbo et l'UNESCO ont fait reconnaître la tradition orale comme source historique dans l'<em>Histoire générale de l'Afrique</em>.") +
        AT("Toute source, orale ou écrite, doit être critiquée : qui parle ? quand ? dans quel but ?"),
        "Tradition orale critiquée + archéologie + linguistique."]
    ],
    rev: ["Histoire : passé des sociétés, sources critiquées.", "Sources écrites, orales, matérielles, iconographiques.", "Disciplines affinitaires : archéologie, ethnologie, linguistique, paléontologie…", "Tradition orale reconnue comme source."],
    exo: "<p>Pour reconstituer l'histoire d'une chefferie de ton département, indique trois sources et trois disciplines utiles.</p>",
    q: [
      ["L'archéologie étudie…", "les vestiges matériels", "les langues", "les étoiles", "Fouilles."],
      ["La linguistique aide à retracer…", "les migrations des peuples", "les éclipses", "les séismes", "Évolution des langues."],
      ["Un récit de griot est une source…", "orale", "écrite", "matérielle", "Tradition orale."],
      ["Toute source historique doit être…", "critiquée", "crue sans réserve", "ignorée", "Méthode historique."]
    ]
  });

  L("2nde-c-hist-peuples-foret", C, "histoire", 3, "Les civilisations des peuples paléo-négritiques du Cameroun", {
    acc: "Les plus anciens habitants de la forêt camerounaise : chasse, cueillette et savoirs de la nature.",
    intro: "Parmi les plus anciens habitants du Cameroun figurent les peuples de la forêt souvent appelés Pygmées (Baka, Bakola, Bagyéli, Bedzang). Leur civilisation, adaptée à la forêt, repose sur la mobilité, la chasse et la cueillette, et sur une connaissance remarquable du milieu.",
    obj: ["situer les peuples paléo-négritiques du Cameroun", "décrire leur organisation et leur économie", "présenter leur vie socioculturelle et leur art"],
    sit: "Dans un documentaire, un chasseur baka reconnaît des dizaines de plantes médicinales. Ton camarade parle de « peuple primitif ».",
    tache: "Montre la richesse de la civilisation des peuples de la forêt.",
    p: [
      ["Qui sont-ils ?", UL(["peuples anciennement installés dans les forêts d'Afrique centrale ;", "au Cameroun : <strong>Baka</strong> (Est, Sud), <strong>Bakola-Bagyéli</strong> (région de Kribi, Lolodorf), <strong>Bedzang</strong> (Centre, région du Mbam) ;", "ils entretiennent depuis longtemps des échanges avec les agriculteurs bantous voisins."]) +
        AT("Le terme « Pygmée » est ancien et parfois mal perçu ; on préfère nommer chaque peuple (Baka, Bakola…) ou parler de peuples autochtones de la forêt."),
        "Baka, Bakola-Bagyéli, Bedzang."],
      ["Organisation et économie", TB(["Domaine", "Caractéristiques"], [["Organisation politique", "petits groupes (campements) sans chef tout-puissant ; décisions collectives ; prestige des aînés et des bons chasseurs"], ["Économie", "chasse (filet, arc, lance), cueillette (miel, ignames sauvages, fruits, champignons), pêche ; échanges avec les voisins"], ["Habitat", "huttes en feuilles (mongulu chez les Baka), campements mobiles selon les saisons"]]),
        "Petits groupes égalitaires ; chasse et cueillette."],
      ["Vie socioculturelle et art", UL(["connaissance fine des plantes (pharmacopée), des animaux et des saisons ;", "musique polyphonique, chants à plusieurs voix, percussions ;", "danses et rites liés aux esprits de la forêt (par exemple Edjengui chez les Baka) ;", "partage des produits de la chasse, forte solidarité."]) +
        SV("Les polyphonies des peuples de la forêt d'Afrique centrale sont réputées dans le monde entier pour leur complexité.") +
        AS("Aujourd'hui, ces peuples font face à la déforestation et à la sédentarisation ; leurs droits sont défendus au nom de la protection des peuples autochtones."),
        "Savoirs de la forêt, polyphonies, rites, partage."]
    ],
    rev: ["Peuples anciens de la forêt : Baka, Bakola-Bagyéli, Bedzang.", "Groupes mobiles, décisions collectives.", "Chasse, cueillette, échanges.", "Pharmacopée, polyphonies, rites, solidarité.", "Défis actuels : déforestation, droits."],
    exo: "<p>Rédige un paragraphe montrant que la civilisation des peuples de la forêt est adaptée à son milieu.</p>",
    q: [
      ["Les Baka vivent surtout…", "dans les forêts de l'Est et du Sud", "dans le Sahel", "sur le mont Cameroun", "Forêt dense."],
      ["Leur économie traditionnelle repose sur…", "la chasse et la cueillette", "l'industrie", "l'élevage de bovins", "Ressources de la forêt."],
      ["Leur organisation politique est…", "faite de petits groupes aux décisions collectives", "un empire centralisé", "une monarchie absolue", "Campements."],
      ["Une richesse culturelle de ces peuples :", "la musique polyphonique", "l'écriture hiéroglyphique", "les pyramides", "Chants à plusieurs voix."]
    ]
  });

  L("2nde-c-hist-mali", C, "histoire", 7, "Le Mali", {
    acc: "Soundiata, Mansa Moussa, Tombouctou : l'empire de l'or au cœur du Soudan occidental.",
    intro: "Aux XIIIe et XIVe siècles, l'empire du Mali domine l'Afrique de l'Ouest soudanaise. Fondé par Soundiata Keita, enrichi par l'or et le commerce transsaharien, il rayonne par sa puissance politique et sa culture.",
    obj: ["retracer la formation et l'apogée de l'empire du Mali", "décrire son organisation politique et son économie", "présenter sa vie socioculturelle"],
    sit: "Un classement affirme que Mansa Moussa fut l'un des hommes les plus riches de l'histoire.",
    tache: "Explique les sources de la richesse de l'empire du Mali.",
    p: [
      ["Formation et apogée", UL(["vers <strong>1235</strong>, <strong>Soundiata Keita</strong> bat Soumaoro Kanté (royaume du Sosso) à la bataille de Kirina ;", "la <strong>charte du Manden</strong> (Kouroukan Fouga) organise la société et les clans ;", "apogée sous <strong>Mansa Moussa</strong> (1312-1337), célèbre pour son pèlerinage à La Mecque en 1324 ;", "déclin au XVe siècle face à l'essor de l'empire songhaï."]),
        "Soundiata (1235), Mansa Moussa (1312-1337)."],
      ["Organisation et économie", TB(["Domaine", "Caractéristiques"], [["Pouvoir", "le mansa (empereur), assisté de dignitaires ; provinces gouvernées par des farin ; royaumes vassaux tributaires"], ["Capitale", "Niani"], ["Économie", "or du Bambouk et du Bouré, sel du Sahara, commerce transsaharien, agriculture le long du Niger, artisanat"], ["Villes", "Tombouctou, Djenné, Gao : marchés et centres intellectuels"]]),
        "Le mansa ; or, sel, commerce transsaharien."],
      ["Vie socioculturelle et art", UL(["islam adopté par l'élite, cohabitant avec les religions traditionnelles ;", "Tombouctou, centre de savoir : mosquée de Djingareyber, université de Sankoré, manuscrits ;", "architecture en banco (terre crue) ;", "rôle des <strong>griots</strong>, gardiens de la mémoire (épopée de Soundiata)."]) +
        SV("Le pèlerinage de Mansa Moussa fit tant circuler d'or au Caire que le cours du métal y aurait baissé pendant plusieurs années.") +
        AT("Une grande partie de cette histoire nous est connue par la tradition orale des griots et par des auteurs arabes comme Ibn Battuta."),
        "Islam, Tombouctou, banco, griots."]
    ],
    rev: ["Soundiata Keita, Kirina (vers 1235), charte du Manden.", "Mansa Moussa, pèlerinage de 1324.", "Mansa, Niani, provinces et vassaux.", "Or, sel, commerce transsaharien ; Tombouctou, Djenné.", "Islam, griots, architecture en banco."],
    exo: "<p>Construis une frise chronologique de l'empire du Mali de sa fondation à son déclin.</p>",
    q: [
      ["Le fondateur de l'empire du Mali est…", "Soundiata Keita", "Mansa Moussa", "Askia Mohammed", "Vainqueur de Kirina."],
      ["Mansa Moussa est célèbre pour…", "son pèlerinage à La Mecque", "la construction des pyramides", "la conquête de l'Europe", "1324."],
      ["La richesse du Mali reposait surtout sur…", "l'or et le commerce transsaharien", "le pétrole", "le cacao", "Bambouk et Bouré."],
      ["Tombouctou était un grand centre…", "commercial et intellectuel", "industriel", "militaire uniquement", "Manuscrits, Sankoré."]
    ]
  });

  /* ═══════════ ECM ═══════════ */
  L("2nde-c-ecm-monnaie", C, "ecm", 5, "La monnaie", {
    acc: "Du troc au paiement mobile : la monnaie facilite les échanges.",
    intro: "Sans monnaie, il faudrait échanger directement des biens : c'est le troc, peu pratique. La monnaie est un instrument accepté par tous qui facilite les échanges. Elle a pris des formes très diverses au cours de l'histoire.",
    obj: ["expliquer les limites du troc", "énoncer les fonctions de la monnaie", "distinguer les formes de la monnaie"],
    sit: "Ton grand-père raconte qu'autrefois, au village, on échangeait du sel contre des chèvres ou du fer.",
    tache: "Explique pourquoi la monnaie a remplacé ce système.",
    p: [
      ["Du troc à la monnaie", D("Troc", "Échange direct d'un bien contre un autre bien.") +
        UL(["il faut trouver quelqu'un qui veut exactement ce qu'on offre ;", "il est difficile de comparer les valeurs ;", "certains biens se divisent mal ou s'abîment."]) +
        SV("Avant la monnaie moderne, de nombreux objets ont servi de monnaie en Afrique : cauris, barres de fer, sel, perles, manilles de cuivre."),
        "Le troc est peu pratique."],
      ["Les fonctions de la monnaie", TB(["Fonction", "Explication"], [["Intermédiaire des échanges", "on vend un bien contre de la monnaie, puis on achète un autre bien"], ["Unité de compte", "elle permet de mesurer et de comparer la valeur des biens (prix)"], ["Réserve de valeur", "elle permet d'épargner et de reporter une dépense"]]),
        "Intermédiaire des échanges, unité de compte, réserve de valeur."],
      ["Les formes de la monnaie", TB(["Forme", "Exemples"], [["Monnaie marchandise", "cauris, sel, barres de fer"], ["Monnaie métallique", "pièces"], ["Monnaie fiduciaire", "billets de banque (reposent sur la confiance)"], ["Monnaie scripturale", "soldes des comptes bancaires, utilisés par chèque, virement, carte"], ["Monnaie électronique", "porte-monnaie mobile (paiement par téléphone)"]]) +
        AT("La valeur d'un billet ne vient pas du papier, mais de la confiance accordée à la banque centrale qui l'émet."),
        "Marchandise, métallique, fiduciaire, scripturale, électronique."]
    ],
    rev: ["Troc : échange direct, peu pratique.", "Fonctions : intermédiaire, unité de compte, réserve de valeur.", "Formes : marchandise, métallique, fiduciaire, scripturale, électronique.", "La monnaie repose sur la confiance."],
    exo: "<p>Pour chacun de ces moyens de paiement, indique la forme de monnaie : pièce de 100 F, virement, cauris, paiement par téléphone, billet de 10 000 F.</p>",
    q: [
      ["Le troc est…", "l'échange direct d'un bien contre un bien", "un paiement par carte", "un prêt bancaire", "Sans monnaie."],
      ["Quand on épargne, la monnaie joue le rôle de…", "réserve de valeur", "unité de compte", "marchandise", "Reporter une dépense."],
      ["Les billets de banque sont une monnaie…", "fiduciaire", "marchandise", "scripturale", "Fondée sur la confiance."],
      ["Les cauris ont servi de monnaie…", "marchandise", "électronique", "scripturale", "Objets-monnaie."]
    ]
  });

  L("2nde-c-ecm-franc-cfa", C, "ecm", 6, "Le franc CFA", {
    acc: "655,957 : le nombre de francs CFA pour un euro, une parité fixe depuis 1999.",
    intro: "Le Cameroun utilise le franc CFA, monnaie commune à plusieurs pays d'Afrique centrale. Son histoire, son fonctionnement et ses débats permettent de comprendre les enjeux de la souveraineté monétaire.",
    obj: ["présenter l'histoire du franc CFA", "expliquer son fonctionnement en Afrique centrale", "exposer les arguments du débat sur le franc CFA"],
    sit: "Un débat radiophonique oppose deux économistes : l'un défend le franc CFA, l'autre veut une nouvelle monnaie.",
    tache: "Présente les arguments des deux camps.",
    p: [
      ["Histoire", UL(["créé en <strong>1945</strong> par la France pour ses colonies d'Afrique ;", "après les indépendances, maintenu dans deux zones ;", "<strong>1994</strong> : dévaluation de 50 % ;", "depuis <strong>1999</strong>, parité fixe avec l'euro : <strong>1 € = 655,957 FCFA</strong>."]),
        "1945, dévaluation de 1994, parité fixe avec l'euro."],
      ["Deux zones", TB(["Zone", "Banque centrale", "Pays", "Code"], [["CEMAC (Afrique centrale)", "BEAC (Yaoundé)", "Cameroun, Centrafrique, Congo, Gabon, Guinée équatoriale, Tchad", "XAF"], ["UEMOA (Afrique de l'Ouest)", "BCEAO (Dakar)", "Bénin, Burkina Faso, Côte d'Ivoire, Guinée-Bissau, Mali, Niger, Sénégal, Togo", "XOF"]]) +
        AT("Les deux francs CFA ont la même valeur mais ne sont pas interchangeables : un billet XOF n'a pas cours légal au Cameroun."),
        "BEAC à Yaoundé ; XAF en Afrique centrale."],
      ["Le débat", TB(["Arguments favorables", "Arguments critiques"], [["stabilité des prix et faible inflation", "politique monétaire liée à celle de la zone euro"], ["monnaie commune qui facilite les échanges régionaux", "parité fixe qui peut nuire aux exportations"], ["confiance des investisseurs", "symbole de dépendance héritée de la colonisation"]]) +
        SV("En Afrique de l'Ouest, une réforme annoncée en 2019 prévoit le passage à une monnaie appelée « eco ».") +
        AS("Dans un débat, présente les deux camps avec des arguments précis avant de donner ton avis."),
        "Stabilité contre souveraineté."]
    ],
    rev: ["Création en 1945 ; dévaluation de 1994.", "1 € = 655,957 FCFA (parité fixe).", "CEMAC : BEAC (Yaoundé), XAF ; UEMOA : BCEAO (Dakar), XOF.", "Débat : stabilité contre souveraineté."],
    exo: "<p>Convertis 50 € en francs CFA et 100 000 FCFA en euros (arrondis à l'unité). <em>(32 798 FCFA ; 152 €)</em></p>",
    q: [
      ["La banque centrale des États de l'Afrique centrale est…", "la BEAC", "la BCEAO", "la BAD", "Siège à Yaoundé."],
      ["1 euro vaut…", "655,957 FCFA", "100 FCFA", "1 000 FCFA", "Parité fixe."],
      ["La dévaluation du franc CFA a eu lieu en…", "1994", "1960", "2010", "50 %."],
      ["Un argument en faveur du franc CFA :", "la stabilité des prix", "la dévaluation permanente", "l'absence de banque centrale", "Faible inflation."]
    ]
  });

  /* ═══════════ INFORMATIQUE ═══════════ */
  L("2nde-c-info-ports", C, "info", 5, "Les ports d'un ordinateur", {
    acc: "USB, HDMI, RJ45, jack : chaque prise a sa fonction.",
    intro: "Les ports sont les connecteurs qui permettent de brancher des périphériques et des câbles à l'ordinateur. Les reconnaître évite les erreurs de branchement et aide à choisir un ordinateur adapté à ses besoins.",
    obj: ["identifier les principaux ports", "indiquer leur usage", "choisir le bon câble pour un périphérique"],
    sit: "Pour un exposé, tu dois relier l'ordinateur portable de la classe au vidéoprojecteur et à internet par câble.",
    tache: "Indique les ports et les câbles à utiliser.",
    p: [
      ["Les ports de données", TB(["Port", "Usage"], [["USB-A", "clé USB, souris, clavier, imprimante"], ["USB-C", "port réversible : données, charge, écran"], ["Lecteur de carte SD", "cartes mémoire d'appareils photo et de téléphones"]]),
        "USB-A, USB-C, carte SD."],
      ["Les ports vidéo, réseau et audio", TB(["Port", "Usage"], [["HDMI", "écran, téléviseur, vidéoprojecteur (image + son)"], ["VGA", "ancien port vidéo analogique (vidéoprojecteurs anciens)"], ["DisplayPort", "écrans haute définition"], ["RJ45 (Ethernet)", "connexion réseau filaire (box, routeur)"], ["Jack 3,5 mm", "casque, écouteurs, micro"], ["Port d'alimentation", "chargeur"]]),
        "HDMI, VGA, RJ45, jack."],
      ["Bien choisir et brancher", UL(["vérifier les ports disponibles avant d'acheter un périphérique ;", "utiliser un adaptateur si nécessaire (USB-C vers HDMI, HDMI vers VGA) ;", "éjecter une clé USB avant de la retirer pour ne pas perdre de données."]) +
        AT("Ne force jamais un connecteur : un port abîmé coûte cher à réparer.") +
        AS("Les ports USB sont souvent repérés par un symbole en trident ; les USB 3.0 sont fréquemment bleus."),
        "Adaptateurs, éjection sûre, ne pas forcer."]
    ],
    rev: ["USB-A, USB-C, carte SD : données.", "HDMI, VGA, DisplayPort : vidéo.", "RJ45 : réseau filaire.", "Jack : audio ; port d'alimentation.", "Adaptateurs et éjection sûre."],
    exo: "<p>Associe chaque périphérique à son port : vidéoprojecteur récent, casque, câble réseau, clé USB, vieux vidéoprojecteur.</p>",
    q: [
      ["Pour brancher un vidéoprojecteur récent, on utilise…", "HDMI", "RJ45", "jack", "Image et son."],
      ["Le port RJ45 sert à…", "la connexion réseau filaire", "brancher un casque", "charger un téléphone", "Ethernet."],
      ["Le port USB-C est…", "réversible", "uniquement pour le son", "un port vidéo analogique", "Se branche dans les deux sens."],
      ["Avant de retirer une clé USB, il faut…", "l'éjecter", "éteindre l'écran", "la tirer rapidement", "Éviter la perte de données."]
    ]
  });

  L("2nde-c-info-caracteristiques", C, "info", 6, "Les caractéristiques matérielles d'un PC", {
    acc: "Processeur, RAM, stockage, écran : lire une fiche technique pour bien choisir.",
    intro: "Pour comparer des ordinateurs, il faut savoir lire leurs caractéristiques matérielles : la puissance du processeur, la quantité de mémoire vive, le type et la capacité de stockage, l'écran, la batterie. Ces valeurs se consultent aussi directement dans le système.",
    obj: ["interpréter les caractéristiques d'un PC", "consulter les caractéristiques dans le système", "choisir un ordinateur selon un usage"],
    sit: "Ton père hésite entre deux ordinateurs portables au même prix pour tes études.",
    tache: "Compare leurs fiches techniques et recommande l'un des deux.",
    p: [
      ["Les caractéristiques", TB(["Élément", "Unité", "Ce qu'il faut savoir"], [["Processeur (CPU)", "nombre de cœurs, GHz", "plus de cœurs et une fréquence plus élevée : plus de puissance"], ["Mémoire vive (RAM)", "Go", "8 Go conseillés pour un usage scolaire confortable"], ["Stockage", "Go, To ; HDD ou SSD", "un SSD est beaucoup plus rapide qu'un disque dur (HDD)"], ["Écran", "pouces, résolution (ex. 1920 × 1080)", "taille de la diagonale et finesse de l'image"], ["Carte graphique", "intégrée ou dédiée", "dédiée pour les jeux, le montage vidéo, la 3D"], ["Batterie", "heures d'autonomie, Wh", "important pour un portable"]]),
        "CPU, RAM, stockage, écran, carte graphique, batterie."],
      ["Consulter les caractéristiques", UL(["Windows : <strong>Paramètres → Système → Informations</strong>, ou l'outil <strong>msinfo32</strong> ;", "le <strong>Gestionnaire des tâches</strong> (Ctrl + Maj + Échap) montre l'utilisation du processeur, de la mémoire et du disque ;", "l'<strong>Explorateur de fichiers</strong> indique la capacité et l'espace libre des disques."]),
        "Paramètres → Système → Informations."],
      ["Choisir selon l'usage", EX("PC A : 4 cœurs 2,4 GHz, 8 Go RAM, SSD 256 Go. PC B : 2 cœurs 2,0 GHz, 4 Go RAM, HDD 1 To. Pour les études, le PC A est plus rapide et plus confortable ; on complète le stockage par une clé ou un disque externe.") +
        AT("Une grande capacité de stockage ne rend pas un ordinateur plus rapide : la RAM et le SSD comptent davantage."),
        "Usage scolaire : RAM et SSD d'abord."]
    ],
    rev: ["CPU : cœurs, GHz.", "RAM en Go (8 Go conseillés).", "SSD plus rapide que HDD.", "Écran : pouces, résolution.", "Consultation : Paramètres → Système, msinfo32, Gestionnaire des tâches."],
    exo: "<p>Relève les caractéristiques de l'ordinateur de ta salle informatique (processeur, RAM, stockage, système) et présente-les dans un tableau.</p>",
    q: [
      ["La vitesse d'un processeur s'exprime en…", "GHz", "Go", "pouces", "Fréquence."],
      ["Un SSD est…", "plus rapide qu'un disque dur classique", "plus lent qu'un disque dur", "un écran", "Stockage sans pièces mobiles."],
      ["La taille d'un écran s'exprime en…", "pouces", "gigaoctets", "hertz seulement", "Diagonale."],
      ["Pour voir l'utilisation de la mémoire en temps réel, on ouvre…", "le Gestionnaire des tâches", "le Bloc-notes", "la Corbeille", "Ctrl + Maj + Échap."]
    ]
  });

  L("2nde-c-info-compression", C, "info", 8, "Types de fichiers et compression d'un fichier", {
    acc: "Un dossier de 50 Mo qui devient 12 Mo : la magie de la compression.",
    intro: "Chaque type de fichier a son format, reconnaissable à son extension. Pour gagner de la place ou envoyer des fichiers plus vite, on peut les compresser. Il existe une compression sans perte et une compression avec perte.",
    obj: ["reconnaître les principaux types et formats de fichiers", "distinguer compression sans perte et avec perte", "compresser et décompresser un dossier"],
    sit: "Tu dois envoyer par courriel un dossier de photos et de documents trop lourd pour être joint.",
    tache: "Explique comment réduire sa taille et envoie-le.",
    p: [
      ["Les types de fichiers", TB(["Type", "Formats courants"], [["Texte", ".txt, .docx, .odt, .pdf"], ["Tableur", ".xlsx, .ods, .csv"], ["Image", ".jpg, .png, .gif, .bmp"], ["Audio", ".mp3, .wav, .flac"], ["Vidéo", ".mp4, .avi, .mkv"], ["Archive", ".zip, .rar, .7z"], ["Programme", ".exe, .apk"]]),
        "L'extension indique le format."],
      ["Deux types de compression", TB(["Compression", "Principe", "Exemples"], [["Sans perte", "on retrouve exactement le fichier d'origine après décompression", "ZIP, RAR, 7z, PNG, FLAC"], ["Avec perte", "on supprime des détails peu perceptibles : fichier beaucoup plus léger mais qualité réduite", "JPEG (image), MP3 (son), MP4 (vidéo)"]]) +
        AT("On ne compresse jamais avec perte un document texte ou un programme : un seul octet perdu le rendrait inutilisable."),
        "Sans perte : identique ; avec perte : plus léger mais dégradé."],
      ["Compresser et décompresser", UL(["Windows : clic droit sur le dossier → <strong>Envoyer vers → Dossier compressé</strong> (ou « Compresser dans un fichier ZIP ») ;", "décompresser : clic droit → <strong>Extraire tout</strong> ;", "le <strong>taux de compression</strong> = taille compressée ÷ taille d'origine."]) +
        EX("Un dossier de 40 Mo compressé à 10 Mo : taux de 25 %, soit un gain de 75 %.") +
        AS("Les photos JPEG et les vidéos MP4 sont déjà compressées : les zipper ne fait presque rien gagner. Réduis plutôt leur résolution."),
        "Envoyer vers → Dossier compressé ; Extraire tout."]
    ],
    rev: ["Extensions : .docx, .pdf, .jpg, .mp3, .mp4, .zip, .exe.", "Compression sans perte (ZIP, PNG) ; avec perte (JPEG, MP3, MP4).", "Compresser : Envoyer vers → Dossier compressé ; extraire : Extraire tout.", "Taux de compression."],
    exo: "<p>Un fichier de 8 Mo est compressé à 2 Mo. Calcule le taux de compression et le gain d'espace. <em>(25 % ; 75 %)</em></p>",
    q: [
      ["Le format ZIP est une compression…", "sans perte", "avec perte", "uniquement pour la vidéo", "Archive."],
      ["Le format JPEG est une compression…", "avec perte", "sans perte", "de texte", "Image allégée."],
      ["Pour décompresser une archive sous Windows, on choisit…", "Extraire tout", "Supprimer", "Renommer", "Clic droit."],
      ["Un fichier .mp3 est un fichier…", "audio", "vidéo", "texte", "Son compressé."]
    ]
  });

  /* ═══════════ TRAVAIL MANUEL ═══════════ */
  L("2nde-c-tm-conservation-portraits", C, "tm", 17, "L'entretien et la conservation des portraits", {
    acc: "Un portrait bien protégé traverse les générations.",
    intro: "Une fois terminé, un portrait doit être protégé contre la lumière, l'humidité, la poussière et les insectes. Un bon entretien et un bon rangement conservent les couleurs et la valeur de l'œuvre.",
    obj: ["identifier les causes de dégradation d'une œuvre", "appliquer les techniques de protection", "ranger et entretenir correctement un portrait"],
    sit: "Le portrait de ton grand-père, accroché près d'une fenêtre, a pâli et se couvre de taches.",
    tache: "Explique les causes de ces dégâts et propose des mesures de conservation.",
    p: [
      ["Les causes de dégradation", TB(["Cause", "Effet"], [["Lumière du soleil", "les couleurs pâlissent"], ["Humidité", "moisissures, taches, papier gondolé"], ["Chaleur", "craquelures de la peinture"], ["Poussière et fumée", "œuvre ternie, encrassée"], ["Insectes (termites, poissons d'argent)", "papier et cadre rongés"]]),
        "Lumière, humidité, chaleur, poussière, insectes."],
      ["Protéger l'œuvre", UL(["<strong>fixatif</strong> sur les dessins au crayon, au fusain ou au pastel ;", "<strong>vernis</strong> sur les peintures acryliques ou à l'huile, une fois bien sèches ;", "<strong>encadrement</strong> sous verre pour les œuvres sur papier, avec un passe-partout pour éviter le contact avec la vitre ;", "accrochage loin des fenêtres, de la cuisine et des murs humides."]),
        "Fixatif, vernis, encadrement, emplacement adapté."],
      ["Entretenir et ranger", UL(["dépoussiérer avec un pinceau doux ou un chiffon sec, sans produit ménager ;", "ranger les œuvres non encadrées à plat, dans une pochette, séparées par du papier neutre ;", "stocker dans un endroit sec et aéré, surélevé du sol."]) +
        AT("Ne jamais nettoyer une peinture avec de l'eau savonneuse ou un produit à vitres : la couche picturale peut se dissoudre.") +
        AS("Signe et date toujours ton œuvre au dos : cela facilite sa conservation et sa traçabilité."),
        "Dépoussiérer à sec ; ranger à plat, au sec."]
    ],
    rev: ["Dangers : lumière, humidité, chaleur, poussière, insectes.", "Protection : fixatif, vernis, encadrement sous verre.", "Accrocher loin du soleil et de l'humidité.", "Entretien à sec ; rangement à plat."],
    exo: "<p>Rédige une fiche de cinq conseils à remettre à l'acheteur d'un portrait.</p>",
    q: [
      ["La lumière directe du soleil fait…", "pâlir les couleurs", "briller davantage la peinture", "sécher les moisissures", "Décoloration."],
      ["Pour protéger un dessin au fusain, on utilise…", "un fixatif", "de l'eau", "du savon", "Il fixe le pigment."],
      ["Une œuvre sur papier non encadrée se range…", "à plat, au sec", "roulée près de la cuisine", "au soleil", "Conservation."],
      ["On dépoussière un portrait avec…", "un pinceau doux", "une éponge mouillée", "un produit à vitres", "Entretien à sec."]
    ]
  });

  L("2nde-c-tm-recherche-marches", C, "tm", 20, "Recherche de marchés et ventes", {
    acc: "Avant de vendre, savoir à qui, à quel prix et où.",
    intro: "Les œuvres réalisées en travail manuel peuvent devenir une source de revenus. Pour vendre, il faut d'abord étudier le marché : qui achète, quels sont les besoins, qui vend déjà, à quel prix.",
    obj: ["définir le marché et la clientèle cible", "réaliser une petite étude de marché", "calculer un prix de revient et un prix de vente"],
    sit: "Ton groupe a réalisé des portraits et veut les vendre lors de la kermesse du lycée et dans le quartier.",
    tache: "Prépare l'étude de marché et fixe un prix de vente.",
    p: [
      ["Le marché et la clientèle", D("Marché", "Lieu, réel ou virtuel, où se rencontrent l'offre (les vendeurs) et la demande (les acheteurs).") + D("Clientèle cible", "Groupe de personnes à qui le produit est destiné.") +
        EX("Clientèle cible des portraits : familles pour des cadeaux (anniversaires, mariages, fêtes des mères), entreprises, personnalités locales."),
        "Offre, demande, clientèle cible."],
      ["L'étude de marché", TB(["Question", "Comment répondre"], [["Qui sont les clients ?", "petit questionnaire auprès de 20 personnes"], ["Quels sont leurs besoins ?", "format, style, délai, budget"], ["Qui sont les concurrents ?", "repérer les peintres, photographes, imprimeurs du quartier"], ["Quels prix pratiquent-ils ?", "relever les prix"], ["Où vendre ?", "kermesse, marché artisanal, réseaux sociaux, sur commande"]]),
        "Clients, besoins, concurrents, prix, lieux."],
      ["Fixer le prix", "<p><strong>Prix de revient</strong> = coût des matériaux + part des matériels + coût du temps de travail + autres frais (transport, emballage).</p>" +
        "<p><strong>Prix de vente</strong> = prix de revient + <strong>marge bénéficiaire</strong>.</p>" +
        EX("Matériaux 3 000 F + frais 500 F + temps 2 500 F = 6 000 F ; marge de 40 % : 2 400 F ; prix de vente : 8 400 F, arrondi à 8 500 F.") +
        AT("Un prix trop élevé fait fuir les clients ; trop bas, il ne couvre pas les coûts. Compare avec les concurrents."),
        "Prix de vente = prix de revient + marge."]
    ],
    rev: ["Marché : offre et demande.", "Clientèle cible.", "Étude de marché : clients, besoins, concurrents, prix, lieux.", "Prix de revient + marge = prix de vente."],
    exo: "<p>Calcule le prix de vente d'un portrait dont les matériaux coûtent 4 000 F, les frais 1 000 F, le temps 3 000 F, avec une marge de 25 %. <em>(10 000 F)</em></p>",
    q: [
      ["Le marché est le lieu de rencontre…", "de l'offre et de la demande", "des élèves et des professeurs", "des artistes seulement", "Vendeurs et acheteurs."],
      ["La clientèle cible est…", "le groupe de personnes à qui le produit est destiné", "la liste des concurrents", "le prix de vente", "Destinataires."],
      ["Prix de vente =", "prix de revient + marge", "prix de revient − marge", "marge seule", "Bénéfice."],
      ["Étudier les concurrents permet de…", "fixer un prix réaliste", "copier leurs œuvres", "éviter de vendre", "Comparaison."]
    ]
  });

  L("2nde-c-tm-techniques-vente", C, "tm", 21, "Techniques de vente", {
    acc: "Accueillir, présenter, convaincre, conclure : vendre est un savoir-faire.",
    intro: "Une belle œuvre ne se vend pas toute seule. Les techniques de vente aident à présenter son produit, à répondre aux questions et aux objections du client, à conclure la vente et à fidéliser la clientèle.",
    obj: ["appliquer les étapes d'un entretien de vente", "construire un argumentaire", "utiliser les outils de vente modernes"],
    sit: "À la kermesse, un visiteur s'arrête devant tes portraits mais trouve le prix trop élevé.",
    tache: "Joue la scène de vente en suivant les étapes et en répondant à l'objection.",
    p: [
      ["Les étapes de la vente", TB(["Étape", "Ce qu'on fait"], [["Accueil", "saluer, sourire, se rendre disponible"], ["Découverte des besoins", "poser des questions : pour qui ? pour quelle occasion ?"], ["Présentation et argumentation", "montrer l'œuvre, mettre en avant ses qualités"], ["Réponse aux objections", "écouter, reformuler, rassurer"], ["Conclusion", "proposer l'achat, convenir du prix et du paiement"], ["Prise de congé et suivi", "remercier, laisser un contact, garantir le service"]]),
        "Accueil, découverte, argumentation, objections, conclusion, suivi."],
      ["L'argumentaire", UL(["<strong>qualité</strong> : matériaux, soin, finition ;", "<strong>originalité</strong> : œuvre unique, faite à la main ;", "<strong>utilité</strong> : cadeau personnalisé, souvenir familial ;", "<strong>service</strong> : livraison, encadrement, délai respecté."]) +
        EX("Objection « C'est trop cher » → « Je comprends. Ce portrait est unique, peint à la main et livré encadré. Je peux aussi vous proposer un format plus petit à 5 000 F. »"),
        "Qualité, originalité, utilité, service."],
      ["Les outils modernes", UL(["photos soignées et page sur les réseaux sociaux ;", "paiement par mobile money ;", "carte de visite avec contact ;", "commandes à partir d'une photo du client."]) +
        AT("Respecte toujours tes engagements (délais, prix annoncé) : un client satisfait en amène d'autres.") +
        AS("Demande l'autorisation de la personne représentée avant de publier son portrait en ligne."),
        "Réseaux sociaux, mobile money, fidélisation."]
    ],
    rev: ["Étapes : accueil, besoins, argumentation, objections, conclusion, suivi.", "Arguments : qualité, originalité, utilité, service.", "Répondre à une objection : écouter, reformuler, proposer.", "Outils : réseaux sociaux, mobile money, carte de visite."],
    exo: "<p>Rédige un dialogue de vente de dix répliques comportant une objection sur le prix et sa réponse.</p>",
    q: [
      ["La première étape d'une vente est…", "l'accueil", "la conclusion", "le paiement", "Saluer le client."],
      ["Face à l'objection « c'est trop cher », il faut…", "écouter et proposer une solution", "se fâcher", "ignorer le client", "Rassurer."],
      ["Un argument d'originalité :", "œuvre unique faite à la main", "prix le plus bas", "livraison lente", "Pièce unique."],
      ["Avant de publier un portrait en ligne, il faut…", "l'autorisation de la personne représentée", "doubler le prix", "effacer la signature", "Droit à l'image."]
    ]
  });

  /* ═══════════ ORIENTATION ═══════════ */
  L("2nde-c-orientation-temps", C, "orientation", 3, "La gestion du temps scolaire et extrascolaire", {
    acc: "Cours, devoirs, sommeil, famille, loisirs : tout doit trouver sa place dans la semaine.",
    intro: "Au second cycle, la charge de travail augmente. Bien gérer son temps, c'est équilibrer le travail scolaire et la vie extrascolaire (sommeil, tâches familiales, loisirs, sport) pour réussir sans s'épuiser.",
    obj: ["analyser l'emploi de son temps", "distinguer temps scolaire et extrascolaire", "équilibrer travail, repos et loisirs"],
    sit: "Ton ami de 2nde C passe ses soirées sur son téléphone, dort à 1 h du matin et s'endort en classe.",
    tache: "Aide-le à analyser sa journée et à réorganiser son temps.",
    p: [
      ["Temps scolaire et extrascolaire", TB(["Temps scolaire", "Temps extrascolaire"], [["cours, travaux pratiques", "sommeil (8 à 9 heures pour un adolescent)"], ["devoirs, révisions, exposés", "repas, hygiène, trajets"], ["clubs scolaires", "tâches familiales, loisirs, sport, écrans"]]),
        "Équilibrer les deux temps."],
      ["Analyser son temps", UL(["noter pendant une semaine ce que l'on fait, heure par heure ;", "repérer les « voleurs de temps » : téléphone, télévision, attentes, discussions sans fin ;", "calculer le temps réellement consacré au travail personnel."]) +
        AS("Une heure de travail concentré, téléphone éteint, vaut mieux que trois heures distraites."),
        "Repérer les voleurs de temps."],
      ["Organiser son temps", UL(["fixer des plages fixes de travail personnel chaque jour ;", "garder une heure de coucher régulière ;", "planifier les tâches familiales et les loisirs ;", "prévoir une marge pour les imprévus."]) +
        AT("Le manque de sommeil réduit la mémoire et la concentration : il annule une partie du travail fourni.") +
        SV("Le sommeil aide à fixer dans la mémoire ce qui a été appris dans la journée."),
        "Plages fixes, sommeil régulier, marge pour l'imprévu."]
    ],
    rev: ["Temps scolaire / extrascolaire.", "Sommeil : 8 à 9 heures.", "Analyser et repérer les voleurs de temps.", "Plages fixes de travail, coucher régulier, marge pour l'imprévu."],
    exo: "<p>Note pendant trois jours l'utilisation de ton temps, puis calcule la part consacrée au travail, au sommeil et aux écrans.</p>",
    q: [
      ["Un adolescent a besoin d'environ…", "8 à 9 heures de sommeil", "4 heures de sommeil", "12 heures de télévision", "Récupération."],
      ["Un « voleur de temps » fréquent est…", "le téléphone", "le cahier de textes", "le sommeil", "Distraction."],
      ["Le manque de sommeil…", "réduit la mémoire et la concentration", "améliore les notes", "n'a aucun effet", "Fatigue."],
      ["Les tâches familiales font partie du temps…", "extrascolaire", "scolaire", "de cours", "Hors école."]
    ]
  });

  L("2nde-c-orientation-emploi-du-temps", C, "orientation", 4, "L'élaboration d'un emploi du temps personnel (travaux pratiques)", {
    acc: "Ton propre planning : ce qui est écrit a plus de chances d'être fait.",
    intro: "L'emploi du temps du lycée indique les cours. L'emploi du temps personnel organise tout le reste de la semaine : révisions, devoirs, repos, loisirs. Cette leçon propose une méthode pour le construire et le tenir.",
    obj: ["recenser ses contraintes et ses activités", "construire un emploi du temps personnel", "évaluer et ajuster son emploi du temps"],
    sit: "En début de trimestre, le conseiller d'orientation demande à chaque élève de 2nde C de construire son emploi du temps personnel.",
    tache: "Construis ton emploi du temps de la semaine en suivant la méthode.",
    p: [
      ["Recenser", UL(["les heures de cours (emploi du temps du lycée) ;", "les contraintes fixes : trajets, repas, sommeil, tâches familiales, activités religieuses ou sportives ;", "les matières prioritaires (forts coefficients, difficultés) ;", "les dates des devoirs et contrôles."]),
        "Contraintes fixes + priorités."],
      ["Construire", TB(["Étape", "Action"], [["1", "tracer un tableau : jours en colonnes, heures en lignes"], ["2", "placer les cours et les contraintes fixes"], ["3", "placer les séances de travail personnel (45 min à 1 h 30) dans les créneaux libres"], ["4", "répartir les matières : chaque matière revue au moins deux fois par semaine, plus pour les prioritaires"], ["5", "placer les loisirs, le sport et une demi-journée de repos"], ["6", "garder des créneaux libres pour l'imprévu"]]) +
        EX("Lundi 17 h 30 – 18 h 30 : mathématiques (exercices du jour) ; 19 h 30 – 20 h 15 : physique (relecture du cours) ; 21 h 30 : coucher."),
        "Cours, contraintes, travail, loisirs, imprévus."],
      ["Tenir et ajuster", UL(["afficher l'emploi du temps et le consulter chaque jour ;", "cocher les séances réalisées ;", "en fin de semaine, faire le bilan : qu'est-ce qui a marché ? qu'est-ce qui doit changer ?"]) +
        AT("Un emploi du temps trop chargé est vite abandonné : commence de façon réaliste.") +
        AS("Place les matières difficiles aux moments où tu es le plus concentré."),
        "Afficher, cocher, faire le bilan."]
    ],
    rev: ["Recenser cours, contraintes, priorités, échéances.", "Construire : tableau, cours, travail personnel, loisirs, imprévus.", "Chaque matière au moins deux fois par semaine.", "Tenir et faire le bilan chaque semaine."],
    exo: "<p>Construis ton emploi du temps personnel de la semaine prochaine et fais-le valider par un parent ou ton professeur principal.</p>",
    q: [
      ["La première étape est de…", "recenser ses contraintes et ses activités", "placer les loisirs", "tout réviser le dimanche", "Recensement."],
      ["Une séance de travail personnel dure idéalement…", "45 min à 1 h 30", "5 minutes", "6 heures sans pause", "Concentration."],
      ["Pourquoi garder des créneaux libres ?", "pour les imprévus", "pour ne rien faire de la semaine", "pour remplacer le sommeil", "Souplesse."],
      ["En fin de semaine, on…", "fait le bilan et on ajuste", "jette l'emploi du temps", "double toutes les séances", "Amélioration."]
    ]
  });

  L("2nde-c-orientation-autres-matieres", C, "orientation", 7, "Les techniques d'assimilation des autres matières", {
    acc: "Langues, EPS, informatique, arts, ECM : chaque matière a sa façon de s'apprendre.",
    intro: "En plus des matières littéraires et scientifiques, le programme comprend des langues, l'EPS, l'informatique, les arts, le travail manuel et l'ECM. Elles comptent dans la moyenne et développent des compétences utiles. Chacune s'apprend avec des techniques adaptées.",
    obj: ["identifier les techniques adaptées à chaque type de matière", "planifier une pratique régulière", "valoriser ces matières dans son orientation"],
    sit: "Ton camarade néglige l'anglais, l'informatique et l'EPS car il les juge « secondaires ».",
    tache: "Montre-lui l'importance de ces matières et propose des techniques pour chacune.",
    p: [
      ["Les langues vivantes", UL(["pratiquer un peu chaque jour : 10 mots de vocabulaire, une courte lecture ;", "écouter (chansons, émissions, vidéos) et parler, même avec des erreurs ;", "tenir un carnet de vocabulaire et de structures ;", "réviser les règles de grammaire par des exercices."]),
        "Régularité, écoute, expression."],
      ["Les matières pratiques", TB(["Matière", "Techniques"], [["EPS", "assiduité, échauffement, entraînement régulier, hygiène de vie"], ["Informatique", "pratiquer sur machine, refaire les manipulations, noter les étapes et les raccourcis"], ["Arts et travail manuel", "observer, s'exercer, garder un carnet de croquis, soigner la finition"], ["ECM", "relier le cours à l'actualité, apprendre les définitions et les institutions"]]),
        "Pratiquer, refaire, relier à la vie réelle."],
      ["Pourquoi ces matières comptent", UL(["elles entrent dans la moyenne et peuvent la faire monter ;", "elles développent des compétences recherchées : communication, outils numériques, créativité, citoyenneté ;", "elles ouvrent sur des métiers et des filières (langues, informatique, sport, arts appliqués)."]) +
        AT("Négliger une matière, c'est perdre des points faciles à gagner avec un peu de régularité.") +
        AS("Les concours et les études supérieures demandent presque toujours un bon niveau d'anglais et d'informatique."),
        "Des points pour la moyenne et des compétences pour l'avenir."]
    ],
    rev: ["Langues : pratique quotidienne, écoute, carnet de vocabulaire.", "EPS : assiduité et entraînement.", "Informatique : pratique sur machine.", "Arts, TM : observation et exercice.", "ECM : lien avec l'actualité.", "Toutes comptent dans la moyenne et l'orientation."],
    exo: "<p>Pour deux matières que tu négliges, écris trois actions concrètes que tu mettras en place cette semaine.</p>",
    q: [
      ["Pour progresser en langue vivante, il faut surtout…", "pratiquer un peu chaque jour", "réviser une fois par trimestre", "éviter de parler", "Régularité."],
      ["En informatique, on apprend le mieux…", "en pratiquant sur machine", "en lisant seulement", "en recopiant le cours", "Manipulations."],
      ["L'ECM s'apprend mieux en…", "reliant le cours à l'actualité", "ignorant les institutions", "ne lisant pas", "Citoyenneté vivante."],
      ["Les matières jugées « secondaires »…", "comptent dans la moyenne", "ne comptent pas", "sont facultatives", "Chaque point compte."]
    ]
  });
})();
