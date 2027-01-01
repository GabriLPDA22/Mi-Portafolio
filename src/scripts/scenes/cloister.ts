/**
 * ARCH: se cruza un claustro gótico de noche hasta el nombre. Son imágenes de un claustro modelado en
 * 3D (src/assets/cloister, una serie apaisada y otra vertical); aquí se recorre y se funde a azul.
 */
import { Frames } from './frames';
import { fit, smooth, span, type Scene } from './util';

const files = (modules: Record<string, unknown>) =>
  Object.keys(modules)
    .sort()
    .map((k) => modules[k] as string);
const SETS = {
  /** `horizon`: altura del punto de fuga en la imagen. */
  wide: { urls: files(import.meta.glob('@/assets/cloister/pc/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })), horizon: 0.549 },
  tall: { urls: files(import.meta.glob('@/assets/cloister/mv/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })), horizon: 0.537 },
};
const WALK = 0.76; // parte del scroll que dura el paseo
const OVERSCAN = 1.05; // margen para acercar y alejar sin enseñar el borde
const GROWTH = 2.7; // cuánto crece lo que se ve en todo el paseo; se reparte entre las imágenes

export function createCloister(el: HTMLElement): Scene {
  const canvas = el.querySelector('canvas')!;
  const title = el.querySelector('h2')!;
  const lead = el.querySelector<HTMLElement>('.lead')!;
  const still = document.documentElement.classList.contains('still');

  const loaded = new Map<keyof typeof SETS, Frames>();
  let near = false;
  const current = () => {
    const key = innerHeight > innerWidth ? 'tall' : 'wide';
    let frames = loaded.get(key);
    if (!frames) loaded.set(key, (frames = new Frames(SETS[key].urls)));
    if (near) frames.load();
    return { frames, horizon: SETS[key].horizon };
  };
  if (!still) {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near = true;
        current();
        io.disconnect();
      },
      { rootMargin: '250% 0px' },
    );
    io.observe(el);
  }
  const position = (p: number, count: number) => span(p, 0, WALK) * (count - 1);

  const walk = (p: number) => {
    const { ctx: g, w, h } = fit(canvas, 1.5);
    g.fillStyle = '#050b20';
    g.fillRect(0, 0, w, h);
    const night = span(p, 0.62, WALK);
    if (night < 1) {
      const { frames, horizon } = current();
      const at = position(p, frames.count);
      frames.prepare(Math.round(at));
      const pair = frames.around(at);
      if (pair) {
        // Entre dos imágenes, la de atrás se acerca y la de delante llega desde un poco más lejos
        const draw = (image: ImageBitmap, steps: number, alpha: number) => {
          const base = Math.max(w / image.width, h / image.height) * OVERSCAN;
          const scale = base * Math.max(1 / OVERSCAN, 1 + (steps * GROWTH) / frames.count);
          const iw = image.width * scale;
          const ih = image.height * scale;
          // El punto de fuga no se mueve al acercarse
          const y = (h - image.height * base) / 2 + horizon * (image.height * base - ih);
          g.globalAlpha = alpha;
          g.drawImage(image, (w - iw) / 2, Math.min(0, Math.max(h - ih, y)), iw, ih);
        };
        draw(pair.a, at - pair.from, 1);
        const mix = smooth(span(pair.mix, 0.25, 0.75)); // fundido corto: menos rato con los faroles dobles
        if (mix > 0) draw(pair.b, at - pair.to, mix);
        g.globalAlpha = 1;
      }
      // Llega desde el negro de la sección anterior…
      const enter = 1 - span(p, 0, 0.16);
      if (enter > 0) {
        const shade = g.createLinearGradient(0, 0, 0, h * 0.5);
        shade.addColorStop(0, `rgba(14,10,7,${enter})`);
        shade.addColorStop(1, 'rgba(14,10,7,0)');
        g.fillStyle = shade;
        g.fillRect(0, 0, w, h * 0.5);
      }
      // …y se va al azul del nombre
      g.fillStyle = `rgba(5,11,32,${night})`;
      g.fillRect(0, 0, w, h);
    }
    return h;
  };

  return {
    still: 1,
    alive(p) {
      const { frames } = current();
      return p < WALK && frames.pending(position(p, frames.count));
    },
    draw(p) {
      const h = still ? innerHeight : walk(p);
      // El nombre viene de la salida del claustro
      const size = Math.pow(span(p, 0.52, 0.93), 1.8);
      title.style.transform = `translateY(${h * (0.03 * (1 - size) - 0.05 * size)}px) scale(${0.05 + 0.95 * size})`;
      title.style.opacity = String(span(p, 0.56, 0.66));
      lead.style.opacity = String(span(p, 0.9, 0.97));
      lead.style.transform = `translateY(${(1 - span(p, 0.9, 0.98)) * 24}px)`;
    },
  };
}
