# Spec 01: Transliteración castellano → hebreo

Módulo: `src/core/translit.ts`

No existe un estándar único castellano→hebreo. Esta spec define NUESTRAS reglas. Son la fuente de verdad de toda la app. La función principal:

```ts
translit(palabra: string): { hebreo: string; letras: LetraHebrea[] }
```

## Normalización previa

1. Lowercase, trim.
2. Quitar tildes para el mapeo (á→a, é→e, í→i, ó→o, ú→u, ü→u). La ñ se trata aparte.
3. Colapsar letras dobles a una sola ANTES de mapear: ss→s, nn→n, rr→r, ll→"ll" (dígrafo, ver tabla), cc→c.
4. La h muda se elimina (Hernán → ernan... EXCEPCIÓN: h inicial se mapea a ה. Ver regla H).

## Tabla de consonantes

| Latín | Hebreo | Valor | Nota |
|---|---|---|---|
| b, v | ב | 2 | |
| c (ante a,o,u), k, q | ק | 100 | c fuerte |
| c (ante e,i), z, s | ס | 60 | c suave |
| ch | צ | 90 | dígrafo |
| d | ד | 4 | |
| f | פ | 80 | |
| g (ante a,o,u), gu (ante e,i) | ג | 3 | g fuerte |
| g (ante e,i), j | ח | 8 | sonido /x/ |
| h inicial | ה | 5 | Hernán → ה... |
| h interna | (se omite) | 0 | |
| l | ל | 30 | |
| ll | לי | 40 | lamed+yud |
| m | מ | 40 | |
| n | נ | 50 | |
| ñ | ני | 60 | nun+yud |
| p | פ | 80 | |
| r | ר | 200 | |
| t | ת | 400 | |
| w | ו | 6 | |
| x | קס | 160 | |
| y (consonante, inicio de sílaba) | י | 10 | |

## Reglas de vocales (las importantes)

- **i** → י (10) siempre
- **o, u** → ו (6) siempre
- **a, e internas** → se OMITEN (como en hebreo sin niqud)
- **a, e iniciales de palabra** → א (1). Ej: Ávila → א..., Elena → א...
- **a final de palabra** → ה (5). Ej: Carolina → ...נה
- **e final de palabra** → ה (5). Ej: Cofré → ...ה
- **o, u finales** → ו (6), misma regla general
- **i final** → י (10), misma regla general
- Diptongos: se aplican las reglas letra a letra en orden (ej: "io" → יו = 16)

## Fixtures obligatorios (tests primero)

Estos valores provienen del diseño del producto y DEBEN pasar:

| Palabra | Hebreo esperado | Guematria |
|---|---|---|
| Mario | מריו | 256 |
| Carolina | קרולינה | 401 |
| Romero | רומרו | 452 |
| Ávila | אבילה | 48 |
| Paola | פאולה | 122 |

Estos son fixtures de referencia con valor esperado APROXIMADO. Implementa la regla; si el resultado difiere, marca el test como `.todo`, deja el valor calculado en el mensaje y registra en `QUESTIONS.md`:

| Palabra | Valor de referencia |
|---|---|
| Hernán | 305 |
| Araya | 217 |
| Rossanna | 661 |
| Mercedes | 318 |
| Cofré | 391 |
| Mardones | 360 |
| Catalina | 204 |

Nota de coherencia: "Paola" = פאולה implica que una vocal a/o interna tras otra vocal inicial SÍ genera א interna cuando la palabra empieza en consonante+a... Si al implementar encuentras que las reglas de vocales no producen exactamente los 5 fixtures obligatorios, tienes permiso para AJUSTAR las reglas de vocales (solo vocales, no consonantes) hasta que los 5 obligatorios pasen, documentando el ajuste en `docs/DECISIONS.md` y en esta spec (edítala).

## Casos borde (tests requeridos)

- Palabra vacía o solo espacios → error controlado
- Caracteres no alfabéticos (números, emojis) → se ignoran con warning en el resultado
- Nombres compuestos con "de", "las", "del", "la": la UI los trata como palabras separadas y calcula cada una (spec 02 decide si suman al total; sí suman)
- Mayúsculas/minúsculas: indiferente
