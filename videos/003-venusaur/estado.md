# Estado · #003 Venusaur

> **13-12-2026: versión 2.** Vicente decide rehacer el vídeo antes de publicarlo, centrado en las cartas (BIBLIA §4, análisis del 13-12-2026). Ficha ampliada (tendencia y revalorización), guion nuevo (`guion.md`; el anterior en `guion-v1.md`), voz nueva entera, montaje nuevo. Ilustraciones y clips reutilizados (0 créditos de Higgsfield). Publicación: EN hoy a las 22:30-23:00, ES mañana a las 23:00.
> - 📅 **Programados por Vicente el 13-12:** EN dom 13-12 a las 20:00 y ES lun 14-12 a las 23:00 (v1 borrados).
> - ✅ **Vídeo v2 aprobado por Vicente el 13-12-2026.** Publicación: EN dom 13-12 22:30-23:00 · ES lun 14-12 23:00. Etiquetas en `publicacion/etiquetas-*.txt`. Miniaturas en la prueba A/B: solo M3 mixta (principal) y M1 con el precio; Vicente descarta la tercera. EN a las 20:00. Se borran los vídeos v1 programados y se suben los v2.
> - Render v2 (13-12): EN 9:07 y ES 8:55. Revisor: 1 fallo grave corregido (precio de la 2.4 bajo la 1ª edición) + «comisión» en la 8.4 + subtítulos con cifras. A propuesta de Vicente, los 5 gráficos de precio llevan la foto de su carta.
> - Guion v2 aprobado por Vicente (13-12). Audio v2 (aprobado por Vicente el 13-12): 28 + 28 locuciones (ES 8,7 min · EN 8,9 min), ~8.200 créditos de ElevenLabs (50 % de descuento), saldo 17.535. Montaje v2: plan con los cambios del revisor, fotogramas de todos los gráficos revisados (corregido el rótulo cortado de 5.2 ES).
> - Guion v2: comprobar-guion sin avisos (los 12 que salen son del `textos.json` antiguo) y revisión del agente `revisor-guion` aplicada (20 puntos; graves: foto ilimitada equivocada, "alguien te la pasara", Bulbasaur a 743.000 €, voz/rótulo de 5.2, "único ataque").

| Fase | Estado | Fecha | Notas |
|---|---|---|---|
| 1. Ficha | ✅ Aprobada | 2026-12-06 | Promesa P1 (la carta de la Game Boy). Ventas de la promo #13 confirmadas con 130point; la copia 87681369 pasó de 19.200 $ a 246.440 $ |
| 2. Guion | ✅ Aprobado | 2026-12-06 | ES ~13,5 min · EN ~13,5 min · cartas ampliadas (~42 %) · 1 € ≈ 1,09 $ |
| 3. Títulos y miniaturas | ✅ Elegidos | 2026-12-06 | Título T1 (Game Boy) · A/B con las 3 miniaturas: M3 mixta (principal), M1 carta y M2 noche |
| 4. Ilustraciones | ✅ Aprobadas | 2026-12-06 | 21 nuevas + 4 reutilizadas = 25 · 3 repetidas en la revisión propia (1.3, 6.6, 7.2) y 4.4b repetida a petición de Vicente (continuidad con 4.4) · 3 fondos nuevos en `assets/fondos/` |
| 5. Clips realistas | ✅ Aprobados | 2026-12-06 | 3 clips MAGI-2: 1.1 Rayo Solar (10 s), 4.2 ⭐ Mega-Venusaur vs Mega-Charizard X KO (15 s, rehecho el 06-12 con las formas Mega y cara a cara, 41,5 créditos), 4.3 Gigamax (10 s) |
| 6. Audio | ✅ Aprobado | 2026-12-06 | 68 locuciones (ES Mario 13,1 min · EN Dan 13,1 min; EN rehecho con Dan a petición de Vicente), música reutilizada, 6 efectos nuevos |
| 7. Montaje | ✅ Renderizado | 2026-12-06 | 34 escenas, 13,4 min (ES y EN) · 8 cartas reales nuevas (pokemontcg.io y PriceCharting) · 6 gráficos nuevos (nombre, ranking, línea, caída, cuadrícula de 5.510, podio) · subtítulos y descripciones listos |
| 8. Revisión | ✅ Aprobado por Vicente | 2026-12-07 | 2 pasadas del revisor. 2ª: sin nada que regenerar; corregidos en el plan los precios ⚠️ con ≈ (6.4, 6.6), el rango 9.000-10.500$ de 6.5, "sin graduar" en 6.1, 78+ ft en 4.3 EN, "según Sugimori" en las descripciones y el capítulo Cierre (12:43). Nota para #004: el cierre EN "Red or Blue?" pierde sentido |
| 9. Publicación | ⏳ Programar | 2026-12-07 | Previsto: EN dom 13-12-2026 20:00 · ES lun 14-12-2026 23:00 (hora de España) |

## Créditos gastados
| Fase | Higgsfield | ElevenLabs |
|---|---|---|
| 1. Ficha | 0 | 0 |
| 3. Miniaturas | 8 | — |
| 4. Ilustraciones | 50 (25 × 2) | — |
| 5. Clips | 93,5 (fotogramas 6 + clips 87,5) | — |
| 6. Audio | — | ~36.800 |
| Correcciones tras la 1ª revisión | 41,5 (clip 4.2 Mega) | ~1.536 (6.10 y 6.12 ES/EN) |

## Notas
- Saldo de Higgsfield tras los clips: 13,1 créditos.
- Calendario muy justo otra vez: la ficha se hace el 06-12 y el vídeo EN sale el 13-12. No hay reserva de 2 semanas.
- Vicente pidió tras #002 que uno de los clips sea un combate contra un rival: propuesto Venusaur contra Charizard.
- Anotaciones de Vicente al aprobar (07-12), guardadas en BIBLIA, skills `guion` y `audio`, agentes y `comprobar-guion.py` (el vídeo no se toca):
  1. ES compara euros con dólares (6.4, 6.5, 6.6): la voz ES siempre dice euros y compara euros con euros.
  2. 11:49 (6.12): "por pe ese á lleva" sonó cortado. Regla: "pe ese a" + espacio + lo siguiente, sin tilde ni coma; tras generar, `silencedetect` en las escenas con siglas.
  3. El cierre EN "Red or Blue?" no pega: se deja; regla para los siguientes cierres.
  - El comprobador nuevo encuentra además "uve ge ce" en 5.2 ES (debía ser "ve ge ce"): se deja.
- Miniatura M3 rehecha el 07-12 (consola vertical tipo Game Boy Color en vez de horizontal tipo Advance): ~2 créditos de Higgsfield.

## Shorts
- 18-12-2026: Short 1 (promo nº 13, récord de 427.000 $), ES 53,9 s y EN 49,7 s, 0 créditos. Programado por Vicente el 18-19-12. Venusaur solo tiene este Short; los 2 por vídeo empiezan con Charmander.
