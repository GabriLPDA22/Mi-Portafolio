/**
 * La cámara de dolly.ts, calculada por el procesador: para equipos en los que el navegador no usa la tarjeta
 * gráfica. Va en su propio hilo, así que el scroll no se frena. En movimiento pinta con menos resolución.
 */
export interface SoftRequest {
  id: number;
  set: number;
  a: { index: number; blob: Blob; metres: number };
  b: { index: number; blob: Blob; metres: number };
  /** La siguiente, para tenerla ya descomprimida. */
  next?: { index: number; blob: Blob };
  mix: number;
  depth: Blob;
  grid: readonly [number, number];
  horizon: number;
  night: number;
  enter: number;
  ignite: number;
  ground: number;
  /** Ancho y alto de la pantalla, y ancho al que se pinta. */
  screen: [number, number];
  width: number;
}
export interface SoftReply {
  id: number;
  image: ImageBitmap | null;
  ms: number;
}
interface Pixels {
  data: Int32Array; // con signo: las cuentas de bits van mucho más rápido
  w: number;
  h: number;
}

const CACHE = 8;
const STEP = 4; // la distancia se calcula cada 4 píxeles y entre medias se interpola
const cache = new Map<string, Promise<Pixels>>();

const pixels = (key: string, blob: Blob) => {
  let entry = cache.get(key);
  if (entry) cache.delete(key); // vuelve al final: la primera es la menos usada
  else
    entry = createImageBitmap(blob).then((image) => {
      const ctx = new OffscreenCanvas(image.width, image.height).getContext('2d', { willReadFrequently: true })!;
      ctx.drawImage(image, 0, 0);
      const { data, width: w, height: h } = ctx.getImageData(0, 0, image.width, image.height);
      image.close();
      return { data: new Int32Array(data.buffer), w, h };
    });
  cache.set(key, entry);
  if (cache.size > CACHE) cache.delete(cache.keys().next().value!);
  return entry;
};
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/** Cuánto se acerca al punto de fuga cada zona de la pantalla (mismo cálculo que `origin` en dolly.ts). */
function approach(r: SoftRequest, depth: Pixels, index: number, metres: number, cols: number, rows: number, cw: number, ch: number, w: number, h: number) {
  const out = new Float32Array(cols * rows);
  const tw = depth.w / r.grid[0];
  const th = depth.h / r.grid[1];
  const left = (index % r.grid[0]) * tw;
  const top = Math.floor(index / r.grid[0]) * th;
  for (let j = 0; j < rows; j++) {
    const ry = 0.5 + ((j * STEP) / h - 0.5) * ch - r.horizon;
    for (let i = 0; i < cols; i++) {
      const rx = ((i * STEP) / w - 0.5) * cw;
      let s = 1;
      for (let n = 0; n < 5; n++) {
        const x = Math.round(left + clamp((0.5 + rx * s) * tw - 0.5, 0, tw - 1));
        const y = Math.round(top + clamp((r.horizon + ry * s) * th - 0.5, 0, th - 1));
        s = Math.max(1 - (metres * (depth.data[y * depth.w + x] & 255)) / 255, 0.05);
      }
      out[j * cols + i] = s;
    }
  }
  return out;
}

