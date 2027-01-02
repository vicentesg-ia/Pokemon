"""Texto de los subtítulos de #006: cifras en dígitos y con su moneda, a partir del guion (escrito como se lee)."""
import json, os, re, sys
D = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(D, '..', '..', '..', 'herramientas'))
from cifras import convierte
g = open(os.path.join(D, '..', 'guion.md'), encoding='utf-8').read()
T = {sid: {l: re.search(rf'^\*\*{l.upper()}:\*\* (.*)$', c, re.M).group(1) for l in ('es', 'en')}
     for sid, c in re.findall(r'^### (\d+\.\d+) · .+?\n(.*?)(?=^### |^## |\Z)', g, re.M | re.S)}
PREVIO = {
 'en': [(r'\ba hundred (thousand|ninety|fifty|twenty)', r'one hundred \1'), ('seventeen hundred eighty', '1,780'),
        ('one point seven meters, ninety and a half kilos', '1.7 meters, 90.5 kilos'), ('one and a half meters, seventy and a half kilos', '1.5 meters, 70.5 kilos'),
        ('sixty and a hundred dollars', '$60 and $100')],
 'es': [('un metro setenta, noventa kilos y medio', '1,70 metros, 90,5 kilos'), ('un metro cincuenta, setenta kilos y medio', '1,50 metros, 70,5 kilos'),
        ('solo diez tienen', 'solo diez tienen'), ('Un millón trescientos mil euros', '1.300.000 euros')]}
POST = {
 'es': [(r'[Uu]n millón (\d{3}\.\d{3})', r'1.\1'), (r'un 10 en centrado', 'un diez en centrado'), (r'de cada 100\b', 'de cada cien'), ('del año 2000', 'del año 2000'),
        ('número dos, 10\\.', 'número dos, 10.'), ('por 384\\.000\\.', 'por 384.000 dólares.'), ('en 408\\.000\\.', 'en 408.000 dólares.'), ('abril de 2025, 34\\.800\\.', 'abril de 2025, 34.800 dólares.'),
        ('2025: 264\\.000\\.', '2025: 264.000 dólares.'), ('2026: 504\\.000\\.', '2026: 504.000 dólares.'), ('dólares\\. 61\\.000 más', 'dólares. 61.000 más')],
 'en': [(r'[Oo]ne million (\d{3},\d{3})', r'1,\1'), (r'(\d[\d,]*\d) dollars', r'$\1'), (r'\ba 10 for', 'a ten for'), ('September, 384', 'September, $384'), ('Collect, 504', 'Collect, $504'), ('at 408', 'at $408'),
        ("That's 61", "That's $61"), ('2025, 34', '2025, $34'), ('between 468,000 and 576', 'between $468,000 and $576'), ('2025: 264', '2025: $264'), ('2026: 504', '2026: $504'), ('the old one, 100 ', 'the old one, 1')]}
for lang in ('es', 'en'):
    out = {}
    for sid, t in T.items():
        s = t[lang]
        for a, b in PREVIO[lang]:
            s = re.sub(a, b, s)
        s = convierte(s, lang)
        for a, b in POST[lang]:
            s = re.sub(a, b, s)
        out[sid] = s
    json.dump(out, open(os.path.join(D, f'subtitulos-{lang}.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
