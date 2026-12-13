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
  // Fuentes autoalojadas (estilo prospecto):
  // - Atkinson Hyperlegible Next (variable recortada a wght 400–800): todo el texto.
  // - Atkinson Hyperlegible Mono (wght 400–700): códigos, cifras y pies de figura.
  // Tiny5 solo la usa el minijuego oculto: se declara pero no se precarga.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Atkinson Hyperlegible Next',
      cssVariable: '--font-atkinson',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [{ src: ['./src/assets/fonts/atkinson-next-latin-wght-normal.woff2'], weight: '400 800', style: 'normal' }],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Atkinson Hyperlegible Mono',
      cssVariable: '--font-atkinson-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [{ src: ['./src/assets/fonts/atkinson-mono-latin-wght-normal.woff2'], weight: '400 700', style: 'normal' }],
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
