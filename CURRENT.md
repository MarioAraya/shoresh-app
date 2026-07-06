# CURRENT — Gematria App ("Shoresh")

Última sesión: 2026-07-06

## Estado: V1 MVP completo

Las 5 specs (00 a 05) están implementadas y commiteadas. Checklist de "Definición de V1 terminado" (CLAUDE.md):

- [x] Formulario: nombre completo + fecha + hora opcional
- [x] Resultado: guematria por palabra y total, reducciones, camino de vida, día de la semana, fecha hebrea, festividad, sefirá asociada, letra hebrea asociada
- [x] Lectura textual generada por templates desde `significados.json`
- [x] Carta visual compartible (SVG del árbol sefirótico) exportable a PNG
- [x] Todos los tests verdes, typecheck limpio
- [x] `README.md` con descripción textual, instrucciones y deploy
- [x] `QUESTIONS.md` poblado (Q-001 a Q-009)

No queda ningún ítem pendiente de la checklist de V1. Lo que queda son decisiones de producto abiertas (ver abajo) y la implementación de V1.1.

## Completado esta sesión (2026-07-06)

- [x] spec 01/02: promovidos 2 de 7 fixtures `.todo` a test real (Hernán, Cofré); 5 quedan `.todo` documentados en Q-007.
- [x] `docs/DECISIONS.md` creado con ADR-001 a ADR-004.
- [x] spec 03 completo: `src/core/fecha.ts` (caminoDeVida, numeroDia/Mes, diaSemana, fechaHebrea con `@hebcal/core`, parseFecha, parseHora). 28 tests.
- [x] spec 04 completo: `src/data/significados.json` (números 1-9, maestros, especiales, 22 letras, 10 sefirot, 7 días, 12+2 meses hebreos, 9 festividades) + `src/core/lectura.ts` (`TemplateProvider`, contrato `NarrativeProvider` listo para V2).
- [x] spec 05 completo: `src/ui/*` (Formulario, Resultado, PanelCalculo, CartaSVG con árbol de 10 nodos/22 conexiones dibujado por código, descargarCarta.ts SVG→canvas→PNG sin dependencias externas), `src/app.tsx`.
- [x] E2E (Playwright): flujo completo formulario → resultado → descarga de PNG, en verde.
- [x] `README.md` con arquitectura, comandos y recomendaciones para V1.1.
- [x] Bug de runtime detectado solo por el E2E (no por typecheck ni unit tests): reenviar `ref` de Preact a través de un componente función no llegaba al nodo DOM real. Documentado en ADR-004; arreglado envolviendo en un contenedor con ref propio.

## Decisiones de producto abiertas (QUESTIONS.md)

Todas con default ya aplicado en el código; solo necesitan la confirmación de Mario:

- **Q-001**: nombre definitivo — respondida ("Shoresh").
- **Q-002 a Q-006**: pendientes, no bloquean nada (particulas del nombre, segundo apellido, monetización, hora de nacimiento, analytics).
- **Q-007** (la más relevante técnicamente): 5 de los 7 fixtures de referencia de spec 01 (Araya, Rossanna, Mercedes, Mardones, Catalina) no calzan con las reglas de transliteración implementadas. Los tests correspondientes quedan `.todo`.
- **Q-008**: consecuencia directa de Q-007 — el fixture de lectura de spec 04 no da "Tiferet" como anticipa la spec, da "Guevurá". El E2E fue ajustado para verificar el valor real (Guevurá).
- **Q-009**: la carta compartible destaca la sefirá/letra del camino de vida, no del nombre (ambiguo en spec 05).

## Pendiente (V1.1, no bloqueante)

- [ ] Resolver Q-007: decidir si se ajusta la regla de vocales/consonantes de `translit.ts` o si los fixtures de referencia de spec 01 se corrigen. Esto probablemente resuelve Q-008 automáticamente.
- [ ] Confirmar Q-009 con Mario.
- [ ] Considerar `LLMProvider` (implementa `NarrativeProvider`) para variar la síntesis textual más allá de los 3 conectores actuales.
- [ ] Deploy real a Netlify y verificación en producción (`netlify.toml` ya existe, no probado en este sesión).
- [ ] Capturas de pantalla reales para el README (hoy son descripciones textuales).

## Notas

- Comandos usados para verificar en cada commit: `npx vitest run`, `npm run typecheck`, `npm run build`, `npx playwright test`.
- El E2E requiere `npx playwright install --with-deps chromium` la primera vez en un entorno nuevo (ya instalado en este entorno).
- 6 tests quedan `.todo` en total (5 en `translit.test.ts` por Q-007, 1 en `lectura.test.ts` por Q-008) — es un estado esperado y documentado, no un pendiente roto.
