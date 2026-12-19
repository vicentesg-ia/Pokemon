import json
def sfx(src,at,vol,rel=False):
    d={"src":f"sfx/{src}.mp3","at":at,"vol":vol}
    if rel: d["relativo"]=True
    return d
def rev(n): return {"tipo":"ranking","modo":f"rev{n}","dur":3.2}
def et(es,en): return {"es":es,"en":en}
def nota(t,es,en,**k): d={"t":t,"es":es,"en":en}; d.update(k); return d
E=[]
def esc(id,musica,shots,sf=None,rotulo=None):
    e={"id":id,"musica":musica,"shots":shots}
    if sf: e["sfx"]=sf
    if rotulo: e["rotulo"]=rotulo
    E.append(e)

esc("1.1","epica",[{"tipo":"ranking","modo":"intro"}],
    [sfx("crayon",0.3,0.5),sfx("crayon",1.2,0.4),sfx("shimmer",0.18,0.4,True),sfx("chispazo",0.8,0.7,True)])
esc("1.2","ambiental",[{"tipo":"ilu","src":"ilustraciones/1.2-reuso-003-7.2.jpg","mov":"in","particulas":True}],
    [sfx("chispazo",0.4,0.7),sfx("lluvia",0.0,0.35)],
    {"tipo":"dato","at":1.0,"es":["Ventas consultadas el 18-12-2026"],"en":["Sales checked Dec. 18, 2026"]})
esc("2.1","ambiental",[rev(7),{"tipo":"zoomcarta","src":"cartas/ex3-98.png","foco":[90,95],"zoom":3.4,"zoom_at":[0.15,0.4],
    "etiqueta":et("Nº 7 · EX Dragon (2003) · Ilustración: Mitsuhiro Arita","No. 7 · EX Dragon (2003) · Art: Mitsuhiro Arita"),
    "notas":[nota(0.12,"98 de 97","98 out of 97",grande=True,color="rojo"),nota(0.35,"Rara secreta","Secret rare",grande=True),nota(0.6,"Ilustración: Mitsuhiro Arita","Art: Mitsuhiro Arita")]}],
    [sfx("whoosh",0.5,0.5),sfx("shimmer",3.3,0.5)])
esc("2.2","ambiental",[{"tipo":"grafico","grafico":"funda004"}],
    [sfx("clic-funda",0.44,0.9,True),sfx("crayon",0.03,0.4,True),sfx("crayon",0.68,0.4,True)])
esc("3.1","ambiental",[rev(6),{"tipo":"zoomcarta","src":"cartas/base1-46.png","foco":[50,94],"zoom":2.3,"zoom_at":[0.3,0.55],
    "etiqueta":et("Nº 6 · Set Base 1ª edición (1999)","No. 6 · Base Set 1st Edition (1999)"),
    "notas":[nota(0.1,"El primer set fuera de Japón","The first set outside Japan"),nota(0.42,"«Dicen que cuando llueve, sale vapor de la punta de su cola»","“If it gets caught in the rain, steam is said to spout from the tip of its tail”",grande=True)]}],
    [sfx("whoosh",0.5,0.5),sfx("lluvia",0.4,0.35,True),sfx("pagina",0.42,0.6,True)])
esc("3.2","ambiental",[{"tipo":"grafico","grafico":"sello004"}],
    [sfx("crayon",0.05,0.5,True),sfx("crayon",0.3,0.4,True)])
esc("4.1","ambiental",[rev(5),{"tipo":"ilu","src":"ilustraciones/4.1.jpg","mov":"in","peso":1},
    {"tipo":"zoomcarta","src":"cartas/svp44-pc-psa10-109148770.jpg","peso":1.2,
    "etiqueta":et("Nº 5 · Promo 044 · Llamas Obsidianas (2023) · sello Pokémon Center","No. 5 · Promo 044 · Obsidian Flames (2023) · Pokémon Center stamp"),
    "notas":[nota(0.1,"Venía de regalo en la caja del Pokémon Center","It came free in the Pokémon Center box")]}],
    [sfx("whoosh",0.5,0.5),sfx("cajon",3.4,0.4),sfx("shimmer",0.6,0.5,True)])
esc("4.2","ambiental",[{"tipo":"grafico","grafico":"regalo004"}],
    [sfx("balanza",0.12,0.6,True),sfx("tintineo",0.32,0.5,True)])
esc("4.3","ambiental",[{"tipo":"ranking","modo":"hasta5","peso":0.45},{"tipo":"ilu","src":"ilustraciones/4.1.jpg","mov":"out","peso":0.55}],None,
    {"tipo":"dato","at":0.5,"relativo":True,"es":["Me gusta · Suscríbete"],"en":["Like · Subscribe"]})
