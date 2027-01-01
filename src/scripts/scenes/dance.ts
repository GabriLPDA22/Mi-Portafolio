/** Huvegrym: coloca el hueco del logotipo, que pasa de llenar la pantalla a su sitio. Lo demás es CSS con --p. */
import { span, type Scene } from './util';

const LOGO = { w: 1366.21, h: 443.7 };
/** Punto del logotipo (el palo de una letra) por el que se entra, y cuánto mide medio trazo ahí. */
const DOOR = { x: 684.77, y: 221.25, halfW: 13.8, halfH: 65.4 };

export function createDance(el: HTMLElement): Scene {
  const veil = el.querySelector<SVGElement>('.veil')!;
  const mark = el.querySelector<SVGElement>('.mark')!;
  const hole = el.querySelector<SVGGElement>('[data-hole]')!;
  return {
    still: 0.3,
    draw(p) {
      el.style.setProperty('--p', p.toFixed(4));
      veil.style.visibility = p > 0.34 ? 'visible' : 'hidden';
      if (p <= 0.34) return;
      const t = span(p, 0.34, 0.8);
      const ease = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
      const w = veil.clientWidth;
      const h = veil.clientHeight;
      const markW = mark.clientWidth;
      const f = markW / LOGO.w;
      // Dónde acaba el logotipo (igual que .mark en Huvegrym.astro)
      const x = (w - markW) / 2 + markW * 0.025;
      const y = (h * parseFloat(getComputedStyle(el).getPropertyValue('--fy'))) / 100 - (LOGO.h * f) / 2;
      const open = 1.1 * Math.max(w / 2 / (DOOR.halfW * f), h / 2 / (DOOR.halfH * f));
      const s = f * Math.pow(open, 1 - ease);
      const fx = w / 2 + (x + DOOR.x * f - w / 2) * ease;
      const fy = h / 2 + (y + DOOR.y * f - h / 2) * ease;
      hole.setAttribute('transform', `matrix(${s} 0 0 ${s} ${fx - DOOR.x * s} ${fy - DOOR.y * s})`);
    },
  };
}
