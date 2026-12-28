"""Pasa a dígitos los números escritos en palabras (ES y EN) para el texto de los subtítulos."""
import re
_u = 'cero un dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiún veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split()
ES = {w: i for i, w in enumerate(_u)} | {'uno': 1, 'una': 1, 'veintiuno': 21, 'veintiuna': 21}
ES |= dict(zip('treinta cuarenta cincuenta sesenta setenta ochenta noventa'.split(), range(30, 100, 10)))
ES |= {'cien': 100, 'ciento': 100, 'quinientos': 500, 'quinientas': 500, 'setecientos': 700, 'setecientas': 700, 'novecientos': 900, 'novecientas': 900}
for r, v in (('dos', 200), ('tres', 300), ('cuatro', 400), ('seis', 600), ('ocho', 800)):
    ES |= {r + 'cientos': v, r + 'cientas': v}
EN = {w: i for i, w in enumerate('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split())}
EN |= dict(zip('twenty thirty forty fifty sixty seventy eighty ninety'.split(), range(20, 100, 10)))
EN |= {f'{a}-{b}': EN[a] + EN[b] for a in list(EN) if EN[a] >= 20 for b in list(EN) if 0 < EN[b] < 10}


def convierte(texto, lang, minimo=10):
    """Números de `minimo` en adelante. Los años ES (dos mil …) salen sin separador; el resto, con el de cada idioma."""
    V, mil = (ES, 'mil') if lang == 'es' else (EN, 'thousand')
    toks = re.findall(r'\s+|[\w-]+|[^\w\s]', texto)
    out, i = [], 0
    es_num = lambda w: w.lower() in V or w.lower() == mil or (lang == 'en' and w.lower() == 'hundred')
    while i < len(toks):
        if not es_num(toks[i]):
            out.append(toks[i]); i += 1; continue
        j, total, cur, n, ult = i, 0, 0, 0, None
        fin = i
        while j < len(toks):
            w = toks[j].lower()
            if es_num(toks[j]):
                v = V.get(w)
                if w == mil:
                    if n and total: break
                    total, cur, ult = (cur or 1) * 1000, 0, None
                elif w == 'hundred':
                    cur *= 100; ult = 100
                else:
                    orden = 100 if v >= 100 else 10 if v >= 10 and (v % 10 == 0) and v >= 30 or (lang == 'en' and v >= 20 and v % 10 == 0) else 1
                    if ult is not None and orden >= ult: break
                    cur += v; ult = orden
                n += 1; j += 1; fin = j
            elif toks[j].isspace() and j + 1 < len(toks) and (es_num(toks[j + 1]) or (lang == 'es' and toks[j + 1] == 'y' and cur % 100 >= 30 and j + 3 < len(toks) and toks[j + 3].lower() in V and V[toks[j + 3].lower()] < 10)):
                j += 1 if es_num(toks[j + 1]) else 3
            else:
                break
        val = total + cur
        orig = ''.join(toks[i:fin])
        if val < minimo:
            out.append(orig)
        elif lang == 'es' and 1990 <= val <= 2030:
            out.append(str(val))
        else:
            out.append(f'{val:,}'.replace(',', '.') if lang == 'es' else f'{val:,}')
        i = fin
    return ''.join(out)
