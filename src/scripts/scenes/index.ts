/** Motor de las escenas: traduce el scroll en avance (0–1), lo suaviza y solo pinta lo que se ve. */
import { isPaused, onPauseChange, still } from '../motion';
import { createCloister } from './cloister';
import { createDance } from './dance';
import { createShip } from './ship';
import { clamp, type Scene } from './util';

const FOLLOW = 13; // rapidez con la que el avance alcanza al scroll
const factories: Record<string, (el: HTMLElement) => Scene> = { ship: createShip, cloister: createCloister, dance: createDance };

export function initScenes() {
  const items = [...document.querySelectorAll<HTMLElement>('[data-scene]')].map((el) => ({
    el,
    scene: factories[el.dataset.scene!](el),
    current: 0,
    target: 0,
    visible: false,
  }));

  // Lo que se mueve solo por CSS (llamas, farol) se carga y corre únicamente cerca de la pantalla
  const near = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('near', e.isIntersecting)), { rootMargin: '60% 0px' });
  items.forEach((i) => near.observe(i.el));

  if (still) {
    const paint = () => items.forEach((i) => i.scene.draw(i.scene.still, 0, 0));
    paint();
    void document.fonts.ready.then(paint);
    addEventListener('resize', paint);
    return;
  }

  let frame = 0;
  let last = 0;
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    let alive = false;
    for (const i of items) {
      if (!i.visible) continue;
      const d = i.target - i.current;
      i.current = Math.abs(d) < 0.0004 ? i.target : i.current + d * (1 - Math.exp(-dt * (i.scene.follow ?? FOLLOW)));
      i.scene.draw(i.current, dt, now / 1000);
      if (i.current !== i.target || (!isPaused() && i.scene.alive?.(i.current))) alive = true;
    }
    frame = alive ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(tick);
  };
  const measure = () => {
    let any = false;
    for (const i of items) {
      const box = i.el.getBoundingClientRect();
      const visible = box.top < innerHeight && box.bottom > 0;
      i.target = clamp(-box.top / (box.height - i.el.firstElementChild!.clientHeight));
      if (visible && !i.visible) i.current = i.target; // al entrar (o saltar hasta ella) no recorre lo anterior
      i.visible = visible;
      any ||= visible;
    }
    if (any) wake();
  };
  const reset = () => {
    items.forEach((i) => (i.visible = false));
    measure();
  };
  addEventListener('scroll', measure, { passive: true });
  addEventListener('resize', reset);
  onPauseChange(measure);
  measure();
  // Primera pintada con la pantalla aún en la portada: el barco ya está en su ventana al llegar
  items.forEach((i) => !i.visible && i.scene.draw(0, 0, 0));
}
