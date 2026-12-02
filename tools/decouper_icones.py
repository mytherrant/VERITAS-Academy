#!/usr/bin/env python3
"""Découpe une planche d'icônes (fond blanc ou clair uni) en icônes détourées, prêtes pour assets/3d/.

Usage :
  python3 tools/decouper_icones.py planche.png noms.txt [dossier_sortie]

- planche.png : image générée (icônes séparées par du fond uni, sans texte).
- noms.txt    : un nom de fichier par ligne (ex. r-philo), dans l'ordre de lecture
                de la planche : rangée par rangée, de gauche à droite.
- Sortie      : <nom>.webp 128 px (256 px pour r-mascotte*), fond transparent,
                couleurs décontaminées, ombre de contact conservée en transparence,
                + apercu.png (contrôle visuel).

Principe : le fond est la couleur médiane du bord ; on garde les « taches » qui
s'en écartent, on regroupe les morceaux proches (ex. reflets, ombre), on trie
par rangées puis colonnes, et chaque icône est détourée par remplissage depuis
les bords de son cadre (les blancs intérieurs — pages, verre — sont conservés).
"""
import sys, os
import numpy as np
from collections import deque
from PIL import Image

def fond_de(a):
    b = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    return np.median(b, axis=0)

def taches(a, bg, seuil=24, marge=None):
    h, w, _ = a.shape
    d = np.sqrt(((a.astype(np.int32) - bg) ** 2).sum(2))
    m = d > seuil
    # dilatation grossière pour souder les morceaux d'une même icône
    k = marge or max(6, min(h, w) // 60)
    lig = m.any(1); col = m.any(0)
    from itertools import groupby
    # étiquetage par BFS sur une grille sous-échantillonnée
    s = max(2, k // 2)
    g = m[:h - h % s, :w - w % s].reshape(h // s, s, w // s, s).any((1, 3))
    gh, gw = g.shape
    r = max(1, k // s)
    gd = np.zeros_like(g)
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            gd |= np.roll(np.roll(g, dy, 0), dx, 1)
    lab = np.zeros(g.shape, int); n = 0; boites = []
    for y in range(gh):
        for x in range(gw):
            if gd[y, x] and not lab[y, x]:
                n += 1; q = deque([(y, x)]); lab[y, x] = n; y0 = y1 = y; x0 = x1 = x; cnt = 0
                while q:
                    cy, cx = q.popleft(); cnt += g[cy, cx]
                    y0, y1, x0, x1 = min(y0, cy), max(y1, cy), min(x0, cx), max(x1, cx)
                    for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        yy, xx = cy + dy, cx + dx
                        if 0 <= yy < gh and 0 <= xx < gw and gd[yy, xx] and not lab[yy, xx]:
                            lab[yy, xx] = n; q.append((yy, xx))
                if cnt > 6:
                    boites.append((x0 * s, y0 * s, (x1 + 1) * s, (y1 + 1) * s))
    return boites

def ordonner(boites):
    boites = sorted(boites, key=lambda b: (b[1] + b[3]) / 2)
    rangs, cur = [], []
    for b in boites:
        cy = (b[1] + b[3]) / 2
        if cur and abs(cy - np.mean([(c[1] + c[3]) / 2 for c in cur])) > (b[3] - b[1]) * 0.6:
            rangs.append(cur); cur = []
        cur.append(b)
    if cur: rangs.append(cur)
    return [b for r in rangs for b in sorted(r, key=lambda b: b[0])]

def detoure(im, t0=9, t1=26):
    a = np.asarray(im.convert('RGB')).astype(np.int16); h, w, _ = a.shape
    bg = fond_de(a); d = np.sqrt(((a - bg) ** 2).sum(2))
    alpha = np.full((h, w), 255, np.uint8); vu = np.zeros((h, w), bool); q = deque()
    for x in range(w): q.extend(((0, x), (h - 1, x)))
    for y in range(h): q.extend(((y, 0), (y, w - 1)))
    while q:
        y, x = q.popleft()
        if vu[y, x] or d[y, x] >= t1: continue
        vu[y, x] = True; alpha[y, x] = int(np.clip((d[y, x] - t0) / (t1 - t0), 0, 1) * 255)
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            yy, xx = y + dy, x + dx
            if 0 <= yy < h and 0 <= xx < w and not vu[yy, xx]: q.append((yy, xx))
    al = alpha.astype(np.float32) / 255; m = (al > 0) & (al < 1); rgb = a.astype(np.float32)
    rgb[m] = np.clip((rgb[m] - bg * (1 - al[m][:, None])) / np.maximum(al[m][:, None], .08), 0, 255)
    out = Image.fromarray(np.dstack([rgb.astype(np.uint8), alpha]), 'RGBA')
    bb = out.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox(); out = out.crop(bb)
    W, H = out.size; S = max(W, H) + 8
    c = Image.new('RGBA', (S, S), (0, 0, 0, 0)); c.paste(out, ((S - W) // 2, (S - H) // 2)); return c

def main():
    src, noms = sys.argv[1], [l.strip() for l in open(sys.argv[2], encoding='utf8') if l.strip()]
    dst = sys.argv[3] if len(sys.argv) > 3 else 'icones_decoupees'
    os.makedirs(dst, exist_ok=True)
    im = Image.open(src).convert('RGB'); a = np.asarray(im)
    bg = fond_de(a.astype(np.int32)); bs = ordonner(taches(a, bg))
    print(len(bs), 'icônes trouvées,', len(noms), 'noms fournis')
    if len(bs) != len(noms):
        print('⚠ nombre différent : vérifiez apercu.png et la liste des noms')
    vign = []
    for nom, (x0, y0, x1, y1) in zip(noms, bs):
        p = max(8, (x1 - x0) // 10)
        c = detoure(im.crop((max(0, x0 - p), max(0, y0 - p), min(im.width, x1 + p), min(im.height, y1 + p))))
        t = 256 if nom.startswith('r-mascotte') else 128
        c.resize((t, t), Image.LANCZOS).save(os.path.join(dst, nom + '.webp'), 'WEBP', quality=84, method=6)
        v = Image.new('RGBA', (140, 140), (255, 255, 255, 255)); v.alpha_composite(c.resize((120, 120), Image.LANCZOS), (10, 10)); vign.append(v)
    if vign:
        cols = 8; rows = (len(vign) + cols - 1) // cols; ap = Image.new('RGB', (cols * 140, rows * 140), 'white')
        for i, v in enumerate(vign): ap.paste(v.convert('RGB'), ((i % cols) * 140, (i // cols) * 140))
        ap.save(os.path.join(dst, 'apercu.png'))
    print('→', dst)

if __name__ == '__main__':
    main()
