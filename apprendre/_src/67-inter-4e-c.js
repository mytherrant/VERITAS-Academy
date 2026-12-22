/* Leçons GRATUITES des classes intermédiaires — 4e, partie C (22/12/2026) : cultures nationales, latin, grec,
   EPS, arts, travail manuel, ESF, orientation. Même gabarit que 65-inter-6e.js. Aucun texte d'auteur. */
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
      c: c, m: m, rang: rang, titre: titre, duree: o.duree || 20, accroche: o.acc, intro: o.intro, objectifs: o.obj,
      parties: o.p.map(function (p) { return { t: p[0], html: p[1], retenir: p[2] }; }),
      revision: o.rev, exo: o.exo,
      quiz: o.q.map(function (x, i) { var b = (i + rang) % 3, r = [x[2], x[3]]; r.splice(b, 0, x[1]); return { q: x[0], r: r, b: b, e: x[4] }; }),
      apc: { situation: o.sit, tache: o.tache }
    });
  }

  /* ═══════════ CULTURES NATIONALES ═══════════ */
  L("4e-cultures-famille-traditionnelle", "4e", "cultures", 1, "L'organisation de la famille traditionnelle", {
    acc: "Père, mères, oncles, cousins, aînés : qui fait quoi dans la grande famille ?",
    intro: "Dans les sociétés traditionnelles camerounaises, la famille ne se limite pas aux parents et aux enfants : c'est une famille élargie, organisée autour d'un chef, avec des règles de parenté et de solidarité.",
    obj: ["distinguer famille nucléaire et famille élargie", "décrire les rôles dans la famille traditionnelle", "comparer filiation patrilinéaire et matrilinéaire"],
    sit: "Lors des funérailles d'un grand-oncle au village, tu découvres que des dizaines de personnes se disent « frères » ou « pères » de ton papa.",
    tache: "Explique à ton petit frère comment est organisée la famille traditionnelle.",
    p: [
      ["Famille nucléaire et famille élargie", D("Famille nucléaire", "Le père, la mère et leurs enfants.") + D("Famille élargie", "Ensemble des parents liés par le sang ou l'alliance : grands-parents, oncles, tantes, cousins, neveux, vivant souvent dans la même concession ou le même village.") +
        "<p>Dans beaucoup de langues camerounaises, on appelle « père » tous les frères du père et « mère » toutes les sœurs de la mère.</p>",
        "La famille traditionnelle est une famille élargie."],
      ["Les rôles", TB(["Membre", "Rôle traditionnel"], [["Chef de famille (le père ou l'aîné)", "décide, représente la famille, garde les biens et les traditions"], ["Mère(s)", "nourrit, éduque les jeunes enfants, cultive les champs"], ["Aînés", "encadrent les cadets, remplacent les parents absents"], ["Oncle maternel", "joue souvent un grand rôle (conseil, mariage, héritage selon les peuples)"], ["Anciens", "gardent la mémoire, transmettent contes et sagesse"]]),
        "Chaque membre a un rôle ; les anciens transmettent."],
      ["La filiation", UL(["<strong>patrilinéaire</strong> : on appartient au lignage du père (majorité des peuples du Cameroun) ;", "<strong>matrilinéaire</strong> : on appartient au lignage de la mère (certains peuples du Centre-Sud et de l'Est, par exemple dans certaines familles de la forêt)."]) +
        AS("Demande à tes grands-parents de t'aider à dessiner l'arbre généalogique de ta famille sur trois générations.") +
        AT("Ces règles varient d'un peuple à l'autre : la famille de chaque élève peut être organisée un peu différemment."),
        "Patrilinéaire = lignée du père ; matrilinéaire = lignée de la mère."]
    ],
    rev: ["Famille nucléaire / famille élargie.", "Chef de famille, mères, aînés, oncle maternel, anciens.", "Filiation patrilinéaire ou matrilinéaire.", "Solidarité familiale."],
    exo: "<p>Dessine l'arbre généalogique de ta famille sur trois générations et indique le lignage (paternel ou maternel) auquel tu appartiens.</p>",
    q: [
      ["La famille élargie comprend…", "oncles, tantes, cousins, grands-parents", "seulement les parents", "seulement les enfants", "Elle va au-delà du couple."],
      ["Dans une filiation patrilinéaire, on appartient au lignage…", "du père", "de la mère", "du chef du village", "Patri- = père."],
      ["Le rôle des anciens est surtout de…", "transmettre la sagesse et la mémoire", "cultiver seuls", "garder les enfants la nuit", "Ils sont les gardiens des traditions."],
      ["Dans beaucoup de langues camerounaises, le frère du père est appelé…", "père", "cousin", "neveu", "La parenté est classificatoire."]
    ]
  });

  L("4e-cultures-cuisine-traditionnelle", "4e", "cultures", 2, "Les caractéristiques d'une cuisine traditionnelle", {
    acc: "Ndolè, eru, koki, sanga, couscous de maïs : nos cuisines racontent nos terroirs.",
    intro: "Chaque région du Cameroun a sa cuisine, liée à ce que la terre produit, aux techniques de préparation et aux occasions de partage. Connaître ces caractéristiques, c'est comprendre une partie de la culture d'un peuple.",
    obj: ["identifier les caractéristiques d'une cuisine traditionnelle", "relier les mets aux produits locaux", "présenter un mets de sa région"],
    sit: "Ton collège organise une journée gastronomique : chaque classe présente les mets d'une région.",
    tache: "Présente les caractéristiques de la cuisine de ta région.",
    p: [
      ["Les caractéristiques", UL(["<strong>produits locaux</strong> : tubercules, plantains, maïs, mil, arachides, légumes-feuilles, poisson, gibier ;", "<strong>techniques</strong> : bouilli, braisé, cuit à l'étuvée dans des feuilles, fumé, pilé ;", "<strong>ustensiles</strong> : marmite en terre, mortier et pilon, pierre à écraser, feuilles de bananier ;", "<strong>occasions</strong> : repas quotidien, fêtes, mariages, funérailles."]),
        "Produits locaux, techniques, ustensiles, occasions."],
      ["Des mets et leurs régions", TB(["Mets", "Région", "Ingrédients principaux"], [["Ndolè", "Littoral", "feuilles de ndolè, arachides, viande ou crevettes"], ["Eru", "Sud-Ouest", "feuilles d'eru, waterleaf, huile de palme"], ["Koki", "Littoral, Ouest", "haricots, huile de palme, cuit dans des feuilles"], ["Sanga", "Centre", "maïs frais, feuilles de manioc, jus de noix de palme"], ["Couscous de mil et sauce gombo", "Nord, Extrême-Nord", "mil ou maïs, gombo"], ["Taro sauce jaune", "Ouest", "taro pilé, sauce à l'huile de palme et épices"]]),
        "Chaque mets est lié à un terroir."],
      ["La valeur culturelle du repas", "<p>Le repas traditionnel est un moment de partage : on mange souvent ensemble, les aînés sont servis en premier, et certains mets sont réservés aux grandes occasions.</p>" +
        SV("Les feuilles de bananier ou de marantacée servent d'emballage naturel : elles parfument le mets et remplacent le plastique.") +
        AS("Pour présenter un mets : nom, région, ingrédients, étapes de préparation, occasion où on le sert."),
        "Le repas est un moment de partage et de respect."]
    ],
    rev: ["Produits locaux et saisons.", "Techniques : bouilli, braisé, étuvé dans des feuilles, fumé, pilé.", "Mets régionaux : ndolè, eru, koki, sanga, couscous de mil.", "Repas = partage, respect des aînés."],
    exo: "<p>Rédige la fiche d'un mets de ta région : nom, ingrédients, étapes, occasion.</p>",
    q: [
      ["L'eru est un mets typique…", "du Sud-Ouest", "de l'Extrême-Nord", "de l'Est uniquement", "Avec feuilles d'eru et waterleaf."],
      ["Le koki est cuit…", "dans des feuilles", "à la poêle", "au four électrique", "Cuisson à l'étuvée."],
      ["Une caractéristique d'une cuisine traditionnelle :", "l'usage de produits locaux", "l'usage de conserves importées", "la cuisson au micro-ondes", "Elle dépend du terroir."],
      ["Dans le repas traditionnel, on sert souvent en premier…", "les aînés", "les plus jeunes", "les invités étrangers seulement", "Marque de respect."]
    ]
  });

  L("4e-cultures-education-politesse", "4e", "cultures", 3, "L'éducation des enfants : les principes moraux et la politesse", {
    acc: "Saluer les aînés, partager, ne pas mentir : l'école de la famille.",
    intro: "Dans la société traditionnelle, l'éducation de l'enfant est l'affaire de toute la communauté. Elle transmet des valeurs morales et des règles de politesse à travers l'exemple, les contes, les proverbes et les rites.",
    obj: ["citer les principes moraux transmis aux enfants", "décrire les règles de politesse traditionnelles", "identifier les moyens de transmission"],
    sit: "Un visiteur venu de la ville s'étonne qu'au village, les enfants saluent chaque adulte qu'ils croisent et lui cèdent leur siège.",
    tache: "Explique-lui les principes de l'éducation traditionnelle.",
    p: [
      ["Les principes moraux", UL(["le <strong>respect</strong> des aînés et des parents ;", "l'<strong>honnêteté</strong> : ne pas voler, ne pas mentir ;", "la <strong>solidarité</strong> et le partage ;", "le <strong>travail</strong> : aider aux champs, à la maison ;", "le <strong>courage</strong> et la maîtrise de soi."]),
        "Respect, honnêteté, solidarité, travail, courage."],
      ["Les règles de politesse", TB(["Règle", "Exemple"], [["Saluer", "saluer tout adulte, parfois en s'inclinant ou en pliant le genou"], ["Recevoir", "recevoir un objet des deux mains ou de la main droite"], ["Parler", "ne pas couper la parole à un aîné, baisser la voix"], ["Céder", "céder sa place, servir les aînés d'abord"], ["Remercier", "dire merci dans sa langue, rendre service"]]),
        "Saluer, recevoir des deux mains, ne pas couper la parole."],
      ["Les moyens de transmission", UL(["l'<strong>exemple</strong> des parents et des aînés ;", "les <strong>contes</strong> et les <strong>proverbes</strong>, racontés le soir ;", "les <strong>rites</strong> de passage et les travaux collectifs ;", "la correction par toute la communauté : « l'enfant appartient à tous »."]) +
        AS("Recueille trois proverbes de ta langue sur l'éducation et explique leur sens."),
        "Exemple, contes, proverbes, rites, communauté."]
    ],
    rev: ["Principes : respect, honnêteté, solidarité, travail, courage.", "Politesse : saluer, recevoir des deux mains, céder sa place.", "Transmission : exemple, contes, proverbes, rites.", "L'éducation est l'affaire de la communauté."],
    exo: "<p>Cite cinq règles de politesse en usage dans ta famille et dis quelle valeur chacune transmet.</p>",
    q: [
      ["Dans l'éducation traditionnelle, l'enfant est éduqué par…", "toute la communauté", "seulement sa mère", "seulement l'école", "« L'enfant appartient à tous »."],
      ["Recevoir un objet d'un aîné se fait souvent…", "des deux mains", "de la main gauche", "en le jetant", "Marque de respect."],
      ["Les contes servent notamment à…", "transmettre des valeurs", "remplacer les repas", "apprendre l'anglais", "Ils portent une morale."],
      ["Une valeur morale traditionnelle :", "l'honnêteté", "la paresse", "l'égoïsme", "Ne pas voler, ne pas mentir."]
    ]
  });

  /* ═══════════ LATIN ═══════════ */
  L("4e-latin-infectum", "4e", "latin", 1, "Les conjugaisons latines à l'infectum de l'indicatif", {
    acc: "amo, amabam, amabo : présent, imparfait, futur.",
    intro: "En latin, les temps qui expriment une action non achevée forment le système de l'<strong>infectum</strong> : présent, imparfait et futur de l'indicatif. Ils se construisent sur le radical du présent.",
    obj: ["identifier les quatre conjugaisons", "conjuguer au présent, à l'imparfait et au futur", "traduire une forme verbale"],
    sit: "Dans une phrase latine, tu lis « Puellae rosas amabant ». Tu reconnais le verbe aimer mais pas le temps.",
    tache: "Identifie le temps et traduis la phrase.",
    p: [
      ["Les quatre conjugaisons", TB(["Conjugaison", "Infinitif", "Radical"], [["1re", "am-<b>are</b> (aimer)", "ama-"], ["2e", "mon-<b>ere</b> (avertir)", "mone-"], ["3e", "leg-<b>ere</b> (lire)", "leg-"], ["4e", "aud-<b>ire</b> (entendre)", "audi-"]]) +
        "<p>Les terminaisons personnelles actives : <strong>-o/-m, -s, -t, -mus, -tis, -nt</strong>.</p>",
        "Terminaisons : -o/-m, -s, -t, -mus, -tis, -nt."],
      ["Présent et imparfait", TB(["Personne", "Présent (amare)", "Imparfait (amare)"], [["1re sg.", "amo", "ama<b>ba</b>m"], ["2e sg.", "amas", "ama<b>ba</b>s"], ["3e sg.", "amat", "ama<b>ba</b>t"], ["1re pl.", "amamus", "ama<b>ba</b>mus"], ["2e pl.", "amatis", "ama<b>ba</b>tis"], ["3e pl.", "amant", "ama<b>ba</b>nt"]]) +
        AS("L'imparfait se reconnaît au suffixe <strong>-ba-</strong> (-eba- aux 3e et 4e conjugaisons : legebam, audiebam)."),
        "Imparfait : suffixe -ba-."],
      ["Le futur", TB(["Conjugaisons 1 et 2", "Conjugaisons 3 et 4"], [["ama<b>bo</b>, ama<b>bi</b>s, ama<b>bi</b>t, ama<b>bi</b>mus, ama<b>bi</b>tis, ama<b>bu</b>nt", "leg<b>am</b>, leg<b>es</b>, leg<b>et</b>, leg<b>emus</b>, leg<b>etis</b>, leg<b>ent</b>"]]) +
        EX("<em>Puellae rosas amabant</em> : imparfait, 3e pers. du pluriel → « Les jeunes filles aimaient les roses. »") +
        AT("Au futur des 3e et 4e conjugaisons, <em>legam</em> à la 1re personne mais <em>leges</em> ensuite : ne confonds pas avec le présent <em>legis</em>."),
        "Futur : -bo/-bi- (1-2) ; -am/-e- (3-4)."]
    ],
    rev: ["4 conjugaisons : -are, -ere (long), -ere (bref), -ire.", "Terminaisons : -o/-m, -s, -t, -mus, -tis, -nt.", "Imparfait : -ba- / -eba-.", "Futur : -bo, -bis… (1-2) ; -am, -es… (3-4)."],
    exo: "<p>Analyse et traduis : monebat, audiemus, legunt, amabitis. <em>(il avertissait ; nous entendrons ; ils lisent ; vous aimerez)</em></p>",
    q: [
      ["« amabam » est à…", "l'imparfait", "au présent", "au futur", "Suffixe -ba-."],
      ["« amabo » signifie…", "j'aimerai", "j'aimais", "j'aime", "Futur de la 1re conjugaison."],
      ["La terminaison -nt marque…", "la 3e personne du pluriel", "la 1re personne du singulier", "la 2e personne du pluriel", "amant = ils aiment."],
      ["« audire » appartient à la…", "4e conjugaison", "1re conjugaison", "2e conjugaison", "Infinitif en -ire."]
    ]
  });

  L("4e-latin-declinaisons", "4e", "latin", 2, "Les 1re, 2e et 3e déclinaisons", {
    acc: "rosa, dominus, rex : trois modèles pour décliner les noms.",
    intro: "En latin, la terminaison d'un nom change selon sa fonction dans la phrase : c'est le <strong>cas</strong>. L'ensemble des formes d'un nom est sa <strong>déclinaison</strong>. On reconnaît la déclinaison grâce au génitif singulier.",
    obj: ["connaître les six cas et leurs fonctions", "décliner un nom des trois premières déclinaisons", "identifier la déclinaison par le génitif"],
    sit: "Dans « Dominus servum vocat », ton camarade traduit « L'esclave appelle le maître ».",
    tache: "Montre-lui son erreur en analysant les cas.",
    p: [
      ["Les six cas", TB(["Cas", "Fonction principale"], [["Nominatif", "sujet, attribut du sujet"], ["Vocatif", "apostrophe (on interpelle)"], ["Accusatif", "complément d'objet direct"], ["Génitif", "complément du nom"], ["Datif", "complément d'attribution"], ["Ablatif", "compléments circonstanciels"]]),
        "Le cas indique la fonction."],
      ["Les trois modèles", TB(["Cas", "1re : rosa, -ae (f.)", "2e : dominus, -i (m.)", "3e : rex, regis (m.)"], [["Nom.", "rosa / rosae", "dominus / domini", "rex / reges"], ["Voc.", "rosa / rosae", "domine / domini", "rex / reges"], ["Acc.", "rosam / rosas", "dominum / dominos", "regem / reges"], ["Gén.", "rosae / rosarum", "domini / dominorum", "regis / regum"], ["Dat.", "rosae / rosis", "domino / dominis", "regi / regibus"], ["Abl.", "rosa / rosis", "domino / dominis", "rege / regibus"]]) +
        AS("Le génitif singulier donne la déclinaison : -ae → 1re, -i → 2e, -is → 3e."),
        "Génitif : -ae (1re), -i (2e), -is (3e)."],
      ["Analyser une phrase", EX("<em>Dominus servum vocat.</em> — <em>Dominus</em> : nominatif → sujet ; <em>servum</em> : accusatif → COD ; <em>vocat</em> : il appelle. Traduction : « Le maître appelle l'esclave. »") +
        AT("L'ordre des mots est libre en latin : c'est la terminaison, et non la place, qui donne la fonction."),
        "Analyser les cas avant de traduire."]
    ],
    rev: ["6 cas : nominatif, vocatif, accusatif, génitif, datif, ablatif.", "1re : rosa, -ae ; 2e : dominus, -i ; 3e : rex, regis.", "Le génitif singulier indique la déclinaison.", "La terminaison donne la fonction."],
    exo: "<p>Analyse et traduis : <em>Puella reginae rosam dat.</em> <em>(La jeune fille donne une rose à la reine.)</em></p>",
    q: [
      ["Le cas du sujet est…", "le nominatif", "l'accusatif", "le datif", "Nominatif = sujet."],
      ["« servum » est à l'accusatif : il est…", "COD", "sujet", "complément du nom", "Accusatif = COD."],
      ["Un nom dont le génitif est en -is appartient à la…", "3e déclinaison", "1re déclinaison", "2e déclinaison", "rex, regis."],
      ["En latin, la fonction d'un mot est donnée par…", "sa terminaison", "sa place", "sa longueur", "L'ordre des mots est libre."]
    ]
  });

  L("4e-latin-adjectifs-1re-classe", "4e", "latin", 3, "Les adjectifs de la 1re classe", {
    acc: "bonus, bona, bonum : un adjectif, trois genres.",
    intro: "En latin, l'adjectif qualificatif s'accorde en genre, en nombre et en cas avec le nom qu'il qualifie. Les adjectifs de la 1re classe se déclinent sur les modèles de la 2e déclinaison (masculin et neutre) et de la 1re (féminin).",
    obj: ["reconnaître un adjectif de la 1re classe", "le décliner aux trois genres", "l'accorder avec un nom"],
    sit: "Tu dois traduire « un bon maître, une bonne reine, un bon temple » en latin.",
    tache: "Choisis la bonne forme de l'adjectif pour chaque groupe.",
    p: [
      ["Le modèle bonus, bona, bonum", TB(["Cas (sg.)", "Masculin", "Féminin", "Neutre"], [["Nom.", "bonus", "bona", "bonum"], ["Acc.", "bonum", "bonam", "bonum"], ["Gén.", "boni", "bonae", "boni"], ["Dat.", "bono", "bonae", "bono"], ["Abl.", "bono", "bona", "bono"]]) +
        "<p>Au pluriel : <em>boni, bonae, bona</em> (nominatif).</p>",
        "Masculin et neutre : 2e déclinaison ; féminin : 1re."],
      ["Le type en -er", UL(["<em>liber, libera, liberum</em> (libre) : le e se garde ;", "<em>pulcher, pulchra, pulchrum</em> (beau) : le e tombe."]),
        "Adjectifs en -er : liber, pulcher."],
      ["L'accord", "<p>L'adjectif prend le genre, le nombre et le cas du nom, mais pas forcément la même terminaison.</p>" +
        EX("<em>bonus dominus</em> (un bon maître), <em>bona regina</em> (une bonne reine), <em>bonum templum</em> (un bon temple), <em>agricola bonus</em> (un bon paysan : agricola est masculin de la 1re déclinaison).") +
        AT("<em>agricola bonus</em> et non « agricola bona » : on accorde avec le genre, pas avec la terminaison."),
        "Accord en genre, nombre et cas."]
    ],
    rev: ["bonus, bona, bonum : 2e / 1re / 2e déclinaison.", "Adjectifs en -er : liber, -era, -erum ; pulcher, -chra, -chrum.", "Accord en genre, nombre, cas.", "Agricola (masc.) + bonus."],
    exo: "<p>Accorde l'adjectif magnus (grand) avec : templum, rosas, domino, nauta. <em>(magnum, magnas, magno, magnus)</em></p>",
    q: [
      ["Le féminin de bonus est…", "bona", "bonum", "boni", "Féminin sur la 1re déclinaison."],
      ["« un bon temple » (neutre) se dit…", "bonum templum", "bonus templum", "bona templum", "Neutre : bonum."],
      ["L'adjectif s'accorde en…", "genre, nombre et cas", "genre seulement", "cas seulement", "Triple accord."],
      ["« agricola » étant masculin, on dit…", "agricola bonus", "agricola bona", "agricola bonum", "Accord selon le genre."]
    ]
  });

  /* ═══════════ GREC ═══════════ */
  L("4e-grec-origine-alphabet", "4e", "grec", 1, "Origine de l'alphabet grec", {
    acc: "Alpha + bêta = alphabet : un mot né en Grèce.",
    intro: "Les Grecs n'ont pas inventé l'écriture, mais ils ont transformé l'alphabet des Phéniciens en lui ajoutant des voyelles. Ce nouvel alphabet est l'ancêtre de l'alphabet latin, que nous utilisons aujourd'hui.",
    obj: ["situer l'origine de l'alphabet grec", "expliquer l'apport des Grecs", "relier alphabet grec, latin et cyrillique"],
    sit: "Ton camarade affirme que le mot « alphabet » est d'origine anglaise.",
    tache: "Retrace l'origine du mot et de l'alphabet.",
    p: [
      ["Des Phéniciens aux Grecs", UL(["les <strong>Phéniciens</strong>, peuple de marchands de la côte du Liban actuel, utilisaient un alphabet de 22 consonnes ;", "vers le <strong>VIIIe siècle av. J.-C.</strong>, les Grecs l'adoptent au contact de ces marchands ;", "ils transforment certains signes en <strong>voyelles</strong> : c'est le premier alphabet complet."]),
        "Alphabet phénicien + voyelles = alphabet grec."],
      ["Le mot « alphabet »", D("Alphabet", "Mot formé des deux premières lettres grecques : " + GR("ἄλφα") + " (alpha) et " + GR("βῆτα") + " (bêta).") +
        "<p>Les noms des lettres viennent du phénicien : <em>aleph</em> (bœuf) a donné alpha, <em>beth</em> (maison) a donné bêta.</p>",
        "Alphabet = alpha + bêta."],
      ["Une descendance nombreuse", TB(["Alphabet", "Origine", "Utilisé pour"], [["Grec", "phénicien", "le grec ancien et moderne"], ["Étrusque puis latin", "grec", "le français, l'anglais, nos langues nationales (AGLC)"], ["Cyrillique", "grec (IXe siècle)", "le russe, le bulgare, le serbe"]]) +
        SV("Les lettres grecques sont toujours utilisées en sciences : π (pi) en mathématiques, Ω (oméga) pour l'ohm en physique, α et β pour les angles."),
        "Le grec est l'ancêtre de l'alphabet latin."]
    ],
    rev: ["Alphabet phénicien : 22 consonnes.", "Les Grecs ajoutent les voyelles (VIIIe s. av. J.-C.).", "Alphabet = alpha + bêta.", "Descendants : latin, cyrillique."],
    exo: "<p>Cite quatre lettres grecques utilisées en mathématiques ou en physique et dis à quoi elles servent.</p>",
    q: [
      ["Les Grecs ont emprunté leur alphabet aux…", "Phéniciens", "Égyptiens", "Romains", "Peuple de marchands."],
      ["Le grand apport des Grecs est…", "l'ajout des voyelles", "l'invention du papier", "l'écriture en idéogrammes", "Premier alphabet complet."],
      ["Le mot « alphabet » vient de…", "alpha et bêta", "a et b latins", "l'anglais", "Les deux premières lettres grecques."],
      ["L'alphabet cyrillique est utilisé pour…", "le russe", "le français", "l'arabe", "Il dérive du grec."]
    ]
  });

  L("4e-grec-athenes", "4e", "grec", 3, "Athènes la belle", {
    acc: "L'Acropole, le Parthénon, l'agora : promenade dans l'Athènes antique.",
    intro: "Athènes, cité de la déesse Athéna, fut au Ve siècle av. J.-C. la cité la plus brillante de Grèce : centre politique, artistique et intellectuel, berceau de la démocratie.",
    obj: ["situer Athènes et sa déesse protectrice", "décrire ses principaux monuments", "expliquer le rôle politique de la cité"],
    sit: "Dans un documentaire, tu vois un temple blanc sur une colline au-dessus d'une grande ville moderne : c'est Athènes.",
    tache: "Présente à ta classe les lieux principaux de l'Athènes antique.",
    p: [
      ["La cité d'Athéna", "<p>Selon la légende, Athéna et Poséidon se disputèrent la cité ; Athéna offrit l'<strong>olivier</strong> et l'emporta. La ville prit son nom.</p>" +
        D("Cité (" + GR("πόλις") + ", polis)", "Ville et territoire indépendants, avec leurs lois, leurs dieux et leur armée."),
        "Athènes, cité protégée par Athéna."],
      ["Les monuments", TB(["Lieu", "Description"], [["Acropole", "colline sacrée dominant la ville"], ["Parthénon", "temple d'Athéna sur l'Acropole, construit sous Périclès"], ["Agora", "grande place publique : marché, discussions, vie politique"], ["Pnyx", "colline où se réunissait l'assemblée des citoyens"], ["Théâtre de Dionysos", "lieu des concours de tragédies et de comédies"]]),
        "Acropole, Parthénon, agora, Pnyx, théâtre."],
      ["Le berceau de la démocratie", UL(["au Ve siècle av. J.-C., sous <strong>Périclès</strong>, les citoyens votent les lois à l'<strong>Ecclésia</strong> (assemblée) ;", "<strong>démocratie</strong> vient de " + GR("δῆμος") + " (le peuple) et " + GR("κράτος") + " (le pouvoir) ;", "mais les femmes, les esclaves et les étrangers (métèques) ne sont pas citoyens."]) +
        AT("La démocratie athénienne était limitée : une minorité seulement des habitants votait."),
        "Démocratie = pouvoir du peuple, réservé aux citoyens."]
    ],
    rev: ["Athènes, cité d'Athéna (olivier).", "Acropole, Parthénon, agora, Pnyx, théâtre de Dionysos.", "Ve s. av. J.-C., Périclès.", "Démocratie : dêmos + kratos ; citoyenneté limitée."],
    exo: "<p>Explique l'origine du mot « démocratie » et dis qui était exclu de la citoyenneté à Athènes.</p>",
    q: [
      ["Le Parthénon est un temple dédié à…", "Athéna", "Zeus", "Poséidon", "Sur l'Acropole."],
      ["L'agora est…", "la place publique", "une colline sacrée", "un temple", "Marché et vie politique."],
      ["« Démocratie » signifie…", "pouvoir du peuple", "pouvoir d'un seul", "pouvoir des riches", "dêmos + kratos."],
      ["À Athènes, étaient exclus de la citoyenneté…", "les femmes, les esclaves et les étrangers", "tous les hommes", "les prêtres seulement", "Démocratie limitée."]
    ]
  });

  /* ═══════════ EPS ═══════════ */
  L("4e-eps-concepts-cles", "4e", "eps", 2, "Les concepts-clés de l'éducation physique et sportive", {
    acc: "Échauffement, effort, récupération : le vocabulaire de base du sportif.",
    intro: "Pour bien pratiquer l'EPS, il faut comprendre quelques notions de base : ce qu'est une activité physique, une séance, l'échauffement, l'effort et la récupération.",
    obj: ["définir les concepts-clés de l'EPS", "décrire les phases d'une séance", "appliquer les règles de sécurité"],
    sit: "Avant la séance d'athlétisme, un camarade veut sprinter tout de suite, sans échauffement.",
    tache: "Explique-lui les phases d'une séance et le risque qu'il prend.",
    p: [
      ["Les concepts", TB(["Concept", "Définition"], [["Activité physique", "tout mouvement du corps qui dépense de l'énergie"], ["Sport", "activité physique codifiée par des règles, souvent en compétition"], ["Échauffement", "préparation progressive du corps à l'effort"], ["Effort", "travail demandé aux muscles, au cœur et aux poumons"], ["Récupération", "retour au calme qui permet au corps de se reposer"]]),
        "Activité physique, sport, échauffement, effort, récupération."],
      ["Les phases d'une séance", UL(["<strong>mise en train</strong> (échauffement) : footing léger, mobilisation des articulations, étirements dynamiques ;", "<strong>corps de séance</strong> : exercices, jeux, apprentissages techniques ;", "<strong>retour au calme</strong> : marche, respiration, étirements doux."]),
        "Échauffement → corps de séance → retour au calme."],
      ["Sécurité et hygiène", UL(["tenue de sport adaptée et chaussures ;", "boire de l'eau avant, pendant et après ;", "signaler toute douleur au professeur ;", "se laver et se changer après la séance."]) +
        AT("Sans échauffement, le risque d'entorse, de déchirure musculaire ou de crampe augmente fortement."),
        "Tenue, hydratation, échauffement : sécurité."]
    ],
    rev: ["Activité physique ≠ sport (règles, compétition).", "Séance : échauffement, corps de séance, retour au calme.", "Hydratation, tenue, hygiène.", "L'échauffement prévient les blessures."],
    exo: "<p>Propose un échauffement de 10 minutes en cinq exercices pour une séance de course.</p>",
    q: [
      ["La première phase d'une séance est…", "l'échauffement", "le retour au calme", "la douche", "Préparer le corps."],
      ["Ce qui distingue le sport d'une simple activité physique :", "des règles codifiées", "la dépense d'énergie", "la transpiration", "Le sport est réglementé."],
      ["Sauter l'échauffement augmente le risque de…", "blessure", "victoire", "fatigue mentale seulement", "Muscles froids."],
      ["Pendant l'effort, il faut…", "boire de l'eau", "ne jamais boire", "manger beaucoup", "Hydratation."]
    ]
  });

  L("4e-eps-piste-athletisme", "4e", "eps", 4, "La piste d'athlétisme et ses caractéristiques", {
    acc: "400 m, 8 couloirs, une ligne d'arrivée commune.",
    intro: "Les épreuves de course se déroulent sur une piste aux dimensions précises. Connaître ses caractéristiques aide à comprendre le décalage des départs, le rôle des couloirs et les règles.",
    obj: ["décrire la piste standard", "expliquer les couloirs et le décalage des départs", "connaître les principales règles de course"],
    sit: "Lors du 400 m, ton ami s'étonne que les coureurs ne partent pas sur la même ligne.",
    tache: "Explique-lui pourquoi les départs sont décalés.",
    p: [
      ["Les caractéristiques", TB(["Élément", "Caractéristique"], [["Longueur", "400 m dans le couloir 1 (à 30 cm du bord intérieur)"], ["Forme", "deux lignes droites et deux virages"], ["Couloirs", "6 à 9 couloirs de 1,22 m de large, numérotés de l'intérieur vers l'extérieur"], ["Sens de course", "sens inverse des aiguilles d'une montre (corde à gauche)"], ["Ligne d'arrivée", "commune à toutes les courses"]]),
        "400 m, couloirs de 1,22 m, course à gauche."],
      ["Le décalage des départs", "<p>Dans un virage, un couloir extérieur est plus long qu'un couloir intérieur. Pour que tous parcourent la même distance, les départs sont <strong>décalés</strong> (en escalier) dans les courses en couloirs avec virage (200 m, 400 m).</p>" +
        EX("Au 100 m, tout se court en ligne droite : départ sur une même ligne.", "Cas du 100 m"),
        "Décalage = compenser la longueur des virages."],
      ["Règles principales", UL(["rester dans son couloir quand la course se court en couloirs ;", "un faux départ entraîne la disqualification ;", "l'arrivée est prise au moment où le <strong>buste</strong> franchit la ligne."]) +
        AS("Au départ : « À vos marques », « Prêts », puis le coup de pistolet ou le signal."),
        "Rester dans son couloir ; buste sur la ligne."]
    ],
    rev: ["Piste de 400 m, deux droites et deux virages.", "Couloirs de 1,22 m, numérotés de l'intérieur.", "Départs décalés pour compenser les virages.", "Arrivée au buste ; faux départ sanctionné."],
    exo: "<p>Dessine une piste d'athlétisme et indique : couloirs, sens de course, ligne d'arrivée, zone de départ du 100 m.</p>",
    q: [
      ["Une piste standard mesure…", "400 m", "200 m", "1 000 m", "Dans le couloir 1."],
      ["Au 400 m, les départs sont décalés car…", "les couloirs extérieurs sont plus longs dans les virages", "les meilleurs partent devant", "c'est plus joli", "Compensation."],
      ["On court sur la piste…", "dans le sens inverse des aiguilles d'une montre", "dans le sens des aiguilles d'une montre", "dans n'importe quel sens", "Corde à gauche."],
      ["L'arrivée est prise quand…", "le buste franchit la ligne", "le pied touche la ligne", "la tête passe", "Règle de l'athlétisme."]
    ]
  });

  L("4e-eps-effort-courte-duree", "4e", "eps", 5, "Les efforts physiques de courte durée", {
    acc: "Moins de 10 secondes à fond : la vitesse pure.",
    intro: "Les efforts de courte durée, comme le sprint, sont intenses et brefs. Ils demandent une grande vitesse de réaction et une puissance maximale, et le corps les produit surtout sans utiliser d'oxygène.",
    obj: ["caractériser un effort de courte durée", "décrire la technique du départ et de la course de vitesse", "s'entraîner en sécurité"],
    sit: "Pour le 60 m de l'évaluation, tu pars toujours en retard sur tes camarades.",
    tache: "Améliore ton départ et ta course en appliquant les conseils techniques.",
    p: [
      ["Caractéristiques", UL(["durée : quelques secondes (moins de 15 s environ) ;", "intensité : maximale ;", "exemples : 50 m, 60 m, 80 m, 100 m, départs de jeux ;", "énergie : produite principalement sans oxygène (effort <strong>anaérobie</strong>)."]),
        "Court, maximal, anaérobie."],
      ["La technique", TB(["Phase", "Conseils"], [["Départ", "position fléchie ou départ accroupi, regard vers le sol, réaction au signal"], ["Mise en action", "buste penché, foulées courtes puis de plus en plus longues"], ["Course lancée", "buste droit, genoux hauts, bras fléchis à 90° qui balancent d'avant en arrière"], ["Arrivée", "accélérer jusqu'après la ligne, ne pas ralentir avant"]]),
        "Réagir vite, genoux hauts, bras actifs, finir après la ligne."],
      ["S'entraîner", UL(["répéter des départs sur signal visuel ou sonore ;", "courses courtes avec récupération complète (marcher 2 à 3 minutes entre deux sprints) ;", "gammes : montées de genoux, talons-fesses, foulées bondissantes."]) +
        AT("La récupération doit être complète : sprinter fatigué n'améliore pas la vitesse et augmente le risque de blessure."),
        "Récupération complète entre les sprints."]
    ],
    rev: ["Effort bref, intense, anaérobie.", "Départ réactif, mise en action, course lancée, arrivée.", "Genoux hauts, bras à 90°.", "Récupération complète entre les répétitions."],
    exo: "<p>Prépare un programme d'entraînement de vitesse : échauffement, 4 exercices, 6 sprints avec récupération.</p>",
    q: [
      ["Un exemple d'effort de courte durée :", "un 60 m", "un 3 000 m", "une marche de 2 h", "Quelques secondes."],
      ["Ce type d'effort est surtout…", "anaérobie", "aérobie", "sans intensité", "Sans oxygène, très intense."],
      ["En course lancée, les bras…", "balancent fléchis à 90°", "restent immobiles", "sont tendus vers le haut", "Ils donnent le rythme."],
      ["Entre deux sprints, la récupération doit être…", "complète", "nulle", "de 5 secondes", "Pour garder la vitesse."]
    ]
  });

  /* ═══════════ ARTS ═══════════ */
  L("4e-arts-plastiques-intro", "4e", "arts", 1, "Introduction aux arts plastiques", {
    acc: "Dessiner, peindre, sculpter, modeler : donner forme à ses idées.",
    intro: "Les arts plastiques regroupent les arts qui créent des formes visibles et souvent palpables. Ils ont leur vocabulaire, leurs techniques et leurs matériaux.",
    obj: ["définir les arts plastiques", "citer leurs différentes branches", "utiliser le vocabulaire de base"],
    sit: "Au musée national de Yaoundé, ton petit frère te demande pourquoi on range ensemble des statues, des tableaux et des masques.",
    tache: "Explique-lui ce que sont les arts plastiques.",
    p: [
      ["Définition et branches", D("Arts plastiques", "Arts qui créent des œuvres visibles en donnant forme à la matière : dessin, peinture, sculpture, gravure, modelage, photographie…") +
        TB(["Branche", "Exemple"], [["Dessin", "crayon, fusain, encre"], ["Peinture", "gouache, huile, acrylique, peinture sur toile"], ["Sculpture", "bois, pierre, bronze ; masques et statues"], ["Modelage", "argile, terre cuite, poterie"], ["Arts appliqués", "tissage, vannerie, perlage"]]),
        "Dessin, peinture, sculpture, modelage, arts appliqués."],
      ["Le vocabulaire de base", UL(["<strong>point, ligne, forme</strong> : éléments du dessin ;", "<strong>couleurs primaires</strong> : rouge, jaune, bleu ; <strong>secondaires</strong> : orange, vert, violet ;", "<strong>composition</strong> : organisation des éléments dans l'espace ;", "<strong>volume</strong> : œuvre en trois dimensions."]),
        "Point, ligne, forme, couleur, composition, volume."],
      ["Les arts plastiques au Cameroun", "<p>Le Cameroun a une riche tradition : masques et statues des Grassfields, perlage bamoun et bamiléké, poteries, sculptures sur bois, et des artistes contemporains qui peignent et sculptent.</p>" +
        SV("La fonderie de bronze à la cire perdue est pratiquée depuis des siècles à Foumban."),
        "Une tradition riche : masques, perlage, bronze, poterie."]
    ],
    rev: ["Arts plastiques : formes visibles et palpables.", "Dessin, peinture, sculpture, modelage, arts appliqués.", "Couleurs primaires : rouge, jaune, bleu.", "Traditions camerounaises : masques, perlage, bronze."],
    exo: "<p>Cite une œuvre ou un objet d'art de ta région et dis à quelle branche des arts plastiques il appartient.</p>",
    q: [
      ["La sculpture produit des œuvres…", "en volume", "uniquement plates", "sonores", "Trois dimensions."],
      ["Une couleur primaire :", "le bleu", "le vert", "l'orange", "Rouge, jaune, bleu."],
      ["Le modelage utilise surtout…", "l'argile", "le métal fondu", "la toile", "Terre qu'on façonne."],
      ["La fonderie de bronze est célèbre à…", "Foumban", "Kribi", "Garoua", "Tradition bamoun."]
    ]
  });

  L("4e-arts-musicaux-intro", "4e", "arts", 2, "Introduction aux arts musicaux", {
    acc: "Rythme, mélodie, instruments : la musique se construit.",
    intro: "La musique est l'art d'organiser les sons dans le temps. Elle repose sur quelques éléments : le son, le rythme, la mélodie et l'harmonie, et elle se joue avec la voix et des instruments.",
    obj: ["définir les arts musicaux", "connaître les éléments de la musique", "classer les instruments"],
    sit: "Lors d'une fête, un orchestre joue avec un balafon, un tam-tam, une guitare et des chanteurs.",
    tache: "Classe ces instruments par famille et explique les éléments de la musique entendue.",
    p: [
      ["Les éléments de la musique", TB(["Élément", "Définition"], [["Son", "vibration perçue par l'oreille : hauteur (grave/aigu), durée, intensité, timbre"], ["Rythme", "organisation des durées, la pulsation"], ["Mélodie", "suite de sons de hauteurs différentes"], ["Harmonie", "sons joués en même temps (accords)"]]),
        "Son, rythme, mélodie, harmonie."],
      ["Les familles d'instruments", TB(["Famille", "Principe", "Exemples"], [["Percussions", "on frappe ou on secoue", "tam-tam, tambour, balafon, maracas, xylophone"], ["Cordes", "une corde vibre", "guitare, mvet, violon, harpe"], ["Vents", "on souffle", "flûte, trompette, cor"], ["Voix", "cordes vocales", "soliste, chorale"]]),
        "Percussions, cordes, vents, voix."],
      ["La musique au Cameroun", UL(["rythmes traditionnels : bikutsi (Centre), makossa (Littoral), assiko, mangambeu (Ouest), ben-skin ;", "instruments traditionnels : mvet, balafon, tam-tam, tambour d'eau ;", "fonctions : fêtes, deuils, rites, travail collectif, divertissement."]) +
        SV("Le mvet est à la fois un instrument à cordes et le nom des épopées chantées qu'il accompagne chez les Fang-Béti."),
        "Bikutsi, makossa, mvet, balafon."]
    ],
    rev: ["Musique : sons organisés dans le temps.", "Son, rythme, mélodie, harmonie.", "Percussions, cordes, vents, voix.", "Rythmes camerounais : bikutsi, makossa, assiko…"],
    exo: "<p>Écoute une chanson de ton choix et note : rythme (lent ou rapide), instruments entendus et leur famille.</p>",
    q: [
      ["Le balafon appartient aux…", "percussions", "vents", "cordes", "On frappe ses lames."],
      ["La mélodie est…", "une suite de sons de hauteurs différentes", "l'organisation des silences", "le volume sonore", "C'est l'air."],
      ["Le bikutsi vient du…", "Centre", "Littoral", "Nord", "Rythme béti."],
      ["La guitare est un instrument à…", "cordes", "vent", "percussion", "Cordes pincées."]
    ]
  });

  L("4e-arts-sceniques-intro", "4e", "arts", 3, "Introduction aux arts scéniques", {
    acc: "Théâtre, danse, conte : des arts qui se donnent en spectacle.",
    intro: "Les arts scéniques sont des arts du spectacle vivant : ils se déroulent devant un public, en direct. Ils réunissent des interprètes, un espace scénique et souvent de la musique, des costumes et des décors.",
    obj: ["définir les arts scéniques", "citer leurs formes", "connaître le vocabulaire de la scène"],
    sit: "Ton club théâtre prépare un spectacle pour la fête de la jeunesse.",
    tache: "Présente à tes camarades les éléments nécessaires à un spectacle.",
    p: [
      ["Les formes", TB(["Forme", "Description"], [["Théâtre", "des comédiens jouent une histoire avec des dialogues"], ["Danse", "expression par les mouvements du corps, en rythme"], ["Conte et récit", "un conteur raconte et fait participer le public"], ["Mime", "jeu sans paroles, par les gestes"], ["Ballet, comédie musicale", "danse, chant et théâtre réunis"]]),
        "Théâtre, danse, conte, mime."],
      ["Le vocabulaire de la scène", UL(["<strong>scène</strong> : espace de jeu ; <strong>coulisses</strong> : espace caché ;", "<strong>jardin</strong> (gauche vue du public) et <strong>cour</strong> (droite) ;", "<strong>avant-scène</strong>, <strong>fond de scène</strong> ;", "<strong>costume, décor, accessoire, éclairage</strong> ;", "<strong>metteur en scène</strong> : dirige le spectacle."]),
        "Scène, coulisses, cour, jardin, metteur en scène."],
      ["Les arts scéniques traditionnels", "<p>Au Cameroun, les danses de masques, les veillées de contes et les cérémonies traditionnelles sont des formes de spectacle vivant, souvent liées aux rites et aux fêtes.</p>" +
        AS("Pour bien jouer : parler fort et clairement, ne pas tourner le dos au public, rester dans son personnage."),
        "Danses de masques, contes, cérémonies."]
    ],
    rev: ["Arts scéniques = spectacle vivant devant un public.", "Théâtre, danse, conte, mime.", "Scène, coulisses, cour, jardin.", "Costume, décor, éclairage, metteur en scène."],
    exo: "<p>Prépare la fiche d'un court spectacle : forme choisie, personnages, costumes, décor, durée.</p>",
    q: [
      ["Le côté jardin est, vu du public, à…", "gauche", "droite", "au fond", "Cour à droite, jardin à gauche."],
      ["Le mime est un jeu…", "sans paroles", "chanté", "écrit", "Par les gestes."],
      ["Les coulisses sont…", "l'espace caché du public", "la première rangée", "le rideau", "Derrière ou à côté de la scène."],
      ["La personne qui dirige un spectacle est…", "le metteur en scène", "le souffleur", "le spectateur", "Elle organise le jeu."]
    ]
  });

  /* ═══════════ TRAVAIL MANUEL ═══════════ */
  L("4e-tm-importance", "4e", "tm", 2, "Généralités sur le travail manuel : importance et présentation des modules", {
    acc: "Créer de ses mains : un savoir-faire utile et un métier possible.",
    intro: "Le travail manuel apprend à concevoir et fabriquer des objets utiles ou décoratifs. En 4e, il s'organise autour de modules comme la peinture d'un paysage sur toile, et développe la créativité, la précision et l'esprit d'entreprise.",
    obj: ["expliquer l'importance du travail manuel", "présenter les modules de l'année", "respecter les règles de l'atelier"],
    sit: "Un camarade pense que le travail manuel « ne sert à rien pour réussir ».",
    tache: "Convaincs-le de l'importance du travail manuel avec trois arguments.",
    p: [
      ["L'importance du travail manuel", UL(["développer l'<strong>habileté</strong> et la précision des gestes ;", "stimuler la <strong>créativité</strong> et l'imagination ;", "valoriser les <strong>matériaux locaux</strong> et le recyclage ;", "découvrir des <strong>métiers</strong> (artisan, peintre, décorateur, couturier) et créer une activité génératrice de revenus."]),
        "Habileté, créativité, matériaux locaux, métiers."],
      ["Les modules de l'année", TB(["Module", "Réalisation visée"], [["Peinture d'un paysage sur toile", "préparer la toile, dessiner, peindre un paysage"], ["Autres modules selon l'établissement", "objets en matériaux locaux ou de récupération, décoration, couture…"]]) +
        "<p>Chaque module suit les étapes : <strong>étude → préparation du matériel → réalisation → finition → présentation</strong>.</p>",
        "Étude, préparation, réalisation, finition, présentation."],
      ["Les règles de l'atelier", UL(["porter une blouse ou un tablier ;", "ranger les outils après usage ;", "utiliser les outils tranchants avec prudence ;", "nettoyer son poste de travail."]) +
        AT("Ne jamais jouer avec un cutter, des ciseaux ou un solvant."),
        "Sécurité, rangement, propreté."]
    ],
    rev: ["Le TM développe habileté, créativité, esprit d'entreprise.", "Valorise matériaux locaux et recyclage.", "Étapes : étude, préparation, réalisation, finition, présentation.", "Règles de sécurité de l'atelier."],
    exo: "<p>Cite trois métiers liés au travail manuel exercés dans ton quartier.</p>",
    q: [
      ["Le travail manuel développe…", "l'habileté et la créativité", "seulement la mémoire", "la paresse", "Savoir-faire et imagination."],
      ["La première étape d'une réalisation est…", "l'étude du projet", "la finition", "la présentation", "On réfléchit d'abord."],
      ["Dans l'atelier, après usage, on…", "range les outils", "laisse les outils par terre", "emporte les outils", "Ordre et sécurité."],
      ["Un métier lié au travail manuel :", "artisan décorateur", "notaire", "pilote", "Fabrication d'objets."]
    ]
  });

  L("4e-tm-materiels", "4e", "tm", 4, "Les matériels et leur utilité", {
    acc: "Pinceaux, châssis, couteau à peindre : à chaque outil sa fonction.",
    intro: "Pour peindre un paysage sur toile, il faut connaître les matériels (outils et instruments) et savoir à quoi ils servent. Un bon matériel bien entretenu garantit un travail soigné.",
    obj: ["nommer les matériels de la peinture sur toile", "indiquer leur utilité", "entretenir son matériel"],
    sit: "Ton groupe doit préparer la liste du matériel pour peindre un paysage sur toile.",
    tache: "Établis la liste des matériels et l'utilité de chacun.",
    p: [
      ["Les matériels", TB(["Matériel", "Utilité"], [["Châssis", "cadre en bois sur lequel on tend la toile"], ["Agrafeuse ou pointes et marteau", "fixer la toile sur le châssis"], ["Chevalet", "support qui tient la toile pendant le travail"], ["Pinceaux (plats, ronds, fins)", "appliquer la peinture, faire les détails"], ["Couteau à peindre", "mélanger les couleurs, poser des empâtements"], ["Palette", "mélanger les couleurs"], ["Crayon, gomme, règle", "esquisser le dessin"], ["Récipient d'eau, chiffons", "nettoyer les pinceaux"]]),
        "Châssis, chevalet, pinceaux, couteau, palette."],
      ["Choisir le bon pinceau", UL(["<strong>pinceau plat et large</strong> : grands aplats (ciel, sol) ;", "<strong>pinceau rond</strong> : formes arrondies, feuillages ;", "<strong>pinceau fin</strong> : détails, contours."]),
        "Large pour les fonds, fin pour les détails."],
      ["Entretenir son matériel", UL(["laver les pinceaux à l'eau (ou au solvant pour la peinture à l'huile) dès la fin du travail ;", "sécher les pinceaux poils vers le haut ;", "nettoyer la palette ; ranger dans un endroit sec."]) +
        AS("Un pinceau mal lavé durcit et devient inutilisable : nettoie-le avant que la peinture ne sèche."),
        "Laver et sécher les pinceaux après usage."]
    ],
    rev: ["Matériels : châssis, agrafeuse, chevalet, pinceaux, couteau, palette.", "Pinceau large pour les fonds, fin pour les détails.", "Laver et ranger le matériel."],
    exo: "<p>Associe chaque matériel à son utilité : chevalet, palette, pinceau fin, châssis.</p>",
    q: [
      ["Le châssis sert à…", "tendre la toile", "mélanger les couleurs", "nettoyer les pinceaux", "Cadre en bois."],
      ["On mélange les couleurs sur…", "la palette", "le chevalet", "le châssis", "Support de mélange."],
      ["Pour peindre un grand ciel, on utilise un pinceau…", "plat et large", "très fin", "rond et petit", "Pour les aplats."],
      ["Après usage, les pinceaux doivent être…", "lavés et séchés", "laissés dans la peinture", "jetés", "Pour les conserver."]
    ]
  });

  L("4e-tm-materiaux", "4e", "tm", 5, "Les matériaux et leur utilité", {
    acc: "Toile, gesso, gouache, acrylique : la matière de l'œuvre.",
    intro: "Les matériaux sont les matières qu'on transforme ou qu'on consomme pendant la réalisation. Pour la peinture d'un paysage sur toile, il faut une toile, un enduit et des peintures adaptées.",
    obj: ["distinguer matériel et matériau", "nommer les matériaux de la peinture sur toile", "choisir des matériaux locaux ou de récupération"],
    sit: "Le budget de ta classe est limité : il faut trouver une toile et des peintures à moindre coût.",
    tache: "Propose des matériaux adaptés et économiques.",
    p: [
      ["Matériel ou matériau ?", D("Matériel", "Outil ou instrument qu'on utilise et qu'on garde : pinceau, chevalet.") + D("Matériau", "Matière qu'on transforme ou consomme : toile, peinture, colle."),
        "Le matériel se garde, le matériau se consomme."],
      ["Les matériaux", TB(["Matériau", "Utilité"], [["Toile (coton, lin, jute)", "support de la peinture"], ["Enduit (gesso, colle + blanc)", "préparer la toile pour qu'elle n'absorbe pas trop la peinture"], ["Gouache", "peinture à l'eau, facile, mate"], ["Acrylique", "peinture à l'eau qui sèche vite et résiste à l'eau une fois sèche"], ["Peinture à l'huile", "séchage lent, couleurs riches ; nécessite un solvant"], ["Vernis", "protéger l'œuvre terminée"]]),
        "Toile, enduit, peintures, vernis."],
      ["Matériaux locaux et récupération", UL(["sacs de jute ou toile de pagne blanc comme support ;", "colle de manioc ou d'amidon mélangée à du blanc pour l'enduit ;", "pigments naturels : terre rouge, charbon, kaolin."]) +
        SV("Le kaolin et les terres colorées sont utilisés depuis longtemps pour décorer cases et masques."),
        "Jute, colle d'amidon, pigments naturels."]
    ],
    rev: ["Matériel (gardé) ≠ matériau (consommé).", "Toile, enduit, gouache, acrylique, huile, vernis.", "Matériaux locaux : jute, amidon, kaolin, terre."],
    exo: "<p>Classe en matériels et matériaux : toile, pinceau, gouache, palette, vernis, chevalet.</p>",
    q: [
      ["La peinture est…", "un matériau", "un matériel", "un outil", "Elle se consomme."],
      ["L'enduit sert à…", "préparer la toile", "nettoyer les pinceaux", "tendre le châssis", "Il limite l'absorption."],
      ["La peinture qui sèche vite et résiste à l'eau une fois sèche :", "l'acrylique", "la gouache", "l'huile", "Propriété de l'acrylique."],
      ["Un pigment naturel local :", "le kaolin", "le plastique", "le verre", "Terre blanche."]
    ]
  });

  /* ═══════════ ESF ═══════════ */
  L("4e-esf-notions", "4e", "esf", 1, "Notions sur l'économie sociale et familiale", {
    acc: "Gérer un foyer, nourrir, soigner, éduquer : une science de la vie quotidienne.",
    intro: "L'économie sociale et familiale (ESF) étudie la bonne gestion de la vie familiale et sociale : alimentation, santé, habitat, budget, éducation des enfants. Elle prépare à mieux vivre au quotidien.",
    obj: ["définir les termes économie, sociale et familiale", "expliquer l'importance de l'ESF", "citer les matières de l'ESF"],
    sit: "Ta mère gère le budget, la nourriture et la santé de toute la famille. Tu te demandes comment elle s'organise.",
    tache: "Explique ce qu'apprend l'ESF et en quoi elle aide une famille.",
    p: [
      ["Définition des termes", TB(["Terme", "Sens"], [["Économie", "bonne gestion des ressources (argent, temps, biens)"], ["Sociale", "qui concerne la vie en société"], ["Familiale", "qui concerne la famille et le foyer"]]) +
        D("Économie sociale et familiale", "Discipline qui apprend à gérer au mieux les ressources du foyer pour le bien-être de la famille et de la société."),
        "ESF = bien gérer le foyer pour le bien-être de tous."],
      ["Les matières de l'ESF", UL(["<strong>alimentation et nutrition</strong> ;", "<strong>puériculture et gérontologie</strong> (soins aux enfants et aux personnes âgées) ;", "<strong>hygiène et santé</strong> ;", "<strong>habitat</strong> et entretien de la maison ;", "<strong>habillement</strong> (couture, entretien du linge) ;", "<strong>gestion du budget</strong> familial."]),
        "Alimentation, puériculture, hygiène, habitat, habillement, budget."],
      ["Importance et objectifs", UL(["améliorer la santé et le bien-être de la famille ;", "éviter le gaspillage et bien gérer l'argent ;", "former des citoyens responsables, filles et garçons ;", "ouvrir à des métiers : diététicien, puéricultrice, conseiller en ESF, styliste."]) +
        AT("L'ESF concerne autant les garçons que les filles : chacun doit savoir gérer un foyer."),
        "Santé, économie, responsabilité, métiers."]
    ],
    rev: ["Économie = bonne gestion ; sociale = société ; familiale = foyer.", "Matières : alimentation, puériculture, hygiène, habitat, habillement, budget.", "Objectifs : bien-être, économie, responsabilité.", "Pour filles et garçons."],
    exo: "<p>Cite trois situations de ta vie quotidienne où l'ESF peut t'aider.</p>",
    q: [
      ["Le mot « économie » signifie ici…", "bonne gestion des ressources", "dépenser beaucoup", "vendre au marché", "Gérer argent, temps et biens."],
      ["Une matière de l'ESF :", "la puériculture", "la trigonométrie", "la géologie", "Soins aux enfants."],
      ["L'ESF s'adresse…", "aux filles et aux garçons", "aux filles seulement", "aux adultes seulement", "Chacun gère un foyer."],
      ["Un objectif de l'ESF :", "éviter le gaspillage", "augmenter les dépenses", "supprimer les repas", "Bonne gestion."]
    ]
  });

  L("4e-esf-cycle-menstruel", "4e", "esf", 3, "Le cycle menstruel : définition et phénomènes", {
    acc: "Comprendre son corps pour en prendre soin.",
    intro: "À la puberté, l'organisme féminin commence à fonctionner selon un cycle régulier appelé cycle menstruel. Le connaître aide à comprendre les changements du corps et à adopter une bonne hygiène. Garçons et filles doivent le comprendre.",
    obj: ["définir le cycle menstruel", "décrire ses principales phases", "citer les phénomènes physiques qui l'accompagnent"],
    sit: "En classe, une camarade a mal au ventre et s'absente à l'infirmerie. Des élèves se moquent d'elle.",
    tache: "Explique ce qu'est le cycle menstruel et pourquoi il faut respecter ce moment.",
    p: [
      ["Définition", D("Cycle menstruel", "Ensemble des transformations qui se répètent environ tous les 28 jours dans l'appareil génital féminin, de la puberté à la ménopause, pour préparer une éventuelle grossesse.") +
        "<p>Il commence le <strong>1er jour des règles</strong> et se termine la veille des règles suivantes.</p>",
        "Cycle d'environ 28 jours, du 1er jour des règles au suivant."],
      ["Les phases", TB(["Phase", "Jours (cycle de 28 j)", "Ce qui se passe"], [["Règles (menstruation)", "1 à 5 environ", "la muqueuse de l'utérus s'élimine avec du sang"], ["Phase préovulatoire", "6 à 13", "un ovule mûrit dans l'ovaire ; la muqueuse de l'utérus s'épaissit"], ["Ovulation", "vers le 14e jour", "l'ovaire libère un ovule"], ["Phase postovulatoire", "15 à 28", "l'utérus se prépare à une grossesse ; sans fécondation, de nouvelles règles surviennent"]]),
        "Règles, maturation, ovulation (vers J14), préparation."],
      ["Les phénomènes physiques", UL(["douleurs au bas-ventre, fatigue, maux de tête possibles ;", "seins sensibles, changements d'humeur ;", "légère hausse de la température après l'ovulation."]) +
        AS("Hygiène pendant les règles : changer de protection plusieurs fois par jour, se laver à l'eau propre, noter les dates sur un calendrier.") +
        AT("Des douleurs très fortes ou des règles très abondantes doivent être signalées à un agent de santé."),
        "Hygiène, calendrier, consulter si douleurs fortes."]
    ],
    rev: ["Cycle menstruel ≈ 28 jours, de la puberté à la ménopause.", "Commence au 1er jour des règles.", "Phases : règles, maturation, ovulation (vers J14), postovulatoire.", "Hygiène et respect."],
    exo: "<p>Pour un cycle de 28 jours commencé le 3 mars, indique la date approximative de l'ovulation et celle des règles suivantes. <em>(vers le 16 mars ; 31 mars)</em></p>",
    q: [
      ["Un cycle menstruel moyen dure environ…", "28 jours", "7 jours", "3 mois", "Durée moyenne."],
      ["Le cycle commence…", "le 1er jour des règles", "le jour de l'ovulation", "le 1er du mois", "Convention."],
      ["L'ovulation, dans un cycle de 28 jours, a lieu vers…", "le 14e jour", "le 1er jour", "le 28e jour", "Milieu du cycle."],
      ["Des douleurs très fortes pendant les règles doivent…", "être signalées à un agent de santé", "être cachées", "être ignorées", "Consulter."]
    ]
  });

  L("4e-esf-appareil-masculin", "4e", "esf", 6, "La physiologie de l'appareil génital masculin", {
    acc: "Connaître son corps, c'est aussi savoir l'entretenir.",
    intro: "L'appareil génital masculin assure la production des spermatozoïdes et des hormones masculines. À la puberté, il devient fonctionnel et entraîne des transformations du corps. Une bonne hygiène est indispensable.",
    obj: ["définir l'appareil génital masculin", "nommer ses organes internes et externes", "appliquer les règles d'hygiène"],
    sit: "Ton petit frère, qui entre dans la puberté, s'inquiète des changements de son corps.",
    tache: "Explique-lui le rôle de l'appareil génital masculin et les règles d'hygiène.",
    p: [
      ["Définition", D("Appareil génital masculin", "Ensemble des organes qui produisent les spermatozoïdes (cellules reproductrices mâles) et la testostérone (hormone masculine), et qui permettent la reproduction."),
        "Il produit les spermatozoïdes et la testostérone."],
      ["Les organes", TB(["Organe", "Rôle"], [["Testicules (dans les bourses)", "produisent les spermatozoïdes et la testostérone"], ["Épididymes", "stockent les spermatozoïdes et les font mûrir"], ["Canaux déférents", "transportent les spermatozoïdes"], ["Vésicules séminales, prostate", "produisent le liquide qui forme le sperme avec les spermatozoïdes"], ["Urètre", "conduit l'urine et le sperme vers l'extérieur"], ["Pénis", "organe externe de l'accouplement et de la miction"]]),
        "Testicules, épididymes, canaux déférents, glandes, urètre, pénis."],
      ["Puberté et hygiène", UL(["changements : poussée de croissance, mue de la voix, apparition de poils, développement des organes génitaux ;", "toilette quotidienne à l'eau propre et au savon doux ;", "sous-vêtements propres en coton, changés chaque jour ;", "consulter en cas de douleur, de démangeaison ou d'écoulement."]) +
        AT("Les changements de la puberté sont normaux et arrivent à des âges différents selon les personnes."),
        "Toilette quotidienne, linge propre, consulter si anomalie."]
    ],
    rev: ["Rôle : spermatozoïdes et testostérone.", "Testicules, épididymes, canaux déférents, vésicules séminales, prostate, urètre, pénis.", "Puberté : voix, poils, croissance.", "Hygiène quotidienne, consulter si anomalie."],
    exo: "<p>Relie chaque organe à son rôle : testicules, urètre, épididyme, prostate.</p>",
    q: [
      ["Les spermatozoïdes sont produits par…", "les testicules", "la prostate", "l'urètre", "Dans les bourses."],
      ["L'hormone masculine est…", "la testostérone", "l'insuline", "l'adrénaline", "Produite par les testicules."],
      ["L'urètre conduit…", "l'urine et le sperme", "seulement le sang", "seulement l'air", "Canal commun."],
      ["Un changement de la puberté chez le garçon :", "la mue de la voix", "la perte des dents de lait", "l'arrêt de la croissance", "La voix devient plus grave."]
    ]
  });

  /* ═══════════ ORIENTATION ═══════════ */
  L("4e-orientation-intelligences", "4e", "orientation", 2, "Quelques types d'intelligence", {
    acc: "Bon en maths, en dessin, en sport ou en relations : il y a plusieurs façons d'être intelligent.",
    intro: "On a longtemps pensé qu'il n'existait qu'une seule intelligence, mesurée par les notes de mathématiques et de français. Le psychologue Howard Gardner a proposé l'idée d'intelligences multiples : chacun a des forces différentes.",
    obj: ["présenter les intelligences multiples", "identifier ses propres points forts", "relier intelligences et choix d'orientation"],
    sit: "Ton camarade a de faibles notes en maths mais dessine très bien et sait résoudre les conflits. Il se dit « nul ».",
    tache: "Montre-lui qu'il a d'autres formes d'intelligence.",
    p: [
      ["Les intelligences multiples", TB(["Intelligence", "La personne aime…"], [["Linguistique", "lire, écrire, parler, raconter"], ["Logico-mathématique", "calculer, raisonner, résoudre des problèmes"], ["Spatiale (visuelle)", "dessiner, se repérer, imaginer des formes"], ["Musicale", "chanter, jouer, reconnaître des rythmes"], ["Corporelle (kinesthésique)", "bouger, faire du sport, fabriquer"], ["Interpersonnelle", "travailler en groupe, comprendre les autres"], ["Intrapersonnelle", "réfléchir sur soi, se connaître"], ["Naturaliste", "observer la nature, les animaux, les plantes"]]),
        "Huit intelligences selon Gardner."],
      ["Se connaître", "<p>Chacun possède toutes ces intelligences, mais à des degrés différents. Reconnaître ses points forts aide à apprendre mieux et à gagner confiance.</p>" +
        AS("Apprends selon ton intelligence dominante : schémas si tu es visuel, récitation si tu es linguistique, gestes si tu es corporel."),
        "Chacun a des points forts différents."],
      ["Intelligences et métiers", TB(["Intelligence", "Exemples de métiers"], [["Linguistique", "journaliste, avocat, enseignant"], ["Logico-mathématique", "ingénieur, comptable, informaticien"], ["Spatiale", "architecte, designer, pilote"], ["Corporelle", "sportif, chirurgien, mécanicien"], ["Interpersonnelle", "conseiller d'orientation, commercial, infirmier"]]) +
        AT("Une note faible dans une matière ne veut pas dire qu'on n'est pas intelligent."),
        "Les intelligences orientent vers des métiers."]
    ],
    rev: ["Gardner : intelligences multiples.", "Linguistique, logico-mathématique, spatiale, musicale, corporelle, interpersonnelle, intrapersonnelle, naturaliste.", "Chacun a des points forts.", "Lien avec les métiers."],
    exo: "<p>Identifie tes deux intelligences dominantes et cite deux métiers qui leur correspondent.</p>",
    q: [
      ["La théorie des intelligences multiples est de…", "Howard Gardner", "Isaac Newton", "Charles Darwin", "Psychologue américain."],
      ["Aimer dessiner et se repérer relève de l'intelligence…", "spatiale", "musicale", "linguistique", "Visuelle."],
      ["Comprendre les autres relève de l'intelligence…", "interpersonnelle", "intrapersonnelle", "naturaliste", "Inter = entre les personnes."],
      ["Une note faible en maths signifie…", "qu'on a d'autres points forts à découvrir", "qu'on n'est pas intelligent", "qu'il faut abandonner l'école", "Plusieurs intelligences."]
    ]
  });

  L("4e-orientation-estime-de-soi", "4e", "orientation", 3, "La notion d'estime de soi et ses manifestations", {
    acc: "Croire en sa valeur sans se croire supérieur.",
    intro: "L'estime de soi est le regard que l'on porte sur sa propre valeur. Elle influence la réussite scolaire, les relations et les choix. Elle se construit et peut se renforcer.",
    obj: ["définir l'estime de soi", "reconnaître ses manifestations", "adopter des attitudes qui la renforcent"],
    sit: "Ta voisine n'ose jamais lever la main en classe, même quand elle connaît la réponse.",
    tache: "Explique-lui ce qu'est l'estime de soi et propose trois moyens de la renforcer.",
    p: [
      ["Définition", D("Estime de soi", "Jugement positif ou négatif qu'une personne porte sur sa propre valeur, ses capacités et ses qualités.") +
        "<p>Elle repose sur trois piliers : l'<strong>amour de soi</strong>, la <strong>vision de soi</strong> et la <strong>confiance en soi</strong>.</p>",
        "Le regard qu'on porte sur sa propre valeur."],
      ["Les manifestations", TB(["Bonne estime de soi", "Faible estime de soi"], [["ose participer et donner son avis", "n'ose pas parler, a peur du ridicule"], ["accepte ses erreurs et apprend", "se dévalorise après un échec"], ["sait dire non", "cède facilement à la pression des autres"], ["prend des initiatives", "évite les défis"], ["respecte les autres", "jalousie ou agressivité possibles"]]),
        "Elle se voit dans la participation, la réaction à l'échec, les choix."],
      ["Renforcer l'estime de soi", UL(["noter chaque jour une réussite, même petite ;", "remplacer « je suis nul » par « je n'ai pas encore compris » ;", "se fixer des objectifs atteignables ;", "fréquenter des personnes encourageantes ;", "prendre soin de son corps et de sa santé."]) +
        AT("Estime de soi ne veut pas dire orgueil : on reconnaît sa valeur sans mépriser les autres."),
        "Petites réussites, objectifs réalistes, entourage positif."]
    ],
    rev: ["Estime de soi : jugement sur sa propre valeur.", "Piliers : amour de soi, vision de soi, confiance en soi.", "Manifestations : participation, réaction à l'échec, capacité à dire non.", "Se renforce par des réussites et un entourage positif."],
    exo: "<p>Écris trois qualités que tu reconnais en toi et une réussite récente dont tu es fier ou fière.</p>",
    q: [
      ["L'estime de soi est…", "le jugement porté sur sa propre valeur", "l'avis des professeurs", "la note moyenne", "Regard sur soi."],
      ["Un signe de faible estime de soi :", "ne pas oser participer", "accepter ses erreurs", "savoir dire non", "Peur du ridicule."],
      ["Pour renforcer l'estime de soi, on peut…", "se fixer des objectifs atteignables", "se comparer sans cesse aux meilleurs", "éviter tout défi", "Petites réussites."],
      ["Avoir une bonne estime de soi signifie…", "reconnaître sa valeur sans mépriser les autres", "se croire supérieur", "ne jamais se tromper", "Pas d'orgueil."]
    ]
  });

  L("4e-orientation-temps-scolaire", "4e", "orientation", 6, "La gestion du temps scolaire", {
    acc: "24 heures pour tous : la différence, c'est l'organisation.",
    intro: "Bien gérer son temps scolaire, c'est organiser ses cours, ses devoirs et ses révisions pour éviter le stress et réussir. Quelques outils simples suffisent : l'emploi du temps, l'agenda et le planning de révision.",
    obj: ["identifier les pièges de la mauvaise gestion du temps", "utiliser un agenda et un planning", "établir des priorités"],
    sit: "La veille d'un contrôle, tu découvres que tu as aussi un exposé à rendre et un devoir de maths.",
    tache: "Propose une organisation qui t'aurait évité cette situation.",
    p: [
      ["Les pièges", UL(["la <strong>procrastination</strong> : remettre à plus tard ;", "les distractions : téléphone, télévision, réseaux sociaux ;", "l'absence de planning : tout faire à la dernière minute ;", "le manque de sommeil."]),
        "Procrastination, distractions, absence de planning."],
      ["Les outils", TB(["Outil", "Utilité"], [["Emploi du temps", "connaître ses cours de la semaine"], ["Agenda ou cahier de textes", "noter devoirs, contrôles et dates de remise"], ["Planning de révision", "répartir les révisions sur plusieurs jours"], ["Liste de tâches", "savoir quoi faire chaque soir"]]) +
        AS("Révise un peu chaque jour plutôt que tout la veille : la mémoire retient mieux par petites séances répétées."),
        "Agenda, planning, liste de tâches."],
      ["Établir des priorités", "<p>Classe tes tâches selon leur <strong>urgence</strong> (date proche) et leur <strong>importance</strong> (coefficient, difficulté) : commence par ce qui est urgent et important.</p>" +
        EX("Lundi soir : 1. exercice de maths pour demain (urgent) ; 2. révision du contrôle de jeudi (important) ; 3. recherches pour l'exposé de la semaine prochaine.") +
        AT("Les pauses font partie de l'organisation : 5 à 10 minutes toutes les 45 minutes de travail."),
        "Urgent et important d'abord ; pauses régulières."]
    ],
    rev: ["Pièges : procrastination, distractions, dernière minute.", "Outils : emploi du temps, agenda, planning, liste de tâches.", "Priorités : urgent et important.", "Réviser un peu chaque jour ; faire des pauses."],
    exo: "<p>Établis ton planning de travail pour la semaine prochaine, du lundi au dimanche, en indiquant devoirs, révisions et loisirs.</p>",
    q: [
      ["La procrastination consiste à…", "remettre à plus tard", "travailler en avance", "dormir tôt", "Repousser ses tâches."],
      ["Pour noter devoirs et contrôles, on utilise…", "un agenda", "un dictionnaire", "un roman", "Outil d'organisation."],
      ["Il vaut mieux réviser…", "un peu chaque jour", "tout la veille", "jamais", "Mémoire par répétition."],
      ["La tâche à faire en premier est celle qui est…", "urgente et importante", "facile et inutile", "amusante", "Priorités."]
    ]
  });
})();
