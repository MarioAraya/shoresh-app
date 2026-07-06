# Shoresh (raíz) — Guematria y numerología de fecha

Calculadora de numerología judía (guematria) y numerología de fecha para nombres en castellano. V1 MVP: 100% determinista, sin IA, corre entero en el navegador.

> Nombre provisorio, ver `QUESTIONS.md` Q-001.

## Qué hace

1. Ingresas un nombre completo y una fecha de nacimiento (hora opcional).
2. La app calcula:
   - Guematria de cada palabra del nombre y el total, con sus reducciones numerológicas.
   - Camino de vida (suma y reducción de la fecha completa).
   - Día de la semana, fecha hebrea equivalente (vía `@hebcal/core`) y festividad si corresponde.
   - Sefirá y letra hebrea asociadas.
   - Una lectura textual generada por templates a partir de una base de significados en español.
3. Genera una carta compartible (SVG 1080x1350, formato historia de Instagram/WhatsApp) con el árbol sefirótico y los datos principales, descargable como PNG.

## Capturas (descripción textual)

- **Formulario**: fondo azul noche, tres campos (nombre completo, fecha, hora opcional) y un botón dorado "Calcular".
- **Resultado**: seis secciones en tarjetas oscuras con borde sutil (Tu nombre, Tu número de nombre, Tu camino de vida, Tu día de nacimiento, Resonancias, Síntesis), seguidas de un panel colapsable "Cómo se calculó" con una tabla de transliteración, la carta SVG centrada y el botón "Descargar imagen".
- **Carta**: fondo azul noche, nombre de pila en dorado arriba, números principales, árbol sefirótico de 10 círculos conectados por 22 líneas con la sefirá del camino de vida destacada en dorado y más grande, la letra hebrea asociada en grande, una frase de esencia y, al pie, la URL de la app y el disclaimer.

## Cómo correr

```bash
npm install
npm run dev        # http://localhost:5173
```

## Comandos

```bash
npm run dev        # servidor de desarrollo (Vite)
npm test           # Vitest en modo run
npm run test:watch # Vitest en modo watch
npm run e2e        # Playwright (build + preview + 1 test E2E)
npm run build      # typecheck + build de producción
npm run typecheck  # tsc --noEmit
```

## Arquitectura

Todo el cálculo vive en `src/core/` como funciones puras, 100% testeadas con Vitest, sin dependencias del DOM:

- `translit.ts` — transliteración castellano → hebreo (spec 01)
- `gematria.ts` — suma de guematria y reducción numerológica (spec 02)
- `fecha.ts` — camino de vida, día de la semana y fecha hebrea vía `@hebcal/core` (spec 03)
- `correspondencias.ts` — mapeos compartidos número → sefirá / número → letra
- `lectura.ts` — genera la lectura textual desde `src/data/significados.json` (spec 04), con un contrato `NarrativeProvider` (`TemplateProvider` en V1) preparado para un futuro `LLMProvider` en V2
- `carta.ts` — deriva los datos puros que consume `<CartaSVG>`

`src/ui/` solo presenta: `Formulario`, `Resultado`, `PanelCalculo`, `CartaSVG` y `descargarCarta.ts` (SVG → canvas → PNG, sin dependencias externas).

## Deploy

Target: Netlify (ver `netlify.toml`). `npm run build` genera `dist/` listo para publicar.

## Estado del proyecto

- Todos los tests unitarios y el E2E están en verde; `typecheck` limpio.
- Hay 7 tests `.todo` en `tests/unit/translit.test.ts` y 1 en `tests/unit/lectura.test.ts`: corresponden a fixtures de referencia de spec 01 que no calzan con la implementación (ver `QUESTIONS.md` Q-007 y Q-008) y que la spec pide no "arreglar" silenciosamente.
- Todas las decisiones ambiguas de producto y las discrepancias encontradas durante la implementación están documentadas en `QUESTIONS.md` (Q-001 a Q-009); las decisiones de arquitectura, en `docs/DECISIONS.md` (ADR-001 a ADR-004).

## Recomendado para V1.1

- Resolver Q-007 (revisar la convención de guematria de la tabla de referencia de spec 01) — probablemente destrabe también Q-008 y el fixture `.todo` de la lectura.
- Confirmar Q-009 (si la carta debe destacar la sefirá del nombre en vez de la del camino de vida).
- Nombre definitivo de la app y dominio (Q-001).
- Considerar `LLMProvider` como alternativa a `TemplateProvider` para variar más la síntesis textual.
