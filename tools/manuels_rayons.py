#!/usr/bin/env python3
"""Rayons de manuels.html (17/12/2026) : les vraies couvertures, classe par classe, qui défilent.

    python tools/manuels_rayons.py

Titres : pages de vente livrets/*.html ; prix et essai gratuit : catalogue livrets/index.html ;
couvertures : uploads/oeuvres/livret_*_v.webp. Un ouvrage absent du catalogue n'apparaît pas. Rejouable sans effet.
"""
import html as H
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import corriges_couvertures as cc  # noqa: E402

R = Path(__file__).resolve().parent.parent
PAGE = R / "manuels.html"
CLASSES = [
    ("6e", "Classe de 6ᵉ", ""), ("5e", "Classe de 5ᵉ", ""), ("4e", "Classe de 4ᵉ", ""), ("3e", "Classe de 3ᵉ", "BEPC"),
    ("2nde", "Classe de 2ⁿᵈᵉ", ""), ("1ere", "Classe de 1ʳᵉ", "Probatoire"), ("tle", "Terminale", "BAC")]
# Une accroche par rayon : rien qui ne soit dans les ouvrages du rayon.
ACCROCHES = {
    "6e": "Bien commencer le collège : grammaire, lecture, rédaction et les trois œuvres de l’année.",
    "5e": "Consolider les bases : des exercices à faire chaque semaine et les œuvres au programme.",
    "4e": "Prendre de l’avance avant la classe d’examen : langue, rédaction et œuvres étudiées pas à pas.",
    "3e": "Le BEPC se prépare dès maintenant : cours, exercices, épreuves et annales officielles corrigées.",
    "2nde": "Réussir son entrée au lycée : méthode, textes d’auteurs et un cahier pour chaque œuvre.",
    "1ere": "Objectif Probatoire : français, philosophie et œuvres au programme, avec des devoirs rédigés.",
    "tle": "Dernière ligne droite vers le BAC : cours, méthode, annales officielles corrigées et œuvres.",
}
OEUVRES = {"tartuffe": "2nde", "capitoline": "2nde", "poemes": "2nde", "balafon": "1ere", "lionperle": "1ere",
           "tenebres": "1ere", "ngum": "tle", "stances": "tle", "vieuxnegre": "tle"}
ORDRE = ["livret-", "", "bord-", "est-", "philo-", "oeuvres-", "oeuvre-"]


def classer(n):
    """Identifiant d'ouvrage → (classe, rang de la famille)."""
    m = re.match(r"(livret-|bord-|est-|philo-|oeuvres-|oeuvre-)?(.+)$", n)
    f, reste = m[1] or "", m[2]
    if f == "oeuvre-":
        c = OEUVRES.get(reste)
    else:
        c = re.search(r"(?:^|-)(6e|5e|4e|3e|2nde|1ere|tle|1)(?:cd|lit|d)?(?:-ed\d)?$", reste)
        c = {"1": "1ere"}.get(c[1], c[1]) if c else None
    return c, ORDRE.index(f)


def nom(n, h1):
    """Le titre de la page, sans la classe : elle est déjà dans le titre du rayon."""
    t = re.sub(r"<[^>]+>", "", h1).strip()
    if re.fullmatch(r"6e|5e|4e|3e|2nde|1ere|tle", n):
        return "Livret d’activités de français"
    if n.startswith("bord-"):
        return "Mon cahier de français" + (" — 1ʳᵉ édition" if n.endswith("-ed1") else "")
    if n.startswith("est-"):
        return "Cahier de français S&T" + (" — nouvelle édition" if n.endswith("-ed2") else "")
    if n.startswith("oeuvre-"):
        return t.split(" — ")[0] + " — cahier de l’œuvre"
    if n.startswith("oeuvres-"):
        return "Étude des œuvres intégrales"
    if n.startswith("livret-"):
        t, _, c = t.partition(" — ")
        serie = re.sub(r"^(Troisième|Terminale|Première)\s*", "", c)
        return t + (" — " + serie if serie else "")
    return t.split(" — ")[0]


def corrige(n):
    if n.startswith("livret-"):
        u = "corriges/manuels/%s/" % n[7:]
    elif n.startswith("est-"):
        u = "corriges/%s.html" % n
    else:
        u = "corriges/%s/" % re.sub(r"^bord-|-ed\d$", "", n)
    return u if (R / u).exists() else ""


