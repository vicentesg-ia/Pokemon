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
    [sfx("crayon",0.3,0.5),sfx("crayon",1.2,0.4),sfx("shimmer",0.18,0.4,True),sfx("chispazo",0.8,0.7,True)],
    {"tipo":"dato","at":0.04,"relativo":True,"es":["Solo cartas del juego oficial (TCG)"],"en":["Official card game (TCG) only"]})
esc("1.2","ambiental",[{"tipo":"ilu","src":"ilustraciones/1.2-reuso-003-7.2.jpg","mov":"in","particulas":True}],
    [sfx("chispazo",0.4,0.7),sfx("lluvia",0.0,0.35)],
    {"tipo":"dato","at":1.0,"es":["Ventas consultadas el 20-12-2026"],"en":["Sales checked Dec. 20, 2026"]})
esc("2.1","ambiental",[rev(7),{"tipo":"zoomcarta","src":"cartas/norarity-psa10-28737365-frente.jpg","foco":[88,93],"zoom":3.0,"zoom_at":[0.35,0.55],
    "etiqueta":et("Nº 7 · Set Base japonés (1996) · sin símbolo de rareza","No. 7 · Japanese Base Set (1996) · No Rarity"),
    "notas":[nota(0.08,"Primer set de Japón","Japan's first set",grande=True),nota(0.22,"Ilustración: Mitsuhiro Arita","Art: Mitsuhiro Arita"),nota(0.5,"Sin símbolo de rareza","No rarity symbol",grande=True,color="rojo"),nota(0.75,"= primera tirada","= first print run",grande=True)]}],
    [sfx("whoosh",0.5,0.5),sfx("shimmer",3.3,0.5)])
esc("2.2","ambiental",[{"tipo":"grafico","grafico":"funda004","peso":0.47},
    {"tipo":"zoomcarta","src":"cartas/norarity-psa10-28737365-frente.jpg","foco":[82,84],"zoom":2.4,"zoom_at":[0.5,0.68],"peso":0.53,
    "notas":[nota(0.02,"Goldin · nov. 2026","Goldin · Nov 2026"),nota(0.1,"≈13.400€","$15,019",grande=True,color="rojo"),nota(0.22,"41 pujas","41 bids"),nota(0.6,"«Su llama arde desde que nace. Si se apaga, su vida se acaba.»","“Its tail flame has burned since birth. If it goes out, its life ends.”",grande=True)]}],
    [sfx("clic-funda",0.17,0.9,True),sfx("crayon",0.03,0.4,True),sfx("martillo",0.5,0.6,True)])
esc("3.1","ambiental",[rev(6),{"tipo":"zoomcarta","src":"cartas/ecard1-98-rev-psa10-44413040-frente.jpg","foco":[12,70],"zoom":2.4,"zoom_at":[0.3,0.5],"brillo":True,
    "etiqueta":et("Nº 6 · Expedition (2002) · reverse holo · Ilustración: Yuichi Sawayama","No. 6 · Expedition (2002) · reverse holo · Art: Yuichi Sawayama"),
    "notas":[nota(0.25,"Tira de puntos para el e-Reader","Dot strip for the e-Reader"),nota(0.55,"Carta común…","A common card…"),nota(0.72,"…en reverse","…in reverse holo",grande=True,color="rojo")]}],
    [sfx("whoosh",0.5,0.5),sfx("shimmer",0.7,0.5,True)])
esc("3.2","ambiental",[{"tipo":"linea","grafico":"lineaExp"}],
    [sfx("martillo",0.4,0.7,True)],
    {"tipo":"dato","at":0.8,"relativo":True,"es":["PSA 10: 28 de 396"],"en":["PSA 10: 28 of 396"]})
esc("4.1","ambiental",[rev(5),{"tipo":"zoomcarta","src":"cartas/ex14-49-reverse.jpg","foco":[88,6],"zoom":2.2,"zoom_at":[0.2,0.4],"alto_carta":760,
    "etiqueta":et("Nº 5 · Crystal Guardians (2006) · especies Delta","No. 5 · Crystal Guardians (2006) · Delta Species"),
    "notas":[nota(0.15,"Tipo eléctrico","Electric type",grande=True,color="rojo"),nota(0.45,"Especies Delta (δ)","Delta Species (δ)",grande=True),nota(0.75,"Ilustración: Mitsuhiro Arita","Art: Mitsuhiro Arita")]}],
    [sfx("whoosh",0.5,0.5),sfx("chispazo",0.35,0.6,True)])
esc("4.2","ambiental",[{"tipo":"zoomcarta","src":"cartas/ex14-49-reverse.jpg","brillo":True,"alto_carta":760,
    "notas":[nota(0.05,"Común · reverse","Common · reverse holo"),nota(0.25,"PSA 10 · Fanatics · 23-10-2026","PSA 10 · Fanatics · Oct 23, 2026"),nota(0.38,"≈33.200€","$37,200",grande=True,color="rojo"),nota(0.55,"46 pujas","46 bids")]}],
    [sfx("martillo",0.38,0.7,True),sfx("tintineo",0.4,0.5,True)])
esc("4.3","ambiental",[{"tipo":"ranking","modo":"hasta5","peso":0.45},{"tipo":"ilu","src":"ilustraciones/4.1.jpg","mov":"out","peso":0.55}],None,
    {"tipo":"dato","at":0.5,"relativo":True,"es":["Me gusta · Suscríbete"],"en":["Like · Subscribe"]})
