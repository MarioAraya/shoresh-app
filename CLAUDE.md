# Gematria App (nombre provisorio: "Shoresh")

Calculadora de numerología judía (guematria) y numerología de fecha para nombres en castellano. V1 MVP sin IA: todo determinista, client-side, deploy Netlify.

## Modo de trabajo: AUTÓNOMO

- NO preguntes al usuario durante la implementación del V1. Toma decisiones razonables, documéntalas y sigue.
- Toda decisión ambigua o duda de producto se registra en `QUESTIONS.md` (formato definido ahí) y se resuelve con el criterio por defecto indicado en las specs. El usuario responderá después e iterará.
- Documenta cada módulo con un bloque de comentario al inicio (propósito, entradas, salidas) y mantén `docs/DECISIONS.md` con decisiones de arquitectura (formato ADR corto: contexto, decisión, consecuencia).
- Commits pequeños y frecuentes con mensajes convencionales (`feat:`, `fix:`, `test:`, `docs:`, `chore:`).

## Stack

- **Preact 10 + Vite + TypeScript** (strict)
- **Vitest** para unit tests, **Playwright** para el E2E principal (1 solo flujo)
- **@hebcal/core** para calendario hebreo (fecha gregoriana → hebrea, festividades)
- CSS vanilla con variables custom, mobile-first. Sin Tailwind ni frameworks CSS.
- Cero backend en V1. Cero IA en V1. Todo corre en el browser.
- Deploy target: Netlify (incluir `netlify.toml`)

## Metodología: SDD + TDD

1. Lee TODAS las specs en `specs/` antes de escribir código (orden: 00 a 05).
2. Por cada spec: primero los tests (fixtures incluidos en la spec), luego la implementación mínima que los pasa, luego refactor.
3. Los fixtures de las specs son la fuente de verdad. Si un fixture parece inconsistente con las reglas, NO lo cambies silenciosamente: implementa la regla, marca el fixture con `.todo` y registra la discrepancia en `QUESTIONS.md`.
4. Cobertura objetivo del core (`src/core/`): 100% de las reglas de spec con al menos un test cada una.

## Estructura

```
src/
├── core/                  # lógica pura, sin DOM, 100% testeada
│   ├── translit.ts        # castellano → hebreo (spec 01)
│   ├── gematria.ts        # suma y reducción (spec 02)
│   ├── fecha.ts           # camino de vida, día semana, hebcal (spec 03)
│   └── lectura.ts         # arma la lectura desde significados (spec 04)
├── data/
│   └── significados.json  # base de significados (spec 04)
├── ui/                    # componentes Preact (spec 05)
└── app.tsx
tests/
├── unit/                  # Vitest, espeja src/core
└── e2e/                   # Playwright, 1 flujo
docs/
└── DECISIONS.md
QUESTIONS.md
```

## Convenciones

- Español para UI, textos y contenido. Inglés para código (nombres de variables, funciones).
- NUNCA usar doble guion `--` en textos visibles al usuario ni en documentación en español (en flags de CLI dentro de scripts está bien).
- Funciones puras en `src/core/`. Nada de estado global. Los componentes UI solo presentan.
- No agregar dependencias fuera de las listadas sin registrarlo en `QUESTIONS.md` con justificación.

## Comandos

```bash
npm run dev        # Vite dev server
npm test           # Vitest en modo run
npm run test:watch # Vitest watch
npm run e2e        # Playwright
npm run build      # build producción
npm run typecheck  # tsc --noEmit
```

## Definición de "V1 terminado"

- [ ] Formulario: nombre completo + fecha de nacimiento (+ hora opcional)
- [ ] Resultado: guematria por palabra y total, reducciones, camino de vida, día de la semana, fecha hebrea, festividad si aplica, sefirá asociada, letra hebrea asociada
- [ ] Lectura textual generada por templates desde `significados.json`
- [ ] Carta visual compartible (SVG del árbol sefirótico con la sefirá del usuario marcada) exportable a PNG
- [ ] Todos los tests verdes, typecheck limpio
- [ ] `README.md` con screenshots (descripción textual si no puedes capturar), instrucciones de uso y deploy
- [ ] `QUESTIONS.md` poblado con las dudas encontradas
