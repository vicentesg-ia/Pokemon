---
name: titulos-miniaturas
description: Fase 3 de producción del canal Crónicas del Entrenador / Trainer Chronicles. Propone 3 títulos con gancho variable (ES y EN) y 3 miniaturas (2 realistas y 1 mixta crayón + realista) con texto exacto en los dos idiomas, para que Vicente elija. Úsala cuando el guion esté aprobado y el usuario pida títulos o miniaturas.
---

# Fase 3: títulos y miniaturas

Requisito: `guion.md` aprobado. Lee BIBLIA §12 y `canal/ESTILO_VISUAL.md`.
**Parte de la promesa elegida en la ficha** (sección "Ideas de promesa"): aquí se afina y se generan las imágenes, pero la idea ya está decidida.

## Títulos
- **Formato obligatorio: `<Nombre>: <gancho> · Nº <NNN>`** (EN `· No. <NNN>`), con el nombre como primera palabra. **Nunca "#"**, para que no se convierta en hashtag (BIBLIA §12).
- **Siempre "carta" / "card" y una cifra en el título** (desde #006, BIBLIA §12), en las 3 opciones. La miniatura no repite esa cifra.
- **3 opciones** con gancho variable, cada una en ES y EN. Se adaptan a cada idioma, no se traducen.
- Ganchos que funcionan: la cifra más llamativa (precio récord), el misterio del Pokémon y la historia emocional.
- Hasta unos 70 caracteres. Sin clickbait falso: todo lo que promete el título tiene que estar en el vídeo.
- **No** usar "Pokémon" como marca del canal, pero sí se puede nombrar al Pokémon y a la franquicia en el título.

## Reglas de packaging (desde #002)
Basadas en las lecciones que pasó Vicente. El packaging es una **promesa**, no una descripción.

1. **Título y miniatura se complementan, nunca se solapan.**
   - El texto de la miniatura **no repite** ninguna cifra ni idea del título: añade lo que falta.
   - Juntos cuentan la historia. Ejemplo:
     - ❌ título "Bulbasaur: una foto suya se vendió por 700.000€" + miniatura "700.000€" (el error de #001);
     - ✅ título "Bulbasaur: la foto más cara de la historia de Pokémon" + miniatura con la carta y "700.000€".
2. **Curiosidad, no descripción.** "Bulbasaur: historia y cartas" describe. "Bulbasaur: el nº 1 que casi nadie elige" crea una tensión que el cerebro quiere resolver.
3. **Contraste.** Lo que rompe lo esperado engancha: algo barato que vale una fortuna, algo famoso que nadie elige, un dato que contradice lo que todo el mundo cree.
   - Con moderación: no más de 1 de cada 3 títulos con "nadie", "secreto" o "la verdad".
4. **Promesa alcanzable.** Todo lo que se promete se cumple en el vídeo, y la primera parte en el primer minuto (skill `guion`).
5. **Pocos elementos:** Pokémon + 1 objeto (carta o elemento clave) + flecha o señal + 2-4 palabras. Nada más.
6. **Comprobación en móvil:** cada miniatura se mira también a **320×180**, el tamaño real en el móvil. Si el texto no se lee de un vistazo o el Pokémon no se reconoce, se simplifica.

## Miniaturas
- **3 opciones:** 2 **realistas** y 1 **mixta** (mitad dibujo en crayón y mitad realista, con texto en crayón).
- Cada miniatura lleva **de 2 a 4 palabras en grande** y se hace en **ES y EN** con la misma imagen.
- Las cartas no aparecen generadas con IA en la miniatura. Si hace falta una carta, se usa una foto real.
- Sin personas: solo Pokémon.
- **Consolas, cajas y objetos reales (lección de #003):** se dibujan genéricos (sin logos, marcas ni letras), pero con la **forma y la orientación de la consola real** de la que habla el vídeo. Antes de generar, comprueba en la ficha qué consola es y descríbela en el prompt: Game Boy y Game Boy Color, **verticales** (pantalla arriba, cruceta y botones debajo); Game Boy Advance, **horizontal** (pantalla en el centro, botones a los lados); Nintendo DS, dos pantallas plegable; Switch, horizontal con mandos a los lados. En #003 el juego era de Game Boy Color y la miniatura mixta salió con una consola horizontal tipo Game Boy Advance: Vicente lo detectó y hubo que rehacerla. Al revisar las miniaturas, compara la consola con la ficha.

### Composición preferida (decidida en #001)
- Cuando la carta más cara es el gancho: **foto real de la carta grande a la izquierda** (girada, con borde y brillo dorado), **Pokémon realista grande a la derecha** y **el precio con una flecha que señala la carta**. Es `herramientas/miniatura-carta.js`.
- **No hace falta poner el nombre del Pokémon** en la miniatura: va en el título.
- **Los dos en dólares (desde #006, BIBLIA §7):** miniatura ES "US$50.400", título ES "50.400 dólares"; EN "$50,400". Nunca "$" a secas en ES: en varios países son pesos. (Los ejemplos en euros de esta skill son de #001.)

### Proceso
1. **Imágenes base sin texto**, con Nano Banana 2 (16:9, 2k, unos 1,5 créditos cada una).
   - Usa como `image_references` el fotograma realista aprobado (`4bbabd0d-c598-4b72-a197-10ecc69469c1`) y, para la mixta, también la referencia crayón (`541a117f-83ca-49de-8208-989a96fb548d`).
   - Pide **hueco vacío a la izquierda** para el texto y "No text, no letters".
2. **Descarga** las imágenes (cloudfront), redúcelas a 1920×1072 JPG en el scratchpad y **revísalas tú** con Read antes de seguir.
3. **Texto**: edita la tabla `T` de `herramientas/miniaturas.js` (textos ES/EN, estilo `real` o `crayon`) y ejecuta
   `node herramientas/miniaturas.js <miniaturas.json> <carpeta-miniaturas>`. El JSON (en el scratchpad) define cada miniatura: `{"r1": {"img": "r1.jpg", "style": "real", "es": ["LÍNEA 1", "LÍNEA 2", "PRECIO"], "en": [...]}}`, con `img` relativa al JSON. El script incrusta las imágenes como data URI.
   Para la composición M4 (carta real + flecha + Pokémon), usa `node herramientas/miniatura-carta.js <fondo.jpg> <carta> <carpeta> <prefijo> "<precio_es>" "<precio_en>"`.
   - Estilo `real`: Anton blanco con contorno negro y la cifra en amarillo.
   - Estilo `crayon`: Cabin Sketch con trazo grueso, verde oscuro y rojo.
4. **Revisa las 6 imágenes** (hoja de contactos) y corrige solapes antes de enseñarlas. Lección de #001: el texto no puede tapar al Pokémon ni el dibujo.
   - Haz también una **hoja a 320×180** (`ffmpeg ... -vf scale=320:180`) y mírala con Read. Si algo no se lee, simplifica.
   - Comprueba cada pareja título-miniatura con la regla 1 (sin solapes).
5. Guarda los JPG en `videos/<NNN>/miniaturas/` (no subas los PNG base, que pesan mucho: apunta los job_id) y escribe `titulos-miniaturas.md`.
6. Presenta los títulos en una tabla, con la miniatura con la que hace pareja cada uno, y **envía las miniaturas como archivos** al chat. Vicente elige el título y la miniatura principal. Apunta la elección y marca la fase como ✅.
7. **Probar y comparar (obligatorio desde #004, análisis del 13-12-2026):** Vicente sube **las 3 miniaturas** a "Probar y comparar" **en los dos canales** (Studio → el vídeo → Miniatura → "Probar y comparar"). YouTube las enseña a distintas personas y se queda con la que más tiempo de visualización consigue. Por eso las 3 tienen que estar terminadas al mismo nivel, no 1 buena y 2 de relleno.
   - Las variantes tienen que encajar todas con el título elegido (sin solapes).
   - Dale los archivos y recuérdaselo en la guía de subida.
   - El resultado se apunta en la revisión periódica (skill `analisis-canal`).
