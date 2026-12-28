"""Texto de los subtítulos de #005: cifras en dígitos y con su moneda, a partir del guion (escrito como se lee)."""
import json, os, re, sys
D = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(D, '..', '..', '..', 'herramientas'))
from cifras import convierte
g = open(os.path.join(D, '..', 'guion.md'), encoding='utf-8').read()
T = {sid: {l: re.search(rf'^\*\*{l.upper()}:\*\* (.*)$', c, re.M).group(1) for l in ('es', 'en')}
     for sid, c in re.findall(r'^### (\d+\.\d+) · .+?\n(.*?)(?=^### |^## |\Z)', g, re.M | re.S)}
PREVIO = [('Catorce meses', 'CATORCEM'), ('Fourteen months later', 'FOURTEENM'), ('El dos de noviembre', 'El 2 de noviembre'), ('el siete de septiembre', 'el 7 de septiembre'), ('one sixty-nine out of one sixty-five', '169 out of 165'),
          ('mil cuatrocientas once', '1.411'), ('siete mil setecientas', '7.700'), ('twenty-seven hundred', '2,700'), ('twenty-two hundred', '2,200'), ('twenty-five hundred', '2,500'),
          ('fourteen hundred', '1,400'), ('Forty-six have', '46 have'), ('PSA 10', 'PSA 10')]
# precios: la cifra que va detrás de estas expresiones lleva moneda
ESC_ES = r'(?:unos|a unos|de unos|los|a|de|y|entre unos)'
def euros(t):
    t = re.sub(r'(\d[\d.]*) euros', r'\1€', t)
    t = re.sub(r'(\d[\d.]*) dólares', r'\1$', t)
    t = re.sub(r'\b(unos) (\d[\d.]*\d)(?![\d€$]|\.\d)', r'\1 \2€', t)
    return t
def dolares(t):
    return re.sub(r'(\d[\d,]*\d) dollars', r'$\1', t)
FIJOS = {
 'es': [('los 15.700.', 'los 15.700€.'), ('entre unos 230€ y 280.', 'entre unos 230 y 280€.'), ('de unos 900€ a', 'de unos 900 a'), ('de 475 a 630', 'de 475 a 630€'), ('a 200.', 'a 200€.')],
 'en': [('sold for 50,400', 'sold for $50,400'), ('2026, 3,100', '2026, $3,100'), ('bids, 8,000', 'bids, $8,000'), ('almost 20,000', 'almost $20,000'), ('about $3,600', 'about $3,600'),
        ('reached 16,800', 'reached $16,800'), ('about 9,000', 'about $9,000'), ('about 5,700', 'about $5,700'), ('2026, 19,950', '2026, $19,950'), ('about 2,700', 'about $2,700'), ('June: 16,000', 'June: $16,000'),
        ('about 44,000', 'about $44,000'), ('at 38,900', 'at $38,900'), ('around 14,600', 'around $14,600'), ('it was 250 to $300', 'it was $250 to $300'), ('from 960 to 2,200', 'from $960 to $2,200'),
        ('sold for 2,500', 'sold for $2,500'), ('from 510 to 675', 'from $510 to $675'), ('reach 200', 'reach $200'), ('it was 250 to 300', 'it was $250 to $300'), ('100 cards. This one is number 102', '100 cards. This one is number 102')]}
for lang in ('es', 'en'):
    out = {}
    for sid, t in T.items():
        s = t[lang]
        for a, b in PREVIO:
            s = s.replace(a, b)
        s = convierte(s, lang)
        s = euros(s) if lang == 'es' else dolares(s)
        for a, b in FIJOS[lang]:
            s = s.replace(a, b)
        out[sid] = s.replace('CATORCEM', 'Catorce meses').replace('FOURTEENM', 'Fourteen months later').replace('12 years after the first', 'Twelve years after the first').replace('12 años después del', 'Doce años después del')
    json.dump(out, open(os.path.join(D, f'subtitulos-{lang}.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
