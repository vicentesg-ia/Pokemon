---
name: investigacion
description: Fase 1 de producción del canal Crónicas del Entrenador / Trainer Chronicles. Investiga un Pokémon (datos, diseño y origen, juegos, anime, fandom, cartas y precios) y redacta su ficha para aprobación. Úsala cuando el usuario pida empezar un vídeo, preparar la ficha o investigar un Pokémon por número o nombre (p. ej. "hacemos el 002", "/investigacion 25", "fichas del 2 al 4").
---

# Fase 1: investigación y ficha del Pokémon

El resultado es `videos/<NNN>-<nombre>/ficha.md`, que **Vicente tiene que aprobar** antes de pasar al guion.
La ficha es la única fuente de datos del guion: todo lo que no esté en ella no se puede afirmar en el vídeo.

## Antes de empezar

1. Lee `canal/BIBLIA.md`, sobre todo las secciones 4 (contenido y estructura) y 7 (investigación y datos).
2. Busca el Pokémon en `videos/pokedex.csv`: número, nombres ES/EN, tipos, generación, categoría y de quién evoluciona.
3. Crea la carpeta `videos/<NNN>-<nombre-en-minúsculas>/` con el número en 3 dígitos (4 a partir del 1000), por ejemplo `001-bulbasaur`.
4. Crea o actualiza `estado.md` en esa carpeta (plantilla al final) y cambia el estado en `videos/PLAN.md` a 🔎.

Si piden varios Pokémon ("fichas del 2 al 4"), haz cada uno completo y por orden, y preséntalos juntos para aprobarlos de una vez.

## Fuentes

