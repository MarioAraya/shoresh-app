import { describe, it, expect } from 'vitest';
import {
  caminoDeVida,
  numeroDia,
  numeroMes,
  diaSemana,
  fechaHebrea,
  parseFecha,
  parseHora,
} from '../../src/core/fecha';

describe('fecha: fixtures obligatorios (spec 03)', () => {
  it('caminoDeVida(1983-12-02) → cadena [26, 8]', () => {
    const r = caminoDeVida(new Date(1983, 11, 2));
    expect(r.cadena).toEqual([26, 8]);
    expect(r.final).toBe(8);
  });

  it('caminoDeVida(1980-07-25) → cadena [32, 5]', () => {
    const r = caminoDeVida(new Date(1980, 6, 25));
    expect(r.cadena).toEqual([32, 5]);
    expect(r.final).toBe(5);
    expect(r.especiales).toContain(32);
  });

  it('numeroDia(día 25) → cadena [25, 7]', () => {
    const r = numeroDia(new Date(1980, 6, 25));
    expect(r.cadena).toEqual([25, 7]);
    expect(r.final).toBe(7);
  });

  it('numeroDia(día 2) → cadena [2]', () => {
    const r = numeroDia(new Date(1983, 11, 2));
    expect(r.cadena).toEqual([2]);
    expect(r.final).toBe(2);
  });

  it('numeroMes: julio → 7', () => {
    expect(numeroMes(new Date(1980, 6, 25))).toBe(7);
  });

  it('diaSemana(1983-12-02) → viernes (6)', () => {
    const r = diaSemana(new Date(1983, 11, 2));
    expect(r.nombre).toBe('viernes');
    expect(r.numero).toBe(6);
  });

  it('diaSemana(1980-07-25) → viernes (6)', () => {
    const r = diaSemana(new Date(1980, 6, 25));
    expect(r.nombre).toBe('viernes');
    expect(r.numero).toBe(6);
  });

  it('fechaHebrea(1983-12-02) → mes Kislev, año 5744, festividad Janucá', () => {
    const r = fechaHebrea(new Date(1983, 11, 2));
    expect(r.mes).toBe('Kislev');
    expect(r.anio).toBe(5744);
    expect(r.festividad).toBe('Janucá');
  });
});

describe('fecha: casos borde', () => {
  it('fechas futuras se permiten', () => {
    expect(() => caminoDeVida(new Date(2099, 0, 1))).not.toThrow();
  });

  it('parseFecha rechaza año de 2 dígitos', () => {
    expect(() => parseFecha(2, 12, 83)).toThrow();
  });

  it('parseFecha acepta 29 de febrero en año bisiesto', () => {
    const d = parseFecha(29, 2, 2000);
    expect(d.getDate()).toBe(29);
    expect(d.getMonth()).toBe(1);
  });

  it('parseFecha rechaza 29 de febrero en año no bisiesto', () => {
    expect(() => parseFecha(29, 2, 1983)).toThrow();
  });

  it('parseHora acepta "3:33" y "03:33" como equivalentes', () => {
    expect(parseHora('3:33')).toEqual({ horas: 3, minutos: 33 });
    expect(parseHora('03:33')).toEqual({ horas: 3, minutos: 33 });
  });

  it('parseHora rechaza formato inválido', () => {
    expect(() => parseHora('25:00')).toThrow();
    expect(() => parseHora('3:70')).toThrow();
    expect(() => parseHora('no-hora')).toThrow();
  });

  it('fechaHebrea sin hora marca ambigua', () => {
    const r = fechaHebrea(new Date(1983, 11, 2));
    expect(r.ambigua).toBe(true);
    expect(r.alternativa).toBeDefined();
  });

  it('fechaHebrea con hora antes de las 18:00 no es ambigua', () => {
    const r = fechaHebrea(new Date(1983, 11, 2), '09:00');
    expect(r.ambigua).toBe(false);
    expect(r.alternativa).toBeUndefined();
  });

  it('fechaHebrea con hora después de las 18:00 usa el día hebreo siguiente', () => {
    const antes = fechaHebrea(new Date(1983, 11, 2), '09:00');
    const despues = fechaHebrea(new Date(1983, 11, 2), '20:00');
    expect(despues.ambigua).toBe(false);
    expect(despues.dia).toBe(antes.dia + 1);
  });
});
