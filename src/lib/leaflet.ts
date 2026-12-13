/**
 * Estructura del prospecto: los apartados numerados de la portada (título completo, como en un
 * prospecto real, y versión corta para la navegación). Una sola fuente para cabecera, portada,
 * índice y pie.
 */
import type { Locale } from '@/lib/i18n';

export type LeafletSection = { id: string; n: number; title: string; short: string };

const sections: Record<Locale, LeafletSection[]> = {
  es: [
    { id: 'que-es', n: 1, title: 'Qué es Gabriel Saiz y para qué se utiliza', short: 'Qué es' },
    { id: 'proyectos', n: 2, title: 'Composición: proyectos en producción', short: 'Proyectos' },
    { id: 'experiencia', n: 3, title: 'Antes de empezar: experiencia', short: 'Experiencia' },
    { id: 'efectos', n: 4, title: 'Posibles efectos adversos', short: 'Efectos adversos' },
    { id: 'contacto', n: 5, title: 'Cómo contratarlo', short: 'Contacto' },
  ],
  en: [
    { id: 'que-es', n: 1, title: 'What Gabriel Saiz is and what he is used for', short: 'What it is' },
    { id: 'proyectos', n: 2, title: 'Composition: projects in production', short: 'Projects' },
    { id: 'experiencia', n: 3, title: 'Before you start: experience', short: 'Experience' },
    { id: 'efectos', n: 4, title: 'Possible side effects', short: 'Side effects' },
    { id: 'contacto', n: 5, title: 'How to hire him', short: 'Contact' },
  ],
};

export const leafletIndex = (locale: Locale) => sections[locale];
export const leafletSection = (locale: Locale, id: string) => sections[locale].find((s) => s.id === id)!;
