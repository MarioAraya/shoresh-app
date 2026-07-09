import { describe, it, expect } from 'vitest';
import { analizarNombre } from '../../src/core/gematria';
import { caminoDeVida, diaSemana, fechaHebrea } from '../../src/core/fecha';
import type { AnalisisCompleto } from '../../src/core/lectura';
import { datosCarta } from '../../src/core/carta';

function analisisFixture(): AnalisisCompleto {
  const fecha = new Date(1983, 11, 2);
  return {
    nombre: analizarNombre('Mario Hernán Araya Romero'),
    camino: caminoDeVida(fecha),
    dia: diaSemana(fecha),
    hebrea: fechaHebrea(fecha, '03:33'),
  };
}

describe('datosCarta (spec 05)', () => {
  it('deriva nombre de pila, números, sefirá y letra del camino de vida', () => {
    const d = datosCarta(analisisFixture());
    expect(d.nombrePila).toBe('Mario');
    expect(d.numeroNombre).toBe(5);
    expect(d.caminoDeVida).toBe(8);
    expect(d.sefiraClave).toBe('hod');
    expect(d.letraClave).toBe('jet');
    expect(d.letraSimbolo).toBe('ח');
    expect(d.frase.length).toBeGreaterThan(0);
  });

  it('trunca la frase a un largo legible en la carta (evita desbordar el pie)', () => {
    const d = datosCarta(analisisFixture());
    // La entrada de "8" (Hod) en significados.json tiene una primera oración
    // larga (más de 100 caracteres); la carta debe truncarla, no mostrarla entera.
    expect(d.frase.length).toBeLessThanOrEqual(91);
  });
});
