/* Leçons rédigées VÉRITAS — latin, grec, sciences (séries A), EPS, arts, travail manuel, ESF. */
/* (leçon intermédiaire : source privée) */

/* (leçon intermédiaire : source privée) */

/* (leçon intermédiaire : source privée) */

VRT_L("3e-gr-esope-homere", {
  c: "3e", m: "grec", cle: "Esope, Homère et leurs genres littéraires", titre: "Ésope, Homère et leurs genres littéraires", duree: 15,
  accroche: "L'épopée des héros, la fable des animaux : deux trésors grecs.",
  intro: "Deux auteurs grecs ont traversé les siècles : Homère, le poète des héros, et Ésope, le conteur des animaux. Ils ont fondé deux genres encore vivants : l'épopée et la fable.",
  objectifs: ["présenter Homère et Ésope", "caractériser l'épopée et la fable", "mesurer leur influence"],
  parties: [
    { t: "Homère et l'épopée", html:
      "<p>Selon la tradition, <strong>Homère</strong> est un poète aveugle du VIIIᵉ siècle avant J.-C. On lui attribue deux grandes épopées :</p><ul><li>l'<strong>Iliade</strong> : un épisode de la guerre de Troie, autour de la colère d'Achille ;</li><li>l'<strong>Odyssée</strong> : le long retour d'Ulysse vers son île d'Ithaque.</li></ul><div class='def'><b>Définition</b>L'épopée est un long poème qui raconte les exploits de héros, souvent avec l'intervention des dieux. Elle était récitée par des aèdes.</div>",
      retenir: "Homère : Iliade et Odyssée, modèles de l'épopée." },
    { t: "Ésope et la fable", html:
      "<p><strong>Ésope</strong> (VIᵉ siècle avant J.-C.) est, selon la tradition, un esclave devenu célèbre pour ses <strong>fables</strong> : de courts récits, souvent avec des animaux, qui se terminent par une <strong>morale</strong>.</p><div class='savais'><b>Le savais-tu ?</b>Au XVIIᵉ siècle, le Français Jean de La Fontaine a repris et réécrit en vers de nombreuses fables d'Ésope.</div>",
      illus: { legende: "Deux genres, deux formes.", svg:
      "<svg viewBox='0 0 460 170' role='img' aria-label='Comparaison épopée et fable'><rect x='10' y='14' width='210' height='142' rx='16' fill='#E4E9F2' stroke='#071A45' stroke-width='2'/><text x='115' y='42' text-anchor='middle' font-size='16' font-weight='700' fill='#0C2A6A'>ÉPOPÉE · Homère</text><g font-size='12' fill='#142554'><text x='26' y='70'>• long poème</text><text x='26' y='92'>• héros, dieux, combats</text><text x='26' y='114'>• récité par l'aède</text><text x='26' y='136'>• Iliade, Odyssée</text></g><rect x='240' y='14' width='210' height='142' rx='16' fill='#FFF6DA' stroke='#6B4E00' stroke-width='2'/><text x='345' y='42' text-anchor='middle' font-size='16' font-weight='700' fill='#6B4E00'>FABLE · Ésope</text><g font-size='12' fill='#142554'><text x='256' y='70'>• récit court</text><text x='256' y='92'>• animaux qui parlent</text><text x='256' y='114'>• une morale</text><text x='256' y='136'>• reprise par La Fontaine</text></g></svg>" },
      retenir: "Fable = récit court + morale." },
    { t: "Leur héritage", html:
      "<p>Des expressions viennent d'eux : « une odyssée » (un long voyage plein d'aventures), « le talon d'Achille » (le point faible). Les conteurs africains utilisent aussi des animaux pour transmettre une leçon de vie : la fable est un genre universel.</p>",
      retenir: "Épopée et fable vivent encore dans nos expressions et nos contes." }
  ],
  revision: ["Homère (VIIIᵉ s. av. J.-C.) : Iliade, Odyssée.", "Épopée : long poème héroïque.", "Ésope (VIᵉ s. av. J.-C.) : fables avec morale.", "La Fontaine a repris Ésope.", "Expressions : une odyssée, le talon d'Achille."],
  exo: "<p>Invente une courte fable (dix lignes) avec deux animaux de chez nous et termine-la par une morale.</p>",
  quiz: [
    { q: "Qui est le héros de l'Odyssée ?", r: ["Achille", "Ulysse", "Hector"], b: 1, e: "Son retour vers Ithaque." },
    { q: "Une fable se termine par…", r: ["une morale", "une bataille", "un chant"], b: 0, e: "C'est la leçon à retenir." },
    { q: "« Le talon d'Achille » désigne…", r: ["une force", "un point faible", "une chaussure"], b: 1, e: "Le seul endroit où Achille était vulnérable." }
  ]
});

