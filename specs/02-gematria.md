# Spec 02: Guematria y reducción

Módulo: `src/core/gematria.ts`

## Funciones

```ts
gematria(hebreo: string): number
// suma de valores de letras. Valores estándar (mispar hejrají):
// א1 ב2 ג3 ד4 ה5 ו6 ז7 ח8 ט9 י10 כ20 ל30 מ40 נ50 ס60 ע70 פ80 צ90 ק100 ר200 ש300 ת400
// Letras finales (ך ם ן ף ץ) valen igual que las normales en V1.

reducir(n: number): ReduccionResult
// Suma de dígitos iterativa hasta 1 dígito, guardando la cadena completa.
// Ej: reducir(256) → { cadena: [256, 13, 4], final: 4, maestros: [], especiales: [13] }

analizarNombre(nombreCompleto: string): AnalisisNombre
// Separa por espacios, translitera y calcula cada palabra, suma total, reduce total.
// Partículas ("de","las","del","la","los","y") SÍ se transliteran y suman,
// pero se marcan con flag `particula: true` para que la UI las muestre atenuadas.
```

## Números que se preservan en la cadena (no se saltan, se destacan)

- **Maestros**: 11, 22, 33. Si aparecen en la cadena de reducción, se reduce igual hasta 1 dígito pero se marcan en `maestros[]`.
- **Especiales con guematria famosa**: 13 (Echad/Ahavá), 18 (Jai), 26 (YHVH), 21 (Ehyé), 15, 32, 72. Se marcan en `especiales[]` si aparecen en cualquier cadena.

## Fixtures obligatorios

```
reducir(256) → cadena [256, 13, 4], especiales [13]
reducir(452) → cadena [452, 11, 2], maestros [11]
reducir(360) → cadena [360, 9]
reducir(9)   → cadena [9]
reducir(48)  → cadena [48, 12, 3]
reducir(1274)→ cadena [1274, 14, 5]
```

## Casos borde

- `gematria("")` → 0
- Caracter no hebreo en el string → throw (nunca debería llegar; translit es el único productor)
- Nombre de una sola palabra → total = esa palabra
