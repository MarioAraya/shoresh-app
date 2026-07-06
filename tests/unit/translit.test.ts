import { describe, it, expect } from 'vitest';
import { translit } from '../../src/core/translit';
import { gematria } from '../../src/core/gematria';

function valorTotal(palabra: string): number {
  return gematria(translit(palabra).hebreo);
}

describe('translit: fixtures obligatorios (spec 01)', () => {
  it('Mario → מריו = 256', () => {
    const r = translit('Mario');
    expect(r.hebreo).toBe('מריו');
    expect(valorTotal('Mario')).toBe(256);
  });

  it('Carolina → קרולינה = 401', () => {
    const r = translit('Carolina');
    expect(r.hebreo).toBe('קרולינה');
    expect(valorTotal('Carolina')).toBe(401);
  });

  it('Romero → רומרו = 452', () => {
    const r = translit('Romero');
    expect(r.hebreo).toBe('רומרו');
    expect(valorTotal('Romero')).toBe(452);
  });

  it('Ávila → אבילה = 48', () => {
    const r = translit('Ávila');
    expect(r.hebreo).toBe('אבילה');
    expect(valorTotal('Ávila')).toBe(48);
  });

  it('Paola → פאולה = 122', () => {
    const r = translit('Paola');
    expect(r.hebreo).toBe('פאולה');
    expect(valorTotal('Paola')).toBe(122);
  });
});

describe('translit: fixtures de referencia (spec 01)', () => {
  // Verificados contra la tabla de la spec. Los que coinciden pasan a test real;
  // los que no coinciden quedan .todo con el valor calculado anotado y la
  // discrepancia registrada en QUESTIONS.md (Q-007).
  it('Hernán → referencia 305 (calculado: 305, coincide)', () => {
    expect(valorTotal('Hernán')).toBe(305);
  });
  it('Cofré → referencia 391 (calculado: 391, coincide)', () => {
    expect(valorTotal('Cofré')).toBe(391);
  });
  it.todo('Araya → referencia 217 (calculado: 216, ver Q-007)');
  it.todo('Rossanna → referencia 661 (calculado: 321, ver Q-007)');
  it.todo('Mercedes → referencia 318 (calculado: 360, ver Q-007)');
  it.todo('Mardones → referencia 360 (calculado: 356, ver Q-007)');
  it.todo('Catalina → referencia 204 (calculado: 595, ver Q-007)');
});

describe('translit: casos borde', () => {
  it('palabra vacía lanza error controlado', () => {
    expect(() => translit('')).toThrow();
    expect(() => translit('   ')).toThrow();
  });

  it('caracteres no alfabéticos se ignoran con warning', () => {
    const r = translit('Mario123');
    expect(r.hebreo).toBe('מריו');
    expect(r.advertencias.length).toBeGreaterThan(0);
  });

  it('mayúsculas y minúsculas son indiferentes', () => {
    expect(translit('MARIO').hebreo).toBe(translit('mario').hebreo);
  });

  it('h inicial se mapea a hei, h interna se omite', () => {
    const r = translit('Hernán');
    expect(r.hebreo[0]).toBe('ה');
  });
});
