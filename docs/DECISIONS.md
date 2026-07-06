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
