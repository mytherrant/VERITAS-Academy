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
  /* ═══════════ ANGLAIS ═══════════ */
  /* ═══════════ MATHÉMATIQUES ═══════════ */
  /* ═══════════ HISTOIRE ═══════════ */
  /* ═══════════ GÉOGRAPHIE ═══════════ */
  /* ═══════════ ECM ═══════════ */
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
