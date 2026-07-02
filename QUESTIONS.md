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
- Respuesta de Mario: (pendiente)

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
