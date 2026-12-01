"""Scènes des icônes VÉRITAS (rendues par moteur.py).

    python3 tools/icones3d/scenes.py [nom ...]      # toutes si aucun nom
Sortie : assets/3d/<nom>.webp (128 px, fond transparent).
Même caméra, même éclairage studio et même ombre de contact pour toutes :
c'est ce qui garantit un jeu homogène.
"""
import os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from moteur import *

RACINE = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SORTIE = os.path.join(RACINE, 'assets', '3d')
TAILLE = 384
SC = {}

def scene(nom, cam=(0, 0.75, 7.0), champ=0.27):
    def deco(fn):
        SC[nom] = (fn, cam, champ); return fn
    return deco

def uni(c): return lambda P, N: np.broadcast_to(np.array(c, float), (len(P), 3))
def ids(n, k): return np.full(n, k, int)

# ───────── matières ─────────
LAITON = dict(couleur=(0.95, 0.72, 0.32), rugosite=0.2, metal=1.0)
OR = dict(couleur=(1.0, 0.78, 0.25), rugosite=0.16, metal=1.0)
ACIER = dict(couleur=(0.80, 0.82, 0.86), rugosite=0.18, metal=1.0)
CHROME = dict(couleur=(0.92, 0.93, 0.96), rugosite=0.1, metal=1.0)
PAPIER = dict(couleur=(0.97, 0.95, 0.89), rugosite=0.85)
VERRE = dict(couleur=(0.85, 0.93, 1.0), rugosite=0.05, verre=True)
def laque(c, r=0.28): return dict(couleur=c, rugosite=r, vernis=0.7)
def mat_(c, r=0.6): return dict(couleur=c, rugosite=r, vernis=0.1)
def bois(c=(0.62, 0.38, 0.18), f=38):
    def col(P, N):
        g = 0.82 + 0.18 * np.sin(P[:, 1] * f + np.sin(P[:, 0] * 7) * 2.2) ** 2
        return np.stack([c[0] * g, c[1] * g, c[2] * g], -1)
    return dict(couleur=col, rugosite=0.45, vernis=0.4)

# ═════════════════ MATIÈRES SCOLAIRES ═════════════════
@scene('r-francais')
def francais(p):                     # livre ouvert + stylo-plume
    q = tr(p, (0, -0.1, 0), rot('x', 0.55))
    d = 1e9; dm = 1e9
    for sx in (-1, 1):
        qq = q.copy(); qq[:, 0] *= sx
        x = qq[:, 0]; cz = 0.10 * np.sin(np.clip(x, 0, 1.25) / 1.25 * np.pi) ** 0.7 - 0.02 * x
        pg = boite(np.stack([x - 0.66, qq[:, 1], qq[:, 2] - cz], -1), (0.62, 0.95, 0.09), 0.02)
        cv = boite(np.stack([x - 0.70, qq[:, 1], qq[:, 2] - cz + 0.13], -1), (0.70, 1.02, 0.03), 0.02)
        d = np.minimum(d, pg); dm = np.minimum(dm, cv)
    stylo = capsule(q, (-0.55, -0.5, 0.25), (0.75, 0.55, 0.22), 0.065)
    plume = cone_arrondi(tr(q, (-0.55, -0.5, 0.25), rot('z', 2.46)), 0.06, 0.006, 0.32)
    return union((d, 1), (dm, 2), (stylo, 3), (plume, 4))
def _pages(P, N):
    s = 0.93 + 0.05 * np.sin(P[:, 1] * 30) ** 2 * (np.abs(N[:, 2]) > 0.8) + 0.04 * np.sin(P[:, 2] * 300) * (np.abs(N[:, 2]) < 0.8)
    return np.stack([0.98 * s, 0.95 * s, 0.87 * s], -1)
M_FR = {1: dict(couleur=_pages, rugosite=0.85), 2: dict(couleur=(0.12, 0.29, 0.66), rugosite=0.35, vernis=0.4),
        3: laque((0.07, 0.12, 0.30), 0.15), 4: OR}

def _bulle(p, c=(0, 0, 0)):
    q = tr(p, c)
    corps = boite(q, (0.95, 0.68, 0.26), 0.26)
    queue = capsule(q, (-0.45, -0.45, 0), (-0.75, -0.95, 0), 0.12)
    return lisse(corps, queue, 0.18)
def _drapeau_col(code):
    def col(P, N):
        u = (P[:, 0] - 0.12) / 0.62; v = (P[:, 1] + 0.62) / 0.42   # u∈[0,1], v∈[0,1] sur la face avant du drapeau
        u = np.clip(u, 0, 1); v = np.clip(v, 0, 1); c = np.ones((len(P), 3))
        R, B, W, G, Y, K = (0.80, 0.10, 0.16), (0.0, 0.14, 0.49), (0.97, 0.97, 0.97), (0.0, 0.55, 0.27), (1.0, 0.80, 0.0), (0.08, 0.08, 0.08)
        if code == 'gb':
            c[:] = B; x = u - 0.5; y = (v - 0.5) * 0.6
            diag = (np.abs(x * 0.6 - y) < 0.07) | (np.abs(x * 0.6 + y) < 0.07)
            c[diag] = W; rdiag = (np.abs(x * 0.6 - y) < 0.025) | (np.abs(x * 0.6 + y) < 0.025); c[rdiag] = R
            croix = (np.abs(x) < 0.11) | (np.abs(y) < 0.075); c[croix] = W
            rc = (np.abs(x) < 0.06) | (np.abs(y) < 0.04); c[rc] = R
        elif code == 'de':
            c[:] = Y; c[v > 1 / 3] = R; c[v > 2 / 3] = K
        elif code == 'es':
            c[:] = R; c[(v > 0.25) & (v < 0.75)] = Y
        elif code == 'it':
            c[:] = W; c[u < 1 / 3] = G; c[u > 2 / 3] = R
        elif code == 'cn':
            c[:] = (0.87, 0.16, 0.06); st = etoile2d((u - 0.17) * 1.5, (v - 0.70), 0.13, 0.055) < 0; c[st] = Y
            for (a, b) in ((0.33, 0.88), (0.40, 0.76), (0.40, 0.58), (0.33, 0.47)):
                c[etoile2d((u - a) * 1.5, v - b, 0.045, 0.02) < 0] = Y
        elif code == 'sa':
            c[:] = (0.0, 0.42, 0.21); c[(np.abs(v - 0.55) < 0.06) & (np.abs(u - 0.5) < 0.32)] = W; c[(np.abs(v - 0.3) < 0.025) & (np.abs(u - 0.5) < 0.3)] = W
        return c
    return col
def _langue(code, teinte=(0.93, 0.48, 0.62)):
    def sc(p):
        b = _bulle(p, (-0.15, 0.2, 0))
        pts = np.minimum.reduce([sphere(tr(p, (-0.15 + dx, 0.2, 0.5)), 0.1) for dx in (-0.36, 0, 0.36)])
        dr = boite(tr(p, (0.43, -0.41, 0.42)), (0.31, 0.21, 0.04), 0.03)
        return union((b, 1), (pts, 2), (dr, 3))
    mats = {1: laque(teinte, 0.25), 2: laque((1, 1, 1), 0.2), 3: dict(couleur=_drapeau_col(code), rugosite=0.35, vernis=0.5)}
    return sc, mats

@scene('r-maths')
def maths(p):                        # π posé sur une règle
    q = tr(p, (0, 0.15, 0), rot('y', -0.35))
    barre = capsule(q, (-0.75, 0.62, 0), (0.8, 0.70, 0), 0.13)
    j1 = capsule(q, (-0.33, 0.62, 0), (-0.42, -0.55, 0), 0.13)
    j2 = capsule(q, (0.33, 0.62, 0), (0.30, -0.35, 0), 0.13)
    j2b = capsule(q, (0.30, -0.35, 0), (0.55, -0.55, 0), 0.13)
    pi = lisse(lisse(barre, j1, 0.08), lisse(j2, j2b, 0.08), 0.08)
    r = boite(tr(q, (0.1, -0.85, 0.15), rot('z', 0.12)), (1.25, 0.16, 0.035), 0.02)
    return union((pi, 1), (r, 2))
def _regle(P, N):
    c = np.broadcast_to(np.array((0.55, 0.85, 0.82)), (len(P), 3)).copy()
    x = P[:, 0] * 22; t = (np.abs(x - np.round(x)) < 0.12) & (N[:, 2] > 0.5) & (P[:, 1] > -0.9)
    c[t] = (0.2, 0.42, 0.42); return c
M_MATHS = {1: laque((0.18, 0.78, 0.76), 0.22), 2: dict(couleur=_regle, rugosite=0.25, vernis=0.6)}

