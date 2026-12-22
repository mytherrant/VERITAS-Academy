/* Leçons APPROFONDIES — lot 2a (22/12/2026) : 6e Anglais r1, r2, r3 ; 5e Anglais r1.
   Rédigées en anglais, comme les versions courtes qu'elles remplacent (65-inter-6e.js / 66-inter-5e-a.js).
   Corpus : dialogues et notes inventés, annotés. Outils : 70-approf-00-outils.js. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode, F = A.F, tableau = A.tableau;
  function watch(h) { return "<div class='attention'><b>Watch out</b>" + h + "</div>"; }
  function tip(h) { return "<div class='astuce'><b>Memory tip</b>" + h + "</div>"; }
  function V(m, c) { return "<tspan fill='" + c + "' font-weight='800' text-decoration='underline'>" + m + "</tspan>"; }
  /* un élève en 3D : corps (cylindre) + tête (sphère) */
  function eleve(x, z, coul, taille) { var t = taille || 1; return [{ f: "cylindre", c: [x, 0, z], r: 13 * t, r2: 9 * t, h: 46 * t, n: 12, coul: coul }, { f: "sphere", c: [x, 58 * t, z], r: 12 * t, coul: "#6D4C41" }]; }
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#BCAAA4", dessus: c2 || "#D7CCC8" }; }
  function dialogue(lignes) {
    var s = rect(0, 0, 640, 200, "#F5F7FB");
    lignes.forEach(function (l, i) { var g = i % 2 === 0, y = 16 + i * 36; s += rect(g ? 20 : 220, y, 400, 30, g ? "#E3F2FD" : "#FFF8E1", { rx: 14, st: g ? "#90CAF9" : "#FFE082" }) + txt(g ? 34 : 234, y + 20, l, { s: 12, a: "start", w: 500 }); });
    return s;
  }

  /* ═══════════ 6e ANGLAIS r1 — INTRODUCING YOURSELF AND OTHERS ═══════════ */
  A.poser("6e-en-introduce", {
    c: "6e", m: "anglais", rang: 1, titre: "Introducing yourself and others", duree: 40,
    accroche: "8 a.m., first day of school. Ayuk greets the new pupil with « Good night! I have eleven. He is my friend Mary. » The new pupil looks confused. Three mistakes in three sentences.",
    intro: "Ayuk's welcome speech to Ndip, a new pupil from Bamenda, recorded by the class prefect and corrected by the English teacher, is your corpus and your thread: after each part, a clue helps you choose between three opinions.",
    objectifs: ["greet people at the right time of day", "give personal information with the verb to be", "introduce another person with this is, he and she", "correct a short introduction"],
    enquete: {
      titre: "Ayuk welcomes the new pupil",
      svg: A.svg(640, 200, "A dialogue in speech bubbles between Ayuk and Ndip, with three underlined mistakes",
        dialogue([
          "Ayuk: " + V("Good night", K.ROUGE) + "! My name is Ayuk. I " + V("have", K.ROUGE) + " eleven.",
          "Ndip: Good morning, Ayuk. I " + V("am", K.VERT) + " twelve. I live in Bamenda.",
          "Ayuk: Welcome! " + V("He", K.ROUGE) + " is my friend Mary. She likes football.",
          "Ndip: Nice to meet you, Mary!",
          "Mary: " + V("Nice to meet you too", K.VERT) + ". Where do you live now?"])),
      legende: "The prefect's transcript: in red, the three mistakes underlined by the teacher; in green, correct forms.",
      contexte: "<p>On the first day at GBHS Limbe, at <strong>8 a.m.</strong>, the teacher asks Ayuk to welcome Ndip, a new pupil from Bamenda, in English. The class prefect writes down the dialogue. The English teacher underlines <strong>three mistakes</strong> in red. Ayuk protests: « But everybody understood me! »</p>",
      documents: [{ t: "The annotated corpus", html: "<p>❶ Ayuk: <span style='color:#C62828'><strong>Good night</strong></span>! My name is Ayuk. I <span style='color:#C62828'><strong>have</strong></span> eleven. <em>(red: wrong greeting at 8 a.m.; wrong verb for age)</em><br>❷ Ndip: Good morning, Ayuk. I <strong>am</strong> twelve. I live in Bamenda. <em>(green: age with « to be »)</em><br>❸ Ayuk: Welcome! <span style='color:#C62828'><strong>He</strong></span> is my friend Mary. She likes football. <em>(red: to present someone, use « this is »)</em><br>❹ Mary: <strong>Nice to meet you too</strong>. <em>(green: polite answer)</em></p>" },
        { t: "The teacher's note", html: "<p>« Good night is not a greeting: we say it when we leave or go to bed. »</p>" }],
      question: "Why are Ayuk's three sentences wrong, and how should he welcome Ndip?",
      tache: "Find the rules for greetings, age and introductions, then rewrite Ayuk's welcome speech.",
      hypotheses: ["Ayuk: the meaning is clear, so there is no real mistake.", "His deskmate: only the greeting is wrong; « I have eleven » is fine, like in French.", "The teacher: each part of an introduction has its own form: a greeting that fits the time of day, « I am » for age, and « This is… » to present someone."]
    },
    parties: [
      { t: "Greetings at the right time",
        html: "<p><strong>Look at the corpus.</strong> 1. What time is it? 2. What greeting does Ndip use? 3. When do we say « Good night »?</p>" +
          def("Greetings", "We greet people with <strong>Hello!</strong> or <strong>Hi!</strong> (friends) or with a greeting that depends on the time of day: <strong>Good morning</strong> (before 12 noon), <strong>Good afternoon</strong> (12 noon to about 6 p.m.), <strong>Good evening</strong> (after 6 p.m.).") +
          formule("before 12 → Good morning · 12–6 p.m. → Good afternoon · after 6 p.m. → Good evening · leaving / bedtime → Good night") +
          tableau(["Greeting", "Answer"], [["Hello! / Hi!", "Hello! / Hi!"], ["Good morning", "Good morning"], ["How are you?", "I'm fine, thank you. And you?"], ["Nice to meet you.", "Nice to meet you too."]]) +
          watch("<strong>Good night</strong> is not a greeting: we say it to leave someone in the evening or before going to bed."),
        planches: [A.pl3("A morning in the classroom", "Turn the classroom: Ayuk (blue) and Mary (green) welcome Ndip (orange) at the door. The sun is still low in the east: it is morning, so the greeting is « Good morning ».",
          { h: 290, rx: -30, ry: 24, echelle: 0.95, dy: 20, alt: "A classroom in relief with desks, three pupils near the door and a low sun",
            objets: [sol(460, 260)].concat([[-120, -60], [-120, 40], [0, -60], [0, 40]].map(function (p) { return { f: "boite", c: [p[0], 18, p[1]], d: [80, 36, 44], coul: "#8D6E63", dessus: "#A1887F" }; }))
              .concat(eleve(120, -20, K.BLEU), eleve(150, 50, K.VERT), eleve(200, 10, K.ORANGE), [{ f: "boite", c: [228, 40, -90], d: [8, 80, 50], coul: "#6D4C41", dessus: "#795548" }, { f: "sphere", c: [-230, 250, -140], r: 22, coul: "#FFB300" }]),
            etiquettes: [{ p: [120, 72, -20], t: "Ayuk", cote: "g" }, { p: [150, 72, 50], t: "Mary", cote: "g" }, { p: [200, 72, 10], t: "Ndip (new pupil)", cote: "d" }, { p: [-230, 272, -140], t: "8 a.m.: morning sun", cote: "g" }] })],
        fil: { html: "<p>At 8 a.m., Ndip answers « Good morning ». Ayuk's « Good night » would make Ndip think he is leaving or going to bed: the meaning is not clear at all. A wrong greeting changes the message.</p>", verdicts: [[0, "rejetee", "« Good night » at 8 a.m. sounds like goodbye: the message is not clear."]] },
        retenir: "Good morning / afternoon / evening greet; Good night says goodbye." },
      { t: "Talking about yourself",
        html: def("Personal information", "To introduce yourself, give your <strong>name</strong>, your <strong>age</strong>, your <strong>town</strong>, your <strong>school</strong> and what you <strong>like</strong>.") +
          formule("My name is … · I am + age (years old) · I live in + town · I am in Form One at + school · I like + noun / verb-ing") +
          ex("Ndip's answer", "« I <strong>am</strong> twelve. I live in Bamenda. » Age uses the verb <strong>to be</strong>: I am, you are, he / she is.") +
          tableau(["Question", "Answer"], [["What is your name?", "My name is Ndip."], ["How old are you?", "I am twelve (years old)."], ["Where do you live?", "I live in Bamenda."], ["What do you like?", "I like football and music."]]) +
          watch("In French we « have » an age (j'ai onze ans); in English we <strong>are</strong> an age: <em>I am eleven</em>, never <em>I have eleven</em>."),
        planches: [A.pl2("Ayuk's identity card", "Each line of the card answers one question; the verb « to be » gives the age.", 640, 200, "An identity card with name, age, town, school and hobby, and the matching sentences",
          (function () {
            var s = rect(30, 20, 260, 160, "#E3F2FD", { rx: 14, st: K.BLEU }) + txt(160, 44, "IDENTITY CARD", { s: 13, c: K.BLEU }) + "<circle cx='70' cy='90' r='24' fill='#6D4C41'/>";
            [["Name:", "Ayuk"], ["Age:", "11"], ["Town:", "Limbe"], ["School:", "GBHS Limbe"], ["Likes:", "drawing"]].forEach(function (l, i) { s += txt(110, 72 + i * 22, l[0], { s: 11.5, a: "start", c: K.GRIS }) + txt(170, 72 + i * 22, l[1], { s: 12, a: "start" }); });
            ["My name is Ayuk.", "I am eleven.", "I live in Limbe.", "I am in Form One at GBHS Limbe.", "I like drawing."].forEach(function (t, i) { s += A.fleche(296, 68 + i * 22, 326, 68 + i * 22, K.GRIS) + txt(334, 72 + i * 22, t, { s: 12.5, a: "start", c: i === 1 ? K.VERT : K.NUIT }); });
            return s;
          })())],
        fil: { html: "<p>Ndip says « I am twelve »: in English, age goes with « to be ». « I have eleven » copies French and is wrong, even if a French speaker understands it. The greeting is not the only mistake.</p>", verdicts: [[1, "rejetee", "« I have eleven » is wrong too: age uses « to be » (I am eleven)."]] },
        retenir: "Age uses to be: I am eleven." },
      { t: "Introducing someone",
        html: def("Presenting a friend", "To present someone who is with you, say <strong>This is</strong> + name, then give information with <strong>he</strong> (a boy or a man) or <strong>she</strong> (a girl or a woman).") +
          formule("This is + name. He / She is + age. He / She lives in … He / She likes …") +
          ex("Ayuk's sentence corrected", "« <strong>This is</strong> my friend Mary. <strong>She</strong> likes football. » « He is my friend Mary » is wrong twice: we present with « this is », and Mary is a girl (she).") +
          methode("Welcome a new pupil", ["greet him or her (time of day);", "introduce yourself (name, age, town);", "present a friend with « This is… »;", "answer politely: Nice to meet you (too)."]) +
          tip("Third person: he is / she is / he lives / she likes: don't forget the <strong>-s</strong> on the verb after he and she."),
        planches: [A.pl2("Ayuk's welcome speech, corrected", "The three red forms become correct: a morning greeting, « I am » for age, and « This is » to present Mary.", 640, 170, "Three lines comparing wrong and corrected sentences",
          (function () {
            var s = "", L = [["Good night!", "Good morning!", "greeting at 8 a.m."], ["I have eleven.", "I am eleven.", "age: to be"], ["He is my friend Mary.", "This is my friend Mary.", "presenting a girl"]];
            L.forEach(function (l, i) { var y = 18 + i * 50; s += rect(20, y, 190, 38, "#FFEBEE", { rx: 8 }) + txt(115, y + 24, l[0], { s: 13, c: K.ROUGE }) + A.fleche(216, y + 19, 250, y + 19, K.GRIS) + rect(256, y, 220, 38, "#E8F5E9", { rx: 8 }) + txt(366, y + 24, l[1], { s: 13, c: K.VERT }) + txt(620, y + 24, l[2], { s: 11.5, c: K.GRIS, a: "end" }); });
            return s;
          })())],
        fil: { html: "<p>To present Mary, Ayuk must say « This is my friend Mary. She likes football. » With the right greeting, « I am eleven » and « This is », his speech is correct. The teacher was right: each part of an introduction has its own form.</p>", verdicts: [[2, "validee", "Greeting for the time of day, « I am » for age, « This is » to present someone."]] },
        retenir: "Present someone: This is … He / She is …" }
    ],
    denouement: {
      titre: "« Good morning! This is my friend Mary. »",
      etapes: ["At 8 a.m. the greeting is « Good morning »; « Good night » says goodbye (clue 1).", "Age uses « to be »: I am eleven (clue 2).", "To present someone: « This is… », then he or she (clue 3)."],
      formules: [F("Greeting at 8 a.m.", "before 12 noon", "Good morning"), F("Age", "I + am + number", "I am eleven"), F("Presenting", "This is + name", "This is my friend Mary"), F("Third person", "She + verb-s", "She likes football")],
      reponse: "<p>Ayuk's sentences are not just « small » mistakes: « Good night » at 8 a.m. sounds like goodbye, « I have eleven » copies French, and « He is my friend Mary » uses the wrong form and the wrong pronoun. Corrected, his welcome becomes: « <strong>Good morning!</strong> My name is Ayuk. <strong>I am eleven.</strong> I live in Limbe. <strong>This is</strong> my friend Mary. <strong>She</strong> likes football. »</p>",
      transfert: "<p>At 4 p.m., your father meets your teacher at the school gate. Write the dialogue: greeting, introduction of your father, polite answers. <em>(Good afternoon, Sir. This is my father. He is a driver. — Nice to meet you. — Nice to meet you too.)</em></p>"
    },
    apc: { situation: "Ayuk welcomes a new pupil with three mistakes in three sentences.", tache: "Find the rules for greetings, age and introductions and rewrite his speech." },
    revision: ["Good morning / afternoon / evening greet; Good night says goodbye.", "Introduce yourself: My name is… I am… I live in…", "Age: I am eleven (verb to be).", "Present someone: This is… He / She is…", "Answer: Nice to meet you (too)."],
    exo: "<p>Write five sentences to introduce yourself (name, age, town, school, likes), then three sentences to present your best friend with « This is… ».</p>",
    quiz: A.qcm([
      ["You meet your teacher at 8 a.m. You say:", "Good morning", "Good night", "Good evening", "Before 12 noon."],
      ["« Good night » is used:", "to leave someone or before bed", "to greet in the morning", "to greet at noon", "It is not a greeting."],
      ["How do you give your age?", "I am eleven.", "I have eleven.", "I do eleven.", "Age uses to be."],
      ["« ___ is my friend Mary. »", "This", "He", "These", "Presenting: this is."],
      ["Mary is a girl: « ___ likes football. »", "She", "He", "It", "Girl: she."],
      ["Answer to « Nice to meet you »:", "Nice to meet you too.", "Good night.", "I am eleven.", "Polite answer."],
      ["« Where do you live? » — ", "I live in Limbe.", "I am Limbe.", "I have Limbe.", "Live + in + town."],
      ["At 3 p.m. you say:", "Good afternoon", "Good morning", "Good night", "12 noon to 6 p.m."],
      ["« She ___ in Buea. »", "lives", "live", "living", "-s after she."],
      ["« How are you? » — ", "I'm fine, thank you.", "I'm Ayuk.", "I'm twelve.", "It asks about health."]
    ])
  });

  /* ═══════════ 6e ANGLAIS r2 — PERSONAL AND POSSESSIVE PRONOUNS ═══════════ */
  function boite3D() {
    return [sol(420, 240, "#CFD8DC", "#ECEFF1"),
      { f: "boite", c: [0, 30, 0], d: [200, 60, 120], coul: "#A1887F", dessus: "#BCAAA4" },
      { f: "boite", c: [-60, 80, 0], d: [70, 50, 26], coul: K.BLEU, dessus: "#5C7FC4", ec: [-110, 60, 0] },
      { f: "cylindre", c: [10, 64, -20], r: 18, h: 22, n: 14, coul: K.ROUGE, dessus: "#E57373", ec: [0, 90, -40] },
      { f: "boite", c: [60, 70, 20], d: [90, 6, 16], coul: "#FFB300", dessus: "#FFCA28", ec: [130, 50, 40] },
      { f: "boite", c: [20, 72, 30], d: [36, 20, 28], coul: K.VERT, dessus: "#66BB6A", ec: [40, 70, 110] }];
  }
  A.poser("6e-en-pronouns", {
    c: "6e", m: "anglais", rang: 2, titre: "Personal pronouns and possessive pronouns", duree: 40,
    accroche: "« Is this bag your? — No, it is her. » Four pupils, one lost-property box, and nobody knows whose things are whose.",
    intro: "The lost-property box of Form One B and the notes the pupils wrote to claim their things are your corpus and your thread: after each part, a clue helps you choose between three opinions.",
    objectifs: ["use subject personal pronouns (I, you, he, she, it, we, they)", "use possessive pronouns (mine, yours, his, hers, ours, theirs)", "tell possessive adjectives (my, your…) from possessive pronouns", "avoid repeating nouns"],
    enquete: {
      titre: "The lost-property box",
      svg: A.svg(640, 200, "A cardboard box with a blue bag, a red cap, a yellow ruler and a green pencil case, and four claim notes",
        rect(0, 0, 640, 200, "#F5F7FB") + rect(30, 90, 200, 90, "#A1887F", { rx: 6 }) + rect(50, 60, 60, 40, K.BLEU, { rx: 6 }) + "<ellipse cx='140' cy='80' rx='22' ry='12' fill='" + K.ROUGE + "'/>" + rect(160, 74, 60, 8, "#FFB300") + rect(118, 100, 34, 18, K.VERT, { rx: 3 }) + txt(130, 150, "LOST PROPERTY", { s: 12, c: "#fff" }) +
        ["Eyong: « The blue bag is " + V("my", K.ROUGE) + ". »", "Kah: « The cap is " + V("her", K.ROUGE) + "; it is Sali's. »", "Sali: « Yes, it is " + V("mine", K.VERT) + ". »", "Tabi and Ewane: « The ruler is " + V("ours", K.VERT) + ". »"].map(function (t, i) { return rect(260, 18 + i * 44, 360, 34, "#FFF8E1", { rx: 8, st: "#FFE082" }) + txt(274, 40 + i * 44, t, { s: 12, a: "start", w: 500 }); }).join("")),
      legende: "The lost-property box of Form One B and four claim notes; in red the pronouns the teacher underlined.",
      contexte: "<p>After sports, Form One B forgot four things on the field: a <strong>blue bag</strong>, a <strong>red cap</strong>, a <strong>yellow ruler</strong> and a <strong>green pencil case</strong>. The class prefect puts them in a box and asks each owner to write a short note in English. The teacher underlines two notes in red.</p>",
      documents: [{ t: "The annotated corpus", html: "<p>❶ Eyong: « The blue bag is <span style='color:#C62828'><strong>my</strong></span>. » <em>(red)</em><br>❷ Kah: « The cap is <span style='color:#C62828'><strong>her</strong></span>; it is Sali's. » <em>(red)</em><br>❸ Sali: « Yes, it is <strong>mine</strong>. » <em>(green)</em><br>❹ Tabi and Ewane: « The ruler is <strong>ours</strong>. <strong>We</strong> share it. » <em>(green)</em><br>❺ Prefect: « And the pencil case? Is it <strong>yours</strong>, Kah? » — « No, it isn't <strong>mine</strong>. Ask Ebot; maybe it is <strong>his</strong>. »</p>" },
        { t: "Eyong's question", html: "<p>« My bag, mine bag… what is the difference? »</p>" }],
      question: "Why are notes ❶ and ❷ wrong, and how do we say who owns each thing?",
      tache: "Find the difference between personal pronouns, possessive adjectives and possessive pronouns, then correct the notes and give each object to its owner.",
      hypotheses: ["Eyong: « my » and « mine » mean the same thing; we can use either.", "Kah: « her » and « hers » are the same word, one is just shorter.", "The teacher: « my, your, her… » always come before a noun; « mine, yours, hers… » replace the noun and stand alone."]
    },
    parties: [
      { t: "Subject personal pronouns",
        html: def("Subject pronouns", "A subject pronoun replaces the name of the person or thing that does the action: <strong>I, you, he, she, it, we, you, they</strong>.") +
          tableau(["Person", "Singular", "Plural"], [["1st", "I", "we"], ["2nd", "you", "you"], ["3rd", "he (boy), she (girl), it (thing, animal)", "they"]]) +
          formule("Tabi and Ewane share the ruler → They share the ruler · Tabi and I → we") +
          ex("Note ❹", "« Tabi and Ewane: … <strong>We</strong> share it. » Tabi and Ewane speak about themselves: <strong>we</strong>. The prefect speaks about them: <strong>they</strong> share it. The ruler is a thing: <strong>it</strong>.") +
          watch("<strong>I</strong> is always a capital letter, even in the middle of a sentence."),
        planches: [A.pl3("What is in the box?", "Turn the box, then take the objects out: the blue bag, the red cap, the yellow ruler and the green pencil case. Each object has one owner.",
          { h: 300, rx: -26, ry: 22, echelle: 1.35, dy: 10, alt: "A box in relief from which four coloured objects can be lifted", eclate: "Take the objects out", objets: boite3D(),
            etiquettes: [{ p: [-60, 105, 0], t: "blue bag: Eyong's", cote: "g", ec: [-110, 60, 0] }, { p: [10, 86, -20], t: "red cap: Sali's", cote: "g", ec: [0, 90, -40] }, { p: [60, 73, 20], t: "yellow ruler: Tabi and Ewane's", cote: "d", ec: [130, 50, 40] }, { p: [20, 82, 30], t: "green pencil case: Ebot's?", cote: "d", ec: [40, 70, 110] }] })],
        fil: { html: "<p>Subject pronouns replace the person who acts: « We share it », « They share it ». But notes ❶ and ❷ are about owners, not about who acts: we need another kind of word. Eyong's « my » is a possessive word, but used in the wrong place.</p>", verdicts: [[0, "precisee", "« my » and « mine » both show the owner, but they are not used in the same place."]] },
        retenir: "Subject pronouns: I, you, he, she, it, we, you, they." },
      { t: "Possessive adjectives and possessive pronouns",
        html: def("Possessive adjective", "It comes <strong>before a noun</strong>: <strong>my</strong> bag, <strong>your</strong> cap, <strong>his</strong> pencil case, <strong>her</strong> cap, <strong>our</strong> ruler, <strong>their</strong> ruler.") +
          def("Possessive pronoun", "It <strong>replaces</strong> « possessive adjective + noun » and stands <strong>alone</strong>: <strong>mine, yours, his, hers, ours, yours, theirs</strong>.") +
          formule("my bag = mine · your cap = yours · her cap = hers · our ruler = ours · their ruler = theirs") +
          tableau(["Subject", "Possessive adjective (+ noun)", "Possessive pronoun (alone)"], [["I", "my bag", "mine"], ["you", "your cap", "yours"], ["he", "his pencil case", "his"], ["she", "her cap", "hers"], ["we", "our ruler", "ours"], ["they", "their ruler", "theirs"]]) +
          watch("Never put an apostrophe in a possessive pronoun: <em>hers, ours, yours, theirs</em>, not <em>her's</em> or <em>your's</em>."),
        planches: [A.pl2("Before a noun, or alone?", "The possessive adjective needs a noun after it; the possessive pronoun stands alone and replaces the adjective and the noun.", 640, 200, "Two rows: my bag becomes mine; her cap becomes hers",
          (function () {
            var s = txt(160, 26, "possessive adjective + noun", { s: 12, c: K.BLEU }) + txt(500, 26, "possessive pronoun (alone)", { s: 12, c: K.VERT });
            [["my", "bag", "mine"], ["her", "cap", "hers"], ["our", "ruler", "ours"]].forEach(function (l, i) { var y = 44 + i * 50; s += rect(60, y, 90, 36, "#E3F2FD", { rx: 8 }) + txt(105, y + 24, l[0], { s: 15, c: K.BLEU }) + rect(156, y, 110, 36, "#ECEFF1", { rx: 8 }) + txt(211, y + 24, l[1], { s: 14, c: K.GRIS }) + A.fleche(280, y + 18, 420, y + 18, K.GRIS) + rect(440, y, 120, 36, "#E8F5E9", { rx: 8 }) + txt(500, y + 24, l[2], { s: 15, c: K.VERT }); });
            return s;
          })())],
        fil: { html: "<p>In ❶, « my » has no noun after it: « The blue bag is my » is incomplete. Eyong must write « The blue bag is <strong>mine</strong> » (or « It is <strong>my</strong> bag »). In ❷, « her » needs a noun too: « The cap is <strong>hers</strong> ». « her » and « hers » are two different words with two different places.</p>", verdicts: [[1, "rejetee", "« her » needs a noun (her cap); « hers » stands alone (it is hers)."]] },
        retenir: "my + noun · mine alone; her + noun · hers alone." },
      { t: "Avoiding repetition",
        html: methode("Choose the right word", ["Who does the action? → subject pronoun (I, he, they…);", "Is there a noun just after? → possessive adjective (my, her, their…);", "Is the word alone, at the end? → possessive pronoun (mine, hers, theirs…)."]) +
          ex("The notes corrected", "❶ « The blue bag is <strong>mine</strong>. » ❷ « The cap is <strong>hers</strong>; it is Sali's. » ❺ « Maybe it is <strong>his</strong> »: <strong>his</strong> is both adjective (his pencil case) and pronoun (it is his).") +
          formule("Whose is it? → It is mine / yours / his / hers / ours / theirs · It is Sali's (name + 's)") +
          tip("Pronouns save repetition: « Is this Kah's cap? — No, it isn't Kah's cap, it is Sali's cap » → « No, it isn't <strong>hers</strong>, it is Sali's »."),
        planches: [A.pl2("Who owns what?", "Each object goes back to its owner, with the possessive pronoun that replaces « possessive adjective + noun ».", 640, 190, "Four objects linked to their owners with possessive pronouns",
          (function () {
            var s = "", L = [["blue bag", K.BLEU, "Eyong", "It is mine. (Eyong)"], ["red cap", K.ROUGE, "Sali", "It is hers."], ["yellow ruler", "#FFB300", "Tabi + Ewane", "It is theirs."], ["green pencil case", K.VERT, "Ebot", "It is his."]];
            L.forEach(function (l, i) { var y = 14 + i * 44; s += rect(30, y, 34, 30, l[1], { rx: 6 }) + txt(78, y + 20, l[0], { s: 12.5, a: "start" }) + A.fleche(230, y + 15, 290, y + 15, K.GRIS) + txt(300, y + 20, l[2], { s: 12.5, a: "start", c: K.GRIS }) + rect(430, y, 190, 30, "#E8F5E9", { rx: 8 }) + txt(525, y + 20, l[3], { s: 12.5, c: K.VERT }); });
            return s;
          })())],
        fil: { html: "<p>Each word has its place: a subject pronoun before the verb, a possessive adjective before a noun, a possessive pronoun alone. The teacher was right, and every object can now go back to its owner.</p>", verdicts: [[2, "validee", "Adjective before a noun (my, her); pronoun alone (mine, hers)."]] },
        retenir: "Subject pronoun, possessive adjective + noun, or possessive pronoun alone." }
    ],
    denouement: {
      titre: "« The blue bag is mine. The cap is hers. »",
      etapes: ["Subject pronouns say who acts: we, they, it (clue 1).", "« my, her » need a noun; « mine, hers » stand alone (clue 2).", "Each object goes back to its owner: mine, hers, theirs, his (clue 3)."],
      formules: [F("Note ❶", "my bag → mine", "The blue bag is mine."), F("Note ❷", "her cap → hers", "The cap is hers."), F("The ruler", "their ruler → theirs", "It is theirs."), F("The pencil case", "his pencil case → his", "It is his.")],
      reponse: "<p>« my » and « mine » are not interchangeable, nor « her » and « hers ». The possessive adjective (<strong>my, your, his, her, our, their</strong>) always comes before a noun; the possessive pronoun (<strong>mine, yours, his, hers, ours, theirs</strong>) replaces that adjective and the noun and stands alone. So Eyong writes « The blue bag is <strong>mine</strong> » and Kah « The cap is <strong>hers</strong> ». The ruler is <strong>theirs</strong> (Tabi and Ewane's) and the pencil case is probably <strong>his</strong> (Ebot's).</p>",
      transfert: "<p>Complete: « Is this your pen? — No, it isn't ___. It is Paul's: it is ___. And these books? They are Ama's and Fon's: they are ___. » <em>(mine; his; theirs.)</em></p>"
    },
    apc: { situation: "Four pupils claim their lost things with notes in English; two notes are wrong.", tache: "Use the right pronouns to correct the notes and give each object back." },
    revision: ["Subject pronouns: I, you, he, she, it, we, you, they.", "Possessive adjectives + noun: my, your, his, her, its, our, their.", "Possessive pronouns alone: mine, yours, his, hers, ours, theirs.", "No apostrophe in hers, ours, yours, theirs.", "Whose is it? It is mine / Sali's."],
    exo: "<p>Rewrite without repeating the nouns: « This is Ngozi's bag. Ngozi's bag is red. Is this bag your bag? No, it isn't my bag, it is Ngozi's bag. » <em>(This is Ngozi's bag. It is red. Is this bag yours? No, it isn't mine, it is hers.)</em></p>",
    quiz: A.qcm([
      ["« The blue bag is ___. » (Eyong speaks)", "mine", "my", "me", "Alone: possessive pronoun."],
      ["« It is ___ bag. »", "my", "mine", "I", "Before a noun: adjective."],
      ["Sali's cap: « The cap is ___. »", "hers", "her", "she", "Alone: hers."],
      ["Tabi and Ewane (speaking): « ___ share the ruler. »", "We", "They", "Us", "They speak about themselves."],
      ["The ruler of Tabi and Ewane is:", "theirs", "their", "they", "Alone: theirs."],
      ["« his » can be:", "an adjective and a pronoun", "only a pronoun", "only an adjective", "his pencil case / it is his."],
      ["A thing or an animal is replaced by:", "it", "he", "they", "Singular thing: it."],
      ["Which spelling is correct?", "yours", "your's", "yours'", "No apostrophe."],
      ["« Is this your cap? — No, it isn't ___. »", "mine", "my", "I", "Alone at the end."],
      ["« I » is written:", "always with a capital letter", "with a capital only at the start", "in small letters", "Rule for I."]
    ])
  });

  /* ═══════════ 6e ANGLAIS r3 — MAKING NEW ACQUAINTANCES ═══════════ */
  A.poser("6e-en-new-friends", {
    c: "6e", m: "anglais", rang: 3, titre: "Making new acquaintances: words and expressions", duree: 40,
    accroche: "Two pupils, two messages to the same pen friend in Garoua. One gets an answer the next day, the other never. Same content, different words.",
    intro: "The first messages that Bih and Tanyi sent to Hamidou, a pen friend from Garoua, on the class exchange platform, are your corpus and your thread: after each part, a clue helps you choose between three opinions.",
    objectifs: ["ask and answer questions to get to know someone", "show interest and keep a conversation going", "use polite expressions to start and end a message", "write a first message to a new friend"],
    enquete: {
      titre: "Two messages to Hamidou",
      svg: A.svg(640, 200, "Two phone screens with a message each: Tanyi's short message without a reply, Bih's longer message with a reply",
        rect(0, 0, 640, 200, "#F5F7FB") + rect(30, 12, 270, 178, "#263238", { rx: 18 }) + rect(42, 26, 246, 150, "#ECEFF1", { rx: 8 }) + rect(340, 12, 270, 178, "#263238", { rx: 18 }) + rect(352, 26, 246, 150, "#ECEFF1", { rx: 8 }) +
        rect(56, 40, 210, 44, "#DCF8C6", { rx: 10 }) + txt(66, 58, "Tanyi: Give me your name,", { s: 11, a: "start", w: 500 }) + txt(66, 74, "your age, your town.", { s: 11, a: "start", w: 500 }) + txt(165, 150, "seen ✓✓ — no reply", { s: 11, c: K.ROUGE }) +
        rect(366, 40, 220, 60, "#DCF8C6", { rx: 10 }) + txt(376, 58, "Bih: Hi Hamidou! I'm Bih, from", { s: 11, a: "start", w: 500 }) + txt(376, 73, "Buea. Where are you from?", { s: 11, a: "start", w: 500 }) + txt(376, 88, "What do you like doing?", { s: 11, a: "start", w: 500 }) +
        rect(380, 108, 200, 44, "#fff", { rx: 10 }) + txt(390, 126, "Hamidou: Hi Bih! Nice to", { s: 11, a: "start", w: 500 }) + txt(390, 142, "hear from you! I'm from…", { s: 11, a: "start", w: 500 }) + txt(475, 168, "reply the next day", { s: 11, c: K.VERT })),
      legende: "Tanyi's message (left) got no reply; Bih's message (right) got an answer the next day.",
      contexte: "<p>Form One pupils in Buea and Garoua start an English pen-friend exchange. Tanyi and Bih both write a first message to <strong>Hamidou</strong>, from Garoua. Tanyi's message is seen but never answered; Bih receives a friendly answer the next day. The English teacher puts both messages on the board.</p>",
      documents: [{ t: "The annotated corpus", html: "<p><strong>Tanyi:</strong> « Give me your name, your age, your town. » <em>(no greeting, no information about himself, orders instead of questions, no closing)</em></p><p><strong>Bih:</strong> « <strong>Hi</strong> Hamidou! <em>[greeting]</em> <strong>I'm</strong> Bih, from Buea. I'm eleven and I love dancing. <em>[gives information first]</em> <strong>Where are you from?</strong> <strong>What do you like doing?</strong> <em>[questions]</em> <strong>I'd like to</strong> know about Garoua. <strong>Write soon!</strong> <em>[closing]</em> »</p><p><strong>Hamidou's reply:</strong> « Hi Bih! <strong>Nice to hear from you!</strong> I'm from Garoua, near the Benue river. I like football and reading. <strong>Really? Me too</strong>, I love dancing! <strong>What about you</strong>, do you like football? <strong>Bye for now</strong>, Hamidou. »</p>" }],
      question: "Why did Hamidou answer Bih but not Tanyi, although they asked for the same information?",
      tache: "Find the words and expressions that help make new friends, then rewrite Tanyi's message.",
      hypotheses: ["Tanyi: Hamidou did not have time to answer.", "A classmate: Bih's message is better only because it is longer.", "The teacher: Bih greets, gives information about herself, asks real questions, shows interest and closes politely; Tanyi gives orders."]
    },
    parties: [
      { t: "Asking questions to get to know someone",
        html: "<p><strong>Look at the corpus.</strong> 1. Does Tanyi ask questions or give orders? 2. Which questions does Bih ask? 3. What does Bih say about herself before asking?</p>" +
          def("Getting-to-know-you questions", "To get to know someone, we ask questions that begin with a question word: <strong>What</strong> is your name? <strong>How old</strong> are you? <strong>Where</strong> are you from? <strong>What</strong> do you like doing? <strong>Do you</strong> have brothers and sisters?") +
          formule("Question word + be + subject? (Where are you from?) · Question word + do + subject + verb? (What do you like doing?)") +
          tableau(["Order (rude)", "Question (polite)"], [["Give me your name.", "What's your name?"], ["Tell me your age.", "How old are you?"], ["Your town.", "Where are you from?"]]) +
          watch("An order (<em>Give me…, Tell me…</em>) sounds rude to someone you don't know. Ask a question instead."),
        planches: [A.pl3("A bridge of words between Buea and Garoua", "Turn the scene: Bih (blue) in Buea and Hamidou (orange) in Garoua are linked by a bridge of question blocks. Each block is one question or one answer.",
          { h: 290, rx: -28, ry: 20, echelle: 0.92, dy: 20, alt: "Two platforms in relief joined by a bridge of coloured blocks, with a pupil on each platform",
            objets: [{ f: "boite", c: [-200, 10, 0], d: [120, 20, 140], coul: "#81C784", dessus: "#A5D6A7" }, { f: "boite", c: [200, 10, 0], d: [120, 20, 140], coul: "#FFCC80", dessus: "#FFE0B2" }]
              .concat([0, 1, 2, 3, 4].map(function (i) { return { f: "boite", c: [-110 + i * 55, 14 + Math.sin(i / 4 * Math.PI) * 18, 0], d: [48, 12, 50], coul: [K.BLEU, K.VIOLET, K.BLEU, K.VIOLET, K.BLEU][i], dessus: "#9FA8DA" }; }))
              .concat(eleve(-200, 0, K.BLEU).map(function (o) { o.c[1] += 20; return o; }), eleve(200, 0, K.ORANGE).map(function (o) { o.c[1] += 20; return o; })),
            etiquettes: [{ p: [-200, 94, 0], t: "Bih, Buea", cote: "g" }, { p: [200, 94, 0], t: "Hamidou, Garoua", cote: "d" }, { p: [-110, 22, 0], t: "Where are you from?", cote: "g" }, { p: [110, 22, 0], t: "What do you like doing?", cote: "d" }, { p: [0, 40, 0], t: "Me too!", cote: "d" }] })],
        fil: { html: "<p>Hamidou answered Bih the next day, so he had time. But Tanyi's message only gives orders (« Give me… ») and says nothing about Tanyi himself. Bih gives her name, town, age and hobby, then asks real questions.</p>", verdicts: [[0, "rejetee", "Hamidou answered Bih the next day: time was not the problem."]] },
        retenir: "Ask questions, don't give orders; say something about yourself first." },
      { t: "Showing interest and keeping the conversation going",
        html: def("Showing interest", "To make a conversation friendly, react to what the other person says: <strong>Really?</strong> <strong>That's great!</strong> <strong>Me too!</strong> <strong>Me neither.</strong> and send the question back: <strong>What about you?</strong> <strong>And you?</strong>") +
          formule("information + reaction + question back · I love dancing. → Really? Me too! What about you?") +
          ex("Hamidou's reply", "« <strong>Really? Me too</strong>, I love dancing! <strong>What about you</strong>, do you like football? » He reacts, shares, and asks back: the conversation can go on.") +
          tableau(["To agree", "To react", "To ask back"], [["Me too. (I like it too)", "Really? / That's great! / Wow!", "What about you?"], ["Me neither. (I don't like it either)", "That's interesting.", "And you?"]]) +
          tip("A good message is like a ball game: you catch the information, react to it, and throw a question back."),
        planches: [A.pl2("The conversation ball", "Information, reaction, question back: Bih and Hamidou pass the « ball » to each other, so the conversation goes on.", 640, 200, "A zigzag between Bih and Hamidou with information, reaction and question back",
          (function () {
            var s = A.perso(60, 60, "#6D4C41", K.BLEU) + A.perso(580, 60, "#6D4C41", K.ORANGE) + txt(60, 160, "Bih", { s: 12 }) + txt(580, 160, "Hamidou", { s: 12 });
            [["I love dancing.", 120, 40, K.BLEU], ["Really? Me too!", 340, 80, K.ORANGE], ["What about you?", 340, 118, K.ORANGE], ["I like football.", 120, 156, K.BLEU]].forEach(function (b) { s += A.bulle(b[1] + 20, b[2], 170, b[0], b[3]); });
            return s;
          })())],
        fil: { html: "<p>Length alone does not explain Hamidou's answer: a long list of orders would still be rude. What makes Bih's message work is her questions and the friendly tone; Hamidou answers in the same way, with « Really? Me too » and « What about you? ».</p>", verdicts: [[1, "rejetee", "Length is not the key: a long list of orders would still get no answer."]] },
        retenir: "React (Really? Me too!) and ask back (What about you?)." },
      { t: "Starting and ending a first message",
        html: methode("Write a first message to a new friend", ["greet: Hi / Hello + name;", "introduce yourself: I'm… I'm from… I'm eleven… I like…;", "ask two or three questions: Where are you from? What do you like doing?", "say what you would like: I'd like to know about…;", "close: Write soon! / Bye for now! / See you!"]) +
          formule("Greeting + about me + questions + wish + closing") +
          ex("Tanyi's message rewritten", "« <strong>Hello</strong> Hamidou! <strong>I'm</strong> Tanyi, from Buea. I'm twelve and I like football. <strong>How old are you? Where do you live</strong> in Garoua? <strong>Do you like</strong> football too? <strong>I'd like to</strong> visit the North one day. <strong>Write soon!</strong> Tanyi »") +
          watch("Write <em>I'm from Buea</em> (origin) and <em>I live in Buea</em> (home): « from » and « in » are not interchangeable."),
        planches: [A.pl2("The five parts of a first message", "Bih's message follows five steps; Tanyi's only had one, and it was an order.", 640, 200, "A five-step strip: greeting, about me, questions, wish, closing",
          (function () {
            var s = "", L = [["greeting", "Hi Hamidou!", K.GRIS], ["about me", "I'm Bih, from Buea", K.BLEU], ["questions", "Where are you from?", K.VIOLET], ["wish", "I'd like to know…", K.VERT], ["closing", "Write soon!", K.ORANGE]];
            L.forEach(function (l, i) { var x = 14 + i * 125; s += rect(x, 60, 112, 70, l[2], { rx: 12 }) + txt(x + 56, 90, l[0], { s: 13, c: "#fff" }) + txt(x + 56, 112, l[1], { s: 9.5, c: "#fff", w: 500 }); });
            return s + txt(320, 36, "Bih: 5 parts → reply", { s: 13, c: K.VERT }) + txt(320, 168, "Tanyi: 1 order (« Give me… ») → no reply", { s: 13, c: K.ROUGE });
          })())],
        fil: { html: "<p>Bih greets, introduces herself, asks questions, expresses a wish and closes with « Write soon! ». Tanyi gives one order. The teacher was right: the words and expressions of friendship made the difference.</p>", verdicts: [[2, "validee", "Greeting, information about herself, real questions, interest and a polite closing."]] },
        retenir: "Greeting, about me, questions, wish, closing." }
    ],
    denouement: {
      titre: "« Hello Hamidou! I'm Tanyi… Write soon! »",
      etapes: ["Hamidou had time: he answered Bih the next day (clue 1).", "Length is not the key: questions, reactions and « What about you? » keep the conversation going (clue 2).", "A first message has five parts: greeting, about me, questions, wish, closing (clue 3)."],
      formules: [F("Polite question", "Where + are + you + from?", "Where are you from?"), F("Showing interest", "reaction + same", "Really? Me too!"), F("Asking back", "What about + you?", "What about you?"), F("First message", "greeting + about me + questions + wish + closing", "5 parts")],
      reponse: "<p>Hamidou did not ignore Tanyi for lack of time, and Bih's message is not better just because it is longer. Bih <strong>greets</strong> him, <strong>tells him about herself</strong>, asks <strong>real questions</strong> (Where are you from? What do you like doing?), says what she <strong>would like</strong>, and <strong>closes</strong> politely (Write soon!). Tanyi only gives an order (« Give me your name… »), which sounds rude to a stranger. Rewritten with the five parts, his message could start a friendship too.</p>",
      transfert: "<p>A new pupil from Maroua sits next to you. Write a six-line dialogue: greet, introduce yourself, ask two questions, react with « Really? » or « Me too! », ask back with « What about you? », and say goodbye.</p>"
    },
    apc: { situation: "Two pupils write to the same pen friend; only one gets an answer.", tache: "Find the expressions that help make friends and rewrite the message that failed." },
    revision: ["Ask questions (Where are you from?), don't give orders.", "Say something about yourself first.", "React: Really? That's great! Me too! Me neither.", "Ask back: What about you? And you?", "Close: Write soon! Bye for now!"],
    exo: "<p>Write a first message (60 words) to a pen friend in Bamenda, with the five parts: greeting, about you, three questions, a wish, a closing.</p>",
    quiz: A.qcm([
      ["The polite way to ask for someone's town:", "Where are you from?", "Give me your town.", "Your town!", "Question, not order."],
      ["« I like football. » — « ___ ! I play every day. »", "Me too", "Me neither", "Bye for now", "Agreeing with a positive sentence."],
      ["« I don't like rice. » — « ___. »", "Me neither", "Me too", "Really yours", "Agreeing with a negative sentence."],
      ["To send the question back:", "What about you?", "Write soon!", "Good night!", "Keeps the conversation going."],
      ["A good closing for a message:", "Write soon!", "Give me your age.", "How old are you?", "Polite ending."],
      ["« Where are you ___? » — « I'm from Garoua. »", "from", "in", "at", "Origin: from."],
      ["Bih got an answer mainly because:", "she greeted, gave information and asked questions", "her message was longer", "she used capital letters", "Tone and structure."],
      ["« I'd like to know about Garoua » expresses:", "a wish", "an order", "a greeting", "I would like."],
      ["« What do you like ___? »", "doing", "do", "does", "What do you like doing?"],
      ["The first part of a message is:", "a greeting", "the closing", "a question", "Hi / Hello + name."]
    ])
  });

  /* ═══════════ 5e ANGLAIS r1 — MEETING AND INTRODUCING PEOPLE ═══════════ */
  A.poser("5e-en-meeting-people", {
    c: "5e", m: "anglais", rang: 1, titre: "Meeting and introducing people", duree: 40,
    accroche: "Open day at school: « Hey, Principal! This is my dad. » The principal smiles politely, but Fon's father frowns. Same words, wrong person.",
    intro: "The open-day dialogues recorded by the Form Two English club at CETIC Bafoussam are your corpus and your thread: after each part, a clue helps you choose between three opinions.",
    objectifs: ["tell formal from informal situations", "introduce people formally and informally", "answer an introduction in the right register", "choose who to introduce first"],
    enquete: {
      titre: "Open day at school",
      svg: A.svg(640, 200, "Two scenes: on the left, a pupil greets the principal casually; on the right, a pupil introduces her mother formally",
        rect(0, 0, 640, 200, "#F5F7FB") + seg(320, 10, 320, 190, "#CFD8DC", 2) +
        A.perso(70, 70, "#6D4C41", K.BLEU) + A.perso(130, 66, "#6D4C41", "#455A64") + A.perso(250, 60, "#6D4C41", "#37474F") + A.bulle(30, 20, 200, "Hey, Principal! This is my dad.", K.ROUGE) + txt(160, 182, "Fon (informal) ✗", { s: 12, c: K.ROUGE }) +
        A.perso(390, 70, "#6D4C41", K.VIOLET) + A.perso(450, 66, "#6D4C41", "#AD1457") + A.perso(570, 60, "#6D4C41", "#37474F") + A.bulle(340, 20, 290, "Good morning, Sir. May I introduce my mother?", K.VERT) + txt(480, 182, "Ngum (formal) ✓", { s: 12, c: K.VERT })),
      legende: "Two pupils introduce a parent to the principal at the school open day.",
      contexte: "<p>At the school open day, parents visit the classrooms. <strong>Fon</strong> introduces his father to the principal with « Hey, Principal! This is my dad. » <strong>Ngum</strong> introduces her mother with « Good morning, Sir. May I introduce my mother, Mrs Tchoupo? » The English club records both scenes and a third one, between pupils.</p>",
      documents: [{ t: "The annotated corpus", html: "<p>❶ Fon (to the principal): « <span style='color:#C62828'><strong>Hey, Principal!</strong></span> This is my <span style='color:#C62828'><strong>dad</strong></span>. » <em>(red: informal words with an adult in authority)</em><br>❷ Ngum (to the principal): « <strong>Good morning, Sir. May I introduce</strong> my mother, <strong>Mrs</strong> Tchoupo? » — Principal: « <strong>How do you do</strong>, Mrs Tchoupo. <strong>Pleased to meet you.</strong> » <em>(green: formal)</em><br>❸ Ngum (to a classmate): « <strong>Hi</strong> Fon! <strong>This is</strong> my cousin Lum. » — Fon: « <strong>Hi</strong> Lum, <strong>nice to meet you!</strong> » <em>(green: informal, between friends)</em></p>" },
        { t: "The club's question", html: "<p>« Fon used “This is”, like Ngum in ❸. Why is he wrong and Ngum right? »</p>" }],
      question: "Why is Fon's introduction wrong, when Ngum uses the same words with her classmate?",
      tache: "Find the difference between formal and informal introductions and rewrite Fon's introduction.",
      hypotheses: ["Fon: « This is » is correct English, so there is no problem.", "A club member: we should always use formal English, even with friends.", "The teacher: we choose formal words with adults we respect or don't know, and informal words with friends; the situation decides."]
    },
    parties: [
      { t: "Formal or informal?",
        html: "<p><strong>Look at the corpus.</strong> 1. Who are the speakers in ❶, ❷ and ❸? 2. Which words does Ngum use with the principal, and with her classmate? 3. Which words of Fon are « too familiar »?</p>" +
          def("Register", "The <strong>register</strong> is the level of language we choose according to the person and the situation. We use a <strong>formal</strong> register with adults we respect, people in authority and strangers; an <strong>informal</strong> register with friends, classmates and family.") +
          tableau(["Formal", "Informal"], [["Good morning, Sir / Madam.", "Hi! / Hey!"], ["May I introduce…?", "This is…"], ["How do you do? / Pleased to meet you.", "Nice to meet you!"], ["my father, my mother", "my dad, my mum"], ["Mr Fon, Mrs Tchoupo", "Fon, Lum"]]) +
          formule("adult / authority / stranger → formal · friend / classmate / family → informal"),
        planches: [A.pl3("The open-day yard", "Turn the yard: on the platform (left), Ngum introduces her mother to the principal in formal English; near the tree (right), she introduces her cousin to Fon in informal English.",
          { h: 290, rx: -28, ry: 22, echelle: 0.92, dy: 20, alt: "A school yard in relief with a platform and a group of adults on the left and three pupils near a tree on the right",
            objets: [sol(500, 260, "#BCAAA4", "#D7CCC8"), { f: "boite", c: [-140, 10, -20], d: [180, 20, 140], coul: "#90A4AE", dessus: "#B0BEC5" }, { f: "cylindre", c: [160, 0, -80], r: 10, h: 70, n: 10, coul: "#6D4C41" }, { f: "sphere", c: [160, 100, -80], r: 40, coul: "#43A047" }]
              .concat(eleve(-190, -20, "#37474F", 1.25).map(function (o) { o.c[1] += 20; return o; }), eleve(-130, 20, "#AD1457", 1.2).map(function (o) { o.c[1] += 20; return o; }), eleve(-80, -10, K.VIOLET).map(function (o) { o.c[1] += 20; return o; }), eleve(110, 40, K.VIOLET), eleve(160, 60, K.BLEU), eleve(210, 30, K.VERT)),
            etiquettes: [{ p: [-190, 115, -20], t: "the principal", cote: "g" }, { p: [-130, 110, 20], t: "Mrs Tchoupo: formal", cote: "g" }, { p: [160, 72, 60], t: "Fon and Lum: informal", cote: "d" }, { p: [110, 72, 40], t: "Ngum", cote: "d" }] })],
        fil: { html: "<p>« This is » is correct English, and Ngum uses it with her classmate in ❸. But Fon uses « Hey » and « dad » with the principal, an adult in authority: the words are correct, the register is not.</p>", verdicts: [[0, "rejetee", "« This is » is correct, but « Hey, Principal » and « dad » are too familiar for the principal."]] },
        retenir: "Formal with adults in authority and strangers, informal with friends." },
      { t: "Introducing and answering formally",
        html: def("Formal introduction", "To introduce someone formally, use <strong>May I introduce…?</strong> or <strong>Let me introduce…</strong> or <strong>I'd like you to meet…</strong>, with titles: <strong>Mr</strong> (a man), <strong>Mrs</strong> (a married woman), <strong>Miss</strong> (a young or unmarried woman), <strong>Ms</strong> (any woman), <strong>Sir</strong>, <strong>Madam</strong>.") +
          formule("May I introduce + title + name? → How do you do? / Pleased to meet you.") +
          ex("Ngum and the principal", "« Good morning, Sir. <strong>May I introduce</strong> my mother, <strong>Mrs</strong> Tchoupo? » — « <strong>How do you do</strong>, Mrs Tchoupo. <strong>Pleased to meet you.</strong> »") +
          watch("« How do you do? » is not a real question: the answer is « How do you do? » or « Pleased to meet you », not « I'm fine »."),
        planches: [A.pl2("From informal to formal", "The same introduction rises from informal (bottom) to formal (top); the person you speak to decides the step.", 640, 210, "A staircase of three steps from informal to formal introductions",
          (function () {
            var s = "", L = [["Hi! This is my dad.", "friends, classmates", "#FFF8E1", K.ORANGE], ["Hello. This is my father.", "neutral, adults you know", "#E3F2FD", K.BLEU], ["Good morning, Sir. May I introduce my father, Mr Fon?", "principal, visitors, strangers", "#E8F5E9", K.VERT]];
            L.forEach(function (l, i) { var x = 30 + i * 90, y = 150 - i * 55, w = 580 - i * 90; s += rect(x, y, w, 46, l[2], { rx: 8, st: l[3] }) + txt(x + 12, y + 20, l[0], { s: 12.5, a: "start", c: l[3] }) + txt(x + 12, y + 37, l[1], { s: 10.5, a: "start", c: K.GRIS, w: 500 }); });
            return s + txt(600, 22, "more formal ↑", { s: 11, c: K.GRIS, a: "end" });
          })())],
        fil: { html: "<p>In ❸, Ngum says « Hi Fon! This is my cousin Lum » to a classmate, and Fon answers « Nice to meet you! »: formal English (« How do you do, Mr Lum ») would sound strange between friends. Formal English is not always better.</p>", verdicts: [[1, "rejetee", "Between classmates (❸), formal English would sound strange: « Hi! This is… » is right."]] },
        retenir: "Formal: May I introduce Mr / Mrs …? — How do you do? / Pleased to meet you." },
      { t: "Who first? Introducing in the right order",
        html: def("The order of introductions", "Politeness says we introduce the <strong>younger</strong> person to the <strong>older</strong>, and the person of <strong>lower rank</strong> to the person of <strong>higher rank</strong>. We name the older or more important person first.") +
          formule("Name of the more important person + may I introduce + the other person") +
          methode("Introduce people correctly", ["identify who is older or more important;", "greet that person first (Good morning, Sir / Madam);", "choose the register: formal for adults in authority;", "introduce the other person with a title and a short detail (my father, a driver);", "let them answer: How do you do? / Pleased to meet you."]) +
          ex("Fon's introduction rewritten", "« <strong>Good morning, Sir. May I introduce my father, Mr Fon?</strong> He is a mechanic in Bafoussam. » — « How do you do, Mr Fon. Pleased to meet you. »"),
        planches: [A.pl2("Who is introduced to whom?", "The younger or lower-rank person is introduced to the older or higher-rank person, whose name comes first.", 640, 190, "Three arrows showing who is introduced to whom",
          (function () {
            var s = "", L = [["pupil", "principal", "Sir, may I introduce my classmate?"], ["your father", "the principal", "Sir, may I introduce my father, Mr Fon?"], ["your cousin", "your friend", "Fon, this is my cousin Lum."]];
            L.forEach(function (l, i) { var y = 20 + i * 56; s += rect(20, y, 120, 36, "#ECEFF1", { rx: 8 }) + txt(80, y + 23, l[0], { s: 12 }) + A.fleche(146, y + 18, 196, y + 18, K.GRIS) + rect(202, y, 130, 36, "#E3F2FD", { rx: 8 }) + txt(267, y + 23, l[1], { s: 12, c: K.BLEU }) + txt(346, y + 23, l[2], { s: 11.5, a: "start", c: i < 2 ? K.VERT : K.ORANGE }); });
            return s;
          })())],
        fil: { html: "<p>With the principal, Fon must greet him first (« Good morning, Sir »), use the formal phrase (« May I introduce ») and give a title (« my father, Mr Fon »). With his classmates, « Hi! This is… » is perfect. The teacher was right: the situation decides the register.</p>", verdicts: [[2, "validee", "Formal with the principal, informal with friends: the situation decides."]] },
        retenir: "Greet the more important person first, then introduce the other." }
    ],
    denouement: {
      titre: "« Good morning, Sir. May I introduce my father, Mr Fon? »",
      etapes: ["« This is » is correct, but « Hey » and « dad » are too familiar for the principal (clue 1).", "Formal English is not always better: between friends, « Hi! This is… » is right (clue 2).", "Greet the more important person first and introduce the other formally (clue 3)."],
      formules: [F("Formal introduction", "May I introduce + title + name?", "May I introduce my father, Mr Fon?"), F("Formal answer", "How do you do? / Pleased to meet you.", "How do you do, Mr Fon."), F("Informal introduction", "This is + name", "This is my cousin Lum."), F("Order", "more important person first", "Sir, may I introduce…")],
      reponse: "<p>Fon's English is correct, but his <strong>register</strong> is wrong: « Hey, Principal! » and « my dad » are informal words, fine with friends but too familiar with an adult in authority. Ngum uses « This is » with her classmate (informal) and « Good morning, Sir. May I introduce my mother, Mrs Tchoupo? » with the principal (formal). Fon should say: « <strong>Good morning, Sir. May I introduce my father, Mr Fon?</strong> » and the principal will answer « How do you do, Mr Fon. Pleased to meet you. »</p>",
      transfert: "<p>A doctor visits your class for a health talk. Your teacher, Mrs Achu, asks you to introduce the doctor, Dr Ngassa, to your classmates, then to introduce yourself to the doctor. Write both introductions in the right register.</p>"
    },
    apc: { situation: "At the school open day, a pupil introduces his father to the principal in informal English.", tache: "Explain the difference between formal and informal introductions and rewrite his introduction." },
    revision: ["Formal: adults in authority, strangers; informal: friends, family.", "Formal: May I introduce…? Let me introduce… I'd like you to meet…", "Answer: How do you do? / Pleased to meet you.", "Informal: This is… — Nice to meet you!", "Titles: Mr, Mrs, Miss, Ms, Sir, Madam."],
    exo: "<p>Say if each sentence is formal (F) or informal (I), then rewrite the informal ones formally: « Hey Doc! » « May I introduce Mrs Achu? » « This is my mum. » « Pleased to meet you. » <em>(I, F, I, F; Good morning, Doctor. / May I introduce my mother?)</em></p>",
    quiz: A.qcm([
      ["With the principal, you use a register that is:", "formal", "informal", "rude", "Adult in authority."],
      ["A formal way to introduce someone:", "May I introduce…?", "Hey, this is…", "Look, my dad!", "Formal phrase."],
      ["Answer to « How do you do? »:", "How do you do? / Pleased to meet you.", "I'm fine, thanks.", "I do my homework.", "Not a real question."],
      ["Between classmates, you say:", "Hi! This is my cousin.", "May I introduce my cousin, Sir?", "How do you do, Madam?", "Informal."],
      ["The formal word for « dad » is:", "father", "daddy", "pa", "Formal register."],
      ["Title for a married woman:", "Mrs", "Mr", "Sir", "Mrs + name."],
      ["We introduce the younger person to:", "the older person", "the younger person", "nobody", "Order of politeness."],
      ["« Nice to meet you! » is:", "informal and friendly", "very formal", "rude", "Used with friends."],
      ["Fon's mistake was:", "the register", "the grammar of « This is »", "the spelling", "Words too familiar."],
      ["« Let me introduce Mr Ngassa » is:", "formal", "informal", "a question", "Formal phrase."]
    ])
  });
})();
