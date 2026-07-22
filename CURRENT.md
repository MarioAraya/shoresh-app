# CURRENT — Gematria App ("Shoresh")

Última sesión: 2026-07-21

## Estado: V1 MVP completo + mejoras de UI/contenido en curso (sin commitear)

V1 sigue completo y commiteado (ver commits hasta `769f6e7`). Esta sesión sumó trabajo de UI, exportación a PDF y contenido, todavía **sin commitear**.

## Completado esta sesión (sin commitear todavía)

- [x] **Exportación a PDF más compacta**: `@media print` en `styles.css` — `@page margin` bajado a 0.3cm, paddings/márgenes de `.seccion`/tabla reducidos, `carta-contenedor svg` limitado a 340px en print (antes ocupaba casi una página vacía). El header con URL/fecha que se ve en el PDF lo pone el diálogo de impresión del navegador, no la web — se saca desmarcando "encabezados y pies de página" al imprimir, CSS no lo controla.
- [x] **Legibilidad de `CartaSVG.tsx`**: nodos no destacados con fill/stroke más claros (antes casi invisibles sobre fondo oscuro), líneas de conexión más claras y gruesas, halo dorado detrás del nodo destacado, fontSizes y pesos subidos en labels/nombre/letra hebrea/URL. Se agregó borde dorado sutil al canvas completo (cambio hecho fuera de esta sesión de chat, ya en el working tree).
- [x] **Nombre de la app + tagline**: `h1` pasó a "Shoresh · Guematria y Numerología"; se agregó tagline ("Descubre el significado numerológico...") en la pantalla de formulario, y el nombre completo ingresado se muestra arriba del resultado (`app.tsx`).
- [x] **`significados.json` reescrito con IA**: se generó un prompt (con las reglas de tono/longitud/restricción de 90 caracteres para la tarjeta compartible), se corrió en un modelo más potente (Opus/similar) y se pegó el resultado — textos más largos y variados para números 1-9, maestros, especiales, letras, sefirot, etc. **Verificado**: typecheck limpio, tests en verde (43 passed, 6 todo esperados por Q-007/Q-008).
- [x] **UI de Resultado mejorada** (cambio externo a esta sesión de chat, ya en el working tree): grid `.resumen` con 4 tarjetas (número de nombre, camino de vida, letra hebrea, sefirá) arriba de la lectura; botones de descarga reorganizados en grid de 2 columnas; nuevo `.boton-volver` con estilo propio.
- [x] Exploración de integración con IA en runtime (DeepSeek/Qwen) para lecturas más largas: **se descartó por ahora** a favor de mejorar `significados.json` una sola vez con un modelo potente offline — evita todo el costo/seguridad de un backend con rate-limit y circuit breaker que se había diseñado (Netlify Function + Netlify Blobs para límite de 2 nombres/día por IP + fallback a lectura determinista). Ese diseño queda documentado abajo por si se retoma la IA en runtime más adelante.

## Pendiente inmediato

- [ ] **Commitear los cambios de esta sesión** (`git status` muestra `src/app.tsx`, `src/data/significados.json`, `src/ui/CartaSVG.tsx`, `src/ui/Resultado.tsx`, `src/ui/styles.css` modificados, todo sin stagear). Sugerido: separar en 2-3 commits (contenido `significados.json` / UI resumen+carta / PDF compacto+tagline) o uno solo si se prefiere simple.
- [ ] Probar la exportación a PDF real en el navegador (Guardar como PDF) para confirmar que quedó compacta y sin la carta ocupando una página casi vacía.
- [ ] Revisar a mano el recorte de 90 caracteres de `frase` en `carta.ts` contra los nuevos textos de `significados.json` (la regla de spec pedía que el corte caiga en un punto natural — el prompt lo pidió pero no se verificó fixture por fixture).
- [ ] Deploy real a Netlify y verificación en producción (sigue sin probarse, ya estaba pendiente de sesiones previas).
- [ ] Capturas de pantalla reales para el README (sigue pendiente).

## Pendiente (V1.1, no bloqueante, arrastrado de sesiones previas)

- [ ] Resolver Q-007 (regla de transliteración vs. fixtures de referencia de spec 01) y su consecuencia Q-008.
- [ ] Confirmar Q-009 (sefirá/letra de la carta: ¿nombre o camino de vida?).
- [ ] Considerar `LLMProvider` (implementa `NarrativeProvider`) si más adelante se quiere IA en runtime — diseño de rate-limit/circuit-breaker ya pensado (ver nota abajo).

## Decisión de arquitectura: IA en runtime (evaluada, no implementada)

Si en el futuro se retoma la idea de generar lecturas por IA en vivo (DeepSeek elegido como proveedor):
- Requiere backend: Netlify Function como proxy (la API key no puede vivir en el cliente).
- Rate-limit: máx. 2 nombres distintos por IP por día, contador en Netlify Blobs (stateless entre invocaciones).
- Circuit breaker: contador global de llamadas IA/día; si se supera un umbral (propuesto 300/día), se corta la IA site-wide y cae a la lectura determinista existente — nunca se rompe la experiencia ni se dispara el costo por ataque.
- Se descartó implementar esto ahora porque mejorar `significados.json` una sola vez con un modelo potente offline logra el objetivo (textos más largos y variados) sin ninguno de los riesgos de costo/seguridad de una integración en runtime.

## Notas

- Ideas de skills reutilizables para `~/.claude/skills/` (global) y para el homelab (`~/dev/3_proxmox`) quedaron documentadas en memoria (`skills_backlog.md`), no en este repo — no aplica directamente a Shoresh salvo la idea de una skill `gematria:print-styles` para no repetir el trabajo de hoy sobre impresión/PDF.
- Comandos para verificar en cada commit siguen siendo: `npx vitest run`, `npm run typecheck`, `npm run build`, `npx playwright test`.
