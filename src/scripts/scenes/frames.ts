/**
 * Secuencia de imágenes que avanza con el scroll. Se descarga al acercarse, primero unas pocas
 * repartidas y luego las de en medio, para que se pueda recorrer desde el principio. Solo las
 * cercanas están descomprimidas en memoria: todas a la vez serían más de 200 MB.
 */
const WINDOW = 6; // imágenes listas a cada lado de la actual
const PARALLEL = 6; // descargas a la vez
const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

export class Frames {
  private readonly blobs: (Blob | undefined)[];
  private readonly bitmaps = new Map<number, ImageBitmap>();
  private readonly decoding = new Set<number>();
  private queue: number[] = [];
  private started = false;
  private active = 0; // descargas en marcha
  private centre = 0;

  constructor(private readonly urls: string[]) {
    this.blobs = new Array<Blob | undefined>(urls.length);
  }

  get count() {
    return this.urls.length;
  }

  /** Empieza a descargar. Con ahorro de datos, solo una de cada seis. */
  load() {
    if (this.started) return;
    this.started = true;
    const last = this.count - 1;
    for (const step of saveData ? [6] : [12, 6, 3, 1])
      for (let i = 0; i <= last; i += step) if (!this.queue.includes(i)) this.queue.push(i);
    for (let i = 0; i < PARALLEL; i++) void this.next();
  }

  private async next(): Promise<void> {
    const i = this.queue.shift();
    if (i === undefined) return;
    this.active++;
    try {
      const response = await fetch(this.urls[i]);
      if (response.ok) this.blobs[i] = await response.blob();
      this.prepare(this.centre);
    } catch {
      /* sin red: se queda con las que haya */
    }
    this.active--;
    return this.next();
  }

  /** Descomprime las cercanas a `centre` y suelta las demás. */
  prepare(centre: number) {
    this.centre = centre;
    const near = this.blobs
      .map((blob, i) => ({ blob, i, far: Math.abs(i - centre) }))
      .filter((f) => f.blob)
      .sort((a, b) => a.far - b.far)
      .slice(0, WINDOW * 2);
    const keep = new Set(near.map((f) => f.i));
    for (const [i, bitmap] of this.bitmaps)
      if (!keep.has(i)) {
        bitmap.close();
        this.bitmaps.delete(i);
      }
    for (const { blob, i } of near) {
      if (this.bitmaps.has(i) || this.decoding.has(i)) continue;
      this.decoding.add(i);
      createImageBitmap(blob!)
        .then((bitmap) => this.bitmaps.set(i, bitmap))
        .catch(() => (this.blobs[i] = undefined))
        .finally(() => this.decoding.delete(i));
    }
  }

  get(i: number) {
    return this.bitmaps.get(i);
  }

  /** Las dos imágenes que rodean `position`, y cuánto hay de una a otra. */
  around(position: number): { from: number; to: number; a: ImageBitmap; b: ImageBitmap; mix: number } | null {
    let from = -1;
    let to = -1;
    for (const i of this.bitmaps.keys()) {
      if (i <= position && i > from) from = i;
      if (i >= position && (to < 0 || i < to)) to = i;
    }
    if (from < 0) from = to;
    if (to < 0) to = from;
    if (from < 0) return null;
    return { from, to, a: this.bitmaps.get(from)!, b: this.bitmaps.get(to)!, mix: from === to ? 0 : (position - from) / (to - from) };
  }

  /** ¿Falta por llegar alguna de las que tocan ahora? */
  pending(position: number) {
    if (!this.started) return true;
    const i = Math.round(position);
    return !this.bitmaps.has(i) && (this.decoding.size > 0 || this.active > 0 || this.blobs[i] !== undefined);
  }
}
