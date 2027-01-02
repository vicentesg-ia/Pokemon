# Estado · #006 Charizard

> Publicación prevista: EN dom 3-1-2027 20:00 · ES lun 4-1-2027 23:00 (`canal/CALENDARIO.md`). ⚠️ Muy justo: la ficha se empezó el 1-1. Vicente mantiene las fechas (1-1).

| Fase | Estado | Fecha | Notas |
|---|---|---|---|
| 1. Ficha | ✅ Aprobada | 2027-01-01 | Top 7 aprobado por Vicente; "Disco" fuera |
| 2. Guion | ✅ Aprobado | 2027-01-01 | v2; `comprobar-guion.py` sin avisos y revisor aplicado |
| 3. Títulos y miniaturas | ✅ T1 y M1 elegidos | 2027-01-02 | 3 miniaturas ES/EN con fotos reales, 0 créditos; subir las 3 a "Probar y comparar" |
| 4. Ilustraciones | ✅ No lleva | 2027-01-01 | Solo cartas reales (Vicente) |
| 5. Clips realistas | ✅ No lleva | 2027-01-01 | Solo cartas reales (Vicente) |
| 6. Audio | ✅ Aprobado | 2027-01-02 | ES 9:25, EN 9:28. Música y efectos aprobados |
| 7. Montaje | ⏳ Render en curso | 2027-01-02 | 28 escenas, 76 planos. ES 9:38, EN 9:41 |
| 8. Revisión | | | |
| 9. Publicado | | | |

## Créditos gastados
| Fase | Higgsfield | ElevenLabs |
|---|---|---|
| 6. Audio (voz) | 0 | 18.205 |
| 6. Audio (pruebas y arreglo de PSA) | 0 | 2.935 |
| 6. Audio (música y efectos) | 0 | 1.868 |
| 7. Montaje | 0 | 0 |

## Notas
- 1-1: Vicente pide un vídeo muy cuidado (título, miniatura e investigación): puede ser el punto de inflexión del canal.
- 1-1: PriceCharting y Fanatics dan 403 también con el agente `web-fetch` (con #005 aún se leían).
- 1-1: Vicente quiere el título más potente, con la carta más cara (T1 en la ficha). Aparece una japonesa Black Label de 518.500 $: Base Set 2 baja al corte. Logan Paul: 150.000 $ por su Charizard; la compra millonaria fue un Pikachu.
- 1-1: hallazgo de Claude en las fotos de Goldin: la japonesa sin símbolo (1.232.200 $) lleva impresos los datos de Machoke.
- 1-1: Vicente aprueba añadir a la red del entorno 2 direcciones de Goldin (datos y fotos de lotes). Los lotes de Goldin ya se abren con Playwright.
- 1-1: la segunda respuesta de Muse cambia el top: entran las dos Gold Star japonesas (6 y 7) y Shadowless pasa al 8.
- 1-1: **Vicente: no gastar en clips ni ilustraciones sin Pokémon.** Nada generado, 0 créditos. Miniaturas: se rehacen el 2-1 ("super top y visual"). Las escenas 2.1, 7.3, 8.1, 8.3 y 10.2 van con cartas reales.
- **2-1-2027 · PSA en la voz ES:** Vicente oyó «piseá» en la 4.1 y pide que se diga «PE-ESE-Á» (no quitar la sigla). Las 16 menciones medían 0,28-0,44 s. Grafía nueva «pe-ese-á» en `textos.json`; `comprobar-siglas.py` mide ahora duración y «pe» (aprueba #005, suspende las 16). Muestra: `audio/pruebas/ES-4.1-corregida.mp3`, pendiente de su visto bueno. Pruebas: 1.424 créditos de ElevenLabs.
- **2-1-2027 · PSA arreglado:** Vicente pide regrabar las 12 frases. Las 16 menciones pasan `comprobar-siglas.py`. 7.4 usa el final de la 2.2; 5.2, 9.2 y 9.3 van aceleradas un 8-15 %. 1.511 créditos de ElevenLabs. Pendiente: que Vicente las escuche.
- **2-1-2027 · Shorts:** Vicente quiere **3 Shorts de Charizard** (no 2), y se proponen solo al final, con el vídeo largo ya aprobado. Hay que buscar hueco para el tercero en `canal/CALENDARIO.md`.
