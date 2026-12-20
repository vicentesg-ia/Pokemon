#!/usr/bin/env python3
# Busca fotogramas sueltos mal pintados en un Short en banda (fallo del render con varios procesos):
#  - "bloque": un bloque negro sobre un fondo claro;
#  - "salto": un fotograma que difiere mucho del anterior y del siguiente, mientras estos dos son casi iguales.
# Uso: python3 herramientas/buscar-parpadeos.py videos/<NNN>/render/short-1-ES.mp4  -> sin salida = bien
import subprocess, sys
import numpy as np

f = sys.argv[1]
W, H = 108, 61
p = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-vf', 'crop=1080:608:0:520,scale=108:61,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
a = np.frombuffer(p, np.uint8).reshape(-1, H, W).astype(float)
for i in range(len(a)):
    fr = a[i]
    light = (fr > 200).mean()
    dark = (fr < 12).mean()
    if light > 0.5 and dark > 0.03:
        print(f"{i / 30:.2f}s bloque (claro={light:.2f} negro={dark:.3f})")
    elif 0 < i < len(a) - 1:
        d1 = np.abs(fr - a[i - 1]).mean()
        d2 = np.abs(fr - a[i + 1]).mean()
        d0 = np.abs(a[i + 1] - a[i - 1]).mean()
        if min(d1, d2) > 8 and d0 < min(d1, d2) / 2:
            print(f"{i / 30:.2f}s salto ({d1:.0f}/{d2:.0f} frente a {d0:.0f})")
