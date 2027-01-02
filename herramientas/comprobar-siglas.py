#!/usr/bin/env python3
"""Comprueba que la «a» de PSA se oye en la voz ES (lección de #005: «PSA ha» sonaba «PS ha»).

Uso: python3 herramientas/comprobar-siglas.py <video>        (lee audio/palabras.json y audio/es/)
     python3 herramientas/comprobar-siglas.py archivo.mp3 <segundo en que empieza la sigla>
Dibuja la sigla en pasos de 30 ms: A = vocal abierta «a», e/i = otra vocal o consonante sonora, s = suave, _ = silencio.
Debe tener 3 o más A seguidas y ningún silencio (___) de más de 60 ms dentro. Además dura entre 0,50 y 1,00 s y empieza con una «e» clara. Un ❌ no se descarta: se regenera o lo decide Vicente de oído.
"""
import json, os, re, subprocess, sys
import numpy as np


def dibuja(f, a, b):
    x = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', '10000', '-f', 's16le', '-']), np.int16) / 32768.
    o = []
    for t in np.arange(max(0, a), b, .03):
        w = x[int(t * 1e4):int(t * 1e4) + 300]
        if len(w) < 300:
            break
        d = 20 * np.log10(np.sqrt((w ** 2).mean()) + 1e-9)
        w = np.append(w[0], w[1:] - .95 * w[:-1]) * np.hamming(300)
        r = np.correlate(w, w, 'full')[299:311]
        R = np.array([[r[abs(i - j)] for j in range(11)] for i in range(11)]) + np.eye(11) * (r[0] * 1e-6 + 1e-12)
        z = np.roots(np.append(1, -np.linalg.solve(R, r[1:12])))
        F = sorted(int(np.angle(q) * 1e4 / 6.2832) for q in z if z is not None and q.imag > 0 and -np.log(abs(q)) * 1e4 / 3.1416 < 500 and np.angle(q) * 1e4 / 6.2832 > 200)
        o.append('_' if d < -55 else 's' if d < -30 else 'A' if F and F[0] > 640 and (len(F) < 2 or F[1] < 1950) else 'e' if F and F[0] > 380 else 'i')
    return ''.join(o)


def juicio(s, dur=None):
    """Lección de #006: «peeseá» en 0,36 s sonó «piseá». Las tomas buenas duran 0,56-0,80 s y empiezan con una «e» clara."""
    m = []
    if dur is not None and dur < .5:
        m.append(f'demasiado rápida ({dur:.2f} s; mínimo 0,50)')
    if dur is not None and dur > 1:
        m.append(f'deletreada, demasiado lenta ({dur:.2f} s; máximo 1,00)')
    if s.strip('_s').split('s')[0].count('e') < 4:
        m.append('no se oye «pe» (¿«pi»?)')
    if 'AAA' not in s:
        m.append('no se oye la «a»')
    if '___' in s.strip('_s'):
        m.append('corte dentro de la sigla')
    return 'OK' if not m else '❌ REGENERAR: ' + ' · '.join(m)


if __name__ == '__main__':
    if len(sys.argv) == 3:
        t = float(sys.argv[2])
        s = dibuja(sys.argv[1], t, t + .75)
        print(s, juicio(s))
        sys.exit()
    d = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'videos', sys.argv[1], 'audio')
    mal = 0
    for esc, ws in json.load(open(os.path.join(d, 'palabras.json'), encoding='utf-8'))['es'].items():
        for i, w in enumerate(ws):
            p = re.sub(r'\W', '', w[0].lower())
            tres = [re.sub(r'\W', '', q[0].lower()) for q in ws[i:i + 3]] == ['pe', 'ese', 'a']
            if p in ('psa', 'peeseá') or tres:
                fin = (ws[i + 2] if tres else w)[2]
                s = dibuja(os.path.join(d, 'es', esc + '.mp3'), w[1], fin + .12)
                j = juicio(s, fin - w[1])
                mal += j != 'OK'
                print(esc, f'{w[1]:.2f}s', s, j)
    sys.exit(1 if mal else 0)
