/**
 * Genera public/img/og-image.jpg (ES) y og-image-en.jpg (EN), 1200×630, con el estilo de la web
 * ("plano técnico", blueprint oscuro): papel violeta casi negro con cuadrícula, nombre rotulado en Archivo condensada, sello de
 * disponibilidad en coral, foto como copia en lila y cajetín con los datos.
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
    role: 'Desarrollador full-stack',
    tag: 'De la API a la App Store.',
    stamp: 'Disponible',
    tb: [['Especialidad', '.NET · Vue · React Native'], ['Base', 'Zaragoza · Remoto'], ['Web', 'gabrielcodes.dev']],
    out: 'og-image.jpg',
  },
  en: {
    role: 'Full-stack developer',
    tag: 'From the API to the App Store.',
    stamp: 'Available',
    tb: [['Speciality', '.NET · Vue · React Native'], ['Based in', 'Zaragoza · Remote'], ['Web', 'gabrielcodes.dev']],
    out: 'og-image-en.jpg',
  },
};

const html = (c) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Geist;src:url(data:font/woff2;base64,${font('geist-latin-wght-normal.woff2')}) format('woff2');font-weight:100 900}
@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font('archivo-condensed-latin-wght-normal.woff2')}) format('woff2');font-weight:500 800}
@font-face{font-family:Mono;src:url(data:font/woff2;base64,${font('geist-mono-latin-wght-normal.woff2')}) format('woff2');font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:Geist;color:#ece8f8;position:relative;background-color:#120d24;
  background-image:linear-gradient(rgba(169,154,240,.15) 1px,transparent 1px),linear-gradient(90deg,rgba(169,154,240,.15) 1px,transparent 1px),
  linear-gradient(rgba(169,154,240,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(169,154,240,.07) 1px,transparent 1px);
  background-size:80px 80px,80px 80px,16px 16px,16px 16px}
.frame{position:absolute;inset:28px;border:1.5px solid rgba(236,232,248,.5)}
.left{position:absolute;left:76px;top:70px;width:690px}
.note{font-family:Mono;font-size:20px;letter-spacing:.06em;text-transform:uppercase;color:#a99af0}
h1{margin-top:14px;font-family:Archivo;font-weight:780;text-transform:uppercase;font-size:150px;line-height:.86;letter-spacing:-.01em}
.row{margin-top:26px;display:flex;align-items:center;gap:22px}
.stamp{border:3px solid #ff8a7a;color:#ff8a7a;font-family:Archivo;font-weight:780;font-size:30px;letter-spacing:.06em;text-transform:uppercase;
  padding:4px 16px;transform:rotate(-3deg);box-shadow:inset 0 0 0 3px #120d24,inset 0 0 0 4px rgba(255,138,122,.55)}
.tag{font-size:34px;font-weight:650;letter-spacing:-.015em}
.photo{position:absolute;right:76px;top:70px;width:300px;height:372px;border:1.5px solid rgba(236,232,248,.5);background:#1a1433;padding:10px}
.photo div{width:100%;height:100%;background:#a99af0;overflow:hidden}
.photo img{width:100%;height:100%;object-fit:cover;object-position:50% 25%;filter:grayscale(1) contrast(1.1) brightness(1.05);mix-blend-mode:multiply}
.tb{position:absolute;left:76px;right:76px;bottom:62px;display:grid;grid-template-columns:1.3fr 1fr 1fr;border-top:1.5px solid rgba(236,232,248,.5);border-left:1.5px solid rgba(236,232,248,.5);background:#1a1433}
.tb div{border-right:1.5px solid rgba(236,232,248,.5);border-bottom:1.5px solid rgba(236,232,248,.5);padding:12px 18px}
.tb span{display:block;font-family:Mono;font-size:15px;letter-spacing:.08em;text-transform:uppercase;color:rgba(236,232,248,.75)}
.tb b{display:block;margin-top:4px;font-size:24px;font-weight:600}
</style></head><body>
<div class="frame"></div>
<div class="left">
  <p class="note">${c.role}</p>
  <h1>Gabriel<br>Saiz</h1>
  <div class="row"><span class="stamp">${c.stamp}</span><span class="tag">${c.tag}</span></div>
</div>
<div class="photo"><div><img src="data:image/webp;base64,${b64('src/assets/img/Yo.webp')}"></div></div>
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
