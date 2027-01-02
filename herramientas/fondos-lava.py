#!/usr/bin/env python3
"""Fondos de fuego y lava hechos con ruido (0 créditos, sin IA). Uso: python3 herramientas/fondos-lava.py <carpeta>
Crea fuego.jpg (pared de llamas), lava.png (suelo de lava en perspectiva, borde superior transparente) y grieta.png (grieta vertical)."""
import sys, os
import numpy as np
from PIL import Image
W, H = 1920, 1080
R = np.random.default_rng(6)
def ruido(w, h, cx, cy):
    g = R.random((cy + 1, cx + 1)).astype(np.float32)
    return np.asarray(Image.fromarray(g).resize((w, h), Image.BICUBIC))
def fbm(w, h, cx, cy, n=6):
    return sum(ruido(w, h, cx * 2**i, cy * 2**i) * .55**i for i in range(n)) / sum(.55**i for i in range(n))
def mueve(a, dx, dy):
    y, x = np.mgrid[:a.shape[0], :a.shape[1]]
    return a[np.clip(y + dy, 0, a.shape[0] - 1).astype(int), np.clip(x + dx, 0, a.shape[1] - 1).astype(int)]
def rampa(t, ps):
    t = np.clip(t, 0, 1); xs = [p[0] for p in ps]
    return np.stack([np.interp(t, xs, [p[1][k] for p in ps]) for k in range(3)], -1)
FUEGO = [(0, (6, 1, 3)), (.3, (60, 6, 4)), (.5, (165, 24, 4)), (.68, (245, 90, 8)), (.85, (255, 180, 40)), (1, (255, 246, 190))]
o = sys.argv[1]; os.makedirs(o, exist_ok=True)
# pared de llamas: lenguas estiradas hacia arriba
d = (fbm(W, H, 5, 4) - .5) * 420
f = mueve(fbm(W, H, 12, 3), d, d * .4); f = (f - f.min()) / np.ptp(f)
y = np.linspace(0, 1, H)[:, None]
f = np.abs(f - .5) * 2; f = (1 - f) ** 2.2
Image.fromarray(rampa(f * (.25 + .85 * y**1.3) + .32 * y**3, FUEGO).astype(np.uint8)).save(o + '/fuego.jpg', quality=92)
# lava: placas oscuras con grietas brillantes, en perspectiva
T = 1400
c = fbm(T, T, 9, 9); w = (fbm(T, T, 6, 6) - .5) * 260
c = mueve(c, w, w[::-1]); c = (c - c.min()) / np.ptp(c)
g = np.clip(1 - np.abs(c - .5) * 7, 0, 1) ** 1.6 + np.clip(1 - np.abs(c - .34) * 11, 0, 1) * .6 + np.clip(c - .62, 0, 1) * 2
hl = 520; yy, xx = np.mgrid[:hl, :W]; z = 1 / (yy / hl + .16)
v = (z * 210).astype(int) % T; u = ((xx - W / 2) * z * .32 + T / 2).astype(int) % T
L = rampa(.16 + g[v, u] * .9, FUEGO)
sub = (fbm(W, hl, 10, 2) - .5) * 90
al = np.clip((yy - 46 - sub * np.clip(1 - yy / 160, 0, 1)) / 26, 0, 1)
brillo = np.exp(-((yy - 60 - sub * .8) / 26.) ** 2)[..., None]
L = np.clip(L + brillo * np.array([255, 190, 80]) * .9, 0, 255)
Image.fromarray(np.dstack([L, al * 255]).astype(np.uint8)).save(o + '/lava.png')
# grieta vertical
yy, xx = np.mgrid[:H, :700]
eje = 350 + (fbm(700, H, 1, 7)[:, 350:351] - .5) * 330
an = 15 + 26 * fbm(700, H, 1, 9)[:, 300:301]
q = np.abs(xx - eje + (fbm(700, H, 20, 30) - .5) * 30) / an
Image.fromarray(np.dstack([rampa(1.12 - .33 * q, FUEGO), 255 * np.clip(np.exp(-(q / 2.4) ** 2) * 1.5, 0, 1)]).astype(np.uint8)).save(o + '/grieta.png')
