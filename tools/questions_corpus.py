# -*- coding: utf-8 -*-
"""Des questions qui partent du TEXTE (28/12/2026).

Le corpus libre portait 193 questions types pour 6 000 emplacements ; beaucoup
ne convenaient pas (« trois conseils pour bien utiliser le telephone portable »
sous un texte sur Rabelais, « transforme trois ordres » sous un recit).
Ici, on garde ce qui convient et on remplace le reste :
  comprehension 1 : gardee (question d'ensemble, valable pour tout texte) ;
  comprehension 2 et 3, langue 1 et 2 : elles CITENT le passage, et ne sont
    posees que si le fait de langue vise a ete trouve dans le texte ;
  production : gardee (elle suit le module officiel), sauf si elle suppose un
    dialogue, un recit ou une lettre que le texte n'est pas.

Non touches : les sujets de contraction et les lettres, deja justes.
Le nombre de questions reste le meme (3 + 3) : les epreuves deja composees
retiennent leurs points par rang.

  pip install spacy wordfreq ; python -m spacy download fr_core_news_md
  python tools/questions_corpus.py api/data/corpus_libre.json [--ecrire] [--voir N]

A passer UNE fois sur le corpus d'origine. tests/banc_questions_corpus.cjs
verifie ensuite que chaque citation est bien dans son texte.
"""
import json, re, sys, random
import spacy
from wordfreq import zipf_frequency

FORTE = re.compile(r'(?<=[.!?…;:])\s+(?=[«»"“—–\-]?\s*[A-ZÀÂÉÈÊÎÔÛÇŒ«“"])|(?<=[;:])\s+')
ABREV = re.compile(r'(\b(?:M|MM|Mr|St|etc|[A-Z])\.)\s$')

def net(s):
    s = s.strip()
    s = re.sub(r'^[«»"“”—–\-\s,;:.…!?]+', '', s)
    s = re.sub(r'[«»"“”—–\-\s,;:.]+$', '', s).strip()
    return re.sub(r"[,;]? (?:et|ou|mais|que|qui|dont|car|puis|de|à|ni|si|comme)$", '', s).strip(' ,;:')

# Une phrase isolee commence rarement bien par un de ces mots.
ACCROCHE = re.compile(r"^(et|mais|car|or|donc|puis|alors|que|qu'|qu’|qui|dont|où|ou|ni|lequel|laquelle|si bien)\b", re.I)

SUB = re.compile(r"^(comme|si|s'il|s’il|quand|lorsqu|quoiqu|puisqu|bien qu|afin|pour|considérant|en |après|dès|tandis|à |de |sans )", re.I)

