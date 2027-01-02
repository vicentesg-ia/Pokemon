"""Genera montaje/plan.json de #006: cada elemento se ancla a la palabra de la voz que le toca."""
import json, os
from re import sub as re_sub
from PIL import Image
V = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = json.load(open(f'{V}/audio/palabras.json'))
D = json.load(open(f'{V}/audio/duraciones.json'))
SID = None
E = []
norm = lambda t: re_sub(r'[^\wáéíóúñü$%-]', '', t.lower())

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
def mas(x, d): return {k: round(x[k] + d, 2) for k in x}
# cartas recortadas (herramientas/recortes-006.py)
ED, SH, B2, EXP = 'c-base-1ed.jpg', 'c-shadowless.jpg', 'c-baseset2.jpg', 'c-expedition.jpg'
GE, G1, GJ = 'c-gs-en.jpg', 'c-gs-jp1ed.jpg', 'c-gs-jp.jpg'
JE, JS, LC = 'c-jp-estrella.jpg', 'c-jp-sin.jpg', 'c-legendary.jpg'
def usd(s, us, en, eur, **k):
    """Precio grande y, debajo, los euros en pequeño (solo ES)."""
    return [nota(s, us, en, 'rojo', True)] + ([nota(mas(s, .35), eur, '')] if eur else [])
def eje(pmax, alto=590, base=890): return lambda p: round(base - p / pmax * alto)
def pl(s, x, y, es, en, us, d, eur, **k): return pt(s, x, y, T(es, en), T(us, d), nota=T(eur, ''), **k)

# ---------------------------------------------------------------- 1
esc('1.1'); E[-1]['musica'] = 'epica'; E[-1]['epica_desde'] = 0
q = A('Quédate', 'Stay', -.1); p1 = A('doscientos', 'two hundred'); p2 = A('más de un', 'more than', -.1); dif = A('Ves', 'See', -.1)
shot('fila', C0, {'alto': 790, 'arriba': 50, 'gap': 260, 'items': [carta(SH, s=C0), carta(ED, s=C0)],
    'papeles': [pap(p1, 'US$264.000', '$264,000', 546, 850, centro=True, tam=84), pap(mas(p1, .6), '≈ 249.000€', 'PSA 10', 546, 985, centro=True, tam=40),
                pap(p2, 'US$1.???.???', '$1,???,???', 1374, 850, centro=True, color='rojo', tam=92), pap(dif, '¿?', '?', 960, 330, centro=True, color='rojo', tam=130)]})
shot('ranking', q, modo='cae')
fx('clic-funda', S(.15), .8); fx('clic-funda', S(.4), .7); fx('contador', mas(p1, -.2), .35); fx('impacto', p2, .9); fx('impacto', mas(q, .25), .6)

# ---------------------------------------------------------------- 2 · Nº 7
esc('2.1'); E[-1]['musica'] = 'epica'
ne = A('negra', 'black', -.5); al = A('con las alas', 'with red', -.1); va = A('Es su', "That's his", -.1); ti = A('no es de tipo', "he isn't", -.3); os_ = A('de tipo Oscuro', "He's Darkness", -.2)
shot('tarjeta', C0, carta(GE, pantalla=True, velo=True, camara=[cam(C0, 20, 22, 5.4), cam(ne, 57, 20, 5.2), cam(al, 84, 17, 4.6)], papeles=[pap(S(.5), 'Nº 7', 'No. 7', 90, 70, color='rojo', tam=130)]))
shot('tarjeta', va, carta(GE, brillo=True, camara=[cam(ti, 92, 8, 3.2)], circulos=[cir(mas(ti, .7), 91.3, 6, 10, 7)],
    notas=[nota(A('variocolor', 'shiny'), 'Variocolor', 'Shiny', 'rojo', True), nota(ti, 'No es de tipo Fuego', "Isn't a Fire type"), nota(os_, 'Tipo Oscuro', 'Darkness type', g=True)]))
fx('llamas', S(.1), .5); fx('shimmer', al, .5); fx('whoosh', va, .5); fx('crayon', mas(ti, .7), .5); fx('impacto', os_, .5)

esc('2.2')
ve = S(0); gold = A('las llaman', 'why collectors', -.1); ja = A('Esta es', 'This one', -.1); se = A('está ahí abajo', "it's down", -.3); ps = A('lleva revisadas', 'has graded', -.3); u = A('Una se', 'One sold', -.1); pr = A('doscientos sesenta', 'two hundred')
ETG = T('Nº 7 · Gold Star japonesa (2006) · 052/068 · 1ª edición · Ilustración: Masakazu Fukuda', 'No. 7 · Japanese Gold Star (2006) · 052/068 · 1st Edition · Art: Masakazu Fukuda')
shot('tarjeta', C0, carta(G1, camara=[cam(S(.1), 38, 7, 3.3), cam(mas(gold, 2), 50, 50, 1)], circulos=[cir(S(1), 39, 5.9, 9, 7)],
    notas=[nota(gold, 'Gold Star', 'Gold Star', 'rojo', True), nota(A('una cada dos', 'one in every'), '1 cada 2 cajas de sobres', '1 in every 2 booster boxes'), nota(A('de media', 'on average'), '(de media, según Goldin)', '(on average, per Goldin)')]))
shot('ranking', ja, modo='rev7')
shot('detalles', se, {'items': [{'src': 'cartas/esquina-gs-jp1ed.jpg', 'ratio': ratio('esquina-gs-jp1ed.jpg'), 'foco': [30, 62], 'ancho': 1100, 's': se, 'es': '1ª edición', 'en': '1st Edition', 'circulo': {'x': 23.4, 'y': 69.5, 'w': 15, 'h': 25}}],
    'papeles': [pap(mas(se, 1), 'Negro sobre negro', 'Black on black', 1280, 330, color='rojo', tam=62), pap(mas(se, 1.4), '(foto aclarada)', '(photo brightened)', 1320, 460, tam=44)]})
shot('puntos', ps, {'grupos': [grupo(886, 82, ps, A('ochenta y dos', 'eighty-two'), T('PSA ha revisado 886', 'PSA has graded 886'), T('82 con un PSA 10', '82 are a PSA 10'), G1)]})
shot('tarjeta', u, carta(G1, brillo=True, etiqueta=ETG, notas=[nota(A('en noviembre', 'in November'), 'Goldin · nov. 2026', 'Goldin · Nov 2026')] + usd(pr, 'US$268.400', '$268,400', '≈ 254.000€')))
fx('shimmer', S(.9), .6); fx('whoosh', mas(ja, .5), .5); fx('crayon', mas(se, .3), .6); fx('crayon', A('ochenta y dos', 'eighty-two'), .5); fx('contador', mas(pr, -.3), .4)

