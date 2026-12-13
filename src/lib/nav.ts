/**
 * Secciones de la portada: una sola fuente para la cabecera, el menú móvil y el pie.
 */
import type { Locale } from '@/lib/i18n';

export type NavSection = { id: string; label: string };

const sections: Record<Locale, NavSection[]> = {
  es: [
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'sobre-mi', label: 'Sobre mí' },
    { id: 'experiencia', label: 'Experiencia' },
    { id: 'contacto', label: 'Contacto' },
  ],
  en: [
    { id: 'proyectos', label: 'Projects' },
    { id: 'sobre-mi', label: 'About' },
    { id: 'experiencia', label: 'Experience' },
    { id: 'contacto', label: 'Contact' },
  ],
};

export const navSections = (locale: Locale) => sections[locale];
