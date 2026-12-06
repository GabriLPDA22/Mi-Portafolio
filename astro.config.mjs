// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://gabrielcodes.dev',
  // Igual que el export estático de Next: /aviso-legal.html servido como /aviso-legal (ver public/.htaccess).
  trailingSlash: 'never',
  build: {
    format: 'file',
    // CSS inline en el HTML: sin petición bloqueante antes del primer pintado.
    inlineStylesheets: 'always',
  },
  // Fuentes autoalojadas (mundo "plano técnico"):
  // - Archivo condensado (instancia fija wdth 72, wght 500–800): rotulación de planos, titulares.
  // - Geist: lectura. Geist Mono: cotas, anotaciones y datos de las láminas.
  // Tiny5 solo la usa el minijuego oculto: se declara pero no se precarga.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Archivo Condensed',
      cssVariable: '--font-archivo',
      fallbacks: ['Arial Narrow', 'sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/archivo-condensed-latin-wght-normal.woff2'], weight: '500 800', style: 'normal' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Geist',
      cssVariable: '--font-geist',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/geist-latin-wght-normal.woff2'], weight: '100 900', style: 'normal' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Geist Mono',
      cssVariable: '--font-geist-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [{ src: ['./src/assets/fonts/geist-mono-latin-wght-normal.woff2'], weight: '400 600', style: 'normal' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Tiny5',
      cssVariable: '--font-tiny',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [{ src: ['./src/assets/fonts/tiny5-latin-400-normal.woff2'], weight: '400', style: 'normal' }],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