@scene('r-physique')
def physique(p):                     # atome : noyau + trois orbites + électrons
    noyau = np.minimum.reduce([sphere(tr(p, o), 0.16) for o in ((0, 0, 0), (0.13, 0.08, 0.05), (-0.1, 0.1, -0.06), (0.02, -0.12, 0.08), (-0.06, -0.05, -0.12))])
    d = 1e9; e = 1e9
    for a in (0, np.pi / 3, -np.pi / 3):
        R = rot('x', 1.15) @ rot('z', a)
        d = np.minimum(d, tore(p @ R.T @ np.eye(3) if False else (p @ np.linalg.inv(R).T), 1.05, 0.045))
        pt = R @ np.array([1.05 * np.cos(1.0 + a * 2), 0, 1.05 * np.sin(1.0 + a * 2)])
        e = np.minimum(e, sphere(tr(p, pt), 0.09))
    return union((noyau, 1), (d, 2), (e, 3))
M_PHY = {1: laque((0.42, 0.30, 0.82), 0.2), 2: dict(couleur=(0.55, 0.62, 0.95), rugosite=0.15, metal=0.6), 3: laque((0.25, 0.60, 1.0), 0.15)}

def _fiole_prof(y):     # erlenmeyer : col étroit en haut, panse conique arrondie en bas
    cone = 0.2 + np.clip((0.95 - y) / 0.95, 0, 1) * 0.62
    bas = np.sqrt(np.clip(1 - ((0.12 - np.clip(y, 0, 0.12)) / 0.12) ** 2, 0, 1)) * 0.82
    return np.where(y > 0.95, 0.2, np.where(y < 0.12, np.minimum(cone, bas), cone))
@scene('r-chimie')
def chimie(p):
    verre = revolution(tr(p, (0, -0.65, 0)), lambda y: _fiole_prof(y) + 0.0, 0, 1.55)
    bord = tore(tr(p, (0, 0.9, 0)), 0.21, 0.04)
    liq = revolution(tr(p, (0, -0.65, 0)), lambda y: _fiole_prof(y) - 0.06, 0.04, 0.55)
    bulles = np.minimum.reduce([sphere(tr(p, o), r) for o, r in (((0.1, -0.2, 0.15), 0.05), ((-0.12, -0.38, 0.1), 0.04), ((0.02, 0.05, 0.12), 0.035))])
    return union((np.minimum(verre, bord), 1), (liq, 2), (bulles, 3))
def _chimie_sv(p):
    liq = revolution(tr(p, (0, -0.65, 0)), lambda y: _fiole_prof(y) - 0.06, 0.04, 0.55)
    bulles = np.minimum.reduce([sphere(tr(p, o), r) for o, r in (((0.1, -0.2, 0.15), 0.05), ((-0.12, -0.38, 0.1), 0.04), ((0.02, 0.05, 0.12), 0.035))])
    return union((liq, 2), (bulles, 3))
M_CHIMIE = {1: VERRE, 2: dict(couleur=(0.20, 0.78, 0.35), rugosite=0.1, vernis=0.8, emissif=0.15), 3: laque((0.75, 1.0, 0.8), 0.1)}

@scene('r-svt')
def svt(p):                          # double hélice d'ADN
    q = tr(p, (0, 0, 0), rot('z', -0.5))
    d1 = 1e9; d2 = 1e9; d3 = 1e9
    for k in range(13):
        y = -1.15 + k * 0.19; a = k * 0.55
        a1 = np.array([0.45 * np.cos(a), y, 0.45 * np.sin(a)]); a2 = np.array([-0.45 * np.cos(a), y, -0.45 * np.sin(a)])
        d1 = np.minimum(d1, sphere(tr(q, a1), 0.11)); d2 = np.minimum(d2, sphere(tr(q, a2), 0.11))
        d3 = np.minimum(d3, capsule(q, a1, a2, 0.035))
    return union((d1, 1), (d2, 2), (d3, 3))
M_SVT = {1: laque((0.15, 0.68, 0.35), 0.2), 2: laque((0.15, 0.50, 0.90), 0.2), 3: laque((0.95, 0.95, 0.92), 0.3)}

@scene('r-ecm')
def ecm(p):                          # balance de la justice
    socle = cylY(tr(p, (0, -1.25, 0)), 0.75, 0.10, 0.04)
    socle2 = cylY(tr(p, (0, -1.10, 0)), 0.5, 0.07, 0.03)
    mat = cylY(tr(p, (0, -0.15, 0)), 0.07, 1.0, 0.02)
    boule = sphere(tr(p, (0, 0.95, 0)), 0.14)
    fleau = capsule(p, (-1.15, 0.72, 0), (1.15, 0.72, 0), 0.045)
    d = np.minimum.reduce([socle, socle2, mat, boule, fleau])
    for sx in (-1, 1):
        for dx in (-0.28, 0.28):
            d = np.minimum(d, capsule(p, (sx * 1.15, 0.72, 0), (sx * 1.15 + dx, -0.05, 0), 0.014))
        pl = np.maximum(sphere(tr(p, (sx * 1.15, 0.30, 0)), 0.5), -sphere(tr(p, (sx * 1.15, 0.33, 0)), 0.47))
        d = np.minimum(d, np.maximum(pl, p[:, 1]))
    return d, ids(len(p), 1)
M_ECM = {1: LAITON}

@scene('r-philo')
def philo(p):                        # lampe à huile antique (la lumière de la raison)
    q = tr(p, (0, -0.35, 0))
    corps = revolution(q, lambda y: 0.62 * np.sqrt(np.clip(1 - (y / 0.32) ** 2, 0, 1)) + 0.02, -0.3, 0.3)
    bec = capsule(q, (0.3, 0.05, 0), (0.95, 0.18, 0), 0.13)
    anse = tore(tr(q, (-0.72, 0.08, 0), rot('x', np.pi / 2)), 0.2, 0.05)
    pied = cylY(tr(q, (0, -0.36, 0)), 0.32, 0.06, 0.03)
    lampe = lisse(lisse(corps, bec, 0.12), np.minimum(anse, pied), 0.05)
    flamme = cone_arrondi(tr(q, (0.98, 0.25, 0)), 0.11, 0.015, 0.55)
    flamme = flamme + 0.01 * np.sin(p[:, 1] * 25)
    return union((lampe, 1), (flamme, 2))
def _flamme(P, N):
    t = np.clip((P[:, 1] - (-0.1)) / 0.6, 0, 1)
    return np.stack([np.ones(len(P)), 0.85 - 0.45 * t, 0.35 - 0.3 * t], -1)
M_PHILO = {1: dict(couleur=(0.78, 0.48, 0.25), rugosite=0.35, metal=0.6), 2: dict(couleur=_flamme, rugosite=0.9, emissif=0.9)}

@scene('r-info', cam=(0, 1.2, 7.0))
def info(p):                         # ordinateur portable ouvert
    base = boite(tr(p, (0, -0.75, 0.25)), (1.15, 0.05, 0.72), 0.04)
    ecran = boite(tr(p, (0, 0.05, -0.52), rot('x', -0.22)), (1.15, 0.78, 0.04), 0.04)
    dalle = boite(tr(p, (0, 0.07, -0.47), rot('x', -0.22)), (1.03, 0.66, 0.01), 0.005)
    clav = boite(tr(p, (0, -0.69, 0.12)), (0.95, 0.012, 0.36), 0.01)
    pave = boite(tr(p, (0, -0.69, 0.68)), (0.3, 0.008, 0.13), 0.01)
    return union((np.minimum(base, ecran), 1), (dalle, 2), (clav, 3), (pave, 4))
def _code(P, N):
    q = tr(P, (0, 0.07, -0.47), rot('x', -0.22)); x, y = q[:, 0], q[:, 1]
    c = np.broadcast_to(np.array((0.10, 0.20, 0.55)), (len(P), 3)).copy()
    c = c + np.stack([0 * y, 0.1 * (y + 0.6), 0.25 * (y + 0.6)], -1)
    sig = np.minimum.reduce([segment2d(x, y, a, b, 0.035) for a, b in (((-0.3, 0.25), (-0.55, 0.0)), ((-0.55, 0.0), (-0.3, -0.25)), ((0.3, 0.25), (0.55, 0.0)), ((0.55, 0.0), (0.3, -0.25)), ((0.1, 0.32), (-0.1, -0.32)))])
    c[sig < 0] = (0.55, 0.92, 1.0); return c
M_INFO = {1: dict(couleur=(0.72, 0.74, 0.78), rugosite=0.25, metal=0.85), 2: dict(couleur=_code, rugosite=0.15, vernis=0.5, emissif=0.5),
          3: mat_((0.15, 0.16, 0.19), 0.6), 4: mat_((0.6, 0.62, 0.66), 0.4)}

