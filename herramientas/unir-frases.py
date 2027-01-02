#!/usr/bin/env python3
"""Une frases buenas de varias tomas de voz en una escena, cortando en los silencios entre frases (0 créditos).

Uso: python3 herramientas/unir-frases.py salida.mp3 toma1.mp3:inicio:fin toma2.mp3:inicio:fin ...
Sirve para arreglar una sola frase (p. ej. «un PSA diez») sin regrabar la escena: se genera solo esa frase y se cambia.
Iguala el volumen de cada trozo al del primero, ajusta cada corte al punto más silencioso (±0,12 s) y avisa si no cae en silencio.
"""
import subprocess, sys
import numpy as np
SR = 44100
def lee(f): return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']),np.float32).copy()
def callado(x,t):
    if t<=0: return 0
    if t>=len(x)/SR: return len(x)
    v=int(.02*SR);c=range(max(v,int((t-.12)*SR)),min(len(x)-v,int((t+.12)*SR)),220)
    p=min(c,key=lambda i:float((x[i-v:i+v]**2).mean()));db=10*np.log10(float((x[p-v:p+v]**2).mean())+1e-12)
    print(f'  corte en {p/SR:.2f} s ({db:.0f} dB)','' if db<-38 else '⚠️ no es un silencio');return p
def nivel(y):
    m=y[:len(y)//882*882].reshape(-1,882);e=(m**2).mean(1);return float(np.sqrt(e[e>1e-4].mean()))
out=[];ref=None
for a in sys.argv[2:]:
    f,i,j=a.rsplit(':',2);x=lee(f);y=x[callado(x,float(i)):callado(x,float(j))].copy()
    n=nivel(y);ref=ref or n;g=ref/n;print(f'{f.split("/")[-1]}: ajuste de volumen {20*np.log10(g):+.1f} dB');y*=g
    r=int(.008*SR);y[:r]*=np.linspace(0,1,r);y[-r:]*=np.linspace(1,0,r);out.append(y)
z=np.clip(np.concatenate(out),-1,1)
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-b:a','192k',sys.argv[1]],input=z.astype(np.float32).tobytes(),check=True)
print(f'{sys.argv[1]}: {len(z)/SR:.2f} s')
