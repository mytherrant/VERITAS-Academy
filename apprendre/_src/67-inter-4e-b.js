/* Leçons GRATUITES des classes intermédiaires — 4e, partie B (22/12/2026) : informatique, allemand, espagnol,
   italien, chinois, arabe, langues nationales. Les langues vivantes 2 commencent en 4e : leçons de débutant,
   expliquées en français, exemples dans la langue étudiée. Même gabarit que 65-inter-6e.js. */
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
      c: c, m: m, rang: rang, titre: titre, duree: o.duree || 20, accroche: o.acc, intro: o.intro, objectifs: o.obj,
      parties: o.p.map(function (p) { return { t: p[0], html: p[1], retenir: p[2] }; }),
      revision: o.rev, exo: o.exo,
      quiz: o.q.map(function (x, i) { var b = (i + rang) % 3, r = [x[2], x[3]]; r.splice(b, 0, x[1]); return { q: x[0], r: r, b: b, e: x[4] }; }),
      apc: { situation: o.sit, tache: o.tache }
    });
  }

  /* ═══════════ INFORMATIQUE ═══════════ */
  L("4e-info-composants-uc", "4e", "info", 5, "Les composants internes de l'unité centrale", {
    acc: "Ouvre le boîtier : carte mère, processeur, mémoire, disque, alimentation.",
    intro: "À l'intérieur de l'unité centrale se trouvent des composants électroniques qui travaillent ensemble. Les connaître aide à choisir un ordinateur et à comprendre une panne.",
    obj: ["nommer les composants internes de l'unité centrale", "indiquer le rôle de chacun", "lire une fiche technique simple"],
    sit: "Le technicien du cybercafé ouvre une unité centrale en panne devant toi. Il te demande de nommer ce que tu vois.",
    tache: "Nomme cinq composants internes et donne leur rôle.",
    p: [
      ["La carte mère", D("Carte mère", "Grande carte électronique sur laquelle se branchent tous les autres composants ; elle les relie entre eux par des circuits appelés <strong>bus</strong>.") +
        "<p>Elle porte des connecteurs : socket du processeur, emplacements de mémoire, ports d'extension, ports arrière (USB, réseau, son).</p>",
        "La carte mère relie tous les composants."],
      ["Les principaux composants", TB(["Composant", "Rôle"], [["Processeur (CPU)", "exécute les instructions et fait les calculs ; sa vitesse se mesure en gigahertz (GHz)"], ["Mémoire vive (RAM)", "garde les programmes et données en cours d'utilisation"], ["Disque dur (HDD) ou SSD", "stocke durablement le système, les logiciels et les fichiers"], ["Bloc d'alimentation", "transforme le courant du secteur pour alimenter les composants"], ["Carte graphique", "calcule l'image affichée à l'écran"], ["Ventilateurs, radiateur", "refroidissent le processeur et le boîtier"]]),
        "Processeur, RAM, disque, alimentation, carte graphique."],
      ["Lire une fiche technique", EX("« Processeur 2,4 GHz – 8 Go de RAM – SSD 256 Go » : le processeur fait 2,4 milliards de cycles par seconde ; la RAM peut contenir 8 gigaoctets ; le SSD stocke 256 gigaoctets.", "Fiche technique") +
        AT("On n'ouvre jamais une unité centrale branchée : danger électrique. Et on évite de toucher les composants avec des mains humides."),
        "On débranche avant d'ouvrir."]
    ],
    rev: ["Carte mère : relie les composants.", "Processeur : calcule (GHz).", "RAM : mémoire de travail.", "Disque dur ou SSD : stockage durable.", "Alimentation, carte graphique, ventilateurs."],
    exo: "<p>Sur la fiche « 3 GHz – 4 Go RAM – HDD 500 Go », indique le rôle de chaque caractéristique.</p>",
    q: [
      ["Le composant qui exécute les calculs est…", "le processeur", "le disque dur", "le ventilateur", "C'est le CPU."],
      ["La carte qui relie tous les composants est…", "la carte mère", "la carte graphique", "la carte mémoire", "Tous s'y branchent."],
      ["Les fichiers sont conservés durablement sur…", "le disque dur ou le SSD", "la RAM", "l'alimentation", "La RAM s'efface à l'extinction."],
      ["La vitesse d'un processeur s'exprime en…", "gigahertz", "gigaoctets", "volts", "Nombre de cycles par seconde."]
    ]
  });

  L("4e-info-interactions-uc", "4e", "info", 6, "Les interactions des composants internes de l'unité centrale", {
    acc: "Du clic au résultat à l'écran : qui parle à qui dans l'ordinateur ?",
    intro: "Les composants de l'unité centrale ne travaillent pas seuls : ils échangent sans cesse des données. Comprendre ces échanges explique pourquoi un ordinateur est lent ou rapide.",
    obj: ["décrire le chemin d'une information dans l'ordinateur", "expliquer le rôle des bus", "relier performances et composants"],
    sit: "En ouvrant un gros fichier, l'ordinateur de ton frère devient très lent. Il pense que « l'écran est trop vieux ».",
    tache: "Explique le chemin de l'information quand on ouvre un fichier et le composant qui ralentit probablement.",
    p: [
      ["Le cycle entrée – traitement – sortie", UL(["<strong>Entrée</strong> : tu double-cliques ; la souris envoie l'information à la carte mère.", "<strong>Chargement</strong> : le fichier est copié du disque vers la <strong>RAM</strong>.", "<strong>Traitement</strong> : le <strong>processeur</strong> lit les instructions en RAM et calcule.", "<strong>Sortie</strong> : la carte graphique envoie le résultat à l'écran."]),
        "Entrée → RAM → processeur → sortie."],
      ["Les bus et la mémoire cache", D("Bus", "Ensemble de circuits de la carte mère qui transportent les données entre les composants.") +
        "<p>La <strong>mémoire cache</strong>, très rapide et placée dans le processeur, garde les données les plus utilisées pour éviter d'attendre la RAM.</p>",
        "Les bus transportent, le cache accélère."],
      ["Pourquoi un ordinateur est lent", TB(["Cause", "Explication"], [["RAM insuffisante", "le système utilise le disque comme mémoire de secours, beaucoup plus lent"], ["Disque dur mécanique", "un SSD lit les données beaucoup plus vite"], ["Processeur peu puissant", "les calculs prennent plus de temps"], ["Surchauffe", "le processeur ralentit pour se protéger"]]) +
        AS("Fermer les programmes inutiles libère de la RAM."),
        "Lenteur : souvent la RAM ou le disque."]
    ],
    rev: ["Chemin : entrée → disque → RAM → processeur → carte graphique → écran.", "Bus : transportent les données.", "Cache : mémoire ultra-rapide du processeur.", "Lenteur : RAM insuffisante, disque lent, surchauffe."],
    exo: "<p>Range dans l'ordre : affichage, double-clic, calcul du processeur, chargement en RAM. <em>(double-clic, chargement en RAM, calcul, affichage)</em></p>",
    q: [
      ["Avant d'être traité, un fichier est copié…", "du disque vers la RAM", "de l'écran vers le disque", "de la RAM vers la souris", "Le processeur travaille sur la RAM."],
      ["Les données circulent entre les composants par…", "les bus", "le Wi-Fi", "les ventilateurs", "Circuits de la carte mère."],
      ["Une cause fréquente de lenteur :", "une RAM insuffisante", "un écran trop grand", "un clavier neuf", "Le système utilise alors le disque."],
      ["La mémoire cache se trouve…", "dans le processeur", "dans la souris", "sur l'écran", "Elle est très proche des calculs."]
    ]
  });

  L("4e-info-memoires", "4e", "info", 7, "Notions de base sur les mémoires", {
    acc: "RAM, ROM, disque : toutes les mémoires ne se ressemblent pas.",
    intro: "Une mémoire est un composant qui conserve des informations. On distingue les mémoires selon leur rôle, leur vitesse et leur capacité à garder les données quand l'ordinateur est éteint.",
    obj: ["définir une mémoire", "distinguer mémoire vive, mémoire morte et mémoire de masse", "utiliser les unités de capacité"],
    sit: "Ta cousine veut acheter un téléphone « 4 Go de RAM et 64 Go de stockage ». Elle croit que c'est la même chose.",
    tache: "Explique-lui la différence entre les deux chiffres.",
    p: [
      ["Les types de mémoires", TB(["Mémoire", "Rôle", "Garde les données éteint ?"], [["Mémoire vive (RAM)", "travail en cours", "non (volatile)"], ["Mémoire morte (ROM)", "programme de démarrage (BIOS, micrologiciel)", "oui"], ["Mémoire de masse", "stockage des fichiers : disque dur, SSD, clé USB, carte SD", "oui"], ["Mémoire cache", "données les plus utilisées par le processeur", "non"]]),
        "RAM volatile ; ROM et mémoire de masse permanentes."],
      ["Les unités de capacité", TB(["Unité", "Valeur"], [["bit", "0 ou 1, plus petite information"], ["octet", "8 bits (un caractère)"], ["kilooctet (Ko)", "environ 1 000 octets (1 024 en informatique)"], ["mégaoctet (Mo)", "environ 1 000 Ko"], ["gigaoctet (Go)", "environ 1 000 Mo"], ["téraoctet (To)", "environ 1 000 Go"]]) +
        EX("Une photo de téléphone : environ 3 Mo. Une clé de 16 Go peut contenir environ 5 000 photos de ce type."),
        "1 octet = 8 bits ; Ko, Mo, Go, To."],
      ["RAM ou stockage ?", "<p>Dans le téléphone de la situation : <strong>4 Go de RAM</strong> pour faire tourner les applications en même temps ; <strong>64 Go de stockage</strong> pour garder photos, vidéos et applications.</p>" +
        AT("Plus de stockage ne rend pas le téléphone plus rapide ; plus de RAM aide à utiliser plusieurs applications sans ralentir."),
        "RAM = vitesse de travail ; stockage = place pour les fichiers."]
    ],
    rev: ["Mémoire : conserve des informations.", "RAM volatile, ROM permanente, mémoire de masse permanente.", "1 octet = 8 bits ; Ko < Mo < Go < To.", "RAM pour travailler, stockage pour conserver."],
    exo: "<p>Combien de vidéos de 500 Mo peut-on mettre sur une clé de 8 Go (en prenant 1 Go = 1 000 Mo) ? <em>(16)</em></p>",
    q: [
      ["La mémoire qui s'efface à l'extinction est…", "la RAM", "la ROM", "le disque dur", "Elle est volatile."],
      ["Un octet vaut…", "8 bits", "10 bits", "1 000 bits", "C'est la définition."],
      ["Une clé USB est une mémoire…", "de masse", "vive", "cache", "Elle stocke des fichiers."],
      ["Le programme de démarrage est dans…", "la ROM", "la RAM", "la corbeille", "Il ne doit pas s'effacer."]
    ]
  });

  /* ═══════════ ALLEMAND ═══════════ */
  L("4e-de-saluer", "4e", "allemand", 1, "Saluer, dire son nom et demander celui de l'autre", {
    acc: "Guten Tag! Ich heiße Ngo Nyemb. Und du?",
    intro: "Pour ta première leçon d'allemand, tu apprends à saluer selon le moment de la journée, à dire ton nom et à demander celui de ton interlocuteur, en le tutoyant ou en le vouvoyant.",
    obj: ["saluer en allemand", "se présenter par son nom", "demander le nom de quelqu'un (du / Sie)"],
    sit: "Une assistante de langue allemande arrive dans ton collège. Elle entre en classe et dit « Guten Morgen! ».",
    tache: "Réponds-lui, présente-toi et demande-lui son nom poliment.",
    p: [
      ["Saluer", TB(["Allemand", "Français", "Quand ?"], [["Guten Morgen!", "Bonjour !", "le matin"], ["Guten Tag!", "Bonjour !", "dans la journée"], ["Guten Abend!", "Bonsoir !", "le soir"], ["Hallo!", "Salut !", "entre amis"], ["Gute Nacht!", "Bonne nuit !", "au coucher"]]),
        "Guten Morgen le matin, Guten Tag la journée, Guten Abend le soir."],
      ["Dire son nom", UL(["<em>Ich heiße Ekane.</em> — Je m'appelle Ekane.", "<em>Mein Name ist Ekane.</em> — Mon nom est Ekane.", "<em>Ich bin Ekane.</em> — Je suis Ekane."]) +
        AS("Le <strong>ß</strong> (eszett) se prononce comme un « ss » : <em>heißen</em> = « haïssen »."),
        "Ich heiße… = je m'appelle…"],
      ["Demander le nom : du ou Sie ?", TB(["Tutoiement (du)", "Vouvoiement (Sie)"], [["Wie heißt du?", "Wie heißen Sie?"], ["Wie ist dein Name?", "Wie ist Ihr Name?"]]) +
        EX("<em>— Guten Morgen! Ich heiße Frau Schmidt. Wie heißt du?<br>— Guten Morgen, Frau Schmidt! Ich heiße Biloa.</em>") +
        AT("On vouvoie (Sie, avec majuscule) un adulte qu'on ne connaît pas ; on tutoie (du) un camarade."),
        "du pour un camarade, Sie pour un adulte."]
    ],
    rev: ["Guten Morgen / Tag / Abend ; Hallo entre amis.", "Ich heiße… / Mein Name ist…", "Wie heißt du? (tu) — Wie heißen Sie? (vous).", "Sie s'écrit avec une majuscule."],
    exo: "<p>Écris un mini-dialogue de quatre répliques entre toi et ton professeur d'allemand, le matin.</p>",
    q: [
      ["Le soir, on salue par…", "Guten Abend!", "Guten Morgen!", "Gute Nacht!", "Abend = soir."],
      ["« Je m'appelle Paul » se dit…", "Ich heiße Paul.", "Ich habe Paul.", "Du heißt Paul.", "heißen = s'appeler."],
      ["Pour demander son nom à un adulte inconnu :", "Wie heißen Sie?", "Wie heißt du?", "Hallo, wer bist du?", "On le vouvoie."],
      ["Le ß se prononce…", "comme « ss »", "comme « b »", "comme « z »", "C'est le s dur."]
    ]
  });

  L("4e-de-epeler", "4e", "allemand", 3, "Épeler un mot, un nom et son nom", {
    acc: "A, Be, Tse, De… et Ä, Ö, Ü, ß !",
    intro: "Pour donner son nom au téléphone ou à l'administration, il faut savoir l'épeler. L'alphabet allemand a les mêmes lettres que le français, mais certaines se prononcent différemment, et il y a quatre lettres en plus.",
    obj: ["prononcer les lettres de l'alphabet allemand", "épeler son nom", "demander comment s'écrit un mot"],
    sit: "Au téléphone avec une école allemande, la secrétaire te demande : « Wie schreibt man Ihren Namen? »",
    tache: "Épelle ton nom et ton prénom en allemand.",
    p: [
      ["L'alphabet", TB(["Lettre", "Prononciation", "Lettre", "Prononciation"], [["A", "a", "N", "ènn"], ["B", "bé", "O", "o"], ["C", "tsé", "P", "pé"], ["D", "dé", "Q", "kou"], ["E", "é", "R", "èr"], ["F", "èf", "S", "èss"], ["G", "gué", "T", "té"], ["H", "ha", "U", "ou"], ["I", "i", "V", "faou"], ["J", "yott", "W", "vé"], ["K", "ka", "X", "iks"], ["L", "èl", "Y", "upsilonn"], ["M", "èm", "Z", "tsètt"]]),
        "Attention : J = yott, V = faou, W = vé, Z = tsètt."],
      ["Les lettres en plus", UL(["<strong>Ä</strong> (a Umlaut) : proche de « è » — <em>Mädchen</em> ;", "<strong>Ö</strong> (o Umlaut) : proche de « eu » — <em>schön</em> ;", "<strong>Ü</strong> (u Umlaut) : proche de « u » français — <em>Tür</em> ;", "<strong>ß</strong> (eszett) : « ss » — <em>Straße</em>."]),
        "Les trémas (Umlaut) changent le son."],
      ["Demander et épeler", UL(["<em>Wie schreibt man das?</em> — Comment ça s'écrit ?", "<em>Wie buchstabiert man das?</em> — Comment épelle-t-on ça ?", "<em>Kannst du das bitte buchstabieren?</em> — Peux-tu épeler, s'il te plaît ?"]) +
        EX("<em>Mein Name ist Owona: O – Vé – O – Ènn – A.</em>") +
        AS("Pour une lettre double, on dit « Doppel- » : Anna = A, Doppel-ènn, A."),
        "Wie schreibt man das?"]
    ],
    rev: ["26 lettres + Ä, Ö, Ü, ß.", "J = yott, V = faou, W = vé, Z = tsètt.", "Wie schreibt man das? / buchstabieren = épeler.", "Lettre double : Doppel-."],
    exo: "<p>Épelle en allemand : Yaoundé, Wouri, ton prénom. Écris la prononciation de chaque lettre.</p>",
    q: [
      ["La lettre W se prononce…", "vé", "double-vé", "faou", "W = vé en allemand."],
      ["La lettre V se prononce…", "faou", "vé", "vou", "Comme dans Vater."],
      ["« Wie schreibt man das? » signifie…", "Comment ça s'écrit ?", "Comment tu t'appelles ?", "Où habites-tu ?", "schreiben = écrire."],
      ["Le ß se trouve dans le mot…", "Straße", "Mädchen", "Tür", "Straße = rue."]
    ]
  });

  L("4e-de-present", "4e", "allemand", 6, "Conjuguer des verbes au présent", {
    acc: "Ich spiele, du spielst, er spielt : la terminaison change avec la personne.",
    intro: "En allemand, le verbe au présent se forme à partir du radical (l'infinitif sans -en) auquel on ajoute une terminaison qui dépend de la personne. Les verbes sein (être) et haben (avoir) sont irréguliers.",
    obj: ["conjuguer un verbe régulier au présent", "conjuguer sein et haben", "placer le verbe en 2e position"],
    sit: "Ton correspondant allemand t'écrit : « Ich wohne in Berlin und spiele Fußball. » Tu veux lui répondre sur le même modèle.",
    tache: "Écris quatre phrases sur toi et ta famille en conjuguant les verbes au présent.",
    p: [
      ["Les verbes réguliers", TB(["Personne", "spielen (jouer)", "wohnen (habiter)"], [["ich", "spiel<b>e</b>", "wohn<b>e</b>"], ["du", "spiel<b>st</b>", "wohn<b>st</b>"], ["er / sie / es", "spiel<b>t</b>", "wohn<b>t</b>"], ["wir", "spiel<b>en</b>", "wohn<b>en</b>"], ["ihr", "spiel<b>t</b>", "wohn<b>t</b>"], ["sie / Sie", "spiel<b>en</b>", "wohn<b>en</b>"]]) +
        AT("Radical en -t ou -d : on ajoute un e : du arbeit<b>est</b>, er arbeit<b>et</b>."),
        "Terminaisons : -e, -st, -t, -en, -t, -en."],
      ["Sein et haben", TB(["Personne", "sein (être)", "haben (avoir)"], [["ich", "bin", "habe"], ["du", "bist", "hast"], ["er / sie / es", "ist", "hat"], ["wir", "sind", "haben"], ["ihr", "seid", "habt"], ["sie / Sie", "sind", "haben"]]),
        "Ich bin, du bist, er ist ; ich habe, du hast, er hat."],
      ["La place du verbe", "<p>Dans la phrase déclarative, le verbe conjugué est toujours en <strong>2e position</strong>.</p>" +
        EX("<em>Ich <u>wohne</u> in Douala.</em> — <em>Heute <u>spiele</u> ich Fußball.</em> (le sujet passe après le verbe)") +
        AS("Compte les « blocs » : le verbe est toujours le 2e bloc."),
        "Verbe conjugué en 2e position."]
    ],
    rev: ["Radical + -e, -st, -t, -en, -t, -en.", "Radical en -t/-d : du arbeitest, er arbeitet.", "sein : bin, bist, ist, sind, seid, sind.", "haben : habe, hast, hat, haben, habt, haben.", "Verbe en 2e position."],
    exo: "<p>Conjugue : 1. Wir (wohnen) in Bafoussam. 2. Du (sein) mein Freund. 3. Er (haben) einen Bruder. 4. Ihr (spielen) gut. <em>(wohnen ; bist ; hat ; spielt)</em></p>",
    q: [
      ["« du » + spielen =", "du spielst", "du spielt", "du spiele", "Terminaison -st."],
      ["« ich » + sein =", "ich bin", "ich ist", "ich habe", "Sein est irrégulier."],
      ["« er » + haben =", "er hat", "er habt", "er haben", "Er hat = il a."],
      ["Dans « Heute spiele ich Fußball », le verbe est…", "en 2e position", "en 1re position", "à la fin", "Règle de la 2e position."]
    ]
  });

  /* ═══════════ ESPAGNOL ═══════════ */
  L("4e-es-saludos", "4e", "espagnol", 1, "Saluer, prendre congé, se présenter et présenter un camarade", {
    acc: "¡Hola! Me llamo Mbarga. ¿Y tú?",
    intro: "En espagnol, on salue selon le moment de la journée, on se présente avec « me llamo » et on présente quelqu'un avec « te presento a… ». Remarque les points d'exclamation et d'interrogation à l'envers au début des phrases.",
    obj: ["saluer et prendre congé", "se présenter", "présenter un camarade"],
    sit: "Un élève venu de Guinée équatoriale, où l'on parle espagnol, arrive dans ta classe.",
    tache: "Salue-le, présente-toi et présente-lui ton voisin de table en espagnol.",
    p: [
      ["Saluer et prendre congé", TB(["Espagnol", "Français"], [["¡Hola!", "Salut ! / Bonjour !"], ["¡Buenos días!", "Bonjour ! (le matin)"], ["¡Buenas tardes!", "Bonjour ! / Bon après-midi"], ["¡Buenas noches!", "Bonsoir ! / Bonne nuit !"], ["¿Qué tal? / ¿Cómo estás?", "Ça va ? / Comment vas-tu ?"], ["¡Adiós! ¡Hasta luego! ¡Hasta mañana!", "Au revoir ! À plus tard ! À demain !"]]),
        "Buenos días, buenas tardes, buenas noches."],
      ["Se présenter", UL(["<em>Me llamo Mbarga.</em> — Je m'appelle Mbarga.", "<em>Soy camerunés / camerunesa.</em> — Je suis camerounais(e).", "<em>Tengo trece años.</em> — J'ai treize ans.", "<em>¿Cómo te llamas?</em> — Comment t'appelles-tu ?"]) +
        AT("En espagnol, on écrit ¡ et ¿ au début de la phrase exclamative ou interrogative."),
        "Me llamo… ¿Cómo te llamas?"],
      ["Présenter quelqu'un", UL(["<em>Te presento a mi amigo Ateba.</em> — Je te présente mon ami Ateba.", "<em>Esta es mi compañera Aïcha.</em> — Voici ma camarade Aïcha.", "Réponse : <em>¡Encantado!</em> (garçon) / <em>¡Encantada!</em> (fille) — Enchanté(e) !"]) +
        EX("<em>— ¡Hola! Me llamo Ngo Bell. ¿Cómo te llamas?<br>— Me llamo Pedro. ¡Encantado!<br>— Te presento a mi compañero Fon.<br>— ¡Encantado, Fon!</em>"),
        "Te presento a… — ¡Encantado/a!"]
    ],
    rev: ["¡Hola! Buenos días, buenas tardes, buenas noches.", "¡Adiós! ¡Hasta luego!", "Me llamo… ¿Cómo te llamas?", "Te presento a… — ¡Encantado/a!", "¡ et ¿ en début de phrase."],
    exo: "<p>Écris un dialogue de six répliques : tu salues un camarade, tu te présentes, tu lui présentes ta sœur et tu prends congé.</p>",
    q: [
      ["Le matin, on dit…", "¡Buenos días!", "¡Buenas noches!", "¡Hasta mañana!", "Días = jours, le matin."],
      ["« Je m'appelle » se dit…", "Me llamo", "Te llamas", "Se llama", "Llamarse à la 1re personne."],
      ["Une fille répond à une présentation par…", "¡Encantada!", "¡Encantado!", "¡Adiós!", "Accord au féminin."],
      ["¿Cómo te llamas? signifie…", "Comment t'appelles-tu ?", "Comment vas-tu ?", "Où vas-tu ?", "llamarse = s'appeler."]
    ]
  });

  L("4e-es-identidad", "4e", "espagnol", 2, "Donner son identité, son origine et son lieu de résidence", {
    acc: "Soy de Camerún, vivo en Duala y tengo catorce años.",
    intro: "Pour remplir une fiche ou parler de soi, il faut dire son âge, sa nationalité, son origine et l'endroit où l'on habite. Trois verbes sont indispensables : ser (être), tener (avoir) et vivir (habiter).",
    obj: ["dire son âge, sa nationalité et son lieu d'habitation", "conjuguer ser, tener et vivir au présent", "poser les questions correspondantes"],
    sit: "Pour un échange scolaire avec un collège espagnol, tu dois remplir une fiche d'identité et l'envoyer avec une présentation.",
    tache: "Rédige ta présentation en cinq phrases.",
    p: [
      ["Questions et réponses", TB(["Question", "Réponse"], [["¿Cuántos años tienes?", "Tengo catorce años."], ["¿De dónde eres?", "Soy de Camerún. Soy de Bafoussam."], ["¿Cuál es tu nacionalidad?", "Soy camerunés / camerunesa."], ["¿Dónde vives?", "Vivo en Duala, en el barrio Akwa."]]),
        "¿Cuántos años tienes? ¿De dónde eres? ¿Dónde vives?"],
      ["Trois verbes au présent", TB(["Personne", "ser", "tener", "vivir"], [["yo", "soy", "tengo", "vivo"], ["tú", "eres", "tienes", "vives"], ["él / ella / usted", "es", "tiene", "vive"], ["nosotros", "somos", "tenemos", "vivimos"], ["vosotros", "sois", "tenéis", "vivís"], ["ellos / ustedes", "son", "tienen", "viven"]]),
        "Soy, tengo, vivo."],
      ["Nationalités", UL(["camerunés / camerunesa", "francés / francesa", "español / española", "nigeriano / nigeriana", "ecuatoguineano / ecuatoguineana (Guinée équatoriale)"]) +
        AT("Les adjectifs de nationalité s'écrivent sans majuscule en espagnol : <em>soy camerunés</em>."),
        "Pas de majuscule aux nationalités."]
    ],
    rev: ["¿Cuántos años tienes? — Tengo… años.", "¿De dónde eres? — Soy de…", "¿Dónde vives? — Vivo en…", "ser : soy, eres, es… ; tener : tengo, tienes, tiene… ; vivir : vivo, vives, vive…", "Nationalités sans majuscule."],
    exo: "<p>Complète : Me llamo Ada. ___ quince años. ___ de Limbe. ___ en Buea. ___ camerunesa. <em>(Tengo ; Soy ; Vivo ; Soy)</em></p>",
    q: [
      ["« J'ai quatorze ans » se dit…", "Tengo catorce años.", "Soy catorce años.", "Vivo catorce años.", "L'âge se dit avec tener."],
      ["¿Dónde vives? demande…", "où tu habites", "ton âge", "ton nom", "vivir = habiter."],
      ["Ser à la 2e personne du singulier :", "eres", "es", "soy", "Tú eres."],
      ["Une fille camerounaise dit :", "Soy camerunesa.", "Soy Camerunés.", "Tengo camerunesa.", "Féminin, sans majuscule."]
    ]
  });

  L("4e-es-familia", "4e", "espagnol", 3, "Présenter les membres de sa famille et leurs activités", {
    acc: "Mi padre es agricultor, mi madre es enfermera y tengo dos hermanos.",
    intro: "Pour parler de sa famille, on utilise le vocabulaire des liens de parenté, les adjectifs possessifs et les noms de métiers.",
    obj: ["nommer les membres de la famille", "utiliser les possessifs mi/mis, tu/tus, su/sus", "dire la profession de quelqu'un"],
    sit: "Ton correspondant espagnol t'envoie une photo de sa famille et te demande de présenter la tienne.",
    tache: "Présente ta famille en six phrases : membres, âges et professions.",
    p: [
      ["La famille", TB(["Espagnol", "Français"], [["el padre / la madre", "le père / la mère"], ["los padres", "les parents"], ["el hermano / la hermana", "le frère / la sœur"], ["el abuelo / la abuela", "le grand-père / la grand-mère"], ["el tío / la tía", "l'oncle / la tante"], ["el primo / la prima", "le cousin / la cousine"], ["el hijo / la hija", "le fils / la fille"]]),
        "padre, madre, hermano, abuelo, tío, primo."],
      ["Les possessifs", TB(["Singulier", "Pluriel", "Sens"], [["mi hermano", "mis hermanos", "mon / mes"], ["tu tía", "tus tías", "ton / tes"], ["su padre", "sus padres", "son / ses (ou votre)"]]) +
        AT("mi (sans accent) = mon ; mí (avec accent) = moi."),
        "mi / mis, tu / tus, su / sus."],
      ["Les métiers", UL(["<em>Mi padre es agricultor.</em> — Mon père est agriculteur.", "<em>Mi madre es comerciante / enfermera / profesora.</em>", "<em>Mi tío es conductor de taxi / médico / mecánico.</em>", "<em>Mi hermano es estudiante.</em>"]) +
        EX("<em>En mi familia somos cinco. Mi padre se llama Jean, es agricultor. Mi madre es comerciante en el mercado. Tengo una hermana y un hermano.</em>") +
        AS("Pour dire le métier, on ne met pas d'article : <em>es médico</em> (et non « es un médico »)."),
        "Es + métier, sans article."]
    ],
    rev: ["padre, madre, hermano/a, abuelo/a, tío/a, primo/a.", "Possessifs : mi/mis, tu/tus, su/sus.", "Es + métier sans article.", "En mi familia somos…"],
    exo: "<p>Traduis : Ma mère est infirmière. Mes frères sont élèves. Mon oncle est mécanicien. <em>(Mi madre es enfermera. Mis hermanos son alumnos / estudiantes. Mi tío es mecánico.)</em></p>",
    q: [
      ["« la abuela » signifie…", "la grand-mère", "la tante", "la cousine", "abuelo / abuela = grands-parents."],
      ["« mes frères » se dit…", "mis hermanos", "mi hermanos", "tus hermanos", "Pluriel : mis."],
      ["« Mon père est médecin » :", "Mi padre es médico.", "Mi padre es un médico.", "Mi padre tiene médico.", "Pas d'article devant le métier."],
      ["« el tío » est…", "l'oncle", "le cousin", "le fils", "Tío = oncle."]
    ]
  });

  /* ═══════════ ITALIEN ═══════════ */
  L("4e-it-saluti", "4e", "italien", 1, "Saluer, se présenter, prendre congé", {
    acc: "Ciao! Mi chiamo Etoa. Piacere!",
    intro: "Pour ta première leçon d'italien, tu apprends les salutations de tous les jours, les formules pour te présenter et celles pour prendre congé, entre amis ou de façon polie.",
    obj: ["saluer selon le moment et la personne", "se présenter", "prendre congé"],
    sit: "Un groupe de touristes italiens visite les chutes de la Lobé à Kribi. L'un d'eux te salue : « Buongiorno! »",
    tache: "Réponds, présente-toi et souhaite-leur une bonne visite avant de partir.",
    p: [
      ["Saluer", TB(["Italien", "Français", "Usage"], [["Ciao!", "Salut ! (et au revoir)", "entre amis"], ["Buongiorno!", "Bonjour !", "le matin et la journée"], ["Buonasera!", "Bonsoir !", "à partir de l'après-midi"], ["Buonanotte!", "Bonne nuit !", "au coucher"], ["Come stai? / Come sta?", "Comment vas-tu ? / Comment allez-vous ?", "tu / vous de politesse"]]),
        "Ciao entre amis ; Buongiorno, Buonasera pour tous."],
      ["Se présenter", UL(["<em>Mi chiamo Etoa.</em> — Je m'appelle Etoa.", "<em>Sono camerunese.</em> — Je suis camerounais(e).", "<em>Come ti chiami?</em> — Comment t'appelles-tu ?", "<em>Piacere!</em> — Enchanté(e) !", "<em>Sto bene, grazie. E tu?</em> — Je vais bien, merci. Et toi ?"]),
        "Mi chiamo… Piacere!"],
      ["Prendre congé", UL(["<em>Arrivederci!</em> — Au revoir !", "<em>ArrivederLa!</em> — Au revoir ! (très poli, à une personne)", "<em>A presto! A domani!</em> — À bientôt ! À demain !", "<em>Buona giornata! Buona visita!</em> — Bonne journée ! Bonne visite !"]) +
        AS("« Ciao » sert à la fois à saluer et à dire au revoir, mais seulement avec des proches."),
        "Arrivederci ! A presto !"]
    ],
    rev: ["Ciao (amis), Buongiorno, Buonasera, Buonanotte.", "Mi chiamo… Come ti chiami? Piacere!", "Come stai? — Sto bene, grazie.", "Arrivederci, A presto, A domani."],
    exo: "<p>Écris un dialogue entre toi et un touriste italien : salutation, présentation, au revoir.</p>",
    q: [
      ["Le soir, on salue par…", "Buonasera!", "Buongiorno!", "Buonanotte!", "Sera = soir."],
      ["« Je m'appelle Ada » se dit…", "Mi chiamo Ada.", "Ti chiami Ada.", "Sono chiamo Ada.", "Chiamarsi = s'appeler."],
      ["« Piacere! » signifie…", "Enchanté(e) !", "Au revoir !", "Merci !", "On le dit en faisant connaissance."],
      ["« Ciao » s'emploie…", "entre amis", "avec le directeur", "seulement le soir", "C'est familier."]
    ]
  });

  L("4e-it-alfabeto", "4e", "italien", 2, "L'alphabet italien, les voyelles et l'accent tonique", {
    acc: "Ciao se dit « tchao », chiesa se dit « kiéza » : la clé de la prononciation italienne.",
    intro: "L'italien se lit presque comme il s'écrit, à condition de connaître quelques règles. L'alphabet compte 21 lettres, et l'accent tonique joue un grand rôle.",
    obj: ["connaître l'alphabet italien", "appliquer les principales règles de prononciation", "placer l'accent tonique"],
    sit: "Tu lis à voix haute « Ciao, mi chiamo Gianni ». Tes camarades prononcent « kiao » et « gianni » à la française.",
    tache: "Corrige leur prononciation en expliquant les règles.",
    p: [
      ["L'alphabet", "<p>L'alphabet italien a <strong>21 lettres</strong> : A B C D E F G H I L M N O P Q R S T U V Z. Les lettres <strong>J, K, W, X, Y</strong> n'apparaissent que dans des mots étrangers.</p>" +
        UL(["toutes les voyelles se prononcent : <em>e</em> se dit « é » ou « è », jamais muet ;", "<em>u</em> se dit « ou » : <em>luna</em> = « louna » ;", "les <strong>e</strong> et <strong>o</strong> peuvent être ouverts ou fermés."]),
        "21 lettres ; toutes les voyelles se prononcent."],
      ["Les règles de prononciation", TB(["Écriture", "Son", "Exemple"], [["ce, ci", "« tché, tchi »", "ciao, cena"], ["che, chi", "« ké, ki »", "chiesa, perché"], ["ge, gi", "« djé, dji »", "gelato, Gianni"], ["ghe, ghi", "« gué, gui »", "spaghetti"], ["gn", "« gn » de « montagne »", "bagno"], ["gli", "« lli » mouillé", "famiglia"], ["sce, sci", "« ché, chi »", "pesce, sci"], ["h", "muet", "ho, hai"]]) +
        AT("Les consonnes doubles se prononcent plus longuement : <em>pala</em> (pelle) ≠ <em>palla</em> (ballon)."),
        "ci = tchi ; chi = ki ; gi = dji ; ghi = gui."],
      ["L'accent tonique", UL(["la plupart des mots sont accentués sur l'<strong>avant-dernière syllabe</strong> : <em>ra-<u>gaz</u>-zo</em>, <em>a-<u>mi</u>-co</em> ;", "quand l'accent tombe sur la dernière voyelle, on l'écrit : <em>città</em>, <em>perché</em>, <em>caffè</em>."]),
        "Accent sur l'avant-dernière syllabe, sauf accent écrit."]
    ],
    rev: ["21 lettres ; J, K, W, X, Y étrangères.", "ci = tchi, chi = ki, gi = dji, ghi = gui, gn, gli, sci.", "h muet ; consonnes doubles longues.", "Accent tonique souvent sur l'avant-dernière syllabe ; accent écrit sur la finale."],
    exo: "<p>Écris comment se prononcent : cinema, chiave, giorno, gnocchi, figlio. <em>(tchinéma, kiavé, djorno, gnokki, filio mouillé)</em></p>",
    q: [
      ["« ciao » se prononce…", "tchao", "kiao", "siao", "ci = tchi."],
      ["« chi » se prononce…", "ki", "tchi", "chi français", "Le h durcit le c."],
      ["Combien de lettres compte l'alphabet italien ?", "21", "26", "30", "Sans J, K, W, X, Y."],
      ["Dans « città », l'accent tonique est…", "sur la dernière syllabe", "sur la première", "absent", "Il est écrit sur le a final."]
    ]
  });

  L("4e-it-presentare", "4e", "italien", 3, "Présenter quelqu'un et les moments de la journée", {
    acc: "Questo è il mio amico Fon. Questa è la mia amica Aïcha.",
    intro: "Après s'être présenté, on apprend à présenter quelqu'un d'autre et à parler des moments de la journée, ce qui aide aussi à choisir la bonne salutation.",
    obj: ["présenter un ami ou un adulte", "accorder questo / questa", "nommer les moments de la journée"],
    sit: "Ton professeur d'italien reçoit un collègue venu de Rome. Tu dois lui présenter ton délégué de classe.",
    tache: "Présente le délégué au visiteur et dis à quel moment de la journée vous avez cours d'italien.",
    p: [
      ["Présenter quelqu'un", TB(["Italien", "Français"], [["Questo è il mio amico Fon.", "Voici mon ami Fon."], ["Questa è la mia amica Aïcha.", "Voici mon amie Aïcha."], ["Ti presento Marco.", "Je te présente Marco."], ["Le presento il signor Bianchi.", "Je vous présente M. Bianchi (poli)."]]) +
        "<p>Réponse : <em>Piacere!</em> ou <em>Molto piacere!</em></p>",
        "Questo è (masculin), questa è (féminin)."],
      ["Les moments de la journée", TB(["Italien", "Français"], [["la mattina", "le matin"], ["il pomeriggio", "l'après-midi"], ["la sera", "le soir"], ["la notte", "la nuit"], ["oggi / domani / ieri", "aujourd'hui / demain / hier"]]) +
        EX("<em>La mattina vado a scuola. Il pomeriggio faccio i compiti. La sera guardo la televisione.</em>"),
        "mattina, pomeriggio, sera, notte."],
      ["Choisir la salutation", AS("Buongiorno : le matin et jusqu'au début de l'après-midi ; Buonasera : à partir de l'après-midi ; Buonanotte : au coucher.") +
        AT("En italien, le possessif est précédé de l'article : <em>il mio amico</em>, <em>la mia amica</em> (mais <em>mio padre</em> sans article pour un membre de la famille au singulier)."),
        "il mio amico, la mia amica."]
    ],
    rev: ["Questo è il mio amico… / Questa è la mia amica…", "Ti presento… / Le presento… — Piacere!", "la mattina, il pomeriggio, la sera, la notte.", "Article + possessif : il mio, la mia."],
    exo: "<p>Présente en italien trois personnes de ta classe (deux garçons, une fille) et dis ce que tu fais le matin et le soir.</p>",
    q: [
      ["Pour présenter une amie :", "Questa è la mia amica.", "Questo è il mio amica.", "Questa è il mio amico.", "Féminin : questa, la mia."],
      ["« il pomeriggio » signifie…", "l'après-midi", "le matin", "la nuit", "Pomeriggio = après-midi."],
      ["Pour présenter poliment quelqu'un à un adulte :", "Le presento…", "Ciao, ecco…", "Ti presento…", "Le = vous de politesse."],
      ["« la sera » signifie…", "le soir", "le matin", "demain", "D'où buonasera."]
    ]
  });

  /* ═══════════ CHINOIS ═══════════ */
  L("4e-zh-pinyin", "4e", "chinois", 1, "Introduction à la langue chinoise : le pinyin et les tons", {
    acc: "mā, má, mǎ, mà : quatre tons, quatre mots différents.",
    intro: "Le chinois mandarin est la langue la plus parlée au monde. Il s'écrit avec des caractères, mais on apprend d'abord sa prononciation grâce au pinyin, une transcription en lettres latines. Le chinois est une langue à tons.",
    obj: ["présenter la langue chinoise", "comprendre le système du pinyin (initiales et finales)", "distinguer les quatre tons"],
    sit: "Ton camarade lit « ma » quatre fois de la même façon et ne comprend pas pourquoi le professeur dit qu'il a prononcé « mère » au lieu de « cheval ».",
    tache: "Explique-lui le rôle des tons en chinois.",
    p: [
      ["La langue chinoise", UL(["le <strong>mandarin</strong> (普通话 pǔtōnghuà) est la langue officielle de la Chine ;", "il s'écrit avec des <strong>caractères</strong> (汉字 hànzì), qui représentent des syllabes et des sens ;", "le <strong>pinyin</strong> (拼音) transcrit la prononciation en lettres latines."]) +
        SV("Le Cameroun se dit " + ZH("喀麦隆") + " Kāmàilóng en chinois."),
        "Caractères pour écrire, pinyin pour prononcer."],
      ["Initiales et finales", "<p>Une syllabe chinoise = une <strong>initiale</strong> (consonne de début) + une <strong>finale</strong> (voyelle ou groupe de fin) + un <strong>ton</strong>.</p>" +
        TB(["Initiales (exemples)", "Prononciation approximative"], [["b, p, m, f", "p, p soufflé, m, f"], ["zh, ch, sh, r", "dj, tch, ch, r roulé léger (langue recourbée)"], ["j, q, x", "dj, tch, ch (langue contre les dents)"], ["z, c, s", "dz, ts, s"]]) +
        EX("妈 mā = m (initiale) + a (finale) + 1er ton."),
        "Syllabe = initiale + finale + ton."],
      ["Les quatre tons", TB(["Ton", "Marque", "Mouvement de la voix", "Exemple"], [["1er", "ā", "haut et plat", "妈 mā : mère"], ["2e", "á", "montant", "麻 má : chanvre"], ["3e", "ǎ", "descend puis remonte", "马 mǎ : cheval"], ["4e", "à", "descendant, sec", "骂 mà : gronder"], ["neutre", "a", "léger, court", "吗 ma : particule de question"]]) +
        AT("Deux 3e tons qui se suivent : le premier se prononce comme un 2e ton (你好 nǐ hǎo se dit « ní hǎo »)."),
        "Changer le ton, c'est changer le mot."]
    ],
    rev: ["Mandarin : langue officielle de la Chine.", "Caractères (汉字) et pinyin (transcription).", "Syllabe = initiale + finale + ton.", "Quatre tons + ton neutre : mā, má, mǎ, mà."],
    exo: "<p>Indique le ton de chaque syllabe : nǐ, hǎo, mā, shì, rén, ma. <em>(3e, 3e, 1er, 4e, 2e, neutre)</em></p>",
    q: [
      ["Le pinyin sert à…", "transcrire la prononciation", "remplacer les caractères", "compter", "C'est une aide à la lecture."],
      ["mǎ (3e ton) signifie…", "cheval", "mère", "gronder", "妈 mā = mère, 马 mǎ = cheval."],
      ["Le 4e ton est…", "descendant", "montant", "plat", "Il tombe sèchement."],
      ["Le Cameroun se dit en chinois…", "Kāmàilóng", "Zhōngguó", "Fǎguó", "喀麦隆."]
    ]
  });

  L("4e-zh-presentation", "4e", "chinois", 2, "Vocabulaire de la présentation", {
    acc: "你好！我叫 Nkoulou。认识你很高兴！",
    intro: "Avec quelques mots et expressions, on peut déjà saluer, dire son nom, sa nationalité et prendre congé en chinois. Apprends-les avec leur pinyin et leurs tons.",
    obj: ["saluer et prendre congé", "dire son nom et sa nationalité", "comprendre un court dialogue de présentation"],
    sit: "Lors d'une journée culturelle à l'Institut Confucius de Yaoundé, une étudiante chinoise vient vers toi.",
    tache: "Salue-la, présente-toi et dis-lui que tu es content de la rencontrer.",
    p: [
      ["Saluer et prendre congé", TB(["Caractères", "Pinyin", "Sens"], [[ZH("你好"), "nǐ hǎo", "bonjour"], [ZH("您好"), "nín hǎo", "bonjour (poli)"], [ZH("老师好"), "lǎoshī hǎo", "bonjour, professeur"], [ZH("再见"), "zàijiàn", "au revoir"], [ZH("谢谢"), "xièxie", "merci"]]),
        "你好 nǐ hǎo, 再见 zàijiàn."],
      ["Se présenter", TB(["Caractères", "Pinyin", "Sens"], [[ZH("我叫…"), "wǒ jiào…", "je m'appelle…"], [ZH("你叫什么名字？"), "nǐ jiào shénme míngzi?", "comment t'appelles-tu ?"], [ZH("我是喀麦隆人"), "wǒ shì Kāmàilóng rén", "je suis camerounais(e)"], [ZH("我是学生"), "wǒ shì xuéshēng", "je suis élève"], [ZH("认识你很高兴"), "rènshi nǐ hěn gāoxìng", "enchanté(e)"]]),
        "我叫… 我是喀麦隆人。"],
      ["Un dialogue", EX(ZH("A：你好！我叫 Ada。你叫什么名字？") + "<br>" + ZH("B：你好！我叫李明。") + "<br>" + ZH("A：认识你很高兴！") + "<br>" + ZH("B：认识你我也很高兴！") + "<br><em>A : nǐ hǎo! wǒ jiào Ada. nǐ jiào shénme míngzi? — B : nǐ hǎo! wǒ jiào Lǐ Míng. — A : rènshi nǐ hěn gāoxìng! — B : rènshi nǐ wǒ yě hěn gāoxìng!</em>", "Dialogue") +
        AS("人 rén = personne : 中国人 Zhōngguó rén (Chinois), 法国人 Fǎguó rén (Français)."),
        "Pays + 人 = habitant."]
    ],
    rev: ["你好 nǐ hǎo ; 您好 nín hǎo (poli) ; 再见 zàijiàn.", "我叫… wǒ jiào… ; 你叫什么名字？", "我是喀麦隆人 wǒ shì Kāmàilóng rén.", "认识你很高兴 : enchanté(e)."],
    exo: "<p>Écris en pinyin : bonjour ; je m'appelle (ton nom) ; je suis camerounais(e) ; au revoir.</p>",
    q: [
      ["再见 signifie…", "au revoir", "bonjour", "merci", "zàijiàn."],
      ["« Je m'appelle » se dit…", "wǒ jiào", "nǐ hǎo", "xièxie", "我叫."],
      ["Pour saluer poliment un adulte, on dit…", "您好 nín hǎo", "再见 zàijiàn", "谢谢 xièxie", "您 est la forme polie de 你."],
      ["喀麦隆人 signifie…", "Camerounais", "Chinois", "professeur", "Pays + 人 = habitant."]
    ]
  });

  L("4e-zh-grammaire", "4e", "chinois", 3, "Pronoms personnels, phrase simple, 什么 et 呢", {
    acc: "我很好，你呢？ — Je vais bien, et toi ?",
    intro: "La grammaire chinoise est simple sur un point : les verbes ne se conjuguent pas. L'ordre des mots est sujet – verbe – complément. Quelques mots-outils permettent de poser des questions.",
    obj: ["utiliser les pronoms personnels", "construire une phrase simple", "poser des questions avec 什么 et 呢"],
    sit: "Ton correspondant chinois t'écrit « 你叫什么名字？ ». Tu reconnais 你 et 名字 mais pas la structure de la question.",
    tache: "Explique comment est construite la question et réponds-y.",
    p: [
      ["Les pronoms personnels (人称代词)", TB(["Singulier", "Pluriel"], [[ZH("我") + " wǒ : je", ZH("我们") + " wǒmen : nous"], [ZH("你") + " nǐ : tu ; " + ZH("您") + " nín : vous (poli)", ZH("你们") + " nǐmen : vous"], [ZH("他") + " tā : il ; " + ZH("她") + " tā : elle", ZH("他们") + " tāmen : ils ; " + ZH("她们") + " tāmen : elles"]]) +
        AS("Pour faire le pluriel d'un pronom, on ajoute 们 men."),
        "Pronom + 们 = pluriel."],
      ["La phrase simple", "<p>Ordre : <strong>sujet – verbe – complément</strong>. Le verbe ne change jamais.</p>" +
        EX(ZH("我是学生。") + " wǒ shì xuéshēng : je suis élève. — " + ZH("他是老师。") + " tā shì lǎoshī : il est professeur.") +
        AT("Avec un adjectif, on n'utilise pas 是 mais souvent 很 hěn : " + ZH("我很好") + " wǒ hěn hǎo (je vais bien)."),
        "Sujet – verbe – complément, sans conjugaison."],
      ["什么 et 呢", UL(["<strong>" + ZH("什么") + "</strong> shénme = quoi, quel : il se place à l'endroit de la réponse attendue : " + ZH("你叫什么名字？") + " (tu t'appelles quel nom ?) → " + ZH("我叫 Ada。"), "<strong>" + ZH("呢") + "</strong> ne = « et… ? » pour renvoyer la question : " + ZH("我很好，你呢？") + " (je vais bien, et toi ?)."]) +
        SV("En Chine, on salue souvent par un simple 你好 accompagné d'un léger signe de tête ; on salue d'abord les personnes âgées, avec 您好."),
        "什么 = quoi ; 呢 = et toi ?"]
    ],
    rev: ["我、你、您、他、她 ; pluriel avec 们.", "Ordre : sujet – verbe – complément ; pas de conjugaison.", "Adjectif avec 很 : 我很好.", "什么 à la place de la réponse ; 呢 pour renvoyer la question."],
    exo: "<p>Traduis en pinyin : Il est élève. Nous sommes camerounais. Je vais bien, et toi ? <em>(tā shì xuéshēng ; wǒmen shì Kāmàilóng rén ; wǒ hěn hǎo, nǐ ne?)</em></p>",
    q: [
      ["« nous » se dit…", "我们 wǒmen", "你们 nǐmen", "他们 tāmen", "我 + 们."],
      ["En chinois, le verbe…", "ne se conjugue pas", "change avec la personne", "se met à la fin", "Il reste invariable."],
      ["« 你呢？ » signifie…", "Et toi ?", "Qui es-tu ?", "Au revoir", "呢 renvoie la question."],
      ["Dans « 你叫什么名字？ », 什么 signifie…", "quel / quoi", "nom", "tu", "Il remplace la réponse."]
    ]
  });

  /* ═══════════ ARABE ═══════════ */
  L("4e-ar-fournitures", "4e", "arabe", 1, "Mes fournitures scolaires", {
    acc: AR("مَا هَذَا؟ هَذَا قَلَمٌ") + " — Qu'est-ce que c'est ? C'est un stylo.",
    intro: "Pour ta première leçon d'arabe, tu apprends à nommer tes fournitures scolaires et à demander « qu'est-ce que c'est ? ». L'arabe s'écrit et se lit de droite à gauche.",
    obj: ["nommer les fournitures scolaires", "poser la question « qu'est-ce que c'est ? »", "répondre par une phrase simple"],
    sit: "Ton camarade de Kousséri, qui fréquente l'école coranique, te montre son sac et nomme ses affaires en arabe.",
    tache: "Retiens le nom de cinq fournitures et fais un petit dialogue avec lui.",
    p: [
      ["Les fournitures", TB(["Arabe", "Prononciation", "Français"], [[AR("كِتَابٌ"), "kitâbun", "un livre"], [AR("دَفْتَرٌ"), "daftarun", "un cahier"], [AR("قَلَمٌ"), "qalamun", "un stylo, un crayon"], [AR("حَقِيبَةٌ"), "ḥaqîbatun", "un sac"], [AR("مِسْطَرَةٌ"), "misṭaratun", "une règle"], [AR("مِمْحَاةٌ"), "mimḥâtun", "une gomme"], [AR("سَبُّورَةٌ"), "sabbûratun", "un tableau"]]),
        "كِتَابٌ livre, دَفْتَرٌ cahier, قَلَمٌ stylo."],
      ["Demander et répondre", UL(["<strong>" + AR("مَا هَذَا؟") + "</strong> mâ hâdhâ ? — Qu'est-ce que c'est ? (objet masculin) → " + AR("هَذَا كِتَابٌ") + " hâdhâ kitâbun : c'est un livre.", "<strong>" + AR("مَا هَذِهِ؟") + "</strong> mâ hâdhihi ? — Qu'est-ce que c'est ? (objet féminin) → " + AR("هَذِهِ حَقِيبَةٌ") + " hâdhihi ḥaqîbatun : c'est un sac."]) +
        AS("Les noms qui se terminent par " + AR("ة") + " (tâ' marbûṭa) sont en général féminins."),
        "هَذَا pour le masculin, هَذِهِ pour le féminin."],
      ["Lire de droite à gauche", "<p>L'arabe s'écrit de <strong>droite à gauche</strong>. Les voyelles brèves sont notées par de petits signes au-dessus ou au-dessous des lettres (les <em>ḥarakât</em>) : on les voit dans les livres pour débutants.</p>" +
        AT("La terminaison « -un » (le tanwîn " + AR("ٌ") + ") marque un nom indéfini : « un livre »."),
        "On lit de droite à gauche."]
    ],
    rev: ["كِتَابٌ livre, دَفْتَرٌ cahier, قَلَمٌ stylo, حَقِيبَةٌ sac, مِسْطَرَةٌ règle.", "مَا هَذَا؟ (masculin) / مَا هَذِهِ؟ (féminin).", "Réponse : هَذَا… / هَذِهِ…", "L'arabe se lit de droite à gauche."],
    exo: "<p>Écris en arabe (ou en transcription) : C'est un cahier. C'est une règle. Qu'est-ce que c'est ? <em>(هَذَا دَفْتَرٌ ; هَذِهِ مِسْطَرَةٌ ; مَا هَذَا؟)</em></p>",
    q: [
      [AR("قَلَمٌ") + " signifie…", "un stylo", "un sac", "un livre", "qalamun."],
      ["Pour un objet féminin, on demande…", AR("مَا هَذِهِ؟"), AR("مَا هَذَا؟"), AR("أَنَا"), "هَذِهِ est le démonstratif féminin."],
      ["L'arabe se lit…", "de droite à gauche", "de gauche à droite", "de haut en bas", "C'est le sens de l'écriture arabe."],
      [AR("حَقِيبَةٌ") + " est un nom…", "féminin", "masculin", "pluriel", "Il se termine par ة."]
    ]
  });

  L("4e-ar-demonstratifs", "4e", "arabe", 3, "Les démonstratifs et se nommer : اِسْمِي، أَنَا، هَذَا، هَذِهِ", {
    acc: AR("أَنَا عَلِيٌّ. هَذَا صَدِيقِي") + " — Je suis Ali. Voici mon ami.",
    intro: "Pour se présenter et présenter quelqu'un en arabe, on utilise le pronom « je », l'expression « mon nom » et les démonstratifs « celui-ci / celle-ci ».",
    obj: ["dire son nom avec اِسْمِي et أَنَا", "présenter quelqu'un avec هَذَا et هَذِهِ", "accorder le démonstratif en genre"],
    sit: "À la fête de l'école, tu présentes ta sœur et ton frère à un visiteur arabophone.",
    tache: "Présente-toi, puis présente ta sœur et ton frère en arabe.",
    p: [
      ["Se nommer", UL(["<strong>" + AR("أَنَا") + "</strong> anâ = je, moi : " + AR("أَنَا مَرْيَمُ") + " anâ Maryam = je suis Maryam.", "<strong>" + AR("اِسْمِي") + "</strong> ismî = mon nom : " + AR("اِسْمِي أَحْمَدُ") + " ismî Aḥmad = je m'appelle Ahmad.", "Question : " + AR("مَا اسْمُكَ؟") + " mâ smuka ? (à un garçon) / " + AR("مَا اسْمُكِ؟") + " mâ smuki ? (à une fille) = comment t'appelles-tu ?"]),
        "اِسْمِي… = je m'appelle…"],
      ["Les démonstratifs", TB(["Démonstratif", "Emploi", "Exemple"], [[AR("هَذَا") + " hâdhâ", "masculin : celui-ci, voici", AR("هَذَا أَخِي") + " : voici mon frère"], [AR("هَذِهِ") + " hâdhihi", "féminin : celle-ci, voici", AR("هَذِهِ أُخْتِي") + " : voici ma sœur"]]),
        "هَذَا masculin, هَذِهِ féminin."],
      ["Accorder en genre", "<p>Le démonstratif s'accorde avec le nom qu'il présente : <strong>هَذَا</strong> devant un nom masculin, <strong>هَذِهِ</strong> devant un nom féminin.</p>" +
        EX(AR("هَذَا مُعَلِّمٌ") + " : voici un enseignant. — " + AR("هَذِهِ مُعَلِّمَةٌ") + " : voici une enseignante.") +
        AS("Le suffixe ـي (-î) signifie « mon / ma » : " + AR("أَخِي") + " akhî (mon frère), " + AR("صَدِيقِي") + " ṣadîqî (mon ami)."),
        "Suffixe -î = mon, ma."]
    ],
    rev: ["أَنَا = je ; اِسْمِي = mon nom.", "مَا اسْمُكَ؟ / مَا اسْمُكِ؟ = comment t'appelles-tu ?", "هَذَا (masculin), هَذِهِ (féminin).", "Suffixe -î = mon, ma."],
    exo: "<p>Écris : Je m'appelle (ton nom). Voici ma sœur. Voici mon ami. <em>(اِسْمِي… ; هَذِهِ أُخْتِي ; هَذَا صَدِيقِي)</em></p>",
    q: [
      [AR("أَنَا") + " signifie…", "je", "tu", "il", "anâ = je, moi."],
      ["« Voici ma sœur » :", AR("هَذِهِ أُخْتِي"), AR("هَذَا أُخْتِي"), AR("أَنَا أُخْتِي"), "Sœur est féminin : هَذِهِ."],
      [AR("اِسْمِي") + " signifie…", "mon nom", "ton nom", "son nom", "ism + î = mon nom."],
      ["Le suffixe ـي signifie…", "mon / ma", "ton / ta", "notre", "akhî = mon frère."]
    ]
  });

  L("4e-ar-pronoms", "4e", "arabe", 6, "Les pronoms personnels singuliers", {
    acc: AR("أَنَا، أَنْتَ، أَنْتِ، هُوَ، هِيَ") + " — je, tu, tu, il, elle.",
    intro: "En arabe, les pronoms personnels distinguent le masculin et le féminin même à la 2e personne : on ne dit pas « tu » de la même façon à un garçon et à une fille.",
    obj: ["connaître les cinq pronoms personnels singuliers", "choisir le pronom selon le genre", "construire des phrases nominales simples"],
    sit: "Dans un dialogue, ton manuel écrit tantôt " + AR("أَنْتَ") + ", tantôt " + AR("أَنْتِ") + ". Ton camarade pense que c'est une faute d'impression.",
    tache: "Explique-lui la différence entre les deux pronoms.",
    p: [
      ["Les pronoms singuliers", TB(["Arabe", "Prononciation", "Français"], [[AR("أَنَا"), "anâ", "je, moi"], [AR("أَنْتَ"), "anta", "tu (masculin)"], [AR("أَنْتِ"), "anti", "tu (féminin)"], [AR("هُوَ"), "huwa", "il, lui"], [AR("هِيَ"), "hiya", "elle"]]),
        "أَنْتَ à un garçon, أَنْتِ à une fille."],
      ["La phrase nominale", "<p>En arabe, au présent, on n'emploie pas le verbe « être » : on place simplement le pronom et l'attribut côte à côte. C'est la <strong>phrase nominale</strong>.</p>" +
        EX(AR("أَنَا تِلْمِيذٌ") + " anâ tilmîdhun : je suis élève (garçon).<br>" + AR("هِيَ تِلْمِيذَةٌ") + " hiya tilmîdhatun : elle est élève.<br>" + AR("هُوَ مُعَلِّمٌ") + " huwa mu'allimun : il est enseignant."),
        "Pronom + attribut, sans verbe être."],
      ["Accorder l'attribut", AS("L'attribut s'accorde avec le pronom : au féminin, on ajoute souvent " + AR("ة") + " : " + AR("تِلْمِيذٌ") + " → " + AR("تِلْمِيذَةٌ") + ".") +
        AT("Ne confonds pas " + AR("أَنْتَ") + " (anta, à un garçon) et " + AR("أَنْتِ") + " (anti, à une fille) : seule la petite voyelle finale change."),
        "Féminin : ajout de ة."]
    ],
    rev: ["أَنَا je ; أَنْتَ tu (m.) ; أَنْتِ tu (f.) ; هُوَ il ; هِيَ elle.", "Phrase nominale : pronom + attribut, sans « être ».", "Féminin de l'attribut : + ة."],
    exo: "<p>Complète avec le bon pronom : 1. ___ تِلْمِيذَةٌ (tu, à une fille) 2. ___ مُعَلِّمٌ (il) 3. ___ تِلْمِيذٌ (je) <em>(أَنْتِ ; هُوَ ; أَنَا)</em></p>",
    q: [
      ["« tu » adressé à une fille :", AR("أَنْتِ"), AR("أَنْتَ"), AR("هُوَ"), "anti, avec la voyelle i."],
      [AR("هِيَ") + " signifie…", "elle", "il", "je", "hiya = elle."],
      ["« Je suis élève » se dit…", AR("أَنَا تِلْمِيذٌ"), AR("هُوَ تِلْمِيذٌ"), AR("أَنْتَ تِلْمِيذٌ"), "anâ = je."],
      ["Dans la phrase nominale arabe au présent…", "on n'emploie pas le verbe être", "le verbe être est obligatoire", "on met le verbe à la fin", "Pronom + attribut suffisent."]
    ]
  });

  /* ═══════════ LANGUES NATIONALES ═══════════ */
  L("4e-ln-alphabet", "4e", "ln", 1, "L'alphabet général des langues camerounaises (AGLC)", {
    acc: "ɛ, ɔ, ə, ŋ, ɓ : des lettres pour écrire nos langues.",
    intro: "Pour écrire les langues camerounaises de façon cohérente, linguistes et enseignants utilisent l'Alphabet général des langues camerounaises (AGLC), adopté en 1979. Il contient les lettres latines habituelles et des lettres spéciales pour des sons qui n'existent pas en français.",
    obj: ["présenter l'AGLC", "reconnaître ses voyelles et consonnes particulières", "écrire des mots de sa langue avec l'AGLC"],
    sit: "Sur l'enseigne d'un restaurant, tu lis « Ŋgɔ́n » et tu ne sais pas lire les lettres ŋ et ɔ.",
    tache: "Explique à quoi servent ces lettres et comment on les prononce.",
    p: [
      ["Qu'est-ce que l'AGLC ?", D("AGLC", "Alphabet général des langues camerounaises, adopté en 1979, qui fixe les lettres et les signes permettant d'écrire toutes les langues nationales.") +
        UL(["<strong>un son = une lettre</strong> (pas de lettres muettes) ;", "des lettres spéciales pour les sons propres à nos langues ;", "des accents pour noter les <strong>tons</strong>."]),
        "Un son, une lettre."],
      ["Voyelles et consonnes particulières", TB(["Lettre", "Son approximatif"], [["ɛ", "« è » ouvert (comme dans « mère »)"], ["ɔ", "« o » ouvert (comme dans « porte »)"], ["ə", "« e » de « le »"], ["ɨ, ʉ", "voyelles centrales, entre i et ou"], ["ŋ", "« ng » de l'anglais « sing »"], ["ɓ, ɗ", "b et d « implosifs » (on aspire l'air)"], ["ʼ", "coup de glotte (arrêt bref de la voix)"]]) +
        "<p>On trouve aussi des digrammes : <strong>gb</strong>, <strong>kp</strong>, <strong>ny</strong>, <strong>sh</strong>…</p>",
        "ɛ, ɔ, ə, ŋ, ɓ, ɗ, ʼ : des sons propres à nos langues."],
      ["Écrire avec l'AGLC", AS("Pour écrire un mot, prononce-le lentement, découpe-le en sons, puis choisis pour chaque son la lettre de l'AGLC.") +
        AT("Chaque langue n'utilise qu'une partie des lettres de l'AGLC : ton enseignant te donne l'alphabet propre à ta langue."),
        "Chaque langue choisit ses lettres dans l'AGLC."]
    ],
    rev: ["AGLC adopté en 1979.", "Un son = une lettre.", "Lettres spéciales : ɛ, ɔ, ə, ɨ, ʉ, ŋ, ɓ, ɗ, ʼ.", "Digrammes : gb, kp, ny, sh.", "Accents pour les tons."],
    exo: "<p>Écris avec l'AGLC trois mots de ta langue contenant ɛ, ɔ ou ŋ, et traduis-les.</p>",
    q: [
      ["L'AGLC a été adopté en…", "1979", "1884", "2010", "Par les linguistes camerounais."],
      ["La lettre ŋ se prononce…", "comme « ng » de « sing »", "comme « n » simple", "comme « gn »", "C'est une consonne nasale."],
      ["Le principe de l'AGLC est…", "un son = une lettre", "beaucoup de lettres muettes", "pas de voyelles", "L'écriture suit la prononciation."],
      ["La lettre ɔ correspond à…", "un « o » ouvert", "un « ou »", "un « a »", "Comme dans « porte »."]
    ]
  });

  L("4e-ln-orthographe", "4e", "ln", 2, "L'orthographe des langues camerounaises", {
    acc: "Bien écrire sa langue : tons, séparation des mots, majuscules.",
    intro: "Connaître l'alphabet ne suffit pas : il faut aussi des règles d'orthographe pour que tous écrivent la même chose de la même façon. Ces règles concernent les tons, la séparation des mots et la ponctuation.",
    obj: ["noter les tons", "séparer correctement les mots", "appliquer les règles de majuscules et de ponctuation"],
    sit: "Deux élèves écrivent le même mot de leur langue de deux façons différentes, l'un avec des accents, l'autre sans.",
    tache: "Explique pourquoi il faut noter les tons et propose l'écriture correcte.",
    p: [
      ["Noter les tons", TB(["Ton", "Signe", "Exemple de marque"], [["haut", "accent aigu", "á"], ["bas", "accent grave", "à"], ["moyen", "macron (ou rien selon la langue)", "ā"], ["montant", "caron", "ǎ"], ["descendant", "accent circonflexe", "â"]]) +
        "<p>Dans une langue à tons, deux mots peuvent avoir les mêmes lettres et un sens différent : seul le ton les distingue.</p>",
        "Le ton fait partie du mot : on l'écrit."],
      ["Séparer les mots", UL(["on écrit séparément les mots qui ont un sens propre (nom, verbe, adjectif) ;", "on écrit attachés les affixes (préfixes, suffixes) à leur base ;", "on suit les règles fixées pour sa langue par les comités de langue."]),
        "Affixe attaché, mot séparé."],
      ["Majuscules et ponctuation", UL(["majuscule au début de la phrase et aux noms propres ;", "ponctuation comme en français : point, virgule, point d'interrogation."]) +
        AS("Relis toujours ton texte à voix haute pour vérifier les tons."),
        "Majuscules et ponctuation comme en français."]
    ],
    rev: ["Tons notés par des accents : aigu (haut), grave (bas), etc.", "Le ton distingue des mots.", "Affixes attachés, mots séparés.", "Majuscules et ponctuation comme en français."],
    exo: "<p>Trouve dans ta langue deux mots qui ne se distinguent que par le ton et écris-les correctement.</p>",
    q: [
      ["Le ton haut est noté par…", "un accent aigu", "un accent grave", "un point", "á."],
      ["Pourquoi écrire les tons ?", "ils distinguent des mots", "pour décorer", "ils sont facultatifs partout", "Le sens peut changer."],
      ["Un préfixe s'écrit…", "attaché à sa base", "séparé de sa base", "en majuscule", "Il fait partie du mot."],
      ["Un nom propre commence par…", "une majuscule", "une minuscule", "un accent", "Comme en français."]
    ]
  });
})();