@scene('r-tambour')
def tambour(p):                      # djembé
    pied = cone_arrondi(tr(p, (0, -1.0, 0)), 0.5, 0.26, 0.85)
    bol = cone_arrondi(tr(p, (0, -0.15, 0)), 0.26, 0.82, 1.05)
    corps = np.maximum(lisse(pied, bol, 0.12), p[:, 1] - 0.88)
    peau = cylY(tr(p, (0, 0.9, 0)), 0.80, 0.03, 0.02)
    cercle = tore(tr(p, (0, 0.88, 0)), 0.80, 0.055)
    cordes = 1e9
    for k in range(14):
        a = k / 14 * 2 * np.pi
        cordes = np.minimum(cordes, capsule(p, (0.82 * np.cos(a), 0.86, 0.82 * np.sin(a)), (0.34 * np.cos(a + 0.25), -0.12, 0.34 * np.sin(a + 0.25)), 0.02))
    return union((corps, 1), (peau, 2), (cercle, 3), (cordes, 3))
M_TAMB = {1: bois((0.55, 0.30, 0.13), 22), 2: mat_((0.93, 0.85, 0.68), 0.7), 3: mat_((0.85, 0.20, 0.15), 0.5)}

@scene('r-antique')
def antique(p):                      # colonne grecque cannelée
    a = np.arctan2(p[:, 2], p[:, 0]); r = 0.42 - 0.02 * np.abs(np.sin(a * 10)) ** 0.5
    fut = np.maximum(np.sqrt(p[:, 0]**2 + p[:, 2]**2) - r, np.abs(p[:, 1]) - 0.95) * 0.8
    chap = boite(tr(p, (0, 1.05, 0)), (0.62, 0.1, 0.62), 0.03)
    ech = cylY(tr(p, (0, 0.93, 0)), 0.52, 0.07, 0.05)
    vol = np.minimum(cylY(tr(p, (0.55, 0.95, 0), rot('x', np.pi / 2)), 0.12, 0.6, 0.03), cylY(tr(p, (-0.55, 0.95, 0), rot('x', np.pi / 2)), 0.12, 0.6, 0.03))
    base = np.minimum(boite(tr(p, (0, -1.08, 0)), (0.62, 0.1, 0.62), 0.03), cylY(tr(p, (0, -0.95, 0)), 0.52, 0.06, 0.04))
    return np.minimum.reduce([fut, chap, ech, vol, base]), ids(len(p), 1)
M_ANT = {1: dict(couleur=lambda P, N: np.stack([0.95 - 0.03 * np.sin(P[:, 1] * 9), 0.92 - 0.03 * np.sin(P[:, 1] * 9), 0.86 + 0 * P[:, 0]], -1), rugosite=0.6, vernis=0.2)}

@scene('r-ballon')
def ballon(p):                       # ballon de football
    return sphere(p, 1.0), ids(len(p), 1)
_ICO = np.array([[0, 1, 1.618], [0, -1, 1.618], [0, 1, -1.618], [0, -1, -1.618], [1, 1.618, 0], [-1, 1.618, 0], [1, -1.618, 0], [-1, -1.618, 0],
                 [1.618, 0, 1], [-1.618, 0, 1], [1.618, 0, -1], [-1.618, 0, -1]], float)
_ICO /= np.linalg.norm(_ICO, axis=1, keepdims=True); _ICO = _ICO @ rot('y', 0.4) @ rot('x', 0.35)
_DOD = []
for i in range(12):
    for j in range(i + 1, 12):
        for k in range(j + 1, 12):
            a, b, c_ = _ICO[i], _ICO[j], _ICO[k]
            if a @ b > 0.4 and a @ c_ > 0.4 and b @ c_ > 0.4:
                m = a + b + c_; _DOD.append(m / np.linalg.norm(m))
_DOD = np.array(_DOD); _CENT = np.vstack([_ICO, _DOD])
def _ballon(P, N):
    v = P / np.linalg.norm(P, axis=1, keepdims=True); dots = v @ _CENT.T
    o = np.argsort(-dots, 1); d1 = np.take_along_axis(dots, o[:, :1], 1)[:, 0]; d2 = np.take_along_axis(dots, o[:, 1:2], 1)[:, 0]
    c = np.ones((len(P), 3)) * 0.97; c[o[:, 0] < 12] = (0.09, 0.09, 0.11)
    c[(d1 - d2) < 0.012] *= 0.55
    return c
M_BALLON = {1: dict(couleur=_ballon, rugosite=0.3, vernis=0.5)}

@scene('r-palette')
def palette(p):
    q = tr(p, (0, 0, 0), rot('x', 1.0))
    x, y = q[:, 0], q[:, 1]
    forme = np.sqrt((x / 1.25) ** 2 + (y / 0.95) ** 2) - 1.0
    trou = np.sqrt((x + 0.55) ** 2 + (y + 0.35) ** 2) - 0.16
    encoche = np.sqrt((x - 0.95) ** 2 + (y + 0.6) ** 2) - 0.35
    d2 = np.maximum(np.maximum(forme * 0.9, -trou), -encoche)
    pal = extrusion(q, d2, 0.04, 0.02)
    cols = [((-0.4, 0.45), 1), ((0.15, 0.6), 2), ((0.65, 0.35), 3), ((0.55, -0.1), 4), ((-0.05, 0.1), 5)]
    out = [(pal, 9)]
    for (cx, cy), k in cols:
        out.append((sphere(np.stack([q[:, 0] - cx, q[:, 1] - cy, (q[:, 2] - 0.06) * 2.2], -1), 0.15) / 2.2 * 1.6, k))
    pinceau = capsule(p, (-0.9, -0.9, 0.5), (0.7, 0.3, 0.45), 0.05)
    poils = cone_arrondi(tr(p, (0.7, 0.3, 0.45), rot('z', np.arctan2(-1.6, 1.2) + 0.0) @ rot('z', 0)), 0.07, 0.01, 0.0001)
    out.append((pinceau, 7))
    return union(*out)
M_PAL = {9: bois((0.80, 0.58, 0.34), 30), 1: laque((0.85, 0.10, 0.12), 0.2), 2: laque((1.0, 0.78, 0.05), 0.2), 3: laque((0.10, 0.45, 0.85), 0.2),
         4: laque((0.10, 0.62, 0.25), 0.2), 5: laque((0.98, 0.98, 0.98), 0.2), 7: laque((0.18, 0.12, 0.08), 0.3)}

@scene('r-outils')
def outils(p):                       # marteau et tournevis croisés
    q = tr(p, (0, 0, 0), rot('z', -0.7))
    manche = capsule(q, (0, -1.25, 0), (0, 0.55, 0), 0.10)
    tete = boite(tr(q, (0.1, 0.75, 0)), (0.55, 0.16, 0.16), 0.05)
    panne = cone_arrondi(tr(q, (-0.45, 0.75, 0), rot('z', np.pi / 2)), 0.14, 0.09, 0.25)
    r = tr(p, (0, 0, 0), rot('z', 0.7))
    tm = capsule(r, (0, -1.2, 0.25), (0, -0.2, 0.25), 0.14)
    tige = capsule(r, (0, -0.2, 0.25), (0, 1.05, 0.25), 0.045)
    return union((manche, 1), (np.minimum(tete, panne), 2), (tm, 3), (tige, 2))
M_OUT = {1: bois((0.70, 0.45, 0.22), 30), 2: ACIER, 3: laque((0.90, 0.25, 0.12), 0.25)}

@scene('r-marmite')
def marmite(p):
    corps = cylY(tr(p, (0, -0.3, 0)), 0.95, 0.6, 0.2)
    creux = cylY(tr(p, (0, 0.05, 0)), 0.87, 0.6, 0.15)
    pot = np.maximum(corps, -creux)
    rebord = tore(tr(p, (0, 0.30, 0)), 0.93, 0.045)
    anses = np.minimum(tore(tr(p, (1.02, 0.08, 0), rot('z', np.pi / 2)), 0.14, 0.05), tore(tr(p, (-1.02, 0.08, 0), rot('z', np.pi / 2)), 0.14, 0.05))
    cuill = capsule(p, (0.2, 0.05, 0.1), (0.75, 1.25, -0.3), 0.06)
    bout = sphere(np.stack([p[:, 0] - 0.18, (p[:, 1] - 0.0) * 1.6, p[:, 2] - 0.1], -1), 0.2) / 1.6
    soupe = cylY(tr(p, (0, 0.1, 0)), 0.86, 0.02, 0.0)
    return union((np.minimum(pot, rebord), 1), (anses, 2), (np.minimum(cuill, bout), 3), (soupe, 4))
