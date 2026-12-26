#!/usr/bin/env python3
"""Genera los subtítulos .srt (ES y EN) de un vídeo a partir del guion y de la duración de cada escena.

Uso: python3 herramientas/subtitulos.py 001-bulbasaur

Los tiempos salen del mismo cálculo que usa Remotion (voz + padding por escena), así que encajan con el render.
Dentro de cada escena, el texto se parte en frases cortas y el tiempo se reparte según su longitud.
"""
import difflib
import json
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAX = 84  # caracteres por subtítulo (2 líneas de 42)


def trozos(texto: str):
    frases = re.split(r'(?<=[.?!…:])\s+', texto.strip())
    out = []
    for f in frases:
        while len(f) > MAX:
            # coma seguida de espacio: no parte cifras como "$1,545,000"
            corte = max((m.start() for m in re.finditer(r',\s', f[:MAX + 1])), default=-1)
            if corte < 20:
                corte = f.rfind(' ', 0, MAX)
            out.append(f[:corte + 1].strip())
            f = f[corte + 1:].strip()
        if f:
            out.append(f)
    # Une los trozos muy cortos ("Yep.", "verdad.") a su vecino para que no duren menos de ~0,7 s
    unidos = []
    for p in out:
        if unidos and (len(p) < 22 or len(unidos[-1]) < 22) and len(unidos[-1]) + len(p) + 1 <= (MAX + 16 if min(len(p), len(unidos[-1])) < 10 else MAX):
            unidos[-1] += ' ' + p
        else:
            unidos.append(p)
    return unidos


def anclar(partes, palabras, dur_voz):
    """Inicio y fin de cada subtítulo según la palabra que dice la voz (audio/palabras.json, desde #005).

    Las cifras del texto ("$19,950") no coinciden con lo hablado ("nineteen thousand…"): se alinean por bloques.
    """
    norm = lambda w: re.sub(r'[^\w]', '', w.lower())
    vistas = [norm(w) for p in partes for w in p.split()]
    dichas = [norm(w[0]) for w in palabras]
    pos = {}
    for op, a0, a1, b0, b1 in difflib.SequenceMatcher(None, vistas, dichas, autojunk=False).get_opcodes():
        for a in range(a0, a1):
            pos[a] = b0 + (a - a0 if op == 'equal' else round((a - a0) * (b1 - b0) / (a1 - a0)))
    ini, k = [], 0
    for p in partes:
        ini.append(palabras[min(pos.get(k, 0), len(palabras) - 1)][1])
        k += len(p.split())
    ini[0] = 0.0
    fin = [x - 0.05 for x in ini[1:]] + [dur_voz]
    return list(zip(ini, fin))


def dos_lineas(t: str) -> str:
    if len(t) <= 42:
        return t
    mitad = t.rfind(' ', 0, len(t) // 2 + 6)
    return t[:mitad] + '\n' + t[mitad + 1:]


def ts(s: float) -> str:
    ms = int(round(s * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    sec, ms = divmod(ms, 1000)
    return f'{h:02}:{m:02}:{sec:02},{ms:03}'


def main(video: str) -> None:
    vdir = os.path.join(RAIZ, 'videos', video)
    guion = open(os.path.join(vdir, 'guion.md'), encoding='utf-8').read()
    plan = json.load(open(os.path.join(RAIZ, 'remotion', 'src', 'data', f'{video}.json'), encoding='utf-8'))
    fps, pad = plan['fps'], plan['padding']
    textos = {}
    for sid, cuerpo in re.findall(r'^### (\d+\.\d+) · .+?\n(.*?)(?=^### |^## |\Z)', guion, re.M | re.S):
        textos[sid] = {l: re.search(rf'^\*\*{l.upper()}:\*\* (.*)$', cuerpo, re.M).group(1) for l in ('es', 'en')}
    # Si el guion ES está escrito como se lee (cifras en palabras), montaje/subtitulos-<lang>.json
    # da el texto de pantalla con cifras: {"<escena>": "texto"}.
    for lang in ('es', 'en'):
        extra = os.path.join(vdir, 'montaje', f'subtitulos-{lang}.json')
        if os.path.exists(extra):
            for sid, txt in json.load(open(extra, encoding='utf-8')).items():
                textos[sid][lang] = txt
    ruta_pal = os.path.join(vdir, 'audio', 'palabras.json')
    pal = json.load(open(ruta_pal, encoding='utf-8')) if os.path.exists(ruta_pal) else None
    os.makedirs(os.path.join(vdir, 'publicacion'), exist_ok=True)
    for lang in ('es', 'en'):
        t0, n, lineas = 0.0, 1, []
        for e in plan['escenas']:
            dur_voz = e['voz'][lang]['dur']
            total = round((dur_voz + pad) * fps) / fps
            partes = trozos(textos[e['id']][lang])
            peso = sum(len(p) for p in partes)
            t = t0 + 0.05
            if pal:
                # una frase con muchas cifras es corta escrita y larga hablada: se parte si pasa de 6 s
                while True:
                    tiempos = anclar(partes, pal[lang][e['id']], dur_voz)
                    for i, (a, b) in enumerate(tiempos):
                        cortes = [m.end() for m in re.finditer(r'[.:;,]\s', partes[i])]
                        cortes = [c for c in cortes if 12 < c < len(partes[i]) - 8]
                        if b - a > 6 and cortes:
                            c = min(cortes, key=lambda c: (abs(c - len(partes[i]) / 2) + (0 if partes[i][c - 2] == '.' else 12)))
                            partes[i:i + 1] = [partes[i][:c].strip(), partes[i][c:].strip()]
                            break
                    else:
                        break
                for p, (a, b) in zip(partes, anclar(partes, pal[lang][e['id']], dur_voz)):
                    lineas.append(f'{n}\n{ts(t0 + a)} --> {ts(t0 + b)}\n{dos_lineas(p)}\n')
                    n += 1
                t0 += total
                continue
            for p in partes:
                d = dur_voz * len(p) / peso
                lineas.append(f'{n}\n{ts(t)} --> {ts(t + d - 0.05)}\n{dos_lineas(p)}\n')
                n += 1
                t += d
            t0 += total
        ruta = os.path.join(vdir, 'publicacion', f'{video}-{lang.upper()}.srt')
        open(ruta, 'w', encoding='utf-8').write('\n'.join(lineas))
        print(ruta, n - 1, 'subtítulos')


if __name__ == '__main__':
    main(sys.argv[1])