VRT_L("tle-sc-microscopie", {
  c: "Tle A", m: "sciences", cle: "Cellule en microscopie optique", titre: "La cellule en microscopie optique", duree: 20,
  accroche: "Un oignon, une goutte d'eau, un microscope : la vie apparaît en petites cases.",
  intro: "Tous les êtres vivants sont faits de cellules. Au microscope optique, un simple épiderme d'oignon révèle des centaines de petites « cases » : ce sont des cellules.",
  objectifs: ["énoncer la théorie cellulaire", "calculer un grossissement", "comparer cellule animale et cellule végétale"],
  parties: [
    { t: "La cellule, unité du vivant", html:
      "<div class='def'><b>Théorie cellulaire</b>Tout être vivant est formé d'une ou de plusieurs cellules ; la cellule est l'unité de structure et de fonctionnement du vivant ; toute cellule provient d'une autre cellule.</div><p>Elle a été formulée au XIXᵉ siècle (Schleiden, Schwann, puis Virchow), grâce aux progrès du microscope.</p>",
      retenir: "Pas de vie sans cellule." },
    { t: "Utiliser le microscope optique", html:
      "<p class='formule'>grossissement = grossissement de l'objectif × grossissement de l'oculaire</p><div class='ex'><b>Exemple</b>Objectif ×40 et oculaire ×10 : grossissement total ×400.</div><ol><li>Poser la lame sur la platine, objectif le plus faible.</li><li>Mettre au point avec la vis macrométrique, puis micrométrique.</li><li>Passer ensuite aux objectifs plus forts.</li></ol>",
      retenir: "Toujours commencer par le plus faible grossissement." },
    { t: "Cellule animale, cellule végétale", html:
      "<p>Les deux possèdent une <strong>membrane plasmique</strong>, un <strong>cytoplasme</strong> et un <strong>noyau</strong>. La cellule végétale a en plus une <strong>paroi</strong> rigide, une grande <strong>vacuole</strong> et souvent des <strong>chloroplastes</strong>.</p>",
      illus: { legende: "Cellule animale (à gauche) et cellule végétale (à droite).", svg:
      "<svg viewBox='0 0 460 200' role='img' aria-label='Cellule animale et cellule végétale'><ellipse cx='110' cy='100' rx='90' ry='70' fill='#E0F5E5' stroke='#00520B' stroke-width='2.5'/><circle cx='125' cy='95' r='24' fill='#7FCB8C' stroke='#00520B' stroke-width='2'/><circle cx='130' cy='92' r='6' fill='#00520B'/><g font-size='11' fill='#142554'><text x='30' y='190'>membrane · cytoplasme · noyau</text></g><rect x='250' y='30' width='190' height='140' rx='8' fill='#C9E7CF' stroke='#00520B' stroke-width='5'/><rect x='258' y='38' width='174' height='124' rx='5' fill='#E0F5E5' stroke='#00520B' stroke-width='1.5'/><rect x='290' y='52' width='120' height='90' rx='30' fill='#DBE8FE' stroke='#1E499B' stroke-width='1.5'/><circle cx='272' cy='60' r='12' fill='#7FCB8C' stroke='#00520B' stroke-width='1.5'/><g fill='#007E11'><ellipse cx='275' cy='130' rx='9' ry='5'/><ellipse cx='420' cy='60' rx='9' ry='5'/><ellipse cx='418' cy='140' rx='9' ry='5'/></g><g font-size='11' fill='#142554'><text x='318' y='100'>vacuole</text><text x='252' y='190'>+ paroi, vacuole, chloroplastes</text></g></svg>" },
      retenir: "Végétale = animale + paroi + vacuole + chloroplastes." }
  ],
  revision: ["Théorie cellulaire : la cellule est l'unité du vivant.", "Grossissement = objectif × oculaire.", "Commencer au plus faible grossissement.", "Membrane, cytoplasme, noyau : communs.", "Paroi, vacuole, chloroplastes : végétale."],
  exo: "<p>Un élève observe avec un objectif ×10 et un oculaire ×15. Quel est le grossissement ? <em>(×150)</em></p>",
  quiz: [
    { q: "Objectif ×40, oculaire ×10 : grossissement ?", r: ["×50", "×400", "×4"], b: 1, e: "On multiplie." },
    { q: "Quel élément est propre à la cellule végétale ?", r: ["Le noyau", "La paroi", "La membrane"], b: 1, e: "Elle donne sa rigidité à la cellule." },
    { q: "Toute cellule provient…", r: ["de la matière inerte", "d'une autre cellule", "de l'eau"], b: 1, e: "Troisième principe de la théorie cellulaire." }
  ]
});

