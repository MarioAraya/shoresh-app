# FEATURES — Shoresh

Estado de features por spec. Fuente de verdad de progreso funcional (complementa CURRENT.md, que es más volátil).

## V1 (MVP)

### Spec 01/02 — Transliteración y guematria
- [x] Transliteración castellano → hebreo (`src/core/translit.ts`)
- [x] Suma de guematria (`gematria()`)
- [x] Reducción numerológica con detección de números maestros (11/22/33) y especiales (13/15/18/21/26/32/72)
- [x] 5 fixtures obligatorios de spec 01 pasan exacto (Mario, Carolina, Romero, Ávila, Paola)
- [ ] 5 de 7 fixtures de referencia de spec 01 no calzan (Araya, Rossanna, Mercedes, Mardones, Catalina) — bloqueado en Q-007

### Spec 03 — Numerología de fecha
- [x] Camino de vida (`caminoDeVida()`)
- [x] Número de día / mes (`numeroDia()`, `numeroMes()`)
- [x] Día de la semana (`diaSemana()`)
- [x] Fecha hebrea vía `@hebcal/core` con ambigüedad por hora (`fechaHebrea()`)
- [x] Detección de festividad (Janucá, Pésaj, Sucot, Rosh Hashaná, Yom Kipur, Shavuot, Purim, Tu BiShvat, Lag BaOmer)
- [x] Validación de fecha (año 4 dígitos, 29 feb bisiesto) y hora (`parseFecha()`, `parseHora()`)

### Spec 04 — Significados y lectura
- [x] `src/data/significados.json`: números 1-9, maestros 11/22/33, especiales, 22 letras del alefbet, 10 sefirot, 7 días, 12+2 meses hebreos, 9 festividades
- [x] `lectura.ts`: `TemplateProvider` con 6 secciones (nombre, número de nombre, camino de vida, día de nacimiento, resonancias, síntesis)
- [x] Contrato `NarrativeProvider` listo para un futuro `LLMProvider`
- [x] Sin palabras prohibidas (verificado por test)
- [ ] Snapshot de "Mario Hernán Araya Romero" no da "Tiferet" como anticipa la spec — bloqueado en Q-008 (consecuencia de Q-007)

### Spec 05 — UI y carta compartible
- [x] Formulario (nombre, fecha, hora opcional) con validación inline
- [x] Resultado: secciones de lectura + panel "Cómo se calculó" + disclaimer
- [x] `<CartaSVG>`: árbol sefirótico 10 nodos / 22 conexiones, dibujado por código, formato 1080x1350
- [x] Descarga PNG (SVG → canvas → PNG, sin dependencias externas)
- [x] Descarga de PDF completo (`window.print()` + `@media print` compacto, sin la carta ocupando página vacía)
- [x] Tema oscuro, mobile-first, max-width 640px
- [x] Grid `.resumen` con 4 tarjetas resumen (número de nombre, camino de vida, letra hebrea, sefirá) arriba de la lectura
- [x] Textos de `significados.json` reescritos/ampliados con modelo potente offline (más largos y variados, sin costo de IA en runtime)
- [x] E2E (Playwright): flujo completo formulario → resultado → descarga

### Documentación
- [x] `README.md` (arquitectura, comandos, deploy, estado)
- [x] `docs/DECISIONS.md` (ADR-001 a ADR-004)
- [x] `QUESTIONS.md` (Q-001 a Q-009)

## V1.1 (backlog, no iniciado)

- [ ] Resolver Q-007 (regla de transliteración vs. fixtures de referencia de spec 01)
- [ ] Confirmar Q-009 (sefirá/letra de la carta: ¿nombre o camino de vida?)
- [ ] `LLMProvider` (implementa `NarrativeProvider`) para variar la síntesis más allá de los 3 conectores actuales
- [ ] Deploy a Netlify + verificación en producción
- [ ] Capturas de pantalla reales para el README
- [ ] Analytics (Q-006, si Mario lo pide)
- [ ] Marca de agua / monetización de la carta (Q-004, si Mario lo pide)
