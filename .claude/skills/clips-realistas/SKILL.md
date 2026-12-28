---
name: clips-realistas
description: Fase 5 de producción del canal Crónicas del Entrenador / Trainer Chronicles. Genera los clips realistas tipo documental de un vídeo (escenas CLIP del guion): primero el fotograma inicial con Nano Banana 2 y luego la animación con MAGI-2 en Higgsfield, revisando cada paso. Úsala cuando las ilustraciones estén aprobadas y el usuario pida los clips o los vídeos realistas.
---

# Fase 5: clips realistas (MAGI-2)

Requisitos: guion aprobado. Lee `canal/ESTILO_VISUAL.md` (sección de clips realistas: referencia, plantillas, costes).

## Planificación (preferencia de Vicente desde #001)
- **3 clips por vídeo, más largos y con acción completa**, mejor que 5 clips cortos sueltos.
  - Cada clip cuenta **una acción de principio a fin**, por ejemplo el **Rayo Solar**: absorbe energía → se agacha y se inclina hacia delante → dispara el rayo → el rayo llena la pantalla y da paso a la siguiente sección.
  - Duraciones orientativas: **gancho 8-10 s**, **momento épico 10-15 s**, **cierre o transición 5-10 s**.
  - MAGI-2 cuesta **2,5 créditos por segundo**, sea cual sea la duración (5 s = 12,5; 10 s = 25; 15 s = 37,5).
- En el montaje, el clip largo se puede usar entero o cortado en 2-3 planos, pero la acción tiene que leerse completa.
- Usa movimientos característicos del Pokémon (sus ataques emblemáticos de los juegos o del anime) para dar acción y espectáculo.
- ⭐ **Combates contra rivales:** a Vicente le gustan las animaciones largas en las que el Pokémon **ataca a otro Pokémon y lo deja KO**, sobre todo en **rivalidades importantes** (p. ej. un inicial contra su debilidad clásica, un rival del anime o del juego). Propón al menos uno por vídeo cuando encaje con la historia. **Decisión de Vicente (#002):** quiere combates en próximos vídeos, pero solo donde encajen en la narración; plantéalo ya en el guion (fase 2), no al llegar a los clips.
- ⚠️ **Lección de #002:** el clip épico (Ivysaur lanzando Látigo Cepa hacia la luna, sin rival) le pareció **flojo y lento**. "La gente quiere ver acción". El clip épico de cada vídeo debe ser **acción contra un rival** (p. ej. Ivysaur golpeando a un Wartortle con un Látigo Cepa bien lanzado): ritmo rápido, impacto visible, el rival reacciona o cae. Nada de ataques al aire ni ceremonias contemplativas como clip principal. Clip largo (10-15 s): presentación de los dos → ataque emblemático → impacto → el rival cae derrotado. Sin sangre ni violencia gráfica: KO de estilo Pokémon (cae agotado).
- ⚠️ **Lección de #005 (Vicente):** en un combate **nadie espera quieto a que le peguen**. El primer C1 tenía a Charmeleon de brazos cruzados mientras Aerodactyl lo embestía, y no resultaba creíble. Los dos empiezan **en guardia y mirándose**; el que va a caer **se defiende o contraataca primero**, y el golpe que lo derriba llega **por sorpresa y con una causa** (sale del humo, por la espalda…). Antes de generar, escribe la secuencia segundo a segundo y pregúntate en cada paso: «¿por qué hace eso?».
- ⭐ **Modelo a seguir: C1 v2 de #005** (`videos/005-charmeleon/clips/5.2-C1.mp4`). Vicente: «muchísimo mejor, los vídeos animados de este estilo, con garra y acción, son top». Combate completo en 15 s: guardia → esquiva → contraataque → golpe por sorpresa → se levanta furioso → transformación. Prompt por tramos de segundos (0-2 s, 2-4 s…), cada uno con acción y reacción.
- Cada clip es un **plano distinto**.
- Escribe el plan en `videos/<NNN>/clips/README.md`: escena → clip → descripción del fotograma → secuencia de acción → duración.

## Proceso
0. **Antes de generar (desde #003):** lee la voz ES y EN de la escena de cada clip y comprueba que la acción del prompt es **exactamente** la que se narra: misma forma (Mega, Gigamax…), mismo rival, mismo ataque. Si el guion narra algo que el clip no puede mostrar, corrige el guion (con aprobación de Vicente) antes de gastar.
1. **Fotogramas iniciales** (Nano Banana 2, 16:9, 2k, unos 1,5 créditos cada uno), con la referencia realista aprobada `4bbabd0d-c598-4b72-a197-10ecc69469c1` como `image_references`.
   - Plantilla de `ESTILO_VISUAL.md`: documental de naturaleza, lente, profundidad de campo corta, luz con dirección, interacción física. Siempre "No text, no people".
2. **Revisa los fotogramas tú** (descárgalos y míralos con Read): fidelidad del Pokémon (forma, manchas, ojos rojos o anaranjados, bulbo), realismo y que no haya texto. Repite los que fallen **antes** de animar.
3. **Animación** con `generate_video_batch`:
   - `model: "magi_2"`, `duration`: **la del clip entero (10 o 15 s) en una sola generación**; nunca trocees un clip en varios de 5 s, `aspect_ratio: "16:9"`, `generate_audio: false`, `medias: [{value: <job_id del fotograma>, role: "start_image"}]`.
   - Prompt: "Nature documentary shot. <acción física concreta>. <movimiento secundario>. <luz>. <movimiento de cámara>, shallow depth of field, realistic natural motion."
   - 2,5 créditos por segundo (10 s = 25; 15 s = 37,5). Los vídeos tardan **varios minutos**: haz `jobs_wait` varias veces y, si tarda más de unos 3 minutos, programa una comprobación con `send_later` en lugar de quedarte esperando.
4. **Descarga** los MP4 a `videos/<NNN>/clips/<escena>-<n>.mp4` y extrae 3 fotogramas de cada uno con ffmpeg para **revisarlos**: deformaciones, Pokémon que cambia de cara, artefactos. Si un clip falla, repítelo una vez como mucho; si vuelve a fallar, avisa.
5. Actualiza el README (job_ids, estado), `estado.md` (créditos) y haz commit y push. Los MP4 pesan poco, así que se suben.
6. Muestra los clips a Vicente con `show_generation_by_ids` y una hoja de fotogramas, y espera su aprobación.
