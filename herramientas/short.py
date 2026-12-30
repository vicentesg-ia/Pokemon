"""Prepara los datos de un Short vertical a partir de escenas de un vídeo ya montado.

Uso: python3 herramientas/short.py videos/003-venusaur/shorts/short-1.json
El archivo de entrada dice qué escenas se usan (y desde qué segundo de su voz) y qué se ve;
la salida va a remotion/src/data/short-<video>-<n>.json con los tramos de voz y los subtítulos
cortos (3-4 palabras) sacados de los .srt del vídeo largo.
"""
import json, re, subprocess, sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
FPS, PADDING, HUECO = 30, 0.45, 0.25


def duracion(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(p)]))


def leer_srt(p):
    out = []
    for b in re.split(r'\n\s*\n', p.read_text(encoding='utf-8').strip()):
        ls = b.strip().splitlines()
        m = re.match(r'(\d+):(\d+):(\d+),(\d+) --> (\d+):(\d+):(\d+),(\d+)', ls[1])
        g = [int(x) for x in m.groups()]
        a = g[0] * 3600 + g[1] * 60 + g[2] + g[3] / 1000
        b2 = g[4] * 3600 + g[5] * 60 + g[6] + g[7] / 1000
        out.append((a, b2, ' '.join(ls[2:])))
    return out


def trocear(a, b, texto, maxp=4):
    pal = texto.split()
    grupos, g = [], []
    for w in pal:
        g.append(w)
        if len(g) >= maxp or re.search(r'[.,:;?!…]$', w):
            grupos.append(' '.join(g)); g = []
    if g: grupos.append(' '.join(g))
    total = sum(len(x) for x in grupos) or 1
    t, out = a, []
    for x in grupos:
        d = (b - a) * len(x) / total
        out.append((t, t + d, x)); t += d
    return out


def main(entrada):
    cfg = json.loads(Path(entrada).read_text(encoding='utf-8'))
    vid = cfg['video']
    plan = json.loads((RAIZ / f'videos/{vid}/montaje/plan.json').read_text(encoding='utf-8'))
    durs = json.loads((RAIZ / f'videos/{vid}/audio/duraciones.json').read_text(encoding='utf-8'))
    salida = {'raiz': vid, 'fps': FPS, 'final': cfg.get('final', 2.5), 'tramos': cfg['tramos'], 'textos': cfg['textos']}
    for lang in ('es', 'en'):
        inicio, t = {}, 0.0
        for e in plan['escenas']:
            inicio[e['id']] = t
            t += round((durs[lang][e['id']] + PADDING) * FPS) / FPS
        srt = leer_srt(RAIZ / f'videos/{vid}/publicacion/{vid}-{lang.upper()}.srt')
        segs, caps, cursor = [], [], 0.0
        for tr in cfg['tramos']:
            if tr.get('src'):  # frase de gancho grabada para el Short, sobre la imagen de una escena ('visual' = segundo de esa escena)
                src = tr['src'][lang]
                dur = duracion(RAIZ / f'videos/{vid}/{src}')
                for (x, y, trozo) in trocear(cursor, cursor + dur - 0.2, tr['texto'][lang]):
                    caps.append({'a': round(x, 3), 'b': round(y, 3), 't': trozo})
                segs.append({'src': src, 'desde': 0.0, 'dur': round(dur, 3), 'inicio': round(cursor, 3)})
                cursor += dur + HUECO
                continue
            esc, desde = tr['escena'], tr.get('desde', {}).get(lang, 0.0)
            hasta = tr.get('hasta', {}).get(lang, durs[lang][esc])
            a0, a1 = inicio[esc] + desde, inicio[esc] + hasta
            # 'ini' y 'fin': texto con el que empieza y acaba el tramo (los tiempos de los trozos son aproximados)
            ini, fin = tr.get('ini', {}).get(lang), tr.get('fin', {}).get(lang)
            empezado, acabado, hecho = ini is None, False, ''
            # 'frases': subtítulos con los tiempos medidos en la voz ([inicio, fin, texto] en segundos de la escena)
            for (x0, y0, txt) in tr.get('frases', {}).get(lang, []):
                for (x, y, trozo) in trocear(x0, y0, txt):
                    caps.append({'a': round(cursor + x - desde, 3), 'b': round(cursor + y - desde, 3), 't': trozo})
            for (a, b, txt) in [] if 'frases' in tr else srt:
                if acabado or b <= a0 - 2.5 or a >= a1 + 2.5:
                    continue
                for (x, y, trozo) in trocear(a, b, txt):
                    if acabado:
                        break
                    if not empezado:
                        if ini in trozo: empezado = True
                        else: continue
                    elif ini is None and (y <= a0 + 0.05):
                        continue
                    if fin is None and x >= a1 - 0.15:
                        continue
                    caps.append({'a': round(cursor + max(x, a0) - a0, 3), 'b': round(cursor + min(max(y, x + 0.4), a1) - a0, 3), 't': trozo})
                    hecho += ' ' + trozo
                    if fin is not None and fin in hecho:
                        acabado = True
            segs.append({'src': f'{lang}/{esc}.mp3', 'desde': desde, 'dur': round(hasta - desde, 3), 'inicio': round(cursor, 3)})
            cursor += hasta - desde + HUECO
        ci = cfg.get('cierre')
        if ci:  # frase final grabada para el Short (pregunta + enlace al vídeo completo)
            src = ci['src'][lang]
            dur = duracion(RAIZ / f'videos/{vid}/{src}')
            cursor += 0.15
            for (x, y, trozo) in trocear(cursor, cursor + dur - 0.2, ci['texto'][lang]):
                caps.append({'a': round(x, 3), 'b': round(y, 3), 't': trozo})
            segs.append({'src': src, 'desde': 0.0, 'dur': round(dur, 3), 'inicio': round(cursor, 3), 'cierre': True})
            cursor += dur + HUECO
        salida[lang] = {'segs': segs, 'caps': caps, 'voz': round(cursor - HUECO, 3)}
    n = Path(entrada).stem.split('-')[-1]
    out = RAIZ / f"remotion/src/data/short-{vid.split('-')[0]}-{n}.json"
    out.write_text(json.dumps(salida, ensure_ascii=False, indent=1), encoding='utf-8')
    for lang in ('es', 'en'):
        print(lang, 'voz', salida[lang]['voz'], 's · total', round(salida[lang]['voz'] + salida['final'], 1), 's ·', len(salida[lang]['caps']), 'subtítulos')
    print('→', out.relative_to(RAIZ))


if __name__ == '__main__':
    main(sys.argv[1])
