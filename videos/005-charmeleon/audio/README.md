# Audio · #005 Charmeleon

Lienzo de ElevenLabs: flow `yXV5lrokd1RWyNHxCmM5` (ids de sesión en `sesiones.json`).

## Voces (eleven_v4, 1 toma por escena)
| Idioma | Voz | Escenas | Duración |
|---|---|---|---|
| ES | Mario `tomkxGQGz4b1kE0EM722` | 29 (`es/`) | 9:27 |
| EN | Dan `XA3P1cj7XJexe6Zq0ATX` | 29 (`en/`) | 9:44 |

- Textos en `textos.json`, duraciones en `duraciones.json` y **tiempo de cada palabra en `palabras.json`** (`[palabra, inicio, fin]`), para clavar rótulos y gráficos en el montaje.
- Pausas: revisadas las 58 escenas con `silencedetect` cruzado con los tiempos de palabra. Ninguna pausa de más de 0,3 s fuera de un signo de puntuación.

## Música (eleven_music_v2_5, instrumental), rotación §10
| Archivo | Biblioteca | Duración | Prompt |
|---|---|---|---|
| `musica/ambiental.mp3` | `ambiental-3.mp3` | 2:00 (en bucle) | Instrumental warm acoustic adventure underscore with a curious, slightly mischievous mood, around 92 BPM in A minor turning to C major: nylon-string guitar and marimba lead, soft cello lines, wooden flute accents, brushed hand percussion, and a subtle retro chiptune bass. Steady, low-key and intimate, no big climax, no vocals |
| `musica/epica.mp3` | `epica-3.mp3` | 1:00 | Instrumental fierce cinematic battle cue in E minor, 138 BPM: driving distorted electric guitar riff with low cello ostinato, pounding tom drums and metallic hits, bold French horns, fast chiptune arpeggio on top. Starts tense and stalking, explodes into full power halfway, ends on a huge sustained rising chord. No vocals, no choir |

⚠️ Que ninguna de las dos lleve voces lo tiene que confirmar Vicente de oído.

## Efectos (`sfx/`)
- **De la biblioteca:** crayon, whoosh, shimmer, martillo, contador, clic-funda, llamas, redoble, nota-baja, impacto, cajon, tintineo, retumbe.
- **Nuevos (también en la biblioteca):** chillido, golpe-roca, rugido-energia y aleteo (5.2), chispa-electrica (7.1), viento-montana (8.1), caja-carton (bloque 9), nota-sube (subidas de precio).

Para el montaje: `chillido`, `chispa-electrica` y `viento-montana` vienen muy bajos (picos de −19, −24 y −27 dB); hay que subirlos.

## Sincronía de 5.2 con el clip C1
"Charizard" se dice a los 12,2-13,0 s (ES) y 12,7-13,7 s (EN); el clip brilla de 12,5 a 14,2 s y se va a blanco a los 14,4 s. La voz dura 15,2 s (ES) y 15,7 s (EN), y el clip 15,1 s: alargar el blanco final medio segundo en EN.

## Créditos (ElevenLabs)
Voz ~9.000 · música 1.350 · efectos ~65 → **~10.420** (contador de la cuenta tras generar todo: 10.421 de 121.419).

## Cambios del 27-12-2026 (pedidos por Vicente)
2.2, 5.3, 8.3 y 9.4 ES y 9.4 EN regrabadas: «PSA» sonaba «PS» (ahora 2.2 se escribe «Peeseá lleva»), «bajó casi a la mitad» y «la de Charizard, en nuestro próximo video». Comprobado con `herramientas/comprobar-siglas.py`. Coste con tomas de prueba: ~2.720 créditos.