class Texte:
    def __init__(self, f, nlp):
        self.f, self.t = f, f['text'].replace('\u00a0', ' ').replace('\n', ' ')
        self.doc = nlp(self.t)
        self.noms = self.locuteurs(); self.mini = 28
        self.ph = self.phrases()
        if len(self.ph) < 4: self.mini = 14; self.ph = self.phrases()
        self.dialogue = len(self.noms[1]) >= 2 or len(re.findall(r'(?:^|[.!?…»:] )[—–-] ?[A-ZÀÉÈÊÇ]', self.t)) >= 2 or len(re.findall('«', self.t)) >= 3
        ps = {w.text for w in self.doc if w.pos_ == 'VERB' and w.morph.get('Mood') == ['Ind'] and set(w.morph.get('Tense')) & {'Imp', 'Past'}}
        self.recit = len(ps) >= 5

    # Personnages de theatre : « HARPAGON », ou « Harpagon » devant une replique.
    def locuteurs(self):
        maj = re.findall(r"(?:(?<=[.!?…)»] )|^)([A-ZÀÂÉÈÊÎÔÛÇ][A-ZÀÂÉÈÊÎÔÛÇ’' \-]{2,28}?)(?=[ ,.–(]+(?:[A-ZÀÂÉÈÊ][a-zàâéèêîôûç’'!]|[AÀÔOY] |[(–]|[a-z]))", self.t)
        c = {}
        for m in maj:
            m = m.strip(" ’'-")
            if len(m) > 2 and m not in ('NON', 'OUI'): c[m] = c.get(m, 0) + 1
        l = [k for k, v in c.items() if v >= 2]
        if len(l) >= 2: return [k.title().replace('’S', '’s') if len(k.split()) < 3 else k.capitalize() for k in l], l
        c = {}
        for m in re.findall(r'(?:(?<=[.!?…] )|^)((?:(?:Le|La|Monsieur|Madame|Mademoiselle) )?[A-ZÉÈÀ][a-zéèêëàâîïôûç]{3,14}) (?=[A-ZÉÈÀÊÔ][a-zéèêëàâîïôûç’\']*[ ,!?])', self.t):
            c[m] = c.get(m, 0) + 1
        l = [k for k, v in c.items() if v >= (2 if ' ' in k else 3) and zipf_frequency(k.split()[-1].lower(), 'fr') < 5]
        return (l, l) if len(l) >= 2 else ([], [])

    def parole(self, i, bloc):
        av = self.t[:i]
        return bool(re.search(r'[—–] ?$', av) or re.match(r'\s*[—–«]', bloc) or av.count('«') > av.count('»') or len(self.noms[1]) >= 2)

    def propre(self, s):
        return not any(re.search(r'\b' + re.escape(n) + r'\b', s) for n in self.noms[1]) and not re.search(r'\b[A-ZÉÈÀ]{3,}\b', s) \
            and not re.search(r'\d\)|[()\[\]_]', s) and s.count('«') == s.count('»')

    # Passages citables : bornes naturelles seulement, jamais un mot coupe.
    def phrases(self):
        out, pos = [], 0
        for bloc in FORTE.split(self.t):
            i = self.t.find(bloc, pos); pos = i + len(bloc)
            if ABREV.search(self.t[:i][-6:]) or ABREV.search(bloc[-5:] + ' '): continue
            s = net(bloc)
            fin = bloc.rstrip()[-1:] if bloc.strip() else ''
            if len(s) > 135:            # trop long : on garde le premier membre
                m = [x.start() for x in re.finditer(r'[,;:]', s) if 45 <= x.start() <= 130]
                if not m: continue
                s, fin = net(s[:m[-1]]), '…'
            if len(s) < self.mini or '\n' in s or not self.propre(s): continue
            if fin in '!?' and not s.endswith(fin): s += ' ' + fin
            s = re.sub(r'\s*([!?])$', r' \1', s)
            if re.search(r'[«»"“”]', s): continue
            sp = self.doc.char_span(i, i + len(bloc), alignment_mode='expand')
            v = any(w.pos_ in ('VERB', 'AUX') and w.morph.get('VerbForm') == ['Fin'] for w in sp or [])
            out.append(dict(s=s, v=v, dit=self.parole(i, bloc), i=i, r=i / max(1, len(self.t)), fin=fin, dur=bool(ACCROCHE.match(s))))
        return out

def poids(p, n):
    """Une phrase vaut d'etre questionnee si elle porte des mots pleins."""
    mots = re.findall(r"[a-zàâéèêëîïôûùç]{4,}", p['s'].lower())
    rares = sum(1 for m in mots if 2.2 < zipf_frequency(m, 'fr') < 4.6)
    return rares + (1.2 if p['fin'] in '!?' else 0) - (2.5 if p['dur'] else 0) - (3 if p['fin'] == '…' else 0) - (3 if SUB.match(p['s']) else 0) - (0 if p['v'] else 4) - abs(len(p['s']) - 80) / 60 + ((n * 7 + p['i']) % 5) / 10

def choisir(T, a, b, pris):
    l = [p for p in T.ph if a <= p['r'] <= b and p['s'] not in pris and p['fin'] not in ':']
    if not l: return None
    p = max(l, key=lambda p: poids(p, T.f['n'])); pris.add(p['s']); return p

def q(s): return '« ' + s + ' »'

NON_EPI = set('revis jusques quéque autre autres même mêmes certain certains certaine certaines divers diverses aucun aucune aucunes aucuns plusieurs chaque quelle quelles quels toute toutes seule seules seuls telle telles deuxième dernier'.split())
def a_epi(x): return x not in NON_EPI

