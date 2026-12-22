/* Leçons GRATUITES des classes intermédiaires — 2nde A, partie C (22/12/2026) : cultures nationales, latin, grec,
   sciences, arts, travail manuel, ESF, orientation. Même gabarit que 65-inter-6e.js. Aucun texte d'auteur. */
(function () {
  "use strict";
  function D(t, h) { return "<div class='def'><b>" + t + "</b>" + h + "</div>"; }
  function EX(h, t) { return "<div class='ex'><b>" + (t || "Exemple") + "</b>" + h + "</div>"; }
  function AT(h, t) { return "<div class='attention'><b>" + (t || "Attention") + "</b>" + h + "</div>"; }
  function AS(h, t) { return "<div class='astuce'><b>" + (t || "Astuce") + "</b>" + h + "</div>"; }
  function SV(h) { return "<div class='savais'><b>Le savais-tu ?</b>" + h + "</div>"; }
  function UL(a) { return "<ul><li>" + a.join("</li><li>") + "</li></ul>"; }
  function GR(t) { return "<span lang='grc'>" + t + "</span>"; }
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

  /* ═══════════ CULTURES NATIONALES ═══════════ */
  L("2nde-a-cultures-naissance-typologie", C, "cultures", 1, "Typologie des pratiques culturelles liées à la naissance", {
    acc: "Avant, pendant et après la naissance : chaque communauté accueille l'enfant à sa manière.",
    intro: "Dans les communautés camerounaises, la naissance n'est pas seulement un événement biologique : c'est l'entrée d'un nouveau membre dans la famille et la communauté. Les pratiques qui l'entourent peuvent être classées selon le moment où elles ont lieu.",
    obj: ["classer les pratiques liées à la naissance", "citer des exemples de chaque type", "identifier les acteurs de ces pratiques"],
    sit: "Lors d'un exposé, ton groupe doit présenter les pratiques liées à la naissance dans ta communauté.",
    tache: "Propose un classement de ces pratiques en trois grandes catégories.",
    p: [
      ["Trois moments", TB(["Type", "Moment", "Exemples de pratiques"], [["Pratiques prénatales", "pendant la grossesse", "interdits alimentaires, protection de la femme enceinte, conseils des aînées"], ["Pratiques de la naissance", "l'accouchement et les premiers jours", "assistance des accoucheuses, traitement du cordon et du placenta, annonce de la naissance"], ["Pratiques postnatales", "les semaines qui suivent", "réclusion de la mère et du bébé, nomination, présentation de l'enfant à la famille, sortie solennelle"]]),
        "Prénatales, de la naissance, postnatales."],
      ["Des naissances particulières", UL(["les <strong>jumeaux</strong> sont considérés dans de nombreuses communautés comme des enfants exceptionnels et font l'objet de rites, de chants et de noms spécifiques ;", "l'enfant né après des jumeaux, ou né dans des circonstances inhabituelles, reçoit souvent un nom particulier ;", "le premier-né peut avoir un statut spécial dans la famille."]),
        "Jumeaux et naissances particulières : rites spécifiques."],
      ["Les acteurs", UL(["la mère et les femmes âgées de la famille ;", "le père et le lignage paternel (ou maternel selon les peuples) ;", "les accoucheuses traditionnelles ;", "le chef de famille ou un notable pour la nomination."]) +
        AT("Les pratiques varient beaucoup d'une communauté à l'autre : enquête auprès de tes aînés pour connaître celles de ta communauté."),
        "Femmes âgées, lignage, accoucheuses, chef de famille."]
    ],
    rev: ["Pratiques prénatales, de la naissance, postnatales.", "Jumeaux : rites spécifiques.", "Acteurs : mère, aînées, lignage, accoucheuses, chef de famille.", "Grande variété selon les communautés."],
    exo: "<p>Interroge un aîné et classe dans un tableau trois pratiques liées à la naissance dans ta communauté selon leur moment.</p>",
    q: [
      ["Un interdit alimentaire pendant la grossesse est une pratique…", "prénatale", "postnatale", "funéraire", "Avant la naissance."],
      ["La nomination de l'enfant est une pratique…", "postnatale", "prénatale", "agricole", "Après la naissance."],
      ["Dans de nombreuses communautés, les jumeaux…", "font l'objet de rites spécifiques", "ne reçoivent pas de nom", "sont ignorés", "Enfants exceptionnels."],
      ["Les pratiques liées à la naissance…", "varient selon les communautés", "sont identiques partout", "ont toutes disparu", "Diversité culturelle."]
    ]
  });

  L("2nde-a-cultures-naissance-description", C, "cultures", 2, "Description des pratiques culturelles liées à la naissance", {
    acc: "Annoncer, nommer, présenter : décrire un rite étape par étape.",
    intro: "Décrire une pratique culturelle, c'est dire précisément ce qui se fait, qui le fait, quand, où, avec quels objets et quelles paroles. Cette leçon donne une méthode de description appliquée aux rites de naissance.",
    obj: ["décrire une pratique liée à la naissance avec méthode", "employer le vocabulaire précis du rite", "rédiger une fiche de description"],
    sit: "Ton grand-père a assisté à la cérémonie de nomination de ta petite cousine. Il te la raconte.",
    tache: "Rédige la fiche de description de cette cérémonie.",
    p: [
      ["La grille de description", TB(["Question", "À préciser"], [["Quoi ?", "le nom de la pratique dans la langue et en français"], ["Quand ?", "combien de jours ou de semaines après la naissance"], ["Où ?", "maison familiale, cour, lieu sacré"], ["Qui ?", "officiant, parents, invités"], ["Comment ?", "étapes, gestes, paroles, chants"], ["Avec quoi ?", "objets, plantes, aliments, boissons"]]),
        "Quoi, quand, où, qui, comment, avec quoi."],
      ["Un exemple de déroulement", "<p>Dans plusieurs communautés, la nomination suit un schéma proche :</p>" +
        UL(["la famille se réunit quelques jours après la naissance ;", "un aîné présente l'enfant aux ancêtres et à la famille ;", "on annonce le nom choisi, souvent celui d'un parent ou d'un ancêtre honoré ;", "des bénédictions et des souhaits sont prononcés ;", "un repas partagé clôt la cérémonie."]) +
        AT("Ce schéma est général : la description doit porter sur la pratique réelle de la communauté étudiée."),
        "Réunion, présentation, nom, bénédictions, repas."],
      ["Le choix du nom", UL(["nom d'un ancêtre ou d'un parent qu'on veut honorer ;", "nom lié aux circonstances (jour, événement, ordre de naissance) ;", "nom exprimant un souhait ou une valeur ;", "aujourd'hui, souvent un nom traditionnel associé à un prénom religieux ou moderne."]) +
        AS("Demande à tes parents le sens de ton nom traditionnel : c'est souvent une petite histoire."),
        "Le nom porte une histoire ou un souhait."]
    ],
    rev: ["Grille : quoi, quand, où, qui, comment, avec quoi.", "Schéma de la nomination.", "Choix du nom : ancêtre, circonstances, souhait.", "Décrire la pratique réelle."],
    exo: "<p>Rédige la fiche de description d'une pratique liée à la naissance dans ta communauté en suivant la grille.</p>",
    q: [
      ["Décrire une pratique, c'est d'abord préciser…", "quoi, quand, où, qui, comment", "son opinion personnelle", "son prix", "Grille de description."],
      ["Le nom d'un enfant peut honorer…", "un ancêtre", "un objet", "une saison seulement", "Transmission familiale."],
      ["La cérémonie de nomination se termine souvent par…", "un repas partagé", "un examen", "un départ en voyage", "Moment de partage."],
      ["Pour décrire une pratique réelle, il faut…", "enquêter auprès des aînés", "l'inventer", "copier un autre peuple", "Source orale."]
    ]
  });

  L("2nde-a-cultures-naissance-portee", C, "cultures", 3, "La portée des pratiques culturelles liées à la naissance", {
    acc: "Pourquoi ces rites ? Pour intégrer, protéger, transmettre.",
    intro: "Les pratiques liées à la naissance ont des fonctions profondes : elles intègrent l'enfant dans la communauté, protègent la mère et le bébé, renforcent les liens familiaux et transmettent des valeurs. Certaines évoluent ou posent question face à la santé moderne.",
    obj: ["dégager la portée sociale, religieuse et éducative des pratiques", "distinguer les pratiques à valoriser et celles à questionner", "argumenter sur la place de ces pratiques aujourd'hui"],
    sit: "Un débat oppose deux camarades : l'un pense que ces rites sont dépassés, l'autre qu'ils sont essentiels.",
    tache: "Présente la portée de ces pratiques et donne ton avis argumenté.",
    p: [
      ["Les fonctions", TB(["Portée", "Explication"], [["Sociale", "l'enfant est reconnu comme membre de la famille et du lignage"], ["Identitaire", "le nom rattache l'enfant à une histoire et à des ancêtres"], ["Religieuse et spirituelle", "bénédictions, protection de l'enfant"], ["Éducative", "transmission de valeurs (solidarité, respect des aînés)"], ["Protectrice", "repos de la mère, soutien des femmes de la famille"]]),
        "Intégrer, identifier, protéger, transmettre."],
      ["Valoriser et questionner", UL(["à valoriser : solidarité autour de la mère, repos après l'accouchement, transmission des noms et de la langue ;", "à questionner : toute pratique qui met en danger la santé de la mère ou du bébé (soins non hygiéniques du cordon, refus de consulter)."]) +
        AT("Les consultations prénatales, l'accouchement assisté et la vaccination protègent la vie ; ils peuvent coexister avec les rites culturels."),
        "Garder ce qui unit, abandonner ce qui met en danger."],
      ["Évolutions", "<p>En ville, les cérémonies se raccourcissent, se combinent avec le baptême religieux ou la fête de naissance, mais la nomination et la présentation à la famille restent vivantes.</p>" +
        SV("L'inscription de l'enfant à l'état civil est obligatoire : c'est l'acte de naissance qui donne son identité légale."),
        "Les pratiques s'adaptent sans disparaître."]
    ],
    rev: ["Portée sociale, identitaire, religieuse, éducative, protectrice.", "Valoriser la solidarité ; questionner ce qui nuit à la santé.", "Coexistence avec la médecine moderne.", "Acte de naissance obligatoire."],
    exo: "<p>Rédige un paragraphe argumenté : « Les rites de naissance ont-ils encore leur place aujourd'hui ? »</p>",
    q: [
      ["La nomination a surtout une portée…", "identitaire", "économique", "sportive", "Rattacher à une histoire."],
      ["Une pratique à questionner :", "un soin non hygiénique du cordon", "le repos de la mère", "la transmission du nom", "Danger pour la santé."],
      ["L'identité légale de l'enfant est donnée par…", "l'acte de naissance", "le repas de fête", "le chant des jumeaux", "État civil."],
      ["En ville, les rites de naissance…", "s'adaptent", "sont tous interdits", "sont identiques à ceux d'autrefois", "Évolution."]
    ]
  });

  /* ═══════════ LATIN ═══════════ */
  L("2nde-a-latin-classes-sociales", C, "latin", 2, "Les classes sociales à Rome", {
    acc: "Patriciens, plébéiens, chevaliers, affranchis, esclaves : une société hiérarchisée.",
    intro: "La société romaine était fortement hiérarchisée. La naissance, la richesse et la liberté déterminaient la place de chacun. Connaître ces classes aide à comprendre les textes latins et leur vocabulaire.",
    obj: ["nommer les classes sociales romaines", "expliquer leurs droits et leurs rôles", "maîtriser le vocabulaire latin correspondant"],
    sit: "Dans une version, tu rencontres les mots patricius, plebs, libertus et servus.",
    tache: "Explique la place de chacun dans la société romaine.",
    p: [
      ["Les citoyens libres", TB(["Classe", "Latin", "Caractéristiques"], [["Patriciens", "patricii", "descendants des vieilles familles ; longtemps seuls magistrats et sénateurs"], ["Sénateurs", "senatores (ordo senatorius)", "aristocratie politique, siège au Sénat"], ["Chevaliers", "equites (ordo equester)", "riches hommes d'affaires, commerçants, publicains"], ["Plébéiens", "plebs, plebeii", "la masse des citoyens : paysans, artisans, boutiquiers"]]),
        "patricii, senatores, equites, plebs."],
      ["Les non-libres et les affranchis", UL(["<strong>servus</strong> : l'esclave, considéré comme un bien (res) appartenant à son maître (dominus) ;", "<strong>libertus</strong> : l'affranchi, ancien esclave libéré (manumissio), qui garde des obligations envers son ancien maître devenu patronus ;", "les enfants d'affranchis deviennent des citoyens à part entière."]),
        "servus, libertus, dominus, patronus."],
      ["Les luttes sociales", "<p>Du Ve au IIIe siècle av. J.-C., les plébéiens luttent pour obtenir l'égalité politique : création des <strong>tribuns de la plèbe</strong>, lois écrites (Loi des Douze Tables), accès aux magistratures.</p>" +
        SV("Le mot « prolétaire » vient de proletarius : le citoyen pauvre qui ne possédait que sa descendance (proles).") +
        AT("Les femmes, même libres, n'avaient pas de droits politiques à Rome."),
        "Tribuns de la plèbe, Douze Tables."]
    ],
    rev: ["patricii, senatores, equites, plebs.", "servus (esclave), libertus (affranchi), dominus, patronus.", "Luttes plébéiennes : tribuns, Douze Tables.", "Pas de droits politiques pour les femmes."],
    exo: "<p>Traduis et commente : <em>Libertus patrono gratias agit.</em> <em>(L'affranchi remercie son patron.)</em></p>",
    q: [
      ["« servus » signifie…", "esclave", "sénateur", "chevalier", "Non-libre."],
      ["Un ancien esclave libéré est un…", "libertus", "patricius", "eques", "Affranchi."],
      ["Les equites étaient surtout…", "des hommes d'affaires riches", "des esclaves", "des prêtres", "Ordre équestre."],
      ["Les plébéiens obtinrent la création…", "des tribuns de la plèbe", "de l'empire", "des jeux olympiques", "Protection de la plèbe."]
    ]
  });

  L("2nde-a-latin-esse-composes", C, "latin", 3, "Esse et ses composés", {
    acc: "sum, es, est… et possum, adsum, absum, prosum.",
    intro: "Le verbe esse (être) est irrégulier et très fréquent. Il sert aussi à former de nombreux composés : adesse (être présent), abesse (être absent), posse (pouvoir), prodesse (être utile).",
    obj: ["conjuguer esse à l'indicatif (infectum et perfectum)", "conjuguer posse et les autres composés", "traduire des phrases avec esse et ses composés"],
    sit: "Dans un texte, tu lis « Miles abest, sed amici adsunt » et « Non possumus ».",
    tache: "Analyse et traduis ces formes.",
    p: [
      ["Esse à l'indicatif", TB(["", "Présent", "Imparfait", "Futur", "Parfait"], [["1re sg.", "sum", "eram", "ero", "fui"], ["2e sg.", "es", "eras", "eris", "fuisti"], ["3e sg.", "est", "erat", "erit", "fuit"], ["1re pl.", "sumus", "eramus", "erimus", "fuimus"], ["2e pl.", "estis", "eratis", "eritis", "fuistis"], ["3e pl.", "sunt", "erant", "erunt", "fuerunt"]]),
        "sum, eram, ero, fui."],
      ["Les composés", TB(["Composé", "Sens", "Présent (1re et 3e sg.)"], [["adsum, adesse", "être présent", "adsum, adest"], ["absum, abesse", "être absent", "absum, abest"], ["desum, deesse", "manquer", "desum, deest"], ["prosum, prodesse", "être utile", "prosum, prodest (prod- devant voyelle)"], ["possum, posse", "pouvoir", "possum, potest"]]),
        "adsum, absum, desum, prosum, possum."],
      ["Possum", "<p><strong>possum</strong> = pot- + sum : <strong>pos-</strong> devant s, <strong>pot-</strong> devant voyelle.</p>" +
        EX("possum, potes, potest, possumus, potestis, possunt — imparfait : poteram ; futur : potero ; parfait : potui.") +
        AT("Le parfait de possum est potui (et non « potfui »). Possum est suivi de l'infinitif : <em>Venire non possum</em> (je ne peux pas venir)."),
        "pos- devant s, pot- devant voyelle ; parfait potui."]
    ],
    rev: ["esse : sum, eram, ero, fui.", "Composés : adesse, abesse, deesse, prodesse, posse.", "possum : pos-/pot- ; parfait potui.", "posse + infinitif."],
    exo: "<p>Traduis : 1. Magister adest. 2. Amici aberant. 3. Laborare non poteramus. 4. Libri nobis prosunt. <em>(Le maître est là ; les amis étaient absents ; nous ne pouvions pas travailler ; les livres nous sont utiles.)</em></p>",
    q: [
      ["L'imparfait de sum (1re sg.) est…", "eram", "ero", "fui", "Infectum passé."],
      ["« abest » signifie…", "il est absent", "il est présent", "il peut", "abesse."],
      ["« potest » signifie…", "il peut", "il est utile", "il manque", "possum."],
      ["Le parfait de possum est…", "potui", "potfui", "possui", "Forme à retenir."]
    ]
  });

  L("2nde-a-latin-conjugaisons-actif", C, "latin", 4, "Les quatre conjugaisons régulières à l'indicatif actif", {
    acc: "Infectum et perfectum : six temps sur deux radicaux.",
    intro: "En latin, l'indicatif actif compte six temps répartis en deux systèmes : l'infectum (présent, imparfait, futur) construit sur le radical du présent, et le perfectum (parfait, plus-que-parfait, futur antérieur) construit sur le radical du parfait, donné par les temps primitifs.",
    obj: ["utiliser les temps primitifs", "conjuguer les six temps de l'indicatif actif", "identifier et traduire une forme verbale"],
    sit: "Tu dois analyser les formes amaverat, legent, audiverunt et monebamus.",
    tache: "Indique pour chaque forme le temps, la personne et la traduction.",
    p: [
      ["Les temps primitifs", TB(["Conjugaison", "Temps primitifs", "Radical du parfait"], [["1re", "amo, amas, amare, amavi, amatum", "amav-"], ["2e", "moneo, mones, monere, monui, monitum", "monu-"], ["3e", "lego, legis, legere, legi, lectum", "leg-"], ["4e", "audio, audis, audire, audivi, auditum", "audiv-"]]),
        "Le 4e temps primitif donne le radical du parfait."],
      ["Le perfectum", TB(["Personne", "Parfait", "Plus-que-parfait", "Futur antérieur"], [["1re sg.", "amav<b>i</b>", "amav<b>eram</b>", "amav<b>ero</b>"], ["2e sg.", "amav<b>isti</b>", "amav<b>eras</b>", "amav<b>eris</b>"], ["3e sg.", "amav<b>it</b>", "amav<b>erat</b>", "amav<b>erit</b>"], ["1re pl.", "amav<b>imus</b>", "amav<b>eramus</b>", "amav<b>erimus</b>"], ["2e pl.", "amav<b>istis</b>", "amav<b>eratis</b>", "amav<b>eritis</b>"], ["3e pl.", "amav<b>erunt</b>", "amav<b>erant</b>", "amav<b>erint</b>"]]) +
        AS("Les terminaisons du perfectum sont les mêmes pour les quatre conjugaisons ; seul le radical change."),
        "Parfait -i, -isti… ; plus-que-parfait -eram ; futur antérieur -ero."],
      ["Analyser une forme", UL(["<em>amaverat</em> : radical du parfait amav- + -erat → plus-que-parfait, 3e sg. : il avait aimé ;", "<em>legent</em> : radical du présent leg- + -ent → futur (3e conj.), 3e pl. : ils liront ;", "<em>audiverunt</em> : parfait, 3e pl. : ils entendirent / ils ont entendu ;", "<em>monebamus</em> : imparfait, 1re pl. : nous avertissions."]) +
        AT("<em>legunt</em> (présent) ≠ <em>legent</em> (futur) ≠ <em>legerunt</em> (parfait)."),
        "Radical + terminaison = temps et personne."]
    ],
    rev: ["Infectum : présent, imparfait, futur (radical du présent).", "Perfectum : parfait, plus-que-parfait, futur antérieur (radical du parfait).", "Temps primitifs : amo, amas, amare, amavi, amatum.", "Terminaisons du perfectum communes."],
    exo: "<p>Conjugue audire au parfait et au plus-que-parfait, puis traduis audiveramus. <em>(nous avions entendu)</em></p>",
    q: [
      ["« amaverat » est au…", "plus-que-parfait", "parfait", "futur", "Suffixe -era-."],
      ["Le radical du parfait de moneo est…", "monu-", "mone-", "monit-", "monui."],
      ["« legent » est au…", "futur", "présent", "parfait", "3e conjugaison : -e-."],
      ["La terminaison du parfait à la 3e pers. du pluriel est…", "-erunt", "-erant", "-erint", "Parfait."]
    ]
  });

  /* ═══════════ GREC ═══════════ */
  L("2nde-a-grec-trois-declinaisons", C, "grec", 1, "Les trois déclinaisons", {
    acc: GR("χώρα, λόγος, φύλαξ") + " : trois modèles pour tous les noms grecs.",
    intro: "Comme le latin, le grec ancien décline ses noms selon leur fonction. Il possède cinq cas (nominatif, vocatif, accusatif, génitif, datif) et trois déclinaisons, reconnaissables au génitif singulier.",
    obj: ["connaître les cinq cas grecs", "décliner un nom de chaque déclinaison", "identifier la déclinaison d'un nom"],
    sit: "Dans une phrase grecque, tu rencontres " + GR("τῷ φύλακι") + " et " + GR("τὰς χώρας") + ".",
    tache: "Identifie le cas, le nombre et la déclinaison de chaque groupe.",
    p: [
      ["Les cinq cas", TB(["Cas", "Fonction"], [["Nominatif", "sujet, attribut"], ["Vocatif", "apostrophe"], ["Accusatif", "COD"], ["Génitif", "complément du nom, origine"], ["Datif", "complément d'attribution, moyen"]]) +
        AS("Le grec n'a pas d'ablatif : ses fonctions sont réparties entre le génitif et le datif."),
        "Nominatif, vocatif, accusatif, génitif, datif."],
      ["Les trois modèles", TB(["Cas", "1re : " + GR("ἡ χώρα"), "2e : " + GR("ὁ λόγος"), "3e : " + GR("ὁ φύλαξ")], [["N. sg.", GR("χώρα"), GR("λόγος"), GR("φύλαξ")], ["V. sg.", GR("χώρα"), GR("λόγε"), GR("φύλαξ")], ["A. sg.", GR("χώραν"), GR("λόγον"), GR("φύλακα")], ["G. sg.", GR("χώρας"), GR("λόγου"), GR("φύλακος")], ["D. sg.", GR("χώρᾳ"), GR("λόγῳ"), GR("φύλακι")], ["N. pl.", GR("χῶραι"), GR("λόγοι"), GR("φύλακες")], ["A. pl.", GR("χώρας"), GR("λόγους"), GR("φύλακας")], ["G. pl.", GR("χωρῶν"), GR("λόγων"), GR("φυλάκων")], ["D. pl.", GR("χώραις"), GR("λόγοις"), GR("φύλαξι(ν)")]]),
        "Génitif : -ας/-ης (1re), -ου (2e), -ος (3e)."],
      ["Reconnaître la déclinaison", UL(["1re déclinaison : surtout féminins en -α ou -η (" + GR("ἡ τιμή, τῆς τιμῆς") + ") ;", "2e déclinaison : masculins en -ος, neutres en -ον (" + GR("τὸ δῶρον") + ") ;", "3e déclinaison : radical consonantique, génitif en -ος (" + GR("ὁ φύλαξ, φύλακος") + ")."]) +
        AT("Au génitif, " + GR("-ος") + " (3e déclinaison) ne doit pas être confondu avec le nominatif " + GR("-ος") + " de la 2e : on apprend toujours le nom avec son génitif et son article."),
        "Apprendre nominatif + génitif + article."]
    ],
    rev: ["5 cas : N, V, A, G, D (pas d'ablatif).", "1re : χώρα ; 2e : λόγος ; 3e : φύλαξ, φύλακος.", "Le génitif singulier indique la déclinaison.", "Apprendre le nom avec génitif et article."],
    exo: "<p>Décline au singulier " + GR("ἡ τιμή") + " et " + GR("τὸ δῶρον") + ".</p>",
    q: [
      ["Le grec ancien compte…", "cinq cas", "six cas", "trois cas", "Pas d'ablatif."],
      ["Le génitif singulier de " + GR("λόγος") + " est…", GR("λόγου"), GR("λόγον"), GR("λόγῳ"), "2e déclinaison."],
      [GR("φύλακι") + " est au…", "datif singulier", "accusatif singulier", "génitif pluriel", "3e déclinaison."],
      ["Les noms en -α/-η sont surtout de la…", "1re déclinaison", "2e déclinaison", "3e déclinaison", "Féminins."]
    ]
  });

  L("2nde-a-grec-professions", C, "grec", 2, "Les professions grecques", {
    acc: "Paysan, médecin, marin, poète : les métiers de la Grèce antique… et leurs héritiers en français.",
    intro: "La société grecque reposait sur l'agriculture, le commerce maritime et l'artisanat. Le vocabulaire des professions est riche, et beaucoup de mots français savants en dérivent.",
    obj: ["connaître le vocabulaire grec des professions", "situer les métiers dans la société grecque", "relier les mots grecs à leurs dérivés français"],
    sit: "Ton camarade se demande pourquoi on dit « pédiatre », « nautique » et « géorgique ».",
    tache: "Explique l'origine grecque de ces mots à partir des noms de métiers.",
    p: [
      ["Le vocabulaire", TB(["Grec", "Sens", "Dérivés français"], [[GR("ὁ γεωργός"), "le paysan", "géorgique"], [GR("ὁ ἰατρός"), "le médecin", "pédiatre, psychiatre"], [GR("ὁ ναύτης"), "le marin", "nautique, astronaute"], [GR("ὁ ἔμπορος"), "le commerçant", "emporium"], [GR("ὁ ποιητής"), "le poète (celui qui fabrique)", "poète, poésie"], [GR("ὁ διδάσκαλος"), "le maître", "didactique"], [GR("ὁ στρατιώτης"), "le soldat", "stratégie"], [GR("ὁ τέκτων"), "le charpentier", "architecte, tectonique"]]),
        "γεωργός, ἰατρός, ναύτης, ποιητής, διδάσκαλος."],
      ["Les métiers dans la société", UL(["l'agriculture (blé, olivier, vigne) occupait la majorité des habitants ;", "le commerce maritime reliait les cités de la Méditerranée ;", "les artisans (potiers, forgerons, charpentiers) travaillaient souvent dans des ateliers près de l'agora ;", "beaucoup de travaux pénibles étaient faits par des esclaves."]),
        "Agriculture, commerce maritime, artisanat."],
      ["Dérivation", EX(GR("ἰατρός") + " (médecin) + " + GR("παῖς, παιδός") + " (enfant) → pédiatre : médecin des enfants.") +
        AS("Pour retrouver un mot grec dans un mot français, cherche les éléments -iatre, naut-, -logie, -graphe, géo-.") +
        SV("Le mot « poète » vient du verbe " + GR("ποιεῖν") + " (faire, fabriquer) : le poète est un artisan des mots."),
        "Les éléments grecs forment des mots savants."]
    ],
    rev: ["γεωργός paysan, ἰατρός médecin, ναύτης marin, ἔμπορος commerçant, ποιητής poète.", "Société : agriculture, commerce, artisanat, esclaves.", "Dérivés : pédiatre, nautique, didactique, stratégie."],
    exo: "<p>Trouve le mot grec et le sens de : psychiatre, astronaute, didacticiel, stratège.</p>",
    q: [
      [GR("ὁ ἰατρός") + " signifie…", "le médecin", "le marin", "le soldat", "D'où -iatre."],
      ["« nautique » vient de…", GR("ναύτης"), GR("γεωργός"), GR("τέκτων"), "Marin."],
      ["Le poète est étymologiquement…", "celui qui fabrique", "celui qui chante", "celui qui voyage", "ποιεῖν = faire."],
      ["« didactique » vient de…", GR("διδάσκαλος"), GR("στρατιώτης"), GR("ἔμπορος"), "Enseigner."]
    ]
  });

  L("2nde-a-grec-eimi", C, "grec", 4, "Le verbe εἰμί à tous les temps et à tous les modes", {
    acc: GR("εἰμί, ἦν, ἔσομαι") + " : le verbe être, pilier de la phrase grecque.",
    intro: "Le verbe " + GR("εἰμί") + " (être) est irrégulier. Il n'a ni aoriste ni parfait propres, mais il se conjugue au présent, à l'imparfait et au futur, et possède un subjonctif, un optatif, un impératif, un infinitif et un participe.",
    obj: ["conjuguer εἰμί à l'indicatif", "connaître ses autres modes", "reconnaître ses formes dans un texte"],
    sit: "Dans une phrase, tu rencontres " + GR("ἦσαν") + ", " + GR("ἔσται") + " et " + GR("ὤν") + ".",
    tache: "Identifie le temps ou le mode de chaque forme et traduis.",
    p: [
      ["L'indicatif", TB(["Personne", "Présent", "Imparfait", "Futur (moyen)"], [["1re sg.", GR("εἰμί"), GR("ἦ / ἦν"), GR("ἔσομαι")], ["2e sg.", GR("εἶ"), GR("ἦσθα"), GR("ἔσῃ / ἔσει")], ["3e sg.", GR("ἐστί(ν)"), GR("ἦν"), GR("ἔσται")], ["1re pl.", GR("ἐσμέν"), GR("ἦμεν"), GR("ἐσόμεθα")], ["2e pl.", GR("ἐστέ"), GR("ἦτε"), GR("ἔσεσθε")], ["3e pl.", GR("εἰσί(ν)"), GR("ἦσαν"), GR("ἔσονται")]]) +
        AT("Le futur de " + GR("εἰμί") + " a des terminaisons moyennes : " + GR("ἔσομαι") + " = je serai."),
        "Présent εἰμί, imparfait ἦν, futur ἔσομαι."],
      ["Les autres modes (présent)", TB(["Mode", "Formes"], [["Subjonctif", GR("ὦ, ᾖς, ᾖ, ὦμεν, ἦτε, ὦσι(ν)")], ["Optatif", GR("εἴην, εἴης, εἴη, εἶμεν, εἶτε, εἶεν")], ["Impératif", GR("ἴσθι") + " (sois), " + GR("ἔστω, ἔστε, ἔστων")], ["Infinitif", GR("εἶναι") + " (être)"], ["Participe", GR("ὤν, οὖσα, ὄν") + " (étant)"]]),
        "Subjonctif ὦ, optatif εἴην, infinitif εἶναι, participe ὤν."],
      ["Emplois", UL(["verbe d'état avec attribut au nominatif : " + GR("ὁ ἀνὴρ σοφός ἐστιν") + " (l'homme est sage) ;", "sens d'exister : " + GR("εἰσὶ θεοί") + " (il existe des dieux) ;", "avec le datif, possession : " + GR("ἔστι μοι βιβλίον") + " (j'ai un livre)."]) +
        AS("Les formes " + GR("ἐστί") + " et " + GR("εἰσί") + " sont souvent enclitiques : elles perdent leur accent après un mot accentué."),
        "εἰμί + datif = avoir."]
    ],
    rev: ["Présent : εἰμί, εἶ, ἐστί, ἐσμέν, ἐστέ, εἰσί.", "Imparfait : ἦ/ἦν… ἦσαν ; futur : ἔσομαι… ἔσονται.", "Subjonctif ὦ, optatif εἴην, impératif ἴσθι, infinitif εἶναι, participe ὤν.", "εἰμί + datif = avoir."],
    exo: "<p>Traduis : 1. " + GR("οἱ στρατιῶται ἀνδρεῖοι ἦσαν") + ". 2. " + GR("σοφὸς ἔσῃ") + ". 3. " + GR("ἔστι τῷ ποιητῇ οἶκος") + ". <em>(Les soldats étaient courageux. Tu seras sage. Le poète a une maison.)</em></p>",
    q: [
      [GR("ἦσαν") + " signifie…", "ils étaient", "ils seront", "ils sont", "Imparfait 3e pl."],
      [GR("ἔσται") + " est au…", "futur", "présent", "subjonctif", "Il sera."],
      ["L'infinitif de εἰμί est…", GR("εἶναι"), GR("ὤν"), GR("ἴσθι"), "Être."],
      [GR("ἔστι μοι βιβλίον") + " signifie…", "j'ai un livre", "je suis un livre", "je lis un livre", "Datif de possession."]
    ]
  });

  /* ═══════════ SCIENCES ═══════════ */
  L("2nde-a-sciences-cellule-chlorophyllienne", C, "sciences", 1, "La cellule chlorophyllienne, usine photosynthétique", {
    acc: "Lumière + eau + CO₂ → sucre + oxygène : la feuille fabrique sa nourriture.",
    intro: "Les végétaux chlorophylliens sont autotrophes : ils fabriquent leur matière organique à partir de matière minérale grâce à l'énergie lumineuse. Cette fabrication, la photosynthèse, a lieu dans les chloroplastes des cellules chlorophylliennes.",
    obj: ["décrire la cellule chlorophyllienne", "écrire l'équation de la photosynthèse", "citer les preuves expérimentales de la photosynthèse"],
    sit: "Un agriculteur de Foumbot se demande pourquoi ses plants de tomate sous une bâche opaque jaunissent et poussent mal.",
    tache: "Explique le rôle de la lumière et de la cellule chlorophyllienne.",
    p: [
      ["La cellule chlorophyllienne", UL(["une <strong>paroi</strong> pectocellulosique, une membrane, un cytoplasme, un noyau, une grande <strong>vacuole</strong> ;", "des <strong>chloroplastes</strong> : organites verts contenant la <strong>chlorophylle</strong>, pigment qui capte la lumière ;", "on la trouve surtout dans le parenchyme des feuilles (palissadique et lacuneux)."]),
        "Chloroplastes et chlorophylle captent la lumière."],
      ["L'équation de la photosynthèse", "<p class='formule'>6 CO₂ + 6 H₂O → (lumière, chlorophylle) → C₆H₁₂O₆ + 6 O₂</p>" +
        "<p>Le glucose produit est stocké sous forme d'<strong>amidon</strong> ou transformé en d'autres substances (saccharose, cellulose, lipides, protides).</p>",
        "CO₂ + eau + lumière → glucose + O₂."],
      ["Les preuves expérimentales", TB(["Expérience", "Résultat"], [["Feuille partiellement cachée puis test à l'eau iodée", "seule la partie éclairée bleuit : l'amidon se forme à la lumière"], ["Feuille panachée (vert et blanc)", "seules les zones vertes contiennent de l'amidon : la chlorophylle est nécessaire"], ["Plante aquatique (élodée) éclairée", "dégagement de bulles d'O₂"], ["Plante privée de CO₂ (potasse)", "pas d'amidon : le CO₂ est nécessaire"]]) +
        SV("La photosynthèse produit l'essentiel de l'oxygène de l'atmosphère : les forêts du bassin du Congo, dont celles du Cameroun, y contribuent."),
        "Eau iodée, feuille panachée, dégagement d'O₂."]
    ],
    rev: ["Végétaux chlorophylliens autotrophes.", "Chloroplastes, chlorophylle.", "6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂.", "Preuves : amidon à la lumière, zones vertes, O₂, CO₂ nécessaire."],
    exo: "<p>Une feuille de géranium panachée est éclairée puis testée à l'eau iodée. Prévois et explique le résultat.</p>",
    q: [
      ["La photosynthèse a lieu dans…", "les chloroplastes", "les mitochondries", "le noyau", "Organites verts."],
      ["Le gaz rejeté par la photosynthèse est…", "le dioxygène", "le dioxyde de carbone", "l'azote", "O₂."],
      ["L'eau iodée met en évidence…", "l'amidon", "le glucose", "l'oxygène", "Coloration bleu-noir."],
      ["Un végétal chlorophyllien est…", "autotrophe", "hétérotrophe", "parasite", "Il fabrique sa matière organique."]
    ]
  });

  L("2nde-a-sciences-approvisionnement", C, "sciences", 2, "L'approvisionnement des cellules chlorophylliennes", {
    acc: "Les racines puisent l'eau, les feuilles captent le CO₂ : deux portes d'entrée.",
    intro: "Pour réaliser la photosynthèse, les cellules chlorophylliennes doivent recevoir de l'eau, des sels minéraux et du dioxyde de carbone. L'eau et les sels entrent par les racines ; le CO₂ entre par les stomates des feuilles. Des sèves assurent la circulation.",
    obj: ["expliquer l'absorption de l'eau et des sels minéraux", "décrire les échanges gazeux par les stomates", "distinguer sève brute et sève élaborée"],
    sit: "En saison sèche, les feuilles de manioc du jardin se fanent à midi et se redressent le soir.",
    tache: "Explique ce phénomène à partir de l'approvisionnement en eau.",
    p: [
      ["L'absorption racinaire", UL(["l'eau et les sels minéraux (nitrates, phosphates, potassium) sont absorbés par les <strong>poils absorbants</strong>, situés près de l'extrémité des racines ;", "ils forment la <strong>sève brute</strong>, qui monte par les vaisseaux du <strong>xylème</strong> jusqu'aux feuilles ;", "la montée est entraînée par la <strong>transpiration</strong> des feuilles."]),
        "Poils absorbants → sève brute → xylème."],
      ["Les échanges gazeux", D("Stomate", "Petit orifice de l'épiderme des feuilles, bordé de deux cellules qui l'ouvrent ou le ferment.") +
        UL(["le CO₂ entre par les stomates, l'O₂ et la vapeur d'eau sortent ;", "par forte chaleur ou manque d'eau, les stomates se ferment pour limiter les pertes : la photosynthèse ralentit."]),
        "Stomates : entrée du CO₂, sortie d'O₂ et d'eau."],
      ["Les deux sèves", TB(["Sève", "Composition", "Trajet", "Vaisseaux"], [["Brute", "eau + sels minéraux", "des racines vers les feuilles", "xylème (bois)"], ["Élaborée", "eau + sucres (saccharose) et autres molécules organiques", "des feuilles vers tous les organes", "phloème (liber)"]]) +
        AS("Les feuilles fanées à midi : la transpiration dépasse l'absorption ; le soir, l'équilibre revient."),
        "Brute monte (xylème) ; élaborée se distribue (phloème)."]
    ],
    rev: ["Absorption par les poils absorbants.", "Sève brute : xylème, des racines aux feuilles.", "Stomates : CO₂ entre, O₂ et vapeur d'eau sortent.", "Sève élaborée : phloème, vers tous les organes.", "La transpiration entraîne la sève brute."],
    exo: "<p>Fais un schéma d'une plante et indique par des flèches le trajet de l'eau, du CO₂, de l'O₂ et des deux sèves.</p>",
    q: [
      ["L'eau est absorbée surtout par…", "les poils absorbants", "les fleurs", "les stomates", "Extrémité des racines."],
      ["La sève brute circule dans…", "le xylème", "le phloème", "les stomates", "Vaisseaux du bois."],
      ["Le CO₂ entre dans la feuille par…", "les stomates", "les racines", "la tige", "Orifices de l'épiderme."],
      ["La sève élaborée contient surtout…", "des sucres", "uniquement des sels minéraux", "du CO₂", "Produits de la photosynthèse."]
    ]
  });

  L("2nde-a-sciences-facteurs-production", C, "sciences", 3, "L'influence de certains facteurs sur la production végétale", {
    acc: "Lumière, CO₂, eau, température, sels minéraux : le plus rare limite tout.",
    intro: "L'intensité de la photosynthèse, et donc la production végétale, dépend de plusieurs facteurs du milieu. Quand l'un d'eux manque, il freine la production même si les autres sont abondants : c'est un facteur limitant.",
    obj: ["identifier les facteurs de la production végétale", "définir un facteur limitant", "interpréter un graphique d'intensité photosynthétique"],
    sit: "Deux champs de maïs voisins reçoivent la même pluie, mais l'un produit deux fois plus que l'autre.",
    tache: "Propose des hypothèses expliquant cette différence.",
    p: [
      ["Les facteurs", TB(["Facteur", "Influence"], [["Lumière", "l'intensité photosynthétique augmente avec l'éclairement jusqu'à un plateau"], ["CO₂", "plus il y en a, plus la photosynthèse augmente, jusqu'à un plateau"], ["Température", "optimum vers 25-30 °C pour beaucoup de plantes ; trop chaud ou trop froid la freine"], ["Eau", "un manque ferme les stomates et arrête la photosynthèse"], ["Sels minéraux", "azote, phosphore, potassium indispensables à la croissance"]]),
        "Lumière, CO₂, température, eau, sels minéraux."],
      ["Le facteur limitant", D("Facteur limitant", "Facteur présent en quantité insuffisante qui limite la production, quels que soient les autres facteurs.") +
        "<p>Sur un graphique, tant que la courbe monte, le facteur étudié est limitant ; quand elle atteint un plateau, un autre facteur devient limitant.</p>",
        "Le facteur le plus insuffisant fixe la production."],
      ["Interpréter un graphique", EX("Intensité photosynthétique en fonction de l'éclairement : la courbe monte puis plafonne. Si l'on augmente le CO₂, le plateau s'élève : au plateau, le CO₂ était le facteur limitant.") +
        AS("Méthode : décris la courbe (phases), explique chaque phase, puis conclus sur le facteur limitant.") +
        AT("Au-delà de l'optimum de température, les enzymes sont altérées et la photosynthèse chute."),
        "Décrire, expliquer, conclure."]
    ],
    rev: ["Facteurs : lumière, CO₂, température, eau, sels minéraux.", "Facteur limitant = le plus insuffisant.", "Plateau : un autre facteur devient limitant.", "Optimum de température."],
    exo: "<p>Un champ manque d'azote mais reçoit beaucoup de lumière et d'eau. Quel est le facteur limitant ? Que proposer à l'agriculteur ? <em>(l'azote ; apporter un engrais azoté ou du compost)</em></p>",
    q: [
      ["Un facteur limitant est…", "le facteur le plus insuffisant", "le facteur le plus abondant", "toujours la lumière", "Il fixe la production."],
      ["Quand la courbe atteint un plateau…", "un autre facteur devient limitant", "la plante meurt", "la lumière disparaît", "Changement de facteur limitant."],
      ["Le manque d'eau provoque…", "la fermeture des stomates", "l'ouverture des stomates", "plus de photosynthèse", "Limitation des pertes."],
      ["Un sel minéral indispensable :", "l'azote", "le sucre", "l'oxygène", "Engrais N-P-K."]
    ]
  });

  /* ═══════════ ARTS ═══════════ */
  L("2nde-a-arts-lecture-oeuvre", C, "arts", 1, "Les artistes et leurs œuvres : lecture d'une œuvre camerounaise", {
    acc: "Observer, décrire, analyser, interpréter : lire une œuvre comme on lit un texte.",
    intro: "Une œuvre d'art plastique se « lit ». En suivant une méthode, on passe de ce que l'on voit à ce que l'œuvre signifie. Le Cameroun offre un riche patrimoine, traditionnel et contemporain, pour exercer ce regard.",
    obj: ["appliquer une méthode de lecture d'œuvre", "utiliser le vocabulaire plastique", "présenter une œuvre camerounaise"],
    sit: "Lors d'une visite d'exposition, tu dois présenter oralement une œuvre de ton choix à ta classe.",
    tache: "Prépare la lecture de l'œuvre en quatre étapes.",
    p: [
      ["Les quatre étapes", TB(["Étape", "Questions"], [["Identifier", "titre, artiste, date, technique, dimensions, lieu de conservation"], ["Décrire", "que voit-on ? personnages, objets, formes, couleurs"], ["Analyser", "composition, lignes de force, couleurs, lumière, matière"], ["Interpréter", "quel message ? quelles émotions ? quel lien avec la culture ou l'actualité ?"]]),
        "Identifier, décrire, analyser, interpréter."],
      ["Le vocabulaire de l'analyse", UL(["<strong>composition</strong> : symétrique, en diagonale, centrée ;", "<strong>plans</strong> : premier plan, arrière-plan ;", "<strong>couleurs</strong> : chaudes (rouge, orange, jaune) / froides (bleu, vert) ; contrastes ;", "<strong>matière</strong> : lisse, rugueuse, empâtée ; matériaux (bois, bronze, perles, objets de récupération)."]),
        "Composition, plans, couleurs, matière."],
      ["Le patrimoine camerounais", UL(["art traditionnel : masques et statues des Grassfields, trônes perlés, bronzes de Foumban, sculptures sur bois ;", "art contemporain : des artistes camerounais comme Pascale Marthine Tayou ou Barthélémy Toguo exposent dans le monde entier ;", "lieux : musée national de Yaoundé, musées des chefferies de l'Ouest, galeries de Douala."]) +
        AS("Commence toujours par décrire avant d'interpréter : l'interprétation doit s'appuyer sur ce que l'on voit.") +
        AT("Un masque traditionnel a souvent une fonction rituelle : on le présente en respectant son contexte culturel."),
        "Art traditionnel et contemporain."]
    ],
    rev: ["Méthode : identifier, décrire, analyser, interpréter.", "Vocabulaire : composition, plans, couleurs, matière.", "Patrimoine : masques, bronzes, perlage, art contemporain.", "Décrire avant d'interpréter."],
    exo: "<p>Choisis une œuvre ou un objet d'art de ta région et rédige sa lecture en quatre paragraphes.</p>",
    q: [
      ["La première étape de la lecture d'une œuvre est…", "l'identification", "l'interprétation", "la critique", "Titre, artiste, technique."],
      ["Le rouge et l'orange sont des couleurs…", "chaudes", "froides", "neutres", "Couleurs chaudes."],
      ["Les bronzes célèbres du Cameroun viennent de…", "Foumban", "Maroua", "Ebolowa", "Tradition bamoun."],
      ["L'interprétation doit s'appuyer sur…", "la description", "son humeur seulement", "le prix de l'œuvre", "Observer d'abord."]
    ]
  });

  L("2nde-a-arts-gamme", C, "arts", 2, "Initiation au solfège : la gamme et ses caractéristiques", {
    acc: "Do, ré, mi, fa, sol, la, si, do : huit notes, des tons et des demi-tons.",
    intro: "Le solfège est l'apprentissage de la lecture et de l'écriture de la musique. La gamme est une suite de notes conjointes, montante ou descendante, organisée selon des intervalles précis.",
    obj: ["nommer les notes de la gamme", "distinguer ton et demi-ton", "construire la gamme majeure"],
    sit: "Au club de musique, tu dois jouer la gamme de do majeur au clavier et expliquer sa structure.",
    tache: "Explique la suite des intervalles de la gamme majeure.",
    p: [
      ["Les notes et la portée", UL(["sept notes : <strong>do, ré, mi, fa, sol, la, si</strong> (en notation anglaise : C, D, E, F, G, A, B) ;", "elles s'écrivent sur une <strong>portée</strong> de cinq lignes ;", "la <strong>clé</strong> (de sol, de fa) indique la hauteur des notes."]),
        "7 notes sur une portée de 5 lignes."],
      ["Ton et demi-ton", D("Demi-ton", "Le plus petit intervalle de la musique occidentale.") + D("Ton", "Intervalle égal à deux demi-tons.") +
        "<p>Dans la gamme de do, les demi-tons sont entre <strong>mi-fa</strong> et <strong>si-do</strong> ; les autres intervalles sont des tons.</p>" +
        AS("Au clavier, entre deux touches blanches sans touche noire au milieu (mi-fa, si-do), il y a un demi-ton."),
        "Demi-tons : mi-fa et si-do."],
      ["La gamme majeure", "<p class='formule'>Ton – Ton – ½ – Ton – Ton – Ton – ½</p>" +
        TB(["Do→Ré", "Ré→Mi", "Mi→Fa", "Fa→Sol", "Sol→La", "La→Si", "Si→Do"], [["1 ton", "1 ton", "½ ton", "1 ton", "1 ton", "1 ton", "½ ton"]]) +
        "<p>Les <strong>altérations</strong> modifient une note : dièse ♯ (monte d'un demi-ton), bémol ♭ (baisse d'un demi-ton), bécarre ♮ (annule).</p>" +
        AT("Pour construire une gamme majeure sur une autre note, il faut des altérations : sol majeur a un fa♯."),
        "T T ½ T T T ½ ; dièse, bémol, bécarre."]
    ],
    rev: ["7 notes : do, ré, mi, fa, sol, la, si.", "Portée de 5 lignes ; clé de sol, de fa.", "Ton = 2 demi-tons ; demi-tons mi-fa, si-do.", "Gamme majeure : T T ½ T T T ½.", "♯ ♭ ♮."],
    exo: "<p>Construis la gamme de sol majeur en respectant la structure T T ½ T T T ½. <em>(sol la si do ré mi fa♯ sol)</em></p>",
    q: [
      ["Combien de notes différentes dans la gamme ?", "7", "8", "12", "La 8e répète la 1re."],
      ["Dans la gamme de do, il y a un demi-ton entre…", "mi et fa", "do et ré", "sol et la", "Pas de touche noire."],
      ["Le dièse…", "monte la note d'un demi-ton", "baisse la note d'un ton", "supprime la note", "♯."],
      ["La structure de la gamme majeure est…", "T T ½ T T T ½", "T ½ T T ½ T T", "½ T T T ½ T T", "Modèle de do majeur."]
    ]
  });

  L("2nde-a-arts-mesure", C, "arts", 3, "Initiation au solfège : la mesure et ses caractéristiques", {
    acc: "2/4, 3/4, 4/4 : compter les temps pour jouer ensemble.",
    intro: "La musique s'organise dans le temps. La mesure découpe la musique en groupes de temps égaux, séparés par des barres. Le chiffrage indique combien de temps contient chaque mesure, et les figures de notes indiquent les durées.",
    obj: ["définir la mesure et le temps", "lire un chiffrage de mesure", "associer figures de notes et durées"],
    sit: "La chorale du lycée prépare un chant en 3/4. Certains choristes ne savent pas où accentuer.",
    tache: "Explique le chiffrage 3/4 et comment battre la mesure.",
    p: [
      ["Temps et mesure", D("Temps", "Pulsation régulière de la musique (comme les battements du cœur).") + D("Mesure", "Groupe de temps compris entre deux barres de mesure.") +
        "<p>La double barre marque la fin d'un morceau ou d'une partie.</p>",
        "La mesure regroupe des temps égaux."],
      ["Les figures de notes", TB(["Figure", "Durée (en temps, mesure à 4/4)", "Silence équivalent"], [["Ronde", "4 temps", "pause"], ["Blanche", "2 temps", "demi-pause"], ["Noire", "1 temps", "soupir"], ["Croche", "½ temps", "demi-soupir"], ["Double croche", "¼ de temps", "quart de soupir"]]) +
        AS("Le point placé après une note augmente sa durée de moitié : une blanche pointée vaut 3 temps."),
        "Ronde 4, blanche 2, noire 1, croche ½."],
      ["Le chiffrage", TB(["Chiffrage", "Signification", "Exemples"], [["2/4", "2 temps, unité : la noire", "marches"], ["3/4", "3 temps, unité : la noire", "valses, certains chants"], ["4/4 (C)", "4 temps, unité : la noire", "la plupart des chansons populaires"]]) +
        "<p>Le chiffre du haut donne le nombre de temps ; celui du bas, l'unité de temps (4 = noire). Le premier temps est le temps fort.</p>" +
        AT("Dans chaque mesure, la somme des durées doit être égale au chiffre du haut."),
        "Haut = nombre de temps ; bas = unité ; 1er temps fort."]
    ],
    rev: ["Temps = pulsation ; mesure = groupe de temps.", "Ronde 4, blanche 2, noire 1, croche ½, double croche ¼.", "Point : + moitié de la durée.", "2/4, 3/4, 4/4 ; premier temps fort."],
    exo: "<p>Complète une mesure à 3/4 qui contient déjà une blanche. <em>(une noire, ou deux croches)</em></p>",
    q: [
      ["Une blanche vaut…", "2 temps", "1 temps", "4 temps", "Moitié de la ronde."],
      ["Dans 3/4, il y a par mesure…", "3 temps", "4 temps", "2 temps", "Chiffre du haut."],
      ["Une blanche pointée vaut…", "3 temps", "2 temps", "4 temps", "2 + 1."],
      ["Le premier temps d'une mesure est…", "le temps fort", "le temps faible", "un silence", "Accentuation."]
    ]
  });

  /* ═══════════ TRAVAIL MANUEL ═══════════ */
  L("2nde-a-tm-portrait-mots-cles", C, "tm", 2, "Dessin et peinture d'un portrait : présentation de l'activité et mots-clés", {
    acc: "Représenter un visage, c'est observer les proportions avant les détails.",
    intro: "Le module « Dessin et peinture d'un portrait » apprend à représenter fidèlement ou de façon expressive le visage d'une personne. Il commence par le vocabulaire de base et les règles de proportion du visage.",
    obj: ["définir les mots-clés du portrait", "connaître les proportions du visage", "présenter les étapes du module"],
    sit: "Tu veux offrir à ta grand-mère son portrait peint, mais tes premiers essais ont des yeux trop hauts.",
    tache: "Explique les proportions du visage et les étapes de travail.",
    p: [
      ["Les mots-clés", TB(["Mot", "Définition"], [["Portrait", "représentation d'une personne, surtout de son visage"], ["Modèle", "la personne représentée"], ["Esquisse", "premier dessin léger qui place les formes"], ["Proportions", "rapports de taille entre les parties du visage"], ["Modelé", "rendu du volume par les ombres et les lumières"], ["Carnation", "couleur de la peau"]]),
        "Portrait, modèle, esquisse, proportions, modelé."],
      ["Les proportions du visage", UL(["le visage s'inscrit dans un <strong>ovale</strong> ;", "les <strong>yeux</strong> sont à mi-hauteur de la tête ;", "l'écart entre les deux yeux vaut la largeur d'un œil ;", "le bas du nez est à mi-distance entre les yeux et le menton ;", "la bouche est au tiers supérieur de l'espace nez-menton ;", "les oreilles vont de la ligne des sourcils au bas du nez."]) +
        AT("L'erreur la plus fréquente est de placer les yeux trop haut : ils sont au milieu de la tête."),
        "Yeux à mi-hauteur."],
      ["Les étapes du module", UL(["observation du modèle ou d'une photo ;", "tracé de l'ovale et des lignes de construction ;", "placement des yeux, du nez, de la bouche, des oreilles ;", "dessin des détails, puis gommage des traits de construction ;", "mise en couleur et modelé ;", "finition et présentation."]),
        "Construire avant de détailler."]
    ],
    rev: ["Portrait, modèle, esquisse, proportions, modelé, carnation.", "Yeux à mi-hauteur ; écart d'un œil.", "Nez à mi-distance yeux-menton.", "Étapes : observer, construire, détailler, colorer, finir."],
    exo: "<p>Trace un ovale et place les lignes de construction d'un visage de face selon les proportions apprises.</p>",
    q: [
      ["Les yeux se placent…", "à mi-hauteur de la tête", "au tiers supérieur", "tout en haut", "Erreur fréquente."],
      ["L'esquisse est…", "un premier dessin léger", "la couche finale de peinture", "un cadre", "Placement des formes."],
      ["La carnation désigne…", "la couleur de la peau", "la forme du nez", "le fond du tableau", "Teinte chair."],
      ["Le modelé rend…", "le volume", "le titre", "la signature", "Ombres et lumières."]
    ]
  });

  L("2nde-a-tm-portrait-materiels", C, "tm", 3, "Les matériels, les matériaux et leur utilité pour le portrait", {
    acc: "Crayons HB à 6B, fusain, gouache, acrylique : choisir ses outils pour le visage.",
    intro: "Le portrait exige des outils adaptés : des crayons de différentes duretés pour le dessin, et des peintures et pinceaux fins pour la mise en couleur. On distingue les matériels, qu'on garde, des matériaux, qu'on consomme.",
    obj: ["nommer les matériels et matériaux du portrait", "choisir le crayon selon l'effet recherché", "préparer les couleurs de la carnation"],
    sit: "Ton groupe doit commander le matériel pour un atelier portrait de vingt élèves.",
    tache: "Établis la liste en distinguant matériels et matériaux.",
    p: [
      ["Les matériels", TB(["Matériel", "Utilité"], [["Crayons graphite (HB, 2B, 4B, 6B)", "dessin : H dur et clair, B tendre et foncé"], ["Estompe", "fondre les ombres"], ["Gomme mie de pain", "éclaircir sans abîmer le papier"], ["Pinceaux fins et moyens", "détails (yeux, lèvres) et aplats"], ["Palette, chevalet, planche", "mélanger, soutenir le support"]]),
        "Crayons H/B, estompe, gomme, pinceaux fins."],
      ["Les matériaux", TB(["Matériau", "Utilité"], [["Papier à dessin épais (180 g et plus)", "support du dessin"], ["Fusain", "dessin expressif aux noirs profonds"], ["Gouache ou acrylique", "mise en couleur"], ["Toile ou carton préparé", "support de peinture"], ["Fixatif ou vernis", "protéger le dessin ou la peinture"]]),
        "Papier épais, fusain, gouache, acrylique, fixatif."],
      ["Préparer la carnation", "<p>Il n'existe pas de « couleur chair » unique : chaque peau se prépare par mélange.</p>" +
        UL(["base : terre de Sienne ou ocre + rouge + un peu de bleu ou de noir pour foncer ;", "éclaircir avec du blanc ou du jaune ;", "tester sur un papier à côté avant de peindre."]) +
        AS("Pour les ombres, ajoute un peu de la couleur complémentaire plutôt que du noir : le teint reste vivant.") +
        AT("Le fusain s'étale facilement : fixe le dessin et protège-le par une feuille."),
        "La carnation se mélange, elle ne s'achète pas."]
    ],
    rev: ["Matériels : crayons H/B, estompe, gomme mie de pain, pinceaux, palette.", "Matériaux : papier épais, fusain, gouache, acrylique, fixatif.", "H = dur et clair ; B = tendre et foncé.", "Carnation par mélange."],
    exo: "<p>Propose trois mélanges pour peindre trois carnations différentes (claire, moyenne, foncée).</p>",
    q: [
      ["Un crayon 6B est…", "tendre et foncé", "dur et clair", "en couleur", "B = black, tendre."],
      ["L'estompe sert à…", "fondre les ombres", "tailler le crayon", "tendre la toile", "Dégradés."],
      ["Le fixatif est…", "un matériau", "un matériel", "un pinceau", "Il se consomme."],
      ["La couleur de la peau s'obtient…", "par mélange", "dans un tube unique « chair »", "avec du noir pur", "Chaque peau est différente."]
    ]
  });

  L("2nde-a-tm-types-portraits", C, "tm", 4, "Types et formes de représentation des portraits", {
    acc: "De face, de profil, de trois-quarts ; buste ou en pied ; réaliste ou caricature.",
    intro: "Un portrait peut prendre plusieurs formes selon l'angle de vue, le cadrage et le style. Ces choix dépendent de l'intention de l'artiste : ressemblance, émotion, humour, hommage.",
    obj: ["distinguer les types de portraits selon l'angle et le cadrage", "identifier les styles de représentation", "choisir une forme adaptée à une intention"],
    sit: "Ton club journal veut illustrer la page « Personnalité du mois » par un portrait.",
    tache: "Choisis l'angle, le cadrage et le style, et justifie tes choix.",
    p: [
      ["Selon l'angle de vue", TB(["Type", "Description", "Effet"], [["De face", "le modèle regarde le spectateur", "présence, solennité"], ["De profil", "on voit un seul côté du visage", "dessin net de la silhouette, effet de médaille"], ["De trois-quarts", "le visage est légèrement tourné", "le plus naturel, rend bien le volume"]]),
        "Face, profil, trois-quarts."],
      ["Selon le cadrage", UL(["<strong>tête seule</strong> : gros plan sur le visage ;", "<strong>buste</strong> : tête et haut du corps ;", "<strong>à mi-corps</strong> : jusqu'à la taille ;", "<strong>en pied</strong> : le corps entier ;", "<strong>portrait de groupe</strong> : famille, équipe."]),
        "Tête, buste, mi-corps, en pied, groupe."],
      ["Selon le style", TB(["Style", "Caractéristique"], [["Réaliste", "recherche de ressemblance fidèle"], ["Stylisé", "formes simplifiées, couleurs choisies librement"], ["Caricature", "exagération des traits caractéristiques, souvent humoristique"], ["Autoportrait", "l'artiste se représente lui-même"]]) +
        AT("Une caricature doit rester respectueuse : on exagère les traits, pas pour humilier la personne.") +
        AS("Pour un autoportrait, travaille devant un miroir ou à partir d'une photo."),
        "Réaliste, stylisé, caricature, autoportrait."]
    ],
    rev: ["Angle : face, profil, trois-quarts.", "Cadrage : tête, buste, mi-corps, en pied, groupe.", "Style : réaliste, stylisé, caricature, autoportrait.", "Choix selon l'intention."],
    exo: "<p>Réalise trois croquis rapides d'un même camarade : de face, de profil et de trois-quarts.</p>",
    q: [
      ["Le portrait le plus naturel pour rendre le volume est…", "de trois-quarts", "de profil", "de dos", "Visage légèrement tourné."],
      ["Un portrait en pied représente…", "le corps entier", "seulement le visage", "les pieds seulement", "Cadrage large."],
      ["La caricature…", "exagère les traits caractéristiques", "cherche une ressemblance exacte", "ne montre pas le visage", "Effet humoristique."],
      ["Un autoportrait représente…", "l'artiste lui-même", "un animal", "un paysage", "Auto = soi-même."]
    ]
  });

  /* ═══════════ ESF ═══════════ */
  L("2nde-a-esf-impact", C, "esf", 1, "L'économie sociale et familiale : notions, impact et objectifs", {
    acc: "Bien gérer un foyer, c'est aussi contribuer au développement du pays.",
    intro: "En 2nde, on revient sur la notion d'économie sociale et familiale pour en mesurer l'impact : sur la santé des familles, sur leur budget, sur la société et l'économie. L'ESF forme des citoyens capables de gérer leurs ressources et ouvre à de nombreux métiers.",
    obj: ["définir les termes de l'ESF", "analyser l'impact de l'ESF sur la vie sociale et économique", "énoncer ses objectifs et ses matières"],
    sit: "Une association de femmes de ton quartier veut organiser des formations sur l'alimentation et le budget.",
    tache: "Montre l'intérêt de ces formations pour les familles et pour le quartier.",
    p: [
      ["Les termes", TB(["Terme", "Sens"], [["Économie", "gestion rationnelle des ressources rares (argent, temps, énergie, biens)"], ["Sociale", "qui concerne la société et les relations entre ses membres"], ["Familiale", "qui concerne la famille, cellule de base de la société"]]),
        "Gérer les ressources pour la famille et la société."],
      ["L'impact", TB(["Domaine", "Impact"], [["Santé", "alimentation équilibrée, hygiène, prévention des maladies, soins aux enfants"], ["Budget", "dépenses planifiées, épargne, lutte contre le gaspillage"], ["Société", "familles plus stables, enfants mieux éduqués, solidarité"], ["Économie", "petites activités génératrices de revenus (couture, transformation alimentaire, décoration), emploi"]]),
        "Santé, budget, société, économie."],
      ["Objectifs et matières", UL(["objectifs : améliorer la qualité de vie, rendre autonome, préparer à la vie de famille et au travail ;", "matières : nutrition, puériculture et gérontologie, hygiène, habitat, habillement, éducation artistique et décorative, gestion ;", "métiers : conseiller en ESF, diététicien, puéricultrice, styliste, décorateur, traiteur."]) +
        AT("L'ESF s'adresse aux garçons comme aux filles : la gestion du foyer est une responsabilité partagée."),
        "Qualité de vie, autonomie, métiers."]
    ],
    rev: ["Économie = gestion des ressources rares.", "Impact : santé, budget, société, économie.", "Matières : nutrition, puériculture, hygiène, habitat, habillement, décoration.", "Métiers de l'ESF ; pour filles et garçons."],
    exo: "<p>Propose trois activités génératrices de revenus que l'on peut créer grâce aux compétences de l'ESF.</p>",
    q: [
      ["En ESF, l'économie désigne…", "la gestion des ressources", "seulement la banque", "les dépenses inutiles", "Gestion rationnelle."],
      ["Un impact de l'ESF sur la santé :", "une alimentation équilibrée", "plus de gaspillage", "moins d'hygiène", "Nutrition."],
      ["Un métier lié à l'ESF :", "diététicien", "géomètre", "pilote", "Nutrition."],
      ["L'ESF s'adresse…", "aux garçons et aux filles", "aux filles uniquement", "aux adultes uniquement", "Responsabilité partagée."]
    ]
  });

  L("2nde-a-esf-allaitement", C, "esf", 2, "L'allaitement : définition et modes", {
    acc: "Le lait maternel : le premier aliment, adapté à chaque bébé.",
    intro: "L'allaitement est l'alimentation du nourrisson par le lait. Il peut être maternel, artificiel ou mixte. Les organisations de santé recommandent l'allaitement maternel exclusif pendant les six premiers mois.",
    obj: ["définir l'allaitement", "distinguer les modes d'allaitement", "connaître les recommandations de santé"],
    sit: "Ta tante, qui vient d'accoucher, hésite entre le sein et le biberon.",
    tache: "Présente-lui les différents modes d'allaitement et les recommandations.",
    p: [
      ["Définition", D("Allaitement", "Mode d'alimentation du nourrisson par le lait, maternel ou artificiel, pendant les premiers mois de la vie.") +
        "<p>Le premier lait, le <strong>colostrum</strong>, jaunâtre et épais, est très riche en anticorps : il protège le nouveau-né.</p>",
        "Le colostrum protège le nouveau-né."],
      ["Les modes", TB(["Mode", "Description"], [["Maternel", "le bébé tète le sein de sa mère"], ["Artificiel", "le bébé boit au biberon un lait infantile adapté (lait en poudre spécial nourrisson)"], ["Mixte", "alternance de tétées et de biberons"]]),
        "Maternel, artificiel, mixte."],
      ["Les recommandations", UL(["mettre le bébé au sein dans l'heure qui suit la naissance ;", "allaitement maternel <strong>exclusif</strong> jusqu'à 6 mois : ni eau, ni tisane, ni bouillie ;", "à partir de 6 mois, diversification alimentaire en poursuivant l'allaitement, jusqu'à 2 ans ou plus ;", "en cas de biberon, n'utiliser que du lait infantile adapté, préparé avec de l'eau bouillie et un biberon stérilisé."]) +
        AT("Le lait de vache ordinaire ne convient pas au nourrisson de moins d'un an.") +
        SV("Ces recommandations sont celles de l'Organisation mondiale de la santé (OMS) et de l'UNICEF."),
        "Exclusif 6 mois, poursuivi jusqu'à 2 ans."]
    ],
    rev: ["Allaitement : maternel, artificiel, mixte.", "Colostrum riche en anticorps.", "Exclusif jusqu'à 6 mois (OMS).", "Diversification à 6 mois ; allaitement jusqu'à 2 ans.", "Biberon : lait infantile, hygiène stricte."],
    exo: "<p>Rédige une petite affiche de cinq conseils sur l'allaitement pour le centre de santé du quartier.</p>",
    q: [
      ["Le premier lait maternel s'appelle…", "le colostrum", "le lait caillé", "le lait de croissance", "Riche en anticorps."],
      ["L'OMS recommande l'allaitement maternel exclusif jusqu'à…", "6 mois", "1 mois", "3 ans", "Sans autre aliment."],
      ["L'allaitement mixte associe…", "sein et biberon", "lait et bouillie dès la naissance", "eau et tisane", "Alternance."],
      ["Pour un nourrisson de moins d'un an, le lait de vache ordinaire…", "ne convient pas", "est idéal", "remplace le colostrum", "Lait infantile adapté."]
    ]
  });

  L("2nde-a-esf-decoration-florale", C, "esf", 6, "La décoration florale", {
    acc: "Quelques fleurs bien disposées transforment une pièce ou une table de fête.",
    intro: "La décoration florale est l'art d'arranger des fleurs et des feuillages pour embellir un lieu ou marquer un événement. Elle obéit à des règles de proportion, d'équilibre et d'harmonie des couleurs.",
    obj: ["définir la décoration florale", "connaître ses caractéristiques et ses styles", "appliquer les règles de composition"],
    sit: "Ta classe est chargée de décorer la salle pour la cérémonie de remise des prix.",
    tache: "Propose un arrangement floral en justifiant tes choix.",
    p: [
      ["Définition et usages", D("Décoration florale", "Art de composer des arrangements de fleurs, de feuillages et d'éléments naturels pour décorer.") +
        UL(["décoration de la maison, de la table ;", "cérémonies : mariages, baptêmes, funérailles, fêtes officielles ;", "activité génératrice de revenus (fleuriste, décorateur événementiel)."]),
        "Embellir un lieu, marquer un événement."],
      ["Les caractéristiques d'un bel arrangement", TB(["Règle", "Explication"], [["Proportion", "la hauteur des fleurs vaut environ une fois et demie à deux fois celle du vase"], ["Équilibre", "les fleurs foncées ou grosses en bas et au centre, les légères en haut"], ["Harmonie des couleurs", "camaïeu (une couleur en nuances) ou contraste (couleurs complémentaires)"], ["Point focal", "un élément central attire le regard"], ["Fraîcheur", "fleurs fraîches, eau propre, tiges coupées en biais"]]),
        "Proportion, équilibre, harmonie, point focal."],
      ["Matériels et styles", UL(["matériels : vase, coupe, panier, pique-fleurs, mousse florale, sécateur, ruban ;", "styles : bouquet rond, arrangement triangulaire, composition en ligne, style libre ;", "fleurs et feuillages locaux : roses de porcelaine, oiseaux de paradis, hibiscus, feuilles de palmier, fougères."]) +
        AS("Coupe les tiges en biais sous l'eau et change l'eau tous les deux jours : les fleurs durent plus longtemps.") +
        AT("Évite les plantes toxiques ou très parfumées sur une table de repas."),
        "Utiliser des fleurs locales et entretenir l'arrangement."]
    ],
    rev: ["Décoration florale : arranger fleurs et feuillages.", "Règles : proportion, équilibre, harmonie, point focal, fraîcheur.", "Matériels : vase, pique-fleurs, mousse, sécateur.", "Styles : rond, triangulaire, en ligne, libre.", "Fleurs locales."],
    exo: "<p>Dessine le schéma d'un arrangement triangulaire pour une table d'honneur et indique les fleurs locales choisies.</p>",
    q: [
      ["Dans un arrangement équilibré, les grosses fleurs se placent…", "en bas et au centre", "tout en haut", "hors du vase", "Équilibre visuel."],
      ["Un camaïeu utilise…", "les nuances d'une même couleur", "toutes les couleurs", "uniquement le noir", "Harmonie."],
      ["Pour prolonger la vie des fleurs, on coupe les tiges…", "en biais", "en carré", "jamais", "Meilleure absorption."],
      ["Le point focal est…", "l'élément qui attire le regard", "le vase", "l'eau", "Centre d'intérêt."]
    ]
  });

  /* ═══════════ ORIENTATION ═══════════ */
  L("2nde-a-orientation-nouvelles-matieres", C, "orientation", 1, "Les nouvelles matières de l'enseignement général au second cycle", {
    acc: "Nouvelle classe, nouvelles matières, nouveaux coefficients : bien démarrer le second cycle.",
    intro: "L'entrée en seconde marque le début du second cycle et l'entrée dans une série. De nouvelles matières apparaissent, d'autres changent de forme ou de coefficient. Les connaître aide à s'organiser et à préparer son orientation vers la première et le baccalauréat.",
    obj: ["identifier les nouvelles matières selon la série", "comprendre le rôle des coefficients", "relier matières et projets d'orientation"],
    sit: "Ta cousine, nouvelle élève de 2nde A, ne comprend pas pourquoi certaines matières comptent plus que d'autres.",
    tache: "Présente-lui les nouvelles matières et le rôle des coefficients.",
    p: [
      ["Les séries", UL(["<strong>série A</strong> (littéraire) : priorité au français, aux langues, à la philosophie, à l'histoire-géographie ;", "<strong>série C</strong> (scientifique) : priorité aux mathématiques, à la physique, à la chimie, aux SVT ;", "en première, la série se précise (A, C, D…) avant le baccalauréat."]),
        "Série A littéraire, série C scientifique."],
      ["Les nouvelles matières", TB(["Matière", "Série", "Ce qu'elle apporte"], [["Philosophie", "2nde A", "réflexion critique, argumentation, logique"], ["Physique et chimie séparées", "2nde C", "approfondissement des sciences expérimentales"], ["Littérature et méthodes du second cycle (contraction, dissertation, commentaire)", "toutes, en français", "exercices du baccalauréat"], ["Langue vivante 2 et langues anciennes approfondies", "selon l'établissement", "culture et ouverture internationale"]]) +
        AT("La liste exacte des matières dépend de la série et de l'établissement : consulte ton emploi du temps et ton conseiller d'orientation."),
        "Philosophie en 2nde A ; physique et chimie en 2nde C."],
      ["Les coefficients", "<p>Le <strong>coefficient</strong> indique le poids d'une matière dans la moyenne : une note multipliée par 4 compte quatre fois plus qu'une note de coefficient 1.</p>" +
        EX("Moyenne pondérée = (note₁ × coef₁ + note₂ × coef₂ + …) ÷ (somme des coefficients).") +
        AS("Les matières à fort coefficient de ta série sont prioritaires, mais aucune matière ne doit être abandonnée : chaque point compte."),
        "Coefficient = poids de la matière dans la moyenne."]
    ],
    rev: ["2nde : entrée au second cycle et dans une série.", "Série A littéraire, série C scientifique.", "Nouvelles matières : philosophie (A), physique et chimie (C), méthodes du second cycle.", "Coefficients et moyenne pondérée."],
    exo: "<p>Calcule la moyenne de : français 12 (coef 4), anglais 10 (coef 2), maths 8 (coef 2). <em>(12×4 + 10×2 + 8×2) ÷ 8 = 10,5</em></p>",
    q: [
      ["La philosophie apparaît en…", "2nde A", "6e", "4e", "Série littéraire."],
      ["Le coefficient d'une matière indique…", "son poids dans la moyenne", "sa durée", "le nombre d'élèves", "Pondération."],
      ["La série C est…", "scientifique", "littéraire", "artistique", "Maths, physique, chimie."],
      ["Une matière à petit coefficient…", "compte quand même dans la moyenne", "ne compte pas", "est facultative", "Chaque point compte."]
    ]
  });

  L("2nde-a-orientation-matieres-litteraires", C, "orientation", 5, "Les techniques d'assimilation des matières littéraires", {
    acc: "Lire activement, ficher, reformuler : apprendre un cours littéraire sans le réciter.",
    intro: "Les matières littéraires (français, histoire-géographie, philosophie, langues) demandent de comprendre, de retenir des connaissances et de savoir les réutiliser dans une rédaction. Quelques techniques rendent cet apprentissage plus efficace.",
    obj: ["pratiquer la lecture active", "réaliser des fiches et des cartes mentales", "s'entraîner aux exercices écrits"],
    sit: "Ton ami connaît son cours d'histoire par cœur mais obtient de mauvaises notes en dissertation.",
    tache: "Explique-lui comment apprendre pour pouvoir réutiliser ses connaissances.",
    p: [
      ["La lecture active", UL(["lire une première fois pour comprendre l'ensemble ;", "relire en soulignant les idées principales et les mots-clés ;", "chercher le sens des mots inconnus ;", "se poser des questions : quelle est l'idée ? quels exemples ?"]),
        "Comprendre avant de retenir."],
      ["Fiches et cartes mentales", TB(["Outil", "Contenu"], [["Fiche de cours", "titre, plan, définitions, dates, idées essentielles, exemples"], ["Fiche de vocabulaire", "mot, définition, phrase d'exemple"], ["Carte mentale", "notion au centre, branches pour les idées, couleurs et dessins"], ["Fiche de méthode", "étapes d'un exercice (contraction, dissertation, commentaire)"]]) +
        AS("Révise tes fiches à intervalles croissants : le lendemain, trois jours après, une semaine après."),
        "Fiches, cartes mentales, révisions espacées."],
      ["Réutiliser ses connaissances", UL(["reformuler le cours avec ses propres mots, à voix haute ou par écrit ;", "faire des plans de sujets possibles ;", "s'entraîner régulièrement aux exercices du baccalauréat ;", "lire en dehors des cours : journaux, romans, documents."]) +
        AT("Réciter ne suffit pas : en dissertation, il faut choisir et organiser les connaissances utiles au sujet."),
        "Reformuler, faire des plans, s'entraîner."]
    ],
    rev: ["Lecture active : comprendre, souligner, questionner.", "Fiches de cours, de vocabulaire, de méthode ; cartes mentales.", "Révisions espacées.", "Reformuler et s'entraîner aux exercices."],
    exo: "<p>Réalise une carte mentale d'un chapitre récent d'histoire ou de philosophie.</p>",
    q: [
      ["La lecture active consiste à…", "comprendre, souligner et se questionner", "lire très vite sans s'arrêter", "recopier tout le texte", "Lire en réfléchissant."],
      ["Une carte mentale place la notion principale…", "au centre", "en bas", "à la fin", "Branches autour."],
      ["Les révisions espacées consistent à…", "revoir à intervalles croissants", "tout revoir la veille", "ne jamais revoir", "Mémoire durable."],
      ["En dissertation, il faut surtout…", "organiser les connaissances utiles au sujet", "réciter tout le cours", "écrire le plus long possible", "Sélectionner."]
    ]
  });

  L("2nde-a-orientation-matieres-scientifiques", C, "orientation", 6, "Les techniques d'assimilation des matières scientifiques", {
    acc: "En maths et en sciences, on apprend en faisant : comprendre, refaire, vérifier.",
    intro: "Les matières scientifiques demandent de comprendre des notions, de connaître des définitions et des formules, et surtout de savoir les appliquer à des exercices. Même en série A, les mathématiques et les sciences comptent : de bonnes techniques facilitent leur apprentissage.",
    obj: ["apprendre une définition, une propriété ou une formule", "refaire et varier les exercices", "appliquer une méthode de résolution"],
    sit: "Tu comprends les exemples du professeur en classe, mais tu bloques seul devant les exercices.",
    tache: "Propose une méthode de travail personnel pour progresser.",
    p: [
      ["Apprendre le cours", UL(["connaître par cœur les définitions et les propriétés, avec leurs conditions ;", "comprendre d'où viennent les formules plutôt que les réciter sans les comprendre ;", "faire une fiche de formules et de schémas ;", "refaire les démonstrations ou les expériences simples vues en classe."]),
        "Définitions exactes et formules comprises."],
      ["Refaire les exercices", UL(["refaire seul, sans regarder la correction, les exercices traités en classe ;", "faire des exercices nouveaux du même type ;", "noter ses erreurs dans un carnet et les revoir ;", "travailler un peu chaque jour plutôt que beaucoup la veille."]) +
        AS("Si tu bloques plus de 10 minutes, regarde un indice de la correction, puis referme-la et termine seul."),
        "Refaire seul, varier, noter ses erreurs."],
      ["Méthode de résolution", TB(["Étape", "Action"], [["Lire", "lire tout l'énoncé, souligner les données et la question"], ["Schématiser", "faire une figure, un schéma, un tableau"], ["Choisir", "identifier la notion, la propriété ou la formule utile"], ["Rédiger", "écrire les étapes avec justification"], ["Vérifier", "contrôler le résultat : unités, ordre de grandeur, cohérence"]]) +
        AT("Un résultat sans unité ou sans justification perd des points même s'il est juste."),
        "Lire, schématiser, choisir, rédiger, vérifier."]
    ],
    rev: ["Apprendre définitions, propriétés et formules avec leur sens.", "Fiche de formules et de schémas.", "Refaire seul, varier, carnet d'erreurs.", "Méthode : lire, schématiser, choisir, rédiger, vérifier.", "Unités et justification."],
    exo: "<p>Choisis un exercice de mathématiques déjà corrigé en classe, refais-le seul, puis compare et note tes erreurs.</p>",
    q: [
      ["Pour progresser en exercices, il faut…", "les refaire seul sans regarder la correction", "lire la correction une fois", "les recopier", "Pratique active."],
      ["Un carnet d'erreurs sert à…", "revoir ses erreurs pour ne plus les refaire", "noter ses notes", "dessiner", "Apprentissage."],
      ["La dernière étape de la résolution est…", "la vérification", "la lecture", "le schéma", "Contrôler le résultat."],
      ["Un résultat sans unité…", "perd des points", "est toujours juste", "n'a pas d'importance", "Rigueur scientifique."]
    ]
  });
})();
