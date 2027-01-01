/** Cabecera: se esconde al bajar, vuelve al subir y se pinta de verde pasada la portada. Menú del móvil. */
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
  initMenu();
}

function initMenu() {
  const menu = document.querySelector<HTMLDialogElement>('[data-menu]');
  const open = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  if (!menu || !open) return;
  open.addEventListener('click', () => {
    menu.showModal();
    document.documentElement.style.overflow = 'hidden';
  });
  const close = () => {
    menu.close();
    document.documentElement.style.overflow = ''; // antes de saltar a la sección: si no, no hay scroll
  };
  menu.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a, [data-menu-close]')) close();
  });
  menu.addEventListener('cancel', () => (document.documentElement.style.overflow = ''));
  // Al girar o ensanchar hasta la barra completa, el menú sobra
  matchMedia('(min-width: 900px)').addEventListener('change', (e) => e.matches && menu.open && close());
}
