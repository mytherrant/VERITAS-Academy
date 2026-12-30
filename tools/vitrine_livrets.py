"""Leçons gratuites = vitrine (Jacques, 29/12/2026) : les chapitres les plus illustrés, de deux séquences ou domaines différents.
    python -X utf8 tools/vitrine_livrets.py --source <livrets> <id>             classement des chapitres
    python -X utf8 tools/vitrine_livrets.py --source <livrets> <id> --poser c04,c12   écrit « libre » dans plan.json
Le classement compte photos et dessins ; le choix final se fait À L'ŒIL."""
import argparse, json, re, sys
from pathlib import Path
sys.stdout.reconfigure(encoding="utf-8")
p = argparse.ArgumentParser(); p.add_argument("id"); p.add_argument("--source", required=True); p.add_argument("--poser", default=""); a = p.parse_args()
D = Path(a.source) / a.id; f = D / "plan.json"; brut = f.read_bytes().decode("utf-8"); plan = json.loads(brut); l = []
chap = [s for s in plan["sections"] if s.get("kind", "chap") == "chap"]
for s in chap:
    t = (D / "sections" / s["f"]).read_text(encoding="utf-8")
    ph = len(re.findall(r"<img", t)); de = [x for x in re.findall(r"<svg\b.*?</svg>", t, re.S) if len(x) > 600]
    couleurs = len(set(re.findall(r"#[0-9A-Fa-f]{6}", "".join(de)))); mots = len(re.sub(r"<svg\b.*?</svg>|<[^>]+>", " ", t, flags=re.S).split())
    l.append((round(3 * ph + len(de) + couleurs / 4 + sum(len(x) > 9000 for x in de), 1), s, ph, len(de), couleurs, mots))
if a.poser:
    veut = a.poser.split(","); attendu = 1 if len(chap) <= 6 else 2
    if len(veut) != attendu or any(v not in [s["id"] for s in chap] for v in veut): sys.exit("il faut %d chapitre(s) existant(s)" % attendu)
    neuf = brut                                             # on ne touche qu'aux valeurs « libre » : la mise en forme du fichier reste
    for s in chap:
        m = re.search(r'\{[^{}]*"id"\s*:\s*"%s"[^{}]*\}' % re.escape(s["id"]), neuf); v = "true" if s["id"] in veut else "false"
        bloc = re.sub(r'("libre"\s*:\s*)(true|false)', r"\g<1>" + v, m[0]) if '"libre"' in m[0] else (re.sub(r'("id"\s*:\s*"[^"]*")', r'\1, "libre": true', m[0], count=1) if v == "true" else m[0])
        neuf = neuf[:m.start()] + bloc + neuf[m.end():]
    fin = [s["id"] for s in json.loads(neuf)["sections"] if s.get("libre") and s.get("kind", "chap") == "chap"]
    if sorted(fin) != sorted(veut): sys.exit("échec : %s" % fin)
    f.write_bytes(neuf.encode("utf-8")); print("posé :", a.poser)
else:
    print(a.id)
    for n, s, ph, de, co, mots in sorted(l, key=lambda x: -x[0])[:7]: print(f"  {n:5}  {s['id']:5} {s.get('sous','')[:12]:12} {ph} photos, {de} dessins, {co} couleurs, {mots} mots  {'(offert) ' if s.get('libre') else ''}{s['titre'][:70]}")
