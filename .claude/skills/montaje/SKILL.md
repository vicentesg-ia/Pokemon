---
name: montaje
description: Fase 7 de producción del canal Crónicas del Entrenador / Trainer Chronicles. Monta y renderiza en Remotion los dos vídeos (ES y EN) a partir de las ilustraciones, los clips, las fotos de cartas y el audio, y prepara subtítulos y descripciones. Úsala cuando el audio esté aprobado y el usuario pida el montaje, el render o el vídeo final.
---

# Fase 7: montaje en Remotion

Requisitos: guion, ilustraciones, clips y audio aprobados. Lee BIBLIA §5 (estilo), §10 (música) y §11 (montaje).

## Estructura
- `remotion/`: proyecto común a todos los vídeos.
  - `src/Video.tsx`: une las escenas, la voz, la música (ambiental en bucle y épica en las escenas marcadas) y los efectos.
  - `src/componentes.tsx`: los bloques de imagen (ver tabla).
  - `src/estilo.tsx`: colores, fuentes y filtros de crayón.
  - `src/Root.tsx`: registra las composiciones `V<NNN>-ES` y `V<NNN>-EN`. **Añade cada vídeo nuevo aquí** (import del JSON y entrada en `videos`).
  - `public/fuentes/`: fuentes en local (versionadas). El navegador de render no puede bajarlas de Google Fonts.
  - `public/<video>/`: assets copiados (no se versionan).
- `videos/<NNN>/montaje/plan.json`: **el plan de montaje del vídeo**. Es lo único que se escribe para cada vídeo.
- `herramientas/preparar-montaje.py <video>`: copia los assets a `remotion/public/<video>/` y genera `remotion/src/data/<video>.json` con las duraciones reales de la voz.
- `herramientas/subtitulos.py <video>`: genera los `.srt` ES y EN en `videos/<NNN>/publicacion/`.

## Tipos de plano (`shots[].tipo`)
| Tipo | Uso | Campos |
|---|---|---|
| `ilu` | Ilustración con movimiento de cámara | `src`, `mov` (`in`, `out`, `left`, `right`, `up`), `particulas` |
| `clip` | Clip realista | `src`, `desde` (s), `dur` (s) opcional |
| `blanco` | Destello blanco que se desvanece (tras el Rayo Solar) | — |
| `grafico` | Gráfico en crayón sobre papel (`pokedex001`, `alreves`, `nombre`, `podio`). Para un Pokémon nuevo, añade su gráfico en `Grafico` | `grafico` |
| `carta` | 1 o 2 fotos **reales** de cartas, con giro 3D, brillo y contador de precio | `cartas`, `precio` {es, en, moneda_es, nota_es, exacto}, `precio_izq`, `etiqueta`, `brillo` |
| `record` | Carta y línea de tiempo de 3 ventas (personalizable en `EscenaRecord`) | `carta` |