VRT_L("tle-sc-organites", {
  c: "Tle A", m: "sciences", cle: "Organisation de la cellule en microscopie électronique", titre: "La cellule en microscopie électronique : les organites", duree: 20,
  accroche: "Mille fois plus près : la cellule devient une usine.",
  intro: "Le microscope électronique grossit des centaines de milliers de fois. Il révèle, dans la cellule, de petites structures spécialisées : les organites.",
  objectifs: ["citer les principaux organites", "associer chaque organite à son rôle", "comparer les deux microscopes"],
  parties: [
    { t: "Pourquoi le microscope électronique ?", html:
      "<p>Le microscope optique utilise la lumière et ne distingue pas des détails plus petits qu'environ 0,2 micromètre. Le microscope électronique utilise un faisceau d'électrons : il montre l'<strong>ultrastructure</strong> de la cellule.</p>",
      retenir: "Électrons au lieu de lumière : bien plus de détails." },
    { t: "Les organites et leurs rôles", html:
      "<ul><li><strong>Noyau</strong> (enveloppe percée de pores, nucléole) : contient l'ADN, dirige la cellule.</li><li><strong>Mitochondrie</strong> : respiration cellulaire, produit l'énergie.</li><li><strong>Chloroplaste</strong> (végétaux) : photosynthèse.</li><li><strong>Ribosomes</strong> : fabriquent les protéines.</li><li><strong>Réticulum endoplasmique</strong> : synthèse et transport de molécules.</li><li><strong>Appareil de Golgi</strong> : modifie, emballe et expédie les protéines.</li><li><strong>Lysosomes</strong> : digestion intracellulaire.</li></ul>",
      retenir: "Chaque organite a un métier : la cellule est une usine organisée." },
    { t: "Une cellule, deux regards", html:
      "<div class='tab-scroll'><table><thead><tr><th></th><th>Optique</th><th>Électronique</th></tr></thead><tbody><tr><th>Rayonnement</th><td>lumière</td><td>électrons</td></tr><tr><th>Grossissement</th><td>jusqu'à environ ×1 500</td><td>plusieurs centaines de milliers</td></tr><tr><th>Échantillon</th><td>peut être vivant</td><td>préparé, mort</td></tr></tbody></table></div>",
      retenir: "L'optique montre la cellule ; l'électronique montre ses organites." }
  ],
  revision: ["Microscope électronique : faisceau d'électrons, ultrastructure.", "Noyau : ADN, direction.", "Mitochondrie : énergie ; chloroplaste : photosynthèse.", "Ribosomes : protéines ; Golgi : emballage ; lysosomes : digestion."],
  exo: "<p>Compare la cellule à une usine : associe chaque organite à un service (direction, centrale électrique, atelier, expédition…).</p>",
  quiz: [
    { q: "Quel organite produit l'énergie ?", r: ["La mitochondrie", "Le lysosome", "La vacuole"], b: 0, e: "Siège de la respiration cellulaire." },
    { q: "Les protéines sont fabriquées par…", r: ["les ribosomes", "la paroi", "les pores"], b: 0, e: "Sur le réticulum ou libres dans le cytoplasme." },
    { q: "Le microscope électronique utilise…", r: ["la lumière", "des électrons", "des ultrasons"], b: 1, e: "D'où son pouvoir de séparation." }
  ]
});

