"""Genera montaje/plan.json de #005: cada elemento se ancla a la palabra de la voz que le toca."""
import copy, json, os, re
from PIL import Image
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f'{V}/audio/palabras.json'))
D = json.load(open(f'{V}/audio/duraciones.json'))
SID = None
E = []
norm = lambda t: re.sub(r'[^\wáéíóúñü$%-]', '', t.lower())

def busca(lang, frase, n=1):
    ws = [(norm(w[0]), w[1]) for w in W[lang][SID]]
    ts = [norm(x) for x in frase.split()]
    for i in range(len(ws)):
        if [w for w, _ in ws[i:i + len(ts)]] == ts:
            n -= 1
            if n == 0:
                return ws[i][1]
    raise SystemExit(f'No encuentro {lang} {SID}: «{frase}»')

def A(es, en, mas=0.0, n=1):
    """Segundo de la escena en que empieza esa frase (ES y EN)."""
    return {'es': round(max(0, busca('es', es, n) + mas), 2), 'en': round(max(0, busca('en', en, n) + mas), 2)}
def S(x, y=None): return {'es': x, 'en': x if y is None else y}
def T(es, en=None): return {'es': es, 'en': es if en is None else en}
def resta(o, ini):
    if isinstance(o, dict):
        if set(o) == {'es', 'en'} and all(isinstance(v, (int, float)) for v in o.values()):
            return {k: round(max(0, o[k] - ini[k]), 2) for k in o}
        return {k: resta(v, ini) for k, v in o.items()}
    return [resta(x, ini) for x in o] if isinstance(o, list) else o
def esc(sid):
    global SID
    SID = sid
    E.append({'id': sid, 'musica': 'ambiental', 'shots': [], 'sfx': []})
def shot(tipo, ini, q=None, **k):
    d = {'tipo': tipo, 'ini': ini, **k}
    if q is not None: d['q'] = resta(q, ini)
    if 'luces' in d: d['luces'] = resta(d['luces'], ini)
    E[-1]['shots'].append(d)
def fx(src, at, vol): E[-1]['sfx'].append({'src': f'sfx/{src}.mp3', 'at': at, 'vol': vol})
def rot(at, es, en, tipo='dato', **k): E[-1]['rotulo'] = {'tipo': tipo, 'at': at, 'es': es, 'en': en, **k}
def ratio(src):
    w, h = Image.open(f'{V}/cartas/{src}').size
    return round(w / h, 4)
def carta(src, **k): return {'src': f'cartas/{src}', 'ratio': ratio(src), **k}
def cam(s, x, y, z): return {'s': s, 'foco': [x, y], 'zoom': z}
def cir(s, x, y, w, h, **k): return {'s': s, 'x': x, 'y': y, 'w': w, 'h': h, **k}
def nota(s, es, en, color=None, g=False):
    d = {'s': s, 'es': es, 'en': en}
    if color: d['color'] = color
    if g: d['grande'] = True
    return d
def pap(s, es, en, x, y, **k): return {'s': s, 'es': es, 'en': en, 'x': x, 'y': y, **k}
def pt(s, x, y, fecha, precio=None, **k):
    d = {'s': s, 'x': x, 'y': y, 'fecha': fecha, **k}
    if precio: d['precio'] = precio
    return d
def grupo(total, n, a, b, tt, nt, src=None):
    d = {'total': total, 'n': n, 's_total': a, 's_n': b, 'total_txt': tt, 'n_txt': nt}
    if src: d.update(src=f'cartas/{src}')
    return d
C0 = S(0)
DRA, POW, JP, TRR, LC, CG, SF = 'dragon99-psa10-42563277.jpg', 'pk28-funda.jpg', 'jp5-norarity-psa10-43788169.jpg', 'trr110-psa10-28889453.jpg', 'lc37-reverse-psa10-65468790.jpg', 'cg30-reverse-psa10-65721323.jpg', 'sf102-psa10-28699798.jpg'

# ---------------------------------------------------------------- 1
esc('1.1'); E[-1]['musica'] = 'epica'; E[-1]['epica_desde'] = 0
b = A('En julio', 'In July', -0.15)
c = A('ciento dos', 'one hundred two', -0.1)
shot('tarjeta', C0, carta(SF, pantalla=True, velo=True, camara=[cam(C0, 77, 89, 8.5), cam(c, 76.8, 89.2, 6.2)], circulos=[cir(A('Y esta', 'This one', .15), 76.8, 89.3, 10.5, 2.6)]))
shot('barras', b, {'carta': f'cartas/{SF}', 'tituloA': b, 'tituloB': A('Catorce meses', 'Fourteen months'),
    'a': {'s': A('quinientos', 'five hundred'), 'fecha': T('PSA 10 · jul. 2025', 'PSA 10 · Jul 2025'), 'precio': T('≈500€', '$535')},
    'b': {'s': A('cuarenta y siete', 'fifty thousand', -0.5), 'fecha': T('PSA 10 · sept. 2026', 'PSA 10 · Sept 2026'), 'precio': T('≈47.000€', '$50,400'), 'nota': T('50.400$', '')}})
fx('crayon', A('Y esta', 'This one', .15), 0.6); fx('crayon', A('quinientos', 'five hundred', -.3), 0.6); fx('impacto', {k: D[k]['1.1'] - .05 for k in D}, 0.7)

esc('1.2')
h = A('Hoy vamos', "Today we're", -0.1); q = A('Y si te quedas', 'And if you', -0.1)
shot('ilu', C0, src='ilustraciones/1.2.jpg', mov='in', particulas=True)
shot('ranking', h, modo='cae')
v = A('tres cartas de', 'three Charmeleon cards')
v = {k: q[k] + .1 for k in q}
shot('siluetas', q, {'s': [v, {'es': v['es'] + .25, 'en': v['en'] + .25}, {'es': v['es'] + .5, 'en': v['en'] + .5}],
    'papeles': [pap(A('en casa', 'at home', -.3), '3 cartas que quizá ya tengas en casa', '3 cards you might already have at home', 960, 850, centro=True, tam=76)]})
fx('cajon', S(0.1), 0.5); fx('impacto', {k: h[k] + .25 for k in h}, 0.6)
for i in range(3): fx('whoosh', {k: v[k] + .25 * i - .1 for k in v}, 0.4)

