/**
 * El fuego de fire.ts calculado por el procesador, para cuando el navegador no usa la tarjeta gráfica. La forma
 * del borde se calcula una sola vez y en cada imagen solo se toca su franja, a baja resolución; el rótulo, no.
 */
import { noisePixels, type FireFrame } from './fire';

const CELLS = [4, 5, 6.5]; // px de pantalla por punto calculado: se pasa al siguiente si el equipo va justo
const EVERY = 1 / 32; // unas 30 imágenes por segundo: el fuego se ve igual y el scroll va más suelto
const smoothstep = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export function createSoftFire(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const noise = noisePixels();
  /** Ruido de 0 a 1 en (x, y), sin costuras. `c`: cuál de los cuatro dibujos. */
  const at = (x: number, y: number, c: number) => noise[(((((y + 128) * 256) & 255) << 8) + (((x + 128) * 256) & 255)) * 4 + c] / 255;
  const soft = (x: number, y: number, c: number) => {
    const fx = x * 256 - Math.floor(x * 256);
    const fy = y * 256 - Math.floor(y * 256);
    const p = 1 / 256;
    return (at(x, y, c) * (1 - fx) + at(x + p, y, c) * fx) * (1 - fy) + (at(x, y + p, c) * (1 - fx) + at(x + p, y + p, c) * fx) * fy;
  };

  const layer = () => {
    const element = document.createElement('canvas');
    return { element, ctx: element.getContext('2d')! };
  };
  const hole = layer();
  const flames = layer();
  let holeData: ImageData;
  let flameData: ImageData;
  let field = new Float32Array(0); // distancia al centro de cada punto, ya deformada
  let key = '';
  let cols = 0;
  let rows = 0;
  let unit = 0;
  let level = 0;
  let cell = CELLS[0];
  let painted = -1; // momento de la última imagen
  let pace = 1 / 60;
  let frames = 0;
  let middle = 0;
  let title: { from: HTMLCanvasElement; image: HTMLCanvasElement } | null = null;
  /** El rótulo sobre su fondo, ya al tamaño del lienzo: así no se reescala en cada imagen. */
  const inscription = (from: HTMLCanvasElement) => {
    if (title?.from === from && title.image.width === canvas.width && title.image.height === canvas.height) return title.image;
    const l = layer();
    l.element.width = canvas.width;
    l.element.height = canvas.height;
    l.ctx.fillStyle = '#0e0a07';
    l.ctx.fillRect(0, 0, canvas.width, canvas.height);
    l.ctx.drawImage(from, 0, 0, canvas.width, canvas.height);
    title = { from, image: l.element };
    return l.element;
  };

  const prepare = (w: number, h: number, height: number) => {
    const id = `${w}x${h}x${height}x${cell}`;
    if (id === key) return;
    key = id;
    cols = Math.ceil(w / cell);
    rows = Math.ceil(h / cell);
    unit = Math.min(Math.max(w, h), 1100) * 0.55 + Math.min(w, h) * 0.2;
    middle = height / 2;
    for (const l of [hole, flames]) {
      l.element.width = cols;
      l.element.height = rows;
    }
    holeData = hole.ctx.createImageData(cols, rows);
    flameData = flames.ctx.createImageData(cols, rows);
    field = new Float32Array(cols * rows);
    for (let y = 0; y < rows; y++)
      for (let x = 0; x < cols; x++) {
        const qx = ((x + 0.5) * cell - w / 2) / unit;
        const qy = (middle - (y + 0.5) * cell) / unit;
        const big = (soft(qx * 0.16 + 0.37, qy * 0.16 + 0.11, 0) - 0.5) * 0.42 + (soft(qx * 0.42 - 0.2, qy * 0.42 + 0.6, 1) - 0.5) * 0.16;
        const small = (soft(qx * 1.1, qy * 1.1, 0) - 0.5) * 0.11 + (soft((qx * 0.8 - qy * 0.6) * 3.1, (qx * 0.6 + qy * 0.8) * 3.1, 1) - 0.5) * 0.035;
        field[y * cols + x] = (Math.hypot(qx * 0.88, qy) + big + small) * unit;
      }
    // Con más no se notaría y juntar las capas cuesta
    const long = Math.min(1, 1100 / Math.max(w, h));
    canvas.width = Math.round(w * long);
    canvas.height = Math.round(h * long);
  };

  return {
    clear() {
      painted = -1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    },
    draw({ progress, time: now, dt, height, label }: FireFrame) {
      if (dt > 0 && ++frames > 8) pace += (dt - pace) * 0.1;
      if (frames > 30 && pace > 1 / 42 && level < CELLS.length - 1) {
        cell = CELLS[++level];
        pace = 1 / 60;
        frames = 0;
      }
      if (painted >= 0 && now - painted < EVERY - 0.004) return;
      painted = now;
      const time = now % 100; // a los 100 s el ruido ha dado vueltas exactas: no se nota el salto
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      prepare(w, h, height);
      if (progress <= 0) return;
      const u = unit;
      const radius = -u * 0.2 + (Math.hypot(w * 0.44, h * 0.56) + u * 0.62) * Math.pow(progress, 1.15);
      const rise = Math.min(u * 0.115, w * 0.1) / cell;
      const wide = (u * 0.07) / cell;
      const flicker = 0.88 + 0.12 * Math.sin(time * 8) * Math.sin(time * 5.1 + 1);
      const mask = holeData.data;
      const fire = flameData.data;
      fire.fill(0);
      for (let y = 0, o = 0; y < rows; y++) {
        const qy = (middle - (y + 0.5) * cell) / u;
        for (let x = 0; x < cols; x++, o++) {
          const d = field[o] - radius;
          const k = o * 4;
          const inside = d > 3 ? 0 : d < -3 ? 1 : (3 - d) / 6;
          mask[k + 3] = inside * 255;
          if (d > u * 0.2 || d < -u * 0.3) continue;
          const qx = ((x + 0.5) * cell - w / 2) / u;
          const away = Math.abs(d);
          const sy = qy * 0.85 - time * 0.42;
          const fy = qy * 1.6 - time * 0.85;
          const slowX = at(qx * 1.5, sy, 0);
          const slowZ = at(qx * 1.5, sy, 2);
          const fastW = at(qx * 3 - 0.3, fy, 3);
          const grain = at(qx * 4.7, qy * 4.7, 2) - 0.5;
          const live = smoothstep(0.34, 0.68, at(qx * 0.8 + time * 0.02, qy * 0.8 - time * 0.03, 3));

          // Papel tostado por fuera y resplandor a los dos lados
          const scorch = smoothstep(u * 0.17, 0, d + grain * u * 0.05);
          const black = smoothstep(u * 0.05, u * 0.006, d + grain * u * 0.03);
          const glow = Math.exp(-away / (u * 0.085)) * 0.17 * flicker;
          const edge = Math.exp(-away / 2.4) * (0.42 + 0.75 * live) + Math.exp(-away / (u * 0.01)) * 0.42 * live;

          // Llamas: nacen en el filo de debajo y se afinan al subir
          let flame = 0;
          const by = Math.round(y + rise);
          const bx = Math.round(x - (slowX - 0.5) * wide - (fastW - 0.5) * wide * 0.43);
          if (bx >= 0 && bx < cols) {
            const under = field[Math.min(rows - 1, by) * cols + bx] - radius;
            if (d * under < 0) {
              const up = d / (d - under);
              flame = smoothstep(0, 0.42, (slowZ * 0.62 + fastW * 0.38) * (0.55 + 0.75 * live) - up * 0.62 - 0.1) * (1 - up);
            }
          }
          const t = Math.max(edge, flame * (0.85 + 0.45 * fastW), Math.exp(-away / (u * 0.012)) * smoothstep(0.45, 0.8, slowZ) * live * 0.7);
          const red = smoothstep(0, 0.45, t);
          const dark = 1 - red * 0.6;
          const out = 1 - inside;
          const warm = out * (1 - black * 0.7) + inside * 0.7;
          const r = (0.054 * scorch * (1 - black) * out + glow * warm) * dark + red;
          const g = (0.02 * scorch * (1 - black) * out + glow * 0.34 * warm) * dark + smoothstep(0.18, 1, t) * 0.8;
          const b = glow * 0.08 * warm * dark + smoothstep(0.75, 1.3, t) * 0.5;
          const alpha = Math.min(1, Math.max(Math.max(scorch * 0.6, black * 0.97) * out, red * 0.85, r));
          if (alpha <= 0) continue;
          const scale = 255 / alpha;
          fire[k] = r * scale;
          fire[k + 1] = g * scale;
          fire[k + 2] = b * scale;
          fire[k + 3] = alpha * 255;
        }
      }
      hole.ctx.putImageData(holeData, 0, 0);
      flames.ctx.putImageData(flameData, 0, 0);
      const { width, height: tall } = canvas;
      ctx.globalCompositeOperation = 'copy';
      ctx.drawImage(hole.element, 0, 0, width, tall);
      ctx.globalCompositeOperation = 'source-atop';
      ctx.drawImage(inscription(label), 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(flames.element, 0, 0, width, tall);
    },
  };
}
