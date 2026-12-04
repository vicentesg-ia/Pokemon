---
name: analisis-canal
description: Revisión periódica del rendimiento de los canales Crónicas del Entrenador (ES) y Trainer Chronicles (EN). Pide a Vicente la exportación de YouTube Studio y capturas concretas, analiza CTR, retención, tráfico, audiencia y comentarios de cada vídeo, propone cambios y deja un informe fechado en canal/analisis/. Úsala cuando toque la revisión (la tarea programada cada 2 semanas) o cuando Vicente pida ver cómo van los canales, las estadísticas, los datos o qué mejorar.
---

# Análisis de los canales

El objetivo es decidir **qué cambiar, mejorar, quitar o poner** a partir de datos reales, no de intuiciones. Es una conversación con Vicente: le pides los datos, los analizas, propones y él decide.

Lee antes:
- `canal/BIBLIA.md` y `canal/CALENDARIO.md`;
- **el último informe de `canal/analisis/`**, para comparar y revisar si las pruebas pendientes funcionaron.

## Cada cuánto
- **Cada 2 semanas durante los 2 primeros meses** (hasta febrero de 2027). Después, **una vez al mes**.
- Una tarea programada abre un chat nuevo los días 6 y 20 de cada mes y avisa a Vicente al móvil.
- **Al pasar a mensual**, actualiza esa tarea (`update_trigger`) para que sea solo el día 6 y apúntalo aquí.
- Si en la fecha hay menos de 2 vídeos nuevos publicados en cada canal desde la última revisión, díselo a Vicente y propón dejarla para la siguiente.

## 1. Pedir los datos (mensaje a Vicente, paso a paso)
Mira en `canal/CALENDARIO.md` qué vídeos se han publicado desde la última revisión y pídele, **para cada canal**:

1. **La exportación de YouTube Studio** (lo más importante: trae todos los números de golpe).
   - Studio → **Estadísticas** → **Modo avanzado** (arriba a la derecha).
   - Periodo: **desde la última revisión** (o "Desde siempre" la primera vez).
   - Pestaña **Contenido**, con estas columnas: Impresiones, Porcentaje de clics de las impresiones (CTR), Visualizaciones, Duración media de las visualizaciones, Porcentaje medio visto, Tiempo de visualización, Suscriptores, Me gusta y Comentarios.
   - Botón **Exportar** (flecha hacia abajo) → **Valores separados por comas (.csv)**.
   - Es un .zip: que lo mande tal cual.
2. **Capturas** (una por vídeo nuevo): Studio → el vídeo → **Estadísticas** → **Interacción**: la **curva de retención de la audiencia**, que se vea el eje de minutos.
3. **Capturas del canal:**
   - Estadísticas → **Audiencia**: "Cuándo están conectados tus espectadores" y "Principales países";
   - Estadísticas → **Contenido**: "Cómo encuentran tus vídeos los espectadores" (fuentes de tráfico).
4. **Comentarios:** que copie o capture los más interesantes (preguntas, críticas, peticiones de Pokémon).
5. **Probar y comparar:** captura del resultado de la prueba de miniaturas de cada vídeo nuevo (Studio → el vídeo → la miniatura → "Probar y comparar").

Dile que vaya mandando según lo tenga. No hace falta todo para empezar.

## 2. Analizar
Descomprime y lee el CSV (con `python3 -I`, cada archivo en su propio directorio nuevo). Para **cada vídeo y cada canal**:

| Métrica | Qué dice | Referencia orientativa para un canal nuevo |
|---|---|---|
| **CTR** de impresiones | Si título y miniatura hacen clic | 2-4 % normal · más de 6 % muy bueno · menos de 2 % revisar miniatura y título |
| **% medio visto** | Si el vídeo engancha | 35-45 % normal en 9-10 min · más de 50 % excelente |
| **Curva de retención** | En qué escena se va la gente | Busca caídas bruscas: crúzalas con el minuto y la escena de `montaje/plan.json` y `publicacion/descripcion-*.txt` |
| **Primeros 30 s** | Si el gancho funciona | Conviene que siga más del 70 % |
| **Fuentes de tráfico** | De dónde llegan (búsqueda, sugeridos, Browse, externos) | Al principio, búsqueda; si crece "sugeridos", el algoritmo empieza a empujar |
| **Suscriptores por cada 1.000 visualizaciones** | Si el canal convence | Compáralo entre vídeos y entre canales |
| **Países y horas** | A quién llegamos y cuándo | Para revisar el calendario (prueba pendiente del ES a las 22:00) |

Compara también:
- **ES frente a EN** con el mismo vídeo: qué funciona mejor en cada idioma;
- **este periodo frente al anterior**;
- **por tipo de contenido**: gancho de cartas frente a gancho de historia, miniatura M4 (carta real + flecha) frente a otras, Pokémon famoso frente a poco conocido.

No saques conclusiones fuertes con menos de 3-4 vídeos: dilo como tendencia y propón seguir mirando.

## 3. Proponer
Presenta a Vicente en el chat:
1. **Resumen en 3-4 líneas:** cómo van los dos canales.
2. **Lo que funciona** (mantener).
3. **Lo que falla, con datos**, por ejemplo: "en los 3 vídeos se va un 20 % en el minuto 1:30-2:00, la sección de diseño".
4. **Propuestas concretas**, 3-5 como mucho, ordenadas por impacto. Para cada una:
   - qué cambiar: guion, miniatura, título, ritmo, duración, horario o temas;
   - en qué skill o documento;
   - cuánto cuesta en créditos o en trabajo.
5. **Pruebas A/B:**
   - Pide a Vicente el resultado de "Probar y comparar" de cada vídeo: qué miniatura ganó y con qué porcentaje de tiempo de visualización.
   - Apúntalo y busca patrones: carta frente a Pokémon solo, texto con cifra frente a pregunta, realista frente a mixta.
   - Cuando un patrón se repita en 3 o más vídeos, propón convertirlo en regla de la skill `titulos-miniaturas`.

**Vicente decide.** No cambies nada sin su aprobación.

## 4. Apuntar
- Escribe `canal/analisis/AAAA-MM-DD.md` con:
  - periodo y vídeos incluidos;
  - tabla de métricas por vídeo y canal;
  - hallazgos;
  - propuestas;
  - **decisiones de Vicente**;
  - pruebas en marcha.
- Guarda los CSV en `canal/analisis/datos/AAAA-MM-DD/` (pesan poco). **No subas capturas con datos personales.**
- Aplica las decisiones aprobadas a `canal/BIBLIA.md`, `canal/CALENDARIO.md` y las skills que toquen, y anota en cada cambio que sale del análisis de esa fecha.
- Actualiza la tabla de seguimiento de `canal/analisis/README.md`.
- Propón un PR a `main` con todo.

## Recordatorios
- **Audio, opción A → B:** si un canal ya tiene tracción (crece de forma constante y hay ingresos o están cerca), recuérdale pasar a varias tomas de voz por escena.
- **Monetización:** el Programa de Socios de YouTube pide 1.000 suscriptores y 4.000 horas de visualización en 12 meses (o 10 millones de visualizaciones de Shorts en 90 días). Indica en cada informe cuánto falta en cada canal.
