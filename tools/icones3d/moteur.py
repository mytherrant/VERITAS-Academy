"""Petit moteur de rendu 3D (lancer de rayons sur champs de distance) pour les icônes VÉRITAS.

Chaque icône est une scène : une fonction scene(p) -> (distance, matériau) sur des
tableaux de points (n, 3). Le moteur gère la caméra « studio », l'éclairage (clé en
haut à gauche, contre-jour, ambiance), les ombres douces, l'occlusion ambiante, le
rendu des matières (laque, métal, verre, bois, papier, caoutchouc) et l'ombre de
contact. Sortie : image RGBA transparente, sur-échantillonnée puis réduite.
"""
import numpy as np
from PIL import Image, ImageFilter

# ───────── primitives (p : (n,3)) ─────────
def L(v): return np.sqrt((v * v).sum(-1))
def sphere(p, r): return L(p) - r
def boite(p, b, r=0.0):
    q = np.abs(p) - (np.array(b) - r)
    return L(np.maximum(q, 0)) + np.minimum(q.max(-1), 0) - r
def cylY(p, r, h, a=0.0):
    d = np.stack([np.sqrt(p[:, 0]**2 + p[:, 2]**2) - (r - a), np.abs(p[:, 1]) - (h - a)], -1)
    return np.minimum(d.max(-1), 0) + L(np.maximum(d, 0)) - a
def tore(p, R, r):
    q = np.stack([np.sqrt(p[:, 0]**2 + p[:, 2]**2) - R, p[:, 1]], -1); return L(q) - r
def capsule(p, a, b, r):
    a, b = np.array(a, float), np.array(b, float); pa, ba = p - a, b - a
    h = np.clip((pa @ ba) / (ba @ ba), 0, 1); return L(pa - h[:, None] * ba) - r
def cone_arrondi(p, r1, r2, h):          # axe y, base r1 en y=0, sommet r2 en y=h
    q = np.stack([np.sqrt(p[:, 0]**2 + p[:, 2]**2), p[:, 1]], -1)
    b = (r1 - r2) / h; a = np.sqrt(1 - b * b); k = q @ np.array([-b, a])
    d1 = L(q) - r1; d2 = L(q - np.array([0, h])) - r2; d3 = q @ np.array([a, b]) - r1
    return np.where(k < 0, d1, np.where(k > a * h, d2, d3))
def revolution(p, profil, y0, y1):
    """Solide de révolution autour de y ; profil(y) -> rayon (vectorisé)."""
    y = np.clip(p[:, 1], y0, y1); rxz = np.sqrt(p[:, 0]**2 + p[:, 2]**2)
    d = (rxz - profil(y)) * 0.55
    dy = np.maximum(np.maximum(y0 - p[:, 1], p[:, 1] - y1), 0)
    return np.maximum(d, -1e9) + dy
# ───────── transformations ─────────
def rot(ax, a):
    c, s = np.cos(a), np.sin(a)
    if ax == 'x': return np.array([[1, 0, 0], [0, c, -s], [0, s, c]])
    if ax == 'y': return np.array([[c, 0, s], [0, 1, 0], [-s, 0, c]])
    return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])
def tr(p, t=(0, 0, 0), R=None):
    q = p - np.array(t, float)
    return q @ R if R is not None else q
def union(*ds):
    d = np.stack([x[0] for x in ds]); i = d.argmin(0)
    m = np.stack([np.broadcast_to(x[1], d.shape[1:]) for x in ds])
    return d.min(0), np.take_along_axis(m, i[None], 0)[0]
def lisse(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1); return b * (1 - h) + a * h - k * h * (1 - h)

# ───────── rendu ─────────
CLE = np.array([-0.55, 0.70, 0.55]); CLE /= np.linalg.norm(CLE)
CONTRE = np.array([0.6, 0.25, -0.75]); CONTRE /= np.linalg.norm(CONTRE)

