/**
 * ARCH: se cruza un claustro gótico de noche hasta el nombre. Son imágenes de un claustro modelado en
 * 3D (scripts/cloister.py; una serie apaisada y otra vertical) con su mapa de profundidad: dolly.ts
 * mueve la cámara entre ellas. Sin WebGL, se funde de una a otra.
 */
import tallDepth from '@/assets/cloister/mv-depth.webp?url&no-inline';
import wideDepth from '@/assets/cloister/pc-depth.webp?url&no-inline';
import { createDolly } from './dolly';
import { Frames } from './frames';
import { fit, smooth, span, type Scene } from './util';

const files = (modules: Record<string, unknown>) =>
  Object.keys(modules)
    .sort()
    .map((k) => modules[k] as string);
const SETS = {
  /** `horizon`: altura del punto de fuga en la imagen. */
  wide: { urls: files(import.meta.glob('@/assets/cloister/pc/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })), depth: wideDepth, horizon: 0.549 },
  tall: { urls: files(import.meta.glob('@/assets/cloister/mv/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })), depth: tallDepth, horizon: 0.537 },
};
type Walk = { frames: Frames; depth?: ImageBitmap; asked: boolean; horizon: number };

const WALK = 0.76; // parte del scroll que dura el paseo
const METRES = 27.2; // lo que anda la cámara (Y1 − Y0 en cloister.py)
/** Parte del camino hecha en la imagen `i` de `last`: la misma curva que en cloister.py. */
const travelled = (i: number, last: number) => 0.45 * (i / last) + 0.55 * (i / last) ** 2;
/** Imagen (con decimales) que corresponde a una parte del camino: la curva anterior al revés. */
const frameAt = (e: number, last: number) => ((Math.sqrt(0.2025 + 2.2 * e) - 0.45) / 1.1) * last;
/** Ritmo del paseo con el scroll: casi constante, con algo más de paso al final. */
const pace = (t: number) => 0.75 * t + 0.25 * t * t;

export function createCloister(el: HTMLElement): Scene {
  const canvas = el.querySelector('canvas')!;
  const title = el.querySelector('h2')!;
  const lead = el.querySelector<HTMLElement>('.lead')!;
  const still = document.documentElement.classList.contains('still');

  const walks = new Map<keyof typeof SETS, Walk>();
  let dolly: ReturnType<typeof createDolly> | undefined; // null si no hay WebGL
  let near = false;
  let centre = -1;
  const current = () => {
    const key = innerHeight > innerWidth ? 'tall' : 'wide';
    const set = SETS[key];
    let walk = walks.get(key);
    if (!walk) walks.set(key, (walk = { frames: new Frames(set.urls), asked: false, horizon: set.horizon }));
    if (near) walk.frames.load();
    if (near && dolly && !walk.asked) {
      walk.asked = true;
      const target = walk;
      fetch(set.depth)
        .then((r) => r.blob())
        .then(createImageBitmap)
        .then((bitmap) => (target.depth = bitmap))
        .catch(() => undefined);
    }
    return walk;
  };
  if (!still) {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        near = true;
        dolly = createDolly(canvas);
        dolly?.blank();
        current();
      },
      { rootMargin: '250% 0px' },
    );
    io.observe(el);
  }
  const position = (p: number, count: number) => Math.min(count - 1, frameAt(pace(span(p, 0, WALK)), count - 1));

  /** Sin WebGL: las dos imágenes, fundidas. */
  const flat = (pair: NonNullable<ReturnType<Frames['around']>>, enter: number, night: number) => {
    const { ctx: g, w, h } = fit(canvas, 1);
    const cover = Math.max(w / pair.a.width, h / pair.a.height);
    const draw = (image: ImageBitmap, alpha: number) => {
      g.globalAlpha = alpha;
      g.drawImage(image, (w - image.width * cover) / 2, (h - image.height * cover) / 2, image.width * cover, image.height * cover);
    };
    draw(pair.a, 1);
    const mix = smooth(span(pair.mix, 0.25, 0.75));
    if (mix > 0) draw(pair.b, mix);
    g.globalAlpha = 1;
    const shade = g.createLinearGradient(0, 0, 0, h * 0.5);
    shade.addColorStop(0, `rgba(14,10,7,${enter})`);
    shade.addColorStop(1, 'rgba(14,10,7,0)');
    g.fillStyle = shade;
    g.fillRect(0, 0, w, h * 0.5);
    g.fillStyle = `rgba(5,11,32,${night})`;
    g.fillRect(0, 0, w, h);
  };

  const walk = (p: number) => {
    if (dolly === undefined) return;
    const { frames, depth, horizon } = current();
    const last = frames.count - 1;
    const at = position(p, frames.count);
    if (Math.round(at) !== centre) frames.prepare((centre = Math.round(at)));
    const pair = frames.around(at);
    if (!pair || (dolly && !depth)) {
      dolly?.blank();
      return;
    }
    const enter = 1 - span(p, 0, 0.16); // llega desde el negro de la sección anterior…
    const night = span(p, 0.62, WALK); // …y se va al azul del nombre
    if (!dolly || !depth) {
      flat(pair, enter, night);
      return;
    }
    const metres = (i: number) => (travelled(at, last) - travelled(i, last)) * METRES;
    dolly.draw({
      a: { index: pair.from, image: pair.a, metres: metres(pair.from) },
      b: { index: pair.to, image: pair.b, metres: metres(pair.to) },
      mix: smooth(pair.mix),
      depth,
      horizon,
      night,
      enter,
    });
    for (const i of [pair.to + 1, pair.from - 1]) {
      const image = frames.get(i);
      if (image) dolly.warm(image);
    }
  };

  return {
    still: 1,
    follow: 7,
    alive(p) {
      if (p >= WALK) return false;
      const { frames, depth } = current();
      return frames.pending(position(p, frames.count)) || (!!dolly && !depth);
    },
    draw(p) {
      if (!still) walk(p);
      // El nombre viene de la salida del claustro
      const h = still ? innerHeight : canvas.clientHeight;
      const size = Math.pow(span(p, 0.52, 0.93), 1.8);
      title.style.transform = `translateY(${h * (0.03 * (1 - size) - 0.05 * size)}px) scale(${0.05 + 0.95 * size})`;
      title.style.opacity = String(span(p, 0.56, 0.66));
      lead.style.opacity = String(span(p, 0.9, 0.97));
      lead.style.transform = `translateY(${(1 - span(p, 0.9, 0.98)) * 24}px)`;
    },
  };
}