/* (leçon intermédiaire : source privée) */

/* (leçon intermédiaire : source privée) */

/* (leçon intermédiaire : source privée) */

VRT_L("3e-arts-ombre", {
  c: "3e", m: "arts", cle: "L’ombre portée et l'ombre propre", titre: "L'ombre et la lumière : ombre propre et ombre portée", duree: 15,
  accroche: "Une source de lumière, un objet, deux ombres : dessine le volume.",
  intro: "Pour qu'un dessin donne l'impression du relief, il faut savoir où tombe la lumière et où naissent les ombres.",
  objectifs: ["distinguer ombre propre et ombre portée", "placer les ombres selon la source de lumière", "ombrer un volume simple"],
  parties: [
    { t: "Deux sortes d'ombres", html:
      "<div class='def'><b>Ombre propre</b>Partie de l'objet qui ne reçoit pas la lumière.</div><div class='def'><b>Ombre portée</b>Ombre que l'objet projette sur une surface (le sol, un mur), du côté opposé à la lumière.</div>",
      retenir: "Propre : SUR l'objet. Portée : À CÔTÉ de l'objet." },
    { t: "Lumière, pénombre, ombre", html:
      "<p>Sur une sphère éclairée, on distingue la <strong>zone éclairée</strong> (avec un point très clair, le <strong>reflet</strong>), une zone de <strong>pénombre</strong> qui passe progressivement au sombre, puis l'<strong>ombre propre</strong>. Plus la source est basse, plus l'ombre portée est longue.</p>",
      retenir: "Le passage de la lumière à l'ombre doit être progressif." },
    { t: "Ombrer au crayon", html:
      "<ol><li>Repère la source de lumière et dessine une flèche.</li><li>Trace la limite entre lumière et ombre propre.</li><li>Ombre par hachures ou estompe, du plus clair au plus foncé.</li><li>Dessine l'ombre portée, opposée à la lumière.</li></ol><div class='astuce'><b>Astuce</b>Un crayon tendre (2B, 4B) donne des noirs profonds ; un crayon dur (H) des gris légers.</div>",
      retenir: "Toujours partir de la position de la lumière." }
  ],
  revision: ["Ombre propre : sur l'objet.", "Ombre portée : projetée, à l'opposé de la lumière.", "Lumière → pénombre → ombre, de façon progressive.", "Source basse = ombre portée longue."],
  exo: "<p>Dessine un cube et une sphère éclairés par la gauche ; ombre-les au crayon.</p>",
  quiz: [
    { q: "L'ombre portée se trouve…", r: ["sur l'objet", "du côté opposé à la lumière, sur une surface", "toujours derrière le dessinateur"], b: 1, e: "C'est l'ombre projetée." },
    { q: "Si la lampe descend, l'ombre portée…", r: ["raccourcit", "s'allonge", "disparaît"], b: 1, e: "Comme les ombres du soir." },
    { q: "Pour des noirs profonds, on prend un crayon…", r: ["H", "4B", "HB"], b: 1, e: "B = tendre et foncé." }
  ]
});

/* (leçon intermédiaire : source privée) */

/* (leçon intermédiaire : source privée) */