# ---------------------------------------------------------------- 3 · Nº 6
esc('3.1')
mi = A('la misma carta', 'the same card', .3); fa = A('Solo que', 'Except', -.1); lo = A('Lo lógico', "You'd expect", -.1); oc = A('en octubre', 'in October', -.2); pr = A('trescientos', 'three hundred'); dd = A('Sesenta y un', "That's sixty-one")
shot('ranking', C0, modo='rev6')
shot('fila', mi, {'alto': 820, 'gap': 240, 'arriba': 90, 'items': [carta(G1, s=mi, pie=T('Nº 7', 'No. 7')), carta(GJ, s=mi, pie=T('Nº 6', 'No. 6'))]})
shot('detalles', fa, {'items': [{'src': f'cartas/esquina-{k}.jpg', 'ratio': ratio(f'esquina-{k}.jpg'), 'foco': [33, 50], 'ancho': 790, 's': fa, 'es': a, 'en': b, 'circulo': {'x': 23.4, 'y': y, 'w': 15, 'h': 25}} for k, a, b, y in (('gs-jp1ed', 'Con sello', 'Stamp', 69.5), ('gs-jp', 'Sin sello', 'No stamp', 70.5))],
    'papeles': [pap(lo, '¿Costará menos?', 'Worth less?', 960, 60, centro=True, color='rojo', tam=72)]})
shot('tarjeta', oc, carta(GJ, brillo=True, etiqueta=T('Nº 6 · Gold Star japonesa · sin sello de 1ª edición', 'No. 6 · Japanese Gold Star · no 1st Edition stamp'),
    notas=[nota(oc, 'Goldin · oct. 2026', 'Goldin · Oct 2026'), nota(A('noventa y una', 'ninety-one'), '91 pujas', '91 bids')] + usd(pr, 'US$329.400', '$329,400', '≈ 311.000€') + [nota(dd, '61.000 dólares más', '$61,000 more', 'verde', True)]))
fx('whoosh', S(.6), .5); fx('crayon', mas(fa, .3), .6); fx('redoble', mas(pr, -2), .4); fx('martillo', pr, .9)

esc('3.2')
no = A('Son dos', 'These are', -.1); re = A('en la número uno', 'at number one', -.2)
shot('puntos', C0, {'grupos': [grupo(886, 82, C0, S(.5), T('Con sello: 886', 'Stamped: 886'), T('82 dieces', '82 tens'), G1), grupo(660, 31, {'es': busca('es', 'seiscientas'), 'en': busca('en', 'only thirty-one') - .6}, A('treinta y una', 'thirty-one'), T('Sin sello: 660', 'Unstamped: 660'), T('31 dieces', '31 tens'), GJ)]})
shot('fila', no, {'alto': 700, 'gap': 240, 'arriba': 90, 'items': [carta(G1, s=no, pie=T('US$268.400 · ≈ 254.000€', '$268,400')), carta(GJ, s=no, pie=T('US$329.400 · ≈ 311.000€', '$329,400'))],
    'papeles': [pap(mas(no, .3), 'Dos subastas, no una regla', 'Two auctions, not a rule', 960, 950, centro=True, color='rojo', tam=64, fin=re), pap(re, 'Recuérdalo para la nº 1…', 'Remember this at No. 1…', 960, 950, centro=True, tam=64)]})
fx('tintineo', S(.5), .5); fx('tintineo', A('treinta y una', 'six hundred', .5), .6); fx('whoosh', no, .4)

# ---------------------------------------------------------------- 4 · Nº 5
esc('4.1')
i = S(2.3); ps = A('lleva revisadas', 'has graded', -.4)
shot('ranking', C0, modo='rev5')
shot('tarjeta', i, carta(GE, brillo=True, etiqueta=T('Nº 5 · EX Dragon Frontiers (2006) · 100/101 · Gold Star · Ilustración: Masakazu Fukuda', 'No. 5 · EX Dragon Frontiers (2006) · 100/101 · Gold Star · Art: Masakazu Fukuda'),
    notas=[nota(A('ahora en', 'now in'), 'Ahora en inglés', 'Now in English', 'rojo', True)]))
shot('puntos', ps, {'grupos': [grupo(5806, 98, ps, A('noventa y ocho', 'Ninety-eight'), T('PSA ha revisado 5.806', 'PSA has graded 5,806'), T('98 con un PSA 10', '98 are a PSA 10'), GE)],
    'pie': {'s': A('Ni dos', "That's fewer"), 'es': 'ni 2 de cada 100', 'en': 'fewer than 2 in 100'}})
fx('whoosh', S(.6), .5); fx('clic-funda', i, .8); fx('crayon', A('noventa y ocho', 'Ninety-eight'), .5)

esc('4.2')
y = eje(504000); a = [A('cien mil', 'a hundred'), A('trescientos ochenta', 'three hundred'), A('quinientos cuatro', 'five hundred'), A('cuatrocientos ocho', 'four hundred')]
co = A('Así que', 'So', -.1); fu = A('Con fuego', 'Fire', -.1)
shot('lineas', C0, {'titulo': T('Gold Star inglesa 100/101 · PSA 10', 'English Gold Star 100/101 · PSA 10'), 'carta': f'cartas/{GE}', 'cartaPos': {'left': 790, 'top': 515, 'alto': 385, 'giro': 4},
    'pts': [pl(a[0], 350, y(100000), 'feb. 2026', 'Feb 2026', 'US$100.000', '$100,000', '≈ 94.000€', dx=-100, tam=58), pl(a[1], 690, y(384000), 'sept. 2026', 'Sept 2026', 'US$384.000', '$384,000', '≈ 363.000€', dx=-130),
            pl(a[2], 1080, y(504000), '26 oct. · Fanatics · 44 pujas', 'Oct 26 · Fanatics · 44 bids', 'US$504.000', '$504,000', '≈ 476.000€', tam=104), pl(a[3], 1380, y(408000), '2 nov.', 'Nov 2', 'US$408.000', '$408,000', '≈ 385.000€', abajo=True, dx=90)]})
