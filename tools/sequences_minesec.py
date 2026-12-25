"""Séquence officielle de chaque leçon, d'après les dates des fiches de progression du MINESEC.

Écrit, dans apprendre/progressions.js, un troisième élément par leçon : [rang, titre, séquence].
La fiche (minesec-ige.com/progression-sheets) donne à chaque leçon une période « 07/09/2026 - 11/09/2026 » ;
la séquence est celle du calendrier officiel où la période commence.
 - Une période qui couvre plusieurs séquences : ses leçons y sont réparties également, dans l'ordre.
 - Un trimestre daté d'un seul bloc : première moitié, seconde moitié (même règle que tools/sequentielles.cjs).
 - Une petite irrégularité de date ne fait jamais revenir en arrière ; une fiche dont les dates sont en
   désordre (le français) n'est pas utilisée : l'ancienne règle reste en place.
Le rang et le titre des leçons ne changent jamais.

Usage : python tools/sequences_minesec.py <fiches.json> [--controle]
fiches.json : { "6e|Géographie": [[n°, trimestre, période, chapitre, titre], …], … }"""
import datetime as dt, json, os, re, sys, unicodedata

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CIBLE = os.path.join(RACINE, "apprendre", "progressions.js")
# débuts des six séquences : même calendrier qu'apprendre/calendrier.js
DEBUTS = [dt.date(2026, 9, 7), dt.date(2026, 10, 19), dt.date(2026, 11, 30), dt.date(2027, 1, 25), dt.date(2027, 3, 8), dt.date(2027, 5, 3)]
SEUIL = 0.08   # au-delà de 8 % de retours en arrière, la fiche est jugée en désordre

def norme(t):
    t = unicodedata.normalize("NFD", t or "").encode("ascii", "ignore").decode().lower()
    t = re.sub(r"^\s*le[c]?on\s*n?[o]?\s*\d+\s*[:.\-]*\s*", "", t)
    return re.sub(r"[^a-z0-9]+", "", t)

def jour(s):
    j, m, a = s.strip().split("/")
    return dt.date(int(a), int(m), int(j))

def sequences(lignes):
    """Séquence (1 à 6) de chaque ligne de la fiche, ou None si ses dates sont inutilisables."""
    per = []
    for l in lignes:
        try: a, b = [jour(x) for x in l[2].split(" - ")]
        except ValueError: return None
        per.append((a, max(a, b)))
    if not per: return None
    recul = sum(1 for x, y in zip(per, per[1:]) if y[0] < x[0])
    if recul > max(1, SEUIL * len(per)): return None
    s, i = [], 0
    while i < len(per):
        j = i
        while j < len(per) and per[j] == per[i]: j += 1
        a = max(1, sum(per[i][0] >= d for d in DEBUTS))
        plus = sum(1 for q in range(a + 1, 7) if (per[i][1] - DEBUTS[q - 1]).days >= 21)
        s += [a + k * (plus + 1) // (j - i) for k in range(j - i)]
        i = j
    for k in range(1, len(s)): s[k] = max(s[k], s[k - 1])
    for t in (1, 3):   # le 3e trimestre finit souvent en avril : la séquence 6 peut rester sans leçon nouvelle
        ix = [k for k, v in enumerate(s) if v in (t, t + 1)]
        if len(ix) > 1 and len({s[k] for k in ix}) == 1:
            for n, k in enumerate(ix): s[k] = t if n < (len(ix) + 1) // 2 else t + 1
    return s

def main():
    src = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not src: sys.exit(__doc__)
    fiches = json.load(open(src[0], encoding="utf-8"))
    brut = open(CIBLE, encoding="utf-8", newline="").read()
    m = re.search(r"window\.VRT_PROG=(\{.*\});", brut, re.S)
    prog = json.loads(m[1])
    bilan = {"situees": 0, "gardees": [], "sans_fiche": [], "doublons": 0}
    for classe, mats in prog.items():
        for mat, chaps in mats.items():
            f = next((v for k, v in fiches.items() if k.split("|")[0] == classe and "Bilingue" not in k
                      and re.sub(r" \(\d.me\)$", "", k.split("|")[1]) == mat), None)
            lec = [l for ch in chaps for l in ch[1]]
            for l in lec: del l[2:]
            if not f: bilan["sans_fiche"].append(classe + "|" + mat); continue
            s = sequences(f) if mat != "Français" else None
            if not s: bilan["gardees"].append(classe + "|" + mat); continue
            # chaque leçon retrouve sa ligne par son titre, dans l'ordre ; à défaut, la séquence de la précédente
            places, libres, prec = [norme(l[4]) for l in f], set(range(len(f))), 1
            for l in lec:
                n = norme(l[1])
                k = next((k for k in sorted(libres) if places[k] == n), None)
                if k is not None: libres.discard(k); prec = s[k]
                elif n in places: prec = s[places.index(n)]; bilan["doublons"] += 1
                l.append(prec); bilan["situees"] += 1
    neuf = brut[:m.start(1)] + json.dumps(prog, ensure_ascii=False, separators=(",", ":")) + brut[m.end(1):]
    print("leçons situées par la date : %(situees)d · doublons de classe bilingue : %(doublons)d" % bilan)
    print("ancienne règle gardée (dates en désordre ou français) :", ", ".join(bilan["gardees"]) or "aucune")
    print("sans fiche :", len(bilan["sans_fiche"]), ", ".join(bilan["sans_fiche"]))
    if "--controle" not in sys.argv: open(CIBLE, "w", encoding="utf-8", newline="").write(neuf)

main()
