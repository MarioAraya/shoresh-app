# Spec 04: Base de significados + generador de lectura

Módulos: `src/data/significados.json` + `src/core/lectura.ts`

## significados.json (estructura)

```jsonc
{
  "numeros": {
    "1": { "sefira": "Keter", "titulo": "...", "esencia": "...", "luz": "...", "sombra": "...", "consejo": "..." },
    // ... 1 al 9
  },
  "maestros": { "11": {...}, "22": {...}, "33": {...} },
  "especiales": {
    "13": { "palabras": ["Echad (unidad)", "Ahavá (amor)"], "texto": "..." },
    "18": { "palabras": ["Jai (vida)"], "texto": "..." },
    "21": { "palabras": ["Ehyé (Yo Seré)"], "texto": "..." },
    "26": { "palabras": ["el Nombre de 4 letras"], "texto": "..." }
  },
  "letras": {
    "alef": { "simbolo": "א", "valor": 1, "significado": "...", "pictograma": "..." },
    // ... las 22
  },
  "sefirot": {
    "keter": {...}, "jojma": {...}, "bina": {...}, "jesed": {...}, "gevura": {...},
    "tiferet": {...}, "netzaj": {...}, "hod": {...}, "yesod": {...}, "maljut": {...}
  },
  "diasSemana": {
    "6": { "nombre": "viernes", "texto": "sexto día, creación del ser humano, preparación del Shabat, asociado a Yesod..." }
    // ... los 7
  },
  "mesesHebreos": {
    "kislev": { "texto": "mes de los sueños y de Janucá...", "signo": "Keshet (arquero)" }
    // ... los 12 (+ Adar II)
  },
  "festividades": {
    "januca": { "texto": "fiesta de la luz que persiste..." }
    // ... las listadas en spec 03
  }
}
```

Escribir TODOS los textos en español, tono cálido, 2 a 4 frases por campo. Nunca fatalista. Cada número tiene luz Y sombra (honestidad, no solo halagos). Este archivo es el diferenciador del producto: dedícale calidad. Fuentes conceptuales: correspondencias clásicas número→sefirá (1 Keter ... 9 Yesod; el 10/Maljut aparece solo como nota), letras del alefbet con sus pictogramas tradicionales, guematrias famosas estándar.

## lectura.ts

```ts
generarLectura(analisis: AnalisisCompleto): Lectura
// AnalisisCompleto = salida de specs 01+02+03 combinadas.
// Devuelve secciones ordenadas: { titulo, parrafos[] }[]
// Orden: 1) Tu nombre (palabra a palabra), 2) Tu número de nombre,
// 3) Tu camino de vida, 4) Tu día de nacimiento (semana + hebreo + festividad),
// 5) Resonancias (números especiales/maestros encontrados), 6) Síntesis.
```

- La síntesis se arma con templates que combinan sefirá del nombre + sefirá del camino. Crear las 81 combinaciones NO: crear un template paramétrico con 2 o 3 variantes de conector para que no suene robótico.
- Interfaz `NarrativeProvider` con implementación `TemplateProvider` (V1). Dejar el contrato listo para un futuro `LLMProvider` (V2), sin implementarlo.

## Tests

- Snapshot test de la lectura completa para el fixture "Mario Hernán Araya Romero, 02-12-1983, 03:33" (verificar que incluye: 256, 13, Tiferet, Hod, viernes, Kislev, Janucá).
- Test de que ninguna lectura generada contiene palabras prohibidas: "muerte", "enfermedad", "fracaso", "desgracia", "maldición".
- Test de que todo número 1 a 9 tiene entrada completa en el JSON (schema validation con test).