shot('tarjeta', co, carta(GE, camara=[cam(fu, 22, 22, 2.4)], notas=[nota(A('nada de', 'none of'), 'No es un consejo', "This isn't", g=True), nota(A('un consejo', 'investment advice'), 'de inversión', 'investment advice', g=True), nota(A('también se', 'it also'), '…y también se quema', '…and it also burns', 'rojo')]))
fx('crayon', a[0], .4); fx('tintineo', a[1], .5); fx('nota-sube', mas(a[2], -.8), .7); fx('martillo', a[2], .8); fx('nota-baja', a[3], .8); fx('llamas', fu, .5)

esc('4.3')
ca = A('Y las tres', 'And so', -.1); me = A('un me', 'a like')
shot('ranking', C0, modo='hasta5')
shot('siluetas', ca, {'s': [ca, mas(ca, .25), mas(ca, .5)]})
rot(me, ['Dale alas a este canal', 'Me gusta · Suscríbete'], ['Help this channel grow its wings', 'Like · Subscribe'], lado='der')
for j in range(3): fx('whoosh', mas(ca, .25 * j), .4)
fx('tintineo', me, .6); fx('tintineo', A('una suscripción', 'a subscribe'), .6)

# ---------------------------------------------------------------- 5 · Nº 4
esc('5.1')
i = mas(A('y este ya', 'and you', -.1), 0); ar = A('Mitsuhiro', 'Mitsuhiro'); es_ = A('Fíjate', 'Look', -.1)
shot('ranking', C0, modo='rev4')
shot('tarjeta', i, carta(JE, brillo=True, etiqueta=T('Nº 4 · Base Set japonés (1996) · con símbolo de rareza ★ · Ilustración: Mitsuhiro Arita', 'No. 4 · Japanese Base Set (1996) · with rarity symbol ★ · Art: Mitsuhiro Arita'),
    camara=[cam(es_, 93, 96, 4.6)], circulos=[cir(A('una estrella', "there's a"), 93.8, 96.3, 6.5, 4.2)],
    notas=[nota(ar, 'Dibujo: Mitsuhiro Arita', 'Art: Mitsuhiro Arita', 'verde'), nota(A('en Japón', 'in Japan'), 'Japón, 1996', 'Japan, 1996', g=True), nota(A('una estrella', "there's a"), 'Una estrella negra', 'A black star', 'rojo', True), nota(A('No lo es', "It isn't"), 'No es un adorno', "It's not decoration")]))
fx('whoosh', S(.6), .5); fx('shimmer', i, .4); fx('crayon', A('una estrella', "there's a"), .6)

esc('5.2')
BG = 'japonesa-bgs10bl-0016854421.jpg'
p1 = A('cuarenta mil', 'forty thousand'); pe = A('Pero', 'But', -.1); g = [A('diez en centrado', 'ten for centering'), A('en esquinas', 'for corners'), A('en bordes', 'for edges'), A('en superficie', 'for surface')]; se = A('Según', 'According', -.1); ag = A('En agosto', 'In August', -.1); p2 = A('quinientos dieciocho', 'five hundred')
shot('tarjeta', C0, carta(JE, brillo=True, notas=[nota(S(.2), 'Con un PSA 10', 'With a PSA 10', g=True), nota(A('en septiembre', 'in September'), 'sept. 2026', 'Sept 2026')] + usd(p1, 'US$40.800', '$40,800', '≈ 39.000€')))
shot('tarjeta', pe, carta(BG, pantalla=True, camara=[cam(C0, 52, 10, 3.6), cam(g[0], 52, 13.5, 5.2)],
    circulos=[cir(g[0], 34.5, 12.8, 21, 2.3), cir(g[1], 59, 13.0, 18, 2.3), cir(g[2], 34.5, 15.1, 21, 2.3), cir(g[3], 59, 15.1, 18, 2.3)],
    papeles=[pap(A('la etiqueta', 'Black Label'), 'Black Label de Beckett', "Beckett's Black Label", 960, 860, centro=True, color='rojo', tam=92)]))
shot('tarjeta', se, carta(BG, brillo=True, notas=[nota(A('mil setecientas', 'seventeen hundred'), 'Más de 1.780 revisadas', 'Over 1,780 graded'), nota(A('solo tres', 'just three'), 'Solo 3 la tenían', 'Just 3 had it', 'rojo', True), nota(mas(A('solo tres', 'just three'), .6), '(según Goldin)', '(per Goldin)')]))
shot('barras', ag, {'nitida': True, 'ha': 62, 'hb': 788, 'carta': f'cartas/{JE}', 'tituloA': ag, 'tituloB': ag,
    'a': {'s': mas(ag, 1), 'fecha': T('PSA 10 · sept. 2026', 'PSA 10 · Sept 2026'), 'precio': T('US$40.800', '$40,800'), 'nota': T('≈ 39.000€', '')},
    'b': {'s': mas(p2, -.6), 'fecha': T('Black Label · Goldin, ago. 2026', 'Black Label · Goldin, Aug 2026'), 'precio': T('US$518.500', '$518,500'), 'nota': T('≈ 490.000€', '')}})
fx('contador', mas(p1, -.2), .4); fx('whoosh', pe, .5)
for x in g: fx('tintineo', x, .6)
fx('nota-sube', mas(p2, -.5), .6); fx('impacto', mas(p2, .7), .9)

# ---------------------------------------------------------------- 6 · Nº 3
esc('6.1')
i = A('Salió en', 'It came', -.1); br = A('Hoy se', 'Today', -.1); ps = A('lleva gradeadas', 'has graded', -.4)
shot('ranking', C0, modo='rev3')
ETL = T('Nº 3 · Legendary Collection (2002) · reverse holo · Ilustración: Mitsuhiro Arita', 'No. 3 · Legendary Collection (2002) · reverse holo · Art: Mitsuhiro Arita')
shot('tarjeta', i, carta(LC, etiqueta=ETL, notas=[nota(A('en Legendary', 'in Legendary'), 'Legendary Collection', 'Legendary Collection', g=True), nota(A('se vendió', "didn't sell"), 'Se vendió mal', "Didn't sell well", 'rojo', True)]))
shot('tarjeta', br, carta(LC, brillo=True, etiqueta=ETL, camara=[cam(S(0), 50, 78, 2.4), cam(A('menos el', 'except the', -.6), 50, 33, 1.5)], notas=[nota(A('un estallido', 'a burst'), 'Un estallido de brillo', 'A burst of shine', 'rojo', True), nota(A('menos el', 'except the'), 'menos en el dibujo', 'except on the artwork'), nota(A('la versión', 'the reverse'), 'Reverse holo', 'Reverse holo', 'verde', True)]))
shot('puntos', ps, {'grupos': [grupo(4964, 86, ps, A('ochenta y seis', 'eighty-six'), T('PSA ha revisado 4.964', 'PSA has graded 4,964'), T('86 con un PSA 10', '86 are a PSA 10'), LC)]})
fx('whoosh', S(.6), .5); fx('nota-baja', A('se vendió', "didn't sell"), .5); fx('fuegos-artificiales', A('un estallido', 'a burst', -.3), .5); fx('shimmer', br, .5); fx('crayon', A('ochenta y seis', 'eighty-six'), .5)

