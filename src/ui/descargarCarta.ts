/**
 * SVG → canvas → PNG sin dependencias externas (spec 05). Toma el elemento
 * <svg> ya renderizado en el DOM y dispara la descarga de un PNG 1080x1350.
 */
const ANCHO = 1080;
const ALTO = 1350;

export async function descargarCartaPNG(svg: SVGSVGElement, nombreArchivo = 'shoresh-carta.png'): Promise<void> {
  const xml = new XMLSerializer().serializeToString(svg);
  const svgBlob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  try {
    const imagen = await cargarImagen(svgUrl);

    const canvas = document.createElement('canvas');
    canvas.width = ANCHO;
    canvas.height = ALTO;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('descargarCartaPNG(): no se pudo obtener el contexto 2D del canvas');
    ctx.drawImage(imagen, 0, 0, ANCHO, ALTO);

    const pngBlob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
    if (!pngBlob) throw new Error('descargarCartaPNG(): no se pudo generar el PNG');

    const pngUrl = URL.createObjectURL(pngBlob);
    const enlace = document.createElement('a');
    enlace.href = pngUrl;
    enlace.download = nombreArchivo;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();
    URL.revokeObjectURL(pngUrl);
  } finally {
    URL.revokeObjectURL(svgUrl);
  }
}

function cargarImagen(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('descargarCartaPNG(): no se pudo cargar el SVG como imagen'));
    img.src = src;
  });
}