esc("5.1","ambiental",[rev(4),{"tipo":"zoomcarta","src":"cartas/038-bgs10bl-0020387930.jpg","brillo":True,
    "etiqueta":et("Nº 4 · Promo 038 · 30 aniversario (2026) · Beckett 10 «Black Label»","No. 4 · Promo 038 · 30th Anniversary (2026) · Beckett 10 Black Label"),
    "notas":[nota(0.2,"Sin graduar: ≈18-40€","Ungraded: $20-$45"),nota(0.45,"Beckett 10 «Black Label»","Beckett 10 Black Label",grande=True),nota(0.7,"≈2.500 revisadas · solo 69","~2,500 graded · only 69",color="rojo",grande=True)]}],
    [sfx("whoosh",0.5,0.5),sfx("shimmer",3.4,0.5)])
esc("5.2","ambiental",[{"tipo":"linea","grafico":"linea038"}],
    [sfx("nota-baja",0.3,0.6,True),sfx("balanza",0.66,0.5,True)],
    {"tipo":"dato","at":0.62,"relativo":True,"es":["No es un consejo de inversión"],"en":["Not investment advice"]})
esc("6.1","ambiental",[{"tipo":"ilu","src":"ilustraciones/6.1.jpg","mov":"in","peso":0.7},
    {"tipo":"zoomcarta","src":"cartas/sv3pt5-168.png","foco":[12,90],"zoom":2.8,"zoom_at":[0.35,0.65],"peso":1.3,
    "etiqueta":et("151 (2023) · 168/165 · Ilustración: miki kudo","151 (2023) · 168/165 · Art: miki kudo"),
    "notas":[nota(0.1,"Ilustración rara","Illustration Rare",grande=True),nota(0.38,"168/165","168/165",grande=True,color="rojo"),nota(0.75,"Sin graduar ≈76€","Ungraded ~$85",grande=True)]}],
    [sfx("cajon",0.3,0.6),sfx("shimmer",0.36,0.5,True)])
esc("6.2","ambiental",[{"tipo":"grafico","grafico":"cuadricula004a"}],
    [sfx("crayon",0.3,0.5,True),sfx("crayon",0.4,0.4,True)])
esc("6.3","ambiental",[{"tipo":"zoomcarta","src":"cartas/lc70-reverse-psa10-26261188.jpg","brillo":True,
    "etiqueta":et("Legendary Collection (2002) · reverse holo","Legendary Collection (2002) · reverse holo"),
    "notas":[nota(0.15,"Brillo de «fuegos artificiales»","The “fireworks” shine",grande=True),nota(0.35,"Sin graduar ≈590€","Ungraded ~$662",grande=True),nota(0.6,"Mismo dibujo que la nº 6","Same art as No. 6"),nota(0.78,"Con un 10: la nº 2","Graded 10: No. 2",color="rojo",grande=True)]}],
    [sfx("shimmer",0.5,0.6),sfx("shimmer",0.5,0.4,True)])
esc("6.4","ambiental",[{"tipo":"grafico","grafico":"sellos004"}],
    [sfx("crayon",0.2,0.5,True),sfx("crayon",0.42,0.5,True),sfx("crayon",0.64,0.5,True)])
esc("7.1","ambiental",[rev(3),{"tipo":"ilu","src":"ilustraciones/7.1.jpg","mov":"in","dur":4.5},
    {"tipo":"zoomcarta","src":"cartas/topsun-psa10-116387548-frente.jpg","dorso":"cartas/topsun-psa10-116387548-dorso.jpg","dorso_at":0.23,"dorso_fin":0.42,
    "etiqueta":et("Nº 3 · Topsun (Japón, 1997) · reverso azul","No. 3 · Topsun (Japan, 1997) · blue back"),
    "notas":[nota(0.02,"Venía con chicles","It came with gum",grande=True),nota(0.24,"Por detrás, cartón azul","Blue cardboard back"),nota(0.5,"PSA: 278 revisadas","PSA: 278 graded"),nota(0.72,"solo 13 con un 10","only 13 got a 10",grande=True,color="rojo")]}],
    [sfx("whoosh",0.5,0.5),sfx("envoltorio",3.6,0.6)])
esc("7.2","ambiental",[{"tipo":"linea","grafico":"lineaTopsun"}],
    [sfx("tintineo",0.25,0.6,True),sfx("nota-baja",0.45,0.6,True)])
esc("7.3","ambiental",[{"tipo":"ranking","modo":"hasta3"}],
    [sfx("lluvia",0.75,0.3,True)])
esc("8.1","ambiental",[{"tipo":"clip","src":"clips/8.1-C1.mp4","desde":1.0,"vel":0.75}],
    [sfx("lluvia",0.0,0.8),sfx("siseo-vapor",3.0,0.6),sfx("siseo-vapor",10.0,0.5)])