esc('6.2')
y = eje(600000); a = [A('diez mil', 'ten thousand'), A('treinta y cuatro', 'thirty-four'), A('seiscientos mil', 'six hundred')]; ca = A('Casi sesenta', 'Almost sixty'); o3 = A('otras tres', 'three more'); mn = A('cuatrocientos sesenta', 'four hundred'); mx = A('quinientos setenta', 'five hundred')
shot('lineas', C0, {'titulo': T('Legendary Collection reverse · PSA 10', 'Legendary Collection reverse · PSA 10'), 'carta': f'cartas/{LC}', 'cartaPos': {'left': 120, 'top': 50, 'alto': 470, 'giro': -4},
    'pts': [pl(a[0], 230, y(10200), 'jun. 2022', 'Jun 2022', 'US$10.200', '$10,200', '≈ 9.600€', tam=62), pl(a[1], 690, y(34800), 'abr. 2025', 'Apr 2025', 'US$34.800', '$34,800', '≈ 33.000€', tam=62, dx=-120),
            pl(a[2], 1040, y(600000), '12 oct. 2026 · Fanatics', 'Oct 12, 2026 · Fanatics', 'US$600.000', '$600,000', '≈ 567.000€', tam=104, dx=-230),
            pl(o3, 1220, y(576000), '19 oct.', 'Oct 19', 'US$576.000', '$576,000', '≈ 544.000€', tam=62, dx=60), pl(mas(o3, .5), 1420, y(468000), '23 oct.', 'Oct 23', 'US$468.000', '$468,000', '≈ 442.000€', tam=62, abajo=True), pl(mas(o3, 1), 1620, y(500200), '7 dic. · Goldin', 'Dec 7 · Goldin', 'US$500.200', '$500,200', '≈ 473.000€', tam=62)],
    'papeles': [pap(ca, 'Casi ×60 en 4 años', 'Almost 60× in 4 years', 1080, 740, color='verde', tam=70)]})
fx('reloj', S(.1), .4); fx('crayon', a[0], .4); fx('tintineo', a[1], .4); fx('nota-sube', mas(a[2], -.9), .7); fx('impacto', a[2], .8); fx('martillo', a[2], .8)
for j in range(3): fx('tintineo', mas(o3, .5 * j), .4)

# ---------------------------------------------------------------- 7 · Nº 2
esc('7.1')
es_ = mas(A('Pues a la', 'Number two', -.1), 0); ll = A('Los coleccionistas', 'Collectors', -.1); re = A('lleva revisadas', 'has graded', -.3); al = A('Pero al', 'But when', -.1); mi = A('Mira debajo', 'Look right', -.1)
det = lambda src, s, es, en: {'src': f'cartas/{src}', 'ratio': ratio(src), 'foco': [88, 92], 'ancho': 2100, 's': s, 'es': es, 'en': en, 'circulo': {'x': 93.8, 'y': 96.3, 'w': 6.5, 'h': 4.2}}
shot('detalles', C0, {'items': [det(JE, C0, 'Nº 4 · con ★', 'No. 4 · with ★'), det(JS, es_, 'Nº 2 · sin ★', 'No. 2 · no ★')]})
shot('ranking', ll, modo='rev2x')
shot('fila', re, {'alto': 720, 'gap': 260, 'arriba': 90, 'items': [carta(JS, s=re, pie=T('Sin ★: 1.260 revisadas', 'No ★: 1,260 graded')), carta(JE, s=A('más de veinticuatro', 'more than', -.1), pie=T('Con ★: más de 24.000', 'With ★: over 24,000'))]})
yF = 57
shot('fila', al, {'alto': 900, 'gap': 180, 'arriba': 90, 'items': [carta(JE, s=al, circulos=[cir(mi, 50, yF, 76, 6)]), carta(JS, s=al, circulos=[cir(mas(mi, .3), 50, yF, 76, 6)])],
    'papeles': [pap(mi, 'Mira\naquí', 'Look\nhere', 960, 470, centro=True, color='rojo', tam=60)]})
fx('crayon', S(.4), .5); fx('crayon', mas(es_, .4), .5); fx('whoosh', mas(ll, .5), .5); fx('reloj', al, .5); fx('crayon', mi, .6)

esc('7.2')
o = A('En la otra', 'The other', -.1)
c1 = [A('Llama', 'Flame'), A('un metro setenta', 'one point'), A('noventa kilos', 'ninety and')]; c2 = [A('Superpoder', 'Superpower'), A('un metro cincuenta', 'one and'), A('setenta kilos', 'seventy and')]; un = A('Esos son', 'Those are', -.1); ma = A('Machoke', 'Machoke', -.1)
fr = lambda src, s, tt, xs, ws, ts, ns, c: {'src': f'cartas/{src}', 'ratio': ratio(src), 's': s, 'titulo': tt, 'circulos': [cir(t, x, 47, w, 62) for t, x, w in zip(ts, xs, ws)], 'notas': [nota(t, a, b, c) | {'x': x} for t, x, (a, b) in zip(ts, (20, 53, 82), ns)]}
shot('franjas', C0, {'items': [fr('franja-jp-estrella.jpg', C0, T('Nº 4 · con estrella', 'No. 4 · with the star'), (29.5, 51.7, 73.5), (26, 15, 22), c1, [('Pokémon Llama', 'Flame Pokémon'), ('1,7 m', '1.7 m'), ('90,5 kg', '90.5 kg')], 'verde'),
    fr('franja-jp-sin.jpg', o, T('Nº 2 · sin estrella', 'No. 2 · no star'), (29.5, 54, 75.5), (30, 16, 21), c2, [('Pokémon Superpoder', 'Superpower Pokémon'), ('1,5 m', '1.5 m'), ('70,5 kg', '70.5 kg')], 'rojo')],
    'papeles': [pap(A('ese es Charizard', "that's Charizard"), '✓ Charizard', '✓ Charizard', 1420, 90, color='verde', tam=64), pap(A('Ese no es', "That's not"), '¿Charizard?', 'Charizard?', 1420, 570, color='rojo', tam=64)]})
