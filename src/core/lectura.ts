/**
 * Genera la lectura textual a partir del análisis combinado de nombre + fecha
 * (specs 01+02+03) usando los significados de src/data/significados.json (spec 04).
 * Entrada: AnalisisCompleto (nombre analizado + numerología de fecha).
 * Salida: Lectura, una lista de secciones { titulo, parrafos[] } en orden fijo.
 */
import type { AnalisisNombre, ReduccionResult } from './gematria';
import type { DiaSemanaInfo, FechaHebreaInfo } from './fecha';
import { SEFIRA_POR_NUMERO, LETRA_POR_NUMERO } from './correspondencias';
import significados from '../data/significados.json';

export interface AnalisisCompleto {
  nombre: AnalisisNombre;
  camino: ReduccionResult;
  dia: DiaSemanaInfo;
  hebrea: FechaHebreaInfo;
}

export interface Seccion {
  titulo: string;
  parrafos: string[];
}

export type Lectura = Seccion[];

export interface NarrativeProvider {
  generar(analisis: AnalisisCompleto): Lectura;
}

interface EntradaNumero {
  sefira: string;
  titulo: string;
  esencia: string;
  luz: string;
  sombra: string;
  consejo: string;
}

const NUMEROS = significados.numeros as unknown as Record<string, EntradaNumero>;
const MAESTROS = significados.maestros as unknown as Record<string, EntradaNumero>;
const ESPECIALES = significados.especiales as unknown as Record<
  string,
  { palabras: string[]; texto: string }
>;
const SEFIROT = significados.sefirot as unknown as Record<string, { cualidad: string; texto: string }>;
const DIAS_SEMANA = significados.diasSemana as unknown as Record<string, { nombre: string; texto: string }>;
const MESES_HEBREOS = significados.mesesHebreos as unknown as Record<string, { texto: string; signo: string }>;
const FESTIVIDADES = significados.festividades as unknown as Record<string, { texto: string }>;
const LETRAS = significados.letras as unknown as Record<
  string,
  { simbolo: string; valor: number; significado: string }
>;

const NOMBRE_LETRA: Record<string, string> = {
  alef: 'Álef',
  bet: 'Bet',
  guimel: 'Guímel',
  dalet: 'Dálet',
  hei: 'Hei',
  vav: 'Vav',
  zain: 'Záin',
  jet: 'Jet',
  tet: 'Tet',
};

function normalizarClave(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z]/g, '');
}

function entradaNumero(n: number): EntradaNumero | undefined {
  return NUMEROS[String(n)];
}

function sefiraDe(n: number): { clave: string; texto: string } | undefined {
  const clave = SEFIRA_POR_NUMERO[n];
  if (!clave) return undefined;
  return { clave, texto: SEFIROT[clave]?.texto ?? '' };
}

function seccionNombre(analisis: AnalisisNombre): Seccion {
  const parrafos = analisis.palabras.map((p) => {
    const entrada = entradaNumero(p.reduccion.final);
    const detalle = entrada
      ? `${p.palabra} → ${p.hebreo} (${p.valor}), que se reduce a ${p.reduccion.final}: ${entrada.titulo}, asociado a ${entrada.sefira}.`
      : `${p.palabra} → ${p.hebreo} (${p.valor}), que se reduce a ${p.reduccion.final}.`;
    return detalle;
  });
  return { titulo: 'Tu nombre', parrafos };
}

function seccionNumeroDeNombre(analisis: AnalisisNombre): Seccion {
  const { total, reduccionTotal } = analisis;
  const entrada = entradaNumero(reduccionTotal.final);
  const parrafos = [
    `La suma total de tu nombre es ${total}, que se reduce a ${reduccionTotal.final}.`,
  ];
  if (entrada) {
    parrafos.push(`${entrada.titulo}: ${entrada.esencia}`, `Luz: ${entrada.luz}`, `Sombra: ${entrada.sombra}`);
  }
  return { titulo: 'Tu número de nombre', parrafos };
}

function seccionCaminoDeVida(camino: ReduccionResult): Seccion {
  const entrada = entradaNumero(camino.final);
  const parrafos = [`Tu camino de vida es ${camino.final}.`];
  if (entrada) {
    parrafos.push(`${entrada.titulo}: ${entrada.esencia}`, `Consejo: ${entrada.consejo}`);
  }
  const claveLetra = LETRA_POR_NUMERO[camino.final];
  const infoLetra = claveLetra ? LETRAS[claveLetra] : undefined;
  if (claveLetra && infoLetra) {
    parrafos.push(
      `Letra hebrea asociada: ${NOMBRE_LETRA[claveLetra] ?? claveLetra} (${infoLetra.simbolo}). ${infoLetra.significado}`
    );
  }
  return { titulo: 'Tu camino de vida', parrafos };
}

