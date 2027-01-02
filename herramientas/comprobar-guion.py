#!/usr/bin/env python3
"""Comprobación automática del guion ANTES de gastar créditos (lección de #003).

Uso: python3 herramientas/comprobar-guion.py 003-venusaur

Revisa guion.md (líneas **ES:** y **EN:** de cada escena) y avisa de:
  1. Conversiones $ → € que no cuadran con el tipo de cambio del guion (más de un 3 % de diferencia).
  2. Frases en ES que mezclan euros y dólares para comparar un antes y un después.
  3. Fechas relativas ("hace una semana", "ago"...), que caducan: el vídeo se publica días después.
  4. Afirmaciones absolutas ("en el mundo", "único", "only"...), que hay que respaldar con la ficha.
  5. Siglas que la voz ES leerá con pausas raras ("pe ese á" con tilde o coma) o con acento de España ("uve").
  8. Siglas en la voz ES (PSA, BGS, CGC…): prohibidas desde #006.
  7. Gancho largo: la primera carta (bloque 2) empieza antes del segundo 15, unas 40 palabras (desde #006).
  6. Moneda en ES. Hasta #005: cifras dichas solo en dólares (la voz decía siempre euros).
     Desde #006 (BIBLIA §7): cifras dichas solo en euros, "$" a secas (en varios países son pesos)
     y subidas "de X dólares a Y dólares" sin los euros en las dos cifras.

No sustituye al revisor: es una red de seguridad. Cada aviso se resuelve (corrigiendo el guion)
o se justifica por escrito en estado.md antes de pasar a la siguiente fase.
"""
import os
import re
import sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def num(s: str) -> float:
    """'427.000' -> 427000; '4.495' -> 4495; '1,09' -> 1.09; '$19,200' -> 19200 (EN)."""
    s = s.strip()
    if re.fullmatch(r'\d{1,3}(\.\d{3})+', s):
        return float(s.replace('.', ''))
    if re.fullmatch(r'\d{1,3}(,\d{3})+', s):
        return float(s.replace(',', ''))
    return float(s.replace(',', '.'))


def escenas(guion: str):
    for sid, cuerpo in re.findall(r'^### (\d+\.\d+) · .+?\n(.*?)(?=^### |^## |\Z)', guion, re.M | re.S):
        out = {}
        for l in ('ES', 'EN'):
            m = re.search(rf'^\*\*{l}:\*\* (.*)$', cuerpo, re.M)
            out[l.lower()] = m.group(1) if m else ''
        yield sid, out


def frases(t: str):
    return [f.strip() for f in re.split(r'(?<=[.!?…])\s+', t) if f.strip()]


N = r'(\d{1,3}(?:\.\d{3})+|\d+(?:,\d+)?)'
RELATIVAS = {
    'es': r'\bhace (?:apenas |solo |unos? |unas? |pocos? |pocas? )?(?:\w+ )?(?:d[ií]as?|semanas?|mes(?:es)?)\b|\bla semana pasada\b|\besta semana\b|\beste mes\b|\bayer\b|\bel mes pasado\b|\bhoy mismo\b',
    'en': r'\b(?:days?|weeks?|months?) ago\b|\blast (?:week|month)\b|\bthis (?:week|month)\b|\byesterday\b',
}
ABSOLUTAS = {
    'es': r'\ben el mundo\b|\bsolo existen\b|\b(?:la )?única (?:copia|carta)\b|\bel único\b|\bel primero de la historia\b|\bjamás\b',
    'en': r'\bin the world\b|\bin existence\b|\bthe only (?:copy|card|one)\b|\bfirst ever\b',
}


def en_dolares(video: str) -> bool:
    """El canal ES va en dólares desde #006 (decidido el 31-12-2026)."""
    return int(video[:3]) >= 6


