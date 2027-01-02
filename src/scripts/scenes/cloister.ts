/**
 * ARCH: se cruza un claustro gótico de noche y, al salir, se enciende el arco del icono con el nombre.
 * Son imágenes de dos escenas modeladas en 3D (scripts/cloister.py y scripts/arch-name.py; una serie
 * apaisada y otra vertical) con su mapa de profundidad: dolly.ts mueve la cámara entre ellas.
 * Sin tarjeta gráfica, lo mismo con el procesador (dolly-soft.ts).
 */
import tallNameDepth from '@/assets/arch-name/mv-depth.webp?url&no-inline';
import wideNameDepth from '@/assets/arch-name/pc-depth.webp?url&no-inline';
import tallDepth from '@/assets/cloister/mv-depth.webp?url&no-inline';
import wideDepth from '@/assets/cloister/pc-depth.webp?url&no-inline';
import { createDolly } from './dolly';
import { createSoftDolly } from './dolly-soft';
import { Frames } from './frames';
import { fit, smooth, span, type Scene } from './util';

const files = (modules: Record<string, unknown>) =>
  Object.keys(modules)
    .sort()
    .map((k) => modules[k] as string);

/** Recorrido del claustro: la cámara acelera con la misma curva que en cloister.py. */
const CLOISTER = {
  grid: [8, 8],
  metres: 27.2, // Y1 − Y0
  /** Parte del camino hecha en una imagen (t: 0 la primera, 1 la última), y al revés. */
  travelled: (t: number) => 0.45 * t + 0.55 * t * t,
  frameAt: (e: number) => (Math.sqrt(0.2025 + 2.2 * e) - 0.45) / 1.1,
} as const;
/** Acercamiento al nombre: paso constante (arch-name.py). */
const NAME = { grid: [6, 1], metres: 5.8, travelled: (t: number) => t, frameAt: (e: number) => e } as const;