async function render(r: SoftRequest): Promise<SoftReply> {
  const [a, b, depth] = await Promise.all([pixels(`${r.set}-${r.a.index}`, r.a.blob), pixels(`${r.set}-${r.b.index}`, r.b.blob), pixels(`${r.set}-depth`, r.depth)]);
  const start = performance.now();
  const [sw, sh] = r.screen;
  const w = Math.round(r.width);
  const h = Math.round((r.width * sh) / sw);
  const cover = Math.max(sw / a.w, sh / a.h);
  const cw = sw / (a.w * cover);
  const ch = sh / (a.h * cover);
  const cols = Math.ceil(w / STEP) + 2;
  const rows = Math.ceil(h / STEP) + 2;
  const nearA = approach(r, depth, r.a.index, r.a.metres, cols, rows, cw, ch, w, h);
  const nearB = r.mix > 0 ? approach(r, depth, r.b.index, r.b.metres, cols, rows, cw, ch, w, h) : nearA;
  const out = new Int32Array(w * h);
  const shaded = r.night > 0 || r.ground > 0 || r.enter > 0;
  const two = r.mix > 0;
  const { horizon, mix, night, ignite } = r;
  const { data: da, w: aw, h: ah } = a;
  const { data: db, w: bw, h: bh } = b;
  const ax = aw - 1.01;
  const ay = ah - 1.01;
  const bx = bw - 1.01;
  const by = bh - 1.01;

  // Las dos lecturas van escritas aquí dentro, sin funciones: es el bucle que decide si va fluido
  for (let y = 0; y < h; y++) {
    const v = (y + 0.5) / h - 0.5;
    const ry = 0.5 + v * ch - horizon;
    const row = ((y / STEP) | 0) * cols;
    const fy = (y % STEP) / STEP;
    const enter = r.enter * clamp(-v * 2, 0, 1);
    const lit = 1 - r.ground * smoothstep(0.12, 0.5, v);
    let s = 0;
    let ds = 0;
    let t = 0;
    let dt = 0;
    for (let x = 0; x < w; x++) {
      if (x % STEP === 0) {
        const o = row + ((x / STEP) | 0);
        s = nearA[o] + (nearA[o + cols] - nearA[o]) * fy;
        ds = (nearA[o + 1] + (nearA[o + cols + 1] - nearA[o + 1]) * fy - s) / STEP;
        t = nearB[o] + (nearB[o + cols] - nearB[o]) * fy;
        dt = (nearB[o + 1] + (nearB[o + cols + 1] - nearB[o + 1]) * fy - t) / STEP;
      } else {
        s += ds;
        t += dt;
      }
      const rx = ((x + 0.5) / w - 0.5) * cw;
      let px = (0.5 + rx * s) * aw - 0.5;
      let py = (horizon + ry * s) * ah - 0.5;
      px = px < 0 ? 0 : px > ax ? ax : px;
      py = py < 0 ? 0 : py > ay ? ay : py;
      let ix = px | 0;
      let iy = py | 0;
      let qx = ((px - ix) * 64) | 0;
      let qy = ((py - iy) * 64) | 0;
      let o = iy * aw + ix;
      let w11 = (qx * qy) >> 6;
      let w10 = qx - w11;
      let w01 = qy - w11;
      let w00 = 64 - qx - w01;
      let c00 = da[o];
      let c10 = da[o + 1];
      let c01 = da[o + aw];
      let c11 = da[o + aw + 1];
      let rb = (((c00 & 0xff00ff) * w00 + (c10 & 0xff00ff) * w10 + (c01 & 0xff00ff) * w01 + (c11 & 0xff00ff) * w11) >>> 6) & 0xff00ff;
      let g = (((c00 >> 8) & 255) * w00 + ((c10 >> 8) & 255) * w10 + ((c01 >> 8) & 255) * w01 + ((c11 >> 8) & 255) * w11) >> 6;
      if (two) {
        const bu = 0.5 + rx * t;
        const bv = horizon + ry * t;
        let rim = bu < 0.5 ? bu : 1 - bu;
        const rimV = bv < 0.5 ? bv : 1 - bv;
        if (rimV < rim) rim = rimV;
        const share = ((rim >= 0.04 ? mix : mix * smoothstep(0, 0.04, rim)) * 64) | 0;
        if (share > 0) {
          px = bu * bw - 0.5;
          py = bv * bh - 0.5;
          px = px < 0 ? 0 : px > bx ? bx : px;
          py = py < 0 ? 0 : py > by ? by : py;
          ix = px | 0;
          iy = py | 0;
          qx = ((px - ix) * 64) | 0;
          qy = ((py - iy) * 64) | 0;
          o = iy * bw + ix;
          w11 = (qx * qy) >> 6;
          w10 = qx - w11;
          w01 = qy - w11;
          w00 = 64 - qx - w01;
          c00 = db[o];
          c10 = db[o + 1];
          c01 = db[o + bw];
          c11 = db[o + bw + 1];
          const rb2 = (((c00 & 0xff00ff) * w00 + (c10 & 0xff00ff) * w10 + (c01 & 0xff00ff) * w01 + (c11 & 0xff00ff) * w11) >>> 6) & 0xff00ff;
          const g2 = (((c00 >> 8) & 255) * w00 + ((c10 >> 8) & 255) * w10 + ((c01 >> 8) & 255) * w01 + ((c11 >> 8) & 255) * w11) >> 6;
          rb = ((rb * (64 - share) + rb2 * share) >>> 6) & 0xff00ff;
          g = (g * (64 - share) + g2 * share) >> 6;
        }
      }
      if (shaded) {
        let red = rb & 255;
        let blue = rb >> 16;
        red += (14 - red) * enter;
        g += (10 - g) * enter;
        blue += (7 - blue) * enter;
        let day = 1 - night;
        if (ignite) {
          const light = red > g ? (red > blue ? red : blue) : g > blue ? g : blue;
          day = day * 2 - 1 + light / 255;
          day = day < 0 ? 0 : day > 1 ? 1 : day;
        }
        day *= lit;
        rb = ((5 + (red - 5) * day) & 255) | (((32 + (blue - 32) * day) & 255) << 16);
        g = (11 + (g - 11) * day) & 255;
      }
      out[y * w + x] = 0xff000000 | rb | (g << 8);
    }
  }
  const canvas = new OffscreenCanvas(w, h);
  canvas.getContext('2d')!.putImageData(new ImageData(new Uint8ClampedArray(out.buffer), w, h), 0, 0);
  return { id: r.id, image: canvas.transferToImageBitmap(), ms: performance.now() - start };
}

addEventListener('message', async ({ data }: MessageEvent<SoftRequest>) => {
  const reply = await render(data).catch((): SoftReply => ({ id: data.id, image: null, ms: 0 }));
  postMessage(reply, { transfer: reply.image ? [reply.image] : [] });
  if (data.next) void pixels(`${data.set}-${data.next.index}`, data.next.blob).catch(() => undefined);
});