esc("5.1","ambiental",[rev(4),{"tipo":"zoomcarta","src":"cartas/ex14-48-reverse.jpg","brillo":True,"alto_carta":760,
    "etiqueta":et("Nº 4 · Crystal Guardians (2006) · reverse holo","No. 4 · Crystal Guardians (2006) · reverse holo"),
    "notas":[nota(0.12,"Ilustración: Atsuko Nishida","Art: Atsuko Nishida"),nota(0.4,"Común · reverse","Common · reverse holo"),nota(0.6,"PSA 10 · Alt · 15-10-2026","PSA 10 · Alt · Oct 15, 2026"),nota(0.75,"≈37.200€","$41,700",grande=True,color="rojo")]}],
    [sfx("whoosh",0.5,0.5),sfx("martillo",0.75,0.7,True)])
esc("5.2","ambiental",[{"tipo":"grafico","grafico":"fechas004"}],
    [sfx("crayon",0.05,0.5,True),sfx("nota-baja",0.62,0.6,True)])
esc("6.1","ambiental",[{"tipo":"ilu","src":"ilustraciones/6.1.jpg","mov":"in","peso":0.7},
    {"tipo":"zoomcarta","src":"cartas/sv3pt5-168.png","foco":[12,90],"zoom":2.8,"zoom_at":[0.35,0.65],"peso":1.3,
    "etiqueta":et("151 (2023) · 168/165 · Ilustración: miki kudo","151 (2023) · 168/165 · Art: miki kudo"),
    "notas":[nota(0.1,"Ilustración rara","Illustration Rare",grande=True),nota(0.38,"168/165","168/165",grande=True,color="rojo"),nota(0.75,"Sin graduar ≈76€","Ungraded ~$85",grande=True)]}],
    [sfx("cajon",0.3,0.6),sfx("shimmer",0.36,0.5,True)])
esc("6.2","ambiental",[{"tipo":"grafico","grafico":"cuadricula004a"}],
    [sfx("crayon",0.3,0.5,True),sfx("crayon",0.4,0.4,True)])
esc("6.3","ambiental",[{"tipo":"zoomcarta","src":"cartas/lc70-reverse-psa10-26261188.jpg","brillo":True,
    "etiqueta":et("Legendary Collection (2002) · reverse holo","Legendary Collection (2002) · reverse holo"),
    "notas":[nota(0.15,"Brillo de «fuegos artificiales»","The “fireworks” shine",grande=True),nota(0.35,"Sin graduar ≈590€","Ungraded ~$662",grande=True),nota(0.6,"Mismo dibujo que la nº 7","Same art as No. 7"),nota(0.78,"Con un 10: la nº 2","Graded 10: No. 2",color="rojo",grande=True)]}],
    [sfx("shimmer",0.5,0.6),sfx("shimmer",0.5,0.4,True)])
esc("6.4","ambiental",[{"tipo":"grafico","grafico":"brillo004"}],
    [sfx("crayon",0.2,0.5,True),sfx("crayon",0.4,0.5,True),sfx("crayon",0.72,0.5,True)])
esc("7.1","ambiental",[rev(3),{"tipo":"ilu","src":"ilustraciones/7.1-mcd.jpg","mov":"in","dur":4.5},
    {"tipo":"zoomcarta","src":"cartas/mcd2002-4-bgs10bl.jpg","foco":[50,10],"zoom":2.0,"zoom_at":[0.6,0.78],
    "etiqueta":et("Nº 3 · McDonald's Japón (2002) · Beckett 10 «Black Label» (etiqueta negra)","No. 3 · McDonald's Japan (2002) · Beckett 10 Black Label"),
    "notas":[nota(0.02,"Mini set de 18 cartas","18-card mini set",grande=True),nota(0.3,"Beckett 10 «Black Label»","Beckett 10 Black Label",grande=True,color="rojo"),nota(0.62,"Centrado 10 · Esquinas 10","Centering 10 · Corners 10"),nota(0.75,"Bordes 10 · Superficie 10","Edges 10 · Surface 10")]}],
    [sfx("whoosh",0.5,0.5),sfx("envoltorio",3.6,0.6)])
esc("7.2","ambiental",[{"tipo":"linea","grafico":"lineaMcd"}],
    [sfx("tintineo",0.3,0.6,True),sfx("martillo",0.72,0.8,True)])
esc("7.3","ambiental",[{"tipo":"ranking","modo":"hasta3"}],
    [sfx("lluvia",0.75,0.3,True)])
esc("8.1","ambiental",[{"tipo":"clip","src":"clips/8.1-C1.mp4","desde":1.0,"vel":0.75}],
    [sfx("lluvia",0.0,0.8),sfx("siseo-vapor",3.0,0.6),sfx("siseo-vapor",10.0,0.5)])
esc("8.2","ambiental",[{"tipo":"clip","src":"clips/8.1-C1.mp4","desde":11.5,"vel":0.8,"dur":4.0},
    {"tipo":"zoomcarta","src":"cartas/lc70-reverse-psa10-26261188.jpg","brillo":True,
    "etiqueta":et("Legendary Collection (2002) · el mismo dibujo que la nº 7","Legendary Collection (2002) · same art as No. 7"),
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
