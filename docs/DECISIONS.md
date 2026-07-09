# DECISIONS.md

ADRs cortos: contexto, decisión, consecuencia. Uno por decisión de arquitectura no trivial.

---

## ADR-001: Reglas de vocales internas a/e ajustadas para calzar los 5 fixtures obligatorios (spec 01)

**Contexto:** la spec 01 exige que los 5 fixtures obligatorios (Mario, Carolina, Romero, Ávila, Paola) calcen exacto. Con la regla simple "vocal interna a/e siempre muda", "Paola" no cerraba: la `a` interna después de `o` necesitaba producir א para llegar a פאולה = 122.

**Decisión:** las vocales `a`/`e` internas se omiten (mudas, sin niqud) salvo que estén en hiato (junto a otra vocal, antes o después). En ese caso se comportan como si fueran iniciales y mapean a א. La spec 01 autoriza explícitamente ajustar reglas de vocales (no de consonantes) para cerrar los 5 fixtures obligatorios.

**Consecuencia:** los 5 obligatorios pasan exacto. De los 7 fixtures de "referencia" (no obligatorios) de la misma tabla, solo 2 (Hernán, Cofré) calzan con esta regla; los otros 5 quedan documentados como discrepancia en [QUESTIONS.md](../QUESTIONS.md) Q-007 y sus tests permanecen `.todo` en `tests/unit/translit.test.ts`.

## ADR-002: Colapso de dobles consonantes antes de mapear a hebreo

**Contexto:** el castellano usa dígrafos/dobles (`rr`, `ss`, `nn`, `cc`) que no tienen equivalente fonético doble en hebreo sin niqud.

**Decisión:** `rr`, `ss`, `nn`, `cc` se colapsan a una sola consonante antes de la fase de mapeo letra a letra. `ll` se mantiene como dígrafo propio (mapea a לי, lamed+yud) porque fonéticamente no es una doble simple sino un sonido distinto en la mayoría de variantes del castellano.

**Consecuencia:** reduce el valor de guematria de palabras con dobles (ej. "Rossanna") por debajo de lo que da la tabla de referencia de spec 01 (ver Q-007). No se revirtió esta regla porque los 5 fixtures obligatorios no tienen dobles y no se ven afectados; el impacto queda acotado a los fixtures de referencia, ya marcados `.todo`.

## ADR-003: La carta compartible destaca la sefirá y letra del camino de vida, no del nombre

**Contexto:** spec 05 pide que `<CartaSVG>` destaque "la sefirá del usuario" y una "letra hebrea asociada", pero no especifica si estas se derivan del número de nombre o del camino de vida (ambos números 1-9 con sefirá asociada, ver spec 00/04).

**Decisión:** se usa el camino de vida como "número principal" para elegir la sefirá y la letra destacadas en la carta (`src/core/carta.ts`), por ser el número central de la numerología clásica (equivalente al "life path number"). El número de nombre se muestra igualmente en la carta, pero sin sefirá/letra propia.

**Consecuencia:** decisión reversible sin tocar la UI: si Mario prefiere que la carta destaque la sefirá del nombre en vez de la del camino, alcanza con cambiar `datosCarta()` en `carta.ts`. Registrado también como duda abierta en QUESTIONS.md (Q-009).

## ADR-004: No pasar `ref` a través de componentes función de Preact para acceder al DOM

**Contexto:** al implementar la descarga de la carta (`<CartaSVG>` → canvas → PNG), se intentó pasar un `ref` de Preact como prop a `<CartaSVG ref={svgRef} />` y reenviarlo manualmente al `<svg>` interno. En tiempo de ejecución, `svgRef.current` terminaba con un valor truthy que NO era un `Node` real (`XMLSerializer.serializeToString()` fallaba con `TypeError: parameter 1 is not of type 'Node'`), detectado recién en el test E2E de Playwright, no en unit tests ni typecheck.

**Decisión:** en vez de reenviar `ref` a través del componente función, se envuelve el `<CartaSVG>` en un `<div ref={contenedorRef}>` en el componente padre (`Resultado.tsx`) y se obtiene el `<svg>` real con `contenedorRef.current.querySelector('svg')` al momento de descargar.

**Consecuencia:** patrón a seguir en el resto de la UI: si un componente hijo necesita exponer su nodo DOM a un padre, envolver con un contenedor con ref propio en vez de intentar reenviar `ref` como prop, salvo que se verifique explícitamente con una prueba de runtime (no alcanza con `tsc`, que no detectó el problema).

## ADR-005: Descarga de "todo en PDF" vía `window.print()`, sin librería de PDF

**Contexto:** se pidió poder descargar la lectura completa (texto + carta) en un PDF. Las opciones eran (a) agregar una librería como `jsPDF` + `html2canvas` para generar el PDF directamente con un clic, o (b) usar el diálogo de impresión nativo del navegador (`window.print()`) con CSS `@media print`, dejando que el usuario elija "Guardar como PDF".

**Decisión:** se usa `window.print()` sin agregar dependencias. Se añadió una clase `.no-imprimir` para ocultar botones/controles al imprimir, `@page { margin: 1.2cm }`, `break-inside: avoid` en las secciones y la carta, y `print-color-adjust: exact` para que el fondo oscuro se imprima (el usuario puede desactivar "gráficos de fondo" en su diálogo de impresión si prefiere ahorrar tinta).

**Consecuencia:** cero dependencias nuevas (coherente con CLAUDE.md: "no agregar dependencias fuera de las listadas sin justificarlo"), pero la UX requiere un paso extra del usuario (elegir "Guardar como PDF" en el diálogo del navegador) en vez de una descarga directa de un solo clic. Si en V1.1 se prioriza la UX de un clic, revisar esta decisión y evaluar `jsPDF`/`html2canvas`, registrando la nueva dependencia en QUESTIONS.md.
