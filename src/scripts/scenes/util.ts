/** Cuentas comunes de las escenas. */
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (t: number) => t * t * (3 - 2 * t);
/** Avance de un tramo: 0 antes de `a`, 1 después de `b`. */
export const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
export const isWide = () => innerWidth >= 900;

/** Ajusta el lienzo a su tamaño en pantalla, con la densidad limitada para que vaya fluido. */
export function fit(canvas: HTMLCanvasElement, maxDensity = 1.5) {
  const d = Math.min(devicePixelRatio || 1, maxDensity);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const pw = Math.round(w * d);
  const ph = Math.round(h * d);
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
  }
  const ctx = canvas.getContext('2d')!;
  ctx.setTransform(d, 0, 0, d, 0, 0);
  return { ctx, w, h };
}

export interface Scene {
  /** Pinta la escena en el avance `p` (0–1). `dt` y `now` en segundos. */
  draw(p: number, dt: number, now: number): void;
  /** ¿Se mueve sola en este punto, aunque no haya scroll? (lluvia, fuego) */
  alive?(p: number): boolean;
  /** Rapidez con la que alcanza al scroll, si no es la normal: cuanto menos, más suave. */
  follow?: number;
  /** Avance en el que se queda con movimiento reducido. */
  still: number;
}
