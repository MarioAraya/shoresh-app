/**
 * Panel colapsable "Cómo se calculó" (spec 05): transparencia del método,
 * muestra la transliteración palabra por palabra con sus valores.
 */
import type { AnalisisNombre } from '../core/gematria';

export interface PanelCalculoProps {
  nombre: AnalisisNombre;
}

export function PanelCalculo({ nombre }: PanelCalculoProps) {
  return (
    <details class="panel-calculo">
      <summary>Cómo se calculó</summary>
      <table class="tabla-calculo">
        <thead>
          <tr>
            <th>Palabra</th>
            <th>Hebreo</th>
            <th>Valor</th>
            <th>Reducción</th>
          </tr>
        </thead>
        <tbody>
          {nombre.palabras.map((p) => (
            <tr key={p.palabra}>
              <td>{p.palabra}</td>
              <td>{p.hebreo}</td>
              <td>{p.valor}</td>
              <td>{p.reduccion.cadena.join(' → ')}</td>
            </tr>
          ))}
          <tr>
            <td>
              <strong>Total</strong>
            </td>
            <td></td>
            <td>
              <strong>{nombre.total}</strong>
            </td>
            <td>{nombre.reduccionTotal.cadena.join(' → ')}</td>
          </tr>
        </tbody>
      </table>
    </details>
  );
}