M_MAR = {1: laque((0.86, 0.30, 0.42), 0.2), 2: ACIER, 3: bois((0.78, 0.55, 0.30), 30), 4: mat_((0.92, 0.55, 0.20), 0.3)}

@scene('r-boussole')
def boussole(p):
    q = tr(p, (0, 0, 0), rot('x', 1.05))
    boit = cylY(q, 1.0, 0.16, 0.08); fond = cylY(tr(q, (0, 0.1, 0)), 0.86, 0.08, 0.0)
    boit = np.maximum(boit, -fond)
    cadran = cylY(tr(q, (0, 0.04, 0)), 0.86, 0.02, 0.0)
    anneau = tore(tr(q, (0, 1.12, 0), rot('x', np.pi / 2)), 0.16, 0.045)
    x, z = q[:, 0], q[:, 2]
    aig1 = extrusion(np.stack([x, z, q[:, 1] - 0.09], -1), np.maximum(np.abs(x) * 6 + z * 0.9 - 0.62, -z - 0.02), 0.018, 0.01)
    aig2 = extrusion(np.stack([x, z, q[:, 1] - 0.09], -1), np.maximum(np.abs(x) * 6 - z * 0.9 - 0.62, z - 0.02), 0.018, 0.01)
    piv = cylY(tr(q, (0, 0.11, 0)), 0.06, 0.03, 0.02)
    return union((np.minimum(boit, anneau), 1), (cadran, 2), (aig1, 3), (aig2, 4), (piv, 1))
def _cadran(P, N):
    q = tr(P, (0, 0, 0), rot('x', 1.05)); a = np.arctan2(q[:, 2], q[:, 0]); r = np.sqrt(q[:, 0]**2 + q[:, 2]**2)
    c = np.ones((len(P), 3)) * np.array((0.97, 0.95, 0.90))
    t = (np.abs(np.sin(a * 18)) < 0.12) & (r > 0.72); c[t] = (0.25, 0.25, 0.3)
    T = (np.abs(np.sin(a * 2)) < 0.03) & (r > 0.6); c[T] = (0.15, 0.15, 0.2); return c
M_BOU = {1: LAITON, 2: dict(couleur=_cadran, rugosite=0.5), 3: laque((0.85, 0.12, 0.12), 0.2), 4: laque((0.25, 0.28, 0.35), 0.2)}

# ═════════════════ INTERFACE ═════════════════
@scene('r-calendrier')
def calendrier(p):
    q = tr(p, (0, 0, 0), rot('y', -0.3) @ rot('x', 0.12))
    bloc = boite(q, (1.0, 1.0, 0.12), 0.1)
    tete = boite(tr(q, (0, 0.72, 0.02)), (1.0, 0.28, 0.14), 0.1)
    anneaux = np.minimum(tore(tr(q, (-0.45, 1.0, 0.05), rot('x', np.pi / 2) @ rot('z', 0)), 0.13, 0.04), tore(tr(q, (0.45, 1.0, 0.05), rot('x', np.pi / 2)), 0.13, 0.04))
    return union((bloc, 1), (np.maximum(tete, -bloc + 0.0) if False else tete, 2), (anneaux, 3))
def _grille(P, N):
    q = tr(P, (0, 0, 0), rot('y', -0.3) @ rot('x', 0.12)); x, y = q[:, 0], q[:, 1]
    c = np.ones((len(P), 3)) * np.array((0.98, 0.98, 0.99))
    gx = (x + 0.78) / 0.39; gy = (0.25 - y) / 0.3
    cel = (np.abs(gx - np.round(gx)) < 0.36) & (np.abs(gy - np.round(gy)) < 0.33) & (gx > -0.4) & (gx < 4.4) & (gy > -0.4) & (gy < 3.4) & (N[:, 2] > 0.5)
    c[cel] = (0.86, 0.90, 0.97)
    ici = cel & (np.round(gx) == 2) & (np.round(gy) == 1); c[ici] = (0.95, 0.30, 0.30); return c
M_CAL = {1: dict(couleur=_grille, rugosite=0.6), 2: laque((0.20, 0.40, 0.90), 0.25), 3: CHROME}

@scene('r-horloge')
def horloge(p):                      # réveil
    q = p
    corps = cylY(tr(q, (0, 0, 0), rot('x', np.pi / 2)), 0.9, 0.28, 0.12)
    face = cylY(tr(q, (0, 0, 0.27), rot('x', np.pi / 2)), 0.76, 0.03, 0.0)
    cl = np.minimum(sphere(tr(q, (-0.62, 0.92, 0)), 0.3), sphere(tr(q, (0.62, 0.92, 0)), 0.3))
    cl = np.maximum(cl, -(tr(q, (0, 0.85, 0))[:, 1]))
    pieds = np.minimum(capsule(q, (-0.45, -0.75, 0), (-0.7, -1.15, 0), 0.07), capsule(q, (0.45, -0.75, 0), (0.7, -1.15, 0), 0.07))
    bouton = cylY(tr(q, (0, 1.0, 0)), 0.1, 0.08, 0.03)
    aig = np.minimum(capsule(q, (0, 0, 0.31), (0, 0.48, 0.31), 0.03), capsule(q, (0, 0, 0.31), (0.32, -0.12, 0.31), 0.03))
    return union((corps, 1), (face, 2), (np.minimum(cl, bouton), 3), (pieds, 3), (aig, 4))
def _face(P, N):
    a = np.arctan2(P[:, 1], P[:, 0]); r = np.sqrt(P[:, 0]**2 + P[:, 1]**2)
    c = np.ones((len(P), 3)) * np.array((0.99, 0.98, 0.95))
    c[(np.abs(np.sin(a * 6)) < 0.08) & (r > 0.58)] = (0.2, 0.22, 0.3); return c
M_HOR = {1: laque((0.10, 0.62, 0.66), 0.22), 2: dict(couleur=_face, rugosite=0.4), 3: CHROME, 4: laque((0.15, 0.15, 0.2), 0.3)}

def _sab_prof(y): return 0.07 + 0.55 * np.abs(y / 0.9) ** 1.6
@scene('r-sablier')
def sablier(p):
    haut = cylY(tr(p, (0, 1.02, 0)), 0.78, 0.07, 0.04); bas = cylY(tr(p, (0, -1.02, 0)), 0.78, 0.07, 0.04)
    mont = np.minimum.reduce([cylY(tr(p, (0.62 * np.cos(a), 0, 0.62 * np.sin(a))), 0.05, 0.98, 0.02) for a in (0.5, 2.6, 4.7)])
    verre = revolution(p, _sab_prof, -0.92, 0.92)
    sable_b = revolution(tr(p, (0, 0, 0)), lambda y: _sab_prof(y) * 0.9, -0.9, -0.45)
    tas = cone_arrondi(tr(p, (0, -0.5, 0)), 0.22, 0.04, 0.3)
    sable_h = revolution(p, lambda y: _sab_prof(y) * 0.9, 0.1, 0.42)
    filet = cylY(p, 0.012, 0.5)
    return union((np.minimum(haut, bas), 1), (mont, 1), (verre, 2), (np.minimum.reduce([sable_b, tas, sable_h, filet]), 3))
def _sab_sv(p):
    haut = cylY(tr(p, (0, 1.02, 0)), 0.78, 0.07, 0.04); bas = cylY(tr(p, (0, -1.02, 0)), 0.78, 0.07, 0.04)
    mont = np.minimum.reduce([cylY(tr(p, (0.62 * np.cos(a), 0, 0.62 * np.sin(a))), 0.05, 0.98, 0.02) for a in (0.5, 2.6, 4.7)])
    sable_b = revolution(p, lambda y: _sab_prof(y) * 0.9, -0.9, -0.45)
    tas = cone_arrondi(tr(p, (0, -0.5, 0)), 0.22, 0.04, 0.3)
    sable_h = revolution(p, lambda y: _sab_prof(y) * 0.9, 0.1, 0.42)
    return union((np.minimum.reduce([haut, bas, mont]), 1), (np.minimum.reduce([sable_b, tas, sable_h, cylY(p, 0.012, 0.5)]), 3))
M_SAB = {1: bois((0.50, 0.28, 0.12), 26), 2: VERRE, 3: mat_((0.93, 0.76, 0.45), 0.8)}

def _livre(p, c, R, l=0.95, h=1.25, e=0.24):
    q = tr(p, c, R)
    cou = boite(q, (l, h, e), 0.05); dos = cylY(tr(q, (-l + 0.02, 0, 0)), e + 0.01, h, 0.04)
    pages = boite(tr(q, (0.06, 0, 0)), (l - 0.04, h - 0.06, e - 0.04), 0.01)
    creux = boite(tr(q, (0.12, 0, 0)), (l, h - 0.05, e - 0.03))
    return np.maximum(np.minimum(cou, dos), -creux), pages
