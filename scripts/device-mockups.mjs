/**
 * Maquetas de la portada: mete las capturas de brand/capturas/ en un portátil y en un móvil dibujados
 * aquí (el móvil, con el mismo marco que el de Huvegrym) y las guarda con fondo transparente en
 * src/assets/scenes/. Capturas: PC a 1440×900 y móvil a 390×843, con la cabecera 47 px más abajo
 * para dejar sitio a la barra de estado.
 *
 * Uso: node scripts/device-mockups.mjs   (requiere Playwright/Chromium)
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('..', import.meta.url));
const data = (p, type) => `data:${type};base64,${readFileSync(`${root}${p}`).toString('base64')}`;
const capture = (name) => data(`brand/capturas/${name}.webp`, 'image/webp');

const phone = {
  file: 'sbh-movil',
  size: [560, 1139],
  html: `<style>
@font-face{font-family:H;src:url(${data('src/assets/fonts/hanken-grotesk.woff2', 'font/woff2')});font-weight:100 900}
.key{position:absolute;width:6px;border-radius:2px;background:linear-gradient(90deg,#2c3b47,#9fb2c2 45%,#50626f)}
.body{position:absolute;inset:0 3px 0 5px;border-radius:84px;background:linear-gradient(90deg,#33424d,#d3e0ea 1.1%,#5a6f80 2%,#4b5f6e 98%,#c3d1dc 99%,#3a4854);box-shadow:inset 0 2px 1px #24323e,inset 0 5px 2px #a9bac8,inset 0 -2px 1px #2a3742,inset 0 -4px 2px #73899a}
.bezel{position:absolute;inset:8px 9px;border-radius:76px;background:#000;box-shadow:0 0 0 1px #0b1116}
.screen{position:absolute;left:29px;top:23px;width:505px;height:1091px;border-radius:60px;overflow:hidden;background:#0a0a08}
.page{display:block;width:505px}
.shade{position:absolute;inset:0 0 auto;height:61px;background:linear-gradient(#0009,#0000)}
.notch{position:absolute;left:50%;top:-2px;width:220px;height:42px;translate:-50% 0;background:#000;border-radius:0 0 26px 26px}
.notch::before,.notch::after{content:'';position:absolute;top:0;width:12px;height:12px}
.notch::before{left:-12px;background:radial-gradient(circle at 0 100%,#0000 11.5px,#000 12px)}
.notch::after{right:-12px;background:radial-gradient(circle at 100% 100%,#0000 11.5px,#000 12px)}
.lens{position:absolute;left:46px;top:12px;width:15px;height:15px;border-radius:50%;background:radial-gradient(circle at 40% 40%,#2b3f6b,#0c1326 50%,#05070d 70%)}
.ear{position:absolute;left:50%;top:5px;width:84px;height:6px;translate:-50% 0;border-radius:4px;background:#15181a}
.time{position:absolute;left:65px;top:14px;font:700 24px/1 H;color:#fff}
.icons{position:absolute;right:42px;top:15px;height:20px}
</style>
<i class="key" style="left:0;top:208px;height:38px"></i><i class="key" style="left:0;top:284px;height:75px"></i><i class="key" style="left:0;top:383px;height:75px"></i><i class="key" style="right:0;top:313px;height:120px"></i>
<div class="body"></div><div class="bezel"></div>
<div class="screen"><img class="page" src="${capture('sbhispanos-movil')}"><div class="shade"></div>
<div class="notch"><i class="ear"></i><i class="lens"></i></div><span class="time">18:00</span>
<svg class="icons" viewBox="0 0 96 20" fill="#fff"><rect y="12" width="4.500" height="6" rx="1"/><rect x="7" y="9" width="4.500" height="9" rx="1"/><rect x="14" y="5.500" width="4.500" height="12.500" rx="1"/><rect x="21" y="2" width="4.500" height="16" rx="1"/><path d="M45 18l3.600-4.300a5.600 5.600 0 0 0-7.200 0zM38.700 10.500l1.900 2.300a7 7 0 0 1 8.800 0l1.900-2.300a10 10 0 0 0-12.600 0zM35.200 6.300l1.900 2.300a12.400 12.400 0 0 1 15.800 0l1.900-2.300a15.500 15.500 0 0 0-19.600 0z"/><rect x="63.700" y="2.700" width="27" height="14.600" rx="4.300" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.400"/><rect x="65.800" y="4.800" width="22.800" height="10.400" rx="2.600"/><path d="M92.400 7.600v4.800a2.600 2.600 0 0 0 0-4.800z" fill-opacity=".6"/></svg></div>`,
};

const laptop = {
  file: 'sbh-portatil',
  size: [1180, 660],
  html: `<style>
.lid{position:absolute;left:100px;top:0;width:980px;height:634px;border-radius:24px 24px 4px 4px;background:linear-gradient(#c9ced3,#8d949b 3px,#747b82)}
.bezel{position:absolute;inset:2px 2px 0;border-radius:22px 22px 3px 3px;background:#050607;box-shadow:inset 0 0 0 1px #1d2124}
.screen{position:absolute;left:15px;top:17px;width:946px;height:588px;border-radius:8px 8px 2px 2px;overflow:hidden}
.screen img{display:block;width:100%}
.cam{position:absolute;left:50%;top:6px;width:6px;height:6px;translate:-50% 0;border-radius:50%;background:radial-gradient(#27406e,#0b0f18 60%)}
.hinge{position:absolute;left:112px;right:112px;top:626px;height:9px;background:linear-gradient(#101214,#33383d)}
.base{position:absolute;left:0;right:0;top:632px;height:27px;border-radius:3px 3px 26px 26px/3px 3px 20px 20px;background:linear-gradient(#f0f3f5,#c6ccd1 3px,#aab1b7 12px,#7b8288 19px,#484e53);overflow:hidden}
.base::before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#0007,#0000 2.5%,#fff5 5%,#0000 9%,#0000 91%,#fff5 95%,#0000 97.5%,#0007)}
.lip{position:absolute;left:50%;top:0;width:176px;height:11px;translate:-50% 0;border-radius:0 0 11px 11px;background:linear-gradient(90deg,#6c7379,#b5bbc0 8%,#b5bbc0 92%,#6c7379);box-shadow:inset 0 2px 2px #0003}
</style>
<div class="lid"><div class="bezel"><i class="cam"></i><div class="screen"><img src="${capture('sbhispanos-pc')}"></div></div></div><div class="hinge"></div><div class="base"><i class="lip"></i></div>`,
};

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
for (const { file, size, html } of [phone, laptop]) {
  const [width, height] = size;
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await page.setContent(`<!doctype html><style>*{margin:0;box-sizing:border-box}body{background:none}</style>${html}`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  const png = await page.screenshot({ omitBackground: true });
  await sharp(png).webp({ quality: 90, alphaQuality: 100 }).toFile(`${root}src/assets/scenes/${file}.webp`);
  console.log(`src/assets/scenes/${file}.webp`);
}
await browser.close();
