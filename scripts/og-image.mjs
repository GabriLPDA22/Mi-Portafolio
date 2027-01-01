/**
 * Genera public/img/og-image.jpg (ES) y og-image-en.jpg (EN), 1200×630, con el estilo de la web:
 * fondo verde, el nombre en Young Serif, qué hago y la foto.
 * Uso: node scripts/og-image.mjs   (requiere Playwright/Chromium)
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('..', import.meta.url));
const b64 = (p) => readFileSync(`${root}${p}`).toString('base64');
const face = (family, file, weight) =>
  `@font-face{font-family:${family};src:url(data:font/woff2;base64,${b64(`src/assets/fonts/${file}.woff2`)}) format('woff2');font-weight:${weight}}`;

const copy = {
  'og-image.jpg': { role: 'Desarrollador full-stack', text: 'La web, la app y todo lo que va por detrás.' },
  'og-image-en.jpg': { role: 'Full-stack developer', text: 'The website, the app and everything behind them.' },
};

const html = (c) => `<!doctype html><meta charset="utf-8"><style>
${face('Young', 'young-serif', 400)}${face('Hanken', 'hanken-grotesk', '100 900')}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#0e4a3c;color:#f0fbf5;font-family:Hanken}
main{position:absolute;inset:64px auto 64px 64px;width:730px;display:flex;flex-direction:column}
h1{font:400 178px/.92 Young;letter-spacing:-.035em;margin-left:-6px}
p{font-size:36px;line-height:1.3}
.role{margin-top:auto;font-weight:700;color:#ffd9a0}
.url{margin-top:22px;font-size:26px;font-weight:600;opacity:.85}
img{position:absolute;right:0;top:0;width:400px;height:630px;object-fit:cover;object-position:50% 20%}
</style><main><h1>Gabriel<br>Saiz</h1><p class="role">${c.role}</p><p>${c.text}</p><p class="url">gabrielcodes.dev</p></main>
<img src="data:image/webp;base64,${b64('src/assets/img/Yo.webp')}">`;

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [file, c] of Object.entries(copy)) {
  await page.setContent(html(c), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${root}public/img/${file}`, type: 'jpeg', quality: 88 });
  console.log(`public/img/${file}`);
}
await browser.close();