@scene('r-livre')
def livre(p):
    cv, pg = _livre(p, (0, 0, 0), rot('y', -0.75) @ rot('x', 0.12))
    sig = boite(tr(p, (0.25, -1.35, 0.25)), (0.06, 0.16, 0.01), 0.005)
    return union((cv, 1), (pg, 2), (sig, 3))
def _cuir(c):
    def col(P, N):
        g = 0.95 + 0.05 * np.sin(P[:, 0] * 5.0 + np.sin(P[:, 1] * 4.0) * 1.5) * np.cos(P[:, 2] * 3.0 + P[:, 1] * 2.0)
        return np.stack([c[0] * g, c[1] * g, c[2] * g], -1)
    return dict(couleur=col, rugosite=0.38, vernis=0.45)
def _tranche(P, N):
    s = 0.92 + 0.06 * np.sin((P[:, 0] + P[:, 2]) * 260); return np.stack([0.98 * s, 0.95 * s, 0.86 * s], -1)
M_LIVRE = {1: _cuir((0.12, 0.30, 0.68)), 2: dict(couleur=_tranche, rugosite=0.85), 3: mat_((0.80, 0.12, 0.15), 0.5)}

@scene('r-livres')
def livres(p):
    a1, b1 = _livre(p, (0, -0.85, 0), rot('x', np.pi / 2) @ rot('z', 0.05), 1.05, 0.72, 0.17)
    a2, b2 = _livre(p, (0.06, -0.47, 0), rot('y', 0.25) @ rot('x', np.pi / 2), 0.95, 0.68, 0.17)
    a3, b3 = _livre(p, (-0.05, -0.09, 0), rot('y', -0.18) @ rot('x', np.pi / 2), 0.88, 0.62, 0.17)
    return union((a1, 1), (a2, 2), (a3, 3), (np.minimum.reduce([b1, b2, b3]), 4))
M_LIVRES = {1: _cuir((0.62, 0.16, 0.14)), 2: _cuir((0.14, 0.38, 0.66)), 3: _cuir((0.12, 0.50, 0.30)), 4: dict(couleur=_tranche, rugosite=0.85)}

@scene('r-crayon')
def crayon(p):
    q = tr(p, (0, 0, 0), rot('z', -0.8) @ rot('x', np.pi / 2) @ rot('z', 0.26))
    corps = hexa(tr(q, (0, 0, -0.15)), 0.17, 0.95)
    bois_ = cone_arrondi(tr(q, (0, 0, 0.8), rot('x', -np.pi / 2)), 0.175, 0.05, 0.38)
    mine = cone_arrondi(tr(q, (0, 0, 1.17), rot('x', -np.pi / 2)), 0.052, 0.008, 0.14)
    vir = cylY(tr(q, (0, 0, -1.18), rot('x', np.pi / 2)), 0.185, 0.14, 0.02)
    gom = cylY(tr(q, (0, 0, -1.42), rot('x', np.pi / 2)), 0.175, 0.13, 0.08)
    return union((corps, 1), (bois_, 2), (mine, 3), (vir, 4), (gom, 5))
M_CRAYON = {1: laque((1.0, 0.76, 0.08), 0.22), 2: bois((0.93, 0.76, 0.55), 60), 3: dict(couleur=(0.22, 0.22, 0.25), rugosite=0.3, metal=0.5),
            4: ACIER, 5: mat_((0.95, 0.50, 0.55), 0.7)}

@scene('r-stylo')
def stylo(p):                        # stylo-plume
    q = tr(p, (0, 0, 0), rot('z', -0.8) @ rot('x', np.pi / 2))
    corps = cylY(tr(q, (0, 0, -0.2), rot('x', np.pi / 2)), 0.15, 0.95, 0.1)
    bague = cylY(tr(q, (0, 0, 0.55), rot('x', np.pi / 2)), 0.16, 0.05, 0.02)
    sec = cone_arrondi(tr(q, (0, 0, 0.6), rot('x', -np.pi / 2)), 0.14, 0.09, 0.3)
    plume = extrusion(tr(q, (0, 0, 0.9), rot('x', np.pi / 2)), np.abs(q[:, 0]) * 3 - (0.32 - (q[:, 2] - 0.9)) * 0.9, 0.02, 0.01)
    plume = np.maximum(cone_arrondi(tr(q, (0, 0, 0.88), rot('x', -np.pi / 2)), 0.1, 0.005, 0.42), np.abs(q[:, 1] - 0.03) - 0.02)
    clip = capsule(q, (0, 0.17, -0.9), (0, 0.17, -0.25), 0.03)
    return union((corps, 1), (np.minimum(bague, clip), 2), (sec, 1), (plume, 3))
M_STYLO = {1: laque((0.06, 0.12, 0.32), 0.12), 2: OR, 3: OR}

@scene('r-presse-papier')
def presse(p):
    q = tr(p, (0, 0, 0), rot('y', -0.35) @ rot('x', 0.15))
    plaque = boite(q, (0.9, 1.2, 0.05), 0.08)
    feuille = boite(tr(q, (0, -0.08, 0.07)), (0.75, 1.0, 0.01), 0.005)
    pince = boite(tr(q, (0, 1.18, 0.11)), (0.42, 0.14, 0.07), 0.05)
    anneau = tore(tr(q, (0, 1.38, 0.08), rot('x', np.pi / 2)), 0.16, 0.04)
    lignes = [boite(tr(q, (0.12, 0.45 - k * 0.28, 0.085)), (0.42 - 0.1 * (k == 3), 0.03, 0.004), 0.003) for k in range(4)]
    coches = [np.minimum(capsule(tr(q, (0, 0, 0.09)), (-0.58, 0.47 - k * 0.28, 0), (-0.51, 0.40 - k * 0.28, 0), 0.025),
                         capsule(tr(q, (0, 0, 0.09)), (-0.51, 0.40 - k * 0.28, 0), (-0.40, 0.55 - k * 0.28, 0), 0.025)) for k in range(3)]
    return union((plaque, 1), (feuille, 2), (np.minimum(pince, anneau), 3), (np.minimum.reduce(lignes), 4), (np.minimum.reduce(coches), 5))
M_PRESSE = {1: laque((0.95, 0.45, 0.10), 0.3), 2: dict(couleur=(0.98, 0.97, 0.94), rugosite=0.8), 3: CHROME, 4: mat_((0.62, 0.68, 0.78), 0.7), 5: laque((0.10, 0.62, 0.30), 0.4)}

@scene('r-cible', cam=(0, 0.6, 7.0))
def cible(p):
    q = tr(p, (0, 0, 0), rot('y', -0.45))
    disque = cylY(tr(q, (0, 0, 0), rot('x', np.pi / 2)), 1.05, 0.12, 0.08)
    fl = capsule(p, (0.0, 0.0, 0.1), (1.0, 0.85, 0.8), 0.04)
    pointe = sphere(tr(p, (0.0, 0.0, 0.12)), 0.05)
    emp = np.minimum.reduce([boite(tr(p, (0.92, 0.78, 0.74), rot('z', 0.7) @ rot('x', a)), (0.03, 0.18, 0.11), 0.01) for a in (0, 1.05, 2.1)])
    return union((disque, 1), (np.minimum(fl, pointe), 2), (emp, 3))
def _anneaux(P, N):
    q = tr(P, (0, 0, 0), rot('y', -0.45)); r = np.sqrt(q[:, 0]**2 + q[:, 1]**2)
    k = np.floor(r / 0.21).astype(int); c = np.where((k % 2 == 0)[:, None], np.array((0.92, 0.18, 0.22)), np.array((0.98, 0.97, 0.95)))
    c[N @ np.array([0, 0, 1]) < 0.3] = (0.90, 0.88, 0.85); return c
M_CIBLE = {1: dict(couleur=_anneaux, rugosite=0.3, vernis=0.5), 2: CHROME, 3: laque((0.95, 0.75, 0.10), 0.3)}

@scene('r-coche')
def coche(p):
    disque = cylY(tr(p, (0, 0, 0), rot('x', np.pi / 2 - 0.25)), 1.0, 0.16, 0.14)
    q = tr(p, (0, 0, 0.18), rot('x', -0.25))
    ch = lisse(capsule(q, (-0.45, 0.02, 0), (-0.12, -0.32, 0), 0.11), capsule(q, (-0.12, -0.32, 0), (0.48, 0.38, 0), 0.11), 0.05)
    return union((disque, 1), (ch, 2))
M_COCHE = {1: laque((0.10, 0.62, 0.32), 0.2), 2: laque((1, 1, 1), 0.25)}

