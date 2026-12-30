---
name: guion
description: Fase 2 de producción del canal Crónicas del Entrenador / Trainer Chronicles. Escribe el guion bilingüe (ES latino neutro + EN americano) de un vídeo a partir de su ficha aprobada, dividido en escenas con indicaciones visuales, rótulos, música y efectos. Úsala cuando la ficha esté aprobada y el usuario pida el guion ("guion del 001", "pasamos al guion", "guiones del 2 al 4").
---

# Fase 2: guion

El resultado es `videos/<NNN>-<nombre>/guion.md`, que **Vicente tiene que aprobar**.
Sirve a la vez de texto para la voz (ElevenLabs) y de plan de escenas para las fases de imágenes, clips y montaje.

## Requisitos previos
- `ficha.md` con `Estado: ✅ aprobada`. Si no lo está, para y pide la aprobación.
- Lee `canal/BIBLIA.md`: §4 estructura, §7 datos y precios, §8 narrador, §10 música, §11 montaje y §12 títulos.
- Lee `canal/ESTILO_VISUAL.md` para saber qué escenas son ilustración, clip realista o carta.

## Reglas de contenido
1. **Solo se afirma lo que está en la ficha.** Los datos marcados ⚠️ se dicen con prudencia ("según algunas fuentes…") o no se dicen. Las decisiones de Vicente en la ficha mandan.
2. **Estructura:** los bloques en el orden y con el reparto de pesos aprobados en la ficha. No copies la estructura del vídeo anterior: BIBLIA §4, "Variedad entre vídeos".
   - **El vídeo va de cartas (desde #004, BIBLIA §4).** Cada bloque parte de una carta (foto real en pantalla) y cuenta la historia que explica su valor: el momento del anime o del juego que refleja, su diseño, su tirada, su venta. Un dato de anime, juego o diseño que no se pueda atar a una carta no entra.
   - **Prohibido el bloque de presentación:** nada de "Número 00X de la Pokédex nacional… mide… pesa… evoluciona en el nivel…" ni de "pero antes, déjame presentarte…". Si un dato básico hace falta, se dice de pasada, dentro de la historia de una carta.
   - **Sin frases fijas (desde #004):** antes de terminar, compara la primera frase, la última, las transiciones entre bloques, la llamada a suscribirse y los títulos de capítulo con los `guion.md` de los 2 vídeos anteriores. Si alguna se repite o se parece mucho, reescríbela.
3. **Duración:** unas **150-160 palabras por minuto** en ES (Mario ~159). En EN, Dan habla a ~157 palabras/min (medido en #003), así que las dos versiones duran casi lo mismo.
4. **Precios:**
   - EN: dólares, tal como vienen de la fuente.
   - ES: dólares convertidos a euros con el tipo de cambio del día, redondeados y con "unos". En las ventas récord se dicen las dos cifras (dólares y, justo después, euros).
   - ES: **la voz siempre menciona los euros.** Nunca se dice una cifra solo en dólares, y en un "antes y después" se comparan **euros con euros** ("de unos 830 euros a unos 14.200 euros"). Fallo de #003 (6.4, 6.5, 6.6), marcado por Vicente.
   - Al principio del bloque de cartas va un rótulo con la **fecha de los precios**.
5. **La promesa elegida en la ficha manda.** El guion existe para cumplir lo que prometen el título y la miniatura (BIBLIA §4, "Retención").
6. **Terminología oficial de cada idioma:** movimientos, lugares, personajes (Ciudad Celeste / Cerulean City, Excavar / Dig). En ES no se citan títulos de episodios del anime si no están confirmados en el doblaje latino.
7. **Revalorización (desde #004, BIBLIA §7):** usa la tabla "Tendencia y revalorización" de la ficha para contar cómo se ha movido el precio (ES: "en mayo se pagaban unos dos mil euros; en septiembre, más de siete mil; y la última, el 6 de diciembre, unos tres mil quinientos"; en ES siempre euros con euros, BIBLIA §7). Es un buen giro y una buena razón para seguir viendo. Pero **nunca** digas "compra", "vende", "es buena inversión" ni des precios objetivo. La primera vez que el guion hable de revalorización, el narrador añade una frase natural, redactada de nuevo en cada vídeo, de que no es un consejo de inversión, y la descripción lleva la advertencia.

## Formato del ranking (desde #004, BIBLIA §4, notas de Vicente del 15-12-2026)
- El vídeo es un **top 5-7 cartas** contado **del 7 al 1**, con la tabla de precios difuminada que se va desvelando (escena `ranking`). El gancho la enseña difuminada con la cifra del nº 1 tapada.
- **Cada carta responde "¿qué la hace especial?"** por dos lados: su historia (anime, juego, diseño o curiosidad) y la propia carta (holo, arte, rareza y población PSA: cuántas certificadas y cuántas en PSA 10).
  - **La población PSA se cuenta en todas las cartas del top** (Vicente, 19-12-2026): cuántas hay graduadas y cuántas en el grado máximo, en una frase sencilla ("De unas mil trescientas, solo treinta y cinco tienen un diez"). Si la copia del récord no tiene la nota máxima, di si hay copias mejores: **si no hay ninguna mejor, esa es la razón de su precio** aunque sea un 6; si las hay (como la Snap Charmander de #004), es una señal de alerta que se cuenta.
- ✅ **Desde #005 (aprobado por Vicente, 20-12-2026):** el bloque va **después del nº 1**, como «¿Qué podría deparar el futuro?», y el gancho lo promete: «vamos a ver las 7 más caras y, además, algunas que podrías tener tú y que podrían revalorizarse en el futuro». Justo después del nº 1, una frase de enlace. Ver BIBLIA §4.
- **Bloque "las que puedes tener en casa"** (hasta #004 iba entre el nº 4 y el nº 3): 2-3 cartas asequibles que se están calentando, cuánto valen y cómo reconocerlas. **Nunca** se recomienda comprar; se dice que no es un consejo de inversión.
- Cada evolución de precio va en un gráfico con la foto de la carta y tramos verdes (sube) y rojos (baja).
- Visuales: sobre todo fotos de cartas, tabla y gráficos. Las escenas ILU de cera son pocas; los momentos de historia (anime, juego) van como CLIP o imagen realista.

## Reglas de retención (desde #002, BIBLIA §4)
Inspiradas en las lecciones de un creador de vídeos largos con éxito (vídeo que pasó Vicente).

1. **Primeros 15 segundos = gancho + promesa, y la primera carta empieza antes del segundo 15** (desde #006, análisis del 30-12-2026: la mitad del público sigue yéndose antes del 0:30).
   - Máximo **unas 40 palabras** antes de la primera carta (`comprobar-guion.py` avisa). Las cartas de casa se prometen ahí en una frase corta y se recuerdan a mitad del vídeo.
   - Arranca con el dato o la escena de la promesa.
   - Una sola frase dice que lo más fuerte llega al final. Nada de listar lo que viene carta por carta (el 1.2 de #004 duraba 12 s).
   - Nada de presentaciones.
2. **La primera promesa se cumple pronto.** En el **primer minuto** el espectador recibe una parte real de lo que prometen el título y la miniatura (el qué); el resto (el cómo, el porqué, el récord) se guarda para después. **Antes del minuto 2** se ha contado ya una carta entera con su historia: en #001, quien pasaba del minuto 2 se quedaba hasta el final.
3. **Bucle abierto a mitad del vídeo.** Entre el 40 % y el 60 % del vídeo, una frase que recuerde lo que falta ("y lo de la foto, aún no lo he contado entero…"), para mantener el interés hasta el bloque de cartas.
4. **Cada minuto necesita una razón para seguir:** un **giro**, una **sorpresa**, una **historia** o un **dato útil**. Si un minuto no tiene ninguno, se reescribe o se recorta.
5. **Giros:** al menos uno por bloque, con un "pero…" o un "sin embargo…" que cambie lo que el espectador creía.
6. **Claridad:** todo término de coleccionista o de juego (PSA 10, 1ª edición, shadowless, reverse holo, VGC, competitivo…) se explica en una frase corta **la primera vez** que sale. Mucha gente no colecciona cartas. **Excepción (Vicente, 26-12-2026, desde #005): qué es PSA y qué es un PSA 10 ya no se explica**; el público del canal ya lo sabe.
7. **Sin resumen final.** Prohibido "en resumen", "para terminar", "en conclusión", "y eso es todo" o similares: le dicen al espectador que puede irse.
8. **El cierre crea una necesidad nueva.** La pregunta final tiene que tener sentido **en los dos idiomas**: si se adapta al EN, comprueba que sigue encajando con el Pokémon (en #003, "Red or Blue?" no pegaba, porque Venusaur no sale en ninguna de esas portadas).
   - El adelanto del siguiente Pokémon es una **pregunta abierta concreta** que solo se resuelve en su vídeo ("…y su evolución esconde una carta que casi nadie sabe que existe"), no "el próximo es Ivysaur".
   - Después, la llamada a suscribirse, en una frase.
9. **Lo mejor, al final, pero anunciado.** La carta o la venta más espectacular se queda para el final del bloque de cartas, y se ha anunciado en el gancho.

## Reglas de estilo (narrador, BIBLIA §8)
- **Visuales sin personas:** nada de niños ni jugadores; las escenas se centran en Pokémon (BIBLIA §5).
- Narrador **cercano**: habla al espectador ("¿sabías que…?", "si alguna vez…"). Es un fan adulto que sabe mucho y lo cuenta con ganas.
- **Humor puntual y sutil**: 1 o 2 guiños por bloque como mucho, con ironía suave. **Nada de chistes de meme ni de jerga** ("Un ídolo", "Goals"): no encajan con el tono documental (ver BIBLIA §8).
- **Sin frases fijas** de saludo ni despedida. Se empieza directamente con el gancho.
- Frases cortas, fáciles de decir en voz alta. Nada de paréntesis ni listas: es texto hablado.
- Los números se escriben como se dicen cuando haya duda ("809.943 dólares", "unos 700.000 euros").
- **ES latino neutro**: nada de "vosotros" ni de expresiones de España ("guay", "flipar", "mola"). Se usa "ustedes" o se habla de tú al espectador.
- **EN americano**: el guion se **adapta**, no se traduce. Los chistes y las expresiones se reescriben para que suenen naturales.
- **El cierre** incluye el adelanto del siguiente Pokémon de `videos/PLAN.md` y una llamada a suscribirse, dentro de la narración.
- **Petición a mitad del vídeo (desde #003 v2, BIBLIA §4):** hacia el minuto 2-3, justo después de la primera carta completa, una frase corta y sincera: el canal acaba de empezar, si te está gustando, un "me gusta" y suscribirte nos ayuda muchísimo. Redáctala distinta en cada vídeo; márcala en el mapa minuto a minuto.

- **Notas graduadas (Vicente, 27-12-2026, desde #006):** di la frase completa, con la nota y el total: "tienen un PSA 10 treinta cartas, de las cuatrocientas cincuenta que se han enviado a gradear". No basta con "un diez lo tienen treinta". Alterna "revisadas" y "gradeadas". En EN, "a PSA 10".
- **Nada de "la mitad menos":** se dice "casi a la mitad" o "un poco más de la mitad".
- **Cada frase tiene que entenderse sola.** Si se guarda algo para el siguiente vídeo, se dice claro ("quien quiera ver la de Charizard, que esté atento a nuestro próximo video"), no con un argumento rebuscado.

## Formato de `guion.md`

Cabecera:
```markdown
# Guion · #<NNN> <Nombre>
> Estado: pendiente de aprobación · Escrito el <fecha> · Tipo de cambio usado: 1 € ≈ <x> $ (<fuente/fecha>)
> Duración estimada: ES ~<min> (<palabras> palabras) · EN ~<min>
```

Cada bloque lleva un título con el tiempo aproximado, y dentro van las **escenas numeradas** (`1.1`, `1.2`…). Cada escena dura entre 5 y 25 segundos de narración y tiene este formato:

```markdown
### 1.1 · <nombre corto de la escena>
- **Visual:** `ILU` | `ILU-FONDO` | `CLIP` | `CARTA` | `GRAFICO` — descripción de lo que se ve
- **Cámara:** movimiento en Remotion (zoom lento, recorrido, parallax, cortes rápidos…)
- **Rótulo:** ES "…" / EN "…" (solo si hay un dato clave)
- **Sonido:** música (ambiental / épica / tensión) y efectos (pasos, viento, whoosh…)

**ES:** texto que dice Mario.

**EN:** texto que dice Dan.
```

Tipos de visual:
- `ILU`: ilustración crayón nueva con el Pokémon (fase 4).
- `ILU-FONDO`: fondo reutilizable de la biblioteca, sin Pokémon o con un elemento sencillo.
- **Ritmo de imágenes (desde #002):** unas **6 ilustraciones más que en #001**, en torno a 23-25 en un vídeo de 9-10 min.
  - Cada imagen debe estar en pantalla unos **10-12 s como máximo**. Las escenas de más de ~15 s llevan 2 ilustraciones (dos `ILU` en la misma escena, p. ej. plano general y detalle).
  - Lo pidió Vicente tras #001: más cambios de imagen, ritmo de documental de YouTube.
  - Coste: unos +9 créditos de Higgsfield por vídeo.
- `CLIP`: clip realista de MAGI-2 (fase 5). Como mucho 1-2 momentos por vídeo.
- `CARTA`: foto real de la carta, con la animación de cartas de Remotion. **Nunca se genera con IA.**
- `GRAFICO`: rótulo o gráfico animado en Remotion (ficha, comparativa de precios…).

Al final del guion van:

**Mapa minuto a minuto** (obligatorio):
| Minuto | Escenas | Razón para seguir (giro / sorpresa / historia / dato útil) | Promesa o bucle abierto |
|---|---|---|---|
| 0:00-0:30 | 1.1-1.2 | … | Gancho + mapa del vídeo |
| 0:30-1:30 | … | … | Primera parte de la promesa cumplida |
| … | … | … | … |
Si alguna fila queda vacía, reescribe ese tramo antes de enseñar el guion.

Un **resumen de producción**:
- lista de ilustraciones nuevas, indicando cuáles se pueden reutilizar;
- lista de clips realistas;
- lista de cartas, con la URL de la imagen real (de la ficha);
- palabras y duración por idioma.

## Al terminar
0. **Revisión antes de enseñarlo (obligatoria desde #003):**
   - ejecuta `python3 herramientas/comprobar-guion.py <video>` y corrige todos los avisos (o justifica por escrito en `estado.md` los que no sean fallo);
   - lanza el agente `revisor-guion` con la carpeta del vídeo y corrige todo lo que marque;
   - comprueba tú, escena a escena, que cada `CLIP`/`ILU` muestra exactamente lo que dice la voz (forma, rival, lugar) y que cada `Rótulo` dice la misma cifra que la voz, en ES con su "≈ X€";
   - **en un "antes y después" de precios, en ES las dos cifras van en euros** (euros con euros; los dólares solo como dato original de una venta récord, seguidos de su conversión);
   - nada de fechas relativas ("hace una semana"): el vídeo se publica días después;
   - nada de absolutos ("en el mundo", "solo existen") si la ficha no lo dice tal cual.
1. Guarda el guion, actualiza `estado.md` y haz commit y push.
2. **Pega el guion completo en la conversación** (ES y EN, con todas las escenas), además de dejarlo en GitHub: Vicente lo revisa en el propio chat. Antes del guion, pon un resumen corto: duración, la promesa que cumple, coste estimado de producción y los puntos en los que necesitas su opinión. Pega también el mapa minuto a minuto.
3. **Para y espera la aprobación.** Cuando la dé, marca `Estado: ✅ aprobado` y ofrece pasar a títulos y miniaturas.
