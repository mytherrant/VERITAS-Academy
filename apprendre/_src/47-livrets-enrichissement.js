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
  /* (leçon intermédiaire : source privée) */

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
  /* (leçon intermédiaire : source privée) */

  /* ─────────── 2nde A : l'énonciation ─────────── */
  /* (leçon intermédiaire : source privée) */

  /* ─────────── Tle : les passions ─────────── */
  ajoute("tle-philo-passions", [
    { t: "Avec ton livret : deux problèmes, six auteurs, une synthèse", html:
      "<p>Ton livret de philosophie de Terminale (chapitre 16, « Passion et raison ») organise la leçon en deux problèmes. Pour chacun : une thèse, une antithèse, une synthèse, des auteurs clés et des exemples tirés de la vie.</p>" +
      "<div class='def'><b>Concepts clés</b><strong>Passion</strong> : penchant très fort et durable qui domine la personne. <strong>Émotion</strong> : réaction brève (peur, colère). <strong>Raison</strong> : faculté de juger et de se maîtriser.</div>" +
      "<div class='tab-scroll'><table><thead><tr><th></th><th>Problème 1 : la valeur des passions</th><th>Problème 2 : passion et raison</th></tr></thead><tbody>" +
      "<tr><th>Thèse</th><td>Valeur positive. Hegel : « Rien de grand ne s'est accompli dans le monde sans passion. » Diderot : seules les grandes passions élèvent l'âme aux grandes choses.</td><td>Opposition. Platon : la raison dirige les passions comme un cocher son attelage. Épictète : « Ce ne sont pas les choses qui troublent les hommes, mais les jugements qu'ils portent sur elles. »</td></tr>" +
      "<tr><th>Antithèse</th><td>Valeur négative. Spinoza : l'homme dominé par ses passions vit dans la « servitude ». Kant : les passions sont des « cancers » pour la raison.</td><td>Complémentarité. Hume : « La raison est, et ne doit être, que l'esclave des passions. » Spinoza : une passion n'est vaincue que par une passion plus forte.</td></tr>" +
      "<tr><th>Synthèse</th><td>Aristote : la vertu est un « juste milieu » (le courage, entre la peur et la témérité). Descartes : éviter les excès et les mauvais usages des passions.</td><td>Descartes : la volonté éclairée par la raison maîtrise les passions sans les supprimer. Hegel : la raison se sert des passions pour réaliser de grandes choses.</td></tr></tbody></table></div>" +
      exos([
        ["Distingue passion et émotion à l'aide d'un exemple.", "L'émotion est une réaction brève (la colère d'un instant après une mauvaise note) ; la passion est un penchant fort et durable qui domine la personne (la jalousie qui s'installe, la passion du jeu d'argent). Kant juge la passion plus grave : l'émotion passe, la passion ferme durablement l'esprit à la raison."],
        ["Explique l'image du cocher chez Platon, puis montre sa limite.", "La raison doit tenir les rênes des passions comme le cocher tient son attelage : si elle les lâche, l'homme part dans tous les sens. Limite : sans aucune passion, l'homme n'agirait presque jamais ; ce sont aussi les chevaux qui font avancer le char."],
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
  /* (leçon intermédiaire : source privée) */
})();