shot('tarjeta', un, carta('ref-base1-34.png', pantalla=True, tinte={'s': mas(ma, -.3), 'color': '#050102', 'fin': mas(ma, .25)}, camara=[cam(C0, 53, 20, 3.3)], papeles=[pap(mas(ma, .15), 'Machoke', 'Machoke', 960, 820, centro=True, color='rojo', tam=170)]))
for x in c1 + c2: fx('crayon', x, .5)
fx('reloj', un, .6); fx('impacto', ma, .9)

esc('7.3')
al = A('Los coleccionistas', 'Collectors', -.1); mis = A('Para nosotros', 'To us', -.1)
hh = A('la altura', 'the height'); qu = A('de quién', 'whose'); co = A('Cómo', 'How', -.1)
shot('tarjeta', C0, carta('ref-base1-34.png', camara=[cam(C0, 53, 37, 2.8), cam(mas(al, -.3), 50, 52, 1.25)], circulos=[cir(S(.7), 53.5, 37.3, 19, 7, fin=al), cir(hh, 50, 55.4, 76, 5)],
    notas=[nota(S(.7), 'El del cinturón', 'The belt guy', 'rojo', True), nota(hh, 'Machoke: 1,5 m · 70,5 kg', 'Machoke: 1.5 m · 70.5 kg'), nota(mas(hh, .5), "(en su carta: 4'11\" · 155 lbs)", "(on the card: 4'11\" · 155 lbs)")]))
shot('fila', co, {'alto': 760, 'gap': 260, 'arriba': 70, 'items': [carta(JS, s=co, pie=T('Su dibujo…', 'His artwork…')), carta('ref-base1-34.png', s=mas(co, .5), pie=T('…los datos de otro', "…someone else's stats"))],
    'papeles': [pap(mas(co, .6), '¿Cómo?', 'How?', 960, 380, centro=True, color='rojo', tam=90, fin=mis), pap(mis, 'Un\nmisterio', 'A\nmystery', 960, 340, centro=True, color='rojo', tam=78)]})
fx('golpe-suelo', S(.3), .6); fx('crayon', hh, .5); fx('tintineo', mis, .5); fx('whoosh', co, .4)

esc('7.4')
NR = 'norarity-psa10-24909560.jpg'
m = A('En marzo', 'In March', -.1); pr = A('un millón', 'one million'); ex = A('Esa tenía', 'That one', -.1); fi = A('la firma', "Arita's", -.3); ot = A('Otra sin', 'Another one', -.1); mi = A('poco más', 'just over')
shot('puntos', C0, {'grupos': [grupo(1260, 10, S(.2), A('solo diez', 'just ten'), T('PSA ha revisado 1.260', 'PSA has graded 1,260'), T('solo 10 con un PSA 10', 'just 10 are a PSA 10'), JS)]})
shot('tarjeta', m, carta(NR, brillo=True, camara=[cam(fi, 50, 70, 1.25)], circulos=[cir(mas(fi, .6), 50.5, 70.5, 82, 8)],
    notas=[nota(m, 'Goldin · mar. 2026', 'Goldin · Mar 2026')] + usd(pr, 'US$1.232.200', '$1,232,200', '≈ 1.164.000€') + [nota(mas(fi, .6), 'Firma de Arita, en la funda', "Arita's signature, on the case", 'verde')]))
shot('tarjeta', ot, carta(JS, brillo=True, camara=[cam(C0, 50, 30, 1.75)], notas=[nota(ot, 'Otra, sin firma', 'Another, unsigned', g=True), nota(mas(ot, .9), 'sept. 2025', 'Sept 2025')] + usd(mi, 'US$641.721', '$641,721', '≈ 606.000€')))
fx('crayon', A('solo diez', 'just ten'), .6); fx('clic-funda', m, .8); fx('martillo', pr, .9); fx('impacto', mas(pr, .3), .7); fx('crayon', mas(fi, .6), .5)

# ---------------------------------------------------------------- 8 · Nº 1
esc('8.1'); E[-1]['musica'] = 'epica'; E[-1]['epica_desde'] = 20
pv = A('Provoca', 'Known', -.1); es_ = A('Eso dice', "That's what", -.1)
shot('tarjeta', C0, carta(EXP, pantalla=True, camara=[cam(C0, 72, 38, 4.6), cam(S(.6), 46, 34, 3.15)], papeles=[pap(S(.2), '«Escupe un fuego tan caliente\nque funde las rocas…', '“Spits fire that is hot enough\nto melt boulders…', 960, 830, centro=True, tam=68)]))
shot('tarjeta', pv, carta(ED, pantalla=True, camara=[cam(C0, 50, 62, 3.2), cam(mas(pv, .1), 50, 90.5, 3.2)], circulos=[cir(mas(pv, 1), 49, 91, 88, 8)],
    papeles=[pap(mas(pv, .2), '…Provoca incendios forestales sin querer».', '…Known to unintentionally cause forest fires.”', 960, 90, centro=True, tam=64, fin=es_), pap(es_, 'La carta número uno', 'Card number one', 960, 90, centro=True, color='rojo', tam=92)]))
fx('lava', S(0), .5); fx('llamas', S(.3), .5); fx('whoosh', pv, .5); fx('crayon', mas(pv, 1), .5); fx('impacto', es_, .6)

esc('8.2')
iz = A('Está a', "It's on", -.1); sl = A('el sello', 'the first'); nl = A('La que no', 'The one without', -.1); si = A('La que lo', 'The one with', -.1)
shot('fila', C0, {'alto': 800, 'gap': 240, 'arriba': 140, 'items': [carta(SH, s=C0), carta(ED, s=C0)], 'etiqueta': T('Nº 1 · Base Set (1999) · 4/102 · 1ª edición · Ilustración: Mitsuhiro Arita', 'No. 1 · Base Set (1999) · 4/102 · 1st Edition · Art: Mitsuhiro Arita'),
    'papeles': [pap(A('Encontraste', 'Did you'), '¿La\nviste?', 'Found\nit?', 960, 400, centro=True, color='rojo', tam=76)]})
