#!/usr/bin/env python3
"""Recorta la carta de la foto de cada funda de #006 (sin etiqueta ni plástico) -> cartas/c-*.jpg, y las dos franjas de datos de las japonesas."""
import os
from PIL import Image
C = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../videos/006-charizard/cartas/')
Z = {  # nombre: (foto, x0, y0, x1, y1) en fracción de la foto
    'gs-en': ('goldstar-psa10-19393119.jpg', .1145, .2735, .8875, .9150),
    'gs-jp1ed': ('goldstar-jp-1ed-psa10-91036758.jpg', .1160, .2715, .8855, .9130),
    'gs-jp': ('goldstar-jp-psa10-30328844.jpg', .1195, .2775, .8890, .9190),
    'jp-estrella': ('japonesa-bgs10bl-0016854421.jpg', .1270, .2455, .8690, .9040),
    'jp-sin': ('norarity-psa10-24909560.jpg', .1185, .2660, .8910, .9100),
    'legendary': ('legendary-reverse-psa10-28620375.jpg', .1150, .2725, .8850, .9140),
    'base-1ed': ('base-1ed-psa10-21506649.jpg', .1135, .2775, .8825, .9185),
    'shadowless': ('shadowless-psa10-42821018.jpg', .1190, .2775, .8835, .9185),
    'baseset2': ('baseset2-psa10-27122194.jpg', .1140, .2700, .8860, .9165),
    'expedition': ('expedition-psa10-28590739.jpg', .1060, .2765, .8830, .9260),
}
for k, (f, a, b, c, d) in Z.items():
    i = Image.open(C + f).convert('RGB'); w, h = i.size
    i = i.crop((int(a * w), int(b * h), int(c * w), int(d * h)))
    if i.width > 1800: i = i.resize((1800, round(1800 * i.height / i.width)), Image.LANCZOS)
    i.save(C + f'c-{k}.jpg', quality=90)
for k, y in (('jp-estrella', .5705), ('jp-sin', .5670)):
    i = Image.open(C + f'c-{k}.jpg'); w, h = i.size
    i = i.crop((int(.10 * w), int((y - .032) * h), int(.90 * w), int((y + .032) * h)))
    i.resize((1600, round(1600 * i.height / i.width)), Image.LANCZOS).save(C + f'franja-{k}.jpg', quality=92)
