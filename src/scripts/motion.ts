/**
 * Movimiento: qué ha pedido la persona en su sistema y el botón «Pausar animaciones» del pie
 * (WCAG 2.2.2). No se guarda nada: al recargar vuelve a moverse.
 */
export const still = document.documentElement.classList.contains('still');

let paused = false;
const listeners: (() => void)[] = [];
export const isPaused = () => paused;
export const onPauseChange = (fn: () => void) => void listeners.push(fn);

export function initMotionToggle() {
  const button = document.querySelector<HTMLButtonElement>('[data-motion-toggle]');
  if (!button || still) return;
  button.hidden = false;
  button.addEventListener('click', () => {
    paused = !paused;
    document.documentElement.classList.toggle('paused', paused);
    button.textContent = (paused ? button.dataset.play : button.dataset.pause)!;
    listeners.forEach((fn) => fn());
  });
}