def catalogue():
    """livrets/index.html : ouvrage → (prix, adresse de l'essai gratuit)."""
    s = (R / "livrets/index.html").read_text(encoding="utf-8")
    s = re.sub(r"<script.*?</script>", "", s, flags=re.S)
    d = {}
    for x in re.split(r'(?=<div class="card cardlv)', s)[1:]:
        n = re.search(r'<a class="dl" href="([\w-]+)\.html"', x)
        p = re.search(r'class="pill prix">([\d\s\u00a0\u202f]+)F', x)
        e = re.search(r'<a class="note" href="([^"]+)"[^>]*>(?:(?!</a>).)*(?:gratuit|[Ff]euillet)', x, re.S)
        if n and p:
            d.setdefault(n[1], (int(re.sub(r"\D", "", p[1])), e[1] if e else ""))
    return d


def ouvrages():
    cat = catalogue()
    par = {c: [] for c, _, _ in CLASSES}
    for p in sorted((R / "livrets").glob("*.html")):
        n = p.stem
        if not (R / "uploads/oeuvres" / f"livret_{n}_v.webp").exists():
            continue
        if n not in cat:
            print("  · %s : absent du catalogue, pas au rayon" % n)
            continue
        c, rang = classer(n)
        if c not in par:
            raise SystemExit("manuels_rayons : classe introuvable pour %s" % n)
        s = p.read_text(encoding="utf-8")
        h = re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S)
        prix, essai = cat[n]
        dit = re.search(r'"price"\s*:\s*"?(\d+)', s)
        if dit and int(dit[1]) != prix:
            raise SystemExit("manuels_rayons : %s coûte %d F au catalogue et %s F sur sa page" % (n, prix, dit[1]))
        # Les pages 6e à 3e ne font que renvoyer au cahier : on y mène directement.
        vente = n + ".html" if 'id="vrt-acheter"' in s else "cahier.html?o=" + n
        par[c].append((rang, n, nom(n, H.unescape(h[1])), prix, "livrets/" + vente, "livrets/" + essai if essai else ""))
    return {c: sorted(L) for c, L in par.items()}


STYLE = """<style>
.ry-nav{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 6px}
.ry-nav a{padding:9px 16px;border:1px solid #C9D2E0;border-radius:999px;color:#1E499B;font-weight:600;text-decoration:none;background:#fff}
.ry-nav a:hover{background:#EEF3FC}
.ry{margin:26px 0 0;scroll-margin-top:92px}
.ry-t{display:flex;align-items:center;gap:10px;margin-bottom:10px}
.ry-t h3{margin:0!important;font-size:21px;flex:1}
.ry-t small{font-weight:400;color:#535D6E;font-size:15px}
.ry-b{width:42px;height:42px;border:1px solid #C9D2E0;border-radius:50%;background:#fff;color:#1E499B;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;flex:0 0 auto}
.ry-b:hover{background:#EEF3FC}.ry-b[disabled]{opacity:.35;cursor:default}.ry-b[hidden]{display:none}
.ry-p{display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x proximity;padding:6px 2px 14px;margin:0;list-style:none;scrollbar-width:thin}
.ry-p li{flex:0 0 168px;scroll-snap-align:start;display:flex;flex-direction:column;margin:0;min-width:0}
.ry-p li::before{content:none!important}
.ry-c{display:block}.ry-c img{width:168px;height:238px;object-fit:contain;border-radius:5px;background:#fff;box-shadow:0 2px 9px rgba(0,17,54,.2);display:block}
.ry-n{margin:10px 0 2px;font-weight:600;font-size:15px;line-height:1.35;color:#001136;min-height:2.7em}
.ry-i{max-width:760px;margin:10px 0 0}.ry-m{margin:0 0 12px;color:#40495A}
.ry-l{padding-top:6px;display:flex;flex-direction:column;gap:6px;font-size:15px;text-align:center}
.ry-l a{color:#1E499B;font-weight:600}.ry-l a.ry-a{background:#1E499B;color:#fff!important;border-radius:10px;padding:10px 6px;text-decoration:none}.ry-l a.ry-a:hover{background:#173B7E}
@media(max-width:600px){.ry-p li{flex-basis:140px}.ry-c img{width:140px;height:198px}.ry-t h3{font-size:19px}}
</style>"""