def marcher(scene, orig, dirs, tmax=12, pas=160):
    n = len(dirs); t = np.zeros(n); actif = np.ones(n, bool); touche = np.zeros(n, bool); mat = np.zeros(n, int)
    for _ in range(pas):
        idx = np.nonzero(actif)[0]
        if not len(idx): break
        p = orig[idx] + dirs[idx] * t[idx, None]; d, m = scene(p)
        hit = d < 6e-4 * (1 + t[idx] * 0.2); touche[idx[hit]] = True; mat[idx[hit]] = m[hit]
        t[idx] += np.maximum(d, 1e-4) * 0.9
        fin = hit | (t[idx] > tmax); actif[idx[fin]] = False
    return t, touche, mat

APP = np.array([0.75, 0.15, 0.65]); APP /= np.linalg.norm(APP)
def env(R):   # studio : grande boîte à lumière en haut à gauche, bande à droite, sol sombre
    return (0.22 + 0.55 * np.clip((R[:, 1] + 0.1) / 0.7, 0, 1)
            + 1.3 * np.exp(-((R[:, 0] + 0.55)**2 + (R[:, 1] - 0.55)**2) / 0.06)
            + 0.45 * np.exp(-((R[:, 0] - 0.85)**2) / 0.03) * (R[:, 1] > -0.2))

def ombrer(scene, materiaux, p, dirs, mat, opaque=None):
    """Couleur des points touchés p (n,3) vus selon dirs ; renvoie (col, alpha, normales)."""
    e = 7e-4; sc = opaque or scene
    nx = np.stack([scene(p + np.array(v) * e)[0] - scene(p - np.array(v) * e)[0] for v in ((1, 0, 0), (0, 1, 0), (0, 0, 1))], -1)
    nrm = nx / (np.linalg.norm(nx, axis=-1, keepdims=True) + 1e-9)
    so = np.ones(len(p)); tt = np.full(len(p), 0.02)
    for _ in range(40):
        d = sc(p + nrm * 2e-3 + CLE * tt[:, None])[0]
        so = np.minimum(so, np.clip(5 * d / tt, 0, 1)); tt += np.clip(d, 0.01, 0.2)
    so = 0.35 + 0.65 * np.clip(so, 0, 1) ** 0.7
    ao = np.ones(len(p))
    for k in range(1, 6):
        h = 0.03 * k; ao -= (h - sc(p + nrm * h)[0]) * (0.6 / k)
    ao = np.clip(ao, 0.3, 1)
    V = -dirs; col = np.zeros((len(p), 3)); alpha = np.ones(len(p))
    for mid, M in materiaux.items():
        s = mat == mid
        if not s.any(): continue
        P, Nn, Vv = p[s], nrm[s], V[s]
        base = M['couleur'](P, Nn) if callable(M['couleur']) else np.broadcast_to(np.array(M['couleur'], float), (s.sum(), 3))
        grain = 1 + 0.035 * (np.sin(P[:, 0] * 37.1 + P[:, 1] * 11.3) * np.sin(P[:, 1] * 29.7 - P[:, 2] * 17.9) + 0.5 * np.sin(P[:, 2] * 61.0 + P[:, 0] * 23.0))
        base = np.clip(base * grain[:, None], 0, 1)
        rug = M.get('rugosite', 0.4); met = M.get('metal', 0.0); vernis = M.get('vernis', 0.0)
        nv = np.clip((Nn * Vv).sum(-1), 0, 1)
        R = 2 * nv[:, None] * Nn - Vv
        W = 0.45
        lam = np.clip(((Nn * CLE).sum(-1) + W) / (1 + W), 0, 1) ** 1.3 * so[s]
        lap = np.clip(((Nn * APP).sum(-1) + W) / (1 + W), 0, 1) ** 1.5
        hemi = 0.68 + 0.32 * Nn[:, 1]
        H = CLE + Vv; H /= np.linalg.norm(H, axis=-1, keepdims=True)
        rg = max(rug, 0.12); puis = 2 / rg**2; sp = np.clip((Nn * H).sum(-1), 0, 1) ** puis * so[s] * min(2.2, (puis + 8) / 40)
        fres = 0.04 + 0.96 * (1 - nv) ** 5
        E = env(R)[:, None]; flou = np.clip(rug * 1.6, 0, 1); E = E * (1 - flou) + 0.55 * flou
        if M.get('verre'):
            c = base * 0.12 + E * (0.10 + 0.9 * fres)[:, None] + sp[:, None] * 1.4
            alpha[s] = np.clip(0.18 + 0.75 * fres + sp * 0.8, 0, 1)
        elif met > 0:
            c = base * (E * (0.35 + 0.65 * ao[s, None]) * 1.05 + 0.25 * lam[:, None]) + sp[:, None] * base * 1.2
        else:
            diff = base * (0.38 * hemi[:, None] * ao[s, None] + 0.92 * lam[:, None] + 0.28 * lap[:, None])
            refl = (0.06 + vernis * 0.5) * (fres * 0.85 + 0.15)[:, None] * E * ao[s, None]
            c = diff + refl + sp[:, None] * (0.25 + 0.75 * (1 - rug)) * (0.35 + vernis)
            if vernis > 0.3:   # vernis transparent : reflet net de la boîte à lumière, comme un objet laqué photographié
                Hc = CLE + Vv; Hc /= np.linalg.norm(Hc, axis=-1, keepdims=True)
                cc = np.clip((Nn * Hc).sum(-1), 0, 1) ** 260 * so[s] * 1.6
                bande = np.exp(-((R[:, 0] + 0.45)**2 / 0.02 + (R[:, 1] - 0.5)**2 / 0.05)) * 0.55
                c = c + (cc + bande * vernis)[:, None]
        rim = np.clip((Nn * CONTRE).sum(-1), 0, 1) ** 2 * 0.18
        c = c + rim[:, None] * base
        c = c * np.array([1.04, 1.0, 0.94])
        if M.get('emissif'): c = c + base * M['emissif']
        col[s] = c
    return col, alpha, nrm

