import sys, numpy as np
sys.path.insert(0, '.')
from moteur import *
OUT = sys.argv[1]

# ── livre fermé en cuir bleu ──
def livre(p):
    q = tr(p, (0, 0, 0), rot('y', -0.55) @ rot('x', 0.18))
    cou = boite(tr(q, (0, 0, 0)), (0.95, 1.25, 0.26), 0.06)                       # couverture
    pages = boite(tr(q, (0.05, 0, 0)), (0.93, 1.19, 0.21), 0.01)                  # bloc de pages
    pages = np.maximum(pages, -(boite(tr(q, (-1.2, 0, 0)), (0.3, 2, 2))))
    dos = cylY(tr(q, (-0.93, 0, 0)), 0.27, 1.25, 0.05)
    cou = np.minimum(cou, dos)
    creux = boite(tr(q, (0.1, 0, 0)), (0.95, 1.2, 0.2))                           # on ouvre la tranche pour voir les pages
    cou = np.maximum(cou, -creux)
    signet = boite(tr(q, (0.4, -1.32, 0.0)), (0.07, 0.18, 0.012), 0.005)
    return union((cou, 1), (pages, 2), (signet, 3))
def papier(P, N):
    s = 0.92 + 0.05 * np.sin(P[:, 2] * 260)
    return np.stack([s * 0.98, s * 0.95, s * 0.86], -1)
def cuir(P, N):
    g = 0.9 + 0.1 * np.sin(P[:, 0] * 40 + np.sin(P[:, 1] * 33) * 2) * np.sin(P[:, 1] * 47)
    return np.stack([0.10 * g, 0.26 * g, 0.62 * g], -1)
im = rendre(livre, {1: dict(couleur=cuir, rugosite=0.35, vernis=0.5), 2: dict(couleur=papier, rugosite=0.8), 3: dict(couleur=(0.75, 0.12, 0.15), rugosite=0.6)}, cam=(0, 0.6, 7), champ=0.26)
finir(im, OUT + '/t-livre.webp'); im.save(OUT + '/t-livre.png')

# ── balance de la justice en laiton ──
def balance(p):
    q = p
    socle = cylY(tr(q, (0, -1.25, 0)), 0.75, 0.10, 0.04)
    socle2 = cylY(tr(q, (0, -1.10, 0)), 0.5, 0.07, 0.03)
    mat = cylY(tr(q, (0, -0.15, 0)), 0.07, 1.0, 0.02)
    boule = sphere(tr(q, (0, 0.95, 0)), 0.14)
    fleau = capsule(q, (-1.15, 0.72, 0), (1.15, 0.72, 0), 0.045)
    d = np.minimum.reduce([socle, socle2, mat, boule, fleau])
    for sx in (-1, 1):
        for dx in (-0.28, 0.28):
            d = np.minimum(d, capsule(q, (sx * 1.15, 0.72, 0), (sx * 1.15 + dx, -0.05, 0), 0.014))
        pl = revolution(tr(q, (sx * 1.15, -0.12, 0)), lambda y: 0.42 * np.sqrt(np.clip(1 - ((y - 0.13) / 0.16)**2, 0, 1)) + 0.0, -0.03, 0.13)
        pl = np.maximum(sphere(tr(q, (sx * 1.15, 0.30, 0)), 0.5), -sphere(tr(q, (sx * 1.15, 0.33, 0)), 0.47))
        pl = np.maximum(pl, tr(q, (0, 0.0, 0))[:, 1] - 0.0)
        d = np.minimum(d, pl)
    return d, np.ones(len(p), int)
def laiton(P, N): return np.broadcast_to(np.array([0.93, 0.70, 0.30]), (len(P), 3))
im = rendre(balance, {1: dict(couleur=laiton, rugosite=0.22, metal=0.95)}, cam=(0, 0.4, 7), champ=0.30)
finir(im, OUT + '/t-balance.webp'); im.save(OUT + '/t-balance.png')

# ── presse-papier ──
def presse(p):
    q = tr(p, (0, 0, 0), rot('y', -0.35) @ rot('x', 0.15))
    plaque = boite(q, (0.9, 1.2, 0.05), 0.08)
    feuille = boite(tr(q, (0, -0.08, 0.07)), (0.75, 1.0, 0.01), 0.005)
    pince = boite(tr(q, (0, 1.18, 0.11)), (0.42, 0.14, 0.07), 0.05)
    anneau = tore(tr(q, (0, 1.38, 0.08), rot('x', np.pi / 2)), 0.16, 0.04)
    pince = np.minimum(pince, anneau)
    lignes = [boite(tr(q, (-0.05, 0.45 - k * 0.28, 0.085)), (0.5 - 0.1 * (k == 3), 0.03, 0.004), 0.003) for k in range(4)]
    coche = np.minimum(capsule(tr(q, (0, 0, 0.09)), (-0.55, 0.47, 0), (-0.48, 0.38, 0), 0.03), capsule(tr(q, (0, 0, 0.09)), (-0.48, 0.38, 0), (-0.36, 0.55, 0), 0.03))
    return union((plaque, 1), (feuille, 2), (pince, 3), (np.minimum.reduce(lignes), 4), (coche, 5))
im = rendre(presse, {1: dict(couleur=(0.95, 0.45, 0.10), rugosite=0.3, vernis=0.6), 2: dict(couleur=(0.98, 0.97, 0.94), rugosite=0.8),
                     3: dict(couleur=(0.82, 0.83, 0.86), rugosite=0.2, metal=0.9), 4: dict(couleur=(0.62, 0.68, 0.78), rugosite=0.7), 5: dict(couleur=(0.10, 0.62, 0.30), rugosite=0.4)},
           cam=(0, 0.5, 7), champ=0.30)
finir(im, OUT + '/t-presse.webp'); im.save(OUT + '/t-presse.png')