USD_ES = r'\bdólares?\b|US\$'
SUBIDA = re.compile(r'\b(?:de|desde) (?:unos |casi |menos de )?(?P<a>(?:[^.;:]|\.(?=\d)){1,60}?) dólares(?P<x>(?:[^.;:]|\.(?=\d)){0,60}?),? (?:a|hasta) (?:los |unos |casi |más de )?(?P<b>(?:[^.;:,]|[.,](?=\d)){1,60}?) dólares(?P<y>(?:[^.;:]|\.(?=\d)){0,60})')


def moneda_es(t: str):
    """Avisos de moneda en un texto ES (cifras o palabras) con la regla de #006."""
    out = []
    for x in re.finditer(r'\beuros?\b|€', t):
        ini = max(0, x.start() - 90)
        if not re.search(USD_ES, t[ini:x.start()]):
            out.append(('SOLO EUROS', f'«…{t[ini:x.end()]}»: di primero los dólares'))
    if re.search(r'(?<!US)\$', t):
        out.append(('MONEDAS', '«$» a secas en ES: escribe «US$» o «dólares» (en varios países son pesos)'))
    for m in SUBIDA.finditer(t):
        if not ('euro' in m['x'] and 'euro' in m['y']):
            out.append(('SUBIDA', f'«{m.group(0)[:120]}»: si es la gran subida, di también los euros en las dos cifras; si es una intermedia, déjalo'))
    return out


SIGLA_ES = re.compile(r'\b(?:PSA|BGS|CGC|SGC|TCG)\b|\bpe+ ?ese ?[aá]\b|\bpeese[aá]\b', re.I)


def sigla_es(t: str):
    """Desde #006 la voz ES no dice siglas: «PSA» ha salido mal en #002, #003, #005 y #006 («piseá»)."""
    return [('SIGLA EN VOZ', f'«…{t[max(0, x.start() - 40):x.end() + 15]}…»: la voz ES no dice siglas. Di «un diez» o «la nota máxima» y pon «PSA 10» en el rótulo')
            for x in SIGLA_ES.finditer(t)]