shot('detalles', iz, {'items': [{'src': f'cartas/{c}', 'ratio': ratio(c), 'foco': [14, 55], 'ancho': 2200, 's': iz, 'es': a, 'en': b, 'circulo': {'x': 10.3, 'y': 55.1, 'w': 9, 'h': 6.4}} for c, a, b in ((SH, 'Nada', 'Nothing'), (ED, 'Edition 1', 'Edition 1'))],
    'papeles': [pap(sl, 'El sello de 1ª edición', 'The 1st Edition stamp', 960, 50, centro=True, color='rojo', tam=76)]})
shot('fila', nl, {'alto': 740, 'gap': 260, 'arriba': 70, 'items': [carta(SH, s=nl, pie=T('Nº 8 · US$264.000 (≈ 249.000€)', 'No. 8 · $264,000')), carta(ED, s=si, pie=T('Nº 1', 'No. 1'))], 'tamPie': 52})
fx('whoosh', S(.1), .5); fx('crayon', mas(iz, .3), .6); fx('impacto', sl, .6); fx('impacto', si, .7)

esc('8.3')
o = A('En octubre', 'In October', .15); p = A('ciento cincuenta', 'a hundred'); mu = A('Meses después', 'Months later'); ml = A('según él', 'according to', -.1); en_ = A('Entonces', 'Back then', -.1)
y = eje(1000000)
shot('tarjeta', C0, carta(ED, brillo=True, alto=940))
shot('lineas', o, {'titulo': T('Charizard 1ª edición · PSA 10', '1st Edition Charizard · PSA 10'), 'carta': f'cartas/{ED}', 'cartaPos': {'left': 130, 'top': 60, 'alto': 500, 'giro': -4},
    'pts': [pl(p, 640, y(150000), 'oct. 2020 · Logan Paul la compra', 'Oct 2020 · Logan Paul buys it', 'US$150.000', '$150,000', '≈ 142.000€', tam=88, dx=-120), pl(ml, 1380, y(1000000), 'jun. 2021 · contra Mayweather', 'Jun 2021 · vs. Mayweather', 'US$1.000.000', '$1,000,000', '≈ 945.000€', tam=104, gris=True)],
    'papeles': [pap(mas(ml, .8), '«Vale un millón» (según él)', '“Worth a million” (he says)', 1000, 720, color='rojo', tam=54)]})
fx('campana-ring', A('en un ring', 'a boxing', -.1), .6); fx('crayon', p, .5); fx('campana-ring', mu, .5); fx('nota-sube', mas(ml, .2), .5)

esc('8.4'); E[-1]['musica'] = 'epica'; E[-1]['epica_desde'] = 0
a = [A('ciento noventa', 'a hundred'), A('doscientos sesenta', 'two hundred'), A('quinientos cuatro', 'five hundred'), A('novecientos noventa', 'nine hundred')]; ce = A('número de', 'certification', -.4); cu = A('Cuatro ventas', 'Four sales'); y = eje(990000)
shot('lineas', C0, {'titulo': T('Base Set, 1ª edición · PSA 10 · foto de otra copia', 'Base Set, 1st Edition · PSA 10 · photo of another copy'), 'carta': f'cartas/{ED}', 'cartaPos': {'left': 130, 'top': 50, 'alto': 460, 'giro': -4},
    'pts': [pl(a[0], 290, y(192000), 'ene. 2024', 'Jan 2024', 'US$192.000', '$192,000', '≈ 181.000€', tam=62), pl(a[1], 680, y(264000), 'jul. 2025', 'Jul 2025', 'US$264.000', '$264,000', '≈ 249.000€', tam=62), pl(a[2], 1060, y(504000), 'may. 2026', 'May 2026', 'US$504.000', '$504,000', '≈ 476.000€', tam=80, dx=-120), pl(a[3], 1450, y(990000), 'nov. 2026', 'Nov 2026', 'US$990.000', '$990,000', '≈ 935.000€', tam=108)],
    'papeles': [pap(ce, 'Certificado\n21501377', 'Cert\n21501377', 560, 90, tam=60), pap(cu, '4 ventas, el mismo cartón', '4 sales, same cardboard', 1040, 760, color='verde', tam=60)]})
for v_, x in zip((.5, .65, .8, 1), a): fx('martillo', x, v_)
fx('nota-sube', mas(a[3], -.9), .6)

esc('8.5'); E[-1]['musica'] = 'epica'
v3 = A('El veintitrés', 'On October', -.1); pr = A('un millón trescientos', 'one million', n=1); eu = A('Un millón trescientos mil', 'one million', .6); we = A('Hubo webs', 'Some websites', -.1); al = A('Y es la', "And it's the", -.1)
shot('tarjeta', C0, carta('base-1ed-psa10-21506649.jpg', brillo=True, alto=960, notas=[nota(v3, 'Fanatics · 23 oct. 2026', 'Fanatics · Oct 23, 2026'), nota(A('cuarenta y cuatro', 'forty-four'), '44 pujas', '44 bids'), nota(pr, 'US$1.380.000', '$1,380,000', 'rojo', True), nota(eu, '≈ 1.304.000€', '')]))
shot('tarjeta', we, carta(ED, camara=[cam(C0, 47, 30, 1.6)], notas=[nota(we, '¿Se pagó de verdad?', 'Was it ever paid for?'), nota(A('como vendida', 'as sold'), 'Consta como vendida', 'Still listed as sold', 'verde', True)]))
shot('ranking', al, modo='rev1')
fx('clic-funda', S(.2), .7); fx('redoble', mas(pr, -2.2), .6); fx('martillo', pr, 1.0); fx('impacto', mas(pr, .1), 1.0); fx('impacto', mas(al, .7), .7); fx('shimmer', mas(al, .9), .6)

esc('8.6')
g1 = A('ciento veintitrés', 'a hundred'); g2 = A('de la número dos', 'of number two'); en_ = A('Entonces', 'So', -.1); pq = A('porque esta', 'because this', -.1)
shot('puntos', C0, {'grupos': [grupo(123, 123, mas(g1, -.9), g1, T('Nº 1 · PSA 10', 'No. 1 · PSA 10'), T('123 copias', '123 copies'), ED), grupo(10, 10, mas(g2, -.5), mas(g2, .8), T('Nº 2 · PSA 10', 'No. 2 · PSA 10'), T('10 copias', '10 copies'), JS)]})
shot('tarjeta', en_, carta(ED, camara=[cam(pq, 40, 31, 2.3)], notas=[nota(en_, '¿Por qué vale más?', 'Why is it worth more?', g=True), nota(A('Te doy', "Here's my"), 'Mi opinión:', 'My take:'), nota(A('que soñaba', 'dreamed of'), 'es la que soñábamos', "it's the one we", 'rojo', True), nota(A('encontrar media', 'dreamed of', .4), 'con encontrar', 'dreamed of pulling', 'rojo', True)]))
fx('tintineo', g1, .5); fx('tintineo', mas(g2, .8), .6); fx('brasas', en_, 1.0)

