/* Leçons GRATUITES des classes intermédiaires — 2nde A, partie B (22/12/2026) : allemand, espagnol, italien,
   chinois, arabe, langues nationales. Troisième année de langue vivante 2 : leçons de grammaire et de vocabulaire
   expliquées en français, exemples forgés dans la langue étudiée. Même gabarit que 65-inter-6e.js. */
(function () {
  "use strict";
  function D(t, h) { return "<div class='def'><b>" + t + "</b>" + h + "</div>"; }
  function EX(h, t) { return "<div class='ex'><b>" + (t || "Exemple") + "</b>" + h + "</div>"; }
  function AT(h, t) { return "<div class='attention'><b>" + (t || "Attention") + "</b>" + h + "</div>"; }
  function AS(h, t) { return "<div class='astuce'><b>" + (t || "Astuce") + "</b>" + h + "</div>"; }
  function SV(h) { return "<div class='savais'><b>Le savais-tu ?</b>" + h + "</div>"; }
  function UL(a) { return "<ul><li>" + a.join("</li><li>") + "</li></ul>"; }
  function AR(t) { return "<span lang='ar' dir='rtl'>" + t + "</span>"; }
  function ZH(t) { return "<span lang='zh'>" + t + "</span>"; }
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

  /* ═══════════ ALLEMAND ═══════════ */
  L("2nde-a-de-familienfeste", C, "allemand", 1, "Les rencontres et les événements en famille : vocabulaire et passé composé (Perfekt)", {
    acc: "Letztes Wochenende habe ich die Hochzeit meiner Cousine gefeiert.",
    intro: "Pour raconter une fête de famille (anniversaire, mariage, baptême, retrouvailles), il faut le vocabulaire des événements et le temps du récit oral : le Perfekt, formé de haben ou sein et du participe passé.",
    obj: ["employer le vocabulaire des événements familiaux", "former le Perfekt avec haben ou sein", "raconter un événement familial passé"],
    sit: "Ton correspondant de Munich te demande comment tu as passé les fêtes de fin d'année en famille.",
    tache: "Raconte-lui en six phrases un événement familial récent, au Perfekt.",
    p: [
      ["Le vocabulaire", TB(["Allemand", "Français"], [["die Hochzeit", "le mariage"], ["der Geburtstag", "l'anniversaire"], ["die Taufe", "le baptême"], ["das Familientreffen", "la réunion de famille"], ["die Verwandten", "les parents (famille)"], ["feiern", "fêter"], ["einladen (eingeladen)", "inviter"], ["das Geschenk", "le cadeau"]]),
        "die Hochzeit, der Geburtstag, feiern, einladen."],
      ["Former le Perfekt", "<p><strong>haben / sein</strong> conjugué (2e position) + <strong>participe passé</strong> (à la fin).</p>" +
        TB(["Verbe", "Participe passé", "Règle"], [["feiern", "ge<b>feier</b>t", "faible : ge- + radical + -t"], ["kaufen", "ge<b>kauf</b>t", "faible"], ["essen", "ge<b>gess</b>en", "fort : ge- + radical modifié + -en"], ["kommen", "ge<b>komm</b>en", "fort"], ["einladen", "ein<b>ge</b>laden", "verbe à particule : ge entre la particule et le radical"], ["besuchen", "besucht", "préfixe inséparable : pas de ge-"]]),
        "Auxiliaire en 2e position, participe à la fin."],
      ["haben ou sein ?", UL(["<strong>sein</strong> avec les verbes de déplacement ou de changement d'état : <em>Wir sind nach Bafoussam gefahren.</em> — <em>Das Baby ist geboren.</em> ;", "<strong>haben</strong> avec la plupart des autres verbes : <em>Ich habe viel getanzt.</em>"]) +
        EX("<em>Am Samstag hat meine Schwester geheiratet. Viele Verwandte sind gekommen. Wir haben gegessen, getanzt und gesungen. Ich habe meiner Schwester ein Geschenk gegeben.</em>") +
        AS("Retiens les participes forts par listes : gegessen, getrunken, gesungen, gekommen, gefahren, gegeben."),
        "sein pour le mouvement et le changement d'état."]
    ],
    rev: ["Vocabulaire : Hochzeit, Geburtstag, Taufe, Verwandte, feiern.", "Perfekt : haben/sein + participe passé à la fin.", "Faibles : ge-…-t ; forts : ge-…-en.", "sein avec déplacement et changement d'état."],
    exo: "<p>Mets au Perfekt : 1. Wir feiern den Geburtstag. 2. Mein Onkel kommt aus Douala. 3. Ich lade meine Freunde ein. <em>(haben … gefeiert ; ist … gekommen ; habe … eingeladen)</em></p>",
    q: [
      ["« die Hochzeit » signifie…", "le mariage", "l'anniversaire", "le baptême", "Hochzeit = mariage."],
      ["Le participe passé de « feiern » est…", "gefeiert", "gefeiern", "feierte", "Verbe faible."],
      ["« Wir ___ nach Kribi gefahren. »", "sind", "haben", "werden", "Déplacement : sein."],
      ["Au Perfekt, le participe passé se place…", "à la fin de la phrase", "en 1re position", "juste après le sujet", "Construction en tenaille."]
    ]
  });

  L("2nde-a-de-konflikte-nebensatz", C, "allemand", 2, "Les conflits sociaux : vocabulaire et subordonnées avec weil et dass", {
    acc: "Die Leute streiken, weil die Preise zu hoch sind.",
    intro: "Pour parler des conflits sociaux (grèves, disputes, revendications) et expliquer leurs causes, on utilise un vocabulaire précis et des propositions subordonnées. En allemand, dans la subordonnée, le verbe conjugué va à la fin.",
    obj: ["employer le vocabulaire des conflits sociaux", "construire une subordonnée avec weil et dass", "exprimer une cause et une opinion"],
    sit: "Un texte de ton manuel parle d'une grève des transporteurs. Tu dois en expliquer les causes en allemand.",
    tache: "Explique en quatre phrases les causes d'un conflit social, avec weil et dass.",
    p: [
      ["Le vocabulaire", TB(["Allemand", "Français"], [["der Konflikt, der Streit", "le conflit, la dispute"], ["der Streik / streiken", "la grève / faire grève"], ["die Forderung", "la revendication"], ["der Lohn", "le salaire"], ["die Arbeitslosigkeit", "le chômage"], ["verhandeln", "négocier"], ["die Lösung", "la solution"], ["demonstrieren", "manifester"]]),
        "der Streik, die Forderung, verhandeln, die Lösung."],
      ["La subordonnée : verbe à la fin", "<p>Avec <strong>weil</strong> (parce que) et <strong>dass</strong> (que), le verbe conjugué se place à la <strong>fin</strong> de la subordonnée, qui est séparée par une virgule.</p>" +
        EX("<em>Die Fahrer streiken, <u>weil</u> der Benzinpreis gestiegen <u>ist</u>.</em><br><em>Ich glaube, <u>dass</u> die Regierung verhandeln <u>muss</u>.</em>"),
        "weil / dass + … + verbe conjugué à la fin."],
      ["Exprimer cause et opinion", UL(["cause : <em>weil…</em>, <em>denn…</em> (denn n'envoie pas le verbe à la fin : <em>denn die Löhne sind niedrig</em>) ;", "opinion : <em>Ich denke, dass… / Ich finde, dass… / Meiner Meinung nach…</em>"]) +
        AT("Si la subordonnée vient en premier, la principale commence par le verbe : <em>Weil es regnet, <u>bleibe</u> ich zu Hause.</em>"),
        "denn garde l'ordre normal ; weil envoie le verbe à la fin."]
    ],
    rev: ["Vocabulaire : Streik, Lohn, Forderung, verhandeln, Lösung.", "weil / dass : verbe conjugué à la fin.", "denn : ordre normal.", "Subordonnée en tête : verbe de la principale en premier."],
    exo: "<p>Relie avec weil : 1. Die Lehrer streiken. Die Gehälter sind niedrig. 2. Ich bin müde. Ich habe schlecht geschlafen. <em>(…, weil die Gehälter niedrig sind. ; …, weil ich schlecht geschlafen habe.)</em></p>",
    q: [
      ["« der Streik » signifie…", "la grève", "le salaire", "la solution", "streiken = faire grève."],
      ["Après weil, le verbe conjugué se place…", "à la fin", "en 2e position", "en 1re position", "Règle de la subordonnée."],
      ["Choisis la phrase correcte :", "Ich glaube, dass er recht hat.", "Ich glaube, dass er hat recht.", "Ich glaube, dass hat er recht.", "Verbe à la fin."],
      ["Avec denn, le verbe…", "garde sa place habituelle", "va à la fin", "disparaît", "Conjonction de coordination."]
    ]
  });

  L("2nde-a-de-sport-modalverben", C, "allemand", 6, "Les bienfaits du sport et d'une bonne alimentation : les verbes de modalité", {
    acc: "Man soll Sport treiben, man muss genug Wasser trinken, man darf nicht zu viel Zucker essen.",
    intro: "Pour donner des conseils de santé, exprimer une obligation, une permission ou une interdiction, l'allemand utilise les verbes de modalité : können, müssen, sollen, dürfen, wollen, mögen. Ils sont suivis d'un infinitif placé à la fin.",
    obj: ["employer le vocabulaire du sport et de l'alimentation", "conjuguer les verbes de modalité", "donner des conseils de santé"],
    sit: "Pour la semaine de la santé de ton lycée, tu prépares une affiche en allemand sur les bonnes habitudes.",
    tache: "Rédige six conseils avec des verbes de modalité.",
    p: [
      ["Le vocabulaire", TB(["Allemand", "Français"], [["Sport treiben", "faire du sport"], ["gesund / ungesund", "sain / malsain"], ["das Gemüse, das Obst", "les légumes, les fruits"], ["der Zucker, das Fett", "le sucre, la graisse"], ["sich ernähren", "se nourrir"], ["die Gesundheit", "la santé"], ["abnehmen / zunehmen", "maigrir / grossir"]]),
        "Sport treiben, gesund, Gemüse, Gesundheit."],
      ["Les verbes de modalité", TB(["", "können", "müssen", "sollen", "dürfen", "wollen"], [["ich", "kann", "muss", "soll", "darf", "will"], ["du", "kannst", "musst", "sollst", "darfst", "willst"], ["er/sie/man", "kann", "muss", "soll", "darf", "will"], ["wir", "können", "müssen", "sollen", "dürfen", "wollen"]]) +
        UL(["können : pouvoir (capacité) ; müssen : devoir (nécessité) ; sollen : devoir (conseil, consigne) ;", "dürfen : avoir la permission ; nicht dürfen : interdiction ; wollen : vouloir."]),
        "Modal conjugué + infinitif à la fin."],
      ["Donner des conseils", EX("<em>Man soll jeden Tag Obst essen. Man muss viel Wasser trinken. Du darfst nicht zu spät schlafen. Wir können zusammen joggen.</em>") +
        AT("<em>nicht müssen</em> = ne pas être obligé ; <em>nicht dürfen</em> = être interdit. « Du musst nicht kommen » ≠ « Du darfst nicht kommen ».") +
        AS("« man » = on : très pratique pour des conseils généraux."),
        "nicht müssen ≠ nicht dürfen."]
    ],
    rev: ["Vocabulaire : Sport treiben, gesund, Obst, Gemüse, Gesundheit.", "Modaux : können, müssen, sollen, dürfen, wollen.", "Modal en 2e position, infinitif à la fin.", "nicht müssen (pas obligé) ≠ nicht dürfen (interdit)."],
    exo: "<p>Complète : 1. Man ___ (devoir) viel Wasser trinken. 2. Du ___ (ne pas avoir le droit) rauchen. 3. Wir ___ (pouvoir) Fußball spielen. <em>(muss ; darfst nicht ; können)</em></p>",
    q: [
      ["« Sport treiben » signifie…", "faire du sport", "regarder le sport", "arrêter le sport", "treiben = pratiquer."],
      ["Pour exprimer une interdiction :", "nicht dürfen", "nicht müssen", "wollen", "Pas la permission."],
      ["« ich ___ » (können)", "kann", "könne", "kannst", "Singulier irrégulier."],
      ["Avec un verbe de modalité, l'infinitif se place…", "à la fin", "en 1re position", "juste après le sujet", "Construction en tenaille."]
    ]
  });

  /* ═══════════ ESPAGNOL ═══════════ */
  L("2nde-a-es-familia-ser-estar", C, "espagnol", 1, "Présentation de la famille : ser et estar", {
    acc: "Mi madre es profesora y hoy está cansada.",
    intro: "Pour présenter sa famille, on décrit les personnes, leur caractère, leur métier et leur état. L'espagnol a deux verbes « être » : ser pour ce qui définit, estar pour l'état ou la localisation.",
    obj: ["décrire les membres de sa famille", "choisir entre ser et estar", "rédiger une présentation de sa famille"],
    sit: "Pour un concours d'écriture en espagnol, tu dois présenter ta famille à un lecteur madrilène.",
    tache: "Rédige un paragraphe de huit lignes sur ta famille en employant correctement ser et estar.",
    p: [
      ["Décrire", TB(["Domaine", "Vocabulaire"], [["Physique", "alto/a, bajo/a, delgado/a, gordo/a, moreno/a, rubio/a"], ["Caractère", "simpático/a, trabajador/a, generoso/a, serio/a, alegre"], ["Situation familiale", "casado/a, soltero/a, viudo/a, el hijo mayor, la hija menor"]]),
        "alto, simpático, trabajador, casado."],
      ["Ser et estar", TB(["ser", "estar"], [["identité, nationalité : <em>Soy camerunés.</em>", "état passager : <em>Estoy cansado.</em>"], ["métier : <em>Mi padre es médico.</em>", "localisation : <em>Mi tía está en Yaundé.</em>"], ["caractère, aspect durable : <em>Es alta y simpática.</em>", "résultat d'une action : <em>La puerta está cerrada.</em>"], ["heure, date : <em>Son las ocho.</em>", "gérondif : <em>Está estudiando.</em>"]]),
        "ser = ce qui définit ; estar = état, lieu."],
      ["Conjugaison et changement de sens", TB(["", "ser", "estar"], [["yo", "soy", "estoy"], ["tú", "eres", "estás"], ["él/ella", "es", "está"], ["nosotros", "somos", "estamos"], ["vosotros", "sois", "estáis"], ["ellos", "son", "están"]]) +
        AT("Certains adjectifs changent de sens : <em>es listo</em> (il est intelligent) / <em>está listo</em> (il est prêt) ; <em>es malo</em> (méchant) / <em>está malo</em> (malade).") +
        EX("<em>Mi familia es grande. Mi padre es agricultor; es trabajador y serio. Ahora está en el campo. Mi hermana menor es alegre, pero hoy está triste porque está enferma.</em>"),
        "es listo ≠ está listo."]
    ],
    rev: ["Vocabulaire de la description.", "ser : identité, métier, caractère, heure.", "estar : état, lieu, résultat, gérondif.", "Changement de sens : listo, malo."],
    exo: "<p>Complète avec ser ou estar : 1. Mi abuelo ___ muy generoso. 2. Mis padres ___ en Garua. 3. Hoy (yo) ___ contento. 4. Mi tía ___ enfermera. <em>(es ; están ; estoy ; es)</em></p>",
    q: [
      ["« Mi madre ___ profesora. »", "es", "está", "estoy", "Métier : ser."],
      ["« Mis primos ___ en Duala. »", "están", "son", "es", "Localisation : estar."],
      ["« Estoy cansado » exprime…", "un état passager", "un métier", "une nationalité", "estar = état."],
      ["« Está listo » signifie…", "il est prêt", "il est intelligent", "il est grand", "Changement de sens."]
    ]
  });

  L("2nde-a-es-obligacion", C, "espagnol", 2, "Le rôle des parents et les conflits familiaux : exprimer l'obligation et le conseil", {
    acc: "Los padres tienen que educar a sus hijos; los hijos deben respetar a sus padres.",
    intro: "Pour parler du rôle des parents et des conflits entre générations, on exprime des obligations, des devoirs et des conseils. L'espagnol dispose de plusieurs tournures : tener que, hay que, deber, et le subjonctif après « es necesario que ».",
    obj: ["employer le vocabulaire des relations familiales", "exprimer l'obligation personnelle et impersonnelle", "donner un conseil"],
    sit: "Ton correspondant se plaint : ses parents lui interdisent de sortir le soir et il se dispute souvent avec eux.",
    tache: "Réponds-lui en expliquant le rôle des parents et en lui donnant trois conseils.",
    p: [
      ["Le vocabulaire", TB(["Espagnol", "Français"], [["educar, criar", "éduquer, élever"], ["el conflicto, la pelea", "le conflit, la dispute"], ["discutir", "se disputer, discuter"], ["obedecer, respetar", "obéir, respecter"], ["la confianza", "la confiance"], ["el diálogo", "le dialogue"], ["castigar / el castigo", "punir / la punition"], ["la brecha generacional", "le fossé entre générations"]]),
        "educar, respetar, el diálogo, la confianza."],
      ["Exprimer l'obligation", TB(["Tournure", "Emploi", "Exemple"], [["tener que + infinitif", "obligation personnelle", "Tengo que ayudar a mi madre."], ["hay que + infinitif", "obligation impersonnelle (il faut)", "Hay que respetar a los mayores."], ["deber + infinitif", "devoir moral", "Los padres deben proteger a sus hijos."], ["es necesario que + subjonctif", "nécessité", "Es necesario que hablemos."]]),
        "tener que, hay que, deber."],
      ["Donner un conseil", UL(["<em>Deberías hablar con tus padres.</em> — Tu devrais parler à tes parents. (conditionnel de deber)", "<em>Te aconsejo que tengas paciencia.</em> — Je te conseille d'être patient.", "<em>Es mejor dialogar que pelearse.</em>"]) +
        EX("<em>Tus padres tienen que protegerte, por eso no quieren que salgas de noche. Deberías explicarles tus razones con calma. Hay que dialogar para recuperar la confianza.</em>") +
        AT("« hay que » ne se conjugue pas avec un sujet : on ne dit pas « yo hay que »."),
        "Deberías… / Te aconsejo que…"]
    ],
    rev: ["Vocabulaire : educar, respetar, el diálogo, la confianza.", "tener que (personnel), hay que (impersonnel), deber (moral).", "Conseil : deberías + infinitif ; te aconsejo que + subjonctif."],
    exo: "<p>Traduis : 1. Il faut écouter ses parents. 2. Je dois étudier ce soir. 3. Tu devrais t'excuser. <em>(Hay que escuchar a los padres. Tengo que estudiar esta noche. Deberías pedir perdón.)</em></p>",
    q: [
      ["« Il faut respecter les aînés » :", "Hay que respetar a los mayores.", "Tengo respetar a los mayores.", "Debo que respetar a los mayores.", "Obligation impersonnelle."],
      ["« Tengo que » exprime…", "une obligation personnelle", "un souhait", "une hypothèse", "tener que + infinitif."],
      ["« Deberías hablar con ellos » est…", "un conseil", "un ordre militaire", "un reproche au passé", "Conditionnel de deber."],
      ["« la confianza » signifie…", "la confiance", "la conférence", "la dispute", "Faux ami à éviter : confiance."]
    ]
  });

  L("2nde-a-es-residuos-imperativo", C, "espagnol", 7, "La gestion des ordures et des déchets : l'impératif", {
    acc: "¡No tires basura en la calle! ¡Recicla las botellas!",
    intro: "Pour sensibiliser à la propreté et au tri des déchets, on donne des consignes. En espagnol, c'est le rôle de l'impératif, affirmatif ou négatif, qui se forme différemment selon la personne et la négation.",
    obj: ["employer le vocabulaire des déchets et de l'assainissement", "former l'impératif affirmatif et négatif", "rédiger des consignes de sensibilisation"],
    sit: "Ton club environnement prépare une campagne de propreté au marché du quartier, avec des affiches en espagnol pour la journée des langues.",
    tache: "Rédige six consignes à l'impératif pour l'affiche.",
    p: [
      ["Le vocabulaire", TB(["Espagnol", "Français"], [["la basura, los residuos", "les ordures, les déchets"], ["el cubo / el contenedor", "la poubelle / le conteneur"], ["reciclar, reutilizar", "recycler, réutiliser"], ["tirar", "jeter"], ["la bolsa de plástico", "le sac plastique"], ["el vertedero", "la décharge"], ["contaminar / la contaminación", "polluer / la pollution"], ["limpiar", "nettoyer"]]),
        "la basura, reciclar, tirar, contaminar."],
      ["L'impératif affirmatif", TB(["Personne", "-ar (reciclar)", "-er (recoger)", "-ir (reducir)"], [["tú", "recicla", "recoge", "reduce"], ["usted", "recicle", "recoja", "reduzca"], ["vosotros", "reciclad", "recoged", "reducid"], ["ustedes", "reciclen", "recojan", "reduzcan"]]) +
        "<p>Irréguliers fréquents (tú) : <em>haz, pon, di, ven, ten, sal, ve, sé</em>.</p>",
        "tú = 3e pers. du présent : recicla."],
      ["L'impératif négatif", "<p>Il se forme avec <strong>no + subjonctif présent</strong> à toutes les personnes.</p>" +
        EX("<em>No tires</em> basura. <em>No quemes</em> el plástico. <em>No uséis</em> bolsas de plástico. <em>No contaminen</em> el río.") +
        AT("Les pronoms s'attachent à l'impératif affirmatif mais se placent avant au négatif : <em>¡Recógela!</em> / <em>¡No la tires!</em>"),
        "Négatif : no + subjonctif."]
    ],
    rev: ["Vocabulaire : basura, residuos, reciclar, tirar, contaminación.", "Impératif affirmatif (tú) = 3e pers. du présent.", "Irréguliers : haz, pon, di, ven…", "Négatif : no + subjonctif présent.", "Pronoms : attachés à l'affirmatif, avant au négatif."],
    exo: "<p>Mets à l'impératif négatif (tú) : tirar basura, quemar plástico, ensuciar la calle. <em>(No tires basura. No quemes plástico. No ensucies la calle.)</em></p>",
    q: [
      ["« reciclar » à l'impératif (tú) :", "recicla", "recicles", "reciclad", "3e personne du présent."],
      ["« Ne jette pas » (tú) :", "No tires", "No tira", "No tirar", "no + subjonctif."],
      ["« la basura » signifie…", "les ordures", "la plage", "la base", "Déchets ménagers."],
      ["L'impératif irrégulier de « hacer » (tú) est…", "haz", "hace", "hagas", "Forme irrégulière."]
    ]
  });

  /* ═══════════ ITALIEN ═══════════ */
  L("2nde-a-it-famiglia-possessivi", C, "italien", 1, "Vie familiale : vocabulaire, articles et possessifs", {
    acc: "Mia madre, il mio fratello maggiore, i miei nonni : le possessif italien a ses règles.",
    intro: "Pour comprendre et commenter un texte sur la vie familiale, il faut le vocabulaire de la famille et des tâches domestiques, ainsi que l'emploi des possessifs, qui en italien sont généralement précédés de l'article.",
    obj: ["employer le vocabulaire de la famille et de la maison", "utiliser les possessifs avec ou sans article", "rendre compte d'un texte sur la famille"],
    sit: "Ton manuel propose un texte sur une famille italienne où chacun partage les tâches domestiques.",
    tache: "Compare cette famille à la tienne en cinq phrases.",
    p: [
      ["Le vocabulaire", TB(["Italien", "Français"], [["i genitori", "les parents"], ["il fratello / la sorella", "le frère / la sœur"], ["i nonni", "les grands-parents"], ["lo zio / la zia", "l'oncle / la tante"], ["il cugino / la cugina", "le cousin / la cousine"], ["le faccende domestiche", "les tâches ménagères"], ["cucinare, lavare i piatti, fare la spesa", "cuisiner, faire la vaisselle, faire les courses"]]),
        "i genitori, i nonni, le faccende domestiche."],
      ["Les possessifs", TB(["", "Masc. sg.", "Fém. sg.", "Masc. pl.", "Fém. pl."], [["mon", "il mio", "la mia", "i miei", "le mie"], ["ton", "il tuo", "la tua", "i tuoi", "le tue"], ["son / sa", "il suo", "la sua", "i suoi", "le sue"], ["notre", "il nostro", "la nostra", "i nostri", "le nostre"], ["leur", "il loro", "la loro", "i loro", "le loro"]]),
        "Article + possessif : il mio libro."],
      ["Sans article", UL(["devant un nom de parenté <strong>au singulier, sans adjectif ni suffixe</strong> : <em>mio padre, mia sorella, tuo zio</em> ;", "mais avec article : au pluriel (<em>i miei fratelli</em>), avec un adjectif (<em>il mio fratello maggiore</em>), avec <em>loro</em> (<em>la loro madre</em>), et pour <em>mamma, papà</em> (<em>la mia mamma</em>)."]) +
        EX("<em>Nella mia famiglia, mio padre cucina la domenica, mia madre fa la spesa e i miei fratelli lavano i piatti.</em>"),
        "mio padre (sans article) mais i miei fratelli."]
    ],
    rev: ["Vocabulaire : genitori, nonni, zio, cugino, faccende domestiche.", "Possessif précédé de l'article : il mio, la mia, i miei, le mie.", "Sans article : parenté au singulier sans adjectif.", "Toujours l'article avec loro et au pluriel."],
    exo: "<p>Complète : 1. ___ sorella è medico. 2. ___ cugini abitano a Roma. 3. ___ nonna paterna cucina bene. <em>(Mia ; I miei ; La mia)</em></p>",
    q: [
      ["« mon père » se dit…", "mio padre", "il mio padre", "mia padre", "Parenté au singulier : pas d'article."],
      ["« mes frères » se dit…", "i miei fratelli", "miei fratelli", "le mie fratelli", "Pluriel : article."],
      ["« i nonni » signifie…", "les grands-parents", "les parents", "les oncles", "nonno = grand-père."],
      ["« leur mère » se dit…", "la loro madre", "loro madre", "la sua madre", "loro garde toujours l'article."]
    ]
  });

  L("2nde-a-it-futuro-progetti", C, "italien", 2, "Émettre des hypothèses et faire des projets : le futur simple", {
    acc: "L'anno prossimo studierò di più e forse andrò in Italia.",
    intro: "Pour parler de ses projets ou faire une supposition, l'italien utilise le futur simple (futuro semplice). Il sert aussi à exprimer une hypothèse sur le présent : « Sarà stanco » = il doit être fatigué.",
    obj: ["conjuguer le futur simple régulier et irrégulier", "exprimer des projets", "formuler une hypothèse"],
    sit: "En classe, chacun doit présenter ses projets pour après le baccalauréat.",
    tache: "Présente tes projets en six phrases au futur et formule une hypothèse.",
    p: [
      ["Le futur régulier", TB(["Personne", "parlare", "prendere", "partire"], [["io", "parl<b>erò</b>", "prend<b>erò</b>", "part<b>irò</b>"], ["tu", "parl<b>erai</b>", "prend<b>erai</b>", "part<b>irai</b>"], ["lui/lei", "parl<b>erà</b>", "prend<b>erà</b>", "part<b>irà</b>"], ["noi", "parl<b>eremo</b>", "prend<b>eremo</b>", "part<b>iremo</b>"], ["voi", "parl<b>erete</b>", "prend<b>erete</b>", "part<b>irete</b>"], ["loro", "parl<b>eranno</b>", "prend<b>eranno</b>", "part<b>iranno</b>"]]) +
        AT("Les verbes en -are prennent -er- au futur : parlare → parlerò (et non « parlarò »)."),
        "Terminaisons : -ò, -ai, -à, -emo, -ete, -anno."],
      ["Les irréguliers", TB(["Infinitif", "Futur (io)"], [["essere", "sarò"], ["avere", "avrò"], ["andare", "andrò"], ["fare", "farò"], ["venire", "verrò"], ["vedere", "vedrò"], ["potere / dovere", "potrò / dovrò"], ["volere", "vorrò"]]),
        "sarò, avrò, andrò, farò, verrò."],
      ["Projets et hypothèses", UL(["projets : <em>Dopo la maturità, studierò medicina. Farò un viaggio.</em> ;", "hypothèse sur le présent : <em>Dov'è Marco? — Sarà a casa.</em> (il doit être chez lui) ;", "phrase conditionnelle réelle : <em>Se studierò, avrò buoni voti.</em>"]) +
        AS("Expressions utiles : l'anno prossimo, fra due anni, un giorno, forse, probabilmente."),
        "Futur = projet ou supposition."]
    ],
    rev: ["Futur : -ò, -ai, -à, -emo, -ete, -anno.", "-are → -erò.", "Irréguliers : sarò, avrò, andrò, farò, verrò, potrò.", "Futur de supposition : Sarà a casa."],
    exo: "<p>Mets au futur : 1. Io (essere) ingegnere. 2. Noi (andare) a Roma. 3. Tu (fare) i compiti. 4. Loro (venire) domani. <em>(sarò ; andremo ; farai ; verranno)</em></p>",
    q: [
      ["Le futur de « parlare » (io) est…", "parlerò", "parlarò", "parlavo", "-are → -erò."],
      ["Le futur de « essere » (io) est…", "sarò", "essrò", "ero", "Irrégulier."],
      ["« Sarà stanco » peut signifier…", "il doit être fatigué", "il était fatigué", "il n'est pas fatigué", "Futur de supposition."],
      ["« noi andremo » signifie…", "nous irons", "nous allions", "nous allons", "Futur d'andare."]
    ]
  });

  L("2nde-a-it-presente-irregolari", C, "italien", 3, "Révision du présent de l'indicatif et des verbes irréguliers fréquents", {
    acc: "Sono, ho, vado, vengo, faccio, sto : six verbes à connaître par cœur.",
    intro: "Le présent de l'indicatif est le temps le plus utilisé. Les verbes réguliers suivent trois modèles (-are, -ere, -ire), mais les verbes les plus fréquents (essere, avere, andare, venire, fare, stare) sont irréguliers.",
    obj: ["conjuguer les trois groupes réguliers au présent", "conjuguer les irréguliers fréquents", "les employer pour décrire son quotidien"],
    sit: "Ton correspondant italien te demande de décrire une journée type dans ta famille.",
    tache: "Décris ta journée en huit phrases au présent.",
    p: [
      ["Les réguliers", TB(["Personne", "parlare", "prendere", "dormire", "finire (-isc-)"], [["io", "parlo", "prendo", "dormo", "fin<b>isc</b>o"], ["tu", "parli", "prendi", "dormi", "fin<b>isc</b>i"], ["lui/lei", "parla", "prende", "dorme", "fin<b>isc</b>e"], ["noi", "parliamo", "prendiamo", "dormiamo", "finiamo"], ["voi", "parlate", "prendete", "dormite", "finite"], ["loro", "parlano", "prendono", "dormono", "fin<b>isc</b>ono"]]) +
        AS("Certains verbes en -ire prennent -isc- : capire, finire, preferire, pulire."),
        "-o, -i, -a/-e, -iamo, -ate/-ete/-ite, -ano/-ono."],
      ["Les irréguliers fréquents", TB(["", "essere", "avere", "andare", "venire", "fare", "stare"], [["io", "sono", "ho", "vado", "vengo", "faccio", "sto"], ["tu", "sei", "hai", "vai", "vieni", "fai", "stai"], ["lui/lei", "è", "ha", "va", "viene", "fa", "sta"], ["noi", "siamo", "abbiamo", "andiamo", "veniamo", "facciamo", "stiamo"], ["voi", "siete", "avete", "andate", "venite", "fate", "state"], ["loro", "sono", "hanno", "vanno", "vengono", "fanno", "stanno"]]),
        "sono, ho, vado, vengo, faccio, sto."],
      ["Décrire son quotidien", EX("<em>La mattina mi sveglio alle sei. Faccio colazione con la mia famiglia, poi vado a scuola a piedi. Il pomeriggio studio e aiuto mia madre. La sera stiamo insieme e guardiamo la televisione.</em>") +
        AT("Le h de <em>ho, hai, ha, hanno</em> est muet mais obligatoire : il distingue <em>ho</em> (j'ai) de <em>o</em> (ou) et <em>ha</em> (il a) de <em>a</em> (à)."),
        "ha (il a) ≠ a (à)."]
    ],
    rev: ["Réguliers : -are, -ere, -ire (+ -isc-).", "essere : sono, sei, è, siamo, siete, sono.", "avere : ho, hai, ha, abbiamo, avete, hanno.", "andare, venire, fare, stare.", "h muet de ho/ha/hanno."],
    exo: "<p>Conjugue : 1. Noi (andare) al mercato. 2. Loro (fare) i compiti. 3. Tu (venire) con me? 4. Io (capire) bene. <em>(andiamo ; fanno ; vieni ; capisco)</em></p>",
    q: [
      ["« io » + fare =", "faccio", "fao", "faco", "Irrégulier."],
      ["« loro » + andare =", "vanno", "andano", "vano", "Irrégulier."],
      ["« lui ___ due fratelli » (avere)", "ha", "a", "è", "h muet."],
      ["« io » + capire =", "capisco", "capo", "capio", "Verbe en -isc-."]
    ]
  });

  /* ═══════════ CHINOIS ═══════════ */
  L("2nde-a-zh-pengyou-jianmian", C, "chinois", 1, "Vocabulaire de la rencontre entre amis", {
    acc: ZH("好久不见！你最近怎么样？") + " — Ça fait longtemps ! Comment vas-tu ces temps-ci ?",
    intro: "Retrouver un ami, prendre de ses nouvelles, proposer une sortie : la rencontre entre amis mobilise un vocabulaire courant et quelques structures simples, utiles pour comprendre un dialogue ou un texte.",
    obj: ["employer le vocabulaire de la rencontre entre amis", "prendre des nouvelles et répondre", "proposer une activité"],
    sit: "Tu retrouves au marché Mokolo un ami chinois que tu n'as pas vu depuis les vacances.",
    tache: "Joue le dialogue : salutations, nouvelles, proposition de sortie.",
    p: [
      ["Le vocabulaire", TB(["Caractères", "Pinyin", "Sens"], [[ZH("朋友"), "péngyou", "ami"], [ZH("见面"), "jiànmiàn", "se rencontrer"], [ZH("好久不见"), "hǎojiǔ bú jiàn", "ça fait longtemps"], [ZH("最近"), "zuìjìn", "ces derniers temps"], [ZH("怎么样"), "zěnmeyàng", "comment (ça va) ?"], [ZH("忙"), "máng", "occupé"], [ZH("一起"), "yìqǐ", "ensemble"], [ZH("周末"), "zhōumò", "week-end"]]),
        "朋友 ami, 见面 se rencontrer, 一起 ensemble."],
      ["Prendre des nouvelles", UL([ZH("你最近怎么样？") + " — Comment vas-tu ces temps-ci ?", ZH("我很好，谢谢。你呢？") + " — Je vais très bien, merci. Et toi ?", ZH("我最近很忙。") + " — Je suis très occupé ces temps-ci.", ZH("还可以。") + " hái kěyǐ — Ça va, pas mal."]),
        "你最近怎么样？— 我很好，你呢？"],
      ["Proposer une activité", "<p>Pour proposer, on ajoute la particule <strong>" + ZH("吧") + "</strong> ba en fin de phrase.</p>" +
        EX(ZH("A：周末我们一起去看电影吧！") + "<br>" + ZH("B：好啊！几点见面？") + "<br>" + ZH("A：下午三点，在学校门口见。") + "<br><em>Ce week-end, allons voir un film ensemble ! — D'accord ! On se voit à quelle heure ? — À 15 h, devant l'école.</em>") +
        AS(ZH("一起") + " se place avant le verbe : " + ZH("我们一起去") + " (nous allons ensemble)."),
        "Phrase + 吧 = proposition."]
    ],
    rev: ["朋友, 见面, 好久不见, 最近, 怎么样, 忙, 一起, 周末.", "Nouvelles : 你最近怎么样？ — 我很好，你呢？", "Proposer : … 吧 ； 一起 avant le verbe."],
    exo: "<p>Écris en pinyin un dialogue de six répliques entre deux amis qui se retrouvent et organisent une sortie.</p>",
    q: [
      [ZH("朋友") + " signifie…", "ami", "professeur", "famille", "péngyou."],
      [ZH("好久不见") + " signifie…", "ça fait longtemps", "à demain", "bon appétit", "On ne s'est pas vus depuis longtemps."],
      ["La particule pour faire une proposition est…", ZH("吧"), ZH("吗"), ZH("的"), "ba = suggestion."],
      [ZH("一起") + " se place…", "avant le verbe", "en fin de phrase", "avant le sujet", "我们一起去."]
    ]
  });

  L("2nde-a-zh-qingwen-shijian", C, "chinois", 2, "请问, les adjectifs qualificatifs et l'expression du temps", {
    acc: ZH("请问，现在几点？") + " — Excusez-moi, quelle heure est-il ?",
    intro: "Pour demander poliment, on commence par 请问. Pour décrire, l'adjectif chinois se comporte comme un verbe et s'emploie souvent avec 很. Enfin, l'heure et la date suivent un ordre précis : du plus grand au plus petit.",
    obj: ["poser une question polie avec 请问", "employer l'adjectif qualificatif", "dire l'heure et la date"],
    sit: "Un touriste chinois perdu à Yaoundé te demande l'heure et la date du marché artisanal.",
    tache: "Réponds-lui poliment en donnant l'heure et la date.",
    p: [
      [ZH("请问") + " : demander poliment", "<p><strong>" + ZH("请问") + "</strong> qǐngwèn = « puis-je vous demander ? », « excusez-moi ».</p>" +
        UL([ZH("请问，洗手间在哪儿？") + " — Excusez-moi, où sont les toilettes ?", ZH("请问，您贵姓？") + " — Puis-je vous demander votre nom ?"]),
        "请问 + question = politesse."],
      ["L'adjectif qualificatif", UL(["adjectif attribut : sujet + <strong>" + ZH("很") + "</strong> + adjectif, sans 是 : " + ZH("她很漂亮") + " (elle est belle) ;", "adjectif épithète : adjectif + <strong>" + ZH("的") + "</strong> + nom : " + ZH("漂亮的花") + " (de belles fleurs) ; avec un adjectif d'une syllabe, 的 est souvent omis : " + ZH("好朋友") + " ;", "négation : " + ZH("不") + " + adjectif : " + ZH("不忙") + " (pas occupé)."]) +
        AT("On ne dit pas « 她是漂亮 » : l'adjectif n'a pas besoin de 是."),
        "Sujet + 很 + adjectif ; adjectif + 的 + nom."],
      ["L'heure et la date", TB(["Expression", "Exemple"], [["heure : 点 diǎn", ZH("八点") + " 8 h ; " + ZH("八点半") + " 8 h 30 ; " + ZH("八点十分") + " 8 h 10"], ["date : 年 / 月 / 日(号)", ZH("2026年12月22日") + " (année, mois, jour)"], ["jour de la semaine : 星期", ZH("星期一") + " lundi … " + ZH("星期天") + " dimanche"], ["question", ZH("现在几点？") + " ; " + ZH("今天几月几号？")]]) +
        AS("Ordre chinois : du plus grand au plus petit — année, mois, jour, moment, heure : " + ZH("明天上午十点") + " (demain à 10 h du matin)."),
        "Année → mois → jour → heure."]
    ],
    rev: ["请问 = excusez-moi, puis-je demander.", "Adjectif attribut : 很 + adjectif, sans 是.", "Adjectif épithète : adjectif + 的 + nom.", "点, 半, 分 ; 年, 月, 日/号 ; 星期.", "Du plus grand au plus petit."],
    exo: "<p>Écris en chinois (ou en pinyin) : Il est 7 h 30. Aujourd'hui, c'est lundi 5 janvier. Mon ami est très gentil. <em>(七点半。今天一月五号星期一。我的朋友很好。)</em></p>",
    q: [
      [ZH("请问") + " sert à…", "poser une question poliment", "dire au revoir", "remercier", "qǐngwèn."],
      ["« Elle est très occupée » :", ZH("她很忙"), ZH("她是忙"), ZH("忙她很"), "很 + adjectif, sans 是."],
      [ZH("八点半") + " signifie…", "8 h 30", "8 h 15", "18 h", "半 = demi."],
      ["En chinois, on écrit la date dans l'ordre…", "année, mois, jour", "jour, mois, année", "mois, jour, année", "Du plus grand au plus petit."]
    ]
  });

  L("2nde-a-zh-auxiliaires-question", C, "chinois", 5, "Les verbes auxiliaires (应该、可以、必须、得) et la question affirmative-négative", {
    acc: ZH("你应该听父母的话。你可不可以帮我？") + " — Tu devrais écouter tes parents. Peux-tu m'aider ?",
    intro: "Pour parler des conflits entre générations, on exprime le devoir, la permission et l'obligation avec des verbes auxiliaires placés avant le verbe principal. On pose aussi des questions en juxtaposant la forme affirmative et la forme négative du verbe.",
    obj: ["employer 应该, 可以, 必须, 得", "construire la question affirmative-négative", "exprimer des devoirs dans un dialogue familial"],
    sit: "Un ami chinois t'explique qu'il se dispute avec ses parents à propos de ses sorties et de ses études.",
    tache: "Donne-lui des conseils avec les verbes auxiliaires et pose-lui deux questions affirmatives-négatives.",
    p: [
      ["Les verbes auxiliaires", TB(["Auxiliaire", "Pinyin", "Sens", "Exemple"], [[ZH("应该"), "yīnggāi", "devoir (conseil, ce qui est juste)", ZH("你应该尊重老人。") + " Tu dois respecter les personnes âgées."], [ZH("可以"), "kěyǐ", "pouvoir (permission)", ZH("我可以出去吗？") + " Puis-je sortir ?"], [ZH("必须"), "bìxū", "devoir absolument (obligation forte)", ZH("学生必须按时上课。") + " Les élèves doivent être à l'heure."], [ZH("得"), "děi", "devoir, falloir (oral)", ZH("我得回家了。") + " Je dois rentrer."]]),
        "Sujet + auxiliaire + verbe."],
      ["La négation", UL(["<strong>" + ZH("不应该") + "</strong> : ne devrait pas ;", "<strong>" + ZH("不可以") + "</strong> : ne pas avoir le droit ;", "la négation de 必须 et de 得 est <strong>" + ZH("不用") + "</strong> búyòng (ne pas être obligé) : " + ZH("你不用来") + "."]) +
        AT("On ne dit pas « 不必须 » pour « pas obligé » : on emploie 不用 ou 不必."),
        "Pas obligé = 不用."],
      ["La question affirmative-négative", "<p>On répète le verbe (ou l'adjectif, ou l'auxiliaire) à la forme affirmative puis négative, <strong>sans 吗</strong>.</p>" +
        EX(ZH("你是不是学生？") + " Es-tu élève ? — " + ZH("你忙不忙？") + " Es-tu occupé ? — " + ZH("我可(以)不可以去？") + " Puis-je y aller ?") +
        AS("Avec 有, la forme négative est 没有 : " + ZH("你有没有时间？") + " (As-tu du temps ?)."),
        "V + 不 + V ? (sans 吗)"]
    ],
    rev: ["应该 (conseil), 可以 (permission), 必须 (obligation forte), 得 (il faut, oral).", "Auxiliaire avant le verbe.", "Pas obligé : 不用.", "Question : V 不 V ?, sans 吗 ; 有没有."],
    exo: "<p>Transforme en question affirmative-négative : 1. 你是中国人吗？ 2. 他忙吗？ 3. 你有哥哥吗？ <em>(你是不是中国人？ 他忙不忙？ 你有没有哥哥？)</em></p>",
    q: [
      ["Pour demander une permission, on utilise…", ZH("可以"), ZH("必须"), ZH("得"), "kěyǐ."],
      ["« Tu n'es pas obligé de venir » :", ZH("你不用来"), ZH("你不必须来"), ZH("你不可以来"), "不用 = pas besoin."],
      ["La question affirmative-négative s'emploie…", "sans 吗", "avec 吗 à la fin", "avec 呢 obligatoire", "On répète le verbe."],
      ["La forme correcte avec 有 est…", ZH("有没有"), ZH("有不有"), ZH("没有有"), "Négation de 有 = 没有."]
    ]
  });

  /* ═══════════ ARABE ═══════════ */
  L("2nde-a-ar-mawloud", C, "arabe", 2, "Un nouveau-né dans la famille : vocabulaire et rédaction guidée", {
    acc: AR("وُلِدَ لَنَا أَخٌ صَغِيرٌ") + " — Un petit frère nous est né.",
    intro: "La naissance d'un enfant est un grand événement familial. Pour en parler en arabe, il faut le vocabulaire de la famille et de la naissance, ainsi que des formules de félicitation.",
    obj: ["employer le vocabulaire de la naissance et de la famille", "utiliser des formules de félicitation", "rédiger un court texte guidé"],
    sit: "Ta tante vient d'accoucher. Ton ami de N'Djamena, arabophone, te demande des nouvelles.",
    tache: "Rédige un message de cinq phrases en arabe pour annoncer la naissance.",
    p: [
      ["Le vocabulaire", TB(["Arabe", "Transcription", "Français"], [[AR("مَوْلُودٌ"), "mawlûd", "nouveau-né"], [AR("طِفْلٌ / طِفْلَةٌ"), "ṭifl / ṭifla", "enfant (garçon / fille)"], [AR("وُلِدَ"), "wulida", "il est né"], [AR("أُمٌّ / أَبٌ"), "umm / ab", "mère / père"], [AR("جَدٌّ / جَدَّةٌ"), "jadd / jadda", "grand-père / grand-mère"], [AR("عَمَّةٌ / خَالَةٌ"), "'amma / khâla", "tante paternelle / maternelle"], [AR("اِسْمٌ"), "ism", "nom, prénom"], [AR("فَرَحٌ"), "faraḥ", "joie"]]),
        "مَوْلُودٌ nouveau-né, وُلِدَ il est né."],
      ["Les formules", UL([AR("مَبْرُوكٌ") + " mabrûk — Félicitations !", AR("أَلْفُ مَبْرُوكٍ") + " alf mabrûk — Mille félicitations !", AR("بَارَكَ اللَّهُ فِيكَ") + " — Que Dieu te bénisse (réponse).", AR("الْحَمْدُ لِلَّهِ") + " — Louange à Dieu (pour exprimer sa joie, sa gratitude)."]),
        "مَبْرُوكٌ = félicitations."],
      ["Rédaction guidée", EX(AR("فِي يَوْمِ الْأَحَدِ وُلِدَ لِخَالَتِي طِفْلٌ جَمِيلٌ. اِسْمُهُ عَلِيٌّ. فَرِحَتِ الْعَائِلَةُ كَثِيرًا. زَارَنَا الْجِيرَانُ وَقَالُوا: مَبْرُوكٌ!") + "<br><em>Dimanche, ma tante maternelle a eu un beau bébé. Il s'appelle Ali. La famille s'est beaucoup réjouie. Les voisins nous ont rendu visite et ont dit : félicitations !</em>", "Modèle") +
        AS("Plan : quand ? qui ? comment s'appelle l'enfant ? réaction de la famille ? visites et félicitations ?") +
        AT("L'arabe distingue la tante paternelle (" + AR("عَمَّةٌ") + ") de la tante maternelle (" + AR("خَالَةٌ") + ")."),
        "Quand, qui, prénom, réaction, félicitations."]
    ],
    rev: ["مَوْلُودٌ, طِفْلٌ, وُلِدَ, جَدٌّ, عَمَّةٌ, خَالَةٌ.", "مَبْرُوكٌ ; بَارَكَ اللَّهُ فِيكَ.", "Plan de rédaction en cinq questions."],
    exo: "<p>Rédige, sur le modèle, un texte de quatre phrases annonçant la naissance d'une petite fille dans ta famille.</p>",
    q: [
      [AR("مَبْرُوكٌ") + " signifie…", "félicitations", "au revoir", "merci", "Formule de félicitation."],
      [AR("خَالَةٌ") + " désigne…", "la tante maternelle", "la tante paternelle", "la grand-mère", "Sœur de la mère."],
      [AR("وُلِدَ") + " signifie…", "il est né", "il a mangé", "il est parti", "Verbe naître au passif."],
      [AR("مَوْلُودٌ") + " signifie…", "nouveau-né", "maison", "école", "De la racine w-l-d."]
    ]
  });

  L("2nde-a-ar-pronoms-adverbes", C, "arabe", 3, "Les pronoms personnels et démonstratifs ; les adverbes de temps et de lieu", {
    acc: AR("هُمْ فِي الْبَيْتِ الْآنَ") + " — Ils sont à la maison maintenant.",
    intro: "La phrase nominale arabe peut se construire avec un pronom ou un démonstratif suivi d'un nom, ou suivi d'un groupe prépositionnel ou d'un adverbe de temps ou de lieu (شبه جملة). Cette leçon complète les pronoms au pluriel et présente les adverbes les plus utiles.",
    obj: ["employer tous les pronoms personnels isolés", "employer les démonstratifs de proximité et d'éloignement", "construire une phrase nominale avec un adverbe de temps ou de lieu"],
    sit: "Tu décris à un visiteur arabophone ta famille et l'endroit où se trouve chacun de ses membres.",
    tache: "Écris cinq phrases nominales avec pronoms, démonstratifs et adverbes.",
    p: [
      ["Les pronoms personnels", TB(["Personne", "Singulier", "Pluriel"], [["1re", AR("أَنَا") + " je", AR("نَحْنُ") + " nous"], ["2e masc.", AR("أَنْتَ") + " tu", AR("أَنْتُمْ") + " vous"], ["2e fém.", AR("أَنْتِ") + " tu", AR("أَنْتُنَّ") + " vous (f.)"], ["3e masc.", AR("هُوَ") + " il", AR("هُمْ") + " ils"], ["3e fém.", AR("هِيَ") + " elle", AR("هُنَّ") + " elles"]]) +
        "<p>Le duel existe aussi : " + AR("أَنْتُمَا") + " (vous deux), " + AR("هُمَا") + " (eux deux).</p>",
        "نَحْنُ, أَنْتُمْ, هُمْ, هُنَّ."],
      ["Les démonstratifs", TB(["", "Proche (ceci)", "Éloigné (cela)"], [["masculin sg.", AR("هَذَا"), AR("ذَلِكَ")], ["féminin sg.", AR("هَذِهِ"), AR("تِلْكَ")], ["pluriel (personnes)", AR("هَؤُلَاءِ"), AR("أُولَئِكَ")]]) +
        EX(AR("هَذَا أَبِي وَتِلْكَ أُمِّي") + " — Voici mon père et voilà ma mère."),
        "هَذَا / ذَلِكَ, هَذِهِ / تِلْكَ."],
      ["Adverbes de temps et de lieu", TB(["Temps", "Lieu"], [[AR("الْآنَ") + " maintenant", AR("هُنَا") + " ici"], [AR("الْيَوْمَ") + " aujourd'hui", AR("هُنَاكَ") + " là-bas"], [AR("غَدًا") + " demain", AR("فَوْقَ") + " au-dessus"], [AR("أَمْسِ") + " hier", AR("تَحْتَ") + " sous"], [AR("صَبَاحًا / مَسَاءً") + " le matin / le soir", AR("أَمَامَ / خَلْفَ") + " devant / derrière"]]) +
        EX(AR("نَحْنُ هُنَا") + " (nous sommes ici) — " + AR("الْكِتَابُ فَوْقَ الطَّاوِلَةِ") + " (le livre est sur la table) — " + AR("أَبِي فِي السُّوقِ الْآنَ") + " (mon père est au marché maintenant).") +
        AT("Après فَوْقَ, تَحْتَ, أَمَامَ, le nom se met au génitif (terminaison -i)."),
        "Pronom/nom + adverbe = phrase nominale."]
    ],
    rev: ["Pronoms : أَنَا، نَحْنُ، أَنْتَ، أَنْتِ، أَنْتُمْ، هُوَ، هِيَ، هُمْ، هُنَّ.", "Démonstratifs : هَذَا/هَذِهِ (proche), ذَلِكَ/تِلْكَ (éloigné), هَؤُلَاءِ.", "Adverbes : الْآنَ، الْيَوْمَ، غَدًا، هُنَا، هُنَاكَ، فَوْقَ، تَحْتَ.", "Nom au génitif après les adverbes de lieu."],
    exo: "<p>Traduis : Nous sommes à l'école aujourd'hui. Celle-là est ma sœur. Ils sont là-bas. <em>(نَحْنُ فِي الْمَدْرَسَةِ الْيَوْمَ. تِلْكَ أُخْتِي. هُمْ هُنَاكَ.)</em></p>",
    q: [
      [AR("نَحْنُ") + " signifie…", "nous", "vous", "ils", "1re personne du pluriel."],
      ["Le démonstratif féminin d'éloignement est…", AR("تِلْكَ"), AR("هَذِهِ"), AR("ذَلِكَ"), "Cela (féminin)."],
      [AR("هُنَاكَ") + " signifie…", "là-bas", "ici", "maintenant", "Adverbe de lieu."],
      [AR("غَدًا") + " signifie…", "demain", "hier", "aujourd'hui", "Adverbe de temps."]
    ]
  });

  L("2nde-a-ar-adjectifs-interrogatifs", C, "arabe", 6, "Les adjectifs qualificatifs et les phrases interrogatives (مَا، مَنْ، أَيْنَ، مَتَى)", {
    acc: AR("مَنْ هَذَا الرَّجُلُ الطَّوِيلُ؟") + " — Qui est cet homme grand ?",
    intro: "En arabe, l'adjectif se place après le nom et s'accorde avec lui en genre, en nombre et en détermination. Pour poser des questions, on utilise des mots interrogatifs en tête de phrase.",
    obj: ["placer et accorder l'adjectif qualificatif", "employer les interrogatifs مَا، مَنْ، أَيْنَ، مَتَى", "poser et répondre à des questions sur la vie quotidienne"],
    sit: "Tu interroges un camarade arabophone sur sa famille, son école et ses habitudes.",
    tache: "Prépare six questions avec des interrogatifs différents et donne les réponses.",
    p: [
      ["L'adjectif qualificatif", "<p>L'adjectif suit le nom et s'accorde en <strong>genre</strong>, <strong>nombre</strong> et <strong>détermination</strong> (avec ou sans الـ).</p>" +
        TB(["Indéterminé", "Déterminé"], [[AR("بَيْتٌ كَبِيرٌ") + " une grande maison", AR("الْبَيْتُ الْكَبِيرُ") + " la grande maison"], [AR("بِنْتٌ ذَكِيَّةٌ") + " une fille intelligente", AR("الْبِنْتُ الذَّكِيَّةُ") + " la fille intelligente"]]) +
        AT("Distingue : " + AR("الْبَيْتُ الْكَبِيرُ") + " (la grande maison, groupe nominal) et " + AR("الْبَيْتُ كَبِيرٌ") + " (la maison est grande, phrase nominale)."),
        "Nom + adjectif accordé (genre, nombre, الـ)."],
      ["Les interrogatifs", TB(["Interrogatif", "Sens", "Exemple"], [[AR("مَا"), "quoi ? (choses)", AR("مَا هَذَا؟") + " Qu'est-ce que c'est ?"], [AR("مَنْ"), "qui ? (personnes)", AR("مَنْ أَنْتَ؟") + " Qui es-tu ?"], [AR("أَيْنَ"), "où ?", AR("أَيْنَ الْمَدْرَسَةُ؟") + " Où est l'école ?"], [AR("مَتَى"), "quand ?", AR("مَتَى تَذْهَبُ إِلَى الْمَدْرَسَةِ؟") + " Quand vas-tu à l'école ?"], [AR("هَلْ"), "est-ce que ? (oui/non)", AR("هَلْ أَنْتَ تِلْمِيذٌ؟")]]),
        "مَا choses, مَنْ personnes, أَيْنَ lieu, مَتَى temps."],
      ["Questions et réponses", EX(AR("— مَنْ هَذِهِ؟ — هَذِهِ أُخْتِي الصَّغِيرَةُ.") + "<br>" + AR("— أَيْنَ أَبُوكَ؟ — أَبِي فِي الْعَمَلِ.") + "<br>" + AR("— مَتَى تَرْجِعُ؟ — أَرْجِعُ مَسَاءً.") + "<br><em>Qui est-ce ? — C'est ma petite sœur. Où est ton père ? — Il est au travail. Quand rentres-tu ? — Je rentre le soir.</em>") +
        AS("Réponds à " + AR("هَلْ") + " par " + AR("نَعَمْ") + " (oui) ou " + AR("لَا") + " (non)."),
        "هَلْ → نَعَمْ / لَا."]
    ],
    rev: ["Adjectif après le nom, accordé en genre, nombre, détermination.", "الْبَيْتُ الْكَبِيرُ ≠ الْبَيْتُ كَبِيرٌ.", "مَا، مَنْ، أَيْنَ، مَتَى، هَلْ.", "Réponse à هَلْ : نَعَمْ / لَا."],
    exo: "<p>Pose la question correspondant au mot souligné : 1. الْكِتَابُ <u>عَلَى الطَّاوِلَةِ</u>. 2. <u>أَحْمَدُ</u> فِي الْفَصْلِ. 3. أَذْهَبُ إِلَى السُّوقِ <u>صَبَاحًا</u>. <em>(أَيْنَ الْكِتَابُ؟ مَنْ فِي الْفَصْلِ؟ مَتَى تَذْهَبُ إِلَى السُّوقِ؟)</em></p>",
    q: [
      ["Pour demander « qui ? », on utilise…", AR("مَنْ"), AR("مَا"), AR("أَيْنَ"), "Personnes."],
      [AR("مَتَى") + " signifie…", "quand ?", "où ?", "quoi ?", "Temps."],
      ["« la fille intelligente » :", AR("الْبِنْتُ الذَّكِيَّةُ"), AR("الْبِنْتُ ذَكِيَّةٌ"), AR("بِنْتٌ الذَّكِيَّةُ"), "Accord de la détermination."],
      ["En arabe, l'adjectif se place…", "après le nom", "avant le nom", "à la fin de la phrase seulement", "Nom + adjectif."]
    ]
  });

  /* ═══════════ LANGUES NATIONALES ═══════════ */
  L("2nde-a-ln-nom-affixes", C, "ln", 1, "Le groupe nominal : le nom (base et affixes)", {
    acc: "Un nom = une base qui porte le sens + des affixes qui le précisent.",
    intro: "Dans les langues camerounaises, et en particulier dans les langues bantoues, le nom est souvent formé d'une base (ou radical) et d'affixes, surtout des préfixes. Le préfixe indique la classe du nom et le nombre (singulier ou pluriel).",
    obj: ["distinguer la base et les affixes d'un nom", "identifier préfixes et suffixes", "repérer la marque du singulier et du pluriel"],
    sit: "En comparant « moto » (personne) et « bato » (personnes) en duala, ton camarade se demande quelle partie du mot change.",
    tache: "Découpe des noms de ta langue en base et affixes.",
    p: [
      ["Base et affixes", D("Base (radical)", "Partie du mot qui porte le sens principal et ne change pas.") + D("Affixe", "Élément ajouté à la base : préfixe (avant), suffixe (après), parfois infixe (à l'intérieur).") +
        EX("Duala : <strong>mo</strong>-to (personne) / <strong>ba</strong>-to (personnes) : la base -to reste, le préfixe mo-/ba- change avec le nombre.", "Exemple"),
        "Base = sens ; affixe = précision (classe, nombre)."],
      ["Le rôle des préfixes", UL(["indiquer la <strong>classe nominale</strong> (personnes, arbres, objets, animaux, abstractions…) ;", "marquer le <strong>nombre</strong> : un préfixe pour le singulier, un autre pour le pluriel ;", "dans certaines langues des Grassfields, le préfixe peut être réduit à une voyelle, une nasale ou un ton."]),
        "Le préfixe marque classe et nombre."],
      ["Les suffixes et la dérivation", "<p>Les suffixes permettent de former de nouveaux mots à partir d'une base : nom d'agent, diminutif, nom d'action, selon les langues.</p>" +
        AS("Méthode : écris le singulier et le pluriel d'un nom l'un sous l'autre ; ce qui ne change pas est la base, ce qui change est l'affixe.") +
        AT("Chaque langue a son propre système : ton enseignant donne les préfixes exacts de la langue étudiée."),
        "Comparer singulier et pluriel pour isoler la base."]
    ],
    rev: ["Nom = base + affixes.", "Préfixe, suffixe, infixe.", "Le préfixe marque la classe et le nombre.", "Méthode : comparer singulier et pluriel."],
    exo: "<p>Donne cinq noms de ta langue au singulier et au pluriel, puis souligne la base et entoure les affixes.</p>",
    q: [
      ["La base d'un nom est…", "la partie qui porte le sens", "la marque du pluriel", "toujours la première syllabe", "Radical."],
      ["Un préfixe se place…", "avant la base", "après la base", "à la fin de la phrase", "Pré- = avant."],
      ["Dans duala moto / bato, ce qui change est…", "le préfixe", "la base", "le ton seulement", "mo- / ba-."],
      ["Dans les langues bantoues, le préfixe indique souvent…", "la classe et le nombre", "le temps du verbe", "la couleur", "Classes nominales."]
    ]
  });

  L("2nde-a-ln-present", C, "ln", 2, "Conjugaison d'un verbe à un temps simple : le présent", {
    acc: "Marque de personne + marque de temps + radical : la formule du verbe conjugué.",
    intro: "Dans les langues camerounaises, le verbe conjugué se compose généralement d'un radical, d'une marque de personne (souvent un pronom ou un préfixe sujet) et d'une marque de temps, qui peut être une particule, un affixe ou un ton.",
    obj: ["identifier les éléments d'un verbe conjugué", "conjuguer un verbe au présent dans la langue étudiée", "repérer le rôle du ton dans la conjugaison"],
    sit: "Tu veux dire « je mange, tu manges, il mange » dans ta langue et tu remarques que seule une petite partie change.",
    tache: "Conjugue un verbe courant au présent à toutes les personnes et explique ce qui change.",
    p: [
      ["Les éléments du verbe conjugué", TB(["Élément", "Rôle"], [["Radical", "porte le sens du verbe (manger, aller…)"], ["Marque de personne", "indique qui fait l'action : pronom sujet ou préfixe sujet"], ["Marque de temps / aspect", "particule, affixe ou ton qui indique le présent, le passé, le futur"], ["Extension (selon les langues)", "suffixe qui modifie le sens : faire faire, faire l'un pour l'autre…"]]),
        "Personne + temps + radical (+ extension)."],
      ["Conjuguer au présent", "<p>Pour conjuguer, on garde le radical et on change la marque de personne à chaque ligne : je, tu, il/elle, nous, vous, ils/elles.</p>" +
        AS("Prépare un tableau à six lignes : à gauche les pronoms de la langue, à droite la forme verbale ; souligne ce qui change.") +
        "<p>Dans de nombreuses langues, le présent exprime aussi une action habituelle ou en cours, parfois distinguées par une particule.</p>",
        "Radical fixe, marque de personne variable."],
      ["Le rôle du ton", "<p>Dans les langues à tons, un simple changement de hauteur peut distinguer le présent d'un autre temps ou d'un autre sens. C'est pourquoi on note les tons à l'écrit.</p>" +
        AT("Un verbe mal tonalisé peut changer de temps ou de sens : écoute attentivement la prononciation de ton enseignant.") +
        SV("Certaines langues camerounaises distinguent plusieurs passés (d'aujourd'hui, d'hier, lointain) là où le français n'en a qu'un ou deux."),
        "Le ton peut marquer le temps."]
    ],
    rev: ["Verbe = radical + marque de personne + marque de temps.", "Au présent, la marque de personne varie.", "Le ton peut distinguer les temps.", "Noter les tons à l'écrit."],
    exo: "<p>Conjugue au présent deux verbes courants de ta langue (manger, aller) à toutes les personnes, avec les tons.</p>",
    q: [
      ["Le radical d'un verbe porte…", "son sens", "la personne", "le nombre", "Partie fixe."],
      ["Ce qui change d'une personne à l'autre est…", "la marque de personne", "le radical", "le sens du verbe", "Je, tu, il…"],
      ["Dans une langue à tons, le ton peut…", "distinguer des temps", "être ignoré", "remplacer le radical", "Hauteur de la voix."],
      ["Une marque de temps peut être…", "une particule, un affixe ou un ton", "seulement une lettre majuscule", "un signe de ponctuation", "Selon les langues."]
    ]
  });

  L("2nde-a-ln-classes-accord", C, "ln", 5, "Les classes nominales et le système de concordance : l'accord", {
    acc: "Dans une langue bantoue, le nom commande l'accord de tous les mots qui l'accompagnent.",
    intro: "Les langues bantoues du Cameroun répartissent leurs noms en classes, chacune marquée par un préfixe. Les mots qui se rapportent au nom (adjectifs, déterminants, verbe) prennent une marque d'accord liée à cette classe : c'est la concordance.",
    obj: ["définir la classe nominale", "expliquer le système de concordance", "réaliser des accords simples dans la langue étudiée"],
    sit: "En traduisant « ce grand arbre est tombé » dans ta langue, tu remarques que plusieurs mots changent de début quand tu passes au pluriel.",
    tache: "Explique ce phénomène à partir de la notion de concordance.",
    p: [
      ["Les classes nominales", D("Classe nominale", "Groupe de noms qui partagent le même préfixe et le même système d'accord.") +
        "<p>Les linguistes numérotent les classes (1, 2, 3…). Les classes vont souvent par paires singulier/pluriel : par exemple, classe 1 (personne au singulier) / classe 2 (personnes au pluriel).</p>",
        "Classe = préfixe + système d'accord."],
      ["La concordance", "<p>Le préfixe de classe du nom se répercute sur les mots qui en dépendent : adjectif, démonstratif, possessif, numéral, et marque sujet du verbe.</p>" +
        EX("Schéma : [préfixe de classe]-nom + [accord]-adjectif + [accord]-démonstratif + [accord sujet]-verbe.<br>Si le nom passe au pluriel, toutes les marques d'accord changent avec lui.", "Principe") +
        SV("Ce système est comparable à l'accord en genre du français, mais avec beaucoup plus de « genres » : certaines langues bantoues en comptent plus de dix."),
        "Le nom impose sa marque à tout le groupe."],
      ["Faire l'accord", UL(["identifier la classe du nom (grâce à son préfixe) ;", "repérer la marque d'accord correspondante (dans le tableau de la langue) ;", "l'appliquer à chaque mot dépendant ;", "vérifier au singulier et au pluriel."]) +
        AT("Dans plusieurs langues des Grassfields, les préfixes sont réduits ou ne se voient que par le ton : l'accord se repère alors surtout dans les déterminants et le verbe."),
        "Identifier la classe, puis accorder chaque mot."]
    ],
    rev: ["Classes nominales : groupes de noms marqués par un préfixe.", "Classes par paires singulier/pluriel.", "Concordance : accord de l'adjectif, du déterminant, du verbe.", "Méthode en quatre étapes."],
    exo: "<p>Dans ta langue, écris au singulier puis au pluriel : « cet enfant est grand ». Souligne toutes les marques d'accord.</p>",
    q: [
      ["Une classe nominale est…", "un groupe de noms qui partagent un préfixe et un accord", "une salle de classe", "une liste de verbes", "Système bantou."],
      ["La concordance, c'est…", "l'accord des mots dépendants avec le nom", "la traduction d'un mot", "l'ordre alphabétique", "Accord de classe."],
      ["Quand le nom passe au pluriel…", "les marques d'accord changent aussi", "rien ne change", "seul le verbe disparaît", "Accord généralisé."],
      ["Les classes vont souvent…", "par paires singulier/pluriel", "par trois", "seules, sans pluriel", "Classe 1 / classe 2."]
    ]
  });
})();