VRT_L("1re-esf-notions", {
  c: "1re A", m: "esf", cle: "Notions sur l'économie sociale et familiale", titre: "Notions sur l'économie sociale et familiale", duree: 15,
  accroche: "Bien gérer le foyer : un savoir qui s'apprend.",
  intro: "Budget, alimentation, santé, logement, soin des enfants et des aînés : la vie d'un foyer demande des compétences. C'est l'objet de l'économie sociale et familiale.",
  objectifs: ["définir les mots économie, sociale et familiale", "décrire les domaines de l'ESF", "mesurer son impact sur la vie du foyer"],
  parties: [
    { t: "Trois mots", html:
      "<ul><li><strong>Économie</strong> : du grec <em>oikos</em> (maison) et <em>nomos</em> (règle) ; la bonne gestion des ressources.</li><li><strong>Sociale</strong> : qui concerne la vie en société et la solidarité.</li><li><strong>Familiale</strong> : qui concerne la famille et le foyer.</li></ul><div class='def'><b>Définition</b>L'économie sociale et familiale est la discipline qui apprend à gérer au mieux les ressources du foyer (argent, temps, énergie, aliments) pour le bien-être de chacun.</div>",
      retenir: "Économie = « règle de la maison »." },
    { t: "Ses domaines", html:
      "<ul><li><strong>Budget</strong> : prévoir recettes et dépenses, épargner.</li><li><strong>Alimentation</strong> : repas équilibrés, hygiène, conservation des aliments.</li><li><strong>Santé</strong> : puériculture, gérontologie, prévention.</li><li><strong>Habitat</strong> et <strong>vêtement</strong> : entretien, décoration, couture.</li></ul>",
      illus: { legende: "Le foyer au centre des domaines de l'ESF.", svg:
      "<svg viewBox='0 0 460 190' role='img' aria-label='Domaines de l économie sociale et familiale'><circle cx='230' cy='95' r='42' fill='#B03A6E'/><text x='230' y='92' text-anchor='middle' font-size='14' font-weight='700' fill='#fff'>LE</text><text x='230' y='110' text-anchor='middle' font-size='14' font-weight='700' fill='#fff'>FOYER</text><g stroke='#6E1F43' stroke-width='2'><path d='M200 70 L130 34M260 70 L330 34M200 120 L130 156M260 120 L330 156'/></g><g font-size='13' text-anchor='middle' fill='#142554'><rect x='50' y='14' width='130' height='36' rx='18' fill='#FBE4EE'/><text x='115' y='37'>budget</text><rect x='280' y='14' width='130' height='36' rx='18' fill='#FBE4EE'/><text x='345' y='37'>alimentation</text><rect x='50' y='140' width='130' height='36' rx='18' fill='#FBE4EE'/><text x='115' y='163'>santé, enfants, aînés</text><rect x='280' y='140' width='130' height='36' rx='18' fill='#FBE4EE'/><text x='345' y='163'>habitat, vêtement</text></g></svg>" },
      retenir: "Budget, alimentation, santé, habitat, vêtement." },
    { t: "Un impact concret", html:
      "<p>Un foyer bien géré dépense moins, mange mieux, tombe moins malade et peut épargner pour la scolarité des enfants. L'ESF prépare aussi à des métiers : conseiller en économie familiale, restauration, puériculture, couture.</p>",
      retenir: "L'ESF améliore la vie quotidienne et ouvre des métiers." }
  ],
  revision: ["oikos + nomos = règle de la maison.", "ESF : gérer les ressources du foyer pour le bien-être.", "Domaines : budget, alimentation, santé, habitat, vêtement.", "Débouchés professionnels."],
  exo: "<p>Établis le budget d'un repas familial pour six personnes avec les prix du marché de ton quartier.</p>",
  quiz: [
    { q: "« Oikos » signifie…", r: ["la maison", "l'argent", "le marché"], b: 0, e: "Économie = règle de la maison." },
    { q: "Lequel n'est pas un domaine de l'ESF ?", r: ["Budget", "Alimentation", "Astronomie"], b: 2, e: "L'ESF concerne la vie du foyer." },
    { q: "Épargner pour la scolarité relève…", r: ["du budget", "du vêtement", "de la décoration"], b: 0, e: "Prévoir recettes, dépenses et épargne." }
  ]
});

