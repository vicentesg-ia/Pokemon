# Crónicas del Entrenador / Trainer Chronicles

Sistema de producción de dos canales de YouTube con los mismos vídeos:
- **Crónicas del Entrenador**, en español latino neutro;
- **Trainer Chronicles**, en inglés americano.

Hay **un vídeo por Pokémon, en orden de Pokédex**, de 5 a 15 minutos. El usuario es **Vicente**: háblale en español, paso a paso, y pídele aprobación en cada fase.

**Lee siempre primero `canal/BIBLIA.md`.** Ahí están todas las decisiones del canal. El estilo visual está en `canal/ESTILO_VISUAL.md`.

## Cómo se trabaja
Vicente abre un chat y dice, por ejemplo, **"hacemos el 2"**. Busca el Pokémon en `videos/PLAN.md` y sigue las fases en orden, con una skill por fase:

| Fase | Skill | Qué sale | Herramienta |
|---|---|---|---|
| 1. Ficha | `investigacion` | `videos/<NNN>-<nombre>/ficha.md` + 3 ideas de promesa (título + miniatura); Vicente elige una | WebSearch, PokeAPI, PriceCharting, pokemontcg.io |
| 2. Guion | `guion` | `guion.md` (ES + EN) que cumple la promesa, con mapa minuto a minuto; **se pega entero en el chat** | — |
| 2b. Revisión del guion | agente `revisor-guion` + `herramientas/comprobar-guion.py` | Guion sin fallos **antes de gastar un crédito** | Subagente con ojos nuevos |
| 3. Títulos y miniaturas | `titulos-miniaturas` | 3 + 3 opciones; Vicente elige | Higgsfield |
| 4. Ilustraciones | `ilustraciones` | Unas 23-25 de crayón (estilo C) | Higgsfield (Nano Banana 2) |
| 5. Clips realistas | `clips-realistas` | 3 clips largos con acción completa | Higgsfield (MAGI-2) |
| 6. Audio | `audio` | Voz ES (Mario) y EN (Dan), música y efectos | ElevenLabs |
| 7. Montaje | `montaje` | MP4 ES y EN, subtítulos y descripciones | Remotion |
| 8. Revisión | agente `revisor` | Informe de calidad | Subagente con ojos nuevos |
| 8b. Shorts | `shorts` | Al aprobar el vídeo largo, **propón tú** 2 Shorts verticales (qué escenas, gancho y textos); cuando Vicente los aprueba, móntalos (0 créditos) | Remotion |
| 9. Publicación | — | La hace Vicente, según `canal/CALENDARIO.md` (vídeo largo + 2 Shorts), y fija el comentario de `publicacion/comentario-*.txt` | YouTube |
| Revisión periódica | `analisis-canal` | Informe en `canal/analisis/` y propuestas de mejora | Datos que exporta Vicente de YouTube Studio |

