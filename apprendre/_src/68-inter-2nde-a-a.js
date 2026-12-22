/* Leçons GRATUITES des classes intermédiaires — 2nde A, partie A (22/12/2026) : français, anglais, histoire,
   géographie, ECM, philosophie, informatique. Même gabarit que 65-inter-6e.js. Exemples forgés : aucun texte d'auteur. */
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
  var C = "2nde A";

  /* ═══════════ FRANÇAIS ═══════════ */
  L("2nde-a-fr-types-facultatifs", C, "francais", 2, "Les types de phrase facultatifs", {
    acc: "Une même information, quatre façons de la dire : négative, passive, emphatique, impersonnelle.",
    intro: "Toute phrase appartient à un type obligatoire (déclaratif, interrogatif, injonctif, exclamatif). Elle peut en plus prendre un ou plusieurs types dits facultatifs, qu'on appelle aussi formes de phrase : négative, passive, emphatique, impersonnelle. Ces formes changent la manière de présenter l'information.",
    obj: ["distinguer types obligatoires et types facultatifs", "transformer une phrase à la forme négative, passive, emphatique ou impersonnelle", "interpréter l'effet produit par chaque forme"],
    sit: "Dans un article sur une inondation à Douala, tu lis : « C'est le manque de caniveaux qui a provoqué le drame. » et « Des maisons ont été emportées. »",
    tache: "Identifie la forme de chaque phrase et explique ce que le journaliste met en relief.",
    p: [
      ["Types obligatoires et facultatifs", D("Type obligatoire", "Chaque phrase en a un seul : déclaratif, interrogatif, injonctif ou exclamatif.") + D("Type facultatif (forme)", "Il s'ajoute au type obligatoire : affirmatif/négatif, actif/passif, neutre/emphatique, personnel/impersonnel.") +
        EX("« Ce n'est pas le maire qui a été critiqué ? » : type interrogatif + formes négative, emphatique et passive."),
        "Un type obligatoire, plusieurs formes possibles."],
      ["Les quatre formes", TB(["Forme", "Construction", "Exemple"], [["Négative", "ne… pas, ne… jamais, ne… plus, ne… rien, ne… personne", "Les élèves ne sont pas encore arrivés."], ["Passive", "le COD devient sujet ; être + participe passé ; complément d'agent (par)", "Le pont a été réparé par les ouvriers."], ["Emphatique", "mise en relief par extraction (c'est… qui/que) ou détachement", "C'est la pluie qui a tout détruit. / Ce livre, je l'ai lu."], ["Impersonnelle", "sujet « il » qui ne représente rien", "Il est arrivé un accident. Il faut partir."]]),
        "Négative, passive, emphatique, impersonnelle."],
      ["Les effets", UL(["la <strong>passive</strong> met en avant celui qui subit l'action et permet de taire l'auteur (« Des maisons ont été emportées ») ;", "l'<strong>emphatique</strong> insiste sur un élément (« C'est le manque de caniveaux qui… ») ;", "l'<strong>impersonnelle</strong> met l'événement au premier plan (« Il s'est produit un glissement de terrain ») ;", "la <strong>négative</strong> réfute ou corrige une idée."]) +
        AT("Seul un verbe transitif direct peut se mettre au passif : « Il dort » ne se transforme pas."),
        "Chaque forme oriente la lecture."]
    ],
    rev: ["4 types obligatoires ; formes facultatives combinables.", "Négative : ne… pas/jamais/plus.", "Passive : être + p.p., complément d'agent.", "Emphatique : c'est… qui/que, détachement.", "Impersonnelle : il impersonnel."],
    exo: "<p>Transforme « Les vents violents ont arraché la toiture de l'école » à la forme passive, puis emphatique, puis négative.</p>",
    q: [
      ["« C'est Ada qui a gagné » est une phrase…", "emphatique", "passive", "impersonnelle", "Extraction c'est… qui."],
      ["« Le match a été annulé » est à la forme…", "passive", "négative", "emphatique", "Être + participe passé."],
      ["Dans « Il pleut », le pronom il est…", "impersonnel", "un sujet réel", "un COD", "Il ne représente rien."],
      ["Une phrase peut avoir…", "un seul type obligatoire et plusieurs formes", "plusieurs types obligatoires", "aucun type", "Les formes se combinent."]
    ]
  });

  L("2nde-a-fr-texte-theatral", C, "francais", 3, "Le texte théâtral : caractéristiques", {
    acc: "Un texte écrit pour être joué : répliques, didascalies, actes et scènes.",
    intro: "Le texte théâtral n'est pas fait d'abord pour être lu mais pour être représenté sur une scène. Cette destination explique sa présentation particulière et ses règles : dialogue, didascalies, découpage en actes et en scènes, double énonciation.",
    obj: ["reconnaître la présentation d'un texte théâtral", "distinguer répliques et didascalies", "expliquer la double énonciation"],
    sit: "Ton club de théâtre reçoit une pièce camerounaise à monter. Certains camarades lisent à voix haute les indications en italique.",
    tache: "Explique-leur le rôle de chaque élément du texte théâtral.",
    p: [
      ["La présentation", TB(["Élément", "Rôle"], [["Liste des personnages", "présente les personnages au début"], ["Actes et scènes", "un acte = grande partie ; une scène change à chaque entrée ou sortie de personnage"], ["Répliques", "paroles des personnages, précédées de leur nom"], ["Didascalies", "indications de mise en scène (en italique) : gestes, ton, décor, mouvements"]]),
        "Personnages, actes, scènes, répliques, didascalies."],
      ["Les formes du discours", UL(["<strong>dialogue</strong> : échange de répliques ;", "<strong>tirade</strong> : longue réplique d'un personnage ;", "<strong>monologue</strong> : un personnage seul en scène parle ;", "<strong>aparté</strong> : réplique dite pour le public, que les autres personnages sont censés ne pas entendre ;", "<strong>stichomythie</strong> : échange rapide de répliques courtes."]),
        "Dialogue, tirade, monologue, aparté, stichomythie."],
      ["La double énonciation", D("Double énonciation", "Quand un personnage parle à un autre personnage, l'auteur s'adresse en même temps au public.") +
        EX("<em>NANGA, à part.</em> — Il croit que je vais signer… Il se trompe.<br><em>(L'aparté informe le spectateur sans que l'autre personnage l'entende.)</em>", "Exemple forgé") +
        AS("Pour analyser une scène : qui parle à qui ? qui sait quoi ? que sait le spectateur de plus que les personnages ?") +
        SV("Les grands genres théâtraux sont la tragédie, la comédie et le drame."),
        "Le personnage parle au personnage, l'auteur au public."]
    ],
    rev: ["Texte destiné à la représentation.", "Actes, scènes, répliques, didascalies.", "Tirade, monologue, aparté, stichomythie.", "Double énonciation."],
    exo: "<p>Écris une courte scène de six répliques avec au moins deux didascalies et un aparté.</p>",
    q: [
      ["Les didascalies sont…", "des indications de mise en scène", "les répliques des personnages", "la liste des actes", "En italique."],
      ["Un personnage seul en scène qui parle prononce…", "un monologue", "une stichomythie", "un aparté", "Seul en scène."],
      ["Une nouvelle scène commence quand…", "un personnage entre ou sort", "le décor change de couleur", "un personnage pleure", "Règle du découpage."],
      ["La double énonciation signifie que…", "l'auteur s'adresse aussi au public", "deux acteurs parlent en même temps", "le texte est en deux langues", "Destinataire double."]
    ]
  });

  /* ═══════════ ANGLAIS ═══════════ */
  L("2nde-a-en-emergency-vocabulary", C, "anglais", 3, "Vocabulary: emergency services and how to use them", {
    acc: "Fire, ambulance, police: who do you call, and what do you say?",
    intro: "In an emergency, every second counts. Knowing the names of emergency services, the words to describe a problem and the right way to call for help can save a life.",
    obj: ["name emergency services and the people who work there", "use vocabulary to describe an emergency", "make a clear emergency call"],
    sit: "On your way to school, you see a motorbike accident. The rider is lying on the road and cannot move.",
    tache: "Write the phone call you make to the emergency services.",
    p: [
      ["Emergency services", TB(["Service", "People", "Number in Cameroon"], [["Police", "police officers", "117"], ["Fire brigade", "firefighters", "118"], ["Ambulance / SAMU", "paramedics, doctors, nurses", "119 (SAMU) or the nearest hospital"], ["Gendarmerie", "gendarmes", "113"]]) +
        AT("Numbers can change: check the official numbers displayed in your town."),
        "Police, fire brigade, ambulance, gendarmerie."],
      ["Describing an emergency", UL(["an <strong>accident</strong>, a <strong>fire</strong>, a <strong>flood</strong>, a <strong>robbery</strong>, a <strong>fight</strong> ;", "<strong>injured</strong>, <strong>bleeding</strong>, <strong>unconscious</strong>, <strong>trapped</strong>, <strong>burnt</strong> ;", "to <strong>call for help</strong>, to <strong>rescue</strong>, to <strong>report</strong>, to <strong>give first aid</strong>."]),
        "injured, bleeding, unconscious, to rescue."],
      ["Making the call", "<p>Say <strong>who</strong> you are, <strong>what</strong> happened, <strong>where</strong>, <strong>how many</strong> people are hurt, and <strong>stay on the line</strong>.</p>" +
        EX("<em>— Emergency services, how can I help?<br>— Hello, my name is Ateba. There's been a motorbike accident at the Mvog-Mbi crossroads. A man is injured and bleeding from his leg. He's conscious but he can't move.<br>— Stay with him, don't move him. An ambulance is on its way.</em>") +
        AS("Never move an injured person unless there is danger (fire, traffic)."),
        "Who, what, where, how many — stay on the line."]
    ],
    rev: ["police officer, firefighter, paramedic.", "injured, bleeding, unconscious, trapped.", "Call: who, what, where, how many.", "Do not move the injured person."],
    exo: "<p>Write a dialogue (8 lines) reporting a fire in a market to the fire brigade.</p>",
    q: [
      ["People who put out fires are…", "firefighters", "paramedics", "gendarmes", "Fire brigade."],
      ["A person who has lost consciousness is…", "unconscious", "bleeding", "trapped", "Not awake."],
      ["During an emergency call, you should first say…", "who you are and what happened", "your favourite colour", "nothing", "Clear information."],
      ["« To rescue » means…", "to save someone from danger", "to report a crime", "to drive fast", "Sauver."]
    ]
  });

  L("2nde-a-en-wh-questions", C, "anglais", 5, "Grammar: WH- questions", {
    acc: "Who, what, where, when, why, how: six keys to get information.",
    intro: "WH- questions ask for information, not just yes or no. They start with a question word, followed by an auxiliary and the subject. Knowing their order is essential to ask for directions, report an emergency or interview someone.",
    obj: ["use the correct question word", "build WH- questions with an auxiliary", "distinguish subject and object questions"],
    sit: "You are a school reporter. You must interview the principal about the new school canteen.",
    tache: "Write six WH- questions for the interview.",
    p: [
      ["Question words", TB(["Word", "Asks about", "Example"], [["Who", "a person", "Who is your teacher?"], ["What", "a thing, an action", "What happened?"], ["Where", "a place", "Where do you live?"], ["When", "time", "When does the bus leave?"], ["Why", "a reason", "Why are you late?"], ["How", "manner", "How do you go to school?"], ["Which", "a choice", "Which road is shorter?"], ["Whose", "possession", "Whose bag is this?"]]) +
        "<p>Compounds: <em>how much / how many / how long / how often / how far</em>.</p>",
        "Who, what, where, when, why, how, which, whose."],
      ["Word order", "<p><strong>WH- word + auxiliary + subject + main verb</strong></p>" +
        EX("Where <u>do</u> you live? — When <u>did</u> the accident happen? — Why <u>is</u> she crying? — How long <u>have</u> you been here?") +
        AT("Don't forget the auxiliary: « Where you live? » is wrong."),
        "WH- + auxiliary + subject + verb."],
      ["Subject questions", "<p>When <em>who</em> or <em>what</em> is the <strong>subject</strong>, there is no auxiliary do/does/did.</p>" +
        EX("<em>Who called the police?</em> (subject) — <em>Who did the police call?</em> (object)") +
        AS("Answer first, then make the question: « Mary called the police » → Who called the police?"),
        "Subject question: no do/does/did."]
    ],
    rev: ["Question words and their meanings.", "Order: WH- + auxiliary + subject + verb.", "Subject questions: no do/does/did.", "how much / how many / how long."],
    exo: "<p>Ask questions about the underlined words: 1. She lives <u>in Bamenda</u>. 2. <u>Paul</u> broke the window. 3. The film starts <u>at 8 pm</u>. <em>(Where does she live? Who broke the window? When does the film start?)</em></p>",
    q: [
      ["To ask about a reason, use…", "Why", "Where", "Which", "Reason = why."],
      ["Choose the correct question:", "Where do you live?", "Where you live?", "Where you do live?", "WH- + aux + subject."],
      ["« ___ called you? » (subject)", "Who", "Who did", "Whom did", "No auxiliary in a subject question."],
      ["« How ___ brothers have you got? »", "many", "much", "long", "Countable: many."]
    ]
  });

  L("2nde-a-en-prepositions", C, "anglais", 8, "Grammar: prepositions of place, direction and state", {
    acc: "In, on, at, into, across, along: say exactly where things are and where they go.",
    intro: "Prepositions tell us where something is (place), where it is moving (direction) or in what situation it is (state). They are essential to read maps, give directions and describe an emergency.",
    obj: ["use prepositions of place", "use prepositions of direction", "use common prepositions of state"],
    sit: "A tourist asks you how to go from the bus station to the hospital.",
    tache: "Give clear directions using at least six prepositions.",
    p: [
      ["Place", TB(["Preposition", "Use", "Example"], [["in", "inside an area", "in the classroom, in Douala"], ["on", "on a surface, a street", "on the table, on Ahidjo Street"], ["at", "a precise point", "at the bus stop, at school"], ["next to / beside", "very close", "next to the bank"], ["between", "in the middle of two", "between the post office and the church"], ["opposite", "facing", "opposite the market"], ["behind / in front of", "back / front", "behind the hospital"]]),
        "in, on, at, next to, between, opposite."],
      ["Direction", UL(["<strong>to</strong> : go to the market ;", "<strong>into / out of</strong> : walk into the room, get out of the car ;", "<strong>across</strong> : cross the road, walk across the bridge ;", "<strong>along</strong> : walk along the river ;", "<strong>up / down</strong>, <strong>past</strong>, <strong>through</strong>, <strong>towards</strong>."]) +
        EX("Go along this road, turn left at the roundabout, walk past the school, and the hospital is on your right, opposite the pharmacy."),
        "to, into, across, along, past, through."],
      ["State", UL(["<strong>in danger</strong>, <strong>in trouble</strong>, <strong>in a hurry</strong> ;", "<strong>on fire</strong>, <strong>on duty</strong>, <strong>on holiday</strong> ;", "<strong>at risk</strong>, <strong>at work</strong>, <strong>at peace</strong> ;", "<strong>out of order</strong>, <strong>out of breath</strong>."]) +
        AT("« in » = position ; « into » = movement inside: He is in the house / He runs into the house."),
        "in danger, on fire, at risk, out of order."]
    ],
    rev: ["Place: in, on, at, next to, between, opposite.", "Direction: to, into, across, along, past, through.", "State: in danger, on fire, at risk, out of order.", "in (position) ≠ into (movement)."],
    exo: "<p>Fill in: 1. The house is ___ fire! 2. She jumped ___ the river. 3. We walked ___ the bridge. 4. The phone is ___ order. <em>(on, into, across, out of)</em></p>",
    q: [
      ["The bank is ___ the post office and the church.", "between", "along", "into", "In the middle."],
      ["« Walk ___ the bridge » (from one side to the other)", "across", "in", "at", "Crossing."],
      ["The building is ___ fire!", "on", "in", "at", "Fixed expression."],
      ["He ran ___ the house (movement inside).", "into", "in", "on", "Movement."]
    ]
  });

  /* ═══════════ HISTOIRE ═══════════ */
  L("2nde-a-hist-divisions-geologiques", C, "histoire", 2, "Les grandes divisions géologiques de l'histoire de la Terre", {
    acc: "4,6 milliards d'années résumées en quatre ères.",
    intro: "Avant l'histoire des hommes, la Terre a une très longue histoire. Les géologues la découpent en grandes périodes appelées ères, définies d'après les roches et les fossiles. L'humanité n'apparaît qu'à la toute fin.",
    obj: ["citer les grandes ères géologiques", "situer l'apparition de la vie et de l'homme", "expliquer comment on date ces périodes"],
    sit: "Dans un musée, un panneau affirme que si l'histoire de la Terre durait une journée, l'homme n'apparaîtrait que dans les dernières secondes.",
    tache: "Explique cette comparaison à partir des ères géologiques.",
    p: [
      ["Les ères", TB(["Ère", "Durée approximative", "Événements"], [["Précambrien", "de –4,6 milliards à –540 millions d'années", "formation de la Terre, premières formes de vie dans les océans"], ["Primaire (Paléozoïque)", "–540 à –250 Ma", "poissons, premières plantes terrestres, amphibiens, forêts de fougères"], ["Secondaire (Mésozoïque)", "–250 à –66 Ma", "dinosaures, premiers mammifères et oiseaux"], ["Tertiaire et Quaternaire (Cénozoïque)", "–66 Ma à aujourd'hui", "mammifères, primates, apparition du genre Homo (vers –2,8 Ma)"]]),
        "Précambrien, Primaire, Secondaire, Tertiaire, Quaternaire."],
      ["Comment date-t-on ?", UL(["la <strong>stratigraphie</strong> : les couches de roches se superposent, les plus anciennes en bas ;", "les <strong>fossiles</strong> caractéristiques d'une époque ;", "la <strong>datation radiométrique</strong> (éléments radioactifs comme l'uranium ou le carbone 14 pour les périodes récentes)."]),
        "Couches, fossiles, datation radiométrique."],
      ["L'homme dans le temps long", "<p>Le Quaternaire, commencé il y a environ 2,6 millions d'années, est marqué par l'évolution du genre Homo et par des glaciations. L'Afrique est le berceau de l'humanité.</p>" +
        SV("Si l'histoire de la Terre durait 24 heures, les dinosaures disparaîtraient vers 23 h 39 et Homo sapiens n'apparaîtrait qu'à 23 h 59 min 56 s environ.") +
        AT("Les dates sont des ordres de grandeur, révisés au fil des découvertes."),
        "L'homme apparaît très tard, en Afrique."]
    ],
    rev: ["Terre : environ 4,6 milliards d'années.", "Ères : Précambrien, Primaire, Secondaire, Cénozoïque.", "Méthodes : stratigraphie, fossiles, radiométrie.", "Homo apparaît au Quaternaire, en Afrique."],
    exo: "<p>Construis une frise chronologique des ères géologiques et place-y : premiers poissons, dinosaures, genre Homo.</p>",
    q: [
      ["Les dinosaures vivaient à l'ère…", "secondaire", "primaire", "quaternaire", "Mésozoïque."],
      ["L'âge de la Terre est d'environ…", "4,6 milliards d'années", "6 000 ans", "100 millions d'années", "Datation radiométrique."],
      ["La stratigraphie étudie…", "la superposition des couches de roches", "les étoiles", "les langues anciennes", "Les plus anciennes en bas."],
      ["Le genre Homo apparaît…", "en Afrique", "en Europe", "en Amérique", "Berceau de l'humanité."]
    ]
  });

  L("2nde-a-hist-egypte-pharaonique", C, "histoire", 5, "L'Égypte pharaonique", {
    acc: "Un roi-dieu, un fleuve nourricier, des pyramides : une civilisation de 3 000 ans.",
    intro: "Le long du Nil, en Afrique du Nord-Est, s'est développée l'une des plus anciennes civilisations du monde. L'Égypte pharaonique a duré près de trois millénaires, avec une organisation politique, une économie et une culture remarquables.",
    obj: ["décrire l'organisation politique de l'Égypte", "expliquer le rôle du Nil dans l'économie", "présenter la vie socioculturelle et l'art"],
    sit: "Un camarade affirme que la civilisation égyptienne n'a « rien d'africain ».",
    tache: "Montre, à partir de la géographie et de l'histoire, que l'Égypte est une civilisation africaine.",
    p: [
      ["Organisation politique", UL(["vers –3100, unification de la Haute et de la Basse-Égypte ;", "le <strong>pharaon</strong>, roi considéré comme un dieu vivant, détient tous les pouvoirs ;", "il est aidé par le <strong>vizir</strong>, les scribes, les gouverneurs des provinces (nomes), les prêtres ;", "grandes périodes : Ancien, Moyen et Nouvel Empire."]),
        "Pharaon roi-dieu, vizir, scribes, nomes."],
      ["Activités économiques", "<p>« L'Égypte est un don du Nil » : la crue annuelle dépose un limon fertile.</p>" +
        UL(["agriculture irriguée : blé, orge, lin, papyrus ;", "élevage, pêche ;", "artisanat : tissage, poterie, orfèvrerie ;", "commerce avec la Nubie, le pays de Pount, le Proche-Orient."]),
        "Le Nil et sa crue fondent l'économie."],
      ["Vie socioculturelle et art", TB(["Domaine", "Réalisations"], [["Religion", "polythéisme (Rê, Osiris, Isis…), croyance en la vie après la mort, momification"], ["Écriture", "hiéroglyphes, écriture sur papyrus"], ["Architecture", "pyramides de Gizeh, temples de Karnak et Louxor"], ["Sciences", "calendrier de 365 jours, géométrie, médecine"]]) +
        SV("L'historien sénégalais Cheikh Anta Diop a défendu l'idée de l'africanité de la civilisation égyptienne."),
        "Hiéroglyphes, pyramides, calendrier, momification."]
    ],
    rev: ["Unification vers –3100 ; pharaon roi-dieu.", "Nil : crue, limon, agriculture irriguée.", "Société : pharaon, prêtres, scribes, paysans, esclaves.", "Religion, hiéroglyphes, pyramides, sciences."],
    exo: "<p>Rédige un paragraphe expliquant la phrase « L'Égypte est un don du Nil ».</p>",
    q: [
      ["Le pharaon était considéré comme…", "un dieu vivant", "un simple chef de village", "un marchand", "Roi divin."],
      ["L'écriture égyptienne s'appelle…", "les hiéroglyphes", "le cunéiforme", "l'alphabet latin", "Signes sacrés."],
      ["La richesse agricole de l'Égypte vient…", "de la crue du Nil", "des pluies abondantes", "des mines d'or seulement", "Limon fertile."],
      ["L'Égypte se situe sur le continent…", "africain", "asiatique", "européen", "Nord-Est de l'Afrique."]
    ]
  });

  /* ═══════════ GÉOGRAPHIE ═══════════ */
  L("2nde-a-geo-realiser-carte", C, "geo", 2, "Initiation à la réalisation des cartes", {
    acc: "Titre, légende, échelle, orientation : les règles d'une carte réussie.",
    intro: "Réaliser une carte, c'est représenter un espace et des phénomènes de façon simplifiée, lisible et rigoureuse. Il faut choisir l'information, les figurés et respecter les éléments obligatoires.",
    obj: ["citer les éléments obligatoires d'une carte", "choisir les figurés adaptés", "réaliser une carte simple"],
    sit: "Ton professeur demande une carte des principales villes et des fleuves du Cameroun.",
    tache: "Énumère les étapes et les règles pour réaliser cette carte.",
    p: [
      ["Les éléments obligatoires", TB(["Élément", "Rôle"], [["Titre", "dit ce que représente la carte"], ["Légende", "explique les figurés utilisés"], ["Échelle", "indique le rapport entre distance sur la carte et distance réelle"], ["Orientation", "flèche du Nord"], ["Source et date", "origine des données"]]),
        "Titre, légende, échelle, orientation, source."],
      ["Les figurés", TB(["Type", "Pour représenter", "Exemple"], [["Ponctuel", "un lieu précis", "point, cercle pour une ville"], ["Linéaire", "un axe, une limite", "trait pour une route, un fleuve, une frontière"], ["Zonal (surface)", "une région, une zone", "couleur ou hachures pour une forêt, une région"]]) +
        AS("Couleurs conventionnelles : bleu pour l'eau, vert pour la végétation, rouge pour les villes et les routes, marron pour le relief."),
        "Ponctuel, linéaire, zonal."],
      ["Les étapes", UL(["choisir le sujet et rassembler les données ;", "tracer ou décalquer le fond de carte ;", "choisir les figurés et construire la légende (organisée par thèmes) ;", "placer les informations proprement, écrire les noms horizontalement ;", "ajouter titre, échelle, orientation et source."]) +
        AT("Une carte trop chargée devient illisible : sélectionne les informations essentielles."),
        "Sélectionner, figurer, légender, soigner."]
    ],
    rev: ["Éléments : titre, légende, échelle, orientation, source.", "Figurés : ponctuel, linéaire, zonal.", "Couleurs conventionnelles.", "Légende organisée ; carte lisible."],
    exo: "<p>Réalise une carte du Cameroun avec cinq villes, trois fleuves et la limite de la zone forestière, avec tous les éléments obligatoires.</p>",
    q: [
      ["Pour représenter une ville, on utilise un figuré…", "ponctuel", "zonal", "linéaire", "Un point."],
      ["La légende sert à…", "expliquer les figurés", "donner le titre", "calculer les distances", "Clé de lecture."],
      ["Un fleuve est représenté par un figuré…", "linéaire", "ponctuel", "zonal", "Un trait bleu."],
      ["La couleur conventionnelle de l'eau est…", "le bleu", "le rouge", "le jaune", "Convention."]
    ]
  });

  L("2nde-a-geo-structure-terre", C, "geo", 4, "La structure interne de la Terre", {
    acc: "Croûte, manteau, noyau : un voyage de 6 370 km vers le centre.",
    intro: "Personne n'a jamais atteint le centre de la Terre, mais l'étude des ondes sismiques a permis de connaître sa structure : des couches emboîtées, de plus en plus chaudes et denses vers le centre.",
    obj: ["décrire les couches internes de la Terre", "distinguer croûte continentale et croûte océanique", "relier structure interne et phénomènes de surface"],
    sit: "Après une secousse ressentie à Buea, ton petit frère te demande ce qu'il y a sous nos pieds.",
    tache: "Décris-lui la structure interne de la Terre.",
    p: [
      ["Les couches", TB(["Couche", "Profondeur", "Caractéristiques"], [["Croûte (écorce)", "0 à 5-70 km", "solide, rocheuse ; océanique (basalte, fine) ou continentale (granite, épaisse)"], ["Manteau", "jusqu'à 2 900 km", "roches chaudes ; partie supérieure en partie déformable"], ["Noyau externe", "2 900 à 5 100 km", "liquide, fer et nickel"], ["Noyau interne (graine)", "5 100 à 6 370 km", "solide, très chaud (environ 5 000 °C)"]]),
        "Croûte, manteau, noyau externe liquide, noyau interne solide."],
      ["Lithosphère et asthénosphère", D("Lithosphère", "Ensemble rigide formé de la croûte et du sommet du manteau, découpé en plaques.") + D("Asthénosphère", "Partie du manteau plus chaude et déformable, sur laquelle glissent les plaques."),
        "Les plaques lithosphériques glissent sur l'asthénosphère."],
      ["Comment le sait-on ?", UL(["les <strong>ondes sismiques</strong> changent de vitesse et de direction en traversant des matériaux différents ;", "certaines ondes ne traversent pas les liquides : le noyau externe est donc liquide ;", "les roches volcaniques remontent des matériaux profonds."]) +
        SV("La chaleur interne de la Terre est à l'origine des mouvements des plaques, des volcans comme le mont Cameroun et des séismes."),
        "Les ondes sismiques révèlent la structure."]
    ],
    rev: ["Croûte (continentale/océanique), manteau, noyau.", "Noyau externe liquide, interne solide.", "Lithosphère rigide, asthénosphère déformable.", "Connaissance par les ondes sismiques."],
    exo: "<p>Dessine une coupe de la Terre avec ses couches, leurs profondeurs et leur état (solide/liquide).</p>",
    q: [
      ["La couche la plus externe de la Terre est…", "la croûte", "le noyau", "le manteau", "Écorce."],
      ["Le noyau externe est…", "liquide", "solide", "gazeux", "Les ondes S ne le traversent pas."],
      ["Les plaques lithosphériques glissent sur…", "l'asthénosphère", "le noyau interne", "l'atmosphère", "Manteau déformable."],
      ["On connaît la structure interne grâce…", "aux ondes sismiques", "aux forages jusqu'au centre", "aux satellites seulement", "Sismologie."]
    ]
  });

  /* ═══════════ ECM ═══════════ */
  L("2nde-a-ecm-production", C, "ecm", 1, "La production", {
    acc: "Du champ de cacao à la tablette de chocolat : produire, c'est créer de la richesse.",
    intro: "La production est l'activité qui crée des biens et des services pour satisfaire les besoins. Elle mobilise des facteurs (travail, capital, ressources naturelles) et se répartit en trois secteurs.",
    obj: ["définir la production", "identifier les facteurs de production", "classer les activités par secteur"],
    sit: "Dans ton quartier, il y a une boulangerie, un champ de maïs, une couturière et un cybercafé.",
    tache: "Classe ces activités par secteur et identifie leurs facteurs de production.",
    p: [
      ["Définition", D("Production", "Activité économique qui consiste à créer des biens (objets matériels) ou des services (prestations immatérielles) destinés à satisfaire des besoins.") +
        EX("Biens : maïs, pain, vêtement. Services : transport, soins, enseignement, connexion internet."),
        "Produire = créer des biens et des services."],
      ["Les facteurs de production", TB(["Facteur", "Exemples"], [["Travail", "activité humaine : agriculteur, ouvrier, couturière"], ["Capital", "machines, outils, bâtiments, argent investi"], ["Ressources naturelles", "terre, eau, forêt, minerais"], ["Savoir-faire, technologie", "connaissances, innovation"]]),
        "Travail, capital, ressources naturelles."],
      ["Les secteurs d'activité", TB(["Secteur", "Activités", "Exemples au Cameroun"], [["Primaire", "exploitation directe de la nature", "agriculture (cacao, café, banane), pêche, élevage, exploitation forestière, mines"], ["Secondaire", "transformation des matières premières", "agro-industrie, brasseries, cimenteries, raffinerie"], ["Tertiaire", "services", "commerce, transport, banque, santé, éducation, télécommunications"]]) +
        SV("Le Cameroun est l'un des principaux producteurs africains de cacao."),
        "Primaire, secondaire, tertiaire."]
    ],
    rev: ["Production : biens et services.", "Facteurs : travail, capital, ressources naturelles.", "Secteurs : primaire, secondaire, tertiaire.", "Exemples camerounais."],
    exo: "<p>Classe dans les trois secteurs : planteur de café, chauffeur de taxi, brasserie, pêcheur, enseignant, usine de ciment.</p>",
    q: [
      ["Un chauffeur de taxi travaille dans le secteur…", "tertiaire", "primaire", "secondaire", "Service de transport."],
      ["Une cimenterie appartient au secteur…", "secondaire", "primaire", "tertiaire", "Transformation."],
      ["Les machines et outils constituent…", "le capital", "le travail", "les ressources naturelles", "Facteur capital."],
      ["Un soin médical est…", "un service", "un bien", "une matière première", "Prestation immatérielle."]
    ]
  });

  L("2nde-a-ecm-distribution", C, "ecm", 2, "La distribution", {
    acc: "Du producteur au consommateur : grossistes, détaillants, transporteurs.",
    intro: "Une fois produits, les biens doivent parvenir aux consommateurs. La distribution regroupe toutes les activités qui assurent ce passage : transport, stockage, vente en gros et au détail.",
    obj: ["définir la distribution", "décrire les circuits de distribution", "identifier les acteurs et leurs rôles"],
    sit: "Les tomates de Foumbot arrivent sur les marchés de Douala plus chères qu'au champ.",
    tache: "Explique le circuit suivi par les tomates et pourquoi leur prix augmente.",
    p: [
      ["Définition", D("Distribution", "Ensemble des opérations qui permettent d'acheminer les biens du producteur jusqu'au consommateur final.") +
        UL(["transport ;", "stockage et conservation ;", "vente (en gros, au détail) ;", "publicité et information."]),
        "Acheminer les biens jusqu'au consommateur."],
      ["Les circuits", TB(["Circuit", "Intermédiaires", "Exemple"], [["Direct", "aucun", "le paysan vend lui-même au marché"], ["Court", "un seul (détaillant)", "le boulanger vend au boutiquier du quartier"], ["Long", "plusieurs (grossiste, demi-grossiste, détaillant)", "tomates de Foumbot → grossiste → revendeuse → consommateur"]]),
        "Direct, court, long."],
      ["Les acteurs", UL(["<strong>grossiste</strong> : achète en grande quantité au producteur ;", "<strong>détaillant</strong> : vend à l'unité au consommateur (boutique, marché, supermarché) ;", "<strong>transporteur</strong>, <strong>commissionnaire</strong>, <strong>« bayam-sellam »</strong> sur les marchés."]) +
        AT("Chaque intermédiaire ajoute une marge : plus le circuit est long, plus le prix final augmente.") +
        SV("Le commerce en ligne et le paiement mobile créent de nouveaux circuits plus courts."),
        "Plus d'intermédiaires = prix plus élevé."]
    ],
    rev: ["Distribution : du producteur au consommateur.", "Transport, stockage, vente.", "Circuits direct, court, long.", "Grossiste, détaillant ; marges."],
    exo: "<p>Décris le circuit de distribution d'un produit que ta famille achète souvent et indique son type.</p>",
    q: [
      ["Un circuit sans intermédiaire est…", "direct", "long", "court", "Du producteur au consommateur."],
      ["Le grossiste achète…", "en grande quantité", "à l'unité", "seulement pour lui", "Vente en gros."],
      ["Plus le circuit est long…", "plus le prix final augmente", "plus le prix baisse", "plus le produit est frais", "Marges successives."],
      ["Le détaillant vend…", "au consommateur final", "au producteur", "au grossiste", "Vente au détail."]
    ]
  });

  L("2nde-a-ecm-consommation", C, "ecm", 3, "La consommation", {
    acc: "Consommer, c'est satisfaire un besoin… et faire des choix.",
    intro: "La consommation est l'utilisation des biens et des services pour satisfaire des besoins. Le consommateur a des droits et des devoirs, et ses choix ont des conséquences sur son budget, sa santé et l'environnement.",
    obj: ["définir la consommation et ses formes", "hiérarchiser les besoins", "adopter une consommation responsable"],
    sit: "Ton cousin dépense tout son argent de poche en crédit téléphonique et n'a plus de quoi acheter ses fournitures.",
    tache: "Aide-le à classer ses besoins et à mieux consommer.",
    p: [
      ["Définition et formes", D("Consommation", "Utilisation d'un bien ou d'un service pour satisfaire un besoin.") +
        TB(["Forme", "Exemple"], [["Finale", "les ménages achètent du riz, des vêtements"], ["Intermédiaire", "une entreprise utilise de la farine pour fabriquer du pain"], ["Individuelle / collective", "un repas / l'éclairage public, l'école"]]),
        "Consommation finale, intermédiaire, collective."],
      ["Les besoins", UL(["<strong>besoins primaires (vitaux)</strong> : se nourrir, se loger, se soigner, se vêtir ;", "<strong>besoins secondaires</strong> : éducation, transport, communication ;", "<strong>besoins tertiaires (de luxe)</strong> : loisirs coûteux, objets de prestige."]) +
        AS("Avant d'acheter : en ai-je vraiment besoin ? ai-je comparé les prix ? puis-je payer sans m'endetter ?"),
        "Primaires, secondaires, de luxe."],
      ["Le consommateur responsable", UL(["droits : information sur le prix et la composition, sécurité, recours en cas de fraude ;", "devoirs : vérifier la date de péremption, garder les reçus, ne pas gaspiller ;", "consommer local, limiter les déchets plastiques."]) +
        AT("Méfie-toi des produits contrefaits ou périmés vendus à bas prix : ils peuvent nuire à la santé."),
        "Droits, devoirs, consommation responsable."]
    ],
    rev: ["Consommation : satisfaire un besoin.", "Finale, intermédiaire, collective.", "Besoins primaires, secondaires, de luxe.", "Droits et devoirs du consommateur."],
    exo: "<p>Classe ces dépenses selon le type de besoin : riz, crédit téléphonique, frais de scolarité, baskets de marque, médicaments.</p>",
    q: [
      ["Se nourrir est un besoin…", "primaire", "de luxe", "secondaire", "Vital."],
      ["La farine utilisée par un boulanger est une consommation…", "intermédiaire", "finale", "de luxe", "Elle sert à produire."],
      ["Un devoir du consommateur :", "vérifier la date de péremption", "acheter sans comparer", "jeter les reçus", "Vigilance."],
      ["L'éclairage public est une consommation…", "collective", "individuelle", "intermédiaire", "Pour tous."]
    ]
  });

  /* ═══════════ PHILOSOPHIE ═══════════ */
  L("2nde-a-philo-origine-objet-methode", C, "philo", 2, "Origine, objet et méthode de la philosophie", {
    acc: "Née de l'étonnement, la philosophie interroge tout par la raison.",
    intro: "La philosophie a une histoire : on situe souvent sa naissance en Grèce au VIe siècle av. J.-C., mais la réflexion sur le sens de la vie existe dans toutes les cultures, y compris africaines. Elle a un objet très large et une méthode : le questionnement rationnel.",
    obj: ["situer l'origine de la philosophie", "définir son objet", "décrire sa méthode"],
    sit: "Un camarade affirme que la philosophie est « une invention des Grecs que les Africains doivent seulement apprendre ».",
    tache: "Discute cette affirmation en présentant l'origine et la méthode de la philosophie.",
    p: [
      ["L'origine", UL(["en Grèce, au VIe siècle av. J.-C., des penseurs (Thalès, Pythagore, puis Socrate, Platon, Aristote) cherchent des explications <strong>rationnelles</strong> au monde, au lieu des seules explications par les mythes ;", "des sagesses plus anciennes existent en Égypte, en Inde, en Chine ;", "les traditions africaines portent une réflexion sur l'homme, la communauté, la mort (débat sur l'« ethnophilosophie »)."]) +
        "<p>Le point de départ est l'<strong>étonnement</strong> : s'interroger sur ce qui paraît évident.</p>",
        "Passage du mythe à la raison ; l'étonnement."],
      ["L'objet", "<p>La philosophie s'intéresse à des questions fondamentales que les sciences ne tranchent pas seules :</p>" +
        TB(["Question", "Domaine"], [["Que puis-je savoir ?", "théorie de la connaissance"], ["Que dois-je faire ?", "morale, politique"], ["Que m'est-il permis d'espérer ?", "religion, sens de la vie"], ["Qu'est-ce que l'homme ?", "anthropologie"]]),
        "Connaître, agir, espérer, comprendre l'homme."],
      ["La méthode", UL(["le <strong>doute</strong> et la remise en question des opinions ;", "la <strong>conceptualisation</strong> : définir précisément les mots ;", "l'<strong>argumentation</strong> : justifier par des raisons ;", "le <strong>dialogue</strong> : confronter les points de vue (dialectique socratique)."]) +
        AT("Philosopher n'est pas donner son opinion : c'est examiner les opinions, les siennes comprises, par des arguments."),
        "Douter, définir, argumenter, dialoguer."]
    ],
    rev: ["Origine grecque (VIe s. av. J.-C.) : du mythe à la raison.", "Sagesses africaines et orientales anciennes.", "Objet : connaître, agir, espérer, l'homme.", "Méthode : doute, concepts, arguments, dialogue."],
    exo: "<p>Rédige un paragraphe argumenté répondant à la question : « La philosophie est-elle seulement grecque ? »</p>",
    q: [
      ["Selon la tradition, la philosophie naît de…", "l'étonnement", "la peur", "la richesse", "S'interroger sur l'évidence."],
      ["La philosophie grecque marque le passage…", "du mythe à la raison", "de la raison au mythe", "de l'écrit à l'oral", "Explications rationnelles."],
      ["« Que dois-je faire ? » relève de…", "la morale", "la théorie de la connaissance", "la géométrie", "Question de l'action."],
      ["Philosopher, c'est…", "examiner les opinions par des arguments", "donner son avis sans justifier", "réciter des citations", "Méthode rationnelle."]
    ]
  });

  L("2nde-a-philo-role-philosophe", C, "philo", 3, "Rôle du philosophe dans la cité", {
    acc: "Socrate, le « taon » d'Athènes : réveiller les consciences.",
    intro: "Le philosophe ne vit pas hors du monde. Dans la cité, c'est-à-dire la communauté politique, il éclaire les citoyens, critique les injustices et défend la raison et la liberté de penser, parfois à ses risques.",
    obj: ["définir la cité", "décrire les rôles du philosophe dans la société", "illustrer par des figures de philosophes engagés"],
    sit: "Un débat éclate en classe : « À quoi sert un philosophe dans un pays qui a besoin d'ingénieurs et de médecins ? »",
    tache: "Montre l'utilité sociale du philosophe.",
    p: [
      ["La cité", D("Cité", "Communauté politique organisée, avec ses lois et ses institutions ; aujourd'hui, la société et l'État.") +
        "<p>Pour Aristote, l'homme est un « animal politique » : il ne s'accomplit que dans la cité.</p>",
        "La cité = la communauté politique."],
      ["Les rôles du philosophe", UL(["<strong>éveilleur de conscience</strong> : faire réfléchir chacun sur ses opinions (Socrate) ;", "<strong>critique</strong> : dénoncer les préjugés, les injustices, les abus de pouvoir ;", "<strong>éducateur</strong> : former des citoyens capables de juger par eux-mêmes ;", "<strong>conseiller</strong> : éclairer les choix moraux et politiques (bioéthique, environnement, numérique)."]),
        "Éveiller, critiquer, éduquer, éclairer."],
      ["Des philosophes engagés", TB(["Philosophe", "Engagement"], [["Socrate (Athènes, Ve s. av. J.-C.)", "interroge les citoyens ; condamné à mort pour « corruption de la jeunesse »"], ["Les philosophes des Lumières (XVIIIe s.)", "défense de la tolérance, de la liberté, critique de l'absolutisme"], ["Penseurs africains (XXe s.)", "réflexion sur la colonisation, l'indépendance, le développement (Fanon, Towa, Eboussi Boulaga)"]]) +
        AT("Le philosophe ne donne pas des ordres : il propose des raisons, que chacun reste libre d'examiner."),
        "Socrate, les Lumières, les penseurs africains."]
    ],
    rev: ["Cité = communauté politique.", "L'homme, « animal politique » (Aristote).", "Rôles : éveiller, critiquer, éduquer, éclairer.", "Figures : Socrate, Lumières, penseurs africains."],
    exo: "<p>Choisis un problème actuel de ta société et explique comment un philosophe pourrait aider à y réfléchir.</p>",
    q: [
      ["Pour Aristote, l'homme est…", "un animal politique", "un être solitaire", "une machine", "Il vit dans la cité."],
      ["Socrate fut condamné pour…", "corruption de la jeunesse", "vol", "trahison militaire", "Procès de 399 av. J.-C."],
      ["Un rôle du philosophe dans la cité :", "éveiller les consciences", "voter les lois à la place des citoyens", "commander l'armée", "Faire réfléchir."],
      ["Le philosophe propose…", "des raisons à examiner", "des ordres à exécuter", "des recettes de cuisine", "Liberté de jugement."]
    ]
  });

  /* ═══════════ INFORMATIQUE ═══════════ */
  L("2nde-a-info-apprendre-ia", C, "info", 1, "Principes d'apprentissage à travers l'intelligence artificielle", {
    acc: "Une IA n'est pas programmée règle par règle : elle apprend à partir d'exemples.",
    intro: "L'intelligence artificielle (IA) désigne des programmes capables d'accomplir des tâches qui semblent demander de l'intelligence : reconnaître une image, traduire, répondre à une question. La plupart apprennent à partir de grandes quantités de données. Bien utilisée, l'IA peut aussi aider à apprendre.",
    obj: ["définir l'intelligence artificielle", "expliquer le principe de l'apprentissage automatique", "utiliser l'IA pour apprendre sans tricher"],
    sit: "Ta camarade utilise un assistant IA pour faire ses devoirs à sa place. Toi, tu voudrais t'en servir pour mieux comprendre tes cours.",
    tache: "Explique comment fonctionne une IA et propose trois usages qui aident vraiment à apprendre.",
    p: [
      ["Qu'est-ce que l'IA ?", D("Intelligence artificielle", "Ensemble de techniques qui permettent à une machine d'imiter certaines capacités humaines : percevoir, raisonner, apprendre, communiquer.") +
        UL(["reconnaissance vocale et faciale ;", "traduction automatique ;", "assistants conversationnels (chatbots) ;", "recommandations (vidéos, musique)."]),
        "L'IA imite certaines capacités humaines."],
      ["L'apprentissage automatique", "<p>Au lieu d'écrire toutes les règles, on fournit à la machine de très nombreux <strong>exemples</strong> (données). Elle ajuste ses paramètres pour repérer des régularités, puis applique ce qu'elle a appris à de nouveaux cas.</p>" +
        TB(["Étape", "Exemple : reconnaître une mangue"], [["Données d'entraînement", "des milliers de photos étiquetées « mangue » / « pas mangue »"], ["Entraînement", "le modèle ajuste ses paramètres pour réduire ses erreurs"], ["Test", "on vérifie sur des photos qu'il n'a jamais vues"], ["Utilisation", "il reconnaît une nouvelle photo de mangue"]]) +
        AT("Une IA peut se tromper ou reproduire les biais de ses données : elle ne « comprend » pas comme un humain."),
        "Données → entraînement → test → utilisation."],
      ["Apprendre avec l'IA", UL(["demander une <strong>explication</strong> d'une notion avec des exemples ;", "se faire <strong>interroger</strong> (quiz) avant un contrôle ;", "demander une <strong>correction commentée</strong> de son propre travail ;", "vérifier les réponses dans le cours ou le manuel."]) +
        AS("Fais d'abord l'exercice seul, puis utilise l'IA pour comprendre tes erreurs : c'est ainsi qu'on progresse."),
        "L'IA aide à comprendre, pas à remplacer l'effort."]
    ],
    rev: ["IA : imiter des capacités humaines.", "Apprentissage automatique : apprendre à partir d'exemples.", "Étapes : données, entraînement, test, utilisation.", "Erreurs et biais possibles.", "Usage pour apprendre : expliquer, interroger, corriger."],
    exo: "<p>Rédige trois consignes (prompts) à donner à un assistant IA pour réviser un chapitre d'histoire sans qu'il fasse le travail à ta place.</p>",
    q: [
      ["L'apprentissage automatique repose sur…", "de nombreux exemples (données)", "une seule règle écrite", "le hasard", "Machine learning."],
      ["Une IA peut…", "se tromper", "être toujours parfaite", "ressentir des émotions", "Erreurs et biais."],
      ["Un bon usage de l'IA pour apprendre :", "se faire interroger avant un contrôle", "copier ses réponses sans les lire", "lui faire passer l'examen", "Apprendre activement."],
      ["La phase où l'on vérifie le modèle sur des données nouvelles s'appelle…", "le test", "l'entraînement", "l'étiquetage", "Évaluation."]
    ]
  });

  L("2nde-a-info-presentation-pc", C, "info", 5, "Présentation d'un PC", {
    acc: "Unité centrale, périphériques, logiciels : les trois mondes de l'ordinateur.",
    intro: "Un ordinateur personnel (PC) est un système qui traite l'information. Il se compose de matériel (ce qu'on peut toucher) et de logiciels (les programmes). Le matériel comprend l'unité centrale et les périphériques.",
    obj: ["distinguer matériel et logiciel", "classer les périphériques", "décrire le fonctionnement d'un PC"],
    sit: "Ton oncle veut acheter un ordinateur pour son secrétariat. Il te demande de lui expliquer ce qu'il faut.",
    tache: "Présente-lui les éléments d'un PC et leur rôle.",
    p: [
      ["Matériel et logiciel", D("Matériel (hardware)", "Éléments physiques : boîtier, écran, clavier, carte mère…") + D("Logiciel (software)", "Programmes : système d'exploitation (Windows, Linux, Android), logiciels d'application (traitement de texte, navigateur)."),
        "Matériel = physique ; logiciel = programmes."],
      ["Les périphériques", TB(["Type", "Rôle", "Exemples"], [["Entrée", "envoyer des données à l'ordinateur", "clavier, souris, scanner, micro, webcam"], ["Sortie", "restituer les résultats", "écran, imprimante, haut-parleurs"], ["Entrée-sortie", "les deux", "écran tactile, clé USB, disque externe, imprimante multifonction"], ["Communication", "relier à un réseau", "modem, carte réseau, routeur Wi-Fi"]]),
        "Entrée, sortie, entrée-sortie, communication."],
      ["Le fonctionnement", "<p>Schéma général : <strong>entrée → traitement (unité centrale) → sortie</strong>, avec <strong>stockage</strong> des données.</p>" +
        EX("Tu tapes un texte (entrée : clavier), le processeur le traite, il s'affiche (sortie : écran), tu l'enregistres (stockage : disque).") +
        AS("Types de PC : ordinateur de bureau, ordinateur portable, tout-en-un, mini-PC."),
        "Entrée, traitement, sortie, stockage."]
    ],
    rev: ["PC = matériel + logiciel.", "Unité centrale + périphériques.", "Périphériques d'entrée, de sortie, d'entrée-sortie, de communication.", "Entrée → traitement → sortie + stockage."],
    exo: "<p>Classe : imprimante, souris, clé USB, micro, écran tactile, haut-parleur, scanner.</p>",
    q: [
      ["Windows est…", "un logiciel (système d'exploitation)", "un périphérique", "un composant matériel", "Software."],
      ["Le clavier est un périphérique…", "d'entrée", "de sortie", "de communication", "Il envoie des données."],
      ["Une clé USB est un périphérique…", "d'entrée-sortie", "d'entrée seulement", "de sortie seulement", "On lit et on écrit."],
      ["L'imprimante est un périphérique…", "de sortie", "d'entrée", "de traitement", "Elle restitue."]
    ]
  });

  L("2nde-a-info-fichiers-dossiers", C, "info", 8, "Notion de fichier et de dossier", {
    acc: "Bien ranger ses documents numériques comme on range un classeur.",
    intro: "Toutes les informations enregistrées sur un ordinateur le sont sous forme de fichiers, rangés dans des dossiers. Savoir les nommer, les organiser et les manipuler évite de perdre son travail.",
    obj: ["définir fichier, dossier et extension", "organiser une arborescence", "réaliser les opérations de base sur les fichiers"],
    sit: "Ton exposé est introuvable : ton bureau est rempli de fichiers nommés « Document1 », « Document2 »…",
    tache: "Propose une organisation de dossiers et des règles de nommage.",
    p: [
      ["Fichier, dossier, extension", D("Fichier", "Ensemble d'informations enregistrées sous un nom : un texte, une image, une vidéo, un programme.") + D("Dossier (répertoire)", "Conteneur qui regroupe des fichiers et d'autres dossiers.") +
        TB(["Extension", "Type de fichier"], [[".docx, .odt", "texte"], [".xlsx", "tableur"], [".pdf", "document à lire"], [".jpg, .png", "image"], [".mp3", "son"], [".mp4", "vidéo"], [".exe", "programme"]]),
        "Nom.extension ; l'extension indique le type."],
      ["L'arborescence", "<p>Les dossiers s'emboîtent pour former une <strong>arborescence</strong>. Le <strong>chemin</strong> indique l'emplacement d'un fichier.</p>" +
        EX("C:\\Utilisateurs\\Ada\\Documents\\2nde\\Histoire\\expose_egypte.docx", "Chemin d'accès") +
        AS("Règles de nommage : nom clair, date si besoin, pas de caractères spéciaux (/ \\ : * ? « »)."),
        "Arborescence et chemin d'accès."],
      ["Les opérations", TB(["Opération", "Raccourci (Windows)"], [["Créer un dossier", "Ctrl + Maj + N"], ["Copier / Coller", "Ctrl + C / Ctrl + V"], ["Couper (déplacer)", "Ctrl + X"], ["Renommer", "F2"], ["Supprimer (corbeille)", "Suppr"], ["Rechercher", "barre de recherche de l'explorateur"]]) +
        AT("Une suppression avec Maj + Suppr ne passe pas par la corbeille : le fichier est difficile à récupérer. Fais des sauvegardes régulières (clé USB, cloud)."),
        "Copier, couper, renommer, supprimer, sauvegarder."]
    ],
    rev: ["Fichier = nom + extension.", "Dossier = conteneur ; arborescence.", "Chemin d'accès.", "Opérations : créer, copier, déplacer, renommer, supprimer.", "Sauvegarder régulièrement."],
    exo: "<p>Dessine l'arborescence que tu utiliserais pour ranger tes travaux de 2nde par matière et par trimestre.</p>",
    q: [
      ["L'extension .pdf correspond à…", "un document à lire", "une vidéo", "un programme", "Portable Document Format."],
      ["Un dossier peut contenir…", "des fichiers et d'autres dossiers", "seulement des images", "rien", "Conteneur."],
      ["Le raccourci pour renommer est…", "F2", "Ctrl + C", "Suppr", "Sous Windows."],
      ["Couper puis coller un fichier permet de…", "le déplacer", "le dupliquer", "le supprimer définitivement", "Ctrl + X puis Ctrl + V."]
    ]
  });
})();
