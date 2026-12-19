---
name: shorts
description: Fase 7b de producción del canal Crónicas del Entrenador / Trainer Chronicles. Cuando el vídeo largo está aprobado, propone a Vicente 2 Shorts verticales sacados de sus escenas (qué parte, gancho y textos), y cuando los aprueba los monta en Remotion (1080×1920, 0 créditos), con portada y textos de publicación. Úsala al terminar cada vídeo largo, o cuando Vicente pida Shorts, vídeos cortos o verticales.
---

# Fase 7b: Shorts

Desde el 18-12-2026 (prueba de 4 semanas, ver `canal/CALENDARIO.md`): **2 Shorts por cada vídeo largo** en cada canal, publicados entre un vídeo largo y el siguiente.

| Canal | Vídeo largo | Short 1 | Short 2 |
|---|---|---|---|
| 🇺🇸 EN | Domingo 20:00 | Miércoles 20:00 | Viernes 20:00 |
| 🇪🇸 ES | Lunes 23:00 | Jueves 23:00 | Sábado 23:00 |

**Cuándo:** en cuanto Vicente aprueba el vídeo largo (tras el agente `revisor`), **sin que tenga que pedirlo**. Recuérdalo también si se pasa una semana sin Shorts.

## Cómo tiene que ser un Short (lección de Venusaur, 19-12-2026)
El primer Short (Venusaur) tuvo unas 97 visitas el primer día y, al parecer, ninguna pasó al vídeo largo: **lo contaba todo**, precio final incluido. Un Short cerrado y satisfactorio recibe un "me gusta" y la gente sigue deslizando. Por eso:
1. **Bucle abierto: es un tráiler, no un resumen.** 30-40 s de tensión y se corta **justo antes del desenlace** (la cifra, el puesto #1, la explicación clave). La respuesta solo está en el vídeo largo.
   - Mal: "…y se vendió por 427.000 $. El vídeo completo, en el canal."
   - Bien: "…33 pujas. Y cuando cayó el martillo, la cifra dejó a todos sin palabras…" → corte.
2. **Puente concreto en los últimos 3 s, sin despedida.**
   - Nada de "el vídeo completo en mi canal" ni "suscríbete": suena a adiós y la gente desliza.
   - Promete exactamente lo que va a encontrar ("la cifra final y las otras 4 cartas del ranking, aquí abajo").
   - **Flecha o texto que apunta abajo a la izquierda**, donde YouTube pone el botón de "Vídeo relacionado" en el móvil.
   - El puente va en un rótulo en pantalla (0 créditos). Si hace falta que lo diga la voz, se genera una sola frase corta por idioma (unos 20-40 créditos cada una), con la misma voz y modelo (Mario / Dan, `eleven_v4`, 1 toma), y se apunta en `estado.md`.
3. **Sin "adiós" y con bucle:** la última frase o imagen engancha con la primera, para que el Short se repita sin corte. Sube la retención y da tiempo a leer el enlace.
4. **Coherencia con el vídeo largo:**
   - el título y la miniatura del vídeo largo mantienen la misma intriga;
   - el vídeo largo ataca esa promesa en los primeros segundos;
   - comprueba en `guion.md` en qué minuto se resuelve lo que el Short deja abierto, y dilo en la propuesta.
5. **Cómo medirlo:** en el Short, las visualizaciones del vídeo relacionado y los suscriptores conseguidos; en el vídeo largo, Alcance → Fuentes de tráfico → "Shorts". Las visualizaciones del Short solas no dicen si funciona.

## Paso 1. Proponer (no montar nada todavía)
Lee el `guion.md` y `montaje/plan.json` del vídeo y propone en el chat **2 Shorts (y 1 de reserva)**:
1. **Short 1, el récord:** la carta #1 del ranking o la venta más alta.
2. **Short 2, lo cercano:** una carta asequible ("¿la tienes en casa?"), un error de imprenta o una curiosidad del anime o del juego.

Para cada uno, en una tabla corta:
- escenas que se usan (p. ej. `1.1 + 8.3 desde 1,4 s + 8.4 hasta antes de la cifra`) y duración estimada ES / EN (**30-45 s**, nunca más de 60);
- **dónde se corta** (qué se queda sin resolver), el puente final (rótulo y flecha) y en qué minuto del vídeo largo se resuelve;
- qué frase de la voz se recorta y por qué (frases que dependen de lo anterior: "Por eso…", "Sigamos", "Ahora, el contraste");
- el gancho de los 2 primeros segundos (texto grande arriba) y qué se ve en cada parte;
- título ES / EN y la idea de portada.

Reglas:
- Cada Short tiene **su propio gancho y deja la historia abierta** (ver arriba). Nunca un trozo cortado sin más (política de contenido repetitivo de YouTube, BIBLIA §14).
- Solo datos que ya están en el guion aprobado. Nada nuevo sin pasar por la ficha.
- Precios como en el vídeo: ES en euros (récords en dólares con la conversión), EN en dólares. **La portada ES, siempre en euros.**
- Sin la petición de suscripción de la escena del vídeo largo (el Short enlaza al vídeo con "Vídeo relacionado").
- Los 2 Shorts no repiten la misma carta.

**Para y espera la aprobación de Vicente.**

## Paso 2. Montar (cuando Vicente apruebe)
1. Crea `videos/<NNN>/shorts/short-<n>.json` (modelo: `videos/003-venusaur/shorts/short-1.json`):
   - `tramos`: `escena`, `desde` por idioma (segundos que se recortan al principio de la voz; búscalos con `ffmpeg -af silencedetect=n=-35dB:d=0.25`), y `visual`;
   - `textos`: título del gancho, rótulos, precio, `portada` (ES en euros) y el puente final (promesa concreta + flecha abajo a la izquierda, sin despedida).
2. `python3 herramientas/short.py videos/<NNN>/shorts/short-<n>.json` → `remotion/src/data/short-<NNN>-<n>.json`, con los tramos de voz y subtítulos cortos (3-4 palabras) sacados de los `.srt` del vídeo largo. Comprueba la duración que imprime.
3. `remotion/src/Short.tsx`: cada `visual` es una parte de la pantalla.
   - Ya existen `gancho` (clip + carta), `nueve` (carta + dos rótulos) y `record` (funda PSA + subasta + contador). Tienen rutas y cifras de Venusaur: **generalízalas** (que lean la carta, el clip y la cifra de `textos`) antes de reutilizarlas, o añade visuales nuevos.
   - Registra la composición `S<NNN>-<n>-ES/EN` en `src/Root.tsx`.
4. **Zona segura:** YouTube tapa unos 380 px abajo y 140 px a la derecha. Rótulos arriba (desde y = 150), carta en el centro y subtítulos hacia y = 1330.
5. Fotogramas de **todas** las partes en ES y EN (`npx remotion still … --scale=0.35`, en una hoja) antes del render. Mira que nada se corte, que el precio llegue cuando lo dice la voz y que los rótulos no tapen la carta.
6. Render: `npx remotion render <bundle> S<NNN>-<n>-ES videos/<NNN>/render/short-<n>-ES.mp4` (y EN). Comprueba duración, 1080×1920 y volumen (`volumedetect`: media en torno a -21 dB).
7. Portada sin subtítulos: `npx remotion still … --props=<json con portada: true> --frame=<momento del precio>` → `videos/<NNN>/render/short-<n>-portada-ES/EN.jpg`.
8. `videos/<NNN>/shorts/publicacion-short-<n>.txt` (modelo: el de Venusaur), con:
   - título `<Nombre>: <gancho> · Nº <NNN>` / `· No. <NNN>`, sin "#" en el título;
   - descripción con "No es un consejo de inversión" y el aviso de IA si hay clip;
   - `#Shorts` y 2 hashtags más;
   - fechas del calendario;
   - "Vídeo relacionado" = el vídeo largo.
9. Envía a Vicente los MP4, las portadas y el `.txt` con `SendUserFile`, y pega el título y la descripción en el chat.
10. Actualiza `videos/<NNN>/estado.md` y `canal/CALENDARIO.md`, y haz commit y push.

## Revisión de la prueba (mediados de enero de 2027)
Con la skill `analisis-canal`: visualizaciones de cada Short, suscriptores que trae y visitas al vídeo largo desde el Short. Si no aportan, se baja a 1 por vídeo o se dejan.
