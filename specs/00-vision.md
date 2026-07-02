# Spec 00: Visión y producto

## Qué es

Web app que, a partir del **nombre completo en castellano** y la **fecha de nacimiento**, entrega:

1. Guematria de cada palabra del nombre (translit. al hebreo + valor + reducción)
2. Guematria total del nombre y su reducción
3. Camino de vida desde la fecha (suma de dígitos, reducción)
4. Número del día (día del mes reducido) y del mes
5. Día de la semana de nacimiento y su significado
6. Fecha en calendario hebreo + festividad judía si coincide (vía hebcal)
7. Sefirá y letra hebrea asociadas a los números principales
8. Una **lectura textual** en español, cálida y clara, generada por templates (sin IA)
9. Una **carta visual compartible** (SVG → PNG) con los números y el árbol sefirótico

## Qué NO es (V1)

- No usa LLM ni ninguna API de IA
- No guarda datos (sin backend, sin cuentas, sin analytics invasivo)
- No es astrología ni tarot: solo guematria + numerología de fecha
- No pretende ser doctrina religiosa: incluir SIEMPRE un disclaimer visible ("lectura simbólica inspirada en la tradición, no doctrina ni predicción")

## Usuario objetivo

Público hispanohablante curioso de espiritualidad/numerología, móvil primero, que llega por un link compartido en WhatsApp o Instagram. La carta compartible es el loop de crecimiento.

## Principios

- **El código calcula, los textos interpretan.** Ningún número sale de un texto; todos salen de `src/core/`.
- **Honestidad**: la app siempre muestra el cálculo (transparencia del método), no solo la conclusión.
- **Respeto**: tono cálido, nunca fatalista. Prohibido predecir muerte, enfermedad, ruptura o desgracia.

## Modelo de negocio (V2, no implementar ahora)

Cálculo gratis. Lectura profunda personalizada con LLM como feature de pago. Dejar la arquitectura de `lectura.ts` con una interfaz que permita enchufar un provider de narrativa después.