# ---------------------------------------------------------------- 2 · Nº 7
esc('2.1')
shot('ranking', C0, modo='rev7')
i = A('de dos mil tres', 'from 2003', -0.1); e = A('En esta', 'Here Charmeleon', -.1)
shot('tarjeta', i, carta('ex3-99.png', etiqueta=T('Nº 7 · EX Dragon (2003) · 99/97', 'No. 7 · EX Dragon (2003) · 99/97'),
    camara=[cam(A('un número', 'its number'), 84, 91.5, 4.2), cam(e, 45, 26, 1.8), cam(A('La dibujó', 'Mitsuhiro', -.6), 82, 47.5, 3.4)],
    circulos=[cir(A('noventa y nueve', 'ninety-nine'), 85, 91.6, 13, 3, fin=e), cir(A('Mitsuhiro', 'Mitsuhiro'), 83, 47.6, 25, 3)],
    notas=[nota(A('noventa y nueve', 'ninety-nine'), '99 de 97', '99 out of 97', 'rojo', True), nota(A('cartas secretas', 'secret rares'), 'Carta secreta', 'Secret rare', g=True),
           nota(A('por encima', 'above the'), 'numerada por encima del total', "numbered above the set's total"), nota(A('Mitsuhiro', 'Mitsuhiro'), 'Dibujo: Mitsuhiro Arita', 'Art: Mitsuhiro Arita', 'verde', True)]))
fx('whoosh', S(0.6), 0.5); fx('crayon', A('noventa y nueve', 'ninety-nine'), 0.5); fx('shimmer', e, 0.45); fx('crayon', A('Mitsuhiro', 'Mitsuhiro'), 0.4)

esc('2.2')
o = A('En octubre', 'In October', -.1); p = A('siete mil', 'eight thousand', -.1)
shot('puntos', C0, {'grupos': [grupo(1411, 108, S(0.2), A('ciento ocho', 'one hundred eight'), T('PSA ha revisado 1.411', 'PSA has graded 1,411'), T('108 con un 10', '108 got a 10'), DRA)]})
shot('tarjeta', o, carta(DRA, brillo=True, notas=[nota(A('eBay', 'eBay'), 'eBay · oct. 2026', 'eBay · Oct 2026'), nota(p, '≈7.500€', '$8,000', 'rojo', True), nota({k: p[k] + .5 for k in p}, '8.000$', 'PSA 10')]))
fx('crayon', A('ciento ocho', 'one hundred eight'), 0.5); fx('clic-funda', o, 0.8); fx('contador', {k: p[k] - .6 for k in p}, 0.4)

# ---------------------------------------------------------------- 3 · Nº 6
esc('3.1')
shot('ranking', C0, modo='rev6')
m = A('hay muchas', 'but far', -.05); w = A('Es de Power', "It's from Power", -.1); sc = A('Scary Face', 'Scary Face', -.6); mi = A('Mira la cara', 'Look at that', -.2)
shot('puntos', m, {'grupos': [grupo(296, 24, m, A('veinticuatro', 'twenty-four'), T('PSA ha revisado 296', 'PSA has graded 296'), T('24 con un 10', '24 got a 10'), POW)]})
shot('tarjeta', w, carta(POW, brillo=True, etiqueta=T('Nº 6 · EX Power Keepers (2007) · reverse holo · Ilustración: Midori Harada', 'No. 6 · EX Power Keepers (2007) · reverse holo · Art: Midori Harada'),
    camara=[cam(sc, 45, 66.8, 2.7), cam(mi, 49, 43, 2.1)], circulos=[cir(A('Scary Face', 'Scary Face'), 40.5, 66.8, 24, 4, fin=mi)],
    notas=[nota(A('versión reverse', 'reverse holo'), 'Reverse holo', 'Reverse holo', g=True), nota(A('menos el dibujo', 'except the'), 'brilla todo, menos el dibujo', 'it all shines except the artwork'), nota(A('Scary Face', 'Scary Face'), 'Scary Face', 'Scary Face', 'rojo', True)]))
fx('whoosh', S(0.6), 0.5); fx('crayon', A('veinticuatro', 'twenty-four'), 0.5); fx('shimmer', A('brilla', 'the whole'), 0.5); fx('nota-baja', {k: mi[k] + .5 for k in mi}, 0.5)

esc('3.2')
a1, a2, a3 = A('ciento cuarenta', 'one hundred fifty'), A('dos mil novecientos', 'three thousand one'), A('siete mil quinientos', 'eight thousand')
shot('lineas', C0, {'titulo': T('EX Power Keepers #28 reverse · PSA 10', 'EX Power Keepers #28 reverse · PSA 10'), 'carta': f'cartas/{POW}', 'cartaPos': {'left': 1500, 'top': 70, 'alto': 540, 'giro': 4},
    'pts': [pt(a1, 280, 890, T('nov. 2024', 'Nov 2024'), T('≈140€', '$150')), pt(a2, 960, 715, T('sept. 2026', 'Sept 2026'), T('≈2.900€', '$3,100'), dx=-170), pt(a3, 1230, 350, T('oct. 2026 · eBay · 38 pujas', 'Oct 2026 · eBay · 38 bids'), T('≈7.500€', '$8,000'), tam=116)],
    'papeles': [pap(A('no un consejo', 'not investment'), 'No es un consejo de inversión', 'Not investment advice', 100, 330, color='rojo', tam=66)]})
fx('crayon', a1, 0.4); fx('tintineo', a2, 0.4); fx('nota-sube', {k: a3[k] - .9 for k in a3}, 0.7); fx('martillo', a3, 0.8)

# ---------------------------------------------------------------- 4 · Nº 5
esc('4.1')
shot('ranking', C0, modo='rev5')
i = A('Japón', 'Japan', -.1); di = A('Y el dibujo', 'And the art', -.1); r1, r2, r3 = A('de perfil', 'in profile'), A('entre rocas', 'surrounded'), A('la llama', 'his flame')
ART96 = lambda s1, s2, s3: [cir(s1, 43, 20, 19, 20), cir(s2, 11, 30, 22, 46), cir(s3, 18, 74, 22, 38)]
ART02 = lambda s1, s2, s3: [cir(s1, 41, 18, 19, 20), cir(s2, 10, 30, 20, 46), cir(s3, 18, 66, 22, 36)]
ART08 = lambda s1, s2, s3: [cir(s1, 42.5, 15, 18, 19), cir(s2, 10, 40, 18, 56), cir(s3, 18.5, 62, 22, 48)]
shot('tarjeta', i, carta(JP, brillo=True, etiqueta=T('Nº 5 · Set Base japonés (1996) · sin símbolo de rareza', 'No. 5 · Japanese Base Set (1996) · No Rarity'),
    notas=[nota(i, 'Japón, 1996', 'Japan, 1996', 'rojo', True), nota(A('el primer set', 'the very first'), 'el primer set de todos', 'the very first set')]))
shot('fila', di, {'alto': 800, 'arriba': 110, 'tamPie': 52, 'items': [carta('dibujo-1996.jpg', s=di, circulos=ART96(r1, r2, r3))],
    'papeles': [pap(A('Arita', 'Arita', .0), 'Dibujo: Mitsuhiro Arita', 'Art: Mitsuhiro Arita', 70, 40, tam=52), pap(A('Memoriza', 'Memorize'), 'Memoriza esta escena', 'Memorize this scene', 960, 920, centro=True, color='rojo', tam=92)]})
