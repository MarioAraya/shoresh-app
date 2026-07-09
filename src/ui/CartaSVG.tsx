/**
 * Carta compartible (spec 05): SVG 1080x1350 (formato Instagram/WhatsApp
 * portrait) con árbol sefirótico de 10 nodos + 22 conexiones dibujado por
 * código. Recibe DatosCarta (src/core/carta.ts), solo presenta.
 */
import type { DatosCarta } from '../core/carta';

const NODOS: Record<string, { x: number; y: number; nombre: string }> = {
  keter: { x: 540, y: 250, nombre: 'Keter' },
  jojma: { x: 740, y: 365, nombre: 'Jojmá' },
  bina: { x: 340, y: 365, nombre: 'Biná' },
  jesed: { x: 740, y: 515, nombre: 'Jesed' },
  gevura: { x: 340, y: 515, nombre: 'Guevurá' },
  tiferet: { x: 540, y: 595, nombre: 'Tiferet' },
  netzaj: { x: 740, y: 725, nombre: 'Netzaj' },
  hod: { x: 340, y: 725, nombre: 'Hod' },
  yesod: { x: 540, y: 840, nombre: 'Yesod' },
  maljut: { x: 540, y: 955, nombre: 'Maljut' },
};

const CONEXIONES: [string, string][] = [
  ['keter', 'jojma'],
  ['keter', 'bina'],
  ['keter', 'tiferet'],
  ['jojma', 'bina'],
  ['jojma', 'tiferet'],
  ['jojma', 'jesed'],
  ['bina', 'tiferet'],
  ['bina', 'gevura'],
  ['jesed', 'gevura'],
  ['jesed', 'tiferet'],
  ['jesed', 'netzaj'],
  ['gevura', 'tiferet'],
  ['gevura', 'hod'],
  ['tiferet', 'netzaj'],
  ['tiferet', 'hod'],
  ['tiferet', 'yesod'],
  ['netzaj', 'hod'],
  ['netzaj', 'yesod'],
  ['netzaj', 'maljut'],
  ['hod', 'yesod'],
  ['hod', 'maljut'],
  ['yesod', 'maljut'],
];

function envolverTexto(texto: string, maxCaracteres: number): string[] {
  const palabras = texto.split(' ');
  const lineas: string[] = [];
  let actual = '';

  for (const palabra of palabras) {
    const candidata = actual ? `${actual} ${palabra}` : palabra;
    if (candidata.length > maxCaracteres && actual) {
      lineas.push(actual);
      actual = palabra;
    } else {
      actual = candidata;
    }
  }
  if (actual) lineas.push(actual);
  return lineas;
}

export interface CartaSVGProps {
  datos: DatosCarta;
  url?: string;
}

export function CartaSVG({ datos, url = 'shoresh.app' }: CartaSVGProps) {
  return (
    <svg
      viewBox="0 0 1080 1350"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={`Carta de ${datos.nombrePila}: número de nombre ${datos.numeroNombre}, camino de vida ${datos.caminoDeVida}, sefirá ${datos.sefiraClave}`}
    >
      <rect x="0" y="0" width="1080" height="1350" fill="#0b1224" />

      <text x="540" y="110" textAnchor="middle" fill="#f5f0e6" fontSize="58" fontFamily="system-ui, sans-serif" fontWeight="600">
        {datos.nombrePila}
      </text>
      <text x="540" y="160" textAnchor="middle" fill="#b9c0d6" fontSize="27" fontFamily="system-ui, sans-serif">
        Número de nombre: {datos.numeroNombre} · Camino de vida: {datos.caminoDeVida}
      </text>

      {CONEXIONES.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={NODOS[a].x}
          y1={NODOS[a].y}
          x2={NODOS[b].x}
          y2={NODOS[b].y}
          stroke="#263258"
          strokeWidth="2"
        />
      ))}

      {Object.entries(NODOS).map(([clave, nodo]) => {
        const destacado = clave === datos.sefiraClave;
        return (
          <g key={clave}>
            <circle
              cx={nodo.x}
              cy={nodo.y}
              r={destacado ? 48 : 32}
              fill={destacado ? '#d4af37' : '#121b34'}
              stroke={destacado ? '#f5f0e6' : '#3a4770'}
              strokeWidth={destacado ? 4 : 2}
            />
            <text
              x={nodo.x}
              y={nodo.y + 68}
              textAnchor="middle"
              fill={destacado ? '#d4af37' : '#c7cee2'}
              fontSize="25"
              fontFamily="system-ui, sans-serif"
              fontWeight={destacado ? '700' : '500'}
            >
              {nodo.nombre}
            </text>
          </g>
        );
      })}

      <text x="540" y="1050" textAnchor="middle" fill="#d4af37" fontSize="100" fontFamily="system-ui, sans-serif">
        {datos.letraSimbolo}
      </text>

      <text x="540" y="1120" textAnchor="middle" fill="#f5f0e6" fontSize="30" fontFamily="system-ui, sans-serif">
        {envolverTexto(datos.frase, 32).map((linea, i) => (
          <tspan key={i} x="540" dy={i === 0 ? 0 : 40}>
            {linea}
          </tspan>
        ))}
      </text>

      <text x="540" y="1275" textAnchor="middle" fill="#b9c0d6" fontSize="22" fontFamily="system-ui, sans-serif">
        {url}
      </text>
      <text x="540" y="1308" textAnchor="middle" fill="#7d86a3" fontSize="17" fontFamily="system-ui, sans-serif">
        Lectura simbólica inspirada en la tradición cabalística.
      </text>
      <text x="540" y="1332" textAnchor="middle" fill="#7d86a3" fontSize="17" fontFamily="system-ui, sans-serif">
        No es doctrina religiosa ni predicción.
      </text>
    </svg>
  );
}
