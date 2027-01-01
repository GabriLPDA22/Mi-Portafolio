// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/**
 * Archivo propio recortado a latín.
 * @param {string} file
 * @param {string} weight
 * @returns {{ variants: [{ src: [string], weight: string, style: 'normal' }] }}
 */
const local = (file, weight) => ({ variants: [{ src: [`./src/assets/fonts/${file}.woff2`], weight, style: 'normal' }] });
const provider = fontProviders.local();

export default defineConfig({
  site: 'https://gabrielcodes.dev',
  // /aviso-legal.html se sirve como /aviso-legal (ver public/.htaccess).
  trailingSlash: 'never',
  build: {
    format: 'file',
    // CSS inline en el HTML: sin petición bloqueante antes del primer pintado.
    inlineStylesheets: 'always',
  },
  fonts: [
    { provider, name: 'Young Serif', cssVariable: '--font-young', fallbacks: ['Georgia', 'serif'], options: local('young-serif', '400') },
    { provider, name: 'Hanken Grotesk', cssVariable: '--font-hanken', fallbacks: ['system-ui', 'sans-serif'], options: local('hanken-grotesk', '100 900') },
    // Letras de sbhispanos.com: solo en la escena de Skull and Bones. Splintered Liberty no tiene tildes:
    // sin reserva propia y limitada a sus letras, para que las ponga Anton (SkullBones.astro).
    { provider, name: 'Splintered Liberty', cssVariable: '--font-liberty', fallbacks: [], unicodeRange: ['U+0020-007E'], options: local('splintered-liberty', '400') },
    { provider, name: 'Anton', cssVariable: '--font-anton', fallbacks: ['Impact', 'sans-serif'], options: local('anton', '400') },
    { provider, name: 'SBH Serif', cssVariable: '--font-sbh-serif', fallbacks: ['Georgia', 'serif'], options: local('sbh-serif', '400 700') },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