@scene('r-bulle')
def bulle(p):
    b = _bulle(p, (0, 0.1, 0))
    pts = np.minimum.reduce([sphere(tr(p, (dx, 0.1, 0.5)), 0.11) for dx in (-0.4, 0, 0.4)])
    return union((b, 1), (pts, 2))
M_BULLE = {1: laque((0.20, 0.45, 0.92), 0.22), 2: laque((1, 1, 1), 0.2)}

@scene('r-megaphone')
def megaphone(p):
    q = tr(p, (0.15, 0.1, 0), rot('z', -np.pi / 2 + 0.25) @ rot('x', 0.5))
    pav = cone_arrondi(tr(q, (0, -0.55, 0)), 0.25, 0.72, 1.2)
    creux = cone_arrondi(tr(q, (0, -0.45, 0)), 0.2, 0.66, 1.25)
    pav = np.maximum(pav, -creux)
    arr = cylY(tr(q, (0, -0.75, 0)), 0.27, 0.25, 0.08)
    poign = capsule(p, (-0.35, -0.15, 0.1), (-0.25, -0.85, 0.2), 0.11)
    fond = cylY(tr(q, (0, 0.55, 0)), 0.6, 0.02, 0.0)
    return union((pav, 1), (arr, 2), (poign, 2), (fond, 3))
M_MEGA = {1: laque((0.18, 0.40, 0.90), 0.2), 2: mat_((0.15, 0.17, 0.22), 0.4), 3: mat_((0.85, 0.88, 0.95), 0.5)}

@scene('r-cadeau')
def cadeau(p):
    q = tr(p, (0, -0.15, 0), rot('y', -0.55))
    boite_ = boite(q, (0.8, 0.65, 0.8), 0.04); couv = boite(tr(q, (0, 0.72, 0)), (0.88, 0.14, 0.88), 0.04)
    ruban = np.minimum(boite(q, (0.17, 0.88, 0.83), 0.01), boite(q, (0.83, 0.88, 0.17), 0.01))
    ruban = np.maximum(ruban, np.minimum(boite_, couv) - 0.025)
    noeud = np.minimum(tore(tr(q, (-0.3, 1.0, 0), rot('z', 0.6)), 0.25, 0.08), tore(tr(q, (0.3, 1.0, 0), rot('z', -0.6)), 0.25, 0.08))
    return union((np.minimum(boite_, couv), 1), (ruban, 2), (noeud, 2))
M_CADEAU = {1: laque((0.15, 0.45, 0.88), 0.25), 2: dict(couleur=(1.0, 0.78, 0.22), rugosite=0.25, metal=0.6)}

@scene('r-flamme')
def flamme(p):
    bas = sphere(np.stack([p[:, 0], p[:, 1] + 0.45, p[:, 2] * 1.25], -1), 0.62) / 1.25
    pointe = cone_arrondi(tr(p, (0.05, -0.45, 0), rot('z', 0.12)), 0.5, 0.02, 1.55)
    langue = cone_arrondi(tr(p, (-0.3, -0.3, 0.05), rot('z', 0.55)), 0.28, 0.01, 0.85)
    d = lisse(lisse(bas, pointe, 0.25), langue, 0.15)
    return d, ids(len(p), 1)
def _feu(P, N):
    t = np.clip((P[:, 1] + 1.05) / 2.2, 0, 1); bord = 1 - np.clip(N[:, 2], 0, 1)
    coeur = np.clip(1 - t * 1.4 - bord * 0.9, 0, 1)
    r = np.ones(len(P)); g = 0.30 + 0.62 * coeur; b = 0.05 + 0.45 * coeur ** 2
    return np.stack([r, g, b], -1)
M_FLAMME = {1: dict(couleur=_feu, rugosite=0.5, vernis=0.3, emissif=0.55)}

def _coupe(y): return np.where(y > 0.0, 0.25 + 0.55 * np.clip(y / 0.95, 0, 1) ** 0.6, 0.1 + 0.15 * np.clip((y + 0.4) / 0.4, 0, 1))
@scene('r-trophee')
def trophee(p):
    coupe = revolution(tr(p, (0, 0.1, 0)), _coupe, -0.4, 0.95)
    creux = revolution(tr(p, (0, 0.17, 0)), lambda y: _coupe(y) - 0.06, 0.15, 1.0)
    coupe = np.maximum(coupe, -creux)
    pied = cylY(tr(p, (0, -0.42, 0)), 0.09, 0.15, 0.03)
    socle = np.minimum(cylY(tr(p, (0, -0.68, 0)), 0.45, 0.1, 0.04), boite(tr(p, (0, -0.92, 0)), (0.55, 0.15, 0.4), 0.05))
    anses = np.minimum(tore(tr(p, (0.82, 0.65, 0), rot('x', np.pi / 2)), 0.25, 0.05), tore(tr(p, (-0.82, 0.65, 0), rot('x', np.pi / 2)), 0.25, 0.05))
    anses = np.maximum(anses, -revolution(tr(p, (0, 0.1, 0)), _coupe, -0.4, 0.95))
    return union((np.minimum.reduce([coupe, pied, anses, cylY(tr(p, (0, -0.68, 0)), 0.45, 0.1, 0.04)]), 1), (boite(tr(p, (0, -0.92, 0)), (0.55, 0.15, 0.4), 0.05), 2))
M_TROPH = {1: OR, 2: laque((0.12, 0.12, 0.16), 0.25)}

@scene('r-progres')
def progres(p):
    q = tr(p, (0, 0, 0), rot('y', -0.4))
    b = [boite(tr(q, (-0.62 + k * 0.62, -0.95 + h, 0)), (0.22, h, 0.22), 0.07) for k, h in enumerate((0.38, 0.62, 0.92))]
    fl = np.minimum(capsule(q, (-0.95, -0.05, 0.4), (-0.25, 0.45, 0.4), 0.08), capsule(q, (-0.25, 0.45, 0.4), (0.15, 0.25, 0.4), 0.08))
    fl = np.minimum(fl, capsule(q, (0.15, 0.25, 0.4), (0.82, 0.95, 0.4), 0.08))
    tete = cone_arrondi(tr(q, (0.82, 0.95, 0.4), rot('z', -0.8)), 0.22, 0.02, 0.32)
    return union((b[0], 1), (b[1], 2), (b[2], 3), (np.minimum(fl, tete), 4))
M_PROG = {1: laque((0.10, 0.70, 0.72), 0.22), 2: laque((0.20, 0.42, 0.92), 0.22), 3: laque((0.45, 0.30, 0.85), 0.22), 4: OR}

@scene('r-cle')
def cle(p):
    q = tr(p, (0, 0, 0), rot('z', 0.75))
    tete = tore(tr(q, (0, 0.75, 0), rot('x', np.pi / 2)), 0.36, 0.11)
    tige = capsule(q, (0, 0.38, 0), (0, -1.15, 0), 0.085)
    dents = np.minimum(boite(tr(q, (0.17, -0.95, 0)), (0.13, 0.06, 0.06), 0.02), boite(tr(q, (0.14, -0.72, 0)), (0.10, 0.05, 0.06), 0.02))
    return np.minimum.reduce([tete, tige, dents]), ids(len(p), 1)
M_CLE = {1: OR}

@scene('r-cadenas')
def cadenas(p):
    corps = boite(tr(p, (0, -0.35, 0)), (0.78, 0.62, 0.3), 0.12)
    anse = tore(tr(p, (0, 0.38, 0), rot('x', np.pi / 2)), 0.46, 0.1)
    anse = np.maximum(anse, -(p[:, 1] - 0.3))
    jamb = np.minimum(cylY(tr(p, (0.46, 0.25, 0)), 0.1, 0.18), cylY(tr(p, (-0.46, 0.25, 0)), 0.1, 0.18))
    trou = np.minimum(cylY(tr(p, (0, -0.25, 0.3), rot('x', np.pi / 2)), 0.1, 0.05), boite(tr(p, (0, -0.45, 0.3)), (0.04, 0.15, 0.05)))
    return union((np.maximum(corps, -trou), 1), (np.minimum(anse, jamb), 2), (trou + 0.02, 3))
M_CADENAS = {1: OR, 2: CHROME, 3: mat_((0.2, 0.15, 0.05), 0.5)}