**Reglas del proceso:**
- **No pases de fase sin la aprobación explícita de Vicente.** Al acabar cada fase, enséñale el resultado (texto en el chat; imágenes y audio con `SendUserFile`) y espera.
- Actualiza `videos/<NNN>/estado.md` (fase, fecha, notas y créditos gastados) y el estado en `videos/PLAN.md`: ⬜ → 🔎 → ✍️ → 🎨 → 👀 → ✅.
- **Revisar antes de gastar (lección de #003).** Cada corrección después de generar cuesta créditos. Por eso:
  - el guion pasa `herramientas/comprobar-guion.py` y el agente `revisor-guion` **antes de enseñárselo a Vicente** y otra vez antes de las fases 4, 5 y 6 si cambia;
  - cada clip e ilustración se compara con la voz de su escena antes de generarlo (misma forma, mismo rival, mismo lugar);
  - antes del render, `herramientas/comprobar-plan.py` y fotogramas de **todos** los gráficos y rótulos.
  - Objetivo: el `revisor` final no debe encontrar nada que obligue a regenerar.
- Tras el render, lanza **siempre** el agente `revisor` y corrige lo grave antes de enviar el vídeo.
- **Publicación:** sigue `canal/CALENDARIO.md`. 1 vídeo por semana: inglés el domingo a las 20:00 (España); español el lunes a las 23:00. Más 2 Shorts por vídeo: EN miércoles y viernes a las 20:00; ES jueves y sábado a las 23:00. Al aprobar un vídeo, dale a Vicente sus dos fechas y actualiza el calendario.
- Los renders largos van en segundo plano. **Avisa a Vicente con una notificación push** cuando el vídeo esté listo.

## Reglas que no se negocian
- **Créditos:** no compres créditos ni cambies de plan en Higgsfield ni en ElevenLabs. Estima antes de generar. Si no llegan, avisa.
- **Sin personas** en ilustraciones ni clips (ni niños, ni entrenadores, ni manos): solo Pokémon, paisajes, objetos, sombras, huellas y luz.
- **Cartas: siempre fotos reales** de internet, nunca generadas con IA. Comprueba la edición (1ª edición o ilimitada) antes de usar una foto.
- **Precios:**
  - **ES en dólares desde #006** (BIBLIA §7): "US$50.400" en pantalla, siempre con los euros debajo en pequeño ("≈ 47.000€"). La voz dice dólares, y también los euros solo en el precio más bajo y el más alto de una gran subida;
  - EN en dólares ("$809,943");
  - miniaturas ES, "US$50.400"; títulos ES, "50.400 dólares". Nunca "$" a secas en ES: en México, Argentina, Chile y Colombia son pesos;
  - #001-#005 y sus Shorts se quedan en euros.
- **Títulos:** `<Nombre>: <gancho> · Nº <NNN>` (EN: `· No. <NNN>`), nunca con "#".
- **La voz en español nunca dice «PSA»** ni otras siglas (desde #006): «un diez» o «la nota máxima», y «PSA 10» en el rótulo.
- **Humor sutil**, de fan adulto: sin chistes de meme.
- **Música original**, nunca la oficial de Pokémon (Content ID).
- **Datos dudosos** (marcados ⚠️ en la ficha): no se presentan como seguros.
- En ES, **no cites títulos de episodios del doblaje latino** sin confirmarlos.

## Pendientes que hay que recordar a Vicente
- **Análisis de los canales:** cada 2 semanas hasta febrero de 2027 y luego una vez al mes (skill `analisis-canal`). Una tarea programada lo lanza los días 6 y 20. Si Vicente abre un chat y ha pasado la fecha sin revisión, recuérdaselo.
- **Audio, opción A → B:** ahora la voz se genera con 1 toma por escena. Cuando el canal tenga tracción, recuérdale pasar a varias tomas y elegir la mejor.

## Entorno
- Es un contenedor en la nube.
  - Remotion usa el Chromium de Playwright (`remotion/remotion.config.ts`).
  - Las dependencias se instalan con el script de preparación del entorno; si faltan, `cd remotion && npm ci`.
- Bulbapedia, WikiDex, Cardmarket, PSA y 130point bloquean las descargas automáticas. Las alternativas están en la skill `investigacion`.
- **Capturas de Vicente:** si un dato importante solo está en una web a la que no puedes acceder (130point, Cardmarket, PSA o cualquier otra), pídele a Vicente una captura. Dile la web, qué buscar y qué filtro poner. No lo rellenes de memoria ni lo des por imposible.
- Los resultados de Higgsfield se descargan de `d8j0ntlcm91z4.cloudfront.net`.
- Los enlaces de audio de ElevenLabs caducan a las 3 horas: descarga enseguida.
- `videos/*/render/` y `remotion/public/<video>/` no se suben a git porque pesan mucho.
- Las bibliotecas reutilizables están en `assets/fondos/` y `assets/audio/`. Míralas antes de generar nada.
- Trabaja en la rama que indique la sesión. Cuando el vídeo esté aprobado, propón un PR a `main`.
