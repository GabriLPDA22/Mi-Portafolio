<div align="center">

<a href="https://gabrielcodes.dev"><img src="public/img/og-image.jpg" alt="Gabriel Saiz — Desarrollador full-stack" width="100%"></a>

# gabrielcodes.dev

**El portfolio de Gabriel Saiz, desarrollador full-stack.**<br>
C# y .NET en el backend · Vue y Astro en la web · React Native en el móvil.

[![Lighthouse](https://img.shields.io/badge/Lighthouse_móvil-100-0e4a3c?style=for-the-badge&logo=lighthouse&logoColor=white)](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fgabrielcodes.dev)
[![Astro](https://img.shields.io/badge/Astro-7-0e4a3c?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-0e4a3c?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-0e4a3c?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[**Ver la web →**](https://gabrielcodes.dev) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/gabriel-saiz-de-la-maza-bajo-140370184/) &nbsp;·&nbsp; [Descargar CV](https://gabrielcodes.dev/cv/Gabriel-Saiz-CV.pdf) &nbsp;·&nbsp; [Contacto](https://gabrielcodes.dev/#contacto)

</div>

---

## La idea

Un portfolio no debería limitarse a decir que sabes hacer webs rápidas, accesibles y cuidadas: **debería serlo**. Esta web es la primera pieza del portfolio. Es estática, carga rápido en el móvil y cada proyecto se presenta en su propio mundo: un barco en plena tormenta, un claustro gótico y una compañía de danza.

Todo lo que cuenta es verificable: las apps están en las stores y las webs, online.

## Lo que hay en producción

| Proyecto | Qué es | Stack | |
| --- | --- | --- | --- |
| **ARCH** | App iOS de comunidad para Oxford University: chat en tiempo real, entradas en Apple Wallet, pagos y suscripciones, panel de moderación | React Native · Expo · .NET · PostgreSQL · SignalR · Stripe · AWS | [App Store](https://apps.apple.com/us/app/the-arch/id6753820007) |
| **Skull and Bones Hispanos** | Web de la comunidad hispana del juego, en español e inglés: montador de builds, cuaderno de preguntas y panel del equipo | Astro · TypeScript · Cloudflare Workers · D1 · WebGL · Discord | [sbhispanos.com](https://sbhispanos.com) |
| **Huvegrym** | Web de una compañía de danza contemporánea, con el SEO y el rendimiento cuidados | HTML · CSS · JavaScript | [huvegrym.es](https://huvegrym.es) |
| **4 apps con Deveco.it** | Publicación en App Store y Google Play con CI/CD automático | React Native · Flutter · Expo EAS · Codemagic | [deveco.it](https://deveco.it/es/) |

## Diseño

Verde `#0e4a3c`, botones `#ffd9a0`, Young Serif y Hanken Grotesk. Las tres escenas avanzan con el scroll; el fuego lo pinta la tarjeta gráfica (WebGL) o, si el navegador no la usa, el procesador (`fire-soft.ts`, `dolly-soft.ts`) y ARCH son dos renders 3D propios hechos con Blender (`scripts/cloister.py` y `scripts/arch-name.py`), sin librerías en la web. Detalles en [DESIGN.md](DESIGN.md).

## Rendimiento: 100 sin trucos

Objetivo: **100** en Lighthouse móvil, en español y en inglés. Las decisiones que lo hacen posible:

| Decisión | Por qué |
| --- | --- |
| **HTML estático con Astro** y cero frameworks en el cliente | El navegador recibe documentos, no una aplicación que haya que arrancar |
| **CSS inline** en cada página | No hay petición bloqueante antes del primer pintado |
| **Fuentes locales con `preload`** y subset latino | Sin saltos de tipografía ni DNS de terceros |
| **Imágenes AVIF/WebP responsive** generadas en el build | Cada pantalla descarga solo el tamaño que necesita |
| **Scroll nativo**, sin librerías de inercia | Responde al instante a la rueda, al trackpad y al táctil |
| **Escenas en un archivo aparte**, después de la carga | No compiten con el primer pintado, y solo pintan lo que se ve |
| **Vídeos al acercarse** y parados fuera de la vista | Quien no llega hasta ellos no los descarga; con ahorro de datos se queda la imagen |

## Accesibilidad

- HTML semántico, enlace "Saltar al contenido" y foco visible en todo.
- Contraste AA como mínimo, también en los textos secundarios.
- Con **"reducir movimiento"**, cada escena es una imagen quieta con todo su texto.
- **Botón de pausa** para lo que se mueve solo.
- **Sin JavaScript** se lee todo; solo la carta lo necesita, por la comprobación contra bots.
- Probado con axe (WCAG 2.2 AA) en móvil y escritorio.

## SEO y datos

- Español e inglés por ruta (`/` y `/en`), con `hreflang`, canonical e imagen social propia para cada idioma.
- **JSON-LD:** `ProfilePage` + `Person` (formación, idiomas, CV), `WebSite` y migas de pan.
- `sitemap.xml` con `lastmod`, `robots.txt` y versiones en **markdown para agentes de IA** (`/index.md`, `/en.md`, `/llms.txt`).
- **Analítica sin cookies con [Umami](https://umami.is):**
  - No hace falta banner de consentimiento.
  - Se carga después del `load`, para no competir con el primer pintado.
  - Solo cuenta eventos útiles: descargas del CV, clics a LinkedIn, GitHub y las apps, y envíos del formulario.

## Formulario de contacto sin spam

El formulario no envía a un servicio externo desde el navegador (ese endpoint público acaba en manos de los bots), sino a un endpoint propio en PHP que filtra por capas, de lo más barato a lo más caro:

- **Honeypot:** un campo invisible que solo rellenan los bots. Se les responde "ok" y se descarta en silencio.
- **Validación estricta** en el servidor y rechazo de los mensajes con muchos enlaces.
- **Cloudflare Turnstile verificado en el servidor:** sin un token válido, de un solo uso y emitido para este dominio, no se envía nada. El script solo se carga cuando alguien toca el formulario, así que no cuesta nada en Lighthouse.
- **Límites por IP y globales**, con la IP guardada solo como hash HMAC, que se borra a las 24 horas.
- **Entrega por un endpoint privado**, que solo está en la configuración del servidor y nunca en el HTML.

Además, el email no aparece en claro en ningún HTML: se codifica en el build y lo monta el navegador. El CV público no lleva teléfono.

## En local

Requiere **Node.js 22.12 o superior**, que es lo que pide Astro 7.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # web estática en dist/
npm run preview  # sirve el build
npm run check    # tipos (astro check)
```

**Despliegue:** se sube el contenido de `dist/` a `public_html/` en Hostinger, incluidos los `.htaccess` (rutas limpias, caché y markdown para agentes) y `api/contact.php`, que es el formulario. El fichero `arcade-config.php`, con las credenciales de la base de datos y la clave secreta de Turnstile, va un nivel por encima de `public_html` y nunca entra en git.

## Contacto

Busco un equipo donde aportar desde el primer día. Estoy en Zaragoza y abierto al remoto.

<div align="center">

[**gabrielcodes.dev**](https://gabrielcodes.dev) · [LinkedIn](https://www.linkedin.com/in/gabriel-saiz-de-la-maza-bajo-140370184/) · [GitHub](https://github.com/GabriLPDA22) · [Formulario de contacto](https://gabrielcodes.dev/#contacto)

<sub>© Gabriel Saiz. Código y contenido propios: todos los derechos reservados.</sub>

</div>
