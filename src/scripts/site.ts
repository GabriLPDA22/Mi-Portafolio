/** Común a todas las páginas: cabecera, email protegido y año del pie. */
import { initEmails } from './email';
import { initHeader } from './header';

initHeader();
initEmails(); // el email se monta en el navegador: nunca va en claro en el HTML

const year = document.querySelector('[data-year]');
if (year) year.textContent = String(Math.max(Number(year.textContent), new Date().getFullYear()));

// Limpieza de lo que guardaban versiones anteriores de la web: hoy no se guarda nada
try {
  Object.keys(localStorage)
    .filter((k) => k.startsWith('gs-') || k.startsWith('cookie-consent'))
    .forEach((k) => localStorage.removeItem(k));
} catch {
  /* almacenamiento bloqueado: no hay nada que borrar */
}
