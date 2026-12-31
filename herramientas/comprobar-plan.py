#!/usr/bin/env python3
"""Comprobación automática del plan de montaje ANTES del render (lección de #003).

Uso: python3 herramientas/comprobar-plan.py 003-venusaur

Compara cada cifra que aparece en pantalla (rótulos, precios, etiquetas y ventas de plan.json)
con lo que dice la voz en esa misma escena (guion.md), y avisa de:
  1. Cifras en pantalla que la voz no dice (p. ej. rótulo "≈ 170€" con la voz diciendo "120 euros").
  2. Rótulos ES con dólares y sin su conversión a euros. Desde #006, también «$» a secas
     (tiene que ser «US$») y precios solo en euros.
  3. Gráficos (tipo "grafico"): sus cifras están en componentes.tsx y no se comprueban aquí;
     se listan para mirarlos uno a uno en los fotogramas de prueba.
"""
import json
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from importlib import import_module  # noqa: E402

cg = import_module('comprobar-guion')


def cifras(txt: str):
    """Números de 3+ cifras de un texto ES o EN, normalizados."""
    out = set()
    for a in re.findall(r'\d{1,3}(?:[.,]\d{3})+|\d{3,}', txt):
        if re.fullmatch(r'(19|20)\d\d', a):  # años
            continue
        out.add(int(cg.num(a)))
    return out


def textos_pantalla(e, lang):
    """Precios y datos que se ven en pantalla (sin etiquetas de carta, ficha ni titulares)."""
    t = []
    r = e.get('rotulo')
    if r and r['tipo'] in ('dato', 'precio'):
        t.append(' '.join(r[lang]))
    for s in e['shots']:
        if s.get('precio'):
            p = s['precio']
            v = f"{p[lang]:,}".replace(',', '.') if lang == 'es' else f"{p[lang]:,}"
            mon = '$' if lang == 'en' else p.get('moneda_es', '€')
            t.append((mon + v if mon == 'US$' else v + mon) + (' ' + p.get('nota_es', '') if lang == 'es' else ''))
        if s.get('precio_izq'):
            t.append(s['precio_izq'][lang] + (' ' + s['precio_izq'].get('nota_es', '') if lang == 'es' else ''))
        if s.get('ventas'):
            t.extend(f"{v.get('p', '')} {v.get('n', '')}" for v in s['ventas'][lang])
    return t


CONV = re.compile(r'(\d{1,3}(?:\.\d{3})+|\d+) ?\$\s*(?:\(|·)?\s*≈ ?(\d{1,3}(?:\.\d{3})+|\d+) ?€')
CONV_US = re.compile(r'US\$ ?(\d{1,3}(?:\.\d{3})+|\d+)\s*(?:\(|·)?\s*≈ ?(\d{1,3}(?:\.\d{3})+|\d+) ?€')


def main(video: str) -> int:
    vdir = os.path.join(RAIZ, 'videos', video)
    plan = json.load(open(os.path.join(vdir, 'montaje', 'plan.json'), encoding='utf-8'))
    guion = dict(cg.escenas(open(os.path.join(vdir, 'guion.md'), encoding='utf-8').read()))
    m = re.search(r'1 ?€ ?≈ ?(\d+[.,]\d+) ?\$', open(os.path.join(vdir, 'guion.md'), encoding='utf-8').read())
    tipo = cg.num(m.group(1)) if m else 1.09
    usd_es = cg.en_dolares(video)
    conv = CONV_US if usd_es else CONV
    avisos, graficos = [], []
    for e in plan['escenas']:
        sid = e['id']
        voz = guion.get(sid, {'es': '', 'en': ''})
        for s in e['shots']:
            if s['tipo'] == 'grafico':
                graficos.append(f"{sid} ({s['grafico']})")
        # La voz EN dice las cifras en palabras: las cifras se comparan con la voz ES.
        dichas = cifras(voz['es'])
        for t in textos_pantalla(e, 'es'):
            for a_, b_ in conv.findall(t):  # conversiones "X$ ≈ Y€": se comprueba la cuenta
                usd, eur = cg.num(a_), cg.num(b_)
                if abs(eur - usd / tipo) / (usd / tipo) > 0.03:
                    avisos.append((sid, 'ES', f'conversión que no cuadra: «{a_}$ ≈ {b_}€» (con 1€ = {tipo}$ salen ~{usd / tipo:,.0f}€)'.replace(',', '.')))
            sin_conv = conv.sub(lambda m: m.group(1) + '$', t)
            for c in cifras(sin_conv):
                if c not in dichas and not any(abs(c - d) / max(d, 1) < 0.015 for d in dichas):
                    avisos.append((sid, 'ES', f'en pantalla «{c:,}» pero la voz no lo dice: «{t}»'.replace(',', '.')))
            if usd_es and re.search(r'(?<!US)\$', t):
                avisos.append((sid, 'ES', f'«$» a secas: escribe «US$» (en varios países son pesos): «{t}»'))
            if usd_es and '€' in t and 'US$' not in t:
                avisos.append((sid, 'ES', f'precio solo en euros: pon los dólares en grande: «{t}»'))
            if '$' in t and '€' not in t:
                avisos.append((sid, 'ES', f'precio en dólares sin conversión a euros: «{t}»'))
        for t in textos_pantalla(e, 'en'):
            if '€' in t:
                avisos.append((sid, 'EN', f'euros en la versión inglesa: «{t}»'))
    for sid, lang, msg in avisos:
        print(f'⚠️  {sid:>5} {lang}  {msg}')
    print(f'\nGráficos con cifras dentro del código (míralos en los fotogramas): {", ".join(graficos) or "ninguno"}')
    print(f'\n{len(avisos)} avisos en el plan de {video}.' if avisos else f'✅ Plan de {video}: sin avisos.')
    return 1 if avisos else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1]))