| Qué | Fuente principal | Contraste |
|---|---|---|
| Datos, juegos, diseño, curiosidades | Bulbapedia (`bulbapedia.bulbagarden.net/wiki/<Name>_(Pokémon)`) | WikiDex (`www.wikidex.net/wiki/<Nombre>`) y `www.pokemon.com` |
| Terminología en español (movimientos, objetos, lugares) | WikiDex | — |
| Anime y doblaje latino | WikiDex (secciones de anime) | Bulbapedia |
| Cartas: listado e imágenes | `api.pokemontcg.io` (datos e imágenes oficiales de las cartas) | Bulbapedia (`<Name>_(TCG)`) |
| Precios en USD (los dos canales, desde #006) | TCGplayer y PriceCharting | — |
| Ventas récord y cartas graduadas | **130point.com** (agrega eBay, Goldin, Fanatics, Heritage…), vía captura de Vicente | PSA, Goldin, Heritage, Fanatics Collect, PriceCharting y noticias fiables si la venta fue mediática |
| Tendencia de precio (últimos 3-12 meses) | Historial de ventas de la ficha de PriceCharting (fecha, título y precio de cada venta) | Fanatics Collect, Goldin, Heritage, capturas de 130point |

### Cómo acceder desde el entorno cloud (aprendido con #001)
Bulbapedia, WikiDex, Cardmarket y PSA **bloquean el acceso automático** (403 o comprobación anti-bots), aunque estén permitidos en la red. Usa esto:
- **Datos de juego** (altura, peso, categoría, estadísticas, evoluciones, entradas de la Pokédex en español): CSV de PokeAPI en `https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv/` (`pokemon`, `pokemon_species_names` con idioma 7=es y 9=en, `pokemon_species_flavor_text`, `pokemon_evolution`, `pokemon_stats`).
- **Diseño, anime, trivia y fandom:** la herramienta `WebSearch`, que resume Bulbapedia, Wikipedia, Serebii, etc. y devuelve URLs citables. Lanza varias búsquedas en paralelo, una por tema.
- **Cartas e imágenes oficiales:** `https://api.pokemontcg.io/v2/cards?q=name:<nombre>&pageSize=100`. Incluye la imagen (`images.large`) y precios de TCGplayer (USD, por variante) y Cardmarket (EUR, `trendPrice`, `reverseHoloTrend`…). Solo tiene cartas en inglés.
- **Precios graduados y cartas japonesas:** PriceCharting.
  - Búsqueda: `https://www.pricecharting.com/search-products?q=<nombre>&type=prices`. Las columnas son *Ungraded*, *Grade 7* y *Grade 8*, **no** PSA 10.
  - Ficha de cada carta (`/game/<set>/<carta>`): la tabla `full-prices` trae Ungraded, Grade 9, PSA 10, etc.
  - Los valores de *BGS 10 Black* son estimaciones: no usarlos.
- **Ventas récord:** ⭐ **[130point.com](https://130point.com)** es la fuente principal. Reúne ventas reales de eBay, Goldin, Fanatics Collect, Heritage, PWCC, etc.: busca el nombre, filtra *Sold* y ordena por *Price: High to Low*. Puede que no cargue automáticamente; en ese caso pide a Vicente una captura de las ventas más altas, o usa `WebSearch` en modo `extended` (p. ej. "<nombre> card record sale Goldin PSA").
  - **Lección de #001:** las cartas más caras suelen ser **promos japonesas raras** (concursos, revistas CoroCoro, Snap…), no las de los sets normales. PriceCharting y pokemontcg.io no las recogen bien. Búscalas siempre aparte.
  - Si una venta aparece en una sola web, búscala en otras antes de descartarla: el "Snap Bulbasaur de 200.000 $" parecía dudoso y era real. Una venta solo se da por buena si aparece en PSA Auction Prices, en una casa de subastas o en dos fuentes independientes.

### Reglas de verificación
- **Cada dato lleva su fuente** (URL) en la ficha. Si un dato no se puede verificar, no entra, o entra marcado como `⚠️ sin confirmar` para que Vicente decida.
- Los datos curiosos y de diseño (inspiración, diseñador, origen del nombre) deben aparecer en **dos fuentes**, o en una fuente oficial o una entrevista citada.
- Distingue **hechos** de **teorías de fans**. Las teorías pueden usarse, pero presentadas como tales.
- **Precios:** apunta siempre la fecha de consulta, la moneda, el estado de la carta (raw, PSA 9, PSA 10…) y si es precio de mercado o venta concreta.
- Si una web falla o bloquea el acceso, dilo en la ficha. No rellenes con memoria. Si el dato es importante para el vídeo, **pide a Vicente una captura** (la web, qué buscar y qué filtro poner) y sigue con el resto mientras llega.

## Qué investigar

1. **Lo básico:** número, tipos, categoría ("Pokémon Semilla"), altura, peso, generación y juego de debut, línea evolutiva (cómo y a qué nivel evoluciona), región o hábitat.
2. **Diseño y origen:** en qué animal, planta, objeto o mito se inspira, quién lo diseñó (si se sabe), origen del nombre en japonés, inglés y español, y cambios de diseño a lo largo del tiempo.
3. **Juegos:** papel en la saga (inicial, legendario, rareza…), momentos y mecánicas destacadas, su papel en el competitivo (VGC o Smogon, de forma resumida), formas especiales (Mega, Gigamax, regionales, variocolor).
4. **Anime y películas:** episodios o momentos icónicos y personajes con los que se asocia. Usa los nombres del **doblaje latino** para el canal ES.
5. **Fandom:** por qué es querido o famoso, memes, popularidad en encuestas oficiales (p. ej. Pokémon of the Year), merchandising icónico y controversias.
6. **Cartas (lo principal del vídeo desde #004, BIBLIA §4).** Empieza por aquí: los puntos 1-5 solo se investigan para explicar las cartas. Para cada carta candidata, busca **la historia que la explica**: qué momento del anime o del juego refleja su ilustración, quién la dibujó, por qué se imprimió poco, en qué concurso o revista salió, qué error tiene, por qué subió de precio.
   - las **3-5 cartas más icónicas** (primera aparición, ilustraciones famosas, promos);
   - las **3-5 más caras** con precio actual en **USD (TCGplayer/PriceCharting)** y su **conversión a euros** con el tipo de cambio del día (apúntalo en la ficha);
   - las **ventas récord** en subasta: carta, grado, precio, casa de subastas y fecha;
   - para cada carta, una **URL de imagen real** (pokemontcg.io, TCGplayer o la casa de subastas). **Nunca se generan cartas con IA.**
   - la **tendencia y revalorización** de las cartas del vídeo (ver abajo).

### ⛔ Regla del ranking: lista COMPLETA y comprobada antes del guion (lección de #004, 20-12-2026)
En #004 el top se armó con una lista parcial y con un **precio de guía** en la nº 7. Ya renderizado, una búsqueda completa demostró que faltaban 5 cartas con ventas de 15.000-53.000 $ y que el orden estaba mal desde la nº 3. **Inadmisible: no puede repetirse.** Por eso, en la fase 1, **antes de proponer el top**:

1. **Un solo prompt para Muse, el primero de la fase**, que pida **todas las ventas reales** del Pokémon (cualquier carta, cualquier idioma, cualquier fecha) por encima de un umbral (≈ 500 $ o la décima venta más alta que ya conozcas, lo que sea menor). Debe pedir:
   - **cada carta una sola vez**, con **su venta más alta**: nombre exacto, set, número, variante (reverse, 1ª edición, sello, idioma), empresa y nota, precio, **fecha**, plataforma, pujas, **nº de certificado** y enlace;
   - que busque en **130point, Goldin, Fanatics Collect (PWCC), Heritage, Alt y eBay vendidos**, no solo en guías de precio;
   - que **revise expresamente** las familias de variantes que suelen esconder récords: reverse holo de todas las eras (sobre todo e-Card y EX), Delta Species, promos japonesas (McDonald's, Pokémon Center, torneos), japonesas sin símbolo de rareza, 1ª edición, Shadowless, sellos (Toys R Us, prerelease, Pokémon Center), secretas, BGS Black Label y CGC Pristine;
   - que separe **cartas del juego (TCG)** de las que no lo son (Topsun, Topps, Carddass, pegatinas) y de las cartas de otro Pokémon;
   - que marque como dudosa toda venta borrada del historial, sin pago confirmado o con una sola puja.
2. **El criterio del ranking se fija antes de buscar** y se escribe en la ficha: «solo TCG, cada carta una vez, su venta más alta registrada». **Nunca un precio de guía** (PriceCharting, SCI, TCGplayer) como venta.
3. **Cada venta del top se confirma con fuente primaria:** captura de 130point o página del lote que vea yo o que me pase Vicente. Sin eso, no entra.
4. La tabla de la ficha recoge **las 10-15 primeras**, no solo 7, para ver que el corte es real.
5. **El guion no se escribe** hasta que Vicente aprueba esa lista completa.
6. El agente `revisor-guion` comprueba que ninguna cifra del vídeo (incluidas las asequibles) supere la venta de la nº 7: si una carta fuera de la lista vale más que una de dentro, la lista está mal.

### Para el ranking (desde #004, notas de Vicente del 15-12-2026)
- **Top 5-7 cartas por precio** (PSA 10 o la mejor venta verificada), con foto real de cada una y su edición comprobada.
- Para cada carta del top, **"¿qué la hace especial?"**: su historia (momento del anime, del juego, del diseño o una curiosidad) y sus características (holo, arte, rareza, **población PSA**: total certificadas y cuántas en PSA 10). Si la población PSA no es accesible, pide a Vicente una captura de psacard.com (pop report).
- **2-3 cartas asequibles que se están calentando** (que la gente pueda tener en casa o conseguir): precio sin graduar y en PSA 10, tendencia y cómo reconocerlas (sello, edición, detalles).
- Momentos de historia que merecen una imagen o clip realista (Higgsfield).

### Tendencia y revalorización (desde #004, decidido con Vicente el 13-12-2026)
Al público le interesa saber si una carta que puede tener en casa está subiendo ("ojo si tienes una de estas"). Para cada carta del cuerpo del vídeo, y para 2-3 cartas populares y asequibles aunque no sean las más caras:
- **Agrupa las cartas en 3 niveles**, porque mezclan mercados muy distintos:
  1. **cartas trofeo** (promos de concurso, poquísimas copias): solo el récord, no tienen "precio de mercado";
  2. **PSA 10 coleccionables** (vintage y secret rares): precio sin gradear, PSA 9 y PSA 10;
  3. **populares y modernas** (las que más se venden): precio sin gradear y PSA 10.
- **Evolución del precio:** precio de hace 6-12 meses, máximo reciente y precio actual, con fechas ("de ~2.400 $ en mayo a 8.500 $ en septiembre y 4.100 $ el 6 de diciembre"). Sale del historial de ventas de PriceCharting (filtra por grado en el título de cada venta) y de las casas de subastas.
- **Población PSA** (cuántas copias hay en PSA 10) y, si se encuentra, el porcentaje de copias que sacan un 10. Es lo que explica por qué una carta barata sin gradear vale mucho en PSA 10. PSA bloquea el acceso automático: búscalo con `WebSearch` o pide una captura a Vicente. Si no se encuentra, se dice.
- ⚠️ **Obligatorio desde #004 (lección de Vicente, 19-12-2026): población PSA de TODAS las cartas del top**, de la fuente primaria (psacard.com), no solo de 1-2. Es lo que explica el precio y lo que más curiosidad genera.
  - PSA nos bloquea (Cloudflare, 403). **Flujo acordado con Vicente:** en la fase 1, escribe **un prompt para Muse** (el asistente de Meta, que sí entra en PSA) con todas las cartas a la vez y dáselo a Vicente en un bloque de código. Vicente se lo pasa a Muse y te devuelve la respuesta.
  - El prompt pide, por carta: nombre tal como lo escribe PSA, total graduadas, copias en PSA 10 y PSA 9 (o en el grado máximo que exista), **enlace exacto de psacard.com** y fecha; "NO ENCONTRADO" si no está seguro, sin estimar. Indica la variante exacta (1ª edición, reverse, con sello…). Modelo: el de #004 (`videos/004-charmander/ficha.md`, sección de población).
  - Pide a Vicente que abra 2-3 enlaces al azar para comprobar los números. Un dato sin enlace de PSA no se usa (Muse puede inventar cifras).
  - Para cartas de Beckett (BGS), lo mismo con su pop report. Apunta en la ficha, por carta: total graduadas, cuántas en el grado máximo, cuántas por encima de la copia del récord, y fecha de consulta.
- **Liquidez:** cuántas ventas hubo en los últimos 90 días, si el dato está.
- **Señales de alerta**, que el vídeo debe contar: un récord muy por encima de las ventas anteriores (mercado fino o especulativo), una población enorme (miles de PSA 10) que limita el techo, una caída reciente después de un pico.
- **Cada cifra con fecha y fuente.** Un récord solo se da por bueno si aparece en una casa de subastas, en PSA Auction Prices o en dos fuentes independientes.
- **Datos que vienen de otra IA** (p. ej. Muse, de Meta): se tratan como pistas, nunca como fuente. Se comprueban uno a uno. Lección del 13-12-2026: Muse dio un "récord de 216.000 $" para la Charmander reverse de Legendary Collection en PSA 10, y la venta más alta que se pudo encontrar era de 22.200 $. Al final, la captura de 130point de Vicente (18-12-2026) demostró que **la venta era real** (dos copias a 216.000 $ en Fanatics, 21-09-2026): las búsquedas no la encontraban. La regla es la misma en los dos sentidos: ni se da por buena ni se descarta sin una fuente primaria; si falta, se pide la captura.
- **Sin consejos de inversión.** En la ficha y en el vídeo se cuentan datos y tendencias, nunca "compra", "vende", "zona de entrada" ni precios objetivo. Ver BIBLIA §7.

## Propuesta editorial

Con los datos, propón:
- **Ángulo del vídeo:** la idea central que hace interesante a este Pokémon, en una frase.
- **Gancho inicial:** 2-3 opciones para los primeros 15 segundos (unas 40 palabras; BIBLIA §4).
- **3 ideas de promesa (packaging primero):** antes del guion se decide qué promete el vídeo. Cada idea es **título + concepto de miniatura** que se complementan sin repetirse (ver la skill `titulos-miniaturas`).
  - El título lleva siempre "carta" y una cifra (desde #006, BIBLIA §12).
  - Ejemplo: título "Bulbasaur: la foto más cara de la historia de Pokémon" y en la miniatura la carta real con "US$809.943".
  - Tienen que generar curiosidad y no describir, y la promesa se tiene que poder cumplir con los datos de la ficha.
  - Vicente elige una. El guion se escribe para cumplirla, y la fase 3 parte de ella (allí se generan las imágenes y se afinan los textos).
- **Reparto de bloques:** propón las **3-5 cartas del cuerpo del vídeo en orden de tensión creciente**, con la historia (anime, juego, diseño o la propia carta) que abre cada una, y la carta récord del final (BIBLIA §4). Sin bloque de presentación.
- **Orden y variedad (desde #004):** ordena los bloques del medio según lo más fuerte de este Pokémon y **compara la estructura con la de los 2 vídeos anteriores** (sus `guion.md`): orden, tipo de gancho, títulos de capítulo y cierre. Cambia al menos una de esas cosas y dilo en la ficha en una línea ("Diferencia con #002 y #003: …"). Ver BIBLIA §4, "Variedad entre vídeos".
- **Duración estimada:** entre 5 y 15 minutos o más, según cuánto dé de sí.
- **Momentos para clips realistas:** 1-2 candidatos (un clip de 5-10 s y otro de 10-15 s).
- **Hábitats y escenas** para las ilustraciones: lista corta, para reutilizar fondos de la biblioteca.

## Plantilla de `ficha.md`

```markdown
# Ficha · #<NNN> <Nombre ES> (<Nombre EN>)

> Estado: pendiente de aprobación · Investigado el <AAAA-MM-DD>

## Ángulo del vídeo
<una frase>

## Ganchos propuestos
1. …
2. …

## Ideas de promesa (título + miniatura)
| # | Título ES / EN | Miniatura (imagen + texto ES / EN) | Qué promete y dónde se cumple en el vídeo |
|---|---|---|---|
| P1 | … | … | … |
| P2 | … | … | … |
| P3 | … | … | … |

## Datos básicos
| Campo | Valor | Fuente |
|---|---|---|

## Diseño y origen
- <dato> — [fuente](url)

## Juegos
## Anime y películas
## Por qué lo adora el fandom
## Cartas
### Más icónicas
| Carta | Set / año | Por qué es icónica | Imagen | Fuente |
### Más caras (precios a <fecha>)
| Carta | Estado | USD (TCGplayer/PriceCharting) | ≈ EUR (conversión) | Imagen | Fuentes |
### Ventas récord
| Carta | Grado | Precio | Casa de subastas | Fecha | Fuente |
### Tendencia y revalorización (precios a <fecha>)
| Nivel | Carta | Sin gradear | PSA 10 | Hace 6-12 meses → máximo → hoy | Población PSA 10 | Señal (subiendo, corrigiendo, especulativa…) | Fuentes |

## Estructura propuesta
| Bloque | Peso | Por qué |
Duración estimada: <min>

## Momentos para clips realistas
## Escenas e hábitats para ilustraciones
## Dudas y datos sin confirmar
## Fuentes consultadas
```

## Al terminar

1. Guarda `ficha.md`, actualiza `estado.md` ("Ficha lista, pendiente de aprobación") y haz commit y push.
2. Presenta a Vicente **un resumen corto en el chat**: ángulo, ganchos, **las 3 ideas de promesa (para que elija una)**, 3-4 datos estrella, cartas top con precio, duración y dudas. Incluye el enlace a la ficha. No pegues la ficha entera.
3. **Para y espera la aprobación.** Aplica sus correcciones a la ficha. Cuando la apruebe, márcala como `Estado: aprobada` en la cabecera y en `estado.md`, **apunta la promesa elegida** en la ficha y ofrece pasar al guion.

## Plantilla de `estado.md`

```markdown
# Estado · #<NNN> <Nombre>

| Fase | Estado | Fecha | Notas |
|---|---|---|---|
| 1. Ficha | ⏳ / ✅ | | |
| 2. Guion | | | |
| 3. Títulos y miniaturas | | | |
| 4. Ilustraciones | | | |
| 5. Clips realistas | | | |
| 6. Audio | | | |
| 7. Montaje | | | |
| 8. Revisión | | | |
| 9. Publicado | | | |

## Créditos gastados
| Fase | Higgsfield | ElevenLabs |

## Notas
```

## Lección de #001: comprueba la edición de cada foto de carta
- Las imágenes de pokemontcg.io del Base Set (`base1/<n>_hires.png`) pueden ser de **1ª edición** aunque se usen como "ilimitada".
- Antes de usar una foto, mírala: la 1ª edición lleva el sello "Edition 1" a la izquierda, bajo la ilustración.
- Para la ilimitada usa la ficha de PriceCharting del set normal (`pokemon-base-set/<carta>-<n>`).
