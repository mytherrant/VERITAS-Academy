/* Leçons APPROFONDIES — lot 2b (22/12/2026) : 5e Anglais r2, r3 ; 6e Informatique r2 ; 5e Informatique r3.
   Anglais rédigé en anglais, informatique en français, comme les versions courtes remplacées
   (66-inter-5e-a.js, 65-inter-6e.js, 66-inter-5e-b.js). Outils : 70-approf-00-outils.js. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function watch(h) { return "<div class='attention'><b>Watch out</b>" + h + "</div>"; }
  function tip(h) { return "<div class='astuce'><b>Memory tip</b>" + h + "</div>"; }
  function V(m, c) { return "<tspan fill='" + c + "' font-weight='800' text-decoration='underline'>" + m + "</tspan>"; }
  function eleve(x, z, coul, t, y0) { t = t || 1; y0 = y0 || 0; return [{ f: "cylindre", c: [x, y0, z], r: 13 * t, r2: 9 * t, h: 46 * t, n: 12, coul: coul }, { f: "sphere", c: [x, y0 + 58 * t, z], r: 12 * t, coul: "#6D4C41" }]; }
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#BCAAA4", dessus: c2 || "#D7CCC8" }; }

  /* ═══════════ 5e ANGLAIS r2 — THE SIMPLE PAST ═══════════ */
  A.poser("5e-en-simple-past", {
    c: "5e", m: "anglais", rang: 2, titre: "The simple past tense: affirmative, negative and questions", duree: 45,
    accroche: "Yesterday at 4 p.m., a ball broke the window of Form Two A. Three pupils wrote a statement. One of them did not tell the truth, and his verbs give him away.",
    intro: "The three statements written for the discipline master of GHS Bamenda are your corpus and your thread: after each part, a clue helps you choose between three opinions.",
    objectifs: ["form the simple past of regular and irregular verbs", "make negative sentences with didn't", "ask questions with did", "use time expressions of the past (yesterday, last week, ago)"],
    enquete: {
      titre: "Who broke the window?",
      svg: A.svg(640, 200, "Three statements written by pupils, with verbs underlined in green and red",
        rect(0, 0, 640, 200, "#F5F7FB") + [["Che", "Yesterday I " + V("played", K.VERT) + " football. I " + V("kicked", K.VERT) + " the ball, but I " + V("didn't break", K.VERT) + " it."], ["Bobga", "I " + V("goed", K.ROUGE) + " home at 3 p.m. I " + V("didn't saw", K.ROUGE) + " the window."], ["Nkeng", "I " + V("was", K.VERT) + " in the library. I " + V("read", K.VERT) + " a book and " + V("left", K.VERT) + " at 5."]].map(function (l, i) { var y = 14 + i * 60; return rect(20, y, 600, 50, "#fff", { rx: 10, st: "#CFD8DC" }) + txt(36, y + 22, l[0] + ":", { s: 12.5, a: "start" }) + txt(36, y + 40, l[1], { s: 12, a: "start", w: 500 }); }).join("")),
      legende: "The three statements: green verbs are correct; the red verbs are the ones the master circled.",
      contexte: "<p>Yesterday, at <strong>4 p.m.</strong>, a ball broke a window of Form Two A. The discipline master asks three pupils who were at school in the afternoon to write what they did, in English. Then he asks one question to each pupil. He notices that the statement with wrong verb forms is also the one that does not match the facts: the gatekeeper saw <strong>Bobga</strong> on the field at 3.45 p.m.</p>",
      documents: [{ t: "The annotated corpus", html: "<p>❶ Che: « Yesterday I <strong>played</strong> football. I <strong>kicked</strong> the ball, but I <strong>didn't break</strong> the window. » <em>(regular verbs + -ed; negative with didn't)</em><br>❷ Bobga: « I <span style='color:#C62828'><strong>goed</strong></span> home at 3 p.m. I <span style='color:#C62828'><strong>didn't saw</strong></span> the window. » <em>(red)</em><br>❸ Nkeng: « I <strong>was</strong> in the library. I <strong>read</strong> a book and <strong>left</strong> at 5. » <em>(irregular verbs)</em></p>" },
        { t: "The master's questions", html: "<p>« <strong>Did</strong> you <strong>go</strong> home at 3 p.m., Bobga? » — « Yes, I <strong>did</strong>. » — « The gatekeeper saw you on the field at 3.45. <strong>Where were</strong> you? »</p>" }],
      question: "What is wrong with Bobga's verbs, and how do we talk about past actions in English?",
      tache: "Find the rules of the simple past (affirmative, negative, questions) and correct Bobga's statement.",
      hypotheses: ["Bobga: all verbs take -ed in the past, so « goed » is correct.", "His friend: after « didn't », the verb must also be in the past (didn't saw).", "The teacher: regular verbs take -ed, irregular verbs have their own form (go → went), and after « did / didn't » the verb goes back to the base form."]
    },
    parties: [
      { t: "Affirmative: regular and irregular verbs",
        html: "<p><strong>Look at the corpus.</strong> 1. Which verbs end in -ed? 2. Which past verbs do not end in -ed? 3. What is the past of « go »?</p>" +
          def("Simple past", "We use the simple past for actions that <strong>started and finished in the past</strong>, often with a time expression: <strong>yesterday</strong>, <strong>last</strong> week, two days <strong>ago</strong>, <strong>in</strong> 2024.") +
          formule("Regular verb: base + -ed (play → played, kick → kicked) · Irregular verb: special form (go → went, see → saw, read → read, leave → left, be → was / were)") +
          tableau(["Spelling rule", "Example"], [["most verbs: + -ed", "play → played, kick → kicked"], ["verb ending in -e: + -d", "like → liked, arrive → arrived"], ["consonant + y: y → -ied", "study → studied, carry → carried"], ["short verb consonant-vowel-consonant: double the consonant", "stop → stopped, plan → planned"]]) +
          watch("Irregular verbs must be learnt by heart: <em>go → went, see → saw, come → came, have → had, take → took, break → broke</em>."),
        planches: [A.pl3("Form Two A, yesterday at 4 p.m.", "Turn the scene: the football field, the classroom with the broken window, the library and the gate. Each place matches a statement: Che on the field, Nkeng in the library, and the gatekeeper who saw Bobga on the field.",
          { h: 300, rx: -30, ry: 22, echelle: 0.9, dy: 20, alt: "A school in relief with a field, a classroom block with a broken window, a library and a gate",
            objets: [sol(520, 300, "#A5D6A7", "#C8E6C9"), { f: "boite", c: [-150, 40, 100], d: [180, 80, 70], coul: "#FFE0B2", dessus: "#FFCC80" }, { f: "boite", c: [-110, 50, 64], d: [36, 26, 2], coul: "#90CAF9", dessus: "#90CAF9" }, { f: "boite", c: [-190, 50, 64], d: [36, 26, 2], coul: "#37474F", dessus: "#37474F" },
              { f: "boite", c: [170, 30, 100], d: [120, 60, 60], coul: "#D1C4E9", dessus: "#B39DDB" }, { f: "sphere", c: [-150, 8, -40], r: 8, coul: "#fff" }, { f: "boite", c: [200, 20, 120], d: [10, 40, 60], coul: "#6D4C41", dessus: "#795548" }]
              .concat(eleve(-90, -50, K.BLEU), eleve(-30, -70, K.ROUGE), eleve(170, 40, K.VERT), eleve(230, 90, "#455A64", 1.15)),
            etiquettes: [{ p: [-190, 64, 64], t: "broken window", cote: "g" }, { p: [-90, 72, -50], t: "Che (field)", cote: "g" }, { p: [-30, 72, -70], t: "Bobga seen here at 3.45", cote: "d" }, { p: [170, 72, 40], t: "Nkeng (library)", cote: "d" }, { p: [230, 82, 90], t: "gatekeeper", cote: "d" }] })],
        fil: { html: "<p>« Played » and « kicked » take -ed, but « was », « read » and « left » don't: they are irregular. « Go » is irregular too: its past is <strong>went</strong>, not « goed ». Not all verbs take -ed.</p>", verdicts: [[0, "rejetee", "« go » is irregular: go → went (« goed » does not exist)."]] },
        retenir: "Regular: + -ed; irregular: learn the form (go → went)." },
      { t: "Negative and questions with did",
        html: def("Auxiliary did", "In the negative and in questions, the simple past uses the auxiliary <strong>did</strong>. Because « did » already shows the past, the main verb goes back to its <strong>base form</strong> (infinitive without « to »).") +
          formule("Negative: subject + didn't (did not) + base verb · Question: (Wh-) + did + subject + base verb? · Short answer: Yes, I did. / No, I didn't.") +
          tableau(["Affirmative", "Negative", "Question"], [["I saw the window.", "I didn't see the window.", "Did you see the window?"], ["He went home.", "He didn't go home.", "Did he go home?"], ["They played.", "They didn't play.", "Where did they play?"]]) +
          watch("The verb <strong>be</strong> does not use « did »: <em>I wasn't there. Were you there? Where were you?</em>"),
        planches: [A.pl2("Did takes the past, the verb goes back to its base", "In the negative and in questions, « did » carries the past; the main verb returns to its base form.", 640, 200, "Diagram: saw becomes did plus see; went becomes did plus go",
          (function () {
            var s = "", L = [["I saw it.", "I didn't", "see", "it."], ["He went home.", "Did he", "go", "home?"]];
            L.forEach(function (l, i) { var y = 30 + i * 80; s += rect(20, y, 170, 44, "#ECEFF1", { rx: 10 }) + txt(105, y + 28, l[0], { s: 14 }) + A.fleche(196, y + 22, 236, y + 22, K.GRIS) + rect(242, y, 130, 44, "#EDE7F6", { rx: 10 }) + txt(307, y + 28, l[1], { s: 14, c: K.VIOLET }) + rect(380, y, 90, 44, "#E8F5E9", { rx: 10 }) + txt(425, y + 28, l[2], { s: 15, c: K.VERT }) + txt(484, y + 28, l[3], { s: 14, a: "start" }); });
            return s + txt(307, 20, "past here", { s: 11, c: K.VIOLET }) + txt(425, 20, "base verb", { s: 11, c: K.VERT });
          })())],
        fil: { html: "<p>« I didn't saw » puts the past twice: in « didn't » and in « saw ». The correct form is « I <strong>didn't see</strong> ». After « did » or « didn't », the verb is always in its base form.</p>", verdicts: [[1, "rejetee", "After didn't, the base form: I didn't see (not « didn't saw »)."]] },
        retenir: "didn't / did + base verb: I didn't see. Did you go?" },
      { t: "Telling a past event in order",
        html: methode("Write a past statement", ["start with a time expression: Yesterday, Last Monday, Two hours ago;", "put each action in the simple past (regular -ed or irregular form);", "use didn't + base verb for what you did not do;", "link actions in order: first, then, after that, finally;", "check each irregular verb in your list."]) +
          ex("Bobga's statement corrected", "« Yesterday I <strong>went</strong> to the field at 3.30. I <strong>played</strong> with Che. I <strong>didn't see</strong> the ball hit the window. Then I <strong>went</strong> home. » His corrected verbs now match what the gatekeeper saw.") +
          formule("time expression + subject + past verb · first → then → after that → finally") +
          tip("Learn irregular verbs in threes: <em>go – went – gone</em>, <em>see – saw – seen</em>, <em>break – broke – broken</em>. The simple past is the middle one."),
        planches: [A.pl2("Yesterday afternoon, minute by minute", "The time line of yesterday afternoon: the gatekeeper's evidence (Bobga on the field at 3.45) contradicts « I went home at 3 p.m. ».", 640, 190, "A time line from 3 p.m. to 5 p.m. with each pupil's actions",
          (function () {
            var s = seg(40, 100, 600, 100, K.GRIS, 3);
            [["3 p.m.", 40], ["3.30", 180], ["4 p.m.", 320], ["4.30", 460], ["5 p.m.", 600]].forEach(function (t) { s += seg(t[1], 94, t[1], 106, K.GRIS, 2) + txt(t[1], 124, t[0], { s: 11, c: K.GRIS }); });
            s += A.point(40, 100, K.ROUGE, "Bobga: « I went home »?", { dy: -18, dx: -10 }) + A.point(264, 100, K.ORANGE, "gatekeeper sees Bobga (3.45)", { dy: -40, dx: -60 }) + A.point(320, 100, K.ROUGE, "4 p.m.: the window broke", { dy: 44, dx: -60 }) + A.point(600, 100, K.VERT, "Nkeng left the library", { dy: -18, dx: -130 });
            return s + rect(180, 150, 140, 10, K.BLEU, { rx: 4 }) + txt(250, 178, "Che played football", { s: 11, c: K.BLEU });
          })())],
        fil: { html: "<p>With correct verbs, Bobga's statement must say « I went to the field », as the gatekeeper saw. The teacher was right: regular verbs take -ed, irregular verbs have their own form, and after « did / didn't » the verb goes back to its base form.</p>", verdicts: [[2, "validee", "-ed for regular verbs, special form for irregular verbs, base form after did / didn't."]] },
        retenir: "Time expression + past verbs in order; check the irregular ones." }
    ],
    denouement: {
      titre: "« I went… I didn't see… »",
      etapes: ["« go » is irregular: went, not « goed » (clue 1).", "After didn't, the base form: didn't see (clue 2).", "A past statement in order, with correct verbs, matches the facts (clue 3)."],
      formules: [F("Regular verb", "base + -ed", "play → played"), F("Irregular verb", "special form", "go → went, see → saw"), F("Negative", "didn't + base verb", "I didn't see"), F("Question", "Did + subject + base verb?", "Did you go home?")],
      reponse: "<p>Bobga's verbs are wrong twice. « Goed » does not exist: <strong>go</strong> is irregular and its simple past is <strong>went</strong>. « Didn't saw » puts the past twice: after <strong>didn't</strong>, the verb goes back to its base form, <strong>see</strong>. Correctly written, his statement is: « Yesterday I went to the field at 3.30. I played with Che. I didn't see the ball hit the window. » The simple past uses -ed for regular verbs, a special form for irregular verbs, and <strong>did / didn't + base verb</strong> in questions and negatives.</p>",
      transfert: "<p>Put the verbs in the simple past: « Last Saturday, we (go) to Limbe. We (swim) in the sea, but we (not / eat) fish. (you / visit) the botanical garden? » <em>(went; swam; didn't eat; Did you visit…?)</em></p>"
    },
    apc: { situation: "Three pupils write statements about a broken window; one statement has wrong verbs and does not match the facts.", tache: "Explain the rules of the simple past and correct the statement." },
    revision: ["Simple past: finished actions in the past (yesterday, last…, ago).", "Regular verbs: + -ed (played, liked, studied, stopped).", "Irregular verbs: go → went, see → saw, break → broke…", "Negative: didn't + base verb.", "Question: (Wh-) did + subject + base verb? — Yes, I did. / No, I didn't."],
    exo: "<p>Write six sentences about what you did last Sunday: four affirmative (two regular, two irregular verbs), one negative, one question to a friend.</p>",
    quiz: A.qcm([
      ["The simple past of « go » is:", "went", "goed", "gone", "Irregular."],
      ["The simple past of « play » is:", "played", "plaid", "plays", "Regular: + -ed."],
      ["« I ___ the window. » (negative)", "didn't see", "didn't saw", "not saw", "didn't + base."],
      ["« ___ you go home? »", "Did", "Do", "Were", "Past question."],
      ["The simple past of « study » is:", "studied", "studyed", "studed", "consonant + y → -ied."],
      ["The simple past of « stop » is:", "stopped", "stoped", "stopt", "Double the consonant."],
      ["« Where ___ you at 4 p.m.? »", "were", "did", "was", "be: no did."],
      ["Short answer to « Did you play? »:", "Yes, I did.", "Yes, I played did.", "Yes, I do.", "Auxiliary did."],
      ["Which is a past time expression?", "two days ago", "tomorrow", "next week", "ago = in the past."],
      ["The simple past of « break » is:", "broke", "breaked", "broken", "Irregular: break – broke – broken."]
    ])
  });

  /* ═══════════ 5e ANGLAIS r3 — VOCABULARY: MEETING AND INTRODUCING PEOPLE ═══════════ */
  A.poser("5e-en-vocabulary-meeting", {
    c: "5e", m: "anglais", rang: 3, titre: "Vocabulary: meeting and introducing people", duree: 40,
    accroche: "« Welcome, stranger! Make yourself at host! » Lum wanted to welcome her aunt's wedding guests. The guests laughed, and her aunt went red.",
    intro: "The welcome card Lum prepared for her aunt's wedding in Bafut, corrected by her English teacher, is your corpus and your thread: after each part, a clue helps you choose between three opinions.",
    objectifs: ["name the people we meet (stranger, acquaintance, guest, host, relative)", "use the expressions to welcome guests", "describe polite behaviour", "write a short welcome speech"],
    enquete: {
      titre: "Lum's welcome card",
      svg: A.svg(640, 200, "A decorated welcome card with words circled in red and in green",
        rect(0, 0, 640, 200, "#FFF8E1") + rect(80, 14, 480, 172, "#fff", { rx: 16, st: "#FFB300" }) + txt(320, 42, "Welcome to the wedding of Aunt Ngwe!", { s: 15, c: "#E65100" }) +
        ["Welcome, dear " + V("strangers", K.ROUGE) + "! Please come in.", "Make yourself at " + V("host", K.ROUGE) + "!", "Our " + V("relatives", K.VERT) + " from Bamenda and our " + V("guests", K.VERT) + " from Douala,", "please " + V("have a seat", K.VERT) + ". The " + V("hostess", K.VERT) + " will serve drinks."].map(function (l, i) { return txt(110, 76 + i * 26, l, { s: 13, a: "start", w: 500 }); }).join("") + txt(540, 176, "Lum", { s: 12, a: "end" })),
      legende: "Lum's welcome card: in red, the two words the teacher circled; in green, the words used correctly.",
      contexte: "<p>Lum's aunt, Ngwe, is getting married in Bafut. Lum, who is in Form Two, offers to welcome the guests in English at the gate, because many come from Douala and Buea. She writes a welcome card and shows it to her English teacher, who circles <strong>two words</strong> in red.</p>",
      documents: [{ t: "The annotated corpus", html: "<p>❶ « Welcome, dear <span style='color:#C62828'><strong>strangers</strong></span>! Please come in. » <em>(red: wrong word for invited people)</em><br>❷ « Make yourself at <span style='color:#C62828'><strong>host</strong></span>! » <em>(red: the expression is « at home »)</em><br>❸ « Our <strong>relatives</strong> from Bamenda and our <strong>guests</strong> from Douala, please <strong>have a seat</strong>. The <strong>hostess</strong> will serve drinks. » <em>(green)</em></p>" },
        { t: "Lum's question", html: "<p>« A stranger is someone who comes from far away, isn't it? And my aunt is the host, so “at host” is right! »</p>" }],
      question: "Why are « strangers » and « at host » wrong, and which words should Lum use to welcome the guests?",
      tache: "Sort the words for the people we meet, learn the welcome expressions, then correct the card.",
      hypotheses: ["Lum: a « stranger » is a person from another town, so the word is correct.", "Her cousin: « Make yourself at host » is fine, because the aunt is the host.", "The teacher: a stranger is a person you don't know; invited people are guests. « Make yourself at home » is a fixed expression: we don't change its words."]
    },
    parties: [
      { t: "The people we meet",
        html: "<p><strong>Look at the corpus.</strong> 1. Who are the people coming to the wedding? 2. Does Lum know them? 3. Who receives them?</p>" +
          def("Words for people", "<strong>a stranger</strong>: a person you do not know at all · <strong>an acquaintance</strong>: a person you know a little · <strong>a guest / a visitor</strong>: a person who comes to your home or event · <strong>a host / a hostess</strong>: the man / woman who receives guests · <strong>a relative</strong>: a member of your family · <strong>a pen friend</strong>: a friend you write to.") +
          formule("host / hostess + receives + guests · stranger = unknown person ≠ foreigner (person from another country)") +
          tableau(["At the wedding", "Word"], [["Aunt Ngwe and her husband", "the hosts"], ["people invited from Douala", "guests"], ["uncles and cousins from Bamenda", "relatives"], ["a man nobody knows at the gate", "a stranger"]]) +
          watch("« Stranger » is not the same as the French « étranger » (foreigner): a stranger can live in your own town; you simply don't know him."),
        planches: [A.pl3("The compound on the wedding day", "Turn the compound: the hosts (gold) stand at the door, the guests (blue) arrive through the gate, the relatives (green) are already seated, and a stranger (grey) waits outside the fence.",
          { h: 300, rx: -30, ry: 20, echelle: 0.9, dy: 20, alt: "A family compound in relief with a house, chairs, a gate and groups of people",
            objets: [sol(520, 300, "#D7CCC8", "#EFEBE9"), { f: "boite", c: [0, 40, 100], d: [220, 80, 80], coul: "#FFCC80", dessus: "#A1887F" }, { f: "boite", c: [0, 30, 59], d: [34, 60, 2], coul: "#6D4C41", dessus: "#6D4C41" }, { f: "boite", c: [220, 20, 60], d: [8, 40, 70], coul: "#8D6E63", dessus: "#A1887F" }]
              .concat([-160, -130, -100].map(function (x) { return { f: "boite", c: [x, 10, 40], d: [22, 20, 22], coul: "#795548", dessus: "#8D6E63" }; }))
              .concat(eleve(-30, 40, K.OR, 1.15), eleve(30, 40, "#AD1457", 1.15), eleve(-160, 40, K.VERT, 1, 20), eleve(-100, 40, K.VERT, 1, 20), eleve(150, 50, K.BLEU), eleve(180, 90, K.BLEU), eleve(260, 120, "#9E9E9E")),
            etiquettes: [{ p: [0, 82, 40], t: "the hosts", cote: "g" }, { p: [-130, 92, 40], t: "relatives", cote: "g" }, { p: [165, 72, 70], t: "guests from Douala", cote: "d" }, { p: [260, 72, 120], t: "a stranger", cote: "d" }] })],
        fil: { html: "<p>The guests were invited by the family: they are not « strangers ». A stranger is a person you don't know, wherever he comes from. People who come from far away but are invited are <strong>guests</strong>.</p>", verdicts: [[0, "rejetee", "A stranger is an unknown person; invited people are guests, even from far away."]] },
        retenir: "Host receives guests; relatives are family; a stranger is unknown." },
      { t: "Expressions to welcome guests",
        html: def("Welcome expressions", "Fixed expressions help to welcome guests politely. We learn them as a whole and <strong>don't change their words</strong>.") +
          tableau(["Moment", "Expression"], [["arrival", "Welcome to our home! / Come in, please."], ["making guests comfortable", "Make yourself at home. / Have a seat."], ["offering", "Would you like something to drink?"], ["leaving", "It was nice meeting you. / Hope to see you again. / Have a safe journey."]]) +
          formule("Make yourself at home = feel comfortable, as in your own house") +
          ex("Lum's card", "« Make yourself at <strong>host</strong> » means nothing: the fixed expression is « Make yourself at <strong>home</strong> »."),
        planches: [A.pl2("From the gate to goodbye", "The welcome expressions follow the guest's visit: arrival, comfort, offer, departure.", 640, 190, "Four steps of a visit with the matching expressions",
          (function () {
            var s = "", L = [["arrival", "Welcome! Come in, please.", K.BLEU], ["comfort", "Make yourself at home. Have a seat.", K.VERT], ["offer", "Would you like something to drink?", K.ORANGE], ["leaving", "Have a safe journey!", K.VIOLET]];
            L.forEach(function (l, i) { var x = 14 + i * 156; s += rect(x, 40, 144, 110, "#fff", { rx: 12, st: l[2] }) + rect(x, 40, 144, 30, l[2], { rx: 12 }) + txt(x + 72, 60, l[0], { s: 13, c: "#fff" }); var w = l[1].split(" "), h = Math.ceil(w.length / 2); s += txt(x + 72, 98, w.slice(0, h).join(" "), { s: 11, w: 500 }) + txt(x + 72, 116, w.slice(h).join(" "), { s: 11, w: 500 }); });
            return s;
          })())],
        fil: { html: "<p>« Make yourself at home » is a fixed expression: we can't replace « home » with « host », even if the aunt is the host. Changing one word of a fixed expression makes it meaningless and funny, which explains the guests' laughter.</p>", verdicts: [[1, "rejetee", "« Make yourself at home » is fixed: « at host » means nothing."]] },
        retenir: "Learn fixed expressions whole: Make yourself at home." },
      { t: "Polite behaviour and a welcome speech",
        html: def("Polite behaviour", "When we meet people we stand up for adults, shake hands, smile, look at the person, use <strong>please</strong>, <strong>thank you</strong>, <strong>excuse me</strong>, and titles: <strong>Mr, Mrs, Miss, Dr, Chief</strong>. In many Cameroonian cultures we greet elders first and may bow or bend the knee.") +
          methode("Write a welcome speech", ["greet everybody: Good afternoon, ladies and gentlemen;", "welcome the guests and name the groups: relatives, guests, friends;", "use one or two fixed expressions: Make yourself at home, Have a seat;", "offer something: Would you like something to drink?", "thank the guests for coming."]) +
          ex("Lum's card corrected", "« Welcome, dear <strong>guests</strong>! Please come in. Make yourself at <strong>home</strong>! Our relatives from Bamenda and our guests from Douala, please have a seat. The hostess will serve drinks. Thank you for coming! »") +
          tip("To sort the words: a <strong>host</strong> gives the party, a <strong>guest</strong> gets the invitation."),
        planches: [A.pl2("The words of the wedding", "A word web around « meeting people »: the people, the actions and the polite expressions.", 640, 210, "A word web with three branches: people, actions, expressions",
          (function () {
            var s = "<ellipse cx='320' cy='105' rx='90' ry='30' fill='" + K.NUIT + "'/>" + txt(320, 110, "meeting people", { s: 13, c: "#fff" });
            [["people", 110, 40, K.BLEU, "host · guest · relative · stranger"], ["actions", 530, 40, K.VERT, "greet · welcome · shake hands · bow"], ["expressions", 320, 185, K.ORANGE, "Come in · Make yourself at home · Have a seat"]].forEach(function (b) { s += seg(320, 105, b[1], b[2], b[3], 2) + rect(b[1] - 70, b[2] - 16, 140, 30, b[3], { rx: 15 }) + txt(b[1], b[2] + 4, b[0], { s: 12.5, c: "#fff" }) + txt(b[1], b[2] + (b[2] < 100 ? 34 : -24), b[4], { s: 11, c: b[3] }); });
            return s;
          })())],
        fil: { html: "<p>With « guests » instead of « strangers » and « at home » instead of « at host », Lum's card is correct and warm. The teacher was right: each word for people has a precise meaning, and fixed expressions don't change.</p>", verdicts: [[2, "validee", "Guests, not strangers; « Make yourself at home » is a fixed expression."]] },
        retenir: "Welcome speech: greet, welcome, fixed expressions, offer, thank." }
    ],
    denouement: {
      titre: "« Welcome, dear guests! Make yourself at home! »",
      etapes: ["Invited people are guests; a stranger is someone you don't know (clue 1).", "« Make yourself at home » is a fixed expression (clue 2).", "A welcome speech: greet, welcome, fixed expressions, offer, thank (clue 3)."],
      formules: [F("Who receives", "host / hostess", "Aunt Ngwe is the hostess"), F("Who is invited", "guest", "guests from Douala"), F("Fixed expression", "Make yourself at home", "not « at host »"), F("Unknown person", "stranger ≠ foreigner", "a man nobody knows")],
      reponse: "<p>Lum confused two words. A <strong>stranger</strong> is a person you don't know, not a person from another town: the people invited to the wedding are <strong>guests</strong>. And « Make yourself at home » is a <strong>fixed expression</strong>: its words can't be changed, even if the aunt is the hostess. Her card should say: « Welcome, dear <strong>guests</strong>! Please come in. Make yourself at <strong>home</strong>! »</p>",
      transfert: "<p>Your school receives a delegation from a school in Kumba. Write a five-line welcome speech for the visitors, with at least six words or expressions from the lesson.</p>"
    },
    apc: { situation: "Lum's welcome card for a wedding uses two wrong words.", tache: "Sort the vocabulary of meeting people and correct the card." },
    revision: ["stranger: unknown person; acquaintance: known a little; guest: invited person.", "host / hostess: the person who receives guests; relative: family member.", "Welcome! Come in. Make yourself at home. Have a seat.", "Would you like something to drink? Have a safe journey!", "Polite behaviour: stand up, shake hands, titles, greet elders first."],
    exo: "<p>Complete with host, guest, relative, stranger, acquaintance: « My uncle is a ___. The man I met once at church is an ___. At my birthday, I am the ___ and my friends are my ___. Don't open the door to a ___. » <em>(relative; acquaintance; host; guests; stranger.)</em></p>",
    quiz: A.qcm([
      ["A person you don't know at all is:", "a stranger", "a relative", "a host", "Unknown person."],
      ["A person invited to your home is:", "a guest", "a stranger", "a host", "Invited."],
      ["The woman who receives the guests is:", "the hostess", "the guest", "the stranger", "Host / hostess."],
      ["Your uncles and cousins are your:", "relatives", "strangers", "acquaintances", "Family."],
      ["The correct expression is:", "Make yourself at home.", "Make yourself at host.", "Make you at house.", "Fixed expression."],
      ["To invite a guest to sit:", "Have a seat.", "Sit you.", "Take a chair yourself.", "Polite expression."],
      ["A person you know a little is:", "an acquaintance", "a relative", "a host", "Known a little."],
      ["When a guest leaves, you say:", "Have a safe journey!", "Come in, please.", "Make yourself at home.", "Leaving."],
      ["« Stranger » in English means:", "an unknown person", "a foreigner", "a relative", "Not the French « étranger »."],
      ["A polite gesture when meeting an elder:", "greeting him first", "ignoring him", "sitting down", "Respect for elders."]
    ])
  });

  /* ═══════════ 6e INFORMATIQUE r2 — IMPORTANCE ET USAGES DE L'IA ═══════════ */
  function champ3D() {
    var o = [sol(480, 280, "#8D6E63", "#A1887F")], i, j;
    for (i = 0; i < 4; i++) for (j = 0; j < 3; j++) { var x = -170 + i * 80, z = -80 + j * 70, malade = (i + j) % 3 === 0; o.push({ f: "cylindre", c: [x, 0, z], r: 3, h: 40, n: 6, coul: "#33691E" }); o.push({ f: "sphere", c: [x, 46, z], r: 15, coul: malade ? "#9E9D24" : "#43A047" }); o.push({ f: "sphere", c: [x + 8, 30, z + 6], r: 5, coul: "#E53935" }); }
    o.push({ f: "boite", c: [170, 70, 60], d: [40, 76, 6], coul: "#263238", dessus: "#37474F" }, { f: "boite", c: [170, 72, 64], d: [32, 60, 2], coul: "#80DEEA", dessus: "#80DEEA" });
    return o.concat(eleve(200, 100, "#5D4037", 1.2));
  }
  A.poser("6e-info-usages-ia", {
    c: "6e", m: "info", rang: 2, titre: "Importance et usages de l'intelligence artificielle", duree: 40,
    accroche: "Les feuilles des tomates de M. Mbappé jaunissent. Le technicien agricole viendra dans trois jours ; une application promet une réponse en dix secondes, avec une simple photo.",
    intro: "Le champ de tomates de M. Mbappé, à Foumbot, et l'essai de l'application que son fils a mené sur 50 photos, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["définir l'intelligence artificielle simplement", "expliquer pourquoi l'IA est utile (vitesse, quantité de données)", "citer des domaines d'utilisation avec des exemples camerounais", "comprendre que l'IA aide l'humain sans le remplacer"],
    enquete: {
      titre: "La photo qui reconnaît les maladies",
      svg: A.svg(640, 200, "Un agriculteur photographie une feuille de tomate avec un téléphone ; l'écran affiche un diagnostic",
        rect(0, 0, 640, 200, "#E8F5E9") + rect(0, 150, 640, 50, "#8D6E63") + [60, 140, 220, 300].map(function (x, i) { return "<rect x='" + (x - 2) + "' y='90' width='4' height='60' fill='#33691E'/><circle cx='" + x + "' cy='86' r='24' fill='" + (i % 2 ? "#43A047" : "#9E9D24") + "'/><circle cx='" + (x + 12) + "' cy='104' r='6' fill='#E53935'/>"; }).join("") +
        A.perso(400, 70, "#6D4C41", "#5D4037") + rect(440, 50, 44, 78, "#263238", { rx: 8 }) + rect(445, 58, 34, 58, "#B2EBF2", { rx: 3 }) + "<ellipse cx='462' cy='80' rx='10' ry='14' fill='#9E9D24'/>" +
        rect(500, 40, 130, 84, "#fff", { rx: 10, st: K.BLEU }) + txt(565, 62, "Diagnostic :", { s: 11, c: K.BLEU }) + txt(565, 82, "mildiou", { s: 13 }) + txt(565, 100, "sûr à 92 %", { s: 11, c: K.GRIS }) + txt(565, 116, "en 10 secondes", { s: 10.5, c: K.GRIS })),
      legende: "À Foumbot, M. Mbappé teste une application qui reconnaît les maladies des feuilles de tomate.",
      contexte: "<p>Les feuilles des tomates de M. Mbappé, agriculteur à Foumbot, jaunissent et se couvrent de taches. Le technicien agricole ne peut passer que dans <strong>3 jours</strong>. Son fils, élève de 6e, installe une application d'intelligence artificielle qui reconnaît les maladies sur une photo. Pour savoir si on peut lui faire confiance, il la teste sur <strong>50 photos</strong> de feuilles dont le technicien connaît déjà la maladie.</p>",
      documents: [{ t: "L'essai sur 50 photos", html: tableau(["Photos testées", "Bonnes réponses", "Erreurs", "Temps par photo"], [["50", "46", "4", "environ 10 secondes"]]) + "<p>L'application a appris à partir de plus de <strong>50 000 photos</strong> de feuilles, saines ou malades, classées par des agronomes.</p>" },
        { t: "Les avis de la famille", html: "<p>La grand-mère : « C'est de la magie, le téléphone sait tout. » L'oncle : « Plus besoin de technicien agricole ! »</p>" }],
      question: "Comment l'application reconnaît-elle les maladies, et peut-on lui faire entièrement confiance ?",
      tache: "Explique ce qu'est l'IA, calcule le taux de réussite de l'application et cite d'autres domaines où l'IA rend service.",
      hypotheses: ["La grand-mère : l'IA est une sorte de magie qui sait tout.", "L'oncle : l'IA remplace le technicien agricole.", "Le fils : l'IA a appris sur un très grand nombre d'exemples ; elle répond vite et souvent juste, mais peut se tromper : l'humain vérifie et décide."]
    },
    parties: [
      { t: "Qu'est-ce que l'intelligence artificielle ?",
        html: def("Intelligence artificielle (IA)", "Ensemble de programmes informatiques capables de réaliser des tâches qui demandent d'habitude l'intelligence humaine : reconnaître une image, comprendre une phrase, traduire, conseiller. L'IA <strong>apprend à partir d'exemples</strong> (des données) : plus elle en a vu, mieux elle reconnaît.") +
          formule("Beaucoup d'exemples classés → apprentissage → le programme reconnaît un cas nouveau") +
          ex("L'application de Foumbot", "Elle a « vu » plus de 50 000 photos de feuilles classées par des agronomes (saine, mildiou, carence…). Devant une photo nouvelle, elle cherche à quels exemples elle ressemble le plus.") +
          attention("L'IA n'est ni magique ni vivante : elle ne « sait » que ce qu'elle a appris dans ses exemples. Une maladie absente de ses photos, elle ne peut pas la reconnaître."),
        planches: [A.pl3("Le champ et le téléphone", "Fais tourner le champ : certains plants ont des feuilles jaunies (vert olive), d'autres sont sains. M. Mbappé photographie une feuille ; l'application la compare à des milliers d'exemples.",
          { h: 300, rx: -30, ry: 22, echelle: 0.9, dy: 20, alt: "Un champ de tomates en relief avec des plants sains et malades et un agriculteur tenant un téléphone", objets: champ3D(),
            etiquettes: [{ p: [-170, 62, -80], t: "feuilles jaunies", cote: "g" }, { p: [-90, 62, -80], t: "plant sain", cote: "g" }, { p: [170, 108, 60], t: "photo envoyée à l'IA", cote: "d" }, { p: [200, 82, 100], t: "M. Mbappé", cote: "d" }] })],
        fil: { html: "<p>L'application ne « sait » rien par magie : elle a appris sur plus de 50 000 photos classées par des agronomes. Sans ces exemples, elle ne pourrait rien reconnaître.</p>", verdicts: [[0, "rejetee", "Pas de magie : l'IA a appris sur 50 000 photos classées par des humains."]] },
        retenir: "L'IA apprend à partir d'un grand nombre d'exemples." },
      { t: "Pourquoi l'IA est utile",
        html: def("Les atouts de l'IA", "Elle traite <strong>très vite</strong> de <strong>grandes quantités</strong> d'informations, elle est disponible <strong>à tout moment</strong> et elle fait gagner du temps sur des tâches répétitives.") +
          formule("Taux de réussite (%) = bonnes réponses ÷ nombre de cas testés × 100") +
          ex("L'essai du fils", "46 ÷ 50 × 100 = <strong>92 %</strong> de bonnes réponses, donc 4 ÷ 50 × 100 = <strong>8 %</strong> d'erreurs. Temps : 10 secondes au lieu de 3 jours d'attente du technicien.") +
          tableau(["", "Application d'IA", "Technicien agricole"], [["délai", "10 secondes", "3 jours"], ["disponibilité", "jour et nuit", "selon ses tournées"], ["fiabilité sur l'essai", "92 %", "il connaît la réponse (référence)"], ["peut examiner le champ entier, le sol, l'eau", "non", "oui"]]) +
          attention("92 % de réussite, c'est aussi 8 % d'erreurs : sur 50 photos, 4 diagnostics étaient faux. Un mauvais traitement coûte de l'argent et peut abîmer la récolte."),
        planches: [A.pl2("50 photos testées", "Chaque case est une photo : 46 diagnostics justes (vert) et 4 erreurs (rouge), soit 92 % de réussite.", 640, 200, "Grille de cinquante cases dont quarante-six vertes et quatre rouges",
          (function () {
            var s = "", k, err = [7, 19, 33, 44];
            for (k = 0; k < 50; k++) { var x = 40 + (k % 10) * 36, y = 20 + Math.floor(k / 10) * 34, e = err.indexOf(k) >= 0; s += rect(x, y, 30, 28, e ? K.ROUGE : K.VERT, { rx: 5 }); }
            return s + txt(530, 80, "46 justes", { s: 15, c: K.VERT }) + txt(530, 106, "4 erreurs", { s: 15, c: K.ROUGE }) + txt(530, 140, "46 ÷ 50 × 100", { s: 12, c: K.GRIS }) + txt(530, 162, "= 92 %", { s: 16 });
          })())],
        fil: { html: "<p>L'application répond en 10 secondes et juste dans 92 % des cas : c'est un vrai gain de temps. Mais elle s'est trompée 4 fois sur 50, et elle ne voit qu'une feuille, pas le sol ni l'eau d'arrosage : elle ne remplace pas le technicien.</p>", verdicts: [[1, "rejetee", "4 erreurs sur 50 et une vue limitée à la feuille : l'IA aide, le technicien reste nécessaire."]] },
        retenir: "Taux de réussite = bonnes réponses ÷ cas testés × 100 ; l'IA va vite mais peut se tromper." },
      { t: "Les domaines où l'IA rend service",
        html: tableau(["Domaine", "Exemple d'usage", "Qui décide ?"], [["agriculture", "reconnaître une maladie des plantes sur une photo", "l'agriculteur, avec le technicien"], ["santé", "repérer une anomalie sur une radiographie", "le médecin"], ["éducation", "un assistant qui explique une leçon, propose des exercices", "l'élève et l'enseignant"], ["communication", "traduire entre français, anglais et langues nationales", "la personne qui lit"], ["transport", "calculer le meilleur itinéraire, prévoir les embouteillages", "le conducteur"], ["sécurité", "détecter une fraude sur le paiement mobile", "l'opérateur"]]) +
          methode("Utiliser une IA avec bon sens", ["savoir sur quoi elle a appris ;", "regarder si sa réponse est sûre (pourcentage, avertissement) ;", "vérifier auprès d'une personne compétente avant une décision importante ;", "garder la décision finale."]) +
          formule("IA = outil qui propose · humain = celui qui vérifie et décide") +
          astuce("Retiens les trois « V » de l'IA : <strong>vite</strong>, <strong>volumes</strong> de données, mais à <strong>vérifier</strong>."),
        planches: [A.pl2("L'IA propose, l'humain décide", "Dans chaque domaine, l'IA analyse et propose ; une personne compétente vérifie et prend la décision.", 640, 200, "Trois lignes : domaine, proposition de l'IA, décision humaine",
          (function () {
            var s = txt(140, 22, "l'IA propose", { s: 12, c: K.BLEU }) + txt(470, 22, "l'humain décide", { s: 12, c: K.VERT }), L = [["photo de feuille : « mildiou à 92 % »", "l'agriculteur traite, après avis du technicien"], ["radiographie : « zone suspecte »", "le médecin examine et soigne"], ["exercice : « voici une explication »", "l'élève vérifie dans son cours"]];
            L.forEach(function (l, i) { var y = 36 + i * 54; s += rect(20, y, 260, 42, "#E3F2FD", { rx: 10 }) + txt(150, y + 26, l[0], { s: 11.5, c: K.BLEU }) + A.fleche(286, y + 21, 330, y + 21, K.GRIS) + rect(336, y, 284, 42, "#E8F5E9", { rx: 10 }) + txt(478, y + 26, l[1], { s: 11.5, c: K.VERT }); });
            return s;
          })())],
        fil: { html: "<p>Le fils avait raison : l'IA a appris sur un très grand nombre d'exemples, elle répond vite et souvent juste (92 %), mais elle peut se tromper. M. Mbappé peut utiliser l'application pour agir vite, puis faire confirmer par le technicien avant de traiter tout son champ.</p>", verdicts: [[2, "validee", "Apprentissage sur des exemples, rapidité, 92 % de réussite mais 8 % d'erreurs : l'humain vérifie et décide."]] },
        retenir: "Santé, agriculture, éducation, transport, communication : l'IA propose, l'humain décide." }
    ],
    denouement: {
      titre: "Un outil rapide, à vérifier",
      etapes: ["L'IA n'est pas magique : elle a appris sur 50 000 photos classées (indice 1).", "Elle réussit 92 % des cas en 10 secondes, mais se trompe 8 % du temps (indice 2).", "Dans tous les domaines, l'IA propose et l'humain décide (indice 3)."],
      formules: [F("Taux de réussite", "46 ÷ 50 × 100", "92 %"), F("Taux d'erreur", "4 ÷ 50 × 100", "8 %"), F("Gain de temps", "10 s au lieu de 3 jours", "réponse immédiate"), F("Erreurs attendues sur 200 photos", "200 × 8 ÷ 100", "16 erreurs")],
      reponse: "<p>L'application n'est pas magique : c'est une <strong>intelligence artificielle</strong> qui a appris à partir de plus de 50 000 photos de feuilles classées par des agronomes. Sur l'essai, elle a donné 46 bonnes réponses sur 50, soit <strong>92 %</strong>, en 10 secondes au lieu de 3 jours d'attente. Mais elle s'est trompée 4 fois (8 %) et ne voit que la feuille. Elle ne remplace donc pas le technicien : elle aide M. Mbappé à réagir vite, puis l'humain vérifie et décide. On trouve le même partage dans la santé, l'éducation, la traduction ou les transports.</p>",
      transfert: "<p>Une application de traduction teste 80 phrases du français vers le ghomala' ; 60 sont bien traduites. Calcule son taux de réussite. Peut-on l'utiliser seule pour traduire un document officiel ? <em>(60 ÷ 80 × 100 = 75 % ; non, un traducteur doit vérifier.)</em></p>"
    },
    apc: { situation: "Un agriculteur de Foumbot hésite à faire confiance à une application d'IA qui reconnaît les maladies des tomates.", tache: "Explique ce qu'est l'IA, calcule sa fiabilité et cite d'autres usages." },
    revision: ["L'IA réalise des tâches « intelligentes » en apprenant sur des exemples.", "Atouts : vitesse, grandes quantités de données, disponibilité.", "Taux de réussite = bonnes réponses ÷ cas testés × 100.", "L'IA peut se tromper : il faut vérifier.", "Domaines : santé, agriculture, éducation, communication, transport, sécurité."],
    exo: "<p>Un assistant d'IA a corrigé 40 exercices de mathématiques ; il s'est trompé sur 6. Calcule son taux de réussite et son taux d'erreur, puis dis ce que doit faire l'élève avec ses corrections. <em>(34 ÷ 40 × 100 = 85 % ; 15 % ; vérifier avec le cours ou l'enseignant.)</em></p>",
    quiz: A.qcm([
      ["L'IA apprend à partir :", "d'un grand nombre d'exemples", "de la magie", "de rien", "Données classées."],
      ["46 bonnes réponses sur 50 donnent :", "92 %", "46 %", "96 %", "46 ÷ 50 × 100."],
      ["4 erreurs sur 50 donnent un taux d'erreur de :", "8 %", "4 %", "40 %", "4 ÷ 50 × 100."],
      ["Un atout de l'IA :", "elle traite très vite beaucoup d'informations", "elle ne se trompe jamais", "elle décide à la place de l'humain", "Vitesse et volume."],
      ["Dans la santé, l'IA peut :", "repérer une anomalie sur une radiographie", "soigner seule le malade", "remplacer l'hôpital", "Le médecin décide."],
      ["Une IA de traduction sert dans le domaine :", "de la communication", "de l'agriculture", "du sport", "Traduction."],
      ["Face à un diagnostic de l'IA, l'agriculteur doit :", "le faire confirmer avant une décision importante", "l'ignorer toujours", "traiter tout le champ sans vérifier", "L'humain vérifie."],
      ["Une maladie absente des exemples d'apprentissage :", "ne peut pas être reconnue par l'IA", "est reconnue quand même", "rend l'IA plus sûre", "Elle ne sait que ce qu'elle a appris."],
      ["Sur 200 photos, avec 8 % d'erreurs, on attend :", "16 erreurs", "8 erreurs", "92 erreurs", "200 × 8 ÷ 100."],
      ["La bonne formule :", "l'IA propose, l'humain décide", "l'IA décide, l'humain obéit", "l'IA et l'humain ne se parlent pas", "Partage des rôles."]
    ])
  });

  /* ═══════════ 5e INFORMATIQUE r3 — AVANTAGES, INCONVÉNIENTS ET USAGE RESPONSABLE DE L'IA ═══════════ */
  function filtre3D() {
    return [sol(360, 220, "#CFD8DC", "#ECEFF1"),
      { f: "cylindre", c: [0, 140, 0], r: 60, r2: 60, h: 14, n: 24, coul: K.BLEU, dessus: "#5C7FC4", ec: [0, 50, 0] },
      { f: "cylindre", c: [0, 95, 0], r: 60, h: 14, n: 24, coul: K.VERT, dessus: "#66BB6A", ec: [0, 20, 0] },
      { f: "cylindre", c: [0, 50, 0], r: 60, h: 14, n: 24, coul: K.ORANGE, dessus: "#FFB74D", ec: [0, -10, 0] },
      { f: "sphere", c: [0, 200, 0], r: 12, coul: "#ECEFF1", ec: [0, 80, 0] }, { f: "sphere", c: [-24, 180, 10], r: 9, coul: K.ROUGE, ec: [-40, 80, 0] },
      { f: "cylindre", c: [0, 0, 0], r: 40, h: 22, n: 20, coul: "#FFF8E1", dessus: "#FFECB3" }];
  }
  A.poser("5e-info-ia-responsable", {
    c: "5e", m: "info", rang: 3, titre: "Avantages, inconvénients et utilisation responsable de l'IA", duree: 40,
    accroche: "Même devoir de SVT, même assistant d'IA : Junior obtient 0, Awa 17. La différence n'est pas dans la machine, mais dans la façon de s'en servir.",
    intro: "Les deux devoirs de SVT rendus par Junior et Awa, élèves de 5e à Ebolowa, avec les échanges qu'ils ont eus avec un assistant d'IA, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["citer les avantages de l'IA pour apprendre", "citer ses inconvénients et ses risques (erreurs, dépendance, vie privée, fausses informations)", "mesurer la part d'erreurs d'un assistant en vérifiant ses réponses", "appliquer des règles d'usage responsable"],
    enquete: {
      titre: "Deux devoirs, un même assistant",
      svg: A.svg(640, 200, "Deux copies : celle de Junior, recopiée de l'IA, notée zéro ; celle d'Awa, rédigée avec ses mots après vérification, notée dix-sept",
        rect(0, 0, 640, 200, "#F5F7FB") + rect(30, 20, 270, 165, "#fff", { st: "#D7CCC8" }) + rect(340, 20, 270, 165, "#fff", { st: "#D7CCC8" }) +
        txt(50, 44, "Junior", { s: 13, a: "start" }) + txt(282, 46, "0/20", { s: 15, a: "end", c: K.ROUGE }) + txt(50, 72, "« Les plantes absorbent de", { s: 11, a: "start", w: 500 }) + txt(50, 88, "l'oxygène pour fabriquer", { s: 11, a: "start", w: 500 }) + txt(50, 104, "leur matière. »", { s: 11, a: "start", w: 500 }) + txt(165, 140, "copié mot pour mot", { s: 11, c: K.ROUGE }) + txt(165, 158, "réponse fausse", { s: 11, c: K.ROUGE }) +
        txt(360, 44, "Awa", { s: 13, a: "start" }) + txt(592, 46, "17/20", { s: 15, a: "end", c: K.VERT }) + txt(360, 72, "« La plante absorbe le dioxyde", { s: 11, a: "start", w: 500 }) + txt(360, 88, "de carbone et rejette de", { s: 11, a: "start", w: 500 }) + txt(360, 104, "l'oxygène, à la lumière. »", { s: 11, a: "start", w: 500 }) + txt(475, 140, "vérifié dans le cours", { s: 11, c: K.VERT }) + txt(475, 158, "rédigé avec ses mots", { s: 11, c: K.VERT })),
      legende: "Le même devoir de SVT sur la photosynthèse, fait avec le même assistant d'IA par deux élèves.",
      contexte: "<p>Pour un devoir sur la photosynthèse, Junior et Awa utilisent le même assistant d'IA. Junior <strong>recopie mot pour mot</strong> la réponse, qui contient une erreur : il obtient <strong>0/20</strong>. Awa demande des explications, <strong>vérifie dans son cours</strong>, repère l'erreur et rédige avec ses mots : <strong>17/20</strong>. Curieuse, Awa a vérifié <strong>20 réponses</strong> de l'assistant sur des questions de son cours.</p>",
      documents: [{ t: "La vérification d'Awa", html: tableau(["Réponses vérifiées", "Justes", "Fausses", "Fausses mais affirmées avec assurance"], [["20", "17", "3", "3"]]) + "<p>Junior avait aussi tapé dans l'assistant son nom complet, son collège et son numéro de téléphone « pour qu'il le connaisse mieux ».</p>" },
        { t: "Les avis de la classe", html: "<p>Un camarade : « L'IA est dangereuse, il faut l'interdire. » Un autre : « Elle a toujours raison, Junior a juste eu de la malchance. »</p>" }],
      question: "Pourquoi le même assistant a-t-il conduit l'un à 0 et l'autre à 17, et comment l'utiliser de façon responsable ?",
      tache: "Dresse le bilan des avantages et des risques de l'IA, calcule sa part d'erreurs et rédige les règles d'un bon usage.",
      hypotheses: ["Un camarade : l'IA ne se trompe jamais ; Junior a eu de la malchance.", "Un autre camarade : l'IA est mauvaise pour apprendre, il faudrait l'interdire aux élèves.", "Awa : l'IA est utile pour comprendre, mais elle peut se tromper ; il faut vérifier, rédiger soi-même et protéger ses informations."]
    },
    parties: [
      { t: "Les avantages de l'IA pour apprendre",
        html: def("Avantages", "Un assistant d'IA est <strong>rapide</strong> (réponse en quelques secondes), <strong>disponible</strong> jour et nuit, il peut <strong>expliquer autrement</strong> une notion, proposer des <strong>exercices</strong> adaptés et <strong>traduire</strong>.") +
          ex("Ce qu'Awa a fait", "Elle a demandé : « Explique-moi la photosynthèse avec un exemple simple », puis : « Pose-moi trois questions pour vérifier que j'ai compris. » L'IA lui a servi de répétiteur.") +
          formule("bon usage = demander d'expliquer, pas de faire à sa place") +
          tableau(["Demande utile", "Demande à éviter"], [["Explique-moi la photosynthèse simplement.", "Fais mon devoir de SVT."], ["Donne-moi un exemple de chaîne alimentaire.", "Écris ma rédaction."], ["Corrige mon raisonnement, sans me donner la réponse.", "Donne-moi toutes les réponses de l'exercice."]]),
        planches: [A.pl3("Le filtre de l'élève responsable", "Fais tourner le filtre, puis écarte ses étages : la réponse de l'IA (boule blanche et boule rouge pour l'erreur) passe par trois filtres avant d'arriver dans la copie : comprendre (bleu), vérifier dans le cours (vert), rédiger avec ses mots (orange). L'erreur reste bloquée.",
          { h: 340, rx: -18, ry: 24, echelle: 0.8, dy: 80, alt: "Trois disques colorés empilés comme un filtre au-dessus d'une copie, avec deux boules au sommet", eclate: "Écarter les filtres", objets: filtre3D(),
            etiquettes: [{ p: [0, 212, 0], t: "réponse de l'IA", cote: "d", ec: [0, 80, 0] }, { p: [-24, 189, 10], t: "erreur", cote: "g", ec: [-40, 80, 0] }, { p: [60, 147, 0], t: "1. comprendre", cote: "d", ec: [0, 50, 0] }, { p: [60, 102, 0], t: "2. vérifier dans le cours", cote: "d", ec: [0, 20, 0] }, { p: [60, 57, 0], t: "3. rédiger avec ses mots", cote: "d", ec: [0, -10, 0] }, { p: [-40, 11, 0], t: "la copie", cote: "g" }] })],
        fil: { html: "<p>Awa a obtenu 17 avec le même assistant que Junior : l'IA l'a aidée à comprendre et à s'entraîner. Interdire l'IA priverait les élèves de cet outil ; le problème vient de la façon dont Junior s'en est servi.</p>", verdicts: [[1, "rejetee", "Awa a eu 17 avec la même IA : bien utilisée, elle aide à apprendre."]] },
        retenir: "Avantages : rapide, disponible, explique, entraîne, traduit." },
      { t: "Les inconvénients et les risques",
        html: def("Les risques", "L'IA peut <strong>se tromper</strong> en ayant l'air sûre d'elle ; recopier empêche d'<strong>apprendre</strong> et rend <strong>dépendant</strong> ; les informations qu'on lui donne peuvent être <strong>enregistrées</strong> (vie privée) ; elle peut produire de <strong>fausses images ou de fausses voix</strong> (hypertrucages).") +
          formule("Part d'erreurs (%) = réponses fausses ÷ réponses vérifiées × 100") +
          ex("La vérification d'Awa", "3 ÷ 20 × 100 = <strong>15 %</strong> de réponses fausses, et toutes les trois étaient affirmées avec assurance. Sur un devoir de 10 questions, on peut donc s'attendre à environ 10 × 15 ÷ 100 = <strong>1 ou 2 erreurs</strong>.") +
          tableau(["Risque", "Dans l'enquête"], [["erreurs affirmées avec assurance", "« les plantes absorbent de l'oxygène pour fabriquer leur matière »"], ["paresse, dépendance", "Junior n'a rien appris sur la photosynthèse"], ["vie privée", "Junior a donné son nom, son collège, son téléphone"], ["fausses informations", "une image truquée d'un camarade pourrait circuler"]]) +
          attention("Une réponse bien rédigée n'est pas forcément juste : l'IA ne dit pas toujours quand elle ne sait pas."),
        planches: [A.pl2("20 réponses vérifiées", "Sur 20 réponses de l'assistant, 17 sont justes et 3 fausses : 15 % d'erreurs, toutes affirmées avec assurance.", 640, 180, "Vingt pastilles dont dix-sept vertes et trois rouges, avec le calcul du pourcentage",
          (function () {
            var s = "", k, err = [4, 11, 17];
            for (k = 0; k < 20; k++) { var x = 50 + (k % 10) * 40, y = 50 + Math.floor(k / 10) * 50, e = err.indexOf(k) >= 0; s += "<circle cx='" + x + "' cy='" + y + "' r='16' fill='" + (e ? K.ROUGE : K.VERT) + "'/>" + txt(x, y + 5, e ? "✗" : "✓", { s: 13, c: "#fff" }); }
            return s + txt(530, 66, "17 justes", { s: 14, c: K.VERT }) + txt(530, 90, "3 fausses", { s: 14, c: K.ROUGE }) + txt(530, 124, "3 ÷ 20 × 100 = 15 %", { s: 13 }) + txt(250, 160, "les 3 erreurs étaient affirmées avec assurance", { s: 12, c: K.GRIS });
          })())],
        fil: { html: "<p>L'assistant s'est trompé 3 fois sur 20 (15 %), et chaque fois avec assurance. L'erreur de Junior n'est pas de la malchance : elle était prévisible. En plus, il a livré son nom, son collège et son téléphone.</p>", verdicts: [[0, "rejetee", "15 % d'erreurs affirmées avec assurance : l'IA se trompe, ce n'est pas de la malchance."]] },
        retenir: "Part d'erreurs = fausses ÷ vérifiées × 100 ; l'IA se trompe avec assurance." },
      { t: "Les règles d'un usage responsable",
        html: methode("Utiliser l'IA de façon responsable", ["s'en servir pour <strong>comprendre</strong> et s'entraîner, pas pour copier ;", "<strong>vérifier</strong> chaque réponse dans le cours, un manuel ou auprès de l'enseignant ;", "<strong>rédiger avec ses mots</strong> et refaire l'exercice seul ;", "ne jamais donner son mot de passe, son adresse, son téléphone ni des photos personnelles ;", "<strong>dire</strong> quand on s'est aidé d'une IA ;", "respecter les autres : ni fausses images, ni moqueries."]) +
          formule("Comprendre → vérifier → rédiger soi-même → protéger ses données → être honnête") +
          ex("Ce que Junior aurait dû faire", "Demander une explication, comparer avec son cours (« la plante absorbe du dioxyde de carbone et rejette de l'oxygène à la lumière »), repérer l'erreur, écrire sa réponse lui-même, et ne donner aucune information personnelle.") +
          astuce("Avant de recopier une phrase de l'IA, pose-toi la question : « Pourrais-je l'expliquer à un camarade sans regarder l'écran ? » Si non, tu n'as pas encore appris."),
        planches: [A.pl2("Le contrat de l'élève et de l'IA", "Cinq règles, de la question posée à la copie rendue.", 640, 200, "Cinq étapes en frise : comprendre, vérifier, rédiger, protéger, être honnête",
          (function () {
            var s = "", L = [["comprendre", "« explique-moi »", K.BLEU], ["vérifier", "cours, manuel", K.VERT], ["rédiger", "avec mes mots", K.ORANGE], ["protéger", "pas de données perso", K.VIOLET], ["être honnête", "« aidé par une IA »", K.GRIS]];
            L.forEach(function (l, i) { var x = 14 + i * 125; s += rect(x, 60, 112, 72, l[2], { rx: 12 }) + txt(x + 56, 92, l[0], { s: 13, c: "#fff" }) + txt(x + 56, 114, l[1], { s: 10, c: "#fff", w: 500 }); });
            return s + txt(320, 36, "Awa a suivi les cinq règles : 17/20", { s: 13, c: K.VERT }) + txt(320, 168, "Junior a sauté les cinq : 0/20 et ses données exposées", { s: 13, c: K.ROUGE });
          })())],
        fil: { html: "<p>Awa avait raison : l'IA est utile pour comprendre, mais elle se trompe parfois (15 % ici). Il faut vérifier, rédiger soi-même et protéger ses informations. Junior a recopié une erreur et donné ses données ; Awa a suivi les règles et obtenu 17.</p>", verdicts: [[2, "validee", "Utile pour comprendre, mais 15 % d'erreurs : vérifier, rédiger soi-même, protéger ses données."]] },
        retenir: "Comprendre, vérifier, rédiger soi-même, protéger ses données, être honnête." }
    ],
    denouement: {
      titre: "Ce n'est pas la machine, c'est l'usage",
      etapes: ["Awa a eu 17 avec la même IA : bien utilisée, elle aide (indice 1).", "L'assistant se trompe 15 % du temps, avec assurance (indice 2).", "Cinq règles : comprendre, vérifier, rédiger, protéger, être honnête (indice 3)."],
      formules: [F("Part d'erreurs", "3 ÷ 20 × 100", "15 %"), F("Part de réponses justes", "17 ÷ 20 × 100", "85 %"), F("Erreurs attendues sur 10 questions", "10 × 15 ÷ 100", "1,5, soit 1 ou 2"), F("Usage responsable", "comprendre + vérifier + rédiger", "17/20")],
      reponse: "<p>Le même assistant a conduit à 0 et à 17 parce que les deux élèves ne s'en sont pas servis de la même manière. L'IA a de vrais <strong>avantages</strong> : elle est rapide, disponible, elle explique et entraîne. Mais elle a des <strong>risques</strong> : Awa a mesuré <strong>15 %</strong> de réponses fausses (3 sur 20), toutes affirmées avec assurance ; recopier empêche d'apprendre ; et Junior a exposé ses informations personnelles. L'interdire ne serait pas la solution : il faut l'utiliser pour <strong>comprendre</strong>, <strong>vérifier</strong> dans le cours, <strong>rédiger avec ses mots</strong>, <strong>protéger ses données</strong> et <strong>dire</strong> qu'on s'en est aidé.</p>",
      transfert: "<p>Ta petite sœur demande à une IA de faire sa rédaction et envoie sa photo « pour que l'IA la décrive ». Écris-lui cinq conseils pour utiliser l'IA de façon responsable.</p>"
    },
    apc: { situation: "Avec le même assistant d'IA, un élève obtient 0 et une autre 17 au même devoir.", tache: "Explique les avantages et les risques de l'IA et rédige les règles d'un usage responsable." },
    revision: ["Avantages : rapidité, disponibilité, explications, exercices, traduction.", "Risques : erreurs affirmées avec assurance, dépendance, vie privée, hypertrucages.", "Part d'erreurs = réponses fausses ÷ réponses vérifiées × 100.", "Usage responsable : comprendre, vérifier, rédiger soi-même.", "Protéger ses données et dire qu'on s'est aidé d'une IA."],
    exo: "<p>Pose 10 questions de ton cours d'histoire à un assistant d'IA (avec l'accord de tes parents) et vérifie les réponses dans ton cahier. Calcule la part d'erreurs. <em>(Exemple : 2 fausses sur 10 → 2 ÷ 10 × 100 = 20 %.)</em></p>",
    quiz: A.qcm([
      ["Un avantage d'un assistant d'IA :", "il est disponible jour et nuit", "il ne se trompe jamais", "il apprend à ta place", "Disponibilité."],
      ["3 réponses fausses sur 20 donnent :", "15 %", "3 %", "30 %", "3 ÷ 20 × 100."],
      ["Recopier mot pour mot la réponse d'une IA :", "empêche d'apprendre et peut recopier une erreur", "garantit une bonne note", "est toujours autorisé", "Risque."],
      ["Une bonne demande à une IA :", "Explique-moi la photosynthèse simplement.", "Fais mon devoir à ma place.", "Écris ma rédaction.", "Comprendre, pas copier."],
      ["Il ne faut jamais donner à une IA :", "son mot de passe ou son téléphone", "une question de cours", "un sujet d'exercice", "Vie privée."],
      ["Une image truquée d'une personne s'appelle :", "un hypertrucage", "un antivirus", "un tableur", "Fausse information."],
      ["Avant d'utiliser une réponse de l'IA, on doit :", "la vérifier dans le cours", "la recopier vite", "la partager", "Vérification."],
      ["L'IA peut se tromper :", "en ayant l'air sûre d'elle", "jamais", "seulement en anglais", "Erreurs affirmées."],
      ["Quand on s'est aidé d'une IA, il faut :", "le dire", "le cacher", "effacer son cahier", "Honnêteté."],
      ["Pourquoi ne pas interdire l'IA aux élèves ?", "bien utilisée, elle aide à comprendre", "parce qu'elle ne se trompe jamais", "parce qu'elle remplace l'enseignant", "Usage responsable."]
    ])
  });
})();
