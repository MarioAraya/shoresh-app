# PLAN — Shoresh

## Estado

V1 MVP completo (ver FEATURES.md y CURRENT.md). Este plan cubre el cierre de cabos sueltos de V1 y el arranque de V1.1.

## Fase 0 — Cierre de V1 (bloqueado en decisiones de Mario)

1. **Resolver Q-007** (fixtures de referencia de spec 01)
   - Investigar convención de guematria alternativa que explique Araya=217, Rossanna=661, Mercedes=318, Mardones=360, Catalina=204 (ver hipótesis en QUESTIONS.md: mispar katan, milui, variantes sonoras/sordas).
   - Si Mario confirma una convención: ajustar `translit.ts` + destachar los 5 tests `.todo` en `tests/unit/translit.test.ts`.
   - Si Mario confirma que los fixtures de referencia estaban mal escritos en la spec: corregir `specs/01-transliteracion.md` y cerrar los tests como pasan con el valor calculado.
   - Verificar si esto resuelve Q-008 automáticamente (recalcular snapshot de "Mario Hernán Araya Romero").

2. **Confirmar Q-009** (carta: ¿sefirá del nombre o del camino de vida?)
   - Si cambia: solo tocar `datosCarta()` en `src/core/carta.ts` (diseño ya aislado para esto, ver ADR-003).

3. **Deploy real a Netlify**
   - `netlify.toml` ya existe, sin probar.
   - Verificar build en Netlify, revisar que la SPA resuelva rutas (no debería haber rutas, es una sola página).
   - Smoke test manual del flujo completo en producción.

## Fase 1 — V1.1: variación narrativa

1. Diseñar `LLMProvider` (implementa `NarrativeProvider` de `lectura.ts`) como alternativa a `TemplateProvider`.
   - Definir qué proveedor de LLM usar y cómo evitar romper "cero IA / cero backend en V1" (esto ya sería V1.1, requiere backend o llamada client-side a una API — registrar en QUESTIONS.md el trade-off de exponer una API key en el cliente vs. agregar backend).
2. Mantener `TemplateProvider` como fallback si `LLMProvider` falla o no hay conexión.

## Fase 2 — V1.1: pulido de producto

1. Capturas de pantalla reales para README (reemplazar descripciones textuales).
2. Resolver Q-002 a Q-006 con Mario (partículas del nombre, segundo apellido, monetización de la carta, uso de hora de nacimiento, analytics).
3. Si Mario pide analytics (Q-006): evaluar Plausible/Umami, mantener "cero backend propio".

## Riesgos / dependencias conocidas

- Q-007 es la dependencia crítica: toca el core de transliteración, así que cualquier cambio ahí puede mover números en toda la app (nombre, carta, síntesis). Debe resolverse con TDD estricto antes de tocar `translit.ts`.
- `LLMProvider` rompe la premisa "cero IA en V1" — es explícitamente V2/V1.1, no meterlo por error en el alcance de V1.

## Cómo verificar cada fase

```bash
npm test           # Vitest
npm run typecheck  # tsc --noEmit
npm run e2e        # Playwright
npm run build      # build de producción
```
