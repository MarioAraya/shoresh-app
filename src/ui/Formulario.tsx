/**
 * Formulario de entrada (spec 05, estado 1): nombre completo, fecha de
 * nacimiento y hora opcional. Valida en español y solo presenta: la lógica
 * de parseo vive en src/core/fecha.ts.
 */
import { useState } from 'preact/hooks';
import { parseFecha, parseHora } from '../core/fecha';

export interface DatosFormulario {
  nombreCompleto: string;
  fecha: Date;
  hora?: string;
}

export interface FormularioProps {
  onCalcular: (datos: DatosFormulario) => void;
}

export function Formulario({ onCalcular }: FormularioProps) {
  const [nombreCompleto, setNombreCompleto] = useState('');
  const [fechaTexto, setFechaTexto] = useState('');
  const [horaTexto, setHoraTexto] = useState('');
  const [error, setError] = useState<string | null>(null);

  function calcular(e: Event) {
    e.preventDefault();

    if (!nombreCompleto.trim()) {
      setError('Ingresa el nombre completo.');
      return;
    }

    if (!fechaTexto) {
      setError('Ingresa la fecha de nacimiento.');
      return;
    }

    const [anio, mes, dia] = fechaTexto.split('-').map(Number);
    let fecha: Date;
    try {
      fecha = parseFecha(dia, mes, anio);
    } catch {
      setError('La fecha ingresada no es válida.');
      return;
    }

    let hora: string | undefined;
    if (horaTexto) {
      try {
        parseHora(horaTexto);
        hora = horaTexto;
      } catch {
        setError('La hora ingresada no es válida.');
        return;
      }
    }

    setError(null);
    onCalcular({ nombreCompleto: nombreCompleto.trim(), fecha, hora });
  }

  return (
    <form onSubmit={calcular} noValidate>
      <div class="campo">
        <label for="nombreCompleto">Nombre completo</label>
        <input
          id="nombreCompleto"
          type="text"
          value={nombreCompleto}
          onInput={(e) => setNombreCompleto((e.target as HTMLInputElement).value)}
          placeholder="Ej: Mario Hernán Araya Romero"
        />
      </div>

      <div class="campo">
        <label for="fecha">Fecha de nacimiento</label>
        <input
          id="fecha"
          type="date"
          value={fechaTexto}
          onInput={(e) => setFechaTexto((e.target as HTMLInputElement).value)}
        />
        <span class="hint">Formato día / mes / año (usa el selector del calendario si prefieres).</span>
      </div>

      <div class="campo">
        <label for="hora">Hora de nacimiento (opcional)</label>
        <input
          id="hora"
          type="time"
          step="60"
          value={horaTexto}
          onInput={(e) => setHoraTexto((e.target as HTMLInputElement).value)}
        />
        <span class="hint">Si la sabes, afina el cálculo hebreo.</span>
      </div>

      {error && (
        <p class="error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" class="boton-primario">
        Calcular
      </button>

      <p class="disclaimer">
        No se almacena ningún dato ingresado: no se guarda, no se usa ni se distribuye. Solo se usa en tu
        navegador para el cálculo, y desaparece al cerrar o recargar la página.
      </p>
    </form>
  );
}