# ---------------------------------------------------------------- 9 · En casa
esc('9.1')
ah = A('Ahí podría', 'There could', -.1); ni = A('No es una', "This isn't")
shot('ilu', C0, src='ilustraciones/desvan-cajas-sobres.jpg', mov='in', particulas=True)
shot('siluetas', ah, {'s': [ah, mas(ah, .25), mas(ah, .5)], 'papeles': [pap(mas(ah, .6), '3 cartas que podrías tener en casa', '3 cards you might have at home', 960, 60, centro=True, tam=72), pap(ni, 'No es una recomendación de inversión', 'Not investment advice', 960, 850, centro=True, color='rojo', tam=72)]})
fx('cajon', S(.2), .7)
for j in range(3): fx('whoosh', mas(ah, .25 * j), .4)

esc('9.2')
sy = A('Se reconoce', 'You can', -.1); sg = A('Sin graduar', 'Ungraded', -.1); pq = A('Por qué', 'Why', -.1); se = A('solo setenta', 'seventy copies'); mn = A('Menos que', "That's fewer"); un = A('Y una de', 'And one', -.1); pr = A('noventa y seis', 'ninety-six'); en_ = A('un dos', 'a two')
ET = T('1 · Base Set 2 (2000) · 4/130', '1 · Base Set 2 (2000) · 4/130')
shot('tarjeta', C0, carta(B2, etiqueta=ET, camara=[cam(sy, 88, 57.5, 3.8), cam(sg, 50, 50, 1)], circulos=[cir(mas(sy, .9), 90.8, 57.3, 12, 9)],
    notas=[nota(en_, 'Un 2 con una Poké Ball', 'A 2 with a Poké Ball', 'rojo'), nota(sg, 'Sin graduar', 'Ungraded', g=True), nota(A('doscientos cuarenta', 'two hundred'), '≈ US$241 (≈ 228€)', '~$241'), nota(mas(A('doscientos cuarenta', 'two hundred'), .5), 'dic. 2026', 'Dec 2026')]))
shot('puntos', pq, {'grupos': [grupo(70, 70, mas(se, -1), se, T('De 25.983 revisadas', 'Of 25,983 graded'), T('70 dieces', '70 tens'), B2), grupo(123, 123, mn, mas(mn, .4), T('Nº 1 del top', 'No. 1 on the list'), T('123 dieces', '123 tens'), ED)]})
shot('tarjeta', un, carta('baseset2-psa10-27122194.jpg', brillo=True, notas=[nota(A('veintiuno', 'December'), 'Fanatics · 21 dic. 2026', 'Fanatics · Dec 21, 2026')] + usd(pr, 'US$96.000', '$96,000', '≈ 91.000€')))
fx('pagina', S(.1), .6); fx('crayon', mas(sy, .9), .6); fx('crayon', se, .5); fx('crayon', mn, .4); fx('clic-funda', un, .8); fx('contador', mas(pr, -.2), .4)

esc('9.3')
EV, PR_ = 'evolutions-normal-tcgplayer.jpg', 'ref-xy12-11-PRERELEASE.png'
co = A('Para no', 'To tell', -.1); h1 = A('ciento cincuenta', 'a hundred'); h2 = A('ciento veinte', 'a hundred', n=1); h2['en'] = busca('en', 'a hundred', 2); sg = A('Sin graduar', 'Ungraded', -.1); cp = A('Con un', 'Six hundred', -.1); pr = A('nueve mil', 'nine thousand'); si = A('Y si la', 'And if', -.1); lg = A('el logo', 'the set', -.2); pe = A('la de prerelease', 'the prerelease')
ET = T('2 · Evolutions (2016) · 11/108', '2 · Evolutions (2016) · 11/108')
shot('tarjeta', C0, carta(EV, brillo=True, etiqueta=ET, notas=[nota(A('Evolutions', 'Evolutions'), 'Evolutions, 2016', 'Evolutions, 2016', g=True), nota(A('homenaje', 'an homage'), 'homenaje a la de 1999', 'an homage to the 1999 one')]))
shot('fila', co, {'alto': 780, 'gap': 240, 'arriba': 90, 'items': [carta(EV, s=co, pie=T('2016: 150 HP', '2016: 150 HP'), circulos=[cir(h1, 73, 9.5, 24, 7)]), carta(ED, s=co, pie=T('1999: 120 HP', '1999: 120 HP'), circulos=[cir(h2, 74, 9.3, 24, 7)])]})
shot('tarjeta', sg, carta(EV, etiqueta=ET, notas=[nota(sg, 'Sin graduar', 'Ungraded', g=True), nota(A('entre unos', 'somewhere between'), '≈ US$57-105 (≈ 54-99€)', '~$57-$105'), nota(A('unos cien', 'a hundred dollars'), 'según el estado', 'depending on condition')]))
shot('tarjeta', cp, carta(EV, brillo=True, etiqueta=ET, notas=[nota(A('seiscientas', 'Six hundred'), 'PSA 10: 600', 'PSA 10: 600', g=True), nota(A('cincuenta y cuatro', 'fifty-four'), 'de 54.682 revisadas', 'out of 54,682 graded'), nota(A('En diciembre', 'In December'), 'eBay · 23 dic. 2026', 'eBay · Dec 23, 2026')] + usd(pr, 'US$9.150', '$9,150', '≈ 8.600€')))
shot('tarjeta', si, carta(PR_, camara=[cam(lg, 62, 46, 2)], circulos=[cir(mas(lg, .9), 66.5, 48.8, 42, 10)], notas=[nota(lg, '¿Logo estampado?', 'Stamped logo?', g=True), nota(pe, 'Es la prerelease', "That's the prerelease", 'rojo', True), nota(A('suele costar', 'it usually'), 'suele costar más', 'usually costs more')]))
fx('pagina', S(.1), .6); fx('crayon', h1, .5); fx('crayon', h2, .5); fx('contador', mas(pr, -.2), .4); fx('crayon', mas(lg, .9), .6); fx('tintineo', pe, .5)

