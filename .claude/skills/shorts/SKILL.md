---
name: shorts
description: Fase 7b de producción del canal Crónicas del Entrenador / Trainer Chronicles. Cuando el vídeo largo está aprobado, propone a Vicente 2 Shorts verticales sacados de sus escenas (qué parte, gancho y textos), y cuando los aprueba los monta en Remotion (1080×1920, 0 créditos), con portada y textos de publicación. Úsala al terminar cada vídeo largo, o cuando Vicente pida Shorts, vídeos cortos o verticales.
---

# Fase 7b: Shorts

Desde el 18-12-2026 (prueba de 4 semanas, ver `canal/CALENDARIO.md`): **2 Shorts por cada vídeo largo** en cada canal, publicados entre un vídeo largo y el siguiente.

| Canal | Vídeo largo | Short 1 | Short 2 |
|---|---|---|---|
| 🇺🇸 EN | Domingo 20:00 | Miércoles 20:00 | Viernes 20:00 |
| 🇪🇸 ES | Lunes 23:00 | Jueves 23:00 | Sábado 23:00 |

**Cuándo:** en cuanto Vicente aprueba el vídeo largo (tras el agente `revisor`), **sin que tenga que pedirlo**. Recuérdalo también si se pasa una semana sin Shorts.

## Siempre: el Short vale por sí solo (regla de Vicente, 28-12-2026)
«Los Shorts también tienen que ser una fuente de visualizaciones, no solo para llevar al vídeo principal». La versión 1 de los Shorts de #005 cortaba antes de la cifra y Vicente la rechazó: dejaba a la gente «con el culo al aire».
- **Se cuenta lo importante:** la cifra final, el precio actual, la respuesta al gancho. **Nunca** se corta justo antes del dato que promete el título.
- **Short 1:** la carta récord con su historia entera, precio final incluido. **Short 2:** dos de las cartas de casa, cada una con cómo reconocerla y su precio de hoy.
- **La invitación al vídeo ofrece algo más, no lo que falta:** «Si quieres ver tres cartas que podrían tener un gran potencial, mira el video completo»; «una tercera con potencial, y por cuánto se venden las más caras».
- **Arranque (análisis del 30-12-2026):** la **primera frase** ya dice la cifra o el misterio («El set de esta carta tiene cien cartas. Y esta es la 102»). Nada de contexto antes. El de McDonald's (#004) lo saltó el 56-59 %, pero quien se quedó vio el 80 %: fallaba la entrada. Si ninguna escena empieza así, se graba una frase de gancho (unos 50 créditos).
- **Frase final con voz: una sola, de 5 s como mucho** (unas 12 palabras), solo con la invitación. En #005 la despedida duraba más y la curva cayó de un 35 % a un 10 % en esos segundos. La pregunta para comentar va en el cartel y en el comentario fijado, no en la voz. Sin promesas de subida («podrían tener», nunca «van a subir»).
- En pantalla, cartel final con la pregunta y «… vídeo completo ↓» (señala el «Vídeo relacionado»).
- Comentario fijado con la misma pregunta. Título, portada y descripción dan la cifra.
- Duración: 40-60 s. Iguala la frase nueva a −18 LUFS (`loudnorm`) y quita pausas de más de 0,8 s.

