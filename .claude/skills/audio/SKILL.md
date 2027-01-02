---
name: audio
description: Fase 6 de producción del canal Crónicas del Entrenador / Trainer Chronicles. Genera en ElevenLabs la narración ES (Mario) y EN (Dan) escena a escena, la música y los efectos de sonido de un vídeo, los descarga y calcula las duraciones para el montaje. Úsala cuando ilustraciones y clips estén aprobados y el usuario pida la voz, el audio, la locución, la música o los efectos.
---

# Fase 6: audio (ElevenLabs)

Requisitos: guion aprobado. Lo normal es que las ilustraciones y los clips ya estén hechos. Lee BIBLIA §8 (narrador), §9 (voces) y §10 (música y efectos).
Referencia completa: `videos/001-bulbasaur/audio/` (README, `textos.json`, `duraciones.json`, `sesiones.json`).

## Voces y modelos (fijos)
| | Voz | voice_id | Modelo |
|---|---|---|---|
| ES (latino neutro) | **Mario** – Animated and chatty | `tomkxGQGz4b1kE0EM722` | `eleven_v4` |
| EN (americano) | **Dan** – Friendly, Relaxed & Real | `XA3P1cj7XJexe6Zq0ATX` | `eleven_v4` |

- **Dan se usa en su registro natural**, sin etiquetas de energía (elegido en #003). Descartados: Christian (`KMLpM4tgKxYUlv81Ue0p`, "sosainas" según Vicente, usado en #001-#002) y Jose (`C12mZePhNoo0RoTXhSFV`).
- **1 toma por escena** (`generations_count: 1`), la opción A. ⏰ Cuando el canal tenga tracción, **recuérdale a Vicente pasar a la opción B** (varias tomas y elegir la mejor).

## Proceso
0. **Antes de generar la voz (desde #003):** con `textos.json` escrito, ejecuta `python3 herramientas/comprobar-guion.py <video>` y no generes hasta que no queden avisos de pronunciación, fechas relativas, absolutos o conversiones. Regrabar una escena cuesta lo mismo que grabarla.

### 1. Textos para la voz → `videos/<NNN>/audio/textos.json`
- Es una lista de `{"escena": "1.1", "nombre": "...", "es": "...", "en": "..."}`, una entrada por escena del guion, con el texto **ES/EN literal del guion**.
- **ES**:
  - números y años **escritos en palabras** ("mil novecientos noventa y nueve", "setecientos mil euros");
  - ⛔ **La voz ES nunca dice «PSA» ni otra sigla (BGS, CGC…). Regla desde #006, innegociable.** Dice «un diez», «la nota máxima» o «la empresa que les pone nota», y «PSA 10» va en el rótulo. Ninguna forma de escribirla fue fiable: «pe ese á» (#002, #003) cortaba la frase, «pe ese a» (#005) se fundía con lo siguiente y «peeseá» (#006) sonó «piseá». `comprobar-guion.py` lo bloquea: con un aviso SIGLA EN VOZ **no se genera**;
  - **si un comprobador avisa, no se descarta el aviso por cuenta propia** (error de #006: avisó en 14 de 16 y se dio por falso);
  - **muestra antes del lote:** si hay una palabra que nunca se ha probado, genera primero UNA escena corta que la lleve, envíasela a Vicente y espera su visto bueno antes de generar el resto;
  - **después de generar**, en cada escena busca pausas a mitad de frase: `ffmpeg -i es/<escena>.mp3 -af silencedetect=n=-40dB:d=0.25 -f null - 2>&1 | grep silence_`. Una pausa de más de 0,3 s que no cae en un punto o una coma del texto es un corte: regenera esa escena **antes del montaje** (en #003, 6.12 tenía una pausa de 0,37 s justo tras "pe ese á");
  - los símbolos se leen en palabras: "809.943$" → "ochocientos nueve mil novecientos cuarenta y tres dólares".
  - Hazlo a mano: `num2words` no se instala en este entorno.
- **EN**: las cifras pueden ir en dígitos, salvo los precios grandes, que van escritos en palabras para que los lea bien ("eight hundred nine thousand…").
- No cambies el contenido: solo cómo se escribe para que la voz lo lea bien.

### 2. Lienzo y estimación
- `creative_create_flow` con el nombre `"<NNN> <Pokémon> – audio"`.
- Guarda el `flow_id` en `audio/sesiones.json`.
- Antes de generar, **estima** el coste (`estimate_only: true` en música y efectos) y comprueba el saldo con `account_get_usage`.
- Referencias del plan Creator (131.000 créditos al mes):
  - voz: 1 crédito por carácter, unos 9.000 por idioma y vídeo de 9 min (18.000 los dos);
  - música: unos 900 créditos por pista;
  - efectos: unos 17 créditos cada uno.
- **No compres créditos ni cambies de plan.** Si no llegan, avisa a Vicente.

### 3. Voz (una llamada por escena e idioma)
- `creative_generate_speech` con `flow_id`, `model_id: "eleven_v4"`, el `voice_id` del idioma, `generations_count: 1` y `prompt` (el texto de la escena).
- **Nunca repitas una llamada para reintentar**: cobra otra vez. Si una falla, mira el estado antes de nada.
- Guarda cada `session_id` en `sesiones.json` (`{"flow_id": ..., "es": {"1.1": ...}, "en": {...}}`).
- Consulta `creative_get_flow_run_status` (con varios `session_ids` a la vez) esperando `poll_after_seconds` entre consultas, hasta que todas terminen.
- **Descarga enseguida** con `curl` a `audio/es/<escena>.mp3` y `audio/en/<escena>.mp3`. Las URLs caducan a las 3 horas.
- Comprueba cada archivo con `ffprobe` (que exista y que no dure 0 s).

### 4. Duraciones → `audio/duraciones.json`
```bash
python3 - <<'EOF'
import json, subprocess, glob, os
d = {}
for lang in ('es', 'en'):
    d[lang] = {os.path.basename(f)[:-4]: float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
               for f in sorted(glob.glob(f'videos/<NNN>/audio/{lang}/*.mp3'))}
json.dump(d, open('videos/<NNN>/audio/duraciones.json','w'), indent=1)
EOF
```
Remotion sincroniza el vídeo con estas duraciones. El volumen se iguala solo en el montaje (`preparar-montaje.py`).

### 5. Música y efectos
- **Primero mira `assets/audio/CATALOGO.md`.** Los efectos genéricos (crayón, whoosh, contador, impacto, página, redoble, cámara, bosque) **se reutilizan**: cópialos a `audio/sfx/`.
- **Música: rotación (desde #004, BIBLIA §10).** Elige una ambiental y una épica del catálogo que **no se hayan usado en los 2 vídeos anteriores** (columna "Usada en") y cópialas a `audio/musica/` con los nombres `ambiental.mp3` y `epica.mp3` (el montaje usa esos nombres). Si no hay ninguna libre, o mientras haya menos de 3 de cada tipo, genera una nueva de cada tipo (unos 900 créditos cada una): mismo estilo, prompt distinto (otros instrumentos principales, otro tempo u otra tonalidad). Añádelas al catálogo y apunta en "Usada en" el vídeo. Incluye este coste en la estimación de la fase.
- Genera solo lo nuevo, con `creative_generate_in_flow`:
  - efectos del Pokémon (su ataque estrella, sonidos de su hábitat): `node_type: "sfx"` y `model_id: "eleven_text_to_sound_v3"`. Usa prompts en inglés, cortos y concretos (ver el catálogo);
  - música nueva, solo si Vicente la pide o el vídeo la necesita: `node_type: "music"` y `model_id: "eleven_music_v2_5"`. Lee antes `creative_get_model_guide`.
- La música es **original, instrumental y con aire de aventura** (orquesta de fantasía con un toque chiptune). **Nunca música oficial de Pokémon** (Content ID).
- ⚠️ ElevenLabs puede marcar "Instrumental: False" aunque se pida instrumental. Escúchala o avisa a Vicente.
- Si un efecto nuevo sirve para otros vídeos, cópialo a `assets/audio/sfx/` y apúntalo en el catálogo.

### 6. Aprobación
- Escribe `audio/README.md` (como el de #001): voces, archivos, duración total por idioma, música, efectos y créditos gastados.
- Envía a Vicente **2-3 escenas de muestra por idioma** (`SendUserFile`), entre ellas el gancho 1.1, y espera su visto bueno.
- Si pide cambiar una frase, regenera solo esa escena y recalcula `duraciones.json`.
- Actualiza `estado.md` con los créditos de ElevenLabs y pasa a la fase 7 (skill `montaje`).