fx('whoosh', S(0.6), 0.5)
for r in (r1, r2, r3): fx('crayon', r, 0.5)
fx('shimmer', A('Memoriza', 'Memorize'), 0.5)

esc('4.2')
sy = A('el símbolo', 'the rarity', -.4); de = A('De cuatrocientas', 'Out of', -.1); u = A('Una se vendió', 'One sold', -.1); pr = A('trece mil', 'fourteen thousand')
shot('tarjeta', C0, carta(JP, camara=[cam(sy, 70, 85, 4.0)], circulos=[cir(A('abajo a la', 'at the bottom'), 75, 87.4, 15, 4.2)],
    notas=[nota(A('el símbolo', 'the rarity'), 'Sin símbolo de rareza', 'No rarity symbol', 'rojo', True), nota(A('la primera tirada', 'the first print'), '= primera tirada', '= first print run', g=True)]))
shot('puntos', de, {'grupos': [grupo(455, 38, de, A('treinta y ocho', 'thirty-eight'), T('PSA ha revisado 455', 'PSA has graded 455'), T('38 con un 10', '38 got a 10'), JP)]})
shot('tarjeta', u, carta(JP, brillo=True, notas=[nota(A('en octubre', 'in October'), 'eBay · oct. 2026', 'eBay · Oct 2026'), nota(pr, '≈13.300€', '$14,250', 'rojo', True), nota({k: pr[k] + .5 for k in pr}, '14.250$ · PSA 10', 'PSA 10'),
    nota(A('unos dieciocho', 'almost twenty'), 'pedían ≈18.600€', 'asking: almost $20,000'), nota(A('lo que se pagó', 'what sold'), 'Cuenta lo pagado', 'Only sales count', 'verde', True)]))
fx('shimmer', sy, 0.4); fx('crayon', A('abajo a la', 'at the bottom'), 0.5); fx('crayon', A('treinta y ocho', 'thirty-eight'), 0.5); fx('contador', {k: pr[k] - .6 for k in pr}, 0.4)

esc('4.3')
t3 = A('las tres', 'the three', -.1); si = A('Si has llegado', "If you've made", -.1)
shot('ranking', C0, modo='hasta5')
shot('siluetas', t3, {'s': [t3, {k: t3[k] + .2 for k in t3}, {k: t3[k] + .4 for k in t3}]})
shot('ilu', si, src='ilustraciones/1.2.jpg', mov='out', particulas=True)
rot(A('dale a me', 'hit like'), ['Un favor pequeño', 'Me gusta · Suscríbete'], ['One small favor', 'Like · Subscribe'], lado='der')
fx('whoosh', t3, 0.4); fx('tintineo', A('dale a me', 'hit like'), 0.6)

# ---------------------------------------------------------------- 5 · Nº 4
esc('5.1')
shot('ranking', C0, modo='rev4')
i = A('ciento diez', 'one hundred ten', -.1); po = A('Ponla', 'Put it', -.1); mm = A('los mismos', 'same attacks', -1.0); lo = A('Lo que cambia', 'What changes', .55); son = A('media sonrisa', 'rebel', -.5)
if i['es'] < 2.2: i['es'] = 2.2
if i['en'] < 2.2: i['en'] = 2.2
shot('tarjeta', i, carta('ex7-110.png', etiqueta=T('Nº 4 · EX Team Rocket Returns (2004) · 110/109', 'No. 4 · EX Team Rocket Returns (2004) · 110/109'), camara=[cam(C0, 78, 95, 3.6), cam({k: po[k] - 1.6 for k in po}, 50, 50, 1)], circulos=[cir({k: i[k] + .3 for k in i}, 82, 96.8, 15, 3)],
    notas=[nota({k: i[k] + .3 for k in i}, '110 de 109', '110 out of 109', 'rojo', True), nota({k: i[k] + 1.2 for k in i}, 'otra carta secreta', 'another secret rare')]))
AT = lambda: [cir(mm, 40, 57.4, 40, 6), cir({k: mm[k] + .5 for k in mm}, 36, 77.9, 34, 6)]
shot('fila', po, {'alto': 860, 'arriba': 60, 'gap': 260, 'tamPie': 56, 'items': [carta('ex7-110.png', s=po, pie=T('Nº 4', 'No. 4'), circulos=AT()), carta('ex3-99.png', s={k: po[k] + .5 for k in po}, pie=T('Nº 7', 'No. 7'), circulos=[cir(mm, 40, 57.4, 40, 6), cir({k: mm[k] + .5 for k in mm}, 36, 73.4, 34, 6)])],
    'uniones': [{'s': {k: mm[k] + .15 for k in mm}, 'xa': 60, 'ya': 57.4, 'xb': 20, 'yb': 57.4}, {'s': {k: mm[k] + .55 for k in mm}, 'xa': 53, 'ya': 77.9, 'xb': 19, 'yb': 73.4}],
    'papeles': [pap({k: mm[k] + .6 for k in mm}, 'mismos\nataques', 'same\nattacks', 960, 420, centro=True, color='rojo', tam=60)]})
shot('tarjeta', lo, carta(TRR, brillo=True, camara=[cam(A('el dibujo', 'the art'), 52, 45, 1.6), cam(son, 50, 41.5, 4)], notas=[nota(A('Ken Sugimori', 'Ken Sugimori'), 'Dibujo: Ken Sugimori', 'Art: Ken Sugimori', 'verde', True), nota({k: son[k] + .6 for k in son}, 'media sonrisa de rebelde', 'that rebel half-smile')]))
fx('whoosh', S(0.6), 0.5); fx('crayon', mm, 0.5); fx('crayon', {k: mm[k] + .5 for k in mm}, 0.5); fx('shimmer', lo, 0.4)

esc('5.2'); E[-1]['musica'] = 'epica'; E[-1]['epica_desde'] = 24
vel = {k: round(min(1, 14.95 / (D[k]['5.2'] + .45)), 3) for k in ('es', 'en')}
shot('clip', C0, src='clips/5.2-C1.mp4', desde=0, vel=vel)
Q = lambda t: {k: round(t / vel[k], 2) for k in vel}
for s_, t_, v_ in [('chillido', .5, .3), ('aleteo', 0.1, .5), ('whoosh', 2.3, .5), ('llamas', 3.5, .42), ('chillido', 5.5, .28), ('aleteo', 5.2, .5), ('golpe-roca', 6.9, .55), ('retumbe', 7.0, .5), ('rugido-energia', 10.3, .8), ('shimmer', 12.6, .7), ('impacto', 14.2, .7)]: fx(s_, Q(t_), v_)

