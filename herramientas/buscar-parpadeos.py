#!/usr/bin/env python3
# Busca fotogramas de un Short en banda con un bloque negro sobre fondo claro (fallo de filtros SVG al escalar).
# Uso: python3 herramientas/buscar-parpadeos.py videos/<NNN>/render/short-1-ES.mp4  -> sin salida = bien
import subprocess,numpy as np,sys
f=sys.argv[1];W,H=108,61
p=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf','crop=1080:608:0:520,scale=108:61,format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(p,np.uint8).reshape(-1,H,W)
for i,fr in enumerate(a):
    light=(fr>200).mean(); dark=(fr<12)
    # a block of dark pixels in a mostly light frame
    if light>0.5 and dark.mean()>0.03: print(f"{i/30:.2f}s light={light:.2f} dark={dark.mean():.3f}")
