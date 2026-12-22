/* Leçons GRATUITES des classes intermédiaires — 5e, partie B (22/12/2026) : cultures nationales, latin,
   sciences, EPS, arts, travail manuel, ESF, orientation-conseil. Même gabarit que 65-inter-6e.js. */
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

  /* ═══════════ CULTURES NATIONALES ═══════════ */
  L("5e-cultures-politesse", "5e", "cultures", 1, "La politesse dans la société traditionnelle", {
    acc: "Saluer l'aîné le premier, recevoir à deux mains : la politesse se transmet.",
    intro: "Dans les sociétés traditionnelles camerounaises, la politesse règle les relations entre les personnes selon l'âge, le rang et le sexe. Elle exprime le respect et maintient l'harmonie de la communauté.",
    obj: ["définir la politesse traditionnelle", "décrire des gestes et paroles de politesse", "expliquer leur rôle social"],
    sit: "Ton cousin venu de l'étranger serre la main d'un notable du village sans s'incliner et l'appelle par son prénom. Les anciens sont choqués.",
    tache: "Explique-lui les règles de politesse qu'il aurait dû respecter.",
    p: [
      ["Qu'est-ce que la politesse traditionnelle ?", D("La politesse", "Ensemble de règles de comportement qui expriment le respect dû aux autres, en particulier aux aînés, aux parents, aux chefs et aux étrangers.") +
        "<p>Elle s'apprend dès l'enfance, dans la famille et au village, par l'exemple des aînés.</p>",
        "La politesse exprime le respect."],
      ["Gestes et paroles", UL(["<strong>saluer le premier</strong> l'aîné ou le visiteur ;", "s'<strong>incliner</strong>, plier le genou ou baisser la tête devant un aîné ou un chef ;", "<strong>recevoir et donner à deux mains</strong> (ou main droite soutenue par la gauche) ;", "ne pas appeler un aîné par son prénom : on dit « papa », « maman », « tonton », « grand frère » ;", "ne pas couper la parole, attendre qu'on vous la donne ;", "offrir de l'eau ou de la nourriture au visiteur."]) +
        SV("Chez les Peuls du Nord, la retenue et la pudeur (le <em>pulaaku</em>) sont des valeurs essentielles."),
        "Saluer, s'incliner, recevoir à deux mains, ne pas couper la parole."],
      ["Le rôle de la politesse", UL(["maintenir la <strong>paix</strong> et l'harmonie ;", "montrer sa <strong>bonne éducation</strong> et honorer sa famille ;", "créer la <strong>confiance</strong> avec les étrangers ;", "transmettre les valeurs d'une génération à l'autre."]) +
        AT("Les règles varient selon les peuples : observer et demander, c'est déjà être poli."),
        "Un enfant poli honore toute sa famille."]
    ],
    rev: ["Politesse : règles de respect envers les autres.", "Gestes : saluer le premier, s'incliner, deux mains.", "Paroles : titres de respect, ne pas couper la parole.", "Rôle : paix, confiance, honneur de la famille."],
    exo: "<p>Décris trois gestes de politesse pratiqués dans ta culture et explique leur signification.</p>",
    q: [
      ["Devant un aîné, on salue…", "le premier", "le dernier", "jamais", "C'est une marque de respect."],
      ["Recevoir un objet d'un aîné se fait…", "à deux mains", "de la main gauche seule", "en le jetant", "Les deux mains montrent le respect."],
      ["Appeler un aîné par son prénom est…", "impoli", "recommandé", "obligatoire", "On utilise un titre : tonton, papa…"],
      ["La politesse sert à…", "maintenir l'harmonie", "créer des conflits", "imiter l'étranger", "Elle favorise la paix sociale."]
    ]
  });

  L("5e-cultures-droits", "5e", "cultures", 2, "Les droits des individus dans la société traditionnelle", {
    acc: "Protection, terre, héritage, parole : ce que la communauté garantit à chacun.",
    intro: "Dans la société traditionnelle, chaque personne bénéficie de droits que la communauté protège : être nourri et protégé, avoir une terre, hériter, être entendu. Ces droits dépendent souvent de l'âge, du sexe et du rang.",
    obj: ["citer les droits reconnus aux individus", "expliquer comment la communauté les garantit", "comparer avec les droits modernes"],
    sit: "Un orphelin de ton village a été recueilli par son oncle, qui lui a donné un champ. Ton camarade pense que c'est « de la charité ».",
    tache: "Montre qu'il s'agit d'un droit reconnu par la société traditionnelle.",
    p: [
      ["Les droits reconnus", TB(["Droit", "Exemple"], [["Droit à la protection", "l'enfant, l'orphelin, la veuve sont pris en charge par la famille élargie"], ["Droit à la terre", "chaque membre du lignage reçoit une parcelle à cultiver"], ["Droit à l'héritage", "les biens sont transmis selon les règles du lignage"], ["Droit à la parole", "chacun peut s'exprimer au conseil, selon son rang"], ["Droit à la justice", "le conflit est jugé par les aînés ou le chef"]]),
        "La communauté protège et partage."],
      ["Qui garantit ces droits ?", UL(["la <strong>famille élargie</strong> : oncles, tantes, grands-parents ;", "le <strong>chef de famille</strong> ou de lignage ;", "le <strong>chef traditionnel</strong> et son conseil de notables ;", "les <strong>coutumes</strong> transmises oralement."]),
        "La famille élargie et le chef garantissent les droits."],
      ["Tradition et loi moderne", "<p>Certaines règles traditionnelles excluaient les femmes de l'héritage de la terre. Aujourd'hui, la loi camerounaise reconnaît l'égalité de tous les enfants devant l'héritage et protège les droits de la femme et de l'enfant.</p>" +
        AT("Quand une coutume contredit la loi, c'est la loi qui s'applique."),
        "Garder les valeurs de solidarité, corriger les injustices."]
    ],
    rev: ["Droits : protection, terre, héritage, parole, justice.", "Garants : famille élargie, chef de lignage, chef traditionnel, coutumes.", "La loi moderne corrige les inégalités (femmes, enfants)."],
    exo: "<p>Cite deux droits traditionnels que tu juges positifs et un qui doit évoluer, en justifiant.</p>",
    q: [
      ["Qui recueille un orphelin dans la société traditionnelle ?", "la famille élargie", "personne", "un étranger", "La solidarité familiale protège l'enfant."],
      ["Le droit à la terre permet…", "de cultiver une parcelle", "de vendre le village", "d'éviter le travail", "Chaque membre reçoit de quoi vivre."],
      ["Un conflit entre familles est jugé par…", "les aînés ou le chef", "les enfants", "les visiteurs", "Ils rendent la justice traditionnelle."],
      ["Si une coutume contredit la loi, on applique…", "la loi", "la coutume", "rien", "La loi est au-dessus des coutumes."]
    ]
  });

  L("5e-cultures-devoirs", "5e", "cultures", 3, "Les devoirs des individus dans la société traditionnelle", {
    acc: "Pas de droits sans devoirs : respect, travail, solidarité.",
    intro: "En échange de la protection de la communauté, chaque individu a des devoirs : respecter les aînés, travailler, participer aux tâches communes, être solidaire. Ces devoirs assurent la survie et la cohésion du groupe.",
    obj: ["citer les devoirs des individus", "expliquer leur importance", "relier droits et devoirs"],
    sit: "Le chef du village convoque tous les jeunes pour débroussailler la route avant la saison des pluies. Ton voisin refuse : « Ce n'est pas mon travail. »",
    tache: "Explique-lui pourquoi ce travail est un devoir et ce qu'il risque en refusant.",
    p: [
      ["Les principaux devoirs", UL(["<strong>respecter</strong> les aînés, les parents, le chef et les règles ;", "<strong>travailler</strong> pour nourrir la famille (champ, pêche, élevage) ;", "participer aux <strong>travaux communautaires</strong> : routes, puits, case du chef ;", "être <strong>solidaire</strong> : aider aux funérailles, aux mariages, aux récoltes ;", "<strong>garder les secrets</strong> et participer aux rites ;", "<strong>transmettre</strong> les valeurs aux plus jeunes."]),
        "Respect, travail, solidarité, participation."],
      ["Pourquoi ces devoirs ?", "<p>Le groupe ne peut survivre que si chacun apporte sa part. Les travaux communautaires profitent à tous ; la solidarité garantit qu'on sera aidé à son tour.</p>" +
        SV("Le « travail en groupe » d'entraide, où les voisins cultivent ensemble le champ de chacun à tour de rôle, existe dans de nombreuses régions du Cameroun."),
        "Ce que je donne au groupe me revient."],
      ["Droits et devoirs sont liés", TB(["Droit", "Devoir correspondant"], [["être protégé", "protéger les plus faibles"], ["recevoir une terre", "la travailler et l'entretenir"], ["être entendu", "écouter les autres"], ["être aidé", "aider à son tour"]]) +
        AT("Celui qui refuse ses devoirs peut recevoir une sanction : amende, réprimande publique, mise à l'écart."),
        "Chaque droit a son devoir."]
    ],
    rev: ["Devoirs : respect, travail, travaux communautaires, solidarité, transmission.", "Ils assurent la survie du groupe.", "Droits et devoirs vont ensemble.", "Le refus des devoirs est sanctionné."],
    exo: "<p>Associe à chaque devoir un exemple vécu dans ta famille ou ton quartier.</p>",
    q: [
      ["Débroussailler la route du village est…", "un travail communautaire", "un loisir", "une punition", "Il profite à toute la communauté."],
      ["Aider aux funérailles d'un voisin relève de…", "la solidarité", "l'égoïsme", "la paresse", "On partage la peine."],
      ["Au droit d'être aidé correspond le devoir…", "d'aider à son tour", "de ne rien faire", "de partir", "La solidarité est réciproque."],
      ["Refuser ses devoirs peut entraîner…", "une sanction", "une récompense", "une fête", "La communauté sanctionne."]
    ]
  });

  /* ═══════════ LATIN ═══════════ */
  L("5e-latin-esse-infectum", "5e", "latin", 2, "Esse et ses composés aux temps de l'infectum de l'indicatif", {
    acc: "Sum, es, est… le verbe « être », pilier de la phrase latine.",
    intro: "Le verbe <em>esse</em> (être) est irrégulier et très fréquent. À l'indicatif, ses temps de l'<strong>infectum</strong> (action non achevée) sont le présent, l'imparfait et le futur. Ses composés se conjuguent comme lui.",
    obj: ["conjuguer esse au présent, à l'imparfait et au futur", "reconnaître ses composés", "traduire des phrases simples"],
    sit: "Dans une phrase latine, tu lis : « Romani in foro erant. » Tu reconnais « Romani » mais pas « erant ».",
    tache: "Identifie le temps et la personne de « erant », puis traduis la phrase.",
    p: [
      ["Les trois temps de l'infectum", TB(["Personne", "Présent", "Imparfait", "Futur"], [["1re sg", "sum (je suis)", "eram", "ero"], ["2e sg", "es", "eras", "eris"], ["3e sg", "est", "erat", "erit"], ["1re pl", "sumus", "eramus", "erimus"], ["2e pl", "estis", "eratis", "eritis"], ["3e pl", "sunt", "erant", "erunt"]]) +
        EX("Romani in foro <u>erant</u> : les Romains <strong>étaient</strong> sur le forum (imparfait, 3e pers. pl.)."),
        "Imparfait en er-a-, futur en er-i- (sauf ero, erunt)."],
      ["Les composés de esse", TB(["Composé", "Sens", "Exemple"], [["adsum", "être présent", "adsum : présent !"], ["absum", "être absent", "abest : il est absent"], ["desum", "manquer", "deest : il manque"], ["praesum", "être à la tête de", "praeest : il commande"], ["prosum", "être utile", "prodest : il est utile (prod- devant voyelle)"], ["possum", "pouvoir", "possum, potes, potest…"]]),
        "Préfixe + esse : on conjugue esse."],
      ["Traduire avec esse", UL(["<em>esse</em> relie le sujet à un attribut au <strong>nominatif</strong> : <em>Rosa pulchra est</em> = la rose est belle.", "Il peut signifier « il y a » : <em>Est puella in via</em> = il y a une jeune fille sur la route.", "Le verbe est souvent placé à la <strong>fin</strong> de la phrase latine."]) +
        AS("Traduis d'abord le verbe (temps, personne), puis cherche le sujet au nominatif."),
        "Attribut au nominatif ; verbe souvent en fin de phrase."]
    ],
    rev: ["Présent : sum, es, est, sumus, estis, sunt.", "Imparfait : eram, eras, erat, eramus, eratis, erant.", "Futur : ero, eris, erit, erimus, eritis, erunt.", "Composés : adsum, absum, desum, praesum, prosum, possum."],
    exo: "<p>Traduis : 1. Magister in schola est. 2. Discipuli aberant. 3. Cras in agro erimus. <em>(Le maître est à l'école. Les élèves étaient absents. Demain nous serons au champ.)</em></p>",
    q: [
      ["« erant » est à…", "l'imparfait, 3e pers. pl.", "au présent, 3e pers. pl.", "au futur, 1re pers. sg.", "er-a-nt : imparfait, ils étaient."],
      ["Futur de esse, 1re pers. sg. :", "ero", "eram", "sum", "Ero = je serai."],
      ["« adsum » signifie…", "je suis présent", "je suis absent", "je peux", "Ad- + sum : être auprès."],
      ["L'attribut du sujet avec esse est au…", "nominatif", "accusatif", "génitif", "Il s'accorde avec le sujet."]
    ]
  });

  L("5e-latin-divinites", "5e", "latin", 3, "Les divinités romaines", {
    acc: "Jupiter lance la foudre, Neptune soulève la mer : les dieux de Rome.",
    intro: "Les Romains étaient polythéistes : ils honoraient de nombreux dieux, chacun responsable d'un domaine de la vie. Beaucoup de ces dieux correspondent à des dieux grecs.",
    obj: ["nommer les principales divinités romaines", "associer chaque dieu à son domaine et à son attribut", "retrouver ces noms dans notre vocabulaire"],
    sit: "En regardant le ciel, ton professeur montre les planètes Mars, Vénus, Jupiter et Mercure et dit qu'elles portent des noms de dieux romains.",
    tache: "Retrouve le domaine de chacun de ces dieux.",
    p: [
      ["Les grands dieux", TB(["Dieu romain", "Domaine", "Attribut", "Équivalent grec"], [["Jupiter", "roi des dieux, ciel", "foudre, aigle", "Zeus"], ["Junon", "mariage, épouse de Jupiter", "paon", "Héra"], ["Neptune", "mer", "trident", "Poséidon"], ["Mars", "guerre", "lance, casque", "Arès"], ["Vénus", "amour, beauté", "colombe", "Aphrodite"], ["Minerve", "sagesse, artisans", "chouette", "Athéna"], ["Mercure", "messager, commerce", "sandales ailées", "Hermès"], ["Vulcain", "feu, forge", "marteau", "Héphaïstos"]]),
        "Chaque dieu a un domaine et un attribut."],
      ["Le culte des dieux", UL(["les Romains offraient des <strong>sacrifices</strong> et des prières dans les <strong>temples</strong> ;", "chaque maison honorait ses dieux protecteurs, les <strong>Lares</strong> et les <strong>Pénates</strong> ;", "<strong>Vesta</strong> protégeait le foyer ; ses prêtresses, les vestales, gardaient un feu toujours allumé."]),
        "Temples publics et dieux de la maison."],
      ["Les dieux dans notre langue", UL(["<strong>martial</strong> (art martial) vient de Mars ;", "<strong>volcan</strong> vient de Vulcain ;", "<strong>céréale</strong> vient de Cérès, déesse des moissons ;", "<strong>mercredi</strong> = jour de Mercure ; <strong>mardi</strong> = jour de Mars ; <strong>jeudi</strong> = jour de Jupiter ; <strong>vendredi</strong> = jour de Vénus."]) +
        SV("Le mois de mars porte le nom du dieu Mars : c'était le début de la saison des campagnes militaires."),
        "Les dieux romains vivent encore dans nos mots."]
    ],
    rev: ["Jupiter : roi des dieux, foudre.", "Neptune : mer, trident ; Mars : guerre ; Vénus : amour.", "Minerve : sagesse ; Mercure : messager ; Vulcain : forge.", "Mots dérivés : martial, volcan, céréale, mardi, mercredi."],
    exo: "<p>Relie : trident, foudre, chouette, marteau → Minerve, Vulcain, Neptune, Jupiter. <em>(trident-Neptune ; foudre-Jupiter ; chouette-Minerve ; marteau-Vulcain)</em></p>",
    q: [
      ["Le dieu romain de la mer est…", "Neptune", "Mars", "Vulcain", "Son attribut est le trident."],
      ["Le mot « volcan » vient de…", "Vulcain", "Vénus", "Junon", "Dieu du feu et de la forge."],
      ["Jupiter correspond au dieu grec…", "Zeus", "Arès", "Hermès", "Tous deux sont rois des dieux."],
      ["« Mardi » est le jour de…", "Mars", "Mercure", "Minerve", "Martis dies."]
    ]
  });

  L("5e-latin-cas-fonctions", "5e", "latin", 4, "Les cas et les fonctions en latin", {
    acc: "En latin, c'est la terminaison qui dit qui fait quoi.",
    intro: "En français, l'ordre des mots indique leur fonction. En latin, c'est la terminaison du nom, appelée <strong>cas</strong>, qui indique sa fonction. Le latin a six cas.",
    obj: ["nommer les six cas latins", "associer chaque cas à ses fonctions", "comprendre pourquoi l'ordre des mots est libre"],
    sit: "Tu lis deux phrases : « Puella rosam amat » et « Rosam puella amat ». Ton camarade croit qu'elles ont des sens opposés.",
    tache: "Montre, grâce aux cas, que les deux phrases veulent dire la même chose.",
    p: [
      ["Six cas", TB(["Cas", "Fonction principale", "Exemple (rosa)"], [["Nominatif", "sujet, attribut du sujet", "rosa"], ["Vocatif", "apostrophe (on appelle)", "rosa !"], ["Accusatif", "COD, direction", "rosam"], ["Génitif", "complément du nom", "rosae (de la rose)"], ["Datif", "complément d'attribution (à qui ?)", "rosae (à la rose)"], ["Ablatif", "compléments circonstanciels (moyen, manière, lieu, temps)", "rosa (avec la rose)"]]),
        "Nominatif sujet, accusatif COD, génitif complément du nom."],
      ["L'ordre des mots", EX("Puella rosam amat = Rosam puella amat = La jeune fille aime la rose.<br><em>puella</em> au nominatif est le sujet ; <em>rosam</em> à l'accusatif est le COD.") +
        "<p>L'ordre le plus fréquent est : sujet – compléments – verbe.</p>",
        "La terminaison, pas la place, indique la fonction."],
      ["Méthode d'analyse", UL(["repérer le <strong>verbe</strong> (souvent à la fin) ;", "chercher le <strong>sujet</strong> au nominatif, accordé avec le verbe ;", "chercher le <strong>COD</strong> à l'accusatif ;", "identifier les autres cas et leurs fonctions."]) +
        AT("Une même terminaison peut correspondre à plusieurs cas (rosae : génitif ou datif singulier, nominatif pluriel) : c'est le sens qui tranche."),
        "Verbe, sujet, COD, puis le reste."]
    ],
    rev: ["Six cas : nominatif, vocatif, accusatif, génitif, datif, ablatif.", "Nominatif = sujet ; accusatif = COD ; génitif = complément du nom ; datif = attribution ; ablatif = circonstances.", "L'ordre des mots est libre.", "Méthode : verbe → sujet → COD."],
    exo: "<p>Donne la fonction des mots soulignés : <u>Agricola</u> <u>terram</u> arat. Filia <u>reginae</u> cantat. <em>(sujet nominatif ; COD accusatif ; complément du nom génitif)</em></p>",
    q: [
      ["Le sujet est au…", "nominatif", "accusatif", "datif", "Nominatif = cas du sujet."],
      ["Le COD est à…", "l'accusatif", "l'ablatif", "au vocatif", "Rosam est COD."],
      ["Le complément du nom est au…", "génitif", "nominatif", "datif", "Rosae = de la rose."],
      ["En latin, la fonction est indiquée par…", "la terminaison", "la place du mot", "la majuscule", "C'est le cas."]
    ]
  });

  /* ═══════════ SCIENCES ═══════════ */
  L("5e-sciences-espace-vital", "5e", "sciences", 1, "L'influence de l'espace vital sur la production animale", {
    acc: "Trop de poulets dans un petit poulailler : moins d'œufs, plus de maladies.",
    intro: "Chaque animal d'élevage a besoin d'un espace suffisant pour se déplacer, se nourrir et se reposer : c'est son espace vital. Quand il manque d'espace, sa croissance et sa production diminuent.",
    obj: ["définir l'espace vital", "expliquer les effets du surpeuplement", "calculer une densité d'élevage"],
    sit: "Ta tante a mis 150 poussins dans un poulailler de 10 m². Au bout de trois semaines, certains se piquent, d'autres sont malades et maigres.",
    tache: "Explique la cause du problème et calcule la surface qu'il faudrait.",
    p: [
      ["L'espace vital", D("Espace vital", "Surface minimale dont un animal a besoin pour vivre normalement : se déplacer, manger, boire, se reposer.") +
        TB(["Animal", "Densité conseillée (ordre de grandeur)"], [["Poulets de chair", "environ 10 par m²"], ["Poules pondeuses au sol", "environ 4 à 6 par m²"], ["Lapins", "une cage d'environ 0,5 m² par lapin adulte"], ["Porc à l'engrais", "environ 1 m² par porc"]]),
        "Chaque espèce a son espace minimal."],
      ["Les effets du surpeuplement", UL(["<strong>compétition</strong> pour la nourriture et l'eau : les plus faibles maigrissent ;", "<strong>stress</strong> et agressivité (picage chez les volailles) ;", "propagation rapide des <strong>maladies</strong> ;", "accumulation de déchets, odeurs, chaleur ;", "<strong>baisse de la production</strong> (croissance, œufs, lait)."]),
        "Trop d'animaux = moins de production."],
      ["Calculer une densité", "<p class='formule'>densité = nombre d'animaux ÷ surface (animaux/m²)</p>" +
        EX("150 poussins sur 10 m² = 15 par m² : trop. Pour 10 par m², il faut 150 ÷ 10 = <strong>15 m²</strong>.") +
        AS("Un bon poulailler est aussi aéré, propre et protégé du soleil direct."),
        "Surface nécessaire = nombre d'animaux ÷ densité conseillée."]
    ],
    rev: ["Espace vital : surface minimale pour vivre normalement.", "Surpeuplement : compétition, stress, maladies, baisse de production.", "Densité = animaux ÷ surface.", "Surface nécessaire = animaux ÷ densité conseillée."],
    exo: "<p>Un éleveur veut 300 poulets de chair à 10 par m². Quelle surface lui faut-il ? <em>(30 m²)</em></p>",
    q: [
      ["Densité de 80 poulets sur 10 m² :", "8 par m²", "80 par m²", "18 par m²", "80 ÷ 10 = 8."],
      ["Un effet du surpeuplement :", "la propagation des maladies", "une meilleure croissance", "plus d'œufs", "Les animaux se contaminent."],
      ["L'espace vital est…", "la surface minimale nécessaire à l'animal", "la taille de la ferme", "la quantité de nourriture", "C'est l'espace pour vivre normalement."],
      ["Pour 200 poulets à 10 par m², il faut…", "20 m²", "2 000 m²", "10 m²", "200 ÷ 10 = 20."]
    ]
  });

  L("5e-sciences-competition", "5e", "sciences", 2, "La compétition des animaux pour les ressources", {
    acc: "Nourriture, partenaire, territoire : les animaux se disputent ce qui est rare.",
    intro: "Quand des animaux partagent un même espace, ils entrent en compétition pour les ressources limitées : la nourriture, l'eau, les partenaires sexuels et le territoire. Cette compétition influence la production en élevage.",
    obj: ["définir la compétition", "distinguer compétition alimentaire, sexuelle et territoriale", "proposer des solutions en élevage"],
    sit: "Dans la porcherie de ton oncle, les gros porcs mangent la ration des petits, qui grandissent mal.",
    tache: "Identifie le type de compétition et propose deux solutions.",
    p: [
      ["La compétition", D("Compétition", "Relation entre des êtres vivants qui recherchent une même ressource présente en quantité insuffisante.") +
        UL(["entre animaux de la <strong>même espèce</strong> (deux coqs) ;", "entre animaux d'<strong>espèces différentes</strong> (chèvres et moutons sur un même pâturage)."]),
        "Ressource rare = compétition."],
      ["Les types de compétition", TB(["Type", "Exemple"], [["Alimentaire", "les gros porcs écartent les petits de la mangeoire"], ["Pour l'eau", "le bétail se bouscule au point d'eau en saison sèche"], ["Sexuelle", "deux coqs se battent pour les poules"], ["Territoriale", "un bouc chasse les autres de son espace"]]),
        "Nourriture, eau, partenaire, territoire."],
      ["Réduire la compétition en élevage", UL(["prévoir assez de <strong>mangeoires et d'abreuvoirs</strong> ;", "<strong>séparer</strong> les animaux par taille et par âge ;", "limiter le nombre de <strong>mâles</strong> (un coq pour une dizaine de poules) ;", "respecter l'<strong>espace vital</strong>."]) +
        SV("Dans la nature, la compétition élimine les plus faibles ; en élevage, l'éleveur organise le partage pour que tous produisent."),
        "Bien organiser l'élevage réduit les conflits."]
    ],
    rev: ["Compétition : recherche d'une ressource rare.", "Types : alimentaire, eau, sexuelle, territoriale.", "Solutions : mangeoires suffisantes, tri par taille, peu de mâles, espace vital."],
    exo: "<p>Pourquoi met-on rarement deux coqs adultes dans le même poulailler ? Quel type de compétition évite-t-on ?</p>",
    q: [
      ["Deux coqs qui se battent pour les poules : compétition…", "sexuelle", "alimentaire", "pour l'eau", "Ils se disputent les partenaires."],
      ["Pour réduire la compétition alimentaire, on…", "ajoute des mangeoires", "supprime l'eau", "ajoute des animaux", "Chacun accède à la nourriture."],
      ["La compétition apparaît quand une ressource est…", "insuffisante", "abondante", "inutile", "On se dispute ce qui manque."],
      ["Séparer les porcs par taille évite que…", "les gros privent les petits", "les petits grossissent", "les porcs dorment", "Les plus forts dominent la mangeoire."]
    ]
  });

  L("5e-sciences-reproduction-poule", "5e", "sciences", 3, "La reproduction sexuée chez la poule", {
    acc: "Du coq et de la poule à l'œuf, puis au poussin en 21 jours.",
    intro: "La poule se reproduit de façon sexuée : un mâle (le coq) et une femelle (la poule) interviennent. La fécondation est interne et l'embryon se développe dans un œuf couvé.",
    obj: ["décrire l'accouplement et la fécondation chez la poule", "nommer les parties d'un œuf", "expliquer l'incubation"],
    sit: "Ta grand-mère garde les œufs d'une poule sans coq dans la cour. Elle s'étonne qu'aucun poussin n'éclose malgré la couvaison.",
    tache: "Explique pourquoi ces œufs ne donnent pas de poussins.",
    p: [
      ["Accouplement et fécondation", UL(["Le coq produit des <strong>spermatozoïdes</strong>, la poule des <strong>ovules</strong> (le jaune).", "Lors de l'accouplement, le coq dépose ses spermatozoïdes dans le cloaque de la poule.", "La <strong>fécondation est interne</strong> : un spermatozoïde s'unit à l'ovule dans l'oviducte et forme une cellule-œuf."]) +
        AT("Une poule pond même sans coq, mais ces œufs ne sont pas fécondés : ils ne donnent jamais de poussin."),
        "Sans coq, pas de fécondation, pas de poussin."],
      ["L'œuf", TB(["Partie", "Rôle"], [["Coquille", "protège, laisse passer l'air par des pores"], ["Membranes coquillières", "protègent contre les microbes"], ["Chambre à air", "réserve d'air pour le poussin"], ["Blanc (albumen)", "réserve d'eau et de protéines, amortit les chocs"], ["Jaune (vitellus)", "réserve de nourriture de l'embryon"], ["Germe (disque germinatif)", "donne l'embryon s'il est fécondé"], ["Chalazes", "maintiennent le jaune au centre"]]),
        "Le jaune nourrit, le germe donne l'embryon."],
      ["L'incubation", "<p>La poule <strong>couve</strong> ses œufs pendant <strong>21 jours</strong> à environ 37-38 °C en les retournant régulièrement. L'embryon se développe en utilisant les réserves de l'œuf, puis le poussin casse la coquille : c'est l'<strong>éclosion</strong>.</p>" +
        SV("Les couveuses électriques des fermes avicoles reproduisent la chaleur et l'humidité de la couvaison."),
        "21 jours de couvaison à environ 38 °C."]
    ],
    rev: ["Reproduction sexuée : coq (spermatozoïdes) + poule (ovule).", "Fécondation interne.", "Œuf : coquille, chambre à air, blanc, jaune, germe.", "Incubation : 21 jours à environ 38 °C, puis éclosion."],
    exo: "<p>Range dans l'ordre : éclosion, accouplement, ponte, fécondation, couvaison. <em>(accouplement, fécondation, ponte, couvaison, éclosion)</em></p>",
    q: [
      ["La durée de couvaison d'un œuf de poule est d'environ…", "21 jours", "9 jours", "3 mois", "Trois semaines."],
      ["Chez la poule, la fécondation est…", "interne", "externe", "inutile", "Elle a lieu dans l'oviducte."],
      ["La réserve de nourriture de l'embryon est…", "le jaune", "la coquille", "la chambre à air", "Le vitellus nourrit l'embryon."],
      ["Un œuf pondu sans coq…", "ne donne pas de poussin", "donne un poussin mâle", "éclot plus vite", "Il n'est pas fécondé."]
    ]
  });

  /* ═══════════ EPS ═══════════ */
  L("5e-eps-piste", "5e", "eps", 2, "La piste d'athlétisme : marquage et signalisations", {
    acc: "Couloirs, lignes, départs décalés : lire la piste avant de courir.",
    intro: "Une piste d'athlétisme est couverte de lignes et de repères. Chacun a une fonction précise : séparer les couloirs, indiquer les départs, les zones de passage du relais, l'arrivée. Les connaître évite disqualifications et accidents.",
    obj: ["décrire une piste réglementaire", "lire les principaux marquages", "expliquer le départ décalé"],
    sit: "Lors du cross du collège, un coureur du 200 m s'étonne de ne pas partir sur la même ligne que les autres.",
    tache: "Explique-lui pourquoi les départs sont décalés en virage.",
    p: [
      ["La piste réglementaire", UL(["longueur : <strong>400 m</strong> à la corde (couloir 1) ;", "deux lignes droites et deux virages ;", "<strong>6 à 8 couloirs</strong> d'environ <strong>1,22 m</strong> de large ;", "on court dans le <strong>sens inverse des aiguilles d'une montre</strong> (la corde à gauche)."]),
        "400 m, 8 couloirs, corde à gauche."],
      ["Les marquages", TB(["Marquage", "Rôle"], [["Lignes de couloir", "séparent les couloirs"], ["Ligne d'arrivée", "commune à toutes les courses, devant la tribune"], ["Lignes de départ", "différentes selon la distance"], ["Zones de transmission", "espace où l'on passe le témoin du relais"], ["Repères des haies", "emplacement des haies"]]),
        "Chaque ligne a une fonction."],
      ["Le départ décalé", "<p>Dans un virage, un couloir extérieur est plus long qu'un couloir intérieur. Pour que tous les coureurs parcourent la même distance, on <strong>décale les départs</strong> : plus le couloir est extérieur, plus le départ est avancé.</p>" +
        AT("Marcher ou empiéter sur la ligne de son couloir pendant une course en couloirs peut entraîner une disqualification."),
        "Le décalage compense la longueur des virages."]
    ],
    rev: ["Piste de 400 m, 6 à 8 couloirs de 1,22 m.", "Course dans le sens inverse des aiguilles d'une montre.", "Ligne d'arrivée commune ; départs selon la distance.", "Départs décalés en virage pour égaliser les distances."],
    exo: "<p>Combien de tours de piste de 400 m fait-on pour courir 1 200 m ? et 3 000 m ? <em>(3 ; 7,5)</em></p>",
    q: [
      ["Une piste standard mesure…", "400 m", "100 m", "1 000 m", "À la corde, couloir 1."],
      ["Pourquoi décale-t-on les départs en virage ?", "pour que tous courent la même distance", "pour faire joli", "pour gêner les coureurs", "Les couloirs extérieurs sont plus longs."],
      ["On court sur la piste…", "dans le sens inverse des aiguilles d'une montre", "dans les deux sens", "dans le sens des aiguilles d'une montre", "La corde est à gauche."],
      ["La zone où l'on passe le témoin s'appelle…", "zone de transmission", "ligne d'arrivée", "corde", "Elle est réservée au relais."]
    ]
  });

  L("5e-eps-locomotion", "5e", "eps", 3, "Les activités de locomotion", {
    acc: "Se déplacer d'un point à un autre : la locomotion humaine.",
    intro: "La locomotion désigne l'ensemble des moyens qu'a le corps pour se déplacer : marcher, courir, sauter, ramper, grimper, nager. En athlétisme, on étudie surtout la marche, la course et le saut.",
    obj: ["définir la locomotion", "citer les formes de locomotion", "identifier les qualités physiques sollicitées"],
    sit: "Un camarade pense que l'EPS ne sert qu'à courir. Le professeur lui répond que l'on travaille « la locomotion ».",
    tache: "Explique ce qu'est la locomotion et cite les qualités physiques qu'elle développe.",
    p: [
      ["Définition", D("La locomotion", "Ensemble des mouvements qui permettent à un être vivant de se déplacer d'un endroit à un autre.") +
        UL(["<strong>terrestre</strong> : marcher, courir, sauter, ramper, grimper ;", "<strong>aquatique</strong> : nager."]),
        "Locomotion = se déplacer."],
      ["Les activités de locomotion en athlétisme", TB(["Activité", "Caractéristique"], [["Marche", "un appui permanent au sol"], ["Course", "alternance appui et suspension"], ["Saut", "impulsion, suspension, réception"]]),
        "Marche, course, saut."],
      ["Les qualités physiques", UL(["<strong>vitesse</strong> : se déplacer vite (sprint) ;", "<strong>endurance</strong> : tenir longtemps (course de fond) ;", "<strong>force</strong> : impulsion des sauts ;", "<strong>souplesse</strong> et <strong>coordination</strong> : enchaîner les gestes."]) +
        AS("Une bonne locomotion commence par une bonne posture : tête droite, regard loin, bras actifs."),
        "Vitesse, endurance, force, souplesse, coordination."]
    ],
    rev: ["Locomotion : se déplacer d'un endroit à un autre.", "Terrestre ou aquatique.", "En athlétisme : marche, course, saut.", "Qualités : vitesse, endurance, force, souplesse, coordination."],
    exo: "<p>Pour chaque épreuve, cite la qualité physique principale : 100 m, 1 500 m, saut en hauteur. <em>(vitesse ; endurance ; force/détente)</em></p>",
    q: [
      ["La locomotion est…", "l'action de se déplacer", "l'action de manger", "un sport collectif", "Loco = lieu, motion = mouvement."],
      ["Le 100 m sollicite surtout…", "la vitesse", "l'endurance", "la souplesse", "C'est un sprint."],
      ["Nager est une locomotion…", "aquatique", "terrestre", "aérienne", "Elle se fait dans l'eau."],
      ["Courir longtemps demande…", "de l'endurance", "de la force maximale", "de la souplesse seulement", "L'endurance permet de durer."]
    ]
  });

  L("5e-eps-appuis-marche", "5e", "eps", 4, "Les appuis fondamentaux : la marche", {
    acc: "Talon, plante, pointe : le déroulé du pied dans la marche.",
    intro: "La marche est le déplacement de base. Bien marcher, c'est poser correctement les pieds, garder une bonne posture et coordonner bras et jambes. Ces appuis préparent la course et la marche athlétique.",
    obj: ["décrire le déroulé du pied", "identifier les phases de la marche", "corriger sa posture"],
    sit: "Au cours d'EPS, le professeur fait remarquer à Ateba qu'il marche « en traînant les pieds et les épaules en avant ».",
    tache: "Décris à Ateba la bonne technique de marche.",
    p: [
      ["Le déroulé du pied", "<p>À chaque pas, le pied se pose et se déroule :</p>" + UL(["attaque par le <strong>talon</strong> ;", "déroulé sur la <strong>plante</strong> du pied ;", "poussée par la <strong>pointe</strong> (les orteils)."]),
        "Talon, plante, pointe."],
      ["Les phases de la marche", TB(["Phase", "Description"], [["Simple appui", "un seul pied au sol, l'autre jambe avance"], ["Double appui", "les deux pieds touchent le sol un court instant"]]) +
        "<p>Il n'y a <strong>jamais de suspension</strong> : c'est ce qui distingue la marche de la course.</p>",
        "Simple appui, double appui, jamais de suspension."],
      ["La bonne posture", UL(["tête droite, regard loin devant ;", "épaules relâchées, dos droit ;", "bras fléchis qui balancent en opposition avec les jambes (bras gauche avec jambe droite) ;", "pas réguliers, ni trop longs ni trop courts."]) +
        AT("Traîner les pieds use les chaussures et fait trébucher."),
        "Bras et jambes en opposition."]
    ],
    rev: ["Déroulé du pied : talon, plante, pointe.", "Phases : simple appui et double appui.", "Jamais de suspension dans la marche.", "Posture : tête droite, bras en opposition."],
    exo: "<p>Marche 20 m en observant tes appuis, puis écris en deux phrases ce que tu as corrigé.</p>",
    q: [
      ["Dans la marche, le pied attaque le sol par…", "le talon", "la pointe", "le côté", "Puis il se déroule."],
      ["La phase où les deux pieds sont au sol s'appelle…", "le double appui", "la suspension", "l'impulsion", "Elle existe seulement dans la marche."],
      ["En marchant, le bras gauche avance avec…", "la jambe droite", "la jambe gauche", "les deux jambes", "Bras et jambes sont en opposition."],
      ["La marche n'a jamais de…", "phase de suspension", "phase d'appui", "déroulé du pied", "Un pied reste au sol."]
    ]
  });

  /* ═══════════ ARTS ═══════════ */
  L("5e-arts-sceniques", "5e", "arts", 3, "Présentation des arts scéniques", {
    acc: "Théâtre, danse, conte, mime : des arts qui se vivent sur scène.",
    intro: "Les arts scéniques (ou arts du spectacle) sont les arts présentés en direct devant un public. Ils mêlent le corps, la voix, le mouvement et souvent la musique.",
    obj: ["définir les arts scéniques", "citer leurs principales formes", "connaître le vocabulaire de la scène"],
    sit: "Ta classe doit présenter un sketch sur la propreté à la journée portes ouvertes. Personne ne sait qui fait quoi.",
    tache: "Répartis les rôles du spectacle en utilisant le vocabulaire de la leçon.",
    p: [
      ["Définition et formes", D("Les arts scéniques", "Arts qui se donnent en spectacle vivant, sur une scène, devant un public.") +
        TB(["Forme", "Moyen d'expression"], [["Théâtre", "la parole et le jeu des acteurs"], ["Danse", "le mouvement du corps en rythme"], ["Conte", "le récit oral d'un conteur"], ["Mime", "les gestes sans paroles"], ["Marionnettes", "des personnages manipulés"]]),
        "Théâtre, danse, conte, mime, marionnettes."],
      ["Le vocabulaire de la scène", TB(["Mot", "Sens"], [["Scène", "espace où l'on joue"], ["Coulisses", "espace caché derrière la scène"], ["Comédien, acteur", "personne qui joue un rôle"], ["Metteur en scène", "dirige les acteurs et organise le spectacle"], ["Décor", "ce qui représente le lieu de l'action"], ["Costume", "vêtement du personnage"], ["Public, spectateurs", "ceux qui regardent"]]),
        "Le metteur en scène dirige, le comédien joue."],
      ["Les arts scéniques au Cameroun", "<p>Les contes au clair de lune, les danses traditionnelles (bikutsi, ben skin, danse des masques), le théâtre scolaire et les festivals de théâtre font vivre les arts scéniques.</p>" +
        AS("Sur scène : parle fort, articule, ne tourne pas le dos au public."),
        "Voix claire, corps expressif, face au public."]
    ],
    rev: ["Arts scéniques : spectacle vivant devant un public.", "Formes : théâtre, danse, conte, mime, marionnettes.", "Vocabulaire : scène, coulisses, comédien, metteur en scène, décor, costume.", "Parler fort, face au public."],
    exo: "<p>Pour le sketch de la situation, nomme le metteur en scène, trois comédiens, le responsable du décor et celui des costumes, et donne une tâche à chacun.</p>",
    q: [
      ["Celui qui dirige les acteurs est…", "le metteur en scène", "le spectateur", "le costumier", "Il organise le spectacle."],
      ["Le mime s'exprime par…", "des gestes sans paroles", "des chants", "des dessins", "Il ne parle pas."],
      ["L'espace caché derrière la scène s'appelle…", "les coulisses", "le décor", "la salle", "Les acteurs y attendent."],
      ["Lequel est un art scénique ?", "le conte", "la sculpture", "la poterie", "Il se raconte devant un public."]
    ]
  });

  L("5e-arts-objets-domestiques", "5e", "arts", 5, "Dessiner les objets domestiques usuels", {
    acc: "Une marmite, une calebasse, un tabouret : des formes simples à observer.",
    intro: "Le dessin d'observation commence par des objets familiers de la maison. Chaque objet peut se ramener à des formes géométriques simples, que l'on affine ensuite.",
    obj: ["observer un objet avant de le dessiner", "décomposer un objet en formes simples", "rendre le volume par les ombres"],
    sit: "Le professeur pose sur la table une marmite, une cuillère en bois et un seau. Tu dois les dessiner en 30 minutes.",
    tache: "Décris les étapes que tu vas suivre pour réussir ton dessin.",
    p: [
      ["Observer", UL(["regarder l'objet sous plusieurs angles ;", "comparer la hauteur et la largeur (proportions) ;", "repérer d'où vient la lumière."]) +
        AS("Tends le bras, crayon à la verticale, et ferme un œil pour mesurer les proportions."),
        "Bien observer, c'est déjà dessiner."],
      ["Décomposer en formes simples", TB(["Objet", "Formes de base"], [["Marmite", "ellipse (ouverture) + demi-cercle (fond) + rectangles (anses)"], ["Seau", "trapèze + deux ellipses"], ["Calebasse", "cercles superposés"], ["Tabouret", "ellipse (assise) + rectangles (pieds)"]]) +
        AT("Une ouverture ronde vue de côté devient une <strong>ellipse</strong>, pas un cercle."),
        "Tout objet se ramène à des formes géométriques."],
      ["Rendre le volume", UL(["esquisser légèrement les formes de base ;", "préciser les contours ;", "ombrer le côté opposé à la lumière par des hachures ou un estompage ;", "ajouter l'<strong>ombre portée</strong> sur la table."]),
        "Les ombres donnent le volume."]
    ],
    rev: ["Observer : angles, proportions, lumière.", "Décomposer en formes simples (ellipse, rectangle, cercle).", "Une ouverture ronde vue de côté = ellipse.", "Ombres propres et ombre portée donnent le volume."],
    exo: "<p>Dessine une tasse en trois étapes : formes de base, contours, ombres.</p>",
    q: [
      ["L'ouverture d'une marmite vue de côté se dessine comme…", "une ellipse", "un carré", "un triangle", "Le cercle vu en perspective devient une ellipse."],
      ["La première étape d'un dessin d'observation est…", "observer", "colorier", "repasser au feutre", "On regarde avant de tracer."],
      ["L'ombre projetée sur la table s'appelle…", "l'ombre portée", "l'ombre propre", "le contour", "Elle est portée par l'objet."],
      ["On ombre le côté…", "opposé à la lumière", "éclairé", "qu'on veut", "La lumière n'y arrive pas."]
    ]
  });

  L("5e-arts-paysage", "5e", "arts", 7, "Dessiner un paysage", {
    acc: "Premier plan, arrière-plan, ligne d'horizon : construire la profondeur.",
    intro: "Un paysage représente un espace naturel ou habité : collines, champs, rivière, village. Pour donner l'impression de profondeur, on organise le dessin en plans et on applique quelques règles de perspective.",
    obj: ["situer la ligne d'horizon", "organiser un paysage en plans", "rendre la profondeur"],
    sit: "Depuis la cour du collège, on voit les champs, des cases au loin et les collines à l'horizon. Le professeur demande de dessiner ce paysage.",
    tache: "Organise ton dessin en trois plans et explique comment tu montres la distance.",
    p: [
      ["La ligne d'horizon", D("Ligne d'horizon", "Ligne imaginaire où le ciel semble toucher la terre ; elle est à la hauteur des yeux de celui qui regarde.") +
        "<p>Placée bas, elle donne beaucoup de ciel ; placée haut, beaucoup de terre.</p>",
        "L'horizon est à la hauteur de nos yeux."],
      ["Les plans", TB(["Plan", "Position", "Caractéristiques"], [["Premier plan", "en bas, le plus proche", "grands éléments, détails nets, couleurs vives"], ["Second plan", "au milieu", "éléments moyens"], ["Arrière-plan", "en haut, près de l'horizon", "petits éléments, flous, couleurs pâles et bleutées"]]),
        "Près = grand et net ; loin = petit et pâle."],
      ["Rendre la profondeur", UL(["<strong>diminuer la taille</strong> des objets qui s'éloignent (arbres, cases) ;", "faire <strong>converger</strong> les routes et rivières vers l'horizon ;", "<strong>chevaucher</strong> les éléments : ce qui est devant cache ce qui est derrière ;", "<strong>pâlir</strong> les couleurs au loin (perspective atmosphérique)."]),
        "Taille, convergence, chevauchement, couleurs."]
    ],
    rev: ["Ligne d'horizon : hauteur des yeux.", "Trois plans : premier plan, second plan, arrière-plan.", "Au loin : plus petit, plus pâle, moins détaillé.", "Routes qui convergent vers l'horizon."],
    exo: "<p>Dessine une route qui part du premier plan et rejoint l'horizon, avec trois arbres de tailles décroissantes.</p>",
    q: [
      ["La ligne d'horizon est placée…", "à la hauteur des yeux", "toujours en haut de la feuille", "en bas obligatoirement", "Elle dépend du point de vue."],
      ["Un arbre lointain se dessine…", "plus petit", "plus grand", "de la même taille", "La taille diminue avec la distance."],
      ["Au premier plan, les détails sont…", "nets", "flous", "absents", "C'est la partie la plus proche."],
      ["Une route vue en perspective…", "se rétrécit vers l'horizon", "s'élargit au loin", "reste de même largeur", "Ses bords convergent."]
    ]
  });

  /* ═══════════ TRAVAIL MANUEL ═══════════ */
  L("5e-tm-vocabulaire-arts", "5e", "tm", 2, "Le vocabulaire spécifique aux arts plastiques", {
    acc: "Couleur primaire, complémentaire, texture, composition : les mots de l'atelier.",
    intro: "Pour décrire un dessin ou une peinture, il faut des mots précis. Le vocabulaire des arts plastiques porte sur la ligne, la forme, la couleur, la texture et la composition.",
    obj: ["employer le vocabulaire de la ligne et de la forme", "distinguer couleurs primaires, secondaires et complémentaires", "décrire une composition"],
    sit: "Pour décorer la salle de classe, ton équipe doit choisir des couleurs qui « ressortent bien » sur un fond bleu.",
    tache: "Utilise la notion de couleur complémentaire pour proposer la bonne couleur.",
    p: [
      ["Ligne et forme", TB(["Mot", "Sens"], [["Ligne", "trait continu : droite, courbe, brisée, ondulée"], ["Forme", "surface délimitée par un contour : géométrique ou libre"], ["Contour", "limite d'une forme"], ["Volume", "impression d'épaisseur (3 dimensions)"], ["Texture", "aspect de la surface : lisse, rugueux, granuleux"]]),
        "Ligne, forme, volume, texture."],
      ["Les couleurs", UL(["<strong>primaires</strong> : rouge (magenta), jaune, bleu (cyan) — on ne peut pas les obtenir par mélange ;", "<strong>secondaires</strong> : orange (rouge + jaune), vert (jaune + bleu), violet (bleu + rouge) ;", "<strong>complémentaires</strong> : couples qui se renforcent : rouge/vert, bleu/orange, jaune/violet ;", "<strong>chaudes</strong> (rouge, orange, jaune) et <strong>froides</strong> (bleu, vert, violet)."]) +
        EX("Sur un fond bleu, l'orange ressort le mieux : c'est sa complémentaire."),
        "Complémentaires : rouge-vert, bleu-orange, jaune-violet."],
      ["La composition", D("Composition", "Organisation des éléments dans l'espace de la feuille.") +
        UL(["<strong>équilibre</strong> : répartir les masses ;", "<strong>centre d'intérêt</strong> : élément qui attire le regard ;", "<strong>rythme</strong> : répétition de formes ou de couleurs."]),
        "Équilibre, centre d'intérêt, rythme."]
    ],
    rev: ["Ligne, forme, contour, volume, texture.", "Primaires : rouge, jaune, bleu.", "Secondaires : orange, vert, violet.", "Complémentaires : rouge/vert, bleu/orange, jaune/violet.", "Composition : équilibre, centre d'intérêt, rythme."],
    exo: "<p>Quel mélange donne le vert ? l'orange ? le violet ? Quelle est la complémentaire du jaune ? <em>(jaune + bleu ; rouge + jaune ; bleu + rouge ; violet)</em></p>",
    q: [
      ["Jaune + bleu donne…", "vert", "orange", "violet", "C'est une couleur secondaire."],
      ["La complémentaire du bleu est…", "l'orange", "le vert", "le violet", "Bleu et orange se renforcent."],
      ["Lequel est une couleur primaire ?", "le jaune", "le vert", "l'orange", "On ne l'obtient pas par mélange."],
      ["L'aspect lisse ou rugueux d'une surface est…", "sa texture", "sa ligne", "sa couleur", "La texture se voit ou se touche."]
    ]
  });

  L("5e-tm-notions-dessin", "5e", "tm", 3, "Les notions de dessin : traits, valeurs et hachures", {
    acc: "Clair, moyen, foncé : jouer avec les valeurs au crayon.",
    intro: "En 6e, tu as appris ce qu'est le dessin. En 5e, tu approfondis les moyens du dessinateur : la qualité du trait, les valeurs (du clair au foncé) et les hachures qui rendent les ombres et les matières.",
    obj: ["varier l'épaisseur et la pression du trait", "réaliser une gamme de valeurs", "utiliser les hachures"],
    sit: "Ton dessin de paysage paraît « plat ». Le professeur te conseille de « travailler les valeurs ».",
    tache: "Explique ce que sont les valeurs et comment les obtenir au crayon.",
    p: [
      ["Le trait", UL(["<strong>trait fin ou épais</strong> selon la pression et la pointe ;", "<strong>trait continu</strong> pour les contours nets ;", "<strong>trait interrompu</strong> (pointillés) pour les éléments cachés ou en construction ;", "<strong>trait de construction</strong> : léger, effacé à la fin."]),
        "Léger pour construire, appuyé pour finir."],
      ["Les valeurs", D("Valeur", "Degré de clarté ou d'obscurité d'une teinte, du blanc au noir.") +
        "<p>On réalise une <strong>gamme de valeurs</strong> en 5 cases, du plus clair (papier blanc) au plus foncé, en augmentant la pression ou en passant d'un crayon dur (H) à un crayon tendre (B).</p>" +
        AS("Crayons : H = dur et clair ; HB = moyen ; 2B, 4B, 6B = de plus en plus tendre et foncé."),
        "Valeur = du clair au foncé."],
      ["Les hachures", TB(["Type", "Effet"], [["Hachures parallèles", "ombre légère"], ["Hachures croisées", "ombre plus foncée"], ["Hachures courbes", "suivent la forme d'un volume arrondi"], ["Pointillé", "ombre douce, texture granuleuse"]]) +
        AT("Les hachures doivent être régulières et toutes dans le même sens pour une même zone."),
        "Plus les hachures sont serrées ou croisées, plus c'est foncé."]
    ],
    rev: ["Trait léger pour construire, appuyé pour finir.", "Valeur : degré du clair au foncé.", "Crayons H durs et clairs, B tendres et foncés.", "Hachures parallèles, croisées, courbes, pointillé."],
    exo: "<p>Réalise une gamme de cinq valeurs avec un seul crayon HB, puis la même avec des hachures croisées.</p>",
    q: [
      ["Un crayon 4B est…", "tendre et foncé", "dur et clair", "un feutre", "Plus le chiffre B est grand, plus il est tendre."],
      ["Les hachures croisées donnent une ombre…", "plus foncée", "plus claire", "colorée", "Les traits se superposent."],
      ["La valeur désigne…", "le degré de clair ou de foncé", "le prix du dessin", "la taille de la feuille", "Elle va du blanc au noir."],
      ["Le trait de construction doit être…", "léger", "très appuyé", "au feutre", "On l'efface à la fin."]
    ]
  });

  L("5e-tm-materiel-dessin", "5e", "tm", 5, "Le matériel de dessin : définition et présentation des outils", {
    acc: "Règle, équerre, compas, gomme : chaque outil a son rôle.",
    intro: "Un bon dessin demande un matériel adapté et bien entretenu. On distingue les outils de tracé, de mesure, de support et de finition.",
    obj: ["nommer les outils de dessin", "connaître le rôle de chacun", "entretenir son matériel"],
    sit: "Avant le premier travail pratique, le professeur demande à chaque élève de présenter son matériel. Certains n'ont qu'un stylo.",
    tache: "Dresse la liste du matériel nécessaire et le rôle de chaque outil.",
    p: [
      ["Les outils de tracé", TB(["Outil", "Rôle"], [["Crayons graphite (H, HB, B)", "esquisser, tracer, ombrer"], ["Porte-mine", "trait fin et régulier"], ["Crayons de couleur, feutres", "colorier"], ["Fusain", "dessins expressifs et ombres profondes"]]),
        "Le crayon graphite est l'outil de base."],
      ["Les outils de mesure et de construction", TB(["Outil", "Rôle"], [["Règle graduée", "tracer des droites, mesurer"], ["Équerre", "tracer des angles droits et des perpendiculaires"], ["Compas", "tracer des cercles et des arcs"], ["Rapporteur", "mesurer et tracer des angles"], ["Té", "tracer des parallèles sur la planche"]]),
        "Règle, équerre, compas, rapporteur."],
      ["Supports, finition et entretien", UL(["<strong>supports</strong> : papier à dessin (Canson), carton, planche à dessin, punaises ou ruban adhésif ;", "<strong>finition</strong> : gomme blanche, taille-crayon, estompe, chiffon ;", "<strong>entretien</strong> : tailler les crayons, nettoyer la règle, ranger dans une trousse, ne pas tordre la pointe du compas."]) +
        AT("Une pointe de compas est dangereuse : on la manipule avec précaution et on la range protégée."),
        "Un matériel propre et rangé donne un dessin propre."]
    ],
    rev: ["Tracé : crayons H/HB/B, porte-mine, couleurs, fusain.", "Mesure : règle, équerre, compas, rapporteur, té.", "Supports : papier Canson, planche.", "Finition : gomme, taille-crayon, estompe."],
    exo: "<p>Quel outil utiliser pour : tracer un cercle ; un angle droit ; mesurer 45° ; ombrer en douceur ? <em>(compas ; équerre ; rapporteur ; estompe ou crayon tendre)</em></p>",
    q: [
      ["Pour tracer un cercle, on utilise…", "le compas", "l'équerre", "la gomme", "Il trace cercles et arcs."],
      ["L'équerre sert à tracer…", "des angles droits", "des cercles", "des courbes libres", "Elle a un angle de 90°."],
      ["Le rapporteur mesure…", "les angles", "les longueurs", "les couleurs", "Il est gradué en degrés."],
      ["Le papier à dessin épais s'appelle souvent…", "papier Canson", "papier journal", "papier calque", "C'est le papier des arts plastiques."]
    ]
  });

  /* ═══════════ ESF ═══════════ */
  L("5e-esf-notions", "5e", "esf", 1, "L'économie sociale et familiale et les besoins de la famille", {
    acc: "Se nourrir, se loger, se vêtir, se soigner : les besoins de chaque famille.",
    intro: "L'ESF aide la famille à satisfaire ses besoins avec les ressources dont elle dispose. En 5e, on revoit ses définitions et on étudie les besoins de la famille et la façon de les classer.",
    obj: ["rappeler la définition de l'ESF", "classer les besoins de la famille", "distinguer besoins essentiels et secondaires"],
    sit: "Avec un salaire modeste, la famille Abessolo doit payer le loyer, la nourriture, les frais de scolarité et souhaite acheter un téléviseur.",
    tache: "Classe ces dépenses par ordre de priorité et justifie.",
    p: [
      ["Rappel", D("L'économie sociale et familiale", "Discipline qui apprend à gérer les ressources de la famille (argent, temps, énergie) pour satisfaire ses besoins et assurer le bien-être de chacun.") +
        "<p>Ses domaines : alimentation, santé et hygiène, habitat, habillement, puériculture, budget.</p>",
        "ESF = bien gérer pour bien vivre."],
      ["Les besoins de la famille", TB(["Besoin", "Exemples"], [["Physiologiques", "manger, boire, dormir, se soigner"], ["Sécurité", "logement, vêtements, épargne"], ["Éducation", "scolarité, fournitures"], ["Sociaux", "fêtes, cotisations, visites"], ["Loisirs", "télévision, sorties, sport"]]),
        "Les besoins vont du vital au confort."],
      ["Établir des priorités", UL(["<strong>essentiels</strong> : nourriture, eau, santé, logement, scolarité ;", "<strong>secondaires</strong> : confort et loisirs (téléviseur, sorties)."]) +
        AS("On satisfait d'abord les besoins essentiels, puis on épargne pour les besoins secondaires."),
        "L'essentiel d'abord, le confort ensuite."]
    ],
    rev: ["ESF : gérer les ressources pour le bien-être familial.", "Besoins physiologiques, de sécurité, d'éducation, sociaux, de loisirs.", "Besoins essentiels avant besoins secondaires.", "Épargner pour le confort."],
    exo: "<p>Classe : riz, téléviseur, médicaments, loyer, sortie au restaurant, cahiers. <em>(essentiels : riz, médicaments, loyer, cahiers ; secondaires : téléviseur, restaurant)</em></p>",
    q: [
      ["Un besoin essentiel :", "se nourrir", "acheter un téléviseur", "aller au cinéma", "Il est vital."],
      ["Les frais de scolarité relèvent du besoin…", "d'éducation", "de loisirs", "de décoration", "Ils permettent d'aller à l'école."],
      ["Avec peu d'argent, on paie d'abord…", "les besoins essentiels", "les loisirs", "les cadeaux", "La santé et la nourriture priment."],
      ["L'ESF apprend à…", "gérer les ressources de la famille", "dépenser sans compter", "éviter l'école", "C'est son objectif."]
    ]
  });

  L("5e-esf-appareil-feminin", "5e", "esf", 2, "L'anatomie de l'appareil génital féminin", {
    acc: "Connaître son corps pour mieux en prendre soin.",
    intro: "L'appareil génital féminin permet la reproduction. Connaître ses organes et leur rôle aide à comprendre la puberté, à pratiquer une bonne hygiène et à protéger sa santé.",
    obj: ["définir l'appareil génital féminin", "nommer ses organes internes", "indiquer le rôle de chaque organe"],
    sit: "En classe, une élève demande pourquoi les règles apparaissent à la puberté. Plusieurs camarades rient, d'autres donnent des explications fausses.",
    tache: "Nomme les organes de l'appareil génital féminin et indique celui qui est concerné par les règles.",
    p: [
      ["Définition", D("Appareil génital féminin", "Ensemble des organes de la femme qui interviennent dans la reproduction : production des ovules, fécondation, développement du bébé.") +
        "<p>Il devient fonctionnel à la <strong>puberté</strong> (vers 10-14 ans).</p>",
        "L'appareil génital permet la reproduction."],
      ["Les organes internes", TB(["Organe", "Rôle"], [["Ovaires (2)", "produisent les ovules et des hormones"], ["Trompes (2)", "conduisent l'ovule vers l'utérus ; lieu de la fécondation"], ["Utérus", "accueille et nourrit le bébé pendant la grossesse ; sa paroi se renouvelle chaque mois"], ["Col de l'utérus", "relie l'utérus au vagin"], ["Vagin", "conduit qui relie l'utérus à l'extérieur"]]),
        "Ovaires, trompes, utérus, vagin."],
      ["Comprendre les règles", "<p>Chaque mois, la paroi de l'utérus s'épaissit pour accueillir un éventuel embryon. S'il n'y a pas de fécondation, elle se détache et s'écoule avec un peu de sang : ce sont les <strong>règles</strong> (menstruations).</p>" +
        AT("Les règles sont un phénomène naturel et sain : on ne se moque pas. En cas de douleurs fortes, on consulte un agent de santé."),
        "Les règles viennent de l'utérus."]
    ],
    rev: ["Appareil génital féminin : organes de la reproduction.", "Ovaires : ovules et hormones.", "Trompes : fécondation ; utérus : grossesse.", "Règles : élimination de la paroi de l'utérus sans fécondation."],
    exo: "<p>Recopie et complète : Les ___ produisent les ovules. La fécondation a lieu dans les ___. Le bébé se développe dans l' ___. <em>(ovaires ; trompes ; utérus)</em></p>",
    q: [
      ["Les ovules sont produits par…", "les ovaires", "l'utérus", "le vagin", "Les ovaires sont les glandes génitales femelles."],
      ["La fécondation a lieu dans…", "les trompes", "les ovaires", "le col", "L'ovule y rencontre le spermatozoïde."],
      ["Le bébé se développe dans…", "l'utérus", "les trompes", "les ovaires", "L'utérus l'accueille pendant la grossesse."],
      ["Les règles sont…", "un phénomène naturel", "une maladie", "une honte", "Elles montrent le bon fonctionnement du corps."]
    ]
  });

  L("5e-esf-hygiene-feminine", "5e", "esf", 4, "L'hygiène de l'appareil génital féminin et les cycles", {
    acc: "Propreté, protections, calendrier : bien vivre ses règles.",
    intro: "Une bonne hygiène intime protège contre les infections et permet de vivre ses règles sereinement. Connaître la durée de son cycle aide aussi à suivre sa santé.",
    obj: ["appliquer les règles d'hygiène intime", "choisir et changer ses protections", "connaître la durée moyenne du cycle"],
    sit: "Une élève de ta classe manque l'école à chaque période de règles parce qu'elle a honte et ne sait pas comment s'organiser.",
    tache: "Donne-lui des conseils d'hygiène pratiques pour venir à l'école sereinement.",
    p: [
      ["Les règles d'hygiène intime", UL(["toilette quotidienne à l'<strong>eau propre</strong> et au savon doux, de l'avant vers l'arrière ;", "sous-vêtements en <strong>coton</strong>, propres, changés chaque jour ;", "éviter les produits parfumés et les douches vaginales ;", "se laver les mains avant et après la toilette."]),
        "Eau propre, savon doux, coton, de l'avant vers l'arrière."],
      ["Pendant les règles", TB(["Protection", "Conseils"], [["Serviette jetable", "la changer toutes les 4 à 6 heures, la jeter emballée dans la poubelle"], ["Serviette lavable", "la laver à l'eau et au savon, bien la sécher au soleil"], ["Coupe menstruelle", "la vider et la rincer régulièrement"]]) +
        AS("Prévois dans ton sac une trousse : deux protections, un sachet, un sous-vêtement de rechange."),
        "Changer de protection régulièrement."],
      ["Le cycle menstruel", D("Cycle menstruel", "Période qui va du premier jour des règles au premier jour des règles suivantes.") +
        "<p>Il dure en moyenne <strong>28 jours</strong>, mais il est normal qu'il varie entre environ 21 et 35 jours. Les règles durent en général 3 à 7 jours.</p>" +
        AT("Noter ses dates de règles sur un calendrier aide à repérer une irrégularité ; en cas de doute, on consulte."),
        "Cycle moyen : 28 jours."]
    ],
    rev: ["Toilette quotidienne à l'eau propre, de l'avant vers l'arrière.", "Sous-vêtements en coton changés chaque jour.", "Changer de protection toutes les 4 à 6 heures.", "Cycle moyen de 28 jours (21 à 35 jours)."],
    exo: "<p>Les dernières règles de Mireille ont commencé le 3 mars ; son cycle dure 28 jours. À quelle date attend-elle les prochaines ? <em>(le 31 mars)</em></p>",
    q: [
      ["Le cycle menstruel moyen dure…", "28 jours", "7 jours", "3 mois", "Il varie autour de 28 jours."],
      ["Une serviette jetable se change environ toutes les…", "4 à 6 heures", "24 heures", "semaines", "Pour éviter odeurs et infections."],
      ["La toilette intime se fait…", "de l'avant vers l'arrière", "de l'arrière vers l'avant", "avec un parfum", "Pour ne pas amener de microbes."],
      ["Le meilleur tissu pour les sous-vêtements est…", "le coton", "le plastique", "le nylon épais", "Il laisse respirer la peau."]
    ]
  });

  /* ═══════════ ORIENTATION ═══════════ */
  L("5e-orientation-service", "5e", "orientation", 1, "Présentation du service d'orientation : formation et services", {
    acc: "Le conseiller d'orientation n'est pas seulement là pour les choix de série.",
    intro: "En 5e, tu connais déjà le conseiller d'orientation. Tu découvres plus précisément ce que son service propose : des activités de formation pour tous et des services pour chacun.",
    obj: ["présenter le service d'orientation-conseil", "distinguer activités de formation et services", "savoir solliciter le service"],
    sit: "Un nouvel élève arrivé en 5e a des difficultés en mathématiques et des problèmes à la maison. Il ne sait pas à qui en parler.",
    tache: "Explique-lui ce que le service d'orientation peut faire pour lui.",
    p: [
      ["Le service d'orientation-conseil", "<p>Il est animé par un ou plusieurs <strong>conseillers d'orientation</strong>, qui travaillent avec l'administration, les enseignants et les parents.</p>" +
        UL(["accompagner les élèves dans leurs <strong>apprentissages</strong> ;", "les aider à <strong>se connaître</strong> ;", "les informer sur les <strong>études et les métiers</strong> ;", "les écouter dans leurs <strong>difficultés</strong>."]),
        "Apprendre, se connaître, s'informer, être écouté."],
      ["Les activités de formation", TB(["Activité", "Pour qui ?"], [["Cours d'orientation", "toute la classe"], ["Séances d'information", "groupes d'élèves (classes d'examen, filières)"], ["Causeries éducatives", "groupes, sur la santé, la discipline"], ["Tests", "élèves volontaires ou classes ciblées"]]),
        "Des activités collectives pour tous."],
      ["Les services", UL(["<strong>entretien individuel</strong> (difficultés scolaires, familiales, personnelles) ;", "<strong>suivi</strong> psychopédagogique ;", "<strong>conseil aux parents</strong> ;", "aide au <strong>choix d'orientation</strong>."]) +
        AS("Pour obtenir un rendez-vous : passer au bureau du conseiller ou demander au professeur principal."),
        "Le service est gratuit et confidentiel."]
    ],
    rev: ["Le service d'orientation accompagne, informe, écoute.", "Activités de formation : cours, informations, causeries, tests.", "Services : entretien, suivi, conseil aux parents, choix d'orientation.", "Gratuit et confidentiel."],
    exo: "<p>Écris un petit message pour demander un rendez-vous au conseiller d'orientation en expliquant ton besoin.</p>",
    q: [
      ["L'entretien individuel est…", "un service", "un cours collectif", "une punition", "Il est personnel."],
      ["Le service d'orientation est…", "gratuit et confidentiel", "payant", "réservé aux parents", "Tout élève peut y accéder."],
      ["Une causerie éducative est une activité…", "de formation", "de sanction", "sportive", "Elle forme les élèves."],
      ["Pour un rendez-vous, on peut passer par…", "le professeur principal", "le gardien", "un camarade seulement", "Il transmet la demande."]
    ]
  });

  L("5e-orientation-structure", "5e", "orientation", 3, "La structure de l'établissement scolaire : services et responsables", {
    acc: "Principal, censeur, surveillant général, intendant : qui dirige quoi ?",
    intro: "Un établissement scolaire est organisé en services, chacun dirigé par un responsable. Connaître cette structure permet de s'adresser à la bonne personne.",
    obj: ["identifier les responsables de l'établissement", "décrire le rôle de chacun", "s'adresser au bon service"],
    sit: "Ton père veut se plaindre d'une erreur sur ton bulletin et payer un reste de frais, mais il ne sait pas à quel bureau aller.",
    tache: "Indique-lui les responsables à rencontrer pour chaque démarche.",
    p: [
      ["La direction", TB(["Responsable", "Rôle"], [["Principal (CES, collège) ou proviseur (lycée)", "dirige l'établissement, représente l'État"], ["Censeur", "organise la pédagogie : emplois du temps, examens, bulletins"], ["Surveillant général", "discipline, assiduité, retards, absences"], ["Intendant ou économe", "gère les finances et le matériel"]]),
        "Le chef d'établissement dirige, le censeur organise les cours."],
      ["Les autres acteurs", UL(["<strong>enseignants</strong> et <strong>professeur principal</strong> (suivi de la classe) ;", "<strong>conseiller d'orientation</strong> ;", "<strong>animateur pédagogique</strong> par discipline ;", "<strong>infirmier</strong>, <strong>bibliothécaire</strong>, personnel d'appui (secrétaires, agents d'entretien, gardiens)."]),
        "Chacun contribue à la vie de l'établissement."],
      ["À qui s'adresser ?", TB(["Besoin", "Responsable"], [["Erreur de note, bulletin", "professeur concerné puis censeur"], ["Absence, retard, discipline", "surveillant général"], ["Paiement des frais", "intendance"], ["Difficulté personnelle", "conseiller d'orientation"], ["Problème grave", "chef d'établissement"]]),
        "Le bon interlocuteur fait gagner du temps."]
    ],
    rev: ["Chef d'établissement : principal ou proviseur.", "Censeur : pédagogie ; surveillant général : discipline ; intendant : finances.", "Professeur principal : suivi de la classe.", "S'adresser au service compétent."],
    exo: "<p>Dessine l'organigramme simplifié de ton établissement avec les noms des responsables.</p>",
    q: [
      ["Le responsable de la discipline est…", "le surveillant général", "l'intendant", "le bibliothécaire", "Il gère retards et absences."],
      ["Le chef d'un lycée est…", "le proviseur", "le censeur", "l'intendant", "Au collège, on dit principal."],
      ["Pour payer les frais, on va à…", "l'intendance", "la bibliothèque", "l'infirmerie", "L'intendant gère les finances."],
      ["Le censeur s'occupe…", "de l'organisation pédagogique", "de la cantine", "du gardiennage", "Emplois du temps, bulletins, examens."]
    ]
  });

  L("5e-orientation-reglement", "5e", "orientation", 7, "Quelques aspects du règlement intérieur", {
    acc: "Des règles pour apprendre ensemble en sécurité.",
    intro: "Le règlement intérieur fixe les droits et les devoirs des élèves dans l'établissement. Il est signé par l'élève et ses parents. Le respecter, c'est garantir de bonnes conditions de travail pour tous.",
    obj: ["définir le règlement intérieur", "citer des droits et des devoirs de l'élève", "connaître les sanctions"],
    sit: "Un élève arrive avec des écouteurs, en tenue non réglementaire, et répond insolemment au surveillant. Il dit qu'il « ne connaît pas le règlement ».",
    tache: "Relève les fautes commises et explique pourquoi « je ne savais pas » n'est pas une excuse.",
    p: [
      ["Définition", D("Règlement intérieur", "Document officiel qui fixe les règles de vie dans l'établissement : horaires, tenue, comportement, droits, devoirs et sanctions.") +
        "<p>Il est remis en début d'année ; l'élève et ses parents le signent : nul n'est censé l'ignorer.</p>",
        "Signé, il engage l'élève et ses parents."],
      ["Droits et devoirs", TB(["Droits de l'élève", "Devoirs de l'élève"], [["recevoir un enseignement de qualité", "être ponctuel et assidu"], ["être respecté", "respecter les adultes et les camarades"], ["être évalué équitablement", "faire ses devoirs, ne pas tricher"], ["s'exprimer, être délégué", "porter la tenue réglementaire"], ["être en sécurité", "protéger le matériel et l'environnement"]]),
        "Chaque droit s'accompagne d'un devoir."],
      ["Les sanctions", UL(["avertissement, blâme ;", "consigne, travaux d'intérêt général ;", "exclusion temporaire ;", "exclusion définitive (conseil de discipline) pour les fautes graves (violence, drogue, fraude)."]) +
        AT("Drogue, alcool, armes, violence et harcèlement sont des fautes graves, sanctionnées sévèrement."),
        "Les sanctions sont graduées selon la faute."]
    ],
    rev: ["Règlement intérieur : règles de vie de l'établissement.", "Signé par l'élève et les parents.", "Droits : enseignement, respect, sécurité.", "Devoirs : ponctualité, respect, tenue, travail.", "Sanctions graduées, conseil de discipline pour les fautes graves."],
    exo: "<p>Cite trois articles de ton règlement intérieur que tu juges importants et explique pourquoi.</p>",
    q: [
      ["Le règlement intérieur est signé par…", "l'élève et ses parents", "seulement le principal", "personne", "Il engage la famille."],
      ["Un devoir de l'élève :", "être ponctuel", "tricher", "arriver en retard", "La ponctualité est exigée."],
      ["Une faute grave peut conduire à…", "l'exclusion définitive", "une récompense", "aucune sanction", "Le conseil de discipline décide."],
      ["« Je ne connaissais pas le règlement » est…", "une excuse non valable", "une excuse valable", "une règle", "Il a été remis et signé."]
    ]
  });
})();