def main(video: str) -> int:
    vdir = os.path.join(RAIZ, 'videos', video)
    guion = open(os.path.join(vdir, 'guion.md'), encoding='utf-8').read()
    m = re.search(r'1 ?€ ?≈ ?(\d+[.,]\d+) ?\$', guion)
    tipo = num(m.group(1)) if m else 1.09
    avisos = []
    usd_es = en_dolares(video)
    for sid, t in escenas(guion):
        es, en = t['es'], t['en']
        # 1. conversiones: "<N> dólares. Unos <M> euros" o "<N>$ (≈<M>€)"
        for a, b in re.findall(N + r' ?(?:dólares|\$)[^0-9€]{0,25}?(?:unos|≈|aprox\.?) ?' + N + r' ?(?:euros|€)', es):
            usd, eur = num(a), num(b)
            esperado = usd / tipo
            if abs(eur - esperado) / esperado > 0.03:
                avisos.append((sid, 'CONVERSIÓN', f'{a}$ → {b}€, pero con 1€ = {tipo}$ salen ~{esperado:,.0f}€'.replace(',', '.')))
        if usd_es:
            avisos += [(sid, k, m_) for k, m_ in moneda_es(es) + sigla_es(es)]
        # 2. mezcla de monedas en un antes/después (hasta #005)
        for f in [] if usd_es else frases(es):
            if re.search(r'\beuros?\b|€', f) and re.search(r'\bdólares?\b|\$', f) and not re.search(r'\bunos\b|≈', f):
                avisos.append((sid, 'MONEDAS', f'mezcla € y $ en la misma comparación: «{f[:110]}»'))
            if re.search(r'\bde (?:unos )?' + N + r' (?:euros|dólares) a ' + N + r' (?:euros|dólares)', f):
                a = re.search(r'de (?:unos )?' + N + r' (euros|dólares) a ' + N + r' (euros|dólares)', f)
                if a and a.group(2) != a.group(4):
                    avisos.append((sid, 'MONEDAS', f'«de {a.group(1)} {a.group(2)} a {a.group(3)} {a.group(4)}»: usa la misma moneda en las dos cifras'))
        # 2b. hasta #005, la voz ES siempre dice euros (Vicente, tras #003): cada cifra en dólares va seguida de su conversión
        for x in [] if usd_es else re.finditer(r'\bdólares?\b|\$', es):
            if not re.search(r'\beuros?\b|€', es[x.end():x.end() + 70]):
                ini = max(0, x.start() - 60)
                avisos.append((sid, 'SOLO DÓLARES', f'«…{es[ini:x.end() + 10]}…»: di también los euros (y compara euros con euros)'))
        # 3 y 4. fechas relativas y absolutos
        for lang, txt in (('es', es), ('en', en)):
            for x in re.finditer(RELATIVAS[lang], txt, re.I):
                avisos.append((sid, 'FECHA RELATIVA', f'{lang.upper()} «{x.group(0)}»: cambia por la fecha exacta (el vídeo sale días después)'))
            for x in re.finditer(ABSOLUTAS[lang], txt, re.I):
                ini = max(0, x.start() - 50)
                avisos.append((sid, 'ABSOLUTO', f'{lang.upper()} «…{txt[ini:x.end() + 30]}…»: ¿lo respalda la ficha tal cual?'))
        # 5. pronunciación
        if re.search(r'\buve\b', es):
            avisos.append((sid, 'PRONUNCIACIÓN', 'ES «uve» es de España; en latino neutro, «ve»'))
    # 7. gancho corto (análisis del 30-12-2026)
    for lang in ('es', 'en'):
        n = sum(len(t[lang].split()) for sid, t in escenas(guion) if sid.startswith('1.'))
        if n > 40:
            avisos.append(('1.x', 'GANCHO LARGO', f'{lang.upper()}: {n} palabras (~{n / 2.6:.0f} s) antes de la primera carta; máximo ~40 (15 s)'))
    textos = os.path.join(vdir, 'audio', 'textos.json')
    if os.path.exists(textos):
        import json
        for o in json.load(open(textos, encoding='utf-8')):
            if re.search(r'pe ese á', o['es']):
                avisos.append((o['escena'], 'PRONUNCIACIÓN', 'textos.json ES: «pe ese á» con tilde (o con coma) corta la frase; escribe «peeseá»'))
            for x in re.finditer(r'(?:pe ese a|peeseá|\bPSA) h?[aáeéiíoóuú]\w*', o['es'], re.I):
                avisos.append((o['escena'], 'PRONUNCIACIÓN', f'textos.json ES: «{x.group(0)}»: la «a» de PSA se funde con la vocal siguiente y suena «PS»; pon detrás una consonante («peeseá lleva revisadas»)'))
            if usd_es:
                avisos += [(o['escena'], k, 'textos.json ES: ' + m_) for k, m_ in moneda_es(o['es']) + sigla_es(o['es'])]
            for x in [] if usd_es else re.finditer(r'\bdólares?\b', o['es']):
                if not re.search(r'\beuros?\b', o['es'][x.end():x.end() + 90]):
                    avisos.append((o['escena'], 'SOLO DÓLARES', f'textos.json ES: «…{o["es"][max(0, x.start() - 50):x.end()]}» sin su conversión a euros'))
            if re.search(r'\buve\b', o['es']):
                avisos.append((o['escena'], 'PRONUNCIACIÓN', 'textos.json ES: «uve» es de España; en latino neutro, «ve»'))
    for sid, tipo_aviso, msg in avisos:
        print(f'⚠️  {sid:>5}  {tipo_aviso:<15} {msg}')
    print(f'\n{len(avisos)} avisos en {video}.' if avisos else f'✅ {video}: sin avisos.')
    return 1 if avisos else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1]))
