/**
 * Carta compartible (spec 05): SVG 1080x1350 (formato Instagram/WhatsApp
 * portrait) con árbol sefirótico de 10 nodos + 22 conexiones dibujado por
 * código. Recibe DatosCarta (src/core/carta.ts), solo presenta.
 */
import type { DatosCarta } from '../core/carta';

const NODOS: Record<string, { x: number; y: number; nombre: string }> = {
  keter: { x: 540, y: 280, nombre: 'Keter' },
  jojma: { x: 740, y: 400, nombre: 'Jojmá' },
  bina: { x: 340, y: 400, nombre: 'Biná' },
  jesed: { x: 740, y: 560, nombre: 'Jesed' },
  gevura: { x: 340, y: 560, nombre: 'Guevurá' },
  tiferet: { x: 540, y: 640, nombre: 'Tiferet' },
  netzaj: { x: 740, y: 780, nombre: 'Netzaj' },
  hod: { x: 340, y: 780, nombre: 'Hod' },
  yesod: { x: 540, y: 900, nombre: 'Yesod' },
  maljut: { x: 540, y: 1040, nombre: 'Maljut' },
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

      <text x="540" y="120" textAnchor="middle" fill="#f5f0e6" fontSize="52" fontFamily="system-ui, sans-serif" fontWeight="600">
        {datos.nombrePila}
      </text>
      <text x="540" y="175" textAnchor="middle" fill="#b9c0d6" fontSize="28" fontFamily="system-ui, sans-serif">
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
              r={destacado ? 46 : 30}
              fill={destacado ? '#d4af37' : '#121b34'}
              stroke={destacado ? '#f5f0e6' : '#263258'}
              strokeWidth={destacado ? 4 : 2}
            />
            <text
              x={nodo.x}
              y={nodo.y + 65}
              textAnchor="middle"
              fill={destacado ? '#d4af37' : '#b9c0d6'}
              fontSize="22"
              fontFamily="system-ui, sans-serif"
              fontWeight={destacado ? '700' : '400'}
            >
              {nodo.nombre}
            </text>
          </g>
        );
      })}

      <text x="540" y="1150" textAnchor="middle" fill="#d4af37" fontSize="90" fontFamily="system-ui, sans-serif">
        {datos.letraSimbolo}
      </text>

      <text x="540" y="1195" textAnchor="middle" fill="#f5f0e6" fontSize="26" fontFamily="system-ui, sans-serif">
        {envolverTexto(datos.frase, 42).map((linea, i) => (
          <tspan key={i} x="540" dy={i === 0 ? 0 : 34}>
            {linea}
          </tspan>
        ))}
      </text>

      <text x="540" y="1300" textAnchor="middle" fill="#b9c0d6" fontSize="20" fontFamily="system-ui, sans-serif">
        {url}
      </text>
      <text x="540" y="1328" textAnchor="middle" fill="#6d7592" fontSize="16" fontFamily="system-ui, sans-serif">
        Lectura simbólica inspirada en la tradición cabalística. No es doctrina religiosa ni predicción.
      </text>
    </svg>
  );
}
