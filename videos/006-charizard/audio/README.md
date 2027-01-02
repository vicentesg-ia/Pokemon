# Audio · #006 Charizard

Lienzo de ElevenLabs: flow `lo6Mh7WEaooHuU6PFQ2V` (ids en `sesiones.json`).

## Voces (eleven_v4, 1 toma por escena)
| Idioma | Voz | Escenas | Duración |
|---|---|---|---|
| ES | Mario `tomkxGQGz4b1kE0EM722` | 28 (`es/`) | 9:25 |
| EN | Dan `XA3P1cj7XJexe6Zq0ATX` | 28 (`en/`) | 9:28 |

- Textos en `textos.json`, duraciones en `duraciones.json` y tiempo de cada palabra en `palabras.json`.
- Las palabras de las 56 escenas coinciden con el texto pedido y no hay pausas de más de 0,3 s fuera de un signo de puntuación.
- ⚠️ «PSA»: `comprobar-siglas.py` avisa en 14 de 16. Midiendo los formantes, la «a» está en todas, pero es corta (sigla de 0,3-0,4 s, frente a 0,56 s en #005). Las más flojas: 3.2, la segunda de 4.1 y 9.2. Se regrabaron y salieron iguales. **Pendiente del oído de Vicente.**

## Música y efectos
Pendientes.

## Créditos (ElevenLabs)
Voz 17.376 + 3 tomas de prueba 829 = **18.205** (1 crédito por carácter).

## Música (2-1-2027, eleven_music_v2_5, instrumental)
| Archivo | Biblioteca | Duración | Prompt |
|---|---|---|---|
| `musica/ambiental.mp3` | `ambiental-4.mp3` + `ambiental.mp3` (#001), fundidas | 3:56 (en bucle) | Instrumental soft orchestral fantasy underscore with a sense of wonder and quiet mystery, around 84 BPM in D minor: warm piano and celesta motif, muted French horn, gentle low strings, light harp, subtle retro chiptune bell notes. Steady, intimate and low-key throughout, no drums, no climax, even ending. No vocals, no choir |
| `musica/epica.mp3` | `epica-4.mp3` | 1:00 | Instrumental majestic fantasy orchestral cue in D minor, 100 BPM half-time feel: deep low brass and contrabass ostinato, huge slow war drums, soaring violins and solo trumpet carrying a proud heroic melody, glittering retro chiptune arpeggio underneath. Opens immediately with a powerful brass hit, builds in waves, reaches a triumphant D major peak at two thirds and ends on a massive sustained chord. No vocals, no choir |

## Efectos (`sfx/`)
20 de la biblioteca y 4 nuevos: `campana-ring` (8.3), `brasas` (8.6 y 10.2), `gota-brasa` (10.2), `golpe-suelo` (7.3). Público apagado de 8.3: va dentro de `campana-ring`.
Coste de música y efectos: 1.868 créditos.
