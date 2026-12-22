/* Leçons GRATUITES des classes intermédiaires — 5e, partie A (22/12/2026) : français, anglais, mathématiques,
   histoire, géographie, ECM, informatique, langues nationales. Même gabarit que 65-inter-6e.js.
   Rattachement par rang de la progression MINESEC 2026-2027 ; aucun texte d'auteur. */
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
      c: c, m: m, rang: rang, titre: titre, duree: o.duree || 20, accroche: o.acc, intro: o.intro, objectifs: o.obj,
      parties: o.p.map(function (p) { return { t: p[0], html: p[1], retenir: p[2] }; }),
      revision: o.rev, exo: o.exo,
      quiz: o.q.map(function (x, i) { var b = (i + rang) % 3, r = [x[2], x[3]]; r.splice(b, 0, x[1]); return { q: x[0], r: r, b: b, e: x[4] }; }),
      apc: { situation: o.sit, tache: o.tache }
    });
  }

  /* ═══════════ FRANÇAIS ═══════════ */
  /* ═══════════ ANGLAIS ═══════════ */
  /* ═══════════ MATHÉMATIQUES ═══════════ */
  /* ═══════════ HISTOIRE ═══════════ */
  L("5e-hist-migrations", "5e", "histoire", 2, "Les vagues de migrations au Cameroun", {
    acc: "Bantou, semi-Bantou, Soudanais : d'où viennent les peuples du Cameroun ?",
    intro: "Après les Pygmées et les Sao, de nombreux peuples sont arrivés au Cameroun par vagues successives, du XVe au XIXe siècle. Leurs déplacements expliquent la carte actuelle du peuplement.",
    obj: ["identifier les grands groupes de peuplement", "expliquer les causes des migrations", "situer quelques migrations célèbres"],
    sit: "Ton grand-père affirme que ses ancêtres beti ont « traversé la Sanaga sur le dos d'un serpent ». Ton professeur parle plutôt de migrations.",
    tache: "Explique ce que l'histoire sait de la migration des Beti et pourquoi les peuples se déplaçaient.",
    p: [
      ["Les grands groupes", TB(["Groupe", "Régions", "Exemples de peuples"], [["Soudanais", "Nord, Extrême-Nord, Adamaoua", "Peuls, Mafa, Tupuri, Massa, Kotoko"], ["Semi-Bantou", "Ouest, Nord-Ouest", "Bamiléké, Bamoun, Tikar"], ["Bantou", "Sud, Centre, Est, Littoral", "Beti-Fang, Bassa, Duala, Maka"]]) +
        "<p>Les <strong>Pygmées</strong> (Baka, Bagyeli…) et les <strong>Sao</strong> au bord du lac Tchad sont considérés comme les plus anciens occupants.</p>",
        "Trois grands groupes : Soudanais, semi-Bantou, Bantou."],
      ["Les causes des migrations", UL(["<strong>guerres</strong> et razzias (jihad peul au XIXe siècle) ;", "recherche de <strong>terres fertiles</strong> et de pâturages ;", "<strong>conflits</strong> de succession dans les chefferies ;", "<strong>catastrophes</strong> : sécheresse, famines, épidémies ;", "recherche de <strong>lieux de commerce</strong> (vers la côte)."]),
        "On migrait surtout pour fuir la guerre ou trouver de meilleures terres."],
      ["Quelques migrations célèbres", UL(["Les <strong>Peuls</strong> arrivent progressivement au Nord ; au début du XIXe siècle, <strong>Modibo Adama</strong> mène le jihad et fonde l'émirat de l'Adamaoua.", "Les <strong>Beti-Fang</strong> descendent vers le sud au XVIIIe-XIXe siècle et franchissent la Sanaga, poussés notamment par les Vute et les Peuls.", "Les <strong>Duala</strong> s'installent sur l'estuaire du Wouri et deviennent intermédiaires du commerce avec les Européens.", "Les <strong>Bamoun</strong> sont fondés par <strong>Nchare Yen</strong>, venu du pays tikar."]) +
        SV("Le récit du serpent qui aide les Beti à traverser la Sanaga est une légende de migration : elle garde le souvenir d'un passage réel du fleuve."),
        "Les légendes gardent la mémoire de vraies migrations."]
    ],
    rev: ["Premiers occupants : Pygmées et Sao.", "Trois groupes : Soudanais (Nord), semi-Bantou (Ouest), Bantou (Sud).", "Causes : guerres, terres, conflits, catastrophes, commerce.", "Adama et le jihad peul ; traversée de la Sanaga par les Beti ; Nchare Yen fonde le royaume bamoun."],
    exo: "<p>Classe ces peuples dans leur groupe : Bassa, Bamiléké, Tupuri, Duala, Bamoun, Peuls. <em>(Bantou : Bassa, Duala ; semi-Bantou : Bamiléké, Bamoun ; Soudanais : Tupuri, Peuls)</em></p>",
    q: [
      ["Les Bamiléké appartiennent au groupe…", "semi-Bantou", "soudanais", "pygmée", "Ils vivent dans les Grassfields de l'Ouest."],
      ["Qui mène le jihad peul dans l'Adamaoua ?", "Modibo Adama", "Nchare Yen", "Rudolf Duala Manga Bell", "Il fonde l'émirat de l'Adamaoua."],
      ["Quel fleuve les Beti-Fang ont-ils franchi ?", "la Sanaga", "le Logone", "la Bénoué", "La Sanaga sépare le Centre de l'Adamaoua."],
      ["Une cause fréquente des migrations est…", "la guerre", "le tourisme", "l'école", "On fuyait les razzias et les conflits."]
    ]
  });

  L("5e-hist-societes", "5e", "histoire", 4, "Les sociétés étatiques et les sociétés égalitaires du Cameroun", {
    acc: "Un roi et sa cour, ou un conseil d'aînés : deux façons d'organiser le pouvoir.",
    intro: "Avant la colonisation, les peuples du Cameroun s'organisaient de deux manières : certains avaient un pouvoir centralisé autour d'un chef puissant, d'autres partageaient l'autorité entre lignages et aînés.",
    obj: ["définir société étatique et société égalitaire", "décrire leur organisation", "donner des exemples au Cameroun"],
    sit: "Ton camarade bamiléké parle du « fo » de son village ; ton camarade bassa dit que chez lui, autrefois, « il n'y avait pas de roi ».",
    tache: "Explique pourquoi les deux affirmations peuvent être vraies.",
    p: [
      ["La société étatique", D("Société étatique (centralisée)", "Société dirigée par un chef unique (roi, sultan, lamido, fo) qui détient l'essentiel du pouvoir sur un territoire, avec une administration, une armée et des impôts.") +
        UL(["<strong>Exemples</strong> : royaume bamoun, chefferies bamiléké, lamidats peuls, sultanat du Mandara, royaumes kotoko.", "<strong>Organisation</strong> : le chef, des notables et ministres, des sociétés secrètes, des guerriers ; une hiérarchie stricte."]),
        "Étatique = un chef central, une administration, une hiérarchie."],
      ["La société égalitaire", D("Société égalitaire (lignagère, segmentaire)", "Société sans pouvoir central, où l'autorité est partagée entre chefs de lignage, aînés et conseils de village.") +
        UL(["<strong>Exemples</strong> : Beti, Bassa, Maka, Bakweri, montagnards du Nord (Mafa, Mofou).", "<strong>Organisation</strong> : la famille élargie et le lignage ; décisions prises en palabre ; le chef de famille ou l'aîné règle les conflits."]),
        "Égalitaire = pouvoir partagé entre aînés et lignages."],
      ["Comparer", TB(["Critère", "Société étatique", "Société égalitaire"], [["Pouvoir", "centralisé", "dispersé"], ["Chef", "roi, sultan, lamido, fo", "aîné, chef de lignage"], ["Décision", "par le chef et sa cour", "en palabre"], ["Exemples", "Bamoun, lamidats", "Beti, Bassa"]]) +
        AT("« Égalitaire » ne veut pas dire sans règle ni respect : l'âge et le mérite y comptent beaucoup."),
        "Les deux modèles ont des règles, des valeurs et des sanctions."]
    ],
    rev: ["Société étatique : pouvoir centralisé autour d'un chef.", "Exemples : Bamoun, Bamiléké, lamidats, Mandara.", "Société égalitaire : autorité des aînés et lignages.", "Exemples : Beti, Bassa, Maka.", "Décision par le chef ou en palabre."],
    exo: "<p>Pour chaque élément, indique le type de société : lamido, palabre, impôts, chef de lignage, armée royale. <em>(étatique : lamido, impôts, armée ; égalitaire : palabre, chef de lignage)</em></p>",
    q: [
      ["Le royaume bamoun est une société…", "étatique", "égalitaire", "nomade", "Il a un roi et une administration."],
      ["Dans une société égalitaire, les décisions se prennent…", "en palabre", "par un roi seul", "par l'armée", "On discute entre aînés."],
      ["Les Beti formaient une société…", "égalitaire", "étatique", "impériale", "L'autorité appartenait aux lignages."],
      ["Le lamido dirige…", "un lamidat peul", "un lignage beti", "une chefferie bassa", "C'est un chef du Nord."]
    ]
  });

  /* ═══════════ GÉOGRAPHIE ═══════════ */
  /* ═══════════ ECM ═══════════ */
  L("5e-ecm-integration", "5e", "ecm", 1, "Les manifestations de l'intégration nationale au Cameroun", {
    acc: "Un pays, plus de 250 peuples : comment vivre ensemble ?",
    intro: "L'intégration nationale est le fait que des peuples différents se reconnaissent membres d'une même nation et vivent ensemble dans la paix. Au Cameroun, elle se voit dans la vie de tous les jours.",
    obj: ["définir l'intégration nationale", "citer ses manifestations", "contribuer à l'intégration dans son milieu"],
    sit: "Dans ta classe, il y a des élèves venus des dix régions. Le jour de la fête de l'Unité, le professeur demande ce qui montre que le Cameroun est uni.",
    tache: "Relève au moins quatre manifestations de l'intégration nationale dans ton entourage.",
    p: [
      ["Définition", D("L'intégration nationale", "Processus par lequel les différentes composantes d'un pays (peuples, régions, religions, langues) s'unissent pour former une seule nation, dans le respect de leurs différences.") +
        "<p>Devise du Cameroun : <strong>Paix – Travail – Patrie</strong>. La diversité est une richesse quand elle est vécue dans l'unité.</p>",
        "Unité dans la diversité."],
      ["Ses manifestations", UL(["les <strong>mariages</strong> entre personnes de régions différentes ;", "les <strong>écoles et lycées</strong> où se côtoient des élèves de toutes origines ;", "les <strong>langues officielles</strong> communes (français, anglais) et les langues véhiculaires ;", "la <strong>fête nationale</strong> du 20 mai et les symboles communs (drapeau, hymne, devise) ;", "le <strong>sport</strong> : tout le pays soutient les Lions indomptables ;", "l'<strong>affectation</strong> des fonctionnaires dans toutes les régions ;", "les <strong>cuisines et musiques</strong> partagées (ndolè, achu, bikutsi, makossa)."]),
        "Mariages, écoles, sport, fêtes, symboles : l'intégration se vit au quotidien."],
      ["Mon rôle", UL(["accepter et respecter les camarades d'autres régions ;", "refuser les moqueries tribales ;", "apprendre quelques mots d'autres langues ;", "participer aux activités communes."]) +
        SV("Le 20 mai commémore le référendum de 1972 qui a créé l'État unitaire."),
        "Chacun peut faire grandir l'intégration nationale."]
    ],
    rev: ["Intégration nationale : union des peuples dans une même nation.", "Devise : Paix – Travail – Patrie.", "Manifestations : mariages, écoles, langues, fête du 20 mai, sport, affectations.", "Chacun doit respecter les autres et refuser le tribalisme."],
    exo: "<p>Cite trois actions concrètes que ta classe pourrait organiser pour renforcer l'intégration nationale.</p>",
    q: [
      ["La fête nationale du Cameroun est le…", "20 mai", "1er janvier", "11 février", "Elle célèbre l'unité nationale."],
      ["La devise du Cameroun est…", "Paix – Travail – Patrie", "Union – Discipline – Travail", "Liberté – Égalité – Fraternité", "Elle figure sur les documents officiels."],
      ["Une manifestation de l'intégration nationale :", "un mariage entre deux régions", "une moquerie tribale", "le refus des autres", "Il unit deux familles d'origines différentes."],
      ["L'intégration nationale signifie…", "l'unité dans la diversité", "l'effacement des cultures", "la domination d'un peuple", "On reste différents mais unis."]
    ]
  });

  L("5e-ecm-entraves", "5e", "ecm", 3, "Les entraves à l'intégration nationale", {
    acc: "Tribalisme, népotisme, discours de haine : ce qui divise un pays.",
    intro: "Certains comportements empêchent les Camerounais de vivre unis. On les appelle des entraves à l'intégration nationale. Les reconnaître permet de les combattre.",
    obj: ["identifier les entraves à l'intégration nationale", "expliquer leurs conséquences", "proposer des solutions"],
    sit: "Sur un réseau social, un message affirme que « les gens de telle région sont tous des voleurs ». Plusieurs camarades le partagent en riant.",
    tache: "Montre en quoi ce message nuit à l'intégration nationale et dis comment réagir.",
    p: [
      ["Les principales entraves", TB(["Entrave", "Définition"], [["Tribalisme", "préférer et favoriser les gens de sa tribu, mépriser les autres"], ["Népotisme", "favoriser sa famille dans l'attribution des postes"], ["Régionalisme", "défendre les intérêts de sa région au détriment des autres"], ["Repli identitaire", "refuser tout contact avec les autres groupes"], ["Discours de haine", "paroles qui incitent au mépris ou à la violence contre un groupe"], ["Préjugés, stéréotypes", "idées toutes faites sur un peuple"]]),
        "Tribalisme, népotisme, régionalisme, discours de haine."],
      ["Les conséquences", UL(["méfiance et <strong>conflits</strong> entre communautés ;", "<strong>injustice</strong> : on ne récompense plus le mérite ;", "<strong>violences</strong>, parfois graves ;", "<strong>frein au développement</strong> du pays."]),
        "Les divisions détruisent la paix et le développement."],
      ["Les solutions", UL(["éduquer à la tolérance dès l'école ;", "récompenser le <strong>mérite</strong> et non l'origine ;", "appliquer la loi contre les discours de haine ;", "ne pas partager les messages qui insultent un groupe ;", "multiplier les échanges entre régions."]) +
        SV("La loi camerounaise punit l'outrage tribal et les discours de haine, y compris sur internet."),
        "Ne pas relayer la haine est déjà un acte citoyen."]
    ],
    rev: ["Entraves : tribalisme, népotisme, régionalisme, repli identitaire, discours de haine, préjugés.", "Conséquences : conflits, injustice, violences, retard.", "Solutions : tolérance, mérite, loi, refus de relayer la haine."],
    exo: "<p>Réécris le message de la situation pour en faire un message d'unité.</p>",
    q: [
      ["Favoriser sa famille pour un emploi, c'est…", "du népotisme", "du civisme", "de l'intégration", "Népotisme = favoriser ses proches."],
      ["Le tribalisme consiste à…", "favoriser sa tribu et mépriser les autres", "aimer son pays", "parler plusieurs langues", "Il divise les citoyens."],
      ["Face à un message de haine, il faut…", "ne pas le partager", "le partager vite", "en écrire un autre", "Relayer la haine la propage."],
      ["Une solution contre les entraves :", "récompenser le mérite", "réserver les postes à une région", "éviter les autres", "Le mérite est juste pour tous."]
    ]
  });

  L("5e-ecm-minorites", "5e", "ecm", 4, "La protection des minorités", {
    acc: "Les Baka, les Mbororo, les personnes handicapées : des citoyens à protéger.",
    intro: "Dans un pays, certains groupes sont moins nombreux ou plus fragiles : on les appelle des minorités. La loi et chaque citoyen doivent les protéger pour qu'ils jouissent des mêmes droits que les autres.",
    obj: ["définir une minorité", "citer des minorités au Cameroun", "connaître les moyens de leur protection"],
    sit: "Une élève baka vient d'arriver dans ton collège. Certains se moquent de sa langue et de sa petite taille.",
    tache: "Explique pourquoi ces moqueries sont injustes et propose trois gestes pour l'aider à s'intégrer.",
    p: [
      ["Qu'est-ce qu'une minorité ?", D("Minorité", "Groupe de personnes moins nombreux que le reste de la population, qui se distingue par sa langue, sa culture, son mode de vie ou sa situation, et qui risque d'être marginalisé.") +
        UL(["<strong>Populations autochtones</strong> : Baka, Bagyeli, Bakola, Bedzang (dits « Pygmées ») ;", "<strong>Mbororo</strong>, éleveurs peuls nomades ;", "<strong>personnes vivant avec un handicap</strong> ;", "personnes âgées isolées, orphelins."]),
        "Une minorité n'a pas moins de droits que la majorité."],
      ["Ce que dit la loi", "<p>Le préambule de la Constitution du Cameroun affirme que « l'État assure la protection des minorités et préserve les droits des populations autochtones conformément à la loi ».</p>" +
        UL(["accès gratuit à certains soins et documents ;", "programmes de scolarisation des enfants baka et mbororo ;", "loi de 2010 sur la protection des personnes handicapées ;", "journée internationale des peuples autochtones (9 août)."]),
        "La Constitution protège les minorités."],
      ["Le rôle de chacun", UL(["refuser les moqueries et les insultes ;", "inclure les camarades différents dans les jeux et les groupes de travail ;", "aider sans humilier ;", "s'intéresser à leur culture."]) +
        AT("Les mots « nain », « sauvage » ou « handicapé » employés comme insultes sont des atteintes à la dignité."),
        "Respecter la dignité de tous."]
    ],
    rev: ["Minorité : groupe moins nombreux, exposé à la marginalisation.", "Exemples : Baka, Bagyeli, Mbororo, personnes handicapées.", "La Constitution protège les minorités et les populations autochtones.", "Chacun doit respecter et inclure."],
    exo: "<p>Écris trois règles pour une « charte du respect » de ta classe.</p>",
    q: [
      ["Les Baka sont…", "une population autochtone", "une région", "un parti politique", "Ils vivent surtout dans la forêt de l'Est et du Sud."],
      ["Qui protège les minorités au Cameroun ?", "la Constitution et la loi", "personne", "seulement les ONG", "Le préambule de la Constitution le prévoit."],
      ["Les Mbororo sont des…", "éleveurs peuls", "pêcheurs sawa", "chasseurs baka", "Ils pratiquent l'élevage nomade."],
      ["Face à une moquerie contre une minorité, on doit…", "la refuser", "rire", "l'encourager", "La dignité de chacun doit être respectée."]
    ]
  });

  /* ═══════════ INFORMATIQUE ═══════════ */
  /* ═══════════ LANGUES NATIONALES ═══════════ */
  L("5e-ln-syntagme-nominal", "5e", "ln", 1, "Les constituants du syntagme nominal complexe", {
    acc: "« Ces trois grandes cases de mon oncle » : un nom et tout son cortège.",
    intro: "Le syntagme nominal (ou groupe nominal) est organisé autour d'un nom. Dans un syntagme nominal complexe, ce nom est accompagné de plusieurs mots qui le précisent. Dans les langues camerounaises comme en français, ces constituants suivent un ordre précis.",
    obj: ["identifier le nom noyau", "repérer déterminants, adjectifs et compléments", "observer l'ordre des constituants dans sa langue"],
    sit: "Ton professeur te demande de traduire dans ta langue : « ces deux beaux pagnes de ma mère ».",
    tache: "Repère le nom noyau et ses constituants, puis compare leur ordre dans ta langue et en français.",
    p: [
      ["Le nom noyau", D("Syntagme nominal", "Groupe de mots organisé autour d'un <strong>nom noyau</strong> ; les autres mots le complètent.") +
        EX("Dans « ces deux beaux pagnes de ma mère », le noyau est <strong>pagnes</strong>."),
        "On trouve d'abord le nom noyau."],
      ["Les constituants", TB(["Constituant", "Rôle", "Exemple (français)"], [["Déterminant démonstratif", "montre", "ces"], ["Numéral", "compte", "deux"], ["Adjectif qualificatif", "qualifie", "beaux"], ["Possessif", "indique le possesseur", "ma"], ["Complément du nom", "précise", "de ma mère"]]),
        "Démonstratif, numéral, adjectif, possessif, complément."],
      ["L'ordre dans les langues camerounaises", "<p>Dans beaucoup de langues bantoues (ewondo, duala, basaá…), les déterminants et adjectifs se placent souvent <strong>après le nom</strong> et s'accordent avec lui par un préfixe ; en français, ils sont souvent <strong>avant</strong>.</p>" +
        AS("Pour comparer, écris le groupe dans ta langue, puis numérote chaque constituant et note sa place par rapport au nom.") +
        AT("Les règles changent d'une langue à l'autre : vérifie toujours avec ton enseignant de langue nationale."),
        "Chaque langue a son ordre : on l'observe, on ne le devine pas."]
    ],
    rev: ["Syntagme nominal : nom noyau + constituants.", "Constituants : démonstratif, numéral, adjectif, possessif, complément du nom.", "Dans beaucoup de langues bantoues, ils suivent le nom et s'accordent avec lui.", "Comparer l'ordre avec le français."],
    exo: "<p>Écris dans ta langue nationale « ce grand champ de mon père », souligne le nom noyau et numérote les constituants.</p>",
    q: [
      ["Dans « les trois gros régimes de plantain », le noyau est…", "régimes", "trois", "plantain", "Les autres mots le complètent."],
      ["« de ma mère » est…", "un complément du nom", "un adjectif", "un démonstratif", "Il précise le nom par une préposition."],
      ["Dans beaucoup de langues bantoues, l'adjectif se place souvent…", "après le nom", "toujours avant le nom", "à la fin du texte", "Il suit le nom et s'accorde avec lui."],
      ["« ces » est un déterminant…", "démonstratif", "numéral", "possessif", "Il montre."]
    ]
  });

  L("5e-ln-base-affixes", "5e", "ln", 2, "La base et les affixes nominaux", {
    acc: "Un même radical, des préfixes différents : la magie des classes nominales.",
    intro: "Dans les langues camerounaises, un nom est souvent formé d'une base (le radical, qui porte le sens) et d'affixes (préfixes ou suffixes) qui indiquent la classe, le nombre ou un sens dérivé.",
    obj: ["distinguer base et affixe", "reconnaître préfixe et suffixe", "observer la formation des noms dans sa langue"],
    sit: "Ton ami remarque qu'en ewondo, on dit <em>mod</em> pour « une personne » et <em>bod</em> pour « des personnes ».",
    tache: "Explique quelle partie du mot reste et quelle partie change.",
    p: [
      ["Base et affixes", D("Base (radical)", "Partie du mot qui porte le sens principal et ne change pas.") + D("Affixe", "Élément ajouté à la base : <strong>préfixe</strong> (avant) ou <strong>suffixe</strong> (après).") +
        EX("En français : <em>re-faire</em> (préfixe re-), <em>chant-eur</em> (suffixe -eur)."),
        "Base = sens ; affixe = information ajoutée."],
      ["Dans les langues bantoues", "<p>Les langues bantoues classent les noms en <strong>classes nominales</strong> marquées par des préfixes. Le changement de préfixe marque souvent le passage du singulier au pluriel.</p>" +
        EX("Ewondo : <em>mod</em> « personne » → <em>bod</em> « personnes » : la consonne initiale (le préfixe) change, la base reste.") +
        AT("Les exemples varient selon les langues : vérifie toujours la forme exacte dans ta langue avec ton enseignant."),
        "En bantou, le préfixe change, la base reste."],
      ["Dans les langues non bantoues", "<p>D'autres langues, comme le fulfulde, utilisent surtout des <strong>suffixes</strong> pour indiquer la classe.</p>" +
        EX("Fulfulde : <em>gorko</em> « homme », <em>worɓe</em> « hommes » : la fin du mot change (et aussi sa première consonne).") +
        AS("Pour analyser un nom, compare deux formes (singulier et pluriel) et entoure ce qui ne change pas : c'est la base."),
        "Comparer deux formes révèle la base."]
    ],
    rev: ["Base : partie qui porte le sens.", "Affixe : préfixe (avant) ou suffixe (après).", "Langues bantoues : préfixes de classe nominale.", "Fulfulde : surtout des suffixes.", "Comparer singulier et pluriel pour trouver la base."],
    exo: "<p>Donne trois noms de ta langue au singulier et au pluriel ; entoure la base et souligne l'affixe.</p>",
    q: [
      ["La partie du mot qui porte le sens est…", "la base", "le préfixe", "le suffixe", "Elle reste stable."],
      ["Un affixe placé avant la base est…", "un préfixe", "un suffixe", "un radical", "Pré = avant."],
      ["Dans les langues bantoues, le pluriel est souvent marqué par…", "un changement de préfixe", "un accent aigu", "la majuscule", "Les classes nominales utilisent des préfixes."],
      ["Le fulfulde marque surtout la classe par…", "des suffixes", "des majuscules", "des chiffres", "La fin du mot change."]
    ]
  });

  L("5e-ln-singulier-pluriel", "5e", "ln", 3, "Le singulier et le pluriel des noms", {
    acc: "Un enfant, des enfants : chaque langue a sa façon de compter.",
    intro: "Toutes les langues distinguent ce qui est seul (singulier) de ce qui est plusieurs (pluriel), mais pas de la même façon : préfixe, suffixe, ton, ou mot ajouté. Observer ces procédés aide à bien parler et bien écrire sa langue.",
    obj: ["identifier les procédés de formation du pluriel", "former le pluriel de noms courants dans sa langue", "écrire correctement singulier et pluriel"],
    sit: "Pour la journée des langues, ta classe prépare un petit lexique « un / plusieurs » des objets de la maison.",
    tache: "Rédige dix paires singulier/pluriel dans ta langue et indique le procédé utilisé.",
    p: [
      ["Les procédés du pluriel", TB(["Procédé", "Description"], [["Changement de préfixe", "fréquent dans les langues bantoues (classes appariées)"], ["Changement de suffixe", "fréquent en fulfulde"], ["Changement de ton", "le ton du nom change (dans certaines langues tonales)"], ["Mot ajouté", "un mot signifiant « plusieurs » accompagne le nom"]]),
        "Préfixe, suffixe, ton ou mot ajouté."],
      ["Les paires de classes", "<p>Dans les langues bantoues, les classes vont souvent <strong>par paires</strong> : une classe du singulier correspond à une classe du pluriel (par exemple la classe des personnes au singulier et celle des personnes au pluriel).</p>" +
        EX("Ewondo : <em>mod</em> (une personne) → <em>bod</em> (des personnes)."),
        "Chaque classe du singulier a sa classe du pluriel."],
      ["Écrire selon l'AGLC", "<p>L'<strong>Alphabet général des langues camerounaises</strong> (AGLC) fixe l'écriture : on note les voyelles et les consonnes propres à la langue et, si nécessaire, les tons.</p>" +
        AT("Le pluriel entraîne souvent l'accord des mots qui accompagnent le nom (démonstratif, adjectif) : on l'étudiera dans les leçons suivantes."),
        "Bien écrire le pluriel, c'est respecter l'AGLC."]
    ],
    rev: ["Pluriel par préfixe, suffixe, ton ou mot ajouté.", "Langues bantoues : classes en paires singulier/pluriel.", "Écriture selon l'AGLC.", "Le pluriel du nom entraîne des accords."],
    exo: "<p>Trouve dans ta langue le pluriel de : enfant, case, arbre, chien, femme. Indique pour chacun le procédé utilisé.</p>",
    q: [
      ["Dans les langues bantoues, singulier et pluriel correspondent souvent à…", "deux classes appariées", "deux langues", "deux alphabets", "Les classes vont par paires."],
      ["L'AGLC sert à…", "écrire les langues camerounaises", "compter les élèves", "traduire en anglais", "C'est un alphabet commun."],
      ["Un procédé possible du pluriel :", "le changement de ton", "le changement de couleur", "la majuscule", "Dans les langues tonales, le ton peut changer."],
      ["Le pluriel d'un nom entraîne souvent…", "l'accord des mots qui l'accompagnent", "la disparition du nom", "un changement de langue", "Démonstratifs et adjectifs s'accordent."]
    ]
  });
})();
