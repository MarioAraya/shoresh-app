/**
 * Numerología de fecha + calendario hebreo (spec 03).
 * Entradas: fecha de nacimiento (Date) y hora opcional ("HH:MM" 24h).
 * Salidas: camino de vida, número de día/mes, día de la semana, y la
 * conversión a fecha hebrea (usando @hebcal/core) con festividad si aplica.
 */
import { HDate, HebrewCalendar } from '@hebcal/core';
import { reducir, type ReduccionResult } from './gematria';

export interface DiaSemanaInfo {
  nombre: string;
  numero: number;
}

export interface FechaHebreaInfo {
  dia: number;
  mes: string;
  anio: number;
  festividad: string | null;
  ambigua: boolean;
  alternativa?: {
    dia: number;
    mes: string;
    anio: number;
    festividad: string | null;
  };
}

const DIAS_SEMANA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

// Hora a partir de la cual el día hebreo (que empieza al atardecer) avanza al siguiente.
const HORA_CORTE_ATARDECER = 18;

const FESTIVIDADES: [RegExp, string][] = [
  [/chanukah/i, 'Janucá'],
  [/pesach/i, 'Pésaj'],
  [/sukkot/i, 'Sucot'],
  [/rosh hashana/i, 'Rosh Hashaná'],
  [/yom kippur/i, 'Yom Kipur'],
  [/shavuot/i, 'Shavuot'],
  [/purim/i, 'Purim'],
  [/tu bishvat/i, 'Tu BiShvat'],
  [/lag ba.?omer/i, 'Lag BaOmer'],
];

function soloDigitos(n: number): string {
  return String(Math.abs(n));
}

export function caminoDeVida(fecha: Date): ReduccionResult {
  const dia = soloDigitos(fecha.getDate());
  const mes = soloDigitos(fecha.getMonth() + 1);
  const anio = soloDigitos(fecha.getFullYear());
  const suma = (dia + mes + anio)
    .split('')
    .reduce((acc, d) => acc + Number(d), 0);
  return reducir(suma);
}

export function numeroDia(fecha: Date): ReduccionResult {
  return reducir(fecha.getDate());
}

export function numeroMes(fecha: Date): number {
  return fecha.getMonth() + 1;
}

export function diaSemana(fecha: Date): DiaSemanaInfo {
  const numero = fecha.getDay() + 1; // domingo=1 ... sábado=7
  return { nombre: DIAS_SEMANA[fecha.getDay()], numero };
}

function festividadDe(hd: HDate): string | null {
  const eventos = HebrewCalendar.getHolidaysOnDate(hd) ?? [];
  for (const evento of eventos) {
    const desc = evento.getDesc();
    for (const [patron, nombre] of FESTIVIDADES) {
      if (patron.test(desc)) return nombre;
    }
  }
  return null;
}

function infoDe(hd: HDate): { dia: number; mes: string; anio: number; festividad: string | null } {
  return {
    dia: hd.getDate(),
    mes: hd.getMonthName(),
    anio: hd.getFullYear(),
    festividad: festividadDe(hd),
  };
}

function diaSiguiente(fecha: Date): Date {
  const d = new Date(fecha);
  d.setDate(d.getDate() + 1);
  return d;
}

export function fechaHebrea(fecha: Date, hora?: string): FechaHebreaInfo {
  const hoy = infoDe(new HDate(fecha));

  if (hora === undefined) {
    const siguiente = infoDe(new HDate(diaSiguiente(fecha)));
    return { ...hoy, ambigua: true, alternativa: siguiente };
  }

  const { horas } = parseHora(hora);
  if (horas >= HORA_CORTE_ATARDECER) {
    const siguiente = infoDe(new HDate(diaSiguiente(fecha)));
    return { ...siguiente, ambigua: false };
  }

  return { ...hoy, ambigua: false };
}

export function parseFecha(dia: number, mes: number, anio: number): Date {
  if (anio < 1000 || anio > 9999) {
    throw new Error('parseFecha(): el año debe tener 4 dígitos');
  }
  const fecha = new Date(anio, mes - 1, dia);
  if (fecha.getFullYear() !== anio || fecha.getMonth() !== mes - 1 || fecha.getDate() !== dia) {
    throw new Error(`parseFecha(): fecha inválida ${dia}/${mes}/${anio}`);
  }
  return fecha;
}

export function parseHora(hora: string): { horas: number; minutos: number } {
  const match = /^(\d{1,2}):(\d{2})$/.exec(hora.trim());
  if (!match) {
    throw new Error(`parseHora(): formato inválido "${hora}", se espera HH:MM`);
  }
  const horas = Number(match[1]);
  const minutos = Number(match[2]);
  if (horas < 0 || horas > 23 || minutos < 0 || minutos > 59) {
    throw new Error(`parseHora(): hora fuera de rango "${hora}"`);
  }
  return { horas, minutos };
}
