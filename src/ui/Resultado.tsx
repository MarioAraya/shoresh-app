/**
 * Estado 2 (spec 05): muestra la lectura completa (spec 04), el panel
 * "Cómo se calculó" y la carta compartible con botón de descarga.
 */
import { useRef, useState } from 'preact/hooks';
import type { AnalisisCompleto, Lectura } from '../core/lectura';
import type { DatosCarta } from '../core/carta';
import { PanelCalculo } from './PanelCalculo';
import { CartaSVG, NOMBRES_SEFIROT } from './CartaSVG';
import { descargarCartaPNG } from './descargarCarta';

export interface ResultadoProps {
  analisis: AnalisisCompleto;
  lectura: Lectura;
  carta: DatosCarta;
  onVolver: () => void;
}

export function Resultado({ analisis, lectura, carta, onVolver }: ResultadoProps) {
  const contenedorRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [descargando, setDescargando] = useState(false);
  const [errorDescarga, setErrorDescarga] = useState<string | null>(null);

  async function descargar() {
    const svg = contenedorRef.current?.querySelector('svg');
    if (!svg) return;
    setDescargando(true);
    setErrorDescarga(null);
    try {
      await descargarCartaPNG(svg, `shoresh-${carta.nombrePila.toLowerCase()}.png`);
    } catch {
      setErrorDescarga('No se pudo generar la imagen. Intenta de nuevo.');
    } finally {
      setDescargando(false);
    }
  }

  function descargarPDF() {
    panelRef.current?.querySelector('details')?.setAttribute('open', '');
    window.print();
  }

  return (
    <div>
      <div class="resumen">
        <div class="resumen-item">
          <span class="resumen-valor">{carta.numeroNombre}</span>
          <span class="resumen-etiqueta">Número de nombre</span>
        </div>
        <div class="resumen-item">
          <span class="resumen-valor">{carta.caminoDeVida}</span>
          <span class="resumen-etiqueta">Camino de vida</span>
        </div>
        <div class="resumen-item">
          <span class="resumen-valor">{carta.letraSimbolo}</span>
          <span class="resumen-etiqueta">Letra hebrea</span>
        </div>
        <div class="resumen-item">
          <span class="resumen-valor resumen-sefira">{NOMBRES_SEFIROT[carta.sefiraClave] ?? carta.sefiraClave}</span>
          <span class="resumen-etiqueta">Sefirá</span>
        </div>
      </div>

      {lectura.map((seccion) => (
        <section class="seccion" key={seccion.titulo}>
          <h2>{seccion.titulo}</h2>
          {seccion.parrafos.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </section>
      ))}

      <div ref={panelRef}>
        <PanelCalculo nombre={analisis.nombre} />
      </div>

      <div class="carta-contenedor" ref={contenedorRef}>
        <CartaSVG datos={carta} />
      </div>

      <div class="no-imprimir">
        <div class="botones-descarga">
          <button type="button" class="boton-primario" onClick={descargar} disabled={descargando}>
            {descargando ? 'Generando…' : 'Descargar imagen'}
          </button>
          <button type="button" class="boton-secundario" onClick={descargarPDF}>
            Descargar todo (PDF)
          </button>
        </div>
        {errorDescarga && (
          <p class="error" role="alert">
            {errorDescarga}
          </p>
        )}
        <span class="hint" style="display:block;text-align:center;margin-top:0.4rem">
          «Descargar todo» abre el diálogo de impresión: elige «Guardar como PDF».
        </span>

        <button type="button" class="boton-volver" onClick={onVolver}>
          Calcular otro nombre
        </button>
      </div>

      <p class="disclaimer">
        Lectura simbólica inspirada en la tradición cabalística. No es doctrina religiosa ni predicción.
      </p>
    </div>
  );
}
