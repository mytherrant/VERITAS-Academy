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
  L("5e-fr-present-imparfait", "5e", "francais", 4, "Le présent et l'imparfait de l'indicatif", {
    acc: "« Je mange » maintenant, « je mangeais » autrefois : deux temps, deux regards.",
    intro: "Le présent situe une action au moment où l'on parle ; l'imparfait la situe dans le passé, souvent comme une habitude ou un décor. Savoir les former et les employer est indispensable pour raconter.",
    obj: ["conjuguer les verbes des trois groupes au présent", "former l'imparfait à partir du radical de « nous »", "employer chaque temps à bon escient"],
    sit: "Ta grand-mère raconte : « Quand j'étais petite, nous allions puiser l'eau à la source. » Ton petit frère ne comprend pas pourquoi elle ne dit pas « nous allons ».",
    tache: "Explique-lui la valeur de l'imparfait et conjugue « aller » aux deux temps.",
    p: [
      ["Le présent de l'indicatif", TB(["Groupe", "Terminaisons", "Exemple"], [["1er groupe (-er)", "-e, -es, -e, -ons, -ez, -ent", "je chante, nous chantons"], ["2e groupe (-ir, -issons)", "-is, -is, -it, -issons, -issez, -issent", "je finis, nous finissons"], ["3e groupe", "-s, -s, -t (ou -d), -ons, -ez, -ent", "je pars, il prend, ils partent"]]) +
        "<p>Verbes à connaître par cœur : <em>être</em> (je suis, nous sommes, ils sont), <em>avoir</em> (j'ai, nous avons, ils ont), <em>aller</em> (je vais, nous allons, ils vont), <em>faire</em> (je fais, vous faites, ils font).</p>",
        "Présent : action en cours, habitude actuelle ou vérité générale."],
      ["La formation de l'imparfait", "<p>On prend le radical de la 1re personne du pluriel du présent et on ajoute <strong>-ais, -ais, -ait, -ions, -iez, -aient</strong> pour tous les verbes.</p>" +
        EX("nous <u>finiss</u>ons → je finissais ; nous <u>pren</u>ons → nous prenions ; nous <u>all</u>ons → ils allaient.") +
        AT("Seul <strong>être</strong> fait exception : j'<strong>étais</strong>, nous étions. Et n'oublie pas le <em>i</em> de « nous criions », « vous étudiiez »."),
        "Imparfait = radical de « nous » + -ais, -ais, -ait, -ions, -iez, -aient."],
      ["Les valeurs des deux temps", TB(["Temps", "Valeur", "Exemple"], [["Présent", "action qui se passe maintenant", "Le taxi arrive."], ["Présent", "habitude ou vérité générale", "La Sanaga se jette dans l'océan."], ["Imparfait", "habitude dans le passé", "Chaque soir, nous écoutions des contes."], ["Imparfait", "description, décor d'un récit", "Le ciel était gris, le vent soufflait."]]),
        "Imparfait : habitude passée ou description dans un récit."]
    ],
    rev: ["Présent : terminaisons selon le groupe du verbe.", "Imparfait : radical de « nous » + -ais, -ais, -ait, -ions, -iez, -aient.", "Exception : être → j'étais.", "Présent = maintenant ; imparfait = habitude passée ou décor."],
    exo: "<p>Mets à l'imparfait : 1. Nous jouons au ballon. 2. Tu finis tes devoirs. 3. Ils font la vaisselle. 4. Je suis content. <em>(jouions ; finissais ; faisaient ; étais)</em></p>",
    q: [
      ["Imparfait de « nous prenons » :", "nous prenions", "nous prendions", "nous prenons", "Radical pren- + -ions."],
      ["Imparfait du verbe être, 1re personne :", "j'étais", "j'être", "je suisais", "Être a un radical irrégulier ét-."],
      ["« Autrefois, mon père ___ à pied. » (aller)", "allait", "va", "allera", "Habitude passée : imparfait."],
      ["« La Terre ___ autour du Soleil. » La valeur du présent est…", "une vérité générale", "une habitude passée", "un décor", "C'est vrai en tout temps."]
    ]
  });

  L("5e-fr-description-sentiments", "5e", "francais", 6, "La description enrichie de l'expression des sentiments", {
    acc: "Décrire un lieu, c'est aussi dire ce qu'il nous fait ressentir.",
    intro: "Une description devient vivante quand le narrateur exprime ses émotions : joie, peur, tristesse, admiration. On décrit ce que l'on voit, entend, sent, et ce que l'on éprouve.",
    obj: ["organiser une description", "utiliser les cinq sens", "exprimer des sentiments avec un vocabulaire précis"],
    sit: "Ton professeur demande : « Décris le marché de ton quartier un samedi matin et dis ce que tu ressens. »",
    tache: "Rédige un paragraphe descriptif d'une dizaine de lignes qui mêle observations et sentiments.",
    p: [
      ["Organiser la description", UL(["Choisir un <strong>ordre</strong> : de loin à près, de gauche à droite, du général au détail.", "Utiliser des <strong>indicateurs de lieu</strong> : à l'entrée, au milieu, plus loin, au fond, à droite.", "Employer l'<strong>imparfait</strong> dans un récit au passé, le <strong>présent</strong> sinon."]),
        "Un ordre clair guide le regard du lecteur."],
      ["Décrire avec les cinq sens", TB(["Sens", "Exemples d'expressions"], [["La vue", "des tas de tomates rouges, des pagnes multicolores"], ["L'ouïe", "les cris des vendeuses, le klaxon des motos"], ["L'odorat", "l'odeur du poisson fumé, du soya grillé"], ["Le toucher", "la chaleur du soleil, la poussière sur les pieds"], ["Le goût", "le beignet sucré, la prune salée"]]),
        "Plus on mobilise de sens, plus la description est vivante."],
      ["Exprimer ses sentiments", TB(["Sentiment", "Vocabulaire"], [["Joie", "être ravi, enchanté, heureux, s'émerveiller"], ["Peur", "être inquiet, effrayé, frissonner"], ["Tristesse", "être mélancolique, avoir le cœur serré"], ["Admiration", "être fasciné, ébloui"]]) +
        EX("Au milieu du marché, les étals de mangues dorées brillaient sous le soleil ; <u>j'en avais l'eau à la bouche et le cœur léger</u>.") +
        AS("Varie les procédés : verbes de sentiment, adjectifs, comparaisons (« comme une ruche en fête »)."),
        "Observation + émotion = description enrichie."]
    ],
    rev: ["Choisir un ordre de description.", "Utiliser des indicateurs de lieu.", "Mobiliser les cinq sens.", "Exprimer ses sentiments avec un vocabulaire précis et des comparaisons."],
    exo: "<p>Complète chaque phrase par un sentiment : 1. Devant la mer pour la première fois, je… 2. Dans la forêt la nuit, je… 3. En quittant mon village, je… </p>",
    q: [
      ["« L'odeur du poisson fumé » fait appel à…", "l'odorat", "l'ouïe", "la vue", "On sent une odeur."],
      ["Quel mot exprime la peur ?", "effrayé", "ravi", "ébloui", "Être effrayé, c'est avoir peur."],
      ["« Au fond », « à droite » sont des…", "indicateurs de lieu", "verbes de sentiment", "adjectifs de couleur", "Ils situent les éléments."],
      ["« Le marché bourdonnait comme une ruche » est…", "une comparaison", "une énumération", "un dialogue", "Le mot « comme » l'introduit."]
    ]
  });

  /* ═══════════ ANGLAIS ═══════════ */
  L("5e-en-meeting-people", "5e", "anglais", 1, "Meeting and introducing people", {
    acc: "Let me introduce my cousin. — Pleased to meet you!",
    intro: "In Form Two, you go beyond « my name is ». You learn to introduce people to each other, to use formal and informal expressions, and to respond politely.",
    obj: ["introduce someone formally and informally", "respond to an introduction", "ask follow-up questions"],
    sit: "Your aunt from Kribi visits your school and you meet your class teacher at the gate.",
    tache: "Introduce your aunt to your teacher and keep the conversation going for four lines.",
    p: [
      ["Formal and informal introductions", TB(["Informal (friends)", "Formal (adults, teachers)"], [["This is my friend Tanyi.", "Let me introduce Mrs Ngo Bassa."], ["Meet my cousin Lum.", "May I introduce my aunt, Mrs Eyenga?"], ["Hi! / Hey!", "How do you do? / Pleased to meet you."]]),
        "Use formal expressions with adults you do not know well."],
      ["Responding", UL(["Nice to meet you. — Nice to meet you too.", "Pleased to meet you. — The pleasure is mine.", "How do you do? — How do you do?"]) +
        AT("« How do you do? » is not a real question about health: you answer with the same words."),
        "Answer an introduction with a polite formula."],
      ["Keeping the conversation going", UL(["Where do you come from?", "What do you do? — I'm a nurse.", "How long have you been in Douala?", "Do you know my mother?"]) +
        EX("<em>Me: Mr Fomba, let me introduce my aunt, Mrs Eyenga.<br>Teacher: Pleased to meet you, Mrs Eyenga.<br>Aunt: Pleased to meet you too. My nephew talks about you a lot!<br>Teacher: He is a good pupil.</em>", "Dialogue"),
        "Ask questions to show interest."]
    ],
    rev: ["Informal: This is…, Meet…", "Formal: Let me introduce…, May I introduce…", "Answers: Nice to meet you (too); The pleasure is mine.", "How do you do? → How do you do?"],
    exo: "<p>Write a short dialogue: you introduce your friend Bih to your father.</p>",
    q: [
      ["Which is formal?", "May I introduce Mr Atangana?", "Hey, meet Joe!", "This is Bob, OK?", "May I introduce is polite and formal."],
      ["Answer to « How do you do? »", "How do you do?", "I'm fine, thanks.", "I do my homework.", "We repeat the same formula."],
      ["« Pleased to meet you. » — « ___ »", "The pleasure is mine.", "Goodbye.", "I'm twelve.", "A polite answer."],
      ["To introduce your friend, you say:", "This is my friend Ndi.", "These is my friend Ndi.", "He are my friend Ndi.", "One person: this is."]
    ]
  });

  L("5e-en-simple-past", "5e", "anglais", 2, "The simple past tense: affirmative, negative and questions", {
    acc: "Yesterday I played, I went, I did not sleep. Did you?",
    intro: "The simple past tells finished actions at a definite time in the past. Regular verbs take -ed; irregular verbs have special forms that you must learn.",
    obj: ["form the simple past of regular and irregular verbs", "make negative sentences with did not", "ask questions with did"],
    sit: "On Monday, your friend asks you what you did during the weekend in your village.",
    tache: "Write five sentences about your weekend and ask your friend two questions.",
    p: [
      ["Affirmative form", "<p><strong>Regular verbs</strong>: verb + <strong>-ed</strong> (play → played, visit → visited, live → lived, study → studied).</p>" +
        TB(["Irregular verb", "Simple past"], [["go", "went"], ["see", "saw"], ["eat", "ate"], ["buy", "bought"], ["come", "came"], ["have", "had"], ["be", "was / were"]]),
        "Same form for all persons (except be: was / were)."],
      ["Negative form", "<p class='formule'>subject + did not (didn't) + base verb</p>" +
        EX("<em>I didn't go to school. She didn't eat rice.</em>") +
        AT("After did not, the verb returns to its base form: <em>didn't went</em> is wrong; say <em>didn't go</em>."),
        "didn't + base verb."],
      ["Questions", "<p class='formule'>Did + subject + base verb…?</p>" +
        EX("<em>Did you visit your grandmother? — Yes, I did. / No, I didn't.<br>Where did you go? — I went to Mbalmayo.</em>") +
        "<p>Time markers: <em>yesterday, last week, last year, two days ago, in 2020</em>.</p>",
        "Did + subject + base verb?"]
    ],
    rev: ["Regular verbs: -ed.", "Irregular verbs: learn the list (went, saw, ate…).", "Negative: didn't + base verb.", "Question: Did + subject + base verb?", "Markers: yesterday, last…, …ago."],
    exo: "<p>Put in the simple past: 1. I (watch) a film. 2. She (not / go) to church. 3. (you / buy) bread? 4. We (eat) fufu. <em>(watched; didn't go; Did you buy; ate)</em></p>",
    q: [
      ["Simple past of « go »:", "went", "goed", "gone", "Go is irregular."],
      ["« She ___ to the market yesterday. »", "didn't go", "didn't went", "don't went", "didn't + base verb."],
      ["« ___ you see the match? »", "Did", "Do", "Were", "Question in the simple past: did."],
      ["Which word shows the past?", "yesterday", "tomorrow", "now", "Yesterday = the day before today."]
    ]
  });

  L("5e-en-vocabulary-meeting", "5e", "anglais", 3, "Vocabulary: meeting and introducing people", {
    acc: "Stranger, guest, host, acquaintance: words for new encounters.",
    intro: "When we meet people, we need words to describe them and the situation: who they are, how we know them, and how we behave politely.",
    obj: ["use words related to meeting people", "use polite expressions", "describe relationships"],
    sit: "Your family receives visitors for a wedding. You must welcome the guests at the door.",
    tache: "Use at least six words from the lesson to welcome and introduce the guests.",
    p: [
      ["People we meet", TB(["Word", "Meaning"], [["a stranger", "a person you do not know"], ["an acquaintance", "a person you know a little"], ["a guest / a visitor", "a person who comes to your home"], ["a host / a hostess", "the person who receives guests"], ["a relative", "a member of your family"], ["a pen friend", "a friend you write to"]]),
        "A host receives a guest."],
      ["Actions and expressions", UL(["to greet, to welcome, to shake hands, to hug, to bow", "Welcome to our home! Come in, please. Make yourself at home.", "Have a seat. Would you like something to drink?", "It was nice meeting you. Hope to see you again."]),
        "Welcome! Come in! Have a seat!"],
      ["Polite behaviour", UL(["Stand up when an adult enters.", "Use <em>please</em>, <em>thank you</em>, <em>excuse me</em>.", "Look at the person and smile.", "Use titles: Mr, Mrs, Miss, Dr, Chief."]) +
        SV("In many Cameroonian cultures, you greet elders first and may bow or bend your knee as a sign of respect."),
        "Please, thank you, excuse me: magic words."]
    ],
    rev: ["stranger, acquaintance, guest, host, relative.", "to greet, to welcome, to shake hands.", "Welcome! Come in. Have a seat.", "Titles: Mr, Mrs, Miss, Dr."],
    exo: "<p>Complete: The ___ welcomed the ___ at the door and said: « Come ___, please. Make yourself at ___. » <em>(host; guests; in; home)</em></p>",
    q: [
      ["A person you do not know is a…", "stranger", "relative", "host", "Stranger = inconnu."],
      ["The person who receives visitors is the…", "host", "guest", "stranger", "Host = hôte (qui reçoit)."],
      ["« Make yourself at home » means…", "feel comfortable here", "go back home", "build a house", "It welcomes the guest."],
      ["Your uncle is your…", "relative", "acquaintance", "stranger", "He is a family member."]
    ]
  });

  /* ═══════════ MATHÉMATIQUES ═══════════ */
  L("5e-maths-divisibilite-4-25", "5e", "maths", 2, "Critères de divisibilité par 4 et par 25", {
    acc: "1 324 est-il divisible par 4 ? Regarde seulement ses deux derniers chiffres.",
    intro: "Les critères de divisibilité permettent de savoir si un nombre est divisible par un autre sans faire la division. Après 2, 3, 5, 9 et 10, voici les critères par 4 et par 25.",
    obj: ["énoncer les critères de divisibilité par 4 et par 25", "les appliquer rapidement", "résoudre un problème de partage"],
    sit: "Le club de théâtre a vendu 1 350 tickets. La trésorière veut les ranger en paquets de 25, puis en paquets de 4, sans qu'il en reste.",
    tache: "Dis, sans poser de division, si chaque rangement est possible.",
    p: [
      ["Rappel : divisible par", D("Divisibilité", "Un entier naturel <em>a</em> est divisible par <em>b</em> si le reste de la division euclidienne de <em>a</em> par <em>b</em> est nul : a = b × q.") +
        EX("36 est divisible par 4 car 36 = 4 × 9 ; 38 ne l'est pas car 38 = 4 × 9 + 2."),
        "Divisible = reste nul."],
      ["Critère de divisibilité par 4", "<p class='formule'>Un nombre est divisible par 4 si le nombre formé par ses <strong>deux derniers chiffres</strong> est divisible par 4.</p>" +
        EX("1 324 : 24 = 4 × 6, donc 1 324 est divisible par 4.<br>5 718 : 18 n'est pas divisible par 4, donc 5 718 ne l'est pas.<br>2 300 : 00 → divisible.") +
        AS("Pourquoi ? 100 est divisible par 4 : seules les dizaines et les unités comptent."),
        "Par 4 : on regarde les deux derniers chiffres."],
      ["Critère de divisibilité par 25", "<p class='formule'>Un nombre est divisible par 25 s'il se termine par <strong>00, 25, 50 ou 75</strong>.</p>" +
        EX("1 350 se termine par 50 : divisible par 25 (1 350 = 25 × 54).<br>1 350 se termine par 50 : 50 n'est pas divisible par 4, donc 1 350 n'est pas divisible par 4.") +
        AT("Un nombre divisible par 25 n'est pas forcément divisible par 4, et inversement. Divisible par les deux ⇔ divisible par 100."),
        "Par 25 : fin en 00, 25, 50 ou 75."]
    ],
    rev: ["a divisible par b : le reste de a ÷ b est nul.", "Par 4 : les deux derniers chiffres forment un multiple de 4.", "Par 25 : le nombre finit par 00, 25, 50 ou 75.", "Divisible par 4 et par 25 = divisible par 100."],
    exo: "<p>Parmi 516, 875, 1 200, 2 034, 3 425, lesquels sont divisibles par 4 ? par 25 ? <em>(par 4 : 516, 1 200 ; par 25 : 875, 1 200, 3 425)</em></p>",
    q: [
      ["Lequel est divisible par 4 ?", "7 132", "7 130", "7 134", "32 = 4 × 8."],
      ["Lequel est divisible par 25 ?", "4 175", "4 170", "4 155", "Il se termine par 75."],
      ["1 350 tickets en paquets de 4 :", "impossible, il reste des tickets", "possible", "possible avec 25 paquets", "50 n'est pas divisible par 4."],
      ["Un nombre divisible par 4 et par 25 est divisible par…", "100", "29", "50 seulement", "4 × 25 = 100."]
    ]
  });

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
  L("5e-geo-indicateurs", "5e", "geo", 2, "TP : calculer les indicateurs démographiques", {
    acc: "Naissances, décès, accroissement : trois calculs pour comprendre une population.",
    intro: "Pour étudier la croissance d'une population, les géographes utilisent des indicateurs calculés à partir des naissances, des décès et du nombre d'habitants. Ce TP t'apprend à les calculer.",
    obj: ["définir taux de natalité, de mortalité et d'accroissement naturel", "les calculer", "interpréter les résultats"],
    sit: "Une commune de 50 000 habitants a enregistré dans l'année 1 800 naissances et 450 décès. Le maire veut savoir si sa population augmente vite.",
    tache: "Calcule les taux de natalité, de mortalité et d'accroissement naturel, puis interprète-les.",
    p: [
      ["Les formules", TB(["Indicateur", "Formule", "Unité"], [["Taux de natalité", "(naissances ÷ population) × 1 000", "‰ (pour mille)"], ["Taux de mortalité", "(décès ÷ population) × 1 000", "‰"], ["Taux d'accroissement naturel", "taux de natalité − taux de mortalité", "‰ (ou ÷ 10 en %)"]]),
        "Natalité et mortalité se calculent pour 1 000 habitants."],
      ["Le calcul pas à pas", EX("Natalité = 1 800 ÷ 50 000 × 1 000 = <strong>36 ‰</strong>.<br>Mortalité = 450 ÷ 50 000 × 1 000 = <strong>9 ‰</strong>.<br>Accroissement naturel = 36 − 9 = <strong>27 ‰</strong>, soit <strong>2,7 %</strong> par an.", "La commune de la situation") +
        AS("Pour passer de ‰ à %, on divise par 10."),
        "Accroissement naturel = natalité − mortalité."],
      ["Interpréter", "<p>Un accroissement naturel de 2,7 % par an signifie que la population gagne environ 1 350 habitants par an (2,7 % de 50 000). À ce rythme, elle double en une vingtaine d'années.</p>" +
        TB(["Accroissement naturel", "Interprétation"], [["supérieur à 2 %", "croissance rapide (pays jeunes)"], ["entre 0,5 % et 2 %", "croissance modérée"], ["inférieur à 0,5 %", "croissance faible, voire baisse"]]) +
        "<p>Une forte croissance exige plus d'écoles, de centres de santé, d'emplois et de logements.</p>",
        "Une croissance rapide demande plus d'équipements."]
    ],
    rev: ["Taux de natalité = naissances ÷ population × 1 000.", "Taux de mortalité = décès ÷ population × 1 000.", "Accroissement naturel = natalité − mortalité.", "‰ ÷ 10 = %.", "Au-delà de 2 % : croissance rapide."],
    exo: "<p>Un village de 8 000 habitants compte 280 naissances et 80 décès en un an. Calcule les trois taux. <em>(35 ‰ ; 10 ‰ ; 25 ‰ soit 2,5 %)</em></p>",
    q: [
      ["Taux de natalité pour 400 naissances et 10 000 habitants :", "40 ‰", "4 ‰", "400 ‰", "400 ÷ 10 000 × 1 000 = 40."],
      ["Accroissement naturel si natalité 38 ‰ et mortalité 8 ‰ :", "30 ‰", "46 ‰", "4,75 ‰", "38 − 8 = 30."],
      ["30 ‰ correspond à…", "3 %", "30 %", "0,3 %", "On divise par 10."],
      ["Une croissance rapide demande surtout…", "plus d'écoles et de centres de santé", "moins de routes", "moins d'emplois", "La population jeune a des besoins."]
    ]
  });

  L("5e-geo-repartition", "5e", "geo", 3, "L'inégale répartition de la population mondiale", {
    acc: "Des villes surpeuplées, des déserts presque vides : pourquoi ?",
    intro: "Les êtres humains ne sont pas répartis également sur la Terre. Certaines régions concentrent des centaines de millions d'habitants, d'autres sont presque vides. Des facteurs naturels et humains expliquent ces contrastes.",
    obj: ["localiser les foyers de peuplement et les vides humains", "calculer une densité de population", "expliquer les causes de la répartition"],
    sit: "Ton correspondant vit à Mokolo ; ta cousine, dans le désert du Sahara au Niger. Ils se demandent pourquoi il y a tant de monde chez l'un et si peu chez l'autre.",
    tache: "Explique les facteurs qui attirent ou repoussent les populations.",
    p: [
      ["Foyers et vides", UL(["<strong>Grands foyers</strong> : Asie de l'Est (Chine), Asie du Sud (Inde, Bangladesh), Europe de l'Ouest ; foyers secondaires : golfe de Guinée, vallée du Nil, côte est des États-Unis.", "<strong>Vides humains</strong> : déserts chauds (Sahara) et froids (Sibérie, Antarctique), hautes montagnes, grandes forêts denses (Amazonie)."]),
        "La population se concentre dans quelques grands foyers."],
      ["La densité de population", D("Densité", "Nombre moyen d'habitants par kilomètre carré.") +
        "<p class='formule'>densité = population ÷ superficie (hab./km²)</p>" +
        EX("Un département de 600 000 habitants pour 4 000 km² : 600 000 ÷ 4 000 = <strong>150 hab./km²</strong>."),
        "Densité = population ÷ superficie."],
      ["Les facteurs de la répartition", TB(["Facteurs qui attirent", "Facteurs qui repoussent"], [["climat doux et pluies suffisantes", "froid extrême, aridité"], ["plaines, vallées fertiles, littoraux", "montagnes très élevées, marécages"], ["emplois, villes, routes, ports", "isolement, insécurité"], ["histoire ancienne du peuplement", "maladies (paludisme, trypanosomiase)"]]) +
        SV("Au Cameroun aussi, la répartition est inégale : les hautes terres de l'Ouest et les grandes villes sont très peuplées, tandis que l'Est forestier l'est beaucoup moins."),
        "Milieu naturel + activités humaines = répartition de la population."]
    ],
    rev: ["Foyers : Asie de l'Est, Asie du Sud, Europe de l'Ouest.", "Vides : déserts, pôles, hautes montagnes, forêts denses.", "Densité = population ÷ superficie.", "Facteurs naturels et humains expliquent la répartition."],
    exo: "<p>Calcule la densité d'une région de 1 800 000 habitants pour 20 000 km². <em>(90 hab./km²)</em> Cite deux raisons qui expliquent un fort peuplement.</p>",
    q: [
      ["Le Sahara est…", "un vide humain", "un grand foyer de peuplement", "une région très densément peuplée", "Le climat aride repousse les populations."],
      ["Densité de 2 000 habitants sur 50 km² :", "40 hab./km²", "100 hab./km²", "25 hab./km²", "2 000 ÷ 50 = 40."],
      ["Un grand foyer de peuplement mondial :", "l'Asie du Sud", "l'Antarctique", "la Sibérie", "L'Inde et le Bangladesh y sont très peuplés."],
      ["Un facteur qui attire la population :", "une vallée fertile", "un désert froid", "une haute montagne", "On y cultive facilement."]
    ]
  });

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
  L("5e-info-ia-responsable", "5e", "info", 3, "Avantages, inconvénients et utilisation responsable de l'IA", {
    acc: "Une IA peut t'aider à réviser… ou faire tes devoirs à ta place. Où est la limite ?",
    intro: "L'intelligence artificielle rend de grands services, mais elle présente aussi des risques. L'utiliser de façon responsable, c'est profiter de ses avantages en évitant ses dangers.",
    obj: ["citer des avantages de l'IA", "citer ses inconvénients et risques", "adopter des règles d'usage responsable"],
    sit: "Ton camarade copie mot pour mot une réponse d'un assistant IA pour son devoir de SVT. Le professeur lui met 0 car la réponse contient une erreur.",
    tache: "Explique ce que ton camarade aurait dû faire pour utiliser l'IA correctement.",
    p: [
      ["Les avantages", UL(["<strong>rapidité</strong> : réponses en quelques secondes ;", "<strong>disponibilité</strong> : jour et nuit ;", "<strong>aide personnalisée</strong> : explications adaptées, exercices ;", "<strong>accès</strong> à l'information et à la traduction."]),
        "L'IA est rapide, disponible et peut s'adapter."],
      ["Les inconvénients et les risques", TB(["Risque", "Explication"], [["Erreurs", "l'IA peut inventer des réponses fausses avec assurance"], ["Paresse", "faire faire ses devoirs empêche d'apprendre"], ["Vie privée", "les informations données peuvent être enregistrées"], ["Fausses informations", "images et voix truquées (hypertrucages)"], ["Dépendance", "ne plus savoir réfléchir seul"]]),
        "L'IA peut se tromper et rendre dépendant."],
      ["Règles d'usage responsable", UL(["utiliser l'IA pour <strong>comprendre</strong>, pas pour copier ;", "<strong>vérifier</strong> la réponse dans le cours ou un livre ;", "ne jamais donner son mot de passe, son adresse ou des photos personnelles ;", "dire quand on s'est aidé d'une IA ;", "respecter les autres : pas de fausses images de camarades."]) +
        AS("Bonne pratique : demande à l'IA de t'expliquer, puis refais l'exercice seul."),
        "Comprendre, vérifier, protéger ses données, être honnête."]
    ],
    rev: ["Avantages : rapidité, disponibilité, aide personnalisée.", "Risques : erreurs, paresse, vie privée, fausses informations, dépendance.", "Règles : comprendre, vérifier, protéger ses données, être honnête."],
    exo: "<p>Rédige une charte de cinq règles pour l'usage de l'IA dans ta classe.</p>",
    q: [
      ["Une réponse d'IA doit être…", "vérifiée", "recopiée telle quelle", "ignorée", "L'IA peut se tromper."],
      ["Un risque de l'IA :", "donner de fausses informations", "être toujours exacte", "remplacer le sommeil", "Elle peut inventer."],
      ["On ne doit jamais donner à une IA…", "son mot de passe", "une question de cours", "un mot à traduire", "C'est une donnée personnelle secrète."],
      ["Bon usage de l'IA :", "demander une explication puis refaire seul", "lui faire tout le devoir", "copier sans lire", "On apprend en comprenant."]
    ]
  });

  L("5e-info-echanger-ia", "5e", "info", 4, "Apprendre à échanger avec une IA", {
    acc: "Une bonne question donne une bonne réponse.",
    intro: "Pour obtenir une réponse utile d'un assistant IA, il faut savoir formuler sa demande. La demande s'appelle une « requête » ou une « consigne ». Plus elle est claire, meilleure est la réponse.",
    obj: ["formuler une requête claire", "préciser le contexte et le format attendu", "améliorer une réponse en reformulant"],
    sit: "Ndongo demande à une IA : « Explique ». La réponse ne correspond pas du tout à sa leçon sur les fractions.",
    tache: "Réécris sa demande pour obtenir une explication adaptée à un élève de 5e.",
    p: [
      ["Les éléments d'une bonne requête", TB(["Élément", "Exemple"], [["La tâche", "Explique-moi…"], ["Le sujet précis", "…l'addition de fractions de dénominateurs différents"], ["Le niveau", "…pour un élève de 5e"], ["Le format", "…en trois étapes avec un exemple"], ["Les limites", "…sans me donner la réponse de mon exercice"]]),
        "Tâche + sujet + niveau + format."],
      ["Avant et après", EX("Mauvaise requête : « Explique fractions. »<br>Bonne requête : « Explique-moi comment additionner 1/3 et 1/4 pour un élève de 5e, en trois étapes, puis donne-moi un exercice semblable à faire seul. »") +
        AS("Si la réponse ne convient pas, précise : « Plus simple, s'il te plaît », « Donne un exemple avec de l'argent »."),
        "On peut toujours reformuler pour améliorer."],
      ["Les bonnes manières numériques", UL(["rester poli et précis ;", "une question à la fois ;", "relire la réponse avec esprit critique ;", "ne pas partager d'informations personnelles."]),
        "Être clair, critique et prudent."]
    ],
    rev: ["Requête = consigne donnée à l'IA.", "Préciser tâche, sujet, niveau, format.", "Reformuler si la réponse ne convient pas.", "Rester critique et prudent."],
    exo: "<p>Améliore cette requête : « Donne l'histoire. » <em>(Ex. : « Résume en cinq lignes, pour un élève de 5e, la fondation du royaume bamoun. »)</em></p>",
    q: [
      ["Une requête est…", "la consigne donnée à l'IA", "un virus", "un câble", "C'est la demande formulée."],
      ["Quelle requête est la meilleure ?", "Explique l'imparfait à un élève de 5e avec deux exemples.", "Imparfait.", "Explique tout.", "Elle précise sujet, niveau et format."],
      ["Si la réponse est trop difficile, on…", "demande plus simple", "abandonne", "éteint l'ordinateur", "On reformule."],
      ["Préciser le niveau sert à…", "obtenir une réponse adaptée", "ralentir l'IA", "rien", "L'IA ajuste son explication."]
    ]
  });

  L("5e-info-peripheriques", "5e", "info", 5, "La typologie des périphériques", {
    acc: "Clavier, imprimante, clé USB, écran tactile : quel type de périphérique ?",
    intro: "Les périphériques sont les appareils branchés à l'unité centrale. On les classe selon le sens dans lequel circule l'information : vers l'ordinateur, depuis l'ordinateur, ou dans les deux sens.",
    obj: ["définir un périphérique", "classer les périphériques en entrée, sortie, entrée-sortie et stockage", "donner des exemples de chaque type"],
    sit: "Le cybercafé du quartier achète un scanner, une imprimante multifonction, un casque avec micro et un disque dur externe. Le gérant veut les classer.",
    tache: "Classe chaque appareil dans le bon type de périphérique en justifiant.",
    p: [
      ["Définition", D("Périphérique", "Appareil relié à l'unité centrale (par câble ou sans fil) qui permet d'entrer, de sortir ou de stocker des informations.") +
        "<p>Connexions courantes : USB, HDMI, Bluetooth, Wi-Fi.</p>", "Un périphérique se branche à l'unité centrale."],
      ["Les types de périphériques", TB(["Type", "Rôle", "Exemples"], [["Entrée", "envoie des données à l'ordinateur", "clavier, souris, scanner, micro, webcam"], ["Sortie", "reçoit des données de l'ordinateur", "écran, imprimante, haut-parleurs, vidéoprojecteur"], ["Entrée-sortie", "fait les deux", "écran tactile, imprimante multifonction, casque-micro, modem"], ["Stockage", "conserve les données", "clé USB, disque dur externe, carte mémoire"]]),
        "Entrée, sortie, entrée-sortie, stockage."],
      ["Classer sans se tromper", AS("Demande-toi : l'information va-t-elle <strong>vers</strong> l'ordinateur (entrée), <strong>vient-elle</strong> de lui (sortie), ou les deux ?") +
        EX("L'imprimante multifonction imprime (sortie) et scanne (entrée) : périphérique d'entrée-sortie."),
        "Le sens de circulation de l'information décide du type."]
    ],
    rev: ["Périphérique : appareil relié à l'unité centrale.", "Entrée : clavier, souris, scanner.", "Sortie : écran, imprimante, haut-parleurs.", "Entrée-sortie : écran tactile, multifonction.", "Stockage : clé USB, disque externe."],
    exo: "<p>Classe : webcam, vidéoprojecteur, carte mémoire, écran tactile, micro. <em>(entrée : webcam, micro ; sortie : vidéoprojecteur ; entrée-sortie : écran tactile ; stockage : carte mémoire)</em></p>",
    q: [
      ["Le scanner est un périphérique…", "d'entrée", "de sortie", "de stockage", "Il envoie une image vers l'ordinateur."],
      ["L'écran tactile est un périphérique…", "d'entrée-sortie", "d'entrée seulement", "de stockage", "Il affiche et reçoit les touchers."],
      ["La clé USB sert à…", "stocker des données", "afficher des images", "imprimer", "C'est un support de stockage."],
      ["Les haut-parleurs sont des périphériques…", "de sortie", "d'entrée", "d'entrée-sortie", "Ils émettent le son venant de l'ordinateur."]
    ]
  });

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
