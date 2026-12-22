/* Leçons GRATUITES des classes intermédiaires — 6e (22/12/2026).
   Pour que chaque matière de 6e ait au moins trois leçons rédigées en attendant les épreuves :
   français, anglais, informatique, langues nationales, cultures nationales, latin, sciences, EPS, arts,
   travail manuel, ESF, orientation-conseil. Rattachement par rang de la progression MINESEC 2026-2027,
   en commençant par la séquence 1. Gabarit court : situation de vie (APC), trois parties, révision,
   exercice, quiz. Aucun texte d'auteur : les exemples sont rédigés pour la leçon. */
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
  /* q = [question, bonne réponse, leurre, leurre, explication] : la bonne réponse change de place. */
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
  L("6e-fr-accord-sujet-verbe", "6e", "francais", 3, "L'accord du verbe avec son sujet", {
    acc: "« Les élèves de la classe chante » ? Non : le verbe s'accorde avec son sujet.",
    intro: "Dans une phrase, le verbe change de forme selon la personne et le nombre de son sujet. Pour bien accorder, il faut d'abord trouver le vrai sujet, même quand il est loin du verbe.",
    obj: ["trouver le sujet d'un verbe", "accorder le verbe dans le cas général", "maîtriser les cas particuliers les plus fréquents"],
    sit: "Dans sa rédaction, Ngono a écrit : « Les mangues du vieux manguier tombe chaque soir. » La maîtresse a souligné le verbe en rouge.",
    tache: "Trouve le sujet du verbe, explique la faute et corrige la phrase.",
    p: [
      ["Trouver le sujet", D("Le sujet", "Le sujet est le mot ou le groupe de mots qui fait l'action ou dont on dit quelque chose. On le trouve en posant la question <strong>« Qui est-ce qui ? »</strong> ou <strong>« Qu'est-ce qui ? »</strong> avant le verbe.") +
        EX("Les mangues du vieux manguier <u>tombent</u>. — Qu'est-ce qui tombe ? <em>les mangues</em> (et non « le manguier »).") +
        AS("Encadre le sujet par <em>c'est… qui</em> : « <strong>Ce sont</strong> les mangues <strong>qui</strong> tombent. »"),
        "Je cherche toujours le sujet avec « Qui est-ce qui ? » avant d'accorder."],
      ["Le cas général", "<p>Le verbe s'accorde en <strong>personne</strong> (1re, 2e, 3e) et en <strong>nombre</strong> (singulier, pluriel) avec son sujet.</p>" +
        TB(["Sujet", "Verbe « chanter » au présent"], [["je", "chante"], ["tu", "chantes"], ["il, elle, on, Paul", "chante"], ["nous", "chantons"], ["vous", "chantez"], ["ils, elles, les enfants", "chantent"]]) +
        EX("Plusieurs sujets valent un pluriel : <em>Abena et sa sœur <u>vendent</u> des beignets.</em>"),
        "Deux sujets au singulier = un verbe au pluriel."],
      ["Les cas particuliers", UL([
        "<strong>Sujet inversé</strong> : « Dans la cour jouent les petits. » — Qui est-ce qui joue ? les petits → pluriel.",
        "<strong>Sujet éloigné</strong> : « Les élèves, fatigués par la longue marche, <u>s'assoient</u>. »",
        "<strong>Pronom relatif qui</strong> : le verbe s'accorde avec l'antécédent : « C'est moi qui <u>ai</u> gagné », « C'est toi qui <u>as</u> gagné ».",
        "<strong>Sujets de personnes différentes</strong> : « Toi et moi <u>irons</u> » (nous) ; « Toi et ton frère <u>irez</u> » (vous)."]) +
        AT("Le pronom COD placé devant le verbe n'est pas le sujet : « Je les <u>regarde</u> » (et non « regardent »)."),
        "Un mot placé juste avant le verbe n'est pas forcément son sujet."]
    ],
    rev: ["Le sujet répond à « Qui est-ce qui ? » / « Qu'est-ce qui ? ».", "Le verbe s'accorde en personne et en nombre avec le sujet.", "Plusieurs sujets = verbe au pluriel.", "Après « qui », le verbe s'accorde avec l'antécédent.", "« les », « leur » devant le verbe ne sont pas sujets."],
    exo: "<p>Corrige les verbes : 1. Les cahiers de Mballa est neufs. 2. C'est moi qui a fini. 3. Dans le champ travaille mes oncles. 4. Ma mère et ma tante prépare le ndolè. <em>(sont ; ai ; travaillent ; préparent)</em></p>",
    q: [
      ["« Les enfants du quartier ___ au ballon. »", "jouent", "joue", "jouons", "Qui est-ce qui joue ? les enfants : 3e personne du pluriel."],
      ["« C'est toi qui ___ raison. »", "as", "a", "avons", "Qui reprend « toi » : 2e personne du singulier."],
      ["Dans « Je les appelle », le sujet est…", "je", "les", "appelle", "« les » est COD ; le sujet est « je »."],
      ["« Toi et moi ___ au marché. »", "irons", "irez", "iront", "Toi et moi = nous."]
    ]
  });

  L("6e-fr-majuscules", "6e", "francais", 4, "Majuscules et minuscules : quand les utiliser ?", {
    acc: "« yaoundé », « lundi », « Mars » : où mettre la majuscule ?",
    intro: "La majuscule n'est pas une décoration : elle signale le début d'une phrase et les noms propres. Une majuscule oubliée ou mal placée est comptée comme une faute.",
    obj: ["placer la majuscule en début de phrase", "reconnaître les noms propres", "éviter les majuscules inutiles"],
    sit: "Kevin écrit une carte d'invitation : « samedi 14 mars, venez fêter mon anniversaire à douala chez la famille ekane. »",
    tache: "Relève les mots qui doivent prendre une majuscule et recopie la carte correctement.",
    p: [
      ["La majuscule de début de phrase", "<p>On met une majuscule :</p>" + UL(["au <strong>premier mot d'une phrase</strong> ;", "après un point (.), un point d'interrogation (?), un point d'exclamation (!) ;", "au début d'une parole rapportée, après les deux-points et le guillemet : Il dit : « Viens vite. »"]) +
        AT("Après une virgule ou un point-virgule, on continue en minuscule."), "Point final, point d'interrogation, point d'exclamation : la phrase suivante commence par une majuscule."],
      ["Les noms propres", "<p>Le <strong>nom propre</strong> désigne une personne, un lieu ou une chose unique : il prend toujours une majuscule.</p>" +
        TB(["Catégorie", "Exemples"], [["Personnes, familles", "Abena, Monsieur Ekane, les Mbarga"], ["Villes, pays, régions", "Douala, le Cameroun, l'Adamaoua"], ["Fleuves, montagnes, mers", "la Sanaga, le mont Cameroun, l'océan Atlantique"], ["Habitants", "les Camerounais, une Nigériane"], ["Établissements, fêtes", "le lycée Joss, la fête de l'Unité"]]),
        "Un nom propre prend toujours une majuscule, où qu'il soit dans la phrase."],
      ["Les minuscules à respecter", UL(["Les <strong>jours</strong> et les <strong>mois</strong> : lundi, mars, décembre.", "Les <strong>langues</strong> et les adjectifs de nationalité : il parle français ; un plat camerounais.", "Les <strong>noms communs</strong> : la ville, le fleuve, le lycée (sauf s'ils font partie du nom propre)."]) +
        EX("Les <u>Camerounais</u> (nom d'habitants) aiment le football <u>camerounais</u> (adjectif)."),
        "Habitant = majuscule ; adjectif ou langue = minuscule."]
    ],
    rev: ["Majuscule au début de chaque phrase.", "Majuscule à tous les noms propres (personnes, lieux, fêtes).", "Majuscule aux noms d'habitants : les Camerounais.", "Minuscule aux jours, aux mois, aux langues et aux adjectifs de nationalité."],
    exo: "<p>Recopie : « le lundi, les élèves du lycée de bafia parlent français et anglais. ils visitent la sanaga en mars. » <em>(Le… Bafia… Ils… Sanaga ; lundi, français, anglais, mars restent en minuscule.)</em></p>",
    q: [
      ["Quel mot prend une majuscule ?", "Garoua", "lundi", "anglais", "Garoua est un nom propre de ville."],
      ["« Les ___ aiment le makossa. »", "Camerounais", "camerounais", "CAMEROUNAIS", "Nom d'habitants : majuscule."],
      ["Les mois de l'année s'écrivent…", "en minuscule", "avec une majuscule", "en capitales", "On écrit : en mars, en août."],
      ["Après un point d'interrogation, le mot suivant…", "prend une majuscule", "reste en minuscule", "prend des guillemets", "Une nouvelle phrase commence."]
    ]
  });

  L("6e-fr-portrait-moral", "6e", "francais", 6, "Rédiger le portrait moral d'une personne", {
    acc: "Décrire quelqu'un, ce n'est pas seulement dire qu'il est grand : c'est montrer qui il est.",
    intro: "Le portrait moral présente le caractère, les qualités, les défauts et les habitudes d'une personne. Pour qu'il soit vivant, on illustre chaque trait de caractère par un comportement.",
    obj: ["distinguer portrait physique et portrait moral", "employer un vocabulaire précis du caractère", "organiser un portrait en paragraphes"],
    sit: "Pour le journal du collège, la rubrique « Nos héros du quotidien » demande le portrait d'une personne admirée dans le quartier.",
    tache: "Rédige en une dizaine de lignes le portrait moral de cette personne en illustrant chaque qualité par une action.",
    p: [
      ["Portrait physique, portrait moral", D("Le portrait moral", "Il décrit l'intérieur d'une personne : son caractère, ses sentiments, ses qualités, ses défauts, ses goûts. Le portrait physique décrit son apparence (taille, visage, vêtements).") +
        EX("Physique : « Tante Ewodo est petite et porte toujours un foulard bleu. » — Moral : « Tante Ewodo est généreuse : elle partage son repas avec les enfants du voisin. »"),
        "Le portrait moral répond à la question : quel genre de personne est-ce ?"],
      ["Le vocabulaire du caractère", TB(["Qualités", "Défauts"], [["généreux, serviable", "égoïste, avare"], ["courageux, travailleur", "paresseux, négligent"], ["honnête, juste", "menteur, hypocrite"], ["patient, calme", "coléreux, impatient"], ["modeste, poli", "orgueilleux, insolent"]]) +
        AS("Montre au lieu de dire : au lieu de « il est travailleur », écris « il est au champ avant le lever du soleil »."),
        "Chaque trait de caractère est prouvé par un comportement."],
      ["Organiser son portrait", UL(["<strong>Introduction</strong> : qui est la personne, quel lien avec toi, ton impression générale.", "<strong>Développement</strong> : un paragraphe par trait de caractère, avec un exemple concret.", "<strong>Conclusion</strong> : ce que cette personne t'apprend ou ce que tu ressens pour elle."]) +
        AT("Évite la liste d'adjectifs sans exemple : le lecteur ne voit rien."),
        "Introduction, un paragraphe par qualité, conclusion."]
    ],
    rev: ["Le portrait moral décrit le caractère, pas l'apparence.", "Utiliser un vocabulaire précis : généreux, honnête, coléreux…", "Illustrer chaque trait par une action.", "Plan : présentation, traits illustrés, impression finale."],
    exo: "<p>Pour chaque qualité, écris une phrase qui la montre sans la nommer : 1. généreux ; 2. courageux ; 3. patient.</p>",
    q: [
      ["« Il partage toujours son goûter » montre qu'il est…", "généreux", "avare", "orgueilleux", "Partager est le signe de la générosité."],
      ["Lequel appartient au portrait moral ?", "Elle est honnête.", "Elle a les yeux noirs.", "Elle porte un pagne.", "L'honnêteté est un trait de caractère."],
      ["Le contraire de « modeste » est…", "orgueilleux", "poli", "patient", "L'orgueilleux se croit supérieur."],
      ["Dans un bon portrait, chaque qualité est…", "illustrée par un exemple", "répétée trois fois", "écrite en majuscules", "L'exemple rend le portrait vivant."]
    ]
  });

  /* ═══════════ ANGLAIS ═══════════ */
  L("6e-en-introduce", "6e", "anglais", 1, "Introducing yourself and others", {
    acc: "Hello! My name is Ayuk. I am eleven. And you?",
    intro: "On the first day at school, you meet new classmates. In English, a few simple sentences are enough to introduce yourself and to present a friend.",
    obj: ["greet people", "give personal information (name, age, address, school)", "introduce another person"],
    sit: "A new pupil from Bamenda arrives in your class. The teacher asks you to welcome him in English.",
    tache: "Greet him, introduce yourself in four sentences and present him to a classmate.",
    p: [
      ["Greetings", TB(["Greeting", "Answer"], [["Hello! / Hi!", "Hello! / Hi!"], ["Good morning (before 12 noon)", "Good morning"], ["Good afternoon / Good evening", "Good afternoon / Good evening"], ["How are you?", "I'm fine, thank you. And you?"], ["Nice to meet you.", "Nice to meet you too."]]),
        "Good night is said when you leave or go to bed, not to greet."],
      ["Talking about yourself", UL(["My name is Ayuk. / I am Ayuk.", "I am eleven (years old).", "I live in Buea.", "I am in Form One at GBHS Buea.", "I like football and music."]) +
        EX("<em>What is your name?</em> — My name is Ngozi. <em>How old are you?</em> — I am twelve. <em>Where do you live?</em> — I live in Limbe.", "Questions and answers"),
        "What is your name? How old are you? Where do you live?"],
      ["Introducing someone", "<p>To present a friend, use <strong>this is</strong> + name, then give information with <strong>he</strong> (boy) or <strong>she</strong> (girl).</p>" +
        EX("<em>This is Ebai. He is eleven. He lives in Kumba. He likes drawing.</em>") +
        AT("Say <em>I am eleven</em>, not <em>I have eleven</em>: age uses the verb <strong>to be</strong>."),
        "This is… He is… / She is…"]
    ],
    rev: ["Greet: Hello, Good morning, How are you?", "Introduce yourself: My name is… I am… I live in…", "Age: I am eleven (verb to be).", "Present a friend: This is… He / She is…"],
    exo: "<p>Write five sentences to introduce yourself (name, age, town, school, what you like), then three sentences to present your best friend.</p>",
    q: [
      ["How do you say your age?", "I am twelve.", "I have twelve.", "I do twelve.", "Age uses the verb to be."],
      ["You meet your teacher at 8 a.m. You say:", "Good morning", "Good night", "Good evening", "Before noon: good morning."],
      ["« ___ is my friend Mary. »", "This", "These", "Those", "One person near you: this."],
      ["Answer to « How are you? »", "I'm fine, thank you.", "I'm Paul.", "I'm in Form One.", "It asks about your health."]
    ]
  });

  L("6e-en-pronouns", "6e", "anglais", 2, "Personal pronouns and possessive pronouns", {
    acc: "I, you, he, she… and mine, yours, his, hers!",
    intro: "Pronouns replace nouns so that we do not repeat them. Personal pronouns are subjects of verbs; possessive pronouns show who owns something.",
    obj: ["use subject personal pronouns", "use possessive pronouns", "avoid repeating nouns"],
    sit: "During break, many pupils have the same blue pen. Everyone says « It is my pen! »",
    tache: "Use possessive pronouns to say whose pen each one is.",
    p: [
      ["Subject personal pronouns", TB(["Person", "Singular", "Plural"], [["1st", "I", "we"], ["2nd", "you", "you"], ["3rd", "he (boy), she (girl), it (thing, animal)", "they"]]) +
        EX("<em>Mary is my sister. <u>She</u> is ten.</em> — <em>The dog is black. <u>It</u> is old.</em>"),
        "I always takes a capital letter."],
      ["Possessive pronouns", TB(["Pronoun", "Possessive pronoun", "Example"], [["I", "mine", "This book is mine."], ["you", "yours", "Is this bag yours?"], ["he", "his", "The bike is his."], ["she", "hers", "The doll is hers."], ["we", "ours", "The classroom is ours."], ["they", "theirs", "The house is theirs."]]),
        "A possessive pronoun stands alone: it is not followed by a noun."],
      ["Do not confuse", "<p>A possessive <strong>adjective</strong> comes before a noun (<em>my pen</em>); a possessive <strong>pronoun</strong> replaces it (<em>mine</em>).</p>" +
        EX("<em>This is my pen. → This pen is mine.</em><br><em>That is her bag. → That bag is hers.</em>") +
        AT("No apostrophe: <em>yours, hers, ours, theirs</em> (never « your's »)."),
        "my pen = mine; her bag = hers."]
    ],
    rev: ["Subject pronouns: I, you, he, she, it, we, you, they.", "Possessive pronouns: mine, yours, his, hers, ours, yours, theirs.", "Possessive pronoun = no noun after it.", "No apostrophe in yours, hers, ours, theirs."],
    exo: "<p>Rewrite with a possessive pronoun: 1. It is my ruler. 2. These are their books. 3. Is this your cap? 4. The ball is our ball. <em>(mine; theirs; yours; ours)</em></p>",
    q: [
      ["« Paul is tall. ___ plays basketball. »", "He", "She", "It", "Paul is a boy: he."],
      ["« This bag is Mary's. It is ___. »", "hers", "his", "her", "Mary is a girl: hers."],
      ["« The books belong to us. They are ___. »", "ours", "our", "us", "Possessive pronoun of we: ours."],
      ["Which is correct?", "This pen is mine.", "This pen is my.", "This is mine pen.", "Mine stands alone, without a noun."]
    ]
  });

  L("6e-en-new-friends", "6e", "anglais", 3, "Making new acquaintances: words and expressions", {
    acc: "Where are you from? What do you like? Let's be friends!",
    intro: "To make new friends, we ask questions and give answers about ourselves. Learn the useful words and expressions for a first conversation.",
    obj: ["ask polite questions to a new person", "use vocabulary about origin, hobbies and school", "end a conversation politely"],
    sit: "At the start of the school year, a pupil from Garoua sits next to you and looks shy.",
    tache: "Write a short dialogue of six lines in which you get to know each other.",
    p: [
      ["Useful questions", UL(["What's your name?", "Where are you from? — I'm from Garoua.", "Which class are you in? — I'm in Form One.", "What's your favourite subject? — My favourite subject is science.", "What do you like doing? — I like reading and dancing."]),
        "Where are you from? = d'où viens-tu ?"],
      ["Vocabulary", TB(["Word", "Meaning"], [["a classmate", "un camarade de classe"], ["a neighbour", "un voisin"], ["a hobby", "un loisir"], ["a friend / friendship", "un ami / l'amitié"], ["to meet", "rencontrer"], ["to share", "partager"]]),
        "A classmate is in your class; a neighbour lives near you."],
      ["A short dialogue", EX("<em>A: Hi! I'm Fon. What's your name?<br>B: I'm Aïcha. Nice to meet you.<br>A: Nice to meet you too. Where are you from?<br>B: I'm from Garoua. And you?<br>A: I'm from Bafoussam. Do you like football?<br>B: Yes, I do! See you later.</em>", "Dialogue") +
        AS("To end politely: <em>See you later! Goodbye! Have a nice day!</em>"),
        "Start with a greeting, end with a goodbye."]
    ],
    rev: ["Ask: What's your name? Where are you from? What do you like?", "Vocabulary: classmate, neighbour, hobby, friend.", "Answer with full sentences: I'm from…, I like…", "End: See you later, Goodbye."],
    exo: "<p>Complete: A: Where are you ___? B: I'm ___ Ebolowa. A: What do you like ___? B: I like singing. <em>(from; from; doing)</em></p>",
    q: [
      ["« Where are you from? » asks about your…", "origin", "age", "class", "It asks where you come from."],
      ["A person in your class is a…", "classmate", "neighbour", "teacher", "Classmate = camarade de classe."],
      ["To end a conversation you say:", "See you later!", "Nice to meet you!", "How old are you?", "It is a way of saying goodbye."],
      ["« I like ___ football. »", "playing", "play", "plays", "After like, we use the -ing form."]
    ]
  });

  /* ═══════════ INFORMATIQUE ═══════════ */
  L("6e-info-usages-ia", "6e", "info", 2, "Importance et usages de l'intelligence artificielle", {
    acc: "Traduire, soigner, cultiver : l'IA aide déjà dans beaucoup de métiers.",
    intro: "L'intelligence artificielle n'est pas réservée aux films. Elle est utilisée à l'école, à l'hôpital, dans les champs et dans nos téléphones. Connaître ses usages aide à mieux l'utiliser.",
    obj: ["citer des domaines d'utilisation de l'IA", "expliquer pourquoi l'IA est utile", "donner des exemples camerounais"],
    sit: "Le père de Mbappé, agriculteur à Foumbot, a entendu qu'une application peut reconnaître les maladies des feuilles de tomate avec une photo.",
    tache: "Explique-lui comment l'IA peut l'aider et cite deux autres domaines où elle est utile.",
    p: [
      ["Pourquoi l'IA est importante", UL(["Elle traite très vite de grandes quantités d'informations.", "Elle aide à prendre des décisions (diagnostic, prévision).", "Elle fait gagner du temps sur des tâches répétitives.", "Elle rend des services à distance (traduction, réponses aux questions)."]),
        "L'IA est utile parce qu'elle analyse vite beaucoup de données."],
      ["Les domaines d'utilisation", TB(["Domaine", "Exemple d'usage"], [["Santé", "repérer une maladie sur une radiographie"], ["Agriculture", "reconnaître une maladie de la plante sur une photo"], ["Éducation", "assistant qui explique une leçon, correction d'exercices"], ["Transport", "calcul du meilleur itinéraire, prévision des embouteillages"], ["Communication", "traduction automatique, sous-titres"], ["Sécurité", "détection de fraude sur le paiement mobile"]]),
        "Santé, agriculture, éducation, transport, communication : l'IA est partout."],
      ["L'IA au service de tous", "<p>Au Cameroun, l'IA peut aider à traduire entre le français, l'anglais et les langues nationales, à conseiller les agriculteurs, à guider les élèves dans leurs révisions.</p>" +
        AT("L'IA aide l'humain mais ne le remplace pas : c'est le médecin qui soigne, l'enseignant qui évalue, l'agriculteur qui décide."),
        "L'IA est un outil au service de l'humain."]
    ],
    rev: ["L'IA traite vite beaucoup d'informations.", "Domaines : santé, agriculture, éducation, transport, communication.", "Exemples : diagnostic, traduction, itinéraire, assistant de révision.", "L'humain garde la décision."],
    exo: "<p>Pour chaque domaine, imagine un usage de l'IA utile dans ta ville : santé, marché, école.</p>",
    q: [
      ["Reconnaître une maladie de feuille sur une photo est un usage de l'IA en…", "agriculture", "transport", "musique", "Il s'agit des cultures."],
      ["La traduction automatique concerne surtout…", "la communication", "la santé", "la sécurité", "Elle aide à se comprendre entre langues."],
      ["Qui garde la décision finale ?", "l'humain", "l'IA", "le téléphone", "L'IA aide mais ne décide pas à notre place."],
      ["L'IA est utile car elle…", "analyse vite beaucoup de données", "ne se trompe jamais", "remplace les enseignants", "Sa force est la vitesse de traitement."]
    ]
  });

  /* ═══════════ LANGUES NATIONALES ═══════════ */
  L("6e-ln-diversite", "6e", "ln", 1, "Les notions liées à la diversité linguistique", {
    acc: "Langue, dialecte, langue maternelle, langue véhiculaire : de quoi parle-t-on ?",
    intro: "Le Cameroun est un des pays les plus riches en langues au monde. Avant de les étudier, il faut comprendre les mots que l'on utilise pour en parler.",
    obj: ["définir langue, dialecte, langue maternelle", "distinguer langue officielle, nationale et véhiculaire", "expliquer ce qu'est la diversité linguistique"],
    sit: "Ton cousin dit que le ghomálá' n'est « qu'un patois » et que seuls le français et l'anglais sont de vraies langues.",
    tache: "Explique-lui, avec les notions de la leçon, pourquoi le ghomálá' est une langue à part entière.",
    p: [
      ["Langue et dialecte", D("Une langue", "C'est un système de sons, de mots et de règles qui permet à une communauté de communiquer. Le ghomálá', l'ewondo, le fulfulde, le duala sont des langues.") +
        D("Un dialecte", "C'est une variété d'une même langue parlée dans une région ; les locuteurs de deux dialectes se comprennent assez bien.") +
        AT("Le mot « patois » est méprisant : toute langue a une grammaire et peut tout exprimer."),
        "Toutes les langues ont une grammaire : il n'y a pas de « petite » langue."],
      ["Les statuts des langues", TB(["Notion", "Définition", "Exemple"], [["Langue maternelle", "première langue apprise dans la famille", "le bassa pour un enfant d'Édéa"], ["Langue officielle", "langue de l'administration et de l'école", "français et anglais"], ["Langue nationale", "langue parlée par un peuple du pays", "le basaá, le mbum, le bulu"], ["Langue véhiculaire", "langue commune à des locuteurs de langues différentes", "le fulfulde au Nord, le pidgin English"]]),
        "Au Cameroun : deux langues officielles et plus de 250 langues nationales."],
      ["La diversité linguistique", D("Diversité linguistique", "C'est la présence de nombreuses langues différentes dans un même espace.") +
        "<p>Le <strong>bilinguisme</strong> est le fait de parler deux langues ; le <strong>multilinguisme</strong>, plusieurs. Beaucoup d'élèves camerounais parlent une langue nationale, le français et l'anglais.</p>" +
        SV("Le Cameroun est souvent appelé « l'Afrique en miniature » aussi pour la variété de ses langues."),
        "Parler plusieurs langues est une richesse."]
    ],
    rev: ["Langue : système de communication d'une communauté.", "Dialecte : variété régionale d'une langue.", "Langues officielles : français et anglais ; langues nationales : plus de 250.", "Langue véhiculaire : fulfulde, pidgin English.", "Diversité linguistique = richesse."],
    exo: "<p>Cite ta langue maternelle (ou celle de tes parents), une langue officielle et une langue véhiculaire de ta région.</p>",
    q: [
      ["La première langue apprise en famille est la langue…", "maternelle", "officielle", "véhiculaire", "Elle est apprise dès la petite enfance."],
      ["Les langues officielles du Cameroun sont…", "le français et l'anglais", "le duala et le bulu", "le fulfulde et le pidgin", "Ce sont les langues de l'administration."],
      ["Le fulfulde dans le Grand Nord est une langue…", "véhiculaire", "morte", "étrangère", "Il sert entre locuteurs de langues différentes."],
      ["Parler plusieurs langues s'appelle…", "le multilinguisme", "le dialecte", "la traduction", "Multi = plusieurs."]
    ]
  });

  L("6e-ln-situation", "6e", "ln", 2, "La situation géographique de quelques langues camerounaises", {
    acc: "Le duala sur la côte, le fulfulde au Nord, le ghomálá' à l'Ouest : chaque langue a sa terre.",
    intro: "Les langues camerounaises sont liées aux régions où vivent leurs locuteurs. Savoir où l'on parle une langue aide à comprendre l'histoire et la culture de ses habitants.",
    obj: ["situer des langues dans les régions du Cameroun", "associer une langue à un peuple", "comprendre le rôle des migrations"],
    sit: "Pendant les vacances, ta famille voyage de Douala à Maroua en passant par Bafoussam et Ngaoundéré.",
    tache: "Dis quelle langue tu pourrais entendre dans chaque ville traversée.",
    p: [
      ["Des langues et des régions", TB(["Région", "Quelques langues"], [["Littoral", "duala, basaá, bakoko"], ["Centre", "ewondo, eton, bafia"], ["Sud", "bulu, ntumu, mvae"], ["Ouest", "ghomálá', fe'efe'e, medumba, yemba"], ["Nord-Ouest", "lamnso', mungaka, kom"], ["Adamaoua", "fulfulde, mbum, gbaya"], ["Nord, Extrême-Nord", "fulfulde, mafa, tupuri, kanuri"], ["Est", "gbaya, maka, baka"]]),
        "Chaque région a plusieurs langues, pas une seule."],
      ["Les langues qui voyagent", "<p>Avec l'exode rural, des langues se parlent aussi en ville : à Douala ou à Yaoundé, on entend presque toutes les langues du pays. Certaines débordent les frontières : le fulfulde est parlé jusqu'au Sénégal, le kanuri au Nigeria et au Tchad.</p>",
        "Les migrations répandent les langues hors de leur région d'origine."],
      ["Lire une localisation", AS("Pour situer une langue, cherche d'abord le peuple qui la parle, puis la région où il vit. Ex. : les Bamiléké → Ouest → ghomálá', medumba…") +
        EX("Le <strong>basaá</strong> est parlé dans le Centre et le Littoral (Édéa, Éséka) ; le <strong>tupuri</strong> dans le Mayo-Danay (Extrême-Nord)."),
        "Peuple → région → langue."]
    ],
    rev: ["Littoral : duala, basaá.", "Centre et Sud : ewondo, bulu.", "Ouest : ghomálá', medumba, yemba.", "Nord : fulfulde, mafa, tupuri.", "Les migrations portent les langues dans les villes."],
    exo: "<p>Relie : duala, fulfulde, bulu, lamnso' → Nord-Ouest, Littoral, Sud, Adamaoua. <em>(duala-Littoral ; fulfulde-Adamaoua ; bulu-Sud ; lamnso'-Nord-Ouest)</em></p>",
    q: [
      ["Le duala est surtout parlé dans la région…", "du Littoral", "de l'Extrême-Nord", "de l'Est", "Douala est sur la côte."],
      ["Quelle langue est parlée à l'Ouest ?", "le ghomálá'", "le kanuri", "le bulu", "Le ghomálá' est une langue bamiléké."],
      ["Le fulfulde est une langue du…", "Nord", "Littoral", "Sud-Ouest", "Il domine dans le Grand Nord."],
      ["Pourquoi entend-on plusieurs langues à Yaoundé ?", "à cause des migrations", "parce qu'elles y sont nées", "à cause du climat", "Des gens de toutes les régions y vivent."]
    ]
  });

  /* ═══════════ CULTURES NATIONALES ═══════════ */
  L("6e-cultures-concepts", "6e", "cultures", 1, "Les concepts liés à la diversité culturelle camerounaise", {
    acc: "Culture, tradition, coutume, aire culturelle : des mots pour parler de qui nous sommes.",
    intro: "Le Cameroun rassemble de nombreux peuples aux façons de vivre différentes. Pour étudier cette richesse, il faut d'abord maîtriser quelques mots clés.",
    obj: ["définir culture, tradition, coutume", "expliquer la notion d'aire culturelle", "citer les quatre grandes aires culturelles"],
    sit: "À la journée culturelle du collège, chaque élève doit venir habillé selon sa culture. Un camarade dit qu'il « n'a pas de culture » parce qu'il est né en ville.",
    tache: "Explique-lui ce qu'est la culture et montre qu'il en a une.",
    p: [
      ["Culture, tradition, coutume", D("La culture", "C'est l'ensemble des façons de vivre d'un peuple : sa langue, ses croyances, sa cuisine, sa musique, ses vêtements, ses fêtes, ses règles de vie.") +
        UL(["<strong>Tradition</strong> : savoir ou pratique transmis de génération en génération (les contes du soir).", "<strong>Coutume</strong> : règle de comportement habituelle dans une communauté (la dot, le partage du repas).", "<strong>Patrimoine culturel</strong> : biens et pratiques hérités qu'on doit protéger (masques, danses, chefferies)."]),
        "Tout être humain a une culture : elle s'apprend en vivant en société."],
      ["La diversité culturelle", D("Diversité culturelle", "C'est la coexistence de cultures différentes dans un même pays.") +
        "<p>Au Cameroun, plus de 250 peuples vivent ensemble. Cette diversité se voit dans les plats (ndolè, kondre, couscous de mil), les danses (bikutsi, makossa, mangambeu) et les tenues (kaba ngondo, gandoura, toghu).</p>",
        "La diversité culturelle est une richesse à respecter."],
      ["Les aires culturelles", D("Aire culturelle", "C'est un grand espace où des peuples voisins partagent des traits culturels communs.") +
        TB(["Aire culturelle", "Régions principales"], [["Soudano-sahélienne", "Adamaoua, Nord, Extrême-Nord"], ["Grassfield", "Ouest, Nord-Ouest"], ["Sawa", "Littoral, Sud-Ouest"], ["Fang-Beti", "Centre, Sud, Est"]]),
        "Quatre aires : Soudano-sahélienne, Grassfield, Sawa, Fang-Beti."]
    ],
    rev: ["Culture : ensemble des façons de vivre d'un peuple.", "Tradition : héritage transmis ; coutume : règle habituelle.", "Diversité culturelle : plusieurs cultures ensemble.", "Quatre aires culturelles : Soudano-sahélienne, Grassfield, Sawa, Fang-Beti."],
    exo: "<p>Donne un exemple de plat, de danse et de vêtement de ta culture d'origine, et dis à quelle aire culturelle elle appartient.</p>",
    q: [
      ["Une pratique transmise de génération en génération est…", "une tradition", "une loi", "une mode", "Elle vient des ancêtres."],
      ["L'aire culturelle Sawa couvre surtout…", "le Littoral et le Sud-Ouest", "le Nord", "l'Ouest", "Les Sawa sont les peuples de la côte."],
      ["Combien de grandes aires culturelles retient-on ?", "quatre", "deux", "dix", "Soudano-sahélienne, Grassfield, Sawa, Fang-Beti."],
      ["La culture comprend…", "la langue, la cuisine, la musique", "seulement les danses", "seulement les vêtements", "Elle couvre toute la façon de vivre."]
    ]
  });

  L("6e-cultures-beti-grassfield", "6e", "cultures", 2, "Les aires culturelles Fang-Beti et Grassfield", {
    acc: "Du mvet au ndop : deux aires culturelles, deux manières de vivre.",
    intro: "L'aire Fang-Beti occupe la forêt du Centre, du Sud et de l'Est ; l'aire Grassfield, les hauts plateaux de l'Ouest et du Nord-Ouest. Chacune a son organisation, ses arts et ses fêtes.",
    obj: ["situer les aires Fang-Beti et Grassfield", "décrire leur organisation sociale", "citer des éléments de leur culture"],
    sit: "Ta correspondante de Bamenda veut savoir en quoi la culture des Beti de Yaoundé ressemble ou non à celle de son village.",
    tache: "Écris-lui un court message qui compare les deux aires (organisation, arts, alimentation).",
    p: [
      ["L'aire Fang-Beti", UL(["<strong>Peuples</strong> : Ewondo, Eton, Bulu, Fang, Ntumu, Mvae…", "<strong>Milieu</strong> : la forêt équatoriale (Centre, Sud, Est).", "<strong>Organisation</strong> : sociétés lignagères, sans grand roi ; l'autorité revient aux aînés et aux chefs de famille.", "<strong>Arts</strong> : le <em>mvet</em> (harpe-cithare et épopée chantée), la danse <em>bikutsi</em>.", "<strong>Cuisine</strong> : manioc, plantain, arachide, mets d'arachide, kpem."]),
        "Fang-Beti : forêt, lignages, mvet, bikutsi."],
      ["L'aire Grassfield", UL(["<strong>Peuples</strong> : Bamiléké, Bamoun, Tikar, peuples du Nord-Ouest (Nso, Kom, Bafut…).", "<strong>Milieu</strong> : hauts plateaux et savane d'altitude.", "<strong>Organisation</strong> : chefferies et royaumes hiérarchisés dirigés par un chef (<em>fon</em>, <em>fo</em>, sultan) entouré de notables et de sociétés secrètes.", "<strong>Arts</strong> : sculpture, masques, perles, tissu <em>ndop</em>, toghu brodé ; danses comme le mangambeu.", "<strong>Cuisine</strong> : taro sauce jaune, koki, achu, nkui."]),
        "Grassfield : chefferies hiérarchisées, ndop, masques."],
      ["Comparer les deux aires", TB(["", "Fang-Beti", "Grassfield"], [["Milieu", "forêt", "hauts plateaux"], ["Pouvoir", "aînés, lignages", "chef, notables"], ["Art emblématique", "mvet", "masques, ndop"], ["Danse", "bikutsi", "mangambeu, ben skin"]]) +
        SV("Le sultanat bamoun de Foumban possède l'écriture <em>shü-mom</em>, inventée par le roi Njoya vers 1896."),
        "Les deux aires partagent la solidarité familiale et le respect des aînés."]
    ],
    rev: ["Fang-Beti : Centre, Sud, Est ; forêt ; mvet ; bikutsi.", "Grassfield : Ouest, Nord-Ouest ; chefferies ; ndop ; masques.", "Pouvoir lignager chez les Beti, chefferie hiérarchisée au Grassfield.", "Point commun : solidarité et respect des aînés."],
    exo: "<p>Classe dans la bonne aire : mvet, ndop, achu, bikutsi, fon, mets d'arachide. <em>(Fang-Beti : mvet, bikutsi, mets d'arachide ; Grassfield : ndop, achu, fon)</em></p>",
    q: [
      ["Le mvet est un instrument de l'aire…", "Fang-Beti", "Grassfield", "Soudano-sahélienne", "C'est la harpe-cithare des Beti et Fang."],
      ["Le fon est…", "un chef traditionnel du Grassfield", "un plat beti", "une danse sawa", "Les chefferies du Nord-Ouest sont dirigées par un fon."],
      ["L'aire Grassfield se situe surtout…", "à l'Ouest et au Nord-Ouest", "au Sud", "au Littoral", "Ce sont les hauts plateaux."],
      ["Le bikutsi vient de l'aire…", "Fang-Beti", "Sawa", "Grassfield", "C'est un rythme beti."]
    ]
  });

  L("6e-cultures-sawa-soudano", "6e", "cultures", 3, "Les aires culturelles Sawa et Soudano-sahélienne", {
    acc: "Le ngondo sur le Wouri, le lamidat au Nord : deux aires très différentes.",
    intro: "L'aire Sawa regroupe les peuples de la côte ; l'aire Soudano-sahélienne, ceux des savanes et steppes du Nord. Leurs milieux expliquent en grande partie leurs activités et leurs fêtes.",
    obj: ["situer les aires Sawa et Soudano-sahélienne", "décrire leurs activités et leur organisation", "citer leurs grandes fêtes"],
    sit: "À la télévision, tu vois le Ngondo à Douala puis une fantasia à Ngaoundéré. Ta petite sœur demande pourquoi les fêtes sont si différentes.",
    tache: "Explique-lui à quelle aire appartient chaque fête et ce qu'elle montre de la culture du peuple.",
    p: [
      ["L'aire Sawa", UL(["<strong>Peuples</strong> : Duala, Bakweri, Bakoko, Batanga, Malimba, Bakossi…", "<strong>Milieu</strong> : la côte, les fleuves et la mangrove (Littoral, Sud-Ouest, côte du Sud).", "<strong>Activités</strong> : pêche, commerce, navigation.", "<strong>Culture</strong> : le <em>Ngondo</em>, fête de l'eau et des ancêtres sur le Wouri ; les courses de pirogues ; la musique makossa ; le kaba ngondo.", "<strong>Cuisine</strong> : ndolè, poisson braisé, mbongo tchobi."]),
        "Sawa : peuples de l'eau, Ngondo, makossa."],
      ["L'aire Soudano-sahélienne", UL(["<strong>Peuples</strong> : Peuls, Mafa, Tupuri, Massa, Mundang, Kotoko, Arabes Choa…", "<strong>Milieu</strong> : savanes et steppes (Adamaoua, Nord, Extrême-Nord).", "<strong>Activités</strong> : élevage, culture du mil, du sorgho et du coton.", "<strong>Organisation</strong> : lamidats (chez les Peuls, dirigés par un lamido) et sociétés de montagnards.", "<strong>Culture</strong> : la fantasia à cheval, la fête du coq chez les Tupuri, la gandoura et le boubou.", "<strong>Cuisine</strong> : couscous de mil, sauce gombo, lait caillé."]),
        "Soudano-sahélienne : élevage, mil, lamidats, fantasia."],
      ["Le milieu influence la culture", "<p>Près de l'eau, on pêche et on célèbre le fleuve ; dans la savane sèche, on élève le bétail et on cultive des céréales qui résistent à la sécheresse.</p>" +
        AS("Pour retenir : <strong>Sawa = eau</strong> ; <strong>Soudano-sahélienne = savane et bétail</strong>."),
        "Le milieu de vie façonne les activités et les fêtes."]
    ],
    rev: ["Sawa : côte, pêche, Ngondo, makossa, ndolè.", "Soudano-sahélienne : Nord, élevage, mil, lamidat, fantasia.", "Le milieu explique les activités.", "Chaque aire a ses tenues : kaba ngondo, gandoura."],
    exo: "<p>Indique l'aire de chaque élément : Ngondo, lamido, pirogue, couscous de mil, makossa, fête du coq. <em>(Sawa : Ngondo, pirogue, makossa ; Soudano-sahélienne : lamido, couscous de mil, fête du coq)</em></p>",
    q: [
      ["Le Ngondo est la fête des…", "Sawa", "Peuls", "Bamiléké", "Il se célèbre sur le Wouri, à Douala."],
      ["Le lamido dirige…", "un lamidat", "une pirogue", "une chefferie sawa", "C'est un chef peul du Nord."],
      ["Activité principale de l'aire Soudano-sahélienne :", "l'élevage", "la pêche en mer", "la culture du cacao", "La savane se prête à l'élevage."],
      ["Le makossa est une musique de l'aire…", "Sawa", "Soudano-sahélienne", "Grassfield", "Il est né à Douala."]
    ]
  });

  /* ═══════════ LATIN ═══════════ */
  L("6e-latin-alphabet", "6e", "latin", 3, "L'alphabet latin, la prononciation et les formules de politesse", {
    acc: "Salve, magister ! — Salvete, discipuli !",
    intro: "Le latin s'écrit avec un alphabet très proche du nôtre. On le prononce aujourd'hui selon la prononciation dite « restituée », qui essaie de retrouver celle des Romains.",
    obj: ["connaître l'alphabet latin", "prononcer correctement les lettres", "employer des formules de salutation"],
    sit: "Le premier jour de latin, le professeur entre et dit « Salvete, discipuli ! ». Personne ne sait quoi répondre.",
    tache: "Trouve la bonne réponse et apprends trois formules de politesse en latin.",
    p: [
      ["L'alphabet latin", "<p>L'alphabet classique compte <strong>23 lettres</strong> : A B C D E F G H I K L M N O P Q R S T V X Y Z.</p>" +
        UL(["Pas de <strong>J</strong> ni de <strong>W</strong> ; le <strong>U</strong> et le <strong>V</strong> s'écrivaient avec la même lettre V.", "Le <strong>K</strong> est très rare ; <strong>Y</strong> et <strong>Z</strong> servent aux mots venus du grec."]),
        "23 lettres, sans J ni W."],
      ["La prononciation restituée", TB(["Lettre", "Se prononce", "Exemple"], [["c", "toujours [k]", "Cicero → « Kikéro »"], ["g", "toujours [g] dur", "gens → « guéns »"], ["u", "[ou]", "lupus → « loupous »"], ["ae", "[aï]", "rosae → « rosaï »"], ["v", "[w]", "vinum → « winoum »"], ["s", "toujours [s]", "rosa → « rossa »"]]) +
        AS("Toutes les lettres se prononcent : <em>est</em> se dit « èst »."),
        "En latin, c = k, u = ou, ae = aï."],
      ["Les civilités d'usage", TB(["Latin", "Français"], [["Salve ! (à une personne)", "Bonjour !"], ["Salvete ! (à plusieurs)", "Bonjour à tous !"], ["Vale ! / Valete !", "Au revoir !"], ["Quid agis ?", "Comment vas-tu ?"], ["Bene, gratias.", "Bien, merci."], ["Quod nomen tibi est ?", "Comment t'appelles-tu ?"]]) +
        EX("Au professeur : <em>Salve, magister !</em> (une professeure : <em>magistra</em>)."),
        "Salve à une personne, Salvete à plusieurs."]
    ],
    rev: ["Alphabet latin : 23 lettres, sans J ni W.", "Prononciation restituée : c = [k], g dur, u = [ou], ae = [aï], v = [w].", "Salve / Salvete : bonjour ; Vale / Valete : au revoir.", "Magister : maître ; discipuli : élèves."],
    exo: "<p>Que répondent les élèves à « Salvete, discipuli ! » ? <em>(Salve, magister ! ou Salve, magistra !)</em> Prononce à voix haute : Caesar, Cicero, vale.</p>",
    q: [
      ["« Caesar » se prononce…", "Kaïsar", "César", "Tchézar", "c = [k] et ae = [aï]."],
      ["Pour saluer toute la classe :", "Salvete !", "Salve !", "Vale !", "Le pluriel de salve est salvete."],
      ["Quelle lettre n'existe pas dans l'alphabet latin classique ?", "J", "Q", "X", "Le J n'est apparu que bien plus tard."],
      ["« Vale ! » signifie…", "Au revoir !", "Bonjour !", "Merci !", "On le dit en partant."]
    ]
  });

  /* ═══════════ SCIENCES ═══════════ */
  L("6e-sciences-climat", "6e", "sciences", 1, "L'influence du climat sur la production végétale", {
    acc: "Trop de soleil, pas assez de pluie : la récolte de maïs change.",
    intro: "Une plante a besoin de chaleur, d'eau et de lumière pour grandir. Ces trois éléments du climat expliquent pourquoi on ne cultive pas les mêmes plantes à Maroua et à Kribi.",
    obj: ["citer les éléments du climat utiles aux plantes", "expliquer leur influence sur la croissance", "relier climat et cultures des régions du Cameroun"],
    sit: "Ton oncle a semé du maïs à Garoua en avril, mais les pluies sont arrivées en retard. Ses jeunes plants ont jauni et beaucoup sont morts.",
    tache: "Explique pourquoi les plants ont souffert et propose un conseil pour la prochaine saison.",
    p: [
      ["La température", "<p>Chaque plante pousse bien entre une température minimale et une température maximale. Trop froid, elle grandit lentement ; trop chaud, elle se dessèche.</p>" +
        EX("Le cacaoyer aime la chaleur humide du Sud (25 à 30 °C) ; la pomme de terre préfère la fraîcheur des hauts plateaux de l'Ouest."),
        "Chaque plante a sa température idéale."],
      ["La pluviosité", D("La pluviosité", "C'est la quantité de pluie tombée en un lieu pendant une période ; elle se mesure en millimètres avec un pluviomètre.") +
        "<p>L'eau transporte les sels minéraux du sol vers la plante. Sans pluie ni arrosage, la plante flétrit ; avec trop d'eau, ses racines pourrissent.</p>",
        "L'eau est indispensable, mais l'excès d'eau est aussi nuisible."],
      ["La luminosité", "<p>La lumière permet à la plante verte de fabriquer sa matière (photosynthèse). Une plante à l'ombre devient pâle et allongée.</p>" +
        TB(["Région", "Climat", "Cultures adaptées"], [["Extrême-Nord", "chaud et sec, pluies courtes", "mil, sorgho, coton, arachide"], ["Ouest", "frais, pluvieux", "maïs, haricot, pomme de terre, café arabica"], ["Sud, Centre", "chaud et très humide", "cacao, banane plantain, manioc"]]),
        "Chaleur, eau, lumière : le climat décide des cultures possibles."]
    ],
    rev: ["Le climat agit par la température, la pluviosité et la luminosité.", "Chaque plante a des besoins précis.", "Manque ou excès d'eau nuisent à la production.", "Les cultures du Nord, de l'Ouest et du Sud sont adaptées à leur climat."],
    exo: "<p>Pourquoi cultive-t-on le mil à Maroua et le cacao à Ebolowa ? Réponds en deux phrases.</p>",
    q: [
      ["La pluviosité se mesure avec…", "un pluviomètre", "un thermomètre", "une boussole", "Le pluviomètre recueille l'eau de pluie."],
      ["Une plante placée longtemps à l'ombre devient…", "pâle et allongée", "plus verte", "plus petite et plus dure", "Elle manque de lumière."],
      ["Quelle culture convient au climat sec du Nord ?", "le mil", "le cacao", "le palmier à huile", "Le mil supporte la sécheresse."],
      ["Trop d'eau peut…", "faire pourrir les racines", "accélérer toujours la croissance", "rendre la plante verte", "Les racines manquent alors d'air."]
    ]
  });

  L("6e-sciences-sol", "6e", "sciences", 2, "L'influence du sol sur la production végétale et le choix des sols", {
    acc: "Sable, argile ou terre noire : où ton haricot poussera-t-il le mieux ?",
    intro: "Le sol nourrit la plante : il retient l'eau, l'air et les sels minéraux. Tous les sols ne se valent pas : l'agriculteur doit savoir les reconnaître.",
    obj: ["décrire les constituants d'un sol", "reconnaître sol sableux, argileux et humifère", "choisir un sol pour une culture (TP)"],
    sit: "Le club agricole du collège dispose de deux parcelles : l'une au sol sableux près du terrain de sport, l'autre au sol noir sous les arbres.",
    tache: "Propose la meilleure parcelle pour le jardin potager et justifie avec une expérience simple.",
    p: [
      ["Les constituants du sol", UL(["des <strong>éléments minéraux</strong> : sable, limon, argile, cailloux ;", "de l'<strong>humus</strong> : matière noire issue des débris de plantes et d'animaux décomposés ;", "de l'<strong>eau</strong> et de l'<strong>air</strong> entre les grains ;", "des <strong>êtres vivants</strong> : vers de terre, insectes, microbes."]),
        "Un bon sol contient minéraux, humus, eau, air et êtres vivants."],
      ["Trois types de sols", TB(["Sol", "Reconnaissance", "Qualités et défauts"], [["Sableux", "grains gros, ne colle pas", "léger, aéré, mais laisse partir l'eau"], ["Argileux", "colle aux doigts, se fendille au sec", "retient l'eau, mais lourd et mal aéré"], ["Humifère", "noir, friable, sent la forêt", "riche, retient l'eau sans asphyxier : le plus fertile"]]),
        "Le sol humifère est le plus favorable aux cultures."],
      ["TP : choisir un sol", "<p><strong>Expérience</strong> : mets la même masse de chaque sol dans trois entonnoirs garnis de coton, verse 100 mL d'eau sur chacun et mesure l'eau récupérée après 10 minutes.</p>" +
        EX("Sable : 80 mL récupérés (retient 20 mL) ; argile : 30 mL (retient 70 mL, mais l'eau passe très lentement) ; humus : 45 mL (retient 55 mL).", "Résultats possibles") +
        AS("Pour améliorer un sol sableux ou argileux, on y ajoute du <strong>compost</strong> ou du fumier."),
        "On choisit le sol qui retient l'eau tout en restant aéré."]
    ],
    rev: ["Le sol contient minéraux, humus, eau, air, êtres vivants.", "Sol sableux : léger mais sec ; argileux : humide mais lourd.", "Sol humifère : le plus fertile.", "On améliore un sol pauvre avec du compost."],
    exo: "<p>Dans le TP, quel sol a retenu le plus d'eau ? Pourquoi n'est-il pas forcément le meilleur ? <em>(L'argile ; elle manque d'air et se tasse.)</em></p>",
    q: [
      ["Le sol le plus fertile est le sol…", "humifère", "sableux", "caillouteux", "Il est riche en humus."],
      ["Un sol qui colle aux doigts est…", "argileux", "sableux", "humifère", "L'argile est collante quand elle est humide."],
      ["L'humus provient…", "de débris végétaux et animaux décomposés", "des cailloux", "de l'eau de pluie", "Les décomposeurs le fabriquent."],
      ["Pour améliorer un sol sableux, on ajoute…", "du compost", "du sable", "du sel", "Le compost retient l'eau."]
    ]
  });

  L("6e-sciences-fleur-graine", "6e", "sciences", 3, "La reproduction sexuée des plantes : la fleur et la graine", {
    acc: "De la fleur du haricot naît la gousse, et dans la gousse, les graines.",
    intro: "Beaucoup de plantes se reproduisent grâce à leurs fleurs : c'est la reproduction sexuée. La fleur donne un fruit qui contient des graines ; chaque graine peut donner une nouvelle plante.",
    obj: ["nommer les pièces d'une fleur complète", "expliquer la pollinisation et la fécondation", "décrire les parties d'une graine (TP)"],
    sit: "Au jardin scolaire, les plants de gombo ont fleuri mais certaines fleurs tombent sans donner de fruit. Le surveillant dit qu'il manque des abeilles.",
    tache: "Explique le rôle des insectes dans la formation des fruits.",
    p: [
      ["La fleur complète (TP de dissection)", "<p>De l'extérieur vers l'intérieur, on trouve :</p>" +
        TB(["Pièce", "Rôle"], [["Sépales (le calice)", "protègent le bouton floral"], ["Pétales (la corolle)", "colorés, attirent les insectes"], ["Étamines (organes mâles)", "produisent le pollen"], ["Pistil (organe femelle)", "contient les ovules dans l'ovaire"]]),
        "Étamines = mâle ; pistil = femelle."],
      ["Pollinisation et fécondation", D("La pollinisation", "C'est le transport du pollen des étamines jusqu'au pistil, par le vent ou par les insectes (abeilles, papillons).") +
        "<p>Le pollen féconde l'ovule : l'<strong>ovaire devient le fruit</strong>, l'<strong>ovule devient la graine</strong>.</p>",
        "Ovaire → fruit ; ovule → graine."],
      ["La graine (TP)", "<p>Fais tremper une graine de haricot dans l'eau une nuit, puis ouvre-la délicatement :</p>" +
        UL(["les <strong>téguments</strong> : enveloppe protectrice ;", "les <strong>cotylédons</strong> : réserves de nourriture ;", "l'<strong>embryon</strong> (plantule) : future plante, avec une petite racine et une petite tige."]) +
        SV("Le maïs n'a qu'un cotylédon, le haricot en a deux."),
        "La graine contient une jeune plante et sa nourriture."]
    ],
    rev: ["Fleur : sépales, pétales, étamines, pistil.", "Pollinisation par le vent ou les insectes.", "Après fécondation : l'ovaire donne le fruit, l'ovule la graine.", "Graine : téguments, cotylédons, embryon."],
    exo: "<p>Dessine une fleur et légende-la. Puis explique en une phrase pourquoi tuer toutes les abeilles diminue les récoltes.</p>",
    q: [
      ["L'organe mâle de la fleur est…", "l'étamine", "le pistil", "le sépale", "Il produit le pollen."],
      ["Après la fécondation, l'ovaire devient…", "le fruit", "la racine", "la feuille", "L'ovaire grossit en fruit."],
      ["Les réserves de la graine sont dans…", "les cotylédons", "les téguments", "les pétales", "Ils nourrissent la plantule."],
      ["Le transport du pollen s'appelle…", "la pollinisation", "la germination", "la respiration", "Il est fait par le vent ou les insectes."]
    ]
  });

  /* ═══════════ EPS ═══════════ */
  L("6e-eps-marche-course-saut", "6e", "eps", 4, "Les activités de mobilité : marche, course et saut", {
    acc: "Marcher, courir, sauter : trois façons de se déplacer, trois techniques.",
    intro: "En athlétisme, on distingue la marche, la course et le saut selon la manière dont les pieds touchent le sol. Connaître ces différences aide à bien exécuter chaque mouvement.",
    obj: ["définir la marche, la course et le saut", "distinguer phase d'appui et phase de suspension", "citer des épreuves d'athlétisme correspondantes"],
    sit: "Pendant la séance, un camarade affirme que la marche athlétique, c'est « courir doucement ».",
    tache: "Montre-lui la différence entre marche et course en observant le contact des pieds avec le sol.",
    p: [
      ["La marche", D("La marche", "Déplacement où <strong>un pied au moins touche toujours le sol</strong> : il y a un temps de double appui (les deux pieds au sol).") +
        "<p>En marche athlétique, la jambe d'appui doit être tendue et il ne doit y avoir aucune perte de contact visible.</p>",
        "Marche : toujours un pied au sol."],
      ["La course", D("La course", "Déplacement où, entre deux appuis, <strong>aucun pied ne touche le sol</strong> : c'est la phase de suspension.") +
        UL(["Course de vitesse : 50 m, 80 m, 100 m.", "Course de demi-fond : 600 m, 800 m, 1 000 m.", "Course de haies, de relais."]),
        "Course : il existe un temps où le corps est en l'air."],
      ["Le saut", D("Le saut", "Action de quitter le sol par une <strong>impulsion</strong> d'une ou deux jambes pour aller le plus loin ou le plus haut possible.") +
        UL(["Saut en longueur, triple saut : aller loin.", "Saut en hauteur : aller haut."]) +
        "<p>Un saut comprend quatre phases : <strong>course d'élan, impulsion, suspension, réception</strong>.</p>" +
        AT("Échauffe-toi toujours avant de courir ou de sauter pour éviter les blessures."),
        "Élan, impulsion, suspension, réception."]
    ],
    rev: ["Marche : un pied toujours au sol, double appui.", "Course : phase de suspension entre deux appuis.", "Saut : impulsion puis suspension.", "Quatre phases du saut : élan, impulsion, suspension, réception."],
    exo: "<p>Classe ces épreuves : 100 m, saut en hauteur, 20 km marche, triple saut, 800 m. <em>(Marche : 20 km ; course : 100 m, 800 m ; saut : hauteur, triple saut)</em></p>",
    q: [
      ["Dans la marche, il y a toujours…", "un pied au sol", "une phase de suspension", "une impulsion à deux pieds", "C'est ce qui la distingue de la course."],
      ["La phase où aucun pied ne touche le sol s'appelle…", "la suspension", "l'appui", "la réception", "Elle caractérise la course."],
      ["Première phase d'un saut en longueur :", "la course d'élan", "la réception", "la suspension", "On prend de la vitesse avant l'impulsion."],
      ["Le 800 m est une course de…", "demi-fond", "vitesse", "haies", "Distance moyenne."]
    ]
  });

  /* ═══════════ ARTS ═══════════ */
  L("6e-arts-plastiques", "6e", "arts", 1, "Présentation des arts plastiques", {
    acc: "Dessiner, peindre, sculpter, modeler : c'est faire des arts plastiques.",
    intro: "Les arts plastiques regroupent les activités où l'on crée des formes et des images avec ses mains et des matériaux. En 6e, tu découvres leur domaine et ce que tu vas apprendre.",
    obj: ["définir les arts plastiques", "citer leurs principales branches", "connaître le programme de l'année"],
    sit: "Ta mère pense que le cours d'arts plastiques sert seulement à « faire des dessins pour s'amuser ».",
    tache: "Explique-lui ce que sont les arts plastiques et à quoi ils servent.",
    p: [
      ["Définition", D("Les arts plastiques", "Ce sont les arts qui produisent des œuvres visibles et souvent palpables en travaillant la forme, la couleur et la matière.") +
        "<p>On les appelle aussi arts visuels. L'artiste s'appelle un plasticien.</p>",
        "Arts plastiques = créer des formes et des images."],
      ["Les grandes branches", TB(["Branche", "Ce qu'on fait", "Exemple camerounais"], [["Dessin", "tracer au crayon, au fusain", "croquis d'un marché"], ["Peinture", "appliquer des couleurs", "tableaux de rue à Douala"], ["Sculpture", "tailler le bois, la pierre", "masques et tabourets de l'Ouest"], ["Modelage, poterie", "façonner l'argile", "jarres de Foumban"], ["Arts appliqués", "décorer des objets utiles", "tissu ndop, vannerie, perlage"]]),
        "Dessin, peinture, sculpture, modelage, arts appliqués."],
      ["Le programme et le matériel", UL(["dessin d'observation et d'imagination ;", "couleurs et leur mélange ;", "graphisme et décoration ;", "découverte d'œuvres et d'artistes."]) +
        "<p>Matériel de base : crayons HB et 2B, gomme, règle, feuilles à dessin, crayons de couleur ou gouache.</p>" +
        SV("Les arts plastiques développent l'observation, la patience et la créativité, utiles dans beaucoup de métiers (architecte, styliste, publicitaire)."),
        "Observer, imaginer, créer : les compétences des arts plastiques."]
    ],
    rev: ["Arts plastiques : créer avec forme, couleur et matière.", "Branches : dessin, peinture, sculpture, modelage, arts appliqués.", "Le plasticien est l'artiste.", "Ils développent observation et créativité."],
    exo: "<p>Cite trois objets d'art de ta région et dis à quelle branche des arts plastiques chacun appartient.</p>",
    q: [
      ["Tailler un masque dans le bois relève de…", "la sculpture", "la musique", "la danse", "On enlève de la matière pour créer la forme."],
      ["L'artiste des arts plastiques est un…", "plasticien", "musicien", "comédien", "Il travaille la forme et la matière."],
      ["Façonner l'argile s'appelle…", "le modelage", "le dessin", "le chant", "On donne forme à une pâte."],
      ["Lequel n'est pas un art plastique ?", "le chant", "la peinture", "la poterie", "Le chant relève des arts musicaux."]
    ]
  });

  L("6e-arts-musicaux", "6e", "arts", 2, "Présentation des arts musicaux", {
    acc: "Du balafon au tam-tam, la musique raconte la vie des peuples.",
    intro: "Les arts musicaux étudient la musique : les sons, les rythmes, les chants et les instruments. Au Cameroun, la musique accompagne les fêtes, les deuils, le travail et les cérémonies.",
    obj: ["définir les arts musicaux", "distinguer chant et musique instrumentale", "classer les instruments par familles"],
    sit: "Pour la fête de fin d'année, la classe prépare un chant accompagné d'instruments, mais personne ne sait comment les classer.",
    tache: "Classe les instruments disponibles (tam-tam, balafon, flûte, guitare, maracas) dans leurs familles.",
    p: [
      ["Définition", D("Les arts musicaux", "Ce sont les arts qui organisent les sons dans le temps pour exprimer des émotions ou transmettre un message.") +
        UL(["la <strong>musique vocale</strong> : le chant, seul ou en chœur ;", "la <strong>musique instrumentale</strong> : jouée avec des instruments."]),
        "La musique organise les sons dans le temps."],
      ["Les familles d'instruments", TB(["Famille", "Le son vient…", "Exemples"], [["Percussions", "d'un choc sur une peau ou un objet", "tam-tam, tambour, balafon, maracas"], ["Instruments à vent", "du souffle", "flûte, trompette, corne"], ["Instruments à cordes", "de cordes pincées, frottées ou frappées", "guitare, mvet, harpe, violon"]]),
        "Percussions, vents, cordes."],
      ["La musique au Cameroun", "<p>Chaque région a ses rythmes : <strong>bikutsi</strong> (Centre), <strong>makossa</strong> (Littoral), <strong>bend skin</strong> (Ouest), <strong>assiko</strong> (Sud et Littoral), <strong>gurna</strong> (Extrême-Nord).</p>" +
        SV("Le <em>balafon</em> est un xylophone fait de lames de bois posées sur des calebasses qui amplifient le son."),
        "La musique camerounaise est aussi variée que ses peuples."]
    ],
    rev: ["Arts musicaux : organiser les sons dans le temps.", "Musique vocale et musique instrumentale.", "Trois familles : percussions, vents, cordes.", "Rythmes camerounais : bikutsi, makossa, bend skin, assiko."],
    exo: "<p>Classe : guitare, tam-tam, trompette, mvet, maracas, flûte. <em>(Cordes : guitare, mvet ; percussions : tam-tam, maracas ; vents : trompette, flûte)</em></p>",
    q: [
      ["Le balafon appartient à la famille des…", "percussions", "vents", "cordes", "On frappe ses lames."],
      ["La flûte est un instrument…", "à vent", "à cordes", "à percussion", "Le son vient du souffle."],
      ["Le makossa vient du…", "Littoral", "Nord", "Est", "C'est le rythme de Douala."],
      ["Chanter en groupe, c'est chanter…", "en chœur", "en solo", "en canon seulement", "Un chœur réunit plusieurs voix."]
    ]
  });

  /* ═══════════ TRAVAIL MANUEL ═══════════ */
  L("6e-tm-notions-dessin", "6e", "tm", 4, "Les notions de dessin : définition et terminologie", {
    acc: "Trait, croquis, esquisse, perspective : parler le langage du dessinateur.",
    intro: "Avant de dessiner un kiosque ou un objet, il faut connaître les mots du dessin. Ils permettent de comprendre une consigne et de décrire son travail.",
    obj: ["définir le dessin", "distinguer dessin d'observation, d'imagination et technique", "employer le vocabulaire du dessin"],
    sit: "Le professeur demande « une esquisse du kiosque de la cour avant le dessin définitif ». Plusieurs élèves commencent directement au stylo.",
    tache: "Explique ce qu'est une esquisse et pourquoi on la fait au crayon léger.",
    p: [
      ["Qu'est-ce que dessiner ?", D("Le dessin", "C'est la représentation d'un objet, d'une personne ou d'une idée sur une surface, à l'aide de traits et de formes.") +
        TB(["Type de dessin", "Définition"], [["Dessin d'observation", "on reproduit ce que l'on voit (un pot, un arbre)"], ["Dessin d'imagination", "on représente ce que l'on invente"], ["Dessin technique", "on représente un objet avec précision et mesures, avec des instruments"]]),
        "Observer, imaginer ou construire avec précision."],
      ["Le vocabulaire du dessin", TB(["Mot", "Sens"], [["Croquis", "dessin rapide qui saisit l'essentiel"], ["Esquisse", "premier tracé léger qui prépare le dessin final"], ["Contour", "ligne qui entoure une forme"], ["Ombre", "partie moins éclairée, rendue plus foncée"], ["Proportion", "rapport de taille entre les parties"], ["Perspective", "technique pour donner l'impression de profondeur"], ["Format", "dimensions de la feuille (A4, A3)"]]),
        "Esquisse d'abord, dessin final ensuite."],
      ["Bien commencer un dessin", UL(["Observer longuement le modèle.", "Placer les grandes formes par une esquisse légère au crayon HB.", "Corriger les proportions.", "Repasser les contours, puis ajouter les détails et les ombres."]) +
        AT("Appuyer fort dès le début rend les erreurs difficiles à effacer."),
        "Du général au détail, du léger au foncé."]
    ],
    rev: ["Dessin : représenter par traits et formes.", "Trois types : observation, imagination, technique.", "Croquis rapide, esquisse légère, puis dessin final.", "Proportions, ombres et perspective donnent du réalisme."],
    exo: "<p>Fais le croquis en deux minutes d'un objet de ta trousse, puis une esquisse soignée du même objet en dix minutes.</p>",
    q: [
      ["Le premier tracé léger s'appelle…", "l'esquisse", "le contour final", "la peinture", "Il prépare le dessin définitif."],
      ["Reproduire ce que l'on voit, c'est le dessin…", "d'observation", "d'imagination", "abstrait", "On observe un modèle réel."],
      ["La perspective sert à…", "donner l'impression de profondeur", "colorier", "mesurer la feuille", "Elle rend la troisième dimension."],
      ["Un dessin technique se fait…", "avec des instruments et des mesures", "à main levée seulement", "sans règle", "Il doit être précis."]
    ]
  });

  /* ═══════════ ÉCONOMIE SOCIALE ET FAMILIALE ═══════════ */
  L("6e-esf-notions", "6e", "esf", 1, "Notions sur l'économie sociale et familiale", {
    acc: "Gérer la maison, nourrir la famille, soigner les enfants : c'est l'ESF.",
    intro: "L'économie sociale et familiale (ESF) étudie tout ce qui permet de bien vivre en famille : l'alimentation, l'hygiène, la santé, le budget, le logement, les vêtements, les soins aux enfants et aux personnes âgées.",
    obj: ["définir économie, social et familial", "définir l'économie sociale et familiale", "citer ses domaines d'étude"],
    sit: "Ton frère dit que l'ESF est une matière « pour les filles » qui ne sert à rien.",
    tache: "Explique-lui ce qu'étudie l'ESF et pourquoi elle concerne tout le monde.",
    p: [
      ["Définir les mots", TB(["Mot", "Définition"], [["Économie", "bonne gestion des ressources (argent, temps, biens) pour satisfaire les besoins"], ["Social", "qui concerne la vie en société, les relations entre les personnes"], ["Familial", "qui concerne la famille, cellule de base de la société"]]),
        "Économie = bien gérer ; social = société ; familial = famille."],
      ["L'économie sociale et familiale", D("L'ESF", "C'est l'ensemble des connaissances et des savoir-faire qui permettent de bien gérer la vie quotidienne de la famille, pour le bien-être de chacun de ses membres.") +
        "<p>Elle concerne les <strong>garçons comme les filles</strong> : chacun doit savoir se nourrir, s'entretenir, gérer son argent et prendre soin des autres.</p>",
        "L'ESF vise le bien-être de toute la famille."],
      ["Les domaines de l'ESF", UL(["<strong>Alimentation</strong> et nutrition ;", "<strong>hygiène</strong> et santé ;", "<strong>puériculture</strong> (soins aux enfants) et <strong>gérontologie</strong> (personnes âgées) ;", "<strong>habillement</strong> : couture, entretien du linge ;", "<strong>habitat</strong> : entretien et décoration du logement ;", "<strong>budget</strong> familial et consommation."]),
        "Alimentation, hygiène, enfants, linge, logement, budget."]
    ],
    rev: ["Économie : bien gérer ses ressources.", "ESF : savoirs pour bien gérer la vie familiale.", "Elle concerne garçons et filles.", "Domaines : alimentation, hygiène, puériculture, habillement, habitat, budget."],
    exo: "<p>Cite trois tâches de la maison et dis à quel domaine de l'ESF chacune appartient.</p>",
    q: [
      ["L'ESF concerne…", "les garçons et les filles", "seulement les filles", "seulement les adultes", "Tout le monde vit en famille."],
      ["Gérer le budget familial relève du domaine…", "de la consommation et du budget", "de la couture", "de la puériculture", "Il s'agit de l'argent de la famille."],
      ["La puériculture concerne…", "les soins aux jeunes enfants", "les personnes âgées", "la décoration", "Puer = enfant en latin."],
      ["Le mot « économie » signifie…", "bonne gestion des ressources", "dépense sans compter", "vente au marché", "Économiser, c'est bien gérer."]
    ]
  });

  L("6e-esf-enseignement", "6e", "esf", 2, "L'ESF dans l'enseignement général", {
    acc: "Une matière qui prépare à la vie de tous les jours.",
    intro: "L'ESF est enseignée au collège pour donner à chaque élève des savoirs pratiques utiles toute sa vie. Elle a des objectifs précis et une place dans l'emploi du temps.",
    obj: ["expliquer l'importance de l'ESF à l'école", "énoncer ses objectifs", "citer les qualités attendues en ESF"],
    sit: "Ta camarade se demande pourquoi l'ESF a des notes au bulletin alors que « tout le monde sait déjà faire le ménage ».",
    tache: "Donne trois raisons qui montrent l'utilité de l'ESF à l'école.",
    p: [
      ["Importance de l'ESF", UL(["Elle apprend à <strong>mieux se nourrir</strong> et à éviter les maladies.", "Elle développe l'<strong>autonomie</strong> : savoir s'occuper de soi et de son linge.", "Elle forme de futurs parents <strong>responsables</strong>.", "Elle apprend à <strong>gérer l'argent</strong> et à consommer intelligemment.", "Elle ouvre sur des métiers : couture, hôtellerie, puériculture, diététique."]),
        "L'ESF prépare à la vie et à des métiers."],
      ["Les objectifs", "<p>À la fin du cycle, l'élève doit être capable de :</p>" + UL(["appliquer les règles d'hygiène et de santé ;", "préparer des repas équilibrés ;", "entretenir son linge et son cadre de vie ;", "prendre soin d'un enfant ou d'une personne âgée ;", "établir un petit budget."]),
        "Savoir, savoir-faire et savoir-être."],
      ["Les qualités attendues", UL(["<strong>propreté</strong> : tenue et matériel propres ;", "<strong>ordre</strong> : chaque chose à sa place ;", "<strong>économie</strong> : ne rien gaspiller ;", "<strong>sécurité</strong> : attention aux couteaux, au feu, aux produits ;", "<strong>esprit d'équipe</strong> lors des travaux pratiques."]) +
        AT("En TP de cuisine ou de couture, la sécurité passe avant la vitesse."),
        "Propreté, ordre, économie, sécurité."]
    ],
    rev: ["L'ESF apprend à bien vivre au quotidien.", "Objectifs : hygiène, alimentation, linge, soins, budget.", "Elle ouvre sur des métiers.", "Qualités : propreté, ordre, économie, sécurité."],
    exo: "<p>Cite deux métiers liés à l'ESF et explique en une phrase ce qu'ils apportent à la société.</p>",
    q: [
      ["Un objectif de l'ESF est de…", "préparer des repas équilibrés", "apprendre l'histoire", "calculer des aires", "C'est un savoir-faire pratique."],
      ["Quel métier est lié à l'ESF ?", "diététicien", "géomètre", "mécanicien", "La diététique étudie l'alimentation."],
      ["En TP de cuisine, la priorité est…", "la sécurité", "la vitesse", "le bruit", "Feu et couteaux exigent de la prudence."],
      ["L'ESF développe surtout…", "l'autonomie", "la paresse", "la dépendance", "Savoir s'occuper de soi."]
    ]
  });

  L("6e-esf-puericulture", "6e", "esf", 3, "Notions sur la puériculture", {
    acc: "Prendre soin d'un bébé, cela s'apprend.",
    intro: "La puériculture est l'ensemble des soins donnés aux enfants pour qu'ils grandissent en bonne santé. Elle commence avant la naissance et continue pendant toute la petite enfance.",
    obj: ["définir la puériculture", "énoncer son but", "expliquer son importance"],
    sit: "Ta tante vient d'accoucher. La famille donne des conseils contradictoires : « il faut lui donner de l'eau dès le premier jour », « non, seulement le lait maternel ».",
    tache: "Explique à quoi sert la puériculture et pourquoi il faut suivre les conseils des agents de santé.",
    p: [
      ["Définition", D("La puériculture", "C'est la science des soins à donner aux jeunes enfants, de la naissance à environ 6 ans, pour assurer leur développement physique, intellectuel et affectif.") +
        "<p>Le mot vient du latin <em>puer</em> (enfant) et <em>cultura</em> (soin). La professionnelle s'appelle une puéricultrice.</p>",
        "Puériculture = soins aux jeunes enfants."],
      ["But de la puériculture", UL(["assurer la <strong>croissance</strong> normale de l'enfant ;", "le <strong>protéger des maladies</strong> (vaccination, hygiène) ;", "lui donner une <strong>alimentation adaptée</strong> (allaitement maternel exclusif jusqu'à 6 mois recommandé) ;", "favoriser son <strong>éveil</strong> et son affection."]),
        "Grandir, être protégé, bien nourri, aimé."],
      ["Importance", "<p>Les premières années sont décisives : un enfant bien soigné tombe moins malade, apprend mieux et devient un adulte en bonne santé. La puériculture contribue à réduire la <strong>mortalité infantile</strong>.</p>" +
        SV("Au Cameroun, le Programme élargi de vaccination (PEV) protège gratuitement les enfants contre plusieurs maladies graves comme la rougeole et la poliomyélite.") +
        AT("Les conseils de santé viennent du personnel de santé, pas des rumeurs."),
        "Bien soigner l'enfant aujourd'hui, c'est préparer l'adulte de demain."]
    ],
    rev: ["Puériculture : soins aux enfants de 0 à 6 ans environ.", "Buts : croissance, protection, alimentation, éveil.", "Elle réduit la mortalité infantile.", "Vaccination et hygiène sont essentielles."],
    exo: "<p>Cite trois gestes de puériculture qu'un grand frère ou une grande sœur peut faire pour aider ses parents.</p>",
    q: [
      ["La puériculture s'occupe des…", "jeunes enfants", "personnes âgées", "plantes", "Puer = enfant."],
      ["Jusqu'à 6 mois, on recommande…", "l'allaitement maternel exclusif", "la bouillie de maïs", "l'eau sucrée", "Le lait maternel suffit au nourrisson."],
      ["La vaccination sert à…", "protéger des maladies", "faire grandir plus vite", "nourrir l'enfant", "Elle prévient des maladies graves."],
      ["Une professionnelle des soins aux bébés est une…", "puéricultrice", "couturière", "géologue", "Elle est formée à la puériculture."]
    ]
  });

  /* ═══════════ ORIENTATION-CONSEIL ═══════════ */
  L("6e-orientation-definition", "6e", "orientation", 1, "La définition et l'importance de l'orientation", {
    acc: "S'orienter, c'est choisir son chemin en se connaissant soi-même.",
    intro: "À l'école, l'orientation aide chaque élève à découvrir ses goûts et ses capacités pour choisir les études et le métier qui lui conviennent. Elle commence dès la 6e.",
    obj: ["définir l'orientation scolaire et professionnelle", "expliquer son importance", "connaître le rôle du conseiller d'orientation"],
    sit: "Ton ami veut devenir médecin « parce que ça paie bien », mais il déteste les sciences.",
    tache: "Explique-lui ce qu'est l'orientation et pourquoi il doit aller voir le conseiller d'orientation.",
    p: [
      ["Définition", D("L'orientation", "C'est un accompagnement qui aide l'élève à faire des choix scolaires et professionnels adaptés à ses intérêts, à ses aptitudes et aux possibilités offertes.") +
        UL(["<strong>scolaire</strong> : choisir une série, une filière (enseignement général ou technique) ;", "<strong>professionnelle</strong> : choisir un métier."]),
        "S'orienter, c'est choisir en se connaissant."],
      ["Pourquoi c'est important", UL(["Pour <strong>réussir</strong> : on travaille mieux dans ce qu'on aime et ce pour quoi on est doué.", "Pour éviter les <strong>échecs</strong> et les redoublements dus à de mauvais choix.", "Pour préparer un <strong>métier</strong> utile et disponible.", "Pour gagner en <strong>confiance</strong> en soi."]),
        "Un bon choix se prépare tôt."],
      ["Le conseiller d'orientation", "<p>Dans l'établissement, le <strong>conseiller d'orientation</strong> écoute les élèves, fait passer des tests d'intérêt, informe sur les filières et les métiers, aide à résoudre des difficultés scolaires ou personnelles.</p>" +
        AS("Le bureau du conseiller est ouvert à tous : on peut y aller seul ou avec ses parents."),
        "Le conseiller d'orientation est un allié."]
    ],
    rev: ["Orientation : aide au choix scolaire et professionnel.", "Elle tient compte des intérêts, des aptitudes, des débouchés.", "Elle évite les échecs et prépare l'avenir.", "Le conseiller d'orientation écoute, informe, accompagne."],
    exo: "<p>Écris trois matières que tu aimes, trois métiers qui t'attirent, et une question à poser au conseiller d'orientation.</p>",
    q: [
      ["L'orientation aide à choisir…", "ses études et son métier", "ses amis", "ses vêtements", "Elle concerne l'avenir scolaire et professionnel."],
      ["Un bon choix tient compte de…", "ses goûts et de ses aptitudes", "la mode", "l'avis d'un seul camarade", "On se connaît d'abord soi-même."],
      ["Qui accompagne l'orientation au collège ?", "le conseiller d'orientation", "le gardien", "l'économe", "C'est son métier."],
      ["Choisir un métier seulement pour l'argent risque de…", "conduire à l'échec", "garantir le succès", "n'avoir aucun effet", "Sans goût ni aptitude, on réussit moins."]
    ]
  });

  L("6e-orientation-formation", "6e", "orientation", 2, "Les activités de formation du service d'orientation", {
    acc: "Causeries, tests, séances d'information : ce que fait le service d'orientation.",
    intro: "Le service d'orientation-conseil organise des activités pour aider les élèves à mieux apprendre, à mieux se connaître et à mieux choisir. Les connaître permet d'en profiter.",
    obj: ["citer les activités de formation du service", "expliquer leur but", "savoir y participer"],
    sit: "Une affiche annonce une « séance d'information sur les méthodes de travail » au foyer. Tes camarades pensent que c'est une punition.",
    tache: "Explique ce qu'est cette activité et ce qu'elle peut t'apporter.",
    p: [
      ["Les activités collectives", TB(["Activité", "But"], [["Cours d'orientation en classe", "connaître l'école, apprendre à apprendre, découvrir les métiers"], ["Séances d'information", "présenter les filières, les examens, les concours"], ["Causeries éducatives", "parler de santé, de discipline, de vie affective"], ["Tests psychotechniques", "mesurer intérêts et aptitudes"]]),
        "Des activités pour apprendre, se connaître et choisir."],
      ["Les activités individuelles", UL(["<strong>Entretien</strong> avec le conseiller pour une difficulté scolaire ou personnelle ;", "<strong>suivi</strong> des élèves en difficulté ;", "<strong>conseil</strong> aux parents."]) +
        AS("Ce qui est dit au conseiller reste confidentiel."),
        "On peut toujours demander un entretien personnel."],
      ["Comment en profiter", UL(["assister activement aux séances et poser ses questions ;", "noter les conseils de méthode dans un carnet ;", "répondre sincèrement aux tests ;", "parler de ses projets avec ses parents."]),
        "Plus on participe, plus on en profite."]
    ],
    rev: ["Activités collectives : cours, séances d'information, causeries, tests.", "Activités individuelles : entretien, suivi, conseil aux parents.", "Tout est confidentiel.", "Participer activement pour en profiter."],
    exo: "<p>Propose un thème de causerie éducative que tu aimerais voir organisé au collège, et explique pourquoi.</p>",
    q: [
      ["Un test psychotechnique sert à…", "mesurer intérêts et aptitudes", "punir les élèves", "remplacer les examens", "Il aide à mieux se connaître."],
      ["Une causerie éducative est…", "une discussion sur un thème de vie", "un devoir surveillé", "une sanction", "On y échange librement."],
      ["Ce que l'on dit au conseiller est…", "confidentiel", "affiché au tableau", "envoyé à toute la classe", "Le secret est respecté."],
      ["Pour profiter des séances, il faut…", "participer et poser des questions", "dormir", "rester dehors", "L'écoute active aide."]
    ]
  });

  L("6e-orientation-services", "6e", "orientation", 3, "Les services adaptés aux élèves", {
    acc: "Infirmerie, bibliothèque, vie scolaire : qui fait quoi pour t'aider ?",
    intro: "Le collège met à la disposition des élèves des services pour les soigner, les aider à étudier et les accompagner. Savoir où s'adresser fait gagner du temps et évite des problèmes.",
    obj: ["citer les services d'aide aux élèves", "dire à quel service s'adresser selon le besoin", "respecter les règles de ces services"],
    sit: "Pendant le cours de mathématiques, Ewane a de la fièvre ; à la récréation, il a perdu sa carte d'élève ; le soir, il cherche un livre pour son exposé.",
    tache: "Indique à Ewane le service à qui s'adresser pour chacun de ses problèmes.",
    p: [
      ["Les services de santé et d'écoute", UL(["<strong>Infirmerie</strong> : premiers soins, malaises, blessures légères.", "<strong>Service d'orientation-conseil</strong> : écoute, difficultés scolaires ou personnelles, choix d'études.", "<strong>Service social</strong> (s'il existe) : aide aux élèves en difficulté matérielle."]),
        "Malade → infirmerie ; en difficulté → orientation-conseil."],
      ["Les services de vie scolaire et d'étude", TB(["Service", "Rôle"], [["Surveillance générale", "discipline, absences, retards, cartes d'élève"], ["Bibliothèque, CDI", "livres, dictionnaires, lecture, recherches"], ["Salle informatique", "initiation et recherches sur ordinateur"], ["Économat, intendance", "frais exigibles, reçus"], ["Associations, clubs", "sport, journal, santé, environnement"]]),
        "Chaque besoin a son service."],
      ["Les bons réflexes", UL(["respecter les horaires d'ouverture ;", "rendre les livres empruntés à temps et en bon état ;", "prévenir l'enseignant avant d'aller à l'infirmerie ;", "garder les reçus de paiement."]) +
        AT("Ne pas rester seul avec un problème : il existe toujours un adulte responsable à qui parler."),
        "Demander de l'aide est un bon réflexe."]
    ],
    rev: ["Infirmerie : soins.", "Orientation-conseil : écoute et choix d'études.", "Surveillance générale : discipline, absences, carte d'élève.", "Bibliothèque : livres et recherches ; économat : frais."],
    exo: "<p>Pour chaque situation, nomme le service : 1. blessure au genou ; 2. retard au cours ; 3. emprunter un dictionnaire ; 4. payer les frais. <em>(infirmerie ; surveillance générale ; bibliothèque ; économat)</em></p>",
    q: [
      ["Pour une blessure légère, on va…", "à l'infirmerie", "à la bibliothèque", "à l'économat", "Elle donne les premiers soins."],
      ["Une carte d'élève perdue se signale à…", "la surveillance générale", "l'infirmerie", "la salle informatique", "Elle gère la vie scolaire."],
      ["Pour un exposé, on cherche des livres à…", "la bibliothèque", "l'infirmerie", "la cantine", "On y trouve des documents."],
      ["Un élève triste et découragé peut aller voir…", "le conseiller d'orientation", "le gardien", "personne", "Il est là pour écouter."]
    ]
  });
})();
