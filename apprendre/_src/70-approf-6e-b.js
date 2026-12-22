/* Leçons APPROFONDIES — lot 1c (22/12/2026) : 6e Français r3, r4, r6 ; 5e Français r6.
   Corpus : textes inventés du quotidien, annotés (aucun texte d'auteur).
   Remplacent les versions courtes de 65-inter-6e.js / 66-inter-5e-a.js. Outils : 70-approf-00-outils.js. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function V(m, c) { return "<tspan fill='" + c + "' font-weight='800' text-decoration='underline'>" + m + "</tspan>"; }
  function feuille(titre, lignes, signature) {
    var s = rect(0, 0, 640, 200, "#FAFAF5") + rect(40, 16, 560, 172, "#fff", { st: "#D7CCC8" }) + txt(64, 42, titre, { s: 13, a: "start", w: 700 });
    lignes.forEach(function (l, i) { s += seg(60, 54 + i * 25, 580, 54 + i * 25, "#E3F2FD", 1.2) + txt(64, 70 + i * 25, l, { s: 12, a: "start", w: 500 }); });
    return s + (signature ? txt(578, 178, signature, { s: 12, a: "end" }) : "");
  }
  function bloc(x, y, z, l, h, coul, dessus, ec) { return { f: "boite", c: [x, y + h / 2, z], d: [l, h, 40], coul: coul, dessus: dessus, ec: ec }; }

  /* ═══════════ 6e FRANÇAIS r3 — L'ACCORD DU VERBE AVEC SON SUJET ═══════════ */
  A.poser("6e-fr-accord-sujet-verbe", {
    c: "6e", m: "francais", rang: 3, titre: "L'accord du verbe avec son sujet", duree: 40,
    accroche: "Sur le tableau d'affichage du collège, un avis du club de football : « Les élèves de 6e qui veut jouer s'inscrit avant vendredi. » Deux fautes en une phrase.",
    intro: "L'avis affiché par le club de football du collège de Mbalmayo, annoté par le professeur de français, est ton corpus et ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["trouver le sujet d'un verbe avec « c'est… qui »", "accorder le verbe en personne et en nombre avec son sujet", "accorder le verbe avec un sujet éloigné, inversé ou multiple", "corriger un texte affiché"],
    enquete: {
      titre: "L'avis du club de football",
      svg: A.svg(640, 200, "Un avis manuscrit du club de football avec des verbes soulignés en rouge et en vert",
        feuille("CLUB DE FOOTBALL — AVIS", [
          "Les élèves de 6e qui " + V("veut", K.ROUGE) + " jouer " + V("s'inscrit", K.ROUGE) + " avant vendredi.",
          "L'entraîneur et son adjoint " + V("attendent", K.VERT) + " les joueurs au terrain.",
          "Le maillot des joueurs " + V("est", K.VERT) + " fourni par l'association des parents.",
          "Dans le vestiaire " + V("se trouvent", K.VERT) + " les ballons neufs.",
          "Nous " + V("comptons", K.VERT) + " sur vous !"], "Le capitaine")),
      legende: "L'avis du club de football : en rouge, les fautes relevées par le professeur ; en vert, les verbes bien accordés.",
      contexte: "<p>Le capitaine du club de football a affiché un avis pour recruter des joueurs de 6e. Son professeur de français l'a lu et a souligné les verbes : en <strong>rouge</strong> deux fautes d'accord, en <strong>vert</strong> les verbes bien accordés. Le capitaine proteste : « J'ai accordé avec le mot juste avant le verbe ! »</p>",
      documents: [{ t: "Le corpus annoté", html: "<p>❶ Les élèves de 6e qui <span style='color:#C62828'><strong>veut</strong></span> jouer <span style='color:#C62828'><strong>s'inscrit</strong></span> avant vendredi. <em>(rouge : faute)</em><br>❷ L'entraîneur et son adjoint <strong>attendent</strong> les joueurs. <em>(vert : deux sujets réunis par « et »)</em><br>❸ Le maillot des joueurs <strong>est</strong> fourni par l'association. <em>(vert : sujet éloigné)</em><br>❹ Dans le vestiaire <strong>se trouvent</strong> les ballons neufs. <em>(vert : sujet placé après le verbe)</em><br>❺ Nous <strong>comptons</strong> sur vous. <em>(vert : pronom sujet)</em></p>" },
        { t: "La question du capitaine", html: "<p>« Dans ❸, le mot juste avant “est”, c'est “joueurs”, au pluriel. Pourquoi le verbe est-il au singulier ? »</p>" }],
      question: "Avec quel mot le verbe s'accorde-t-il, et comment corriger la phrase ❶ ?",
      tache: "Observe les phrases annotées, trouve la méthode pour repérer le vrai sujet, puis corrige l'avis.",
      hypotheses: ["Le capitaine : le verbe s'accorde avec le mot placé juste avant lui.", "Son camarade : le verbe s'accorde toujours avec le premier nom de la phrase.", "Le professeur : le verbe s'accorde avec son sujet, qu'on trouve en posant la question « qui est-ce qui… ? » ou avec « c'est… qui », où qu'il soit placé."]
    },
    parties: [
      { t: "Trouver le sujet du verbe",
        html: "<p><strong>Observe le corpus.</strong> 1. Dans ❸, qui « est fourni » : les joueurs ou le maillot ? 2. Dans ❹, qu'est-ce qui « se trouve » dans le vestiaire ? 3. Le sujet est-il toujours placé juste avant le verbe ?</p>" +
          def("Le sujet", "Le sujet est le mot ou le groupe de mots qui indique <strong>qui fait l'action</strong> ou <strong>de qui (de quoi) on parle</strong>. C'est lui qui commande l'accord du verbe.") +
          formule("C'est … qui + verbe &nbsp;·&nbsp; Qui est-ce qui + verbe ? → réponse = sujet") +
          ex("La phrase ❸", "« C'est <strong>le maillot</strong> qui est fourni » (et non « ce sont les joueurs qui sont fournis »). Le sujet est « le maillot des joueurs » ; son noyau est <strong>maillot</strong>, au singulier : le verbe est au singulier.") +
          methode("Repérer le sujet", ["trouver le verbe conjugué ;", "encadrer par « c'est… qui » (ou « ce sont… qui ») ;", "repérer le noyau du groupe sujet : c'est lui qui donne la personne et le nombre."]),
        planches: [A.pl3("Le fil qui relie le sujet au verbe", "Fais tourner la phrase ❸ : le bloc bleu « maillot » (le noyau du sujet) est relié au verbe vert « est » ; le bloc gris « des joueurs » est un complément du nom, qui ne commande pas l'accord.",
          { h: 280, rx: -26, ry: 18, echelle: 0.95, dy: 30, alt: "Phrase en blocs de couleur : le noyau du sujet en bleu relié au verbe en vert, le complément du nom en gris", eclate: "Soulever le groupe sujet",
            objets: [{ f: "boite", c: [0, -4, 0], d: [560, 8, 80], coul: "#CFD8DC", dessus: "#ECEFF1" }, bloc(-210, 0, 0, 70, 30, "#90A4AE", "#B0BEC5", [0, 26, 0]), bloc(-125, 0, 0, 90, 46, K.BLEU, "#5C7FC4", [0, 26, 0]), bloc(-20, 0, 0, 110, 30, "#90A4AE", "#B0BEC5", [0, 26, 0]), bloc(85, 0, 0, 60, 46, K.VERT, "#4CAF50"), bloc(190, 0, 0, 130, 30, "#B39DDB", "#D1C4E9"),
              { f: "cylindre", c: [-20, 52, 0], r: 3, h: 2, n: 6, coul: K.OR }],
            etiquettes: [{ p: [-210, 32, 0], t: "Le", cote: "g", ec: [0, 26, 0] }, { p: [-125, 48, 0], t: "maillot : noyau du sujet", cote: "g", ec: [0, 26, 0] }, { p: [-20, 32, 0], t: "des joueurs : complément", cote: "g", ec: [0, 26, 0] }, { p: [85, 48, 0], t: "est : verbe", cote: "d" }, { p: [190, 32, 0], t: "fourni par l'association", cote: "d" }] })],
        fil: { html: "<p>Dans ❸, le mot placé juste avant « est » est « joueurs », au pluriel, et pourtant le verbe est au singulier : c'est le maillot qui est fourni. Le mot le plus proche n'est donc pas forcément le sujet.</p>", verdicts: [[0, "rejetee", "Dans ❸, « joueurs » précède le verbe mais n'est pas le sujet : c'est « le maillot » qui est fourni."]] },
        retenir: "Le sujet se trouve avec « c'est… qui » ; c'est son noyau qui commande l'accord." },
      { t: "Accorder en personne et en nombre",
        html: def("La règle d'accord", "Le verbe s'accorde avec son sujet en <strong>personne</strong> (1ʳᵉ, 2ᵉ, 3ᵉ) et en <strong>nombre</strong> (singulier, pluriel).") +
          tableau(["Sujet", "Personne", "Exemple"], [["je", "1ʳᵉ du singulier", "je joue"], ["tu", "2ᵉ du singulier", "tu joues"], ["il, elle, on, un nom singulier", "3ᵉ du singulier", "le maillot est"], ["nous", "1ʳᵉ du pluriel", "nous comptons"], ["vous", "2ᵉ du pluriel", "vous jouez"], ["ils, elles, un nom pluriel, deux sujets", "3ᵉ du pluriel", "les élèves veulent"]]) +
          formule("sujet 1 + et + sujet 2 → verbe au pluriel") +
          ex("La phrase ❷", "« L'entraîneur <strong>et</strong> son adjoint » : deux sujets réunis par « et » valent « ils » → ils <strong>attendent</strong>.") +
          attention("Les terminaisons du pluriel à la 3ᵉ personne sont <strong>-ent</strong> (ils jouent) ou <strong>-nt</strong> (ils veulent, ils sont, ils ont) : le -s n'apparaît jamais à la fin d'un verbe à la 3ᵉ personne du pluriel."),
        planches: [A.pl2("Remplacer le sujet par un pronom", "Pour vérifier l'accord, on remplace le groupe sujet par le pronom qui lui correspond : il, elle, ils ou elles.", 640, 200, "Tableau de remplacement des sujets par des pronoms avec flèches",
          (function () {
            var s = "", L = [["Le maillot des joueurs", "il", "est"], ["L'entraîneur et son adjoint", "ils", "attendent"], ["les ballons neufs", "ils", "se trouvent"], ["Les élèves de 6e", "ils", "veulent"]];
            L.forEach(function (l, i) { var y = 24 + i * 42; s += rect(30, y, 260, 32, "#E3F2FD", { rx: 8 }) + txt(160, y + 21, l[0], { s: 12.5, c: K.BLEU }) + A.fleche(296, y + 16, 346, y + 16, K.GRIS) + rect(352, y, 70, 32, "#EDE7F6", { rx: 8 }) + txt(387, y + 21, l[1], { s: 13, c: K.VIOLET }) + rect(440, y, 160, 32, "#E8F5E9", { rx: 8 }) + txt(520, y + 21, l[2], { s: 13, c: K.VERT }); });
            return s;
          })())],
        fil: { html: "<p>Le premier nom de la phrase ❹ est « vestiaire », au singulier, mais le verbe « se trouvent » est au pluriel : on dit « ce sont les ballons neufs qui se trouvent dans le vestiaire ». Le premier nom n'est pas toujours le sujet ; le sujet peut même être placé <strong>après</strong> le verbe.</p>", verdicts: [[1, "rejetee", "Dans ❹, le premier nom « vestiaire » n'est pas le sujet : les ballons, placés après le verbe, le sont."]] },
        retenir: "Accord en personne et en nombre ; deux sujets réunis par « et » → pluriel." },
      { t: "Les pièges : sujet éloigné, inversé, ou « qui »",
        html: def("Le pronom relatif « qui » sujet", "Dans « les élèves <strong>qui</strong> veulent jouer », « qui » est sujet de « veulent ». Il prend la personne et le nombre du mot qu'il remplace (son antécédent) : ici « les élèves », pluriel.") +
          formule("antécédent + qui + verbe : le verbe s'accorde avec l'antécédent") +
          tableau(["Piège", "Exemple", "Vrai sujet"], [["sujet éloigné du verbe", "Le maillot des joueurs est…", "le maillot"], ["sujet inversé (après le verbe)", "Dans le vestiaire se trouvent les ballons.", "les ballons"], ["pronom « qui »", "Les élèves qui veulent…", "qui = les élèves"], ["pronom complément devant le verbe", "Le capitaine les inscrit.", "le capitaine (« les » est complément)"]]) +
          ex("La phrase ❶ corrigée", "« Les élèves de 6e qui <strong>veulent</strong> jouer <strong>s'inscrivent</strong> avant vendredi. » C'est <strong>les élèves</strong> qui veulent ; ce sont <strong>les élèves</strong> qui s'inscrivent : 3ᵉ personne du pluriel.") +
          astuce("Avant d'afficher un texte, relis chaque verbe en te demandant « qui est-ce qui… ? » à voix haute."),
        planches: [A.pl2("L'avis corrigé", "Les deux verbes de la phrase ❶ ont pour sujet « les élèves de 6e » (repris par « qui ») : ils passent au pluriel.", 640, 170, "La phrase de l'avis avant et après correction, avec des flèches du sujet vers les verbes",
          txt(320, 40, "Les élèves de 6e qui " + V("veut", K.ROUGE) + " jouer " + V("s'inscrit", K.ROUGE) + " avant vendredi.", { s: 14, w: 500 }) + txt(320, 96, "↓", { s: 18, c: K.GRIS }) +
          txt(320, 130, V("Les élèves", K.BLEU) + " de 6e qui " + V("veulent", K.VERT) + " jouer " + V("s'inscrivent", K.VERT) + " avant vendredi.", { s: 14, w: 500 }) + txt(320, 158, "ce sont les élèves qui veulent ; ce sont les élèves qui s'inscrivent", { s: 11.5, c: K.GRIS }))],
        fil: { html: "<p>Dans ❶, « qui » reprend « les élèves de 6e », au pluriel : « veut » devient « veulent ». Le sujet de « s'inscrit » est aussi « les élèves » (« de 6e qui veulent jouer » le complète) : « s'inscrivent ». Le professeur avait raison.</p>", verdicts: [[2, "validee", "Le sujet se trouve par « c'est… qui », même éloigné, inversé ou repris par « qui »."]] },
        retenir: "« Qui » prend le nombre de son antécédent ; un sujet éloigné ou inversé commande quand même l'accord." }
    ],
    denouement: {
      titre: "« Les élèves qui veulent jouer s'inscrivent »",
      etapes: ["Le mot juste avant le verbe n'est pas forcément le sujet : ❸ « le maillot des joueurs est » (indice 1).", "Le premier nom non plus : ❹ « dans le vestiaire se trouvent les ballons » (indice 2).", "« Qui » reprend « les élèves » : veulent ; « les élèves » s'inscrivent (indice 3)."],
      formules: [F("Repérer le sujet", "c'est … qui + verbe", "le maillot (❸), les ballons (❹)"), F("Deux sujets", "l'entraîneur + son adjoint", "ils attendent"), F("Pronom « qui »", "les élèves qui + vouloir", "veulent"), F("Phrase ❶", "les élèves + s'inscrire", "s'inscrivent")],
      reponse: "<p>Le verbe ne s'accorde ni avec le mot placé juste avant lui (« joueurs » dans ❸), ni avec le premier nom de la phrase (« vestiaire » dans ❹), mais avec son <strong>sujet</strong>, qu'on repère par « c'est… qui ». Dans ❶, le pronom « qui » reprend « les élèves de 6e » : 3ᵉ personne du pluriel. L'avis corrigé est : « Les élèves de 6e qui <strong>veulent</strong> jouer <strong>s'inscrivent</strong> avant vendredi. »</p>",
      transfert: "<p>Corrige l'annonce : « La liste des joueurs retenus sera affichée lundi. Les parents qui souhaite assister aux matchs est les bienvenus. » <em>(La liste… sera : juste, sujet « la liste » ; les parents qui souhaitent… sont les bienvenus.)</em></p>"
    },
    apc: { situation: "L'avis du club de football du collège contient deux fautes d'accord du verbe.", tache: "Trouve le vrai sujet de chaque verbe et corrige l'avis." },
    revision: ["Le verbe s'accorde avec son sujet en personne et en nombre.", "On trouve le sujet par « c'est… qui » ou « qui est-ce qui… ? ».", "Le sujet peut être éloigné du verbe ou placé après lui.", "Deux sujets réunis par « et » : verbe au pluriel.", "« Qui » prend le nombre de son antécédent."],
    exo: "<p>Accorde les verbes entre parenthèses : « Au marché, les vendeuses de beignets (arriver) tôt. Le bruit des moto-taxis (couvrir) leurs voix. Sur la table (briller) les plateaux de prunes. » <em>(arrivent ; couvre ; brillent.)</em></p>",
    quiz: A.qcm([
      ["Le verbe s'accorde avec :", "son sujet", "le mot placé juste avant lui", "le premier nom de la phrase", "Accord sujet-verbe."],
      ["Pour trouver le sujet, on utilise :", "c'est… qui", "c'est… que", "parce que", "Encadrement."],
      ["« Le maillot des joueurs (être) fourni » :", "est", "sont", "es", "Sujet : le maillot."],
      ["« L'entraîneur et son adjoint (attendre) » :", "attendent", "attend", "attends", "Deux sujets : pluriel."],
      ["« Dans le vestiaire (se trouver) les ballons » :", "se trouvent", "se trouve", "se trouves", "Sujet inversé : les ballons."],
      ["« Les élèves qui (vouloir) jouer » :", "veulent", "veut", "veux", "Qui = les élèves."],
      ["Dans « Le capitaine les inscrit », le sujet est :", "le capitaine", "les", "inscrit", "« les » est complément."],
      ["À la 3ᵉ personne du pluriel, le verbe se termine par :", "-ent ou -nt", "-s", "-ez", "ils jouent, ils sont."],
      ["« Nous (compter) sur vous » :", "comptons", "comptent", "compte", "1ʳᵉ personne du pluriel."],
      ["Le sujet peut être placé :", "avant ou après le verbe", "seulement avant le verbe", "seulement en début de phrase", "Sujet inversé possible."]
    ])
  });

  /* ═══════════ 6e FRANÇAIS r4 — MAJUSCULES ET MINUSCULES ═══════════ */
  A.poser("6e-fr-majuscules", {
    c: "6e", m: "francais", rang: 4, titre: "Majuscules et minuscules : quand les utiliser ?", duree: 40,
    accroche: "« Je m'appelle mireille, j'habite à garoua et je parle Français et Fulfulde. » Le texte de présentation de Mireille a perdu des points : six majuscules mal placées.",
    intro: "La fiche de présentation que Mireille a écrite pour son correspondant de Kribi, corrigée par son professeur, est ton corpus et ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["placer la majuscule en début de phrase", "distinguer nom propre et nom commun", "écrire les noms de peuples, de langues, de jours, de mois", "corriger un texte de présentation"],
    enquete: {
      titre: "La fiche de présentation de Mireille",
      svg: A.svg(640, 200, "Une fiche de présentation manuscrite avec des lettres entourées en rouge et en vert",
        feuille("Ma présentation", [
          "Je m'appelle " + V("m", K.ROUGE) + "ireille. J'habite à " + V("g", K.ROUGE) + "aroua, au bord de la " + V("B", K.VERT) + "énoué.",
          V("J", K.VERT) + "e parle " + V("F", K.ROUGE) + "rançais et " + V("F", K.ROUGE) + "ulfulde. Les " + V("P", K.VERT) + "euls de mon quartier élèvent des bœufs.",
          "Mon anniversaire est le " + V("V", K.ROUGE) + "endredi 6 " + V("M", K.ROUGE) + "ars. J'aime le " + V("C", K.VERT) + "ameroun et l'" + V("A", K.VERT) + "frique.",
          "Ma meilleure amie est camerounaise. Elle s'appelle " + V("A", K.VERT) + "ïcha."], "Mireille, 6e")),
      legende: "La fiche de Mireille : en rouge, les lettres fautives entourées par le professeur ; en vert, les majuscules justes.",
      contexte: "<p>Mireille, élève de 6e à Garoua, écrit une fiche pour se présenter à son correspondant de Kribi. Son professeur a entouré en <strong>rouge</strong> six lettres fautives et en <strong>vert</strong> les majuscules justes. Mireille ne comprend pas : « J'ai mis une majuscule à “Peuls” : pourquoi pas à “Français” ? »</p>",
      documents: [{ t: "Le corpus annoté", html: "<p>❶ Je m'appelle <span style='color:#C62828'><strong>m</strong></span>ireille. J'habite à <span style='color:#C62828'><strong>g</strong></span>aroua, au bord de la <strong>B</strong>énoué. <em>(rouge : faute ; vert : juste)</em><br>❷ <strong>J</strong>e parle <span style='color:#C62828'><strong>F</strong></span>rançais et <span style='color:#C62828'><strong>F</strong></span>ulfulde. Les <strong>P</strong>euls élèvent des bœufs.<br>❸ Mon anniversaire est le <span style='color:#C62828'><strong>V</strong></span>endredi 6 <span style='color:#C62828'><strong>M</strong></span>ars. J'aime le <strong>C</strong>ameroun et l'<strong>A</strong>frique.<br>❹ Ma meilleure amie est <strong>c</strong>amerounaise. Elle s'appelle <strong>A</strong>ïcha.</p>" },
        { t: "La question de Mireille", html: "<p>« “Peuls” prend une majuscule, “camerounaise” non, et “Français” non plus : où est la logique ? »</p>" }],
      question: "Quand faut-il une majuscule, et comment corriger la fiche de Mireille ?",
      tache: "Observe les mots annotés, trouve les règles d'emploi de la majuscule, puis corrige la fiche.",
      hypotheses: ["Mireille : on met une majuscule aux mots importants de la phrase.", "Son frère : seuls les prénoms prennent une majuscule, avec le premier mot de la phrase.", "Le professeur : la majuscule marque le début d'une phrase et les noms propres (personnes, lieux, peuples) ; les langues, les adjectifs, les jours et les mois s'écrivent en minuscule."]
    },
    parties: [
      { t: "La majuscule de début de phrase",
        html: "<p><strong>Observe le corpus.</strong> 1. Quelle lettre suit chaque point dans la fiche ? 2. Le mot « Je » de la phrase ❷ est-il un nom ? Pourquoi a-t-il une majuscule ?</p>" +
          def("Majuscule de phrase", "Le <strong>premier mot d'une phrase</strong> commence toujours par une majuscule, quelle que soit sa nature (pronom, nom, adverbe…). Après un point, un point d'interrogation, un point d'exclamation ou des points de suspension qui terminent la phrase, on met donc une majuscule.") +
          formule(". ? ! … + Majuscule &nbsp;·&nbsp; , ; : + minuscule (sauf nom propre)") +
          ex("Dans la fiche", "« …au bord de la Bénoué. <strong>J</strong>e parle… » : « Je » prend une majuscule parce qu'il ouvre une phrase, pas parce qu'il est important.") +
          attention("Après une virgule ou un point-virgule, la phrase continue : pas de majuscule, sauf pour un nom propre."),
        planches: [A.pl3("Les lettres hautes et les lettres basses", "Fais tourner l'alignement : les majuscules sont des lettres hautes (en bleu) ; elles se dressent au début de la phrase et au début des noms propres, au milieu des minuscules (en gris).",
          { h: 280, rx: -24, ry: 22, echelle: 0.9, dy: 30, alt: "Rangée de blocs : des blocs hauts bleus pour les majuscules et des blocs bas gris pour les minuscules", eclate: "Soulever les majuscules",
            objets: (function () {
              var o = [{ f: "boite", c: [0, -4, 0], d: [600, 8, 70], coul: "#CFD8DC", dessus: "#ECEFF1" }], mots = [["J", 1], ["e", 0], ["p", 0], ["a", 0], ["r", 0], ["l", 0], ["e", 0], ["à", 0], ["G", 1], ["a", 0], ["r", 0], ["o", 0], ["u", 0], ["a", 0]], i;
              for (i = 0; i < mots.length; i++) o.push(bloc(-270 + i * 41, 0, 0, 32, mots[i][1] ? 62 : 28, mots[i][1] ? K.BLEU : "#B0BEC5", mots[i][1] ? "#5C7FC4" : "#CFD8DC", mots[i][1] ? [0, 24, 0] : undefined));
              return o;
            })(),
            etiquettes: [{ p: [-270, 64, 0], t: "J : début de phrase", cote: "g", ec: [0, 24, 0] }, { p: [58, 64, 0], t: "G : nom propre (ville)", cote: "d", ec: [0, 24, 0] }, { p: [-147, 30, 0], t: "minuscules", cote: "g" }] })],
        fil: { html: "<p>« Je » n'a rien d'un mot important : il prend une majuscule parce qu'il commence la phrase. À l'inverse, « Français » et « Vendredi » ne commencent pas de phrase : leur importance ne suffit pas à justifier une majuscule.</p>", verdicts: [[0, "rejetee", "La majuscule ne dépend pas de l'importance du mot : « Je » en a une parce qu'il ouvre la phrase."]] },
        retenir: "Le premier mot d'une phrase prend toujours une majuscule." },
      { t: "Les noms propres",
        html: def("Nom propre", "Un nom propre désigne un être ou un lieu <strong>unique</strong> : une personne (Mireille, Aïcha), une ville (Garoua), un fleuve (la Bénoué), un pays (le Cameroun), un continent (l'Afrique), une montagne (le mont Cameroun). Il commence toujours par une majuscule.") +
          def("Noms de peuples", "Le nom qui désigne les <strong>habitants</strong> d'un pays ou les membres d'un peuple est un nom propre : les <strong>P</strong>euls, les <strong>C</strong>amerounais, une <strong>G</strong>arouaienne.") +
          formule("Nom propre = Majuscule (personne, lieu, peuple) &nbsp;·&nbsp; nom commun = minuscule") +
          tableau(["Catégorie", "Majuscule", "Exemple"], [["prénom, nom de famille", "oui", "Mireille, Aïcha Bello"], ["ville, fleuve, pays, continent", "oui", "Garoua, la Bénoué, le Cameroun, l'Afrique"], ["habitants, peuple (nom)", "oui", "les Peuls, les Camerounais"], ["nom commun", "non", "un fleuve, une ville, des bœufs"]]),
        planches: [A.pl2("Nom propre ou nom commun ?", "Un nom commun désigne une catégorie (un fleuve, une ville) ; le nom propre désigne un seul élément de cette catégorie (la Bénoué, Garoua) et prend une majuscule.", 640, 200, "Trois paires nom commun et nom propre : fleuve et Bénoué, ville et Garoua, peuple et Peuls",
          (function () {
            var s = "", L = [["un fleuve", "la Bénoué"], ["une ville", "Garoua"], ["un peuple", "les Peuls"]];
            L.forEach(function (l, i) { var x = 30 + i * 205; s += rect(x, 40, 180, 44, "#ECEFF1", { rx: 10 }) + txt(x + 90, 68, l[0], { s: 14, c: K.GRIS }) + A.fleche(x + 90, 90, x + 90, 120, K.GRIS) + rect(x, 124, 180, 44, "#E3F2FD", { rx: 10 }) + txt(x + 90, 152, l[1], { s: 15, c: K.BLEU }); });
            return s + txt(320, 24, "nom commun (catégorie) : minuscule", { s: 12, c: K.GRIS }) + txt(320, 190, "nom propre (un seul) : Majuscule", { s: 12, c: K.BLEU });
          })())],
        fil: { html: "<p>« Garoua », « la Bénoué », « le Cameroun », « l'Afrique », « les Peuls » prennent une majuscule sans être des prénoms : ce sont des noms de lieux et de peuple, donc des noms propres. « mireille » et « garoua » doivent prendre une majuscule.</p>", verdicts: [[1, "rejetee", "Pas seulement les prénoms : lieux (Garoua, la Bénoué, le Cameroun) et peuples (les Peuls) aussi."]] },
        retenir: "Personnes, lieux, peuples : noms propres, donc majuscule." },
      { t: "Les minuscules qui piègent",
        html: def("Langues, adjectifs, jours et mois", "Ce ne sont pas des noms propres : ils s'écrivent en <strong>minuscule</strong>. On écrit le <strong>f</strong>rançais, le <strong>f</strong>ulfulde, l'<strong>a</strong>nglais (langues) ; une amie <strong>c</strong>amerounaise (adjectif) ; <strong>v</strong>endredi, <strong>m</strong>ars (jour et mois).") +
          formule("les Camerounais (habitants) → Majuscule &nbsp;·&nbsp; une fille camerounaise (adjectif) → minuscule &nbsp;·&nbsp; le français (langue) → minuscule") +
          methode("Majuscule ou minuscule ?", ["le mot commence-t-il une phrase ? → majuscule ;", "désigne-t-il une personne, un lieu ou des habitants (nom) ? → majuscule ;", "est-ce une langue, un adjectif, un jour, un mois, une saison ? → minuscule."]) +
          ex("La fiche corrigée", "« Je m'appelle <strong>M</strong>ireille. J'habite à <strong>G</strong>aroua, au bord de la Bénoué. Je parle <strong>f</strong>rançais et <strong>f</strong>ulfulde. Les Peuls de mon quartier élèvent des bœufs. Mon anniversaire est le <strong>v</strong>endredi 6 <strong>m</strong>ars. »") +
          attention("Un même mot change d'écriture selon son rôle : « les Peuls » (nom des habitants), mais « la langue peule » (adjectif) et « le fulfulde » (langue)."),
        planches: [A.pl2("Les six corrections de la fiche", "Deux majuscules oubliées (noms propres), quatre majuscules en trop (deux langues, un jour, un mois).", 640, 200, "Tableau des six corrections de la fiche de Mireille",
          (function () {
            var s = "", L = [["mireille → Mireille", "prénom"], ["garoua → Garoua", "ville"], ["Français → français", "langue"], ["Fulfulde → fulfulde", "langue"], ["Vendredi → vendredi", "jour"], ["Mars → mars", "mois"]];
            L.forEach(function (l, i) { var x = 30 + (i % 2) * 300, y = 22 + Math.floor(i / 2) * 56; s += rect(x, y, 280, 44, i < 2 ? "#E3F2FD" : "#FFF3E0", { rx: 8 }) + txt(x + 14, y + 28, l[0], { s: 14, a: "start", c: i < 2 ? K.BLEU : K.ORANGE }) + txt(x + 268, y + 28, l[1], { s: 12, a: "end", c: K.GRIS }); });
            return s;
          })())],
        fil: { html: "<p>« Peuls » désigne des habitants : majuscule. « Camerounaise » est un adjectif, « français » et « fulfulde » sont des langues, « vendredi » et « mars » un jour et un mois : minuscule. Le professeur avait raison : la fiche compte six fautes.</p>", verdicts: [[2, "validee", "Début de phrase et noms propres (personnes, lieux, peuples) : majuscule ; langues, adjectifs, jours, mois : minuscule."]] },
        retenir: "Langues, adjectifs, jours et mois : minuscule." }
    ],
    denouement: {
      titre: "Six lettres à changer",
      etapes: ["La majuscule ne dépend pas de l'importance du mot : « Je » ouvre la phrase (indice 1).", "Les noms propres ne se limitent pas aux prénoms : Garoua, la Bénoué, les Peuls (indice 2).", "Langues, adjectifs, jours et mois s'écrivent en minuscule (indice 3)."],
      formules: [F("Début de phrase", ". + Majuscule", "Je parle…"), F("Nom propre", "personne, lieu, peuple", "Mireille, Garoua, les Peuls"), F("Langue", "minuscule", "le français, le fulfulde"), F("Jour et mois", "minuscule", "vendredi 6 mars")],
      reponse: "<p>La majuscule ne se met pas aux « mots importants » ni aux seuls prénoms. Elle marque le <strong>début d'une phrase</strong> et les <strong>noms propres</strong> : personnes (Mireille, Aïcha), lieux (Garoua, la Bénoué, le Cameroun, l'Afrique) et peuples ou habitants (les Peuls). Les langues (français, fulfulde), les adjectifs (camerounaise), les jours (vendredi) et les mois (mars) s'écrivent en minuscule. Mireille doit écrire : Mireille, Garoua, français, fulfulde, vendredi, mars.</p>",
      transfert: "<p>Corrige : « le Samedi 14 Juin, les élèves Bamilékés de ma classe ont chanté en Ghomala' à bafoussam. » <em>(Le samedi 14 juin, les élèves bamilékés — adjectif — ont chanté en ghomala' à Bafoussam.)</em></p>"
    },
    apc: { situation: "La fiche de présentation de Mireille contient six erreurs de majuscule.", tache: "Énonce les règles d'emploi de la majuscule et corrige la fiche." },
    revision: ["Majuscule au premier mot de chaque phrase.", "Majuscule aux noms propres : personnes, lieux, peuples.", "Les Camerounais (nom) / camerounais (adjectif).", "Langues, jours, mois : minuscule.", "Après une virgule : minuscule, sauf nom propre."],
    exo: "<p>Recopie en plaçant les majuscules : « ce lundi, paul et ses cousins douala sont partis à limbé. ils parlent anglais et douala. » <em>(Ce lundi, Paul et ses cousins douala — adjectif, ou Douala s'il s'agit des habitants — sont partis à Limbé. Ils parlent anglais et douala.)</em></p>",
    quiz: A.qcm([
      ["Le premier mot d'une phrase prend :", "toujours une majuscule", "une majuscule s'il est important", "une minuscule", "Règle de début de phrase."],
      ["« garoua » doit s'écrire :", "Garoua", "garoua", "GAROUA", "Nom de ville."],
      ["« Je parle (français) » :", "français", "Français", "FRANÇAIS", "Langue : minuscule."],
      ["Les habitants du Cameroun sont les :", "Camerounais", "camerounais", "Camerounaises seulement", "Nom d'habitants : majuscule."],
      ["« Une amie (camerounaise) » :", "camerounaise", "Camerounaise", "CAMEROUNAISE", "Adjectif : minuscule."],
      ["Les jours de la semaine s'écrivent :", "en minuscule", "avec une majuscule", "en capitales", "vendredi."],
      ["« le 6 (mars) » :", "mars", "Mars", "MARS", "Mois : minuscule."],
      ["« la Bénoué » prend une majuscule car c'est :", "un nom propre de fleuve", "un mot important", "un début de phrase", "Lieu unique."],
      ["Après une virgule, on écrit :", "une minuscule, sauf nom propre", "toujours une majuscule", "toujours une minuscule", "La phrase continue."],
      ["« les Peuls » prend une majuscule car c'est :", "le nom d'un peuple", "une langue", "un adjectif", "Nom de peuple."]
    ])
  });

  /* ═══════════ 6e FRANÇAIS r6 — LE PORTRAIT MORAL ═══════════ */
  A.poser("6e-fr-portrait-moral", {
    c: "6e", m: "francais", rang: 6, titre: "Rédiger le portrait moral d'une personne", duree: 45,
    accroche: "« Ma grand-mère est gentille, gentille et très gentille. » Brice a obtenu 8/20 à son portrait : la note dit « On ne la voit pas agir ».",
    intro: "Les deux portraits d'une même grand-mère, écrits par Brice et par sa sœur Nadège, sont ton corpus et ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["distinguer portrait physique et portrait moral", "employer un vocabulaire précis des qualités et des défauts", "prouver chaque trait de caractère par un acte ou une parole", "organiser un portrait moral en paragraphes"],
    enquete: {
      titre: "Deux portraits de Mama Ngo",
      svg: A.svg(640, 200, "Deux copies côte à côte : celle de Brice, courte, notée 8 sur 20 ; celle de Nadège, plus longue, notée 16 sur 20",
        rect(0, 0, 640, 200, "#FAFAF5") + rect(30, 20, 270, 165, "#fff", { st: "#D7CCC8" }) + rect(340, 20, 270, 165, "#fff", { st: "#D7CCC8" }) +
        txt(50, 44, "Brice", { s: 13, a: "start" }) + txt(282, 46, "8/20", { s: 15, a: "end", c: K.ROUGE }) + [70, 92, 114].map(function (y) { return seg(50, y, 280, y, "#BDBDBD", 4); }).join("") + txt(165, 160, "« On ne la voit pas agir. »", { s: 11, c: K.ROUGE }) +
        txt(360, 44, "Nadège", { s: 13, a: "start" }) + txt(592, 46, "16/20", { s: 15, a: "end", c: K.VERT }) + [70, 84, 98, 112, 126, 140].map(function (y, i) { return seg(360, y, i % 3 === 2 ? 520 : 590, y, "#BDBDBD", 4); }).join("") + txt(475, 170, "« Chaque qualité est prouvée. »", { s: 11, c: K.VERT })),
      legende: "Deux portraits de la même grand-mère, Mama Ngo, rendus le même jour au collège d'Edéa.",
      contexte: "<p>Le professeur a demandé : <em>« Faites le portrait moral d'une personne de votre famille que vous admirez. »</em> Brice et sa sœur Nadège ont choisi la même personne : leur grand-mère, Mama Ngo, qui vend du poisson fumé au marché d'Edéa. Brice obtient <strong>8/20</strong>, Nadège <strong>16/20</strong>.</p>",
      documents: [{ t: "Le corpus annoté : la copie de Brice", html: "<p>« Ma grand-mère s'appelle Mama Ngo. Elle est <u>petite</u> et elle a les <u>cheveux blancs</u>. Elle est gentille, gentille et très gentille. Elle est aussi bien. » <em>(annotations : soulignés = portrait physique, hors sujet ; « gentille » répété ; « bien » trop vague ; aucune preuve)</em></p>" },
        { t: "Le corpus annoté : la copie de Nadège", html: "<p>« Mama Ngo est d'abord une femme <strong>généreuse</strong>. <em>[qualité]</em> Chaque soir, elle met de côté deux poissons pour la veuve du quartier, sans jamais le dire à personne. <em>[preuve par un acte]</em> Elle est aussi <strong>courageuse</strong> : levée à quatre heures, elle marche jusqu'au fleuve pour acheter le poisson, même pendant la saison des pluies. <em>[qualité + preuve]</em> Pourtant, elle peut être <strong>têtue</strong> : quand le médecin lui a conseillé de se reposer, elle a répondu : “Le marché ne m'attendra pas !” <em>[défaut + preuve par une parole]</em> C'est pour sa générosité que je l'admire le plus. <em>[sentiment du narrateur]</em> »</p>" }],
      question: "Pourquoi le portrait de Nadège réussit-il là où celui de Brice échoue ?",
      tache: "Compare les deux copies, relève ce qui fait un bon portrait moral, puis réécris le portrait de Brice.",
      hypotheses: ["Brice : Nadège a eu une meilleure note parce que son texte est plus long.", "Son ami : il suffit de remplacer « gentille » par des mots plus savants.", "Le professeur : un portrait moral nomme des traits de caractère précis et prouve chacun par un acte ou une parole, en paragraphes organisés."]
    },
    parties: [
      { t: "Portrait physique ou portrait moral ?",
        html: "<p><strong>Observe les deux copies.</strong> 1. Quels mots de Brice décrivent le corps de sa grand-mère ? 2. Quels mots de Nadège décrivent son caractère ? 3. Quel portrait répond à la consigne ?</p>" +
          def("Portrait physique", "Il décrit l'<strong>apparence</strong> d'une personne : taille, visage, cheveux, vêtements, démarche, voix.") +
          def("Portrait moral", "Il décrit le <strong>caractère</strong> d'une personne : ses qualités, ses défauts, ses habitudes, sa façon d'agir avec les autres.") +
          tableau(["Portrait physique", "Portrait moral"], [["petite, cheveux blancs", "généreuse, courageuse, têtue"], ["un pagne fleuri", "elle aide la veuve du quartier"], ["une voix grave", "elle répond avec franchise"]]) +
          attention("Le portrait moral peut contenir une ou deux touches physiques, mais l'essentiel doit porter sur le caractère, sinon la copie est hors sujet."),
        planches: [A.pl3("Ce qu'on voit et ce qu'on devine", "Fais tourner le personnage : le socle gris porte le physique (ce qu'on voit) ; les blocs de couleur au-dessus portent le caractère (ce qu'on devine par les actes). Écarte-les pour séparer les deux portraits.",
          { h: 300, rx: -22, ry: 24, echelle: 1.25, dy: 0, alt: "Personnage stylisé sur un socle gris, entouré de blocs colorés portant des qualités", eclate: "Séparer physique et moral",
            objets: [{ f: "cylindre", c: [0, 0, 0], r: 90, h: 14, n: 24, coul: "#B0BEC5", dessus: "#CFD8DC" }, { f: "cylindre", c: [0, 14, 0], r: 22, r2: 14, h: 70, n: 14, coul: "#8D6E63" }, { f: "sphere", c: [0, 100, 0], r: 18, coul: "#6D4C41" }, { f: "sphere", c: [0, 114, 0], r: 12, coul: "#ECEFF1" },
              { f: "boite", c: [-90, 120, 0], d: [70, 26, 30], coul: K.VERT, dessus: "#66BB6A", ec: [-50, 30, 0] }, { f: "boite", c: [90, 120, 0], d: [70, 26, 30], coul: K.BLEU, dessus: "#5C7FC4", ec: [50, 30, 0] }, { f: "boite", c: [0, 160, 0], d: [70, 26, 30], coul: K.ORANGE, dessus: "#FFB74D", ec: [0, 50, 0] }],
            etiquettes: [{ p: [0, 7, 90], t: "physique : petite, cheveux blancs", cote: "g" }, { p: [-90, 134, 0], t: "généreuse", cote: "g", ec: [-50, 30, 0] }, { p: [90, 134, 0], t: "courageuse", cote: "d", ec: [50, 30, 0] }, { p: [0, 174, 0], t: "têtue (défaut)", cote: "d", ec: [0, 50, 0] }] })],
        fil: { html: "<p>La moitié de la copie de Brice décrit le physique (« petite », « cheveux blancs ») : elle s'écarte de la consigne. La copie de Nadège est plus longue, mais ce n'est pas la longueur qui compte : une copie longue qui ne décrirait que le physique serait aussi hors sujet.</p>", verdicts: [[0, "rejetee", "La longueur ne suffit pas : une longue copie sur le physique resterait hors sujet."]] },
        retenir: "Portrait physique : l'apparence. Portrait moral : le caractère." },
      { t: "Nommer et prouver chaque trait",
        html: def("Trait de caractère", "Qualité ou défaut nommé par un adjectif ou un nom précis : généreux (la générosité), courageux, patient, franc, travailleur ; égoïste, paresseux, têtu, colérique.") +
          formule("Un trait = un adjectif précis + une preuve (un acte ou une parole)") +
          ex("Nadège", "« généreuse » + « elle met de côté deux poissons pour la veuve du quartier » (acte) ; « têtue » + « Le marché ne m'attendra pas ! » (parole).") +
          tableau(["Mot vague", "Mots précis"], [["gentille", "généreuse, serviable, douce, attentionnée"], ["bien", "honnête, travailleuse, juste"], ["méchant", "colérique, moqueur, égoïste"], ["fort", "courageux, endurant, déterminé"]]) +
          astuce("Montre plutôt que dire : au lieu d'écrire « elle est courageuse », raconte qu'elle se lève à quatre heures pour marcher jusqu'au fleuve sous la pluie ; le lecteur le comprend tout seul.") +
          attention("Un mot savant sans preuve reste une simple affirmation. « Elle est altruiste » ne vaut pas mieux que « gentille » si l'on ne voit pas la personne agir."),
        planches: [A.pl2("La formule d'un trait de caractère", "Chaque trait de Nadège suit la même formule : un adjectif précis, puis la preuve par un acte ou par une parole.", 640, 210, "Trois lignes : un adjectif précis relié à sa preuve, acte ou parole",
          (function () {
            var s = "", L = [["généreuse", "acte : deux poissons pour la veuve", K.VERT], ["courageuse", "acte : debout à 4 h, même sous la pluie", K.BLEU], ["têtue", "parole : « Le marché ne m'attendra pas ! »", K.ORANGE]];
            L.forEach(function (l, i) { var y = 30 + i * 58; s += rect(30, y, 150, 40, l[2], { rx: 10 }) + txt(105, y + 26, l[0], { s: 14, c: "#fff" }) + txt(205, y + 27, "+", { s: 20 }) + rect(230, y, 380, 40, "#F5F5F5", { rx: 10, st: l[2] }) + txt(420, y + 26, l[1], { s: 12.5 }); });
            return s + txt(105, 20, "trait précis", { s: 11, c: K.GRIS }) + txt(420, 20, "preuve", { s: 11, c: K.GRIS });
          })())],
        fil: { html: "<p>Remplacer « gentille » par « altruiste » ne changerait rien : le professeur reproche à Brice qu'« on ne la voit pas agir ». Chez Nadège, chaque qualité est suivie d'un acte ou d'une parole qui la prouve.</p>", verdicts: [[1, "precisee", "Le mot précis est nécessaire, mais il doit être prouvé par un acte ou une parole."]] },
        retenir: "Un trait = un mot précis + une preuve (acte ou parole)." },
      { t: "Organiser le portrait moral",
        html: methode("Plan du portrait moral", ["introduction : présenter la personne en une phrase (nom, lien, situation) ;", "un paragraphe par trait de caractère : le trait, puis sa preuve ;", "un défaut au plus, pour rendre le portrait vivant et nuancé ;", "conclusion : ton sentiment ou ce que tu admires le plus."]) +
          formule("Introduction + 2 ou 3 traits prouvés (dont 1 défaut) + sentiment final") +
          tableau(["Connecteurs pour enchaîner", "Rôle"], [["d'abord, avant tout", "premier trait"], ["de plus, aussi, en outre", "trait suivant"], ["pourtant, cependant, mais", "introduire un défaut"], ["c'est pourquoi, voilà pourquoi", "conclure"]]) +
          ex("Le portrait de Brice réécrit", "« Mama Ngo, ma grand-mère, vend du poisson fumé au marché d'Edéa. Elle est avant tout <strong>patiente</strong> : quand j'ai renversé tout son plateau de poisson, elle m'a seulement dit : “Ramasse, on recommence.” Elle est aussi <strong>travailleuse</strong> : elle fume elle-même le poisson le soir, après sa journée au marché. Cependant, elle est un peu <strong>bavarde</strong> : elle raconte la même histoire à chaque client. C'est sa patience que j'aime le plus. »"),
        planches: [A.pl2("Le plan du portrait de Nadège", "Une introduction, deux qualités prouvées, un défaut introduit par « pourtant », et le sentiment final : quatre étapes, quatre couleurs.", 640, 200, "Frise en quatre étapes : introduction, qualités prouvées, défaut, sentiment final",
          (function () {
            var s = "", L = [["présenter", "Mama Ngo, ma grand-mère", K.GRIS], ["2 qualités prouvées", "généreuse, courageuse", K.VERT], ["1 défaut", "pourtant… têtue", K.ORANGE], ["sentiment", "je l'admire…", K.VIOLET]];
            L.forEach(function (l, i) { var x = 20 + i * 155; s += rect(x, 60, 140, 70, l[2], { rx: 12 }) + txt(x + 70, 92, l[0], { s: 13, c: "#fff" }) + txt(x + 70, 114, l[1], { s: 10.5, c: "#fff", w: 500 }) + (i < 3 ? A.fleche(x + 142, 95, x + 153, 95, K.GRIS) : ""); });
            return s + txt(320, 40, "le plan d'un portrait moral réussi", { s: 13 }) + txt(320, 165, "connecteurs : d'abord · aussi · pourtant · c'est pourquoi", { s: 12, c: K.GRIS });
          })())],
        fil: { html: "<p>La copie de Nadège suit un plan : présentation, deux qualités prouvées, un défaut introduit par « pourtant », puis son sentiment. Brice répète un seul mot vague sans preuve ni plan. Le professeur avait raison.</p>", verdicts: [[2, "validee", "Traits précis, prouvés par des actes ou des paroles, organisés en paragraphes."]] },
        retenir: "Plan : présentation, traits prouvés (dont un défaut), sentiment final." }
    ],
    denouement: {
      titre: "Montrer Mama Ngo en train d'agir",
      etapes: ["La longueur n'est pas le critère : Brice décrit surtout le physique, hors sujet (indice 1).", "Un mot savant ne suffit pas : chaque trait doit être prouvé par un acte ou une parole (indice 2).", "Nadège organise : présentation, qualités, défaut, sentiment (indice 3)."],
      formules: [F("Un trait réussi", "adjectif précis + preuve", "généreuse + deux poissons pour la veuve"), F("Preuve par une parole", "défaut + réplique", "têtue + « Le marché ne m'attendra pas ! »"), F("Plan", "intro + traits + défaut + sentiment", "4 étapes"), F("Nombre de traits", "2 ou 3 qualités + 1 défaut", "portrait nuancé")],
      reponse: "<p>Nadège ne réussit pas parce que son texte est plus long, ni parce qu'elle emploie des mots savants. Elle respecte la consigne (le caractère, pas l'apparence), nomme des traits <strong>précis</strong> (généreuse, courageuse, têtue) et <strong>prouve</strong> chacun par un acte (les poissons pour la veuve, le lever à quatre heures) ou une parole (« Le marché ne m'attendra pas ! »). Elle organise le tout : présentation, qualités, un défaut introduit par « pourtant », puis son sentiment. Brice décrit surtout le physique et répète « gentille » sans jamais montrer sa grand-mère en train d'agir.</p>",
      transfert: "<p>Fais en huit à dix lignes le portrait moral d'un camarade, d'un voisin ou d'un enseignant : deux qualités et un défaut, chacun prouvé par un acte ou une parole. Souligne les adjectifs de caractère et encadre les preuves.</p>"
    },
    apc: { situation: "Deux portraits de la même grand-mère ont reçu 8/20 et 16/20.", tache: "Compare-les, dégage les règles du portrait moral et réécris le plus faible." },
    revision: ["Portrait physique : apparence ; portrait moral : caractère.", "Un trait de caractère = un mot précis.", "Chaque trait est prouvé par un acte ou une parole.", "Un défaut rend le portrait nuancé.", "Plan : présentation, traits prouvés, sentiment final."],
    exo: "<p>Pour chaque mot vague, propose un mot précis et une preuve : « Mon oncle est bien. » « Ma voisine est méchante. » <em>(Exemples : honnête — il a rendu le billet de 10 000 F trouvé au marché ; moqueuse — elle imite la démarche des passants.)</em></p>",
    quiz: A.qcm([
      ["Le portrait moral décrit :", "le caractère d'une personne", "son apparence", "sa maison", "Qualités et défauts."],
      ["« Elle a les cheveux blancs » relève du portrait :", "physique", "moral", "historique", "Apparence."],
      ["Un mot plus précis que « gentille » :", "généreuse", "bien", "sympa", "Mot de caractère précis."],
      ["Une preuve par un acte :", "elle met de côté deux poissons pour la veuve", "elle est généreuse", "elle est petite", "On la voit agir."],
      ["« Le marché ne m'attendra pas ! » prouve un trait par :", "une parole", "un acte", "un geste physique", "Réplique."],
      ["Un défaut dans un portrait :", "le rend nuancé et vivant", "est interdit", "remplace les qualités", "Un au plus."],
      ["Le connecteur qui introduit un défaut :", "pourtant", "d'abord", "de plus", "Opposition."],
      ["La conclusion d'un portrait moral exprime :", "le sentiment du narrateur", "l'âge de la personne", "un nouveau trait", "Ce qu'on admire."],
      ["Remplacer « gentille » par « altruiste » sans preuve :", "ne suffit pas", "garantit une bonne note", "rend le texte hors sujet", "Il faut prouver."],
      ["« Montrer plutôt que dire » signifie :", "raconter un acte qui révèle le trait", "dessiner la personne", "répéter l'adjectif", "Le lecteur déduit."]
    ])
  });

  /* ═══════════ 5e FRANÇAIS r6 — LA DESCRIPTION ENRICHIE DE L'EXPRESSION DES SENTIMENTS ═══════════ */
  A.poser("5e-fr-description-sentiments", {
    c: "5e", m: "francais", rang: 6, titre: "La description enrichie de l'expression des sentiments", duree: 45,
    accroche: "Même cour d'école, même manguier, même pluie : la description de Samuel donne envie de pleurer, celle de Grâce donne envie de rire. Comment un même lieu peut-il changer d'humeur ?",
    intro: "Deux descriptions de la même cour de récréation, écrites par Samuel et Grâce, élèves de 5e à Sangmélima, sont ton corpus et ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["repérer les sentiments exprimés dans une description", "identifier les procédés qui expriment un sentiment (vocabulaire, comparaisons, sens, rythme)", "choisir des mots en accord avec un sentiment", "rédiger une description qui exprime un sentiment"],
    enquete: {
      titre: "Une cour, deux humeurs",
      svg: A.svg(640, 200, "La même cour d'école dessinée deux fois : à gauche en gris sous la pluie, à droite en couleurs vives sous la pluie avec des enfants qui jouent",
        (function () {
          var s = rect(0, 0, 320, 200, "#90A4AE") + rect(320, 0, 320, 200, "#B3E5FC") + rect(0, 150, 320, 50, "#78909C") + rect(320, 150, 320, 50, "#A1887F");
          s += "<rect x='140' y='80' width='14' height='72' fill='#5D4037'/><circle cx='147' cy='70' r='42' fill='#607D8B'/>" + "<rect x='460' y='80' width='14' height='72' fill='#6D4C41'/><circle cx='467' cy='70' r='42' fill='#43A047'/>";
          for (var i = 0; i < 14; i++) { s += seg(20 + i * 22, 10 + (i % 3) * 14, 14 + i * 22, 26 + (i % 3) * 14, "#ECEFF1", 1.5) + seg(340 + i * 22, 10 + (i % 3) * 14, 334 + i * 22, 26 + (i % 3) * 14, "#fff", 1.5); }
          s += "<circle cx='250' cy='160' r='7' fill='#455A64'/><rect x='245' y='167' width='10' height='18' fill='#455A64'/>";
          [[380, "#E53935"], [540, "#FDD835"], [580, "#1E88E5"]].forEach(function (p) { s += "<circle cx='" + p[0] + "' cy='150' r='7' fill='#6D4C41'/><rect x='" + (p[0] - 6) + "' y='157' width='12' height='20' fill='" + p[1] + "'/>"; });
          return s + txt(160, 194, "la cour de Samuel", { s: 11, c: "#fff" }) + txt(480, 194, "la cour de Grâce", { s: 11, c: "#fff" });
        })()),
      legende: "Le même lieu, le même jour de pluie, vu par deux élèves dans deux états d'esprit différents.",
      contexte: "<p>Le professeur a demandé : <em>« Décrivez la cour du collège un jour de pluie, en exprimant ce que vous ressentez. »</em> Samuel venait d'apprendre que son meilleur ami quittait le collège ; Grâce venait de recevoir la meilleure note de la classe. Leurs descriptions parlent du même lieu.</p>",
      documents: [{ t: "Le corpus annoté : la description de Samuel", html: "<p>« La pluie <strong>tombait sans fin</strong> sur la cour <strong>déserte</strong>. <em>[vocabulaire du vide]</em> Le vieux manguier <strong>pleurait</strong> ses feuilles une à une. <em>[personnification]</em> Le ciel était <strong>gris comme un pagne délavé</strong>. <em>[comparaison]</em> J'entendais seulement le <strong>clapotis triste</strong> des gouttes dans les flaques. <em>[ouïe]</em> Je me sentais <strong>seul</strong>, <strong>si seul</strong>. <em>[sentiment nommé, répétition]</em> »</p>" },
        { t: "Le corpus annoté : la description de Grâce", html: "<p>« Quelle pluie ! <em>[phrase exclamative]</em> Elle <strong>dansait</strong> sur la cour, <strong>pétillait</strong> dans les flaques <strong>comme de la limonade</strong>. <em>[personnification, comparaison]</em> Le manguier, <strong>lavé</strong>, brillait d'un vert <strong>éclatant</strong>. <em>[vue, couleurs vives]</em> Une <strong>odeur de terre mouillée</strong> montait du sol <em>[odorat]</em> et mon cœur <strong>bondissait de joie</strong>. <em>[sentiment nommé]</em> »</p>" }],
      question: "Comment Samuel et Grâce font-ils ressentir deux sentiments opposés en décrivant le même lieu ?",
      tache: "Relève les procédés qui expriment la tristesse et la joie, puis rédige ta propre description chargée d'un sentiment.",
      hypotheses: ["Samuel : il suffit d'écrire le nom du sentiment (« j'étais triste ») pour l'exprimer.", "Un camarade : ce sont les objets décrits qui changent ; Grâce a décrit d'autres choses que Samuel.", "Le professeur : on exprime un sentiment par le choix des mots, les comparaisons, les sensations et le type de phrase, qui colorent tout le lieu."]
    },
    parties: [
      { t: "Repérer les sentiments dans une description",
        html: "<p><strong>Observe le corpus.</strong> 1. Quels éléments du lieu apparaissent dans les deux textes ? 2. Relève les mots qui disent directement le sentiment. 3. Relève les mots qui le suggèrent sans le nommer.</p>" +
          def("Description subjective", "Une description est <strong>subjective</strong> quand elle montre le lieu à travers les sentiments de celui qui décrit. Le même lieu peut alors paraître triste, joyeux, inquiétant ou paisible.") +
          def("Sentiment nommé ou suggéré", "Le sentiment est <strong>nommé</strong> quand il est dit directement (« je me sentais seul », « mon cœur bondissait de joie »). Il est <strong>suggéré</strong> quand les mots du décor le font ressentir sans le dire (« la cour déserte », « la pluie dansait »).") +
          formule("même lieu + regard d'une personne émue → description subjective") +
          tableau(["Élément commun", "Samuel (tristesse)", "Grâce (joie)"], [["la pluie", "tombait sans fin", "dansait, pétillait"], ["le manguier", "pleurait ses feuilles", "lavé, brillait d'un vert éclatant"], ["les flaques", "clapotis triste", "comme de la limonade"]]),
        planches: [A.pl3("Le même décor, deux éclairages", "Fais tourner la cour : à gauche, le manguier sous un ciel gris (tristesse) ; à droite, le même manguier en couleurs vives (joie). Seul l'éclairage, c'est-à-dire le regard, a changé.",
          { h: 300, rx: -26, ry: 18, echelle: 0.9, dy: 30, alt: "Deux cours identiques en relief : l'une grise, l'autre aux couleurs vives, avec un manguier chacune",
            objets: [{ f: "boite", c: [-150, -4, 0], d: [240, 8, 200], coul: "#78909C", dessus: "#90A4AE" }, { f: "boite", c: [150, -4, 0], d: [240, 8, 200], coul: "#A1887F", dessus: "#BCAAA4" },
              { f: "cylindre", c: [-150, 0, 0], r: 9, h: 70, n: 10, coul: "#5D4037" }, { f: "sphere", c: [-150, 100, 0], r: 48, coul: "#607D8B" }, { f: "cylindre", c: [150, 0, 0], r: 9, h: 70, n: 10, coul: "#6D4C41" }, { f: "sphere", c: [150, 100, 0], r: 48, coul: "#43A047" },
              { f: "cylindre", c: [-210, 0, 60], r: 30, h: 2, n: 16, coul: "#546E7A" }, { f: "cylindre", c: [90, 0, 60], r: 30, h: 2, n: 16, coul: "#4FC3F7" }, { f: "sphere", c: [-100, 180, 0], r: 26, coul: "#B0BEC5" }, { f: "sphere", c: [180, 175, 0], r: 22, coul: "#FFD54F" }],
            etiquettes: [{ p: [-150, 150, 0], t: "Samuel : « pleurait ses feuilles »", cote: "g" }, { p: [150, 150, 0], t: "Grâce : « vert éclatant »", cote: "d" }, { p: [-210, 2, 60], t: "« clapotis triste »", cote: "g" }, { p: [90, 2, 60], t: "« comme de la limonade »", cote: "d" }] })],
        fil: { html: "<p>Les deux élèves décrivent les mêmes éléments : la pluie, le manguier, les flaques. Ce ne sont pas les objets qui changent, mais la manière de les dire.</p>", verdicts: [[1, "rejetee", "Pluie, manguier, flaques : les mêmes éléments apparaissent dans les deux textes."]] },
        retenir: "Une description subjective montre le lieu à travers un sentiment, nommé ou suggéré." },
      { t: "Les procédés qui expriment un sentiment",
        html: def("Procédés d'expression des sentiments", "Pour faire ressentir un sentiment, on joue sur : le <strong>vocabulaire</strong> (mots mélioratifs ou péjoratifs, couleurs vives ou ternes) ; les <strong>images</strong> (comparaison avec « comme », personnification) ; les <strong>sensations</strong> (vue, ouïe, odorat, toucher, goût) ; le <strong>type de phrase</strong> (exclamative, répétition, rythme).") +
          formule("sentiment = vocabulaire + images + sensations + type de phrase") +
          tableau(["Procédé", "Tristesse (Samuel)", "Joie (Grâce)"], [["vocabulaire", "déserte, sans fin, triste", "éclatant, lavé, bondissait"], ["comparaison", "gris comme un pagne délavé", "comme de la limonade"], ["personnification", "le manguier pleurait", "la pluie dansait"], ["sensation", "ouïe : le clapotis", "odorat : la terre mouillée"], ["phrase", "répétition : seul, si seul", "exclamation : Quelle pluie !"]]) +
          attention("Nommer le sentiment (« j'étais triste ») ne suffit pas : sans les procédés, le décor reste neutre et le lecteur ne ressent rien."),
        planches: [A.pl2("La boîte à outils du sentiment", "Quatre familles de procédés, chacune illustrée par un exemple tiré des deux copies.", 640, 210, "Quatre cases : vocabulaire, images, sensations, type de phrase, avec des exemples",
          (function () {
            var s = "", L = [["vocabulaire", "déserte / éclatant", K.BLEU], ["images", "pleurait / comme de la limonade", K.VIOLET], ["sensations", "clapotis / odeur de terre", K.VERT], ["type de phrase", "seul, si seul / Quelle pluie !", K.ORANGE]];
            L.forEach(function (l, i) { var x = 30 + (i % 2) * 300, y = 20 + Math.floor(i / 2) * 95; s += rect(x, y, 280, 80, "#fff", { rx: 12, st: l[2] }) + rect(x, y, 280, 30, l[2], { rx: 12 }) + txt(x + 140, y + 20, l[0], { s: 13, c: "#fff" }) + txt(x + 140, y + 60, l[1], { s: 12.5 }); });
            return s;
          })())],
        fil: { html: "<p>Samuel nomme sa tristesse (« seul, si seul »), mais c'est surtout le décor qui la fait ressentir : la cour « déserte », le manguier qui « pleurait », le ciel « comme un pagne délavé ». Nommer le sentiment aide, mais ne suffit pas.</p>", verdicts: [[0, "precisee", "Nommer le sentiment ne suffit pas : vocabulaire, images, sensations et phrases le font ressentir."]] },
        retenir: "Vocabulaire, images, sensations et type de phrase colorent le lieu." },
      { t: "Rédiger une description chargée d'un sentiment",
        html: methode("Écrire une description subjective", ["choisir un seul sentiment dominant (joie, tristesse, peur, colère, calme) ;", "dresser la liste des éléments du lieu (3 ou 4 au plus) ;", "pour chacun, choisir un mot, une image ou une sensation accordés au sentiment ;", "organiser la description (de loin à près, de haut en bas, ou selon le regard) ;", "nommer le sentiment une fois, à la fin ou au début, et varier les types de phrases."]) +
          formule("1 sentiment dominant × 3 ou 4 éléments du lieu × 1 procédé par élément") +
          ex("La même cour, version peur", "« La pluie <strong>martelait</strong> la tôle du préau. Le manguier <strong>tordait ses bras noirs</strong> sous le vent, <strong>comme un géant menaçant</strong>. Un <strong>grondement sourd</strong> roulait au loin. Mon cœur <strong>battait à tout rompre</strong>. »") +
          astuce("Tous les mots doivent aller dans le même sens : un seul mot gai dans une description triste brouille l'impression.") +
          attention("Garde le temps du récit : en général l'imparfait pour une description au passé (« la pluie tombait »), ou le présent si tout le texte est au présent."),
        planches: [A.pl2("Un élément, trois humeurs", "Le même manguier, décrit avec des mots accordés à trois sentiments différents.", 640, 190, "Trois colonnes : tristesse, joie, peur, avec une description du manguier pour chacune",
          (function () {
            var s = "", L = [["tristesse", "le manguier pleurait ses feuilles", "#607D8B"], ["joie", "le manguier brillait d'un vert éclatant", "#43A047"], ["peur", "le manguier tordait ses bras noirs", "#37474F"]];
            L.forEach(function (l, i) { var x = 20 + i * 205; s += "<rect x='" + (x + 88) + "' y='70' width='12' height='50' fill='#5D4037'/><circle cx='" + (x + 94) + "' cy='60' r='32' fill='" + l[2] + "'/>" + txt(x + 94, 22, l[0], { s: 13, c: l[2] }) + rect(x, 130, 190, 46, "#F5F5F5", { rx: 8 }) + txt(x + 95, 158, l[1], { s: 10.5, w: 500 }); });
            return s;
          })())],
        fil: { html: "<p>Le professeur avait raison : Samuel et Grâce ont décrit le même lieu, mais chacun a choisi des mots, des images, des sensations et des phrases accordés à son sentiment. C'est cet accord de tous les procédés qui colore la cour.</p>", verdicts: [[2, "validee", "Vocabulaire, images, sensations et types de phrases accordés à un sentiment dominant."]] },
        retenir: "Un sentiment dominant, et tous les procédés accordés à lui." }
    ],
    denouement: {
      titre: "La même cour, deux regards",
      etapes: ["Les éléments décrits sont les mêmes : pluie, manguier, flaques (indice 1).", "Le sentiment passe par le vocabulaire, les images, les sensations, les phrases, pas seulement par son nom (indice 2).", "Tous les procédés s'accordent à un sentiment dominant (indice 3)."],
      formules: [F("Description subjective", "lieu + regard ému", "cour triste / cour joyeuse"), F("Procédés", "vocabulaire + images + sensations + phrase", "4 familles"), F("Comparaison", "élément + comme + image", "gris comme un pagne délavé"), F("Personnification", "objet + action humaine", "le manguier pleurait")],
      reponse: "<p>Samuel et Grâce décrivent les mêmes éléments (la pluie, le manguier, les flaques), mais à travers deux sentiments opposés. Samuel fait ressentir la tristesse par des mots du vide (« déserte », « sans fin »), une personnification (« le manguier pleurait »), une comparaison terne (« gris comme un pagne délavé »), un son (« clapotis triste ») et une répétition (« seul, si seul »). Grâce fait ressentir la joie par une exclamation (« Quelle pluie ! »), des personnifications vives (« dansait », « pétillait »), une comparaison gaie (« comme de la limonade »), des couleurs (« vert éclatant ») et une odeur (« terre mouillée »). Le sentiment ne vient pas seulement de son nom : il vient de l'accord de tous les procédés.</p>",
      transfert: "<p>Décris en six à huit lignes le marché de ton quartier un jour de fête, en exprimant la joie, puis réécris les deux premières lignes pour exprimer la peur. Souligne les procédés employés.</p>"
    },
    apc: { situation: "Deux élèves décrivent la même cour un jour de pluie : l'une est triste, l'autre joyeuse.", tache: "Relève les procédés qui expriment chaque sentiment et rédige ta propre description subjective." },
    revision: ["Description subjective : le lieu vu à travers un sentiment.", "Sentiment nommé ou suggéré.", "Procédés : vocabulaire, comparaison, personnification, sensations, types de phrases.", "Un sentiment dominant, des procédés accordés.", "Temps : l'imparfait pour une description au passé."],
    exo: "<p>Pour chaque phrase neutre, écris deux versions (joie, tristesse) : « Le soleil se couche sur le fleuve. » « La rue est pleine de monde. » <em>(Exemple : Le soleil embrase le fleuve comme une braise joyeuse / Le soleil s'éteint lentement sur le fleuve sombre.)</em></p>",
    quiz: A.qcm([
      ["Une description subjective montre le lieu :", "à travers les sentiments de celui qui décrit", "de façon neutre et objective", "sans adjectifs", "Le regard compte."],
      ["« Je me sentais seul » : le sentiment est :", "nommé", "suggéré", "absent", "Dit directement."],
      ["« La cour déserte » suggère :", "la tristesse", "la joie", "la colère", "Vocabulaire du vide."],
      ["« Le manguier pleurait ses feuilles » est :", "une personnification", "une comparaison", "une exclamation", "Action humaine prêtée à un arbre."],
      ["« Gris comme un pagne délavé » est :", "une comparaison", "une personnification", "une répétition", "Outil « comme »."],
      ["« Une odeur de terre mouillée » fait appel à :", "l'odorat", "l'ouïe", "le goût", "Sensation."],
      ["« Quelle pluie ! » est une phrase :", "exclamative", "interrogative", "impérative", "Point d'exclamation."],
      ["Dans les deux textes, les éléments décrits sont :", "les mêmes", "tous différents", "absents", "Pluie, manguier, flaques."],
      ["Pour exprimer un sentiment, il faut que les procédés soient :", "accordés à un seul sentiment dominant", "variés et contradictoires", "absents", "Cohérence."],
      ["Une description au passé emploie surtout :", "l'imparfait", "le futur", "l'impératif", "Temps de la description."]
    ])
  });
})();
