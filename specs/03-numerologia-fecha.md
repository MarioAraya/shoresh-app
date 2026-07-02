# Spec 03: Numerología de fecha + calendario hebreo

Módulo: `src/core/fecha.ts` (usa `@hebcal/core`)

## Funciones

```ts
caminoDeVida(fecha: Date): ReduccionResult
// Suma TODOS los dígitos de dd+mm+yyyy y reduce.
// Ej: 02-12-1983 → 2+1+2+1+9+8+3 = 26 → 8

numeroDia(fecha: Date): ReduccionResult   // día del mes reducido: 25 → 7
numeroMes(fecha: Date): number             // mes calendario: julio → 7
diaSemana(fecha: Date): DiaSemanaInfo      // nombre + número (domingo=1 ... sábado=7)

fechaHebrea(fecha: Date, hora?: string): FechaHebreaInfo
// Conversión con @hebcal/core. IMPORTANTE: si hora < 18:00 no hay ambigüedad;
// si hora >= 18:00 (o desconocida), el día hebreo puede ser el siguiente.
// Si hora es undefined: calcular ambas posibilidades y marcar `ambigua: true`.
// Incluir: día, mes hebreo (nombre), año, y festividad si la fecha cae en una
// (Janucá, Pésaj, Sucot, Rosh Hashaná, Yom Kipur, Shavuot, Purim, Tu BiShvat, Lag BaOmer).
```

## Fixtures obligatorios

```
caminoDeVida(1983-12-02) → cadena [26, 8]
caminoDeVida(1980-07-25) → cadena [32, 5]
numeroDia(día 25)        → cadena [25, 7]
numeroDia(día 2)         → cadena [2]
diaSemana(1983-12-02)    → viernes (6)
diaSemana(1980-07-25)    → viernes (6)
fechaHebrea(1983-12-02)  → mes Kislev, año 5744, festividad Janucá
```

Si algún fixture de hebcal difiere (ej: día exacto de Kislev), el resultado de hebcal MANDA: corrige el fixture y anota en `docs/DECISIONS.md`.

## Casos borde

- Fechas futuras → permitidas (para bebés por nacer), con nota en UI
- Años de 2 dígitos → rechazar, pedir 4 dígitos
- 29 de febrero → válido si el año es bisiesto
- Hora "3:33" y "03:33" → ambas válidas; validar formato HH:MM 24h
