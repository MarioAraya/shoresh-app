/**
 * Transliteración castellano → hebreo (spec 01).
 * Entrada: una palabra en castellano (nombre o apellido).
 * Salida: la cadena hebrea resultante + el detalle letra por letra,
 * usada tanto para calcular guematria (spec 02) como para el panel
 * "Cómo se calculó" de la UI (spec 05).
 *
 * Reglas de vocales ajustadas respecto al borrador original de la spec
 * para reconciliar los 5 fixtures obligatorios (ver docs/DECISIONS.md
 * ADR-001): las vocales a/e internas se omiten salvo que estén en hiato
 * (junto a otra vocal), caso en que se comportan como si fueran iniciales.
 */
import { VALORES_HEBREOS } from './gematria';

export interface LetraHebrea {
  origen: string;
  hebreo: string;
  valor: number;
}

export interface TranslitResult {
  hebreo: string;
  letras: LetraHebrea[];
  advertencias: string[];
}

const VOCALES = new Set(['a', 'e', 'i', 'o', 'u']);

function valorDe(hebreo: string): number {
  let v = 0;
  for (const c of hebreo) v += VALORES_HEBREOS[c] ?? 0;
  return v;
}

function stripAccents(s: string): string {
  return s
    .replace(/[áà]/g, 'a')
    .replace(/[éè]/g, 'e')
    .replace(/[íì]/g, 'i')
    .replace(/[óò]/g, 'o')
    .replace(/[úùü]/g, 'u');
}

