/**
 * Datos puros para la carta compartible (spec 05). No genera SVG ni toca el
 * DOM: solo deriva del análisis completo los campos que <CartaSVG> presenta.
 * Decisión (autónoma, ver docs/DECISIONS.md ADR-003): la sefirá y la letra
 * destacadas en la carta son las del camino de vida (el "número principal"
 * de la numerología clásica), no las del nombre.
 */
import type { AnalisisCompleto } from './lectura';
import { SEFIRA_POR_NUMERO, LETRA_POR_NUMERO } from './correspondencias';
import significados from '../data/significados.json';

export interface DatosCarta {
  nombrePila: string;
  numeroNombre: number;
  caminoDeVida: number;
  sefiraClave: string;
  sefiraCualidad: string;
  letraClave: string;
  letraSimbolo: string;
  frase: string;
}

const NUMEROS = significados.numeros as unknown as Record<string, { esencia: string }>;
const SEFIROT = significados.sefirot as unknown as Record<string, { cualidad: string }>;
const LETRAS = significados.letras as unknown as Record<string, { simbolo: string }>;

function primeraFrase(texto: string): string {
  const [frase] = texto.split(/(?<=[.!?])\s/);
  return frase;
}

export function datosCarta(analisis: AnalisisCompleto): DatosCarta {
  const caminoDeVida = analisis.camino.final;
  const sefiraClave = SEFIRA_POR_NUMERO[caminoDeVida] ?? 'maljut';
  const letraClave = LETRA_POR_NUMERO[caminoDeVida] ?? 'alef';
  const entradaNumero = NUMEROS[String(caminoDeVida)];

  return {
    nombrePila: analisis.nombre.palabras[0]?.palabra ?? '',
    numeroNombre: analisis.nombre.reduccionTotal.final,
    caminoDeVida,
    sefiraClave,
    sefiraCualidad: SEFIROT[sefiraClave]?.cualidad ?? '',
    letraClave,
    letraSimbolo: LETRAS[letraClave]?.simbolo ?? '',
    frase: entradaNumero ? primeraFrase(entradaNumero.esencia) : '',
  };
}
