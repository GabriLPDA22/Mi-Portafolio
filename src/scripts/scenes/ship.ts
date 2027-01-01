/** Skull and Bones: por la ventana del camarote se llega al barco, cae la tormenta y el fuego abre la página. */
import { createFire } from './fire';
import { clamp, fit, isWide, smooth, span, type Scene } from './util';

/** Ancho del dibujo de la pared y hueco de su ventana [x, y, ancho, alto], en unidades --u (SkullBones.astro). */
const ROOM = {
  wide: { units: 25.92, window: [11.16, 1.35, 13.1, 7.3], zoom: 7 },
  phone: { units: 8.6, window: [0.6, 1.05, 7.4, 7.3], zoom: 6 },
} as const;
/** Entrada y salida de cada frase. La última se queda: se la lleva el fuego. */
const LINES = [
  [0.34, 0.5],
  [0.5, 0.65],
  [0.65, 0.82],
] as const;
const BOLTS = [0.42, 0.6];
const DROPS = Array.from({ length: 170 }, () => [Math.random(), Math.random(), 0.5 + Math.random() * 0.5] as const);

export function createShip(el: HTMLElement): Scene {
  const $ = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!;
  const pin = $('.pin');
  const ship = $('.ship');
  const room = $('.room');
  const dim = $('.dim');
  const bolt = $('.bolt');
  const title = $('h2');
  const lines = [...el.querySelectorAll<HTMLElement>('.say')];
  const rain = $<HTMLCanvasElement>('.rain');
  const fireCanvas = $<HTMLCanvasElement>('.fire');
  const words = el.dataset.engraving!.toUpperCase().split('|');

  let fire: ReturnType<typeof createFire> | undefined; // se crea al acercarse; null si no hay WebGL
  let burning = false;
  let fireTime = 0;
  let flash = 0;
  let lastP = 0;

  // Rótulo que aparece dentro del fuego
  let engraved: HTMLCanvasElement | null = null;
  let engravedKey = '';
  const family = getComputedStyle(title).fontFamily;
  const redraw = () => (engravedKey = '');
  // Falla si en el equipo no existe alguna letra de reserva; las nuestras ya están cargadas igualmente
  document.fonts.load(`40px ${family}`).then(redraw, redraw);
  const engraving = (w: number, h: number) => {
    const key = `${w}x${h}`;
    const middle = pin.clientHeight / 2;
    if (engraved && key === engravedKey) return engraved;
    engravedKey = key;
    engraved = document.createElement('canvas');
    const density = Math.min(devicePixelRatio || 1, 1.5, 1920 / Math.max(w, h));
    engraved.width = w * density;
    engraved.height = h * density;
    const ctx = engraved.getContext('2d')!;
    ctx.scale(density, density);
    const rows = isWide() ? [words.join(' ')] : words;
    const size = isWide() ? w * 0.088 : w * 0.165;
    ctx.font = `${size}px ${family}`;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f4b81c';
    rows.forEach((row, i) => ctx.fillText(row, w / 2, middle + size * 0.36 + (i - (rows.length - 1) / 2) * size * 0.98));
    return engraved;
  };

  let fallback: { from: HTMLCanvasElement; url: string } | null = null;
  const fallbackLabel = (from: HTMLCanvasElement) => {
    if (fallback?.from !== from) fallback = { from, url: from.toDataURL() };
    return fallback.url;
  };

  /** Travelling: la pared crece hacia la ventana y el barco la llena siempre. */
  const travel = (p: number, w: number, h: number) => {
    const { units, window: win, zoom } = isWide() ? ROOM.wide : ROOM.phone;
    const u = w / units;
    const cx0 = (win[0] + win[2] / 2) * u;
    const cy0 = (win[1] + win[3] / 2) * u;
    const e = smooth(span(p, 0.04, 0.34));
    const z = Math.pow(zoom, e);
    const centre = smooth(clamp(e * 1.3));
    const cx = Math.min(cx0 * z, Math.max(w - (w - cx0) * z, cx0 + (w / 2 - cx0) * centre));
    const cy = Math.min(cy0 * z, cy0 + (h / 2 - cy0) * centre);
    const halfW = Math.min((win[2] * u * z) / 2, Math.max(cx, w - cx));
    const halfH = Math.min((win[3] * u * z) / 2, Math.max(cy, h - cy));
    const scale = Math.max((halfW * 2) / w, (halfH * 2) / h) * 1.03 + 0.1 * span(p, 0.34, 1);
    ship.style.transform = `translate(${cx - w / 2}px,${cy - h / 2}px) scale(${scale})`;
    room.style.transform = `translate(${cx - cx0 * z}px,${cy - cy0 * z}px) scale(${z})`;
    room.style.opacity = String(1 - span(z, 2.2, 5));
    room.style.visibility = z >= 5 ? 'hidden' : 'visible';
  };

  const text = (p: number) => {
    title.style.opacity = String(1 - span(p, 0.07, 0.17));
    title.style.transform = `translateX(${-span(p, 0.05, 0.2) * 12}vw)`;
    dim.style.opacity = String(span(p, 0.28, 0.38));
    LINES.forEach(([from, to], i) => {
      const leaves = i < LINES.length - 1;
      const line = lines[i];
      line.style.opacity = String(Math.min(span(p, from, from + 0.035), leaves ? 1 - span(p, to - 0.03, to) : 1));
      line.style.transform = `translateY(${(1 - span(p, from, from + 0.05)) * 34 - (leaves ? span(p, to - 0.035, to) * 34 : 0)}px)`;
    });
  };

  const storm = (p: number, dt: number, now: number) => {
    if (BOLTS.some((x) => lastP < x && p >= x)) flash = 1;
    lastP = p;
    flash = Math.max(0, flash - dt * 1.5);
    bolt.style.opacity = (flash * flash * 0.75).toFixed(3);

    const { ctx, w, h } = fit(rain, 1);
    ctx.clearRect(0, 0, w, h);
    const amount = span(p, 0.34, 0.5);
    if (amount <= 0 || p >= 0.95) return;
    ctx.strokeStyle = '#cfe0f5';
    ctx.lineWidth = 1;
    const count = Math.ceil(amount * (isWide() ? 170 : 90));
    for (let i = 0; i < count; i++) {
      const [a, c, v] = DROPS[i];
      const y = (((c + now * v * 1.5) % 1.2) - 0.1) * h;
      const x = ((((a - now * v * 0.22) % 1) + 1) % 1) * w * 1.1;
      ctx.globalAlpha = 0.2 + 0.34 * v;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 7 * v, y + 34 * v);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };

  const burn = (p: number, dt: number) => {
    const progress = span(p, 0.77, 0.985);
    if (progress <= 0) {
      if (burning) fire?.clear();
      burning = false;
      if (fire === null) fireCanvas.style.opacity = '0';
      return;
    }
    prepare();
    burning = true;
    fireTime += dt;
    const label = engraving(fireCanvas.clientWidth, fireCanvas.clientHeight);
    if (fire) {
      fire.draw({ progress, time: fireTime, dt, height: pin.clientHeight, label });
      return;
    }
    // Sin tarjeta gráfica: el rótulo aparece con un fundido
    fireCanvas.style.background = `#0e0a07 url(${fallbackLabel(label)}) center / 100% 100%`;
    fireCanvas.style.opacity = String(span(progress, 0.3, 0.55));
  };

  // Se prepara antes de llegar y sin prisa: compilar el fuego a mitad del scroll daba un tirón
  const prepare = () => {
    if (fire !== undefined) return;
    fire = createFire(fireCanvas);
    if (!fire) return;
    fire.draw({ progress: 0, time: 0, dt: 0, height: pin.clientHeight, label: engraving(fireCanvas.clientWidth, fireCanvas.clientHeight) });
    fire.clear();
  };
  const near = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      near.disconnect();
      // Safari no tiene requestIdleCallback
      if ('requestIdleCallback' in window) requestIdleCallback(prepare, { timeout: 1500 });
      else setTimeout(prepare, 200);
    },
    { rootMargin: '-20% 0px' }, // ya dentro de la escena: así no cuenta en la carga de la portada
  );
  if (!document.documentElement.classList.contains('still')) near.observe(el);

  return {
    still: 0,
    alive: (p) => p > 0.33 && p < 0.995,
    draw(p, dt, now) {
      travel(p, innerWidth, pin.clientHeight);
      text(p);
      storm(p, dt, now);
      burn(p, dt);
    },
  };
}
