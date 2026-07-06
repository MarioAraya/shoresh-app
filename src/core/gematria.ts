/**
 * Guematria y reducción numerológica (spec 02).
 * Entradas: cadenas en hebreo producidas por translit.ts.
 * Salidas: valores numéricos y sus reducciones a un dígito.
 */
import { translit } from './translit';

export const VALORES_HEBREOS: Record<string, number> = {
  א: 1,
  ב: 2,
  ג: 3,
  ד: 4,
  ה: 5,
  ו: 6,
  ז: 7,
  ח: 8,
  ט: 9,
  י: 10,
  כ: 20,
  ך: 20,
  ל: 30,
  מ: 40,
  ם: 40,
  נ: 50,
  ן: 50,
  ס: 60,
  ע: 70,
  פ: 80,
  ף: 80,
  צ: 90,
  ץ: 90,
  ק: 100,
  ר: 200,
  ש: 300,
  ת: 400,
};

const NUMEROS_MAESTROS = new Set([11, 22, 33]);
const NUMEROS_ESPECIALES = new Set([13, 15, 18, 21, 26, 32, 72]);

export interface ReduccionResult {
  cadena: number[];
  final: number;
  maestros: number[];
  especiales: number[];
}

export interface LetraNombre {
  palabra: string;
  hebreo: string;
  valor: number;
  reduccion: ReduccionResult;
  particula: boolean;
  advertencias: string[];
}

export interface AnalisisNombre {
  palabras: LetraNombre[];
  total: number;
  reduccionTotal: ReduccionResult;
}

const PARTICULAS = new Set(['de', 'las', 'del', 'la', 'los', 'y']);

export function gematria(hebreo: string): number {
  let total = 0;
  for (const char of hebreo) {
    const valor = VALORES_HEBREOS[char];
    if (valor === undefined) {
      throw new Error(`Carácter no hebreo en gematria(): "${char}"`);
    }
    total += valor;
  }
  return total;
}

function sumaDigitos(n: number): number {
  return String(n)
    .split('')
    .reduce((acc, d) => acc + Number(d), 0);
}

export function reducir(n: number): ReduccionResult {
  const cadena: number[] = [n];
  const maestros: number[] = [];
  const especiales: number[] = [];

  if (NUMEROS_MAESTROS.has(n)) maestros.push(n);
  if (NUMEROS_ESPECIALES.has(n)) especiales.push(n);

  let actual = n;
  while (actual >= 10) {
    actual = sumaDigitos(actual);
    cadena.push(actual);
    if (NUMEROS_MAESTROS.has(actual)) maestros.push(actual);
    if (NUMEROS_ESPECIALES.has(actual)) especiales.push(actual);
  }

  return { cadena, final: actual, maestros, especiales };
}

export function analizarNombre(nombreCompleto: string): AnalisisNombre {
  const palabrasRaw = nombreCompleto.trim().split(/\s+/).filter(Boolean);
  if (palabrasRaw.length === 0) {
    throw new Error('Nombre completo vacío');
  }

  const palabras: LetraNombre[] = palabrasRaw.map((palabra) => {
    const { hebreo, advertencias } = translit(palabra);
    const valor = gematria(hebreo);
    return {
      palabra,
      hebreo,
      valor,
      reduccion: reducir(valor),
      particula: PARTICULAS.has(palabra.toLowerCase()),
      advertencias,
    };
  });

  const total = palabras.reduce((acc, p) => acc + p.valor, 0);

  return {
    palabras,
    total,
    reduccionTotal: reducir(total),
  };
}