function seccionDiaDeNacimiento(dia: DiaSemanaInfo, hebrea: FechaHebreaInfo): Seccion {
  const parrafos: string[] = [];
  const infoDia = DIAS_SEMANA[String(dia.numero)];
  if (infoDia) parrafos.push(`Naciste un ${infoDia.nombre}. ${infoDia.texto}`);

  const claveMes = normalizarClave(hebrea.mes);
  const infoMes = MESES_HEBREOS[claveMes];
  parrafos.push(
    `En el calendario hebreo, tu fecha corresponde al ${hebrea.dia} de ${hebrea.mes} de ${hebrea.anio}.`
  );
  if (infoMes) parrafos.push(infoMes.texto);

  if (hebrea.festividad) {
    const claveFest = normalizarClave(hebrea.festividad);
    const infoFest = FESTIVIDADES[claveFest];
    if (infoFest) parrafos.push(infoFest.texto);
  }

  if (hebrea.ambigua) {
    parrafos.push(
      'Como no indicaste la hora de nacimiento, la fecha hebrea puede corresponder también al día siguiente: consulta el detalle si quieres precisión exacta.'
    );
  }

  return { titulo: 'Tu día de nacimiento', parrafos };
}

function seccionResonancias(analisis: AnalisisNombre, camino: ReduccionResult): Seccion {
  const encontrados = new Map<number, 'maestro' | 'especial'>();

  const registrar = (r: ReduccionResult) => {
    for (const m of r.maestros) encontrados.set(m, 'maestro');
    for (const e of r.especiales) encontrados.set(e, 'especial');
  };

  for (const p of analisis.palabras) registrar(p.reduccion);
  registrar(analisis.reduccionTotal);
  registrar(camino);

  const parrafos: string[] = [];
  for (const [numero, tipo] of encontrados) {
    if (tipo === 'maestro') {
      const entrada = MAESTROS[String(numero)];
      if (entrada) parrafos.push(`Número maestro ${numero} — ${entrada.titulo}: ${entrada.esencia}`);
    } else {
      const entrada = ESPECIALES[String(numero)];
      if (entrada) parrafos.push(`Número especial ${numero} (${entrada.palabras.join(', ')}): ${entrada.texto}`);
    }
  }

  if (parrafos.length === 0) {
    parrafos.push('No se encontraron números maestros o especiales en este análisis.');
  }

  return { titulo: 'Resonancias', parrafos };
}

const CONECTORES_SINTESIS = [
  'se combina con',
  'dialoga con',
  'se entrelaza con',
];

function seccionSintesis(analisis: AnalisisNombre, camino: ReduccionResult): Seccion {
  const sefiraNombre = sefiraDe(analisis.reduccionTotal.final);
  const sefiraCamino = sefiraDe(camino.final);

  if (!sefiraNombre || !sefiraCamino) {
    return { titulo: 'Síntesis', parrafos: ['No hay suficiente información para una síntesis completa.'] };
  }

  const nombreSefirot = SEFIROT[sefiraNombre.clave];
  const caminoSefirot = SEFIROT[sefiraCamino.clave];
  const conector = CONECTORES_SINTESIS[(analisis.total + camino.final) % CONECTORES_SINTESIS.length];

  const parrafos = [
    `La sefirá de tu nombre, ${capitalizar(sefiraNombre.clave)} (${nombreSefirot.cualidad}), ${conector} la sefirá de tu camino de vida, ${capitalizar(sefiraCamino.clave)} (${caminoSefirot.cualidad}).`,
    nombreSefirot.texto,
    caminoSefirot.texto,
  ];

  return { titulo: 'Síntesis', parrafos };
}

function capitalizar(s: string): string {
  const nombres: Record<string, string> = {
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
  return nombres[s] ?? s;
}

export class TemplateProvider implements NarrativeProvider {
  generar(analisis: AnalisisCompleto): Lectura {
    return [
      seccionNombre(analisis.nombre),
      seccionNumeroDeNombre(analisis.nombre),
      seccionCaminoDeVida(analisis.camino),
      seccionDiaDeNacimiento(analisis.dia, analisis.hebrea),
      seccionResonancias(analisis.nombre, analisis.camino),
      seccionSintesis(analisis.nombre, analisis.camino),
    ];
  }
}

const templateProvider = new TemplateProvider();

export function generarLectura(analisis: AnalisisCompleto): Lectura {
  return templateProvider.generar(analisis);
}