VRT_L("1re-esf-alarme", {
  c: "1re A", m: "esf", cle: "Les signes d'alarme", titre: "Les signes d'alarme chez le nourrisson", duree: 15,
  accroche: "Savoir reconnaître l'urgence peut sauver un bébé.",
  intro: "Un nourrisson ne peut pas dire qu'il va mal. Il faut savoir reconnaître un bébé bien portant… et les signes qui imposent d'aller au centre de santé sans attendre.",
  objectifs: ["décrire un bébé bien portant", "reconnaître les signes de danger", "réagir rapidement"],
  parties: [
    { t: "Un bébé bien portant", html:
      "<ul><li>Il tète ou boit bien et prend régulièrement du poids (courbe du carnet de santé).</li><li>Il est éveillé, réagit aux voix et aux sons.</li><li>Il respire calmement, sa peau est rose et chaude.</li><li>Ses selles et ses urines sont régulières.</li></ul>",
      retenir: "Bonne prise de poids, éveil, respiration calme." },
    { t: "Les signes de danger", html:
      "<div class='attention'><b>Consulter immédiatement si le bébé :</b>ne peut plus téter ni boire ; vomit tout ce qu'il prend ; a des convulsions ; est anormalement mou, somnolent ou difficile à réveiller ; respire très vite ou avec un creusement sous les côtes ; a une forte fièvre ou, au contraire, est froid ; a une diarrhée avec yeux enfoncés et pli de la peau qui reste.</div>",
      illus: { legende: "Repères rapides : signes rassurants et signes d'alarme.", svg:
      "<svg viewBox='0 0 460 180' role='img' aria-label='Signes rassurants et signes d alarme'><rect x='10' y='10' width='210' height='160' rx='16' fill='#E0F5E5' stroke='#00520B' stroke-width='2'/><circle cx='62' cy='33' r='9' fill='#007E11'/><path d='m57.5 33 3 3 5-5.5' fill='none' stroke='#fff' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'/><text x='122' y='38' text-anchor='middle' font-size='14' font-weight='600' fill='#00520B'>RASSURANT</text><g font-size='12' fill='#142554'><text x='26' y='66'>• tète bien</text><text x='26' y='90'>• prend du poids</text><text x='26' y='114'>• éveillé, réactif</text><text x='26' y='138'>• respiration calme</text></g><rect x='240' y='10' width='210' height='160' rx='16' fill='#FCEFEC' stroke='#B4321E' stroke-width='2'/><path d='M290 41 299 25l9 16z' fill='#B4321E'/><path d='M299 31v4M299 38v.4' stroke='#fff' stroke-width='2' stroke-linecap='round'/><text x='352' y='38' text-anchor='middle' font-size='14' font-weight='600' fill='#B4321E'>URGENCE</text><g font-size='12' fill='#142554'><text x='256' y='66'>• ne tète plus</text><text x='256' y='90'>• vomit tout</text><text x='256' y='114'>• convulsions</text><text x='256' y='138'>• mou, somnolent</text><text x='256' y='162'>• respire très vite</text></g></svg>" },
      retenir: "Un seul signe de danger suffit pour consulter d'urgence." },
    { t: "Que faire ?", html:
      "<ol><li>Aller sans attendre au centre de santé le plus proche, avec le carnet de santé.</li><li>Continuer à proposer le sein ou à faire boire pendant le trajet si l'enfant peut avaler.</li><li>Ne pas donner de médicament ni de décoction sans avis d'un agent de santé.</li></ol>",
      retenir: "Agir vite, avec le carnet de santé." }
  ],
  revision: ["Bébé bien portant : tète, grossit, éveillé, respire calmement.", "Danger : ne tète plus, vomit tout, convulsions, somnolence, respiration rapide, déshydratation.", "Consulter immédiatement, avec le carnet.", "Pas d'automédication."],
  exo: "<p>Réalise une affiche des signes d'alarme du nourrisson destinée aux jeunes parents de ton quartier.</p>",
  quiz: [
    { q: "Un nourrisson qui vomit tout ce qu'il prend…", r: ["peut attendre demain", "doit consulter d'urgence", "doit boire une décoction"], b: 1, e: "C'est un signe de danger." },
    { q: "Signe de bonne santé :", r: ["prise de poids régulière", "somnolence permanente", "respiration très rapide"], b: 0, e: "La courbe du carnet le montre." },
    { q: "Que prendre en allant au centre de santé ?", r: ["Le carnet de santé", "Rien", "Des médicaments achetés au marché"], b: 0, e: "Il contient l'historique de l'enfant." }
  ]
});
