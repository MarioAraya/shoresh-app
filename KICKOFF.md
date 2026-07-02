# KICKOFF: prompt inicial para Claude Code

Copia y pega esto como primer mensaje en Claude Code dentro de la carpeta del proyecto:

---

Lee CLAUDE.md y todas las specs en specs/ (00 a 05, en orden). Luego implementa el V1 MVP completo en modo autónomo, sin preguntarme nada:

1. Inicializa el proyecto (Vite + Preact + TS + Vitest + Playwright) y git.
2. Trabaja spec por spec con TDD: tests de los fixtures primero, implementación después.
3. Escribe src/data/significados.json con calidad (es el diferenciador del producto).
4. Implementa la UI y la carta SVG compartible según spec 05.
5. Corre todos los tests y el typecheck hasta dejarlos verdes.
6. Documenta: README.md, docs/DECISIONS.md, y registra toda duda en QUESTIONS.md con el formato definido ahí (usa el default y sigue, no me esperes).
7. Commit por cada spec completada.

Al final dame un resumen: qué quedó listo, qué quedó en QUESTIONS.md y qué recomiendas para V1.1.

---

Modelo sugerido: Sonnet 4.6 para toda la implementación. Si quieres máxima calidad en significados.json, hazlo en una sesión aparte con Opus y el prompt: "Lee specs/04-significados.md y escribe únicamente src/data/significados.json completo, con la mejor calidad interpretativa posible en español".
