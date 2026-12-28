/* ═══════════════════════════════════════════════════════════════════════════
   SEMAINE — de la progression à la leçon (28/12/2026)

   Les progressions disent QUOI enseigner chaque semaine ; les gabarits disent
   COMMENT ; le corpus donne les textes. Rien ne les reliait : l'enseignant
   lisait « Les expansions du nom (1h) » puis allait chercher seul son modèle
   parmi 23. Ce module fait le lien, à partir du seul intitulé.

   Fonctions PURES (ni DOM, ni état) : tests/banc_semaine_atelier.cjs les passe
   sur les 1 319 intitulés de progressions.js.
   ═══════════════════════════════════════════════════════════════════════════ */
(function (racine) {
  'use strict';

  function pli(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .toLowerCase().replace(/œ/g, 'oe').replace(/[’'`]/g, ' ').replace(/\s+/g, ' ').trim();
  }

  /* « (lh) », « (Ih) » : le 1 lu comme une lettre par la reconnaissance. */
  function chiffres(t) { return String(t || '').replace(/([(\s])[lI]\s?h(?=\s*\)?\s*\.?\s*$)/, '$11h'); }

  /* La durée est écrite dans l'intitulé : « (1h) », « 1 h », « (1 H) ». */
  function duree(t) {
    var m = /(?:^|[^\p{L}\d])\(?\s*(\d{1,2})\s*h(?:\s*(\d{2}))?\s*\)?\s*\.?\s*$/iu.exec(chiffres(t));
    return m ? m[1] + ' h' + (m[2] ? ' ' + m[2] : '') : '';
  }

  /* L'intitulé tel qu'on le lit : sans durée, sans puce, sans les coupures de
     mots laissées par le PDF d'origine (« intégratio n », « Compte- rendu »).
     On ne recolle que des coupures SÛRES : une fin isolée derrière un début
     de mot qui l'attend. */
  function nettoyer(t) {
    var s = chiffres(t).replace(/\s+/g, ' ').trim()
      .replace(/^[-•–:\s]+/, '')
      .replace(/(?:\s*\(?\s*\d{1,2}\s*h(?:\s*\d{2})?\s*\)?\s*\.?)+\s*$/i, '')
      .replace(/(\p{L}{2,}(?:tio|sio|xio))\s+(ns?)(?=$|[^\p{L}])/gu, '$1$2')
      .replace(/(\p{L}{3,}issa)\s+(ges?)(?=$|[^\p{L}])/gu, '$1$2')
      .replace(/([Cc]ompte|[Bb]ien)\s*-\s+(rendus?|être)/g, '$1-$2')
      .replace(/^L Arbre/, 'L’Arbre')
      .replace(/:\s*:/g, ':').replace(/\s+([,.)])/g, '$1').replace(/\(\s+/g, '(')
      .replace(/\s*[.,;:]+$/, '').trim();
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
  }

  /* L'ORDRE COMPTE : la première règle qui répond l'emporte. Du plus précis
     (le nom de l'exercice) au plus général (l'étude de la langue). */
  var COMMUN = [
    [/remediation|compte[- ]*rendu (de|du|des) (l |la |devoir|evaluation|copie)|erreurs recurrentes/, 'remediation'],
    [/integration/, 'integ']
  ];
  var PREMIER = COMMUN.concat([
    [/debat|expose|compte[- ]*rendu oral|recitation|declamation|dramatisation|comprehension orale|code oral|expression orale|entretien|non[- ]*verbale/, 'eo'],
    [/commentaire de l image|commenter une image/, 'eo'],
    [/lecture suivie|activites augurales|bilan de l etude|contes de korotou/, 'suivie'],
    [/lecture methodique/, 'lecture'],
    [/^le vocabulaire|^les? (type|forme)s? de phrase/, 'langue'],
    [/^(la |le |les |l )?(narration|description|dialogue|recit\b|lettre|requete|article de journal|portrait|argumentation|compte[- ]*rendu|resume|texte (narratif|descriptif|injonctif|explicatif|argumentatif|informatif)|rapport|cv\b|affiche)|redige|rediger|redaction|^produire|^raconter|^decrire|expression ecrite/, 'ee']
  ]);
  var SECOND = COMMUN.concat([
    [/augurale|paratexte|texte ouvroir|negociation du projet/, 'augurales'],
    [/lecture methodique/, 'lecture2'],
    [/groupement de textes?/, 'gt'],
    [/inscription de l oeuvre|contexte de l oeuvre/, 'contexte'],
    [/etude d ensemble|(bilan|evaluation) de l etude|personnages|forces agissantes|espace et (le )?temps/, 'etudeEnsemble'],
    [/commentaire (compose|litteraire)/, 'commentaire'],
    [/culture generale/, 'cultureGen'],
    [/dissertation/, 'dissertation'],
    [/^(la )?discussion/, 'discussion'],
    [/analyse (de|du) texte|contraction.*analyse/, 'analyse'],
    [/^contraction|resume/, 'resume'],
    [/lettre (officielle|administrative|de motivation|privee)|requete|\bcv\b|curriculum|rapport|proces[- ]verbal|note de service|entretien d embauche|textes? fonctionnel|article de journal/, 'ecritsPro'],
    [/iconique|image|affiche/, 'image'],
    [/expose|compte[- ]*rendu|note (de lecture|critique)|debat|autonome|declamation|controle de lecture/, 'exposeCR'],
    [/texte (argumentatif|narratif|descriptif|explicatif|injonctif|informatif|poetique|theatral|dialogue)|typologie|types? de textes?/, 'typologie']
  ]);

  /* `cls` = une classe de progressions.js (id). Rend un id de minesec.js. */
  function cycle(progId) {
    return /^(esg-[3-6]|est-[1-4]-annee)/.test(String(progId || '')) ? '1er' : '2nd';
  }
  /* Les œuvres intégrales du second cycle : la séance porte le titre de
     l'œuvre, et dit ensuite ce qu'on y fait. Sans autre précision, c'est une
     lecture méthodique. */
  var OEUVRES = /vieux negre|tribus de capitoline|lion et la perle|tartuffe|balafon|ngum ?a jemea|stances et poemes|petites gouttes|ville cruelle|coeur (du sahel|des (t)?enebres)|arbre fetiche|pere inconnu|korotou|oeuvre (poetique|theatrale|romanesque|integrale)/;
  function gabarit(titre, progId) {
    var t = pli(nettoyer(titre)), c = cycle(progId), L = c === '1er' ? PREMIER : SECOND, i;
    for (i = 0; i < L.length; i++) if (L[i][0].test(t)) return L[i][1];
    if (OEUVRES.test(t)) return c === '1er' ? 'suivie' : 'lecture2';
    return c === '1er' ? 'langue' : 'langue2';
  }

  /* Le type de texte qui sert la leçon, dans les mots du corpus. '' : tous. */
  function typeTexte(titre) {
    var t = pli(titre);
    if (/poe(me|sie|tique)|versification|recitation|declamation|stances/.test(t)) return 'POÉTIQUE';
    if (/dialogue|theat|replique|entretien|debat/.test(t)) return 'DIALOGUE';
    if (/argument|discussion|dissertation|contraction|resume|requete|motivation/.test(t)) return 'ARGUMENTATIF';
    if (/descri|portrait/.test(t)) return 'DESCRIPTIF';
    if (/narra|recit\b|raconter/.test(t)) return 'NARRATIF';
    if (/injonct|imperatif/.test(t)) return 'INJONCTIF';
    if (/explic|informatif/.test(t)) return 'EXPLICATIF';
    return '';
  }

  /* Le niveau d'un texte (« 3e », « 5e - 4e », « 1ere F/AF/CI - STT ») face à
     une classe : 2 = son niveau exact, 1 = une tranche qui la contient, 0 = non. */
  var RANGS = { '6e': 1, '5e': 2, '4e': 3, '3e': 4, '2nde': 5, 'seconde': 5, '1ere': 6, 'premiere': 6, 'tle': 7, 'terminale': 7 };
  function rangsNiveau(niveau) {
    return (pli(niveau).match(/\b(6e|5e|4e|3e|2nde|seconde|1ere|premiere|tle|terminale)\b/g) || []).map(function (x) { return RANGS[x]; });
  }
  function rangClasse(progId) {
    var m = /^est-([1-4])-annee/.exec(progId) || null;
    if (m) return +m[1];
    m = /^esg-([3-6])$/.exec(progId);
    return m ? 7 - m[1] : /seconde/.test(progId) ? 5 : /premiere/.test(progId) ? 6 : /terminale/.test(progId) ? 7 : 0;
  }
  function accord(niveau, progId) {
    var r = rangsNiveau(niveau), c = rangClasse(String(progId || ''));
    if (!r.length || !c) return 0;
    var a = Math.min.apply(null, r), b = Math.max.apply(null, r);
    return c < a || c > b ? 0 : a === b ? 2 : 1;
  }

  /* Les semaines d'une classe à la file, séquences confondues : « semaine
     précédente / suivante » ne doit pas s'arrêter au bord d'une séquence. */
  function semaines(cls) {
    var out = [];
    ((cls && cls.sequences) || []).forEach(function (sq) {
      (sq.semaines || []).forEach(function (w) { out.push({ seq: sq, w: w }); });
    });
    return out;
  }

  /* Ce qu'il y a à préparer une semaine donnée. `cle` identifie la leçon : le
     cours qu'on en tire la porte (cours.lecon), c'est ainsi qu'on le retrouve. */
  function lecons(progId, seq, w) {
    var vus = {}, L = [], ajouter = function (titre, brut, forcer) {
      var n = nettoyer(titre), k = pli(n);
      if (!n || n.length < 3 || vus[k]) return;
      vus[k] = 1;
      L.push({ titre: n, duree: duree(brut), gabarit: forcer || gabarit(n, progId), type: typeTexte(n),
        cle: progId + '|' + seq.num + '|' + w.n + '|' + k.slice(0, 80) });
    };
    (w.contenus || []).forEach(function (c) {
      /* Au 1er cycle, S4 et S6 SONT l'intégration et la remédiation ; au second
         cycle, elles portent aussi des leçons ordinaires : l'intitulé décide. */
      var fixe = cycle(progId) === '1er' && { integration: 'integ', remediation: 'remediation' }[w.type];
      if (!/^(nb\b|exemples ?de ?taches)/.test(pli(c))) ajouter(c, c, fixe || '');
    });
    if (!L.length && w.type === 'integration') ajouter('Activité d’intégration de la séquence ' + seq.num, '', 'integ');
    if (!L.length && w.type === 'remediation') ajouter('Compte rendu et remédiation de la séquence ' + seq.num, '', 'remediation');
    return L;
  }

  var API = { pli: pli, duree: duree, nettoyer: nettoyer, cycle: cycle, gabarit: gabarit,
    typeTexte: typeTexte, accord: accord, semaines: semaines, lecons: lecons };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  racine.VRT_SEMAINE = API;
})(typeof window !== 'undefined' ? window : globalThis);
