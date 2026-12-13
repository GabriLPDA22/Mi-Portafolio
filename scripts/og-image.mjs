/**
 * Genera public/img/og-image.jpg (ES) y og-image-en.jpg (EN), 1200×630, con el estilo de la web
 * (brutalista): hormigón gris, bloque negro con el nombre en violeta, bloque "Disponible",
 * foto en violeta y tabla de datos con borde grueso.
 * Uso: node scripts/og-image.mjs   (requiere Playwright/Chromium)
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('..', import.meta.url));
const b64 = (p) => readFileSync(`${root}${p}`).toString('base64');
const font = (f) => b64(`src/assets/fonts/${f}`);

const copy = {
  es: {
    role: '// Desarrollador full-stack',
    stamp: ['Dispo', 'nible'],
    tb: [['Especialidad', '.NET · Vue · React Native'], ['Base', 'Zaragoza · Remoto'], ['Web', 'gabrielcodes.dev']],
    out: 'og-image.jpg',
  },
  en: {
    role: '// Full-stack developer',
    stamp: ['Avail', 'able'],
    tb: [['Speciality', '.NET · Vue · React Native'], ['Based in', 'Zaragoza · Remote'], ['Web', 'gabrielcodes.dev']],
    out: 'og-image-en.jpg',
  },
};

const html = (c) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Black;src:url(data:font/woff2;base64,${font('archivo-black-latin-400-normal.woff2')}) format('woff2')}
@font-face{font-family:Mono;src:url(data:font/woff2;base64,${font('jetbrains-mono-latin-wght-normal.woff2')}) format('woff2');font-weight:400 700}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:Mono;color:#0a0a0a;background:#e7e6e1;padding:36px;display:grid;grid-template-columns:1fr 300px;grid-template-rows:1fr auto;gap:20px}
.name{background:#0a0a0a;border:4px solid #0a0a0a;padding:34px 36px;display:flex;flex-direction:column}
.note{font-size:20px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#a78bfa}
h1{margin-top:14px;font-family:Black;font-size:132px;line-height:.84;letter-spacing:-.045em;text-transform:uppercase;color:#a78bfa}
.side{display:flex;flex-direction:column;gap:20px}
.stamp{flex:1;background:#a78bfa;border:4px solid #0a0a0a;padding:22px;font-family:Black;font-size:62px;line-height:.86;letter-spacing:-.04em;text-transform:uppercase}
.photo{height:190px;border:4px solid #0a0a0a;background:#a78bfa;overflow:hidden}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 22%;filter:grayscale(1) contrast(1.1) brightness(1.05);mix-blend-mode:multiply}
.tb{grid-column:1/3;display:grid;grid-template-columns:1.3fr 1fr 1fr;border-top:4px solid #0a0a0a;border-left:4px solid #0a0a0a;background:#fff}
.tb div{border-right:4px solid #0a0a0a;border-bottom:4px solid #0a0a0a;padding:12px 18px}
.tb span{display:block;font-size:15px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#3d3d3a}
.tb b{display:block;margin-top:4px;font-size:23px;font-weight:700}
</style></head><body>
<div class="name"><p class="note">${c.role}</p><h1>Gabriel<br>Saiz</h1></div>
<div class="side"><div class="stamp">${c.stamp[0]}<br>${c.stamp[1]}</div><div class="photo"><img src="data:image/webp;base64,${b64('src/assets/img/Yo.webp')}"></div></div>
<div class="tb">${c.tb.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>
</body></html>`;

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const c of Object.values(copy)) {
  await page.setContent(html(c), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${root}public/img/${c.out}`, type: 'jpeg', quality: 88 });
  console.log(`public/img/${c.out}`);
}
await browser.close();