esc('9.4')
CZ = 'ref-sv3pt5-199.png'
c1, c2, c3 = A('Charmander miraba', 'Charmander was', -.1), A('Charmeleon se', 'Charmeleon was', -.1), A('y Charizard', 'and Charizard', -.1); i0 = A('el final', 'the end', -.1)
vu = A('por fin', 'finally', .1); sg = A('Sin graduar', 'Ungraded', -.1); pb = A('Que salió', 'Too many', -.1); ve = A('más de veintinueve', 'more than twenty-nine'); ra = A('Rara no', 'Rare no')
ET = T('3 · 151 (2023) · Charizard ex 199/165 · Ilustración: miki kudo', '3 · 151 (2023) · Charizard ex 199/165 · Art: miki kudo')
HU = lambda s, pie: {'ratio': 0.716, 'hueco': True, 's': s, 'pie': pie}
shot('fila', C0, {'alto': 740, 'gap': 70, 'arriba': 150, 'tamPie': 52, 'items': [carta('sv3pt5-168.png', s=S(.1)), carta('sv3pt5-169.png', s=S(.3)), HU(S(.5), None)], 'papeles': [pap(A('la debíamos', "we've owed"), 'Se la debíamos', 'We owed you this one', 960, 24, centro=True, color='rojo', tam=64)]})
shot('fila', c1, {'alto': 740, 'gap': 70, 'arriba': 150, 'tamPie': 52, 'items': [carta('sv3pt5-168.png', s=mas(c1, -.5), pie=T('Mira al cielo', 'Looks up')), carta('sv3pt5-169.png', s=c2, pie=T('Se asoma', 'Peers over')), carta(CZ, s=c3, pie=T('Vuela', 'Flies'))], 'papeles': [pap(c1, 'Una historia en 3 cartas', 'One story, three cards', 960, 24, centro=True, color='verde', tam=60)]})
shot('tarjeta', sg, carta(CZ, brillo=True, etiqueta=ET, camara=[cam(C0, 70, 32, 1.9), cam(mas(sg, .8), 50, 50, 1)], notas=[nota(A('doscientos cincuenta', 'two hundred'), 'Sin graduar ≈ US$255', 'Ungraded ~$255', 'rojo'), nota(mas(A('doscientos cincuenta', 'two hundred'), .4), '≈ 241€ · dic. 2026', 'Dec 2026'), nota(mas(A('doscientos cincuenta', 'two hundred'), 1.2), 'PSA 10 ≈ US$1.176', 'PSA 10 ~$1,176'), nota(mas(A('doscientos cincuenta', 'two hundred'), 1.5), '≈ 1.111€', '')]))
shot('tarjeta', pb, carta(CZ, notas=[nota(ve, '29.271 dieces', '29,271 tens', 'rojo', True), nota(mas(ve, 1), 'de 108.924 revisadas', 'out of 108,924 graded'), nota(A('más de una', 'more than one'), 'más de 1 de cada 4', 'more than 1 in 4'), nota(ra, 'Preciosa. No rara.', 'Gorgeous. Not rare.', 'verde', True)]))
fx('shimmer', i0, .5); fx('tintineo', c1, .4); fx('tintineo', c2, .5); fx('shimmer', c3, .6); fx('viento-montana', vu, .7); fx('nota-baja', ve, .5)

# ---------------------------------------------------------------- 10
esc('10.1')
sd = A('solo dos', 'just two', -.1); qp = A('Qué pasó', 'What happened', -.1); cc = A('Casi todos', 'Most of', -.1)
shot('ranking', C0, modo='full', luces=[{'n': n, 's': mas(sd, .12 * n)} for n in (1, 2, 3, 4)] + [{'n': n, 's': mas(sd, .5 + .12 * n), 'color': '200,20,30'} for n in (5, 6, 7)])
shot('fila', qp, {'alto': 760, 'gap': 90, 'arriba': 230, 'items': [carta(B2, s=qp), carta(EV, s=mas(qp, .15)), carta(CZ, s=mas(qp, .3))], 'papeles': [pap(qp, '¿Qué pasó con la tuya?', 'What happened to yours?', 960, 50, centro=True, color='rojo', tam=104)]})
fx('tintineo', mas(sd, .2), .5); fx('tintineo', mas(sd, 1), .5); fx('whoosh', qp, .4)

esc('10.2')
sq = A('El siguiente', 'Squirtle', -.1); po = A('Por cuánto', 'How much', -.1); ap = A('Apunta', 'Write', -.1)
SQ = 'ref-base1-63.png'
shot('tarjeta', C0, carta(SQ, pantalla=True, tinte={'s': A('toca llamar', 'time to', -.2), 'color': 'radial-gradient(circle at 50% 70%, #ff6a00 0%, #7a1500 45%, #120302 100%)', 'fin': A('bomberos', 'firefighters', .3)}, camara=[cam(C0, 20, 17, 4.6), cam(sq, 50, 24, 3.15)]), tema='agua')
shot('tarjeta', po, carta(SQ, brillo=True, notas=[nota(po, '¿Por cuánto?', 'How much?', 'rojo', True), nota(A('la carta más', 'the little'), 'la Squirtle más cara', "Squirtle's top card"), nota(ap, 'Apunta tu cifra', 'Write down your guess', 'verde', True)]), tema='agua')
shot('ranking', A('y en el', "and we'll", -.5), modo='next', tema='agua')
fx('brasas', S(0), 1.0); fx('gota-brasa', A('toca llamar', 'time to', -.2), 1.0); fx('shimmer', sq, .5); fx('whoosh', po, .4)

for e in E:
    for k in ('es', 'en'):
        t = [s['ini'][k] for s in e['shots']]
        assert t == sorted(t) and t[0] == 0, (e['id'], k, t)
        t.append(D[k][e['id']] + .45)
        for x, y in zip(t, t[1:]):
            if y - x < 1.6: print('plano corto', e['id'], k, round(y - x, 2))
            if y - x > 15: print('plano largo', e['id'], k, round(y - x, 1))
plan = {'video': '006-charizard', 'fps': 30, 'padding': 0.45, 'tema': 'lava', 'ranking': '006',
        'notas': 'Tiempos anclados a las palabras de la voz (audio/palabras.json). Componentes en remotion/src/sincro.tsx.', 'escenas': E}
json.dump(plan, open(f'{V}/montaje/plan.json', 'w'), ensure_ascii=False, indent=1)
print(len(E), 'escenas,', sum(len(e['shots']) for e in E), 'planos')
