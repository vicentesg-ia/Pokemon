# Audio · #003 Venusaur v2 (ElevenLabs)

Versión 2 (13-12-2026), centrada en las cartas. El audio de la versión anterior está en `v1/`.

Lienzo de ElevenLabs: flow `ElQibEludywsQCZBR3ig` (los session_id están en `sesiones.json`).

## Voz (eleven_v4, 1 toma por escena)
| Idioma | Voz | Archivos | Duración |
|---|---|---|---|
| ES | Mario (`tomkxGQGz4b1kE0EM722`) | `es/<escena>.mp3` (28) | 8,7 min |
| EN | Dan (`XA3P1cj7XJexe6Zq0ATX`) | `en/<escena>.mp3` (28) | 8,9 min |

- Textos enviados a la voz: `textos.json`. ES con cifras en palabras, "pe ese a" sin coma, "ciento cincuenta y uno" y "Ve Max"; EN con "one fifty-one", "V-Max" y "PSA tens". El certificado se lee dígito a dígito en los dos idiomas.
- Duraciones por escena: `duraciones.json`. Sin silencios de más de 0,7 s.
- Nota técnica: el estado de ElevenLabs recorta el `prompt` a 200 caracteres; para emparejar audio y escena se usa el principio del texto.

## Música y efectos
Reutilizados de la biblioteca (`assets/audio/`): música ambiental y épica; efectos rayo-solar, whoosh, contador, impacto, shimmer, crayon, balanza, fuegos-artificiales, consola-8bit, llamas, latigo, retumbe, pagina, grillos, reloj, redoble, lluvia. Nada nuevo.

## Créditos de ElevenLabs
Voz ES + EN: **~8.200** (con el 50 % de descuento de lanzamiento del MCP). Saldo tras la v2: 17.535 de 131.000 (se renueva el 22-12-2026).
