/* Enrichissement des leçons GRATUITES de français et de philosophie à partir des livrets et cahiers VÉRITAS
   (02/12/2026, demande de Jacques : « puise dans mes livrets pour enrichir les situations, les évaluations, les contenus »).
   Sources : corrigés des cahiers d'activités (content/corriges-cahier/*), livret de philosophie Tle A4 (chapitre 16,
   « Passion et raison », et troisième partie « La dissertation »), livret de philosophie 1re A4 (types d'exercices de la
   vérification des ressources). Chaque leçon reçoit une partie « Avec ton cahier / ton livret » (exercices corrigés),
   et les leçons qui n'en avaient pas reçoivent un « Entraînement au format de l'examen ».
   Les parties sont insérées avant l'entraînement existant (ou ajoutées à la fin). */
(function () {
  "use strict";
  function rep(r) { return "<details><summary>Voir le corrigé</summary><p>" + r + "</p></details>"; }
  function exos(liste) {
    return "<ol class='exos-cahier'>" + liste.map(function (e) { return "<li><p>" + e[0] + "</p>" + rep(e[1]) + "</li>"; }).join("") + "</ol>";
  }
  function source(t) { return "<p class='an-note'>Source : " + t + "</p>"; }
  function ajoute(id, nouvelles) {
    var L = window.VRT_LECONS[id];
    if (!L || !L.parties) return;
    var i = L.parties.length;
    L.parties.forEach(function (p, k) { if (/^Entraînement au format de l'examen/.test(p.t)) i = k; });
    var avant = nouvelles.filter(function (p) { return !p.fin; }), apres = nouvelles.filter(function (p) { return p.fin; });
    Array.prototype.splice.apply(L.parties, [i, 0].concat(avant));
    apres.forEach(function (p) { delete p.fin; L.parties.push(p); });
  }

  /* ─────────── 3e : la subordonnée relative ─────────── */
  ajoute("3e-fr-relative", [
    { t: "Avec ton cahier : analyser la relative dans un texte", html:
      "<p>Ton cahier de 3e (module 3, « Citoyenneté et environnement ») fait travailler la relative sur un extrait de <em>La pluie lave le ciel</em> d'Abdoulaye Yabouza : des ministres discutent d'un président réélu qui a trompé à la fois les citoyens et la rébellion.</p>" +
      "<div class='ex'><b>Les phrases étudiées</b>« Le président réélu avait trompé les citoyens, <u>ce qui était simple même pour le premier venu</u> » ; « il avait aussi trompé la rébellion, <u>ce qui était a priori plus difficile</u> ».</div>" +
      exos([
        ["Combien de propositions compte chacune de ces phrases ? Justifie.", "Deux : chaque phrase contient deux verbes conjugués (« avait trompé » et « était »), donc deux propositions."],
        ["Relève la proposition principale et la subordonnée de la première phrase.", "Principale : « Le président réélu avait trompé les citoyens ». Subordonnée relative : « ce qui était simple même pour le premier venu »."],
        ["Quel est l'antécédent du pronom relatif « qui » ? Que reprend-il ?", "L'antécédent est le pronom démonstratif « ce », placé juste avant « qui » ; il reprend toute l'idée de la proposition précédente (le fait d'avoir trompé les citoyens)."],
        ["Donne la fonction du pronom relatif « qui » et celle de la subordonnée.", "« Qui » est sujet du verbe « était » dans la relative. La subordonnée relative est complément de l'antécédent « ce » (expansion du pronom)."],
        ["Dans les groupes suivants, souligne la relative et donne son antécédent : « des bâtiments que des conceptions nouvelles remaniaient chaque jour » ; « des savanes qui portaient toujours des noms de pâturages » ; « des foules qui coulaient dans les rues ».", "« que des conceptions nouvelles remaniaient chaque jour » (antécédent : bâtiments) ; « qui portaient toujours des noms de pâturages » (antécédent : savanes) ; « qui coulaient dans les rues » (antécédent : foules)."],
        ["<strong>Vers le BEPC.</strong> Analyse les propositions de la phrase : « Quand la cloche sonne, les élèves qui traînent dans la cour savent qu'ils doivent rentrer. »", "Quatre verbes conjugués, donc quatre propositions. Principale : « les élèves […] savent ». Subordonnée circonstancielle de temps : « Quand la cloche sonne » (complément circonstanciel de temps de « savent »). Subordonnée relative : « qui traînent dans la cour » (complément de l'antécédent « élèves »). Subordonnée complétive : « qu'ils doivent rentrer » (COD de « savent »)."],
        ["<strong>Production.</strong> En cinq phrases, présente le rôle des forces de l'ordre dans ton quartier en employant cinq relatives différentes (qui, que, dont, où, et une au choix).", "Exemple : Les forces de l'ordre, <em>qui veillent jour et nuit</em>, protègent les citoyens. Un quartier <em>où les patrouilles passent</em> devient plus sûr. Les policiers <em>que nous croisons chaque matin</em> dissuadent les voleurs. Sans eux, les biens <em>dont nous avons besoin</em> ne seraient pas en sécurité. Respectons donc ceux <em>qui risquent leur vie pour nous</em>."]
      ]) + source("cahier d'activités de 3e, module 3, leçon 2, et son corrigé."),
      retenir: "Analyser une relative : pronom relatif, antécédent, fonction du pronom dans la relative, fonction de la relative (complément de l'antécédent)." }
  ]);

  /* ─────────── 5e : la subordonnée relative ─────────── */
  ajoute("5e-francais-subordonnee-relative", [
    { t: "Avec ton cahier : la relative dans la description", html:
      "<p>Ton cahier de 5e (module 3) étudie la relative dans deux descriptions : l'odeur de l'Afrique tropicale dans <em>Ébène</em> de Ryszard Kapuscinski, et l'insalubrité d'une cellule de garde à vue dans <em>Entre Africains</em> de Paul Mebiam'Émane.</p>" +
      "<div class='astuce'><b>Trois réflexes</b>1) Repère le pronom relatif (qui, que, dont, où, lequel…). 2) Remonte vers la gauche jusqu'au premier nom qu'il peut remplacer : c'est l'antécédent. 3) Vérifie en coupant la phrase en deux phrases indépendantes : si le sens se conserve, ton analyse est juste.</div>" +
      exos([
        ["Relève le pronom relatif et l'antécédent dans chaque groupe : « du poisson qui sèche » ; « de la viande qui se décompose » ; « l'insalubrité nauséabonde dans laquelle baignaient les personnes » ; « le délaissement fatal dont ils étaient victimes » ; « la seule arme de vie qu'ils possédaient ».", "qui → poisson ; qui → viande ; dans laquelle → insalubrité ; dont → délaissement ; qu' (que) → arme de vie."],
        ["Pourquoi l'auteur écrit-il « du poisson qui sèche » plutôt que « C'est l'odeur du poisson. Le poisson sèche. » ?", "La relative enrichit le nom sans alourdir la phrase : une seule phrase, aucune répétition. Dans une description, elle ajoute une action ou une précision à chaque élément énuméré."],
        ["Attention aux pièges : dans « Je pense que tu viendras » et « Où vas-tu ? », « que » et « où » sont-ils des pronoms relatifs ?", "Non. « Que » est ici une conjonction de subordination (il n'a pas d'antécédent) ; « où » est un adverbe interrogatif. Un pronom relatif a toujours un antécédent."],
        ["Analyse complètement la relative de « du poisson qui sèche ».", "Subordonnée relative « qui sèche », introduite par le pronom relatif « qui », sujet du verbe « sèche » ; antécédent « poisson » ; fonction : complément de l'antécédent « poisson ». Une analyse incomplète ne vaut que la moitié des points."],
        ["<strong>Production (20 points).</strong> Écris un paragraphe descriptif présentant une poubelle sauvage installée sur un trottoir de ton quartier. Emploie au moins trois subordonnées relatives, que tu souligneras, en indiquant leur antécédent entre parenthèses.", "Exemples de relatives attendues : « un tas d'ordures <u>qui déborde sur la chaussée</u> » (tas) ; « des sachets <u>que le vent disperse jusqu'au caniveau</u> » (sachets) ; « une odeur <u>dont on ne se débarrasse pas</u> » (odeur) ; « le trottoir <u>où les enfants passaient autrefois</u> » (trottoir). Barème : paragraphe descriptif cohérent (5 pts) ; trois relatives correctes, soulignées, avec antécédent (7 pts) ; richesse de la description (4 pts) ; langue et présentation (4 pts)."]
      ]) + source("cahier d'activités de 5e, module 3, leçon 3, et son corrigé."),
      retenir: "La relative est une expansion du nom ; pour l'analyser : pronom, antécédent, fonction du pronom, fonction de la relative." }
  ]);

  /* ─────────── 3e : Ville cruelle ─────────── */
  ajoute("3e-fr-ville-cruelle", [
    { t: "Avec ton cahier : trois lectures suivies", html:
      "<p>Ton cahier de 3e consacre trois lectures suivies à <em>Ville cruelle</em> d'Eza Boto (pseudonyme de Mongo Beti, Présence Africaine, 1954) : le début du roman, la rencontre d'Odilia (chapitre VI) et le départ de Banda (épilogue).</p>" +
      "<div class='ex'><b>Le schéma narratif (d'après la synthèse du cahier)</b><strong>Situation initiale</strong> : Banda porte son cacao à Tanga pour se marier avant la mort de sa mère. <strong>Élément déclencheur</strong> : son cacao est déclaré mauvais et jeté au feu. <strong>Péripéties</strong> : la bagarre avec les gardes, la rencontre d'Odilia et de Koumé, la noyade de Koumé, la valise retrouvée. <strong>Dénouement</strong> : la récompense de dix mille francs ; sa mère accepte Odilia sans dot. <strong>Situation finale</strong> (épilogue) : sa mère est morte, Banda part pour Fort-Nègre.</div>" +
      exos([
        ["<strong>Paratexte.</strong> Quelle hypothèse de lecture le titre <em>Ville cruelle</em> permet-il de formuler ?", "L'adjectif « cruelle » personnifie la ville : on attend un récit où la ville fait souffrir ceux qui y vivent ou y viennent, sans doute opposée au village, à l'époque coloniale."],
        ["<strong>Chapitre 1.</strong> Quel sentiment Banda éprouve-t-il pour sa mère ? Appuie-toi sur une citation.", "Un amour profond, de la tendresse et de la reconnaissance : « J'aime ma mère. Aïe ! Je l'aime comme tu ne peux pas savoir. » Veuve, elle s'est entièrement consacrée à lui, au point d'être protectrice, presque possessive."],
        ["<strong>Chapitre 1.</strong> Banda est-il un jeune homme sans personnalité parce qu'il suit les conseils de sa mère ?", "Réponse nuancée : il suit ses conseils par conviction et par reconnaissance, et il argumente pour justifier sa décision devant la jeune fille. C'est un fils loyal, qui devra pourtant apprendre à décider seul."],
        ["<strong>Chapitre VI.</strong> Comment le romancier crée-t-il un lien humain entre Banda et Odilia ?", "Banda, qui vient de perdre son cacao, oublie sa propre peine et promet son aide à Odilia, apeurée parce que son frère Koumé est recherché : « Dis-les-moi. Je t'aiderai ». Un détail les rapproche : Odilia porte le nom de la sœur que Banda a perdue. La compassion crée des liens, même au cœur du malheur."],
        ["<strong>Épilogue.</strong> Pourquoi Banda quitte-t-il Bamila, et que redoute Sabina ?", "Sa mère est morte : « Il n'y avait plus de raison […] qu'il continue à vivre à Bamila » ; il veut aussi échapper à l'autorité des vieillards et réussir à Fort-Nègre. Sabina redoute l'abandon des aînés par les jeunes : « nos enfants n'attendent que notre mort pour partir ainsi » — c'est l'exode rural."],
        ["<strong>Réaction personnelle.</strong> En quoi les thèmes du roman gardent-ils leur actualité au Cameroun ?", "Les injustices faites aux producteurs, la corruption, l'exode rural vers les grandes villes, les questions d'amour, de dot et de mariage restent d'actualité : le roman aide à comprendre son histoire et à refuser l'injustice."]
      ]) + source("cahier d'activités de 3e, module 1 (leçons 6, 17 et 18) et module 2 (leçons 6 et 18), et leurs corrigés."),
      retenir: "Ville cruelle : Banda, Odilia, Koumé, la mère ; injustice coloniale, cruauté de la ville, amour filial, exode rural." },
    { fin: true, t: "Entraînement au format de l'examen", html:
      "<div class='integ'><h3>Questions sur l'œuvre intégrale (BEPC)</h3>" +
      exos([
        ["Présente l'œuvre : auteur, genre, éditeur et date, nombre de chapitres.", "Eza Boto (pseudonyme de Mongo Beti), écrivain camerounais ; un roman ; Présence Africaine, 1954 ; treize chapitres suivis d'un épilogue."],
        ["Cite trois thèmes du roman, avec un épisode pour chacun.", "L'injustice coloniale : le cacao déclaré mauvais et brûlé. L'amour filial : « J'aime ma mère » ; la mère qui accepte Odilia sans dot. L'opposition ville / village : la cruauté de Tanga, le départ pour Fort-Nègre dans l'épilogue."],
        ["<strong>Résumé.</strong> En cinq à six lignes, résume le parcours de Banda, du début à l'épilogue.", "Banda, jeune paysan de Bamila, porte son cacao à Tanga pour réunir l'argent de son mariage avant la mort de sa mère malade. Son cacao est déclaré mauvais et jeté au feu ; après une bagarre avec les gardes, il rencontre Odilia, dont le frère Koumé, recherché, se noie en fuyant. Banda rapporte une valise à son propriétaire, le commerçant Démétropoulos, et reçoit dix mille francs ; sa mère accepte Odilia sans dot. À sa mort, Banda quitte le village pour Fort-Nègre."],
        ["<strong>Expression personnelle.</strong> « La ville n'est pas toujours la solution. » Réponds en un paragraphe argumenté, en t'appuyant sur <em>Ville cruelle</em>.", "Exemple de démarche : un argument tiré du roman (à Tanga, Banda perd le fruit de son travail ; Koumé y meurt), un argument nuancé (la ville offre aussi des chances : Banda y trouve Odilia et la récompense), une conclusion personnelle (partir oui, mais préparé et sans renier le village)."]
      ]) + "</div>",
      retenir: "Présenter une œuvre : auteur, genre, éditeur, date, structure ; résumer en suivant le schéma narratif." }
  ]);

  /* ─────────── 2nde C : le texte théâtral ─────────── */
  ajoute("2nde-c-francais-theatre", [
    { t: "Avec ton cahier : deux scènes de Molière", html:
      "<p>Ton cahier de 2nde étudie le texte théâtral sur deux scènes d'exposition de Molière : <em>Le Tartuffe</em> (acte I, scène 5), où Orgon, de retour chez lui, n'écoute que ce qui concerne Tartuffe, et <em>Le Misanthrope</em> (acte I, scène 1), où Alceste et Philinte s'opposent sur la sincérité.</p>" +
      "<div class='ex'><b>Le Tartuffe, acte I, scène 5 (Molière, 1669)</b>Dorine raconte la fièvre, le mal de tête et l'insomnie d'Elmire, la femme d'Orgon ; à chaque fois, Orgon l'interrompt : « Et Tartuffe ? » — Dorine décrit alors un Tartuffe « gros et gras, le teint frais et la bouche vermeille », qui a mangé « deux perdrix » et dormi « dans son lit bien chaud » — et Orgon s'exclame : « Le pauvre homme ! »</div>" +
      exos([
        ["Quelle est la fonction du langage dominante dans la réplique répétée « Le pauvre homme ! » ? Justifie.", "La fonction expressive (émotive) : l'exclamation ne transmet aucune information, elle exprime l'émotion de celui qui parle — une compassion ici parfaitement déplacée. Indices : phrase exclamative sans verbe, adjectif affectif « pauvre »."],
        ["Orgon et Dorine se comprennent-ils ? Nomme ce type d'échange.", "Non : Dorine parle d'Elmire, Orgon ne retient que le nom de Tartuffe. Ils échangent des répliques sans échanger de sens : c'est un dialogue de sourds, qui révèle l'aveuglement d'Orgon."],
        ["Relève quatre indices qui montrent qu'il s'agit d'un texte théâtral.", "1) La disposition en répliques précédées du nom du personnage en capitales (ORGON, DORINE). 2) L'absence de narrateur. 3) La destination à la scène (« acte I, scène 5 », alexandrins écrits pour être dits). 4) La double énonciation : Dorine répond à Orgon mais informe le spectateur de ce qui s'est passé pendant son absence."],
        ["Quel comique Molière emploie-t-il, et que dénonce-t-il ?", "Un comique de répétition (la formule revient à chaque fois, le spectateur finit par l'attendre) et un comique de situation (la femme qui souffre, le dévot qui se régale). Molière dénonce l'hypocrisie de Tartuffe et plus encore l'aveuglement d'Orgon, que sa crédulité rend cruel envers les siens."],
        ["<strong>Le Misanthrope.</strong> Dans « qu'on ne lâche aucun mot qui ne parte du cœur », analyse la subordonnée et justifie le mode du verbe.", "Subordonnée relative « qui ne parte du cœur », introduite par le pronom relatif « qui », antécédent « aucun mot ». Le verbe est au subjonctif (« parte ») parce que l'antécédent est nié et indéfini : la phrase exprime une exigence, non un constat."],
        ["Classe ces didascalies (tirées d'une pièce d'Abega étudiée dans le cahier) : « (à Koum qui revient) » ; « (sanglotant) » ; « (interloquée) ».", "« (à Koum qui revient) » : destinataire et mouvement ; « (sanglotant) » : ton ; « (interloquée) » : expression du visage. On classe les didascalies en quatre catégories : lieu et décor, entrées et sorties, gestes, ton et état. La didascalie n'est pas dite, elle est jouée."]
      ]) + source("cahier d'activités de 2nde, module 3 (leçons 4 et 15) et module 4 (leçon 16), et leurs corrigés."),
      retenir: "Texte théâtral : répliques, didascalies, pas de narrateur, double énonciation ; une scène d'exposition informe le spectateur." }
  ]);

  /* ─────────── 2nde A : l'énonciation ─────────── */
  ajoute("2nde-a-francais-enonciation", [
    { t: "Avec ton cahier : les déictiques dans la poésie", html:
      "<p>Ton cahier de 2nde A (séquence 5, « La révolte chez les écrivains africains ») étudie les marques de l'énonciation dans <em>Coups de pilon</em> de David Diop (1956), où le poète s'adresse à l'Afrique, puis dans un vers de Victor Hugo.</p>" +
      "<div class='def'><b>Déictiques (ou embrayeurs)</b>Mots qui n'ont pas de sens fixe et prennent leur sens dans la situation où on les emploie : « je », « tu », « ici », « là-bas », « demain »… Ils « embrayent » le texte sur la situation d'énonciation.</div>" +
      exos([
        ["Dans le poème de David Diop, qui dit « je » et à qui s'adresse-t-il ? Comment appelle-t-on ces deux rôles ?", "Celui qui dit « je » est le poète, qui s'adresse à l'Afrique, désignée par « t' » et « toi ». Celui qui parle est le locuteur (ou énonciateur) ; celui à qui l'on parle, le destinataire (ou allocutaire)."],
        ["Dans « Cet arbre là-bas », que marquent le démonstratif et l'adverbe ?", "Ils pointent vers un lieu éloigné du locuteur : ce sont des déictiques spatiaux. C'est cohérent avec le poème : le poète parle d'une Afrique qu'il n'a « jamais connue », qu'il regarde de loin. « Ici » désignerait au contraire le lieu du locuteur."],
        ["Pourquoi la phrase « Je serai là demain », trouvée sur un papier sans signature ni date, est-elle incompréhensible ?", "Parce qu'elle n'est faite que de déictiques : « je » (qui ?), « là » (où ?), « demain » (quel jour ?) ne prennent leur sens que dans la situation d'énonciation, ici inconnue."],
        ["Relève les marques de personne, de temps et de lieu dans le vers de Victor Hugo : « Demain, dès l'aube, à l'heure où blanchit la campagne, / Je partirai. »", "Personne : « je » (le poète). Temps : le déictique « Demain », la précision « dès l'aube », la subordonnée « à l'heure où blanchit la campagne » et le futur « je partirai ». Lieu : « la campagne ». « Demain » est un déictique ; « le lendemain » n'en serait pas un, car il se repère sur une date donnée dans le texte."]
      ]) + source("cahier d'activités de 2nde, module 5, leçon 2, et son corrigé."),
      retenir: "Déictiques de personne (je, tu), de lieu (ici, là-bas), de temps (demain, maintenant) : ils ancrent l'énoncé dans la situation d'énonciation." }
  ]);

  /* ─────────── Tle : les passions ─────────── */
  ajoute("tle-philo-passions", [
    { t: "Avec ton livret : deux problèmes, six auteurs, une synthèse", html:
      "<p>Ton livret de philosophie de Terminale (chapitre 16, « Passion et raison ») organise la leçon en deux problèmes. Pour chacun : une thèse, une antithèse, une synthèse, des auteurs clés et des exemples tirés de la vie.</p>" +
      "<div class='def'><b>Concepts clés</b><strong>Passion</strong> : penchant très fort et durable qui domine la personne. <strong>Émotion</strong> : réaction brève (peur, colère). <strong>Raison</strong> : faculté de juger et de se maîtriser.</div>" +
      "<div class='tab-scroll'><table><thead><tr><th></th><th>Problème 1 : la valeur des passions</th><th>Problème 2 : passion et raison</th></tr></thead><tbody>" +
      "<tr><th>Thèse</th><td>Valeur positive. Hegel : « Rien de grand ne s'est accompli dans le monde sans passion. » Diderot : seules les grandes passions élèvent l'âme aux grandes choses.</td><td>Opposition. Platon : la raison dirige les passions comme un cavalier son cheval. Épictète : « Ce ne sont pas les choses qui troublent les hommes, mais les jugements qu'ils portent sur elles. »</td></tr>" +
      "<tr><th>Antithèse</th><td>Valeur négative. Spinoza : l'homme dominé par ses passions vit dans la « servitude ». Kant : les passions sont des « cancers » pour la raison.</td><td>Complémentarité. Hume : « La raison est, et ne doit être, que l'esclave des passions. » Spinoza : une passion n'est vaincue que par une passion plus forte.</td></tr>" +
      "<tr><th>Synthèse</th><td>Aristote : la vertu est un « juste milieu » (le courage, entre la peur et la témérité). Descartes : éviter les excès et les mauvais usages des passions.</td><td>Descartes : la volonté éclairée par la raison maîtrise les passions sans les supprimer. Hegel : la raison se sert des passions pour réaliser de grandes choses.</td></tr></tbody></table></div>" +
      exos([
        ["Distingue passion et émotion à l'aide d'un exemple.", "L'émotion est une réaction brève (la colère d'un instant après une mauvaise note) ; la passion est un penchant fort et durable qui domine la personne (la jalousie qui s'installe, la passion du jeu d'argent). Kant juge la passion plus grave : l'émotion passe, la passion ferme durablement l'esprit à la raison."],
        ["Explique l'image du cavalier chez Platon, puis montre sa limite.", "La raison doit tenir les rênes des passions comme le cavalier tient son cheval : si elle les lâche, l'homme part dans tous les sens. Limite : sans aucune passion, l'homme n'agirait presque jamais ; le cheval est aussi ce qui fait avancer."],
        ["Un élève veut regarder un match la veille de son examen. Montre, avec Spinoza, comment il peut s'en sortir.", "Pour Spinoza, une passion ne peut être vaincue que par une passion plus forte : si l'envie de réussir l'examen devient plus forte que l'envie de regarder le match, l'élève révise ; la raison l'aide à comprendre ce qui est vraiment bon pour lui."],
        ["Quelle est la conclusion commune aux deux problèmes ?", "Les passions ne sont ni bonnes ni mauvaises par nature : leur valeur dépend de l'usage qu'on en fait. Sans la raison, la passion est aveugle ; sans la passion, la raison manque de force."]
      ]) + source("livret de philosophie, Terminale A4, chapitre 16 « Passion et raison » (leçons 15 et 16 de la progression)."),
      retenir: "Problème 1 : valeur des passions (Hegel, Diderot / Spinoza, Kant / Aristote, Descartes) ; problème 2 : passion et raison (Platon, Épictète / Hume, Spinoza / Descartes, Hegel)." },
    { fin: true, t: "Entraînement au format de l'examen", html:
      "<div class='integ'><h3>Dissertation : je prépare mon sujet</h3><p><strong>Sujet</strong> : Une existence sans passions mérite-t-elle d'être vécue ? (sujet-question)</p>" +
      exos([
        ["La thèse du sujet est : a) convaincre, c'est vaincre ; b) une vie sans passions est la vie sage et libre, sans trouble ni esclavage (stoïciens, Kant) ; c) le vrai est l'accord avec le réel.", "b) Une vie sans passions est la vie sage et libre (stoïciens, Kant)."],
        ["L'antithèse est : a) une vie sans passions est la vie sage et libre ; b) une vie sans passions est terne et vide : les passions donnent sens et énergie (Hegel, Vauvenargues) ; c) convaincre, c'est éclairer l'autre.", "b) Une vie sans passions est terne et vide : les passions donnent sens et énergie (Hegel, Vauvenargues)."],
        ["Le problème philosophique est : a) la valeur de l'argumentation ; b) la valeur des passions : sont-elles un obstacle à la raison ou une force qu'il faut éduquer ? c) la nature de la vérité.", "b) La valeur des passions."],
        ["La problématique est : a) la valeur de la vie tient-elle à l'absence de passions ou à leur intensité ? b) une existence sans passions mérite-t-elle d'être vécue, voilà tout ; c) l'argumentation est-elle un combat ?", "a) La valeur de la vie tient-elle à l'absence de passions ou à leur intensité ? (La réponse b ne fait que répéter le sujet.)"],
        ["Rédige l'introduction en partant de la polémique, avec les deux citations du livret : Hegel (opposée à la thèse, en premier), puis Kant (en faveur de la thèse).", "Exemple : Hegel soutient que « rien de grand ne s'est accompli dans le monde sans passion ». Au contraire, Kant voit dans les passions des « cancers » pour la raison pure pratique. Ce débat nous conduit à nous demander si une existence sans passions mérite d'être vécue. Il s'agit du problème de la valeur des passions : sont-elles un obstacle à la raison ou une force qu'il faut éduquer ? La valeur d'une vie tient-elle à l'absence de passions ou à leur intensité ?"],
        ["Propose une conclusion personnelle et contextualisée.", "Exemple : une vie sans passions serait sans trouble mais aussi sans élan ; une vie livrée aux passions serait sans liberté. Ce qui mérite d'être vécu, c'est une existence passionnée et maîtrisée. Chez nous, il importe d'orienter l'enthousiasme de la jeunesse vers l'étude, le sport, la musique ou l'entrepreneuriat, en se défiant de la passion de l'argent facile."]
      ]) + "</div>",
      retenir: "Préparer une dissertation : thèse, antithèse, problème, problématique ; introduction partie de la polémique (citation opposée d'abord)." }
  ]);

  /* ─────────── Tle : la liberté ─────────── */
  ajoute("tle-philo-liberte", [
    { fin: true, t: "Entraînement au format de l'examen", html:
      "<p>Ton livret de philosophie de Terminale (troisième partie, « La dissertation ») enseigne à préparer un sujet en quatre décisions — thèse, antithèse, problème, problématique — puis à rédiger une introduction qui part de la polémique et une conclusion personnelle et contextualisée. Applique cette méthode à un sujet de la leçon.</p>" +
      "<div class='integ'><h3>Dissertation : je prépare mon sujet</h3><p><strong>Sujet</strong> : Peut-on être responsable sans être libre ? (sujet-question)</p>" +
      exos([
        ["Quelle est la thèse du sujet ?", "On peut être tenu pour responsable sans être pleinement libre : le droit impute des fautes et des dommages à des personnes contraintes par leurs déterminismes (sociaux, psychologiques), et Spinoza juge le libre arbitre illusoire — nous ignorons les causes qui nous déterminent."],
        ["Quelle est l'antithèse ?", "Il n'y a pas de responsabilité sans liberté : on ne peut répondre que de ce que l'on a choisi (Kant : l'imputation suppose la liberté ; Sartre : « l'homme est condamné à être libre », donc responsable de ce qu'il fait)."],
        ["Formule le problème philosophique.", "Le problème est le rapport entre la liberté et la responsabilité : la responsabilité suppose-t-elle nécessairement la liberté, ou peut-elle exister malgré les déterminismes ?"],
        ["Formule la problématique (sans répéter le sujet).", "La responsabilité est-elle la conséquence d'un libre choix ou une exigence sociale qui s'impose même à l'homme déterminé ?"],
        ["Rédige l'introduction en partant de la polémique.", "Exemple : Pour Sartre, « l'homme est condamné à être libre » : il est donc responsable de tout ce qu'il fait. Au contraire, Spinoza affirme que les hommes se croient libres parce qu'ils ignorent les causes qui les déterminent. Ce débat nous conduit à nous demander si l'on peut être responsable sans être libre. Il s'agit du rapport entre liberté et responsabilité : la responsabilité est-elle la conséquence d'un libre choix ou une exigence sociale qui s'impose même à l'homme déterminé ?"],
        ["Propose une synthèse et une conclusion contextualisée.", "Synthèse : la liberté n'est pas donnée d'avance, elle se conquiert ; être responsable, c'est aussi assumer ses actes pour devenir plus libre — connaître ses déterminismes permet de s'en affranchir. Conclusion : au Cameroun, la responsabilité de l'élève, du citoyen ou du dirigeant ne se réduit pas à la peur de la sanction : elle suppose une liberté éduquée par l'école et la réflexion."]
      ]) + "</div>" + source("méthode de la dissertation du livret de philosophie, Terminale A4 (troisième partie) ; sujet préparé sur le modèle des fiches « Je prépare mon sujet » du livret."),
      retenir: "Préparer un sujet : thèse, antithèse, problème, problématique ; introduction partie de la polémique ; conclusion personnelle et contextualisée." }
  ]);

  /* ─────────── 2nde A : définitions de la philosophie ─────────── */
  ajoute("2nde-a-philo-definitions", [
    { t: "Avec ton livret : les cinq exercices de la vérification des ressources", html:
      "<p>Ton livret de philosophie (Première A4) entraîne à la vérification des ressources avec cinq types d'exercices : définitions et citations, textes à compléter, relier, classer ou identifier, vrai ou faux. Les voici appliqués à la définition de la philosophie.</p>" +
      exos([
        ["<strong>Définitions et citations.</strong> Définis « philosophie » à partir de son étymologie, puis explique la citation de Kant : « On n'apprend pas la philosophie, on apprend à philosopher. »", "Philosophie vient du grec <em>philein</em> (aimer) et <em>sophia</em> (la sagesse, le savoir) : l'amour de la sagesse. Kant veut dire que la philosophie n'est pas un savoir tout fait à mémoriser, mais une activité : apprendre à réfléchir par soi-même, avec méthode."],
        ["<strong>Texte à compléter.</strong> « Pythagore refusait le titre de … (sage) et se disait seulement … (ami de la sagesse). Socrate affirmait : « Je sais que je ne … rien. » »", "Pythagore refusait le titre de sage (sophos) et se disait seulement philosophe, ami de la sagesse. Socrate affirmait : « Je sais que je ne sais rien. »"],
        ["<strong>Relier.</strong> Associe chaque auteur à son idée : Socrate • Kant • Njoh-Mouelle — a) apprendre à philosopher ; b) savoir qu'on ne sait rien ; c) la philosophie, réflexion critique qui libère l'homme africain de la médiocrité.", "Socrate → b ; Kant → a ; Njoh-Mouelle → c."],
        ["<strong>Classer.</strong> Opinion ou réflexion philosophique ? 1) « Les riches sont toujours malhonnêtes. » 2) « Qu'est-ce qui rend un pouvoir légitime ? » 3) « Tout le monde sait que l'argent fait le bonheur. »", "1) opinion (généralisation sans examen) ; 2) réflexion philosophique (question qui interroge les fondements) ; 3) opinion (préjugé présenté comme évident)."],
        ["<strong>Vrai ou faux.</strong> a) Philosopher, c'est donner son avis sur tout. b) Le doute peut être une méthode. c) La philosophie n'existe pas en Afrique.", "a) Faux : philosopher, c'est examiner ses opinions avec raison. b) Vrai : Descartes fait du doute méthodique le point de départ de la connaissance. c) Faux : Marcien Towa et Ebénézer Njoh-Mouelle, notamment, ont développé une philosophie africaine critique."]
      ]) + source("types d'exercices de la « vérification des ressources » du livret de philosophie, Première A4."),
      retenir: "Vérification des ressources : définir, compléter, relier, classer, juger vrai ou faux — toujours en justifiant." }
  ]);
})();
