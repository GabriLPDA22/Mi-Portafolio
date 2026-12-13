/**
 * Genera public/img/og-image.jpg (ES) y og-image-en.jpg (EN), 1200×630, con el estilo de la web
 * (prospecto): hoja blanca sobre el mostrador gris lila, el nombre como nombre del medicamento,
 * el recuadro de advertencia y el panel de tinta violeta con el Braille y el índice.
 * Uso: node scripts/og-image.mjs   (requiere Playwright/Chromium)
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('..', import.meta.url));
const b64 = (p) => readFileSync(`${root}${p}`).toString('base64');
const font = (f) => b64(`src/assets/fonts/${f}`);

// Braille real (6 puntos) de "gabriel saiz", igual que src/components/Braille.astro
const CELLS = { a: [1], b: [1, 2], e: [1, 5], g: [1, 2, 4, 5], i: [2, 4], l: [1, 2, 3], r: [1, 2, 3, 5], s: [2, 3, 4], z: [1, 3, 5, 6], ' ': [] };
const POS = { 1: [0, 0], 2: [0, 1], 3: [0, 2], 4: [1, 0], 5: [1, 1], 6: [1, 2] };
const braille = (text) => {
  const chars = [...text];
  const dots = chars.flatMap((c, i) => CELLS[c].map((d) => `<circle cx="${i * 24 + POS[d][0] * 9 + 3.6}" cy="${POS[d][1] * 9 + 3.6}" r="2.6"/>`));
  return `<svg viewBox="0 0 ${chars.length * 24} 25" width="${chars.length * 24 * 1.25}" height="31" fill="#a78bfa">${dots.join('')}</svg>`;
};

const copy = {
  es: {
    role: 'Desarrollador full-stack',
    leaflet: 'Prospecto: información para el reclutador',
    ingredients: '<b>Principios activos:</b> C# y .NET 9 · Vue 3 · Astro · React Native',
    warn: 'Lea todo el prospecto detenidamente antes de contratar a este desarrollador.',
    available: 'Disponible para incorporarse',
    where: 'Zaragoza o remoto',
    index: ['Qué es y para qué se utiliza', 'Proyectos en producción', 'Experiencia', 'Posibles efectos adversos', 'Cómo contratarlo'],
    out: 'og-image.jpg',
  },
  en: {
    role: 'Full-stack developer',
    leaflet: 'Package leaflet: information for the recruiter',
    ingredients: '<b>Active ingredients:</b> C# and .NET 9 · Vue 3 · Astro · React Native',
    warn: 'Read all of this leaflet carefully before you hire this developer.',
    available: 'Available to join a team',
    where: 'Zaragoza or remote',
    index: ['What he is and what he is used for', 'Projects in production', 'Experience', 'Possible side effects', 'How to hire him'],
    out: 'og-image-en.jpg',
  },
};

const html = (c) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Atk;src:url(data:font/woff2;base64,${font('atkinson-next-latin-wght-normal.woff2')}) format('woff2');font-weight:400 800}
@font-face{font-family:AtkMono;src:url(data:font/woff2;base64,${font('atkinson-mono-latin-wght-normal.woff2')}) format('woff2');font-weight:400 700}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:Atk;color:#16151a;background:#dddbe5;padding:34px 40px 0}
.sheet{height:596px;background:#fff;display:grid;grid-template-columns:1fr 430px;box-shadow:0 18px 48px -20px rgba(44,30,90,.35)}
.left{padding:46px 48px;display:flex;flex-direction:column}
h1{font-size:116px;font-weight:800;line-height:.92;letter-spacing:-.035em}
.role{margin-top:14px;font-size:38px;font-weight:700;color:#6d28d9}
.leaf{margin-top:4px;font-size:21px;color:#55535e}
.ing{margin-top:26px;padding-top:14px;border-top:1px solid rgba(22,21,26,.16);font-size:21px;color:#34323b}
.warn{margin-top:auto;border:3px solid #16151a;padding:18px 22px;font-size:22px;font-weight:700;line-height:1.3}
.right{background:#6d28d9;color:#fff;padding:40px 38px;display:flex;flex-direction:column;justify-content:space-between}
.av{font-size:31px;font-weight:800;line-height:1.1;display:flex;gap:14px;align-items:flex-start}
.av i{width:13px;height:13px;border-radius:50%;background:#fff;margin-top:12px;flex:none}
.av small{display:block;margin-top:4px;font-size:21px;font-weight:400;color:#ede9fe}
ol{list-style:none;padding:0;border-top:1px solid rgba(255,255,255,.4)}
li{display:flex;gap:12px;padding:9px 0;border-bottom:1px solid rgba(255,255,255,.25);font-size:21px;font-weight:600}
li span{font-family:AtkMono;color:#ddd6fe;width:24px}
.url{font-family:AtkMono;font-size:19px;color:#ede9fe}
</style></head><body><div class="sheet">
<div class="left"><h1>Gabriel Saiz</h1><p class="role">${c.role}</p><p class="leaf">${c.leaflet}</p><p class="ing">${c.ingredients}</p><p class="warn">${c.warn}</p></div>
<div class="right">${braille('gabriel saiz')}<p class="av"><i></i><span>${c.available}<small>${c.where}</small></span></p>
<ol>${c.index.map((t, i) => `<li><span>${i + 1}.</span>${t}</li>`).join('')}</ol><p class="url">gabrielcodes.dev</p></div>
</div></body></html>`;

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of Object.values(copy)) {
  await page.setContent(html(c), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${root}public/img/${c.out}`, type: 'jpeg', quality: 88 });
  console.log(`public/img/${c.out}`);
}
await browser.close();