def _amp(y): return np.where(y > -0.1, 0.62 * np.sqrt(np.clip(1 - ((y - 0.45) / 0.62)**2, 0, 1)), 0.3 + 0.12 * (y + 0.1) / 0.1 * 0 + 0.32 * np.clip((y + 0.45) / 0.35, 0, 1))
@scene('r-ampoule')
def ampoule(p):
    verre = revolution(tr(p, (0, 0, 0)), _amp, -0.45, 1.07)
    culot = np.maximum(cylY(tr(p, (0, -0.72, 0)), 0.3, 0.28, 0.04), -tore(tr(p, (0, -0.72, 0)), 0.33, 0.035) + 0.0)
    culot = np.minimum(culot, sphere(tr(p, (0, -1.0, 0)), 0.14))
    fil = np.minimum.reduce([capsule(p, (-0.12, -0.35, 0), (-0.12, 0.35, 0), 0.015), capsule(p, (0.12, -0.35, 0), (0.12, 0.35, 0), 0.015), tore(tr(p, (0, 0.38, 0), rot('x', np.pi / 2)), 0.12, 0.025)])
    return union((verre, 1), (culot, 2), (fil, 3))
def _amp_sv(p):
    culot = np.minimum(cylY(tr(p, (0, -0.72, 0)), 0.3, 0.28, 0.04), sphere(tr(p, (0, -1.0, 0)), 0.14))
    fil = np.minimum.reduce([capsule(p, (-0.12, -0.35, 0), (-0.12, 0.35, 0), 0.015), capsule(p, (0.12, -0.35, 0), (0.12, 0.35, 0), 0.015), tore(tr(p, (0, 0.38, 0), rot('x', np.pi / 2)), 0.12, 0.025)])
    return union((culot, 2), (fil, 3))
M_AMP = {1: dict(couleur=(1.0, 0.92, 0.55), rugosite=0.05, verre=True), 2: ACIER, 3: dict(couleur=(1.0, 0.75, 0.25), rugosite=0.5, emissif=1.2)}

@scene('r-etoile')
def etoile(p):
    q = tr(p, (0, 0.05, 0), rot('y', -0.3))
    d2 = etoile2d(q[:, 0], q[:, 1], 1.15, 0.48)
    bomb = 0.22 * np.clip(1 - np.sqrt(q[:, 0]**2 + q[:, 1]**2) / 1.15, 0, 1)
    return extrusion(np.stack([q[:, 0], q[:, 1], q[:, 2] / (0.12 + bomb) * 0.12], -1), d2, 0.12, 0.05) * 0.7, ids(len(p), 1)
M_ETOILE = {1: OR}

@scene('r-maison')
def maison(p):
    q = tr(p, (0, -0.25, 0), rot('y', -0.55))
    murs = boite(q, (0.75, 0.62, 0.62), 0.04)
    x, y = q[:, 0], q[:, 1] - 0.62
    toit2 = np.maximum(np.abs(x) * 0.78 + y * 0.62 - 0.70, -y)
    toit = np.maximum(np.maximum(toit2, np.abs(q[:, 2]) - 0.74), -0.0 * y) - 0.03
    porte = boite(tr(q, (0.0, -0.3, 0.62)), (0.2, 0.32, 0.03), 0.03)
    fen = boite(tr(q, (0.75, 0.05, 0)), (0.03, 0.18, 0.2), 0.02)
    chem = boite(tr(q, (0.38, 1.05, 0.2)), (0.1, 0.2, 0.1), 0.02)
    return union((murs, 1), (np.minimum(toit, chem), 2), (porte, 3), (fen, 4))
M_MAISON = {1: mat_((0.97, 0.94, 0.88), 0.6), 2: laque((0.80, 0.25, 0.18), 0.3), 3: bois((0.50, 0.28, 0.12), 30), 4: dict(couleur=(0.55, 0.75, 0.95), rugosite=0.05, vernis=1.0)}

@scene('r-profil')
def profil(p):
    tete = sphere(tr(p, (0, 0.45, 0)), 0.48)
    buste = np.maximum(sphere(np.stack([p[:, 0] / 1.35, (p[:, 1] + 1.05) / 0.95, p[:, 2] / 0.8], -1), 1.0) * 0.8, p[:, 1] + 1.0 - 0.0)
    buste = np.maximum(sphere(np.stack([p[:, 0] / 1.3, (p[:, 1] + 1.0) / 0.95, p[:, 2] / 0.75], -1), 1.0) * 0.75, -(p[:, 1] + 1.0))
    return union((lisse(tete, buste, 0.05), 1))
M_PROFIL = {1: laque((0.28, 0.45, 0.85), 0.25)}

@scene('r-calculatrice')
def calculatrice(p):
    q = tr(p, (0, 0, 0), rot('y', -0.3) @ rot('x', 0.2))
    corps = boite(q, (0.75, 1.1, 0.12), 0.1)
    ecran = boite(tr(q, (0, 0.68, 0.12)), (0.58, 0.22, 0.015), 0.02)
    tou = 1e9; tops = 1e9
    for i in range(4):
        for j in range(4):
            d = boite(tr(q, (-0.45 + i * 0.3, 0.22 - j * 0.3, 0.13)), (0.11, 0.1, 0.04), 0.035)
            if i == 3: tops = np.minimum(tops, d)
            else: tou = np.minimum(tou, d)
    return union((corps, 1), (ecran, 2), (tou, 3), (tops, 4))
M_CALC = {1: laque((0.35, 0.33, 0.62), 0.3), 2: dict(couleur=(0.72, 0.84, 0.72), rugosite=0.2, vernis=0.6), 3: laque((0.93, 0.93, 0.96), 0.3), 4: laque((1.0, 0.55, 0.15), 0.3)}

@scene('r-classeur')
def classeur(p):                     # boîte à fiches d'archives (annales)
    q = tr(p, (0, -0.2, 0), rot('y', -0.5) @ rot('x', 0.1))
    caisse = boite(q, (0.85, 0.55, 0.62), 0.05); vide = boite(tr(q, (0, 0.1, 0)), (0.78, 0.55, 0.55))
    caisse = np.maximum(caisse, -vide)
    poig = boite(tr(q, (0, 0.0, 0.64)), (0.22, 0.07, 0.03), 0.02)
    fiches = 1e9; tabs = []
    for k in range(6):
        z = -0.42 + k * 0.17
        f = boite(tr(q, (0, 0.35 + 0.04 * (k % 2), z), rot('x', -0.15)), (0.72, 0.42, 0.012), 0.005)
        fiches = np.minimum(fiches, f)
        tabs.append(boite(tr(q, (-0.5 + (k % 3) * 0.45, 0.80 + 0.04 * (k % 2), z), rot('x', -0.15)), (0.14, 0.06, 0.014), 0.01))
    return union((caisse, 1), (poig, 2), (fiches, 3), (np.minimum.reduce(tabs[0::2]), 4), (np.minimum.reduce(tabs[1::2]), 5))
M_CLASS = {1: bois((0.62, 0.38, 0.18), 26), 2: LAITON, 3: dict(couleur=(0.98, 0.96, 0.90), rugosite=0.8), 4: laque((0.92, 0.30, 0.30), 0.4), 5: laque((0.20, 0.50, 0.92), 0.4)}

@scene('r-question')
def question(p):
    q = tr(p, (0, 0.1, 0), rot('y', -0.3))
    arc = np.maximum(tore(tr(q, (0, 0.45, 0), rot('x', np.pi / 2)), 0.42, 0.16), -(q[:, 1] - 0.45) * 0 - 1)
    a = np.arctan2(q[:, 1] - 0.45, q[:, 0]); arc = np.where((a < -1.75) & (a > -np.pi), arc + 0.3, arc)
    tige = capsule(q, (0.12, 0.03, 0), (0.0, -0.32, 0), 0.16)
    point = sphere(tr(q, (0, -0.85, 0)), 0.19)
    return union((lisse(arc, tige, 0.1), 1), (point, 1))
M_QUEST = {1: laque((0.90, 0.20, 0.25), 0.2)}

@scene('r-lecture')
def lecture(p):
    disque = cylY(tr(p, (0, 0, 0), rot('x', np.pi / 2 - 0.2)), 1.0, 0.14, 0.13)
    q = tr(p, (0.08, 0, 0.17), rot('x', -0.2))
    tri = extrusion(q, np.maximum(np.maximum(-q[:, 0] - 0.28, q[:, 0] * 0.5 + np.abs(q[:, 1]) * 0.87 - 0.3), -1), 0.05, 0.05)
    return union((disque, 1), (tri, 2))
M_LECT = {1: laque((0.18, 0.45, 0.92), 0.2), 2: laque((1, 1, 1), 0.25)}

@scene('r-loupe')
def loupe(p):
    q = tr(p, (0, 0, 0), rot('z', 0.7))
    cercle = tore(tr(q, (0, 0.35, 0), rot('x', np.pi / 2)), 0.62, 0.09)
    verre = cylY(tr(q, (0, 0.35, 0), rot('x', np.pi / 2)), 0.6, 0.03, 0.02)
    manche = capsule(q, (0, -0.3, 0), (0, -1.2, 0), 0.12)
    return union((cercle, 1), (verre, 3), (manche, 2))
