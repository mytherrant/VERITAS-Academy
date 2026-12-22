/* Leçons rédigées VÉRITAS — sciences, lot 2 (6e, 5e, 4e, Tle C, Tle D). Animations : 91-animations-2.js */
/* (leçon intermédiaire : source privée) */

/* (leçon intermédiaire : source privée) */

/* (leçon intermédiaire : source privée) */

VRT_L("tle-maths-binaire", {
  c: "Tle C", m: "maths", cle: "Numération binaire et numération décimale", titre: "Numération binaire et numération décimale", duree: 20,
  accroche: "Ton téléphone ne compte qu'avec 0 et 1. Apprends sa langue.",
  intro: "Tous les ordinateurs représentent les nombres avec deux chiffres seulement : 0 et 1. C'est la numération binaire, ou en base 2.",
  objectifs: ["écrire un entier en base 2", "convertir de la base 2 vers la base 10", "comprendre l'unicité de l'écriture"],
  parties: [
    { t: "Le principe", html: "<p>En base 10, chaque rang vaut 10 fois le précédent : unités, dizaines, centaines… En base 2, chaque rang vaut <strong>2 fois</strong> le précédent : 1, 2, 4, 8, 16, 32…</p><p class='formule'>1101₂ = 1×2³ + 1×2² + 0×2¹ + 1×2⁰ = 8 + 4 + 0 + 1 = 13</p>", retenir: "En base 2, les rangs sont les puissances de 2." },
    { t: "De la base 10 à la base 2", html: "<p>On divise successivement par 2 et on lit les restes <strong>de bas en haut</strong> :</p><div class='ex'><b>Exemple : 45</b>45 = 2×22 + <b>1</b> ; 22 = 2×11 + <b>0</b> ; 11 = 2×5 + <b>1</b> ; 5 = 2×2 + <b>1</b> ; 2 = 2×1 + <b>0</b> ; 1 = 2×0 + <b>1</b>. Donc 45 = 101101₂.</div>", retenir: "Divisions successives par 2, restes lus de bas en haut." },
    { t: "Pourquoi l'écriture est unique", html: "<p>Tout entier naturel non nul s'écrit de façon <strong>unique</strong> sous la forme Σ aᵢ 2ⁱ avec aᵢ ∈ {0 ; 1} et le premier chiffre égal à 1. Cela découle de l'unicité du quotient et du reste dans la division euclidienne par 2.</p><div class='savais'><b>Le savais-tu ?</b>Un octet (8 chiffres binaires) code les entiers de 0 à 255, car 11111111₂ = 2⁸ − 1.</div>", retenir: "Écriture binaire unique, conséquence de la division euclidienne." }
  ],
  revision: ["Base 2 : chiffres 0 et 1, rangs = puissances de 2.", "Base 2 → base 10 : somme des puissances de 2 où le chiffre vaut 1.", "Base 10 → base 2 : divisions par 2, restes de bas en haut.", "Unicité : division euclidienne.", "Un octet : 0 à 255."],
  exo: "<p>Convertis 100 en base 2, puis 1011011₂ en base 10. <em>(1100100₂ ; 91)</em></p>",
  quiz: [
    { q: "1010₂ vaut…", r: ["10", "5", "12"], b: 0, e: "8 + 2 = 10." },
    { q: "13 en base 2 :", r: ["1101", "1011", "1110"], b: 0, e: "8 + 4 + 1." },
    { q: "Le plus grand entier sur 8 bits :", r: ["256", "255", "128"], b: 1, e: "2⁸ − 1." }
  ],
  examen: { t: "Annales du BAC C : arithmétique", href: "/corriges/" }
});

VRT_L("tle-svt-osmose", {
  c: "Tle D", m: "svt", cle: "Échanges d’eau", titre: "Les échanges d'eau entre la cellule et son milieu", duree: 20,
  accroche: "Un globule rouge qui gonfle ou se ratatine : c'est l'osmose.",
  intro: "Plongés dans l'eau pure, les globules rouges éclatent ; dans de l'eau très salée, ils se ratatinent. Pourquoi ? Parce que l'eau traverse la membrane selon les concentrations.",
  objectifs: ["définir l'osmose", "prévoir le comportement d'une cellule selon le milieu", "décrire turgescence et plasmolyse"],
  parties: [
    { t: "L'osmose", html: "<div class='def'><b>Définition</b>L'osmose est le passage de l'eau à travers une membrane semi-perméable, du milieu le <strong>moins concentré</strong> en substances dissoutes vers le milieu le <strong>plus concentré</strong>.</div><ul><li>Milieu <strong>hypotonique</strong> : moins concentré que la cellule → l'eau entre.</li><li>Milieu <strong>isotonique</strong> : même concentration → pas de mouvement net.</li><li>Milieu <strong>hypertonique</strong> : plus concentré → l'eau sort.</li></ul>", retenir: "L'eau va vers le milieu le plus concentré." },
    { t: "La cellule animale", html: "<p>Le globule rouge est en équilibre dans une solution de chlorure de sodium à environ <strong>9 g/L</strong> (isotonique au plasma). En milieu hypotonique, il gonfle puis éclate : c'est l'<strong>hémolyse</strong>. En milieu hypertonique, il perd de l'eau et se <strong>ratatine</strong>.</p>", retenir: "9 g/L de NaCl : le globule rouge reste intact." },
    { t: "La cellule végétale", html: "<p>La paroi empêche la cellule végétale d'éclater. En milieu hypotonique, la vacuole se remplit : la cellule est <strong>turgescente</strong>. En milieu hypertonique, la vacuole se vide et la membrane se décolle de la paroi : c'est la <strong>plasmolyse</strong>.</p><div class='savais'><b>Le savais-tu ?</b>Une salade arrosée redevient croquante grâce à la turgescence de ses cellules.</div>", retenir: "Turgescence en milieu hypotonique, plasmolyse en milieu hypertonique." }
  ],
  revision: ["Osmose : l'eau va du moins concentré au plus concentré.", "Hypo / iso / hypertonique.", "Globule rouge : hémolyse (hypo), ratatinement (hyper), intact à 9 g/L.", "Cellule végétale : turgescence (hypo), plasmolyse (hyper)."],
  exo: "<p>On place des cellules d'épiderme d'oignon rouge dans une solution de saccharose concentrée. Décris et explique ce qu'on observe au microscope.</p>",
  quiz: [
    { q: "Dans de l'eau pure, un globule rouge…", r: ["se ratatine", "éclate", "ne change pas"], b: 1, e: "Milieu hypotonique : l'eau entre, hémolyse." },
    { q: "La plasmolyse s'observe en milieu…", r: ["hypotonique", "isotonique", "hypertonique"], b: 2, e: "La vacuole perd son eau." },
    { q: "L'eau se déplace vers le milieu…", r: ["le moins concentré", "le plus concentré", "le plus chaud"], b: 1, e: "C'est la définition de l'osmose." }
  ]
});
