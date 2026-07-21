/**
 * Carta compartible (spec 05): SVG 1080x1350 (formato Instagram/WhatsApp
 * portrait) con árbol sefirótico de 10 nodos + 22 conexiones dibujado por
 * código. Recibe DatosCarta (src/core/carta.ts), solo presenta.
 */
import type { DatosCarta } from '../core/carta';

export const NOMBRES_SEFIROT: Record<string, string> = {
  keter: 'Keter',
  jojma: 'Jojmá',
  bina: 'Biná',
  jesed: 'Jesed',
  gevura: 'Guevurá',
  tiferet: 'Tiferet',
  netzaj: 'Netzaj',
  hod: 'Hod',
  yesod: 'Yesod',
  maljut: 'Maljut',
};

const NODOS: Record<string, { x: number; y: number }> = {
  keter: { x: 540, y: 250 },
  jojma: { x: 740, y: 365 },
  bina: { x: 340, y: 365 },
  jesed: { x: 740, y: 515 },
  gevura: { x: 340, y: 515 },
  tiferet: { x: 540, y: 595 },
  netzaj: { x: 740, y: 725 },
  hod: { x: 340, y: 725 },
  yesod: { x: 540, y: 840 },
  maljut: { x: 540, y: 955 },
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
      <rect x="26" y="26" width="1028" height="1298" rx="26" fill="none" stroke="#d4af37" strokeWidth="2.5" opacity="0.45" />

      <text x="540" y="112" textAnchor="middle" fill="#f5f0e6" fontSize="60" fontFamily="system-ui, sans-serif" fontWeight="700">
        {datos.nombrePila}
      </text>
      <text x="540" y="163" textAnchor="middle" fill="#c7cee2" fontSize="28" fontFamily="system-ui, sans-serif" fontWeight="500">
        Número de nombre: {datos.numeroNombre} · Camino de vida: {datos.caminoDeVida}
      </text>

      {CONEXIONES.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={NODOS[a].x}
          y1={NODOS[a].y}
          x2={NODOS[b].x}
          y2={NODOS[b].y}
          stroke="#4a5788"
          strokeWidth="2.5"
        />
      ))}

      {Object.entries(NODOS).map(([clave, nodo]) => {
        const destacado = clave === datos.sefiraClave;
        return (
          <g key={clave}>
            {destacado && <circle cx={nodo.x} cy={nodo.y} r="60" fill="#d4af37" opacity="0.18" />}
            <circle
              cx={nodo.x}
              cy={nodo.y}
              r={destacado ? 48 : 34}
              fill={destacado ? '#d4af37' : '#1c2b52'}
              stroke={destacado ? '#f5f0e6' : '#6f7cad'}
              strokeWidth={destacado ? 4 : 2.5}
            />
            <text
              x={nodo.x}
              y={nodo.y + 70}
              textAnchor="middle"
              fill={destacado ? '#f0c94d' : '#e3e7f5'}
              fontSize="27"
              fontFamily="system-ui, sans-serif"
              fontWeight={destacado ? '700' : '600'}
            >
              {NOMBRES_SEFIROT[clave]}
            </text>
          </g>
        );
      })}

      <text x="540" y="1055" textAnchor="middle" fill="#f0c94d" fontSize="105" fontFamily="system-ui, sans-serif" fontWeight="600">
        {datos.letraSimbolo}
      </text>

      <text x="540" y="1120" textAnchor="middle" fill="#f5f0e6" fontSize="30" fontFamily="system-ui, sans-serif" fontWeight="500">
        {envolverTexto(datos.frase, 32).map((linea, i) => (
          <tspan key={i} x="540" dy={i === 0 ? 0 : 42}>
            {linea}
          </tspan>
        ))}
      </text>

      <text x="540" y="1275" textAnchor="middle" fill="#c7cee2" fontSize="23" fontFamily="system-ui, sans-serif" fontWeight="500">
        {url}
      </text>
      <text x="540" y="1308" textAnchor="middle" fill="#939cbd" fontSize="17" fontFamily="system-ui, sans-serif">
        Lectura simbólica inspirada en la tradición cabalística.
      </text>
      <text x="540" y="1332" textAnchor="middle" fill="#939cbd" fontSize="17" fontFamily="system-ui, sans-serif">
        No es doctrina religiosa ni predicción.
      </text>
    </svg>
  );
}