M_LOUPE = {1: OR, 2: bois((0.35, 0.18, 0.08), 30), 3: dict(couleur=(0.80, 0.92, 1.0), rugosite=0.05, verre=True)}
def _loupe_sv(p):
    q = tr(p, (0, 0, 0), rot('z', 0.7))
    return union((tore(tr(q, (0, 0.35, 0), rot('x', np.pi / 2)), 0.62, 0.09), 1), (capsule(q, (0, -0.3, 0), (0, -1.2, 0), 0.12), 2))

@scene('r-groupe')
def groupe(p):
    out = []
    for dx, dz, k, s in ((-0.45, -0.3, 1, 0.85), (0.4, 0.2, 2, 1.0)):
        t = sphere(tr(p, (dx, 0.35 * s + 0.1, dz)), 0.36 * s)
        b = np.maximum(sphere(np.stack([(p[:, 0] - dx) / (0.95 * s), (p[:, 1] + 0.85) / (0.8 * s), (p[:, 2] - dz) / (0.6 * s)], -1), 1.0) * 0.6 * s, -(p[:, 1] + 0.85))
        out.append((lisse(t, b, 0.04), k))
    return union(*out)
M_GROUPE = {1: laque((0.55, 0.40, 0.85), 0.25), 2: laque((0.25, 0.48, 0.90), 0.25)}

@scene('r-ecole')
def ecole(p):
    q = tr(p, (0, -0.3, 0), rot('y', -0.5))
    bat = boite(q, (1.05, 0.5, 0.5), 0.03)
    tour = boite(tr(q, (0, 0.55, 0)), (0.32, 0.5, 0.48), 0.03)
    x, y = q[:, 0], q[:, 1] - 1.05
    toit = np.maximum(np.maximum(np.abs(x) * 0.8 + y * 0.6 - 0.32, -y), np.abs(q[:, 2]) - 0.55)
    mat_d = cylY(tr(q, (0, 1.55, 0)), 0.025, 0.32)
    drap = boite(tr(q, (0.2, 1.75, 0)), (0.2, 0.11, 0.01), 0.01)
    porte = boite(tr(q, (0, -0.2, 0.5)), (0.18, 0.3, 0.03), 0.03)
    fen = np.minimum.reduce([boite(tr(q, (dx, 0.05, 0.5)), (0.12, 0.14, 0.03), 0.02) for dx in (-0.75, -0.45, 0.45, 0.75)])
    horl = cylY(tr(q, (0, 0.6, 0.48), rot('x', np.pi / 2)), 0.15, 0.03, 0.02)
    return union((np.minimum(bat, tour), 1), (toit, 2), (mat_d, 3), (drap, 4), (porte, 5), (fen, 6), (horl, 7))
M_ECOLE = {1: mat_((0.96, 0.90, 0.78), 0.6), 2: laque((0.75, 0.22, 0.16), 0.3), 3: ACIER, 4: laque((0.10, 0.55, 0.30), 0.3), 5: bois((0.5, 0.28, 0.12), 30),
           6: dict(couleur=(0.55, 0.75, 0.95), rugosite=0.05, vernis=1.0), 7: mat_((1, 1, 1), 0.3)}

@scene('r-diplome')
def diplome(p):
    q = tr(p, (0, 0.1, 0), rot('y', -0.5) @ rot('x', 0.25))
    plat = boite(tr(q, (0, 0.35, 0)), (0.9, 0.04, 0.9), 0.02)
    calotte = np.maximum(sphere(np.stack([q[:, 0] / 1.0, (q[:, 1] - 0.3) / 0.55, q[:, 2] / 1.0], -1), 0.55) * 0.55, q[:, 1] - 0.33)
    bouton = cylY(tr(q, (0, 0.42, 0)), 0.07, 0.03, 0.02)
    gland = np.minimum(capsule(q, (0, 0.42, 0), (0.7, 0.38, 0.55), 0.02), capsule(q, (0.7, 0.38, 0.55), (0.72, -0.05, 0.6), 0.025))
    pompon = cone_arrondi(tr(q, (0.72, -0.3, 0.6)), 0.08, 0.03, 0.25)
    rouleau = cylY(tr(p, (0.05, -0.75, 0.3), rot('z', np.pi / 2 - 0.15)), 0.16, 0.95, 0.02)
    ruban = cylY(tr(p, (0.05, -0.75, 0.3), rot('z', np.pi / 2 - 0.15)), 0.17, 0.06, 0.01)
    return union((np.minimum.reduce([plat, calotte, bouton]), 1), (np.minimum(gland, pompon), 2), (rouleau, 3), (ruban, 4))
M_DIPL = {1: mat_((0.10, 0.11, 0.16), 0.45), 2: OR, 3: dict(couleur=(0.98, 0.95, 0.86), rugosite=0.75), 4: laque((0.80, 0.12, 0.16), 0.3)}

# ───────── tableau des scènes ─────────
MATS = {'r-francais': M_FR, 'r-maths': M_MATHS, 'r-physique': M_PHY, 'r-chimie': M_CHIMIE, 'r-svt': M_SVT, 'r-ecm': M_ECM, 'r-philo': M_PHILO,
        'r-info': M_INFO, 'r-tambour': M_TAMB, 'r-antique': M_ANT, 'r-ballon': M_BALLON, 'r-palette': M_PAL, 'r-outils': M_OUT, 'r-marmite': M_MAR,
        'r-boussole': M_BOU, 'r-calendrier': M_CAL, 'r-horloge': M_HOR, 'r-sablier': M_SAB, 'r-livre': M_LIVRE, 'r-livres': M_LIVRES,
        'r-crayon': M_CRAYON, 'r-stylo': M_STYLO, 'r-presse-papier': M_PRESSE, 'r-cible': M_CIBLE, 'r-coche': M_COCHE, 'r-bulle': M_BULLE,
        'r-megaphone': M_MEGA, 'r-cadeau': M_CADEAU, 'r-flamme': M_FLAMME, 'r-trophee': M_TROPH, 'r-progres': M_PROG, 'r-cle': M_CLE,
        'r-cadenas': M_CADENAS, 'r-ampoule': M_AMP, 'r-etoile': M_ETOILE, 'r-maison': M_MAISON, 'r-profil': M_PROFIL,
        'r-calculatrice': M_CALC, 'r-classeur': M_CLASS, 'r-question': M_QUEST, 'r-lecture': M_LECT, 'r-loupe': M_LOUPE,
        'r-groupe': M_GROUPE, 'r-ecole': M_ECOLE, 'r-diplome': M_DIPL}
GONFLE = {'r-boussole': 0.0}   # cavités fines : pas d'arrondi global
SANS_VERRE = {'r-chimie': _chimie_sv, 'r-sablier': _sab_sv, 'r-ampoule': _amp_sv, 'r-loupe': _loupe_sv}
for code, nom in (('gb', 'r-anglais'), ('de', 'r-allemand'), ('es', 'r-espagnol'), ('it', 'r-italien'), ('cn', 'r-chinois'), ('sa', 'r-arabe')):
    sc, m = _langue(code); SC[nom] = (sc, (0, 0.75, 7.0), 0.27); MATS[nom] = m

def produire(noms=None, dossier=SORTIE, apercu=None):
    from PIL import Image
    noms = noms or list(SC)
    vign = []
    for nom in noms:
        fn, cam, champ = SC[nom]
        im = rendre(fn, MATS[nom], taille=TAILLE, cam=cam, champ=champ, sans_verre=SANS_VERRE.get(nom), gonfle=GONFLE.get(nom, 0.022))
        c = finir(im, os.path.join(dossier, nom + '.webp'))
        vign.append((nom, c))
        print('✓', nom, flush=True)
    if apercu:
        cols = 8; rows = (len(vign) + cols - 1) // cols
        ap = Image.new('RGB', (cols * 150, rows * 150), (250, 247, 241))
        for i, (n, c) in enumerate(vign):
            t = c.resize((130, 130), Image.LANCZOS); fond = Image.new('RGBA', (150, 150), (250, 247, 241, 255)); fond.alpha_composite(t, (10, 10))
            ap.paste(fond.convert('RGB'), ((i % cols) * 150, (i // cols) * 150))
        ap.save(apercu)

if __name__ == '__main__':
    args = sys.argv[1:]; dossier = SORTIE; apercu = None
    if '--dossier' in args: i = args.index('--dossier'); dossier = args[i + 1]; del args[i:i + 2]
    if '--apercu' in args: i = args.index('--apercu'); apercu = args[i + 1]; del args[i:i + 2]
    produire(args or None, dossier, apercu)