def rendre(scene, materiaux, taille=512, cam=(0.0, 0.55, 5.2), cible=(0, 0, 0), champ=0.36, ombre=True, ss=1, sans_verre=None, gonfle=0.022):
    if gonfle:
        sc0, sv0 = scene, sans_verre
        scene = lambda p: (lambda r: (r[0] - gonfle, r[1]))(sc0(p))
        if sv0 is not None: sans_verre = lambda p: (lambda r: (r[0] - gonfle, r[1]))(sv0(p))
    N = taille * ss
    cam = np.array(cam, float); cible = np.array(cible, float)
    f = cible - cam; f /= np.linalg.norm(f); r = np.cross(f, [0, 1, 0]); r /= np.linalg.norm(r); u = np.cross(r, f)
    j, i = np.mgrid[0:N, 0:N].astype(np.float32)
    x = (i + 0.5) / N * 2 - 1; y = 1 - (j + 0.5) / N * 2
    dirs = f + champ * (x[..., None] * r + y[..., None] * u)
    dirs = (dirs / np.linalg.norm(dirs, axis=-1, keepdims=True)).reshape(-1, 3)
    n = len(dirs); orig = np.broadcast_to(cam, (n, 3))
    t, touche, mat = marcher(scene, orig, dirs)
    col = np.zeros((n, 3)); alpha = np.zeros(n)
    idx = np.nonzero(touche)[0]
    if len(idx):
        p = cam + dirs[idx] * t[idx, None]
        c, a, _ = ombrer(scene, materiaux, p, dirs[idx], mat[idx], opaque=sans_verre)
        col[idx] = c; alpha[idx] = a
        verres = [k for k, M in materiaux.items() if M.get('verre')]
        if verres and sans_verre is not None:
            g = np.isin(mat[idx], verres); gi = idx[g]
            if len(gi):
                o2 = p[g] + dirs[gi] * 0.02
                t2, h2, m2 = marcher(sans_verre, o2, dirs[gi], tmax=4)
                hi = np.nonzero(h2)[0]
                if len(hi):
                    p2 = o2[hi] + dirs[gi][hi] * t2[hi, None]
                    c2, _, _ = ombrer(sans_verre, materiaux, p2, dirs[gi][hi], m2[hi])
                    k = gi[hi]
                    col[k] = c2 * 0.82 + col[k] * 0.55; alpha[k] = 1
    col = 1 - np.exp(-np.clip(col, 0, 8) * 1.35)
    col = np.clip(col / (1 - np.exp(-1.35)), 0, 1) ** (1 / 1.05)
    img = np.dstack([col.reshape(N, N, 3), alpha.reshape(N, N)])
    im = Image.fromarray((img * 255).astype(np.uint8), 'RGBA')
    if ss > 1: im = im.resize((taille, taille), Image.LANCZOS)
    if ombre:   # ombre de contact : silhouette aplatie et floutée sous l'objet
        a = im.getchannel('A'); bb = a.getbbox()
        if bb:
            w = bb[2] - bb[0]; h = max(6, int(w * 0.10))
            sh = Image.new('L', (taille, taille), 0)
            ell = Image.new('L', (int(w * 0.82), h), 0)
            from PIL import ImageDraw
            ImageDraw.Draw(ell).ellipse((0, 0, ell.size[0] - 1, h - 1), fill=120)
            sh.paste(ell, (bb[0] + int(w * 0.09), min(taille - h, bb[3] - h // 2)))
            sh = sh.filter(ImageFilter.GaussianBlur(h * 0.45))
            fond = Image.new('RGBA', (taille, taille), (14, 22, 50, 0)); fond.putalpha(sh)
            fond.alpha_composite(im); im = fond
    return im

def finir(im, chemin_webp, taille=128):
    bb = im.getchannel('A').point(lambda v: 255 if v > 5 else 0).getbbox(); im = im.crop(bb)
    W, H = im.size; S = int(max(W, H) * 1.04) + 4
    c = Image.new('RGBA', (S, S), (0, 0, 0, 0)); c.paste(im, ((S - W) // 2, (S - H) // 2))
    c.resize((taille, taille), Image.LANCZOS).save(chemin_webp, 'WEBP', quality=86, method=6)
    return c

# ───────── primitives supplémentaires ─────────
def hexa(p, r, h):            # prisme hexagonal d'axe z
    k = np.array([-0.8660254, 0.5, 0.57735]); q = np.abs(p)
    dxy = np.minimum(q[:, 0] * k[0] + q[:, 1] * k[1], 0)
    qx = q[:, 0] - 2 * dxy * k[0]; qy = q[:, 1] - 2 * dxy * k[1]
    d1 = np.sqrt((qx - np.clip(qx, -k[2] * r, k[2] * r))**2 + (qy - r)**2) * np.sign(qy - r)
    d2 = q[:, 2] - h
    return np.minimum(np.maximum(d1, d2), 0) + np.sqrt(np.maximum(d1, 0)**2 + np.maximum(d2, 0)**2)
def extrusion(p, d2, h, r=0.0):   # extrude un champ 2D (sur x,y) selon z
    w = np.stack([d2, np.abs(p[:, 2]) - h], -1)
    return np.minimum(w.max(-1), 0) + L(np.maximum(w, 0)) - r
def etoile2d(x, y, r, rf, n=5):
    a = np.arctan2(x, y); m = 2 * np.pi / n; a = (a % m) - m / 2
    rr = np.sqrt(x * x + y * y); px, py = rr * np.cos(a), rr * np.abs(np.sin(a))
    # segment entre pointe (r,0) et creux (rf cos(m/2), rf sin(m/2))
    ax, ay = r, 0.0; bx, by = rf * np.cos(m / 2), rf * np.sin(m / 2)
    ex, ey = bx - ax, by - ay; h = np.clip(((px - ax) * ex + (py - ay) * ey) / (ex * ex + ey * ey), 0, 1)
    d = np.sqrt((px - ax - h * ex)**2 + (py - ay - h * ey)**2)
    s = np.sign((px - ax) * ey - (py - ay) * ex)
    return d * np.where(s > 0, 1, -1)
def segment2d(x, y, a, b, r):
    ax, ay = a; bx, by = b; ex, ey = bx - ax, by - ay
    h = np.clip(((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey), 0, 1)
    return np.sqrt((x - ax - h * ex)**2 + (y - ay - h * ey)**2) - r
def lisse_min(a, b, k=0.08):
    return lisse(a, b, k)