/** `horizon`: altura del punto de fuga en la imagen. */
const SETS = {
  wide: {
    cloister: { ...CLOISTER, urls: files(import.meta.glob('@/assets/cloister/pc/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })), depth: wideDepth, horizon: 0.549 },
    name: { ...NAME, urls: files(import.meta.glob('@/assets/arch-name/pc/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })), depth: wideNameDepth, horizon: 0.63, letters: { half: 4.3, lens: 0.404 } },
  },
  tall: {
    cloister: { ...CLOISTER, urls: files(import.meta.glob('@/assets/cloister/mv/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })), depth: tallDepth, horizon: 0.537 },
    name: { ...NAME, urls: files(import.meta.glob('@/assets/arch-name/mv/*.webp', { eager: true, query: '?url&no-inline', import: 'default' })), depth: tallNameDepth, horizon: 0.595, letters: { half: 2.75, lens: 0.554 } },
  },
};
type Path = (typeof SETS)['wide']['cloister'] | (typeof SETS)['wide']['name'];
const PATHS: Path[] = [SETS.wide.cloister, SETS.wide.name, SETS.tall.cloister, SETS.tall.name];
interface Walk {
  path: Path;
  frames: Frames;
  depth?: ImageBitmap;
  depthFile?: Blob;
  asked: boolean;
  centre: number;
}

const OUT = 0.6; // parte del scroll en la que se sale del claustro
/** Ritmo del paseo con el scroll: casi constante, con algo más de paso al final. */
const pace = (t: number) => 0.75 * t + 0.25 * t * t;
/**
 * Hasta dónde se acerca la cámara al nombre (1 = la última imagen) sin que se corten sus letras, según lo
 * estrecha que sea la pantalla. `half`: medio ancho del nombre en metros; `lens`: tangente de medio ángulo.
 */
const closest = ({ half, lens }: { half: number; lens: number }) => {
  const distance = half / (0.88 * lens * (innerWidth / innerHeight));
  return Math.min(1, Math.max(0, (16.3 - distance) / NAME.metres)); // 16,3 m al empezar
};
/** Llegada al nombre: se va frenando. */
const arrive = (t: number) => 1 - (1 - t) ** 1.7;

export function createCloister(el: HTMLElement): Scene {
  const canvas = el.querySelector('canvas')!;
  const lead = el.querySelector<HTMLElement>('.lead')!;
  const still = document.documentElement.classList.contains('still');

  const walks = new Map<Path, Walk>();
  let dolly: ReturnType<typeof createDolly> | undefined; // null si no hay WebGL
  let soft: ReturnType<typeof createSoftDolly> = null; // y entonces, esto
  let near = false;
  const open = (path: Path) => {
    let walk = walks.get(path);
    if (!walk) walks.set(path, (walk = { path, frames: new Frames(path.urls, !soft), asked: false, centre: -1 }));
    if (near) walk.frames.load();
    if (near && (dolly || soft) && !walk.asked) {
      walk.asked = true;
      const target = walk;
      fetch(path.depth)
        .then((r) => r.blob())
        .then(async (file) => {
          if (dolly) target.depth = await createImageBitmap(file);
          else target.depthFile = file;
        })
        .catch(() => undefined);
    }
    return walk;
  };
  /** Qué se ve en `p`: el claustro o el nombre, y en qué imagen (con decimales). */
  const current = (p: number) => {
    const set = innerHeight > innerWidth ? SETS.tall : SETS.wide;
    const cloister = open(set.cloister);
    const name = open(set.name);
    const walk = p < OUT ? cloister : name;
    const e = p < OUT ? pace(span(p, 0, OUT)) : arrive(span(p, OUT, 1)) * closest(set.name.letters);
    const last = walk.frames.count - 1;
    return { walk, at: Math.min(last, walk.path.frameAt(e) * last) };
  };
  if (!still) {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        near = true;
        dolly = createDolly(canvas);
        if (!dolly) soft = createSoftDolly(canvas);
        (dolly ?? soft)?.blank();
        walks.clear();
        current(0);
      },
      { rootMargin: '250% 0px' },
    );
    io.observe(el);
  }
  /** Navegador antiguo sin gráfica ni hilos: las dos imágenes, fundidas. */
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

  const paint = (p: number) => {
    if (dolly === undefined) return;
    const { walk, at } = current(p);
    const { path, frames, depth } = walk;
    const last = frames.count - 1;
    if (Math.round(at) !== walk.centre) frames.prepare((walk.centre = Math.round(at)));
    const inside = p < OUT;
    const enter = 1 - span(p, 0, 0.13); // llega desde el negro de la sección anterior…
    const night = inside ? span(p, 0.5, OUT) : 1 - span(p, OUT, 0.76); // …sale a la noche, y en la noche se enciende el nombre
    const metres = (i: number) => (path.travelled(at / last) - path.travelled(i / last)) * path.metres;
    const look = { grid: path.grid, horizon: path.horizon, night, enter, ignite: inside ? 0 : 1, ground: inside ? 0 : 1 };
    if (soft) {
      const files = frames.files(at);
      if (!files || !walk.depthFile) {
        soft.blank();
        return;
      }
      const next = files.to + 1;
      const blob = frames.blob(next);
      soft.draw({
        ...look,
        set: PATHS.indexOf(path),
        a: { index: files.from, blob: files.a, metres: metres(files.from) },
        b: { index: files.to, blob: files.b, metres: metres(files.to) },
        next: blob && { index: next, blob },
        mix: smooth(files.mix),
        depth: walk.depthFile,
      });
      return;
    }
    const pair = frames.around(at);
    if (!pair || (dolly && !depth)) {
      dolly?.blank();
      return;
    }
    if (!dolly || !depth) {
      flat(pair, enter, night);
      return;
    }
    dolly.draw({
      ...look,
      a: { index: pair.from, image: pair.a, metres: metres(pair.from) },
      b: { index: pair.to, image: pair.b, metres: metres(pair.to) },
      mix: smooth(pair.mix),
      depth,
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
      const { walk, at } = current(p);
      return walk.frames.pending(at) || (!!dolly && !walk.depth) || (!!soft && !walk.depthFile);
    },
    draw(p) {
      if (!still) paint(p);
      lead.style.opacity = String(span(p, 0.8, 0.9));
      lead.style.transform = `translateY(${(1 - span(p, 0.8, 0.92)) * 24}px)`;
    },
  };
}
