/**
 * Genera public/img/og-image.jpg (ES) y og-image-en.jpg (EN), 1200×630, con el estilo de la web
 * (noche y lima): titular enorme con la segunda mitad en lima, la foto con marco blanco inclinada
 * y sus pegatinas, y la cinta lima del stack.
 * Uso: node scripts/og-image.mjs   (requiere Playwright/Chromium)
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('..', import.meta.url));
const b64 = (p) => readFileSync(`${root}${p}`).toString('base64');

const copy = {
  es: { hi: 'Hola, soy Gabriel.', claim: ['Llevo apps a', 'producción.'], role: 'Desarrollador full-stack', available: 'Disponible', where: 'Zaragoza / remoto', out: 'og-image.jpg' },
  en: { hi: "Hi, I'm Gabriel.", claim: ['I ship apps', 'to production.'], role: 'Full-stack developer', available: 'Available', where: 'Zaragoza / remote', out: 'og-image-en.jpg' },
};
const stack = ['C# · .NET 9', 'Vue 3', 'Astro', 'React Native', 'PostgreSQL', 'Stripe'];
const star = '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12Z" fill="#120a24"/></svg>';

const html = (c) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Bri;src:url(data:font/woff2;base64,${b64('src/assets/fonts/bricolage-latin-wght-normal.woff2')}) format('woff2');font-weight:400 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:#120a24;color:#f6f2ff;font-family:Bri;position:relative}
.brand{position:absolute;left:64px;top:48px;display:flex;align-items:center;gap:12px;font-size:28px;font-weight:800;letter-spacing:-.03em}
.brand img{width:44px}
h1{position:absolute;left:60px;top:118px;font-size:98px;font-weight:800;line-height:.88;letter-spacing:-.055em}
h1 span{display:block}.l{color:#d4ff3a}
.role{position:absolute;left:64px;top:410px;font-size:26px;color:#b7abd6;font-weight:600}
.photo{position:absolute;right:86px;top:70px;width:290px;height:362px;border:8px solid #fff;border-radius:30px;overflow:hidden;transform:rotate(4deg);box-shadow:0 30px 60px -20px rgba(0,0,0,.7)}
.photo img{width:100%;height:100%;object-fit:cover;filter:grayscale(1)}
.st{position:absolute;border-radius:999px;padding:10px 20px;font-size:21px;font-weight:800;box-shadow:0 10px 24px rgba(0,0,0,.4);display:flex;align-items:center;gap:10px}
.s1{right:60px;top:52px;background:#fff;color:#120a24;transform:rotate(-8deg)}
.s1 i{width:12px;height:12px;border-radius:50%;background:#16a34a}
.s2{right:268px;top:372px;background:#7c3aed;color:#fff;transform:rotate(6deg)}
.tape{position:absolute;left:-40px;right:-40px;bottom:40px;transform:rotate(-2deg);background:#d4ff3a;color:#120a24;padding:16px 0 16px 60px;display:flex;align-items:center;gap:26px;font-size:34px;font-weight:800;letter-spacing:-.035em;white-space:nowrap}
</style></head><body>
<div class="brand"><img src="data:image/webp;base64,${b64('src/assets/img/logo-g.webp')}">gabriel.codes</div>
<h1><span>${c.hi}</span><span class="l">${c.claim[0]}</span><span class="l">${c.claim[1]}</span></h1>
<p class="role">${c.role} · gabrielcodes.dev</p>
<div class="photo"><img src="data:image/webp;base64,${b64('src/assets/img/Yo.webp')}"></div>
<span class="st s1"><i></i>${c.available}</span><span class="st s2">${c.where}</span>
<div class="tape">${stack.map((s) => `<span>${s}</span>${star}`).join('')}</div>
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
