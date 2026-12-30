# Formules et unités insécables, à la construction des livrets (plan.json : "formules_collees": true) :
# un nombre reste avec son unité ; « = », ×, ÷, ± restent avec ce qui suit ; « D = » reste entier.
# Rien n'est changé dans les figures SVG ni dans les textes du corpus.
import re
GARDE = re.compile(r"(<svg.*?</svg>|<!--corpus .*?<!--/corpus-->|<!--.*?-->|<[^>]+>)", re.S)
UN = r"(?:g/cm|kg/m|g/mL|kg/L|g/L|m/s|km/h|m³/s|L/min|mm|cm|dm|hm|dam|km|m|µm|nm|kg|mg|g|mL|cL|dL|hL|L|ms|min|h|s|mA|µA|A|mV|kV|V|kW|W|kΩ|Ω|N|kPa|hPa|Pa|Hz|kHz|kJ|J|°C|°|%|FCFA|F|a\.m|p\.m)"
OP = "=≈≠<>≤≥×÷±⇔∈∉"
def formules(s, av):                       # av : fin du texte précédent, avant une balise (« 10<sup>3</sup> km »)
    if av and av[-1].isdigit(): s = re.sub(r"^ (?=(?:" + UN + r")[²³]?(?![\w’'])|[=≈×÷±])", "\u00a0", s)
    s = re.sub(r"(?<![\d,])(\d{1,3}) (?=\d{3}(?!\d))", "\\1\u202f", s)
    s = re.sub(r"(?<=[\u00a0 ][+−]) ", "\u00a0", s)
    s = re.sub(r"(\d) (?=" + UN + r"[²³]?(?![\w’']))", "\\1\u00a0", s)
    s = re.sub(r"(?<=[" + OP + "]) |(?<=&lt;) |(?<=&gt;) ", "\u00a0", s)          # le signe reste avec ce qui suit
    s = re.sub(r" (?=[×÷±])", "\u00a0", s)
    s = re.sub(r"(?<=[\d)\w][\u00a0 ][+−]) (?=[\d(\w])", "\u00a0", s)
    s = re.sub(r"((?:^|[\s\u00a0(>;:])[\wΔρθαβ′'’]{1,4}) (?=[=≈≠∈∉])", "\\1\u00a0", s)   # « D = », « ID ∈ »
    return s


def coller(h):
    m = GARDE.split(h)
    for i in range(0, len(m), 2):
        m[i] = formules(m[i], next((m[j] for j in range(i - 2, -1, -2) if m[j]), ""))
    # « = » suivi d'une fraction : le navigateur coupe devant une fraction malgré l'espace insécable -> les deux dans un même .ins
    for i in range(1, len(m) - 1, 2):
        g = re.search(r"([" + OP + r"]\u00a0)$", m[i - 1])
        if not g or not re.match(r'<span class="f[r"]', m[i]): continue
        prof, j = 1, i + 2
        while prof and j < len(m):
            prof += 1 if m[j].startswith("<span") else -1 if m[j] == "</span>" else 0
            j += 2
        if prof == 0:
            m[i - 1] = m[i - 1][:g.start()] + '<span class="ins">' + g[0]; m[j - 2] += "</span>"
    return "".join(m)