esc('5.3')
n = A('En noviembre', 'In November', -.1); a1, a2, a3 = A('tres mil cuatrocientos', 'three thousand six'), A('quince mil', 'sixteen thousand'), A('ocho mil', 'nine thousand')
shot('puntos', C0, {'grupos': [grupo(941, 21, S(0.2), A('veintiuna', 'twenty-one'), T('PSA ha revisado 941', 'PSA has graded 941'), T('21 con un 10', '21 got a 10'), TRR)]})
shot('lineas', n, {'titulo': T('EX Team Rocket Returns #110 · PSA 10', 'EX Team Rocket Returns #110 · PSA 10'), 'carta': f'cartas/{TRR}', 'cartaPos': {'left': 1510, 'top': 60, 'alto': 520, 'giro': 4},
    'pts': [pt(a1, 280, 800, T('nov. 2025', 'Nov 2025'), T('≈3.400€', '$3,618'), abajo=True), pt(a2, 960, 350, T('oct. 2026 · Fanatics · 33 pujas', 'Oct 2026 · Fanatics · 33 bids'), T('≈15.700€', '$16,800'), tam=116, nota=T('16.800$', '')), pt(a3, 1290, 610, T('nov. 2026 · según CardWire', 'Nov 2026 · per CardWire'), T('≈8.500€', '$9,076'), abajo=True, tam=92)],
    'papeles': [pap(A('Bajó casi', 'Down almost'), 'Casi a la mitad', 'Down almost half', 720, 825, color='rojo', tam=84)]})
fx('crayon', A('veintiuna', 'twenty-one'), 0.4); fx('nota-sube', {k: a2[k] - .9 for k in a2}, 0.7); fx('martillo', a2, 0.8); fx('nota-baja', a3, 0.8)

# ---------------------------------------------------------------- 6 · Nº 3
esc('6.1')
shot('ranking', C0, modo='rev3')
i = A('aquí la tienes', 'there it is', -.1); i = {k: max(1.7, i[k]) for k in i}; r1, r2, r3 = A('el perfil', 'the profile'), A('las rocas', 'the rocks'), A('la llama', 'the flame'); lo = A('Lo que cambia', 'What changes', -.1)
shot('fila', i, {'alto': 830, 'arriba': 90, 'gap': 200, 'items': [carta('recorte-jp5.jpg', s=i, pie=T('Nº 5 · 1996', 'No. 5 · 1996'), circulos=[cir(r1, 46, 21, 15, 9), cir(r2, 17, 23, 13, 18), cir(r3, 27, 39, 17, 13)]),
    carta('recorte-lc37.jpg', s=i, pie=T('Nº 3 · 2002', 'No. 3 · 2002'), circulos=[cir(r1, 42, 19, 15, 9), cir(r2, 17, 21, 12, 16), cir(r3, 27, 36, 17, 13)])],
    'papeles': [pap(A('Es el mismo', "It's the same"), 'el mismo\ndibujo', 'same\nartwork', 960, 420, centro=True, color='rojo', tam=54)]})
shot('tarjeta', lo, carta(LC, brillo=True, etiqueta=T('Nº 3 · Legendary Collection (2002) · reverse holo · Ilustración: Mitsuhiro Arita', 'No. 3 · Legendary Collection (2002) · reverse holo · Art: Mitsuhiro Arita'),
    camara=[cam(A('ese estallido', 'that burst'), 50, 75, 2.2)], notas=[nota(A('ese estallido', 'that burst'), 'Brilla todo menos el dibujo', 'It all shines but the art'), nota(A('fuegos', 'the fireworks'), '«Fuegos artificiales»', 'The “fireworks” pattern', 'rojo', True)]))
fx('whoosh', S(0.6), 0.5)
for r in (r1, r2, r3): fx('crayon', r, 0.5)
fx('shimmer', lo, 0.6); fx('shimmer', A('fuegos', 'the fireworks'), 0.6)

LCP = lambda a1, a2, a3, **k: [pt(a1, 270, 893, T('feb. 2025', 'Feb 2025'), T('≈1.300€', '$1,399'), **k), pt(a2, 760, 790, T('feb. 2026', 'Feb 2026'), T('≈5.300€', '$5,666'), dx=-120, **k), pt(a3, 1170, 470, T('24 dic. 2026 · eBay', 'Dec 24, 2026 · eBay'), T('≈18.600€', '$19,950'), tam=116, nota=T('19.950$', ''), **k)]
esc('6.2')
f_ = A('En febrero', 'In February', -.1); a1, a2, a3 = A('mil trescientos', 'fourteen hundred'), A('cinco mil', 'five thousand'), A('dieciocho mil', 'nineteen thousand'); sl = A('subida libre', 'blue-sky'); una = A('una sola venta', 'a single')
shot('puntos', C0, {'grupos': [grupo(1490, 46, S(0.2), A('cuarenta y seis', 'Forty-six'), T('PSA ha revisado 1.490', 'PSA has graded 1,490'), T('46 con un 10', '46 got a 10'), LC)]})
shot('lineas', f_, {'titulo': T('Legendary Collection #37 reverse · PSA 10', 'Legendary Collection #37 reverse · PSA 10'), 'carta': f'cartas/{LC}', 'cartaPos': {'left': 1510, 'top': 330, 'alto': 520, 'giro': 4}, 'pts': LCP(a1, a2, a3),
    'papeles': [pap(A('más del triple', 'more than triple'), 'Más de ×3 en 10 meses', 'Over 3× in 10 months', 110, 330, color='verde', tam=70),]})
bo, am = A('En bolsa', 'Traders', -.1), A('Al menos', 'At least', -.1)
shot('tarjeta', bo, carta(LC, brillo=True, camara=[cam(A('un precio', 'An all-time', -.2), 50, 48, 1.7)], notas=[nota(sl, 'Subida libre', 'Blue-sky territory', 'verde', True), nota(A('un precio', 'An all-time'), 'precio en máximos', 'all-time high'), nota(A('sin ningún', 'with no'), 'sin techo por encima', 'no ceiling above')]))
shot('lineas', am, {'titulo': T('Legendary Collection #37 reverse · PSA 10', 'Legendary Collection #37 reverse · PSA 10'), 'carta': f'cartas/{LC}', 'cartaPos': {'left': 1510, 'top': 330, 'alto': 520, 'giro': 4}, 'pts': LCP(am, am, am, viejo=True),
    'papeles': [pap(am, 'Ventas confirmadas', 'Confirmed sales', 110, 330, tam=60), pap(una, 'Ojo: es una sola venta', "Careful: it's a single sale", 100, 480, color='rojo', tam=60)]})
fx('crayon', A('cuarenta y seis', 'Forty-six'), 0.4); fx('nota-sube', {k: a3[k] - .9 for k in a3}, 0.7); fx('martillo', a3, 0.8); fx('shimmer', sl, 0.6)