def faits(T):
    """Faits de langue TROUVES : liste de (cle, question tu, question vous)."""
    d, t, out = T.doc, T.t, []
    # Comparaison
    for m in re.finditer(r"((?:[\w’'\-]+,? ){2,5})(comme (?:un|une|des) (?:[\w’'\-]+)(?: [\w’'\-]+){0,3}?)(?=[,.;:!?])", t):
        av = re.search(r'[^.!?;:,«»—–]*$', t[:m.start()]).group(0)
        s = net(av + m.group(0)) if len(av) + len(m.group(0)) < 115 else '… ' + net(m.group(0))
        apres = [w for w in d.char_span(m.start(2), m.end(2), alignment_mode='expand') or [] if w.pos_ in ('VERB', 'AUX') and 'Fin' in w.morph.get('VerbForm')]
        if T.propre(s) and not apres and not re.search(r'\b(eu|ai|as|a|avait|avais|ont|avaient|est|était|sont) comme un', s) and len(s) < 118:
            out.append(('comparaison', f"Dans {q(s)}, qui ou quoi est comparé, et à quoi ? Quelle idée cette image fait-elle passer ?")); break
    # Imperatif
    vu = []
    for w in d:
        deb = w.i == 0 or d[w.i - 1].text in '.!?…;:,—–«' or d[w.i-1].text in ('Ah','Oh','Allons','donc')
        if deb and re.match(r"^[A-Za-zéèêàçî]+(ez|ons)$", w.text) and w.pos_ in ('VERB', 'AUX') and (w.i + 1 >= len(d) or d[w.i + 1].text.lower() not in ('-vous', '-nous', 'vous-', 'vous', 'nous')) and w.text.lower() not in ('allons', 'assez', 'chez', 'voyons'):
            if w.text.lower() not in vu: vu.append(w.text.lower())
    if len(vu) >= 2:
        out.append(('imperatif', f"{q(vu[0])}, {q(vu[1])} : à quel mode sont ces verbes ? S’agit-il d’un ordre, d’un conseil ou d’une prière ? @Justifie@ par le contexte."))
    # Imparfait / passe simple
    imp, ps = [], []
    for w in d:
        if w.pos_ not in ('VERB',) : continue
        x, m = w.text.lower(), w.morph
        if 'Imp' in m.get('Tense') and 'Ind' in m.get('Mood') and re.search(r'(ait|aient)$', x) and not re.search(r'rai(t|ent)$', x) and x not in imp: imp.append(x)
        if 'Past' in m.get('Tense') and 'Ind' in m.get('Mood') and re.search(r'([^aeiou]a|èrent|[^a]it|irent|urent|ut|int|inrent)$', x) and x not in ps and not re.search(r'(ait|dit|ourt)$', x): ps.append(x)
    if len(imp) >= 2 and len(ps) >= 2:
        out.append(('temps', f"Pourquoi l’imparfait dans {q(imp[0])} et {q(imp[1])}, mais le passé simple dans {q(ps[0])} et {q(ps[1])} ?"))
    elif len(imp) >= 4:
        out.append(('imparfait', f"{q(imp[0])}, {q(imp[1])}, {q(imp[2])} : quel est ce temps ? @Dis@ quelle valeur il prend dans ce passage."))
    # Questions
    for p in T.ph:
        if p['fin'] == '?' and len(p['s']) < 115:
            out.append(('interrogation', f"{q(p['s'])} : attend-on vraiment une réponse ? @Explique@ l’effet de cette question.")); break
    for p in T.ph:
        if p['fin'] == '!' and len(p['s']) < 115:
            out.append(('exclamation', f"Quel sentiment l’exclamation {q(p['s'])} traduit-elle ? @Montre@ quels mots le font sentir.")); break
    # Liens logiques, cites dans leur membre de phrase
    LIENS = [('cependant', None), ('pourtant', None), ('toutefois', None), ('néanmoins', None), ('puisque', None), ('parce que', None), ('afin que', None), ('quoique', None), ('bien que', None), ('si bien que', None), ('en effet', None), ('car', None), ('mais', None)]
    lies = []
    for l, _ in LIENS:
        m = re.search(r'(?<![\w’\'])(?<!faut )(?<!si )(?<!est )(?<!sont )' + l + r"(?= [\wàâéèêîôû’']+)((?: [\wàâéèêëîïôûùç’'\-]+){3,9})", t, re.I)
        if m and T.propre(m.group(0)): lies.append((l, net(m.group(0)), m.start()))
    lies = [x for k, x in enumerate(lies) if k == 0 or abs(x[2] - lies[0][2]) > 60]
    if len(lies) >= 2:
        (a, A, _), (b, B, _) = lies[0], lies[1]
        out.append(('liens', f"Quel lien logique exprime {q(a)} dans {q(A + '…')} ? Et {q(b)} dans {q(B + '…')} ?"))
    # Groupes nominaux : epithete
    ep = []
    for w in d:
        if w.dep_ == 'amod' and w.pos_ == 'ADJ' and w.head.pos_ == 'NOUN' and abs(w.i - w.head.i) == 1 and w.text.isalpha() and w.head.text.isalpha() \
                and w.text.islower() and w.head.text.islower() and 2.6 < zipf_frequency(w.text, 'fr') < 4.9 and len(w.text) > 4 \
                and not re.search(r'(ième|ier|er|ez)$', w.text) and w.text not in ('point', 'quelque', 'pareil', 'pareille') \
                and zipf_frequency(w.head.text, 'fr') > 2.6 and not re.search(r'(rai|ez|ais|ait|aient)$', w.head.text) and a_epi(w.text):
            a, b = sorted((w, w.head), key=lambda z: z.i)
            s = a.text + ' ' + b.text
            if s not in ep: ep.append(s)
    if len(ep) >= 3:
        k = [ep[0], ep[len(ep) // 2], ep[-1]]
        out.append(('epithetes', f"Dans {q(k[0])}, {q(k[1])} et {q(k[2])}, @relève@ les adjectifs. Que perdrait le texte si on les supprimait ?"))
    # Relatives
    for m in re.finditer(r"\b(?:un|une|le|la|les|des|ce|cette|ces|son|sa|ses) ([a-zàâéèêëîïôûç’']+)(?: [a-zàâéèêëîïôûç]+)? (qui|que|dont) ((?:[\wàâéèêëîïôûùç’'\-]+ ?){3,9})(?=[,.;:!?])", t):
        sp = d.char_span(m.start(2), m.end(2))
        if sp and sp[0].pos_ == 'PRON' and T.propre(m.group(0)) and len(m.group(0)) < 95:
            out.append(('relative', f"@Repère@ la subordonnée relative dans {q(net(m.group(0)))}. Quel nom complète-t-elle, et qu’en apprend-on ?")); break
    return out

def rares(T):
    l = {}
    for w in T.doc:
        x = w.text
        if w.pos_ in ('NOUN', 'ADJ') and x.isalpha() and x.islower() and 5 <= len(x) <= 14 and 'oi' not in x[-5:] and not re.search(r'(ait|aient|ais|ez|er|ir|ant|ai|èrent|it|ut|rent|ons|a|sse)$', x):
            z = zipf_frequency(x, 'fr')
            if 1.7 < z < 3.3 and x not in l and x not in NON_EPI: l[x] = z
    return sorted(l, key=l.get)[:8]

PREF = {'NARRATIF': ['temps', 'comparaison', 'relative', 'epithetes', 'exclamation', 'interrogation', 'liens', 'imparfait', 'imperatif'],
        'DESCRIPTIF': ['epithetes', 'comparaison', 'imparfait', 'relative', 'temps', 'liens', 'exclamation', 'interrogation', 'imperatif'],
        'POÉTIQUE': ['comparaison', 'exclamation', 'epithetes', 'interrogation', 'imperatif', 'relative', 'imparfait', 'temps', 'liens'],
        'DIALOGUE': ['interrogation', 'exclamation', 'imperatif', 'liens', 'comparaison', 'relative', 'epithetes', 'temps', 'imparfait'],
        'ARGUMENTATIF': ['liens', 'interrogation', 'comparaison', 'exclamation', 'relative', 'imperatif', 'epithetes', 'temps', 'imparfait'],
        'EXPLICATIF': ['liens', 'relative', 'comparaison', 'interrogation', 'epithetes', 'exclamation', 'temps', 'imparfait', 'imperatif'],
        'INJONCTIF': ['imperatif', 'interrogation', 'exclamation', 'liens', 'comparaison', 'relative', 'epithetes', 'temps', 'imparfait']}

# Productions qui supposent une forme precise de texte.
SI_DIALOGUE = re.compile(r'réplique suivante|Prolonge l’échange|Transpose ce dialogue|Réécris cet échange|Mets cette scène|voix\.|passage dialogué')
SI_RECIT = re.compile(r'même épisode|suite de ce récit|précéder cet extrait|Récris ce passage|suite de l’extrait')
SI_THESE = re.compile(r'thèse de l’auteur|thèse de ce texte|position contraire')

def production(T, vieux, cible, n):
    c = q(cible)
    # sujet lie a un type que la fiche n'a plus, hors de l'axe ou de la sequence qui l'enseigne
    ty, gr = T.f['type'], T.f['group']
    if (ty != 'EXPLICATIF' and 'explicatif' not in gr and vieux.startswith('Explique à ton tour')) or \
       (ty != 'INJONCTIF' and not gr.startswith('Axe') and re.search(r'mode d’emploi|règlement de|consigne|notice', vieux)):
        return {'POÉTIQUE': "Choisis six vers du poème et apprends-les par cœur ; prépare-en la diction.",
                'NARRATIF': f"Raconte, en une quinzaine de lignes, un épisode qui pourrait se terminer par {c}.",
                'DIALOGUE': "Imagine la suite de cette scène en six répliques.",
                'DESCRIPTIF': "Décris un lieu que tu connais bien, d’abord le matin, puis à la tombée de la nuit.",
                'EXPLICATIF': "Explique ce texte à un plus jeune, en un paragraphe et avec un exemple de la vie courante.",
                }.get(ty, "Construis un paragraphe argumenté sur le thème de ce texte : thèse, argument, exemple, conclusion.")
    if ty != 'INJONCTIF': vieux = vieux.replace('Rédige à ton tour une consigne', 'Rédige une consigne')
    if SI_DIALOGUE.search(vieux) and not T.dialogue:
        return "Imagine un échange de six répliques entre deux personnes qui ne sont pas du même avis sur le sujet de ce texte."
    if SI_RECIT.search(vieux) and not T.recit:
        return f"Raconte, en une quinzaine de lignes, un épisode qui pourrait se terminer par {c}."
    if SI_THESE.search(vieux) and T.recit:
        return "Construis un paragraphe argumenté sur le thème de ce texte : idée, argument, exemple, conclusion."
    if vieux.startswith('Construis un paragraphe argumenté'): return "Construis un paragraphe argumenté sur le thème de ce texte : thèse, argument, exemple, conclusion."
    if 'en reprenant ce procédé' in vieux: return "Décris à ton tour un lieu de ton quartier, avec au moins une comparaison et trois adjectifs bien choisis."
    if vieux.startswith('Décris le même lieu'): return "Décris un lieu que tu connais bien, d’abord le matin, puis à la tombée de la nuit."
    if vieux.startswith('Choisis une strophe'): return "Choisis six vers du poème et apprends-les par cœur ; prépare-en la diction."
    if 'explicatif en une notice' in vieux: return "Explique ce texte à un plus jeune, en un paragraphe et avec un exemple de la vie courante."
    if vieux.startswith('Transforme cette lettre'): return f"Imagine la réponse que recevrait la phrase {c}, en une dizaine de lignes."
    return vieux

def metre(T):
    """Deux vers qui se suivent, pour compter les syllabes sur piece."""
    if T.f['type'] != 'POÉTIQUE': return None
    v = [x.strip() for x in re.split(r'\s+(?=[A-ZÀÂÉÈÊÎÔÛÇ])|\n', T.t)]
    noms = {w.text for w in T.doc if w.pos_ == 'PROPN'}
    for a, b in zip(v[1:], v[2:]):
        if 26 <= len(a) <= 52 and 26 <= len(b) <= 52 and abs(len(a) - len(b)) < 9 and T.propre(a) and T.propre(b) and re.split(r'\W', b)[0] not in noms and not re.search(r'[«»—–"]', a + b):
            return f"Compte les syllabes de ces deux vers : {q(a.strip(' ,;:'))} et {q(b.strip(' ,;:'))}. Le mètre est-il le même ? Comment l’appelle-t-on ?"

# Releves faux, ecartes a la relecture du 28/12/2026 (numero de fiche).
ECARTES = {
 'relative': {14,67,78,97,126,169,184,188,198,249,286,338,340,372,381,408,421,423,429,438,482,489,519,584,593,612,616,640,670,676,692,695,700,703,743,750,794,981,1020,1029},
 'epithetes': {94,133,180,189,223,286,287,316,322,340,349,370,371,372,392,419,436,464,505,631,696,743,862,869,874,1021,1032,1066,1073},
 'comparaison': {23,39,42,45,46,57,148,194,228,315,406,434,439,447,479,569,575,582,598,601,608,620,622,626,644,675,720,758,761,799,867,919,940,1033},
 'imparfait': {515},
}
# Deux poemes sans ponctuation : questions ecrites a la main.
MAIN = {
 4: (["Qui dit « je » et à qui parle-t-il ? Relève deux mots qui le montrent.", "Relève les mots de la nuit et de l’ombre. Quel effet produisent-ils dans ce poème d’amour ?"],
     ["Dans « Toute la nuit je t’ai regardée », quels mots désignent celui qui parle et celle à qui il parle ?", "Le poème n’a presque pas de ponctuation. Lis-le à voix haute : où fais-tu une pause, et pourquoi ?"]),
 806: (["À qui s’adresse ce poème ? Quel mot, répété au début des vers, le montre ?", "À quoi la personne aimée est-elle comparée dans « Tu es l’eau détournée de ses abîmes » et « Tu es la terre qui prend racine » ?"],
       ["« Tu te lèves l’eau se déplie » : quels mots relient la personne et l’eau ? Que devient le monde quand elle bouge ?", "Relève trois vers qui commencent par « Tu ». Quel effet produit cette reprise ?"]),
}

def coupe(s): return [x.strip() for x in re.split(r'\s*\d\)\s*', s) if x.strip()]

def composer(f, nlp):
    T = Texte(f, nlp); n = f['n']; ty = f['type']; pris = set(); noms = T.noms[0]
    vc, ve = coupe(f['comprehension']), coupe(f['exploitation'])
    if len(vc) != 3 or len(ve) != 3: return None
    P = lambda l: ' '.join(f"{i}) {x}" for i, x in enumerate(l, 1))
    if n in MAIN: return P([vc[0]] + MAIN[n][0]), P(MAIN[n][1] + [ve[2]])
    fin = choisir(T, .66, 1, pris); mil = choisir(T, .1, .66, pris) or choisir(T, 0, 1, pris); autre = choisir(T, 0, 1, pris)
    if not mil: return None
    fin = fin or autre or mil; autre = autre or fin
    if fin is mil: return None
    R = rares(T); m, z = q(mil['s']), q(fin['s'])
    # ── Comprehension
    if len(noms) >= 2 and n % 2: c2 = f"Que veut {noms[0]} ? Que veut {noms[1]} ? Appuie-toi sur leurs paroles."
    elif len(R) >= 2 and n % 3 == 0: c2 = f"Explique, d’après le contexte, les mots {q(R[0])} et {q(R[1])}."
    elif T.dialogue and mil['dit'] and (len(noms) >= 2 or re.search(r"\b(je|j['’]|tu|vous|nous|moi)\b|[!?]$", mil['s'], re.I)) and not re.search(r'\b(dit|reprit|répondit|fit|demanda|voyait)\b', mil['s']): c2 = [f"Qui dit {m} ? À qui, et dans quelle situation ?", f"Que veut faire comprendre celui qui dit {m} ?"][n % 2]
    else: c2 = [f"Explique avec tes propres mots : {m}.", f"Que faut-il comprendre par {m} ? Aide-toi de ce qui précède et de ce qui suit.", f"Relis {m}. Quel renseignement ou quelle idée cette phrase apporte-t-elle ?"][n % 3]
    if fin['fin'] == '!': c3 = f"Quel sentiment se devine dans {z} ? Appuie-toi sur un mot précis."
    elif fin['fin'] == '?': c3 = f"Que répondrais-tu à la question {z} ? Appuie-toi sur le texte."
    elif fin['r'] < .6: c3 = f"Quel mot te paraît le plus important dans {z} ? Justifie ton choix."
    else: c3 = [f"Vers la fin, on lit : {z}. Qu’est-ce que cela ajoute à ce qui précède ?", f"Quel mot te paraît le plus important dans {z} ? Justifie ton choix.", f"{z} : est-ce un fait, une opinion, un sentiment ou une description ? Justifie."][n // 2 % 3]
    # ── Langue
    F = {}
    for k, x in faits(T):
        if n not in ECARTES.get(k, ()): F.setdefault(k, x)
    ordre = [k for k in PREF[ty] if k in F]
    if len(ordre) > 2 and n % 2: ordre = ordre[1:] + ordre[:1]
    if 'comparaison' in ordre: ordre.remove('comparaison'); ordre.insert(0, 'comparaison')
    dits = c2 + c3
    # une meme phrase n'est pas questionnee deux fois
    e = [x for x in (F[k] for k in ordre) if not any(g in dits for g in re.findall(r'« (.{18,}?) »', x))]
    v = metre(T)
    if v: e.insert(0 if n % 2 else 1, v)
    if len(R) >= 4 and q(R[-1]) not in dits: e.append(f"Donne un synonyme ou une définition pour {q(R[-1])} et {q(R[-2])}, puis écris une phrase avec chacun.")
    # une phrase citee dans une question ne resert pas dans une autre
    def longues(x): return [g.strip('… ') for g in re.findall(r'« (.{15,}?) »', x)]
    pris2, bons = longues(dits), []
    def libre(x): return not any(g in h or h in g for g in longues(x) for h in pris2)
    def garder(x):
        if len(bons) < 2 and libre(x): bons.append(x); pris2.extend(longues(x))
    for x in e: garder(x)
    for p in sorted(T.ph, key=lambda p: -poids(p, n) + (5 if p['fin'] == '…' else 0)):
        if len(bons) >= 2: break
        if p['v'] and not p['dur'] and not SUB.match(p['s']): garder(["Relève les verbes conjugués dans %s et donne leur temps et leur sujet.", "Reformule %s en gardant le sens mais en changeant la construction."][any('Relève les verbes' in b for b in bons)] % q(p['s']))
    sauf = any('verbes conjugués' in b for b in bons)
    for x in ("Relève dans le texte quatre verbes conjugués ; donne leur infinitif, leur temps et leur sujet.", "Relève dans le texte trois adjectifs et indique le nom que chacun précise.")[sauf:]: garder(x)
    e = [re.sub(r'@([^@]+)@', r'\1', x) for x in bons]
    return P([vc[0], c2, c3]), P(e + [production(T, ve[2], fin['s'], n)])

def main():
    ch = sys.argv[1]; items = json.load(open(ch, encoding='utf-8')); nlp = spacy.load('fr_core_news_md')
    fait, saute = [], []
    # --seules 12,45 : ne recomposer que ces fiches
    seules = set(map(int, sys.argv[sys.argv.index('--seules') + 1].split(','))) if '--seules' in sys.argv else None
    for f in items:
        if seules is not None and f['n'] not in seules: continue
        if 'lettre' in f['group'].lower() or 'Contraction' in f['comprehension'] + f['exploitation']: continue
        r = composer(f, nlp)
        if r: f['comprehension'], f['exploitation'] = r; fait.append(f)
        else: saute.append(f['n'])
    print(len(fait), 'fiches ;', 'sans matiere :', saute)
    if '--voir' in sys.argv:
        random.seed(int(sys.argv[sys.argv.index('--voir') + 1]))
        for f in random.sample(fait, 22): print('\n#', f['n'], f['type'], f['level'], f['reference'], '\n C', f['comprehension'], '\n E', f['exploitation'])
    if '--ecrire' in sys.argv: open(ch, 'w', encoding='utf-8').write(json.dumps(items, ensure_ascii=False, separators=(',', ':')))
if __name__ == '__main__': main()
