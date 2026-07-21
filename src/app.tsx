/**
 * Estado de la app (spec 05): formulario → resultado, una sola página.
 * Orquesta los módulos de src/core/ y solo presenta.
 */
import { useState } from 'preact/hooks';
import { analizarNombre } from './core/gematria';
import { caminoDeVida, diaSemana, fechaHebrea } from './core/fecha';
import { generarLectura, type AnalisisCompleto, type Lectura } from './core/lectura';
import { datosCarta, type DatosCarta } from './core/carta';
import { Formulario, type DatosFormulario } from './ui/Formulario';
import { Resultado } from './ui/Resultado';

interface EstadoResultado {
  analisis: AnalisisCompleto;
  lectura: Lectura;
  carta: DatosCarta;
}

export function App() {
  const [resultado, setResultado] = useState<EstadoResultado | null>(null);

  function calcular({ nombreCompleto, fecha, hora }: DatosFormulario) {
    const analisis: AnalisisCompleto = {
      nombre: analizarNombre(nombreCompleto),
      camino: caminoDeVida(fecha),
      dia: diaSemana(fecha),
      hebrea: fechaHebrea(fecha, hora),
    };
    setResultado({
      analisis,
      lectura: generarLectura(analisis),
      carta: datosCarta(analisis),
    });
  }

  return (
    <div>
      <h1>Shoresh · Guematria y Numerología</h1>
      {resultado ? (
        <p class="nombre-resultado">
          {resultado.analisis.nombre.palabras.map((p) => p.palabra).join(' ')}
        </p>
      ) : (
        <p class="tagline">
          Descubre el significado numerológico de tu nombre y tu fecha de nacimiento, según la guematria hebrea y la
          tradición cabalística.
        </p>
      )}
      {resultado ? (
        <Resultado
          analisis={resultado.analisis}
          lectura={resultado.lectura}
          carta={resultado.carta}
          onVolver={() => setResultado(null)}
        />
      ) : (
        <Formulario onCalcular={calcular} />
      )}
    </div>
  );
}
