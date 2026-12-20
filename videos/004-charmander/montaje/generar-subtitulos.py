"""Texto de pantalla de los subtítulos de #004 (cifras en dígitos) a partir del guion, que está escrito como se lee."""
import json, re, os
D = os.path.dirname(os.path.abspath(__file__))
g = open(os.path.join(D, '..', 'guion.md'), encoding='utf-8').read()
T = {sid: {l: re.search(rf'^\*\*{l.upper()}:\*\* (.*)$', c, re.M).group(1) for l in ('es', 'en')}
     for sid, c in re.findall(r'^### (\d+\.\d+) · .+?\n(.*?)(?=^### |^## |\Z)', g, re.M | re.S)}
ES = [
 ('mil novecientos noventa y seis', '1996'), ('dos mil seis', '2006'),
 ('unos trece mil cuatrocientos euros', 'unos 13.400€'), ('mil ciento treinta y una', '1.131'), ('solo sesenta tienen', 'solo 60 tienen'), ('cuarenta y una pujas', '41 pujas'),
 ('unos trece mil novecientos', 'unos 13.900€'), ('trescientas noventa y seis', '396'), ('solo veintiocho', 'solo 28'),
 ('el veintitrés de octubre', 'el 23 de octubre'), ('unos treinta y tres mil doscientos euros', 'unos 33.200€'), ('cuarenta y seis pujas', '46 pujas'),
 ('el quince de octubre', 'el 15 de octubre'), ('unos treinta y siete mil doscientos euros', 'unos 37.200€'),
 ('dieciocho cartas', '18 cartas'), ('unos mil trescientos sesenta euros', 'unos 1.360€'), ('unos seis mil doscientos cincuenta euros', 'unos 6.250€'), ('sesenta y cinco pujas', '65 pujas'),
 ('cincuenta y dos mil ochocientos dólares, unos cuarenta y siete mil cien euros', '52.800$, unos 47.100€'), ('sesenta y una pujas', '61 pujas'),
 ('Pe ese a', 'PSA'), ('pe ese a', 'PSA'),
 ('mil novecientos noventa y nueve', '1999'), ('mil novecientos noventa y siete', '1997'),
 ('dos mil veintiséis', '2026'), ('dos mil veintitrés', '2023'), ('dos mil veinticinco', '2025'), ('dos mil tres', '2003'), ('dos mil dos', '2002'),
 ('casi seiscientos euros', 'casi 600€'),
 ('noventa y ocho de noventa y siete', '98 de 97'),
 ('entre unos dieciocho y cuarenta euros', 'entre unos 18 y 40€'),
 ('unas dos mil quinientas', 'unas 2.500'),
 ('sesenta y nueve mil seiscientos', '69.600€'), ('sesenta y nueve por ciento', '69%'), ('solo sesenta y nueve', 'solo 69'),
 ('ciento sesenta y ocho de ciento sesenta y cinco', '168/165'), ('setenta y seis euros', '76€'),
 ('quinientos noventa euros', '590€'),
 ('doscientas setenta y ocho', '278'), ('Con un diez, trece.', 'Con un 10, 13.'),
 ('Nintendo sesenta y cuatro', 'Nintendo 64'), ('Unas quince copias', 'Unas 15 copias'), ('dicen veinte', 'dicen 20'),
 ('doscientos noventa euros', '290€'), ('entre unos cuatrocientos ochenta y unos quinientos ochenta', 'entre unos 480 y unos 580€'),
 ('del uno al diez', 'del 1 al 10'), ('unas mil cuatrocientas', 'unas 1.400'), ('ciento veinte', '120'),
 ('menos de tres euros', 'menos de 3€'), ('unos cuatro mil setecientos euros', 'unos 4.700€'),
 ('entre unos tres mil setecientos y cuatro mil trescientos', 'entre unos 3.700 y 4.300€'), ('casi mil copias', 'casi 1.000 copias'),
 ('unos cuarenta y tres euros', 'unos 43€'), ('unos sesenta.', 'unos 60€.'), ('ocho copias', '8 copias'),
 ('entre unos cinco mil cuatrocientos y cinco mil ochocientos euros', 'entre unos 5.400 y 5.800€'), ('casi setecientas', 'casi 700'),
 ('unos seis mil ochocientos euros', 'unos 6.800€'), ('sesenta y tres pujas', '63 pujas'),
 ('unos tres mil cien euros', 'unos 3.100€'), ('unos tres mil cien', 'unos 3.100€'), ('unos dos mil cien', 'unos 2.100€'),
 ('entre unos cuatrocientos sesenta y cinco y quinientos noventa euros', 'entre unos 465 y 590€'), ('más de nueve mil copias', 'más de 9.000 copias'),
 ('unos veinte mil', 'unos 20.000€'), ('unos diez mil cuatrocientos', 'unos 10.400€'), ('unos seis mil cien', 'unos 6.100€'),
 ('unas mil ochocientas', 'unas 1.800'), ('treinta y seis', '36'),
 ('unos diecinueve mil ochocientos euros', 'unos 19.800€'), ('unos treinta y dos mil cien', 'unos 32.100€'),
 ('el veintiuno de septiembre', 'el 21 de septiembre'),
 ('Doscientos dieciséis mil dólares cada una, unos ciento noventa y tres mil euros', '216.000$ cada una, unos 193.000€'),
 ('unos ochenta y cinco mil setecientos euros', 'unos 85.700€'), ('unos setenta y cinco mil', 'unos 75.000€'),
 ('setenta y nueve mil trescientos dólares, unos setenta mil ochocientos euros', '79.300$, unos 70.800€'),
 ('seiscientos cuarenta mil quinientos dólares, unos quinientos setenta y dos mil euros', '640.500$, unos 572.000€'),
 ('El diecinueve de noviembre', 'El 19 de noviembre'), ('cincuenta y ocho pujas', '58 pujas'),
 ('un millón quinientos cuarenta y cinco mil dólares', '1.545.000$'), ('un millón trescientos ochenta mil euros', '1.380.000€'),
 ('unos quinientos setenta y dos mil euros', 'unos 572.000€'), ('unos ciento setenta mil euros', 'unos 170.000€'),
 ('unos dos millones trescientos mil euros', 'unos 2.300.000€'),
 ('un diez', 'un 10'), ('Un diez', 'Un 10'), ('ese diez', 'ese 10'), ('del ocho', 'del 8'),
 ('un siete', 'un 7'), ('un ocho', 'un 8'), ('un seis', 'un 6'), ('un nueve', 'un 9'),
]
EN = [
 ('about fifteen thousand dollars', 'about $15,000'), ('one thousand one hundred thirty-one', '1,131'), ('only sixty got', 'only 60 got'),
 ('fifteen thousand nineteen dollars', '$15,019'), ('forty-one bids', '41 bids'), ('three thousand four hundred fifty dollars', '$3,450'),
 ('fifteen thousand six hundred', '$15,600'), ('three hundred ninety-six', '396'), ('only twenty-eight', 'only 28'),
 ('thirty-seven thousand two hundred dollars', '$37,200'), ('forty-six bids', '46 bids'), ('forty-one thousand seven hundred dollars', '$41,700'),
 ('eighteen-card', '18-card'), ('one thousand five hundred twenty-five dollars', '$1,525'), ('for seven thousand dollars', 'for $7,000'), ('sixty-five bids', '65 bids'),
 ('fifty-two thousand eight hundred dollars', '$52,800'), ('sixty-one bids', '61 bids'),
 ('about six hundred fifty dollars', 'about $650'), ('over one and a half million dollars', 'over $1.5 million'),
 ('ninety-eight out of ninety-seven', '98 out of 97'), ('one sixty-eight out of one sixty-five', '168/165'),
 ('about eighty-five dollars', 'about $85'), ('six hundred sixty-two dollars', '$662'),
 ('two hundred seventy-eight', '278'), ('With a ten: thirteen.', 'With a 10: 13.'),
 ('between twenty and forty-five dollars', 'between $20 and $45'), ('twenty-five hundred', '2,500'), ('only sixty-nine', 'only 69'),
 ('about three hundred twenty-seven dollars', 'about $327'), ('between five hundred forty and six hundred forty-five', 'between $540 and $645'),
 ('from one to ten', 'from 1 to 10'), ('about fourteen hundred', 'about 1,400'), ('a hundred and twenty', '120'),
 ('about three dollars', 'about $3'), ('five thousand two hundred fifty-five dollars', '$5,255'),
 ('between four thousand one hundred and four thousand eight hundred', 'between $4,100 and $4,800'), ('almost a thousand', 'almost 1,000'),
 ('about forty-eight dollars', 'about $48'), ('about seventy', 'about $70'), ('eight copies', '8 copies'),
 ('between six thousand one hundred and six thousand five hundred dollars', 'between $6,100 and $6,500'), ('almost seven hundred', 'almost 700'),
 ('seven thousand six hundred thirty-two dollars', '$7,632'), ('sixty-three bids', '63 bids'),
 ('three thousand five hundred', '$3,500'), ('two thousand three hundred seventy-two', '$2,372'), ('Sixty-nine percent', '69%'),
 ('between five hundred twenty and six hundred sixty dollars', 'between $520 and $660'), ('more than nine thousand', 'more than 9,000'),
 ('three thousand four hundred eighty dollars', '$3,480'), ('twenty-two thousand five hundred', '$22,500'),
 ('eleven thousand seven hundred', '$11,700'), ('six thousand seven hundred ninety-four', '$6,794'),
 ('roughly eighteen hundred', 'roughly 1,800'), ('thirty-six', '36'),
 ('twenty-two thousand two hundred dollars', '$22,200'), ('thirty-six thousand', '$36,000'),
 ('Two hundred sixteen thousand dollars each', '$216,000 each'),
 ('ninety-six thousand', '$96,000'), ('eighty-four thousand', '$84,000'), ('seventy-eight thousand', '$78,000'),
 ('seventy-nine thousand three hundred dollars', '$79,300'), ('six hundred forty thousand five hundred dollars', '$640,500'),
 ('fifty-eight bids', '58 bids'), ('one million five hundred forty-five thousand dollars', '$1,545,000'),
 ('the six-hundred-forty-thousand-dollar one', 'the $640,000 one'),
 ('one hundred ninety thousand dollars', '$190,000'), ('around two point five seven million dollars', 'around $2.57 million'),
 ('graded nine', 'graded 9'), ('graded ten', 'graded 10'), ('About fifteen copies', 'About 15 copies'), ('say twenty', 'say 20'), ('a perfect ten', 'a perfect 10'), ('a ten', 'a 10'), ('A ten', 'A 10'), ('that ten', 'that 10'),
]
for lang, reglas in (('es', ES), ('en', EN)):
    out = {}
    for sid, t in T.items():
        s = t[lang]
        for a, b in sorted(reglas, key=lambda r: -len(r[0])):
            s = s.replace(a, b)
        out[sid] = s
    json.dump(out, open(os.path.join(D, f'subtitulos-{lang}.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
