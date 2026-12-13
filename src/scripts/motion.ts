/**
 * Movimiento de la web. Todo es mejora progresiva: sin JS (o con "reducir movimiento") el
 * contenido está visible.
 * - Scroll nativo (sin librerías de inercia: responde al instante a la rueda y al táctil).
 *   Los saltos a secciones son suaves con scroll-behavior del propio navegador.
 * - Revelado al entrar en pantalla (IntersectionObserver añade .is-in a [data-reveal]).
 * - Cabecera que se esconde al bajar.
 * Las lecturas de layout se agrupan en un único frame por scroll (sin reflows forzados).
 */
import { decodeEmail } from './email';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// El margen de la cabecera lo pone el CSS (scroll-padding-top en <html>)

const scrollCallbacks: Array<() => void> = [];
let scheduled = false;
const onScroll = () => {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    scheduled = false;
    scrollCallbacks.forEach((fn) => fn());
  });
};

/** Scroll suave a un destino (nativo; instantáneo con "reducir movimiento"). */
export function scrollToTarget(target: HTMLElement | number) {
  const behavior: ScrollBehavior = reduced() ? 'auto' : 'smooth';
  if (typeof target === 'number') window.scrollTo({ top: target, behavior });
  else target.scrollIntoView({ behavior });
}

/* ------------------------------------------------------------------ */
/* Scroll: un único listener pasivo que reparte el trabajo por frame   */
/* ------------------------------------------------------------------ */
export function initSmoothScroll() {
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* Enlaces a secciones de la misma página: scroll suave y URL actualizada */
export function initAnchors() {
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || a.pathname !== location.pathname || !a.hash || a.hasAttribute('download')) return;
    const target = document.getElementById(decodeURIComponent(a.hash.slice(1)));
    if (!target) return;
    e.preventDefault();
    // El menú móvil se cierra en el mismo clic (ui.ts): esperar a que libere el scroll
    requestAnimationFrame(() => scrollToTarget(target));
    history.pushState(null, '', a.hash);
  });
}

/* ------------------------------------------------------------------ */
/* Revelado al entrar en pantalla                                      */
/* ------------------------------------------------------------------ */
export function initReveal() {
  const els = document.querySelectorAll<HTMLElement>('[data-plot], [data-reveal]');
  if (!('IntersectionObserver' in window) || reduced()) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
  );
  els.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------------ */
/* Cabecera: se esconde al bajar y vuelve al subir                     */
/* ------------------------------------------------------------------ */
export function initHeaderAutoHide() {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!header) return;
  let last = window.scrollY;
  scrollCallbacks.push(() => {
    const y = window.scrollY;
    const menuOpen = document.querySelector('[data-menu][data-open="true"]');
    const hide = y > 400 && y > last + 4 && !menuOpen;
    if (y < last - 4 || y < 400 || menuOpen) header.dataset.hidden = 'false';
    else if (hide) header.dataset.hidden = 'true';
    last = y;
  });
  // Al recibir el foco con el teclado siempre se muestra
  header.addEventListener('focusin', () => (header.dataset.hidden = 'false'));
}

/* ------------------------------------------------------------------ */
/* Detalles: hora local y copiar email                                 */
/* ------------------------------------------------------------------ */
export function initClock() {
  const els = document.querySelectorAll<HTMLElement>('[data-clock]');
  if (!els.length) return;
  const fmt = new Intl.DateTimeFormat(document.documentElement.lang === 'es' ? 'es-ES' : 'en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'Europe/Madrid',
  });
  const tick = () => els.forEach((el) => (el.textContent = fmt.format(new Date())));
  tick();
  window.setInterval(tick, 30_000);
}

export function initCopy() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy], [data-copy-email]').forEach((btn) => {
    const label = btn.querySelector<HTMLElement>('[data-copy-label]');
    const original = label?.textContent ?? '';
    // El email llega codificado (nunca en claro en el HTML): se monta al copiar
    const value = () => (btn.dataset.copyEmail ? decodeEmail(btn.dataset.copyEmail) : btn.dataset.copy!);
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(value());
        if (label) label.textContent = btn.dataset.copied!;
        window.setTimeout(() => label && (label.textContent = original), 1800);
      } catch {
        if (btn.dataset.copyEmail) window.location.href = `mailto:${value()}`;
      }
    });
  });
}