esc('6.3')
s1 = A('otra venta', 'another sale'); no = A('así que no', 'so it', .2)
shot('lineas', C0, {'titulo': T('Legendary Collection #37 reverse · PSA 10', 'Legendary Collection #37 reverse · PSA 10'), 'carta': f'cartas/{LC}', 'cartaPos': {'left': 1510, 'top': 330, 'alto': 520, 'giro': 4}, 'pts': LCP(C0, C0, C0, viejo=True),
    'fantasma': {'x': 1050, 'y': 150, 's': A('treinta y ocho', 'forty-one'), 'fecha': T('¿sept. 2026?', 'Sept 2026?'), 'precio': T('≈38.300€', '$41,000')},
    'papeles': [pap(no, 'Sin confirmar: no cuenta', "Unconfirmed: doesn't count", 70, 470, color='rojo', tam=60)]})
fx('nota-baja', A('treinta y ocho', 'forty-one'), 0.8); fx('crayon', no, 0.5)

# ---------------------------------------------------------------- 7 · Nº 2
esc('7.1')
shot('ranking', C0, modo='rev2')
ti = A('un Charmeleon', 'an Electric-type', -.1); es_ = A('una especie', "It's a Delta", -.1); co = A('Como el', 'Just like', -.1); ar = A('Arita sí', 'Arita yes', -.1); ch = A('chispas', 'sparks'); ll = A('la llama', 'the flame')
ti = {k: max(1.9, ti[k]) for k in ti}
ET2 = T('Nº 2 · EX Crystal Guardians (2006) · especies Delta · reverse holo', 'No. 2 · EX Crystal Guardians (2006) · Delta Species · reverse holo')
shot('tarjeta', ti, carta(CG, etiqueta=ET2, camara=[cam({k: ti[k] + .3 for k in ti}, 78, 31, 3.4), cam(es_, 48, 34, 2.2)], circulos=[cir({k: ti[k] + .9 for k in ti}, 80.8, 31.4, 9, 4.6, fin=es_), cir({k: es_[k] + .8 for k in es_}, 50, 31.8, 17, 3.6)],
    notas=[nota({k: ti[k] + .9 for k in ti}, 'Tipo eléctrico', 'Electric type', 'rojo', True), nota(A('especie Delta', 'Delta Species'), 'Especie Delta (δ)', 'Delta Species (δ)', g=True), nota(A('un tipo distinto', 'a different type'), 'otro tipo, distinto al suyo', 'a different type than usual')]))
shot('fila', co, {'alto': 860, 'arriba': 50, 'gap': 200, 'items': [carta('ex14-49-charmander-psa10-69362603.jpg', s=co, pie=T('El Charmander eléctrico', 'The Electric Charmander')), carta(CG, s={k: co[k] + .2 for k in co}, pie=T('mismo set, 2006', 'same set, 2006'))], 'tamPie': 52})
shot('tarjeta', ar, carta(CG, etiqueta=ET2, camara=[cam({k: ar[k] + .2 for k in ar}, 50, 45, 1.5), cam({k: ch[k] - .6 for k in ch}, 30, 43, 2.6), cam({k: ll[k] - .7 for k in ll}, 74, 45, 2.6)],
    circulos=[cir(ch, 23, 47.5, 15, 9, fin={k: ll[k] - .5 for k in ll}), cir({k: ch[k] + .3 for k in ch}, 46, 34.5, 14, 6, fin={k: ll[k] - .5 for k in ll}), cir(ll, 77, 45.5, 22, 17)],
    notas=[nota({k: ar[k] + .3 for k in ar}, 'Dibujo: Arita (otra vez)', 'Art: Arita (again)', 'verde'), nota(ch, 'Chispas en el cuerpo…', 'Sparks on the body…', g=True), nota(ll, '…y la llama en la cola', '…flame on the tail', 'rojo', True)]))
fx('whoosh', S(0.6), 0.5); fx('chispa-electrica', {k: ti[k] + .7 for k in ti}, 0.8); fx('chispa-electrica', ch, 0.8); fx('llamas', ll, 0.4)

esc('7.2')
o = A('El dos de', 'On November', -.1); pr = A('veintidós mil', 'twenty-four thousand'); do = A('la primera la', 'number one')
shot('puntos', C0, {'grupos': [grupo(548, 16, A('de quinientas', 'out of'), A('dieciséis', 'sixteen'), T('PSA ha revisado 548', 'PSA has graded 548'), T('solo 16 con un 10', 'only 16 got a 10'), CG)], 'pie': {'s': {k: A('dieciséis', 'sixteen')[k] + 1 for k in ('es', 'en')}, 'es': 'la cifra más baja del top', 'en': 'the lowest on this list'}})
shot('tarjeta', o, carta(CG, brillo=True, notas=[nota(o, 'Fanatics · 2 nov. 2026', 'Fanatics · Nov 2, 2026'), nota(A('cincuenta y una', 'fifty-one'), '51 pujas', '51 bids'), nota(pr, '≈22.400€', '$24,000', 'rojo', True), nota({k: pr[k] + .5 for k in pr}, '24.000$ · PSA 10', 'PSA 10'), nota(do, 'La nº 1 la dobla', 'No. 1 doubles it', 'verde', True)]))
fx('crayon', A('dieciséis', 'sixteen'), 0.5); fx('clic-funda', o, 0.8); fx('martillo', pr, 0.8); fx('redoble', do, 0.4)

# ---------------------------------------------------------------- 8 · Nº 1
esc('8.1')
shot('clip', C0, src='clips/8.1-C2.mp4', desde=round(15.0 - max(D[k]['8.1'] for k in D) - .5, 2), vel=1)
fx('viento-montana', C0, 0.8); fx('viento-montana', S(6), 0.6); fx('llamas', A('y una llama', 'and one flame', -.8), 0.35)

esc('8.2')
yc = A('Y ya conoces', 'And you already', -.1); r1, r2, r3 = A('El perfil', 'The profile'), A('las rocas', 'the rocks'), A('la llama', 'the flame'); so = A('Solo que', 'Except this', -.1); no8 = A('ahora es', "now it's", -.1)
shot('tarjeta', C0, carta(SF, brillo=True, etiqueta=T('Nº 1 · Stormfront (2008) · 102/100 · Ilustración: Mitsuhiro Arita', 'No. 1 · Stormfront (2008) · 102/100 · Art: Mitsuhiro Arita'), camara=[cam(C0, 76, 89, 4), cam(S(0.9), 50, 50, 1)],
    notas=[nota(A('la número uno', 'number one'), 'Nº 1', 'No. 1', 'rojo', True), nota(A('Stormfront', 'Stormfront'), 'Stormfront, 2008', 'Stormfront, 2008', g=True)]))