esc("8.2","ambiental",[{"tipo":"clip","src":"clips/8.1-C1.mp4","desde":11.5,"vel":0.8,"dur":4.0},
    {"tipo":"zoomcarta","src":"cartas/lc70-reverse-psa10-26261188.jpg","brillo":True,
    "etiqueta":et("Legendary Collection (2002) · mismo dibujo y mismo texto que el Set Base","Legendary Collection (2002) · same art and text as Base Set"),
    "notas":[nota(0.25,"El vapor bajo la lluvia","Steam in the rain",grande=True),nota(0.6,"…con brillo de fuegos artificiales","…with the fireworks shine",color="rojo")]}],
    [sfx("lluvia",0.0,0.5),sfx("shimmer",4.2,0.6)])
esc("8.3","ambiental",[{"tipo":"grafico","grafico":"cuadricula004b"}],
    [sfx("crayon",0.0,0.4),sfx("tintineo",0.35,0.5,True),sfx("tintineo",0.41,0.5,True),sfx("tintineo",0.47,0.5,True),sfx("tintineo",0.53,0.5,True),sfx("tintineo",0.59,0.5,True),sfx("tintineo",0.65,0.5,True)])
esc("8.4","epica",[{"tipo":"linea","grafico":"lineaLC1"}],
    [sfx("martillo",0.6,0.8,True),sfx("martillo",0.64,0.8,True)])
esc("8.5","ambiental",[{"tipo":"linea","grafico":"lineaLC2"}],
    [sfx("nota-baja",0.2,0.6,True)])
esc("9.1","ambiental",[{"tipo":"clip","src":"clips/9.1-C2.mp4","desde":0.0,"vel":0.85}],
    [sfx("lava",0.0,0.7),sfx("lava",5.0,0.6),sfx("llamas",0.45,0.8,True),sfx("camara",-1.0,0.8)],
    {"tipo":"dato","at":1.5,"es":["Pokémon Snap · Nintendo 64 · 1999"],"en":["Pokémon Snap · Nintendo 64 · 1999"]})
esc("9.2","epica",[{"tipo":"blanco","dur":0.5},{"tipo":"zoomcarta","src":"cartas/alt-snap-psa6-cert178180805.png","foco":[45,45],"zoom":1.5,"zoom_at":[0.35,0.7],
    "etiqueta":et("Nº 1 · Snap Charmander · Japón, 1999 · «Snap Best Photo Grand Prize»","No. 1 · Snap Charmander · Japan, 1999 · “Snap Best Photo Grand Prize”"),
    "notas":[nota(0.08,"Concurso de fotos de Pokémon Snap","Pokémon Snap photo contest",grande=True),nota(0.3,"Unas 15 copias por ganador (¿o 20?)","About 15 copies per winner (or 20?)"),nota(0.62,"Es una foto del juego, no un dibujo","It's a game photo, not a drawing",color="rojo")]}],
    [sfx("shimmer",0.6,0.6)])
esc("9.3","epica",[{"tipo":"linea","grafico":"lineaSnap1"}],
    [sfx("martillo",0.15,0.6,True),sfx("martillo",0.6,0.8,True)])
esc("9.4","epica",[{"tipo":"linea","grafico":"lineaSnap2","peso":2.2},{"tipo":"ranking","modo":"rev1","peso":1}],
    [sfx("redoble",0.0,0.7),sfx("martillo",0.42,1.0,True),sfx("impacto",0.43,0.8,True),sfx("shimmer",0.72,0.6,True)])
esc("9.5","ambiental",[{"tipo":"grafico","grafico":"fundas004"}],
    [sfx("crayon",0.1,0.5,True),sfx("crayon",0.3,0.4,True)])
esc("9.6","ambiental",[{"tipo":"grafico","grafico":"valor004"}],
    [sfx("crayon",0.03,0.5,True),sfx("balanza",0.1,0.5,True)])
esc("10.1","ambiental",[{"tipo":"ranking","modo":"full"}],
    [sfx("crayon",0.3,0.4)])
esc("10.2","ambiental",[{"tipo":"ranking","modo":"next"}],
    [sfx("whoosh",0.05,0.5,True),sfx("chispazo",0.6,0.7,True),sfx("crayon",0.63,0.5,True)])
from PIL import Image
for e in E:
  for sh in e['shots']:
    if sh['tipo']=='zoomcarta':
      w,h=Image.open('/home/user/Pokemon/videos/004-charmander/'+sh['src']).size; sh['ratio']=round(w/h,3)
plan={"video":"004-charmander","fps":30,"padding":0.45,"tema":"fuego","ranking":"004",
 "notas":"Plan de montaje del primer vídeo con formato de ranking (19-12-2026). Tabla, líneas y gráficos en remotion/src/ranking.tsx.","escenas":E}
json.dump(plan,open('/home/user/Pokemon/videos/004-charmander/montaje/plan.json','w'),ensure_ascii=False,indent=1)
print(len(E))