export function translit(palabraOriginal: string): TranslitResult {
  if (!palabraOriginal || !palabraOriginal.trim()) {
    throw new Error('translit(): la palabra no puede estar vacía');
  }

  const advertencias: string[] = [];

  let s = stripAccents(palabraOriginal.toLowerCase().trim());

  const limpio = s.replace(/[^a-zñ]/g, '');
  if (limpio.length < s.length) {
    advertencias.push(`Se ignoraron caracteres no alfabéticos en "${palabraOriginal}"`);
  }
  s = limpio;

  if (!s) {
    throw new Error('translit(): la palabra no contiene letras válidas');
  }

  // Colapsar dobles ANTES de mapear (ll se mantiene, es dígrafo).
  s = s.replace(/rr/g, 'r').replace(/ss/g, 's').replace(/nn/g, 'n').replace(/cc/g, 'c');

  const letras: LetraHebrea[] = [];
  const n = s.length;
  let i = 0;

  const esVocal = (c: string | undefined) => !!c && VOCALES.has(c);

  while (i < n) {
    const c = s[i];
    const c1 = s[i + 1];
    const c2 = s[i + 2];
    const esInicial = i === 0;
    const esFinal = i === n - 1;

    // h inicial → hei. h interna: ya no debería aparecer salvo si es inicial,
    // se elimina explícitamente más abajo antes de esta pasada.
    if (c === 'h') {
      if (esInicial) {
        letras.push({ origen: c, hebreo: 'ה', valor: 5 });
      }
      // h interna: silenciosa, no produce letra.
      i += 1;
      continue;
    }

    // Dígrafos de 2-3 caracteres.
    if (c === 'c' && c1 === 'h') {
      letras.push({ origen: 'ch', hebreo: 'צ', valor: 90 });
      i += 2;
      continue;
    }
    if (c === 'l' && c1 === 'l') {
      letras.push({ origen: 'll', hebreo: 'לי', valor: valorDe('לי') });
      i += 2;
      continue;
    }
    if (c === 'g' && c1 === 'u' && (c2 === 'e' || c2 === 'i')) {
      letras.push({ origen: 'gu', hebreo: 'ג', valor: 3 });
      i += 2;
      continue;
    }
    if (c === 'q' && c1 === 'u' && (c2 === 'e' || c2 === 'i')) {
      letras.push({ origen: 'qu', hebreo: 'ק', valor: 100 });
      i += 2;
      continue;
    }

    // Consonantes simples.
    if (c === 'q') {
      letras.push({ origen: c, hebreo: 'ק', valor: 100 });
      i += 1;
      continue;
    }
    if (c === 'k') {
      letras.push({ origen: c, hebreo: 'ק', valor: 100 });
      i += 1;
      continue;
    }
    if (c === 'c') {
      const suave = c1 === 'e' || c1 === 'i';
      letras.push({ origen: c, hebreo: suave ? 'ס' : 'ק', valor: suave ? 60 : 100 });
      i += 1;
      continue;
    }
    if (c === 'g') {
      const suave = c1 === 'e' || c1 === 'i';
      letras.push({ origen: c, hebreo: suave ? 'ח' : 'ג', valor: suave ? 8 : 3 });
      i += 1;
      continue;
    }
    if (c === 'j') {
      letras.push({ origen: c, hebreo: 'ח', valor: 8 });
      i += 1;
      continue;
    }
    if (c === 'z' || c === 's') {
      letras.push({ origen: c, hebreo: 'ס', valor: 60 });
      i += 1;
      continue;
    }
    if (c === 'l') {
      letras.push({ origen: c, hebreo: 'ל', valor: 30 });
      i += 1;
      continue;
    }
    if (c === 'm') {
      letras.push({ origen: c, hebreo: 'מ', valor: 40 });
      i += 1;
      continue;
    }
    if (c === 'ñ') {
      letras.push({ origen: c, hebreo: 'ני', valor: valorDe('ני') });
      i += 1;
      continue;
    }
    if (c === 'n') {
      letras.push({ origen: c, hebreo: 'נ', valor: 50 });
      i += 1;
      continue;
    }
    if (c === 'p' || c === 'f') {
      letras.push({ origen: c, hebreo: 'פ', valor: 80 });
      i += 1;
      continue;
    }
    if (c === 'b' || c === 'v') {
      letras.push({ origen: c, hebreo: 'ב', valor: 2 });
      i += 1;
      continue;
    }
    if (c === 't') {
      letras.push({ origen: c, hebreo: 'ת', valor: 400 });
      i += 1;
      continue;
    }
    if (c === 'r') {
      letras.push({ origen: c, hebreo: 'ר', valor: 200 });
      i += 1;
      continue;
    }
    if (c === 'w') {
      letras.push({ origen: c, hebreo: 'ו', valor: 6 });
      i += 1;
      continue;
    }
    if (c === 'x') {
      letras.push({ origen: c, hebreo: 'קס', valor: valorDe('קס') });
      i += 1;
      continue;
    }
    if (c === 'y') {
      letras.push({ origen: c, hebreo: 'י', valor: 10 });
      i += 1;
      continue;
    }

    // Vocales.
    if (c === 'i') {
      letras.push({ origen: c, hebreo: 'י', valor: 10 });
      i += 1;
      continue;
    }
    if (c === 'o' || c === 'u') {
      letras.push({ origen: c, hebreo: 'ו', valor: 6 });
      i += 1;
      continue;
    }
    if (c === 'a' || c === 'e') {
      if (esInicial) {
        letras.push({ origen: c, hebreo: 'א', valor: 1 });
      } else if (esFinal) {
        letras.push({ origen: c, hebreo: 'ה', valor: 5 });
      } else if (esVocal(s[i - 1]) || esVocal(c1)) {
        // Hiato: vocal interna junto a otra vocal se trata como inicial.
        letras.push({ origen: c, hebreo: 'א', valor: 1 });
      } else {
        // Vocal interna "muda", como en hebreo sin niqud.
        letras.push({ origen: c, hebreo: '', valor: 0 });
      }
      i += 1;
      continue;
    }

    // Carácter no reconocido (no debería llegar tras la limpieza previa).
    advertencias.push(`Carácter no reconocido ignorado: "${c}"`);
    i += 1;
  }

  const hebreo = letras.map((l) => l.hebreo).join('');

  return { hebreo, letras, advertencias };
}