SCRIPT = """<script>
/* Rayons : flèches, et défilement doux quand le rayon est à l'écran. Il s'arrête pour de bon
   dès que le visiteur touche, survole ou va au clavier dans le rayon, et ne démarre pas si
   l'appareil demande moins d'animations. */
(function(){
  var calme=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(document.querySelectorAll('.ry'),function(r){
    var p=r.querySelector('.ry-p'),b=r.querySelectorAll('.ry-b'),vu=false,stop=calme,sens=1;
    function pas(){return p.firstElementChild.offsetWidth+18}
    function fin(){return p.scrollWidth-p.clientWidth}
    function maj(){var f=fin();b[0].hidden=b[1].hidden=f<8;b[0].disabled=p.scrollLeft<4;b[1].disabled=p.scrollLeft>f-4}
    function aller(d){p.scrollBy({left:d,behavior:calme?'auto':'smooth'})}
    b[0].onclick=function(){aller(-2*pas())};b[1].onclick=function(){aller(2*pas())};
    ['pointerdown','mouseenter','focusin','wheel','touchstart'].forEach(function(e){r.addEventListener(e,function(){stop=true},{passive:true})});
    p.addEventListener('scroll',maj,{passive:true});addEventListener('resize',maj);maj();
    if(stop||!('IntersectionObserver' in window))return;
    new IntersectionObserver(function(x){vu=x[0].isIntersecting},{threshold:.6}).observe(r);
    var t=setInterval(function(){
      if(stop){clearInterval(t);return}
      if(!vu||document.hidden||fin()<8)return;
      if(p.scrollLeft>fin()-4)sens=-1;else if(p.scrollLeft<4)sens=1;
      aller(sens*pas());
    },3500);
  });
})();
</script>"""


def rayons():
    L = ouvrages()
    out = ["<!--rayons-->" + STYLE, '<h2 class="sec" id="rayons">Tous les manuels, classe par classe</h2>',
           '<p class="ry-i"><strong>Regarde avant d’acheter.</strong> Choisis ta classe, ouvre un manuel et essaie-le gratuitement, sans code. '
           'S’il te convient, tu paies par MTN MoMo ou Orange Money, tu reçois ton code et tu travailles toute l’année, sur trois appareils.</p>',
           '<nav class="ry-nav" aria-label="Classes">%s</nav>' % "".join(
               '<a href="#r-%s">%s</a>' % (c, t.replace("Classe de ", "")) for c, t, _ in CLASSES if L[c])]
    fl = '<button type="button" class="ry-b" aria-label="%s"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="%s"/></svg></button>'
    for c, t, ex in CLASSES:
        if not L[c]:
            continue
        li = []
        for _, n, titre, prix, vente, essai in L[c]:
            e, k = H.escape(titre), corrige(n)
            li.append('<li><a class="ry-c" href="%s" tabindex="-1"><img src="/uploads/oeuvres/livret_%s_v.webp" alt="Couverture : %s, %s" width="168" height="238" loading="lazy"></a>'
                      '<p class="ry-n">%s</p><div class="ry-l"><a class="ry-a" href="%s" aria-label="Acheter : %s, %s">Acheter · %s F</a>%s%s</div></li>'
                      % (vente, n, e, t, e, vente, e, t, "{:,}".format(prix).replace(",", "\u202f"),
                         '<a href="%s" aria-label="Essayer gratuitement : %s, %s">Essayer gratuitement</a>' % (essai, e, t) if essai else "",
                         '<a href="%s" aria-label="Corrigés gratuits : %s, %s">Corrigés gratuits</a>' % (k, e, t) if k else ""))
        out.append('<section class="ry" id="r-%s"><div class="ry-t"><h3>%s <small>%s%d ouvrages</small></h3>%s%s</div><p class="ry-m">%s</p><ul class="ry-p">%s</ul></section>'
                   % (c, t, "(%s) · " % ex if ex else "", len(li), fl % ("Reculer", "M15 18l-6-6 6-6"), fl % ("Avancer", "M9 18l6-6-6-6"), ACCROCHES[c], "\n".join(li)))
    print("manuels.html : " + ", ".join("%s %d" % (c, len(L[c])) for c, _, _ in CLASSES))
    return "\n".join(out) + "\n" + SCRIPT + "<!--/rayons-->\n\n  "


def main():
    s = PAGE.read_text(encoding="utf-8")
    s = re.sub(r"<!--rayons-->.*?<!--/rayons-->\n\n  ", "", s, flags=re.S)
    m = re.findall(r'<h2 class="sec">(?:<svg.*?</svg>)?Corrigés par niveau</h2>', s)
    if len(m) != 1:
        raise SystemExit("manuels.html : ancre introuvable")
    s = s.replace(m[0], rayons() + m[0])
    s, n = cc.habiller(s)
    PAGE.write_text(s, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