shot('fila', yc, {'alto': 385, 'gap': 34, 'arriba': 300, 'items': [carta('dibujo-1996.jpg', s=yc, pie=T('1996'), circulos=ART96(r1, r2, r3)), carta('dibujo-2002.jpg', s={k: yc[k] + .25 for k in yc}, pie=T('2002'), circulos=ART02(r1, r2, r3)), carta('dibujo-2008.jpg', s={k: yc[k] + .5 for k in yc}, pie=T('2008'), circulos=ART08(r1, r2, r3))]})
shot('fila', so, {'alto': 525, 'gap': 50, 'arriba': 230, 'items': [carta('dibujo-1996.jpg', s=so, pie=T('1996')), carta('dibujo-2008.jpg', s=so, pie=T('2008 · desde cero', '2008 · from scratch'))],
    'papeles': [pap(A('no es el mismo', "it's not the"), 'No es el mismo dibujo', 'Not the same artwork', 960, 50, centro=True, color='rojo', tam=76)]})
shot('fila', no8, {'alto': 860, 'arriba': 70, 'items': [carta('dibujo-2008.jpg', s=no8)], 'papeles': [pap(A('la luz', 'the light'), 'La luz sale de la llama', 'The light comes from the flame', 960, 940, centro=True, tam=72)]})
fx('impacto', S(0.6), 0.6); fx('shimmer', A('Stormfront', 'Stormfront'), 0.5)
for r in (r1, r2, r3): fx('crayon', r, 0.5)
fx('whoosh', so, 0.4); fx('llamas', no8, 0.3)

esc('8.3')
k1, k2, k3 = A('Charmander', 'Charmander', -.1), A('Charmeleon', 'Charmeleon', -.1), A('Charizard', 'Charizard', -.1); ps = A('Pe ese a', 'PSA', -.1)
shot('fila', C0, {'alto': 700, 'gap': 70, 'arriba': 160, 'items': [carta('dp7-101.png', s=k1, pie=T('101/100')), carta('dp7-102.png', s=C0, pie=T('102/100')), carta('dp7-103.png', s=k3, pie=T('103/100'))],
    'papeles': [pap(A('Las tres', 'All three'), 'Las tres, de Arita', 'All three by Arita', 960, 24, centro=True, color='verde', tam=60)]})
shot('puntos', ps, {'grupos': [grupo(887, 34, ps, A('treinta y cuatro', 'Thirty-four'), T('PSA ha revisado 887', 'PSA has graded 887'), T('34 con un 10', '34 got a 10'), SF)]})
for s_ in (k1, k2, k3): fx('tintineo', s_, 0.6)
fx('crayon', A('treinta y cuatro', 'Thirty-four'), 0.5)

esc('8.4'); E[-1]['musica'] = 'epica'; E[-1]['epica_desde'] = 32
a1, a2, a3, a4 = A('quinientos', 'five hundred'), A('dos mil quinientos', 'twenty-seven hundred'), A('quince mil', 'sixteen thousand'), A('cincuenta mil', 'fifty thousand'); sie = A('Y el siete', 'And on September', -.2); x90 = A('noventa veces', 'ninety times'); fi = A('Por el Charmeleon', 'For the', -.35)
shot('lineas', C0, {'titulo': T('Stormfront #102 · PSA 10', 'Stormfront #102 · PSA 10'), 'carta': f'cartas/{SF}', 'cartaPos': {'left': 110, 'top': 70, 'alto': 470, 'giro': -4}, 'ret': {'a': sie, 'b': {k: sie[k] + 2.2 for k in sie}, 'k': 0.56},
    'pts': [pt(a1, 260, 885, T('jul. 2025', 'Jul 2025'), T('≈500€', '$535')), pt(a2, 860, 850, T('may. 2026', 'May 2026'), T('≈2.500€', '$2,664'), dx=-130), pt(a3, 1230, 540, T('jun. 2026', 'Jun 2026'), T('≈15.000€', '$16,000'), tam=100, dx=-200), pt(a4, 1560, -420, T('', ''))],
    'papeles': [pap({k: a4[k] + .1 for k in a4}, '50.400$', '$50,400', 1130, 60, color='rojo', tam=150, giro=-2), pap(A('unos cuarenta', 'fifty thousand', .8), '≈47.000€', 'PSA 10', 1150, 246, tam=84, giro=1),
                pap(A('en Fanatics', 'at Fanatics'), '7 sept. 2026\nFanatics · 30 pujas', 'Sept 7, 2026\nFanatics · 30 bids', 620, 130, tam=48), pap(x90, 'Más de ×90 en 14 meses', 'Over 90× in 14 months', 70, 600, color='verde', tam=62)], 'tituloPos': {'bottom': 'auto', 'top': 50, 'left': 620, 'textAlign': 'left'}})
shot('ranking', fi, modo='rev1')
fx('crayon', a1, 0.4); fx('tintineo', a2, 0.5); fx('tintineo', a3, 0.6); fx('redoble', {k: a4[k] - 2.4 for k in a4}, 0.6); fx('martillo', a4, 1.0); fx('impacto', a4, 0.9); fx('impacto', {k: fi[k] + .8 for k in fi}, 0.6); fx('shimmer', {k: fi[k] + .9 for k in fi}, 0.6)

esc('8.5')
b1, b2, b3 = A('cuarenta y un', 'forty-four'), A('treinta y seis', 'thirty-eight'), A('trece mil', 'fourteen thousand'); pq = A('Por qué', 'So why', -.1)
shot('lineas', C0, {'titulo': T('Stormfront #102 · PSA 10', 'Stormfront #102 · PSA 10'), 'carta': f'cartas/{SF}', 'cartaPos': {'left': 110, 'top': 60, 'alto': 470, 'giro': -4},
    'pts': [pt(C0, 230, 892, T('jul. 2025', 'Jul 2025'), viejo=True), pt(C0, 560, 868, T('may. 2026', 'May 2026'), viejo=True, dx=-110), pt(C0, 720, 725, T('jun.', 'Jun'), viejo=True, dx=-60), pt(C0, 900, 340, T('7 sept. 2026', 'Sept 7, 2026'), T('≈47.000€', '$50,400'), viejo=True),
            pt(b1, 1180, 412, T('28 sept. · Goldin · 67 pujas', 'Sept 28 · Goldin · 67 bids'), T('≈41.000€', '$43,920'), abajo=True, dx=-85, dy=14, tam=84), pt(b2, 1440, 466, T('2 oct. · eBay', 'Oct 2 · eBay'), T('≈36.400€', '$38,900'), tam=92, dx=60),
            pt(b3, 1640, 738, T('valor estimado, no venta', 'estimated value, not a sale'), T('≈13.600€', '~$14,569'), abajo=True, gris=True, dx=-40, dy=-10)],
    'papeles': [pap(A('mucho más abajo', 'far below'), 'CardWire · 10 dic. 2026', 'CardWire · Dec 10, 2026', 1290, 905, tam=44, color='gris'), pap(A('no va en', "isn't in"), 'Ya no es subida libre', 'No longer blue-sky', 640, 40, color='rojo', tam=62, fin=A('mucho más abajo', 'far below', -.3))]})
