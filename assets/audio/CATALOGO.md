# Biblioteca de audio reutilizable

Sonidos y músicas que sirven para cualquier vídeo. **Antes de generar uno nuevo en ElevenLabs, mira si ya está aquí:** así no se gastan créditos.
La skill `audio` copia lo que haga falta a `videos/<NNN>/audio/`.

## Música (eleven_music_v2_5, **900 créditos por minuto** desde enero de 2027; la estimación previa sale más alta: 1.650 por minuto)
**Rotación (desde #004, BIBLIA §10):** cada vídeo usa una ambiental y una épica que no se hayan usado en los 2 vídeos anteriores. Las pistas nuevas se guardan como `musica/ambiental-N.mp3` y `musica/epica-N.mp3`.

| Archivo | Uso | Duración | Origen | Usada en |
|---|---|---|---|---|
| `musica/ambiental.mp3` | Fondo de la narración (orquesta suave de aventura + toque chiptune) | 3:00 | #001 | #001, #002, #003, #006 |
| `musica/epica.mp3` | Escenas top: gancho, clips, récords. Tiene un pequeño coro que Vicente aceptó | 1:00 | #001 | #001, #002, #003 |
| `musica/ambiental-2.mp3` | Fondo de la narración: arpa, pizzicato, clarinete y trompa, re mayor, toque chiptune. Prompt en `videos/004-charmander/audio/README.md` | 2:00 | #004 | #004 |
| `musica/epica-2.mp3` | Escenas top: taiko, timbales, ostinato de cuerdas y fanfarria de metales, do menor, 120 BPM, sin coro | 1:00 | #004 | #004 |
| `musica/ambiental-3.mp3` | Fondo de la narración: guitarra de nylon y marimba, chelo, flauta de madera, bajo chiptune, la menor → do mayor, 92 BPM. Curiosa y algo pícara. Prompt en `videos/005-charmeleon/audio/README.md` | 2:00 | #005 | #005 |
| `musica/epica-3.mp3` | Combates y escenas top: riff de guitarra eléctrica, ostinato de chelo, toms, trompas y arpegio chiptune, mi menor, 138 BPM, sin coro | 1:00 | #005 | #005 |
| `musica/ambiental-4.mp3` | Fondo de la narración: piano y celesta, trompa con sordina, cuerdas graves, arpa, campanitas chiptune, re menor, 84 BPM. Prompt en `videos/006-charizard/audio/README.md` | 1:00 | #006 | #006 (encadenada con `ambiental.mp3`) |
| `musica/epica-4.mp3` | Escenas top: metales graves, tambores de guerra lentos, violines y trompeta solista, arpegio chiptune, re menor → re mayor, sin coro | 1:00 | #006 | #006 |

## Efectos (eleven_text_to_sound_v3, unos 17 créditos cada uno)
| Archivo | Uso | Prompt |
|---|---|---|
| `sfx/camara.mp3` | Fotos, flashes | Vintage camera shutter click, crisp mechanical, close-mic |
| `sfx/crayon.mp3` | Rótulos y gráficos de crayón | Wax crayon scribbling quickly on rough paper, short, close-mic |
| `sfx/whoosh.mp3` | Transiciones | Fast airy whoosh transition, smooth, short |
| `sfx/impacto.mp3` | Cifras y récords | Deep cinematic impact boom with sub bass rumble and short reverb tail |
| `sfx/contador.mp3` | Contador de precio | Rapid mechanical number counter ticking, fast clicks, ending with a bright bell ding |
| `sfx/pagina.mp3` | Gráficos de cuaderno | Turning a page of an old paper notebook, soft crisp paper rustle |
| `sfx/redoble.mp3` | Rankings y votaciones | Short snare drum roll building up, ending with a cymbal crash |
| `sfx/bosque.mp3` | Ambiente de bosque | Peaceful forest morning ambience, songbirds chirping, gentle breeze in leaves, distant creek |
| `sfx/lapiz.mp3` | Bocetos, diseño | Graphite pencil sketching on paper, light quick strokes, close-mic, short |
| `sfx/shimmer.mp3` | Brillos, cartas holo, magia | Magical sparkling shimmer, bright glittering chime swell, short |
| `sfx/reloj.mp3` | Tensión, fechas, cuenta atrás | Old mechanical clock ticking steadily in a quiet room, tense, close-mic, loopable |
| `sfx/aplausos.mp3` | Concursos, escenarios | Distant audience applause in a small theater, warm and muffled, a few cheers |
| `sfx/grillos.mp3` | Noche, silencio incómodo | Quiet night ambience in a garden, crickets chirping, soft distant breeze |
| `sfx/balanza.mp3` | Comparaciones | Old brass balance scale tipping and settling with a single metallic clonk |
| `sfx/rebobinado.mp3` | Volver atrás en el tiempo | Short cartoonish tape rewind sound, quick reverse whir, playful |
| `sfx/fuegos-artificiales.mp3` | Celebraciones, holo "fireworks" | Distant fireworks crackling and popping over a quiet lake at night |
| `sfx/tormenta.mp3` | Tormentas, combates bajo la lluvia | Heavy rain pouring on stone with a loud close thunder crack and rolling thunder, stormy night |
| `sfx/lluvia.mp3` | Lluvia suave, escenas tristes | Gentle steady rain falling at night on rocks and puddles, melancholic, no thunder, loopable |
| `sfx/retumbe.mp3` | Gigamax, criaturas colosales, terremotos | Deep earth-shaking rumble of a colossal creature moving, low frequency tremor with rocks and dirt falling, wind howling |
| `sfx/consola-8bit.mp3` | Videojuegos, consolas, cartas digitales | Soft retro 8-bit handheld console beeps, a short cheerful chiptune blip sequence, quiet, short |
| `sfx/goteo.mp3` | Invernaderos, cuevas, ambientes húmedos | Warm greenhouse ambience, slow water drops dripping on leaves and tiles, soft humid hush, gentle |
| `sfx/llamas.mp3` | Lanzallamas, ataques de fuego (Charmander, Charizard…) | Powerful roaring flamethrower blast, intense fire whoosh and crackling flames, cinematic, 4 seconds |
| `sfx/latigo.mp3` | Látigo Cepa (Bulbasaur, Ivysaur, Venusaur…) | de #001 |
| `sfx/evolucion-corte.mp3` | Evoluciones | de #001 |
| (en `videos/001-bulbasaur/audio/sfx/`) `rayo-solar.mp3` | Rayo Solar | de #001, reutilizado en #003 |

| `sfx/martillo.mp3` | Subastas, récords | Single wooden auction gavel strike on a sound block, sharp solid knock with a short room echo |
| `sfx/chispazo.mp3` | Llama que se enciende (tipo Fuego) | Small flame igniting with a soft whoomph and a crackling spark, short, close-mic |
| `sfx/clic-funda.mp3` | Cartas graduadas (funda PSA/Beckett) | Hard plastic card case snapping shut, crisp click, close-mic, short |
| `sfx/siseo-vapor.mp3` | Fuego bajo la lluvia, vapor | Raindrops hitting a small fire and turning into steam, soft hissing sizzle, gentle, 4 seconds |
| `sfx/lava.mp3` | Volcanes, lava | Thick molten lava bubbling and popping slowly inside a volcano, deep rumble, 5 seconds |
| `sfx/cajon.mp3` | "Las que tienes en un cajón" | Old wooden drawer sliding open, soft wood scrape, short |
| `sfx/envoltorio.mp3` | Sobres, chicles, envoltorios | Tearing open a small foil candy wrapper, crinkly paper rustle, close-mic, short |
| `sfx/nota-baja.mp3` | Precios que caen | Single soft descending piano note with a gentle reverb tail, melancholic, short |
| `sfx/tintineo.mp3` | Puntos de gráfico, detalles que brillan | Small bright glass chime tinkle, single sparkle ding, short |
| `sfx/chillido.mp3` | Aerodactyl, pterosaurios, voladores fieros | Fierce prehistoric pterosaur screech, piercing and raspy, echoing in a rocky canyon |
| `sfx/golpe-roca.mp3` | Choques contra roca en combates | Heavy body slamming into a rock wall, stone cracking loudly, then boulders and pebbles falling |
| `sfx/rugido-energia.mp3` | Rugido + energía de evolución | Furious roar of a medium-sized reptile monster, raspy and rising, then a magical energy surge building up |
| `sfx/chispa-electrica.mp3` | Tipo Eléctrico | Short electric spark crackle, sharp buzzing zap, close-mic |
| `sfx/viento-montana.mp3` | Montañas de noche | Lonely mountain wind at night, low soft howling between rocks, distant and calm, loopable |
| `sfx/caja-carton.mp3` | Cajas de cartas antiguas | Opening the lid of an old cardboard shoebox, soft cardboard rub, close-mic, short |
| `sfx/nota-sube.mp3` | Precios que suben | Single soft ascending piano note phrase, three quick rising notes, hopeful, gentle reverb tail, short |
| `sfx/aleteo.mp3` | Alas grandes, Charizard | Huge leathery dragon wings flapping slowly, deep heavy whooshes, distant |
| `sfx/campana-ring.mp3` | Combates de boxeo, asaltos | Boxing ring bell struck once, heard from a distance, with muffled arena crowd murmur behind it, short |
| `sfx/brasas.mp3` | Fuego que se apaga, noche (30 s, muy bajo: subirlo) | Glowing embers crackling softly in a dying campfire, quiet night, gentle pops, close-mic, loopable |
| `sfx/gota-brasa.mp3` | Una gota que apaga una brasa | Single clear water drop falling on a hot ember, one plop followed by a tiny sizzle, then silence, close-mic, short |
| `sfx/golpe-suelo.mp3` | Algo muy pesado que cae (el golpe llega a los 0,4 s) | Heavy soft thud of a big weight landing on a wooden floor, low and dull, single hit, short |

Los efectos propios de cada Pokémon (ataques, gritos de animales reales, etc.) se generan en cada vídeo y se quedan en su carpeta. Si alguno sirve para otros, se añade aquí.
