/** Cámara del claustro sin tarjeta gráfica: pide cada imagen a dolly.worker.ts y pinta la última que llega. */
import type { SoftReply, SoftRequest } from './dolly.worker';

const MIN = 560;
const MAX = 960;
const REST = 1280; // parado se ve con todo el detalle

export type SoftFrame = Omit<SoftRequest, 'id' | 'width' | 'screen'>;

export function createSoftDolly(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx || typeof OffscreenCanvas === 'undefined' || typeof Worker === 'undefined') return null;
  let worker: Worker;
  try {
    worker = new Worker(new URL('./dolly.worker.ts', import.meta.url), { type: 'module' });
  } catch {
    return null;
  }
  let width = 720;
  let id = 0;
  let busy = false;
  let waiting: SoftFrame | null = null;
  let last: SoftFrame | null = null;
  let rest = 0;
  let cleared = false; // se ha pedido azul liso: lo que llegue después no se pinta

  const send = (frame: SoftFrame, size: number) => {
    busy = true;
    const portrait = innerHeight > innerWidth;
    const longest = Math.min(size, Math.max(canvas.clientWidth, canvas.clientHeight));
    worker.postMessage({
      ...frame,
      id: ++id,
      screen: [canvas.clientWidth, canvas.clientHeight],
      width: portrait ? (longest * canvas.clientWidth) / canvas.clientHeight : longest,
    } satisfies SoftRequest);
  };
  const settle = () => {
    clearTimeout(rest);
    rest = window.setTimeout(() => {
      if (!busy && last && !cleared) send(last, REST);
    }, 140);
  };
  worker.addEventListener('message', ({ data }: MessageEvent<SoftReply>) => {
    busy = false;
    if (data.image) {
      if (!cleared) {
        if (canvas.width !== data.image.width || canvas.height !== data.image.height) {
          canvas.width = data.image.width;
          canvas.height = data.image.height;
        }
        ctx.drawImage(data.image, 0, 0);
      }
      data.image.close();
    }
    if (!waiting) return;
    // Que quepa en una imagen de pantalla: más o menos resolución según lo que tarda
    if (data.ms > 14) width = Math.max(MIN, width * 0.88);
    else if (data.ms > 0 && data.ms < 8) width = Math.min(MAX, width * 1.06);
    const next = waiting;
    waiting = null;
    send(next, width);
  });

  return {
    blank() {
      if (cleared) return;
      cleared = true;
      ctx.fillStyle = '#050b20';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    },
    draw(frame: SoftFrame) {
      cleared = false;
      last = frame;
      if (busy) waiting = frame;
      else send(frame, width);
      settle();
    },
  };
}
