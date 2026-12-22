/* Leçons APPROFONDIES — lot 4a (22/12/2026) : 5e Cultures nationales r1, r2, r3 ; 6e Langues nationales r1.
   Remplacent les versions courtes de 65-inter-6e.js et 66-inter-5e-*.js. Outils : 70-approf-00-outils.js. */
(function () {
  "use strict";
  var A = window.VRT_AP, K = A.C, txt = A.txt, seg = A.seg, rect = A.rect, def = A.def, ex = A.ex, formule = A.formule, methode = A.methode,
    attention = A.attention, astuce = A.astuce, F = A.F, tableau = A.tableau;
  function sol(l, p, c1, c2) { return { f: "boite", c: [0, -4, 0], d: [l, 8, p], coul: c1 || "#CFD8DC", dessus: c2 || "#ECEFF1" }; }
  function bonhomme(x, z, coul, t, y0) { t = t || 1; y0 = y0 || 0; return [{ f: "cylindre", c: [x, y0, z], r: 7 * t, r2: 5 * t, h: 24 * t, n: 12, coul: coul }, { f: "sphere", c: [x, y0 + 31 * t, z], r: 7 * t, coul: "#8D5524" }]; }
  function perso(x, y, coul, h) { h = h || 1; return "<circle cx='" + x + "' cy='" + (y - 34 * h) + "' r='" + (8 * h) + "' fill='#8D5524'/><rect x='" + (x - 8 * h) + "' y='" + (y - 26 * h) + "' width='" + (16 * h) + "' height='" + (26 * h) + "' rx='4' fill='" + coul + "'/>"; }

  /* ═══════════ 5e CULTURES r1 — LA POLITESSE DANS LA SOCIÉTÉ TRADITIONNELLE ═══════════ */
  var REGLES = ["saluer le premier l'aîné", "s'incliner devant un notable", "recevoir à deux mains", "dire « papa », « tonton », pas le prénom", "ne pas couper la parole", "offrir l'eau au visiteur"];
  A.poser("5e-cultures-politesse", {
    c: "5e", m: "cultures", rang: 1, titre: "La politesse dans la société traditionnelle", duree: 40,
    accroche: "Brandon, cousin venu de France pour les vacances, arrive au village de Bandjoun. Il tend une main au notable, l'appelle « Jean-Pierre » et prend le verre de vin de palme d'une seule main. Les anciens se taisent.",
    intro: "La première visite de Brandon chez le notable, et ce que sa cousine Laure lui explique ensuite, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["définir la politesse traditionnelle", "décrire des gestes et des paroles de politesse", "évaluer un comportement à l'aide d'une grille", "expliquer le rôle social de la politesse"],
    enquete: {
      titre: "La visite de Brandon",
      svg: A.svg(640, 200, "Un notable assis sur un tabouret sculpté ; un jeune homme debout lui tend une main ; deux anciens observent",
        rect(0, 0, 640, 200, "#FFF8E1") + rect(0, 160, 640, 40, "#D7CCC8") + rect(380, 130, 50, 30, "#6D4C41", { rx: 4 }) + perso(405, 130, K.VIOLET, 1.1) + "<path d='M392 92l13 -12l13 12Z' fill='" + K.ROUGE + "'/>" +
        perso(300, 160, K.BLEU, 1.1) + seg(310, 118, 380, 112, "#8D5524", 5) + perso(520, 160, K.GRIS) + perso(560, 160, K.GRIS) +
        txt(300, 52, "« Bonjour Jean-Pierre ! »", { s: 12, c: K.ROUGE }) + txt(405, 186, "le notable", { s: 11.5 }) + txt(540, 186, "les anciens", { s: 11.5 })),
      legende: "Brandon salue le notable comme il saluerait un camarade.",
      contexte: "<p>Brandon, 13 ans, passe ses vacances chez sa grand-mère à Bandjoun. Lors de la visite chez un notable, il entre le premier sans attendre, tend la main sans s'incliner, appelle le notable par son prénom et prend le verre d'une seule main. Il coupe la parole pour raconter son voyage. En sortant, il dit à Laure : « Je n'ai rien fait de mal, j'ai dit bonjour ! » Un oncle ajoute : « Ces règles sont dépassées, elles ne servent plus à rien. »</p>",
      documents: [{ t: "La grille de Laure", html: tableau(["Règle de politesse", "Brandon l'a-t-il respectée ?"], REGLES.map(function (r, i) { return [r, i === 4 || i === 0 ? "non" : (i === 5 ? "sans objet (c'est l'hôte qui offre)" : "non")]; })) }],
      question: "Brandon a-t-il été impoli, et à quoi servent les règles de politesse traditionnelles ?",
      tache: "Définis la politesse traditionnelle, évalue la visite de Brandon avec la grille et explique le rôle de ces règles.",
      hypotheses: ["Brandon : dire bonjour suffit ; la façon de le dire n'a pas d'importance.", "L'oncle : ces règles sont dépassées et ne servent plus à rien.", "Laure : la politesse traditionnelle exprime le respect par des gestes et des paroles précis, et elle maintient l'harmonie de la communauté."]
    },
    parties: [
      { t: "Qu'est-ce que la politesse traditionnelle ?",
        html: def("Politesse traditionnelle", "Ensemble de règles de comportement qui expriment le <strong>respect</strong> dû aux autres, en particulier aux <strong>aînés</strong>, aux parents, aux <strong>chefs</strong> et aux <strong>étrangers</strong>. Elle règle les relations selon l'âge, le rang et le sexe.") +
          "<p>Elle s'apprend dès l'enfance, dans la famille et au village, par l'exemple des aînés.</p>" +
          formule("politesse = respect exprimé par des gestes + des paroles + des attitudes") +
          ex("Chez le notable", "Dire « bonjour » est une parole polie, mais le geste (tendre la main sans s'incliner) et le mot (le prénom) ont exprimé un manque de respect."),
        planches: [A.pl3("Saluer un aîné", "Fais tourner la scène : le notable est assis sur son tabouret ; le jeune s'incline et attend qu'on lui tende la main. Comparer avec le jeune resté droit, à gauche.",
          { h: 300, rx: -20, ry: 28, echelle: 1.7, dy: 50, alt: "Un notable assis sur un tabouret, un jeune incliné devant lui et un autre debout", objets: [sol(360, 220, "#BCAAA4", "#D7CCC8"), { f: "cylindre", c: [60, 0, 40], r: 22, h: 26, n: 16, coul: "#6D4C41" }]
            .concat(bonhomme(60, 40, K.VIOLET, 1.1, 26)).concat([{ f: "cylindre", c: [0, 0, -20], r: 8, r2: 6, h: 18, n: 12, coul: K.VERT }, { f: "sphere", c: [10, 22, -10], r: 7, coul: "#8D5524" }]).concat(bonhomme(-100, -20, K.BLEU, 1.1)),
            etiquettes: [{ p: [60, 90, 40], t: "le notable, assis", cote: "d" }, { p: [10, 30, -10], t: "s'incliner, attendre", cote: "d" }, { p: [-100, 40, -20], t: "rester droit : impoli", cote: "g" }] })],
        fil: { html: "<p>Brandon a bien dit « bonjour », mais sans s'incliner et en employant le prénom du notable. Dans la société traditionnelle, la manière compte autant que le mot : dire bonjour ne suffit pas.</p>", verdicts: [[0, "rejetee", "La manière (geste, mot d'adresse) exprime le respect autant que le « bonjour »."]] },
        retenir: "La politesse exprime le respect." },
      { t: "Gestes et paroles de politesse",
        html: tableau(["Règle", "Pourquoi ?"], [["saluer le premier l'aîné ou le visiteur", "reconnaître son rang"], ["s'incliner, plier le genou, baisser la tête", "montrer qu'on honore la personne"], ["recevoir et donner à deux mains (ou main droite soutenue par la gauche)", "montrer qu'on accueille le don entièrement"], ["dire « papa », « maman », « tonton », « grand frère » à un aîné", "le prénom est réservé aux égaux"], ["ne pas couper la parole", "la parole se donne selon le rang"], ["offrir l'eau ou la nourriture au visiteur", "accueillir et créer la confiance"]]) +
          formule("Taux de respect = règles respectées ÷ règles concernées × 100") +
          ex("La grille de Brandon", "Règles qui le concernaient (en visiteur) : 5 (la 6e revient à l'hôte). Règles respectées : 0. Taux : 0 ÷ 5 × 100 = <strong>0 %</strong>. Après les conseils de Laure, à la visite suivante : 4 règles sur 5, soit 4 ÷ 5 × 100 = <strong>80 %</strong>.") +
          "<p>Chez les Peuls du Nord, la retenue et la pudeur (le <em>pulaaku</em>) sont des valeurs essentielles.</p>",
        planches: [A.pl2("La grille avant et après", "Première visite : aucune règle respectée sur 5. Visite suivante : 4 sur 5.", 640, 220, "Deux rangées de cinq cases : vides puis presque toutes cochées",
          (function () {
            var s = "", R = ["saluer l'aîné", "s'incliner", "deux mains", "« papa »", "écouter"];
            R.forEach(function (r, j) { s += txt(170 + j * 96, 30, r, { s: 11, c: K.GRIS }); });
            [["1re visite", [0, 0, 0, 0, 0], "0 %", K.ROUGE], ["2e visite", [1, 1, 1, 1, 0], "80 %", K.VERT]].forEach(function (l, i) {
              var y = 50 + i * 80; s += txt(60, y + 32, l[0], { s: 12.5 });
              l[1].forEach(function (v, j) { var x = 130 + j * 96; s += rect(x, y, 80, 50, v ? "#C8E6C9" : "#FFCDD2", { rx: 8 }) + (v ? "<path d='M" + (x + 26) + " " + (y + 26) + "l10 10l18 -18' stroke='" + K.VERT + "' stroke-width='4' fill='none'/>" : "<path d='M" + (x + 30) + " " + (y + 15) + "l20 20M" + (x + 50) + " " + (y + 15) + "l-20 20' stroke='" + K.ROUGE + "' stroke-width='4'/>"); });
              s += txt(625, y + 32, l[2], { s: 15, a: "end", c: l[3] });
            });
            return s;
          })())],
        fil: { html: "<p>Les règles ont des raisons précises : reconnaître le rang, accueillir un don, donner la parole avec ordre. Et elles s'apprennent vite : Brandon passe de 0 % à 80 % en une visite. Elles ne sont ni absurdes ni impossibles à suivre.</p>", verdicts: [] },
        retenir: "Saluer, s'incliner, recevoir à deux mains, ne pas couper la parole." },
      { t: "Le rôle de la politesse",
        html: tableau(["Rôle", "Exemple"], [["maintenir la paix et l'harmonie", "on évite les offenses qui créent des conflits"], ["montrer sa bonne éducation et honorer sa famille", "« c'est l'enfant de qui ? » : la politesse de l'enfant honore ses parents"], ["créer la confiance avec les étrangers", "l'eau offerte au visiteur"], ["transmettre les valeurs", "les plus jeunes imitent les aînés"]]) +
          methode("Se comporter dans une culture qu'on connaît mal", ["observer comment font les autres ;", "demander à un proche avant la visite ;", "en cas d'erreur, s'excuser simplement."]) +
          attention("Les règles varient selon les peuples : <strong>observer et demander</strong>, c'est déjà être poli.") +
          astuce("Les « trois A » de la politesse traditionnelle : <strong>A</strong>ttendre (son tour, la parole), <strong>A</strong>baisser (la tête, le corps), <strong>A</strong>ccueillir à deux mains."),
        planches: [A.pl2("Ce que la politesse construit", "Les gestes de politesse produisent respect, confiance et paix dans la communauté.", 640, 200, "Trois piliers : respect, confiance, paix, qui soutiennent la communauté",
          (function () {
            var s = rect(120, 40, 400, 30, K.NUIT, { rx: 6 }) + txt(320, 61, "l'harmonie de la communauté", { s: 13, c: "#fff" });
            [["respect", 170, K.VIOLET], ["confiance", 320, K.BLEU], ["paix", 470, K.VERT]].forEach(function (p) { s += rect(p[1] - 40, 70, 80, 90, p[2], { rx: 4 }) + txt(p[1], 120, p[0], { s: 12.5, c: "#fff" }); });
            return s + rect(100, 160, 440, 20, "#BCAAA4", { rx: 4 }) + txt(320, 175, "gestes et paroles de politesse", { s: 11.5 });
          })())],
        fil: { html: "<p>Laure avait raison : la politesse traditionnelle exprime le respect par des gestes et des paroles précis, et elle maintient l'harmonie. Elle n'est pas dépassée : elle continue de créer la confiance entre les générations et avec les visiteurs.</p>", verdicts: [[1, "rejetee", "Elle maintient la paix et la confiance : elle n'est pas dépassée."], [2, "validee", "Respect exprimé par des gestes précis ; harmonie de la communauté."]] },
        retenir: "Un enfant poli honore toute sa famille." }
    ],
    denouement: {
      titre: "Ce que Laure explique à Brandon",
      etapes: ["La manière de saluer compte autant que le mot (indice 1).", "Brandon a respecté 0 règle sur 5, puis 4 sur 5 à la visite suivante (indice 2).", "Ces règles maintiennent respect, confiance et paix (indice 3)."],
      formules: [F("Première visite", "0 ÷ 5 × 100", "0 %"), F("Visite suivante", "4 ÷ 5 × 100", "80 %"), F("Politesse", "gestes + paroles + attitudes", "respect"), F("Les trois A", "attendre, abaisser, accueillir", "à retenir")],
      reponse: "<p>Brandon a été impoli sans le vouloir : la <strong>politesse traditionnelle</strong> exprime le respect dû aux aînés, aux chefs et aux visiteurs par des gestes et des paroles précis. Il aurait dû <strong>attendre</strong> qu'on l'invite à saluer, <strong>s'incliner</strong> devant le notable, l'appeler « papa » ou « tonton » et non par son prénom, <strong>recevoir le verre à deux mains</strong> et <strong>ne pas couper la parole</strong>. Sa grille passe de 0 % à 80 % dès la visite suivante. Ces règles ne sont pas dépassées : elles maintiennent la paix, honorent la famille et créent la confiance. Et quand on ne connaît pas les règles, on observe et on demande.</p>",
      transfert: "<p>Une élève reçoit un cadeau de sa grand-mère d'une seule main, l'appelle par son prénom, mais la salue la première et ne lui coupe pas la parole. Calcule son taux de respect sur ces 4 règles et donne-lui un conseil. <em>(2 ÷ 4 × 100 = 50 % ; recevoir à deux mains, dire « mama » ou « grand-mère ».)</em></p>"
    },
    apc: { situation: "Un cousin venu de l'étranger salue un notable sans s'incliner et l'appelle par son prénom ; les anciens sont choqués.", tache: "Explique-lui les règles de politesse qu'il aurait dû respecter." },
    revision: ["Politesse : règles qui expriment le respect dû aux aînés, chefs, étrangers.", "Saluer le premier l'aîné, s'incliner, recevoir à deux mains.", "Ne pas appeler un aîné par son prénom ; ne pas couper la parole.", "Rôles : paix, bonne éducation, confiance, transmission.", "Les règles varient : observer et demander."],
    exo: "<p>Écris à Brandon un message de quatre phrases qui lui explique comment saluer un notable lors de sa prochaine visite.</p>",
    quiz: A.qcm([
      ["La politesse traditionnelle exprime surtout :", "le respect", "la richesse", "la force", "Définition."],
      ["Devant un notable, on :", "s'incline ou baisse la tête", "le tutoie", "l'appelle par son prénom", "Geste."],
      ["Pour recevoir un objet d'un aîné, on utilise :", "les deux mains", "la main gauche seule", "le pied", "Accueillir le don."],
      ["On appelle un aîné :", "« papa », « tonton », « grand frère »", "par son prénom", "par son surnom", "Parole."],
      ["Couper la parole à un aîné est :", "impoli", "poli", "obligatoire", "Ordre de la parole."],
      ["Le pulaaku des Peuls valorise :", "la retenue et la pudeur", "le bruit", "la colère", "Valeur."],
      ["4 règles respectées sur 5 donnent :", "80 %", "45 %", "20 %", "4 ÷ 5 × 100."],
      ["Un rôle de la politesse :", "maintenir la paix", "créer des conflits", "humilier", "Harmonie."],
      ["Face à une culture qu'on connaît mal, on :", "observe et demande", "fait comme chez soi", "se moque", "Méthode."],
      ["La politesse d'un enfant :", "honore sa famille", "n'intéresse personne", "est inutile", "Bonne éducation."]
    ])
  });

  /* ═══════════ 5e CULTURES r2 — LES DROITS DES INDIVIDUS DANS LA SOCIÉTÉ TRADITIONNELLE ═══════════ */
  function champ3D(parts, coul) {
    var o = [sol(440, 260, "#A1887F", "#BCAAA4")], i, n = parts.length, larg = 360 / n;
    for (i = 0; i < n; i++) o.push({ f: "boite", c: [-180 + larg * (i + 0.5), 4, 0], d: [larg - 4, 8, 180], coul: parts[i], dessus: parts[i] === "#EF6C00" ? "#FFB74D" : "#9CCC65", ec: [(i - (n - 1) / 2) * 24, 0, 0] });
    return o;
  }
  A.poser("5e-cultures-droits", {
    c: "5e", m: "cultures", rang: 2, titre: "Les droits des individus dans la société traditionnelle", duree: 40,
    accroche: "Après la mort de ses parents, Abega, 12 ans, a été recueilli par son oncle, qui lui a donné un champ. « C'est de la charité », dit un camarade. Au même moment, ses cousines apprennent qu'elles n'hériteront d'aucune terre de leur père.",
    intro: "L'histoire d'Abega et de ses cousines Mbezele et Ngono, dans un village près d'Obala, est ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["citer les droits reconnus aux individus dans la société traditionnelle", "expliquer qui les garantit", "comparer un partage coutumier et un partage selon la loi", "distinguer les valeurs à garder et les injustices à corriger"],
    enquete: {
      titre: "L'orphelin et l'héritage",
      svg: A.svg(640, 200, "Un champ divisé en parcelles, un jeune garçon avec son oncle, et deux filles à l'écart",
        rect(0, 0, 640, 200, "#F1F8E9") + [0, 1, 2, 3, 4].map(function (i) { return rect(40 + i * 70, 110, 64, 70, i < 3 ? "#9CCC65" : "#E0E0E0", { st: "#689F38" }); }).join("") +
        perso(470, 170, K.VIOLET, 1.1) + perso(500, 170, K.BLEU, 0.85) + perso(580, 170, K.ROUGE, 0.85) + perso(610, 170, K.ORANGE, 0.85) +
        txt(215, 96, "les 6 hectares du père de Mbezele et Ngono", { s: 12 }) + txt(485, 70, "l'oncle et Abega", { s: 11.5 }) + txt(595, 70, "les cousines", { s: 11.5 })),
      legende: "Un champ partagé entre les fils seulement, selon l'ancienne coutume.",
      contexte: "<p>Dans un village près d'Obala, Abega, orphelin, vit chez son oncle Essomba, qui lui a donné un champ à cultiver. Le frère d'Essomba vient de mourir en laissant <strong>6 hectares</strong> à ses <strong>5 enfants</strong> : 3 fils et 2 filles, Mbezele et Ngono. Un ancien veut appliquer la vieille coutume : la terre aux fils seulement. Un camarade d'Abega affirme : « Dans la tradition, personne n'a de droits ; on reçoit seulement par charité. »</p>",
      documents: [{ t: "Deux règles de partage", html: tableau(["Règle", "Qui hérite de la terre ?"], [["ancienne coutume du village", "les 3 fils, à parts égales"], ["loi camerounaise", "les 5 enfants, à parts égales, filles comprises"]]) + "<p>Quand une coutume contredit la loi, c'est la loi qui s'applique.</p>" }],
      question: "Le champ d'Abega est-il de la charité, et comment partager justement l'héritage des 6 hectares ?",
      tache: "Cite les droits reconnus par la société traditionnelle, dis qui les garantit, puis compare les deux partages.",
      hypotheses: ["Le camarade : dans la tradition, personne n'a de droits ; tout est charité.", "L'ancien : la coutume est toujours juste et doit s'appliquer telle quelle.", "La professeure : la tradition reconnaît de vrais droits garantis par la communauté, mais certaines coutumes injustes sont corrigées par la loi."]
    },
    parties: [
      { t: "Les droits reconnus",
        html: tableau(["Droit", "Exemple"], [["droit à la protection", "l'enfant, l'orphelin, la veuve sont pris en charge par la famille élargie"], ["droit à la terre", "chaque membre du lignage reçoit une parcelle à cultiver"], ["droit à l'héritage", "les biens sont transmis selon les règles du lignage"], ["droit à la parole", "chacun peut s'exprimer au conseil, selon son rang"], ["droit à la justice", "le conflit est jugé par les aînés ou le chef"]]) +
          def("Droit (traditionnel)", "Ce que la communauté <strong>doit</strong> à chacun de ses membres, et qu'elle garantit par ses règles et ses coutumes. Ce n'est pas une faveur qu'on peut refuser.") +
          ex("Le champ d'Abega", "En recevant un champ, Abega exerce deux droits : le <strong>droit à la protection</strong> (l'oncle le recueille) et le <strong>droit à la terre</strong> (il reçoit une parcelle du lignage).") +
          formule("orphelin recueilli + parcelle donnée = droits à la protection et à la terre"),
        planches: [A.pl2("Cinq droits garantis par la communauté", "Autour de la personne, les cinq droits que la communauté traditionnelle lui garantit.", 640, 210, "Une personne au centre entourée de cinq droits",
          (function () {
            var s = "", D = [["protection", K.BLEU], ["terre", K.VERT], ["héritage", K.ORANGE], ["parole", K.VIOLET], ["justice", K.NUIT]];
            D.forEach(function (d, i) { var a = -Math.PI / 2 + i / 5 * 2 * Math.PI, x = 320 + Math.cos(a) * 200, y = 108 + Math.sin(a) * 76; s += seg(320, 108, x, y, "#CFD8DC", 2) + rect(x - 56, y - 16, 112, 32, d[1], { rx: 16 }) + txt(x, y + 5, d[0], { s: 12.5, c: "#fff" }); });
            return s + "<circle cx='320' cy='108' r='26' fill='" + K.OR + "'/>" + txt(320, 113, "Abega", { s: 12, c: K.NUIT });
          })())],
        fil: { html: "<p>La protection de l'orphelin et la parcelle de terre sont des règles que la famille élargie doit respecter : ce sont des droits, pas de la charité.</p>", verdicts: [[0, "rejetee", "Protection et terre sont des droits garantis par la communauté, pas de la charité."]] },
        retenir: "La communauté protège et partage." },
      { t: "Qui garantit ces droits ?",
        html: tableau(["Garant", "Rôle"], [["la famille élargie (oncles, tantes, grands-parents)", "recueille, nourrit, élève"], ["le chef de famille ou de lignage", "attribue les terres, règle les héritages"], ["le chef traditionnel et son conseil de notables", "juge les conflits, fait respecter les règles"], ["les coutumes transmises oralement", "fixent les règles que tous connaissent"]]) +
          methode("Analyser une situation de droit", ["quel droit est en jeu ?", "qui doit le garantir ?", "la règle appliquée est-elle conforme à la loi ?"]) +
          ex("L'héritage des 6 hectares", "Droit en jeu : l'<strong>héritage</strong>. Garant : le chef de famille et le conseil. Question : la règle « terre aux fils seulement » est-elle conforme à la loi ?"),
        planches: [A.pl2("Les garants, du plus proche au plus large", "Cercles emboîtés : la famille élargie, le chef de lignage, le chef traditionnel, et les coutumes qui fixent les règles.", 640, 210, "Quatre cercles emboîtés autour d'une personne",
          (function () {
            var s = "", C = [[95, "#E3F2FD", "coutumes"], [72, "#C5CAE9", "chef traditionnel"], [50, "#B2DFDB", "chef de lignage"], [28, "#FFF9C4", "famille"]];
            C.forEach(function (c, i) { s += "<circle cx='200' cy='105' r='" + c[0] + "' fill='" + c[1] + "' stroke='#90A4AE'/>"; s += seg(200 + c[0] * 0.71, 105 - c[0] * 0.71, 400, 30 + i * 46, "#90A4AE", 1) + txt(406, 34 + i * 46, c[2], { s: 12.5, a: "start" }); });
            return s + "<circle cx='200' cy='105' r='8' fill='" + K.OR + "'/>";
          })())],
        fil: { html: "<p>La famille élargie, le chef et les coutumes garantissent ces droits. Mais une coutume peut aussi être injuste : il faut vérifier si elle respecte la loi.</p>", verdicts: [] },
        retenir: "La famille élargie et le chef garantissent les droits." },
      { t: "Tradition et loi : le partage de l'héritage",
        html: formule("Part de chacun = surface totale ÷ nombre d'héritiers") +
          ex("Selon l'ancienne coutume", "6 ha ÷ 3 fils = <strong>2 ha</strong> par fils ; les 2 filles : <strong>0 ha</strong>.") +
          ex("Selon la loi camerounaise", "6 ha ÷ 5 enfants = <strong>1,2 ha</strong> par enfant, filles comprises. Vérification : 1,2 × 5 = 6 ha.") +
          "<p>Certaines règles traditionnelles excluaient les femmes de l'héritage de la terre. Aujourd'hui, la loi reconnaît l'<strong>égalité de tous les enfants</strong> devant l'héritage et protège les droits de la femme et de l'enfant.</p>" +
          attention("Quand une coutume contredit la loi, <strong>c'est la loi qui s'applique</strong>.") +
          astuce("Garder ce qui <strong>protège</strong> (la solidarité envers l'orphelin), corriger ce qui <strong>exclut</strong> (les filles privées d'héritage)."),
        planches: [A.pl3("Le champ des 6 hectares", "Fais tourner le champ, puis écarte les parcelles : selon la loi, 5 parcelles égales de 1,2 ha, une par enfant (vert foncé pour les fils, orange pour Mbezele et Ngono).",
          { h: 280, rx: -30, ry: 18, echelle: 0.95, dy: 30, alt: "Un champ divisé en cinq parcelles égales de couleurs différentes", eclate: "Écarter les parcelles", objets: champ3D(["#558B2F", "#558B2F", "#558B2F", "#EF6C00", "#EF6C00"]),
            etiquettes: [{ p: [-144, 10, 0], t: "fils : 1,2 ha", cote: "g", ec: [-48, 0, 0] }, { p: [108, 10, 0], t: "Mbezele : 1,2 ha", cote: "d", ec: [24, 0, 0] }, { p: [180, 10, 0], t: "Ngono : 1,2 ha", cote: "d", ec: [48, 0, 0] }] })],
        fil: { html: "<p>La professeure avait raison : la tradition garantit de vrais droits (protection, terre), mais la coutume qui prive les filles d'héritage est corrigée par la loi. Chaque enfant reçoit 1,2 ha, filles comprises.</p>", verdicts: [[1, "rejetee", "La coutume qui exclut les filles contredit la loi : c'est la loi qui s'applique."], [2, "validee", "Droits réels garantis par la communauté ; injustices corrigées par la loi (1,2 ha chacun)."]] },
        retenir: "Garder les valeurs de solidarité, corriger les injustices." }
    ],
    denouement: {
      titre: "Un droit pour Abega, une part pour chaque enfant",
      etapes: ["Le champ d'Abega relève des droits à la protection et à la terre (indice 1).", "Famille élargie, chef et coutumes garantissent les droits (indice 2).", "Selon la loi : 6 ÷ 5 = 1,2 ha par enfant, filles comprises (indice 3)."],
      formules: [F("Partage coutumier", "6 ha ÷ 3 fils", "2 ha par fils, 0 pour les filles"), F("Partage selon la loi", "6 ha ÷ 5 enfants", "1,2 ha chacun"), F("Vérification", "1,2 × 5", "6 ha"), F("Règle", "coutume contraire à la loi", "la loi s'applique")],
      reponse: "<p>Le champ d'Abega n'est pas de la charité : dans la société traditionnelle, l'orphelin a un <strong>droit à la protection</strong> et un <strong>droit à la terre</strong>, garantis par la famille élargie, le chef de lignage, le chef traditionnel et les coutumes. Les individus ont aussi droit à l'héritage, à la parole et à la justice. Mais une coutume peut être injuste : priver Mbezele et Ngono de terre contredit la loi camerounaise, qui reconnaît l'égalité de tous les enfants. Le partage juste donne <strong>6 ÷ 5 = 1,2 ha</strong> à chacun des cinq enfants.</p>",
      transfert: "<p>Un père laisse 9 hectares à 4 fils et 2 filles. Calcule la part de chacun selon l'ancienne coutume (fils seulement), puis selon la loi. <em>(9 ÷ 4 = 2,25 ha par fils, 0 pour les filles ; 9 ÷ 6 = 1,5 ha par enfant.)</em></p>"
    },
    apc: { situation: "Un orphelin a reçu un champ de son oncle ; dans la même famille, des filles risquent d'être privées d'héritage.", tache: "Montre que le champ de l'orphelin est un droit et propose un partage juste de l'héritage." },
    revision: ["Droits : protection, terre, héritage, parole, justice.", "Garants : famille élargie, chef de lignage, chef traditionnel, coutumes.", "Part de chacun = surface ÷ nombre d'héritiers.", "La loi reconnaît l'égalité des enfants devant l'héritage.", "Coutume contraire à la loi : la loi s'applique."],
    exo: "<p>Montre, en trois phrases, que le champ reçu par Abega est un droit et non de la charité.</p>",
    quiz: A.qcm([
      ["L'orphelin recueilli par son oncle exerce son droit à :", "la protection", "la retraite", "le vote", "Famille élargie."],
      ["Recevoir une parcelle du lignage, c'est le droit à :", "la terre", "la parole", "la justice", "Droit."],
      ["Un conflit est jugé traditionnellement par :", "les aînés ou le chef", "un tirage au sort", "les enfants", "Droit à la justice."],
      ["La famille élargie comprend :", "oncles, tantes, grands-parents", "seulement les parents", "les voisins", "Garant."],
      ["6 ha partagés entre 3 fils donnent à chacun :", "2 ha", "3 ha", "1,2 ha", "6 ÷ 3."],
      ["6 ha partagés entre 5 enfants donnent à chacun :", "1,2 ha", "2 ha", "1,5 ha", "6 ÷ 5."],
      ["Selon la loi camerounaise, les filles :", "héritent comme les fils", "n'héritent pas", "héritent la moitié", "Égalité."],
      ["Quand une coutume contredit la loi :", "la loi s'applique", "la coutume s'applique", "on tire au sort", "Hiérarchie."],
      ["Un droit traditionnel est :", "ce que la communauté doit à chacun", "une faveur", "une punition", "Définition."],
      ["Une valeur traditionnelle à garder :", "la solidarité envers l'orphelin", "l'exclusion des filles", "le mépris des cadets", "Garder et corriger."]
    ])
  });

  /* ═══════════ 5e CULTURES r3 — LES DEVOIRS DES INDIVIDUS DANS LA SOCIÉTÉ TRADITIONNELLE ═══════════ */
  function route3D() {
    var o = [sol(520, 240, "#689F38", "#8BC34A")], i;
    for (i = 0; i < 4; i++) o.push({ f: "boite", c: [-195 + i * 130, 2, 0], d: [126, 4, 60], coul: i < 3 ? "#A1887F" : "#33691E", dessus: i < 3 ? "#BCAAA4" : "#558B2F", ec: [(i - 1.5) * 20, 0, 0] });
    for (i = 0; i < 10; i++) o.push({ f: "cone", c: [70 + (i % 5) * 26, 2, -18 + Math.floor(i / 5) * 30], r: 10, h: 26, coul: "#2E7D32", ec: [30, 0, 0] });
    [-220, -170, -90, -40, 40].forEach(function (x, k) { o = o.concat(bonhomme(x, -50 + (k % 2) * 8, [K.BLEU, K.ORANGE, K.VIOLET][k % 3], 0.9)); });
    return o;
  }
  A.poser("5e-cultures-devoirs", {
    c: "5e", m: "cultures", rang: 3, titre: "Les devoirs des individus dans la société traditionnelle", duree: 40,
    accroche: "Le chef du village de Nkol-Ngok convoque les 60 jeunes pour débroussailler les 3 km de route avant les pluies. Vingt d'entre eux restent chez eux : « Ce n'est pas notre travail. »",
    intro: "La journée de travail communautaire de Nkol-Ngok, et le débat entre Owono, qui y est allé, et son voisin Mvogo, qui a refusé, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["citer les devoirs des individus dans la société traditionnelle", "expliquer leur importance pour le groupe", "calculer la charge de travail partagée", "relier chaque droit à un devoir"],
    enquete: {
      titre: "La route de Nkol-Ngok",
      svg: A.svg(640, 200, "Une route de terre envahie de hautes herbes, des jeunes avec des machettes sur une partie, une partie encore broussailleuse",
        rect(0, 0, 640, 200, "#DCEDC8") + "<path d='M0 130Q320 100 640 130V160Q320 130 0 160Z' fill='#BCAAA4'/>" +
        (function () { var s = "", i; for (i = 0; i < 18; i++) { var x = 380 + i * 14; s += "<path d='M" + x + " 150l4 -34l4 34Z' fill='#558B2F'/>"; } return s; })() +
        perso(80, 140, K.BLEU) + perso(150, 136, K.ORANGE) + perso(220, 134, K.VIOLET) + perso(290, 134, K.BLEU) + txt(190, 70, "40 jeunes au travail", { s: 12 }) + txt(500, 90, "20 absents : la brousse reste", { s: 12, c: K.ROUGE })),
      legende: "La route communautaire : une partie débroussaillée, une partie encore envahie.",
      contexte: "<p>À Nkol-Ngok, avant la saison des pluies, le chef convoque les <strong>60 jeunes</strong> du village pour débroussailler <strong>3 km</strong> de route qui mènent au marché et au centre de santé. <strong>20 jeunes</strong> refusent. Mvogo explique : « Ce n'est pas mon travail, je n'ai pas de voiture. » Un autre absent ajoute : « De toute façon, on ne me punira pas. » Owono, lui, est allé travailler.</p>",
      documents: [{ t: "Les usagers de la route", html: tableau(["Usage", "Qui ?"], [["aller au marché vendre le cacao", "toutes les familles"], ["transporter un malade au centre de santé", "toutes les familles"], ["aller à l'école du village voisin", "tous les enfants"]]) }],
      question: "Débroussailler la route est-il un devoir, et que se passe-t-il quand des jeunes refusent ?",
      tache: "Cite les devoirs des individus, calcule la charge de travail et relie les droits de Mvogo à ses devoirs.",
      hypotheses: ["Mvogo : les travaux communautaires ne concernent que ceux qui en profitent directement.", "Un autre absent : refuser ses devoirs n'a aucune conséquence, ni pour le groupe ni pour soi.", "Owono : chacun a des devoirs envers le groupe en échange de sa protection ; refuser alourdit la charge des autres et peut être sanctionné."]
    },
    parties: [
      { t: "Les principaux devoirs",
        html: tableau(["Devoir", "Exemple"], [["respecter les aînés, les parents, le chef et les règles", "obéir à la convocation du chef"], ["travailler pour nourrir la famille", "champ, pêche, élevage"], ["participer aux travaux communautaires", "routes, puits, case du chef"], ["être solidaire", "aider aux funérailles, aux mariages, aux récoltes"], ["garder les secrets et participer aux rites", "respecter les initiations"], ["transmettre les valeurs aux plus jeunes", "raconter, montrer l'exemple"]]) +
          def("Devoir (traditionnel)", "Ce que chaque membre <strong>doit</strong> à la communauté en échange de la protection et des droits qu'elle lui garantit.") +
          ex("La route", "La route sert à tous : marché, centre de santé, école. Même sans voiture, Mvogo l'emprunte pour vendre son cacao ou conduire un malade.") +
          formule("profit de tous → devoir de tous"),
        planches: [A.pl2("À qui sert la route ?", "Toutes les familles l'utilisent : pour le marché, la santé, l'école.", 640, 200, "Une route qui relie le village au marché, au centre de santé et à l'école",
          (function () {
            var s = "<path d='M60 110H580' stroke='#BCAAA4' stroke-width='22' stroke-linecap='round'/>" + rect(30, 70, 90, 80, K.VERT, { rx: 10 }) + txt(75, 115, "village", { s: 12.5, c: "#fff" });
            [["marché", 250, K.ORANGE], ["centre de santé", 400, K.ROUGE], ["école", 550, K.BLEU]].forEach(function (p) { s += rect(p[1] - 55, 30, 110, 36, p[2], { rx: 10 }) + txt(p[1], 53, p[0], { s: 12, c: "#fff" }) + seg(p[1], 66, p[1], 98, p[2], 2); });
            return s + txt(320, 170, "3 km de route = un bien commun", { s: 12.5, c: K.NUIT });
          })())],
        fil: { html: "<p>La route sert à toutes les familles, pour le marché, le centre de santé et l'école : même Mvogo, qui n'a pas de voiture, en profite. Les travaux communautaires concernent donc tout le monde.</p>", verdicts: [[0, "rejetee", "La route sert à tous (marché, santé, école), même à ceux qui n'ont pas de voiture."]] },
        retenir: "Respect, travail, solidarité, participation." },
      { t: "Pourquoi ces devoirs ? La part de chacun",
        html: formule("Part de chacun = longueur totale ÷ nombre de travailleurs") +
          ex("Si les 60 jeunes viennent", "3 km = 3 000 m. 3 000 ÷ 60 = <strong>50 m</strong> par jeune.") +
          ex("Avec 20 absents", "3 000 ÷ 40 = <strong>75 m</strong> par jeune : 25 m de plus chacun, soit 25 ÷ 50 × 100 = <strong>50 %</strong> de travail en plus pour ceux qui sont venus.") +
          "<p>Le groupe ne peut survivre que si chacun apporte sa part. La solidarité garantit qu'on sera aidé à son tour : le « travail en groupe » d'entraide, où les voisins cultivent ensemble le champ de chacun à tour de rôle, existe dans de nombreuses régions du Cameroun.</p>" +
          attention("Refuser son devoir ne fait pas disparaître le travail : il retombe sur les autres."),
        planches: [A.pl3("Les 3 km de route", "Fais tourner la route, puis sépare les tronçons : trois tronçons débroussaillés par les 40 jeunes présents, le dernier encore envahi par la brousse.",
          { h: 290, rx: -28, ry: 16, echelle: 0.95, dy: 30, alt: "Une route en quatre tronçons, trois dégagés et un couvert de buissons, avec des jeunes au travail", eclate: "Séparer les tronçons", objets: route3D(),
            etiquettes: [{ p: [-195, 8, 0], t: "tronçon dégagé", cote: "g", ec: [-30, 0, 0] }, { p: [130, 30, 0], t: "brousse restante", cote: "d", ec: [30, 0, 0] }, { p: [-40, 40, -50], t: "40 jeunes : 75 m chacun", cote: "d" }] })],
        fil: { html: "<p>Les 20 absents n'ont pas fait disparaître le travail : il retombe sur les 40 autres, qui débroussaillent 75 m chacun au lieu de 50 m, soit 50 % de plus. Le refus a bien des conséquences pour le groupe.</p>", verdicts: [[1, "rejetee", "Le refus alourdit de 50 % la charge des autres : il a des conséquences."]] },
        retenir: "Ce que je donne au groupe me revient." },
      { t: "Droits et devoirs sont liés",
        html: tableau(["Droit", "Devoir correspondant"], [["être protégé", "protéger les plus faibles"], ["recevoir une terre", "la travailler et l'entretenir"], ["être entendu", "écouter les autres"], ["être aidé", "aider à son tour"], ["utiliser la route", "l'entretenir avec les autres"]]) +
          methode("Relier droit et devoir", ["nommer le droit dont on profite ;", "chercher le devoir qui le rend possible ;", "vérifier qu'on remplit ce devoir."]) +
          ex("Mvogo", "Il profite de la route (droit) mais refuse de l'entretenir (devoir). Il s'expose à une <strong>sanction</strong> : amende, réprimande publique, mise à l'écart lors de la prochaine entraide.") +
          astuce("Pour retenir : <strong>chaque droit a son devoir</strong>, comme chaque main a sa paume."),
        planches: [A.pl2("La balance des droits et des devoirs", "Pour que la communauté tienne, les droits reçus et les devoirs accomplis doivent s'équilibrer.", 640, 200, "Une balance équilibrée avec à gauche les droits et à droite les devoirs",
          "<path d='M320 180V60' stroke='" + K.GRIS + "' stroke-width='6'/><path d='M140 70H500' stroke='" + K.GRIS + "' stroke-width='5'/><path d='M290 180h60' stroke='" + K.GRIS + "' stroke-width='8'/>" +
          rect(60, 80, 170, 96, "#E3F2FD", { rx: 10, st: K.BLEU }) + txt(145, 102, "droits reçus", { s: 13, c: K.BLEU }) + ["protection", "terre", "route"].map(function (t, i) { return txt(145, 126 + i * 18, t, { s: 11.5 }); }).join("") +
          rect(410, 80, 170, 96, "#E8F5E9", { rx: 10, st: K.VERT }) + txt(495, 102, "devoirs accomplis", { s: 13, c: K.VERT }) + ["protéger", "cultiver", "entretenir"].map(function (t, i) { return txt(495, 126 + i * 18, t, { s: 11.5 }); }).join(""))],
        fil: { html: "<p>Owono avait raison : chacun a des devoirs envers le groupe en échange de ses droits. Mvogo utilise la route ; il doit l'entretenir. En refusant, il alourdit la charge des autres et s'expose à une sanction.</p>", verdicts: [[2, "validee", "Droits et devoirs liés ; le refus pèse sur les autres et peut être sanctionné."]] },
        retenir: "Chaque droit a son devoir." }
    ],
    denouement: {
      titre: "Ce qu'Owono répond à Mvogo",
      etapes: ["La route sert à toutes les familles : c'est un bien commun (indice 1).", "Avec 20 absents, chacun débroussaille 75 m au lieu de 50 m, soit 50 % de plus (indice 2).", "Droit d'utiliser la route, devoir de l'entretenir ; le refus est sanctionné (indice 3)."],
      formules: [F("Longueur", "3 km", "3 000 m"), F("Avec 60 jeunes", "3 000 ÷ 60", "50 m chacun"), F("Avec 40 jeunes", "3 000 ÷ 40", "75 m chacun"), F("Surcharge", "25 ÷ 50 × 100", "50 % de travail en plus")],
      reponse: "<p>Débroussailler la route est un <strong>devoir</strong> : dans la société traditionnelle, chacun doit respecter les aînés et le chef, travailler, participer aux <strong>travaux communautaires</strong>, être solidaire et transmettre les valeurs, en échange de la protection et des droits que la communauté lui garantit. La route sert à toutes les familles (marché, centre de santé, école), même à Mvogo. Son refus a des conséquences : avec 40 jeunes au lieu de 60, chacun débroussaille <strong>75 m au lieu de 50 m</strong>, soit 50 % de travail en plus. Mvogo s'expose aussi à une sanction : amende, réprimande publique ou mise à l'écart lors de la prochaine entraide.</p>",
      transfert: "<p>Pour creuser un puits, il faut 120 heures de travail. Si 30 villageois participent, combien d'heures chacun fait-il ? Et si 6 refusent ? <em>(120 ÷ 30 = 4 h ; 120 ÷ 24 = 5 h, soit 1 h de plus chacun, 25 % de plus.)</em></p>"
    },
    apc: { situation: "Le chef convoque les jeunes pour débroussailler la route ; un voisin refuse en disant que ce n'est pas son travail.", tache: "Explique-lui pourquoi ce travail est un devoir et ce qu'il risque en refusant." },
    revision: ["Devoirs : respect, travail, travaux communautaires, solidarité, rites, transmission.", "Les travaux communautaires profitent à tous.", "Part de chacun = travail total ÷ nombre de travailleurs.", "Chaque droit a son devoir.", "Sanctions possibles : amende, réprimande, mise à l'écart."],
    exo: "<p>Écris à Mvogo un message de quatre phrases qui lui explique pourquoi il doit participer, en utilisant le calcul de la part de chacun.</p>",
    quiz: A.qcm([
      ["Participer à l'entretien de la route est :", "un devoir communautaire", "une faveur", "interdit", "Travaux communautaires."],
      ["Un devoir traditionnel est :", "ce que chacun doit au groupe", "ce que le groupe doit à chacun", "une punition", "Définition."],
      ["3 km de route pour 60 jeunes font, par jeune :", "50 m", "20 m", "500 m", "3 000 ÷ 60."],
      ["3 km pour 40 jeunes font, par jeune :", "75 m", "50 m", "40 m", "3 000 ÷ 40."],
      ["Passer de 50 m à 75 m, c'est une hausse de :", "50 %", "25 %", "75 %", "25 ÷ 50 × 100."],
      ["Le droit d'être aidé correspond au devoir de :", "aider à son tour", "se taire", "partir", "Droit et devoir."],
      ["Le droit de recevoir une terre correspond au devoir de :", "la travailler", "la vendre", "l'abandonner", "Droit et devoir."],
      ["Une sanction possible pour qui refuse ses devoirs :", "une amende ou une réprimande", "une récompense", "un cadeau", "Sanction."],
      ["Le travail en groupe d'entraide consiste à :", "cultiver ensemble le champ de chacun à tour de rôle", "vendre ensemble", "se reposer", "Solidarité."],
      ["Refuser un travail communautaire :", "alourdit la charge des autres", "n'a aucun effet", "fait disparaître le travail", "Conséquence."]
    ])
  });

  /* ═══════════ 6e LANGUES NATIONALES r1 — LES NOTIONS DE LA DIVERSITÉ LINGUISTIQUE ═══════════ */
  function marche3D() {
    var o = [sol(440, 300, "#BCAAA4", "#D7CCC8"), { f: "cylindre", c: [0, 0, 0], r: 44, h: 8, n: 24, coul: K.OR, dessus: "#FFE082" }];
    [[-140, -80, K.VERT], [140, -80, K.VIOLET], [-140, 80, K.BLEU], [140, 80, K.ORANGE]].forEach(function (g) {
      o.push({ f: "cylindre", c: [g[0], 0, g[1]], r: 40, h: 4, n: 20, coul: g[2], ec: [g[0] * 0.3, 0, g[1] * 0.3] });
      o = o.concat(bonhomme(g[0] - 14, g[1], g[2], 0.8).concat(bonhomme(g[0] + 14, g[1], g[2], 0.8)).map(function (b) { b.ec = [g[0] * 0.3, 0, g[1] * 0.3]; return b; }));
    });
    o = o.concat(bonhomme(-12, 0, K.ROUGE, 0.8, 8)).concat(bonhomme(12, 0, K.NUIT, 0.8, 8));
    return o;
  }
  A.poser("6e-ln-diversite", {
    c: "6e", m: "ln", rang: 1, titre: "Les notions liées à la diversité linguistique", duree: 40,
    accroche: "« Le ghomálá', ce n'est qu'un patois ; les vraies langues, ce sont le français et l'anglais », affirme Junior. Sa grand-mère, qui ne parle que ghomálá', éclate de rire.",
    intro: "Le débat dans la 6e B du lycée de Bafoussam, et le sondage des langues parlées par les 45 élèves, sont ton fil rouge : à chaque partie, un indice t'aide à trancher entre trois avis.",
    objectifs: ["définir langue, dialecte et langue maternelle", "distinguer langue officielle, nationale et véhiculaire", "expliquer la diversité linguistique, le bilinguisme et le multilinguisme", "exploiter un sondage de classe (pourcentages)"],
    enquete: {
      titre: "« Ce n'est qu'un patois »",
      svg: A.svg(640, 200, "Une salle de classe avec des bulles de paroles dans plusieurs langues",
        rect(0, 0, 640, 200, "#F5F7FB") + [["(en ghomálá')", 90, K.VERT], ["Bonjour !", 220, K.BLEU], ["Good morning", 350, K.VIOLET], ["(en fulfulde)", 480, K.ORANGE], ["How you dey ?", 580, K.ROUGE]].map(function (b, i) { var y = 40 + (i % 2) * 30; return rect(b[1] - 52, y, 104, 30, "#fff", { rx: 14, st: b[2] }) + txt(b[1], y + 20, b[0], { s: 11.5, c: b[2] }); }).join("") +
        [90, 220, 350, 480, 580].map(function (x, i) { return perso(x, 180, [K.VERT, K.BLEU, K.VIOLET, K.ORANGE, K.ROUGE][i]); }).join("")),
      legende: "Dans la même classe : ghomálá', français, anglais, fulfulde, pidgin English.",
      contexte: "<p>En 6e B, Junior affirme que le ghomálá', langue de sa grand-mère, n'est « qu'un patois ». Une camarade ajoute : « Une langue qui n'est pas écrite à l'école n'a pas de grammaire. » Le professeur propose un sondage parmi les <strong>45 élèves</strong> de la classe.</p>",
      documents: [{ t: "Le sondage de la 6e B (45 élèves)", html: tableau(["Question", "Oui"], [["Je parle au moins une langue nationale", "36"], ["Je parle français et anglais", "45"], ["Je parle trois langues ou plus", "36"], ["Je comprends le pidgin English", "27"]]) }],
      question: "Le ghomálá' est-il une langue à part entière, et comment décrire la situation des langues dans la classe et au Cameroun ?",
      tache: "Définis les notions clés, exploite le sondage et réponds à Junior.",
      hypotheses: ["Junior : seules les langues officielles sont de vraies langues ; les autres sont des patois.", "Une camarade : une langue qui n'est pas écrite à l'école n'a pas de grammaire.", "Le professeur : toute langue a une grammaire et peut tout exprimer ; les langues diffèrent par leur statut (maternelle, nationale, officielle, véhiculaire), pas par leur valeur."]
    },
    parties: [
      { t: "Langue et dialecte",
        html: def("Langue", "Système de sons, de mots et de règles (une grammaire) qui permet à une communauté de communiquer. Le ghomálá', l'ewondo, le fulfulde, le duala sont des langues.") +
          def("Dialecte", "Variété d'une même langue parlée dans une région ; les locuteurs de deux dialectes se comprennent assez bien.") +
          ex("La grammaire du ghomálá'", "Le ghomálá' a des sons, des tons, des règles pour former le pluriel ou conjuguer : comme toute langue, il a une grammaire, même s'il est surtout parlé.") +
          attention("Le mot « patois » est <strong>méprisant</strong> : toute langue a une grammaire et peut tout exprimer.") +
          formule("langue = sons + mots + grammaire · toute langue peut tout exprimer"),
        planches: [A.pl2("Une langue, plusieurs dialectes", "Une langue est un arbre ; ses dialectes sont des branches proches, dont les locuteurs se comprennent assez bien.", 640, 200, "Un arbre avec un tronc pour la langue et des branches pour les dialectes",
          "<rect x='300' y='110' width='40' height='80' fill='#8D6E63'/>" + txt(320, 160, "langue", { s: 12, c: "#fff" }) +
          [[180, 60], [320, 36], [460, 60]].map(function (p, i) { return "<path d='M320 112Q" + ((p[0] + 320) / 2) + " 90 " + p[0] + " " + (p[1] + 16) + "' stroke='#8D6E63' stroke-width='8' fill='none'/><circle cx='" + p[0] + "' cy='" + p[1] + "' r='34' fill='" + [K.VERT, "#43A047", "#66BB6A"][i] + "'/>" + txt(p[0], p[1] + 5, "dialecte " + (i + 1), { s: 11.5, c: "#fff" }); }).join(""))],
        fil: { html: "<p>Le ghomálá' a ses sons, ses tons et ses règles de grammaire, même s'il est surtout parlé : une langue non écrite à l'école a quand même une grammaire.</p>", verdicts: [[1, "rejetee", "Toute langue a une grammaire, écrite ou non à l'école."]] },
        retenir: "Toutes les langues ont une grammaire : il n'y a pas de « petite » langue." },
      { t: "Les statuts des langues",
        html: tableau(["Notion", "Définition", "Exemple"], [["langue maternelle", "première langue apprise dans la famille", "le basaá pour un enfant d'Édéa"], ["langue officielle", "langue de l'administration et de l'école", "français et anglais"], ["langue nationale", "langue parlée par un peuple du pays", "le ghomálá', le mbum, le bulu"], ["langue véhiculaire", "langue commune à des locuteurs de langues différentes", "le fulfulde au Nord, le pidgin English"]]) +
          methode("Trouver le statut d'une langue", ["est-ce la première langue apprise ? → maternelle (pour cette personne) ;", "est-ce la langue de l'administration ? → officielle ;", "est-elle parlée par un peuple du Cameroun ? → nationale ;", "sert-elle à se comprendre entre langues différentes ? → véhiculaire."]) +
          ex("Le ghomálá' de la grand-mère", "C'est sa <strong>langue maternelle</strong> et une <strong>langue nationale</strong>. Le statut change selon la personne et l'usage, pas la valeur de la langue.") +
          "<p>Au Cameroun : deux langues officielles et plus de 250 langues nationales.</p>",
        planches: [A.pl3("La place du marché", "Fais tourner la place, puis écarte les groupes : chaque groupe parle sa langue nationale (une couleur) ; au centre, sur la place dorée, on se comprend grâce à une langue véhiculaire.",
          { h: 300, rx: -30, ry: 20, echelle: 0.95, dy: 30, alt: "Une place centrale dorée entourée de quatre groupes de personnages de couleurs différentes", eclate: "Écarter les groupes", objets: marche3D(),
            etiquettes: [{ p: [0, 50, 0], t: "langue véhiculaire (pidgin, fulfulde)", cote: "d" }, { p: [-140, 30, -80], t: "langue nationale 1", cote: "g", ec: [-42, 0, -24] }, { p: [140, 30, -80], t: "langue nationale 2", cote: "d", ec: [42, 0, -24] }, { p: [-140, 30, 80], t: "langue nationale 3", cote: "g", ec: [-42, 0, 24] }] })],
        fil: { html: "<p>Le français et l'anglais ont le statut de langues officielles, le ghomálá' celui de langue nationale et maternelle. Ce qui les distingue, c'est leur statut, pas leur valeur : toutes sont de vraies langues.</p>", verdicts: [[0, "rejetee", "Les langues diffèrent par leur statut, pas par leur valeur ; le ghomálá' est une vraie langue."]] },
        retenir: "Au Cameroun : deux langues officielles et plus de 250 langues nationales." },
      { t: "La diversité linguistique de la classe",
        html: def("Diversité linguistique", "Présence de nombreuses langues différentes dans un même espace.") +
          def("Bilinguisme, multilinguisme", "Le <strong>bilinguisme</strong> est le fait de parler deux langues ; le <strong>multilinguisme</strong>, plusieurs.") +
          formule("Pourcentage = nombre de « oui » ÷ effectif × 100") +
          ex("Le sondage de la 6e B (45 élèves)", "Langue nationale : 36 ÷ 45 × 100 = <strong>80 %</strong>. Français et anglais : 45 ÷ 45 × 100 = <strong>100 %</strong>. Trois langues ou plus : 36 ÷ 45 × 100 = <strong>80 %</strong>. Pidgin English compris : 27 ÷ 45 × 100 = <strong>60 %</strong>.") +
          "<p>Le Cameroun est souvent appelé « l'Afrique en miniature », aussi pour la variété de ses langues.</p>" +
          astuce("<strong>Bi</strong>, comme bicyclette : deux roues, deux langues. <strong>Multi</strong> : plusieurs."),
        planches: [A.pl2("Les résultats du sondage", "Toute la classe est bilingue (français, anglais) et 80 % sont multilingues.", 640, 210, "Diagramme en barres horizontales des quatre réponses du sondage",
          (function () {
            var s = "", D = [["français et anglais", 100, K.BLEU], ["au moins une langue nationale", 80, K.VERT], ["trois langues ou plus", 80, K.VIOLET], ["comprend le pidgin English", 60, K.ORANGE]];
            D.forEach(function (d, i) { var y = 30 + i * 42; s += txt(230, y + 19, d[0], { s: 12, a: "end" }) + rect(240, y, d[1] * 3.4, 28, d[2], { rx: 5 }) + txt(246 + d[1] * 3.4, y + 19, d[1] + " %", { s: 12, a: "start" }); });
            return s;
          })())],
        fil: { html: "<p>Le professeur avait raison : 80 % des élèves parlent une langue nationale et 80 % parlent trois langues ou plus. Toutes ces langues ont une grammaire ; elles diffèrent par leur statut. La classe est un petit modèle de la diversité linguistique du Cameroun.</p>", verdicts: [[2, "validee", "Toute langue a une grammaire ; statuts différents ; 80 % de multilingues."]] },
        retenir: "Bilinguisme : deux langues ; multilinguisme : plusieurs." }
    ],
    denouement: {
      titre: "Ce que le professeur répond à Junior",
      etapes: ["Le ghomálá' a des sons, des tons et une grammaire : c'est une langue (indice 1).", "Il est langue maternelle et nationale ; le français et l'anglais sont officiels (indice 2).", "80 % de la classe parle une langue nationale et trois langues ou plus (indice 3)."],
      formules: [F("Langue nationale", "36 ÷ 45 × 100", "80 %"), F("Bilingues français-anglais", "45 ÷ 45 × 100", "100 %"), F("Multilingues (3 langues ou plus)", "36 ÷ 45 × 100", "80 %"), F("Pidgin English compris", "27 ÷ 45 × 100", "60 %")],
      reponse: "<p>Le ghomálá' n'est pas un « patois » : c'est une <strong>langue</strong>, avec ses sons, ses tons, ses mots et sa <strong>grammaire</strong>, capable de tout exprimer. Ce qui le distingue du français et de l'anglais, c'est son <strong>statut</strong> : il est la <strong>langue maternelle</strong> de la grand-mère de Junior et une <strong>langue nationale</strong>, tandis que le français et l'anglais sont les <strong>langues officielles</strong>. Le pidgin English et le fulfulde servent souvent de <strong>langues véhiculaires</strong>. La 6e B illustre la <strong>diversité linguistique</strong> du pays : 100 % d'élèves bilingues, 80 % qui parlent une langue nationale et 80 % de multilingues.</p>",
      transfert: "<p>Dans une classe de 40 élèves, 32 parlent une langue nationale et 10 parlent quatre langues. Calcule les pourcentages, puis donne le statut du fulfulde pour un commerçant tupuri qui l'utilise au marché de Maroua. <em>(80 % ; 25 % ; langue véhiculaire pour lui.)</em></p>"
    },
    apc: { situation: "Un élève affirme que la langue de sa grand-mère n'est qu'un patois et que seuls le français et l'anglais sont de vraies langues.", tache: "Explique-lui, avec les notions de la leçon, pourquoi cette langue est une langue à part entière." },
    revision: ["Langue : sons, mots, grammaire ; toute langue peut tout exprimer.", "Dialecte : variété d'une même langue.", "Langue maternelle, officielle (français, anglais), nationale, véhiculaire (fulfulde, pidgin).", "Plus de 250 langues nationales au Cameroun.", "Bilinguisme : deux langues ; multilinguisme : plusieurs."],
    exo: "<p>Écris à Junior trois phrases qui utilisent les mots « langue nationale », « langue maternelle » et « grammaire » pour défendre le ghomálá'.</p>",
    quiz: A.qcm([
      ["Une langue est :", "un système de sons, de mots et de règles", "un simple accent", "une écriture", "Définition."],
      ["Un dialecte est :", "une variété d'une même langue", "une langue étrangère", "un patois sans règles", "Définition."],
      ["La première langue apprise dans la famille est la langue :", "maternelle", "officielle", "véhiculaire", "Statut."],
      ["Les langues officielles du Cameroun sont :", "le français et l'anglais", "le fulfulde et l'ewondo", "le pidgin et le duala", "Administration."],
      ["Le ghomálá' est une langue :", "nationale", "officielle", "étrangère", "Peuple du pays."],
      ["Le fulfulde au marché de Maroua sert souvent de langue :", "véhiculaire", "officielle", "morte", "Langue commune."],
      ["Le mot « patois » est :", "méprisant", "scientifique", "officiel", "Attention."],
      ["36 élèves sur 45 représentent :", "80 %", "36 %", "45 %", "36 ÷ 45 × 100."],
      ["Parler plusieurs langues, c'est le :", "multilinguisme", "monolinguisme", "dialecte", "Multi = plusieurs."],
      ["Le Cameroun compte :", "plus de 250 langues nationales", "2 langues", "10 langues", "Diversité."]
    ])
  });
})();