- **Ritmo:** ninguna ilustración más de ~12 s en pantalla (desde #002). Las escenas largas llevan 2 planos `ilu` con movimientos de cámara distintos.
- Si una escena tiene varios planos, se reparten por `peso` (los planos con `dur` usan su duración exacta).
- `rotulo`: `tipo` (`ficha`, `dato`, `precio`, `titular`), `at` en segundos (o relativo 0-1 con `relativo: true`) y líneas `es`/`en`.
- `sfx`: `src`, `at` (negativo = contado desde el final de la escena) y `vol`.
- `musica`: `ambiental` o `epica`.
- Duración de cada escena = voz + `padding` (0,45 s).

## Proceso
1. Escribe `videos/<NNN>/montaje/plan.json` a partir del guion (copia el de `001-bulbasaur` como plantilla).
2. Ejecuta `python3 herramientas/preparar-montaje.py <video>` y registra el vídeo en `Root.tsx`.
3. Ejecuta `npx tsc --noEmit -p remotion` y `npx remotion compositions src/index.ts` (desde `remotion/`).
3b. **Comprobación automática del plan (desde #003):** `python3 herramientas/comprobar-plan.py <video>`. Corrige cada aviso: una cifra en pantalla que la voz no dice, un precio ES con "$" a secas (es "US$"), sin "≈ X€" o una conversión que no cuadra. Los gráficos llevan las cifras en `componentes.tsx`: compáralos uno a uno con la voz. Un gráfico reutilizado de otro vídeo se copia con nombre nuevo (`<grafico><NNN>`) si su texto no encaja.
3d. **Ranking y colores (desde #004, BIBLIA §4):** la escena de tabla del top 5-7 (foto + barra + precio, difuminados hasta que se desvelan) y la línea de los gráficos de precio con **tramos verdes si suben y rojos si bajan**. Los dos componentes están pendientes de construir antes del montaje de #004.
3c. **Gráficos de precio (desde #003, petición de Vicente):** cada gráfico de evolución de precio (`SERIES` en `componentes.tsx`) lleva la foto de la carta de la que habla (`carta` + `cartaPos`), en un hueco que no tape la línea ni las cifras, para que el espectador la tenga presente aunque ya haya salido antes.
3e. **Montaje anclado a la voz (desde #005):** `videos/005-charmeleon/montaje/generar-plan.py` es la plantilla: cada rótulo, gráfico y efecto se ancla a la palabra de `audio/palabras.json`. Los componentes están en `remotion/src/sincro.tsx`. Los fotogramas se sacan con `node herramientas/fotogramas.cjs <video> <ES|EN> <bundle> <salida> [escenas]` (una carpeta por idioma). `subtitulos.py` se ancla a las mismas palabras.
4a. **Zooms de carta (lección de #004, 20-12-2026):** cada `zoomcarta` que señala un detalle (número de colección, símbolo, sello, firma) se comprueba con un fotograma **en su zoom máximo**. Ese detalle tiene que verse entero en pantalla. En #004, la 6.1 rotulaba «168/165» y el zoom no lo enseñaba. Antes de fijar `foco`, recorta la foto de la carta y mira en qué porcentaje (x, y) está el detalle.
4. **Revisión con fotogramas antes del render** (de **todos** los gráficos, rótulos y precios, no solo de una muestra):
   - `npx remotion bundle src/index.ts --out-dir <scratch>/bundle`;
   - `npx remotion still <scratch>/bundle V<NNN>-ES <scratch>/<id>.jpg --frame=<n> --scale=0.5` en unas 12 escenas clave;
   - una hoja de contactos con Read. Corrige textos cortados, solapes y precios. Lección de #001: los textos largos de los gráficos se salen; usa `whiteSpace: nowrap` y tamaños prudentes.
5. **Render**: usa siempre `herramientas/render-por-tramos.sh V<NNN>-ES videos/<NNN>/render/<video>-ES.mp4` (y lo mismo para EN), **en segundo plano** (`run_in_background`).
   - Renderiza en tramos de 2000 fotogramas con reintentos. Si se corta, se relanza y continúa donde lo dejó. El audio se renderiza aparte y se une sin recomprimir.
   - Unos 7 minutos por tramo con 4 CPU: unos 60 minutos por idioma para un vídeo de 9 minutos.
   - Lección de #001: las fuentes **tienen que ir incrustadas** (`src/fuentes-b64.ts`). Cargarlas por URL se colgaba a mitad de render.
   - `videos/*/render/` no se sube a git (pesa mucho).
   - Lecciones de #001 (revisor):
     - **No uses `<Audio loop>`**: al renderizar por tramos dejaba huecos de música en cada vuelta. `preparar-montaje.py` crea `musica/ambiental-larga.mp3` (15 min) y `Video.tsx` la usa sin bucle.
     - **Las voces se igualan** en `preparar-montaje.py` (ganancia fija por idioma hasta -18 LUFS). La voz EN sale más baja que Mario (Christian unos 6 dB; Dan unos 4 dB).
     - El render normaliza la mezcla final a -16 LUFS.
     - Los gráficos llevan un zoom lento (`ZoomLento`) para no quedarse quietos.
     - Los destellos en blanco duran como mucho 0,6 s (`"dur": 0.6`); después va `fondo-cartas` u otro plano.
     - **Precios ES (desde #006, BIBLIA §7):** dólares en grande y euros en pequeño. En `plan.json`, el precio lleva `"moneda_es": "US$"` y `"nota_es": "≈ 47.000€"`; en las ventas y las líneas de precio, `p`/`precio` "US$50.400" y `n`/`nota` "≈ 47.000€"; en `RANKINGS`, `precio.es` "US$50.400" y `eur` "≈ 47.000€". No copies de #001-#005 sin cambiar la moneda.
     - El rótulo `precio` acepta `"lado": "izq"` si tapa al Pokémon.
     - Los números de los Pokémon en los rótulos van como "Nº 002" / "No. 002", nunca con "#".
6. `python3 herramientas/subtitulos.py <video>` y escribe `publicacion/descripcion-ES.txt` y `-EN.txt` con capítulos (inicio de cada bloque), fuentes, aviso de contenido generado con IA y aviso de canal de fans.
   - **Comentario fijado (desde #003):** escribe también `publicacion/comentario-ES.txt` y `-EN.txt`. Vicente lo publica desde el canal en cuanto sale el vídeo y lo fija. Reglas (BIBLIA §12, "Comentario fijado"):
     - abre con **una pregunta concreta** que invite a contestar: la del cierre del vídeo o una variante;
     - puede añadir **un dato extra que no salga en el vídeo**, sacado de la ficha y sin ⚠️ (nunca un dato sin comprobar);
     - 1-3 líneas, con un emoji como mucho, en el tono del canal (humor sutil);
     - ES en **latino neutro**: "ustedes", nunca "vosotros" ("cuéntenme", no "contadme");
     - **sin** "suscríbete", sin enlaces externos y sin pedir "me gusta";
     - ES, "50.400 dólares (unos 47.000€)"; EN, "$50,400"; adaptado a cada idioma, no traducido literalmente.
7. Revisa los MP4: duración, audio (ffprobe) y fotogramas sueltos. Después pasa a la fase 8 (agente `revisor`).
8. Envía a Vicente el vídeo y actualiza `estado.md` y `PLAN.md`.
   - **Para revisar:** copia ligera en 720p (`-vf scale=1280:720 -crf 28`, unos 35 MB).
   - **Para subir a YouTube (cuando lo apruebe):** se envía como **archivo adjunto en el chat** (`SendUserFile` con `display: "attach"`). El render original pesa unos 530-540 MB y **el límite de adjuntos es de 400 MB** (en #001 era de 500 MB). Recomprime en 1080p a tasa fija para que quepa siempre:
     `ffmpeg -i <video>.mp4 -c:v libx264 -preset medium -b:v 4800k -maxrate 6000k -bufsize 10M -pix_fmt yuv420p -c:a copy -movflags +faststart <video>-1080p.mp4` (unos 340 MB para 9,5 min; tarda unos 10 min por idioma, en segundo plano).
     **La tasa depende de la duración** (lección de #003: 13,4 min a 4800k dieron 497 MB y no cabían). Calcula `-b:v` ≈ `370 × 8000 / segundos − 200` kbps (13,4 min → 3400k; 9,5 min → 4800k) y `-maxrate` ≈ 1,3 × esa tasa. YouTube recomprime todo lo que se sube, así que no se nota.