## Formato «banda» (desde #004)
`remotion/src/ShortBanda.tsx`: arriba el gancho fijo, en el centro las escenas del vídeo largo tal cual (`EscenaVisual` de `Video.tsx`, reducidas a 1080×608), subtítulos grandes debajo y el cartel final. No hace falta construir visuales nuevos.
- En `short-<n>.json`: `"formato": "banda"`, `tramos` con `escena`, `desde`/`hasta` por idioma (segundos de la voz) y `ini`/`fin` (texto con el que empieza y acaba el tramo, para cortar los subtítulos exactos); `cierre` con el mp3 de la frase final y su texto; `textos.titulo`, `textos.final`, `textos.enlace`, `textos.portada` y `textos.carta` (foto de la portada).
- Una escena puede ir dos veces para quitar una frase del medio (dos tramos con `hasta` y `desde`).
- Composición `S<NNN>-<n>-ES/EN` en `Root.tsx` (lista de Shorts en banda). Portada: `npx remotion still … --props='{"portada":true}' --frame=30`.
- **Lección de #004 (parpadeo negro):** dentro de la banda reducida, las cartulinas grandes con `filter: url(#rough)` salían a ratos como un rectángulo negro (el gráfico de precio de 9.4). Eran bloques negros, o trozos de imagen que desaparecían un fotograma (la carta de Beckett del Short 2): trozos que el navegador no pintaba al renderizar con varios procesos. **Renderiza los Shorts con `--concurrency=1`** (con eso salió limpio). Los fotogramas sueltos no lo muestran, así que tras el render pasa `herramientas/buscar-parpadeos.py <mp4>`: no debe imprimir nada (busca bloques negros y fotogramas sueltos que saltan).
- **Frase de gancho grabada:** un tramo con `src` (mp3 por idioma) y `texto`, sobre la imagen de `escena`. `visual` (por idioma) dice desde qué segundo de esa escena se ve la imagen; sirve en cualquier tramo.
- **`frases`** (por idioma: `[inicio, fin, texto]` en segundos de la voz): subtítulos con los tiempos medidos con `silencedetect`. Úsalo si hay cifras largas: los tiempos del `.srt` son aproximados y la cifra sale antes o después que la voz.
- `congela` (opcional, por idioma): segundo de la escena en que la imagen se queda quieta, si el plano siguiente empieza antes de que acabe la voz.
- **Cortes (lección de #005):** `hasta` corta voz e imagen exactamente ahí (`endAt` y `Congelar` en `ShortBanda.tsx`). Antes seguían 0,25-0,4 s y podía oírse el principio de la frase siguiente. Mira un fotograma 0,2 s después de cada corte.
- El texto del enlace final ajusta su tamaño a la longitud; aun así mira el fotograma final de cada idioma.

## Historial: qué hemos probado
- #003 (Venusaur): lo contaba todo y no invitaba a nada concreto; unas 97 visitas el primer día y, al parecer, ninguna pasó al vídeo largo.
- #004 (Charmander): final abierto con voz.
- #005 (Charmeleon): cuenta la cifra e invita con algo **adicional**. Comparar los tres en `analisis-canal`: visualizaciones, retención, suscriptores y visitas al vídeo largo (Alcance → Fuentes de tráfico → «Shorts»).

## Paso 1. Proponer (no montar nada todavía)
Lee el `guion.md` y `montaje/plan.json` del vídeo y propone en el chat **2 Shorts (y 1 de reserva)**:
1. **Short 1, el récord:** la carta #1 del ranking o la venta más alta.
2. **Short 2, lo cercano:** una carta asequible ("¿la tienes en casa?"), un error de imprenta o una curiosidad del anime o del juego.

Para cada uno, en una tabla corta:
- escenas que se usan (p. ej. `1.1 + 8.3 desde 1,4 s + 8.4 hasta antes de la cifra`) y duración estimada ES / EN (**40-55 s**, nunca más de 60);
- qué cifras se dan (todas las que promete el gancho), la primera frase (cifra o misterio) y la frase final (una sola: qué **más** hay en el vídeo largo);
- qué frase de la voz se recorta y por qué (frases que dependen de lo anterior: "Por eso…", "Sigamos", "Ahora, el contraste");
- el gancho de los 2 primeros segundos (texto grande arriba) y qué se ve en cada parte;
- título ES / EN y la idea de portada.

Reglas:
- Cada Short tiene **su propio gancho y cuenta la historia completa** (ver arriba). Nunca un trozo cortado sin más (política de contenido repetitivo de YouTube, BIBLIA §14).
- Solo datos que ya están en el guion aprobado. Nada nuevo sin pasar por la ficha.
- Precios como en el vídeo (BIBLIA §7): desde #006, ES en dólares ("US$50.400") con los euros debajo, y EN en dólares. **La portada ES, "US$…".** Los Shorts de #001-#005, en euros, como sus vídeos.
- Sin la petición de suscripción de la escena del vídeo largo (el Short enlaza al vídeo con "Vídeo relacionado").
- Los 2 Shorts no repiten la misma carta.

**Para y espera la aprobación de Vicente.**

## Paso 2. Montar (cuando Vicente apruebe)
1. Crea `videos/<NNN>/shorts/short-<n>.json` (modelo: `videos/003-venusaur/shorts/short-1.json`):
   - `tramos`: `escena`, `desde` por idioma (segundos que se recortan al principio de la voz; búscalos con `ffmpeg -af silencedetect=n=-35dB:d=0.25`), y `visual`;
   - `textos`: título del gancho, rótulos, precio, `portada` (ES en "US$") y el cartel final (pregunta + «Vídeo completo ↓», sin despedida).
2. `python3 herramientas/short.py videos/<NNN>/shorts/short-<n>.json` → `remotion/src/data/short-<NNN>-<n>.json`, con los tramos de voz y subtítulos cortos (3-4 palabras) sacados de los `.srt` del vídeo largo. Comprueba la duración que imprime.
3. `remotion/src/Short.tsx`: cada `visual` es una parte de la pantalla.
   - Ya existen `gancho` (clip + carta), `nueve` (carta + dos rótulos) y `record` (funda PSA + subasta + contador). Tienen rutas y cifras de Venusaur: **generalízalas** (que lean la carta, el clip y la cifra de `textos`) antes de reutilizarlas, o añade visuales nuevos.
   - Registra la composición `S<NNN>-<n>-ES/EN` en `src/Root.tsx`.
4. **Zona segura:** YouTube tapa unos 380 px abajo y 140 px a la derecha. Rótulos arriba (desde y = 150), carta en el centro y subtítulos hacia y = 1330.
5. Fotogramas de **todas** las partes en ES y EN (`npx remotion still … --scale=0.35`, en una hoja) antes del render. Mira que nada se corte, que el precio llegue cuando lo dice la voz y que los rótulos no tapen la carta.
6. Render: `npx remotion render <bundle> S<NNN>-<n>-ES videos/<NNN>/render/short-<n>-ES.mp4` (y EN). Comprueba duración, 1080×1920 y volumen (`volumedetect`: media en torno a -21 dB).
7. Portada sin subtítulos: `npx remotion still … --props=<json con portada: true> --frame=<momento del precio>` → `videos/<NNN>/render/short-<n>-portada-ES/EN.jpg`.
8. `videos/<NNN>/shorts/publicacion-short-<n>.txt` (modelo: el de Venusaur), con:
   - título `<Nombre>: <gancho> · Nº <NNN>` / `· No. <NNN>`, sin "#" en el título;
   - descripción con "No es un consejo de inversión" y el aviso de IA si hay clip;
   - `#Shorts` y 2 hashtags más;
   - **etiquetas** ES y EN (unas 12-15, menos de 500 caracteres): Pokémon, carta y tema concreto del Short (venta, casa de subastas, nota), «Shorts» y el nombre del canal. Obligatorias (Vicente, 20-12-2026);
   - fechas del calendario;
   - "Vídeo relacionado" = el vídeo largo.
9. Envía a Vicente los MP4, las portadas y el `.txt` con `SendUserFile`, y pega el título y la descripción en el chat.
10. Actualiza `videos/<NNN>/estado.md` y `canal/CALENDARIO.md`, y haz commit y push.

## Paso 3. Entrega a Vicente (obligatorio, desde #004: «que sea la última vez, me lo pasas todo bien hecho»)
Nada se envía hasta que los 4 vídeos estén terminados y comprobados (`buscar-parpadeos.py` sin salida en los 4). Entonces, en `render/entrega/`, un juego por canal y Short con el mismo nombre, que lleva el idioma, el número, la fecha y el tema:
`ES-1-jueves24-23h_Snap.mp4` / `.jpg` (portada) / `.txt` (título, descripción, etiquetas, comentario fijado, fecha y qué marcar al subir).
Envío, **en orden de publicación** y un `SendUserFile` por Short y canal (vídeo + portada + txt juntos), con la fecha en el pie.
En el chat, después: una tabla con las 4 publicaciones (fecha, canal, Short y archivo) y, por cada una, en el mismo orden, el título, la descripción, las etiquetas y el comentario fijado, listos para copiar. Los dos idiomas siempre. Nada de envíos sueltos ni de reenvíos a medias.

## Shorts de rescate (desde el 4-1-2027, decidido con Vicente el 30-12-2026)
Los vídeos que no tuvieron Shorts (Bulbasaur, Ivysaur) reciben uno cada uno, **intercalado**: como mucho 1 de rescate por semana y nunca 2 Shorts el mismo día en un canal. Huecos: EN lunes 20:00, ES martes 23:00. Fechas en `canal/CALENDARIO.md`.

## Revisión de la prueba (mediados de enero de 2027)
Con la skill `analisis-canal`: visualizaciones de cada Short, suscriptores que trae y visitas al vídeo largo desde el Short. Si no aportan, se baja a 1 por vídeo o se dejan.
