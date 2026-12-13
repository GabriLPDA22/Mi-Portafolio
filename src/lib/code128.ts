/**
 * Codificador Code 128 (juego B) para el código de barras del pie del prospecto.
 * Devuelve las barras como módulos (ancho 1 = un módulo) listos para dibujar en SVG.
 * Estructura: zona de silencio · Start B · datos · checksum (mód. 103) · Stop · zona de silencio.
 * Cada patrón de la tabla son 6 anchos alternos barra/espacio que suman 11 módulos
 * (el Stop, 7 anchos y 13 módulos).
 */
const PATTERNS = [
  '212222', '222122', '222221', '121223', '121322', '131222', '122213', '122312', '132212', '221213',
  '221312', '231212', '112232', '122132', '122231', '113222', '123122', '123221', '223211', '221132',
  '221231', '213212', '223112', '312131', '311222', '321122', '321221', '312212', '322112', '322211',
  '212123', '212321', '232121', '111323', '131123', '131321', '112313', '132113', '132311', '211313',
  '231113', '231311', '112133', '112331', '132131', '113123', '113321', '133121', '313121', '211331',
  '231131', '213113', '213311', '213131', '311123', '311321', '331121', '312113', '312311', '332111',
  '314111', '221411', '431111', '111224', '111422', '121124', '121421', '141122', '141221', '112214',
  '112412', '122114', '122411', '142112', '142211', '241211', '221114', '413111', '241112', '134111',
  '111242', '121142', '121241', '114212', '124112', '124211', '411212', '421112', '421211', '212141',
  '214121', '412121', '111143', '111341', '131141', '114113', '114311', '411113', '411311', '113141',
  '114131', '311141', '411131', '211412', '211214', '211232', '2331112',
];
const START_B = 104;
const STOP = 106;
export const QUIET = 10;

export type Bar = { x: number; w: number };

/** Barras del texto en Code 128 B (solo ASCII imprimible, 32–126). */
export function code128B(text: string): { bars: Bar[]; width: number } {
  const values = [...text].map((ch) => {
    const code = ch.charCodeAt(0);
    if (code < 32 || code > 126) throw new Error(`Code 128 B no admite "${ch}"`);
    return code - 32;
  });
  const checksum = values.reduce((sum, v, i) => sum + v * (i + 1), START_B) % 103;
  const seq = [START_B, ...values, checksum, STOP];

  const bars: Bar[] = [];
  let x = QUIET;
  for (const v of seq) {
    [...PATTERNS[v]].forEach((d, i) => {
      const w = Number(d);
      if (i % 2 === 0) bars.push({ x, w });
      x += w;
    });
  }
  return { bars, width: x + QUIET };
}

/** Comprobaciones estructurales de la tabla (se usan en el build). */
export function checkTable() {
  const seen = new Set<string>();
  PATTERNS.forEach((p, v) => {
    const sum = [...p].reduce((s, d) => s + Number(d), 0);
    const bars = [...p].filter((_, i) => i % 2 === 0).reduce((s, d) => s + Number(d), 0);
    if (sum !== (v === STOP ? 13 : 11) || bars % 2 !== 0 || seen.has(p)) throw new Error(`Patrón Code 128 inválido: ${v}`);
    seen.add(p);
  });
}
