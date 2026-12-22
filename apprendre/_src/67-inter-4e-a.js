/* Leçons GRATUITES des classes intermédiaires — 4e, partie A (22/12/2026) : français, anglais, mathématiques,
   PCT, SVT, histoire, géographie, ECM. Même gabarit que 65-inter-6e.js ; aucun texte d'auteur. */
(function () {
  "use strict";
  function D(t, h) { return "<div class='def'><b>" + t + "</b>" + h + "</div>"; }
  function EX(h, t) { return "<div class='ex'><b>" + (t || "Exemple") + "</b>" + h + "</div>"; }
  function AT(h, t) { return "<div class='attention'><b>" + (t || "Attention") + "</b>" + h + "</div>"; }
  function AS(h, t) { return "<div class='astuce'><b>" + (t || "Astuce") + "</b>" + h + "</div>"; }
  function SV(h) { return "<div class='savais'><b>Le savais-tu ?</b>" + h + "</div>"; }
  function UL(a) { return "<ul><li>" + a.join("</li><li>") + "</li></ul>"; }
  function F(h) { return "<p class='formule'>" + h + "</p>"; }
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
  L("4e-fr-comparatifs", "4e", "francais", 2, "Les degrés de l'adjectif qualificatif : les comparatifs", {
    acc: "« Plus grand que », « aussi rapide que », « moins cher que » : comparer avec précision.",
    intro: "L'adjectif qualificatif peut exprimer une qualité à différents degrés. Le comparatif sert à comparer deux êtres ou deux choses : la qualité est supérieure, égale ou inférieure.",
    obj: ["former les trois comparatifs", "connaître les comparatifs irréguliers", "employer correctement le complément du comparatif"],
    sit: "Au marché, ta mère hésite entre deux régimes de plantain. Elle te demande de les comparer pour la taille, le prix et la maturité.",
    tache: "Rédige trois phrases de comparaison en utilisant les trois comparatifs.",
    p: [
      ["Les trois comparatifs", TB(["Comparatif", "Construction", "Exemple"], [["de supériorité", "plus + adjectif + que", "Ce régime est plus gros que l'autre."], ["d'égalité", "aussi + adjectif + que", "Il est aussi mûr que l'autre."], ["d'infériorité", "moins + adjectif + que", "Il est moins cher que l'autre."]]) +
        "<p>Le deuxième terme de la comparaison, introduit par <strong>que</strong>, s'appelle le <strong>complément du comparatif</strong>.</p>",
        "plus… que, aussi… que, moins… que."],
      ["Les comparatifs irréguliers", TB(["Adjectif", "Comparatif de supériorité"], [["bon", "meilleur (et non « plus bon »)"], ["mauvais", "pire (ou plus mauvais)"], ["petit", "moindre (sens abstrait) ou plus petit (taille)"]]) +
        AT("On ne dit pas « plus meilleur » : meilleur est déjà un comparatif."),
        "Bon → meilleur ; mauvais → pire."],
      ["Ne pas confondre avec le superlatif", "<p>Le <strong>superlatif</strong> exprime la qualité au plus haut ou au plus bas degré, dans un ensemble : <em>le plus grand de la classe</em>, <em>très grand</em>. Le comparatif compare seulement deux éléments.</p>" +
        EX("Comparatif : Ndzana est plus rapide que Biloa.<br>Superlatif : Ndzana est le plus rapide de la classe."),
        "Comparatif : deux éléments ; superlatif : un ensemble."]
    ],
    rev: ["Supériorité : plus… que ; égalité : aussi… que ; infériorité : moins… que.", "Complément du comparatif introduit par « que ».", "Bon → meilleur ; mauvais → pire.", "Ne pas confondre avec le superlatif (le plus…, très…)."],
    exo: "<p>Complète : 1. Cette mangue est ___ sucrée que la papaye (égalité). 2. Ta note est ___ (bon, supériorité) que la mienne. 3. La route de Kribi est ___ longue que celle d'Édéa (supériorité). <em>(aussi ; meilleure ; plus)</em></p>",
    q: [
      ["« Ce livre est ___ intéressant que le film. » (égalité)", "aussi", "plus", "moins", "Égalité : aussi… que."],
      ["Comparatif de supériorité de « bon » :", "meilleur", "plus bon", "plus meilleur", "Bon a un comparatif irrégulier."],
      ["« le plus rapide de la classe » est…", "un superlatif", "un comparatif d'égalité", "un comparatif d'infériorité", "Il désigne le plus haut degré dans un ensemble."],
      ["Dans « plus grand que son frère », « son frère » est…", "le complément du comparatif", "le sujet", "un adverbe", "Il est introduit par que."]
    ]
  });

  L("4e-fr-homophones-coeur", "4e", "francais", 3, "Les homophones lexicaux : cœur, chœur, cher, chère, chaire, chair", {
    acc: "Même son, sens différents : le cœur bat, le chœur chante, la chaire accueille le professeur.",
    intro: "Les homophones lexicaux sont des mots qui se prononcent de la même façon mais s'écrivent différemment et n'ont pas le même sens. Pour bien les écrire, il faut comprendre leur sens dans la phrase.",
    obj: ["définir les homophones lexicaux", "distinguer cœur et chœur", "distinguer cher, chère, chaire, chair"],
    sit: "Dans le compte rendu de la messe, un élève a écrit : « Le cœur de l'église a chanté et le prêtre est monté en chair. »",
    tache: "Corrige les homophones mal orthographiés en expliquant chaque choix.",
    p: [
      ["Qu'est-ce qu'un homophone ?", D("Homophones", "Mots qui ont la même prononciation mais une orthographe et un sens différents.") +
        "<p>On parle d'homophones <strong>lexicaux</strong> quand il s'agit de noms, d'adjectifs ou de verbes (et non de petits mots grammaticaux comme a/à).</p>",
        "Même son, orthographe et sens différents."],
      ["Cœur ou chœur ?", TB(["Mot", "Sens", "Exemple"], [["le cœur", "organe qui pompe le sang ; centre ; sentiments", "Son cœur bat vite. Au cœur de la ville."], ["le chœur", "groupe de chanteurs ; partie de l'église près de l'autel", "Le chœur du collège chante l'hymne national."]]) +
        AS("Chœur avec <strong>h</strong> comme <strong>h</strong>armonie et c<strong>h</strong>ant."),
        "Le cœur bat, le chœur chante."],
      ["Cher, chère, chaire, chair", TB(["Mot", "Nature et sens", "Exemple"], [["cher / chère", "adjectif : coûteux ; aimé", "Ce pagne est cher. Chère maman."], ["la chaire", "nom : estrade d'où parle le prêtre ou le professeur", "Le prêtre monte en chaire."], ["la chair", "nom : partie molle du corps, viande, pulpe d'un fruit", "La chair de la mangue est sucrée."]]) +
        AT("« Cher » s'accorde : un cher ami, une chère amie, de chers amis."),
        "Chaire = estrade ; chair = viande, pulpe."]
    ],
    rev: ["Homophones : même son, sens et orthographe différents.", "Cœur : organe, sentiments ; chœur : chanteurs, partie de l'église.", "Cher / chère : coûteux ou aimé (adjectif variable).", "Chaire : estrade ; chair : viande, pulpe."],
    exo: "<p>Complète : 1. La ___ de ce poisson est tendre. 2. Le professeur parle du haut de sa ___. 3. Le ___ chante à la fête. 4. Il a bon ___. <em>(chair ; chaire ; chœur ; cœur)</em></p>",
    q: [
      ["« Le ___ de l'église a chanté. »", "chœur", "cœur", "chair", "Groupe de chanteurs : chœur."],
      ["« Le prêtre est monté en ___. »", "chaire", "chair", "chère", "L'estrade du prêtre est la chaire."],
      ["« La ___ de l'avocat est verte. »", "chair", "chaire", "chère", "La pulpe d'un fruit est sa chair."],
      ["« Ces chaussures sont trop ___. »", "chères", "chaires", "chairs", "Adjectif « cher » accordé au féminin pluriel."]
    ]
  });

  L("4e-fr-decrire-lieu", "4e", "francais", 4, "La description : décrire un lieu", {
    acc: "Faire voir un lieu à celui qui ne l'a jamais vu.",
    intro: "Décrire un lieu, c'est le présenter de façon organisée pour que le lecteur l'imagine. La description suit un ordre, utilise des repères spatiaux et un vocabulaire précis.",
    obj: ["choisir un point de vue et un ordre de description", "employer des indicateurs spatiaux", "enrichir la description par des expansions du nom"],
    sit: "Ton correspondant de Garoua n'a jamais vu la mer. Il te demande de lui décrire la plage de Kribi.",
    tache: "Rédige une description organisée d'une quinzaine de lignes.",
    p: [
      ["Point de vue et ordre", UL(["Choisir d'où l'on regarde : un point fixe (« du haut de la colline ») ou en mouvement (« en avançant… »).", "Organiser : du plus proche au plus lointain, de haut en bas, de gauche à droite, du général au particulier."]) +
        AS("Annonce l'ordre dès la première phrase : « Devant moi s'étend… »."),
        "Un point de vue et un ordre clairs."],
      ["Les indicateurs spatiaux", TB(["Type", "Exemples"], [["Proximité", "devant, près de, au premier plan"], ["Éloignement", "au loin, à l'horizon, au fond"], ["Position", "à gauche, à droite, au centre, au-dessus, en contrebas"]]) +
        EX("<u>Au premier plan</u>, le sable blanc brûle les pieds ; <u>plus loin</u>, les vagues se brisent sur les rochers ; <u>à l'horizon</u>, un cargo glisse lentement."),
        "Les indicateurs spatiaux guident le lecteur."],
      ["Enrichir la description", UL(["<strong>expansions du nom</strong> : adjectifs (le sable <em>fin</em>), compléments du nom (les cocotiers <em>de la rive</em>), relatives (les pirogues <em>qui reviennent de la pêche</em>) ;", "<strong>verbes de perception</strong> : apercevoir, distinguer, entendre, sentir ;", "<strong>imparfait</strong> dans un récit au passé, <strong>présent</strong> sinon ;", "<strong>comparaisons</strong> : la mer brille comme un miroir."]),
        "Adjectifs, compléments du nom, relatives : le nom s'enrichit."]
    ],
    rev: ["Choisir un point de vue (fixe ou mobile).", "Suivre un ordre (proche → lointain…).", "Utiliser des indicateurs spatiaux.", "Enrichir avec des expansions du nom, des verbes de perception, des comparaisons."],
    exo: "<p>Enrichis cette phrase avec trois expansions du nom : « Le marché est plein de vendeurs. »</p>",
    q: [
      ["« À l'horizon » est un indicateur…", "spatial", "temporel", "de cause", "Il situe dans l'espace."],
      ["« les pirogues qui reviennent de la pêche » contient…", "une proposition relative", "un adverbe", "un comparatif", "Qui introduit une relative."],
      ["Dans une description au passé, on emploie surtout…", "l'imparfait", "le passé simple", "le futur", "L'imparfait sert au décor."],
      ["Un verbe de perception :", "apercevoir", "manger", "courir", "Il dit ce que l'on voit."]
    ]
  });

  /* ═══════════ ANGLAIS ═══════════ */
  L("4e-en-cultural-events", "4e", "anglais", 1, "Talking about people at cultural manifestations", {
    acc: "Who dances at the Ngondo? Who rides at the fantasia?",
    intro: "Cameroon has many cultural festivals. In this lesson, you learn to exchange information about people who take part in cultural events: what they do, what they wear and why.",
    obj: ["ask and answer questions about cultural events", "describe people's roles", "use the present continuous to describe a scene"],
    sit: "Your pen friend from Nigeria saw photos of the Ngondo festival in Douala and wants to know who the people are and what they are doing.",
    tache: "Write a short dialogue explaining the festival and the roles of the participants.",
    p: [
      ["Asking about an event", UL(["What festival is it? — It's the Ngondo.", "Where and when does it take place? — In Douala, every December.", "Who takes part in it? — Fishermen, traditional chiefs, dancers and the public.", "Why do people celebrate it? — To honour the ancestors and the water spirits."]),
        "What? Where? When? Who? Why?"],
      ["Describing what people are doing", "<p>Use the <strong>present continuous</strong> (am / is / are + verb-ing) to describe a photo or a scene.</p>" +
        EX("<em>The dancers are wearing traditional dresses. The chiefs are sitting under a canopy. Young men are paddling their canoes.</em>"),
        "In a picture, people are doing things: present continuous."],
      ["Roles and vocabulary", TB(["Word", "Meaning"], [["a chief / a notable", "traditional leader / dignitary"], ["a dancer / a drummer", "person who dances / plays the drum"], ["a performer", "person who entertains the public"], ["a spectator", "person who watches"], ["a costume / a mask", "special clothes / face cover"], ["a parade", "people walking in procession"]]),
        "Performers perform; spectators watch."]
    ],
    rev: ["Questions: What, Where, When, Who, Why.", "Present continuous to describe a scene.", "Vocabulary: chief, dancer, drummer, performer, spectator, costume, mask, parade."],
    exo: "<p>Describe a cultural event of your region in five sentences using the present continuous.</p>",
    q: [
      ["« The drummers ___ the tam-tam. »", "are playing", "is playing", "plays now", "Plural subject + are + -ing."],
      ["A person who watches a show is a…", "spectator", "performer", "drummer", "Spectator = spectateur."],
      ["« Who takes part in it? » asks about the…", "participants", "date", "place", "Who = which people."],
      ["The Ngondo takes place in…", "Douala", "Maroua", "Bamenda", "It is the festival of the Sawa people."]
    ]
  });

  L("4e-en-cultural-vocabulary", "4e", "anglais", 3, "Vocabulary: traditional and cultural manifestations", {
    acc: "Festival, ritual, heritage, ancestors: words to talk about culture.",
    intro: "To talk about traditions, you need precise words: names of events, people, objects and actions. This vocabulary will help you describe festivals and ceremonies in your community.",
    obj: ["use vocabulary related to festivals and ceremonies", "describe traditions in simple sentences", "talk about cultural heritage"],
    sit: "Your school organises a « Culture Day ». Each pupil must present a tradition of his or her region in English.",
    tache: "Prepare a short presentation using at least eight words from the lesson.",
    p: [
      ["Events", TB(["Word", "Meaning"], [["a festival", "a big celebration"], ["a ceremony", "a formal event (wedding, funeral, enthronement)"], ["a ritual", "actions done in a fixed traditional way"], ["an enthronement", "the installation of a new chief"], ["a funeral / a death celebration", "ceremony after a death"]]),
        "Festival, ceremony, ritual."],
      ["Objects and actions", UL(["<strong>objects</strong>: drum, xylophone (balafon), mask, staff, feather, beads, calabash, gown", "<strong>actions</strong>: to celebrate, to perform, to dance, to sing, to honour, to pour libation, to offer"]) +
        EX("<em>During the ceremony, the notables pour libation to honour the ancestors.</em>"),
        "We celebrate, perform and honour."],
      ["Talking about heritage", UL(["<strong>heritage</strong>: what we receive from our ancestors;", "<strong>custom</strong> / <strong>tradition</strong>: a way of doing things passed from generation to generation;", "to <strong>preserve</strong> / to <strong>promote</strong> our culture."]) +
        SV("UNESCO protects intangible cultural heritage such as music, dances and festivals all over the world."),
        "We must preserve our heritage."]
    ],
    rev: ["festival, ceremony, ritual, enthronement, funeral.", "drum, balafon, mask, beads, calabash.", "to celebrate, to perform, to honour, to pour libation.", "heritage, custom, tradition, to preserve."],
    exo: "<p>Complete: The new chief's ___ was a big ___. Dancers ___ and drummers played the ___. <em>(enthronement; ceremony; performed / danced; drums)</em></p>",
    q: [
      ["The installation of a new chief is an…", "enthronement", "funeral", "exam", "Enthronement = intronisation."],
      ["What we receive from our ancestors is our…", "heritage", "homework", "weather", "Heritage = patrimoine."],
      ["« To pour libation » means to…", "pour a drink to honour ancestors", "play football", "build a house", "It is a ritual act."],
      ["A balafon is a kind of…", "xylophone", "mask", "dress", "It has wooden keys."]
    ]
  });

  L("4e-en-relative-pronouns", "4e", "anglais", 5, "Relative pronouns: who, which, that, whom, whose", {
    acc: "The boy who sings, the drum which I play, the girl whose mother is a chief.",
    intro: "Relative pronouns join two sentences and give more information about a noun. The choice of the pronoun depends on the noun (person or thing) and on its role in the sentence.",
    obj: ["choose the right relative pronoun", "join two sentences with a relative pronoun", "use whose to express possession"],
    sit: "In your report about a festival, you repeat the same nouns many times: « I met a dancer. The dancer came from Bafut. »",
    tache: "Rewrite your sentences using relative pronouns to avoid repetition.",
    p: [
      ["Who, which, that", TB(["Pronoun", "Used for", "Example"], [["who", "people (subject)", "The man who plays the drum is my uncle."], ["which", "things, animals", "The mask which he wears is old."], ["that", "people or things (defining clauses)", "The festival that we saw was great."]]),
        "who = people; which = things; that = both."],
      ["Whom and whose", UL(["<strong>whom</strong>: people, object of the verb (formal): <em>The chief whom we visited was kind.</em>", "<strong>whose</strong>: possession: <em>The girl whose father is a fon danced first.</em>"]) +
        AT("<em>whose</em> is followed by a noun (whose father, whose house)."),
        "whose = possession."],
      ["Joining sentences", EX("<em>I met a dancer. The dancer came from Bafut.</em> → <em>I met a dancer who came from Bafut.</em><br><em>This is the drum. My grandfather made it.</em> → <em>This is the drum which my grandfather made.</em>") +
        AS("Find the repeated noun, replace the second one by a relative pronoun placed right after the first noun."),
        "Replace the repeated noun with a relative pronoun."]
    ],
    rev: ["who: people; which: things; that: people or things.", "whom: people as object (formal).", "whose + noun: possession.", "The relative pronoun comes right after the noun it describes."],
    exo: "<p>Join: 1. I know a boy. He speaks five languages. 2. This is the woman. Her son won the race. 3. I bought a mask. It was carved in Foumban. <em>(who; whose; which / that)</em></p>",
    q: [
      ["« The girl ___ sings is my sister. »", "who", "which", "whose", "A person as subject: who."],
      ["« The book ___ I read was interesting. »", "which", "who", "whose", "A thing: which."],
      ["« The boy ___ bike was stolen is crying. »", "whose", "who", "which", "Possession: whose."],
      ["« That » can be used for…", "people and things", "only people", "only places", "That works for both."]
    ]
  });

  /* ═══════════ MATHÉMATIQUES ═══════════ */
  L("4e-maths-pgcd", "4e", "maths", 2, "Le PGCD de deux entiers naturels", {
    acc: "Faire les plus grands paquets identiques possibles : c'est chercher un PGCD.",
    intro: "Le PGCD (plus grand commun diviseur) de deux entiers est le plus grand nombre qui les divise tous les deux. Il sert dans les problèmes de partage équitable et pour simplifier les fractions.",
    obj: ["définir le PGCD", "le calculer par décomposition en facteurs premiers", "le calculer par l'algorithme d'Euclide"],
    sit: "Pour la kermesse, le club dispose de 84 bonbons et de 60 biscuits. Il veut faire le plus grand nombre de sachets identiques en utilisant tout.",
    tache: "Calcule le nombre de sachets et leur contenu.",
    p: [
      ["Définition", D("PGCD", "Le plus grand commun diviseur de deux entiers naturels non nuls a et b, noté PGCD(a ; b), est le plus grand entier qui divise à la fois a et b.") +
        EX("Diviseurs de 12 : 1, 2, 3, 4, 6, 12. Diviseurs de 18 : 1, 2, 3, 6, 9, 18. Diviseurs communs : 1, 2, 3, 6. Donc PGCD(12 ; 18) = 6."),
        "PGCD = plus grand diviseur commun."],
      ["Méthode par décomposition", "<p>On décompose chaque nombre en produit de facteurs premiers, puis on prend les facteurs <strong>communs</strong> avec le <strong>plus petit exposant</strong>.</p>" +
        EX("84 = 2² × 3 × 7 ; 60 = 2² × 3 × 5.<br>Facteurs communs : 2² et 3. PGCD(84 ; 60) = 2² × 3 = <strong>12</strong>.") +
        "<p>Le club fait donc <strong>12 sachets</strong> de 84 ÷ 12 = 7 bonbons et 60 ÷ 12 = 5 biscuits.</p>",
        "Facteurs communs, plus petits exposants."],
      ["L'algorithme d'Euclide", "<p>On divise le plus grand par le plus petit, puis le diviseur par le reste, jusqu'à un reste nul. Le PGCD est le <strong>dernier reste non nul</strong>.</p>" +
        EX("84 = 60 × 1 + 24 ; 60 = 24 × 2 + 12 ; 24 = 12 × 2 + 0. Dernier reste non nul : <strong>12</strong>.") +
        AS("Deux nombres dont le PGCD est 1 sont dits <strong>premiers entre eux</strong> : la fraction qu'ils forment est irréductible."),
        "Euclide : le dernier reste non nul est le PGCD."]
    ],
    rev: ["PGCD(a ; b) : plus grand diviseur commun.", "Décomposition : facteurs communs au plus petit exposant.", "Euclide : dernier reste non nul.", "PGCD = 1 : nombres premiers entre eux."],
    exo: "<p>Calcule PGCD(126 ; 90) par les deux méthodes. <em>(126 = 2 × 3² × 7, 90 = 2 × 3² × 5 → 18 ; Euclide : 126 = 90 + 36, 90 = 2 × 36 + 18, 36 = 2 × 18 → 18)</em></p>",
    q: [
      ["PGCD(12 ; 18) =", "6", "36", "3", "6 est le plus grand diviseur commun."],
      ["Dans l'algorithme d'Euclide, le PGCD est…", "le dernier reste non nul", "le premier quotient", "le plus grand des deux nombres", "On s'arrête au reste nul."],
      ["Deux nombres dont le PGCD est 1 sont…", "premiers entre eux", "égaux", "pairs", "Ils n'ont que 1 comme diviseur commun."],
      ["Avec 84 bonbons et 60 biscuits, on fait au plus…", "12 sachets", "24 sachets", "7 sachets", "PGCD(84 ; 60) = 12."]
    ]
  });

  L("4e-maths-ppcm", "4e", "maths", 3, "Le PPCM de deux entiers naturels", {
    acc: "Deux bus qui partent ensemble se retrouveront quand ? Cherche le PPCM.",
    intro: "Le PPCM (plus petit commun multiple) de deux entiers est le plus petit nombre non nul qui est multiple des deux. Il sert à trouver quand deux phénomènes réguliers coïncident et à réduire des fractions au même dénominateur.",
    obj: ["définir le PPCM", "le calculer par décomposition en facteurs premiers", "utiliser la relation entre PGCD et PPCM"],
    sit: "À la gare routière, un bus pour Yaoundé part toutes les 12 minutes et un bus pour Kribi toutes les 18 minutes. Les deux viennent de partir ensemble à 7 h.",
    tache: "Détermine l'heure à laquelle ils repartiront de nouveau ensemble.",
    p: [
      ["Définition", D("PPCM", "Le plus petit commun multiple de deux entiers naturels non nuls a et b, noté PPCM(a ; b), est le plus petit entier non nul multiple à la fois de a et de b.") +
        EX("Multiples de 12 : 12, 24, 36, 48… Multiples de 18 : 18, 36, 54… Le premier commun est 36 : PPCM(12 ; 18) = 36."),
        "PPCM = plus petit multiple commun."],
      ["Méthode par décomposition", "<p>On prend <strong>tous les facteurs</strong> (communs et non communs) avec le <strong>plus grand exposant</strong>.</p>" +
        EX("12 = 2² × 3 ; 18 = 2 × 3². PPCM = 2² × 3² = <strong>36</strong>.<br>Les bus repartent ensemble 36 minutes plus tard, à <strong>7 h 36</strong>."),
        "Tous les facteurs, plus grands exposants."],
      ["Relation PGCD-PPCM", F("PGCD(a ; b) × PPCM(a ; b) = a × b") +
        EX("PGCD(12 ; 18) = 6 et 6 × 36 = 216 = 12 × 18. ✔") +
        AS("Pour additionner 5/12 + 7/18, on prend comme dénominateur commun PPCM(12 ; 18) = 36 : 15/36 + 14/36 = 29/36."),
        "PGCD × PPCM = a × b."]
    ],
    rev: ["PPCM(a ; b) : plus petit multiple commun non nul.", "Décomposition : tous les facteurs au plus grand exposant.", "PGCD × PPCM = a × b.", "Utile pour les coïncidences et les dénominateurs communs."],
    exo: "<p>Calcule PPCM(20 ; 30) et vérifie avec la relation PGCD × PPCM = a × b. <em>(PPCM = 60, PGCD = 10, 10 × 60 = 600 = 20 × 30)</em></p>",
    q: [
      ["PPCM(4 ; 6) =", "12", "24", "2", "12 est le premier multiple commun."],
      ["Pour le PPCM, on prend les facteurs avec…", "le plus grand exposant", "le plus petit exposant", "l'exposant 1", "Contrairement au PGCD."],
      ["Si PGCD(a ; b) = 5 et a × b = 150, alors PPCM =", "30", "750", "145", "150 ÷ 5 = 30."],
      ["Deux bus toutes les 12 et 18 min, partis ensemble, repartent ensemble après…", "36 min", "30 min", "6 min", "PPCM(12 ; 18) = 36."]
    ]
  });

  /* ═══════════ PCT ═══════════ */
  L("4e-pct-changement-etat", "4e", "pct", 1, "La température de changement d'état", {
    acc: "La glace fond toujours à 0 °C, l'eau bout à 100 °C : des repères pour la matière.",
    intro: "Lorsqu'un corps pur change d'état (solide, liquide, gaz), sa température reste constante pendant tout le changement. Cette température caractérise le corps.",
    obj: ["nommer les changements d'état", "mesurer une température de fusion et d'ébullition", "interpréter un palier de température"],
    sit: "En chauffant de la glace dans une casserole, Ondoua note la température chaque minute. Il s'étonne que le thermomètre reste bloqué à 0 °C pendant plusieurs minutes.",
    tache: "Explique ce que montre ce « blocage » de la température.",
    p: [
      ["Les changements d'état", TB(["Passage", "Nom"], [["solide → liquide", "fusion"], ["liquide → solide", "solidification"], ["liquide → gaz", "vaporisation (ébullition ou évaporation)"], ["gaz → liquide", "liquéfaction (condensation)"], ["solide → gaz", "sublimation"], ["gaz → solide", "condensation solide"]]),
        "Fusion, solidification, vaporisation, liquéfaction."],
      ["Le palier de température", "<p>Pendant la fusion de la glace pure, la température reste à <strong>0 °C</strong> tant qu'il reste de la glace : on observe un <strong>palier</strong> sur la courbe température-temps. L'énergie reçue sert à changer d'état, pas à chauffer.</p>" +
        TB(["Corps pur", "Fusion", "Ébullition (pression normale)"], [["Eau", "0 °C", "100 °C"], ["Éthanol", "−114 °C", "78 °C"], ["Fer", "1 538 °C", "2 862 °C"]]),
        "Corps pur : température constante pendant le changement d'état."],
      ["Mesurer et interpréter", UL(["placer le thermomètre dans le corps, sans toucher le récipient ;", "relever la température à intervalles réguliers ;", "tracer la courbe température = f(temps) ;", "repérer le palier : sa valeur identifie le corps."]) +
        AT("L'eau salée ne présente pas de palier net : ce n'est pas un corps pur (son ébullition commence au-dessus de 100 °C)."),
        "Un palier net signale un corps pur."]
    ],
    rev: ["Changements d'état : fusion, solidification, vaporisation, liquéfaction, sublimation.", "Pour un corps pur, la température reste constante pendant le changement d'état (palier).", "Eau : fusion 0 °C, ébullition 100 °C.", "Un mélange n'a pas de palier net."],
    exo: "<p>Sur une courbe, le palier se situe à 78 °C pendant l'ébullition. De quel corps pur s'agit-il ? <em>(l'éthanol)</em></p>",
    q: [
      ["Le passage de l'état solide à l'état liquide est…", "la fusion", "la vaporisation", "la liquéfaction", "La glace fond."],
      ["Pendant la fusion de la glace pure, la température…", "reste à 0 °C", "monte régulièrement", "descend", "C'est le palier de fusion."],
      ["L'eau pure bout sous pression normale à…", "100 °C", "0 °C", "78 °C", "C'est sa température d'ébullition."],
      ["Un palier net sur la courbe indique…", "un corps pur", "un mélange", "un gaz", "Le mélange change d'état progressivement."]
    ]
  });

  L("4e-pct-corps-purs", "4e", "pct", 2, "La notion de corps pur", {
    acc: "L'eau du robinet est-elle de l'eau pure ? Pas tout à fait.",
    intro: "Dans la vie courante, « pur » signifie « propre ». En chimie, un corps pur est constitué d'une seule espèce chimique. La plupart des substances qui nous entourent sont des mélanges.",
    obj: ["définir corps pur et mélange", "distinguer mélange homogène et hétérogène", "citer des exemples de la vie courante"],
    sit: "Une publicité vante une « eau minérale 100 % pure ». Ton professeur de PCT sourit et dit que cette eau est un mélange.",
    tache: "Explique pourquoi l'eau minérale n'est pas un corps pur au sens chimique.",
    p: [
      ["Corps pur", D("Corps pur", "Substance constituée d'une seule espèce chimique (un seul type de molécules ou d'atomes).") +
        EX("Eau distillée, sucre (saccharose), sel (chlorure de sodium) pur, fer, dioxygène."),
        "Un corps pur = une seule espèce chimique."],
      ["Mélanges", D("Mélange", "Substance qui contient plusieurs espèces chimiques.") +
        TB(["Type", "Définition", "Exemples"], [["Homogène", "on ne distingue pas les constituants à l'œil nu", "eau salée, eau minérale, air, jus filtré"], ["Hétérogène", "on distingue au moins deux constituants", "eau boueuse, huile + eau, sable + eau"]]),
        "Homogène : un seul aspect ; hétérogène : plusieurs aspects."],
      ["Pur au quotidien et pur en chimie", "<p>L'eau minérale contient des sels minéraux dissous (calcium, magnésium…) : c'est un <strong>mélange homogène</strong>. L'eau « pure » des publicités est simplement une eau <strong>potable</strong> et propre.</p>" +
        AS("Pour savoir si un liquide est un corps pur, on vérifie ses constantes : température de fusion, d'ébullition, masse volumique."),
        "Potable ne veut pas dire pur au sens chimique."]
    ],
    rev: ["Corps pur : une seule espèce chimique.", "Mélange : plusieurs espèces chimiques.", "Mélange homogène : constituants invisibles ; hétérogène : visibles.", "Eau minérale : mélange homogène."],
    exo: "<p>Classe : eau distillée, jus de citron filtré, air, fer, eau boueuse, sel pur. <em>(corps purs : eau distillée, fer, sel pur ; mélanges homogènes : air, jus de citron filtré ; mélange hétérogène : eau boueuse)</em></p>",
    q: [
      ["Un corps pur contient…", "une seule espèce chimique", "plusieurs espèces", "de l'eau obligatoirement", "C'est la définition."],
      ["L'eau salée est un mélange…", "homogène", "hétérogène", "pur", "On ne voit pas le sel dissous."],
      ["L'eau boueuse est un mélange…", "hétérogène", "homogène", "pur", "On distingue la boue."],
      ["L'eau distillée est…", "un corps pur", "un mélange hétérogène", "de l'eau salée", "Elle ne contient que des molécules d'eau."]
    ]
  });

  /* ═══════════ SVT ═══════════ */
  L("4e-svt-besoins-vegetaux", "4e", "svt", 1, "Les besoins nutritifs des végétaux", {
    acc: "Eau, sels minéraux, lumière, dioxyde de carbone : le menu d'une plante verte.",
    intro: "Une plante verte ne mange pas comme un animal. Elle puise dans le sol de l'eau et des sels minéraux, et dans l'air du dioxyde de carbone ; grâce à la lumière, elle fabrique sa propre matière.",
    obj: ["identifier les besoins nutritifs des végétaux verts", "décrire des expériences qui les mettent en évidence", "expliquer le rôle des engrais"],
    sit: "Deux plants de maïs du jardin scolaire ont été semés le même jour. Celui qui a reçu de l'engrais est deux fois plus grand.",
    tache: "Explique ce que l'engrais a apporté à la plante.",
    p: [
      ["L'eau et les sels minéraux", "<p>Les <strong>racines</strong>, grâce à leurs poils absorbants, puisent dans le sol une solution d'eau et de sels minéraux appelée <strong>sève brute</strong>.</p>" +
        TB(["Élément", "Rôle principal"], [["Azote (N)", "croissance des feuilles et des tiges"], ["Phosphore (P)", "racines, floraison"], ["Potassium (K)", "fruits, résistance aux maladies"]]) +
        EX("Expérience : des plants cultivés sur sable lavé arrosé d'eau pure jaunissent ; ceux arrosés d'eau + sels minéraux restent verts."),
        "Les racines absorbent l'eau et les sels minéraux (N, P, K)."],
      ["Le dioxyde de carbone et la lumière", "<p>Les <strong>feuilles</strong> absorbent le dioxyde de carbone (CO₂) de l'air. À la lumière, la chlorophylle permet de fabriquer de la matière organique : c'est la <strong>photosynthèse</strong>.</p>" +
        EX("Une plante placée sous une cloche sans CO₂, ou à l'obscurité, ne grandit plus."),
        "Lumière + CO₂ + eau → matière de la plante."],
      ["Les engrais", "<p>Les <strong>engrais</strong> apportent au sol les sels minéraux qui manquent : engrais chimiques (NPK) ou organiques (fumier, compost).</p>" +
        AT("Trop d'engrais chimique pollue les sols et les cours d'eau : il faut respecter les doses."),
        "Engrais = sels minéraux ajoutés au sol."]
    ],
    rev: ["Besoins des plantes vertes : eau, sels minéraux, CO₂, lumière.", "Racines : sève brute (eau + sels minéraux).", "Feuilles : CO₂ et lumière → photosynthèse.", "N, P, K : éléments essentiels ; engrais chimiques ou organiques."],
    exo: "<p>Propose une expérience pour montrer qu'une plante a besoin de lumière (deux plants, une seule différence).</p>",
    q: [
      ["Les plantes absorbent l'eau et les sels minéraux par…", "les racines", "les fleurs", "les fruits", "Grâce aux poils absorbants."],
      ["Le gaz de l'air utilisé par les feuilles est…", "le dioxyde de carbone", "le dioxygène", "l'azote", "Il sert à la photosynthèse."],
      ["Les lettres NPK désignent…", "azote, phosphore, potassium", "néon, plomb, krypton", "nitrate, pétrole, kaolin", "Ce sont les éléments des engrais."],
      ["Le fumier est un engrais…", "organique", "chimique", "minéral pur", "Il provient des déjections animales."]
    ]
  });

  L("4e-svt-besoins-animaux", "4e", "svt", 3, "Les besoins nutritifs des animaux", {
    acc: "Herbivores, carnivores, omnivores : chacun son régime, tous des besoins.",
    intro: "Contrairement aux plantes vertes, les animaux ne fabriquent pas leur matière à partir de matière minérale : ils doivent consommer des aliments d'origine végétale ou animale. Leurs besoins varient selon l'espèce, l'âge et l'activité.",
    obj: ["classer les animaux selon leur régime alimentaire", "citer les constituants des aliments et leur rôle", "relier besoins nutritifs et production animale"],
    sit: "Un éleveur de porcs nourrit ses animaux uniquement de son de maïs. Ils grandissent lentement.",
    tache: "Explique ce qui manque à la ration et propose une amélioration.",
    p: [
      ["Les régimes alimentaires", TB(["Régime", "Aliments", "Exemples"], [["Herbivore", "végétaux", "chèvre, bœuf, lapin"], ["Carnivore", "autres animaux", "lion, chat, épervier"], ["Omnivore", "végétaux et animaux", "porc, poule, être humain"]]),
        "Herbivore, carnivore, omnivore."],
      ["Les constituants des aliments", TB(["Constituant", "Rôle", "Sources"], [["Glucides, lipides", "fournir de l'énergie", "maïs, manioc, huile"], ["Protides (protéines)", "construire le corps (croissance)", "tourteau, poisson, soja"], ["Sels minéraux", "os, coquilles d'œufs", "coquillages broyés, sel"], ["Vitamines", "protéger contre les maladies", "fruits, légumes verts"], ["Eau", "indispensable à toutes les fonctions", "abreuvoir"]]),
        "Énergie, construction, protection, et de l'eau."],
      ["Une ration équilibrée", "<p>Une <strong>ration</strong> est la quantité d'aliments donnée chaque jour. Elle doit couvrir les besoins d'<strong>entretien</strong> (vivre) et de <strong>production</strong> (grandir, pondre, donner du lait).</p>" +
        EX("Le son de maïs apporte surtout de l'énergie. Pour les porcs de la situation, il faut ajouter des protéines (tourteau de soja ou de coton, farine de poisson) et des minéraux.") +
        AS("Un animal qui produit beaucoup (poule pondeuse, vache laitière) a besoin d'une ration plus riche."),
        "Ration équilibrée = entretien + production."]
    ],
    rev: ["Les animaux consomment de la matière organique.", "Régimes : herbivore, carnivore, omnivore.", "Glucides et lipides : énergie ; protides : croissance ; vitamines et minéraux : protection.", "Ration équilibrée : besoins d'entretien et de production."],
    exo: "<p>Propose une ration équilibrée pour des poules pondeuses avec : maïs, tourteau de soja, coquilles broyées, feuilles vertes. Indique le rôle de chaque aliment.</p>",
    q: [
      ["La chèvre est…", "herbivore", "carnivore", "omnivore", "Elle mange des végétaux."],
      ["Les protéines servent surtout à…", "la croissance", "donner seulement de l'énergie", "rien", "Elles construisent le corps."],
      ["Le porc est…", "omnivore", "herbivore strict", "carnivore strict", "Il mange de tout."],
      ["Les besoins de production concernent…", "la croissance, la ponte, le lait", "seulement le sommeil", "la couleur du pelage", "Ce que l'animal produit."]
    ]
  });

  /* ═══════════ HISTOIRE ═══════════ */
  L("4e-hist-esclavage-cameroun", "4e", "histoire", 1, "L'esclavage en Afrique : le cas du Cameroun", {
    acc: "Avant les traites, l'esclavage existait déjà dans certaines sociétés africaines.",
    intro: "L'esclavage est la condition d'une personne privée de liberté et considérée comme la propriété d'une autre. Il a existé dans de nombreuses sociétés, y compris au Cameroun, avant et pendant les traites négrières.",
    obj: ["définir l'esclavage", "identifier les sources d'esclaves au Cameroun", "décrire la condition des esclaves"],
    sit: "Dans un documentaire, un historien affirme que l'esclavage existait au Cameroun avant l'arrivée des Européens. Ton camarade pense que c'est faux.",
    tache: "Montre, à partir de la leçon, comment se pratiquait l'esclavage dans les sociétés camerounaises.",
    p: [
      ["Définition", D("Esclavage", "Système dans lequel une personne (l'esclave) est privée de liberté, appartient à un maître, peut être vendue, et doit travailler sans salaire.") +
        "<p>On distingue l'esclavage dit <strong>domestique</strong> (l'esclave vit dans la famille du maître) et l'esclavage <strong>marchand</strong> (l'esclave est une marchandise).</p>",
        "L'esclave est privé de liberté et appartient à un maître."],
      ["Comment devenait-on esclave ?", UL(["<strong>prisonnier de guerre</strong> ou victime de razzias ;", "<strong>dettes</strong> non payées ;", "<strong>condamnation</strong> pour un crime ;", "enfant <strong>vendu</strong> lors d'une famine ;", "<strong>rapt</strong> (enlèvement)."]) +
        EX("Au Nord, les lamidats peuls razziaient les peuples des montagnes ; sur la côte, les Duala servaient d'intermédiaires dans le commerce vers les navires européens."),
        "Guerre, dette, crime, famine, rapt."],
      ["La condition des esclaves", UL(["travaux des champs, travaux domestiques, portage ;", "pouvaient être vendus, donnés en dot ou sacrifiés lors de certaines cérémonies ;", "dans l'esclavage domestique, certains pouvaient s'intégrer à la famille au fil des générations."]) +
        AT("Même « domestique », l'esclavage est une atteinte grave à la dignité humaine. Il est aujourd'hui un crime."),
        "L'esclavage nie la dignité humaine."]
    ],
    rev: ["Esclavage : privation de liberté, propriété d'un maître.", "Domestique ou marchand.", "Sources : guerre, razzias, dettes, crimes, famines, rapts.", "Au Cameroun : razzias au Nord, intermédiaires sur la côte."],
    exo: "<p>Cite trois façons dont une personne pouvait devenir esclave et explique pourquoi l'esclavage est condamnable.</p>",
    q: [
      ["L'esclave est…", "privé de liberté", "un salarié", "un chef", "Il appartient à un maître."],
      ["Une source d'esclaves était…", "la guerre", "l'école", "le commerce du cacao", "Les prisonniers étaient réduits en esclavage."],
      ["Au Nord du Cameroun, les esclaves provenaient souvent…", "des razzias", "des écoles", "des missions", "Les lamidats razziaient les montagnards."],
      ["Aujourd'hui, l'esclavage est…", "un crime", "autorisé", "une tradition à garder", "Il est interdit et puni."]
    ]
  });

  L("4e-hist-traite-arabe", "4e", "histoire", 2, "La traite arabe", {
    acc: "Pendant plus de mille ans, des caravanes ont traversé le Sahara avec des captifs africains.",
    intro: "La traite arabe (ou traite orientale, transsaharienne) est le commerce d'esclaves africains vers l'Afrique du Nord, le Moyen-Orient et l'océan Indien. Elle a commencé dès le VIIe siècle et a duré jusqu'au XXe siècle.",
    obj: ["situer la traite arabe dans le temps et l'espace", "décrire ses routes et son organisation", "évaluer ses conséquences"],
    sit: "Sur une carte, tu vois des flèches partant du lac Tchad vers la Libye et l'Égypte. Ton professeur parle de « routes transsahariennes ».",
    tache: "Explique ce que représentent ces flèches et ce qui circulait sur ces routes.",
    p: [
      ["Dates et espaces", UL(["<strong>Période</strong> : du VIIe au début du XXe siècle.", "<strong>Zones de départ</strong> : Afrique soudanaise (région du lac Tchad, Bornou, Baguirmi), Afrique de l'Est.", "<strong>Destinations</strong> : Afrique du Nord, Arabie, Perse, Inde, îles de l'océan Indien (Zanzibar)."]),
        "Plus de mille ans de traite vers le nord et l'est."],
      ["Organisation", UL(["<strong>routes transsahariennes</strong> à travers le désert, en caravanes de chameaux ;", "<strong>routes maritimes</strong> par la mer Rouge et l'océan Indien ;", "captifs obtenus par razzias et guerres ;", "échangés contre chevaux, sel, tissus, armes ;", "esclaves employés comme domestiques, soldats, travailleurs des plantations, porteurs."]) +
        SV("Au XIXe siècle, le royaume du Bornou et les sultanats voisins du lac Tchad exportaient des captifs vers la Libye par la route du Fezzan."),
        "Caravanes à travers le Sahara, bateaux sur l'océan Indien."],
      ["Conséquences", UL(["des <strong>millions</strong> de personnes déportées ;", "forte mortalité pendant la traversée du désert ;", "insécurité et dépeuplement de certaines régions ;", "renforcement des États razzieurs."]),
        "La traite arabe a dépeuplé et déstabilisé des régions entières."]
    ],
    rev: ["Traite arabe : VIIe au XXe siècle.", "Routes transsahariennes et maritimes (océan Indien).", "Départ : Afrique soudanaise et orientale ; arrivée : Afrique du Nord, Moyen-Orient.", "Échanges : captifs contre chevaux, sel, tissus.", "Conséquences : déportation de millions de personnes, insécurité."],
    exo: "<p>Compare la traite arabe et la traite atlantique sur deux points (durée, routes).</p>",
    q: [
      ["La traite arabe a commencé vers le…", "VIIe siècle", "XVe siècle", "XIXe siècle", "Elle est la plus ancienne des traites."],
      ["Les caravanes traversaient…", "le Sahara", "l'Atlantique", "la forêt équatoriale", "Ce sont les routes transsahariennes."],
      ["Les captifs étaient souvent échangés contre…", "des chevaux et du sel", "du cacao", "des téléphones", "Produits recherchés au Sahel."],
      ["Une conséquence de la traite arabe :", "le dépeuplement de certaines régions", "l'enrichissement des captifs", "la paix générale", "Des millions de personnes ont été déportées."]
    ]
  });

  L("4e-hist-traite-atlantique", "4e", "histoire", 3, "La traite atlantique", {
    acc: "Du XVe au XIXe siècle, des millions d'Africains ont été déportés vers les Amériques.",
    intro: "La traite atlantique est le commerce d'esclaves africains vers les Amériques organisé par les Européens. Elle s'inscrit dans le « commerce triangulaire » entre l'Europe, l'Afrique et les Amériques.",
    obj: ["décrire le commerce triangulaire", "situer les côtes camerounaises dans la traite", "évaluer les conséquences pour l'Afrique"],
    sit: "Lors d'une sortie à Bimbia, près de Limbe, le guide montre les vestiges d'un ancien site de la traite.",
    tache: "Explique le rôle de ce site dans le commerce triangulaire.",
    p: [
      ["Le commerce triangulaire", TB(["Étape", "Trajet", "Marchandises"], [["1", "Europe → Afrique", "tissus, armes, alcool, pacotille"], ["2", "Afrique → Amériques (traversée de l'Atlantique)", "esclaves africains"], ["3", "Amériques → Europe", "sucre, coton, café, tabac"]]) +
        "<p>Principaux pays négriers : Portugal, Angleterre, France, Pays-Bas, Espagne.</p>",
        "Trois côtés : Europe, Afrique, Amériques."],
      ["Le Cameroun dans la traite", UL(["Les Portugais arrivent sur l'estuaire du Wouri en 1472 (Fernando Pó le nomme « Rio dos Camarões »).", "Les côtes de Douala, Bimbia et Rio del Rey sont des points d'embarquement.", "Les chefs côtiers servent d'intermédiaires entre les négriers et l'intérieur."]) +
        SV("Le site de Bimbia (Sud-Ouest) conserve des vestiges liés à la traite atlantique."),
        "Les côtes du Cameroun ont participé à la traite."],
      ["Les conséquences", UL(["entre <strong>12 et 15 millions</strong> d'Africains déportés selon les estimations ; beaucoup meurent pendant la traversée (le « passage du milieu ») ;", "dépeuplement, guerres et insécurité en Afrique ;", "retard économique et destruction de savoir-faire ;", "naissance de la diaspora africaine aux Amériques ;", "enrichissement des ports et des industries européennes."]) +
        AT("La traite atlantique est reconnue comme un crime contre l'humanité."),
        "Une tragédie dont les effets durent encore."]
    ],
    rev: ["Traite atlantique : XVe-XIXe siècle.", "Commerce triangulaire : Europe → Afrique → Amériques → Europe.", "Côtes camerounaises : Douala, Bimbia.", "12 à 15 millions de déportés.", "Crime contre l'humanité."],
    exo: "<p>Représente le commerce triangulaire par un schéma fléché et indique les marchandises de chaque trajet.</p>",
    q: [
      ["Dans le commerce triangulaire, l'Afrique fournissait…", "des esclaves", "du sucre", "des armes", "Les captifs étaient déportés vers les Amériques."],
      ["Les Portugais arrivent sur le Wouri en…", "1472", "1884", "1960", "Ils l'appellent Rio dos Camarões."],
      ["Un site de la traite au Cameroun :", "Bimbia", "Maroua", "Bertoua", "Il se trouve près de Limbe."],
      ["Les Amériques envoyaient vers l'Europe…", "du sucre, du coton, du café", "des esclaves", "de la pacotille", "Produits des plantations."]
    ]
  });

  /* ═══════════ GÉOGRAPHIE ═══════════ */
  L("4e-geo-afrique-intro", "4e", "geo", 1, "Introduction générale à l'étude de l'Afrique", {
    acc: "Un continent de 30 millions de km² et de 54 pays.",
    intro: "En 4e, la géographie étudie l'Afrique. Avant d'aborder son relief, ses climats et ses populations, il faut situer le continent et connaître ses grandes caractéristiques.",
    obj: ["situer l'Afrique dans le monde", "connaître ses dimensions et ses limites", "citer ses grandes régions"],
    sit: "Ton cousin vivant en Europe pense que « l'Afrique est un pays ». Il te demande combien d'heures il faut pour la traverser.",
    tache: "Présente-lui l'Afrique en quelques chiffres et repères.",
    p: [
      ["Situation", UL(["l'Afrique est traversée par l'<strong>équateur</strong> et par les deux tropiques (Cancer au nord, Capricorne au sud) ;", "elle est bordée par la mer Méditerranée (nord), l'océan Atlantique (ouest) et l'océan Indien (est) ;", "le canal de Suez la sépare de l'Asie, le détroit de Gibraltar de l'Europe."]),
        "Un continent à cheval sur l'équateur."],
      ["Quelques chiffres", TB(["Caractéristique", "Valeur approximative"], [["Superficie", "environ 30 millions de km² (2e continent)"], ["Nord-sud", "environ 8 000 km"], ["Est-ouest", "environ 7 500 km"], ["Nombre de pays", "54"], ["Population", "plus de 1,4 milliard d'habitants"]]),
        "30 millions de km², 54 pays."],
      ["Les grandes régions", UL(["<strong>Afrique du Nord</strong> : Maghreb, Égypte ;", "<strong>Afrique de l'Ouest</strong> : Sénégal, Nigeria, Côte d'Ivoire… ;", "<strong>Afrique centrale</strong> : Cameroun, Gabon, RCA, Tchad, Congo, RDC… ;", "<strong>Afrique de l'Est</strong> : Éthiopie, Kenya, Tanzanie… ;", "<strong>Afrique australe</strong> : Afrique du Sud, Angola, Mozambique…"]) +
        SV("Le Cameroun appartient à l'Afrique centrale et fait partie de la CEMAC et de la CEEAC."),
        "Cinq grandes régions, une très grande diversité."]
    ],
    rev: ["L'Afrique est traversée par l'équateur et les deux tropiques.", "Limites : Méditerranée, Atlantique, océan Indien.", "Environ 30 millions de km², 54 pays.", "Cinq grandes régions ; le Cameroun est en Afrique centrale."],
    exo: "<p>Sur une carte muette, place l'équateur, les tropiques, les trois mers et océans, et le Cameroun.</p>",
    q: [
      ["Combien de pays compte l'Afrique ?", "54", "12", "100", "54 États indépendants."],
      ["L'Afrique est séparée de l'Europe par…", "le détroit de Gibraltar", "le canal de Suez", "l'océan Indien", "Gibraltar sépare le Maroc de l'Espagne."],
      ["Le Cameroun est situé en Afrique…", "centrale", "australe", "du Nord", "Il fait partie de la CEMAC."],
      ["La ligne qui traverse l'Afrique en son milieu est…", "l'équateur", "le méridien de Greenwich seulement", "le tropique du Cancer", "L'équateur passe au Gabon, au Congo, en RDC, au Kenya."]
    ]
  });

  L("4e-geo-relief-sols", "4e", "geo", 2, "Le relief et les sols de l'Afrique", {
    acc: "Plateaux, cuvettes, montagnes et rift : le relief africain est massif.",
    intro: "L'Afrique est un continent de plateaux et de cuvettes, avec quelques hautes montagnes et une grande fracture à l'est : le rift. Ses sols varient selon le climat et la végétation.",
    obj: ["décrire les grandes formes du relief africain", "localiser les principaux sommets et cuvettes", "identifier les principaux types de sols"],
    sit: "Ton correspondant demande pourquoi le mont Cameroun est un volcan actif et où se trouvent les plus hauts sommets d'Afrique.",
    tache: "Présente les grands ensembles du relief africain en citant des exemples.",
    p: [
      ["Un continent de plateaux", UL(["une <strong>Afrique haute</strong> à l'est et au sud (plateaux de plus de 1 000 m) ;", "une <strong>Afrique basse</strong> au nord et à l'ouest ;", "de grandes <strong>cuvettes</strong> : cuvette du Congo, cuvette du Tchad, cuvette du Niger ;", "des <strong>plaines côtières</strong> étroites."]),
        "Plateaux et cuvettes dominent."],
      ["Montagnes et rift", TB(["Relief", "Localisation", "Altitude / remarque"], [["Kilimandjaro", "Tanzanie", "5 895 m, plus haut sommet d'Afrique"], ["Mont Kenya", "Kenya", "5 199 m"], ["Mont Cameroun", "Cameroun", "environ 4 095 m, volcan actif"], ["Atlas", "Maghreb", "chaîne plissée"], ["Rift Valley", "Afrique de l'Est", "grande fracture, lacs, volcans"]]),
        "Le Kilimandjaro est le toit de l'Afrique."],
      ["Les sols", TB(["Sol", "Milieu", "Caractéristique"], [["Sols ferralitiques", "zone équatoriale humide", "rouges, profonds, vite appauvris"], ["Sols ferrugineux", "savanes tropicales", "parfois durcis en cuirasse"], ["Sols volcaniques", "régions volcaniques (Ouest du Cameroun)", "très fertiles"], ["Sols désertiques", "Sahara, Kalahari", "pauvres, sableux ou caillouteux"]]) +
        AT("La déforestation et les feux de brousse appauvrissent les sols et favorisent l'érosion."),
        "Les sols volcaniques sont les plus fertiles."]
    ],
    rev: ["Afrique de plateaux et de cuvettes (Congo, Tchad, Niger).", "Plus haut sommet : Kilimandjaro (5 895 m).", "Mont Cameroun : volcan actif d'environ 4 095 m.", "Rift Valley à l'est.", "Sols ferralitiques, ferrugineux, volcaniques, désertiques."],
    exo: "<p>Sur une carte, localise le Kilimandjaro, le mont Cameroun, la cuvette du Congo, l'Atlas et le rift.</p>",
    q: [
      ["Le plus haut sommet d'Afrique est…", "le Kilimandjaro", "le mont Cameroun", "le mont Kenya", "5 895 m en Tanzanie."],
      ["Le mont Cameroun est…", "un volcan actif", "une chaîne plissée", "une cuvette", "Sa dernière éruption date de 2012."],
      ["Les sols les plus fertiles sont souvent…", "volcaniques", "désertiques", "cuirassés", "Riches en minéraux."],
      ["La grande fracture de l'Afrique de l'Est s'appelle…", "la Rift Valley", "l'Atlas", "le Sahel", "Elle est bordée de lacs et de volcans."]
    ]
  });

  L("4e-geo-continent-chaud", "4e", "geo", 4, "L'Afrique, un continent chaud", {
    acc: "Climat équatorial, tropical, désertique, méditerranéen : des climats surtout chauds.",
    intro: "L'Afrique est le continent le plus chaud : la plus grande partie de son territoire se situe entre les tropiques. Ses climats se distinguent surtout par la quantité et la répartition des pluies.",
    obj: ["expliquer pourquoi l'Afrique est chaude", "décrire les grands types de climat", "localiser ces climats"],
    sit: "Il pleut presque toute l'année à Kribi, alors qu'à Kousséri il ne pleut que trois mois. Pourtant, les deux villes sont au Cameroun.",
    tache: "Explique cette différence à l'aide des types de climat africains.",
    p: [
      ["Pourquoi l'Afrique est chaude", UL(["les trois quarts du continent sont situés <strong>entre les tropiques</strong> ;", "le soleil y est haut dans le ciel toute l'année ;", "les températures moyennes dépassent souvent 25 °C."]),
        "Entre les tropiques, il fait chaud toute l'année."],
      ["Les grands climats", TB(["Climat", "Localisation", "Caractéristiques"], [["Équatorial", "autour de l'équateur (Sud Cameroun, Gabon, Congo)", "chaud et humide, pluies toute l'année (plus de 1 500 mm)"], ["Tropical humide", "entre l'équateur et le Sahel", "une saison des pluies et une saison sèche"], ["Tropical sec (sahélien)", "bordure sud du Sahara (Extrême-Nord)", "pluies faibles (moins de 600 mm), longue saison sèche"], ["Désertique", "Sahara, Kalahari", "très sec, grands écarts de température"], ["Méditerranéen", "extrémités nord et sud", "été chaud et sec, hiver doux et pluvieux"]]),
        "Plus on s'éloigne de l'équateur, moins il pleut."],
      ["Lire un climat", AS("Sur un diagramme ombrothermique, un mois est sec quand les précipitations (en mm) sont inférieures au double de la température (en °C).") +
        EX("Kribi : climat équatorial ; Kousséri : climat sahélien."),
        "Diagramme ombrothermique : P < 2T = mois sec."]
    ],
    rev: ["Afrique : continent le plus chaud, surtout intertropical.", "Climats : équatorial, tropical humide, sahélien, désertique, méditerranéen.", "Les pluies diminuent en s'éloignant de l'équateur.", "Mois sec : P < 2T."],
    exo: "<p>Classe ces villes selon leur climat : Kribi, Garoua, Kousséri, Le Caire, Le Cap. <em>(équatorial : Kribi ; tropical : Garoua ; sahélien : Kousséri ; désertique : Le Caire ; méditerranéen : Le Cap)</em></p>",
    q: [
      ["Le climat du Sud du Cameroun est…", "équatorial", "désertique", "méditerranéen", "Pluies toute l'année."],
      ["Un climat avec une longue saison sèche et peu de pluies, au sud du Sahara :", "sahélien", "équatorial", "méditerranéen", "Le Sahel borde le désert."],
      ["Un mois est sec si…", "P < 2T", "P > 2T", "T > 30 °C", "Règle du diagramme ombrothermique."],
      ["L'Afrique est chaude surtout parce qu'elle est…", "située entre les tropiques", "entourée d'océans", "très montagneuse", "Le soleil y est haut toute l'année."]
    ]
  });

  /* ═══════════ ECM ═══════════ */
  L("4e-ecm-etat-nation-patrie", "4e", "ecm", 1, "État, Nation, Patrie", {
    acc: "Le Cameroun est à la fois un État, une nation et notre patrie.",
    intro: "Ces trois mots sont souvent confondus. Pourtant, chacun a un sens précis : l'État est une organisation politique, la nation une communauté humaine, la patrie la terre des pères à laquelle on est attaché.",
    obj: ["définir l'État et ses éléments", "définir la nation et la patrie", "distinguer les trois notions"],
    sit: "Pendant la levée des couleurs, ton petit frère demande pourquoi on chante « Ô Cameroun, berceau de nos ancêtres » et ce que veut dire « mourir pour la patrie ».",
    tache: "Explique-lui la différence entre État, nation et patrie.",
    p: [
      ["L'État", D("L'État", "Organisation politique d'une population vivant sur un territoire délimité, sous l'autorité d'un gouvernement souverain.") +
        TB(["Élément", "Au Cameroun"], [["Un territoire", "environ 475 000 km²"], ["Une population", "plus de 27 millions d'habitants"], ["Un pouvoir politique souverain", "institutions : Président de la République, Parlement, justice"]]),
        "Territoire + population + pouvoir souverain = État."],
      ["La nation", D("La nation", "Communauté humaine qui a conscience de son unité, fondée sur une histoire commune, des valeurs partagées et la volonté de vivre ensemble.") +
        "<p>La nation camerounaise réunit des peuples aux langues et cultures différentes, unis par une même histoire et un même destin.</p>",
        "La nation = la volonté de vivre ensemble."],
      ["La patrie", D("La patrie", "Pays de ses ancêtres, auquel on est attaché par l'affection et le devoir.") +
        UL(["L'amour de la patrie s'appelle le <strong>patriotisme</strong>.", "Il se manifeste par le respect des symboles, le travail, la défense du pays, le paiement des impôts."]) +
        AT("Le patriotisme n'est pas le mépris des autres peuples : on peut aimer sa patrie et respecter les autres."),
        "Aimer et servir sa patrie : le patriotisme."]
    ],
    rev: ["État : territoire, population, pouvoir souverain.", "Nation : communauté consciente de son unité.", "Patrie : terre des ancêtres, objet d'attachement.", "Patriotisme : amour et service de la patrie."],
    exo: "<p>Complète : Le Cameroun est un ___ car il a un territoire, une population et un gouvernement. Les Camerounais forment une ___. Pour eux, le Cameroun est leur ___. <em>(État ; nation ; patrie)</em></p>",
    q: [
      ["Les trois éléments de l'État sont…", "territoire, population, pouvoir souverain", "drapeau, hymne, devise", "langue, religion, ethnie", "Ce sont ses éléments constitutifs."],
      ["La nation repose surtout sur…", "la volonté de vivre ensemble", "une seule langue", "une seule ethnie", "Elle unit des peuples divers."],
      ["L'amour de la patrie s'appelle…", "le patriotisme", "le tribalisme", "le régionalisme", "Patrie → patriotisme."],
      ["La patrie est…", "le pays des ancêtres", "une administration", "un parti politique", "Pays des pères."]
    ]
  });

  L("4e-ecm-symboles", "4e", "ecm", 2, "Les symboles nationaux", {
    acc: "Vert-rouge-jaune, une étoile d'or : le drapeau nous rassemble.",
    intro: "Les symboles nationaux représentent l'État et la nation. Ils sont fixés par la Constitution et doivent être respectés par tous les citoyens.",
    obj: ["citer les symboles nationaux du Cameroun", "décrire le drapeau et sa signification", "adopter le comportement attendu devant ces symboles"],
    sit: "Lors de la levée des couleurs, des élèves continuent de bavarder et de marcher pendant l'hymne national.",
    tache: "Explique ce que représentent le drapeau et l'hymne et le comportement à adopter.",
    p: [
      ["Les symboles", TB(["Symbole", "Description"], [["Le drapeau", "trois bandes verticales vert, rouge, jaune ; une étoile d'or au centre de la bande rouge"], ["L'hymne national", "« Ô Cameroun, berceau de nos ancêtres »"], ["La devise", "Paix – Travail – Patrie"], ["Les armoiries", "écusson portant la carte du pays, la balance de la justice, la devise"], ["Le sceau", "sert à authentifier les actes officiels"]]),
        "Drapeau, hymne, devise, armoiries, sceau."],
      ["La signification du drapeau", UL(["<strong>vert</strong> : la forêt du Sud, l'espérance ;", "<strong>rouge</strong> : l'unité, le sang versé pour l'indépendance ;", "<strong>jaune</strong> : le soleil et les savanes du Nord, la prospérité ;", "<strong>étoile</strong> : l'unité nationale."]),
        "Vert, rouge, jaune et l'étoile de l'unité."],
      ["Le respect des symboles", UL(["s'arrêter et se tenir au garde-à-vous pendant l'hymne ;", "ne pas parler, ne pas marcher, enlever son chapeau ;", "ne jamais salir, déchirer ou brûler le drapeau ;", "chanter l'hymne avec dignité."]) +
        AT("L'outrage aux symboles nationaux est puni par la loi."),
        "Respecter les symboles, c'est respecter la nation."]
    ],
    rev: ["Symboles : drapeau, hymne, devise, armoiries, sceau.", "Drapeau : vert, rouge, jaune, étoile d'or.", "Devise : Paix – Travail – Patrie.", "Pendant l'hymne : garde-à-vous, silence."],
    exo: "<p>Dessine le drapeau du Cameroun et écris la signification de chaque couleur.</p>",
    q: [
      ["L'étoile du drapeau est placée sur la bande…", "rouge", "verte", "jaune", "Au centre du drapeau."],
      ["La devise du Cameroun est…", "Paix – Travail – Patrie", "Unité – Progrès – Justice", "Liberté – Égalité – Fraternité", "Elle figure sur les armoiries."],
      ["Pendant l'hymne national, on…", "se tient au garde-à-vous", "continue de marcher", "bavarde", "C'est une marque de respect."],
      ["Le vert du drapeau rappelle…", "la forêt et l'espérance", "le désert", "la mer", "La forêt du Sud."]
    ]
  });

  L("4e-ecm-executif", "4e", "ecm", 5, "Le pouvoir exécutif", {
    acc: "Le Président de la République et le Gouvernement font appliquer les lois.",
    intro: "Au Cameroun, comme dans la plupart des États, le pouvoir est séparé en trois : exécutif, législatif, judiciaire. Le pouvoir exécutif est chargé d'appliquer les lois et de diriger la politique de la nation.",
    obj: ["définir le pouvoir exécutif", "décrire le rôle du Président de la République", "décrire le rôle du Gouvernement"],
    sit: "Aux informations, on annonce que « le Président de la République a nommé un nouveau ministre de l'Éducation de base ». Ta sœur demande qui fait quoi dans l'État.",
    tache: "Explique-lui la composition et le rôle du pouvoir exécutif.",
    p: [
      ["La séparation des pouvoirs", TB(["Pouvoir", "Rôle", "Institutions"], [["Exécutif", "appliquer les lois, gouverner", "Président de la République, Gouvernement"], ["Législatif", "voter les lois, contrôler le Gouvernement", "Parlement : Assemblée nationale et Sénat"], ["Judiciaire", "juger, faire respecter les lois", "Cour suprême, cours et tribunaux"]]),
        "Trois pouvoirs séparés."],
      ["Le Président de la République", UL(["chef de l'État, élu au suffrage universel direct pour <strong>7 ans</strong> ;", "garant de la Constitution, de l'unité nationale et de l'intégrité du territoire ;", "chef des forces armées ;", "nomme le Premier ministre et, sur sa proposition, les membres du Gouvernement ;", "promulgue les lois ; peut dissoudre l'Assemblée nationale."]),
        "Élu pour 7 ans, chef de l'État et des armées."],
      ["Le Gouvernement", UL(["dirigé par le <strong>Premier ministre</strong>, chef du Gouvernement ;", "composé de ministres, ministres délégués et secrétaires d'État ;", "chaque ministère gère un secteur (MINESEC : enseignements secondaires ; MINSANTE : santé) ;", "met en œuvre la politique définie par le Président de la République."]) +
        SV("Le Premier ministre est responsable devant l'Assemblée nationale."),
        "Le Premier ministre dirige le Gouvernement."]
    ],
    rev: ["Trois pouvoirs : exécutif, législatif, judiciaire.", "Exécutif : Président de la République et Gouvernement.", "Président élu pour 7 ans au suffrage universel direct.", "Premier ministre : chef du Gouvernement ; ministres : secteurs."],
    exo: "<p>Cite trois ministères du Gouvernement camerounais et dis à quel domaine chacun correspond.</p>",
    q: [
      ["Le pouvoir exécutif est chargé…", "d'appliquer les lois", "de voter les lois", "de juger", "Il gouverne."],
      ["Le Président de la République est élu pour…", "7 ans", "4 ans", "10 ans", "Selon la Constitution."],
      ["Le chef du Gouvernement est…", "le Premier ministre", "le Président du Sénat", "le gouverneur", "Il dirige les ministres."],
      ["Le MINESEC s'occupe…", "des enseignements secondaires", "de la santé", "des finances", "Ministère des Enseignements secondaires."]
    ]
  });
})();
