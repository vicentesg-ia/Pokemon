# Audio · #004 Charmander

Lienzo de ElevenLabs: flow `NbqTNEyniyMaLin6HHWT` (ids de sesión en `sesiones.json`).

## Voces (eleven_v4, 1 toma por escena)
| Idioma | Voz | Escenas | Duración |
|---|---|---|---|
| ES | Mario `tomkxGQGz4b1kE0EM722` | 31 (`es/`) | 9:56 |
| EN | Dan `XA3P1cj7XJexe6Zq0ATX` | 31 (`en/`) | 10:08 |

Textos en `textos.json` (literal del guion; ES con números en palabras y "pe ese a"). Duraciones en `duraciones.json`.
Pausas: las 10 escenas ES con "pe ese a" (2.2, 3.2, 4.2, 6.2, 7.1, 7.2, 8.3, 9.3, 9.4, 9.5) se revisaron con `silencedetect`: todas las pausas de más de 0,3 s caen en signos de puntuación.

## Música (eleven_music_v2_5, instrumental) — rotación §10
| Archivo | Origen | Duración | Prompt |
|---|---|---|---|
| `musica/ambiental.mp3` | nueva → `assets/audio/musica/ambiental-2.mp3` | 2:00 (en bucle) | Warm fantasy adventure underscore, calm mid-slow tempo in D major: plucked harp and pizzicato strings, soft clarinet and French horn, light hand percussion, subtle retro chiptune arpeggio; cozy, low, no big climax |
| `musica/epica.mp3` | nueva → `assets/audio/musica/epica-2.mp3` | 1:00 | Epic fantasy orchestral cue in C minor, 120 BPM: taiko and timpani, staccato low strings, trumpet and horn fanfare, quiet chiptune lead doubling; builds to a heroic climax, no choir |

⚠️ Comprobar al montar que ninguna de las dos tiene voces (ElevenLabs a veces las mete).

## Efectos (`sfx/`)
- **De la biblioteca:** crayon, whoosh, shimmer, pagina, balanza, llamas, lluvia, tormenta (lluvia intensa de 8.1), camara (obturador de 9.1), redoble (9.4), impacto.
- **Nuevos (también en `assets/audio/sfx/`):** martillo (8.4, 9.3, 9.4), chispazo (1.1, 10.2), clic-funda (2.1), siseo-vapor (8.1), lava (9.1), cajon (6.1), envoltorio (7.1), nota-baja (5.2, 7.3), tintineo (8.3). ElevenLabs dio 4 variantes de cada uno; se usa la primera (`sesiones.json`).

## Créditos (ElevenLabs)
Voz ~9.410 · música 1.350 · efectos ~290 → **~11.050**. Quedan ~6.300 hasta la renovación del 22-12-2026.
