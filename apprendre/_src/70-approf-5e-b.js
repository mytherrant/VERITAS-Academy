/* Leçons APPROFONDIES — lot 2c (22/12/2026) : 5e Informatique r4, r5 ; 5e Géographie r2, r3.
   Remplacent les versions courtes de 66-inter-5e-a.js / 66-inter-5e-b.js. Outils : 70-approf-00-outils.js.
   Géographie : chiffres mondiaux arrondis (ordre de grandeur, vers 2023), signalés comme tels. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }

  /* ═══════════ 5e INFORMATIQUE r4 — APPRENDRE À ÉCHANGER AVEC UNE IA ═══════════ */
  var BRIQUES = [["tâche", "Explique-moi…", K.BLEU], ["sujet précis", "l'addition de 1/3 et 1/4", K.VIOLET], ["niveau", "pour un élève de 5e", K.VERT], ["format", "en 3 étapes avec un exemple", K.ORANGE], ["limites", "sans faire mon exercice", K.ROUGE]];
  A.poser("5e-info-echanger-ia", {
    c: "5e", m: "info", rang: 4, titre: "Apprendre à échanger avec une IA", duree: 40,
    accroche: "Ndongo tape « Explique » et reçoit un texte sur l'histoire des fractions en Égypte ancienne. Sa sœur tape trois lignes et obtient exactement l'aide dont elle a besoin.",
    intro: "Les trois requêtes que Ndongo et sa sœur Mbassi ont envoyées au même assistant d'IA, pour le même exercice de fractions, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["définir une requête (consigne donnée à une IA)", "construire une requête avec ses cinq éléments", "évaluer et améliorer une requête", "garder un regard critique et prudent"],
    enquete: {
      titre: "Trois requêtes, trois réponses",
      svg: A.svg(640, 200, "Trois requêtes tapées dans un assistant d'IA, de plus en plus précises, avec la note de chaque réponse",
        rect(0, 0, 640, 200, "#F5F7FB") + [["Ndongo (1)", "Explique.", "réponse hors sujet", K.ROUGE], ["Ndongo (2)", "Explique les fractions.", "réponse trop générale", K.ORANGE], ["Mbassi", "Explique-moi comment additionner 1/3 et 1/4, pour un élève de 5e, en 3 étapes avec un exemple, sans faire mon exercice.", "réponse utile", K.VERT]].map(function (l, i) {
          var y = 14 + i * 60; return rect(20, y, 600, 50, "#fff", { rx: 10, st: "#CFD8DC" }) + txt(34, y + 20, l[0] + " :", { s: 12, a: "start" }) + txt(34, y + 38, l[1].length > 70 ? l[1].slice(0, 70) + "…" : l[1], { s: 11.5, a: "start", w: 500 }) + txt(606, y + 20, l[2], { s: 11.5, a: "end", c: l[3] }); }).join("")),
      legende: "Le même assistant d'IA, trois requêtes : seule la dernière donne une aide utile.",
      contexte: "<p>Ndongo, élève de 5e à Kribi, doit additionner des fractions de dénominateurs différents. Il demande de l'aide à un assistant d'IA : « <strong>Explique.</strong> » La réponse parle de l'histoire des fractions. Il essaie : « <strong>Explique les fractions.</strong> » La réponse fait deux pages et ne parle pas d'addition. Sa sœur Mbassi écrit une requête plus longue et obtient en dix lignes la méthode, un exemple et un exercice d'entraînement.</p>",
      documents: [{ t: "La grille de l'enseignant d'informatique", html: tableau(["Requête", "Tâche", "Sujet précis", "Niveau", "Format", "Limites", "Score"], [["Ndongo (1)", "oui", "non", "non", "non", "non", "1/5"], ["Ndongo (2)", "oui", "à moitié", "non", "non", "non", "1/5"], ["Mbassi", "oui", "oui", "oui", "oui", "oui", "5/5"]]) },
        { t: "Les avis", html: "<p>Ndongo : « Cette IA est nulle. » Un camarade : « Il faut écrire le plus long possible. »</p>" }],
      question: "Pourquoi la même IA a-t-elle donné une réponse inutile à Ndongo et une réponse utile à Mbassi ?",
      tache: "Découvre les éléments d'une bonne requête, évalue les trois requêtes et réécris celle de Ndongo.",
      hypotheses: ["Ndongo : l'IA est mauvaise, elle ne comprend rien.", "Un camarade : plus une requête est longue, meilleure est la réponse.", "Mbassi : une bonne requête précise la tâche, le sujet, le niveau, le format et les limites ; l'IA ne devine pas ce qu'on ne lui dit pas."]
    },
    parties: [
      { t: "Qu'est-ce qu'une requête ?",
        html: def("Requête (ou consigne, ou prompt)", "Texte qu'on écrit à un assistant d'IA pour lui demander quelque chose. L'IA répond <strong>seulement à partir de ce qu'on lui écrit</strong> : elle ne connaît ni ta classe, ni ta leçon, ni ton exercice si tu ne les lui dis pas.") +
          ex("« Explique. »", "Expliquer quoi ? À qui ? Comment ? L'IA a dû deviner : elle a choisi un sujet au hasard (l'histoire des fractions).") +
          formule("requête vague → l'IA devine → réponse au hasard · requête précise → réponse adaptée") +
          attention("Quand une réponse est mauvaise, regarde d'abord ta requête avant d'accuser la machine."),
        planches: [A.pl3("La tour de la requête", "Fais tourner la tour, puis écarte les briques : chaque brique est un élément de la requête de Mbassi. La requête « Explique. » de Ndongo n'a que la brique bleue : la tour ne tient pas.",
          { h: 320, rx: -24, ry: 26, echelle: 0.95, dy: 40, alt: "Tour de cinq briques colorées empilées, chacune portant un élément de requête", eclate: "Écarter les briques",
            objets: [sol(380, 200)].concat(BRIQUES.map(function (b, i) { return { f: "boite", c: [0, 18 + i * 38, 0], d: [180 - i * 16, 34, 90], coul: b[2], dessus: "#ECEFF1", ec: [(i % 2 ? 1 : -1) * 70, i * 12, 0] }; })).concat([{ f: "boite", c: [-150, 18, 40], d: [70, 34, 50], coul: K.BLEU, dessus: "#ECEFF1" }]),
            etiquettes: BRIQUES.map(function (b, i) { return { p: [(i % 2 ? 1 : -1) * (90 - i * 8), 18 + i * 38, 0], t: (i + 1) + ". " + b[0] + " : " + b[1], cote: i % 2 ? "d" : "g", ec: [(i % 2 ? 1 : -1) * 70, i * 12, 0] }; }).concat([{ p: [-150, 36, 40], t: "Ndongo : une seule brique", cote: "g" }]) })],
        fil: { html: "<p>Avec la même IA, Mbassi a obtenu une réponse utile : la machine n'est donc pas « nulle ». Ce qui change, c'est la requête : « Explique. » ne dit ni le sujet, ni le niveau, ni ce qu'on attend.</p>", verdicts: [[0, "rejetee", "La même IA a bien répondu à Mbassi : c'est la requête de Ndongo qui était vague."]] },
        retenir: "L'IA répond à ce qu'on lui écrit : elle ne devine pas le reste." },
      { t: "Les cinq éléments d'une bonne requête",
        html: tableau(["Élément", "Question à se poser", "Exemple de Mbassi"], [["la tâche", "Que doit faire l'IA ?", "Explique-moi…"], ["le sujet précis", "Sur quoi exactement ?", "comment additionner 1/3 et 1/4"], ["le niveau", "Pour qui ?", "pour un élève de 5e"], ["le format", "Sous quelle forme ?", "en 3 étapes avec un exemple"], ["les limites", "Que ne doit-elle pas faire ?", "sans faire mon exercice à ma place"]]) +
          formule("Score d'une requête = nombre d'éléments présents sur 5") +
          ex("Les trois requêtes", "« Explique. » : 1/5. « Explique les fractions. » : 1/5 (le sujet reste trop large). La requête de Mbassi : 5/5.") +
          attention("La longueur ne suffit pas : « Explique-moi les fractions, les fractions c'est difficile, j'ai vraiment besoin d'aide sur les fractions » est longue, mais n'a toujours que 1 élément sur 5."),
        planches: [A.pl2("La grille des trois requêtes", "Chaque case allumée est un élément présent : 1 sur 5 pour Ndongo, 5 sur 5 pour Mbassi.", 640, 210, "Grille de trois lignes et cinq colonnes, cases colorées selon les éléments présents",
          (function () {
            var s = "", R = [["Ndongo (1)", [1, 0, 0, 0, 0]], ["Ndongo (2)", [1, 0.5, 0, 0, 0]], ["Mbassi", [1, 1, 1, 1, 1]]];
            BRIQUES.forEach(function (b, j) { s += txt(220 + j * 78, 30, b[0], { s: 11, c: b[2] }); });
            R.forEach(function (r, i) { var y = 46 + i * 52; s += txt(30, y + 26, r[0], { s: 12.5, a: "start" }); r[1].forEach(function (v, j) { s += rect(186 + j * 78, y, 68, 38, v === 1 ? BRIQUES[j][2] : v ? "#FFE0B2" : "#ECEFF1", { rx: 8 }); }); s += txt(610, y + 26, (i < 2 ? "1" : "5") + "/5", { s: 15, a: "end", c: i < 2 ? K.ROUGE : K.VERT }); });
            return s;
          })())],
        fil: { html: "<p>Une requête longue mais vague n'aurait toujours qu'un élément sur 5. Celle de Mbassi n'est pas efficace parce qu'elle est longue, mais parce qu'elle contient les cinq éléments.</p>", verdicts: [[1, "rejetee", "La longueur ne compte pas : ce sont les 5 éléments (tâche, sujet, niveau, format, limites)."]] },
        retenir: "Tâche + sujet précis + niveau + format + limites." },
      { t: "Améliorer et rester critique",
        html: methode("Dialoguer avec une IA", ["écrire une requête avec les cinq éléments ;", "lire la réponse : correspond-elle à ce que je voulais ?", "reformuler si besoin : « plus simple », « avec un exemple d'argent », « en deux phrases » ;", "vérifier dans le cours (l'IA peut se tromper) ;", "ne jamais donner d'informations personnelles."]) +
          ex("La requête de Ndongo réécrite", "« Explique-moi comment additionner 2/5 et 1/3, pour un élève de 5e, en trois étapes avec un exemple de partage de gâteau, puis donne-moi un exercice semblable à faire seul, sans la réponse. »") +
          formule("requête → réponse → vérification → reformulation (si besoin)") +
          astuce("Une requête, c'est comme une commande au restaurant : « à manger » ne suffit pas, il faut dire le plat, la quantité et ce que tu ne veux pas."),
        planches: [A.pl2("La boucle du dialogue", "On écrit, on lit, on vérifie et on reformule jusqu'à obtenir une aide utile, sans jamais donner ses données personnelles.", 640, 210, "Cycle en quatre étapes : écrire, lire, vérifier, reformuler",
          (function () {
            var s = "", P = [[320, 40, "1. écrire la requête", K.BLEU], [540, 110, "2. lire la réponse", K.VIOLET], [320, 180, "3. vérifier dans le cours", K.VERT], [100, 110, "4. reformuler", K.ORANGE]];
            P.forEach(function (p) { s += rect(p[0] - 90, p[1] - 18, 180, 36, p[3], { rx: 18 }) + txt(p[0], p[1] + 5, p[2], { s: 12.5, c: "#fff" }); });
            return s + A.fleche(410, 46, 500, 90, K.GRIS) + A.fleche(500, 130, 410, 172, K.GRIS) + A.fleche(230, 172, 140, 130, K.GRIS) + A.fleche(140, 90, 230, 46, K.GRIS) + txt(320, 116, "pas de données personnelles", { s: 11.5, c: K.ROUGE });
          })())],
        fil: { html: "<p>Mbassi avait raison : l'IA ne devine pas ce qu'on ne lui dit pas. Avec les cinq éléments, la requête de Ndongo passe de 1/5 à 5/5, et il peut encore reformuler si la réponse ne lui convient pas.</p>", verdicts: [[2, "validee", "Tâche, sujet, niveau, format, limites : la requête passe de 1/5 à 5/5."]] },
        retenir: "Écrire, lire, vérifier, reformuler ; rester prudent." }
    ],
    denouement: {
      titre: "De « Explique. » à une requête 5/5",
      etapes: ["La même IA a bien répondu à Mbassi : le problème vient de la requête (indice 1).", "Ce n'est pas la longueur qui compte, mais les cinq éléments (indice 2).", "On reformule et on vérifie jusqu'à une aide utile (indice 3)."],
      formules: [F("Score de « Explique. »", "1 élément sur 5", "1/5"), F("Score de la requête de Mbassi", "5 éléments sur 5", "5/5"), F("Requête complète", "tâche + sujet + niveau + format + limites", "5 éléments"), F("Dialogue", "requête → réponse → vérification → reformulation", "boucle")],
      reponse: "<p>L'IA n'est pas « nulle » et la longueur n'y est pour rien : elle répond <strong>seulement à ce qu'on lui écrit</strong>. « Explique. » ne contient qu'un élément sur cinq (la tâche) : l'IA a dû deviner. La requête de Mbassi contient les cinq : la <strong>tâche</strong> (explique-moi), le <strong>sujet précis</strong> (additionner 1/3 et 1/4), le <strong>niveau</strong> (élève de 5e), le <strong>format</strong> (3 étapes avec un exemple) et les <strong>limites</strong> (sans faire mon exercice). Ndongo doit réécrire sa requête de la même façon, lire la réponse avec esprit critique, la vérifier dans son cours et reformuler si besoin.</p>",
      transfert: "<p>Donne un score sur 5 à cette requête et améliore-la : « Parle-moi des volcans. » <em>(1/5 ; ex. : « Explique-moi en cinq lignes, pour un élève de 5e, comment se forme le mont Cameroun, avec un schéma décrit en mots, sans jargon. »)</em></p>"
    },
    apc: { situation: "Avec le même assistant d'IA, Ndongo obtient une réponse hors sujet et sa sœur une aide utile.", tache: "Explique ce qui fait une bonne requête et réécris celle de Ndongo." },
    revision: ["Requête : consigne écrite à une IA.", "L'IA ne devine pas : elle répond à ce qu'on écrit.", "Cinq éléments : tâche, sujet précis, niveau, format, limites.", "On reformule si la réponse ne convient pas.", "On vérifie et on ne donne pas de données personnelles."],
    exo: "<p>Améliore cette requête : « Donne l'histoire. » <em>(Ex. : « Résume en cinq lignes, pour un élève de 5e, la fondation du royaume bamoun, avec trois dates clés. »)</em></p>",
    quiz: A.qcm([
      ["Une requête est :", "la consigne écrite à une IA", "la réponse de l'IA", "un virus", "Prompt, consigne."],
      ["Face à « Explique. », l'IA :", "doit deviner le sujet", "connaît ta leçon", "refuse toujours", "Requête vague."],
      ["L'élément « pour un élève de 5e » précise :", "le niveau", "le format", "la tâche", "Pour qui."],
      ["« En trois étapes avec un exemple » précise :", "le format", "le niveau", "le sujet", "Sous quelle forme."],
      ["« Sans faire mon exercice » précise :", "les limites", "la tâche", "le niveau", "Ce que l'IA ne doit pas faire."],
      ["Une requête longue mais vague :", "reste une mauvaise requête", "est toujours bonne", "est interdite", "La longueur ne suffit pas."],
      ["Si la réponse ne convient pas, on :", "reformule plus précisément", "abandonne", "insulte l'IA", "Boucle du dialogue."],
      ["La requête de Mbassi obtient :", "5/5", "1/5", "3/5", "Tous les éléments."],
      ["Avant d'utiliser la réponse, on doit :", "la vérifier dans le cours", "la recopier", "la partager", "L'IA peut se tromper."],
      ["Dans une requête, il ne faut jamais mettre :", "son mot de passe ou son adresse", "le sujet", "le niveau", "Prudence."]
    ])
  });

  /* ═══════════ 5e INFORMATIQUE r5 — LA TYPOLOGIE DES PÉRIPHÉRIQUES ═══════════ */
  function poste3D() {
    var o = [sol(480, 300, "#BCAAA4", "#D7CCC8"), { f: "boite", c: [0, 20, 0], d: [460, 6, 220], coul: "#8D6E63", dessus: "#A1887F" },
      { f: "boite", c: [0, 60, -60], d: [50, 80, 90], coul: "#455A64", dessus: "#546E7A" }];
    var P = [[-170, -60, K.BLEU, [26, 14, 50], 30], [-120, 40, K.BLEU, [60, 6, 24], 26], [120, -70, K.ORANGE, [90, 60, 8], 56], [170, 40, K.ORANGE, [50, 30, 40], 38], [-40, 70, K.VIOLET, [40, 34, 40], 40], [70, 70, K.VERT, [20, 8, 30], 27]];
    P.forEach(function (p) { o.push({ f: "boite", c: [p[0], p[4], p[1]], d: p[3], coul: p[2], dessus: "#ECEFF1", ec: [p[0] * 0.4, 30, p[1] * 0.5] }); });
    return o;
  }
  A.poser("5e-info-peripheriques", {
    c: "5e", m: "info", rang: 5, titre: "La typologie des périphériques", duree: 40,
    accroche: "Le gérant du cybercafé a acheté quatre appareils neufs. Il ne lui reste que quatre prises USB libres… et il hésite à ranger l'imprimante multifonction avec les imprimantes ou avec les scanners.",
    intro: "Les achats de M. Etoundi pour son cybercafé de Bertoua, et l'étiquetage qu'il veut faire de chaque appareil, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["définir un périphérique", "classer les périphériques selon le sens de circulation de l'information", "reconnaître les périphériques d'entrée-sortie et de stockage", "calculer le nombre de ports nécessaires"],
    enquete: {
      titre: "Le cybercafé de M. Etoundi",
      svg: A.svg(640, 200, "Un poste de cybercafé avec l'unité centrale et quatre cartons neufs : scanner, imprimante multifonction, casque-micro, disque dur externe",
        rect(0, 0, 640, 200, "#F5F7FB") + rect(30, 120, 280, 12, "#8D6E63") + rect(60, 50, 90, 64, "#263238", { rx: 4 }) + rect(66, 56, 78, 50, "#4FC3F7") + rect(190, 56, 40, 64, "#455A64", { rx: 4 }) + rect(80, 104, 60, 10, "#90A4AE", { rx: 2 }) +
        [["scanner", 350, K.BLEU], ["multifonction", 420, K.VIOLET], ["casque-micro", 490, K.VIOLET], ["disque dur", 560, K.VERT]].map(function (b) { return rect(b[1] - 30, 70, 60, 52, "#D7CCC8", { rx: 4, st: "#A1887F" }) + txt(b[1], b[1] === 420 ? 140 : (b[1] === 490 ? 156 : 140), b[0], { s: 11, c: b[2] }); }).join("") + txt(170, 160, "4 prises USB libres", { s: 12, c: K.ROUGE })),
      legende: "À Bertoua, M. Etoundi a acheté quatre appareils pour son cybercafé.",
      contexte: "<p>M. Etoundi tient un cybercafé à Bertoua. Il achète un <strong>scanner</strong>, une <strong>imprimante multifonction</strong> (qui imprime et scanne), un <strong>casque avec micro</strong> et un <strong>disque dur externe</strong>. Il veut coller sur chaque appareil une étiquette de couleur selon son type. Sur le poste principal, sont déjà branchés en USB un <strong>clavier</strong>, une <strong>souris</strong> et une <strong>webcam</strong> ; l'unité centrale n'a que <strong>4 ports USB libres</strong>, et chaque nouvel appareil en demande un.</p>",
      documents: [{ t: "Les étiquettes proposées par le gérant", html: tableau(["Appareil", "Étiquette proposée", "Avis de l'enseignant"], [["scanner", "entrée", "juste"], ["imprimante multifonction", "sortie", "incomplet"], ["casque avec micro", "sortie", "incomplet"], ["disque dur externe", "sortie", "faux"]]) },
        { t: "L'avis du neveu", html: "<p>« Tout ce qui se branche sur l'ordinateur sert à afficher ou imprimer : ce sont des sorties. »</p>" }],
      question: "Comment classer chaque appareil, et les quatre ports libres suffiront-ils ?",
      tache: "Définis un périphérique, classe les quatre appareils en justifiant, puis vérifie le nombre de ports.",
      hypotheses: ["Le neveu : tout appareil branché à l'ordinateur est un périphérique de sortie.", "Le gérant : un appareil ne peut avoir qu'un seul type ; la multifonction est une imprimante, donc une sortie.", "L'enseignant : on classe selon le sens de l'information (vers l'ordinateur, depuis l'ordinateur, ou les deux), et on ajoute les appareils qui conservent les données."]
    },
    parties: [
      { t: "Qu'est-ce qu'un périphérique ?",
        html: def("Périphérique", "Appareil relié à l'unité centrale (par câble ou sans fil) qui permet d'<strong>entrer</strong>, de <strong>sortir</strong> ou de <strong>stocker</strong> des informations. L'unité centrale traite l'information ; les périphériques l'échangent avec l'extérieur.") +
          tableau(["Connexion", "Exemples"], [["USB (câble)", "clavier, souris, clé, disque dur externe, scanner"], ["HDMI (câble vidéo)", "écran, vidéoprojecteur"], ["Bluetooth, Wi-Fi (sans fil)", "casque, souris sans fil, imprimante réseau"]]) +
          formule("information qui entre → unité centrale (traitement) → information qui sort") +
          ex("Le clavier et la webcam", "Le clavier envoie les lettres tapées, la webcam envoie l'image : l'information va <strong>vers</strong> l'ordinateur. Ce ne sont pas des sorties."),
        planches: [A.pl3("Le poste du cybercafé", "Fais tourner le poste, puis écarte les appareils : en bleu les entrées (clavier, souris), en orange les sorties (écran, imprimante), en violet les entrées-sorties (multifonction), en vert le stockage (disque dur), autour de l'unité centrale grise.",
          { h: 300, rx: -30, ry: 24, echelle: 0.92, dy: 20, alt: "Bureau en relief avec une unité centrale grise et six appareils de couleurs différentes", eclate: "Écarter les appareils", objets: poste3D(),
            etiquettes: [{ p: [0, 100, -60], t: "unité centrale (traitement)", cote: "g" }, { p: [-170, 37, -60], t: "souris : entrée", cote: "g", ec: [-68, 30, -30] }, { p: [-120, 29, 40], t: "clavier : entrée", cote: "g", ec: [-48, 30, 20] }, { p: [120, 86, -70], t: "écran : sortie", cote: "d", ec: [48, 30, -35] }, { p: [-40, 57, 70], t: "multifonction : entrée-sortie", cote: "g", ec: [-16, 30, 35] }, { p: [70, 31, 70], t: "disque dur : stockage", cote: "d", ec: [28, 30, 35] }] })],
        fil: { html: "<p>Le clavier, la souris, la webcam et le scanner ne montrent ni n'impriment rien : ils envoient des informations à l'ordinateur. Tous les périphériques ne sont donc pas des sorties.</p>", verdicts: [[0, "rejetee", "Clavier, souris, webcam, scanner envoient l'information vers l'ordinateur : ce sont des entrées."]] },
        retenir: "Un périphérique entre, sort ou stocke l'information." },
      { t: "Classer selon le sens de l'information",
        html: tableau(["Type", "Sens de l'information", "Exemples"], [["entrée", "vers l'ordinateur", "clavier, souris, scanner, micro, webcam"], ["sortie", "depuis l'ordinateur", "écran, imprimante, haut-parleurs, vidéoprojecteur"], ["entrée-sortie", "dans les deux sens", "écran tactile, imprimante multifonction, casque-micro, modem"], ["stockage", "conserve les données (on y écrit et on y lit)", "clé USB, disque dur externe, carte mémoire"]]) +
          methode("Classer un appareil", ["l'information va-t-elle vers l'ordinateur ? → entrée ;", "vient-elle de l'ordinateur ? → sortie ;", "les deux à la fois ? → entrée-sortie ;", "sert-il surtout à conserver des fichiers ? → stockage."]) +
          ex("La multifonction et le casque-micro", "La multifonction <strong>imprime</strong> (sortie) et <strong>scanne</strong> (entrée) ; le casque fait <strong>entendre</strong> (sortie) et le micro <strong>capte la voix</strong> (entrée) : tous deux sont des périphériques d'<strong>entrée-sortie</strong>.") +
          attention("Le disque dur externe n'affiche rien : il <strong>conserve</strong> les fichiers. C'est un périphérique de <strong>stockage</strong>, pas de sortie."),
        planches: [A.pl2("Le sens des flèches", "Pour chaque appareil, la flèche indique le sens de l'information par rapport à l'unité centrale.", 640, 220, "Unité centrale au centre avec des flèches entrantes, sortantes et doubles vers quatre appareils",
          (function () {
            var s = rect(260, 80, 120, 60, "#455A64", { rx: 10 }) + txt(320, 115, "unité centrale", { s: 12, c: "#fff" });
            s += rect(30, 20, 150, 36, K.BLEU, { rx: 8 }) + txt(105, 43, "scanner : entrée", { s: 12, c: "#fff" }) + A.fleche(180, 46, 258, 90, K.BLEU);
            s += rect(460, 20, 160, 36, K.VIOLET, { rx: 8 }) + txt(540, 43, "multifonction : E/S", { s: 12, c: "#fff" }) + A.fleche(382, 92, 458, 46, K.VIOLET) + A.fleche(458, 52, 382, 100, K.VIOLET);
            s += rect(30, 164, 150, 36, K.VIOLET, { rx: 8 }) + txt(105, 187, "casque-micro : E/S", { s: 12, c: "#fff" }) + A.fleche(258, 130, 180, 172, K.VIOLET) + A.fleche(180, 180, 258, 138, K.VIOLET);
            s += rect(460, 164, 160, 36, K.VERT, { rx: 8 }) + txt(540, 187, "disque dur : stockage", { s: 12, c: "#fff" }) + A.fleche(382, 128, 458, 172, K.VERT) + A.fleche(458, 180, 382, 136, K.VERT);
            return s;
          })())],
        fil: { html: "<p>La multifonction imprime et scanne, le casque fait entendre et capte la voix : un même appareil peut faire entrer et sortir l'information. Il ne faut pas le ranger dans un seul type ; c'est un périphérique d'entrée-sortie.</p>", verdicts: [[1, "rejetee", "Un appareil peut cumuler : la multifonction imprime (sortie) et scanne (entrée)."]] },
        retenir: "Entrée, sortie, entrée-sortie, stockage : le sens de l'information décide." },
      { t: "Brancher : compter les ports",
        html: def("Port", "Prise de l'unité centrale où l'on branche un périphérique (USB, HDMI, audio, réseau). Quand les ports manquent, on utilise un <strong>concentrateur USB</strong> (hub) qui multiplie les prises.") +
          formule("Ports manquants = appareils à brancher − ports libres") +
          ex("Le poste de M. Etoundi", "4 nouveaux appareils pour 4 ports libres : 4 − 4 = 0, cela suffit tout juste. S'il ajoute plus tard une clé USB et une deuxième souris : 6 − 4 = <strong>2 ports manquants</strong> ; un concentrateur de 4 ports règle le problème.") +
          tableau(["Appareil", "Type", "Port"], [["scanner", "entrée", "USB"], ["imprimante multifonction", "entrée-sortie", "USB (ou Wi-Fi)"], ["casque avec micro", "entrée-sortie", "USB (ou prises audio)"], ["disque dur externe", "stockage", "USB"]]) +
          astuce("Pour retenir les quatre étiquettes : <strong>E</strong>ntrée (j'envoie), <strong>S</strong>ortie (je reçois), <strong>E/S</strong> (les deux), <strong>St</strong>ockage (je garde)."),
        planches: [A.pl2("Les quatre étiquettes du gérant", "Les quatre appareils neufs, classés et branchés : 4 appareils pour 4 ports libres, aucun port ne manque.", 640, 190, "Quatre étiquettes colorées et un bilan des ports USB",
          (function () {
            var s = "", L = [["scanner", "entrée", K.BLEU], ["multifonction", "entrée-sortie", K.VIOLET], ["casque-micro", "entrée-sortie", K.VIOLET], ["disque dur", "stockage", K.VERT]];
            L.forEach(function (l, i) { var x = 20 + i * 152; s += rect(x, 30, 140, 70, l[2], { rx: 12 }) + txt(x + 70, 60, l[0], { s: 13, c: "#fff" }) + txt(x + 70, 82, l[1], { s: 12, c: "#fff", w: 500 }); });
            for (var k = 0; k < 4; k++) s += rect(200 + k * 64, 130, 44, 20, "#455A64", { rx: 3 }) + rect(210 + k * 64, 136, 24, 8, "#ECEFF1");
            return s + txt(320, 180, "4 appareils − 4 ports libres = 0 port manquant", { s: 12.5, c: K.VERT });
          })())],
        fil: { html: "<p>L'enseignant avait raison : le sens de l'information décide du type. Les bonnes étiquettes sont : scanner (entrée), multifonction et casque-micro (entrée-sortie), disque dur (stockage). Et 4 appareils pour 4 ports libres : tout se branche.</p>", verdicts: [[2, "validee", "Classement selon le sens de l'information, plus le stockage ; 4 − 4 = 0 port manquant."]] },
        retenir: "Ports manquants = appareils − ports libres ; sinon, un concentrateur USB." }
    ],
    denouement: {
      titre: "Quatre étiquettes, quatre ports",
      etapes: ["Clavier, souris, webcam, scanner envoient l'information : ce sont des entrées (indice 1).", "Multifonction et casque-micro font les deux : entrée-sortie (indice 2).", "Le disque dur conserve : stockage ; 4 appareils pour 4 ports : 0 manquant (indice 3)."],
      formules: [F("Scanner", "information → ordinateur", "entrée"), F("Multifonction", "imprime + scanne", "entrée-sortie"), F("Disque dur externe", "conserve les fichiers", "stockage"), F("Ports manquants", "4 − 4", "0 (6 − 4 = 2 plus tard)")],
      reponse: "<p>On classe un périphérique selon le <strong>sens de l'information</strong>. Le <strong>scanner</strong> envoie une image à l'ordinateur : <strong>entrée</strong>. L'<strong>imprimante multifonction</strong> imprime et scanne, le <strong>casque avec micro</strong> fait entendre et capte la voix : <strong>entrée-sortie</strong>. Le <strong>disque dur externe</strong> conserve les fichiers : <strong>stockage</strong>. Le neveu se trompait (tout n'est pas sortie), le gérant aussi (un appareil peut faire entrer et sortir l'information). Côté branchement, 4 appareils pour 4 ports USB libres : 4 − 4 = 0, tout se branche ; il faudra un concentrateur s'il ajoute d'autres appareils.</p>",
      transfert: "<p>Classe : webcam, vidéoprojecteur, carte mémoire, écran tactile, micro, haut-parleurs. Une salle a 3 ports libres pour 5 appareils USB : combien en manque-t-il ? <em>(entrée : webcam, micro ; sortie : vidéoprojecteur, haut-parleurs ; E/S : écran tactile ; stockage : carte mémoire ; 5 − 3 = 2 ports.)</em></p>"
    },
    apc: { situation: "Un gérant de cybercafé doit étiqueter quatre appareils neufs et vérifier qu'il a assez de ports.", tache: "Classe les appareils selon leur type et calcule les ports nécessaires." },
    revision: ["Périphérique : appareil relié à l'unité centrale.", "Entrée : clavier, souris, scanner, micro, webcam.", "Sortie : écran, imprimante, haut-parleurs, vidéoprojecteur.", "Entrée-sortie : écran tactile, multifonction, casque-micro.", "Stockage : clé USB, disque dur externe, carte mémoire ; ports manquants = appareils − ports libres."],
    exo: "<p>Le laboratoire du collège a 8 ports USB libres. On veut brancher 6 claviers, 6 souris et 2 clés USB. Classe ces appareils et calcule les ports manquants. <em>(entrée : claviers, souris ; stockage : clés ; 14 − 8 = 6 ports manquants.)</em></p>",
    quiz: A.qcm([
      ["Un périphérique est :", "un appareil relié à l'unité centrale", "un logiciel", "un fichier", "Définition."],
      ["Le clavier est un périphérique :", "d'entrée", "de sortie", "de stockage", "Vers l'ordinateur."],
      ["L'imprimante simple est un périphérique :", "de sortie", "d'entrée", "de stockage", "Depuis l'ordinateur."],
      ["L'imprimante multifonction (imprime et scanne) est :", "d'entrée-sortie", "de sortie seulement", "de stockage", "Les deux sens."],
      ["Le disque dur externe est un périphérique :", "de stockage", "de sortie", "d'entrée", "Conserve les données."],
      ["Le casque avec micro est :", "d'entrée-sortie", "d'entrée seulement", "de stockage", "Écoute + voix."],
      ["La webcam est un périphérique :", "d'entrée", "de sortie", "de stockage", "Envoie l'image."],
      ["5 appareils USB pour 3 ports libres : il manque", "2 ports", "8 ports", "3 ports", "5 − 3."],
      ["Pour multiplier les prises USB, on utilise :", "un concentrateur (hub)", "un antivirus", "un tableur", "Hub USB."],
      ["Ce qui décide du type d'un périphérique :", "le sens de l'information", "sa couleur", "son prix", "Entrée, sortie, les deux."]
    ])
  });

  /* ═══════════ 5e GÉOGRAPHIE r2 — TP : CALCULER LES INDICATEURS DÉMOGRAPHIQUES ═══════════ */
  function colonnes3D() {
    var o = [sol(460, 240)], D = [[-110, 36, K.BLEU], [-60, 9, K.ROUGE], [-10, 27, K.VERT], [70, 25, K.BLEU], [120, 10, K.ROUGE], [170, 15, K.VERT]];
    D.forEach(function (d) { o.push({ f: "boite", c: [d[0], d[1] * 2.5, 0], d: [40, d[1] * 5, 40], coul: d[2], dessus: "#ECEFF1" }); });
    o.push({ f: "boite", c: [-60, 1, 60], d: [170, 2, 14], coul: "#FFB300", dessus: "#FFCA28" }, { f: "boite", c: [120, 1, 60], d: [170, 2, 14], coul: "#90A4AE", dessus: "#B0BEC5" });
    return o;
  }
  A.poser("5e-geo-indicateurs", {
    c: "5e", m: "geo", rang: 2, titre: "TP : calculer les indicateurs démographiques", duree: 45,
    accroche: "Commune A : 1 800 naissances. Commune B : 2 000 naissances. Pourtant, c'est la commune A, avec moins de naissances, dont la population grandit le plus vite.",
    intro: "Les registres d'état civil de deux communes que les maires comparent pour planifier écoles et centres de santé sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["définir les taux de natalité, de mortalité et d'accroissement naturel", "les calculer en ‰ et convertir en %", "interpréter un taux d'accroissement (gain annuel, temps de doublement)", "comparer deux populations de tailles différentes"],
    enquete: {
      titre: "Deux communes, deux registres",
      svg: A.svg(640, 200, "Deux registres d'état civil ouverts avec les naissances, les décès et la population de chaque commune",
        rect(0, 0, 640, 200, "#F3EFE2") + [["Commune A", "50 000 habitants", "1 800 naissances", "450 décès", 30], ["Commune B", "80 000 habitants", "2 000 naissances", "800 décès", 340]].map(function (c) {
          return rect(c[4], 20, 270, 160, "#fff", { rx: 6, st: "#A1887F" }) + seg(c[4] + 135, 24, c[4] + 135, 176, "#D7CCC8", 2) + txt(c[4] + 135, 46, c[0], { s: 14, c: K.NUIT }) + txt(c[4] + 20, 84, c[1], { s: 12, a: "start" }) + txt(c[4] + 20, 114, c[2], { s: 12, a: "start", c: K.BLEU }) + txt(c[4] + 20, 144, c[3], { s: 12, a: "start", c: K.ROUGE }); }).join("")),
      legende: "Les registres d'état civil de l'année : population, naissances et décès de deux communes.",
      contexte: "<p>Deux maires préparent le budget : faut-il construire des salles de classe, des centres de santé ? La <strong>commune A</strong> compte <strong>50 000</strong> habitants, avec <strong>1 800</strong> naissances et <strong>450</strong> décès dans l'année. La <strong>commune B</strong> compte <strong>80 000</strong> habitants, avec <strong>2 000</strong> naissances et <strong>800</strong> décès. On ne tient pas compte ici des personnes qui arrivent ou qui partent (migrations).</p>",
      documents: [{ t: "Ce que disent les maires", html: "<p>Le maire de B : « Avec 2 000 naissances, c'est ma commune qui grandit le plus vite ! » Le maire de A : « Il suffit de soustraire les décès des naissances : 1 800 − 450 = 1 350, contre 2 000 − 800 = 1 200 chez vous. »</p>" }],
      question: "Quelle commune voit sa population grandir le plus vite, et comment le mesurer quand les populations n'ont pas la même taille ?",
      tache: "Calcule les taux de natalité, de mortalité et d'accroissement naturel des deux communes, puis interprète-les.",
      hypotheses: ["Le maire de B : la commune qui a le plus de naissances grandit le plus vite.", "Le maire de A : il suffit de comparer naissances moins décès, sans tenir compte de la population.", "Le géographe : il faut rapporter naissances et décès à la population (taux pour 1 000 habitants) pour comparer des communes de tailles différentes."]
    },
    parties: [
      { t: "Le taux de natalité",
        html: def("Taux de natalité", "Nombre de naissances dans l'année pour <strong>1 000 habitants</strong>. Il s'exprime en <strong>‰</strong> (pour mille).") +
          formule("Taux de natalité = naissances ÷ population × 1 000") +
          ex("Les deux communes", "A : 1 800 ÷ 50 000 × 1 000 = <strong>36 ‰</strong>. B : 2 000 ÷ 80 000 × 1 000 = <strong>25 ‰</strong>. B a plus de naissances, mais pour 1 000 habitants, A en a davantage.") +
          methode("Calculer un taux pour mille", ["diviser l'effectif (naissances ou décès) par la population totale ;", "multiplier par 1 000 ;", "écrire l'unité ‰."]) +
          attention("Un nombre brut (2 000 naissances) dépend de la taille de la commune. Pour comparer, on calcule un <strong>taux</strong>."),
        planches: [A.pl3("Les taux en colonnes", "Fais tourner les colonnes : pour chaque commune, natalité (bleu), mortalité (rouge) et accroissement naturel (vert), en ‰. La colonne bleue de A dépasse celle de B.",
          { h: 290, rx: -26, ry: 24, echelle: 0.95, dy: 40, alt: "Six colonnes en relief, trois par commune, représentant natalité, mortalité et accroissement", objets: colonnes3D(),
            etiquettes: [{ p: [-110, 180, 0], t: "A : natalité 36 ‰", cote: "g" }, { p: [-60, 45, 0], t: "A : mortalité 9 ‰", cote: "g" }, { p: [-10, 135, 0], t: "A : accroissement 27 ‰", cote: "g" }, { p: [70, 125, 0], t: "B : natalité 25 ‰", cote: "d" }, { p: [120, 50, 0], t: "B : mortalité 10 ‰", cote: "d" }, { p: [170, 75, 0], t: "B : accroissement 15 ‰", cote: "d" }] })],
        fil: { html: "<p>La commune B a plus de naissances (2 000) parce qu'elle est plus peuplée. Pour 1 000 habitants, elle n'en a que 25, contre 36 dans la commune A. Le nombre brut de naissances ne dit pas qui grandit le plus vite.</p>", verdicts: [[0, "rejetee", "2 000 naissances pour 80 000 hab. = 25 ‰, moins que les 36 ‰ de A."]] },
        retenir: "Natalité = naissances ÷ population × 1 000 (‰)." },
      { t: "Le taux de mortalité et l'accroissement naturel",
        html: def("Taux de mortalité", "Nombre de décès dans l'année pour 1 000 habitants (‰).") +
          def("Taux d'accroissement naturel", "Différence entre le taux de natalité et le taux de mortalité. Divisé par 10, il donne un pourcentage annuel.") +
          formule("Mortalité = décès ÷ population × 1 000 · Accroissement naturel = natalité − mortalité (‰) · en % : ÷ 10") +
          ex("Les deux communes", "A : mortalité 450 ÷ 50 000 × 1 000 = <strong>9 ‰</strong> ; accroissement 36 − 9 = <strong>27 ‰</strong>, soit <strong>2,7 %</strong> par an. B : mortalité 800 ÷ 80 000 × 1 000 = <strong>10 ‰</strong> ; accroissement 25 − 10 = <strong>15 ‰</strong>, soit <strong>1,5 %</strong> par an.") +
          tableau(["Accroissement naturel", "Interprétation"], [["plus de 2 %", "croissance rapide"], ["de 0,5 % à 2 %", "croissance modérée"], ["moins de 0,5 %", "croissance faible, voire baisse"]]),
        planches: [A.pl2("La population comme une bassine", "Les naissances remplissent la bassine, les décès la vident ; la différence fait monter le niveau. Pour A : 36 ‰ entrent, 9 ‰ sortent, le niveau monte de 27 ‰ par an.", 640, 210, "Une bassine avec un robinet des naissances et une fuite des décès",
          rect(200, 70, 240, 110, "#E3F2FD", { rx: 12, st: K.BLEU }) + rect(204, 110, 232, 66, "#64B5F6", { rx: 8 }) + txt(320, 150, "population de A", { s: 13, c: "#fff" }) +
          rect(120, 20, 110, 16, "#90A4AE", { rx: 4 }) + rect(222, 20, 14, 40, "#90A4AE") + "<path d='M229 60v40' stroke='" + K.BLEU + "' stroke-width='6'/>" + txt(110, 30, "naissances 36 ‰", { s: 12, a: "end", c: K.BLEU }) +
          rect(430, 160, 60, 10, "#90A4AE") + "<path d='M490 165q20 0 20 30' stroke='" + K.ROUGE + "' stroke-width='5' fill='none'/>" + txt(520, 200, "décès 9 ‰", { s: 12, a: "start", c: K.ROUGE }) +
          A.fleche(470, 120, 470, 80, K.VERT) + txt(482, 100, "+ 27 ‰ par an", { s: 13, a: "start", c: K.VERT }))],
        fil: { html: "<p>La soustraction brute du maire de A (1 350 contre 1 200) donne le bon gagnant ici, mais par chance : elle ne tient pas compte de la taille des communes. Les taux le montrent clairement : 2,7 % par an pour A, 1,5 % pour B. A grandit presque deux fois plus vite.</p>", verdicts: [[1, "precisee", "La soustraction brute ne compare pas des communes de tailles différentes ; les taux (2,7 % contre 1,5 %) le font."]] },
        retenir: "Accroissement naturel = natalité − mortalité ; ÷ 10 pour passer en %." },
      { t: "Interpréter : gain annuel et temps de doublement",
        html: formule("Gain annuel ≈ population × taux d'accroissement (%) ÷ 100 · Temps de doublement ≈ 70 ÷ taux d'accroissement (%) (règle de 70)") +
          ex("La commune A", "Gain : 50 000 × 2,7 ÷ 100 = <strong>1 350 habitants</strong> par an (on retrouve naissances − décès). Doublement : 70 ÷ 2,7 ≈ <strong>26 ans</strong>.") +
          ex("La commune B", "Gain : 80 000 × 1,5 ÷ 100 = <strong>1 200 habitants</strong> par an. Doublement : 70 ÷ 1,5 ≈ <strong>47 ans</strong>.") +
          methode("Rédiger l'interprétation", ["comparer les taux, pas les nombres bruts ;", "qualifier la croissance (rapide, modérée, faible) ;", "en déduire les besoins : écoles, centres de santé, emplois, logements, eau ;", "rappeler la limite : les migrations ne sont pas comptées."]) +
          attention("La règle de 70 donne un ordre de grandeur, valable si le taux reste le même pendant toute la période."),
        planches: [A.pl2("Deux rythmes de croissance", "À taux constant, la population de A double en 26 ans environ, celle de B en 47 ans environ.", 640, 220, "Deux courbes de population qui doublent en 26 et 47 ans",
          (function () {
            var s = seg(70, 190, 610, 190, K.GRIS, 1.5) + seg(70, 190, 70, 20, K.GRIS, 1.5) + txt(76, 18, "population (base 100)", { s: 10.5, c: K.GRIS, a: "start" }) + txt(600, 208, "années", { s: 10.5, c: K.GRIS, a: "end" });
            [0, 10, 20, 30, 40, 50].forEach(function (t) { s += seg(70 + t * 10.4, 186, 70 + t * 10.4, 194, K.GRIS, 1.5) + txt(70 + t * 10.4, 206, String(t), { s: 10, c: K.GRIS }); });
            [100, 200, 300].forEach(function (v) { s += txt(64, 194 - (v - 100) * 0.8, String(v), { s: 10, c: K.GRIS, a: "end" }); });
            function courbe(r, c) { var p = [], t; for (t = 0; t <= 50; t += 2) p.push([70 + t * 10.4, 190 - (100 * Math.pow(1 + r, t) - 100) * 0.8]); return A.ligne(p.filter(function (q) { return q[1] > 15; }), c, 3); }
            s += courbe(0.027, K.ORANGE) + courbe(0.015, K.BLEU) + seg(70, 110, 610, 110, K.GRIS, 1, true);
            s += A.point(70 + 26 * 10.4, 110, K.ORANGE, "A double ≈ 26 ans", { dx: -40, dy: -14 }) + A.point(70 + 47 * 10.4, 110, K.BLEU, "B ≈ 47 ans", { dx: -40, dy: 22 });
            return s;
          })())],
        fil: { html: "<p>Le géographe avait raison : rapportés à 1 000 habitants, les chiffres montrent que A grandit de 2,7 % par an (doublement en 26 ans environ) et B de 1,5 % (47 ans environ). Le maire de A doit prévoir plus vite de nouvelles écoles.</p>", verdicts: [[2, "validee", "Taux pour 1 000 habitants : A 27 ‰ (2,7 %), B 15 ‰ (1,5 %)."]] },
        retenir: "Gain annuel = population × taux ÷ 100 ; doublement ≈ 70 ÷ taux." }
    ],
    denouement: {
      titre: "La commune A grandit presque deux fois plus vite",
      etapes: ["Natalité : 36 ‰ pour A contre 25 ‰ pour B, malgré moins de naissances (indice 1).", "Accroissement : 27 ‰ (2,7 %) pour A, 15 ‰ (1,5 %) pour B (indice 2).", "Doublement en 26 ans environ pour A, 47 pour B (indice 3)."],
      formules: [F("Natalité de A", "1 800 ÷ 50 000 × 1 000", "36 ‰"), F("Mortalité de A", "450 ÷ 50 000 × 1 000", "9 ‰"), F("Accroissement de A", "36 − 9", "27 ‰ = 2,7 %"), F("Natalité de B", "2 000 ÷ 80 000 × 1 000", "25 ‰"), F("Accroissement de B", "25 − 10", "15 ‰ = 1,5 %"), F("Doublement de A", "70 ÷ 2,7", "≈ 26 ans")],
      reponse: "<p>Le nombre brut de naissances trompe : la commune B en a plus (2 000) parce qu'elle est plus peuplée. Pour comparer, on calcule des <strong>taux pour 1 000 habitants</strong>. Commune A : natalité 36 ‰, mortalité 9 ‰, accroissement naturel <strong>27 ‰, soit 2,7 % par an</strong> (croissance rapide, doublement en 26 ans environ). Commune B : natalité 25 ‰, mortalité 10 ‰, accroissement <strong>15 ‰, soit 1,5 % par an</strong> (croissance modérée, doublement en 47 ans environ). La commune A grandit presque deux fois plus vite : son maire doit prévoir en priorité des salles de classe et des centres de santé.</p>",
      transfert: "<p>Une commune de 120 000 habitants enregistre 3 600 naissances et 960 décès. Calcule ses trois taux, son gain annuel et son temps de doublement. <em>(30 ‰ ; 8 ‰ ; 22 ‰ = 2,2 % ; 2 640 habitants ; 70 ÷ 2,2 ≈ 32 ans.)</em></p>"
    },
    apc: { situation: "Deux maires comparent la croissance de leurs communes à partir des naissances et des décès.", tache: "Calcule les indicateurs démographiques et dis quelle commune grandit le plus vite." },
    revision: ["Natalité = naissances ÷ population × 1 000 (‰).", "Mortalité = décès ÷ population × 1 000 (‰).", "Accroissement naturel = natalité − mortalité ; ÷ 10 pour l'avoir en %.", "Gain annuel = population × taux (%) ÷ 100.", "Temps de doublement ≈ 70 ÷ taux (%)."],
    exo: "<p>Un village de 4 000 habitants a 140 naissances et 40 décès. Calcule les trois taux et dis si la croissance est rapide, modérée ou faible. <em>(35 ‰ ; 10 ‰ ; 25 ‰ = 2,5 % : rapide.)</em></p>",
    quiz: A.qcm([
      ["Le taux de natalité s'exprime en :", "‰ (pour mille)", "km²", "habitants", "Pour 1 000 habitants."],
      ["1 800 naissances pour 50 000 habitants donnent :", "36 ‰", "18 ‰", "3,6 ‰", "1 800 ÷ 50 000 × 1 000."],
      ["450 décès pour 50 000 habitants donnent :", "9 ‰", "45 ‰", "4,5 ‰", "450 ÷ 50 000 × 1 000."],
      ["Accroissement naturel = ", "natalité − mortalité", "natalité + mortalité", "naissances ÷ décès", "Différence des taux."],
      ["27 ‰ correspondent à :", "2,7 %", "27 %", "0,27 %", "÷ 10."],
      ["2 000 naissances pour 80 000 habitants donnent :", "25 ‰", "40 ‰", "16 ‰", "2 000 ÷ 80 000 × 1 000."],
      ["Pourquoi calculer des taux ?", "pour comparer des populations de tailles différentes", "pour avoir de grands nombres", "pour éviter les divisions", "Rapport à la population."],
      ["Gain annuel de 50 000 habitants à 2,7 % :", "1 350", "2 700", "135", "50 000 × 2,7 ÷ 100."],
      ["Temps de doublement à 2,7 % par an (règle de 70) :", "environ 26 ans", "environ 7 ans", "environ 70 ans", "70 ÷ 2,7."],
      ["Un accroissement de plus de 2 % par an est :", "rapide", "faible", "négatif", "Interprétation."]
    ])
  });

  /* ═══════════ 5e GÉOGRAPHIE r3 — L'INÉGALE RÉPARTITION DE LA POPULATION MONDIALE ═══════════ */
  function relief3D() {
    var o = [], i, R = function (k) { var x = Math.sin(k * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
    o.push({ f: "boite", c: [-130, -4, 0], d: [220, 8, 220], coul: "#689F38", dessus: "#8BC34A" }, { f: "boite", c: [130, -4, 0], d: [220, 8, 220], coul: "#E0B26B", dessus: "#F3D19C" });
    o.push({ f: "cone", c: [-190, 0, 80], r: 28, h: 34, coul: "#558B2F" }, { f: "cylindre", c: [-60, 0, -50], r: 30, h: 2, n: 18, coul: "#4FC3F7" });
    for (i = 0; i < 46; i++) o.push({ f: "boite", c: [-220 + R(i) * 180, 6, -90 + R(i + 11) * 180], d: [8, 12, 8], coul: i % 4 ? "#ECEFF1" : "#FFCC80", dessus: "#B71C1C" });
    for (i = 0; i < 3; i++) o.push({ f: "boite", c: [80 + i * 50, 6, -40 + i * 40], d: [8, 12, 8], coul: "#ECEFF1", dessus: "#B71C1C" });
    o.push({ f: "cone", c: [180, 0, 70], r: 40, h: 20, coul: "#E6B566" }, { f: "cone", c: [100, 0, 80], r: 30, h: 14, coul: "#E6B566" }, { f: "sphere", c: [150, 150, -80], r: 20, coul: "#FFB300" });
    return o;
  }
  A.poser("5e-geo-repartition", {
    c: "5e", m: "geo", rang: 3, titre: "L'inégale répartition de la population mondiale", duree: 45,
    accroche: "Au Bangladesh, plus de mille personnes vivent en moyenne sur chaque kilomètre carré. Au Niger, une vingtaine. Pourtant, le Niger est huit fois plus grand.",
    intro: "Les messages qu'échangent Fadimatou, élève à Mokolo, et sa cousine Hadiza, qui vit près d'Agadez au Niger, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["localiser les grands foyers de peuplement et les vides humains", "calculer et comparer des densités de population", "expliquer la répartition par des facteurs naturels et humains", "appliquer ces facteurs au Cameroun"],
    enquete: {
      titre: "Plein ici, vide là-bas",
      svg: A.svg(640, 200, "À gauche, des collines vertes couvertes de cases ; à droite, des dunes de sable avec quelques maisons",
        (function () {
          var s = rect(0, 0, 320, 200, "#C5E1A5") + rect(320, 0, 320, 200, "#FFE0B2") + "<path d='M0 150Q80 90 160 140T320 130V200H0Z' fill='#7CB342'/><path d='M320 160Q420 120 500 160T640 150V200H320Z' fill='#E6B566'/>", i;
          for (i = 0; i < 28; i++) { var x = 14 + (i * 37) % 300, y = 120 + (i * 13) % 60; s += "<rect x='" + x + "' y='" + y + "' width='12' height='9' fill='#ECEFF1'/><path d='M" + (x - 2) + " " + y + "l8 -7l8 7Z' fill='#8D6E63'/>"; }
          [[400, 150], [540, 160], [600, 140]].forEach(function (p) { s += "<rect x='" + p[0] + "' y='" + p[1] + "' width='12' height='9' fill='#ECEFF1'/><path d='M" + (p[0] - 2) + " " + p[1] + "l8 -7l8 7Z' fill='#8D6E63'/>"; });
          return s + "<circle cx='580' cy='40' r='22' fill='#FFB300'/>" + txt(160, 26, "monts Mandara (Mokolo)", { s: 12 }) + txt(480, 26, "près d'Agadez (Niger)", { s: 12 });
        })()),
      legende: "Deux paysages du Sahel : des collines densément peuplées autour de Mokolo, un désert presque vide près d'Agadez.",
      contexte: "<p>Fadimatou habite Mokolo, dans les monts Mandara, où les cases se serrent sur les collines cultivées en terrasses. Sa cousine Hadiza vit près d'Agadez, au Niger, au bord du Sahara, où l'on peut marcher des heures sans rencontrer personne. Pour un exposé, elles comparent deux pays aux extrêmes : le <strong>Bangladesh</strong> et le <strong>Niger</strong>.</p>",
      documents: [{ t: "Données arrondies (ordre de grandeur, vers 2023)", html: tableau(["Pays", "Population", "Superficie"], [["Bangladesh", "environ 170 millions", "environ 148 000 km²"], ["Niger", "environ 26 millions", "environ 1 267 000 km²"], ["Cameroun", "environ 28 millions", "environ 475 000 km²"]]) + "<p>Le Bangladesh est une grande plaine humide (delta du Gange), très cultivée en riz ; le Niger est couvert aux deux tiers par le Sahara.</p>" }],
      question: "Pourquoi les hommes sont-ils si nombreux dans certaines régions et presque absents d'autres ?",
      tache: "Calcule les densités, localise foyers et vides humains, puis explique la répartition par des facteurs naturels et humains.",
      hypotheses: ["Hadiza : les grands pays ont forcément plus d'habitants que les petits.", "Fadimatou : seul le climat compte ; les hommes vivent là où il pleut.", "Leur professeur : la répartition dépend de plusieurs facteurs, naturels (climat, relief, sols, eau) et humains (histoire, activités, villes, routes)."]
    },
    parties: [
      { t: "Foyers de peuplement et vides humains",
        html: def("Foyer de peuplement", "Région où vivent de très nombreux habitants, de façon continue. <strong>Grands foyers</strong> : Asie de l'Est (Chine), Asie du Sud (Inde, Bangladesh), Europe de l'Ouest. <strong>Foyers secondaires</strong> : golfe de Guinée, vallée du Nil, côte est des États-Unis.") +
          def("Vide humain", "Région presque inhabitée : déserts chauds (Sahara) ou froids (Sibérie, Antarctique), hautes montagnes, grandes forêts denses (Amazonie).") +
          formule("Environ 6 habitants sur 10 vivent en Asie · les déserts, montagnes et forêts denses sont presque vides") +
          ex("Les deux cousines", "Le Bangladesh fait partie du grand foyer de l'Asie du Sud ; le nord du Niger appartient au vide humain du Sahara."),
        planches: [A.pl3("Plein et vide en relief", "Fais tourner les deux régions : à gauche, plaine verte avec fleuve et collines, couverte de maisons ; à droite, désert de dunes avec trois maisons sous un soleil brûlant.",
          { h: 300, rx: -30, ry: 22, echelle: 0.9, dy: 20, alt: "Deux plateaux en relief : une région verte couverte de petites maisons et un désert presque vide", objets: relief3D(),
            etiquettes: [{ p: [-60, 4, -50], t: "fleuve, plaine fertile", cote: "g" }, { p: [-130, 14, -20], t: "foyer : nombreuses maisons", cote: "g" }, { p: [130, 14, 0], t: "désert : 3 maisons", cote: "d" }, { p: [150, 172, -80], t: "chaleur, aridité", cote: "d" }] })],
        fil: { html: "<p>Le Niger est huit fois plus grand que le Bangladesh, mais il a six fois moins d'habitants. La taille d'un pays ne décide donc pas du nombre de ses habitants.</p>", verdicts: [[0, "rejetee", "Le Niger, 8 fois plus grand, a 6 fois moins d'habitants que le Bangladesh."]] },
        retenir: "Grands foyers en Asie et en Europe ; vides dans les déserts, montagnes et forêts denses." },
      { t: "Mesurer : la densité de population",
        html: def("Densité de population", "Nombre moyen d'habitants par kilomètre carré.") +
          formule("Densité = population ÷ superficie (hab./km²)") +
          ex("Les trois pays (données arrondies)", "Bangladesh : 170 000 000 ÷ 148 000 ≈ <strong>1 150 hab./km²</strong>. Niger : 26 000 000 ÷ 1 267 000 ≈ <strong>21 hab./km²</strong>. Cameroun : 28 000 000 ÷ 475 000 ≈ <strong>59 hab./km²</strong>.") +
          formule("Rapport : 1 150 ÷ 21 ≈ 55 · un km² du Bangladesh porte environ 55 fois plus d'habitants qu'un km² du Niger") +
          attention("La densité est une <strong>moyenne</strong> : au Niger, presque tous les habitants vivent dans le sud, le long du fleuve Niger ; le nord saharien est quasi vide. La moyenne cache ces contrastes."),
        planches: [A.pl2("Trois densités", "Chaque carré représente 1 km² ; les points indiquent l'ordre de grandeur des habitants qui y vivent en moyenne (1 point ≈ 20 habitants).", 640, 210, "Trois carrés d'un kilomètre carré avec un nombre de points proportionnel à la densité",
          (function () {
            var s = "", L = [["Bangladesh", 1150, K.ROUGE], ["Cameroun", 59, K.ORANGE], ["Niger", 21, K.VERT]], R = function (k) { var x = Math.sin(k * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
            L.forEach(function (l, i) { var x = 40 + i * 205, n = Math.round(l[1] / 20), k; s += rect(x, 30, 150, 150, "#FAFAFA", { st: K.GRIS }); for (k = 0; k < n; k++) s += "<circle cx='" + (x + 6 + R(k + i * 100) * 138).toFixed(1) + "' cy='" + (36 + R(k * 3 + 7 + i * 50) * 138).toFixed(1) + "' r='3' fill='" + l[2] + "'/>"; s += txt(x + 75, 22, l[0], { s: 12.5 }) + txt(x + 75, 200, "≈ " + l[1].toLocaleString("fr-FR") + " hab./km²", { s: 12, c: l[2] }); });
            return s;
          })())],
        fil: { html: "<p>Avec environ 1 150 habitants par km², le Bangladesh est l'un des pays les plus densément peuplés ; le Niger n'en compte qu'environ 21 en moyenne, et presque tous vivent au sud, près du fleuve. Il faut maintenant expliquer ces écarts.</p>", verdicts: [[2, "precisee", "Des écarts de 1 à 55 entre deux pays : un seul facteur ne peut pas tout expliquer."]] },
        retenir: "Densité = population ÷ superficie ; c'est une moyenne qui cache des contrastes." },
      { t: "Expliquer la répartition",
        html: tableau(["Facteurs qui attirent", "Facteurs qui repoussent"], [["climat doux, pluies suffisantes", "froid extrême, aridité (Sahara)"], ["plaines, vallées, deltas aux sols fertiles", "hautes montagnes, marécages"], ["eau disponible (fleuves, nappes)", "manque d'eau"], ["villes, emplois, routes, ports", "isolement, insécurité"], ["peuplement ancien (agriculture depuis des siècles)", "maladies (paludisme, maladie du sommeil)"]]) +
          formule("répartition = facteurs naturels + facteurs humains") +
          ex("Le Bangladesh et le Niger", "Bangladesh : delta fertile, eau abondante, riziculture ancienne qui nourrit beaucoup de monde par km². Niger : désert aride au nord ; la population se regroupe au sud, où il pleut un peu plus et où coule le fleuve Niger.") +
          ex("Au Cameroun", "Les hautes terres de l'Ouest et du Nord-Ouest (climat d'altitude, sols volcaniques), les monts Mandara (refuge historique, terrasses) et les grandes villes (Douala, Yaoundé : emplois) sont très peuplés ; l'Est forestier l'est beaucoup moins.") +
          attention("Le climat ne suffit pas : les monts Mandara, au climat sec, sont densément peuplés pour des raisons historiques (refuge) et grâce aux cultures en terrasses."),
        planches: [A.pl2("La balance des facteurs", "D'un côté les facteurs qui attirent les hommes, de l'autre ceux qui les repoussent ; la répartition résulte de leur équilibre.", 640, 210, "Une balance avec à gauche les facteurs qui attirent et à droite ceux qui repoussent",
          (function () {
            var s = "<path d='M320 190V70' stroke='" + K.GRIS + "' stroke-width='6'/><path d='M120 80L520 60' stroke='" + K.GRIS + "' stroke-width='5'/>" + "<path d='M290 190h60' stroke='" + K.GRIS + "' stroke-width='8'/>";
            s += rect(40, 90, 180, 100, "#E8F5E9", { rx: 10, st: K.VERT }) + txt(130, 110, "attirent", { s: 13, c: K.VERT }) + ["eau, sols fertiles", "climat favorable", "villes, emplois", "peuplement ancien"].map(function (t, i) { return txt(130, 132 + i * 16, t, { s: 11, w: 500 }); }).join("");
            s += rect(430, 70, 180, 100, "#FFEBEE", { rx: 10, st: K.ROUGE }) + txt(520, 90, "repoussent", { s: 13, c: K.ROUGE }) + ["aridité, froid", "hautes montagnes", "isolement", "maladies"].map(function (t, i) { return txt(520, 112 + i * 16, t, { s: 11, w: 500 }); }).join("");
            return s;
          })())],
        fil: { html: "<p>Le professeur avait raison : le climat compte (le Sahara est vide), mais les monts Mandara, secs, sont très peuplés pour des raisons historiques, et le Bangladesh doit sa densité à son delta fertile et à une agriculture très ancienne. Plusieurs facteurs naturels et humains se combinent.</p>", verdicts: [[1, "precisee", "Le climat compte, mais ne suffit pas : histoire, sols, eau, villes jouent aussi."], [2, "validee", "Facteurs naturels et humains combinés expliquent la répartition."]] },
        retenir: "Milieu naturel + histoire et activités humaines = répartition de la population." }
    ],
    denouement: {
      titre: "Des facteurs qui se combinent",
      etapes: ["La taille d'un pays ne dit pas combien d'habitants il a (indice 1).", "Densités : environ 1 150 hab./km² au Bangladesh, 21 au Niger, 59 au Cameroun (indice 2).", "Climat, relief, eau, sols, histoire, villes : les facteurs se combinent (indice 3)."],
      formules: [F("Densité du Bangladesh", "170 000 000 ÷ 148 000", "≈ 1 150 hab./km²"), F("Densité du Niger", "26 000 000 ÷ 1 267 000", "≈ 21 hab./km²"), F("Densité du Cameroun", "28 000 000 ÷ 475 000", "≈ 59 hab./km²"), F("Rapport Bangladesh / Niger", "1 150 ÷ 21", "≈ 55 fois plus dense")],
      reponse: "<p>Les hommes ne sont pas répartis selon la taille des pays : le Niger, huit fois plus grand que le Bangladesh, a six fois moins d'habitants. Mesurée par la <strong>densité</strong>, la différence est énorme : environ 1 150 hab./km² au Bangladesh contre 21 au Niger. Elle s'explique par plusieurs <strong>facteurs</strong> qui se combinent : <strong>naturels</strong> (le delta fertile et humide du Bangladesh, l'aridité du Sahara au Niger) et <strong>humains</strong> (agriculture ancienne, villes, routes, histoire). Au Cameroun, les hautes terres de l'Ouest, les monts Mandara et les grandes villes sont très peuplés, l'Est forestier beaucoup moins.</p>",
      transfert: "<p>Un département compte 600 000 habitants pour 4 000 km² ; un autre 90 000 habitants pour 15 000 km². Calcule leurs densités et propose deux facteurs pouvant expliquer la différence. <em>(150 hab./km² ; 6 hab./km² ; ex. : sols fertiles et ville d'un côté, forêt dense et isolement de l'autre.)</em></p>"
    },
    apc: { situation: "Deux cousines, l'une à Mokolo, l'autre au bord du Sahara, se demandent pourquoi il y a tant de monde chez l'une et si peu chez l'autre.", tache: "Calcule des densités et explique la répartition inégale de la population." },
    revision: ["Grands foyers : Asie de l'Est, Asie du Sud, Europe de l'Ouest.", "Vides humains : déserts, hautes montagnes, forêts denses, régions polaires.", "Densité = population ÷ superficie (hab./km²), une moyenne.", "Facteurs naturels : climat, relief, sols, eau.", "Facteurs humains : histoire, villes, emplois, voies de communication."],
    exo: "<p>Une île de 2 000 km² compte 500 000 habitants, dont 400 000 sur la côte (500 km²). Calcule la densité de l'île, puis celle de la côte et celle de l'intérieur. Que montre la comparaison ? <em>(250 ; 800 ; 100 000 ÷ 1 500 ≈ 67 hab./km² : la moyenne cache une forte concentration sur la côte.)</em></p>",
    quiz: A.qcm([
      ["Un grand foyer de peuplement :", "l'Asie du Sud", "le Sahara", "l'Antarctique", "Inde, Bangladesh."],
      ["Un vide humain :", "le Sahara", "la vallée du Nil", "l'Europe de l'Ouest", "Désert chaud."],
      ["La densité se calcule par :", "population ÷ superficie", "superficie ÷ population", "population × superficie", "hab./km²."],
      ["600 000 habitants sur 4 000 km² donnent :", "150 hab./km²", "1 500 hab./km²", "15 hab./km²", "600 000 ÷ 4 000."],
      ["Le Niger est peu peuplé surtout à cause :", "de l'aridité du Sahara", "de ses volcans", "du froid", "Désert."],
      ["Un facteur humain qui attire la population :", "les emplois des villes", "l'aridité", "les marécages", "Facteur humain."],
      ["La densité moyenne d'un pays :", "cache des contrastes régionaux", "est la même partout", "ne se calcule pas", "C'est une moyenne."],
      ["Au Cameroun, une région très peuplée :", "les hautes terres de l'Ouest", "l'Est forestier", "aucune", "Climat et sols."],
      ["Les monts Mandara, au climat sec, sont peuplés notamment pour des raisons :", "historiques (refuge)", "de neige", "de pétrole", "Le climat ne suffit pas."],
      ["Un grand pays a forcément :", "rien de forcé : tout dépend des facteurs", "plus d'habitants", "moins d'habitants", "Niger vs Bangladesh."]
    ])
  });
})();