shot('tarjeta', pq, carta(SF, notas=[nota(pq, '¿Por qué se disparó?', 'Why did it take off?', g=True), nota(A('no la encontramos', "didn't find"), 'No lo sabemos', "We don't know", 'rojo', True)]))
fx('nota-baja', b1, 0.7); fx('nota-baja', b2, 0.8); fx('crayon', b3, 0.5)

# ---------------------------------------------------------------- 9 · Asequibles
esc('9.1')
ng = A('Ninguna de', 'None of', -.1)
shot('ilu', C0, src='ilustraciones/9.1.jpg', mov='in', particulas=True)
shot('siluetas', ng, {'s': [ng, {k: ng[k] + .3 for k in ng}, {k: ng[k] + .6 for k in ng}]})
cu = A('Pero cada una', 'But each one', -.1)
shot('fila', cu, {'alto': 680, 'gap': 80, 'arriba': 60, 'items': [carta('base5-32.png', s=cu), carta('gym2-31.png', s={k: cu[k] + .5 for k in cu}), carta('sv3pt5-169.png', s={k: cu[k] + 1 for k in cu})],
    'papeles': [pap(A('interesante', 'interesting'), '¿Qué tiene cada una?', "What's special about each one?", 960, 850, centro=True, tam=72, fin=A('No es una', "This isn't", -.1)), pap(A('No es una', "This isn't"), 'No es una recomendación de inversión', 'Not a recommendation to invest', 960, 850, centro=True, color='rojo', tam=72)]})
fx('caja-carton', S(0.3), 0.9)
for i in range(3): fx('whoosh', {k: ng[k] + .3 * i for k in ng}, 0.4)

esc('9.2')
R_ = A('la erre', 'the Team', -.5); se = A('debajo del', 'just below', -.6); sg = A('Sin graduar', 'Ungraded', -.2); pq = A('Por qué mirarla', 'Why look', .5); a1, a2, a3 = A('doscientos treinta', 'two hundred fifty'), A('novecientos', 'nine hundred'), A('dos mil trescientos', 'twenty-five hundred')
shot('tarjeta', C0, carta('base5-32.png', etiqueta=T('1 · Dark Charmeleon · Team Rocket (2000) · 1ª edición', '1 · Dark Charmeleon · Team Rocket (2000) · 1st Edition'), camara=[cam(R_, 86, 55, 3), cam(se, 15, 55, 3), cam(sg, 50, 50, 1)],
    circulos=[cir({k: R_[k] + .7 for k in R_}, 93.2, 55, 9, 6.5, fin=se), cir({k: se[k] + .9 for k in se}, 7.6, 54.8, 12.5, 7.5)],
    notas=[nota(A('el sello', 'the first'), 'Sello de 1ª edición', '1st Edition stamp', 'rojo', True), nota(sg, 'sin graduar: ≈23€', 'ungraded: ~$25', g=True)]))
shot('lineas', pq, {'titulo': T('Dark Charmeleon #32 · 1ª edición · PSA 10', 'Dark Charmeleon #32 · 1st Edition · PSA 10'), 'carta': 'cartas/base5-32.png', 'cartaPos': {'left': 1480, 'top': 70, 'alto': 480, 'giro': 4},
    'pts': [pt(a1, 320, 780, T('2024'), T('≈230-280€', '$250-$300'), abajo=True), pt(a2, 880, 610, T('otoño de 2026', 'fall 2026'), T('≈900-2.050€', '$960-$2,200'), dx=-240), pt(a3, 1230, 380, T('dic. 2026', 'Dec 2026'), T('≈2.300€', '$2,500'), tam=116, dx=-50)]})
fx('crayon', {k: R_[k] + .7 for k in R_}, 0.5); fx('crayon', {k: se[k] + .9 for k in se}, 0.5); fx('tintineo', a1, 0.4); fx('tintineo', a2, 0.4); fx('nota-sube', {k: a3[k] - .6 for k in a3}, 0.6)

esc('9.3')
se = A('hay que buscar', 'look for', -.3); sg = A('Sin graduar', 'Ungraded', -.2); qe = A('Qué tiene', 'What makes', .5); ya = A('Y aun', 'And it still', -.1); a2 = A('cuatrocientos setenta', 'five hundred ten'); a1 = A('no llegaba', "it didn't", .2)
bl = A('Blaine', 'Blaine', -.6)
shot('tarjeta', C0, carta('gym2-31.png', etiqueta=T("2 · Blaine's Charmeleon · Gym Challenge (2000) · 1ª edición", "2 · Blaine's Charmeleon · Gym Challenge (2000) · 1st Edition"), camara=[cam(bl, 42, 8, 2.1), cam(se, 15, 55, 3), cam(sg, 50, 50, 1)],
    circulos=[cir({k: bl[k] + .8 for k in bl}, 33, 7.8, 17, 5.5, fin=se), cir({k: se[k] + .9 for k in se}, 7.4, 54.8, 12.5, 7.5)],
    notas=[nota({k: bl[k] + .8 for k in bl}, 'Blaine, líder de fuego', 'Blaine, Fire-type Leader', g=True), nota(A('el sello', 'the stamp'), 'Sello de 1ª edición', '1st Edition stamp', 'rojo', True), nota(sg, 'sin graduar: ≈20€', 'ungraded: ~$21', g=True)]))
g1, g2 = A('ciento ochenta', 'one hundred eighty-four'), A('trescientas seis', 'three hundred six')
shot('puntos', qe, {'grupos': [grupo(184, 184, qe, g1, T("Blaine's Charmeleon"), T('184 dieces', '184 tens'), 'gym2-31.png'), grupo(306, 306, A('la anterior', 'the last'), g2, T('Dark Charmeleon'), T('306 dieces', '306 tens'), 'base5-32.png')]})
shot('lineas', ya, {'titulo': T("Blaine's Charmeleon #31 · 1ª edición · PSA 10", "Blaine's Charmeleon #31 · 1st Edition · PSA 10"), 'carta': 'cartas/gym2-31.png', 'cartaPos': {'left': 1460, 'top': 70, 'alto': 560, 'giro': 4},
    'pts': [pt(a1, 380, 800, T('primavera de 2025', 'spring 2025'), T('≈115-160€', '$122-$170'), abajo=True), pt(a2, 1080, 470, T('ago.-oct. 2026', 'Aug-Oct 2026'), T('≈475-630€', '$510-$675'), tam=110)]})
fx('llamas', {k: bl[k] + .8 for k in bl}, 0.3); fx('crayon', {k: se[k] + .9 for k in se}, 0.5); fx('crayon', g1, 0.4); fx('crayon', g2, 0.4); fx('tintineo', a2, 0.5)

