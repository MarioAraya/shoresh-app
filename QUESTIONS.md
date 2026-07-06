# QUESTIONS.md

Preguntas para Mario. Claude Code: agrega aquí toda duda que encuentres durante la implementación, con este formato. NO esperes respuesta para continuar; usa el default y sigue.

```
## Q-XXX: [título corto]
- Contexto: [por qué surgió]
- Decisión tomada (default): [qué hiciste]
- Alternativas: [opciones que Mario puede elegir después]
- Respuesta de Mario: (pendiente)
```

---

## Q-001: Nombre definitivo de la app
- Contexto: se necesita nombre para título, carta compartible y dominio.
- Decisión tomada (default): "Shoresh" (raíz) como placeholder.
- Alternativas: Guematria.app, MiNumeroHebreo, Shoresh, otro. Revisar disponibilidad de dominio .cl / .app.
- Respuesta de Mario: Shoresh

## Q-002: ¿Las partículas del nombre suman al total?
- Contexto: "de las" en "Rossanna de las Mercedes". Spec 02 dice que SÍ suman (marcadas atenuadas).
- Decisión tomada (default): suman.
- Alternativas: excluirlas del total; hacerlo configurable con un toggle.
- Respuesta de Mario: (pendiente)

## Q-003: ¿Incluir segundo apellido por defecto en el análisis?
- Contexto: en Chile el nombre completo incluye dos apellidos; en otros países hispanos a veces uno.
- Decisión tomada (default): se analiza todo lo que el usuario escriba, sin campos separados.
- Alternativas: campos separados nombre/apellidos con pesos distintos.
- Respuesta de Mario: (pendiente)

## Q-004: Monetización de la carta
- Contexto: la carta PNG es el growth loop; podría llevar marca de agua.
- Decisión tomada (default): URL de la app pequeña al pie, sin marca de agua.
- Alternativas: marca de agua removible en versión de pago (V2).
- Respuesta de Mario: (pendiente)

## Q-005: ¿Hora de nacimiento influye en algo más que la fecha hebrea?
- Contexto: en la conversación de diseño se usó la hora (3:33) para lectura de letras. V1 solo la usa para desambiguar el día hebreo (post 18:00).
- Decisión tomada (default): solo desambiguación hebrea. Si la hora tiene dígitos repetidos (3:33, 11:11, 22:22), mostrar la letra/número asociado como dato extra.
- Alternativas: ignorar la hora por completo; lectura completa de la hora.
- Respuesta de Mario: (pendiente)

## Q-006: Analytics
- Contexto: sin backend, pero medir uso ayuda a iterar.
- Decisión tomada (default): ninguno en V1.
- Alternativas: Plausible o Umami (privacy-friendly) en V1.1.
- Respuesta de Mario: (pendiente)

## Q-007: Fixtures de referencia de spec 01 no calzan con la implementación
- Contexto: la spec 01 (tabla "fixtures de referencia") da 7 valores de guematria. Los 5 obligatorios (Mario, Carolina, Romero, Ávila, Paola) calzan exacto con las reglas implementadas en `translit.ts`. De los 7 de referencia, solo 2 calzan: Hernán (305=305) y Cofré (391=391). Los otros 5 difieren:
  - Araya: referencia 217, calculado 216
  - Rossanna: referencia 661, calculado 321 (la regla de colapsar dobles `ss`→`s` antes de mapear reduce mucho el valor; sin colapsar tendría una ס extra = +60, aún no cierra los ~340 de diferencia)
  - Mercedes: referencia 318, calculado 360
  - Mardones: referencia 360, calculado 356
  - Catalina: referencia 204, calculado 595 (la mayor discrepancia; con las reglas actuales el mínimo posible para C-A-T-A-L-I-N-A ya supera 204 solo con ק+ת, por lo que 204 no es alcanzable con la tabla de consonantes documentada)
- Decisión tomada (default): NO se ajustaron las reglas de consonantes para forzar estos 5 valores (la spec solo autoriza ajustar reglas de vocales para los 5 fixtures obligatorios, no reglas de consonantes para los de referencia). Los 5 tests quedan `.todo` con el valor calculado anotado; los 2 que coinciden (Hernán, Cofré) se promovieron a test real.
- Alternativas: revisar si la tabla de referencia usa una convención de guematria distinta (ej. mispar katan, milui, o variantes sonoras/sordas de c/s/n) y ajustar `docs/DECISIONS.md` + spec 01 si Mario confirma cuál.
- Respuesta de Mario: (pendiente)

## Q-008: Sefirá del nombre del fixture de spec 04 no da Tiferet
- Contexto: spec 04 dice que el snapshot de "Mario Hernán Araya Romero, 02-12-1983, 03:33" debe incluir "Tiferet" como sefirá del nombre. Con la implementación actual (Araya=216, ver Q-007) el total de guematria del nombre completo es 1229, que reduce a 5 (Guevurá), no a 6 (Tiferet). Si Araya fuera 217 (valor de referencia de spec 01), el total sería 1230 → reduce a 6 → Tiferet, cerrando exacto con lo que anticipa la spec 04.
- Decisión tomada (default): se implementó `lectura.ts` calculando la sefirá del nombre a partir de la reducción real de `analizarNombre()` (sin forzar el valor). El test que verifica "Tiferet" quedó `.todo`; se agregó un test real que confirma la sefirá actual (Guevurá) para dejar explícito el comportamiento vigente.
- Alternativas: si se resuelve Q-007 corrigiendo la regla de vocal interna para que Araya dé 217, este fixture de lectura debería empezar a mostrar Tiferet automáticamente, sin tocar `lectura.ts`.
- Respuesta de Mario: (pendiente)

## Q-009: ¿La carta compartible destaca la sefirá/letra del nombre o del camino de vida?
- Contexto: spec 05 pide destacar "la sefirá del usuario" y una "letra hebrea asociada" en `<CartaSVG>`, sin aclarar si viene del número de nombre o del camino de vida.
- Decisión tomada (default): se usa el camino de vida (ver `docs/DECISIONS.md` ADR-003). El número de nombre igual se muestra en la carta, pero sin sefirá/letra destacada propia.
- Alternativas: destacar la del nombre; destacar ambas con dos árboles/marcas; dejarlo configurable.
- Respuesta de Mario: (pendiente)
