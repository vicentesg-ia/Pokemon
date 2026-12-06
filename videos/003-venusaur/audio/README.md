# Audio · #003 Venusaur (ElevenLabs)

Lienzo de ElevenLabs: flow `GUOELaMvLa0HNPMY9YYp` (los session_id están en `sesiones.json`).

## Voz (eleven_v4, 1 toma por escena)
| Idioma | Voz | Archivos | Duración |
|---|---|---|---|
| ES | Mario (`tomkxGQGz4b1kE0EM722`) | `es/<escena>.mp3` (34) | 13,1 min |
| EN | Dan (`XA3P1cj7XJexe6Zq0ATX`) | `en/<escena>.mp3` (34) | 13,1 min |

- Textos enviados a la voz: `textos.json` (ES con cifras en palabras, "pe ese a diez" y "pe ese á," delante de palabra; certificado dígito a dígito en los dos idiomas).
- Duraciones por escena: `duraciones.json`.
- Nota técnica: el estado de ElevenLabs recorta el `prompt` a 200 caracteres; para emparejar audio y escena se usa el principio del texto.

## Música (reutilizada de `assets/audio/musica/`)
| Archivo | Uso |
|---|---|
| `musica/ambiental.mp3` | Fondo de la narración |
| `musica/epica.mp3` | Gancho (1.1-1.2), clips 4.2 y 4.3, cartas top (6.2, 6.11, 6.12) |

## Efectos
- Reutilizados (biblioteca, #001 y #002): bosque, contador, impacto, shimmer, crayon, whoosh, rebobinado, pagina, evolucion-corte, latigo, redoble, grillos, fuegos-artificiales, balanza, reloj, rayo-solar, rana, abejas.
- Nuevos (eleven_text_to_sound_v3): llamas (4.2), retumbe (4.3), tormenta (4.4), goteo (4.5), consola-8bit (5.3, 6.8), lluvia (7.2). Todos copiados a `assets/audio/sfx/`.

## Créditos de ElevenLabs
Voz ES ~12.900 + EN Christian ~11.800 (descartada) + prueba Dan ~700 + EN Dan ~11.300 + efectos ≈ 100 → **~36.800** (de 131.000/mes; quedan ~27.000).

Nota: la primera versión EN se hizo con Christian; Vicente la encontró "sosainas" y se rehízo entera con Dan (las tomas de prueba 1.1 y 6.12 de `prueba-dan/` se usan tal cual).
