/** Cabecera: se esconde al bajar, vuelve al subir y se pinta de verde pasada la portada. */
export function initHeader() {
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  if (!nav) return;
  const solid = 'solid' in nav.dataset;
  let last = scrollY;
  const update = () => {
    const y = scrollY;
    nav.classList.toggle('up', solid || y > innerHeight * 0.5);
    if (Math.abs(y - last) < 4) return;
    nav.classList.toggle('off', y > last && y > 24);
    last = y;
  };
  addEventListener('scroll', update, { passive: true });
  if (scrollY > 0) update();
}