esc('9.4')
nu = A('la ciento sesenta', 'one sixty-nine', -.5); pe = A('pequeñísimo', 'tiny', -.9); fa = A('A su favor', 'In its', -.1); cm, cz = A('Charmander', 'Charmander', -.1), A('con Charizard', 'with Charizard', -.1); sg = A('Sin graduar', 'Ungraded', -.1); en_ = A('En contra', 'Against it', -.1); mas = A('más de siete', 'more than')
shot('tarjeta', C0, carta('sv3pt5-169.png', etiqueta=T('3 · Charmeleon · 151 (2023) · 169/165 · Ilustración: miki kudo', '3 · Charmeleon · 151 (2023) · 169/165 · Art: miki kudo'), camara=[cam(nu, 24, 94, 3.4), cam(pe, 62, 25, 2.4)], circulos=[cir({k: nu[k] + .7 for k in nu}, 21, 95.9, 14, 2.8, fin=pe), cir({k: pe[k] + .9 for k in pe}, 61, 22.5, 24, 17)],
    notas=[nota({k: nu[k] + .7 for k in nu}, '169 de 165', '169 out of 165', 'rojo', True), nota({k: pe[k] + .9 for k in pe}, 'pequeñísimo, al borde', 'tiny, at the edge')]))
shot('fila', fa, {'alto': 720, 'gap': 70, 'arriba': 160, 'tamPie': 52, 'items': [carta('sv3pt5-168.png', s=cm, pie=T('Mira al cielo', 'Looks at the sky')), carta('sv3pt5-169.png', s=fa, pie=T('La parte del medio', 'The middle')), {'ratio': 0.716, 'hueco': True, 's': cz, 'pie': T('Vuela', 'Flies')}],
    'papeles': [pap(A('una historia', 'a story'), 'Una historia en 3 cartas', 'One story, three cards', 960, 24, centro=True, color='verde', tam=60), pap(A('Quien quiera', 'Want to see'), 'En el próximo video', 'In the next video', 1545, 690, centro=True, color='rojo', tam=54)]})
shot('tarjeta', sg, carta('sv3pt5-169.png', brillo=True, notas=[nota(A('unos cincuenta', 'about fifty-four'), 'sin graduar: ≈51€', 'ungraded: ~$54'), nota({k: A('unos cincuenta', 'about fifty-four')[k] + .8 for k in ('es', 'en')}, 'PSA 10: ≈320-445€', 'PSA 10: $340-$475'), nota(mas, '7.764 dieces', '7,764 tens', 'rojo', True), nota({k: mas[k] + 1 for k in mas}, 'de 34.499 revisadas', 'out of 34,499 graded')]))
fx('crayon', {k: nu[k] + .7 for k in nu}, 0.5); fx('viento-montana', pe, 0.5); fx('shimmer', fa, 0.4); fx('whoosh', cz, 0.4); fx('nota-baja', mas, 0.5)

esc('9.5')
d1, d2, d3 = A('el sello', 'the stamp'), A('el número', 'the number'), A('y el brillo', 'and the shine')
pe = A('Pero si abres', 'But if', -.1)
shot('ilu', C0, src='ilustraciones/9.1.jpg', mov='out', particulas=True)
shot('detalles', {k: d1[k] - .15 for k in d1}, {'items': [{'src': 'cartas/base5-32.png', 'ratio': ratio('base5-32.png'), 'foco': [13.9, 55], 'ancho': 1900, 's': d1, 'es': 'El sello', 'en': 'The stamp', 'circulo': {'x': 7.6, 'y': 54.8, 'w': 12.5, 'h': 7.5}},
    {'src': 'cartas/sv3pt5-169.png', 'ratio': ratio('sv3pt5-169.png'), 'foco': [21, 91.7], 'ancho': 2300, 's': d2, 'es': 'El número', 'en': 'The number', 'circulo': {'x': 21, 'y': 95.9, 'w': 14, 'h': 2.8}},
    {'src': f'cartas/{LC}', 'ratio': ratio(LC), 'foco': [50, 76], 'ancho': 900, 's': d3, 'es': 'El brillo', 'en': 'The shine', 'circulo': {'x': 50, 'y': 76, 'w': 40, 'h': 22}}]})
rot(A('Nadie lo sabe', 'Nobody knows'), ['¿Subirán?', 'Nadie lo sabe'], ['Will they go up?', 'Nobody knows'], fin={k: d1[k] - .15 for k in d1})
for s_ in (d1, d2, d3): fx('crayon', s_, 0.5)

# ---------------------------------------------------------------- 10
esc('10.1')
vo = A('volvió a esta', 'came back'); di = A('Dime una', 'So tell', -.1); m1, m2 = A('la de mil', 'the one from'), A('la de dos', 'the one from', n=2) if False else {'es': busca('es', 'la de dos'), 'en': busca('en', 'the one from', 2)}
shot('ranking', C0, modo='full', luces=[{'n': 5, 's': vo}, {'n': 3, 's': {k: vo[k] + .45 for k in vo}}, {'n': 1, 's': {k: vo[k] + .9 for k in vo}}])
shot('fila', di, {'alto': 525, 'gap': 50, 'arriba': 240, 'tamPie': 84, 'items': [carta('dibujo-1996.jpg', s=di, pie=T('1996')), carta('dibujo-2008.jpg', s={k: di[k] + .3 for k in di}, pie=T('2008'))],
    'papeles': [pap(A('cuál de', 'which of'), '¿Cuál prefieres?', 'Which one do you like better?', 960, 44, centro=True, color='rojo', tam=92)]})
for j in range(3): fx('tintineo', {k: vo[k] + .45 * j for k in vo}, 0.6)
fx('whoosh', di, 0.4)

esc('10.2')
su = A('para el siguiente', 'for the next', -.3)
shot('ilu', C0, src='ilustraciones/10.2.jpg', mov='up', particulas=True)
shot('ranking', su, modo='next')
fx('aleteo', A('hasta dónde', 'how high'), 0.8); fx('whoosh', {k: su[k] + .3 for k in su}, 0.4)

for e in E:  # margen de medio fotograma y comprobación de orden
    for k in ('es', 'en'):
        t = [s['ini'][k] for s in e['shots']]
        assert t == sorted(t) and t[0] == 0, (e['id'], k, t)
        t.append(D[k][e['id']] + .45)
        for x, y in zip(t, t[1:]):
            if y - x < 1.6: print('plano corto', e['id'], k, round(y - x, 2))
            if y - x > 15: print('plano largo', e['id'], k, round(y - x, 1))
plan = {'video': '005-charmeleon', 'fps': 30, 'padding': 0.45, 'tema': 'fuego', 'ranking': '005',
        'notas': 'Tiempos anclados a las palabras de la voz (audio/palabras.json). Componentes en remotion/src/sincro.tsx.', 'escenas': E}
json.dump(plan, open(f'{V}/montaje/plan.json', 'w'), ensure_ascii=False, indent=1)
print(len(E), 'escenas,', sum(len(e['shots']) for e in E), 'planos')
